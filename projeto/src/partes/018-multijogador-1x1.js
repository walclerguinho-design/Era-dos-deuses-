// ================= Multijogador Online 1x1 — exclusivo da Versão PC =================
// • Mobile: nada deste módulo é ativado (sem botão, sem rede).
// • Versão PC publicada no Claude: a página roda em quadro protegido que bloqueia WebRTC, então o botão abre um painel
//   que explica isso e baixa o arquivo "PC Online" (o mesmo jogo, com rede ligada).
// • Arquivo PC Online (window.ONLINE): lobby completo com PeerJS (WebRTC) + servidores STUN públicos.
// Arquitetura anti-dessincronização e anti-trapaça: o ANFITRIÃO roda a simulação oficial (mesma seed do mapa, mesmas
// regras). O CONVIDADO envia só COMANDOS compactos (MOVE_UNITS, ATTACK_TARGET, BUILD_STRUCTURE, TRAIN_UNIT, PRAY_PRIEST,
// RESEARCH_TECH, USE_GOD_POWER, ADVANCE_ERA...). O anfitrião valida cada comando com as mesmas regras do jogo (dono das
// unidades, recursos, era, local) e devolve o estado em pacotes leves (diferenças a ~8 por segundo + quadro completo a cada
// 3 s com verificação de soma). Câmera, seleção e névoa de guerra são de cada jogador.
const NET={role:null,conn:null,peer:null,code:'',applying:false,lastRx:0,lastTx:0,snapT:0,keyT:0,sent:new Map(),sentB:new Map(),sentR:new Map(),fxT:0,UM:new Map(),BM:new Map(),RM:new Map(),
 hello:null,ready:false,lost:false,hostT:0,map:'valera',civ:'greg',ver:'edd-1x1-v1',transport:null,started:false};
const ONLINE_OK=IS_PC&&!!window.ONLINE;
const CMD_CODES=['t:','r:','mk:','hosp','bell','msk','mska','tohosp','hold','guard','stop'];
function netOn(){return!!NET.role&&NET.started}
function netGuest(){return NET.role==='guest'&&NET.started}
function netHost(){return NET.role==='host'&&NET.started}
function netSend(o){try{if(NET.transport){NET.transport.send(o);NET.lastTx=performance.now()}}catch(e){console.warn('[1x1] envio',e)}}
function escT(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}

// ---------- transporte PeerJS (WebRTC) ----------
const PEER_OPTS={config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'},{urls:'stun:global.stun.twilio.com:3478'}]},debug:0};
function loadPeerJS(){return new Promise((res,rej)=>{if(window.Peer)return res();const urls=['https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js','https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js'];let i=0;
 const tryOne=()=>{if(i>=urls.length)return rej(new Error('Não foi possível carregar o PeerJS (sem internet?).'));const s=document.createElement('script');s.src=urls[i++];s.onload=()=>window.Peer?res():tryOne();s.onerror=tryOne;document.head.appendChild(s)};tryOne()})}
function wrapConn(conn){return{buf:()=>{try{return(conn.dataChannel?conn.dataChannel.bufferedAmount:0)+(conn.bufferSize||0)*16000}catch(e){return 0}},send:o=>{if(conn.open)conn.send(JSON.stringify(o))},onMessage:fn=>conn.on('data',d=>{try{fn(typeof d==='string'?JSON.parse(d):d)}catch(e){console.warn('[1x1] pacote inválido',e)}}),onClose:fn=>{conn.on('close',fn);conn.on('error',fn)},close:()=>{try{conn.close()}catch(e){}}}}
function newCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<5;i++)s+=A[Math.floor(Math.random()*A.length)];return s}
function netReset(){try{NET.transport&&NET.transport.close()}catch(e){}try{NET.peer&&NET.peer.destroy()}catch(e){}Object.assign(NET,{role:null,conn:null,peer:null,transport:null,code:'',started:false,ready:false,lost:false,hello:null});NET.sent.clear();NET.sentB.clear();NET.sentR.clear();NET.UM.clear();NET.BM.clear();NET.RM.clear();clearInterval(NET.hb);hideNetOverlay()}
async function hostRoom(onStatus){netReset();NET.role='host';onStatus('Conectando...');await loadPeerJS();
 const open=()=>new Promise((res,rej)=>{NET.code=newCode();const p=new Peer('edd1x1-'+NET.code,PEER_OPTS);NET.peer=p;p.on('open',()=>res(p));p.on('error',e=>{if(e.type==='unavailable-id'){p.destroy();res(null)}else rej(e)})});
 let p=null;for(let k=0;k<4&&!p;k++)p=await open();if(!p)throw new Error('Não foi possível reservar um código de sala.');
 onStatus('Aguardando oponente...');
 p.on('connection',conn=>{if(NET.transport&&!NET.reconn){conn.on('open',()=>{conn.send(JSON.stringify({t:'FULL'}));setTimeout(()=>conn.close(),300)});return}
  conn.on('open',()=>{attachTransport(wrapConn(conn));if(NET.reconn&&NET.started){netRejoined();return}onStatus('Oponente conectado — aguardando dados...')})});
 p.on('error',e=>netError(e));p.on('disconnected',()=>{if(!NET.started)onStatus('Reconectando ao servidor de salas...');try{p.reconnect()}catch(e){}})}
async function joinRoom(code,onStatus){netReset();NET.role='guest';onStatus('Conectando...');await loadPeerJS();
 const p=new Peer(PEER_OPTS);NET.peer=p;await new Promise((res,rej)=>{p.on('open',res);p.on('error',rej)});
 const conn=p.connect('edd1x1-'+code.toUpperCase(),{reliable:true});try{conn.on('iceStateChanged',st=>{if(st==='failed')NET.iceFail=true})}catch(e){}NET.code=code.toUpperCase();
 await new Promise((res,rej)=>{const to=setTimeout(()=>rej(new Error(NET.iceFail?'A sala existe, mas a conexão direta entre as redes falhou. '+netHelpText():'Sala não encontrada ou o anfitrião não respondeu. Confira o código; se ele estiver certo: '+netHelpText())),15000);conn.on('open',()=>{clearTimeout(to);res()});p.on('error',e=>{clearTimeout(to);rej(e)})});
 attachTransport(wrapConn(conn));onStatus('Conectado — enviando sua civilização...');
 netSend({t:'HELLO',v:NET.ver,civ:pick1,god:pickG,plan:planFromPicks()})}
function planFromPicks(){const P={};for(const a of[2,3,4,5,6]){const M=GODS[pickG].minors[a];if(M)P[a]=M[pickM[a]||0]}return P}
function attachTransport(tr){NET.transport=tr;NET.lastRx=performance.now();tr.onMessage(onNetMsg);tr.onClose(()=>{if(NET.transport===tr)netLost('closed')});
 clearInterval(NET.hb);NET.hb=setInterval(()=>{netSend({t:'PING',at:Date.now()});const gap=performance.now()-NET.lastRx;if(!NET.started||NET.reconn)return;if(gap>5000&&!NET.lost)showNetOverlay('Conexão instável — aguardando o oponente...',false);else if(gap<=5000&&!NET.lost)hideNetOverlay();if(gap>25000)netLost('timeout')},1000)}
function netError(e){const t=e&&e.type;const m=t==='peer-unavailable'?'Código inválido ou sala fechada.':t==='network'||t==='server-error'||t==='socket-error'||t==='socket-closed'?'Sem conexão com o servidor de salas (verifique a internet).':t==='browser-incompatible'?'Este navegador não suporta WebRTC.':(e&&e.message)||'Erro de conexão.';
 if(NET.started)netLost('error');else lobbyStatus('⚠ '+m,true)}
function netLost(why){if(NET.lost||!NET.role)return;if(!NET.started){lobbyStatus('⚠ O oponente saiu da sala.',true);netReset();return}NET.lost=true;
 if(NET.role==='host'&&G&&!G.over){paused=true;showNetOverlay('O oponente desconectou.',true,[['Continuar contra a IA',()=>{G.P[1].ai=true;G.ais=[newAI(1)];NET.started=false;paused=false;hideNetOverlay();netReset();msg('A IA assumiu o lugar do oponente.','g')}],['Menu inicial',()=>{netReset();goMenu()}]])}
 else if(NET.role==='guest'&&G&&!G.over)showNetOverlay('A conexão com o anfitrião foi perdida.',true,[['Menu inicial',()=>{netReset();goMenu()}]]);else netReset()}

// ---------- mensagens ----------
function onNetMsg(m){NET.lastRx=performance.now();if(!m||typeof m!=='object')return;
 switch(m.t){
  case'PING':return;
  case'FULL':lobbyStatus('⚠ Esta sala já tem dois jogadores.',true);netReset();return;
  case'HELLO':if(NET.role!=='host')return;if(m.v!==NET.ver){netSend({t:'BYE',why:'Versões diferentes do jogo: use o mesmo arquivo PC Online.'});lobbyStatus('⚠ O oponente usa outra versão do jogo.',true);return}
   if(!CIVS[m.civ]||!GODS[m.god]||!CIVS[m.civ].majors.includes(m.god)){netSend({t:'BYE',why:'Civilização inválida.'});return}NET.hello=m;lobbyStatus('✅ Oponente conectado: '+CIVS[m.civ].n+' de '+GODS[m.god].n+'. Clique em "Começar 1x1".',false,true);return;
  case'NACK':if(netGuest()){msg(String(m.why||'Ação recusada.').slice(0,140),'b');SFX.play('bad')}return;
  case'BYE':lobbyStatus('⚠ '+escT(m.why||'O anfitrião recusou a conexão.'),true);netReset();return;
  case'INIT':if(NET.role==='guest')guestInit(m);return;
  case'READY':if(NET.role==='host'){NET.ready=true;paused=false;hideNetOverlay();msg('🌐 Partida 1x1 iniciada. Boa sorte!','g')}return;
  case'SNAP':if(netGuest())guestSnap(m);return;
  case'CMD':if(netHost())hostExec(m);return;
  case'END':if(netGuest()&&G&&!G.over){finishGameNet(!!m.win,m.how)}return;
  case'RESYNC':if(netHost())NET.keyT=0;return}}

// ---------- ANFITRIÃO: início, pacotes de estado e execução validada dos comandos do convidado ----------
function hostStart(){const h=NET.hello;if(!h)return;NET.started=true;NET.ready=false;MAPID=NET.map;
 startGame(pick1,pickG,h.civ,h.god,1,{map:NET.map,2:planFromPicks()[2],3:planFromPicks()[3],4:planFromPicks()[4],5:planFromPicks()[5],6:planFromPicks()[6]});
 G.net=true;G.ais=[];G.P[1].ai=false;G.P[1].plan=Object.assign({},h.plan||{});paused=true;speed=1;showNetOverlay('Sincronizando com o oponente...',false);
 netSend(Object.assign({t:'INIT'},hostFull()));NET.keyT=0;NET.snapT=0}
const STF=['f','w','g','p','i','fav','wor','wl','pop','cap','age','creature','kills','lost','major'];
function plState(p){if(!p)return null;const o={};for(const k of STF)o[k]=p[k];o.ageRes=p.ageRes?{to:p.ageRes.to,god:p.ageRes.god,t:p.ageRes.t,dur:p.ageRes.dur}:null;o.gods=p.gods;o.techs=p.techs;o.myth=p.myth;o.acd=p.acd;o.buffs=p.buffs;o.pas=p.pas;o.stat=p.stat;o.plan=p.plan||null;
 o.powers=p.powers.map(w=>({k:w.k,god:w.god,freeUsed:!!w.freeUsed,lock:w.lock||0,casts:w.casts||0}));return o}
function uArr(u){const f=(u.hidden?1:0)|(u.working?2:0)|(u.tmp?8:0)|(u.frozen>G.t?16:0)|(u.guard?32:0)|(u.hold?64:0)|(u.pray?128:0)|(u.young?256:0)|(u.buffA>G.t?512:0)|(u.curse>G.t?1024:0);
 return[u.id,u.type,u.team,Math.round(u.x*100)/100,Math.round(u.y*100)/100,Math.round(u.hp),Math.round(u.maxhp),u.st||'',u.dir||1,Math.round((u.cd||0)*20)/20,f,u.carry?u.carry.k:'',u.carry?Math.round(u.carry.n):0,u.ast||'',u.pose||'',u.gk||'',u.bite?Math.round(u.bite*20)/20:0]}
function bArr(b){return[b.id,b.type,b.team,b.tx,b.ty,Math.round(b.hp),Math.round(b.maxhp),Math.round((b.prog||0)*1000)/1000,b.done?1:0,b.q.map(q=>({k:q.k,id:q.id,to:q.to,god:q.god,blocked:!!q.blocked})),Math.round((b.qt||0)*10)/10,b.gar.map(u=>u.id),b.farmer||0,b.rally?[Math.round(b.rally.x*10)/10,Math.round(b.rally.y*10)/10,b.rally.res?b.rally.res.id:0]:0,b.wet?1:0,b.open?1:0]}
function rArr(r){return[r.id,r.k,r.x,r.y,Math.round(r.amt),r.max,r.v||0,r.an||'',r.shore?1:0,r.ph||0]}
function primObj(o){const r={};for(const k in o){const v=o[k];if(typeof v==='number'||typeof v==='string'||typeof v==='boolean')r[k]=v}return r}
function stateSum(){let s=G.units.length*7+G.blds.length*13+G.res.length;for(const p of G.P)if(p&&p.id!==undefined)s+=Math.round(p.f+p.w+p.g+p.p+(p.i||0));return s}
function hostFull(){NET.sent.clear();NET.sentB.clear();NET.sentR.clear();const M=G.map;
 return{v:NET.ver,seed:G.seed,map:MAPID,rot:G.rot||0,diff:G.diff,tile:Array.from(M.tile),bases:G.bases,deco:G.deco,P:[plState(G.P[0]),plState(G.P[1])],civ:[G.P[0].civ,G.P[1].civ],gt:G.t,
  U:G.units.filter(u=>!u.dead).map(uArr),B:G.blds.filter(b=>!b.dead).map(bArr),R:G.res.map(rArr),sum:stateSum()}}
function hostSnap(full){const out={t:'SNAP',gt:Math.round(G.t*100)/100,P:[plState(G.P[0]),plState(G.P[1])],full:full?1:0};const U=[],B=[],R=[];
 const liveU=new Set(),liveB=new Set(),liveR=new Set();
 for(const u of G.units){if(u.dead)continue;liveU.add(u.id);const a=uArr(u),s=a.join('|');if(full||NET.sent.get(u.id)!==s){U.push(a);NET.sent.set(u.id,s)}}
 for(const b of G.blds){if(b.dead)continue;liveB.add(b.id);const a=bArr(b),s=JSON.stringify(a);if(full||NET.sentB.get(b.id)!==s){B.push(a);NET.sentB.set(b.id,s)}}
 for(const r of G.res){liveR.add(r.id);const s=r.amt|0;if(NET.sentR.get(r.id)!==s){R.push(rArr(r));NET.sentR.set(r.id,s)}}
 const Ud=[],Bd=[],Rd=[];for(const id of NET.sent.keys())if(!liveU.has(id)){Ud.push(id);NET.sent.delete(id)}for(const id of NET.sentB.keys())if(!liveB.has(id)){Bd.push(id);NET.sentB.delete(id)}for(const id of NET.sentR.keys())if(!liveR.has(id)){Rd.push(id);NET.sentR.delete(id)}
 out.U=U;out.B=B;out.R=R;out.Ud=Ud;out.Bd=Bd;out.Rd=Rd;out.J=G.proj.map(primObj);out.F=G.fx.filter(f=>(f.t||0)>NET.fxT).map(primObj);NET.fxT=G.t;
 out.W=G.wonder&&!G.wonder.b.dead?{team:G.wonder.team,t:G.wonder.t,b:G.wonder.b.id}:null;if(full)out.sum=stateSum();netSend(out)}
const updateNetHost=update;update=function(dt){updateNetHost(dt);if(netHost()&&NET.ready&&!NET.lost){guestFogTick();NET.snapT-=dt;NET.keyT-=dt;if(NET.snapT<=0){NET.snapT=.15;const full=NET.keyT<=0;if(full)NET.keyT=3;hostSnap(full)}}};
function byId(kind,id){if(!id)return null;if(kind==='unit')return G.units.find(u=>u.id===id&&!u.dead)||null;if(kind==='bld')return G.blds.find(b=>b.id===id&&!b.dead)||null;if(kind==='res')return G.res.find(r=>r.id===id)||null;return null}
// visão/exploração do convidado mantida no anfitrião (para validar construção em área explorada, alvo visível etc.)
const NFOG={vis:new Uint8Array(N*N),exp:new Uint8Array(N*N),t:-9,g:null};
function guestFogTick(){if(NFOG.g!==G){NFOG.g=G;NFOG.vis=new Uint8Array(N*N);NFOG.exp=new Uint8Array(N*N);NFOG.t=-9}if(G.t-NFOG.t<.4)return;NFOG.t=G.t;const v=NFOG.vis,E=NFOG.exp;v.fill(0);
 const mark=(x,y,r)=>{const r2=r*r,y0=Math.max(0,Math.floor(y-r)),y1=Math.min(N-1,Math.ceil(y+r)),x0=Math.max(0,Math.floor(x-r)),x1=Math.min(N-1,Math.ceil(x+r));for(let yy=y0;yy<=y1;yy++){const dy=(yy+.5-y)**2,row=yy*N;for(let xx=x0;xx<=x1;xx++)if((xx+.5-x)**2+dy<=r2){v[row+xx]=2;E[row+xx]=1}}};
 for(const u of G.units)if(u.team===1&&!u.dead&&!u.hidden)mark(u.x,u.y,sightOf(u));for(const b of G.blds)if(b.team===1)mark(b.x,b.y,BT[b.type].sight+b.s/2)}
function hostExec(m){const p1=G.P[1];guestFogTick();if(!p1||G.over)return;const ids=Array.isArray(m.ids)?m.ids.slice(0,200):[];const units=ids.map(id=>byId('unit',id)).filter(u=>u&&u.team===1);
 const S={ME,sel,AMOVE,PP:PROTECT_PICK,placing,msg,renderPanel,renderPowers,renderTop,sfx:SFX.play,ogp:openGodPick,ocp:openCreaturePick};
 const vis0=G.vis,exp0=G.exp;G.vis=NFOG.vis;G.exp=NFOG.exp;NET.applying=true;ME=1;sel=units;msg=()=>{};renderPanel=()=>{};renderPowers=()=>{};renderTop=()=>{};SFX.play=()=>{};openGodPick=()=>{};openCreaturePick=()=>{};
 try{const n=v=>typeof v==='number'&&isFinite(v)?v:0;
  switch(m.c){
   case'MOVE_UNITS':case'ATTACK_TARGET':{if(!units.length)break;AMOVE=!!m.am;PROTECT_PICK=!!m.pp;const tg=m.tg&&['unit','bld','res'].includes(m.tg[0])?{kind:m.tg[0],e:byId(m.tg[0],m.tg[1])}:null;cmdUnits(units,clamp(n(m.x),0,N-1),clamp(n(m.y),0,N-1),!!m.sh,tg&&tg.e?tg:null);break}
   case'BUILD_STRUCTURE':{const type=m.type,B=BT[type];if(!B||B.unbuildable)break;const tx=n(m.tx)|0,ty=n(m.ty)|0;
    const nack=w=>netSend({t:'NACK',why:w});if(B.age&&p1.age<B.age){nack('Requer a '+AGES[B.age]+'.');break}if(!canPlace(type,tx,ty,1)){nack('Não dá para construir aí: '+(placeWhy(type,tx,ty,1)||'local inválido')+'.');break}if(!canPay(p1,B.cost)){nack('Recursos insuficientes para '+B.n+'.');break}pay(p1,B.cost);const b=placeBld(type,1,tx,ty,false);
    units.filter(u=>u.cls==='vil').forEach(u=>{u.st='build';u.gb=b;u.gres=null;orderMove(u,b.x,b.y,b.s/2+.2)});break}
   case'TRAIN_UNIT':case'RESEARCH_TECH':case'CODE':{const code=String(m.code||'');if(!CMD_CODES.some(k=>code===k||code.startsWith(k)&&k.endsWith(':')))break;const b=m.b?byId('bld',m.b):null;if(b&&(b.team!==1||!b.done))break;runCode(code,b);break}
   case'ADVANCE_ERA':{const tc=byId('bld',m.b);const to=p1.age+1;if(!tc||tc.team!==1||tc.type!=='tc'||p1.ageRes||to>AGE_MAX)break;const opts=minorsOf(p1,to)||[];if(!opts.includes(m.g))break;if(typeof ageReqMissing==='function'&&ageReqMissing(p1,to))break;startAge(p1,m.g,tc);break}
   case'USE_GOD_POWER':{const i=n(m.i)|0;if(p1.powers[i])castPower(p1,i,clamp(n(m.x),0,N-1),clamp(n(m.y),0,N-1));break}
   case'USE_ABILITY':{const i=n(m.i)|0;castAbility(p1,i,clamp(n(m.x),0,N-1),clamp(n(m.y),0,N-1));break}
   case'PRAY_PRIEST':{const b=m.b?byId('bld',m.b):null;for(const u of units){if(u.type!=='priest')continue;if(m.op==='rel')releasePriest(u);else if(b&&b.team===1)assignPriest(u,b)}break}
   case'SET_RALLY':{const b=byId('bld',m.b);if(b&&b.team===1&&BT[b.type].trains)b.rally={x:clamp(n(m.x),0,N-1),y:clamp(n(m.y),0,N-1),res:m.r?byId('res',m.r):null};break}
   case'CHOOSE_CREATURE':{if(p1.age>=2&&!p1.creature&&(GODS[p1.major].creatures||[]).includes(m.k)){p1.creature=m.k;if(!p1.myth.includes(m.k))p1.myth.unshift(m.k)}break}
   case'DELETE_UNITS':{units.forEach(u=>killUnit(u));break}
   case'DISCARD':{units.forEach(u=>{if(u.cls==='boat')discardNow(u)});break}
   case'FORM':{const f=['linha','cunha','disp'].includes(m.f)?m.f:null;units.forEach(u=>{if(MILCLS[u.cls])u.form=u.form===f?null:f});break}
   case'DOGMA':{const a=n(m.age)|0;if(a>=2&&a<=p1.age)applyDog(p1,a,n(m.i)?1:0);break}}}
 catch(e){loopFault('comando do oponente',e)}
 finally{G.vis=vis0;G.exp=exp0;ME=S.ME;sel=S.sel;AMOVE=S.AMOVE;PROTECT_PICK=S.PP;placing=S.placing;msg=S.msg;renderPanel=S.renderPanel;renderPowers=S.renderPowers;renderTop=S.renderTop;SFX.play=S.sfx;openGodPick=S.ogp;openCreaturePick=S.ocp;NET.applying=false}
 G.uiDirty=true}
// executa um botão do painel do convidado com o mesmo código do jogo (mesmas validações de custo/era/fila)
function runCode(code,b){const real=document.getElementById('cmds');if(!real)return;real.id='cmds__net';const tmp=document.createElement('div');tmp.id='cmds';tmp.style.display='none';const btn=document.createElement('button');btn.dataset.c=code;tmp.appendChild(btn);document.body.appendChild(tmp);
 const tipOn0=tipOn;tipOn=()=>{};try{bindCmds(b);if(btn.onclick)btn.onclick()}finally{tipOn=tipOn0;tmp.remove();real.id='cmds'}}
// o anfitrião não abre janelas que são do convidado; o fim de jogo é avisado aos dois
const openCreaturePickNet=openCreaturePick;openCreaturePick=function(){if(netHost()&&(G.P[ME].creature||G.P[ME].age<2))return;return openCreaturePickNet()};
const finishGameNet0=finishGame;
function finishGameNet(win,how){return finishGameNet0(win,how)}
finishGame=function(win,how){if(netHost()&&G&&!G.over)netSend({t:'END',win:!win,how});return finishGameNet0(win,how)};

// ---------- CONVIDADO: monta a partida a partir do anfitrião e só desenha o estado oficial ----------
function guestInit(m){if(m.v!==NET.ver){showNetOverlay('Versão do jogo diferente da do anfitrião.',true,[['Menu inicial',()=>{netReset();goMenu()}]]);return}
 NET.started=true;MAPID=m.map;closeLobby();
 startGame(m.civ[0],m.P[0].major,m.civ[1],m.P[1].major,m.diff,{map:m.map});
 G.net=true;G.ais=[];ME=1;G.P[0].ai=false;G.P[1].ai=false;speed=1;paused=false;
 G.seed=m.seed;G.rot=m.rot;G.bases=m.bases;
 const tile=Uint8Array.from(m.tile),block=new Uint8Array(N*N),wblock=new Uint8Array(N*N);for(let i=0;i<N*N;i++){block[i]=tile[i]===4||tile[i]===6?1:0;wblock[i]=tile[i]===4||tile[i]===9?0:1}
 const wd=new Float32Array(N*N),q=[];for(let i=0;i<N*N;i++){if(wblock[i]){wd[i]=0;q.push(i)}else wd[i]=99}
 for(let h=0;h<q.length;h++){const c=q[h],cx=c%N,cy=(c/N)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(!inMap(nx,ny))continue;const ni=ny*N+nx;if(wd[ni]>wd[c]+1){wd[ni]=wd[c]+1;q.push(ni)}}}
 for(let i=0;i<N*N;i++)if(tile[i]===9)wd[i]=.6;const spark=[];for(let k=0;k<12000&&spark.length<Math.round(260*MK*MK);k++){const i=Math.floor(Math.random()*N*N);if(tile[i]===4)spark.push({x:i%N+Math.random(),y:((i/N)|0)+Math.random(),p:Math.random()})}
 G.map={tile,block,wblock,wd,spark};G.resAt=new Array(N*N).fill(null);G.bldAt=new Array(N*N).fill(null);G.units=[];G.blds=[];G.res=[];G.proj=[];G.fx=[];G.parts=[];G.corpses=[];G.deco=m.deco||[];G.vis=new Uint8Array(N*N);G.exp=new Uint8Array(N*N);G.t=m.gt||0;
 NET.UM.clear();NET.BM.clear();NET.RM.clear();
 for(const a of m.R)gRes(a);for(const a of m.B)gBld(a);for(const a of m.U)gUnit(a,true);applyPlayers(m.P);
 try{buildTerrain()}catch(e){loopFault('terreno 1x1',e)}TCH=new Map();EDGEM=null;if(typeof MMBG2!=='undefined')MMBG2=buildMiniBg();if(typeof VIS!=='undefined'){VIS.water=null;VIS.mapfx=null}FOG=null;FOGSIG=-1;updateFog(true);
 const b=G.blds.find(o=>o.team===ME&&o.type==='tc')||G.bases[ME];if(b)centerOn(b.x,b.y);for(const k in SPR)if(/^b/.test(k))delete SPR[k];prerenderAll();renderPowers();renderPanel();renderTop();
 netSend({t:'READY'});msg('🌐 Conectado à sala '+NET.code+'. Partida 1x1 iniciada!','g')}
function applyPlayers(P){if(!P)return;P.forEach((s,i)=>{const p=G.P[i];if(!p||!s)return;for(const k of STF)p[k]=s[k];p.ageRes=s.ageRes;p.gods=s.gods;p.techs=s.techs;p.myth=s.myth;p.acd=s.acd;p.buffs=s.buffs;p.pas=s.pas;p.stat=s.stat;if(i===ME&&s.plan)p.plan=Object.assign(p.plan||{},s.plan);
 const old=p.powers||[];p.powers=s.powers.map((w,j)=>Object.assign(old[j]&&old[j].k===w.k?old[j]:{},w,{used:false}))})}
function gUnit(a,snap){const[id,type,team,x,y,hp,maxhp,st,dir,cd,f,ck,cn,ast,pose,gk,bite]=a;if(!UT[type])return;let u=NET.UM.get(id);
 if(!u){u={id,type,cls:UT[type].cls,team,x,y,hp,maxhp,st,dir,anim:Math.random()*10,vx:0,vy:0,goal:null,path:null,pi:0,carry:null,cd:0,age:G.P[team]?G.P[team].age:1,lastHit:-9,frozen:0,tmp:0,nx:x,ny:y};NET.UM.set(id,u);G.units.push(u)}
 if(snap||hyp(u.x-x,u.y-y)>3){u.x=x;u.y=y}u.nx=x;u.ny=y;u.team=team;u.hp=hp;u.maxhp=maxhp;u.st=st;u.dir=dir;u.cd=cd;u.hidden=!!(f&1);u.working=!!(f&2);u.tmp=f&8?G.t+30:0;u.frozen=f&16?G.t+.5:0;
 u.guard=f&32?(u.guard||{x,y}):null;u.hold=!!(f&64);u.pray=f&128?(u.pray||{s:0,b:null}):null;u.young=!!(f&256);u.buffA=f&512?G.t+.5:0;u.curse=f&1024?G.t+.5:0;u.carry=ck?{k:ck,n:cn}:null;u.ast=ast||undefined;u.pose=pose||undefined;u.gk=gk||undefined;if(bite)u.bite=bite;u.dead=false}
function gBld(a){const[id,type,team,tx,ty,hp,maxhp,prog,done,q,qt,gar,farmer,rally,wet,open]=a;if(!BT[type])return;let b=NET.BM.get(id);
 if(!b||b.tx!==tx||b.ty!==ty||b.type!==type){if(b)gRemoveBld(b,true);NET.applying=true;try{b=placeBldNet(type,team,tx,ty,!!done)}finally{NET.applying=false}b.id=id;NET.BM.set(id,b)}
 b.team=team;b.hp=hp;b.maxhp=maxhp;b.prog=prog;b.done=!!done;b.q=q||[];b.qt=qt||0;b.gar=(gar||[]).map(i=>NET.UM.get(i)).filter(Boolean);b.farmer=farmer||null;b.wet=!!wet;b.open=!!open;
 if(team!==ME||!b._rl||!b.rally||b.rally===b._rl){b.rally=rally?{x:rally[0],y:rally[1],res:rally[2]?NET.RM.get(rally[2])||null:null}:null;b._rl=b.rally}}
function gRemoveBld(b,silent){NET.BM.delete(b.id);if(G.blds.includes(b)){if(silent){for(let y=b.ty;y<b.ty+b.s;y++)for(let x=b.tx;x<b.tx+b.s;x++){const tt=G.map.tile[y*N+x];G.map.block[y*N+x]=tt===4||tt===6?1:0;G.bldAt[y*N+x]=null}G.blds.splice(G.blds.indexOf(b),1);b.dead=true}else removeBld(b)}}
function gRes(a){const[id,k,x,y,amt,max,v,an,shore,ph]=a;let r=NET.RM.get(id);if(!r){r=addRes(k,Math.floor(x),Math.floor(y),max||amt);r.id=id;r.x=x;r.y=y;r.v=v;if(an)r.an=an;r.shore=!!shore;r.ph=ph;NET.RM.set(id,r)}r.amt=amt;r.max=max||r.max}
function guestSnap(m){const lag=performance.now();NET.hostT=m.gt;if(Math.abs(G.t-m.gt)>.6)G.t=m.gt;
 for(const a of m.R)gRes(a);for(const id of m.Rd){const r=NET.RM.get(id);if(r){NET.RM.delete(id);if(G.res.includes(r))removeRes(r)}}
 for(const a of m.U)gUnit(a,false);
 for(const id of m.Ud){const u=NET.UM.get(id);if(!u)continue;NET.UM.delete(id);if(u.hp<=1&&!u.hidden&&UT[u.type].cls!=='animal')G.corpses.push({x:u.x,y:u.y,type:u.type,team:u.team,t:G.t,dir:u.dir});u.dead=true}
 for(const a of m.B)gBld(a);for(const id of m.Bd){const b=NET.BM.get(id);if(b)gRemoveBld(b,false)}
 if(m.full){const keepU=new Set(m.U.map(a=>a[0])),keepB=new Set(m.B.map(a=>a[0]));for(const[id,u]of NET.UM)if(!keepU.has(id)){u.dead=true;NET.UM.delete(id)}for(const[id,b]of NET.BM)if(!keepB.has(id))gRemoveBld(b,false)}
 if(G.units.some(u=>u.dead))G.units=G.units.filter(u=>!u.dead);
 applyPlayers(m.P);G.proj=m.J||[];for(const f of m.F||[])G.fx.push(f);if(G.fx.length>120)G.fx.splice(0,G.fx.length-120);
 G.wonder=m.W?{team:m.W.team,t:m.W.t,b:NET.BM.get(m.W.b)||{dead:false,x:0,y:0}}:null;
 if(m.full&&typeof m.sum==='number'&&m.sum!==stateSum()){NET.bad=(NET.bad||0)+1;if(NET.bad>=2){NET.bad=0;netSend({t:'RESYNC'})}}else if(m.full)NET.bad=0;
 const me=G.P[ME];if(me&&me.age>=2&&!me.creature&&!NET.crOpen&&(GODS[me.major].creatures||[]).length){NET.crOpen=true;openCreaturePickNet();guestCreatureButtons()}
 // alerta de ataque (o convidado não roda a simulação, então o aviso vem do estado recebido)
 if(!NET.atkT||G.t-NET.atkT>15){const hit=G.units.some(u=>u.team===ME&&u.hp<u.maxhp*.98&&u._lh!==undefined&&u.hp<u._lh-1);if(hit){NET.atkT=G.t;msg('⚔ Suas tropas estão sob ataque!','b');SFX.play('horn')}}for(const u of G.units)if(u.team===ME)u._lh=u.hp;G.uiDirty=true}
function guestCreatureButtons(){document.querySelectorAll('#godBox [data-cr]').forEach(b=>b.onclick=()=>{netSend({t:'CMD',c:'CHOOSE_CREATURE',k:b.dataset.cr});$('#godPick').classList.remove('on');paused=false;NET.crOpen=false;SFX.play('ok');msg('Criatura escolhida: '+UT[b.dataset.cr].n+'.','g')})}
// a cada quadro o convidado só anima o que recebeu (sem regras de jogo locais)
function guestUpdate(dt){G.t+=dt;for(const u of G.units){if(u.dead)continue;const dx=u.nx-u.x,dy=u.ny-u.y,d=hyp(dx,dy);const k=Math.min(1,dt*9);if(d>.004){u.x+=dx*k;u.y+=dy*k;u.anim+=d*k*2.4;u.moving=true;u.goal={x:u.nx,y:u.ny}}else{u.moving=false;if(u.st==='idle')u.goal=null}if(u.cd>0)u.cd=Math.max(0,u.cd-dt)}
 for(const q of G.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.vz-=40*dt;if(q.z<0){q.z=0;q.vz*=-.3;q.vx*=.6;q.vy*=.6}q.life-=dt}G.parts=G.parts.filter(q=>q.life>0);
 try{vfxTick(dt)}catch(e){}G.fx=G.fx.filter(f=>G.t-(f.t||0)<12);if(G.t-(G.fogT||0)>.25){G.fogT=G.t;updateFog()}
 if(!(NET.rlT>G.t)){NET.rlT=G.t+.4;for(const b of G.blds)if(b.team===ME&&b.rally&&b.rally!==b._rl){b._rl=b.rally;netSend({t:'CMD',c:'SET_RALLY',b:b.id,x:b.rally.x,y:b.rally.y,r:b.rally.res?b.rally.res.id:0})}}
 if(G.uiDirty){G.uiDirty=false;try{refreshPanelLight()}catch(e){}}}
const updateNetGuest=update;update=function(dt){if(netGuest())return guestUpdate(dt);return updateNetGuest(dt)};

// ---------- CONVIDADO: as ações viram comandos para o anfitrião ----------
const cmdUnitsNet=cmdUnits;
cmdUnits=function(list,x,y,shift,tgt,...r){if(!netGuest()||NET.applying)return cmdUnitsNet(list,x,y,shift,tgt,...r);const ids=(list||[]).filter(u=>u&&u.team===ME&&!u.s).map(u=>u.id);if(!ids.length)return;
 const tg=tgt&&tgt.e&&tgt.e.id?[tgt.kind,tgt.e.id]:null;netSend({t:'CMD',c:tg&&tgt.kind!=='res'&&tgt.e.team!==ME?'ATTACK_TARGET':'MOVE_UNITS',ids,x:Math.round(x*100)/100,y:Math.round(y*100)/100,sh:!!shift,tg,am:!!AMOVE,pp:!!PROTECT_PICK});
 AMOVE=false;PROTECT_PICK=false;G.fx.push({k:'mark',x,y,t:G.t,col:tg&&tgt.e.team!==ME&&tgt.kind!=='res'?'#ff5b4b':'#7bd88f'})};
const placeBldNet=placeBld;
placeBld=function(type,team,tx,ty,done){if(!netGuest()||NET.applying||team!==ME)return placeBldNet(type,team,tx,ty,done);
 netSend({t:'CMD',c:'BUILD_STRUCTURE',type,tx,ty,ids:sel.filter(u=>u.cls==='vil'&&u.team===ME).map(u=>u.id)});SFX.play('build');const s=BT[type].s;return{id:-1,type,team,tx,ty,s,x:tx+s/2,y:ty+s/2,hp:1,maxhp:1,prog:0,done:false,q:[],gar:[],dead:false}};
const castPowerNet=castPower;castPower=function(p,idx,x,y){if(!netGuest()||NET.applying||p!==G.P[ME])return castPowerNet(p,idx,x,y);const w=p.powers[idx];if(!w)return false;const c=w.freeUsed?powerCost(w.k):0;
 if(p.fav+1e-6<c){msg('Favor insuficiente para '+GODS[w.god].pn+': faltam '+Math.ceil(c-p.fav)+' ✨.','b');SFX.play('bad');return false}netSend({t:'CMD',c:'USE_GOD_POWER',i:idx,x,y});msg('✨ '+GODS[w.god].pn+'!','g');return true};
const castAbilityNet=castAbility;castAbility=function(p,i,x,y){if(!netGuest()||NET.applying||p!==G.P[ME])return castAbilityNet(p,i,x,y);netSend({t:'CMD',c:'USE_ABILITY',i,x,y});return true};
const startAgeNet=startAge;startAge=function(p,god,tc){if(!netGuest()||NET.applying||p!==G.P[ME])return startAgeNet(p,god,tc);if(!canPay(p,AGECOST[p.age+1]))return false;netSend({t:'CMD',c:'ADVANCE_ERA',g:god,b:tc&&tc.id});return true};
const killUnitNet=killUnit;killUnit=function(u,by){if(netGuest()&&!NET.applying){if(u&&u.team===ME)netSend({t:'CMD',c:'DELETE_UNITS',ids:[u.id]});return}return killUnitNet(u,by)};
const setGuardNet=setGuard;setGuard=function(L){if(netGuest()&&!NET.applying){const ids=(L||[]).filter(u=>u.team===ME&&!u.s).map(u=>u.id);netSend({t:'CMD',c:'CODE',code:'guard',ids});return ids.length}return setGuardNet(L)};
const setHoldNet=setHold;setHold=function(L){if(netGuest()&&!NET.applying){const ids=(L||[]).filter(u=>u.team===ME&&!u.s).map(u=>u.id);netSend({t:'CMD',c:'CODE',code:'hold',ids});return ids.length}return setHoldNet(L)};
const assignPriestNet=assignPriest;assignPriest=function(u,b){if(netGuest()&&!NET.applying){netSend({t:'CMD',c:'PRAY_PRIEST',op:'go',ids:[u.id],b:b&&b.id});return true}return assignPriestNet(u,b)};
const releasePriestNet=releasePriest;releasePriest=function(u){if(netGuest()&&!NET.applying){netSend({t:'CMD',c:'PRAY_PRIEST',op:'rel',ids:[u.id]});return}return releasePriestNet(u)};
const bindCmdsNet=bindCmds;
bindCmds=function(b){bindCmdsNet(b);if(!netGuest()||NET.applying)return;document.querySelectorAll('#cmds [data-c]').forEach(el=>{const c=el.dataset.c;if(c.startsWith('b:')||c==='amove'||c==='protect'||c==='age')return;if(!CMD_CODES.some(k=>c===k||c.startsWith(k)&&k.endsWith(':')))return;
 el.onclick=()=>{SFX.play('click');const kind=c.startsWith('t:')?'TRAIN_UNIT':c.startsWith('r:')?'RESEARCH_TECH':'CODE';netSend({t:'CMD',c:kind,code:c,b:b&&b.s?b.id:0,ids:sel.filter(u=>u.team===ME&&!u.s).map(u=>u.id)})}})};
// no online não há pausa nem aceleração (os dois jogam no mesmo relógio)
const renderTopNet=renderTop;renderTop=function(){renderTopNet();if(!netOn())return;const sp=document.getElementById('bSpd'),pa=document.getElementById('bPause');if(sp)sp.onclick=()=>msg('No 1x1 online a velocidade é fixa.','b');if(pa)pa.onclick=()=>msg('No 1x1 online não há pausa.','b')};
const goMenuNet=goMenu;goMenu=function(...a){if(NET.role)netReset();return goMenuNet(...a)};

// ---------- aviso sobre a tela (sem travar a interface) ----------
function showNetOverlay(text,final,btns){let o=document.getElementById('netOv');if(!o){o=document.createElement('div');o.id='netOv';document.body.appendChild(o)}
 o.innerHTML='<div class="nbox"><p>'+escT(text)+'</p><div class="row"></div></div>';const row=o.querySelector('.row');(btns||[]).forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;row.appendChild(b)});o.classList.add('on');o.classList.toggle('final',!!final)}
function hideNetOverlay(){const o=document.getElementById('netOv');if(o)o.classList.remove('on')}

// ---------- lobby 1x1 (somente PC) ----------
function lobbyStatus(t,err,ok){const s=document.getElementById('nStatus');if(s){s.textContent=t;s.className='nst'+(err?' err':'')+(ok?' ok':'')}const go=document.getElementById('nGo');if(go)go.disabled=!(NET.role==='host'&&NET.hello)}
function closeLobby(){const s=document.getElementById('netScr');if(s)s.classList.remove('on')}
function openLobby(){let s=document.getElementById('netScr');if(!s){s=document.createElement('section');s.className='scr';s.id='netScr';document.body.appendChild(s)}
 const civOpts=Object.entries(CIVS).map(([k,c])=>'<option value="'+k+'"'+(k===pick1?' selected':'')+'>'+escT(c.n)+'</option>').join('');
 const mapOpts=Object.entries(MAPS).map(([k,m])=>'<option value="'+k+'"'+(k===MAPID?' selected':'')+'>'+escT(m.n)+'</option>').join('');
 if(!ONLINE_OK){s.innerHTML='<div class="box nlob"><h1>🌐 Multijogador 1x1 (PC)</h1><p>O modo online usa conexão direta entre os dois PCs (WebRTC/PeerJS). A página publicada no Claude roda num quadro protegido que bloqueia esse tipo de conexão, então o 1x1 funciona no <b>arquivo PC Online</b>: o mesmo jogo, com a rede ligada.</p><ol><li>Baixe o arquivo abaixo (os dois jogadores precisam dele).</li><li>Abra o arquivo no Chrome, Edge ou Firefox do PC.</li><li>Um cria a sala e passa o código; o outro entra com o código.</li></ol><div class="row"><button id="nDl">⬇ Baixar arquivo PC Online</button><button id="nBack" class="alt">Voltar</button></div><p class="nst" id="nStatus"></p></div>';
  s.classList.add('on');document.getElementById('nBack').onclick=()=>s.classList.remove('on');document.getElementById('nDl').onclick=downloadOnlineBuild;return}
 s.innerHTML='<div class="box nlob"><h1>🌐 Multijogador 1x1 (PC)</h1><div class="ngrid"><div class="ncol"><h2>Criar sala</h2><label>Mapa<select id="nMap">'+mapOpts+'</select></label><label>Sua civilização<select id="nCivH">'+civOpts+'</select></label><button id="nHost">Criar sala 1x1</button><div class="ncode" id="nCodeBox" hidden><span>Código:</span><b id="nCode">-----</b><button id="nCopy" class="alt">Copiar código</button></div><button id="nGo" disabled>⚔ Começar 1x1</button></div>'+
  '<div class="ncol"><h2>Entrar na sala</h2><label>Código da sala<input id="nJoinCode" maxlength="5" autocomplete="off" spellcheck="false" placeholder="EX: K7Q2M"></label><label>Sua civilização<select id="nCivG">'+civOpts+'</select></label><button id="nJoin">Entrar na sala</button></div></div>'+
  '<p class="nst" id="nStatus">Escolha criar uma sala ou entrar com um código.</p><p class="nhelp">Os dois jogadores usam o mesmo arquivo PC Online. O deus maior e os deuses menores seguem as escolhas da tela inicial para a civilização selecionada (ou o primeiro deus dela). O mapa, as regras e a seed são do anfitrião.</p><div class="row"><button id="nLeave" class="alt">Sair / Cancelar</button></div></div>';
 s.classList.add('on');const $i=id=>document.getElementById(id);
 const setCiv=c=>{if(!CIVS[c])return;if(pick1!==c){pick1=c;pickG=CIVS[c].majors[0];pickM={2:0,3:0,4:0,5:0,6:0}}};
 $i('nHost').onclick=async()=>{setCiv($i('nCivH').value);NET.map=$i('nMap').value;MAPID=NET.map;$i('nHost').disabled=true;try{await hostRoom(t=>lobbyStatus(t));$i('nCodeBox').hidden=false;$i('nCode').textContent=NET.code}catch(e){lobbyStatus('⚠ '+((e&&e.message)||'Falha ao criar a sala.'),true);$i('nHost').disabled=false;netReset()}};
 $i('nCopy').onclick=async()=>{try{await navigator.clipboard.writeText(NET.code);lobbyStatus('Código copiado: '+NET.code,false,true)}catch(e){const r=document.createRange();r.selectNodeContents($i('nCode'));const sl=getSelection();sl.removeAllRanges();sl.addRange(r);lobbyStatus('Selecione e copie o código: '+NET.code)}};
 $i('nGo').onclick=()=>{if(NET.role==='host'&&NET.hello){closeLobby();hostStart()}};
 $i('nJoin').onclick=async()=>{const code=$i('nJoinCode').value.trim().toUpperCase();if(!/^[A-Z0-9]{5}$/.test(code)){lobbyStatus('⚠ Digite o código de 5 caracteres.',true);return}setCiv($i('nCivG').value);$i('nJoin').disabled=true;
  try{await joinRoom(code,t=>lobbyStatus(t));lobbyStatus('Conectado. Aguardando o anfitrião começar...',false,true)}catch(e){netError(e);$i('nJoin').disabled=false;netReset()}};
 $i('nLeave').onclick=()=>{netReset();s.classList.remove('on')}}
// baixa o próprio jogo com a rede ligada (a página publicada lê o próprio arquivo e grava o PC Online)
async function downloadOnlineBuild(){lobbyStatus('Preparando o arquivo...');try{const r=await fetch(location.href,{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);let h=await r.text();if(!/Era dos Deuses/.test(h))throw new Error('conteúdo inesperado');
  h=h.replace(/window\.PLATFORM='[A-Z]+';window\.OTHER_URL='[^']*';/,"window.PLATFORM='PC';window.OTHER_URL='';window.ONLINE=true;");if(!/window\.ONLINE=true/.test(h))h=h.replace('<'+'script>','<'+'script>window.PLATFORM=\'PC\';window.ONLINE=true;<'+'/script><'+'script>');
  downloadBlob(new Blob([h],{type:'text/html'}),'era-dos-deuses-pc-online.html');lobbyStatus('Arquivo pronto: era-dos-deuses-pc-online.html',false,true)}
 catch(e){lobbyStatus('⚠ Não consegui gerar o arquivo aqui ('+((e&&e.message)||'erro')+'). Peça o arquivo PC Online ao Claude no chat.',true)}}
function downloadBlob(b,name){if(typeof DLNS!=='undefined'&&DLNS){DLNS.save({filename:name,data:b}).catch(()=>{});return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
if(IS_PC){const st=document.querySelector('#title .tstart');if(st&&!document.getElementById('bNet')){const b=document.createElement('button');b.id='bNet';b.className='tbtn tnet';b.textContent=ONLINE_OK?'🌐 Multijogador 1x1 (PC)':'🌐 Multijogador 1x1 (PC)';b.onclick=openLobby;st.appendChild(b)}
 const css=document.createElement('style');css.textContent=`
.tnet{margin-left:auto;align-self:center;min-height:46px;padding:0 18px;border-radius:10px;border:2px solid #6ab0e8;background:linear-gradient(180deg,#1e4a74,#0e2a48);color:#e8f4ff;font-weight:800;cursor:pointer}
.nlob{max-width:860px;color:#2a1a0a}.nlob h1{font-size:28px;margin:0 0 10px}.nlob h2{font-size:18px;margin:0 0 8px;color:#6a3e10}.nlob ol,.nlob p{line-height:1.45}
.ngrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.ncol{display:flex;flex-direction:column;gap:9px;padding:12px;border-radius:12px;background:rgba(90,60,20,.1);border:1px solid rgba(120,80,30,.35)}
.nlob label{display:flex;flex-direction:column;gap:4px;font-size:13px}.nlob select,.nlob input{font:inherit;font-size:16px;padding:8px 10px;border-radius:8px;border:1px solid #8a6a3a;background:#1c140c;color:#f4e6c4}
.nlob input{letter-spacing:.3em;text-transform:uppercase;font-weight:800}.nlob button{font:inherit;font-weight:800;min-height:44px;padding:0 14px;border-radius:9px;border:2px solid #c9a24a;background:linear-gradient(180deg,#5a3a14,#2e1c08);color:#fff2c8;cursor:pointer}
.nlob button.alt{background:rgba(255,255,255,.55);border-color:#8a6a3a;color:#3a2410}.nlob button:disabled{opacity:.45;cursor:default}
.ncode{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.ncode[hidden]{display:none}.ncode b{font-size:28px;letter-spacing:.25em;color:#1e6a30;background:#fff8e4;padding:2px 10px;border-radius:8px;border:1px dashed #6a8a40}.nst{min-height:22px;margin:10px 0 4px;font-weight:700}.nst.err{color:#a8241a}.nst.ok{color:#1e6a30}.nhelp{font-size:12.5px;color:#4a3420}
#netOv{position:fixed;inset:0;display:none;place-items:center;z-index:9998;background:rgba(6,4,2,.55)}#netOv.on{display:grid}#netOv .nbox{padding:18px 22px;border-radius:12px;background:#1c140c;border:2px solid #c9a24a;color:#f4e6c4;max-width:420px;text-align:center;font-weight:700}
#netOv .row{display:flex;gap:8px;justify-content:center;margin-top:10px;flex-wrap:wrap}#netOv button{font:inherit;font-weight:800;min-height:40px;padding:0 14px;border-radius:9px;border:2px solid #c9a24a;background:#3a2410;color:#fff2c8;cursor:pointer}
@media (max-width:760px){.ngrid{grid-template-columns:1fr}}`;document.head.appendChild(css)}
// ganchos de teste (transporte local entre duas abas, sem internet)
window.__netTest={attach:(role,send,onRecv)=>{netReset();NET.role=role;attachTransport({send:o=>send(JSON.stringify(o)),onMessage:fn=>onRecv(s=>fn(JSON.parse(s))),onClose:()=>{},close:()=>{}})},hostStart,hello:()=>netSend({t:'HELLO',v:NET.ver,civ:pick1,god:pickG,plan:planFromPicks()}),NET};


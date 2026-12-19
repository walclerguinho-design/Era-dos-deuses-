// ================= Plataformas: Versão PC (notebook) e Versão Mobile (celular) =================
// A regra do jogo é uma só; esta camada muda apenas interface, controles, efeitos e desempenho.
const PLAT=window.PLATFORM==='MOBILE'?'MOBILE':'PC',IS_PC=PLAT==='PC',IS_MOB=!IS_PC;
const PLATCFG={PC:{nome:'Versão PC',partsMax:260,fxMax:120,projMax:220,ambient:1},MOBILE:{nome:'Versão Mobile',partsMax:110,fxMax:60,projMax:140,ambient:0}}[PLAT];
document.body.classList.add(IS_PC?'plat-pc':'plat-mobile');
PERF.partsMax=PLATCFG.partsMax;PERF.fxMax=PLATCFG.fxMax;PERF.projMax=PLATCFG.projMax;
// ---------- Mobile: efeitos de chão mais leves e interface para o polegar ----------
if(IS_MOB){const dRG=drawResGrounds,dBC=drawBldContact;drawResGrounds=function(onScr){if(CAM.z>=1.05)dRG(onScr)};drawBldContact=function(onScr){if(CAM.z>=1.2)dBC(onScr)}}
{const st=document.createElement('style');st.textContent=`
body.plat-mobile #cmds button{min-height:46px}body.plat-mobile .idle button{min-height:38px;min-width:96px}body.plat-mobile .tbtn{min-width:38px;min-height:34px}
body.plat-mobile #pcSide,body.plat-mobile .pc-only{display:none!important}body.plat-pc .mob-only{display:none!important}
#pcSide{position:absolute;right:8px;top:8px;bottom:8px;width:252px;overflow-y:auto;z-index:6;background:linear-gradient(180deg,rgba(20,15,9,.86),rgba(12,9,5,.86));border:1px solid rgba(201,162,74,.55);border-radius:10px;padding:8px 10px;color:#f4ead2;font:12px/1.35 system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.4)}
#pcSide h4{margin:8px 0 3px;font:700 12px Georgia,serif;color:#e8c46a;letter-spacing:.04em;border-bottom:1px solid rgba(201,162,74,.3);padding-bottom:2px}#pcSide h4:first-child{margin-top:0}
#pcSide .r{display:flex;justify-content:space-between;gap:6px}#pcSide .r b{font-weight:600}#pcSide .dim{opacity:.7}#pcSide .ok{color:#9be3a4}#pcSide .bad{color:#ff9a8a}
#pcSide .bar{height:5px;background:rgba(255,255,255,.12);border-radius:3px;overflow:hidden;margin:2px 0 4px}#pcSide .bar i{display:block;height:100%;background:linear-gradient(90deg,#c9a24a,#ffe08a)}
#pcSide .x{position:absolute;right:6px;top:4px;cursor:pointer;opacity:.7}body.plat-pc.side-on .idle{right:270px!important}body.plat-pc.side-on .msg{right:270px}
#helpScr .box{max-width:720px}#helpScr table{width:100%;border-collapse:collapse;font-size:14px;text-align:left}#helpScr td{padding:4px 8px;border-bottom:1px solid rgba(201,162,74,.25)}#helpScr kbd{background:#2a2016;border:1px solid #6a5430;border-radius:4px;padding:1px 6px;font:600 12px monospace;color:#ffe8b0}
.platLink{display:inline-block;margin-top:8px;margin-left:6px}`;document.head.appendChild(st)}
// ---------- PC: painel estratégico lateral ----------
let SIDE_ON=IS_PC&&innerWidth>=1100,SIDE_T=0;
function sideEl(){let el=document.getElementById('pcSide');if(!el&&IS_PC){el=document.createElement('div');el.id='pcSide';const mw=document.querySelector('.mapw');if(mw)mw.appendChild(el)}return el}
function incomeTick(){if(!G)return;const p=G.P[ME];if(!G.incH)G.incH=[];if(!G.incH.length||G.t-G.incH[G.incH.length-1].t>=5){G.incH.push({t:G.t,s:Object.assign({},p.stat)});if(G.incH.length>13)G.incH.shift()}}
function incomePerMin(k){const H=G&&G.incH;if(!H||H.length<2)return 0;const a=H[0],b=H[H.length-1];const dt=b.t-a.t;return dt>0?Math.round((b.s[k]-a.s[k])/dt*60):0}
function renderSide(){const el=sideEl();if(!el)return;document.body.classList.toggle('side-on',SIDE_ON&&!!G);el.style.display=SIDE_ON&&G?'block':'none';if(!SIDE_ON||!G)return;const p=G.P[ME];
 const mine=G.units.filter(u=>u.team===ME&&!u.dead),vils=mine.filter(u=>u.cls==='vil');const task={};vils.forEach(u=>{const k=u.st==='build'?'🔨 obra':u.st==='farm'?'🌾 fazenda':(u.st==='gather'||u.st==='toDrop')&&u.gk?(RES_I[u.gk]||'')+' '+lc(RES_N[u.gk]||u.gk):u.st==='idle'?'😴 ocioso':u.st==='pray'?'🙏 adoração':'🚶 outros';task[k]=(task[k]||0)+1});
 const cls={inf:'Infantaria',arc:'Arqueiros',cav:'Cavalaria',hero:'Heróis',siege:'Cerco',myth:'Míticos',boat:'Barcos'};const cnt={};mine.forEach(u=>{if(cls[u.cls])cnt[u.cls]=(cnt[u.cls]||0)+1});
 const myth=mine.filter(u=>u.cls==='myth'&&!u.isClone).slice(0,8).map(u=>{const S=MSK[u.type],cd=Math.max(0,Math.ceil((u.mskCd||0)-G.t));return'<div class="r"><span>'+(UT[u.type].ic||'✦')+' '+UT[u.type].n.split(',')[0]+'</span><span class="'+(cd?'dim':'ok')+'">'+(S?(cd?cd+' s':'pronta'):'—')+'</span></div>'}).join('');
 let era='';if(p.ageRes)era='<div class="r"><span>→ '+AGES[p.ageRes.to]+'</span><b>'+Math.floor(p.ageRes.t/p.ageRes.dur*100)+'%</b></div><div class="bar"><i style="width:'+Math.floor(p.ageRes.t/p.ageRes.dur*100)+'%"></i></div>';
 else if(p.age<AGE_MAX){const miss=ageReqMissing(p,p.age+1),mt=missingTxt(p,AGECOST[p.age+1]);era='<div class="r"><span>Próxima: '+AGES[p.age+1]+'</span></div><div class="'+(miss?'bad':'ok')+'">'+(miss?'Construir: '+miss:'Construções ok')+'</div><div class="'+(mt?'bad':'ok')+'">'+(mt||'Recursos ok')+'</div>'}else era='<div class="ok">Era máxima alcançada</div>';
 const res=G.blds.filter(b=>b.team===ME&&b.q.length&&b.q[0].k==='tech').map(b=>{const T=TECHS[b.q[0].id];return T?'<div class="r"><span>'+T.ic+' '+T.n+'</span><b>'+Math.min(99,Math.floor((b.qt||0)/T.time*100))+'%</b></div>':''}).join('');
 const bon=Object.keys(p.pas||{}).filter(k=>MOD_ADD[k]?p.pas[k]:Math.abs(p.pas[k]-1)>1e-4).slice(0,10).map(k=>'<div class="dim">'+modPhrase(k,p.pas[k])+'</div>').join('')||'<div class="dim">Nenhum ainda</div>';
 el.innerHTML='<span class="x" title="Esconder (Tab)">✕</span><h4>📈 Economia (por minuto)</h4>'+['f','w','g','p','i'].map(k=>'<div class="r"><span>'+RES_I[k]+' '+RES_N[k]+'</span><b>+'+incomePerMin(k)+'</b></div>').join('')+
  '<h4>👷 Aldeões ('+vils.length+')</h4>'+Object.keys(task).sort().map(k=>'<div class="r"><span>'+k+'</span><b>'+task[k]+'</b></div>').join('')+
  '<h4>⚔ Exército ('+aiMil(ME)+' pop)</h4>'+(Object.keys(cnt).map(k=>'<div class="r"><span>'+cls[k]+'</span><b>'+cnt[k]+'</b></div>').join('')||'<div class="dim">Sem tropas</div>')+
  (myth?'<h4>✦ Skills míticas</h4>'+myth:'')+'<h4>🏛 '+AGES[p.age]+'</h4>'+era+(res?'<h4>🔨 Pesquisando</h4>'+res:'')+'<h4>📜 Bônus ativos</h4>'+bon+'<div class="dim" style="margin-top:6px">F1: atalhos · Tab: painel</div>';
 el.querySelector('.x').onclick=()=>{SIDE_ON=false;renderSide()}}
// ---------- PC: grupos de controle, atacar-movendo, manter posição, zoom suave e ajuda ----------
let AMOVE=false;
function amoveTick(){if(!G||G.t-(G.amT||0)<.35)return;G.amT=G.t;
 for(const u of G.units){const a=u.amove;if(!a||u.dead)continue;if(u.st==='attack'&&u.tgt&&!u.tgt.dead)continue;
  let best=null,bd=1e9;for(const o of nearUnits(u.x,u.y,6)){if(o.dead||o.hidden||!hostile(u.team,o.team)||(o.team===2&&o.ast!=='attack'))continue;if(u.team===ME&&!visibleTo(ME,o))continue;const d=hyp(o.x-u.x,o.y-u.y);if(d<bd){bd=d;best=o}}
  if(best){u.st='attack';u.tgt=best;u.auto=true;orderMove(u,best.x,best.y,stat(u,'rng')+.4);continue}
  if(hyp(u.x-a.x,u.y-a.y)<1.6){u.amove=null;continue}if(u.st==='idle'){u.st='move';orderMove(u,a.x,a.y,.8)}}}
function setHold(list){let n=0;list.forEach(u=>{if(u.team===ME&&MILCLS[u.cls]&&!u.dead){u.amove=null;u.guard={x:u.x,y:u.y,r:Math.max(1.2,stat(u,'rng')+.8),hold:true};u.st='idle';u.tgt=null;u.goal=null;u.path=null;n++}});return n}
const cmdUnitsPlat=cmdUnits;
cmdUnits=function(us,x,y,sh,pre){if(AMOVE){AMOVE=false;let n=0;(us||[]).forEach(u=>{if(u.team===ME&&MILCLS[u.cls]&&!u.dead){u.guard=null;u.amove={x,y};u.st='move';u.tgt=null;orderMove(u,x+R()*1.4-.7,y+R()*1.4-.7,.8);n++}});
  if(n){msg('⚔ Atacar-movendo: '+n+' unidade(s).','g');G.fx.push({k:'mark',x,y,t:G.t,col:'#ff7a5a'});SFX.play('click',.6);return}}
 (us||[]).forEach(u=>{if(u.team===ME)u.amove=null});return cmdUnitsPlat(us,x,y,sh,pre)};
const GROUPS_TAP={};
function groupKey(e){const m=/^Digit([1-9])$/.exec(e.code||'');if(!m||!G||$('#title').classList.contains('on'))return false;const n=m[1];if(!G.groups)G.groups={};
 if(e.ctrlKey||e.metaKey||e.shiftKey){e.preventDefault();const us=sel.filter(u=>!u.s&&u.team===ME);if(!us.length){msg('Selecione unidades para formar o grupo '+n+'.','b');return true}G.groups[n]=us.slice();msg('Grupo '+n+' definido ('+us.length+').','g');return true}
 const g=(G.groups[n]||[]).filter(u=>!u.dead&&!u.hidden);if(!g.length){msg('Grupo '+n+' vazio. Use Ctrl ou Shift + '+n+' para criar.');return true}sel=g;selRes=null;renderPanel();
 const now=performance.now();if(now-(GROUPS_TAP[n]||0)<380){let cx=0,cy=0;g.forEach(u=>{cx+=u.x;cy+=u.y});CAM.x=isoX(cx/g.length,cy/g.length);CAM.y=isoY(cx/g.length,cy/g.length)}GROUPS_TAP[n]=now;return true}
let ZT=null;
function zoomAt(f,sx,sy){const z0=ZT?ZT.z:CAM.z;ZT={z:clamp(z0*f,.35,2.2),sx,sy}}
function zoomTick(){if(!ZT)return;const nz=CAM.z+(ZT.z-CAM.z)*.22,w=toWorld(ZT.sx,ZT.sy);CAM.z=Math.abs(ZT.z-nz)<.002?ZT.z:nz;const s=toScreen(w.x,w.y);CAM.x+=(s.x-ZT.sx)/CAM.z;CAM.y+=(s.y-ZT.sy)/CAM.z;if(CAM.z===ZT.z)ZT=null}
function openHelp(){let el=document.getElementById('helpScr');if(!el){el=document.createElement('section');el.className='scr';el.id='helpScr';document.body.appendChild(el)}const wasP=paused;paused=true;
 const R2=(k,d)=>'<tr><td>'+k.split(' ').map(x=>'<kbd>'+x+'</kbd>').join(' ')+'</td><td>'+d+'</td></tr>';
 el.innerHTML='<div class="box"><h1 style="font-size:24px">⌨ Atalhos da Versão PC</h1><table>'+R2('Botão-esq + arrastar','Seleção por caixa (Shift soma à seleção)')+R2('Botão-dir','Mover, coletar, construir ou atacar')+R2('Q → botão-dir','Atacar-movendo (luta com quem encontrar no caminho)')+
  R2('G','Ficar de guarda no local')+R2('Z','Manter posição (não persegue)')+R2('X','Parar')+R2('Ctrl/Shift + 1…9','Criar grupo de controle')+R2('1…9','Selecionar grupo (duas vezes: centraliza)')+
  R2('. ,','Aldeão ocioso · exército inteiro')+R2('M','Criaturas míticas')+R2('H','Centralizar no Centro da Cidade')+R2('W A S D / setas','Mover a câmera')+R2('Roda do mouse','Zoom suave na posição do cursor')+R2('Espaço','Pausar')+R2('+ −','Velocidade do jogo')+
  R2('Tab','Mostrar/esconder painel estratégico')+R2('B','Bônus ativos')+R2('F','Tela cheia')+R2('Esc','Cancelar ação')+'</table><div class="row" style="justify-content:center;margin-top:10px"><button class="go" id="helpClose">Fechar</button></div></div>';
 el.classList.add('on');document.getElementById('helpClose').onclick=()=>{el.classList.remove('on');paused=wasP&&!!G}}
// ---------- PC: ambiente vivo (sombras de nuvens e bandos de pássaros) ----------
const AMB={clouds:[],birds:[],spr:null,t:0};
function ambInit(){AMB.clouds=[];for(let i=0;i<7;i++)AMB.clouds.push({x:R()*N,y:R()*N,s:6+R()*7,v:.25+R()*.2});AMB.birds=[];AMB.t=0;
 if(!AMB.spr){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(10,14,24,.55)');g.addColorStop(.6,'rgba(10,14,24,.28)');g.addColorStop(1,'rgba(10,14,24,0)');x.fillStyle=g;x.fillRect(0,0,128,128);AMB.spr=c}}
function ambDraw(dt){if(!PLATCFG.ambient||!G)return;if(!AMB.clouds.length)ambInit();const d=Math.min(.05,dt)*speed*(paused?0:1);
 X.save();X.setTransform(dpr,0,0,dpr,0,0);X.globalAlpha=.16;
 for(const c of AMB.clouds){c.x+=c.v*d;c.y-=c.v*.35*d;if(c.x>N+10){c.x=-10;c.y=R()*N}if(c.y<-10)c.y=N+10;const s=toScreen(c.x,c.y),rw=c.s*TW*.5*CAM.z,rh=rw*.5;if(s.x<-rw||s.x>vw+rw||s.y<-rh||s.y>vh+rh)continue;X.drawImage(AMB.spr,s.x-rw,s.y-rh,rw*2,rh*2)}
 X.globalAlpha=1;AMB.t-=d;if(AMB.t<=0&&AMB.birds.length<2){AMB.t=25+R()*30;const y0=R()*vh*.6+20,dir=R()<.5?1:-1;AMB.birds.push({x:dir>0?-40:vw+40,y:y0,dir,n:4+(R()*4|0),ph:0})}
 for(const b of AMB.birds){b.x+=b.dir*60*d*2;b.y-=6*d;b.ph+=d*9;X.strokeStyle='rgba(20,18,16,.75)';X.lineWidth=1.4;for(let i=0;i<b.n;i++){const bx=b.x-b.dir*(i%2?1:0)*14-b.dir*Math.floor(i/2)*16,by=b.y+Math.floor((i+1)/2)*7*(i%2?1:-1),w=Math.sin(b.ph+i)*3;
   X.beginPath();X.moveTo(bx-6,by-w);X.quadraticCurveTo(bx-3,by-3,bx,by);X.quadraticCurveTo(bx+3,by-3,bx+6,by-w);X.stroke();X.fillStyle='rgba(0,0,0,.12)';X.fillRect(bx-3,by+40,6,2)}}
 AMB.birds=AMB.birds.filter(b=>b.x>-80&&b.x<vw+80);X.restore()}
// ---------- integração com o laço e a interface ----------
let PLAT_LAST=performance.now();
const renderPlatCore=render;
render=function(){const n=performance.now(),dt=(n-PLAT_LAST)/1000;PLAT_LAST=n;if(IS_PC)try{zoomTick()}catch(e){ZT=null}renderPlatCore();if(IS_PC&&G)try{ambDraw(dt)}catch(e){}};
const updatePlatCore=update;update=function(dt){updatePlatCore(dt);if(G&&!G.over)try{incomeTick();if(IS_PC)amoveTick()}catch(e){loopFault('plataforma',e)}};
const renderTopPlat=renderTop;renderTop=function(){renderTopPlat();if(IS_PC){SIDE_T=(SIDE_T+1)%2;if(!SIDE_T)renderSide();const top=document.getElementById('top');if(top&&!document.getElementById('bHelp')){const b=document.createElement('button');b.className='tbtn';b.id='bHelp';b.title='Atalhos (F1)';b.textContent='⌨';b.onclick=openHelp;top.appendChild(b)}}};
const startGamePlat=startGame;startGame=function(...a){AMOVE=false;ZT=null;AMB.clouds=[];AMB.birds=[];const r=startGamePlat(...a);if(G)G.incH=[];renderSide();return r};
if(IS_PC){cv.addEventListener('wheel',e=>{if(!G)return;e.preventDefault();e.stopImmediatePropagation();const r=cv.getBoundingClientRect();zoomAt(e.deltaY<0?1.14:1/1.14,e.clientX-r.left,e.clientY-r.top)},{passive:false,capture:true})}
addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)||!IS_PC)return;
 if(e.key==='F1'||e.key==='?'){e.preventDefault();openHelp();return}if(!G||$('#title').classList.contains('on'))return;if(groupKey(e))return;const k=lc(e.key);
 if(k==='tab'){e.preventDefault();SIDE_ON=!SIDE_ON;renderSide()}
 else if(k==='q'&&sel.some(u=>u.team===ME&&MILCLS[u.cls])){AMOVE=true;msg('⚔ Atacar-movendo: clique com o botão direito no destino (Esc cancela).','')}
 else if(k==='z'&&sel.length){const n=setHold(sel);if(n){msg('⛔ '+n+' unidade(s) mantendo posição.','g');renderPanel()}}
 else if(k==='x'&&sel.length){sel.forEach(u=>{if(u.team===ME&&!u.s){u.guard=null;u.amove=null;u.st='idle';u.tgt=null;u.goal=null;u.path=null}});renderPanel()}
 else if(k==='+'||k==='='){speed=Math.min(3,speed+1);renderTop()}else if(k==='-'){speed=Math.max(1,speed-1);renderTop()}
 else if(k==='escape'&&AMOVE){AMOVE=false;msg('Atacar-movendo cancelado.')}});
// ---------- tela inicial: identificação da versão e link para a outra ----------
{const h=document.querySelector('#title header');if(h&&!document.getElementById('platTag')){const t=document.createElement('div');t.id='platTag';t.className='tsub';t.style.marginTop='6px';
 t.innerHTML='<b>'+PLATCFG.nome+'</b>'+(window.OTHER_URL?' <a class="tbtn platLink" href="'+window.OTHER_URL+'" target="_blank" rel="noopener">'+(IS_PC?'📱 Abrir Versão Mobile':'💻 Abrir Versão PC')+'</a>':'');h.appendChild(t);
 if(IS_PC&&window.OTHER_URL&&matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<820)setTimeout(()=>alertBox('Você está num celular: a Versão Mobile roda mais leve e foi feita para toque. Use o botão "📱 Abrir Versão Mobile".'),1200)}}


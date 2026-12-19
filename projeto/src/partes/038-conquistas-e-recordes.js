/* ======================= p124: CONQUISTAS E RECORDES =======================
 Salvos no aparelho (localStorage 'edd_conq'). Avaliados durante a partida (a cada 2 s) e no placar final.
 Botão "🏆 Conquistas" na tela inicial; aviso dourado ao desbloquear; o placar final mostra o que foi
 conquistado e os recordes batidos. Partidas online (1x1) e de campanha também contam. */
const CQ_KEY='edd_conq';
function cqLoad(){try{const d=JSON.parse(localStorage.getItem(CQ_KEY)||'{}');return{un:d.un||{},rec:d.rec||{},civW:d.civW||{},mapW:d.mapW||{}}}catch(e){return{un:{},rec:{},civW:{},mapW:{}}}}
function cqSave(d){try{localStorage.setItem(CQ_KEY,JSON.stringify(d))}catch(e){}}
// contexto da partida atual, usado pelas regras
function cqCtx(){const p=G.P[ME],F=TEAMS.filter(t=>t!==ME&&G.P[t]),en=F.filter(t=>hostile(ME,t)),al=F.filter(t=>!hostile(ME,t));
 const st=p.stat||{};return{p,en,al,juntos:en.length>1&&en.every(t=>!hostile(en[0],t)),diff:G.diff|0,civ:p.civ,map:typeof MAPID!=='undefined'?MAPID:'',min:G.t/60,
  res:(st.f|0)+(st.w|0)+(st.g|0)+(st.p|0)+(st.i|0),age:p.age|0,kills:p.kills|0,lost:p.lost|0,wl:p.wl|0,pop:p.pop|0,camp:!!G.camp,
  myth:G.units.filter(u=>u.team===ME&&!u.dead&&UT[u.type]&&UT[u.type].cls==='myth').length,hero:G.units.some(u=>u.team===ME&&!u.dead&&UT[u.type]&&UT[u.type].cls==='hero')}}
// lista de conquistas: v = só conta na vitória; t(c,d) = teste (c: contexto, d: dados salvos)
const CONQ=[
 {id:'v1',ic:'⚔',n:'Primeira vitória',d:'Vença uma partida.',v:1,t:c=>true},
 {id:'dif',ic:'💀',n:'Favorito dos deuses',d:'Vença no Difícil.',v:1,t:c=>c.diff>=2},
 {id:'v3',ic:'👑',n:'Contra o mundo',d:'Vença contra 3 civilizações.',v:1,t:c=>c.en.length>=3},
 {id:'cerco',ic:'🛡',n:'Cercado e invicto',d:'Vença com 2 ou mais inimigos aliados contra você.',v:1,t:c=>c.en.length>=2&&c.juntos},
 {id:'time',ic:'🤝',n:'Irmãos de armas',d:'Vença uma partida com um aliado.',v:1,t:c=>c.al.length>=1},
 {id:'mar',ic:'🏛',n:'Maravilha do mundo',d:'Vença pela Maravilha.',v:1,t:(c,d,how)=>how==='wonder'},
 {id:'blitz',ic:'⚡',n:'Guerra relâmpago',d:'Vença em menos de 15 minutos.',v:1,t:c=>c.min<15},
 {id:'estr',ic:'🧠',n:'Estrategista',d:'Vença perdendo menos de 10 unidades.',v:1,t:c=>c.lost<10},
 {id:'civ5',ic:'🗺',n:'Viajante dos panteões',d:'Vença com 5 civilizações diferentes.',v:1,t:(c,d)=>Object.keys(d.civW).length>=5},
 {id:'civAll',ic:'🌍',n:'Senhor de todos os panteões',d:'Vença com todas as civilizações.',v:1,t:(c,d)=>Object.keys(CIVS).every(k=>d.civW[k])},
 {id:'mapAll',ic:'🧭',n:'Conquistador de terras',d:'Vença em todos os mapas.',v:1,t:(c,d)=>Object.keys(MAPS).every(k=>d.mapW[k])},
 {id:'era6',ic:'🌟',n:'Era dos Deuses',d:'Chegue à última era.',t:c=>c.age>=6},
 {id:'ador',ic:'🙏',n:'Devoção total',d:'Chegue à adoração 5/5.',t:c=>c.wl>=5},
 {id:'mit5',ic:'🐉',n:'Exército mítico',d:'Tenha 5 criaturas míticas ao mesmo tempo.',t:c=>c.myth>=5},
 {id:'heroi',ic:'🦸',n:'Sangue divino',d:'Tenha um herói divino em campo.',t:c=>c.hero},
 {id:'k100',ic:'🗡',n:'Cem batalhas',d:'Abata 100 unidades numa partida.',t:c=>c.kills>=100},
 {id:'pop100',ic:'👥',n:'Império populoso',d:'Chegue a 100 de população.',t:c=>c.pop>=100},
 {id:'res20',ic:'💰',n:'Tesouro dos reis',d:'Colete 20.000 recursos numa partida.',t:c=>c.res>=20000},
 {id:'seq3',ic:'🔥',n:'Imparável',d:'Vença 3 partidas seguidas.',v:1,t:(c,d)=>(d.rec.seq|0)>=3},
 {id:'p10',ic:'🎖',n:'Veterano',d:'Jogue 10 partidas.',t:(c,d)=>(d.rec.jogos|0)>=10,fim:1},
];
const REC_LBL=[['jogos','Partidas jogadas'],['vit','Vitórias'],['der','Derrotas'],['seqMax','Maior sequência de vitórias'],['rapida','Vitória mais rápida','t'],
 ['kills','Mais abates numa partida'],['res','Mais recursos numa partida'],['pop','Maior população'],['tempo','Tempo total jogado','t']];
const fmtMin=m=>m>=60?Math.floor(m/60)+'h '+String(Math.round(m%60)).padStart(2,'0')+'min':Math.floor(m)+'min '+String(Math.round(m%1*60)).padStart(2,'0')+'s';
let CQ_NEW=[];
function cqToast(c){let box=document.getElementById('cqToasts');if(!box){box=document.createElement('div');box.id='cqToasts';document.body.appendChild(box)}
 const el=document.createElement('div');el.className='cqT';el.innerHTML='<span>'+c.ic+'</span><div><small>Conquista desbloqueada!</small><b>'+c.n+'</b></div>';box.appendChild(el);
 try{SFX.play('ok')}catch(e){}setTimeout(()=>el.classList.add('out'),4200);setTimeout(()=>el.remove(),4800)}
function cqUnlock(d,c){if(d.un[c.id])return false;d.un[c.id]=Date.now();CQ_NEW.push(c.id);cqToast(c);return true}
// durante a partida: conquistas que não exigem vitória
setInterval(()=>{try{if(!G||G.over||!G.P||!G.P[ME]||paused)return;const c=cqCtx(),d=cqLoad();let mud=false;for(const q of CONQ)if(!q.v&&!q.fim&&!d.un[q.id]&&q.t(c,d))mud=cqUnlock(d,q)||mud;if(mud)cqSave(d)}catch(e){}},2000);
{const sgC=startGame;startGame=function(){CQ_NEW=[];G&&(G.cqDone=false);const r=sgC.apply(this,arguments);if(G)G.cqDone=false;return r}}
// fim de partida: recordes + conquistas, e um quadro no placar
{const egC=endGame;endGame=function(win,how){const r=egC.apply(this,arguments);try{cqFim(win,how)}catch(e){console.warn('[conquistas]',e)}return r}}
function cqFim(win,how){if(!G||G.cqDone)return;G.cqDone=true;const c=cqCtx(),d=cqLoad(),R=d.rec,novos=[];
 const bate=(k,v,menor)=>{if(v===undefined||v===null)return;if(R[k]===undefined||(menor?v<R[k]:v>R[k])){if(R[k]!==undefined)novos.push(k);R[k]=v}};
 R.jogos=(R.jogos|0)+1;R.tempo=(R.tempo||0)+c.min;if(win){R.vit=(R.vit|0)+1;R.seq=(R.seq|0)+1;d.civW[c.civ]=(d.civW[c.civ]|0)+1;if(c.map)d.mapW[c.map]=(d.mapW[c.map]|0)+1}else{R.der=(R.der|0)+1;R.seq=0}
 bate('seqMax',R.seq|0);if(win)bate('rapida',+c.min.toFixed(2),true);bate('kills',c.kills);bate('res',c.res);bate('pop',c.pop);
 for(const q of CONQ){if(d.un[q.id]||(q.v&&!win))continue;if(q.t(c,d,how))cqUnlock(d,q)}
 cqSave(d);
 const box=document.getElementById('endBox');if(!box)return;const row=box.querySelector('.row');const el=document.createElement('div');el.className='cqEnd';
 const ganhas=CQ_NEW.map(id=>CONQ.find(q=>q.id===id)).filter(Boolean);
 el.innerHTML=(ganhas.length?'<h3>🏆 Conquistas desta partida</h3><div class="cqChips">'+ganhas.map(q=>'<span>'+q.ic+' '+q.n+'</span>').join('')+'</div>':'')+
  (novos.length?'<h3>📈 Novo recorde!</h3><div class="cqChips">'+novos.map(k=>{const L=REC_LBL.find(x=>x[0]===k);return'<span>'+(L?L[1]:k)+': '+(L&&L[2]==='t'?fmtMin(R[k]):R[k])+'</span>'}).join('')+'</div>':'')+
  '<p class="cqSub">'+Object.keys(d.un).length+' de '+CONQ.length+' conquistas · '+(R.vit|0)+' vitórias em '+(R.jogos|0)+' partidas'+(R.seq>1?' · sequência atual: '+R.seq:'')+'</p>';
 if(row)row.insertAdjacentElement('beforebegin',el);else box.appendChild(el)}
// tela de conquistas e recordes
function openConq(){let el=document.getElementById('cqScr');if(!el){el=document.createElement('section');el.className='scr';el.id='cqScr';document.body.appendChild(el)}
 const d=cqLoad(),R=d.rec,ok=Object.keys(d.un).length;
 el.innerHTML='<div class="box cqBox"><h1>🏆 Conquistas e recordes</h1><p class="cqSub">'+ok+' de '+CONQ.length+' conquistas desbloqueadas</p><div class="cqBar"><i style="width:'+Math.round(ok/CONQ.length*100)+'%"></i></div>'+
  '<div class="cqGrid">'+CONQ.map(q=>{const t=d.un[q.id];return'<div class="cqI'+(t?' on':'')+'"><span>'+(t?q.ic:'🔒')+'</span><div><b>'+q.n+'</b><small>'+q.d+'</small>'+(t?'<em>'+new Date(t).toLocaleDateString('pt-BR')+'</em>':'')+'</div></div>'}).join('')+'</div>'+
  '<h2>📈 Recordes</h2><table class="cqRec">'+REC_LBL.map(([k,n,tp])=>'<tr><td>'+n+'</td><td>'+(R[k]===undefined?'—':tp==='t'?fmtMin(R[k]):R[k].toLocaleString('pt-BR'))+'</td></tr>').join('')+'</table>'+
  '<h2>🏛 Vitórias por civilização</h2><div class="cqChips">'+Object.entries(CIVS).map(([k,cv])=>'<span class="'+(d.civW[k]?'on':'')+'">'+cv.n+': '+(d.civW[k]|0)+'</span>').join('')+'</div>'+
  '<div class="row" style="justify-content:center;margin-top:12px"><button class="go" id="cqClose">Fechar</button></div></div>';
 el.classList.add('on');el.querySelector('#cqClose').onclick=()=>el.classList.remove('on')}
{const st=document.createElement('style');st.textContent=
 '#cqToasts{position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:90;display:flex;flex-direction:column;gap:8px;pointer-events:none}'+
 '.cqT{display:flex;gap:10px;align-items:center;min-width:240px;padding:8px 14px;border-radius:12px;background:linear-gradient(135deg,#3a2a10,#6b4e18);border:2px solid #f2c94c;color:#fff3cf;box-shadow:0 6px 24px #000a;animation:cqIn .35s ease-out;transition:opacity .5s,transform .5s}'+
 '.cqT.out{opacity:0;transform:translateY(-10px)}.cqT span{font-size:26px}.cqT small{display:block;font-size:11px;color:#f2c94c;text-transform:uppercase;letter-spacing:.06em}.cqT b{font-size:15px}'+
 '@keyframes cqIn{from{opacity:0;transform:translateY(-14px) scale(.96)}to{opacity:1;transform:none}}'+
 '.cqBox{max-width:820px;max-height:90vh;overflow:auto}.cqBox h1{font-size:26px;margin:0 0 4px}.cqBox h2{font-size:18px;margin:14px 0 6px}'+
 '.cqSub{text-align:center;opacity:.8;margin:2px 0 8px}.cqBar{height:8px;border-radius:6px;background:#0003;overflow:hidden;margin-bottom:10px}.cqBar i{display:block;height:100%;background:linear-gradient(90deg,#c9a24a,#f2d48a)}'+
 '.cqGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}.cqI{display:flex;gap:8px;align-items:flex-start;padding:8px;border-radius:10px;border:1px solid #0002;background:#0001;opacity:.55}'+
 '.cqI.on{opacity:1;border-color:#c9a24a;background:#f2c94c22}.cqI span{font-size:22px;line-height:1}.cqI b{display:block;font-size:14px}.cqI small{display:block;font-size:12px;opacity:.85}.cqI em{font-size:11px;opacity:.7}'+
 '.cqRec{width:100%;border-collapse:collapse;font-size:14px}.cqRec td{padding:4px;border-bottom:1px solid #0002}.cqRec td:last-child{text-align:right;font-weight:700}'+
 '.cqChips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.cqChips span{padding:3px 9px;border-radius:12px;background:#0002;font-size:13px}.cqChips span.on{background:#f2c94c44}'+
 '.cqEnd{margin-top:10px;text-align:center}.cqEnd h3{font-size:16px;margin:8px 0 4px}';
 document.head.appendChild(st)}
// botão na tela inicial, ao lado de "Campanha" (que é criado com atraso)
function cqBtn(){if(document.getElementById('bConq'))return;const camp=document.getElementById('bCamp');if(!camp)return;const b=document.createElement('button');b.id='bConq';b.className=camp.className;b.style.cssText=camp.style.cssText;b.textContent='🏆 Conquistas';b.onclick=()=>openConq();camp.insertAdjacentElement('afterend',b)}
{let n=0;const iv=setInterval(()=>{cqBtn();if(document.getElementById('bConq')||++n>40)clearInterval(iv)},300)}

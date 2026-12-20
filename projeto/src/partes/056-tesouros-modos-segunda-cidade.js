/* ======================= p130: TESOUROS GUARDADOS · MODOS DE JOGO · SEGUNDA CIDADE =======================
 TESOUROS: baús espalhados pelo mapa, protegidos por criaturas neutras (time 5, "Guardiões", hostis a todos).
  Derrotou os guardiões e chegou perto do baú → recompensa (ouro/comida, favor, ou uma criatura que se junta a você).
 MODOS (tela inicial, junto de Adversários): Clássico · Regicida (cada povo tem um Rei-herói: se ele cair, o povo cai)
  · Rei do Monte (segure o centro do mapa sozinho por 4 min no total) · Sobrevivência (sem inimigos com cidade:
  ondas de criaturas cada vez mais fortes; resista 20 min).
 SEGUNDA CIDADE: aldeões podem erguer outro Centro da Cidade a partir da Era 2 (máx. 3, longe de outros Centros). */
var MODO='classico';
const MODOS={classico:{n:'Clássico',d:'Destrua o Centro da Cidade inimigo (ou erga a Maravilha).'},regicida:{n:'👑 Regicida',d:'Cada povo tem um Rei. Se o seu Rei cair, você perde; derrube os reis inimigos.'},
 monte:{n:'⛰ Rei do Monte',d:'Segure o centro do mapa sem inimigos por perto até somar 4 minutos.'},sobrev:{n:'🌊 Sobrevivência',d:'Sem cidades inimigas: resista 20 minutos a ondas de criaturas.'}};
const GT=5,MONTE_T=240,SOBREV_T=20*60;
if(Array.isArray(TEAMC)&&!TEAMC[GT])TEAMC[GT]='#8a8a8a';
// ---------- tela inicial: escolha do modo ----------
{const mk=()=>{const al=document.getElementById('ally');if(!al||document.getElementById('modo'))return;const d=document.createElement('div');d.className='seg';d.id='modo';
 d.innerHTML=Object.entries(MODOS).map(([k,m])=>'<button data-m="'+k+'"'+(k===MODO?' class="on"':'')+' title="'+m.d+'">'+m.n+'</button>').join('');
 const info=document.createElement('div');info.id='modoInfo';info.style.cssText='font-size:12px;opacity:.85;margin:2px 0 4px';info.textContent=MODOS[MODO].d;
 d.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;MODO=b.dataset.m;d.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));info.textContent=MODOS[MODO].d};
 al.insertAdjacentElement('afterend',d);d.insertAdjacentElement('afterend',info)};mk();setTimeout(mk,500);setTimeout(mk,2000)}
// ---------- utilidades ----------
const mythTier=()=>{const ks=Object.keys(UT).filter(k=>UT[k].cls==='myth'&&UT[k].art2&&!UT[k].fly&&(UT[k].hp|0)>0);
 return{1:ks.filter(k=>UT[k].hp<260),2:ks.filter(k=>UT[k].hp>=260&&UT[k].hp<480),3:ks.filter(k=>UT[k].hp>=480)}};
function guardTeam(){if(!G.P[GT]){const P=newPlayer(GT,'greg','zeus',false);P.out=true;P.guardioes=true;P.age=3;G.P[GT]=P}if(G.side&&G.side[GT]===undefined)G.side[GT]=999;return G.P[GT]}
function landOk(x,y){x|=0;y|=0;if(x<6||y<6||x>N-7||y>N-7)return false;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const k=(y+j)*N+(x+i);if(G.map.block[k]||isWater(x+i,y+j)||G.resAt[k]||G.bldAt[k])return false}return true}
const tcs=()=>G.blds.filter(b=>b.type==='tc'&&!b.dead);
function spawnG(k,x,y){for(let a=0;a<8;a++){const px=x+(Math.random()-.5)*3,py=y+(Math.random()-.5)*3;if(landOk(px,py)){const u=spawnUnit(k,GT,px,py);return u}}return spawnUnit(k,GT,x,y)}
// ---------- tesouros ----------
function genTesouros(){const T=mythTier(),list=[];let tries=0;const n=5;
 while(list.length<n&&tries++<4000){const x=8+Math.random()*(N-16),y=8+Math.random()*(N-16);if(!landOk(x,y))continue;
  if(tcs().some(b=>hyp(b.x-x,b.y-y)<24))continue;if(list.some(s=>hyp(s.x-x,s.y-y)<20))continue;
  const tier=list.length<2?1:list.length<4?2:3,pool=k=>T[k].length?T[k]:T[1];const ks=tier===1?[pick(pool(1)),pick(pool(1))]:tier===2?[pick(pool(2)),pick(pool(1)),pick(pool(1))]:[pick(pool(3)),pick(pool(2)),pick(pool(2))];
  list.push({x:x|0,y:y|0,tier,ks,g:[],claimed:null})}
 for(const s of list)for(const k of s.ks){const u=spawnG(k,s.x+.5,s.y+.5);if(u){u.guard={x:s.x+.5,y:s.y+.5,r:6};u.guardiao=1;s.g.push(u)}}
 G.tes=list}
function premio(s,t){const P=G.P[t],nm=CIVS[P.civ].n;let txt='';
 if(s.tier===1){P.g=(P.g||0)+250;P.f=(P.f||0)+150;txt='250 de ouro e 150 de comida'}
 else if(s.tier===2){P.g=(P.g||0)+300;P.fav=(P.fav||0)+25;txt='300 de ouro e 25 de favor'}
 else{P.g=(P.g||0)+200;const k=s.ks[0];const u=spawnUnit(k,t,s.x+.5,s.y+1.5);txt='200 de ouro e '+(UT[k].n||k)+' passa a lutar por '+(t===ME?'você':'eles')}
 s.claimed=t;msg(t===ME?'💰 Tesouro conquistado: '+txt+'!':'💰 Os '+nm+' saquearam um tesouro guardado.',t===ME?'g':'b')}
function tesTick(){if(!G.tes)return;for(const s of G.tes){if(s.claimed!==null)continue;if(s.g.some(u=>!u.dead))continue;
 let best=null,bd=3.5;for(const u of nearUnits(s.x+.5,s.y+.5,4)){if(u.dead||!G.P[u.team]||u.team===GT||u.team===2||!TEAMS.includes(u.team))continue;const d=hyp(u.x-s.x-.5,u.y-s.y-.5);if(d<bd){bd=d;best=u}}
 if(best)premio(s,best.team)}}
// ---------- regicida ----------
function regStart(){G.reis={};for(const t of TEAMS){if(!G.P[t])continue;const tc=G.blds.find(b=>b.team===t&&b.type==='tc');if(!tc)continue;const u=spawnUnit('hero',t,tc.x+2.5,tc.y+2.5);if(u){u.rei=1;G.reis[t]=u}}
 msg('👑 Regicida: proteja o seu Rei (coroa dourada). Se ele cair, seu povo cai.','g')}
function regTick(){if(!G.reis)return;for(const t in G.reis){const u=G.reis[t];if(!u||!u.dead||u.reiFim)continue;u.reiFim=1;const P=G.P[t];
 msg(+t===ME?'👑 Seu Rei caiu!':'👑 O Rei dos '+CIVS[P.civ].n+' caiu! O povo se rende.',+t===ME?'b':'g');for(const b of G.blds.filter(b=>b.team===+t&&b.type==='tc'&&!b.dead))try{dmg(b,1e9,null)}catch(e){}}}
// ---------- rei do monte ----------
function monteStart(){const c=N/2;let best=null;for(let r=0;r<30&&!best;r++)for(let a=0;a<16&&!best;a++){const x=c+Math.cos(a/16*Math.PI*2)*r,y=c+Math.sin(a/16*Math.PI*2)*r;if(landOk(x,y))best={x:x|0,y:y|0}}
 G.monte=Object.assign(best||{x:c|0,y:c|0},{r:5,sc:{},ai:0});msg('⛰ Rei do Monte: segure o centro do mapa (bandeira) sem inimigos por perto até somar 4 minutos.','g')}
const lado=t=>G.side&&G.side[t]!==undefined?G.side[t]:t;
function monteTick(dt){const M=G.monte;if(!M||G.over)return;const sides=new Set();
 for(const u of nearUnits(M.x+.5,M.y+.5,M.r))if(!u.dead&&isMil(u)&&TEAMS.includes(u.team)&&G.P[u.team]&&!G.P[u.team].out&&hyp(u.x-M.x-.5,u.y-M.y-.5)<=M.r)sides.add(lado(u.team));
 M.dono=sides.size===1?[...sides][0]:null;if(M.dono!==null){M.sc[M.dono]=(M.sc[M.dono]||0)+dt;if(M.sc[M.dono]>=MONTE_T){G.over=true;try{updateFog(true)}catch(e){}const win=M.dono===lado(ME);setTimeout(()=>endGame(win,'monte'),1200)}}
 // as IAs também disputam o monte: mandam tropas paradas para lá de tempos em tempos
 M.ai+=dt;if(M.ai>=25){M.ai=0;for(const a of (G.ais||[])){const t=a.team;if(G.P[t]&&!G.P[t].out)for(const u of G.units)if(u.team===t&&isMil(u)&&u.st!=='attack'&&!u.amove&&Math.random()<.5)u.amove={x:M.x+.5,y:M.y+.5}}}
 monteHud()}
function monteHud(){let h=document.getElementById('monteHud');if(!h){h=document.createElement('div');h.id='monteHud';h.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:40px;z-index:34;padding:3px 10px;border-radius:9px;background:rgba(14,18,26,.85);border:1px solid #c9a24a;color:#f2e6c8;font:700 12px system-ui,sans-serif;pointer-events:none';document.body.appendChild(h)}
 const M=G.monte,f=s=>{s=Math.floor(s||0);return (s/60|0)+':'+String(s%60).padStart(2,'0')},meu=M.sc[lado(ME)]||0;let ini=0;for(const k in M.sc)if(+k!==lado(ME))ini=Math.max(ini,M.sc[k]);
 h.textContent='⛰ Monte '+(M.dono===null?'(livre/disputado)':M.dono===lado(ME)?'(seu)':'(inimigo)')+' · Você '+f(meu)+' · Inimigo '+f(ini)+' / '+f(MONTE_T)}
// ---------- sobrevivência ----------
function sobrevStart(){for(const t of TEAMS){if(t===ME||!G.P[t]||lado(t)===lado(ME))continue;for(const u of G.units.filter(u=>u.team===t&&!u.dead))try{dmg(u,1e9,null)}catch(e){}
  for(const b of G.blds.filter(b=>b.team===t&&!b.dead))try{dmg(b,1e9,null)}catch(e){}G.P[t].out=true;if(G.ais)G.ais=G.ais.filter(a=>a.team!==t)}
 G.onda={n:0,next:240};msg('🌊 Sobrevivência: ondas de criaturas a partir de 4:00. Resista 20 minutos!','g')}
function sobrevTick(){const O=G.onda;if(!O||G.over)return;const meu=G.blds.find(b=>b.team===ME&&b.type==='tc'&&!b.dead);
 if(meu&&G.t>=O.next){O.n++;O.next=G.t+Math.max(55,110-O.n*4);const T=mythTier(),n=O.n<=2?2:Math.min(30,O.n*2);let sp=null;
  for(let i=0;i<300&&!sp;i++){const x=8+Math.random()*(N-16),y=8+Math.random()*(N-16);if(landOk(x,y)&&hyp(x-meu.x,y-meu.y)>34&&!G.blds.some(b=>b.team===ME&&hyp(b.x-x,b.y-y)<22))sp={x,y}}
  if(sp){for(let i=0;i<n;i++){const tier=O.n<=5?1:O.n<=9?(Math.random()<.6?1:2):(Math.random()<.5?2:Math.random()<.5?3:1),pool=T[tier].length?T[tier]:T[1];const u=spawnG(pick(pool),sp.x,sp.y);if(u){u.onda=1;const f=Math.min(1,.4+O.n*.05);u.maxhp=Math.round(u.maxhp*f);u.hp=Math.min(u.hp,u.maxhp);u.amove={x:meu.x,y:meu.y}}}
   msg('🌊 Onda '+O.n+': '+n+' criaturas a caminho!','b')}}
 // criaturas que chegaram sem tropas por perto atacam construções
 for(const u of G.units){if(!u.onda||u.dead||(u.tgt&&!u.tgt.dead)||u.st!=='idle')continue;let best=null,bd=14;for(const b of G.blds){if(b.dead||!TEAMS.includes(b.team)||lado(b.team)!==lado(ME))continue;const d=hyp(b.x-u.x,b.y-u.y);if(d<bd){bd=d;best=b}}
  if(best){u.st='attack';u.tgt=best;try{orderMove(u,best.x,best.y,stat(u,'rng')+(BT[best.type].s||2)/2)}catch(e){}}else if(meu)u.amove={x:meu.x,y:meu.y}}
 let h=document.getElementById('monteHud');if(!h){monteHudBase()}h=document.getElementById('monteHud');const r=Math.max(0,SOBREV_T-G.t),f=s=>(s/60|0)+':'+String(Math.floor(s%60)).padStart(2,'0');
 h.textContent='🌊 Onda '+O.n+' · próxima em '+f(Math.max(0,O.next-G.t))+' · resista mais '+f(r)}
function monteHudBase(){const h=document.createElement('div');h.id='monteHud';h.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:40px;z-index:34;padding:3px 10px;border-radius:9px;background:rgba(14,18,26,.85);border:1px solid #c9a24a;color:#f2e6c8;font:700 12px system-ui,sans-serif;pointer-events:none';document.body.appendChild(h)}
// ---------- ligações com o jogo ----------
{const sgM=startGame;startGame=function(){const h=document.getElementById('monteHud');if(h)h.remove();const r=sgM.apply(this,arguments);
 try{if(G&&!G.net&&!G.camp){G.modo=MODO;guardTeam();if(G.modo!=='sobrev')genTesouros();if(G.modo==='regicida')regStart();if(G.modo==='monte')monteStart();if(G.modo==='sobrev')sobrevStart()}else if(G)G.modo='classico'}catch(e){console.error(e)}return r}}
{const MT={acc:0};const uM=update;update=function(dt){const r=uM.apply(this,arguments);try{if(G&&!G.over&&G.modo){MT.acc+=dt;if(MT.acc>=.5){const d=MT.acc;MT.acc=0;tesTick();if(G.modo==='regicida')regTick();if(G.modo==='monte')monteTick(d);if(G.modo==='sobrev')sobrevTick()}}}catch(e){}return r}}
{const cM=checkEnd;checkEnd=function(){if(G&&G.modo==='sobrev'){if(G.over)return;const has=G.blds.some(b=>b.team===ME&&b.type==='tc'&&!b.dead);
  if(!has){G.over=true;try{updateFog(true)}catch(e){}setTimeout(()=>endGame(false,'sobrev'),1500)}else if(G.t>=SOBREV_T){G.over=true;try{updateFog(true)}catch(e){}setTimeout(()=>endGame(true,'sobrev'),1500)}return}return cM.apply(this,arguments)}}
{const eM=endGame;endGame=function(win,how){const r=eM.apply(this,arguments);try{const T={monte:win?'Você dominou o Monte! Os deuses coroam seu povo.':'O inimigo dominou o Monte.',sobrev:win?'Você resistiu às ondas! Seu povo sobreviveu.':'As criaturas destruíram sua cidade.',
  regicida:''};const p=document.querySelector('#endBox p');if(p&&T[how])p.textContent=T[how];if(G&&G.modo==='regicida'&&p&&how!=='wonder')p.textContent=win?'Os reis inimigos caíram. Seu Rei reina sozinho!':'Seu Rei caiu (ou sua cidade). Os deuses viraram o rosto.'}catch(e){}return r}}
// desenho: baús, bandeira do monte e coroa do rei
{const dR=drawRuins;drawRuins=function(onScr){dR.apply(this,arguments);try{if(!G)return;
 if(G.tes)for(const s of G.tes){if(!G.exp[s.y*N+s.x]||!onScr(s.x+.5,s.y+.5))continue;const sx=isoX(s.x+.5,s.y+.5),sy=isoY(s.x+.5,s.y+.5);X.save();
  if(s.claimed===null){const g=X.createRadialGradient(sx,sy-6,2,sx,sy-6,22);g.addColorStop(0,'rgba(255,220,110,.55)');g.addColorStop(1,'rgba(255,220,110,0)');X.fillStyle=g;X.beginPath();X.arc(sx,sy-6,22,0,7);X.fill()}
  X.fillStyle='#5a3a1a';X.strokeStyle='#2a1a08';X.lineWidth=1.5;X.fillRect(sx-9,sy-12,18,11);X.strokeRect(sx-9,sy-12,18,11);X.fillStyle=s.claimed===null?'#d8a830':'#6a5a40';X.fillRect(sx-9,sy-8,18,2.5);X.fillRect(sx-1.5,sy-12,3,11);
  X.fillStyle='#7a4a22';X.beginPath();if(s.claimed===null){X.moveTo(sx-9,sy-12);X.quadraticCurveTo(sx,sy-20,sx+9,sy-12)}else{X.moveTo(sx-9,sy-12);X.lineTo(sx-6,sy-22);X.lineTo(sx+11,sy-19);X.lineTo(sx+9,sy-12)}X.closePath();X.fill();X.stroke();X.restore()}
 if(G.monte){const M=G.monte,sx=isoX(M.x+.5,M.y+.5),sy=isoY(M.x+.5,M.y+.5);X.save();X.strokeStyle=M.dono===null?'rgba(240,220,160,.7)':M.dono===lado(ME)?'rgba(80,160,255,.8)':'rgba(255,90,70,.8)';X.lineWidth=2.5;X.setLineDash([8,6]);
  X.beginPath();X.ellipse(sx,sy,M.r*TW/2,M.r*TH/2,0,0,7);X.stroke();X.setLineDash([]);X.strokeStyle='#3a2a18';X.lineWidth=2.5;X.beginPath();X.moveTo(sx,sy);X.lineTo(sx,sy-46);X.stroke();
  X.fillStyle=M.dono===null?'#e8dcc0':M.dono===lado(ME)?'#2f6fd6':'#d63a2f';X.beginPath();X.moveTo(sx,sy-46);X.lineTo(sx+22,sy-40);X.lineTo(sx,sy-33);X.closePath();X.fill();X.restore()}}catch(e){}}}
{const dU=drawUnit;drawUnit=function(u){dU.apply(this,arguments);try{if(!u.rei||u.dead)return;const sx=isoX(u.x,u.y),sy=isoY(u.x,u.y)-58*(UT[u.type].sc||1);X.save();X.fillStyle='#f2c94c';X.strokeStyle='#5a3a08';X.lineWidth=1.4;
 X.beginPath();X.moveTo(sx-8,sy);X.lineTo(sx-8,sy-7);X.lineTo(sx-4,sy-3);X.lineTo(sx,sy-9);X.lineTo(sx+4,sy-3);X.lineTo(sx+8,sy-7);X.lineTo(sx+8,sy);X.closePath();X.fill();X.stroke();X.restore()}catch(e){}}}
// ---------- segunda cidade ----------
if(!BUILD_LIST.includes('tc'))BUILD_LIST.splice(1,0,'tc');
Object.assign(BT.tc,{cost:{w:350,p:250,g:150},time:90,age:2,d:'Nova cidade (a partir da Era 2): treina aldeões e recebe recursos. Máx. 3 por povo, longe de outros Centros.'});
const tcWhy=(tx,ty,team)=>{const s=BT.tc.s,cx=tx+s/2,cy=ty+s/2;if(G.blds.filter(b=>b.team===team&&b.type==='tc'&&!b.dead).length>=3)return'máximo de 3 Centros da Cidade';if(tcs().some(b=>hyp(b.x-cx,b.y-cy)<20))return'muito perto de outro Centro da Cidade (mín. 20)';return''};
{const cP=canPlace;canPlace=function(type,tx,ty,team){if(type==='tc'&&G&&G.t>1&&tcWhy(tx,ty,team))return false;return cP.apply(this,arguments)}}
{const pW=placeWhy;placeWhy=function(type,tx,ty,team){if(type==='tc'&&G){const w=tcWhy(tx,ty,team);if(w)return w}return pW.apply(this,arguments)}}
// celular: a barra de baixo não tem espaço para os botões de modo → caixa de seleção compacta ao lado da dificuldade
{const mkSel=()=>{if(typeof IS_PC!=='undefined'&&IS_PC)return;const vis=e=>e&&e.getBoundingClientRect().width>0;const df=[document.getElementById('diff'),document.getElementById('nopp')].find(vis);if(!df||document.getElementById('modoSel'))return;
 const en=document.getElementById('t2enemy')||document.getElementById('enemy');const s=document.createElement('select');s.id='modoSel';if(en)s.className=en.className;
 s.style.cssText='margin-left:6px;max-width:150px;'+(en?'':'height:42px;border-radius:8px;font-weight:700');
 s.innerHTML=Object.entries(MODOS).map(([k,m])=>'<option value="'+k+'">'+m.n+'</option>').join('');s.value=MODO;
 s.onchange=()=>{MODO=s.value;document.querySelectorAll('#modo [data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===MODO));const i=document.getElementById('modoInfo');if(i)i.textContent=MODOS[MODO].d};
 df.insertAdjacentElement('afterend',s);if(en){const cs=getComputedStyle(en);s.style.height=cs.height;s.style.fontSize=cs.fontSize}};mkSel();setTimeout(mkSel,600);setTimeout(mkSel,2500);setInterval(()=>{const m=document.getElementById('modoSel');if(m&&!m.getBoundingClientRect().width&&document.getElementById('title')&&getComputedStyle(document.getElementById('title')).display!=='none'){m.remove();mkSel()}},1500)}

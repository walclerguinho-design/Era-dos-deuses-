/* ======================= p125: MORAL DAS TROPAS E FORMAÇÕES =======================
 MORAL (0–100, tropas militares): cai quando aliados morrem por perto, quando o herói cai e quando o grupo está em
 desvantagem numérica; sobe fora de combate, perto de Templo/Centro/Fortaleza e perto de heróis e criaturas míticas.
 Moral alta (≥90) +5% de dano; abaixo de 40 −20%; abaixo de 20 −35% e a tropa comum foge para casa.
 FORMAÇÕES (botões que aparecem com tropas suas selecionadas; a IA também usa):
  🛡 Muralha de escudos: −50% de dano de flechas/arremesso recebido, −20% de ataque, −30% de velocidade
  ▲ Cunha: +25% de dano corpo a corpo ao atacar, +15% de dano recebido de flechas
  ⋯ Linha aberta: −40% de dano de cerco, criaturas de impacto/área e poderes; +10% de dano corpo a corpo recebido */
const MIL_CLS={inf:1,arc:1,cav:1,hero:1,myth:1,siege:1};
const isMil=u=>u&&!u.dead&&!u.s&&UT[u.type]&&MIL_CLS[UT[u.type].cls];
const ehIA=t=>!!(G&&G.P&&G.P[t]&&G.P[t].ai&&t!==ME); // IA adversária/aliada joga como no original: sem moral e sem formações
const FORMS={escudos:{ic:'🛡',n:'Muralha de escudos',d:'−50% de dano de flechas · −20% de ataque · mais lenta'},cunha:{ic:'▲',n:'Cunha',d:'+25% de dano corpo a corpo · mais vulnerável a flechas'},aberta:{ic:'⋯',n:'Linha aberta',d:'−40% de dano de cerco, área e poderes · +10% corpo a corpo'}};
const morOf=u=>u.mor===undefined?100:u.mor;
const ehDist=u=>u&&UT[u.type]&&(UT[u.type].rng||0)>0;
const ehArea=u=>u&&UT[u.type]&&(UT[u.type].cls==='siege'||(typeof MSK!=='undefined'&&MSK[u.type]&&(MSK[u.type].role==='impacto'||MSK[u.type].role==='area')));
// dano: moral do atacante + formações dos dois lados
{const bO=bonus;bonus=function(u,e){let m=bO.apply(this,arguments);try{
 if(isMil(u)&&!ehIA(u.team)){const mo=morOf(u);m*=mo>=90?1.05:mo<20?.65:mo<40?.8:1;
  if(u.form==='escudos')m*=.8;if(u.form==='cunha'&&!ehDist(u))m*=1.25}
 if(e&&e.form&&!e.s){if(e.form==='escudos'&&ehDist(u))m*=.5;else if(e.form==='cunha'&&ehDist(u))m*=1.15;else if(e.form==='aberta'){if(ehArea(u))m*=.6;else if(!ehDist(u))m*=1.1}}
 }catch(_){}return m}}
// poderes divinos e dano sem atacante: linha aberta também protege
{const dO=dmg;dmg=function(e,v,src){if(e&&e.form==='aberta'&&!src&&!e.s)v*=.6;const vivo=e&&!e.dead;const r=dO.apply(this,arguments);
 try{if(vivo&&e.dead&&isPl(e.team)&&UT[e.type]&&!e.s)morLoss(e)}catch(_){}return r}}
// velocidade: muralha de escudos é mais lenta
{const sO=stat;stat=function(u,k){const v=sO.apply(this,arguments);return k==='spd'&&u&&u.form==='escudos'&&typeof v==='number'?v*.7:v}}
function morLoss(dead){const heroi=UT[dead.type].cls==='hero',r=heroi?12:7,q=heroi?25:8;
 for(const o of nearUnits(dead.x,dead.y,r))if(o.team===dead.team&&isMil(o))o.mor=Math.max(0,morOf(o)-q);
 if(heroi&&dead.team===ME)msg('💔 O herói caiu! A moral das tropas por perto despencou.','b')}
// tique de moral (a cada 0,5 s de jogo) e IA escolhendo formações (a cada 3 s)
const MORT={acc:0,ai:0,warn:-99};
{const uO=update;update=function(dt){const r=uO.apply(this,arguments);try{if(G&&!G.over){MORT.acc+=dt;if(MORT.acc>=.5){morTick(MORT.acc);MORT.acc=0}MORT.ai+=dt;if(MORT.ai>=3){MORT.ai=0;aiForms()}}}catch(e){}return r}}
function morTick(dt){const bases=G.blds.filter(b=>!b.dead&&b.done!==false&&(b.type==='temple'||b.type==='tc'||b.type==='fortress'));
 for(const u of G.units){if(!isMil(u)||ehIA(u.team))continue;let m=morOf(u),d=0;const luta=u.tgt&&!u.tgt.dead&&G.t-(u.lastHit||-99)<4;
  if(!luta)d+=4;if(bases.some(b=>b.team===u.team&&hyp(b.x-u.x,b.y-u.y)<9))d+=6;
  const cls=UT[u.type].cls;if(cls!=='hero'&&cls!=='myth'){const viz=nearUnits(u.x,u.y,6);let am=0,ini=0,lider=false;
   for(const o of viz){if(!isMil(o))continue;if(o.team===u.team){am++;const c2=UT[o.type].cls;if(c2==='hero'||c2==='myth')lider=true}else if(hostile(u.team,o.team))ini++}
   if(lider)d+=3;if(ini>am*2&&ini>=3)d-=5}else d+=2;
  m=Math.max(0,Math.min(100,m+d*dt));u.mor=m;
  if(m<15&&cls!=='hero'&&cls!=='myth'&&!u.fleeT){const tc=G.blds.find(b=>b.team===u.team&&b.type==='tc'&&!b.dead);if(tc){u.fleeT=G.t+5;u.form=null;try{(typeof cmdUnitsBase==='function'?cmdUnitsBase:cmdUnits)([u],tc.x,tc.y)}catch(_){}
   if(u.team===ME&&G.t-MORT.warn>12){MORT.warn=G.t;msg('🏳 Suas tropas estão fugindo! Moral baixa (aliados mortos, cercadas ou sem líder).','b')}}}
  if(u.fleeT&&G.t>u.fleeT){u.fleeT=0;u.mor=Math.max(u.mor,35)}}}
// IA: escudos contra muitos arqueiros, linha aberta contra cerco/míticos, cunha na cavalaria ao atacar
function aiForms(){return;for(const t of TEAMS){const P=G.P[t];if(!P||!P.ai||t===ME)continue;
 for(const u of G.units){if(u.team!==t||!isMil(u))continue;const cls=UT[u.type].cls;if(cls!=='inf'&&cls!=='cav')continue;
  let dist=0,area=0,n=0;for(const o of nearUnits(u.x,u.y,9)){if(!isMil(o)||!hostile(t,o.team))continue;n++;if(ehDist(o))dist++;if(ehArea(o))area++}
  u.form=!n?null:area>=2?'aberta':cls==='inf'&&dist>=n*.5?'escudos':cls==='cav'?'cunha':null}}}
// desenho: ícone da formação e bandeira de moral baixa sobre a tropa
{const dU=drawUnit;drawUnit=function(u){dU.apply(this,arguments);try{if(!isMil(u)||(u.team!==ME&&G.vis&&G.vis[(u.y|0)*N+(u.x|0)]!==2))return;const mo=morOf(u);if(!u.form&&mo>=40)return;
 const sx=isoX(u.x,u.y),sy=isoY(u.x,u.y)-(UT[u.type].cls==='cav'?44:36)*(UT[u.type].sc||1);X.save();X.font='bold 10px system-ui,sans-serif';X.textAlign='center';
 if(u.form){X.fillStyle='rgba(0,0,0,.55)';X.fillText(FORMS[u.form].ic,sx+1,sy+1);X.fillStyle='#f2e6c8';X.fillText(FORMS[u.form].ic,sx,sy)}
 if(mo<40){X.fillStyle=mo<20?'#ff5b4a':'#ffc94a';X.fillText(mo<20?'⚑':'!',sx+(u.form?9:0),sy)}X.restore()}catch(e){}}}
// barra de formações (aparece com tropas militares suas selecionadas)
{const st=document.createElement('style');st.textContent='#formBar{position:fixed;left:50%;transform:translateX(-50%);bottom:210px;z-index:35;display:none;gap:4px;padding:4px;border-radius:10px;background:rgba(14,18,26,.88);border:1px solid #c9a24a}'+
 '#formBar button{min-width:40px;min-height:36px;border-radius:8px;border:1px solid rgba(201,162,74,.5);background:linear-gradient(#2e3a46,#1c242c);color:#f2e6c8;font-size:15px;padding:0 8px}#formBar button.on{border:2px solid #f2d48a;background:linear-gradient(#5a4a22,#3a2e14)}'+
 '#formBar .mor{font:700 11px system-ui,sans-serif;color:#f2e6c8;align-self:center;padding:0 6px}body.plat-mobile #formBar{bottom:auto;top:44px}';document.head.appendChild(st)}
const formBar=document.createElement('div');formBar.id='formBar';document.body.appendChild(formBar);
formBar.innerHTML='<button data-f="" title="Sem formação">✕</button>'+Object.entries(FORMS).map(([k,f])=>'<button data-f="'+k+'" title="'+f.n+': '+f.d+'">'+f.ic+'</button>').join('')+'<span class="mor"></span>';
formBar.onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;e.stopPropagation();const f=b.dataset.f||null;let n=0;for(const u of sel)if(u&&u.team===ME&&isMil(u)&&UT[u.type].cls!=='siege'){u.form=f;n++}
 if(n)msg(f?FORMS[f].ic+' '+FORMS[f].n+' ('+n+' tropas): '+FORMS[f].d+'.':'Formação desfeita.','g')};
setInterval(()=>{try{const mil=G&&!G.over&&Array.isArray(sel)?sel.filter(u=>u&&u.team===ME&&isMil(u)):[];formBar.style.display=mil.length?'flex':'none';if(!mil.length)return;
 const fs=new Set(mil.map(u=>u.form||''));formBar.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',fs.size===1&&fs.has(b.dataset.f)));
 const mo=Math.round(mil.reduce((a,u)=>a+morOf(u),0)/mil.length);formBar.querySelector('.mor').textContent='Moral '+mo+'%';formBar.querySelector('.mor').style.color=mo<20?'#ff7b6a':mo<40?'#ffd27a':'#bff0b0'}catch(e){}},250);

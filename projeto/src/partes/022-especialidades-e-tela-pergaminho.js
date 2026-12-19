// ================= ESPECIALIDADES DAS CIVILIZAÇÕES (mesma camada de modificadores de sempre) =================
// Não é um sistema novo: são os mesmos CIVS[c].bonus que recalcPas soma aos deuses e às tecnologias, com chaves que o
// motor já aplica (MODDEF). O texto mostrado ao jogador é gerado do valor real (pasTxt), então não há como divergir.
// Correções de consistência: Japoneses e Hindus tinham 2–3 bônus e as outras quatro só 1; Japoneses e Astecas
// disputavam a mesma identidade (velocidade de ataque); textos antigos de reserva (CIV_ART.bon) estavam desatualizados.
const CIV_SPEC={
 greg:{spec:'Infantaria defensiva e formação',bonus:{infArm:1,arrowRes:.85}},
 egito:{spec:'Economia e construções monumentais',bonus:{unitGold:.85,farm:1.1,bldHp:1.2}},
 nord:{spec:'Infantaria agressiva e combate',bonus:{infAtk:1.1,humHp:1.05}},
 azt:{spec:'Mobilidade e velocidade de ataque',bonus:{milSpd:1.08,milRate:1.08,bldHp:.9}},
 jap:{spec:'Agricultura, disciplina e unidades de elite',bonus:{farm:1.15,milRate:1.05,eliteAtk:1.15,eliteHp:1.1}},
 hin:{spec:'Elefantes de guerra, favor e resistência',bonus:{favor:1.15,heavyHp:1.15,humHp:1.05,milSpd:.95}}};
for(const c in CIV_SPEC){if(!CIVS[c])continue;CIVS[c].spec=CIV_SPEC[c].spec;CIVS[c].bonus=Object.assign({},CIV_SPEC[c].bonus);try{CIVS[c].bonTxt=pasTxt(CIVS[c].bonus)}catch(e){}if(typeof CIV_ART!=='undefined'&&CIV_ART[c])CIV_ART[c].bon=CIVS[c].bonTxt}
// tela de escolha: especialidade em destaque e cada bônus numa linha
{const csS=civSummary;civSummary=function(){csS();try{const c=CIVS[pick1],el=document.getElementById('civSum');if(!c||!el||!c.spec)return;const p=el.querySelector('p');if(!p)return;
 const sp=document.createElement('p');sp.className='spec';sp.innerHTML='<b style="color:#ffe2a0">Especialidade: '+escT(c.spec)+'</b><br>'+String(c.bonTxt||'').split(' · ').map(t=>'<span class="bon">✦ '+escT(t)+'</span>').join('<br>');p.insertAdjacentElement('afterend',sp);
 const old=[...el.querySelectorAll('.bon')].find(x=>x.parentElement!==sp);if(old){const nx=old.nextSibling;old.remove();if(nx&&nx.nodeType===3)nx.textContent=nx.textContent.replace(/^\s*·\s*/,'')}}catch(e){}}}
// auditoria: mede cada bônus isolado (um bônus de vida não pode inflar a medida de outro)
try{Object.defineProperty(CIVS,'__aud',{value:{n:'aud',bonus:{},majors:[]},enumerable:false,writable:true,configurable:true})}catch(e){}
function audOnly(k,v){CIVS.__aud.bonus={[k]:v}}


// ================= DICA DOS PODERES/BOTÕES QUE NÃO SOME ENQUANTO O MOUSE ESTÁ EM CIMA =================
// Causa: a barra de poderes é redesenhada a cada 1 s (contagem das recargas) e o painel apaga a dica sempre que se
// atualiza. O botão sob o mouse era trocado por um novo, que não recebia "mouse em cima" até o mouse mexer: a dica e o
// nome piscavam e sumiam. Agora, depois de cada redesenho, a dica volta para o botão que continua sob o mouse.
const TIPST={x:-1,y:-1,on:false};
// a dica nunca pode cobrir o próprio botão (senão o mouse "sai" do botão, a dica some e volta sem parar)
function tipPlace(el){const t=document.getElementById('tip');if(!t||t.style.display!=='block')return;t.style.pointerEvents='none';
 const r=el.getBoundingClientRect(),tw=t.offsetWidth,th=t.offsetHeight,M=6;let L=parseFloat(t.style.left)||r.left,Tp=parseFloat(t.style.top)||0;
 const over=!(L+tw<r.left||L>r.right||Tp+th<r.top||Tp>r.bottom);
 if(over){if(r.top-th-M>=4){Tp=r.top-th-M}else if(r.right+M+tw<=innerWidth-4){L=r.right+M;Tp=Math.min(Math.max(4,r.top),innerHeight-th-4)}else if(r.bottom+M+th<=innerHeight-4){Tp=r.bottom+M}else{L=Math.max(4,r.left-tw-M);Tp=Math.min(Math.max(4,r.top),innerHeight-th-4)}
  t.style.left=L+'px';t.style.top=Tp+'px'}}
{const t0=document.getElementById('tip');if(t0)t0.style.pointerEvents='none'}

addEventListener('mousemove',e=>{TIPST.x=e.clientX;TIPST.y=e.clientY},{passive:true});
{const tipOnS=tipOn;tipOn=function(el,f){tipOnS(el,f);const en=el.onmouseenter,lv=el.onmouseleave;
 el.onmouseenter=e=>{TIPST.on=true;el.classList.add('hov');const r0=en&&en(e);tipPlace(el);return r0};el.onmouseleave=e=>{TIPST.on=false;el.classList.remove('hov');return lv&&lv(e)}}}
function tipRestore(){if(!TIPST.on||TIPST.x<0)return;try{const el=document.elementFromPoint(TIPST.x,TIPST.y);const b=el&&el.closest&&el.closest('button,[data-c],[data-pw],[data-ab]');
 if(b&&typeof b.onmouseenter==='function'){b.onmouseenter({type:'mouseenter'})}else{TIPST.on=false;const t=document.getElementById('tip');if(t)t.style.display='none'}}catch(e){}}
{const rpT=renderPowers;renderPowers=function(){const r=rpT.apply(this,arguments);tipRestore();return r}}
{const rnT=renderPanel;renderPanel=function(){const r=rnT.apply(this,arguments);tipRestore();return r}}
{const st=document.createElement('style');st.textContent='.pw button.hov small{display:block}';document.head.appendChild(st)}

// ================= TELA INICIAL NO ESTILO "PERGAMINHO E MAR EGEU" (leve) =================
// Só a apresentação muda: os mesmos elementos (#civs, #civSum, #majors, #minorsel, #enemy, #nopp, #ffa, #diff, #mapsel,
// #bStart, #bNet, #bArtT, #bDiag, #bFullT, #platTag) são reorganizados num novo layout; toda a lógica de escolha e de início
// da partida continua a original. Fundo: cena pintada UMA vez num canvas (redesenhada só ao redimensionar) — nada de laço
// de animação, desfoque de fundo ou brilho contínuo antes da partida.
const T2_CSS=`
#title.t2{background:#0f1c26;padding:0!important;display:block!important;position:fixed;inset:0;overflow:hidden;width:auto;max-width:none}
#title.t2.on{display:block!important}#title.t2:not(.on){display:none!important}
#title.t2 .tbox{display:none}
#title.t2 #tBg{position:absolute;inset:0;width:100%;height:100%;z-index:0}
.t2wrap{position:relative;z-index:1;width:100%;display:flex;flex-direction:column;height:100%;min-height:100%;color:#2b1d10;font-family:'Alegreya Sans',system-ui,sans-serif}
.t2top{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 14px;background:linear-gradient(180deg,#1b3041,#13232f);border-bottom:2px solid #b8893a;box-shadow:0 2px 0 #2a1a0a}
.t2top .t2ttl{flex:1;text-align:center;min-width:0}
.t2top h1{margin:0;font:900 clamp(22px,3.6vw,40px)/1.05 Cinzel,serif;letter-spacing:.08em;text-transform:uppercase;color:#f0cf7a;text-shadow:0 2px 0 #2a1806}
.t2top .t2sub{margin:2px 0 0;font:700 clamp(11px,1.3vw,15px) 'Alegreya Sans',sans-serif;color:#e8dcc0;letter-spacing:.04em}
.t2side{display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:34%}
.t2side.l{justify-content:flex-start}.t2side.r{justify-content:flex-end}
.t2side .tbtn,.t2side a.tbtn{margin:0;padding:5px 10px;font:700 12px 'Alegreya Sans',sans-serif;color:#f2e3b0;background:#1d3446;border:1px solid #c9a24a;border-radius:4px;text-decoration:none;cursor:pointer;white-space:nowrap}
.t2side .tbtn:hover{background:#26445a}
.t2side #platTag{margin:0!important;font-size:12px;color:#e8dcc0}.t2side #platTag b{color:#f0cf7a}
.t2main{flex:1;min-height:0;display:flex;justify-content:space-between;align-items:stretch;gap:16px;padding:14px clamp(10px,4vw,60px)}
.t2pan{position:relative;display:flex;flex-direction:column;min-height:0;width:min(420px,46%);background:linear-gradient(180deg,#f2e6c6,#e6d5a8);border:2px solid #b8893a;outline:1px solid #6a4a1a;outline-offset:2px;border-radius:3px;box-shadow:0 6px 18px rgba(0,0,0,.35)}
.t2pan::before{content:'';position:absolute;inset:4px;border:1px solid rgba(140,100,40,.45);pointer-events:none}
.t2ph{margin:0;padding:7px 10px;text-align:center;font:900 clamp(15px,1.8vw,22px) Cinzel,serif;letter-spacing:.06em;color:#f0cf7a;background:linear-gradient(180deg,#1f3a50,#16293a);border-bottom:2px solid #b8893a;text-transform:uppercase}
.t2pb{flex:1;min-height:0;overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
/* lista de civilizações */
#title.t2 #civs{display:flex;flex-direction:column;gap:6px;margin:0}
#title.t2 #civs .civ{display:flex;align-items:center;gap:10px;width:100%;min-height:0;padding:4px 8px;text-align:left;background:linear-gradient(180deg,#f6ecd2,#e8d8b0);border:1px solid #b8893a;border-radius:3px;color:#2b1d10;box-shadow:inset 0 1px 0 #fff8e4;transform:none}
#title.t2 #civs .civ canvas{display:block;width:58px;height:36px;border:1px solid #8a6a30;border-radius:2px;flex:0 0 auto;aspect-ratio:auto}
#title.t2 #civs .civ .cinfo{display:flex;flex-direction:column;min-width:0;background:none!important;padding:0!important;box-shadow:none!important;border:none!important}
#title.t2 #civs .civ .cinfo b{font:900 clamp(14px,1.5vw,18px) Cinzel,serif;color:#2b1d10;letter-spacing:.03em}
#title.t2 #civs .civ .cinfo i{font-size:12px;color:#6a4a24;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#title.t2 #civs .civ .ccheck{display:none}
#title.t2 #civs .civ.on{background:linear-gradient(180deg,#24445c,#1a3244);border-color:#e6c46a;box-shadow:0 0 0 1px #e6c46a}
#title.t2 #civs .civ.on .cinfo b{color:#f0cf7a}#title.t2 #civs .civ.on .cinfo i{color:#d8c8a0}
#title.t2 #civSum{display:block;margin:0;padding:8px 10px;background:#f8f0dc;border:1px solid #b8893a;border-radius:2px;color:#2b1d10;font-size:13.5px;line-height:1.35}
.t2kv{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:0}
.t2kv dt{font-weight:800;color:#5a3a14}.t2kv dd{margin:0}
.t2kv .bon{display:block;color:#1f5a2a;font-weight:700}
.t2ct{font:900 15px Cinzel,serif;color:#2b1d10;margin-bottom:4px}.t2ct i{font:italic 600 12.5px 'Alegreya Sans',sans-serif;color:#6a4a24}
/* deuses */
#title.t2 #majors{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:0}
#title.t2 #majors .civ{display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 2px;min-height:0;background:linear-gradient(180deg,#f6ecd2,#e8d8b0);border:1px solid #b8893a;border-radius:3px;color:#2b1d10;transform:none;text-align:center}
#title.t2 #majors .civ small{display:none}
#title.t2 #majors .civ,#title.t2 #majors .civ *{opacity:1!important;filter:none!important}#title.t2 #majors .civ:not(.on) b{color:#2b1d10!important}
#title.t2 #majors .civ .g{font-size:20px;line-height:1}#title.t2 #majors .civ b{font:900 12.5px Cinzel,serif}
#title.t2 #majors .civ.on{background:linear-gradient(180deg,#24445c,#1a3244);border-color:#e6c46a;color:#f0cf7a}
.t2god{display:grid;grid-template-columns:72px 1fr;gap:8px 12px;align-items:center;padding:8px 10px;background:#f8f0dc;border:1px solid #b8893a;border-radius:2px}
.t2god .gi{width:68px;height:68px;border-radius:50%;display:grid;place-items:center;font-size:34px;background:radial-gradient(circle at 40% 35%,#3a6a90,#16293a);border:3px solid #c9a24a;box-shadow:0 0 0 1px #6a4a1a;color:#f0cf7a}
.t2god h3{grid-column:1/-1;margin:0;text-align:center;font:900 22px Cinzel,serif;color:#2b1d10;letter-spacing:.05em}
.t2god .t2kv{font-size:13.5px}
.t2god .ab{grid-column:1/-1;font-size:12.5px;color:#4a3418;border-top:1px dashed #b8893a;padding-top:5px}
.t2god .ab div{margin:1px 0}
.t2tabs{display:flex;gap:3px;border-bottom:2px solid #b8893a}
.t2tabs button{flex:1;padding:5px 2px;font:800 12px 'Alegreya Sans',sans-serif;color:#4a3418;background:#e2cf9f;border:1px solid #b8893a;border-bottom:none;border-radius:3px 3px 0 0;cursor:pointer;line-height:1.1}
.t2tabs button.on{background:#f8f0dc;color:#1a3244;position:relative;top:2px}
#title.t2 #minorsel{background:#f8f0dc;border:1px solid #b8893a;border-top:none;padding:8px;margin:0}
#title.t2 #minorsel .mrow{display:none;grid-template-columns:1fr 1fr;gap:6px;margin:0}
#title.t2 #minorsel .mrow.t2on{display:grid}
#title.t2 #minorsel .mrow>b{display:none}
#title.t2 #minorsel .civ{display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:6px 8px;min-height:0;text-align:left;background:linear-gradient(180deg,#f6ecd2,#e8d8b0);border:1px solid #b8893a;border-radius:3px;color:#2b1d10;transform:none}
#title.t2 #minorsel .civ,#title.t2 #minorsel .civ *{opacity:1!important;filter:none!important}#title.t2 #minorsel .civ b{font:900 13.5px Cinzel,serif;color:#2b1d10}#title.t2 #minorsel .civ.on b{color:#f0cf7a}
#title.t2 #minorsel .civ small{font-size:11.5px;line-height:1.25;color:#4a3418}
#title.t2 #minorsel .civ.on{background:linear-gradient(180deg,#24445c,#1a3244);border-color:#e6c46a;color:#f0cf7a}
#title.t2 #minorsel .civ.on small{color:#e0d2ae}
/* barra inferior */
.t2bar{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:8px 16px;padding:8px 14px 10px;background:linear-gradient(180deg,#16293a,#0f1c26);border-top:2px solid #b8893a;color:#e8dcc0}
.t2grp{display:flex;flex-direction:column;align-items:center;gap:4px;flex:0 0 auto}
#title.t2 .t2bar .seg,#title.t2 #mapsel,.t2row{flex-wrap:nowrap}#title.t2 #bStart.go{white-space:nowrap}#title.t2 #mapsel .mapc .mi{flex-direction:row;white-space:nowrap}
.t2grp>label{font:800 12px Cinzel,serif;letter-spacing:.1em;color:#f0cf7a;text-transform:uppercase}
.t2row{display:flex;align-items:center;gap:6px}
#title.t2 .seg{display:flex;gap:0;margin:0;border:1px solid #c9a24a;border-radius:3px;overflow:hidden;background:#f2e6c6}
#title.t2 .seg button{margin:0;padding:6px 10px;font:800 13px 'Alegreya Sans',sans-serif;color:#2b1d10;background:transparent;border:none;border-right:1px solid #c9a24a;border-radius:0;white-space:nowrap}
#title.t2 .seg button:last-child{border-right:none}
#title.t2 .seg button.on{background:#1f3a50;color:#f0cf7a}
#title.t2 #mapsel{display:flex;gap:0;margin:0;border:1px solid #c9a24a;border-radius:3px;overflow:hidden;background:#f2e6c6}
#title.t2 #mapsel .mapc{flex-direction:row;border:none;border-right:1px solid #c9a24a;border-radius:0;background:transparent;box-shadow:none;transform:none;color:#2b1d10}
#title.t2 #mapsel .mapc:last-child{border-right:none}
#title.t2 #mapsel .mapc canvas,#title.t2 #mapsel .mapc small,#title.t2 #mapsel .mapc em,#title.t2 #mapsel .mapc .mtags{display:none}
#title.t2 #mapsel .mapc .mi{padding:6px 10px}
#title.t2 #mapsel .mapc .mi b{font:800 13px 'Alegreya Sans',sans-serif;color:#2b1d10;letter-spacing:0}
#title.t2 #mapsel .mapc.on{background:#1f3a50}#title.t2 #mapsel .mapc.on .mi b{color:#f0cf7a}
#title.t2 #mapsel .mapc.on .mi b::after{content:''}
#t2mapPrev{width:64px;height:36px;border:1px solid #c9a24a;border-radius:2px;background:#0f1c26}
#t2enemy{padding:6px 8px;font:800 13px 'Alegreya Sans',sans-serif;color:#2b1d10;background:#f2e6c6;border:1px solid #c9a24a;border-radius:3px;max-width:200px}
#title.t2 #enemy{display:none}
#title.t2 #bStart.go{margin:0;padding:10px 22px;font:900 clamp(15px,1.6vw,19px) Cinzel,serif;letter-spacing:.05em;color:#fff1c8;text-transform:uppercase;background:linear-gradient(180deg,#a6432a,#6e2414);border:2px solid #e6c46a;outline:1px solid #3a1408;border-radius:5px;box-shadow:0 3px 0 #2a0a04;animation:none;cursor:pointer}
#title.t2 #bStart.go:hover{background:linear-gradient(180deg,#b84e32,#7a2a18)}
#title.t2 #bStart span{animation:none}
#title.t2 .t2bar .tbtn{margin:0}
/* telas baixas (celular deitado, notebook pequeno) */
@media (max-height:620px){.t2grp>label{display:none}.t2bar{flex-wrap:nowrap;justify-content:space-between;overflow-x:auto}.t2top{padding:3px 10px}.t2top h1{font-size:22px}.t2top .t2sub{display:none}.t2main{padding:8px 12px;gap:10px}.t2ph{padding:4px 8px;font-size:14px}.t2pb{padding:6px 8px;gap:6px}
 #title.t2 #civs .civ{padding:2px 6px}#title.t2 #civs .civ canvas{width:44px;height:27px}#title.t2 #civs .civ .cinfo i{display:none}
 .t2god{grid-template-columns:52px 1fr;padding:6px}.t2god .gi{width:48px;height:48px;font-size:24px}.t2god h3{font-size:17px}
 .t2bar{padding:5px 8px 6px;gap:4px 10px}.t2grp>label{font-size:10.5px}#title.t2 .seg button,#title.t2 #mapsel .mapc .mi{padding:4px 6px}#title.t2 #bStart.go{font-size:14px;padding:7px 12px}#title.t2 .seg button,#title.t2 #mapsel .mapc .mi b,#t2enemy{font-size:12px}#title.t2 #bStart.go{padding:7px 14px}#t2mapPrev{display:none}}
@media (max-width:760px){.t2main{flex-direction:column;overflow:auto}.t2pan{width:100%}.t2side{max-width:none}}
`;
// ---------- fundo pintado (estático) : céu, mar Egeu, ilhas, templo no penhasco, cais e um barco ----------
function t2Paint(){const cv=document.getElementById('tBg');if(!cv)return;const dpr=Math.min(1.5,window.devicePixelRatio||1),W=Math.max(320,innerWidth),H=Math.max(240,innerHeight);
 cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
 const hz=H*.5;let g=x.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#8fb4cc');g.addColorStop(.7,'#c9dce2');g.addColorStop(1,'#e8e4d4');x.fillStyle=g;x.fillRect(0,0,W,hz);
 // nuvens pintadas (poucas formas grandes)
 x.fillStyle='rgba(255,255,255,.55)';[[.15,.12,.12],[.42,.08,.09],[.7,.16,.14],[.9,.06,.08]].forEach(([a,b,r])=>{for(let k=0;k<4;k++){x.beginPath();x.ellipse(W*a+k*W*r*.35,H*b+(k%2)*8,W*r*.32,H*.035,0,0,7);x.fill()}});
 // ilhas ao longe
 x.fillStyle='#8aa0a6';x.beginPath();x.moveTo(0,hz);x.quadraticCurveTo(W*.12,hz-H*.06,W*.28,hz-H*.02);x.quadraticCurveTo(W*.36,hz-H*.05,W*.46,hz);x.fill();
 x.fillStyle='#9fb2b4';x.beginPath();x.moveTo(W*.5,hz);x.quadraticCurveTo(W*.6,hz-H*.04,W*.72,hz);x.fill();
 // mar
 g=x.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#5a8fa8');g.addColorStop(.5,'#2f6a88');g.addColorStop(1,'#1d4a64');x.fillStyle=g;x.fillRect(0,hz,W,H-hz);
 x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=1.2;for(let i=0;i<70;i++){const yy=hz+((i*37)%100)/100*(H-hz),xx=((i*61)%100)/100*W,w=12+(yy-hz)/(H-hz)*40;x.beginPath();x.moveTo(xx,yy);x.quadraticCurveTo(xx+w/2,yy-2,xx+w,yy);x.stroke()}
 // penhasco com templo (direita)
 x.fillStyle='#b8a888';x.beginPath();x.moveTo(W*.62,H);x.lineTo(W*.66,hz+H*.05);x.lineTo(W*.78,hz-H*.03);x.lineTo(W,hz-H*.06);x.lineTo(W,H);x.closePath();x.fill();
 x.fillStyle='#9a8a6a';x.beginPath();x.moveTo(W*.66,hz+H*.05);x.lineTo(W*.78,hz-H*.03);x.lineTo(W*.8,hz+H*.08);x.lineTo(W*.7,H);x.lineTo(W*.62,H);x.closePath();x.fill();
 const tx=W*.8,ty=hz-H*.07,tw=W*.16,th=H*.13;x.fillStyle='#ece4d0';x.fillRect(tx,ty-th*.15,tw,th*.12);x.fillStyle='#d8ccb0';x.fillRect(tx,ty+th*.62,tw,th*.08);
 for(let i=0;i<7;i++){x.fillStyle=i%2?'#e8dfca':'#d9cdb2';x.fillRect(tx+tw*.04+i*tw*.135,ty-th*.03,tw*.06,th*.66)}
 x.fillStyle='#e8dfca';x.beginPath();x.moveTo(tx-tw*.03,ty-th*.15);x.lineTo(tx+tw/2,ty-th*.42);x.lineTo(tx+tw*1.03,ty-th*.15);x.closePath();x.fill();x.strokeStyle='#a8946a';x.lineWidth=1.5;x.stroke();
 // ciprestes
 x.fillStyle='#3a5a3a';[[.7,.03],[.73,.0],[.765,.02]].forEach(([a,b])=>{x.beginPath();x.ellipse(W*a,hz-H*b,W*.006,H*.05,0,0,7);x.fill()});
 // cais de pedra (primeiro plano)
 x.fillStyle='#c8b896';x.beginPath();x.moveTo(W*.34,H);x.lineTo(W*.46,H*.7);x.lineTo(W*.64,H*.7);x.lineTo(W*.66,H);x.closePath();x.fill();
 x.strokeStyle='rgba(90,70,40,.35)';x.lineWidth=1;for(let i=1;i<6;i++){const yy=H*.7+i*(H*.3)/6;x.beginPath();x.moveTo(W*(.46-i*.02),yy);x.lineTo(W*(.64+i*.004),yy);x.stroke()}
 // barco (trirreme estilizada) à esquerda
 const bx=W*.1,by=H*.72;x.fillStyle='#6a4426';x.beginPath();x.moveTo(bx-W*.08,by);x.quadraticCurveTo(bx,by+H*.06,bx+W*.12,by-H*.01);x.lineTo(bx+W*.13,by-H*.04);x.quadraticCurveTo(bx,by+H*.02,bx-W*.09,by-H*.03);x.closePath();x.fill();
 x.strokeStyle='#4a2e18';x.lineWidth=2;x.beginPath();x.moveTo(bx+W*.01,by-H*.02);x.lineTo(bx+W*.01,by-H*.24);x.stroke();
 x.fillStyle='#efe6d0';x.beginPath();x.moveTo(bx-W*.045,by-H*.21);x.quadraticCurveTo(bx+W*.01,by-H*.17,bx+W*.065,by-H*.21);x.lineTo(bx+W*.06,by-H*.08);x.quadraticCurveTo(bx+W*.01,by-H*.05,bx-W*.04,by-H*.08);x.closePath();x.fill();
 x.strokeStyle='#5a3a20';x.lineWidth=1;for(let i=0;i<7;i++){x.beginPath();x.moveTo(bx-W*.05+i*W*.022,by+H*.015);x.lineTo(bx-W*.06+i*W*.022,by+H*.06);x.stroke()}
 // vinheta leve para dar leitura aos painéis
 g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,20,30,.45)');x.fillStyle=g;x.fillRect(0,0,W,H)}
// ---------- montagem do novo layout reaproveitando os elementos originais ----------
let T2ERA=null;
function t2Build(){const sec=document.getElementById('title');if(!sec||sec.classList.contains('t2'))return;const $$=id=>document.getElementById(id);
 const st=document.createElement('style');st.textContent=T2_CSS;document.head.appendChild(st);
 const w=document.createElement('div');w.className='t2wrap';
 w.innerHTML='<header class="t2top"><div class="t2side l" id="t2l"></div><div class="t2ttl"><h1>Era dos Deuses</h1><p class="t2sub">Estratégia em tempo real · Mitologia</p></div><div class="t2side r" id="t2r"></div></header>'+
  '<main class="t2main"><section class="t2pan"><h2 class="t2ph">I. Civilização</h2><div class="t2pb" id="t2civ"></div></section>'+
  '<section class="t2pan"><h2 class="t2ph">II. Deuses</h2><div class="t2pb" id="t2gods"><div id="t2godCard" class="t2god"></div><div class="t2tabs" id="t2tabs"></div></div></section></main>'+
  '<footer class="t2bar" id="t2bar"></footer>';
 sec.appendChild(w);sec.classList.add('t2');
 const mv=(id,to)=>{const e=$$(id);if(e&&to)to.appendChild(e);return e};
 // topo: plataforma/link à esquerda; tela cheia, multijogador, arte e diagnóstico à direita
 mv('platTag',$$('t2l'));['bNet','bFullT','bArtT','bDiag'].forEach(id=>mv(id,$$('t2r')));
 // painel I
 mv('civs',$$('t2civ'));mv('civSum',$$('t2civ'));
 // painel II: seletor do deus maior (compacto) acima do cartão; abas por era + deuses menores
 const gods=$$('t2gods');gods.insertBefore($$('majors'),gods.firstChild);mv('minorsel',gods);
 // barra inferior
 const bar=$$('t2bar'),grp=(lbl,...els)=>{const g=document.createElement('div');g.className='t2grp';g.innerHTML='<label>'+lbl+'</label><div class="t2row"></div>';const r=g.querySelector('.t2row');els.forEach(e=>e&&r.appendChild(e));bar.appendChild(g);return g};
 const prev=document.createElement('canvas');prev.id='t2mapPrev';prev.width=128;prev.height=72;
 grp('Mapa',$$('mapsel'),prev);
 const sel=document.createElement('select');sel.id='t2enemy';sel.setAttribute('aria-label','Inimigo');grp('Inimigo',sel,$$('enemy'));
 grp('Adversários',$$('nopp'),$$('ffa'),$$('ally'));grp('Dificuldade',$$('diff'));
 const go=document.createElement('div');go.className='t2grp';go.appendChild($$('bStart'));bar.appendChild(go);
 sel.onchange=()=>{const b=document.querySelector('#enemy [data-e="'+sel.value+'"]');if(b)b.click()};
 // para o fundo animado antigo e pinta o estático
 try{if(typeof TBGraf!=='undefined'&&TBGraf){cancelAnimationFrame(TBGraf);TBGraf=0}}catch(e){}
 t2Paint();t2Sync();t2Short();setTimeout(t2MapPrev,600);setTimeout(t2MapPrev,2000)}
// textos curtos nos botões quando a tela é estreita (o significado continua na dica)
function t2Short(){const sm=innerWidth<1150,L={'#nopp [data-n="1"]':['Contra 1 civilização','Contra 1'],'#nopp [data-n="2"]':['Contra 2 civilizações','Contra 2'],'#ffa [data-f="0"]':['Todos contra todos','Todos × todos'],'#ffa [data-f="1"]':['Os inimigos aliados contra você','Aliados × você'],'#nopp [data-n="3"]':['Contra 3 civilizações','Contra 3'],'#ally [data-a="0"]':['Sem aliado','Sem aliado'],'#ally [data-a="1"]':['Com aliado (IA)','+ Aliado']};for(const q in L){const b=document.querySelector(q);if(b){b.textContent=L[q][sm?1:0];b.title=L[q][0]}}}
function t2EnemySync(){const sel=document.getElementById('t2enemy');if(!sel)return;const cur=pick2;sel.innerHTML='<option value="rand">Aleatório</option>'+Object.entries(CIVS).filter(([k])=>k!==pick1).map(([k,c])=>'<option value="'+k+'">'+escT(c.n)+'</option>').join('');sel.value=Object.keys(CIVS).includes(cur)&&cur!==pick1?cur:'rand'}
function t2MapPrev(){const pv=document.getElementById('t2mapPrev'),on=document.querySelector('#mapsel .mapc.on canvas');if(!pv)return;const x=pv.getContext('2d');x.fillStyle='#0f1c26';x.fillRect(0,0,pv.width,pv.height);if(on&&on.width)try{x.drawImage(on,0,0,pv.width,pv.height)}catch(e){}}
function t2GodCard(){const el=document.getElementById('t2godCard');if(!el||!GODS[pickG])return;const g=GODS[pickG],pw=POWERS[g.power]||{};
 el.innerHTML='<h3>'+escT(g.n)+'</h3><div class="gi">'+g.ic+'</div><dl class="t2kv"><dt>Poder</dt><dd>'+(pw.ic||'')+' '+escT(g.pn)+(pw.d?' — '+escT(pw.d):'')+'</dd><dt>Bônus</dt><dd>'+escT(g.pt)+'</dd><dt>Criaturas</dt><dd>'+(g.creatures||[]).map(c=>UT[c]?escT(UT[c].n):c).join(', ')+'</dd></dl>'+
  '<div class="ab"><b>Habilidades por adoração</b>'+(g.abil||[]).map(a=>'<div>'+a.lv+'. '+(a.act?(POWERS[a.act]||{}).ic||'✦':'✦')+' '+escT(a.n)+': '+escT(a.d)+'</div>').join('')+'</div>'}
function t2Tabs(){const tabs=document.getElementById('t2tabs'),rows=[...document.querySelectorAll('#minorsel .mrow')];if(!tabs)return;
 const eras=[2,3,4,5,6].filter(a=>GODS[pickG]&&GODS[pickG].minors&&GODS[pickG].minors[a]);if(!eras.includes(T2ERA))T2ERA=eras[0];
 tabs.innerHTML=eras.map(a=>'<button data-era="'+a+'" class="'+(a===T2ERA?'on':'')+'">'+escT(AGES[a]).replace(/^Era /,'Era<br>')+'</button>').join('');
 tabs.querySelectorAll('[data-era]').forEach(b=>b.onclick=()=>{T2ERA=+b.dataset.era;t2Tabs()});
 rows.forEach((r,i)=>r.classList.toggle('t2on',eras[i]===T2ERA))}
function t2Summary(){const el=document.getElementById('civSum'),c=CIVS[pick1],a=(typeof CIV_ART!=='undefined'&&CIV_ART[pick1])||{};if(!el||!c)return;
 const bons=String(c.bonTxt||a.bon||'').split(' · ').filter(Boolean);
 el.innerHTML='<div class="t2ct">'+(a.ic||'')+' '+escT(c.n)+(a.tag?' — <i>'+escT(a.tag)+'</i>':'')+'</div><dl class="t2kv"><dt>Favor</dt><dd>'+escT(c.favTxt||'')+'</dd><dt>Bônus</dt><dd>'+bons.map(b=>'<span class="bon">✦ '+escT(b)+'</span>').join('')+'</dd>'+(c.spec?'<dt>Destaque</dt><dd>'+escT(c.spec)+'</dd>':'')+'<dt>Deuses</dt><dd>'+c.majors.map(g=>GODS[g]?escT(GODS[g].n):g).join(', ')+'</dd></dl>'}
function t2Sync(){if(!document.getElementById('title').classList.contains('t2'))return;try{t2Summary();t2GodCard();t2Tabs();t2EnemySync();t2MapPrev()}catch(e){console.warn('[tela inicial]',e)}}
setTimeout(()=>{try{
 // as funções da tela original continuam as mesmas; depois de cada uma o novo layout é sincronizado
 for(const fn of['civSummary','majorBtns','minorBtns','enemyBtns','mapCards']){const f=window[fn]||(typeof eval(fn)==='function'?eval(fn):null);if(typeof f!=='function')continue;
  const wrapped=function(){const r=f.apply(this,arguments);t2Sync();return r};try{eval(fn+'=wrapped')}catch(e){}}
 titleStartBg=function(){t2Paint()};
 t2Build();
 document.getElementById('mapsel')&&document.getElementById('mapsel').addEventListener('click',()=>setTimeout(t2MapPrev,0));
 let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(document.getElementById('title').classList.contains('on')){t2Paint();t2Short()}},150)});
}catch(e){console.warn('[tela inicial]',e)}},0);


/* ======================= p114: TELA INICIAL REFORMULADA (PC) =======================
 Reorganiza a tela existente em três regiões (Civilizações · Apresentação · Deuses) e uma barra de partida em duas linhas.
 Os elementos são MOVIDOS (não recriados): todos os botões, seletores e eventos continuam os mesmos.
 Larguras proporcionais à tela (CSS Grid + clamp), sem zoom geral. Só no PC; o mobile mantém a tela atual. */
if(typeof IS_PC!=='undefined'&&IS_PC){
{const st=document.createElement('style');st.id='t3css';st.textContent=`
body.plat-pc #title .t2main{display:grid!important;grid-template-columns:clamp(300px,24vw,470px) minmax(0,1fr) clamp(330px,25vw,500px);gap:clamp(10px,1.2vw,22px);padding:clamp(8px,1.2vh,18px) clamp(10px,1.6vw,32px);align-items:stretch;min-height:0;overflow:hidden;flex-direction:row!important}
body.plat-pc #title .t2pan{width:auto!important;min-width:0;min-height:0}
body.plat-pc #title .t2pb{overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:#b8893a rgba(0,0,0,.08)}
body.plat-pc #title .t2ph{font-size:clamp(17px,1.25vw,24px)}
/* civilizações: cartões legíveis, com bônus principal */
body.plat-pc #title #civs.tcivs{display:flex;flex-direction:column;gap:clamp(5px,.6vh,9px);height:auto!important;max-height:none!important;overflow:visible!important}
body.plat-pc #title #civs .tciv{display:grid!important;grid-template-columns:clamp(70px,5.4vw,104px) 1fr;align-items:center;gap:10px;min-height:clamp(54px,6.2vh,78px);padding:5px 10px 5px 5px;text-align:left;transition:transform .12s,box-shadow .12s,background .12s}
body.plat-pc #title #civs .tciv canvas{width:100%!important;height:auto!important;aspect-ratio:16/10;border-radius:4px;border:1px solid rgba(120,80,20,.5)}
body.plat-pc #title #civs .tciv .cinfo b{font-size:clamp(15px,1.05vw,20px)}
body.plat-pc #title #civs .tciv .cinfo i{font-size:clamp(12px,.78vw,14px);line-height:1.25}
body.plat-pc #title #civs .tciv .cbon{display:block;font-style:normal;font-size:clamp(11px,.72vw,13px);color:#2e6a2a;margin-top:2px;line-height:1.2}
body.plat-pc #title #civs .tciv.on .cbon{color:#9cf0a8}
body.plat-pc #title #civs .tciv:hover{transform:translateX(3px)}
body.plat-pc #title #civs .tciv.on{box-shadow:0 0 0 2px #f0cc6a,0 0 16px rgba(240,204,106,.45);transform:none}
/* centro: palco da civilização e do deus */
body.plat-pc #title .t3center{position:relative;min-width:0;min-height:0;display:flex;flex-direction:column;gap:clamp(6px,1vh,12px)}
body.plat-pc #title .t3stage{flex:1 1 auto;min-height:0;pointer-events:none}
body.plat-pc #title .t3info{flex:none;display:flex;flex-direction:column;border:2px solid #c9a24a;outline:1px solid #5a3a12;outline-offset:2px;border-radius:5px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.5)}
body.plat-pc #title .t3cap{display:flex;align-items:center;gap:clamp(10px,1.2vw,18px);padding:clamp(8px,1.1vh,14px) clamp(12px,1.4vw,24px);background:linear-gradient(180deg,rgba(18,34,56,.96),rgba(10,20,34,.96));color:#f2e6c6}
body.plat-pc #title .t3med{flex:none;width:clamp(58px,4.6vw,88px);height:clamp(58px,4.6vw,88px);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:clamp(28px,2.4vw,46px);background:radial-gradient(circle at 40% 35%,#2a4a7a,#0f1e36);border:3px solid #e8c56a;box-shadow:0 0 0 2px #5a3a12,0 0 18px rgba(240,204,106,.4)}
body.plat-pc #title .t3txt{min-width:0}
body.plat-pc #title .t3civ{font:900 clamp(20px,1.7vw,34px) Cinzel,Georgia,serif;color:#f0cc6a;letter-spacing:.04em;text-shadow:0 2px 6px #000;line-height:1.05}
body.plat-pc #title .t3god{font:700 clamp(14px,1.05vw,20px) Georgia,serif;color:#fff2c8;margin-top:3px}
body.plat-pc #title .t3god small{font:400 clamp(12px,.82vw,15px) 'Alegreya Sans',system-ui,sans-serif;color:#d8c8a0;display:block;margin-top:2px}
body.plat-pc #title .t3center #civSum{flex:none;margin:0;max-height:30vh;overflow-y:auto;background:linear-gradient(180deg,#f2e6c6,#e6d5a8);border:0;border-top:1px solid #b8893a;outline:0;border-radius:0;padding:clamp(8px,1vh,14px) clamp(10px,1vw,18px);font-size:clamp(13px,.85vw,16px);}
/* deuses: botões maiores, seleção evidente */
body.plat-pc #title #majors{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;height:auto!important}
body.plat-pc #title #majors .civ{min-height:clamp(46px,5.4vh,64px);font-size:clamp(13px,.9vw,16px);display:flex;align-items:center;justify-content:center;gap:6px;flex-direction:row}
body.plat-pc #title #majors .civ.on{box-shadow:0 0 0 2px #f0cc6a,0 0 14px rgba(240,204,106,.45)}
body.plat-pc #title #t2godCard{font-size:clamp(13px,.84vw,15.5px)}
body.plat-pc #title #t2tabs button{font-size:clamp(11.5px,.74vw,14px)}
/* barra da partida: duas linhas, nada espremido */
body.plat-pc #title .t2bar{display:grid!important;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:'map map' 'opts acts';gap:8px clamp(12px,1.4vw,26px);padding:clamp(6px,1vh,12px) clamp(12px,1.6vw,32px) clamp(8px,1.2vh,14px);overflow:visible!important;align-items:end}
body.plat-pc #title .t2bar>.t3map{grid-area:map;min-width:0}
body.plat-pc #title .t2bar>.t3opts{grid-area:opts;display:flex;align-items:flex-end;gap:clamp(12px,1.6vw,30px);flex-wrap:wrap;min-width:0}
body.plat-pc #title .t2bar>.t3acts{grid-area:acts;display:flex;align-items:center;gap:12px}
body.plat-pc #title .t3map .t2row{display:flex;align-items:center;gap:10px;min-width:0}
body.plat-pc #title #mapsel.maps{display:flex!important;flex-wrap:nowrap;overflow-x:auto;gap:6px;min-width:0;flex:1;scrollbar-width:thin;scrollbar-color:#b8893a transparent;padding-bottom:2px}
body.plat-pc #title #mapsel.maps>*{flex:0 0 auto;white-space:nowrap;font-size:clamp(13px,.82vw,15px);min-height:clamp(32px,3.6vh,40px)}
body.plat-pc #title #t2mapPrev{width:clamp(72px,5.6vw,108px)!important;height:auto!important;aspect-ratio:16/9;flex:none}
body.plat-pc #title .t2bar label{font-size:clamp(11px,.72vw,13px);letter-spacing:.14em}
body.plat-pc #title #bStart{min-width:clamp(220px,15vw,320px);min-height:clamp(50px,6vh,66px);font-size:clamp(17px,1.25vw,24px)!important;transition:transform .12s,filter .12s,box-shadow .12s}
body.plat-pc #title #bStart:hover{transform:translateY(-2px);filter:brightness(1.1);box-shadow:0 0 22px rgba(240,170,80,.5)}
body.plat-pc #title #bCont{margin:0!important;display:inline-flex!important;align-items:center;min-height:clamp(44px,5vh,56px);font-size:clamp(14px,.95vw,18px)!important;padding:6px 18px!important;filter:saturate(.8);transition:transform .12s,filter .12s}
body.plat-pc #title #bCont:hover{transform:translateY(-2px);filter:saturate(1) brightness(1.1)}
body.plat-pc #title .t2top h1{font-size:clamp(30px,2.6vw,54px)}
@media (max-height:820px){body.plat-pc #title .t2top{padding-top:2px;padding-bottom:2px}body.plat-pc #title .t2top h1{font-size:clamp(26px,2.3vw,40px)}body.plat-pc #title .t3center #civSum{max-height:28vh}}
@media (max-width:1280px){body.plat-pc #title .t2main{grid-template-columns:clamp(270px,25vw,340px) minmax(0,1fr) clamp(300px,27vw,360px)}}
body.plat-pc #title #civs .tciv .cinfo i{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;display:block}
body.plat-pc #title .t2bar>.t3opts{justify-content:flex-start}
body.plat-pc #title .t3map{display:flex;flex-direction:column;align-items:center}
body.plat-pc #title .t3map .t2row{width:100%;justify-content:center}
@media (min-width:2200px){body.plat-pc #title .t2bar{grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:'opts map acts'}body.plat-pc #title .t3map{align-items:stretch}}
/* ---- estilo escuro translúcido (como telas de facção de RTS): arte de fundo livre, caixas discretas ---- */
body.plat-pc #title .t2pan{background:linear-gradient(180deg,rgba(14,24,38,.9),rgba(7,13,22,.92))!important;border:1px solid rgba(201,162,74,.75)!important;outline:1px solid rgba(0,0,0,.6)!important;outline-offset:0!important;border-radius:6px!important;box-shadow:0 12px 34px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,230,160,.12)!important;color:#e8dcc0}
body.plat-pc #title .t2ph{background:linear-gradient(180deg,rgba(30,52,78,.95),rgba(16,30,48,.95))!important;color:#f0cc6a!important;border-bottom:1px solid rgba(201,162,74,.6)!important;font-variant:small-caps;letter-spacing:.14em;text-shadow:0 1px 3px #000}
body.plat-pc #title .t2pb{background:transparent!important}
/* lista de civilizações */
body.plat-pc #title #civs .tciv{background:rgba(255,255,255,.035)!important;border:1px solid rgba(201,162,74,.22)!important;border-radius:4px!important;color:#e8dcc0!important;box-shadow:none}
body.plat-pc #title #civs .tciv:hover{background:rgba(120,160,210,.12)!important;border-color:rgba(240,204,106,.55)!important}
body.plat-pc #title #civs .tciv.on{background:linear-gradient(90deg,rgba(70,120,170,.5),rgba(30,52,82,.35))!important;border-color:#f0cc6a!important;box-shadow:0 0 0 1px #f0cc6a,0 0 18px rgba(120,180,240,.25)!important}
body.plat-pc #title #civs .tciv .cinfo b{color:#f0cc6a!important;font-variant:small-caps;letter-spacing:.04em}
body.plat-pc #title #civs .tciv .cinfo i{color:#c8bc9e!important}
body.plat-pc #title #civs .tciv .cbon{color:#9cd89a!important}
body.plat-pc #title #civs .tciv .ccheck{color:#f0cc6a}
/* deuses */
body.plat-pc #title .t2pan .civ:not(.on){background:rgba(255,255,255,.04)!important;border:1px solid rgba(201,162,74,.3)!important;color:#e8dcc0!important}
body.plat-pc #title .t2pan .civ:not(.on) b,body.plat-pc #title .t2pan .civ:not(.on) small,body.plat-pc #title .t2pan .civ:not(.on) i{color:#e0d2ae!important}
body.plat-pc #title .t2pan .civ:not(.on):hover{background:rgba(120,160,210,.14)!important;border-color:rgba(240,204,106,.6)!important}
body.plat-pc #title .t2pan .civ.on{border:1px solid #f0cc6a!important}
body.plat-pc #title #t2godCard{background:rgba(255,255,255,.035)!important;border:1px solid rgba(201,162,74,.28)!important;border-radius:5px;color:#e8dcc0!important}
body.plat-pc #title #t2godCard h3{color:#f0cc6a!important;font-variant:small-caps;letter-spacing:.06em}
body.plat-pc #title #t2godCard dt,body.plat-pc #title #civSum dt{color:#d8b878!important}
body.plat-pc #title #t2godCard dd,body.plat-pc #title #civSum dd{color:#ece2c8!important}
body.plat-pc #title #t2godCard .ab,body.plat-pc #title #t2godCard .ab *{color:#cfc3a4!important}
body.plat-pc #title #t2godCard .ab b{color:#f0cc6a!important}
body.plat-pc #title #t2tabs button{background:rgba(255,255,255,.05)!important;color:#d8c8a0!important;border:1px solid rgba(201,162,74,.3)!important}
body.plat-pc #title #t2tabs button.on{background:linear-gradient(180deg,rgba(70,120,170,.6),rgba(30,52,82,.6))!important;color:#f0cc6a!important;border-color:#f0cc6a!important}
/* caixa da civilização no centro: discreta, como o texto de descrição das telas de facção */
body.plat-pc #title .t3center #civSum{background:linear-gradient(180deg,rgba(10,18,30,.9),rgba(6,12,20,.94))!important;color:#e8dcc0!important;border-top:1px solid rgba(201,162,74,.5)!important}
body.plat-pc #title #civSum .t2ct,body.plat-pc #title #civSum .t2ct *{color:#f0cc6a!important}
body.plat-pc #title #civSum i{color:#c8bc9e!important}
body.plat-pc #title #civSum .bon{color:#9cd89a!important}
body.plat-pc #title .t3info{border:1px solid rgba(201,162,74,.75)!important;outline:1px solid rgba(0,0,0,.6)!important;outline-offset:0!important;border-radius:6px!important;max-width:min(860px,100%);align-self:center;width:100%}
body.plat-pc #title .t3cap{background:linear-gradient(180deg,rgba(22,40,64,.92),rgba(10,20,34,.94))!important}
/* barra da partida */
body.plat-pc #title .t2bar{background:linear-gradient(180deg,rgba(14,26,40,.94),rgba(7,13,22,.97))!important;border-top:1px solid rgba(201,162,74,.75)!important}
body.plat-pc #title #mapsel .mapc,body.plat-pc #title #nopp button,body.plat-pc #title #diff button{background:rgba(255,255,255,.04)!important;color:#e0d2ae!important;border:1px solid rgba(201,162,74,.32)!important}
body.plat-pc #title #mapsel .mapc b{color:#e8dcc0!important}
body.plat-pc #title #mapsel .mapc:hover,body.plat-pc #title #nopp button:hover,body.plat-pc #title #diff button:hover{background:rgba(120,160,210,.14)!important;border-color:rgba(240,204,106,.6)!important}
body.plat-pc #title #mapsel .mapc.on,body.plat-pc #title #nopp button.on,body.plat-pc #title #diff button.on{background:linear-gradient(180deg,rgba(70,120,170,.6),rgba(30,52,82,.6))!important;border-color:#f0cc6a!important;color:#f0cc6a!important}
body.plat-pc #title #mapsel .mapc.on b{color:#f0cc6a!important}
body.plat-pc #title #t2enemy{background:#0e1a28;color:#e8dcc0;border:1px solid rgba(201,162,74,.5)}
body.plat-pc #title #mapsel.maps,body.plat-pc #title .seg,body.plat-pc #title #nopp,body.plat-pc #title #diff,body.plat-pc #title .mrow{background:transparent!important;border-color:rgba(201,162,74,.3)!important;box-shadow:none!important}
body.plat-pc #title .t2pan .civ:not(.on) *:not(canvas){color:#e0d2ae!important}
body.plat-pc #title .t2pan .civ:not(.on) b{color:#f0dca0!important}
body.plat-pc #title #minorsel button.civ:not(.on),body.plat-pc #title #majors button.civ:not(.on){background:rgba(255,255,255,.05)!important;opacity:1!important;filter:none!important}
body.plat-pc #title #mapsel .mapc *:not(canvas),body.plat-pc #title #nopp button,body.plat-pc #title #diff button{color:#e8dcc0!important;opacity:1!important}
body.plat-pc #title #mapsel .mapc.on *:not(canvas),body.plat-pc #title #nopp button.on,body.plat-pc #title #diff button.on{color:#f0cc6a!important}
body.plat-pc #title .t3info{max-width:min(760px,100%)}
body.plat-pc #title .t3med{width:clamp(48px,3.6vw,72px);height:clamp(48px,3.6vw,72px);font-size:clamp(24px,1.9vw,38px)}
body.plat-pc #title .t3center #civSum{max-height:24vh;font-size:clamp(12.5px,.8vw,15px)}
body.plat-pc #title .t3center #civSum dl{display:grid;grid-template-columns:auto 1fr;column-gap:12px;row-gap:2px;margin:4px 0 0}
@media (max-height:820px){body.plat-pc #title .t3center #civSum{max-height:17vh}body.plat-pc #title .t3cap{padding:6px 14px}}
body.plat-pc #title .t3mapinfo{display:flex;align-items:flex-start;gap:12px;margin-top:6px;padding:6px 12px;border:1px solid rgba(201,162,74,.35);border-radius:5px;background:rgba(255,255,255,.03);color:#e8dcc0;min-width:0;width:100%;box-sizing:border-box}
body.plat-pc #title .t3mapinfo .mic{font-size:clamp(20px,1.5vw,28px);line-height:1}
body.plat-pc #title .t3mapinfo .mtx{min-width:0;flex:1}
body.plat-pc #title .t3mapinfo .mtt{font:700 clamp(13px,.9vw,16px) Georgia,serif;color:#f0cc6a}
body.plat-pc #title .t3mapinfo .mtt em{font:400 clamp(12px,.78vw,14px) 'Alegreya Sans',system-ui,sans-serif;color:#d8c8a0;font-style:normal;margin-left:6px}
body.plat-pc #title .t3mapinfo .mds{font-size:clamp(12px,.76vw,14px);line-height:1.3;color:#d8ccb0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:2px}
body.plat-pc #title .t3mapinfo .mtg{display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}
body.plat-pc #title .t3mapinfo .mtg i{font-style:normal;font-size:clamp(11px,.7vw,13px);padding:1px 8px;border-radius:999px;background:rgba(240,204,106,.12);border:1px solid rgba(240,204,106,.35);color:#f4dc98;white-space:nowrap}
body.plat-pc #title .t3mapinfo .mtg i.star{background:rgba(120,200,120,.14);border-color:rgba(140,220,140,.45);color:#b8f0b0}
@media (max-height:820px){body.plat-pc #title .t3mapinfo .mds{-webkit-line-clamp:1}}
html body.plat-pc #title.t2 #t2gods #majors button.civ:not(.on) b,html body.plat-pc #title #t2gods #majors button.civ:not(.on) b{color:#f0dca0!important}
html body.plat-pc #title #t2gods #minorsel button.civ:not(.on) b{color:#f0dca0!important}
html body.plat-pc #title #t2gods #minorsel .mrow,html body.plat-pc #title #t2gods #minorsel{background:transparent!important}
html body.plat-pc #title #t2gods #majors button.civ small{display:none}
body.plat-pc #title #bCont{min-width:0!important;width:auto!important;max-width:clamp(190px,14vw,300px);white-space:nowrap}
body.plat-pc #title .t2bar>.t3acts{flex-wrap:nowrap;min-width:0}
@media (max-width:1500px){body.plat-pc #title #bCont{font-size:13px!important;padding:6px 12px!important}body.plat-pc #title #bStart{min-width:200px}}
body.plat-pc #title .t3mapinfo .mdf{font:700 clamp(11px,.72vw,13px) 'Alegreya Sans',system-ui,sans-serif;margin-left:10px;padding:1px 8px;border-radius:999px;border:1px solid}
body.plat-pc #title .t3mapinfo .mdf.d1{color:#9cf0a8;border-color:rgba(140,220,140,.5);background:rgba(120,200,120,.12)}
body.plat-pc #title .t3mapinfo .mdf.d2{color:#f4dc98;border-color:rgba(240,204,106,.5);background:rgba(240,204,106,.12)}
body.plat-pc #title .t3mapinfo .mdf.d3{color:#ffb0a0;border-color:rgba(240,120,100,.55);background:rgba(220,90,70,.14)}
body.plat-pc #title .t3mapinfo .ml{font-size:clamp(11px,.7vw,13px);color:#d8c8a0;margin:0 2px 0 6px;align-self:center}
body.plat-pc #title .t3mapinfo .ml:first-child{margin-left:0}
body.plat-pc #title .t3mapinfo .mtg i.up{background:rgba(120,200,120,.12);border-color:rgba(140,220,140,.45);color:#b8f0b0}
body.plat-pc #title .t3mapinfo .mtg i.dn{background:rgba(220,90,70,.12);border-color:rgba(240,120,100,.45);color:#ffc4b4}
body.plat-pc #title .t3mapinfo .mds b{color:#f0cc6a}
`;document.head.appendChild(st)}
// reestrutura uma vez (os nós são movidos, não copiados)
function t3build(){const T=document.getElementById('title');if(!T||T.dataset.t3)return;const main=T.querySelector('.t2main'),pans=main?main.querySelectorAll(':scope>.t2pan'):[];if(!main||pans.length<2)return;T.dataset.t3=1;
 const C=document.createElement('section');C.className='t3center';C.innerHTML='<div class="t3stage"></div><div class="t3info"><div class="t3cap"><div class="t3med" id="t3med">⚡</div><div class="t3txt"><div class="t3civ" id="t3civ"></div><div class="t3god" id="t3god"></div></div></div></div>';
 main.insertBefore(C,pans[1]);const sum=document.getElementById('civSum');if(sum)C.querySelector('.t3info').appendChild(sum);
 const bar=document.getElementById('t2bar');if(bar){const grps=[...bar.querySelectorAll(':scope>.t2grp')];const mapG=grps.find(g=>g.querySelector('#mapsel'));const startG=grps.find(g=>g.querySelector('#bStart'));
  const opts=document.createElement('div');opts.className='t3opts';const acts=document.createElement('div');acts.className='t3acts';if(mapG)mapG.classList.add('t3map');
  for(const g of grps)if(g!==mapG&&g!==startG)opts.appendChild(g);if(mapG&&!mapG.querySelector('.t3mapinfo')){const mi=document.createElement('div');mi.className='t3mapinfo';mi.id='t3mapinfo';mapG.appendChild(mi)}if(startG){acts.appendChild(startG)}bar.appendChild(opts);bar.appendChild(acts)}
 t3sync()}
// mantém o botão "Continuar partida salva" ao lado de "Começar"
function t3cont(){const b=document.getElementById('bCont'),acts=document.querySelector('#t2bar .t3acts');if(b&&acts&&b.parentElement!==acts)acts.insertBefore(b,acts.firstChild)}
// bônus principal no cartão de cada civilização
function t3civBon(){document.querySelectorAll('#civs .tciv').forEach(btn=>{const k=btn.dataset.civ;if(!k||btn.querySelector('.cbon'))return;const c=CIVS[k],A=CIV_ART[k]||{};const t=(c&&c.bonTxt)||A.bon||'';if(!t)return;const i=document.createElement('span');i.className='cbon';i.textContent='✦ '+t.split(' · ').slice(0,2).join(' · ');const inf=btn.querySelector('.cinfo');if(inf)inf.appendChild(i)})}
// desenha a cena da civilização na resolução real do quadro (a cena é escrita para 320×200; aqui ela recebe a escala certa)
function t3scene(civ,cv){const want=Math.max(1,Math.min(3,(cv.clientWidth*(window.devicePixelRatio||1))/640));const fake={get width(){return cv.width/want},set width(v){cv.width=Math.round(v*want)},get height(){return cv.height/want},set height(v){cv.height=Math.round(v*want)},
 getContext:(t,o)=>{const g=cv.getContext(t,o);g.setTransform(want,0,0,want,0,0);g.imageSmoothingQuality='high';return g},style:cv.style};try{civScene(civ,fake)}catch(e){try{civScene(civ,cv)}catch(_){}}cv.dataset.w=String(Math.round(cv.clientWidth))}
// dados práticos de cada mapa, medidos gerando cada um 3 vezes (% em relação à média dos mapas)
const MAP_INFO={
 valera:{muito:['Madeira (226%)','Frutas (251%)'],pouco:[],dif:['Fácil','recursos fartos e terreno aberto']},
 krikwal:{muito:['Ferro (235%)','Pedra (187%)','Ouro (175%)','Caça (179%)'],pouco:['Frutas (14%)'],dif:['Difícil','muitos predadores e pouca comida fácil']},
 hamesfell:{muito:['Peixe (286%)','Mar em volta'],pouco:['Madeira (73%)','Pedra (77%)'],dif:['Média','a economia depende de docas e barcos']},
 avalon:{muito:['Água e pesca de rio'],pouco:['Pedra (46%)','Ouro (57%)','Ferro (61%)','Madeira (66%)'],dif:['Difícil','turfa deixa tropas 28% mais lentas e há pouco minério']},
 shadar:{muito:['Caça (155%)','Espaço aberto (124%)'],pouco:['Madeira (49%)','Ferro (61%)','Ouro (68%)'],dif:['Média','madeira escassa; fazendas valem mais na várzea']},
 canion:{muito:['Pedra e ouro nos platôs'],pouco:['Madeira (30%)','Peixe (29%)','Caça (25%)'],dif:['Difícil','pouca comida natural e passagens estreitas']},
 eryndor:{muito:['Madeira (154%)'],pouco:['Peixe (54%)','Ferro (58%)','Ouro (67%)'],dif:['Média','mata densa lenta e emboscadas']}};
// informações do mapa escolhido (nome, terreno, etiquetas com o bônus ★ e descrição)
let T3M='';function t3map(){const el=document.getElementById('t3mapinfo');if(!el)return;const M=MAPS[MAPID];if(!M)return;const k=MAPID+'|'+(M.tags||[]).join();if(k===T3M&&el.innerHTML)return;T3M=k;
 const esc=t=>String(t||'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const I=MAP_INFO[MAPID]||{muito:[],pouco:[],dif:['—','']},S=MAP_STRONG[MAPID],bon=S&&S.txt?S.txt.charAt(0).toUpperCase()+S.txt.slice(1):'Sem bônus especial',dc={'Fácil':'d1','Média':'d2','Difícil':'d3'}[I.dif[0]]||'d2';
 el.innerHTML='<div class="mic">'+esc(M.ic||'🗺')+'</div><div class="mtx"><div class="mtt">'+esc(M.n)+'<span class="mdf '+dc+'">Dificuldade: '+esc(I.dif[0])+'</span><em>'+esc(I.dif[1])+'</em></div>'+
  '<div class="mtg">'+(I.muito.length?'<span class="ml">Tem muito:</span>'+I.muito.map(t=>'<i class="up">▲ '+esc(t)+'</i>').join(''):'')+(I.pouco.length?'<span class="ml">Tem pouco:</span>'+I.pouco.map(t=>'<i class="dn">▼ '+esc(t)+'</i>').join(''):'')+'</div>'+
  '<div class="mds"><b>★ Bônus do mapa:</b> '+esc(bon)+'</div></div>'}
// palco central: ilustração da civilização escolhida + medalhão do deus maior escolhido
let T3K='';function t3sync(){try{const civ=pick1,g=pickG,G2=GODS[g];if(!document.getElementById('t3civ'))return;
 const c=CIVS[civ];document.getElementById('t3civ').textContent=(c?c.n:'');const A=CIV_ART[civ]||{};
 document.getElementById('t3med').textContent=G2?G2.ic:'';document.getElementById('t3god').innerHTML=G2?(G2.n+' · '+(G2.pn||'')+'<small>'+(A.tag||'')+' — '+(G2.pt||'')+'</small>'):'';
 t3map();t3civBon();t3cont();if(civ!==T3SEL){T3SEL=civ;const on=document.querySelector('#civs .tciv.on');if(on){const box=on.closest('.t2pb');if(box){const r=on.getBoundingClientRect(),rb=box.getBoundingClientRect();if(r.top<rb.top||r.bottom>rb.bottom)on.scrollIntoView({block:'nearest'})}}}}catch(e){}}
let T3SEL='';
{const cc=civCards;civCards=function(){const r=cc.apply(this,arguments);try{t3civBon();t3sync()}catch(e){}return r}}
{const mb=majorBtns;majorBtns=function(){const r=mb.apply(this,arguments);try{t3sync()}catch(e){}return r}}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#title'))setTimeout(t3sync,0)},true);
const t3iv=setInterval(()=>{const T=document.getElementById('title');if(!T||!T.classList.contains('on'))return;t3build();t3cont();if(document.getElementById('title')&&document.getElementById('title').dataset.t3&&document.getElementById('bStart'))t3sync()},400);
t3build();
}

let pick1='greg',pickG='zeus',pick2='rand',diff=1,pickM={2:0,3:0,4:0,5:0,6:0},nOpp=1,allied=false,withAlly=false;
$('#nopp').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;nOpp=+b.dataset.n;document.querySelectorAll('#nopp button').forEach(x=>x.classList.toggle('on',x===b));$('#ffa').style.display=nOpp>=2?'':'none';$('#ally').style.display=nOpp<=2?'':'none';if(nOpp>2&&withAlly){withAlly=false;document.querySelectorAll('#ally button').forEach(x=>x.classList.toggle('on',x.dataset.a==='0'))}};
$('#ally').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;withAlly=b.dataset.a==='1';document.querySelectorAll('#ally button').forEach(x=>x.classList.toggle('on',x===b))};
$('#ffa').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;allied=b.dataset.f==='1';document.querySelectorAll('#ffa button').forEach(x=>x.classList.toggle('on',x===b))};
civCards();titleStartBg();
function majorBtns(){$('#majors').innerHTML=CIVS[pick1].majors.map(g=>{const G2=GODS[g];return'<button class="civ'+(g===pickG?' on':'')+'" data-mg="'+g+'"><span class="g">'+G2.ic+'</span><b>'+G2.n+'</b><small><b>Poder:</b> '+G2.pn+' · <b>Bônus:</b> '+G2.pt+'</small><small><b>Criaturas:</b> '+G2.creatures.map(c=>UT[c].n).join(', ')+'</small><small><b>Habilidades por adoração:</b></small>'+G2.abil.map(a=>'<small>'+a.lv+'. '+(a.act?POWERS[a.act].ic:'✦')+' '+a.n+': '+a.d+'</small>').join('')+'</button>'}).join('');
 $('#majors').querySelectorAll('[data-mg]').forEach(b=>b.onclick=()=>{pickG=b.dataset.mg;pickM={2:0,3:0,4:0,5:0,6:0};majorBtns()});minorBtns()}
function minorBtns(){const M=GODS[pickG].minors;$('#minorsel').innerHTML=[2,3,4,5,6].filter(a=>M[a]).map(a=>'<div class="mrow"><b>'+AGES[a]+'</b>'+M[a].map((g,j)=>{const G2=GODS[g];return'<button class="civ'+(pickM[a]===j?' on':'')+'" data-ma="'+a+'" data-mj="'+j+'"><b>'+G2.ic+' '+G2.n+'</b><small><i>'+REL[g]+'</i></small><small>Poder: '+POWERS[G2.power].ic+' '+G2.pn+'</small><small>Criatura: '+UT[G2.myth].n+'</small><small>'+G2.pt+'</small></button>'}).join('')+'</div>').join('');
 $('#minorsel').querySelectorAll('[data-ma]').forEach(b=>b.onclick=()=>{pickM[b.dataset.ma]=+b.dataset.mj;minorBtns()})}
function enemyBtns(){$('#enemy').innerHTML='<button data-e="rand" class="'+(pick2==='rand'?'on':'')+'">Aleatório</button>'+Object.entries(CIVS).filter(([k])=>k!==pick1).map(([k,c])=>'<button data-e="'+k+'" class="'+(pick2===k?'on':'')+'">'+c.n+'</button>').join('');$('#enemy').querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{pick2=b.dataset.e;enemyBtns()})}
enemyBtns();majorBtns();
$('#civs').onclick=e=>{const b=e.target.closest('[data-civ]');if(!b)return;pick1=b.dataset.civ;pickG=CIVS[pick1].majors[0];document.querySelectorAll('#civs .civ').forEach(x=>x.classList.toggle('on',x===b));if(pick2===pick1)pick2='rand';enemyBtns();majorBtns();civSummary()};
$('#diff').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;diff=+b.dataset.d;document.querySelectorAll('#diff button').forEach(x=>x.classList.toggle('on',x===b))};
$('#bArtT').onclick=()=>openArt();$('#bDiag').onclick=()=>openDiag();$('#bArt').onclick=()=>openArt();SM.init();
$('#bStart').onclick=()=>{const ec=pick2==='rand'?pick(Object.keys(CIVS).filter(k=>k!==pick1)):pick2;const usadas=[pick1,ec],nova=()=>{const k=pick(Object.keys(CIVS).filter(k=>!usadas.includes(k)));usadas.push(k);return k};const ext=[];for(let i=1;i<nOpp;i++)ext.push(nova());const aliado=withAlly&&nOpp<=2?nova():null;const quem=[...ext,...(aliado?[aliado]:[])],c3=quem[0]||null,c4=quem[1]||null;let side=null;if(aliado||nOpp===3){side={0:0};[[1,ec],[3,c3],[4,c4]].forEach(([t,c],i)=>{if(!c)return;side[t]=c===aliado?0:(allied?1:t)})}startGame(pick1,pickG,ec,pick(CIVS[ec].majors),diff,{c3,g3:c3?pick(CIVS[c3].majors):null,c4,g4:c4?pick(CIVS[c4].majors):null,side,allied,2:GODS[pickG].minors[2][pickM[2]],3:GODS[pickG].minors[3][pickM[3]],4:GODS[pickG].minors[4][pickM[4]],5:GODS[pickG].minors[5][pickM[5]],6:GODS[pickG].minors[6][pickM[6]]})};
function startGame(c1,g1,c2,g2,d,plan){SFX.init();$('#title').classList.remove('on');$('#game').style.display='grid';resize();for(const k in SPR)delete SPR[k];MMBG=null;FOG=null;sel=[];selRes=null;placing=null;armedPower=null;paused=false;speed=1;armedAbil=null;newGame(c1,g1,c2,g2,d,plan&&plan.c3?{c3:plan.c3,g3:plan.g3,c4:plan.c4,g4:plan.g4,allied:plan.allied,side:plan.side}:{});clearMineFront();G.P[0].plan=plan||null;G.P.forEach(p2=>{if(p2&&p2.id!==undefined){recalcPas(p2);recalcCap(p2)}});try{const ar=auditoria(true);console.info('Diagnóstico de regras: '+ar.ok+'/'+ar.total+' ok'+(ar.fails.length?' — falhas: '+ar.fails.map(f=>f.msg).join(' | '):''))}catch(e){console.warn('diagnóstico falhou',e)}prerenderAll();renderPowers();renderPanel();renderTop()}
function endGame(win,how){if(win)SFX.play('trumpet');else SFX.play('horn');const p=G.P[ME],e=foesAgg();$('#endBox').innerHTML='<h1>'+(win?'VITÓRIA!':'DERROTA')+'</h1><p style="text-align:center;font-weight:700">'+(how==='wonder'?(win?'Sua Maravilha resistiu! Os deuses celebram seu nome para sempre.':'A Maravilha inimiga resistiu. Os deuses escolheram outro povo.'):win?'O Centro da Cidade inimigo caiu. Os deuses celebram seu nome.':'Seu Centro da Cidade foi destruído. Os deuses viraram o rosto.')+'</p><table style="width:100%;border-collapse:collapse;margin-top:10px;font-size:15px"><tr><th></th><th style="text-align:right">Você ('+CIVS[p.civ].n+')</th><th style="text-align:right">Inimigo ('+(e.lbl||CIVS[e.civ].n)+')</th></tr>'+
 [['Tempo',fmtT(G.t),''],['Era',AGES[p.age],AGES[e.age]],['Deuses',p.gods.map(g=>GODS[g].n).join(', '),e.gods.map(g=>GODS[g].n).join(', ')],['Unidades abatidas',p.kills,e.kills],['Unidades perdidas',p.lost,e.lost],['Adoração',p.wl+'/5',e.wl+'/5'],['Comida coletada',p.stat.f,e.stat.f],['Pedra coletada',p.stat.p,e.stat.p],['Ferro coletado',p.stat.i||0,e.stat.i||0],['Madeira coletada',p.stat.w,e.stat.w],['Ouro coletado',p.stat.g,e.stat.g]].map(r=>'<tr><td style="padding:4px;border-bottom:1px solid #0002">'+r[0]+'</td><td style="text-align:right;border-bottom:1px solid #0002">'+r[1]+'</td><td style="text-align:right;border-bottom:1px solid #0002">'+(r[2]===''?'':r[2])+'</td></tr>').join('')+'</table><div class="row" style="justify-content:center;margin-top:14px"><button class="go" id="bAgain">Jogar de novo</button></div>';
 $('#endScr').classList.add('on');$('#bAgain').onclick=()=>{$('#endScr').classList.remove('on');$('#game').style.display='none';$('#title').classList.add('on');G=null;titleStartBg()}}
// modo de teste automático (?auto=1): o jogador também é controlado pela IA
if(isDev()&&location.search.includes('auto=1')){setTimeout(()=>{startGame('greg','zeus','nord','thor',1);G.P[0].ai=true;G.ai2=newAI(0);const orig=aiTick;const ME2=ME;window.__G=()=>G;speed=3;const f=()=>{if(G&&!G.over){G.ai2.t+=0;}};setInterval(()=>{if(G&&!G.over&&!paused){for(let k=0;k<20;k++){update(.05);aiTick(G.ai2,.05)}}},16)},300)}
if(isDev()){window.__G=()=>G;window.__E=s=>eval(s)}

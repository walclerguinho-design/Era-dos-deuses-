/*PM1START*/
/* ======================= PM1: VERSÃO MOBILE — interface própria (código separado do PC) =======================
   Layout de paisagem pensado para o dedo: mapa em tela cheia, botões de no mínimo 44 px,
   textos de no mínimo 11–12 px, painel de comandos que só aparece quando há algo selecionado,
   menu ☰ para as opções, e lógica em passo fixo + teto de 30 FPS para não esquentar/travar o celular. */
(function(){
if(window.PLATFORM!=='MOBILE')return;
const css=`
html,body{overscroll-behavior:none;touch-action:none;-webkit-user-select:none;user-select:none}
/* ---------- JOGO ---------- */
#game{grid-template-rows:32px 1fr!important}
#game .top{height:32px!important;padding:0 46px 0 4px!important;gap:3px!important;overflow:hidden}
#game .top .res{font-size:12.5px!important;padding:1px 5px!important;gap:2px!important;height:24px!important;align-items:center}
#game .top .res .gix,#game .top .res img{width:15px!important;height:15px!important}
#game .top .age{font-size:12px!important;padding:2px 7px!important;max-width:150px!important;overflow:hidden;white-space:nowrap}
#game .top .tbtn{min-width:34px!important;height:28px!important;padding:0 6px!important;font-size:15px!important}
#bSave,#bSnd,#bFull,#bQual,#bBlood,#bHelp,#fpsTag,#seasonChip{display:none!important}
#game .top .age{max-width:118px!important;text-overflow:ellipsis}
#mMenu{position:fixed;top:2px;right:4px;z-index:40;height:28px;border-radius:7px;display:none!important;align-items:center;justify-content:center;font-size:18px!important;min-width:38px!important;background:linear-gradient(#3a2f1c,#241c10)!important;border:1px solid #c9a24a!important;color:#f2e6c8!important}
.mapw{grid-row:2!important}
body.mInGame #mMenu{display:inline-flex!important}
#game .bot{position:fixed!important;left:0;right:0;bottom:0;top:auto;height:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;overflow:visible!important;z-index:5;display:block!important}
#game .bot>*{pointer-events:auto}
/* minimapa: canto inferior esquerdo */
#game .mmw{position:fixed!important;left:6px;bottom:6px;width:104px!important;height:104px!important;padding:3px!important;margin:0!important;border-radius:50%!important;background:rgba(10,14,20,.78)!important;border:2px solid #c9a24a!important;box-shadow:0 2px 10px #000a}
#game .mmw canvas#mm{width:96px!important;height:96px!important;border-radius:50%}
/* cartão da seleção: ao lado do minimapa */
#game #info{position:fixed!important;left:116px;bottom:6px;width:188px!important;max-height:104px!important;height:auto!important;min-height:0!important;padding:6px 8px!important;margin:0!important;overflow:hidden!important;background:rgba(14,18,26,.86)!important;border:1px solid rgba(201,162,74,.7)!important;border-radius:10px!important;font-size:12px!important;line-height:1.25!important}
#game #info h3{font-size:13.5px!important;margin:0 0 3px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#game #info .selgrid{max-height:52px;overflow:hidden}
#game #info *{font-size:inherit}
#game #info.mEmpty{display:none!important}
/* painel de comandos: canto inferior direito, 2 linhas de botões grandes, rola para o lado */
#game .mcmd{position:fixed!important;right:6px;bottom:6px;left:auto!important;width:auto!important;max-width:calc(100vw - 322px)!important;height:auto!important;padding:5px!important;margin:0!important;background:rgba(14,18,26,.86)!important;border:1px solid rgba(201,162,74,.7)!important;border-radius:12px!important}
#game .mcmd.mEmpty{display:none!important}
#game #cmds{display:grid!important;grid-auto-flow:column!important;grid-template-rows:repeat(2,58px)!important;grid-auto-columns:62px!important;gap:5px!important;overflow-x:auto!important;overflow-y:hidden!important;max-height:none!important;height:auto!important;padding:0!important;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;touch-action:pan-x}
#game #cmds>*{width:62px!important;height:58px!important;min-width:0!important;min-height:0!important;margin:0!important;padding:3px 2px!important;font-size:10px!important;font-weight:700;color:#f2e6c8;white-space:normal;word-break:normal;text-align:center;line-height:1.1!important;border-radius:9px!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;scroll-snap-align:start;box-sizing:border-box}
#game #cmds>* img,#game #cmds>* .gix{width:24px!important;height:24px!important;margin:0 0 1px!important}
#game #cmds>* > b{font-size:22px!important;line-height:1!important;display:block;margin-bottom:1px}#game #cmds>* .c,#game #cmds>* .c i{font-size:10.5px!important;line-height:1.1!important;display:block;white-space:nowrap;font-style:normal}#game #cmds>*{text-overflow:ellipsis}
#game #cmds .qrow{grid-row:1/3;width:auto!important;min-width:62px}
#game .mArr{display:none!important}
/* coluna de poderes à esquerda */
#game .pw{top:38px!important;left:6px!important;gap:5px!important;max-height:calc(100vh - 160px);overflow-y:auto}
#game .pw>button,#game .pw .ab{width:44px!important;height:44px!important;min-height:44px!important;font-size:18px!important;border-radius:10px!important}
/* botões rápidos à direita: só ícone, 44 px */
#game #idle{top:38px!important;right:6px!important;width:auto!important;display:flex!important;flex-direction:column;gap:4px!important}
#game #idle>button{width:46px!important;height:40px!important;min-height:0!important;padding:0!important;font-size:0!important;border-radius:12px!important;position:relative;display:flex!important;align-items:center;justify-content:center}
#game #idle>button .gix,#game #idle>button img{width:24px!important;height:24px!important;font-size:22px}
#game #idle>button::before{font-size:22px;line-height:1}
#bIdle::before{content:'😴'}#bIdleMil::before{content:'🛡️'}#bHome::before{content:'🏛️'}#bArmy::before{content:'⚔️'}html body #game #idle>#bBox::before{content:'🔲'!important;font-size:22px!important;display:block!important}#bBox.on,#bBox[aria-pressed=true]{outline:2px solid #7ae08a}
#game #idle>button .mCnt{position:absolute;right:-3px;top:-4px;font-size:10.5px!important;background:#c0392b;color:#fff;border-radius:9px;padding:0 4px;line-height:16px;min-width:16px;text-align:center}
#bMelee,#bRanged,#bArt,#bBon{display:none!important}
/* mensagens */
#game .msg{top:36px!important;left:50%!important;transform:translateX(-50%);width:auto!important;max-width:56vw!important;font-size:12px!important}
#game .msg>div{font-size:12px!important;padding:4px 9px!important}
/* janelas (ajuda, bônus, salvar, era…) cabem na tela */
.scr .box{max-height:92vh!important;overflow:auto!important;-webkit-overflow-scrolling:touch;touch-action:pan-y}
.scr button{min-height:40px}
body.mArmed #game .mcmd{display:none!important}
#mCancel{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:45;display:none;min-height:46px;padding:0 22px;border-radius:23px;font-size:15px;font-weight:800;background:linear-gradient(#7a2a1c,#4a160e);color:#fff;border:2px solid #f2c94c;box-shadow:0 4px 14px #000a}
body.mArmed #mCancel{display:block}
@media (max-height:390px){#game #idle>button{height:36px!important;width:42px!important}#game #idle{gap:3px!important}#game .pw>button,#game .pw .ab{width:40px!important;height:40px!important;min-height:40px!important}#game #cmds{grid-template-rows:repeat(2,54px)!important}#game #cmds>*{height:54px!important}#game .mmw{width:94px!important;height:94px!important}#game .mmw canvas#mm{width:86px!important;height:86px!important}#game #info{left:106px}}
#title .t2bar>.t2grp:first-child button{min-height:34px!important;height:34px!important;padding:0 10px!important;align-items:center}
#title .t2bar>.t2grp:first-child{max-height:44px}
/* menu ☰ */
#mSheet{position:fixed;right:6px;top:36px;z-index:60;display:none;flex-direction:column;gap:6px;padding:8px;border-radius:12px;background:rgba(14,18,26,.96);border:1px solid #c9a24a;box-shadow:0 6px 24px #000c;min-width:190px}
#mSheet.on{display:flex}
#mSheet button{min-height:44px;font-size:14px;border-radius:9px;border:1px solid rgba(201,162,74,.6);background:linear-gradient(#2e3a46,#1c242c);color:#f2e6c8;text-align:left;padding:0 12px}
/* ---------- TELA INICIAL ---------- */
html body #title .t2main{grid-template-columns:1fr 1fr!important;justify-content:stretch!important}
html body #title .t2main>.t2pan{width:auto!important;max-width:none!important;min-width:0!important;justify-self:stretch!important}
html body #title .t2bar .mOpts{display:flex!important;flex-direction:row!important;align-items:flex-end;gap:8px!important;width:auto!important}
html body #title .t2bar .mOpts>.t2grp{flex:0 0 auto!important;width:auto!important;margin:0!important;display:flex!important;flex-direction:column;align-items:flex-start}
html body #title .t2bar{justify-items:stretch!important}
#title .t2pb{font-size:13px}
#title .t2wrap{display:flex!important;flex-direction:column!important;height:100%!important}
#title .t2top{height:40px!important;flex:0 0 40px}
#title .t2top h1{font-size:20px!important}
#title .t2main{flex:1 1 auto!important;min-height:0!important;display:grid!important;grid-template-columns:1fr 1fr!important;gap:6px!important;padding:4px 6px!important;overflow:hidden}
#title .t2main>*{min-height:0!important;max-height:100%!important;overflow:hidden}
#title .t2pan{margin:0!important;display:flex;flex-direction:column}
#title .t2ph{font-size:14px!important;padding:3px 0!important;flex:0 0 auto}
#title .t2pb{overflow-y:auto!important;-webkit-overflow-scrolling:touch;touch-action:pan-y;flex:1 1 auto;min-height:0}
#title .t2bar{flex:0 0 auto!important;display:grid!important;grid-template-columns:1fr auto!important;grid-template-rows:auto auto;gap:4px 8px!important;padding:4px 8px 6px!important;height:auto!important;overflow:visible!important}
#title .t2bar>.t2grp:first-child{grid-column:1/3;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;touch-action:pan-x}
#title .t2bar>.t2grp:first-child .t2row{flex-wrap:nowrap!important;width:max-content}
#title .t2bar .t2grp{min-width:0}
#title .t2bar .mOpts{display:flex;gap:6px;align-items:center;flex-wrap:nowrap;overflow-x:auto;touch-action:pan-x}
#title .t2bar .t2grp:last-child{grid-column:2;grid-row:2}
#title #bStart{min-height:48px!important;height:48px!important;min-width:150px!important;font-size:17px!important}
#title .t2bar button,#title .t2bar select{min-height:40px!important;font-size:13px!important}
#title .t2bar label,#title .t2bar h4,#title .t2bar .t2lbl{font-size:10.5px!important}
`;
const st=document.createElement('style');st.id='pm1css';st.textContent=css;document.head.appendChild(st);

// opções do rodapé da tela inicial (inimigo, adversários, dificuldade) numa linha só; botão Começar sempre visível
function titleLayout(){const bar=document.getElementById('t2bar');if(!bar||bar.dataset.m)return;const g=[...bar.children].filter(e=>e.classList.contains('t2grp'));if(g.length<3)return;bar.dataset.m=1;
 const start=g[g.length-1],opts=document.createElement('div');opts.className='t2grp mOpts';for(const e of g.slice(1,-1))opts.appendChild(e);bar.insertBefore(opts,start)}
titleLayout();{let n=0;const iv=setInterval(()=>{titleLayout();if(++n>40||(document.getElementById('t2bar')||{}).dataset&&document.getElementById('t2bar').dataset.m)clearInterval(iv)},250)}

// menu ☰ com as opções que saíram da barra
function mkMenu(){if(document.getElementById('mMenu'))return;const b=document.createElement('button');b.id='mMenu';b.className='tbtn';b.textContent='☰';b.title='Menu';document.body.appendChild(b);
 const sh=document.createElement('div');sh.id='mSheet';document.body.appendChild(sh);
 const item=(t,fn)=>{const x=document.createElement('button');x.textContent=t;x.onclick=e=>{e.stopPropagation();sh.classList.remove('on');fn()};sh.appendChild(x)};
 const click=id=>{const e=document.getElementById(id);if(e)e.click()};
 item('💾 Salvar / carregar',()=>click('bSave'));item('🔊 Som liga/desliga',()=>click('bSnd'));item('⚙ Qualidade gráfica',()=>click('bQual'));
 item('⛶ Tela cheia',()=>{const d=document.documentElement;try{if(document.fullscreenElement)document.exitFullscreen();else (d.requestFullscreen||d.webkitRequestFullscreen).call(d,{navigationUI:'hide'}).then(()=>{try{screen.orientation.lock('landscape')}catch(e){}}).catch(()=>{})}catch(e){}});
 item('📖 Bônus ativos',()=>click('bBon'));item('❓ Como jogar',()=>mHelp());
 b.onclick=e=>{e.stopPropagation();sh.classList.toggle('on')};document.addEventListener('pointerdown',e=>{if(sh.classList.contains('on')&&!sh.contains(e.target)&&e.target!==b)sh.classList.remove('on')},true)}
function mHelp(){let el=document.getElementById('mHelp');if(!el){el=document.createElement('section');el.className='scr';el.id='mHelp';document.body.appendChild(el)}const was=paused;paused=true;
 el.innerHTML='<div class="box" style="max-width:640px;font-size:14px;line-height:1.45"><h1 style="font-size:22px;margin:0 0 8px">Como jogar no celular</h1><ul style="margin:0 0 8px 18px;padding:0">'+
 '<li><b>Toque</b> numa unidade ou prédio para selecionar.</li><li><b>Toque duas vezes</b> numa unidade: seleciona todas do mesmo tipo na tela.</li><li>Com algo selecionado, <b>toque no chão, numa árvore, mina ou inimigo</b> para dar a ordem.</li>'+
 '<li><b>Arraste com 1 dedo</b> para mover a câmera; <b>pinça com 2 dedos</b> para zoom.</li><li>Botão <b>▢ Caixa</b> (direita): arraste para selecionar vários.</li><li><b>Segure</b> no mapa (0,6 s) para limpar a seleção.</li>'+
 '<li>Botões da direita: aldeão ocioso, tropa ociosa, centro da cidade, exército inteiro, caixa.</li><li>Poderes divinos ficam à esquerda: toque no poder e depois no alvo.</li></ul><div class="row" style="justify-content:center"><button class="go" id="mHelpOk">Entendi</button></div></div>';
 el.classList.add('on');el.querySelector('#mHelpOk').onclick=()=>{el.classList.remove('on');paused=was}}

// contadores nos botões rápidos (ociosos / tropa ociosa / exército)
function badges(){if(!G)return;const set=(id,n)=>{const b=document.getElementById(id);if(!b)return;let s=b.querySelector('.mCnt');if(!n){if(s)s.remove();return}if(!s){s=document.createElement('span');s.className='mCnt';b.appendChild(s)}s.textContent=n>99?'99+':n};
 let vi=0,mi=0,ar=0;for(const u of G.units){if(u.team!==ME||u.dead||u.hidden)continue;if(u.cls==='vil'){if(u.st==='idle')vi++}else if(typeof MILCLS!=='undefined'&&MILCLS[u.cls]){ar++;if(u.st==='idle'&&!u.patrol&&!u.guard)mi++}}
 set('bIdle',vi);set('bIdleMil',mi);set('bArmy',ar)}

// painel e cartão só aparecem quando há algo selecionado
function panelVis(){const info=document.getElementById('info'),mc=document.querySelector('#game .mcmd'),c=document.getElementById('cmds');const empty=!sel.length&&!selRes;
 if(info)info.classList.toggle('mEmpty',empty);if(mc)mc.classList.toggle('mEmpty',empty||!(c&&c.children.length))}
{const f=renderPanel;renderPanel=function(){const r=f.apply(this,arguments);try{panelVis()}catch(e){}return r}}

// desempenho no celular: lógica em passo fixo (20 passos/s com desenho interpolado) e teto de 30 FPS
const MPERF={fps:30};try{const v=localStorage.getItem('edd_m_fps');if(v==='60')MPERF.fps=60}catch(e){}
if(typeof FIXS!=='undefined'){FIXS.on=true;FIXS.hz=20}
{const f=loop;let last=0;loop=function(now){const gap=1000/MPERF.fps-1.5;if(G&&!paused&&now-last<gap){requestAnimationFrame(loop);return}last=now;return f.apply(this,arguments)}}
{const f=startGame;startGame=function(){const r=f.apply(this,arguments);try{mkMenu();panelVis();badges();}catch(e){}return r}}
/* ======================= p110: qualidade gráfica no celular (Baixa · Alta · Ultra) ======================= */
// O item "⚙ Qualidade gráfica" do menu ☰ procurava o botão #bQual, que só existe no PC: no celular não acontecia nada.
// Agora o celular tem três níveis de verdade, salvos no aparelho:
//  • Baixa: tela mais leve (resolução até 1×, menos partículas, sem nuvens, efeitos de chão só com zoom perto) → mais FPS
//  • Alta : imagem nítida (até 1,5×), tropas em alta definição, nuvens, mais partículas
//  • Ultra: nitidez máxima da tela (até 2×), tropas extra nítidas, todos os efeitos visuais do PC em Alta
// Todos miram 60 FPS; se o aparelho não aguentar, cai para 30 FPS estáveis (e reduz a resolução só se ainda pesar).
if(IS_MOB){
 const MQ_CFG={
  baixa:{n:'Baixa',qMin:.8,qMax:1,q0:1,ps:1.4,parts:70,fx:40,proj:110,amb:0,smooth:'low',zGround:1.35},
  alta:{n:'Alta',qMin:1,qMax:1.5,q0:1.35,ps:2,parts:140,fx:80,proj:170,amb:1,smooth:'medium',zGround:0},
  ultra:{n:'Ultra',qMin:1,qMax:2,q0:2,ps:2.4,parts:220,fx:110,proj:210,amb:1,smooth:'high',zGround:0}};
 const strongPhone=(navigator.hardwareConcurrency||4)>=8&&(!navigator.deviceMemory||navigator.deviceMemory>=6);
 let MQ=strongPhone?'alta':'baixa';try{const v=localStorage.getItem('edd_mq');if(MQ_CFG[v])MQ=v}catch(e){}
 let MQ_FPSON=false;try{MQ_FPSON=localStorage.getItem('edd_mq_fps')==='1'}catch(e){}
 const C=()=>MQ_CFG[MQ];
 const qCap=()=>Math.max(C().qMin,Math.min(C().qMax,devicePixelRatio||1));
 // o resto do jogo entende 'leve'/'alta'; Ultra liga também os efeitos detalhados que antes eram só do PC
 qualTier=function(){return MQ==='baixa'?'leve':'alta'};
 psWant=function(){return C().ps};
 vxHi=function(){return MQ==='ultra'};
 // Baixa: marcas de chão e sombras de contato só com o zoom bem perto
 {const a=drawResGrounds,b=drawBldContact;drawResGrounds=function(o){if(CAM.z<C().zGround)return;return a.apply(this,arguments)};drawBldContact=function(o){if(CAM.z<C().zGround)return;return b.apply(this,arguments)}}
 // suavização das imagens conforme o nível (alta qualidade tira o serrilhado das tropas no zoom afastado)
 const RC={sum:0,n:0};
 {const f=render;render=function(){X.imageSmoothingEnabled=true;X.imageSmoothingQuality=C().smooth;const t0=performance.now();const r=f.apply(this,arguments);RC.sum+=performance.now()-t0;RC.n++;return r}}
 // ritmo de quadros: 60 → 30 se não aguentar; volta a tentar 60 quando sobrar folga (no máximo 3 tentativas por partida)
 const FPm={iv:[],t:0,retry:0,frames:0};
 perfWatch=function(){const n=performance.now(),d=n-PWT;PWT=n;FPm.frames++;if(!G||paused||d>250||document.hidden)return;FPm.iv.push(d);if(FPm.iv.length<90)return;
  const s=FPm.iv.slice().sort((a,b)=>a-b),med=s[s.length>>1];FPm.iv.length=0;const cost=RC.n?RC.sum/RC.n:0;RC.sum=0;RC.n=0;
  if(n-FPm.t<5000)return;
  if(MPERF.fps===60&&med>24){MPERF.fps=30;FPm.t=n;return}
  if(MPERF.fps===30&&med>40&&QUAL>C().qMin+.01){QUAL=Math.max(C().qMin,QUAL-.15);FPm.t=n;resize();return}
  if(cost&&cost<7&&QUAL<qCap()-.01){QUAL=Math.min(qCap(),QUAL+.1);FPm.t=n+3000;resize();return}
  if(MPERF.fps===30&&cost&&cost<8&&FPm.retry<3){MPERF.fps=60;FPm.retry++;FPm.t=n+5000}};
 function mqApply(first){const c=C();
  try{applyTier(!!first)}catch(e){}
  PERF.partsMax=c.parts;PERF.fxMax=c.fx;PERF.projMax=c.proj;PLATCFG.partsMax=c.parts;PLATCFG.fxMax=c.fx;PLATCFG.projMax=c.proj;PLATCFG.ambient=c.amb;
  QUAL=Math.min(c.q0,qCap());MPERF.fps=60;FPm.retry=0;FPm.iv.length=0;FPm.t=performance.now();
  try{resize()}catch(e){}mqLabel()}
 function mqLabel(){const sh=document.getElementById('mSheet');if(!sh)return;for(const b of sh.children)if(b.textContent.indexOf('Qualidade gráfica')>=0)b.textContent='⚙ Qualidade gráfica: '+C().n}
 // medidor de FPS opcional (canto de cima)
 const fpsEl=document.createElement('div');fpsEl.id='mqFps';document.body.appendChild(fpsEl);
 {let lf=0,lt=performance.now();setInterval(()=>{const n=performance.now();const fps=Math.round((FPm.frames-lf)*1000/(n-lt));lf=FPm.frames;lt=n;fpsEl.style.display=MQ_FPSON&&G?'block':'none';fpsEl.textContent=fps+' FPS · '+C().n}, 1000)}
 // tela de escolha
 const css=document.createElement('style');css.textContent=
  '#mqFps{position:fixed;left:50%;transform:translateX(-50%);top:40px;z-index:61;display:none;pointer-events:none;font:700 11px system-ui,sans-serif;color:#f2e6c8;background:rgba(14,18,26,.75);border:1px solid rgba(201,162,74,.6);border-radius:8px;padding:2px 8px}'+
  '#mqScr .box{max-width:560px;background:rgba(14,18,26,.97);color:#f2e6c8;border:1px solid #c9a24a;border-radius:14px;padding:14px 16px}'+
  '#mqScr h1{font-size:20px;margin:0 0 4px;color:#f2d48a}#mqScr .mqs{font-size:12px;opacity:.8;margin:0 0 10px}'+
  '#mqScr .mqo{display:flex;gap:8px}#mqScr .mqo button{flex:1;min-height:96px;border-radius:12px;border:1px solid rgba(201,162,74,.55);background:linear-gradient(#2e3a46,#1c242c);color:#f2e6c8;padding:8px;text-align:left;font-size:11.5px;line-height:1.3}'+
  '#mqScr .mqo button b{display:block;font-size:16px;margin-bottom:4px;color:#f2d48a}#mqScr .mqo button.on{border:2px solid #f2d48a;box-shadow:0 0 0 2px rgba(242,212,138,.25),inset 0 0 18px rgba(242,212,138,.15)}'+
  '#mqScr .mqr{display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:8px}#mqScr .mqr label{font-size:13px;display:flex;gap:6px;align-items:center}'+
  '#mqScr .mqr button{min-height:42px;padding:0 18px;border-radius:10px;border:1px solid #c9a24a;background:#c9a24a;color:#1a1208;font-weight:800;font-size:14px}';
 document.head.appendChild(css);
 function openMQ(){let el=document.getElementById('mqScr');if(!el){el=document.createElement('section');el.className='scr';el.id='mqScr';el.style.background='rgba(0,0,0,.55)';document.body.appendChild(el)}
  const was=paused;paused=true;
  const opt=(k,t)=>'<button data-q="'+k+'" class="'+(MQ===k?'on':'')+'"><b>'+MQ_CFG[k].n+'</b>'+t+'</button>';
  el.innerHTML='<div class="box"><h1>⚙ Qualidade gráfica</h1><p class="mqs">Fica salvo neste aparelho. Se o celular não aguentar, o jogo ajusta sozinho para não travar.</p><div class="mqo">'+
   opt('baixa','Mais FPS e menos bateria. Para celulares simples.')+opt('alta','Imagem nítida, tropas em alta definição e nuvens.')+opt('ultra','Nitidez máxima e todos os efeitos. Para celulares top.')+
   '</div><div class="mqr"><label><input type="checkbox" id="mqF"'+(MQ_FPSON?' checked':'')+'> Mostrar FPS</label><button id="mqOk">Pronto</button></div></div>';
  el.classList.add('on');
  el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{MQ=b.dataset.q;try{localStorage.setItem('edd_mq',MQ)}catch(e){}mqApply(false);el.querySelectorAll('[data-q]').forEach(x=>x.classList.toggle('on',x===b));msg('Qualidade gráfica: '+C().n+'.','g')});
  el.querySelector('#mqF').onchange=e=>{MQ_FPSON=e.target.checked;try{localStorage.setItem('edd_mq_fps',MQ_FPSON?'1':'0')}catch(_){}fpsEl.style.display=MQ_FPSON&&G?'block':'none'};
  el.querySelector('#mqOk').onclick=()=>{el.classList.remove('on');paused=was}}
 // botão invisível #bQual: é ele que o item do menu ☰ aperta
 {const b=document.createElement('button');b.id='bQual';b.style.display='none';b.onclick=e=>{if(e)e.stopPropagation();openMQ()};document.body.appendChild(b)}
 {const f=startGame;startGame=function(){const r=f.apply(this,arguments);try{mqApply(false)}catch(e){}return r}}
 mqApply(true);
 window.__MQ={get:()=>MQ,set:k=>{if(MQ_CFG[k]){MQ=k;mqApply(false)}},fp:FPm,open:openMQ};
}
setInterval(()=>{try{const armed=!!(G&&(placing||armedPower!==null||armedAbil!==null||(typeof AMOVE!=='undefined'&&AMOVE)||(typeof PATROL!=='undefined'&&PATROL)));document.body.classList.toggle('mArmed',armed);if(!document.getElementById('mCancel')){const c=document.createElement('button');c.id='mCancel';c.textContent='✕ Cancelar';c.onclick=e=>{e.stopPropagation();placing=null;ghost=null;try{WALL_A=null}catch(_){}armedPower=null;armedAbil=null;try{AMOVE=false}catch(_){}try{PATROL=false}catch(_){}document.body.classList.remove('mArmed');renderPowers();renderPanel()};document.body.appendChild(c)}}catch(e){}},150);
setInterval(()=>{try{document.body.classList.toggle('mInGame',!!(G&&document.getElementById('game')&&getComputedStyle(document.getElementById('game')).display!=='none'&&!document.querySelector('#title.on')));if(G){mkMenu();badges()}}catch(e){}},500);
// evita zoom/rolagem do navegador por gesto e o menu de contexto do toque longo
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('contextmenu',e=>{if(e.target&&e.target.closest&&e.target.closest('#game'))e.preventDefault()});
// textos de PC trocados por instruções de toque
{const f=msg;msg=function(t){if(typeof t==='string')t=t.replace(/Botão direito ou Esc cancela\.?/g,'Toque no mapa para escolher · ✕ cancela.').replace(/clique com o botão direito/gi,'toque').replace(/\(Esc cancela\)/g,'(✕ cancela)').replace(/botão direito/gi,'toque');return f.apply(this,[t].concat([].slice.call(arguments,1)))}}
// vibração curta ao dar ordem (se o aparelho suportar)
{const f=cmdUnits;cmdUnits=function(){const r=f.apply(this,arguments);try{if(navigator.vibrate)navigator.vibrate(12)}catch(e){}return r}}
if(/[?&]dev=1/.test(location.search))window.__PM1={MPERF,badges,panelVis,titleLayout,mHelp};
})();

/*PM1END*/

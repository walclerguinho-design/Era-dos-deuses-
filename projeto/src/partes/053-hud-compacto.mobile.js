/* ======================= p127: HUD COMPACTO NO CELULAR =======================
 Botões da coluna direita menores e com ícone (Corpo, Distância, Arte e Bônus estavam vazios); a coluna direita e os
 poderes da esquerda não passam mais por cima do painel de comandos e do minimapa (rolam se faltar espaço);
 botão ◀/▶ no topo da coluna direita esconde/mostra os botões laterais, poderes e formações (fica salvo). */
{const st=document.createElement('style');st.textContent=
 'body #game #idle>button,body #idle>button{width:44px!important;min-width:0!important;height:34px!important;min-height:0!important;flex-shrink:0!important;padding:0!important;font-size:0!important;border-radius:10px!important;position:relative;display:flex!important;align-items:center;justify-content:center}'+
 'body #game #idle>button::before,body #idle>button::before{font-size:20px!important;line-height:1}body #idle>button .mCnt{font-size:10px!important}body #game #idle,body #idle{width:auto!important}'+
 '#idle>#bMelee::before{content:"🗡️"}#idle>#bRanged::before{content:"🏹"}#idle>#bArt::before{content:"🎨"}#idle>#bBon::before{content:"📜"}'+
 '#idle>#bMelee::before,#idle>#bRanged::before,#idle>#bArt::before,#idle>#bBon::before{font-size:20px;line-height:1;display:block}'+
 '#idle{overflow-y:auto!important;overflow-x:hidden!important;scrollbar-width:none}#idle::-webkit-scrollbar{display:none}#pw{overflow-y:auto!important;scrollbar-width:none}'+
 'body #game #idle>#bHudT,body #idle>#bHudT{height:24px!important;font-size:14px!important;background:rgba(14,18,26,.85)!important;color:#f2e6c8!important}#idle>#bHudT::before{content:none!important}'+
 'body.hudMin #game #idle>button:not(#bHudT),body.hudMin #idle>button:not(#bHudT),body.hudMin #pw,body.hudMin #formBar{display:none!important}'+
 'body.plat-mobile #formBar{top:auto!important;bottom:6px!important;padding:3px!important;gap:3px!important}#formBar button{min-width:34px!important;min-height:30px!important;font-size:13px!important;padding:0 6px!important}#formBar .mor{font-size:10px!important}';
 document.head.appendChild(st)}
{let min=false;try{min=localStorage.getItem('edd_hudMin')==='1'}catch(e){}document.body.classList.toggle('hudMin',min);
 const mk=()=>{const idle=document.getElementById('idle');if(!idle||document.getElementById('bHudT'))return;const b=document.createElement('button');b.id='bHudT';b.title='Esconder/mostrar botões';
  const up=()=>{b.textContent=document.body.classList.contains('hudMin')?'◀':'▶'};up();
  b.onclick=e=>{e.stopPropagation();const m=!document.body.classList.contains('hudMin');document.body.classList.toggle('hudMin',m);try{localStorage.setItem('edd_hudMin',m?'1':'0')}catch(_){}up()};idle.insertBefore(b,idle.firstChild)};
 const vis=el=>{if(!el)return null;const s=getComputedStyle(el);if(s.display==='none'||s.visibility==='hidden')return null;const r=el.getBoundingClientRect();return r.height>0?r:null};
 setInterval(()=>{try{mk();
  const idle=document.getElementById('idle'),pan=vis(document.querySelector('#game .panel.mcmd'))||vis(document.querySelector('.panel.mcmd'));
  if(idle){const t=idle.getBoundingClientRect().top;const lim=(pan&&pan.left<idle.getBoundingClientRect().right?pan.top:innerHeight)-t-6;idle.style.maxHeight=Math.max(60,lim)+'px'}
  const pw=document.getElementById('pw'),mm=vis(document.getElementById('mmw'));
  if(pw){const t=pw.getBoundingClientRect().top;pw.style.maxHeight=Math.max(60,(mm?mm.top:innerHeight)-t-6)+'px'}}catch(e){}},300)}
// ✕ no painel de seleção: desfaz a seleção com um toque
{const st=document.createElement('style');st.textContent='#selX{position:absolute;right:4px;top:4px;z-index:5;width:28px;height:28px;border-radius:50%;border:1px solid #c9a24a;background:rgba(14,18,26,.9);color:#f2e6c8;font:700 15px system-ui,sans-serif;line-height:26px;padding:0;text-align:center}'+
 // formações recolhidas: só o botão da formação atual; toque abre as opções
 'body.plat-mobile #formBar:not(.aberta) button:not(.on):not(#fbT),body.plat-mobile #formBar:not(.aberta) .mor{display:none!important}body.plat-mobile #formBar #fbT{display:none}body.plat-mobile #formBar:not(.aberta) #fbT{display:inline-block}';document.head.appendChild(st)}
setInterval(()=>{try{const inf=document.getElementById('info');if(!inf)return;let x=document.getElementById('selX');
 const show=G&&!G.over&&((Array.isArray(sel)&&sel.length)||selRes)&&getComputedStyle(inf).display!=='none';
 if(show&&!x){x=document.createElement('button');x.id='selX';x.textContent='✕';x.title='Desfazer seleção';x.onclick=e=>{e.stopPropagation();sel=[];selRes=null;renderPanel()};
  if(getComputedStyle(inf).position==='static')inf.style.position='relative';inf.appendChild(x)}
 else if(!show&&x)x.remove();
 const fb=document.getElementById('formBar');if(fb&&!document.getElementById('fbT')){const t=document.createElement('button');t.id='fbT';t.textContent='🛡 Formação';fb.insertBefore(t,fb.firstChild);
  t.onclick=e=>{e.stopPropagation();fb.classList.add('aberta')};fb.addEventListener('click',e=>{if(e.target.closest('[data-f]'))setTimeout(()=>fb.classList.remove('aberta'),0)})}
 if(fb&&fb.style.display==='none')fb.classList.remove('aberta')}catch(e){}},300);
// dicas (.tip) não ficam presas na tela do celular: somem ao tocar em outro lugar e depois de 3 s
{let tT=0;const esconde=()=>document.querySelectorAll('.tip').forEach(t=>t.style.display='none');
 document.addEventListener('touchstart',e=>{if(!e.target.closest('.tip'))esconde()},{passive:true,capture:true});
 setInterval(()=>{const v=[...document.querySelectorAll('.tip')].some(t=>t.style.display!=='none'&&getComputedStyle(t).display!=='none');if(v){tT+=.5;if(tT>=3){esconde();tT=0}}else tT=0},500)}

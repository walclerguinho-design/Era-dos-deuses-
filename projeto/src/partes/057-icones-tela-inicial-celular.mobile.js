/* ======================= p131: ÍCONES DA TELA INICIAL NO CELULAR =======================
 Os ícones vetoriais (game-icons.net, CC BY 3.0 — parte p119) só eram ligados no PC. No celular, liga só na tela inicial
 (civilizações, deuses, emblema, mapas), observando apenas #title para não pesar durante a partida. */
{const go=()=>{const t=document.getElementById('title');if(!t||t.dataset.gi)return;t.dataset.gi=1;if(!GI_RX)giInit();giWalk(t);
 new MutationObserver(recs=>{for(const r of recs){if(r.type==='characterData')giWalk(r.target);else for(const n of r.addedNodes)giWalk(n)}}).observe(t,{childList:true,subtree:true,characterData:true});
 if(!t.querySelector('.gi-credit')){const d=document.createElement('div');d.className='gi-credit';d.innerHTML='ⓘ Créditos<span>Ícones: <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a>, licença CC BY 3.0 — autores: '+GI_AUTH.join(', ')+'. Efeitos sonoros gerados com ZzFX (Frank Force, licença MIT).</span>';d.onclick=e=>{if(e.target.tagName!=='A')d.classList.toggle('open')};t.appendChild(d)}};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else setTimeout(go,0)}
{const st=document.createElement('style');st.textContent='body.plat-mobile #title .gi-credit{top:auto;bottom:4px;left:6px;font-size:9px}body.plat-mobile #title .gi-credit span{top:auto;bottom:14px;width:300px}'+
 'body.plat-mobile #title .t2god .gi .gix{width:62%;height:62%;color:#f0cc6a}body.plat-mobile #title .civ:not(.on) .gix{color:#7a5418;filter:none}';document.head.appendChild(st)}

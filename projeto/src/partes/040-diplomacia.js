/* ======================= p126: DIPLOMACIA COM AS IAs =======================
 Botão 🕊 (barra de cima no PC; menu ☰ no celular). Para cada outra civilização: estado (Guerra · Trégua · Aliado),
 atitude (−100 a 100) e ações: pagar tributo, propor trégua (5 min), propor aliança, romper (trair).
 A IA aceita conforme a atitude e a força relativa; trair deixa TODOS desconfiados. A IA também age: propõe trégua
 quando está perdendo e rompe acordos quando a atitude cai. Regra: sempre resta pelo menos um inimigo em guerra
 (senão a partida acabaria sem luta). Desligada no online 1x1 e na campanha. */
const DIP={tr:{},rel:{},prop:null,t:0};
const dipKey=(a,b)=>a<b?a+'-'+b:b+'-'+a;
function dipOn(){return G&&!G.net&&!G.camp&&TEAMS.filter(t=>t!==ME&&G.P[t]&&!G.P[t].out).length>=2}
{const hO=hostile;hostile=function(a,b){if(G&&a!==b&&isPl(a)&&isPl(b)&&(DIP.tr[dipKey(a,b)]||0)>G.t)return false;return hO.apply(this,arguments)}}
{const sgD=startGame;startGame=function(){DIP.tr={};DIP.rel={};DIP.prop=null;DIP.t=0;const r=sgD.apply(this,arguments);try{if(G&&!G.side){G.side={0:0};for(const t of TEAMS)if(G.P[t]&&t!==0)G.side[t]=G.allied?1:t}for(const t of TEAMS)if(G.P[t]&&t!==ME)DIP.rel[t]=hostile(ME,t)?-10:40;dipBtn()}catch(e){}return r}}
const dipVivos=()=>TEAMS.filter(t=>t!==ME&&G.P[t]&&!G.P[t].out&&G.blds.some(b=>b.team===t&&b.type==='tc'&&!b.dead));
const dipGuerra=()=>dipVivos().filter(t=>G.side[t]!==G.side[ME]&&!((DIP.tr[dipKey(ME,t)]||0)>G.t));
const dipEst=t=>G.side[t]===G.side[ME]?'aliado':(DIP.tr[dipKey(ME,t)]||0)>G.t?'tregua':'guerra';
const forca=t=>G.units.filter(u=>u.team===t&&isMil(u)).length+1;
function dipAtit(t,d){DIP.rel[t]=Math.max(-100,Math.min(100,(DIP.rel[t]||0)+d))}
function dipFazer(t,acao){const nome=CIVS[G.P[t].civ].n,p=G.P[ME],e=dipEst(t),ultima=dipGuerra().length<=1&&e==='guerra';
 if(acao==='tributo'){if((p.g|0)<200)return msg('Precisa de 200 de ouro para o tributo.','b');p.g-=200;G.P[t].g=(G.P[t].g|0)+200;dipAtit(t,20);msg('🪙 Tributo enviado aos '+nome+'. Atitude +20.','g')}
 else if(acao==='tregua'){if(ultima)return msg('Não dá: é o último inimigo em guerra.','b');const ok=(DIP.rel[t]||0)>-30&&forca(t)<forca(ME)*1.6;
  if(ok){DIP.tr[dipKey(ME,t)]=G.t+300;dipAtit(t,5);for(const u of G.units)if((u.team===t&&u.tgt&&u.tgt.team===ME)||(u.team===ME&&u.tgt&&u.tgt.team===t))u.tgt=null;msg('🕊 Os '+nome+' aceitaram trégua por 5 minutos.','g')}else{dipAtit(t,-5);msg('Os '+nome+' recusaram a trégua'+((DIP.rel[t]||0)<=-30?' (não confiam em você — tente um tributo)':' (acham que estão vencendo)')+'.','b')}}
 else if(acao==='alianca'){if(ultima)return msg('Não dá: é o último inimigo em guerra.','b');const ok=(DIP.rel[t]||0)>=40||((DIP.rel[t]||0)>=15&&dipGuerra().some(o=>o!==t&&forca(o)>forca(t)*1.3));
  if(ok){G.side[t]=G.side[ME];delete DIP.tr[dipKey(ME,t)];if(G.ais)for(const a of G.ais)if(a.team===t)a.foe=undefined;msg('🤝 Aliança com os '+nome+'! Agora eles lutam ao seu lado.','g')}else{msg('Os '+nome+' recusaram a aliança (atitude '+Math.round(DIP.rel[t]||0)+'; precisa de 40, ou 15 com um inimigo comum forte).','b')}}
 else if(acao==='romper'){G.side[t]=100+t;delete DIP.tr[dipKey(ME,t)];for(const o of TEAMS)if(G.P[o]&&o!==ME)dipAtit(o,o===t?-60:-25);msg('⚔ Você rompeu o acordo com os '+nome+'. Todos agora desconfiam de você.','b')}
 dipRender()}
// IA: atitude muda com o tempo e com as mortes; propõe trégua quando perde; rompe quando a atitude despenca
{const uD=update;update=function(dt){const r=uD.apply(this,arguments);try{if(G&&!G.over&&G.side&&dipOn()){DIP.t+=dt;if(DIP.t>=10){DIP.t=0;dipIA()}}}catch(e){}return r}}
// IA não toma iniciativa (não propõe trégua nem rompe acordos): só responde às propostas do jogador
function dipIA(){for(const t of dipVivos()){const e=dipEst(t);if(e!=='guerra')dipAtit(t,1.5)}
 if(DIP.prop&&G.t>DIP.prop.ate)DIP.prop=null;dipRender()}
{const dD=dmg;dmg=function(e,v,src){const vivo=e&&!e.dead;const r=dD.apply(this,arguments);try{if(vivo&&e.dead&&src&&src.team===ME&&isPl(e.team)&&e.team!==ME)dipAtit(e.team,-1.5)}catch(_){}return r}}
// painel
function openDip(){if(!G)return;let el=document.getElementById('dipScr');if(!el){el=document.createElement('section');el.className='scr';el.id='dipScr';el.style.background='rgba(0,0,0,.55)';document.body.appendChild(el)}
 el.dataset.was=paused?'1':'0';paused=true;el.classList.add('on');dipRender()}
function dipRender(){const el=document.getElementById('dipScr');if(!el||!el.classList.contains('on'))return;
 const L={guerra:['⚔ Guerra','#ff8a7a'],tregua:['🕊 Trégua','#bfe3ff'],aliado:['🤝 Aliado','#bff0b0']};
 const rows=dipOn()?dipVivos().map(t=>{const e=dipEst(t),a=Math.round(DIP.rel[t]||0),fim=e==='tregua'?' ('+Math.ceil((DIP.tr[dipKey(ME,t)]-G.t)/60)+' min)':'';
  return'<div class="dipR"><div><b>'+CIVS[G.P[t].civ].n+'</b> <small>de '+GODS[G.P[t].major].n+'</small><br><span style="color:'+L[e][1]+'">'+L[e][0]+fim+'</span> · <small>Atitude '+a+' · Exército '+(forca(t)-1)+'</small></div><div class="dipA">'+
   '<button data-t="'+t+'" data-a="tributo">🪙 Tributo (200)</button>'+(e==='guerra'?'<button data-t="'+t+'" data-a="tregua">🕊 Trégua</button>':'')+(e!=='aliado'?'<button data-t="'+t+'" data-a="alianca">🤝 Aliança</button>':'')+(e!=='guerra'?'<button data-t="'+t+'" data-a="romper">⚔ Romper</button>':'')+'</div></div>'}).join(''):'<p>A diplomacia precisa de pelo menos 2 civilizações adversárias na partida (e não vale no online nem na campanha).</p>';
 const pr=DIP.prop&&dipOn()?'<div class="dipP">🕊 Os <b>'+CIVS[G.P[DIP.prop.t].civ].n+'</b> propõem trégua de 5 minutos. <button id="dipSim">Aceitar</button><button id="dipNao">Recusar</button></div>':'';
 el.innerHTML='<div class="box dipBox"><h1>🕊 Diplomacia</h1>'+pr+rows+'<p class="dipH">Atitude sobe com tributos e com o tempo em paz; cai quando você mata as tropas deles ou trai alguém.</p><div class="row" style="justify-content:center"><button class="go" id="dipX">Fechar</button></div></div>';
 el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>dipFazer(+b.dataset.t,b.dataset.a));
 const s=el.querySelector('#dipSim');if(s)s.onclick=()=>{const t=DIP.prop.t;DIP.prop=null;if(dipGuerra().length>1){DIP.tr[dipKey(ME,t)]=G.t+300;msg('🕊 Trégua aceita com os '+CIVS[G.P[t].civ].n+'.','g')}dipRender()};
 const n=el.querySelector('#dipNao');if(n)n.onclick=()=>{dipAtit(DIP.prop.t,-5);DIP.prop=null;dipRender()};
 el.querySelector('#dipX').onclick=()=>{el.classList.remove('on');paused=el.dataset.was==='1'}}
{const st=document.createElement('style');st.textContent='.dipBox{max-width:640px;max-height:90vh;overflow:auto}.dipBox h1{font-size:24px;margin:0 0 8px}.dipR{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px;border-bottom:1px solid #0002}'+
 '.dipA{display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-end}.dipA button,.dipP button{min-height:34px;padding:0 10px;border-radius:8px;border:1px solid #8a6a3a;background:#fff6;font-weight:700;cursor:pointer}.dipP{padding:8px;border-radius:8px;background:#f2c94c33;margin-bottom:8px}.dipH{font-size:12px;opacity:.75;text-align:center}';document.head.appendChild(st)}
// botão: barra de cima (PC) e item no menu ☰ (celular)
function dipBtn(){if(IS_PC){if(document.getElementById('bDip'))return;const s=document.getElementById('bSnd');if(!s)return;const b=s.cloneNode(false);b.id='bDip';b.textContent='🕊';b.title='Diplomacia';b.onclick=e=>{e.stopPropagation();openDip()};s.insertAdjacentElement('beforebegin',b)}
 else{const sh=document.getElementById('mSheet');if(!sh||sh.querySelector('[data-dip]'))return;const x=document.createElement('button');x.dataset.dip=1;x.textContent='🕊 Diplomacia';x.onclick=e=>{e.stopPropagation();sh.classList.remove('on');openDip()};sh.insertBefore(x,sh.children[2]||null)}}
{const rtD=renderTop;renderTop=function(){const r=rtD.apply(this,arguments);try{dipBtn()}catch(e){}return r}}
// se o último inimigo em guerra cair, as tréguas acabam (a partida não termina com inimigos vivos em trégua)
{const cD=checkEnd;checkEnd=function(){try{if(G&&!G.over&&G.side&&Object.keys(DIP.tr).length&&!dipGuerra().length&&dipVivos().some(t=>G.side[t]!==G.side[ME])){DIP.tr={};msg('⚔ Não restou ninguém em guerra: as tréguas acabaram!','b')}}catch(e){}return cD.apply(this,arguments)}}

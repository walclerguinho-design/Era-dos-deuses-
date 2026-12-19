// ================= Favor Divino: poderes pagos com Favor e Sacerdotes no Templo =================
// Poderes divinos (os que NÃO recarregam sozinhos) passam a ser ativados gastando Favor, com custo por impacto.
// Habilidades de adoração e skills míticas continuam com a recarga própria. O teto de Favor sobe para 200.
const FAVMAX=200;
addFavor=function(p,v){const m=v*pas(p,'favor',1);p.fav=Math.min(FAVMAX,p.fav+m);p.wor+=m;let lv=1;WOR.forEach((t,i)=>{if(p.wor>=t)lv=i+1});
 if(lv>p.wl){p.wl=lv;recalcPas(p);const a=GODS[p.major].abil[lv-1];if(p.id===ME){msg('🙏 Adoração nível '+lv+': '+GODS[p.major].n+' concede "'+a.n+'" ('+a.d+').','g');SFX.play('magic');renderPowers()}}};
// custo em Favor por impacto: leve 25–40 · médio 55–85 · pesado 100–140
const POWER_FAV={bounty:30,banquet:30,heal:35,prosper:40,rain:40,armor:60,bolt:65,curse:70,freeze:75,wind:75,summon:85,storm:110,meteor:120,quake:140};
const POWER_TIER=k=>{const c=POWER_FAV[k]||60;return c<50?'leve':c<100?'médio':'pesado'};
function powerCost(k){return POWER_FAV[k]||60}
castPower=function(p,idx,x,y){const pw=p.powers[idx];if(!pw||!POWERS[pw.k])return false;const c=powerCost(pw.k);
 if(G.t<(pw.lock||0))return false;
 if(p.fav+1e-6<c){if(p.id===ME){msg('Favor insuficiente para '+GODS[pw.god].pn+': faltam '+Math.ceil(c-p.fav)+' ✨.','b');SFX.play('bad');powerShake(idx)}return false}
 p.fav=Math.max(0,p.fav-c);pw.lock=G.t+1;pw.used=false;pw.casts=(pw.casts||0)+1;const g=GODS[pw.god];
 try{doEffect(p,pw.k,x,y,1,g.pn,g.sum)}catch(e){p.fav=Math.min(FAVMAX,p.fav+c);loopFault('poder divino',e);return false}
 if(p.id===ME){msg('✨ '+g.pn+' (−'+c+' de Favor).','g');renderPowers()}return true};
function powerShake(i){const b=document.querySelector('#pw [data-pw="'+i+'"]');if(!b)return;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}
const renderPowersFav=renderPowers;
renderPowers=function(){renderPowersFav();if(!G)return;const p=G.P[ME];
 document.querySelectorAll('#pw [data-pw]').forEach(b=>{const i=+b.dataset.pw,w=p.powers[i];if(!w)return;const c=powerCost(w.k);b.classList.remove('used');
  const sm=b.querySelector('small');if(sm)sm.textContent=GODS[w.god].pn;let em=b.querySelector('em.fc');if(!em){em=document.createElement('em');em.className='fc';b.appendChild(em)}em.textContent='✨'+c;
  b.classList.toggle('nofav',p.fav<c);b.setAttribute('aria-label',GODS[w.god].pn+' — custa '+c+' de Favor');
  b.onclick=()=>{if(p.fav<c){msg('Favor insuficiente para '+GODS[w.god].pn+': faltam '+Math.ceil(c-p.fav)+' ✨.','b');SFX.play('bad');powerShake(i);return}armedAbil=null;
   if(TARGETED.includes(w.k)){armedPower=armedPower===i?null:i;placing=null;renderPowers();if(armedPower!==null)msg('Clique no mapa para usar '+GODS[w.god].pn+' ('+c+' de Favor).','g')}else{castPower(p,i,0,0);renderPowers()}};
  tipOn(b,()=>'<b>'+GODS[w.god].pn+'</b><br>'+POWERS[w.k].d+'<br><b>Custo: ✨ '+c+' de Favor</b> (poder '+POWER_TIER(w.k)+')<br><i>Poder divino ativado com Favor; não recarrega sozinho.</i>'+(p.fav<c?'<br><span style="color:#ff9a8a">Faltam '+Math.ceil(c-p.fav)+' de Favor.</span>':''))});
 document.querySelectorAll('#pw [data-ab]').forEach(b=>{if(!b.querySelector('em.rc')){const e=document.createElement('em');e.className='rc';e.textContent='⟳';b.appendChild(e)}})};
function powersAfford(){if(!G)return;const p=G.P[ME];document.querySelectorAll('#pw [data-pw]').forEach(b=>{const w=p.powers[+b.dataset.pw];if(w)b.classList.toggle('nofav',p.fav<powerCost(w.k))})}
// IA: usa poderes quando tem Favor (guarda uma reserva para criaturas míticas)
usePowerAI=function(p,targets,defense,FOE){if(R()>.35||!targets.length)return;const off=['bolt','meteor','storm','quake','freeze','wind','curse','summon'],res=G.diff===0?40:25;
 const i=p.powers.findIndex(w=>off.includes(w.k)&&p.fav>=powerCost(w.k)+res&&G.t>=(w.lock||0));if(i<0)return;
 let best=targets[0],bs=0;targets.forEach(t=>{const n=targets.filter(o=>hyp(o.x-t.x,o.y-t.y)<3).length;if(n>bs){bs=n;best=t}});
 if(p.powers[i].k==='quake'){const b=G.blds.find(b=>b.team===FOE&&!defense);if(b){castPower(p,i,b.x,b.y);return}if(defense)return}
 if(bs>=2||p.powers[i].k==='bolt')castPower(p,i,best.x,best.y)};
function aiEcoPower(ai){const p=G.P[ai.team];if(!p||(ai.ecoT||0)>G.t)return;ai.ecoT=G.t+20;const eco=['bounty','banquet','prosper','rain'];
 const i=p.powers.findIndex(w=>eco.includes(w.k)&&p.fav>=powerCost(w.k)+(G.diff===2?45:70));if(i>=0)castPower(p,i,0,0)}
{const css=document.createElement('style');css.textContent=`
#pw [data-pw]{position:relative}#pw em.fc{position:absolute;right:2px;bottom:2px;font-style:normal;font-size:10px;font-weight:800;line-height:1;padding:2px 4px;border-radius:6px;background:rgba(20,14,40,.85);color:#ffe9a0;border:1px solid rgba(255,220,120,.5);pointer-events:none}
#pw [data-pw].nofav{filter:grayscale(.75) brightness(.75)}#pw [data-pw].nofav em.fc{color:#ff9a8a;border-color:rgba(255,120,100,.6)}
#pw [data-ab]{position:relative}#pw em.rc{position:absolute;left:3px;top:2px;font-style:normal;font-size:9px;opacity:.7;pointer-events:none}
#pw .shake{animation:pwShake .35s}@keyframes pwShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.prhud{margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(40,30,70,.55);border:1px solid rgba(255,220,140,.3);font-size:12px;line-height:1.4}
.prhud b{color:#ffe08a}.prhud .row{display:flex;gap:6px;flex-wrap:wrap;margin-top:5px}.prhud button{font:inherit;font-size:12px;padding:4px 8px;border-radius:7px;border:1px solid rgba(255,220,140,.45);background:rgba(20,14,8,.7);color:#f4e6c4;cursor:pointer;min-height:30px}
.prhud button:disabled{opacity:.45;cursor:default}`;document.head.appendChild(css)}
// o diagnóstico de estado não pode cortar o Favor em 100 agora que o teto é 200
const stateGuardFav=stateGuard;stateGuard=function(){const keep=G?G.P.map(p=>p&&p.fav):[];stateGuardFav();if(G)G.P.forEach((p,i)=>{if(p&&isFinite(keep[i])&&keep[i]>p.fav&&keep[i]<=FAVMAX)p.fav=keep[i]})};

// ---------- Sacerdotes ----------
const PRIEST_MAX=5,PRIEST_RATE=.05; // por sacerdote: 0,05 Favor/s (3 por minuto) antes dos bônus de Favor do jogador
UT.priest={cls:'priest',n:'Sacerdote',hp:70,atk:0,rng:0,rate:2,spd:1.2,arm:0,cost:{f:50,g:50},time:18,pop:1,sight:6,r:.3,ic:'🙏',mil:false};
if(typeof NONMIL!=='undefined'){NONMIL.priest=1;markMil()}
const PRIEST_N={greg:'Sacerdote de Delfos',egito:'Sacerdote de Amon',nord:'Godi',azt:'Tlamacazqui',jap:'Kannushi',hin:'Purohita'};
for(const c in CIVS){CIVS[c].un=CIVS[c].un||{};CIVS[c].un.priest=PRIEST_N[c]||'Sacerdote'}
if(!BT.temple.trains)BT.temple.trains=[];if(!BT.temple.trains.includes('priest'))BT.temple.trains.push('priest');
BT.temple.d=(BT.temple.d||'')+(/Sacerdote/.test(BT.temple.d||'')?'':' Treina Sacerdotes (até '+PRIEST_MAX+' orando por Templo, geram Favor).');
BEH_T.priest='Ora junto ao Templo e gera Favor';
function templeSlots(b){const L=G.units.filter(u=>u.type==='priest'&&!u.dead&&u.pray&&u.pray.b===b);return L}
function freeSlot(b){const used=new Set(templeSlots(b).map(u=>u.pray.s));for(let s=0;s<PRIEST_MAX;s++)if(!used.has(s))return s;return-1}
function templeRing(b){if(b.ring&&b.ringT>G.t)return b.ring;const L=[];for(let y=b.ty-1;y<=b.ty+b.s;y++)for(let x=b.tx-1;x<=b.tx+b.s;x++){if(x>=b.tx&&x<b.tx+b.s&&y>=b.ty&&y<b.ty+b.s)continue;if(!inMap(x,y)||G.map.block[y*N+x]||G.bldAt[y*N+x])continue;L.push({x:x+.5,y:y+.5,k:(x+y)-(b.tx+b.ty)})}
 L.sort((a,c)=>c.k-a.k);b.ring=L;b.ringT=G.t+5;return L}
function slotPos(b,s){const L=templeRing(b);if(L.length){const q=L[Math.min(L.length-1,Math.round(s*(L.length-1)/(PRIEST_MAX-1)))];return q}const a=s*1.2;return{x:b.x+Math.cos(a)*(b.s/2+1),y:b.y+Math.sin(a)*(b.s/2+1)}}
function assignPriest(u,b){if(!b||b.dead||b.type!=='temple'||b.team!==u.team)return false;if(u.pray&&u.pray.b===b)return true;const s=freeSlot(b);if(s<0)return false;u.pray={b,s};u.autoPray=false;u.working=false;const q=slotPos(b,s);orderMove(u,q.x,q.y,.1);u.st='move';return true}
function releasePriest(u){if(!u||!u.pray)return;const b=u.pray.b;u.pray=null;u.autoPray=false;u.working=false;const a=R()*6.28;orderMove(u,b.x+Math.cos(a)*(b.s/2+2.6),b.y+Math.sin(a)*(b.s/2+2.6),.4);u.st='move'}
function nearTempleFree(u,maxD){let best=null,bd=maxD||1e9;for(const b of G.blds){if(b.team!==u.team||b.type!=='temple'||!b.done||b.dead||freeSlot(b)<0)continue;const d=hyp(b.x-u.x,b.y-u.y);if(d<bd){bd=d;best=b}}return best}
function priestTick(dt){for(const u of G.units){if(u.type!=='priest'||u.dead||u.hidden)continue;const p=G.P[u.team];if(!p)continue;if(u.st==='attack'){u.st='idle';u.tgt=null;u.goal=null;u.path=null}
  if(u.pray&&(u.pray.b.dead||!G.blds.includes(u.pray.b)||u.pray.b.team!==u.team)){u.pray=null;u.working=false;u.autoPray=true}
  if(!u.pray){u.working=false;if(u.autoPray&&!(u.prT>G.t)){u.prT=G.t+1.5;const b=nearTempleFree(u,40);if(b)assignPriest(u,b)}continue}
  const b=u.pray.b;if(!b.done){u.working=false;continue}const q=slotPos(b,u.pray.s),d=hyp(q.x-u.x,q.y-u.y);
  if(d>.75){u.working=false;const mv=hyp(u.x-(u.lpx||0),u.y-(u.lpy||0));if(!(u.prT>G.t)&&(!u.goal||mv<.05)){u.prT=G.t+1.2;orderMove(u,q.x,q.y,.1);u.st='move'}if(!(u.lpT>G.t)){u.lpT=G.t+1.2;u.lpx=u.x;u.lpy=u.y}continue}
  u.working=true;u.path=null;u.goal=null;u.st='idle';u.dir=(b.x-b.y)>(u.x-u.y)?1:-1;addFavor(p,PRIEST_RATE*dt);
  if(R()<dt*.5&&G.parts.length<PERF.partsMax-20)G.parts.push({x:u.x,y:u.y,z:30,vx:0,vy:0,vz:14,life:1.1,col:'#ffe9a0',sz:2.2})}}
// ordens do jogador: botão direito num Templo seu manda orar; qualquer outra ordem tira o sacerdote do Templo
const cmdUnitsPr=cmdUnits;
cmdUnits=function(list,x,y,...rest){if(!G||!list)return cmdUnitsPr(list,x,y,...rest);const pr=list.filter(u=>u.type==='priest'),others=list.filter(u=>u.type!=='priest');
 if(pr.length){const b=inMap(x|0,y|0)?G.bldAt[(y|0)*N+(x|0)]:null;
  if(b&&b.type==='temple'&&b.team===pr[0].team){let ok=0,full=0;for(const u of pr){if(assignPriest(u,b))ok++;else full++}if(pr[0].team===ME){if(ok)msg('🙏 '+ok+' sacerdote(s) vão orar no Templo.','g');if(full)msg('Templo cheio: até '+PRIEST_MAX+' sacerdotes por Templo.','b')}
   return others.length?cmdUnitsPr(others,x,y,...rest):undefined}
  for(const u of pr){u.pray=null;u.autoPray=false;u.working=false}}
 return cmdUnitsPr(list,x,y,...rest)};
const spawnUnitPr=spawnUnit;spawnUnit=function(type,team,x,y,opt){const u=spawnUnitPr(type,team,x,y,opt);if(u&&type==='priest')u.autoPray=true;return u};
// painel do Templo: quantos oram, taxa de Favor e botões para liberar/chamar
function templeHud(b){const L=templeSlots(b),praying=L.filter(u=>u.working).length,p=G.P[b.team],rate=praying*PRIEST_RATE*pas(p,'favor',1)*60;
 return'🙏 <b>Sacerdotes orando: '+praying+'/'+PRIEST_MAX+'</b>'+(L.length>praying?' ('+(L.length-praying)+' a caminho)':'')+'<br>Favor dos sacerdotes: <b>+'+rate.toFixed(1)+'/min</b> · Favor atual: <b>'+Math.floor(p.fav)+'/'+FAVMAX+'</b>'}
const renderPanelPr=renderPanel;renderPanel=function(){renderPanelPr();try{if(sel.length===1&&sel[0].s&&sel[0].type==='temple'&&sel[0].team===ME&&sel[0].done){const b=sel[0],info=document.getElementById('info');if(!info)return;
  const d=document.createElement('div');d.className='prhud';d.id='prHud';d.innerHTML='<div id="prTxt">'+templeHud(b)+'</div><div class="row"><button id="prRel">Liberar 1 sacerdote</button><button id="prCall">Chamar sacerdotes livres</button></div>';info.appendChild(d);
  d.querySelector('#prRel').onclick=()=>{const L=templeSlots(b);if(!L.length){msg('Nenhum sacerdote neste Templo.');return}releasePriest(L[L.length-1]);SFX.play('click');prHudTick()};
  d.querySelector('#prCall').onclick=()=>{const free=G.units.filter(u=>u.type==='priest'&&u.team===ME&&!u.dead&&!u.pray).sort((a,c)=>hyp(a.x-b.x,a.y-b.y)-hyp(c.x-b.x,c.y-b.y));let n=0;for(const u of free)if(assignPriest(u,b))n++;msg(n?'🙏 '+n+' sacerdote(s) chamados ao Templo.':'Nenhum sacerdote livre (ou Templo cheio).',n?'g':'');SFX.play('click');prHudTick()};prHudTick()}}catch(e){}};
function prHudTick(){const t=document.getElementById('prTxt');if(!t||!G)return;const b=sel[0];if(!b||b.type!=='temple')return;t.innerHTML=templeHud(b);const L=templeSlots(b);const r=document.getElementById('prRel');if(r)r.disabled=!L.length;const c=document.getElementById('prCall');if(c)c.disabled=freeSlot(b)<0||!G.units.some(u=>u.type==='priest'&&u.team===ME&&!u.dead&&!u.pray)}
const renderTopPr=renderTop;renderTop=function(){renderTopPr();try{powersAfford();prHudTick()}catch(e){}};
// estado no painel da unidade
const stateTxtPr=stateTxt;stateTxt=function(u){if(u&&u.type==='priest')return u.pray?(u.working?'Orando no Templo · +'+(PRIEST_RATE*60*pas(G.P[u.team],'favor',1)).toFixed(1)+' Favor/min':'Indo orar no Templo'):'Livre · clique com o botão direito num Templo para orar';return stateTxtPr(u)};
// IA: treina sacerdotes conforme a dificuldade e mantém os templos ocupados
function aiPriests(ai){const p=G.P[ai.team];if(!p||(ai.prT||0)>G.t)return;ai.prT=G.t+6;const temples=G.blds.filter(b=>b.team===ai.team&&b.type==='temple'&&b.done);if(!temples.length)return;
 const have=G.units.filter(u=>u.team===ai.team&&u.type==='priest'&&!u.dead).length,want=Math.min(temples.length*PRIEST_MAX,[1,2,4][G.diff]+(p.age>=3?[0,1,2][G.diff]:0));if(have>=want||p.pop>=p.cap-1)return;
 const t=temples.find(b=>!b.q.length);if(!t)return;const c=costOf(p,'priest');if(!canPay(p,c)||p.f<c.f+150||p.g<c.g+120)return;pay(p,c);t.q.push({k:'priest',cost:c})}
const aiTickFav=aiTick;aiTick=function(ai,dt){aiTickFav(ai,dt);try{if(G&&!G.over){aiPriests(ai);aiEcoPower(ai)}}catch(e){loopFault('IA (favor)',e)}};
const updatePr=update;update=function(dt){updatePr(dt);if(G&&!G.over)try{priestTick(dt)}catch(e){loopFault('sacerdotes',e)}};

// ---------- arte dos sacerdotes (uma por civilização), em pé com cajado ou orando de braços erguidos ----------
function priestArms(robe,skin,staff){return(x,y0,at,sk,F)=>{const pr=F.v==='p';const S=skin;
 const arm=(sh,el,hd,k)=>{limb(x,sh,el,4.6,4,lg(x,sh[0]-5,0,sh[0]+5,0,[shade(robe[2],k),shade(robe[1],k),shade(robe[0],k)]),1);limb(x,el,hd,4,3.4,lg(x,el[0]-4,0,el[0]+4,0,[shade(robe[2],k),shade(robe[1],k),shade(robe[0],k)]),1);ell(x,hd[0],hd[1],3.4,3.2);fst(x,shade(S[0],k),.9)};
 if(pr){const bob=Math.sin((F.ph||0)+G0t())*1.2;arm([-11,-58+y0],[-18,-70+y0],[-12,-84+y0+bob],.78);arm([11,-58+y0],[18,-70+y0],[12,-84+y0-bob],1);
  const g=x.createRadialGradient(0,-86+y0,1,0,-86+y0,16);g.addColorStop(0,'rgba(255,240,170,.75)');g.addColorStop(1,'rgba(255,240,170,0)');x.fillStyle=g;x.beginPath();x.arc(0,-86+y0,16,0,7);x.fill()}
 else{arm([-11,-58+y0],[-16,-47+y0],[-15,-37+y0],.78);x.save();x.translate(19,-40+y0);staff(x);x.restore();arm([11,-58+y0],[18,-49+y0],[19,-40+y0],1)}}}
function G0t(){return G?G.t*2:0}
function robeParts(robe,trim){return{apron:(x,y0)=>{pth(x,[[-12,-40+y0],[12,-40+y0],[15,-6],[8,-4],[0,-5],[-8,-4],[-15,-6]]);fst(x,lg(x,-14,0,14,0,[robe[2],robe[0],robe[1]]),1.1);x.strokeStyle=trim;x.lineWidth=1.6;x.beginPath();x.moveTo(-15,-7);x.lineTo(-8,-5);x.lineTo(0,-6);x.lineTo(8,-5);x.lineTo(15,-7);x.stroke();x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=.7;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*3,-38+y0);x.lineTo(i*4.4,-7);x.stroke()}},
 chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[11,-38+y0],[-11,-38+y0]]);fst(x,lg(x,-12,-62+y0,12,-38+y0,[robe[0],robe[1],robe[2]]),1.1);x.strokeStyle=trim;x.lineWidth=2;x.beginPath();x.moveTo(-5,-62+y0);x.lineTo(-2,-38+y0);x.moveTo(5,-62+y0);x.lineTo(2,-38+y0);x.stroke()}}}
const stf=(top)=>x=>{limb(x,[0,-30],[0,40],1.3,1.3,lg(x,-2,0,2,0,['#5a3a18','#b08048','#5a3a18']),.6);x.save();x.translate(0,-32);top(x);x.restore()};
const PRIEST_ART={
 greg:{skin:['#f0c8a0','#c8906a','#7a4a2a'],robe:['#fbf8f0','#e2dccc','#a8a090'],trim:'#2a5ab8',foot:'#8a6a3a',
  head:x=>{gFace(x,{skin:['#f0c8a0','#c8906a','#7a4a2a'],hair:'#e8e4dc'});for(let i=0;i<7;i++){const a=Math.PI*(1.05+i*.13);ell(x,Math.cos(a)*7.5,-4+Math.sin(a)*5,1.8,1,a);fst(x,'#5a9a3a',.4)}},
  staff:stf(x=>{ell(x,0,0,3.4,3.4);fst(x,lg(x,-3,-3,3,3,['#fff0b0','#e0b33a','#8a5a10']),.7)})},
 egito:{skin:ESK,robe:['#fbf6e8','#e0d4b8','#a8987a'],trim:EGO,foot:'#8a6a3a',
  head:x=>{eFace(x,{wig:false});pth(x,[[-7.4,2],[-8,-4],[-4.4,-8.8],[2,-9.4],[6,-6.4],[6.2,-4],[2,-5.2],[-2,-4.6],[-3,2]]);fst(x,lg(x,-7,-9,6,2,[ESK[0],ESK[1]]),.9)},
  chestX:(x,y0)=>{pth(x,[[-12,-60+y0],[4,-62+y0],[10,-44+y0],[-8,-42+y0]]);fst(x,lg(x,-12,-60+y0,10,-42+y0,['#e8b860','#c08a3a']),.8);x.fillStyle='#4a2a10';for(let i=0;i<9;i++){x.beginPath();x.arc(-9+h2(i,1,5)*16,-58+h2(i,2,5)*14+y0,1.1,0,7);x.fill()}usekh(x,0,-62+y0,5,[EGO,ETQ,EGO])},
  staff:stf(x=>{x.strokeStyle=OL;x.lineWidth=3.4;x.beginPath();x.ellipse(0,-4,3,4,0,0,7);x.moveTo(-5,1);x.lineTo(5,1);x.stroke();x.strokeStyle=EGO;x.lineWidth=1.8;x.beginPath();x.ellipse(0,-4,3,4,0,0,7);x.moveTo(-5,1);x.lineTo(5,1);x.stroke()})},
 nord:{skin:NSK,robe:['#6a7a8a','#4a5664','#2a323c'],trim:'#c9a24a',foot:'#3a2410',
  head:x=>{nHead(x,{hair:'#d8d4c8',hood:['#4a5664','#2a323c']})},
  staff:stf(x=>{x.strokeStyle='#c9a24a';x.lineWidth=1.4;x.beginPath();x.moveTo(0,4);x.lineTo(0,-6);x.moveTo(-4,-2);x.lineTo(0,-6);x.lineTo(4,-2);x.moveTo(-4,2);x.lineTo(0,-2);x.lineTo(4,2);x.stroke()})},
 azt:{skin:ASK,robe:['#2a2a30','#16161a','#060608'],trim:'#2f9e6a',foot:'#5a3a1a',
  head:x=>{aFace(x,{});for(let i=0;i<5;i++){pth(x,[[-6+i*3,-8],[-8+i*3.4,-20-(i%2)*3],[-4+i*3,-9]]);fst(x,i%2?'#2f9e6a':'#e0b33a',.5)}},
  staff:stf(x=>{pth(x,[[0,-8],[3,-2],[0,4],[-3,-2]]);fst(x,lg(x,-3,-8,3,4,['#4a4a52','#16161a']),.7)})},
 jap:{skin:JSK,robe:['#fbfbf6','#e4e4dc','#aeaea4'],trim:'#b0242a',foot:'#2a2a2a',
  head:x=>{jFace(x,{});pth(x,[[-6,-6],[-4,-16],[4,-17],[6,-7]]);fst(x,lg(x,-6,-17,6,-6,['#2a2a30','#0a0a0e']),.8)},
  apronX:(x,y0)=>{pth(x,[[-12,-40+y0],[12,-40+y0],[13,-8],[-13,-8]]);fst(x,lg(x,-12,0,12,0,['#c8424a','#9a1c24','#5a0a10']),1);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=.7;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*4,-38+y0);x.lineTo(i*4.4,-9);x.stroke()}},
  staff:stf(x=>{for(let i=0;i<4;i++){pth(x,[[0,i*3-6],[5,i*3-4],[3,i*3-1],[7,i*3+1],[0,i*3]]);fst(x,'#fbfbf6',.4)}})},
 hin:{skin:HSK,robe:['#f8b048','#e08a1a','#9a5a08'],trim:'#c0242a',foot:'#6a4a2a',
  head:x=>{hFace(x,{});x.fillStyle='#c0242a';x.fillRect(2,-6,1.2,3.4);ell(x,-1,-9.4,3,2.2);fst(x,'#1a1410',.6)},
  staff:stf(x=>{x.strokeStyle='#e0b33a';x.lineWidth=1.4;for(let i=0;i<3;i++){x.beginPath();x.moveTo(0,0);x.lineTo(-4+i*4,-8);x.stroke()}ell(x,0,0,2.4,2.4);fst(x,'#e0b33a',.5)})}};
for(const civ in PRIEST_ART){const A=PRIEST_ART[civ],R0=robeParts(A.robe,A.trim);
 PRO_DEF['priest_'+civ]={W:110,H:124,k:.4,vari:u=>u.working?'p':''};
 PRO_DRAW['priest_'+civ]=(x,F,tc)=>egHum(x,F,tc,{skin:A.skin,kilt:[A.robe[0],A.robe[2]],thigh:[A.robe[0],A.robe[1],A.robe[2]],shin:[A.robe[1],A.robe[2]],foot:A.foot,belt:[A.trim,shade(A.trim,.6)],
  apron:A.apronX||R0.apron,chest:(x,y0)=>{R0.chest(x,y0);if(A.chestX)A.chestX(x,y0)},head:(x)=>A.head(x),arms:priestArms(A.robe,A.skin,A.staff)})}
// lista do visualizador de arte
const artKeysPr=artKeys;artKeys=function(){const out=artKeysPr();for(const c in CIVS){const k=typeof KALIAS==='function'?KALIAS('u_priest_'+c):'u_priest_'+c;out.push({k,g:'Unidades · '+CIVS[c].n,n:CIVS[c].un.priest+' ★',mk:()=>proPreview('priest_'+c)})}return out};
if(typeof AUD_MEAS!=='undefined'&&typeof AUD_MEAS.favor==='function'){const fm=AUD_MEAS.favor;AUD_MEAS.favor=p=>fm(p)}
// ---------- Japoneses: chaves do visualizador no padrão pedido (Samurai = u_sam_jap, Barco de Pesca = u_fish_jap) ----------
CIVS.jap.un.vil='Aldeão';
const KALIAS2=k=>{const a=KALIAS(k);return typeof a!=='string'?a:a.replace(/^u_hero_jap$/,'u_sam_jap').replace(/^u_fboat_jap$/,'u_fish_jap')};
{const smGet2=SM.get;SM.get=function(k){const a=smGet2(k);if(a||!k)return a;const b=KALIAS2(k);return b!==KALIAS(k)?smGetCore(b):null}}
{const ak=artKeys;artKeys=function(){return ak().map(e=>{const k=KALIAS2(e.k);return k===e.k?e:Object.assign({},e,{k})})}}
// ---------- Japoneses: lanternas de pedra (tōrō) à frente das construções principais ----------
function toro(x,px,py,k){k=k||1;x.save();x.translate(px,py);x.scale(k,k);softShadow(x,3,0,8,2.6,.3);
 pth(x,[[-5,0],[5,0],[4,-3],[-4,-3]]);fst(x,lg(x,-5,0,5,0,['#9a9a94','#c8c8c0','#7a7a74']),.7);
 pth(x,[[-1.6,-3],[1.6,-3],[1.4,-12],[-1.4,-12]]);fst(x,lg(x,-2,0,2,0,['#8a8a84','#b8b8b0','#6a6a64']),.6);
 pth(x,[[-4.4,-12],[4.4,-12],[3.6,-14],[-3.6,-14]]);fst(x,'#a8a8a0',.6);
 pth(x,[[-3.4,-14],[3.4,-14],[3.4,-20],[-3.4,-20]]);fst(x,lg(x,-3,0,3,0,['#9a9a94','#c0c0b8','#76766e']),.6);
 x.fillStyle='rgba(255,200,110,.95)';x.fillRect(-1.6,-19,3.2,4);const g=x.createRadialGradient(0,-17,0,0,-17,9);g.addColorStop(0,'rgba(255,210,120,.45)');g.addColorStop(1,'rgba(255,210,120,0)');x.fillStyle=g;x.beginPath();x.arc(0,-17,9,0,7);x.fill();
 pth(x,[[-6.6,-20],[6.6,-20],[4,-23.4],[-4,-23.4]]);fst(x,lg(x,0,-24,0,-20,['#b8b8b0','#7a7a74']),.7);ell(x,0,-24.4,1.6,1.4);fst(x,'#a8a8a0',.5);x.restore()}
const JLANT={tc:1,barracks:1,armory:1,fortress:1,stable:1,siegews:1,market:1,hospital:1,store:1,temple:1,wonder:1};
const bldSprJ=bldSpr;
bldSpr=function(type,civ,team){const sp=bldSprJ(type,civ,team);if(civ!=='jap'||!JLANT[type]||!BT[type]||BT[type].wall||sp.ext)return sp;const key='blant'+type+'jap'+team;SPRA[key]='b_'+type+'_jap';
 return sprite(key,sp.w,sp.h,(x,w,h)=>{x.drawImage(sp.c,0,0,w,h);const s=BT[type].s,cx=w/2,cy=h-10-s*TH/2,k=s>=4?1.15:s>=3?1:.85;
  toro(x,cx-s*TW*.26,cy+s*TH*.27,k);toro(x,cx+s*TW*.26,cy+s*TH*.27,k)})};
for(const k in SPR)if(/^b[a-z]+jap\d$/.test(k))delete SPR[k];


// ================= Sem flash preto e sem pico quando um exército grande aparece =================
// Causas encontradas:
//  • O ajuste automático de qualidade (e o observador de tamanho da página) reatribuía cv.width/height logo DEPOIS do
//    desenho do quadro — isso apaga o canvas e a tela ia para o navegador vazia (o "piscar preto").
//  • Tropas inimigas novas criavam dezenas de quadros de animação em alta resolução no mesmo instante (cor de time nova).
// Correções: o canvas só é redimensionado quando o tamanho muda de verdade e é redesenhado na mesma hora; a qualidade
// muda com histerese; se faltar orçamento para criar o quadro de uma tropa nova,
// usa-se um quadro pronto da mesma unidade (criação gradual, sem pré-aquecimento em massa); erros num objeto não interrompem o resto do quadro.
let INRENDER=false,RERENDQ=false,RENDERR=false;
function reRenderSoon(){if(RERENDQ)return;RERENDQ=true;queueMicrotask(()=>{RERENDQ=false;if(G&&!INRENDER)try{render()}catch(e){loopFault('desenho',e)}})}
function guardCanvasSize(c,after){const P=HTMLCanvasElement.prototype,dw=Object.getOwnPropertyDescriptor(P,'width'),dh=Object.getOwnPropertyDescriptor(P,'height');
 Object.defineProperty(c,'width',{configurable:true,get(){return dw.get.call(this)},set(v){v=Math.max(0,Math.floor(+v||0));if(dw.get.call(this)!==v){dw.set.call(this,v);after()}}});
 Object.defineProperty(c,'height',{configurable:true,get(){return dh.get.call(this)},set(v){v=Math.max(0,Math.floor(+v||0));if(dh.get.call(this)!==v){dh.set.call(this,v);after()}}})}
guardCanvasSize(cv,reRenderSoon);
guardCanvasSize(mm,()=>{if(typeof MMEXT!=='undefined')MMEXT=-9;queueMicrotask(()=>{try{if(G)renderMini()}catch(e){}})});
// desenho protegido: marca o quadro em andamento; se um quadro anterior falhou, zera o estado do contexto antes do próximo
const renderSafe=render;
render=function(){if(RENDERR){RENDERR=false;try{if(X.reset){X.reset();if(X.imageSmoothingEnabled===false)X.imageSmoothingEnabled=true}else{for(let i=0;i<24;i++)X.restore();X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';X.filter='none'}}catch(e){}}
 INRENDER=true;const n0=LOOPERR.n;try{renderSafe()}finally{INRENDER=false;if(LOOPERR.n!==n0)RENDERR=true}};
// cada objeto desenhado é isolado: um erro numa unidade/construção não apaga o restante da cena
for(const nm of['drawUnitFull','drawBld','drawRes','drawDeco','drawFx','drawProj2','drawWaterFx','drawResGrounds','atmoDraw','ambDraw','drawMapEdge','drawFogLow']){try{const f=eval(nm);if(typeof f!=='function')continue;
 const g=function(){try{return f.apply(this,arguments)}catch(e){RENDERR=true;try{X.setTransform(1,0,0,1,0,0);X.globalAlpha=1}catch(_){}loopFault('desenho:'+nm,e)}};eval(nm+'=g')}catch(e){}}

// ---------- qualidade automática com histerese (sem ficar trocando de resolução no meio da batalha) ----------
const PQ={bad:0,good:0,lastT:0,win:[]};
perfWatch=function(){const n=performance.now(),d=n-PWT;PWT=n;if(!G||paused||d>250)return;PQ.win.push(Math.min(d,90));if(PQ.win.length<90)return;
 const s=PQ.win.slice().sort((a,b)=>a-b),med=s[s.length>>1],avg=s.reduce((a,b)=>a+b,0)/s.length;PQ.win.length=0;const mob=window.PLATFORM==='MOBILE';
 const qMin=mob?.85:1,qMax=mob?1.25:1.6,slow=mob?20:28;
 if(med>slow&&avg>slow){PQ.bad++;PQ.good=0}else if(avg<15){PQ.good++;PQ.bad=0}else{PQ.bad=0;PQ.good=0}
 if(n-PQ.lastT<5000)return;
 if(PQ.bad>=2&&QUAL>qMin){QUAL=Math.max(qMin,QUAL-.15);PQ.bad=0;PQ.lastT=n;resize()}
 else if(PQ.good>=3&&QUAL<qMax){QUAL=Math.min(qMax,QUAL+.05);PQ.good=0;PQ.lastT=n;resize()}};

// ---------- quadros das tropas: substituto imediato da mesma unidade e pré-aquecimento de todos os jogadores ----------
const PRO_ANY={};const proFramePF2=proFrame;
proFrame=function(type,f,tc,v){v=v||'';const key=type+f+tc+v;const hit=PRO[key];if(hit)return hit;
 if(PF.left<=0&&!PRO[type+'i'+tc+v]&&!PF.any[type+tc]&&PRO_ANY[type]){if(!PF.qset.has(key)){PF.qset.add(key);PF.queue.push([type,f,tc,v])}return PRO_ANY[type]}
 const r=proFramePF2(type,f,tc,v);if(r&&!PRO_ANY[type])PRO_ANY[type]=r;return r};
// (sem pré-aquecimento em massa: criar centenas de quadros de uma vez esgota a memória de vídeo e trava o navegador;
//  os quadros que faltam entram na fila de criação gradual do jogo e, enquanto isso, a unidade usa um quadro pronto)
// ---------- picos de efeitos: teto de projéteis/partículas quando muitas unidades disparam juntas ----------
const projTickCap=projTick;projTick=function(dt){if(G.proj.length>PERF.projMax)G.proj.splice(0,G.proj.length-PERF.projMax);if(G.parts.length>PERF.partsMax*1.3)G.parts.splice(0,G.parts.length-PERF.partsMax);return projTickCap(dt)};

// ---------- Hindus: nomes e chaves do visualizador no padrão pedido ----------
Object.assign(CIVS.hin.un,{vil:'Aldeão',scout:'Batedor',inf:'Guerreiro Rajput',arc:'Arqueiro de Bambu',hero:'Maharaja',elefante:'Elefante de Guerra',siege:'Aríete',fboat:'Barco de Pesca'});
if(UT.elefante&&!UT.elefante.mil){UT.elefante.mil=true}
const KALIAS3=k=>{const a=KALIAS2(k);return typeof a!=='string'?a:a.replace(/^u_elefante_hin$/,'u_ele_hin').replace(/^u_fboat_hin$/,'u_fish_hin')};
{const smGet3=SM.get;SM.get=function(k){const a=smGet3(k);if(a||!k)return a;const b=KALIAS3(k);return b!==KALIAS2(k)?smGetCore(b):null}}
{const ak=artKeys;artKeys=function(){return ak().map(e=>{const k=KALIAS3(e.k);return k===e.k?e:Object.assign({},e,{k})})}}


// ================= Poderes divinos: 1º uso grátis, depois Favor =================
// Cada poder divino (inclusive os ganhos ao avançar de era) tem um uso gratuito. Depois dele, cada novo uso custa Favor.
// Habilidades de adoração e skills míticas continuam com recarga própria, como antes.
function powerFree(pw){return pw&&!pw.freeUsed}
function powerCostNow(pw){return powerFree(pw)?0:powerCost(pw.k)}
castPower=function(p,idx,x,y){const pw=p.powers[idx];if(!pw||!POWERS[pw.k])return false;const free=powerFree(pw),c=free?0:powerCost(pw.k);
 if(G.t<(pw.lock||0))return false;
 if(p.fav+1e-6<c){if(p.id===ME){msg('Favor insuficiente para '+GODS[pw.god].pn+': faltam '+Math.ceil(c-p.fav)+' ✨.','b');SFX.play('bad');powerShake(idx)}return false}
 if(free)pw.freeUsed=true;else p.fav=Math.max(0,p.fav-c);pw.lock=G.t+1;pw.used=false;pw.casts=(pw.casts||0)+1;const g=GODS[pw.god];
 try{doEffect(p,pw.k,x,y,1,g.pn,g.sum)}catch(e){if(free)pw.freeUsed=false;else p.fav=Math.min(FAVMAX,p.fav+c);loopFault('poder divino',e);return false}
 if(p.id===ME){msg('✨ '+g.pn+(free?' (uso grátis; próximos usos: '+powerCost(pw.k)+' de Favor).':' (−'+c+' de Favor).'),'g');renderPowers()}return true};
const renderPowersFree=renderPowers;
renderPowers=function(){renderPowersFree();if(!G)return;const p=G.P[ME];
 document.querySelectorAll('#pw [data-pw]').forEach(b=>{const i=+b.dataset.pw,w=p.powers[i];if(!w)return;const free=powerFree(w),c=powerCostNow(w);const em=b.querySelector('em.fc');if(em){em.textContent=free?'GRÁTIS':'✨'+powerCost(w.k);em.classList.toggle('free',free)}
  b.classList.toggle('nofav',p.fav<c);b.setAttribute('aria-label',GODS[w.god].pn+(free?' — uso grátis':' — custa '+c+' de Favor'));
  b.onclick=()=>{if(p.fav<c){msg('Favor insuficiente para '+GODS[w.god].pn+': faltam '+Math.ceil(c-p.fav)+' ✨.','b');SFX.play('bad');powerShake(i);return}armedAbil=null;
   if(TARGETED.includes(w.k)){armedPower=armedPower===i?null:i;placing=null;renderPowers();if(armedPower!==null)msg('Clique no mapa para usar '+GODS[w.god].pn+(free?' (grátis).':' ('+c+' de Favor).'),'g')}else{castPower(p,i,0,0);renderPowers()}};
  tipOn(b,()=>'<b>'+GODS[w.god].pn+'</b><br>'+POWERS[w.k].d+'<br>'+(free?'<b style="color:#9cf0a8">1º uso grátis</b> · depois: ✨ '+powerCost(w.k)+' de Favor':'<b>Custo: ✨ '+powerCost(w.k)+' de Favor</b>')+' (poder '+POWER_TIER(w.k)+')<br><i>Poder divino: não recarrega sozinho.</i>'+(p.fav<c?'<br><span style="color:#ff9a8a">Faltam '+Math.ceil(c-p.fav)+' de Favor.</span>':''))})};
powersAfford=function(){if(!G)return;const p=G.P[ME];document.querySelectorAll('#pw [data-pw]').forEach(b=>{const w=p.powers[+b.dataset.pw];if(w)b.classList.toggle('nofav',p.fav<powerCostNow(w))})};
// IA: gasta primeiro o uso grátis; depois só com Favor de sobra
usePowerAI=function(p,targets,defense,FOE){if(R()>.35||!targets.length)return;const off=['bolt','meteor','storm','quake','freeze','wind','curse','summon'],res=G.diff===0?40:25;
 const i=p.powers.findIndex(w=>off.includes(w.k)&&G.t>=(w.lock||0)&&(powerFree(w)||p.fav>=powerCost(w.k)+res));if(i<0)return;
 let best=targets[0],bs=0;targets.forEach(t=>{const n=targets.filter(o=>hyp(o.x-t.x,o.y-t.y)<3).length;if(n>bs){bs=n;best=t}});
 if(p.powers[i].k==='quake'){const b=G.blds.find(b=>b.team===FOE&&!defense);if(b){castPower(p,i,b.x,b.y);return}if(defense)return}
 if(bs>=2||p.powers[i].k==='bolt')castPower(p,i,best.x,best.y)};
aiEcoPower=function(ai){const p=G.P[ai.team];if(!p||(ai.ecoT||0)>G.t)return;ai.ecoT=G.t+20;const eco=['bounty','banquet','prosper','rain'];
 const i=p.powers.findIndex(w=>eco.includes(w.k)&&(powerFree(w)?G.t>240:p.fav>=powerCost(w.k)+(G.diff===2?45:70)));if(i>=0)castPower(p,i,0,0)};
{const css=document.createElement('style');css.textContent='#pw em.fc.free{color:#0e2a12;background:#9cf0a8;border-color:#5ac870}';document.head.appendChild(css)}


// ================= IA justa: mesmas regras do jogador em todas as dificuldades =================
// Antes, a IA tinha multiplicadores escondidos: coleta (Fácil −15%, Normal −5%, Difícil +12%), produção de tropas
// (−15% / −5% / +10%) e obras (+20% de tempo / normal / −15%). Além disso, ela "lia" o exército do jogador através da
// névoa para decidir o tamanho do próprio exército e esperava o jogador avançar de era para avançar também.
// Agora a economia, a produção e as obras são idênticas às do jogador. A dificuldade vem só do comportamento (como um
// jogador mais ou menos experiente): quantos aldeões mantém, quando avança de era, quando pesquisa, quando ataca e o
// tamanho máximo do exército. O que a IA sabe do seu exército é só o que as tropas e construções dela já viram.
for(const P of AIDIFF){P.gather=1;P.train=1;P.build=1}
// ritmo de cada nível (sem bônus): Fácil = jogador iniciante, Normal = jogador médio, Difícil = jogador experiente
Object.assign(AIDIFF[0],{vil0:14,vilAge:3,ageAt:[0,0,540,1200,1800,2460,3120],techAt:420});
Object.assign(AIDIFF[1],{vil0:17,vilAge:4,ageAt:[0,0,420,960,1500,2100,2700],techAt:300});
Object.assign(AIDIFF[2],{vil0:24,vilAge:5,ageAt:[0,0,270,640,1050,1500,1960],techAt:150});
// avança de era pelo próprio ritmo e pelos próprios recursos (não espera mais o jogador)
aiAgeOK=function(ai,p,FOE){const P=AIP(),nx=p.age+1;if(nx>AGE_MAX)return false;return ai.t>=P.ageAt[nx]};
// o que a IA conhece do exército inimigo: só o que suas unidades e construções enxergam, com memória que esfria devagar
function aiFoeSeen(ai,FOE){if(FOE===undefined||!G.P[FOE])return 0;if((ai.seenT||0)>G.t)return ai.seen||0;ai.seenT=G.t+2;
 const eyesU=G.units.filter(u=>u.team===ai.team&&!u.dead&&!u.hidden),eyesB=G.blds.filter(b=>b.team===ai.team&&!b.dead);let n=0;
 for(const u of G.units){if(u.team!==FOE||u.dead||u.hidden||!MILCLS[u.cls]||u.tmp)continue;let seen=false;
  for(const b of eyesB){const r=BT[b.type].sight+b.s/2;if(Math.abs(b.x-u.x)<r&&Math.abs(b.y-u.y)<r&&hyp(b.x-u.x,b.y-u.y)<r){seen=true;break}}
  if(!seen)for(const m of eyesU){const r=UT[m.type].sight||5;if(Math.abs(m.x-u.x)<r&&Math.abs(m.y-u.y)<r&&hyp(m.x-u.x,m.y-u.y)<r){seen=true;break}}
  if(seen)n+=UT[u.type].pop||1}
 ai.seen=Math.max(n,(ai.seen||0)*.97);return ai.seen}
aiArmyCap=function(ai,p,FOE){const P=AIP(),foe=aiFoeSeen(ai,FOE);return Math.min(P.armyMax[p.age],Math.max(P.size0+4,Math.round(foe*P.relA*1.3+P.relB+4+p.age*2+(G.diff===2?4:0))))};
aiWaveSize=function(ai,FOE){const P=AIP(),base=Math.min(P.sizeMax,P.size0+P.sizeGrow*ai.wave),foe=aiFoeSeen(ai,FOE);return Math.max(Math.min(P.size0,4),Math.min(base,Math.round(foe*P.relA+P.relB)))};
// a IA espia como um jogador: de tempos em tempos manda o batedor olhar a base inimiga e voltar
function aiScout(ai){if(G.over||(ai.scT||0)>G.t)return;const p=G.P[ai.team],FOE=aiFoe(ai);if(!p||FOE===undefined)return;ai.scT=G.t+[150,110,80][G.diff];
 const sc=G.units.find(u=>u.team===ai.team&&u.type==='scout'&&!u.dead&&(u.st==='idle'||u.st==='move'));const etc=G.blds.find(b=>b.team===FOE&&b.type==='tc');const mtc=G.blds.find(b=>b.team===ai.team&&b.type==='tc');if(!sc||!etc||!mtc)return;
 if(ai.scOut){ai.scOut=false;sc.st='move';sc.auto=false;orderMove(sc,mtc.x+R()*4-2,mtc.y+R()*4-2,1.5);return}
 const a=R()*6.283,r=8+R()*5;ai.scOut=true;sc.st='move';sc.auto=false;orderMove(sc,clamp(etc.x+Math.cos(a)*r,2,N-3),clamp(etc.y+Math.sin(a)*r,2,N-3),1.5);ai.scT=G.t+40}
const aiTickFair=aiTick;aiTick=function(ai,dt){aiTickFair(ai,dt);try{if(G&&!G.over)aiScout(ai)}catch(e){loopFault('IA (batedor)',e)}};
// painel do diagnóstico: deixa registrado que a IA joga com as mesmas regras
if(typeof AIDIFF!=='undefined')AIDIFF.forEach(P=>{P.intro=P.intro.replace(/\s*Mesmas regras.*$/,'')+' Mesmas regras de economia que você.'});



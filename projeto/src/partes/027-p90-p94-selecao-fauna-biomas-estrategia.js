// ================= p90: seleção de exército, filtros corpo a corpo / distância, coleta com bônus real, início aleatório =================
// 1) Seleção: a marca "mil" era calculada uma vez no carregamento; tipos registrados depois (criaturas novas, civilizações novas)
//    ficavam sem ela e não entravam no "Exército". Agora a regra é calculada na hora, pela classe da unidade.
isMilUnit=function(u){if(!u||u.dead||u.hidden)return false;const t=UT[u.type];return!!t&&!!t.cls&&!NONMIL[t.cls]};
markMil();
function unitIsRanged(u){const t=UT[u.type];return!!t&&(t.atk||0)>0&&(stat(u,'rng')||0)>0}
function unitIsMelee(u){const t=UT[u.type];return!!t&&(t.atk||0)>0&&!((stat(u,'rng')||0)>0)}
function selectGroup(filter,empty){if(!G)return;const seen=new Set(),a=[];for(const u of G.units){if(u.team!==ME||!isMilUnit(u)||seen.has(u.id))continue;if(filter&&!filter(u))continue;seen.add(u.id);a.push(u)}
 if(!a.length){msg(empty);sel=[];selRes=null;renderPanel();return}sel=a;selRes=null;const c=a.reduce((s,u)=>({x:s.x+u.x/a.length,y:s.y+u.y/a.length}),{x:0,y:0});centerOn(c.x,c.y);SFX.play('click',.6);renderPanel()}
selectArmy=function(){selectGroup(null,'Você não tem tropas militares.')};
function selectMelee(){selectGroup(unitIsMelee,'Você não tem tropas de corpo a corpo.')}
function selectRanged(){selectGroup(unitIsRanged,'Você não tem tropas de ataque à distância.')}
{const idle=document.getElementById('idle'),army=document.getElementById('bArmy'),old=document.getElementById('bMyth');if(army)army.onclick=()=>selectArmy();
 if(idle){const mk=(id,txt,tit,fn)=>{let b=document.getElementById(id);if(!b){b=document.createElement('button');b.id=id;idle.insertBefore(b,old||(army?army.nextSibling:null))}b.textContent=txt;b.title=tit;b.setAttribute('aria-label',tit);b.onclick=fn;return b};
  mk('bMelee','🗡 Corpo','Selecionar todas as tropas de corpo a corpo (inclui criaturas míticas e heróis que atacam de perto)',()=>selectMelee());
  mk('bRanged','🏹 Distância','Selecionar todas as tropas de ataque à distância (inclui criaturas míticas que atacam de longe)',()=>selectRanged());
  if(old)old.remove()}}
addEventListener('keydown',e=>{if(!G||e.ctrlKey||e.metaKey||(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)))return;const k=(e.key||'').toLowerCase();if(k==='j')selectMelee();if(k==='k')selectRanged()});
// 2) Coleta: o bônus só acelerava o tempo parado no recurso; ida e volta ao depósito diluíam o efeito (8% virava ~3%),
//    e a fração que passava de 10 era descartada. Agora a carga cresce na mesma proporção do bônus e a fração é guardada.
function gatherBonusMul(u){const p=G&&G.P[u.team];if(!p||!p.pas)return 1;const k=(u.carry&&u.carry.k)||u.gk||'f';let m=pas(p,'gather',1)*pas(p,{f:'food',w:'wood',g:'gold',p:'stone',i:'iron'}[k]||'_',1);
 if(u.st==='farm'||u.cls==='boat'||(u.gres&&u.gres.k==='fish'))m*=pas(p,'farm',1);return Math.min(3,Math.max(.34,m))}
function carryCap(u,base){return base*gatherBonusMul(u)}
{const d0=deposit;deposit=function(u){if(u&&u.carry){const p=G.P[u.team];if(p){p.frac=p.frac||{};const k=u.carry.k,t=u.carry.n+(p.frac[k]||0),n=Math.floor(t);p.frac[k]=t-n;u.carry.n=n}}return d0(u)}}
// 3) Início em ponto aleatório: a base 0 é sorteada na metade do mapa e a base 1 é o espelho (justiça do mapa espelhado),
//    sempre com distância mínima entre as duas; o terreno é conferido (sem água/montanha perto e com caminho por terra).
const BASE_DMIN=44,BASE_DMAX=74;
{const rb0=rollBases;window.__rollCorner=rb0;rollBases=function(ex){ex=ex||{};if(ex.c3||ex.allied)return rb0(ex);const m=Math.round(12*MK);
 for(let k=0;k<300;k++){const x=ri(m,N-m),y=ri(m,N-m),d=y-x;if(d<BASE_DMIN*MK||d>BASE_DMAX*MK)continue;return[{x,y,team:0},{x:y,y:x,team:1}]}return rb0(ex)}}
function basesOk(m,B){if(!m||!m.tile||!B||B.length<2)return true;const T=m.tile,bad=t=>t===4||t===6;
 for(const b of B){for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=b.x+dx,y=b.y+dy;if(x<1||y<1||x>=N-1||y>=N-1)return false;const t=T[y*N+x];if(bad(t)||t===8)return false}}
 const seen=new Uint8Array(N*N),q=[B[0].y*N+B[0].x];seen[q[0]]=1;const goal=B[1].y*N+B[1].x;let h=0;
 while(h<q.length){const i=q[h++];if(i===goal)return true;const x=i%N,y=(i/N)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const j=ny*N+nx;if(seen[j]||bad(T[j]))continue;seen[j]=1;q.push(j)}}return false}
{const gm0=genMap;genMap=function(S){let m=gm0(S);if(!G||!G.bases||G.bases.length!==2||G.net)return m;
 for(let t=0;t<16&&!basesOk(m,G.bases);t++){G.bases=rollBases({});m=gm0(S)}if(!basesOk(m,G.bases)){G.bases=window.__rollCorner({});m=gm0(S)}return m}}
// 4) Verificações extras (somente leitura) no Diagnóstico
function auditExtras(){const R=[],rs=String(recolor(()=>{},'x'));const used=new Set();for(const g in GODS){(GODS[g].creatures||[]).forEach(k=>used.add(k));if(GODS[g].myth)used.add(GODS[g].myth)}
 for(const k of used){if(!PRO_DRAW[k])continue;const f=String(PRO_DRAW[k]);R.push(f===rs?{ok:false,area:'arte',msg:UT[k].n+': desenho é outro com a cor trocada'}:{ok:true,area:'arte',msg:UT[k].n+': desenho próprio'})}
 const seenF=new Map();for(const k of used){const f=PRO_DRAW[k];if(!f)continue;if(seenF.has(f))R.push({ok:false,area:'arte',msg:UT[k].n+' usa o mesmo desenho de '+UT[seenF.get(f)].n});else seenF.set(f,k)}
 for(const k in UT){const t=UT[k];if(!t.cls||NONMIL[t.cls])continue;R.push({ok:true,area:'seleção',msg:t.n+' entra no Exército'})}
 return R}
{const aO=auditoria;auditoria=function(q){const r=aO(q);try{const X=auditExtras();r.items=r.items.concat(X);const f=X.filter(i=>!i.ok);r.fails=r.fails.concat(f);r.total=r.items.length;r.ok=r.total-r.fails.length}catch(e){}return r}}

// ================= p91: fauna nova por bioma (anatomia própria, IA etológica existente) =================
Object.assign(UT,{
 alce:AN('Alce','🫎',280,460,'terr',{atk:12,rate:1.7,spd:.9,fs:2.7,r:.44,leash:6}),
 ursopolar:AN('Urso-polar','🐻‍❄️',420,520,'aggro',{atk:16,rate:1.8,spd:.85,fs:2.8,r:.46,ar:4.5,leash:9}),
 raposaart:AN('Raposa-do-ártico','🦊',26,40,'flee',{atk:3,spd:1.1,fs:3,r:.22,small:1}),
 lontra:AN('Lontra-europeia','🦦',30,45,'flee',{spd:.8,fs:2.4,r:.24,small:1,amph:1}),
 castor:AN('Castor-euroasiático','🦫',34,70,'flee',{spd:.6,fs:2,r:.26,small:1,amph:1}),
 sapo:AN('Rã-dos-pântanos','🐸',4,8,'flee',{spd:.6,fs:1.8,r:.14,small:1,amph:1}),
 pato:AN('Pato-real','🦆',8,22,'zigzag',{spd:.7,fs:2.6,r:.18,small:1,amph:1}),
 capivara:AN('Capivara','🦫',70,170,'herd',{spd:.75,fs:2.4,r:.34,amph:1}),
 anta:AN('Anta','🐗',220,400,'flee',{spd:.75,fs:2.3,r:.42,amph:1}),
 queixada:AN('Queixada','🐗',80,120,'terr',{atk:7,rate:1.3,spd:.95,fs:2.8,r:.28,leash:7}),
 veado:AN('Veado-mateiro','🦌',34,120,'flee',{spd:1.05,fs:3,r:.26}),
 onca:AN('Onça-pintada','🐆',200,240,'ambush',{atk:18,rate:1.4,spd:.95,fs:3.4,r:.36,ar:3.4,leash:8}),
 jaguatirica:AN('Jaguatirica','🐆',60,60,'flee',{atk:6,spd:1,fs:3,r:.24}),
 bugio:AN('Bugio-ruivo','🐒',26,40,'herd',{spd:.75,fs:2.4,r:.22,small:1}),
 tucano:AN('Tucano-de-bico-verde','🦜',6,12,'zigzag',{spd:.8,fs:2.6,r:.16,small:1}),
 jararaca:AN('Jararaca','🐍',18,10,'ambush',{atk:14,rate:2,spd:.4,fs:1.6,r:.16,ar:1.6,leash:2,small:1}),
 elefanteaf:AN('Elefante-africano','🐘',720,900,'terr',{atk:24,rate:2,spd:.7,fs:2.2,r:.62,leash:7}),
 leaoaf:AN('Leão-africano','🦁',260,300,'aggro',{atk:18,rate:1.4,spd:.9,fs:3.3,r:.4,ar:4,leash:9}),
 hiena:AN('Hiena-malhada','🐾',110,110,'aggro',{atk:10,rate:1.2,spd:1,fs:3.1,r:.3,ar:3.6,leash:9}),
 girafa:AN('Girafa','🦒',320,520,'herd',{spd:.9,fs:3.2,r:.48}),
 zebra:AN('Zebra-das-planícies','🦓',100,200,'herd',{spd:1.05,fs:3.4,r:.36}),
 avestruz:AN('Avestruz','🪶',90,160,'herd',{spd:1.1,fs:4,r:.32}),
 crocnilo:AN('Crocodilo-do-nilo','🐊',320,320,'ambush',{atk:26,rate:1.7,spd:.5,fs:3.4,r:.46,ar:3.8,leash:4.5,amph:1,chase:4}),
 papagaiomar:AN('Papagaio-do-mar','🐧',6,14,'zigzag',{spd:.7,fs:2.2,r:.15,small:1})});
UT.croc.n='Jacaré-de-papo-amarelo';UT.puma.n='Onça-parda (suçuarana)';
Object.assign(ETH,{
 alce:{role:'def',al:6.5,warn:3.6,charge:2,coh:0,drink:[100,170],act:[.6,.15,.25],retreat:.3},
 ursopolar:{role:'pred',al:7,solo:1,stalk:1,hunt:[200,320],prey:{foca:1,raposaart:.3,lebre:.3},act:[.3,.2,.5],avoid:3,retreat:.25},
 raposaart:{role:'pred',al:6,solo:1,stalk:1,hunt:[120,200],prey:{lebre:1,rabbit:.6},act:[.35,.25,.4],avoid:6,retreat:.5},
 lontra:{role:'prey',al:5,fid:2.2,coh:1.8,small:1,act:[.45,.25,.3],amphC:[30,60,40,80]},
 castor:{role:'prey',al:5,fid:2,coh:2,small:1,act:[.5,.2,.3],amphC:[40,80,30,60]},
 sapo:{role:'prey',al:3,fid:1,coh:1,small:1,freeze:1,act:[.3,.2,.5],amphC:[20,50,20,50]},
 pato:{role:'prey',al:6,fid:2.4,coh:2.4,small:1,act:[.55,.2,.25],amphC:[40,90,20,40]},
 capivara:{role:'prey',al:6,fid:3,coh:2.6,grp:1,act:[.55,.15,.3],amphC:[60,120,12,25]},
 anta:{role:'prey',al:5.5,fid:2.6,coh:0,act:[.55,.2,.25],amphC:[60,120,15,35]},
 queixada:{role:'def',al:6,warn:3,charge:1.8,coh:2.4,drink:[100,170],act:[.6,.2,.2],retreat:.3},
 veado:{role:'prey',al:6.5,fid:3.6,coh:0,freeze:1,drink:[90,150],act:[.55,.2,.25]},
 onca:{role:'ambush',al:5,act:[.1,.3,.6]},
 jaguatirica:{role:'pred',al:6,solo:1,stalk:1,hunt:[120,200],prey:{tucano:.7,sapo:.5,bugio:.3},act:[.25,.25,.5],avoid:5,retreat:.5},
 bugio:{role:'prey',al:6,fid:3,coh:2.2,grp:1,act:[.5,.2,.3]},
 tucano:{role:'prey',al:5,fid:2,coh:2,small:1,act:[.55,.2,.25]},
 jararaca:{role:'ambush',al:2.5,act:[0,.2,.8]},
 elefanteaf:{role:'terr',al:7,warn:4.5,charge:2.6,coh:3,drink:[120,200],grp:1,act:[.6,.2,.2],bluff:.5},
 leaoaf:{role:'pred',al:8,pack:1,coh:3,hunt:[180,300],prey:{zebra:1,gazelle:.8,girafa:.3,avestruz:.4},act:[.2,.15,.65],avoid:3.5,retreat:.3},
 hiena:{role:'pred',al:7,pack:1,coh:3,hunt:[130,220],prey:{gazelle:1,zebra:.6,avestruz:.3},act:[.3,.3,.4],avoid:3,retreat:.4},
 girafa:{role:'prey',al:10,fid:4.5,coh:3.2,drink:[300,500],grp:1,act:[.65,.15,.2]},
 zebra:{role:'prey',al:8,fid:4.6,coh:3,drink:[90,160],grp:1,act:[.6,.2,.2]},
 avestruz:{role:'prey',al:9,fid:5,coh:3,grp:1,act:[.6,.25,.15]},
 crocnilo:{role:'ambush',al:4,act:[0,.3,.7]},
 papagaiomar:{role:'prey',al:5,fid:2,coh:2.6,small:1,act:[.5,.2,.3]}});
ETH.foca.amphC=[20,50,70,150];
ETH.wolf.prey=Object.assign({},ETH.wolf.prey,{alce:.4,veado:.6});
// ---------- arte ----------
{const PI=Math.PI,L2=CK.line2;
 const hq=o=>(x,F,C,v)=>CK.qHead(x,{atk:0},Object.assign({C},o),0,0,0);
 const eyeS=(x,ex,ey,r)=>{ell(x,ex,ey,r,r*.9);x.fillStyle='#120a04';x.fill();ell(x,ex+r*.3,ey-r*.3,r*.35,r*.35);x.fillStyle='#fff';x.fill()};
 const spots=(n,seed,c,rx,ry,box)=>(x,L,y0)=>{x.fillStyle=c;for(let i=0;i<n;i++){const px=box[0]+h2(i,seed,3)*box[2],py=box[1]+h2(i,seed,7)*box[3];x.beginPath();x.ellipse(px,py+y0,rx,ry,0,0,7);x.fill()}};
 const tailLine=(pts,col,w)=>(x,F,y0)=>{const sw=F.walk?Math.sin(F.ph)*1.5:0;L2(x,col,w,pts.map((p,i)=>p.length===2?[p[0],p[1]+y0+(i?sw:0)]:p.map((q,j)=>j%2?q+y0+sw:q)))};
 const S={};
 S.alce=Object.assign({},FA_DEER,{C:['#6e5444','#47342a','#221810'],belly:'#5a463a',len:38,lw:3.7,hipY:-38,hb:-15,hf:13,body:[[-14,-45,9.5,9],[-1,-46,15,9.6],[12,-49,9,11]],nb:[14,-52],nl:9,nw:6.4,n0:-.35,ng:1.15,na:-.7,h0:.55,hg:1.6,ha:.4,hr:5,fur:'rgba(20,12,6,.4)',coat:null,
  tail:(x,F,y0)=>{pth(x,[[-23,-49+y0],[-26,-46+y0],[-23,-44+y0]]);fst(x,'#3a2a20',.6)},
  head:(x,F,C,v)=>{if(v!=='x'){for(const s of[0,1]){x.save();x.translate(-1+s*2,-4);pth(x,[[0,0],[-8,-3],[-17,-11],[-16,-16],[-12,-12],[-11,-18],[-7,-13],[-4,-18],[-1,-8]]);fst(x,lg(x,0,-14,0,0,['#efe0bc','#c8b48a']),.9);x.restore()}}
   pth(x,[[-3,-3],[-8,-7],[-4,-1]]);fst(x,C[1],.8);ell(x,0,0,5.6,5);fst(x,rg(x,-1,-2,7,C),1);pth(x,[[2,-3],[12,0],[14,5],[9,8],[2,5]]);fst(x,lg(x,2,0,14,0,[C[1],C[2]]),1);ell(x,12.5,4,.9,.7);x.fillStyle='#0a0604';x.fill();pth(x,[[4,6],[5,13],[7,7]]);fst(x,C[2],.6);eyeS(x,2,-1,1)}});
 S.ursopolar=Object.assign({},FA_BEAR,{C:['#fbfaf4','#e2ded0','#a8a390'],belly:'#f6f2e6',fur:'rgba(150,145,125,.35)',nl:(FA_BEAR.nl||4)+6,nw:(FA_BEAR.nw||7)*.8,n0:-.15,
  head:(x,F,C,v)=>{ell(x,-3,-5,2,2);fst(x,C[1],.6);ell(x,0,0,5.6,4.8);fst(x,rg(x,-1,-2,7,C),1);pth(x,[[2,-3],[13,-1],[14,3],[3,4]]);fst(x,lg(x,0,-3,0,4,[C[0],C[1]]),1);ell(x,13.6,.4,1.6,1.3);x.fillStyle='#120a04';x.fill();eyeS(x,3,-1.4,.9)}});
 S.raposaart=Object.assign({},FA_RAPOSA,{C:['#fbfbf8','#e2e4e8','#a4a8b2'],belly:'#ffffff',fur:'rgba(150,160,175,.55)',
  tail:(x,F,y0)=>{const sw=F.walk?Math.sin(F.ph)*2:0;pth(x,[[-17,-22+y0],[-28,-30+y0+sw,-34,-20+y0+sw],[-30,-12+y0,-17,-17+y0]]);fst(x,lg(x,-34,0,-17,0,['#ffffff','#e8eaee','#c8ccd4']),1.1)},
  head:(x,F,C,v)=>{for(const s of[-3.5,0]){ell(x,s,-5,2.2,2.6);fst(x,C[1],.7)}ell(x,0,0,5.6,5);fst(x,rg(x,-1,-2,7,C),1);pth(x,[[2,-2],[9,0],[9,2],[3,3]]);fst(x,C[0],.8);ell(x,9.2,.6,1,.9);x.fillStyle='#120a04';x.fill();eyeS(x,2.4,-1,.8)}});
 const LOW={C:['#8a6446','#5e402a','#2e1e12'],belly:'#c8b090',len:8,lw:2.6,foot:'paw',hb:-14,hf:12,hipY:-9,body:[[-14,-14,8,5.6],[0,-14,13,5.4],[13,-15,6,5.4]],nb:[16,-16],nl:3,nw:4.6,n0:-.3,ng:.6,na:-.6,h0:0,hg:.6,ha:-.2,hr:3,fur:'rgba(30,18,8,.35)'};
 S.lontra=Object.assign({},LOW,{tail:(x,F,y0)=>{const sw=F.walk?Math.sin(F.ph)*2:0;pth(x,[[-18,-17+y0],[-30,-14+y0+sw,-38,-6+y0+sw],[-28,-9+y0,-18,-11+y0]]);fst(x,lg(x,0,-17,0,-6,['#8a6446','#5e402a']),1)},head:hq({head:'weasel',hs:.48,muz:'#d8c4a4'})});
 S.castor=Object.assign({},LOW,{C:['#7a5236','#523420','#28180c'],belly:'#8a6448',len:6,hipY:-7,body:[[-12,-15,9,8],[0,-16,12,9],[11,-14,7,6.6]],nb:[15,-15],nl:2,nw:6,
  tail:(x,F,y0)=>{ell(x,-24,-6+y0,9,3.4,.2);fst(x,lg(x,-30,0,-16,0,['#3a3438','#22202a']),1);x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=.5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-31+i*3,-8+y0);x.lineTo(-30+i*3,-4+y0);x.stroke()}},
  head:(x,F,C,v)=>{CK.qHead(x,{atk:0},{C,head:'rodent',hs:.5},0,0,0);x.fillStyle='#e07a20';x.fillRect(7.6,2.2,1.6,2.6)}});
 S.capivara={C:['#a8835a','#7a5a38','#45301c'],belly:'#9a7a54',len:13,lw:3.4,foot:'paw',hb:-12,hf:11,hipY:-14,body:[[-12,-22,9.4,8.6],[1,-23,13,9.2],[13,-23,7,7.8]],nb:[16,-26],nl:2,nw:7,n0:-.2,ng:.6,na:-.4,h0:.15,hg:.7,ha:0,hr:4,fur:'rgba(40,24,10,.4)',
  head:(x,F,C,v)=>{ell(x,-3,-5,1.8,1.6);fst(x,C[2],.6);pth(x,[[-5,-5],[6,-5.5],[12,-2],[12,5],[-3,5]]);fst(x,rg(x,2,-2,10,C),1.1);ell(x,11,-1,.8,.6);x.fillStyle='#120a04';x.fill();eyeS(x,1,-3.4,.9)}};
 S.anta={C:['#5a5050','#3a3434','#1e1a1a'],belly:'#4a4242',len:18,lw:4.4,foot:'toe',hb:-15,hf:14,hipY:-19,body:[[-15,-30,11,10],[1,-31,15,10.5],[15,-29,8,8.6]],nb:[19,-31],nl:3,nw:7,n0:.1,ng:.8,na:-.3,h0:.25,hg:.8,ha:.1,hr:5,fur:'rgba(10,8,8,.35)',
  tail:(x,F,y0)=>{pth(x,[[-25,-32+y0],[-28,-29+y0],[-25,-28+y0]]);fst(x,'#2a2424',.5)},
  head:(x,F,C,v)=>{ell(x,-3,-6,2.6,2.6);fst(x,C[1],.7);x.strokeStyle='#f0ece4';x.lineWidth=.8;x.beginPath();x.arc(-3,-6,2.4,3.6,5.8);x.stroke();pth(x,[[-5,-5],[7,-5],[11,-1],[9,5],[-4,5]]);fst(x,rg(x,1,-2,10,C),1.1);L2(x,C[1],3,[[10,-1],[16,0,17,6]]);eyeS(x,2,-2,.8)}};
 S.queixada=Object.assign({},FA_BOAR,{C:['#4a4446','#2e2a2c','#141214'],fur:'rgba(200,200,200,.18)',lw:3,
  coat:(x,L,y0)=>{x.strokeStyle='#1a1618';x.lineWidth=1;for(let i=0;i<10;i++){x.beginPath();x.moveTo(-8+i*2.4,-31+y0);x.lineTo(-9+i*2.4,-35+y0);x.stroke()}},
  head:(x,F,C,v)=>{pth(x,[[-6,-5],[4,-5],[11,0],[11,4],[-5,5]]);fst(x,rg(x,0,-2,10,C),1);ell(x,11,2,1.4,2.4);fst(x,'#5a4a4a',.6);pth(x,[[2,3],[10,3],[9,6],[2,6]]);fst(x,'#f0ece4',.4);pth(x,[[-4,-4],[-6,-8],[-1,-4]]);fst(x,C[1],.6);eyeS(x,2,-2,.9)}});
 S.veado=Object.assign({},FA_DEER,{C:['#c86a3a','#9a4a24','#5a2810'],belly:'#e8c8a8',len:27,hipY:-27,body:[[-13,-35,9,8.6],[-2,-33.6,12.6,7.4],[9,-32,7,7.4]],nb:[11,-36],nl:10,coat:null,h0:.5,
  head:(x,F,C,v)=>{if(v!=='x'){L2(x,'#d8c49a',1.2,[[-1,-4],[-2,-10]]);L2(x,'#d8c49a',1.2,[[1,-4],[1,-10]])}pth(x,[[-2,-4],[-7,-8],[-4,-2]]);fst(x,C[1],.8);ell(x,1,0,5.4,4.2);fst(x,rg(x,-1,-2,6,C),1);pth(x,[[4,-2],[11,1],[10,3.6],[4,3]]);fst(x,C[1],.8);ell(x,10.6,1.4,1,.9);x.fillStyle='#120a04';x.fill();eyeS(x,2,-1,1)}});
 S.onca=Object.assign({},FA_PUMA,{C:['#f2c060','#d89a38','#8a5a1a'],belly:'#fbf0d8',body:[[-12,-24,9,7.6],[0,-23.4,14.6,7],[11,-24.5,8.4,7.8]],
  coat:(x,L,y0)=>{x.strokeStyle='#2a1808';x.lineWidth=1.1;for(let i=0;i<13;i++){const px=-17+h2(i,5,11)*32,py=-29+h2(i,6,11)*9;x.beginPath();x.arc(px,py+y0,1.7,0,5.2);x.stroke();if(i%3===0){x.fillStyle='#2a1808';x.beginPath();x.arc(px,py+y0,.6,0,7);x.fill()}}},
  tail:(x,F,y0)=>{const sw=F.walk?Math.sin(F.ph)*2:0;L2(x,'#d89a38',2.6,[[-19,-26+y0],[-26,-24+y0,-28,-16+y0+sw]]);x.fillStyle='#2a1808';x.fillRect(-28,-19+y0+sw,2.4,1.4)},
  head:hq({head:'feline',hs:.52,muz:'#fbf0d8'})});
 S.jaguatirica=Object.assign({},S.onca,{C:['#e8c890','#b8925a','#6a4a24'],coat:(x,L,y0)=>{x.fillStyle='#2a1808';for(let i=0;i<9;i++){x.beginPath();x.ellipse(-16+i*3.8,-27+(i%2)*3+y0,1.4,2.8,.3,0,7);x.fill()}},
  tail:(x,F,y0)=>{L2(x,'#b8925a',2.2,[[-19,-26+y0],[-24,-22+y0]]);x.fillStyle='#2a1808';x.fillRect(-24,-23.5+y0,1.6,2)},head:hq({head:'feline',hs:.5,muz:'#fff4e0',earCol:'#3a2414'})});
 S.bugio={C:['#b05a2a','#7a3a1a','#3e1a0a'],belly:'#8a4a24',len:14,lw:2.6,foot:'paw',hb:-10,hf:10,hipY:-15,body:[[-10,-22,7.6,7],[1,-24,9.6,8.4],[10,-27,7,8]],nb:[12,-31],nl:3,nw:5,n0:-.6,ng:.4,na:-.9,h0:0,hg:.5,ha:-.2,hr:4,fur:'rgba(60,20,6,.45)',
  tail:(x,F,y0)=>{const sw=F.walk?Math.sin(F.ph)*1.5:0;x.strokeStyle=OL;x.lineWidth=3.6;x.beginPath();x.moveTo(-16,-24+y0);x.bezierCurveTo(-26,-30+y0,-28,-44+y0+sw,-20,-44+y0+sw);x.arc(-20,-40+y0+sw,4,-PI/2,PI*.8);x.stroke();x.strokeStyle='#7a3a1a';x.lineWidth=2.2;x.stroke()},
  head:(x,F,C,v)=>{furEll(x,-1,0,6.6,6.4,10,.3,0);fst(x,rg(x,-1,-2,7,C),1);ell(x,3,1,4,4.2);fst(x,'#2a1a14',.6);furEll(x,3,5,3.4,3,8,.3,0);fst(x,C[1],.4);eyeS(x,3.4,-.6,.8)}};
 S.elefanteaf={C:['#9a9690','#77726c','#47433e'],belly:'#8a857e',len:30,lw:7.5,foot:'toe',hb:-16,hf:14,hipY:-30,body:[[-15,-42,12,12],[0,-44,17,14],[14,-44,11,13]],nb:[20,-48],nl:2,nw:11,n0:0,ng:.45,na:-.2,nk:-.4,h0:0,hg:.5,ha:-.15,hr:8,fur:'rgba(30,26,22,.25)',
  tail:(x,F,y0)=>{L2(x,'#5a5650',1.4,[[-26,-46+y0],[-29,-36+y0]]);furEll(x,-29,-34+y0,1.4,2,5,.3,0);fst(x,'#2a2622',.4)},
  head:(x,F,C,v)=>{const sw=F.walk?Math.sin(F.ph)*.15:0;pth(x,[[-6,-8],[-16,-10,-17,6],[-10,12,-4,6]]);fst(x,lg(x,-17,0,-3,0,[C[2],C[1]]),1);ell(x,1,-1,9,9);fst(x,rg(x,-1,-4,11,C),1.2);
   x.save();x.translate(7,4);x.rotate(sw+(F.atk===2?-.6:0));pth(x,[[-2,-3],[4,4,3,14],[2,22],[-1,22],[0,12,-3,4]]);fst(x,lg(x,-3,0,4,0,[C[0],C[1]]),1);x.restore();pth(x,[[4,5],[12,8,14,4],[12,10,4,8]]);fst(x,'#f6eedc',.7);eyeS(x,3,-3,1)}};
 S.leaoaf=Object.assign({},FA_PUMA,{C:['#e2b878','#b88a4c','#6e4e26'],belly:'#f2e2c4',body:[[-12,-24,8.6,7],[0,-24,14.4,6.6],[11,-25,8,7.6]],
  tail:(x,F,y0)=>{const sw=F.walk?Math.sin(F.ph)*2:0;L2(x,'#b88a4c',2.2,[[-19,-26+y0],[-28,-24+y0,-32,-14+y0+sw]]);furEll(x,-32,-13+y0+sw,2.2,2.8,6,.3,0);fst(x,'#3a2414',.5)},
  neckFx:(x,B,H)=>{furEll(x,(B[0]+H[0])/2-1,(B[1]+H[1])/2,9,10,14,.25,0);fst(x,rg(x,B[0],B[1]-4,11,['#c88a3a','#8a5420','#4a2a10']),1)},head:hq({head:'feline',hs:.56,muz:'#f2e2c4'})});
 S.hiena={C:['#c8a878','#9a7a50','#5a4428'],belly:'#d8c098',len:17,lw:3,foot:'paw',hb:-12,hf:11,hipY:-18,body:[[-11,-21,8,6.6],[0,-23.5,12,7.4],[11,-27,8.4,8.4]],nb:[14,-31],nl:5,nw:5.4,n0:-.3,ng:.9,na:-.6,nk:.1,h0:.15,hg:.8,ha:0,hr:4,
  coat:spots(14,9,'rgba(40,24,10,.7)',1.4,1.2,[-17,-30,32,12]),neckFx:(x,B,H)=>{furEll(x,(B[0]+H[0])/2-2,(B[1]+H[1])/2-4,3,6,8,.4,0);fst(x,'#5a4428',.5)},
  tail:(x,F,y0)=>{L2(x,'#9a7a50',1.8,[[-18,-22+y0],[-22,-14+y0]]);furEll(x,-22,-13+y0,1.8,2.6,5,.3,0);fst(x,'#2a1a0a',.4)},head:hq({head:'canine',hs:.5,earCol:'#7a5a38'})};
 S.girafa=Object.assign({},FA_DEER,{C:['#f2d6a0','#e0b878','#9a7440'],belly:'#f8ecd0',len:36,lw:3,hipY:-36,hb:-13,hf:12,body:[[-12,-41,8.6,7.6],[0,-43,12.6,8],[11,-46,8,9]],nb:[13,-52],nl:34,nw:4.6,n0:-1.32,ng:.15,na:-1.45,h0:.45,hg:1.1,ha:.35,hr:4,fur:null,
  coat:(x,L,y0)=>{x.fillStyle='#a8642a';for(let i=0;i<14;i++){const px=-18+(i%5)*8+(Math.floor(i/5)%2)*4,py=-49+Math.floor(i/5)*6;pth(x,[[px,py+y0],[px+5,py-1+y0],[px+6,py+4+y0],[px+1,py+5+y0]]);x.fill()}},
  neckFx:(x,B,H)=>{x.fillStyle='#a8642a';for(let i=1;i<6;i++){const t=i/6;x.beginPath();x.ellipse(B[0]+(H[0]-B[0])*t,B[1]+(H[1]-B[1])*t,1.6,2.4,0,0,7);x.fill()}L2(x,'#6a3a14',1.2,[[B[0]-2,B[1]],[H[0]-2,H[1]]])},
  tail:(x,F,y0)=>{L2(x,'#c09060',1.2,[[-20,-44+y0],[-23,-32+y0]]);furEll(x,-23,-30+y0,1.4,2.2,5,.3,0);fst(x,'#2a1a0a',.4)},
  head:(x,F,C,v)=>{L2(x,'#6a3a14',1.4,[[-1,-4],[-1,-9]]);L2(x,'#6a3a14',1.4,[[1.6,-4],[2,-9]]);ell(x,-1,-9.6,1.2,1.2);fst(x,'#2a1a0a',0);ell(x,2,-9.6,1.2,1.2);fst(x,'#2a1a0a',0);pth(x,[[-4,-3],[-8,-5],[-4,-1]]);fst(x,C[1],.6);ell(x,0,0,4.6,4);fst(x,rg(x,-1,-2,6,C),1);pth(x,[[3,-2],[10,1],[9,4],[3,3]]);fst(x,C[1],.8);eyeS(x,1.4,-1,.9)}});
 S.zebra=Object.assign({},FA_DEER,{C:['#fbfbf8','#e2e2de','#9a9a96'],belly:'#ffffff',len:28,lw:3.4,hipY:-28,body:[[-14,-36,10,8.8],[-1,-36,15,8.6],[12,-37,8.5,9]],nb:[14,-42],nl:12,nw:6,n0:-1,ng:1.05,na:-1.25,h0:.55,hg:1.6,ha:.45,hr:4.4,fur:null,
  coat:(x,L,y0)=>{x.strokeStyle='#1a1a1a';x.lineWidth=1.8;for(let i=0;i<10;i++){const px=-22+i*4.4;x.beginPath();x.moveTo(px,-45+y0);x.quadraticCurveTo(px+3,-38+y0,px-1,-28+y0);x.stroke()}},
  neckFx:(x,B,H)=>{x.strokeStyle='#1a1a1a';x.lineWidth=1.4;for(let i=1;i<5;i++){const t=i/5,px=B[0]+(H[0]-B[0])*t,py=B[1]+(H[1]-B[1])*t;x.beginPath();x.moveTo(px-3,py-1);x.lineTo(px+3,py+1);x.stroke()}for(let i=0;i<6;i++){const t=i/6;L2(x,i%2?'#1a1a1a':'#f4f4f0',1.2,[[B[0]-3+(H[0]-B[0])*t,B[1]-3+(H[1]-B[1])*t],[B[0]-5+(H[0]-B[0])*t,B[1]-6+(H[1]-B[1])*t]])}},
  tail:(x,F,y0)=>{L2(x,'#e2e2de',1.6,[[-23,-41+y0],[-27,-30+y0]]);furEll(x,-27,-28+y0,1.6,2.6,5,.3,0);fst(x,'#1a1a1a',.4)},head:hq({head:'equine',hs:.55,MC:'#1a1a1a',blaze:'#2a2a2a'})});
 S.crocnilo={C:['#7a8450','#535c34','#2a3018'],belly:'#d8d0a0',len:5,lw:3.4,foot:'paw',hb:-14,hf:12,hipY:-6,body:[[-16,-9,10,5],[0,-9.4,14,5.6],[14,-9,8,4.6]],nb:[20,-9],nl:2,nw:4.6,n0:0,ng:.1,na:-.2,nk:-.3,h0:0,hg:.1,ha:-.1,hr:3,
  coat:(x,L,y0)=>{x.fillStyle='rgba(30,34,16,.6)';for(let i=0;i<8;i++){x.fillRect(-20+i*5,-14+y0,2.2,7)}x.fillStyle='#2a3018';for(let i=0;i<10;i++){pth(x,[[-22+i*4.4,-13.6+y0],[-20+i*4.4,-16+y0],[-18+i*4.4,-13.6+y0]]);x.fill()}},
  tail:(x,F,y0)=>{const sw=F.walk?Math.sin(F.ph)*2:0;pth(x,[[-22,-12+y0],[-34,-10+y0,-44,-4+y0+sw],[-32,-5+y0,-22,-6+y0]]);fst(x,lg(x,0,-12,0,-4,['#7a8450','#2a3018']),1)},
  head:(x,F,C,v)=>{const op=F.atk===2?.4:0;x.save();x.translate(-2,1);x.rotate(op);pth(x,[[0,0],[22,0],[21,2.4],[0,3]]);fst(x,C[1],.8);x.restore();pth(x,[[-4,-4],[3,-4],[22,-1],[22,1],[-4,1.6]]);fst(x,lg(x,0,-4,0,1,C),1);x.fillStyle='#fff8e0';for(let i=0;i<7;i++){x.beginPath();x.moveTo(5+i*2.4,1);x.lineTo(6+i*2.4,2.8);x.lineTo(7+i*2.4,1);x.fill()}ell(x,0,-4,2,1.6);fst(x,C[1],.6);eyeS(x,.4,-4.4,.8)}};
 // aves e pequenos (desenho próprio)
 const bird=(o)=>(x,F)=>{const v=F.v||'',dead=v==='x';x.save();if(dead){x.translate(0,-2);x.rotate(PI/2*.9)}x.scale(o.s,o.s);const g=v==='g'||v==='g2';const P=Object.assign({pose:'stand',neck:g?.1:o.neck},o);CK.bird(x,Object.assign({},F,{atk:F.atk||0}),'rgba(0,0,0,0)',P);x.restore()};
 S._tucano=bird({s:.42,C:['#3a3a3a','#1e1e1e','#0a0a0a'],W:['#2a2a2a','#141414','#060606'],HC:['#fff6c0','#f4e080','#c8a830'],breast:'#fff4c0',beak:'long',beakC:'#8ad04a',tail:'short',legC:'#5a8ad8',sz:1,hs:1.15,front:(x,F,tc,S,by)=>{ell(x,-8,by+6,3,1.6);fst(x,'#e03020',.3)}});
 S._pato=bird({s:.4,C:['#b89a7a','#8a6a50','#4a3a28'],W:['#9a8a7a','#6a5a4a','#3a2e22'],HC:['#2a8a5a','#1a6a40','#0a3a20'],neckRing:'#ffffff',beak:'duck',beakC:'#f0c030',tail:'short',legC:'#f08a20',legH:.5,sz:1});
 S._papagaiomar=bird({s:.38,C:['#2a2a32','#16161c','#08080a'],W:['#1e1e24','#101014','#040406'],HC:['#f4f4f0','#d8d8d0','#9a9a92'],breast:'#f8f8f4',beak:'short',beakC:'#f06a20',tail:'short',legC:'#f08a30',legH:.6,sz:.95,hs:1.2});
 S._avestruz=(x,F)=>{const v=F.v||'',dead=v==='x',g=v==='g'||v==='g2',ph=F.walk?F.ph:0;x.save();if(dead){x.translate(0,-4);x.rotate(PI/2*.85)}
  for(const s of[0,1]){const sw=Math.sin(ph+s*PI)*5,hp=[-2+s*3,-34],kn=[hp[0]+2+sw*.3,-18],ft=[hp[0]+sw,-1];L2(x,s?'#e8a8a0':'#c88a84',2.2,[hp,kn,ft]);L2(x,'#c88a84',1.4,[ft,[ft[0]+4,ft[1]]])}
  ell(x,-2,-40,14,10,-.15);fst(x,rg(x,-4,-44,16,['#3a3a3a','#1e1e1e','#0a0a0a']),1.1);for(let i=0;i<5;i++){furEll(x,-14+i*2,-42+i,3,4,6,.4,0);fst(x,'#f4f0e8',.4)}
  const hx=g?16:12,hy=g?-8:-70;L2(x,'#e8b8b0',2.6,[[8,-44],[12,(hy-44)/2-10,hx,hy]]);ell(x,hx,hy,3.4,3);fst(x,'#e8c0b8',.8);pth(x,[[hx+2,hy-1],[hx+7,hy+.6],[hx+2,hy+1.6]]);fst(x,'#d8a060',.5);eyeS(x,hx+.6,hy-.6,.8);x.restore()};
 S._jararaca=(x,F)=>{const ph=F.walk?F.ph:0,dead=(F.v||'')==='x';const P=[];for(let i=0;i<=14;i++){const t=i/14;P.push([-18+t*32,-3-Math.sin(t*9+ph)*2.6*(1-t*.3)-(t>.8&&!dead?(t-.8)*20:0)-(F.atk===2&&t>.8?-3:0),2.8*(.3+.7*Math.sin(Math.min(1,t*1.4)*PI/2))])}
  CK.tube(x,P,{BY:'#c8b890',diamond:'#3a2a18'},['#9a8058','#6a5438','#3a2c1a'],1);const n=P.length-1;CK.sHead(x,{head:'snake',C:['#9a8058','#6a5438','#3a2c1a'],hs:.45},P[n][0],P[n][1],-.2,F.atk||0,1)};
 S._sapo=(x,F)=>{const j=F.walk?Math.abs(Math.sin(F.ph))*3:0;x.save();x.translate(0,-j);for(const s of[-1,1]){L2(x,'#4a7a2a',1.6,[[s*3-1,-4],[s*7-1,-2],[s*5,0]])}ell(x,0,-5,6,4);fst(x,rg(x,-1,-7,7,['#9ad060','#5a9a30','#2a5a14']),1);ell(x,3,-8,1.6,1.6);fst(x,'#e0d040',.5);ell(x,3.3,-8,.7,.7);x.fillStyle='#000';x.fill();x.restore()};
 const quadFn=(spec,sc)=>(x,F)=>{if(sc){x.save();x.scale(sc,sc)}faQuad(x,F,spec);if(sc)x.restore()};
 const REG=[['alce',quadFn(S.alce,1),[110,96]],['ursopolar',quadFn(S.ursopolar,1.05),[110,80]],['raposaart',quadFn(S.raposaart,.72),[72,52]],['lontra',quadFn(S.lontra,.9),[80,40]],['castor',quadFn(S.castor,.85),[70,40]],
  ['capivara',quadFn(S.capivara,1),[80,50]],['anta',quadFn(S.anta,1),[100,66]],['queixada',quadFn(S.queixada,.78),[70,46]],['veado',quadFn(S.veado,.9),[86,84]],['onca',quadFn(S.onca,1.05),[96,60]],['jaguatirica',quadFn(S.jaguatirica,.72),[70,46]],
  ['bugio',quadFn(S.bugio,.8),[66,64]],['elefanteaf',quadFn(S.elefanteaf,1.6),[180,160]],['leaoaf',quadFn(S.leaoaf,1.1),[100,66]],['hiena',quadFn(S.hiena,.95),[80,56]],['girafa',quadFn(S.girafa,1.4),[130,210]],['zebra',quadFn(S.zebra,1),[100,90]],
  ['crocnilo',quadFn(S.crocnilo,1),[110,40]],['tucano',S._tucano,[50,46]],['pato',S._pato,[46,36]],['papagaiomar',S._papagaiomar,[44,40]],['avestruz',S._avestruz,[80,110]],['jararaca',S._jararaca,[60,34]],['sapo',S._sapo,[30,22]]];
 for(const[k,fn,dim]of REG){FA_DRAW[k]=fn;FA_DIM[k]=dim;PRO_DEF['an_'+k]={W:dim[0],H:dim[1],k:.5,fr:[]};PRO_DRAW['an_'+k]=fn}}
// crocodilo-do-nilo segue a mesma regra de margem do jacaré
{const sO=spotOK;spotOK=function(type,x,y,self,loose){if(type==='crocnilo'){const t=tileAt(x,y);if(!(((t===4||t===9)&&nearLand(x|0,y|0))||((t===3||t===8||t===5)&&nearWater(x,y,1.2))))return false}return sO(type,x,y,self,loose)}}

// ================= p92: biomas realistas — Black Marsh, Shadar Logoth, Mata Atlântica (Val'era), Krikwal, Hamesfell =================
// ---------- 1) ciclo anfíbio: focas, lontras, castores, patos, capivaras e antas alternam terra e água ----------
function amphTarget(u,toWater){const T=G.map.tile;for(let k=0;k<40;k++){const a=R()*6.283,r=1.5+R()*(toWater?6:5),x=u.x+Math.cos(a)*r,y=u.y+Math.sin(a)*r;if(!inMap(x,y))continue;const i=(y|0)*N+(x|0),t=T[i],w=t===4||t===9;
 if(w!==toWater)continue;if(toWater&&G.map.wd&&G.map.wd[i]>4)continue;if(!toWater&&!nearWater(x,y,1.6))continue;if(spotOK(u.type,x,y,u,true))return{x,y}}return null}
{const fr0=faRun;faRun=function(u,E,t,dt,sc){if(!E||!E.amphC)return fr0(u,E,t,dt,sc);const st=u.ast||'graze',inW=isWater(u.x,u.y);
 if(st==='flee'&&!inW&&!u.fleeW){u.fleeW=1;const w=amphTarget(u,true);if(w){u.fx=u.x-(w.x-u.x)*2;u.fy=u.y-(w.y-u.y)*2}}if(st!=='flee')u.fleeW=0;
 if(st!=='graze'&&st!=='travel')return fr0(u,E,t,dt,sc);const C=E.amphC;if(u.amT===undefined)u.amT=(inW?C[2]+R()*(C[3]-C[2]):C[0]*.2+R()*C[0]);u.amT-=dt;
 if(st==='travel'){u.pose='';const r=aMove(u,u.amTo.x,u.amTo.y,t.spd*1.15,dt);u.amS=(u.amS||0)+dt;if(r!==0||u.amS>14){u.ast='graze';u.home={x:u.x,y:u.y};u.wg=null;u.amS=0}return}
 if(u.amT<=0){const tgt=amphTarget(u,!inW);if(tgt){u.ast='travel';u.amTo=tgt;u.amS=0;u.pose='';u.amT=inW?C[0]+R()*(C[1]-C[0]):C[2]+R()*(C[3]-C[2])}else u.amT=6+R()*6;return}
 return fr0(u,E,t,dt,sc)}}

// animais anfíbios podem ficar na água: a separação de unidades os empurrava de volta para a terra
{const w0=walkable;walkable=function(u,x,y){if(u&&u.cls==='animal'&&UT[u.type]&&UT[u.type].amph&&inMap(x|0,y|0)&&x>=.25&&y>=.25&&x<=N-.25&&y<=N-.25)return aPassT(u.type,x,y);return w0(u,x,y)}}

// carcaça de animal abatido na água vai para a margem mais próxima (para os aldeões alcançarem)
{const a0=addRes;addRes=function(k,x,y,amt){if(k==='carcass'&&G&&G.map&&(tileAt(x,y)===4)){const q=landNear(x,y,4);if(q){x=q.x;y=q.y}}return a0(k,x,y,amt)}}
// focas: água costeira até 4 casas da terra (antes só a primeira faixa), praia, costão e gelo marinho
{const sO=spotOK;spotOK=function(type,x,y,self,loose){const t=tileAt(x,y);
 if(type==='foca'){const i=(y|0)*N+(x|0);if(!(((t===4||t===9)&&(!G.map.wd||G.map.wd[i]<=4))||((t===3||t===7||t===0||t===8)&&nearWater(x,y,1.6))))return false;if(!aFreeT(type,x,y))return false;const rs=G.resAt[i];if(rs&&rs.k!=='carcass')return false;return true}
 if(type==='ursopolar'&&!(t===8||t===3||t===7||t===5)&&MAPID==='krikwal')return false;
 if(type==='raposaart'&&MAPID==='krikwal'&&!(t===5||t===7||t===8||t===2))return false;
 return sO(type,x,y,self,loose)}}
// ---------- 2) bônus de mapa (iguais para todos) ----------
function mapGatherMul(u){if(!G)return 1;const r=u.gres;
 if(MAPID==='avalon'&&r&&r.k==='fish'&&r.river)return 1.10;
 if(MAPID==='shadar'&&u.st==='farm'&&u.gb&&farmFertile(u.gb))return 1.15;return 1}
function farmFertile(b){if(MAPID!=='shadar'||!G||!G.map)return false;const s=(BT[b.type]&&BT[b.type].s)||2;let n=0,f=0;for(let y=Math.floor(b.y-s/2);y<b.y+s/2;y++)for(let x=Math.floor(b.x-s/2);x<b.x+s/2;x++){if(!inMap(x,y))continue;n++;if(G.map.tile[y*N+x]===0)f++}return n>0&&f/n>=.5}
{const g0=gatherRate;gatherRate=function(u,k){return g0(u,k)*mapGatherMul(u)}}
{const b0=boatRate;boatRate=function(u){return b0(u)*mapGatherMul(u)}}
{const m0=gatherBonusMul;gatherBonusMul=function(u){return Math.min(3,m0(u)*mapGatherMul(u))}}
// turfa alagada do Black Marsh desacelera tropas e aldeões (animais do pântano são adaptados)
{const s0=stat;stat=function(u,k){let v=s0(u,k);if(k==='spd'&&MAPID==='avalon'&&G&&u.cls!=='animal'&&u.cls!=='boat'&&!UT[u.type].fly&&tileAt(u.x,u.y)===8)v*=.72;return v}}
// ---------- 3) Black Marsh (substitui Avalon; sem árvores sagradas) ----------
Object.assign(MAPS.avalon,{n:'Black Marsh',sub:'Turfeiras siberianas · lagos e cristas firmes',ic:'🌫️',
 d:'Inspirado no Pântano de Vasyugan (Sibéria): turfeiras de musgo alagadas, centenas de poças escuras, ilhas de turfa com pinheiros anões (ryams) e um rio largo margeado de taiga. A turfa alagada deixa tropas e aldeões 28% mais lentos; cristas de terra firme e vaus são as passagens disputadas. Alces, renas, lontras, castores, patos e rãs; ursos, linces, glutões e lobos são raros. Peixe farto só no rio — as poças ácidas quase não têm.',
 tags:['★ Pesca de rio +10%','Turfa alagada lenta','Cristas e vaus disputados'],edge:[10,16,14]});
MAP_STRONG.avalon={txt:'+10% na coleta de peixe nos rios (as poças de turfa não contam)',tag:'★ Pesca de rio +10%',mul:{}};
function bmRiver(S,X_,Y_){const sm=X_+Y_,d=Math.abs(X_-Y_),rc=96+6*Math.sin(d*.11+S%5)+2*Math.sin(d*.31);return{sm,d,rc,dr:Math.abs(sm-rc)}}
genMapAvalon=function(S){const tile=new Uint8Array(N*N),riv=new Uint8Array(N*N);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X_=x/MK,Y_=y/MK,a=Math.min(X_,Y_),b=Math.max(X_,Y_),i=y*N+x;
  const wet=fbm(a*.08,b*.08,S)*.7+fbm(a*.21,b*.21,S+7)*.3,ry=fbm(a*.06,b*.06,S+19);let t=8;
  if(wet>.6)t=4;else if(ry>.62)t=1;else if(wet<.4)t=0;
  const cr=Math.abs(fbm(a*.05,b*.05,S+33)-.5);if(cr<.024&&t!==4)t=2;
  const R0=bmRiver(S,X_,Y_);if(R0.dr<2.2){t=4;riv[i]=1}else if(R0.dr<4.8&&(t===8||t===0))t=1;
  if(R0.d<1.5&&R0.sm<R0.rc-2&&R0.sm>14){t=4;riv[i]=1}
  if(X_<3||Y_<3||X_>93||Y_>93){if(t===4)t=8}
  tile[i]=t}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!riv[i])continue;const R0=bmRiver(S,x/MK,y/MK);if((R0.dr<2.6&&[18,42,68].some(f=>Math.abs(R0.d-f)<1.7))||(R0.d<2&&[34,64].some(f=>Math.abs(R0.sm-f)<1.5)))tile[i]=9}
 const m=mapFinish(tile,-1);m.river=riv;return m};
populateAvalon=function(){const{farBase,spawnA,feat,shoreW,fishAt}=mapPopTools();const T=(x,y)=>tileAt(x,y);swapAnimals('deer','rena');swapAnimals('rabbit','lebre');swapAnimals('peacock','pato');
 feat((x,y)=>T(x,y)===1&&farBase(x,y,9),(x,y)=>placeForest(x,y,ri(10,20),ri(2,3)),20);
 feat((x,y)=>T(x,y)===1&&nearWater(x,y,3)&&farBase(x,y,9),(x,y)=>placeForest(x,y,ri(14,24),3),8);
 feat((x,y)=>[0,2].includes(T(x,y))&&farBase(x,y,14),(x,y)=>{placeGold(x,y,1800);placeGold(x+1,y,1800)},3);
 feat((x,y)=>[0,2].includes(T(x,y))&&farBase(x,y,14),(x,y)=>{placeStone(x,y,1700);placeStone(x+1,y,1700)},2);
 feat((x,y)=>[0,1,2].includes(T(x,y))&&farBase(x,y,14),(x,y)=>{placeIron(x,y,1800);placeIron(x+1,y,1800)},3);
 feat((x,y)=>(T(x,y)===8||T(x,y)===0)&&farBase(x,y,10),(x,y)=>placeBerries(x,y,5),4);
 const rv=G.map.river;feat((x,y)=>T(x,y)===4&&rv&&rv[y*N+x]&&nearLand(x,y),fishAt,28);feat((x,y)=>T(x,y)===4&&rv&&!rv[y*N+x],fishAt,3);
 for(const r of G.res)if(r.k==='fish'&&rv&&rv[(r.y|0)*N+(r.x|0)])r.river=1;
 feat((x,y)=>[8,0,1].includes(T(x,y))&&farBase(x,y,11),(x,y)=>spawnA('alce',x,y,R()<.6?1:2,2),3);
 feat((x,y)=>[8,0].includes(T(x,y))&&farBase(x,y,12),(x,y)=>spawnA('rena',x,y,ri(4,7),3),1.5);
 feat((x,y)=>[0,1].includes(T(x,y))&&farBase(x,y,9),(x,y)=>spawnA('lebre',x,y,ri(1,2),2),3);
 feat((x,y)=>T(x,y)===1&&farBase(x,y,18),(x,y)=>spawnA('bear',x,y,1,.5),1);
 feat((x,y)=>T(x,y)===1&&farBase(x,y,18),(x,y)=>spawnA('lince',x,y,1,.5),.9);
 feat((x,y)=>[1,2].includes(T(x,y))&&farBase(x,y,20),(x,y)=>spawnA('glutao',x,y,1,.5),.6);
 feat((x,y)=>[0,1].includes(T(x,y))&&farBase(x,y,24),(x,y)=>spawnA('wolf',x,y,ri(3,4),2),.7);
 feat((x,y)=>T(x,y)===1&&nearWater(x,y,3)&&farBase(x,y,16),(x,y)=>spawnA('boar',x,y,ri(2,3),2),.9);
 feat((x,y)=>[1,3,0].includes(T(x,y))&&rv&&nearRiv(x,y,2)&&farBase(x,y,10),(x,y)=>spawnA('lontra',x,y,1,1),4);
 feat((x,y)=>[1,0].includes(T(x,y))&&rv&&nearRiv(x,y,2)&&farBase(x,y,12),(x,y)=>spawnA('castor',x,y,ri(1,2),1),1.6);
 feat((x,y)=>T(x,y)===4&&nearLand(x,y)&&farBase(x,y,8),(x,y)=>spawnA('pato',x,y,ri(3,5),2),1.6);
 feat((x,y)=>T(x,y)===8&&nearWater(x,y,1.5)&&farBase(x,y,7),(x,y)=>spawnA('sapo',x,y,ri(2,3),1.5),2);
 function nearRiv(x,y,r){for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++)if(inMap(xx,yy)&&rv[yy*N+xx])return true;return false}
 mapDeco((t,x,y,r)=>{if(t===8&&r<.2)G.deco.push({k:'reed',x:x+.3+h2(x,y,6)*.4,y:y+.5,sc:1,v:0});else if((t===0||t===1||t===2)&&r>.985&&!G.resAt[y*N+x])G.deco.push({k:'mush',x:x+.5,y:y+.5,sc:.8+h2(x,y,7)*.5,v:(h2(x,y,8)*3)|0})});
 validateWildlife()};
sacList=function(){return null};aiSacred=function(){};
{const st=document.createElement('style');st.textContent='#sacP{display:none!important}';document.head.appendChild(st)}
{const nN=natName;natName=function(r){if(MAPID==='avalon'){if(r.k==='tree'){const v=r.v%4;return v===0?'Salgueiro':v===1?'Amieiro':v===2?'Bétula-pubescente':'Pinheiro-silvestre (ryam)'}if(r.k==='bush')return'Oxicoco, amora-ártica e mirtilo';if(r.k==='fish')return r.river?'Cardume de lúcios, idos e percas (rio: +10%)':'Carássios de poça (água ácida)'}
 if(MAPID==='shadar'){if(r.k==='tree'){const t=tileAt(r.x,r.y);if(t===5||t===3)return'Tamareira';const v=r.v%4;return v===2?'Baobá':v===3?'Arbusto de acácia':'Acácia-guarda-chuva'}if(r.k==='bush')return'Frutos de baobá e marula';if(r.k==='fish')return'Cardume de tilápias e percas-do-nilo'}
 if(MAPID==='valera'){if(r.k==='tree'){const v=r.v%4;return v===0?'Jequitibá':v===1?'Ipê':v===2?'Cedro-rosa':'Palmeira-juçara'}if(r.k==='bush'){const v=(r.id||0)%4;return['Jabuticabeira','Pitangueira','Araçazeiro','Grumixameira'][v]}if(r.k==='fish')return'Cardume de lambaris e traíras'}
 return nN(r)}}
// ---------- 4) Shadar Logoth ----------
function genMapShadar(S){const tile=new Uint8Array(N*N);
 const oases=[[16,46],[30,62],[12,30]];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X_=x/MK,Y_=y/MK,a=Math.min(X_,Y_),b=Math.max(X_,Y_),i=y*N+x,sm=X_+Y_,ad=Math.abs(X_-Y_);
  const grad=sm+(fbm(a*.06,b*.06,S)-.5)*28;let t=grad<72?5:grad<100?2:1;
  if(t===5){const rr=fbm(a*.12,b*.12,S+5);if(rr>.68&&ad>24)t=7;if(rr>.79&&ad>32)t=6}
  if(t===1&&fbm(a*.15,b*.15,S+8)>.79&&ad>16)t=7;
  const rw=2.1+(grad>100?.7:0),fw=rw+3.4+fbm(sm*.12,1,S+9)*2.2;
  if(ad<rw)t=4;else if(ad<rw+.9)t=3;else if(ad<fw)t=0;
  if(grad>112&&ad>=rw&&ad<rw+1.8&&fbm(a*.3,b*.3,S+11)>.52)t=8;
  for(const[ox,oy]of oases){const dd=Math.min(hyp(a-ox,b-oy),99)+(fbm(a*.4,b*.4,S+2)-.5)*1.2;if(dd<1.9)t=4;else if(dd<2.8)t=3;else if(dd<5)t=0}
  tile[i]=t}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(tile[i]!==4)continue;const sm=(x+y)/MK,ad=Math.abs(x-y)/MK;if(ad<3.2&&[40,96,150].some(f=>Math.abs(sm-f)<1.6))tile[i]=9}
 const fert=new Uint8Array(N*N);for(let i=0;i<N*N;i++)fert[i]=tile[i]===0?1:0;
 const m=mapFinish(tile,5);for(let i=0;i<N*N;i++)if(m.tile[i]===0&&!fert[i])m.tile[i]=1;return m}
function savTreeSpr(v){const PI=Math.PI;v=((v%4)+4)%4;return sprite('treesav'+v,64,84,(x,w,h)=>{const cx=w/2,by=h-8;softShadow(x,cx+6,by,v===2?16:20,6,.3);
 if(v===2){pth(x,[[cx-8,by],[cx-7,by-30],[cx-9,by-46],[cx-3,by-48],[cx,by-40],[cx+4,by-49],[cx+9,by-46],[cx+7,by-30],[cx+8,by]]);fst(x,lg(x,cx-9,0,cx+9,0,['#b8a088','#8a7058','#5a4836']),1.2);
  for(let i=0;i<6;i++){const a=-PI*.9+i*.36;CK.line2(x,'#6a5440',1.6,[[cx,by-46],[cx+Math.cos(a)*14,by-46+Math.sin(a)*10]]);furEll(x,cx+Math.cos(a)*15,by-47+Math.sin(a)*10,3.4,2.4,6,.4,0);fst(x,'#6a8a3a',.5)}}
 else if(v===3){for(let i=0;i<5;i++){CK.line2(x,'#5a4030',1.2,[[cx,by],[cx-10+i*5,by-14-(i%2)*4]])}furEll(x,cx,by-16,13,6,12,.35,0);fst(x,rg(x,cx-2,by-19,14,['#a8b060','#7a8a3a','#4a5a24']),1)}
 else{const lean=v?5:-4;CK.line2(x,'#5a4030',2.6,[[cx,by],[cx+lean*.4,by-24],[cx+lean,by-40]]);CK.line2(x,'#5a4030',1.6,[[cx+lean*.4,by-24],[cx-10,by-36]]);CK.line2(x,'#5a4030',1.4,[[cx+lean*.6,by-30],[cx+14,by-38]]);
  ell(x,cx+lean*.5,by-44,25,7.4);fst(x,lg(x,0,by-52,0,by-38,['#a8b85a','#7a8c3a','#4e5e26']),1.1);furEll(x,cx+lean*.5,by-47,21,4.2,16,.3,0);fst(x,'rgba(190,200,110,.55)',0)}})}
{const tS=treeSpr;treeSpr=function(v){if(MAPID==='shadar')return savTreeSpr(v);if(MAPID==='valera'&&((v%4)+4)%4===3)return palmSpr(1);return tS(v)}}
function populateShadar(P){const{farBase,spawnA,feat,shoreW,fishAt}=P;const T=(x,y)=>tileAt(x,y),sm=(x,y)=>(x+y)/MK;swapAnimals('deer','gazelle');swapAnimals('rabbit','gazelle');swapAnimals('peacock','avestruz');
 feat((x,y)=>T(x,y)===3&&sm(x,y)<74&&farBase(x,y,7),(x,y)=>placeForest(x,y,ri(4,7),1.6),10);
 feat((x,y)=>T(x,y)===1&&farBase(x,y,9),(x,y)=>placeForest(x,y,ri(3,7),3),24);
 feat((x,y)=>T(x,y)===2&&farBase(x,y,9),(x,y)=>placeForest(x,y,ri(2,4),2.5),10);
 feat((x,y)=>T(x,y)===0&&sm(x,y)>100&&farBase(x,y,9),(x,y)=>placeForest(x,y,ri(4,8),2),5);
 feat((x,y)=>T(x,y)===7&&T(x+1,y)===7&&farBase(x,y,14),(x,y)=>{placeGold(x,y,2600);placeGold(x+1,y,2600)},4);
 feat((x,y)=>T(x,y)===7&&farBase(x,y,14),(x,y)=>{placeStone(x,y,2000);placeStone(x,y+1,2000)},3);
 feat((x,y)=>[2,1].includes(T(x,y))&&farBase(x,y,14),(x,y)=>{placeIron(x,y,1800);placeIron(x+1,y,1800)},3);
 feat((x,y)=>T(x,y)===5&&farBase(x,y,14),(x,y)=>{placeStone(x,y,1600);placeStone(x+1,y,1600)},2);
 feat((x,y)=>T(x,y)===1&&farBase(x,y,11),(x,y)=>placeBerries(x,y,5),4);
 feat((x,y)=>T(x,y)===4&&nearLand(x,y)&&farBase(x,y,6),fishAt,30);
 feat((x,y)=>[5,2].includes(T(x,y))&&sm(x,y)<100&&farBase(x,y,10),(x,y)=>spawnA('gazelle',x,y,ri(2,5),3),2);
 feat((x,y)=>[2,1].includes(T(x,y))&&farBase(x,y,11),(x,y)=>spawnA('avestruz',x,y,ri(3,5),3),1.5);
 feat((x,y)=>T(x,y)===1&&sm(x,y)>104&&farBase(x,y,12),(x,y)=>spawnA('zebra',x,y,ri(4,7),3),2);
 feat((x,y)=>T(x,y)===1&&sm(x,y)>104&&farBase(x,y,12),(x,y)=>spawnA('gazelle',x,y,ri(3,6),3),1);
 feat((x,y)=>T(x,y)===1&&sm(x,y)>108&&farBase(x,y,14),(x,y)=>spawnA('girafa',x,y,ri(2,4),3),1.2);
 feat((x,y)=>[1,0].includes(T(x,y))&&sm(x,y)>112&&farBase(x,y,18),(x,y)=>spawnA('elefanteaf',x,y,ri(3,5),3),.8);
 feat((x,y)=>T(x,y)===1&&sm(x,y)>116&&farBase(x,y,26),(x,y)=>spawnA('leaoaf',x,y,ri(2,3),2),.5);
 feat((x,y)=>[1,2].includes(T(x,y))&&sm(x,y)>100&&farBase(x,y,22),(x,y)=>spawnA('hiena',x,y,ri(3,4),2),.7);
 feat((x,y)=>T(x,y)===4&&sm(x,y)>106&&farBase(x,y,14),(x,y)=>spawnA('hippo',x,y,ri(2,3),1.5),1.2);
 feat((x,y)=>(T(x,y)===4||T(x,y)===3)&&sm(x,y)>84&&farBase(x,y,12),(x,y)=>spawnA('crocnilo',x,y,1,1),3);
 feat((x,y)=>T(x,y)===8&&farBase(x,y,8),(x,y)=>spawnA('pato',x,y,ri(3,5),2),1.2);
 mapDeco((t,x,y,r)=>{if(t===8&&r<.3)G.deco.push({k:'reed',x:x+.3+h2(x,y,6)*.4,y:y+.5,sc:1.1,v:0});else if(t===7&&r<.08)G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.7+h2(x,y,5)*.6,v:0});else if(t===1&&r<.012&&(x+y)/MK>104)G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.6,v:0})});
 for(let k=0;k<4;k++){const s=halfSpot((x,y)=>T(x,y)===5&&farBase(x,y,12));if(!s)continue;for(const[px,py]of[[s.x,s.y],[s.y,s.x]])for(let j=0;j<4;j++)G.deco.push({k:'ruina',x:px+.5+(j%2)*1.4,y:py+.5+(j>>1)*1.2,sc:.9+h2(px,j,3)*.3,v:j%3})}
 validateWildlife()}
Conteudo.mapa('shadar',{n:'Shadar Logoth',sub:'Deserto egípcio → savana africana · rio fértil',ic:'🏜️',
 d:'Um gradiente real de norte a sul: dunas e cascalho do deserto egípcio (gazelas-dorcas, oásis com tamareiras, minas de ouro nas rochas), o Sahel de acácias espaçadas e a savana com baobás. Um rio ao estilo do Nilo corta o mapa com várzea verde e pântanos de papiro; oásis isolados são as outras terras férteis. Elefantes, girafas, zebras, avestruzes e leões só na savana; crocodilos-do-nilo e hipopótamos no rio.',
 tags:['★ Fazendas em várzea/oásis +15%','Deserto e savana','Rio com vaus'],edge:[14,12,8],gen:(S,fin)=>genMapShadar(S),populate:populateShadar,
 prevPal:[[88,160,70],[196,176,98],[186,150,104],[224,206,156],[70,130,150],[232,204,140],[136,118,98],[176,150,118],[96,132,70],[180,176,140]]});
MAP_STRONG.shadar={txt:'fazendas construídas na várzea do rio ou nos oásis (chão verde demarcado) produzem +15%',tag:'★ Fazendas em várzea/oásis +15%',mul:{}};
MM_COLS.shadar=['#4ea044','#c4b060','#ba9668','#e0ce9c','#468296','#e8cc8c','#887662','#b09676','#608446','#b4b08c'];
TERRAIN_THEME.shadar={pal:[[86,150,62],[192,172,96],[182,148,102],[222,204,154],[70,130,150],[234,206,142],[136,118,98],[176,150,118],[96,130,68],[180,176,140]],
 rock:[168,142,112],lit:[150,130,70],dirt:[178,144,98],shore:[222,204,154],wet:[150,140,96],gk:[1.12,1.08,.8],gkSkip:[0],palT:{1:[194,176,104]},
 water:(dep,nz)=>{const f=clamp(dep/5,0,1);return[86-f*40+nz*8,140-f*50+nz*10,140-f*30+nz*10]},wmin:[26,60,80],shallow:[30,28,18]};
// ---------- 5) Val'era vira Mata Atlântica: sem deserto, mais floresta, riachos e frutas nativas ----------
Object.assign(MAPS.valera,{sub:'Mata Atlântica · floresta densa, rios e serra',d:'Inspirado na Mata Atlântica: floresta densa de várias camadas, mata ciliar ao longo dos rios e riachos, lagos e serras rochosas. Muitas frutas nativas (jabuticaba, pitanga, araçá, grumixama). Capivaras e antas na beira d’água, queixadas em bandos, veados-mateiros, bugios e tucanos; onça-pintada, jaguatirica e suçuarana são raras. Jacarés-de-papo-amarelo nos rios.'});
{const g0=genMap;genMap=function(S){const m=g0(S);if(MAPID!=='valera'||!m||!m.tile)return m;const T=m.tile;
 const rc=d=>{const a=Math.abs(d);return 58+5*Math.sin(a*.09+S%7)+2.5*Math.sin(a*.23+1)};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,X_=x/MK,Y_=y/MK,sm=X_+Y_,d=X_-Y_;if(T[i]===5)T[i]=1;else if(T[i]===3&&sm<rc(d)-2.6)T[i]=0;
  if(Math.abs(d)<1.3&&sm>10&&sm<rc(d)-2&&T[i]!==6){T[i]=Math.abs(sm-34)<1.3?9:4;m.block[i]=T[i]===4?1:0;m.wblock[i]=0;m.wd[i]=T[i]===9?.6:1}}
 return m}}
function populateMata(){const P=mapPopTools(),{farBase,spawnA,feat,shoreW,fishAt}=P;const T=(x,y)=>tileAt(x,y);swapAnimals('deer','veado');swapAnimals('rabbit','capivara');swapAnimals('peacock','tucano');
 feat((x,y)=>[0,1,2].includes(T(x,y))&&farBase(x,y,10),(x,y)=>placeForest(x,y,ri(28,46),ri(3,5)),26);
 const dense=[];feat((x,y)=>[0,1].includes(T(x,y))&&farBase(x,y,15),(x,y)=>{placeForest(x,y,ri(50,66),5);dense.push({x,y})},4);
 feat((x,y)=>[0,1].includes(T(x,y))&&nearWater(x,y,2)&&farBase(x,y,8),(x,y)=>placeForest(x,y,ri(8,14),2),10);
 feat((x,y)=>T(x,y)===7,(x,y)=>placeForest(x,y,ri(6,12),2.2),5);
 feat((x,y)=>[0,2].includes(T(x,y))&&farBase(x,y,14)&&x+y>70*MK,(x,y)=>{placeGold(x,y,1800);placeGold(x+1,y,1800)},3);
 const rockyGold=[];feat((x,y)=>T(x,y)===7&&T(x+1,y)===7,(x,y)=>{placeGold(x,y,2600);placeGold(x+1,y,2600);rockyGold.push({x,y})},3);
 feat((x,y)=>T(x,y)===7,(x,y)=>{placeStone(x,y,2000);placeStone(x,y+1,2000)},3);
 feat((x,y)=>T(x,y)===7,(x,y)=>{placeIron(x,y,2200);placeIron(x+1,y,2200)},3);
 feat((x,y)=>[0,1,2].includes(T(x,y))&&farBase(x,y,14),(x,y)=>{placeIron(x,y,1600);placeIron(x+1,y,1600)},3);
 feat((x,y)=>[0,1,2].includes(T(x,y))&&farBase(x,y,14),(x,y)=>{placeStone(x,y,1500);placeStone(x+1,y,1500)},3);
 feat((x,y)=>[0,1].includes(T(x,y))&&farBase(x,y,10),(x,y)=>placeBerries(x,y,6),10);
 feat((x,y)=>[0,1].includes(T(x,y))&&farBase(x,y,11),(x,y)=>spawnA('veado',x,y,R()<.7?1:2,2),6);
 feat((x,y)=>[0,1,3].includes(T(x,y))&&nearWater(x,y,2)&&farBase(x,y,10),(x,y)=>spawnA('capivara',x,y,ri(4,7),2.5),2);
 feat((x,y)=>[0,1].includes(T(x,y))&&nearWater(x,y,3)&&farBase(x,y,14),(x,y)=>spawnA('anta',x,y,1,.5),2);
 feat((x,y)=>[0,1].includes(T(x,y))&&farBase(x,y,20),(x,y)=>spawnA('queixada',x,y,ri(5,8),3),.8);
 feat((x,y)=>T(x,y)===1&&farBase(x,y,12),(x,y)=>spawnA('bugio',x,y,ri(3,5),2),2);
 feat((x,y)=>[0,1].includes(T(x,y))&&farBase(x,y,10),(x,y)=>spawnA('tucano',x,y,ri(2,3),2),2.5);
 feat((x,y)=>[0,1].includes(T(x,y))&&farBase(x,y,12),(x,y)=>spawnA('jararaca',x,y,1,.5),4);
 dense.slice(0,2).forEach(d=>{const s=landNear(d.x,d.y,4);if(s){spawnA('onca',s.x+.5,s.y+.5,1,.5);spawnA('onca',s.y+.5,s.x+.5,1,.5)}});
 feat((x,y)=>T(x,y)===1&&farBase(x,y,18),(x,y)=>spawnA('jaguatirica',x,y,1,.5),1.6);
 rockyGold.slice(0,1).forEach(g=>{const s=landNear(g.x+2,g.y+2,3);if(s){spawnA('puma',s.x+.5,s.y+.5,1,.5);spawnA('puma',s.y+.5,s.x+.5,1,.5)}});
 feat((x,y)=>shoreW(x,y)&&!G.resAt[y*N+x],fishAt,24);feat((x,y)=>T(x,y)===4&&!nearLand(x,y),fishAt,6);
 feat((x,y)=>(T(x,y)===4&&nearLand(x,y))||(T(x,y)===3&&nearWater(x,y,1.2)),(x,y)=>spawnA('croc',x,y,1,1),4);
 mapDeco((t,x,y,r)=>{if(t===8&&r<.2)G.deco.push({k:'reed',x:x+.3+h2(x,y,6)*.4,y:y+.5,sc:1,v:0});else if(t===7&&r<.07)G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.7+h2(x,y,5)*.6,v:0});else if((t===0||t===1)&&r>.988&&!G.resAt[y*N+x])G.deco.push({k:'mush',x:x+.5,y:y+.5,sc:.7,v:(h2(x,y,8)*3)|0})});
 validateWildlife()}
{const p0=populateMap;populateMap=function(){if(MAPID==='valera')return populateMata();return p0()}}
// ---------- 6) Krikwal: menos frutas, mais caça variada e banquisa no extremo norte com urso-polar e focas ----------
{const g0=genMapKrik;genMapKrik=function(S){const m=g0(S);const T=m.tile;let ch=0;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,sm=(x+y)/MK;if(sm<164)continue;const n=fbm(x*.18,y*.18,S+71)+fbm(Math.min(x,y)*.18,Math.max(x,y)*.18,S+71)*0;
  const f=fbm(Math.min(x,y)*.2,Math.max(x,y)*.2,S+71);if(sm>174)T[i]=f>.52?8:4;else T[i]=f>.45?8:7;ch++}
 if(ch){for(let i=0;i<N*N;i++){m.block[i]=T[i]===4||T[i]===6?1:0;m.wblock[i]=T[i]===4||T[i]===9?0:1}
  const wd=m.wd,q=[];for(let i=0;i<N*N;i++){if(m.wblock[i]){wd[i]=0;q.push(i)}else wd[i]=99}for(let h=0;h<q.length;h++){const c=q[h],cx=c%N,cy=(c/N)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(!inMap(nx,ny))continue;const ni=ny*N+nx;if(wd[ni]>wd[c]+1){wd[ni]=wd[c]+1;q.push(ni)}}}}
 return m}}
{const p0=populateKrik;populateKrik=function(){p0();const{farBase,spawnA,feat}=mapPopTools();const T=(x,y)=>tileAt(x,y);
 const bush=G.res.filter(r=>r.k==='bush');bush.forEach((r,i)=>{if(i%4!==0)removeRes(r)});
 feat((x,y)=>[0,1,2].includes(T(x,y))&&nearWater(x,y,4)&&farBase(x,y,11),(x,y)=>spawnA('alce',x,y,R()<.6?1:2,2),5);
 feat((x,y)=>[0,1,2,5].includes(T(x,y))&&farBase(x,y,12)&&(x+y)/MK>70,(x,y)=>0,0);
 feat((x,y)=>[5,7,2].includes(T(x,y))&&farBase(x,y,12),(x,y)=>spawnA('raposaart',x,y,ri(1,2),1.5),2.4);
 feat((x,y)=>[0,1].includes(T(x,y))&&farBase(x,y,12),(x,y)=>spawnA('raposa',x,y,1,1),1.4);
 feat((x,y)=>[0,1,2,5].includes(T(x,y))&&farBase(x,y,9),(x,y)=>spawnA('lebre',x,y,ri(1,2),2),3);
 feat((x,y)=>(T(x,y)===8||T(x,y)===7)&&(x+y)/MK>166&&nearWater(x,y,1.6),(x,y)=>spawnA('foca',x,y,ri(2,4),1.5),3);
 feat((x,y)=>T(x,y)===8&&(x+y)/MK>170&&farBase(x,y,30),(x,y)=>spawnA('ursopolar',x,y,1,.5),.7);
 validateWildlife()}}
// ---------- 7) Hamesfell: lontras na costa rochosa com água doce e papagaios-do-mar nas falésias ----------
{const p0=populateHam;populateHam=function(){p0();const{farBase,spawnA,feat}=mapPopTools();const T=(x,y)=>tileAt(x,y);
 feat((x,y)=>(T(x,y)===7||T(x,y)===3)&&nearWater(x,y,1.4)&&farBase(x,y,12),(x,y)=>spawnA('lontra',x,y,1,1),3);
 feat((x,y)=>T(x,y)===7&&nearWater(x,y,1.6)&&farBase(x,y,14),(x,y)=>spawnA('papagaiomar',x,y,ri(4,7),2),1.5);
 validateWildlife()}}
// ---------- 8) interface: bônus do mapa visível ----------
{const r0=renderPanel;renderPanel=function(){r0();try{if(!G||!sel.length)return;const info=$('#info');if(!info)return;const b=sel[0];let t='';
 if(MAPID==='shadar'&&b.type==='farm'&&BT.farm)t=farmFertile(b)?'🌿 Região fértil (várzea/oásis): +15% de comida':'Fora da região fértil: sem bônus de mapa';
 else if(MAPID==='avalon'&&b.gres&&b.gres.k==='fish')t=b.gres.river?'🎣 Pesca de rio: +10% (Black Marsh)':'Poça de turfa: sem bônus de mapa';
 else if(MAPID==='shadar'&&b.st==='farm'&&b.gb)t=farmFertile(b.gb)?'🌿 Fazenda em região fértil: +15%':'';
 if(t&&!info.querySelector('.mapb')){const d=document.createElement('div');d.className='sub mapb';d.style.color='#b8e08a';d.textContent=t;info.appendChild(d)}}catch(e){}}}
{const r0=renderPanel;renderPanel=function(){r0();try{if(!sel.length&&selRes&&selRes.k==='fish'&&MAPID==='avalon'){const info=$('#info');if(info&&!info.querySelector('.mapb')){const d=document.createElement('div');d.className='sub mapb';d.style.color='#b8e08a';d.textContent=selRes.river?'🎣 Pesca de rio: +10% (Black Marsh)':'Poça de turfa: sem bônus';info.appendChild(d)}}}catch(e){}}}
MAPS.valera.tags=['Floresta densa','Rios, lagos e vaus','Frutas nativas fartas'];
// validação final das bases depois de todas as transformações de terreno (vale para todos os mapas)
{const gT=genMap;genMap=function(S){let m=gT(S);if(!G||!G.bases||G.bases.length!==2||G.net||!m||!m.tile)return m;
 for(let t=0;t<16&&!basesOk(m,G.bases);t++){G.bases=rollBases({});m=gT(S)}if(!basesOk(m,G.bases)){G.bases=window.__rollCorner({});m=gT(S)}return m}}

// serras da Mata Atlântica: sem neve, encostas cobertas de mata
{const pk=peakSpr;peakSpr=function(v){if(MAPID!=='valera')return pk(v);const base=pk(v);return sprite('peaksMA'+v,base.w,base.h,(x,w,h)=>{x.drawImage(base.c,0,0,w,h);x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(74,112,58,.92)');g.addColorStop(.55,'rgba(64,104,52,.8)');g.addColorStop(1,'rgba(52,86,42,.55)');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over'})}}

// ================= p93: população exata, descarte de barcos, dicas dos poderes e cadeia alimentar =================
// 1) População: recontada a cada quadro a partir das unidades vivas (fim de vagas presas, duplicadas ou negativas)
function popRecount(){if(!G||!G.P)return;const c={};for(const p of G.P)if(p&&p.id!==undefined)c[p.id]=0;
 for(const u of G.units){if(u.dead||c[u.team]===undefined)continue;c[u.team]+=UT[u.type].pop||0}
 for(const p of G.P){if(!p||c[p.id]===undefined)continue;if(netGuest()&&p.id!==ME)continue;p.pop=Math.max(0,c[p.id])}}
{const u0=update;update=function(dt){u0(dt);try{popRecount()}catch(e){}}}
// 2) Descartar barco: some sem gerar morte em combate, abate, favor de sacrifício ou recompensa
function discardUnits(L){let n=0;for(const u of L){if(!u||u.dead||u.team!==ME||u.cls!=='boat'||u.discarding)continue;
 if(netGuest()&&!NET.applying){u.discarding=true;netSend({t:'CMD',c:'DISCARD',ids:[u.id]});n++;continue}discardNow(u);n++}if(n){sel=sel.filter(u=>!u.dead&&!u.discarding);popRecount();renderPanel();renderTop&&renderTop()}return n}
function discardNow(u){if(!u||u.dead)return;u.discarding=true;u.dead=true;u.hp=0;u.carry=null;G.fx.push({k:'poof',x:u.x,y:u.y,t:G.t});popRecount()}
{const r0=renderPanel;renderPanel=function(){r0();try{if(!G||!sel.length||!sel.every(u=>u.cls==='boat'&&u.team===ME&&!u.dead))return;if(document.querySelector('#bDiscard'))return;const ref=document.querySelector('[data-c="stop"]'),info=ref?ref.parentNode:$('#info');if(!info)return;
 const b=document.createElement('button');b.id='bDiscard';b.className=ref?ref.className:'cmd';const lbl=t=>{b.innerHTML=ref?ref.innerHTML.replace(/✋/,'🗑').replace(/Parar/,t):'🗑 '+t};lbl('Descartar');b.title='Remove o(s) barco(s) da partida e libera a população. Não devolve recursos.';
 let arm=0;b.onclick=()=>{if(!arm){arm=1;lbl('Confirmar?');setTimeout(()=>{arm=0;if(b.isConnected)lbl('Descartar')},3000);return}arm=0;const n=discardUnits(sel.slice());msg(n?'🗑 '+n+' barco(s) descartado(s). População liberada.':'Nada a descartar.',n?'g':'b')};info.appendChild(b)}catch(e){}}}
// 3) HUD dos poderes: dica completa (nome, descrição, custo, recarga, disponibilidade); passivas não parecem clicáveis
{const st=document.createElement('style');st.textContent='#pw button.ab.pass{opacity:.78;cursor:help;filter:saturate(.8)}#pw button.ab.pass em.rc{display:none}#pw{max-height:calc(100vh - 230px);overflow-y:auto;scrollbar-width:thin}';document.head.appendChild(st)}
{const r0=renderPowers;renderPowers=function(){r0();try{if(!G)return;const p=G.P[ME];
 document.querySelectorAll('#pw [data-pw]').forEach(b=>{const w=p.powers[+b.dataset.pw];if(!w)return;const g=GODS[w.god],c=powerCostNow(w),free=powerFree(w);
  b.title=g.pn+' ('+g.n+')\n'+(POWERS[w.k].d||'')+'\nCusto: '+(free?'grátis no primeiro uso; depois '+powerCost(w.k)+' de Favor':c+' de Favor')+'\n'+(p.fav>=c?'Disponível — clique para usar':'Indisponível: faltam '+Math.ceil(c-p.fav)+' de Favor')});
 document.querySelectorAll('#pw [data-ab]').forEach(b=>{const i=+b.dataset.ab,a=(GODS[p.major].abil||[])[i];if(!a)return;const un=a.lv<=p.wl,rd=!p.acd[i]||p.acd[i]<=G.t;
  b.classList.toggle('pass',!a.act&&un);b.title=a.n+' — habilidade de '+GODS[p.major].n+'\n'+(a.d||'')+'\n'+(!un?'Bloqueada: chegue ao nível '+a.lv+' de adoração':!a.act?'Passiva: sempre ativa, não precisa clicar':'Recarga: '+a.cd+' s · '+(rd?'Pronta — clique e escolha o alvo':'recarrega em '+Math.ceil(p.acd[i]-G.t)+' s'))})}catch(e){}}}
// 4) Escolha de criatura: descrição da habilidade da criatura (antes aparecia "undefined")
{const o0=openCreaturePick;openCreaturePick=function(){o0();try{document.querySelectorAll('#godBox [data-cr]').forEach(b=>{const k=b.dataset.cr,m=UT[k],li=b.querySelectorAll('li');const d=(MSK[k]&&MSK[k].desc)||(m.rng?'Ataca à distância':'Combate corpo a corpo');if(li[1]&&/undefined|^Criatura versátil/.test(li[1].textContent))li[1].textContent=d;if(!b.querySelector('.crcost')){const c=document.createElement('li');c.className='crcost';c.textContent='Custo: '+costTxt(m.cost);(li[1]||b).after(c)}})}catch(e){}}}
// 5) Cadeia alimentar: herbívoros procuram comida conforme a dieta; carnívoros comem a carcaça até acabar;
//    carniceiros aproveitam carcaças; predador sem comer por muito tempo enfraquece e morre; só nasce filhote onde há comida.
const DIET={deer:'graze',rena:'graze',gazelle:'graze',zebra:'graze',capivara:'graze',lebre:'graze',rabbit:'graze',camel:'browse',alce:'browse',girafa:'browse',veado:'browse',anta:'browse',elefanteaf:'browse',corca:'browse',
 bugio:'fruit',tucano:'fruit',queixada:'fruit',boar:'fruit',peacock:'fruit',avestruz:'graze',pato:'water',castor:'tree',sapo:'water',hippo:'graze',bear:'fruit',foca:'fish',lontra:'fish',papagaiomar:'fish'};
const SCAV={hiena:1,glutao:1,raposa:1,raposaart:1,ursopolar:1,bear:1,chacais:1,wolf:1,leaoaf:1,onca:1,croc:1,crocnilo:1};
function foodSpot(u,diet){const T=G.map.tile;for(let k=0;k<26;k++){const a=R()*6.283,r=1+R()*9,x=u.x+Math.cos(a)*r,y=u.y+Math.sin(a)*r;if(!inMap(x,y))continue;const t=T[(y|0)*N+(x|0)];
  if(diet==='graze'&&!([0,1,2,5,8].includes(t)))continue;if(diet==='browse'&&!G.res.some(q=>q.k==='tree'&&Math.abs(q.x-x)<2.5&&Math.abs(q.y-y)<2.5))continue;
  if(diet==='fruit'&&!G.res.some(q=>(q.k==='bush'||q.k==='tree')&&Math.abs(q.x-x)<2.5&&Math.abs(q.y-y)<2.5))continue;if(diet==='tree'&&!(nearWater(x,y,2)&&G.res.some(q=>q.k==='tree'&&Math.abs(q.x-x)<3&&Math.abs(q.y-y)<3)))continue;
  if((diet==='water'||diet==='fish')&&!nearWater(x,y,1.5))continue;if(spotOK(u.type,x,y,u,true))return{x,y}}return null}
{const a0=animalTick0;animalTick0=function(u,dt){const E=ETH[u.type]||ETH.deer,t=UT[u.type];if(u.meal===undefined){u.meal=G.t-R()*60;u.food=40+R()*80}
 const st=u.ast||'graze';
 if(st==='feed'&&u.car){u.meal=G.t;if(u.car.amt>0){u.car.amt-=dt*1.6;if(u.car.amt<=0){u.car.amt=0;try{removeRes(u.car)}catch(e){}u.car=null;u.ast='graze'}}}
 if(st==='forage'){u.fgS=(u.fgS||0)+dt;if(!u.fgEat){const r=aMove(u,u.fg.x,u.fg.y,t.spd*.8,dt);if(r!==0||u.fgS>15){u.fgEat=G.t+6+R()*6;u.pose='g'}}else{u.pose='g';u.moving=false;if(G.t>u.fgEat){u.food=60+R()*80;u.meal=G.t;u.ast='graze';u.pose='';u.fgEat=0;u.fg=null;u.home={x:u.x,y:u.y};u.wg=null}}
  a0.call(this,u,dt);if(u.ast!=='forage'){u.fg=null;u.fgEat=0}else if(u.fgEat)u.pose='g';return}
 if(st==='graze'&&DIET[u.type]&&E.role!=='pred'){u.food-=dt;if(u.food<=0){const s=foodSpot(u,DIET[u.type]);if(s){u.ast='forage';u.fg=s;u.fgS=0;u.fgEat=0}else u.food=20+R()*20}}
 if(st==='graze'&&SCAV[u.type]&&u.hung<=0&&G.t-u.meal>60){const c=G.res.find(r=>r.k==='carcass'&&r.amt>0&&hyp(r.x-u.x,r.y-u.y)<9);if(c){const s=animalSpot(u.type,c.x,c.y,u,true);if(s&&aMove(u,c.x,c.y,t.spd,dt)!==-1){if(hyp(c.x-u.x,c.y-u.y)<1.4){u.ast='feed';u.car=c;u.fdT=G.t+14+R()*10}u.moving=true;return}}}
 if(E.role==='pred'&&G.t-u.meal>420){u.hp-=dt*t.hp/150;if(u.hp<=0){killUnit(u);return}}
 return a0.call(this,u,dt)}}
// nascimentos: a espécie só se reproduz se algum adulto comeu recentemente (predador sem presa não cresce)
{const fp0=faPopTick;faPopTick=function(){if(!G||!FA_POP||FA_POP.g!==G||G.t-FA_POPT<25)return fp0();const hold=[];for(const k in FA_POP.init){const fed=G.units.some(o=>o.type===k&&!o.dead&&G.t-(o.meal===undefined?G.t:o.meal)<240);if(!fed){hold.push([k,FA_POP.init[k]]);FA_POP.init[k]=0}}fp0();for(const[k,v]of hold)FA_POP.init[k]=v}}
// carcaça com comida: predadores e carniceiros de todos os mapas reconhecem as presas novas
ETH.bear.prey=Object.assign({},ETH.bear.prey||{},{alce:.2,veado:.3,rena:.3});if(ETH.lince)ETH.lince.prey=Object.assign({},ETH.lince.prey||{},{lebre:1,rena:.4,veado:.4});if(ETH.glutao)ETH.glutao.prey=Object.assign({},ETH.glutao.prey||{},{lebre:1,rena:.4,castor:.6});if(ETH.puma)ETH.puma.prey=Object.assign({},ETH.puma.prey||{},{veado:1,capivara:.7,queixada:.4});if(ETH.raposa)ETH.raposa.prey=Object.assign({},ETH.raposa.prey||{},{lebre:1,pato:.6,sapo:.5});

// ================= p94: camada estratégica — recursos renováveis, comércio, estações, visão/altura, contra-ataques, formações, dádivas por era, relíquias =================
const isHost=()=>!netGuest();
// ---------- A) recursos renováveis e caça excessiva ----------
{const g0=gatherRate;gatherRate=function(u,k){if(u.gres)u.gres.lastG=G.t;return g0(u,k)}}
{const b0=boatRate;boatRate=function(u){if(u.gres)u.gres.lastG=G.t;return b0(u)}}
{const r0=removeRes;removeRes=function(r){if(G&&r&&(r.k==='bush'||r.k==='fish')&&r.amt<=0&&isHost()){(G.regrow=G.regrow||[]).push({k:r.k,x:Math.floor(r.x),y:Math.floor(r.y),a:r.amt0||r.max||300,t:G.t+240})}return r0(r)}}
function regrowTick(){if(!G||!isHost()||G.t-(G.rgT||0)<5)return;G.rgT=G.t;
 for(const r of G.res){if(r.k!=='bush'&&r.k!=='fish')continue;if(r.amt0===undefined)r.amt0=r.amt;if(r.amt>0&&r.amt<r.amt0&&G.t-(r.lastG||-99)>20)r.amt=Math.min(r.amt0,r.amt+r.amt0*.012)}
 const L=G.regrow||[];for(let i=L.length-1;i>=0;i--){const q=L[i];if(G.t<q.t)continue;const j=q.y*N+q.x;if(G.resAt[j]||G.bldAt[j]){q.t=G.t+30;continue}
  let r=null;if(q.k==='fish'){addFish(q.x,q.y);r=G.resAt[j]}else r=addRes('bush',q.x,q.y,Math.round(q.a*.6));if(r){r.amt=Math.round(q.a*.6);r.amt0=q.a}L.splice(i,1)}}
{const fp=faPopTick;faPopTick=function(){if(!G||!FA_POP||FA_POP.g!==G||G.t-FA_POPT<25)return fp();const c={};for(const u of G.units)if(u.cls==='animal'&&!u.dead)c[u.type]=(c[u.type]||0)+1;const hold=[];
 for(const k in FA_POP.init){if((c[k]||0)<FA_POP.init[k]*.25){hold.push([k,FA_POP.init[k]]);FA_POP.init[k]=0}}fp();for(const[k,v]of hold)FA_POP.init[k]=v}}
// ---------- B) comércio: caravanas entre seus mercados (ou mercado e Centro da Cidade) ----------
UT.caravana=Object.assign({},UT.vil,{n:'Caravana',cls:'trade',ic:'🐫',hp:140,atk:0,rng:0,arm:2,spd:1.25,pop:1,time:22,cost:{f:90,g:60},sight:6,r:.38,age:2,sp:'',d:'Leva mercadorias entre dois mercados seus (ou mercado e Centro da Cidade). Quanto mais longe, mais ouro por viagem. Vulnerável no caminho.'});
NONMIL.trade=1;BT.market.trains=['caravana'];BT.market.d+=' Treina Caravanas: rota comercial automática; rende mais quanto mais distante o destino.';
CK.reg('caravana','quad',{head:'equine',C:['#b89a78','#8a6e50','#4e3c28'],MC:'#3a2a1a',mane:'neck',tail:'tuft',feet:'hoof',L:.9,H:.9,neck:.7,na:40,hs:.9,
 body:(x,F,tc,S,L,D,by)=>{for(const s of[-1,1]){ell(x,s*L*.15,by-D*.5,L*.38,D*.85);fst(x,lg(x,0,by-D*1.4,0,by+D*.4,['#d8b878','#a8844a','#6a4e24']),1)}pth(x,[[-L*.5,by-D*1.3],[L*.5,by-D*1.3],[L*.45,by-D*.9],[-L*.45,by-D*.9]]);fst(x,tc,.6)}});
function tradeRoute(u){const own=G.blds.filter(b=>b.team===u.team&&!b.build&&(b.type==='market'||b.type==='tc')&&!b.dead);const mk=own.filter(b=>b.type==='market');if(!mk.length)return null;
 let A=G.blds.find(b=>b.id===u.trA&&!b.dead&&b.team===u.team);if(!A){A=mk.reduce((a,b)=>hyp(a.x-u.x,a.y-u.y)<hyp(b.x-u.x,b.y-u.y)?a:b);u.trA=A.id}
 let B=G.blds.find(b=>b.id===u.trB&&!b.dead&&b.team===u.team);if(!B||B===A||hyp(B.x-A.x,B.y-A.y)<12){const o=own.filter(b=>b!==A&&hyp(b.x-A.x,b.y-A.y)>=12);if(!o.length)return null;B=o.reduce((a,b)=>hyp(a.x-A.x,a.y-A.y)>hyp(b.x-A.x,b.y-A.y)?a:b);u.trB=B.id}return[A,B]}
function tradeGold(A,B){const d=hyp(A.x-B.x,A.y-B.y);return Math.max(2,Math.round(d*.45+d*d*.009))}
{const t0=unitTick;unitTick=function(u,dt){t0(u,dt);if(u.type!=='caravana'||u.dead||u.hidden||!isHost())return;if(u.goal)return;const R2=tradeRoute(u);if(!R2){u.trIdle=1;return}u.trIdle=0;
 const[A,B]=R2,dest=u.toA?A:B,d=hyp(dest.x-u.x,dest.y-u.y);if(d<dest.s/2+1.8){if(u.trFrom&&u.trFrom!==dest.id&&G.t-(u.trLegT||0)>3){const g=tradeGold(A,B),p=G.P[u.team];p.g+=g;p.stat.g=(p.stat.g||0)+g;G.fx.push({k:'txt',x:u.x,y:u.y,t:G.t,txt:'+'+g+' ouro'})}u.trFrom=dest.id;u.trLegT=G.t;u.toA=!u.toA;return}orderMove(u,dest.x,dest.y,dest.s/2+.6);u.st='move'}}
// ---------- C) estações ----------
const SEASON_LEN=180,SEASONS=['Primavera','Verão','Outono','Inverno'],SEASON_IC=['🌸','☀️','🍂','❄️'];
function seasonIdx(){return G?Math.floor(G.t/SEASON_LEN)%4:0}
function seasonName(){if(MAPID==='shadar')return['Peret (plantio)','Akhet (cheia do rio)','Shemu (colheita)','Seca'][seasonIdx()];return SEASONS[seasonIdx()]}
function seasonTick(){if(!G||!G.map)return;const s=seasonIdx();if(G.seasonS===s)return;const first=G.seasonS===undefined;G.seasonS=s;
 if(!G.fertM&&MAPID==='shadar'){G.fertM=new Uint8Array(N*N);for(let i=0;i<N*N;i++)G.fertM[i]=G.map.tile[i]===0?1:0}
 if(!G.frzL&&(MAPID==='krikwal'||MAPID==='avalon')){const T=G.map.tile,seen=new Uint8Array(N*N);G.frzL=[];for(let i=0;i<N*N;i++){if(T[i]!==4||seen[i])continue;const comp=[i];seen[i]=1;for(let h=0;h<comp.length;h++){const c=comp[h],cx=c%N,cy=(c/N)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const j=ny*N+nx;if(!seen[j]&&T[j]===4){seen[j]=1;comp.push(j)}}}
  const riv=G.map.river;if(comp.length<600&&!(MAPID==='avalon'&&riv&&comp.some(c=>riv[c]))&&!(MAPID==='krikwal'&&comp.some(c=>(c%N+((c/N)|0))/MK>160)))G.frzL.push(...comp)}}
 let changed=false;const T=G.map.tile;
 if(G.frzL&&G.frzL.length){const frz=s===3;for(const i of G.frzL){if(G.bldAt[i])continue;const want=frz?8:4;if(T[i]!==want){T[i]=want;G.map.block[i]=frz?0:1;G.map.wblock[i]=frz?1:0;changed=true}}}
 if(G.fertM){const fl=s===1;for(let i=0;i<N*N;i++){if(!G.fertM[i]||G.bldAt[i])continue;const want=fl?8:0;if(T[i]!==want){T[i]=want;changed=true}}}
 if(changed&&!first){try{buildTerrain()}catch(e){}}
 if(!first){const m={krikwal:['','','','Os lagos congelaram: dá para atravessá-los a pé.'],avalon:['','','','As poças da turfeira congelaram: o pântano fica firme e rápido de cruzar.'],shadar:['','A cheia cobriu a várzea: fazendas na região fértil param até a água baixar.','A água baixou e deixou lodo novo: fazendas na várzea rendem +25% nesta estação.','']}[MAPID];
  msg(SEASON_IC[s]+' '+seasonName()+(m&&m[s]?' — '+m[s]:''),'g');if(m&&s===0&&m[3])msg('🌸 O gelo derreteu: lagos voltaram a ser água.','')}}
{const m0=mapGatherMul;mapGatherMul=function(u){if(MAPID==='shadar'&&u.st==='farm'&&u.gb&&farmFertile(u.gb)){const s=seasonIdx();return s===1?0:s===2?1.25:1.15}return m0(u)}}
{const f0=farmFertile;farmFertile=function(b){if(MAPID!=='shadar'||!G||!G.fertM)return f0(b);const s=(BT[b.type]&&BT[b.type].s)||2;let n=0,f=0;for(let y=Math.floor(b.y-s/2);y<b.y+s/2;y++)for(let x=Math.floor(b.x-s/2);x<b.x+s/2;x++){if(!inMap(x,y))continue;n++;if(G.fertM[y*N+x])f++}return n>0&&f/n>=.5}}
{const s0=stat;stat=function(u,k){let v=s0(u,k);if(!G)return v;
 if(k==='spd'&&MAPID==='avalon'&&seasonIdx()===3&&u.cls!=='animal'&&tileAt(u.x,u.y)===8)v/=.72;
 if(k==='rng'&&v>0&&u.cls!=='animal'&&tileAt(u.x,u.y)===7)v+=1;
 if(u.form&&MILCLS[u.cls]){if(k==='spd')v*=u.form==='linha'?.9:u.form==='cunha'?1.08:1;if(k==='atk')v*=u.form==='cunha'?1.15:u.form==='disp'?.92:1;if(k==='arm')v=Math.max(0,v+(u.form==='linha'?1:u.form==='cunha'?-1:0))}return v}}
// ---------- D) visão, altura e mata que esconde ----------
function sightOf(u){return UT[u.type].sight+(tileAt(u.x,u.y)===7&&u.cls!=='animal'?3:0)}
BT.tower.sight=(BT.tower.sight||8)+3;
function inForest(x,y){let n=0;const cx=x|0,cy=y|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const r=G.resAt[(cy+dy)*N+cx+dx];if(r&&r.k==='tree')n++}return n>=3}
function concealTick(){if(!G||G.t-(G.cnT||0)<.5)return;G.cnT=G.t;for(const u of G.units){if(u.dead||u.hidden||u.cls==='animal'||!inForest(u.x,u.y)){u.hideF=0;continue}
 const near=nearUnits(u.x,u.y,3.5).some(o=>!o.dead&&!o.hidden&&o.cls!=='animal'&&hostile(o.team,u.team));const nb=!near&&G.blds.some(b=>hostile(b.team,u.team)&&Math.abs(b.x-u.x)<b.s/2+3.5&&Math.abs(b.y-u.y)<b.s/2+3.5);u.hideF=near||nb?0:G.t+.75}}
{const v0=visibleTo;visibleTo=function(team,e){if(e&&e.hideF>G.t&&e.team!==team&&team===ME)return false;return v0(team,e)}}
{const a0=acquire;acquire=function(u,r){const tmp=[];for(const o of nearUnits(u.x,u.y,r)){if(o.hideF>G.t&&!o.hidden&&hyp(o.x-u.x,o.y-u.y)>3.5){o.hidden=true;tmp.push(o)}}try{return a0(u,r)}finally{tmp.forEach(o=>o.hidden=false)}}}
// ---------- E) contra-ataques ----------
const CTR={inf:{cav:1.5},cav:{arc:1.5,siege:1.4},arc:{inf:1.35},hero:{myth:2},myth:{inf:1.2,arc:1.2,cav:1.2,vil:1.2}},WEAK={arc:{cav:.75},cav:{inf:.8}};
const CLSN={inf:'Infantaria',cav:'Cavalaria',arc:'Arqueiros',hero:'Heróis',myth:'Míticos',siege:'Cerco',vil:'Aldeões'};
function atkRole(u){return u.cls==='cav'&&UT[u.type].rng>0?'arc':u.cls}
{const d0=dmgMult;dmgMult=function(u,e){let m=d0(u,e);if(u&&e&&!e.s&&u.cls!=='animal'){const a=atkRole(u),c=e.cls;if(CTR[a]&&CTR[a][c])m*=CTR[a][c];if(WEAK[a]&&WEAK[a][c])m*=WEAK[a][c]}return m}}
// ---------- F) formações ----------
{const d0=dmg;dmg=function(e,v,src){if(e&&e.form==='disp'&&(!src||src.cls==='myth'||src.cls==='siege'||src.s||(src.type&&UT[src.type]&&UT[src.type].rng>6)))v*=.6;return d0(e,v,src)}}
function setForm(L,f){let n=0;for(const u of L){if(u.team!==ME||!MILCLS[u.cls]||u.dead)continue;u.form=u.form===f?null:f;n++}if(netGuest()&&n)netSend({t:'CMD',c:'FORM',ids:L.map(u=>u.id),f});return n}
function formLayout(us,x,y){const M=us.filter(u=>MILCLS[u.cls]&&u.form&&!u.tgt&&u.goal);if(M.length<2)return;const f=M[0].form;if(!M.every(u=>u.form===f))return;
 const cx=M.reduce((s,u)=>s+u.x,0)/M.length,cy=M.reduce((s,u)=>s+u.y,0)/M.length;let dx=x-cx,dy=y-cy;const L=hyp(dx,dy)||1;dx/=L;dy/=L;const px=-dy,py=dx,n=M.length;
 M.forEach((u,i)=>{let a=0,b=0;if(f==='linha'){const cols=Math.min(n,Math.ceil(n/2)+2),r=Math.floor(i/cols),c=i%cols;a=(c-(Math.min(cols,n-r*cols)-1)/2)*.95;b=-r*1}
  else if(f==='cunha'){const r=Math.floor((Math.sqrt(8*i+1)-1)/2),c=i-r*(r+1)/2;a=(c-r/2)*1;b=-r*.95}else{const cols=Math.ceil(Math.sqrt(n)),r=Math.floor(i/cols),c=i%cols;a=(c-(cols-1)/2)*1.7;b=-r*1.7}
  const tx=x+px*a+dx*b,ty=y+py*a+dy*b;if(inMap(tx,ty)&&walkable(u,tx,ty))orderMove(u,tx,ty,0)})}
{const c0=cmdUnitsBase;cmdUnitsBase=function(us,x,y,shift,pre){const r=c0(us,x,y,shift,pre);try{if(isHost())formLayout(us,x,y)}catch(e){}return r}}
// ---------- G) dádivas por era (escolha entre duas, exclusivas) ----------
const DOG_MIL=['infAtk','cavAtk','arcAtk','mythAtk','humHp','milSpd','milRate','infArm','siegeAtk'],DOG_ECO=['gather','food','wood','gold','farm','favor','bldHp','unitGold','stone','iron'];
function dogLabel(k,v){const D=MODDEF[k];if(MOD_ADD[k])return(D?D.who+' ':'')+'+'+v+' '+(D?D.what:k);if(k==='unitGold')return'Unidades custam 8% menos ouro';return(D?D.who+' ':'')+'+'+Math.round((v-1)*100)+'% '+(D?D.what:k)}
function dogOptions(p,age){const g=GODS[p.major],keys=new Set();(g.abil||[]).forEach(a=>a.pas&&Object.keys(a.pas).forEach(k=>keys.add(k)));Object.keys(g.pas||{}).forEach(k=>keys.add(k));Object.keys(CIVS[p.civ].bonus||{}).forEach(k=>keys.add(k));
 const used=new Set((p.dog||[]).map(d=>d.k)),pick=(list,off)=>{const pref=list.filter(k=>keys.has(k)&&!used.has(k));const all=list.filter(k=>!used.has(k));const L=pref.length?pref:all;return L[(age+off)%L.length]};
 const a=pick(DOG_MIL,0),b=pick(DOG_ECO,1),va=MOD_ADD[a]?1:1.08,vb=b==='unitGold'?.92:MOD_ADD[b]?1:1.08;
 return[{k:a,v:va,n:'Caminho da Guerra',d:dogLabel(a,va),ic:'⚔'},{k:b,v:vb,n:'Caminho da Prosperidade',d:dogLabel(b,vb),ic:'🌾'}]}
{const r0=recalcPas;recalcPas=function(p){r0(p);try{for(const d of p.dog||[]){if(MOD_ADD[d.k])p.pas[d.k]=(p.pas[d.k]||0)+d.v;else p.pas[d.k]=(p.pas[d.k]||1)*d.v}
 if(G&&G.relics)for(const r of G.relics){if(!r.tb)continue;const b=G.blds.find(x=>x.id===r.tb);if(b&&b.team===p.id){const T=RELIC_T[r.t];p.pas[T.k]=(p.pas[T.k]||1)*T.v}}}catch(e){}}}
function applyDog(p,age,i){p.dog=p.dog||[];if(p.dog.some(d=>d.age===age))return;const o=dogOptions(p,age)[i];if(!o)return;p.dog.push({age,k:o.k,v:o.v,n:o.n,d:o.d});recalcPas(p);if(typeof applyHpBonuses==='function')try{applyHpBonuses(p)}catch(e){}}
function openDog(p,age){const O=dogOptions(p,age);if(!G.net)paused=true;
 $('#godBox').innerHTML='<h1 style="font-size:26px">Dádiva de '+GODS[p.major].n+' — '+(AGES[age]||('Era '+age))+'</h1><p style="text-align:center">Escolha um caminho. A outra opção fica perdida para sempre nesta partida.</p><div class="gods" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">'+O.map((o,i)=>'<button class="god" data-dg="'+i+'"><span class="ic">'+o.ic+'</span><b>'+o.n+'</b><ul><li>'+o.d+'</li><li>Permanente até o fim da partida</li></ul></button>').join('')+'</div>';
 $('#godPick').classList.add('on');$('#godBox').querySelectorAll('[data-dg]').forEach(b=>b.onclick=()=>{const i=+b.dataset.dg;if(netGuest())netSend({t:'CMD',c:'DOGMA',age,i});applyDog(p,age,i);$('#godPick').classList.remove('on');paused=false;msg('✨ '+O[i].n+': '+O[i].d,'g');renderPanel()})}
function dogTick(){if(!G||!G.P)return;for(const p of G.P){if(!p||p.age===undefined)continue;p.dogAsk=p.dogAsk||1;if(p.age<=p.dogAsk)continue;
 if(p.id===ME){if($('#godPick').classList.contains('on'))continue;p.dogAsk=p.age;openDog(p,p.age)}else if(isHost()&&p.ai){p.dogAsk=p.age;applyDog(p,p.age,R()<.5?0:1)}else if(isHost()&&!p.ai&&G.net){p.dogAsk=p.age}}}
// ---------- H) relíquias ----------
const RELIC_T=[{n:'Ânfora de Ambrosia',ic:'🏺',k:'favor',v:1.12,d:'+12% de Favor'},{n:'Machado do Ferreiro Divino',ic:'🪓',k:'wood',v:1.08,d:'+8% de madeira'},{n:'Estandarte Imortal',ic:'🚩',k:'humHp',v:1.08,d:'+8% de vida dos soldados'},
 {n:'Sandálias Aladas',ic:'🪽',k:'milSpd',v:1.05,d:'+5% de velocidade militar'},{n:'Cálice da Colheita',ic:'🏆',k:'food',v:1.08,d:'+8% de comida'},{n:'Lança Sagrada',ic:'🔱',k:'mythAtk',v:1.1,d:'+10% de ataque mítico'}];
function relicMirror(x,y){const a=G.bases[0],b=G.bases[1];if(!a||!b)return{x:y,y:x};const m1={x:a.y,y:a.x},m2={x:N-1-a.y,y:N-1-a.x};const d1=hyp(m1.x-b.x,m1.y-b.y),d2=hyp(m2.x-b.x,m2.y-b.y);return d1<=d2?{x:y,y:x}:{x:N-1-y,y:N-1-x}}
function placeRelics(){G.relics=[];if(!G.bases||G.bases.length<2)return;const tps=[0,1,2,3,4,5].sort(()=>R()-.5).slice(0,3);const ok=(x,y)=>{if(!inMap(x,y)||x<6||y<6||x>N-7||y>N-7)return false;const i=(y|0)*N+(x|0);if(G.map.block[i]||G.resAt[i]||G.bldAt[i]||[4,6,8].includes(G.map.tile[i]))return false;return G.bases.every(b=>hyp(b.x-x,b.y-y)>20)};
 for(let k=0;k<3;k++){for(let t=0;t<400;t++){const x=ri(8,N-9),y=ri(8,N-9);if(!ok(x,y))continue;const m=relicMirror(x,y);if(!ok(m.x,m.y)||hyp(m.x-x,m.y-y)<10)continue;const da=hyp(G.bases[0].x-x,G.bases[0].y-y),db=hyp(G.bases[1].x-x,G.bases[1].y-y);if(Math.abs(da-db)>30)continue;
  if(G.relics.some(r=>hyp(r.x-x,r.y-y)<12))continue;G.relics.push({id:k*2,t:tps[k],x:x+.5,y:y+.5},{id:k*2+1,t:tps[k],x:m.x+.5,y:m.y+.5});break}}}
const RELIC_CARRY=u=>u.cls==='hero'||u.cls==='priest';
function relicTick(){if(!G||!isHost())return;if(!G.relics){placeRelics();return}if(G.t-(G.rlT||0)<.3)return;G.rlT=G.t;const touched=new Set();
 for(const r of G.relics){if(r.tb){const b=G.blds.find(x=>x.id===r.tb);if(!b||b.dead){touched.add(r.tt);r.tb=0;r.x=r.bx;r.y=r.by;msg('🏺 Uma relíquia caiu do templo destruído!','')}continue}
  if(r.c){const u=G.units.find(x=>x.id===r.c);if(!u||u.dead){r.c=0;continue}r.x=u.x;r.y=u.y;const tp=G.blds.filter(b=>b.team===u.team&&b.type==='temple'&&!b.build&&!b.dead);if(!tp.length)continue;const T=tp.reduce((a,b)=>hyp(a.x-u.x,a.y-u.y)<hyp(b.x-u.x,b.y-u.y)?a:b);
   if(hyp(T.x-u.x,T.y-u.y)<T.s/2+1.8){r.c=0;r.tb=T.id;r.tt=u.team;r.bx=T.x+T.s/2+.6;r.by=T.y;touched.add(u.team);u.relic=null;if(u.team===ME)msg('🏺 '+RELIC_T[r.t].n+' guardada no templo: '+RELIC_T[r.t].d,'g')}else if(!u.goal&&!u.path&&!u.tgt){orderMove(u,T.x,T.y,T.s/2+.6);u.st='move'}continue}
  for(const u of nearUnits(r.x,r.y,1.3)){if(u.dead||u.hidden||!RELIC_CARRY(u)||u.relic||G.relics.some(q=>q.c===u.id))continue;r.c=u.id;u.relic=r.id;if(u.team===ME)msg('🏺 '+RELIC_T[r.t].n+' recolhida! Leve-a a um Templo.','g');break}}
 for(const p of G.P){if(!p||!p.ai)continue;for(const u of G.units){if(u.team!==p.id||!RELIC_CARRY(u)||u.dead||u.relic||u.goal||u.tgt||G.relics.some(q=>q.c===u.id))continue;const fr=G.relics.filter(r=>!r.c&&!r.tb);if(!fr.length)break;const r=fr.reduce((a,b)=>hyp(a.x-u.x,a.y-u.y)<hyp(b.x-u.x,b.y-u.y)?a:b);if(hyp(r.x-u.x,r.y-u.y)<30){orderMove(u,r.x,r.y,0);u.st='move'}}}
 for(const t of touched)if(G.P[t])recalcPas(G.P[t])}
function relicItems(items,depthAt){if(!G||!G.relics)return;for(const r of G.relics){if(r.tb)continue;const i=(clamp(r.y|0,0,N-1))*N+clamp(r.x|0,0,N-1);if(!r.c&&!G.exp[i])continue;if(r.c){const u=G.units.find(x=>x.id===r.c);if(!u||(u.team!==ME&&G.vis[i]!==2))continue}items.push([depthAt(r.x,r.y,r.x+r.y+.3),()=>drawRelic(r)])}}
function drawRelic(r){const s=toScreenW(r.x,r.y),T=RELIC_T[r.t],up=r.c?-30:-6,b=Math.sin(G.t*2.5+r.id)*2;X.save();const g=X.createRadialGradient(s.x,s.y+up-8+b,1,s.x,s.y+up-8+b,16);g.addColorStop(0,'rgba(255,230,140,.85)');g.addColorStop(1,'rgba(255,200,60,0)');X.fillStyle=g;X.beginPath();X.arc(s.x,s.y+up-8+b,16,0,7);X.fill();
 if(!r.c){X.fillStyle='rgba(0,0,0,.25)';X.beginPath();X.ellipse(s.x,s.y,7,3,0,0,7);X.fill()}X.font='16px serif';X.textAlign='center';X.textBaseline='middle';X.fillText(T.ic,s.x,s.y+up-8+b);X.restore()}
// ---------- integração: ticks, HUD, rede ----------
{const u0=update;update=function(dt){u0(dt);try{regrowTick();seasonTick();concealTick();relicTick();dogTick()}catch(e){if(window.__dev)console.warn(e)}}}
{const n0=netSend;netSend=function(o){if(o&&o.t==='SNAP'&&G&&G.relics)o.RL=G.relics.map(r=>[r.id,r.t,+r.x.toFixed(2),+r.y.toFixed(2),r.c||0,r.tb||0]);return n0(o)}}
{const g0=guestSnap;guestSnap=function(m){g0(m);if(m.RL)G.relics=m.RL.map(a=>({id:a[0],t:a[1],x:a[2],y:a[3],c:a[4],tb:a[5]}))}}
{const r0=renderTop;renderTop=function(){r0();try{const top=document.getElementById('top');if(!top||!G)return;let c=document.getElementById('seasonChip');if(!c){c=document.createElement('div');c.id='seasonChip';c.className='res';c.style.cssText='display:inline-flex;align-items:center;gap:4px;padding:0 8px;cursor:help';top.insertBefore(c,top.children[7]||null)}
 const s=seasonIdx(),left=Math.ceil(SEASON_LEN-G.t%SEASON_LEN),mine=(G.relics||[]).filter(r=>r.tb&&G.blds.some(b=>b.id===r.tb&&b.team===ME)).length;c.textContent=SEASON_IC[s]+' '+seasonName().split(' ')[0]+' '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+(G.relics?' · 🏺 '+mine+'/'+G.relics.length:'');
 c.title='Estação: '+seasonName()+' (muda a cada 3 min).'+(MAPID==='krikwal'?' No inverno os lagos congelam.':MAPID==='avalon'?' No inverno a turfeira congela.':MAPID==='shadar'?' Na cheia, fazendas da várzea param; depois rendem +25%.':'')+'\nRelíquias nos seus templos: '+mine+' de '+(G.relics?G.relics.length:0)+'. Heróis e sacerdotes as recolhem.'}catch(e){}}}
{const r0=renderPanel;renderPanel=function(){r0();try{if(!G)return;const info=$('#info');if(!info)return;const add=(t,col)=>{const d=document.createElement('div');d.className='sub mapb2';d.style.color=col||'#e8d8a8';d.textContent=t;info.appendChild(d)};
 if(sel.length===1&&MILCLS[sel[0].cls]&&sel[0].cls!=='siege'){const a=atkRole(sel[0]),st=CTR[a]?Object.keys(CTR[a]).map(k=>CLSN[k]).join(', '):'',wk=Object.keys(CTR).filter(k=>CTR[k][sel[0].cls]).map(k=>CLSN[k==='arc'?'arc':k]).join(', ');if(st||wk)add('⚔ Forte contra: '+(st||'—')+' · Vulnerável a: '+(wk||'—'));if(sel[0].form)add('Formação: '+{linha:'Linha (+1 armadura, −10% velocidade)',cunha:'Cunha (+15% ataque, +8% velocidade, −1 armadura)',disp:'Dispersa (−40% de dano de área e míticos, −8% ataque)'}[sel[0].form])}
 if(sel.length===1&&sel[0].type==='caravana'){const R2=tradeRoute(sel[0]);add(R2?'🐫 Rota: '+BT[R2[0].type].n+' ↔ '+BT[R2[1].type].n+' · '+tradeGold(R2[0],R2[1])+' de ouro por viagem':'🐫 Precisa de um Mercado e de um segundo destino a pelo menos 12 casas (outro Mercado ou o Centro da Cidade).')}
 if(sel.length===1&&sel[0].type==='temple'&&G.relics){const L=G.relics.filter(r=>r.tb===sel[0].id);add(L.length?'🏺 Relíquias: '+L.map(r=>RELIC_T[r.t].n+' ('+RELIC_T[r.t].d+')').join(' · '):'🏺 Nenhuma relíquia guardada. Heróis e sacerdotes recolhem relíquias pelo mapa.')}
 if(!sel.length&&selRes&&(selRes.k==='bush'||selRes.k==='fish'))add('🌱 Rebrota devagar quando ninguém está coletando; se esgotar, volta depois de alguns minutos.','#b8e08a');
 if(sel.length&&sel.some(u=>u.relic!=null&&u.team===ME))add('🏺 Carregando relíquia: leve até um Templo seu.');
 const mil=sel.filter(u=>u.team===ME&&MILCLS[u.cls]);const ref=document.querySelector('[data-c="stop"]');if(mil.length>=2&&ref&&!document.querySelector('#bFormL')){const par=ref.parentNode;
  for(const[id,f,ic,t,tip]of[['bFormL','linha','▬','Linha','Linha: +1 armadura, −10% velocidade; tropas lado a lado'],['bFormC','cunha','▲','Cunha','Cunha: +15% ataque e +8% velocidade, −1 armadura'],['bFormD','disp','⁘','Dispersa','Dispersa: −40% de dano de área, de cerco e de míticos; −8% ataque']]){const b=document.createElement('button');b.id=id;b.className=ref.className;b.innerHTML=ref.innerHTML.replace(/✋/,ic).replace(/Parar/,t);b.title=tip+'. Clique de novo para desfazer.';if(mil.every(u=>u.form===f))b.style.outline='2px solid #f0c040';b.onclick=()=>{const n=setForm(mil,f);msg(n?'Formação: '+t+(mil[0].form?'':' desfeita'):'','');renderPanel()};par.appendChild(b)}}}catch(e){}}}


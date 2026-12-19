// ================= Mapas: Val'era (principal), Krikwal (nórdico, gelo) e Hamesfell (costeiro, mar em volta) =================
// Cada mapa tem gerador de terreno, povoamento, paleta 2.5D, detalhes de chão, minimapa, borda e ajustes da IA próprios.
// As regras de jogo (civilizações, eras, construções, pesquisas, poderes) são as mesmas em todos.
const MAPS={
 valera:{n:"Val'era",sub:'Mapa principal · terras temperadas',ic:'🌳',
  d:'Planícies verdes, bosques, minas e um rio com vaus que leva a grandes lagos com peixes. Equilíbrio entre economia de terra e pesca; hipopótamos raros nos lagos grandes.',
  tags:['Equilibrado','Rios e vaus','Lagos com peixes'],edge:[11,8,5]},
 krikwal:{n:'Krikwal',sub:'Terras nórdicas e gelo',ic:'❄️',
  d:'Tundra, pinheiros nevados e rochas escuras. Placas de gelo e lagos congelados são transitáveis e abrem atalhos; a pesca fica nos trechos de água gélida. Taiga de abetos, pinheiros-silvestres e bétulas; renas e lebres-da-montanha para caçar, com lobos, ursos-pardos, linces e glutões. Muito ferro e pedra.',
  tags:['Gelo transitável','Ferro e madeira','Caça perigosa'],edge:[14,18,24]},
 hamesfell:{n:'Hamesfell',sub:'Terras costeiras · mar em volta',ic:'⚓',
  d:'Uma grande ilha cercada de mar aberto, com baías e enseadas. Cardumes de arenque e bacalhau ao longo de toda a costa: Docas e barcos decidem a economia. Focas nas praias, cervos-vermelhos e raposas no interior.',
  tags:['Economia marítima','Cardumes na costa','Docas fáceis'],edge:[12,46,82]}};
let MAPID='valera';
try{const m=localStorage.getItem('edd_map');if(m&&MAPS[m])MAPID=m}catch(e){}
function mapOf(){return MAPS[MAPID]||MAPS.valera}

// ---------- parte final comum dos geradores: bloqueio, clareira das bases, alcance, profundidade e brilhos ----------
function mapFinish(tile,keepT){const block=new Uint8Array(N*N);
 for(let i=0;i<N*N;i++)block[i]=tile[i]===4||tile[i]===6?1:0;
 G.bases.forEach(b=>{for(let y=b.y-7;y<=b.y+7;y++)for(let x=b.x-7;x<=b.x+7;x++)if(inMap(x,y)&&hyp(x-b.x,y-b.y)<7.5){const i=y*N+x;if(tile[i]>=3&&tile[i]!==keepT){tile[i]=0;block[i]=0}}});
 const seen=new Uint8Array(N*N),st=[G.bases[0].y*N+G.bases[0].x];seen[st[0]]=1;
 while(st.length){const c=st.pop(),cx=c%N,cy=(c/N)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(!inMap(nx,ny))continue;const ni=ny*N+nx;if(seen[ni]||block[ni])continue;seen[ni]=1;st.push(ni)}}
 for(let i=0;i<N*N;i++)if(!block[i]&&!seen[i]){tile[i]=6;block[i]=1}
 const wblock=new Uint8Array(N*N);for(let i=0;i<N*N;i++)wblock[i]=tile[i]===4||tile[i]===9?0:1;
 const wd=new Float32Array(N*N),q=[];for(let i=0;i<N*N;i++){if(wblock[i]){wd[i]=0;q.push(i)}else wd[i]=99}
 for(let h=0;h<q.length;h++){const c=q[h],cx=c%N,cy=(c/N)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(!inMap(nx,ny))continue;const ni=ny*N+nx;if(wd[ni]>wd[c]+1){wd[ni]=wd[c]+1;q.push(ni)}}}
 for(let i=0;i<N*N;i++)if(tile[i]===9)wd[i]=.6;
 const spark=[];for(let k=0;k<12000&&spark.length<Math.round(260*MK*MK);k++){const i=ri(0,N*N-1);if(tile[i]===4)spark.push({x:i%N+R(),y:((i/N)|0)+R(),p:R()})}
 return{tile,block,wblock,wd,spark}}

// ---------- Krikwal: tundra, neve, rocha escura, rio gélido com pontes de gelo e lagos congelados ----------
// Gelo = tile 8 (transitável, não bloqueia); campo de neve = tile 5; neve = tile 1; tundra = 0; terra congelada = 2.
function genMapKrik(S){const tile=new Uint8Array(N*N);
 const rc=d=>{const a=Math.abs(d);return 58+5*Math.sin(a*.09+S%7)+2.5*Math.sin(a*.23+1)};
 const lakes=[[48,48,7.6,1],[25,71,4.6,0],[71,25,4.6,0],[8,22,3.2,2],[22,8,3.2,2]];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X_=x/MK,Y_=y/MK,a=Math.min(X_,Y_),b=Math.max(X_,Y_),i=y*N+x,sm=X_+Y_,d=X_-Y_;
  const n=fbm(a*.07,b*.07,S)*.75+fbm(Math.min(x,y)*.09,Math.max(x,y)*.09,S+31)*.25;let t=n>.6?1:n<.3?2:0;const r0=rc(d);
  if(sm<r0-2.6)t=fbm(a*.1,b*.1,S+41)>.42?5:1;
  const me=136+(fbm(a*.11,b*.11,S+9)-.5)*14,ridge=1-Math.abs(fbm(a*.09,b*.09,S+13)*2-1);
  if(sm>me){t=7;if(ridge>.9||(sm>me+18&&ridge>.8)||sm>me+36)t=6}
  else if(sm>74&&sm<128&&Math.abs(d)>14&&Math.abs(d)<60&&ridge>.93&&hyp(X_-14,Y_-81)>16&&hyp(X_-81,Y_-14)>16)t=6;
  else if(sm>74&&sm<128&&Math.abs(d)>14&&ridge>.88)t=7;
  // placas de gelo espalhadas nas terras baixas (formas orgânicas pelo ruído)
  if((t===0||t===1||t===2)&&sm>66&&sm<132&&fbm(a*.13,b*.13,S+57)>.69&&hyp(X_-14,Y_-81)>13&&hyp(X_-81,Y_-14)>13)t=8;
  const dr=Math.abs(sm-r0);if(dr<2.35)t=4;else if(dr<3.25)t=3;
  if(Math.abs(d)<1.9&&sm>r0&&sm<90)t=Math.abs(sm-76)<1.8?8:4;
  for(const[lx,ly,lr,kind]of lakes){const dd=hyp(X_-lx,Y_-ly)+(fbm(a*.3,b*.3,S+4)-.5)*1.6;
   if(kind===1){const dh=hyp(X_-lx,Y_-ly)+(fbm(a*.22,b*.22,S+61)-.5)*3.4;if(dh<lr*.55)t=4;else if(dd<lr)t=8;else if(t!==4&&t!==8&&dd<lr+1.2)t=3}
   else{if(dd<lr)t=4;else if(t!==4&&dd<lr+(kind?1.2:1.5))t=8}}
  tile[i]=t}
 // pontes de gelo onde o rio congelou: travessias naturais no lugar dos vaus
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(tile[i]!==4)continue;const d=(x-y)/MK,sm=(x+y)/MK;if(Math.abs(sm-rc(d))<3.2&&[24,50].some(f=>Math.abs(Math.abs(d)-f)<2.3))tile[i]=8}
 return mapFinish(tile,5)}

// ---------- Hamesfell: ilha-continente cercada de mar, com baías, enseadas, praias e um lago central ----------
function genMapHam(S){const tile=new Uint8Array(N*N),sea=new Uint8Array(N*N);
 const lakes=[[48,48,5.4,1],[25,71,3.4,0],[71,25,3.4,0]];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X_=x/MK,Y_=y/MK,a=Math.min(X_,Y_),b=Math.max(X_,Y_),i=y*N+x,sm=X_+Y_,d=X_-Y_;
  const dist=Math.min(X_,Y_,96-X_,96-Y_),cn=fbm(a*.075,b*.075,S+3),cn2=fbm(a*.2,b*.2,S+8);
  // perto das bases a costa recua: terra firme e espaçosa para todos
  const pc=Math.min(hyp(X_-14,Y_-81),hyp(X_-81,Y_-14),hyp(X_-17,Y_-17));const cn3=fbm(a*.045,b*.045,S+17);let cth=3.6+cn3*8.5+cn*4+cn2*2.6;if(pc<22)cth*=.3+.7*pc/22;
  const bayS=hyp(X_-96,Y_-96)-(24+cn*7),bayA=hyp(a-42,b-96)-(9+cn2*4),bayB=hyp(a,b-50)-(7+cn2*3);
  if(dist<cth||bayS<0||bayA<0||bayB<0){tile[i]=4;sea[i]=1;continue}
  const n=fbm(a*.07,b*.07,S)*.75+fbm(Math.min(x,y)*.09,Math.max(x,y)*.09,S+31)*.25;let t=n>.62?1:n<.3?2:0;
  const ridge=1-Math.abs(fbm(a*.09,b*.09,S+13)*2-1);
  if(sm>70&&sm<132&&Math.abs(d)>16&&Math.abs(d)<62&&ridge>.93&&hyp(X_-14,Y_-81)>16&&hyp(X_-81,Y_-14)>16)t=6;
  else if(sm>66&&sm<136&&Math.abs(d)>14&&ridge>.87)t=7;
  for(const[lx,ly,lr,kind]of lakes){const dd=hyp(X_-lx,Y_-ly)+(fbm(a*.3,b*.3,S+4)-.5)*1.6;
   if(dd<lr)t=4;else if(t!==4&&kind===1&&dd<lr+3.4)t=8;else if(t!==4&&dd<lr+1.1)t=3}
  tile[i]=t}
 // praias: faixa de areia junto ao mar (com costões rochosos onde há cristas)
 const cd=new Float32Array(N*N).fill(99),q=[];for(let i=0;i<N*N;i++)if(sea[i]){cd[i]=0;q.push(i)}
 for(let h=0;h<q.length;h++){const c=q[h],cx=c%N,cy=(c/N)|0;if(cd[c]>=3)continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(!inMap(nx,ny))continue;const ni=ny*N+nx;if(cd[ni]>cd[c]+1){cd[ni]=cd[c]+1;q.push(ni)}}}
 for(let i=0;i<N*N;i++){if(sea[i]||tile[i]===4)continue;const x=i%N,y=(i/N)|0,hh=h2(Math.min(x,y),Math.max(x,y),S+5);
  if(cd[i]<=1){tile[i]=(tile[i]===6||tile[i]===7)?7:3}else if(cd[i]<=2&&hh<.62&&tile[i]!==6)tile[i]=tile[i]===7?7:3}
 return mapFinish(tile,-1)}

const genMapValera=genMap;
genMap=function(S){if(MAPID==='krikwal')return genMapKrik(S);if(MAPID==='hamesfell')return genMapHam(S);return genMapValera(S)};

// ---------- povoamento ----------
function mapPopTools(){
 const farBase=(x,y,r)=>!nearBase(x,y,r)&&!nearBase(y,x,r);
 const spawnA=(type,x,y,n,spread)=>{for(let j=0;j<n;j++){const px=x+(R()-.5)*(spread||2),py=y+(R()-.5)*(spread||2);const T=UT[type];if(!inMap(px,py))continue;const t=tileAt(px,py);if(t===6||(!T.amph&&(t===4||t===9)))continue;const u=spawnUnit(type,2,px,py);u.home={x:px,y:py}}};
 const feat=(cond,act,n)=>{n=Math.round(n*MK*1.15);for(let k=0;k<n;k++){const s=halfSpot(cond);if(!s)continue;act(s.x,s.y);act(s.y,s.x)}};
 const shoreW=(x,y)=>tileAt(x,y)===4&&nearLand(x,y);
 const fishAt=(x,y)=>{if(inMap(x,y)&&!G.resAt[y*N+x]&&tileAt(x,y)===4)addFish(x,y)};
 return{farBase,spawnA,feat,shoreW,fishAt}}
// todo corpo d'água com tamanho útil recebe peixes (cada trecho de rio entre pontes de gelo, cada enseada)
function fishPerComp(minSize,want){const wc=waterComps(),sz=G.map.wcSize,cnt=new Map();
 for(const r of G.res)if(r.k==='fish'){const c=wc[(r.y|0)*N+(r.x|0)];if(c>=0)cnt.set(c,(cnt.get(c)||0)+1)}
 const by=new Map();for(let i=0;i<N*N;i++){const c=wc[i];if(c<0||sz[c]<minSize||(cnt.get(c)||0)>=want)continue;const x=i%N,y=(i/N)|0;if(G.map.tile[i]!==4||!nearLand(x,y)||G.resAt[i])continue;if(!by.has(c))by.set(c,[]);by.get(c).push(i)}
 for(const[c,L]of by){let need=want-(cnt.get(c)||0);for(let k=0;k<L.length*3&&need>0;k++){const i=L[ri(0,L.length-1)];if(G.resAt[i])continue;const x=i%N,y=(i/N)|0;if(nearBase(x,y,6))continue;addFish(x,y);need--}}
 delete G.map.wc;delete G.map.wcSize}
function swapAnimals(from,to){const L=G.units.filter(u=>u.cls==='animal'&&u.type===from&&u.team===2);for(const u of L){G.units.splice(G.units.indexOf(u),1);const n=spawnUnit(to,2,u.x,u.y);n.home={x:u.x,y:u.y}}}
function mapDeco(extra){G.deco=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const t=G.map.tile[y*N+x],r=h2(x,y,G.seed);
 if(t===6&&r<.55)G.deco.push({k:'peak',x:x+.5+(h2(x,y,3)-.5)*.6,y:y+.5+(h2(x,y,4)-.5)*.6,sc:.75+h2(x,y,5)*.6,v:(r*100|0)%3});
 else if(!G.resAt[y*N+x])extra(t,x,y,r)}}

function populateKrik(){const{farBase,spawnA,feat,shoreW,fishAt}=mapPopTools();
 swapAnimals('peacock','lebre');swapAnimals('rabbit','lebre');swapAnimals('deer','rena');
 // pinheirais: madeira abundante, florestas densas com ursos
 feat((x,y)=>[0,1,2].includes(tileAt(x,y))&&farBase(x,y,10),(x,y)=>placeForest(x,y,ri(22,38),ri(2,4)),21);
 const dense=[];feat((x,y)=>{const sm=(x+y)/MK;return sm>66&&sm<128&&Math.abs(x-y)/MK>22&&[0,1].includes(tileAt(x,y))&&farBase(x,y,15)},(x,y)=>{placeForest(x,y,ri(50,64),5);dense.push({x,y})},2);
 feat((x,y)=>(tileAt(x,y)===5||tileAt(x,y)===1)&&farBase(x,y,8),(x,y)=>placeForest(x,y,ri(5,9),2),6);
 feat((x,y)=>tileAt(x,y)===7,(x,y)=>placeForest(x,y,ri(6,12),2.2),4);
 // minérios: ferro e pedra fartos nas rochas escuras, ouro raro
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,14)&&x+y>70*MK&&x+y<130*MK,(x,y)=>{placeGold(x,y,1800);placeGold(x+1,y,1800)},2);
 const rockyGold=[];feat((x,y)=>tileAt(x,y)===7&&tileAt(x+1,y)===7,(x,y)=>{placeGold(x,y,2600);placeGold(x+1,y,2600);rockyGold.push({x,y})},3);
 feat((x,y)=>tileAt(x,y)===7,(x,y)=>{placeIron(x,y,2600);placeIron(x+1,y,2600)},4);
 feat((x,y)=>tileAt(x,y)===7,(x,y)=>{placeStone(x,y,2200);placeStone(x,y+1,2200)},3);
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,14),(x,y)=>{placeIron(x,y,1700);placeIron(x+1,y,1700)},3);
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,14),(x,y)=>{placeStone(x,y,1600);placeStone(x+1,y,1600)},2);
 feat((x,y)=>tileAt(x,y)===5,(x,y)=>{placeGold(x,y,2000);placeGold(x+1,y,2000)},2);
 feat((x,y)=>tileAt(x,y)===5,(x,y)=>{placeStone(x,y,1800);placeStone(x+1,y,1800)},1);
 feat((x,y)=>[0,1].includes(tileAt(x,y))&&farBase(x,y,12),(x,y)=>placeBerries(x,y,5),3);
 // fauna da taiga e tundra escandinava: renas em manadas, lebres-da-montanha, alcateias de lobos, urso-pardo nos pinheirais,
 // lince-euroasiático nas bordas rochosas e glutão (raro) nas rochas/neve. Sem javali, pavão ou puma (não ocorrem nesse bioma).
 feat((x,y)=>[0,1,2,5].includes(tileAt(x,y))&&farBase(x,y,11)&&x+y>64*MK,(x,y)=>spawnA('rena',x,y,ri(4,6),3),6);
 feat((x,y)=>[0,1,2,5].includes(tileAt(x,y))&&farBase(x,y,9),(x,y)=>spawnA('lebre',x,y,ri(2,3),3),5);
 dense.forEach(d=>{const s=landNear(d.x,d.y,4);if(s)spawnA('bear',s.x+.5,s.y+.5,1,.5)});
 feat((x,y)=>[0,1,5].includes(tileAt(x,y))&&farBase(x,y,22),(x,y)=>spawnA('wolf',x,y,ri(3,4),2),1.6);
 rockyGold.forEach(g=>{const s=landNear(g.x+2,g.y+2,3);if(s)spawnA('lince',s.x+.5,s.y+.5,1,.5)});
 feat((x,y)=>(tileAt(x,y)===7||tileAt(x,y)===5)&&farBase(x,y,22),(x,y)=>spawnA('glutao',x,y,1,.5),1);
 // peixes nos trechos de água gélida (rio, lagos abertos no meio do gelo)
 feat((x,y)=>shoreW(x,y)&&!G.resAt[y*N+x],fishAt,20);
 feat((x,y)=>tileAt(x,y)===4&&!nearLand(x,y)&&!G.resAt[y*N+x],fishAt,8);
 fishPerComp(10,3);
 mapDeco((t,x,y,r)=>{if((t===7&&r<.09)||(t===5&&r<.018)||(t===1&&r<.008))G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.7+h2(x,y,5)*.6,v:0})})}

function populateHam(){const{farBase,spawnA,feat,shoreW,fishAt}=mapPopTools();
 swapAnimals('peacock','rabbit');
 feat((x,y)=>[0,1,2].includes(tileAt(x,y))&&farBase(x,y,10),(x,y)=>placeForest(x,y,ri(18,32),ri(2,4)),17);
 const dense=[];feat((x,y)=>{const sm=(x+y)/MK;return sm>60&&sm<124&&Math.abs(x-y)/MK>20&&[0,1].includes(tileAt(x,y))&&farBase(x,y,15)},(x,y)=>{placeForest(x,y,ri(44,56),5);dense.push({x,y})},2);
 feat((x,y)=>tileAt(x,y)===7,(x,y)=>placeForest(x,y,ri(6,12),2.2),3);
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,14)&&x+y>60*MK&&x+y<136*MK,(x,y)=>{placeGold(x,y,1800);placeGold(x+1,y,1800)},3);
 const rockyGold=[];feat((x,y)=>tileAt(x,y)===7&&tileAt(x+1,y)===7,(x,y)=>{placeGold(x,y,2600);placeGold(x+1,y,2600);rockyGold.push({x,y})},3);
 feat((x,y)=>tileAt(x,y)===7,(x,y)=>{placeStone(x,y,2000);placeStone(x,y+1,2000)},2);
 feat((x,y)=>tileAt(x,y)===7,(x,y)=>{placeIron(x,y,2200);placeIron(x+1,y,2200)},3);
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,14),(x,y)=>{placeIron(x,y,1600);placeIron(x+1,y,1600)},2);
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,14),(x,y)=>{placeStone(x,y,1500);placeStone(x+1,y,1500)},2);
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,14),(x,y)=>{placeGold(x,y,1500);placeGold(x+1,y,1500)},1);
 feat((x,y)=>[0,1].includes(tileAt(x,y))&&farBase(x,y,12),(x,y)=>placeBerries(x,y,6),4);
 // fauna da costa temperada do Atlântico Norte: cervo-vermelho, coelho, javali, raposa-vermelha, lince raro nas matas rochosas
 // e focas-comuns descansando nas praias e costões. Sem pavão, puma ou jacaré (não ocorrem nesse bioma).
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,11),(x,y)=>spawnA('deer',x,y,ri(3,5),3),5);
 feat((x,y)=>[0,2,3].includes(tileAt(x,y))&&farBase(x,y,9),(x,y)=>spawnA('rabbit',x,y,ri(2,3),3),6);
 feat((x,y)=>[0,1].includes(tileAt(x,y))&&farBase(x,y,16),(x,y)=>spawnA('boar',x,y,R()<.5?1:2,1.5),4);
 dense.forEach(d=>{const s=landNear(d.x,d.y,4);if(s)spawnA('boar',s.x+.5,s.y+.5,2,.8)});
 feat((x,y)=>[0,1,2].includes(tileAt(x,y))&&farBase(x,y,14),(x,y)=>spawnA('raposa',x,y,1,.5),3);
 rockyGold.forEach((g,i)=>{if(i%2)return;const s=landNear(g.x+2,g.y+2,3);if(s)spawnA('lince',s.x+.5,s.y+.5,1,.5)});
 feat((x,y)=>(tileAt(x,y)===3||tileAt(x,y)===7)&&nearWater(x,y,1.3)&&farBase(x,y,16),(x,y)=>spawnA('foca',x+.5,y+.5,ri(2,4),1.4),4);
 // cardumes: muitos peixes junto à costa e nas enseadas, alguns em mar aberto
 const wd=G.map.wd;
 feat((x,y)=>shoreW(x,y)&&!G.resAt[y*N+x],fishAt,30);
 feat((x,y)=>tileAt(x,y)===4&&wd[y*N+x]>=1&&wd[y*N+x]<=3&&!G.resAt[y*N+x],(x,y)=>{fishAt(x,y);fishAt(x+1,y);fishAt(x,y+1)},10);
 feat((x,y)=>tileAt(x,y)===4&&wd[y*N+x]>4&&!G.resAt[y*N+x],fishAt,6);
 fishPerComp(8,3);
 mapDeco((t,x,y,r)=>{if(t===7&&r<.08)G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.7+h2(x,y,5)*.6,v:0});else if(t===8&&r<.25)G.deco.push({k:'reed',x:x+.3+h2(x,y,6)*.4,y:y+.5,sc:1,v:0});else if(t===3&&r<.02)G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.45+h2(x,y,5)*.3,v:0})})}

const populateMapValera=populateMap;
populateMap=function(){if(MAPID==='krikwal')return populateKrik();if(MAPID==='hamesfell')return populateHam();return populateMapValera()};
// árvores nunca nascem no gelo (Krikwal) nem na areia da praia (Hamesfell)
const placeForestCore=placeForest;
placeForest=function(cx,cy,n,rad){if(MAPID==='valera')return placeForestCore(cx,cy,n,rad);const bad=MAPID==='krikwal'?8:3;
 for(let k=0;k<n;k++){const a=R()*7,d=Math.sqrt(R())*rad;const x=Math.round(cx+Math.cos(a)*d),y=Math.round(cy+Math.sin(a)*d);if(!inMap(x,y))continue;const t=G.map.tile[y*N+x];
  if(!G.map.block[y*N+x]&&t!==4&&t!==9&&t!==bad&&!G.resAt[y*N+x]&&!G.bldAt[y*N+x]&&!nearBase(x,y,5))addRes('tree',x,y,120)}};
// construções sobre o gelo: só a Doca (o resto pede chão firme)
function iceUnder(type,tx,ty){if(MAPID!=='krikwal'||type==='dock'||!BT[type])return false;const s=BT[type].s;for(let y=ty;y<ty+s;y++)for(let x=tx;x<tx+s;x++)if(inMap(x,y)&&G.map.tile[y*N+x]===8)return true;return false}
const canPlaceMaps=canPlace;canPlace=function(type,tx,ty,team,ai){if(iceUnder(type,tx,ty))return false;return canPlaceMaps(type,tx,ty,team,ai)};
const placeWhyMaps=placeWhy;placeWhy=function(type,tx,ty,team){if(iceUnder(type,tx,ty))return'Gelo: só a Doca pode ser erguida sobre o gelo';return placeWhyMaps(type,tx,ty,team)};

// ---------- terreno 2.5D por tema (cores misturadas por pixel, sem bordas quadradas) ----------
const TERRAIN_THEME={
 krikwal:{pal:[[128,140,112],[226,233,241],[132,120,104],[178,182,184],[60,110,140],[238,242,248],[122,124,132],[98,100,108],[184,212,228],[170,196,210]],
  rock:[112,114,122],lit:[86,82,66],dirt:[124,112,98],shore:[208,216,222],wet:[134,144,152],
  water:(dep,nz)=>[52-dep*6+nz*8,104-dep*9+nz*10,134-dep*4+nz*10],wmin:[14,42,72],shallow:[18,22,22]},
 hamesfell:{pal:[[106,150,58],[78,122,44],[146,118,72],[238,222,170],[64,190,196],[228,194,124],[118,108,98],[150,140,122],[88,104,62],[200,190,140]],
  rock:[128,120,104],lit:[62,78,34],dirt:[158,126,84],shore:[238,222,170],wet:[196,174,124],
  water:(dep,nz)=>{const f1=clamp(dep/2.4,0,1),f2=clamp((dep-2.4)/7,0,1),A=[78,206,198],B=[34,128,172],C=[14,56,112];return[0,1,2].map(k=>(A[k]*(1-f1)+B[k]*f1)*(1-f2)+C[k]*f2+nz*10)},wmin:[10,40,90],shallow:[34,30,16]}};
function buildTerrainThemed(T){buildGroundMasks();rockyMask();TERR=document.createElement('canvas');TERR.width=N*TP;TERR.height=N*TP;const x=TERR.getContext('2d');const img=x.createImageData(N*TP,N*TP),d=img.data,S=G.seed,M=G.map,K=MAPID==='krikwal';
 const pal=T.pal,tc=new Float32Array(N*N*3);
 const OLV=[124,152,64],MOS=[86,128,54],GLD=[156,160,78],TUN=[128,140,112],MOSK=[100,118,92],SNW=[232,238,246];
 for(let i=0;i<N*N;i++){const t=M.tile[i],tx=i%N,ty=(i/N)|0,n=fbm(tx*.15,ty*.15,S+5);let c=pal[t];
  if(t===0||t===1){const a=fbm(tx*.045,ty*.045,S+21),bq=fbm(tx*.06+40,ty*.06,S+22);
   if(K){const wm=clamp((a-.35)*2.2,0,1);const base=[0,1,2].map(k=>TUN[k]*(1-wm)+MOSK[k]*wm);const sn=t===1?clamp(.78+(bq-.5)*.6,0,1):clamp((bq-.5)*2.4,0,.8);c=[0,1,2].map(k=>base[k]*(1-sn)+SNW[k]*sn)}
   else{const wm=clamp((a-.35)*2.2,0,1),wg=clamp((bq-.55)*3,0,1)*.7;c=[0,1,2].map(k=>(OLV[k]*(1-wm)+MOS[k]*wm)*(1-wg)+GLD[k]*wg);if(t===1)c=c.map((v,k)=>v*(k===1?.92:.86))}if(T.gk&&!(T.gkSkip&&T.gkSkip.includes(t)))c=c.map((v,k)=>v*T.gk[k]);if(T.palT&&T.palT[t]){const pc=T.palT[t],q=fbm(tx*.07,ty*.07,S+29);c=pc.map((v,k)=>v*(.88+.24*q))}}
  if(K&&t===2){const sn=clamp((fbm(tx*.08,ty*.08,S+23)-.55)*2.4,0,.6);c=[0,1,2].map(k=>c[k]*(1-sn)+SNW[k]*sn)}
  if(K&&t===7){const sn=clamp((fbm(tx*.12,ty*.12,S+24)-.5)*2,0,.55);c=[0,1,2].map(k=>c[k]*(1-sn)+SNW[k]*sn)}
  const f=(t===5||t===1||t===8)&&K?.97+n*.06:.92+n*.16;tc[i*3]=c[0]*f;tc[i*3+1]=c[1]*f;tc[i*3+2]=c[2]*f}
 const DM=M.dirt,LM=M.lit,RM=M.rocky;
 const tn=new Float32Array(N*N);for(let i=0;i<N*N;i++)tn[i]=fbm((i%N)*.8,((i/N)|0)*.8,S+2);const wdA=M.wd,isW=i=>M.tile[i]===4||M.tile[i]===9;
 for(let py=0;py<N*TP;py++){const fy=py/TP-.5,y0=clamp(Math.floor(fy),0,N-1),y1=Math.min(N-1,y0+1),ay=clamp(fy-y0,0,1);
  for(let px=0;px<N*TP;px++){const fx=px/TP-.5,x0=clamp(Math.floor(fx),0,N-1),x1=Math.min(N-1,x0+1),ax=clamp(fx-x0,0,1);const ti=((py/TP)|0)*N+((px/TP)|0),t=M.tile[ti];
   const i00=y0*N+x0,i10=y0*N+x1,i01=y1*N+x0,i11=y1*N+x1,w00=(1-ax)*(1-ay),w10=ax*(1-ay),w01=(1-ax)*ay,w11=ax*ay;
   const nz=h2(px,py,S)*.45+(tn[i00]*w00+tn[i10]*w10+tn[i01]*w01+tn[i11]*w11)*.55;let r,g,b;
   const wv=(isW(i00)?w00:0)+(isW(i10)?w10:0)+(isW(i01)?w01:0)+(isW(i11)?w11:0)+(nz-.5)*.25;
   if(wv>.5){const dep=wdA[i00]*w00+wdA[i10]*w10+wdA[i01]*w01+wdA[i11]*w11;[r,g,b]=T.water(Math.min(dep,14),nz);if(t===9){r=r*.6+150*.4;g=g*.6+160*.4;b=b*.6+140*.4}
    const sh=clamp((.7-wv)/.2,0,1);r+=sh*60;g+=sh*50;b+=sh*30;if(dep<.75){const f=1-dep/.75;r+=f*T.shallow[0];g+=f*T.shallow[1];b+=f*T.shallow[2]}r=Math.max(r,T.wmin[0]);g=Math.max(g,T.wmin[1]);b=Math.max(b,T.wmin[2])}
   else{const ch=k=>{const v=(i,w)=>(isW(i)?pal[3][k]:tc[i*3+k])*w;return v(i00,w00)+v(i10,w10)+v(i01,w01)+v(i11,w11)};r=ch(0);g=ch(1);b=ch(2);const f=K&&(t===5||t===1||t===8)?.95+nz*.1:.88+nz*.24;r*=f;g*=f;b*=f;
    const bl=A=>A[i00]*w00+A[i10]*w10+A[i01]*w01+A[i11]*w11;
    if(t!==5&&t!==3&&t!==8){const rv=bl(RM)+(nz-.5)*.3;if(rv>.4&&t!==7){const fr=clamp((rv-.4)*2.2,0,.6);r=r*(1-fr)+(T.rock[0]+nz*24)*fr;g=g*(1-fr)+(T.rock[1]+nz*22)*fr;b=b*(1-fr)+(T.rock[2]+nz*18)*fr}
     const lv=bl(LM);if(lv>.05){const fl=clamp(lv,0,1)*(K?.3:.42);r=r*(1-fl)+T.lit[0]*fl;g=g*(1-fl)+T.lit[1]*fl;b=b*(1-fl)+T.lit[2]*fl}
     const dv=bl(DM)+(nz-.5)*.34;if(dv>.42){const fd=clamp((dv-.42)/.22,0,1)*.92;const dn=h2(px>>2,py>>2,S+7)*.12;r=r*(1-fd)+(T.dirt[0]+nz*26-dn*60)*fd;g=g*(1-fd)+(T.dirt[1]+nz*20-dn*50)*fd;b=b*(1-fd)+(T.dirt[2]+nz*14-dn*36)*fd}}
    if(t===5){const dune=Math.sin(px/TP*.9+(tc[i00*3+2]/40)+py/TP*.4);if(K){r+=dune*5;g+=dune*5;b+=dune*3+(dune<0?-dune*4:0)}else{r+=dune*8;g+=dune*7;b+=dune*4}}
    if(t===8&&K){// gelo: veios claros, reflexo frio em faixas e bolhas
     const cr=Math.abs(vn(px/TP*1.4,py/TP*1.4,S+90)-.5),cr2=Math.abs(vn(px/TP*3.1+9,py/TP*3.1,S+91)-.5);
     const band=Math.sin((px*.6+py)/TP*.55+tn[i00]*3)*.5+.5;r+=band*14-8;g+=band*12-6;b+=band*8-3;
     if(cr<.03){const f=1-cr/.03;r+=f*42;g+=f*40;b+=f*30}else if(cr2<.02){const f=1-cr2/.02;r-=f*26;g-=f*16;b-=f*8}
     if(h2(px>>1,py>>1,S+92)<.012){r+=40;g+=40;b+=36}}
    else if(t===8){const pd=(tn[i00]*w00+tn[i10]*w10+tn[i01]*w01+tn[i11]*w11)*.7+h2(px>>1,py>>1,S)*.3;if(pd>.62){const f=clamp((pd-.62)*12,0,1);r=r*(1-f)+64*f;g=g*(1-f)+96*f;b=b*(1-f)+92*f}}
    if(K&&(t===1||t===5)&&h2(px,py,S+93)<.01){r+=26;g+=26;b+=24}
    if(wv>.32){const f=(wv-.32)/.18;r=r*(1-f)+T.shore[0]*f;g=g*(1-f)+T.shore[1]*f;b=b*(1-f)+T.shore[2]*f;if(wv>.4){const fw=clamp((wv-.4)/.1,0,1)*.7;r=r*(1-fw)+T.wet[0]*fw;g=g*(1-fw)+T.wet[1]*fw;b=b*(1-fw)+T.wet[2]*fw}}}
   const i=(py*N*TP+px)*4;d[i]=clamp(r,0,255);d[i+1]=clamp(g,0,255);d[i+2]=clamp(b,0,255);d[i+3]=255}}
 x.putImageData(img,0,0);TCH=new Map()}
const buildTerrainValera=buildTerrain;
buildTerrain=function(){const T=TERRAIN_THEME[MAPID];if(!T)return buildTerrainValera();return buildTerrainThemed(T)};

// ---------- detalhes de chão por tema (carimbos pré-desenhados) ----------
let KSTAMPS=null;
function kStamps(){if(KSTAMPS)return KSTAMPS;const S=2,mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w*S;c.height=h*S;const x=c.getContext('2d');x.scale(S,S);f(x,w,h);return{c,w,h}};
 const tuft=(cols,n,hgt)=>(x,w,h)=>{const bx=w/2,by=h-2;x.fillStyle='rgba(60,76,100,.22)';x.beginPath();x.ellipse(bx+1.6,by+.4,w*.32,1.4,0,0,7);x.fill();
  for(let i=0;i<n;i++){const a=-1.15+i*(2.3/(n-1)),L=hgt*(.6+.4*Math.sin(i*1.9+1)),tx=bx+Math.sin(a)*L*.55,ty=by-Math.cos(a)*L;
   x.strokeStyle=cols[2];x.lineWidth=1.5;x.lineCap='round';x.beginPath();x.moveTo(bx+(i-n/2)*.5,by);x.quadraticCurveTo(bx+Math.sin(a)*L*.2,by-L*.6,tx,ty);x.stroke();x.strokeStyle=i%2?cols[0]:cols[1];x.lineWidth=.85;x.stroke()}
  x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(bx,by-.4,w*.22,1.1,0,0,7);x.fill()};
 const mound=(x,w,h)=>{x.fillStyle='rgba(80,104,140,.26)';x.beginPath();x.ellipse(w/2+1.6,h-1.8,w*.44,h*.2,0,0,7);x.fill();
  const g=x.createLinearGradient(w*.2,h*.3,w*.8,h);g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#eef3f9');g.addColorStop(1,'#c4d2e2');x.fillStyle=g;x.beginPath();x.moveTo(w*.08,h-2.4);x.quadraticCurveTo(w*.3,h*.18,w*.58,h*.34);x.quadraticCurveTo(w*.84,h*.42,w*.94,h-2.4);x.quadraticCurveTo(w*.5,h-.8,w*.08,h-2.4);x.fill()};
 const sparkle=(x,w,h)=>{x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=.6;x.beginPath();x.moveTo(w/2-2.2,h/2);x.lineTo(w/2+2.2,h/2);x.moveTo(w/2,h/2-1.6);x.lineTo(w/2,h/2+1.6);x.stroke();x.fillStyle='#fff';x.fillRect(w/2-.5,h/2-.5,1,1)};
 const pebbles=(n,base)=>(x,w,h)=>{for(let i=0;i<n;i++){const px=2+h2(i,n,3)*(w-4),py=h-2-h2(i,n,4)*(h-4),r=.9+h2(i,n,5)*1.4;x.fillStyle='rgba(30,40,60,.3)';x.beginPath();x.ellipse(px+.8,py+.5,r,r*.55,0,0,7);x.fill();
  x.fillStyle=shade(base,.85+h2(i,n,6)*.3);x.beginPath();x.ellipse(px,py,r,r*.65,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(px-r*.3,py-r*.3,r*.5,r*.25,0,0,7);x.fill()}};
 const rockSnow=(x,w,h)=>{x.fillStyle='rgba(40,50,70,.3)';x.beginPath();x.ellipse(w/2+1.4,h-1.6,w*.38,1.6,0,0,7);x.fill();facetRock(x,w/2,h-3,rockPts(w*.32,h*.42,6,7,1),[-1,-1.4],'#6c6e76',{lw:.6,noHi:1});
  x.fillStyle='rgba(250,252,255,.95)';x.beginPath();x.ellipse(w/2-.6,h-3-h*.3,w*.22,h*.13,-.15,0,7);x.fill()};
 const shell=col=>(x,w,h)=>{x.fillStyle='rgba(80,60,30,.25)';x.beginPath();x.ellipse(w/2+.8,h-1.4,3,1,0,0,7);x.fill();x.fillStyle=col;x.beginPath();x.moveTo(w/2,h-1.5);x.arc(w/2,h-1.5,2.6,Math.PI*1.05,Math.PI*1.95);x.closePath();x.fill();
  x.strokeStyle='rgba(120,80,60,.5)';x.lineWidth=.4;for(let i=0;i<4;i++){const a=Math.PI*(1.15+i*.23);x.beginPath();x.moveTo(w/2,h-1.5);x.lineTo(w/2+Math.cos(a)*2.4,h-1.5+Math.sin(a)*2.4);x.stroke()}};
 const drift=(x,w,h)=>{x.strokeStyle='rgba(110,80,46,.9)';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(2,h-2);x.quadraticCurveTo(w/2,h-4,w-2,h-3);x.stroke();x.strokeStyle='rgba(200,170,120,.8)';x.lineWidth=.6;x.stroke()};
 const weed=(x,w,h)=>{x.strokeStyle='rgba(40,90,50,.75)';x.lineWidth=.9;x.beginPath();x.moveTo(1,h-2);for(let i=1;i<6;i++)x.lineTo(1+i*(w-2)/5,h-2-(i%2?1.4:0));x.stroke()};
 KSTAMPS={tuft:[mk(14,10,tuft(['#e4e6d4','#bcc2a6','#5e6650'],6,6)),mk(12,9,tuft(['#cad2b2','#9aa486','#4a5240'],5,5))],mound:[mk(18,8,mound),mk(13,6,mound)],sparkle:[mk(6,4,sparkle)],
  pebble:[mk(10,6,pebbles(2,'#8a8c92')),mk(12,7,pebbles(3,'#9a9ca2'))],gravel:[mk(16,8,pebbles(7,'#86888e'))],rock:[mk(12,8,rockSnow),mk(9,6,rockSnow)],
  shell:[mk(8,5,shell('#f6e2d6')),mk(8,5,shell('#f2c8b4')),mk(8,5,shell('#fff6ea'))],drift:[mk(16,6,drift)],weed:[mk(12,5,weed)]};return KSTAMPS}
function chunkDetailKrik(g,X0,Y0,CH,SC){g.setTransform(SC,0,0,SC,-X0*SC,-Y0*SC);const ST=kStamps(),M=G.map,CS=7,S1=G.seed%977;
 const put=(s,px,py)=>g.drawImage(s.c,px-s.w/2,py-s.h,s.w,s.h);
 const gx0=Math.floor((X0-10)/CS),gx1=Math.ceil((X0+CH+10)/CS),gy0=Math.floor((Y0-14)/CS),gy1=Math.ceil((Y0+CH+4)/CS);
 for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const px=gx*CS+h2(gx,gy,S1+1)*CS,py=gy*CS+h2(gx,gy,S1+2)*CS,u=(px/(TW/2)+py/(TH/2))/2,v=(py/(TH/2)-px/(TW/2))/2;if(u<0||v<0||u>=N||v>=N)continue;
  const ti=(v|0)*N+(u|0),t=M.tile[ti],r=h2(gx,gy,S1+3),q=h2(gx,gy,S1+4);if(t===4||t===9||t===6)continue;const dv=M.dirt?M.dirt[ti]:0,mv=M.mine?M.mine[ti]:0;
  if(t===8){if(r<.22){g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=.6;g.beginPath();g.moveTo(px-5,py);g.lineTo(px-1+q*2,py-1.4);g.lineTo(px+3,py+.6);g.lineTo(px+6,py-.8);g.stroke();g.strokeStyle='rgba(60,100,130,.3)';g.beginPath();g.moveTo(px-4.6,py+.6);g.lineTo(px-.6+q*2,py-.8);g.stroke()}
   else if(r<.3)put(ST.sparkle[0],px,py);else if(r<.34){g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(px,py,1+q,.5+q*.4,0,0,7);g.fill()}continue}
  if(t===5||t===1){if(r<.045)put(ST.mound[(q*2)|0],px,py);else if(r<.12)put(ST.sparkle[0],px,py);else if(r<.38){g.strokeStyle='rgba(150,172,200,.32)';g.lineWidth=.8;g.beginPath();g.moveTo(px-6,py);g.quadraticCurveTo(px,py-2.2,px+6,py);g.stroke();g.strokeStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(px-5,py-1);g.quadraticCurveTo(px,py-3.2,px+5,py-1);g.stroke()}
   else if(t===1&&r<.43)put(ST.tuft[1],px,py);continue}
  if(t===3){if(r<.05)put(ST.pebble[(q*2)|0],px,py);else if(r<.1)put(ST.gravel[0],px,py);else if(r<.4){g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=.7;g.beginPath();g.moveTo(px-4,py);g.quadraticCurveTo(px,py-2,px+4,py);g.stroke()}continue}
  if(t===7){if(r<.05)put(ST.rock[(q*2)|0],px,py);else if(r<.12)put(ST.gravel[0],px,py);else if(r<.2)put(ST.tuft[1],px,py);else if(r<.28){g.strokeStyle='rgba(40,42,50,.4)';g.lineWidth=.6;g.beginPath();g.moveTo(px,py);g.lineTo(px+4,py+1.5);g.lineTo(px+6,py-.5);g.stroke()}continue}
  if(mv>.3&&r<.22){put(r<.1?ST.gravel[0]:ST.pebble[(q*2)|0],px,py);continue}
  if(dv>.55){if(r<.05)put(ST.pebble[(q*2)|0],px,py);else if(r<.2){g.fillStyle=r<.12?'rgba(80,66,48,.35)':'rgba(240,244,250,.45)';g.beginPath();g.ellipse(px,py,1+q*1.4,.6+q*.8,0,0,7);g.fill()}continue}
  if(t===2){if(r<.05)put(ST.pebble[(q*2)|0],px,py);else if(r<.2)put(ST.tuft[(q*2)|0],px,py);else if(r<.27)put(ST.sparkle[0],px,py);continue}
  if(FDM&&FDM[ti]>.3){forestFloor(g,put,ST,px,py,r,q,FDM[ti]);continue}
  if(r<.3)put(ST.tuft[(q*2)|0],px,py);else if(r<.35)put(ST.mound[1],px,py);else if(r<.41)put(ST.sparkle[0],px,py);else if(r<.43)put(ST.pebble[(q*2)|0],px,py);
  else if(r<.6){g.strokeStyle=q<.5?'rgba(90,100,76,.45)':'rgba(220,226,206,.5)';g.lineWidth=.8;const L=2+q*2.4;g.beginPath();g.moveTo(px,py);g.lineTo(px-1+q*2,py-L);g.moveTo(px+1.2,py);g.lineTo(px+2+q,py-L*.8);g.stroke()}}}
function chunkDetailBeach(g,X0,Y0,CH,SC){g.setTransform(SC,0,0,SC,-X0*SC,-Y0*SC);const ST=kStamps(),M=G.map,CS=9,S1=(G.seed%977)+311;
 const put=(s,px,py)=>g.drawImage(s.c,px-s.w/2,py-s.h,s.w,s.h);
 const gx0=Math.floor((X0-10)/CS),gx1=Math.ceil((X0+CH+10)/CS),gy0=Math.floor((Y0-14)/CS),gy1=Math.ceil((Y0+CH+4)/CS);
 for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const px=gx*CS+h2(gx,gy,S1+1)*CS,py=gy*CS+h2(gx,gy,S1+2)*CS,u=(px/(TW/2)+py/(TH/2))/2,v=(py/(TH/2)-px/(TW/2))/2;if(u<0||v<0||u>=N||v>=N)continue;
  const t=M.tile[(v|0)*N+(u|0)];if(t!==3)continue;const r=h2(gx,gy,S1+3),q=h2(gx,gy,S1+4);
  if(r<.1)put(ST.shell[(q*3)|0],px,py);else if(r<.13)put(ST.drift[0],px,py);else if(r<.2&&nearWater(u,v,1.2))put(ST.weed[0],px,py)}}
const chunkDetailValera=chunkDetail;
chunkDetail=function(g,X0,Y0,CH,SC){if(MAPID==='krikwal')return chunkDetailKrik(g,X0,Y0,CH,SC);chunkDetailValera(g,X0,Y0,CH,SC);if(MAPID==='hamesfell')chunkDetailBeach(g,X0,Y0,CH,SC)};

// ---------- sprites do frio: pinheiros nevados e picos com mais neve ----------
function pineSpr(v){v=((v%4)+4)%4;return sprite('treek'+v,56,84,(x,w,h)=>{const cx=w/2+[0,-1,1,0][v],by=h-8,H=[62,70,56,66][v],snow=[.8,1,.55,.95][v],wk=[1,.92,1.06,.96][v];softShadow(x,cx+6,by,17,6,.3);
 pth(x,[[cx-2.8,by],[cx-2.2,by-15],[cx+2.2,by-15],[cx+2.8,by]]);fst(x,lg(x,cx-3,0,cx+3,0,['#2e1c0e','#6a4a2c','#3a2412']),1);
 const tiers=6;
 for(let k=0;k<tiers;k++){const y=by-11-k*(H/tiers)*.9,ww=(19-k*2.7)*wk,hh=H/tiers*1.6;
  const P=[[cx,y-hh],[cx+ww*.5,y-hh*.38],[cx+ww,y+1.6],[cx+ww*.62,y-.4],[cx+ww*.32,y+1.3],[cx,y-.1],[cx-ww*.32,y+1.3],[cx-ww*.62,y-.4],[cx-ww,y+1.6],[cx-ww*.5,y-hh*.38]];
  pth(x,P);fst(x,lg(x,cx-ww,0,cx+ww,0,['#447e56','#25583c','#123522']),.9);
  x.strokeStyle='rgba(10,30,18,.45)';x.lineWidth=.6;x.beginPath();x.moveTo(cx+1.5,y-hh*.7);x.lineTo(cx+ww*.7,y);x.stroke();
  x.save();pth(x,P);x.clip();const L=[];for(let i=0;i<=8;i++){const fx=-1+i/4;L.push([cx+fx*ww,y-hh*(.55-.32*snow)+Math.abs(fx)*hh*.5+Math.sin(i*2.1+v+k)*1.2])}
  x.beginPath();x.moveTo(cx-ww-2,y-hh-4);x.lineTo(cx+ww+2,y-hh-4);for(let i=L.length-1;i>=0;i--)x.lineTo(L[i][0],L[i][1]);x.closePath();x.fillStyle=lg(x,cx-ww,0,cx+ww,0,['#ffffff','#eef4fb','#b9cadd']);x.fill();
  x.strokeStyle='rgba(120,150,190,.5)';x.lineWidth=.5;x.beginPath();L.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.restore()}
 const ty=by-11-(tiers-1)*(H/tiers)*.9-H/tiers*1.6;pth(x,[[cx,ty-3],[cx+2.2,ty+3],[cx-2.2,ty+3]]);fst(x,'#f6faff',.6,'rgba(90,110,140,.7)')})}
const treeSprCore=treeSpr;treeSpr=function(v){return MAPID==='krikwal'?pineSpr(v):MAPID==='avalon'?swampTreeSpr(v):treeSprCore(v)};
const palmSprCore=palmSpr;palmSpr=function(v){return MAPID==='krikwal'?pineSpr(v+1):palmSprCore(v)};
const peakSprCore=peakSpr;peakSpr=function(v){if(MAPID!=='krikwal')return peakSprCore(v);const base=peakSprCore(v);
 return sprite('peaks'+v,base.w,base.h,(x,w,h)=>{x.drawImage(base.c,0,0,w,h);x.globalCompositeOperation='source-atop';
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.42,'rgba(240,246,252,.75)');g.addColorStop(.62,'rgba(230,238,248,.25)');g.addColorStop(.8,'rgba(230,238,248,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<26;i++){const px=h2(i,v,61)*w,py=h*.35+h2(i,v,62)*h*.45;x.fillStyle='rgba(250,252,255,.7)';x.beginPath();x.ellipse(px,py,3+h2(i,v,63)*7,1.4+h2(i,v,64)*2,-.3,0,7);x.fill()}
  x.fillStyle='rgba(60,80,120,.12)';x.fillRect(w*.55,0,w*.45,h);x.globalCompositeOperation='source-over'})};
const isPalmResCore=isPalmRes;isPalmRes=function(r){return MAPID==='valera'?isPalmResCore(r):false};
// manchas de chão sob árvores e minas: no frio, sombra azulada leve em vez de terra
const groundPatchCore=groundPatch;
groundPatch=function(kind){if(MAPID!=='krikwal')return groundPatchCore(kind);const key='k_'+kind;if(GPATCH[key])return GPATCH[key];const S={tree:[34,15],palm:[26,11],bush:[28,12],mine:[54,22],rock:[22,9]}[kind];const c=document.createElement('canvas');c.width=S[0]*4;c.height=S[1]*4;const x=c.getContext('2d');x.scale(2,2);
 x.save();x.translate(S[0],S[1]);x.scale(1,S[1]/S[0]);const g=x.createRadialGradient(0,0,0,0,0,S[0]);const col=kind==='mine'||kind==='rock'?'70,74,84':'64,72,70';g.addColorStop(0,'rgba('+col+',.34)');g.addColorStop(.55,'rgba('+col+',.16)');g.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g;x.beginPath();x.arc(0,0,S[0],0,7);x.fill();x.restore();
 return GPATCH[key]={c,w:S[0]*2,h:S[1]*2}};

// ---------- borda do mapa na cor de cada ambiente (no costeiro, o mar continua até a névoa) ----------
buildEdgeMask=function(){const P=12,K=4,S=(N+2*P)*K,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),img=x.createImageData(S,S),d=img.data;const bg=mapOf().edge;
 for(let py=0;py<S;py++)for(let px=0;px<S;px++){const tx=px/K-P,ty=py/K-P;const dist=Math.min(tx,ty,N-tx,N-ty);const n=fbm(tx*.13,ty*.13,G.seed+77);const e=1.0+n*1.4;
  let a;if(dist<=e-1.7)a=1;else if(dist>=e+1.1)a=0;else{const t=(dist-(e-1.7))/2.8;a=1-t*t*(3-2*t)}const i=(py*S+px)*4;d[i]=bg[0];d[i+1]=bg[1];d[i+2]=bg[2];d[i+3]=Math.round(a*255)}
 x.putImageData(img,0,0);EDGEM={c,P};return EDGEM};

// ---------- minimapa por tema (e sempre refeito a cada partida) ----------
const MM_COLS={valera:['#78ad4c','#5f9440','#a8875a','#e8d49a','#3a86c4','#ecd08c','#8a8278','#b4ab9a','#6a8448','#80bccc'],
 krikwal:['#93a088','#e6ecf3','#8e8170','#bfc3c5','#3c7896','#f1f4f9','#82848c','#6c6e76','#c4dfec','#9cc4d4'],
 hamesfell:['#78ad4c','#5f9440','#a8875a','#f0dca8','#2c80b8','#ecd08c','#8a8278','#b4ab9a','#6a8448','#80bccc']};
function buildMiniBg(){const c0=document.createElement('canvas');c0.width=N;c0.height=N;const c=c0.getContext('2d'),im=c.createImageData(N,N),d=im.data,cols=(MM_COLS[MAPID]||MM_COLS.valera).map(h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
 for(let i=0;i<N*N;i++){const t=G.map.tile[i];let col=cols[t]||[85,85,85];if(t===4&&MAPID==='hamesfell'){const f=clamp((G.map.wd[i]-1)/7,0,1);col=[70*(1-f)+16*f,186*(1-f)+60*f,196*(1-f)+116*f]}else if(t===4){const f=clamp((G.map.wd[i]-1)/6,0,1);col=col.map(v=>v*(1-f*.35))}d[i*4]=col[0];d[i*4+1]=col[1];d[i*4+2]=col[2];d[i*4+3]=255}
 c.putImageData(im,0,0);return c0}

// ---------- efeitos vivos do ambiente (PC): ondas no mar de Hamesfell e reflexos no gelo de Krikwal ----------
function mapFxLists(){if(VIS.mapfx&&VIS.mapfx.seed===G.seed&&VIS.mapfx.rot===G.rot&&VIS.mapfx.id===MAPID)return VIS.mapfx;const waves=[],ice=[],T=G.map.tile,wd=G.map.wd;
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x,hh=h2(x,y,131);
  if(MAPID==='hamesfell'&&T[i]===4&&wd[i]>=1.5&&wd[i]<=4&&hh<.07){let gx=0,gy=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=(y+dy)*N+x+dx;gx+=dx*(wd[j]-wd[i]);gy+=dy*(wd[j]-wd[i])}const L=hyp(gx,gy)||1;waves.push({x:x+.5,y:y+.5,dx:-gx/L,dy:-gy/L,h:hh*90,d:wd[i]})}
  if(MAPID==='krikwal'&&T[i]===8&&hh<.05)ice.push({x:x+.2+h2(x,y,132)*.6,y:y+.2+h2(x,y,133)*.6,h:hh*120})}
 return VIS.mapfx={waves,ice,seed:G.seed,rot:G.rot,id:MAPID}}
const drawWaterFxMaps=drawWaterFx;
drawWaterFx=function(onScr){drawWaterFxMaps(onScr);if(!VIS.on||CAM.z<.6||MAPID==='valera')return;const L=mapFxLists(),t=G.t;X.save();X.lineCap='round';
 for(const w of L.waves){if(!onScr(w.x,w.y)||!G.exp[(w.y|0)*N+(w.x|0)])continue;const ph=(t*.35+w.h)%1,a=Math.sin(ph*Math.PI)*.5;if(a<.05)continue;const k=(ph-.5)*1.1,cx=w.x+w.dx*k,cy=w.y+w.dy*k,px=-w.dy*.55,py=w.dx*.55;
  const p1=toScreenW(cx-px,cy-py),p2=toScreenW(cx+px,cy+py),pm=toScreenW(cx+w.dx*.18,cy+w.dy*.18);X.strokeStyle='rgba(240,252,255,'+a+')';X.lineWidth=1.5;X.beginPath();X.moveTo(p1.x,p1.y);X.quadraticCurveTo(pm.x,pm.y,p2.x,p2.y);X.stroke()}
 for(const g of L.ice){if(!onScr(g.x,g.y)||!G.exp[(g.y|0)*N+(g.x|0)])continue;const a=Math.pow(Math.max(0,Math.sin(t*.9+g.h)),8);if(a<.06)continue;const s=toScreenW(g.x,g.y);X.strokeStyle='rgba(235,248,255,'+(a*.9)+')';X.lineWidth=1.1;X.beginPath();X.moveTo(s.x-5,s.y);X.lineTo(s.x+5,s.y);X.moveTo(s.x,s.y-2.6);X.lineTo(s.x,s.y+2.6);X.stroke()}
 X.restore()};
// neve caindo em Krikwal (no lugar do pólen), maresia clara em Hamesfell
const atmoDrawMaps=atmoDraw;
atmoDraw=function(dt){if(!VIS.on||!G||MAPID!=='krikwal')return atmoDrawMaps(dt);const d=Math.min(.05,dt)*(paused?0:1);
 VIS.snow=VIS.snow||[];if(VIS.snow.length<60)for(let i=VIS.snow.length;i<60;i++)VIS.snow.push({x:R()*vw,y:R()*vh,v:14+R()*22,ph:R()*6,s:.6+R()*1.3});
 X.save();X.setTransform(dpr,0,0,dpr,0,0);for(const p of VIS.snow){p.x+=(8+Math.sin(G.t*.6+p.ph)*10)*d;p.y+=p.v*d;if(p.x>vw+10){p.x=-10;p.y=R()*vh}if(p.y>vh+10){p.y=-10;p.x=R()*vw}
  X.fillStyle='rgba(255,255,255,'+(.45+p.s*.25)+')';const z=p.s*2;X.fillRect(p.x-z/2,p.y-z/2,z,z)}X.restore();
 const pol=VIS.pollen;VIS.pollen=[];for(let i=0;i<34;i++)VIS.pollen.push({x:-1e5,y:-1e5,v:0,ph:0,leaf:false,s:0});atmoDrawMaps(dt);VIS.pollen=pol};
function mapTint(){const v=document.getElementById('vig');if(!v)return;
 v.style.background=MAPID==='krikwal'?'radial-gradient(ellipse 75% 70% at 50% 52%,rgba(0,0,0,0) 60%,rgba(20,30,52,.34) 100%),linear-gradient(180deg,rgba(190,215,255,.08),rgba(190,215,255,0) 45%)'
  :MAPID==='hamesfell'?'radial-gradient(ellipse 75% 70% at 50% 52%,rgba(0,0,0,0) 62%,rgba(8,22,40,.3) 100%),linear-gradient(180deg,rgba(255,236,190,.06),rgba(255,236,190,0) 40%)'
  :'radial-gradient(ellipse 75% 70% at 50% 52%,rgba(0,0,0,0) 62%,rgba(14,10,24,.3) 100%),linear-gradient(180deg,rgba(255,214,150,.05),rgba(255,214,150,0) 40%)'}

// ---------- IA adaptada ao terreno: no costeiro investe cedo em Docas e barcos (e numa segunda Doca) ----------
function aiBuildDock(ai,p,tc,minD){const fish=G.res.filter(r=>r.k==='fish'&&r.amt>0).map(r=>({r,d:hyp(r.x-tc.x,r.y-tc.y)})).filter(o=>o.d<38&&o.d>=minD).sort((a,b)=>a.d-b.d);
 for(const o of fish.slice(0,8)){const spot=findSpot('dock',o.r.x,o.r.y,6,ai.team);if(!spot)continue;const c=BT.dock.cost;if(!canPay(p,c))return false;pay(p,c);const b=placeBld('dock',ai.team,spot.x,spot.y,false);
  G.units.filter(u=>u.team===ai.team&&!u.dead&&u.cls==='vil'&&u.st!=='build').sort((a,c2)=>hyp(a.x-b.x,a.y-b.y)-hyp(c2.x-b.x,c2.y-b.y)).slice(0,2).forEach(v=>{v.st='build';v.gb=b;orderMove(v,b.x,b.y,b.s/2+.2)});return true}return false}
function aiMapTick(ai){if(!G||G.over||MAPID==='valera')return;if((ai.mapT||0)>G.t)return;ai.mapT=G.t+2;const p=G.P[ai.team];if(!p)return;const tc=G.blds.find(b=>b.team===ai.team&&b.type==='tc');if(!tc)return;
 const docks=G.blds.filter(b=>b.team===ai.team&&b.type==='dock'),boats=G.units.filter(u=>u.team===ai.team&&!u.dead&&u.cls==='boat').length;
 if(MAPID==='hamesfell'){
  if(!docks.length&&G.t>55&&p.w>=110){if(!aiBuildDock(ai,p,tc,0))ai.mapT=G.t+8}
  else if(docks.length===1&&docks[0].done&&p.age>=2&&boats>=3&&p.w>=260){const d0=docks[0];if(!aiBuildDock(ai,p,tc,hyp(d0.x-tc.x,d0.y-tc.y)+6))ai.mapT=G.t+15}
  const cap=[3,5,7][G.diff]||5;for(const dk of docks){if(!dk.done||dk.q.length||boats>=cap)continue;const c=costOf(p,'fboat');if(canPay(p,c)&&p.pop<p.cap&&p.f>=(c.f||0)+40){pay(p,c);dk.q.push({k:'fboat',cost:c});break}}}
 else if(MAPID==='krikwal'){if(!docks.length&&G.t>150&&p.w>=140&&(ai.dockFail||0)>=9&&!ai.krDock){ai.krDock=1;aiBuildDock(ai,p,tc,0)}}}
const aiTickMaps=aiTick;aiTick=function(ai,dt){aiTickMaps(ai,dt);try{aiMapTick(ai)}catch(e){ai.mapT=G?G.t+5:0;loopFault('IA (mapa)',e)}};

// ---------- início de partida: aplica o mapa escolhido (também em "Jogar de novo") ----------
const startGameMaps=startGame;
startGame=function(c1,g1,c2,g2,d,plan){plan=Object.assign({},plan||{});if(plan.map&&MAPS[plan.map])MAPID=plan.map;else plan.map=MAPID;
 MMBG2=null;EDGEM=null;KSTAMPS=null;for(const k in GBS)delete GBS[k];for(const k in GBAKE)delete GBAKE[k];VIS.mapfx=null;VIS.snow=[];
 const r=startGameMaps(c1,g1,c2,g2,d,plan);
 if(G){G.mapId=MAPID;MMBG2=buildMiniBg();mapTint();const m=mapOf();
  msg('🗺 Mapa: '+m.n+' — '+(MAPID==='krikwal'?'o gelo é transitável (só Docas sobre ele); pesque nos trechos de água gélida.':MAPID==='hamesfell'?'ilha cercada de mar: construa Docas na costa e domine os cardumes.':MAPID==='avalon'?'turfeiras alagadas deixam tropas lentas: dispute as cristas firmes e os vaus; a pesca no rio rende +10%.':MAPID==='shadar'?'deserto ao norte, savana ao sul: construa fazendas na várzea do rio ou nos oásis (+15%).':'rios com vaus e grandes lagos com peixes.'),'g')}
 return r};

// ---------- seletor de mapas na tela inicial (com prévia ilustrada 2.5D de cada ambiente) ----------
function mapPreviewTiles(id){const g0=G,id0=MAPID,S=id==='krikwal'?3191:id==='hamesfell'?5527:id==='avalon'?6283:7411;let m=null;
 const b0={x:Math.round(16*MK),y:Math.round(79*MK),team:0};G={bases:[b0,{x:b0.y,y:b0.x,team:1}],map:null};MAPID=id;
 try{m=id==='krikwal'?genMapKrik(S):id==='hamesfell'?genMapHam(S):id==='avalon'?genMapAvalon(S):genMap(S)}catch(e){console.warn('prévia do mapa',e)}finally{G=g0;MAPID=id0}return m}
const MAP_PREV={};
function drawMapPreview(cv2,id){const W=cv2.width,H=cv2.height,x=cv2.getContext('2d');x.clearRect(0,0,W,H);let m=MAP_PREV[id];if(!m){m=mapPreviewTiles(id);if(!m)return;MAP_PREV[id]=m}
 const K=id==='krikwal',HM=id==='hamesfell';
 const P={valera:[[110,154,62],[84,128,48],[150,122,76],[226,204,144],[70,140,176],[230,196,126],[126,116,106],[152,142,124],[90,108,64],[196,190,146]],
  krikwal:[[140,152,128],[228,235,243],[136,124,108],[184,188,190],[56,108,138],[240,244,250],[130,132,140],[100,102,110],[186,214,230],[170,196,210]],
  hamesfell:[[108,156,60],[82,128,46],[150,122,76],[238,222,170],[60,188,196],[230,196,126],[126,116,106],[152,142,124],[90,108,64],[196,190,146]],
  avalon:[[92,118,62],[74,100,52],[104,88,62],[150,136,98],[46,82,78],[168,152,110],[104,104,96],[124,122,108],[78,94,58],[140,110,70]]}[id]||(MAPS[id]&&MAPS[id].prevPal)||[[110,154,62],[84,128,48],[150,122,76],[226,204,144],[70,140,176],[230,196,126],[126,116,106],[152,142,124],[90,108,64],[196,190,146]];
 const img=x.createImageData(W,H),d=img.data,cx=W/2,top=H*.06,hw=W*.47,hh=H*.44;
 for(let py=0;py<H;py++)for(let px=0;px<W;px++){const sx=(px-cx)/hw,sy=(py-top)/hh;const u=(sy+sx)/2*N,v=(sy-sx)/2*N;const i=(py*W+px)*4;if(u<0||v<0||u>=N||v>=N){d[i+3]=0;continue}
  const ti=(v|0)*N+(u|0),t=m.tile[ti];let c=P[t].slice();const n=h2(px,py,5)*.1+fbm(u*.2,v*.2,9)*.16;
  if(t===4){const dep=m.wd[ti];if(HM){const f=clamp(dep/7,0,1);c=[60*(1-f)+14*f,188*(1-f)+58*f,196*(1-f)+116*f]}else c=c.map(q=>q*(1-clamp(dep/8,0,.45)))}
  if(K&&t===0&&fbm(u*.06,v*.06,21)>.55)c=c.map((q,k)=>q*.5+[232,238,246][k]*.5);
  if(t===6){const sh=(u-v)>0?.78:1.08;c=c.map(q=>q*sh);if(K||fbm(u*.3,v*.3,4)>.6)c=c.map((q,k)=>q*.55+[236,242,250][k]*.45)}
  const f=.9+n;d[i]=clamp(c[0]*f,0,255);d[i+1]=clamp(c[1]*f,0,255);d[i+2]=clamp(c[2]*f,0,255);
  const e=Math.min(u,v,N-u,N-v);d[i+3]=Math.round(255*clamp(e/2.5,0,1))}
 x.putImageData(img,0,0);
 const iso=(u,v)=>[cx+(u-v)/N*hw,top+(u+v)/N*hh];const items=[];
 for(let k=0;k<1400;k++){const u=h2(k,1,id.length)*N,v=h2(k,2,id.length)*N,ti=(v|0)*N+(u|0),t=m.tile[ti];if(m.block[ti]&&t!==6)continue;
  if(t===6&&h2(k,3,1)<.08)items.push({u,v,k:'peak'});else if((t===0||t===1||(K&&t===5))&&fbm(u*.09,v*.09,id.length*7)>.56&&h2(k,4,1)<.55)items.push({u,v,k:'tree'})}
 items.sort((a,b)=>(a.u+a.v)-(b.u+b.v));const mid0=MAPID;MAPID=id;try{
 for(const it of items){const[sx,sy]=iso(it.u,it.v);if(it.k==='peak'){const sp=peakSpr((it.u|0)%3);const s=.16;x.drawImage(sp.c,sx-sp.w*s/2,sy-sp.h*s+3,sp.w*s,sp.h*s)}else{const sp=treeSpr((it.v|0)%4);const s=.2;x.drawImage(sp.c,sx-sp.w*s/2,sy-sp.h*s+2,sp.w*s,sp.h*s)}}}finally{MAPID=mid0}
 if(HM){for(const[u,v]of[[22,8],[70,124],[132,60],[6,96]]){const[sx,sy]=iso(u,v);x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.moveTo(sx,sy-9);x.lineTo(sx+5,sy-1);x.lineTo(sx,sy-1);x.closePath();x.fill();x.fillStyle='#6a4626';x.beginPath();x.moveTo(sx-5,sy);x.lineTo(sx+6,sy);x.lineTo(sx+4,sy+2.4);x.lineTo(sx-3,sy+2.4);x.closePath();x.fill();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1;x.beginPath();x.ellipse(sx,sy+3,9,2.4,0,0,7);x.stroke()}}
 if(K){x.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<40;i++){x.beginPath();x.arc(h2(i,7,1)*W,h2(i,8,1)*H,.6+h2(i,9,1)*1.1,0,7);x.fill()}}
 // bases (marcadores)
 for(const[u,v,c]of[[16*MK,79*MK,'#4aa0ff'],[79*MK,16*MK,'#ff5a4a']]){const[sx,sy]=iso(u,v);x.fillStyle=c;x.strokeStyle='#1a1008';x.lineWidth=1.2;x.beginPath();x.moveTo(sx,sy-10);x.lineTo(sx+4,sy-3);x.lineTo(sx,sy);x.lineTo(sx-4,sy-3);x.closePath();x.fill();x.stroke()}}
function mapCards(){const host=document.getElementById('mapsel');if(!host)return;
 host.innerHTML=Object.entries(MAPS).map(([k,m])=>'<button class="mapc'+(k===MAPID?' on':'')+'" data-map="'+k+'" aria-pressed="'+(k===MAPID)+'"><canvas width="440" height="240" aria-hidden="true"></canvas><div class="mi"><b>'+m.ic+' '+m.n+'</b><em>'+m.sub+'</em><small>'+m.d+'</small><span class="mtags">'+m.tags.map(t=>'<i>'+t+'</i>').join('')+'</span></div></button>').join('');
 host.querySelectorAll('[data-map]').forEach(b=>{b.onclick=()=>{MAPID=b.dataset.map;try{localStorage.setItem('edd_map',MAPID)}catch(e){}host.querySelectorAll('.mapc').forEach(o=>{o.classList.toggle('on',o===b);o.setAttribute('aria-pressed',o===b)});SFX&&SFX.play&&SFX.play('click')}});
 const L=[...host.querySelectorAll('.mapc')];let i=0;const step=()=>{if(i>=L.length)return;try{drawMapPreview(L[i].querySelector('canvas'),L[i].dataset.map)}catch(e){console.warn(e)}i++;setTimeout(step,30)};setTimeout(step,60)}
{const st=document.querySelector('#title .tstart');if(st&&!document.getElementById('mapsel')){const h=document.createElement('h2');h.className='tsec';h.innerHTML='<span>VI</span>Mapa';const g=document.createElement('div');g.className='maps';g.id='mapsel';st.parentNode.insertBefore(h,st);st.parentNode.insertBefore(g,st)}
 const css=document.createElement('style');css.textContent=`
.maps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:6px}
.mapc{display:flex;flex-direction:column;gap:0;padding:0;text-align:left;cursor:pointer;border-radius:12px;overflow:hidden;background:linear-gradient(180deg,rgba(44,30,14,.92),rgba(18,12,6,.95));border:2px solid rgba(184,137,58,.45);color:#f2e6c8;transition:transform .12s,border-color .12s,box-shadow .12s;min-width:0}
.mapc:hover{transform:translateY(-2px);border-color:rgba(232,196,106,.8)}
.mapc.on{border-color:#f0cc6a;box-shadow:0 0 0 2px rgba(240,204,106,.35),0 10px 26px rgba(0,0,0,.55)}
.mapc canvas{display:block;width:100%;aspect-ratio:440/240;height:auto;background:radial-gradient(ellipse at 50% 55%,rgba(255,236,190,.08),rgba(0,0,0,0) 70%)}
.mapc .mi{display:flex;flex-direction:column;gap:3px;padding:8px 10px 10px}
.mapc .mi b{font:900 clamp(14px,1.5vw,17px) Cinzel,serif;color:#f0cc6a;letter-spacing:.03em}
.mapc .mi em{font-style:normal;font-size:12px;color:#d8b878;opacity:.95}
.mapc .mi small{font-size:12px;line-height:1.35;color:#e8dcc0;opacity:.88}
.mapc .mtags{display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}
.mapc .mtags i{font-style:normal;font-size:11px;padding:2px 7px;border-radius:999px;background:rgba(240,204,106,.14);border:1px solid rgba(240,204,106,.35);color:#f4dc98;white-space:nowrap}
.mapc.on .mi b::after{content:' ✓';color:#9cf0a8}
@media (max-width:760px){.maps{grid-template-columns:1fr}.mapc{flex-direction:row;align-items:stretch}.mapc canvas{width:42%;flex:0 0 42%;aspect-ratio:auto;object-fit:contain}.mapc .mi{padding:7px 9px}.mapc .mi small{font-size:11.5px}}
@media (max-width:420px){.mapc canvas{width:36%;flex-basis:36%}.mapc .mi small{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}}`;document.head.appendChild(css);
 mapCards()}
if(typeof Conteudo!=='undefined')Conteudo.mapa=function(id,def){if(!id||!def||!def.gen)return false;MAPS[id]=Object.assign({n:id,sub:'',ic:'🗺',d:'',tags:[],edge:[11,8,5]},def);const g0=genMap;const prev=genMap;genMap=function(S){return MAPID===id?def.gen(S,mapFinish):prev(S)};if(def.populate){const pp=populateMap;populateMap=function(){return MAPID===id?def.populate(mapPopTools()):pp()}}mapCards();return true};

// ================= Fauna e flora com base científica para Krikwal e Hamesfell =================
// Krikwal = taiga/tundra escandinava (Fennoscândia): abeto-da-noruega (Picea abies) nos solos úmidos, pinheiro-silvestre
// (Pinus sylvestris) nos secos, bétula-pubescente (Betula pubescens) misturada; sub-bosque de mirtilo, arando-vermelho e
// camarinha; liquens (Cladonia) no chão. Fauna: rena, lebre-da-montanha, lobo, urso-pardo, lince-euroasiático e glutão.
// Hamesfell = costa temperada do Atlântico Norte: praias com dunas de estorno (Ammophila arenaria), linha de algas e
// florestas de laminárias na água rasa, urzal (Calluna vulgaris) no interior; cervo-vermelho, coelho, javali, raposa-vermelha,
// lince raro e foca-comum nas praias e costões; cardumes de arenque e bacalhau.
// ---------- novas espécies ----------
Object.assign(UT,{
 rena:AN('Rena','🦌',60,200,'herd',{spd:1.05,fs:2.8,r:.32}),
 lebre:AN('Lebre-da-montanha','🐇',12,35,'flee',{spd:1.15,fs:2.9,r:.18,small:1}),
 lince:AN('Lince-euroasiático','🐈',110,90,'terr',{atk:8,rate:1.1,spd:1,fs:3.1,r:.3,leash:7}),
 glutao:AN('Glutão','🦡',120,110,'terr',{atk:9,rate:1.2,spd:.85,fs:2.6,r:.3,leash:6}),
 raposa:AN('Raposa-vermelha','🦊',30,45,'flee',{atk:4,spd:1.1,fs:3,r:.24,small:1}),
 foca:AN('Foca-comum','🦭',80,240,'flee',{spd:.6,fs:2.2,r:.36,amph:1})});
Object.assign(ETH,{
 rena:{role:'prey',al:7.5,fid:4.6,coh:3.2,drink:[90,150],grp:1,act:[.6,.2,.2]},
 lebre:{role:'prey',al:5,fid:1.6,coh:2.2,freeze:1,small:1,act:[.6,.25,.15]},
 lince:{role:'pred',al:7,solo:1,stalk:1,hunt:[200,320],prey:{lebre:1,rabbit:1,rena:.7,deer:.6,raposa:.3},act:[.25,.25,.5],avoid:5,retreat:.4},
 glutao:{role:'def',al:5,warn:3,charge:1.6,coh:0,forage:1,act:[.5,.2,.3],retreat:.35},
 raposa:{role:'pred',al:6,solo:1,stalk:1,hunt:[120,200],prey:{rabbit:1,lebre:.8},act:[.35,.25,.4],avoid:6,retreat:.5},
 foca:{role:'prey',al:6,fid:3,coh:2.6,act:[.3,.2,.5]}});
ETH.wolf.prey=Object.assign({},ETH.wolf.prey,{rena:1,lebre:.6});
// focas só na água junto à costa ou deitadas na praia/costão
const spotOKMaps=spotOK;spotOK=function(type,x,y,self,loose){if(type==='foca'){const t=tileAt(x,y);if(!((t===4&&nearLand(x|0,y|0))||((t===3||t===7||t===0)&&nearWater(x,y,1.4))))return false}return spotOKMaps(type,x,y,self,loose)};
// ---------- arte das novas espécies (mesma base articulada dos outros animais) ----------
const FA_RENA=Object.assign({},FA_DEER,{C:['#a89a88','#7a6c5c','#463a2e'],belly:'#f2ece0',lw:3.4,fur:'rgba(60,50,40,.3)',
 coat:(x,L,y0)=>{x.fillStyle='rgba(244,240,230,.62)';x.beginPath();x.ellipse(11,-37+y0,7,6.4,0,0,7);x.fill();x.fillStyle='rgba(60,48,36,.25)';x.beginPath();x.ellipse(-4,-31.5+y0,13,2.2,0,0,7);x.fill()}});
const FA_LINCE=Object.assign({},FA_PUMA,{C:['#cdb394','#a08868','#5c4a36'],belly:'#f2ead8',
 coat:(x,L,y0)=>{x.fillStyle='rgba(70,50,30,.5)';for(let i=0;i<16;i++){const px=-15+h2(i,3,41)*28,py=-27+h2(i,4,41)*7;x.beginPath();x.ellipse(px,py+y0,1,.75,0,0,7);x.fill()}},
 tail:(x,F,y0)=>{x.lineCap='round';x.strokeStyle=OL;x.lineWidth=4.6;x.beginPath();x.moveTo(-19,-26+y0);x.lineTo(-24,-22.5+y0);x.stroke();x.strokeStyle='#a08868';x.lineWidth=3;x.stroke();x.strokeStyle='#1a120a';x.beginPath();x.moveTo(-23,-23.2+y0);x.lineTo(-24.4,-22.2+y0);x.stroke();x.lineCap='butt'},
 head:(x,F,C,v)=>{FA_PUMA.head(x,F,C,v);x.strokeStyle='#1a120a';x.lineWidth=1;x.beginPath();x.moveTo(-3.3,-8.4);x.lineTo(-3.8,-12);x.moveTo(3.3,-8.8);x.lineTo(3.6,-12.4);x.stroke();
  x.fillStyle='rgba(244,236,220,.9)';pth(x,[[-2,2],[-3.6,5.4],[-.4,4],[1,6],[2.4,3.6]]);x.fill()}});
const FA_GLUTAO=Object.assign({},FA_BEAR,{C:['#5c4434','#3a2a1e','#1a120a'],
 coat:(x,L,y0)=>{x.fillStyle='rgba(196,160,110,.75)';x.beginPath();x.ellipse(-2,-21+y0,13,2,0,0,7);x.fill()}});
const FA_RAPOSA=Object.assign({},FA_WOLF,{C:['#e2883a','#b85e26','#5e2e10'],belly:'#f6efe4'});
function drawFaRena(x,F){faQuad(x,F,FA_RENA)}
function drawFaLince(x,F){faQuad(x,F,FA_LINCE)}
function drawFaGlutao(x,F){x.save();x.scale(.62,.62);faQuad(x,F,FA_GLUTAO);x.restore()}
function drawFaRaposa(x,F){x.save();x.scale(.74,.74);faQuad(x,F,FA_RAPOSA);x.restore()}
function drawFaLebre(x,F,tc){drawFaRabbit(x,F,tc);x.save();x.globalCompositeOperation='source-atop';x.fillStyle='rgba(246,249,253,.74)';x.fillRect(-60,-70,120,80);x.restore()}
function drawFaFoca(x,F){const v=F.v||'',dead=v==='x',alert=v==='a',C=['#a4aab0','#727880','#3e444a'],ph=F.walk?F.ph:0,hump=F.walk?Math.abs(Math.sin(ph))*2.4:0;x.save();if(dead)x.scale(1,.82);
 const y0=-hump;
 pth(x,[[-28,-6+y0*.4],[-36,-11],[-33,-5],[-37,0],[-28,-2]]);fst(x,lg(x,-37,0,-28,0,[C[2],C[1]]),.9);
 ell(x,-4,-9+y0,25,8.6);fst(x,rg(x,-8,-14+y0,26,[C[0],C[1],C[2]]),1.1);
 ell(x,-4,-4.6+y0*.6,20,3.6);x.fillStyle='rgba(222,226,228,.55)';x.fill();
 x.fillStyle='rgba(50,56,62,.45)';for(let i=0;i<9;i++){x.beginPath();x.ellipse(-20+h2(i,1,51)*34,-15+h2(i,2,51)*8+y0,1.3,.9,0,0,7);x.fill()}
 x.save();x.translate(8,-3+y0*.6);x.rotate(F.walk?Math.sin(ph)*.5:.2);ell(x,2,1,4.6,1.8,.4);fst(x,C[2],.8);x.restore();
 const hy=-15+y0-(alert?3.2:0);ell(x,19,hy,7,6.2);fst(x,rg(x,17,hy-2,7,[C[0],C[1],C[2]]),1.1);ell(x,24.6,hy+1.6,3.6,2.8);fst(x,'#8a9096',.8);
 if(!dead){ell(x,20.6,hy-1.6,1.5,1.6);x.fillStyle='#0c0e10';x.fill();x.fillStyle='rgba(255,255,255,.8)';x.fillRect(20.2,hy-2.6,.6,.6)}else{x.strokeStyle='#1a1c1e';x.lineWidth=.8;x.beginPath();x.moveTo(19.6,hy-1.6);x.lineTo(21.6,hy-1.6);x.stroke()}
 x.fillStyle='#16181a';x.beginPath();x.ellipse(27.4,hy+1,.7,.5,0,0,7);x.fill();
 x.strokeStyle='rgba(240,240,236,.7)';x.lineWidth=.4;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(25.5,hy+2.4);x.lineTo(30,hy+2+i*1.4);x.stroke()}x.restore()}
for(const[k,fn,dim]of[['rena',drawFaRena,[100,100]],['lince',drawFaLince,[90,58]],['glutao',drawFaGlutao,[64,50]],['raposa',drawFaRaposa,[72,52]],['lebre',drawFaLebre,[60,56]],['foca',drawFaFoca,[92,44]]]){FA_DRAW[k]=fn;FA_DIM[k]=dim;PRO_DEF['an_'+k]={W:dim[0],H:dim[1],k:.5,fr:[]};PRO_DRAW['an_'+k]=fn}

// ---------- flora boreal: abeto-da-noruega (v0, v1), pinheiro-silvestre (v2) e bétula-pubescente sem folhas no inverno (v3) ----------
const spruceSpr=pineSpr;
function scotsPineSpr(){return sprite('treek2',56,84,(x,w,h)=>{const cx=w/2,by=h-8;softShadow(x,cx+6,by,16,5.6,.3);
 // tronco alto e reto, alaranjado na parte de cima (casca típica do pinheiro-silvestre)
 pth(x,[[cx-3,by],[cx-2,by-54],[cx+2,by-54],[cx+3,by]]);fst(x,lg(x,0,by,0,by-54,['#4a3020','#7a4a2c','#c8743c','#d88a48']),1);
 x.strokeStyle='rgba(40,20,10,.5)';x.lineWidth=.5;for(let i=0;i<7;i++){x.beginPath();x.moveTo(cx-2,by-6-i*7);x.lineTo(cx+1.5,by-8-i*7);x.stroke()}
 x.strokeStyle='#6a3e20';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(cx,by-44);x.lineTo(cx-11,by-52);x.moveTo(cx,by-50);x.lineTo(cx+12,by-58);x.moveTo(cx,by-38);x.lineTo(cx+9,by-42);x.stroke();
 // copa achatada e irregular, em tufos verde-azulados com neve por cima
 const cl=[[-12,-54,8,4.6],[11,-60,9,4.8],[0,-64,10,5.4],[-4,-58,7,4],[8,-44,6,3.4],[-6,-68,6,3.2]];
 for(const[ox,oy,rx,ry]of cl){ell(x,cx+ox,by+oy,rx,ry);fst(x,rg(x,cx+ox-2,by+oy-1,rx*1.3,['#4e7a62','#2c5040','#163024']),.9);
  ell(x,cx+ox-1,by+oy-ry*.55,rx*.8,ry*.45);x.fillStyle='rgba(248,251,255,.92)';x.fill()}})}
function birchSpr(){return sprite('treek3',56,84,(x,w,h)=>{const cx=w/2,by=h-8;softShadow(x,cx+6,by,14,5,.26);
 // tronco branco com marcas escuras e galhos finos sem folhas (inverno)
 pth(x,[[cx-2.6,by],[cx-1.4,by-50],[cx+1.4,by-50],[cx+2.6,by]]);fst(x,lg(x,cx-3,0,cx+3,0,['#d8d8d0','#f6f6f0','#b8b8b0']),1);
 x.fillStyle='#2a2622';for(let i=0;i<9;i++){const yy=by-4-i*5.4-h2(i,1,71)*2;x.fillRect(cx-2.2+h2(i,2,71)*1.6,yy,1.4+h2(i,3,71)*1.4,.9)}
 x.lineCap='round';const br=(x0,y0,a,L,d)=>{if(d>4||L<2.4)return;const x1=x0+Math.cos(a)*L,y1=y0+Math.sin(a)*L;x.strokeStyle=d<2?'#5a4a40':'#7a6658';x.lineWidth=Math.max(.4,1.6-d*.35);x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();
  br(x1,y1,a-.42-h2(d,L|0,7)*.2,L*.72,d+1);br(x1,y1,a+.38+h2(L|0,d,8)*.2,L*.7,d+1)};
 br(cx,by-30,-1.95,13,0);br(cx,by-38,-1.2,12,0);br(cx,by-46,-1.57,12,0);br(cx,by-24,-2.4,9,1);br(cx,by-27,-.8,9,1);
 x.fillStyle='rgba(180,150,90,.55)';for(let i=0;i<24;i++){x.beginPath();x.ellipse(cx-16+h2(i,5,72)*32,by-66+h2(i,6,72)*30,1.1,.6,0,0,7);x.fill()}
 x.fillStyle='rgba(250,252,255,.85)';for(let i=0;i<14;i++){x.beginPath();x.ellipse(cx-12+h2(i,7,73)*24,by-62+h2(i,8,73)*26,1.8,.7,0,0,7);x.fill()}})}
pineSpr=function(v){v=((v%4)+4)%4;return v===2?scotsPineSpr():v===3?birchSpr():spruceSpr(v)};

// ---------- detalhes de chão com espécies reais ----------
let FSTAMPS=null;
function floraStamps(){if(FSTAMPS)return FSTAMPS;const S=2,mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w*S;c.height=h*S;const x=c.getContext('2d');x.scale(S,S);f(x,w,h);return{c,w,h}};
 const lichen=(x,w,h)=>{for(let i=0;i<9;i++){const px=2+h2(i,1,81)*(w-4),py=h-2-h2(i,2,81)*(h-4),r=1+h2(i,3,81)*1.6;x.fillStyle=i%3?'rgba(214,220,196,.9)':'rgba(186,196,170,.9)';x.beginPath();x.arc(px,py,r,0,7);x.fill();x.fillStyle='rgba(255,255,250,.5)';x.beginPath();x.arc(px-.4,py-.4,r*.45,0,7);x.fill()}};
 const shrub=(cols,berry)=>(x,w,h)=>{x.fillStyle='rgba(30,40,40,.25)';x.beginPath();x.ellipse(w/2+1,h-1.5,w*.36,1.3,0,0,7);x.fill();for(let i=0;i<14;i++){const px=w/2+(h2(i,1,82)-.5)*w*.7,py=h-2-h2(i,2,82)*(h-4);x.fillStyle=cols[i%cols.length];x.beginPath();x.ellipse(px,py,1.3,.9,h2(i,3,82)*3,0,7);x.fill()}
  if(berry)for(let i=0;i<4;i++){x.fillStyle=berry;x.beginPath();x.arc(w/2+(h2(i,4,82)-.5)*w*.5,h-3-h2(i,5,82)*(h-6),.8,0,7);x.fill()}};
 const marram=(x,w,h)=>{x.fillStyle='rgba(120,100,60,.25)';x.beginPath();x.ellipse(w/2+1,h-1.2,w*.34,1.2,0,0,7);x.fill();for(let i=0;i<9;i++){const a=-1.25+i*(2.5/8),L=8+h2(i,1,83)*5;x.strokeStyle=i%2?'#c8c890':'#9aa868';x.lineWidth=.8;x.lineCap='round';x.beginPath();x.moveTo(w/2+(i-4)*.4,h-1.5);x.quadraticCurveTo(w/2+Math.sin(a)*L*.2,h-L*.6,w/2+Math.sin(a)*L*.6,h-1.5-Math.cos(a)*L);x.stroke()}};
 const kelp=(x,w,h)=>{for(let i=0;i<5;i++){x.strokeStyle=i%2?'rgba(90,70,30,.55)':'rgba(60,80,40,.5)';x.lineWidth=1.2;x.beginPath();x.moveTo(w/2+(i-2)*2,h-1);x.quadraticCurveTo(w/2+(i-2)*2+3,h/2,w/2+(i-2)*3,2);x.stroke()}};
 FSTAMPS={lichen:[mk(14,8,lichen),mk(10,6,lichen)],crowberry:[mk(12,7,shrub(['#2e4a2e','#3a5a34','#1e3220'],'#1a1420'))],lingon:[mk(12,7,shrub(['#2e5a30','#447040'],'#c8282a'))],
  heather:[mk(12,7,shrub(['#7a4a6a','#9a5a84','#5e3a50','#6a7a4a']))],marram:[mk(14,13,marram),mk(11,11,marram)],kelp:[mk(12,12,kelp)]};return FSTAMPS}
function chunkFlora(g,X0,Y0,CH,SC){g.setTransform(SC,0,0,SC,-X0*SC,-Y0*SC);const ST=floraStamps(),M=G.map,CS=11,S1=(G.seed%977)+577,K=MAPID==='krikwal';
 const put=(s,px,py)=>g.drawImage(s.c,px-s.w/2,py-s.h,s.w,s.h);
 const gx0=Math.floor((X0-10)/CS),gx1=Math.ceil((X0+CH+10)/CS),gy0=Math.floor((Y0-14)/CS),gy1=Math.ceil((Y0+CH+4)/CS);
 for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const px=gx*CS+h2(gx,gy,S1+1)*CS,py=gy*CS+h2(gx,gy,S1+2)*CS,u=(px/(TW/2)+py/(TH/2))/2,v=(py/(TH/2)-px/(TW/2))/2;if(u<0||v<0||u>=N||v>=N)continue;
  const ti=(v|0)*N+(u|0),t=M.tile[ti],r=h2(gx,gy,S1+3),q=h2(gx,gy,S1+4);if(M.dirt&&M.dirt[ti]>.5)continue;
  if(K){if((t===0||t===2)&&r<.2)put(ST.lichen[(q*2)|0],px,py);else if(t===0&&r<.27)put(q<.5?ST.crowberry[0]:ST.lingon[0],px,py);else if(t===7&&r<.08)put(ST.lichen[1],px,py)}
  else{if(t===3&&r<.16&&!nearWater(u,v,1.6))put(ST.marram[(q*2)|0],px,py);else if(t===4&&M.wd[ti]<1.6&&r<.22)put(ST.kelp[0],px,py);else if((t===2||t===0)&&r<.05&&M.lit&&M.lit[ti]<.2)put(ST.heather[0],px,py)}}}
const chunkDetailFlora=chunkDetail;chunkDetail=function(g,X0,Y0,CH,SC){chunkDetailFlora(g,X0,Y0,CH,SC);if(MAPID!=='valera')chunkFlora(g,X0,Y0,CH,SC)};

// ---------- nomes reais dos recursos naturais de cada ambiente ----------
function natName(r){if(MAPID==='krikwal'){if(r.k==='tree'){const v=r.v%4;return v===2?'Pinheiro-silvestre':v===3?'Bétula-pubescente':'Abeto-da-noruega'}if(r.k==='bush')return'Arandos (mirtilo e arando-vermelho)';if(r.k==='fish')return'Cardume de trutas-árticas e salmões'}
 if(MAPID==='hamesfell'){if(r.k==='tree'){const v=r.v%4;return v===3?'Pinheiro-silvestre':v===2?'Bétula':v===1?'Freixo':'Carvalho'}if(r.k==='bush')return'Amoreiras-silvestres';if(r.k==='fish'){const sea=G.map.wd&&waterComps()[(r.y|0)*N+(r.x|0)]===waterComps()[0];return sea?'Cardume de arenques e bacalhaus':'Peixes de água doce (trutas)'}}return null}
const renderPanelFlora=renderPanel;renderPanel=function(){renderPanelFlora();try{if(!sel.length&&selRes){const nm=natName(selRes);if(nm){const h=document.querySelector('#info h3');if(h)h.textContent=nm}}}catch(e){}};



/* ======================= p112: EXPANSÃO — dois mapas novos: Cânion dos Antigos e Eryndor =======================
 Registrados pela mesma API dos outros (Conteudo.mapa). Bônus de mapa entram nas camadas centrais já existentes:
 economia → mapGatherMul; velocidade/alcance → stat; resistência de construção → dmg. Os mapas antigos não são tocados.
 Ambos são espelhados na diagonal (x↔y) como os demais, então as duas bases têm o mesmo terreno. */
const MAPX={canion:{hiRng:1,hiDef:.85},eryndor:{fert:1.15,anc:1.15,dense:.8}};
// ---------------- CÂNION DOS ANTIGOS ----------------
// 5 areia vermelha · 2 terra de arenito · 1 cerrado seco · 0 oásis (fértil) · 7 platô elevado · 6 paredão · 4 rio · 9 vau/ponte natural · 3 margem
const CAN_CROSS=[34,66,96,126,158];
function genMapCanion(S){const tile=new Uint8Array(N*N);
 const oases=[[22,52],[38,74],[30,36]],basins=[[48,48,11],[14,81,13],[30,64,8],[52,78,7]];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X_=x/MK,Y_=y/MK,a=Math.min(X_,Y_),b=Math.max(X_,Y_),i=y*N+x,sm=X_+Y_,ad=Math.abs(X_-Y_);
  const n=fbm(a*.07,b*.07,S);let t=n>.58?2:n<.34?1:5;
  // platôs elevados (transitáveis): vantagem para quem atira de cima
  const hi=fbm(a*.06,b*.06,S+17);if(hi>.6)t=7;
  // paredões: faixas de crista que formam desfiladeiros, longe das bacias abertas
  const ridge=1-Math.abs(fbm(a*.085,b*.085,S+23)*2-1);let open=false;for(const[bx,by,r]of basins){const bA=Math.min(bx,by),bB=Math.max(bx,by);if(hyp(a-bA,b-bB)<r){open=true;break}}
  if(!open&&ridge>.9&&ad>6)t=6;
  if(!open&&hi>.72&&ridge>.78&&ad>8)t=6;// bordas íngremes dos platôs mais altos
  // rio estreito no fundo do cânion (diagonal), com paredões nas margens e travessias
  const rw=1.25+fbm(sm*.1,3,S+31)*.5;const cross=CAN_CROSS.some(f=>Math.abs(sm-f)<2.3);
  if(ad<rw)t=cross?9:4;else if(ad<rw+.8)t=cross?2:3;else if(ad<rw+2.6&&!cross&&!open&&fbm(sm*.2,7,S+5)>.3)t=6;
  for(const[ox,oy]of oases){const dd=hyp(a-ox,b-oy)+(fbm(a*.4,b*.4,S+2)-.5)*1.2;if(dd<1.5)t=4;else if(dd<2.3)t=3;else if(dd<4.6)t=0}
  tile[i]=t}
 const m=mapFinish(tile,7);return m}
// arte: mesa de arenito avermelhado no lugar dos picos cinza, arco natural nas pontes
function mesaSpr(v){v=((v%5)+5)%5;return sprite('mesa2_'+v,150,140,(x,w,h)=>{const by=h-12,cx=w/2+[0,-6,8,-3,5][v],H=[58,44,70,50,64][v],W=[44,36,50,40,46][v],j=k=>((Math.sin(k*12.9898+v*78.233)*43758.5453)%1+1)%1;
 softShadow(x,w/2+10,by+2,64,13,.34);
 // contorno do topo irregular (platô)
 const top=[];const n=9;for(let k=0;k<=n;k++){const t=k/n;top.push([cx-W+2*W*t,by-H-(j(k)-.5)*10-(k===0||k===n?-8:0)])}
 // face frontal (paredão vertical com base alargada)
 pth(x,[[cx-W-10,by],...top.map(p=>[p[0]+(p[0]<cx?-2:2),p[1]+10]),[cx+W+12,by]]);fst(x,lg(x,cx-W,0,cx+W,0,['#d88a58','#b8683e','#8a4a2c','#6a3620']),1.3,'rgba(54,24,12,.92)');
 // estratos de arenito
 x.save();pth(x,[[cx-W-10,by],...top.map(p=>[p[0],p[1]+10]),[cx+W+12,by]]);x.clip();
 for(let k=0;k<7;k++){const yy=by-H+14+k*(H/7);x.strokeStyle=k%2?'rgba(120,52,24,.45)':'rgba(240,170,110,.28)';x.lineWidth=k%2?1.6:2.4;x.beginPath();x.moveTo(cx-W-12,yy+j(k+3)*3);for(let s=1;s<=6;s++)x.lineTo(cx-W-12+s*(2*W+24)/6,yy+(j(k*7+s)-.5)*4);x.stroke()}
 // sulcos verticais de erosão
 x.strokeStyle='rgba(60,26,12,.35)';x.lineWidth=1.2;for(let k=0;k<6;k++){const xx=cx-W+8+k*(2*W-16)/5+(j(k+9)-.5)*6;x.beginPath();x.moveTo(xx,by-H+10);x.lineTo(xx+(j(k)-.5)*5,by-2);x.stroke()}
 // sombra do lado direito
 x.fillStyle='rgba(50,20,10,.28)';x.fillRect(cx+W*.35,by-H-12,W,H+14);x.restore();
 // topo iluminado com vegetação rasteira
 pth(x,[...top,...top.slice().reverse().map(p=>[p[0],p[1]+9])]);fst(x,lg(x,0,by-H-8,0,by-H+8,['#f0b880','#d89660']),1,'rgba(54,24,12,.8)');
 x.fillStyle='rgba(120,130,60,.7)';for(let k=0;k<4;k++){const p=top[1+k*2];x.beginPath();x.ellipse(p[0]+4,p[1]+4,5,2.2,0,0,7);x.fill()}
 // detritos no pé do paredão
 x.fillStyle='#9a5a36';for(let k=0;k<5;k++){x.beginPath();x.ellipse(cx-W+j(k+20)*2*W,by-2+j(k)*3,3+j(k+1)*3,2,0,0,7);x.fill()}})}
function archSpr(){return sprite('arcoNat',120,80,(x,w,h)=>{const by=h-8;softShadow(x,w/2,by,52,8,.3);
 pth(x,[[8,by],[14,by-40],[30,by-56],[w-30,by-56],[w-14,by-40],[w-8,by],[w-28,by],[w-32,by-26],[w/2,by-38],[32,by-26],[28,by]]);fst(x,lg(x,0,by-56,0,by,['#e6a470','#c27648','#8a4a2c']),1.4,'rgba(60,28,14,.9)');
 x.strokeStyle='rgba(110,50,26,.5)';x.lineWidth=1;for(let k=0;k<3;k++){x.beginPath();x.moveTo(16,by-44+k*8);x.quadraticCurveTo(w/2,by-62+k*8,w-16,by-44+k*8);x.stroke()}})}
function caveSpr(){return sprite('caverna',60,46,(x,w,h)=>{const by=h-6;softShadow(x,w/2,by,26,6,.3);pth(x,[[4,by],[10,by-26],[26,by-38],[44,by-32],[56,by]]);fst(x,lg(x,0,0,w,0,['#d08a58','#a8623a','#7a4026']),1.2,'rgba(60,28,14,.9)');
 pth(x,[[20,by],[22,by-16],[30,by-22],[38,by-16],[40,by]]);fst(x,'#1e120c',0)})}
function okOre(x,y){x=Math.round(x);y=Math.round(y);return inMap(x,y)&&!G.map.block[y*N+x]&&![4,9].includes(G.map.tile[y*N+x])&&!G.resAt[y*N+x]}
function ore2(x,y){return okOre(x,y)&&okOre(y,x)&&okOre(x+1,y)&&okOre(y,x+1)&&okOre(x,y+1)&&okOre(y+1,x)}
function populateCanion(P){const{farBase,spawnA,feat,fishAt}=P;const T=(x,y)=>tileAt(x,y),sm=(x,y)=>(x+y)/MK;
 swapAnimals('deer','gazelle');swapAnimals('peacock','raposa');swapAnimals('rabbit','lebre');
 // vegetação de clima seco: juníperos e acácias esparsas; palmeiras nos oásis
 feat((x,y)=>T(x,y)===1&&farBase(x,y,9),(x,y)=>placeForest(x,y,ri(3,7),2.5),18);
 feat((x,y)=>T(x,y)===0&&farBase(x,y,6),(x,y)=>placeForest(x,y,ri(3,5),1.6),6);
 feat((x,y)=>T(x,y)===2&&farBase(x,y,10),(x,y)=>placeForest(x,y,ri(2,4),2),8);
 // rochas: muita pedra e ouro nas encostas dos platôs (disputa pelo terreno alto)
 feat((x,y)=>T(x,y)===7&&farBase(x,y,13&&ore2(x,y)),(x,y)=>{placeStone(x,y,2000);placeStone(x+1,y,2000)},4);
 feat((x,y)=>T(x,y)===7&&T(x+1,y)===7&&farBase(x,y,15&&ore2(x,y)),(x,y)=>{placeGold(x,y,2400);placeGold(x+1,y,2400)},4);
 feat((x,y)=>[2,5].includes(T(x,y))&&farBase(x,y,14&&ore2(x,y)),(x,y)=>{placeIron(x,y,1800);placeIron(x+1,y,1800)},3);
 feat((x,y)=>T(x,y)===0&&farBase(x,y,8),(x,y)=>placeBerries(x,y,5),3);
 feat((x,y)=>T(x,y)===1&&farBase(x,y,11),(x,y)=>placeBerries(x,y,4),2);
 feat((x,y)=>T(x,y)===4&&nearLand(x,y)&&farBase(x,y,6),fishAt,16);
 // fauna de terreno rochoso e árido (com a IA de sempre)
 feat((x,y)=>[5,2,1].includes(T(x,y))&&farBase(x,y,10),(x,y)=>spawnA('gazelle',x,y,ri(2,4),3),2.4);
 feat((x,y)=>[2,7].includes(T(x,y))&&farBase(x,y,12),(x,y)=>spawnA('raposa',x,y,ri(1,2),2),1.6);
 feat((x,y)=>[5,7].includes(T(x,y))&&farBase(x,y,12),(x,y)=>spawnA('jararaca',x,y,1,1),2);
 feat((x,y)=>T(x,y)===7&&farBase(x,y,22),(x,y)=>spawnA('puma',x,y,1,1),.8);
 feat((x,y)=>T(x,y)===1&&farBase(x,y,10),(x,y)=>spawnA('lebre',x,y,ri(2,3),2),1.4);
 feat((x,y)=>[5,2].includes(T(x,y))&&farBase(x,y,18),(x,y)=>spawnA('camel',x,y,ri(2,3),2),.8);
 mapDeco((t,x,y,r)=>{if(t===7&&r<.06)G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.7+h2(x,y,5)*.6,v:0});else if(t===5&&r<.006)G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.5,v:0});else if(t===3&&r<.25)G.deco.push({k:'reed',x:x+.4,y:y+.5,sc:1,v:0})});
 // cavernas na base dos paredões e ruínas antigas nas bacias
 let nc=0;for(let k=0;k<4000&&nc<10;k++){const s=halfSpot((x,y)=>T(x,y)!==6&&T(x,y)!==4&&T(x,y+1)===6&&farBase(x,y,12));if(!s)continue;for(const[px,py]of[[s.x,s.y],[s.y,s.x]])G.deco.push({k:'cave',x:px+.5,y:py+.6,sc:1,v:0});nc++}
 for(let k=0;k<4;k++){const s=halfSpot((x,y)=>[5,2].includes(T(x,y))&&farBase(x,y,14));if(!s)continue;for(const[px,py]of[[s.x,s.y],[s.y,s.x]])for(let j=0;j<4;j++)G.deco.push({k:'ruina',x:px+.5+(j%2)*1.4,y:py+.5+(j>>1)*1.2,sc:.9+h2(px,j,3)*.3,v:j%3})}
 // arcos naturais sobre as travessias do rio
 for(const f of CAN_CROSS){const c=f*MK/2;G.deco.push({k:'arch',x:c+.5,y:c+.5,sc:1.8,v:0})}
 G.deco=G.deco.filter(d=>d.k!=='peak'||h2(d.x*7|0,d.y*7|0,11)<.6);for(const d of G.deco)if(d.k==='peak'){d.k='mesa';d.v=(h2(d.x*3|0,d.y*3|0,5)*5)|0}// mesmo volume de sprites que os picos de Val'era
 validateWildlife()}
Conteudo.mapa('canion',{n:'Cânion dos Antigos',sub:'Arenito vermelho · desfiladeiros, platôs e oásis',ic:'🏜',
 d:'Paredões de arenito avermelhado cortados por um rio estreito no fundo do cânion. Cinco travessias (vaus e arcos naturais) ligam os dois lados, e bacias abertas dão espaço para bases e exércitos. Os platôs elevados dão alcance extra a quem atira de cima e reforçam torres e fortalezas; os oásis são as únicas terras verdes. Gazelas, raposas, lebres, serpentes, pumas e camelos.',
 tags:['★ Terreno alto: +1 de alcance','Desfiladeiros e gargalos','5 travessias do rio'],edge:[18,10,6],gen:(S)=>genMapCanion(S),populate:populateCanion,
 prevPal:[[96,150,70],[150,140,80],[184,112,72],[214,170,120],[70,120,140],[214,128,82],[150,84,54],[196,128,86],[110,120,70],[200,150,100]]});
MAP_STRONG.canion={txt:'platôs por toda parte (a regra de terreno alto de sempre dá +1 de alcance a quem atira de cima); torres, fortalezas e muralhas em platô sofrem 15% menos dano',tag:'★ Terreno alto: +1 de alcance',mul:{}};
MM_COLS.canion=['#5c9a46','#96904e','#b87048','#d6aa78','#467890','#d68052','#965436','#c48056','#6e7846','#c89664'];
TERRAIN_THEME.canion={pal:[[96,150,66],[172,128,80],[184,112,72],[214,172,122],[70,120,140],[212,128,82],[150,84,54],[198,130,88],[110,120,70],[204,152,102]],
 rock:[176,108,72],lit:[160,120,70],dirt:[186,116,74],shore:[214,172,122],wet:[150,120,80],gk:[1.12,.96,.78],gkSkip:[0],
 water:(dep,nz)=>{const f=clamp(dep/4,0,1);return[80-f*30+nz*8,140-f*40+nz*10,150-f*30+nz*10]},wmin:[30,70,90],shallow:[40,30,20]};
// ---------------- ERYNDOR — FLORESTA ANCESTRAL ----------------
// 1 chão de musgo · 0 clareira (fértil nas marcadas) · 8 sub-bosque denso (lento) · 6 tronco colossal/raiz (bloqueia) · 7 ruína/rocha musgosa · 4 rio/lago · 9 vau · 3 margem · 2 terra
function eryGiants(){// árvores colossais (posições em unidades de 96, metade de baixo; espelhadas)
 return[[30,56,2.4],[44,70,2.1],[22,40,1.8],[56,74,1.9],[38,46,1.6],[62,88,1.7],[16,62,1.5],[48,58,1.8]]}
function genMapEryndor(S){const tile=new Uint8Array(N*N),fert=new Uint8Array(N*N),G2=eryGiants();
 const clear=[[14,81,12],[48,48,7.5],[28,72,6.5],[40,58,5],[20,52,5],[60,84,5.5]],fertC=[[28,72,6.5],[20,52,5],[60,84,5.5]],lakes=[[34,64,3.6],[52,66,3]];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X_=x/MK,Y_=y/MK,a=Math.min(X_,Y_),b=Math.max(X_,Y_),i=y*N+x,sm=X_+Y_,ad=Math.abs(X_-Y_);
  let t=1;const n=fbm(a*.09,b*.09,S);if(n>.64)t=8;else if(n<.3)t=2;
  if(fbm(a*.13,b*.13,S+7)>.74)t=7;
  let inC=false;for(const[cx,cy,r]of clear){const A=Math.min(cx,cy),B=Math.max(cx,cy);if(hyp(a-A,b-B)<r+(fbm(a*.3,b*.3,S+3)-.5)*1.6){inC=true;break}}
  if(inC)t=0;
  for(const[cx,cy,r]of fertC){const A=Math.min(cx,cy),B=Math.max(cx,cy);if(hyp(a-A,b-B)<r)fert[i]=1}
  // tronco colossal e raízes radiais (com brechas para passar)
  for(const[gx,gy,r]of G2){const A=Math.min(gx,gy),B=Math.max(gx,gy),d=hyp(a-A,b-B);if(d<r){t=6;break}
   if(d<r+5.5&&!inC){const ang=Math.atan2(b-B,a-A),k=Math.abs(Math.sin(ang*3+gx));if(k<.09&&d>r+.4&&(d<r+2.4||d>r+3.4))t=6}}
  // rio cristalino serpenteando (diagonal) com vaus
  const rw=1.5+fbm(sm*.09,5,S+11)*.8,cross=[30,62,96,130,162].some(f=>Math.abs(sm-f)<1.8);
  if(ad<rw)t=cross?9:4;else if(ad<rw+.8&&t!==6)t=3;
  for(const[lx,ly,r]of lakes){const A=Math.min(lx,ly),B=Math.max(lx,ly),d=hyp(a-A,b-B)+(fbm(a*.4,b*.4,S+9)-.5)*1;if(d<r)t=4;else if(d<r+.9)t=3}
  tile[i]=t}
 const m=mapFinish(tile,0);m.fertE=fert;for(let i=0;i<N*N;i++)if(m.tile[i]!==0)m.fertE[i]=0;return m}
// arte própria: tronco colossal com copa enorme, raiz exposta, cogumelo gigante, planta bioluminescente (tons contidos)
function eryTreeSpr(v){return sprite('erytree'+v,230,300,(x,w,h)=>{const cx=w/2,by=h-10;softShadow(x,cx+10,by,96,22,.36);
 // raízes de contraforte
 for(let k=-3;k<=3;k++){pth(x,[[cx+k*6,by-40],[cx+k*20,by-6],[cx+k*24+(k>0?8:-8),by+2],[cx+k*14,by+2]]);fst(x,lg(x,cx-40,0,cx+40,0,['#6a5238','#4e3a26','#2e2216']),1,'rgba(20,14,8,.85)')}
 pth(x,[[cx-24,by-6],[cx-20,by-120],[cx-26,by-170],[cx+26,by-172],[cx+20,by-120],[cx+24,by-6]]);fst(x,lg(x,cx-26,0,cx+26,0,['#7a6044','#5a4430','#3a2a1c']),1.4,'rgba(20,14,8,.9)');
 x.strokeStyle='rgba(30,22,12,.55)';x.lineWidth=1.4;for(let k=0;k<7;k++){x.beginPath();x.moveTo(cx-18+k*6,by-10);x.quadraticCurveTo(cx-16+k*6+(k%2?4:-4),by-90,cx-20+k*7,by-168);x.stroke()}
 x.fillStyle='rgba(90,130,70,.55)';for(let k=0;k<9;k++){x.beginPath();x.ellipse(cx-16+((k*37)%32),by-30-((k*53)%120),5,3,0,0,7);x.fill()}// musgo
 const C=[['#2e4a2a','#3c5e34','#4e7440'],['#2a4430','#38583a','#4a6e48']][v%2];
 for(let k=0;k<11;k++){const a=k/11*Math.PI*2,rx=cx+Math.cos(a)*62,ry=by-205+Math.sin(a)*38;furEll(x,rx,ry,46,30,14,.32,0);fst(x,rg(x,rx-8,ry-10,48,C.slice().reverse()),1)}
 furEll(x,cx,by-225,70,46,18,.3,0);fst(x,rg(x,cx-14,by-240,74,[C[2],C[1],C[0]]),1.1);
 x.fillStyle='rgba(200,230,160,.10)';x.beginPath();x.ellipse(cx-20,by-246,40,16,-.2,0,7);x.fill()})}
function eryRootSpr(v){return sprite('eryroot'+v,90,46,(x,w,h)=>{const by=h-8;softShadow(x,w/2,by,40,7,.28);
 pth(x,[[4,by],[18,by-14-(v*3)],[40,by-24],[64,by-18],[86,by-4],[80,by+2],[60,by-8],[40,by-12],[20,by-4],[10,by+2]]);fst(x,lg(x,0,by-24,0,by,['#7a6044','#56402c','#34261a']),1.2,'rgba(20,14,8,.85)');
 x.fillStyle='rgba(80,120,64,.6)';x.beginPath();x.ellipse(36,by-20,9,3,0,0,7);x.ellipse(62,by-15,6,2.4,0,0,7);x.fill()})}
function eryShroomSpr(v){return sprite('eryshroom'+v,60,70,(x,w,h)=>{const cx=w/2,by=h-6;softShadow(x,cx+3,by,18,5,.3);
 pth(x,[[cx-5,by],[cx-4,by-34],[cx+4,by-34],[cx+5,by]]);fst(x,lg(x,cx-5,0,cx+5,0,['#e8dcc0','#c8b894','#8a7a5a']),1,'rgba(30,22,12,.85)');
 const cap=v%2?['#b0603a','#8a4226','#5a2a16']:['#8a7aa8','#6a5a8a','#3e3458'];ell(x,cx,by-38,22,12);fst(x,rg(x,cx-6,by-44,24,cap),1.2,'rgba(30,22,12,.85)');
 x.fillStyle='rgba(255,240,220,.7)';for(let k=0;k<5;k++){x.beginPath();x.arc(cx-12+k*6,by-40-(k%2)*4,1.6,0,7);x.fill()}})}
function eryGlowSpr(v){return sprite('eryglow'+v,28,26,(x,w,h)=>{const cx=w/2,by=h-4;const g=x.createRadialGradient(cx,by-8,1,cx,by-8,12);g.addColorStop(0,'rgba(150,230,210,.45)');g.addColorStop(1,'rgba(150,230,210,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let k=0;k<4;k++){CK.line2(x,'#3e6a4a',1.2,[[cx,by],[cx-6+k*4,by-10-(k%2)*3]]);x.fillStyle=v%2?'#9ae6d0':'#b4e89a';x.beginPath();x.arc(cx-6+k*4,by-11-(k%2)*3,1.8,0,7);x.fill()}})}
{const dD=drawDeco;drawDeco=function(d){let sp=null;
 if(d.k==='mesa')sp=mesaSpr(d.v);else if(d.k==='arch')sp=archSpr();else if(d.k==='cave')sp=caveSpr();
 else if(d.k==='erytree')sp=eryTreeSpr(d.v);else if(d.k==='eryroot')sp=eryRootSpr(d.v%3);else if(d.k==='eryshroom')sp=eryShroomSpr(d.v);else if(d.k==='eryglow')sp=eryGlowSpr(d.v%2);
 if(!sp)return dD(d);const s=toScreenW(d.x,d.y),w=sp.w*d.sc,h=sp.h*d.sc;X.drawImage(sp.c,s.x-w/2,s.y-h+(d.k==='mesa'?14*d.sc:d.k==='erytree'?10*d.sc:4),w,h)}}
function populateEryndor(P){const{farBase,spawnA,feat,fishAt}=P;const T=(x,y)=>tileAt(x,y);
 swapAnimals('peacock','raposa');swapAnimals('gazelle','deer');swapAnimals('camel','deer');
 feat((x,y)=>T(x,y)===7&&farBase(x,y,13&&ore2(x,y)),(x,y)=>{placeStone(x,y,1800);placeStone(x+1,y,1800)},3);
 feat((x,y)=>T(x,y)===7&&farBase(x,y,16&&ore2(x,y)),(x,y)=>{placeGold(x,y,2400);placeGold(x+1,y,2400)},3);
 feat((x,y)=>T(x,y)===2&&farBase(x,y,14&&ore2(x,y)),(x,y)=>{placeIron(x,y,1700);placeIron(x+1,y,1700)},3);
 feat((x,y)=>T(x,y)===0&&farBase(x,y,8),(x,y)=>placeBerries(x,y,6),4);
 feat((x,y)=>T(x,y)===4&&nearLand(x,y)&&farBase(x,y,6),fishAt,22);
 // floresta densa de verdade (muita madeira, e a mata esconde quem está dentro — emboscadas)
 feat((x,y)=>[1,8].includes(T(x,y))&&farBase(x,y,9),(x,y)=>placeForest(x,y,ri(26,42),ri(3,5)),26);
 feat((x,y)=>T(x,y)===2&&farBase(x,y,9),(x,y)=>placeForest(x,y,ri(8,14),2.5),8);
 // bosques ancestrais: árvores milenares com muita madeira e coleta +15% (disputados no meio do mapa)
 G.ancG=[];for(const[gx,gy]of[[40,58],[38,46]]){for(const[px,py]of[[gx*MK,gy*MK],[gy*MK,gx*MK]]){G.ancG.push({x:px,y:py});for(let k=0;k<16;k++){const a=R()*7,d=2+Math.sqrt(R())*3.4,x=Math.round(px+Math.cos(a)*d),y=Math.round(py+Math.sin(a)*d);
  if(inMap(x,y)&&!G.map.block[y*N+x]&&![4,9].includes(G.map.tile[y*N+x])&&!G.resAt[y*N+x]&&!nearBase(x,y,8)){const r=addRes('tree',x,y,400);if(r)r.anc=1}}}}
 feat((x,y)=>[0,1].includes(T(x,y))&&farBase(x,y,10),(x,y)=>spawnA('deer',x,y,ri(3,5),3),2.6);
 feat((x,y)=>[1,8].includes(T(x,y))&&farBase(x,y,12),(x,y)=>spawnA('boar',x,y,ri(2,4),2),1.8);
 feat((x,y)=>[1,8].includes(T(x,y))&&farBase(x,y,20),(x,y)=>spawnA('wolf',x,y,ri(3,4),2),.9);
 feat((x,y)=>T(x,y)===8&&farBase(x,y,22),(x,y)=>spawnA('bear',x,y,1,1),.9);
 feat((x,y)=>[1,2].includes(T(x,y))&&farBase(x,y,12),(x,y)=>spawnA('raposa',x,y,ri(1,2),2),1.4);
 feat((x,y)=>T(x,y)===0&&farBase(x,y,10),(x,y)=>spawnA('alce',x,y,ri(2,3),2),.8);
 mapDeco((t,x,y,r)=>{if(t===8&&r<.14)G.deco.push({k:'eryglow',x:x+.5,y:y+.5,sc:.9+h2(x,y,4)*.4,v:(r*100|0)});else if(t===1&&r<.018)G.deco.push({k:'eryshroom',x:x+.5,y:y+.5,sc:.8+h2(x,y,4)*.6,v:(r*100|0)%2});
  else if(t===7&&r<.08)G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.7+h2(x,y,5)*.5,v:0});else if(t===3&&r<.22)G.deco.push({k:'reed',x:x+.4,y:y+.5,sc:1,v:0})});
 // troncos colossais e raízes: as células de bloqueio recebem a arte certa (sem picos de montanha)
 G.deco=G.deco.filter(d=>d.k!=='peak');for(const[gx,gy,r]of eryGiants())for(const[px,py]of[[gx,gy],[gy,gx]])G.deco.push({k:'erytree',x:px*MK+.5,y:py*MK+1.2,sc:.8+r*.14,v:(gx+gy)%2});
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(G.map.tile[y*N+x]!==6)continue;let far=true;for(const[gx,gy,r]of eryGiants()){if(hyp(x/MK-gx,y/MK-gy)<r+.6||hyp(x/MK-gy,y/MK-gx)<r+.6){far=false;break}}if(far&&h2(x,y,9)<.55)G.deco.push({k:'eryroot',x:x+.5,y:y+.5,sc:.7+h2(x,y,3)*.4,v:(x+y)%3})}
 for(let k=0;k<3;k++){const s=halfSpot((x,y)=>T(x,y)===7&&farBase(x,y,14));if(!s)continue;for(const[px,py]of[[s.x,s.y],[s.y,s.x]])for(let j=0;j<4;j++)G.deco.push({k:'ruina',x:px+.5+(j%2)*1.4,y:py+.5+(j>>1)*1.2,sc:.9+h2(px,j,3)*.3,v:j%3})}
 validateWildlife()}
Conteudo.mapa('eryndor',{n:'Eryndor — Floresta Ancestral',sub:'Floresta primordial · árvores colossais e clareiras',ic:'🌲',
 d:'Uma floresta primordial dominada por árvores colossais, com raízes do tamanho de muralhas e um rio cristalino que serpenteia entre lagos escondidos. A mata densa esconde quem está dentro (emboscadas) e o sub-bosque fechado deixa tropas lentas. Clareiras férteis rendem mais comida, e dois pares de bosques ancestrais no meio do mapa guardam árvores milenares de madeira farta. Cervos, alces, javalis, lobos, ursos e raposas.',
 tags:['★ Fazendas em clareira fértil +15%','Bosques ancestrais','Mata densa: emboscadas'],edge:[8,14,10],gen:(S)=>genMapEryndor(S),populate:populateEryndor,
 prevPal:[[96,150,72],[46,84,46],[96,82,58],[150,140,100],[60,110,120],[120,120,80],[76,62,44],[100,108,90],[40,70,44],[110,140,120]]});
MAP_STRONG.eryndor={txt:'fazendas em clareira fértil (chão claro marcado) produzem +15%; árvores dos bosques ancestrais rendem +15% de madeira; sub-bosque denso deixa tropas 20% mais lentas',tag:'★ Fazendas em clareira fértil +15%',mul:{}};
MM_COLS.eryndor=['#6a9a48','#2e5430','#5e5038','#968c64','#3c6e78','#787850','#4c3e2c','#646c5a','#28462c','#6e8c78'];
TERRAIN_THEME.eryndor={pal:[[104,150,70],[48,82,46],[94,80,56],[140,132,96],[52,100,108],[110,110,76],[80,64,44],[104,110,94],[38,66,42],[110,136,116]],
 rock:[86,72,52],lit:[70,100,54],dirt:[92,76,54],shore:[132,124,90],wet:[60,80,56],gk:[.82,.92,.8],
 water:(dep,nz)=>{const f=clamp(dep/4,0,1);return[70-f*30+nz*8,140-f*40+nz*10,140-f*24+nz*10]},wmin:[20,60,70],shallow:[28,36,24]};
// ---------------- mecânicas (camadas centrais) ----------------
function canHigh(x,y){return MAPID==='canion'&&G&&G.map&&tileAt(x,y)===7}
function bldOnHigh(b){if(MAPID!=='canion'||!G||!G.map||!b)return false;const B=BT[b.type];if(!B||!['tower','fortress','wall','gate'].includes(b.type))return false;const s=B.s||1;let n=0,h=0;for(let y=Math.floor(b.y-s/2);y<b.y+s/2;y++)for(let x=Math.floor(b.x-s/2);x<b.x+s/2;x++){if(!inMap(x,y))continue;n++;if(G.map.tile[y*N+x]===7)h++}return n>0&&h/n>=.5}
function eryFertile(b){if(MAPID!=='eryndor'||!G||!G.map||!G.map.fertE||!b)return false;const s=(BT[b.type]&&BT[b.type].s)||2;let n=0,f=0;for(let y=Math.floor(b.y-s/2);y<b.y+s/2;y++)for(let x=Math.floor(b.x-s/2);x<b.x+s/2;x++){if(!inMap(x,y))continue;n++;if(G.map.fertE[y*N+x])f++}return n>0&&f/n>=.5}
{const m0=mapGatherMul;mapGatherMul=function(u){if(MAPID==='eryndor'&&G){if(u.st==='farm'&&u.gb&&eryFertile(u.gb))return MAPX.eryndor.fert;const r=u.gres;if(r&&r.k==='tree'&&r.anc)return MAPX.eryndor.anc;return 1}if(MAPID==='canion')return 1;return m0(u)}}
{const s0=stat;stat=function(u,k){let v=s0(u,k);try{// alcance no terreno alto já existe para todos os mapas (tile 7 = +1): o Cânion só tem muito mais platôs, sem bônus duplicado
 if(k==='spd'&&MAPID==='eryndor'&&G&&u.cls!=='animal'&&u.cls!=='boat'&&!UT[u.type].fly&&tileAt(u.x,u.y)===8)v*=MAPX.eryndor.dense}catch(e){}return v}}
{const d0=dmg;dmg=function(e,v,src){try{if(e&&e.s&&MAPID==='canion'&&bldOnHigh(e))v*=MAPX.canion.hiDef}catch(_){}return d0.call(this,e,v,src)}}
// a fertilidade de Eryndor vem do gerador; quem carrega um jogo salvo de versão antiga recalcula a partir do terreno
{const sg=startGame;startGame=function(){const r=sg.apply(this,arguments);try{if(MAPID==='eryndor'&&G.map&&!G.map.fertE){G.map.fertE=new Uint8Array(N*N)}}catch(e){}return r}}
// interface: linha de bônus no painel da construção/aldeão e dica no início
{const r0=renderPanel;renderPanel=function(){r0.apply(this,arguments);try{if(!G||sel.length!==1)return;const info=document.getElementById('info');if(!info||info.querySelector('.mapb2'))return;const b=sel[0];let t='';
 if(MAPID==='eryndor'&&b.type==='farm')t=eryFertile(b)?'🌿 Clareira fértil: +15% de comida':'Fora de clareira fértil: sem bônus de mapa';
 else if(MAPID==='eryndor'&&b.gres&&b.gres.k==='tree'&&isAnc(b.gres))t='🌳 Árvore ancestral: +15% de madeira';
 else if(MAPID==='canion'&&b.s&&['tower','fortress','wall','gate'].includes(b.type))t=bldOnHigh(b)?'⛰ Em platô elevado: 15% menos dano recebido':'Fora do platô: sem bônus de terreno';
 else if(MAPID==='canion'&&b.cls&&UT[b.type].rng>0)t=canHigh(b.x,b.y)?'⛰ No platô: +1 de alcance':'Suba num platô (rocha clara) para +1 de alcance';
 if(t){const d=document.createElement('div');d.className='mapb2';d.style.cssText='margin-top:3px;font-size:11.5px;color:#9cf0a8';d.textContent=t;info.appendChild(d)}}catch(e){}}}
{const nN=natName;natName=function(r){if(MAPID==='eryndor'&&r.k==='tree')return isAnc(r)?'Árvore ancestral (madeira +15%)':'Árvore da floresta primordial';if(MAPID==='canion'&&r.k==='tree')return tileAt(r.x,r.y)===0?'Tamareira do oásis':'Junípero do cânion';return nN(r)}}
{const tS=treeSpr;treeSpr=function(v){if(MAPID==='canion')return savTreeSpr(((v%4)+4)%4===2?1:v);return tS(v)}}
// multijogador: o convidado recebe o terreno pronto, sem as marcações; as clareiras férteis saem das mesmas posições fixas do gerador
function eryFertMask(){const m=new Uint8Array(N*N),fertC=[[28,72,6.5],[20,52,5],[60,84,5.5]];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X_=x/MK,Y_=y/MK,a=Math.min(X_,Y_),b=Math.max(X_,Y_),i=y*N+x;if(G.map.tile[i]!==0)continue;for(const[cx,cy,r]of fertC){if(hyp(a-Math.min(cx,cy),b-Math.max(cx,cy))<r){m[i]=1;break}}}return m}
{const f0=eryFertile;eryFertile=function(b){if(MAPID==='eryndor'&&G&&G.map&&(!G.map.fertE||(G.map._fm&&G.t-G.map._fmT>8))){G.map.fertE=eryFertMask();G.map._fm=1;G.map._fmT=G.t}return f0(b)}}
{const nS=netSend;netSend=function(o){try{if(o&&o.t==='SNAP'&&MAPID==='eryndor'&&G&&G.t-(G._ancT||-99)>4){G._ancT=G.t;o.ANC=G.res.filter(r=>r.anc).map(r=>r.id)}}catch(e){}return nS.apply(this,arguments)}}
{const gS=guestSnap;guestSnap=function(m){const r=gS.apply(this,arguments);try{if(m&&m.ANC&&G)G._ancS=new Set(m.ANC)}catch(e){}return r}}
function isAnc(r){return !!(r&&(r.anc||(G&&G._ancS&&G._ancS.has(r.id))))}


/* ======================= terreno ======================= */
let TERR=null;const TP=14;let TCH=new Map(),FOGL=null;
function drawTerrainChunks(z,ox,oy){const CH=512,SC=1.5,P=12,minX=-N*TW/2,k=1/TP;X.setTransform(z,0,0,z,ox,oy);X.imageSmoothingEnabled=true;
 const x0=-ox/z,x1=(cv.width-ox)/z,y0=-oy/z,y1=(cv.height-oy)/z,nx=Math.ceil(N*TW/CH),ny=Math.ceil(N*TH/CH);
 const cx0=Math.max(0,Math.floor((x0-minX)/CH)),cx1=Math.min(nx-1,Math.floor((x1-minX)/CH)),cy0=Math.max(0,Math.floor(y0/CH)),cy1=Math.min(ny-1,Math.floor(y1/CH));
 for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++){const key=cx*64+cy;let c=TCH.get(key);
  if(!c){c=document.createElement('canvas');c.width=c.height=Math.ceil((CH+2*P)*SC);const g=c.getContext('2d');g.imageSmoothingEnabled=true;const gx0=cx*CH+minX-P,gy0=cy*CH-P;
   g.setTransform(SC*TW/2*k,SC*TH/2*k,-SC*TW/2*k,SC*TH/2*k,-gx0*SC,-gy0*SC);g.drawImage(TERR,0,0);chunkDetail(g,gx0,gy0,CH+2*P,SC);if(TCH.size>Math.max(24,(cx1-cx0+3)*(cy1-cy0+3)))TCH.delete(TCH.keys().next().value)}
  else TCH.delete(key);TCH.set(key,c);X.drawImage(c,P*SC,P*SC,CH*SC,CH*SC,cx*CH+minX,cy*CH,CH+.75,CH+.75)}}
function blurMask(A,passes){const T=new Float32Array(N*N);for(let p=0;p<passes;p++){for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0,c=0;for(let dx=-1;dx<=1;dx++){const xx=x+dx;if(xx<0||xx>=N)continue;s+=A[y*N+xx];c++}T[y*N+x]=s/c}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0,c=0;for(let dy=-1;dy<=1;dy++){const yy=y+dy;if(yy<0||yy>=N)continue;s+=T[yy*N+x];c++}A[y*N+x]=s/c}}return A}
function buildGroundMasks(){const M=G.map,dirt=new Float32Array(N*N),lit=new Float32Array(N*N),mine=new Float32Array(N*N);
 const stamp=(A,cx,cy,r,v)=>{for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){if(!inMap(x,y))continue;const d=hyp(x+.5-cx,y+.5-cy);if(d<r){const f=v*(1-d/r*.6);if(f>A[y*N+x])A[y*N+x]=f}}};
 // clareira e pátio de terra em volta das bases
 G.bases.forEach(b=>stamp(dirt,b.x,b.y,6.4+fbm(b.x,b.y,G.seed)*1.6,1));
 const mines=G.res.filter(r=>r.k==='gold'||r.k==='stone'||r.k==='iron');
 mines.forEach(m=>{stamp(dirt,m.x,m.y,2.1,.85);stamp(mine,m.x,m.y,2,1)});
 G.res.forEach(r=>{if(r.k==='bush')stamp(dirt,r.x,r.y,1.4,.45);else if(r.k==='tree'){stamp(lit,r.x,r.y,1.5,.85)}});
 // trilhas sinuosas das bases até as minas próximas
 G.bases.forEach(b=>{mines.filter(m=>hyp(m.x-b.x,m.y-b.y)<20).forEach((m,k)=>{const L=hyp(m.x-b.x,m.y-b.y),n=Math.ceil(L*2),nx=-(m.y-b.y)/L,ny=(m.x-b.x)/L;
  for(let i=0;i<=n;i++){const t=i/n,w=Math.sin(t*Math.PI)*(fbm(t*3+k,k,G.seed)-.5)*5;const px=b.x+(m.x-b.x)*t+nx*w,py=b.y+(m.y-b.y)*t+ny*w;stamp(dirt,px,py,.8,.58)}})});
 for(let i=0;i<N*N;i++){const t=M.tile[i];if(t===4||t===9||t===6){dirt[i]=0;lit[i]=0}}
 blurMask(dirt,2);blurMask(lit,1);blurMask(mine,1);M.dirt=dirt;M.lit=lit;M.mine=mine}
// rochoso perto de montanhas
function rockyMask(){const M=G.map,A=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const t=M.tile[y*N+x];if(t===6||t===7)A[y*N+x]=t===7?.9:1}blurMask(A,2);M.rocky=A}
// carimbos ilustrados pré-renderizados (2x) com micro-sombra para baixo/direita
let STAMPS=null;
function stamps(){if(STAMPS)return STAMPS;const S=2,mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w*S;c.height=h*S;const x=c.getContext('2d');x.scale(S,S);f(x,w,h);return{c,w,h}};
 const tuft=(cols,n,hgt)=>(x,w,h)=>{const bx=w/2,by=h-2;x.fillStyle='rgba(20,30,8,.28)';x.beginPath();x.ellipse(bx+1.6,by+.4,w*.32,1.4,0,0,7);x.fill();
  for(let i=0;i<n;i++){const a=-1.15+i*(2.3/(n-1)),L=hgt*(.6+.4*Math.sin(i*1.9+1)),tx=bx+Math.sin(a)*L*.55,ty=by-Math.cos(a)*L;
   x.strokeStyle=cols[2];x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(bx+(i-n/2)*.5,by);x.quadraticCurveTo(bx+Math.sin(a)*L*.2,by-L*.6,tx,ty);x.stroke();
   x.strokeStyle=i%2?cols[0]:cols[1];x.lineWidth=.9;x.stroke()}};
 const G1=['#9ac85a','#7aae44','#3a5a1c'],G2=['#86b84e','#64983a','#2e4a16'],G3=['#b8c866','#94a84a','#4a5a20'],DR=['#d8c888','#b8a868','#6a5a30'];
 const flower=col=>(x,w,h)=>{x.fillStyle='rgba(20,30,8,.25)';x.beginPath();x.ellipse(w/2+1,h-1.4,4,1.2,0,0,7);x.fill();
  for(let i=0;i<4;i++){x.strokeStyle='#4e8a30';x.lineWidth=.8;x.beginPath();x.moveTo(w/2,h-2);x.lineTo(w/2-4+i*2.6,h-5-(i%2)*2);x.stroke()}
  [[w/2-3,h-6],[w/2+2,h-7.5],[w/2+.5,h-4.6]].forEach(([px,py])=>{x.fillStyle=col;for(let k=0;k<5;k++){const a=k*1.256;x.beginPath();x.arc(px+Math.cos(a)*1.1,py+Math.sin(a)*1.1,.9,0,7);x.fill()}x.fillStyle='#ffe066';x.beginPath();x.arc(px,py,.6,0,7);x.fill()})};
 const pebbles=(n,base)=>(x,w,h)=>{for(let i=0;i<n;i++){const px=2+h2(i,n,3)*(w-4),py=h-2-h2(i,n,4)*(h-4),r=.9+h2(i,n,5)*1.4;x.fillStyle='rgba(20,16,8,.3)';x.beginPath();x.ellipse(px+.8,py+.5,r,r*.55,0,0,7);x.fill();
  x.fillStyle=shade(base,.85+h2(i,n,6)*.3);x.beginPath();x.ellipse(px,py,r,r*.65,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.ellipse(px-r*.3,py-r*.25,r*.4,r*.22,0,0,7);x.fill()}};
 const leaves=(x,w,h)=>{for(let i=0;i<6;i++){const px=2+h2(i,9,3)*(w-4),py=2+h2(i,9,4)*(h-3),a=h2(i,9,5)*6;x.fillStyle=['#8a6a2a','#a8843a','#6a7a2a','#7a5a22'][i%4];x.beginPath();x.ellipse(px,py,1.6,.8,a,0,7);x.fill()}};
 const rockS=(x,w,h)=>{x.fillStyle='rgba(20,16,8,.3)';x.beginPath();x.ellipse(w/2+1.4,h-1.6,w*.38,1.6,0,0,7);x.fill();facetRock(x,w/2,h-3,rockPts(w*.32,h*.42,6,7,1),[-1,-1.4],'#8c8478',{lw:.6,noHi:1})};
 const reedS=(x,w,h)=>{for(let i=0;i<5;i++){x.strokeStyle=i%2?'#5a8a38':'#3e6a2a';x.lineWidth=.9;x.beginPath();x.moveTo(w/2+(i-2)*.8,h-1);x.quadraticCurveTo(w/2+(i-2),h-6,w/2+(i-2)*2.2,h-10-(i%2)*2);x.stroke()}x.fillStyle='#6a4220';x.fillRect(w/2+1.6,h-12,1.2,3)};
 STAMPS={tuft:[mk(14,10,tuft(G1,6,7)),mk(12,9,tuft(G2,5,6)),mk(16,11,tuft(G3,7,8)),mk(10,8,tuft(G1,4,5))],dark:[mk(14,10,tuft(G2,6,7)),mk(12,9,tuft(['#6a9a40','#4e7e2e','#22380e'],5,6))],
  dry:[mk(12,9,tuft(DR,5,6)),mk(10,8,tuft(DR,4,5))],flower:[mk(12,10,flower('#f4e36a')),mk(12,10,flower('#f6f2ea')),mk(12,10,flower('#c86ad8')),mk(12,10,flower('#e8604a'))],
  pebble:[mk(10,6,pebbles(2,'#9a948a')),mk(12,7,pebbles(3,'#a89c88')),mk(8,5,pebbles(1,'#8c867c'))],gravel:[mk(16,8,pebbles(7,'#9a9488')),mk(14,7,pebbles(6,'#a8a094'))],
  leaf:[mk(12,7,leaves)],rock:[mk(12,8,rockS),mk(9,6,rockS)],reed:[mk(10,13,reedS)]};return STAMPS}
function chunkDetail(g,X0,Y0,CH,SC){g.setTransform(SC,0,0,SC,-X0*SC,-Y0*SC);const ST=stamps(),M=G.map,CS=7,S1=G.seed%977;
 const put=(s,px,py)=>g.drawImage(s.c,px-s.w/2,py-s.h,s.w,s.h);
 const gx0=Math.floor((X0-10)/CS),gx1=Math.ceil((X0+CH+10)/CS),gy0=Math.floor((Y0-14)/CS),gy1=Math.ceil((Y0+CH+4)/CS);
 for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const px=gx*CS+h2(gx,gy,S1+1)*CS,py=gy*CS+h2(gx,gy,S1+2)*CS,u=(px/(TW/2)+py/(TH/2))/2,v=(py/(TH/2)-px/(TW/2))/2;if(u<0||v<0||u>=N||v>=N)continue;
  const ti=(v|0)*N+(u|0),t=M.tile[ti],r=h2(gx,gy,S1+3),q=h2(gx,gy,S1+4);if(t===4||t===9||t===6)continue;
  const dv=M.dirt?M.dirt[ti]:0,lv=M.lit?M.lit[ti]:0,mv=M.mine?M.mine[ti]:0;
  if(t===5||t===3){if(r<.025)put(ST.pebble[(q*3)|0],px,py);else if(t===5&&r<.09)put(ST.dry[(q*2)|0],px,py);else if(r<.5){g.strokeStyle=t===3?'rgba(150,130,90,.3)':'rgba(170,135,85,.32)';g.lineWidth=.7;g.beginPath();g.moveTo(px-5,py);g.quadraticCurveTo(px,py-2,px+5,py);g.stroke();g.strokeStyle='rgba(255,245,215,.35)';g.beginPath();g.moveTo(px-4,py-1);g.quadraticCurveTo(px,py-3,px+4,py-1);g.stroke()}continue}
  if(t===7){if(r<.035)put(ST.rock[(q*2)|0],px,py);else if(r<.09)put(ST.gravel[(q*2)|0],px,py);else if(r<.2)put(ST.dry[(q*2)|0],px,py);else if(r<.26){g.strokeStyle='rgba(60,55,48,.4)';g.lineWidth=.6;g.beginPath();g.moveTo(px,py);g.lineTo(px+4,py+1.5);g.lineTo(px+6,py-.5);g.stroke()}continue}
  if(mv>.3&&r<.22){put(r<.1?ST.gravel[(q*2)|0]:ST.pebble[(q*3)|0],px,py);continue}
  if(dv>.55){if(r<.035)put(ST.pebble[(q*3)|0],px,py);else if(r<.045)put(ST.gravel[(q*2)|0],px,py);else if(r<.1&&dv<.8)put(ST.dry[(q*2)|0],px,py);else if(r<.2){g.fillStyle=r<.27?'rgba(90,66,36,.35)':'rgba(220,196,150,.35)';g.beginPath();g.ellipse(px,py,1+q*1.4,.6+q*.8,0,0,7);g.fill()}continue}
  if(t===8){if(r<.08)put(ST.reed[0],px,py);else if(r<.3)put(ST.dark[(q*2)|0],px,py);else if(r<.36){g.fillStyle='rgba(50,70,60,.35)';g.beginPath();g.ellipse(px,py,3+q*3,1.4+q,0,0,7);g.fill()}continue}
  if(FDM&&FDM[ti]>.3){forestFloor(g,put,ST,px,py,r,q,FDM[ti]);continue}
  if(lv>.35&&r<.35){put(ST.leaf[0],px,py);continue}
  if(r<.36)put(t===1?ST.dark[(q*2)|0]:ST.tuft[(q*4)|0],px,py);
  else if(r<.36+.025*meadowK(px,py)&&t!==2)put(ST.flower[(q*4)|0],px,py);
  else if(r<.395)put(ST.pebble[(q*3)|0],px,py);
  else if(r<.6){const c=t===1?(q<.5?'rgba(40,80,20,.5)':'rgba(120,170,70,.4)'):(q<.5?'rgba(60,100,30,.45)':'rgba(160,196,96,.4)');g.strokeStyle=c;g.lineWidth=.9;const L=2+q*3;g.beginPath();g.moveTo(px,py);g.lineTo(px-1+q*2,py-L);g.moveTo(px+1.2,py);g.lineTo(px+2+q,py-L*.8);g.stroke()}}}
// pátio de terra batida sob as construções (camada de chão, nunca cobre unidades)
function drawPatiosOld(onScr){X.save();X.transform(TW/2,TH/2,-TW/2,TH/2,0,0);
 for(const b of G.blds){if(BT[b.type].farm||b.dead)continue;if(!onScr(b.x,b.y))continue;if(b.team!==ME&&!G.exp[(b.ty|0)*N+(b.tx|0)])continue;const R0=b.s*.5+1.25;
  const g=X.createRadialGradient(b.x,b.y,b.s*.3,b.x,b.y,R0);g.addColorStop(0,'rgba(132,104,66,.55)');g.addColorStop(.7,'rgba(140,112,72,.3)');g.addColorStop(1,'rgba(140,112,72,0)');X.fillStyle=g;X.fillRect(b.x-R0,b.y-R0,R0*2,R0*2)}X.restore()}
// sombra suave e direcional (luz de cima/esquerda) para unidades
let SHC=null;function softShadowCanvas(){if(SHC)return SHC;SHC=document.createElement('canvas');SHC.width=64;SHC.height=32;const x=SHC.getContext('2d');const g=x.createRadialGradient(32,16,0,32,16,32);g.addColorStop(0,'rgba(0,0,0,.42)');g.addColorStop(.55,'rgba(0,0,0,.26)');g.addColorStop(1,'rgba(0,0,0,0)');x.setTransform(1,0,0,.5,0,8);x.fillStyle=g;x.beginPath();x.arc(32,16,32,0,7);x.fill();return SHC}
function unitShadow(r){const rx=r*TW*.68,ry=r*TH*.68;X.drawImage(softShadowCanvas(),-rx+rx*.2,-ry+ry*.14,rx*2,ry*2)}
// vinheta/luz atmosférica (pré-renderizada, uma cópia por frame)
let VIG=null;function vignette(){if(!VIG){VIG=document.createElement('canvas');VIG.width=VIG.height=256;const x=VIG.getContext('2d');const g=x.createRadialGradient(118,104,40,128,128,186);g.addColorStop(0,'rgba(255,236,190,.05)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,8,24,.32)');x.fillStyle=g;x.fillRect(0,0,256,256)}return VIG}

function drawFogLow(z,ox,oy){const q=4,w=Math.ceil(cv.width/q),hh=Math.ceil(cv.height/q);if(!FOGL||FOGL.width!==w||FOGL.height!==hh){FOGL=document.createElement('canvas');FOGL.width=w;FOGL.height=hh}
 const g=FOGL.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,hh);g.imageSmoothingEnabled=true;g.setTransform(z*TW/2/q,z*TH/2/q,-z*TW/2/q,z*TH/2/q,ox/q,oy/q);g.drawImage(FOG,0,0);g.setTransform(1,0,0,1,0,0);g.drawImage(vignette(),0,0,w,hh);
 X.setTransform(1,0,0,1,0,0);X.imageSmoothingEnabled=true;X.drawImage(FOGL,0,0,w*q,hh*q);X.setTransform(z,0,0,z,ox,oy)}
function buildTerrain(){buildGroundMasks();rockyMask();TERR=document.createElement('canvas');TERR.width=N*TP;TERR.height=N*TP;const x=TERR.getContext('2d');const img=x.createImageData(N*TP,N*TP),d=img.data,S=G.seed,M=G.map;
 const pal=[[106,150,58],[78,122,44],[146,118,72],[222,200,140],[222,200,140],[228,194,124],[118,108,98],[150,140,122],[88,104,62],[200,190,140]];
 // cor base de cada tile (com ruído) para mistura bilinear
 const OLV=[124,152,64],MOS=[86,128,54],GLD=[156,160,78];const tc=new Float32Array(N*N*3);for(let i=0;i<N*N;i++){const t=M.tile[i],tx=i%N,ty=(i/N)|0,n=fbm(tx*.15,ty*.15,S+5);let c=pal[t];
  if(t===0||t===1){const a=fbm(tx*.045,ty*.045,S+21),bq=fbm(tx*.06+40,ty*.06,S+22);const wm=clamp((a-.35)*2.2,0,1),wg=clamp((bq-.55)*3,0,1)*.7;c=[0,1,2].map(k=>(OLV[k]*(1-wm)+MOS[k]*wm)*(1-wg)+GLD[k]*wg);if(t===1)c=c.map((v,k)=>v*(k===1?.92:.86))}
  let f=.92+n*.16;tc[i*3]=c[0]*f;tc[i*3+1]=c[1]*f;tc[i*3+2]=c[2]*f}
 const DM=M.dirt,LM=M.lit,RM=M.rocky;
 const tn=new Float32Array(N*N);for(let i=0;i<N*N;i++)tn[i]=fbm((i%N)*.8,((i/N)|0)*.8,S+2);const wdA=M.wd,isW=i=>M.tile[i]===4||M.tile[i]===9;
 for(let py=0;py<N*TP;py++){const fy=py/TP-.5,y0=clamp(Math.floor(fy),0,N-1),y1=Math.min(N-1,y0+1),ay=clamp(fy-y0,0,1);
  for(let px=0;px<N*TP;px++){const fx=px/TP-.5,x0=clamp(Math.floor(fx),0,N-1),x1=Math.min(N-1,x0+1),ax=clamp(fx-x0,0,1);const ti=((py/TP)|0)*N+((px/TP)|0),t=M.tile[ti];
   const i00=y0*N+x0,i10=y0*N+x1,i01=y1*N+x0,i11=y1*N+x1,w00=(1-ax)*(1-ay),w10=ax*(1-ay),w01=(1-ax)*ay,w11=ax*ay;
   const nz=h2(px,py,S)*.45+(tn[i00]*w00+tn[i10]*w10+tn[i01]*w01+tn[i11]*w11)*.55;let r,g,b;
   const wv=(isW(i00)?w00:0)+(isW(i10)?w10:0)+(isW(i01)?w01:0)+(isW(i11)?w11:0)+(nz-.5)*.25;
   if(wv>.5){const dep=wdA[i00]*w00+wdA[i10]*w10+wdA[i01]*w01+wdA[i11]*w11;
    r=78-dep*9+nz*10;g=150-dep*14+nz*12;b=178-dep*5+nz*12;if(t===9){r=r*.6+150*.4;g=g*.6+160*.4;b=b*.6+140*.4}
    const sh=clamp((.7-wv)/.2,0,1);r+=sh*60;g+=sh*50;b+=sh*30;if(dep<.75){const f=1-dep/.75;r+=f*30;g+=f*25;b+=f*15}r=Math.max(r,20);g=Math.max(g,60);b=Math.max(b,110)}
   else{const ch=k=>{const v=(i,w)=>(isW(i)?pal[3][k]:tc[i*3+k])*w;return v(i00,w00)+v(i10,w10)+v(i01,w01)+v(i11,w11)};r=ch(0);g=ch(1);b=ch(2);const f=.88+nz*.24;r*=f;g*=f;b*=f;
    const bl=A=>A[i00]*w00+A[i10]*w10+A[i01]*w01+A[i11]*w11;
    if(t!==5&&t!==3){const rv=bl(RM)+(nz-.5)*.3;if(rv>.4&&t!==7){const fr=clamp((rv-.4)*2.2,0,.6);r=r*(1-fr)+(128+nz*24)*fr;g=g*(1-fr)+(120+nz*22)*fr;b=b*(1-fr)+(104+nz*18)*fr}
     const lv=bl(LM);if(lv>.05){const fl=clamp(lv,0,1)*.42;r=r*(1-fl)+62*fl;g=g*(1-fl)+78*fl;b=b*(1-fl)+34*fl}
     const dv=bl(DM)+(nz-.5)*.34;if(dv>.42){const fd=clamp((dv-.42)/.22,0,1)*.92;const dn=h2(px>>2,py>>2,S+7)*.12;r=r*(1-fd)+(158+nz*26-dn*60)*fd;g=g*(1-fd)+(126+nz*20-dn*50)*fd;b=b*(1-fd)+(84+nz*14-dn*36)*fd}}
    if(t===5){const dune=Math.sin(px/TP*.9+(tc[i00*3+2]/40)+py/TP*.4);r+=dune*8;g+=dune*7;b+=dune*4}
    if(t===8){const pd=(tn[i00]*w00+tn[i10]*w10+tn[i01]*w01+tn[i11]*w11)*.7+h2(px>>1,py>>1,S)*.3;if(pd>.62){const f=clamp((pd-.62)*12,0,1);r=r*(1-f)+64*f;g=g*(1-f)+96*f;b=b*(1-f)+92*f}}
    if(wv>.32){const f=(wv-.32)/.18;r=r*(1-f)+224*f;g=g*(1-f)+204*f;b=b*(1-f)+150*f;if(wv>.4){const fw=clamp((wv-.4)/.1,0,1)*.7;r=r*(1-fw)+168*fw;g=g*(1-fw)+150*fw;b=b*(1-fw)+108*fw}}}
   const i=(py*N*TP+px)*4;d[i]=clamp(r,0,255);d[i+1]=clamp(g,0,255);d[i+2]=clamp(b,0,255);d[i+3]=255}}
 x.putImageData(img,0,0);TCH=new Map();
}
/* ======================= sprites ======================= */
const SPR={};
/* ===== gerenciador de sprites: PNG externos com fallback para a arte gerada em código ===== */
// Para usar arquivos próprios, preencha com chave:'caminho.png' (ex.: 'b_tc_greg':'sprites/tc_greg.png'). Se não carregar, o jogo usa o desenho em código.
const SPRITE_PATHS={};
const SPRA={};
const SM={img:{},n:0,
 get(k){const i=this.img[k];return i&&i.ok?i:null},
 load(k,url,cb){const im=new Image();if(!/^(blob:|data:)/.test(url))im.crossOrigin='anonymous';im.onload=()=>{im.ok=1;if(!this.img[k])this.n++;this.img[k]=im;cb&&cb(true)};im.onerror=()=>{cb&&cb(false)};im.src=url},
 clear(k){if(this.img[k]){delete this.img[k];this.n--}},
 init(){for(const k in SPRITE_PATHS)this.load(k,SPRITE_PATHS[k])}};
// ================= Recursos e cenário em 2.5D =================
// sombra suave no chão (degradê, sem borda dura)
function softShadow(x,cx,cy,rx,ry,a){x.save();x.translate(cx,cy);x.scale(1,ry/rx);const g=x.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.6,`rgba(0,0,0,${a*.6})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,rx,0,7);x.fill();x.restore()}
// rocha facetada: cada face recebe luz conforme sua direção (luz vinda de cima/esquerda)
function facetRock(x,cx,cy,pts,apex,base,o){o=o||{};const n=pts.length;
 for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],mx=(a[0]+b[0])/2-apex[0],my=(a[1]+b[1])/2-apex[1],L=Math.hypot(mx,my)||1,d=(mx/L)*-.62+(my/L)*-.78,k=Math.max(.55,.9+.42*d);
  x.beginPath();x.moveTo(cx+apex[0],cy+apex[1]);x.lineTo(cx+a[0],cy+a[1]);x.lineTo(cx+b[0],cy+b[1]);x.closePath();x.fillStyle=shade(base,k);x.fill();x.strokeStyle=shade(base,.5);x.lineWidth=.45;x.stroke()}
 x.beginPath();pts.forEach((p,i)=>i?x.lineTo(cx+p[0],cy+p[1]):x.moveTo(cx+p[0],cy+p[1]));x.closePath();x.strokeStyle=o.ol||OL;x.lineWidth=o.lw||1.1;x.stroke();
 if(!o.noHi){x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=.7;x.beginPath();x.moveTo(cx+apex[0],cy+apex[1]);const t=pts.reduce((m,p)=>p[0]+p[1]<m[0]+m[1]?p:m);x.lineTo(cx+t[0],cy+t[1]);x.stroke()}}
// pontos de um bloco irregular (semente determinística)
function rockPts(rx,ry,n,seed,flat){const P=[];for(let i=0;i<n;i++){const a=Math.PI*2*i/n-Math.PI/2,j=.78+.32*h2(seed,i,7);let y=Math.sin(a)*ry*j;if(flat&&y>0)y*=.45;P.push([Math.cos(a)*rx*j,y])}return P}
function veinLine(x,pts,w,c1,c2,glow){if(glow){x.save();x.shadowColor=glow;x.shadowBlur=4;}x.strokeStyle=OL;x.lineWidth=w+1.4;x.lineJoin='round';x.lineCap='round';x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();if(glow)x.restore();
 x.strokeStyle=c1;x.lineWidth=w;x.stroke();x.strokeStyle=c2;x.lineWidth=w*.4;x.stroke()}
function sparkle(x,px,py,s,c){x.fillStyle=c||'#fff';x.beginPath();x.moveTo(px,py-s);x.lineTo(px+s*.25,py-s*.25);x.lineTo(px+s,py);x.lineTo(px+s*.25,py+s*.25);x.lineTo(px,py+s);x.lineTo(px-s*.25,py+s*.25);x.lineTo(px-s,py);x.lineTo(px-s*.25,py-s*.25);x.closePath();x.fill()}

// ---------- Mina de ouro ----------
function goldSpr(){return sprite('gold',70,50,(x,w,h)=>{const cx=w/2,by=h-10;softShadow(x,cx+4,by+1,31,9,.32);
 const R=[[-15,-6,14,11,9,1],[12,-5,14,10,9,2],[-1,-16,16,13,10,3],[20,-14,8,7,7,4],[-24,-2,8,6,7,5]];
 R.forEach(([ox,oy,rx,ry,n,s])=>facetRock(x,cx+ox,by+oy,rockPts(rx,ry,n,s,1),[-rx*.15,-ry*.35],'#6a6258'));
 x.save();x.beginPath();R.forEach(([ox,oy,rx,ry])=>{x.ellipse(cx+ox,by+oy,rx,ry,0,0,7)});x.clip();
 veinLine(x,[[cx-24,by-6],[cx-16,by-10],[cx-10,by-8],[cx-2,by-18],[cx+6,by-14],[cx+14,by-10],[cx+22,by-16]],2.2,'#f0c040','#fff3a8','rgba(255,210,80,.8)');
 veinLine(x,[[cx-6,by-26],[cx-2,by-20],[cx+4,by-22],[cx+8,by-4]],1.6,'#f0c040','#fff3a8','rgba(255,210,80,.8)');
 veinLine(x,[[cx+8,by-8],[cx+16,by-3],[cx+22,by-6]],1.3,'#e0b030','#fff0a0');x.restore();
 [[-9,-9,3.6],[3,-21,4.2],[15,-11,3.2],[-18,-4,2.6],[20,-17,2.4],[-2,-6,2.8]].forEach(([ox,oy,r],i)=>facetRock(x,cx+ox,by+oy,rockPts(r,r*.85,6,i+11),[-r*.25,-r*.3],'#e8b830',{lw:.8}));
 sparkle(x,cx+3,by-24,2.6);sparkle(x,cx-10,by-12,2);sparkle(x,cx+16,by-14,1.8)})}

// ---------- Mina de pedra ----------
function stoneSpr(){return sprite('stone',70,50,(x,w,h)=>{const cx=w/2,by=h-10;softShadow(x,cx+4,by+1,31,9,.3);
 const B=[[-15,-6,13,10,6,21,'#8e949c'],[11,-5,14,10,5,22,'#9aa0a8'],[-2,-17,14,12,6,23,'#a8aeb6'],[19,-14,9,8,5,24,'#868c94'],[-23,-2,8,6,5,25,'#949aa2'],[4,-27,8,7,5,26,'#b2b8c0']];
 B.forEach(([ox,oy,rx,ry,n,s,c])=>{const P=rockPts(rx,ry,n,s,1);facetRock(x,cx+ox,by+oy,P,[-rx*.2,-ry*.4],c);
  x.save();x.beginPath();P.forEach((p,i)=>i?x.lineTo(cx+ox+p[0],by+oy+p[1]):x.moveTo(cx+ox+p[0],by+oy+p[1]));x.closePath();x.clip();
  for(let i=0;i<14;i++){x.fillStyle=i%3?'rgba(40,44,52,.35)':'rgba(255,255,255,.45)';x.fillRect(cx+ox+(h2(s,i,3)-.5)*rx*1.8,by+oy+(h2(s,i,4)-.5)*ry*1.6,.9,.9)}
  x.strokeStyle='rgba(30,34,40,.55)';x.lineWidth=.6;x.beginPath();x.moveTo(cx+ox-rx*.3,by+oy-ry*.5);x.lineTo(cx+ox+rx*.05,by+oy);x.lineTo(cx+ox-rx*.1,by+oy+ry*.4);x.stroke();x.restore()});
 [[-30,4,2.4],[28,2,2],[-6,4,1.8],[24,-3,1.6]].forEach(([ox,oy,r],i)=>facetRock(x,cx+ox,by+oy,rockPts(r,r*.7,5,i+40),[-r*.2,-r*.3],'#a0a6ae',{lw:.7,noHi:1}))})}

// ---------- Mina de ferro ----------
function ironSpr(){return sprite('iron',70,50,(x,w,h)=>{const cx=w/2,by=h-10;softShadow(x,cx+4,by+1,31,9,.32);
 const R=[[-14,-6,14,10,8,31],[12,-5,14,10,8,32],[-1,-17,15,12,9,33],[20,-13,8,7,6,34],[-24,-2,8,6,6,35]];
 R.forEach(([ox,oy,rx,ry,n,s])=>facetRock(x,cx+ox,by+oy,rockPts(rx,ry,n,s,1),[-rx*.15,-ry*.35],'#5a5e66'));
 x.save();x.beginPath();R.forEach(([ox,oy,rx,ry])=>{x.ellipse(cx+ox,by+oy,rx,ry,0,0,7)});x.clip();
 // ferrugem
 [[-12,-8,7,4],[10,-2,8,4],[2,-20,6,3.4],[-22,-1,4,2.6],[18,-12,4,2.4]].forEach(([ox,oy,rx,ry],i)=>{const g=x.createRadialGradient(cx+ox,by+oy,0,cx+ox,by+oy,rx);g.addColorStop(0,'rgba(178,82,36,.85)');g.addColorStop(.6,'rgba(140,60,28,.55)');g.addColorStop(1,'rgba(120,50,20,0)');x.fillStyle=g;x.beginPath();x.ellipse(cx+ox,by+oy,rx,ry,.3*i,0,7);x.fill()});
 // veios de minério cinza-aço
 veinLine(x,[[cx-24,by-4],[cx-14,by-12],[cx-6,by-10],[cx,by-20],[cx+8,by-16],[cx+16,by-8],[cx+24,by-12]],2.2,'#aab4c2','#f2f6fc','rgba(210,225,245,.7)');
 veinLine(x,[[cx-8,by-26],[cx-3,by-18],[cx+3,by-22],[cx+6,by-6]],1.5,'#9aa4b4','#eef2f8');veinLine(x,[[cx+10,by-6],[cx+18,by-2]],1.2,'#9aa4b4','#eef2f8');x.restore();
 [[-8,-10,3.4],[4,-20,3.8],[16,-10,3],[-17,-5,2.4]].forEach(([ox,oy,r],i)=>facetRock(x,cx+ox,by+oy,rockPts(r,r*.85,5,i+51),[-r*.25,-r*.3],'#9aa4b2',{lw:.8}));
 sparkle(x,cx+4,by-23,2.2,'#eef6ff');sparkle(x,cx-9,by-12,1.6,'#eef6ff')})}

// ---------- Arbusto com frutos ----------
function bushSpr(st){return sprite('bush'+st,40,34,(x,w,h)=>{const cx=w/2,by=h-6;softShadow(x,cx+3,by,15,5,.3);
 const blobs=[[-8,-8,8.6],[8,-8,8.6],[0,-15,9.4],[-3,-5,9],[5,-5,8.4]];
 blobs.forEach(([ox,oy,r])=>{ell(x,cx+ox,by+oy,r,r*.9);fst(x,rg(x,cx+ox-r*.4,by+oy-r*.5,r*1.3,['#5ab84a','#2f8a34','#16501e']),1)});
 for(let i=0;i<46;i++){const a=h2(i,3,9)*6.28,rr=h2(i,4,9)*12,px=cx+Math.cos(a)*rr,py=by-10+Math.sin(a)*rr*.75,lit=(px-cx)+(py-(by-10))<0;x.fillStyle=lit?(i%2?'#7ad060':'#62c050'):(i%2?'#2a7a2e':'#1e6024');x.beginPath();x.ellipse(px,py,1.9,1.1,a,0,7);x.fill()}
 const n=st===2?12:st===1?6:2;for(let k=0;k<n;k++){const px=cx+(h2(k,5,9)-.5)*24,py=by-4-h2(k,6,9)*18;ell(x,px,py,1.9,1.9);fst(x,rg(x,px-.6,py-.6,2.2,['#ff8a7a','#d02a2a','#7a0e10']),.5);x.fillStyle='rgba(255,255,255,.85)';x.fillRect(px-.9,py-.9,.8,.8)}})}

// ---------- Árvore ----------
function treeSpr(v){return sprite('tree'+v,56,84,(x,w,h)=>{const cx=w/2,by=h-8;softShadow(x,cx+6,by,19,6.4,.3);
 if(v===3){// conífera
  pth(x,[[cx-3,by],[cx-2.4,by-20],[cx+2.4,by-20],[cx+3,by]]);fst(x,lg(x,cx-3,0,cx+3,0,['#3a2210','#7a5430','#4a2c14']),1);
  for(let k=0;k<5;k++){const y=by-16-k*11.5,ww=21-k*3.6,P=[[cx,y-17],[cx+ww,y],[cx+ww*.4,y-2],[cx,y+1.6],[cx-ww*.4,y-2],[cx-ww,y]];pth(x,P);fst(x,lg(x,cx-ww,0,cx+ww,0,['#4ea05a','#2a6e38','#164a24']),1);
   x.strokeStyle='rgba(120,200,120,.5)';x.lineWidth=.6;x.beginPath();x.moveTo(cx,y-15);x.lineTo(cx-ww*.8,y-1);x.stroke();x.strokeStyle='rgba(10,40,20,.45)';x.beginPath();x.moveTo(cx+2,y-12);x.lineTo(cx+ww*.7,y-1);x.stroke()}return}
 const pal=[['#7ac860','#3e9a44','#1e5a26'],['#8ad064','#4aa046','#22602a'],['#a8c858','#6a9a3a','#34561e']][v];
 // tronco com casca e raízes
 pth(x,[[cx-8,by+1],[cx-4,by-3],[cx-3.4,by-30],[cx+3.4,by-30],[cx+4,by-3],[cx+9,by+1],[cx+3,by],[cx,by+1.6],[cx-3,by]]);fst(x,lg(x,cx-6,0,cx+6,0,['#3a2410','#8a6038','#5a3a1c','#2a180a']),1.1);
 x.strokeStyle='rgba(30,16,6,.55)';x.lineWidth=.6;for(let i=0;i<6;i++){x.beginPath();x.moveTo(cx-2+i*.9,by-4-i*3);x.quadraticCurveTo(cx-1+i*.8,by-14-i*2,cx-2+i,by-26);x.stroke()}
 x.strokeStyle='#5a3a1c';x.lineWidth=2.4;x.lineCap='round';x.beginPath();x.moveTo(cx,by-24);x.lineTo(cx-10,by-36);x.moveTo(cx+1,by-26);x.lineTo(cx+11,by-38);x.stroke();
 // copa em camadas de tufos
 const cl=[[0,-42,12],[-12,-40,11],[12,-42,11],[0,-48,13],[0,-55,12],[-8,-56,10],[9,-56,10],[0,-63,9],[-15,-48,8],[15,-50,8]];
 [...cl].sort((a,b)=>b[1]-a[1]).forEach(([ox,oy,r])=>{ell(x,cx+ox,by+oy,r,r*.88);fst(x,rg(x,cx+ox-r*.45,by+oy-r*.5,r*1.4,pal),1)});
 for(let i=0;i<70;i++){const a=h2(i,v,11)*6.28,rr=Math.sqrt(h2(i,v+3,11))*20,px=cx+Math.cos(a)*rr,py=by-50+Math.sin(a)*rr*.85,lit=(px-cx)*.6+(py-(by-50))*.8<-2;
  x.fillStyle=lit?(i%3?shade(pal[0],1.12):'#c8f08a'):(i%2?pal[2]:shade(pal[1],.85));x.beginPath();x.ellipse(px,py,2.2,1.3,a,0,7);x.fill()}
 x.strokeStyle='rgba(10,40,10,.35)';x.lineWidth=.6;for(let i=0;i<4;i++){x.beginPath();x.arc(cx+[-6,8,0,-12][i],by+[-42,-44,-36,-46][i],5,.2,2.6);x.stroke()}})}

// ---------- Palmeira ----------
function palmSpr(v){return sprite('palm'+v,60,86,(x,w,h)=>{const by=h-6,bend=v?7:-6,cx=w/2;softShadow(x,cx+6,by,15,5,.3);
 const tp=t=>[cx+bend*1.5*2*t*(1-t)+bend*t*t,by-58*t];
 for(let i=0;i<12;i++){const t0=i/12,t1=(i+1)/12,a=tp(t0),b=tp(t1),r0=3.4-t0*1.4,r1=3.4-t1*1.4;pth(x,[[a[0]-r0,a[1]],[b[0]-r1,b[1]],[b[0]+r1,b[1]],[a[0]+r0,a[1]]]);fst(x,lg(x,a[0]-r0,0,a[0]+r0,0,['#5a4020','#a8844a','#6e522a']),.8);
  x.strokeStyle='rgba(50,30,10,.6)';x.lineWidth=.6;x.beginPath();x.moveTo(b[0]-r1,b[1]+.6);x.quadraticCurveTo(b[0],b[1]+1.8,b[0]+r1,b[1]+.6);x.stroke()}
 const top=tp(1);
 for(let i=0;i<3;i++){ell(x,top[0]-2+i*2.4,top[1]+3+(i%2),2.2,2.2);fst(x,rg(x,top[0]-3+i*2.4,top[1]+2,2.6,['#a8844a','#6a4a22','#3a2410']),.6)}
 const fr=[-2.9,-2.4,-1.9,-1.3,-.8,-.3,.25,-3.3];fr.forEach((a,i)=>{const L=22+(i%3)*3,ex=top[0]+Math.cos(a)*L,ey=top[1]+Math.sin(a)*L*.62+8+Math.abs(Math.cos(a))*6,mx=top[0]+Math.cos(a)*L*.5,my=top[1]+Math.sin(a)*L*.5-4;
  const lit=Math.cos(a)<.2&&Math.sin(a)<0;x.strokeStyle=lit?'#6ac050':'#2e7a34';x.lineWidth=1;
  for(let j=1;j<12;j++){const t=j/12,px=(1-t)*(1-t)*top[0]+2*(1-t)*t*mx+t*t*ex,py=(1-t)*(1-t)*top[1]+2*(1-t)*t*my+t*t*ey,ang=a+Math.PI/2,ll=4.4*(1-t*.6);x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(ang)*ll,py+Math.sin(ang)*ll+1.6);x.moveTo(px,py);x.lineTo(px-Math.cos(ang)*ll,py-Math.sin(ang)*ll+1.6);x.stroke()}
  x.strokeStyle=OL;x.lineWidth=1.8;x.beginPath();x.moveTo(top[0],top[1]);x.quadraticCurveTo(mx,my,ex,ey);x.stroke();x.strokeStyle=lit?'#8ad060':'#3e9a40';x.lineWidth=1;x.stroke()})})}

// ---------- Montanha ----------
function peakSpr(v){return sprite('peak'+v,150,130,(x,w,h)=>{const by=h-14,cx=w/2+[0,-8,10][v],top=[24,14,30][v];softShadow(x,w/2+8,by+2,68,15,.3);
 const LIT='#a89c8e',MID='#8c8276',DRK='#625a52';
 // cume secundário esquerdo e direito (atrás)
 const sub=(px,pt,wl,wr)=>{facetRock(x,0,0,[[px-wl,by],[px,pt],[px+2,by]],[px-wl*.35,by-(by-pt)*.4],LIT,{noHi:1});facetRock(x,0,0,[[px,pt],[px+wr,by],[px+2,by]],[px+wr*.4,by-(by-pt)*.4],DRK,{noHi:1});
  pth(x,[[px,pt],[px+7,pt+12],[px+3,pt+10],[px,pt+15],[px-3,pt+10],[px-7,pt+12]]);fst(x,lg(x,px-7,pt,px+7,pt+15,['#ffffff','#e6eef6','#b0c0d0']),.8)};
 sub(cx-30,top+38,34,30);sub(cx+34,top+46,30,36);
 // cume principal
 const Lf=[[cx-44,by],[cx-30,by-36],[cx-16,top+34],[cx-6,top+12],[cx,top]],Rf=[[cx,top],[cx+10,top+18],[cx+22,top+42],[cx+38,by-30],[cx+50,by]];
 facetRock(x,0,0,[...Lf,[cx+4,by]],[cx-16,by-40],LIT,{noHi:1});facetRock(x,0,0,[...Rf,[cx+4,by]],[cx+20,by-36],DRK,{noHi:1});
 pth(x,[[cx,top],[cx+4,by],[cx-6,by]]);fst(x,lg(x,cx-6,top,cx+4,by,[MID,DRK]),.6);
 // fendas e estrias
 x.strokeStyle='rgba(40,34,30,.5)';x.lineWidth=.9;[[cx-12,top+30,cx-20,by-40,cx-16,by-8],[cx+14,top+34,cx+24,by-34,cx+30,by-6],[cx-30,by-34,cx-36,by-16,cx-38,by-2],[cx+2,top+44,cx+6,by-30,cx+2,by-4]].forEach(([a,b,c,d,e,f])=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(e,f);x.stroke()});
 x.strokeStyle='rgba(255,250,240,.32)';x.lineWidth=.8;[[cx-8,top+24,cx-22,by-44],[cx-26,by-40,cx-40,by-10]].forEach(([a,b,c,d])=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()});
 // capa de neve
 const sn=[[cx,top],[cx+10,top+18],[cx+14,top+30],[cx+8,top+26],[cx+6,top+38],[cx,top+30],[cx-4,top+42],[cx-8,top+30],[cx-14,top+36],[cx-12,top+24],[cx-6,top+12]];pth(x,sn);fst(x,lg(x,cx-14,top,cx+14,top+40,['#ffffff','#f0f6fc','#c0d0e0']),1);
 pth(x,[[cx,top],[cx+10,top+18],[cx+14,top+30],[cx+8,top+26],[cx+6,top+38],[cx,top+30],[cx+1,top+12]]);x.fillStyle='rgba(110,140,185,.35)';x.fill();
 [[22,by-5,5],[w-28,by-4,6],[cx-46,by-2,4]].forEach(([px,py,r],i)=>facetRock(x,px,py,rockPts(r,r*.7,5,60+i),[-r*.2,-r*.3],'#8a8076',{lw:.8,noHi:1}))})}
function cactusSpr(){return sprite('cactus',30,46,(x,w,h)=>{const cx=w/2,by=h-4;softShadow(x,cx+3,by,8,2.6,.3);
 const col=(x0,y0,x1,y1,r)=>{pth(x,[[x0-r,y0],[x1-r,y1+r],[x1-r*.6,y1],[x1,y1-r*.4],[x1+r*.6,y1],[x1+r,y1+r],[x0+r,y0]]);fst(x,lg(x,x0-r,0,x0+r,0,['#2e6a34','#6aaa58','#4e8a44','#245428']),1);
  x.strokeStyle='rgba(20,60,24,.55)';x.lineWidth=.5;for(const f of[-.45,0,.45]){x.beginPath();x.moveTo(x0+f*r,y0);x.lineTo(x1+f*r,y1);x.stroke()}
  x.fillStyle='#f4f0d8';for(let i=0;i<6;i++){const t=i/6,px=x0+(x1-x0)*t,py=y0+(y1-y0)*t;x.fillRect(px-r-.8,py,1,.4);x.fillRect(px+r,py+1.6,1,.4)}};
 col(cx,by,cx,by-36,4);
 pth(x,[[cx-3,by-16],[cx-9,by-16],[cx-10,by-14],[cx-3,by-12]]);fst(x,'#4e8a44',.8);col(cx-9.6,by-14,cx-9.6,by-28,2.6);
 pth(x,[[cx+3,by-22],[cx+9,by-22],[cx+10,by-20],[cx+3,by-18]]);fst(x,'#3e7a3a',.8);col(cx+9.6,by-20,cx+9.6,by-32,2.4);
 ell(x,cx,by-39,1.8,1.4);fst(x,'#f07a9a',.5)})}

// ---------- Junco / taboas ----------
function reedSpr(){return sprite('reed',28,34,(x,w,h)=>{const by=h-2;softShadow(x,w/2+2,by,10,2.4,.25);
 for(let k=0;k<11;k++){const bx=6+k*1.6,tipx=bx+(k-5)*1.4,tipy=by-18-(k%4)*4,mx=bx+(k-5)*.4;x.strokeStyle=OL;x.lineWidth=2;x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(mx,by-10,tipx,tipy);x.stroke();x.strokeStyle=k%2?'#6aaa48':'#4a8a38';x.lineWidth=1.1;x.stroke()}
 [[10,-26,-.15],[16,-30,.1],[20,-24,.25]].forEach(([px,py,a])=>{x.strokeStyle='#5a7a30';x.lineWidth=.9;x.beginPath();x.moveTo(px,by);x.lineTo(px+a*10,by+py+4);x.stroke();x.save();x.translate(px+a*10,by+py);x.rotate(a);pth(x,[[-1.6,-4],[1.6,-4],[1.8,3],[0,4],[-1.8,3]]);fst(x,lg(x,-2,0,2,0,['#5a3416','#a06a3a','#4a2a10']),.7);x.strokeStyle='#5a7a30';x.beginPath();x.moveTo(0,-4);x.lineTo(0,-7);x.stroke();x.restore()})})}

// ---------- Pedra ----------
function rockSpr(){return sprite('rock',32,22,(x,w,h)=>{softShadow(x,17,h-4,12,3.4,.3);
 facetRock(x,15,h-6,rockPts(11,7,7,77,1),[-2,-3],'#8a8278');facetRock(x,25,h-4,rockPts(4.4,3,5,78,1),[-1,-1],'#7a7268',{lw:.8,noHi:1});
 x.fillStyle='rgba(90,120,60,.55)';x.beginPath();x.ellipse(11,h-11,3,1.2,-.3,0,7);x.fill()})}

function sprAlias(k){if(/^tree\d$/.test(k))return'r_tree';if(/^bush/.test(k))return'r_bush';if(k==='gold'||k==='stone'||k==='iron')return'r_'+k;if(/^palm\d$/.test(k))return'r_palm';if(/^peak\d$/.test(k))return'd_peak';if(k==='cactus'||k==='reed'||k==='rock')return'd_'+k;return''}
function sprite(key,w,h,draw){let al=SPRA[key];if(al===undefined)al=SPRA[key]=sprAlias(key);
 if(al&&SM.n){const im=SM.get(al);if(im)return{c:im,w,h:w*im.naturalHeight/im.naturalWidth,ext:1}}
 if(SPR[key])return SPR[key];const c=document.createElement('canvas');const S=/^(tree|palm|gold|stone|iron|bush|peak|cactus|reed|rock)/.test(key)||/^b[a-z]+(greg|egito|nord|azt)\d$/.test(key)||(window.PLATFORM!=='MOBILE'&&(/^b[a-z]+(jap|hin)\d$/.test(key)||/^w[a-z]/.test(key)))?3:2;c.width=w*S;c.height=h*S;const x=c.getContext('2d');x.scale(S,S);draw(x,w,h);if(typeof sprPost==='function')sprPost(key,x,w,h);SPR[key]={c,w,h};return SPR[key]}
function unitOverride(u){if(!SM.n)return null;const civ=G.P[u.team]?G.P[u.team].civ:'';const k=(u.cls==='animal'?'a_':'u_')+u.type;return SM.get(k+'_'+civ)||SM.get(k)}
// pré-renderiza tudo no início para não engasgar durante o jogo
function prerenderAll(){Object.keys(CIVS).forEach(c=>Object.keys(BT).forEach(t=>{bldSpr(t,c,0);bldSpr(t,c,1)}));for(let v=0;v<4;v++)treeSpr(v);for(let v=0;v<2;v++)palmSpr(v);for(let v=0;v<3;v++)peakSpr(v);goldSpr();stoneSpr();cactusSpr();reedSpr();rockSpr()}
// lista de chaves que aceitam PNG
function artKeys(){const out=[];Object.keys(CIVS).forEach(c=>Object.keys(BT).forEach(t=>out.push({k:'b_'+t+'_'+c,g:'Construções · '+CIVS[c].n,n:BT[t].n,mk:()=>bldSpr(t,c,0)})));
 ['r_tree','r_palm','r_gold','r_stone','r_iron','r_bush','d_peak','d_cactus','d_reed','d_rock'].forEach(k=>out.push({k,g:'Recursos e cenário',n:{r_tree:'Árvore',r_palm:'Palmeira',r_gold:'Mina de ouro',r_stone:'Mina de pedra',r_iron:'Mina de ferro',r_bush:'Arbusto',d_peak:'Montanha',d_cactus:'Cacto',d_reed:'Junco',d_rock:'Pedra'}[k],mk:()=>({r_tree:()=>treeSpr(0),r_palm:()=>palmSpr(0),r_gold:goldSpr,r_stone:stoneSpr,r_iron:ironSpr,r_bush:()=>bushSpr(0),d_peak:()=>peakSpr(0),d_cactus:cactusSpr,d_reed:reedSpr,d_rock:rockSpr})[k]()}));
 Object.keys(UT).filter(t=>UT[t].cls==='animal').forEach(t=>out.push({k:'a_'+t,g:'Animais',n:UT[t].n,mk:()=>FA_DRAW[t]?faPF(t,'i',t==='peacock'?'d':''):unitPreview(t,'greg')}));
 ['vil','scout','inf','arc','cav','hero','elite','siege','cat','elefante','fboat'].forEach(t=>Object.keys(CIVS).forEach(c=>{if(UT[t].civ&&UT[t].civ!==c)return;out.push({k:'u_'+t+'_'+c,g:'Unidades · '+CIVS[c].n,n:(CIVS[c].un&&CIVS[c].un[t]||UT[t].n||t)+(PRO_DEF[t+'_'+c]||PRO_DEF[t]?' ★':''),mk:()=>PRO_DEF[t+'_'+c]?proPreview(t+'_'+c):PRO_DEF[t]?proPreview(t):unitPreview(t,c)})}));
 Object.keys(UT).filter(t=>UT[t].cls==='myth').forEach(t=>out.push({k:'u_'+t,g:'Criaturas míticas',n:UT[t].n+(PRO_DEF[t]?' ★':''),mk:()=>PRO_DEF[t]?proPreview(t):unitPreview(t,'greg')}));return out}
// desenha uma unidade num canvas próprio (para pré-visualizar e exportar)
const UPREV={};
function unitPreview(type,civ){const key=type+civ;if(UPREV[key])return UPREV[key];const t=UT[type],sc=t.sc||1,W=Math.ceil(110*sc),H=Math.ceil(120*sc);const c=document.createElement('canvas');c.width=W*2;c.height=H*2;const x=c.getContext('2d');
 const gOld=G,X0=X;const team=0;const fakeG=gOld||{t:0,P:[{civ},{civ}]};const u={id:1,type,cls:t.cls,team:t.cls==='animal'?2:team,x:0,y:0,dir:1,anim:0,hp:1,maxhp:1,st:'idle',cd:0,carry:null,moving:false};
 try{if(!gOld)G={t:0,P:[{civ},{civ}],map:{tile:new Uint8Array(N*N)}};const keepCiv=G.P[0].civ;G.P[0].civ=civ;X=x;x.setTransform(2,0,0,2,0,0);x.translate(W/2-isoX(0,0),H-14-isoY(0,0));const ov=SM.n;SM.n=0;drawUnit(u);SM.n=ov;G.P[0].civ=keepCiv}catch(e){}finally{X=X0;G=gOld}
 return UPREV[key]={c,w:W,h:H}}
function sprToCanvas(sp){const c=document.createElement('canvas');const im=sp.c;c.width=im.width||im.naturalWidth;c.height=im.height||im.naturalHeight;c.getContext('2d').drawImage(im,0,0);return c}
let DLNS;if(window.claude&&claude.use)claude.use('downloads').then(n=>DLNS=n).catch(()=>{});
function downloadCanvas(c,name){c.toBlob(b=>{if(!b)return;if(DLNS){DLNS.save({filename:name,data:b}).catch(()=>{const m=document.getElementById('artMsg');if(m)m.textContent='Download cancelado.'});return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)},'image/png')}
function exportSheet(list,name){const sps=list.map(e=>({e,sp:e.mk()}));const cell=220,cols=6,rows=Math.ceil(sps.length/cols);const c=document.createElement('canvas');c.width=cols*cell;c.height=rows*(cell+18);const x=c.getContext('2d');x.font='12px sans-serif';x.fillStyle='#000';
 sps.forEach(({e,sp},i)=>{const cx=(i%cols)*cell,cy=Math.floor(i/cols)*(cell+18);const im=sp.c,iw=im.width||im.naturalWidth,ih=im.height||im.naturalHeight,f=Math.min((cell-10)/iw,(cell-10)/ih,1);x.drawImage(im,cx+(cell-iw*f)/2,cy+cell-ih*f-4,iw*f,ih*f);x.fillText(e.k,cx+4,cy+cell+13)});downloadCanvas(c,name)}
let artFilter='Construções · Gregos';
function openArt(){const wasPaused=paused;paused=true;const keys=artKeys();const groups=[...new Set(keys.map(e=>e.g))];if(!groups.includes(artFilter))artFilter=groups[0];
 const draw=()=>{const list=keys.filter(e=>e.g===artFilter);
  $('#artBox').innerHTML='<h1 style="font-size:26px">🎨 Arte e sprites</h1><p class="sub">O jogo desenha toda a arte em código. Você pode trocar qualquer peça por um PNG seu: carregue um arquivo por linha, ou vários de uma vez com o nome igual à chave (ex.: <b>b_tc_greg.png</b>). Se um PNG falhar, volta a arte original.</p>'+
  '<div class="artbar"><select id="artG">'+groups.map(g=>'<option'+(g===artFilter?' selected':'')+'>'+g+'</option>').join('')+'</select><label class="tbtn">📂 Vários PNG<input type="file" id="artMulti" accept="image/*" multiple hidden></label><button class="tbtn" id="artSheet">⬇ Folha deste grupo</button><button class="tbtn" id="artClose">Fechar</button></div><div id="artMsg" class="sub"></div>'+
  '<div class="artgrid">'+list.map(e=>'<div class="artc'+(SM.get(e.k)?' ext':'')+'" data-k="'+e.k+'"><canvas width="120" height="110"></canvas><b>'+e.n+'</b><code>'+e.k+'</code><div><label class="tbtn">PNG<input type="file" accept="image/*" data-up="'+e.k+'" hidden></label><button class="tbtn" data-dl="'+e.k+'">⬇</button>'+(SM.get(e.k)?'<button class="tbtn" data-rm="'+e.k+'">↺</button>':'')+'</div></div>').join('')+'</div>';
  $('#artBox').querySelectorAll('.artc').forEach(el=>{const e=keys.find(o=>o.k===el.dataset.k);const cv2=el.querySelector('canvas'),x=cv2.getContext('2d');const ext=SM.get(e.k);const im=ext||e.mk().c;const iw=im.width||im.naturalWidth,ih=im.height||im.naturalHeight,f=Math.min(116/iw,106/ih);x.drawImage(im,(120-iw*f)/2,108-ih*f,iw*f,ih*f)});
  $('#artG').onchange=ev=>{artFilter=ev.target.value;draw()};$('#artClose').onclick=()=>{$('#artPick').classList.remove('on');paused=wasPaused&&!!G;if(G)paused=wasPaused};
  $('#artSheet').onclick=()=>exportSheet(list,'sprites_'+artFilter.replace(/[^a-z0-9]+/gi,'_')+'.png');
  $('#artBox').querySelectorAll('[data-dl]').forEach(b=>b.onclick=()=>{const e=keys.find(o=>o.k===b.dataset.dl);const ov=SM.get(e.k);downloadCanvas(sprToCanvas(ov?{c:ov}:e.mk()),e.k+'.png')});
  $('#artBox').querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{SM.clear(b.dataset.rm);draw()});
  $('#artBox').querySelectorAll('[data-up]').forEach(inp=>inp.onchange=()=>{const f=inp.files[0];if(!f)return;SM.load(inp.dataset.up,URL.createObjectURL(f),ok=>{$('#artMsg').textContent=ok?'PNG aplicado em '+inp.dataset.up+'.':'Não consegui abrir esse arquivo; mantive a arte original.';draw()})});
  $('#artMulti').onchange=ev=>{const fs=[...ev.target.files];let ok=0,miss=[];let left=fs.length;fs.forEach(f=>{const k=KNORM(f.name.replace(/\.[a-z0-9]+$/i,''));if(!keys.some(e=>e.k===k)){miss.push(f.name);if(--left===0)fin();return}SM.load(k,URL.createObjectURL(f),r=>{if(r)ok++;else miss.push(f.name);if(--left===0)fin()})});
   function fin(){$('#artMsg').textContent=ok+' PNG aplicado(s).'+(miss.length?' Sem chave correspondente: '+miss.join(', '):'');draw()}}};
 draw();$('#artPick').classList.add('on')}
function drawAnimalOld(u){const t=UT[u.type],k=u.type,mv=u.moving,ph=u.anim*1.8,leg=Math.sin(ph)*(mv?3:0),bob=mv?Math.abs(Math.sin(ph))*1.2:0;
 const inW=t.amph&&isWater(u.x,u.y);X.save();
 if(inW){X.strokeStyle='rgba(255,255,255,.45)';X.lineWidth=1;const rr=(G.t*1.2+u.id)%1;X.beginPath();X.ellipse(0,0,10+rr*10,4+rr*4,0,0,7);X.globalAlpha=1-rr;X.stroke();X.globalAlpha=1;X.beginPath();X.rect(-60,-80,120,78);X.clip()}
  X.scale(u.dir,1);const L4=(c,x1,x2,y0,h)=>{X.fillStyle=c;X.fillRect(x1,y0,1.8,h+leg*.3);X.fillRect(x1+3,y0,1.8,h-leg*.3);X.fillRect(x2,y0,1.8,h-leg*.3);X.fillRect(x2+3,y0,1.8,h+leg*.3)};
 const E=(c,x,y,rx,ry,a)=>{X.fillStyle=c;X.beginPath();X.ellipse(x,y,rx,ry,a||0,0,7);X.fill()};
 if(k==='rabbit'){const hop=mv?-Math.abs(Math.sin(u.anim*2.4))*5:0;E('#b49d80',0,-5+hop,5,3.4);E('#b49d80',4,-8+hop,2.6,2.3);E('#a08a6c',3.2,-12+hop,.9,3,-.2);E('#a08a6c',4.8,-12+hop,.9,3,.2);E('#fff',-5,-6+hop,1.6,1.6);X.fillStyle='#111';X.fillRect(5,-9+hop,1,1)}
 else if(k==='peacock'){const fan=u.ast==='flee'||Math.sin(G.t*.4+u.id)>.6;if(fan){for(let i=0;i<9;i++){const a=Math.PI*(.55+i*.1);X.strokeStyle='#2f9e44';X.lineWidth=2.2;X.beginPath();X.moveTo(-3,-9);X.lineTo(-3+Math.cos(a)*13,-9-Math.sin(a)*13);X.stroke();E('#1c7ed6',-3+Math.cos(a)*12,-9-Math.sin(a)*12,1.6,1.6);E('#ffd43b',-3+Math.cos(a)*12,-9-Math.sin(a)*12,.7,.7)}}else{E('#2f9e44',-9,-6,8,2,.1)}
  X.fillStyle='#8a6a3a';X.fillRect(-1,-4,1.2,4+leg*.3);X.fillRect(2,-4,1.2,4-leg*.3);E('#1864ab',0,-8-bob,5,4);X.strokeStyle='#1c7ed6';X.lineWidth=2;X.beginPath();X.moveTo(3,-10-bob);X.lineTo(5,-16-bob);X.stroke();E('#1c7ed6',5.4,-17-bob,2,2);X.fillStyle='#f2c94c';X.fillRect(7,-17-bob,2,1)}
 else if(k==='deer'||k==='gazelle'){const c=k==='deer'?'#a06a3a':'#d2a46a';L4(shade(c,.75),-6,3,-7,7);E(c,0,-10-bob,8,4.5);E('#f1e3c8',0,-8-bob,5,2);X.fillStyle=c;X.beginPath();X.moveTo(5,-12-bob);X.lineTo(8,-17-bob);X.lineTo(10,-15-bob);X.lineTo(7,-10-bob);X.fill();E(c,9.5,-17-bob,3,2.4,.4);X.fillStyle='#111';X.fillRect(10,-18-bob,1,1);
  X.strokeStyle=k==='deer'?'#5a3a1a':'#2a2a2a';X.lineWidth=1.2;X.beginPath();if(k==='deer'){X.moveTo(9,-19-bob);X.lineTo(7,-25-bob);X.moveTo(8,-22-bob);X.lineTo(5,-23-bob);X.moveTo(10,-19-bob);X.lineTo(12,-25-bob);X.moveTo(11,-22-bob);X.lineTo(14,-23-bob)}else{X.moveTo(9,-19-bob);X.quadraticCurveTo(6,-24-bob,8,-27-bob);X.moveTo(10,-19-bob);X.quadraticCurveTo(8,-24-bob,10,-27-bob)}X.stroke();E('#fff',-8,-11-bob,1.4,1.4)}
 else if(k==='camel'){const c='#c8a06a';L4(shade(c,.8),-7,4,-10,10);E(c,0,-14-bob,10,5);E(shade(c,1.05),-1,-19-bob,5,4);X.strokeStyle=c;X.lineWidth=3.2;X.beginPath();X.moveTo(8,-15-bob);X.quadraticCurveTo(14,-17-bob,12,-25-bob);X.stroke();E(c,14,-26-bob,3.6,2.4);X.fillStyle='#111';X.fillRect(14,-27-bob,1,1);X.fillStyle='#b5523b';X.fillRect(-4,-18-bob,8,3)}
 else if(k==='boar'){const c='#4a3a2e';L4('#2e241c',-6,2,-5,5);E(c,0,-8-bob,9,5.5);X.fillStyle='#2e241c';for(let i=0;i<5;i++)X.fillRect(-6+i*3,-14-bob,1.5,3);E(shade(c,1.1),8,-8-bob,4,3.4);E('#c9a28a',11.5,-7-bob,1.6,1.8);X.fillStyle='#fff';X.beginPath();X.moveTo(10,-6-bob);X.lineTo(13,-9-bob);X.lineTo(10.5,-5-bob);X.fill();X.fillStyle=u.ast==='attack'?'#ff3b30':'#111';X.fillRect(8,-10-bob,1.2,1.2)}
 else if(k==='wolf'){const c='#7d7f86';L4(shade(c,.75),-6,3,-7,7);E(c,0,-10-bob,8,4);E('#d0d2d6',0,-8-bob,5,1.8);X.strokeStyle=c;X.lineWidth=3;X.beginPath();X.moveTo(-7,-11-bob);X.quadraticCurveTo(-12,-12-bob,-13,-7-bob);X.stroke();E(c,8,-13-bob,3.6,3);X.fillStyle=c;X.beginPath();X.moveTo(6,-15-bob);X.lineTo(7,-19-bob);X.lineTo(8.5,-15-bob);X.fill();X.beginPath();X.moveTo(10.5,-13-bob);X.lineTo(14,-11.5-bob);X.lineTo(10.5,-11-bob);X.fill();X.fillStyle='#ffd24a';X.fillRect(9,-14-bob,1.2,1.2)}
 else if(k==='bear'){const c='#5a3a24';L4(shade(c,.75),-8,4,-7,7);E(c,0,-12-bob,12,8);E(shade(c,1.1),-2,-16-bob,6,4);E(c,10,-14-bob,5,4.5);E(c,8,-19-bob,1.8,1.8);E(c,12,-19-bob,1.8,1.8);E('#c9a07a',14,-13-bob,2,1.6);X.fillStyle='#111';X.fillRect(11,-16-bob,1.3,1.3);if(u.ast==='attack'&&G.t-(u.bite||0)<.3){X.fillStyle='#fff';X.fillRect(14,-12-bob,2,1)}}
 else if(k==='puma'){const c='#c9a06a';L4(shade(c,.8),-7,4,-6,6);E(c,0,-9-bob,10,3.8);X.strokeStyle=c;X.lineWidth=2;X.beginPath();X.moveTo(-9,-9-bob);X.quadraticCurveTo(-16,-8-bob,-15,-15-bob);X.stroke();E(c,10,-11-bob,3.4,3);X.fillStyle=c;X.beginPath();X.moveTo(8.5,-13-bob);X.lineTo(9,-16-bob);X.lineTo(10.5,-13.5-bob);X.fill();E('#f1e3c8',12.4,-10-bob,1.6,1.2);X.fillStyle='#2b8a3e';X.fillRect(10.5,-12-bob,1.2,1.2)}
 else if(k==='croc'){const c=inW?'#3f5a30':'#4f6b3a',open=u.ast==='attack'&&G.t-(u.bite||0)<.35;const ylow=inW?0:-1;
  X.fillStyle=shade(c,.85);if(!inW){X.fillRect(-7,-2,3,3);X.fillRect(4,-2,3,3)}
  X.fillStyle=c;X.beginPath();X.moveTo(-20,-2+ylow);X.quadraticCurveTo(-8,-7+ylow,4,-5+ylow);X.lineTo(15,-4+ylow-(open?3:0));X.lineTo(16,-2+ylow);X.lineTo(4,-1+ylow);X.quadraticCurveTo(-8,0+ylow,-20,-2+ylow);X.fill();
  if(open){X.fillStyle='#c2495a';X.beginPath();X.moveTo(5,-3+ylow);X.lineTo(15,-7+ylow);X.lineTo(16,-2+ylow);X.fill();X.fillStyle='#fff';for(let i=0;i<4;i++)X.fillRect(7+i*2,-5+ylow-i*.6,1,1.4)}
  X.fillStyle=shade(c,.7);for(let i=0;i<7;i++)X.fillRect(-16+i*3,-6+ylow+Math.abs(i-3)*.3,1.6,1.6);X.fillStyle='#ffd43b';X.fillRect(3,-7+ylow,1.4,1.4)}
 else if(k==='hippo'){const c='#7b6f78';L4(shade(c,.8),-7,3,-6,6);E(c,0,-10-bob,11,7);E(c,10,-10-bob,6,5);E(shade(c,1.12),14,-8-bob,3.4,3);E(c,8,-15-bob,1.5,1.5);X.fillStyle='#111';X.fillRect(10,-13-bob,1.3,1.3);if(u.ast==='attack'&&G.t-(u.bite||0)<.35){X.fillStyle='#c2495a';X.fillRect(12,-7-bob,6,3);X.fillStyle='#fff';X.fillRect(13,-7-bob,1,2);X.fillRect(16,-7-bob,1,2)}}
 X.restore()}
function drawBoat(u,tc,d){const rock=Math.sin(G.t*2+u.id)*1.2;X.save();X.rotate(rock*.03);X.scale(d,1);
 X.fillStyle='rgba(255,255,255,.35)';X.beginPath();X.ellipse(0,1,16,5,0,0,7);X.fill();
 X.fillStyle='#7a4e2a';X.beginPath();X.moveTo(-15,-6);X.lineTo(15,-6);X.lineTo(11,1);X.lineTo(-12,1);X.fill();X.fillStyle='#5a3a1c';X.fillRect(-15,-7,30,2);
 X.fillStyle='#3a2a1a';X.fillRect(-1,-30,2,24);X.fillStyle='#f1ece0';X.beginPath();X.moveTo(1,-29);X.lineTo(12,-10);X.lineTo(1,-10);X.fill();X.fillStyle=tc;X.fillRect(1,-29,8,3);
 X.fillStyle='#c9a07a';X.beginPath();X.arc(-7,-12,2.4,0,7);X.fill();X.fillStyle=tc;X.fillRect(-9,-10,4,4);
 if(u.working){X.strokeStyle='#ddd';X.lineWidth=.8;X.beginPath();X.moveTo(-8,-12);X.lineTo(-18,-3+Math.sin(G.t*3)*2);X.stroke()}
 if(u.carry&&u.carry.n>2){X.fillStyle='#9ad0ff';for(let i=0;i<Math.min(5,u.carry.n/4);i++)X.fillRect(2+i*2.2,-8,1.6,1.2)}X.restore()}
function drawDeco(d){const s=toScreenW(d.x,d.y);let sp;if(d.k==='peak'){sp=peakSpr(d.v);const w=sp.w*d.sc,h=sp.h*d.sc;X.drawImage(sp.c,s.x-w/2,s.y-h+14*d.sc,w,h);return}
 sp=d.k==='cactus'?cactusSpr():d.k==='reed'?reedSpr():rockSpr();const w=sp.w*d.sc,h=sp.h*d.sc;X.drawImage(sp.c,s.x-w/2,s.y-h+3,w,h)}
function drawFish(r,s){const n=Math.max(1,Math.ceil(r.amt/40));X.strokeStyle='rgba(255,255,255,.4)';X.lineWidth=1;const rr=(G.t*.6+r.ph)%1;X.globalAlpha=1-rr;X.beginPath();X.ellipse(s.x,s.y,6+rr*12,3+rr*6,0,0,7);X.stroke();X.globalAlpha=1;
 for(let i=0;i<n+1;i++){const a=G.t*(.8+i*.15)+r.ph+i*2.1,fx=s.x+Math.cos(a)*(5+i*2),fy=s.y+Math.sin(a)*(2.5+i);X.fillStyle='rgba(30,60,90,.55)';X.beginPath();X.ellipse(fx,fy,3.4,1.4,Math.cos(a)>0?.3:-.3,0,7);X.fill()}
 const jp=(G.t*.5+r.ph)%3;if(jp<.5){const t=jp/.5,jx=s.x+(t-.5)*12,jy=s.y-Math.sin(t*Math.PI)*9;X.fillStyle='#cfe1ee';X.beginPath();X.ellipse(jx,jy,3,1.4,(t-.5)*1.6,0,7);X.fill()}}
function drawCarcassOld(r,s){const t=UT[r.an]||UT.deer,c={rabbit:'#b49d80',peacock:'#1864ab',deer:'#a06a3a',gazelle:'#d2a46a',camel:'#c8a06a',boar:'#4a3a2e',wolf:'#7d7f86',bear:'#5a3a24',puma:'#c9a06a',croc:'#4f6b3a',hippo:'#7b6f78'}[r.an]||'#8a5a32';const sc=clamp(t.r/.3,.6,1.8);
 X.globalAlpha=.6+.4*Math.min(1,r.amt/r.max);X.fillStyle=c;X.beginPath();X.ellipse(s.x,s.y-3,9*sc,4*sc,0,0,7);X.fill();X.fillStyle='#8a1f1f';X.beginPath();X.ellipse(s.x+2*sc,s.y-3,4*sc,2*sc,0,0,7);X.fill();X.fillStyle=shade(c,.75);X.fillRect(s.x-7*sc,s.y-2,5*sc,1.5);X.fillRect(s.x+3*sc,s.y-1,5*sc,1.5);X.globalAlpha=1}
function dockBld(x,civ,cx,cy,s,tc){const wood='#8a5a32',dark='#5a3a1c';const P=isoBox(x,cx,cy,s,s,3,'#a87a4a',shade(wood,.75),shade(wood,.9));
 x.strokeStyle=dark;x.lineWidth=1;for(let k=1;k<8;k++){const t=k/8;x.beginPath();x.moveTo(P.up(P.o)[0]+(P.up(P.n)[0]-P.up(P.o)[0])*t,P.up(P.o)[1]+(P.up(P.n)[1]-P.up(P.o)[1])*t);x.lineTo(P.up(P.s)[0]+(P.up(P.e)[0]-P.up(P.s)[0])*t,P.up(P.s)[1]+(P.up(P.e)[1]-P.up(P.s)[1])*t);x.stroke()}
 [P.o,P.s,P.e].forEach(p=>{x.fillStyle=dark;x.fillRect(p[0]-2,p[1]-4,4,10)});
 const H=isoBox(x,cx-10,cy-6,s*.45,s*.45,18,shade(wood,1.1),shade(wood,.8),shade(wood,.95));roofGable(x,isoBox(x,cx-10,cy-24,s*.5,s*.5,0,'#000','#000','#000'),0,12,civ==='egito'?'#3b6fb6':'#7a3a2a',civ==='egito'?'#4a7fc6':'#9a4a32');
 x.strokeStyle=dark;x.lineWidth=2.5;x.beginPath();x.moveTo(cx+18,cy+4);x.lineTo(cx+20,cy-34);x.lineTo(cx+36,cy-28);x.stroke();x.strokeStyle='#ddd';x.lineWidth=.8;x.beginPath();x.moveTo(cx+36,cy-28);x.lineTo(cx+36,cy-12);x.stroke();
 x.strokeStyle='rgba(230,230,230,.7)';x.lineWidth=.6;for(let k=0;k<5;k++){x.beginPath();x.moveTo(cx-24+k*3,cy-2);x.lineTo(cx-22+k*3,cy+8);x.stroke()}flag(x,cx-10,cy-44,tc,16)}

function isoBox(x,cx,cy,w,d,hgt,top,left,right){const hw=w*TW/4,hd=d*TW/4;// w,d em tiles
 const A=[cx,cy-(w+d)*TH/4],B=[cx+w*TW/2*.5+d*0,0];
 // pontos da base: n(orte), l(este), s(ul), o(este)
 const n=[cx+(w-d)*TW/4,cy-(w+d)*TH/4],e=[cx+(w+d)*TW/4,cy+(w-d)*TH/4],s=[cx-(w-d)*TW/4,cy+(w+d)*TH/4],o=[cx-(w+d)*TW/4,cy-(w-d)*TH/4];
 const up=p=>[p[0],p[1]-hgt];
 x.fillStyle=left;x.beginPath();x.moveTo(...o);x.lineTo(...s);x.lineTo(...up(s));x.lineTo(...up(o));x.fill();
 x.fillStyle=right;x.beginPath();x.moveTo(...s);x.lineTo(...e);x.lineTo(...up(e));x.lineTo(...up(s));x.fill();
 x.fillStyle=top;x.beginPath();x.moveTo(...up(n));x.lineTo(...up(e));x.lineTo(...up(s));x.lineTo(...up(o));x.fill();
 if(hgt>=2){const ao=Math.min(hgt*.55,5),g=x.createLinearGradient(0,s[1]-ao,0,s[1]);g.addColorStop(0,'rgba(30,20,8,0)');g.addColorStop(1,'rgba(30,20,8,.42)');x.fillStyle=g;x.beginPath();x.moveTo(o[0],o[1]-ao);x.lineTo(s[0],s[1]-ao);x.lineTo(e[0],e[1]-ao);x.lineTo(...e);x.lineTo(...s);x.lineTo(...o);x.closePath();x.fill()}
 x.strokeStyle='rgba(28,18,6,.55)';x.lineWidth=1.3;x.beginPath();x.moveTo(...o);x.lineTo(...s);x.lineTo(...e);x.stroke();return{n,e,s,o,up}}
function roofPyr(x,P,hgt,peak,left,right){const t=[(P.n[0]+P.s[0])/2,(P.n[1]+P.s[1])/2-hgt-peak];const u=P.up;
 x.fillStyle=left;x.beginPath();x.moveTo(...u(P.o));x.lineTo(...u(P.s));x.lineTo(...t);x.fill();x.fillStyle=right;x.beginPath();x.moveTo(...u(P.s));x.lineTo(...u(P.e));x.lineTo(...t);x.fill()}
function roofGable(x,P,hgt,peak,c1,c2){const u=P.up;const m1=[(P.o[0]+P.n[0])/2,(P.o[1]+P.n[1])/2-hgt-peak],m2=[(P.s[0]+P.e[0])/2,(P.s[1]+P.e[1])/2-hgt-peak];
 x.fillStyle=c1;x.beginPath();x.moveTo(...u(P.o));x.lineTo(...u(P.s));x.lineTo(...m2);x.lineTo(...m1);x.fill();x.fillStyle=c2;x.beginPath();x.moveTo(...u(P.s));x.lineTo(...u(P.e));x.lineTo(...m2);x.fill();
 x.fillStyle=shade(c2.startsWith('#')?c2:'#888888',1.05);x.beginPath();x.moveTo(...u(P.n));x.lineTo(...u(P.e));x.lineTo(...m2);x.lineTo(...m1);x.fill()}
function columns(x,P,hgt,n,col){x.fillStyle=col;for(let k=0;k<=n;k++){const t=k/n,px=P.o[0]+(P.s[0]-P.o[0])*t,py=P.o[1]+(P.s[1]-P.o[1])*t;x.fillRect(px-2,py-hgt,4,hgt)}for(let k=1;k<=n;k++){const t=k/n,px=P.s[0]+(P.e[0]-P.s[0])*t,py=P.s[1]+(P.e[1]-P.s[1])*t;x.fillRect(px-2,py-hgt,4,hgt)}}
function flag(x,px,py,col,h){x.fillStyle='#3a2a1a';x.fillRect(px-1,py-h,2,h);x.fillStyle=col;x.beginPath();x.moveTo(px+1,py-h);x.lineTo(px+15,py-h+5);x.lineTo(px+1,py-h+10);x.fill()}
// ================= Construções gregas em 2.5D =================
// coordenadas isométricas locais: u→direita-baixo, v→esquerda-baixo, z→altura (px). Luz de cima/esquerda.
const GK={mar:['#fdfaf2','#ece6d6','#c9c0ac'],sto:['#e6dcc4','#cfc2a6','#a99c82'],pla:['#f6eedc','#e4d8bc','#c2b496'],wd:['#b08050','#80583a','#523620'],tc:['#e07a4a','#bc5230','#80301a'],bl:'#2a5ab8',bld:'#18387a',go:'#e8b83a',god:'#a87a18'};
function gP(cx,cy){return(u,v,z)=>[cx+(u-v)*TW/2,cy+(u+v)*TH/2-(z||0)]}
function gPoly(x,pts,fill,lw,stroke){x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(lw){x.strokeStyle=stroke||OL;x.lineWidth=lw;x.stroke()}}
// caixa com textura: 'stone' (fiadas e juntas), 'marble' (blocos suaves), 'plaster' (estuque liso), 'wood' (tábuas)
function gBox(x,P,u0,u1,v0,v1,z0,z1,C,tex,o){o=o||{};const T=[P(u0,v0,z1),P(u1,v0,z1),P(u1,v1,z1),P(u0,v1,z1)],L=[P(u0,v1,z0),P(u1,v1,z0),P(u1,v1,z1),P(u0,v1,z1)],R=[P(u1,v1,z0),P(u1,v0,z0),P(u1,v0,z1),P(u1,v1,z1)];
 const gl=x.createLinearGradient(0,L[3][1],0,L[0][1]);gl.addColorStop(0,shade(C[1],1.06));gl.addColorStop(1,shade(C[1],.9));gPoly(x,L,gl);
 const gr=x.createLinearGradient(0,R[3][1],0,R[0][1]);gr.addColorStop(0,shade(C[2],1.04));gr.addColorStop(1,shade(C[2],.86));gPoly(x,R,gr);
 if(!o.noTop)gPoly(x,T,C[0]);
 const H=z1-z0;if(tex&&H>4){x.save();x.lineWidth=.6;
  const course=tex==='stone'?6:tex==='marble'?9:tex==='wood'?0:99;
  if(course<99&&course>0){for(let z=z0+course;z<z1-1;z+=course){x.strokeStyle='rgba(60,44,24,.32)';x.beginPath();x.moveTo(...P(u0,v1,z));x.lineTo(...P(u1,v1,z));x.moveTo(...P(u1,v1,z));x.lineTo(...P(u1,v0,z));x.stroke();
    x.strokeStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(...P(u0,v1,z-.8));x.lineTo(...P(u1,v1,z-.8));x.stroke();
    const k=Math.round((z-z0)/course)%2,step=tex==='stone'?.34:.5;x.strokeStyle='rgba(60,44,24,.28)';x.beginPath();for(let u=u0+step*(k?.5:1);u<u1-.05;u+=step){x.moveTo(...P(u,v1,z));x.lineTo(...P(u,v1,Math.min(z+course,z1)))}for(let v=v0+step*(k?1:.5);v<v1-.05;v+=step){x.moveTo(...P(u1,v,z));x.lineTo(...P(u1,v,Math.min(z+course,z1)))}x.stroke()}}
  if(tex==='wood'){x.strokeStyle='rgba(40,24,10,.45)';x.beginPath();for(let u=u0+.18;u<u1;u+=.18){x.moveTo(...P(u,v1,z0));x.lineTo(...P(u,v1,z1))}for(let v=v0+.18;v<v1;v+=.18){x.moveTo(...P(u1,v,z0));x.lineTo(...P(u1,v,z1))}x.stroke()}
  if(tex==='plaster'){x.fillStyle='rgba(120,100,70,.12)';for(let i=0;i<10;i++){const a=h2(i,u0*10|0,3),b=h2(i,v0*10|0,4);const p=P(u0+(u1-u0)*a,v1,z0+H*b);x.beginPath();x.ellipse(p[0],p[1],2.4,1.2,0,0,7);x.fill()}}
  x.restore()}
 x.strokeStyle=OL;x.lineWidth=1;x.beginPath();x.moveTo(...L[0]);x.lineTo(...L[1]);x.lineTo(...R[1]);x.lineTo(...R[2]);if(!o.noTop){x.lineTo(...T[0]);x.lineTo(...T[3])}x.lineTo(...L[0]);x.moveTo(...L[1]);x.lineTo(...L[2]);x.stroke();
 x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=.8;x.beginPath();x.moveTo(...L[3]);x.lineTo(...L[2]);x.stroke();
 // oclusão no pé da parede
 const g=x.createLinearGradient(0,L[0][1]-4,0,L[0][1]);g.addColorStop(0,'rgba(30,20,8,0)');g.addColorStop(1,'rgba(30,20,8,.3)');x.fillStyle=g;x.beginPath();x.moveTo(...P(u0,v1,z0+4));x.lineTo(...P(u1,v1,z0+4));x.lineTo(...P(u1,v0,z0+4));x.lineTo(...P(u1,v0,z0));x.lineTo(...P(u1,v1,z0));x.lineTo(...P(u0,v1,z0));x.closePath();x.fill()}
// escadaria/estilóbato em degraus
function gSteps(x,P,a,b,n,hh,C){for(let i=0;i<n;i++){const k=i*.09;gBox(x,P,-a+k,a-k,-b+k,b-k,i*hh,(i+1)*hh,C,null)}return n*hh}
// telhado de duas águas com cumeeira ao longo de u (frontão voltado para a face direita-frente)
function gRoof(x,P,u0,u1,v0,v1,ze,rise,C,o){o=o||{};const vm=(v0+v1)/2,ov=.12,ou=.1,zr=ze+rise;
 const far=[P(u0-ou,v0-ov,ze),P(u1+ou,v0-ov,ze),P(u1+ou,vm,zr),P(u0-ou,vm,zr)],near=[P(u0-ou,v1+ov,ze),P(u1+ou,v1+ov,ze),P(u1+ou,vm,zr),P(u0-ou,vm,zr)];
 gPoly(x,far,shade(C[1],.92),1);
 const g=x.createLinearGradient(...near[3],...near[0]);g.addColorStop(0,shade(C[0],1.05));g.addColorStop(1,C[1]);gPoly(x,near,g,1);
 // telhas: canais do beiral à cumeeira e fiadas
 x.save();gPoly(x,near);x.clip();const n=Math.max(4,Math.round((u1-u0)*7));
 for(let i=0;i<=n;i++){const u=u0-ou+(u1-u0+2*ou)*i/n;x.strokeStyle='rgba(90,24,8,.55)';x.lineWidth=.9;x.beginPath();x.moveTo(...P(u,v1+ov,ze));x.lineTo(...P(u,vm,zr));x.stroke();x.strokeStyle='rgba(255,200,170,.35)';x.lineWidth=.6;x.beginPath();x.moveTo(...P(u+.03,v1+ov,ze));x.lineTo(...P(u+.03,vm,zr));x.stroke()}
 for(let j=1;j<5;j++){const t=j/5,v=v1+ov+(vm-v1-ov)*t,z=ze+rise*t;x.strokeStyle='rgba(90,24,8,.4)';x.lineWidth=.7;x.beginPath();x.moveTo(...P(u0-ou,v,z));x.lineTo(...P(u1+ou,v,z));x.stroke()}x.restore();
 // beiral recortado e cumeeira
 x.fillStyle=shade(C[2],1);for(let i=0;i<n;i++){const u=u0-ou+(u1-u0+2*ou)*(i+.5)/n,p=P(u,v1+ov,ze);x.beginPath();x.arc(p[0],p[1]+.6,1.5,0,Math.PI);x.fill()}
 x.strokeStyle=OL;x.lineWidth=2.4;x.beginPath();x.moveTo(...P(u0-ou,vm,zr));x.lineTo(...P(u1+ou,vm,zr));x.stroke();x.strokeStyle=shade(C[0],1.1);x.lineWidth=1.2;x.stroke();
 // frontão
 const ped=[P(u1+ou,v0-ov,ze),P(u1+ou,v1+ov,ze),P(u1+ou,vm,zr)];gPoly(x,ped,o.ped||GK.mar[2],1.1);
 if(o.tymp){const k=.8,tp=[P(u1+ou,v0-ov+.16,ze+1.6),P(u1+ou,v1+ov-.16,ze+1.6),P(u1+ou,vm,ze+rise*k)];gPoly(x,tp,o.tymp,.6);
  if(o.relief){x.fillStyle=GK.go;const c=P(u1+ou,vm,ze+rise*.32);for(let i=-2;i<=2;i++){const p=P(u1+ou,vm+i*.2,ze+2);x.fillRect(p[0]-.8,p[1]-rise*.42*(1-Math.abs(i)*.25),1.6,rise*.42*(1-Math.abs(i)*.25))}x.beginPath();x.arc(c[0],c[1]-2,2.2,0,7);x.fill()}}
 x.strokeStyle=o.gold?GK.go:'rgba(255,255,255,.6)';x.lineWidth=1;x.beginPath();x.moveTo(...ped[0]);x.lineTo(...ped[2]);x.lineTo(...ped[1]);x.stroke();
 if(o.acro){[ped[0],ped[1],ped[2]].forEach(p=>{x.fillStyle=GK.go;x.beginPath();x.moveTo(p[0],p[1]-6);x.lineTo(p[0]+2,p[1]-1);x.lineTo(p[0]-2,p[1]-1);x.closePath();x.fill();x.strokeStyle=OL;x.lineWidth=.6;x.stroke()})}}
// coluna canelada
function gCol(x,P,u,v,z0,z1,w){const b=P(u,v,z0),t=P(u,v,z1);w=w||2.8;
 const g=x.createLinearGradient(b[0]-w,0,b[0]+w,0);g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#efe9da');g.addColorStop(1,'#a89e8a');x.fillStyle=g;x.fillRect(b[0]-w,t[1],w*2,b[1]-t[1]);
 x.strokeStyle='rgba(120,108,88,.45)';x.lineWidth=.45;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(b[0]+i*w*.5,t[1]+2);x.lineTo(b[0]+i*w*.5,b[1]-2);x.stroke()}
 x.strokeStyle=OL;x.lineWidth=.8;x.strokeRect(b[0]-w,t[1],w*2,b[1]-t[1]);
 x.fillStyle='#f4efe2';x.fillRect(b[0]-w-1.2,t[1]-2,w*2+2.4,2.4);x.strokeRect(b[0]-w-1.2,t[1]-2,w*2+2.4,2.4);x.fillRect(b[0]-w-.8,b[1]-1.8,w*2+1.6,1.8)}
// colunatas nas duas faces frontais (de trás para a frente)
function gColonnade(x,P,a,b,z0,z1,nu,nv,w){const cols=[];for(let i=0;i<nu;i++)cols.push([-a+2*a*i/(nu-1),b]);for(let j=0;j<nv-1;j++)cols.push([a,-b+2*b*j/(nv-1)]);cols.sort((p,q)=>(p[0]+p[1])-(q[0]+q[1])).forEach(([u,v])=>gCol(x,P,u,v,z0,z1,w))}
// entablamento com friso azul/dourado (tríglifos)
function gEntab(x,P,a,b,z0,h,o){gBox(x,P,-a,a,-b,b,z0,z0+h,GK.mar,null);const zf=z0+h*.55;x.lineWidth=1.6;x.strokeStyle=o&&o.gold?GK.go:GK.bl;x.beginPath();x.moveTo(...P(-a,b,zf));x.lineTo(...P(a,b,zf));x.lineTo(...P(a,-b,zf));x.stroke();
 x.fillStyle=GK.bld;const n=Math.round(a*8);for(let i=0;i<n;i++){const p=P(-a+2*a*(i+.5)/n,b,z0+h*.2);x.fillRect(p[0]-.7,p[1]-h*.5,1.4,h*.42)}const m=Math.round(b*8);for(let j=0;j<m;j++){const p=P(a,-b+2*b*(j+.5)/m,z0+h*.2);x.fillRect(p[0]-.7,p[1]-h*.5,1.4,h*.42)}}
function gFlag(x,px,py,tc,h){x.fillStyle='#3a2a1a';x.fillRect(px-1,py-h,2,h);x.fillStyle=GK.go;x.beginPath();x.arc(px,py-h-1,1.6,0,7);x.fill();pth(x,[[px+1,py-h+1],[px+9,py-h+.5,px+17,py-h+4],[px+11,py-h+7,px+17,py-h+11],[px+1,py-h+11]]);fst(x,lg(x,px,0,px+17,0,[shade(tc,1.2),tc,shade(tc,.75)]),.7)}
function gBrazier(x,px,py){x.fillStyle='#5a3a1a';x.fillRect(px-.8,py-9,1.6,9);ell(x,px,py-10,3.6,1.6);fst(x,lg(x,px-4,0,px+4,0,['#f0c860','#a87a18']),.6);
 pth(x,[[px-3,py-10.4],[px-2,py-16,px,py-20],[px+1,py-15,px+3,py-10.4]]);fst(x,lg(x,0,py-20,0,py-10,['#ffe080','#ff8a2a','#d04a10']),0);pth(x,[[px-1.2,py-10.6],[px,py-15],[px+1.2,py-10.6]]);fst(x,'#fff4b0',0)}
function gCypress(x,px,py,h){ell(x,px+3,py,4,1.6);x.fillStyle='rgba(0,0,0,.25)';x.fill();pth(x,[[px,py-h],[px+4,py-h*.5,px+3.4,py-2],[px-3.4,py-2],[px-4,py-h*.5,px,py-h]]);fst(x,lg(x,px-4,0,px+4,0,['#5aa05a','#2e6a36','#1a4020']),.9);x.fillStyle='#4a2a14';x.fillRect(px-.8,py-2,1.6,3)}
function gAmph(x,px,py,c){pth(x,[[px-1.2,py-9],[px+1.2,py-9],[px+3,py-5],[px+1.6,py],[px-1.6,py],[px-3,py-5]]);fst(x,lg(x,px-3,0,px+3,0,[shade(c,1.2),c,shade(c,.7)]),.7);x.strokeStyle='#1a1008';x.lineWidth=.5;x.beginPath();x.moveTo(px-2.6,py-5);x.lineTo(px+2.6,py-5);x.stroke()}
function gCrate(x,P,u,v,s){gBox(x,P,u-s,u+s,v-s,v+s,0,s*28,GK.wd,'wood');const t=P(u,v,s*28);x.strokeStyle='rgba(40,24,10,.5)';x.lineWidth=.6;x.beginPath();x.moveTo(...P(u-s,v+s,0));x.lineTo(...P(u+s,v+s,s*28));x.stroke()}
function gShield(x,px,py,r,tc){ell(x,px,py,r,r*1.15);fst(x,rg(x,px-r*.3,py-r*.4,r*1.3,['#ffe6a0','#d8a040','#8a5a18']),1);x.strokeStyle=tc;x.lineWidth=1;x.beginPath();x.ellipse(px,py,r*.62,r*.72,0,0,7);x.stroke();x.strokeStyle='#5a3a10';x.lineWidth=.9;x.beginPath();x.moveTo(px-r*.4,py+r*.45);x.lineTo(px,py-r*.5);x.lineTo(px+r*.4,py+r*.45);x.stroke()}
function gMerlons(x,P,u0,u1,v0,v1,z,h,C){const k=.22;for(let u=u0;u<u1-.01;u+=k*2)gBox(x,P,u,Math.min(u+k,u1),v1-.12,v1,z,z+h,C,null);for(let v=v0;v<v1-.01;v+=k*2)gBox(x,P,u1-.12,u1,v,Math.min(v+k,v1),z,z+h,C,null)}

// ---------- os 11 edifícios ----------
function greekBld(x,type,cx,cy,s,tc){const P=gP(cx,cy),M=GK.mar,S=GK.sto;
 if(type==='tc'){const zt=gSteps(x,P,1.46,1.42,3,3.4,M);
  gBox(x,P,-1.05,.82,-.95,.72,zt,zt+30,GK.pla,'plaster');const d=P(-.1,.72,zt);gPoly(x,[P(-.32,.72,zt),P(.08,.72,zt),P(.08,.72,zt+18),P(-.32,.72,zt+18)],'#5a3a1a',1);x.fillStyle=GK.go;x.fillRect(d[0]-1,d[1]-14,2,3);
  gColonnade(x,P,1.18,1.12,zt,zt+33,6,5,2.9);gEntab(x,P,1.3,1.24,zt+33,7,{});
  gRoof(x,P,-1.3,1.3,-1.24,1.24,zt+40,22,GK.tc,{tymp:GK.bl,relief:1,acro:1,gold:1});
  const st=P(1.4,0,zt+40+24);ell(x,st[0],st[1]-4,2.4,4.6);fst(x,lg(x,st[0]-2,0,st[0]+2,0,['#fff0a0',GK.go,GK.god]),.7);
  gFlag(x,...P(-1.3,-1.24,zt+40),tc,30);gFlag(x,...P(1.3,-1.24,zt+40),tc,26);gBrazier(x,...P(1.5,1.1,0));gBrazier(x,...P(-.9,1.5,0));return}
 if(type==='temple'){const zt=gSteps(x,P,1.44,1.3,4,3.2,M);
  gBox(x,P,-.85,.7,-.7,.55,zt,zt+40,M,'marble');gColonnade(x,P,1.12,1.0,zt,zt+44,5,5,3);gEntab(x,P,1.25,1.12,zt+44,8,{gold:1});
  gRoof(x,P,-1.25,1.25,-1.12,1.12,zt+52,26,['#f4f0e6','#ddd6c6','#a89e8a'],{tymp:GK.bl,relief:1,acro:1,gold:1,ped:'#ece6d6'});
  gBrazier(x,...P(1.55,.9,0));gBrazier(x,...P(1.55,-.9,0));gBrazier(x,...P(-.6,1.5,0));gFlag(x,...P(-1.25,-1.12,zt+52),tc,24);return}
 if(type==='wonder'){const zt=gSteps(x,P,2.42,2.3,5,3.6,M);
  gBox(x,P,-1.4,1.3,-1.25,1.15,zt,zt+44,M,'marble');gColonnade(x,P,1.62,1.48,zt,zt+48,8,7,2.9);gColonnade(x,P,2.08,1.95,zt,zt+52,11,9,3.2);
  gEntab(x,P,2.22,2.1,zt+52,10,{gold:1});gRoof(x,P,-2.22,2.22,-2.1,2.1,zt+62,30,GK.tc,{tymp:GK.bl,relief:1,acro:1,gold:1});
  // escadaria monumental na frente e estátua dourada
  for(let i=0;i<6;i++)gBox(x,P,-.5,.5,2.3,2.3+(6-i)*.12,i*3,(i+1)*3,M,null);
  const sp=P(2.6,0,0);ell(x,sp[0],sp[1]-24,3,8);fst(x,lg(x,sp[0]-3,0,sp[0]+3,0,['#fff3b0',GK.go,GK.god]),.8);gBox(x,P,2.45,2.75,-.15,.15,0,10,M,null);
  gBrazier(x,...P(2.7,1.6,0));gBrazier(x,...P(2.7,-1.6,0));gBrazier(x,...P(-1.2,2.7,0));gBrazier(x,...P(1.2,2.7,0));
  gFlag(x,...P(-2.22,-2.1,zt+62),tc,34);gFlag(x,...P(2.22,-2.1,zt+62),tc,34);return}
 if(type==='house'){gBox(x,P,-.78,.72,-.72,.66,0,4,S,'stone');gBox(x,P,-.72,.66,-.66,.6,4,27,GK.pla,'plaster');
  x.strokeStyle='#5a3a1a';x.lineWidth=1.4;x.beginPath();x.moveTo(...P(-.72,.6,24));x.lineTo(...P(.66,.6,24));x.lineTo(...P(.66,-.66,24));x.stroke();
  gPoly(x,[P(-.25,.6,4),P(.08,.6,4),P(.08,.6,19),P(-.25,.6,19)],'#6a4222',.9);gPoly(x,[P(.28,.6,12),P(.5,.6,12),P(.5,.6,19),P(.28,.6,19)],'#2a1e14',.8);gPoly(x,[P(.66,-.1,12),P(.66,-.35,12),P(.66,-.35,19),P(.66,-.1,19)],'#2a1e14',.8);
  x.strokeStyle='#8a5a2a';x.lineWidth=.8;x.beginPath();x.moveTo(...P(.39,.6,12));x.lineTo(...P(.39,.6,19));x.stroke();
  gRoof(x,P,-.8,.74,-.74,.68,27,15,GK.tc,{tymp:GK.pla[1]});
  gCypress(x,...P(-.95,-.9,0),26);gCypress(x,...P(.9,-.95,0),22);gAmph(x,...P(-.55,.9,0),'#c0703a');return}
 if(type==='store'){gBox(x,P,-.8,.4,-.8,.62,0,26,S,'stone');gRoof(x,P,-.84,.44,-.84,.66,26,14,GK.tc,{tymp:S[1]});
  // pórtico coberto à direita
  gCol(x,P,.88,.5,0,20,2);gCol(x,P,.88,-.5,0,20,2);gPoly(x,[P(.4,-.7,24),P(.98,-.7,18),P(.98,.62,18),P(.4,.62,24)],GK.tc[1],1);
  x.strokeStyle='rgba(90,24,8,.5)';x.lineWidth=.7;for(let i=1;i<6;i++){const v=-.7+1.32*i/6;x.beginPath();x.moveTo(...P(.4,v,24));x.lineTo(...P(.98,v,18));x.stroke()}
  gPoly(x,[P(-.35,.62,0),P(-.02,.62,0),P(-.02,.62,17),P(-.35,.62,17)],'#5a3a1a',.9);
  gCrate(x,P,.62,.28,.14);gCrate(x,P,.68,-.05,.12);gCrate(x,P,.6,.28,.1);
  [[-.65,.9],[-.48,.95],[-.3,1.0]].forEach(([u,v],i)=>gAmph(x,...P(u,v,0),i%2?'#b0603a':'#c87a48'));
  [[.15,.95],[.3,.9]].forEach(([u,v])=>{const p=P(u,v,0);ell(x,p[0],p[1]-3.6,3.6,4);fst(x,lg(x,p[0]-4,0,p[0]+4,0,['#e8d8a8','#c8b078','#8a7444']),.8);x.strokeStyle='#6a5428';x.lineWidth=.6;x.beginPath();x.moveTo(p[0]-1.6,p[1]-7);x.lineTo(p[0]+1.6,p[1]-7);x.stroke()});
  gFlag(x,...P(-.84,-.84,40),tc,16);return}
 if(type==='farm'){const a=1.42;gBox(x,P,-a,a,-a,a,0,2.2,['#8a6236','#6a4824','#5a3c1c'],null);
  x.save();gPoly(x,[P(-a,-a,2.2),P(a,-a,2.2),P(a,a,2.2),P(-a,a,2.2)]);x.clip();
  for(let i=0;i<14;i++){const v=-a+2*a*(i+.5)/14;x.strokeStyle=i%2?'rgba(60,38,16,.6)':'rgba(170,128,80,.5)';x.lineWidth=2;x.beginPath();x.moveTo(...P(-a,v,2.2));x.lineTo(...P(a,v,2.2));x.stroke()}
  x.strokeStyle='#4a8ad0';x.lineWidth=2;x.beginPath();x.moveTo(...P(-a,.05,2.4));x.lineTo(...P(a,.05,2.4));x.stroke();x.strokeStyle='rgba(220,240,255,.7)';x.lineWidth=.6;x.stroke();
  // trigo dourado em fileiras na metade de trás
  for(let r=0;r<7;r++){const v=-a+.12+r*.19;for(let k=0;k<16;k++){const u=-a+.1+k*.178+(r%2)*.08,p=P(u,v,2.2),hh=7+h2(r,k,3)*3;x.strokeStyle='#a8863a';x.lineWidth=.8;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]-.6,p[1]-hh);x.moveTo(p[0],p[1]);x.lineTo(p[0]+1.6,p[1]-hh*.85);x.stroke();ell(x,p[0]-.6,p[1]-hh-1.6,1,2.4);fst(x,'#f0c84a',0);ell(x,p[0]+1.6,p[1]-hh*.85-1.4,.9,2.1);fst(x,'#e0b030',0)}}
  // brotos na metade da frente
  for(let r=0;r<6;r++){const v=.25+r*.2;for(let k=0;k<14;k++){const p=P(-a+.15+k*.2,v,2.2);x.strokeStyle='#6aa040';x.lineWidth=.8;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]-1,p[1]-3);x.moveTo(p[0],p[1]);x.lineTo(p[0]+1,p[1]-3);x.stroke()}}x.restore();
  // borda de pedras
  for(let i=0;i<=16;i++){const t=-a+2*a*i/16;[[t,a],[a,t],[t,-a],[-a,t]].forEach(([u,v],j)=>{const p=P(u,v,1);ell(x,p[0],p[1]-1,2,1.2);fst(x,j<2?'#b8b0a0':'#9a9284',.5)})}
  const hp=P(.9,1.25,2);x.strokeStyle='#6a4a22';x.lineWidth=1.2;x.beginPath();x.moveTo(hp[0],hp[1]);x.lineTo(hp[0]+10,hp[1]-12);x.stroke();gPoly(x,[[hp[0]-2,hp[1]-1],[hp[0]+3,hp[1]-2],[hp[0]+2,hp[1]+2]],'#9aa0aa',.6);
  const bk=P(1.2,.7,2);ell(x,bk[0],bk[1]-3,3.4,2.6);fst(x,lg(x,bk[0]-4,0,bk[0]+4,0,['#c89a50','#e8c070','#8a6022']),.7);
  gFlag(x,...P(-a,-a,2),tc,22);return}
 if(type==='barracks'){gBox(x,P,-1.4,1.4,-1.4,1.4,0,3,S,null);
  gBox(x,P,-1.3,.2,-1.3,.1,3,34,S,'stone');gRoof(x,P,-1.34,.24,-1.34,.14,34,18,GK.tc,{tymp:GK.bl});
  // pátio murado com portão
  gBox(x,P,-1.3,1.3,1.1,1.3,3,15,S,'stone');gBox(x,P,1.1,1.3,-1.3,1.1,3,15,S,'stone');
  gPoly(x,[P(-.25,1.3,3),P(.25,1.3,3),P(.25,1.3,14),P(-.25,1.3,14)],'#6a4222',1);x.strokeStyle='#2a1a0a';x.lineWidth=.6;x.beginPath();x.moveTo(...P(0,1.3,3));x.lineTo(...P(0,1.3,14));x.stroke();
  gMerlons(x,P,-1.3,1.3,-1.3,1.3,15,3,S);
  // escudos e lanças apoiados
  for(let i=0;i<4;i++){const p=P(-1.05+i*.32,1.42,0);x.strokeStyle='#7a5430';x.lineWidth=1;x.beginPath();x.moveTo(p[0]+4,p[1]);x.lineTo(p[0]+7,p[1]-26);x.stroke();pth(x,[[p[0]+6.4,p[1]-26],[p[0]+8,p[1]-31],[p[0]+8.4,p[1]-25]]);fst(x,'#d8a040',.4);gShield(x,p[0],p[1]-8,4.6,tc)}
  for(let i=0;i<3;i++){const p=P(1.42,-.9+i*.45,0);gShield(x,p[0],p[1]-8,4.4,tc)}
  gFlag(x,...P(-1.3,-1.3,52),tc,22);gFlag(x,...P(1.3,1.3,18),tc,18);return}
 if(type==='armory'){gBox(x,P,-.8,.5,-.8,.5,0,28,S,'stone');gRoof(x,P,-.84,.54,-.84,.54,28,14,GK.tc,{tymp:S[1]});
  // chaminé com fumaça
  gBox(x,P,-.8,-.5,-.15,.15,0,58,['#b8ac94','#9a8e78','#7a6e5a'],'stone');x.fillStyle='rgba(150,150,150,.35)';[[0,64,5],[3,72,6],[7,80,7]].forEach(([dx,dz,r])=>{const p=P(-.65,0,dz);x.beginPath();x.arc(p[0]+dx,p[1],r,0,7);x.fill()});
  // forja acesa
  const fp=[P(-.4,.5,2),P(.05,.5,2),P(.05,.5,13),P(-.4,.5,13)];gPoly(x,fp,'#3a1a0a',1);const fc=P(-.17,.5,6);const g=x.createRadialGradient(fc[0],fc[1],0,fc[0],fc[1],7);g.addColorStop(0,'#fff0a0');g.addColorStop(.4,'#ff8a2a');g.addColorStop(1,'rgba(200,60,10,0)');x.fillStyle=g;x.beginPath();x.arc(fc[0],fc[1],6,0,7);x.fill();
  // telheiro lateral com bigorna e armas
  gPoly(x,[P(.5,-.8,22),P(1,-.8,16),P(1,.5,16),P(.5,.5,22)],GK.tc[1],1);gCol(x,P,.95,.4,0,16,1.6);gCol(x,P,.95,-.7,0,16,1.6);
  const av=P(.8,.0,0);pth(x,[[av[0]-5,av[1]-6],[av[0]+6,av[1]-6],[av[0]+8,av[1]-8],[av[0]+3,av[1]-4],[av[0]+2,av[1]],[av[0]-2,av[1]],[av[0]-2,av[1]-4]]);fst(x,lg(x,av[0]-5,0,av[0]+8,0,['#8a929e','#4a505a','#22262c']),.8);
  gShield(x,...P(.75,.75,10),4.6,tc);gShield(x,...P(.95,.65,9),4,tc);
  const hm=P(.55,.95,0);ell(x,hm[0],hm[1]-5,3,3.4);fst(x,lg(x,hm[0]-3,0,hm[0]+3,0,['#ffe6a0','#d8a040','#6a4214']),.7);pth(x,[[hm[0]-2.6,hm[1]-9],[hm[0],hm[1]-14],[hm[0]+2.6,hm[1]-9]]);fst(x,'#c0392b',.4);
  for(let i=0;i<3;i++){const p=P(1.05,-.55+i*.2,0);x.strokeStyle='#7a5430';x.lineWidth=1;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]+2,p[1]-24);x.stroke();pth(x,[[p[0]+1.4,p[1]-24],[p[0]+3,p[1]-29],[p[0]+3.4,p[1]-23]]);fst(x,'#c8ccd4',.4)}
  gFlag(x,...P(-.84,-.84,42),tc,16);return}
 if(type==='tower'){gBox(x,P,-.62,.62,-.62,.62,0,6,S,'stone');gBox(x,P,-.48,.48,-.48,.48,6,82,S,'stone');
  [[.48,0,30],[.48,0,58],[0,.48,44]].forEach(([u,v,z])=>{const pts=u?[P(u,-.05,z),P(u,.05,z),P(u,.05,z+9),P(u,-.05,z+9)]:[P(-.05,v,z),P(.05,v,z),P(.05,v,z+9),P(-.05,v,z+9)];gPoly(x,pts,'#1a120a',.6)});
  gPoly(x,[P(-.12,.48,6),P(.14,.48,6),P(.14,.48,20),P(-.12,.48,20)],'#5a3a1a',.9);
  gBox(x,P,-.58,.58,-.58,.58,82,87,['#efe6d0','#d8ccb0','#b2a68c'],null);x.strokeStyle=GK.bl;x.lineWidth=1.2;x.beginPath();x.moveTo(...P(-.58,.58,84));x.lineTo(...P(.58,.58,84));x.lineTo(...P(.58,-.58,84));x.stroke();
  gMerlons(x,P,-.58,.58,-.58,.58,87,6,S);
  [[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]].forEach(([u,v])=>{const b=P(u,v,87),t=P(u,v,104);x.strokeStyle='#5a3a1a';x.lineWidth=1.6;x.beginPath();x.moveTo(...b);x.lineTo(...t);x.stroke()});
  const top=P(0,0,120),e=[P(-.5,-.5,104),P(.5,-.5,104),P(.5,.5,104),P(-.5,.5,104)];gPoly(x,[e[0],e[1],top],shade(GK.tc[1],.85),1);gPoly(x,[e[3],e[2],top],GK.tc[0],1);gPoly(x,[e[2],e[1],top],GK.tc[2],1);
  x.strokeStyle='rgba(90,24,8,.5)';x.lineWidth=.6;for(let i=1;i<4;i++){const t=i/4;x.beginPath();x.moveTo(e[3][0]+(top[0]-e[3][0])*t,e[3][1]+(top[1]-e[3][1])*t);x.lineTo(e[2][0]+(top[0]-e[2][0])*t,e[2][1]+(top[1]-e[2][1])*t);x.stroke()}
  gFlag(x,top[0],top[1],tc,16);return}
 if(type==='fortress'){const a=1.82,t=.34,zh=36;gBox(x,P,-a-.1,a+.1,-a-.1,a+.1,0,3,S,null);
  const tower=(u,v)=>{gBox(x,P,u-.42,u+.42,v-.42,v+.42,3,56,S,'stone');gMerlons(x,P,u-.42,u+.42,v-.42,v+.42,56,5,S);gPoly(x,[P(u+.42,v-.06,36),P(u+.42,v+.06,36),P(u+.42,v+.06,44),P(u+.42,v-.06,44)],'#1a120a',.5)};
  tower(-a,-a);gBox(x,P,-a,a,-a,-a+t,3,zh,S,'stone',{noTop:0});gBox(x,P,-a,-a+t,-a,a,3,zh,S,'stone');gMerlons(x,P,-a,a,-a,-a+t,zh,4,S);gMerlons(x,P,-a,-a+t,-a,a,zh,4,S);
  tower(a,-a);tower(-a,a);
  // pátio e torreão central
  gPoly(x,[P(-a+t,-a+t,3),P(a-t,-a+t,3),P(a-t,a-t,3),P(-a+t,a-t,3)],'#b8a888',0);
  gBox(x,P,-.72,.72,-.72,.72,3,70,S,'stone');gMerlons(x,P,-.72,.72,-.72,.72,70,5,S);
  const kt=P(0,0,100),ke=[P(-.6,-.6,75),P(.6,-.6,75),P(.6,.6,75),P(-.6,.6,75)];gPoly(x,[ke[0],ke[1],kt],shade(GK.tc[1],.85),1);gPoly(x,[ke[3],ke[2],kt],GK.tc[0],1);gPoly(x,[ke[2],ke[1],kt],GK.tc[2],1);gFlag(x,kt[0],kt[1],tc,18);
  [[.72,0,40],[0,.72,48]].forEach(([u,v,z])=>{const p=u?[P(u,-.1,z),P(u,.1,z),P(u,.1,z+12),P(u,-.1,z+12)]:[P(-.1,v,z),P(.1,v,z),P(.1,v,z+12),P(-.1,v,z+12)];gPoly(x,p,'#1a120a',.6)});
  // muralhas da frente com portão e estandartes
  gBox(x,P,-a,a,a-t,a,3,zh,S,'stone');gBox(x,P,a-t,a,-a,a,3,zh,S,'stone');gMerlons(x,P,-a,a,a-t,a,zh,4,S);gMerlons(x,P,a-t,a,-a,a,zh,4,S);
  const gw=[P(-.32,a,3),P(.32,a,3),P(.32,a,22),P(0,a,27),P(-.32,a,22)];gPoly(x,gw,'#5a3a1a',1.2);x.strokeStyle='#2a1a0a';x.lineWidth=.7;for(let i=1;i<4;i++){x.beginPath();x.moveTo(...P(-.32+.16*i,a,3));x.lineTo(...P(-.32+.16*i,a,24));x.stroke()}x.fillStyle='#9aa0aa';[[-.2,10],[.2,10],[-.2,18],[.2,18]].forEach(([u,z])=>{const p=P(u,a,z);x.fillRect(p[0]-.8,p[1]-.8,1.6,1.6)});
  [[-1.1,a],[1.1,a],[a,-1.1],[a,.5]].forEach(([u,v])=>{const p=P(u,v,32);pth(x,[[p[0]-3,p[1]],[p[0]+3,p[1]],[p[0]+3,p[1]+14],[p[0],p[1]+11],[p[0]-3,p[1]+14]]);fst(x,lg(x,p[0]-3,0,p[0]+3,0,[shade(tc,1.2),tc,shade(tc,.7)]),.6);x.fillStyle=GK.go;x.fillRect(p[0]-1,p[1]+3,2,2)});
  tower(a,a);gFlag(x,...P(-a,-a,61),tc,16);gFlag(x,...P(a,a,61),tc,16);return}
 if(type==='dock'){const a=1;
  // recorte de água e estacas
  gPoly(x,[P(-a-.2,-a-.2,0),P(a+.3,-a-.2,0),P(a+.3,a+.3,0),P(-a-.2,a+.3,0)],'rgba(20,52,110,.5)');x.strokeStyle='rgba(230,245,255,.7)';x.lineWidth=.8;for(let i=0;i<5;i++){const p=P(-.6+i*.4,1.15,0);x.beginPath();x.moveTo(p[0]-5,p[1]);x.quadraticCurveTo(p[0],p[1]-1.6,p[0]+5,p[1]);x.stroke()}
  [[-a,a],[0,a],[a,a],[a,0],[a,-a]].forEach(([u,v])=>{const b=P(u,v,-3),t=P(u,v,9);x.fillStyle='#4a3018';x.fillRect(b[0]-1.6,t[1],3.2,b[1]-t[1]);x.strokeStyle=OL;x.lineWidth=.6;x.strokeRect(b[0]-1.6,t[1],3.2,b[1]-t[1])});
  gBox(x,P,-a,a,-a,a,5,8,['#c49a68','#8a6440','#6a4a2c'],null);x.strokeStyle='rgba(60,36,14,.55)';x.lineWidth=.6;for(let i=1;i<10;i++){const v=-a+2*a*i/10;x.beginPath();x.moveTo(...P(-a,v,8));x.lineTo(...P(a,v,8));x.stroke()}
  // telheiro de terracota
  gCol(x,P,-.15,-.85,8,28,1.6);gCol(x,P,-.15,-.05,8,28,1.6);gBox(x,P,-.95,-.25,-.95,-.05,8,26,GK.wd,'wood');gRoof(x,P,-1,-.1,-1,.02,28,12,GK.tc,{tymp:GK.wd[1]});
  // caixotes, cordas e postes de amarração
  gCrate(x,P,.45,-.6,.12);gCrate(x,P,.6,-.35,.1);const rp=P(.5,.45,8);for(let i=0;i<3;i++){x.strokeStyle='#c8a868';x.lineWidth=1.2;x.beginPath();x.ellipse(rp[0],rp[1]-1-i*1.2,4-i*.6,2-i*.3,0,0,7);x.stroke()}
  [[.95,.95],[.95,.2]].forEach(([u,v])=>{const b=P(u,v,8);x.fillStyle='#5a3a1a';x.fillRect(b[0]-1.4,b[1]-7,2.8,7);x.strokeStyle='#c8a868';x.lineWidth=.8;x.beginPath();x.moveTo(b[0],b[1]-4);x.quadraticCurveTo(b[0]+8,b[1]+2,b[0]+14,b[1]+4);x.stroke()});
  gAmph(x,...P(-.1,.6,8),'#c0703a');gFlag(x,...P(-1,-1,40),tc,14);return}}

// ================= Construções egípcias em 2.5D =================
const EK={lim:['#f6e8c6','#e0ca9c','#bca274'],san:['#efd6a4','#d8b680','#ae8e5a'],ado:['#e4c696','#caa674','#9e7e52'],wd:['#a8784a','#7a5430','#4a3018'],lap:'#1f4fa8',lapd:'#0e2a6a',tq:'#2fb0a0',go:'#e8b83a',god:'#a87a18',red:'#b83a2a',reed:['#e8cc80','#c8a650','#8a6a24']};
// pilone/talude: caixa com paredes inclinadas (topo recuado t), cornija em caveto e relevos opcionais
function ePylon(x,P,u0,u1,v0,v1,z0,z1,t,C,o){o=o||{};const L=[P(u0,v1,z0),P(u1,v1,z0),P(u1-t,v1-t,z1),P(u0+t,v1-t,z1)],R=[P(u1,v1,z0),P(u1,v0,z0),P(u1-t,v0+t,z1),P(u1-t,v1-t,z1)],T=[P(u0+t,v0+t,z1),P(u1-t,v0+t,z1),P(u1-t,v1-t,z1),P(u0+t,v1-t,z1)];
 const gl=x.createLinearGradient(0,L[3][1],0,L[0][1]);gl.addColorStop(0,shade(C[1],1.06));gl.addColorStop(1,shade(C[1],.88));gPoly(x,L,gl);
 const gr=x.createLinearGradient(0,R[3][1],0,R[0][1]);gr.addColorStop(0,shade(C[2],1.04));gr.addColorStop(1,shade(C[2],.84));gPoly(x,R,gr);gPoly(x,T,shade(C[0],.95));
 const H=z1-z0,lerp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];x.lineWidth=.6;
 for(let z=6;z<H-2;z+=6){const k=z/H;x.strokeStyle='rgba(80,56,24,.3)';x.beginPath();x.moveTo(...lerp(L[0],L[3],k));x.lineTo(...lerp(L[1],L[2],k));x.lineTo(...lerp(R[1],R[2],k));x.stroke();
  x.strokeStyle='rgba(255,255,255,.3)';x.beginPath();x.moveTo(...lerp(L[0],L[3],k-.012));x.lineTo(...lerp(L[1],L[2],k-.012));x.stroke()}
 if(o.relief){const face=o.relief==='R'?R:L;x.strokeStyle='rgba(90,60,30,.55)';x.lineWidth=.7;for(let r=0;r<3;r++)for(let i=0;i<5;i++){const a=lerp(lerp(face[0],face[3],.25+r*.2),lerp(face[1],face[2],.25+r*.2),.15+i*.17);const k=(i+r)%3;x.beginPath();if(k===0){x.ellipse(a[0],a[1]-2,1.6,1,0,0,7)}else if(k===1){x.moveTo(a[0],a[1]);x.lineTo(a[0],a[1]-4);x.moveTo(a[0]-1.4,a[1]-3);x.lineTo(a[0]+1.4,a[1]-3)}else{x.moveTo(a[0]-1.6,a[1]-1);x.quadraticCurveTo(a[0],a[1]-4,a[0]+1.6,a[1]-1)}x.stroke()}
  if(o.paint){const a=lerp(lerp(face[0],face[3],.5),lerp(face[1],face[2],.5),.5);x.fillStyle='rgba(31,79,168,.55)';x.fillRect(a[0]-5,a[1]-10,3,8);x.fillStyle='rgba(184,58,42,.55)';x.fillRect(a[0]+2,a[1]-10,3,8)}}
 x.strokeStyle=OL;x.lineWidth=1;x.beginPath();x.moveTo(...L[0]);x.lineTo(...L[1]);x.lineTo(...R[1]);x.lineTo(...R[2]);x.lineTo(...T[0]);x.lineTo(...T[3]);x.lineTo(...L[0]);x.moveTo(...L[1]);x.lineTo(...L[2]);x.stroke();
 const g=x.createLinearGradient(0,L[0][1]-4,0,L[0][1]);g.addColorStop(0,'rgba(30,20,8,0)');g.addColorStop(1,'rgba(30,20,8,.3)');x.fillStyle=g;x.beginPath();x.moveTo(...lerp(L[0],L[3],.08));x.lineTo(...lerp(L[1],L[2],.08));x.lineTo(...lerp(R[1],R[2],.08));x.lineTo(...R[1]);x.lineTo(...L[1]);x.lineTo(...L[0]);x.closePath();x.fill();
 if(o.cornice!==false)eCornice(x,P,u0+t,u1-t,v0+t,v1-t,z1,o.ch||5);return{L,R,T}}
// cornija em caveto: faixa que se abre para fora com listras azul/ouro e moldura toro
function eCornice(x,P,u0,u1,v0,v1,z,h){const e=.07;gBox(x,P,u0-e,u1+e,v0-e,v1+e,z,z+h,EK.lim,null);
 x.strokeStyle=EK.lapd;x.lineWidth=1.4;x.beginPath();x.moveTo(...P(u0-e,v1+e,z+1));x.lineTo(...P(u1+e,v1+e,z+1));x.lineTo(...P(u1+e,v0-e,z+1));x.stroke();x.strokeStyle=EK.go;x.lineWidth=.8;x.stroke();
 const n=Math.max(3,Math.round((u1-u0)*9)),m=Math.max(3,Math.round((v1-v0)*9));for(let i=0;i<n;i++){const p=P(u0+(u1-u0)*(i+.5)/n,v1+e,z+2);x.fillStyle=i%2?EK.lap:EK.tq;x.fillRect(p[0]-.8,p[1]-h+2.4,1.6,h-2.6)}
 for(let j=0;j<m;j++){const p=P(u1+e,v0+(v1-v0)*(j+.5)/m,z+2);x.fillStyle=j%2?EK.lap:EK.tq;x.fillRect(p[0]-.8,p[1]-h+2.4,1.6,h-2.6)}}
// coluna papiriforme com capitel em sino
function eCol(x,P,u,v,z0,z1,w){const b=P(u,v,z0),t=P(u,v,z1);w=w||2.8;const g=x.createLinearGradient(b[0]-w,0,b[0]+w,0);g.addColorStop(0,'#fff4d8');g.addColorStop(.45,'#ecd6a4');g.addColorStop(1,'#a88a58');
 x.fillStyle=g;x.fillRect(b[0]-w,t[1]+5,w*2,b[1]-t[1]-5);x.strokeStyle=OL;x.lineWidth=.8;x.strokeRect(b[0]-w,t[1]+5,w*2,b[1]-t[1]-5);
 [[EK.tq,8],[EK.lap,10],[EK.red,12]].forEach(([c,dy])=>{x.fillStyle=c;x.fillRect(b[0]-w,t[1]+dy-2,w*2,1.2)});
 pth(x,[[b[0]-w,t[1]+6],[b[0]-w*2,t[1]+1],[b[0]-w*2.1,t[1]],[b[0]+w*2.1,t[1]],[b[0]+w*2,t[1]+1],[b[0]+w,t[1]+6]]);fst(x,lg(x,b[0]-w*2,0,b[0]+w*2,0,['#7ac0a0','#2fb0a0','#1a6a5a']),.8);
 x.strokeStyle=EK.go;x.lineWidth=.6;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(b[0]+i*w*.6,t[1]+5);x.lineTo(b[0]+i*w*1.4,t[1]+1);x.stroke()}
 x.fillStyle='#f6e8c6';x.fillRect(b[0]-w*2.1,t[1]-2,w*4.2,2);x.strokeRect(b[0]-w*2.1,t[1]-2,w*4.2,2)}
function eObelisk(x,px,py,h,w){w=w||3.4;pth(x,[[px-w,py],[px-w*.62,py-h],[px+w*.62,py-h],[px+w,py]]);fst(x,lg(x,px-w,0,px+w,0,['#fff0cc','#e6cc96','#a88a58']),1);pth(x,[[px-w*.62,py-h],[px,py-h-w*1.4],[px+w*.62,py-h]]);fst(x,lg(x,px-w,0,px+w,0,['#fff3b0',EK.go,EK.god]),.8);
 x.strokeStyle='rgba(90,60,30,.6)';x.lineWidth=.5;for(let i=0;i<5;i++){const y=py-h*.2-i*h*.14;x.beginPath();x.moveTo(px-.8,y);x.lineTo(px+.8,y);x.moveTo(px,y-1.6);x.lineTo(px,y+1.6);x.stroke()}}
function eWingDisc(x,px,py,s){s=s||1;x.save();x.translate(px,py);x.scale(s,s);[-1,1].forEach(k=>{pth(x,[[2*k,0],[9*k,-2],[14*k,0],[9*k,1.6],[2*k,1.6]]);fst(x,lg(x,0,-2,0,2,[EK.lap,EK.tq]),.5)});ell(x,0,0,2.6,2.6);fst(x,rg(x,-.6,-.6,3,['#fff0a0',EK.go,EK.red]),.6);x.restore()}
function eMast(x,px,py,h,tc){x.fillStyle='#6a4a22';x.fillRect(px-.8,py-h,1.6,h);pth(x,[[px+.8,py-h+1],[px+10,py-h+3],[px+.8,py-h+6]]);fst(x,tc,.5);pth(x,[[px+.8,py-h+7],[px+8,py-h+9],[px+.8,py-h+11]]);fst(x,EK.go,.4)}
function eShieldS(x,px,py,tc){pth(x,[[px-3,py+5],[px-3.4,py-3],[px-2,py-6,px,py-6.4],[px+2,py-6,px+3.4,py-3],[px+3,py+5]]);fst(x,lg(x,px-3,0,px+3,0,['#d8ccb0','#fbf6e8','#c8b890']),.8);x.fillStyle='#6a3a1a';x.beginPath();x.ellipse(px-1,py-1,1.2,1,0,0,7);x.ellipse(px+1.2,py+2,1,.8,0,0,7);x.fill();x.strokeStyle=tc;x.lineWidth=.8;pth(x,[[px-3,py+5],[px-3.4,py-3],[px-2,py-6,px,py-6.4],[px+2,py-6,px+3.4,py-3],[px+3,py+5]]);x.stroke()}
function eRoundMerlons(x,P,u0,u1,v0,v1,z,C){const k=.2;for(let u=u0;u<u1-.01;u+=k*1.8){const p=P(Math.min(u+k/2,u1),v1,z);x.fillStyle=C[1];x.beginPath();x.moveTo(p[0]-3,p[1]);x.lineTo(p[0]-3,p[1]-3);x.arc(p[0],p[1]-3,3,Math.PI,0);x.lineTo(p[0]+3,p[1]);x.closePath();x.fill();x.strokeStyle=OL;x.lineWidth=.7;x.stroke()}
 for(let v=v0;v<v1-.01;v+=k*1.8){const p=P(u1,Math.min(v+k/2,v1),z);x.fillStyle=C[2];x.beginPath();x.moveTo(p[0]-3,p[1]);x.lineTo(p[0]-3,p[1]-3);x.arc(p[0],p[1]-3,3,Math.PI,0);x.lineTo(p[0]+3,p[1]);x.closePath();x.fill();x.strokeStyle=OL;x.lineWidth=.7;x.stroke()}}
function eReedRoof(x,P,u0,u1,v0,v1,z,dz){const pts=[P(u0,v0,z+dz),P(u1,v0,z),P(u1,v1,z),P(u0,v1,z+dz)];gPoly(x,pts,lg(x,...pts[0],...pts[2],EK.reed),1);x.save();gPoly(x,pts);x.clip();x.strokeStyle='rgba(110,80,20,.5)';x.lineWidth=.5;for(let i=0;i<=14;i++){const v=v0+(v1-v0)*i/14;x.beginPath();x.moveTo(...P(u0,v,z+dz));x.lineTo(...P(u1,v,z));x.stroke()}x.restore();
 x.strokeStyle='#8a6a24';x.lineWidth=1;x.beginPath();for(let i=0;i<10;i++){const p=P(u1,v0+(v1-v0)*(i+.5)/10,z);x.moveTo(p[0],p[1]);x.lineTo(p[0]+.4,p[1]+2.4)}x.stroke()}
function eBeamEnds(x,P,u0,u1,v1,z){x.fillStyle='#6a4a22';const n=Math.round((u1-u0)*6);for(let i=0;i<n;i++){const p=P(u0+(u1-u0)*(i+.5)/n,v1,z);x.beginPath();x.arc(p[0],p[1],1.1,0,7);x.fill()}}

// terraço plano: lajes, mureta e detalhes (usado sobre coberturas egípcias)
function eRoofTop(x,P,u0,u1,v0,v1,z,o){o=o||{};const i=.07;gPoly(x,[P(u0+i,v0+i,z),P(u1-i,v0+i,z),P(u1-i,v1-i,z),P(u0+i,v1-i,z)],'#e2cb98');
 x.strokeStyle='rgba(120,90,50,.32)';x.lineWidth=.6;for(let u=u0+.3;u<u1-.1;u+=.3){x.beginPath();x.moveTo(...P(u,v0+i,z));x.lineTo(...P(u,v1-i,z));x.stroke()}for(let v=v0+.3;v<v1-.1;v+=.3){x.beginPath();x.moveTo(...P(u0+i,v,z));x.lineTo(...P(u1-i,v,z));x.stroke()}
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1;x.beginPath();x.moveTo(...P(u0+i,v1-i,z));x.lineTo(...P(u0+i,v0+i,z));x.lineTo(...P(u1-i,v0+i,z));x.stroke();
 if(o.shrine){const[a,b]=o.shrine;gBox(x,P,a-.18,a+.18,b-.18,b+.18,z,z+10,EK.lim,'stone');eCornice(x,P,a-.18,a+.18,b-.18,b+.18,z+10,2.4)}
 if(o.jars)o.jars.forEach(([a,b],k)=>gAmph(x,...P(a,b,z),k%2?'#b0603a':'#c87a48'));
 if(o.mat){const[a,b]=o.mat;gPoly(x,[P(a-.22,b-.15,z),P(a+.22,b-.15,z),P(a+.22,b+.15,z),P(a-.22,b+.15,z)],'#c8a650',.5);x.strokeStyle='rgba(110,80,20,.5)';x.lineWidth=.4;for(let k=1;k<5;k++){x.beginPath();x.moveTo(...P(a-.22+.088*k,b-.15,z));x.lineTo(...P(a-.22+.088*k,b+.15,z));x.stroke()}}}
function egyptBld(x,type,cx,cy,s,tc){const P=gP(cx,cy),Li=EK.lim,Sa=EK.san,Ad=EK.ado;
 if(type==='tc'){gSteps(x,P,1.46,1.44,2,3,Li);const z0=6;
  gBox(x,P,-1.3,.45,-1.15,1.1,z0,z0+30,Sa,'stone');eCornice(x,P,-1.3,.45,-1.15,1.1,z0+30,5);eRoofTop(x,P,-1.37,.52,-1.22,1.17,z0+35,{shrine:[-.8,-.6],jars:[[-.2,.6],[0,.7]],mat:[-.5,.3]});eBeamEnds(x,P,-1.3,.45,1.1,z0+26);
  gPoly(x,[P(-.9,1.1,z0),P(-.6,1.1,z0),P(-.6,1.1,z0+14),P(-.9,1.1,z0+14)],'#2a1e14',.7);
  ePylon(x,P,.45,1.25,-1.25,-.28,z0,z0+48,.14,Li,{relief:'R',paint:1});ePylon(x,P,.45,1.25,.28,1.25,z0,z0+48,.14,Li,{relief:'R',paint:1});
  gBox(x,P,.55,1.1,-.28,.28,z0,z0+30,Li,'stone');eCornice(x,P,.55,1.1,-.28,.28,z0+30,4);gPoly(x,[P(1.1,-.16,z0),P(1.1,.16,z0),P(1.1,.16,z0+20),P(1.1,-.16,z0+20)],'#3a2414',.9);
  eWingDisc(x,...P(1.1,0,z0+26),.6);
  eMast(x,...P(1.27,-1.05,z0),74,tc);eMast(x,...P(1.27,-.5,z0),74,tc);eMast(x,...P(1.27,.5,z0),74,tc);eMast(x,...P(1.27,1.05,z0),74,tc);
  eObelisk(x,...P(1.42,-.55,0),26,2.6);eObelisk(x,...P(1.42,.55,0),26,2.6);gBrazier(x,...P(1.5,1.25,0));return}
 if(type==='temple'){gSteps(x,P,1.46,1.44,2,3,Li);const z0=6;
  gBox(x,P,-1.3,.35,-1.2,1.15,z0,z0+26,Li,'stone');eCornice(x,P,-1.3,.35,-1.2,1.15,z0+26,4);eRoofTop(x,P,-1.37,.42,-1.27,1.22,z0+30,{shrine:[-.7,-.4]});
  [-1.1,-.75,-.4,-.05,.3].forEach(u=>eCol(x,P,u,1.32,0,z0+28,2.6));
  ePylon(x,P,.35,1.3,-1.3,-.24,z0,z0+58,.16,Li,{relief:'R',paint:1,ch:6});ePylon(x,P,.35,1.3,.24,1.3,z0,z0+58,.16,Li,{relief:'R',paint:1,ch:6});
  gBox(x,P,.5,1.12,-.24,.24,z0,z0+36,Li,'stone');eCornice(x,P,.5,1.12,-.24,.24,z0+36,5);gPoly(x,[P(1.12,-.14,z0),P(1.12,.14,z0),P(1.12,.14,z0+24),P(1.12,-.14,z0+24)],'#3a2414',.9);
  eWingDisc(x,...P(1.12,0,z0+31),.75);const sd=P(.8,0,z0+52);ell(x,sd[0],sd[1],5,5);fst(x,rg(x,sd[0]-1,sd[1]-1,6,['#fff3b0',EK.go,EK.red]),.8);
  eMast(x,...P(1.32,-1.1,z0),84,tc);eMast(x,...P(1.32,1.1,z0),84,tc);gBrazier(x,...P(1.55,.55,0));gBrazier(x,...P(1.55,-.55,0));gBrazier(x,...P(-.5,1.55,0));return}
 if(type==='wonder'){gSteps(x,P,2.46,2.44,3,3,Li);const z0=9;
  // pirâmide com piramídio dourado
  const a=1.55,c=[-.55,-.55],apex=P(c[0],c[1],z0+118),B=[P(c[0]-a,c[1]-a,z0),P(c[0]+a,c[1]-a,z0),P(c[0]+a,c[1]+a,z0),P(c[0]-a,c[1]+a,z0)];
  gPoly(x,[B[3],B[2],apex],lg(x,0,apex[1],0,B[2][1],['#fbecc4','#e0c896']),1);gPoly(x,[B[2],B[1],apex],lg(x,0,apex[1],0,B[2][1],['#d8be8a','#b09464']),1);
  x.strokeStyle='rgba(110,80,40,.35)';x.lineWidth=.6;for(let i=1;i<14;i++){const k=i/14,l=[B[3][0]+(apex[0]-B[3][0])*k,B[3][1]+(apex[1]-B[3][1])*k],m=[B[2][0]+(apex[0]-B[2][0])*k,B[2][1]+(apex[1]-B[2][1])*k],r=[B[1][0]+(apex[0]-B[1][0])*k,B[1][1]+(apex[1]-B[1][1])*k];x.beginPath();x.moveTo(...l);x.lineTo(...m);x.lineTo(...r);x.stroke()}
  const cap=.16;gPoly(x,[[apex[0]+(B[3][0]-apex[0])*cap,apex[1]+(B[3][1]-apex[1])*cap],[apex[0]+(B[2][0]-apex[0])*cap,apex[1]+(B[2][1]-apex[1])*cap],apex],'#f0c840',.8);gPoly(x,[[apex[0]+(B[2][0]-apex[0])*cap,apex[1]+(B[2][1]-apex[1])*cap],[apex[0]+(B[1][0]-apex[0])*cap,apex[1]+(B[1][1]-apex[1])*cap],apex],'#b8861a',.8);
  // pátio com colunas e pórtico monumental
  [-1.4,-.9,-.4,.1,.6].forEach(u=>eCol(x,P,u,2.1,z0,z0+34,2.8));[-1.6,-1.1,-.6,-.1].forEach(v=>eCol(x,P,1.15,v,z0,z0+34,2.8));
  ePylon(x,P,1.2,2.2,-2.25,-.38,z0,z0+62,.18,Li,{relief:'R',paint:1,ch:6});ePylon(x,P,1.2,2.2,.38,2.25,z0,z0+62,.18,Li,{relief:'R',paint:1,ch:6});
  gBox(x,P,1.35,2.02,-.38,.38,z0,z0+40,Li,'stone');eCornice(x,P,1.35,2.02,-.38,.38,z0+40,5);gPoly(x,[P(2.02,-.22,z0),P(2.02,.22,z0),P(2.02,.22,z0+28),P(2.02,-.22,z0+28)],'#3a2414',1);eWingDisc(x,...P(2.02,0,z0+35),.9);
  eObelisk(x,...P(2.62,-1.1,0),64,4.2);eObelisk(x,...P(2.62,1.1,0),64,4.2);
  [[2.5,-.45],[2.5,.45]].forEach(([u,v])=>{const p=P(u,v,0);gBox(x,P,u-.15,u+.15,v-.1,v+.1,0,8,Li,null);ell(x,p[0],p[1]-14,2.6,4.6);fst(x,lg(x,p[0]-3,0,p[0]+3,0,['#fff3b0',EK.go,EK.god]),.7)});
  gBrazier(x,...P(2.7,1.7,0));gBrazier(x,...P(2.7,-1.7,0));eMast(x,...P(2.24,-2.1,z0),92,tc);eMast(x,...P(2.24,2.1,z0),92,tc);return}
 if(type==='house'){gBox(x,P,-.74,.66,-.7,.6,0,3,Sa,null);gBox(x,P,-.7,.62,-.66,.56,3,24,Ad,'plaster');
  x.fillStyle='#c88a3a';const bd=[P(-.7,.56,20),P(.62,.56,20),P(.62,-.66,20)];x.strokeStyle='#c8862e';x.lineWidth=2;x.beginPath();x.moveTo(...bd[0]);x.lineTo(...bd[1]);x.lineTo(...bd[2]);x.stroke();eBeamEnds(x,P,-.7,.62,.56,22.5);
  gPoly(x,[P(-.2,.56,3),P(.1,.56,3),P(.1,.56,16),P(-.2,.56,16)],'#4a3018',.8);x.strokeStyle=EK.lap;x.lineWidth=1.2;x.beginPath();x.moveTo(...P(-.24,.56,3));x.lineTo(...P(-.24,.56,17));x.lineTo(...P(.14,.56,17));x.lineTo(...P(.14,.56,3));x.stroke();
  gPoly(x,[P(.3,.56,13),P(.48,.56,13),P(.48,.56,16),P(.3,.56,16)],'#2a1e14',.6);gPoly(x,[P(.62,-.1,13),P(.62,-.3,13),P(.62,-.3,16),P(.62,-.1,16)],'#2a1e14',.6);
  eRoofTop(x,P,-.7,.62,-.66,.56,24,{jars:[[.3,.2]]});gBox(x,P,-.7,.62,-.66,-.58,24,27,Ad,null);gBox(x,P,-.7,-.62,-.66,.56,24,27,Ad,null);
  [[-.55,-.5],[-.1,-.5],[-.55,-.15],[-.1,-.15]].forEach(([u,v])=>{const b=P(u,v,24),t=P(u,v,36);x.strokeStyle='#5a3a1a';x.lineWidth=1.2;x.beginPath();x.moveTo(...b);x.lineTo(...t);x.stroke()});eReedRoof(x,P,-.62,-.02,-.6,-.08,36,2);
  for(let i=0;i<5;i++)gBox(x,P,.62,.82,-.6+i*.24,-.36+i*.24,0,24-i*4.6,Ad,null);
  gAmph(x,...P(-.4,.85,0),'#b0603a');gAmph(x,...P(-.6,.82,0),'#c87a48');return}
 if(type==='store'){gBox(x,P,-.82,.3,-.82,.62,0,24,Ad,'plaster');eCornice(x,P,-.82,.3,-.82,.62,24,3.6);eRoofTop(x,P,-.89,.37,-.89,.69,27.6,{jars:[[-.5,-.4],[-.3,-.45]],mat:[-.2,.2]});
  gPoly(x,[P(-.4,.62,0),P(-.08,.62,0),P(-.08,.62,15),P(-.4,.62,15)],'#4a3018',.8);
  eCol(x,P,.9,.48,0,20,1.8);eCol(x,P,.9,-.6,0,20,1.8);eReedRoof(x,P,.3,.98,-.82,.62,20,4);
  gCrate(x,P,.62,.25,.13);gCrate(x,P,.66,-.1,.11);
  [[-.7,.88],[-.52,.95],[-.34,1]].forEach(([u,v],i)=>gAmph(x,...P(u,v,0),i%2?'#b0603a':'#c87a48'));
  [[.12,.95],[.3,.9]].forEach(([u,v])=>{const p=P(u,v,0);ell(x,p[0],p[1]-3.6,3.6,4);fst(x,lg(x,p[0]-4,0,p[0]+4,0,['#f0e0b0','#d0b880','#8a7444']),.8)});
  const bk=P(.55,.62,0);pth(x,[[bk[0]-4,bk[1]-6],[bk[0]+4,bk[1]-6],[bk[0]+3,bk[1]],[bk[0]-3,bk[1]]]);fst(x,lg(x,bk[0]-4,0,bk[0]+4,0,['#b8903a','#ecc068','#8a6022']),.7);
  eMast(x,...P(-.82,-.82,28),20,tc);return}
 if(type==='farm'){const a=1.42;gBox(x,P,-a,a,-a,a,0,2,['#6a5034','#4e3a24','#3e2e1c'],null);
  x.save();gPoly(x,[P(-a,-a,2),P(a,-a,2),P(a,a,2),P(-a,a,2)]);x.clip();
  for(let i=0;i<16;i++){const v=-a+2*a*(i+.5)/16;x.strokeStyle=i%2?'rgba(40,28,14,.6)':'rgba(130,100,64,.5)';x.lineWidth=1.8;x.beginPath();x.moveTo(...P(-a,v,2));x.lineTo(...P(a,v,2));x.stroke()}
  [[0,1],[1,0]].forEach(([du,dv])=>{x.strokeStyle='#3a7ac0';x.lineWidth=2.2;x.beginPath();if(du){x.moveTo(...P(.15,-a,2.2));x.lineTo(...P(.15,a,2.2))}else{x.moveTo(...P(-a,0,2.2));x.lineTo(...P(a,0,2.2))}x.stroke();x.strokeStyle='rgba(220,240,255,.7)';x.lineWidth=.6;x.stroke()});
  for(let r=0;r<7;r++){const v=-a+.12+r*.19;for(let k=0;k<16;k++){const u=-a+.1+k*.178+(r%2)*.08;if(Math.abs(u-.15)<.12)continue;const p=P(u,v,2),hh=6+h2(r,k,7)*3;x.strokeStyle='#a8863a';x.lineWidth=.8;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]-.6,p[1]-hh);x.moveTo(p[0],p[1]);x.lineTo(p[0]+1.4,p[1]-hh*.85);x.stroke();ell(x,p[0]-.6,p[1]-hh-1.4,.9,2.2);fst(x,'#ecc84a',0)}}
  for(let r=0;r<6;r++){const v=.2+r*.2;for(let k=0;k<14;k++){const u=-a+.15+k*.2;if(Math.abs(u-.15)<.12)continue;const p=P(u,v,2);x.strokeStyle='#5aa040';x.lineWidth=.8;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]-1,p[1]-3.4);x.moveTo(p[0],p[1]);x.lineTo(p[0]+1,p[1]-3.4);x.stroke()}}x.restore();
  // diques de barro e moita de papiro
  for(let i=0;i<=18;i++){const t=-a+2*a*i/18;[[t,a],[a,t],[t,-a],[-a,t]].forEach(([u,v],j)=>{const p=P(u,v,1);ell(x,p[0],p[1]-.8,2.6,1.3);fst(x,j<2?'#9a7a50':'#7a5e3a',.4)})}
  const pp=P(1.2,1.1,2);for(let i=0;i<7;i++){const a2=-2.3+i*.27;x.strokeStyle='#4a8a38';x.lineWidth=1;x.beginPath();x.moveTo(pp[0],pp[1]);x.lineTo(pp[0]+Math.cos(a2)*14,pp[1]+Math.sin(a2)*14);x.stroke();x.fillStyle='#7ab048';x.beginPath();x.arc(pp[0]+Math.cos(a2)*14,pp[1]+Math.sin(a2)*14,1.6,0,7);x.fill()}
  // shaduf (alavanca de água) no canto
  const sh=P(-1.2,1.15,2);x.strokeStyle='#5a3a1a';x.lineWidth=1.6;x.beginPath();x.moveTo(sh[0],sh[1]);x.lineTo(sh[0],sh[1]-16);x.moveTo(sh[0]-10,sh[1]-10);x.lineTo(sh[0]+12,sh[1]-22);x.stroke();ell(x,sh[0]-10,sh[1]-8,2,1.6);fst(x,'#8a8478',.5);x.strokeStyle='#c8a868';x.lineWidth=.6;x.beginPath();x.moveTo(sh[0]+12,sh[1]-22);x.lineTo(sh[0]+12,sh[1]-10);x.stroke();
  eMast(x,...P(-a,-a,2),24,tc);return}
 if(type==='barracks'){gBox(x,P,-1.4,1.4,-1.4,1.4,0,3,Sa,null);
  gBox(x,P,-1.3,.25,-1.3,.15,3,30,Ad,'plaster');eCornice(x,P,-1.3,.25,-1.3,.15,30,4);eRoofTop(x,P,-1.37,.32,-1.37,.22,34,{mat:[-.6,-.6]});eBeamEnds(x,P,-1.3,.25,.15,27);
  ePylon(x,P,-1.3,1.3,1.1,1.3,3,17,.04,Ad,{cornice:false});ePylon(x,P,1.1,1.3,-1.3,1.1,3,17,.04,Ad,{cornice:false});
  eRoundMerlons(x,P,-1.26,1.26,-1.26,1.26,17,Ad);
  ePylon(x,P,-.5,-.18,1.05,1.42,3,28,.05,Sa,{});ePylon(x,P,.18,.5,1.05,1.42,3,28,.05,Sa,{});
  gPoly(x,[P(-.18,1.3,3),P(.18,1.3,3),P(.18,1.3,16),P(-.18,1.3,16)],'#4a3018',1);
  for(let i=0;i<4;i++){const p=P(-1.15+i*.28,1.48,0);if(i===2)continue;x.strokeStyle='#7a5430';x.lineWidth=1;x.beginPath();x.moveTo(p[0]+4,p[1]);x.lineTo(p[0]+7,p[1]-26);x.stroke();pth(x,[[p[0]+6.4,p[1]-26],[p[0]+8,p[1]-31],[p[0]+8.4,p[1]-25]]);fst(x,'#d8a040',.4);eShieldS(x,p[0],p[1]-7,tc)}
  for(let i=0;i<3;i++){const p=P(1.48,-.95+i*.45,0);eShieldS(x,p[0],p[1]-7,tc);x.save();x.translate(p[0]+5,p[1]-10);x.rotate(-1.3);x.scale(.5,.5);khopesh(x);x.restore()}
  eMast(x,...P(-.5,1.42,28),26,tc);eMast(x,...P(.5,1.42,28),26,tc);return}
 if(type==='armory'){gBox(x,P,-.8,.45,-.8,.45,0,26,Sa,'stone');eCornice(x,P,-.8,.45,-.8,.45,26,3.6);eRoofTop(x,P,-.87,.52,-.87,.52,29.6,{});
  ePylon(x,P,-.8,-.48,-.16,.16,0,54,.05,['#c8b088','#ae9670','#8a7452'],{cornice:false});x.fillStyle='rgba(150,150,150,.35)';[[0,60,5],[3,68,6],[7,76,7]].forEach(([dx,dz,r])=>{const p=P(-.64,0,dz);x.beginPath();x.arc(p[0]+dx,p[1],r,0,7);x.fill()});
  const fp=[P(-.4,.45,2),P(.05,.45,2),P(.05,.45,12),P(-.4,.45,12)];gPoly(x,fp,'#3a1a0a',1);const fc=P(-.17,.45,6);const g=x.createRadialGradient(fc[0],fc[1],0,fc[0],fc[1],7);g.addColorStop(0,'#fff0a0');g.addColorStop(.4,'#ff8a2a');g.addColorStop(1,'rgba(200,60,10,0)');x.fillStyle=g;x.beginPath();x.arc(fc[0],fc[1],6,0,7);x.fill();
  eCol(x,P,.95,.35,0,16,1.6);eCol(x,P,.95,-.7,0,16,1.6);eReedRoof(x,P,.45,1,-.8,.45,16,4);
  const av=P(.75,.05,0);pth(x,[[av[0]-5,av[1]-6],[av[0]+6,av[1]-6],[av[0]+8,av[1]-8],[av[0]+3,av[1]-4],[av[0]+2,av[1]],[av[0]-2,av[1]],[av[0]-2,av[1]-4]]);fst(x,lg(x,av[0]-5,0,av[0]+8,0,['#8a929e','#4a505a','#22262c']),.8);
  for(let i=0;i<4;i++){const p=P(.45+i*.06,.85,i*2);pth(x,[[p[0]-4,p[1]],[p[0]+4,p[1]-1],[p[0]+5,p[1]-3],[p[0]-3,p[1]-2]]);fst(x,i%2?'#e0a040':'#c87a30',.6)}
  const ore=P(-.2,.9,0);[[0,0,3],[3,1,2.4],[-3,1,2.2],[1,-2,2]].forEach(([dx,dy,r],i)=>facetRock(x,ore[0]+dx,ore[1]+dy,rockPts(r,r*.8,5,90+i),[-r*.2,-r*.3],i%2?'#8a5a3a':'#6a6258',{lw:.6,noHi:1}));
  eShieldS(x,...P(.98,.62,9),tc);for(let i=0;i<3;i++){const p=P(1.05,-.5+i*.2,0);x.strokeStyle='#7a5430';x.lineWidth=1;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]+2,p[1]-24);x.stroke();pth(x,[[p[0]+1.4,p[1]-24],[p[0]+3,p[1]-29],[p[0]+3.4,p[1]-23]]);fst(x,'#d8a040',.4)}
  const kp=P(.95,-.85,12);x.save();x.translate(kp[0],kp[1]);x.rotate(-1.4);x.scale(.5,.5);khopesh(x);x.restore();eMast(x,...P(-.8,-.8,30),18,tc);return}
 if(type==='tower'){gBox(x,P,-.64,.64,-.64,.64,0,5,Sa,null);ePylon(x,P,-.54,.54,-.54,.54,5,84,.12,Sa,{cornice:false,relief:'L'});
  [[.42,0,32],[.42,0,58],[0,.42,46]].forEach(([u,v,z])=>{const pts=u?[P(u,-.05,z),P(u,.05,z),P(u,.05,z+8),P(u,-.05,z+8)]:[P(-.05,v,z),P(.05,v,z),P(.05,v,z+8),P(-.05,v,z+8)];gPoly(x,pts,'#1a120a',.6)});
  gPoly(x,[P(-.12,.54,5),P(.14,.54,5),P(.14,.54,19),P(-.12,.54,19)],'#4a3018',.9);
  eCornice(x,P,-.42,.42,-.42,.42,84,6);eRoundMerlons(x,P,-.48,.48,-.48,.48,90,Sa);
  [[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(([u,v])=>{const b=P(u,v,90),t=P(u,v,104);x.strokeStyle='#5a3a1a';x.lineWidth=1.4;x.beginPath();x.moveTo(...b);x.lineTo(...t);x.stroke()});eReedRoof(x,P,-.4,.4,-.4,.4,104,3);
  eMast(x,...P(0,0,108),20,tc);return}
 if(type==='fortress'){const a=1.82,t=.36,zh=34;gBox(x,P,-a-.1,a+.1,-a-.1,a+.1,0,3,Sa,null);
  const tower=(u,v)=>{ePylon(x,P,u-.46,u+.46,v-.46,v+.46,3,54,.08,Ad,{cornice:false});eCornice(x,P,u-.38,u+.38,v-.38,v+.38,54,4);eRoundMerlons(x,P,u-.4,u+.4,v-.4,v+.4,58,Ad);gPoly(x,[P(u+.38,v-.05,34),P(u+.38,v+.05,34),P(u+.38,v+.05,42),P(u+.38,v-.05,42)],'#1a120a',.5)};
  tower(-a,-a);ePylon(x,P,-a,a,-a,-a+t,3,zh,.04,Ad,{cornice:false});ePylon(x,P,-a,-a+t,-a,a,3,zh,.04,Ad,{cornice:false});eRoundMerlons(x,P,-a,a,-a,-a+t-.04,zh,Ad);eRoundMerlons(x,P,-a,-a+t-.04,-a,a,zh,Ad);
  tower(a,-a);tower(-a,a);
  gPoly(x,[P(-a+t,-a+t,3),P(a-t,-a+t,3),P(a-t,a-t,3),P(-a+t,a-t,3)],'#c8ac7c',0);
  ePylon(x,P,-.8,.8,-.8,.8,3,64,.12,Sa,{relief:'R',paint:1,ch:6});eRoundMerlons(x,P,-.62,.62,-.62,.62,70,Sa);eMast(x,...P(0,0,70),26,tc);
  ePylon(x,P,-a,a,a-t,a,3,zh,.04,Ad,{cornice:false});ePylon(x,P,a-t,a,-a,a,3,zh,.04,Ad,{cornice:false});eRoundMerlons(x,P,-a,a,a-t,a-.04,zh,Ad);eRoundMerlons(x,P,a-t,a-.04,-a,a,zh,Ad);
  ePylon(x,P,-.62,-.24,a-.2,a+.15,3,46,.06,Sa,{});ePylon(x,P,.24,.62,a-.2,a+.15,3,46,.06,Sa,{});
  gPoly(x,[P(-.24,a,3),P(.24,a,3),P(.24,a,24),P(-.24,a,24)],'#4a3018',1.2);x.strokeStyle='#2a1a0a';x.lineWidth=.7;x.beginPath();x.moveTo(...P(0,a,3));x.lineTo(...P(0,a,24));x.stroke();x.fillStyle='#c8a050';[[-.12,10],[.12,10],[-.12,18],[.12,18]].forEach(([u,z])=>{const p=P(u,a,z);x.fillRect(p[0]-.8,p[1]-.8,1.6,1.6)});eWingDisc(x,...P(0,a+.15,40),.6);
  [[-1.2,a],[1.2,a],[a,-1.1],[a,.6]].forEach(([u,v])=>{const p=P(u,v,30);pth(x,[[p[0]-3,p[1]],[p[0]+3,p[1]],[p[0]+3,p[1]+14],[p[0],p[1]+11],[p[0]-3,p[1]+14]]);fst(x,lg(x,p[0]-3,0,p[0]+3,0,[shade(tc,1.2),tc,shade(tc,.7)]),.6);x.fillStyle=EK.go;x.fillRect(p[0]-1,p[1]+3,2,2)});
  tower(a,a);eMast(x,...P(-a,-a,62),16,tc);eMast(x,...P(a,a,62),16,tc);return}
 if(type==='dock'){const a=1;
  gPoly(x,[P(-a-.2,-a-.2,0),P(a+.3,-a-.2,0),P(a+.3,a+.3,0),P(-a-.2,a+.3,0)],'rgba(20,52,110,.5)');x.strokeStyle='rgba(230,245,255,.7)';x.lineWidth=.8;for(let i=0;i<5;i++){const p=P(-.6+i*.4,1.15,0);x.beginPath();x.moveTo(p[0]-5,p[1]);x.quadraticCurveTo(p[0],p[1]-1.6,p[0]+5,p[1]);x.stroke()}
  gBox(x,P,-a,-.2,-a,a,0,7,Li,'stone');eCornice(x,P,-a,-.2,-a,a,7,2.4);
  [[0,a],[.5,a],[a,a],[a,.3],[a,-.4],[a,-a]].forEach(([u,v])=>{const b=P(u,v,-3),t=P(u,v,9);x.fillStyle='#4a3018';x.fillRect(b[0]-1.6,t[1],3.2,b[1]-t[1]);x.strokeStyle=OL;x.lineWidth=.6;x.strokeRect(b[0]-1.6,t[1],3.2,b[1]-t[1])});
  gBox(x,P,-.2,a,-a,a,5,8,['#c49a68','#8a6440','#6a4a2c'],null);x.strokeStyle='rgba(60,36,14,.55)';x.lineWidth=.6;for(let i=1;i<10;i++){const v=-a+2*a*i/10;x.beginPath();x.moveTo(...P(-.2,v,8));x.lineTo(...P(a,v,8));x.stroke()}
  [[-.9,-.9],[-.3,-.9],[-.9,-.2],[-.3,-.2]].forEach(([u,v])=>{const b=P(u,v,9.4),t=P(u,v,26);x.strokeStyle='#5a3a1a';x.lineWidth=1.4;x.beginPath();x.moveTo(...b);x.lineTo(...t);x.stroke()});eReedRoof(x,P,-.98,-.22,-.98,-.12,26,3);
  [[.4,-.6],[.55,-.3]].forEach(([u,v])=>{const p=P(u,v,8);pth(x,[[p[0]-4,p[1]-6],[p[0]+4,p[1]-6],[p[0]+3,p[1]],[p[0]-3,p[1]]]);fst(x,lg(x,p[0]-4,0,p[0]+4,0,['#b8903a','#ecc068','#8a6022']),.7)});
  const rp=P(.5,.45,8);for(let i=0;i<3;i++){x.strokeStyle='#c8a868';x.lineWidth=1.2;x.beginPath();x.ellipse(rp[0],rp[1]-1-i*1.2,4-i*.6,2-i*.3,0,0,7);x.stroke()}
  [[.95,.95],[.95,.2]].forEach(([u,v])=>{const b=P(u,v,8);x.fillStyle='#5a3a1a';x.fillRect(b[0]-1.4,b[1]-7,2.8,7);x.strokeStyle='#c8a868';x.lineWidth=.8;x.beginPath();x.moveTo(b[0],b[1]-4);x.quadraticCurveTo(b[0]+8,b[1]+2,b[0]+14,b[1]+4);x.stroke()});
  gAmph(x,...P(-.4,.7,7),'#c0703a');gAmph(x,...P(-.6,.75,7),'#b0603a');eMast(x,...P(-1,-1,10),34,tc);return}}

// ================= Construções nórdicas em 2.5D =================
const NK={wd:['#8a5c36','#6a4426','#3e2716'],wdl:['#a87a4c','#83592f','#57391c'],st:['#b8b2a6','#928b7e','#625d54'],sh:['#6e4c30','#523620','#2e1e10'],tf:['#86a850','#5e8236','#3a5422'],red:'#a8302a',go:'#e8b83a',god:'#a87a18',ir:['#c8ccd4','#7a808a','#3a3e46']};
// telhado de duas águas com tabuinhas (ou relva); cumeeira ao longo de u, empena na face u1, cabeças de dragão cruzadas
function nbRoof(x,P,u0,u1,v0,v1,ze,rise,C,o){o=o||{};const vm=(v0+v1)/2,ov=.14,ou=.12,zr=ze+rise;
 const far=[P(u0-ou,v0-ov,ze),P(u1+ou,v0-ov,ze),P(u1+ou,vm,zr),P(u0-ou,vm,zr)],near=[P(u0-ou,v1+ov,ze),P(u1+ou,v1+ov,ze),P(u1+ou,vm,zr),P(u0-ou,vm,zr)];
 nbFinial(x,P(u0-ou,vm,zr),o.gold,-1);
 gPoly(x,far,shade(C[1],.85),1);
 const g=x.createLinearGradient(...near[3],...near[0]);g.addColorStop(0,shade(C[0],1.08));g.addColorStop(1,shade(C[1],.95));gPoly(x,near,g,1);
 x.save();gPoly(x,near);x.clip();const rows=Math.max(5,Math.round(rise/4.2)),n=Math.max(6,Math.round((u1-u0+2*ou)*9));
 if(o.shields){const rs=Math.round(rise/6.5),ns=Math.round((u1-u0+2*ou)*4.2);for(let j=rs-1;j>=0;j--){const t=(j+.5)/rs,v=v1+ov+(vm-v1-ov)*t,z=ze+rise*t;for(let i=0;i<ns;i++){const p=P(u0-ou+(u1-u0+2*ou)*(i+.25+(j%2)*.5)/ns,v,z);nbShield(x,p[0],p[1],5,(i+j)%4?'#e8b840':o.tc||NK.red,1)}}}
 else if(o.turf){x.fillStyle='rgba(30,60,10,.35)';for(let i=0;i<60;i++){const a=h2(i,3,ze|0),b=h2(i,7,ze|0),p=P(u0+(u1-u0)*a,v1+ov+(vm-v1-ov)*b,ze+rise*b);x.fillRect(p[0],p[1],1.4,1)}
  x.strokeStyle='rgba(190,220,120,.55)';x.lineWidth=.6;for(let i=0;i<40;i++){const a=h2(i,5,9),b=h2(i,8,9),p=P(u0+(u1-u0)*a,v1+ov+(vm-v1-ov)*b,ze+rise*b);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]-.6,p[1]-2);x.moveTo(p[0],p[1]);x.lineTo(p[0]+.8,p[1]-1.8);x.stroke()}}
 else{for(let j=1;j<=rows;j++){const t=j/rows,v=v1+ov+(vm-v1-ov)*t,z=ze+rise*t,tp=(j-1)/rows,vp=v1+ov+(vm-v1-ov)*tp,zp=ze+rise*tp;
   x.strokeStyle='rgba(20,10,4,.5)';x.lineWidth=.7;x.beginPath();x.moveTo(...P(u0-ou,v,z));x.lineTo(...P(u1+ou,v,z));x.stroke();
   for(let i=0;i<n;i++){const uu=u0-ou+(u1-u0+2*ou)*(i+(j%2)*.5)/n,a=P(uu,vp,zp),b=P(uu,v,z);x.strokeStyle='rgba(20,10,4,.35)';x.lineWidth=.5;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()}
   x.strokeStyle='rgba(255,220,180,.18)';x.lineWidth=.6;x.beginPath();x.moveTo(...P(u0-ou,v-.02,z+.6));x.lineTo(...P(u1+ou,v-.02,z+.6));x.stroke()}}
 x.restore();
 x.strokeStyle=OL;x.lineWidth=2.6;x.beginPath();x.moveTo(...near[3]);x.lineTo(...near[2]);x.stroke();x.strokeStyle=o.gold?NK.go:shade(C[0],1.15);x.lineWidth=1.2;x.stroke();
 // empena em tábuas verticais com tábuas de vento cruzadas
 const ped=[P(u1+ou,v0-ov,ze),P(u1+ou,v1+ov,ze),P(u1+ou,vm,zr)];gPoly(x,ped,NK.wd[2],1);x.save();gPoly(x,ped);x.clip();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.6;for(let k=1;k<10;k++){const p=P(u1+ou,v0-ov+(v1-v0+2*ov)*k/10,ze);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0],p[1]-rise-6);x.stroke()}
 if(o.knot){const c=P(u1+ou,vm,ze+rise*.4);x.strokeStyle=o.gold?NK.go:'#c8a060';x.lineWidth=.9;x.beginPath();x.arc(c[0],c[1],rise*.12,0,7);x.moveTo(c[0]-rise*.2,c[1]);x.lineTo(c[0]+rise*.2,c[1]);x.moveTo(c[0],c[1]-rise*.2);x.lineTo(c[0],c[1]+rise*.2);x.stroke()}x.restore();
 x.strokeStyle=o.gold?NK.god:NK.wdl[1];x.lineWidth=2.2;x.beginPath();x.moveTo(...ped[0]);x.lineTo(...ped[2]);x.lineTo(...ped[1]);x.stroke();x.strokeStyle=OL;x.lineWidth=.6;x.stroke();
 nbFinial(x,ped[2],o.gold,1)}
// cabeças de dragão cruzadas sobre a cumeeira
function nbFinial(x,p,gold,k){const c=gold?[NK.go,NK.god]:[NK.wdl[0],NK.wdl[2]];x.lineCap='round';
 [[-1,1],[1,-1]].forEach(([a])=>{x.strokeStyle=OL;x.lineWidth=3;x.beginPath();x.moveTo(p[0]-a*3,p[1]+3);x.quadraticCurveTo(p[0]+a*2,p[1]-6,p[0]+a*6,p[1]-9);x.stroke();x.strokeStyle=c[0];x.lineWidth=1.6;x.stroke();
  x.fillStyle=c[0];x.beginPath();x.moveTo(p[0]+a*6,p[1]-9);x.lineTo(p[0]+a*10,p[1]-8);x.lineTo(p[0]+a*6.6,p[1]-11.4);x.closePath();x.fill();x.strokeStyle=OL;x.lineWidth=.5;x.stroke();x.fillStyle=gold?'#c82a1a':'#f0d060';x.fillRect(p[0]+a*6.6-.5,p[1]-10,1,1)});x.lineCap='butt'}
// telhado piramidal (4 águas) com tabuinhas; opcional base recuada (saia)
function nbPyrRoof(x,P,u0,u1,v0,v1,z,rise,C,o){o=o||{};const um=(u0+u1)/2,vm=(v0+v1)/2,top=o.top||0,ap=top?null:P(um,vm,z+rise);
 const t0=top?[P(um-top,vm-top,z+rise),P(um+top,vm-top,z+rise),P(um+top,vm+top,z+rise),P(um-top,vm+top,z+rise)]:[ap,ap,ap,ap];
 const L=[P(u0,v1,z),P(u1,v1,z),t0[2],t0[3]],R=[P(u1,v1,z),P(u1,v0,z),t0[1],t0[2]];
 gPoly(x,L,lg(x,0,L[2][1],0,L[0][1],[shade(C[0],1.06),C[1]]),1);gPoly(x,R,lg(x,0,R[2][1],0,R[0][1],[C[1],shade(C[2],.95)]),1);
 [L,R].forEach((F,fi)=>{x.save();gPoly(x,F);x.clip();const rows=Math.max(3,Math.round(rise/4));for(let j=1;j<rows;j++){const k=j/rows,a=[F[0][0]+(F[3][0]-F[0][0])*k,F[0][1]+(F[3][1]-F[0][1])*k],b=[F[1][0]+(F[2][0]-F[1][0])*k,F[1][1]+(F[2][1]-F[1][1])*k];x.strokeStyle='rgba(20,10,4,.45)';x.lineWidth=.6;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();
   const nn=8;for(let i=0;i<=nn;i++){const kk=(i+(j%2)*.5)/nn,pa=[a[0]+(b[0]-a[0])*kk,a[1]+(b[1]-a[1])*kk];x.beginPath();x.moveTo(...pa);x.lineTo(pa[0],pa[1]+rise/rows*.8);x.strokeStyle='rgba(20,10,4,.25)';x.stroke()}}x.restore()});
 x.strokeStyle=o.gold?NK.go:shade(C[0],1.2);x.lineWidth=1.2;x.beginPath();x.moveTo(...P(u1,v1,z));x.lineTo(...t0[2]);x.stroke();
 if(o.dragons){[P(u1,v1,z),P(u0,v1,z),P(u1,v0,z)].forEach((p,i)=>{const a=i===1?-1:1;x.strokeStyle=OL;x.lineWidth=2.6;x.lineCap='round';x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[0]+a*4,p[1]-1,p[0]+a*5,p[1]-6);x.stroke();x.strokeStyle=o.gold?NK.go:NK.wdl[0];x.lineWidth=1.3;x.stroke();x.lineCap='butt'})}
 return t0}
// escudo redondo com bossa de ferro e quartos pintados
function nbShield(x,px,py,r,tc,flat){ell(x,px,py,r,r*(flat?.9:1.05));fst(x,tc,.7);x.save();ell(x,px,py,r,r*(flat?.9:1.05));x.clip();x.fillStyle='rgba(255,246,220,.9)';x.beginPath();x.moveTo(px,py);x.arc(px,py,r*1.2,-Math.PI/2,0);x.closePath();x.fill();x.beginPath();x.moveTo(px,py);x.arc(px,py,r*1.2,Math.PI/2,Math.PI);x.closePath();x.fill();x.restore();
 x.strokeStyle='#5a3a1a';x.lineWidth=r*.18;ell(x,px,py,r*.92,r*(flat?.82:.97));x.stroke();ell(x,px,py,r*.3,r*.3);fst(x,rg(x,px-r*.1,py-r*.1,r*.35,['#ffffff','#a8acb4','#4a4e56']),.5)}
function nbBanner(x,px,py,h,tc,raven){x.fillStyle='#3a2414';x.fillRect(px-.9,py-h,1.8,h);x.fillStyle='#4a3018';x.fillRect(px-.4,py-h,9,1.4);
 pth(x,[[px+.6,py-h+1.4],[px+8.6,py-h+1.4],[px+8.6,py-h+15],[px+4.6,py-h+12],[px+.6,py-h+15]]);fst(x,lg(x,px,0,px+9,0,[shade(tc,1.15),tc,shade(tc,.72)]),.7);
 x.strokeStyle=NK.go;x.lineWidth=.6;x.beginPath();x.moveTo(px+1.4,py-h+2.4);x.lineTo(px+7.8,py-h+2.4);x.stroke();
 if(raven!==false){x.fillStyle='#1a1410';x.beginPath();x.moveTo(px+2.4,py-h+8);x.quadraticCurveTo(px+4.6,py-h+5,px+7,py-h+7.6);x.lineTo(px+5,py-h+8.4);x.lineTo(px+5.8,py-h+10);x.lineTo(px+3.6,py-h+8.6);x.closePath();x.fill()}
 ell(x,px,py-h-1,1.4,1.4);fst(x,NK.go,.4)}
function nbRune(x,px,py,h,w){w=w||4;pth(x,[[px-w,py],[px-w*1.1,py-h*.7],[px-w*.6,py-h],[px+w*.5,py-h*.96],[px+w,py-h*.6],[px+w*.9,py]]);fst(x,lg(x,px-w,0,px+w,0,['#c8c4ba','#9a958a','#5e5a52']),.9);
 x.strokeStyle='#b8302a';x.lineWidth=.8;x.beginPath();x.moveTo(px-w*.5,py-h*.25);x.quadraticCurveTo(px-w*.9,py-h*.6,px,py-h*.85);x.quadraticCurveTo(px+w*.7,py-h*.6,px+w*.4,py-h*.2);x.stroke();
 x.lineWidth=.6;for(let i=0;i<3;i++){const y=py-h*(.35+i*.15);x.beginPath();x.moveTo(px-.8,y);x.lineTo(px,y-2);x.lineTo(px+.8,y);x.moveTo(px,y);x.lineTo(px,y-2.4);x.stroke()}}
function nbBarrel(x,px,py,s){s=s||1;const w=3.2*s,h=7*s;pth(x,[[px-w,py-h],[px+w,py-h],[px+w*1.15,py-h/2],[px+w,py],[px-w,py],[px-w*1.15,py-h/2]]);fst(x,lg(x,px-w,0,px+w,0,['#c08a52','#9a6a3a','#5a3a1a']),.7);
 x.strokeStyle='#3a3a40';x.lineWidth=.8;[.18,.82].forEach(k=>{x.beginPath();x.moveTo(px-w*1.05,py-h*k);x.lineTo(px+w*1.05,py-h*k);x.stroke()});ell(x,px,py-h,w,w*.42);fst(x,'#b07a46',.6)}
function nbSack(x,px,py,c){pth(x,[[px-3,py],[px-3.6,py-4],[px-1.6,py-7],[px-.6,py-8.4],[px+.8,py-8.4],[px+1.8,py-7],[px+3.6,py-4],[px+3,py]]);fst(x,lg(x,px-3,0,px+3,0,[shade(c||'#d8c49a',1.1),c||'#d8c49a',shade(c||'#d8c49a',.7)]),.7);x.strokeStyle='#6a4a22';x.lineWidth=.7;x.beginPath();x.moveTo(px-1.4,py-7);x.lineTo(px+1.4,py-7);x.stroke()}
// paliçada de troncos pontiagudos ao longo de uma linha (u0,v0)->(u1,v1)
function nbPalisade(x,P,ua,va,ub,vb,z0,h,dk){const n=Math.max(2,Math.round(Math.hypot(ub-ua,vb-va)*11));for(let i=0;i<=n;i++){const k=i/n,u=ua+(ub-ua)*k,v=va+(vb-va)*k,b=P(u,v,z0),hh=h+(h2(i,u*7|0,5)-.5)*3,w=1.7;
  x.fillStyle=lg(x,b[0]-w,0,b[0]+w,0,dk?['#7a5432','#5a3a20','#34200e']:['#9a6e44','#74502c','#46301a']);x.beginPath();x.moveTo(b[0]-w,b[1]);x.lineTo(b[0]-w,b[1]-hh);x.lineTo(b[0],b[1]-hh-3.4);x.lineTo(b[0]+w,b[1]-hh);x.lineTo(b[0]+w,b[1]);x.closePath();x.fill();x.strokeStyle=OL;x.lineWidth=.6;x.stroke()}
 x.strokeStyle='#3a2410';x.lineWidth=1.2;[.3,.75].forEach(k=>{x.beginPath();x.moveTo(...P(ua,va,z0+h*k));x.lineTo(...P(ub,vb,z0+h*k));x.stroke()})}
function nbWoodpile(x,P,u,v){for(let r=0;r<3;r++)for(let i=0;i<4-r;i++){const p=P(u+i*.07+r*.035,v,r*3.2+1.6);ell(x,p[0],p[1],1.8,1.6);fst(x,'#c89a62',.5);x.fillStyle='#8a5a2a';x.fillRect(p[0]-.4,p[1]-.4,.8,.8)}}
function nbRack(x,P,u,v,tc,dir){const b=P(u,v,0);x.strokeStyle='#4a2c14';x.lineWidth=1.2;x.beginPath();x.moveTo(b[0]-7,b[1]);x.lineTo(b[0]-7,b[1]-16);x.moveTo(b[0]+7,b[1]);x.lineTo(b[0]+7,b[1]-16);x.moveTo(b[0]-8,b[1]-14);x.lineTo(b[0]+8,b[1]-14);x.stroke();
 for(let i=0;i<3;i++){x.save();x.translate(b[0]-5+i*5,b[1]-1);x.rotate(-Math.PI/2+(i-1)*.08);x.scale(.5,.5);i===1?gSpear(x):nAxe(x,i===2);x.restore()}}
function nbDummy(x,px,py){x.strokeStyle='#5a3a1a';x.lineWidth=1.4;x.beginPath();x.moveTo(px,py);x.lineTo(px,py-14);x.moveTo(px-5,py-10);x.lineTo(px+5,py-10);x.stroke();ell(x,px,py-15,2.6,2.6);fst(x,'#d8c49a',.6);pth(x,[[px-3,py-12],[px+3,py-12],[px+2.4,py-5],[px-2.4,py-5]]);fst(x,'#c8a868',.6)}
function nbPine(x,px,py,h){ell(x,px+3,py,5,2);x.fillStyle='rgba(0,0,0,.22)';x.fill();x.fillStyle='#4a2a14';x.fillRect(px-1,py-4,2,4);for(let i=0;i<4;i++){const y=py-4-i*h*.22,w=6-i*1.3;pth(x,[[px,y-h*.34],[px+w,y],[px-w,y]]);fst(x,lg(x,px-w,0,px+w,0,['#4e8a52','#2e5a38','#1a3a24']),.7)}}

function nordBld2(x,type,cx,cy,s,tc){const P=gP(cx,cy),St=NK.st,Wd=NK.wd,Sh=NK.sh;
 const door=(u,v,face,z,w,h)=>{const pts=face==='L'?[P(u-w,v,z),P(u+w,v,z),P(u+w,v,z+h),P(u-w,v,z+h)]:[P(u,v-w,z),P(u,v+w,z),P(u,v+w,z+h),P(u,v-w,z+h)];gPoly(x,pts,'#2e1c0e',1);x.strokeStyle='#5a5e66';x.lineWidth=.9;[.3,.7].forEach(k=>{x.beginPath();x.moveTo(pts[0][0]+(pts[3][0]-pts[0][0])*k,pts[0][1]+(pts[3][1]-pts[0][1])*k);x.lineTo(pts[1][0]+(pts[2][0]-pts[1][0])*k,pts[1][1]+(pts[2][1]-pts[1][1])*k);x.stroke()});
  x.strokeStyle=NK.wdl[0];x.lineWidth=1.4;x.beginPath();x.moveTo(...pts[0]);x.lineTo(...pts[3]);x.lineTo(...pts[2]);x.lineTo(...pts[1]);x.stroke()};
 const win=(u,v,face,z)=>{const w=.06,pts=face==='L'?[P(u-w,v,z),P(u+w,v,z),P(u+w,v,z+3),P(u-w,v,z+3)]:[P(u,v-w,z),P(u,v+w,z),P(u,v+w,z+3),P(u,v-w,z+3)];gPoly(x,pts,'#1a1008',.6)};
 const hall=(u0,u1,v0,v1,z0,hw,rise,o)=>{gBox(x,P,u0-.05,u1+.05,v0-.05,v1+.05,z0,z0+5,St,'stone');gBox(x,P,u0,u1,v0,v1,z0+5,z0+5+hw,o&&o.light?NK.wdl:Wd,'wood');
  x.strokeStyle='#2a180a';x.lineWidth=1.6;x.beginPath();x.moveTo(...P(u0,v1,z0+5+hw));x.lineTo(...P(u1,v1,z0+5+hw));x.lineTo(...P(u1,v0,z0+5+hw));x.stroke();return z0+5+hw};
 if(type==='tc'){gSteps(x,P,1.46,1.44,2,3,St);const z0=6;
  const za=hall(-.45,.95,-1.32,-.86,z0,16,14,{});nbRoof(x,P,-.45,.95,-1.32,-.86,za,14,Sh,{turf:1});
  const ze=hall(-1.25,.95,-.72,.62,z0,22,38,{});
  for(let i=0;i<6;i++)nbShield(x,...P(-1.05+i*.36,.62,z0+15),4.3,i%2?tc:NK.red);
  win(-1.1,.62,'L',z0+22);
  nbRoof(x,P,-1.25,.95,-.72,.62,ze,38,Sh,{knot:1});
  door(.95,-.05,'R',z0+5,.2,16);
  // pórtico com postes entalhados
  [[1.18,-.38],[1.18,.28]].forEach(([u,v])=>{const b=P(u,v,z0),t=P(u,v,z0+24);x.fillStyle=lg(x,b[0]-2,0,b[0]+2,0,['#b08050','#7a5430','#4a3018']);x.fillRect(b[0]-1.8,t[1],3.6,b[1]-t[1]);x.strokeStyle=OL;x.lineWidth=.7;x.strokeRect(b[0]-1.8,t[1],3.6,b[1]-t[1]);x.strokeStyle=NK.go;x.lineWidth=.5;for(let k=0;k<4;k++){x.beginPath();x.arc(b[0],t[1]+5+k*5,1.2,0,7);x.stroke()}});
  nbRoof(x,P,.95,1.26,-.5,.4,z0+24,10,Sh,{});
  nbBanner(x,...P(1.4,-1.1,z0),46,tc);nbBanner(x,...P(1.4,1.05,z0),46,tc);gBrazier(x,...P(1.48,-.62,0));gBrazier(x,...P(1.48,.55,0));nbRune(x,...P(.6,1.42,0),16,4);nbBarrel(x,...P(-.9,1.0,z0),1);nbBarrel(x,...P(-.7,1.06,z0),.9);return}
 if(type==='house'){gBox(x,P,-.72,.66,-.7,.62,0,2,St,null);const ze=hall(-.6,.42,-.55,.42,2,13,20,{});
  door(-.12,.42,'L',7,.14,11);win(.22,.42,'L',13);win(.42,-.2,'R',13);
  nbRoof(x,P,-.6,.42,-.55,.42,ze,20,NK.tf,{turf:1});
  nbWoodpile(x,P,.6,.05);nbBarrel(x,...P(.55,.6,2),.9);const ch=P(-.4,-.2,ze+15);x.fillStyle='rgba(170,170,170,.35)';[[0,0,3],[2,-5,3.6],[5,-11,4]].forEach(([dx,dy,r])=>{x.beginPath();x.arc(ch[0]+dx,ch[1]+dy,r,0,7);x.fill()});
  nbBanner(x,...P(-.7,.6,2),22,tc,false);return}
 if(type==='store'){gBox(x,P,-.84,.84,-.84,.7,0,2,St,null);const ze=hall(-.8,.12,-.8,.58,2,16,22,{});
  door(-.35,.58,'L',7,.2,12);nbRoof(x,P,-.8,.12,-.8,.58,ze,22,Sh,{});
  // telheiro lateral
  [[.8,.6],[.8,-.75]].forEach(([u,v])=>{const b=P(u,v,2),t=P(u,v,18);x.strokeStyle='#4a2c14';x.lineWidth=2;x.beginPath();x.moveTo(...b);x.lineTo(...t);x.stroke()});
  const lt=[P(.12,-.86,26),P(.88,-.86,17),P(.88,.66,17),P(.12,.66,26)];gPoly(x,lt,lg(x,...lt[0],...lt[2],[shade(Sh[0],1.1),Sh[1]]),1);x.save();gPoly(x,lt);x.clip();x.strokeStyle='rgba(20,10,4,.45)';x.lineWidth=.6;for(let i=1;i<8;i++){const k=i/8;x.beginPath();x.moveTo(...P(.12+.76*k,-.86,26-9*k));x.lineTo(...P(.12+.76*k,.66,26-9*k));x.stroke()}x.restore();
  nbBarrel(x,...P(.35,-.4,2),1);nbBarrel(x,...P(.55,-.25,2),1);nbBarrel(x,...P(.4,0,2),.9);nbSack(x,...P(.45,.3,2));nbSack(x,...P(.62,.4,2),'#c8b080');gCrate(x,P,.62,.0,.1);
  const ax=P(.85,.85,0);ell(x,ax[0],ax[1]-2,3,1.4);fst(x,'#8a5a2a',.6);x.save();x.translate(ax[0],ax[1]-3);x.rotate(-1.2);x.scale(.45,.45);nAxe(x);x.restore();
  nbSack(x,...P(-.5,.85,0),'#d8c49a');nbBanner(x,...P(-.84,-.84,2),24,tc,false);return}
 if(type==='farm'){const a=1.42;gBox(x,P,-a,a,-a,a,0,2,['#6a5838','#524428','#3e321c'],null);
  x.save();gPoly(x,[P(-a,-a,2),P(a,-a,2),P(a,a,2),P(-a,a,2)]);x.clip();
  for(let i=0;i<18;i++){const v=-a+2*a*(i+.5)/18;x.strokeStyle=i%2?'rgba(40,30,14,.6)':'rgba(140,116,76,.5)';x.lineWidth=1.8;x.beginPath();x.moveTo(...P(-a,v,2));x.lineTo(...P(a,v,2));x.stroke()}
  for(let r=0;r<9;r++){const v=-a+.14+r*.16;for(let k=0;k<17;k++){const u=-a+.1+k*.166+(r%2)*.08,p=P(u,v,2),hh=7+h2(r,k,11)*3;x.strokeStyle='#b89848';x.lineWidth=.8;x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[0]+.4,p[1]-hh*.6,p[0]+1.2,p[1]-hh);x.moveTo(p[0],p[1]);x.lineTo(p[0]-1.4,p[1]-hh*.8);x.stroke();ell(x,p[0]+1.2,p[1]-hh-1,1,2.4);fst(x,'#e8cc60',0);ell(x,p[0]-1.4,p[1]-hh*.8-1,.8,2);fst(x,'#d8b448',0)}}
  for(let r=0;r<5;r++){const v=.42+r*.2;for(let k=0;k<15;k++){const u=-a+.15+k*.19,p=P(u,v,2);x.strokeStyle='#5a9a3a';x.lineWidth=.9;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]-1.2,p[1]-4);x.moveTo(p[0],p[1]);x.lineTo(p[0]+1.2,p[1]-4);x.moveTo(p[0],p[1]);x.lineTo(p[0],p[1]-5);x.stroke()}}x.restore();
  // cerca de vime nas bordas da frente e de trás
  nbPalisadeLow(x,P,-a,-a,a,-a);nbPalisadeLow(x,P,-a,-a,-a,a);
  const hs=P(-1.1,-1.0,2);pth(x,[[hs[0]-7,hs[1]],[hs[0]-6,hs[1]-8,hs[0],hs[1]-12],[hs[0]+6,hs[1]-8,hs[0]+7,hs[1]],]);fst(x,lg(x,hs[0]-7,0,hs[0]+7,0,['#f0d880','#d0a848','#8a6a24']),.8);
  nbPalisadeLow(x,P,-a,a,a,a);nbPalisadeLow(x,P,a,-a,a,a);
  const sc=P(.9,-.2,2);x.strokeStyle='#5a3a1a';x.lineWidth=1.2;x.beginPath();x.moveTo(sc[0],sc[1]);x.lineTo(sc[0],sc[1]-16);x.moveTo(sc[0]-6,sc[1]-12);x.lineTo(sc[0]+6,sc[1]-12);x.stroke();ell(x,sc[0],sc[1]-17,2.4,2.4);fst(x,'#d8c49a',.6);pth(x,[[sc[0]-3,sc[1]-14],[sc[0]+3,sc[1]-14],[sc[0]+2,sc[1]-6],[sc[0]-2,sc[1]-6]]);fst(x,tc,.6);
  nbBanner(x,...P(-a,-a,2),26,tc,false);return}
 if(type==='barracks'){gBox(x,P,-1.42,1.42,-1.42,1.42,0,2,St,null);
  const ze=hall(-1.3,.3,-1.3,.0,2,20,28,{});nbRoof(x,P,-1.3,.3,-1.3,.0,ze,28,Sh,{knot:1});
  for(let i=0;i<4;i++)nbShield(x,...P(-1.1+i*.38,0,15),4.1,i%2?tc:NK.red);door(.3,-.65,'R',7,.18,13);
  // pátio de treino com chão de terra batida
  gPoly(x,[P(-1.3,.12,2),P(1.3,.12,2),P(1.3,1.3,2),P(-1.3,1.3,2)],'#a08460');gPoly(x,[P(.42,-1.3,2),P(1.3,-1.3,2),P(1.3,.12,2),P(.42,.12,2)],'#a08460');
  nbDummy(x,...P(.8,-.5,2));nbDummy(x,...P(.85,.0,2));nbRack(x,P,-.4,.45,tc);nbRack(x,P,.25,.5,tc);
  nbPalisade(x,P,-1.4,-1.4,-1.4,1.4,2,14,1);nbPalisade(x,P,-1.4,-1.4,1.4,-1.4,2,14,1);
  nbPalisade(x,P,-1.4,1.4,-.25,1.4,2,14);nbPalisade(x,P,.25,1.4,1.4,1.4,2,14);nbPalisade(x,P,1.4,-1.4,1.4,1.4,2,14);
  for(let i=0;i<4;i++)nbShield(x,...P(1.4,-1.1+i*.55,10),3.4,i%2?tc:'#e8d8b0');for(let i=0;i<3;i++)nbShield(x,...P(-1.15+i*.3,1.4,10),3.4,i%2?'#e8d8b0':tc);
  nbBanner(x,...P(-.3,1.45,2),32,tc);nbBanner(x,...P(.3,1.45,2),32,tc);return}
 if(type==='temple'){gSteps(x,P,1.46,1.44,2,3,St);const z0=6;
  // stavkirke em camadas
  gBox(x,P,-1.15,1.0,-1.15,1.0,z0,z0+4,St,'stone');gBox(x,P,-1.05,.9,-1.05,.9,z0+4,z0+18,Wd,'wood');
  nbPyrRoof(x,P,-1.18,1.03,-1.18,1.03,z0+18,14,Sh,{top:.62,dragons:1});
  gBox(x,P,-.56,.42,-.56,.42,z0+32,z0+52,NK.wdl,'wood');
  for(let i=0;i<3;i++){const p=P(-.36+i*.3,.42,z0+40);ell(x,p[0],p[1],1.3,2.4);fst(x,'#1a1008',.5)}
  nbRoof(x,P,-.62,.48,-.62,.48,z0+52,26,Sh,{knot:1});
  gBox(x,P,-.2,.06,-.2,.06,z0+62,z0+76,NK.wdl,'wood');const ap=nbPyrRoof(x,P,-.27,.13,-.27,.13,z0+76,30,Sh,{dragons:1});
  x.strokeStyle=NK.go;x.lineWidth=1.2;x.beginPath();x.moveTo(ap[0][0],ap[0][1]);x.lineTo(ap[0][0],ap[0][1]-8);x.stroke();ell(x,ap[0][0],ap[0][1]-9,1.6,1.6);fst(x,NK.go,.5);
  door(.9,-.07,'R',z0+4,.18,14);x.strokeStyle=NK.go;x.lineWidth=.8;const dc=P(.9,-.07,z0+21);x.beginPath();x.arc(dc[0],dc[1],3,Math.PI,0);x.stroke();
  // postes entalhados com runas
  [[1.25,-.5],[1.25,.35]].forEach(([u,v])=>{const b=P(u,v,z0),t=P(u,v,z0+26);x.fillStyle=lg(x,b[0]-2,0,b[0]+2,0,['#b08050','#7a5430','#4a3018']);x.fillRect(b[0]-2,t[1],4,b[1]-t[1]);x.strokeStyle=OL;x.lineWidth=.7;x.strokeRect(b[0]-2,t[1],4,b[1]-t[1]);x.strokeStyle=NK.red;x.lineWidth=.6;for(let k=0;k<5;k++){const y=t[1]+4+k*4;x.beginPath();x.moveTo(b[0]-1,y);x.lineTo(b[0],y-2);x.lineTo(b[0]+1,y);x.stroke()}
   pth(x,[[b[0]-3,t[1]],[b[0]-2,t[1]-5],[b[0]+3,t[1]-6],[b[0]+4,t[1]-3],[b[0]+3,t[1]]]);fst(x,'#8a5c36',.6);x.fillStyle=NK.go;x.fillRect(b[0]+1.4,t[1]-4.4,1,1)});
  gBrazier(x,...P(1.5,-.95,0));gBrazier(x,...P(1.5,.8,0));nbRune(x,...P(.4,1.42,0),18,4.4);nbRune(x,...P(-.4,1.45,0),13,3.4);nbBanner(x,...P(-1.3,1.3,z0),40,tc);return}
 if(type==='armory'){gBox(x,P,-.84,.84,-.84,.84,0,2,St,null);
  gBox(x,P,-.8,.25,-.8,.4,2,22,St,'stone');gBox(x,P,-.7,-.42,-.75,-.45,22,44,St,'stone');gBox(x,P,-.74,-.38,-.79,-.41,44,47,St,null);
  x.fillStyle='rgba(150,150,150,.35)';[[0,52,4],[3,60,5],[7,69,6],[12,78,7]].forEach(([dx,dz,r])=>{const p=P(-.56,-.6,dz);x.beginPath();x.arc(p[0]+dx,p[1],r,0,7);x.fill()});
  nbRoof(x,P,-.8,.25,-.8,.4,22,18,Sh,{});
  const fp=[P(-.45,.4,3),P(-.05,.4,3),P(-.05,.4,13),P(-.45,.4,13)];gPoly(x,fp,'#2a1408',1);const fc=P(-.25,.4,7);const g=x.createRadialGradient(fc[0],fc[1],0,fc[0],fc[1],8);g.addColorStop(0,'#fff0a0');g.addColorStop(.4,'#ff8a2a');g.addColorStop(1,'rgba(200,60,10,0)');x.fillStyle=g;x.beginPath();x.arc(fc[0],fc[1],7,0,7);x.fill();
  // telheiro da forja
  [[.82,.62],[.82,-.75]].forEach(([u,v])=>{const b=P(u,v,2),t=P(u,v,17);x.strokeStyle='#4a2c14';x.lineWidth=2;x.beginPath();x.moveTo(...b);x.lineTo(...t);x.stroke()});
  const lt=[P(.25,-.84,24),P(.9,-.84,16),P(.9,.68,16),P(.25,.68,24)];gPoly(x,lt,lg(x,...lt[0],...lt[2],[shade(Sh[0],1.1),Sh[1]]),1);
  const av=P(.55,-.1,2);x.fillStyle='#5a3a1a';x.fillRect(av[0]-2.4,av[1]-4,4.8,4);pth(x,[[av[0]-6,av[1]-7],[av[0]+5,av[1]-7],[av[0]+8,av[1]-9],[av[0]+3,av[1]-4.6],[av[0]-3,av[1]-4.6]]);fst(x,lg(x,av[0]-6,0,av[0]+8,0,NK.ir),.8);
  for(let i=0;i<4;i++){const p=P(.32+i*.06,.6,2+i*1.8);pth(x,[[p[0]-4,p[1]],[p[0]+4,p[1]-1],[p[0]+5,p[1]-3],[p[0]-3,p[1]-2]]);fst(x,i%2?'#9aa0aa':'#7a808a',.6)}
  const ore=P(-.3,.75,2);[[0,0,3],[3,1,2.4],[-3,1,2.2]].forEach(([dx,dy,r],i)=>facetRock(x,ore[0]+dx,ore[1]+dy,rockPts(r,r*.8,5,70+i),[-r*.2,-r*.3],i%2?'#6a6870':'#5a5048',{lw:.6,noHi:1}));
  nbShield(x,...P(.9,.4,10),3.4,tc);nbShield(x,...P(.9,-.3,10),3.4,NK.red);nbRack(x,P,.7,.75,tc);nbBanner(x,...P(-.84,.84,2),22,tc,false);return}
 if(type==='tower'){gBox(x,P,-.6,.6,-.6,.6,0,16,St,'stone');gBox(x,P,-.48,.48,-.48,.48,16,72,Wd,'wood');
  x.strokeStyle='#3a2410';x.lineWidth=1.4;[[16,44],[44,72]].forEach(([a,b])=>{x.beginPath();x.moveTo(...P(-.48,.48,a));x.lineTo(...P(.48,.48,b));x.moveTo(...P(.48,.48,a));x.lineTo(...P(.48,-.48,b));x.stroke()});
  win(0,.48,'L',54);win(.48,0,'R',40);door(0,.6,'L',2,.14,13);
  gBox(x,P,-.64,.64,-.64,.64,72,76,NK.wdl,'wood');nbPalisade(x,P,-.64,-.64,.64,-.64,76,9,1);nbPalisade(x,P,-.64,-.64,-.64,.64,76,9,1);
  [[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(([u,v])=>{const b=P(u,v,76),t=P(u,v,92);x.strokeStyle='#4a2c14';x.lineWidth=1.6;x.beginPath();x.moveTo(...b);x.lineTo(...t);x.stroke()});
  nbPalisade(x,P,-.64,.64,.64,.64,76,9);nbPalisade(x,P,.64,-.64,.64,.64,76,9);
  const ap=nbPyrRoof(x,P,-.7,.7,-.7,.7,92,26,Sh,{dragons:1});nbBanner(x,ap[0][0],ap[0][1],18,tc);return}
 if(type==='fortress'){const a=1.85;gBox(x,P,-a-.12,a+.12,-a-.12,a+.12,0,3,St,null);
  const tow=(u,v)=>{gBox(x,P,u-.4,u+.4,v-.4,v+.4,3,14,St,'stone');gBox(x,P,u-.34,u+.34,v-.34,v+.34,14,46,Wd,'wood');gBox(x,P,u-.44,u+.44,v-.44,v+.44,46,49,NK.wdl,null);win(u,v+.34,'L',34);win(u+.34,v,'R',34);
   [[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]].forEach(([du,dv])=>{const b=P(u+du,v+dv,49),t=P(u+du,v+dv,60);x.strokeStyle='#4a2c14';x.lineWidth=1.4;x.beginPath();x.moveTo(...b);x.lineTo(...t);x.stroke()});nbPyrRoof(x,P,u-.48,u+.48,v-.48,v+.48,60,20,Sh,{dragons:1})};
  const wall=(ua,va,ub,vb,dk)=>{gBox(x,P,Math.min(ua,ub)-.08,Math.max(ua,ub)+.08,Math.min(va,vb)-.08,Math.max(va,vb)+.08,3,10,St,'stone');nbPalisade(x,P,ua,va,ub,vb,10,22,dk)};
  tow(-a,-a);wall(-a+.4,-a,a-.4,-a,1);wall(-a,-a+.4,-a,a-.4,1);tow(a,-a);tow(-a,a);
  gPoly(x,[P(-a+.1,-a+.1,3),P(a-.1,-a+.1,3),P(a-.1,a-.1,3),P(-a+.1,a-.1,3)],'#a89070',0);
  const ze=hall(-.9,.7,-.75,.55,3,24,34,{});for(let i=0;i<4;i++)nbShield(x,...P(-.7+i*.4,.55,19),4.3,i%2?tc:NK.red);nbRoof(x,P,-.9,.7,-.75,.55,ze,34,Sh,{knot:1});door(.7,-.1,'R',8,.18,15);
  nbBanner(x,...P(1.0,-.85,3),40,tc);
  wall(-a,a,-.36,a,0);wall(.36,a,a,a,0);wall(a,-a+.4,a,a-.4,0);
  // portão com torre de entrada
  gBox(x,P,-.5,-.32,a-.22,a+.18,3,34,Wd,'wood');gBox(x,P,.32,.5,a-.22,a+.18,3,34,Wd,'wood');gBox(x,P,-.54,.54,a-.26,a+.22,34,40,NK.wdl,'wood');nbRoof(x,P,-.54,.54,a-.26,a+.22,40,12,Sh,{});
  gPoly(x,[P(-.32,a,3),P(.32,a,3),P(.32,a,28),P(-.32,a,28)],'#3a2410',1.2);x.strokeStyle='#5a5e66';x.lineWidth=1;[8,16,24].forEach(z=>{x.beginPath();x.moveTo(...P(-.32,a,z));x.lineTo(...P(.32,a,z));x.stroke()});x.strokeStyle='#1a0e06';x.beginPath();x.moveTo(...P(0,a,3));x.lineTo(...P(0,a,28));x.stroke();
  tow(a,a);nbBanner(x,...P(-.6,a+.25,3),34,tc);nbBanner(x,...P(.6,a+.25,3),34,tc);return}
 if(type==='wonder'){gSteps(x,P,2.46,2.44,3,3,St);const z0=9;
  // Yggdrasil atrás do salão
  const tr=P(-1.9,-1.9,z0);x.fillStyle=lg(x,tr[0]-5,0,tr[0]+5,0,['#9a7a58','#6a4a30','#3a2414']);x.beginPath();x.moveTo(tr[0]-6,tr[1]);x.lineTo(tr[0]-3,tr[1]-70);x.lineTo(tr[0]+3,tr[1]-70);x.lineTo(tr[0]+6,tr[1]);x.closePath();x.fill();x.strokeStyle=OL;x.lineWidth=.8;x.stroke();
  x.strokeStyle='#4a2c14';x.lineWidth=3;x.lineCap='round';[[-20,-88],[20,-92],[-8,-104],[12,-80]].forEach(([dx,dy])=>{x.beginPath();x.moveTo(tr[0],tr[1]-60);x.quadraticCurveTo(tr[0]+dx*.4,tr[1]+dy*.8,tr[0]+dx,tr[1]+dy);x.stroke()});x.lineCap='butt';
  [[-30,-90,16],[26,-94,17],[-12,-112,18],[14,-116,17],[0,-96,20],[-22,-74,13],[24,-74,13],[2,-128,13]].forEach(([dx,dy,r],i)=>{const cx2=tr[0]+dx,cy2=tr[1]+dy;ell(x,cx2,cy2,r,r*.78);fst(x,rg(x,cx2-r*.35,cy2-r*.35,r*1.2,['#b8de78','#6aa448','#2e5a2a']),.9);
   x.fillStyle='rgba(220,250,160,.5)';for(let k=0;k<5;k++){const a=h2(i,k,3)*6.28,d=h2(k,i,5)*r*.6;x.beginPath();x.arc(cx2+Math.cos(a)*d-r*.15,cy2+Math.sin(a)*d*.7-r*.2,1.3,0,7);x.fill()}});
  x.strokeStyle='#6a4a30';x.lineWidth=2;[[-12,4],[14,3],[-4,6]].forEach(([dx,dy])=>{x.beginPath();x.moveTo(tr[0],tr[1]-4);x.quadraticCurveTo(tr[0]+dx*.6,tr[1],tr[0]+dx,tr[1]+dy);x.stroke()});
  const ze=hall(-2.0,1.25,-1.3,1.0,z0,34,56,{});
  for(let i=0;i<8;i++)nbShield(x,...P(-1.8+i*.42,1.0,z0+25),5,i%2?NK.go:tc);
  x.strokeStyle=NK.go;x.lineWidth=1.4;x.beginPath();x.moveTo(...P(-2,1,z0+10));x.lineTo(...P(1.25,1,z0+10));x.lineTo(...P(1.25,-1.3,z0+10));x.stroke();
  nbRoof(x,P,-2.0,1.25,-1.3,1.0,ze,56,['#d8a840','#b08020','#6a4a10'],{shields:1,gold:1,knot:1,tc});
  door(1.25,-.15,'R',z0+5,.3,24);
  // pórtico real
  [[1.55,-.75],[1.55,.45]].forEach(([u,v])=>{const b=P(u,v,z0),t=P(u,v,z0+40);x.fillStyle=lg(x,b[0]-3,0,b[0]+3,0,['#c09050','#8a5c36','#4a3018']);x.fillRect(b[0]-2.6,t[1],5.2,b[1]-t[1]);x.strokeStyle=OL;x.lineWidth=.8;x.strokeRect(b[0]-2.6,t[1],5.2,b[1]-t[1]);x.strokeStyle=NK.go;x.lineWidth=.7;for(let k=0;k<6;k++){x.beginPath();x.moveTo(b[0]-2,t[1]+5+k*6);x.quadraticCurveTo(b[0],t[1]+2+k*6,b[0]+2,t[1]+5+k*6);x.stroke()}});
  nbRoof(x,P,1.25,1.62,-.95,.65,z0+40,16,['#d8a840','#b08020','#6a4a10'],{gold:1});
  nbRune(x,...P(2.2,-1.5,0),30,6);nbRune(x,...P(2.2,1.35,0),30,6);gBrazier(x,...P(2.5,-.8,0));gBrazier(x,...P(2.5,.55,0));gBrazier(x,...P(.2,2.55,0));gBrazier(x,...P(-1.2,2.55,0));
  nbBanner(x,...P(2.3,-2.2,z0),70,tc);nbBanner(x,...P(2.3,2.05,z0),70,tc);nbBanner(x,...P(-2.2,2.3,z0),70,tc);return}
 if(type==='dock'){const a=1;
  gPoly(x,[P(-a-.2,-a-.2,0),P(a+.3,-a-.2,0),P(a+.3,a+.3,0),P(-a-.2,a+.3,0)],'rgba(16,40,80,.55)');x.strokeStyle='rgba(220,236,255,.65)';x.lineWidth=.8;for(let i=0;i<5;i++){const p=P(-.6+i*.4,1.18,0);x.beginPath();x.moveTo(p[0]-5,p[1]);x.quadraticCurveTo(p[0],p[1]-1.6,p[0]+5,p[1]);x.stroke()}
  // barco com proa de dragão
  const bp=P(.55,.62,0);pth(x,[[bp[0]-18,bp[1]-5],[bp[0]+14,bp[1]+9],[bp[0]+18,bp[1]+4],[bp[0]+20,bp[1]-6],[bp[0]+17,bp[1]],[bp[0]-14,bp[1]-12],[bp[0]-20,bp[1]-16],[bp[0]-19,bp[1]-8]]);fst(x,lg(x,0,bp[1]-12,0,bp[1]+9,['#b08050','#7a5430','#4a3018']),.9);
  for(let i=0;i<5;i++)nbShield(x,bp[0]-11+i*6,bp[1]-6+i*3,2,i%2?tc:'#e8d8b0',1);
  gBox(x,P,-a,-.25,-a,a,0,6,St,'stone');
  [[.05,a],[.5,a],[a,a],[a,.3],[a,-.4],[a,-a],[.05,-a]].forEach(([u,v])=>{const b=P(u,v,-3),t=P(u,v,10);x.fillStyle='#3e2716';x.fillRect(b[0]-1.6,t[1],3.2,b[1]-t[1]);x.strokeStyle=OL;x.lineWidth=.6;x.strokeRect(b[0]-1.6,t[1],3.2,b[1]-t[1])});
  gBox(x,P,-.25,a,-a,.25,5,8,NK.wdl,null);gBox(x,P,.45,a,.25,a,5,8,NK.wdl,null);x.strokeStyle='rgba(50,30,12,.55)';x.lineWidth=.6;for(let i=1;i<10;i++){const v=-a+2*a*i/10;x.beginPath();x.moveTo(...P(v<.25?-.25:.45,v,8));x.lineTo(...P(a,v,8));x.stroke()}
  [[-.92,-.92],[-.35,-.92],[-.92,-.15],[-.35,-.15]].forEach(([u,v])=>{const b=P(u,v,6),t=P(u,v,22);x.strokeStyle='#4a2c14';x.lineWidth=1.6;x.beginPath();x.moveTo(...b);x.lineTo(...t);x.stroke()});
  nbRoof(x,P,-.96,-.3,-.98,-.1,22,14,Sh,{});
  // redes num varal e cordas
  const nr=P(-.7,.55,6);x.strokeStyle='#4a2c14';x.lineWidth=1.2;x.beginPath();x.moveTo(nr[0]-8,nr[1]);x.lineTo(nr[0]-8,nr[1]-14);x.moveTo(nr[0]+8,nr[1]+4);x.lineTo(nr[0]+8,nr[1]-10);x.stroke();x.strokeStyle='rgba(220,200,150,.85)';x.lineWidth=.5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(nr[0]-8,nr[1]-13+i*2.4);x.quadraticCurveTo(nr[0],nr[1]-6+i*2.4,nr[0]+8,nr[1]-9+i*2.4);x.stroke()}for(let i=0;i<6;i++){x.beginPath();x.moveTo(nr[0]-8+i*3.2,nr[1]-13+i*.8);x.lineTo(nr[0]-7+i*3.2,nr[1]-1+i*.8);x.stroke()}
  nbBarrel(x,...P(.3,-.6,8),.9);nbBarrel(x,...P(.5,-.4,8),.9);const rp=P(.75,0,8);for(let i=0;i<3;i++){x.strokeStyle='#c8a868';x.lineWidth=1.2;x.beginPath();x.ellipse(rp[0],rp[1]-1-i*1.2,4-i*.6,2-i*.3,0,0,7);x.stroke()}
  nbBanner(x,...P(-1,-1,6),32,tc);return}}
function nbPalisadeLow(x,P,ua,va,ub,vb){const n=Math.max(2,Math.round(Math.hypot(ub-ua,vb-va)*6));x.strokeStyle='#5a3a1a';x.lineWidth=1.1;for(let i=0;i<=n;i++){const k=i/n,b=P(ua+(ub-ua)*k,va+(vb-va)*k,2);x.beginPath();x.moveTo(...b);x.lineTo(b[0],b[1]-7);x.stroke()}
 x.strokeStyle='#8a6a3a';x.lineWidth=1;[3,5.4].forEach(z=>{x.beginPath();x.moveTo(...P(ua,va,2+z));x.lineTo(...P(ub,vb,2+z));x.stroke()})}

// ================= Construções astecas em 2.5D =================
const ZK={st:['#f0e6d0','#d8c8a8','#ae9c7c'],tz:['#c8a898','#a48270','#6e5446'],ado:['#ece0c4','#d2bc98','#a48e6a'],soil:['#5a4a30','#463820','#34281a'],th:['#e0c474','#bc9a42','#7e6222'],wd:['#a87a4c','#7a5430','#4a3018'],red:'#b8302a',tq:'#1fa89a',go:'#e8b83a',god:'#a87a18',jd:'#2f9e6a',bl:'#2a62b0',obs:'#1a1a24'};
// painel pintado nas duas faces visíveis, com greca escalonada (xicalcoliuhqui)
function zkPanel(x,P,u0,u1,v0,v1,z0,z1,col,o){o=o||{};const e=.02,L=(k,z)=>P(u0+(u1-u0)*k,v1+e,z),R=(k,z)=>P(u1+e,v1+(v0-v1)*k,z);
 [[L,col,u1-u0],[R,shade(col,.8),v1-v0]].forEach(([F,c,len])=>{gPoly(x,[F(0,z0),F(1,z0),F(1,z1),F(0,z1)],c,.6);
  if(o.plain)return;const n=Math.max(2,Math.round(len*5)),h=z1-z0,zb=z0+h*.2,zt=z1-h*.2,zm=(zb+zt)/2;x.strokeStyle=o.fret||'rgba(255,248,230,.9)';x.lineWidth=.8;x.beginPath();
  for(let i=0;i<n;i++){const k=i/n,d=1/n;x.moveTo(...F(k+d*.1,zb));x.lineTo(...F(k+d*.1,zt));x.lineTo(...F(k+d*.55,zt));x.lineTo(...F(k+d*.55,zm));x.lineTo(...F(k+d*.35,zm));x.moveTo(...F(k+d*.55,zb));x.lineTo(...F(k+d*.9,zb));x.lineTo(...F(k+d*.9,zt))}x.stroke();
  x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=.6;x.beginPath();x.moveTo(...F(0,z1-.4));x.lineTo(...F(1,z1-.4));x.stroke()})}
// patamar em talude-tablero
function zkTier(x,P,u0,u1,v0,v1,z0,h,C,col){const t=Math.min(.06,h*.006),zt=z0+h*.62;ePylon(x,P,u0,u1,v0,v1,z0,zt,t,C,{cornice:false});
 gBox(x,P,u0+t-.02,u1-t+.02,v0+t-.02,v1-t+.02,zt,z0+h,C,null);if(col)zkPanel(x,P,u0+t+.04,u1-t-.04,v0+t+.04,v1-t+.02,zt+1,z0+h-1.2,col,{plain:h<9});
 return z0+h}
// escadaria na face u+ com alfardas (corrimãos de pedra)
function zkStair(x,P,uT,uB,vc,w,zT,zB,C,o){o=o||{};const bw=.08,bh=3,A=P(uT,vc-w,zT),B=P(uT,vc+w,zT),Cc=P(uB,vc+w,zB),D=P(uB,vc-w,zB);
 gPoly(x,[P(uT,vc+w+bw,zT),P(uB,vc+w+bw,zB),P(uT,vc+w+bw,zB)],C[1],.8);
 gPoly(x,[A,B,Cc,D],lg(x,0,A[1],0,D[1],[C[0],shade(C[1],1.02)]),1);
 const n=Math.max(4,Math.round((zT-zB)/2.6)),lp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
 for(let i=1;i<n;i++){const k=i/n,a=lp(A,D,k),b=lp(B,Cc,k);x.strokeStyle='rgba(70,50,30,.5)';x.lineWidth=.8;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=.5;x.beginPath();x.moveTo(a[0],a[1]-1);x.lineTo(b[0],b[1]-1);x.stroke()}
 const bal=(va,vb,side)=>{const T=[P(uT,va,zT+bh),P(uT,vb,zT+bh),P(uB,vb,zB+bh),P(uB,va,zB+bh)];if(side)gPoly(x,[P(uT,vb,zT+bh),P(uB,vb,zB+bh),P(uB,vb,zB),P(uT,vb,zT)],C[1],.7);
  gPoly(x,T,C[0],.8);gPoly(x,[P(uB,va,zB),P(uB,vb,zB),P(uB,vb,zB+bh),P(uB,va,zB+bh)],C[2],.6);if(o.col){x.strokeStyle=o.col;x.lineWidth=1.2;x.beginPath();x.moveTo(...P(uT,(va+vb)/2,zT+bh));x.lineTo(...P(uB,(va+vb)/2,zB+bh));x.stroke()}};
 bal(vc-w-bw,vc-w,true);bal(vc+w,vc+w+bw,true);
 if(o.heads){zkSerpent(x,...P(uB+.05,vc-w-bw/2,0),o.heads);zkSerpent(x,...P(uB+.05,vc+w+bw/2,0),o.heads)}}
// pirâmide escalonada (n patamares) com escadaria frontal; devolve topo
function zkPyr(x,P,a,b,n,h,dk,C,col,st){let z=0;for(let i=0;i<n;i++)z=zkTier(x,P,-a+i*dk,a-i*dk,-b+i*dk,b-i*dk,z,h,C,col);const top=a-(n-1)*dk;
 if(st!==false)(st||[[0,.32]]).forEach(([vc,w])=>zkStair(x,P,top-.02,a+.16,vc,w,z,0,ZK.st,{col:ZK.red,heads:1}));return{z,top,tb:b-(n-1)*dk}}
// ameias escalonadas (todas as bordas: de trás para a frente)
function zkMerlons(x,P,u0,u1,v0,v1,z,C){const step=.17,m=(p,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(p[0]-2.4,p[1]);x.lineTo(p[0]-2.4,p[1]-2.6);x.lineTo(p[0]-1.2,p[1]-2.6);x.lineTo(p[0]-1.2,p[1]-4.4);x.lineTo(p[0]+1.2,p[1]-4.4);x.lineTo(p[0]+1.2,p[1]-2.6);x.lineTo(p[0]+2.4,p[1]-2.6);x.lineTo(p[0]+2.4,p[1]);x.closePath();x.fill();x.strokeStyle=OL;x.lineWidth=.6;x.stroke()};
 for(let u=u0+step/2;u<u1;u+=step)m(P(u,v0,z),C[1]);for(let v=v0+step/2;v<v1;v+=step)m(P(u0,v,z),C[1]);for(let u=u0+step/2;u<u1;u+=step)m(P(u,v1,z),C[0]);for(let v=v0+step/2;v<v1;v+=step)m(P(u1,v,z),C[2])}
// santuário com porta na face u+ e cobertura pintada (red: Huitzilopochtli, blue: Tlaloc)
function zkShrine(x,P,u0,u1,v0,v1,z,h,kind,o){o=o||{};gBox(x,P,u0,u1,v0,v1,z,z+h,ZK.st,'plaster');const vm=(v0+v1)/2,dw=(v1-v0)*.18;
 gPoly(x,[P(u1,vm-dw,z),P(u1,vm+dw,z),P(u1,vm+dw,z+h*.72),P(u1,vm-dw,z+h*.72)],'#24140a',1);x.strokeStyle=ZK.go;x.lineWidth=1;x.beginPath();x.moveTo(...P(u1,vm-dw-.03,z));x.lineTo(...P(u1,vm-dw-.03,z+h*.76));x.lineTo(...P(u1,vm+dw+.03,z+h*.76));x.lineTo(...P(u1,vm+dw+.03,z));x.stroke();
 const CC=kind==='blue'?['#5a8ee0','#2a62b0','#1c4482']:kind==='tq'?['#4ad0c0','#1fa89a','#137a70']:['#e05a48','#b8302a','#86201a'],rh=o.rh||h*.9,i=.05;gBox(x,P,u0+i,u1-i,v0+i,v1-i,z+h,z+h+rh,CC,null);
 const L=(k,zz)=>P(u0+i+(u1-u0-2*i)*k,v1-i+.01,zz),R=(k,zz)=>P(u1-i+.01,v1-i+(v0-v1+2*i)*k,zz);
 if(kind==='blue'){x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1;[[L,u1-u0],[R,v1-v0]].forEach(([F,len])=>{const n=Math.round(len*9);for(let k=1;k<n;k++){x.beginPath();x.moveTo(...F(k/n,z+h+2));x.lineTo(...F(k/n,z+h+rh-2));x.stroke()}})}
 else{x.fillStyle='rgba(255,246,226,.92)';[[L,u1-u0],[R,v1-v0]].forEach(([F,len])=>{const n=Math.round(len*6);for(let r=0;r<3;r++)for(let k=0;k<n;k++){const p=F((k+.5+(r%2)*.5)/(n+.5),z+h+rh*(.22+r*.28));x.beginPath();x.arc(p[0],p[1],1,0,7);x.fill()}})}
 x.strokeStyle=ZK.go;x.lineWidth=1.2;x.beginPath();x.moveTo(...L(0,z+h+1));x.lineTo(...L(1,z+h+1));x.lineTo(...R(1,z+h+1));x.stroke();
 zkMerlons(x,P,u0+i,u1-i,v0+i,v1-i,z+h+rh,kind==='blue'?['#d8e8ff','#a8c0e8','#7890c0']:['#fff4e4','#e8d4c0','#c0a890'])}
function zkChimalli(x,px,py,r,tc){for(let i=0;i<7;i++){const a=Math.PI*(.15+i*.7/6),fx=px+Math.cos(a)*r*.9,fy=py+Math.sin(a)*r*.9;pth(x,[[fx-1,fy],[fx,fy+r*.7],[fx+1,fy]]);fst(x,[ZK.jd,ZK.go,ZK.red][i%3],.4)}
 ell(x,px,py,r,r);fst(x,rg(x,px-r*.3,py-r*.3,r*1.2,[shade(tc,1.3),tc,shade(tc,.7)]),.7);x.strokeStyle=ZK.go;x.lineWidth=r*.16;ell(x,px,py,r*.78,r*.78);x.stroke();
 x.strokeStyle='#fff6e0';x.lineWidth=r*.12;x.beginPath();x.moveTo(px-r*.4,py+r*.2);x.lineTo(px-r*.4,py-r*.2);x.lineTo(px,py-r*.2);x.lineTo(px,py+r*.2);x.lineTo(px+r*.4,py+r*.2);x.lineTo(px+r*.4,py-r*.2);x.stroke()}
// pantli: estandarte de mosaico de penas com plumas de quetzal
function zkBanner(x,px,py,h,tc){x.fillStyle='#4a2c14';x.fillRect(px-.9,py-h,1.8,h);const y=py-h+3;
 x.fillStyle=lg(x,px-6,0,px+6,0,[shade(tc,1.2),tc,shade(tc,.75)]);x.fillRect(px-6,y,12,10);x.strokeStyle=ZK.go;x.lineWidth=1;x.strokeRect(px-6,y,12,10);x.strokeStyle=OL;x.lineWidth=.5;x.strokeRect(px-6.6,y-.6,13.2,11.2);
 x.fillStyle=ZK.go;x.fillRect(px-1.6,y+3.4,3.2,3.2);x.fillStyle=ZK.red;x.fillRect(px-.7,y+4.3,1.4,1.4);
 for(let i=0;i<5;i++){pth(x,[[px-5+i*2.5,y+10],[px-4.4+i*2.5,y+14],[px-3.8+i*2.5,y+10]]);fst(x,i%2?ZK.jd:ZK.go,.3)}
 x.lineCap='round';[-3,-1,1,3].forEach((d,i)=>{x.strokeStyle=i%2?'#3aae6a':'#1f7a4a';x.lineWidth=1.4;x.beginPath();x.moveTo(px,py-h);x.quadraticCurveTo(px+d*1.5,py-h-6,px+d*3,py-h-4+Math.abs(d));x.stroke()});x.lineCap='butt'}
function zkSerpent(x,px,py,k){k=k||1;pth(x,[[px-4*k,py],[px-4.6*k,py-5*k],[px-1*k,py-8*k],[px+5*k,py-6*k],[px+6.4*k,py-2*k],[px+4*k,py]]);fst(x,lg(x,px-5*k,0,px+6*k,0,['#efe6d2','#cfc2a6','#948a74']),.8);
 x.strokeStyle='#6a604e';x.lineWidth=.6;x.beginPath();x.moveTo(px+1*k,py-2.4*k);x.lineTo(px+6*k,py-2.6*k);x.stroke();ell(x,px+1.4*k,py-5.4*k,1.2*k,1*k);fst(x,ZK.tq,.4);
 x.strokeStyle=ZK.red;x.lineWidth=.8;x.beginPath();x.moveTo(px+6*k,py-2.2*k);x.lineTo(px+8*k,py-1.4*k);x.lineTo(px+9*k,py-2.4*k);x.moveTo(px+8*k,py-1.4*k);x.lineTo(px+9*k,py-.4*k);x.stroke();
 x.fillStyle='#fff';[[3,-2],[5,-2]].forEach(([dx,dy])=>{x.beginPath();x.moveTo(px+dx*k,py+dy*k);x.lineTo(px+(dx+.6)*k,py+(dy+1.6)*k);x.lineTo(px+(dx+1.2)*k,py+dy*k);x.fill()})}
function zkBrazier(x,px,py,s){s=s||1;pth(x,[[px-3*s,py],[px-2*s,py-4*s],[px-4*s,py-8*s],[px+4*s,py-8*s],[px+2*s,py-4*s],[px+3*s,py]]);fst(x,lg(x,px-4*s,0,px+4*s,0,['#e8dcc4','#c0ae8e','#7a6a50']),.8);x.fillStyle=ZK.red;x.fillRect(px-3.4*s,py-7*s,6.8*s,1.2*s);
 pth(x,[[px-3*s,py-8.4*s],[px-2*s,py-14*s,px,py-18*s],[px+1*s,py-13*s,px+3*s,py-8.4*s]]);fst(x,lg(x,0,py-18*s,0,py-8*s,['#ffe080','#ff8a2a','#d04a10']),0);pth(x,[[px-1.2*s,py-8.6*s],[px,py-13*s],[px+1.2*s,py-8.6*s]]);fst(x,'#fff4b0',0);
 x.fillStyle='rgba(200,200,200,.28)';[[1,-22,2.6],[3,-28,3.2]].forEach(([dx,dy,r])=>{x.beginPath();x.arc(px+dx*s,py+dy*s,r*s,0,7);x.fill()})}
function zkPot(x,px,py,c){c=c||'#c0703a';pth(x,[[px-1.6,py-7],[px+1.6,py-7],[px+1.2,py-6],[px+3.6,py-3.4],[px+2.4,py],[px-2.4,py],[px-3.6,py-3.4],[px-1.2,py-6]]);fst(x,lg(x,px-3.6,0,px+3.6,0,[shade(c,1.25),c,shade(c,.68)]),.7);x.strokeStyle='#f0e0c0';x.lineWidth=.6;x.beginPath();x.moveTo(px-3.2,py-3.6);x.lineTo(px+3.2,py-3.6);x.stroke();x.strokeStyle='#2a1a10';x.beginPath();x.moveTo(px-2.8,py-2.4);x.lineTo(px+2.8,py-2.4);x.stroke()}
function zkBasket(x,px,py,full){pth(x,[[px-4,py-5],[px+4,py-5],[px+3,py],[px-3,py]]);fst(x,lg(x,px-4,0,px+4,0,['#e0c070','#c09a48','#7a5a20']),.7);x.strokeStyle='rgba(90,60,20,.6)';x.lineWidth=.5;for(let i=1;i<4;i++){x.beginPath();x.moveTo(px-4+i*.25,py-5+i*1.25);x.lineTo(px+4-i*.25,py-5+i*1.25);x.stroke()}
 if(full==='maize'){[[-2,-6],[0,-7],[2,-6]].forEach(([dx,dy])=>{ell(x,px+dx,py+dy,1.2,2.2,.3);fst(x,'#f0c840',.4)})}else if(full){ell(x,px,py-5.4,3.6,1.4);fst(x,full,.5)}}
function zkMaize(x,px,py,h){x.strokeStyle='#4a8a30';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px+.4,py-h);x.stroke();x.strokeStyle='#5aa040';x.lineWidth=.9;[[.35,-1],[.55,1],[.75,-1]].forEach(([k,d])=>{x.beginPath();x.moveTo(px+.2,py-h*k);x.quadraticCurveTo(px+d*3,py-h*k-2,px+d*4.4,py-h*k+1);x.stroke()});
 x.strokeStyle='#e0c050';x.lineWidth=.7;x.beginPath();x.moveTo(px+.4,py-h);x.lineTo(px-.6,py-h-2.4);x.moveTo(px+.4,py-h);x.lineTo(px+1.6,py-h-2.2);x.stroke();if(h>7){ell(x,px+1.2,py-h*.5,.8,1.8,.4);fst(x,'#f0c840',.3)}}
function zkCanoe(x,P,u0,u1,v,z){const a=P(u0,v,z),b=P(u1,v,z),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];pth(x,[a,[m[0]-2,m[1]+4],b,[m[0]+2,m[1]-3]]);fst(x,lg(x,0,m[1]-3,0,m[1]+4,['#a87a4c','#6a4426','#3e2716']),.8);
 pth(x,[[a[0]+(b[0]-a[0])*.12,a[1]+(b[1]-a[1])*.12],[m[0],m[1]+1],[a[0]+(b[0]-a[0])*.88,a[1]+(b[1]-a[1])*.88],[m[0]+1,m[1]-1.6]]);fst(x,'#3a2414',0)}
function zkThatch(x,P,u0,u1,v0,v1,z,rise){const um=(u0+u1)/2,vm=(v0+v1)/2,ap=P(um,vm,z+rise),L=[P(u0,v1,z),P(u1,v1,z),ap],R=[P(u1,v1,z),P(u1,v0,z),ap];
 gPoly(x,L,lg(x,0,ap[1],0,L[0][1],[shade(ZK.th[0],1.08),ZK.th[1]]),1);gPoly(x,R,lg(x,0,ap[1],0,R[0][1],[ZK.th[1],ZK.th[2]]),1);
 [L,R].forEach(F=>{x.save();gPoly(x,F);x.clip();x.strokeStyle='rgba(110,80,20,.45)';x.lineWidth=.5;for(let i=0;i<=16;i++){const k=i/16,p=[F[0][0]+(F[1][0]-F[0][0])*k,F[0][1]+(F[1][1]-F[0][1])*k];x.beginPath();x.moveTo(...p);x.lineTo(...ap);x.stroke()}
  x.strokeStyle='rgba(255,240,180,.35)';[.33,.66].forEach(k=>{x.beginPath();x.moveTo(F[0][0]+(ap[0]-F[0][0])*k,F[0][1]+(ap[1]-F[0][1])*k);x.lineTo(F[1][0]+(ap[0]-F[1][0])*k,F[1][1]+(ap[1]-F[1][1])*k);x.stroke()});x.restore()});
 x.strokeStyle='#7e6222';x.lineWidth=.9;x.beginPath();for(let i=0;i<14;i++){const p=i<7?P(u0+(u1-u0)*(i+.5)/7,v1,z):P(u1,v1+(v0-v1)*(i-6.5)/7,z);x.moveTo(...p);x.lineTo(p[0]+.3,p[1]+2.2)}x.stroke();
 x.strokeStyle=ZK.th[0];x.lineWidth=1.4;x.beginPath();x.moveTo(...P(u1,v1,z));x.lineTo(...ap);x.stroke();return ap}
function zkSunStone(x,px,py,r){ell(x,px,py,r,r);fst(x,rg(x,px-r*.3,py-r*.3,r*1.3,['#e8e0cc','#b8ae96','#7a7060']),1);[.78,.52,.26].forEach((k,i)=>{x.strokeStyle=i===1?ZK.tq:'#6a604e';x.lineWidth=.8;ell(x,px,py,r*k,r*k);x.stroke()});
 x.fillStyle='#6a604e';for(let i=0;i<8;i++){const a=i*Math.PI/4;x.beginPath();x.moveTo(px+Math.cos(a)*r*.98,py+Math.sin(a)*r*.98);x.lineTo(px+Math.cos(a+.18)*r*.8,py+Math.sin(a+.18)*r*.8);x.lineTo(px+Math.cos(a-.18)*r*.8,py+Math.sin(a-.18)*r*.8);x.fill()}ell(x,px,py,r*.16,r*.16);fst(x,ZK.go,.4)}
function zkWeaponRack(x,P,u,v,tc){const b=P(u,v,0);x.strokeStyle='#4a2c14';x.lineWidth=1.2;x.beginPath();x.moveTo(b[0]-7,b[1]);x.lineTo(b[0]-7,b[1]-16);x.moveTo(b[0]+7,b[1]);x.lineTo(b[0]+7,b[1]-16);x.moveTo(b[0]-8,b[1]-14);x.lineTo(b[0]+8,b[1]-14);x.stroke();
 for(let i=0;i<3;i++){x.save();x.translate(b[0]-5+i*5,b[1]-1);x.rotate(-Math.PI/2+(i-1)*.08);x.scale(.46,.46);i===1?gSpear(x):aMacua(x,i===2);x.restore()}zkChimalli(x,b[0]+9,b[1]-7,3.4,tc)}

function aztBld2(x,type,cx,cy,s,tc){const P=gP(cx,cy),St=ZK.st,Tz=ZK.tz,Ad=ZK.ado;
 const door=(u,v,face,z,w,h)=>{const pts=face==='L'?[P(u-w,v,z),P(u+w,v,z),P(u+w,v,z+h),P(u-w,v,z+h)]:[P(u,v-w,z),P(u,v+w,z),P(u,v+w,z+h),P(u,v-w,z+h)];gPoly(x,pts,'#24140a',1);x.strokeStyle=ZK.red;x.lineWidth=1.2;x.beginPath();x.moveTo(...pts[0]);x.lineTo(...pts[3]);x.lineTo(...pts[2]);x.lineTo(...pts[1]);x.stroke()};
 const pillar=(u,v,z0,z1,c)=>{const b=P(u,v,z0),t=P(u,v,z1);x.fillStyle=lg(x,b[0]-2.4,0,b[0]+2.4,0,['#fff8e8','#e0d0b0','#a89676']);x.fillRect(b[0]-2.2,t[1],4.4,b[1]-t[1]);x.strokeStyle=OL;x.lineWidth=.7;x.strokeRect(b[0]-2.2,t[1],4.4,b[1]-t[1]);x.fillStyle=c||ZK.red;x.fillRect(b[0]-2.2,t[1]+2,4.4,2);x.fillRect(b[0]-2.2,b[1]-4,4.4,2)};
 if(type==='tc'){let z=zkTier(x,P,-1.46,1.46,-1.44,1.44,0,8,St,ZK.red);z=zkTier(x,P,-1.22,1.1,-1.2,1.18,z,8,St,ZK.tq);
  gBox(x,P,-1.1,.55,-1.05,1.0,z,z+20,St,'plaster');zkPanel(x,P,-1.1,.55,-1.05,1.0,z+14,z+20,ZK.red);zkMerlons(x,P,-1.06,.51,-1.01,.96,z+20,St);
  gBox(x,P,-.85,.1,-.6,.55,z+20,z+30,St,'plaster');zkPanel(x,P,-.85,.1,-.6,.55,z+25,z+30,ZK.tq);zkMerlons(x,P,-.82,.07,-.57,.52,z+30,St);
  door(.55,-.02,'R',z,.2,12);door(-.6,1.0,'L',z,.14,10);door(-.1,1.0,'L',z,.14,10);
  [-.42,.38].forEach(v=>pillar(.82,v,z,z+16));gPoly(x,[P(.55,-.58,z+16),P(.9,-.58,z+16),P(.9,.52,z+16),P(.55,.52,z+16)],shade(St[0],.96),.8);zkPanel(x,P,.55,.9,-.58,.52,z+16,z+19,ZK.go,{plain:1});
  zkStair(x,P,1.1,1.62,0,.3,16,0,St,{col:ZK.red,heads:1});
  zkBrazier(x,...P(1.0,-.75,z));zkBrazier(x,...P(1.0,.72,z));zkBanner(x,...P(1.4,-1.25,0),46,tc);zkBanner(x,...P(1.4,1.2,0),46,tc);zkPot(x,...P(-1.3,1.38,0));zkPot(x,...P(-1.1,1.42,0),'#a85a30');return}
 if(type==='house'){zkTier(x,P,-.72,.66,-.7,.62,0,4,St,null);gBox(x,P,-.58,.44,-.55,.44,4,20,Ad,'plaster');zkPanel(x,P,-.58,.44,-.55,.44,4,8,ZK.red,{plain:1});
  door(-.12,.44,'L',4,.14,11);gPoly(x,[P(.44,-.25,12),P(.44,-.1,12),P(.44,-.1,15),P(.44,-.25,15)],'#24140a',.6);
  zkThatch(x,P,-.72,.58,-.7,.58,20,22);zkPot(x,...P(.6,.6,4));zkPot(x,...P(.44,.68,4),'#a85a30');zkBasket(x,...P(-.45,.72,4),'maize');
  const mt=P(.62,.1,4);ell(x,mt[0],mt[1]-1,4,2);fst(x,'#8a8478',.6);ell(x,mt[0],mt[1]-2,2.4,1.1);fst(x,'#a8a296',.4);zkBanner(x,...P(-.72,-.7,4),20,tc);return}
 if(type==='store'){zkTier(x,P,-.86,.86,-.86,.74,0,4,St,null);gBox(x,P,-.8,.12,-.8,.6,4,26,Ad,'plaster');zkPanel(x,P,-.8,.12,-.8,.6,20,26,ZK.tq);zkMerlons(x,P,-.77,.09,-.77,.57,26,Ad);
  door(-.35,.6,'L',4,.2,13);
  [[.82,.62],[.82,-.72],[.82,-.05]].forEach(([u,v])=>pillar(u,v,4,20,ZK.tq));const lt=[P(.12,-.86,24),P(.92,-.86,20),P(.92,.7,20),P(.12,.7,24)];gPoly(x,lt,lg(x,...lt[0],...lt[2],[ZK.th[0],ZK.th[1]]),1);x.save();gPoly(x,lt);x.clip();x.strokeStyle='rgba(110,80,20,.45)';x.lineWidth=.5;for(let i=0;i<20;i++){const v=-.86+1.56*i/20;x.beginPath();x.moveTo(...P(.12,v,24));x.lineTo(...P(.92,v,20));x.stroke()}x.restore();
  zkBasket(x,...P(.35,-.45,4),'maize');zkBasket(x,...P(.55,-.25,4),'#a8402a');zkPot(x,...P(.4,.05,4));zkPot(x,...P(.6,.2,4),'#a85a30');nbSack(x,...P(.42,.42,4),'#d8c49a');nbSack(x,...P(.62,.52,4),'#e0cc90');gCrate(x,P,.65,-.55,.1);
  zkBasket(x,...P(-.4,.86,0),'maize');zkPot(x,...P(-.6,.88,0),'#b0603a');zkBanner(x,...P(-.82,-.82,26),20,tc);return}
 if(type==='farm'){const a=1.42;gPoly(x,[P(-a,-a,0),P(a,-a,0),P(a,a,0),P(-a,a,0)],'#2e5a78',1);
  x.strokeStyle='rgba(200,230,255,.45)';x.lineWidth=.6;for(let i=0;i<8;i++){const p=P(-1.2+i*.34,1.3,0);x.beginPath();x.moveTo(p[0]-3,p[1]);x.quadraticCurveTo(p[0],p[1]-1.2,p[0]+3,p[1]);x.stroke()}
  const plots=[[-1.32,-.12,-1.32,-.1],[.06,1.32,-1.32,-.1],[-1.32,-.12,.08,1.32],[.06,1.32,.08,1.32]];
  plots.forEach(([u0,u1,v0,v1],pi)=>{gBox(x,P,u0,u1,v0,v1,0,4,ZK.soil,null);x.save();gPoly(x,[P(u0,v0,4),P(u1,v0,4),P(u1,v1,4),P(u0,v1,4)]);x.clip();for(let i=0;i<8;i++){const v=v0+(v1-v0)*(i+.5)/8;x.strokeStyle=i%2?'rgba(30,20,10,.5)':'rgba(140,110,70,.4)';x.lineWidth=1.4;x.beginPath();x.moveTo(...P(u0,v,4));x.lineTo(...P(u1,v,4));x.stroke()}x.restore();
   for(let i=0;i<=8;i++){[[u0+(u1-u0)*i/8,v1],[u1,v0+(v1-v0)*i/8]].forEach(([u,v])=>{const b=P(u,v,0);x.fillStyle='#5a3a1a';x.fillRect(b[0]-.6,b[1]-5,1.2,5)})}
   for(let r=0;r<5;r++){const v=v0+.12+r*(v1-v0-.2)/4;for(let k=0;k<6;k++){const u=u0+.1+k*(u1-u0-.2)/5,p=P(u,v,4);if(pi===3&&r<2){ell(x,p[0],p[1]-1.4,2.4,1.4);fst(x,'#3a8a3a',.4);if(k%2){ell(x,p[0]+1,p[1]-1,1.4,1.1);fst(x,'#e08a2a',.4)}}else zkMaize(x,p[0],p[1],8+h2(r,k,pi)*4)}}});
  [[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3]].forEach(([u,v])=>{const b=P(u,v,0);x.fillStyle='#5a3a1a';x.fillRect(b[0]-1,b[1]-24,2,24);ell(x,b[0],b[1]-28,3.4,8);fst(x,lg(x,b[0]-4,0,b[0]+4,0,['#8ac060','#4a8a40','#2a5a2a']),.7)});
  zkCanoe(x,P,.2,1.0,0,0);zkBanner(x,...P(-a,-a,4),26,tc);return}
 if(type==='barracks'){zkTier(x,P,-1.44,1.44,-1.44,1.44,0,3,St,null);
  const z=zkTier(x,P,-1.3,.25,-1.3,.1,3,6,St,null);gBox(x,P,-1.22,.17,-1.22,.02,z,z+22,Tz,'stone');zkPanel(x,P,-1.22,.17,-1.22,.02,z+16,z+22,ZK.red);zkMerlons(x,P,-1.19,.14,-1.19,-.01,z+22,Tz);door(.17,-.6,'R',z,.18,12);
  [[-.9,.02],[-.5,.02],[-.1,.02]].forEach(([u,v])=>zkChimalli(x,...P(u,v,z+10),3.4,tc));
  gPoly(x,[P(-1.3,.12,3),P(1.3,.12,3),P(1.3,1.3,3),P(-1.3,1.3,3)],'#c0a07a');gPoly(x,[P(.36,-1.3,3),P(1.3,-1.3,3),P(1.3,.12,3),P(.36,.12,3)],'#c0a07a');
  zkWeaponRack(x,P,.75,-.6,tc);zkWeaponRack(x,P,-.4,.5,tc);zkWeaponRack(x,P,.3,.55,tc);
  ePylon(x,P,-1.4,1.4,1.2,1.4,3,15,.03,Tz,{cornice:false});ePylon(x,P,1.2,1.4,-1.4,1.2,3,15,.03,Tz,{cornice:false});zkMerlons(x,P,-1.38,1.38,1.22,1.38,15,Tz);zkMerlons(x,P,1.22,1.38,-1.38,1.22,15,Tz);
  zkPanel(x,P,-1.36,-.32,1.2,1.38,8,12,ZK.tq,{plain:1});zkPanel(x,P,.32,1.36,1.2,1.38,8,12,ZK.tq,{plain:1});
  gBox(x,P,-.5,-.22,1.08,1.46,3,28,St,'plaster');gBox(x,P,.22,.5,1.08,1.46,3,28,St,'plaster');zkPanel(x,P,-.5,-.22,1.08,1.46,22,28,ZK.red,{plain:1});zkPanel(x,P,.22,.5,1.08,1.46,22,28,ZK.red,{plain:1});
  gPoly(x,[P(-.22,1.3,3),P(.22,1.3,3),P(.22,1.3,3.5),P(-.22,1.3,3.5)],'#4a3018',.6);
  [[1.4,-1.0],[1.4,-.3],[1.4,.4]].forEach(([u,v])=>zkChimalli(x,...P(u,v,9),3.4,tc));zkBanner(x,...P(-.36,1.46,28),24,tc);zkBanner(x,...P(.36,1.46,28),24,tc);return}
 if(type==='temple'){const T=zkPyr(x,P,1.3,1.32,4,11,.2,St,ZK.red,[[0,.3]]);const z=T.z;
  zkShrine(x,P,-.62,.38,-.5,.5,z,16,'red',{rh:16});zkBrazier(x,...P(.6,-.5,z));zkBrazier(x,...P(.6,.5,z));
  zkBrazier(x,...P(1.5,-.85,0),1.2);zkBrazier(x,...P(1.5,.8,0),1.2);zkBanner(x,...P(1.0,-1.3,0),50,tc);zkBanner(x,...P(-1.3,1.3,0),50,tc);return}
 if(type==='armory'){zkTier(x,P,-.86,.86,-.86,.86,0,3,St,null);gBox(x,P,-.82,.2,-.82,.38,3,24,Tz,'stone');zkPanel(x,P,-.82,.2,-.82,.38,18,24,ZK.tq);zkMerlons(x,P,-.79,.17,-.79,.35,24,Tz);door(-.3,.38,'L',3,.18,12);
  // forno de barro
  const kp=P(-.55,.68,3);ell(x,kp[0],kp[1]-6,6,7);fst(x,lg(x,kp[0]-6,0,kp[0]+6,0,['#d8a878','#b07a48','#6e4a2a']),.8);ell(x,kp[0]+1,kp[1]-3,2.6,2.2);const g=x.createRadialGradient(kp[0]+1,kp[1]-3,0,kp[0]+1,kp[1]-3,4);g.addColorStop(0,'#fff0a0');g.addColorStop(.5,'#ff8a2a');g.addColorStop(1,'#6a2a0a');x.fillStyle=g;x.fill();
  x.fillStyle='rgba(170,170,170,.33)';[[0,-16,3],[2,-22,4],[5,-29,5]].forEach(([dx,dy,r])=>{x.beginPath();x.arc(kp[0]+dx,kp[1]+dy,r,0,7);x.fill()});
  // bancada com obsidiana
  gBox(x,P,.32,.7,-.5,-.1,3,10,ZK.wd,'wood');[[.42,-.4],[.55,-.25],[.62,-.38]].forEach(([u,v],i)=>{const p=P(u,v,10);facetRock(x,p[0],p[1],rockPts(2.2,1.8,5,30+i),[-.4,-.5],ZK.obs,{lw:.5});x.strokeStyle='rgba(180,190,255,.7)';x.lineWidth=.5;x.beginPath();x.moveTo(p[0]-1,p[1]-2);x.lineTo(p[0]+.4,p[1]-3);x.stroke()});
  const ob=P(.2,.75,3);[[0,0,3.4],[4,1,2.6],[-3,1,2.4],[1,-3,2.2]].forEach(([dx,dy,r],i)=>facetRock(x,ob[0]+dx,ob[1]+dy,rockPts(r,r*.8,5,50+i),[-r*.2,-r*.3],i%2?'#2a2a38':ZK.obs,{lw:.6}));
  zkWeaponRack(x,P,.72,.3,tc);for(let i=0;i<2;i++){const p=P(.88,-.75+i*.18,3);x.save();x.translate(p[0],p[1]-2);x.rotate(-1.35);x.scale(.5,.5);x.strokeStyle='#7a5430';x.lineWidth=2.4;x.beginPath();x.moveTo(0,0);x.lineTo(34,0);x.stroke();x.fillStyle='#4a2c14';x.fillRect(30,-3,4,6);x.restore()}
  zkChimalli(x,...P(.2,.38,14),3.6,tc);zkBanner(x,...P(-.82,-.82,24),20,tc);return}
 if(type==='tower'){zkTier(x,P,-.66,.66,-.66,.66,0,6,St,ZK.red);ePylon(x,P,-.54,.54,-.54,.54,6,76,.12,Tz,{cornice:false});
  [[.43,0,30],[.43,0,52],[0,.43,42]].forEach(([u,v,z])=>{const pts=u?[P(u,-.05,z),P(u,.05,z),P(u,.05,z+8),P(u,-.05,z+8)]:[P(-.05,v,z),P(.05,v,z),P(.05,v,z+8),P(-.05,v,z+8)];gPoly(x,pts,'#1a120a',.6)});
  door(.05,.54,'L',6,.13,13);
  gBox(x,P,-.5,.5,-.5,.5,76,84,St,null);zkPanel(x,P,-.5,.5,-.5,.5,77,83,ZK.tq);zkMerlons(x,P,-.47,.47,-.47,.47,84,St);
  zkBrazier(x,...P(-.15,-.15,84),.9);zkBanner(x,...P(.3,.3,84),26,tc);return}
 if(type==='fortress'){const a=1.85,t=.38,zh=30;zkTier(x,P,-a-.12,a+.12,-a-.12,a+.12,0,3,St,null);
  const bast=(u,v)=>{let z=zkTier(x,P,u-.5,u+.5,v-.5,v+.5,3,26,Tz,ZK.red);z=zkTier(x,P,u-.38,u+.38,v-.38,v+.38,z,18,Tz,ZK.tq);zkMerlons(x,P,u-.35,u+.35,v-.35,v+.35,z,St);gPoly(x,[P(u+.38,v-.05,30),P(u+.38,v+.05,30),P(u+.38,v+.05,38),P(u+.38,v-.05,38)],'#1a120a',.5)};
  const wall=(u0,u1,v0,v1)=>{ePylon(x,P,u0,u1,v0,v1,3,zh,.05,Tz,{cornice:false});zkPanel(x,P,u0+.05,u1-.05,v0+.05,v1-.05,zh-6,zh-1,ZK.red,{plain:1});zkMerlons(x,P,u0+.06,u1-.06,v0+.06,v1-.06,zh,St)};
  bast(-a,-a);wall(-a,a,-a,-a+t);wall(-a,-a+t,-a,a);bast(a,-a);bast(-a,a);
  gPoly(x,[P(-a+t,-a+t,3),P(a-t,-a+t,3),P(a-t,a-t,3),P(-a+t,a-t,3)],'#c8b08a',0);
  let z=zkTier(x,P,-.85,.85,-.85,.85,3,14,St,ZK.red);z=zkTier(x,P,-.65,.65,-.65,.65,z,12,St,ZK.tq);zkStair(x,P,.63,1.0,0,.18,z,3,St,{col:ZK.red});
  gBox(x,P,-.5,.3,-.45,.45,z,z+18,Tz,'stone');zkPanel(x,P,-.5,.3,-.45,.45,z+12,z+18,ZK.red);zkMerlons(x,P,-.47,.27,-.42,.42,z+18,St);zkBanner(x,...P(-.1,0,z+18),28,tc);
  wall(-a,a,a-t,a);wall(a-t,a,-a,a);
  gBox(x,P,-.62,-.24,a-.24,a+.16,3,42,St,'plaster');gBox(x,P,.24,.62,a-.24,a+.16,3,42,St,'plaster');zkPanel(x,P,-.62,-.24,a-.24,a+.16,34,40,ZK.tq,{plain:1});zkPanel(x,P,.24,.62,a-.24,a+.16,34,40,ZK.tq,{plain:1});zkMerlons(x,P,-.6,-.26,a-.22,a+.14,42,St);zkMerlons(x,P,.26,.6,a-.22,a+.14,42,St);
  gPoly(x,[P(-.24,a,3),P(.24,a,3),P(.24,a,24),P(-.24,a,24)],'#2a180a',1.2);x.strokeStyle=ZK.red;x.lineWidth=1.4;x.beginPath();x.moveTo(...P(-.24,a,3));x.lineTo(...P(-.24,a,24));x.lineTo(...P(.24,a,24));x.lineTo(...P(.24,a,3));x.stroke();zkSunStone(x,...P(0,a+.17,32),4);
  bast(a,a);zkBanner(x,...P(-a,-a,47),18,tc);zkBanner(x,...P(a,a,47),18,tc);zkBanner(x,...P(-.43,a+.2,42),18,tc);zkBanner(x,...P(.43,a+.2,42),18,tc);return}
 if(type==='wonder'){zkTier(x,P,-2.46,2.46,-2.44,2.44,0,4,St,null);
  // Templo Mayor: pirâmide dupla com escadarias gêmeas e santuários de Tlaloc e Huitzilopochtli
  let z=4;const n=4,dk=.24,a0=2.0,b0=2.05;for(let i=0;i<n;i++)z=zkTier(x,P,-a0-.2+i*dk,a0-.2-i*dk,-b0+i*dk,b0-i*dk,z,15,St,i%2?ZK.tq:ZK.red);
  const top=a0-.2-(n-1)*dk;
  zkStair(x,P,top-.02,a0+.15,-.62,.42,z,4,St,{col:ZK.bl,heads:1.3});zkStair(x,P,top-.02,a0+.15,.62,.42,z,4,St,{col:ZK.red,heads:1.3});
  zkShrine(x,P,-1.2,.25,-1.25,-.12,z,20,'blue',{rh:20});zkShrine(x,P,-1.2,.25,.12,1.25,z,20,'red',{rh:20});
  zkBrazier(x,...P(.5,-1.25,z),1.2);zkBrazier(x,...P(.5,1.25,z),1.2);zkBrazier(x,...P(.5,0,z),1);
  zkSunStone(x,...P(2.35,0,4),9);zkBrazier(x,...P(2.3,-1.4,4),1.5);zkBrazier(x,...P(2.3,1.4,4),1.5);
  zkBanner(x,...P(2.35,-2.25,4),64,tc);zkBanner(x,...P(-2.25,2.35,4),64,tc);zkBanner(x,...P(2.35,1.55,4),48,tc);zkBanner(x,...P(1.55,2.35,4),48,tc);return}
 if(type==='dock'){const a=1;
  gPoly(x,[P(-a-.2,-a-.2,0),P(a+.3,-a-.2,0),P(a+.3,a+.3,0),P(-a-.2,a+.3,0)],'rgba(20,56,92,.55)');x.strokeStyle='rgba(220,240,255,.65)';x.lineWidth=.8;for(let i=0;i<5;i++){const p=P(-.6+i*.4,1.18,0);x.beginPath();x.moveTo(p[0]-5,p[1]);x.quadraticCurveTo(p[0],p[1]-1.6,p[0]+5,p[1]);x.stroke()}
  zkCanoe(x,P,.25,1.15,.75,0);zkCanoe(x,P,.55,1.25,-.2,0);
  zkTier(x,P,-a,-.3,-a,a,0,6,St,ZK.red);
  [[0,a],[.45,a],[a,a],[a,.35],[a,-.4],[a,-a],[0,-a]].forEach(([u,v])=>{const b=P(u,v,-3),t=P(u,v,9);x.fillStyle='#5a3a1a';x.fillRect(b[0]-1.4,t[1],2.8,b[1]-t[1]);x.strokeStyle=OL;x.lineWidth=.6;x.strokeRect(b[0]-1.4,t[1],2.8,b[1]-t[1])});
  gBox(x,P,-.3,a,-a,.3,5,8,ZK.wd,null);gBox(x,P,.4,a,.3,a,5,8,ZK.wd,null);x.strokeStyle='rgba(50,30,12,.5)';x.lineWidth=.6;for(let i=1;i<10;i++){const v=-a+2*a*i/10;x.beginPath();x.moveTo(...P(v<.3?-.3:.4,v,8));x.lineTo(...P(a,v,8));x.stroke()}
  [[-.92,-.92],[-.4,-.92],[-.92,-.2],[-.4,-.2]].forEach(([u,v])=>{const b=P(u,v,6),t=P(u,v,20);x.strokeStyle='#4a2c14';x.lineWidth=1.6;x.beginPath();x.moveTo(...b);x.lineTo(...t);x.stroke()});zkThatch(x,P,-1.0,-.32,-1.0,-.12,20,14);
  const nr=P(.5,-.6,8);x.strokeStyle='rgba(220,200,150,.85)';x.lineWidth=.5;for(let i=0;i<4;i++){x.beginPath();x.ellipse(nr[0],nr[1]-1-i*.8,5-i,2.2-i*.4,0,0,7);x.stroke()}
  zkBasket(x,...P(.2,-.3,8),'#7aa8c0');zkBasket(x,...P(.75,.15,8),'maize');zkPot(x,...P(-.5,.6,6));zkPot(x,...P(-.68,.66,6),'#a85a30');
  [[.95,.95],[.95,.2]].forEach(([u,v])=>{const b=P(u,v,8);x.fillStyle='#5a3a1a';x.fillRect(b[0]-1.2,b[1]-6,2.4,6);x.strokeStyle='#c8a868';x.lineWidth=.8;x.beginPath();x.moveTo(b[0],b[1]-4);x.quadraticCurveTo(b[0]+6,b[1]+1,b[0]+10,b[1]+3);x.stroke()});
  zkBanner(x,...P(-1,-1,6),30,tc);return}}

function bldSpr(type,civ,team){SPRA['b'+type+civ+team]='b_'+type+'_'+civ;const B=BT[type],s=B.s,W=s*TW+20,H=s*TH+150;return sprite('b'+type+civ+team,W,H,(x,w,h)=>{const cx=w/2,cy=h-10-s*TH/2,st=CIVS[civ].st,tc=TEAMC[team];
 {const A=isoPts(cx+5,cy+3,s*1.07,s*1.07),A2=isoPts(cx+2,cy+1.5,s*1.04,s*1.04),B2=isoPts(cx,cy,s*1.01,s*1.01);x.save();if('filter' in x)x.filter='blur(4px)';poly(x,'rgba(0,0,0,.22)',A.n,A.e,A.s,A.o);x.filter='blur(1.5px)';poly(x,'rgba(10,8,2,.28)',A2.n,A2.e,A2.s,A2.o);x.restore();poly(x,'rgba(20,14,6,.3)',B2.n,B2.e,B2.s,B2.o)}
 if(civ==='greg'){greekBld(x,type,cx,cy,s,tc);return}
 if(civ==='egito'){egyptBld(x,type,cx,cy,s,tc);return}if(civ==='azt'){aztBld2(x,type,cx,cy,s,tc);return}if(civ==='nord'){nordBld2(x,type,cx,cy,s,tc);return}
 const L=c=>shade(c,.78),Rr=c=>shade(c,.92);
 if(type==='dock'){dockBld(x,civ,cx,cy,s,tc);return}
 if(type==='farm'){const P=isoBox(x,cx,cy,s,s,1,'#8a6a3a','#6a4a22','#7a5a2e');x.strokeStyle='#d9b45a';x.lineWidth=2;for(let k=1;k<6;k++){const t=k/6;x.beginPath();x.moveTo(P.o[0]+(P.n[0]-P.o[0])*t,P.o[1]+(P.n[1]-P.o[1])*t-1);x.lineTo(P.s[0]+(P.e[0]-P.s[0])*t,P.s[1]+(P.e[1]-P.s[1])*t-1);x.stroke()}
  for(let k=0;k<26;k++){const a=h2(k,5,1),b=h2(k,6,1);const px=P.o[0]+(P.n[0]-P.o[0])*a+(P.s[0]-P.o[0])*b,py=P.o[1]+(P.n[1]-P.o[1])*a+(P.s[1]-P.o[1])*b;x.fillStyle='#e8c45a';x.fillRect(px,py-6,2,6)}flag(x,P.n[0],P.n[1],tc,24);return}
 const base=isoBox(x,cx,cy,s*.98,s*.98,4,st.wall2,L(st.wall2),Rr(st.wall2));
 if(type==='fortress'||type==='wonder'||type==='armory'){bigBld(x,type,civ,cx,cy-4,s,st,tc,L,Rr);return}
 if(civ==='greg'){const k=s*.86;
  if(type==='tc'){greekTemple(x,cx,cy,k,k*.8,34,5,4,st,tc,{steps:3,statue:1,second:1});flag(x,cx-k*TW*.33,cy-60,tc,30);flag(x,cx+k*TW*.33,cy-60,tc,30);brazier(x,cx-k*TW*.42,cy+6);brazier(x,cx+k*TW*.1,cy+k*TH*.42+4)}
  else if(type==='temple'){greekTemple(x,cx,cy,k,k*.68,46,6,4,st,tc,{steps:3,gold:1,altar:1});flag(x,cx,cy-110,tc,18)}
  else if(type==='house'){greekTemple(x,cx,cy,k*.92,k*.8,18,0,2,st,tc,{steps:1,small:1,walls:1})}
  else if(type==='barracks'){greekTemple(x,cx,cy,k,k*.62,26,5,2,st,tc,{steps:2,shields:1});flag(x,cx,cy-70,tc,20)}
  else if(type==='tower'){greekTower(x,cx,cy,st,tc)}
  else if(type==='store'){greekTemple(x,cx,cy,k*.95,k*.7,16,3,2,st,tc,{steps:1,small:1,crates:1})}}
 else if(civ==='egito')egyBld(x,type,cx,cy,s,tc);
 else if(civ==='nord')nordBld(x,type,cx,cy,s,tc);
 else aztBld(x,type,cx,cy,s,tc);
 })}

/* templo grego: base em degraus, cela, colunas caneladas, entablamento com tríglifos e frontão */
function greekTemple(x,cx,cy,w,d,colH,nL,nR,st,tc,o){const marble='#f2ece0',marbleD='#d8cfbd',marbleS='#c4b9a3',L=c=>shade(c,.8),Rr=c=>shade(c,.93);let y=cy;
 const steps=o.steps||2;for(let i=0;i<steps;i++){const f=1+(steps-1-i)*.07;isoBox(x,cx,y,w*f,d*f,4,shade(marble,.98),shade(marbleS,i===0?.82:.9),shade(marbleD,i===0?.86:.94));y-=4}
 // cela (paredes internas)
 const cw=o.walls?w*.96:w*.78,cd=o.walls?d*.96:d*.78;const C=isoBox(x,cx,y,cw,cd,colH,marbleD,shade(marbleD,.82),shade(marbleD,.92));
 if(o.walls){x.fillStyle='#5a3a1c';const m=[(C.s[0]+C.e[0])/2,(C.s[1]+C.e[1])/2];x.beginPath();x.moveTo(m[0]-5,m[1]-2);x.lineTo(m[0]+3,m[1]-6);x.lineTo(m[0]+3,m[1]-6-colH*.6);x.lineTo(m[0]-5,m[1]-2-colH*.6);x.fill();
  x.fillStyle='#3a5a8a';const m2=[(C.o[0]+C.s[0])/2,(C.o[1]+C.s[1])/2];x.fillRect(m2[0]-3,m2[1]-colH*.7,6,7)}
 else{const m=[(C.s[0]+C.e[0])/2,(C.s[1]+C.e[1])/2];const g=x.createLinearGradient(0,m[1]-colH,0,m[1]);g.addColorStop(0,'#2a1a10');g.addColorStop(1,'#5a3a1c');x.fillStyle=g;x.beginPath();x.moveTo(m[0]-7,m[1]-1);x.lineTo(m[0]+5,m[1]-7);x.lineTo(m[0]+5,m[1]-7-colH*.72);x.lineTo(m[0]-7,m[1]-1-colH*.72);x.fill();
  if(o.gold||o.statue){x.fillStyle='#f2c94c';x.beginPath();x.ellipse(m[0]-1,m[1]-colH*.45,3,7,0,0,7);x.fill();x.beginPath();x.arc(m[0]-1,m[1]-colH*.62,2.6,0,7);x.fill()}}
 // colunas
 const P={o:[cx-(w+d)*TW/4,y-(w-d)*TH/4],s:[cx-(w-d)*TW/4,y+(w+d)*TH/4],e:[cx+(w+d)*TW/4,y+(w-d)*TH/4],n:[cx+(w-d)*TW/4,y-(w+d)*TH/4]};
 const col=(px,py,hh,r)=>{const g=x.createLinearGradient(px-r,0,px+r,0);g.addColorStop(0,'#c9bfab');g.addColorStop(.35,'#ffffff');g.addColorStop(.7,'#ece5d6');g.addColorStop(1,'#b9ad96');x.fillStyle=g;x.fillRect(px-r,py-hh,r*2,hh);
  x.strokeStyle='rgba(120,105,80,.35)';x.lineWidth=.6;for(let k=-1;k<=1;k++){x.beginPath();x.moveTo(px+k*r*.5,py-hh+3);x.lineTo(px+k*r*.5,py-2);x.stroke()}
  x.fillStyle='#e9e1cf';x.fillRect(px-r-1.5,py-hh-2,r*2+3,3);x.fillStyle='#d8cfbd';x.fillRect(px-r-2,py-hh-3.5,r*2+4,2);x.fillStyle='#d8cfbd';x.fillRect(px-r-1,py-2,r*2+2,2)};
 const rr=o.small?2.2:3;
 if(nL)for(let k=0;k<=nL;k++){const t=k/nL,px=P.o[0]+(P.s[0]-P.o[0])*t,py=P.o[1]+(P.s[1]-P.o[1])*t;col(px,py,colH,rr)}
 if(nR)for(let k=nL?1:0;k<=nR;k++){const t=k/nR,px=P.s[0]+(P.e[0]-P.s[0])*t,py=P.s[1]+(P.e[1]-P.s[1])*t;col(px,py,colH,rr)}
 if(o.shields){for(let k=0;k<4;k++){const t=(k+.5)/4,px=C.o[0]+(C.s[0]-C.o[0])*t,py=C.o[1]+(C.s[1]-C.o[1])*t-colH*.5;x.fillStyle='#c9a24a';x.beginPath();x.arc(px,py,4.5,0,7);x.fill();x.fillStyle=tc;x.beginPath();x.arc(px,py,2.4,0,7);x.fill()}}
 // entablamento com tríglifos
 const ey=y-colH;const E=isoBox(x,cx,ey,w,d,o.small?5:8,st.trim,shade(st.trim,.78),shade(st.trim,.9));
 const tri=(A,B,n)=>{for(let k=0;k<n;k++){const t=(k+.5)/n,px=A[0]+(B[0]-A[0])*t,py=A[1]+(B[1]-A[1])*t;x.fillStyle='rgba(40,30,20,.55)';x.fillRect(px-1.2,py-(o.small?4:6.5),2.4,o.small?3:5)}};
 tri(E.o,E.s,Math.max(3,nL*2||4));tri(E.s,E.e,Math.max(3,nR*2||4));
 x.fillStyle=tc;const band=(A,B)=>{x.beginPath();x.moveTo(A[0],A[1]-1);x.lineTo(B[0],B[1]-1);x.lineTo(B[0],B[1]-2.2);x.lineTo(A[0],A[1]-2.2);x.fill()};band(E.o,E.s);band(E.s,E.e);
 // telhado de duas águas com frontão
 const ry=ey-(o.small?5:8),hgt=o.small?11:Math.max(14,colH*.42);
 const ov=1.06,Q={o:[cx-(w*ov+d*ov)*TW/4,ry-(w*ov-d*ov)*TH/4],s:[cx-(w*ov-d*ov)*TW/4,ry+(w*ov+d*ov)*TH/4],e:[cx+(w*ov+d*ov)*TW/4,ry+(w*ov-d*ov)*TH/4],n:[cx+(w*ov-d*ov)*TW/4,ry-(w*ov+d*ov)*TH/4]};
 const m1=[(Q.o[0]+Q.n[0])/2,(Q.o[1]+Q.n[1])/2-hgt],m2=[(Q.s[0]+Q.e[0])/2,(Q.s[1]+Q.e[1])/2-hgt];
 x.fillStyle=shade(st.roof,.82);x.beginPath();x.moveTo(...Q.o);x.lineTo(...Q.s);x.lineTo(...m2);x.lineTo(...m1);x.fill();
 x.strokeStyle='rgba(60,20,10,.35)';x.lineWidth=.8;for(let k=1;k<9;k++){const t=k/9;x.beginPath();x.moveTo(Q.o[0]+(Q.s[0]-Q.o[0])*t,Q.o[1]+(Q.s[1]-Q.o[1])*t);x.lineTo(m1[0]+(m2[0]-m1[0])*t,m1[1]+(m2[1]-m1[1])*t);x.stroke()}
 for(let k=1;k<4;k++){const t=k/4;x.beginPath();x.moveTo(Q.o[0]+(m1[0]-Q.o[0])*t,Q.o[1]+(m1[1]-Q.o[1])*t);x.lineTo(Q.s[0]+(m2[0]-Q.s[0])*t,Q.s[1]+(m2[1]-Q.s[1])*t);x.stroke()}
 // frontão (triângulo frontal)
 x.fillStyle=marble;x.beginPath();x.moveTo(...Q.s);x.lineTo(...Q.e);x.lineTo(...m2);x.fill();
 const ins=.18,a1=[Q.s[0]+(m2[0]-Q.s[0])*ins+(Q.e[0]-Q.s[0])*ins*.6,Q.s[1]+(m2[1]-Q.s[1])*ins+(Q.e[1]-Q.s[1])*ins*.6-1],a2=[Q.e[0]+(m2[0]-Q.e[0])*ins-(Q.e[0]-Q.s[0])*ins*.6,Q.e[1]+(m2[1]-Q.e[1])*ins-(Q.e[1]-Q.s[1])*ins*.6-1],a3=[m2[0],m2[1]+hgt*.3];
 x.fillStyle=shade(tc,.85);x.beginPath();x.moveTo(...a1);x.lineTo(...a2);x.lineTo(...a3);x.fill();
 x.fillStyle='rgba(255,255,255,.75)';const mc=[(a1[0]+a2[0]+a3[0])/3,(a1[1]+a2[1]+a3[1])/3];x.beginPath();x.arc(mc[0],mc[1],o.small?1.5:2.6,0,7);x.fill();
 x.strokeStyle=marbleS;x.lineWidth=1.4;x.beginPath();x.moveTo(...Q.s);x.lineTo(...m2);x.lineTo(...Q.e);x.stroke();
 x.strokeStyle=shade(st.roof,.6);x.lineWidth=1.6;x.beginPath();x.moveTo(...m1);x.lineTo(...m2);x.stroke();
 // acrotérios
 if(!o.small){x.fillStyle=o.gold?'#f2c94c':marble;[m2,m1,Q.s,Q.e].forEach((p,i)=>{x.beginPath();x.moveTo(p[0]-2.5,p[1]);x.lineTo(p[0],p[1]-(i<2?7:5));x.lineTo(p[0]+2.5,p[1]);x.fill()})}
 if(o.statue){x.fillStyle='#e9e1cf';x.fillRect(m2[0]-4,m2[1]-4,8,4);x.fillStyle='#f2c94c';x.beginPath();x.moveTo(m2[0]-2,m2[1]-4);x.lineTo(m2[0]-3,m2[1]-14);x.lineTo(m2[0]+3,m2[1]-14);x.lineTo(m2[0]+2,m2[1]-4);x.fill();x.beginPath();x.arc(m2[0],m2[1]-17,2.8,0,7);x.fill();x.strokeStyle='#ffe58a';x.lineWidth=1.4;x.beginPath();x.moveTo(m2[0]+3,m2[1]-12);x.lineTo(m2[0]+8,m2[1]-20);x.lineTo(m2[0]+6,m2[1]-20);x.lineTo(m2[0]+10,m2[1]-27);x.stroke()}
 if(o.altar){const ax=P.s[0]+(P.e[0]-P.s[0])*.5+8,ay=P.s[1]+(P.e[1]-P.s[1])*.5+14;isoBox(x,ax,ay,.32,.32,7,marble,marbleS,marbleD);x.fillStyle='#ff9a2a';x.beginPath();x.moveTo(ax-3,ay-8);x.quadraticCurveTo(ax,ay-20,ax+3,ay-8);x.fill();x.fillStyle='#ffe066';x.beginPath();x.moveTo(ax-1.5,ay-8);x.quadraticCurveTo(ax,ay-14,ax+1.5,ay-8);x.fill()}
 if(o.crates){x.fillStyle='#a0672e';x.fillRect(P.e[0]-14,P.e[1]+2,8,-8);x.fillStyle='#c98a45';x.fillRect(P.e[0]-14,P.e[1]-6,8,2);x.fillStyle='#b5651d';x.beginPath();x.ellipse(P.e[0]-22,P.e[1]+4,3,5,0,0,7);x.fill();x.fillRect(P.e[0]-23,P.e[1]-3,2,3)}}
function bigBld(x,type,civ,cx,cy,s,st,tc,L,Rr){const off=(dx,dy)=>[cx+(dx-dy)*TW/2,cy+(dx+dy)*TH/2];
 const mat=civ==='greg'?'#e9e1cf':civ==='egito'?st.wall:civ==='nord'?'#7a4e2a':'#a8957a',roofc=civ==='greg'?st.roof:civ==='egito'?'#3b6fb6':civ==='nord'?'#4a3a2a':'#2f9e6a';
 if(type==='armory'){if(civ==='greg'){greekTemple(x,cx,cy,s*.8,s*.7,20,3,2,st,tc,{steps:1,small:1,shields:1});return}
  isoBox(x,cx,cy,s*.8,s*.75,20,mat,L(mat),Rr(mat));if(civ==='nord')roofGable(x,isoBox(x,cx,cy-20,s*.85,s*.8,0,'#6b5a3a','#6b5a3a','#6b5a3a'),0,18,shade('#6b5a3a',.85),'#6b5a3a');else roofPyr(x,isoBox(x,cx,cy-20,s*.85,s*.8,0,'#000','#000','#000'),0,14,shade(roofc,.85),roofc);
  x.fillStyle='#495057';x.fillRect(cx+12,cy-2,12,-6);x.fillRect(cx+15,cy-8,6,-3);x.strokeStyle='#cfd4da';x.lineWidth=2;x.beginPath();x.moveTo(cx-20,cy-2);x.lineTo(cx-14,cy-18);x.moveTo(cx-14,cy-2);x.lineTo(cx-8,cy-18);x.stroke();flag(x,cx,cy-46,tc,14);return}
 if(type==='fortress'){const hw=s*.42,wallH=civ==='nord'?24:28;
  const corner=(dx,dy)=>{const[p0,p1]=off(dx,dy);const T=isoBox(x,p0,p1,.9,.9,wallH+24,mat,L(mat),Rr(mat));
   if(civ==='nord')roofPyr(x,isoBox(x,p0,p1-wallH-24,1,1,0,'#000','#000','#000'),0,16,shade(roofc,.8),roofc);else{for(let k=0;k<3;k++){x.fillStyle=shade(mat,1.05);x.fillRect(p0-12+k*9,p1-wallH-30,5,6)}if(civ==='greg'||civ==='egito'){x.fillStyle=roofc;x.beginPath();x.moveTo(p0-11,p1-wallH-28);x.lineTo(p0,p1-wallH-42);x.lineTo(p0+11,p1-wallH-28);x.fill()}}};
  corner(-hw,-hw);corner(hw,-hw);corner(-hw,hw);
  const W=isoBox(x,cx,cy,s*.84,s*.84,wallH,mat,L(mat),Rr(mat));
  if(civ==='nord'){x.fillStyle='#5a3a1c';for(let k=0;k<16;k++){const t=k/15,px=W.o[0]+(W.s[0]-W.o[0])*t,py=W.o[1]+(W.s[1]-W.o[1])*t;x.beginPath();x.moveTo(px-3,py-wallH);x.lineTo(px,py-wallH-6);x.lineTo(px+3,py-wallH);x.fill()}for(let k=0;k<16;k++){const t=k/15,px=W.s[0]+(W.e[0]-W.s[0])*t,py=W.s[1]+(W.e[1]-W.s[1])*t;x.beginPath();x.moveTo(px-3,py-wallH);x.lineTo(px,py-wallH-6);x.lineTo(px+3,py-wallH);x.fill()}}
  else{x.fillStyle=shade(mat,1.06);[[W.o,W.s],[W.s,W.e]].forEach(([A,B])=>{for(let k=0;k<10;k++){const t=(k+.5)/10,px=A[0]+(B[0]-A[0])*t,py=A[1]+(B[1]-A[1])*t;x.fillRect(px-3,py-wallH-5,6,5)}})}
  // portão
  const g=[(W.s[0]+W.e[0])/2,(W.s[1]+W.e[1])/2];x.fillStyle='#2a1a10';x.beginPath();x.moveTo(g[0]-8,g[1]-2);x.lineTo(g[0]+6,g[1]-9);x.lineTo(g[0]+6,g[1]-24);x.quadraticCurveTo(g[0]-1,g[1]-32,g[0]-8,g[1]-17);x.fill();
  // torre central
  const K=isoBox(x,cx,cy-wallH,s*.38,s*.38,40,shade(mat,1.03),L(mat),Rr(mat));if(civ==='nord')roofGable(x,isoBox(x,cx,cy-wallH-40,s*.45,s*.42,0,roofc,roofc,roofc),0,26,shade(roofc,.85),roofc);else if(civ==='azt'){isoBox(x,cx,cy-wallH-40,s*.3,s*.3,10,roofc,L(roofc),Rr(roofc))}else roofPyr(x,isoBox(x,cx,cy-wallH-40,s*.42,s*.42,0,'#000','#000','#000'),0,24,shade(roofc,.8),roofc);
  corner(hw,hw);flag(x,cx,cy-wallH-88,tc,24);return}
 // maravilha
 if(civ==='greg'){greekTemple(x,cx,cy,s*.9,s*.66,74,8,5,st,tc,{steps:4,gold:1,statue:1,altar:1});flag(x,cx-s*TW*.32,cy-60,tc,30);flag(x,cx+s*TW*.32,cy-20,tc,30);
  x.fillStyle='#f2c94c';x.shadowColor='#ffe58a';x.shadowBlur=12;x.beginPath();x.moveTo(cx-8,cy-150);x.lineTo(cx-12,cy-196);x.lineTo(cx+12,cy-196);x.lineTo(cx+8,cy-150);x.fill();x.beginPath();x.arc(cx,cy-203,8,0,7);x.fill();x.shadowBlur=0;return}
 if(civ==='egito'){const P=isoBox(x,cx,cy,s*.98,s*.98,6,'#c9a865','#a88a4f','#b9995a');const top=[cx,cy-190],u=P.up;x.fillStyle='#e3c88a';x.beginPath();x.moveTo(...u(P.o));x.lineTo(...u(P.s));x.lineTo(...top);x.fill();x.fillStyle='#cfb06e';x.beginPath();x.moveTo(...u(P.s));x.lineTo(...u(P.e));x.lineTo(...top);x.fill();
  x.strokeStyle='rgba(120,90,40,.35)';x.lineWidth=1;for(let k=1;k<14;k++){const t=k/14;x.beginPath();x.moveTo(u(P.o)[0]+(top[0]-u(P.o)[0])*t,u(P.o)[1]+(top[1]-u(P.o)[1])*t);x.lineTo(u(P.s)[0]+(top[0]-u(P.s)[0])*t,u(P.s)[1]+(top[1]-u(P.s)[1])*t);x.lineTo(u(P.e)[0]+(top[0]-u(P.e)[0])*t,u(P.e)[1]+(top[1]-u(P.e)[1])*t);x.stroke()}
  x.fillStyle='#f2c94c';x.beginPath();x.moveTo(top[0],top[1]);x.lineTo(top[0]-12,top[1]+18);x.lineTo(top[0],top[1]+26);x.lineTo(top[0]+12,top[1]+18);x.fill();
  [[-1,1],[1,-1]].forEach(([a,b])=>{const[px,py]=off(a*s*.5+.2,b*s*.5+.2+1.4);x.fillStyle='#f2e3b0';x.beginPath();x.moveTo(px-4,py);x.lineTo(px-2,py-60);x.lineTo(px+2,py-60);x.lineTo(px+4,py);x.fill();x.fillStyle='#d4a72c';x.beginPath();x.moveTo(px-2,py-60);x.lineTo(px,py-66);x.lineTo(px+2,py-60);x.fill()});flag(x,cx,cy-196,tc,20);return}
 if(civ==='nord'){let y=cy;const tiers=[[.9,30],[.68,26],[.48,24],[.3,22]];tiers.forEach(([k,hh],i)=>{isoBox(x,cx,y,s*k,s*k,hh,'#7a4e2a',shade('#7a4e2a',.78),shade('#7a4e2a',.9));y-=hh;roofPyr(x,isoBox(x,cx,y,s*k*1.08,s*k*1.08,0,'#000','#000','#000'),0,i===3?40:18,'#3a2a1a','#4a3a2a');
   x.strokeStyle='#c9a24a';x.lineWidth=2.5;const P=[cx+s*k*TW*.27,y+4];x.beginPath();x.moveTo(P[0],P[1]);x.quadraticCurveTo(P[0]+12,P[1]-10,P[0]+8,P[1]-18);x.stroke();y-=(i===3?0:8)});
  x.fillStyle='#f2c94c';x.beginPath();x.arc(cx,y-44,5,0,7);x.fill();flag(x,cx+30,cy-40,tc,26);return}
 {let y=cy;for(let i=0;i<7;i++){const k=s*(1-i*.11);isoBox(x,cx,y,k,k,16,shade(mat,1+i*.015),L(mat),Rr(mat));y-=16}
  x.fillStyle='#8a7a5a';const st2=off(0,s*.5);x.fillRect(cx-6,cy+s*TH*.25,12,-112);x.fillStyle='#e0b33a';for(let k=0;k<7;k++)x.fillRect(cx-s*TW*.45*(1-k*.11),cy-k*16-2,s*TW*.9*(1-k*.11),2);
  const T=isoBox(x,cx,y,s*.26,s*.26,26,roofc,L(roofc),Rr(roofc));roofPyr(x,isoBox(x,cx,y-26,s*.3,s*.3,0,'#000','#000','#000'),0,20,shade('#e0b33a',.85),'#e0b33a');
  x.fillStyle='#ff8a2a';x.beginPath();x.moveTo(cx-6,y-50);x.quadraticCurveTo(cx,y-70,cx+6,y-50);x.fill();flag(x,cx+16,y-36,tc,22)}}
/* ===== arquitetura por civilização (egípcia, nórdica, asteca) ===== */
const lerp2=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function poly(x,c,...p){x.fillStyle=c;x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.closePath();x.fill()}
function isoPts(cx,cy,w,d){return{n:[cx+(w-d)*TW/4,cy-(w+d)*TH/4],e:[cx+(w+d)*TW/4,cy+(w-d)*TH/4],s:[cx-(w-d)*TW/4,cy+(w+d)*TH/4],o:[cx-(w+d)*TW/4,cy-(w-d)*TH/4]}}
let BTEX='';
function taper(x,cx,cy,w,d,h,k,c,cl,cr){const S=taper0(x,cx,cy,w,d,h,k,c,cl,cr);if(h>5)texFaces(x,S,BTEX);return S}
function texFaces(x,S,kind){const n=Math.max(1,Math.round(S.h/(kind==='stone'?7:5)));
 for(const side of[0,1]){const f=side?fR:fL;
  if(kind==='brick'||kind==='stone'){x.strokeStyle=kind==='stone'?'rgba(60,45,25,.22)':'rgba(90,60,25,.2)';x.lineWidth=.6;for(let i=1;i<n;i++){const v=i/n,a=f(S,0,v),b=f(S,1,v);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
   const cols=Math.max(2,Math.round(hyp(S.B.s[0]-S.B.o[0],S.B.s[1]-S.B.o[1])/(kind==='stone'?12:9)));for(let i=0;i<n;i++)for(let j=1;j<cols;j++){const u=(j+(i%2)*.5)/cols;if(u>=1)continue;const a=f(S,u,i/n),b=f(S,u,(i+1)/n);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
   for(let k=0;k<n*cols*.6;k++){const u=h2(k,side,n)*1,v=h2(k,side+7,n)*1,p=f(S,u,v);x.fillStyle=k%2?'rgba(255,255,255,.12)':'rgba(0,0,0,.1)';x.fillRect(p[0],p[1],1.2,1.2)}}
  else if(kind==='wood'){x.strokeStyle='rgba(20,10,4,.28)';x.lineWidth=.6;const m=Math.max(3,Math.round(hyp(S.B.s[0]-S.B.o[0],S.B.s[1]-S.B.o[1])/4));for(let j=1;j<m;j++){const a=f(S,j/m,0),b=f(S,j/m,1);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}}
  // oclusão na base
  const a0=f(S,0,0),a1=f(S,1,0),b0=f(S,0,.22),b1=f(S,1,.22);const g=x.createLinearGradient(0,(a0[1]+a1[1])/2,0,(b0[1]+b1[1])/2);g.addColorStop(0,'rgba(0,0,0,.28)');g.addColorStop(1,'rgba(0,0,0,0)');poly(x,g,a0,a1,b1,b0)}
 x.strokeStyle='rgba(255,250,235,.35)';x.lineWidth=.8;x.beginPath();x.moveTo(S.T.o[0],S.T.o[1]);x.lineTo(S.T.s[0],S.T.s[1]);x.lineTo(S.T.e[0],S.T.e[1]);x.stroke();x.strokeStyle='rgba(255,250,235,.18)';x.beginPath();x.moveTo(S.B.s[0],S.B.s[1]);x.lineTo(S.T.s[0],S.T.s[1]);x.stroke()}
function taper0(x,cx,cy,w,d,h,k,c,cl,cr){const B=isoPts(cx,cy,w,d),T=isoPts(cx,cy-h,w*k,d*k);poly(x,cl||shade(c,.76),B.o,B.s,T.s,T.o);poly(x,cr||shade(c,.9),B.s,B.e,T.e,T.s);poly(x,c,T.n,T.e,T.s,T.o);return{B,T,h}}
const fL=(S,u,v)=>lerp2(lerp2(S.B.o,S.B.s,u),lerp2(S.T.o,S.T.s,u),v);
const fR=(S,u,v)=>lerp2(lerp2(S.B.s,S.B.e,u),lerp2(S.T.s,S.T.e,u),v);
function faceRect(x,S,side,u0,u1,v0,v1,c){const f=side?fR:fL;poly(x,c,f(S,u0,v0),f(S,u1,v0),f(S,u1,v1),f(S,u0,v1))}
function faceLine(x,S,side,u0,v0,u1,v1,c,w){const f=side?fR:fL,a=f(S,u0,v0),b=f(S,u1,v1);x.strokeStyle=c;x.lineWidth=w||1;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
function faceBand(x,S,v0,v1,c){faceRect(x,S,0,0,1,v0,v1,shade(c,.8));faceRect(x,S,1,0,1,v0,v1,c)}
function door(x,S,side,u,w,h,c){const f=side?fR:fL;const a=f(S,u-w/2,0),b=f(S,u+w/2,0),c1=f(S,u+w/2,h),c2=f(S,u-w/2,h),top=f(S,u,h*1.18);x.fillStyle=c||'#2a1a10';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(c1[0],c1[1]);x.quadraticCurveTo(top[0],top[1],c2[0],c2[1]);x.closePath();x.fill()}
function gableOn(x,T,peak,c1,c2,c3){const m1=lerp2(T.o,T.n,.5),m2=lerp2(T.s,T.e,.5);m1[1]-=peak;m2[1]-=peak;poly(x,c3||shade(c2,1.08),T.n,T.e,m2,m1);poly(x,c1,T.o,T.s,m2,m1);poly(x,c2,T.s,T.e,m2);return{m1,m2}}
function pyrOn(x,T,peak,c1,c2){const t=lerp2(T.n,T.s,.5);t[1]-=peak;poly(x,c1,T.o,T.s,t);poly(x,c2,T.s,T.e,t);return t}
function dragonHead(x,p,dir,c){x.strokeStyle=c||'#c9a24a';x.lineWidth=2.4;x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[0]+dir*8,p[1]-4,p[0]+dir*6,p[1]-12);x.stroke();x.fillStyle=c||'#c9a24a';x.beginPath();x.moveTo(p[0]+dir*5,p[1]-12);x.lineTo(p[0]+dir*12,p[1]-13);x.lineTo(p[0]+dir*6,p[1]-16);x.fill()}
function obelisk(x,px,py,h,c,tip){poly(x,c,[px-4,py],[px-2.5,py-h],[px,py-h],[px,py+1]);poly(x,shade(c,.8),[px,py+1],[px,py-h],[px+2.5,py-h],[px+4,py]);poly(x,tip||'#d4a72c',[px-2.5,py-h],[px,py-h-6],[px+2.5,py-h])}
function torch(x,px,py){x.fillStyle='#5a3a1c';x.fillRect(px-1,py-14,2,14);x.fillStyle='#ff8a2a';x.beginPath();x.moveTo(px-3,py-14);x.quadraticCurveTo(px,py-24,px+3,py-14);x.fill();x.fillStyle='#ffe066';x.beginPath();x.moveTo(px-1.4,py-14);x.quadraticCurveTo(px,py-19,px+1.4,py-14);x.fill()}
function stairsR(x,S0,S1,w,steps,c){// escadaria do meio da face direita da base (S0) até o topo (S1)
 const b0=fR(S0,.5-w,0),b1=fR(S0,.5+w,0),t1=lerp2(S1.T.s,S1.T.e,.5+w*.7),t0=lerp2(S1.T.s,S1.T.e,.5-w*.7);
 poly(x,shade(c,.7),lerp2(b0,b1,-.25),b0,t0,lerp2(t0,t1,-.25));poly(x,shade(c,.85),b1,lerp2(b0,b1,1.25),lerp2(t0,t1,1.25),t1);poly(x,c,b0,b1,t1,t0);
 x.strokeStyle=shade(c,.72);x.lineWidth=1;for(let i=1;i<steps;i++){const t=i/steps,a=lerp2(b0,t0,t),b=lerp2(b1,t1,t);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}return{b0,b1,t0,t1}}
function shield(x,px,py,c,tc){x.fillStyle=c;x.beginPath();x.arc(px,py,4.5,0,7);x.fill();x.fillStyle=tc;x.beginPath();x.arc(px,py,2,0,7);x.fill()}

function egyBld(x,type,cx,cy,s,tc){BTEX='brick';try{egyBld0(x,type,cx,cy,s,tc)}finally{BTEX=''}}
function egyBld0(x,type,cx,cy,s,tc){const SA='#dcbc80',LT='#ecd6a6',BL='#3b6fb6',GO='#d4a72c',RD='#b5523b',k=s*.84;
 const cornice=(S,c)=>{const T=S.T,o=isoPts((T.n[0]+T.s[0])/2,(T.n[1]+T.s[1])/2,0,0);faceBand(x,S,.86,1,c||BL)};
 if(type==='house'){const S=taper(x,cx,cy,k,k*.85,20,.9,SA);faceBand(x,S,.85,1,LT);door(x,S,1,.55,.2,.62);faceRect(x,S,0,.3,.45,.45,.7,'#3a2a1a');
  const P=taper(x,(S.T.n[0]+S.T.s[0])/2,(S.T.n[1]+S.T.s[1])/2,k*.95*.9,k*.5,3,1,LT);
  x.fillStyle='#7a8a3a';poly(x,'#8a6a3a',fR(S,.05,.9),fR(S,.35,.9),lerp2(fR(S,.35,.9),[fR(S,.35,.9)[0]+8,fR(S,.35,.9)[1]+6],1),lerp2(fR(S,.05,.9),[fR(S,.05,.9)[0]+8,fR(S,.05,.9)[1]+6],1));
  x.fillStyle='#b5713b';x.beginPath();x.ellipse(S.B.e[0]-10,S.B.e[1]-5,4,5,0,0,7);x.fill();x.fillStyle='#2f9e44';x.beginPath();x.arc(S.T.n[0],S.T.n[1]-6,6,0,7);x.arc(S.T.n[0]+6,S.T.n[1]-3,5,0,7);x.fill()}
 else if(type==='store'){const S=taper(x,cx,cy,k,k,14,.92,SA);faceBand(x,S,.8,1,BL);door(x,S,1,.3,.22,.7);
  [[.15,-.15],[-.05,.15],[.25,.2]].forEach(([a,b],i)=>{const px=cx+a*TW*s*.5,py=cy-14+b*TH*s*.5-4;x.fillStyle=shade('#d8b878',1-i*.04);x.fillRect(px-9,py-18,18,18);x.fillStyle=shade('#d8b878',.8);x.fillRect(px+2,py-18,7,18);x.fillStyle='#ecd6a6';x.beginPath();x.ellipse(px,py-18,9,9,0,Math.PI,0);x.fill()});flag(x,S.T.n[0],S.T.n[1],tc,16)}
 else if(type==='barracks'){const W=taper(x,cx,cy,k,k*.85,22,.92,SA);faceBand(x,W,.84,1,BL);
  const pyl=(u)=>{const p=fR(W,u,0);const S=taper(x,p[0],p[1]+2,.62,.62,62,.72,LT);faceBand(x,S,.9,1,BL);faceRect(x,S,1,.2,.8,.5,.75,RD);return S};
  const A=pyl(.2);door(x,W,1,.5,.26,.75);const B2=pyl(.8);flag(x,A.T.n[0],A.T.n[1],tc,20);flag(x,B2.T.n[0],B2.T.n[1],tc,20);
  for(let i=0;i<3;i++){const p=fL(W,.25+i*.25,.4);shield(x,p[0],p[1],'#a0672e',tc)}}
 else if(type==='temple'){const plat=taper(x,cx,cy,k,k,8,.96,'#c9a865');const S=taper(x,cx+4,cy-8,k*.72,k*.6,30,.95,SA);faceBand(x,S,.82,1,BL);
  for(let i=0;i<5;i++){const a=fR(S,.12+i*.19,0),b=fR(S,.12+i*.19,.82);x.fillStyle=LT;x.fillRect(a[0]-2.5,b[1],5,a[1]-b[1]);x.fillStyle=GO;x.fillRect(b[0]-3.5,b[1]-1,7,3)}
  const p1=fR(plat,.08,0),p2=fR(plat,.92,0);const pyA=taper(x,p1[0]+6,p1[1]-10,.7,.5,58,.7,LT),pyB=taper(x,p2[0]-8,p2[1]-4,.7,.5,58,.7,LT);faceBand(x,pyA,.9,1,BL);faceBand(x,pyB,.9,1,BL);faceRect(x,pyA,1,.25,.75,.45,.7,RD);faceRect(x,pyB,1,.25,.75,.45,.7,RD);
  obelisk(x,plat.B.o[0]+16,plat.B.o[1]+4,46,'#f2e3b0');obelisk(x,plat.B.e[0]-12,plat.B.e[1]-4,46,'#f2e3b0');torch(x,plat.B.s[0]-10,plat.B.s[1]-2);torch(x,plat.B.s[0]+12,plat.B.s[1]-4);
  x.fillStyle=GO;x.beginPath();x.arc((S.T.n[0]+S.T.s[0])/2,(S.T.n[1]+S.T.s[1])/2-10,6,0,7);x.fill();flag(x,pyA.T.n[0],pyA.T.n[1],tc,18)}
 else if(type==='tower'){const S=taper(x,cx,cy,1.05,1.05,74,.7,SA);faceBand(x,S,.88,1,BL);faceBand(x,S,.5,.54,GO);faceRect(x,S,0,.4,.6,.6,.72,'#2a1a10');faceRect(x,S,1,.4,.6,.6,.72,'#2a1a10');door(x,S,1,.5,.3,.25);
  const c=lerp2(S.T.n,S.T.s,.5);torch(x,c[0],c[1]+4);flag(x,c[0]+8,c[1]+2,tc,18)}
 else if(type==='tc'){const plat=taper(x,cx,cy,k,k,8,.97,'#c9a865');const M=taper(x,cx+2,cy-8,k*.78,k*.7,34,.9,SA);faceBand(x,M,.84,1,BL);faceBand(x,M,.4,.45,GO);
  door(x,M,1,.5,.18,.62);const top=taper(x,(M.T.n[0]+M.T.s[0])/2,(M.T.n[1]+M.T.s[1])/2+2,k*.45,k*.4,22,.9,LT);faceBand(x,top,.82,1,BL);
  const pA=fR(M,.16,0),pB=fR(M,.84,0);const A=taper(x,pA[0],pA[1]+3,.6,.6,70,.7,LT),B2=taper(x,pB[0],pB[1]+3,.6,.6,70,.7,LT);[A,B2].forEach(S=>{faceBand(x,S,.9,1,BL);faceRect(x,S,1,.2,.8,.55,.78,RD);flag(x,S.T.n[0],S.T.n[1],tc,24)});
  obelisk(x,plat.B.o[0]+18,plat.B.o[1]+2,56,'#f2e3b0');torch(x,plat.B.s[0]-14,plat.B.s[1]-2);torch(x,plat.B.s[0]+16,plat.B.s[1]-4);
  x.fillStyle=GO;const c=lerp2(top.T.n,top.T.s,.5);x.beginPath();x.moveTo(c[0]-7,c[1]);x.lineTo(c[0],c[1]-12);x.lineTo(c[0]+7,c[1]);x.fill()}}

function nordBld(x,type,cx,cy,s,tc){BTEX='wood';try{nordBld0(x,type,cx,cy,s,tc)}finally{BTEX=''}}
function nordBld0(x,type,cx,cy,s,tc){const WD='#5a3a20',BM='#2e1d0e',TH2='#6a5638',SH='#4a3a2a',ST='#8a8780',k=s*.86;
 const beams=(S,n)=>{for(const side of[0,1]){for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n;faceLine(x,S,side,u0,0,u1,1,BM,1.6);faceLine(x,S,side,u0,1,u1,0,BM,1.6);faceLine(x,S,side,u0,0,u0,1,BM,2)}faceLine(x,S,side,0,1,1,1,BM,2.2);faceLine(x,S,side,0,.02,1,.02,BM,2)}};
 const found=(w,d)=>taper(x,cx,cy,w,d,5,1,ST);
 const roof=(S,over,peak,c)=>{const T=isoPts(lerp2(S.T.n,S.T.s,.5)[0],lerp2(S.T.n,S.T.s,.5)[1],0,0);return null};
 const longRoof=(S,w,d,peak,c)=>{const ctr=lerp2(S.T.n,S.T.s,.5);const T=isoPts(ctr[0],ctr[1],w,d);const g=gableOn(x,T,peak,shade(c,.82),shade(c,.68),c);
  x.strokeStyle=shade(c,.6);x.lineWidth=1;for(let i=1;i<7;i++){const t=i/7,a=lerp2(T.o,g.m1,t),b=lerp2(T.s,g.m2,t);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
  x.strokeStyle=BM;x.lineWidth=2;x.beginPath();x.moveTo(g.m1[0],g.m1[1]);x.lineTo(g.m2[0],g.m2[1]);x.stroke();return g};
 if(type==='house'){found(k,k*.7);const S=taper(x,cx,cy-5,k*.95,k*.62,16,1,WD);beams(S,3);door(x,S,1,.5,.28,.75,'#1e120a');const g=longRoof(S,k*1.08,k*.78,26,TH2);
  x.fillStyle='rgba(200,200,200,.5)';x.beginPath();x.arc(g.m1[0]+6,g.m1[1]-8,4,0,7);x.arc(g.m1[0]+9,g.m1[1]-15,5,0,7);x.fill()}
 else if(type==='store'){found(k,k);const S=taper(x,cx,cy-5,k*.9,k*.9,16,1,'#6e4526');for(const side of[0,1])for(let i=1;i<6;i++)faceLine(x,S,side,0,i/6,1,i/6,'#3a2410',1.2);door(x,S,1,.5,.32,.8,'#1e120a');longRoof(S,k*1.05,k*1.05,22,SH);
  [[-.2,.3],[.05,.42]].forEach(([a,b])=>{const px=cx+a*TW*s*.5-18,py=cy+b*TH*s*.5;x.fillStyle='#8a5a32';x.beginPath();x.ellipse(px,py-6,5,6,0,0,7);x.fill();x.strokeStyle='#3a2410';x.beginPath();x.moveTo(px-5,py-8);x.lineTo(px+5,py-8);x.moveTo(px-5,py-4);x.lineTo(px+5,py-4);x.stroke()})}
 else if(type==='barracks'){found(k,k*.8);const S=taper(x,cx,cy-5,k*.95,k*.7,24,1,WD);beams(S,4);door(x,S,1,.5,.24,.7,'#1e120a');for(let i=0;i<5;i++){const p=fL(S,.1+i*.2,.45);shield(x,p[0],p[1],i%2?'#c9a24a':'#e9dcc0',tc)}
  const g=longRoof(S,k*1.1,k*.85,34,SH);dragonHead(x,g.m2,1);dragonHead(x,g.m1,-1);flag(x,S.B.e[0]-6,S.B.e[1]-4,tc,40)}
 else if(type==='temple'){found(k,k);let S=taper(x,cx,cy-5,k*.7,k*.7,26,1,WD);beams(S,3);door(x,S,1,.5,.3,.7,'#1e120a');
  let ctr=lerp2(S.T.n,S.T.s,.5),T=isoPts(ctr[0],ctr[1],k*.92,k*.92);pyrOn(x,T,22,shade(SH,.85),SH);
  [[.5,18,16],[.34,14,26]].forEach(([w,h,pk],i)=>{const c=[ctr[0],ctr[1]-14-i*24];const S2=taper(x,c[0],c[1],k*w,k*w,h,1,WD);beams(S2,2);const t2=isoPts(lerp2(S2.T.n,S2.T.s,.5)[0],lerp2(S2.T.n,S2.T.s,.5)[1],k*w*1.35,k*w*1.35);const tp=pyrOn(x,t2,pk,shade(SH,.85),SH);ctr=[c[0],c[1]];if(i===1){x.strokeStyle='#c9a24a';x.lineWidth=2;x.beginPath();x.moveTo(tp[0],tp[1]);x.lineTo(tp[0],tp[1]-10);x.moveTo(tp[0]-4,tp[1]-6);x.lineTo(tp[0]+4,tp[1]-6);x.stroke()}
   dragonHead(x,t2.e,1);dragonHead(x,t2.o,-1)});flag(x,S.B.e[0]-4,S.B.e[1]-4,tc,30)}
 else if(type==='tower'){const legs=[[-.35,-.35],[.35,-.35],[-.35,.35],[.35,.35]];x.strokeStyle=BM;x.lineWidth=3;legs.forEach(([a,b])=>{const px=cx+(a-b)*TW/2,py=cy+(a+b)*TH/2;x.beginPath();x.moveTo(px,py);x.lineTo(cx+(a-b)*TW/2*.7,cy-48+(a+b)*TH/2*.7);x.stroke()});
  x.lineWidth=1.5;x.beginPath();x.moveTo(cx-TW*.35,cy-4);x.lineTo(cx+TW*.25,cy-40);x.moveTo(cx+TW*.35,cy-4);x.lineTo(cx-TW*.25,cy-40);x.stroke();
  const S=taper(x,cx,cy-48,1,1,18,1,WD);beams(S,2);const t=isoPts(lerp2(S.T.n,S.T.s,.5)[0],lerp2(S.T.n,S.T.s,.5)[1],1.35,1.35);const tp=pyrOn(x,t,30,shade(SH,.85),SH);flag(x,tp[0],tp[1],tc,14)}
 else if(type==='tc'){found(k,k*.85);const S=taper(x,cx,cy-5,k*.95,k*.7,32,1,WD);beams(S,4);door(x,S,1,.5,.22,.72,'#1e120a');faceRect(x,S,1,.38,.62,.72,.8,'#c9a24a');
  for(let i=0;i<4;i++){const p=fL(S,.14+i*.24,.42);shield(x,p[0],p[1],i%2?tc:'#e9dcc0','#c9a24a')}
  const g=longRoof(S,k*1.12,k*.86,46,TH2);dragonHead(x,g.m2,1);dragonHead(x,g.m1,-1);
  const side=taper(x,S.B.o[0]+14,S.B.o[1]+10,.8,.8,14,1,'#6e4526');beams(side,1);pyrOn(x,isoPts(lerp2(side.T.n,side.T.s,.5)[0],lerp2(side.T.n,side.T.s,.5)[1],1.05,1.05),16,shade(SH,.85),SH);
  torch(x,S.B.s[0]-12,S.B.s[1]+2);torch(x,S.B.e[0]-8,S.B.e[1]+2);flag(x,g.m1[0]+20,g.m1[1]+12,tc,30);flag(x,S.B.e[0]-4,S.B.e[1]-2,tc,40)}}

function aztBld(x,type,cx,cy,s,tc){BTEX='stone';try{aztBld0(x,type,cx,cy,s,tc)}finally{BTEX=''}}
function aztBld0(x,type,cx,cy,s,tc){const SN='#bfae8e',WH='#eee3cc',JD='#2f9e6a',GO='#e0b33a',RD='#b5523b',STR='#c9a45a',k=s*.86;
 const tiers=(n,w,h,shr)=>{let S0=null,S=null;for(let i=0;i<n;i++){const ww=w*(1-i*shr);const f=1+i*.03;S=taper(x,cx,cy-i*h,ww,ww,h,.96,shade(SN,f),shade(SN,.74*f),shade(SN,.88*f));faceBand(x,S,.78,1,i%2?JD:GO);if(!S0)S0=S}return{S0,S}};
 const shrine=(S,w,h,c)=>{const ctr=lerp2(S.T.n,S.T.s,.5);const T=taper(x,ctr[0],ctr[1],w,w,h,1,WH);faceBand(x,T,.8,1,c);door(x,T,1,.5,.36,.6,'#1a120a');const t=isoPts(lerp2(T.T.n,T.T.s,.5)[0],lerp2(T.T.n,T.T.s,.5)[1],w*1.1,w*1.1);return{T,top:pyrOn(x,t,12,shade(c,.8),c)}};
 const serpent=(p)=>{x.fillStyle=JD;x.beginPath();x.ellipse(p[0],p[1]-4,5,4,0,0,7);x.fill();x.fillStyle=GO;x.fillRect(p[0]+2,p[1]-6,2,2);x.fillStyle=RD;x.fillRect(p[0]+4,p[1]-3,4,1.5)};
 if(type==='house'){const S=taper(x,cx,cy,k*.85,k*.8,18,1,WH);faceBand(x,S,0,.16,RD);faceBand(x,S,.85,1,JD);door(x,S,1,.5,.26,.6,'#3a2410');
  const t=isoPts(lerp2(S.T.n,S.T.s,.5)[0],lerp2(S.T.n,S.T.s,.5)[1],k*1,k*.95);const tp=pyrOn(x,t,26,shade(STR,.82),STR);x.strokeStyle=shade(STR,.65);x.lineWidth=1;for(let i=1;i<6;i++){const a=lerp2(t.o,t.s,i/6),b=lerp2(t.s,t.e,i/6);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(tp[0],tp[1]);x.moveTo(b[0],b[1]);x.lineTo(tp[0],tp[1]);x.stroke()}
  x.fillStyle='#b5713b';x.beginPath();x.ellipse(S.B.e[0]-10,S.B.e[1]-4,4,5,0,0,7);x.fill()}
 else if(type==='store'){const P=taper(x,cx,cy,k,k,8,.95,SN);faceBand(x,P,.7,1,JD);const S=taper(x,cx+4,cy-8,k*.6,k*.6,14,1,WH);faceBand(x,S,.8,1,RD);door(x,S,1,.5,.3,.65,'#3a2410');
  for(let i=0;i<3;i++){const p=fL(P,.2+i*.3,1);x.fillStyle='#b5713b';x.beginPath();x.ellipse(p[0]+4,p[1]-6,5,6,0,0,7);x.fill();x.fillStyle='#e3c088';x.fillRect(p[0]+1,p[1]-12,6,2)}flag(x,S.T.n[0],S.T.n[1],tc,16)}
 else if(type==='barracks'){const{S0,S}=tiers(2,k,10,.12);stairsR(x,S0,S,.13,6,'#d8cab0');const B=shrine(S,k*.5,20,JD);
  const c=lerp2(B.T.T.n,B.T.T.s,.5);x.fillStyle=GO;x.beginPath();x.arc(c[0],c[1]+14,5,0,7);x.fill();x.fillStyle=tc;x.beginPath();x.arc(c[0],c[1]+14,2.5,0,7);x.fill();
  [S0.B.o,S0.B.e].forEach((p,i)=>{x.fillStyle='#8a6a3a';x.fillRect(p[0]+(i?-8:6),p[1]-24,2,24);x.fillStyle=GO;x.beginPath();x.moveTo(p[0]+(i?-7:7),p[1]-30);x.lineTo(p[0]+(i?-11:3),p[1]-24);x.lineTo(p[0]+(i?-3:11),p[1]-24);x.fill()});flag(x,B.top[0],B.top[1],tc,16)}
 else if(type==='temple'){const{S0,S}=tiers(5,k,13,.13);const st=stairsR(x,S0,S,.11,14,'#e2d6be');serpent(st.b0);serpent(st.b1);
  const ctr=lerp2(S.T.n,S.T.s,.5),w=k*.22;const A=taper(x,ctr[0]-w*TW*.3,ctr[1]-w*TH*.3,w,w,18,1,WH),B=taper(x,ctr[0]+w*TW*.3,ctr[1]+w*TH*.3-2,w,w,18,1,WH);
  [[A,RD],[B,'#3b6fb6']].forEach(([T,c])=>{faceBand(x,T,.75,1,c);door(x,T,1,.5,.4,.55,'#1a120a');const tp=pyrOn(x,isoPts(lerp2(T.T.n,T.T.s,.5)[0],lerp2(T.T.n,T.T.s,.5)[1],w*1.15,w*1.15),12,shade(c,.8),c);x.fillStyle=GO;x.fillRect(tp[0]-1,tp[1]-6,2,6)});
  torch(x,S0.B.s[0]-12,S0.B.s[1]-2);torch(x,S0.B.s[0]+12,S0.B.s[1]-4);flag(x,A.T.n[0],A.T.n[1]-10,tc,20)}
 else if(type==='tower'){const S=taper(x,cx,cy,1,1,60,.9,SN);faceBand(x,S,.25,.3,JD);faceBand(x,S,.86,1,GO);door(x,S,1,.5,.32,.22,'#2a1a10');
  const t=S.T;for(const[a,b]of[[t.o,t.s],[t.s,t.e]])for(let i=0;i<4;i++){const p=lerp2(a,b,(i+.5)/4);x.fillStyle=JD;x.fillRect(p[0]-3,p[1]-7,6,7);x.fillStyle=shade(JD,.75);x.fillRect(p[0]-3,p[1]-9,6,2)}
  const c=lerp2(t.n,t.s,.5);brazier(x,c[0],c[1]+2);flag(x,c[0]+10,c[1],tc,18)}
 else if(type==='tc'){const{S0,S}=tiers(3,k,13,.18);const st=stairsR(x,S0,S,.12,9,'#e2d6be');serpent(st.b0);serpent(st.b1);const B=shrine(S,k*.36,22,JD);
  x.fillStyle=GO;x.beginPath();x.arc(B.top[0],B.top[1]-3,3,0,7);x.fill();[S0.B.o,S0.B.e].forEach(p=>torch(x,p[0]+(p===S0.B.o?10:-10),p[1]-2));
  flag(x,S0.B.o[0]+18,S0.B.o[1]-6,tc,34);flag(x,S0.B.e[0]-18,S0.B.e[1]-6,tc,34)}}

function greekTower(x,cx,cy,st,tc){const marble='#f2ece0',S='#c4b9a3',D='#d8cfbd';isoBox(x,cx,cy,1.2,1.2,5,marble,S,D);const T=isoBox(x,cx,cy-5,.95,.95,66,D,shade(D,.82),shade(D,.93));
 x.strokeStyle='rgba(120,105,80,.3)';x.lineWidth=.7;for(let k=1;k<11;k++){x.beginPath();x.moveTo(T.o[0],T.o[1]-k*6-5);x.lineTo(T.s[0],T.s[1]-k*6-5);x.lineTo(T.e[0],T.e[1]-k*6-5);x.stroke()}
 x.fillStyle='#2a1a10';[[T.o,T.s,.5],[T.s,T.e,.5]].forEach(([A,B,t])=>{x.fillRect(A[0]+(B[0]-A[0])*t-1.5,A[1]+(B[1]-A[1])*t-50,3,9)});
 const top=isoBox(x,cx,cy-71,1.2,1.2,6,st.trim,shade(st.trim,.78),shade(st.trim,.9));
 for(let k=0;k<5;k++){const t=k/4;[[top.o,top.s],[top.s,top.e]].forEach(([A,B])=>{const px=A[0]+(B[0]-A[0])*t,py=A[1]+(B[1]-A[1])*t-6;x.fillStyle=marble;x.fillRect(px-2,py-5,4,5)})}
 const g=x.createLinearGradient(cx-8,0,cx+8,0);g.addColorStop(0,'#c9bfab');g.addColorStop(.4,'#fff');g.addColorStop(1,'#b9ad96');x.fillStyle=g;for(const dx of[-7,7])x.fillRect(cx+dx-1.6,cy-96,3.2,18);
 x.fillStyle=st.roof;x.beginPath();x.moveTo(cx-12,cy-95);x.lineTo(cx,cy-110);x.lineTo(cx+12,cy-95);x.fill();x.fillStyle=shade(st.roof,.8);x.beginPath();x.moveTo(cx-12,cy-95);x.lineTo(cx,cy-110);x.lineTo(cx,cy-92);x.fill();flag(x,cx,cy-110,tc,16)}
function brazier(x,px,py){x.fillStyle='#8a6a3a';x.fillRect(px-1,py-12,2,12);x.fillStyle='#c9a24a';x.beginPath();x.ellipse(px,py-12,4,2,0,0,7);x.fill();x.fillStyle='#ff8a2a';x.beginPath();x.moveTo(px-3,py-13);x.quadraticCurveTo(px,py-24,px+3,py-13);x.fill();x.fillStyle='#ffe066';x.beginPath();x.moveTo(px-1.5,py-13);x.quadraticCurveTo(px,py-19,px+1.5,py-13);x.fill()}


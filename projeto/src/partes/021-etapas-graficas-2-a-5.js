// ================= ETAPA GRÁFICA 2 — TERRENO E AMBIENTE (RTS clássico, custo por quadro ~zero) =================
// Tudo aqui é "assado" nos blocos de terreno já existentes (TCH/chunkDetail): é desenhado uma vez quando o bloco entra na tela
// e depois reaproveitado. Nada aqui lê ou altera regras, IA, economia ou rede.
//  • chão de floresta: sombra de copa, folhas caídas, samambaias, galhos e cogumelos sob os bosques (sem flores no meio da mata)
//  • transições: tufos secos e pedrinhas na borda entre grama e areia/terra/rocha
//  • prados: flores em manchas naturais em vez de espalhadas por igual
//  • Krikwal: tufos e pedras com geada (sem pontinhos escuros sobre a neve) e chão de agulhas sob os pinheiros
//  • sombras de nuvens lentas (só no perfil Alta do PC; desligadas no Leve e no Mobile)
var FDM=null;
function fdBuild(){const A=new Float32Array(N*N),M=G.map;
 for(const r of G.res){if(r.k!=='tree')continue;const t0=M.tile[(r.y|0)*N+(r.x|0)];if(t0===5||t0===3)continue;
  const x0=Math.floor(r.x-2),x1=Math.ceil(r.x+2),y0=Math.floor(r.y-2),y1=Math.ceil(r.y+2);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(x<0||y<0||x>=N||y>=N)continue;const d=Math.hypot(x+.5-r.x,y+.5-r.y);if(d<2)A[y*N+x]+=1-d/2}}
 for(let i=0;i<N*N;i++){const t=M.tile[i];A[i]=(t===4||t===9||t===5||t===3||t===6)?0:Math.min(1,A[i]/2.4)}
 blurMask(A,1);A.m=M;FDM=A;return A}
let FFSTAMPS=null;
function fstamps(){if(FFSTAMPS)return FFSTAMPS;const S=2,mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w*S;c.height=h*S;const x=c.getContext('2d');x.scale(S,S);f(x,w,h);return{c,w,h}};
 const tuft=(cols,n,hgt)=>(x,w,h)=>{const bx=w/2,by=h-2;x.fillStyle='rgba(30,40,50,.18)';x.beginPath();x.ellipse(bx+1.4,by+.4,w*.3,1.2,0,0,7);x.fill();x.lineCap='round';
  for(let i=0;i<n;i++){const a=-1.1+i*(2.2/(n-1)),L=hgt*(.6+.4*Math.sin(i*1.9+1)),tx=bx+Math.sin(a)*L*.55,ty=by-Math.cos(a)*L;
   x.strokeStyle=cols[2];x.lineWidth=1.5;x.beginPath();x.moveTo(bx+(i-n/2)*.5,by);x.quadraticCurveTo(bx+Math.sin(a)*L*.2,by-L*.6,tx,ty);x.stroke();x.strokeStyle=i%2?cols[0]:cols[1];x.lineWidth=.85;x.stroke()}};
 const litter=(cols,n)=>(x,w,h)=>{for(let i=0;i<n;i++){const px=2+h2(i,n,7)*(w-4),py=h-1.5-h2(i,n,8)*(h-3),a=h2(i,n,9)*3.14;x.save();x.translate(px,py);x.rotate(a);x.fillStyle=cols[i%cols.length];x.beginPath();x.ellipse(0,0,1.7,.75,0,0,7);x.fill();x.strokeStyle='rgba(40,24,8,.45)';x.lineWidth=.3;x.beginPath();x.moveTo(-1.5,0);x.lineTo(1.5,0);x.stroke();x.restore()}};
 const fern=(c1,c2)=>(x,w,h)=>{const bx=w/2,by=h-1.5;x.fillStyle='rgba(10,20,6,.22)';x.beginPath();x.ellipse(bx+1,by,w*.36,1.3,0,0,7);x.fill();
  for(let k=0;k<5;k++){const a=-1.2+k*.6,L=6+(k%2)*2.5,ex=bx+Math.sin(a)*L,ey=by-Math.cos(a)*L*.75;x.strokeStyle=c2;x.lineWidth=.7;x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(bx+Math.sin(a)*L*.4,by-L*.6,ex,ey);x.stroke();
   for(let j=1;j<5;j++){const t=j/5,qx=bx+(ex-bx)*t,qy=by+(ey-by)*t-Math.sin(t*3.1)*1.2,s=(1-t)*2.2+.6;x.strokeStyle=j%2?c1:c2;x.beginPath();x.moveTo(qx-s,qy-s*.3);x.lineTo(qx,qy);x.lineTo(qx+s,qy-s*.3);x.stroke()}}};
 const twig=(x,w,h)=>{x.strokeStyle='rgba(20,12,4,.3)';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(2,h-1.2);x.lineTo(w-2,h-2.6);x.stroke();x.strokeStyle='#6a4a28';x.lineWidth=1.1;x.beginPath();x.moveTo(2,h-2);x.lineTo(w-2,h-3.4);x.moveTo(w*.55,h-2.8);x.lineTo(w*.7,h-5.4);x.stroke();x.strokeStyle='rgba(200,170,120,.5)';x.lineWidth=.35;x.beginPath();x.moveTo(3,h-2.4);x.lineTo(w-3,h-3.8);x.stroke()};
 const log=(x,w,h)=>{x.fillStyle='rgba(16,10,4,.3)';x.beginPath();x.ellipse(w/2+1,h-1.6,w*.45,1.6,0,0,7);x.fill();const g=x.createLinearGradient(0,h-6,0,h-1);g.addColorStop(0,'#8a6438');g.addColorStop(1,'#3e2610');x.fillStyle=g;x.beginPath();x.moveTo(2,h-4.6);x.lineTo(w-4,h-6);x.lineTo(w-3,h-2.4);x.lineTo(3,h-1.2);x.closePath();x.fill();
  x.fillStyle='#c8a070';x.beginPath();x.ellipse(w-3.5,h-4.2,1.3,1.9,0,0,7);x.fill();x.strokeStyle='#7a5430';x.lineWidth=.4;x.beginPath();x.arc(w-3.5,h-4.2,.8,0,7);x.stroke();x.fillStyle='rgba(90,140,50,.7)';x.fillRect(5,h-5.4,3,1);x.fillRect(9,h-5.8,2,.9)};
 const mush=(x,w,h)=>{const P=[[w/2-2,h-1.5,1.6],[w/2+1.6,h-2,1.2]];for(const[px,py,r]of P){x.fillStyle='#efe6d2';x.fillRect(px-.4,py-2.4*r,.8,2.4*r);x.fillStyle='#b8341e';x.beginPath();x.ellipse(px,py-2.4*r,r*1.4,r*.9,0,3.14,6.29);x.fill();x.fillStyle='rgba(255,255,255,.9)';x.fillRect(px-.6,py-2.9*r,.5,.5);x.fillRect(px+.4,py-2.6*r,.4,.4)}};
 const peb=(n,base,cap)=>(x,w,h)=>{for(let i=0;i<n;i++){const px=2+h2(i,n,3)*(w-4),py=h-2-h2(i,n,4)*(h-4),r=.9+h2(i,n,5)*1.1;x.fillStyle='rgba(40,50,60,.2)';x.beginPath();x.ellipse(px+.5,py+.5,r*1.2,r*.6,0,0,7);x.fill();x.fillStyle=base;x.beginPath();x.ellipse(px,py,r,r*.62,0,0,7);x.fill();if(cap){x.fillStyle=cap;x.beginPath();x.ellipse(px-.1,py-r*.3,r*.85,r*.36,0,0,7);x.fill()}}};
 const needle=(x,w,h)=>{for(let i=0;i<9;i++){const px=2+h2(i,4,1)*(w-4),py=h-1.5-h2(i,4,2)*(h-3),a=h2(i,4,3)*3.14;x.strokeStyle=i%3?'rgba(110,80,46,.75)':'rgba(70,52,30,.75)';x.lineWidth=.45;x.beginPath();x.moveTo(px-Math.cos(a)*1.6,py-Math.sin(a)*.8);x.lineTo(px+Math.cos(a)*1.6,py+Math.sin(a)*.8);x.stroke()}};
 const FR=['#eef4f6','#ccd8dc','#6c7c7c'],FR2=['#d6e2e4','#a8b8b6','#56665e'],FRD=['#c8d0c8','#a0aaa0','#5e6a5e'];
 FFSTAMPS={litter:[mk(12,6,litter(['#8a5a24','#a8742e','#6a4420'],7)),mk(14,7,litter(['#b08032','#7a4e1e','#9a6a2a'],9)),mk(10,5,litter(['#7a5228','#94683a'],5))],
  fern:[mk(18,12,fern('#5a9a3a','#2e5e1e')),mk(16,11,fern('#6aa842','#355e20'))],twig:[mk(14,7,twig),mk(20,9,log)],mush:[mk(10,9,mush)],needle:[mk(12,6,needle),mk(10,5,needle)],
  // Krikwal: versões com geada que substituem os tufos/pedras escuros sobre a neve
  ktuft:[mk(14,10,tuft(FR,6,6)),mk(12,9,tuft(FR2,5,5)),mk(16,11,tuft(FRD,7,7)),mk(10,8,tuft(FR,4,4))],kdark:[mk(14,10,tuft(FRD,6,6)),mk(12,9,tuft(FR2,5,5))],
  kflow:[mk(12,9,tuft(['#d8ccaa','#b8aa84','#6a5e40'],5,6)),mk(10,8,tuft(['#cfc4a4','#aa9e7c','#645a3c'],4,5)),mk(12,9,tuft(FR,5,5)),mk(10,8,tuft(FRD,4,4))],
  kpeb:[mk(10,6,peb(2,'#8c949a','#f0f4f6')),mk(12,7,peb(3,'#9aa0a4','#eef2f4')),mk(8,5,peb(1,'#80888c','#f2f6f8'))]};return FFSTAMPS}
// manchas de prado: flores agrupadas (multiplicador 0..3 aplicado no limiar de flor do chunkDetail)
function meadowK(px,py){return clamp((fbm(px*.0035,py*.0035,(G.seed%977)+77)-.42)*5,0,3)}
// detalhe do chão de floresta (chamado pelo chunkDetail no lugar do gramado quando a célula está dentro de um bosque)
function forestFloor(g,put,ST,px,py,r,q,f){const K=MAPID==='krikwal',FS=fstamps();
 if(r<.05+.1*f)put(K?FS.needle[(q*2)|0]:FS.litter[(q*3)|0],px,py);
 else if(r<.21)put(K?kStamps().tuft[1]:FS.fern[(q*2)|0],px,py);
 else if(r<.222)put(FS.twig[q<.7?0:1],px,py);
 else if(!K&&r<.229&&f>.5)put(FS.mush[0],px,py);
 else if(r<.44){g.fillStyle=K?'rgba(84,66,44,.26)':'rgba(46,34,14,.26)';g.beginPath();g.ellipse(px,py,1.2+q*1.6,.6+q*.7,0,0,7);g.fill()}}
// sombra de copa (macia) assada no bloco, antes do detalhe miúdo
const FBLOB={};
function forestBlob(){const k=MAPID==='krikwal'?'k':'v';if(FBLOB[k])return FBLOB[k];const c=document.createElement('canvas');c.width=64;c.height=32;const x=c.getContext('2d');
 const col=k==='k'?'64,58,48':'26,48,16';const gr=x.createRadialGradient(32,16,0,32,16,32);gr.addColorStop(0,'rgba('+col+',1)');gr.addColorStop(.55,'rgba('+col+',.6)');gr.addColorStop(1,'rgba('+col+',0)');x.setTransform(1,0,0,.5,0,8);x.fillStyle=gr;x.beginPath();x.arc(32,16,32,0,7);x.fill();FBLOB[k]=c;return c}
function chunkGround(g,X0,Y0,CH,SC){const M=G.map,ST=stamps(),S1=G.seed%977,K=MAPID==='krikwal';g.setTransform(SC,0,0,SC,-X0*SC,-Y0*SC);
 const put=(s,px,py)=>g.drawImage(s.c,px-s.w/2,py-s.h,s.w,s.h);
 // faixa de tiles que cobre o bloco (u+v pela altura, u-v pela largura)
 const s0=Math.floor(2*(Y0-40)/TH)-1,s1=Math.ceil(2*(Y0+CH+40)/TH)+1,d0=Math.floor(2*(X0-80)/TW)-1,d1=Math.ceil(2*(X0+CH+80)/TW)+1;
 const B=forestBlob(),a0=g.globalAlpha,DM=M.dirt;
 for(let s=s0;s<=s1;s++)for(let d=d0;d<=d1;d++){if(((s+d)&1)!==0)continue;const u=(s+d)>>1,v=(s-d)>>1;if(u<0||v<0||u>=N||v>=N)continue;const i=v*N+u,t=M.tile[i];if(t===4||t===9||t===6)continue;
  const wx=(u-v)*TW/2,wy=(u+v+1)*TH/2,f=FDM[i];
  if(f>.1){const fa=MAPID==='krikwal'?.58:.7;g.globalAlpha=Math.min(fa,f*fa);g.drawImage(B,wx-TW*.8,wy-TH*.8,TW*1.6,TH*1.6);g.globalAlpha=a0}
  if((t===0||t===1)&&!(DM&&DM[i]>.5)){// borda grama → areia/terra/rocha
   const nb=[[1,0],[0,1],[-1,0],[0,-1]];for(let k=0;k<4;k++){const uu=u+nb[k][0],vv=v+nb[k][1];if(uu<0||vv<0||uu>=N||vv>=N)continue;const tn=M.tile[vv*N+uu];if(tn!==5&&tn!==3&&tn!==7&&tn!==2)continue;
    for(let j=0;j<2;j++){const r=h2(i*4+k,j,S1+41),q=h2(i*4+k,j,S1+42),eu=u+.5+nb[k][0]*(.42+r*.2)+(q-.5)*.8*(nb[k][1]?1:0),ev=v+.5+nb[k][1]*(.42+r*.2)+(q-.5)*.8*(nb[k][0]?1:0);
     const px=(eu-ev)*TW/2,py=(eu+ev)*TH/2;if(tn===7)put(r<.5?ST.gravel[(q*2)|0]:ST.pebble[(q*3)|0],px,py);else if(r<.8)put(ST.dry[(q*2)|0],px,py);else put(ST.pebble[(q*3)|0],px,py)}}}}}
{const cdG=chunkDetail;chunkDetail=function(g,X0,Y0,CH,SC){if(!G||!G.map)return cdG.apply(this,arguments);if(!FDM||FDM.m!==G.map)fdBuild();
 const t=g.getTransform();chunkGround(g,X0,Y0,CH,SC);g.setTransform(t);return cdG.apply(this,arguments)}}
{const sgF=startGame;startGame=function(...a){FDM=null;return sgF(...a)}}
// ---------- sombras de nuvens (PC, perfil Alta, nível gráfico cheio) ----------
let CLOUDC=null;
function cloudCanvas(){if(CLOUDC)return CLOUDC;const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');
 for(let i=0;i<7;i++){const cx=60+h2(i,1,5)*136,cy=40+h2(i,2,5)*48,r=26+h2(i,3,5)*30;const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(10,14,30,.55)');g.addColorStop(1,'rgba(10,14,30,0)');x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2)}CLOUDC=c;return c}
function cloudsOn(){return IS_PC&&VIS.on&&GFX.lv===2&&qualTier()==='alta'&&CAM.z>.45}
function drawCloudShadows(){if(!G||!G.map||!cloudsOn())return;const C=cloudCanvas(),W=N+60,t=G.t;X.save();X.setTransform(dpr,0,0,dpr,0,0);X.globalAlpha=MAPID==='krikwal'?.32:.3;
 for(let i=0;i<4;i++){const sp=.18+h2(i,9,G.seed%977)*.1,wx=((h2(i,7,G.seed%977)*W+t*sp)%W)-30,wy=h2(i,8,G.seed%977)*N+Math.sin(t*.01+i)*4;const s=toScreen(wx,wy),w=TW*14*CAM.z,h=w*.5;
  if(s.x+w/2<0||s.x-w/2>vw||s.y+h/2<0||s.y-h/2>vh)continue;X.drawImage(C,s.x-w/2,s.y-h/2,w,h)}X.restore()}
{const adC=atmoDraw;atmoDraw=function(dt){try{drawCloudShadows()}catch(e){}return adC.apply(this,arguments)}}

// ================= ETAPA 3 — VIDA NO MUNDO: VARIEDADE DE ÁRVORES E POSTURA DOS ANIMAIS =================
// Só apresentação. Nenhuma linha aqui lê ou escreve decisões da IA animal (ETH, faScan, faDecide, faRun, faIdle,
// faAct, faAlarm, faFlee, animalTick/animalTick0, reprodução, população): o desenho apenas LÊ campos que a IA já
// mantém (u.moving, u.ast, u.cur, u.bite, u.pose) e escolhe como mostrar.
// ---------- 1) bosques com variedade: 4 famílias de cor e porte por espécie de sprite (16 variantes, tudo em cache) ----------
function treeVar(r){return(r.v%4)+4*(((r.id*7)+((r.x*3+r.y)|0))&3)}
const TVAR=new Map();
{const treeSprV=treeSpr;treeSpr=function(v){const b=v%4,f=(v>>2)&3,base=treeSprV(b);if(!f||!base||!base.c)return base;
 const K=MAPID==='krikwal',key=MAPID+'|'+v;let o=TVAR.get(key);if(o&&o.src===base.c)return o.sp;
 // tons: amarelado (luz), verde-azulado (sombra/úmido), toque de outono só nas folhosas; Krikwal: neve mais clara / copa mais escura
 const TT=K?[null,['rgba(236,244,255,.26)',1.12],['rgba(12,34,40,.26)',.88],['rgba(150,170,150,.2)',1.04]]
  :[null,['rgba(214,196,60,.3)',1.13],['rgba(10,58,52,.32)',.87],[b===3?'rgba(30,80,40,.22)':'rgba(214,112,34,.34)',1.05]];
 const [col,s]=TT[f],W=base.c.width,H=base.c.height,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 x.drawImage(base.c,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,W,H);
 const sp={c,w:base.w*s,h:base.h*s};TVAR.set(key,{src:base.c,sp});return sp}}
{const sgT=startGame;startGame=function(...a){TVAR.clear();return sgT(...a)}}
// ---------- 2) postura dos animais conforme o estado que a IA já decidiu ----------
// corrida (fuga, caça, investida): corpo inclinado para a frente e passada mais "esticada";
// mordida/ataque: avanço curto do corpo no instante do golpe. Custo: um translate/rotate por animal na tela.
{const drawAnimalP=drawAnimal;drawAnimal=function(u){const t=UT[u.type];if(!t||!G)return drawAnimalP(u);
 const tt=G.t,dir=u.dsc!==undefined?Math.sign(u.dsc)||1:(u.dir||1);let dx=0,rot=0,sy=1;
 if(u.moving&&t.spd>0){const run=clamp(((u.cur||0)/t.spd-1.15)/.6,0,1);if(run>0){rot=.1*run*dir;sy=1-.07*run;dx=2.5*run*dir}}
 const ba=tt-(u.bite||-9);if(ba>=0&&ba<.36&&(u.ast==='attack'||u.ast==='hunt')){const k=ba<.12?ba/.12:1-(ba-.12)/.24;dx+=7*k*dir;rot+=.12*k*dir}
 if(!dx&&!rot&&sy===1)return drawAnimalP(u);
 X.save();X.translate(dx,0);if(rot)X.rotate(rot);if(sy!==1)X.scale(1,sy);try{return drawAnimalP(u)}finally{X.restore()}}}

// ================= ETAPA 4 — CONSTRUÇÕES E UNIDADES (apresentação; nenhuma regra muda) =================
// Tudo aqui só DESENHA a partir do estado que a lógica já mantém (b.done, b.prog, u.hp, u.team, UT.cls).
// Nada altera combate, produção, construção, seleção, IA ou rede.
// ---------- 1) marcador de equipe nos pés (leitura de exércitos misturados) + aviso de ferido ----------
const TMARK=new Map();
function teamMark(col,hurt){const k=col+(hurt?'h':'');let c=TMARK.get(k);if(c)return c;c=document.createElement('canvas');c.width=72;c.height=36;const x=c.getContext('2d');
 x.translate(36,18);x.fillStyle=col;x.globalAlpha=.2;x.beginPath();x.ellipse(0,0,32,15,0,0,7);x.fill();x.globalAlpha=.95;x.strokeStyle=col;x.lineWidth=3.2;x.beginPath();x.ellipse(0,0,31,14.5,0,.25,Math.PI-.25);x.stroke();
 x.globalAlpha=.55;x.lineWidth=2;x.beginPath();x.ellipse(0,0,31,14.5,0,Math.PI+.35,-.35);x.stroke();
 if(hurt){x.globalAlpha=.95;x.strokeStyle='#ff4a3a';x.lineWidth=2.6;x.beginPath();x.ellipse(0,0,31,14.5,0,Math.PI*.62,Math.PI*.95);x.stroke()}
 TMARK.set(k,c);return c}
// ---------- 2) aura das criaturas míticas (brilho no chão; pulsação só no perfil cheio) ----------
const MAURA=new Map();
function mythAura(col){let c=MAURA.get(col);if(c)return c;c=document.createElement('canvas');c.width=96;c.height=48;const x=c.getContext('2d');x.setTransform(1,0,0,.5,0,12);
 const g=x.createRadialGradient(48,24,2,48,24,46);g.addColorStop(0,col);g.addColorStop(.45,col);g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=.85;x.fillStyle=g;x.beginPath();x.arc(48,24,46,0,7);x.fill();
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=.8;x.strokeStyle='rgba(255,246,210,.9)';x.lineWidth=1.2;x.setLineDash([5,7]);x.beginPath();x.ellipse(48,24,40,17,0,0,7);x.stroke();MAURA.set(col,c);return c}
{const dufP=drawUnitFull;drawUnitFull=function(u){try{const t=UT[u.type];
  if(t&&!u.hidden&&u.cls!=='animal'&&u.cls!=='boat'&&isPl(u.team)&&CAM.z>.45){const s=toScreenW(u.x,u.y),r=t.r*Math.min(1.6,t.sc||1);
   if(t.cls==='myth'||u.cls==='myth'){const A=mythAura(t.col||'#e8d080'),pul=GFX.lv===2?.75+.25*Math.sin(G.t*2.4+u.id):.8,w=Math.max(34,r*TW*2.1);X.save();X.globalAlpha=pul;X.globalCompositeOperation='lighter';X.drawImage(A,s.x-w/2,s.y-w/4,w,w/2);X.restore()}
   if(!sel.includes(u)){const hurt=u.team===ME&&u.hp<u.maxhp*.35,M=teamMark(TEAMC[u.team],hurt),rx=Math.max(8,r*TW*.62),ry=rx*.47;X.drawImage(M,s.x-rx*1.125,s.y-ry*1.125,rx*2.25,ry*2.25)}}}catch(e){}
 return dufP(u)}}
// ---------- 3) obra em andamento: a parte que falta aparece como "planta" clara, com linha de progresso ----------
// topo real do desenho dentro do sprite (os sprites têm margem transparente em cima): a obra cresce sobre o prédio de verdade
const SPRTOP=new WeakMap();
function sprTop(sp){const c=sp.c;let v=SPRTOP.get(c);if(v!==undefined)return v;v=0;try{const W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data;outer:for(let y=0;y<H;y++){for(let x=0;x<W;x+=2)if(d[(y*W+x)*4+3]>40){v=y/H;break outer}}}catch(e){v=0}SPRTOP.set(c,v);return v}
function bldCut(sp,by,vis){const ch=sp.h*(1-sprTop(sp));return by-ch*(.12+.88*clamp(vis,0,1))-2}
const GHOSTC=new Map();
function bldGhost(sp){let c=GHOSTC.get(sp.c);if(c)return c;c=document.createElement('canvas');c.width=sp.c.width;c.height=sp.c.height;const x=c.getContext('2d');x.drawImage(sp.c,0,0);x.globalCompositeOperation='source-in';x.fillStyle='rgb(238,226,190)';x.fillRect(0,0,c.width,c.height);
 GHOSTC.set(sp.c,c);if(GHOSTC.size>120)GHOSTC.delete(GHOSTC.keys().next().value);return c}
{const dbP=drawBld;drawBld=function(b){dbP(b);if(b.done||b.dead||!BT[b.type]||BT[b.type].wall||BT[b.type].farm)return;try{
  const sp=bldSpr(b.type,G.P[b.team].civ,b.team),cx=isoX(b.x,b.y),cy=isoY(b.x,b.y),by=cy+b.s*TH/2+10,vis=clamp(b.prog||0,0,1),cutY=bldCut(sp,by,vis);
  X.save();X.beginPath();X.rect(cx-sp.w/2,by-sp.h,sp.w,Math.max(0,cutY-(by-sp.h)));X.clip();X.globalAlpha=.32;X.drawImage(bldGhost(sp),cx-sp.w/2,by-sp.h,sp.w,sp.h);X.restore();
  X.save();X.globalAlpha=.75;X.strokeStyle=b.team===ME?'#f2e3b0':'#ffb0a0';X.lineWidth=1.2;X.setLineDash([3,3]);X.beginPath();X.moveTo(cx-sp.w*.34,cutY);X.lineTo(cx+sp.w*.34,cutY);X.stroke();X.restore()}catch(e){}}}
// ---------- 4) ruínas: construção destruída deixa escombros no chão, que somem aos poucos ----------
const RUINS={list:[],last:new Map(),t:-1};const RUIN_DEC=new Map();
function ruinDecal(s,v){const k=s+'|'+v;let o=RUIN_DEC.get(k);if(o)return o;const W=Math.ceil(s*TW+24),H=Math.ceil(s*TH+20),c=document.createElement('canvas');c.width=W*2;c.height=H*2;const x=c.getContext('2d');x.scale(2,2);x.translate(W/2,H/2);
 const g=x.createRadialGradient(0,0,2,0,0,s*TW*.5);g.addColorStop(0,'rgba(30,22,14,.55)');g.addColorStop(.7,'rgba(46,34,22,.3)');g.addColorStop(1,'rgba(40,30,20,0)');x.save();x.scale(1,.5);x.fillStyle=g;x.beginPath();x.arc(0,0,s*TW*.5,0,7);x.fill();x.restore();
 const n=6+s*7;for(let i=0;i<n;i++){const a=h2(i,v,31)*6.283,r=Math.sqrt(h2(i,v,32))*s*TW*.36,px=Math.cos(a)*r,py=Math.sin(a)*r*.5,R2=3+h2(i,v,33)*4.4;
  if(h2(i,v,34)<.3){x.strokeStyle='rgba(60,36,18,.9)';x.lineWidth=1.6;x.beginPath();const b2=h2(i,v,35)*3.14;x.moveTo(px-Math.cos(b2)*R2*1.8,py-Math.sin(b2)*R2*.6);x.lineTo(px+Math.cos(b2)*R2*1.8,py+Math.sin(b2)*R2*.6);x.stroke();continue}
  const sh=h2(i,v,36);x.fillStyle=sh<.5?'#8a8378':sh<.8?'#a49a8a':'#6c655c';x.beginPath();for(let k=0;k<5;k++){const aa=k*1.2566+h2(i,k,37),rr=R2*(.7+h2(i,k,38)*.5);x.lineTo(px+Math.cos(aa)*rr,py+Math.sin(aa)*rr*.6)}x.closePath();x.fill();
  x.fillStyle='rgba(255,255,255,.18)';x.fillRect(px-R2*.4,py-R2*.45,R2*.6,R2*.25)}
 for(let i=0;i<10*s;i++){x.fillStyle='rgba(20,16,12,.5)';x.fillRect((h2(i,v,41)-.5)*s*TW*.6,(h2(i,v,42)-.5)*s*TH*.6,1.2,1.2)}
 o={c,w:W,h:H};RUIN_DEC.set(k,o);return o}
function ruinsScan(){if(G.t-RUINS.t<.4&&RUINS.t<=G.t)return;RUINS.t=G.t;const now=new Map();
 for(const b of G.blds){if(b.dead)continue;now.set(b.id,b)}
 for(const[id,o]of RUINS.last){if(!now.has(id)&&(o.done||o.prog>.35)&&RUINS.list.length<60)RUINS.list.push({x:o.x,y:o.y,tx:o.tx,ty:o.ty,s:o.s,v:id%3,t:G.t,wall:o.wall})}
 RUINS.last.clear();for(const[id,b]of now){const B=BT[b.type];if(!B||B.farm)continue;RUINS.last.set(id,{x:b.x,y:b.y,tx:b.tx,ty:b.ty,s:b.s,done:b.done,prog:b.prog||0,wall:!!B.wall})}
 if(RUINS.list.length)RUINS.list=RUINS.list.filter(r=>G.t-r.t<150&&!G.bldAt[(Math.floor(r.y))*N+Math.floor(r.x)])}
function drawRuins(onScr){if(!RUINS.list.length||CAM.z<.4)return;for(const r of RUINS.list){if(!onScr(r.x,r.y)||!G.exp[(r.y|0)*N+(r.x|0)])continue;const age=G.t-r.t,a=age<120?1:Math.max(0,1-(age-120)/30),d=ruinDecal(r.wall?1:r.s,r.v),sc=r.wall?.7:1;
 X.save();X.globalAlpha=a;X.drawImage(d.c,isoX(r.x,r.y)-d.w*sc/2,isoY(r.x,r.y)-d.h*sc/2,d.w*sc,d.h*sc);X.restore()}}
{const drgR=drawResGrounds;drawResGrounds=function(onScr){try{ruinsScan();drawRuins(onScr)}catch(e){}return drgR(onScr)}}
{const sgR=startGame;startGame=function(...a){RUINS.list=[];RUINS.last.clear();RUINS.t=-1;return sgR(...a)}}

// ================= FAUNA NO HABITAT CERTO + APRESENTAÇÃO DE TODOS OS ANIMAIS =================
// (a) Só no início da partida, depois da geração do mapa: cada bando é levado para o ambiente da sua espécie
//     (lobos na borda de grandes florestas, ursos na mata densa, pumas/linces junto a montanhas e rochedos,
//     cervos na borda da mata, coelhos/lebres em campo aberto...) e nenhum animal nasce colado em árvore.
//     A IA dos animais (ETH, decisões, alerta/fuga, bandos, caça, água, descanso, reprodução) não é tocada:
//     ela recebe o animal já no lugar certo e segue igual.
// (b) Todos os animais: porte individual (±8%) e poeira nas patas quando correm (só desenho, sem custo de IA).
function habFD(){return(FDM&&FDM.m===G.map)?FDM:fdBuild()}
function habNear(x,y,r,fn){const x0=Math.max(0,Math.floor(x-r)),x1=Math.min(N-1,Math.ceil(x+r)),y0=Math.max(0,Math.floor(y-r)),y1=Math.min(N-1,Math.ceil(y+r));
 for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){if(hyp(xx+.5-x,yy+.5-y)<=r&&fn(xx,yy))return true}return false}
function habForest(x,y,r){const F=habFD();let m=0;const x0=Math.max(0,Math.floor(x-r)),x1=Math.min(N-1,Math.ceil(x+r)),y0=Math.max(0,Math.floor(y-r)),y1=Math.min(N-1,Math.ceil(y+r));
 for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){const v=F[yy*N+xx];if(v>m)m=v}return m}
// nenhuma árvore encostada (o sprite da árvore cobriria o animal)
function habClear(x,y){const fx=Math.floor(x),fy=Math.floor(y);for(let yy=fy-1;yy<=fy+1;yy++)for(let xx=fx-1;xx<=fx+1;xx++){if(!inMap(xx,yy))continue;const r=G.resAt[yy*N+xx];if(r&&r.k==='tree')return false}return true}
const HAB={
 wolf:(x,y)=>habForest(x,y,4)>.45&&habForest(x,y,1)<.35,
 bear:(x,y)=>habForest(x,y,3)>.6,
 puma:(x,y)=>habNear(x,y,4,(a,b)=>{const t=G.map.tile[b*N+a];return t===6||t===7}),
 lince:(x,y)=>habNear(x,y,4,(a,b)=>{const t=G.map.tile[b*N+a];return t===6||t===7})||habForest(x,y,3)>.55,
 deer:(x,y)=>{const f=habForest(x,y,4);return f>.25&&habForest(x,y,1)<.3},
 rena:(x,y)=>{const f=habForest(x,y,5);return f>.15&&habForest(x,y,1)<.3},
 boar:(x,y)=>habForest(x,y,3)>.4,
 rabbit:(x,y)=>habForest(x,y,2)<.15,
 lebre:(x,y)=>habForest(x,y,2)<.15,
 peacock:(x,y)=>habForest(x,y,4)>.3||nearWater(x,y,4),
 raposa:(x,y)=>{const f=habForest(x,y,4);return f>.2&&habForest(x,y,1)<.3},
 glutao:(x,y)=>habNear(x,y,4,(a,b)=>{const t=G.map.tile[b*N+a];return t===7||t===6})||habForest(x,y,4)>.4};
function habSpot(type,x,y,R0){const ok=HAB[type];for(let r=0;r<=R0;r+=1){const n=r?Math.max(8,Math.round(r*6)):1;for(let k=0;k<n;k++){const a=k/n*6.283+r*.37,px=Math.floor(x+Math.cos(a)*r)+.5,py=Math.floor(y+Math.sin(a)*r)+.5;
  if(!inMap(px,py)||nearBase(px,py,12)||nearBase(py,px,12))continue;if(!habClear(px,py)||!spotOK(type,px,py,null,true))continue;if(ok&&!ok(px,py))continue;return{x:px,y:py}}}return null}
function habitatPass(){if(!G||!G.map||window.__nohab)return;FDM=null;const L=G.units.filter(u=>u.cls==='animal'&&!u.dead&&!UT[u.type].amph&&u.type!=='croc'&&u.type!=='hippo'&&u.type!=='foca');
 const done=new Set();let moved=0,cleared=0;
 for(const u of L){if(done.has(u))continue;const grp=L.filter(o=>!done.has(o)&&o.type===u.type&&hyp(o.x-u.x,o.y-u.y)<4.5);grp.forEach(o=>done.add(o));const ok=HAB[u.type];
  const cx=grp.reduce((s,o)=>s+o.x,0)/grp.length,cy=grp.reduce((s,o)=>s+o.y,0)/grp.length;let tgt=null;
  if(ok&&!ok(cx,cy))tgt=habSpot(u.type,cx,cy,22);
  const base=tgt||{x:cx,y:cy};if(tgt)moved+=grp.length;
  grp.forEach((o,i)=>{let p=null;for(let k=0;k<14&&!p;k++){const a=i*2.399+k*.9,r=i?.7+Math.sqrt(i)*.55+k*.25:k*.3,px=base.x+Math.cos(a)*r,py=base.y+Math.sin(a)*r;if(inMap(px,py)&&habClear(px,py)&&spotOK(o.type,px,py,o))p={x:px,y:py}}
   if(!p&&!habClear(o.x,o.y)){p=habSpot(o.type,o.x,o.y,6);if(p&&!tgt)cleared++}
   if(p){o.x=p.x;o.y=p.y;o.home={x:p.x,y:p.y};o.wg=null}})}
 G.habitatLog={moved,cleared};FDM=null}
{const vwH=validateWildlife;validateWildlife=function(){const r=vwH.apply(this,arguments);try{habitatPass()}catch(e){console.warn('[habitat]',e)}return r}}
// ---------- apresentação de todos os animais ----------
let DUSTC=null;
function dustPuff(){if(DUSTC)return DUSTC;const c=document.createElement('canvas');c.width=32;c.height=16;const x=c.getContext('2d');const g=x.createRadialGradient(16,8,0,16,8,15);g.addColorStop(0,'rgba(196,170,124,.85)');g.addColorStop(1,'rgba(170,146,104,0)');x.setTransform(1,0,0,.5,0,4);x.fillStyle=g;x.beginPath();x.arc(16,8,15,0,7);x.fill();DUSTC=c;return c}
{const daA=drawAnimal;drawAnimal=function(u){const t=UT[u.type];if(!t||!G)return daA(u);
 const k=.92+((u.id*2654435761>>>0)%1000)/1000*.16;// porte individual: 0,92–1,08
 const run=u.moving&&t.spd>0&&(u.cur||0)>t.spd*1.1&&!(t.amph&&isWater(u.x,u.y));
 if(run&&CAM.z>.5&&GFX.lv>0){const D=dustPuff(),dir=u.dsc!==undefined?Math.sign(u.dsc)||1:(u.dir||1),ph=((u.anim||0)*1.3)%1,w=10+t.r*TW*.5;
  X.save();X.globalAlpha=.85*(1-ph);X.drawImage(D,-dir*(6+ph*14)-w/2,-w/4-ph*3,w*(1+ph),w*(1+ph)/2);X.globalAlpha=.6*ph;X.drawImage(D,-dir*(14+ph*8)-w/2,-w/4,w,w/2);X.restore()}
 if(Math.abs(k-1)<.005)return daA(u);X.save();X.scale(k,k);try{return daA(u)}finally{X.restore()}}}

// ================= ETAPA 5 — PODERES DIVINOS E EFEITOS DE BATALHA (só visual) =================
// Nada aqui muda dano, alcance, área, recarga, custo ou tempo: o poder age exatamente como antes (doEffect).
// A camada visual (a) marca cada efeito com o deus que o lançou, (b) desenha por cima dos efeitos existentes
// uma versão com identidade de cada divindade e (c) acrescenta a sequência carga → manifestação → impacto → dissipação.
// Lista local VFX2 (não vai para a rede nem para o estado do jogo), sem filtros/desfoques, com limite e níveis de qualidade.
const GPAL={// [cor principal, cor secundária, estilo]
 zeus:['130,190,255','235,248,255','e'],horus:['255,214,110','255,250,220','sun'],
 hefesto:['255,120,40','255,214,120','forge'],ra:['255,196,60','255,250,200','sun'],tonatiuh:['255,170,40','255,236,150','sun'],
 poseidon:['60,170,255','210,240,255','water'],sekhmet:['255,90,40','255,190,90','lava'],thor:['150,200,255','255,255,255','e'],coatlicue:['230,80,30','120,200,90','lava'],izanagi:['200,170,110','255,240,200','earth'],shiva:['140,110,255','255,150,240','cosmic'],
 apolo:['255,210,80','255,250,210','sun'],mixcoatl:['200,220,255','255,255,255','star'],susanoo:['110,150,210','220,235,255','tempest'],
 hades:['120,255,190','60,20,90','under'],hel:['150,220,255','40,30,70','under'],anubis:['120,255,200','40,30,20','under'],mictlan:['190,255,150','50,30,60','under'],set:['255,120,70','80,30,20','under'],osiris:['120,240,140','255,220,120','under'],neftis:['190,150,255','40,20,70','under'],xolotl:['255,140,90','60,20,40','under'],odin:['255,220,120','255,255,240','valk'],
 atena:['170,210,255','255,255,255','holy'],isis:['80,230,220','255,230,150','holy'],hator:['255,160,200','255,230,170','holy'],forseti:['220,240,255','255,255,255','holy'],xochi:['255,120,200','255,220,120','flower'],afrodite:['255,140,180','255,230,240','flower'],frigg:['200,220,255','255,255,255','holy'],amaterasu:['255,200,80','255,255,230','sun'],
 ares:['255,70,50','255,180,100','war'],heimdall:['255,230,140','160,220,255','holy'],huitzi:['255,110,50','255,220,90','war'],hera:['200,140,255','255,220,120','holy'],baldr:['255,250,220','255,230,150','holy'],
 artemis:['210,225,255','255,255,255','moon'],skadi:['150,215,255','240,250,255','ice'],
 njord:['90,210,220','220,250,255','sea'],quetzal:['80,220,140','255,220,90','feather'],nike:['255,245,210','255,220,120','holy'],bragi:['200,230,255','255,255,255','sea'],
 loki:['120,255,120','40,60,30','trick'],tyr:['200,210,230','90,100,120','steel'],tezca:['120,120,140','20,20,30','smoke'],coyol:['220,220,255','80,80,140','moon'],sobek:['120,190,90','40,60,30','swamp'],itzpapalotl:['200,120,255','30,20,40','smoke'],
 tlaloc:['90,170,255','220,240,255','rain'],chalchi:['60,210,170','200,255,240','rain'],persefone:['255,150,200','150,230,120','flower'],freyr:['160,230,110','255,230,140','rain'],
 thot:['90,220,220','255,220,120','gold'],freya:['255,210,90','255,240,200','gold'],xipe:['255,190,80','200,120,60','gold'],ptah:['120,200,255','255,220,140','gold'],
 hermes:['255,215,80','255,255,220','gold'],dioniso:['170,80,200','120,200,80','vine'],bast:['255,200,90','255,240,200','gold'],sif:['240,210,110','255,240,180','gold']};
const PDEF={bolt:['140,200,255','240,250,255','e'],meteor:['255,130,40','255,220,140','forge'],heal:['120,255,150','230,255,230','holy'],storm:['150,180,230','240,250,255','tempest'],
 quake:['170,120,70','230,200,150','earth'],summon:['200,200,255','255,255,255','valk'],freeze:['160,220,255','255,255,255','ice'],armor:['255,215,90','255,250,200','holy'],wind:['220,240,255','255,255,255','sea'],
 curse:['150,80,200','40,20,60','smoke'],rain:['110,180,255','230,245,255','rain'],bounty:['255,215,80','255,255,220','gold'],banquet:['200,140,70','120,200,80','vine'],prosper:['255,215,90','255,250,220','gold']};
const FX2KIND={bolt:'bolt',meteor:'meteor',healr:'heal',storm:'storm',quake:'quake',poof:'summon',freeze:'freeze',armorfx:'armor',wind:'wind',curse:'curse'};
function palOf(god,kind){return GPAL[god]||PDEF[kind]||PDEF.heal}
function vq(){return[.4,.7,1][clamp(GFX.lv|0,0,2)]}
// ---------- sprites reaproveitados ----------
const GLOWC=new Map();
function glowSpr(rgb){let c=GLOWC.get(rgb);if(c)return c;c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(.35,'rgba('+rgb+',.55)');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.fillRect(0,0,64,64);GLOWC.set(rgb,c);return c}
const BEAMC=new Map();
function beamSpr(rgb){let c=BEAMC.get(rgb);if(c)return c;c=document.createElement('canvas');c.width=32;c.height=256;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,32,0);g.addColorStop(0,'rgba('+rgb+',0)');g.addColorStop(.5,'rgba('+rgb+',1)');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.fillRect(0,0,32,256);
 x.globalCompositeOperation='destination-in';const v=x.createLinearGradient(0,0,0,256);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(.6,'rgba(0,0,0,.8)');v.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=v;x.fillRect(0,0,32,256);BEAMC.set(rgb,c);return c}
let CRYS=null;function crystalSpr(){if(CRYS)return CRYS;const c=document.createElement('canvas');c.width=20;c.height=40;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,20,0);g.addColorStop(0,'#bfe8ff');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#7ec4f0');x.fillStyle=g;x.beginPath();x.moveTo(10,0);x.lineTo(18,26);x.lineTo(10,40);x.lineTo(2,26);x.closePath();x.fill();x.strokeStyle='rgba(40,110,170,.7)';x.lineWidth=1;x.stroke();x.strokeStyle='rgba(255,255,255,.9)';x.beginPath();x.moveTo(10,2);x.lineTo(10,38);x.stroke();CRYS=c;return c}
function gl(rgb,x,y,r,a){if(a<=0||r<=0)return;X.globalAlpha=Math.min(1,a);X.drawImage(glowSpr(rgb),x-r,y-r,r*2,r*2)}
function ringE(rgb,x,y,rx,ry,a,lw){if(a<=0)return;X.globalAlpha=Math.min(1,a);X.strokeStyle='rgba('+rgb+',1)';X.lineWidth=lw||2;X.beginPath();X.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,7);X.stroke()}
// ---------- (a) marca o deus em cada efeito lançado + efeitos locais de lançamento ----------
const VFX2=[];
function vfx2(o){if(VFX2.length>=24)VFX2.shift();o.t=G.t;VFX2.push(o)}
function godOfCast(p,label){for(const k in GODS){if(GODS[k].pn===label)return k}if(p&&p.major&&GODS[p.major]&&(GODS[p.major].abil||[]).some(a=>a.n===label))return p.major;return p&&p.major}
{const deP=doEffect;doEffect=function(p,k,x,y,m,label,sum){const n0=G.fx.length;const r=deP.apply(this,arguments);
 try{const god=godOfCast(p,label);for(let i=n0;i<G.fx.length;i++){const f=G.fx[i];if(f&&f.god===undefined)f.god=god}
  const big=(m||1)>=1;vfx2({k:'cast',x,y,god,kind:k,big});
  if(k==='bounty'||k==='banquet'||k==='prosper'||k==='rain'){vfx2({k:'inst_'+k,x,y,god,kind:k})}}catch(e){}
 return r}}
// ---------- (b) desenho ----------
const FX2SEEN=new WeakSet();
function fxPal(f){return palOf(f.god,FX2KIND[f.k]||f.k)}
const BOLTP=new WeakMap();
function drawBolt2(f,s,a,P){if(a>.7)return;const q=vq(),[c1,c2,st]=P,sun=st==='sun';
 // forma do raio: 3 variações que se alternam (cintilação), geradas uma vez e guardadas no próprio efeito visual
 const BPm=BOLTP;let bp=BPm.get(f);if(!bp){bp=[];BPm.set(f,bp);for(let v=0;v<3;v++){const pts=[];let x=s.x+(h2(v,1,f.t*977|0)-.5)*60,y=s.y-520;pts.push(x,y);while(y<s.y){y+=26+h2(pts.length,v,7)*34;x+=(h2(pts.length,v,9)-.5)*48;pts.push(Math.min(y,s.y)>=s.y?s.x:x,Math.min(y,s.y))}bp.push(pts)}}
 const pts=bp[(a*25|0)%3];X.save();X.globalCompositeOperation='lighter';X.lineCap='round';X.lineJoin='round';
 if(a<.45){const al=1-a/.45;[[sun?14:12,.22*al,c1],[5,.6*al,c1],[1.8,.95*al,c2]].forEach(([w,al2,col])=>{X.globalAlpha=al2;X.strokeStyle='rgba('+col+',1)';X.lineWidth=w*(f.big?1.3:1);X.beginPath();X.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)X.lineTo(pts[i],pts[i+1]);X.stroke()});
  if(q>.5){X.globalAlpha=.5*al;X.strokeStyle='rgba('+c2+',1)';X.lineWidth=1.2;for(let b=0;b<2;b++){const i=4+b*6;if(i>=pts.length-2)continue;X.beginPath();X.moveTo(pts[i],pts[i+1]);X.lineTo(pts[i]+(b?36:-40),pts[i+1]+40);X.lineTo(pts[i]+(b?50:-58),pts[i+1]+74);X.stroke()}}}
 gl(c1,s.x,s.y-6,(f.big?95:70)*(1-a*.8),.9*(1-a/.7));gl(c2,s.x,s.y-6,30*(1-a),1-a/.5);ringE(c2,s.x,s.y,20+a*150,10+a*75,.8*(1-a/.7),3);
 if(sun){X.globalAlpha=.35*(1-a/.7);X.drawImage(beamSpr(c1),s.x-26,s.y-420,52,420)}X.restore()}
function drawMeteor2(f,s,a,P){const [c1,c2,st]=P,t2=a/f.delay,q=vq();X.save();X.globalCompositeOperation='lighter';
 if(t2<1){const y=s.y-400*(1-t2),x=s.x+200*(1-t2);const n=Math.round(7*q);for(let i=n;i>=0;i--){const k=i/n,tx=x+k*46,ty=y-k*92;gl(i?c1:c2,tx,ty,(st==='sun'?30:24)*(1-k*.6),(1-k)*.9)}
  gl(c1,s.x,s.y,22+t2*24,.25*t2)}// sombra/brilho do ponto de impacto antes da queda (preparação)
 else{const b=a-f.delay;if(b<1.1){gl(c2,s.x,s.y-8,70*(1-b*.6),1-b/.6);gl(c1,s.x,s.y-6,110*(1-b*.4),.7*(1-b/1.1));ringE(c1,s.x,s.y,18+b*120,9+b*60,.9*(1-b/1.1),3);
   const n=Math.round(10*q);X.fillStyle='rgba('+c2+',1)';for(let i=0;i<n;i++){const an=h2(i,3,f.t*991|0)*6.283,v=40+h2(i,4,f.t*991|0)*60,px=s.x+Math.cos(an)*v*b,py=s.y-8+Math.sin(an)*v*b*.5-(70*b-90*b*b);X.globalAlpha=Math.max(0,1-b);X.fillRect(px-1.5,py-1.5,3,3)}}
  if(!FX2SEEN.has(f)){FX2SEEN.add(f);vfx2({k:'scorch',x:f.x,y:f.y,r:1.1,god:f.god})}}X.restore()}
function drawStorm2(f,s,a,P){const [c1,c2,st]=P,q=vq(),life=5,fade=Math.min(1,a/.5,(life-a)/.8);if(fade<=0)return;const R2=4.5*TW/2,Ry=4.5*TH/2;X.save();
 if(st==='sun'||st==='star'){X.globalCompositeOperation='lighter';gl(c1,s.x,s.y,R2*1.2,.35*fade);const n=Math.round(10*q);X.strokeStyle='rgba('+c2+',1)';X.lineWidth=2;for(let i=0;i<n;i++){const an=i/n*6.283+a*.6;X.globalAlpha=.45*fade;X.beginPath();X.moveTo(s.x+Math.cos(an)*R2*.2,s.y+Math.sin(an)*Ry*.2);X.lineTo(s.x+Math.cos(an)*R2*1.05,s.y+Math.sin(an)*Ry*1.05);X.stroke()}
  X.globalAlpha=.25*fade;X.drawImage(beamSpr(c1),s.x-R2*.4,s.y-380,R2*.8,380)}
 else{const C=cloudCanvas();X.globalAlpha=.42*fade;for(let i=0;i<3;i++){const an=a*.35+i*2.09;X.save();X.translate(s.x+Math.cos(an)*R2*.25,s.y-30+Math.sin(an)*Ry*.25);X.rotate(an*.3);X.drawImage(C,-R2*1.1,-Ry*1.1,R2*2.2,Ry*2.2);X.restore()}
  X.globalAlpha=.55*fade;X.strokeStyle='rgba('+c2+',1)';X.lineWidth=1;const n=Math.round(26*q);for(let i=0;i<n;i++){const ph=(a*2.4+h2(i,1,7))%1,px=s.x+(h2(i,2,f.t*99|0)-.5)*R2*2,py=s.y+(h2(i,3,f.t*99|0)-.5)*Ry*2-60+ph*60;X.beginPath();X.moveTo(px,py);X.lineTo(px-3,py+11);X.stroke()}}
 X.restore()}
function drawQuake2(f,s,a,P){const [c1,c2,st]=P,q=vq(),life=8.5,fade=Math.min(1,(life-a)/1.5);if(fade<=0)return;X.save();
 const cyc=(a%.8)/.8;ringE(st==='water'?c2:'90,60,30',s.x,s.y,20+cyc*5*TW/2,10+cyc*5*TH/2,.5*(1-cyc)*fade,3);
 const n=Math.round(8*q);for(let i=0;i<n;i++){const an=i/n*6.283+h2(i,5,f.t*97|0),r=(1+h2(i,6,f.t*97|0)*3.5),px=s.x+Math.cos(an)*r*TW/2,py=s.y+Math.sin(an)*r*TH/2,ph=((a*.9+h2(i,7,3))%1);
  if(st==='water'){X.globalCompositeOperation='lighter';X.globalAlpha=.5*(1-ph)*fade;X.drawImage(beamSpr(c1),px-7,py-70*ph-40,14,70*ph+40);gl(c2,px,py-60*ph,8,.6*(1-ph)*fade);X.globalCompositeOperation='source-over'}
  else if(st==='lava'||st==='cosmic'){X.globalCompositeOperation='lighter';gl(c1,px,py,14+ph*10,.55*(1-ph)*fade);X.globalCompositeOperation='source-over'}
  else{X.globalAlpha=.45*(1-ph)*fade;const D=dustPuff();X.drawImage(D,px-16-ph*10,py-10-ph*16,32+ph*20,16+ph*10)}}
 if(st==='lava'||st==='cosmic'){X.globalCompositeOperation='lighter';X.strokeStyle='rgba('+c1+',1)';X.lineWidth=2;X.globalAlpha=.55*fade;for(let k=0;k<6;k++){X.beginPath();X.moveTo(s.x,s.y);let x=s.x,y=s.y;for(let j=0;j<5;j++){x+=Math.cos(k)*20+(h2(k,j,1)-.5)*16;y+=Math.sin(k)*10+(h2(j,k,2)-.5)*8;X.lineTo(x,y)}X.stroke()}}
 if(st==='e'&&q>.5&&(a%1.1)<.12){X.globalCompositeOperation='lighter';const k=(a/1.1|0),px=s.x+(h2(k,1,5)-.5)*4*TW,py=s.y+(h2(k,2,5)-.5)*4*TH;X.strokeStyle='rgba('+c2+',1)';X.lineWidth=3;X.globalAlpha=.8;X.beginPath();X.moveTo(px+10,py-300);X.lineTo(px-8,py-150);X.lineTo(px+6,py-60);X.lineTo(px,py);X.stroke();gl(c1,px,py,40,.8)}
 X.restore()}
function drawHeal2(f,s,a,P){const [c1,c2,st]=P,q=vq(),life=10,fade=Math.min(1,a/.6,(life-a)/1.2);if(fade<=0)return;X.save();X.globalCompositeOperation='lighter';
 X.globalAlpha=.3*fade;X.drawImage(beamSpr(c1),s.x-30,s.y-260,60,260);gl(c1,s.x,s.y,4.2*TW/2*.9,.22*fade);
 const n=Math.round(18*q);for(let i=0;i<n;i++){const ph=(a*.45+h2(i,1,f.t*91|0))%1,an=h2(i,2,f.t*91|0)*6.283,r=Math.sqrt(h2(i,3,f.t*91|0))*4,px=s.x+Math.cos(an)*r*TW/2+Math.sin(ph*6+i)*4,py=s.y+Math.sin(an)*r*TH/2-ph*70;
  if(st==='flower'){X.globalAlpha=(1-ph)*fade;X.fillStyle='rgba('+(i%2?c1:c2)+',1)';X.beginPath();X.ellipse(px,py,2.6,1.6,ph*6,0,7);X.fill()}else gl(i%3?c1:c2,px,py,5,(1-ph)*.9*fade)}
 X.restore()}
function drawFreeze2(f,s,a,P){const [c1,c2]=P,q=vq(),grow=Math.min(1,a/.35),fade=Math.min(1,(2-a)/.6);if(fade<=0)return;X.save();const C=crystalSpr(),n=Math.round(12*q);
 for(let i=0;i<n;i++){const an=i/n*6.283+h2(i,1,f.t*93|0)*.4,r=1.2+h2(i,2,f.t*93|0)*2.8,px=s.x+Math.cos(an)*r*TW/2,py=s.y+Math.sin(an)*r*TH/2,h=(14+h2(i,3,f.t*93|0)*18)*grow;X.globalAlpha=.9*fade;X.drawImage(C,px-h*.25,py-h,h*.5,h)}
 X.globalCompositeOperation='lighter';ringE(c2,s.x,s.y,4*TW/2*grow,4*TH/2*grow,.7*fade,2.5);gl(c1,s.x,s.y,4*TW/2,.3*fade);X.restore()}
function drawArmor2(f,s,a,P){const [c1,c2,st]=P,life=1.2,k=Math.min(1,a/life),fade=1-k;X.save();X.globalCompositeOperation='lighter';const R2=6*TW/2,Ry=6*TH/2;
 ringE(c1,s.x,s.y,R2*(.3+k*.7),Ry*(.3+k*.7),.9*fade,4);ringE(c2,s.x,s.y,R2*(.5+k*.6),Ry*(.5+k*.6),.5*fade,2);
 X.globalAlpha=.8*fade;X.strokeStyle='rgba('+c2+',1)';X.lineWidth=3;for(let i=0;i<3;i++){const an=i*2.094+a*2,px=s.x+Math.cos(an)*R2*.45,py=s.y+Math.sin(an)*Ry*.45-k*40;X.beginPath();X.moveTo(px-8,py+4);X.lineTo(px,py-6);X.lineTo(px+8,py+4);X.stroke()}
 if(st==='war'){gl(c1,s.x,s.y,R2*.8,.4*fade)}X.restore()}
function drawCurse2(f,s,a,P){const [c1,c2,st]=P,q=vq(),life=1.2,fade=1-a/life;if(fade<=0)return;X.save();const n=Math.round(10*q);
 for(let i=0;i<n;i++){const an=h2(i,1,f.t*89|0)*6.283,r=Math.sqrt(h2(i,2,f.t*89|0))*4.5,px=s.x+Math.cos(an)*r*TW/2,py=s.y+Math.sin(an)*r*TH/2-a*40;X.globalAlpha=.5*fade;X.drawImage(glowSpr(c2),px-14,py-14,28,28)}
 X.globalCompositeOperation='lighter';gl(c1,s.x,s.y-20,26,.8*fade);X.globalAlpha=.9*fade;X.strokeStyle='rgba('+c1+',1)';X.lineWidth=2;X.beginPath();X.ellipse(s.x,s.y-46,16,7,0,0,7);X.stroke();X.fillStyle='rgba('+c1+',1)';X.beginPath();X.arc(s.x,s.y-46,4,0,7);X.fill();X.restore()}
function drawWind2(f,s,a,P){const [c1,c2]=P,q=vq(),life=1.2,fade=1-a/life;if(fade<=0)return;X.save();X.globalCompositeOperation='lighter';X.lineCap='round';const n=Math.round(8*q);
 for(let i=0;i<n;i++){const r=14+i*9+a*60,st2=a*7+i*.8;X.globalAlpha=.55*fade;X.strokeStyle='rgba('+(i%2?c1:c2)+',1)';X.lineWidth=2.4-i*.15;X.beginPath();X.ellipse(s.x,s.y-18,r,r*.5,0,st2,st2+1.3);X.stroke()}
 const D=dustPuff();X.globalCompositeOperation='source-over';for(let i=0;i<Math.round(6*q);i++){const an=i*1.05+a*3,r=(1+a*3)*TW/2;X.globalAlpha=.4*fade;X.drawImage(D,s.x+Math.cos(an)*r-14,s.y+Math.sin(an)*r*.5-8,28,14)}X.restore()}
function drawPoof2(f,s,a,P){const [c1,c2,st]=P,life=1.2,fade=1-a/life;if(fade<=0)return;X.save();X.globalCompositeOperation='lighter';X.globalAlpha=.55*fade;X.drawImage(beamSpr(c1),s.x-14,s.y-150,28,150);gl(c1,s.x,s.y-6,26,.7*fade);
 for(let i=0;i<5;i++){const ph=(a*1.3+i*.2)%1;gl(i%2?c1:c2,s.x+Math.sin(ph*9+i)*10,s.y-10-ph*80,st==='under'?7:5,(1-ph)*fade)}X.restore()}
// lançamento: carga (anel que converge) → manifestação (feixe do céu) → dissipação (anel que se abre)
function drawCast(v,a){const P=palOf(v.god,v.kind),[c1,c2]=P,s=toScreenW(v.x,v.y);if(a>1.3)return;X.save();X.globalCompositeOperation='lighter';
 if(a<.45){const k=a/.45,r=(3.2-k*2.6)*TW/2;ringE(c1,s.x,s.y,r,r*.5,.35+k*.5,2.5);for(let i=0;i<6;i++){const an=i*1.047+a*5;gl(c2,s.x+Math.cos(an)*r,s.y+Math.sin(an)*r*.5,6,.4+k*.5)}}
 else if(a<.75){const k=(a-.45)/.3;X.globalAlpha=(1-k)*.85;X.drawImage(beamSpr(c2),s.x-(v.big?24:16),s.y-460,v.big?48:32,460);gl(c1,s.x,s.y,v.big?70:50,1-k)}
 else{const k=(a-.75)/.55;ringE(c2,s.x,s.y,(.6+k*3.4)*TW/2,(.6+k*3.4)*TH/2,.7*(1-k),2)}X.restore()}
function drawInst(v,a){const [c1,c2]=palOf(v.god,v.kind),s=toScreenW(v.x,v.y),q=vq(),k=v.kind;X.save();
 if(k==='bounty'||k==='prosper'){if(a>1.6)return X.restore();const n=Math.round(16*q);for(let i=0;i<n;i++){const an=i/n*6.283,v2=30+h2(i,1,v.t*97|0)*40,px=s.x+Math.cos(an)*v2*a,py=s.y-10+Math.sin(an)*v2*a*.5-(110*a-90*a*a);X.globalAlpha=Math.max(0,1-a/1.6);X.fillStyle='rgba('+c1+',1)';X.beginPath();X.ellipse(px,py,3.2,2,0,0,7);X.fill();X.fillStyle='rgba('+c2+',1)';X.fillRect(px-1,py-1.2,1.4,.8)}
  X.globalCompositeOperation='lighter';gl(c1,s.x,s.y-10,50,.6*(1-a/1.6))}
 else if(k==='banquet'){if(a>1.6)return X.restore();const n=Math.round(12*q);for(let i=0;i<n;i++){const an=i/n*6.283,px=s.x+Math.cos(an)*(20+a*30),py=s.y+Math.sin(an)*(10+a*15)-a*30;X.globalAlpha=Math.max(0,1-a/1.6);X.fillStyle='rgba('+(i%2?c1:c2)+',1)';X.beginPath();X.arc(px,py,3,0,7);X.fill()}}
 else if(k==='rain'){if(a>3)return X.restore();const R2=6*TW/2,Ry=6*TH/2,fade=Math.min(1,a/.4,(3-a)/.8);X.strokeStyle='rgba('+c2+',1)';X.lineWidth=1.2;const n=Math.round(40*q);for(let i=0;i<n;i++){const ph=(a*2.2+h2(i,1,5))%1,px=s.x+(h2(i,2,v.t*93|0)-.5)*R2*2,py=s.y+(h2(i,3,v.t*93|0)-.5)*Ry*2-80+ph*80;X.globalAlpha=.6*fade;X.beginPath();X.moveTo(px,py);X.lineTo(px-3,py+12);X.stroke()}
  X.globalCompositeOperation='lighter';ringE(c1,s.x,s.y,R2,Ry,.4*fade,2)}
 X.restore()}
function drawScorch(v,a){if(a>9)return;const s=toScreenW(v.x,v.y),r=v.r*TW*.6;X.save();X.globalAlpha=.5*Math.min(1,(9-a)/3);X.drawImage(glowSpr('20,14,10'),s.x-r,s.y-r*.5,r*2,r);X.restore()}
{const dfP=drawFx;drawFx=function(){dfP();if(!G)return;try{
  for(const f of G.fx){if(!FX2KIND[f.k])continue;const s=toScreenW(f.x,f.y),a=G.t-f.t,P=fxPal(f);
   if(f.k==='bolt'){drawBolt2(f,s,a,P);if(a<.05&&!FX2SEEN.has(f)){FX2SEEN.add(f);vfx2({k:'scorch',x:f.x,y:f.y,r:f.big?1:.7,god:f.god})}}
   else if(f.k==='meteor')drawMeteor2(f,s,a,P);else if(f.k==='storm')drawStorm2(f,s,a,P);else if(f.k==='quake')drawQuake2(f,s,a,P);else if(f.k==='healr')drawHeal2(f,s,a,P);
   else if(f.k==='freeze')drawFreeze2(f,s,a,P);else if(f.k==='armorfx')drawArmor2(f,s,a,P);else if(f.k==='curse')drawCurse2(f,s,a,P);else if(f.k==='wind')drawWind2(f,s,a,P);else if(f.k==='poof')drawPoof2(f,s,a,P)}
  for(let i=VFX2.length-1;i>=0;i--){const v=VFX2[i],a=G.t-v.t;if(a<0||a>10){VFX2.splice(i,1);continue}
   if(v.k==='cast')drawCast(v,a);else if(v.k!=='scorch')drawInst(v,a)}}catch(e){}X.globalAlpha=1;X.globalCompositeOperation='source-over'}}
{const sgV=startGame;startGame=function(...a){VFX2.length=0;return sgV(...a)}}
{const drgS=drawResGrounds;drawResGrounds=function(onScr){try{for(const v of VFX2)if(v.k==='scorch'&&onScr(v.x,v.y))drawScorch(v,G.t-v.t)}catch(e){}return drgS(onScr)}}


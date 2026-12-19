/* ======================= desenho de unidades ======================= */
/* ===== criaturas míticas detalhadas (Ciclope, Cérbero, Grifo): quadros pré-renderizados, fundo transparente ===== */
const PRO_DEF={ciclope:{W:150,H:142,fr:['i','w0','w1','w2','w3','a0','a1']},cerbero:{W:130,H:96,fr:['i','w0','w1','w2','w3','a0','a1']},grifo:{W:150,H:118,fr:['i','w0','w1','w2','w3','a0','a1']},pegaso:{W:150,H:128,fr:[]},hipocampo:{W:150,H:104,fr:[]},tritao:{W:130,H:142,fr:[]},escila:{W:160,H:150,fr:[]},serpente:{W:110,H:110,fr:[]},sombra:{W:120,H:110,fr:[]},medusa:{W:120,H:128,fr:[]},minotauro:{W:150,H:150,fr:[]},leao:{W:140,H:100,fr:[]},centauro:{W:140,H:120,fr:[]},manticora:{W:150,H:118,fr:[]},hidra:{W:160,H:140,fr:[]},colosso:{W:150,H:150,fr:[]},quimera:{W:150,H:118,fr:[]},fenix:{W:150,H:130,fr:[]},esfinge:{W:150,H:120,fr:[]},escaravelho:{W:130,H:80,fr:[]},corvo:{W:160,H:140,fr:[]},valquiria:{W:150,H:130,fr:[]},troll:{W:150,H:130,fr:[]},gmontanha:{W:170,H:160,fr:[]},gfogo:{W:180,H:160,fr:[]},ggelo:{W:170,H:160,fr:[]},bode:{W:130,H:100,fr:[]},javali:{W:140,H:90,fr:[]},einheri:{W:110,H:100,fr:[]},aguia:{W:170,H:150,fr:[]},gserpente:{W:120,H:110,fr:[]},xiuhcoatl:{W:130,H:110,fr:[]},serpenteE:{W:130,H:130,fr:[]},borboleta:{W:110,H:130,fr:[]},ahuizotl:{W:130,H:100,fr:[]},jaguar:{W:140,H:90,fr:[]},espectro:{W:120,H:110,fr:[]},cipactli:{W:150,H:80,fr:[]},ra:{W:110,H:80,fr:[]},serpjade:{W:110,H:110,fr:[]},esqueleto:{W:160,H:150,fr:[]},colossoP:{W:160,H:150,fr:[]},fenixsolar:{W:150,H:130,fr:[]},tzitzimitl:{W:150,H:150,fr:[]},wadjet:{W:110,H:110,fr:[]},petsuchos:{W:180,H:90,fr:[]},animalset:{W:130,H:100,fr:[]},escorpiao:{W:160,H:130,fr:[]},anubita:{W:120,H:120,fr:[]},mumia:{W:110,H:100,fr:[]},vingador:{W:150,H:150,fr:[]},lobo:{W:160,H:110,fr:[]},nidhogg:{W:200,H:140,fr:[]},gato:{W:130,H:90,fr:[]},vil_greg:{W:110,H:110,k:.4,vari:u=>{let t='p';if(u.st==='build'||u.st==='repair')t='h';else if(u.st==='farm')t='k';else if(u.st==='hunt')t='s';else if(u.st==='gather'||u.st==='toDrop'){const k=u.gk||(u.carry&&u.carry.k);t=k==='w'?'a':k==='f'?'k':'p'}return t+'_'+(u.carry&&u.carry.n>=1?u.carry.k:'')}},scout_greg:{W:140,H:120,k:.4},inf_greg:{W:130,H:130,k:.4},arc_greg:{W:120,H:110,k:.4},cav_greg:{W:150,H:130,k:.42},hero_greg:{W:150,H:130,k:.42},siege_greg:{W:140,H:100,k:.44},fboat_greg:{W:120,H:120,k:.44,vari:u=>(u.working?'w':'')+(u.carry&&u.carry.n>4?'c':'')},vil_egito:{W:110,H:110,k:.4,vari:u=>{let t='p';if(u.st==='build'||u.st==='repair')t='h';else if(u.st==='farm')t='k';else if(u.st==='hunt')t='s';else if(u.st==='gather'||u.st==='toDrop'){const k=u.gk||(u.carry&&u.carry.k);t=k==='w'?'a':k==='f'?'k':'p'}return t+'_'+(u.carry&&u.carry.n>=1?u.carry.k:'')}},scout_egito:{W:140,H:120,k:.4},inf_egito:{W:130,H:130,k:.4},arc_egito:{W:120,H:110,k:.4},cav_egito:{W:150,H:150,k:.4},hero_egito:{W:150,H:130,k:.42},siege_egito:{W:140,H:100,k:.44},fboat_egito:{W:130,H:120,k:.44,vari:u=>(u.working?'w':'')+(u.carry&&u.carry.n>4?'c':'')},vil_nord:{W:110,H:110,k:.4,vari:u=>{let t='p';if(u.st==='build'||u.st==='repair')t='h';else if(u.st==='farm')t='k';else if(u.st==='hunt')t='s';else if(u.st==='gather'||u.st==='toDrop'){const k=u.gk||(u.carry&&u.carry.k);t=k==='w'?'a':k==='f'?'k':'p'}return t+'_'+(u.carry&&u.carry.n>=1?u.carry.k:'')}},scout_nord:{W:140,H:120,k:.4},inf_nord:{W:130,H:130,k:.4},arc_nord:{W:120,H:120,k:.4},cav_nord:{W:150,H:130,k:.42},hero_nord:{W:150,H:130,k:.42},siege_nord:{W:140,H:100,k:.44},fboat_nord:{W:130,H:120,k:.44,vari:u=>(u.working?'w':'')+(u.carry&&u.carry.n>4?'c':'')},vil_azt:{W:110,H:110,k:.4,vari:u=>{let t='p';if(u.st==='build'||u.st==='repair')t='h';else if(u.st==='farm')t='k';else if(u.st==='hunt')t='s';else if(u.st==='gather'||u.st==='toDrop'){const k=u.gk||(u.carry&&u.carry.k);t=k==='w'?'a':k==='f'?'k':'p'}return t+'_'+(u.carry&&u.carry.n>=1?u.carry.k:'')}},scout_azt:{W:120,H:120,k:.4},inf_azt:{W:130,H:120,k:.4},arc_azt:{W:130,H:120,k:.4},cav_azt:{W:130,H:120,k:.4},hero_azt:{W:150,H:140,k:.42},siege_azt:{W:140,H:100,k:.44},fboat_azt:{W:130,H:80,k:.44,vari:u=>(u.working?'w':'')+(u.carry&&u.carry.n>4?'c':'')}};
const PRO={};const PSC=3;let PSCV=PSC;// escala real dos quadros (ajustada pelo perfil do aparelho)
const OL='rgba(28,18,10,.9)';
function pth(x,pts,close){x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)x.quadraticCurveTo(p[0],p[1],p[2],p[3]);else if(p.length===6)x.bezierCurveTo(p[0],p[1],p[2],p[3],p[4],p[5]);else x.lineTo(p[0],p[1])}if(close!==false)x.closePath()}
function fst(x,fill,lw,stroke){x.fillStyle=fill;x.fill();if(lw!==0){x.lineWidth=lw||1;x.strokeStyle=stroke||OL;x.lineJoin='round';x.stroke()}}
function lg(x,x0,y0,x1,y1,stops){const g=x.createLinearGradient(x0,y0,x1,y1);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g}
function rg(x,cx,cy,r,stops){const g=x.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g}
function ell(x,cx,cy,rx,ry,a){x.beginPath();x.ellipse(cx,cy,rx,ry,a||0,0,7)}
function frameParams(f){const walk=f[0]==='w'?+f[1]:-1;const ph=walk>=0?walk*Math.PI/2:0;return{walk:walk>=0,ph,leg:walk>=0?Math.sin(ph):0,leg2:walk>=0?Math.sin(ph+Math.PI):0,bob:walk>=0?Math.abs(Math.cos(ph))*1.6:0,atk:f[0]==='a'?+f[1]+1:0}}

// ---------- Ciclope ----------
// membro afunilado (cápsula) de a até b
function limb(x,a,b,w1,w2,fill,lw){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,ph=Math.atan2(dy,dx);x.beginPath();x.moveTo(a[0]+nx*w1,a[1]+ny*w1);x.lineTo(b[0]+nx*w2,b[1]+ny*w2);x.arc(b[0],b[1],w2,ph+Math.PI/2,ph-Math.PI/2,true);x.lineTo(a[0]-nx*w1,a[1]-ny*w1);x.arc(a[0],a[1],w1,ph-Math.PI/2,ph+Math.PI/2,true);x.closePath();fst(x,fill,lw===undefined?1.1:lw)}
// contorno peludo (elipse serrilhada)
function furEll(x,cx,cy,rx,ry,n,amp,rot){x.beginPath();for(let i=0;i<=n*2;i++){const a=i/(n*2)*Math.PI*2,r=i%2?1:1+amp;const px=Math.cos(a)*rx*r,py=Math.sin(a)*ry*r;const c=Math.cos(rot||0),s=Math.sin(rot||0);const X2=cx+px*c-py*s,Y2=cy+px*s+py*c;i?x.lineTo(X2,Y2):x.moveTo(X2,Y2)}x.closePath()}
function glowEye(x,cx,cy,r,col){const g=x.createRadialGradient(cx,cy,0,cx,cy,r*3);g.addColorStop(0,col);g.addColorStop(.35,col+'88');g.addColorStop(1,col+'00');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r*3,0,7);x.fill();x.fillStyle='#fff3c4';x.beginPath();x.ellipse(cx,cy,r,r*.7,0,0,7);x.fill();x.fillStyle=col;x.beginPath();x.ellipse(cx+r*.2,cy,r*.55,r*.55,0,0,7);x.fill()}

// ---------- Ciclope (pele cinza, martelo de pedra, couro e bronze) ----------
function drawCiclope(x,F,tc){const SK='#9a9ca3',SKL='#c4c6cc',SKD='#5e6169',LE='#7a4e2a',LED='#4e3018',BR='#b9822f',y0=-F.bob;
 const skin=(a,b)=>lg(x,a,0,b,0,[SKD,SK,SKL,SK,SKD]);
 // pernas grossas, postura aberta
 const legL=[-12,-34+y0],legR=[11,-34+y0];const st=F.walk?5:0;
 const leg=(hip,sw,back)=>{const knee=[hip[0]+sw*4-2,hip[1]+15],foot=[hip[0]+sw*7-3,-3];limb(x,hip,knee,9,7.5,back?lg(x,hip[0]-9,0,hip[0]+9,0,[shade(SKD,.8),shade(SK,.8),shade(SKD,.8)]):skin(hip[0]-9,hip[0]+9));limb(x,knee,foot,7.5,5.5,back?shade(SKD,.9):skin(knee[0]-8,knee[0]+8));
  pth(x,[[foot[0]-6,foot[1]-3],[foot[0]+9,foot[1]-3],[foot[0]+11,foot[1]+3],[foot[0]-7,foot[1]+3]]);fst(x,back?shade(SKD,.9):SK,1);x.strokeStyle='rgba(40,40,45,.6)';x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(foot[0]+5+i*2,foot[1]);x.lineTo(foot[0]+5+i*2,foot[1]+3);x.stroke()}};
 leg(legL,F.leg2,true);leg(legR,F.leg,false);
 // tanga rasgada + cinto com placa (gema na cor do time)
 pth(x,[[-20,-40+y0],[20,-40+y0],[22,-26+y0],[17,-20+y0],[14,-25+y0],[9,-16+y0],[4,-24+y0],[-2,-15+y0],[-6,-24+y0],[-12,-17+y0],[-15,-25+y0],[-22,-22+y0]]);fst(x,lg(x,0,-40,0,-16,['#8a5a32','#5e3a1c']),1.1);
 pth(x,[[-21,-44+y0],[21,-44+y0],[21,-38+y0],[-21,-38+y0]]);fst(x,LED,1);pth(x,[[-5,-46+y0],[5,-46+y0],[7,-41+y0],[0,-34+y0],[-7,-41+y0]]);fst(x,lg(x,-6,0,6,0,['#7a5420',BR,'#7a5420']),1);ell(x,0,-41+y0,2.2,2.2);fst(x,tc,.6);
 // braço de trás (segura o martelo)
 const atk=F.atk;const shB=[-22,-70+y0];
 let grip,hang;if(atk===1){grip=[-14,-96+y0];hang=-2.2}else if(atk===2){grip=[24,-50+y0];hang=.75}else{grip=[-22,-60+y0+(F.walk?F.leg*1.2:0)];hang=-2.35}
 const elbB=atk===2?[-4,-58+y0]:atk===1?[-30,-84+y0]:[-32,-58+y0];
 const hammer=()=>{x.save();x.translate(grip[0],grip[1]);x.rotate(hang);limb(x,[-10,0],[26,0],2.6,2.2,lg(x,0,-3,0,3,['#7a4e2a','#a87a4a','#5a3a1c']),1);
  x.strokeStyle='#3a2410';x.lineWidth=1.6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-1+i*2,-3);x.lineTo(1+i*2,3);x.stroke()}
  x.translate(28,0);pth(x,[[-6,-12],[8,-14],[13,-6],[12,8],[4,13],[-7,11],[-10,0]]);fst(x,rg(x,0,0,15,['#c9c6be','#9a968c','#5c5850']),1.2);
  x.strokeStyle='rgba(40,38,34,.6)';x.lineWidth=.8;x.beginPath();x.moveTo(-4,-6);x.lineTo(4,-2);x.lineTo(2,6);x.moveTo(7,-9);x.lineTo(9,-2);x.stroke();
  x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.moveTo(-4,-11);x.lineTo(6,-12);x.lineTo(2,-8);x.fill();x.restore()};
 if(atk!==2)hammer();
 limb(x,shB,elbB,8,7,lg(x,shB[0]-8,0,shB[0]+8,0,[shade(SKD,.85),shade(SK,.85),shade(SKD,.85)]));limb(x,elbB,grip,7,6.5,shade(SK,.82));
 pth(x,[[elbB[0]-5,elbB[1]-2],[elbB[0]+5,elbB[1]-2],[elbB[0]+4,elbB[1]+6],[elbB[0]-4,elbB[1]+6]]);
 ell(x,grip[0],grip[1],6.5,6);fst(x,shade(SK,.85),1);
 // tronco largo e curvado
 pth(x,[[-18,-40+y0],[-27,-62+y0],[-24,-74+y0],[-10,-80+y0],[14,-80+y0],[27,-72+y0],[28,-58+y0],[18,-40+y0]]);fst(x,rg(x,-4,-64+y0,34,[SKL,SK,SKD]),1.3);
 x.strokeStyle='rgba(50,52,58,.5)';x.lineWidth=1;x.beginPath();x.moveTo(-14,-64+y0);x.quadraticCurveTo(-2,-58+y0,2,-66+y0);x.moveTo(22,-64+y0);x.quadraticCurveTo(10,-57+y0,2,-66+y0);x.moveTo(2,-58+y0);x.lineTo(2,-44+y0);
 for(let i=0;i<2;i++){x.moveTo(-6,-52+i*6+y0);x.quadraticCurveTo(2,-50+i*6+y0,10,-52+i*6+y0)}x.stroke();
 // alça de couro em diagonal com rebites
 pth(x,[[14,-80+y0],[22,-78+y0],[-12,-40+y0],[-19,-42+y0]]);fst(x,lg(x,0,-80,0,-40,[LE,LED]),1);x.fillStyle=BR;for(let i=0;i<5;i++){const t=(i+.5)/5;ell(x,18-t*33,-79+y0+t*38,1.4,1.4);x.fill();x.strokeStyle=OL;x.lineWidth=.4;x.stroke()}
 // ombreira
 pth(x,[[12,-82+y0],[28,-80+y0],[33,-70+y0],[24,-66+y0],[14,-72+y0]]);fst(x,lg(x,12,-82,32,-68,['#9a6a3a',LED]),1.1);x.fillStyle=BR;[[20,-77],[27,-74],[24,-70]].forEach(([a,b])=>{x.beginPath();x.moveTo(a,b-2.2+y0);x.lineTo(a+2,b+y0);x.lineTo(a,b+2.2+y0);x.lineTo(a-2,b+y0);x.fill()});
 // cabeça baixa entre os ombros
 x.save();x.translate(6,-84+y0);if(atk===1)x.rotate(-.1);if(atk===2)x.rotate(.12);
 pth(x,[[-14,4],[-9,-2],[9,-2],[14,4],[10,8],[-10,8]]);fst(x,shade(SK,.9),1);// trapézio
 ell(x,0,-6,11,12);fst(x,rg(x,0,-6,13,[SKL,SK,SKD]),1.2);
 ell(x,-11,-4,2.6,4);fst(x,SK,.9);ell(x,11,-4,2.6,4);fst(x,SK,.9);
 x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.2;x.beginPath();x.arc(-3,-12,5,3.6,4.6);x.stroke();
 pth(x,[[-9,-9],[0,-12],[9,-9],[8,-6],[0,-8],[-8,-6]]);fst(x,shade(SKD,.9),.8);
 ell(x,0,-5.5,4.6,3.8);fst(x,'#f4f0e6',1);ell(x,.6,-5.4,2.6,2.6);fst(x,rg(x,.6,-5.4,2.8,['#9fd0e8','#3a7aa0','#163a52']),0);ell(x,.8,-5.3,1.1,1.3);x.fillStyle='#0a0a0a';x.fill();ell(x,-.2,-6.3,.7,.7);x.fillStyle='#fff';x.fill();
 x.strokeStyle='rgba(60,60,65,.7)';x.lineWidth=.7;x.beginPath();x.arc(0,-5,5.6,.4,2.7);x.stroke();
 ell(x,0,0,3.4,2.8);fst(x,rg(x,0,0,3.5,['#f2a0a0','#d06a6a','#9a4a4a']),.9);
 pth(x,[[-5,4.5],[0,3.6],[5,4.5],[3,6],[-3,6]]);fst(x,'#3a1a1a',.7);pth(x,[[-3.8,4.2],[-2.6,1.6],[-1.8,4.2]]);fst(x,'#f6eedc',.4);
 x.restore();
 // braço da frente com bracelete de bronze, punho fechado
 const shF=[24,-70+y0],elbF=atk===2?[30,-56+y0]:[31,-54+y0-(F.walk?F.leg2*1:0)],hand=atk===2?grip:[30,-38+y0+(F.walk?F.leg2*1.5:0)];
 limb(x,shF,elbF,8.5,7.5,skin(shF[0]-9,shF[0]+9));limb(x,elbF,hand,7.5,6.5,skin(elbF[0]-8,elbF[0]+8));
 const bm=[elbF[0]+(hand[0]-elbF[0])*.55,elbF[1]+(hand[1]-elbF[1])*.55];limb(x,[bm[0]-(hand[0]-elbF[0])*.15,bm[1]-(hand[1]-elbF[1])*.15],[bm[0]+(hand[0]-elbF[0])*.2,bm[1]+(hand[1]-elbF[1])*.2],8,7.5,lg(x,bm[0]-8,0,bm[0]+8,0,['#7a5420',BR,'#e0b05a',BR]),1);
 if(atk===2)hammer();
 ell(x,hand[0],hand[1],6.5,6);fst(x,rg(x,hand[0],hand[1],7,[SKL,SK,SKD]),1.1);x.strokeStyle='rgba(50,50,55,.6)';x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(hand[0]-3+i*2.5,hand[1]-2);x.lineTo(hand[0]-3+i*2.5,hand[1]+2);x.stroke()}}

// ---------- Cérbero (pelagem negra, olhos em brasa, coleira de espinhos, cauda de serpente) ----------
function drawCerbero(x,F,tc){const FU='#2c2426',FUL='#5a3c3c',FUD='#141012',y0=-F.bob,lunge=F.atk===1?3:F.atk===2?8:0;
 // cauda de serpente erguida
 x.save();x.translate(-28,-38+y0);const tw=F.walk?Math.sin(F.ph)*3:Math.sin(1)*1;
 x.strokeStyle='#1e1a1a';x.lineWidth=5.5;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-12,-2,-14,-18,-6,-26+tw);x.bezierCurveTo(0,-32+tw,-2,-38+tw,-8,-40+tw);x.stroke();x.strokeStyle='#3a3434';x.lineWidth=3;x.stroke();
 x.strokeStyle='rgba(120,110,100,.5)';x.lineWidth=.5;for(let i=0;i<7;i++){const t=i/7;x.beginPath();x.arc(-8-Math.sin(t*3)*4,-4-t*30+tw*t,1.6,0,Math.PI);x.stroke()}
 x.save();x.translate(-9,-41+tw);x.rotate(-.5);ell(x,0,0,4.8,3.2);fst(x,lg(x,0,-3,0,3,['#4a5a3a','#2a3a22']),.9);x.fillStyle='#ffcc33';x.fillRect(-1.5,-1.8,1.4,1.2);x.strokeStyle='#d03030';x.lineWidth=.7;x.beginPath();x.moveTo(-4.5,.5);x.lineTo(-8,1);x.lineTo(-9,-.4);x.moveTo(-8,1);x.lineTo(-9,2);x.stroke();x.restore();x.restore();
 const pawL=(hip,sw,back)=>{const k=back?.7:1,knee=[hip[0]+sw*5,hip[1]+11],paw=[hip[0]+sw*8+1,-3];limb(x,hip,knee,6.5,4.5,lg(x,hip[0]-6,0,hip[0]+6,0,[shade(FUD,k),shade(FUL,k),shade(FUD,k)]));limb(x,knee,paw,4.5,3.6,shade(FU,k));
  ell(x,paw[0]+2,paw[1]+1,5,2.8);fst(x,shade(FU,k),1);x.fillStyle='#e9e0c8';for(let i=0;i<3;i++){x.beginPath();x.moveTo(paw[0]+3+i*2,paw[1]+2);x.lineTo(paw[0]+4.5+i*2,paw[1]+4.8);x.lineTo(paw[0]+5+i*2,paw[1]+2);x.fill()}};
 pawL([-20,-24+y0],F.leg2,true);pawL([12,-26+y0],F.leg,true);
 // corpo peludo
 furEll(x,-6,-34+y0,26,13,22,.12,-.04);fst(x,rg(x,-8,-40+y0,28,[FUL,FU,FUD]),1.2);
 x.strokeStyle='rgba(120,60,60,.35)';x.lineWidth=.8;for(let i=0;i<10;i++){x.beginPath();x.moveTo(-26+i*5,-40+y0+Math.sin(i)*2);x.lineTo(-24+i*5,-34+y0+Math.sin(i)*2);x.stroke()}
 // peito e crina espessa
 furEll(x,14,-40+y0,14,15,16,.18,.2);fst(x,rg(x,10,-46+y0,18,[FUL,FU,FUD]),1.2);
 pawL([-14,-24+y0],F.leg,false);pawL([18,-26+y0],F.leg2,false);
 // coleira larga de espinhos
 pth(x,[[4,-36+y0],[8,-50+y0],[26,-52+y0],[24,-36+y0],[14,-30+y0]],true);x.save();x.clip();x.restore();
 x.save();x.translate(15,-40+y0);x.rotate(.15);pth(x,[[-12,-4],[12,-4],[12,2],[-12,2]]);fst(x,lg(x,0,-4,0,2,['#6a4424','#3a2410']),1);
 x.fillStyle='#cfc8b8';for(let i=0;i<6;i++){const px=-10+i*4;x.beginPath();x.moveTo(px-1.5,-4);x.lineTo(px,-9);x.lineTo(px+1.5,-4);x.fill();x.strokeStyle=OL;x.lineWidth=.4;x.stroke()}ell(x,0,0,2,2);fst(x,tc,.6);x.restore();
 // três cabeças lado a lado
 const head=(ox,oy,k,jaw,tilt)=>{x.save();x.translate(ox,oy+y0);x.rotate(tilt);x.scale(1.12,1.12);
  furEll(x,0,0,9,8.5,12,.16,0);fst(x,rg(x,-1,-2,10,[shade(FUL,k),shade(FU,k),shade(FUD,k)]),1.1);
  pth(x,[[-6,-5],[-8,-15],[-1,-7]]);fst(x,shade(FU,k),.9);pth(x,[[-5.5,-6.5],[-6.6,-12],[-2.4,-7.2]]);fst(x,'#5a2a2a',0);
  pth(x,[[1,-7],[3,-16],[6,-6]]);fst(x,shade(FU,k),.9);
  // focinho
  pth(x,[[4,-4],[15,-3],[17,0],[15,3],[5,3]]);fst(x,lg(x,4,-4,4,3,[shade(FUL,k),shade(FU,k)]),1);ell(x,16,-1.6,1.6,1.2);x.fillStyle='#050404';x.fill();
  x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=.6;x.beginPath();x.moveTo(6,-4);x.quadraticCurveTo(9,-6,12,-3.6);x.stroke();
  // mandíbula aberta com presas
  x.save();x.translate(5,3);x.rotate(jaw);pth(x,[[0,0],[11,-.5],[10,3],[0,3.5]]);fst(x,shade(FU,k*.9),1);x.fillStyle='#fff6dc';for(let i=0;i<3;i++){x.beginPath();x.moveTo(3+i*3,0);x.lineTo(3.8+i*3,-2.2);x.lineTo(4.6+i*3,0);x.fill()}x.restore();
  pth(x,[[5,2.6],[15,2.4],[14,3.8+jaw*10],[5,3.4+jaw*8]]);fst(x,'#7a1414',0);
  x.fillStyle='#fff6dc';for(let i=0;i<4;i++){x.beginPath();x.moveTo(6+i*2.3,2.4);x.lineTo(6.8+i*2.3,4.6+(i===0?1.4:0));x.lineTo(7.6+i*2.3,2.4);x.fill()}
  glowEye(x,4,-3.4,1.5,'#ff2a1a');x.strokeStyle='#000';x.lineWidth=1.1;x.beginPath();x.moveTo(.8,-5.6);x.lineTo(7.4,-4.2);x.stroke();x.restore()};
 const jw=F.atk?(F.atk===2?.5:.3):.18;
 head(16+lunge*.6,-60,.62,F.atk===2?.35:jw,-.35);
 head(26+lunge*.8,-52,1.08,F.atk===1?.45:jw,.05);
 head(20+lunge,-46,.85,jw+.08,-.12)}

// ---------- Grifo (asas erguidas de águia, cabeça branca, corpo de leão) ----------
function drawGrifo(x,F,tc){const LI='#d29a3a',LIL='#f0c46a',LID='#8a5a1c',GF='#c8902a',GFL='#ecc46a',GFD='#5e3a14',WH='#f6f0e2',BK='#f2c03a',y0=-F.bob;
 const flap=F.atk===1?-.5:F.atk===2?.35:F.walk?Math.sin(F.ph)*.18:0;
 const wing=(back)=>{const k=back?.68:1;x.save();x.translate(back?-2:-3,-48+y0);x.rotate((back?.22:-.55)+flap);x.scale(back?.9:1,back?.9:1);
  const fea=(px,py,len,wd,ang,c1,c2)=>{x.save();x.translate(px,py);x.rotate(ang);pth(x,[[0,-wd*.5],[len*.55,-wd*.55,len*.9,-wd*.3],[len,0],[len*.9,wd*.3,len*.55,wd*.55],[0,wd*.5]]);fst(x,lg(x,0,0,len,0,[shade(c1,k),shade(c2,k)]),.55);
   x.strokeStyle='rgba(255,235,190,.4)';x.lineWidth=.45;x.beginPath();x.moveTo(1,0);x.lineTo(len*.88,0);x.stroke();x.restore()};
  // primárias: penas longas apontando para cima e para trás
  for(let i=0;i<8;i++){const t=i/7;fea(2-t*4,-30+t*6,26+8*Math.sin(t*3),6,-1.45-t*.62,GF,GFD)}
  // secundárias
  for(let i=0;i<7;i++){const t=i/6;fea(-1-t*2,-6-t*16,18,6.2,-2.25+t*.25,GFL,'#96681e')}
  // coberteiras douradas em escamas
  for(let r=0;r<3;r++)for(let i=0;i<6;i++){const py=-4-i*5.2-r*1.2,px=2-r*4.2+i*.3;ell(x,px,py,3.6,2.6,-1.2);fst(x,shade(r===0?GFL:r===1?GF:'#a87420',k),.45)}
  // bordo de ataque
  pth(x,[[3,2],[6,-14,5,-30],[2,-36],[1,-30],[2,-14,-2,2]]);fst(x,shade(GFL,k),.8);x.restore()};
 wing(true);
 // pernas traseiras de leão + cauda com tufo
 const lleg=(hip,sw,k)=>{const knee=[hip[0]-3+sw*4,hip[1]+10],paw=[hip[0]+sw*7,-3];limb(x,hip,knee,7.5,5,lg(x,hip[0]-7,0,hip[0]+7,0,[shade(LID,k),shade(LI,k),shade(LIL,k)]));limb(x,knee,paw,4.5,3.4,shade(LI,k*.92));ell(x,paw[0]+1.5,paw[1]+1,4.6,2.6);fst(x,shade(LI,k),1)};
 lleg([-22,-26+y0],F.leg2,.72);
 x.save();x.translate(-31,-34+y0);x.rotate(F.walk?Math.sin(F.ph)*.15:0);x.strokeStyle=LID;x.lineWidth=2.6;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-9,2,-14,-6,-12,-16);x.stroke();
 furEll(x,-12,-19,3.4,4.6,7,.3,.3);fst(x,lg(x,-12,-24,-12,-14,['#a0702a','#5e3a14']),.8);x.restore();
 // corpo de leão
 pth(x,[[-31,-30+y0],[-27,-42+y0],[-6,-45+y0],[12,-44+y0],[16,-30+y0],[2,-22+y0],[-22,-22+y0]]);fst(x,rg(x,-8,-38+y0,28,[LIL,LI,LID]),1.2);
 x.strokeStyle='rgba(120,70,20,.45)';x.lineWidth=.8;x.beginPath();x.moveTo(-24,-28+y0);x.quadraticCurveTo(-17,-37+y0,-9,-30+y0);x.moveTo(-4,-27+y0);x.quadraticCurveTo(2,-33+y0,8,-28+y0);x.stroke();
 lleg([-15,-25+y0],F.leg,1);
 // patas dianteiras de águia
 const tal=(sh,sw,k)=>{const knee=[sh[0]+2+sw*4+(F.atk===1?6:0),sh[1]+10-(F.atk===1?6:0)],ft=[sh[0]+3+sw*6+(F.atk===1?10:0),-3-(F.atk===1?8:0)];
  limb(x,sh,knee,5.5,3.2,shade(GF,k));limb(x,knee,ft,2.6,2.2,lg(x,knee[0]-3,0,knee[0]+3,0,[shade('#c99a2a',k),shade('#f2c94c',k),shade('#a67a1a',k)]),.9);
  x.strokeStyle='rgba(90,60,10,.6)';x.lineWidth=.5;for(let i=1;i<4;i++){const t=i/4;x.beginPath();x.moveTo(knee[0]+(ft[0]-knee[0])*t-2,knee[1]+(ft[1]-knee[1])*t);x.lineTo(knee[0]+(ft[0]-knee[0])*t+2,knee[1]+(ft[1]-knee[1])*t);x.stroke()}
  x.strokeStyle=shade('#d9a830',k);x.lineWidth=1.6;x.lineCap='round';[[-4,2],[0,3.5],[4,2.5]].forEach(([a,b])=>{x.beginPath();x.moveTo(ft[0],ft[1]);x.lineTo(ft[0]+a+1,ft[1]+b);x.stroke()});
  x.fillStyle='#1e1812';[[-4,2],[0,3.5],[4,2.5]].forEach(([a,b])=>{x.beginPath();x.moveTo(ft[0]+a+1,ft[1]+b-.8);x.quadraticCurveTo(ft[0]+a+3.4,ft[1]+b,ft[0]+a+2.4,ft[1]+b+2.6);x.lineTo(ft[0]+a+1,ft[1]+b+.8);x.fill()})};
 tal([8,-30+y0],F.leg2,.72);
 // peito de penas douradas em camadas
 pth(x,[[2,-48+y0],[18,-52+y0],[22,-36+y0],[14,-26+y0],[4,-28+y0]]);fst(x,lg(x,0,-52+y0,0,-26+y0,[GFL,GF]),1);
 for(let r=0;r<5;r++)for(let i=0;i<4;i++){const px=6+i*3.6+(r%2)*1.8,py=-46+r*4+y0;pth(x,[[px-2.6,py-1],[px+2.6,py-1],[px+1.6,py+2.4],[px,py+3.4],[px-1.6,py+2.4]]);fst(x,r<2?shade(GFL,1.04):shade(GF,1-r*.04),.4)}
 tal([15,-30+y0],F.leg,1);
 // cabeça de águia branca
 x.save();x.translate(18,-56+y0);x.rotate(F.atk===1?-.25:F.atk===2?.18:0);
 pth(x,[[-8,12],[-7,-2],[3,-8],[10,-4],[9,10]]);fst(x,lg(x,0,-8,0,12,[WH,shade(WH,.9)]),1);
 for(let r=0;r<3;r++)for(let i=0;i<3;i++){const px=-4+i*4+(r%2)*2,py=2+r*3.2;pth(x,[[px-2,py],[px+2,py],[px,py+2.6]]);fst(x,shade(WH,.92),0)}
 x.translate(4,-10);furEll(x,0,0,8.4,7.4,10,.08,0);fst(x,rg(x,-1,-1,9,['#ffffff',WH,'#d6ccb4']),1.1);
 pth(x,[[-7,-1],[-13,1],[-8,2],[-12,5],[-6,4]]);fst(x,WH,.7);
 const open=F.atk===2?.45:F.atk===1?.15:0;
 x.save();x.rotate(-open*.25);pth(x,[[4,-3.5],[11,-4,15,1],[14,5],[11,1.5],[6,2.4]]);fst(x,lg(x,4,-4,15,5,['#ffe28a',BK,'#b8860b']),1);x.restore();
 x.save();x.rotate(open*.6);pth(x,[[5.5,2.2],[12,2.6],[7,4.6]]);fst(x,'#d9a520',.8);x.restore();if(open){pth(x,[[6,2],[12,2.6],[7.6,4.4]]);fst(x,'#6a1414',0)}
 ell(x,3.2,-2.4,2.1,1.8);x.fillStyle='#ffae1a';x.fill();ell(x,3.6,-2.4,.9,1.1);x.fillStyle='#120a04';x.fill();ell(x,3,-3,.4,.4);x.fillStyle='#fff';x.fill();
 x.strokeStyle='#3a2410';x.lineWidth=1.3;x.beginPath();x.moveTo(-.6,-4.6);x.quadraticCurveTo(3,-5.6,6.4,-3.6);x.stroke();x.restore();
 // faixa do time
 pth(x,[[4,-45+y0],[17,-49+y0],[18,-46+y0],[5,-42+y0]]);fst(x,tc,.6);
 wing(false)}

// asa de penas em camadas reutilizável (cores: primárias, secundárias, coberteiras, bordo)
function featherWing(x,ox,oy,ang,sc,k,C){x.save();x.translate(ox,oy);x.rotate(ang);x.scale(sc,sc);
 const fea=(px,py,len,wd,a,c1,c2)=>{x.save();x.translate(px,py);x.rotate(a);pth(x,[[0,-wd*.5],[len*.55,-wd*.55,len*.9,-wd*.3],[len,0],[len*.9,wd*.3,len*.55,wd*.55],[0,wd*.5]]);fst(x,lg(x,0,0,len,0,[shade(c1,k),shade(c2,k)]),.55);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=.45;x.beginPath();x.moveTo(1,0);x.lineTo(len*.88,0);x.stroke();x.restore()};
 for(let i=0;i<8;i++){const t=i/7;fea(2-t*4,-30+t*6,27+8*Math.sin(t*3),6,-1.45-t*.62,C[0],C[1])}
 for(let i=0;i<7;i++){const t=i/6;fea(-1-t*2,-6-t*16,18,6.2,-2.25+t*.25,C[2],C[0])}
 for(let r=0;r<3;r++)for(let i=0;i<6;i++){const py=-4-i*5.2-r*1.2,px=2-r*4.2+i*.3;ell(x,px,py,3.6,2.6,-1.2);fst(x,shade(C[3+Math.min(r,1)],k),.45)}
 pth(x,[[3,2],[6,-14,5,-30],[2,-36],[1,-30],[2,-14,-2,2]]);fst(x,shade(C[3],k),.8);x.restore()}
// perna de cavalo com articulações e casco
function horseLeg(x,hip,sw,k,hind,col,colD,hoof,lift){const kn=hind?[hip[0]-2+sw*4,hip[1]+10]:[hip[0]+1+sw*4,hip[1]+11-(lift||0)],
 hock=hind?[kn[0]+3+sw*2,kn[1]+8]:[kn[0]+sw*3+(lift?6:0),kn[1]+8-(lift||0)*.6],ft=[hock[0]+(hind?1:1)+sw*2,lift?hock[1]+5:-3];
 limb(x,hip,kn,6.9,4.6,OL,0);limb(x,kn,hock,4.2,3.2,OL,0);limb(x,hock,ft,3.2,3,OL,0);const gL=lg(x,hip[0]-6,0,hip[0]+6,0,[shade(colD,k),shade(col,k),shade(col,k*1.05)]);limb(x,hip,kn,6,3.8,gL,0);limb(x,kn,hock,3.4,2.4,shade(col,k*.97),0);limb(x,hock,ft,2.4,2.2,shade(col,k*.94),0);
 pth(x,[[ft[0]-2.6,ft[1]-1],[ft[0]+2.8,ft[1]-1],[ft[0]+3.4,ft[1]+2.5],[ft[0]-3,ft[1]+2.5]]);fst(x,shade(hoof,k),.8)}

// ---------- Pégaso ----------
function drawPegaso(x,F,tc){const W='#f6f7fb',WL='#ffffff',WD='#a9b4c8',MA='#cfe3f7',MAD='#7f9cc4',GO='#e0b33a',y0=-F.bob;
 const rear=F.atk===1?1:F.atk===2?.45:0;x.save();if(rear){x.translate(-14,-24);x.rotate(-.32*rear);x.translate(14,24)}
 const flap=F.atk?-.45:F.walk?Math.sin(F.ph)*.22:0;const CW=['#e8edf6','#9fb2cc','#f4f7fc','#ffffff','#dfe7f2'];
 featherWing(x,-2,-46+y0,.25+flap,.95,.72,CW);
 // cauda esvoaçante
 x.save();x.translate(-24,-42+y0);const tw=F.walk?Math.sin(F.ph)*.12:0;x.rotate(tw);
 for(let i=0;i<5;i++){x.strokeStyle=i%2?MA:MAD;x.lineWidth=3.4-i*.4;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-8,2+i,-12,10+i*2,-8-i*2,24+i*1.5);x.stroke()}x.restore();
 horseLeg(x,[-18,-30+y0],F.leg2,.75,true,W,WD,GO);horseLeg(x,[10,-30+y0],F.leg,.75,false,W,WD,GO,rear?8:0);
 // corpo
 pth(x,[[-28,-38+y0],[-29,-46+y0,-22,-50+y0],[-14,-48+y0],[-6,-46+y0,4,-46+y0],[10,-50+y0],[16,-46+y0,20,-38+y0],[18,-30+y0],[12,-25+y0,0,-25+y0],[-12,-26+y0],[-20,-26+y0,-26,-30+y0]]);fst(x,rg(x,-6,-42+y0,28,[WL,W,WD]),1.3);
 x.strokeStyle='rgba(120,135,160,.45)';x.lineWidth=.8;x.beginPath();x.moveTo(-20,-32+y0);x.quadraticCurveTo(-14,-40+y0,-6,-34+y0);x.moveTo(6,-30+y0);x.quadraticCurveTo(12,-36+y0,14,-30+y0);x.stroke();
 horseLeg(x,[-14,-30+y0],F.leg,1,true,W,WD,GO);horseLeg(x,[14,-31+y0],F.leg2,1,false,W,WD,GO,rear?11:0);
 // pescoço e cabeça
 pth(x,[[8,-46+y0],[16,-62+y0],[24,-66+y0],[28,-58+y0],[22,-44+y0],[18,-36+y0]]);fst(x,lg(x,8,-66+y0,26,-36+y0,[WL,W,shade(WD,1.1)]),1.1);
 x.save();x.translate(24,-64+y0);x.rotate(.55);
 pth(x,[[-5,-3],[0,-7,8,-5],[14,-2],[18,0,17,3],[15,5],[10,6,4,5],[0,7,-5,3]]);fst(x,lg(x,0,-6,0,6,[WL,W,WD]),1.2);
 pth(x,[[-3,-5],[-2,-11],[1,-5]]);fst(x,W,.9);pth(x,[[-1.8,-5.6],[-1.6,-9],[0,-5.6]]);fst(x,'#f2c8d0',0);ell(x,15.5,1.2,1,.7);x.fillStyle='#5a6274';x.fill();
 ell(x,4,-1,1.5,1.2);x.fillStyle='#1a2a4a';x.fill();ell(x,3.6,-1.5,.5,.5);x.fillStyle='#fff';x.fill();
 // cabresto com a cor do time
 x.strokeStyle=tc;x.lineWidth=1.2;x.beginPath();x.moveTo(1,-4);x.lineTo(1,5);x.moveTo(1,1);x.lineTo(13,1);x.stroke();ell(x,1,1,1,1);x.fillStyle=GO;x.fill();x.restore();
 // crina em mechas
 for(let i=0;i<6;i++){const t=i/5,px=24-t*12,py=-68+t*20+y0;x.strokeStyle=i%2?MA:shade(MAD,1.1);x.lineWidth=3-t;x.lineCap='round';x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px-6,py+2,px-9-t*2,py+7+(F.walk?Math.sin(F.ph+i)*1.5:0));x.stroke()}
 // peitoral dourado
 pth(x,[[12,-44+y0],[20,-42+y0],[20,-38+y0],[12,-40+y0]]);fst(x,GO,.6);ell(x,16,-41+y0,1.6,1.6);fst(x,tc,.4);
 featherWing(x,0,-47+y0,-.5+flap,1.05,1,CW);x.restore()}

// ---------- Hipocampo ----------
function drawHipocampo(x,F,tc){const B='#24508a',BL='#4f8fd0',BD='#0f2a52',BE='#9fd8f0',FN='#3fd0c8',TB='#1f9aa8',TBL='#6fe0e0',TBD='#0f4a5a',y0=-F.bob;const ph=F.walk?F.ph:0,lun=F.atk===1?-2:F.atk===2?5:0;
 // cauda de peixe ondulada com escamas
 const pts=[];for(let i=0;i<=14;i++){const t=i/14;pts.push([-6-t*32,-30-Math.sin(t*2.6)*6*t-t*t*16+Math.sin(ph+t*4)*2.4*t+y0*(1-t)])}
 for(let i=pts.length-1;i>=0;i--){const t=i/14,r=10*(1-t*.78);ell(x,pts[i][0],pts[i][1],r*1.05,r,0);fst(x,rg(x,pts[i][0],pts[i][1]-r*.3,r*1.3,t<.12?[BL,B,BD]:[TBL,TB,TBD]),i%3?0:.6)}
 x.strokeStyle='rgba(10,50,90,.45)';x.lineWidth=.6;for(let i=1;i<14;i++){const t=i/14,r=10*(1-t*.78);for(let j=-1;j<=1;j++){x.beginPath();x.arc(pts[i][0]+1,pts[i][1]+j*r*.5,r*.42,Math.PI*.6,Math.PI*1.4);x.stroke()}}
 const end=pts[14],pr=pts[13];const a=Math.atan2(end[1]-pr[1],end[0]-pr[0]);x.save();x.translate(end[0],end[1]);x.rotate(a);
 pth(x,[[0,0],[6,-10,12,-14],[9,-4],[13,2],[6,8,0,0]]);fst(x,lg(x,0,-14,12,4,[TBL,TB,TBD]),.9);x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=.5;for(let i=0;i<4;i++){x.beginPath();x.moveTo(1,0);x.lineTo(10,-11+i*4);x.stroke()}x.restore();
 // barbatanas dorsais ao longo da cauda
 for(let i=2;i<11;i+=2){const p=pts[i],r=10*(1-i/14*.78);pth(x,[[p[0]+3,p[1]-r],[p[0]-1,p[1]-r-6],[p[0]-4,p[1]-r+1]]);fst(x,'rgba(95,224,214,.85)',.5)}
 // patas dianteiras com nadadeiras
 const fin=(sh,sw,k)=>{const el=[sh[0]+4+sw*5,sh[1]+9-Math.max(0,sw)*3],tip=[el[0]+6+sw*3,el[1]+6];limb(x,sh,el,4.5,3,shade(B,k));limb(x,el,tip,3,2.2,shade(B,k*.95));
  x.save();x.translate(tip[0],tip[1]);x.rotate(.3+sw*.3);pth(x,[[-1,-2],[9,-3],[12,2],[6,5],[-1,2]]);fst(x,lg(x,0,-3,12,3,[shade(FN,k),shade(BL,k)]),.7);x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=.4;for(let i=0;i<3;i++){x.beginPath();x.moveTo(0,0);x.lineTo(10,-2+i*2.5);x.stroke()}x.restore()};
 fin([8,-30+y0],F.walk?Math.sin(ph+Math.PI):0,.75);
 // tronco equino
 pth(x,[[-10,-24+y0],[-12,-38+y0],[0,-46+y0],[14,-46+y0],[20,-36+y0],[14,-24+y0]]);fst(x,rg(x,2,-40+y0,20,[BL,B,BD]),1.2);
 pth(x,[[2,-26+y0],[12,-30+y0],[16,-26+y0],[8,-22+y0]]);fst(x,BE,.6);
 x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=.6;for(let i=0;i<4;i++){x.beginPath();x.arc(-2+i*4,-34+y0,2,Math.PI*.2,Math.PI*.8);x.stroke()}
 fin([14,-30+y0],F.walk?Math.sin(ph):0,1);
 // pescoço e cabeça
 x.save();x.translate(lun,0);
 pth(x,[[10,-44+y0],[16,-60+y0],[24,-64+y0],[28,-56+y0],[22,-42+y0],[18,-34+y0]]);fst(x,lg(x,10,-64+y0,24,-34+y0,[BL,B,BD]),1.1);
 // crina de barbatanas
 for(let i=0;i<6;i++){const t=i/5,px=22-t*11,py=-66+t*20+y0;pth(x,[[px+2,py],[px-7-(F.walk?Math.sin(ph+i):0),py-3+t],[px-3,py+4]]);fst(x,i%2?'rgba(95,224,214,.95)':'rgba(140,240,232,.9)',.5)}
 x.translate(24,-63+y0);x.rotate(.55+(F.atk===2?.15:0));
 pth(x,[[-4,-4],[8,-4],[16,-1],[17,3],[12,5],[2,5],[-4,3]]);fst(x,lg(x,0,-4,0,5,[BL,B,BD]),1.1);
 if(F.atk===2){pth(x,[[10,3.5],[17,3],[15,6.5],[9,5.5]]);fst(x,'#0f3a5a',.6)}
 pth(x,[[-2,-4],[-3,-11],[1,-4]]);fst(x,FN,.7);pth(x,[[1,-4],[2,-9],[4,-4]]);fst(x,FN,.6);
 ell(x,15.5,1.2,1,.7);x.fillStyle='#0f3a5a';x.fill();ell(x,4,-1,1.7,1.3);x.fillStyle='#fff8d0';x.fill();ell(x,4.3,-1,.8,1);x.fillStyle='#062a44';x.fill();
 x.strokeStyle=tc;x.lineWidth=1.2;x.beginPath();x.moveTo(1,-4);x.lineTo(1,5);x.stroke();x.restore()}

// ---------- Tritão ----------
function drawTritao(x,F,tc){const SK='#5f9fd6',SKL='#a8d4f4',SKD='#2f5f96',SC='#1f9a9a',SCL='#6fe0d0',SCD='#0f4f5a',GO='#e0b33a',HA='#eef2f6',y0=-F.bob;
 const sway=F.walk?Math.sin(F.ph)*2:0;
 // cauda escamada enrolada no chão
 const pts=[];const bz=(t,a,b,c,d)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d;for(let i=0;i<=16;i++){const t=i/16;pts.push([bz(t,0,14,-6,-38)+sway*t,bz(t,-44,-12,2,-30)+y0*(1-t)+Math.sin(t*3+(F.walk?F.ph:0))*1.2*t])}
 pts.forEach((p,i)=>{if(i===0)return});
 for(let i=pts.length-1;i>=0;i--){const t=i/16,r=11*(1-t*.62);ell(x,pts[i][0],pts[i][1],r*1.1,r*.9);fst(x,rg(x,pts[i][0],pts[i][1]-r*.3,r*1.3,[SCL,SC,SCD]),i%4?0:.6)}
 x.strokeStyle='rgba(8,40,36,.45)';x.lineWidth=.55;for(let i=1;i<16;i++){const t=i/16,r=11*(1-t*.62);for(let j=-1;j<=1;j++){x.beginPath();x.arc(pts[i][0],pts[i][1]+j*r*.45,r*.4,Math.PI*1.1,Math.PI*1.9);x.stroke()}}
 const e=pts[16],p2=pts[15];x.save();x.translate(e[0],e[1]);x.rotate(Math.atan2(e[1]-p2[1],e[0]-p2[0]));pth(x,[[0,0],[5,-11,13,-14],[9,-3],[14,4],[5,9,0,0]]);fst(x,lg(x,0,-14,12,4,[SCL,SC,SCD]),.9);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=.5;for(let i=0;i<4;i++){x.beginPath();x.moveTo(1,0);x.lineTo(11,-11+i*4.5);x.stroke()}x.restore();
 // nadadeiras laterais na cintura
 pth(x,[[-10,-44+y0],[-20,-40+y0],[-12,-36+y0]]);fst(x,'rgba(127,216,196,.9)',.5);
 // cinto de conchas
 const ty=-52+y0;pth(x,[[-12,ty+2],[12,ty+2],[13,ty+8],[-13,ty+8]]);fst(x,lg(x,0,ty,0,ty+8,['#a8743a','#6a4420']),.9);for(let i=0;i<4;i++){ell(x,-8+i*5.4,ty+5,2,1.8);fst(x,i===1?tc:'#f2e6d0',.4)}
 // braço de trás
 const atk=F.atk;const shB=[-12,-78+y0];limb(x,shB,[-17,-64+y0],5.5,4.5,shade(SK,.8));limb(x,[-17,-64+y0],[-14,-52+y0],4.5,4,shade(SK,.78));ell(x,-14,-51+y0,4,3.6);fst(x,shade(SK,.8),.9);
 // tronco atlético
 pth(x,[[-12,-52+y0],[-15,-72+y0],[-12,-80+y0],[12,-80+y0],[16,-72+y0],[12,-52+y0]]);fst(x,rg(x,-2,-70+y0,22,[SKL,SK,SKD]),1.2);
 x.strokeStyle='rgba(20,50,90,.5)';x.lineWidth=.8;x.beginPath();x.moveTo(-10,-70+y0);x.quadraticCurveTo(-2,-66+y0,0,-72+y0);x.moveTo(12,-70+y0);x.quadraticCurveTo(4,-66+y0,0,-72+y0);x.moveTo(0,-66+y0);x.lineTo(0,-54+y0);for(let i=0;i<2;i++){x.moveTo(-6,-62+i*4+y0);x.lineTo(6,-62+i*4+y0)}x.stroke();
 // colar de conchas
 for(let i=0;i<5;i++){ell(x,-8+i*4,-78+i%2+y0,1.8,1.5);fst(x,'#f2e6d0',.4)}
 // cabeça: barba de algas, coroa de coral, olhar severo
 x.save();x.translate(1,-88+y0);
 for(let i=0;i<6;i++){x.strokeStyle=i%2?HA:shade(HA,1.2);x.lineWidth=2;x.lineCap='round';x.beginPath();x.moveTo(-6+i*2.4,4);x.quadraticCurveTo(-7+i*2.4,10,-5+i*2,15+(i%2)*2);x.stroke()}
 ell(x,0,0,7.5,8.5);fst(x,rg(x,0,0,9,[SKL,SK,SKD]),1.1);
 for(let i=0;i<7;i++){x.strokeStyle=i%2?HA:shade(HA,1.15);x.lineWidth=2.4;x.beginPath();x.moveTo(-6+i*1.6,-5);x.quadraticCurveTo(-11-i*.5,-2,-10-i*.6,6+i);x.stroke()}
 pth(x,[[-7,-5],[-5,-13],[-2,-8],[0,-16],[2,-8],[5,-13],[7,-5]]);fst(x,lg(x,0,-16,0,-5,['#fff0a8',GO,'#9a6a10']),.9);ell(x,0,-7,1.4,1.4);fst(x,'#3ab0ff',.4);
 x.strokeStyle='#2a1a10';x.lineWidth=1.2;x.beginPath();x.moveTo(-.5,-3);x.lineTo(5.5,-2.2);x.stroke();
 ell(x,3.4,-1,1.5,1.1);x.fillStyle='#fff';x.fill();ell(x,3.8,-1,.8,.9);x.fillStyle='#0a6a7a';x.fill();
 pth(x,[[6,0],[8,3],[5.5,3.4]]);fst(x,SKD,.6);x.strokeStyle='#1a2a4a';x.lineWidth=.8;x.beginPath();x.moveTo(3,5.5);x.lineTo(7,5);x.stroke();x.restore();
 // braço da frente com tridente
 const shF=[13,-77+y0];const reach=atk===1?-6:atk===2?10:0;const hand=[19+reach,-58+y0-(atk===1?2:0)];const elb=[17+reach*.4,-66+y0];
 x.save();x.translate(hand[0],hand[1]);x.rotate(atk===2?.95:atk===1?.35:.12);
 limb(x,[0,22],[0,-40],1.4,1.4,lg(x,-2,0,2,0,['#a87a1a',GO,'#7a5410']),.7);
 pth(x,[[-7,-40],[7,-40],[7,-37],[-7,-37]]);fst(x,GO,.6);
 [[-6,-1],[0,0],[6,1]].forEach(([dx,dd])=>{pth(x,[[dx-1.2,-37],[dx+1.2,-37],[dx+1.2,-49+Math.abs(dx)*.5],[dx+3,-48+Math.abs(dx)*.5],[dx,-55+Math.abs(dx)*.6],[dx-3,-48+Math.abs(dx)*.5],[dx-1.2,-49+Math.abs(dx)*.5]]);fst(x,lg(x,dx-3,0,dx+3,0,['#b8860b','#ffe28a','#b8860b']),.6)});
 ell(x,0,-38.5,2,2);fst(x,tc,.4);x.restore();
 limb(x,shF,elb,6,5,lg(x,shF[0]-6,0,shF[0]+6,0,[SK,SKL,SKD]));limb(x,elb,hand,5,4.4,lg(x,elb[0]-5,0,elb[0]+5,0,[SK,SKL,SKD]));
 ell(x,(elb[0]+hand[0])/2,(elb[1]+hand[1])/2,4.8,2.6,Math.atan2(hand[1]-elb[1],hand[0]-elb[0]));fst(x,GO,.6);
 ell(x,hand[0],hand[1],4.2,3.8);fst(x,SK,.9)}

// tubo escamado ao longo de uma lista de pontos (raio vai de r0 a r1)
function scaleTube(x,pts,r0,r1,C,pattern){const n=pts.length;for(let i=0;i<n;i++){const t=i/(n-1),r=r0+(r1-r0)*t,p=pts[i];
  ell(x,p[0],p[1],r,r*.92);fst(x,rg(x,p[0],p[1]-r*.35,r*1.25,[C[0],C[1],C[2]]),i===0||i===n-1||i%5===0?.7:0)}
 for(let i=1;i<n-1;i++){const t=i/(n-1),r=r0+(r1-r0)*t,p=pts[i],q=pts[i+1],a=Math.atan2(q[1]-p[1],q[0]-p[0]);
  x.save();x.translate(p[0],p[1]);x.rotate(a);
  if(pattern&&i%3===0){pth(x,[[-r*.5,-r*.55],[0,-r*.95],[r*.5,-r*.55],[0,-r*.2]]);fst(x,C[3],0)}
  x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=.45;x.beginPath();x.arc(-r*.2,0,r*.75,-.9,.9);x.stroke();
  x.fillStyle=C[4];x.globalAlpha=.75;x.beginPath();x.ellipse(0,r*.5,r*.42,r*.3,0,0,7);x.fill();x.globalAlpha=1;x.restore()}}
function snakeHead(x,p,ang,s,open,C,eye){x.save();x.translate(p[0],p[1]);x.rotate(ang);x.scale(s,s);
 // mandíbula de baixo
 x.save();x.rotate(open*.9);pth(x,[[-3,1],[9,1.5],[11,3],[-2,4.5]]);fst(x,shade(C[2],1.1),.8);if(open>.05){x.fillStyle='#fff';x.beginPath();x.moveTo(7,1.8);x.lineTo(7.8,-.6);x.lineTo(8.6,1.8);x.fill()}x.restore();
 if(open>.05){pth(x,[[-1,1],[10,1],[10,1+open*9],[-1,3]]);fst(x,'#8a1f2a',0);x.strokeStyle='#d03040';x.lineWidth=.7;x.beginPath();x.moveTo(4,2+open*3);x.lineTo(13,2.5+open*4);x.lineTo(14.5,1.5+open*4);x.moveTo(13,2.5+open*4);x.lineTo(14.5,3.8+open*4);x.stroke()}
 // cabeça em cunha
 pth(x,[[-5,-3],[1,-5.5,6,-5],[11,-2.5],[12.5,0],[11,1.5],[2,2],[-4,2.5]]);fst(x,lg(x,0,-6,0,2,[C[0],C[1],C[2]]),1);
 x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.4;for(let i=0;i<3;i++){x.beginPath();x.arc(1+i*3,-3,1.6,Math.PI,0);x.stroke()}
 if(open>.05){x.fillStyle='#fff';x.beginPath();x.moveTo(9,1.4);x.lineTo(9.8,4.2);x.lineTo(10.6,1.2);x.fill()}
 ell(x,4,-2.6,1.7,1.3,-.2);x.fillStyle=eye||'#ffd23a';x.fill();ell(x,4.3,-2.6,.35,1.1);x.fillStyle='#000';x.fill();
 x.strokeStyle='#111';x.lineWidth=.8;x.beginPath();x.moveTo(1.6,-4.4);x.lineTo(6.6,-3.6);x.stroke();ell(x,11.2,-1.4,.5,.35);x.fillStyle='#111';x.fill();x.restore()}

// ---------- Serpente ----------
function drawSerpente(x,F,tc){const C=['#7fcf6a','#2f8a4a','#123f24','#0c2c18','#e8e4a0'],y0=-F.bob*.4;const ph=F.walk?F.ph:0;
 const pts=[];const N2=40;for(let i=0;i<=N2;i++){const t=i/N2,th=Math.PI*.15+t*Math.PI*2.25,rx=22-t*9,ry=8.5-t*3;pts.push([-4+Math.cos(th)*rx+Math.sin(ph+t*6)*1.2,-10+Math.sin(th)*ry])}
 // pescoço que sobe da frente da espiral até a cabeça
 const last=pts[N2];const hx=F.atk===1?2:F.atk===2?30:14,hy=F.atk===1?-62:F.atk===2?-36:-56;const neck=[];
 for(let i=1;i<=16;i++){const t=i/16,bz=(a,b,c,d)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d;neck.push([bz(last[0],last[0]+14,hx-16,hx-3),bz(last[1],last[1]-6,hy+18+Math.sin(ph)*2,hy+2)])}
 scaleTube(x,pts,2,8,C,true);
 scaleTube(x,neck,8,5.4,C,true);
 // faixa da barriga no pescoço erguido
 for(let i=2;i<neck.length-1;i++){const p=neck[i],q=neck[i+1],a=Math.atan2(q[1]-p[1],q[0]-p[0]);x.save();x.translate(p[0],p[1]);x.rotate(a);pth(x,[[-2.2,1.5],[2.2,1.5],[2.2,4.6],[-2.2,4.6]]);fst(x,C[4],0);x.strokeStyle='rgba(120,110,40,.5)';x.lineWidth=.4;x.beginPath();x.moveTo(-2,3);x.lineTo(2,3);x.stroke();x.restore()}
 // marcação do time (anel no pescoço)
 const pm=neck[6];ell(x,pm[0],pm[1],3.4,2.2,-.9);x.strokeStyle=tc;x.lineWidth=1.6;x.stroke();
 const hp=neck[neck.length-1],hq=neck[neck.length-3];snakeHead(x,[hp[0]+1,hp[1]],Math.atan2(hp[1]-hq[1],hp[0]-hq[0])*.25+(F.atk===2?.35:-.15),1.3,F.atk===2?.55:F.atk===1?.25:.18,C)}

// ---------- Cila ----------
function drawCila(x,F,tc){const SK='#7fbf9a',SKL='#b6e6c8',SKD='#3f7a5a',P=['#c49ae8','#7a4ab8','#2e1a52','#1e0f38','#e8d8f8'],T=['#7fe0d0','#1f9a9a','#0f4a52','#0a3036','#d8fbf2'],GO='#e0b33a',y0=-F.bob*.6;
 const ph=F.walk?F.ph:0,at=F.atk;
 const neckTo=(bx,by,hx,hy,ctrl,n)=>{const pts=[];for(let i=0;i<=n;i++){const t=i/n,q=(a,b,c)=>(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;pts.push([q(bx,ctrl[0],hx),q(by,ctrl[1],hy)])}return pts};
 const serp=(bx,by,hx,hy,ctrl,C,ang,open)=>{const p=neckTo(bx,by,hx,hy,ctrl,12);scaleTube(x,p,5.5,3.4,C,true);snakeHead(x,p[12],ang,1.05,open,C,'#ff5a3a')};
 const lunge=at===2?6:at===1?-4:0,op=at===2?.5:at===1?.2:.12;
 // serpentes de trás
 serp(-6,-30+y0,-34-lunge,-70+Math.sin(ph)*2,[-30,-40],P,Math.PI+.35,op);
 serp(2,-30+y0,30+lunge,-74+Math.sin(ph+1)*2,[26,-46],T,-.3,op);
 serp(-2,-32+y0,-8,-92-lunge*.5,[-18,-62],P,-1.2,op*.8);
 // tentáculos no chão com ventosas
 const tent=(dir,len,C,ofs)=>{const pts=[];for(let i=0;i<=14;i++){const t=i/14;pts.push([dir*(6+t*len),-12+t*10-Math.sin(t*3+ph+ofs)*4*t+(t>.8?-(t-.8)*24:0)])}scaleTube(x,pts,6,1.8,C,false);
  x.fillStyle='rgba(250,230,250,.7)';for(let i=2;i<13;i+=2){const p=pts[i],r=6-4.2*i/14;x.beginPath();x.ellipse(p[0],p[1]+r*.55,r*.32,r*.22,0,0,7);x.fill()}};
 tent(-1,30,P,0);tent(1,32,T,1.5);
 // massa da cintura (escamas)
 furEll(x,0,-26+y0,15,9,12,.12,0);fst(x,rg(x,0,-30+y0,16,[T[0],T[1],T[2]]),1.2);
 x.strokeStyle='rgba(0,40,40,.4)';x.lineWidth=.5;for(let r=0;r<2;r++)for(let i=0;i<6;i++){x.beginPath();x.arc(-10+i*4+r*2,-30+r*4+y0,2,0,Math.PI);x.stroke()}
 // tronco
 pth(x,[[-8,-30+y0],[-10,-46+y0],[-9,-56+y0],[9,-56+y0],[10,-46+y0],[8,-30+y0]]);fst(x,rg(x,-2,-48+y0,16,[SKL,SK,SKD]),1.1);
 // escamas nos quadris e no ventre
 for(let r=0;r<3;r++)for(let i=0;i<4;i++){x.strokeStyle='rgba(20,70,50,.45)';x.lineWidth=.45;x.beginPath();x.arc(-5+i*3.4+(r%2)*1.7,-38+r*2.6+y0,1.5,0,Math.PI);x.stroke()}
 pth(x,[[-7,-50+y0],[-2,-47+y0],[-3,-44+y0],[-7,-46+y0]]);fst(x,SKD,0);pth(x,[[7,-50+y0],[2,-47+y0],[3,-44+y0],[7,-46+y0]]);fst(x,SKD,0);
 // colar de ouro com gema do time
 x.strokeStyle=GO;x.lineWidth=1.6;x.beginPath();x.arc(0,-57+y0,6,.3,Math.PI-.3);x.stroke();ell(x,0,-51.5+y0,1.6,1.6);fst(x,tc,.4);
 // braços com garras
 const arm=(sh,el,hd)=>{limb(x,sh,el,3,2.5,lg(x,sh[0]-3,0,sh[0]+3,0,[SKD,SK,SKL]),.9);limb(x,el,hd,2.5,2,SK,.9);x.strokeStyle='#1a2a20';x.lineWidth=.8;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(hd[0],hd[1]);x.lineTo(hd[0]+3+i,hd[1]-3+i*2);x.stroke()}};
 arm([-9,-54+y0],[-16,-46+y0],[-20,-56+y0-(at===1?6:0)]);arm([9,-54+y0],[17,-48+y0],[22+(at===2?6:0),-58+y0]);
 // cabeça
 x.save();x.translate(0,-64+y0);
 // cabelo de serpentes
 for(let i=0;i<7;i++){const a=-Math.PI+.25+i*(Math.PI-.5)/6,len=9+(i%2)*3,cx2=Math.cos(a)*6,cy2=Math.sin(a)*6-2,tx=Math.cos(a)*(6+len),ty=Math.sin(a)*(6+len)-4+Math.sin(ph+i)*1.5;
  x.strokeStyle=i%2?P[1]:T[1];x.lineWidth=2.4;x.lineCap='round';x.beginPath();x.moveTo(cx2,cy2);x.quadraticCurveTo(cx2+Math.cos(a+.8)*5,cy2+Math.sin(a+.8)*5,tx,ty);x.stroke();
  ell(x,tx,ty,2.2,1.6,a);fst(x,i%2?P[0]:T[0],.5);x.fillStyle='#ff5a3a';x.fillRect(tx-.4,ty-.6,.9,.9)}
 ell(x,0,0,6.5,7.5);fst(x,rg(x,0,0,8,[SKL,SK,SKD]),1);
 ell(x,-2.4,-.5,1.5,1);x.fillStyle='#ffe066';x.fill();ell(x,2.6,-.5,1.5,1);x.fill();x.fillStyle='#000';x.fillRect(-2.6,-1.3,.5,1.6);x.fillRect(2.4,-1.3,.5,1.6);
 x.strokeStyle='#123a2a';x.lineWidth=.9;x.beginPath();x.moveTo(-4.2,-2.6);x.lineTo(-1,-1.6);x.moveTo(4.2,-2.6);x.lineTo(1,-1.6);x.stroke();
 pth(x,[[-2.5,3.4],[0,4.6+(at?1.4:0)],[2.5,3.4],[0,3.8]]);fst(x,'#4a1a2a',.4);if(at){x.fillStyle='#fff';x.fillRect(-1.5,3.6,.7,1);x.fillRect(.8,3.6,.7,1)}
 x.restore();
 // serpentes da frente
 serp(-4,-24+y0,-28-lunge,-44+Math.sin(ph+2)*2,[-22,-20],T,Math.PI+.15,op);
 serp(4,-24+y0,30+lunge,-42+Math.sin(ph+3)*2,[24,-18],P,.05,op)}

// ---------- Sombra ----------
function drawSombra(x,F,tc){const D='#1a1726',DM='#2e2a44',DL='#4a4570',GL='#9b7bff',y0=-F.bob,ph=F.walk?F.ph:0,at=F.atk;
 // névoa escura difusa (aura)
 x.save();if('filter' in x)x.filter='blur(3px)';x.fillStyle='rgba(40,30,70,.45)';for(let i=0;i<6;i++){x.beginPath();x.ellipse(-10+i*4+Math.sin(ph+i)*2,-14-i*7+y0,10-i*.6,7,0,0,7);x.fill()}x.restore();
 // véu esfarrapado (sem pernas, flutua)
 const lean=at===2?.25:at===1?-.1:.12;x.save();x.translate(0,y0);x.rotate(lean*.4);
 pth(x,[[-12,-48],[12,-50],[16,-30],[14,-14],[10,-4+Math.sin(ph)*2],[6,-12],[2,-2+Math.sin(ph+1)*2],[-2,-12],[-7,-3+Math.sin(ph+2)*2],[-10,-14],[-16,-6+Math.sin(ph+3)*2],[-15,-26]]);
 fst(x,lg(x,0,-50,0,-2,[DM,D,'rgba(26,23,38,.25)']),1);
 x.strokeStyle='rgba(120,100,200,.25)';x.lineWidth=.8;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-8+i*5,-44);x.quadraticCurveTo(-9+i*5,-28,-10+i*5,-10);x.stroke()}
 // braço de trás
 limb(x,[-10,-44],[-18,-34],3.4,2.6,DM,.9);
 // capuz
 x.save();x.translate(2,-56);pth(x,[[-10,6],[-9,-6],[-2,-12],[8,-10],[12,-2],[10,8]]);fst(x,lg(x,-10,-12,12,8,[DL,DM,D]),1.1);
 ell(x,2,0,6.5,6);x.fillStyle='#07060c';x.fill();
 const gl=(px,py)=>{const g=x.createRadialGradient(px,py,0,px,py,5);g.addColorStop(0,'#e8dcff');g.addColorStop(.3,GL);g.addColorStop(1,'rgba(155,123,255,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,5,0,7);x.fill()};gl(0,-.5);gl(5,-.5);
 pth(x,[[-2,-1.5],[1.4,-1],[0,.3]]);fst(x,'#fff',0);pth(x,[[3.6,-1],[7,-1.5],[5.4,.3]]);fst(x,'#fff',0);x.restore();
 // faixa do time
 pth(x,[[-11,-32],[13,-34],[13,-31],[-11,-29]]);fst(x,tc,.5);
 // braço da frente com lâmina curva e brilho
 const sh=[10,-44],hand=at===1?[4,-62]:at===2?[24,-34]:[18,-36];limb(x,sh,[(sh[0]+hand[0])/2+3,(sh[1]+hand[1])/2],3.6,3,DM,.9);limb(x,[(sh[0]+hand[0])/2+3,(sh[1]+hand[1])/2],hand,3,2.4,DM,.9);
 x.save();x.translate(hand[0],hand[1]);x.rotate(at===1?-2.4:at===2?.5:-.6);
 if('filter' in x){x.save();x.filter='blur(2px)';pth(x,[[0,-1.5],[8,-6,22,-6],[26,-3],[14,1,0,2]]);fst(x,'rgba(155,123,255,.6)',0);x.restore()}
 pth(x,[[0,-1.5],[8,-6,22,-6],[26,-3],[14,1,0,2]]);fst(x,lg(x,0,-6,0,2,['#eef0ff','#9aa3c8','#4a4f6a']),.8);
 pth(x,[[-4,-2],[1,-2],[1,2.4],[-4,2.4]]);fst(x,'#3a2a1a',.6);pth(x,[[1,-3.5],[2.4,-3.5],[2.4,4],[1,4]]);fst(x,'#8a7ab8',.5);x.restore();
 x.restore()}

// ---------- Medusa ----------
function drawMedusa(x,F,tc){const SK='#8fc49a',SKL='#c4ecc8',SKD='#4a7a56',C=['#9ad06a','#3f7a32','#173a14','#0f2a0c','#e4e2a0'],GO='#e0b33a',y0=-F.bob*.5,ph=F.walk?F.ph:0,at=F.atk;
 // cauda de serpente enrolada (corpo inferior)
 const pts=[];const N2=26;for(let i=0;i<=N2;i++){const t=i/N2,th=Math.PI*1.9-t*Math.PI*1.9,rx=10+t*12,ry=4+t*4;pts.push([-2+Math.cos(th)*rx-t*6+Math.sin(ph+t*5)*1.5*t,-12+Math.sin(th)*ry+t*2])}
 pts.reverse();scaleTube(x,pts,2.2,9,C,true);
 const up=[];for(let i=0;i<=8;i++){const t=i/8;up.push([pts[pts.length-1][0]+t*2,pts[pts.length-1][1]-t*20+y0*t])}scaleTube(x,up,9,7.5,C,true);
 // tronco
 const ty=-34+y0;pth(x,[[-7,ty],[-9,ty-14],[-8,ty-22],[8,ty-22],[9,ty-14],[7,ty]]);fst(x,rg(x,-2,ty-14,15,[SKL,SK,SKD]),1.1);
 for(let r=0;r<3;r++)for(let i=0;i<4;i++){x.strokeStyle='rgba(30,70,40,.45)';x.lineWidth=.45;x.beginPath();x.arc(-5+i*3.4+(r%2)*1.7,ty-4+r*2.4,1.4,0,Math.PI);x.stroke()}
 // peitoral de bronze e cinto com a cor do time
 pth(x,[[-7,ty-20],[7,ty-20],[6,ty-13],[0,ty-11],[-6,ty-13]]);fst(x,lg(x,-7,0,7,0,['#7a5420',GO,'#7a5420']),.8);ell(x,0,ty-14.5,1.6,1.6);fst(x,tc,.4);
 pth(x,[[-8,ty-1],[8,ty-1],[8,ty+2],[-8,ty+2]]);fst(x,tc,.5);
 // arco: braço de trás segura o arco, o da frente puxa a corda
 const bowX=14,bowY=ty-16,pull=at===1?9:at===2?1:4;
 limb(x,[-7,ty-19],[2,ty-17],2.6,2.2,SKD,.8);limb(x,[2,ty-17],[bowX,bowY],2.2,1.8,SK,.8);
 x.save();x.translate(bowX,bowY);x.strokeStyle='#5a3a1c';x.lineWidth=2.2;x.beginPath();x.moveTo(-2,-16);x.quadraticCurveTo(7,0,-2,16);x.stroke();x.strokeStyle=GO;x.lineWidth=.9;x.stroke();
 x.strokeStyle='#e8e0c8';x.lineWidth=.5;x.beginPath();x.moveTo(-2,-16);x.lineTo(-2-pull,0);x.lineTo(-2,16);x.stroke();
 if(at!==2){x.strokeStyle='#6a4a2a';x.lineWidth=.9;x.beginPath();x.moveTo(-2-pull,0);x.lineTo(12,0);x.stroke();pth(x,[[12,-1.6],[16,0],[12,1.6]]);fst(x,'#c0c6cc',.4);pth(x,[[-2-pull,0],[-5-pull,-1.8],[-4-pull,0],[-5-pull,1.8]]);fst(x,'#3f7a32',0)}x.restore();
 limb(x,[7,ty-19],[6,ty-11],2.6,2.2,SK,.8);limb(x,[6,ty-11],[bowX-2-pull,bowY],2.2,1.8,SKL,.8);
 // cabeça com cabelo de serpentes em movimento
 x.save();x.translate(0,ty-29);
 for(let i=0;i<9;i++){const a=-Math.PI+.15+i*(Math.PI-.3)/8,len=10+(i%3)*3,w=Math.sin(ph*1.5+i*1.3)*3,cx2=Math.cos(a)*5.5,cy2=Math.sin(a)*6-1,tx=Math.cos(a)*(5.5+len)+w*.4,ty2=Math.sin(a)*(6+len)-3+w*.5;
  x.strokeStyle=i%2?'#2f6a2a':'#4f8a3a';x.lineWidth=2.4;x.lineCap='round';x.beginPath();x.moveTo(cx2,cy2);x.bezierCurveTo(cx2+Math.cos(a+1)*5,cy2+Math.sin(a+1)*5,tx+Math.cos(a-1)*4,ty2+Math.sin(a-1)*4,tx,ty2);x.stroke();
  x.save();x.translate(tx,ty2);x.rotate(a+(i%2?.5:-.5));ell(x,1,0,2.4,1.6);fst(x,'#5f9a42',.5);x.fillStyle='#ffd23a';x.fillRect(1.2,-.9,.8,.8);x.strokeStyle='#d03040';x.lineWidth=.5;x.beginPath();x.moveTo(3.2,0);x.lineTo(4.8,.2);x.stroke();x.restore()}
 ell(x,0,0,6.2,7.2);fst(x,rg(x,0,0,8,[SKL,SK,SKD]),1);
 // olhos que petrificam (brilho verde) e expressão imponente
 const g=x.createRadialGradient(0,-.8,0,0,-.8,7);g.addColorStop(0,'rgba(170,255,140,.55)');g.addColorStop(1,'rgba(170,255,140,0)');x.fillStyle=g;x.beginPath();x.arc(0,-.8,7,0,7);x.fill();
 ell(x,-2.3,-.8,1.5,.9);x.fillStyle='#dfff9a';x.fill();ell(x,2.5,-.8,1.5,.9);x.fill();x.fillStyle='#103a10';x.fillRect(-2.5,-1.6,.5,1.6);x.fillRect(2.3,-1.6,.5,1.6);
 x.strokeStyle='#1a3a1a';x.lineWidth=.9;x.beginPath();x.moveTo(-4.2,-2.8);x.lineTo(-.8,-2);x.moveTo(4.2,-2.8);x.lineTo(.8,-2);x.stroke();
 pth(x,[[-2.2,3.3],[0,4.2+(at?1.2:0)],[2.2,3.3],[0,3.7]]);fst(x,'#3a1a2a',.4);if(at){x.fillStyle='#fff';x.fillRect(-1.3,3.5,.6,1.1);x.fillRect(.7,3.5,.6,1.1)}
 x.strokeStyle=GO;x.lineWidth=1.1;x.beginPath();x.arc(0,-1,6.6,-2.6,-.55);x.stroke();x.restore()}

// ---------- Minotauro ----------
function drawMinotauro(x,F,tc){const FU='#7a4a2a',FUL='#a87048',FUD='#4a2a14',SK='#9a6040',HO='#efe4c8',GO='#e0b33a',y0=-F.bob,ph=F.walk?F.ph:0,at=F.atk;
 x.save();x.translate(0,0);x.rotate(at===2?.08:F.walk?.06:.03);
 // pernas com cascos (articulação invertida)
 const leg=(hip,sw,back)=>{const k=back?.75:1,kn=[hip[0]+3+sw*5,hip[1]+12],hk=[kn[0]-4+sw*3,kn[1]+10],ft=[hk[0]+2+sw*2,-3];
  limb(x,hip,kn,8,6,lg(x,hip[0]-8,0,hip[0]+8,0,[shade(FUD,k),shade(FU,k),shade(FUL,k)]));limb(x,kn,hk,5,4,shade(FU,k*.95));limb(x,hk,ft,3.6,3.2,shade(FUD,k*1.1));
  pth(x,[[ft[0]-4,ft[1]-1],[ft[0]+5,ft[1]-1],[ft[0]+6,ft[1]+3],[ft[0]-4,ft[1]+3]]);fst(x,shade('#2a1a10',k),.8);x.strokeStyle='#000';x.lineWidth=.6;x.beginPath();x.moveTo(ft[0]+1,ft[1]);x.lineTo(ft[0]+1,ft[1]+3);x.stroke()};
 leg([-8,-40+y0],F.leg2,true);leg([8,-40+y0],F.leg,false);
 // tanga e cinto (cor do time)
 pth(x,[[-14,-46+y0],[14,-46+y0],[16,-34+y0],[8,-30+y0],[2,-36+y0],[-6,-30+y0],[-15,-34+y0]]);fst(x,lg(x,0,-46,0,-30,['#6a4424','#3a2410']),1);
 pth(x,[[-15,-49+y0],[15,-49+y0],[15,-44+y0],[-15,-44+y0]]);fst(x,tc,.8);ell(x,0,-46.5+y0,3,3);fst(x,GO,.7);
 // braço de trás
 const shB=[-16,-72+y0];
 // tronco musculoso e peludo
 pth(x,[[-14,-46+y0],[-21,-66+y0],[-18,-78+y0],[18,-80+y0],[23,-68+y0],[15,-46+y0]]);fst(x,rg(x,-2,-66+y0,28,[FUL,FU,FUD]),1.3);
 x.strokeStyle='rgba(40,20,8,.5)';x.lineWidth=1;x.beginPath();x.moveTo(-12,-66+y0);x.quadraticCurveTo(-2,-60+y0,1,-68+y0);x.moveTo(17,-67+y0);x.quadraticCurveTo(6,-60+y0,1,-68+y0);x.moveTo(1,-60+y0);x.lineTo(1,-48+y0);for(let i=0;i<2;i++){x.moveTo(-6,-56+i*5+y0);x.lineTo(8,-56+i*5+y0)}x.stroke();
 x.strokeStyle='rgba(60,30,12,.45)';x.lineWidth=.7;for(let i=0;i<14;i++){const px=-14+h2(i,1,3)*30,py=-76+h2(i,2,3)*28+y0;x.beginPath();x.moveTo(px,py);x.lineTo(px+1,py+2.5);x.stroke()}
 // faixa de couro e ombreira de bronze
 pth(x,[[-16,-78+y0],[-10,-78+y0],[14,-48+y0],[8,-46+y0]]);fst(x,'#4a2a14',.8);
 pth(x,[[10,-82+y0],[24,-80+y0],[28,-70+y0],[18,-66+y0]]);fst(x,lg(x,10,-82,28,-66,['#e0b05a','#9a6a20']),1);
 // cabeça de touro
 x.save();x.translate(3,-88+y0);x.rotate(at===1?-.1:at===2?.18:.1);
 // chifres
 const horn=(s)=>{x.save();x.scale(1.35,1.35);pth(x,[[s*5,-6],[s*12,-10,s*18,-8],[s*21,-14],[s*19,-6,s*12,-3],[s*6,-2]]);fst(x,lg(x,0,-14,s*21,-2,[HO,'#cdbf9c','#8a7a5a']),1);x.strokeStyle='rgba(90,70,40,.5)';x.lineWidth=.5;for(let i=1;i<4;i++){x.beginPath();x.moveTo(s*(6+i*3),-3-i*.7);x.lineTo(s*(6+i*3),-6-i*1.2);x.stroke()}x.restore()};
 horn(-1);
 ell(x,0,0,10,10);fst(x,rg(x,0,-1,11,[FUL,FU,FUD]),1.2);
 pth(x,[[-7,-6],[-5,-12],[0,-9],[5,-12],[7,-6]]);fst(x,FUD,.6);
 ell(x,-10,-3,4,2.2,-.4);fst(x,FU,.8);ell(x,10,-3,4,2.2,.4);fst(x,FU,.8);
 // focinho largo com argola
 pth(x,[[-7,2],[7,2],[9,8],[5,12],[-5,12],[-9,8]]);fst(x,lg(x,0,2,0,12,['#c48a6a','#8a5a40']),1);ell(x,-3.4,8,1.5,1.1);x.fillStyle='#2a1208';x.fill();ell(x,3.4,8,1.5,1.1);x.fill();
 x.strokeStyle=GO;x.lineWidth=1.3;x.beginPath();x.arc(0,10.5,2.6,0,Math.PI);x.stroke();
 // olhos furiosos
 ell(x,-4,-1.5,1.7,1.1);x.fillStyle='#ff3a1a';x.fill();ell(x,4,-1.5,1.7,1.1);x.fill();x.fillStyle='#1a0804';x.fillRect(-4.3,-2.2,.8,1.4);x.fillRect(3.7,-2.2,.8,1.4);
 x.strokeStyle='#1a0a04';x.lineWidth=1.2;x.beginPath();x.moveTo(-6.6,-4);x.lineTo(-1.4,-2.6);x.moveTo(6.6,-4);x.lineTo(1.4,-2.6);x.stroke();
 horn(1);x.restore();
 // machado de duas lâminas no braço da frente
 const grip=at===1?[-4,-104+y0]:at===2?[30,-46+y0]:[24,-58+y0];const ang=at===1?-2.2:at===2?.6:-1.15;
 limb(x,shB,[-22,-58+y0],7,6,lg(x,-29,0,-15,0,[FUD,FU,FUD]));limb(x,[-22,-58+y0],[-18,-46+y0],6,5,FU);ell(x,-18,-45+y0,5,4.6);fst(x,FU,.9);
 const shF=[19,-72+y0],elb=at===1?[18,-94+y0]:[27,-62+y0];
 x.save();x.translate(grip[0],grip[1]);x.rotate(ang);limb(x,[-14,0],[34,0],2,2,lg(x,0,-2,0,2,['#7a4e2a','#a87a4a','#5a3a1c']),.8);
 x.translate(30,0);const blade=(s)=>{pth(x,[[0,s*2],[-6,s*6,-8,s*14],[0,s*18],[8,s*14,6,s*6],[0,s*2]]);fst(x,lg(x,-8,0,8,0,['#8a929c','#e8eef4','#7a828c']),1);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=.6;x.beginPath();x.moveTo(-6,s*13);x.quadraticCurveTo(0,s*17,6,s*13);x.stroke()};blade(1);blade(-1);
 ell(x,0,0,3,3);fst(x,GO,.6);x.restore();
 limb(x,shF,elb,7.5,6.5,lg(x,shF[0]-8,0,shF[0]+8,0,[FU,FUL,FUD]));limb(x,elb,grip,6.5,5.5,lg(x,elb[0]-6,0,elb[0]+6,0,[FU,FUL,FUD]));
 const bm=[(elb[0]+grip[0])/2,(elb[1]+grip[1])/2];ell(x,bm[0],bm[1],6.2,4,Math.atan2(grip[1]-elb[1],grip[0]-elb[0]));fst(x,lg(x,bm[0]-6,0,bm[0]+6,0,['#9a6a20',GO,'#9a6a20']),.8);
 ell(x,grip[0],grip[1],5.5,5);fst(x,SK,1);x.restore()}

// corpo leonino compartilhado (Leão de Nemeia e Mantícora)
function lionLegs(x,F,C,y0,back){const leg=(hip,sw,k,front)=>{const kn=[hip[0]+(front?2:-3)+sw*4,hip[1]+11],pw=[hip[0]+sw*7+(front?2:0),-3];
  limb(x,hip,kn,8.4,5.6,OL,0);limb(x,kn,pw,5.6,4.4,OL,0);limb(x,hip,kn,7.5,4.8,lg(x,hip[0]-8,0,hip[0]+8,0,[shade(C[2],k),shade(C[1],k),shade(C[0],k)]),0);limb(x,kn,pw,4.8,3.6,shade(C[1],k*.95),0);
  ell(x,pw[0]+2,pw[1]+1,5.4,3);fst(x,shade(C[1],k),1);x.fillStyle='#f4ead6';for(let i=0;i<3;i++){x.beginPath();x.moveTo(pw[0]+3+i*2,pw[1]+2.4);x.lineTo(pw[0]+4.6+i*2,pw[1]+4.8);x.lineTo(pw[0]+5+i*2,pw[1]+2.2);x.fill()}};
 if(back){leg([-20,-26+y0],F.leg2,.72,false);leg([12,-27+y0],F.leg,.72,true)}else{leg([-14,-26+y0],F.leg,1,false);leg([18,-27+y0],F.leg2,1,true)}}
function lionTorso(x,y0,C){pth(x,[[-30,-32+y0],[-30,-44+y0,-20,-48+y0],[-6,-46+y0],[8,-48+y0,18,-48+y0],[24,-40+y0],[22,-28+y0],[8,-23+y0,-8,-24+y0],[-20,-24+y0],[-28,-26+y0]]);fst(x,rg(x,-6,-40+y0,30,[C[0],C[1],C[2]]),1.3);
 x.strokeStyle='rgba(90,50,10,.45)';x.lineWidth=.9;x.beginPath();x.moveTo(-24,-30+y0);x.quadraticCurveTo(-16,-40+y0,-6,-32+y0);x.moveTo(2,-28+y0);x.quadraticCurveTo(10,-36+y0,16,-30+y0);x.moveTo(-20,-44+y0);x.quadraticCurveTo(-6,-41+y0,8,-45+y0);x.stroke()}
function lionTail(x,F,y0,C,tuft){x.save();x.translate(-30,-38+y0);x.rotate(F.walk?Math.sin(F.ph)*.18:0);x.strokeStyle=OL;x.lineWidth=4.4;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-10,4,-16,-4,-14,-16);x.stroke();x.strokeStyle=C[1];x.lineWidth=2.8;x.stroke();
 if(tuft){furEll(x,-14,-19,3.6,5,7,.3,.3);fst(x,lg(x,-14,-24,-14,-14,[tuft[0],tuft[1]]),.8)}x.restore()}

// ---------- Leão de Nemeia ----------
function drawLeao(x,F,tc){const C=['#f2c46a','#d29a3a','#8a5a1c'],MA=['#c06a1a','#8a3e0c','#4a1e06'],y0=-F.bob,at=F.atk;
 lionTail(x,F,y0,C,['#8a3e0c','#4a1e06']);lionLegs(x,F,C,y0,true);lionTorso(x,y0,C);lionLegs(x,F,C,y0,false);
 // juba densa em camadas
 x.save();x.translate(18+(at===2?4:0),-46+y0);x.rotate(at===1?-.15:at===2?.12:0);
 furEll(x,-2,2,17,18,18,.2,.2);fst(x,rg(x,-4,-2,20,[MA[0],MA[1],MA[2]]),1.2);
 furEll(x,0,0,13,14,14,.18,.1);fst(x,rg(x,-2,-3,15,['#e08a2a',MA[0],MA[1]]),.8);
 x.strokeStyle='rgba(40,14,2,.45)';x.lineWidth=.8;for(let i=0;i<10;i++){const a=i/10*Math.PI*2;x.beginPath();x.moveTo(Math.cos(a)*7,Math.sin(a)*7);x.quadraticCurveTo(Math.cos(a+.3)*12,Math.sin(a+.3)*12,Math.cos(a+.15)*15,Math.sin(a+.15)*15);x.stroke()}
 // cabeça
 ell(x,4,0,8.6,8);fst(x,rg(x,3,-2,10,[C[0],C[1],C[2]]),1.1);
 ell(x,-1,-7,2.6,2.2);fst(x,C[1],.8);ell(x,7,-7.4,2.4,2);fst(x,C[1],.8);
 pth(x,[[6,1],[15,0],[16,4],[13,7],[6,6]]);fst(x,lg(x,6,0,6,7,['#f6dca0',C[0]]),1);
 pth(x,[[13.4,.4],[16,1.4],[14.6,3]]);fst(x,'#3a1a10',.6);
 const op=at===2?.6:at===1?.3:0;
 if(op){x.save();x.translate(8,6);pth(x,[[0,0],[8,0],[7,3+op*6],[0,2+op*5]]);fst(x,'#7a1414',.8);x.fillStyle='#fff';x.beginPath();x.moveTo(6,0);x.lineTo(6.6,2.6);x.lineTo(7.2,0);x.moveTo(1,0);x.lineTo(1.6,2.4);x.lineTo(2.2,0);x.fill();pth(x,[[0,2+op*5],[7,3+op*6],[6,5+op*6],[0,4+op*5]]);fst(x,C[0],.7);x.restore()}
 else{x.strokeStyle='#4a2210';x.lineWidth=.8;x.beginPath();x.moveTo(12,5);x.quadraticCurveTo(10,7,8,6);x.stroke()}
 ell(x,7,-2.4,1.8,1.3);x.fillStyle='#ffcf3a';x.fill();ell(x,7.4,-2.4,.6,1.1);x.fillStyle='#120802';x.fill();
 x.strokeStyle='#2a1406';x.lineWidth=1.2;x.beginPath();x.moveTo(3.6,-4.6);x.lineTo(10,-3.4);x.stroke();
 x.restore();
 // coleira de ouro com a cor do time
 pth(x,[[8,-36+y0],[20,-34+y0],[20,-31+y0],[8,-33+y0]]);fst(x,'#e0b33a',.6);ell(x,14,-33.5+y0,1.6,1.6);fst(x,tc,.4)}

// ---------- Centauro ----------
function drawCentauro(x,F,tc){const H='#9a6a3c',HL='#c8925a',HD='#5a3a1c',SK='#d6a47c',SKL='#f0c8a0',SKD='#9a6a4c',BR='#c08a3a',y0=-F.bob,at=F.atk;
 // cauda
 x.save();x.translate(-26,-42+y0);x.rotate(F.walk?Math.sin(F.ph)*.12:0);for(let i=0;i<4;i++){x.strokeStyle=i%2?'#3a2414':'#5a3a20';x.lineWidth=3.4-i*.5;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-8,2+i,-11,10+i*2,-7-i*2,22+i)};x.stroke();x.restore();
 horseLeg(x,[-18,-30+y0],F.leg2,.75,true,H,HD,'#2a1a10');horseLeg(x,[10,-30+y0],F.leg,.75,false,H,HD,'#2a1a10');
 pth(x,[[-28,-38+y0],[-29,-46+y0,-22,-50+y0],[-14,-48+y0],[-6,-46+y0,4,-46+y0],[10,-48+y0],[16,-46+y0,20,-38+y0],[18,-30+y0],[12,-25+y0,0,-25+y0],[-12,-26+y0],[-20,-26+y0,-26,-30+y0]]);fst(x,rg(x,-6,-42+y0,28,[HL,H,HD]),1.3);
 // manta com a cor do time
 pth(x,[[-12,-47+y0],[4,-47+y0],[6,-34+y0],[-10,-34+y0]]);fst(x,tc,.8);x.strokeStyle='#e0b33a';x.lineWidth=.8;x.strokeRect(-11,-46+y0,15,11);
 horseLeg(x,[-14,-30+y0],F.leg,1,true,H,HD,'#2a1a10');horseLeg(x,[14,-31+y0],F.leg2,1,false,H,HD,'#2a1a10');
 // tronco humano
 const ty=-48+y0;pth(x,[[8,ty+4],[6,ty-14],[8,ty-24],[22,ty-24],[24,ty-14],[20,ty+4]]);fst(x,rg(x,14,ty-12,16,[SKL,SK,SKD]),1.1);
 // couraça de bronze
 pth(x,[[7,ty-6],[7,ty-22],[23,ty-22],[23,ty-6],[15,ty-3]]);fst(x,lg(x,7,0,23,0,['#8a5a20',BR,'#f2c46a',BR]),1);x.strokeStyle='rgba(80,50,10,.6)';x.lineWidth=.6;x.beginPath();x.moveTo(15,ty-21);x.lineTo(15,ty-5);x.moveTo(9,ty-14);x.quadraticCurveTo(15,ty-11,21,ty-14);x.stroke();
 // braço de trás segura o arco
 const pull=at===1?8:at===2?1:3,bowX=34,bowY=ty-18;
 limb(x,[9,ty-21],[20,ty-19],2.8,2.4,SKD,.8);limb(x,[20,ty-19],[bowX,bowY],2.4,2,SK,.8);
 x.save();x.translate(bowX,bowY);x.strokeStyle='#3a2410';x.lineWidth=2.4;x.beginPath();x.moveTo(-3,-14);x.quadraticCurveTo(6,0,-3,14);x.stroke();x.strokeStyle='#8a5a2a';x.lineWidth=1.2;x.stroke();
 x.strokeStyle='#e8e0c8';x.lineWidth=.5;x.beginPath();x.moveTo(-3,-14);x.lineTo(-3-pull,0);x.lineTo(-3,14);x.stroke();
 if(at!==2){x.strokeStyle='#6a4a2a';x.lineWidth=.9;x.beginPath();x.moveTo(-3-pull,0);x.lineTo(11,0);x.stroke();pth(x,[[11,-1.6],[15,0],[11,1.6]]);fst(x,'#c0c6cc',.4)}x.restore();
 // aljava nas costas
 pth(x,[[4,ty-24],[8,ty-26],[11,ty-6],[7,ty-5]]);fst(x,'#6a3a1c',.8);x.fillStyle='#e8e0c8';for(let i=0;i<3;i++)x.fillRect(4.6+i*1.4,ty-29,1,4);
 // cabeça com elmo de crista
 x.save();x.translate(15,ty-31);ell(x,0,0,5.6,6.4);fst(x,rg(x,0,0,7,[SKL,SK,SKD]),1);
 pth(x,[[-6,-1],[-5,-7],[3,-8],[6,-3],[6,0],[2,-2],[-3,-1]]);fst(x,lg(x,-6,-8,6,0,['#f2c46a',BR,'#7a4a14']),1);
 pth(x,[[-6,-6],[-2,-13],[4,-12],[6,-7]]);fst(x,tc,.8);x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.5;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-4+i*2.4,-7);x.lineTo(-2+i*2.2,-12);x.stroke()}
 ell(x,2.6,0,1.1,.8);x.fillStyle='#2a1a10';x.fill();x.strokeStyle='#4a2a1a';x.lineWidth=.9;x.beginPath();x.moveTo(.4,-1.6);x.lineTo(4.4,-1.2);x.stroke();
 pth(x,[[-2,3],[3,3.4],[1,6],[-3,5]]);fst(x,'#5a3a20',.4);x.restore();
 // braço da frente puxando a corda
 limb(x,[22,ty-21],[24,ty-12],2.8,2.4,SK,.8);limb(x,[24,ty-12],[bowX-3-pull,bowY],2.4,2,SKL,.8)}

// ---------- Mantícora ----------
function drawManticora(x,F,tc){const C=['#e09a5a','#b8642a','#6a3010'],MA=['#8a2a1a','#5a1408','#2a0804'],WG=['#8a3a2a','#5a1a14','#c86a4a'],y0=-F.bob,at=F.atk;
 const flap=at?-.4:F.walk?Math.sin(F.ph)*.22:0;
 // asa de morcego (de trás)
 const bat=(ox,oy,ang,k)=>{x.save();x.translate(ox,oy);x.rotate(ang);x.scale(.82,.82);const pts=[[0,0],[-6,-22],[-16,-36],[-30,-34],[-40,-22]];
  pth(x,[[0,0],[-6,-22],[-16,-36],[-22,-24],[-30,-34],[-33,-18],[-40,-22],[-34,-6],[-24,-8],[-16,2]]);fst(x,lg(x,0,-36,0,4,[shade(WG[2],k),shade(WG[0],k),shade(WG[1],k)]),1);
  x.strokeStyle=shade('#3a0e08',k);x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(-6,-22);x.lineTo(-16,-36);x.moveTo(-6,-22);x.lineTo(-22,-24);x.moveTo(-6,-22);x.lineTo(-30,-34);x.moveTo(-6,-22);x.lineTo(-40,-22);x.stroke();
  x.fillStyle=shade('#e8d8c0',k);x.beginPath();x.moveTo(-16,-36);x.lineTo(-17,-40);x.lineTo(-14,-37);x.fill();x.restore()};
 bat(2,-46+y0,.35+flap,.7);
 lionLegs(x,F,C,y0,true);lionTorso(x,y0,C);lionLegs(x,F,C,y0,false);
 // cabeça: juba escura e rosto feroz com presas
 x.save();x.translate(18,-48+y0);x.rotate(at===1?-.12:0);
 furEll(x,-2,2,14,15,14,.22,.2);fst(x,rg(x,-4,-2,16,[MA[0],MA[1],MA[2]]),1.1);
 ell(x,3,0,8,8.4);fst(x,rg(x,2,-2,10,['#f0b080','#c8784a','#7a3a1c']),1.1);
 pth(x,[[-2,-7],[-4,-13],[1,-8]]);fst(x,'#7a3a1c',.7);pth(x,[[5,-8],[7,-14],[9,-7]]);fst(x,'#7a3a1c',.7);
 ell(x,0,-1.5,1.7,1.1);x.fillStyle='#ff4a1a';x.fill();ell(x,6,-1.5,1.7,1.1);x.fill();x.fillStyle='#180600';x.fillRect(-.3,-2.3,.7,1.6);x.fillRect(5.7,-2.3,.7,1.6);
 x.strokeStyle='#2a0a04';x.lineWidth=1.1;x.beginPath();x.moveTo(-2.4,-4);x.lineTo(2,-2.8);x.moveTo(8.4,-4);x.lineTo(4,-2.8);x.stroke();
 pth(x,[[2,1],[4,1],[3,3]]);fst(x,'#5a1a0a',.5);
 const op=at?.5:.15;pth(x,[[-1,4.4],[7,4.4],[6,4.4+op*7],[0,4.4+op*7]]);fst(x,'#5a0a0a',.8);x.fillStyle='#fff';for(let i=0;i<4;i++){x.beginPath();x.moveTo(-.4+i*2,4.4);x.lineTo(.4+i*2,6.6);x.lineTo(1.2+i*2,4.4);x.fill()}
 x.restore();
 pth(x,[[8,-36+y0],[20,-34+y0],[20,-31+y0],[8,-33+y0]]);fst(x,'#3a2a2a',.6);ell(x,14,-33.5+y0,1.6,1.6);fst(x,tc,.4);
 bat(0,-47+y0,-.25+flap,1)
 // cauda de escorpião segmentada sobre as costas
 const tailPts=[];const strike=at===2?1:at===1?-.3:0;for(let i=0;i<=9;i++){const t=i/9,a=Math.PI*(.95-t*(.68+strike*.22)),r=12+t*8;tailPts.push([-16+Math.cos(a)*r,-42+y0-Math.sin(a)*r*1.7])}
 for(let i=0;i<tailPts.length;i++){const p=tailPts[i],r=4.6-i*.25;ell(x,p[0],p[1],r*1.1,r);fst(x,rg(x,p[0],p[1]-r*.4,r*1.2,['#c04a2a','#8a2a14','#3a0e06']),.8);x.strokeStyle='rgba(255,200,170,.35)';x.lineWidth=.5;x.beginPath();x.arc(p[0],p[1],r*.7,3.6,5.4);x.stroke()}
 const tp=tailPts[9],tq=tailPts[8],ta=Math.atan2(tp[1]-tq[1],tp[0]-tq[0]);x.save();x.translate(tp[0],tp[1]);x.rotate(ta);
 pth(x,[[-2,-3.4],[6,-3],[10,-1],[14,3],[9,1.4],[4,3.4],[-2,3.4]]);fst(x,lg(x,0,-4,0,4,['#3a2a2a','#1a0e0e']),1);ell(x,1,0,3.6,3.6);fst(x,'#7a1a10',.8);
 x.fillStyle='rgba(180,255,120,.85)';x.beginPath();x.arc(14,3,1,0,7);x.fill();x.restore();
 // espinhos na cauda (atira em leque)
 x.fillStyle='#e8dcc0';for(let i=2;i<8;i+=2){const p=tailPts[i];x.beginPath();x.moveTo(p[0]-1.4,p[1]-3);x.lineTo(p[0],p[1]-8);x.lineTo(p[0]+1.4,p[1]-3);x.fill();x.strokeStyle=OL;x.lineWidth=.4;x.stroke()}
}

// ---------- Hidra ----------
function drawHidra(x,F,tc){const C=['#8fdc78','#2f7a3a','#123a1a','#0c2a12','#dfe6a0'],y0=-F.bob*.5,ph=F.walk?F.ph:0,at=F.atk;
 const neck=(bx,by,hx,hy,cx,cy,r0)=>{const p=[];for(let i=0;i<=12;i++){const t=i/12,q=(a,b,c)=>(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;p.push([q(bx,cx,hx),q(by,cy,hy)])}scaleTube(x,p,r0,r0*.62,C,true);
  for(let i=2;i<11;i++){const a=p[i],b=p[i+1],an=Math.atan2(b[1]-a[1],b[0]-a[0]);x.save();x.translate(a[0],a[1]);x.rotate(an);pth(x,[[-1.6,1],[1.6,1],[1.6,r0*.5],[-1.6,r0*.5]]);fst(x,C[4],0);x.restore()}return p};
 const head=(p,ang,s,open)=>{snakeHead(x,p,ang,s,open,C,'#ffcf2a');x.save();x.translate(p[0],p[1]);x.rotate(ang);x.scale(s,s);x.fillStyle='#e8dcb0';for(let i=0;i<3;i++){x.beginPath();x.moveTo(-3+i*3,-4.6);x.lineTo(-5+i*3,-9);x.lineTo(-1+i*3,-5);x.fill();x.strokeStyle=OL;x.lineWidth=.4;x.stroke()}x.restore()};
 const L=at===2?6:at===1?-4:0,O=at===2?.55:at===1?.25:.15;
 // pescoços de trás
 const n1=neck(-10,-36+y0,-30-L*.6,-78+Math.sin(ph)*2,-28,-50,7);
 const n2=neck(-2,-40+y0,-4,-96+Math.sin(ph+1)*2-L*.5,-14,-70,7.5);
 const n3=neck(6,-38+y0,30+L*.6,-84+Math.sin(ph+2)*2,22,-60,7);
 // corpo enrolado
 const cp=[];for(let i=0;i<=34;i++){const t=i/34,th=Math.PI*.2+t*Math.PI*2.1,rx=26-t*10,ry=9-t*3;cp.push([-2+Math.cos(th)*rx+Math.sin(ph+t*6)*1.2,-12+Math.sin(th)*ry])}scaleTube(x,cp,2.4,10,C,true);
 furEll(x,0,-28+y0,18,13,14,.06,0);fst(x,rg(x,-2,-32+y0,20,[C[0],C[1],C[2]]),1.2);
 x.strokeStyle='rgba(10,40,10,.45)';x.lineWidth=.55;for(let r=0;r<3;r++)for(let i=0;i<7;i++){x.beginPath();x.arc(-14+i*4.6+(r%2)*2.3,-36+r*5+y0,2.2,0,Math.PI);x.stroke()}
 pth(x,[[-6,-20+y0],[8,-20+y0],[8,-17+y0],[-6,-17+y0]]);fst(x,tc,.6);
 head(n1[12],Math.PI+.35,1.45,O);head(n2[12],-1.1,1.5,O*.8);head(n3[12],-.25,1.45,O);
 // pescoços da frente
 const n4=neck(-8,-26+y0,-30-L,-52+Math.sin(ph+3)*2,-26,-28,7);const n5=neck(8,-26+y0,34+L,-50+Math.sin(ph+4)*2,28,-26,7);
 head(n4[12],Math.PI+.1,1.4,O);head(n5[12],.05,1.45,at?.6:.3)}

// ---------- Colosso de Bronze ----------
function drawColosso(x,F,tc){const BZ='#b8823a',BZL='#f2c879',BZD='#5e3a14',y0=-F.bob,at=F.atk;
 const met=(a,b)=>lg(x,a,0,b,0,[BZD,BZ,BZL,BZ,BZD]);const rivet=(px,py)=>{ell(x,px,py,1,1);x.fillStyle='#ffe2a0';x.fill();x.strokeStyle='rgba(60,30,8,.7)';x.lineWidth=.4;x.stroke()};
 const plate=(a,b,w1,w2)=>{limb(x,a,b,w1,w2,met(Math.min(a[0],b[0])-w1,Math.max(a[0],b[0])+w1),1.1)};
 // pernas articuladas
 const leg=(hip,sw,back)=>{const kn=[hip[0]+sw*4,hip[1]+18],ft=[hip[0]+sw*7,-5];plate(hip,kn,8,7);ell(x,kn[0],kn[1],7,6);fst(x,rg(x,kn[0],kn[1],8,[BZL,BZ,BZD]),1);plate(kn,ft,7,6.5);
  pth(x,[[ft[0]-8,ft[1]-2],[ft[0]+11,ft[1]-2],[ft[0]+13,ft[1]+5],[ft[0]-9,ft[1]+5]]);fst(x,met(ft[0]-9,ft[0]+13),1.1);rivet(kn[0],kn[1]);if(back){x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(kn[0],kn[1],7,6,0,0,7);x.fill()}};
 leg([-11,-46+y0],F.leg2,true);leg([11,-46+y0],F.leg,false);
 // saiote de placas
 for(let i=0;i<5;i++){pth(x,[[-17+i*7,-52+y0],[-10+i*7,-52+y0],[-11+i*7,-38+y0],[-16+i*7,-38+y0]]);fst(x,met(-17+i*7,-10+i*7),.9)}
 // braço de trás
 plate([-24,-90+y0],[-32,-70+y0],8,7);plate([-32,-70+y0],[-28,-54+y0],7,6);ell(x,-28,-52+y0,7,6.5);fst(x,rg(x,-28,-52+y0,8,[BZL,BZ,BZD]),1);
 // tronco com peitoral
 pth(x,[[-18,-52+y0],[-24,-80+y0],[-20,-94+y0],[20,-94+y0],[24,-80+y0],[18,-52+y0]]);fst(x,rg(x,-4,-80+y0,32,[BZL,BZ,BZD]),1.3);
 x.strokeStyle='rgba(60,30,8,.65)';x.lineWidth=1;x.beginPath();x.moveTo(0,-92+y0);x.lineTo(0,-54+y0);x.moveTo(-18,-74+y0);x.quadraticCurveTo(0,-68+y0,18,-74+y0);x.moveTo(-16,-62+y0);x.quadraticCurveTo(0,-58+y0,16,-62+y0);x.stroke();
 x.strokeStyle='rgba(255,240,200,.55)';x.lineWidth=1.4;x.beginPath();x.moveTo(-16,-88+y0);x.quadraticCurveTo(-10,-84+y0,-6,-88+y0);x.stroke();
 ell(x,0,-80+y0,5,5);fst(x,rg(x,0,-80+y0,6,[BZL,'#d8a040',BZD]),1);ell(x,0,-80+y0,2.4,2.4);fst(x,tc,.5);
 [[-14,-90],[14,-90],[-16,-58],[16,-58]].forEach(([a,b])=>rivet(a,b+y0));
 // cabeça: elmo com fenda luminosa
 x.save();x.translate(0,-104+y0);pth(x,[[-9,8],[-10,-4],[-6,-11],[6,-11],[10,-4],[9,8],[0,11]]);fst(x,rg(x,-2,-3,12,[BZL,BZ,BZD]),1.2);
 pth(x,[[-2,-11],[0,-18],[2,-11]]);fst(x,BZL,.8);pth(x,[[-6,-1],[6,-1],[5,2],[-5,2]]);fst(x,'#1a0e04',.6);
 const g=x.createLinearGradient(-6,0,6,0);g.addColorStop(0,'rgba(120,220,255,0)');g.addColorStop(.5,'rgba(160,240,255,1)');g.addColorStop(1,'rgba(120,220,255,0)');x.fillStyle=g;x.fillRect(-6,-.6,12,2);
 x.strokeStyle='rgba(60,30,8,.6)';x.lineWidth=.6;x.beginPath();x.moveTo(0,2);x.lineTo(0,10);x.stroke();x.restore();
 // ombreiras
 [[-22,-92],[22,-92]].forEach(([a,b],i)=>{ell(x,a,b+y0,10,7,i?.3:-.3);fst(x,rg(x,a-2,b-3+y0,11,[BZL,BZ,BZD]),1.2);rivet(a,b-2+y0)});
 // braço da frente com espada
 const grip=at===1?[10,-120+y0]:at===2?[34,-60+y0]:[30,-62+y0],elb=at===1?[30,-104+y0]:[34,-76+y0];const ang=at===1?-1.9:at===2?.35:-1.2;
 x.save();x.translate(grip[0],grip[1]);x.rotate(ang);pth(x,[[-2,-2.4],[44,-3.4],[52,0],[44,3.4],[-2,2.4]]);fst(x,lg(x,0,-3.4,0,3.4,['#e8eef4','#aeb8c4','#6a7480']),1.1);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=.6;x.beginPath();x.moveTo(2,-.6);x.lineTo(44,-1.2);x.stroke();
 pth(x,[[-4,-8],[0,-8],[0,8],[-4,8]]);fst(x,met(-4,0),.8);pth(x,[[-12,-2],[-4,-2],[-4,2],[-12,2]]);fst(x,'#5a3a1c',.7);ell(x,-13,0,2.4,2.4);fst(x,BZL,.6);x.restore();
 plate([22,-90+y0],elb,8.5,7.5);plate(elb,grip,7.5,6.5);ell(x,grip[0],grip[1],7,6.5);fst(x,rg(x,grip[0],grip[1],8,[BZL,BZ,BZD]),1.1);rivet(elb[0],elb[1])}

// ---------- Quimera ----------
function drawQuimera(x,F,tc){const C=['#e8b868','#c08a3a','#7a4a14'],MA=['#a85a1a','#6a3008','#3a1404'],DG=['#7fcf7a','#2f7a4a','#123a24','#0c2a18','#d8e8a0'],y0=-F.bob,at=F.atk,ph=F.walk?F.ph:0;
 // cauda de serpente
 const tp=[];for(let i=0;i<=12;i++){const t=i/12;tp.push([-28-t*12+Math.sin(ph+t*4)*2*t,-38+y0-t*22+Math.sin(t*3)*4])}scaleTube(x,tp,4,2.6,DG,true);snakeHead(x,tp[12],-1.9+(at===2?.6:0),1.05,at?.5:.15,DG,'#ff4a1a');
 lionLegs(x,F,C,y0,true);lionTorso(x,y0,C);
 // cabeça de dragão nas costas
 const np=[];for(let i=0;i<=10;i++){const t=i/10,q=(a,b,c)=>(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;np.push([q(-8,-12,-2+(at===1?-4:0)),q(-46+y0,-66,-80+Math.sin(ph)*2)])}scaleTube(x,np,6,4.4,DG,true);
 for(let i=1;i<10;i+=2){const p=np[i];pth(x,[[p[0]-4,p[1]],[p[0]-9,p[1]-3],[p[0]-4,p[1]-4]]);fst(x,'#3f8a5a',.4)}
 x.save();const dh=np[10];x.translate(dh[0],dh[1]);x.rotate(-.15+(at===2?.25:0));x.scale(1.5,1.5);snakeHead(x,[0,0],0,1,at===2?.6:.2,DG,'#ffcf2a');
 x.fillStyle='#e8dcb0';x.beginPath();x.moveTo(-2,-4);x.quadraticCurveTo(-8,-10,-12,-8);x.lineTo(-3,-3);x.fill();x.strokeStyle=OL;x.lineWidth=.4;x.stroke();x.restore();
 lionLegs(x,F,C,y0,false);
 // cabeça de leão com juba
 x.save();x.translate(18,-46+y0);x.rotate(at===1?-.12:0);
 furEll(x,-2,2,15,16,16,.2,.2);fst(x,rg(x,-4,-2,18,[MA[0],MA[1],MA[2]]),1.2);
 ell(x,4,0,8.4,8);fst(x,rg(x,3,-2,10,[C[0],C[1],C[2]]),1.1);ell(x,-1,-7,2.4,2);fst(x,C[1],.7);ell(x,7,-7.4,2.2,1.9);fst(x,C[1],.7);
 pth(x,[[6,1],[15,0],[16,4],[13,7],[6,6]]);fst(x,lg(x,6,0,6,7,['#f6dca0',C[0]]),1);pth(x,[[13.4,.4],[16,1.4],[14.6,3]]);fst(x,'#3a1a10',.6);
 const op=at?.55:.2;x.save();x.translate(8,6);pth(x,[[0,0],[8,0],[7,3+op*6],[0,2+op*5]]);fst(x,'#7a1414',.8);x.fillStyle='#fff';x.beginPath();x.moveTo(6,0);x.lineTo(6.6,2.6);x.lineTo(7.2,0);x.moveTo(1,0);x.lineTo(1.6,2.4);x.lineTo(2.2,0);x.fill();x.restore();
 ell(x,7,-2.4,1.8,1.3);x.fillStyle='#ffcf3a';x.fill();ell(x,7.4,-2.4,.6,1.1);x.fillStyle='#120802';x.fill();x.strokeStyle='#2a1406';x.lineWidth=1.2;x.beginPath();x.moveTo(3.6,-4.6);x.lineTo(10,-3.4);x.stroke();
 // sopro de fogo no ataque
 if(at===2){const g=x.createLinearGradient(14,8,36,12);g.addColorStop(0,'rgba(255,240,140,.95)');g.addColorStop(.5,'rgba(255,140,30,.85)');g.addColorStop(1,'rgba(220,40,10,0)');x.fillStyle=g;x.beginPath();x.moveTo(14,7);x.quadraticCurveTo(26,0,38,4);x.quadraticCurveTo(30,12,38,20);x.quadraticCurveTo(26,16,14,10);x.fill()}
 x.restore();
 pth(x,[[8,-36+y0],[20,-34+y0],[20,-31+y0],[8,-33+y0]]);fst(x,'#3a2a1a',.6);ell(x,14,-33.5+y0,1.6,1.6);fst(x,tc,.4)}

// ---------- Fênix ----------
function drawFenix(x,F,tc){const FR=['#ffe066','#ff9a1a','#e8401a','#8a1408'],y0=-14-F.bob*2,at=F.atk;
 const fl=at===1?-.7:at===2?.3:F.walk?Math.sin(F.ph)*.55:Math.sin(.6)*.2;
 // aura e brasas
 x.save();if('filter' in x)x.filter='blur(4px)';const g=x.createRadialGradient(0,-40+y0,2,0,-40+y0,20);g.addColorStop(0,'rgba(255,200,80,.28)');g.addColorStop(1,'rgba(255,90,20,0)');x.fillStyle=g;x.beginPath();x.arc(0,-40+y0,20,0,7);x.fill();x.restore();
 const fwing=(ang,k,mir)=>{x.save();x.translate(mir?6:-2,mir?-50+y0:-46+y0);x.rotate(ang);x.scale(mir?-1:1,1);
  for(let r=0;r<3;r++)for(let i=0;i<8-r;i++){const t=i/(7-r),len=(38-r*10)*(.75+.35*Math.sin(t*2.8)),a=-.25-t*1.25,px=-2-r*3,py=-2-r*3;x.save();x.translate(px,py);x.rotate(Math.PI+a);
   pth(x,[[0,-3],[len*.6,-4,len,-1],[len*1.08,0],[len,1,len*.6,4],[0,3]]);fst(x,lg(x,0,0,len,0,[shade(FR[0],k),shade(FR[1+Math.min(r,1)],k),shade(FR[2+(r?1:0)],k)]),.6);x.restore()}
  x.restore()};
 fwing(-.6-fl,.8,true);
 // plumas da cauda
 for(let i=0;i<5;i++){const a=.35+i*.18,L=34+i*3;x.save();x.translate(-10,-36+y0);x.rotate(a+(F.walk?Math.sin(F.ph+i)*.08:0));pth(x,[[0,-2],[L*.6,-3,L,-6],[L+4,0],[L,5,L*.6,3],[0,2]]);fst(x,lg(x,0,0,L+4,0,[FR[1],FR[2],FR[3]]),.6);ell(x,L-2,0,3.2,2.4);fst(x,FR[0],.5);ell(x,L-2,0,1.4,1);x.fillStyle='#3a8aff';x.fill();x.restore()}
 // corpo
 ell(x,0,-40+y0,10,13,.25);fst(x,rg(x,-2,-44+y0,14,[FR[0],FR[1],FR[2]]),1.2);
 for(let r=0;r<3;r++)for(let i=0;i<3;i++){x.beginPath();x.arc(-3+i*3.4+(r%2)*1.7,-44+r*4+y0,1.8,0,Math.PI);x.strokeStyle='rgba(150,40,0,.5)';x.lineWidth=.5;x.stroke()}
 // cabeça com crista
 x.save();x.translate(8,-56+y0);for(let i=0;i<4;i++){x.save();x.rotate(-1.9+i*.25);pth(x,[[0,-1],[8+i,-2],[12+i*2,0],[8+i,2],[0,1]]);fst(x,lg(x,0,0,12,0,[FR[1],FR[0]]),.5);x.restore()}
 ell(x,0,0,6,5.4);fst(x,rg(x,-1,-1,7,[FR[0],FR[1],FR[2]]),1);
 pth(x,[[4,-2],[10,-1,12,3],[9,2],[5,2]]);fst(x,lg(x,4,-2,12,3,['#fff0b0','#e0a020']),.8);if(at===2){pth(x,[[5,2],[11,3],[6,4]]);fst(x,'#c08010',.6)}
 ell(x,2.4,-1.4,1.4,1.1);x.fillStyle='#fff';x.fill();ell(x,2.7,-1.4,.6,.8);x.fillStyle='#200';x.fill();x.restore();
 // garras douradas e marca do time
 x.strokeStyle='#c08a1a';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(-2,-28+y0);x.lineTo(-3,-22+y0);x.moveTo(3,-28+y0);x.lineTo(4,-22+y0);x.stroke();
 pth(x,[[-6,-36+y0],[6,-38+y0],[6,-35+y0],[-6,-33+y0]]);fst(x,tc,.5);
 fwing(.75+fl,1,false);
 // faíscas
 for(let i=0;i<9;i++){const px=Math.sin(i*2.3)*26,py=-40+y0+Math.cos(i*1.7)*22-(F.walk?F.ph*2:0)%8;x.fillStyle=i%2?'#ffe066':'#ff7a1a';x.beginPath();x.moveTo(px,py-3);x.lineTo(px+1.2,py);x.lineTo(px,py+1.6);x.lineTo(px-1.2,py);x.fill()}
 if(at===2){const g2=x.createRadialGradient(22,-52+y0,1,22,-52+y0,14);g2.addColorStop(0,'rgba(255,250,200,.95)');g2.addColorStop(.5,'rgba(255,150,30,.8)');g2.addColorStop(1,'rgba(255,60,10,0)');x.fillStyle=g2;x.beginPath();x.arc(22,-52+y0,14,0,7);x.fill()}}

// ---------- Esfinge ----------
function drawEsfinge(x,F,tc){const C=['#f0cc7a','#d4a24a','#8a6420'],GO='#e0b33a',BL='#2f5fae',SK='#c8925a',y0=-F.bob,at=F.atk;
 const CW=['#d9a840','#8a6420','#f0cc7a','#ffe7a0','#e8c068'];const fl=at?-.35:F.walk?Math.sin(F.ph)*.12:0;
 featherWing(x,-4,-46+y0,.28+fl,.9,.72,CW);
 lionTail(x,F,y0,C,['#8a6420','#5a3a10']);lionLegs(x,F,C,y0,true);lionTorso(x,y0,C);lionLegs(x,F,C,y0,false);
 // colar usekh
 x.save();x.translate(16,-40+y0);for(let r=0;r<3;r++){x.strokeStyle=[GO,BL,'#c0392b'][r];x.lineWidth=2;x.beginPath();x.arc(0,-6,9+r*2.2,.2,Math.PI-.2);x.stroke()}ell(x,0,4.6,2,2);fst(x,tc,.5);x.restore();
 // cabeça faraônica com nemes
 x.save();x.translate(18,-56+y0);x.rotate(at===1?-.08:0);
 pth(x,[[-9,-6],[0,-12],[9,-6],[11,8],[7,14],[4,4],[-4,4],[-7,14],[-11,8]]);fst(x,lg(x,-11,0,11,0,['#b8901a',GO,'#ffe08a',GO,'#b8901a']),1.1);
 x.strokeStyle=BL;x.lineWidth=1.3;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-9+i*.6,-4+i*3);x.lineTo(-11+i*.4,-2+i*3);x.moveTo(9-i*.6,-4+i*3);x.lineTo(11-i*.4,-2+i*3);x.stroke()}
 x.strokeStyle=BL;x.lineWidth=1.2;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*3,-11+Math.abs(i));x.lineTo(i*3.4,-6);x.stroke()}
 ell(x,0,0,6,7);fst(x,rg(x,-1,-1,8,['#e8b880',SK,'#8a5a30']),1);
 pth(x,[[-6,-5],[6,-5],[6,-3],[-6,-3]]);fst(x,GO,.6);
 // uraeus
 pth(x,[[-1,-6],[0,-11],[2,-9],[1,-6]]);fst(x,GO,.5);ell(x,.6,-10,1.2,1);fst(x,'#2f9e6a',.3);
 x.strokeStyle='#1a1008';x.lineWidth=.9;x.beginPath();x.moveTo(-4.4,-1);x.lineTo(-1,-1.4);x.moveTo(1,-1.4);x.lineTo(4.4,-1);x.stroke();
 ell(x,-2.6,0,1.3,.8);x.fillStyle='#fff';x.fill();ell(x,2.6,0,1.3,.8);x.fill();x.fillStyle='#1a1008';x.fillRect(-2.8,-.6,.8,1.2);x.fillRect(2.4,-.6,.8,1.2);
 x.strokeStyle='#1a1008';x.lineWidth=.7;x.beginPath();x.moveTo(-4,.6);x.lineTo(-5.6,1.4);x.moveTo(4,.6);x.lineTo(5.6,1.4);x.stroke();
 pth(x,[[-1.6,4],[1.6,4],[1,5]]);fst(x,'#8a3a2a',.3);pth(x,[[-1.2,6.4],[1.2,6.4],[1.6,12],[-1.6,12]]);fst(x,lg(x,0,6,0,12,[BL,'#1a3a7a']),.6);x.strokeStyle=GO;x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-1.4,8+i*1.4);x.lineTo(1.4,8+i*1.4);x.stroke()}
 x.restore();
 featherWing(x,-2,-47+y0,-.42+fl,1,1,CW)}

// ---------- Escaravelho Sagrado ----------
function drawEscaravelho(x,F,tc){const GO='#e0b33a',y0=-F.bob*.6,ph=F.walk?F.ph:0,at=F.atk;
 // esfera solar dourada
 const sx=at===1?24:at===2?34:30,sy=at===1?-30:at===2?-14:-12,roll=ph*.8;
 x.save();if('filter' in x)x.filter='blur(3px)';const g=x.createRadialGradient(sx,sy+y0,1,sx,sy+y0,16);g.addColorStop(0,'rgba(255,230,120,.7)');g.addColorStop(1,'rgba(255,180,40,0)');x.fillStyle=g;x.beginPath();x.arc(sx,sy+y0,16,0,7);x.fill();x.restore();
 ell(x,sx,sy+y0,9,9);fst(x,rg(x,sx,sy+y0,10,['#fff4b0','#f2c03a','#9a6a10']),1.2);x.strokeStyle='rgba(120,80,10,.5)';x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.ellipse(sx,sy+y0,9,3+i*2.6,roll,0,7);x.stroke()}
 // patas articuladas (de trás)
 const lg2=(px,py,sw,dir,k)=>{const kn=[px+dir*8+sw*3,py-4],ft=[px+dir*13+sw*4,-2];x.strokeStyle=OL;x.lineWidth=3.6;x.lineCap='round';x.beginPath();x.moveTo(px,py);x.lineTo(kn[0],kn[1]);x.lineTo(ft[0],ft[1]);x.stroke();x.strokeStyle=shade('#1a2a2a',k*1.6);x.lineWidth=2.2;x.stroke();
  x.fillStyle='#e0b33a';x.beginPath();x.arc(kn[0],kn[1],1,0,7);x.fill();x.strokeStyle='#0a0a0a';x.lineWidth=.8;for(let i=0;i<3;i++){const t=(i+1)/4;x.beginPath();x.moveTo(kn[0]+(ft[0]-kn[0])*t,kn[1]+(ft[1]-kn[1])*t);x.lineTo(kn[0]+(ft[0]-kn[0])*t+dir*1.6,kn[1]+(ft[1]-kn[1])*t-1.4);x.stroke()}};
 lg2(-12,-14+y0,Math.sin(ph),-1,.7);lg2(-2,-12+y0,Math.sin(ph+2),-1,.7);lg2(8,-12+y0,Math.sin(ph+4),1,.7);
 // carapaça iridescente com gravações egípcias
 ell(x,-4,-22+y0,24,15);fst(x,lg(x,-28,-36+y0,20,-8+y0,['#1a5a4a','#2fb08a','#3a6ad0','#1a2a5a','#c8a030']),1.4);
 x.strokeStyle='rgba(10,20,20,.7)';x.lineWidth=1;x.beginPath();x.moveTo(-4,-37+y0);x.lineTo(-4,-8+y0);x.stroke();
 x.strokeStyle=GO;x.lineWidth=.8;x.globalAlpha=.85;
 // olho de Hórus e lótus gravados
 x.beginPath();x.ellipse(-14,-24+y0,5,2.6,0,0,7);x.moveTo(-19,-24+y0);x.lineTo(-21,-21+y0);x.moveTo(-14,-21.4+y0);x.quadraticCurveTo(-13,-17+y0,-11,-17+y0);x.stroke();ell(x,-14,-24+y0,1.4,1.4);x.fillStyle=GO;x.fill();
 x.beginPath();x.moveTo(6,-14+y0);x.quadraticCurveTo(2,-22+y0,6,-30+y0);x.quadraticCurveTo(10,-22+y0,6,-14+y0);x.moveTo(6,-14+y0);x.quadraticCurveTo(0,-18+y0,-1,-24+y0);x.moveTo(6,-14+y0);x.quadraticCurveTo(12,-18+y0,13,-24+y0);x.stroke();
 for(let i=0;i<5;i++){x.beginPath();x.arc(-4,-22+y0,10+i*3,Math.PI*1.1,Math.PI*1.35);x.stroke()}
 x.globalAlpha=1;
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.6;x.beginPath();x.ellipse(-10,-30+y0,10,4,-.2,Math.PI*1.05,Math.PI*1.7);x.stroke();
 // faixa do time na borda
 x.strokeStyle=tc;x.lineWidth=1.6;x.beginPath();x.ellipse(-4,-22+y0,23,14,0,.4,1.1);x.stroke();
 // pronoto e cabeça com chifres
 ell(x,18,-24+y0,9,8);fst(x,lg(x,10,-32+y0,26,-16+y0,['#2fb08a','#1a3a6a','#0a1a2a']),1.2);
 x.save();x.translate(26,-22+y0);pth(x,[[-2,-5],[6,-6],[10,-3],[12,-8],[11,-1],[6,3],[-2,4]]);fst(x,lg(x,0,-8,0,4,['#3a6ad0','#0f1f3a']),1);
 x.fillStyle='#ffd23a';x.beginPath();x.arc(4,-2,1.2,0,7);x.fill();x.strokeStyle='#0a0a0a';x.lineWidth=.7;x.beginPath();x.moveTo(7,-6);x.lineTo(10,-11);x.moveTo(6,-6);x.lineTo(7,-12);x.stroke();x.restore();
 // patas da frente segurando a esfera
 const fA=[24,-18+y0];x.strokeStyle=OL;x.lineWidth=3.6;x.lineCap='round';x.beginPath();x.moveTo(fA[0],fA[1]);x.lineTo(fA[0]+6,fA[1]-6+(at===1?-8:0));x.lineTo(sx-6,sy+y0-2);x.stroke();x.strokeStyle='#1a2a2a';x.lineWidth=2.2;x.stroke();
 lg2(-8,-12+y0,Math.sin(ph+1),-1,1);lg2(4,-11+y0,Math.sin(ph+3),1,1);
 x.strokeStyle=OL;x.lineWidth=3.6;x.beginPath();x.moveTo(20,-14+y0);x.lineTo(sx-8,sy+y0+4);x.stroke();x.strokeStyle='#22343a';x.lineWidth=2.2;x.stroke()}

// ---------- Corvo de Odin ----------
function drawCorvo(x,F,tc){const K=['#4a5a7a','#1c2230','#0a0c12'],SH='#6a8ad8',y0=-16-F.bob*2,at=F.atk;
 const fl=at===1?-.7:at===2?.4:F.walk?Math.sin(F.ph)*.6:.2;
 const wing=(ang,k,mir)=>{x.save();x.translate(mir?5:-2,mir?-48+y0:-45+y0);x.rotate(ang);x.scale(mir?-1:1,1);
  // primárias digitadas (pontas separadas como corvo)
  for(let i=0;i<7;i++){const t=i/6,len=34+6*Math.sin(t*2.6),a=-.15-t*1.1;x.save();x.rotate(Math.PI+a);pth(x,[[0,-2.4],[len*.6,-3.4,len,-1.6],[len+3,0],[len,1.6,len*.6,3],[0,2.4]]);fst(x,lg(x,0,0,len,0,[shade(K[0],k),shade(K[1],k),shade(K[2],k)]),.6);
   x.strokeStyle='rgba(110,150,230,.4)';x.lineWidth=.5;x.beginPath();x.moveTo(2,-.6);x.lineTo(len*.85,-.8);x.stroke();x.restore()}
  for(let i=0;i<6;i++){const t=i/5,len=20,a=-.9-t*.6;x.save();x.translate(-1-t*3,1+t*3);x.rotate(Math.PI+a);pth(x,[[0,-2.6],[len*.6,-3.2,len,-1],[len+2,0],[len,1,len*.6,3],[0,2.6]]);fst(x,lg(x,0,0,len,0,[shade(K[0],k*1.1),shade(K[1],k)]),.5);x.restore()}
  for(let r=0;r<2;r++)for(let i=0;i<5;i++){ell(x,-4-i*4-r*2,-2-i*1.8+r*3,3.2,2.2,-.4);fst(x,shade(r?K[1]:K[0],k),.4)}
  x.restore()};
 wing(-.55-fl,.7,true);
 // cauda em leque
 x.save();x.translate(-12,-36+y0);for(let i=0;i<5;i++){x.save();x.rotate(.15+i*.12);pth(x,[[0,-2],[16,-3],[19,0],[16,3],[0,2]]);fst(x,lg(x,0,0,19,0,[K[0],K[1],K[2]]),.5);x.restore()}x.restore();
 // corpo
 ell(x,-1,-40+y0,12,8,-.15);fst(x,rg(x,-3,-43+y0,14,[K[0],K[1],K[2]]),1.2);
 x.strokeStyle='rgba(110,150,230,.45)';x.lineWidth=.6;for(let i=0;i<5;i++){x.beginPath();x.arc(-6+i*3,-42+y0,2.2,Math.PI,0);x.stroke()}
 // garras e marca do time
 x.strokeStyle='#2a2a2a';x.lineWidth=1.4;x.lineCap='round';x.beginPath();x.moveTo(-1,-33+y0);x.lineTo(-2,-27+y0);x.lineTo(-4,-25+y0);x.moveTo(3,-33+y0);x.lineTo(4,-27+y0);x.lineTo(6,-25+y0);x.stroke();
 pth(x,[[-5,-38+y0],[5,-40+y0],[5,-37+y0],[-5,-35+y0]]);fst(x,tc,.4);
 // cabeça e bico
 x.save();x.translate(11,-47+y0);ell(x,0,0,6.4,5.8);fst(x,rg(x,-1,-1,7,[K[0],K[1],K[2]]),1);
 for(let i=0;i<3;i++){pth(x,[[-4+i*2,4],[-3+i*2,8],[-2+i*2,4]]);fst(x,K[1],.3)}
 const op=at===2?.5:at===1?.2:0;x.save();x.rotate(-op*.3);pth(x,[[4,-2.4],[11,-2,15,1],[11,1],[4,1.4]]);fst(x,lg(x,4,-2,15,1,['#3a3a44','#14141a']),.8);x.restore();
 x.save();x.rotate(op*.6);pth(x,[[4,1],[12,1.6],[5,3.2]]);fst(x,'#1a1a20',.7);x.restore();
 const g=x.createRadialGradient(2.4,-1.4,0,2.4,-1.4,4);g.addColorStop(0,'rgba(140,200,255,.9)');g.addColorStop(1,'rgba(140,200,255,0)');x.fillStyle=g;x.beginPath();x.arc(2.4,-1.4,4,0,7);x.fill();
 ell(x,2.4,-1.4,1.4,1.2);x.fillStyle='#bfe4ff';x.fill();ell(x,2.7,-1.4,.6,.8);x.fillStyle='#0a1a3a';x.fill();
 x.strokeStyle='#05060a';x.lineWidth=1;x.beginPath();x.moveTo(-.6,-3.6);x.lineTo(4.8,-2.6);x.stroke();x.restore();
 // runa brilhante no peito
 x.strokeStyle='rgba(120,180,255,.85)';x.lineWidth=.8;x.beginPath();x.moveTo(2,-44+y0);x.lineTo(2,-38+y0);x.moveTo(2,-44+y0);x.lineTo(5,-41+y0);x.moveTo(2,-41+y0);x.lineTo(5,-38+y0);x.stroke();
 wing(.7+fl,1,false)}

// ---------- Valquíria (a pé, com asas) ----------
function drawValquiria(x,F,tc){const ST='#c9d2de',STL='#f2f6fa',STD='#6a7486',GO='#e0b33a',SK='#f0c8a8',SKD='#b88a6a',HA='#f2d27a',y0=-F.bob,at=F.atk;
 const CW=['#eef2f8','#a8b6cc','#ffffff','#ffffff','#e2e8f2'];const fl=at?-.3:F.walk?Math.sin(F.ph)*.15:0;
 featherWing(x,-2,-62+y0,-.45+fl,.9,.8,CW);x.save();x.translate(5,-62+y0);x.scale(-1,1);featherWing(x,0,0,-.45+fl,.9,.95,CW);x.restore();
 // capa
 const cw=F.walk?Math.sin(F.ph)*2:0;pth(x,[[-4,-70+y0],[6,-70+y0],[8,-40+y0],[-2,-22+y0+cw],[-14,-24+y0+cw],[-10,-50+y0]]);fst(x,lg(x,-14,-70,8,-22,[shade(tc,1.25),tc,shade(tc,.55)]),1);
 // pernas com grevas
 const leg=(hip,sw,back)=>{const k=back?.78:1,kn=[hip[0]+sw*3,hip[1]+11],ft=[hip[0]+sw*5,-3];limb(x,hip,kn,4,3.4,lg(x,hip[0]-4,0,hip[0]+4,0,[shade(SKD,k),shade(SK,k),shade(SKD,k)]),.9);limb(x,kn,ft,3.4,3,lg(x,kn[0]-4,0,kn[0]+4,0,[shade(STD,k),shade(STL,k),shade(STD,k)]),.9);
  pth(x,[[ft[0]-3,ft[1]-1.5],[ft[0]+5,ft[1]-1.5],[ft[0]+6,ft[1]+2.5],[ft[0]-3,ft[1]+2.5]]);fst(x,shade('#5a3a20',k),.7)};
 leg([-3,-26+y0],F.leg2,true);leg([4,-26+y0],F.leg,false);
 // saia de placas
 for(let i=0;i<5;i++){pth(x,[[-8+i*3.6,-34+y0],[-4.4+i*3.6,-34+y0],[-4.8+i*3.6,-24+y0],[-7.6+i*3.6,-24+y0]]);fst(x,lg(x,-8+i*3.6,0,-4.4+i*3.6,0,[STD,STL,ST]),.6)}
 // tronco com cota de malha e peitoral
 const ty=-34+y0;pth(x,[[-7,ty],[-9,ty-14],[-7,ty-24],[8,ty-24],[10,ty-14],[8,ty]]);fst(x,lg(x,-9,0,10,0,[STD,ST,STL,ST]),1.1);
 x.strokeStyle='rgba(60,70,90,.5)';x.lineWidth=.5;for(let r=0;r<4;r++)for(let i=0;i<5;i++){x.beginPath();x.arc(-6+i*3+(r%2)*1.5,ty-3-r*2.6,1.2,0,Math.PI);x.stroke()}
 pth(x,[[-6,ty-23],[8,ty-23],[7,ty-15],[1,ty-12],[-5,ty-15]]);fst(x,lg(x,-6,0,8,0,['#8a929c',STL,'#8a929c']),.8);ell(x,1,ty-17,1.8,1.8);fst(x,GO,.5);
 pth(x,[[-8,ty-1],[9,ty-1],[9,ty+2],[-8,ty+2]]);fst(x,GO,.6);
 // escudo redondo no braço de trás
 limb(x,[-7,ty-22],[-11,ty-12],2.8,2.4,STD,.8);
 x.save();x.translate(-12,ty-10);ell(x,0,0,8,9);fst(x,rg(x,-1,-2,10,[shade(tc,1.3),tc,shade(tc,.6)]),1.1);x.strokeStyle=GO;x.lineWidth=1.4;x.beginPath();x.ellipse(0,0,8,9,0,0,7);x.stroke();
 x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=.8;for(let i=0;i<4;i++){x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(i*Math.PI/2+.4)*7,Math.sin(i*Math.PI/2+.4)*8);x.stroke()}ell(x,0,0,2.4,2.6);fst(x,lg(x,-2,-2,2,2,[STL,'#8a929c']),.6);x.restore();
 // lança na mão da frente
 const hand=at===2?[20,ty-12]:at===1?[8,ty-24]:[13,ty-14],ang=at===2?-.1:at===1?-1.5:-1.3;
 x.save();x.translate(hand[0],hand[1]);x.rotate(ang);limb(x,[-18,0],[34,0],1.1,1.1,lg(x,0,-1,0,1,['#7a4e2a','#a87a4a']),.6);pth(x,[[34,-2.8],[45,0],[34,2.8],[32,0]]);fst(x,lg(x,32,-3,45,3,[STL,'#9aa4b4']),.7);
 x.strokeStyle=tc;x.lineWidth=1.3;x.beginPath();x.moveTo(30,0);x.lineTo(26,5);x.moveTo(29,0);x.lineTo(24,4);x.stroke();x.restore();
 limb(x,[8,ty-22],[(8+hand[0])/2+2,(ty-22+hand[1])/2+3],2.8,2.4,lg(x,4,0,12,0,[STD,STL]),.8);limb(x,[(8+hand[0])/2+2,(ty-22+hand[1])/2+3],hand,2.4,2.2,ST,.8);ell(x,hand[0],hand[1],2.6,2.4);fst(x,SK,.7);
 // cabeça: tranças e elmo alado
 x.save();x.translate(1,ty-31);for(let i=0;i<3;i++){x.strokeStyle=i%2?HA:'#d8b050';x.lineWidth=2.2;x.lineCap='round';x.beginPath();x.moveTo(-4+i,3);x.quadraticCurveTo(-8+i,10,-6+i*1.4,17);x.stroke()}
 ell(x,0,0,5.6,6.2);fst(x,rg(x,-1,-1,7,['#ffe2c8',SK,SKD]),1);
 pth(x,[[-6,-1],[-6,-6],[0,-9],[6,-6],[6,-1],[2,-2],[2,2],[-1,2],[-1,-2]]);fst(x,lg(x,-6,-9,6,0,[STL,ST,STD]),1);
 const wg=(s)=>{x.save();x.translate(s*5,-5);x.scale(s,1);for(let i=0;i<4;i++){pth(x,[[0,0],[4+i,-6-i*2.2],[7+i*1.4,-5-i*2],[2,1]]);fst(x,lg(x,0,0,8,-8,['#ffffff','#c8d2e2']),.5)}x.restore()};wg(-1);wg(1);
 ell(x,2.6,0,1,.8);x.fillStyle='#2a5aa0';x.fill();x.strokeStyle='#5a3a20';x.lineWidth=.7;x.beginPath();x.moveTo(1,3.4);x.lineTo(3.6,3.2);x.stroke();x.restore();
 // brilho da aura de cura
 x.strokeStyle='rgba(255,236,160,.7)';x.lineWidth=.8;for(let i=0;i<4;i++){const a=i*1.6+(F.walk?F.ph:0),px=1+Math.cos(a)*14,py=ty-26+Math.sin(a)*6;x.beginPath();x.moveTo(px,py-2.4);x.lineTo(px,py+2.4);x.moveTo(px-2.4,py);x.lineTo(px+2.4,py);x.stroke()}}

// ---------- Troll ----------
function drawTroll(x,F,tc){const SK='#7a8f6a',SKL='#aabf94',SKD='#45583a',MO='#4f7a2a',LE='#6a4a2a',y0=-F.bob,at=F.atk;
 const sk=(a,b)=>lg(x,a,0,b,0,[SKD,SK,SKL,SK,SKD]);const moss=(px,py,n)=>{for(let i=0;i<n;i++){x.fillStyle=i%2?MO:'#6a9a3a';x.beginPath();x.ellipse(px+h2(i,px|0,1)*8-4,py+h2(i,py|0,2)*5-2,1.6,1.1,0,0,7);x.fill()}};
 const leg=(hip,sw,back)=>{const kn=[hip[0]+sw*4-2,hip[1]+13],ft=[hip[0]+sw*7-4,-3];limb(x,hip,kn,8.5,7,back?shade(SKD,.9):sk(hip[0]-9,hip[0]+9));limb(x,kn,ft,7,5,back?shade(SKD,.95):sk(kn[0]-7,kn[0]+7));
  pth(x,[[ft[0]-6,ft[1]-3],[ft[0]+10,ft[1]-3],[ft[0]+12,ft[1]+3],[ft[0]-7,ft[1]+3]]);fst(x,back?SKD:SK,1);x.fillStyle='#e8e0c0';for(let i=0;i<3;i++){x.beginPath();x.moveTo(ft[0]+6+i*2,ft[1]+1);x.lineTo(ft[0]+8+i*2,ft[1]+3.5);x.lineTo(ft[0]+8+i*2,ft[1]);x.fill()}};
 leg([-11,-30+y0],F.leg2,true);leg([10,-30+y0],F.leg,false);
 // tanga de pele e cinto (cor do time)
 pth(x,[[-18,-36+y0],[18,-36+y0],[20,-22+y0],[12,-18+y0],[6,-24+y0],[-2,-17+y0],[-8,-24+y0],[-16,-19+y0],[-20,-24+y0]]);fst(x,lg(x,0,-36,0,-18,['#8a6a4a','#4a3220']),1.1);
 x.strokeStyle='rgba(40,25,10,.4)';x.lineWidth=.6;for(let i=0;i<8;i++){x.beginPath();x.moveTo(-14+i*4,-30+y0);x.lineTo(-15+i*4,-24+y0);x.stroke()}
 pth(x,[[-19,-40+y0],[19,-40+y0],[19,-35+y0],[-19,-35+y0]]);fst(x,tc,.8);
 // braço de trás (pedra no ataque)
 const shB=[-22,-62+y0];const handB=at===1?[-14,-98+y0]:at===2?[24,-70+y0]:[-26,-36+y0];
 limb(x,shB,[at===1?-28:-32,at===1?-80+y0:-50+y0],8,7,shade(SK,.82));limb(x,[at===1?-28:-32,at===1?-80+y0:-50+y0],handB,7,6.5,shade(SK,.8));
 if(at===1||at===2){ell(x,handB[0],handB[1]-6,9,8);fst(x,rg(x,handB[0],handB[1]-6,10,['#b0aca0','#7a766c','#4a4640']),1.2);moss(handB[0],handB[1]-10,4)}
 ell(x,handB[0],handB[1],6.5,6);fst(x,shade(SK,.82),1);
 // tronco corcunda com textura de pedra e musgo
 pth(x,[[-16,-38+y0],[-26,-56+y0],[-22,-70+y0],[-6,-76+y0],[14,-74+y0],[26,-64+y0],[24,-50+y0],[16,-38+y0]]);fst(x,rg(x,-6,-62+y0,30,[SKL,SK,SKD]),1.3);
 x.strokeStyle='rgba(40,50,30,.45)';x.lineWidth=.8;for(let i=0;i<6;i++){const px=-16+h2(i,3,9)*34,py=-70+h2(i,4,9)*28+y0;x.beginPath();x.moveTo(px,py);x.lineTo(px+4,py+2);x.lineTo(px+6,py-1);x.stroke()}
 moss(-14,-70+y0,6);moss(4,-74+y0,5);moss(18,-66+y0,4);
 // ombreira de couro com espinhos
 pth(x,[[8,-76+y0],[24,-74+y0],[30,-62+y0],[18,-60+y0]]);fst(x,lg(x,8,-76,30,-60,['#8a6a3a',LE]),1);x.fillStyle='#d8d0c0';[[14,-74],[22,-72],[27,-66]].forEach(([a,b])=>{x.beginPath();x.moveTo(a-1.6,b+y0);x.lineTo(a,b-5+y0);x.lineTo(a+1.6,b+y0);x.fill()});
 // cabeça baixa com presas, nariz grande e orelhas
 x.save();x.translate(14,-74+y0);if(at===2)x.rotate(.15);
 ell(x,0,0,10,9);fst(x,rg(x,-1,-2,11,[SKL,SK,SKD]),1.2);
 pth(x,[[-9,-3],[-15,-7],[-10,1]]);fst(x,SK,.9);
 pth(x,[[-6,-6],[0,-8],[7,-5],[6,-3],[0,-5],[-5,-3]]);fst(x,SKD,.7);
 ell(x,-2,-2,1.6,1.1);x.fillStyle='#ffcf3a';x.fill();ell(x,4,-2,1.6,1.1);x.fill();x.fillStyle='#1a1a08';x.fillRect(-2.3,-2.8,.7,1.4);x.fillRect(3.7,-2.8,.7,1.4);
 ell(x,7,2,4,3.2);fst(x,rg(x,7,2,4,[SKL,SK,SKD]),1);
 pth(x,[[-4,5],[6,5],[5,7],[-3,7]]);fst(x,'#2a1a10',.6);pth(x,[[-3,6.6],[-2,1.6],[-1,6.6]]);fst(x,'#efe8d0',.5);pth(x,[[4,6.6],[5,1.8],[6,6.6]]);fst(x,'#efe8d0',.5);
 x.fillStyle=MO;for(let i=0;i<4;i++){x.beginPath();x.ellipse(-6+i*3,-8,1.6,1,0,0,7);x.fill()}x.restore();
 // braço da frente com clava rústica
 const shF=[22,-62+y0],elb=[28,-48+y0],hand=[26,-34+y0];
 x.save();x.translate(hand[0],hand[1]);x.rotate(at?2.6:2.3);limb(x,[-4,0],[26,0],2.8,4.6,lg(x,0,-4,0,4,['#7a5a32','#a07a4a','#4a3218']),1);
 x.fillStyle='#4a3218';for(let i=0;i<3;i++){x.beginPath();x.ellipse(10+i*6,-1+(i%2)*2,1.4,1,0,0,7);x.fill()}x.strokeStyle='#3a2410';x.lineWidth=1.1;x.beginPath();x.moveTo(1,-3);x.lineTo(3,3);x.moveTo(4,-3);x.lineTo(6,3);x.stroke();x.restore();
 limb(x,shF,elb,8,7,sk(shF[0]-8,shF[0]+8));limb(x,elb,hand,7,6.5,sk(elb[0]-7,elb[0]+7));
 limb(x,[27,-44+y0],[26.6,-39+y0],7.6,7.4,lg(x,19,0,34,0,['#5a3a1c','#8a6a3a','#5a3a1c']),.9);
 ell(x,hand[0],hand[1],6.5,6);fst(x,rg(x,hand[0],hand[1],7,[SKL,SK,SKD]),1.1)}

// gigante genérico com paleta e detalhes próprios (montanha, fogo, gelo)
function drawGiant(x,F,tc,P){const y0=-F.bob,at=F.atk,S=P.skin,sk=(a,b)=>lg(x,a,0,b,0,[S[2],S[1],S[0],S[1],S[2]]);
 const leg=(hip,sw,back)=>{const kn=[hip[0]+sw*4,hip[1]+16],ft=[hip[0]+sw*7,-4];limb(x,hip,kn,9.5,8,back?shade(S[2],.9):sk(hip[0]-10,hip[0]+10),1.2);limb(x,kn,ft,8,6.5,back?S[2]:sk(kn[0]-8,kn[0]+8),1.2);
  pth(x,[[ft[0]-8,ft[1]-3],[ft[0]+11,ft[1]-3],[ft[0]+13,ft[1]+4],[ft[0]-9,ft[1]+4]]);fst(x,back?S[2]:S[1],1.1);P.legDeco&&P.legDeco(x,kn,back)};
 leg([-13,-44+y0],F.leg2,true);leg([13,-44+y0],F.leg,false);
 // tanga/saiote
 pth(x,[[-22,-50+y0],[22,-50+y0],[24,-34+y0],[14,-28+y0],[6,-34+y0],[-4,-27+y0],[-12,-34+y0],[-22,-29+y0],[-25,-34+y0]]);fst(x,lg(x,0,-50,0,-28,P.cloth),1.1);
 pth(x,[[-23,-54+y0],[23,-54+y0],[23,-48+y0],[-23,-48+y0]]);fst(x,tc,.8);ell(x,0,-51+y0,3.4,3.4);fst(x,P.metal||'#9a8a6a',.7);
 // braço de trás
 const shB=[-26,-86+y0],eB=[-36,-64+y0],hB=at===1?[-24,-110+y0]:[-32,-46+y0];
 limb(x,shB,at===1?[-34,-98+y0]:eB,10,9,shade(S[1],.82),1.2);limb(x,at===1?[-34,-98+y0]:eB,hB,9,8,shade(S[1],.78),1.2);ell(x,hB[0],hB[1],8.5,8);fst(x,shade(S[1],.8),1.1);
 // tronco massivo
 pth(x,[[-20,-50+y0],[-30,-74+y0],[-26,-92+y0],[-8,-98+y0],[12,-98+y0],[30,-90+y0],[32,-72+y0],[22,-50+y0]]);fst(x,rg(x,-4,-78+y0,36,[S[0],S[1],S[2]]),1.4);
 x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.1;x.beginPath();x.moveTo(-16,-78+y0);x.quadraticCurveTo(-2,-70+y0,2,-80+y0);x.moveTo(24,-78+y0);x.quadraticCurveTo(8,-70+y0,2,-80+y0);x.moveTo(2,-70+y0);x.lineTo(2,-54+y0);for(let i=0;i<2;i++){x.moveTo(-8,-64+i*6+y0);x.quadraticCurveTo(2,-62+i*6+y0,12,-64+i*6+y0)}x.stroke();
 P.bodyDeco&&P.bodyDeco(x,y0);
 // cabeça
 x.save();x.translate(6,-106+y0);if(at===2)x.rotate(.12);P.head(x,at);x.restore();
 // braço da frente com arma
 const shF=[28,-86+y0],grip=at===1?[16,-124+y0]:at===2?[42,-62+y0]:[38,-58+y0],elb=at===1?[40,-108+y0]:[42,-72+y0],ang=at===1?-1.9:at===2?.45:-1.1;
 x.save();x.translate(grip[0],grip[1]);x.rotate(ang);P.weapon(x,at);x.restore();
 limb(x,shF,elb,10.5,9.5,sk(shF[0]-10,shF[0]+10),1.2);limb(x,elb,grip,9.5,8.5,sk(elb[0]-9,elb[0]+9),1.2);ell(x,grip[0],grip[1],8.5,8);fst(x,rg(x,grip[0],grip[1],9,[S[0],S[1],S[2]]),1.1);
 P.armDeco&&P.armDeco(x,shF,y0)}

// ---------- Gigante da Montanha ----------
function drawGmontanha(x,F,tc){const MO=['#6a9a3a','#4a7a2a'];const crack=(px,py,s)=>{x.strokeStyle='rgba(40,40,44,.55)';x.lineWidth=.8;x.beginPath();x.moveTo(px,py);x.lineTo(px+4*s,py+3*s);x.lineTo(px+7*s,py+1*s);x.moveTo(px+4*s,py+3*s);x.lineTo(px+5*s,py+7*s);x.stroke()};
 const moss=(px,py,n)=>{for(let i=0;i<n;i++){x.fillStyle=MO[i%2];x.beginPath();x.ellipse(px+h2(i,px|0,1)*10-5,py+h2(i,py|0,2)*5-2,2,1.3,0,0,7);x.fill()}};
 drawGiant(x,F,tc,{skin:['#c2c4c8','#8a8e94','#4e5258'],cloth:['#7a6a54','#4a3e30'],metal:'#a8a090',
  bodyDeco:(x,y0)=>{crack(-18,-86+y0,1.2);crack(10,-80+y0,1);crack(-6,-62+y0,.9);crack(18,-66+y0,1.1);moss(-16,-92+y0,7);moss(20,-92+y0,6);
   [[-22,-70],[24,-62],[-10,-90]].forEach(([a,b])=>{pth(x,[[a-5,b+y0],[a,b-4+y0],[a+6,b-1+y0],[a+4,b+4+y0],[a-3,b+4+y0]]);fst(x,'rgba(170,172,176,.85)',.6)})},
  legDeco:(x,kn,back)=>{if(!back){crack(kn[0]-4,kn[1]-6,.8);moss(kn[0],kn[1]+4,3)}},
  head:(x,at)=>{pth(x,[[-12,6],[-13,-6],[-8,-13],[8,-14],[13,-6],[12,6],[6,12],[-6,12]]);fst(x,rg(x,-2,-4,15,['#d2d4d8','#8a8e94','#4e5258']),1.3);
   pth(x,[[-9,-6],[0,-9],[9,-6],[8,-3],[0,-6],[-8,-3]]);fst(x,'#3e4248',.7);
   ell(x,-4,-2,2,1.4);x.fillStyle='#8ae0ff';x.fill();ell(x,4,-2,2,1.4);x.fill();
   pth(x,[[-6,5],[6,5],[5,8],[-5,8]]);fst(x,'#1a1a1e',.6);x.fillStyle='#d8d8c8';x.fillRect(-4,5,1.6,2);x.fillRect(2.4,5,1.6,2);
   x.fillStyle=MO[0];for(let i=0;i<5;i++){x.beginPath();x.ellipse(-8+i*4,-12,2.2,1.3,0,0,7);x.fill()}crack(-6,-10,.7)},
  weapon:(x,at)=>{limb(x,[-14,0],[22,0],3.4,4.4,lg(x,0,-4,0,4,['#6a4e2a','#9a7a4a','#4a3218']),1);x.translate(28,0);
   pth(x,[[-8,-10],[6,-13],[13,-4],[12,9],[2,13],[-8,10],[-11,0]]);fst(x,rg(x,0,0,15,['#c8c4bc','#8a867c','#4a4640']),1.3);crack(-4,-6,1);moss(2,-8,4)}})}

// ---------- Gigante de Fogo ----------
function drawGfogo(x,F,tc){const lava=(pts)=>{x.strokeStyle='#ff9a1a';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);x.stroke();x.strokeStyle='#ffe066';x.lineWidth=.6;x.stroke()};
 const flame=(px,py,s,ph)=>{x.save();x.translate(px,py);x.scale(s,s);pth(x,[[-5,0],[-6,-8,-2,-12],[0,-20+ph],[2,-12,6,-8],[5,0]]);fst(x,lg(x,0,-20,0,0,['#fff3a0','#ffb02a','#e8401a']),0);pth(x,[[-2.4,0],[-3,-5,-1,-7],[0,-12+ph],[1,-7,3,-5],[2.4,0]]);fst(x,'#fff6c0',0);x.restore()};
 drawGiant(x,F,tc,{skin:['#5a3a32','#2e1e1c','#140a0a'],cloth:['#3a2a20','#1a120c'],metal:'#e0b33a',
  bodyDeco:(x,y0)=>{lava([[-18,-90+y0],[-12,-80+y0],[-16,-70+y0],[-8,-60+y0]]);lava([[14,-94+y0],[18,-82+y0],[12,-72+y0],[20,-60+y0]]);lava([[0,-78+y0],[4,-68+y0],[-2,-58+y0]]);
   const g=x.createRadialGradient(2,-76+y0,2,2,-76+y0,14);g.addColorStop(0,'rgba(255,170,40,.7)');g.addColorStop(1,'rgba(255,90,20,0)');x.fillStyle=g;x.beginPath();x.arc(2,-76+y0,14,0,7);x.fill();
   flame(-24,-92+y0,.9,0);flame(28,-92+y0,1,2)},
  legDeco:(x,kn,back)=>{if(!back)lava([[kn[0]-4,kn[1]-8],[kn[0],kn[1]],[kn[0]-2,kn[1]+8]])},
  head:(x,at)=>{flame(-8,-8,1.1,0);flame(0,-11,1.3,2);flame(8,-8,1.1,1);
   pth(x,[[-11,6],[-12,-5],[-7,-12],[7,-12],[12,-5],[11,6],[6,12],[-6,12]]);fst(x,rg(x,-2,-3,14,['#6a4a40','#2e1e1c','#140a0a']),1.3);
   lava([[-8,-6],[-4,-2]]);lava([[8,-6],[4,-2]]);
   const ge=(px)=>{const g=x.createRadialGradient(px,-2,0,px,-2,5);g.addColorStop(0,'#fff6c0');g.addColorStop(.4,'#ffa020');g.addColorStop(1,'rgba(255,90,20,0)');x.fillStyle=g;x.beginPath();x.arc(px,-2,5,0,7);x.fill()};ge(-4);ge(4);
   // barba de chamas
   pth(x,[[-8,6],[8,6],[6,14],[2,20],[-2,16],[-6,20],[-8,12]]);fst(x,lg(x,0,6,0,20,['#ffe066','#ff7a1a','#c0280a']),.6);
   pth(x,[[-4,5],[4,5],[3,8],[-3,8]]);fst(x,'#ffb02a',.4)},
  weapon:(x,at)=>{pth(x,[[-12,-2],[-4,-2],[-4,2],[-12,2]]);fst(x,'#2a1a10',.8);pth(x,[[-4,-7],[0,-7],[0,7],[-4,7]]);fst(x,'#e0b33a',.8);
   pth(x,[[0,-4],[50,-5],[60,0],[50,5],[0,4]]);fst(x,lg(x,0,-5,0,5,['#ffe066','#ff8a1a','#c8280a']),1.1);
   for(let i=0;i<5;i++){x.save();x.translate(8+i*10,-4);x.rotate(-1.4);flame(0,0,.55,i%2)
   ;x.restore()}x.strokeStyle='rgba(255,255,220,.8)';x.lineWidth=.8;x.beginPath();x.moveTo(2,-.6);x.lineTo(50,-1);x.stroke()}})}

// ---------- Gigante de Gelo ----------
function drawGgelo(x,F,tc){const spike=(px,py,a,s)=>{x.save();x.translate(px,py);x.rotate(a);x.scale(s,s);pth(x,[[-3,0],[0,-12],[3,0]]);fst(x,lg(x,-3,0,3,0,['#e8f8ff','#9ad8ff','#4a9ad8']),.7);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=.5;x.beginPath();x.moveTo(-.6,-1);x.lineTo(0,-10);x.stroke();x.restore()};
 const frost=(px,py)=>{x.strokeStyle='rgba(230,248,255,.75)';x.lineWidth=.6;for(let i=0;i<6;i++){const a=i*Math.PI/3;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*3,py+Math.sin(a)*3);x.stroke()}};
 drawGiant(x,F,tc,{skin:['#d8f2ff','#7ab8e8','#2f6aa8'],cloth:['#e8ecf2','#9aa4b4'],metal:'#c8e8ff',
  bodyDeco:(x,y0)=>{frost(-14,-80+y0);frost(14,-70+y0);frost(-4,-60+y0);[[-24,-94,-.6],[-16,-98,-.3],[22,-96,.4],[30,-90,.8]].forEach(([a,b,r])=>spike(a,b+y0,r,1.1));
   x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1.4;x.beginPath();x.moveTo(-20,-88+y0);x.quadraticCurveTo(-12,-84+y0,-6,-90+y0);x.stroke()},
  legDeco:(x,kn,back)=>{if(!back){spike(kn[0]+6,kn[1],.9,.8);frost(kn[0]-3,kn[1]+4)}},
  head:(x,at)=>{pth(x,[[-11,6],[-12,-5],[-7,-12],[7,-12],[12,-5],[11,6],[6,12],[-6,12]]);fst(x,rg(x,-2,-3,14,['#f0faff','#7ab8e8','#2f6aa8']),1.3);
   spike(-8,-10,-.4,.9);spike(0,-12,0,1.1);spike(8,-10,.4,.9);
   pth(x,[[-9,-5],[0,-8],[9,-5],[8,-3],[0,-5],[-8,-3]]);fst(x,'#1f4a7a',.6);
   const ge=(px)=>{const g=x.createRadialGradient(px,-2,0,px,-2,4.4);g.addColorStop(0,'#ffffff');g.addColorStop(.4,'#7ae8ff');g.addColorStop(1,'rgba(120,230,255,0)');x.fillStyle=g;x.beginPath();x.arc(px,-2,4.4,0,7);x.fill()};ge(-4);ge(4);
   // barba de gelo
   pth(x,[[-9,5],[9,5],[7,12],[4,20],[1,14],[-2,21],[-5,13],[-8,17]]);fst(x,lg(x,0,5,0,21,['#ffffff','#c8eaff','#7ab8e8']),.7);
   pth(x,[[-4,4],[4,4],[3,7],[-3,7]]);fst(x,'#14365a',.4)},
  weapon:(x,at)=>{limb(x,[-14,0],[22,0],3.2,4.6,lg(x,0,-4,0,4,['#9ad8ff','#e8f8ff','#4a9ad8']),1);x.translate(26,0);
   pth(x,[[-6,-10],[4,-14],[14,-8],[16,2],[10,12],[-2,12],[-8,4]]);fst(x,lg(x,-8,-14,16,12,['#ffffff','#a8e0ff','#3a8ad0']),1.3);
   x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=.8;x.beginPath();x.moveTo(-2,-8);x.lineTo(6,-2);x.lineTo(4,8);x.moveTo(8,-10);x.lineTo(12,0);x.stroke();
   for(let i=0;i<4;i++){const a=-1.2+i*.8;x.save();x.translate(4+Math.cos(a)*12,Math.sin(a)*12);x.rotate(a+Math.PI/2);pth(x,[[-2,0],[0,-7],[2,0]]);fst(x,'#e8f8ff',.5);x.restore()}}})}

// ---------- Bode de Thor ----------
function drawBode(x,F,tc){const C=['#f2f0ea','#c8c4ba','#7a766c'],y0=-F.bob,at=F.atk,ME=['#e8eef4','#9aa4b0','#4a525e'],GO='#e0b33a';
 // cauda curta
 pth(x,[[-28,-42+y0],[-34,-46+y0],[-32,-38+y0]]);fst(x,C[1],.8);
 const leg=(hip,sw,k,front)=>{const kn=[hip[0]+(front?2:-2)+sw*4,hip[1]+11-(front&&at===1?6:0)],hk=[kn[0]+(front?0:3)+sw*2+(front&&at===1?6:0),kn[1]+8-(front&&at===1?5:0)],ft=[hk[0]+sw*2,front&&at===1?hk[1]+4:-3];
  limb(x,hip,kn,6.4,4.2,OL,0);limb(x,kn,hk,4.2,3,OL,0);limb(x,hk,ft,3,2.8,OL,0);limb(x,hip,kn,5.6,3.6,lg(x,hip[0]-6,0,hip[0]+6,0,[shade(C[2],k),shade(C[1],k),shade(C[0],k)]),0);limb(x,kn,hk,3.6,2.4,shade(C[1],k),0);limb(x,hk,ft,2.4,2.2,shade(C[2],k*1.1),0);
  pth(x,[[ft[0]-3,ft[1]-1],[ft[0]+3.4,ft[1]-1],[ft[0]+4,ft[1]+2.6],[ft[0]-3,ft[1]+2.6]]);fst(x,shade('#3a3430',k),.7);x.strokeStyle='#000';x.lineWidth=.5;x.beginPath();x.moveTo(ft[0]+.4,ft[1]);x.lineTo(ft[0]+.4,ft[1]+2.6);x.stroke()};
 leg([-18,-30+y0],F.leg2,.72,false);leg([12,-30+y0],F.leg,.72,true);
 // corpo de pelagem densa
 furEll(x,-6,-38+y0,24,11,20,.1,-.04);fst(x,rg(x,-8,-44+y0,26,[C[0],C[1],C[2]]),1.3);
 x.strokeStyle='rgba(120,110,95,.45)';x.lineWidth=.7;for(let i=0;i<12;i++){const px=-26+i*4,py=-38+y0+Math.sin(i)*3;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+1,py+3,px-1,py+6);x.stroke()}
 // armadura de placas com runas
 pth(x,[[-14,-49+y0],[6,-50+y0],[10,-38+y0],[-12,-36+y0]]);fst(x,lg(x,-14,0,10,0,[ME[2],ME[0],ME[1]]),1);
 x.strokeStyle=GO;x.lineWidth=.8;x.beginPath();x.moveTo(-6,-47+y0);x.lineTo(-6,-40+y0);x.moveTo(-6,-47+y0);x.lineTo(-3,-44+y0);x.moveTo(0,-47+y0);x.lineTo(0,-40+y0);x.moveTo(0,-44+y0);x.lineTo(3,-47+y0);x.moveTo(0,-44+y0);x.lineTo(3,-41+y0);x.stroke();
 pth(x,[[-14,-38+y0],[10,-38+y0],[10,-35+y0],[-14,-35+y0]]);fst(x,tc,.6);
 leg([-12,-30+y0],F.leg,1,false);leg([16,-31+y0],F.leg2,1,true);
 // pescoço e cabeça
 x.save();x.translate(16+(at===2?5:0),-48+y0);x.rotate(at===2?.35:at===1?-.2:0);
 furEll(x,0,4,8,10,10,.12,.2);fst(x,rg(x,-1,2,10,[C[0],C[1],C[2]]),1.1);
 x.translate(6,-6);pth(x,[[-6,-4],[4,-6],[12,-1],[13,4],[8,6],[-4,4]]);fst(x,lg(x,0,-6,0,6,[C[0],C[1]]),1.1);
 // barbicha
 pth(x,[[6,5],[10,5],[8,13],[6,10]]);fst(x,C[1],.6);
 ell(x,12,0,1,.8);x.fillStyle='#3a2a2a';x.fill();ell(x,3,-2,1.6,1.1);x.fillStyle='#ffd23a';x.fill();x.fillStyle='#111';x.fillRect(2.4,-2.4,1.4,.8);
 pth(x,[[-4,-4],[-9,-2],[-4,-1]]);fst(x,C[1],.7);
 // chifres curvos grandes
 x.strokeStyle=OL;x.lineWidth=5.2;x.lineCap='round';x.beginPath();x.moveTo(-1,-5);x.bezierCurveTo(-6,-16,-18,-14,-16,-4);x.bezierCurveTo(-15,2,-9,2,-10,-3);x.stroke();
 x.strokeStyle=lg(x,-16,-14,0,0,['#f2e8d0','#b8a888','#7a6a4a']);x.lineWidth=3.8;x.stroke();
 x.strokeStyle='rgba(90,70,40,.6)';x.lineWidth=.6;for(let i=0;i<5;i++){const t=i/5;x.beginPath();x.arc(-8-t*6,-11+t*6,1.8,0,Math.PI);x.stroke()}
 x.restore();
 // faíscas de raio
 x.strokeStyle='rgba(150,200,255,.95)';x.lineWidth=1;const zz=(px,py)=>{x.beginPath();x.moveTo(px,py);x.lineTo(px+3,py+3);x.lineTo(px+1,py+4);x.lineTo(px+4,py+8);x.stroke()};zz(-30,-58+y0);zz(26,-62+y0);if(at)zz(32,-40+y0)}

// ---------- Gullinbursti ----------
function drawJavali(x,F,tc){const C=['#ffe58a','#e0b33a','#8a6410'],y0=-F.bob,at=F.atk,ch=at===2?6:0;
 const leg=(hip,sw,k)=>{const kn=[hip[0]+sw*4,hip[1]+9],ft=[hip[0]+sw*6,-3];limb(x,hip,kn,6.6,4.6,OL,0);limb(x,kn,ft,4.6,3.6,OL,0);limb(x,hip,kn,5.8,3.8,lg(x,hip[0]-6,0,hip[0]+6,0,[shade(C[2],k),shade(C[1],k),shade(C[0],k)]),0);limb(x,kn,ft,3.8,2.8,shade(C[1],k),0);
  pth(x,[[ft[0]-3,ft[1]-1],[ft[0]+4,ft[1]-1],[ft[0]+4.6,ft[1]+2.6],[ft[0]-3,ft[1]+2.6]]);fst(x,shade('#5a3a10',k),.6)};
 leg([-18+ch,-24+y0],F.leg2,.72);leg([10+ch,-24+y0],F.leg,.72);
 x.save();x.translate(ch,0);
 // corpo robusto
 pth(x,[[-30,-28+y0],[-30,-40+y0,-20,-46+y0],[-2,-48+y0],[12,-48+y0,22,-42+y0],[26,-32+y0],[22,-22+y0],[0,-20+y0],[-22,-20+y0]]);fst(x,rg(x,-6,-38+y0,30,[C[0],C[1],C[2]]),1.3);
 // cerdas brilhantes na crista
 for(let i=0;i<12;i++){const t=i/11,px=-24+t*40,py=-46+y0-Math.sin(t*Math.PI)*3;pth(x,[[px-2.2,py+2],[px+(i%2?1:-1),py-7-Math.sin(t*Math.PI)*3],[px+2.2,py+2]]);fst(x,lg(x,px,py-8,px,py+2,['#fff8c8','#ffd23a','#c08a10']),.5)}
 x.strokeStyle='rgba(255,255,220,.75)';x.lineWidth=1;x.beginPath();x.moveTo(-20,-40+y0);x.quadraticCurveTo(-4,-44+y0,12,-41+y0);x.stroke();
 x.strokeStyle='rgba(120,80,10,.4)';x.lineWidth=.6;for(let i=0;i<10;i++){const px=-24+i*5,py=-34+y0+Math.sin(i*1.7)*3;x.beginPath();x.moveTo(px,py);x.lineTo(px+2,py+4);x.stroke()}
 pth(x,[[-14,-26+y0],[8,-26+y0],[8,-23+y0],[-14,-23+y0]]);fst(x,tc,.6);
 // cabeça e focinho
 x.save();x.translate(24,-34+y0);x.rotate(at===2?.18:0);pth(x,[[-6,-12],[6,-10],[14,-4],[16,2],[12,6],[-2,8],[-6,4]]);fst(x,rg(x,2,-4,14,[C[0],C[1],C[2]]),1.2);
 ell(x,15.5,0,2.6,3.2);fst(x,'#c88a50',.8);ell(x,15.2,-.8,.6,.8);x.fillStyle='#3a1a08';x.fill();ell(x,15.6,1.2,.6,.8);x.fill();
 pth(x,[[-2,-11],[-4,-18],[2,-11]]);fst(x,C[1],.8);
 ell(x,6,-5,1.7,1.2);x.fillStyle=at?'#ff3a1a':'#2a1608';x.fill();x.strokeStyle='#4a2a08';x.lineWidth=1.1;x.beginPath();x.moveTo(3.4,-7.6);x.lineTo(9,-6.4);x.stroke();
 // presas afiadas
 pth(x,[[10,4],[14,-2],[16,-6],[13,1],[11,6]]);fst(x,lg(x,10,6,16,-6,['#e8e0c8','#ffffff']),.8);
 x.strokeStyle='#5a2a10';x.lineWidth=.8;x.beginPath();x.moveTo(4,5);x.lineTo(12,5);x.stroke();x.restore();
 x.restore();
 leg([-12+ch,-24+y0],F.leg,1);leg([16+ch,-24+y0],F.leg2,1);
 // brilho dourado
 x.fillStyle='rgba(255,250,200,.95)';[[-14,-50],[6,-54],[22,-48]].forEach(([a,b])=>{x.beginPath();x.moveTo(a+ch,b+y0-3);x.lineTo(a+ch+1,b+y0);x.lineTo(a+ch,b+y0+3);x.lineTo(a+ch-1,b+y0);x.fill();x.beginPath();x.moveTo(a+ch-3,b+y0);x.lineTo(a+ch,b+y0+1);x.lineTo(a+ch+3,b+y0);x.lineTo(a+ch,b+y0-1);x.fill()})}

// ---------- Einheri ----------
function drawEinheri(x,F,tc){const SP=['#e8f6ff','#9ad0f0','#4a86b8'],ST='#c8dcec',STD='#5a7a98',y0=-F.bob,at=F.atk;
 // brilho espectral
 x.save();if('filter' in x)x.filter='blur(3px)';x.fillStyle='rgba(150,210,255,.3)';x.beginPath();x.ellipse(0,-34+y0,16,30,0,0,7);x.fill();x.restore();
 const leg=(hip,sw,back)=>{const k=back?.78:1,kn=[hip[0]+sw*3,hip[1]+11],ft=[hip[0]+sw*5,-3];limb(x,hip,kn,4.4,3.6,lg(x,hip[0]-4,0,hip[0]+4,0,[shade(SP[2],k),shade(SP[1],k),shade(SP[0],k)]),.9);limb(x,kn,ft,3.6,3,shade(STD,k*1.3),.9);
  for(let i=0;i<3;i++){x.strokeStyle='rgba(30,60,90,.5)';x.lineWidth=.5;x.beginPath();x.moveTo(kn[0]-3,kn[1]+3+i*2.5);x.lineTo(kn[0]+3,kn[1]+3+i*2.5);x.stroke()}
  pth(x,[[ft[0]-3,ft[1]-1.5],[ft[0]+5,ft[1]-1.5],[ft[0]+6,ft[1]+2.5],[ft[0]-3,ft[1]+2.5]]);fst(x,shade('#3a4a5a',k),.7)};
 x.save();x.globalAlpha=.92;
 leg([-4,-26+y0],F.leg2,true);leg([4,-26+y0],F.leg,false);
 // cota de malha
 const ty=-28+y0;pth(x,[[-9,ty+4],[-11,ty-14],[-9,ty-24],[9,ty-24],[11,ty-14],[9,ty+4]]);fst(x,lg(x,-11,0,11,0,[STD,ST,SP[0],ST]),1.1);
 x.strokeStyle='rgba(30,60,90,.5)';x.lineWidth=.5;for(let r=0;r<6;r++)for(let i=0;i<6;i++){x.beginPath();x.arc(-8+i*3+(r%2)*1.5,ty+2-r*3,1.2,0,Math.PI);x.stroke()}
 pth(x,[[-10,ty-2],[10,ty-2],[10,ty+1],[-10,ty+1]]);fst(x,'#5a3a20',.6);ell(x,0,ty-.5,1.8,1.8);fst(x,'#c8d8e8',.5);
 // escudo redondo com a cor do time
 limb(x,[-9,ty-22],[-13,ty-12],3,2.6,SP[2],.8);
 x.save();x.translate(-14,ty-10);ell(x,0,0,9,10);fst(x,rg(x,-1,-2,11,[shade(tc,1.4),tc,shade(tc,.6)]),1.1);x.strokeStyle=ST;x.lineWidth=1.4;x.beginPath();x.ellipse(0,0,9,10,0,0,7);x.stroke();
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=.9;x.beginPath();x.moveTo(-6,-6);x.lineTo(6,6);x.moveTo(6,-6);x.lineTo(-6,6);x.stroke();ell(x,0,0,2.6,2.8);fst(x,lg(x,-2,-2,2,2,['#ffffff','#8aa4bc']),.6);x.restore();
 // machado
 const grip=at===1?[8,ty-30]:at===2?[22,ty-10]:[14,ty-12],ang=at===1?-1.9:at===2?.4:-1.1;
 x.save();x.translate(grip[0],grip[1]);x.rotate(ang);limb(x,[-6,0],[22,0],1.3,1.3,lg(x,0,-1,0,1,['#6a4e2a','#9a7a4a']),.6);x.translate(20,0);
 pth(x,[[0,-1],[4,-8],[10,-10],[8,0],[10,10],[4,8],[0,1]]);fst(x,lg(x,0,-10,10,10,['#ffffff','#b8cce0','#5a7a98']),.9);
 x.strokeStyle='rgba(120,200,255,.8)';x.lineWidth=.6;x.beginPath();x.moveTo(5,-5);x.lineTo(6,-1);x.lineTo(5,3);x.stroke();x.restore();
 limb(x,[9,ty-22],[(9+grip[0])/2+3,(ty-22+grip[1])/2+3],3,2.6,SP[1],.8);limb(x,[(9+grip[0])/2+3,(ty-22+grip[1])/2+3],grip,2.6,2.4,SP[0],.8);ell(x,grip[0],grip[1],2.8,2.6);fst(x,SP[0],.7);
 // cabeça: elmo com protetor nasal, barba e runas
 x.save();x.translate(1,ty-31);ell(x,0,0,5.8,6.4);fst(x,rg(x,-1,-1,7,['#ffffff',SP[0],SP[1]]),1);
 pth(x,[[-6.4,0],[-6,-6],[0,-9.4],[6,-6],[6.4,0],[1,-1],[1,4],[-1,4],[-1,-1]]);fst(x,lg(x,-6,-9,6,0,['#ffffff',ST,STD]),1);
 x.strokeStyle='rgba(120,200,255,.95)';x.lineWidth=.6;x.beginPath();x.moveTo(-3,-6);x.lineTo(-3,-3);x.moveTo(-3,-6);x.lineTo(-1.6,-4.6);x.moveTo(3,-6);x.lineTo(3,-3);x.moveTo(1.6,-6);x.lineTo(4.4,-3.4);x.stroke();
 const g=x.createRadialGradient(3,1,0,3,1,3);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#8ae0ff');g.addColorStop(1,'rgba(138,224,255,0)');x.fillStyle=g;x.beginPath();x.arc(3,1,3,0,7);x.fill();
 pth(x,[[-5,3],[5,3],[4,10],[1,13],[-2,10],[-5,8]]);fst(x,lg(x,0,3,0,13,['#ffffff','#bfe4f8','#7ab8e0']),.6);x.strokeStyle='rgba(80,140,190,.5)';x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-3+i*2.4,5);x.lineTo(-3+i*2.2,10);x.stroke()}
 x.restore();x.restore()}

// disco solar asteca pequeno (adorno)
function sunDisc(x,px,py,r){x.save();x.translate(px,py);x.fillStyle='#e0b33a';for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4);x.beginPath();x.moveTo(-r*.35,-r*.8);x.lineTo(0,-r*1.35);x.lineTo(r*.35,-r*.8);x.fill();x.restore()}ell(x,0,0,r,r);fst(x,rg(x,0,0,r,['#fff0a0','#e0b33a','#9a6a10']),.6);ell(x,0,0,r*.45,r*.45);fst(x,'#2fb0a0',.4);x.restore()}

// ---------- Águia Solar ----------
function drawAguia(x,F,tc){const y0=-8-F.bob*2,at=F.atk,fl=at===1?-.5:at===2?.3:F.walk?Math.sin(F.ph)*.4:.15;const CW=['#c88a2a','#6a3e10','#f2c45a','#ffe08a','#e8b04a'];
 featherWing(x,-2,-46+y0,-.6+fl,1.05,.75,CW);x.save();x.translate(6,-48+y0);x.scale(-1,1);featherWing(x,0,0,-.6+fl,1.05,.9,CW);x.restore();
 // cauda com penas turquesa
 x.save();x.translate(-8,-34+y0);for(let i=0;i<5;i++){x.save();x.rotate(.5+i*.14);pth(x,[[0,-2.4],[14,-3],[18,0],[14,3],[0,2.4]]);fst(x,lg(x,0,0,18,0,['#a86a20','#e8b04a']),.5);ell(x,15,0,2.2,1.6);fst(x,'#2fb0a0',.4);x.restore()}x.restore();
 ell(x,0,-40+y0,10,12,.2);fst(x,rg(x,-2,-44+y0,13,['#ffe08a','#d29a3a','#7a4a14']),1.2);
 for(let r=0;r<3;r++)for(let i=0;i<3;i++){x.beginPath();x.arc(-3+i*3.4+(r%2)*1.7,-44+r*4+y0,1.8,0,Math.PI);x.strokeStyle='rgba(120,70,10,.55)';x.lineWidth=.5;x.stroke()}
 sunDisc(x,1,-38+y0,4);
 x.strokeStyle='#e0b33a';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(-2,-28+y0);x.lineTo(-3,-22+y0);x.moveTo(3,-28+y0);x.lineTo(4,-22+y0);x.stroke();
 pth(x,[[-6,-32+y0],[6,-34+y0],[6,-31+y0],[-6,-29+y0]]);fst(x,tc,.5);
 x.save();x.translate(8,-55+y0);ell(x,0,0,6.6,6);fst(x,rg(x,-1,-1,7,['#ffffff','#f4ead2','#c8a870']),1.1);
 x.fillStyle='#d29a3a';for(let i=0;i<4;i++){x.beginPath();x.moveTo(-5+i*1.4,-3+i*1.4);x.lineTo(-11-i,-2+i*2.4);x.lineTo(-4+i*1.4,0+i*1.4);x.fill()}
 const op=at===2?.45:0;x.save();x.rotate(-op*.3);pth(x,[[4,-3],[11,-3,14,2],[11,1.6],[5,2]]);fst(x,lg(x,4,-3,14,2,['#ffe28a','#f2c03a','#b8860b']),.9);x.restore();if(op){x.save();x.rotate(op*.6);pth(x,[[5,2],[11,3],[6,4.4]]);fst(x,'#d9a520',.7);x.restore()}
 ell(x,2.6,-1.6,1.7,1.4);x.fillStyle='#ffae1a';x.fill();ell(x,3,-1.6,.7,1);x.fillStyle='#120a04';x.fill();x.strokeStyle='#3a2410';x.lineWidth=1.2;x.beginPath();x.moveTo(-.8,-4);x.lineTo(6,-3);x.stroke();
 x.fillStyle='#2fb0a0';x.fillRect(-3,-6.4,6,1.4);x.restore()}

// ---------- Guerreiro Serpente ----------
function drawGserpente(x,F,tc){const SC=['#7fd09a','#2f8a5a','#14422a','#0c2a1a','#d8eaa0'],SK='#b07a52',GO='#e0b33a',y0=-F.bob,at=F.atk;
 const leg=(hip,sw,back)=>{const k=back?.78:1,kn=[hip[0]+sw*3,hip[1]+11],ft=[hip[0]+sw*5,-3];limb(x,hip,kn,4.4,3.6,lg(x,hip[0]-4,0,hip[0]+4,0,[shade(SC[2],k),shade(SC[1],k),shade(SC[0],k)]),.9);limb(x,kn,ft,3.6,3,shade(SK,k),.9);
  pth(x,[[kn[0]-4,kn[1]-1],[kn[0]+4,kn[1]-1],[kn[0]+3,kn[1]+3],[kn[0]-3,kn[1]+3]]);fst(x,GO,.6);pth(x,[[ft[0]-3,ft[1]-1.5],[ft[0]+5,ft[1]-1.5],[ft[0]+6,ft[1]+2.5],[ft[0]-3,ft[1]+2.5]]);fst(x,shade('#7a5a30',k),.7)};
 leg([-4,-28+y0],F.leg2,true);leg([4,-28+y0],F.leg,false);
 // tanga com franja
 pth(x,[[-8,-34+y0],[8,-34+y0],[6,-22+y0],[0,-20+y0],[-6,-22+y0]]);fst(x,lg(x,0,-34,0,-20,['#c0392b','#7a1a12']),.8);x.fillStyle=GO;x.fillRect(-8,-35+y0,16,2.4);
 // tronco com armadura de escamas
 const ty=-34+y0;pth(x,[[-8,ty],[-10,ty-14],[-8,ty-24],[8,ty-24],[10,ty-14],[8,ty]]);fst(x,rg(x,-2,ty-14,15,[SC[0],SC[1],SC[2]]),1.1);
 x.strokeStyle='rgba(10,40,20,.5)';x.lineWidth=.5;for(let r=0;r<6;r++)for(let i=0;i<5;i++){x.beginPath();x.arc(-6+i*3+(r%2)*1.5,ty-2-r*3.4,1.5,0,Math.PI);x.stroke()}
 // peitoral de jade e ouro
 pth(x,[[-6,ty-22],[6,ty-22],[5,ty-15],[0,ty-13],[-5,ty-15]]);fst(x,GO,.7);ell(x,0,ty-17,2.2,2.2);fst(x,'#2fd0a0',.5);
 // escudo chimalli com penas
 limb(x,[-8,ty-22],[-12,ty-12],2.8,2.4,SK,.8);
 x.save();x.translate(-13,ty-10);for(let i=0;i<7;i++){x.save();x.rotate(Math.PI*.35+i*.18);pth(x,[[7,-1.4],[13,-2],[15,0],[13,2],[7,1.4]]);fst(x,i%2?'#2fb06a':'#e04a2a',.4);x.restore()}
 ell(x,0,0,8,8.6);fst(x,rg(x,-1,-2,9,[shade(tc,1.35),tc,shade(tc,.6)]),1.1);x.strokeStyle=GO;x.lineWidth=1.2;x.beginPath();x.ellipse(0,0,8,8.6,0,0,7);x.stroke();
 x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=.8;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-6,-3+i*3);x.lineTo(6,-3+i*3);x.stroke()}x.restore();
 // macuahuitl (clava com lâminas de obsidiana)
 const grip=at===1?[6,ty-30]:at===2?[22,ty-10]:[14,ty-12],ang=at===1?-1.9:at===2?.4:-1.1;
 x.save();x.translate(grip[0],grip[1]);x.rotate(ang);pth(x,[[-4,-2],[30,-3.4],[32,0],[30,3.4],[-4,2]]);fst(x,lg(x,0,-3,0,3,['#a87a4a','#7a5430','#4a3218']),.9);
 for(let i=0;i<6;i++){const px=6+i*4.4;pth(x,[[px-1.6,-3],[px,-7],[px+1.6,-3]]);fst(x,lg(x,px,-7,px,-3,['#6a6a8a','#1a1a24']),.4);pth(x,[[px-1.6,3],[px,7],[px+1.6,3]]);fst(x,lg(x,px,7,px,3,['#6a6a8a','#1a1a24']),.4)}x.restore();
 limb(x,[8,ty-22],[(8+grip[0])/2+3,(ty-22+grip[1])/2+3],2.8,2.4,SK,.8);limb(x,[(8+grip[0])/2+3,(ty-22+grip[1])/2+3],grip,2.4,2.2,SK,.8);ell(x,grip[0],grip[1],2.6,2.4);fst(x,SK,.7);
 x.fillStyle=GO;ell(x,(8+grip[0])/2+3,(ty-22+grip[1])/2+3,2.8,1.6);x.fill();
 // cabeça dentro da máscara de serpente com cocar de quetzal
 x.save();x.translate(1,ty-31);
 for(let i=0;i<7;i++){const a=-Math.PI*.9+i*.22;x.save();x.rotate(a);pth(x,[[6,-1.6],[16,-2.6],[20,0],[16,2.6],[6,1.6]]);fst(x,lg(x,6,0,20,0,[i%3===0?'#e04a2a':'#2fb06a',i%3===0?'#ff9a3a':'#1f6a3a']),.5);x.restore()}
 ell(x,0,0,5.4,6);fst(x,rg(x,-1,-1,6,['#d8a07a',SK,'#7a4a2a']),1);
 pth(x,[[-7,-2],[-6,-8],[2,-10],[10,-6],[12,-2],[8,-3],[-2,-4]]);fst(x,lg(x,-7,-10,12,-2,[SC[0],SC[1],SC[2]]),1);
 x.fillStyle='#fff';x.beginPath();x.moveTo(6,-3);x.lineTo(6.8,0);x.lineTo(7.6,-3);x.moveTo(9,-2.6);x.lineTo(9.6,0);x.lineTo(10.2,-2.6);x.fill();ell(x,4,-6.4,1.2,.9);x.fillStyle='#ffd23a';x.fill();
 pth(x,[[-4,3],[6,3],[5,4.6],[-3,4.6]]);fst(x,lg(x,-4,3,6,5,['#7a5a30',SC[1]]),.4);
 ell(x,2.6,.4,1,.7);x.fillStyle='#1a1008';x.fill();x.strokeStyle='#1a1008';x.lineWidth=.8;x.beginPath();x.moveTo(.6,-1);x.lineTo(4.4,-.6);x.stroke();
 ell(x,-4.8,1,1.2,1.2);fst(x,GO,.4);x.restore()}

// ---------- Xiuhcóatl ----------
function drawXiuhcoatl(x,F,tc){const C=['#7ae8f0','#1f9ab0','#0f4a62','#0a2a3a','#ffd060'],y0=-F.bob*.5,ph=F.walk?F.ph:0,at=F.atk;
 const pts=[];for(let i=0;i<=30;i++){const t=i/30;pts.push([-34+t*44+Math.sin(t*9+ph)*3,-10-Math.sin(t*Math.PI*1.4)*14*t-t*t*30+y0*t])}
 const flm=(px,py,s,a)=>{x.save();x.translate(px,py);x.rotate(a||0);x.scale(s,s);pth(x,[[-4,0],[-5,-6,-1,-9],[0,-15],[1,-9,5,-6],[4,0]]);fst(x,lg(x,0,-15,0,0,['#fff3a0','#ffa020','#e8401a']),0);x.restore()};
 // chamas da cauda
 flm(pts[0][0]-3,pts[0][1]+2,1,-1.3);flm(pts[1][0]-1,pts[1][1]-2,.8,-1);
 scaleTube(x,pts,3,8,C,true);
 // crista de chamas ao longo do dorso
 for(let i=3;i<28;i+=3){const p=pts[i],q=pts[i+1],a=Math.atan2(q[1]-p[1],q[0]-p[0]);const r=3+5*i/30;flm(p[0]+Math.cos(a-Math.PI/2)*r,p[1]+Math.sin(a-Math.PI/2)*r,.55+.3*i/30,a+(F.walk?Math.sin(ph+i)*.15:0))}
 // anéis dourados
 for(let i=6;i<28;i+=6){const p=pts[i],q=pts[i+1],a=Math.atan2(q[1]-p[1],q[0]-p[0]),r=3+5*i/30;x.save();x.translate(p[0],p[1]);x.rotate(a);x.strokeStyle='#e0b33a';x.lineWidth=1.6;x.beginPath();x.moveTo(0,-r);x.lineTo(0,r);x.stroke();x.restore()}
 const pm=pts[16];ell(x,pm[0],pm[1]+3,2.4,1.6);fst(x,tc,.5);
 // cabeça com focinho recurvado
 const hp=pts[30];x.save();x.translate(hp[0]+2,hp[1]);x.rotate(at===2?.3:-.1);x.scale(1.5,1.5);
 x.save();x.rotate((at===2?.55:.15)*.9);pth(x,[[-3,1],[9,1.5],[11,3],[-2,4.5]]);fst(x,shade(C[2],1.2),.8);x.restore();
 pth(x,[[-5,-3],[1,-5.5,6,-5],[11,-2.5],[12.5,0],[11,1.5],[2,2],[-4,2.5]]);fst(x,lg(x,0,-6,0,2,[C[0],C[1],C[2]]),1);
 x.strokeStyle='#e0b33a';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(9,-3);x.quadraticCurveTo(12,-9,8,-11);x.stroke();
 ell(x,4,-2.6,1.7,1.3);x.fillStyle='#ffcf2a';x.fill();ell(x,4.3,-2.6,.4,1.1);x.fillStyle='#000';x.fill();
 for(let i=0;i<3;i++){x.save();x.translate(-3+i*2,-5);x.rotate(-.6+i*.3);pth(x,[[-1,0],[0,-6],[1,0]]);fst(x,i%2?'#ffa020':'#ffe066',.3);x.restore()}
 if(at===2){const g=x.createLinearGradient(12,1,32,4);g.addColorStop(0,'rgba(255,240,140,.95)');g.addColorStop(.5,'rgba(80,220,255,.8)');g.addColorStop(1,'rgba(30,140,220,0)');x.fillStyle=g;x.beginPath();x.moveTo(12,0);x.quadraticCurveTo(22,-6,32,-2);x.quadraticCurveTo(24,4,32,10);x.quadraticCurveTo(22,6,12,3);x.fill()}
 x.restore()}

// ---------- Serpente Emplumada ----------
function drawSerpenteE(x,F,tc){const C=['#8af0a8','#1f9a5a','#0f4a2a','#0a2a18','#f2e8a0'],y0=-F.bob*.5,ph=F.walk?F.ph:0,at=F.atk;
 const pts=[];for(let i=0;i<=36;i++){const t=i/36,th=Math.PI*.1+t*Math.PI*2;if(t<.6){const tt=t/.6,thh=Math.PI*.2+tt*Math.PI*1.9;pts.push([-6+Math.cos(thh)*(22-tt*6),-15+Math.sin(thh)*(8-tt*2)])}else{const tt=(t-.6)/.4;pts.push([-6+Math.cos(Math.PI*2.1)*16+tt*14+Math.sin(ph+tt*3)*1.5,-17-tt*40+y0*tt])}}
 scaleTube(x,pts,2.4,8,C,true);
 // penas ao longo do corpo
 const fc=['#2fd08a','#e04a2a','#2fb0d0','#e0b33a'];for(let i=4;i<34;i+=3){const p=pts[i],q=pts[i+1],a=Math.atan2(q[1]-p[1],q[0]-p[0]),r=2.4+5.6*i/36;x.save();x.translate(p[0],p[1]);x.rotate(a-Math.PI/2-.4+(F.walk?Math.sin(ph+i)*.12:0));pth(x,[[0,-1.6],[r+6,-2.2],[r+9,0],[r+6,2.2],[0,1.6]]);fst(x,lg(x,0,0,r+9,0,[fc[i%4],shade(fc[i%4],.6)]),.4);x.restore()}
 // asas emplumadas pequenas
 const hp=pts[36];const w=(s)=>{x.save();x.translate(hp[0]-6,hp[1]+12);x.scale(s,1);for(let i=0;i<6;i++){x.save();x.rotate(-1.9+i*.22);pth(x,[[0,-2],[14+i,-3],[18+i,0],[14+i,3],[0,2]]);fst(x,lg(x,0,0,18+i,0,[fc[i%4],shade(fc[(i+1)%4],.7)]),.45);x.restore()}x.restore()};w(1);w(-1);
 // cabeça com coroa de penas
 x.save();x.translate(hp[0]+1,hp[1]);for(let i=0;i<9;i++){x.save();x.rotate(-Math.PI*.95+i*.21);pth(x,[[5,-1.6],[14,-2.4],[18,0],[14,2.4],[5,1.6]]);fst(x,lg(x,5,0,18,0,[fc[i%4],shade(fc[i%4],.65)]),.45);ell(x,15.5,0,1.6,1.1);fst(x,'#e0b33a',.3);x.restore()}x.restore();
 snakeHead(x,[hp[0]+2,hp[1]],at===2?.3:-.1,1.5,at===2?.55:.2,C,'#ffcf2a');
 const pm=pts[30];ell(x,pm[0]+3,pm[1],2.2,1.6);fst(x,tc,.5)}

// ---------- Borboleta de Obsidiana ----------
function drawBorboleta(x,F,tc){const y0=-18-F.bob*2,at=F.atk,fl=F.walk?Math.abs(Math.sin(F.ph))*.5:at?.6:.15;
 const wing=(s,k)=>{x.save();x.translate(0,-40+y0);x.scale(s*(1-fl*.45),1);
  pth(x,[[0,-2],[8,-22],[22,-30],[34,-24],[30,-14],[36,-10],[26,-2],[14,2]]);fst(x,lg(x,0,-30,34,0,[shade('#3a2a4a',k),shade('#14101c',k),shade('#2a1a30',k)]),1.1);
  pth(x,[[2,2],[16,4],[26,10],[24,22],[14,24],[6,14]]);fst(x,lg(x,0,2,26,24,[shade('#2a1a30',k),shade('#14101c',k)]),1.1);
  x.fillStyle=shade('#e6197a',k);[[18,-18,5,3],[26,-14,3,2],[14,12,4,3]].forEach(([a,b,rx,ry])=>{x.beginPath();x.ellipse(a,b,rx,ry,.4,0,7);x.fill()});
  x.strokeStyle=shade('#c01a4a',k);x.lineWidth=.8;x.beginPath();x.moveTo(2,-2);x.quadraticCurveTo(14,-14,30,-22);x.moveTo(4,0);x.quadraticCurveTo(18,-6,32,-12);x.moveTo(4,4);x.quadraticCurveTo(14,10,22,20);x.stroke();
  // lâminas de obsidiana na borda
  x.fillStyle=shade('#5a5a7a',k);[[22,-30],[34,-24],[36,-10],[26,10],[24,22]].forEach(([a,b])=>{x.beginPath();x.moveTo(a,b);x.lineTo(a+3,b-4);x.lineTo(a+4,b+1);x.fill();x.strokeStyle='rgba(220,220,255,.6)';x.lineWidth=.4;x.stroke()});
  x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1;x.beginPath();x.moveTo(8,-20);x.lineTo(20,-27);x.stroke();x.restore()};
 wing(-1,.75);
 // corpo e cabeça
 ell(x,0,-36+y0,2.8,10);fst(x,lg(x,-3,0,3,0,['#2a1a30','#5a3a6a','#14101c']),1);
 for(let i=0;i<4;i++){x.strokeStyle='rgba(230,25,122,.6)';x.lineWidth=.6;x.beginPath();x.moveTo(-2.4,-32+i*3+y0);x.lineTo(2.4,-32+i*3+y0);x.stroke()}
 ell(x,0,-48+y0,3.4,3.2);fst(x,rg(x,0,-48+y0,4,['#e8e0f0','#8a7a9a','#3a2a4a']),.9);
 ell(x,-1.2,-48.4+y0,.9,.9);x.fillStyle='#ff2a7a';x.fill();ell(x,1.2,-48.4+y0,.9,.9);x.fill();
 x.strokeStyle='#14101c';x.lineWidth=.8;x.beginPath();x.moveTo(-1,-51+y0);x.quadraticCurveTo(-4,-57+y0,-6,-57+y0);x.moveTo(1,-51+y0);x.quadraticCurveTo(4,-57+y0,6,-57+y0);x.stroke();
 ell(x,0,-32+y0,1.6,1.6);fst(x,tc,.4);
 wing(1,1);
 // partículas de cura/obsidiana
 for(let i=0;i<5;i++){const a=i*1.3+(F.walk?F.ph:0),px=Math.cos(a)*24,py=-36+y0+Math.sin(a)*14;x.fillStyle=i%2?'rgba(230,25,122,.8)':'rgba(200,190,255,.8)';x.beginPath();x.moveTo(px,py-2);x.lineTo(px+1,py);x.lineTo(px,py+2);x.lineTo(px-1,py);x.fill()}}

// ---------- Ahuízotl ----------
function drawAhuizotl(x,F,tc){const C=['#5a8ad8','#1f4a8a','#0c2248'],y0=-F.bob,at=F.atk,ph=F.walk?F.ph:0;
 // cauda longa com mão na ponta
 const tp=[];for(let i=0;i<=12;i++){const t=i/12;tp.push([-24-t*14+Math.sin(ph+t*4)*2*t,-34+y0-t*24+Math.sin(t*3.4)*6-(at===2?t*t*8:0)])}
 for(let i=0;i<tp.length;i++){const r=4-i*.22;ell(x,tp[i][0],tp[i][1],r,r);fst(x,rg(x,tp[i][0],tp[i][1]-r*.3,r*1.2,C),i%4?0:.6)}
 const th=tp[12];x.save();x.translate(th[0],th[1]);x.rotate(at===2?.6:-.4);pth(x,[[-3,-2],[3,-3],[5,0],[3,3],[-3,2]]);fst(x,'#c8a088',.8);
 x.strokeStyle='#c8a088';x.lineWidth=1.6;x.lineCap='round';for(let i=0;i<4;i++){x.beginPath();x.moveTo(4,-2+i*1.4);x.lineTo(8,-4+i*2.4);x.stroke()}x.strokeStyle=OL;x.lineWidth=.4;x.stroke();x.restore();
 const leg=(hip,sw,k,front)=>{const kn=[hip[0]+(front?2:-2)+sw*4,hip[1]+9],pw=[hip[0]+sw*6,-3];limb(x,hip,kn,5.6,3.8,OL,0);limb(x,kn,pw,3.8,3,OL,0);limb(x,hip,kn,4.8,3,lg(x,hip[0]-5,0,hip[0]+5,0,[shade(C[2],k),shade(C[1],k),shade(C[0],k)]),0);limb(x,kn,pw,3,2.4,shade(C[1],k),0);
  ell(x,pw[0]+1.6,pw[1]+1,3.8,2.2);fst(x,shade(C[1],k),.8);x.fillStyle='rgba(120,200,255,.7)';x.beginPath();x.moveTo(pw[0]-1,pw[1]+1);x.lineTo(pw[0]+5,pw[1]+1);x.lineTo(pw[0]+2,pw[1]-3);x.fill()};
 leg([-16,-24+y0],F.leg2,.72,false);leg([10,-24+y0],F.leg,.72,true);
 pth(x,[[-26,-28+y0],[-24,-38+y0,-12,-42+y0],[2,-40+y0],[14,-42+y0,20,-36+y0],[20,-26+y0],[6,-21+y0],[-18,-22+y0]]);fst(x,rg(x,-6,-36+y0,26,C),1.2);
 x.strokeStyle='rgba(140,200,255,.45)';x.lineWidth=.6;for(let i=0;i<8;i++){x.beginPath();x.moveTo(-20+i*5,-38+y0);x.quadraticCurveTo(-19+i*5,-34+y0,-21+i*5,-30+y0);x.stroke()}
 pth(x,[[-12,-26+y0],[8,-26+y0],[8,-23+y0],[-12,-23+y0]]);fst(x,tc,.6);
 leg([-10,-24+y0],F.leg,1,false);leg([14,-24+y0],F.leg2,1,true);
 // cabeça de cão aquático com orelhas pontudas
 x.save();x.translate(20+(at===2?4:0),-40+y0);x.rotate(at===2?.2:at===1?-.15:0);
 ell(x,0,0,7,6.4);fst(x,rg(x,-1,-1,8,C),1.1);
 pth(x,[[-4,-4],[-6,-14],[0,-6]]);fst(x,C[1],.8);pth(x,[[1,-5],[3,-14],[6,-4]]);fst(x,C[1],.8);pth(x,[[2,-6],[3,-11],[4.6,-5]]);fst(x,'#3a6ab0',0);
 pth(x,[[3,-2],[14,-1],[15,2],[12,4],[3,4]]);fst(x,lg(x,3,-2,3,4,[C[0],C[1]]),1);ell(x,14.4,-.4,1.3,1);x.fillStyle='#050a14';x.fill();
 const op=at?.4:.1;x.save();x.translate(4,4);x.rotate(op);pth(x,[[0,0],[10,-.5],[9,2.4],[0,2.6]]);fst(x,C[2],.8);x.restore();if(at){pth(x,[[4,3.6],[13,3.4],[12,6],[4,6]]);fst(x,'#5a0a14',0);x.fillStyle='#fff';for(let i=0;i<3;i++){x.beginPath();x.moveTo(6+i*2.4,3.6);x.lineTo(6.8+i*2.4,5.6);x.lineTo(7.6+i*2.4,3.6);x.fill()}}
 const g=x.createRadialGradient(4,-2.4,0,4,-2.4,3);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#5af0ff');g.addColorStop(1,'rgba(90,240,255,0)');x.fillStyle=g;x.beginPath();x.arc(4,-2.4,3,0,7);x.fill();
 x.restore();
 // gotas d'água
 x.fillStyle='rgba(140,210,255,.85)';[[-30,-46],[24,-54],[-6,-50]].forEach(([a,b])=>{x.beginPath();x.moveTo(a,b-3+y0);x.quadraticCurveTo(a+2,b+y0,a,b+1.6+y0);x.quadraticCurveTo(a-2,b+y0,a,b-3+y0);x.fill()})}

// ---------- Jaguar Sombrio ----------
function drawJaguar(x,F,tc){const C=['#5a4a7a','#2a1e3e','#120c1e'],y0=-F.bob+2,at=F.atk;
 lionTail(x,F,y0,C,null);
 lionLegs(x,F,C,y0,true);
 pth(x,[[-30,-28+y0],[-30,-38+y0,-18,-42+y0],[-4,-40+y0],[10,-42+y0,18,-40+y0],[22,-32+y0],[20,-22+y0],[6,-19+y0],[-20,-20+y0]]);fst(x,rg(x,-6,-34+y0,28,C),1.3);
 // rosetas brilhantes
 for(let i=0;i<10;i++){const px=-24+h2(i,5,7)*40,py=-38+h2(i,6,7)*14+y0;x.strokeStyle='rgba(120,230,255,.75)';x.lineWidth=.9;x.beginPath();x.arc(px,py,2.2,0,Math.PI*1.6);x.stroke();x.fillStyle='rgba(180,120,255,.6)';x.beginPath();x.arc(px+.6,py+.4,.8,0,7);x.fill()}
 pth(x,[[-12,-24+y0],[8,-24+y0],[8,-21+y0],[-12,-21+y0]]);fst(x,tc,.6);
 lionLegs(x,F,C,y0,false);
 x.save();x.translate(20+(at===2?4:0),-36+y0);x.rotate(at===2?.15:at===1?-.18:0);
 ell(x,2,0,9,7.6);fst(x,rg(x,1,-2,10,C),1.1);
 pth(x,[[-4,-5],[-5,-11],[0,-6]]);fst(x,C[1],.8);pth(x,[[4,-6],[6,-11],[8,-5]]);fst(x,C[1],.8);
 pth(x,[[6,0],[14,0],[15,3],[12,6],[6,5]]);fst(x,lg(x,6,0,6,6,['#6a5a8a',C[1]]),1);ell(x,14,1,1.2,.9);x.fillStyle='#000';x.fill();
 const op=at?.55:.12;x.save();x.translate(7,5);pth(x,[[0,0],[7,0],[6,2+op*6],[0,2+op*5]]);fst(x,'#3a0a1a',.6);x.fillStyle='#fff';x.beginPath();x.moveTo(5,0);x.lineTo(5.6,3);x.lineTo(6.2,0);x.moveTo(1,0);x.lineTo(1.6,2.8);x.lineTo(2.2,0);x.fill();x.restore();
 const g=x.createRadialGradient(6,-2.4,0,6,-2.4,3.4);g.addColorStop(0,'#ffffff');g.addColorStop(.4,'#b48aff');g.addColorStop(1,'rgba(180,138,255,0)');x.fillStyle=g;x.beginPath();x.arc(6,-2.4,3.4,0,7);x.fill();
 x.strokeStyle='rgba(120,230,255,.7)';x.lineWidth=.7;x.beginPath();x.arc(-1,-1,1.6,0,5);x.stroke();x.restore()}

// ---------- Espectro do Espelho ----------
function drawEspectro(x,F,tc){const D='#14101c',DM='#2a2238',DL='#4a3e60',y0=-F.bob,ph=F.walk?F.ph:0,at=F.atk;
 x.save();if('filter' in x)x.filter='blur(3px)';x.fillStyle='rgba(30,20,50,.45)';for(let i=0;i<5;i++){x.beginPath();x.ellipse(-6+i*3+Math.sin(ph+i)*2,-12-i*8+y0,10-i*.6,6,0,0,7);x.fill()}x.restore();
 // espelhos de obsidiana flutuando
 const mir=(px,py,s)=>{x.save();x.translate(px,py);x.scale(s,s);ell(x,0,0,5.4,6.4);fst(x,lg(x,-5,-6,5,6,['#5a5a7a','#0a0a12','#2a2a3a']),1);x.strokeStyle='#e0b33a';x.lineWidth=1;x.beginPath();x.ellipse(0,0,5.4,6.4,0,0,7);x.stroke();
  x.strokeStyle='rgba(220,220,255,.7)';x.lineWidth=.8;x.beginPath();x.moveTo(-3,-3);x.lineTo(1,-5);x.stroke();x.fillStyle='rgba(255,240,180,.5)';x.beginPath();x.arc(1.6,1.6,1,0,7);x.fill();x.restore()};
 const o=F.walk?Math.sin(ph)*2:0;mir(-24,-58+y0+o,1);mir(24,-62+y0-o,.9);
 x.save();x.translate(0,y0);
 pth(x,[[-12,-50],[12,-52],[16,-30],[14,-14],[10,-4+Math.sin(ph)*2],[6,-12],[2,-2+Math.sin(ph+1)*2],[-2,-12],[-7,-3+Math.sin(ph+2)*2],[-10,-14],[-16,-6+Math.sin(ph+3)*2],[-15,-26]]);fst(x,lg(x,0,-52,0,-2,[DM,D,'rgba(20,16,28,.3)']),1);
 // espelho fumegante no peito
 ell(x,0,-36,5,5.6);fst(x,lg(x,-5,-42,5,-30,['#6a6a8a','#08080e','#2a2a3a']),1);x.strokeStyle='#e0b33a';x.lineWidth=1;x.beginPath();x.ellipse(0,-36,5,5.6,0,0,7);x.stroke();
 x.strokeStyle='rgba(200,200,230,.55)';x.lineWidth=.8;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-2+i*2,-40);x.quadraticCurveTo(-4+i*2,-46,-1+i*2,-50);x.stroke()}
 pth(x,[[-11,-28],[13,-30],[13,-27],[-11,-25]]);fst(x,tc,.5);
 // braços com lâmina de obsidiana
 limb(x,[-10,-46],[-18,-34],3.4,2.6,DM,.9);
 const sh=[10,-46],hand=at===1?[4,-64]:at===2?[24,-34]:[18,-36];limb(x,sh,[(sh[0]+hand[0])/2+3,(sh[1]+hand[1])/2],3.6,3,DM,.9);limb(x,[(sh[0]+hand[0])/2+3,(sh[1]+hand[1])/2],hand,3,2.4,DM,.9);
 x.save();x.translate(hand[0],hand[1]);x.rotate(at===1?-2.4:at===2?.5:-.6);pth(x,[[0,-1.6],[10,-5,22,-4],[25,-1],[12,2,0,2]]);fst(x,lg(x,0,-5,0,2,['#8a8aaa','#1a1a24','#4a4a5a']),.8);x.strokeStyle='rgba(230,230,255,.7)';x.lineWidth=.5;x.beginPath();x.moveTo(3,-1);x.lineTo(20,-3);x.stroke();x.restore();
 // capuz e rosto listrado de Tezcatlipoca
 x.save();x.translate(2,-58);pth(x,[[-10,6],[-9,-6],[-2,-12],[8,-10],[12,-2],[10,8]]);fst(x,lg(x,-10,-12,12,8,[DL,DM,D]),1.1);
 ell(x,2,0,6,6);fst(x,'#e8c84a',.6);x.fillStyle='#0a0a0a';x.fillRect(-4,-3,12,2.2);x.fillRect(-4,1.4,12,2.2);
 const ge=(px)=>{const g=x.createRadialGradient(px,-2,0,px,-2,3.6);g.addColorStop(0,'#ffffff');g.addColorStop(.4,'#ff3a6a');g.addColorStop(1,'rgba(255,58,106,0)');x.fillStyle=g;x.beginPath();x.arc(px,-2,3.6,0,7);x.fill()};ge(0);ge(5);x.restore();
 x.restore()}

// ---------- Cipactli ----------
function drawCipactli(x,F,tc){const C=['#7ab86a','#2f6a3a','#123a1e','#0a2412','#c8d890'],y0=-F.bob,at=F.atk,ph=F.walk?F.ph:0;
 const mouth=(px,py,a,s,op)=>{x.save();x.translate(px,py);x.rotate(a);x.scale(s,s);pth(x,[[0,-2.4],[6,-3.4],[7,0],[6,3.4],[0,2.4]]);fst(x,'#5a0a14',.6);x.fillStyle='#fff';for(let i=0;i<3;i++){x.beginPath();x.moveTo(1+i*2,-2.6);x.lineTo(1.6+i*2,-.6);x.lineTo(2.2+i*2,-2.6);x.fill();x.beginPath();x.moveTo(1+i*2,2.6);x.lineTo(1.6+i*2,.6);x.lineTo(2.2+i*2,2.6);x.fill()}x.restore()};
 // cauda serrilhada
 const tp=[];for(let i=0;i<=12;i++){const t=i/12;tp.push([-22-t*24,-20+y0+t*8+Math.sin(ph+t*4)*2*t])}scaleTube(x,tp,8,2,C,true);
 for(let i=1;i<12;i+=2){const p=tp[i];pth(x,[[p[0]-2,p[1]-5+i*.3],[p[0],p[1]-10+i*.5],[p[0]+2,p[1]-5+i*.3]]);fst(x,'#c8d890',.4)}
 // pernas atarracadas com bocas nas juntas
 const leg=(hip,sw,k)=>{const kn=[hip[0]+sw*5+3,hip[1]+8],pw=[hip[0]+sw*7+5,-3];limb(x,hip,kn,6.4,5,shade(C[1],k),1);limb(x,kn,pw,5,4,shade(C[1],k*.9),1);ell(x,pw[0]+2,pw[1]+1,5.4,2.6);fst(x,shade(C[2],k*1.4),.8);
  x.fillStyle='#e8e0c0';for(let i=0;i<3;i++){x.beginPath();x.moveTo(pw[0]+3+i*2,pw[1]+2);x.lineTo(pw[0]+5+i*2,pw[1]+4.4);x.lineTo(pw[0]+5+i*2,pw[1]+1.6);x.fill()}mouth(kn[0]-2,kn[1],1.2,.8*k,0)};
 leg([-14,-20+y0],F.leg2,.72);leg([10,-20+y0],F.leg,.72);
 // corpo blindado
 pth(x,[[-24,-18+y0],[-22,-32+y0],[-6,-36+y0],[12,-36+y0],[22,-28+y0],[22,-16+y0],[0,-12+y0],[-20,-13+y0]]);fst(x,rg(x,-4,-28+y0,28,[C[0],C[1],C[2]]),1.3);
 for(let i=0;i<7;i++){const px=-18+i*6;pth(x,[[px-2.6,-32+y0-Math.sin(i)*1],[px,-40+y0-(i%2)*2],[px+2.6,-32+y0]]);fst(x,lg(x,px,-40+y0,px,-32+y0,['#e8f0b0','#7a8a50']),.5)}
 x.strokeStyle='rgba(10,40,10,.5)';x.lineWidth=.6;for(let r=0;r<3;r++)for(let i=0;i<8;i++){x.beginPath();x.rect(-20+i*5+(r%2)*2.5,-30+r*5+y0,4.4,4);x.stroke()}
 mouth(-6,-22+y0,.2,1.1,0);mouth(8,-24+y0,-.1,1,0);
 pth(x,[[-14,-15+y0],[10,-15+y0],[10,-12+y0],[-14,-12+y0]]);fst(x,tc,.6);
 leg([-8,-20+y0],F.leg,1);leg([16,-20+y0],F.leg2,1);
 // cabeça de crocodilo com mandíbula enorme
 x.save();x.translate(22+(at===2?4:0),-26+y0);x.rotate(at===2?-.06:0);const op=at===2?.6:at===1?.35:.2;
 x.save();x.rotate(op*.5);pth(x,[[-4,2],[24,3],[26,6],[-4,8]]);fst(x,lg(x,0,2,0,8,[C[1],C[2]]),1);x.fillStyle='#fff';for(let i=0;i<6;i++){x.beginPath();x.moveTo(2+i*4,3);x.lineTo(3+i*4,-.4);x.lineTo(4+i*4,3);x.fill()}x.restore();
 pth(x,[[-2,1],[24,1],[22,1+op*14],[-2,6]]);fst(x,'#6a0a14',0);
 x.save();x.rotate(-op*.5);pth(x,[[-6,-8],[6,-9],[22,-5],[27,-2],[24,1],[-6,3]]);fst(x,lg(x,0,-9,0,3,[C[0],C[1],C[2]]),1.2);x.fillStyle='#fff';for(let i=0;i<6;i++){x.beginPath();x.moveTo(2+i*4,1);x.lineTo(3+i*4,4.4);x.lineTo(4+i*4,1);x.fill()}
 ell(x,2,-6,2.2,1.6);x.fillStyle='#ffcf2a';x.fill();ell(x,2.3,-6,.5,1.4);x.fillStyle='#000';x.fill();x.strokeStyle='#0a1a0a';x.lineWidth=1;x.beginPath();x.moveTo(-1,-8.6);x.lineTo(5,-7.6);x.stroke();
 ell(x,25,-2.6,.8,.6);x.fillStyle='#000';x.fill();x.fillStyle='#c8d890';for(let i=0;i<4;i++){x.beginPath();x.moveTo(-4+i*4,-8.6);x.lineTo(-3+i*4,-12);x.lineTo(-2+i*4,-8.6);x.fill()}x.restore();x.restore()}

// ---------- Rã de Tláloc ----------
function drawRa(x,F,tc){const C=['#8af0a0','#2fb07a','#0f5a3a'],TQ='#2fc8d0',GO='#e0b33a',y0=-F.bob,at=F.atk,hop=F.walk?-Math.abs(Math.sin(F.ph))*6:0,yy=y0+hop;
 // pata traseira (de trás)
 const hind=(px,k)=>{limb(x,[px,-14+yy],[px-10,-8+yy],7,5,shade(C[1],k),1);limb(x,[px-10,-8+yy],[px+2,-3+yy*.3],5,3,shade(C[1],k*.9),1);pth(x,[[px,-5],[px+10,-6],[px+12,-2],[px+8,0],[px-2,0]]);fst(x,shade(TQ,k),.8)};
 hind(-8,.75);
 // corpo
 ell(x,0,-20+yy,17,13);fst(x,rg(x,-3,-25+yy,19,[C[0],C[1],C[2]]),1.3);
 ell(x,3,-14+yy,11,7);fst(x,lg(x,0,-20,0,-8,['#e8f8c0','#b8e090']),.6);
 // padrões de chuva (gotas e espirais)
 x.strokeStyle=TQ;x.lineWidth=1.2;x.beginPath();x.arc(-6,-27+yy,3,0,Math.PI*1.6);x.moveTo(4,-30+yy);x.arc(4,-30+yy,2.4,0,Math.PI*1.6);x.stroke();
 x.fillStyle='#1a7ab0';[[-12,-20],[-2,-32],[10,-26],[-10,-30]].forEach(([a,b])=>{x.beginPath();x.moveTo(a,b-2.4+yy);x.quadraticCurveTo(a+1.8,b+yy,a,b+1.6+yy);x.quadraticCurveTo(a-1.8,b+yy,a,b-2.4+yy);x.fill()});
 x.fillStyle=GO;for(let i=0;i<5;i++){x.beginPath();x.arc(-10+i*5,-33+Math.abs(i-2)*1.2+yy,1.1,0,7);x.fill()}
 // colar dourado com a cor do time
 x.strokeStyle=GO;x.lineWidth=1.6;x.beginPath();x.arc(8,-22+yy,7,.6,2.2);x.stroke();ell(x,7,-15.4+yy,1.8,1.8);fst(x,tc,.4);
 hind(-2,1);
 // patas da frente
 limb(x,[10,-14+yy],[13,-4+yy*.3],3.2,2.4,C[1],.9);pth(x,[[10,-4],[17,-5],[18,-2],[10,-1]]);fst(x,TQ,.7);
 // cabeça com olhos salientes
 ell(x,12,-26+yy,9,7);fst(x,rg(x,10,-29+yy,10,[C[0],C[1],C[2]]),1.1);
 const eye=(px,py)=>{ell(x,px,py,3.6,3.6);fst(x,rg(x,px,py,4,['#fff8c0','#ffd23a','#c08a10']),.9);ell(x,px+.6,py,1.2,2.2);x.fillStyle='#000';x.fill();ell(x,px-.6,py-1,.6,.6);x.fillStyle='#fff';x.fill()};eye(8,-32+yy);eye(15,-32+yy);
 const op=at?.6:.1;pth(x,[[6,-23+yy],[20,-24+yy],[19,-22+yy+op*4],[7,-21+yy+op*3]]);fst(x,'#5a1a2a',.7);
 if(at){x.strokeStyle='#e04a6a';x.lineWidth=1.8;x.lineCap='round';x.beginPath();x.moveTo(18,-22+yy);x.lineTo(30+(at===2?8:0),-22+yy);x.stroke()}
 // nuvem de chuva/veneno
 x.fillStyle='rgba(120,220,240,.75)';for(let i=0;i<4;i++){const a=i*1.6,px=Math.cos(a)*22,py=-42+yy+Math.sin(a)*4;x.beginPath();x.moveTo(px,py-2.4);x.quadraticCurveTo(px+1.6,py,px,py+1.6);x.quadraticCurveTo(px-1.6,py,px,py-2.4);x.fill()}}

// ---------- Serpente de Jade ----------
function drawSerpjade(x,F,tc){const C=['#b8ffd8','#20b080','#0a5a3a','#063a24','#e0fff0'],y0=-F.bob*.5,ph=F.walk?F.ph:0,at=F.atk;
 const pts=[];for(let i=0;i<=40;i++){const t=i/40,th=Math.PI*.15+t*Math.PI*2.25,rx=22-t*9,ry=8.5-t*3;pts.push([-4+Math.cos(th)*rx+Math.sin(ph+t*6)*1.2,-14+Math.sin(th)*ry])}
 const last=pts[40];const hx=at===1?2:at===2?28:14,hy=at===1?-62:at===2?-38:-56;const neck=[];
 for(let i=1;i<=16;i++){const t=i/16,bz=(a,b,c,d)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d;neck.push([bz(last[0],last[0]+14,hx-16,hx-3),bz(last[1],last[1]-6,hy+18+Math.sin(ph)*2,hy+2)])}
 x.save();x.globalAlpha=.94;scaleTube(x,pts,2,8,C,true);scaleTube(x,neck,8,5.4,C,true);x.restore();
 // brilho mineral e incrustações
 const gem=(p,r,c)=>{pth(x,[[p[0],p[1]-r],[p[0]+r*.8,p[1]],[p[0],p[1]+r],[p[0]-r*.8,p[1]]]);fst(x,lg(x,p[0]-r,p[1]-r,p[0]+r,p[1]+r,['#ffffff',c,shade(c,.5)]),.5)};
 for(let i=4;i<40;i+=6)gem([pts[i][0],pts[i][1]-4],2.2,i%12?'#2fd0a0':'#e0b33a');for(let i=2;i<15;i+=4)gem([neck[i][0]-2,neck[i][1]],2,'#2fd0a0');
 x.strokeStyle='rgba(255,255,255,.65)';x.lineWidth=1;for(let i=6;i<38;i+=8){x.beginPath();x.arc(pts[i][0]-1,pts[i][1]-2,3,3.6,4.6);x.stroke()}
 const pm=neck[6];ell(x,pm[0],pm[1],3.4,2.2,-.9);x.strokeStyle=tc;x.lineWidth=1.6;x.stroke();
 const hp=neck[15],hq=neck[13];snakeHead(x,[hp[0]+1,hp[1]],Math.atan2(hp[1]-hq[1],hp[0]-hq[0])*.25+(at===2?.35:-.15),1.35,at===2?.55:at===1?.25:.18,C,'#ffd23a');}

// ---------- Esqueleto Gigante ----------
function drawEsqueleto(x,F,tc){const B='#efe6d0',BL='#ffffff',BD='#a89878',GO='#e0b33a',y0=-F.bob,at=F.atk;
 const bone=(a,b,w)=>{limb(x,a,b,w,w*.8,lg(x,Math.min(a[0],b[0])-w,0,Math.max(a[0],b[0])+w,0,[BD,B,BL,B]),1);ell(x,a[0],a[1],w*1.3,w*1.2);fst(x,B,.9);ell(x,b[0],b[1],w*1.2,w*1.1);fst(x,B,.9)};
 const leg=(hip,sw,back)=>{const kn=[hip[0]+sw*4,hip[1]+17],ft=[hip[0]+sw*7,-4];const k=back?.8:1;x.save();if(back)x.globalAlpha=.85;bone(hip,kn,3.6);bone(kn,ft,3.2);pth(x,[[ft[0]-6,ft[1]-2],[ft[0]+10,ft[1]-2],[ft[0]+11,ft[1]+3],[ft[0]-6,ft[1]+3]]);fst(x,BD,.8);x.restore()};
 leg([-10,-44+y0],F.leg2,true);leg([10,-44+y0],F.leg,false);
 // bacia e tanga de tecido asteca
 pth(x,[[-14,-50+y0],[14,-50+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,0,-50,0,-40,[B,BD]),1);
 pth(x,[[-12,-48+y0],[12,-48+y0],[9,-30+y0],[0,-26+y0],[-9,-30+y0]]);fst(x,lg(x,0,-48,0,-26,['#c0392b','#6a1a12']),.9);x.fillStyle=GO;for(let i=0;i<4;i++)x.fillRect(-8+i*4.6,-42+y0,2.4,2.4);
 // coluna e costelas
 for(let i=0;i<5;i++){ell(x,0,-54-i*6+y0,2.6,2.4);fst(x,B,.8)}
 for(let i=0;i<5;i++){const y=-60-i*5.4+y0,w=14-Math.abs(i-1.5)*1.4;x.strokeStyle=OL;x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(-1,y);x.quadraticCurveTo(-w,y-2,-w+2,y+5);x.moveTo(1,y);x.quadraticCurveTo(w,y-2,w-2,y+5);x.stroke();x.strokeStyle=B;x.lineWidth=2.4;x.stroke()}
 // braço de trás
 bone([-16,-86+y0],[-24,-66+y0],3.4);bone([-24,-66+y0],[-20,-48+y0],3);
 // ombros e colar de ossos/jade
 ell(x,-16,-86+y0,5,4.4);fst(x,B,1);ell(x,16,-86+y0,5,4.4);fst(x,B,1);
 x.strokeStyle=GO;x.lineWidth=1.2;x.beginPath();x.arc(0,-90+y0,10,.3,Math.PI-.3);x.stroke();for(let i=0;i<5;i++){const a=.5+i*.5;ell(x,Math.cos(a)*10,-90+Math.sin(a)*10+y0,1.6,1.6);fst(x,i===2?tc:'#2fd0a0',.4)}
 // crânio com cocar
 x.save();x.translate(2,-100+y0);if(at===2)x.rotate(.12);
 for(let i=0;i<7;i++){x.save();x.rotate(-Math.PI*.95+i*.26);pth(x,[[7,-1.6],[17,-2.6],[21,0],[17,2.6],[7,1.6]]);fst(x,lg(x,7,0,21,0,[i%3===0?'#e04a2a':i%3===1?'#2fb06a':'#2fb0d0','#1a3a2a']),.5);x.restore()}
 pth(x,[[-8,2],[-9,-6],[-5,-11],[5,-11],[9,-6],[8,2],[5,6],[-5,6]]);fst(x,rg(x,-2,-4,11,[BL,B,BD]),1.2);
 ell(x,-3.4,-2,2.6,2.2);x.fillStyle='#1a0e08';x.fill();ell(x,3.4,-2,2.6,2.2);x.fill();
 const g=x.createRadialGradient(-3.4,-2,0,-3.4,-2,2.6);g.addColorStop(0,'#ff6a2a');g.addColorStop(1,'rgba(255,106,42,0)');x.fillStyle=g;x.beginPath();x.arc(-3.4,-2,2.6,0,7);x.fill();const g2=x.createRadialGradient(3.4,-2,0,3.4,-2,2.6);g2.addColorStop(0,'#ff6a2a');g2.addColorStop(1,'rgba(255,106,42,0)');x.fillStyle=g2;x.beginPath();x.arc(3.4,-2,2.6,0,7);x.fill();
 pth(x,[[-1,1],[1,1],[0,3]]);fst(x,'#1a0e08',0);
 const op=at?3:0;pth(x,[[-5,5],[5,5],[4,8+op],[-4,8+op]]);fst(x,B,.8);x.strokeStyle='#5a4a3a';x.lineWidth=.6;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-4+i*2,5);x.lineTo(-4+i*2,7.4+op);x.stroke()}
 x.fillStyle='#2fd0a0';x.fillRect(-6,-10,12,2.4);x.restore();
 // braço da frente com clava
 const shF=[16,-86+y0],grip=at===1?[6,-120+y0]:at===2?[34,-56+y0]:[30,-56+y0],elb=at===1?[28,-104+y0]:[32,-70+y0],ang=at===1?-1.9:at===2?.45:-1.1;
 x.save();x.translate(grip[0],grip[1]);x.rotate(ang);limb(x,[-10,0],[24,0],2.6,4.6,lg(x,0,-4,0,4,['#7a5a32','#a07a4a','#4a3218']),1);x.translate(26,0);
 pth(x,[[-4,-7],[6,-9],[11,-2],[9,7],[0,9],[-6,5]]);fst(x,rg(x,0,0,11,['#f4ead2','#c8b890','#7a6a4a']),1);ell(x,1,-1,1.6,1.4);x.fillStyle='#1a0e08';x.fill();ell(x,5,-1,1.6,1.4);x.fill();x.restore();
 bone(shF,elb,3.6);bone(elb,grip,3.2);ell(x,grip[0],grip[1],4.6,4.4);fst(x,B,1)}

// ---------- Colosso de Pedra ----------
function drawColossoP(x,F,tc){const S=['#8a7a70','#4a3e3a','#1e1816'],GO='#e0b33a',JD='#2fd0a0',y0=-F.bob,at=F.atk;
 const blk=(cx,cy,w,h,r)=>{x.save();x.translate(cx,cy);x.rotate(r||0);pth(x,[[-w/2,-h/2+2],[-w/2+2,-h/2],[w/2-2,-h/2],[w/2,-h/2+2],[w/2,h/2-2],[w/2-2,h/2],[-w/2+2,h/2],[-w/2,h/2-2]]);fst(x,lg(x,-w/2,-h/2,w/2,h/2,[S[0],S[1],S[2]]),1.2);
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.7;x.beginPath();x.moveTo(-w/2+3,-h/2+4);x.lineTo(w/2-3,-h/2+4);x.moveTo(-w/2+3,h/2-4);x.lineTo(w/2-3,h/2-4);x.stroke();x.strokeStyle='rgba(255,255,255,.18)';x.beginPath();x.moveTo(-w/2+1,-h/2+2);x.lineTo(-w/2+1,h/2-2);x.stroke();x.restore()};
 const step=(cx,cy,s)=>{x.strokeStyle=GO;x.lineWidth=1;x.beginPath();x.moveTo(cx-s,cy+s);x.lineTo(cx-s,cy);x.lineTo(cx,cy);x.lineTo(cx,cy-s);x.lineTo(cx+s,cy-s);x.stroke()};
 const leg=(hip,sw,back)=>{const kn=[hip[0]+sw*4,hip[1]+16],ft=[hip[0]+sw*7,-6];x.save();blk((hip[0]+kn[0])/2,(hip[1]+kn[1])/2,15,18,sw*.2);blk((kn[0]+ft[0])/2,(kn[1]+ft[1])/2,13,16,sw*.12);blk(ft[0]+2,ft[1]+1,20,8,0);x.restore()};
 leg([-12,-44+y0],F.leg2,true);leg([12,-44+y0],F.leg,false);
 blk(0,-50+y0,32,10,0);x.fillStyle=tc;x.fillRect(-14,-52+y0,28,3);
 // braço de trás
 blk(-28,-76+y0,14,22,.15);blk(-30,-56+y0,13,18,.05);blk(-30,-44+y0,15,11,0);
 // tronco esculpido
 pth(x,[[-20,-54+y0],[-26,-80+y0],[-22,-96+y0],[22,-96+y0],[26,-80+y0],[20,-54+y0]]);fst(x,lg(x,-26,-96+y0,26,-54+y0,[S[0],S[1],S[2]]),1.4);
 x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=.9;x.beginPath();x.moveTo(-18,-80+y0);x.lineTo(18,-80+y0);x.moveTo(-16,-66+y0);x.lineTo(16,-66+y0);x.moveTo(0,-96+y0);x.lineTo(0,-54+y0);x.stroke();
 step(-12,-88+y0,4);step(8,-88+y0,4);step(-12,-72+y0,4);step(8,-72+y0,4);
 // disco solar no peito com jade
 sunDisc(x,0,-80+y0,6);
 // cabeça de pedra com olhos de jade
 x.save();x.translate(2,-106+y0);blk(0,0,22,20,0);pth(x,[[-12,-10],[12,-10],[10,-16],[-10,-16]]);fst(x,GO,.8);for(let i=0;i<4;i++){x.fillStyle=JD;x.fillRect(-8+i*5,-14.6,2.6,2.6)}
 const ge=(px)=>{const g=x.createRadialGradient(px,-1,0,px,-1,4);g.addColorStop(0,'#e0fff4');g.addColorStop(.4,JD);g.addColorStop(1,'rgba(47,208,160,0)');x.fillStyle=g;x.beginPath();x.arc(px,-1,4,0,7);x.fill()};ge(-5);ge(5);
 pth(x,[[-6,5],[6,5],[5,8],[-5,8]]);fst(x,'#100c0a',.5);x.restore();
 // braço da frente com clava de pedra
 const grip=at===1?[10,-124+y0]:at===2?[38,-58+y0]:[34,-56+y0],ang=at===1?-1.9:at===2?.45:-1.1;
 x.save();x.translate(grip[0],grip[1]);x.rotate(ang);limb(x,[-12,0],[22,0],3.2,4.2,lg(x,0,-4,0,4,['#6a4e2a','#9a7a4a','#4a3218']),1);x.translate(28,0);blk(0,0,18,18,.2);step(-4,2,3);x.restore();
 const shF=[26,-86+y0],elb=at===1?[34,-108+y0]:[36,-70+y0];blk((shF[0]+elb[0])/2,(shF[1]+elb[1])/2,14,22,Math.atan2(elb[1]-shF[1],elb[0]-shF[0])-Math.PI/2);blk((elb[0]+grip[0])/2,(elb[1]+grip[1])/2,13,18,Math.atan2(grip[1]-elb[1],grip[0]-elb[0])-Math.PI/2);blk(grip[0],grip[1],14,12,0);
 x.fillStyle=GO;x.fillRect(grip[0]-7,grip[1]-9,14,3)}

// ---------- Fênix Solar ----------
function drawFenixsolar(x,F,tc){const FR=['#fff6a0','#ffd23a','#ff8a1a','#c8400a'],y0=-12-F.bob*2,at=F.atk;
 const fl=at===1?-.6:at===2?.3:F.walk?Math.sin(F.ph)*.5:.15;
 // raios solares atrás (sem disco cheio)
 x.save();x.translate(0,-46+y0);x.strokeStyle='rgba(255,220,90,.55)';x.lineWidth=1.4;for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(Math.cos(a)*10,Math.sin(a)*10);x.lineTo(Math.cos(a)*18,Math.sin(a)*18);x.stroke()}x.restore();
 const fwing=(ang,k,mir)=>{x.save();x.translate(mir?6:-2,mir?-50+y0:-46+y0);x.rotate(ang);x.scale(mir?-1:1,1);
  for(let r=0;r<3;r++)for(let i=0;i<8-r;i++){const t=i/(7-r),len=(38-r*10)*(.75+.35*Math.sin(t*2.8)),a=-.25-t*1.25,px=-2-r*3,py=-2-r*3;x.save();x.translate(px,py);x.rotate(Math.PI+a);
   pth(x,[[0,-3],[len*.6,-4,len,-1],[len*1.08,0],[len,1,len*.6,4],[0,3]]);fst(x,lg(x,0,0,len,0,[shade(FR[0],k),shade(FR[1+Math.min(r,1)],k),shade(FR[2+(r?1:0)],k)]),.6);
   if(r===0&&i%2===0){ell(x,len*.85,0,2.2,1.4);fst(x,'#2fc8d0',.3)}x.restore()}
  x.restore()};
 fwing(-.6-fl,.8,true);
 for(let i=0;i<5;i++){const a=.35+i*.18,L=32+i*3;x.save();x.translate(-10,-36+y0);x.rotate(a+(F.walk?Math.sin(F.ph+i)*.08:0));pth(x,[[0,-2],[L*.6,-3,L,-5],[L+4,0],[L,5,L*.6,3],[0,2]]);fst(x,lg(x,0,0,L+4,0,[FR[1],FR[2],FR[3]]),.6);ell(x,L-2,0,3,2.2);fst(x,'#2fc8d0',.5);x.restore()}
 ell(x,0,-40+y0,10,13,.25);fst(x,rg(x,-2,-44+y0,14,[FR[0],FR[1],FR[2]]),1.2);
 sunDisc(x,0,-40+y0,4.4);
 x.save();x.translate(8,-56+y0);for(let i=0;i<5;i++){x.save();x.rotate(-2+i*.25);pth(x,[[0,-1],[8+i,-2],[12+i*2,0],[8+i,2],[0,1]]);fst(x,lg(x,0,0,12,0,[i%2?'#2fc8d0':FR[2],FR[0]]),.5);x.restore()}
 ell(x,0,0,6,5.4);fst(x,rg(x,-1,-1,7,[FR[0],FR[1],FR[2]]),1);
 pth(x,[[4,-2],[10,-1,12,3],[9,2],[5,2]]);fst(x,lg(x,4,-2,12,3,['#fff0b0','#e0a020']),.8);if(at===2){pth(x,[[5,2],[11,3],[6,4]]);fst(x,'#c08010',.6)}
 ell(x,2.4,-1.4,1.4,1.1);x.fillStyle='#fff';x.fill();ell(x,2.7,-1.4,.6,.8);x.fillStyle='#200';x.fill();x.fillStyle='#2fc8d0';x.fillRect(-3,-5.4,5,1.2);x.restore();
 x.strokeStyle='#c08a1a';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(-2,-28+y0);x.lineTo(-3,-22+y0);x.moveTo(3,-28+y0);x.lineTo(4,-22+y0);x.stroke();
 pth(x,[[-6,-33+y0],[6,-35+y0],[6,-32+y0],[-6,-30+y0]]);fst(x,tc,.5);
 fwing(.75+fl,1,false);
 for(let i=0;i<7;i++){const px=Math.sin(i*2.3)*24,py=-42+y0+Math.cos(i*1.7)*20;x.fillStyle=i%2?'#fff6a0':'#ffb02a';x.beginPath();x.moveTo(px,py-3);x.lineTo(px+1.2,py);x.lineTo(px,py+1.6);x.lineTo(px-1.2,py);x.fill()}
 if(at===2){const g2=x.createRadialGradient(22,-52+y0,1,22,-52+y0,12);g2.addColorStop(0,'rgba(255,255,220,.95)');g2.addColorStop(.5,'rgba(255,200,40,.75)');g2.addColorStop(1,'rgba(255,120,10,0)');x.fillStyle=g2;x.beginPath();x.arc(22,-52+y0,12,0,7);x.fill()}}

// ---------- Tzitzimitl ----------
function drawTzitzimitl(x,F,tc){const D='#1a1030',DM='#3a2460',DL='#6a4a9a',B='#f2ead6',BD='#a89878',GO='#e0b33a',y0=-F.bob,at=F.atk,ph=F.walk?F.ph:0;
 // manto estelar
 const cw=F.walk?Math.sin(ph)*2:0;pth(x,[[-14,-92+y0],[14,-92+y0],[24,-50+y0],[26,-6+cw],[12,-14],[4,-2+cw],[-4,-14],[-12,-2+cw],[-20,-12],[-26,-6+cw],[-22,-50+y0]]);fst(x,lg(x,0,-92,0,0,[DM,D,'#0a0618']),1.2);
 x.fillStyle='rgba(255,250,220,.95)';for(let i=0;i<14;i++){const px=-20+h2(i,3,5)*42,py=-80+h2(i,4,5)*70+y0*(1-h2(i,4,5));const s=.8+h2(i,6,5)*1.4;x.beginPath();x.moveTo(px,py-s*2);x.lineTo(px+s*.5,py);x.lineTo(px,py+s*2);x.lineTo(px-s*.5,py);x.fill();x.beginPath();x.moveTo(px-s*2,py);x.lineTo(px,py+s*.5);x.lineTo(px+s*2,py);x.lineTo(px,py-s*.5);x.fill()}
 // tiras de papel ritual (amatl)
 for(let i=0;i<5;i++){pth(x,[[-12+i*6,-56+y0],[-8+i*6,-56+y0],[-9+i*6+Math.sin(ph+i),-38+y0],[-13+i*6+Math.sin(ph+i),-38+y0]]);fst(x,i%2?'#e8dcc0':'#c0392b',.5)}
 // costelas visíveis
 const ty=-60+y0;for(let i=0;i<4;i++){const y=ty-i*5,w=10-Math.abs(i-1.5);x.strokeStyle=OL;x.lineWidth=3.4;x.lineCap='round';x.beginPath();x.moveTo(-1,y);x.quadraticCurveTo(-w,y-2,-w+2,y+4);x.moveTo(1,y);x.quadraticCurveTo(w,y-2,w-2,y+4);x.stroke();x.strokeStyle=B;x.lineWidth=2;x.stroke()}
 // colar de corações/ossos
 x.strokeStyle=GO;x.lineWidth=1.2;x.beginPath();x.arc(0,-86+y0,10,.3,Math.PI-.3);x.stroke();for(let i=0;i<5;i++){const a=.5+i*.5;ell(x,Math.cos(a)*10,-86+Math.sin(a)*10+y0,1.8,1.6);fst(x,i===2?tc:'#c0392b',.4)}
 // braço de trás em garra
 const claw=(sh,hd)=>{limb(x,sh,[(sh[0]+hd[0])/2-2,(sh[1]+hd[1])/2+3],3,2.6,lg(x,sh[0]-3,0,sh[0]+3,0,[BD,B]),.9);limb(x,[(sh[0]+hd[0])/2-2,(sh[1]+hd[1])/2+3],hd,2.6,2.2,B,.9);x.strokeStyle=B;x.lineWidth=1.4;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(hd[0],hd[1]);x.lineTo(hd[0]+4+i,hd[1]-4+i*3);x.stroke()}};
 claw([-14,-84+y0],[-26,-66+y0-(at===1?10:0)]);
 // crânio com cocar estelar
 x.save();x.translate(2,-98+y0);if(at===2)x.rotate(.1);
 for(let i=0;i<9;i++){x.save();x.rotate(-Math.PI*.95+i*.21);pth(x,[[7,-1.4],[18,-2.4],[22,0],[18,2.4],[7,1.4]]);fst(x,lg(x,7,0,22,0,[i%2?DL:'#e8dcc0','#1a1030']),.5);x.fillStyle='#fff8d0';x.beginPath();x.arc(20,0,1,0,7);x.fill();x.restore()}
 pth(x,[[-8,2],[-9,-6],[-5,-11],[5,-11],[9,-6],[8,2],[5,6],[-5,6]]);fst(x,rg(x,-2,-4,11,['#ffffff',B,BD]),1.2);
 const eye=(px)=>{ell(x,px,-2,2.8,2.4);x.fillStyle='#08040c';x.fill();const g=x.createRadialGradient(px,-2,0,px,-2,2.8);g.addColorStop(0,'#fff8d0');g.addColorStop(.4,'#b48aff');g.addColorStop(1,'rgba(180,138,255,0)');x.fillStyle=g;x.beginPath();x.arc(px,-2,2.8,0,7);x.fill()};eye(-3.4);eye(3.4);
 pth(x,[[-1,1],[1,1],[0,3]]);fst(x,'#08040c',0);
 const op=at?3:0;pth(x,[[-5,5],[5,5],[4,8+op],[-4,8+op]]);fst(x,B,.8);x.strokeStyle='#5a4a3a';x.lineWidth=.6;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-4+i*2,5);x.lineTo(-4+i*2,7.4+op);x.stroke()}
 x.strokeStyle='#c0392b';x.lineWidth=1;x.beginPath();x.moveTo(-7,-6);x.lineTo(-2,-8);x.moveTo(7,-6);x.lineTo(2,-8);x.stroke();x.restore();
 // braço da frente com lâmina de obsidiana
 const sh=[14,-84+y0],hand=at===1?[6,-118+y0]:at===2?[34,-62+y0]:[28,-62+y0];
 x.save();x.translate(hand[0],hand[1]);x.rotate(at===1?-2:at===2?.5:-1);pth(x,[[0,-2],[10,-6,26,-5],[30,-1],[14,3,0,2]]);fst(x,lg(x,0,-6,0,2,['#9a8aba','#1a1024','#4a3a5a']),.9);x.strokeStyle='rgba(230,220,255,.8)';x.lineWidth=.6;x.beginPath();x.moveTo(3,-1.2);x.lineTo(24,-3.4);x.stroke();pth(x,[[-6,-2],[0,-2],[0,2],[-6,2]]);fst(x,'#5a3a20',.6);x.restore();
 claw(sh,hand)}

// ================= Lote egípcio/nórdico: 10 criaturas =================
// ---------- humanoide egípcio genérico (Anúbite, Vingador, Múmia) ----------
function egHum(x,F,tc,P){const y0=-F.bob,at=F.atk,S=P.skin,sk=(a,b,k)=>lg(x,a,0,b,0,[shade(S[2],k),shade(S[1],k),shade(S[0],k),shade(S[1],k)]);
 const leg=(hip,sw,back)=>{const k=back?.72:1,kn=[hip[0]+sw*4+1,hip[1]+15],ft=[hip[0]+sw*6+1,-3];
  limb(x,hip,kn,5.6,4.4,P.thigh?lg(x,hip[0]-6,0,hip[0]+6,0,[shade(P.thigh[2],k),shade(P.thigh[1],k),shade(P.thigh[0],k)]):sk(hip[0]-6,hip[0]+6,k),1.1);
  limb(x,kn,ft,4.4,3.4,P.shin?lg(x,kn[0]-4,0,kn[0]+4,0,[shade(P.shin[1],k),shade(P.shin[0],k),shade(P.shin[1],k)]):sk(kn[0]-4,kn[0]+4,k),1.1);
  P.legDeco&&P.legDeco(x,hip,kn,ft,k);
  pth(x,[[ft[0]-4,ft[1]-2.4],[ft[0]+7,ft[1]-2],[ft[0]+8.5,ft[1]+2.6],[ft[0]-4.5,ft[1]+2.6]]);fst(x,shade(P.foot||'#7a5a32',k),.9)};
 const reach=P.reach,lunge=reach&&at?(at===2?7:3):0;
 P.back&&P.back(x,y0,at,F);
 leg([-5,-34+y0],F.leg2,true);
 // braço de trás
 if(!P.arms){const shB=[-11,-58+y0],eB=reach?[2,-55+y0]:[-17,-47+y0],hB=reach?[17+lunge,-56+y0+(at===1?-6:0)]:at===1?[-18,-62+y0]:[-17,-36+y0];
 limb(x,shB,eB,4.6,4,P.sleeve?lg(x,shB[0]-5,0,shB[0]+5,0,[shade(P.sleeve[2],.75),shade(P.sleeve[1],.75),shade(P.sleeve[0],.75)]):sk(shB[0]-5,shB[0]+5,.75),1);limb(x,eB,hB,4,3.4,sk(eB[0]-4,eB[0]+4,.72),1);P.armDeco&&P.armDeco(x,shB,eB,hB,.75);
 ell(x,hB[0],hB[1],3.6,3.4);fst(x,shade(S[1],.72),1);P.backHand&&P.backHand(x,hB,at)}
 leg([5,-34+y0],F.leg,false);
 // saiote
 pth(x,[[-11,-39+y0],[11,-39+y0],[14,-23+y0],[6,-21+y0],[0,-24+y0],[-6,-21+y0],[-14,-23+y0]]);fst(x,lg(x,0,-39+y0,0,-21+y0,P.kilt),1.1);
 x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=.7;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(i*2.6,-37+y0);x.lineTo(i*3.6,-23+y0);x.stroke()}
 P.apron&&P.apron(x,y0);
 // tronco
 pth(x,[[-9,-36+y0],[-12,-48+y0],[-14,-59+y0],[-6,-63+y0],[6,-63+y0],[14,-59+y0],[12,-48+y0],[9,-36+y0]]);fst(x,rg(x,-2,-52+y0,17,[S[0],S[1],S[2]]),1.2);
 x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.8;x.beginPath();x.moveTo(-8,-53+y0);x.quadraticCurveTo(-1,-49+y0,0,-54+y0);x.moveTo(8,-53+y0);x.quadraticCurveTo(1,-49+y0,0,-54+y0);x.moveTo(0,-48+y0);x.lineTo(0,-40+y0);x.stroke();
 P.chest&&P.chest(x,y0);
 pth(x,[[-10,-41+y0],[10,-41+y0],[10,-37+y0],[-10,-37+y0]]);fst(x,lg(x,0,-41+y0,0,-37+y0,P.belt||['#ffe08a','#c8901a']),.8);x.fillStyle=tc;x.fillRect(-3,-40.5+y0,6,3);
 P.front&&P.front(x,y0,at);
 // cabeça
 x.save();x.translate(1,-67+y0);if(at===2)x.rotate(.1);P.head(x,at,F);x.restore();
 if(P.arms){P.arms(x,y0,at,sk,F);return}
 // braço da frente
 const shF=[11,-58+y0];let grip,elb,ang;
 if(P.pose){const q=P.pose(at,y0);grip=q.grip;elb=q.elb;ang=q.ang}else if(reach){elb=[19,-58+y0];grip=[30+lunge,-57+y0+(at===1?-5:0)];ang=0}
 else{grip=at===1?[8,-84+y0]:at===2?[28,-44+y0]:[19,-38+y0];elb=at===1?[20,-72+y0]:at===2?[24,-54+y0]:[18,-48+y0];ang=at===1?-2.1:at===2?.35:-1.25}
 if(P.weapon){x.save();x.translate(grip[0],grip[1]);x.rotate(ang);P.weapon(x,at);x.restore()}
 limb(x,shF,elb,4.8,4.2,P.sleeve?lg(x,shF[0]-5,0,shF[0]+5,0,[P.sleeve[2],P.sleeve[1],P.sleeve[0]]):sk(shF[0]-5,shF[0]+5,1),1.1);limb(x,elb,grip,4.2,3.6,sk(elb[0]-4,elb[0]+4,1),1.1);P.armDeco&&P.armDeco(x,shF,elb,grip,1);
 ell(x,shF[0],shF[1],5.4,5);fst(x,P.pauldron?lg(x,shF[0]-5,shF[1]-5,shF[0]+5,shF[1]+5,P.pauldron):rg(x,shF[0],shF[1],6,[S[0],S[1],S[2]]),1);
 ell(x,grip[0],grip[1],3.8,3.6);fst(x,rg(x,grip[0],grip[1],4,[S[0],S[1],S[2]]),1)}
// toucado listrado (nemes)
function nemesH(x,c1,c2){const P=[[-1,-9],[-9,-6],[-12,4],[-10,15],[-4,13],[-3,4],[2,1]];pth(x,P);fst(x,c1,1);x.save();pth(x,P);x.clip();x.fillStyle=c2;for(let i=0;i<9;i++)x.fillRect(-14,-10+i*3,18,1.4);x.restore();pth(x,P);x.strokeStyle=OL;x.lineWidth=1;x.stroke()}
// colar largo (usekh)
function usekh(x,cx,cy,r,cols){for(let i=cols.length-1;i>=0;i--){x.beginPath();x.ellipse(cx,cy,r+i*2.6,(r+i*2.6)*.55,0,.15,Math.PI-.15);x.strokeStyle=OL;x.lineWidth=3.4;x.stroke();x.strokeStyle=cols[i];x.lineWidth=2.2;x.stroke()}
 x.fillStyle='#fff6c0';for(let i=0;i<7;i++){const a=.35+i*.4;x.beginPath();x.arc(cx+Math.cos(a)*(r+cols.length*2.6-1),cy+Math.sin(a)*(r+cols.length*2.6-1)*.55,.8,0,7);x.fill()}}
// khopesh
function khopesh(x){limb(x,[-6,0],[6,0],1.7,1.7,lg(x,0,-2,0,2,['#2a1a0e','#7a5a32','#2a1a0e']),.7);ell(x,6,0,2.6,2.2);fst(x,'#e0b33a',.6);
 pth(x,[[7,-1.8],[15,-2.4],[23,-13,33,-5],[34,0],[25,-4,17,2],[7,1.8]]);fst(x,lg(x,7,-10,30,2,['#ffffff','#e8eef6','#9aa6b8','#e0b33a']),1);
 x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=.9;x.beginPath();x.moveTo(9,-1);x.lineTo(15,-1.4);x.quadraticCurveTo(22,-9,30,-5);x.stroke();
 x.fillStyle='#ffffff';x.beginPath();x.moveTo(30,-10);x.lineTo(31,-7);x.lineTo(34,-6);x.lineTo(31,-5);x.lineTo(30,-2);x.lineTo(29,-5);x.lineTo(26,-6);x.lineTo(29,-7);x.fill()}

// ---------- Anúbite ----------
function drawAnubita(x,F,tc){const J=['#55556a','#22222c','#0a0a10'],GO=['#ffe9a0','#e0b33a','#8a5a10'];
 egHum(x,F,tc,{skin:['#4a4a58','#24242e','#0c0c12'],kilt:['#2a2a34','#0e0e14'],shin:['#ffe08a','#a8741a'],foot:'#3a2a18',pauldron:GO,
  legDeco:(x,h,kn,ft,k)=>{ell(x,kn[0],kn[1],3.6,2.6);fst(x,shade('#e0b33a',k),.7)},
  armDeco:(x,sh,e,h,k)=>{const m=[(e[0]*.4+h[0]*.6),(e[1]*.4+h[1]*.6)];limb(x,[(e[0]+m[0])/2,(e[1]+m[1])/2],[(m[0]+h[0])/2,(m[1]+h[1])/2],4,3.6,shade('#e0b33a',k),.8);x.strokeStyle=shade('#1a3a8a',k);x.lineWidth=1;x.beginPath();x.moveTo(m[0]-3,m[1]);x.lineTo(m[0]+3,m[1]);x.stroke()},
  apron:(x,y0)=>{pth(x,[[-4,-38+y0],[4,-38+y0],[5,-22+y0],[-5,-22+y0]]);fst(x,lg(x,-5,0,5,0,GO),.8);x.fillStyle='#1a3a8a';for(let i=0;i<4;i++)x.fillRect(-4,-34+i*3.4+y0,8,1.4)},
  chest:(x,y0)=>{pth(x,[[-11,-52+y0],[11,-52+y0],[9,-42+y0],[-9,-42+y0]]);fst(x,lg(x,0,-52+y0,0,-42+y0,['#3a3a46','#121218']),.9);
   x.strokeStyle='#e0b33a';x.lineWidth=.7;for(let r=0;r<3;r++)for(let i=0;i<6;i++){x.beginPath();x.arc(-8+i*3.2+(r%2)*1.6,-49+r*3+y0,1.5,0,Math.PI);x.stroke()}
   usekh(x,0,-62+y0,6,['#e0b33a','#1a3a8a','#e0b33a','#2fb0a0'])},
  head:(x,at)=>{nemesH(x,'#e0b33a','#1a3a8a');
   pth(x,[[-4,-5],[-7,-21],[-1,-8]]);fst(x,lg(x,-7,-21,-1,-5,J),1);pth(x,[[-5,-8],[-6,-17],[-2.4,-8]]);fst(x,'#c8901a',0);
   pth(x,[[0,-7],[2,-24],[5,-6]]);fst(x,lg(x,0,-24,5,-6,J),1);pth(x,[[1.4,-8],[2.4,-20],[4,-8]]);fst(x,'#e0b33a',0);
   ell(x,0,-1,7,6.4);fst(x,rg(x,-1,-3,8,J),1.1);
   pth(x,[[3,-5],[12,-3.4],[18,-1.6],[19,1],[16,2.6],[10,2],[3,3]]);fst(x,lg(x,3,-5,3,3,[J[0],J[1],J[2]]),1);ell(x,18.2,-.4,1.4,1.1);x.fillStyle='#000';x.fill();
   const op=at?(at===2?.35:.2):.05;x.save();x.translate(4,2);x.rotate(op);pth(x,[[0,0],[13,0],[12,2.4],[0,3]]);fst(x,J[1],.8);x.fillStyle='#fff6dc';for(let i=0;i<3;i++){x.beginPath();x.moveTo(5+i*2.6,0);x.lineTo(5.8+i*2.6,-1.8);x.lineTo(6.6+i*2.6,0);x.fill()}x.restore();
   glowEye(x,4.4,-3,1.2,'#ffd23a');x.strokeStyle='#e0b33a';x.lineWidth=.8;x.beginPath();x.moveTo(2,-3.6);x.lineTo(8,-3.4);x.lineTo(9,-2);x.stroke();
   x.fillStyle='#e0b33a';x.fillRect(-4,-8,7,1.6)},
  weapon:(x)=>khopesh(x)})}

// ---------- Vingador de Hórus ----------
function drawVingador(x,F,tc){const BL=['#6a9ae8','#1f4fa8','#0a2058'],GO=['#ffe9a0','#e0b33a','#8a5a10'];
 egHum(x,F,tc,{skin:['#e8b088','#b07848','#6a4428'],kilt:['#f6f2e4','#c8c0a8'],shin:['#ffe08a','#a8741a'],foot:'#6a4a22',pauldron:BL,
  legDeco:(x,h,kn,ft,k)=>{x.strokeStyle=shade('#1f4fa8',k);x.lineWidth=1.2;x.beginPath();x.moveTo(kn[0]-3.6,kn[1]+5);x.lineTo(kn[0]+3.6,kn[1]+5);x.moveTo(kn[0]-3.4,kn[1]+8);x.lineTo(kn[0]+3.4,kn[1]+8);x.stroke()},
  armDeco:(x,sh,e,h,k)=>{const m=[(e[0]+h[0])/2,(e[1]+h[1])/2];limb(x,m,[(m[0]+h[0])/2,(m[1]+h[1])/2],4,3.6,shade('#e0b33a',k),.8);x.strokeStyle=shade('#1f4fa8',k);x.lineWidth=1;x.beginPath();x.moveTo(m[0]-3,m[1]+1);x.lineTo(m[0]+3,m[1]+1);x.stroke()},
  apron:(x,y0)=>{pth(x,[[-5,-38+y0],[5,-38+y0],[6,-22+y0],[0,-20+y0],[-6,-22+y0]]);fst(x,lg(x,-5,0,5,0,BL),.8);x.fillStyle='#e0b33a';for(let i=0;i<4;i++)x.fillRect(-5,-35+i*3.6+y0,10,1.3)},
  chest:(x,y0)=>{pth(x,[[-12,-54+y0],[12,-54+y0],[10,-42+y0],[-10,-42+y0]]);fst(x,lg(x,0,-54+y0,0,-42+y0,[BL[0],BL[1],BL[2]]),.9);
   for(let r=0;r<3;r++)for(let i=0;i<6;i++){pth(x,[[-10+i*4+(r%2)*2,-52+r*3.4+y0],[-8+i*4+(r%2)*2,-49+r*3.4+y0],[-6+i*4+(r%2)*2,-52+r*3.4+y0]]);fst(x,r%2?'#e0b33a':'#5a8ad8',.4)}
   usekh(x,0,-62+y0,6,['#e0b33a','#1f4fa8','#e0b33a','#c0392b'])},
  front:(x,y0,at)=>{x.save();x.translate(-11,-47+y0+(at===1?-4:0));ell(x,0,0,9.5,11.5);fst(x,rg(x,-2,-3,12,['#fff0a8','#e0b33a','#8a5a10']),1.2);
   ell(x,0,0,7,8.8);fst(x,rg(x,-1,-2,9,BL),.8);
   x.strokeStyle='#ffe08a';x.lineWidth=1.1;x.beginPath();x.moveTo(-4.6,-1.6);x.quadraticCurveTo(0,-5,4.6,-1.6);x.quadraticCurveTo(0,1.6,-4.6,-1.6);x.moveTo(-1,0);x.lineTo(-1.6,5);x.moveTo(1.4,.2);x.quadraticCurveTo(4.6,3,3,6);x.stroke();
   ell(x,0,-1.6,1.5,1.5);x.fillStyle='#0a0a20';x.fill();x.fillStyle=tc;x.beginPath();x.arc(0,-8,1.6,0,7);x.fill();x.restore()},
  head:(x,at)=>{nemesH(x,'#1f4fa8','#e0b33a');
   ell(x,0,-1,7,7.2);fst(x,rg(x,-1,-3,8,BL),1.1);
   x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=.6;for(let i=0;i<4;i++){x.beginPath();x.arc(-2+i*1.6,1+i,3,3.4,4.6);x.stroke()}
   pth(x,[[1,-4],[6,-5],[7,0],[3,3],[0,1]]);fst(x,'#f4f0e0',.6);
   pth(x,[[5,-3.6],[11,-3,14,1.4],[12,5],[10,2],[6,2]]);fst(x,lg(x,5,-4,14,5,['#ffe9a0','#e0a020','#8a5a10']),.9);
   ell(x,3.6,-2.4,1.9,1.7);fst(x,rg(x,3.6,-2.4,2,['#fff6a0','#e0a020']),.5);ell(x,3.9,-2.4,.8,1);x.fillStyle='#000';x.fill();
   x.strokeStyle='#0a0a20';x.lineWidth=1.1;x.beginPath();x.moveTo(1.4,-2.4);x.lineTo(-2,-2.6);x.moveTo(3,-.6);x.lineTo(2.4,4);x.stroke();
   pth(x,[[-6,-6],[6,-7],[7,-9],[-6,-8.6]]);fst(x,'#e0b33a',.7);sunDisc(x,0,-12,3.2)},
  weapon:(x,at)=>{limb(x,[-20,0],[40,0],1.5,1.5,lg(x,0,-2,0,2,['#5a3a18','#c8a060','#5a3a18']),.7);
   for(const p of[-18,0,14]){pth(x,[[p-1.4,-2.2],[p+1.4,-2.2],[p+1.4,2.2],[p-1.4,2.2]]);fst(x,'#e0b33a',.5)}
   pth(x,[[40,-2],[44,-5.4],[55,0],[44,5.4],[40,2]]);fst(x,lg(x,40,-5,55,5,['#fff6c0','#e0b33a','#8a5a10']),1);
   x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=.6;x.beginPath();x.moveTo(42,0);x.lineTo(53,0);x.stroke();
   x.fillStyle=tc;x.beginPath();x.moveTo(36,-1.4);x.lineTo(30,-6);x.lineTo(28,-1);x.fill()}})}

// ---------- Múmia ----------
function drawMumia(x,F,tc){const L=['#f2e8cc','#c8b488','#7a6a48'];
 const wraps=(x,a,b,w,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1];x.strokeStyle=`rgba(90,70,40,${.55*k})`;x.lineWidth=.7;for(let i=1;i<5;i++){const t=i/5,px=a[0]+dx*t,py=a[1]+dy*t,L2=Math.hypot(dx,dy)||1,nx=-dy/L2,ny=dx/L2;x.beginPath();x.moveTo(px-nx*w,py-ny*w-1.2);x.lineTo(px+nx*w,py+ny*w+1.2);x.stroke()}};
 egHum(x,F,tc,{skin:L,kilt:['#e8dcb8','#a8946a'],foot:'#a8946a',reach:true,
  legDeco:(x,h,kn,ft,k)=>{wraps(x,h,kn,5,k);wraps(x,kn,ft,4,k)},
  armDeco:(x,sh,e,h,k)=>{wraps(x,sh,e,4.4,k);wraps(x,e,h,3.8,k);x.save();x.translate(e[0],e[1]+3);x.rotate(F.walk?Math.sin(F.ph)*.3:.1);pth(x,[[-1.2,0],[1.2,0],[1.6,9],[0,11],[-1.2,8]]);fst(x,shade('#d8c8a0',k),.5);x.restore()},
  apron:(x,y0)=>{x.save();x.translate(-8,-24+y0);x.rotate(F.walk?Math.sin(F.ph+1)*.25:.05);pth(x,[[-1.4,0],[1.4,0],[1.8,10],[-.4,13],[-1.4,9]]);fst(x,'#c8b488',.5);x.restore()},
  chest:(x,y0)=>{x.strokeStyle='rgba(90,70,40,.55)';x.lineWidth=.8;for(let i=0;i<8;i++){x.beginPath();x.moveTo(-12,-60+i*3+y0);x.lineTo(12,-57+i*3+y0+(i%2?-2:1));x.stroke()}
   x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=.6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-10,-58+i*5+y0);x.lineTo(6,-56+i*5+y0);x.stroke()}
   usekh(x,0,-62+y0,5,['#e0b33a','#2f8fb0','#e0b33a']);
   x.save();x.translate(0,-52+y0);ell(x,0,0,3.2,2.6);fst(x,rg(x,-1,-1,3.4,['#7af0d0','#1f8a8a','#0a3a3a']),.8);pth(x,[[-3,-.6],[-8,-3],[-7,1]]);fst(x,'#e0b33a',.5);pth(x,[[3,-.6],[8,-3],[7,1]]);fst(x,'#e0b33a',.5);x.restore()},
  head:(x,at)=>{ell(x,0,-1,6.8,7.4);fst(x,rg(x,-2,-3,8,L),1.1);
   x.strokeStyle='rgba(90,70,40,.6)';x.lineWidth=.8;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-7,-7+i*2.6);x.lineTo(7,-6+i*2.6+(i%2?-1.6:.8));x.stroke()}
   pth(x,[[-2,-4.4],[7,-4],[7,-.6],[-2,-1]]);fst(x,'#1a120a',0);glowEye(x,2.4,-2.4,1.1,'#3affc8');glowEye(x,5.6,-2.3,1,'#3affc8');
   if(at){pth(x,[[2,2],[6.6,2],[6,4.6],[2.4,4.4]]);fst(x,'#1a0a08',.5)}
   x.save();x.translate(-6,1);x.rotate(F.walk?Math.sin(F.ph)*.3:.2);pth(x,[[-1,0],[1,0],[1.4,8],[-.6,10]]);fst(x,'#d8c8a0',.5);x.restore()}})}

// ---------- Wadjet ----------
function drawWadjet(x,F,tc){const C=['#8af0a0','#1f9e5a','#0c5a32','#063a1e','#f2e6a0'],GO='#e0b33a',y0=-F.bob*.5,ph=F.walk?F.ph:0,at=F.atk;
 const pts=[];for(let i=0;i<=40;i++){const t=i/40,th=Math.PI*.2+t*Math.PI*2.1,rx=21-t*8,ry=8-t*3;pts.push([-4+Math.cos(th)*rx+Math.sin(ph+t*6)*1.1,-12+Math.sin(th)*ry])}
 const last=pts[40],hx=at===1?0:at===2?16:6,hy=at===1?-62:at===2?-54:-60,neck=[];
 for(let i=1;i<=18;i++){const t=i/18,bz=(a,b,c,d)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d;neck.push([bz(last[0],last[0]+8,hx-4,hx),bz(last[1],last[1]-16,hy+22+Math.sin(ph)*1.5,hy+4)])}
 scaleTube(x,pts,2,8.5,C,true);
 // capelo aberto ornamentado
 const hc=neck[12],hw=13;
 const hood=[[hc[0]+1,hc[1]-14],[hc[0]+hw,hc[1]-10,hc[0]+hw-1,hc[1]+4],[hc[0]+4,hc[1]+16],[hc[0]-4,hc[1]+16],[hc[0]-hw+1,hc[1]+4],[hc[0]-hw,hc[1]-10,hc[0]-1,hc[1]-14]];
 pth(x,hood);fst(x,lg(x,hc[0]-hw,0,hc[0]+hw,0,[C[2],C[1],C[0],C[1],C[2]]),1.3);
 x.save();pth(x,hood);x.clip();x.strokeStyle=GO;x.lineWidth=1.6;pth(x,[[hc[0]+1,hc[1]-12],[hc[0]+hw-2,hc[1]-9,hc[0]+hw-3,hc[1]+4],[hc[0]+3,hc[1]+14]]);x.stroke();pth(x,[[hc[0]-1,hc[1]-12],[hc[0]-hw+2,hc[1]-9,hc[0]-hw+3,hc[1]+4],[hc[0]-3,hc[1]+14]]);x.stroke();
 x.strokeStyle='rgba(6,40,24,.6)';x.lineWidth=.6;for(let r=0;r<6;r++)for(let i=-3;i<=3;i++){x.beginPath();x.arc(hc[0]+i*3.4+(r%2)*1.7,hc[1]-10+r*4,1.8,0,Math.PI);x.stroke()}x.restore();
 for(const s of[-1,1]){x.save();x.translate(hc[0]+s*7,hc[1]-2);ell(x,0,0,2.8,2);fst(x,GO,.6);ell(x,0,0,1.2,1.2);fst(x,s>0?tc:'#2fc8d0',.4);x.restore()}
 scaleTube(x,neck,8.5,5,C,true);
 for(let i=3;i<17;i+=2){const p=neck[i];pth(x,[[p[0]-3.4,p[1]-.8],[p[0]+3.4,p[1]-.8],[p[0]+3,p[1]+1.2],[p[0]-3,p[1]+1.2]]);fst(x,lg(x,0,p[1]-1,0,p[1]+1,['#fff8c8','#d8c070']),.4)}
 const hp=neck[17],hq=neck[15];snakeHead(x,[hp[0]+1,hp[1]],Math.atan2(hp[1]-hq[1],hp[0]-hq[0])*.2+(at===2?.25:-.1),1.25,at===2?.6:at===1?.35:.15,C,'#ffd23a');
 x.save();x.translate(hp[0]+1,hp[1]-4);pth(x,[[-5,0],[4,-1],[4,1],[-5,2]]);fst(x,GO,.5);x.restore();
 if(at===2){x.fillStyle='rgba(140,255,120,.9)';for(let i=0;i<5;i++){const px=hp[0]+16+i*5,py=hp[1]+1+i*.6;x.beginPath();x.moveTo(px,py-2);x.quadraticCurveTo(px+2,py,px,py+1.6);x.quadraticCurveTo(px-2,py,px,py-2);x.fill()}}}

// ---------- Petsuchos ----------
function drawPetsuchos(x,F,tc){const C=['#a0b868','#566e30','#24341a'],BE='#e0d8a8',GO='#e0b33a',y0=-F.bob*.4,at=F.atk,sw=F.walk?Math.sin(F.ph):0;
 // cauda
 const tp=[];for(let i=0;i<=12;i++){const t=i/12;tp.push([-22-t*42,-13+t*7+Math.sin(t*3+sw)*t*4,7.5*(1-t)+1])}
 x.beginPath();tp.forEach((p,i)=>i?x.lineTo(p[0],p[1]-p[2]+y0):x.moveTo(p[0],p[1]-p[2]+y0));for(let i=12;i>=0;i--)x.lineTo(tp[i][0],tp[i][1]+p2(tp[i][2])+y0);x.closePath();
 function p2(r){return r*.8}
 fst(x,lg(x,0,-20+y0,0,-4+y0,[C[1],C[2]]),1.2);
 for(let i=1;i<11;i++){const p=tp[i];pth(x,[[p[0]-2,p[1]-p[2]+y0],[p[0],p[1]-p[2]-3.6+y0],[p[0]+2,p[1]-p[2]+y0]]);fst(x,i%3?C[1]:GO,.6)}
 // patas (longe)
 const cleg=(hip,s,k,front)=>{const el=[hip[0]+(front?4:-4)+s*3,hip[1]+3],ft=[hip[0]+(front?7:-2)+s*5,-2];limb(x,hip,el,4.6,3.4,shade(C[1],k),1);limb(x,el,ft,3.4,2.6,shade(C[1],k*.9),1);x.strokeStyle=shade('#e8e0c0',k);x.lineWidth=1;for(let i=0;i<3;i++){x.beginPath();x.moveTo(ft[0],ft[1]);x.lineTo(ft[0]+4+i*1.4,ft[1]+1.6-i*.4);x.stroke()}};
 cleg([-14,-12+y0],-sw,.7,false);cleg([14,-12+y0],sw,.7,true);
 // corpo
 const body=[[-24,-12+y0],[-22,-25+y0,0,-26+y0],[18,-24+y0],[28,-18+y0],[26,-8+y0],[0,-4+y0],[-22,-6+y0]];pth(x,body);fst(x,rg(x,-2,-22+y0,28,[C[0],C[1],C[2]]),1.3);
 pth(x,[[-20,-8+y0],[0,-5.6+y0],[24,-9+y0],[22,-6+y0],[0,-3.6+y0],[-20,-6+y0]]);fst(x,BE,.6);
 // escudos dorsais com adornos dourados
 for(let r=0;r<2;r++)for(let i=0;i<7;i++){const cx=-18+i*6+r*3,cy=-22+r*5+y0-Math.sin(i/6*Math.PI)*2;pth(x,[[cx-2.4,cy+1.6],[cx-2,cy-1.6],[cx,cy-2.6],[cx+2,cy-1.6],[cx+2.4,cy+1.6]]);fst(x,lg(x,cx,cy-3,cx,cy+2,r?[C[0],C[1]]:[i%2?'#fff0a0':C[0],i%2?GO:C[1]]),.6)}
 x.strokeStyle=GO;x.lineWidth=1.6;x.beginPath();x.moveTo(-6,-26+y0);x.quadraticCurveTo(-4,-14+y0,-6,-6+y0);x.stroke();x.fillStyle='#2fc8d0';for(let i=0;i<3;i++){x.beginPath();x.arc(-5.4,-22+i*6+y0,1.3,0,7);x.fill()}
 cleg([-16,-10+y0],sw,1,false);cleg([16,-10+y0],-sw,1,true);
 // colar
 pth(x,[[20,-24+y0],[25,-23+y0],[27,-10+y0],[22,-9+y0]]);fst(x,lg(x,20,0,27,0,['#fff0a0',GO,'#8a5a10']),.8);ell(x,24,-16+y0,1.8,1.8);fst(x,tc,.4);
 // cabeça e mandíbulas
 const op=at===1?.25:at===2?.12:.04;x.save();x.translate(26,-16+y0);
 x.save();x.translate(0,3);x.rotate(op);pth(x,[[0,0],[30,1],[32,3],[2,5]]);fst(x,lg(x,0,0,0,5,[C[1],BE]),1);x.fillStyle='#fff8dc';for(let i=0;i<8;i++){x.beginPath();x.moveTo(5+i*3.4,1);x.lineTo(6+i*3.4,-1.4);x.lineTo(7+i*3.4,1);x.fill()}x.restore();
 pth(x,[[-2,-8],[8,-8],[30,-3],[34,-1],[33,2],[2,3],[-2,2]]);fst(x,lg(x,0,-8,0,3,[C[0],C[1],C[2]]),1.1);
 x.fillStyle='#fff8dc';for(let i=0;i<8;i++){x.beginPath();x.moveTo(5+i*3.4,2.4);x.lineTo(6+i*3.4,4.6);x.lineTo(7+i*3.4,2.4);x.fill()}
 x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.6;for(let i=0;i<5;i++){x.beginPath();x.arc(10+i*4.4,-3.6,1.6,Math.PI,0);x.stroke()}
 ell(x,31,-2.4,1.8,1.4);fst(x,C[1],.6);ell(x,4,-8,3.4,2.6);fst(x,C[1],1);ell(x,4.6,-8.4,1.8,1.4);fst(x,rg(x,4.6,-8.4,2,['#fff6a0','#e0a020']),.4);x.fillStyle='#000';x.fillRect(4.3,-9.6,.8,2.4);
 // coroa solar com plumas
 pth(x,[[-2,-11],[0,-26],[2,-11]]);fst(x,lg(x,0,-26,0,-11,['#fff0a0',GO]),.6);pth(x,[[2,-11],[5,-27],[6,-11]]);fst(x,lg(x,0,-27,0,-11,['#2fc8d0','#1a6a8a']),.6);
 pth(x,[[-4,-10],[8,-10],[8,-7],[-4,-7]]);fst(x,GO,.6);sunDisc(x,3,-14,4.4);
 if(at===2){x.strokeStyle='rgba(255,230,120,.9)';x.lineWidth=1.4;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(8,-14+i*2);x.lineTo(22,-16+i*5);x.stroke()}x.fillStyle='#fffbe0';x.beginPath();x.moveTo(3,-21);x.lineTo(4,-15);x.lineTo(10,-14);x.lineTo(4,-13);x.lineTo(3,-7);x.lineTo(2,-13);x.lineTo(-4,-14);x.lineTo(2,-15);x.fill()}
 x.restore()}

// ---------- perna de quadrúpede ----------
function canLeg(x,hip,sw,k,C,w,front,len){const kn=[hip[0]+(front?1:-3)+sw*5,hip[1]+len*.52],pw=[hip[0]+sw*8+(front?2:0),-3];
 limb(x,hip,kn,w,w*.62,lg(x,hip[0]-w,0,hip[0]+w,0,[shade(C[2],k),shade(C[1],k),shade(C[0],k)]),1.1);limb(x,kn,pw,w*.62,w*.48,shade(C[1],k*.92),1.1);
 ell(x,pw[0]+2,pw[1]+1,w*.75,w*.42);fst(x,shade(C[2],k*1.15),.9);x.fillStyle='#e8e0cc';for(let i=0;i<3;i++){x.beginPath();x.moveTo(pw[0]+2+i*1.6,pw[1]+1.4);x.lineTo(pw[0]+3+i*1.6,pw[1]+3.4);x.lineTo(pw[0]+3.6+i*1.6,pw[1]+1.4);x.fill()}return[kn,pw]}

// ---------- Animal de Set ----------
function drawAnimalset(x,F,tc){const C=['#b4553e','#6e2a1e','#36110a'],GO='#e0b33a',y0=-F.bob,at=F.atk,lu=at===1?3:at===2?8:0;
 // cauda bifurcada erguida
 x.save();x.translate(-22,-36+y0);x.rotate(F.walk?Math.sin(F.ph)*.1:0);x.strokeStyle=OL;x.lineWidth=4.4;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-10,-6,-8,-24);x.moveTo(-8,-24);x.lineTo(-13,-31);x.moveTo(-8,-24);x.lineTo(-4,-32);x.stroke();x.strokeStyle=C[1];x.lineWidth=2.6;x.stroke();x.restore();
 canLeg(x,[-18,-30+y0],F.leg2,.7,C,4.6,false,27);canLeg(x,[13,-31+y0],F.leg,.7,C,4,true,28);
 pth(x,[[-25,-34+y0],[-22,-43+y0,-6,-41+y0],[8,-42+y0],[18,-45+y0],[24,-37+y0],[18,-27+y0],[4,-29+y0,-10,-26+y0],[-21,-28+y0]]);fst(x,rg(x,-4,-40+y0,26,[C[0],C[1],C[2]]),1.3);
 x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.8;for(let i=0;i<4;i++){x.beginPath();x.moveTo(2+i*3.4,-38+y0);x.quadraticCurveTo(4+i*3.4,-33+y0,2+i*3.4,-30+y0);x.stroke()}
 x.strokeStyle='rgba(255,170,130,.35)';x.lineWidth=1.2;x.beginPath();x.moveTo(-20,-37+y0);x.quadraticCurveTo(-4,-42+y0,14,-43+y0);x.stroke();
 canLeg(x,[-14,-30+y0],F.leg,1,C,4.8,false,27);canLeg(x,[17,-31+y0],F.leg2,1,C,4.2,true,28);
 // pescoço e coleira
 limb(x,[16,-38+y0],[28+lu*.6,-54+y0],7,4.8,lg(x,14,0,30,0,[C[2],C[1],C[0]]),1.2);
 x.save();x.translate(23+lu*.3,-46+y0);x.rotate(-.9);pth(x,[[-6,-2],[6,-2],[6,2],[-6,2]]);fst(x,lg(x,0,-2,0,2,['#fff0a0',GO,'#8a5a10']),.8);ell(x,0,0,1.7,1.7);fst(x,tc,.4);x.restore();
 // cabeça
 x.save();x.translate(30+lu,-56+y0);if(at===2)x.rotate(.15);
 pth(x,[[-4,-4],[-6,-19],[-1,-20],[0,-6]]);fst(x,lg(x,-6,-20,0,-4,[C[0],C[1],C[2]]),1);pth(x,[[-4.4,-7],[-5,-17],[-2,-17.4],[-1.4,-7]]);fst(x,'#2a0a06',0);
 pth(x,[[0,-5],[1,-21],[6,-21],[4,-4]]);fst(x,lg(x,0,-21,6,-4,[C[0],C[1],C[2]]),1);
 ell(x,0,-1,6.4,5.4);fst(x,rg(x,-1,-3,7,[C[0],C[1],C[2]]),1.1);
 pth(x,[[3,-4.4],[10,-4,15,-1],[17,2.6],[14,3.4],[8,1.6],[3,2.6]]);fst(x,lg(x,3,-5,3,3,[C[0],C[1],C[2]]),1);ell(x,16.4,2.4,1.2,1);x.fillStyle='#000';x.fill();
 const op=at?(at===2?.4:.25):.06;x.save();x.translate(4,2.4);x.rotate(op);pth(x,[[0,0],[11,1.4],[10,3],[0,3]]);fst(x,C[2],.8);x.fillStyle='#fff6dc';for(let i=0;i<3;i++){x.beginPath();x.moveTo(4+i*2.6,.6);x.lineTo(4.8+i*2.6,-1.4);x.lineTo(5.6+i*2.6,.8);x.fill()}x.restore();
 glowEye(x,3.6,-2.2,1.1,'#ff3a1a');x.strokeStyle='#000';x.lineWidth=1;x.beginPath();x.moveTo(1,-4);x.lineTo(6,-3);x.stroke();x.restore()}

// ---------- Lobo de Fenrir ----------
function chainLink(x,cx,cy,a){x.beginPath();x.ellipse(cx,cy,3,1.8,a,0,7);x.strokeStyle=OL;x.lineWidth=2.4;x.stroke();x.strokeStyle='#9aa0aa';x.lineWidth=1.2;x.stroke();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=.5;x.beginPath();x.ellipse(cx,cy,3,1.8,a,3.6,4.8);x.stroke()}
function drawLobo(x,F,tc){const C=['#7a7e8a','#383a44','#121318'],y0=-F.bob,at=F.atk,lu=at===1?4:at===2?10:0,sw=F.walk?Math.sin(F.ph):0;
 // cauda espessa
 x.save();x.translate(-30,-40+y0);x.rotate(.5+sw*.12);furEll(x,-10,4,13,5.4,12,.25,.2);fst(x,lg(x,-22,0,0,0,[C[0],C[1],C[2]]),1.1);x.restore();
 canLeg(x,[-20,-31+y0],F.leg2,.7,C,7,false,28);const [,pfB]=canLeg(x,[14,-33+y0],F.leg,.7,C,6.4,true,30);
 furEll(x,-4,-39+y0,28,14,26,.14,-.05);fst(x,rg(x,-6,-46+y0,30,[C[0],C[1],C[2]]),1.3);
 x.strokeStyle='rgba(200,205,220,.3)';x.lineWidth=.8;for(let i=0;i<12;i++){x.beginPath();x.moveTo(-28+i*4.6,-46+y0+Math.sin(i)*2);x.lineTo(-26+i*4.6,-39+y0+Math.sin(i)*2);x.stroke()}
 furEll(x,16,-42+y0,15,17,18,.2,.25);fst(x,rg(x,12,-50+y0,20,[C[0],C[1],C[2]]),1.2);
 const [knF,pfF]=canLeg(x,[-14,-31+y0],F.leg,1,C,7.4,false,28);canLeg(x,[20,-33+y0],F.leg2,1,C,6.8,true,30);
 // grilhões quebrados nas patas
 const shackle=(p,k)=>{ell(x,p[0]+1,p[1]-6,4.6,2.2);fst(x,shade('#6a6e78',k),1);chainLink(x,p[0]-3,p[1]-2.4,1.2);chainLink(x,p[0]-6,p[1]+.6,.3)};
 shackle(pfF,1);shackle([20+F.leg2*8+2,-3],1);
 // coleira de ferro com corrente partida
 x.save();x.translate(22+lu*.4,-48+y0);x.rotate(-.7);pth(x,[[-9,-2.6],[9,-2.6],[9,2.6],[-9,2.6]]);fst(x,lg(x,0,-3,0,3,['#b8bcc8','#5a5e68','#2a2c32']),1);x.fillStyle='#d8dce4';for(let i=0;i<4;i++){x.beginPath();x.arc(-6+i*4,0,.9,0,7);x.fill()}x.restore();
 chainLink(x,18+lu*.4,-38+y0,1.3);chainLink(x,16+lu*.4,-33+y0,.4);chainLink(x,17+lu*.4,-28+y0,1.2);
 // cabeça rosnando
 x.save();x.translate(30+lu,-54+y0);x.scale(1.2,1.2);if(at===2)x.rotate(.12);
 pth(x,[[-5,-4],[-9,-15],[-1,-8]]);fst(x,C[1],1);pth(x,[[-1,-7],[1,-16],[4,-6]]);fst(x,lg(x,0,-16,4,-6,[C[0],C[1]]),1);
 furEll(x,0,0,9,8,14,.16,0);fst(x,rg(x,-1,-2,10,[C[0],C[1],C[2]]),1.1);
 pth(x,[[4,-4],[13,-3.4],[17,-1],[16,2.4],[5,3]]);fst(x,lg(x,4,-4,4,3,[C[0],C[1]]),1);ell(x,16.4,-1.4,1.7,1.3);x.fillStyle='#050505';x.fill();
 x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=.6;x.beginPath();x.moveTo(7,-4);x.quadraticCurveTo(9,-6,11,-3.6);x.moveTo(9,-4);x.quadraticCurveTo(11,-6,13,-3.4);x.stroke();
 const jw=at?(at===2?.5:.35):.2;x.save();x.translate(5,3);x.rotate(jw);pth(x,[[0,0],[11,-.4],[10,3],[0,3.6]]);fst(x,C[1],1);x.fillStyle='#fff6dc';for(let i=0;i<3;i++){x.beginPath();x.moveTo(3+i*3,0);x.lineTo(3.8+i*3,-2.4);x.lineTo(4.6+i*3,0);x.fill()}x.restore();
 pth(x,[[5,2.6],[15,2.4],[14,3.8+jw*10],[5,3.4+jw*8]]);fst(x,'#7a1414',0);
 x.fillStyle='#fff6dc';for(let i=0;i<4;i++){x.beginPath();x.moveTo(6+i*2.4,2.4);x.lineTo(6.8+i*2.4,5+(i===0?1.6:0));x.lineTo(7.6+i*2.4,2.4);x.fill()}
 glowEye(x,4,-3.4,1.5,'#ffb020');x.strokeStyle='#000';x.lineWidth=1.1;x.beginPath();x.moveTo(.8,-5.6);x.lineTo(7.4,-4);x.stroke();x.restore()}

// ---------- Gato de Freya ----------
function drawGato(x,F,tc){const C=['#ffffff','#d4d8e2','#8a92a4'],GO='#e0b33a',y0=-F.bob,at=F.atk,lu=at===1?4:at===2?10:0,sw=F.walk?Math.sin(F.ph):0;
 x.save();x.translate(-24,-32+y0);x.rotate(-.6+sw*.15);furEll(x,-5,0,6,3.4,8,.2,0);fst(x,lg(x,-11,0,0,0,['#3a3e48',C[1]]),1);x.restore();
 canLeg(x,[-17,-27+y0],F.leg2,.72,C,6.4,false,24);canLeg(x,[12,-28+y0],F.leg,.72,C,5.6,true,25);
 furEll(x,-3,-33+y0,23,12,22,.1,-.05);fst(x,rg(x,-6,-40+y0,26,[C[0],C[1],C[2]]),1.3);
 x.fillStyle='rgba(110,118,136,.45)';for(let i=0;i<12;i++){x.beginPath();x.ellipse(-20+h2(i,1,3)*36,-40+h2(i,2,3)*12+y0,1.3,.9,0,0,7);x.fill()}
 furEll(x,13,-35+y0,11,12,14,.16,0);fst(x,rg(x,10,-40+y0,14,[C[0],C[1],C[2]]),1.1);
 canLeg(x,[-12,-27+y0],F.leg,1,C,6.8,false,24);canLeg(x,[16,-28+y0],F.leg2,1,C,6,true,25);
 // colar dourado rúnico
 x.save();x.translate(18+lu*.4,-40+y0);x.rotate(-.8);pth(x,[[-8,-2.4],[8,-2.4],[8,2.4],[-8,2.4]]);fst(x,lg(x,0,-3,0,3,['#fff0a0',GO,'#8a5a10']),.9);
 x.strokeStyle='#5a3a08';x.lineWidth=.6;for(let i=0;i<4;i++){const px=-6+i*3.6;x.beginPath();x.moveTo(px,-1.6);x.lineTo(px,1.6);x.moveTo(px,-1.6);x.lineTo(px+1.4,-.2);x.stroke()}x.restore();
 x.save();x.translate(20+lu*.4,-35+y0);pth(x,[[0,-1],[2.6,1.6],[0,4.4],[-2.6,1.6]]);fst(x,tc,.6);x.restore();
 // cabeça de lince
 x.save();x.translate(24+lu,-46+y0);if(at===2)x.rotate(.12);
 const ear=(ex,k)=>{pth(x,[[ex-4,-4],[ex-1,-16],[ex+3,-4]]);fst(x,shade(C[1],k),1);pth(x,[[ex-2.6,-6],[ex-1,-13],[ex+1.6,-6]]);fst(x,'#e8b0b8',0);x.strokeStyle='#1a1a20';x.lineWidth=1.4;x.lineCap='round';x.beginPath();x.moveTo(ex-1,-16);x.lineTo(ex-1.4,-21);x.stroke()};
 ear(-3,.8);ear(4,1);
 furEll(x,0,0,9,8,14,.1,0);fst(x,rg(x,-1,-2,10,[C[0],C[1],C[2]]),1.1);
 furEll(x,1,5,9,4,12,.35,0);fst(x,lg(x,0,2,0,9,[C[0],C[1]]),.8);
 x.strokeStyle='rgba(60,64,80,.6)';x.lineWidth=.7;x.beginPath();x.moveTo(-6,-3);x.lineTo(-2,-2);x.moveTo(-6,-1);x.lineTo(-2,-.4);x.moveTo(-2,-7);x.lineTo(-1,-4);x.moveTo(1,-7.4);x.lineTo(1,-4);x.stroke();
 pth(x,[[4,-1],[10,0],[11,2.6],[8,4],[4,3.4]]);fst(x,lg(x,4,-1,4,4,[C[0],C[1]]),.9);pth(x,[[9.4,.4],[11.2,.6],[10.4,2]]);fst(x,'#d8808a',.5);
 if(at){pth(x,[[5,3.4],[10,3.6],[9,6.4],[5,5.6]]);fst(x,'#7a1414',.6);x.fillStyle='#fff';x.beginPath();x.moveTo(6,3.6);x.lineTo(6.6,5.6);x.lineTo(7.2,3.6);x.fill();x.beginPath();x.moveTo(8.4,3.6);x.lineTo(9,5.4);x.lineTo(9.4,3.6);x.fill()}
 ell(x,3.4,-2.4,2,1.6);fst(x,rg(x,3.4,-2.4,2,['#e8ff9a','#7ac84a']),.6);ell(x,3.8,-2.4,.6,1.3);x.fillStyle='#000';x.fill();
 x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=.4;for(let i=0;i<3;i++){x.beginPath();x.moveTo(9,2+i);x.lineTo(16,1+i*2);x.stroke()}x.restore()}

// ---------- asa membranosa ----------
function batWing(x,ox,oy,ang,sc,k,C){x.save();x.translate(ox,oy);x.rotate(ang);x.scale(sc,sc);
 const E=[-12,-14],W=[-22,-34],T=[[-58,-40],[-58,-20],[-48,-4],[-30,4]];
 x.beginPath();x.moveTo(0,0);x.lineTo(E[0],E[1]);x.lineTo(W[0],W[1]);x.lineTo(T[0][0],T[0][1]);
 for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;x.quadraticCurveTo(mx+(W[0]-mx)*.28,my+(W[1]-my)*.28,b[0],b[1])}
 x.quadraticCurveTo(-14,-2,0,5);x.closePath();x.fillStyle=lg(x,W[0],W[1],-34,2,[shade(C[0],k),shade(C[1],k),shade(C[2],k)]);x.fill();x.strokeStyle=OL;x.lineWidth=1;x.stroke();
 x.strokeStyle=`rgba(0,0,0,${.35*k})`;x.lineWidth=.6;for(const t of T){x.beginPath();x.moveTo(W[0],W[1]);x.quadraticCurveTo((W[0]+t[0])/2,(W[1]+t[1])/2+3,t[0]*.9+W[0]*.1,t[1]*.9+W[1]*.1);x.stroke()}
 for(const t of T)limb(x,W,t,1.4,.7,shade(C[3]||C[2],k),.6);
 limb(x,[0,0],E,3.4,2.6,shade(C[1],k*.9),.9);limb(x,E,W,2.6,2,shade(C[1],k*.9),.9);
 pth(x,[[W[0],W[1]],[W[0]+2,W[1]-6],[W[0]+3,W[1]-1]]);fst(x,'#e8e0c8',.5);x.restore()}

// ---------- Níðhöggr ----------
function drawNidhogg(x,F,tc){const C=['#6a9a5a','#1e3e26','#0a1a10','#050c08','#a8b878'],WC=['#3a5a3a','#1a2e1e','#080e0a','#0a140c'],y0=-F.bob,at=F.atk,ph=F.walk?F.ph:0;
 const fl=at===1?-.35:at===2?.2:F.walk?Math.sin(ph)*.25:0;
 batWing(x,-2,-40+y0,.15-fl,1,.7,WC);
 const pts=[];for(let i=0;i<=36;i++){const t=i/36;pts.push([-72+t*86,-6-t*20+Math.sin(t*Math.PI*2.2+ph)*5*(1-t)+y0*t])}
 scaleTube(x,pts,1.6,11,C,true);
 for(let i=4;i<36;i+=3){const p=pts[i],r=1.6+(11-1.6)*i/36;pth(x,[[p[0]-2,p[1]-r+1],[p[0]+1,p[1]-r-3-r*.25],[p[0]+2.4,p[1]-r+1]]);fst(x,lg(x,0,p[1]-r-4,0,p[1]-r,['#a8b878',C[2]]),.6)}
 // garras dianteiras
 const claw=(sx,sy,s,k)=>{const e=[sx+4+s*2,sy+10],f=[sx+8+s*3,-3];limb(x,[sx,sy],e,4,3,shade(C[1],k),1);limb(x,e,f,3,2.4,shade(C[1],k),1);x.strokeStyle='#e8e0c8';x.lineWidth=1.1;for(let i=0;i<3;i++){x.beginPath();x.moveTo(f[0],f[1]);x.lineTo(f[0]+3+i*1.6,f[1]+2-i*.6);x.stroke()}};
 claw(4,-22+y0,-Math.sin(ph),.75);claw(10,-20+y0,Math.sin(ph),1);
 // pescoço
 const last=pts[36],hx=at===1?30:at===2?44:36,hy=at===1?-66:at===2?-50:-60,neck=[];
 for(let i=1;i<=12;i++){const t=i/12,bz=(a,b,c,d)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d;neck.push([bz(last[0],last[0]+10,hx-12,hx),bz(last[1],last[1]-12,hy+14,hy+y0)])}
 scaleTube(x,neck,11,6.4,C,true);
 for(let i=1;i<12;i+=2){const p=neck[i];pth(x,[[p[0]-3,p[1]-7],[p[0]-2,p[1]-12],[p[0]+1,p[1]-7]]);fst(x,'#8a9a6a',.5)}
 // cabeça de dragão
 const hp=neck[11];x.save();x.translate(hp[0],hp[1]);x.rotate(at===2?.2:at===1?-.25:-.05);x.scale(1.25,1.25);
 pth(x,[[-2,-4],[-12,-14,-22,-10],[-14,-8,-3,-1]]);fst(x,lg(x,-22,-12,0,0,['#f4ecd0','#b8a878','#5a4a2a']),.8);
 pth(x,[[0,-6],[-6,-16,-14,-16],[-7,-12,-1,-3]]);fst(x,lg(x,-14,-16,0,0,['#f4ecd0','#8a7a52']),.7);
 const op=at?(at===2?.55:.35):.12;
 x.save();x.translate(0,2);x.rotate(op);pth(x,[[-2,0],[20,0],[19,3],[0,5]]);fst(x,lg(x,0,0,0,5,[C[1],C[2]]),1);x.fillStyle='#fff6dc';for(let i=0;i<5;i++){x.beginPath();x.moveTo(4+i*3.2,.2);x.lineTo(5+i*3.2,-2.4);x.lineTo(6+i*3.2,.2);x.fill()}x.restore();
 pth(x,[[3,2],[19,1.6],[18,3+op*10],[3,3+op*8]]);fst(x,'#5a0e0e',0);
 pth(x,[[-4,-6],[6,-8],[16,-5],[23,-2],[23,1],[19,2.4],[4,2.6],[-4,3]]);fst(x,rg(x,2,-4,16,[C[0],C[1],C[2]]),1.1);
 x.fillStyle='#fff6dc';for(let i=0;i<5;i++){x.beginPath();x.moveTo(5+i*3.2,2.2);x.lineTo(6+i*3.2,5);x.lineTo(7+i*3.2,2.2);x.fill()}
 pth(x,[[0,-6],[3,-10],[6,-7],[9,-10],[11,-6]]);fst(x,'#a8b878',.6);ell(x,21,-2,1.2,.9);x.fillStyle='#000';x.fill();
 glowEye(x,6,-4.2,1.5,'#c8ff3a');x.strokeStyle='#000';x.lineWidth=1.1;x.beginPath();x.moveTo(3,-6.4);x.lineTo(10,-5);x.stroke();
 if(at===2){for(let i=0;i<9;i++){const d=8+i*3.4,sp=i*.9;x.fillStyle=`rgba(${120+i*10},255,${80+i*6},${.85-i*.07})`;x.beginPath();x.ellipse(20+d,2+Math.sin(i*1.7)*sp,1.6+i*.35,1.2+i*.3,0,0,7);x.fill()}}
 x.restore();
 batWing(x,8,-38+y0,-.05-fl*1.2,1.1,1,WC)}

// ---------- Homem-Escorpião ----------
function drawEscorpiao(x,F,tc){const K=['#ffd878','#c08a28','#5a3808'],S=['#e0a070','#a8683a','#5a3418'],GO='#e0b33a',y0=-F.bob*.5,at=F.atk,ph=F.walk?F.ph:0;
 const sLeg=(hx,i,back)=>{const k=back?.68:1,s=F.walk?Math.sin(ph+i*1.6+(back?Math.PI:0))*3:0,o=back?4:0,sp=(i-1.5),hip=[hx+o,-15-o*.4+y0],kn=[hx+o+sp*7+s,-27-o*.4+y0],ft=[hx+o+sp*15+s*1.6,-2-o*.6];
  limb(x,hip,kn,2.4,1.9,lg(x,hip[0],kn[1],hip[0],hip[1],[shade(K[0],k),shade(K[1],k)]),.8);limb(x,kn,ft,1.9,1,shade(K[1],k*.85),.8);ell(x,kn[0],kn[1],2,1.8);fst(x,shade(K[2],k*1.6),.6)};
 for(let i=0;i<4;i++)sLeg(-22+i*7,i,true);
 // cauda articulada
 const ta=at===1?[[-38,-18],[-62,-38],[-50,-86],[-30,-88]]:at===2?[[-38,-18],[-50,-50],[-14,-90],[14,-66]]:[[-38,-18],[-60,-44],[-44,-90],[-16,-84]];
 const seg=[];for(let i=0;i<=9;i++){const t=i/9,bz=j=>(1-t)**3*ta[0][j]+3*(1-t)**2*t*ta[1][j]+3*(1-t)*t*t*ta[2][j]+t**3*ta[3][j];seg.push([bz(0),bz(1)+y0])}
 for(let i=0;i<9;i++){const p=seg[i],q=seg[i+1],r=6-i*.35,a=Math.atan2(q[1]-p[1],q[0]-p[0]);x.save();x.translate((p[0]+q[0])/2,(p[1]+q[1])/2);x.rotate(a);ell(x,0,0,Math.hypot(q[0]-p[0],q[1]-p[1])/2+1.4,r);fst(x,lg(x,0,-r,0,r,[K[0],K[1],K[2]]),1);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=.7;x.beginPath();x.moveTo(-3,-r+1.6);x.lineTo(3,-r+1.6);x.stroke();x.restore()}
 const st=seg[9],sb=seg[8],sa=Math.atan2(st[1]-sb[1],st[0]-sb[0]);x.save();x.translate(st[0],st[1]);x.rotate(sa);ell(x,2,0,5.4,4.2);fst(x,rg(x,1,-1,6,['#ffe8a0',K[1],K[2]]),1);pth(x,[[6,-2],[13,-1,15,6],[12,3],[6,2]]);fst(x,lg(x,6,-2,15,6,['#3a2a1a','#100808']),.8);x.fillStyle='rgba(140,255,120,.95)';x.beginPath();x.arc(15,7.4,1.2,0,7);x.fill();x.restore();
 // abdômen segmentado e cefalotórax
 for(let i=0;i<5;i++){const cx=-34+i*6;ell(x,cx,-16+y0,5+i*.6,6+i*.5);fst(x,lg(x,cx,-23+y0,cx,-10+y0,[K[0],K[1],K[2]]),1);x.fillStyle=i%2?GO:'#2fc8d0';x.beginPath();x.arc(cx,-21+y0,1,0,7);x.fill()}
 ell(x,-2,-17+y0,13,7.4);fst(x,rg(x,-4,-21+y0,14,[K[0],K[1],K[2]]),1.2);
 for(let i=0;i<4;i++)sLeg(-20+i*7,i,false);
 // torso humano
 pth(x,[[0,-20+y0],[-3,-34+y0],[-5,-46+y0],[2,-51+y0],[14,-51+y0],[19,-46+y0],[17,-34+y0],[13,-20+y0]]);fst(x,rg(x,6,-40+y0,16,[S[0],S[1],S[2]]),1.2);
 x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.8;x.beginPath();x.moveTo(1,-42+y0);x.quadraticCurveTo(7,-38+y0,8,-43+y0);x.moveTo(15,-42+y0);x.quadraticCurveTo(9,-38+y0,8,-43+y0);x.moveTo(8,-37+y0);x.lineTo(8,-25+y0);for(let i=0;i<2;i++){x.moveTo(3,-33+i*5+y0);x.quadraticCurveTo(8,-31+i*5+y0,13,-33+i*5+y0)}x.stroke();
 pth(x,[[-1,-26+y0],[15,-26+y0],[15,-20+y0],[-1,-20+y0]]);fst(x,lg(x,0,-26+y0,0,-20+y0,['#fff0a0',GO,'#8a5a10']),.9);x.fillStyle=tc;x.fillRect(5,-25+y0,6,4);
 usekh(x,8,-50+y0,5,[GO,'#2fc8d0',GO]);
 // braço de trás com pinça
 const pincer=(cx,cy,ang,s,open,k)=>{x.save();x.translate(cx,cy);x.rotate(ang);x.scale(s,s);
  x.save();x.translate(5,-2);x.rotate(-open);pth(x,[[0,-1],[8,-7,15,-3],[11,-1],[2,1]]);fst(x,lg(x,0,-6,0,2,[shade(K[0],k),shade(K[1],k),shade(K[2],k)]),1);x.restore();
  x.save();x.translate(5,2);x.rotate(open*.6);pth(x,[[0,1],[8,6,13,2],[9,.4],[1,-1]]);fst(x,lg(x,0,-1,0,6,[shade(K[1],k),shade(K[2],k)]),1);x.restore();
  ell(x,0,0,7.4,5.4);fst(x,rg(x,-2,-2,8,[shade(K[0],k),shade(K[1],k),shade(K[2],k)]),1.1);x.fillStyle=shade('#2fc8d0',k);x.beginPath();x.arc(-1,-1,1.2,0,7);x.fill();x.restore()};
 const op=at?(at===2?.15:.6):.3,lu=at===2?8:at===1?-2:0;
 limb(x,[0,-46+y0],[2,-34+y0],4,3.4,lg(x,-4,0,4,0,[S[2],S[1]]),1);limb(x,[2,-34+y0],[16+lu,-36+y0],3.6,3,lg(x,0,-38,0,-32,[K[1],K[2]]),1);pincer(20+lu,-37+y0,-.15,.9,op,.72);
 // cabeça
 x.save();x.translate(9,-58+y0);if(at===2)x.rotate(.08);
 nemesH(x,GO,'#1a3a8a');ell(x,0,0,6,6.6);fst(x,rg(x,-1,-2,7,[S[0],S[1],S[2]]),1.1);
 pth(x,[[2,2],[7,2.4],[5,10],[2,12],[-1,9]]);fst(x,lg(x,0,2,0,12,['#3a2410','#120a04']),.8);x.strokeStyle='rgba(200,160,90,.5)';x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(2+i*1.6,4);x.lineTo(1.6+i*1.4,10);x.stroke()}
 pth(x,[[5,-2],[8,-.4],[6,1]]);fst(x,S[1],.6);ell(x,3.4,-2,1.2,.9);x.fillStyle='#fff';x.fill();ell(x,3.7,-2,.5,.7);x.fillStyle='#000';x.fill();x.strokeStyle='#1a1008';x.lineWidth=.9;x.beginPath();x.moveTo(1,-3.6);x.lineTo(6,-3.4);x.moveTo(4.6,-2);x.lineTo(7,-2.4);x.stroke();
 pth(x,[[-6,-6],[6,-7],[6.6,-4.6],[-6,-4]]);fst(x,GO,.6);x.fillStyle='#2fc8d0';x.beginPath();x.arc(4,-5.6,1,0,7);x.fill();x.restore();
 // braço da frente com pinça
 limb(x,[16,-46+y0],[22,-38+y0],4.2,3.6,lg(x,12,0,22,0,[S[2],S[1],S[0]]),1);limb(x,[22,-38+y0],[28+lu,-44+y0-(at===1?6:0)],3.8,3.2,lg(x,0,-46,0,-38,[K[0],K[1],K[2]]),1);
 ell(x,16,-46+y0,4.6,4.2);fst(x,lg(x,12,-50,20,-42,['#fff0a0',GO,'#8a5a10']),1);
 pincer(32+lu,-46+y0-(at===1?8:0),-.3+(at===1?-.4:0),1.05,op,1)}

// ================= Unidades gregas em 2.5D =================
const GBZ=['#ffe6a0','#d8a040','#8a5a18','#4a2c0a'],GBZG=['#fff4c0','#f0c850','#b07a18','#5a3608'];
// elmo coríntio com crista (coordenadas locais da cabeça, virado para a direita)
function corinth(x,o){const B=o.gold?GBZG:GBZ,pc=o.plume,s=o.big||1;x.save();x.scale(s,s);
 const crest=[[-10,-3],[-14,-15,-3,-21],[8,-21,11,-9],[7,-7],[6,-14,-2,-15],[-9,-13,-7,-4]];
 pth(x,crest);fst(x,pc[0],1);x.save();pth(x,crest);x.clip();for(let i=0;i<10;i++){const a=-2.9+i*.24;x.fillStyle=i%2?pc[0]:pc[1];x.beginPath();x.moveTo(0,-4);x.lineTo(Math.cos(a)*30,-4+Math.sin(a)*30);x.lineTo(Math.cos(a+.24)*30,-4+Math.sin(a+.24)*30);x.fill()}
 x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=.5;for(let i=0;i<12;i++){const a=-2.8+i*.2;x.beginPath();x.moveTo(Math.cos(a)*8,-4+Math.sin(a)*8);x.lineTo(Math.cos(a)*16,-4+Math.sin(a)*16);x.stroke()}x.restore();pth(x,crest);x.strokeStyle=OL;x.lineWidth=1;x.stroke();
 pth(x,[[-6,-7],[-1,-10],[5,-9],[5,-7],[-1,-8],[-6,-5]]);fst(x,B[2],.6);
 pth(x,[[-7,3],[-11,9],[-5,10],[-3,6]]);fst(x,lg(x,-11,0,-3,0,[B[2],B[1]]),1);
 pth(x,[[-8,2],[-8,-5],[-4,-9],[4,-9],[8,-5],[9,0],[8,7],[5,10],[3,9],[3,3],[0,2],[-3,6],[-6,7]]);fst(x,rg(x,-2,-4,12,[B[0],B[1],B[2]]),1.1);
 pth(x,[[2,-3.4],[8.6,-3],[8.6,-1],[5.4,-1],[5.4,7],[3.6,8],[3.6,-1],[2,-1.4]]);fst(x,'#1a0e06',0);
 ell(x,6.4,-2.2,.7,.5);x.fillStyle='#fff6d0';x.fill();
 x.strokeStyle=B[3];x.lineWidth=.6;x.beginPath();x.moveTo(-6,-4);x.quadraticCurveTo(0,-7,8,-4.4);x.stroke();
 x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=.8;x.beginPath();x.arc(-1,-3,5,3.5,4.6);x.stroke();
 if(o.gold){x.strokeStyle='#2a5ab8';x.lineWidth=.9;x.beginPath();x.moveTo(-7,1);x.quadraticCurveTo(-3,3,1,1);x.stroke()}
 x.restore()}
// rosto humano com barba (aldeão, arqueiro, cavaleiros)
function gFace(x,o){const S=o.skin||['#f0c8a0','#d09a70','#8a5a3a'];
 ell(x,0,0,6.4,7);fst(x,rg(x,1,-1,8,S),1.1);
 pth(x,[[4.6,-1.6],[8,1],[5,1.6]]);fst(x,S[1],.6);
 ell(x,3.2,-1.6,1.1,.9);x.fillStyle='#fff';x.fill();ell(x,3.6,-1.6,.55,.75);x.fillStyle='#1a1008';x.fill();
 x.strokeStyle=o.hair||'#2a1a0e';x.lineWidth=.9;x.beginPath();x.moveTo(1.4,-3.4);x.lineTo(5,-3.2);x.stroke();
 ell(x,-2.6,.6,1.6,2);fst(x,S[1],.6);
 // cabelo
 pth(x,[[-7,2],[-7.6,-4],[-4,-8],[2,-8.6],[6,-6],[6.4,-3.6],[2,-5],[-2,-4],[-3,1]]);fst(x,lg(x,-6,-8,6,0,[shade(o.hair||'#2a1a0e',1.6),o.hair||'#2a1a0e']),1);
 if(o.beard){pth(x,[[-2,2],[1,3.6],[6,3],[6.4,5.4],[4,9],[0,9],[-3,6]]);fst(x,lg(x,0,2,0,9,[shade(o.hair||'#2a1a0e',1.4),o.hair||'#2a1a0e']),.9);pth(x,[[3,4.4],[6,4.2],[5,5.4],[3,5.4]]);fst(x,'#8a4a3a',0)}
 else{x.strokeStyle='#8a4a3a';x.lineWidth=.7;x.beginPath();x.moveTo(3.4,4);x.lineTo(5.6,3.8);x.stroke()}
 if(o.band){x.strokeStyle=OL;x.lineWidth=2.6;x.beginPath();x.moveTo(-7,-3.6);x.quadraticCurveTo(0,-6.6,6.4,-4.4);x.stroke();x.strokeStyle=o.band;x.lineWidth=1.6;x.stroke()}}
// escudo hoplita (aspis) em vista 3/4
function aspis(x,cx,cy,o,tc){x.save();x.translate(cx,cy);const B=o.gold?GBZG:GBZ;
 ell(x,0,0,11,13.5);fst(x,rg(x,-3,-4,15,[B[0],B[1],B[2]]),1.3);
 ell(x,.8,0,8.6,11);fst(x,o.field?rg(x,-1,-3,11,o.field):rg(x,-2,-3,11,[B[0],B[1],B[2]]),.8);
 if(o.star){x.fillStyle=GBZG[1];x.strokeStyle=OL;x.lineWidth=.5;x.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?2.4:7.4;x.lineTo(.8+Math.cos(a)*r*.8,Math.sin(a)*r)}x.closePath();x.fill();x.stroke();ell(x,.8,0,2,2.4);fst(x,GBZG[0],.5)
  x.strokeStyle=GBZG[1];x.lineWidth=.8;for(let i=0;i<14;i++){const a=i*Math.PI/7;x.beginPath();x.moveTo(.8+Math.cos(a)*7.4,Math.sin(a)*9.6);x.lineTo(.8+Math.cos(a+.22)*7.4,Math.sin(a+.22)*9.6);x.stroke()}}
 else{x.strokeStyle=B[3];x.lineWidth=1.4;x.beginPath();x.moveTo(-4.6,6);x.lineTo(.8,-7);x.lineTo(6.2,6);x.stroke();x.strokeStyle=B[0];x.lineWidth=.6;x.stroke();
  x.strokeStyle=tc;x.lineWidth=1.6;x.beginPath();x.ellipse(.8,0,6.6,8.6,0,0,7);x.stroke()}
 x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1;x.beginPath();x.ellipse(0,0,9.6,12,0,3.5,4.6);x.stroke();x.restore()}
// armas e ferramentas (sentido +x a partir da mão)
function gSpear(x){limb(x,[-28,0],[44,0],1.4,1.4,lg(x,0,-2,0,2,['#5a3a18','#c89a60','#5a3a18']),.7);pth(x,[[44,-1.6],[48,-3.6],[58,0],[48,3.6],[44,1.6]]);fst(x,lg(x,44,-4,58,4,['#fff0c0','#d8a040','#6a4214']),.9);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=.5;x.beginPath();x.moveTo(46,0);x.lineTo(56,0);x.stroke();pth(x,[[-28,-1.4],[-34,0],[-28,1.4]]);fst(x,'#c08a3a',.6)}
function gKopis(x){limb(x,[-5,0],[4,0],1.6,1.6,'#4a2a12',.6);pth(x,[[3,-3],[5,-3],[5,3],[3,3]]);fst(x,GBZ[1],.5);pth(x,[[5,-1.6],[16,-3],[24,-1],[27,2.4],[20,2.6],[5,1.6]]);fst(x,lg(x,5,-3,27,3,['#ffffff','#c8d0dc','#7a8494']),.9);x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=.5;x.beginPath();x.moveTo(7,-1);x.quadraticCurveTo(16,-2.4,24,0);x.stroke()}
function gXiphos(x){limb(x,[-5,0],[4,0],1.7,1.7,'#3a1a0a',.6);pth(x,[[3,-4.4],[5,-4.4],[5,4.4],[3,4.4]]);fst(x,GBZG[1],.6);pth(x,[[5,-1.8],[14,-2.6],[24,-1.4],[30,0],[24,1.4],[14,2.6],[5,1.8]]);fst(x,lg(x,5,-3,30,3,['#fff8d8','#f0c850','#a06a18']),.9);x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=.6;x.beginPath();x.moveTo(6,0);x.lineTo(28,0);x.stroke();
 x.fillStyle='#fff';x.beginPath();x.moveTo(24,-5);x.lineTo(25,-1.4);x.lineTo(28.6,-.6);x.lineTo(25,.2);x.lineTo(24,4);x.lineTo(23,.2);x.lineTo(19.4,-.6);x.lineTo(23,-1.4);x.fill()}
function gTool(x,k){const hd=lg(x,0,-3,0,3,['#d8dce4','#8a929e','#3a3e46']);
 if(k==='a'){limb(x,[-6,0],[18,0],1.4,1.4,lg(x,0,-2,0,2,['#5a3a18','#b08050']),.6);pth(x,[[14,-1.6],[20,-7],[23,-6],[22,2],[14,1.6]]);fst(x,hd,.8)}
 else if(k==='h'){limb(x,[-6,0],[16,0],1.4,1.4,lg(x,0,-2,0,2,['#5a3a18','#b08050']),.6);pth(x,[[14,-5],[20,-5],[20,5],[14,5]]);fst(x,lg(x,14,0,20,0,['#a07a4a','#6a4a22']),.8)}
 else if(k==='k'){limb(x,[-4,0],[6,0],1.4,1.4,'#6a4a22',.6);x.strokeStyle=OL;x.lineWidth=3;x.beginPath();x.moveTo(6,0);x.quadraticCurveTo(18,-2,16,-10);x.stroke();x.strokeStyle='#c8ccd4';x.lineWidth=1.8;x.stroke()}
 else if(k==='s'){limb(x,[-14,0],[24,0],1.2,1.2,'#8a6a3a',.6);pth(x,[[24,-1.4],[30,0],[24,1.4]]);fst(x,'#b8bcc6',.6)}
 else{limb(x,[-6,0],[20,0],1.5,1.5,lg(x,0,-2,0,2,['#5a3a18','#b08050','#5a3a18']),.6);pth(x,[[18,-2.2],[16,-8,21,-13],[22.6,-12.4],[19.6,-7,21.4,0],[19.6,7,22.6,12.4],[21,13],[16,8,18,2.2]]);fst(x,hd,.8);pth(x,[[17,-2.6],[22,-2.6],[22,2.6],[17,2.6]]);fst(x,lg(x,17,0,22,0,['#6a6e78','#3a3e46']),.6);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=.5;x.beginPath();x.moveTo(18,-3);x.quadraticCurveTo(17,-8,21,-11.6);x.stroke()}}
function wheatSheaf(x,cx,cy){x.save();x.translate(cx,cy);for(let i=0;i<9;i++){const a=-.5+i*.12;x.strokeStyle=i%2?'#c89a2a':'#e0b83a';x.lineWidth=1.2;x.beginPath();x.moveTo(0,8);x.lineTo(Math.sin(a)*14,-10);x.stroke();ell(x,Math.sin(a)*14,-11,1.4,3,a);fst(x,'#f0c84a',.4)}x.strokeStyle='#7a4a1a';x.lineWidth=2;x.beginPath();x.moveTo(-3,3);x.lineTo(3,3);x.stroke();x.restore()}

// ---------- Aldeão ----------
function drawVilGreg(x,F,tc,o){const v=F.v||'',tool=v[0]||'p',ck=v.length>1?v.slice(2):'';
 egHum(x,F,tc,Object.assign({skin:['#f0c8a0','#c8906a','#7a4a2a'],kilt:['#e8d8b0','#a88a5a'],foot:'#6a4a2a',
  back:(x,y0)=>{if(ck==='w'){for(let i=0;i<3;i++){x.save();x.translate(-12,-58+y0+i*4);x.rotate(-.35);limb(x,[-10,0],[14,0],2.6,2.6,lg(x,0,-3,0,3,['#b07a4a','#6a4422']),.8);ell(x,14,0,1.6,2.6);fst(x,'#e0b888',.5);x.restore()}}
   else if(ck==='g'||ck==='p'){ell(x,-12,-50+y0,8,9);fst(x,rg(x,-14,-54+y0,10,['#c8a878','#8a6a40','#4a3418']),1);x.strokeStyle='#5a3a18';x.lineWidth=1;x.beginPath();x.moveTo(-17,-57+y0);x.quadraticCurveTo(-12,-60+y0,-7,-57+y0);x.stroke();
    for(let i=0;i<4;i++){ell(x,-15+i*2.6,-58+y0-(i%2),1.6,1.3);fst(x,ck==='g'?'#ffd84a':'#a8a8a0',.4)}}
   else if(ck==='f'){ell(x,-12,-48+y0,7.6,6);fst(x,lg(x,-20,0,-4,0,['#a87a3a','#d8a85a','#8a5a22']),1);x.strokeStyle='rgba(90,60,20,.6)';x.lineWidth=.6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-19,-50+i*2.4+y0);x.lineTo(-5,-50+i*2.4+y0);x.stroke()}ell(x,-12,-53+y0,6,2.4);fst(x,'#e8c060',.5)}},
  backHand:(x,h)=>{if(tool==='k')wheatSheaf(x,h[0]-2,h[1]-6)},
  chest:(x,y0)=>{pth(x,[[-11,-56+y0],[-2,-62+y0],[11,-56+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-11,-60+y0,11,-40+y0,['#f2e4c0','#d8c090','#9a7a48']),1);
   x.strokeStyle='rgba(90,60,30,.4)';x.lineWidth=.7;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*3,-58+y0+Math.abs(i));x.lineTo(i*3.4,-41+y0);x.stroke()}
   pth(x,[[-12,-59+y0],[-6,-62+y0],[-8,-55+y0]]);fst(x,'#c89a70',.6)},
  belt:['#8a5a2a','#4a2c12'],
  head:(x)=>gFace(x,{beard:1,hair:'#2a1a0e'}),
  pose:(at,y0)=>at===1?{grip:[8,-84+y0],elb:[20,-72+y0],ang:-2.1}:at===2?{grip:[28,-44+y0],elb:[24,-54+y0],ang:.35}:{grip:[20,-40+y0],elb:[18,-49+y0],ang:-.45},
  weapon:(x)=>gTool(x,tool)},o?o(tool,ck):{}))}

// ---------- Hoplita ----------
function drawInfGreg(x,F,tc){
 egHum(x,F,tc,{skin:['#f0c8a0','#c8906a','#7a4a2a'],kilt:['#f2ece0','#b8b0a0'],shin:['#ffe6a0','#a8741a'],foot:'#5a3a18',pauldron:[GBZ[0],GBZ[1],GBZ[2]],
  apron:(x,y0)=>{for(let i=0;i<6;i++){pth(x,[[-11+i*3.8,-39+y0],[-8+i*3.8,-39+y0],[-8.4+i*3.8,-29+y0],[-11.4+i*3.8,-29+y0]]);fst(x,lg(x,0,-39+y0,0,-29+y0,['#e8d0a0','#a07a40']),.6)}},
  chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[11,-46+y0],[9,-38+y0],[-9,-38+y0],[-11,-46+y0]]);fst(x,lg(x,-12,-62+y0,12,-38+y0,[GBZ[0],GBZ[1],GBZ[2],GBZ[1]]),1.2);
   x.strokeStyle=GBZ[3];x.lineWidth=.8;x.beginPath();x.moveTo(-8,-53+y0);x.quadraticCurveTo(-2,-49+y0,0,-54+y0);x.moveTo(8,-53+y0);x.quadraticCurveTo(2,-49+y0,0,-54+y0);x.moveTo(0,-49+y0);x.lineTo(0,-40+y0);x.moveTo(-6,-45+y0);x.quadraticCurveTo(0,-43+y0,6,-45+y0);x.stroke();
   x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=.8;x.beginPath();x.moveTo(-9,-56+y0);x.quadraticCurveTo(-6,-52+y0,-8,-46+y0);x.stroke()},
  front:(x,y0,at)=>aspis(x,-11,-48+y0+(at===1?-3:0),{},tc),
  head:(x)=>{ell(x,0,3,5,5);fst(x,'#d09a70',.6);corinth(x,{plume:['#c0392b','#1f4fa8']})},
  pose:(at,y0)=>at===1?{grip:[6,-86+y0],elb:[17,-80+y0],ang:.15}:at===2?{grip:[26,-62+y0],elb:[21,-62+y0],ang:.12}:{grip:[18,-46+y0],elb:[17,-51+y0],ang:-1.45},
  weapon:(x)=>gSpear(x)})}

// ---------- Toxota ----------
function drawArcGreg(x,F,tc){
 egHum(x,F,tc,{skin:['#f0c8a0','#c8906a','#7a4a2a'],kilt:['#5a8ad8','#1f4fa8'],foot:'#6a4a2a',shin:['#a87a4a','#5a3a1a'],
  back:(x,y0)=>{x.save();x.translate(-10,-56+y0);x.rotate(-.35);pth(x,[[-3,-2],[3,-2],[3,20],[-3,20]]);fst(x,lg(x,-3,0,3,0,['#8a5a2a','#c08a4a','#6a3a1a']),1);x.strokeStyle='#e0b33a';x.lineWidth=.8;x.beginPath();x.moveTo(-3,2);x.lineTo(3,2);x.moveTo(-3,16);x.lineTo(3,16);x.stroke();
   for(let i=0;i<4;i++){x.strokeStyle='#6a4a22';x.lineWidth=.8;x.beginPath();x.moveTo(-2+i*1.4,-2);x.lineTo(-2.4+i*1.6,-8);x.stroke();pth(x,[[-3.4+i*1.6,-8],[-2.4+i*1.6,-12],[-1.4+i*1.6,-8]]);fst(x,i%2?'#e8e0d0':tc,.3)}x.restore()},
  chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-38+y0],[-10,-38+y0]]);fst(x,lg(x,-12,-62+y0,12,-38+y0,['#6a9ae8','#2a5ab8','#14306a']),1.1);
   pth(x,[[-10,-52+y0],[10,-52+y0],[9,-40+y0],[-9,-40+y0]]);fst(x,lg(x,0,-52+y0,0,-40+y0,['#b8875a','#7a5230']),.9);x.strokeStyle='rgba(60,30,10,.5)';x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-9,-49+i*3.6+y0);x.lineTo(9,-49+i*3.6+y0);x.stroke()}
   x.strokeStyle='#5a3a18';x.lineWidth=1.8;x.beginPath();x.moveTo(-10,-60+y0);x.lineTo(9,-41+y0);x.stroke()},
  belt:['#8a5a2a','#4a2c12'],
  head:(x)=>gFace(x,{hair:'#7a4a22',band:'#1f4fa8'}),
  arms:(x,y0,at,sk)=>gArcherArms(x,y0,at,sk,['#6a9ae8','#2a5ab8','#14306a'])})}

// braços de arqueiro (arco estendido + mão puxando a corda até o rosto)
function gArcherArms(x,y0,at,sk,sl){const ty=-60+y0,full=at===1,rel=at===2,pull=full?10:rel?0:4,bx=27,by=ty+(at?0:6);
   // braço do arco (estendido para frente)
   limb(x,[-10,ty+2],[8,ty+1],4.4,3.8,sk(-14,4,.78),1);limb(x,[8,ty+1],[bx-2,by],3.8,3.2,sk(6,bx,.85),1);ell(x,bx-2,by,3.4,3.2);fst(x,'#c8906a',.9);
   // arco recurvo
   x.save();x.translate(bx,by);x.strokeStyle=OL;x.lineWidth=3.4;x.beginPath();x.moveTo(-4,-22);x.quadraticCurveTo(-1,-20,1,-12);x.quadraticCurveTo(5,0,1,12);x.quadraticCurveTo(-1,20,-4,22);x.stroke();x.strokeStyle='#8a5a2a';x.lineWidth=2;x.stroke();x.strokeStyle='#c8945a';x.lineWidth=.7;x.stroke();
   const sx=-4-pull*1.6;x.strokeStyle='#efe8d8';x.lineWidth=.6;x.beginPath();x.moveTo(-4,-22);x.lineTo(sx,0);x.lineTo(-4,22);x.stroke();
   if(!rel){x.strokeStyle='#7a5228';x.lineWidth=1;x.beginPath();x.moveTo(sx,0);x.lineTo(14,0);x.stroke();pth(x,[[14,-2],[19,0],[14,2]]);fst(x,'#c8ccd4',.5);pth(x,[[sx,0],[sx-3,-2.4],[sx+2,-1],[sx+2,1],[sx-3,2.4]]);fst(x,'#e8e0d0',.3)}
   x.restore();
   // braço da corda (puxando até o rosto)
   const hx=bx+sx,hy=by;const el=[hx-6,ty+5];limb(x,[10,ty+1],el,4.6,4,sk(6,16,1),1.1);limb(x,el,[hx,hy],4,3.4,sk(el[0]-4,el[0]+4,1),1.1);ell(x,10,ty+1,5,4.8);fst(x,rg(x,10,ty,6,sl),1);ell(x,hx,hy,3.4,3.2);fst(x,'#e0b088',.9)}

// ---------- Herói Aquiles ----------
function drawHeroGreg(x,F,tc){
 egHum(x,F,tc,{skin:['#f4cca4','#d09a70','#8a5a3a'],kilt:['#c0392b','#6a1a12'],shin:['#fff4c0','#b07a18'],foot:'#5a3a18',pauldron:[GBZG[0],GBZG[1],GBZG[2]],
  back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*3:at?4:0;pth(x,[[-10,-62+y0],[8,-62+y0],[4,-40+y0],[-6-fl,-12],[-22-fl,-14],[-30-fl*1.4,-22],[-20,-46+y0]]);fst(x,lg(x,-30,-60+y0,0,-12,['#e0503a','#a8241a','#5a0e08']),1.2);
   x.strokeStyle='rgba(60,0,0,.45)';x.lineWidth=.8;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-8+i*3,-58+y0);x.quadraticCurveTo(-14+i*2-fl,-36,-20+i*4-fl,-16);x.stroke()}
   x.strokeStyle='#f0c850';x.lineWidth=1;x.beginPath();x.moveTo(-6-fl,-12);x.lineTo(-22-fl,-14);x.lineTo(-30-fl*1.4,-22);x.stroke()},
  legDeco:(x,h,kn,ft,k)=>{x.strokeStyle=shade('#1f4fa8',k);x.lineWidth=1;x.beginPath();x.moveTo(kn[0]-3.6,kn[1]+4);x.lineTo(kn[0]+3.6,kn[1]+4);x.stroke()},
  apron:(x,y0)=>{for(let i=0;i<6;i++){pth(x,[[-11+i*3.8,-39+y0],[-8+i*3.8,-39+y0],[-8.4+i*3.8,-28+y0],[-11.4+i*3.8,-28+y0]]);fst(x,lg(x,0,-39+y0,0,-28+y0,i%2?['#3a6ad0','#14306a']:['#fff0b0','#c89a30']),.6)}},
  chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[11,-46+y0],[9,-38+y0],[-9,-38+y0],[-11,-46+y0]]);fst(x,lg(x,-12,-62+y0,12,-38+y0,[GBZG[0],GBZG[1],GBZG[2],GBZG[1]]),1.2);
   x.strokeStyle=GBZG[3];x.lineWidth=.8;x.beginPath();x.moveTo(-8,-53+y0);x.quadraticCurveTo(-2,-49+y0,0,-54+y0);x.moveTo(8,-53+y0);x.quadraticCurveTo(2,-49+y0,0,-54+y0);x.moveTo(0,-49+y0);x.lineTo(0,-40+y0);x.stroke();
   x.strokeStyle='#2a5ab8';x.lineWidth=1.2;x.beginPath();x.moveTo(-11,-44+y0);for(let i=0;i<7;i++){const px=-11+i*3.2;x.lineTo(px,-44+y0);x.lineTo(px,-42+y0);x.lineTo(px+1.6,-42+y0);x.lineTo(px+1.6,-43+y0)}x.stroke();
   x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=.9;x.beginPath();x.moveTo(-9,-56+y0);x.quadraticCurveTo(-6,-52+y0,-8,-46+y0);x.stroke();
   pth(x,[[-13,-60+y0],[-7,-63+y0],[-9,-56+y0]]);fst(x,'#c0392b',.6)},
  front:(x,y0,at)=>aspis(x,-12,-48+y0+(at===1?-3:0),{gold:1,star:1,field:['#4a7ae0','#1f4fa8','#0a2058']},tc),
  head:(x)=>{ell(x,0,3,5,5);fst(x,'#d09a70',.6);corinth(x,{plume:['#c0392b','#1f4fa8'],gold:1,big:1.15})},
  pose:(at,y0)=>at===1?{grip:[0,-82+y0],elb:[12,-76+y0],ang:-2.4}:at===2?{grip:[28,-50+y0],elb:[23,-56+y0],ang:.55}:{grip:[19,-42+y0],elb:[18,-50+y0],ang:-.55},
  weapon:(x)=>gXiphos(x)})}

// ---------- cavalo grego + cavaleiro ----------
function gHorse(x,F,tc,o){const AM=o.metal||GBZ,CL=o.cloth||['#4a7ae0','#1f4fa8','#0a2058'];const H=o.H||['#c8925a','#8a5a30','#4a2c14'],y0=-F.bob,at=F.atk,rear=at===1?-3:0;
 x.save();x.translate(-28,-44+y0);x.rotate(F.walk?Math.sin(F.ph)*.15:.05);for(let i=0;i<5;i++){x.strokeStyle=i%2?'#2a180c':'#4a2c14';x.lineWidth=3.6-i*.5;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-8,2+i,-11,10+i*2,-6-i*2,24+i);x.stroke()}x.restore();
 horseLeg(x,[-18,-30+y0],F.leg2,.72,true,H[1],H[2],'#2a1a10');horseLeg(x,[12,-31+y0+rear],F.leg,.72,false,H[1],H[2],'#2a1a10',at===1?6:0);
 const body=[[-29,-40+y0],[-30,-48+y0,-22,-52+y0],[-14,-50+y0],[-4,-48+y0,6,-48+y0],[12,-50+y0+rear],[20,-48+y0+rear,22,-38+y0],[18,-30+y0],[12,-25+y0,0,-25+y0],[-12,-26+y0],[-22,-26+y0,-27,-31+y0]];
 pth(x,body);fst(x,rg(x,-6,-44+y0,30,[H[0],H[1],H[2]]),1.3);
 x.strokeStyle='rgba(255,230,190,.35)';x.lineWidth=1.4;x.beginPath();x.moveTo(-24,-48+y0);x.quadraticCurveTo(-6,-50+y0,10,-49+y0);x.stroke();
 x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=.8;x.beginPath();x.moveTo(-20,-36+y0);x.quadraticCurveTo(-18,-30+y0,-14,-28+y0);x.moveTo(10,-40+y0);x.quadraticCurveTo(14,-34+y0,12,-28+y0);x.stroke();
 if(o.armor){pth(x,[[-16,-49+y0],[8,-49+y0],[11,-30+y0],[-18,-30+y0]]);fst(x,lg(x,0,-49+y0,0,-30+y0,CL),1);x.strokeStyle=AM[1];x.lineWidth=1.2;x.beginPath();x.moveTo(-18,-31+y0);x.lineTo(11,-31+y0);x.stroke();
  x.fillStyle=AM[1];for(let i=0;i<6;i++){x.beginPath();x.moveTo(-16+i*4.8,-31+y0);x.lineTo(-14+i*4.8,-27+y0);x.lineTo(-12+i*4.8,-31+y0);x.fill()}ell(x,-4,-40+y0,3,3);fst(x,tc,.5)
  pth(x,[[12,-50+y0+rear],[22,-48+y0+rear],[23,-34+y0],[15,-32+y0]]);fst(x,lg(x,12,0,23,0,[AM[2],AM[1],AM[0]]),1);x.strokeStyle=AM[3];x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(13,-46+i*4+y0);x.lineTo(22,-45+i*4+y0);x.stroke()}}
 else{pth(x,[[-12,-50+y0],[4,-50+y0],[6,-40+y0],[-12,-40+y0]]);fst(x,lg(x,0,-50+y0,0,-40+y0,[shade(tc,1.2),tc]),.9);x.strokeStyle='#e0b33a';x.lineWidth=.8;x.beginPath();x.moveTo(-12,-41+y0);x.lineTo(6,-41+y0);x.stroke()}
 horseLeg(x,[-14,-30+y0],F.leg,1,true,H[0],H[2],'#2a1a10');horseLeg(x,[16,-32+y0+rear],F.leg2,1,false,H[0],H[2],'#2a1a10',at===1?7:0);
 // pescoço e cabeça
 const nk=[[10,-50+y0+rear],[16,-64+y0+rear,26,-70+y0+rear],[32,-66+y0+rear],[24,-56+y0,22,-40+y0],[14,-36+y0]];pth(x,nk);fst(x,lg(x,10,-70+y0,26,-40+y0,[H[0],H[1],H[2]]),1.2);
 if(o.armor){x.strokeStyle=AM[1];x.lineWidth=1.6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(12+i*3,-48+y0-i*4+rear);x.lineTo(20+i*3,-44+y0-i*5+rear);x.stroke()}}
 x.strokeStyle='#1a0e06';x.lineWidth=3.2;x.beginPath();x.moveTo(9,-51+y0+rear);x.quadraticCurveTo(16,-66+y0+rear,28,-71+y0+rear);x.stroke();x.strokeStyle='#3a2210';x.lineWidth=1;for(let i=0;i<6;i++){x.beginPath();x.moveTo(10+i*3,-53+y0-i*3+rear);x.lineTo(7+i*3,-49+y0-i*3+rear);x.stroke()}
 x.save();x.translate(31,-67+y0+rear);x.rotate(.65+(at===2?.1:0));
 pth(x,[[-4,-5],[5,-5.4],[16,-3],[20,0],[19,4],[7,5],[-4,4]]);fst(x,lg(x,0,-5,0,5,[H[0],H[1],H[2]]),1.1);
 pth(x,[[-2,-4],[-1,-11],[3,-5]]);fst(x,H[1],.8);ell(x,18,1.6,1.1,.9);x.fillStyle='#120804';x.fill();ell(x,3.6,-1.8,1.2,1);x.fillStyle='#120804';x.fill();ell(x,3.3,-2.2,.4,.3);x.fillStyle='#fff';x.fill();
 if(o.armor){pth(x,[[0,-5.4],[15,-3.6],[16,-1],[1,-1.6]]);fst(x,lg(x,0,-6,0,-1,[AM[0],AM[1]]),.8);pth(x,[[1,-6],[0,-14],[4,-7]]);fst(x,'#c0392b',.6)}
 x.strokeStyle='#5a3418';x.lineWidth=1;x.beginPath();x.moveTo(1,-4.6);x.lineTo(2,4.2);x.moveTo(2,1);x.lineTo(16,2.4);x.stroke();ell(x,15,2.6,1,1);fst(x,GBZ[1],.3);x.restore();
 return{rein:[36,-62+y0+rear]}}
function gRider(x,F,tc,o){const y0=-F.bob,at=F.atk,S=o.skin||['#f0c8a0','#c8906a','#7a4a2a'],sk=(a,b,k)=>lg(x,a,0,b,0,[shade(S[2],k),shade(S[1],k),shade(S[0],k)]);const hip=[o.hx||0,(o.hy||-52)+y0];
 o.back&&o.back(x,y0,at);
 // tronco
 pth(x,[[-6,hip[1]+2],[-8,hip[1]-12],[-7,hip[1]-22],[9,hip[1]-22],[10,hip[1]-12],[7,hip[1]+2]]);fst(x,lg(x,-8,hip[1]-22,10,hip[1]+2,o.torso),1.2);o.chest&&o.chest(x,hip);
 // perna da frente pendendo no flanco
 limb(x,[2,hip[1]],[10,hip[1]+10],5,4,o.thigh?lg(x,0,hip[1],0,hip[1]+10,o.thigh):sk(-4,12,1),1.1);limb(x,[10,hip[1]+10],[7,hip[1]+22],4,3.2,o.shin?lg(x,4,0,12,0,o.shin):sk(4,12,1),1.1);pth(x,[[4,hip[1]+21],[12,hip[1]+21],[12,hip[1]+24],[4,hip[1]+24]]);fst(x,'#5a3a18',.8);
 // cabeça
 x.save();x.translate(2,hip[1]-29);if(at===2)x.rotate(.08);o.head(x);x.restore();
 o.arms(x,hip,at,sk)}

// ---------- Batedor ----------
function drawScoutGreg(x,F,tc){gHorse(x,F,tc,{});
 gRider(x,F,tc,{torso:['#6a9ae8','#2a5ab8','#14306a'],
  back:(x,y0,at)=>{const fl=F.walk?Math.sin(F.ph)*2:0;pth(x,[[-6,-72+y0],[6,-72+y0],[2,-62+y0],[-14-fl,-50+y0],[-24-fl,-56+y0],[-16,-66+y0]]);fst(x,lg(x,-24,-72+y0,6,-50+y0,['#6a9ae8','#1f4fa8','#0a2058']),1)},
  chest:(x,hip)=>{x.strokeStyle='#8a5a2a';x.lineWidth=1.6;x.beginPath();x.moveTo(-6,hip[1]-2);x.lineTo(9,hip[1]-2);x.stroke();pth(x,[[-7,hip[1]-21],[0,hip[1]-24],[9,hip[1]-21],[6,hip[1]-18],[-5,hip[1]-18]]);fst(x,'#e8dcc0',.6);ell(x,0,hip[1]-21,1.6,1.6);fst(x,'#e0b33a',.4)},
  head:(x)=>gFace(x,{hair:'#c89a4a',band:'#1f4fa8',skin:['#f4d0a8','#d09a70','#8a5a3a']}),
  arms:(x,hip,at,sk)=>{const sh=[6,hip[1]-20],el=at===1?[14,hip[1]-30]:at===2?[16,hip[1]-16]:[14,hip[1]-12],hd=at===1?[18,hip[1]-38]:at===2?[26,hip[1]-18]:[24,hip[1]-12];
   const ang=at===1?.2:at===2?.05:-.25;x.save();x.translate(hd[0],hd[1]);x.rotate(ang);limb(x,[-22,0],[30,0],1.1,1.1,'#a07a4a',.6);pth(x,[[30,-1.4],[37,0],[30,1.4]]);fst(x,'#c8ccd4',.6);x.restore();
   limb(x,sh,el,3.8,3.4,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.4,3,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.4,4.2);fst(x,rg(x,sh[0],sh[1],5,['#6a9ae8','#2a5ab8','#14306a']),1);ell(x,hd[0],hd[1],2.8,2.6);fst(x,'#e0b088',.9);
   x.strokeStyle='#4a2a12';x.lineWidth=.8;x.beginPath();x.moveTo(hd[0],hd[1]);x.lineTo(36,-62-F.bob);x.stroke()}})}

// ---------- Hipeu ----------
function drawCavGreg(x,F,tc){gHorse(x,F,tc,{armor:1,H:['#a8764a','#6e4626','#3a220e']});
 gRider(x,F,tc,{torso:[GBZ[0],GBZ[1],GBZ[2]],thigh:['#f2ece0','#b8b0a0'],shin:[GBZ[2],GBZ[1],GBZ[0]],
  back:(x,y0)=>{pth(x,[[-6,-72+y0],[6,-72+y0],[0,-56+y0],[-16,-46+y0],[-20,-56+y0]]);fst(x,lg(x,-20,-72+y0,6,-46+y0,['#e0503a','#a8241a','#5a0e08']),1)},
  chest:(x,hip)=>{x.strokeStyle=GBZ[3];x.lineWidth=.8;x.beginPath();x.moveTo(-5,hip[1]-16);x.quadraticCurveTo(0,hip[1]-13,1,hip[1]-17);x.moveTo(8,hip[1]-16);x.quadraticCurveTo(3,hip[1]-13,1,hip[1]-17);x.moveTo(1,hip[1]-12);x.lineTo(1,hip[1]-3);x.stroke();
   for(let i=0;i<5;i++){pth(x,[[-6+i*3,hip[1]],[-3+i*3,hip[1]],[-3.4+i*3,hip[1]+6],[-6.4+i*3,hip[1]+6]]);fst(x,'#e8d0a0',.5)}
   pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},
  head:(x)=>{ell(x,0,3,5,5);fst(x,'#d09a70',.6);corinth(x,{plume:['#c0392b','#1f4fa8']})},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[10,hip[1]-34]:at===2?[18,hip[1]-18]:[15,hip[1]-12],hd=at===1?[4,hip[1]-44]:at===2?[26,hip[1]-20]:[22,hip[1]-8];
   const ang=at===1?-2.5:at===2?.5:-.7;x.save();x.translate(hd[0],hd[1]);x.rotate(ang);gKopis(x);x.restore();
   limb(x,sh,el,4,3.6,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.8,4.6);fst(x,lg(x,sh[0]-5,sh[1]-5,sh[0]+5,sh[1]+5,[GBZ[0],GBZ[1],GBZ[2]]),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,'#e0b088',.9)}})}

// ---------- Aríete ----------
function drawSiegeGreg(x,F,tc,P){P=P||{};const at=F.atk,sw=at===1?-9:at===2?7:0,rot=F.walk?F.ph:0,y0=-F.bob*.3,W=['#8a6a48','#5a3e24','#2e1e10'],IR=['#9aa0aa','#4a4e56','#1e2024'];
 const wheel=(cx,cy,r,k)=>{ell(x,cx,cy,r,r);fst(x,shade(IR[2],k),1.2);ell(x,cx,cy,r-1.4,r-1.4);fst(x,rg(x,cx-1,cy-1,r,[shade(W[0],k),shade(W[1],k),shade(W[2],k)]),.6);
  x.strokeStyle=shade(W[2],k);x.lineWidth=1.6;for(let i=0;i<4;i++){const a=rot+i*Math.PI/4;x.beginPath();x.moveTo(cx+Math.cos(a)*(r-1.6),cy+Math.sin(a)*(r-1.6));x.lineTo(cx-Math.cos(a)*(r-1.6),cy-Math.sin(a)*(r-1.6));x.stroke()}
  ell(x,cx,cy,2,2);fst(x,shade(IR[1],k),.6);x.fillStyle=shade('#c8ccd4',k);for(let i=0;i<8;i++){const a=i*Math.PI/4+rot;x.beginPath();x.arc(cx+Math.cos(a)*(r-.7),cy+Math.sin(a)*(r-.7),.5,0,7);x.fill()}};
 wheel(-20,-10+y0,8,.7);wheel(20,-10+y0,8,.7);
 // chassi
 pth(x,[[-36,-18+y0],[34,-18+y0],[36,-12+y0],[-34,-12+y0]]);fst(x,lg(x,0,-18+y0,0,-12+y0,[W[0],W[2]]),1.1);
 // tora com cabeça de carneiro, suspensa por correntes
 const ly=-27+y0;x.save();x.translate(sw,0);
 limb(x,[-40,ly],[30,ly],5,5,lg(x,0,ly-5,0,ly+5,['#b08a5a','#7a5430','#3a240e']),1.1);ell(x,-40,ly,2.6,5);fst(x,'#d8b888',.8);x.strokeStyle='rgba(90,60,30,.6)';x.lineWidth=.5;x.beginPath();x.ellipse(-40,ly,1.4,3,0,0,7);x.stroke();
 for(const px of[-26,-4,18]){pth(x,[[px-1.4,ly-5.2],[px+1.4,ly-5.2],[px+1.4,ly+5.2],[px-1.4,ly+5.2]]);fst(x,lg(x,0,ly-5,0,ly+5,IR),.6)}
 x.save();x.translate(32,ly);pth(x,[[-4,-6],[6,-6],[12,-2],[13,3],[8,6],[-4,6]]);fst(x,rg(x,2,-2,12,P.head||[GBZ[0],GBZ[1],GBZ[2]]),1.1);
 x.strokeStyle=OL;x.lineWidth=2.6;x.beginPath();x.arc(2,-1,4.4,-1.2,3.6);x.stroke();x.strokeStyle=(P.head||GBZ)[1];x.lineWidth=1.6;x.stroke();x.strokeStyle=(P.head||GBZ)[0];x.lineWidth=.6;x.beginPath();x.arc(2,-1,2.4,-1,3.4);x.stroke();
 ell(x,9,-1,1,.8);x.fillStyle='#1a0e06';x.fill();ell(x,12.4,2.4,.6,.5);x.fill();x.restore();x.restore();
 // correntes
 for(const px of[-14,10]){for(let i=0;i<4;i++){const t=i/3,cx=px+sw*t,cy=-40+y0+t*9;x.beginPath();x.ellipse(cx,cy,1.4,2.2,i%2?0:1.57,0,7);x.strokeStyle=OL;x.lineWidth=1.8;x.stroke();x.strokeStyle='#9aa0aa';x.lineWidth=.9;x.stroke()}}
 // postes e paredes baixas
 for(const px of[-30,-6,18]){pth(x,[[px-2,-42+y0],[px+2,-42+y0],[px+2,-17+y0],[px-2,-17+y0]]);fst(x,lg(x,px-2,0,px+2,0,[W[1],W[0],W[2]]),1)}
 // cobertura: telhado de couro sobre tábuas, com frontão de madeira
 const roof=[[-36,-40+y0],[24,-40+y0],[30,-60+y0],[-30,-60+y0]];pth(x,roof);fst(x,lg(x,0,-60+y0,0,-40+y0,P.roof||['#a8784a','#7a5030','#4a2c14']),1.3);if(P.reed){x.save();pth(x,roof);x.clip();x.strokeStyle='rgba(90,60,10,.4)';x.lineWidth=.5;for(let i=0;i<40;i++){x.beginPath();x.moveTo(-36+i*1.6,-40+y0);x.lineTo(-30+i*1.6,-60+y0);x.stroke()}x.restore()}
 x.save();pth(x,roof);x.clip();x.strokeStyle='rgba(40,20,6,.55)';x.lineWidth=.7;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-36+i*15,-40+y0);x.lineTo(-30+i*15,-60+y0);x.stroke()}
 x.setLineDash([1.6,1.6]);x.strokeStyle='rgba(240,220,180,.6)';for(let i=0;i<5;i++){x.beginPath();x.moveTo(-34+i*15,-41+y0);x.lineTo(-28+i*15,-59+y0);x.stroke()}x.setLineDash([]);
 x.fillStyle='#c8ccd4';for(let i=0;i<9;i++){x.beginPath();x.arc(-32+i*7,-42+y0,.8,0,7);x.fill()}x.restore();
 pth(x,[[-31,-61+y0],[31,-61+y0],[31,-58+y0],[-31,-58+y0]]);fst(x,lg(x,0,-61+y0,0,-58+y0,IR),.9);
 pth(x,[[24,-40+y0],[30,-60+y0],[38,-40+y0]]);fst(x,lg(x,24,0,38,0,[W[1],W[0],W[2]]),1.1);x.strokeStyle='rgba(30,16,6,.5)';x.lineWidth=.6;for(let i=1;i<4;i++){x.beginPath();x.moveTo(24+i*3.4,-40+y0);x.lineTo(28+i*.6,-56+y0);x.stroke()}
 pth(x,[[-36,-41+y0],[38,-41+y0],[38,-38+y0],[-36,-38+y0]]);fst(x,lg(x,0,-41+y0,0,-38+y0,IR),.9);if(P.band){pth(x,[[-36,-16+y0],[35,-16+y0],[35.6,-14+y0],[-35,-14+y0]]);fst(x,P.band,.4);x.fillStyle='#e0b33a';for(let i=0;i<10;i++)x.fillRect(-33+i*7,-16+y0,2,2)}
 // estandarte da equipe
 pth(x,[[-28,-60+y0],[-28,-74+y0],[-20,-71+y0],[-28,-68+y0]]);fst(x,tc,.6);x.strokeStyle='#3a2410';x.lineWidth=1;x.beginPath();x.moveTo(-28,-58+y0);x.lineTo(-28,-75+y0);x.stroke();
 wheel(-16,-7+y0,9,1);wheel(24,-7+y0,9,1)}

// ---------- Barco de Pesca ----------
function drawFboatGreg(x,F,tc){const v=F.v||'',work=v.includes('w'),full=v.includes('c'),bob=F.walk?Math.sin(F.ph)*1.2:0,y0=bob;
 // recorte de água com espuma (assenta o barco na água do mapa)
 pth(x,[[-46,0],[-30,-5,-10,-4],[10,-5,30,-4],[44,-1],[30,4,10,5],[-10,4,-30,5]]);fst(x,'rgba(20,52,110,.55)',0);
 x.strokeStyle='rgba(230,245,255,.75)';x.lineWidth=1;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-38+i*20,1+(i%2));x.quadraticCurveTo(-33+i*20,-1+(i%2),-28+i*20,1+(i%2));x.stroke()}
 x.save();x.translate(0,y0);x.rotate(F.walk?Math.sin(F.ph)*.02:0);
 // casco: borda de dentro (deck)
 pth(x,[[-30,-20],[-10,-24,12,-24],[32,-24],[24,-18,12,-16],[-22,-16]]);fst(x,lg(x,0,-24,0,-16,['#c8a070','#8a6438']),1);
 x.strokeStyle='rgba(70,40,15,.5)';x.lineWidth=.6;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-20+i*10,-23);x.lineTo(-22+i*10,-17);x.stroke()}
 // cestos e peixes
 const bask=(cx,cy)=>{pth(x,[[cx-5,cy-5],[cx+5,cy-5],[cx+4,cy+1],[cx-4,cy+1]]);fst(x,lg(x,cx-5,0,cx+5,0,['#a87a3a','#e0b060','#8a5a22']),.9);x.strokeStyle='rgba(90,55,15,.7)';x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(cx-5,cy-3.6+i*1.8);x.lineTo(cx+5,cy-3.6+i*1.8);x.stroke()}ell(x,cx,cy-5,5,1.6);fst(x,'#c89a50',.6)};
 bask(-16,-19);bask(14,-20);if(full){for(let i=0;i<4;i++){ell(x,-18+i*1.6,-25-(i%2),2.4,.9,.4);fst(x,'#b8d8ec',.4);ell(x,12+i*1.6,-26-(i%2),2.4,.9,-.3);fst(x,'#a8c8e0',.4)}}
 // mastro e vela listrada azul/branca
 const mx=2;limb(x,[mx,-20],[mx,-86],1.6,1.2,lg(x,mx-2,0,mx+2,0,['#3a2410','#7a5430']),.8);limb(x,[mx-18,-80],[mx+20,-82],1,1,'#5a3a18',.6);
 const sail=[[mx-17,-79],[mx+19,-81],[mx+24,-60,mx+19,-40],[mx-15,-40],[mx-12,-60,mx-17,-79]];pth(x,sail);fst(x,'#f4f2ea',1.1);
 x.save();pth(x,sail);x.clip();for(let i=0;i<4;i++){x.fillStyle='#2a5ab8';x.beginPath();x.moveTo(mx-17+i*9.6,-82);x.lineTo(mx-12+i*9.6,-82);x.quadraticCurveTo(mx-6+i*9.6,-60,mx-10+i*9.6,-38);x.lineTo(mx-15+i*9.6,-38);x.quadraticCurveTo(mx-11+i*9.6,-60,mx-17+i*9.6,-82);x.fill()}
 const g=x.createLinearGradient(mx-17,0,mx+22,0);g.addColorStop(0,'rgba(0,0,0,.18)');g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.12)');x.fillStyle=g;x.fillRect(mx-20,-84,46,46);x.restore();pth(x,sail);x.strokeStyle=OL;x.lineWidth=1;x.stroke();
 x.strokeStyle='#d8c8a0';x.lineWidth=.5;x.beginPath();x.moveTo(mx+19,-40);x.lineTo(30,-24);x.moveTo(mx-15,-40);x.lineTo(-26,-22);x.moveTo(mx,-86);x.lineTo(34,-27);x.stroke();
 pth(x,[[mx,-86],[mx+11,-89],[mx,-92]]);fst(x,tc,.6);
 // casco: costado externo com tábuas, popa e proa curvadas, olho na proa
 const hull=[[-30,-20],[-36,-26],[-40,-34],[-34,-28],[-22,-16],[12,-16],[32,-24],[38,-30],[36,-22],[26,-8],[10,-2],[-14,-2],[-26,-8]];pth(x,hull);fst(x,lg(x,0,-30,0,-2,['#b07a48','#7a4e28','#3e2410']),1.3);
 x.save();pth(x,hull);x.clip();x.strokeStyle='rgba(40,20,6,.5)';x.lineWidth=.7;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-34,-20+i*4);x.quadraticCurveTo(0,-13+i*4,36,-22+i*4);x.stroke()}
 x.strokeStyle='rgba(255,230,190,.35)';x.lineWidth=1;x.beginPath();x.moveTo(-26,-17);x.quadraticCurveTo(0,-14,30,-23);x.stroke();x.restore();
 pth(x,[[-22,-17],[12,-17],[32,-25],[32,-23],[12,-14.6],[-22,-14.6]]);fst(x,'#2a5ab8',.6);
 ell(x,29,-19,2.6,1.6,-.4);fst(x,'#f4f2ea',.6);ell(x,29.6,-19,1,1);x.fillStyle='#1a0e06';x.fill();
 // redes penduradas na borda
 const nb=work?10:0;pth(x,[[-24,-17],[-8,-17],[-6,-8+nb*.2],[-12,-2+nb],[-20,-4+nb*.6],[-26,-10]]);x.fillStyle='rgba(210,200,170,.22)';x.fill();
 x.strokeStyle='rgba(225,215,185,.85)';x.lineWidth=.45;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-24+i*3.2,-17);x.lineTo(-25+i*2.6,-4+nb*.8);x.stroke()}for(let j=0;j<4;j++){x.beginPath();x.moveTo(-25,-14+j*3.4+nb*j*.2);x.quadraticCurveTo(-16,-12+j*3.4+nb*j*.25,-7,-14+j*3.4+nb*j*.15);x.stroke()}
 x.fillStyle='#e0b33a';for(let i=0;i<4;i++){x.beginPath();x.arc(-23+i*5,-16.6,.9,0,7);x.fill()}
 if(work){x.strokeStyle='rgba(230,245,255,.8)';x.lineWidth=.8;x.beginPath();x.ellipse(-14,8,8,2,0,0,7);x.stroke()}
 x.restore()}

// ================= Unidades egípcias em 2.5D =================
const ESK=['#dca476','#a8703e','#5a3418'],ELIN=['#fbf6e8','#d8ccb0'],ETQ='#2fb0a0',EGO='#e0b33a',EBL='#1f4fa8';
// peruca curta egípcia (khat) com faixa
function eWig(x,band){pth(x,[[-8,7],[-8.8,-3],[-5,-8.6],[2,-9.6],[6.6,-6],[6.4,-3.4],[2,-4.6],[-2,-4],[-2.4,1],[-1,7]]);fst(x,lg(x,-8,-9,6,6,['#3a3640','#121016']),1);
 x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=.5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-8,-2+i*2);x.lineTo(-2.4,-2+i*2);x.stroke()}
 if(band){x.strokeStyle=OL;x.lineWidth=2.6;x.beginPath();x.moveTo(-8.4,-3);x.quadraticCurveTo(0,-6.4,6.4,-4.2);x.stroke();x.strokeStyle=band;x.lineWidth=1.6;x.stroke()}}
// rosto egípcio (sem barba, olho delineado)
function eFace(x,o){gFace(x,{skin:ESK,hair:'#121016'});x.strokeStyle='#0a0a10';x.lineWidth=.8;x.beginPath();x.moveTo(2,-1.6);x.lineTo(5.6,-1.8);x.lineTo(6.8,-1);x.stroke();if(o&&o.wig!==false)eWig(x,o&&o.band)}
// escudo egípcio de topo arredondado (couro de boi com bossa de bronze)
function eShield(x,cx,cy,tc,royal){x.save();x.translate(cx,cy);x.rotate(-.12);const P=[[-7,11],[-8,-8],[-6,-14,0,-15],[6,-14,8,-8],[7,11]];
 pth(x,P);fst(x,royal?lg(x,-8,-15,8,11,['#fff0b0','#e0b33a','#8a5a10']):lg(x,-8,0,8,0,['#d8ccb0','#fbf6e8','#c8b890']),1.2);
 if(!royal){x.save();pth(x,P);x.clip();x.fillStyle='#6a3a1a';[[-3,-6,3,2.4],[3,2,2.4,3],[-4,6,2.6,2],[2,-11,2,1.6]].forEach(([a,b,c,d])=>{x.beginPath();x.ellipse(a,b,c,d,.4,0,7);x.fill()});x.restore()}
 else{const I=[[-5,9],[-5.6,-6],[-4,-11,0,-12],[4,-11,5.6,-6],[5,9]];pth(x,I);fst(x,lg(x,0,-12,0,9,['#4a7ae0',EBL,'#0a2058']),.6);
  x.strokeStyle=EGO;x.lineWidth=1;x.beginPath();x.moveTo(-3.4,-3);x.quadraticCurveTo(0,-6,3.4,-3);x.quadraticCurveTo(0,-.6,-3.4,-3);x.moveTo(-.6,-2);x.lineTo(-1.2,2.6);x.moveTo(1.2,-1.8);x.quadraticCurveTo(3.6,1,2.4,3.4);x.stroke();ell(x,0,-3,1.1,1.1);x.fillStyle=EGO;x.fill()}
 pth(x,P);x.strokeStyle=tc;x.lineWidth=1.4;x.stroke();ell(x,0,-1,2.4,2.4);fst(x,lg(x,-2,-3,2,1,['#ffe6a0','#a8741a']),.6);
 x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=.8;x.beginPath();x.moveTo(-6,-6);x.quadraticCurveTo(-5,-12,0,-13);x.stroke();x.restore()}
function eSpear(x){limb(x,[-28,0],[44,0],1.4,1.4,lg(x,0,-2,0,2,['#5a3a18','#c89a60','#5a3a18']),.7);pth(x,[[44,-1.4],[47,-3.2],[57,0],[47,3.2],[44,1.4]]);fst(x,lg(x,44,-3,57,3,['#fff0c0','#d8a040','#6a4214']),.9);x.strokeStyle=ETQ;x.lineWidth=1.4;x.beginPath();x.moveTo(40,-1.6);x.lineTo(40,1.6);x.moveTo(42,-1.6);x.lineTo(42,1.6);x.stroke()}
function eHoe(x){limb(x,[-6,0],[20,0],1.4,1.4,lg(x,0,-2,0,2,['#5a3a18','#b08050']),.6);pth(x,[[18,-1.4],[22,-1.4],[26,9],[21,10]]);fst(x,lg(x,18,0,26,10,['#c8a070','#7a5430']),.8)}

// ---------- Aldeão egípcio ----------
function drawVilEgito(x,F,tc){drawVilGreg(x,F,tc,(tool,ck)=>({skin:ESK,kilt:ELIN,foot:'#8a6a3a',
 chest:(x,y0)=>{usekh(x,0,-62+y0,5,['#2fb0a0','#e0b33a']);pth(x,[[-10,-41+y0],[10,-41+y0],[11,-37+y0],[-11,-37+y0]]);fst(x,'#f4ecd8',.6)},
 apron:(x,y0)=>{pth(x,[[-2,-39+y0],[4,-39+y0],[6,-26+y0],[0,-24+y0]]);fst(x,lg(x,0,-39+y0,0,-24+y0,['#ffffff','#d8ccb0']),.6);x.strokeStyle='rgba(120,100,60,.4)';x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-1+i*2,-37+y0);x.lineTo(1+i*2,-26+y0);x.stroke()}},
 belt:['#2fb0a0','#146a5a'],
 head:(x)=>{eFace(x,{wig:false});pth(x,[[-7,2],[-7.6,-4],[-4,-8.4],[2,-9],[6,-6],[6.2,-3.8],[2,-5],[-2,-4.4],[-3,1]]);fst(x,lg(x,-6,-8,6,0,['#3a3640','#121016']),1)},
 weapon:(x)=>tool==='k'?eHoe(x):gTool(x,tool)}))}

// ---------- Lanceiro egípcio ----------
function drawInfEgito(x,F,tc){
 egHum(x,F,tc,{skin:ESK,kilt:ELIN,foot:'#8a6a3a',
  apron:(x,y0)=>{pth(x,[[-4,-39+y0],[4,-39+y0],[7,-23+y0],[0,-21+y0],[-7,-23+y0]]);fst(x,lg(x,0,-39+y0,0,-21+y0,['#ffffff','#d8ccb0']),.7);x.fillStyle=ETQ;for(let i=0;i<3;i++)x.fillRect(-3.4,-35+i*4.4+y0,6.8,1.4)},
  chest:(x,y0)=>{pth(x,[[-11,-54+y0],[11,-54+y0],[9,-42+y0],[-9,-42+y0]]);fst(x,lg(x,0,-54+y0,0,-42+y0,['#f4ecd8','#c8b890']),.8);x.strokeStyle='rgba(110,90,50,.5)';x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-10,-51+i*3.4+y0);x.lineTo(10,-51+i*3.4+y0);x.stroke()}
   usekh(x,0,-62+y0,6,[EGO,ETQ,EGO,EBL,ETQ])},
  belt:['#2fb0a0','#146a5a'],
  front:(x,y0,at)=>eShield(x,-11,-47+y0+(at===1?-3:0),tc),
  head:(x)=>eFace(x,{band:ETQ}),
  pose:(at,y0)=>at===1?{grip:[6,-86+y0],elb:[17,-80+y0],ang:.15}:at===2?{grip:[26,-62+y0],elb:[21,-62+y0],ang:.12}:{grip:[18,-46+y0],elb:[17,-51+y0],ang:-1.45},
  weapon:(x)=>eSpear(x)})}

// ---------- Arqueiro do Nilo ----------
function drawArcEgito(x,F,tc){
 egHum(x,F,tc,{skin:ESK,kilt:ELIN,foot:'#8a6a3a',
  back:(x,y0)=>{x.save();x.translate(-10,-56+y0);x.rotate(-.35);pth(x,[[-3,-2],[3,-2],[3,20],[-3,20]]);fst(x,lg(x,-3,0,3,0,['#9a6a3a','#d8a860','#6a4420']),1);x.fillStyle=ETQ;x.fillRect(-3,3,6,1.6);x.fillRect(-3,14,6,1.6);x.fillStyle=EGO;x.fillRect(-3,8,6,1.2);
   for(let i=0;i<4;i++){x.strokeStyle='#6a4a22';x.lineWidth=.8;x.beginPath();x.moveTo(-2+i*1.4,-2);x.lineTo(-2.4+i*1.6,-8);x.stroke();pth(x,[[-3.4+i*1.6,-8],[-2.4+i*1.6,-12],[-1.4+i*1.6,-8]]);fst(x,i%2?'#f4ecd8':tc,.3)}x.restore()},
  apron:(x,y0)=>{pth(x,[[-3,-39+y0],[3,-39+y0],[5,-25+y0],[-5,-25+y0]]);fst(x,lg(x,0,-39+y0,0,-25+y0,['#ffffff','#d8ccb0']),.6)},
  chest:(x,y0)=>{pth(x,[[-11,-56+y0],[11,-56+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-11,-56+y0,11,-40+y0,['#e8c890','#b88a50','#7a5428']),1);
   x.strokeStyle=ETQ;x.lineWidth=1.2;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-10,-52+i*4.4+y0);x.lineTo(10,-52+i*4.4+y0);x.stroke()}
   x.strokeStyle='#5a3a18';x.lineWidth=1.6;x.beginPath();x.moveTo(-10,-60+y0);x.lineTo(9,-41+y0);x.stroke();usekh(x,0,-62+y0,5,[EGO,ETQ])},
  belt:['#2fb0a0','#146a5a'],
  head:(x)=>eFace(x,{band:EGO}),
  arms:(x,y0,at,sk)=>gArcherArms(x,y0,at,sk,[shade(ESK[0],1),ESK[1],ESK[2]])})}

// ---------- Faraó Guerreiro ----------
function drawHeroEgito(x,F,tc){
 egHum(x,F,tc,{skin:ESK,kilt:['#fff4c0','#d8b050'],shin:['#ffe6a0','#a8741a'],foot:'#8a5a18',pauldron:[GBZG[0],GBZG[1],GBZG[2]],
  back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*2.4:at?3:0;pth(x,[[-9,-62+y0],[7,-62+y0],[3,-40+y0],[-6-fl,-14],[-18-fl,-16],[-22-fl*1.2,-24],[-16,-48+y0]]);fst(x,lg(x,-22,-60+y0,0,-14,['#4a7ae0',EBL,'#0a2058']),1.2);x.strokeStyle=EGO;x.lineWidth=1;x.beginPath();x.moveTo(-6-fl,-14);x.lineTo(-18-fl,-16);x.lineTo(-22-fl*1.2,-24);x.stroke()},
  apron:(x,y0)=>{pth(x,[[-5,-39+y0],[5,-39+y0],[7,-21+y0],[0,-19+y0],[-7,-21+y0]]);fst(x,lg(x,-5,0,5,0,[GBZG[1],GBZG[0],GBZG[1]]),.8);x.fillStyle=EBL;for(let i=0;i<4;i++)x.fillRect(-5.4,-35+i*4+y0,10.8,1.5);x.fillStyle=ETQ;x.fillRect(-1,-37+y0,2,16)},
  legDeco:(x,h,kn,ft,k)=>{x.strokeStyle=shade(EBL,k);x.lineWidth=1;x.beginPath();x.moveTo(kn[0]-3.6,kn[1]+4);x.lineTo(kn[0]+3.6,kn[1]+4);x.stroke()},
  armDeco:(x,sh,e,hd,k)=>{const m=[(e[0]+hd[0])/2,(e[1]+hd[1])/2];limb(x,m,[(m[0]+hd[0])/2,(m[1]+hd[1])/2],4,3.6,shade(EGO,k),.8);x.strokeStyle=shade(ETQ,k);x.lineWidth=1;x.beginPath();x.moveTo(m[0]-3,m[1]+1);x.lineTo(m[0]+3,m[1]+1);x.stroke()},
  chest:(x,y0)=>{pth(x,[[-12,-56+y0],[12,-56+y0],[10,-42+y0],[-10,-42+y0]]);fst(x,lg(x,-12,-56+y0,12,-42+y0,[GBZG[0],GBZG[1],GBZG[2]]),1);
   for(let r=0;r<3;r++)for(let i=0;i<6;i++){pth(x,[[-10+i*4+(r%2)*2,-54+r*3.6+y0],[-8+i*4+(r%2)*2,-51+r*3.6+y0],[-6+i*4+(r%2)*2,-54+r*3.6+y0]]);fst(x,r%2?EBL:ETQ,.4)}
   usekh(x,0,-62+y0,6,[EGO,ETQ,EGO,EBL,EGO,'#c0392b']);
   x.save();x.translate(0,-47+y0);pth(x,[[-6,-2],[0,-5],[6,-2],[4,3],[-4,3]]);fst(x,lg(x,0,-5,0,3,[GBZG[0],GBZG[1]]),.6);ell(x,0,-.6,2.2,1.8);fst(x,tc,.4);pth(x,[[-6,-2],[-11,-5],[-9,1]]);fst(x,ETQ,.5);pth(x,[[6,-2],[11,-5],[9,1]]);fst(x,ETQ,.5);x.restore()},
  front:(x,y0,at)=>eShield(x,-12,-47+y0+(at===1?-3:0),tc,true),
  head:(x)=>{nemesH(x,EGO,EBL);eFace(x,{wig:false});
   const hood=[[-7,3],[-8.4,-4],[-4.6,-9.8],[3,-10.2],[7.2,-6.4],[6.6,-3.4],[2,-4.8],[-2.6,-4.4],[-3.6,3]];pth(x,hood);fst(x,EGO,1.1);x.save();pth(x,hood);x.clip();x.fillStyle=EBL;for(let i=0;i<10;i++)x.fillRect(-10+i*2.2,-12,1.1,16);x.restore();pth(x,hood);x.strokeStyle=OL;x.lineWidth=1;x.stroke();
   pth(x,[[-7.4,-3.6],[6.8,-5],[7,-3.4],[-7,-2]]);fst(x,lg(x,0,-5,0,-2,[GBZG[0],GBZG[1]]),.6);
   x.save();x.translate(6,-6);pth(x,[[-1,2],[-1.4,-3],[0,-5.6],[2,-4.4],[1,-2],[1.4,2]]);fst(x,lg(x,-1,-5,2,2,[GBZG[0],GBZG[2]]),.6);ell(x,.6,-4.2,.4,.4);x.fillStyle='#c0392b';x.fill();x.restore();
   pth(x,[[2,5],[5,5],[4.4,10],[2.6,10]]);fst(x,lg(x,2,5,5,10,[EBL,'#0a2058']),.5);x.strokeStyle=EGO;x.lineWidth=.5;x.beginPath();x.moveTo(2.4,7);x.lineTo(4.8,7);x.moveTo(2.6,8.6);x.lineTo(4.6,8.6);x.stroke()},
  pose:(at,y0)=>at===1?{grip:[0,-82+y0],elb:[12,-76+y0],ang:-2.3}:at===2?{grip:[28,-48+y0],elb:[23,-55+y0],ang:.45}:{grip:[19,-42+y0],elb:[18,-50+y0],ang:-.9},
  weapon:(x)=>khopesh(x)})}

// ---------- montarias ----------
function drawScoutEgito(x,F,tc){gHorse(x,F,tc,{H:['#efe6d6','#c4b8a4','#7a6e5e']});
 gRider(x,F,tc,{skin:ESK,torso:['#fbf6e8','#e0d4b8','#a8987a'],
  back:(x,y0)=>{const fl=F.walk?Math.sin(F.ph)*2.4:0;pth(x,[[-4,-76+y0],[4,-76+y0],[-6,-64+y0],[-20-fl,-58+y0],[-24-fl,-64+y0],[-12,-72+y0]]);fst(x,lg(x,-24,-76+y0,4,-58+y0,['#fbf6e8','#d8ccb0','#a8987a']),1);x.strokeStyle=EBL;x.lineWidth=1;x.beginPath();x.moveTo(-20-fl,-58+y0);x.lineTo(-24-fl,-64+y0);x.stroke()},
  chest:(x,hip)=>{x.strokeStyle='#8a6a3a';x.lineWidth=1.4;x.beginPath();x.moveTo(-8,hip[1]-20);x.lineTo(9,hip[1]-4);x.stroke();pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,ETQ,.6);x.strokeStyle='rgba(120,100,60,.4)';x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-6+i*5,hip[1]-20);x.lineTo(-4+i*5,hip[1]-4);x.stroke()}},
  head:(x)=>{eFace(x,{wig:false});const tb=[[-7.4,4],[-8.4,-4],[-4.6,-10],[3,-10.6],[7.4,-6.4],[6.6,-3.6],[2,-5],[-2.6,-4.6],[-3.6,4]];pth(x,tb);fst(x,lg(x,-8,-10,7,4,['#ffffff','#e8dcc0','#b8a888']),1);
   x.strokeStyle='rgba(120,100,60,.5)';x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-7,-7+i*2.4);x.quadraticCurveTo(0,-9.4+i*2.4,6.6,-6+i*2.4);x.stroke()}
   x.strokeStyle=OL;x.lineWidth=2.4;x.beginPath();x.moveTo(-8,-3.4);x.quadraticCurveTo(0,-6.4,6.8,-4.4);x.stroke();x.strokeStyle=EBL;x.lineWidth=1.4;x.stroke()},
  arms:(x,hip,at,sk)=>{const sh=[6,hip[1]-20],el=at===1?[14,hip[1]-30]:at===2?[16,hip[1]-16]:[14,hip[1]-12],hd=at===1?[18,hip[1]-38]:at===2?[26,hip[1]-18]:[24,hip[1]-12];
   const ang=at===1?.2:at===2?.05:-.25;x.save();x.translate(hd[0],hd[1]);x.rotate(ang);limb(x,[-22,0],[30,0],1.1,1.1,'#a07a4a',.6);pth(x,[[30,-1.4],[37,0],[30,1.4]]);fst(x,'#c8ccd4',.6);x.fillStyle=tc;x.beginPath();x.moveTo(26,-1);x.lineTo(20,-5);x.lineTo(18,-1);x.fill();x.restore();
   limb(x,sh,el,3.8,3.4,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.4,3,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.4,4.2);fst(x,rg(x,sh[0],sh[1],5,['#ffffff','#e0d4b8','#a8987a']),1);ell(x,hd[0],hd[1],2.8,2.6);fst(x,ESK[0],.9);
   x.strokeStyle='#4a2a12';x.lineWidth=.8;x.beginPath();x.moveTo(hd[0],hd[1]);x.lineTo(36,-62-F.bob);x.stroke()}})}

// camelo com sela e mantas listradas
function eCamel(x,F,tc){const C=['#ecca8e','#c49a5a','#7a5628'],y0=-F.bob,at=F.atk;
 const cLeg=(hip,sw,k,hind)=>{const th=[hip[0]+sw*2+(hind?-2:1),hip[1]+12],kn=[hip[0]+sw*5+(hind?-1:2),hip[1]+24],ft=[hip[0]+sw*9+(hind?0:2),-3];
  limb(x,hip,th,7,4.4,lg(x,hip[0]-7,0,hip[0]+7,0,[shade(C[2],k),shade(C[1],k),shade(C[0],k)]),1.1);limb(x,th,kn,3.6,3,shade(C[1],k),1);ell(x,kn[0],kn[1],3.4,3);fst(x,shade(C[1],k*.9),.9);limb(x,kn,ft,3,2.4,shade(C[1],k*.95),1);
  ell(x,ft[0]+1.4,ft[1]+.8,4.6,1.8);fst(x,shade(C[2],k),.8)};
 x.save();x.translate(-26,-54+y0);x.rotate(.2+(F.walk?Math.sin(F.ph)*.15:0));x.strokeStyle=OL;x.lineWidth=3;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-4,8,-2,16);x.stroke();x.strokeStyle=C[1];x.lineWidth=1.6;x.stroke();x.fillStyle='#3a2410';x.beginPath();x.ellipse(-2,17,1.6,3,0,0,7);x.fill();x.restore();
 cLeg([-18,-46+y0],F.leg2,.72,true);cLeg([12,-46+y0],F.leg,.72,false);
 const body=[[-28,-50+y0],[-28,-60+y0,-18,-64+y0],[-14,-80+y0,-2,-80+y0],[8,-80+y0,12,-64+y0],[20,-62+y0,22,-52+y0],[20,-42+y0],[8,-38+y0,-6,-39+y0],[-20,-40+y0,-27,-44+y0]];
 pth(x,body);fst(x,rg(x,-6,-66+y0,30,[C[0],C[1],C[2]]),1.3);
 x.strokeStyle='rgba(255,240,200,.45)';x.lineWidth=1.4;x.beginPath();x.moveTo(-14,-74+y0);x.quadraticCurveTo(-4,-80+y0,6,-76+y0);x.stroke();
 x.strokeStyle='rgba(90,60,20,.3)';x.lineWidth=.7;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-22+i*7,-50+y0);x.lineTo(-20+i*7,-44+y0);x.stroke()}
 // manta listrada e sela
 const bl=[[-16,-72+y0],[10,-72+y0],[14,-50+y0],[-20,-50+y0]];pth(x,bl);fst(x,'#c0392b',1);x.save();pth(x,bl);x.clip();[EGO,ETQ,tc,EGO,ETQ].forEach((c,i)=>{x.fillStyle=c;x.fillRect(-22,-68+i*4+y0,40,1.8)});x.restore();pth(x,bl);x.strokeStyle=OL;x.lineWidth=1;x.stroke();
 for(let i=0;i<7;i++){const px=-19+i*5.2;x.strokeStyle=EGO;x.lineWidth=.8;x.beginPath();x.moveTo(px,-50+y0);x.lineTo(px,-46+y0);x.stroke();ell(x,px,-45.4+y0,1,1.2);fst(x,i%2?ETQ:tc,.3)}
 pth(x,[[-12,-80+y0],[8,-80+y0],[10,-76+y0],[-14,-76+y0]]);fst(x,lg(x,0,-80+y0,0,-76+y0,['#a8743a','#5a3a18']),.9);
 cLeg([-14,-46+y0],F.leg,1,true);cLeg([16,-46+y0],F.leg2,1,false);
 // pescoço em S e cabeça
 const nk=at===2?6:at===1?-3:0;
 limb(x,[16,-58+y0],[28+nk,-50+y0],7,5.4,lg(x,16,-60+y0,28,-46+y0,[C[0],C[1],C[2]]),1.2);limb(x,[28+nk,-50+y0],[34+nk,-74+y0],5.4,4,lg(x,28,-74+y0,36,-50+y0,[C[0],C[1],C[2]]),1.2);
 x.strokeStyle='rgba(120,80,30,.5)';x.lineWidth=1.2;for(let i=0;i<4;i++){x.beginPath();x.moveTo(30+nk+i*.8,-54+y0-i*5);x.lineTo(27+nk+i*.8,-55+y0-i*5);x.stroke()}
 x.save();x.translate(35+nk,-76+y0);x.rotate(.15);pth(x,[[-5,-3],[3,-5],[10,-3],[14,0],[13,4],[8,5],[0,5],[-5,3]]);fst(x,lg(x,0,-5,0,5,[C[0],C[1],C[2]]),1.1);
 pth(x,[[8,4],[13,4],[12,7],[8,6.4]]);fst(x,C[2],.6);pth(x,[[-3,-3],[-4,-7],[-1,-4]]);fst(x,C[1],.6);
 ell(x,3,-1.6,1.4,1);x.fillStyle='#1a0e06';x.fill();x.strokeStyle='#1a0e06';x.lineWidth=.5;x.beginPath();x.moveTo(1.4,-2.8);x.lineTo(4.4,-3);x.stroke();ell(x,12.6,0,.8,.5);x.fill();
 x.strokeStyle='#5a3418';x.lineWidth=1;x.beginPath();x.moveTo(-1,-4);x.lineTo(0,4.4);x.moveTo(0,1);x.lineTo(12,2);x.stroke();for(let i=0;i<3;i++){ell(x,2+i*4,2.6,.8,1);fst(x,i===1?tc:ETQ,.3)}x.restore()}
function drawCavEgito(x,F,tc){eCamel(x,F,tc);
 gRider(x,F,tc,{skin:ESK,hx:-2,hy:-80,torso:['#fbf6e8','#e0d4b8','#a8987a'],thigh:ELIN,
  back:(x,y0)=>{pth(x,[[-8,-100+y0],[2,-100+y0],[-6,-86+y0],[-20,-80+y0],[-22,-90+y0]]);fst(x,lg(x,-22,-100+y0,2,-80+y0,['#4a7ae0',EBL,'#0a2058']),1)},
  chest:(x,hip)=>{pth(x,[[-8,hip[1]-21],[10,hip[1]-21],[9,hip[1]-6],[-7,hip[1]-6]]);fst(x,lg(x,-8,0,10,0,['#d8a860','#a87a3a','#6a4a1a']),.9);x.strokeStyle=ETQ;x.lineWidth=1;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-7,hip[1]-18+i*4);x.lineTo(9,hip[1]-18+i*4);x.stroke()}usekh(x,1,hip[1]-21,4,[EGO,ETQ]);pth(x,[[-7,hip[1]-3],[9,hip[1]-3],[9,hip[1]],[-7,hip[1]]]);fst(x,tc,.6)},
  head:(x)=>eFace(x,{band:EGO}),
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[12,hip[1]-34]:at===2?[18,hip[1]-16]:[15,hip[1]-12],hd=at===1?[10,hip[1]-44]:at===2?[28,hip[1]-16]:[24,hip[1]-10];
   const ang=at===1?.3:at===2?.25:-.35;x.save();x.translate(hd[0],hd[1]);x.rotate(ang);eSpear(x);x.restore();
   limb(x,sh,el,4,3.6,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.6,4.4);fst(x,rg(x,sh[0],sh[1],5,[GBZ[0],GBZ[1],GBZ[2]]),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,ESK[0],.9)}})}

// ---------- Aríete egípcio ----------
function drawSiegeEgito(x,F,tc){drawSiegeGreg(x,F,tc,{roof:['#e8cc80','#b8943a','#6a4a14'],reed:true,band:ETQ})}

// ---------- Barco de pesca de papiro ----------
function drawFboatEgito(x,F,tc){const v=F.v||'',work=v.includes('w'),full=v.includes('c'),y0=F.walk?Math.sin(F.ph)*1.2:0;
 pth(x,[[-48,0],[-30,-5,-10,-4],[10,-5,30,-4],[46,-1],[30,4,10,5],[-10,4,-30,5]]);fst(x,'rgba(20,52,110,.55)',0);
 x.strokeStyle='rgba(230,245,255,.75)';x.lineWidth=1;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-40+i*21,1+(i%2));x.quadraticCurveTo(-35+i*21,-1+(i%2),-30+i*21,1+(i%2));x.stroke()}
 x.save();x.translate(0,y0);x.rotate(F.walk?Math.sin(F.ph)*.02:0);
 // convés de tábuas
 pth(x,[[-28,-19],[-8,-22,14,-22],[30,-21],[22,-17,10,-15],[-22,-15]]);fst(x,lg(x,0,-22,0,-15,['#d8b880','#9a7a40']),1);
 // remo-leme na popa
 limb(x,[-30,-34],[-40,-2],1.4,1.2,'#7a5430',.6);pth(x,[[-41,-8],[-37,-8],[-38,2],[-43,1]]);fst(x,'#a87a48',.6);
 // cestos
 const bask=(cx,cy)=>{pth(x,[[cx-5,cy-5],[cx+5,cy-5],[cx+4,cy+1],[cx-4,cy+1]]);fst(x,lg(x,cx-5,0,cx+5,0,['#b8903a','#ecc068','#8a6022']),.9);x.strokeStyle='rgba(90,55,15,.7)';x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(cx-5,cy-3.6+i*1.8);x.lineTo(cx+5,cy-3.6+i*1.8);x.stroke()}ell(x,cx,cy-5,5,1.6);fst(x,'#d8a850',.6)};
 bask(-14,-18);bask(16,-19);if(full){for(let i=0;i<4;i++){ell(x,-16+i*1.6,-24-(i%2),2.4,.9,.4);fst(x,'#b8d8ec',.4);ell(x,14+i*1.6,-25-(i%2),2.4,.9,-.3);fst(x,'#a8c8e0',.4)}}
 // mastro com verga dupla e vela alta de linho
 const mx=2;limb(x,[mx,-19],[mx,-84],1.6,1.2,lg(x,mx-2,0,mx+2,0,['#3a2410','#7a5430']),.8);
 const sail=[[mx-14,-80],[mx+16,-80],[mx+19,-60,mx+16,-38],[mx-14,-38],[mx-11,-60,mx-14,-80]];pth(x,sail);fst(x,lg(x,mx-14,0,mx+19,0,['#e8dcc0','#fbf6e8','#d8ccb0']),1.1);
 x.save();pth(x,sail);x.clip();x.strokeStyle='rgba(150,130,90,.35)';x.lineWidth=.5;for(let i=0;i<8;i++){x.beginPath();x.moveTo(mx-14,-76+i*5);x.lineTo(mx+19,-76+i*5);x.stroke()}
 x.save();x.translate(mx+2,-60);x.strokeStyle=EBL;x.lineWidth=1.4;x.beginPath();x.moveTo(-5,-1.6);x.quadraticCurveTo(0,-5,5,-1.6);x.quadraticCurveTo(0,1.6,-5,-1.6);x.moveTo(-1,0);x.lineTo(-1.6,5);x.moveTo(1.4,.2);x.quadraticCurveTo(4.6,3,3,6);x.stroke();ell(x,0,-1.6,1.4,1.4);x.fillStyle=EBL;x.fill();x.restore();x.restore();
 pth(x,sail);x.strokeStyle=OL;x.lineWidth=1;x.stroke();
 for(const yy of[-81,-38]){limb(x,[mx-17,yy],[mx+19,yy],1.2,1.2,'#5a3a18',.6);x.fillStyle=EGO;x.fillRect(mx-15,yy-.8,3,1.6);x.fillRect(mx+13,yy-.8,3,1.6)}
 x.strokeStyle='#d8c8a0';x.lineWidth=.5;x.beginPath();x.moveTo(mx,-84);x.lineTo(30,-26);x.moveTo(mx,-84);x.lineTo(-28,-26);x.stroke();
 pth(x,[[mx,-84],[mx+11,-87],[mx,-90]]);fst(x,tc,.6);
 // casco de feixes de papiro: popa alta curvada, proa erguida com umbela
 const hull=[[-28,-19],[-38,-30],[-42,-44],[-36,-40],[-32,-30],[-20,-16],[14,-16],[30,-24],[38,-36],[40,-30],[34,-18],[24,-6],[8,-1],[-14,-1],[-24,-6]];
 pth(x,hull);fst(x,lg(x,0,-40,0,-1,['#ecd28a','#c8a450','#7a5a1a']),1.3);
 x.save();pth(x,hull);x.clip();x.strokeStyle='rgba(110,80,20,.45)';x.lineWidth=.6;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-44,-24+i*3.6);x.quadraticCurveTo(0,-12+i*3.6,42,-32+i*3.6);x.stroke()}
 x.strokeStyle='#7a5228';x.lineWidth=1.4;for(let i=0;i<9;i++){const px=-30+i*7.4;x.beginPath();x.moveTo(px,-22+Math.abs(i-4)*.6);x.lineTo(px+1.6,-1);x.stroke()}
 x.strokeStyle='rgba(255,245,210,.4)';x.lineWidth=1;x.beginPath();x.moveTo(-24,-17);x.quadraticCurveTo(0,-14,28,-22);x.stroke();x.restore();
 x.strokeStyle='#7a5228';x.lineWidth=1.4;for(const[a,b]of[[-37,-34],[-34,-28],[34,-28],[37,-32]]){x.beginPath();x.moveTo(a-2,b);x.lineTo(a+2,b+2);x.stroke()}
 for(let i=0;i<5;i++){const a=-2.2+i*.3;x.strokeStyle='#8aa040';x.lineWidth=1;x.beginPath();x.moveTo(38,-36);x.lineTo(38+Math.cos(a)*7,-36+Math.sin(a)*7);x.stroke()}
 x.save();x.translate(-42,-44);for(let i=0;i<5;i++){const a=-1.2-i*.35;x.strokeStyle='#8aa040';x.lineWidth=1;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*6,Math.sin(a)*6);x.stroke()}x.restore();
 pth(x,[[-20,-17],[14,-17],[30,-25],[30,-23],[14,-14.6],[-20,-14.6]]);fst(x,ETQ,.6);
 // redes
 const nb=work?10:0;pth(x,[[-22,-16],[-6,-16],[-4,-8+nb*.2],[-10,-2+nb],[-18,-4+nb*.6],[-24,-10]]);x.fillStyle='rgba(210,200,170,.22)';x.fill();
 x.strokeStyle='rgba(225,215,185,.85)';x.lineWidth=.45;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-22+i*3.2,-16);x.lineTo(-23+i*2.6,-4+nb*.8);x.stroke()}for(let j=0;j<4;j++){x.beginPath();x.moveTo(-23,-13+j*3.4+nb*j*.2);x.quadraticCurveTo(-14,-11+j*3.4+nb*j*.25,-5,-13+j*3.4+nb*j*.15);x.stroke()}
 if(work){x.strokeStyle='rgba(230,245,255,.8)';x.lineWidth=.8;x.beginPath();x.ellipse(-12,8,8,2,0,0,7);x.stroke()}
 x.restore()}

// ================= Unidades nórdicas em 2.5D =================
const NSK=['#f6d4b4','#d8a080','#8a5a3a'],NIR=['#e4e8ee','#9aa2ae','#4a505a','#22262c'],NWO=['#8a6a48','#5e4428','#2e2010'];
// cabelo comprido, barba trançada e elmo nórdico (nasal ou com guarda de olhos)
function nHead(x,o){const hc=o.hair||'#c8902a',hd=shade(hc,.6);
 pth(x,[[-6,-2],[-9,6],[-8,13],[-4,12],[-3,4]]);fst(x,lg(x,-9,0,-3,12,[hc,hd]),1);
 gFace(x,{skin:NSK,hair:hc});
 pth(x,[[-2,2],[1,3.4],[6.4,2.6],[7,5.4],[5,10],[3,14],[1,10],[-2,7]]);fst(x,lg(x,0,2,0,14,[shade(hc,1.15),hd]),1);
 x.strokeStyle=hd;x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(1+i*1.6,4);x.lineTo(2+i*1.2,11);x.stroke()}ell(x,2.6,12,1,1);fst(x,'#c0c6cc',.3);
 pth(x,[[2.6,4.4],[6.2,4],[5.4,5.4],[3,5.4]]);fst(x,'#8a4a3a',0);
 if(o.helm){const I=o.gold?['#fff0b0','#e0b33a','#8a5a10','#4a2c08']:NIR;
  pth(x,[[-8,0],[-8.4,-5],[-5,-10],[1,-11.4],[6,-8.6],[8,-4],[8,0],[3,-1.6],[-3,-1.4]]);fst(x,rg(x,-1,-7,12,[I[0],I[1],I[2]]),1.1);
  x.strokeStyle=I[3];x.lineWidth=.7;x.beginPath();x.moveTo(0,-11);x.lineTo(1,-1.6);x.moveTo(-8,-3);x.quadraticCurveTo(0,-6,8,-2.4);x.stroke();
  pth(x,[[-8.4,-1],[8.4,-1.6],[8.4,.6],[-8.4,1.2]]);fst(x,lg(x,0,-2,0,1,[I[1],I[2]]),.8);x.fillStyle=I[0];for(let i=0;i<5;i++){x.beginPath();x.arc(-6.4+i*3.4,-.2,.5,0,7);x.fill()}
  pth(x,[[5.6,0],[7.6,0],[7.4,5],[6,5.4]]);fst(x,lg(x,5,0,8,0,[I[1],I[2]]),.8);
  if(o.helm==='spect'){x.strokeStyle=OL;x.lineWidth=2.2;x.beginPath();x.ellipse(3.4,-1.6,2.6,2,0,0,7);x.stroke();x.strokeStyle=I[1];x.lineWidth=1.2;x.stroke()}
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=.8;x.beginPath();x.arc(-1,-5,5,3.5,4.6);x.stroke()}
 else if(o.hood){pth(x,[[-8,3],[-8.6,-4],[-5,-9.6],[2,-10.4],[6.6,-7],[6.8,-3],[2,-5],[-2,-4],[-3,4]]);fst(x,lg(x,-8,-10,6,4,o.hood),1);furEll(x,-1,-3,7,2,10,.25,0);fst(x,'#d8c8a8',.6)}}
// escudo redondo nórdico de tábuas pintadas
function nShield(x,cx,cy,tc,o){x.save();x.translate(cx,cy);o=o||{};
 ell(x,0,0,11.4,13.6);fst(x,lg(x,-11,0,11,0,[NWO[0],'#b08a5a',NWO[1]]),1.3);
 x.save();x.beginPath();x.ellipse(0,0,10.4,12.6,0,0,7);x.clip();
 if(o.pattern==='swirl'){x.fillStyle=tc;for(let i=0;i<3;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,14,i*2.09,i*2.09+1.1);x.closePath();x.fill()}x.fillStyle='#f2e8d0';for(let i=0;i<3;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,14,i*2.09+1.1,i*2.09+1.4);x.closePath();x.fill()}}
 else{x.fillStyle=tc;x.beginPath();x.moveTo(0,-14);x.lineTo(0,14);x.lineTo(12,14);x.lineTo(12,-14);x.fill();x.fillStyle='#f2e8d0';x.fillRect(-.8,-14,1.6,28)}
 x.strokeStyle='rgba(40,20,6,.35)';x.lineWidth=.6;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(i*3,-13);x.lineTo(i*3,13);x.stroke()}x.restore();
 x.strokeStyle=OL;x.lineWidth=2.6;x.beginPath();x.ellipse(0,0,11,13.2,0,0,7);x.stroke();x.strokeStyle=o.gold?'#e0b33a':NIR[2];x.lineWidth=1.4;x.stroke();
 ell(x,.6,0,3.4,3.8);fst(x,rg(x,-.6,-1.4,4,o.gold?['#fff0b0','#e0b33a','#8a5a10']:[NIR[0],NIR[1],NIR[2]]),.9);
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=.9;x.beginPath();x.ellipse(0,0,9.6,12,0,3.5,4.6);x.stroke();x.restore()}
// cota de malha (textura de anéis) sobre o tronco
function nMail(x,y0,top,bot){const P=[[-12,top+y0],[-6,top-4+y0],[6,top-4+y0],[12,top+y0],[11,bot-8+y0],[10,bot+y0],[-10,bot+y0],[-11,bot-8+y0]];pth(x,P);fst(x,lg(x,-12,top+y0,12,bot+y0,[NIR[0],NIR[1],NIR[2],NIR[1]]),1.1);
 x.save();pth(x,P);x.clip();x.strokeStyle='rgba(30,34,40,.45)';x.lineWidth=.45;for(let r=0;r<16;r++)for(let i=0;i<9;i++){x.beginPath();x.arc(-12+i*3+(r%2)*1.5,top-4+r*1.6+y0,1,0,Math.PI);x.stroke()}x.restore()}
function nAxe(x,big){const L=big?30:18;limb(x,[-8,0],[L,0],1.5,1.5,lg(x,0,-2,0,2,['#4a2c12','#a87848','#4a2c12']),.6);
 pth(x,[[L-6,-1.6],[L-3,-3],[L,-10],[L+5,-12],[L+4,-2],[L+5,8],[L,6],[L-3,2],[L-6,1.6]]);fst(x,lg(x,L-6,-12,L+5,8,[NIR[0],NIR[1],NIR[2]]),.9);
 x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=.6;x.beginPath();x.moveTo(L+4.4,-10);x.quadraticCurveTo(L+3,-2,L+4.4,7);x.stroke()}
function nSword(x){limb(x,[-5,0],[4,0],1.6,1.6,'#3a2414',.6);ell(x,-6,0,1.8,1.8);fst(x,'#c8ccd4',.5);pth(x,[[3,-4.6],[5,-4.6],[5,4.6],[3,4.6]]);fst(x,NIR[1],.6);
 pth(x,[[5,-1.8],[28,-1.6],[32,0],[28,1.6],[5,1.8]]);fst(x,lg(x,5,-2,32,2,['#ffffff','#c8d0dc','#7a8494']),.9);x.strokeStyle='rgba(90,100,120,.6)';x.lineWidth=.6;x.beginPath();x.moveTo(6,0);x.lineTo(26,0);x.stroke()}

// ---------- Coletor ----------
function drawVilNord(x,F,tc){drawVilGreg(x,F,tc,(tool,ck)=>({skin:NSK,kilt:['#8a7a52','#5a4a2a'],thigh:['#8a7a62','#5e5040','#3a3024'],shin:['#c8b890','#7a6a4a'],sleeve:['#7a9a5a','#4e6a34','#2a3a1a'],foot:'#4a3018',
 legDeco:(x,h,kn,ft,k)=>{x.strokeStyle=shade('#5a4a30',k);x.lineWidth=.7;for(let i=0;i<4;i++){x.beginPath();x.moveTo(kn[0]-3.4,kn[1]+3+i*3);x.lineTo(kn[0]+3.4,kn[1]+5+i*3);x.stroke()}},
 chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-38+y0],[-10,-38+y0]]);fst(x,lg(x,-12,-62+y0,12,-38+y0,['#7a9a5a','#4e6a34','#2a3a1a']),1.1);
  x.strokeStyle='rgba(20,30,10,.35)';x.lineWidth=.6;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-10,-58+i*3.4+y0);x.lineTo(10,-58+i*3.4+y0);x.stroke()}
  pth(x,[[-6,-63+y0],[6,-63+y0],[4,-58+y0],[0,-55+y0],[-4,-58+y0]]);fst(x,'#c8a868',.6);x.strokeStyle='#c0392b';x.lineWidth=1;x.beginPath();x.moveTo(-11,-41+y0);x.lineTo(11,-41+y0);x.stroke()},
 belt:['#7a5228','#3a2410'],
 head:(x)=>nHead(x,{hair:'#a86a2a'}),
 weapon:(x)=>tool==='a'?nAxe(x,false):gTool(x,tool)}))}

// ---------- Huscarl ----------
function drawInfNord(x,F,tc){
 egHum(x,F,tc,{skin:NSK,kilt:['#a8a8b0','#5a5e68'],thigh:['#6a5a4a','#4a3e30','#2a2018'],shin:['#c8b890','#7a6a4a'],sleeve:[NIR[0],NIR[1],NIR[2]],foot:'#3a2410',
  legDeco:(x,h,kn,ft,k)=>{x.strokeStyle=shade('#5a4a30',k);x.lineWidth=.7;for(let i=0;i<4;i++){x.beginPath();x.moveTo(kn[0]-3.4,kn[1]+3+i*3);x.lineTo(kn[0]+3.4,kn[1]+5+i*3);x.stroke()}},
  chest:(x,y0)=>{nMail(x,y0,-59,-30);pth(x,[[-11,-42+y0],[11,-42+y0],[11,-38+y0],[-11,-38+y0]]);fst(x,lg(x,0,-42+y0,0,-38+y0,['#8a5a2a','#4a2c12']),.8);
   furEll(x,0,-61+y0,12,3.6,14,.3,0);fst(x,lg(x,0,-65+y0,0,-57+y0,['#8a7a62','#4a3e30']),.8)},
  belt:['#8a5a2a','#4a2c12'],
  front:(x,y0,at)=>nShield(x,-11,-47+y0+(at===1?-3:0),tc),
  head:(x)=>nHead(x,{hair:'#d8a848',helm:'nasal'}),
  pose:(at,y0)=>at===1?{grip:[2,-84+y0],elb:[12,-78+y0],ang:-2.5}:at===2?{grip:[28,-48+y0],elb:[23,-55+y0],ang:.5}:{grip:[19,-40+y0],elb:[18,-49+y0],ang:-1.15},
  weapon:(x)=>nAxe(x,true)})}

// ---------- Lançador de Machados ----------
function drawArcNord(x,F,tc){
 egHum(x,F,tc,{skin:NSK,kilt:['#a86a3a','#6a3a1a'],thigh:['#8a6a4a','#5e4428','#3a2814'],shin:['#c8b890','#7a6a4a'],foot:'#3a2410',
  apron:(x,y0)=>{for(const px of[-8,7]){x.save();x.translate(px,-34+y0);x.rotate(px<0?.4:-.4);limb(x,[0,-6],[0,8],1,1,'#6a4a22',.5);pth(x,[[-1,-6],[-5,-8],[-5,-3],[-1,-4]]);fst(x,NIR[1],.6);x.restore()}},
  chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-38+y0],[-10,-38+y0]]);fst(x,lg(x,-12,-62+y0,12,-38+y0,['#c08a4a','#8a5a28','#4a2c10']),1.1);
   x.strokeStyle='rgba(40,20,6,.45)';x.lineWidth=.7;x.beginPath();x.moveTo(0,-62+y0);x.lineTo(0,-39+y0);x.moveTo(-10,-50+y0);x.lineTo(10,-50+y0);x.stroke();x.fillStyle='#d8c8a0';for(let i=0;i<4;i++){x.beginPath();x.arc(-6+i*4,-55+y0,.7,0,7);x.fill()}
   furEll(x,-6,-61+y0,7,3,10,.3,0);fst(x,lg(x,-12,0,0,0,['#6a5a4a','#3a3024']),.7)},
  belt:['#8a5a2a','#4a2c12'],
  head:(x)=>nHead(x,{hair:'#8a3a1a',hood:['#4e6a34','#2a3a1a']}),
  pose:(at,y0)=>at===1?{grip:[-2,-82+y0],elb:[8,-74+y0],ang:-2.7}:at===2?{grip:[30,-56+y0],elb:[24,-60+y0],ang:.15}:{grip:[19,-38+y0],elb:[18,-48+y0],ang:-1.05},
  weapon:(x,at)=>{if(at!==2)nAxe(x,false);else{x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;x.beginPath();x.arc(0,0,9,-1.2,.3);x.stroke()}}})}

// ---------- Hersir ----------
function drawHeroNord(x,F,tc){
 egHum(x,F,tc,{skin:NSK,kilt:['#a8a8b0','#5a5e68'],thigh:['#7a2a20','#5a1a12','#300a06'],shin:['#c8b890','#7a6a4a'],sleeve:[NIR[0],NIR[1],NIR[2]],foot:'#3a2410',
  back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*3:at?4:0;pth(x,[[-10,-62+y0],[8,-62+y0],[4,-40+y0],[-6-fl,-12],[-22-fl,-14],[-30-fl*1.4,-22],[-20,-46+y0]]);fst(x,lg(x,-30,-60+y0,0,-12,['#c0392b','#8a1a12','#4a0806']),1.2);
   x.strokeStyle='rgba(40,0,0,.4)';x.lineWidth=.8;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-8+i*3,-58+y0);x.quadraticCurveTo(-14+i*2-fl,-36,-20+i*4-fl,-16);x.stroke()}
   x.strokeStyle='#e0b33a';x.lineWidth=1;x.beginPath();x.moveTo(-6-fl,-12);x.lineTo(-22-fl,-14);x.lineTo(-30-fl*1.4,-22);x.stroke()},
  armDeco:(x,sh,e,hd,k)=>{const m=[(e[0]+hd[0])/2,(e[1]+hd[1])/2];for(let i=0;i<2;i++){x.strokeStyle=OL;x.lineWidth=2.4;x.beginPath();x.moveTo(m[0]-3.4,m[1]-1+i*2.4);x.lineTo(m[0]+3.4,m[1]+i*2.4);x.stroke();x.strokeStyle=shade('#e0b33a',k);x.lineWidth=1.4;x.stroke()}},
  chest:(x,y0)=>{nMail(x,y0,-59,-30);pth(x,[[-11,-56+y0],[11,-56+y0],[9,-44+y0],[-9,-44+y0]]);fst(x,lg(x,-11,-56+y0,11,-44+y0,['#7a5a3a','#4a3018']),.8);x.strokeStyle='#e0b33a';x.lineWidth=.8;x.strokeRect(-8,-54+y0,16,8);
   x.save();x.translate(0,-50+y0);x.strokeStyle='#e0b33a';x.lineWidth=1;x.beginPath();x.moveTo(0,-3);x.lineTo(0,3);x.moveTo(0,-1);x.lineTo(-2.4,-3);x.moveTo(0,-1);x.lineTo(2.4,-3);x.stroke();x.restore();
   pth(x,[[-11,-42+y0],[11,-42+y0],[11,-38+y0],[-11,-38+y0]]);fst(x,lg(x,0,-42+y0,0,-38+y0,['#8a5a2a','#4a2c12']),.8);
   furEll(x,0,-61+y0,14,4.4,16,.32,0);fst(x,lg(x,0,-66+y0,0,-56+y0,['#e8dcc4','#8a7a62']),.9);ell(x,-9,-60+y0,2,2);fst(x,'#e0b33a',.5);ell(x,9,-60+y0,2,2);fst(x,'#e0b33a',.5)},
  belt:['#e0b33a','#8a5a10'],
  front:(x,y0,at)=>nShield(x,-12,-47+y0+(at===1?-3:0),tc,{pattern:'swirl',gold:1}),
  head:(x)=>nHead(x,{hair:'#e8c068',helm:'spect',gold:1}),
  pose:(at,y0)=>at===1?{grip:[0,-82+y0],elb:[12,-76+y0],ang:-2.4}:at===2?{grip:[28,-50+y0],elb:[23,-56+y0],ang:.55}:{grip:[19,-42+y0],elb:[18,-50+y0],ang:-.6},
  weapon:(x)=>nSword(x)})}

// ---------- montarias ----------
function drawScoutNord(x,F,tc){gHorse(x,F,tc,{H:['#d8b07a','#a87c48','#5a3e1e']});
 gRider(x,F,tc,{skin:NSK,torso:['#c08a4a','#8a5a28','#4a2c10'],thigh:['#6a5a4a','#3a3024'],shin:['#c8b890','#7a6a4a'],
  back:(x,y0)=>{const fl=F.walk?Math.sin(F.ph)*2:0;pth(x,[[-6,-72+y0],[6,-72+y0],[2,-62+y0],[-14-fl,-50+y0],[-24-fl,-56+y0],[-16,-66+y0]]);fst(x,lg(x,-24,-72+y0,6,-50+y0,['#6a8a4a','#3e5a28','#1e2e10']),1)},
  chest:(x,hip)=>{furEll(x,1,hip[1]-21,9,3,12,.3,0);fst(x,lg(x,0,hip[1]-25,0,hip[1]-17,['#8a7a62','#4a3e30']),.7);x.strokeStyle='#4a2c12';x.lineWidth=1.6;x.beginPath();x.moveTo(-6,hip[1]-2);x.lineTo(9,hip[1]-2);x.stroke();ell(x,1,hip[1]-2,1.4,1.4);fst(x,tc,.4)},
  head:(x)=>nHead(x,{hair:'#c88a2a',helm:'nasal'}),
  arms:(x,hip,at,sk)=>{const sh=[6,hip[1]-20],el=at===1?[14,hip[1]-30]:at===2?[16,hip[1]-16]:[14,hip[1]-12],hd=at===1?[18,hip[1]-38]:at===2?[26,hip[1]-18]:[24,hip[1]-12];
   const ang=at===1?.2:at===2?.05:-.25;x.save();x.translate(hd[0],hd[1]);x.rotate(ang);limb(x,[-22,0],[30,0],1.1,1.1,'#8a6a3a',.6);pth(x,[[30,-1.6],[38,0],[30,1.6]]);fst(x,lg(x,30,-2,38,2,NIR),.6);x.restore();
   limb(x,sh,el,3.8,3.4,lg(x,sh[0]-4,0,sh[0]+4,0,['#4a2c10','#8a5a28','#c08a4a']),1);limb(x,el,hd,3.4,3,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.4,4.2);fst(x,rg(x,sh[0],sh[1],5,['#c08a4a','#8a5a28','#4a2c10']),1);ell(x,hd[0],hd[1],2.8,2.6);fst(x,NSK[0],.9);
   x.strokeStyle='#4a2a12';x.lineWidth=.8;x.beginPath();x.moveTo(hd[0],hd[1]);x.lineTo(36,-62-F.bob);x.stroke()}})}
function drawCavNord(x,F,tc){gHorse(x,F,tc,{armor:1,H:['#5a4a3e','#3a2e24','#1a140e'],metal:NIR,cloth:['#c0392b','#8a1a12','#4a0806']});
 gRider(x,F,tc,{skin:NSK,torso:[NIR[0],NIR[1],NIR[2]],thigh:['#7a2a20','#4a1a12'],shin:['#c8b890','#7a6a4a'],
  back:(x,y0)=>{pth(x,[[-6,-72+y0],[6,-72+y0],[0,-56+y0],[-18,-44+y0],[-22,-56+y0]]);fst(x,lg(x,-22,-72+y0,6,-44+y0,['#c0392b','#8a1a12','#4a0806']),1);furEll(x,0,-71+y0,8,3,10,.3,0);fst(x,'#d8c8a8',.6)},
  chest:(x,hip)=>{x.save();x.beginPath();x.rect(-9,hip[1]-23,20,24);x.clip();x.strokeStyle='rgba(30,34,40,.45)';x.lineWidth=.45;for(let r=0;r<14;r++)for(let i=0;i<7;i++){x.beginPath();x.arc(-8+i*3+(r%2)*1.5,hip[1]-22+r*1.6,1,0,Math.PI);x.stroke()}x.restore();
   pth(x,[[-7,hip[1]-3],[9,hip[1]-3],[9,hip[1]],[-7,hip[1]]]);fst(x,'#e0b33a',.6);ell(x,1,hip[1]-1.5,1.4,1.4);fst(x,tc,.4)},
  head:(x)=>nHead(x,{hair:'#e0b060',helm:'nasal',gold:1}),
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[10,hip[1]-34]:at===2?[18,hip[1]-18]:[15,hip[1]-12],hd=at===1?[4,hip[1]-44]:at===2?[26,hip[1]-20]:[22,hip[1]-8];
   const ang=at===1?-2.5:at===2?.5:-.7;x.save();x.translate(hd[0],hd[1]);x.rotate(ang);nSword(x);x.restore();
   limb(x,sh,el,4,3.6,lg(x,sh[0]-4,0,sh[0]+4,0,[NIR[2],NIR[1],NIR[0]]),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.8,4.6);fst(x,rg(x,sh[0],sh[1],5,[NIR[0],NIR[1],NIR[2]]),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,NSK[0],.9)}})}

// ---------- Aríete nórdico ----------
function drawSiegeNord(x,F,tc){drawSiegeGreg(x,F,tc,{roof:['#7a6450','#4e3e2e','#261c12'],band:'#5a5e66',head:[NIR[0],NIR[1],NIR[2]]})}

// ---------- Barco de pesca nórdico (faering) ----------
function drawFboatNord(x,F,tc){const v=F.v||'',work=v.includes('w'),full=v.includes('c'),y0=F.walk?Math.sin(F.ph)*1.2:0;
 pth(x,[[-48,0],[-30,-5,-10,-4],[10,-5,30,-4],[46,-1],[30,4,10,5],[-10,4,-30,5]]);fst(x,'rgba(20,52,110,.55)',0);
 x.strokeStyle='rgba(230,245,255,.75)';x.lineWidth=1;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-40+i*21,1+(i%2));x.quadraticCurveTo(-35+i*21,-1+(i%2),-30+i*21,1+(i%2));x.stroke()}
 x.save();x.translate(0,y0);x.rotate(F.walk?Math.sin(F.ph)*.02:0);
 pth(x,[[-28,-19],[-8,-22,14,-22],[30,-21],[22,-17,10,-15],[-22,-15]]);fst(x,lg(x,0,-22,0,-15,['#a88a68','#6a5038']),1);
 const bask=(cx,cy)=>{pth(x,[[cx-5,cy-5],[cx+5,cy-5],[cx+4,cy+1],[cx-4,cy+1]]);fst(x,lg(x,cx-5,0,cx+5,0,['#7a5a3a','#b08a5a','#5a3e22']),.9);x.strokeStyle='rgba(40,25,10,.7)';x.lineWidth=.6;x.beginPath();x.moveTo(cx-4.6,cy-2);x.lineTo(cx+4.6,cy-2);x.stroke();ell(x,cx,cy-5,5,1.6);fst(x,'#8a6a48',.6)};
 bask(-14,-18);bask(16,-19);if(full){for(let i=0;i<4;i++){ell(x,-16+i*1.6,-24-(i%2),2.4,.9,.4);fst(x,'#b8d8ec',.4);ell(x,14+i*1.6,-25-(i%2),2.4,.9,-.3);fst(x,'#a8c8e0',.4)}}
 // mastro e vela quadrada listrada vermelho/branco
 const mx=2;limb(x,[mx,-19],[mx,-86],1.7,1.3,lg(x,mx-2,0,mx+2,0,['#2e2010','#6a5030']),.8);limb(x,[mx-20,-80],[mx+22,-80],1.2,1.2,'#4a3018',.6);
 const sail=[[mx-19,-79],[mx+21,-79],[mx+25,-60,mx+21,-40],[mx-17,-40],[mx-14,-60,mx-19,-79]];pth(x,sail);fst(x,'#f2e8d0',1.1);
 x.save();pth(x,sail);x.clip();for(let i=0;i<5;i++){x.fillStyle=i%2?'#f2e8d0':'#b8281e';x.beginPath();x.moveTo(mx-19+i*8.4,-82);x.lineTo(mx-11+i*8.4,-82);x.quadraticCurveTo(mx-5+i*8.4,-60,mx-9+i*8.4,-38);x.lineTo(mx-17+i*8.4,-38);x.quadraticCurveTo(mx-13+i*8.4,-60,mx-19+i*8.4,-82);x.fill()}
 const g=x.createLinearGradient(mx-19,0,mx+25,0);g.addColorStop(0,'rgba(0,0,0,.18)');g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.14)');x.fillStyle=g;x.fillRect(mx-22,-84,50,46);x.restore();pth(x,sail);x.strokeStyle=OL;x.lineWidth=1;x.stroke();
 x.strokeStyle='#c8b890';x.lineWidth=.5;x.beginPath();x.moveTo(mx,-86);x.lineTo(32,-26);x.moveTo(mx,-86);x.lineTo(-28,-26);x.stroke();pth(x,[[mx,-86],[mx+11,-89],[mx,-92]]);fst(x,tc,.6);
 // casco de tábuas sobrepostas, roda de proa espiralada
 const hull=[[-28,-19],[-36,-28],[-38,-36],[-33,-32],[-22,-16],[14,-16],[30,-26],[36,-38],[39,-34],[34,-20],[24,-6],[8,-1],[-14,-1],[-26,-8]];pth(x,hull);fst(x,lg(x,0,-38,0,-1,['#9a7a58','#6a4e32','#2e2012']),1.3);
 x.save();pth(x,hull);x.clip();for(let i=0;i<5;i++){x.strokeStyle='rgba(20,12,4,.55)';x.lineWidth=.9;x.beginPath();x.moveTo(-40,-22+i*4);x.quadraticCurveTo(0,-11+i*4,42,-30+i*4);x.stroke();x.strokeStyle='rgba(255,230,190,.25)';x.lineWidth=.6;x.beginPath();x.moveTo(-40,-21+i*4);x.quadraticCurveTo(0,-10+i*4,42,-29+i*4);x.stroke()}
 x.fillStyle='#c8ccd4';for(let i=0;i<10;i++){x.beginPath();x.arc(-24+i*5.4,-16+Math.abs(i-4)*.3,.5,0,7);x.fill()}x.restore();
 x.save();x.translate(37,-38);x.strokeStyle=OL;x.lineWidth=3;x.beginPath();x.arc(2.6,-2.6,3,3.6,1.6+Math.PI*2);x.stroke();x.strokeStyle='#7a5a3a';x.lineWidth=1.6;x.stroke();x.restore();
 pth(x,[[-20,-17],[14,-17],[30,-27],[30,-25],[14,-14.6],[-20,-14.6]]);fst(x,tc,.6);
 const nb=work?10:0;pth(x,[[-22,-16],[-6,-16],[-4,-8+nb*.2],[-10,-2+nb],[-18,-4+nb*.6],[-24,-10]]);x.fillStyle='rgba(210,200,170,.22)';x.fill();
 x.strokeStyle='rgba(225,215,185,.85)';x.lineWidth=.45;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-22+i*3.2,-16);x.lineTo(-23+i*2.6,-4+nb*.8);x.stroke()}for(let j=0;j<4;j++){x.beginPath();x.moveTo(-23,-13+j*3.4+nb*j*.2);x.quadraticCurveTo(-14,-11+j*3.4+nb*j*.25,-5,-13+j*3.4+nb*j*.15);x.stroke()}
 x.fillStyle='#a87a48';for(let i=0;i<4;i++){x.beginPath();x.arc(-21+i*5,-16.4,1,0,7);x.fill()}
 if(work){x.strokeStyle='rgba(230,245,255,.8)';x.lineWidth=.8;x.beginPath();x.ellipse(-12,8,8,2,0,0,7);x.stroke()}
 x.restore()}

// ================= Unidades astecas em 2.5D =================
const ASK=['#cc8e5c','#9a5e34','#5a3418'],AJD='#2fb08a',AGO='#e8b83a',ARD='#c0392b',ATQ='#2fb0c0';
// leque de penas (ângulos em radianos; -PI/2 = para cima)
function aFeathers(x,cx,cy,cols,n,len,a0,a1){for(let i=0;i<n;i++){const a=n>1?a0+(a1-a0)*i/(n-1):a0,c=cols[i%cols.length],L=len*(.85+.15*Math.sin(i*1.7));x.save();x.translate(cx,cy);x.rotate(a);
 pth(x,[[0,-1.4],[L*.5,-3.2,L,-1.4],[L+2.4,0],[L,1.4,L*.5,3.2],[0,1.4]]);fst(x,lg(x,0,0,L+2,0,[shade(c,.7),c,shade(c,1.25)]),.6);x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=.4;x.beginPath();x.moveTo(1,0);x.lineTo(L,0);x.stroke();x.restore()}}
// escudo chimalli com franja de plumas
function aShield(x,cx,cy,tc,o){o=o||{};x.save();x.translate(cx,cy);
 for(let i=0;i<7;i++){const px=-7+i*2.4;x.save();x.translate(px,9);x.rotate(.08*(i-3));pth(x,[[-1.3,0],[1.3,0],[1.6,9],[0,11],[-1.6,9]]);fst(x,lg(x,0,0,0,11,[(o.fringe||[ARD,AJD,AGO])[i%3],'#1a1a10']),.5);x.restore()}
 ell(x,0,0,10.6,12.8);fst(x,rg(x,-3,-4,14,o.base||['#5ad0d8',ATQ,'#0a5a6a']),1.3);
 if(o.sun){sunDisc(x,0,0,7);x.strokeStyle=AGO;x.lineWidth=1.2;for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(Math.cos(a)*7.4,Math.sin(a)*8.8);x.lineTo(Math.cos(a)*9.6,Math.sin(a)*11.6);x.stroke()}}
 else{x.strokeStyle=AGO;x.lineWidth=1.4;x.beginPath();x.moveTo(-6,3);x.lineTo(-6,-1);x.lineTo(-2,-1);x.lineTo(-2,-5);x.lineTo(2,-5);x.lineTo(2,-1);x.lineTo(6,-1);x.lineTo(6,3);x.lineTo(2,3);x.lineTo(2,-1);x.stroke();
  x.fillStyle=o.dot||ARD;for(let i=0;i<8;i++){const a=i*Math.PI/4;x.beginPath();x.arc(Math.cos(a)*8.4,Math.sin(a)*10,1,0,7);x.fill()}}
 x.strokeStyle=OL;x.lineWidth=2.4;x.beginPath();x.ellipse(0,0,10.2,12.4,0,0,7);x.stroke();x.strokeStyle=tc;x.lineWidth=1.3;x.stroke();
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=.9;x.beginPath();x.ellipse(0,0,8.8,11,0,3.5,4.6);x.stroke();x.restore()}
// macuahuitl: clava de madeira com lâminas de obsidiana
function aMacua(x,gold){limb(x,[-6,0],[5,0],1.6,1.6,'#4a2a12',.6);if(gold){ell(x,-6,0,2,2);fst(x,AGO,.5)}
 pth(x,[[4,-2.6],[29,-3.6],[33,0],[29,3.6],[4,2.6]]);fst(x,lg(x,0,-4,0,4,gold?['#f0c850','#b0801a','#6a4410']:['#a87a48','#6e4a26','#3a2410']),1);
 for(const s of[-1,1])for(let i=0;i<6;i++){const px=7+i*4;pth(x,[[px,s*3],[px+1.6,s*6.4],[px+3.4,s*3.4]]);fst(x,lg(x,px,s*3,px+3,s*6,['#5a5a6e','#0e0e18']),.4)}
 x.strokeStyle='rgba(220,220,255,.7)';x.lineWidth=.4;for(let i=0;i<6;i++){x.beginPath();x.moveTo(7.6+i*4,-3.4);x.lineTo(8.6+i*4,-5.4);x.stroke()}
 if(gold){x.fillStyle=AJD;for(let i=0;i<3;i++){x.beginPath();x.arc(10+i*7,0,1,0,7);x.fill()}}}
// atlatl com dardo
function aAtlatl(x,at){limb(x,[-4,0],[14,0],1.3,1.1,lg(x,0,-2,0,2,['#5a3a18','#b08050']),.6);pth(x,[[13,-1],[16,-3],[16,1]]);fst(x,'#7a5430',.5);
 if(at!==2){limb(x,[-12,-2],[40,-2],.9,.9,'#c8a070',.5);pth(x,[[40,-3.4],[46,-2],[40,-.6]]);fst(x,'#2a2a34',.5);aFeathers(x,-12,-2,[ARD,AJD],3,5,Math.PI-.4,Math.PI+.4)}
 else{x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;x.beginPath();x.arc(4,0,10,-1.2,.3);x.stroke()}}
// cabeça humana asteca
function aFace(x,o){o=o||{};gFace(x,{skin:ASK,hair:'#121016',band:o.band});if(o.paint){x.fillStyle=o.paint;x.fillRect(1,-3,6,1.4)}}

// ---------- Macehual ----------
function drawVilAzt(x,F,tc){drawVilGreg(x,F,tc,(tool,ck)=>({skin:ASK,kilt:['#f4ecd8','#c8b890'],foot:'#8a6a3a',
 back:(x,y0,at,F)=>{pth(x,[[-10,-62+y0],[6,-63+y0],[2,-40+y0],[-8,-24+y0],[-16,-28+y0],[-14,-48+y0]]);fst(x,lg(x,-16,-62+y0,6,-24+y0,['#fbf6e8','#e0d4b8','#a8987a']),1);
  x.strokeStyle='rgba(120,100,60,.4)';x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-10+i*4,-60+y0);x.lineTo(-14+i*4,-30+y0);x.stroke()}
  if(ck==='w'){for(let i=0;i<3;i++){x.save();x.translate(-12,-58+y0+i*4);x.rotate(-.35);limb(x,[-10,0],[14,0],2.6,2.6,lg(x,0,-3,0,3,['#b07a4a','#6a4422']),.8);x.restore()}}
  else if(ck==='g'||ck==='p'){ell(x,-12,-50+y0,8,9);fst(x,rg(x,-14,-54+y0,10,['#d8c090','#a08050','#5a4020']),1);for(let i=0;i<4;i++){ell(x,-15+i*2.6,-58+y0-(i%2),1.6,1.3);fst(x,ck==='g'?'#ffd84a':'#a8a8a0',.4)}}
  else if(ck==='f'){ell(x,-12,-48+y0,7.6,6);fst(x,lg(x,-20,0,-4,0,['#a87a3a','#d8a85a','#8a5a22']),1);for(let i=0;i<3;i++){ell(x,-15+i*3,-54+y0,1.6,3.4,.3);fst(x,'#f0c84a',.4)}}},
 backHand:(x,h)=>{if(tool==='k'){x.save();x.translate(h[0]-2,h[1]-4);for(let i=0;i<4;i++){const a=-.5+i*.3;x.save();x.rotate(a);pth(x,[[-1.6,0],[1.6,0],[2,-12],[0,-15],[-2,-12]]);fst(x,lg(x,-2,0,2,0,['#f0c84a','#ffe08a','#c89a2a']),.6);
  x.strokeStyle='rgba(140,90,10,.5)';x.lineWidth=.4;for(let j=0;j<4;j++){x.beginPath();x.moveTo(-1.4,-3-j*2.6);x.lineTo(1.4,-3-j*2.6);x.stroke()}pth(x,[[-2,0],[-4,-8],[-1,-4]]);fst(x,'#7ab048',.4);x.restore()}x.restore()}},
 chest:(x,y0)=>{pth(x,[[-6,-63+y0],[8,-62+y0],[6,-58+y0],[-4,-58+y0]]);fst(x,'#e0d4b8',.6);ell(x,6,-60+y0,2,2);fst(x,ARD,.5)},
 apron:(x,y0)=>{pth(x,[[-3,-39+y0],[4,-39+y0],[5,-24+y0],[0,-22+y0],[-4,-24+y0]]);fst(x,lg(x,0,-39+y0,0,-22+y0,['#ffffff','#d8ccb0']),.6);x.fillStyle=ARD;x.fillRect(-3,-26+y0,8,1.4)},
 belt:['#f4ecd8','#a89878'],
 head:(x)=>{aFace(x,{band:ARD});pth(x,[[-6,-6],[-3,-12],[1,-9],[-2,-6]]);fst(x,'#1a1416',.8);x.strokeStyle=ARD;x.lineWidth=1.2;x.beginPath();x.moveTo(-4,-8);x.lineTo(-1,-9);x.stroke()},
 weapon:(x)=>gTool(x,tool)}))}

// ---------- Batedor ----------
function drawScoutAzt(x,F,tc){
 egHum(x,F,tc,{skin:ASK,kilt:['#e8dcb8','#b8a880'],foot:'#8a6a3a',
  legDeco:(x,h,kn,ft,k)=>{x.strokeStyle=shade('#8a5a2a',k);x.lineWidth=.8;for(let i=0;i<3;i++){x.beginPath();x.moveTo(ft[0]-2.6,ft[1]-2-i*2.4);x.lineTo(ft[0]+3,ft[1]-1-i*2.4);x.stroke()}},
  chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-38+y0],[-10,-38+y0]]);fst(x,lg(x,-12,-62+y0,12,-38+y0,['#efe4c4','#c8b888','#8a7a50']),1.1);
   x.save();x.beginPath();x.rect(-12,-63+y0,24,25);x.clip();x.strokeStyle='rgba(110,90,50,.4)';x.lineWidth=.5;for(let i=-6;i<8;i++){x.beginPath();x.moveTo(-12+i*3,-63+y0);x.lineTo(-4+i*3,-38+y0);x.stroke()}x.restore();
   x.strokeStyle=ATQ;x.lineWidth=1.2;x.beginPath();x.moveTo(-11,-42+y0);x.lineTo(11,-42+y0);x.stroke()},
  belt:['#2fb0c0','#14606a'],
  front:(x,y0,at)=>{x.save();x.translate(-11,-46+y0+(at===1?-3:0));ell(x,0,0,7.4,8.6);fst(x,rg(x,-2,-2,9,['#f0d890','#c8a050','#7a5a20']),1.1);x.strokeStyle='rgba(110,70,20,.6)';x.lineWidth=.6;for(let r=2;r<8;r+=2){x.beginPath();x.ellipse(0,0,r*.85,r,0,0,7);x.stroke()}ell(x,0,0,1.6,1.8);fst(x,tc,.5);x.restore()},
  head:(x)=>{aFeathers(x,-2,-6,['#3a7ad8','#f4f2ea','#3a7ad8'],5,12,-2.5,-1.1);aFace(x,{band:'#3a7ad8'})},
  pose:(at,y0)=>at===1?{grip:[6,-80+y0],elb:[17,-74+y0],ang:.1}:at===2?{grip:[26,-58+y0],elb:[21,-60+y0],ang:.1}:{grip:[18,-44+y0],elb:[17,-50+y0],ang:-1.2},
  weapon:(x)=>{limb(x,[-14,0],[26,0],1.2,1.2,'#8a6a3a',.6);pth(x,[[26,-2.4],[33,0],[26,2.4]]);fst(x,lg(x,26,-2,33,2,['#5a5a6e','#0e0e18']),.6);aFeathers(x,23,0,[ATQ,'#f4f2ea'],2,4,1.2,1.9)}})}

// ---------- Guerreiro Jaguar ----------
function drawInfAzt(x,F,tc){const Y=['#ffd27a','#e0a040','#8a5418'];
 const spots=(x,pts)=>{for(const[a,b,r]of pts){x.strokeStyle='rgba(40,20,4,.85)';x.lineWidth=.8;x.beginPath();x.arc(a,b,r,0,7);x.stroke();x.fillStyle='rgba(60,30,6,.75)';x.beginPath();x.arc(a,b,r*.4,0,7);x.fill()}};
 egHum(x,F,tc,{skin:Y,kilt:['#f4ecd8','#c8b890'],foot:'#8a5418',
  back:(x,y0,at,F)=>{const sw=F.walk?Math.sin(F.ph)*.25:0;x.save();x.translate(-8,-38+y0);x.rotate(.5+sw);x.strokeStyle=OL;x.lineWidth=4.6;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-14,6,-16,22);x.stroke();x.strokeStyle=Y[1];x.lineWidth=3;x.stroke();
   x.strokeStyle='#3a1e04';x.lineWidth=1.2;for(let i=0;i<4;i++){x.beginPath();x.arc(-6-i*2.6,6+i*4,1,0,7);x.stroke()}x.restore()},
  legDeco:(x,h,kn,ft,k)=>spots(x,[[h[0]-1,h[1]+6,1.4],[kn[0]+1,kn[1]-4,1.2],[kn[0],kn[1]+6,1.2]]),
  armDeco:(x,sh,e,hd,k)=>spots(x,[[(sh[0]+e[0])/2,(sh[1]+e[1])/2,1.2],[(e[0]+hd[0])/2,(e[1]+hd[1])/2,1.1]]),
  chest:(x,y0)=>{spots(x,[[-7,-56+y0,1.6],[0,-52+y0,1.8],[7,-56+y0,1.5],[-5,-46+y0,1.6],[5,-46+y0,1.6]]);pth(x,[[-4,-54+y0],[4,-54+y0],[3,-42+y0],[-3,-42+y0]]);x.fillStyle='rgba(255,245,215,.45)';x.fill()},
  apron:(x,y0)=>{pth(x,[[-3,-39+y0],[4,-39+y0],[5,-25+y0],[-4,-25+y0]]);fst(x,lg(x,0,-39+y0,0,-25+y0,['#ffffff','#d8ccb0']),.6);x.fillStyle=ARD;x.fillRect(-3,-28+y0,8,1.4)},
  belt:[AGO,'#8a5a10'],
  front:(x,y0,at)=>aShield(x,-11,-48+y0+(at===1?-3:0),tc,{}),
  head:(x,at)=>{pth(x,[[-8,-2],[-12,8],[-9,14],[-4,10]]);fst(x,lg(x,-12,0,-4,0,[Y[2],Y[1]]),1);
   aFace(x,{paint:'#1a1416'});
   const op=at?2:0;pth(x,[[-6,6],[6,8+op],[15,6+op],[15,8.6+op],[4,11.4+op],[-6,9.4]]);fst(x,lg(x,0,6,0,11,[Y[0],Y[1]]),1);x.fillStyle='#fff';for(let i=0;i<4;i++){x.beginPath();x.moveTo(4+i*2.6,7.4+op);x.lineTo(5.2+i*2.6,5+op);x.lineTo(6.4+i*2.6,7.6+op);x.fill()}
   const up=[[-9,1],[-10,-8],[-6,-14.6],[4,-15.6],[12,-11],[18,-6],[17,-2.6],[8,-3.6],[-2,-3.6],[-6,2]];pth(x,up);fst(x,rg(x,2,-10,16,[Y[0],Y[1],Y[2]]),1.2);
   spots(x,[[-4,-9,1.4],[2,-12,1.3],[8,-9,1.1],[-6,-3,1.1]]);ell(x,-3,-14.6,2.4,2);fst(x,Y[1],.7);ell(x,3,-15.4,2.2,1.8);fst(x,Y[1],.7);
   ell(x,17,-5,1.6,1.2);fst(x,'#3a1a10',.4);glowEye(x,10,-9,1.2,'#ffb020');
   x.fillStyle='#fff';for(let i=0;i<4;i++){x.beginPath();x.moveTo(5+i*2.8,-3.4);x.lineTo(6.2+i*2.8,-1);x.lineTo(7.4+i*2.8,-3.4);x.fill()}
   x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=.8;x.beginPath();x.arc(1,-9,6,3.5,4.6);x.stroke()},
  pose:(at,y0)=>at===1?{grip:[0,-82+y0],elb:[12,-76+y0],ang:-2.4}:at===2?{grip:[28,-48+y0],elb:[23,-55+y0],ang:.5}:{grip:[19,-40+y0],elb:[18,-49+y0],ang:-.8},
  weapon:(x)=>aMacua(x)})}

// ---------- Atirador de Atlatl ----------
function drawArcAzt(x,F,tc){
 egHum(x,F,tc,{skin:ASK,kilt:['#f4ecd8','#c8b890'],thigh:['#efe4c8','#c8b890','#8a7a5a'],foot:'#8a6a3a',
  back:(x,y0)=>{x.save();x.translate(-10,-50+y0);x.rotate(-.5);for(let i=0;i<4;i++){limb(x,[-2+i*1.4,14],[-2+i*1.4,-18],.7,.7,'#c8a070',.4);aFeathers(x,-2+i*1.4,12,[i%2?ARD:AJD],1,4,Math.PI/2,Math.PI/2)}x.restore()},
  chest:(x,y0)=>{const P=[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[11,-36+y0],[-11,-36+y0]];pth(x,P);fst(x,lg(x,-12,-62+y0,12,-36+y0,['#fbf6e8','#e0d4b8','#a8987a']),1.1);
   x.save();pth(x,P);x.clip();x.strokeStyle='rgba(120,100,60,.5)';x.lineWidth=.6;for(let i=0;i<9;i++){x.beginPath();x.moveTo(-12,-62+i*3+y0);x.lineTo(12,-62+i*3+y0);x.stroke()}for(let i=0;i<9;i++){x.beginPath();x.moveTo(-12+i*3,-63+y0);x.lineTo(-12+i*3,-36+y0);x.stroke()}x.restore();
   x.strokeStyle=ARD;x.lineWidth=1.2;x.beginPath();x.moveTo(-11,-37+y0);x.lineTo(11,-37+y0);x.stroke()},
  belt:[ARD,'#6a1a12'],
  front:(x,y0,at)=>{x.save();x.translate(-11,-44+y0+(at===1?-3:0));ell(x,0,0,6.4,7.6);fst(x,rg(x,-2,-2,8,['#f0d890','#c8a050','#7a5a20']),1);ell(x,0,0,3.4,4);fst(x,ARD,.6);ell(x,0,0,1.4,1.6);fst(x,tc,.4);x.restore()},
  head:(x)=>{aFeathers(x,-2,-6,[AJD,ARD,AGO,AJD],5,11,-2.6,-1.3);aFace(x,{band:ARD})},
  pose:(at,y0)=>at===1?{grip:[-2,-80+y0],elb:[8,-72+y0],ang:-2.9}:at===2?{grip:[30,-56+y0],elb:[24,-60+y0],ang:.15}:{grip:[19,-40+y0],elb:[18,-49+y0],ang:-.35},
  weapon:(x,at)=>aAtlatl(x,at)})}

// ---------- Guerreiro Águia ----------
function drawCavAzt(x,F,tc){const E=['#8a6a4a','#5a3e24','#2a1a0c'];
 const feath=(x,a,b,k)=>{const n=4;for(let i=0;i<n;i++){const t=i/n,px=a[0]+(b[0]-a[0])*t,py=a[1]+(b[1]-a[1])*t;x.save();x.translate(px,py+2);x.rotate(1.3);pth(x,[[0,-1.6],[6,-2],[9,0],[6,2],[0,1.6]]);fst(x,lg(x,0,0,9,0,[shade(E[1],k),shade('#d8c8a8',k)]),.5);x.restore()}};
 egHum(x,F,tc,{skin:E,kilt:['#f4ecd8','#c8b890'],foot:'#e0a830',
  legDeco:(x,h,kn,ft,k)=>{for(let i=0;i<3;i++){const p=[h[0]+(kn[0]-h[0])*i/3,h[1]+(kn[1]-h[1])*i/3];pth(x,[[p[0]-4,p[1]],[p[0]+4,p[1]],[p[0],p[1]+5]]);fst(x,shade(i%2?E[0]:'#c8b090',k),.4)}},
  armDeco:(x,sh,e,hd,k)=>feath(x,sh,hd,k),
  chest:(x,y0)=>{for(let r=0;r<5;r++)for(let i=0;i<5;i++){const px=-9+i*4.4+(r%2)*2.2,py=-60+r*4.4+y0;pth(x,[[px-2.4,py],[px+2.4,py],[px,py+4]]);fst(x,r%2?E[0]:'#c8b090',.35)}
   usekh(x,0,-62+y0,5,[AGO,AJD,AGO])},
  apron:(x,y0)=>{pth(x,[[-3,-39+y0],[4,-39+y0],[5,-24+y0],[-4,-24+y0]]);fst(x,lg(x,0,-39+y0,0,-24+y0,['#ffffff','#d8ccb0']),.6);x.fillStyle=AJD;x.fillRect(-3,-27+y0,8,1.4)},
  belt:[AGO,'#8a5a10'],
  front:(x,y0,at)=>aShield(x,-11,-48+y0+(at===1?-3:0),tc,{base:['#f07a5a',ARD,'#6a1a0e'],fringe:[AJD,AGO,'#2a1a0c'],dot:AGO}),
  head:(x,at)=>{aFeathers(x,-6,-6,['#3a2414','#d8c8a8','#5a3e24'],6,13,-2.9,-1.6);
   aFace(x,{paint:AGO});
   pth(x,[[-2,7],[8,8],[12,6],[11,9],[2,11]]);fst(x,lg(x,0,6,0,11,['#ffe08a','#c89a2a']),.8);
   const up=[[-9,1],[-10,-8],[-6,-14],[3,-15],[8,-12],[11,-8],[9,-3.6],[-2,-3.6],[-6,2]];pth(x,up);fst(x,rg(x,0,-10,14,[E[0],E[1],E[2]]),1.2);
   for(let r=0;r<3;r++)for(let i=0;i<4;i++){const px=-7+i*4+(r%2)*2,py=-12+r*3;pth(x,[[px-2,py],[px+2,py],[px,py+3]]);fst(x,r%2?'#d8c8a8':E[0],.3)}
   const op=at?1.6:0;pth(x,[[7,-11],[15,-12],[21,-7],[20,-2+op],[17,-4+op],[13,-4],[7,-5]]);fst(x,lg(x,7,-12,21,-2,['#ffe9a0','#f0b830','#8a5a10']),1);pth(x,[[19,-4+op],[21,-1+op],[18,-1+op]]);fst(x,'#8a5a10',.4);
   ell(x,6,-9,1.6,1.4);fst(x,rg(x,6,-9,1.8,['#fff6a0','#e0a020']),.4);ell(x,6.3,-9,.6,.8);x.fillStyle='#000';x.fill();x.strokeStyle='#1a0e06';x.lineWidth=.9;x.beginPath();x.moveTo(3,-10.6);x.lineTo(9,-10);x.stroke()},
  pose:(at,y0)=>at===1?{grip:[0,-82+y0],elb:[12,-76+y0],ang:-2.4}:at===2?{grip:[28,-48+y0],elb:[23,-55+y0],ang:.5}:{grip:[19,-40+y0],elb:[18,-49+y0],ang:-.8},
  weapon:(x)=>aMacua(x)})}

// ---------- Cavaleiro do Sol ----------
function drawHeroAzt(x,F,tc){const G=['#fff0b0','#f0c040','#a06a10'];
 egHum(x,F,tc,{skin:ASK,kilt:['#f0c040','#a06a10'],shin:['#fff0b0','#b07a18'],foot:'#8a5a18',pauldron:G,sleeve:G,
  back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*3:at?4:0;const cp=[[-10,-62+y0],[8,-62+y0],[4,-40+y0],[-6-fl,-12],[-22-fl,-14],[-30-fl*1.4,-22],[-20,-46+y0]];pth(x,cp);fst(x,lg(x,-30,-60+y0,0,-12,[ARD,'#8a1a12','#4a0806']),1.2);
   x.save();pth(x,cp);x.clip();x.strokeStyle=AJD;x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-34,-50+i*8+y0);x.lineTo(10,-56+i*8+y0);x.stroke()}x.restore();
   for(let i=0;i<6;i++){x.save();x.translate(-8-fl-i*4,-13-i*1.6);x.rotate(1.6+i*.1);pth(x,[[0,-1.4],[5,-2],[8,0],[5,2],[0,1.4]]);fst(x,i%2?AJD:AGO,.4);x.restore()}},
  legDeco:(x,h,kn,ft,k)=>{ell(x,kn[0],kn[1],3.6,2.8);fst(x,shade(AJD,k),.6)},
  armDeco:(x,sh,e,hd,k)=>{const m=[(e[0]+hd[0])/2,(e[1]+hd[1])/2];x.strokeStyle=OL;x.lineWidth=3;x.beginPath();x.moveTo(m[0]-3.6,m[1]);x.lineTo(m[0]+3.6,m[1]+1);x.stroke();x.strokeStyle=shade(AJD,k);x.lineWidth=1.8;x.stroke()},
  apron:(x,y0)=>{pth(x,[[-5,-39+y0],[5,-39+y0],[7,-21+y0],[0,-19+y0],[-7,-21+y0]]);fst(x,lg(x,-5,0,5,0,[ARD,'#f06a50',ARD]),.8);x.fillStyle=AGO;for(let i=0;i<3;i++)x.fillRect(-5,-34+i*5+y0,10,1.4);x.fillStyle=AJD;x.fillRect(-1,-38+y0,2,17)},
  chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[11,-46+y0],[9,-38+y0],[-9,-38+y0],[-11,-46+y0]]);fst(x,lg(x,-12,-62+y0,12,-38+y0,[G[0],G[1],G[2],G[1]]),1.2);
   x.save();x.translate(0,-50+y0);sunDisc(x,0,0,5);x.restore();
   x.strokeStyle=AJD;x.lineWidth=1.2;x.beginPath();x.moveTo(-11,-42+y0);for(let i=0;i<7;i++){const px=-11+i*3.2;x.lineTo(px,-42+y0);x.lineTo(px,-40+y0);x.lineTo(px+1.6,-40+y0);x.lineTo(px+1.6,-41+y0)}x.stroke();
   usekh(x,0,-62+y0,6,[AGO,AJD,AGO,ARD]);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=.9;x.beginPath();x.moveTo(-9,-56+y0);x.quadraticCurveTo(-6,-52+y0,-8,-46+y0);x.stroke()},
  belt:[AGO,'#8a5a10'],
  front:(x,y0,at)=>aShield(x,-12,-48+y0+(at===1?-3:0),tc,{base:G,sun:1,fringe:[ARD,AJD,AGO]}),
  head:(x)=>{aFeathers(x,-2,-8,[ARD,'#2a9a4a',ARD,AGO,'#2a9a4a',ARD,'#2a9a4a',ARD],11,22,-3.3,-.6);
   aFace(x,{paint:ARD});pth(x,[[-8,-3],[-8.4,-7],[-4,-11],[4,-11.6],[8,-8],[8,-4],[2,-5.4],[-3,-5]]);fst(x,lg(x,-8,-12,8,-3,[G[0],G[1],G[2]]),1);
   ell(x,1,-8,2.4,2);fst(x,AJD,.6);x.fillStyle='#fff6c0';x.beginPath();x.arc(.4,-8.6,.6,0,7);x.fill();ell(x,6.6,-1,1.4,1.4);fst(x,AJD,.5)},
  pose:(at,y0)=>at===1?{grip:[0,-82+y0],elb:[12,-76+y0],ang:-2.4}:at===2?{grip:[28,-48+y0],elb:[23,-55+y0],ang:.5}:{grip:[19,-40+y0],elb:[18,-49+y0],ang:-.7},
  weapon:(x)=>aMacua(x,true)})}

// ---------- Aríete asteca ----------
function drawSiegeAzt(x,F,tc){drawSiegeGreg(x,F,tc,{roof:['#e0c070','#a88a3a','#5a4214'],reed:true,band:'#8a6a3a',head:['#b8b4ac','#7a766e','#3a3834']})}

// ---------- Canoa de pesca (acalli) ----------
function drawFboatAzt(x,F,tc){const v=F.v||'',work=v.includes('w'),full=v.includes('c'),y0=F.walk?Math.sin(F.ph)*1:0,pad=F.walk?Math.sin(F.ph*2)*.5:work?-.3:0;
 pth(x,[[-50,0],[-30,-5,-10,-4],[10,-5,30,-4],[48,-1],[30,4,10,5],[-10,4,-30,5]]);fst(x,'rgba(20,52,110,.55)',0);
 x.strokeStyle='rgba(230,245,255,.75)';x.lineWidth=1;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-42+i*22,1+(i%2));x.quadraticCurveTo(-37+i*22,-1+(i%2),-32+i*22,1+(i%2));x.stroke()}
 x.save();x.translate(0,y0);
 // interior escavado
 pth(x,[[-38,-12],[-16,-16,16,-16],[40,-13],[26,-9,10,-8],[-30,-8]]);fst(x,lg(x,0,-16,0,-8,['#4a2e16','#7a5430']),1);
 // cestos, peixes e plantas
 const bask=(cx,cy)=>{pth(x,[[cx-4.6,cy-5],[cx+4.6,cy-5],[cx+3.6,cy+1],[cx-3.6,cy+1]]);fst(x,lg(x,cx-5,0,cx+5,0,['#b8903a','#ecc068','#8a6022']),.9);x.strokeStyle='rgba(90,55,15,.7)';x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(cx-4.6,cy-3.6+i*1.8);x.lineTo(cx+4.6,cy-3.6+i*1.8);x.stroke()}ell(x,cx,cy-5,4.6,1.4);fst(x,'#d8a850',.6)};
 bask(16,-11);bask(26,-11);if(full){for(let i=0;i<4;i++){ell(x,14+i*2,-17-(i%2),2.4,.9,.4);fst(x,'#b8d8ec',.4)}}
 for(let i=0;i<5;i++){x.strokeStyle='#5a9a3a';x.lineWidth=1;x.beginPath();x.moveTo(26,-15);x.lineTo(24+i*2,-26+Math.abs(i-2));x.stroke()}
 // pescador ajoelhado com remo
 x.save();x.translate(-6,-12);
 limb(x,[-2,-2],[6,0],4,3,lg(x,0,-4,0,2,['#f4ecd8','#c8b890']),1);
 pth(x,[[-6,-2],[-7,-14],[-4,-20],[5,-20],[6,-12],[4,-2]]);fst(x,rg(x,0,-12,10,ASK),1.1);pth(x,[[-6,-6],[5,-6],[5,-2],[-6,-2]]);fst(x,'#f4ecd8',.6);
 x.save();x.translate(0,-25);x.scale(.75,.75);aFace(x,{band:tc});x.restore();
 const hd=[10+pad*6,-8+pad*4];x.save();x.translate(hd[0],hd[1]);x.rotate(1.1+pad);limb(x,[-14,0],[14,0],1,1,'#8a6a3a',.6);pth(x,[[14,-2.4],[22,-2],[23,0],[22,2],[14,2.4]]);fst(x,lg(x,14,0,23,0,['#a87a48','#6a4a22']),.7);x.restore();
 limb(x,[3,-18],hd,2.8,2.2,lg(x,0,-18,0,-8,[ASK[0],ASK[1]]),.9);ell(x,hd[0],hd[1],1.8,1.6);fst(x,ASK[0],.6);x.restore();
 // casco de tronco escavado
 const hull=[[-38,-12],[-44,-14],[-42,-8],[-30,-1],[30,-1],[42,-7],[46,-13],[40,-13],[26,-8],[-30,-8]];pth(x,hull);fst(x,lg(x,0,-14,0,-1,['#a87a4a','#7a5030','#3a2410']),1.3);
 x.save();pth(x,hull);x.clip();x.strokeStyle='rgba(40,20,6,.4)';x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-44,-9+i*2.6);x.quadraticCurveTo(0,-4+i*2.6,46,-10+i*2.6);x.stroke()}
 x.strokeStyle='rgba(255,230,190,.35)';x.lineWidth=1;x.beginPath();x.moveTo(-34,-8.6);x.quadraticCurveTo(0,-6,38,-10);x.stroke();x.restore();
 x.strokeStyle=AGO;x.lineWidth=1;x.beginPath();x.moveTo(-30,-6);x.lineTo(-26,-6);x.lineTo(-26,-4);x.lineTo(-22,-4);x.lineTo(-22,-6);x.lineTo(-18,-6);x.stroke();ell(x,40,-10,1.4,1.4);fst(x,tc,.4);
 // rede de fibra pendurada
 const nb=work?10:0;pth(x,[[-36,-10],[-20,-9],[-18,-4+nb*.3],[-24,2+nb],[-32,0+nb*.6],[-38,-6]]);x.fillStyle='rgba(210,200,170,.22)';x.fill();
 x.strokeStyle='rgba(225,215,185,.85)';x.lineWidth=.45;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-36+i*3.2,-10);x.lineTo(-37+i*2.6,1+nb*.8);x.stroke()}for(let j=0;j<3;j++){x.beginPath();x.moveTo(-37,-7+j*3+nb*j*.25);x.quadraticCurveTo(-28,-5+j*3+nb*j*.3,-19,-7+j*3+nb*j*.2);x.stroke()}
 if(work){x.strokeStyle='rgba(230,245,255,.8)';x.lineWidth=.8;x.beginPath();x.ellipse(-26,8,8,2,0,0,7);x.stroke()}
 x.restore()}

const PRO_DRAW={vil_azt:drawVilAzt,scout_azt:drawScoutAzt,inf_azt:drawInfAzt,arc_azt:drawArcAzt,cav_azt:drawCavAzt,hero_azt:drawHeroAzt,siege_azt:drawSiegeAzt,fboat_azt:drawFboatAzt,vil_nord:drawVilNord,scout_nord:drawScoutNord,inf_nord:drawInfNord,arc_nord:drawArcNord,cav_nord:drawCavNord,hero_nord:drawHeroNord,siege_nord:drawSiegeNord,fboat_nord:drawFboatNord,vil_egito:drawVilEgito,scout_egito:drawScoutEgito,inf_egito:drawInfEgito,arc_egito:drawArcEgito,cav_egito:drawCavEgito,hero_egito:drawHeroEgito,siege_egito:drawSiegeEgito,fboat_egito:drawFboatEgito,vil_greg:drawVilGreg,scout_greg:drawScoutGreg,inf_greg:drawInfGreg,arc_greg:drawArcGreg,cav_greg:drawCavGreg,hero_greg:drawHeroGreg,siege_greg:drawSiegeGreg,fboat_greg:drawFboatGreg,wadjet:drawWadjet,petsuchos:drawPetsuchos,animalset:drawAnimalset,escorpiao:drawEscorpiao,anubita:drawAnubita,mumia:drawMumia,vingador:drawVingador,lobo:drawLobo,nidhogg:drawNidhogg,gato:drawGato,ra:drawRa,serpjade:drawSerpjade,esqueleto:drawEsqueleto,colossoP:drawColossoP,fenixsolar:drawFenixsolar,tzitzimitl:drawTzitzimitl,aguia:drawAguia,gserpente:drawGserpente,xiuhcoatl:drawXiuhcoatl,serpenteE:drawSerpenteE,borboleta:drawBorboleta,ahuizotl:drawAhuizotl,jaguar:drawJaguar,espectro:drawEspectro,cipactli:drawCipactli,gmontanha:drawGmontanha,gfogo:drawGfogo,ggelo:drawGgelo,bode:drawBode,javali:drawJavali,einheri:drawEinheri,corvo:drawCorvo,valquiria:drawValquiria,troll:drawTroll,hidra:drawHidra,colosso:drawColosso,quimera:drawQuimera,fenix:drawFenix,esfinge:drawEsfinge,escaravelho:drawEscaravelho,leao:drawLeao,centauro:drawCentauro,manticora:drawManticora,sombra:drawSombra,medusa:drawMedusa,minotauro:drawMinotauro,escila:drawCila,serpente:drawSerpente,ciclope:drawCiclope,cerbero:drawCerbero,grifo:drawGrifo,pegaso:drawPegaso,hipocampo:drawHipocampo,tritao:drawTritao};
// ================= Fauna em 2.5D (11 animais) =================
// desenhados em escala 2x (k=.5), chão em y=0, cabeça para +x; poses em F.v: g=pastando, r=deitado, a=alerta, s=espreita, d=exibição, f=congelado, x=morto
function faLeg(x,hip,sw,k,hind,C,w,foot){const len=Math.max(4,-hip[1]);const kn=hind?[hip[0]-len*.08+sw*len*.13,hip[1]+len*.4]:[hip[0]+len*.04+sw*len*.13,hip[1]+len*.43],hk=hind?[kn[0]+len*.12+sw*len*.05,kn[1]+len*.32]:[kn[0]+sw*len*.06,kn[1]+len*.33],ft=[hk[0]+sw*len*.06+(hind?1:0),-1.4];
 const o=.8;limb(x,hip,kn,w+o,w*.62+o,OL,0);limb(x,kn,hk,w*.62+o,w*.42+o,OL,0);limb(x,hk,ft,w*.42+o,w*.38+o,OL,0);
 limb(x,hip,kn,w,w*.62,lg(x,hip[0]-w,0,hip[0]+w,0,[shade(C[0],k),shade(C[1],k),shade(C[2],k)]),0);limb(x,kn,hk,w*.62,w*.42,shade(C[1],k*.94),0);limb(x,hk,ft,w*.42,w*.38,shade(C[1],k*.88),0);
 faFoot(x,ft,w,k,foot,C);return ft}
function faFoot(x,ft,w,k,foot,C){if(foot==='hoof'){pth(x,[[ft[0]-w*.5,ft[1]-1.6],[ft[0]+w*.6,ft[1]-1.6],[ft[0]+w*.9,ft[1]+1.4],[ft[0]-w*.6,ft[1]+1.4]]);fst(x,shade('#2a2018',k),.7)}
 else if(foot==='pad'){ell(x,ft[0]+.6,ft[1]+.6,w*.95,w*.38);fst(x,shade('#8a6a48',k),.7)}
 else if(foot==='toe'){ell(x,ft[0]+.6,ft[1]+.4,w*.8,w*.36);fst(x,shade(C[2],k),.7);x.fillStyle='#e8dcd0';for(let i=0;i<3;i++){x.beginPath();x.arc(ft[0]-w*.4+i*w*.45,ft[1]+.8,.7,0,7);x.fill()}}
 else{ell(x,ft[0]+1,ft[1]+.6,w*.8,w*.42);fst(x,shade(C[1],k*.9),.7);if(foot==='claw'){x.fillStyle='#f0e6d0';for(let i=0;i<3;i++){x.beginPath();x.moveTo(ft[0]+1+i*1.4,ft[1]+.8);x.lineTo(ft[0]+2.4+i*1.4,ft[1]+2.6);x.lineTo(ft[0]+2.6+i*1.4,ft[1]+.6);x.fill()}}}}
function faTuck(x,hip,k,C,w,fwd){const kn=[hip[0]+(fwd?5:-4),-w*.6-1],ft=[hip[0]+(fwd?9:4),-w*.5];limb(x,hip,kn,w+.8,w*.7+.8,OL,0);limb(x,kn,ft,w*.7+.8,w*.5+.8,OL,0);limb(x,hip,kn,w,w*.7,shade(C[1],k),0);limb(x,kn,ft,w*.7,w*.5,shade(C[1],k*.9),0)}
function faStiff(x,hip,k,C,w,fwd,foot){const ft=[hip[0]+(fwd?16:-16),hip[1]+3];limb(x,hip,ft,w+.8,w*.45+.8,OL,0);limb(x,hip,ft,w,w*.45,shade(C[1],k),0);faFoot(x,ft,w*.8,k,foot,C)}
function faBlob(x,L,fill,lw){x.lineJoin='round';L.forEach(e=>{ell(x,e[0],e[1],e[2],e[3],e[4]||0);x.strokeStyle=OL;x.lineWidth=lw||1.6;x.stroke()});x.fillStyle=fill;L.forEach(e=>{ell(x,e[0],e[1],e[2],e[3],e[4]||0);x.fill()})}
function faClip(x,L,fn){x.save();x.beginPath();L.forEach(e=>{const a=e[4]||0;x.moveTo(e[0]+Math.cos(a)*e[2],e[1]+Math.sin(a)*e[2]);x.ellipse(e[0],e[1],e[2],e[3],a,0,7)});x.clip();fn();x.restore()}
function faEye(x,ex,ey,r,closed,col){if(closed){x.strokeStyle='#1a1008';x.lineWidth=.7;x.beginPath();x.moveTo(ex-r,ey);x.quadraticCurveTo(ex,ey+r*.6,ex+r,ey);x.stroke();return}ell(x,ex,ey,r,r*.9);x.fillStyle=col||'#120a06';x.fill();if(col){ell(x,ex+r*.15,ey,r*.4,r*.75);x.fillStyle='#0a0604';x.fill()}x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(ex-r*.3,ey-r*.35,r*.35,0,7);x.fill()}
// esqueleto genérico de quadrúpede
function faQuad(x,F,S){let v=F.v||'',chew=0;if(v==='g2'){v='g';chew=1}const dead=v==='x',rest=v==='r'||dead,crouch=v==='s',C=S.C,y0=-F.bob+(rest?S.len*.74:crouch?S.len*.26:0);const hipY=S.hipY+y0;
 if(!rest){faLeg(x,[S.hb-2.5,hipY-1],F.leg2,.72,true,C,S.lw*.92,S.foot);faLeg(x,[S.hf-2.5,hipY-1.4],F.leg,.72,false,C,S.lw*.92,S.foot)}
 else if(dead){faStiff(x,[S.hb-2,hipY],.72,C,S.lw*.9,false,S.foot);faStiff(x,[S.hf-2,hipY],.72,C,S.lw*.9,true,S.foot)}
 if(S.tail)S.tail(x,F,y0,C,v);
 let a=S.n0;if(v==='g'||dead)a=S.ng;else if(v==='a')a=S.na;else if(crouch)a=S.ns!==undefined?S.ns:S.n0*.4;else if(F.atk&&S.nk!==undefined)a=S.nk;if(chew)a+=.07;
 const B=[S.nb[0],S.nb[1]+y0],H=[B[0]+Math.cos(a)*S.nl,B[1]+Math.sin(a)*S.nl];if(dead){H[1]=Math.min(H[1],-S.hr)}
 if(S.nl>0){limb(x,B,H,S.nw+.9,S.nw*.72+.9,OL,0);limb(x,B,H,S.nw,S.nw*.72,lg(x,0,H[1],0,B[1],[C[0],C[1]]),0);if(S.neckFx)S.neckFx(x,B,H,C,v)}
 const L=S.body.map(e=>[e[0],e[1]+y0,e[2],e[3],e[4]||0]),bx=L.reduce((s,e)=>s+e[0],0)/L.length,by=L.reduce((s,e)=>s+e[1],0)/L.length;
 faBlob(x,L,rg(x,bx-S.body[0][2]*.6,by-S.body[0][3]*1.1,S.body[0][2]*3,[C[0],C[1],C[2]]),1.7);
 faClip(x,L,()=>{if(S.belly){ell(x,bx+2,by+S.body[1][3]*.95,S.body[1][2]*1.1,S.body[1][3]*.55);x.fillStyle=S.belly;x.globalAlpha=.85;x.fill();x.globalAlpha=1}
  ell(x,bx,by+S.body[1][3]*1.25,S.body[1][2]*1.6,S.body[1][3]*.7);x.fillStyle='rgba(30,16,6,.28)';x.fill();
  ell(x,bx-4,by-S.body[1][3]*.9,S.body[1][2]*.9,S.body[1][3]*.45);x.fillStyle='rgba(255,246,226,.22)';x.fill();
  if(S.fur){x.strokeStyle=S.fur;x.lineWidth=.6;for(let i=0;i<18;i++){const px=L[0][0]-L[0][2]+i*((L[L.length-1][0]+L[L.length-1][2])-(L[0][0]-L[0][2]))/18,py=by-S.body[1][3]*.55+Math.sin(i*1.7)*2;x.beginPath();x.moveTo(px,py);x.lineTo(px-1.2,py+2.6);x.stroke()}}
  if(S.coat)S.coat(x,L,y0,C)});
 if(S.extra)S.extra(x,F,y0,C,v);
 if(!rest){faLeg(x,[S.hb,hipY],F.leg,1,true,C,S.lw,S.foot);faLeg(x,[S.hf,hipY-.4],F.leg2,1,false,C,S.lw,S.foot)}
 else if(dead){faStiff(x,[S.hb,hipY+1],1,C,S.lw,false,S.foot);faStiff(x,[S.hf,hipY+1],1,C,S.lw,true,S.foot)}
 else{faTuck(x,[S.hb+2,hipY+2],1,C,S.lw,false);faTuck(x,[S.hf,hipY+2],1,C,S.lw,true)}
 let ha=S.h0;if(v==='g'||dead)ha=S.hg;else if(v==='a')ha=S.ha;else if(crouch)ha=S.hs!==undefined?S.hs:S.h0;if(chew)ha+=.2;
 x.save();x.translate(H[0],H[1]);x.rotate(ha);S.head(x,F,C,v);x.restore()}

// ---------- Cervo ----------
const FA_DEER={C:['#d49a62','#a4683a','#5e3418'],belly:'#f2e0c0',len:30,lw:3.1,foot:'hoof',hb:-15,hf:12,hipY:-30,
 body:[[-14,-37,9,8.6],[-2,-37,15,8],[11,-38,8,8.6]],nb:[13,-42],nl:15,nw:4.6,n0:-1.2,ng:1.05,na:-1.38,h0:.35,hg:1.75,ha:.25,hr:4,fur:'rgba(70,36,12,.35)',
 coat:(x,L,y0)=>{x.fillStyle='rgba(255,240,215,.75)';[[-12,-41],[-8,-42.5],[-4,-41],[0,-42.5],[4,-41],[-10,-38.5],[-2,-38.5],[6,-39.5]].forEach(([px,py])=>{x.beginPath();x.ellipse(px,py+y0,1,.75,0,0,7);x.fill()})},
 tail:(x,F,y0)=>{pth(x,[[-22,-41+y0],[-27,-38+y0],[-24,-34+y0]]);fst(x,'#8a5428',.8);pth(x,[[-23,-39+y0],[-25.5,-37+y0],[-23.5,-35+y0]]);fst(x,'#fbf4e6',0);ell(x,-21,-34+y0,3.6,4.4);x.fillStyle='rgba(255,248,236,.9)';x.fill()},
 head:(x,F,C,v)=>{const dead=v==='x';
  // galhada ramificada
  if(!dead){x.lineCap='round';const ant=(sx,k)=>{const P0=[sx,-4];x.strokeStyle=OL;x.lineWidth=2.6;const pts=[[P0,[sx-4,-12],[sx-2,-22]],[[sx-3.4,-10],[sx+2,-14]],[[sx-3.2,-16],[sx+2.6,-20]],[[sx-2.4,-20],[sx-7,-24]],[[sx-2,-22],[sx+1,-27]]];
   [2.6,1.5].forEach((lw,pass)=>{x.strokeStyle=pass?shade('#c8a070',k):OL;x.lineWidth=pass?1.4:2.8;pts.forEach(p=>{x.beginPath();x.moveTo(...p[0]);if(p.length===3)x.quadraticCurveTo(...p[1],...p[2]);else x.lineTo(...p[1]);x.stroke()})})};ant(-1,.8);ant(2,1);x.lineCap='butt'}
  pth(x,[[-2,-4],[-7,-9],[-4,-2]]);fst(x,lg(x,-7,-9,-2,-2,[C[0],C[1]]),1);pth(x,[[-3.6,-4.6],[-6,-7.6],[-4.4,-3.6]]);fst(x,'#e8b8a0',0);
  ell(x,1,0,6,4.6);fst(x,rg(x,-1,-2,7,[C[0],C[1],C[2]]),1.2);ell(x,7,1.6,4.2,2.8,.2);fst(x,lg(x,4,0,11,0,[C[1],C[2]]),1.1);ell(x,10.4,1.4,1.4,1.2);x.fillStyle='#160c06';x.fill();
  ell(x,7,3.6,2.6,1);x.fillStyle='rgba(255,246,230,.7)';x.fill();faEye(x,2.6,-1,1.2,dead)}};
function drawFaDeer(x,F){faQuad(x,F,FA_DEER)}

// ---------- Gazela ----------
const FA_GAZ={C:['#e6bc84','#c48e54','#7a5026'],belly:'#fbf6ec',len:28,lw:2.4,foot:'hoof',hb:-12,hf:10,hipY:-28,
 body:[[-12,-33,7.6,7],[-1,-33,13,6.4],[9,-34,7,7]],nb:[10,-38],nl:13,nw:3.4,n0:-1.15,ng:1.05,na:-1.35,h0:.4,hg:1.8,ha:.3,hr:3,
 coat:(x,L,y0)=>{x.strokeStyle='#4a2c14';x.lineWidth=2.2;x.beginPath();x.moveTo(-18,-31+y0);x.quadraticCurveTo(-2,-28.5+y0,14,-31+y0);x.stroke();x.strokeStyle='rgba(255,250,240,.9)';x.lineWidth=1.6;x.beginPath();x.moveTo(-17,-28+y0);x.quadraticCurveTo(-2,-25.6+y0,13,-28+y0);x.stroke()},
 tail:(x,F,y0)=>{ell(x,-19,-31+y0,3,4);x.fillStyle='#fbf6ec';x.fill();x.strokeStyle=OL;x.lineWidth=.6;x.stroke();x.strokeStyle='#2a1a0a';x.lineWidth=1.4;x.beginPath();x.moveTo(-19.5,-36+y0);x.lineTo(-21,-30+y0);x.stroke()},
 head:(x,F,C,v)=>{const dead=v==='x';if(!dead){x.lineCap='round';[[-1,.8],[1.4,1]].forEach(([sx,k])=>{x.strokeStyle=OL;x.lineWidth=2.4;x.beginPath();x.moveTo(sx,-3);x.bezierCurveTo(sx-5,-10,sx-1,-16,sx-5,-22);x.stroke();x.strokeStyle=shade('#3a3028',k);x.lineWidth=1.4;x.stroke();x.strokeStyle='rgba(200,190,170,.7)';x.lineWidth=.5;for(let i=0;i<5;i++){const t=.15+i*.15,px=sx-5*3*t*(1-t)*(1-t)-3*t*t*(1-t)-5*t*t*t,py=-3-7*3*t*(1-t)*(1-t)-13*3*t*t*(1-t)-19*t*t*t;x.beginPath();x.moveTo(px-1,py);x.lineTo(px+1,py);x.stroke()}});x.lineCap='butt'}
  pth(x,[[-2,-3],[-6,-9],[-3.6,-2]]);fst(x,C[1],.9);ell(x,1,0,5,3.8);fst(x,rg(x,-1,-2,6,[C[0],C[1],C[2]]),1.1);ell(x,6.4,1.4,3.6,2.3,.2);fst(x,C[1],1);ell(x,9.4,1.3,1.1,1);x.fillStyle='#160c06';x.fill();
  x.strokeStyle='#3a2210';x.lineWidth=.9;x.beginPath();x.moveTo(2.4,.4);x.lineTo(7,2.6);x.stroke();x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=.8;x.beginPath();x.moveTo(2.6,-1.6);x.lineTo(7.4,.6);x.stroke();faEye(x,2.4,-.6,1.1,dead)}};
function drawFaGazelle(x,F){if(F.v==='k')F=Object.assign({},F,{v:'',bob:F.bob+(F.walk&&F.ph<2?8:2),leg:F.walk&&F.ph<2?.15:F.leg,leg2:F.walk&&F.ph<2?-.15:F.leg2});faQuad(x,F,FA_GAZ)}

// ---------- Camelo ----------
const FA_CAMEL={C:['#e4b67c','#c08c54','#7c562c'],belly:'#efd6aa',len:40,lw:3.6,foot:'pad',hb:-16,hf:14,hipY:-40,
 body:[[-15,-47,10,8.6],[-1,-47,16,8.8],[12,-47,8.6,9.2],[-2,-57,9.6,8.6,-.1]],nb:[16,-50],nl:0,nw:0,n0:0,ng:0,na:0,h0:0,hg:.5,ha:-.1,hr:4,fur:'rgba(90,60,24,.3)',
 tail:(x,F,y0)=>{x.strokeStyle=OL;x.lineWidth=2;x.beginPath();x.moveTo(-24,-48+y0);x.quadraticCurveTo(-28,-40+y0,-26,-33+y0);x.stroke();x.strokeStyle='#9a6a3a';x.lineWidth=1;x.stroke();ell(x,-26,-32+y0,1.6,2.6);fst(x,'#5a3a1a',.5)},
 extra:(x,F,y0,C,v)=>{const g=v==='g',dead=v==='x',a=v==='a';const B=[16,-50+y0],M=g||dead?[30,-40+y0]:[27,-45+y0],H=g||dead?[38,-28+y0+(dead?14:0)]:a?[32,-70+y0]:[33,-66+y0];
  x.lineCap='round';x.strokeStyle=OL;x.lineWidth=9.4;x.beginPath();x.moveTo(...B);x.quadraticCurveTo(...M,...H);x.stroke();x.strokeStyle=lg(x,0,H[1],0,B[1],[C[0],C[1]]);x.lineWidth=7.8;x.stroke();x.strokeStyle='rgba(255,240,210,.3)';x.lineWidth=2;x.beginPath();x.moveTo(B[0]+1,B[1]-3);x.quadraticCurveTo(M[0]+1,M[1]-3,H[0]-1,H[1]);x.stroke();x.lineCap='butt';
  x.save();x.translate(H[0],H[1]);x.rotate(g||dead?.9:.15);ell(x,1,0,5.2,4.2);fst(x,rg(x,0,-2,6,[C[0],C[1],C[2]]),1.1);ell(x,7.4,2,4.6,3.2,.15);fst(x,C[1],1.1);pth(x,[[6,4.2],[11,4],[11.6,6],[7,6.4]]);fst(x,shade(C[1],.9),.8);ell(x,10.6,1,.9,.6);x.fillStyle='#1a0e06';x.fill();
   pth(x,[[-2,-3],[-4,-6.6],[-1,-4]]);fst(x,C[1],.8);faEye(x,2.4,-1,1.1,dead);x.strokeStyle='#3a2010';x.lineWidth=.7;x.beginPath();x.moveTo(1,-2.4);x.lineTo(4,-2.6);x.stroke();x.restore()},
 head:()=>{}};
function drawFaCamel(x,F){faQuad(x,F,FA_CAMEL)}

// ---------- Javali ----------
const FA_BOAR={C:['#7a6050','#4c3a2c','#22160e'],len:14,lw:3.8,foot:'hoof',hb:-12,hf:10,hipY:-15,
 body:[[-9,-21,10,8.4],[3,-23,12,10],[13,-21,7,8]],nb:[16,-22],nl:3,nw:6,n0:.2,ng:.9,na:-.1,nk:.5,h0:.15,hg:.75,ha:-.05,hr:4,fur:'rgba(20,12,6,.55)',
 tail:(x,F,y0)=>{x.strokeStyle=OL;x.lineWidth=1.8;x.beginPath();x.moveTo(-18,-24+y0);x.quadraticCurveTo(-22,-22+y0,-21,-17+y0);x.stroke();x.strokeStyle='#4c3a2c';x.lineWidth=.9;x.stroke()},
 extra:(x,F,y0)=>{x.strokeStyle='#1a0e06';x.lineWidth=1.1;for(let i=0;i<12;i++){const px=-12+i*2.4,py=-30.5+y0+Math.abs(i-6)*.35-(i>5&&i<10?1.5:0);x.beginPath();x.moveTo(px,py+2.4);x.lineTo(px+(i%2?.8:-.6),py-2.6);x.stroke()}},
 head:(x,F,C,v)=>{const dead=v==='x';pth(x,[[-4,-6],[1,-5],[11,-1],[13,2],[12,5],[2,6],[-4,4]]);fst(x,rg(x,0,-3,12,[C[0],C[1],C[2]]),1.1);
  ell(x,13,2,2.2,3);fst(x,lg(x,11,0,15,0,['#c09a88','#8a6858']),.9);x.fillStyle='#2a1a12';ell(x,13.6,1.2,.5,.7);x.fill();ell(x,13.6,3,.5,.7);x.fill();
  pth(x,[[9,4.6],[12,2],[10.6,5.4]]);fst(x,'#fff6e0',.6);pth(x,[[-2,-5],[-5,-10],[1,-6]]);fst(x,C[1],.9);faEye(x,3,-1.6,1,dead,F.atk?'#c81e10':null)}};
function drawFaBoar(x,F){faQuad(x,F,FA_BOAR)}

// ---------- Lobo ----------
const FA_WOLF={C:['#b0b4bc','#747882','#3a3c44'],belly:'#e2e4e8',len:22,lw:2.9,foot:'paw',hb:-13,hf:11,hipY:-22,
 body:[[-11,-27,9,7],[0,-27.5,13,6.6],[10,-28.5,8,7.6]],nb:[13,-31],nl:7,nw:5,n0:-.75,ng:.6,na:-.95,ns:-.1,nk:-.2,h0:.05,hg:.9,ha:-.05,hs:.1,hr:4,fur:'rgba(40,42,50,.45)',
 coat:(x,L,y0)=>{ell(x,0,-33+y0,14,3.4);x.fillStyle='rgba(50,52,60,.4)';x.fill()},
 tail:(x,F,y0,C,v)=>{const up=F.atk?-.5:v==='a'?-.2:.5;x.save();x.translate(-19,-30+y0);x.rotate(up+(F.walk?Math.sin(F.ph)*.12:0));furEll(x,-3,9,4.4,11,10,.2,.35);fst(x,lg(x,-8,0,2,18,[C[0],C[1],C[2]]),1.2);ell(x,-6.6,18,2,2.8,.35);x.fillStyle='#2a2c32';x.fill();x.restore()},
 head:(x,F,C,v)=>{const dead=v==='x',at=F.atk;pth(x,[[-3,-3],[-4,-12],[1,-5]]);fst(x,lg(x,0,-12,0,-4,[C[1],C[2]]),.9);pth(x,[[1,-4],[3,-12],[5,-3.4]]);fst(x,lg(x,0,-12,0,-4,[C[0],C[1]]),.9);
  furEll(x,1,0,6,5,12,.12,0);fst(x,rg(x,0,-2,7,[C[0],C[1],C[2]]),1.1);
  const jw=at?(at===2?.55:.35):0;x.save();x.translate(5,2.4);x.rotate(jw);pth(x,[[0,0],[8,0],[8,2],[0,2.6]]);fst(x,C[1],.9);if(at){x.fillStyle='#fff6dc';for(let i=0;i<3;i++){x.beginPath();x.moveTo(2+i*2,0);x.lineTo(2.8+i*2,-1.6);x.lineTo(3.6+i*2,0);x.fill()}}x.restore();
  if(at){pth(x,[[5,2],[13,1.6],[12,3+jw*8],[5,3]]);fst(x,'#8a1a1a',0)}
  pth(x,[[4,-2.6],[11,-1.6],[13.4,.4],[12.6,2.4],[5,2.6]]);fst(x,lg(x,4,-3,4,3,[C[0],C[1]]),1);ell(x,13,.2,1.4,1.1);x.fillStyle='#0a0606';x.fill();
  ell(x,8,2.2,3.4,1);x.fillStyle='rgba(240,240,244,.75)';x.fill();faEye(x,3.6,-1.6,1.1,dead,'#e0a020')}};
function drawFaWolf(x,F){faQuad(x,F,FA_WOLF)}

// ---------- Urso ----------
const FA_BEAR={C:['#80583a','#583a22','#2a1a0c'],len:18,lw:5.4,foot:'claw',hb:-14,hf:12,hipY:-20,
 body:[[-12,-28,12,11],[1,-30,14,12],[12,-30,10,11],[8,-39,9,6]],nb:[17,-31],nl:5,nw:7,n0:-.25,ng:.75,na:-.6,nk:-.55,h0:.1,hg:.8,ha:-.15,hr:6,fur:'rgba(20,10,4,.5)',
 coat:(x,L,y0)=>{x.strokeStyle='rgba(180,130,90,.35)';x.lineWidth=.8;for(let i=0;i<14;i++){const px=-20+i*3,py=-38+y0+Math.sin(i*2.1)*2;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+1,py+3,px-.6,py+5);x.stroke()}},
 tail:(x,F,y0,C)=>{ell(x,-23,-31+y0,3,2.6);fst(x,C[1],.9)},
 head:(x,F,C,v)=>{const dead=v==='x',at=F.atk||v==='d';ell(x,-2,-7,3,3);fst(x,C[1],1);ell(x,-2,-7,1.5,1.5);x.fillStyle='#3a2010';x.fill();
  furEll(x,1,0,8,7,14,.1,0);fst(x,rg(x,-1,-3,9,[C[0],C[1],C[2]]),1.2);ell(x,4,-6.6,2.6,2.6);fst(x,C[1],.9);
  const jw=at?.45:0;x.save();x.translate(6,3);x.rotate(jw);pth(x,[[0,0],[7,0],[7,2.2],[0,2.6]]);fst(x,'#b08a64',.9);if(at){x.fillStyle='#fff6dc';x.beginPath();x.moveTo(5,0);x.lineTo(5.8,-1.8);x.lineTo(6.4,0);x.fill()}x.restore();
  if(at){pth(x,[[6,2.6],[13,2],[12,4.4],[6,3.4]]);fst(x,'#7a1414',0)}
  pth(x,[[5,-2],[12,-1],[13.6,1.4],[12,3.6],[5,3.6]]);fst(x,lg(x,5,-2,5,4,['#c8a07a','#987050']),1);ell(x,13,.6,1.6,1.3);x.fillStyle='#0a0606';x.fill();faEye(x,4.4,-2.2,1.1,dead)}};
function drawFaBear(x,F){faQuad(x,F,FA_BEAR)}

// ---------- Leão da Montanha (puma) ----------
const FA_PUMA={C:['#dcb47e','#b48a56','#6a4a2a'],belly:'#f4e6cc',len:18,lw:3.1,foot:'paw',hb:-14,hf:12,hipY:-19,
 body:[[-12,-24,8.4,6.8],[0,-23.6,14,6],[11,-24.5,7.4,7]],nb:[13,-27],nl:6,nw:4.6,n0:-.6,ng:.7,na:-.85,ns:.15,nk:-.1,h0:.05,hg:.8,ha:-.05,hs:.15,hr:3.6,
 tail:(x,F,y0,C,v)=>{const sw=F.walk?Math.sin(F.ph)*2:Math.sin((F.ph||0)+1)*1;x.lineCap='round';x.strokeStyle=OL;x.lineWidth=4.4;x.beginPath();x.moveTo(-19,-26+y0);x.bezierCurveTo(-30,-24+y0,-34,-14+y0+sw,-30+sw,-6+y0);x.stroke();x.strokeStyle=lg(x,-34,0,-19,0,[C[2],C[1]]);x.lineWidth=2.8;x.stroke();
  x.strokeStyle='#2a1a0c';x.lineWidth=3;x.beginPath();x.moveTo(-31+sw*.6,-9+y0);x.lineTo(-30+sw,-6+y0);x.stroke();x.lineCap='butt'},
 head:(x,F,C,v)=>{const dead=v==='x',at=F.atk||v==='d';pth(x,[[-2,-3],[-3.4,-8.6],[1,-5]]);fst(x,C[1],.9);pth(x,[[1.4,-4.4],[3.4,-9],[5,-3.6]]);fst(x,C[0],.9);
  ell(x,1.6,0,5.6,4.6);fst(x,rg(x,0,-2,6,[C[0],C[1],C[2]]),1.1);
  const jw=at?.5:0;x.save();x.translate(5,2.6);x.rotate(jw);pth(x,[[0,0],[5.6,0],[5.4,1.8],[0,2.2]]);fst(x,'#f4e6cc',.8);if(at){x.fillStyle='#fff';x.beginPath();x.moveTo(3.6,0);x.lineTo(4.2,-1.8);x.lineTo(4.8,0);x.fill()}x.restore();
  if(at){pth(x,[[5,2.2],[10.6,1.6],[10,3.6],[5,3]]);fst(x,'#7a1414',0)}
  pth(x,[[4.4,-1.6],[9,-1],[10.4,1],[9.6,2.6],[4.6,2.6]]);fst(x,lg(x,4,-2,4,3,['#f6ead4','#d8c0a0']),.9);ell(x,9.8,.2,1.1,.9);x.fillStyle='#c08070';x.fill();
  x.strokeStyle='#3a2410';x.lineWidth=.7;x.beginPath();x.moveTo(4,-.6);x.quadraticCurveTo(5,1.6,4.6,3);x.stroke();faEye(x,4,-1.6,1,dead,'#c8a020')}};
function drawFaPuma(x,F){faQuad(x,F,FA_PUMA)}

// ---------- Hipopótamo ----------
const FA_HIPPO={C:['#a8949e','#7a6a74','#463a42'],belly:'#b8a0a6',len:13,lw:6.4,foot:'toe',hb:-16,hf:14,hipY:-14,
 body:[[-15,-25,12,11],[0,-26,17,12.6],[14,-25,10,11]],nb:[20,-26],nl:2,nw:9,n0:0,ng:.5,na:-.2,nk:-.25,h0:0,hg:.5,ha:-.1,hr:6,
 coat:(x,L,y0)=>{x.fillStyle='rgba(220,150,150,.25)';ell(x,6,-17+y0,14,4);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1;x.beginPath();x.moveTo(-18,-33+y0);x.quadraticCurveTo(-2,-39+y0,16,-33+y0);x.stroke()},
 tail:(x,F,y0,C)=>{x.strokeStyle=OL;x.lineWidth=2.2;x.beginPath();x.moveTo(-26,-27+y0);x.lineTo(-29,-22+y0);x.stroke();x.strokeStyle=C[1];x.lineWidth=1.2;x.stroke()},
 head:(x,F,C,v)=>{const dead=v==='x',gape=F.atk||v==='d';
  if(gape){x.save();x.translate(4,2);x.rotate(.55);pth(x,[[0,0],[16,-1],[17,4],[1,6]]);fst(x,lg(x,0,0,16,0,[C[1],C[2]]),1.1);x.fillStyle='#fff6e6';[[5,0],[13,-.6]].forEach(([tx,ty])=>{x.beginPath();x.moveTo(tx,ty);x.lineTo(tx+1.2,ty-4.4);x.lineTo(tx+2.4,ty);x.fill();x.strokeStyle=OL;x.lineWidth=.5;x.stroke()});x.restore();
   pth(x,[[4,1],[19,6],[18,12],[4,6]]);fst(x,'#d8808a',.8)}
  pth(x,[[-4,-7],[6,-8],[14,-6],[18,-3],[18.4,3],[14,6],[4,6.4],[-4,5]]);fst(x,rg(x,2,-4,16,[C[0],C[1],C[2]]),1.2);
  if(gape){x.save();x.translate(4,-1);x.rotate(-.5);pth(x,[[0,0],[15,-1],[16,3],[0,3]]);fst(x,C[1],1);x.restore()}
  ell(x,16,-3,1.2,.8);x.fillStyle='#2a1e24';x.fill();ell(x,14,-4,1.2,.8);x.fill();
  ell(x,3,-7.6,2.4,2);fst(x,C[0],.9);faEye(x,3.2,-7.8,1,dead);ell(x,-1.6,-8.6,1.4,1.8);fst(x,C[1],.8);ell(x,-1.6,-8.6,.6,.9);x.fillStyle='#c08088';x.fill();
  x.fillStyle='rgba(220,140,150,.45)';ell(x,13,3,5,2.4);x.fill()}};
function drawFaHippo(x,F){faQuad(x,F,FA_HIPPO)}

// ---------- Coelho ----------
function drawFaRabbit(x,F){const C=['#c0a88e','#907a64','#50402e'],v=F.v||'',dead=v==='x',up=v==='a',frz=v==='f'||v==='r',h=F.walk?Math.abs(Math.sin(F.ph))*7:0,st=F.walk?Math.cos(F.ph)*2:0;
 if(dead){faBlob(x,[[-2,-5,9,4.6],[7,-5,4.4,3.6]],lg(x,0,-10,0,0,[C[0],C[1]]),1.4);pth(x,[[8,-7],[18,-9],[17,-7]]);fst(x,C[1],.8);faEye(x,8,-6,.9,1);ell(x,-11,-5,2.6,2.4);fst(x,'#fbf6ee',.6);return}
 if(h<1.5){ell(x,-2+st,-1.2,6.6,1.8);fst(x,shade(C[1],.8),.7)}
 const L=up?[[-2,-9,7,7.6],[3,-15,4.8,6.4]]:frz?[[-2,-6,8.6,5.4],[5,-7,5.4,5]]:[[-3-st*.4,-9-h,8,6.8],[4+st*.4,-10-h,5.8,6]];
 faBlob(x,L,rg(x,-4,-14-h,14,[C[0],C[1],C[2]]),1.4);faClip(x,L,()=>{ell(x,1,-3-h,9,4);x.fillStyle='rgba(250,244,234,.8)';x.fill();ell(x,-2,-16-h,8,3);x.fillStyle='rgba(255,250,240,.25)';x.fill()});
 ell(x,(up?-8:-10)-st*.4,(up?-7:-10)-(frz?-3:h),2.8,2.6);fst(x,'#fbf6ee',.7);
 const hx=up?6:frz?9:9+st*.4,hy=up?-23:frz?-10:-15-h,ea=frz?.95:up?-.15:.15;
 x.save();x.translate(hx,hy);[[-1.2,.85],[1.2,1]].forEach(([dx,k])=>{x.save();x.translate(dx,-3);x.rotate(ea+dx*.12);limb(x,[0,0],[-1,-11],2.2,1.6,shade(C[1],k),1);limb(x,[0,-1],[-1,-9.6],1,.7,shade('#e0a8a0',k),0);x.restore()});
 ell(x,0,0,4.6,4.2);fst(x,rg(x,-1,-1.6,5,[C[0],C[1],C[2]]),1.1);ell(x,3.6,1.2,1.8,1.5);fst(x,shade(C[0],1.06),.7);ell(x,4.8,.6,.7,.6);x.fillStyle='#d88a8a';x.fill();faEye(x,1.6,-.8,1.2,false);x.restore();
 if(!frz){ell(x,(up?6:7)+st,-1.6,1.8,1.2);fst(x,C[1],.6)}}

// ---------- Pavão ----------
function faEyespot(x,px,py,r){ell(x,px,py,r*1.25,r);x.fillStyle='#c8a020';x.fill();ell(x,px,py,r*.9,r*.72);x.fillStyle='#1fa078';x.fill();ell(x,px+r*.1,py,r*.56,r*.46);x.fillStyle='#16388a';x.fill();ell(x,px+r*.12,py,r*.26,r*.22);x.fillStyle='#04102a';x.fill()}
function drawFaPeacock(x,F){const v=F.v||'',fan=v==='d',dead=v==='x',y0=-F.bob,BL=['#5ac0f0','#1a6ab8','#0a2a5a'];
 if(fan){const cx=-4,cy=-22+y0;for(let i=0;i<=22;i++){const a=Math.PI*(.98+i*1.04/22);x.strokeStyle='#5a7a2a';x.lineWidth=1.1;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*32,cy+Math.sin(a)*24);x.stroke()}
  pth(x,[[cx-33,cy+2],[cx-30,cy-14,cx-16,cy-24],[cx,cy-27],[cx+16,cy-24,cx+30,cy-14],[cx+33,cy+2]]);x.fillStyle=rg(x,cx,cy,34,['#5aa04a','#3a7a3a','#1e4a2a']);x.globalAlpha=.85;x.fill();x.globalAlpha=1;x.strokeStyle=OL;x.lineWidth=1;x.stroke();
  for(let r=0;r<3;r++){const n=[13,10,7][r],R=[28,20,12][r];for(let i=0;i<n;i++){const a=Math.PI*(1.04+i*.92/(n-1));faEyespot(x,cx+Math.cos(a)*R,cy+Math.sin(a)*R*.76,[2.6,2.3,2][r])}}}
 else{const sw=F.walk?Math.sin(F.ph)*1.4:0;pth(x,[[-6,-16+y0],[-22,-12+y0+sw],[-42,-5+sw],[-44,-1],[-40,0],[-20,-6+y0],[-4,-11+y0]]);fst(x,lg(x,-44,0,-4,0,['#2a5a2a','#4a8a3a','#3a6a2a']),1.1);
  x.save();x.beginPath();x.moveTo(-6,-16+y0);x.lineTo(-22,-12+y0+sw);x.lineTo(-42,-5+sw);x.lineTo(-44,-1);x.lineTo(-40,0);x.lineTo(-20,-6+y0);x.lineTo(-4,-11+y0);x.closePath();x.clip();[[-14,-11],[-20,-9.4],[-26,-7.6],[-32,-6],[-38,-3.6],[-23,-6],[-31,-3.4],[-17,-8]].forEach(([px,py])=>faEyespot(x,px,py+y0*.4,1.7));x.restore()}
 if(!dead){x.strokeStyle='#8a8478';x.lineWidth=1.3;[[-1,F.leg2],[3,F.leg]].forEach(([lx,s])=>{x.beginPath();x.moveTo(lx,-12+y0);x.lineTo(lx+s*3,-6+y0*.5);x.lineTo(lx+s*4+1,-.6);x.stroke();x.beginPath();x.moveTo(lx+s*4+1,-.6);x.lineTo(lx+s*4+3.6,-.4);x.stroke()})}
 const by=dead?8:0;faBlob(x,[[0,-16+y0+by,8,6.4,-.2]],rg(x,-2,-20+y0,10,BL),1.4);ell(x,-3,-15.4+y0+by,6.4,4.4,-.15);fst(x,lg(x,-9,0,3,0,['#7a5a3a','#b08a5a','#8a6a44']),.8);
 x.strokeStyle='rgba(60,36,16,.6)';x.lineWidth=.6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-8+i*2.4,-18+y0+by);x.lineTo(-7+i*2.4,-12.6+y0+by);x.stroke()}
 const nk=dead?[[5,-14+by],[12,-6+by]]:[[4,-19+y0],[7,-33+y0]];limb(x,nk[0],nk[1],3.2,2,lg(x,0,-34+y0,0,-18+y0,['#3aa8e8','#1a5aa8']),1);
 x.save();x.translate(...nk[1]);if(dead)x.rotate(1.2);ell(x,0,0,2.8,2.4);fst(x,rg(x,-1,-1,3,BL),.9);pth(x,[[2.4,-.4],[5,.4],[2.4,1.2]]);fst(x,'#c8c0a8',.5);x.strokeStyle='#fff';x.lineWidth=.6;x.beginPath();x.moveTo(-1.6,-.4);x.lineTo(1.6,-.8);x.stroke();faEye(x,.8,-.4,.6,dead);
  if(!dead){for(let i=0;i<5;i++){const a=-2.2+i*.22;x.strokeStyle='#2a4a6a';x.lineWidth=.5;x.beginPath();x.moveTo(-.6,-2);x.lineTo(-.6+Math.cos(a)*6,-2+Math.sin(a)*6);x.stroke();ell(x,-.6+Math.cos(a)*6.4,-2+Math.sin(a)*6.4,.8,.8);x.fillStyle='#2a7ad8';x.fill()}}x.restore()}

// ---------- Jacaré ----------
function drawFaCroc(x,F){const C=['#6e8e4c','#4a6a34','#22341a'],v=F.v||'',dead=v==='x',open=F.atk||v==='d',y0=0,sw=F.walk?Math.sin(F.ph):0,tw=F.walk?Math.sin(F.ph*2)*2:Math.sin((F.ph||0))*1;
 const legS=(px,py,s,k,front)=>{const kn=[px+(front?2:-2)+s*3,py+4],ft=[px+(front?5:-5)+s*5,-1.2];limb(x,[px,py],kn,3.2,2.4,OL,0);limb(x,kn,ft,2.4,2,OL,0);limb(x,[px,py],kn,2.4,1.8,shade(C[1],k),0);limb(x,kn,ft,1.8,1.4,shade(C[1],k*.9),0);ell(x,ft[0]+1,ft[1]+.4,2.6,1);fst(x,shade(C[2],k),.6)};
 if(!dead){legS(-13,-7,F.leg2,.72,false);legS(11,-7,F.leg,.72,true)}
 // cauda
 pth(x,[[-16,-12],[-34,-9+tw],[-52,-4+tw*1.4],[-54,-3+tw*1.4],[-34,-3+tw*.5],[-16,-3]]);fst(x,lg(x,0,-12,0,-2,[C[0],C[1],C[2]]),1.3);
 x.fillStyle=C[2];for(let i=0;i<11;i++){const t=i/11,px=-18-t*34,py=-11.6+t*7.6+tw*t*1.4;x.beginPath();x.moveTo(px-1.4,py+.6);x.lineTo(px,py-2.2+t*1.2);x.lineTo(px+1.4,py+.6);x.fill()}
 // corpo
 const L=[[-4,-8,17,5.8],[12,-8.4,7,5]];faBlob(x,L,lg(x,0,-14,0,-2,[C[0],C[1],C[2]]),1.6);faClip(x,L,()=>{ell(x,-2,-3,20,2.6);x.fillStyle='#c8c890';x.globalAlpha=.6;x.fill();x.globalAlpha=1;
  x.fillStyle='rgba(20,30,10,.45)';for(let r=0;r<2;r++)for(let i=0;i<9;i++){x.beginPath();x.ellipse(-18+i*4+r*2,-12.2+r*2.6,1.4,1,0,0,7);x.fill()}});
 x.fillStyle=C[2];for(let i=0;i<8;i++){const px=-18+i*4.2,py=-13.4-Math.sin(i/7*Math.PI)*.8;x.beginPath();x.moveTo(px-1.3,py+1);x.lineTo(px,py-1.8);x.lineTo(px+1.3,py+1);x.fill();x.strokeStyle='rgba(180,200,120,.5)';x.lineWidth=.4;x.stroke()}
 if(!dead){legS(-11,-6,F.leg,1,false);legS(13,-6,F.leg2,1,true)}
 // cabeça
 x.save();x.translate(18,-9);if(dead)x.rotate(.08);
 const jw=open?(F.atk===2?.5:.38):0;x.save();x.rotate(jw*.35);pth(x,[[0,2],[24,3.4],[25,5],[0,5.2]]);fst(x,lg(x,0,2,0,5,[C[1],'#c8c890']),1);x.restore();
 if(open){x.save();x.rotate(-jw);pth(x,[[0,1],[24,2.4],[24,4],[0,3.6]]);fst(x,'#e0909a',0);x.restore();x.save();x.rotate(jw*.35);pth(x,[[1,2.6],[24,3.6],[23,4.4],[1,4]]);fst(x,'#e0909a',0);x.restore()}
 x.save();x.rotate(-jw);pth(x,[[-2,-4],[6,-5.4],[22,-1.6],[26,0],[25.6,2.2],[0,3]]);fst(x,rg(x,6,-4,18,[C[0],C[1],C[2]]),1.1);
 x.fillStyle='#fff6e0';for(let i=0;i<7;i++){x.beginPath();x.moveTo(3+i*3.2,2.8-i*.1);x.lineTo(3.8+i*3.2,4.8-i*.1);x.lineTo(4.6+i*3.2,2.8-i*.1);x.fill()}
 ell(x,24.4,-1,1.4,1);fst(x,C[0],.6);ell(x,5,-5.4,2.6,2);fst(x,C[0],.8);faEye(x,5.4,-5.6,1.2,dead,'#e8c030');x.restore();x.restore()}

const FA_DRAW={deer:drawFaDeer,rabbit:drawFaRabbit,peacock:drawFaPeacock,gazelle:drawFaGazelle,camel:drawFaCamel,boar:drawFaBoar,wolf:drawFaWolf,bear:drawFaBear,puma:drawFaPuma,croc:drawFaCroc,hippo:drawFaHippo};
const FA_DIM={deer:[96,96],rabbit:[60,56],peacock:[110,80],gazelle:[90,84],camel:[124,110],boar:[80,56],wolf:[90,64],bear:[96,76],puma:[96,60],croc:[130,40],hippo:[110,64]};
for(const k in FA_DRAW){PRO_DEF['an_'+k]={W:FA_DIM[k][0],H:FA_DIM[k][1],k:.5,fr:[]};PRO_DRAW['an_'+k]=FA_DRAW[k]}
// quadro conforme estado do animal (pose definida pela IA de etologia)
function faFrame(u){const t=UT[u.type],tt=G?G.t:0;let f='i',v=u.pose||'';
 if((u.ast==='attack'||u.ast==='hunt')&&tt-(u.bite||-9)<.36)f=tt-(u.bite||0)<.18?'a0':'a1';else if(u.moving){f='w'+((Math.floor(u.anim*(u.type==='rabbit'?4.4:2.8))%8)+8)%8;if(v!=='s'&&v!=='k'&&v!=='g')v=''}
 else if(v==='g'&&((tt*1.7+u.id*.37)%2)<.55)v='g2';
 if(u.type==='peacock'&&!u.moving&&(u.ast==='flee'||u.pose==='d'))v='d';return{f,v}}

const FA_C={};
function faPF(type,f,v){const key=type+'|'+f+'|'+v;if(FA_C[key])return FA_C[key];const D=PRO_DEF['an_'+type];const c=document.createElement('canvas');c.width=Math.round(D.W*PSCV);c.height=Math.round(D.H*PSCV);const x=c.getContext('2d');x.scale(PSCV,PSCV);x.translate(D.W/2,D.H-4);x.lineCap='round';
 let F;if(f[0]==='w'){const i=+f.slice(1),ph=i*Math.PI/4;F={walk:true,ph,leg:Math.sin(ph),leg2:Math.sin(ph+Math.PI),bob:Math.abs(Math.cos(ph))*1.6,atk:0}}else F=frameParams(f);F.v=v;FA_DRAW[type](x,F,'#000');return FA_C[key]={c,w:D.W,h:D.H}}
// desenho no mapa: sprite com quadros e poses, sombra elíptica vem de drawUnit; na água só a parte de cima aparece
function drawAnimal(u){const t=UT[u.type],inW=t.amph&&isWater(u.x,u.y),tt=G?G.t:0;X.save();
 if(inW){X.strokeStyle='rgba(255,255,255,.45)';X.lineWidth=1;const rr=(tt*1.2+u.id)%1;X.beginPath();X.ellipse(0,0,10+rr*10,4+rr*4,0,0,7);X.globalAlpha=1-rr;X.stroke();X.globalAlpha=1;X.beginPath();X.rect(-80,-90,160,u.type==='hippo'?82:86);X.clip()}
 const tg=u.dir||1;if(u.dsc===undefined)u.dsc=tg;const dtt=Math.min(.1,Math.max(0,tt-(u.dlt===undefined?tt:u.dlt)));u.dlt=tt;u.dsc+=Math.sign(tg-u.dsc)*Math.min(Math.abs(tg-u.dsc),dtt*11);let sx=u.dsc;if(Math.abs(sx)<.3)sx=.3*(Math.sign(sx)||tg);
 const fr=faFrame(u),sp=faPF(u.type,fr.f,fr.v),k=.5*(u.young?.7:1);X.scale(sx*k,k);if(fr.f==='i')X.scale(1,1+Math.sin(tt*2.3+u.id)*.014);X.drawImage(sp.c,-sp.w/2,-sp.h+4,sp.w,sp.h);X.restore()}
// carcaça: o próprio animal caído, que esmaece conforme a carne é coletada
function drawCarcass(r,s){const k=r.an&&FA_DRAW[r.an]?r.an:'deer',sp=faPF(k,'i','x'),sc=.5;
 X.save();X.translate(s.x,s.y);const t=UT[k]||UT.deer,pr=t.r*TW*.5;X.fillStyle='rgba(110,16,16,.45)';X.beginPath();X.ellipse(pr*.15,1,pr*.9,pr*.38,0,0,7);X.fill();
 X.globalAlpha=.55+.45*Math.min(1,r.amt/r.max);X.scale((r.id%2?1:-1)*sc,sc);X.drawImage(sp.c,-sp.w/2,-sp.h+4,sp.w,sp.h);X.globalAlpha=1;X.restore()}


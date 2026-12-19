// ================= CELTAS (parte 2: arte das unidades, construções, tela inicial, bônus e IA) =================
const CSK=['#f6d4b6','#dca686','#9a664a'],CHR='#b8582a',CBL='#d8b060',CGO=['#fff0a8','#e2b440','#8a5a10'],CGR=['#4a8a5a','#2f6a40','#173a22'],CBLU=['#4a6ab8','#2a4a8a','#14244a'];
const CPL={g:['#4a7a4a','#2e5a32','#183a1c'],r:['#b0443a','#86281f','#4a120c'],b:['#3a5a9a','#24407a','#12224a'],y:['#c8a24a','#9a7a2a','#5a4210']};
// xadrez (tartan) sobre uma região: listras cruzadas finas
function plaidOver(x,draw,col){x.save();draw();x.clip();x.strokeStyle=col||'rgba(255,240,200,.35)';x.lineWidth=.9;for(let i=-40;i<40;i+=4){x.beginPath();x.moveTo(i,-120);x.lineTo(i,10);x.stroke()}x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=1.3;for(let j=-120;j<10;j+=5){x.beginPath();x.moveTo(-40,j);x.lineTo(40,j);x.stroke()}x.restore()}
const plaidLeg=(C)=>(x,hip,kn,ft,k)=>{x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=.8;for(let t=.15;t<1;t+=.22){const a=[hip[0]+(kn[0]-hip[0])*t,hip[1]+(kn[1]-hip[1])*t];x.beginPath();x.moveTo(a[0]-5,a[1]);x.lineTo(a[0]+5,a[1]);x.stroke()}
 for(let t=.2;t<1;t+=.3){const a=[kn[0]+(ft[0]-kn[0])*t,kn[1]+(ft[1]-kn[1])*t];x.beginPath();x.moveTo(a[0]-4,a[1]);x.lineTo(a[0]+4,a[1]);x.stroke()}
 x.strokeStyle=shade(C[0],1.35);x.lineWidth=.6;x.beginPath();x.moveTo(hip[0]-1,hip[1]);x.lineTo(kn[0]-1,kn[1]);x.lineTo(ft[0]-1,ft[1]-3);x.stroke()};
function torc(x,y,s){s=s||1;x.strokeStyle=OL;x.lineWidth=3.2*s;x.beginPath();x.arc(0,y,6*s,.15*Math.PI,.85*Math.PI);x.stroke();x.strokeStyle=CGO[1];x.lineWidth=2*s;x.stroke();for(const sx of[-1,1]){ell(x,sx*5.6*s,y+2.2*s,1.6*s,1.6*s);fst(x,CGO[0],.5)}}
function cFace(x,o){o=o||{};gFace(x,{skin:CSK,hair:o.hair||CHR,beard:o.beard});const h=o.hair||CHR;
 x.strokeStyle=shade(h,.8);x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(2.4,3);x.quadraticCurveTo(5,2.2,7.2,4.4);x.quadraticCurveTo(7.6,6.6,6,8);x.stroke();
 // cabelo comprido atrás
 pth(x,[[-6.6,-2],[-9,4,-8,10],[-5,11],[-4,6,-3,1]]);fst(x,lg(x,-9,-2,-3,11,[shade(h,1.3),h,shade(h,.7)]),.8)}
function celtHelm(x,o){o=o||{};pth(x,[[-7.4,1],[-7.8,-5],[-4,-9.6],[2,-10],[6.4,-6.6],[7,-2],[2,-3.6],[-2,-3],[-3,1]]);fst(x,lg(x,-8,-10,7,1,['#ffe6a0','#c8902a','#6a4410']),1.1);
 x.strokeStyle='#6a4410';x.lineWidth=.7;x.beginPath();x.moveTo(-7,-3);x.quadraticCurveTo(0,-6,6.6,-3);x.stroke();ell(x,-1,-10.4,1.8,1.6);fst(x,CGO[1],.5);
 if(o.crest){x.save();x.translate(-1,-11);pth(x,[[0,0],[-6,-4,-12,-1],[-14,4],[-8,1,0,2]]);fst(x,lg(x,-14,-4,0,4,[o.crest,shade(o.crest,.6)]),.6);x.restore()}
 if(o.wings){for(const s of[-1,1]){x.save();x.translate(s*5,-8);x.rotate(s*.4);pth(x,[[0,0],[s*3,-9],[s*6,-7],[s*3,0]]);fst(x,'#e8e4dc',.5);x.restore()}}}
function celtShield(x,cx,cy,tc,o){o=o||{};const rx=o.rx||8.4,ry=o.ry||15;ell(x,cx,cy,rx,ry);fst(x,lg(x,cx-rx,cy-ry,cx+rx,cy+ry,o.C||[shade(tc,1.25),tc,shade(tc,.55)]),1.2);
 x.strokeStyle='rgba(30,20,10,.55)';x.lineWidth=1.1;ell(x,cx,cy,rx-1.6,ry-1.8);x.stroke();
 limb(x,[cx,cy-ry+2],[cx,cy+ry-2],1.6,1.6,lg(x,cx-2,0,cx+2,0,['#b08048','#6a4422']),.5);
 ell(x,cx,cy,3,3.6);fst(x,rg(x,cx-1,cy-1,4,['#f4f4f0','#a8acb4','#4a4e56']),.8);
 // espiral tripla (trisquel) em bronze
 x.strokeStyle=CGO[1];x.lineWidth=.9;for(let k=0;k<3;k++){const a=k*2.094-1.57;x.beginPath();for(let t=0;t<1;t+=.08){const r=1.5+t*4.2,b=a+t*4;x.lineTo(cx+Math.cos(b)*r*.85,cy+Math.sin(b)*r*1.25)}x.stroke()}}
function celtSword(x){limb(x,[-6,0],[3,0],1.6,1.6,'#4a2e18',.6);ell(x,-6.6,0,1.8,1.8);fst(x,CGO[1],.5);limb(x,[2.6,-3.6],[2.6,3.6],1,1,'#8a8e96',.5);
 pth(x,[[3,-1.8],[30,-1.4],[33,0],[30,1.4],[3,1.8]]);fst(x,lg(x,3,-2,33,2,['#ffffff','#c8ccd4','#6a7078']),.8);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=.4;x.beginPath();x.moveTo(5,-.4);x.lineTo(29,-.3);x.stroke()}
function celtSpear(x,L){L=L||40;limb(x,[-24,0],[L,0],1.3,1.2,lg(x,0,-2,0,2,['#3a2410','#7a5030','#3a2410']),.7);pth(x,[[L,-2.2],[L+5,-3.4],[L+15,0],[L+5,3.4],[L,2.2]]);fst(x,lg(x,L,-3,L+15,3,['#ffffff','#c8ccd4','#6a7484']),.8)}
const cPose=(at,y0)=>at===1?{grip:[4,-84+y0],elb:[16,-74+y0],ang:-2.2}:at===2?{grip:[26,-48+y0],elb:[22,-56+y0],ang:.4}:{grip:[18,-42+y0],elb:[18,-50+y0],ang:-.9};
const cTunic=(C,plaid,belt)=>(x,y0)=>{const shape=()=>pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-40+y0],[-10,-40+y0]]);shape();fst(x,lg(x,-12,-62+y0,12,-40+y0,C),1.1);if(plaid)plaidOver(x,shape);torc(x,-63.4+y0,.8);if(belt){x.fillStyle=belt;x.fillRect(-10,-43+y0,20,2.4)}};
// ---------- unidades ----------
function drawVilCelt(x,F,tc){drawVilGreg(x,F,tc,(tool,ck)=>({skin:CSK,kilt:[CPL.y[0],CPL.y[2]],thigh:CPL.g,shin:['#8a6a48','#5a4028'],foot:'#4a3018',belt:['#6a4a2a','#3a2410'],legDeco:plaidLeg(CPL.g),
 chest:(x,y0)=>{const sh=()=>pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);sh();fst(x,lg(x,-11,-60+y0,11,-40+y0,['#e8dcc0','#c8b890','#8a7a58']),1);x.fillStyle=tc;x.fillRect(-9,-44+y0,18,2)},
 head:(x)=>cFace(x,{hair:h2(F.v?F.v.length:1,3,3)<.5?CHR:CBL}),weapon:(x)=>gTool(x,tool)}))}
function drawInfCelt(x,F,tc){egHum(x,F,tc,{skin:CSK,kilt:[CPL.g[0],CPL.g[2]],thigh:CPL.r,shin:['#8a6a48','#5a4028'],foot:'#4a3018',legDeco:plaidLeg(CPL.r),
 back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*2:0;pth(x,[[-9,-62+y0],[6,-62+y0],[2,-42+y0],[-8-fl,-20],[-18-fl,-24],[-15,-50+y0]]);fst(x,lg(x,-18,-60+y0,4,-20,CPL.g),1.1);plaidOver(x,()=>pth(x,[[-9,-62+y0],[6,-62+y0],[2,-42+y0],[-8-fl,-20],[-18-fl,-24],[-15,-50+y0]]))},
 chest:cTunic(['#d8c8a0','#b0a070','#6a5a38'],false,'#6a4a2a'),belt:['#6a4a2a','#3a2410'],
 front:(x,y0,at)=>celtShield(x,-11,-46+y0+(at===1?-3:0),tc),head:(x)=>{cFace(x);celtHelm(x)},pose:cPose,weapon:(x)=>celtSword(x)})}
function drawEliteCelt(x,F,tc){egHum(x,F,tc,{skin:CSK,kilt:[CPL.b[0],CPL.b[2]],thigh:CPL.b,shin:['#8a6a48','#5a4028'],foot:'#4a3018',legDeco:plaidLeg(CPL.b),
 chest:(x,y0)=>{x.strokeStyle='rgba(40,70,150,.75)';x.lineWidth=1.1;for(let k=0;k<3;k++){x.beginPath();for(let t=0;t<1;t+=.1){const r=1+t*4,b=k*2.1+t*5;x.lineTo(-4+k*4+Math.cos(b)*r,-52+y0+Math.sin(b)*r)}x.stroke()}torc(x,-63+y0,.95);x.fillStyle=tc;x.fillRect(-10,-41+y0,20,3)},
 belt:[CGO[1],CGO[2]],front:(x,y0,at)=>celtShield(x,-11,-46+y0+(at===1?-3:0),tc,{rx:9,ry:16}),
 head:(x)=>{cFace(x,{hair:'#e8d8a0',beard:0});pth(x,[[-6,-6],[-2,-14],[0,-8],[3,-15],[4,-7],[7,-12],[6,-4]]);fst(x,'#f2e6c0',.6)},pose:cPose,weapon:(x)=>{x.save();x.scale(1.15,1.15);celtSword(x);x.restore()}})}
function drawArcCelt(x,F,tc){egHum(x,F,tc,{skin:CSK,kilt:[CPL.y[0],CPL.y[2]],thigh:CPL.g,shin:['#8a6a48','#5a4028'],foot:'#4a3018',legDeco:plaidLeg(CPL.g),
 back:(x,y0)=>quiverOn(x,-10,-56+y0,['#8a6a3a','#4a3018'],['#e8e0c8',tc]),
 chest:cTunic(['#7a9a6a','#4e6e42','#2a4020'],true,tc),belt:['#6a4a2a','#3a2410'],head:(x)=>{cFace(x,{hair:CBL});pth(x,[[-7,0],[-7.6,-5],[-3,-9],[3,-9],[6.6,-6],[2,-5],[-3,-4]]);fst(x,lg(x,-7,-9,7,0,CGR),.8)},
 arms:(x,y0,at,sk)=>gArcherArms(x,y0,at,sk,CSK)})}
function drawHeroCelt(x,F,tc){egHum(x,F,tc,{skin:CSK,kilt:[CPL.r[0],CPL.r[2]],thigh:CPL.r,shin:['#fff0a0','#a87a18'],foot:'#4a3018',pauldron:CGO,legDeco:plaidLeg(CPL.r),
 back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*2.4:at?3:0;const sh=()=>pth(x,[[-9,-62+y0],[7,-62+y0],[3,-40+y0],[-6-fl,-14],[-18-fl,-16],[-22-fl*1.2,-24],[-16,-48+y0]]);sh();fst(x,lg(x,-22,-60+y0,0,-14,CPL.g),1.2);plaidOver(x,sh,'rgba(255,220,120,.35)')},
 chest:(x,y0)=>{const sh=()=>pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-40+y0],[-10,-40+y0]]);sh();fst(x,lg(x,-12,-62+y0,12,-40+y0,['#d8dce4','#9aa0aa','#4a4e56']),1.2);x.fillStyle='rgba(40,40,50,.35)';for(let r=0;r<5;r++)for(let c=0;c<6;c++){x.beginPath();x.arc(-9+c*3.6+(r%2)*1.8,-58+r*3.8+y0,.7,0,7);x.fill()}torc(x,-63.6+y0,1);x.fillStyle=tc;x.fillRect(-10,-43+y0,20,2.4)},
 belt:[CGO[1],CGO[2]],front:(x,y0,at)=>celtShield(x,-12,-48+y0+(at===1?-3:0),tc,{rx:9,ry:9.6,C:[CGO[0],CGO[1],CGO[2]]}),
 head:(x)=>{cFace(x,{beard:0});celtHelm(x,{crest:'#c0302a'})},pose:cPose,weapon:(x)=>{x.save();x.scale(.85,.85);celtSpear(x,34);x.restore()}})}
function drawCavCelt(x,F,tc){gHorse(x,F,tc,{H:['#a8784a','#6e4a28','#3a2410'],cloth:CPL.g});
 gRider(x,F,tc,{skin:CSK,torso:['#d8dce4','#9aa0aa','#4a4e56'],thigh:CPL.r,
  back:(x,y0)=>{pth(x,[[-8,-100+y0],[2,-100+y0],[-6,-86+y0],[-20,-80+y0],[-22,-90+y0]]);fst(x,lg(x,-22,-100+y0,2,-80+y0,CPL.g),1)},
  chest:(x,hip)=>{x.save();x.translate(hip[0]+1,hip[1]-20);torc(x,0,.7);x.restore();pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},head:(x)=>{cFace(x);celtHelm(x)},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[12,hip[1]-34]:at===2?[18,hip[1]-16]:[15,hip[1]-12],hd=at===1?[8,hip[1]-44]:at===2?[28,hip[1]-16]:[24,hip[1]-10];x.save();x.translate(hd[0],hd[1]);x.rotate(at===1?.3:at===2?.25:-.4);celtSpear(x,30);x.restore();
   limb(x,sh,el,4,3.6,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,CSK[0],.9)}})}
function drawScoutCelt(x,F,tc){gHorse(x,F,tc,{H:['#c8a070','#8a6a40','#4a3418']});
 gRider(x,F,tc,{skin:CSK,torso:['#e8dcc0','#c8b890','#8a7a58'],thigh:CPL.g,chest:(x,hip)=>{pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},head:(x)=>cFace(x,{hair:CBL}),
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],hd=at?[24,hip[1]-18]:[20,hip[1]-8];x.save();x.translate(hd[0],hd[1]);x.rotate(at?-.2:-.9);celtSword(x);x.restore();limb(x,sh,hd,4,3.2,sk(sh[0]-4,sh[0]+4,1),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,CSK[0],.9)}})}
// Carro de Guerra: dois pôneis, carro de vime com rodas raiadas, condutor e guerreiro com dardo
function drawCarroCelt(x,F,tc){const y0=-F.bob*.35,at=F.atk,rot=F.walk?F.ph*1.6:.3;
 const wheel=(cx,cy,r)=>{ell(x,cx,cy,r,r);fst(x,rg(x,cx-1,cy-1,r,['#b08850','#7a5a30','#3a2810']),1.2);x.strokeStyle='#3a2810';x.lineWidth=1.3;for(let i=0;i<5;i++){const a=rot+i*Math.PI/5;x.beginPath();x.moveTo(cx+Math.cos(a)*(r-1.4),cy+Math.sin(a)*(r-1.4));x.lineTo(cx-Math.cos(a)*(r-1.4),cy-Math.sin(a)*(r-1.4));x.stroke()}x.strokeStyle='#6a6e76';x.lineWidth=1.6;ell(x,cx,cy,r-.6,r-.6);x.stroke();ell(x,cx,cy,2,2);fst(x,'#4a4e56',.6)};
 wheel(-24,-17+y0,10);const F2=Object.assign({},F,{leg:F.leg2,leg2:F.leg});
 x.save();x.translate(24,-4);x.scale(.7,.7);gHorse(x,F2,tc,{H:['#8a6a48','#5a4028','#2a1a0c']});x.restore();
 x.strokeStyle=OL;x.lineWidth=3;x.beginPath();x.moveTo(-14,-24+y0);x.quadraticCurveTo(2,-26+y0,16,-30);x.stroke();x.strokeStyle='#8a6a3a';x.lineWidth=1.6;x.stroke();
 x.save();x.translate(14,0);x.scale(.74,.74);gHorse(x,F,tc,{H:['#e8dcc8','#b8a888','#6a5a40'],cloth:CPL.r});x.restore();
 // caixa de vime
 pth(x,[[-40,-22+y0],[-10,-22+y0],[-8,-40+y0],[-38,-40+y0]]);fst(x,lg(x,-40,-40+y0,-8,-22+y0,['#c8a060','#9a7a40','#5a4420']),1.1);x.strokeStyle='rgba(60,40,15,.6)';x.lineWidth=.7;for(let i=0;i<7;i++){x.beginPath();x.moveTo(-38+i*4.4,-40+y0);x.lineTo(-39+i*4.4,-22+y0);x.stroke()}for(let j=0;j<3;j++){x.beginPath();x.moveTo(-39,-36+j*5+y0);x.lineTo(-9,-36+j*5+y0);x.stroke()}
 x.fillStyle=tc;x.fillRect(-40,-26+y0,30,2.4);
 // condutor
 x.save();x.translate(-16,-6);x.scale(.78,.78);gRider(x,F,tc,{skin:CSK,hx:0,hy:-44,torso:['#e8dcc0','#c8b890','#8a7a58'],thigh:CPL.g,head:(x)=>cFace(x,{hair:CBL}),
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],hd=[22,hip[1]-14];limb(x,sh,hd,4,3.2,sk(sh[0]-4,sh[0]+4,1),1);ell(x,hd[0],hd[1],2.8,2.6);fst(x,CSK[0],.9)}});x.restore();
 // guerreiro com dardo
 x.save();x.translate(-32,-4);gRider(x,F,tc,{skin:CSK,hx:0,hy:-40,torso:['#d8dce4','#9aa0aa','#4a4e56'],thigh:CPL.r,
  back:(x,y0)=>{x.save();celtShield(x,-8,-58+y0,tc,{rx:6,ry:11});x.restore()},
  chest:(x,hip)=>{x.save();x.translate(hip[0]+1,hip[1]-20);torc(x,0,.7);x.restore()},head:(x)=>{cFace(x);celtHelm(x)},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[4,hip[1]-34]:[16,hip[1]-26],hd=at===1?[-2,hip[1]-42]:at===2?[28,hip[1]-30]:[22,hip[1]-30];x.save();x.translate(hd[0],hd[1]);x.rotate(at===1?-.2:at===2?-.15:-.35);celtSpear(x,22);x.restore();
   limb(x,sh,el,4,3.6,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,CSK[0],.9)}});x.restore();
 wheel(-28,-14+y0,10.5)}
// Kelpie: cavalo das águas, crina de algas e olhos que brilham, pingando água
function drawKelpie(x,F,tc){gHorse(x,F,tc,{H:['#3a6a72','#22464e','#0e2428']});const y0=-F.bob;
 x.strokeStyle='#4a8a5a';x.lineWidth=1.4;x.lineCap='round';for(let i=0;i<9;i++){const sx=10+i*2.2,sy=-64+y0+i*.8;x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx-4,sy+6,sx-2+(F.walk?Math.sin(F.ph+i)*2:0),sy+14);x.stroke()}
 glowEye(x,33,-66+y0,1.4,'#9ff8ff');x.fillStyle='rgba(170,230,255,.7)';for(let i=0;i<5;i++){const a=(F.ph||0)*2+i;x.beginPath();x.arc(-20+i*12,-30+y0+((a*7)%14),1,0,7);x.fill()}
 pth(x,[[-4,-46+y0],[10,-46+y0],[10,-43+y0],[-4,-43+y0]]);fst(x,tc,.6)}
// ---------- registro de arte ----------
Object.assign(PRO_DEF,{vil_celt:Object.assign({},PRO_DEF.vil_greg),scout_celt:{W:140,H:120,k:.4},inf_celt:{W:130,H:130,k:.4},arc_celt:{W:120,H:110,k:.4},cav_celt:{W:150,H:140,k:.42},hero_celt:{W:150,H:140,k:.42},
 siege_celt:Object.assign({},PRO_DEF.siege_greg),fboat_celt:Object.assign({},PRO_DEF.fboat_greg),elite_celt:{W:150,H:140,k:.44},carro_celt:Object.assign({},PRO_DEF.carroarq_egito),
 cusith:Object.assign({},PRO_DEF.lobo||PRO_DEF.cerbero),kelpie:Object.assign({},PRO_DEF.cav_greg,{k:.5}),fomor:Object.assign({},PRO_DEF.troll),banshee:Object.assign({},PRO_DEF.yurei),twrch:Object.assign({},PRO_DEF.javali),ddraig:Object.assign({},PRO_DEF.nidhogg)});
for(const t of['vil','scout','inf','arc','cav','hero','siege','fboat'])delete PRO_DEF[t+'_celt'].vari;PRO_DEF.vil_celt.vari=PRO_DEF.vil_greg.vari;PRO_DEF.fboat_celt.vari=PRO_DEF.fboat_greg.vari;
Object.assign(PRO_DRAW,{vil_celt:drawVilCelt,scout_celt:drawScoutCelt,inf_celt:drawInfCelt,arc_celt:drawArcCelt,cav_celt:drawCavCelt,hero_celt:drawHeroCelt,siege_celt:PRO_DRAW.siege_greg,fboat_celt:PRO_DRAW.fboat_greg,elite_celt:drawEliteCelt,carro_celt:drawCarroCelt,
 cusith:recolor(PRO_DRAW.lobo||PRO_DRAW.cerbero,'hue-rotate(75deg) saturate(.9) brightness(.82)',(x,F,tc)=>glowEye(x,30,-44-F.bob,1.2,'#c8ff9a')),
 kelpie:drawKelpie,fomor:recolor(PRO_DRAW.troll,'hue-rotate(40deg) saturate(.8) brightness(.9)'),banshee:recolor(PRO_DRAW.yurei,'hue-rotate(170deg) saturate(.6) brightness(1.15)'),
 twrch:recolor(PRO_DRAW.javali,'saturate(.8) brightness(.72) contrast(1.15)'),ddraig:recolor(PRO_DRAW.nidhogg,'hue-rotate(-75deg) saturate(1.6) brightness(1.05)')});
// catapulta celta (madeira clara, bronze e corda de couro)
CATD.celt=(x,F,tc)=>catBase(x,F,tc,{W:['#b89a6a','#86683e','#4a3618'],M:[CGO[0],CGO[1],CGO[2]],torsion:1,frame:'A',spokes:5,rope:'#8a6a3a',armBand:CPL.g[0],
 band:x=>{x.fillStyle=CPL.g[1];x.fillRect(-34,-22,66,2.2);x.strokeStyle=CGO[1];x.lineWidth=.8;for(let k=0;k<3;k++){x.beginPath();x.arc(-20+k*20,-20,2.4,0,5);x.stroke()}}});
PRO_DEF.cat_celt={W:160,H:124,k:.44};PRO_DRAW.cat_celt=CATD.celt;
// druida (sacerdote)
PRIEST_N.celt='Druida';CIVS.celt.un.priest='Druida';
{const A={skin:CSK,robe:['#fbfbf4','#e2e0d2','#a8a696'],trim:'#2f6a40',foot:'#6a4a2a',
  head:x=>{gFace(x,{skin:CSK,hair:'#e8e6de',beard:1});for(let i=0;i<8;i++){const a=Math.PI*(1.02+i*.12);ell(x,Math.cos(a)*7.4,-4+Math.sin(a)*5,2,1.1,a);fst(x,i%2?'#4a7a3a':'#6a9a4a',.4)}},
  staff:stf(x=>{x.strokeStyle='#5a3a18';x.lineWidth=1.6;x.beginPath();x.moveTo(0,4);x.quadraticCurveTo(-6,-4,0,-10);x.stroke();for(let i=0;i<5;i++){ell(x,-3+i*1.6,-6+(i%2)*2,1.4,1.4);fst(x,'#f4f4e8',.3)}ell(x,2,-2,2.2,1.2,.6);fst(x,'#7ab05a',.3)})};
 const R0=robeParts(A.robe,A.trim);PRO_DEF.priest_celt={W:110,H:124,k:.4,vari:u=>u.working?'p':''};
 PRO_DRAW.priest_celt=(x,F,tc)=>egHum(x,F,tc,{skin:A.skin,kilt:[A.robe[0],A.robe[2]],thigh:[A.robe[0],A.robe[1],A.robe[2]],shin:[A.robe[1],A.robe[2]],foot:A.foot,belt:[A.trim,shade(A.trim,.6)],apron:R0.apron,chest:(x,y0)=>{R0.chest(x,y0);torc(x,-63+y0,.7)},head:(x)=>A.head(x),arms:priestArms(A.robe,A.skin,A.staff)})}

// ---------- construções: casas redondas de colmo, muralha de madeira, fortes de colina ----------
const CTH=['#dcbc6a','#aa893f','#6a5322'],CDB=['#e4d4ac','#c6b082','#8a7450'],CWD=['#8a6440','#5e4228','#3a2614'],CST=['#a29e92','#7e7a70','#56524a'];
CIVSTY.celt={w:CDB,b:CST,tex:'plaster',roof:'celt',rc:CTH,awn:['#2f6a40','#e8dcc0']};
{const cR=civRoof;civRoof=function(x,P,civ,u0,u1,v0,v1,z,tc){const S=CIVSTY[civ];if(S&&S.roof==='celt'){gRoof(x,P,u0-.04,u1+.04,v0-.04,v1+.04,z,22,CTH,{});thatchLines(x,P,u0,u1,v0,v1,z);return}return cR(x,P,civ,u0,u1,v0,v1,z,tc)}}
function thatchLines(x,P,u0,u1,v0,v1,z){x.strokeStyle='rgba(80,60,20,.35)';x.lineWidth=.6;for(let i=1;i<8;i++){const u=u0+(u1-u0)*i/8,a=P(u,v1,z),b=P(u,(v0+v1)/2,z+22);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}}
// casa redonda: parede cilíndrica de taipa e telhado cônico de colmo
function rHouse(x,P0,u,v,r,zw,zr,tc,o){o=o||{};const P=o.z0?(a,b2,z)=>P0(a,b2,(z||0)+o.z0):P0;const n=28,pt=(t,rr,z)=>P(u+Math.cos(t)*rr,v+Math.sin(t)*rr,z),A=-Math.PI/4,B=3*Math.PI/4,C=o.wall||CDB;
 if(zw>0){x.beginPath();for(let i=0;i<=n;i++){const t=A+(B-A)*i/n,p=pt(t,r,zw);i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}for(let i=n;i>=0;i--){const t=A+(B-A)*i/n,p=pt(t,r,0);x.lineTo(p[0],p[1])}x.closePath();
  const l=pt(B,r,0),rr=pt(A,r,0);x.fillStyle=lg(x,l[0],0,rr[0],0,[C[0],C[1],C[2]]);x.fill();x.strokeStyle=OL;x.lineWidth=.9;x.stroke();
  if(o.stone){x.strokeStyle='rgba(40,36,30,.35)';x.lineWidth=.6;for(let z=4;z<zw;z+=4){x.beginPath();for(let i=0;i<=n;i++){const t=A+(B-A)*i/n,p=pt(t,r,z);i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}x.stroke()}}
  else{x.strokeStyle='rgba(70,50,25,.35)';x.lineWidth=.7;for(let i=1;i<9;i++){const t=A+(B-A)*i/9,a=pt(t,r,0),b=pt(t,r,zw);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}}
  const d=Math.PI/4,dw=r>.5?.16:.24,a0=pt(d-dw,r,0),a1=pt(d+dw,r,0),b0=pt(d-dw,r,zw*.78),b1=pt(d+dw,r,zw*.78);x.beginPath();x.moveTo(a0[0],a0[1]);x.lineTo(b0[0],b0[1]);x.quadraticCurveTo((b0[0]+b1[0])/2,b0[1]-3,b1[0],b1[1]);x.lineTo(a1[0],a1[1]);x.closePath();x.fillStyle='#2a1a0c';x.fill();x.strokeStyle=CWD[1];x.lineWidth=1.2;x.stroke()}
 // telhado
 const R=r*1.12,ap=P(u,v,zw+zr);const seg=36;
 for(let i=0;i<seg;i++){const t0=A+(B-A)*i/seg,t1=A+(B-A)*(i+1)/seg,p0=pt(t0,R,zw-2),p1=pt(t1,R,zw-2),k=.7+.45*Math.max(0,Math.cos(t0-B+.4));x.beginPath();x.moveTo(ap[0],ap[1]);x.lineTo(p0[0],p0[1]);x.lineTo(p1[0],p1[1]);x.closePath();x.fillStyle=shade(CTH[1],k);x.fill()}
 x.strokeStyle='rgba(70,50,15,.4)';x.lineWidth=.6;for(let i=0;i<=14;i++){const t=A+(B-A)*i/14,p=pt(t,R,zw-2);x.beginPath();x.moveTo(ap[0],ap[1]);x.lineTo(p[0],p[1]);x.stroke()}
 x.beginPath();for(let i=0;i<=seg;i++){const t=A+(B-A)*i/seg,p=pt(t,R,zw-2);i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}x.strokeStyle=CTH[2];x.lineWidth=2;x.stroke();
 x.beginPath();x.moveTo(ap[0],ap[1]);const e0=pt(A,R,zw-2),e1=pt(B,R,zw-2);x.lineTo(e0[0],e0[1]);x.moveTo(ap[0],ap[1]);x.lineTo(e1[0],e1[1]);x.strokeStyle=OL;x.lineWidth=.9;x.stroke();
 ell(x,ap[0],ap[1]+1,2.4,1.4);fst(x,CTH[2],.5);if(o.smoke){for(let i=0;i<3;i++){ell(x,ap[0]-2+i*3,ap[1]-6-i*7,3+i*1.4,2.2+i);x.fillStyle='rgba(140,140,140,'+(.35-i*.09)+')';x.fill()}}
 if(tc&&o.flag)gFlag(x,ap[0],ap[1],tc,o.flag)}
// paliçada em anel (estacas pontudas)
function palisade(x,P,u,v,r,h,from,to,gate){const n=Math.round(r*26);for(let i=0;i<=n;i++){const t=from+(to-from)*i/n;if(gate&&Math.abs(t-gate)<.18)continue;const p=P(u+Math.cos(t)*r,v+Math.sin(t)*r,0);const k=.75+.3*Math.cos(t-2.4);
  pth(x,[[p[0]-1.6,p[1]],[p[0]-1.6,p[1]-h],[p[0],p[1]-h-3],[p[0]+1.6,p[1]-h],[p[0]+1.6,p[1]]]);fst(x,shade(CWD[0],k),.5)}}
function menhir(x,p,h){pth(x,[[p[0]-3,p[1]],[p[0]-2.4,p[1]-h*.8],[p[0],p[1]-h],[p[0]+2.6,p[1]-h*.85],[p[0]+3,p[1]]]);fst(x,lg(x,p[0]-3,0,p[0]+3,0,[CST[0],CST[1],CST[2]]),.7);x.fillStyle='rgba(96,124,64,.6)';x.fillRect(p[0]-2.6,p[1]-3,5,2.2)}
function oakTree(x,p,s){limb(x,[p[0],p[1]],[p[0]-1,p[1]-22*s],4*s,2.6*s,lg(x,p[0]-4,0,p[0]+4,0,['#6a4a2a','#3a2614']),.7);for(const[ox,oy,r]of[[-9,-26,10],[9,-28,10],[0,-36,12],[-3,-24,8],[5,-22,7]])ell(x,p[0]+ox*s,p[1]+oy*s,r*s,r*s*.8),fst(x,rg(x,p[0]+ox*s-2,p[1]+oy*s-2,r*s,['#7aa45a','#4a7a3a','#24401c']),.6)}
function celtBld(x,type,cx,cy,s,tc){const P=gP(cx,cy);
 if(type==='tc'){gBox(x,P,-1.4,1.4,-1.4,1.4,0,2,CST,'stone');palisade(x,P,0,0,1.38,12,-Math.PI*.82,Math.PI*.18);rHouse(x,P,-.05,-.05,.95,24,34,tc,{flag:26,smoke:1});rHouse(x,P,.95,-.75,.36,12,15,null);palisade(x,P,0,0,1.38,12,Math.PI*.18,Math.PI*1.18,Math.PI*.25);
  const g=P(1.0,1.0,0);for(const dx of[-6,6])limb(x,[g[0]+dx,g[1]],[g[0]+dx,g[1]-20],1.4,1.4,CWD[1],.5);limb(x,[g[0]-7,g[1]-20],[g[0]+7,g[1]-20],1.4,1.4,CWD[2],.5);gFlag(x,...P(-1.3,1.3,0),tc,30);return}
 if(type==='house'){gBox(x,P,-.7,.66,-.66,.62,0,2,CST,'stone');rHouse(x,P,-.02,-.02,.52,16,20,null,{smoke:0});gFlag(x,...P(.6,-.55,0),tc,18);return}
 if(type==='store'){gBox(x,P,-.7,.66,-.66,.62,0,2,CST,'stone');for(const[u,v]of[[-.35,-.35],[.3,-.35],[-.35,.3],[.3,.3]]){const p=P(u,v,0);limb(x,[p[0],p[1]],[p[0],p[1]-8],1.4,1.4,CWD[1],.5)}rHouse(x,P,-.02,-.02,.45,14,16,null,{});sacks(x,P,.62,.1);return}
 if(type==='farm'){const B=isoBox(x,cx,cy,s,s,1,'#8a7a3a','#5a4a22','#6a5a2e');x.strokeStyle='#d8b850';x.lineWidth=1.3;for(let k=1;k<7;k++){const t=k/7;for(let j=1;j<8;j++){const q=j/8;const px=B.o[0]+(B.n[0]-B.o[0])*t+(B.s[0]-B.o[0])*q,py=B.o[1]+(B.n[1]-B.o[1])*t+(B.s[1]-B.o[1])*q;x.beginPath();x.moveTo(px,py);x.lineTo(px-1,py-5);x.moveTo(px,py);x.lineTo(px+1.2,py-5);x.stroke()}}
  for(let i=0;i<6;i++){const p=[B.n[0]+(B.e[0]-B.n[0])*i/5,B.n[1]+(B.e[1]-B.n[1])*i/5];limb(x,p,[p[0],p[1]-6],1,1,CWD[1],.4)}flag(x,B.n[0],B.n[1],tc,22);return}
 if(type==='dock'){dockBld(x,'celt',cx,cy,s,tc);return}
 if(type==='barracks'){gBox(x,P,-1.25,1.2,-1.1,1.05,0,3,CST,'stone');gBox(x,P,-1.12,1.08,-.62,.58,3,20,CWD,'wood');civRoof(x,P,'celt',-1.12,1.08,-.62,.58,20,tc);
  for(let i=0;i<4;i++){const p=P(-.9+i*.5,.95,0);celtShield(x,p[0],p[1]-10,i%2?tc:CPL.g[1],{rx:4.4,ry:8})}for(let i=0;i<3;i++){const p=P(1.15,-.8+i*.4,0);limb(x,[p[0],p[1]],[p[0]+2,p[1]-30],.8,.8,'#4a2a12',.4);pth(x,[[p[0]+2,p[1]-30],[p[0]+3,p[1]-35],[p[0]+4,p[1]-30]]);fst(x,'#c8d0dc',.4)}
  gFlag(x,...P(-1.2,1.05,0),tc,34);return}
 if(type==='temple'){gBox(x,P,-1.35,1.35,-1.35,1.35,0,1,['#7aa05a','#5a8040','#3a5a28'],null);const stones=[];for(let i=0;i<12;i++){const t=i/12*6.283;stones.push([t,P(Math.cos(t)*1.15,Math.sin(t)*1.15,0)])}
  for(const[t,p]of stones)if(Math.sin(t+Math.PI/4)<0)menhir(x,p,20);oakTree(x,P(-.2,-.2,0),1.15);const al=P(.35,.35,0);pth(x,[[al[0]-8,al[1]],[al[0]+8,al[1]],[al[0]+7,al[1]-6],[al[0]-7,al[1]-6]]);fst(x,lg(x,al[0]-8,0,al[0]+8,0,[CST[0],CST[2]]),.8);
  for(const[t,p]of stones)if(Math.sin(t+Math.PI/4)>=0)menhir(x,p,20);gFlag(x,...P(1.3,-1.3,0),tc,30);return}
 if(type==='armory'){gBox(x,P,-.7,.66,-.66,.62,0,2,CST,'stone');rHouse(x,P,-.08,-.08,.5,16,18,null,{smoke:1,stone:1,wall:CST});const a=P(.55,.4,0);gPoly(x,[[a[0]-5,a[1]],[a[0]+5,a[1]],[a[0]+4,a[1]-5],[a[0]-4,a[1]-5]],'#3a3a40',.6);ell(x,a[0]+9,a[1]-2,3.4,2);fst(x,'#e86a2a',.5);return}
 if(type==='tower'){gBox(x,P,-.55,.55,-.55,.55,0,2,CST,'stone');for(const[u,v]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]]){const p=P(u,v,0);limb(x,[p[0],p[1]],[p[0],p[1]-40],1.8,1.6,lg(x,p[0]-2,0,p[0]+2,0,[CWD[0],CWD[2]]),.6)}
  x.strokeStyle=CWD[2];x.lineWidth=1;for(const z of[14,28]){const a=P(-.4,.4,z),b=P(.4,.4,z),c=P(.4,-.4,z);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(c[0],c[1]);x.stroke()}
  gBox(x,P,-.5,.5,-.5,.5,40,48,CWD,'wood');rHouse(x,P,0,0,.42,0,18,null,{z0:48});const ap=P(0,0,48+18);gFlag(x,ap[0],ap[1],tc,12);return}
 if(type==='fortress'){x.save();const ring=(rr,z)=>{x.beginPath();for(let i=0;i<=40;i++){const t=i/40*6.283,p=P(Math.cos(t)*rr,Math.sin(t)*rr,z);i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}x.closePath()};
  ring(1.98,0);fst(x,'#5a7a3a',1);ring(1.7,7);fst(x,lg(x,cx-60,cy-30,cx+60,cy+30,['#8aa85a','#5a7a3a']),.8);x.restore();
  palisade(x,P,0,0,1.62,13,-Math.PI*.8,Math.PI*.2);rHouse(x,P,-.2,-.2,1.0,26,36,tc,{flag:30,smoke:1});rHouse(x,P,.9,-.9,.42,13,16,null);rHouse(x,P,-.95,.75,.42,13,16,null);palisade(x,P,0,0,1.62,13,Math.PI*.2,Math.PI*1.2,Math.PI*.25);
  const g=P(1.15,1.15,0);gBox(x,P,1.0,1.3,.95,1.35,0,30,CWD,'wood');gFlag(x,g[0],g[1]-30,tc,20);return}
 if(type==='wonder'){gBox(x,P,-2.4,2.4,-2.4,2.4,0,2,['#7aa05a','#5a8040','#3a5a28'],null);const st=[];for(let i=0;i<16;i++){const t=i/16*6.283;st.push([t,P(Math.cos(t)*2.05,Math.sin(t)*2.05,0)])}
  const lintel=(a,b)=>{gPoly(x,[[a[0]-4,a[1]-34],[b[0]+4,b[1]-34],[b[0]+4,b[1]-40],[a[0]-4,a[1]-40]],CST[0],.7)};
  const back=st.filter(([t])=>Math.sin(t+Math.PI/4)<0);back.forEach(([t,p])=>menhir(x,p,36));for(let i=0;i<back.length-1;i+=2)lintel(back[i][1],back[i+1][1]);
  oakTree(x,P(-.2,-.2,0),1.9);rHouse(x,P,.7,.7,.45,14,16,null);
  const fr=st.filter(([t])=>Math.sin(t+Math.PI/4)>=0);fr.forEach(([t,p])=>menhir(x,p,36));for(let i=0;i<fr.length-1;i+=2)lintel(fr[i][1],fr[i+1][1]);
  gFlag(x,...P(-2.3,2.3,0),tc,40);gFlag(x,...P(2.3,-2.3,0),tc,40);return}
 if(type==='hospital')return hospDraw(x,'celt',cx,cy,s,tc);
 if(NEWB[type])return newBld(x,type,'celt',cx,cy,s,tc);
 rHouse(x,P,0,0,.7,18,22,tc,{flag:16})}
{const bS=bldSpr;bldSpr=function(type,civ,team){if(civ!=='celt'||!BT[type]||BT[type].wall)return bS(type,civ,team);
 SPRA['b'+type+civ+team]='b_'+type+'_'+civ;const B=BT[type],s=B.s,W=s*TW+20,H=s*TH+150;
 return sprite('b'+type+civ+team,W,H,(x,w,h)=>{const cx=w/2,cy=h-10-s*TH/2,tc=TEAMC[team];
  {const A=isoPts(cx+5,cy+3,s*1.07,s*1.07),A2=isoPts(cx+2,cy+1.5,s*1.04,s*1.04),B2=isoPts(cx,cy,s*1.01,s*1.01);x.save();if('filter' in x)x.filter='blur(4px)';poly(x,'rgba(0,0,0,.22)',A.n,A.e,A.s,A.o);x.filter='blur(1.5px)';poly(x,'rgba(10,8,2,.28)',A2.n,A2.e,A2.s,A2.o);x.restore();x.filter='none';if(type!=='farm')poly(x,'rgba(20,14,6,.3)',B2.n,B2.e,B2.s,B2.o)}
  celtBld(x,type,cx,cy,s,tc)})}}
WSTY.celt={C:['#9a7a52','#74583a','#4a3620'],h:18,cap:'stake'};
PATIO_CIV.celt=[132,118,86];

// ---------- tabelas da civilização ----------
UNIQ.celt='carro';if(!BT.stable.trains.includes('carro'))BT.stable.trains.push('carro');
BT.stable.d='Treina batedores, cavalaria e a unidade única de cada povo (Hetairos, Carro Arqueiro, Cavaleiro Varegue, Guerreiro Ocelote, Yabusame, Elefante de Guerra e Carro de Guerra Celta).';
try{markMil()}catch(e){}
if(!CIVID.includes('celt'))CIVID.push('celt');
CIV_ACC.celt=['#2f8a52','☘'];
CIV_ART.celt={ic:'☘',tag:'Casas redondas, druidas e carros de guerra',bon:'Madeira +15%, cavalaria +10% de ataque, construções −10% de vida'};
CIV_SPEC.celt={spec:'Florestas sagradas, investida e carros de guerra',bonus:{wood:1.15,cavAtk:1.1,bldHp:.9}};
CIVS.celt.spec=CIV_SPEC.celt.spec;CIVS.celt.bonus=Object.assign({},CIV_SPEC.celt.bonus);try{CIVS.celt.bonTxt=pasTxt(CIVS.celt.bonus)}catch(e){}
// cena do cartão na tela inicial
{const cS=civScene;civScene=function(civ,cv){if(civ!=='celt')return cS(civ,cv);const W=320,H=200,d=2;cv.width=W*d;cv.height=H*d;const x=cv.getContext('2d');x.scale(d,d);x.lineCap='round';
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8ab0c0');g.addColorStop(.55,'#cfdcc8');g.addColorStop(1,'#e8e2c8');x.fillStyle=g;x.fillRect(0,0,W,H);
 const sg=x.createRadialGradient(250,46,0,250,46,60);sg.addColorStop(0,'rgba(255,248,220,.9)');sg.addColorStop(1,'rgba(255,248,220,0)');x.fillStyle=sg;x.fillRect(0,0,W,H);
 tHills(x,W,112,14,'#6a8a6a',3.1);tHills(x,W,126,9,'#5a7a4a',1.7);
 const gr=x.createLinearGradient(0,138,0,H);gr.addColorStop(0,'#7aa05a');gr.addColorStop(1,'#3e6a30');x.fillStyle=gr;x.beginPath();x.moveTo(0,146);x.quadraticCurveTo(W*.5,128,W,142);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill();
 for(let i=0;i<5;i++)menhir(x,[24+i*14,150-Math.abs(i-2)*3],16+((i*7)%5));
 tBld(x,'tc','celt',232,176,.56);tUnit(x,'hero_celt',128,192,.85);tUnit(x,'inf_celt',78,196,.85,1);
 const v=x.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,6,2,.55)');x.fillStyle=v;x.fillRect(0,0,W,H)}}
// IA: os Celtas preferem cavalaria e carros quando já têm Estábulo (a unidade única entra pela regra comum de UNIQ)
// tela inicial com 7 civilizações: no celular a lista vira duas colunas; nome curto do mapa novo em telas estreitas
{const css=document.createElement('style');css.textContent=`@media (max-height:620px){.t2 #civs{display:grid!important;grid-template-columns:1fr 1fr;gap:4px!important}.t2 #civs .civ{padding:3px 5px!important;gap:6px!important}.t2 #civs .civ canvas{width:40px!important;height:26px!important}.t2 #civs .civ .cinfo small,.t2 #civs .civ .cinfo i{display:none!important}}`;document.head.appendChild(css)}
{const tS=t2Short;t2Short=function(){tS.apply(this,arguments);try{const sm=innerWidth<1150||innerHeight<620;document.querySelectorAll('#mapsel [data-map="avalon"] .mi b').forEach(b=>b.textContent=MAPS.avalon.ic+' '+(sm?'Avalon':MAPS.avalon.n))}catch(e){}}}
{const mC=mapCards;mapCards=function(){mC.apply(this,arguments);try{t2Short()}catch(e){}}}

// ================= IORUBÁS (parte 2: arte das unidades, construções, tela inicial, bônus e IA) =================
// Roupas: tecido índigo adire, faixas de aso-oke, gorro fila, contas de coral. Arquitetura: casas de taipa de laterita
// em volta de pátios, telhados altos de palha, colunas de madeira entalhada nas varandas e muralhas de terra.
const ISK=['#a06c48','#7a4c2e','#42260f'],IND=['#4a5aa0','#2e3a74','#151d42'],ICO='#d0402e',IWH=['#fbf8ee','#e2dccb','#a8a08a'],ILT=['#cc7c4c','#a45c36','#6a3a1e'],ITH=['#d8b866','#aa893f','#6a5322'];
function adire(x,draw){x.save();draw();x.clip();x.fillStyle='rgba(235,240,255,.55)';for(let j=-120;j<10;j+=4.2)for(let i=-40;i<40;i+=4.2){if(((i+j)/4.2|0)%2)continue;x.beginPath();x.arc(i,j,.7,0,7);x.fill()}
 x.strokeStyle='rgba(235,240,255,.4)';x.lineWidth=.6;for(let j=-120;j<10;j+=8.4){x.beginPath();x.moveTo(-40,j);x.lineTo(40,j);x.stroke()}x.restore()}
function asoOke(x,draw,cols){x.save();draw();x.clip();cols=cols||['#d8a030','#7a2a1a','#f2e2b0'];for(let i=-40,k=0;i<40;i+=2.6,k++){x.fillStyle=cols[k%cols.length];x.fillRect(i,-120,1.4,130)}x.restore()}
function beads(x,y,s,col){s=s||1;x.fillStyle=col||ICO;for(let i=0;i<9;i++){const a=Math.PI*(.12+i*.095);x.beginPath();x.arc(Math.cos(a)*6.2*s,y+Math.sin(a)*3.4*s,.95*s,0,7);x.fill()}}
function fila(x,col){pth(x,[[-7.2,-2],[-7.6,-7],[-3,-10.4],[4,-10],[9.6,-11.6],[8,-6],[6.8,-2.6],[0,-3.6]]);fst(x,lg(x,-8,-12,9,-2,col||IND),1);x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=.6;x.beginPath();x.moveTo(-7,-3);x.quadraticCurveTo(0,-5,6.8,-3);x.stroke()}
function iFace(x,o){o=o||{};gFace(x,{skin:ISK,hair:'#1a1210',beard:o.beard});}
function iShield(x,cx,cy,tc,o){o=o||{};const r=o.r||9.4;ell(x,cx,cy,r*.82,r);fst(x,lg(x,cx-r,cy-r,cx+r,cy+r,['#c89a5a','#8a6232','#4a2e14']),1.2);
 x.strokeStyle='rgba(40,20,8,.7)';x.lineWidth=1;ell(x,cx,cy,r*.6,r*.76);x.stroke();x.fillStyle=tc;for(let k=0;k<4;k++){const a=k*Math.PI/2+.78;pth(x,[[cx,cy],[cx+Math.cos(a-.25)*r*.55,cy+Math.sin(a-.25)*r*.7],[cx+Math.cos(a+.25)*r*.55,cy+Math.sin(a+.25)*r*.7]]);x.fill()}
 ell(x,cx,cy,2.2,2.6);fst(x,'#3a2410',.6)}
function iSword(x){limb(x,[-6,0],[3,0],1.6,1.6,'#3a2010',.6);pth(x,[[3,-1.6],[22,-2.6],[30,0],[22,1.8],[3,1.6]]);fst(x,lg(x,3,-3,30,2,['#ffffff','#c8ccd4','#6a7078']),.8)}
function iSpear(x,L){L=L||40;limb(x,[-24,0],[L,0],1.3,1.2,lg(x,0,-2,0,2,['#3a2410','#7a5030','#3a2410']),.7);pth(x,[[L,-2.4],[L+4,-3.6],[L+16,0],[L+4,3.6],[L,2.4]]);fst(x,lg(x,L,-3,L+16,3,['#ffffff','#c8ccd4','#6a7484']),.8);
 x.fillStyle=ICO;x.fillRect(L-3,-1.8,2.4,3.6)}
const iPose=(at,y0)=>at===1?{grip:[4,-84+y0],elb:[16,-74+y0],ang:-2.2}:at===2?{grip:[26,-48+y0],elb:[22,-56+y0],ang:.4}:{grip:[18,-42+y0],elb:[18,-50+y0],ang:-.9};
const iTunic=(kind,tc)=>(x,y0)=>{const sh=()=>pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[11,-38+y0],[-11,-38+y0]]);sh();
 if(kind==='adire'){fst(x,lg(x,-12,-62+y0,12,-38+y0,IND),1.1);adire(x,sh)}else if(kind==='oke'){fst(x,lg(x,-12,-62+y0,12,-38+y0,['#d8a030','#a06a1a','#5a3a0a']),1.1);asoOke(x,sh)}else if(kind==='quilt'){fst(x,lg(x,-12,-62+y0,12,-38+y0,['#efe2c0','#cdb88a','#8a7450']),1.1);x.strokeStyle='rgba(90,70,40,.55)';x.lineWidth=.6;for(let j=-60;j<-38;j+=3){x.beginPath();x.moveTo(-11,j+y0);x.lineTo(11,j+y0);x.stroke()}}
 else{fst(x,lg(x,-12,-62+y0,12,-38+y0,IWH),1.1)}beads(x,-63+y0,1);x.fillStyle=tc;x.fillRect(-11,-42+y0,22,2.4)};
const iPants=['#e8dcc0','#c8b890','#8a7a58'];
function drawVilIor(x,F,tc){drawVilGreg(x,F,tc,(tool,ck)=>({skin:ISK,kilt:[IND[0],IND[2]],thigh:iPants,shin:ISK,foot:'#4a3018',belt:['#6a4a2a','#3a2410'],
 chest:(x,y0)=>{const sh=()=>pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);sh();fst(x,lg(x,-11,-60+y0,11,-40+y0,IND),1);adire(x,sh);x.fillStyle=tc;x.fillRect(-9,-44+y0,18,2)},
 head:(x)=>{iFace(x);fila(x)},weapon:(x)=>gTool(x,tool)}))}
function drawInfIor(x,F,tc){egHum(x,F,tc,{skin:ISK,kilt:[IND[0],IND[2]],thigh:iPants,shin:ISK,foot:'#4a3018',
 chest:iTunic('adire',tc),belt:['#6a4a2a','#3a2410'],front:(x,y0,at)=>iShield(x,-11,-46+y0+(at===1?-3:0),tc),head:(x)=>{iFace(x);fila(x,['#c8402e','#8a2418','#4a0e08'])},pose:iPose,weapon:(x)=>iSword(x)})}
function drawEliteIor(x,F,tc){egHum(x,F,tc,{skin:ISK,kilt:['#efe2c0','#8a7450'],thigh:['#efe2c0','#cdb88a','#8a7450'],shin:ISK,foot:'#4a3018',pauldron:['#efe2c0','#cdb88a','#8a7450'],
 chest:iTunic('quilt',tc),belt:[ICO,'#6a1a10'],front:(x,y0,at)=>iShield(x,-12,-46+y0+(at===1?-3:0),tc,{r:10.6}),
 head:(x)=>{iFace(x);pth(x,[[-7.4,-1],[-7.8,-6],[-3,-10],[3,-10],[7.6,-6],[7,-1],[0,-3]]);fst(x,lg(x,-8,-10,8,-1,['#efe2c0','#cdb88a','#8a7450']),1);for(let i=0;i<5;i++){ell(x,-5+i*2.5,-9.6,1.2,2.4);fst(x,i%2?ICO:'#1a1a1a',.3)}},pose:iPose,weapon:(x)=>{x.save();x.scale(.85,.85);iSpear(x,34);x.restore()}})}
function drawArcIor(x,F,tc){egHum(x,F,tc,{skin:ISK,kilt:['#d8a030','#5a3a0a'],thigh:iPants,shin:ISK,foot:'#4a3018',
 back:(x,y0)=>quiverOn(x,-10,-56+y0,['#8a5a2a','#4a2a10'],['#e8e0c8',tc]),chest:iTunic('oke',tc),belt:['#6a4a2a','#3a2410'],head:(x)=>{iFace(x);fila(x,['#e8dcc0','#b8a888','#6a5a40'])},
 arms:(x,y0,at,sk)=>gArcherArms(x,y0,at,sk,ISK)})}
function drawHeroIor(x,F,tc){egHum(x,F,tc,{skin:ISK,kilt:[IWH[0],IWH[2]],thigh:IWH,shin:ISK,foot:'#6a3a10',pauldron:['#fff0a8','#e2b440','#8a5a10'],
 back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*2.4:at?3:0;const sh=()=>pth(x,[[-9,-62+y0],[7,-62+y0],[3,-40+y0],[-6-fl,-14],[-18-fl,-16],[-22-fl*1.2,-24],[-16,-48+y0]]);sh();fst(x,lg(x,-22,-60+y0,0,-14,['#d84a3a','#a02a1e','#5a1008']),1.2);asoOke(x,sh,['#f2c84a','#8a1a10','#f6ead0'])},
 chest:(x,y0)=>{iTunic('white',tc)(x,y0);for(let r=0;r<3;r++)beads(x,-60+r*2.6+y0,1-r*.08,r%2?'#f2c84a':ICO)},belt:['#f2c84a','#8a5a10'],
 front:(x,y0,at)=>iShield(x,-12,-48+y0+(at===1?-3:0),tc,{r:10}),
 head:(x)=>{iFace(x);pth(x,[[-7,-2],[-7.4,-9],[-4,-15],[0,-17],[4,-15],[7.4,-9],[7,-2],[0,-4]]);fst(x,lg(x,-7,-17,7,-2,['#fff0a8','#e2b440','#8a5a10']),1.1);
  for(let r=0;r<3;r++)for(let i=0;i<5;i++){ell(x,-4.8+i*2.4,-5-r*3.6,.9,.9);fst(x,(i+r)%2?ICO:'#2a6a4a',.2)}x.strokeStyle='#e2b440';x.lineWidth=.6;for(let i=0;i<7;i++){x.beginPath();x.moveTo(-6+i*2,-2);x.lineTo(-6.2+i*2,4.5);x.stroke()}},pose:iPose,weapon:(x)=>iSword(x)})}
function drawCavIor(x,F,tc){gHorse(x,F,tc,{H:['#e8dcc8','#b8a888','#6a5a40'],cloth:IND});
 gRider(x,F,tc,{skin:ISK,torso:IND,thigh:iPants,
  back:(x,y0)=>{pth(x,[[-8,-100+y0],[2,-100+y0],[-6,-86+y0],[-20,-80+y0],[-22,-90+y0]]);fst(x,lg(x,-22,-100+y0,2,-80+y0,['#d8a030','#7a4a10']),1)},
  chest:(x,hip)=>{x.save();x.translate(hip[0]+1,hip[1]-20);beads(x,0,.7);x.restore();pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},head:(x)=>{iFace(x);fila(x,['#c8402e','#8a2418','#4a0e08'])},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[12,hip[1]-34]:at===2?[18,hip[1]-16]:[15,hip[1]-12],hd=at===1?[8,hip[1]-44]:at===2?[28,hip[1]-16]:[24,hip[1]-10];x.save();x.translate(hd[0],hd[1]);x.rotate(at===1?.3:at===2?.25:-.4);iSpear(x,30);x.restore();
   limb(x,sh,el,4,3.6,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,ISK[0],.9)}})}
function drawOyoCav(x,F,tc){gHorse(x,F,tc,{H:['#4a3020','#2e1c12','#140a06'],cloth:['#efe2c0','#cdb88a','#8a7450']});const y0=-F.bob;
 x.fillStyle=ICO;for(let i=0;i<6;i++){x.beginPath();x.arc(10+i*3.4,-60+y0+i*1.4,1.1,0,7);x.fill()}
 gRider(x,F,tc,{skin:ISK,torso:['#efe2c0','#cdb88a','#8a7450'],thigh:['#efe2c0','#cdb88a','#8a7450'],
  back:(x,y0)=>{pth(x,[[-8,-100+y0],[2,-100+y0],[-6,-86+y0],[-24,-78+y0],[-26,-90+y0]]);fst(x,lg(x,-26,-100+y0,2,-78+y0,['#d84a3a','#8a1a10']),1)},
  chest:(x,hip)=>{x.strokeStyle='rgba(90,70,40,.55)';x.lineWidth=.6;for(let j=0;j<6;j++){x.beginPath();x.moveTo(-5,hip[1]-24+j*3.4);x.lineTo(9,hip[1]-24+j*3.4);x.stroke()}pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},
  head:(x)=>{iFace(x);pth(x,[[-7.4,-1],[-7.8,-6],[-3,-10],[3,-10],[7.6,-6],[7,-1],[0,-3]]);fst(x,lg(x,-8,-10,8,-1,['#efe2c0','#cdb88a','#8a7450']),1);ell(x,0,-11,2,1.6);fst(x,ICO,.4)},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[12,hip[1]-34]:at===2?[18,hip[1]-16]:[15,hip[1]-12],hd=at===1?[8,hip[1]-44]:at===2?[28,hip[1]-16]:[24,hip[1]-10];x.save();x.translate(hd[0],hd[1]);x.rotate(at===1?.3:at===2?.25:-.4);iSpear(x,40);x.restore();
   limb(x,sh,el,4.2,3.8,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.8,3.4,sk(el[0]-4,el[0]+4,1),1);ell(x,hd[0],hd[1],3,2.8);fst(x,ISK[0],.9)}})}
function drawScoutIor(x,F,tc){gHorse(x,F,tc,{H:['#c8a070','#8a6a40','#4a3418']});
 gRider(x,F,tc,{skin:ISK,torso:IND,thigh:iPants,chest:(x,hip)=>{pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},head:(x)=>{iFace(x);fila(x)},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],hd=at?[24,hip[1]-18]:[20,hip[1]-8];x.save();x.translate(hd[0],hd[1]);x.rotate(at?-.2:-.9);iSword(x);x.restore();limb(x,sh,hd,4,3.2,sk(sh[0]-4,sh[0]+4,1),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,ISK[0],.9)}})}
// Guardião do Iroko: espírito da grande árvore iroko, corpo de casca e copa de folhas
function drawIroko(x,F,tc){PRO_DRAW.troll(x,F,tc);const y0=-F.bob;x.save();x.globalCompositeOperation='source-atop';x.fillStyle='rgba(110,80,40,.55)';x.fillRect(-60,-140,120,150);x.restore();
 x.strokeStyle='rgba(50,30,12,.6)';x.lineWidth=1;for(let i=0;i<7;i++){x.beginPath();x.moveTo(-14+i*4.6,-20+y0);x.quadraticCurveTo(-12+i*4.6,-50+y0,-10+i*4,-78+y0);x.stroke()}
 for(const[ox,oy,r]of[[-14,-96,12],[10,-100,13],[-2,-110,14],[18,-90,9],[-22,-86,8]]){ell(x,ox,oy+y0,r,r*.8);fst(x,rg(x,ox-2,oy-2+y0,r,['#8ac060','#4a8a3a','#204a1c']),.7)}}
// Ẹfọ̀n: búfalo-da-floresta africano (na tradição iorubá, Oyá aparece ligada ao búfalo)
function drawEfon(x,F,tc){const y0=-(F.bob||0)*.6,ph=F.walk?F.ph:0,at=F.atk===1?1:0,C0=['#6a5040','#3a2a20','#1a120c'];
 const leg=(bx,by,ofs,C)=>{const sw=F.walk?Math.sin(ph+ofs)*7:0;limb(x,[bx,by],[bx+sw*.4,-13],6,4.6,C,1);limb(x,[bx+sw*.4,-13],[bx+sw,-2],4.4,3.8,C,1);ell(x,bx+sw,-1.6,3.8,1.9);fst(x,'#140c08',.6)};
 leg(-24,-34+y0,Math.PI,'#2a1c14');leg(16,-34+y0,0,'#2a1c14');
 x.strokeStyle=OL;x.lineWidth=2.6;x.beginPath();x.moveTo(-36,-52+y0);x.quadraticCurveTo(-46,-42+y0,-44,-26+y0);x.stroke();x.strokeStyle='#3a2a20';x.lineWidth=1.6;x.stroke();ell(x,-44,-25+y0,2.4,3.6);fst(x,'#1a120c',.5);
 ell(x,-4,-44+y0,36,20);fst(x,lg(x,-40,-64+y0,32,-24+y0,C0),1.4);ell(x,12,-55+y0,17,12);fst(x,lg(x,-4,-67+y0,28,-43+y0,C0),1.2);
 pth(x,[[-20,-62+y0],[6,-66+y0],[8,-58+y0],[-20,-54+y0]]);fst(x,tc,.7);x.fillStyle=ICO;for(let i=0;i<6;i++){x.beginPath();x.arc(-17+i*4.4,-57+y0+i*.2,1,0,7);x.fill()}
 leg(-28,-30+y0,0,'#3a2a20');leg(12,-30+y0,Math.PI,'#3a2a20');
 const hx=34+at*6,hy=-38+y0+at*7;ell(x,hx,hy,12,10.5);fst(x,lg(x,hx-12,hy-10,hx+12,hy+10,C0),1.2);ell(x,hx+9,hy+4,6.4,5.4);fst(x,'#2a1e18',1);
 x.fillStyle='#120a06';x.beginPath();x.arc(hx+12,hy+3,1,0,7);x.arc(hx+12,hy+6,1,0,7);x.fill();x.fillStyle='#f6eedc';x.beginPath();x.arc(hx+3,hy-2.6,1.2,0,7);x.fill();
 const horn=(dx,dy,sc)=>{pth(x,[[hx-1+dx,hy-7+dy],[hx-12*sc+dx,hy-15*sc+dy,hx-24*sc+dx,hy-10*sc+dy],[hx-22*sc+dx,hy-4*sc+dy],[hx-12*sc+dx,hy-8*sc+dy,hx-2+dx,hy-3+dy]]);fst(x,lg(x,hx-24,hy-14,hx,hy,['#e8dcc4','#a8987a','#5a4a32']),1)};
 horn(-3,-1,.86);horn(0,0,1);pth(x,[[hx-3,hy-9],[hx+3,hy-11],[hx+6,hy-7],[hx,hy-6]]);fst(x,'#2a1c14',.6)}
function drawOkin(x,F,tc){PRO_DRAW.fenix(x,F,tc);const y0=-F.bob;x.save();x.globalCompositeOperation='source-atop';x.fillStyle='rgba(30,140,150,.55)';x.fillRect(-80,-160,160,170);x.restore();
 for(let i=0;i<7;i++){const a=Math.PI*(1.05+i*.13),px=-26+Math.cos(a)*30,py=-46+y0+Math.sin(a)*24;ell(x,px,py,3.4,4.4,a);fst(x,rg(x,px,py,4,['#f2d24a','#2a8a8a','#123a4a']),.5)}}
// ---------- registro de arte ----------
Object.assign(PRO_DEF,{vil_ior:Object.assign({},PRO_DEF.vil_greg),scout_ior:{W:140,H:120,k:.4},inf_ior:{W:130,H:130,k:.4},arc_ior:{W:120,H:110,k:.4},cav_ior:{W:150,H:140,k:.42},hero_ior:{W:150,H:140,k:.42},
 siege_ior:Object.assign({},PRO_DEF.siege_greg),fboat_ior:Object.assign({},PRO_DEF.fboat_greg),elite_ior:{W:150,H:140,k:.44},oyocav_ior:{W:160,H:150,k:.44},
 ekun:Object.assign({},PRO_DEF.jaguar),efon:{W:150,H:110,k:.5},aroni:Object.assign({},PRO_DEF.vanara),iroko:Object.assign({},PRO_DEF.troll),okin:Object.assign({},PRO_DEF.fenix),ere:Object.assign({},PRO_DEF.serpjade)});
for(const t of['vil','scout','inf','arc','cav','hero','siege','fboat'])delete PRO_DEF[t+'_ior'].vari;PRO_DEF.vil_ior.vari=PRO_DEF.vil_greg.vari;PRO_DEF.fboat_ior.vari=PRO_DEF.fboat_greg.vari;
Object.assign(PRO_DRAW,{vil_ior:drawVilIor,scout_ior:drawScoutIor,inf_ior:drawInfIor,arc_ior:drawArcIor,cav_ior:drawCavIor,hero_ior:drawHeroIor,siege_ior:PRO_DRAW.siege_greg,fboat_ior:PRO_DRAW.fboat_greg,elite_ior:drawEliteIor,oyocav_ior:drawOyoCav,
 ekun:(x,F,tc)=>{PRO_DRAW.jaguar(x,F,tc);x.save();x.globalCompositeOperation='source-atop';x.fillStyle='rgba(222,166,62,.74)';x.fillRect(-90,-120,180,130);x.fillStyle='rgba(255,240,200,.25)';x.fillRect(-90,-22,180,30);x.fillStyle='rgba(40,24,8,.8)';for(let i=0;i<70;i++){const px=-54+h2(i,1,9)*108,py=-56+h2(i,2,9)*46-F.bob;x.beginPath();x.arc(px,py,1.5,0,7);x.arc(px+2.8,py+.5,1.2,0,7);x.arc(px+1.3,py+2.6,1.3,0,7);x.fill()}x.restore()},efon:drawEfon,aroni:recolor(PRO_DRAW.vanara,'hue-rotate(40deg) saturate(.7) brightness(.85)'),
 iroko:drawIroko,okin:drawOkin,ere:recolor(PRO_DRAW.serpjade,'hue-rotate(-90deg) saturate(.7) brightness(.8)')});
CATD.ior=(x,F,tc)=>catBase(x,F,tc,{W:['#b07a4a','#86562e','#4a2e14'],M:['#e8e0d0','#a8a090','#5a564e'],torsion:1,frame:'A',spokes:6,rope:'#8a6a3a',armBand:IND[0],
 band:x=>{x.fillStyle=IND[1];x.fillRect(-34,-22,66,2.2);x.fillStyle=ICO;for(let k=0;k<6;k++)x.fillRect(-30+k*11,-21.6,3,1.4)}});
PRO_DEF.cat_ior={W:160,H:124,k:.44};PRO_DRAW.cat_ior=CATD.ior;
PRIEST_N.ior='Babalaô (sacerdote de Ifá)';CIVS.ior.un.priest='Babalaô';
{const A={skin:ISK,robe:IWH,trim:'#2a6a4a',foot:'#6a4a2a',
  head:x=>{gFace(x,{skin:ISK,hair:'#e8e6de',beard:1});fila(x,IWH)},
  staff:stf(x=>{x.strokeStyle='#5a3a18';x.lineWidth=1.6;x.beginPath();x.moveTo(0,4);x.lineTo(0,-10);x.stroke();for(let i=0;i<6;i++){ell(x,0,-10+i*1.8,1.6,.9);fst(x,i%2?'#2a6a4a':'#f2c84a',.3)}ell(x,0,-12,2.4,2);fst(x,'#f6f2e2',.4)})};
 const R0=robeParts(A.robe,A.trim);PRO_DEF.priest_ior={W:110,H:124,k:.4,vari:u=>u.working?'p':''};
 PRO_DRAW.priest_ior=(x,F,tc)=>egHum(x,F,tc,{skin:A.skin,kilt:[A.robe[0],A.robe[2]],thigh:[A.robe[0],A.robe[1],A.robe[2]],shin:[A.robe[1],A.robe[2]],foot:A.foot,belt:[A.trim,shade(A.trim,.6)],apron:R0.apron,
  chest:(x,y0)=>{R0.chest(x,y0);beads(x,-63+y0,.9,'#2a6a4a');beads(x,-60+y0,.85,'#f2c84a')},head:(x)=>A.head(x),arms:priestArms(A.robe,A.skin,A.staff)})}

// ---------- construções ----------
CIVSTY.ior={w:ILT,b:['#8a5a3a','#6a4026','#42260f'],tex:'plaster',roof:'ior',rc:ITH,awn:[IND[1],'#efe2c0']};
{const cR=civRoof;civRoof=function(x,P,civ,u0,u1,v0,v1,z,tc){const S=CIVSTY[civ];if(S&&S.roof==='ior'){gRoof(x,P,u0-.08,u1+.08,v0-.08,v1+.08,z,28,ITH,{});thatchLines(x,P,u0,u1,v0,v1,z);return}return cR(x,P,civ,u0,u1,v0,v1,z,tc)}}
// varanda com colunas entalhadas (estilo das colunas de palácio iorubás)
function carvedPosts(x,P,u0,u1,v,z,n,col){for(let i=0;i<n;i++){const u=u0+(u1-u0)*i/(n-1),a=P(u,v,0),b=P(u,v,z);limb(x,a,b,2.2,2,lg(x,a[0]-2,0,a[0]+2,0,['#a87a4a','#6a4426','#3a2410']),.6);
 for(let k=1;k<4;k++){const y=a[1]+(b[1]-a[1])*k/4;ell(x,a[0],y,2.8,1.2);fst(x,k%2?(col||IND[0]):'#e8dcc0',.3)}}}
function mudHouse(x,P,u0,u1,v0,v1,zw,tc,o){o=o||{};gBox(x,P,u0,u1,v0,v1,0,zw,o.white?IWH:ILT,'plaster');
 {const m=(u0+u1)/2,q=[P(m-.09,v1,0),P(m+.09,v1,0),P(m+.09,v1,zw*.7),P(m-.09,v1,zw*.7)];x.fillStyle='#2a160a';x.beginPath();x.moveTo(q[0][0],q[0][1]);for(const p of q)x.lineTo(p[0],p[1]);x.closePath();x.fill()}
 if(!o.white){x.strokeStyle='rgba(255,240,220,.35)';x.lineWidth=.8;const a=P(u0,v1,zw*.55),b=P(u1,v1,zw*.55);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
 civRoof(x,P,'ior',u0,u1,v0,v1,zw,tc);if(o.posts)carvedPosts(x,P,u0+.05,u1-.05,v1+.18,zw-2,o.posts)}
function compoundWall(x,P,r,h,gate){gBox(x,P,-r,r,-r,-r+.12,0,h,ILT,'plaster');gBox(x,P,-r,-r+.12,-r,r,0,h,ILT,'plaster');
 const g=gate||.28;gBox(x,P,-r,-g,r-.12,r,0,h,ILT,'plaster');gBox(x,P,g,r,r-.12,r,0,h,ILT,'plaster');gBox(x,P,r-.12,r,-r,r,0,h,ILT,'plaster')}
function potsAt(x,p){for(let i=0;i<3;i++){ell(x,p[0]-5+i*5,p[1]-3,2.8,3.2);fst(x,lg(x,p[0]-8,0,p[0]+8,0,['#d89a6a','#a05a34','#5a2a10']),.6)}}
function irokoTree(x,p,s){limb(x,[p[0],p[1]],[p[0],p[1]-34*s],5*s,3.4*s,lg(x,p[0]-5,0,p[0]+5,0,['#9a8a6a','#5a4a32']),.7);x.fillStyle='#f6f2e2';x.fillRect(p[0]-5*s,p[1]-12*s,10*s,3*s);
 for(const[ox,oy,r]of[[-11,-40,11],[11,-42,11],[0,-50,13],[-4,-36,8],[6,-34,8]])ell(x,p[0]+ox*s,p[1]+oy*s,r*s,r*s*.75),fst(x,rg(x,p[0]+ox*s-2,p[1]+oy*s-2,r*s,['#8ac060','#4a8a3a','#204a1c']),.6)}
function iorBld(x,type,cx,cy,s,tc){const P=gP(cx,cy);
 if(type==='tc'){gBox(x,P,-1.45,1.45,-1.45,1.45,0,2,['#8a5a3a','#6a4026','#42260f'],'stone');compoundWall(x,P,1.38,10,.3);mudHouse(x,P,-1.2,.35,-1.2,-.4,18,tc,{posts:5});mudHouse(x,P,.55,1.2,-1.2,.4,14,null);
  mudHouse(x,P,-1.2,-.5,-.1,1.15,14,null);gFlag(x,...P(-.4,-.8,46),tc,28);potsAt(x,P(.5,.8,0));return}
 if(type==='house'){gBox(x,P,-.72,.68,-.68,.64,0,2,['#8a5a3a','#6a4026','#42260f'],'stone');mudHouse(x,P,-.55,.5,-.45,.4,14,null,{posts:3});gFlag(x,...P(.6,-.55,0),tc,18);return}
 if(type==='store'){gBox(x,P,-.72,.68,-.68,.64,0,2,['#8a5a3a','#6a4026','#42260f'],'stone');rHouse(x,P,-.25,-.2,.32,14,14,null,{wall:ILT});rHouse(x,P,.3,.25,.28,12,12,null,{wall:ILT});sacks(x,P,.6,-.3);return}
 if(type==='farm'){const B=isoBox(x,cx,cy,s,s,1,'#8a6a3a','#5a4220','#6a4a28');for(let k=1;k<6;k++){const t=k/6;for(let j=1;j<7;j++){const q=j/7;const px=B.o[0]+(B.n[0]-B.o[0])*t+(B.s[0]-B.o[0])*q,py=B.o[1]+(B.n[1]-B.o[1])*t+(B.s[1]-B.o[1])*q;
   ell(x,px,py,4,2.2);fst(x,'#7a4a24',.4);x.strokeStyle='#4a8a3a';x.lineWidth=1;x.beginPath();x.moveTo(px,py-2);x.quadraticCurveTo(px-3,py-7,px-1,py-10);x.moveTo(px,py-2);x.quadraticCurveTo(px+3,py-6,px+2,py-9);x.stroke()}}flag(x,B.n[0],B.n[1],tc,22);return}
 if(type==='dock'){dockBld(x,'ior',cx,cy,s,tc);return}
 if(type==='barracks'){gBox(x,P,-1.25,1.2,-1.1,1.05,0,2,['#8a5a3a','#6a4026','#42260f'],'stone');mudHouse(x,P,-1.1,1.05,-.85,.35,17,tc,{posts:6});
  for(let i=0;i<4;i++){const p=P(-.9+i*.55,.9,0);iShield(x,p[0],p[1]-9,i%2?tc:'#8a3a1a',{r:6})}gFlag(x,...P(-1.2,1.05,0),tc,34);return}
 if(type==='temple'){gBox(x,P,-1.4,1.4,-1.4,1.4,0,2,IWH,'stone');compoundWall(x,P,1.32,9,.32);mudHouse(x,P,-1.0,.5,-1.05,-.2,18,null,{white:1,posts:5});
  irokoTree(x,P(.8,-.7,0),1.05);potsAt(x,P(-.3,.55,0));const c=P(.55,.6,0);for(let i=0;i<3;i++){const p=[c[0]-8+i*8,c[1]];limb(x,p,[p[0],p[1]-16],1,1,'#6a4426',.4);pth(x,[[p[0],p[1]-16],[p[0]+7,p[1]-14],[p[0]+6,p[1]-9],[p[0],p[1]-10]]);fst(x,i===1?'#f6f2e2':IND[0],.4)}
  gFlag(x,...P(1.3,-1.3,0),tc,30);return}
 if(type==='armory'){gBox(x,P,-.72,.68,-.68,.64,0,2,['#8a5a3a','#6a4026','#42260f'],'stone');for(const[u,v]of[[-.5,-.45],[.45,-.45],[-.5,.4],[.45,.4]]){const a=P(u,v,0),b=P(u,v,14);limb(x,a,b,1.8,1.6,CWD[1],.5)}
  civRoof(x,P,'ior',-.55,.5,-.5,.45,14,tc);const a=P(.05,.05,0);gPoly(x,[[a[0]-6,a[1]],[a[0]+6,a[1]],[a[0]+5,a[1]-6],[a[0]-5,a[1]-6]],'#3a3a40',.6);ell(x,a[0]-12,a[1]-2,4,2.4);fst(x,'#f07a2a',.5);
  for(let i=0;i<3;i++){ell(x,a[0]-12+i*2,a[1]-10-i*7,3+i,2+i);x.fillStyle='rgba(140,140,140,'+(.35-i*.09)+')';x.fill()}return}
 if(type==='tower'){gBox(x,P,-.5,.5,-.5,.5,0,40,ILT,'plaster');const w=P(0,.5,26);x.fillStyle='#2a160a';x.fillRect(w[0]-2,w[1]-6,4,7);rHouse(x,P,0,0,.55,0,20,null,{z0:40});const ap=P(0,0,60);gFlag(x,ap[0],ap[1],tc,12);return}
 if(type==='fortress'){gBox(x,P,-1.98,1.98,-1.98,1.98,0,2,['#8a5a3a','#6a4026','#42260f'],'stone');compoundWall(x,P,1.9,22,.36);for(const[u,v]of[[-1.75,-1.75],[1.75,-1.75],[-1.75,1.75],[1.75,1.75]])gBox(x,P,u-.22,u+.22,v-.22,v+.22,0,30,ILT,'plaster');
  mudHouse(x,P,-1.4,.6,-1.4,-.3,22,tc,{posts:6});mudHouse(x,P,.8,1.5,-1.4,.6,16,null);gFlag(x,...P(-.4,-.85,54),tc,30);return}
 if(type==='wonder'){gBox(x,P,-2.45,2.45,-2.45,2.45,0,2,['#8a5a3a','#6a4026','#42260f'],'stone');compoundWall(x,P,2.38,14,.4);
  mudHouse(x,P,-2.1,.9,-2.1,-1.0,26,tc,{posts:8});mudHouse(x,P,1.1,2.1,-2.1,.6,20,null,{posts:4});mudHouse(x,P,-2.1,-1.0,-.6,2.1,20,null,{white:1,posts:4});
  irokoTree(x,P(.6,.5,0),1.5);potsAt(x,P(-.4,1.2,0));gFlag(x,...P(-.6,-1.55,60),tc,40);gFlag(x,...P(2.3,2.3,0),tc,36);return}
 if(type==='hospital')return hospDraw(x,'ior',cx,cy,s,tc);
 if(NEWB[type])return newBld(x,type,'ior',cx,cy,s,tc);
 mudHouse(x,P,-.6,.6,-.6,.6,16,tc,{posts:3})}
{const bS=bldSpr;bldSpr=function(type,civ,team){if(civ!=='ior'||!BT[type]||BT[type].wall)return bS(type,civ,team);
 SPRA['b'+type+civ+team]='b_'+type+'_'+civ;const B=BT[type],s=B.s,W=s*TW+20,H=s*TH+150;
 return sprite('b'+type+civ+team,W,H,(x,w,h)=>{const cx=w/2,cy=h-10-s*TH/2,tc=TEAMC[team];
  {const A=isoPts(cx+5,cy+3,s*1.07,s*1.07),A2=isoPts(cx+2,cy+1.5,s*1.04,s*1.04),B2=isoPts(cx,cy,s*1.01,s*1.01);x.save();if('filter' in x)x.filter='blur(4px)';poly(x,'rgba(0,0,0,.22)',A.n,A.e,A.s,A.o);x.filter='blur(1.5px)';poly(x,'rgba(10,8,2,.28)',A2.n,A2.e,A2.s,A2.o);x.restore();x.filter='none';if(type!=='farm')poly(x,'rgba(20,14,6,.3)',B2.n,B2.e,B2.s,B2.o)}
  iorBld(x,type,cx,cy,s,tc)})}}
WSTY.ior={C:['#c47a4c','#9a5a34','#62361a'],h:20,cap:'round'};
PATIO_CIV.ior=[150,96,60];

// ---------- tabelas da civilização ----------
UNIQ.ior='oyocav';if(!BT.stable.trains.includes('oyocav'))BT.stable.trains.push('oyocav');
BT.stable.d='Treina batedores, cavalaria e a unidade única de cada povo (Hetairos, Carro Arqueiro, Cavaleiro Varegue, Guerreiro Ocelote, Yabusame, Elefante de Guerra, Carro de Guerra Celta e Cavalaria Real de Oyó).';
try{markMil()}catch(e){}
if(!CIVID.includes('ior'))CIVID.push('ior');
CIV_ACC.ior=['#c8582e','👑'];
CIV_ART.ior={ic:'👑',tag:'Cidades muradas, mercados e os orixás',bon:'Favor +10%, ouro +10%, muralhas +20% de vida'};
CIV_SPEC.ior={spec:'Favor dos orixás, mercados ricos e cidades muradas',bonus:{favor:1.1,gold:1.1,wallHp:1.2}};
CIVS.ior.spec=CIV_SPEC.ior.spec;CIVS.ior.bonus=Object.assign({},CIV_SPEC.ior.bonus);try{CIVS.ior.bonTxt=pasTxt(CIVS.ior.bonus)}catch(e){}
// a chave wallHp é registrada depois da checagem de carga; o bônus é reaplicado acima, então o aviso antigo não vale mais
try{for(let i=G_MOD_BAD.length-1;i>=0;i--)if(/ior: chave desconhecida "wallHp"/.test(G_MOD_BAD[i]))G_MOD_BAD.splice(i,1)}catch(e){}
{const cS=civScene;civScene=function(civ,cv){if(civ!=='ior')return cS(civ,cv);const W=320,H=200,d=2;cv.width=W*d;cv.height=H*d;const x=cv.getContext('2d');x.scale(d,d);x.lineCap='round';
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f0b070');g.addColorStop(.5,'#f6d8a0');g.addColorStop(1,'#e8d0a0');x.fillStyle=g;x.fillRect(0,0,W,H);
 const sg=x.createRadialGradient(80,52,0,80,52,70);sg.addColorStop(0,'rgba(255,240,200,.95)');sg.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=sg;x.fillRect(0,0,W,H);
 tHills(x,W,110,12,'#a08a5a',2.6);const gr=x.createLinearGradient(0,136,0,H);gr.addColorStop(0,'#b0904a');gr.addColorStop(1,'#7a5a2a');x.fillStyle=gr;x.beginPath();x.moveTo(0,144);x.quadraticCurveTo(W*.5,130,W,140);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill();
 irokoTree(x,[40,156],1.4);tBld(x,'tc','ior',232,178,.56);tUnit(x,'hero_ior',128,192,.85);tUnit(x,'inf_ior',80,196,.85,1);
 const v=x.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,6,2,.55)');x.fillStyle=v;x.fillRect(0,0,W,H)}}


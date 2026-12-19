// ================= Egípcios e Nórdicos: identidade completa =================
// Nomes das tropas, arte nova (Guerreiro Khopesh, Bigadeiro em carro de guerra, Arqueiro Nórdico com arco, Herói Berserker),
// paleta própria das construções novas (Estábulo, Oficina de Cerco, Mercado, Hospital) e chaves _egy/_nor no visualizador.
Object.assign(CIVS.egito.un,{vil:'Aldeão',scout:'Batedor',inf:'Guerreiro Khopesh',arc:'Arqueiro do Nilo',cav:'Bigadeiro',hero:'Herói Faraó',siege:'Aríete',elite:'Guarda Medjay',fboat:'Barco de Pesca'});
Object.assign(CIVS.nord.un,{vil:'Aldeão',scout:'Batedor',inf:'Guerreiro Huscarl',arc:'Arqueiro Nórdico',cav:'Cavalaria Jarl',hero:'Herói Berserker',siege:'Aríete',elite:'Hersir da Guarda',fboat:'Barco de Pesca'});

// ---------- Guerreiro Khopesh: escamas de bronze, escudo de couro e a espada curva egípcia ----------
function drawInfKhopesh(x,F,tc){
 egHum(x,F,tc,{skin:ESK,kilt:ELIN,foot:'#8a6a3a',
  apron:(x,y0)=>{pth(x,[[-4,-39+y0],[4,-39+y0],[7,-23+y0],[0,-21+y0],[-7,-23+y0]]);fst(x,lg(x,0,-39+y0,0,-21+y0,['#ffffff','#d8ccb0']),.7);x.fillStyle=ETQ;for(let i=0;i<3;i++)x.fillRect(-3.4,-35+i*4.4+y0,6.8,1.4);x.fillStyle='#c0392b';x.fillRect(-.8,-37+y0,1.6,14)},
  chest:(x,y0)=>{const P=[[-11,-56+y0],[11,-56+y0],[10,-41+y0],[-10,-41+y0]];pth(x,P);fst(x,lg(x,-11,-56+y0,11,-41+y0,['#e8c070','#b8863a','#6a4614']),1);
   x.save();pth(x,P);x.clip();for(let r=0;r<5;r++)for(let i=0;i<7;i++){const px=-11+i*3.4+(r%2)*1.7,py=-56+r*3.2+y0;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+1.7,py+3.6,px+3.4,py);x.strokeStyle='rgba(70,40,10,.55)';x.lineWidth=.5;x.stroke();x.fillStyle=(r+i)%5===0?ETQ:'rgba(255,236,170,.35)';x.fillRect(px+1.2,py+.6,1,.8)}x.restore();
   pth(x,[[-11,-43+y0],[11,-43+y0],[11,-40+y0],[-11,-40+y0]]);fst(x,'#c0392b',.6);usekh(x,0,-62+y0,6,[EGO,ETQ,'#c0392b',ETQ])},
  belt:['#2fb0a0','#146a5a'],
  front:(x,y0,at)=>eShield(x,-11,-47+y0+(at===1?-3:0),tc),
  head:(x)=>eFace(x,{band:'#c0392b'}),
  pose:(at,y0)=>at===1?{grip:[0,-82+y0],elb:[12,-76+y0],ang:-2.3}:at===2?{grip:[28,-48+y0],elb:[23,-55+y0],ang:.45}:{grip:[19,-42+y0],elb:[18,-50+y0],ang:-.9},
  weapon:(x)=>khopesh(x)})}

// ---------- Bigadeiro: carro de guerra leve (biga) puxado por dois cavalos ----------
function eWheel(x,cx,cy,r,rot,k){ell(x,cx,cy,r,r);x.strokeStyle=OL;x.lineWidth=3.6;x.stroke();x.strokeStyle=shade('#b8863a',k);x.lineWidth=2.2;x.stroke();
 x.strokeStyle=shade('#8a5a28',k);x.lineWidth=1.3;for(let i=0;i<6;i++){const a=rot+i*Math.PI/3;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*r*.92,cy+Math.sin(a)*r*.92);x.stroke()}
 ell(x,cx,cy,2.4,2.4);fst(x,lg(x,cx-2,cy-2,cx+2,cy+2,['#fff0b0','#e0b33a','#8a5a10']),.6)}
function drawBigaEgito(x,F,tc){const y0=-F.bob*.35,at=F.atk,rot=F.walk?F.ph*1.6:.3;
 eWheel(x,-24,-17+y0,10.5,rot+.4,.62);
 const F2=Object.assign({},F,{leg:F.leg2,leg2:F.leg});
 x.save();x.translate(24,-4);x.scale(.72,.72);gHorse(x,F2,tc,{H:['#8a5a3a','#5e3a22','#2e1a0e'],cloth:['#e85a4a','#c0392b','#6a140c']});x.restore();
 // varal e arreios
 x.strokeStyle=OL;x.lineWidth=3;x.beginPath();x.moveTo(-14,-24+y0);x.quadraticCurveTo(2,-26+y0,16,-30);x.stroke();x.strokeStyle='#a8743a';x.lineWidth=1.6;x.stroke();
 x.save();x.translate(14,0);x.scale(.76,.76);gHorse(x,F,tc,{H:['#efe6d6','#c4b8a4','#7a6e5e'],cloth:['#4adcc8',ETQ,'#146a5a']});x.restore();
 // condutor-guerreiro de pé na caixa
 x.save();x.translate(-27,0);gRider(x,F,tc,{skin:ESK,hx:0,hy:-36,torso:['#fbf6e8','#e0d4b8','#a8987a'],thigh:ELIN,
  back:(x,y0)=>{pth(x,[[-7,-62+y0],[3,-62+y0],[-3,-50+y0],[-15,-46+y0],[-17,-54+y0]]);fst(x,lg(x,-17,-62+y0,3,-46+y0,['#4a7ae0',EBL,'#0a2058']),1)},
  chest:(x,hip)=>{pth(x,[[hip[0]-8,hip[1]-21],[hip[0]+10,hip[1]-21],[hip[0]+9,hip[1]-6],[hip[0]-7,hip[1]-6]]);fst(x,lg(x,hip[0]-8,0,hip[0]+10,0,['#e8c070','#b8863a','#6a4614']),.9);
   x.strokeStyle=ETQ;x.lineWidth=1;for(let i=0;i<3;i++){x.beginPath();x.moveTo(hip[0]-7,hip[1]-18+i*4);x.lineTo(hip[0]+9,hip[1]-18+i*4);x.stroke()}usekh(x,hip[0]+1,hip[1]-21,4,[EGO,ETQ])},
  head:(x)=>{eFace(x,{wig:false});const kh=[[-7.6,4],[-8.6,-4],[-4.8,-10.2],[3,-10.6],[7.4,-6.6],[6.8,-3.6],[2,-5],[-2.6,-4.6],[-3.6,4]];pth(x,kh);fst(x,lg(x,-8,-10,7,4,['#4a7ae0',EBL,'#0a2058']),1);
   x.save();pth(x,kh);x.clip();x.fillStyle=EGO;for(let i=0;i<9;i++)x.fillRect(-9+i*2.2,-12,.7,16);x.restore();pth(x,[[-8,-3.8],[6.8,-5],[7,-3.4],[-7.6,-2.2]]);fst(x,EGO,.6)},
  arms:(x,hip,at,sk)=>{const sh=[hip[0]+7,hip[1]-20],el=at===1?[hip[0]+12,hip[1]-34]:at===2?[hip[0]+18,hip[1]-16]:[hip[0]+15,hip[1]-12],hd=at===1?[hip[0]+10,hip[1]-44]:at===2?[hip[0]+28,hip[1]-16]:[hip[0]+24,hip[1]-10];
   const ang=at===1?.3:at===2?.18:-.3;x.save();x.translate(hd[0],hd[1]);x.rotate(ang);eSpear(x);x.restore();
   limb(x,sh,el,4,3.6,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.6,4.4);fst(x,rg(x,sh[0],sh[1],5,[GBZ[0],GBZ[1],GBZ[2]]),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,ESK[0],.9);
   x.strokeStyle='#4a2a12';x.lineWidth=.7;x.beginPath();x.moveTo(sh[0]-2,sh[1]+6);x.quadraticCurveTo(27,-34,43,-44);x.stroke()}});x.restore();
 // caixa do carro: madeira curvada pintada em carmesim, com ouro e turquesa
 const box=[[-40,-40+y0],[-34,-44+y0],[-12,-44+y0],[-8,-38+y0],[-10,-22+y0],[-42,-22+y0]];pth(x,box);fst(x,lg(x,-42,-44+y0,-8,-22+y0,['#e8604a','#c0392b','#6a140c']),1.3);
 x.save();pth(x,box);x.clip();x.fillStyle=EGO;x.fillRect(-44,-41+y0,40,2.2);x.fillStyle=ETQ;x.fillRect(-44,-30+y0,40,1.8);x.fillStyle=EGO;x.fillRect(-44,-25+y0,40,1.2);
 x.strokeStyle='rgba(255,236,170,.75)';x.lineWidth=.8;x.beginPath();x.arc(-26,-34+y0,4.4,0,7);x.stroke();ell(x,-26,-34+y0,1.6,1.6);x.fillStyle=EGO;x.fill();x.restore();
 x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=1;x.beginPath();x.moveTo(-37,-42+y0);x.lineTo(-13,-42+y0);x.stroke();
 const qv=[[-12,-42+y0],[-7,-44+y0],[-5,-30+y0],[-9,-28+y0]];pth(x,qv);fst(x,lg(x,-12,0,-5,0,['#d8a860','#8a5a28']),.8);x.fillStyle=tc;x.fillRect(-11,-38+y0,5,1.4);
 eWheel(x,-26,-14+y0,12,rot,1)}

// ---------- Arqueiro Nórdico: gorro de pele, gibão acolchoado e arco de teixo ----------
function drawArcNordBow(x,F,tc){
 egHum(x,F,tc,{skin:NSK,kilt:['#7a5a3a','#4a3420'],thigh:['#6a5a44','#4a3e2e','#2a2218'],shin:['#c8b890','#7a6a4a'],foot:'#3a2410',
  legDeco:(x,h,kn,ft,k)=>{x.strokeStyle=shade('#5a4a30',k);x.lineWidth=.7;for(let i=0;i<4;i++){x.beginPath();x.moveTo(kn[0]-3.4,kn[1]+3+i*3);x.lineTo(kn[0]+3.4,kn[1]+5+i*3);x.stroke()}},
  back:(x,y0)=>{x.save();x.translate(-10,-56+y0);x.rotate(-.35);pth(x,[[-3,-2],[3,-2],[3,20],[-3,20]]);fst(x,lg(x,-3,0,3,0,['#6a4a2a','#9a7044','#4a3018']),1);x.fillStyle='#c0392b';x.fillRect(-3,4,6,1.4);
   for(let i=0;i<4;i++){x.strokeStyle='#5a3a1a';x.lineWidth=.8;x.beginPath();x.moveTo(-2+i*1.4,-2);x.lineTo(-2.4+i*1.6,-8);x.stroke();pth(x,[[-3.4+i*1.6,-8],[-2.4+i*1.6,-12],[-1.4+i*1.6,-8]]);fst(x,i%2?'#e8e0d0':'#5a5a60',.3)}x.restore()},
  chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-38+y0],[-10,-38+y0]]);fst(x,lg(x,-12,-62+y0,12,-38+y0,['#9a7a52','#6a5034','#3a2a18']),1.1);
   x.strokeStyle='rgba(30,20,8,.45)';x.lineWidth=.6;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-10,-56+i*4+y0);x.lineTo(10,-56+i*4+y0);x.stroke()}for(let i=0;i<3;i++){x.beginPath();x.moveTo(-6+i*6,-61+y0);x.lineTo(-6+i*6,-39+y0);x.stroke()}
   x.strokeStyle='#4a2c12';x.lineWidth=1.6;x.beginPath();x.moveTo(-10,-60+y0);x.lineTo(9,-41+y0);x.stroke();furEll(x,0,-61+y0,11,3.4,14,.3,0);fst(x,lg(x,0,-65+y0,0,-57+y0,['#a88a62','#5a4630']),.7)},
  belt:['#8a5a2a','#4a2c12'],
  head:(x)=>{nHead(x,{hair:'#b8762a'});const cap=[[-8,-1],[-8.6,-6],[-5,-11],[2,-12],[7,-8.6],[7.4,-4],[2,-5.4],[-3,-4.8]];pth(x,cap);fst(x,lg(x,-8,-12,7,-4,['#7a6a5a','#4a3e32']),1);furEll(x,-.4,-4.6,8.2,2.2,14,.3,0);fst(x,lg(x,0,-7,0,-2,['#d8c8a8','#9a8a6a']),.7)},
  arms:(x,y0,at,sk)=>gArcherArms(x,y0,at,sk,['#9a7a52','#6a5034','#3a2a18'])})}

// ---------- Herói Berserker: pele de urso, peito nu pintado e dois machados ----------
function drawHeroBerserker(x,F,tc){
 egHum(x,F,tc,{skin:NSK,kilt:['#6a4a2e','#3a2614'],thigh:['#5a4630','#3e3020','#221a10'],shin:['#8a6a48','#4a3420'],foot:'#2a1a0c',
  legDeco:(x,h,kn,ft,k)=>{x.strokeStyle=shade('#2a1a0c',k);x.lineWidth=.8;for(let i=0;i<4;i++){x.beginPath();x.moveTo(kn[0]-3.6,kn[1]+3+i*3);x.lineTo(kn[0]+3.6,kn[1]+5+i*3);x.stroke()}},
  back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*3:at?4:0;const P=[[-12,-66+y0],[8,-66+y0],[6,-40+y0],[-4-fl,-10],[-20-fl,-12],[-28-fl*1.3,-22],[-22,-50+y0]];pth(x,P);fst(x,lg(x,-28,-64+y0,4,-10,['#8a5e3a','#5e3e22','#2e1c0e']),1.2);
   x.save();pth(x,P);x.clip();x.strokeStyle='rgba(20,10,4,.35)';x.lineWidth=.7;for(let i=0;i<22;i++){const px=-26+h2(i,1,91)*32,py=-60+h2(i,2,91)*48+y0*.5;x.beginPath();x.moveTo(px,py);x.lineTo(px-1.4,py+4);x.stroke()}x.restore();
   furEll(x,-10-fl*.5,-14,11,3,12,.35,0);fst(x,'#4a2e18',.6)},
  apron:(x,y0)=>{pth(x,[[-5,-39+y0],[5,-39+y0],[8,-22+y0],[0,-20+y0],[-8,-22+y0]]);fst(x,lg(x,0,-39+y0,0,-20+y0,['#7a5a3a','#3e2a16']),.8);furEll(x,0,-22+y0,8,2.2,10,.35,0);fst(x,'#5a3e22',.6)},
  chest:(x,y0)=>{const P=[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-40+y0],[-10,-40+y0]];pth(x,P);fst(x,lg(x,-12,-62+y0,12,-40+y0,[NSK[0],NSK[1],NSK[2]]),1.1);
   x.strokeStyle='rgba(90,40,20,.5)';x.lineWidth=.8;x.beginPath();x.moveTo(0,-60+y0);x.lineTo(0,-44+y0);x.moveTo(-8,-52+y0);x.quadraticCurveTo(-3,-49+y0,0,-52+y0);x.quadraticCurveTo(3,-49+y0,8,-52+y0);x.moveTo(-6,-46+y0);x.lineTo(6,-46+y0);x.stroke();
   x.strokeStyle='rgba(40,70,150,.7)';x.lineWidth=1.1;x.beginPath();x.moveTo(-9,-57+y0);x.lineTo(-4,-50+y0);x.lineTo(-8,-44+y0);x.moveTo(9,-57+y0);x.lineTo(4,-50+y0);x.lineTo(8,-44+y0);x.stroke();
   x.strokeStyle='#4a2c12';x.lineWidth=2;x.beginPath();x.moveTo(-11,-60+y0);x.lineTo(9,-41+y0);x.stroke();ell(x,-1,-51+y0,1.6,1.6);fst(x,'#c8ccd4',.4);
   pth(x,[[-11,-42+y0],[11,-42+y0],[11,-38+y0],[-11,-38+y0]]);fst(x,lg(x,0,-42+y0,0,-38+y0,['#8a5a2a','#4a2c12']),.8)},
  belt:['#8a5a2a','#4a2c12'],
  front:(x,y0,at)=>{x.save();x.translate(-12,-44+y0+(at===1?-6:0));x.rotate(at===1?-2.1:-1.75);nAxe(x,false);x.restore();ell(x,-12,-44+y0+(at===1?-6:0),2.8,2.6);fst(x,NSK[0],.8)},
  head:(x)=>{nHead(x,{hair:'#a8381a'});x.fillStyle='rgba(30,60,140,.55)';x.fillRect(1.4,-2.6,5.4,1.2);
   const hd=[[-9,4],[-10,-4],[-7,-10.6],[-1,-13],[5,-12],[9,-8.6],[9.4,-5],[4,-6.2],[-2,-5.6],[-4,4]];pth(x,hd);fst(x,lg(x,-10,-13,9,4,['#8a5e3a','#5e3e22','#2e1c0e']),1.1);
   for(const[ex,ey]of[[-6,-11.6],[3.4,-13]]){ell(x,ex,ey,2.4,2.2);fst(x,'#5e3e22',.8);ell(x,ex,ey,1.1,1);x.fillStyle='#2e1c0e';x.fill()}
   pth(x,[[6,-9.4],[12,-8],[13.4,-5.6],[9.6,-4.4],[6.4,-5.6]]);fst(x,lg(x,6,-9,13,-4,['#7a5232','#3e2a16']),.8);ell(x,13,-6.4,1,.8);x.fillStyle='#120a04';x.fill();ell(x,8.4,-8.8,.6,.6);x.fill();
   x.fillStyle='#f4ecd8';for(let i=0;i<3;i++){x.beginPath();x.moveTo(7+i*2,-4.6);x.lineTo(8+i*2,-2.8);x.lineTo(9+i*2,-4.6);x.fill()}},
  pose:(at,y0)=>at===1?{grip:[2,-86+y0],elb:[12,-78+y0],ang:-2.6}:at===2?{grip:[28,-46+y0],elb:[23,-54+y0],ang:.6}:{grip:[19,-40+y0],elb:[18,-49+y0],ang:-1.2},
  weapon:(x)=>nAxe(x,false)})}

PRO_DRAW.inf_egito=drawInfKhopesh;PRO_DRAW.cav_egito=drawBigaEgito;PRO_DRAW.arc_nord=drawArcNordBow;PRO_DRAW.hero_nord=drawHeroBerserker;
PRO_DEF.cav_egito=Object.assign({},PRO_DEF.cav_egito,{W:150,H:130});
// limpa quadros que tenham sido gerados com a arte antiga (telas de título, prévias)
function clearProKeys(re){for(const k in PRO)if(re.test(k))delete PRO[k];for(const k in UPREV)if(re.test(k))delete UPREV[k];if(typeof PF!=='undefined'){for(const k in PF.any)if(re.test(k))delete PF.any[k]}}
clearProKeys(/^(inf_egito|cav_egito|arc_nord|hero_nord)/);

// ---------- construções novas com a cara de cada povo ----------
// Egípcios: arenito e calcário, cobertura plana de arenito com friso dourado, toldos carmesim/turquesa.
// Nórdicos: madeira escura, telhado de colmo, base de pedra rústica.
Object.assign(CIVSTY.egito,{w:['#f2dcaa','#d8bc80','#a88c58'],b:['#e4ca94','#c8a868','#98784a'],rc:['#ecd29c','#c8a868','#94744a'],awn:['#c0392b','#2fb0a0']});
Object.assign(CIVSTY.nord,{w:['#8a6440','#5e4228','#3a2614'],b:['#8c867a','#6a6458','#46423a'],rc:['#d4ae62','#a0803e','#5e4a1e'],awn:['#2a5a8a','#e8dcc0']});
for(const k in SPR)if(/^b(stable|siegews|market|hospital)(egito|nord)/.test(k))delete SPR[k];

// ---------- chaves _egy e _nor no visualizador/exportador (e PNGs com esses nomes substituem a arte) ----------
const KALIAS=k=>typeof k!=='string'?k:k.replace(/_egito$/,'_egy').replace(/_nord$/,'_nor').replace(/^u_siege_(egy|nor)$/,'u_ram_$1').replace(/^u_fboat_(egy|nor)$/,'u_fish_$1');
const smGetCore=SM.get.bind(SM);SM.get=function(k){const a=smGetCore(k);if(a||!k)return a;const b=KALIAS(k);return b!==k?smGetCore(b):null};
const artKeysCore=artKeys;artKeys=function(){return artKeysCore().map(e=>{const k=KALIAS(e.k);return k===e.k?e:Object.assign({},e,{k})})};


// ================= Pente fino de desempenho: névoa, caminhos, desenho, laço principal e limpeza =================
// 1) Laço principal com acumulador de tempo real: quedas de FPS não deixam o jogo em câmera lenta (a simulação
//    alcança o relógio em passos de 50 ms; se a máquina não der conta, descarta o atraso em vez de acumular).
// 2) Névoa: só recalcula quando a visão realmente mudou (posições/alcance das unidades e construções), com
//    buffers reaproveitados e intervalo maior no celular.
// 3) Caminhos: A* com memória reaproveitada (sem gerar ~300 KB de lixo por busca), orçamento de tempo por quadro
//    e caminho compartilhado por tropas que saem juntas para o mesmo destino.
// 4) Desenho: versões reduzidas (mipmaps) dos quadros grandes — desenhar um quadro de 390 px encolhido para 50 px
//    custava caro em cada unidade, árvore e construção; brilhos da água só na tela; limites de efeitos no celular.
const PERF2={budgetMs:IS_MOB?2.5:4,fogEvery:IS_MOB?.34:.25,mipBudget:IS_MOB?2:3.5,mipLeft:0,pathLeft:0,pathDone:0,faBudget:IS_MOB?3:5,faLeft:0,simMax:.25,stepMax:.05,lagT:0,dropped:0};

// ---------- 1) laço sem câmera lenta ----------
let SIMACC=0;
loop=function(now){const raw=Math.max(0,(now-(last||now))/1000);last=now;const dt=Math.min(.05,raw);PERF2.mipLeft=PERF2.mipBudget;PERF2.pathLeft=PERF2.budgetMs;PERF2.pathDone=0;PERF2.faLeft=PERF2.faBudget;PERF2.frameT=performance.now();
 if(G){if(!paused&&!G.over){SIMACC+=Math.min(raw,PERF2.simMax)*speed;const t0=performance.now();let n=0;
   if(typeof FIXS!=='undefined'&&FIXS.on){const fs=fixDt();while(SIMACC>=fs){fixPre();update(fs);SIMACC-=fs;n++;if(G.over)break;if(performance.now()-t0>(IS_MOB?28:36)&&SIMACC>0){PERF2.dropped+=SIMACC;SIMACC=0;break}}FIXS.a=SIMACC/fs;FIXS.n=n}else{while(SIMACC>=1e-4){const s=Math.min(PERF2.stepMax,SIMACC);update(s);SIMACC-=s;n++;if(G.over)break;if(performance.now()-t0>(IS_MOB?28:36)&&SIMACC>0){PERF2.dropped+=SIMACC;SIMACC=0;break}}if(typeof FIXS!=='undefined')FIXS.a=1}}
  else SIMACC=0;
  const pan=600*dt/CAM.z;let mx=edge.x,my=edge.y;if(keys.has('a')||keys.has('arrowleft'))mx=-1;if(keys.has('d')||keys.has('arrowright'))mx=1;if(keys.has('w')||keys.has('arrowup'))my=-1;if(keys.has('s')||keys.has('arrowdown'))my=1;CAM.x+=mx*pan;CAM.y+=my*pan;
  camClampMap();
  render();uiT-=dt;if(uiT<=0){uiT=.25;renderTop();renderMini();mskUi();if(Math.floor(G.t)!==G.lastPwT){G.lastPwT=Math.floor(G.t);if(Object.keys(G.P[ME].acd).length)renderPowers()}sel=sel.filter(e=>!e.dead&&!e.hidden&&(e.s?G.blds.includes(e):true));if(selRes&&!G.res.includes(selRes))selRes=null;if(sel.length||selRes)refreshPanelLight()}}
 perfWatch();requestAnimationFrame(loop)};

// ---------- 2) névoa de guerra com marcação suja ----------
let FOGSIG=-1,FOGT=new Float32Array(N*N);
function fogSig(){let h=G.over?7:1;for(const u of G.units){if(u.team!==ME||u.dead||u.hidden)continue;h=(Math.imul(h,31)+((u.x|0)*N+(u.y|0))*16+(UT[u.type].sight|0))|0}
 for(const b of G.blds)if(b.team===ME)h=(Math.imul(h,37)+b.id*8+(BT[b.type].sight|0))|0;if(G.reveal&&G.reveal.t>G.t)h=(Math.imul(h,41)+(G.reveal.x|0)*N+(G.reveal.y|0))|0;return h}
function blurFast(A,passes){const T=FOGT;for(let p=0;p<passes;p++){for(let y=0;y<N;y++){const r=y*N;for(let x=0;x<N;x++){const i=r+x;if(x===0)T[i]=(A[i]+A[i+1])/2;else if(x===N-1)T[i]=(A[i-1]+A[i])/2;else T[i]=(A[i-1]+A[i]+A[i+1])/3}}
  for(let y=0;y<N;y++){const r=y*N;for(let x=0;x<N;x++){const i=r+x;if(y===0)A[i]=(T[i]+T[i+N])/2;else if(y===N-1)A[i]=(T[i-N]+T[i])/2;else A[i]=(T[i-N]+T[i]+T[i+N])/3}}}}
updateFog=function(force){if(!G)return;const sig=fogSig();if(!force&&sig===FOGSIG&&FOG)return;FOGSIG=sig;const v=G.vis,E=G.exp;
 for(let i=0;i<v.length;i++)if(v[i]===2)v[i]=1;
 const mark=(x,y,r)=>{const r2=r*r,y0=Math.max(0,Math.floor(y-r)),y1=Math.min(N-1,Math.ceil(y+r)),x0=Math.max(0,Math.floor(x-r)),x1=Math.min(N-1,Math.ceil(x+r));for(let yy=y0;yy<=y1;yy++){const dy=(yy+.5-y)**2,row=yy*N;for(let xx=x0;xx<=x1;xx++){if((xx+.5-x)**2+dy<=r2){v[row+xx]=2;E[row+xx]=1}}}};
 for(const u of G.units)if(u.team===ME&&!u.dead&&!u.hidden)mark(u.x,u.y,sightOf(u));
 for(const b of G.blds)if(b.team===ME)mark(b.x,b.y,BT[b.type].sight+b.s/2);
 if(G.reveal&&G.reveal.t>G.t)mark(G.reveal.x,G.reveal.y,12);
 if(G.over)for(let i=0;i<v.length;i++){v[i]=2;E[i]=1}
 if(!FOG){FOG=document.createElement('canvas');FOG.width=N;FOG.height=N;FOGD=FOG.getContext('2d').createImageData(N,N)}
 if(!FOGA||FOGA.length!==N*N)FOGA=new Float32Array(N*N);for(let i=0;i<N*N;i++)FOGA[i]=v[i]===2?0:E[i]?132:255;blurFast(FOGA,2);
 const d=FOGD.data;for(let i=0,j=0;i<N*N;i++,j+=4){d[j]=10;d[j+1]=8;d[j+2]=14;d[j+3]=v[i]===2?Math.min(FOGA[i],70):FOGA[i]}FOG.getContext('2d').putImageData(FOGD,0,0);if(typeof MMEXT!=='undefined')MMEXT=-9};
const updateMaps=update;update=function(dt){const nw=performance.now();if(nw-(PERF2.frameT||0)>20){PERF2.frameT=nw;PERF2.pathLeft=PERF2.budgetMs;PERF2.faLeft=Math.max(PERF2.faLeft,PERF2.faBudget*.5)}G.lastFog=G.t+1e6;updateMaps(dt);if(G.t-(G.fogT||0)>PERF2.fogEvery){G.fogT=G.t;updateFog()}};

// ---------- 3) caminhos: memória reaproveitada, orçamento por quadro e caminho de grupo ----------
const PFB={gs:new Float32Array(N*N),from:new Int32Array(N*N),f:new Float32Array(N*N),st:new Uint32Array(N*N),cl:new Uint32Array(N*N),gen:0,H:new Int32Array(N*N*8),cache:new Map()};
// destino dentro de água/montanha/mata fechada: aponta para o ponto livre mais próximo (antes a busca varria o mapa inteiro)
function snapGoal(blk,tx,ty){const cx=clamp(tx|0,0,N-1),cy=clamp(ty|0,0,N-1);if(!blk[cy*N+cx])return null;for(let r=1;r<=12;r++){let best=null,bd=1e9;for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){if(Math.max(Math.abs(x-cx),Math.abs(y-cy))!==r||x<0||y<0||x>=N||y>=N||blk[y*N+x])continue;const d=hyp(x+.5-tx,y+.5-ty);if(d<bd){bd=d;best=[x+.5,y+.5]}}if(best)return best}return null}
// regiões conectadas (terra e água), refeitas no máximo a cada 2 s: destino fora da região da tropa vira o ponto alcançável mais próximo
const PCOMP={l:null,n:null,lt:-9,nt:-9,g:null};
function compOf(nav){if(PCOMP.g!==G){PCOMP.g=G;PCOMP.lt=PCOMP.nt=-9}const k=nav?'n':'l',kt=nav?'nt':'lt';if(PCOMP[k]&&G.t-PCOMP[kt]<2&&G.t>=PCOMP[kt])return PCOMP[k];
 const blk=nav?G.map.wblock:G.map.block,lab=PCOMP[k]&&PCOMP[k].length===N*N?PCOMP[k]:new Int32Array(N*N);lab.fill(-1);const st=new Int32Array(N*N);let c=0;
 for(let i=0;i<N*N;i++){if(blk[i]||lab[i]>=0)continue;let sp=0;st[sp++]=i;lab[i]=c;while(sp){const q=st[--sp],x=q%N,y=(q/N)|0;if(x>0&&!blk[q-1]&&lab[q-1]<0){lab[q-1]=c;st[sp++]=q-1}if(x<N-1&&!blk[q+1]&&lab[q+1]<0){lab[q+1]=c;st[sp++]=q+1}if(y>0&&!blk[q-N]&&lab[q-N]<0){lab[q-N]=c;st[sp++]=q-N}if(y<N-1&&!blk[q+N]&&lab[q+N]<0){lab[q+N]=c;st[sp++]=q+N}}c++}
 PCOMP[k]=lab;PCOMP[kt]=G.t;return lab}
function snapToComp(lab,cid,tx,ty){const cx=clamp(tx|0,0,N-1),cy=clamp(ty|0,0,N-1);for(let r=1;r<=26;r++){let best=null,bd=1e9;for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){if(Math.max(Math.abs(x-cx),Math.abs(y-cy))!==r||x<0||y<0||x>=N||y>=N||lab[y*N+x]!==cid)continue;const d=hyp(x+.5-tx,y+.5-ty);if(d<bd){bd=d;best=[x+.5,y+.5]}}if(best)return best}return null}
findPath=function(sx,sy,tx,ty,reach,nav){sx=clamp(sx|0,0,N-1);sy=clamp(sy|0,0,N-1);const gi=clamp(ty|0,0,N-1)*N+clamp(tx|0,0,N-1);if(!(reach>=1)||!(G.bldAt[gi]||G.resAt[gi])){const sn=snapGoal(nav?G.map.wblock:G.map.block,tx,ty);if(sn){tx=sn[0];ty=sn[1]}
  const lab=compOf(nav),cs=lab[clamp(sy|0,0,N-1)*N+clamp(sx|0,0,N-1)],cg=lab[clamp(ty|0,0,N-1)*N+clamp(tx|0,0,N-1)];if(cs>=0&&cg!==cs){const s2=snapToComp(lab,cs,tx,ty);if(s2){tx=s2[0];ty=s2[1]}}}let stale=0;const W=hyp(tx-sx,ty-sy)>36?1.45:1.05;
 if(++PFB.gen>4e9){PFB.gen=1;PFB.st.fill(0);PFB.cl.fill(0)}const gen=PFB.gen,gs=PFB.gs,from=PFB.from,f=PFB.f,st=PFB.st,cl=PFB.cl,H=PFB.H;
 const blk=nav?G.map.wblock:G.map.block,start=sy*N+sx;st[start]=gen;gs[start]=0;from[start]=-1;
 const hh=i=>{const x=i%N,y=(i/N)|0;return hyp(x+.5-tx,y+.5-ty)};let hn=0;
 const push=i=>{if(hn>=H.length)return;H[hn]=i;let k=hn++;while(k>0){const p=(k-1)>>1;if(f[H[p]]<=f[H[k]])break;const t=H[p];H[p]=H[k];H[k]=t;k=p}};
 const pop=()=>{const top=H[0];hn--;if(hn>0){H[0]=H[hn];let k=0;for(;;){const l=2*k+1,r=l+1;let m=k;if(l<hn&&f[H[l]]<f[H[m]])m=l;if(r<hn&&f[H[r]]<f[H[m]])m=r;if(m===k)break;const t=H[m];H[m]=H[k];H[k]=t;k=m}}return top};
 f[start]=hh(start);push(start);let best=start,bh=hh(start),it=0;
 const build=i=>{const p=[];while(i!==-1&&i!==start){p.push({x:i%N+.5,y:((i/N)|0)+.5});i=from[i]}p.reverse();return p};
 while(hn&&it<22000){it++;const cur=pop();if(cl[cur]===gen)continue;cl[cur]=gen;const ch=hh(cur);if(ch<bh-.01){bh=ch;best=cur;stale=0}else if(++stale>9000&&it>12000)break;if(ch<=reach+.71)return build(cur);
  const cx=cur%N,cy=(cur/N)|0,gc=gs[cur];
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const ni=ny*N+nx;if(cl[ni]===gen||blk[ni])continue;if(dx&&dy&&(blk[cy*N+nx]||blk[ny*N+cx]))continue;
   const ng=gc+(dx&&dy?1.414:1);if(st[ni]!==gen||ng<gs[ni]){st[ni]=gen;gs[ni]=ng;from[ni]=cur;f[ni]=ng+hh(ni)*W;push(ni)}}}
 return build(best)};
processPaths=function(){const t0=performance.now();let n=0;const C=PFB.cache;
 while(G.pq.length&&n<12){if(n>0&&PERF2.pathLeft-(performance.now()-t0)<=0)break;const u=G.pq.shift();if(u.dead||!u.needPath||!u.goal)continue;u.needPath=false;
  const g=u.goal;const nav=u.cls==='boat';if(hyp(g.x-u.x,g.y-u.y)<1.5&&!blockedLine(u.x,u.y,g.x,g.y,nav)){u.path=[];u.pi=0;continue}
  // tropas que partem juntas (até ~3 tiles umas das outras) para o mesmo destino reaproveitam o caminho calculado
  const key=(nav?'n':'l')+((g.x*2)|0)+','+((g.y*2)|0)+','+((g.reach||0)*4|0)+'|'+((u.x/3)|0)+','+((u.y/3)|0);const hit=C.get(key);
  if(hit&&G.t-hit.t<1.5&&hit.p.length&&!blockedLine(u.x,u.y,hit.p[0].x,hit.p[0].y,nav)){u.path=hit.p.map(q=>({x:q.x,y:q.y}));u.pi=0;continue}
  n++;u.path=findPath(u.x,u.y,g.x,g.y,g.reach,nav);u.pi=0;C.set(key,{t:G.t,p:u.path.map(q=>({x:q.x,y:q.y}))});if(C.size>220){for(const[k,v]of C)if(G.t-v.t>1.5)C.delete(k);if(C.size>220)C.clear()}PERF2.pathDone++}PERF2.pathLeft-=performance.now()-t0};

// ---------- 4) desenho: mipmaps automáticos para quadros grandes desenhados pequenos ----------
const MIPS=new WeakMap(),DI0=CanvasRenderingContext2D.prototype.drawImage;
function mipLevel(img,lv){let m=MIPS.get(img);if(!m){m={};MIPS.set(img,m)}if(m[lv])return m[lv];if(PERF2.mipLeft<=0)return null;const t0=performance.now();
 const src=lv===2?img:(mipLevel(img,lv/2)||null);if(!src)return null;const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width/lv));c.height=Math.max(1,Math.round(img.height/lv));const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';DI0.call(x,src,0,0,c.width,c.height);PERF2.mipLeft-=performance.now()-t0+.05;return m[lv]=c}
X.drawImage=function(img,a,b,c,d){if(arguments.length===5&&img&&img.width>72&&img.getContext&&c>0){const T=this.getTransform(),sc=Math.hypot(T.a,T.b),ratio=img.width/(c*sc);
  if(ratio>=2){const lv=ratio>=8?8:ratio>=4?4:2;const m=mipLevel(img,lv);if(m)return DI0.call(this,m,a,b,c,d)}}
 return DI0.apply(this,arguments)};
// quadros dos animais criados aos poucos: ao revelar uma região nova, poses inéditas não travam o quadro
{const faPFCore=faPF,FAQ=[],FAQS=new Set();
 faPF=function(type,f,v){const key=type+'|'+f+'|'+v;if(FA_C[key])return FA_C[key];
  if(PERF2.faLeft<=0){const alt=FA_C[type+'|i|']||FA_C[type+'|i|'+v]||Object.keys(FA_C).find(k=>k.startsWith(type+'|'));if(alt){if(!FAQS.has(key)){FAQS.add(key);FAQ.push([type,f,v])}return typeof alt==='string'?FA_C[alt]:alt}}
  const t0=performance.now();const r=faPFCore(type,f,v);PERF2.faLeft-=performance.now()-t0;return r};
 const renderFa=render;render=function(){renderFa();let n=0;while(FAQ.length&&PERF2.faLeft>0&&n<3){const[t,f,v]=FAQ.shift();FAQS.delete(t+'|'+f+'|'+v);const t0=performance.now();faPFCore(t,f,v);PERF2.faLeft-=performance.now()-t0;n++}}}
// brilhos da água: apenas os que estão na tela (antes percorria e desenhava todos a cada quadro)
{const sparkAll=new WeakMap();let SPK=null;
 const renderSpark=render;render=function(){if(!G||!G.map||!G.map.spark)return renderSpark();const all=G.map.spark;
  const tl=toWorld(-40,-40),br=toWorld(vw+40,vh+40),tr=toWorld(vw+40,-40),bl=toWorld(-40,vh+40);const minS=Math.min(tl.x+tl.y,tr.x+tr.y)-1,maxS=Math.max(br.x+br.y,bl.x+bl.y)+1,minD=Math.min(tl.x-tl.y,bl.x-bl.y)-1,maxD=Math.max(tr.x-tr.y,br.x-br.y)+1;
  SPK=SPK||[];SPK.length=0;for(const s of all){const S=s.x+s.y,D=s.x-s.y;if(S>=minS&&S<=maxS&&D>=minD&&D<=maxD)SPK.push(s)}G.map.spark=SPK;try{return renderSpark()}finally{G.map.spark=all}}}

// ---------- limites de efeitos por plataforma e limpeza de listas em partidas longas ----------
if(IS_MOB){PERF.partsMax=150;PERF.fxMax=70;PERF.projMax=160}
const perfCleanMaps=perfClean;perfClean=function(){const due=G&&G.t-PERF.cleanT>=1;perfCleanMaps();if(!due)return;
 if(G.proj.length>PERF.projMax)G.proj.splice(0,G.proj.length-PERF.projMax);
 if(G.msgs&&G.msgs.length>40)G.msgs.splice(0,G.msgs.length-40);
 if(G.pq.length)G.pq=G.pq.filter(u=>!u.dead&&u.needPath);
 if(G.corpses.length>160)G.corpses.splice(0,G.corpses.length-160);
 if(typeof VIS!=='undefined'&&VIS.sparks&&VIS.sparks.length>90)VIS.sparks.splice(0,VIS.sparks.length-90)};
const startGamePerf=startGame;startGame=function(...a){SIMACC=0;FOGSIG=-1;PFB.cache.clear();PERF2.dropped=0;return startGamePerf(...a)};



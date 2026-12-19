// ================= Tela inicial épica =================
const TITLE_CSS=`
#title{background:#0a0704;padding:0;place-items:start center;overflow:auto}
#tBg{position:fixed;inset:0;width:100%;height:100%;display:block;z-index:0;pointer-events:none}
#title .tbox{position:relative;z-index:1;width:min(1120px,100%);padding:clamp(10px,2.4vw,26px) clamp(8px,2vw,22px) 0;display:flex;flex-direction:column;gap:clamp(8px,1.6vw,16px)}
.thead{text-align:center;padding:clamp(10px,3vh,34px) 8px 4px;position:relative}
.temb{width:clamp(54px,8vw,84px);height:clamp(54px,8vw,84px);margin:0 auto 6px;filter:drop-shadow(0 0 14px rgba(255,190,80,.55))}
.ttl{margin:0;font:900 clamp(38px,8.4vw,92px)/1 Cinzel,serif;letter-spacing:.06em;text-transform:uppercase;background:linear-gradient(100deg,#8a5a18 0%,#f6d98a 22%,#fff4c8 32%,#e2b04a 46%,#9a6a1e 60%,#f0cc6a 78%,#fff0b8 88%,#b07a22 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 #2a1806) drop-shadow(0 0 18px rgba(255,196,90,.45));animation:tShine 7s ease-in-out infinite}
@keyframes tShine{0%,100%{background-position:0% 0}50%{background-position:100% 0}}
.tdiv{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px auto 6px;width:min(520px,90%)}
.tdiv i{flex:1;height:2px;background:linear-gradient(90deg,transparent,#c9a24a,transparent)}.tdiv b{width:10px;height:10px;transform:rotate(45deg);background:#e8c060;box-shadow:0 0 10px #ffcf6a}
.tsub{margin:0;color:#f2e3b0;font:700 clamp(13px,1.8vw,17px) 'Alegreya Sans',sans-serif;letter-spacing:.04em;text-shadow:0 2px 6px #000}
.tart{margin-top:10px;background:rgba(20,13,6,.7)!important;color:#f2e3b0!important;border:1px solid #c9a24a!important;border-radius:8px;padding:4px 12px;min-height:30px}
.tpanel{position:relative;background:linear-gradient(180deg,rgba(28,19,10,.86),rgba(12,8,4,.92));border:2px solid #b8893a;border-radius:14px;padding:clamp(10px,2vw,22px) clamp(10px,2vw,22px) 0;box-shadow:0 24px 70px rgba(0,0,0,.75),inset 0 0 0 1px rgba(255,226,160,.12),inset 0 0 60px rgba(0,0,0,.55);color:#f2e3b0;backdrop-filter:blur(3px)}
.tpanel::before{content:'';position:absolute;inset:6px;border:1px solid rgba(232,184,58,.28);border-radius:10px;pointer-events:none}
.tpanel .cn{position:absolute;width:16px;height:16px;transform:rotate(45deg);background:linear-gradient(135deg,#fff0b0,#c9952e 55%,#6a4410);border:1px solid #3a2408;box-shadow:0 0 10px rgba(255,200,90,.5)}
.tpanel .cn.a{left:-9px;top:-9px}.tpanel .cn.b{right:-9px;top:-9px}.tpanel .cn.c{left:-9px;bottom:-9px}.tpanel .cn.d{right:-9px;bottom:-9px}
.tsec{display:flex;align-items:center;gap:10px;margin:14px 0 8px;font:900 clamp(15px,1.8vw,19px) Cinzel,serif;color:#f0cc6a;letter-spacing:.05em;text-shadow:0 2px 0 #000}
.tsec:first-of-type{margin-top:2px}.tsec span{display:inline-grid;place-items:center;min-width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff0b0,#c9952e 60%,#6a4410);color:#2a1806;font-size:13px;border:1px solid #3a2408}
.tsec::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(201,162,74,.7),transparent)}
#title .tcivs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(8px,1.4vw,14px)}
#title .tciv{position:relative;padding:0;border:2px solid #6a4a22;border-radius:12px;overflow:hidden;background:#140d06;color:#f2e3b0;cursor:pointer;text-align:left;transition:transform .22s ease,box-shadow .22s ease,border-color .22s;box-shadow:0 6px 16px rgba(0,0,0,.5)}
#title .tciv:hover{transform:translateY(-3px);border-color:#c9a24a}
#title .tciv.on{transform:translateY(-6px);border-color:#ffd67a;box-shadow:0 0 0 2px rgba(255,214,122,.35),0 0 26px rgba(255,190,80,.55),0 14px 28px rgba(0,0,0,.6)}
#title .tciv canvas{display:block;width:100%;aspect-ratio:16/10;height:auto}
#title .tciv .cinfo{padding:8px 10px 10px;background:linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.55));border-top:1px solid rgba(201,162,74,.4)}
#title .tciv b{display:block;font:900 clamp(15px,1.7vw,19px) Cinzel,serif;color:#ffe2a0;letter-spacing:.04em}
#title .tciv i{display:block;font:700 12.5px 'Alegreya Sans',sans-serif;color:#d8c08a;margin-top:2px;line-height:1.25}
#title .tciv .ccheck{position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#fff3c0,#e0a83a 60%,#7a4c10);color:#2a1806;font-weight:900;border:1px solid #3a2408;opacity:0;transform:scale(.6);transition:.2s}
#title .tciv.on .ccheck{opacity:1;transform:scale(1)}
.tsum{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;margin-top:12px;padding:10px 14px;border:1px solid rgba(201,162,74,.45);border-radius:10px;background:linear-gradient(90deg,rgba(201,162,74,.14),rgba(0,0,0,.25))}
.tsum .sic{font-size:34px;filter:drop-shadow(0 0 8px rgba(255,200,90,.5))}.tsum b{font:900 17px Cinzel,serif;color:#ffe2a0}.tsum p{margin:2px 0;font-size:14px;color:#e8d6a8}.tsum .bon{color:#9fe0a0;font-weight:800}
#title .civ:not(.tciv){border:1px solid #6a4a22;border-radius:10px;background:rgba(255,240,200,.05);color:#f2e3b0;padding:10px}
#title .civ:not(.tciv):hover{border-color:#c9a24a;background:rgba(255,230,170,.1)}
#title .civ:not(.tciv).on{border-color:#ffd67a;background:rgba(255,214,122,.14);box-shadow:0 0 0 2px rgba(255,214,122,.25),0 0 18px rgba(255,190,80,.25)}
#title .civ:not(.tciv) b{color:#ffe2a0}#title .civ:not(.tciv) small b{display:inline;font:800 inherit 'Alegreya Sans',sans-serif;font-size:inherit;color:#f0cc6a}#title .civ:not(.tciv) small{color:#d8c8a0}
#title .mrow>b{color:#f0cc6a}
#title .seg button{border:1px solid #8a6a3a;background:rgba(255,240,200,.06);color:#f2e3b0}#title .seg button.on{background:linear-gradient(#e8c060,#a8761e);color:#2a1806;border-color:#ffe2a0}
#title .seg{flex-wrap:wrap}
.tgrid2{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px}
.tstart{position:sticky;bottom:0;z-index:3;margin:16px calc(-1*clamp(10px,2vw,22px)) 0;padding:12px clamp(10px,2vw,22px) calc(12px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:12px 18px;flex-wrap:wrap;background:linear-gradient(180deg,#160e06,#0c0703 40%);box-shadow:0 -10px 24px rgba(0,0,0,.55);border-top:1px solid rgba(201,162,74,.5);border-radius:0 0 12px 12px}
.tstart .tsec{margin:0 0 6px}.tstart>div{flex:1 1 260px}
#title .tgo{position:relative;overflow:hidden;flex:0 1 auto;min-height:58px;min-width:min(320px,100%);padding:0 34px;border:2px solid #ffe2a0;border-radius:12px;background:linear-gradient(180deg,#e04a30,#9a2414 60%,#6a160a);color:#fff6dc;font:900 clamp(18px,2.2vw,24px) Cinzel,serif;letter-spacing:.06em;text-shadow:0 2px 0 #3a0a04;box-shadow:0 0 0 3px rgba(60,20,6,.8),0 0 24px rgba(255,120,60,.45),0 6px 0 #4a0f06;cursor:pointer;animation:tPulse 2.6s ease-in-out infinite}
#title .tgo::after{content:'';position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);animation:tSweep 3.2s ease-in-out infinite}
#title .tgo:hover{filter:brightness(1.1)}#title .tgo:active{transform:translateY(3px);box-shadow:0 0 0 3px rgba(60,20,6,.8),0 2px 0 #4a0f06}
@keyframes tPulse{0%,100%{box-shadow:0 0 0 3px rgba(60,20,6,.8),0 0 18px rgba(255,120,60,.35),0 6px 0 #4a0f06}50%{box-shadow:0 0 0 3px rgba(60,20,6,.8),0 0 34px rgba(255,150,70,.7),0 6px 0 #4a0f06}}
@keyframes tSweep{0%,60%{left:-60%}100%{left:130%}}
.tfoot{height:10px}
@media (max-width:900px){#title .tcivs{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.tgrid2{grid-template-columns:1fr}.tsum{grid-template-columns:1fr}.tsum .sic{display:none}#title .tgo{width:100%;min-height:52px}.tstart{gap:8px;padding-top:8px}.tstart>div{flex-basis:100%;display:flex;align-items:center;gap:10px}.tstart .tsec{margin:0;font-size:14px}.tstart .tsec::after{display:none}.tstart .seg button{min-height:34px;padding:0 10px}}
@media (max-width:380px){#title .tciv i{font-size:11.5px}#title .tciv .cinfo{padding:6px 8px 8px}}
@media (prefers-reduced-motion:reduce){.ttl,#title .tgo,#title .tgo::after{animation:none}}
`;
const CIV_ART={greg:{ic:'🏛',tag:'Mármore, bronze e a fúria do Olimpo',bon:'Infantaria +1 de armadura'},
 egito:{ic:'☥',tag:'Areias douradas e a luz eterna de Rá',bon:'Unidades custam 15% menos ouro'},
 nord:{ic:'ᛟ',tag:'Machados, escudos e o trovão de Asgard',bon:'Infantaria +8% de ataque'},
 azt:{ic:'☀',tag:'Pirâmides, jade e o sol que exige honra',bon:'Unidades militares 7% mais rápidas'}};
// desenha um sprite {c,w,h} com o chão em (px,py)
function tSpr(x,sp,px,py,k,gy,flip){gy=gy===undefined?4:gy;x.save();x.translate(px,py);if(flip)x.scale(-1,1);x.drawImage(sp.c,-sp.w*k/2,-(sp.h-gy)*k,sp.w*k,sp.h*k);x.restore()}
function tBld(x,type,civ,px,py,k){const B=BT[type],sp=bldSpr(type,civ,0);tSpr(x,sp,px,py,k,10+B.s*TH/2)}
function tUnit(x,key,px,py,k,flip){if(!PRO_DEF[key])return;const kk=k*(PRO_DEF[key].k||.62)*2.1;tSoft(x,px+3,py-1,16*kk/.8,6*kk/.8,.4);tSpr(x,proFrame(key,'i',TEAMC[0]),px,py,kk,4,flip)}
function tSoft(x,cx,cy,rx,ry,a){const g=x.createRadialGradient(cx,cy,0,cx,cy,rx);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(1,'rgba(0,0,0,0)');x.save();x.translate(0,cy);x.scale(1,ry/rx);x.translate(0,-cy);x.fillStyle=g;x.beginPath();x.arc(cx,cy,rx,0,7);x.fill();x.restore()}
function tHills(x,W,y,amp,col,seed){x.fillStyle=col;x.beginPath();x.moveTo(0,y+amp);for(let i=0;i<=24;i++){const px=W*i/24,py=y-Math.abs(Math.sin(i*1.3+seed))*amp-Math.sin(i*.55+seed*2)*amp*.4;x.lineTo(px,py)}x.lineTo(W,y+amp*3);x.lineTo(0,y+amp*3);x.closePath();x.fill()}
// cena ilustrada de cada civilização (320x200 lógico)
function civScene(civ,cv){const W=320,H=200,d=2;cv.width=W*d;cv.height=H*d;const x=cv.getContext('2d');x.scale(d,d);x.lineCap='round';
 const sky=(a,b,c)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(.55,b);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,W,H)};
 const ground=(y,cA,cB)=>{const g=x.createLinearGradient(0,y,0,H);g.addColorStop(0,cA);g.addColorStop(1,cB);x.fillStyle=g;x.beginPath();x.moveTo(0,y+8);x.quadraticCurveTo(W*.5,y-10,W,y+4);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill()};
 const sun=(sx,sy,r,c1,c2)=>{const g=x.createRadialGradient(sx,sy,0,sx,sy,r*3.2);g.addColorStop(0,c1);g.addColorStop(.3,c2);g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle=c1;x.beginPath();x.arc(sx,sy,r,0,7);x.fill()};
 if(civ==='greg'){sky('#5a9ad8','#bcd8ee','#f2dcb0');sun(250,46,14,'#fff6d8','rgba(255,236,190,.6)');
  x.fillStyle='#3a78b8';x.fillRect(0,112,W,30);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;for(let i=0;i<9;i++){x.beginPath();x.moveTo(20+i*34,122+(i%3)*5);x.quadraticCurveTo(28+i*34,119+(i%3)*5,36+i*34,122+(i%3)*5);x.stroke()}
  tHills(x,W,112,10,'#6a8a5a',1.2);ground(130,'#8aaa58','#4e6a30');
  tBld(x,'temple','greg',222,172,.82);gCypress(x,58,150,26);gCypress(x,282,160,22);
  tUnit(x,'inf_greg',122,192,.8);tUnit(x,'hero_greg',72,196,.95);
  x.save();x.translate(30,30);x.strokeStyle='#e8c060';x.lineWidth=2;for(const s of[-1,1]){x.beginPath();x.arc(0,0,14,s>0?-.4:Math.PI+.4,s>0?1.8:Math.PI-1.8,s<0);x.stroke();for(let k=0;k<5;k++){const a=(s>0?-.2:Math.PI+.2)+s*k*.42;x.fillStyle='#e8c060';x.beginPath();x.ellipse(Math.cos(a)*14,Math.sin(a)*14,3.4,1.5,a+s*1.2,0,7);x.fill()}}x.restore()}
 else if(civ==='egito'){sky('#f0a050','#f8d48a','#e8c07a');sun(70,58,18,'#fff4c0','rgba(255,214,120,.7)');
  tHills(x,W,122,14,'#d8a860',0.4);tHills(x,W,134,8,'#e8bc74',2.1);ground(140,'#ecc888','#b88a4a');
  x.fillStyle='#2a8ab8';x.beginPath();x.moveTo(0,176);x.quadraticCurveTo(160,164,W,180);x.lineTo(W,188);x.quadraticCurveTo(160,174,0,186);x.closePath();x.fill();
  tBld(x,'wonder','egito',220,166,.5);eObelisk(x,128,170,40,3.6);
  tUnit(x,'inf_egito',118,192,.8);tUnit(x,'hero_egito',66,197,.95);eWingDisc(x,282,30,1.3)}
 else if(civ==='nord'){sky('#1a2a48','#4a6a8a','#a8c0cc');
  x.globalAlpha=.55;for(let i=0;i<3;i++){const g=x.createLinearGradient(0,20+i*10,W,40+i*10);g.addColorStop(0,'rgba(80,255,170,0)');g.addColorStop(.5,i%2?'rgba(120,220,255,.6)':'rgba(80,255,170,.6)');g.addColorStop(1,'rgba(80,255,170,0)');x.strokeStyle=g;x.lineWidth=7-i*2;x.beginPath();x.moveTo(0,40+i*12);x.bezierCurveTo(90,10+i*10,200,60+i*8,W,24+i*12);x.stroke()}x.globalAlpha=1;
  const pk=peakSpr(1),pk2=peakSpr(2);tSpr(x,pk,70,128,.9,14);tSpr(x,pk2,250,124,1.05,14);tSpr(x,pk,170,118,.7,14);
  x.fillStyle='#2a4a6a';x.fillRect(0,120,W,26);x.strokeStyle='rgba(220,240,255,.45)';x.lineWidth=1;for(let i=0;i<8;i++){x.beginPath();x.moveTo(14+i*40,130+(i%2)*6);x.lineTo(30+i*40,130+(i%2)*6);x.stroke()}
  ground(140,'#5a7a48','#2e4426');nbPine(x,30,160,26);nbPine(x,296,166,22);
  tBld(x,'tc','nord',222,176,.62);tUnit(x,'inf_nord',126,193,.8);tUnit(x,'hero_nord',74,197,.95);
  x.save();x.translate(288,30);x.strokeStyle='#e8c060';x.lineWidth=1.8;for(let k=0;k<3;k++){x.save();x.rotate(k*2.094);x.beginPath();x.moveTo(0,-14);x.lineTo(12,7);x.lineTo(-12,7);x.closePath();x.stroke();x.restore()}x.restore()}
 else{sky('#1f4a5a','#e0884a','#f2c070');sun(160,96,22,'#fff0b0','rgba(255,180,90,.6)');
  x.fillStyle='#2a6a78';x.fillRect(0,128,W,20);tHills(x,W,124,12,'#2e5a38',3.3);ground(142,'#4e8a3a','#2a5226');
  for(const [px,py,v] of [[22,168,0],[296,172,1],[48,158,1]])tSpr(x,palmSpr(v),px,py,.75,6);
  tBld(x,'temple','azt',222,176,.72);tUnit(x,'cav_azt',128,192,.78);tUnit(x,'inf_azt',72,197,.95);zkSunStone(x,30,30,15)}
 // vinheta e moldura interna
 const v=x.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,6,2,.55)');x.fillStyle=v;x.fillRect(0,0,W,H)}

// panorama isométrico do fundo: as quatro civilizações num só mundo
let TBG=null,TBGraf=0,TBGparts=[];
function buildTitlePanorama(){const NN=40,W=NN*TW+200,H=NN*TH+520,c=document.createElement('canvas'),sc=1.25;c.width=W*sc;c.height=H*sc;const x=c.getContext('2d');x.scale(sc,sc);x.lineCap='round';
 const ox=W/2,oy=380,P=(i,j)=>[ox+(i-j)*TW/2,oy+(i+j)*TH/2],hh=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0e1630');g.addColorStop(.22,'#3a3a5a');g.addColorStop(.36,'#c87a4a');g.addColorStop(.5,'#1e4a6a');g.addColorStop(1,'#0e2a44');x.fillStyle=g;x.fillRect(0,0,W,H);
 const sg=x.createRadialGradient(W*.5,300,0,W*.5,300,520);sg.addColorStop(0,'rgba(255,230,160,.85)');sg.addColorStop(.25,'rgba(255,170,90,.35)');sg.addColorStop(1,'rgba(255,150,80,0)');x.fillStyle=sg;x.fillRect(0,0,W,H);
 tHills(x,W,330,40,'rgba(40,40,70,.75)',.7);tHills(x,W,360,26,'rgba(30,50,60,.85)',2.4);
 const land=(i,j)=>{const ci=i-NN/2+.5,cj=j-NN/2+.5,r=Math.hypot(ci,cj)/(NN/2);return r+ (hh(i,j)-.5)*.12+Math.sin(i*.7)*.03<.93};
 const biome=(i,j)=>i<NN/2&&j<NN/2?'nord':i>=NN/2&&j<NN/2?'greg':i<NN/2?'egito':'azt';
 const water=(i,j)=>{const b=biome(i,j);if(b==='egito'&&Math.abs((i-j)+NN/2-6-(j-NN/2)*.2)<1.3)return true;if(b==='azt'&&Math.hypot(i-NN*.66,j-NN*.78)<3.2)return true;if(b==='greg'&&i>NN*.86)return true;if(b==='nord'&&Math.hypot(i-NN*.18,j-NN*.36)<2.4)return true;return false};
 const COL={nord:['#5e7a4a','#4e6a3e'],greg:['#86a456','#749448'],egito:['#e2c084','#d4ae70'],azt:['#5a9a44','#4a8838']};
 for(let s=0;s<NN*2-1;s++)for(let i=0;i<NN;i++){const j=s-i;if(j<0||j>=NN)continue;const [cx,cy]=P(i,j);const L=land(i,j);let col;
  if(!L){const t=hh(i,j);col=t<.5?'#1c5070':'#1a4a68'}else if(water(i,j))col=hh(i,j)<.5?'#2a7ab0':'#2670a8';else{const C=COL[biome(i,j)];col=hh(j,i)<.5?C[0]:C[1]}
  x.fillStyle=col;x.beginPath();x.moveTo(cx,cy-TH/2-.5);x.lineTo(cx+TW/2+.5,cy);x.lineTo(cx,cy+TH/2+.5);x.lineTo(cx-TW/2-.5,cy);x.closePath();x.fill();
  if(L&&!water(i,j)){const b=biome(i,j);x.strokeStyle=b==='egito'?'rgba(150,110,60,.35)':'rgba(30,60,20,.35)';x.lineWidth=.8;for(let k=0;k<3;k++){const px=cx+(hh(i+k,j)-.5)*40,py=cy+(hh(i,j+k)-.5)*16;x.beginPath();x.moveTo(px,py);x.lineTo(px-1,py-3);x.moveTo(px,py);x.lineTo(px+1.4,py-2.6);x.stroke()}}
  else if(!L||water(i,j)){if(hh(i*3,j)<.18){x.strokeStyle='rgba(220,240,255,.35)';x.lineWidth=.8;x.beginPath();x.moveTo(cx-8,cy);x.quadraticCurveTo(cx,cy-2,cx+8,cy);x.stroke()}}}
 // praia na borda da ilha
 x.globalCompositeOperation='source-over';
 const items=[];const add=(i,j,fn)=>{const p=P(i,j);items.push([p[1],()=>fn(p[0],p[1])])};
 const bld=(t,civ,i,j)=>add(i,j,(px,py)=>{const B=BT[t],sp=bldSpr(t,civ,0);x.drawImage(sp.c,px-sp.w/2,py+B.s*TH/2+10-sp.h-B.s*TH/2,sp.w,sp.h)});
 const unit=(key,i,j,flip)=>add(i,j,(px,py)=>{if(PRO_DEF[key]){tSoft(x,px+2,py,12,5,.35);tSpr(x,proFrame(key,'i',TEAMC[0]),px,py,PRO_DEF[key].k||.62,4,flip)}});
 const ani=(t,i,j,flip)=>add(i,j,(px,py)=>{tSoft(x,px+2,py,UT[t].r*TW*.6,UT[t].r*TH*.6,.3);tSpr(x,faPF(t,'i',t==='peacock'?'d':''),px,py,.5,4,flip)});
 const tree=(i,j,v)=>add(i,j,(px,py)=>{const sp=treeSpr(v%4);x.drawImage(sp.c,px-sp.w/2,py-sp.h+8,sp.w,sp.h)});
 const palm=(i,j,v)=>add(i,j,(px,py)=>{const sp=palmSpr(v%2);x.drawImage(sp.c,px-sp.w/2,py-sp.h+6,sp.w,sp.h)});
 const peak=(i,j,v,s2)=>add(i,j,(px,py)=>{const sp=peakSpr(v);const w=sp.w*s2,h=sp.h*s2;x.drawImage(sp.c,px-w/2,py-h+14*s2,w,h)});
 // nórdicos (fundo, com montanhas)
 peak(3,4,1,1.3);peak(6,2,2,1.5);peak(2,9,0,1.1);peak(10,3,1,1.2);peak(14,1,2,1.1);
 bld('tc','nord',10,10);bld('temple','nord',14,6);bld('house','nord',6,13);bld('tower','nord',16,13);
 for(const [i,j] of [[8,16],[5,16],[17,9],[12,15],[3,13],[18,4]])tree(i,j,i+j);unit('hero_nord',13,14);unit('inf_nord',14,15,1);ani('wolf',4,7);ani('wolf',5,8,1);ani('bear',18,16);
 // gregos (direita, mar)
 bld('temple','greg',26,8);bld('tc','greg',27,14);bld('house','greg',23,4);bld('tower','greg',31,6);
 for(const [i,j] of [[22,9],[25,3],[30,13],[21,15]])add(i,j,(px,py)=>gCypress(x,px,py,26));unit('hero_greg',26,18);unit('inf_greg',28,18,1);unit('cav_greg',23,17);ani('deer',21,6);ani('deer',22,7,1);
 // egípcios (esquerda, Nilo)
 bld('wonder','egito',6,26);bld('temple','egito',12,32);bld('house','egito',14,24);
 for(const [i,j] of [[4,22],[10,22],[2,33],[16,30]])palm(i,j,i);unit('hero_egito',13,28);unit('inf_egito',14,30,1);ani('camel',8,34);ani('gazelle',17,34,1);ani('croc',9,24);
 // astecas (frente, lago)
 bld('wonder','azt',27,27);bld('temple','azt',22,33);bld('house','azt',32,24);
 for(const [i,j] of [[20,26],[33,30],[24,36],[30,35],[19,30]])palm(i,j,i+1);unit('inf_azt',24,24);unit('cav_azt',25,23,1);unit('hero_azt',30,32);ani('peacock',21,23);ani('puma',34,33,1);
 items.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
 const vg=x.createLinearGradient(0,0,0,H);vg.addColorStop(0,'rgba(10,8,20,.2)');vg.addColorStop(.5,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(6,10,18,.55)');x.fillStyle=vg;x.fillRect(0,0,W,H);
 return{c,W,H,ox,oy}}
function titleBgLoop(ts){const sec=$('#title'),cv=$('#tBg');if(!sec||!cv)return;if(!sec.classList.contains('on')){TBGraf=0;return}
 TBGraf=requestAnimationFrame(titleBgLoop);const dpr=Math.min(2,window.devicePixelRatio||1),vw=innerWidth,vh=innerHeight;if(cv.width!==Math.round(vw*dpr)||cv.height!==Math.round(vh*dpr)){cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr)}
 const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);if(!TBG){try{TBG=buildTitlePanorama()}catch(e){TBG={err:1}}}
 const t=(ts||0)/1000;if(TBG.c){const s=Math.max(vw/(TBG.W*.62),vh/(TBG.H*.7)),cw=vw/s,ch=vh/s,px=(TBG.W-cw)/2+Math.sin(t*.035)*(TBG.W-cw)*.45,py=Math.max(0,(TBG.H-ch)*.42+Math.cos(t*.027)*(TBG.H-ch)*.25);
  x.drawImage(TBG.c,px*1.25,py*1.25,cw*1.25,ch*1.25,0,0,vw,vh)}else{x.fillStyle='#120b05';x.fillRect(0,0,vw,vh)}
 // raios divinos e brasas
 x.save();x.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=-.5+i*.28+Math.sin(t*.2+i)*.04,g=x.createLinearGradient(vw*.5,-40,vw*.5+Math.sin(a)*vh,vh);g.addColorStop(0,'rgba(255,214,140,.10)');g.addColorStop(1,'rgba(255,214,140,0)');x.fillStyle=g;x.beginPath();x.moveTo(vw*.5-30,-40);x.lineTo(vw*.5+30,-40);x.lineTo(vw*.5+Math.sin(a)*vh*1.4+120,vh*1.2);x.lineTo(vw*.5+Math.sin(a)*vh*1.4-120,vh*1.2);x.closePath();x.fill()}
 if(TBGparts.length<70)TBGparts.push({x:Math.random()*vw,y:vh+10,v:12+Math.random()*28,s:1+Math.random()*2.2,p:Math.random()*6});
 for(const p of TBGparts){p.y-=p.v/60;p.x+=Math.sin(t+p.p)*.3;if(p.y<-10){p.y=vh+10;p.x=Math.random()*vw}const a=Math.min(1,(vh-p.y)/vh+.2)*.7;x.fillStyle='rgba(255,'+(170+((p.p*30)|0)%60)+',90,'+a.toFixed(2)+')';x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fill()}x.restore();
 x.fillStyle='rgba(10,6,2,.36)';x.fillRect(0,0,vw,vh);const hg=x.createRadialGradient(vw/2,Math.min(vh*.2,190),20,vw/2,Math.min(vh*.2,190),Math.max(320,vw*.42));hg.addColorStop(0,'rgba(8,5,2,.72)');hg.addColorStop(1,'rgba(8,5,2,0)');x.fillStyle=hg;x.fillRect(0,0,vw,vh);const vg=x.createRadialGradient(vw/2,vh*.42,Math.min(vw,vh)*.25,vw/2,vh*.5,Math.max(vw,vh)*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(6,4,2,.72)');x.fillStyle=vg;x.fillRect(0,0,vw,vh)}
function titleStartBg(){if(!TBGraf)TBGraf=requestAnimationFrame(titleBgLoop)}
function civCards(){$('#civs').innerHTML=Object.entries(CIVS).map(([k,c])=>'<button class="civ tciv'+(k===pick1?' on':'')+'" data-civ="'+k+'"><canvas aria-hidden="true"></canvas><div class="cinfo"><b>'+CIV_ART[k].ic+' '+c.n+'</b><i>'+CIV_ART[k].tag+'</i></div><span class="ccheck">✓</span></button>').join('');
 $('#civs').querySelectorAll('[data-civ]').forEach(b=>{try{civScene(b.dataset.civ,b.querySelector('canvas'))}catch(e){}});civSummary()}
function civSummary(){const c=CIVS[pick1],a=CIV_ART[pick1];$('#civSum').innerHTML='<span class="sic">'+a.ic+'</span><div><b>'+c.n+'</b> — <i>'+a.tag+'</i><p>'+c.desc+'</p><p><span class="bon">✦ '+(c.bonTxt||a.bon)+'</span> · Favor: '+lc(c.favTxt)+' · Deuses maiores: '+c.majors.map(g=>GODS[g].n).join(', ')+'</p></div>'}

{const st=document.createElement('style');st.textContent=TITLE_CSS;document.head.appendChild(st)}
/* ======================= início e fim ======================= */
// ================= Tela inicial: cartões das novas civilizações =================
Object.assign(CIV_ART,{jap:{ic:'⛩',tag:'Pagodes, honra samurai e o sol nascente',bon:'Unidades militares atacam 10% mais rápido e fazendas e pesca produzem 15% a mais'},
 hin:{ic:'🪷',tag:'Templos dourados, elefantes e a dança de Shiva',bon:'+15% de favor, unidades pesadas +15% de vida e coleta +5%'}});
const civSceneCore=civScene;
civScene=function(civ,cv){if(civ!=='jap'&&civ!=='hin')return civSceneCore(civ,cv);const W=320,H=200,d=2;cv.width=W*d;cv.height=H*d;const x=cv.getContext('2d');x.scale(d,d);x.lineCap='round';
 const sky=(a,b,c)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(.55,b);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,W,H)};
 const ground=(y,cA,cB)=>{const g=x.createLinearGradient(0,y,0,H);g.addColorStop(0,cA);g.addColorStop(1,cB);x.fillStyle=g;x.beginPath();x.moveTo(0,y+8);x.quadraticCurveTo(W*.5,y-10,W,y+4);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill()};
 const sun=(sx,sy,r,c1,c2)=>{const g=x.createRadialGradient(sx,sy,0,sx,sy,r*3.2);g.addColorStop(0,c1);g.addColorStop(.3,c2);g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle=c1;x.beginPath();x.arc(sx,sy,r,0,7);x.fill()};
 if(civ==='jap'){sky('#f4a6a0','#fbd8c0','#f2e4cc');sun(240,56,20,'#e8443a','rgba(255,150,120,.5)');
  x.fillStyle='#8a90a8';x.beginPath();x.moveTo(60,130);x.lineTo(118,62);x.lineTo(176,130);x.closePath();x.fill();x.fillStyle='#fbf8f0';x.beginPath();x.moveTo(104,78);x.lineTo(118,62);x.lineTo(132,78);x.lineTo(124,74);x.lineTo(118,80);x.lineTo(111,74);x.closePath();x.fill();
  tHills(x,W,126,8,'#6a8a5a',2.4);ground(138,'#7aa05a','#3e6a30');
  tBld(x,'temple','jap',228,176,.62);
  for(const[bx,by]of[[40,150],[290,160]]){x.fillStyle='#4a2e1e';x.fillRect(bx-2,by-26,4,26);for(let i=0;i<9;i++){const a=i*.7;x.fillStyle=i%2?'#f6b8c8':'#fbd4dc';x.beginPath();x.arc(bx+Math.cos(a)*12,by-30+Math.sin(a)*7,7,0,7);x.fill()}}
  tUnit(x,'hero_jap',118,192,.85);tUnit(x,'inf_jap',72,196,.85,1)}
 else{sky('#f0a050','#f8d08a','#f2dcb0');sun(70,52,16,'#fff2c0','rgba(255,214,120,.7)');
  tHills(x,W,124,12,'#c8905a',1.6);ground(138,'#b8a060','#7a6a30');
  x.fillStyle='#2a8ab0';x.beginPath();x.moveTo(0,176);x.quadraticCurveTo(160,166,W,180);x.lineTo(W,190);x.quadraticCurveTo(160,178,0,188);x.closePath();x.fill();
  tBld(x,'temple','hin',230,170,.6);tUnit(x,'elefante',128,186,.62);tUnit(x,'inf_hin',62,196,.9,1);
  x.save();x.translate(30,30);for(let i=0;i<8;i++){x.rotate(Math.PI/4);x.fillStyle=i%2?'#ff9a2a':'#ffd060';x.beginPath();x.ellipse(0,-9,3.4,7,0,0,7);x.fill()}x.restore()}
 const v=x.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,6,2,.55)');x.fillStyle=v;x.fillRect(0,0,W,H)};

// ================= Versão final: tela cheia e ferramentas de desenvolvimento ocultas =================
{const st=document.createElement('style');st.textContent=`#bArt,#bBon,#bArtT,#bDiag{display:none!important}body.devtools #bArt,body.devtools #bBon,body.devtools #bArtT,body.devtools #bDiag{display:inline-block!important}
#bFull{min-width:34px}.tfull{margin-top:8px}@media (max-height:460px){#idle{max-height:calc(100% - 8px);overflow-y:auto;gap:3px!important}#idle button{padding:4px 9px!important;font-size:12px!important;min-height:0!important}}
@media (max-width:900px){#top .age{max-width:none!important;overflow:visible!important;text-overflow:clip!important;font-size:12px!important;padding:2px 8px!important;white-space:nowrap}#top .res{padding:2px 6px!important}}`;document.head.appendChild(st)}
function isFull(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}
function toggleFull(){const el=document.documentElement;try{if(isFull()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
 const req=el.requestFullscreen||el.webkitRequestFullscreen;if(!req)throw new Error('sem suporte');const r=req.call(el,{navigationUI:'hide'});
 const after=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}};if(r&&r.then)r.then(after).catch(()=>fullFail());else after()}catch(e){fullFail()}}
function fullFail(){const m='Este navegador não liberou a tela cheia aqui. Abra o jogo pelo link direto no navegador (ou adicione à tela inicial) para jogar em tela cheia.';if(G)msg(m,'b');else alertBox(m)}
function alertBox(m){let el=document.getElementById('fullMsg');if(!el){el=document.createElement('div');el.id='fullMsg';el.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:80;max-width:min(92vw,520px);background:rgba(20,14,8,.92);color:#f4ead2;border:1px solid #c9a24a;border-radius:12px;padding:10px 14px;font:600 14px system-ui,sans-serif;text-align:center';document.body.appendChild(el)}el.textContent=m;el.style.display='block';clearTimeout(el._t);el._t=setTimeout(()=>el.style.display='none',5000)}
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{try{resize()}catch(e){}if(G)try{renderTop()}catch(e){}const b=document.getElementById('bFullT');if(b)b.textContent=isFull()?'🗗 Sair da tela cheia':'⛶ Tela cheia'}));
const renderTopCore=renderTop;
renderTop=function(){renderTopCore();const top=document.getElementById('top');if(top&&!document.getElementById('bFull')){const b=document.createElement('button');b.className='tbtn';b.id='bFull';b.title='Tela cheia (F)';b.textContent=isFull()?'🗗':'⛶';b.onclick=toggleFull;top.appendChild(b)}};
{const h=document.querySelector('#title header');if(h&&!document.getElementById('bFullT')){const b=document.createElement('button');b.className='tbtn tfull';b.id='bFullT';b.textContent='⛶ Tela cheia';b.onclick=toggleFull;h.appendChild(b)}}
addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='F2'){e.preventDefault();document.body.classList.toggle('devtools')}else if((e.key==='f'||e.key==='F')&&!e.ctrlKey&&!e.metaKey&&G)toggleFull()});

// ================= Botão para selecionar criaturas míticas (tecla M) =================
function selectMyth(){if(!G)return;const m=G.units.filter(u=>u.team===ME&&u.cls==='myth'&&!u.dead&&!u.hidden&&!u.isClone);if(!m.length){msg('Você não tem criaturas míticas. Treine no Templo.');return}
 const same=sel.length===m.length&&sel.every(u=>m.includes(u));sel=m;selRes=null;if(same){G.mythIdx=((G.mythIdx||0)+1)%m.length;const u=m[G.mythIdx];CAM.x=isoX(u.x,u.y);CAM.y=isoY(u.x,u.y);if(typeof CAMV!=='undefined')CAMV=null}
 else{let cx=0,cy=0;m.forEach(u=>{cx+=u.x;cy+=u.y});CAM.x=isoX(cx/m.length,cy/m.length);CAM.y=isoY(cx/m.length,cy/m.length)}SFX.play('click',.7);renderPanel()}
{const idle=document.getElementById('idle'),army=document.getElementById('bArmy');if(idle&&!document.getElementById('bMyth')){const b=document.createElement('button');b.id='bMyth';b.textContent='✦ Míticos';b.title='Selecionar criaturas míticas (M; toque de novo para alternar entre elas)';idle.insertBefore(b,army?army.nextSibling:null);b.onclick=()=>selectMyth()}}
addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if((e.key==='m'||e.key==='M')&&G&&!e.ctrlKey&&!e.metaKey&&!$('#title').classList.contains('on'))selectMyth()});

// ================= Seleção do exército completa e hipopótamos nos lagos grandes =================
// marca única de unidade militar: tudo que combate e é controlável, exceto aldeões, barcos de pesca e fauna
const NONMIL={vil:1,boat:1,animal:1};
function markMil(){for(const k in UT){const t=UT[k];t.mil=!!t.cls&&!NONMIL[t.cls]}}markMil();
function isMilUnit(u){return!!u&&!u.dead&&!u.hidden&&!!UT[u.type]&&UT[u.type].mil}
function myArmy(){return G?G.units.filter(u=>u.team===ME&&isMilUnit(u)):[]}
selectArmy=function(){if(!G)return;const a=myArmy();if(!a.length){msg('Você não tem tropas militares.');sel=[];renderPanel();return}sel=a;selRes=null;
 const c=a.reduce((s,u)=>({x:s.x+u.x/a.length,y:s.y+u.y/a.length}),{x:0,y:0});centerOn(c.x,c.y);SFX.play('click',.6);renderPanel()};
{const b=document.getElementById('bArmy');if(b)b.onclick=()=>selectArmy()}
function armyBadge(){const b=document.getElementById('bArmy');if(!b||!G)return;const n=myArmy().length;const t='⚔ Exército'+(n?' ('+n+')':'');if(b.textContent!==t)b.textContent=t}
const renderTopArmy=renderTop;renderTop=function(){renderTopArmy();armyBadge()};
const unidadeArmy=Conteudo.unidade;Conteudo.unidade=function(k,d){const r=unidadeArmy(k,d);markMil();return r};
// hipopótamos: raros, sempre em lagos grandes (água rasa junto à margem), longe das bases
const HIPPO_LAKE=90;
function spawnHippos(farBase,spawnA){waterComps();const wc=G.map.wc,sz=G.map.wcSize,byC=new Map();
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const c=wc[y*N+x];if(c<0||sz[c]<HIPPO_LAKE||G.map.tile[y*N+x]!==4||!nearLand(x,y)||!farBase(x,y,18)||G.resAt[y*N+x])continue;if(!byC.has(c))byC.set(c,[]);byC.get(c).push({x,y})}
 const lakes=[...byC.entries()].sort((a,b)=>sz[b[0]]-sz[a[0]]);let groups=0;
 lakes.forEach(([c,L],i)=>{if(groups>=3)return;if(i>0&&R()>.45)return;const p=pick(L);const before=G.units.length;spawnA('hippo',p.x+.5,p.y+.5,R()<.35?2:1,.4);if(G.units.length>before)groups++});
 G.hippoGroups=groups}



// ================= Arte nova: criaturas celtas (22) =================
{const {sh,ln,lg,rg,OL,E,C,limb,glow,quad,serp,bird,wingShape,legs2,R,G_T,hum,wingsFeather,batWing,SKIN}=ART2,PI=Math.PI;
 const GOLD='#e8b830',BRONZE='#c8803a';
 const hoof=(x,fx,fy)=>E(x,fx+1,fy,3.6,2.2,'#2a2018',1);
 const paw=c=>(x,fx,fy)=>E(x,fx+1,fy,3.4,1.8,c,.8);
 const trisquel=(x,cx,cy,r,col,lw)=>{for(let k=0;k<3;k++){const a=k*PI*2/3;x.save();x.translate(cx,cy);x.rotate(a);ln(x,'M0 0C'+r*.2+' '+(-r*.7)+' '+r*.9+' '+(-r*.6)+' '+r*.7+' '+(-r*.1)+'C'+r*.55+' '+r*.2+' '+r*.3+' '+r*.1+' '+r*.35+' '+(-r*.15),col,lw||1.4);x.restore()}};
 const torc=(x,cx,cy,w)=>{x.beginPath();x.arc(cx,cy,w,.15*PI,.85*PI);x.strokeStyle=OL;x.lineWidth=4.4;x.stroke();x.strokeStyle=GOLD;x.lineWidth=2.6;x.stroke();for(const s of[-1,1])C(x,cx+s*w*.9,cy+w*.5,2.4,GOLD,1)};
 const xadrez=(x,top,hip,sw,ww,c1,c2)=>{x.save();x.beginPath();x.rect(-sw/2-2,top,sw+4,hip-top+14);x.clip();for(let i=-3;i<4;i++){ln(x,'M'+(i*6)+' '+top+'L'+(i*6)+' '+(hip+14),c1,2);ln(x,'M'+(-sw/2)+' '+(top+6+(i+3)*6)+'L'+(sw/2)+' '+(top+6+(i+3)*6),c2,1.6)}x.restore()};
 const cavalo=(x,F,o)=>quad(x,F,{L:86,H:34,lh:30,stride:10,lw:7.6,body:o.c,belly:o.belly,leg:o.c[1],legF:o.c[2],foot:o.foot||hoof,pat:o.pat,
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*3;sh(x,'M'+tx+' '+(ty-2)+'C'+(tx-14)+' '+(ty+2)+' '+(tx-18)+' '+(ty+16+w)+' '+(tx-14)+' '+(ty+30+w)+'C'+(tx-8)+' '+(ty+18)+' '+(tx-4)+' '+(ty+8)+' '+tx+' '+(ty+4)+'Z',o.mane,1.4)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-4,hy+4);if(F.atk)x.rotate(-.3);if(o.maneFx)o.maneFx(x);sh(x,'M-6 6C-2-10 6-24 14-28C20-30 26-26 30-18C34-12 34-8 30-6C24-6 20-10 14-10C10-4 8 4 6 10Z',lg(x,0,-30,0,10,o.c),1.8);
   sh(x,'M-4 4C-2-10 4-22 12-28C8-18 6-6 4 6Z',o.mane,1.2);C(x,18,-20,1.8,o.eye||'#120c08');sh(x,'M12-28l2-6 3 6Z',o.c[1],1);if(o.extra)o.extra(x);x.restore()}});
 const cao=(x,F,o)=>quad(x,F,{L:o.L||66,H:20,lh:22,stride:9,lw:5,body:o.c,belly:o.belly,leg:o.c[1],legF:o.c[2],foot:paw(o.c[1]),pat:o.pat,
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*6:Math.sin(G_T()*3)*4;const d='M'+tx+' '+ty+'C'+(tx-12)+' '+(ty-4)+' '+(tx-20)+' '+(ty-10+w)+' '+(tx-26)+' '+(ty-14+w);ln(x,d,OL,5);ln(x,d,o.c[1],3)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);sh(x,'M-6 2C-6-6 4-9 10-5C14-3 22-1 24 2C18 6 6 6-6 2Z',lg(x,0,-9,0,6,[o.c[0],o.c[2]]),1.5);
   for(const s of[-2,4])sh(x,'M'+(s-2)+' -5l1-8 4 6Z',o.ear||o.c[1],1.1);C(x,6,-2,1.8,o.eye||'#1a0a06');C(x,23,1,1.5,'#1a0a06');if(o.collar)torc(x,-2,2,6);
   if(F.atk){sh(x,'M8 4L22 3 18 8Z','#8a1a1a',.8);sh(x,'M10 4l1 2 1-2ZM16 4l1 2 1-2Z','#fff')}x.restore()}});
 const clava=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-24',OL,7);ln(x,'M0 8L0-24','#7a4a22',5);sh(x,'M-6-22C-9-34-4-44 0-46C4-44 9-34 6-22Z','#6a3e1a',1.6);for(let i=0;i<3;i++)C(x,-2+i*2,-30-i*4,1.4,'#4a2a10');x.restore()};
 const cajado=(x,hx,hy,a,F,glowc)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 14L0-36',OL,4.6);ln(x,'M0 14L0-36','#7a5a32',2.8);ln(x,'M0-36C-6-42-2-50 4-46',OL,4);ln(x,'M0-36C-6-42-2-50 4-46','#7a5a32',2.4);x.globalCompositeOperation='lighter';glow(x,0,-44,F.atk?18:9,glowc||'rgba(140,255,160,.7)');x.restore()};

 // ===== Guardião do Caldeirão (Dagda) =====
 R('caldeirao',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:['#e8b888','#c08a5c','#8a5a34'],body:['#4a7a3a','#22401a'],legC:['#6a4a2a','#4a3018'],leg:32,tor:36,sw:36,ww:28,arm:17,aw:8.4,lw:9,hr:12,
  back:(x,F,top,hip)=>{E(x,-16,top+18,15,12,lg(x,-16,top+6,-16,top+30,['#4a4a52','#1a1a20']),1.8);E(x,-16,top+8,14,4,'#2a2a30',1.2);for(let i=0;i<3;i++){x.save();x.globalAlpha=.3;C(x,-16+Math.sin(t*2+i)*4,top-((t*14+i*10)%30),5+i,'#f0f0f0');x.restore()}},
  garb:(x,top,hip,sw,ww)=>{xadrez(x,top,hip,sw,ww,'rgba(232,184,48,.45)','rgba(160,30,20,.4)');ln(x,'M'+(-ww/2-2)+' '+(hip-4)+'L'+(ww/2+2)+' '+(hip-4),'#5a3a1a',3.4);C(x,0,hip-4,2.6,GOLD,1)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,12,lg(x,0,-12,0,12,['#f0c898','#c08a5c']),1.6);sh(x,'M-10 2C-12 14-4 22 2 22C8 22 14 14 12 2C8 6-6 6-10 2Z','#c8c0b0',1.4);sh(x,'M-12-2C-12-14 12-14 12-2C8-8-8-8-12-2Z','#d8d0c0',1.2);
   C(x,5,-2,1.8,'#1a0a06');torc(x,0,10,9);x.restore()},weapon:clava})},28);

 // ===== Uaithne, a Harpa Viva =====
 R('uaithne',150,170,.55,(x,F)=>{const t=G_T(),y=-62-Math.sin(t*2)*4-F.bob*2;x.save();x.translate(0,y);x.globalCompositeOperation='lighter';glow(x,0,0,46,'rgba(255,220,120,'+(F.atk?.5:.25)+')');x.restore();x.save();x.translate(0,y);x.scale(1.45,1.45);
  sh(x,'M-16 26L-14-26C-10-34 6-34 14-24C20-16 14-4 18 6L22 26Z','rgba(0,0,0,0)',0);ln(x,'M-14 26L-14-24',OL,6);ln(x,'M-14 26L-14-24',GOLD,4);ln(x,'M-14-24C-6-36 10-34 14-22C18-12 14-2 20 8',OL,6);ln(x,'M-14-24C-6-36 10-34 14-22C18-12 14-2 20 8',GOLD,4);ln(x,'M-14 26L20 8',OL,5);ln(x,'M-14 26L20 8','#8a5a2a',3);
  for(let i=0;i<7;i++){const px=-10+i*4.6,top=-28+Math.abs(i-2)*1.8+(i>3?(i-3)*4:0),bot=24-i*2.4;const vib=F.atk?Math.sin(t*40+i)*1.2:0;ln(x,'M'+px+' '+top+'Q'+(px+vib)+' '+((top+bot)/2)+' '+px+' '+bot,'rgba(255,250,220,.9)',1)}
  trisquel(x,-14,-6,5,'#8a5a2a',1.2);C(x,-14,-26,4,'#e8281a',1);x.restore();
  for(let i=0;i<3;i++){const ph=(t*.8+i/3)%1,nx=14+ph*30,ny=y-10-ph*40;x.save();x.globalAlpha=1-ph;C(x,nx,ny,2.6,'#fff0a0',.8);ln(x,'M'+(nx+2.4)+' '+ny+'l0-9 4 2',OL,1.4);x.restore()}},20);

 // ===== Guardião de Brú na Bóinne (gigante de pedra com espirais) =====
 R('brunab',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:['#b8b4a8','#8a867a','#5a564c'],leg:32,tor:36,sw:38,ww:28,arm:17,aw:9.4,lw:10,hr:12,bobK:.8,
  garb:(x,top,hip,sw,ww)=>{x.save();x.globalCompositeOperation='lighter';glow(x,0,top+16,20,'rgba(255,220,120,'+(.3+.2*Math.sin(t*2))+')');x.restore();trisquel(x,0,top+16,9,'#f0d070',2);for(let i=0;i<4;i++)ln(x,'M'+(-sw/2+3)+' '+(top+4+i*9)+'l4 2','#5a564c',1.4);ln(x,'M'+(-ww/2)+' '+(hip-2)+'L'+(ww/2)+' '+(hip-2),'#5a564c',2)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-11 8L-12-6-6-12 6-12 12-6 11 8Z',lg(x,0,-12,0,8,['#c8c4b8','#7a766a']),1.8);trisquel(x,0,-4,4,'#f0d070',1.2);for(const s of[-5,5])E(x,s,2,2.4,1.4,F.atk?'#ffa040':'#f0d070');x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);sh(x,'M-6-4L6-6 8 6-4 8Z','#8a867a',1.4);x.restore()}})},30);

 // ===== Failinis, o Cão de Lugh =====
 R('cusith',190,150,.5,(x,F)=>{const t=G_T();cao(x,F,{L:72,c:['#f0ece0','#c8c0b0','#8a8070'],belly:'#fff',collar:1,eye:'#2a6ac8',
  pat:(x,y0,L,H)=>{for(let i=0;i<4;i++)E(x,-L*.3+i*L*.2,y0-H*.7,4,3,'#d8d0c0')}});x.save();x.globalCompositeOperation='lighter';if(F.atk)glow(x,60,-34,16,'rgba(255,230,120,.7)');x.restore()},30);

 // ===== Fomoriano: gigante do mar, de um olho =====
 R('fomor',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:['#7a9a8a','#4a6a5a','#22382e'],leg:30,tor:34,sw:36,ww:26,arm:18,aw:9,lw:9.4,hr:13,
  garb:(x,top,hip,sw,ww)=>{for(let i=0;i<6;i++){const w=Math.sin(t*2+i)*2;sh(x,'M'+(-ww/2+i*ww/5)+' '+(hip-6)+'C'+(-ww/2+i*ww/5-3+w)+' '+(hip+4)+' '+(-ww/2+i*ww/5+3)+' '+(hip+10)+' '+(-ww/2+i*ww/5+w)+' '+(hip+16)+'L'+(-ww/2+i*ww/5+3)+' '+(hip-6)+'Z','#3a6a2a',.8)}
   for(let i=0;i<5;i++)C(x,-sw/2+6+i*6,top+8+(i%2)*10,2,'#8ab0a0',.6)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-12 6C-14-8-6-14 2-14C10-14 14-6 12 6C8 12-8 12-12 6Z',lg(x,0,-14,0,12,['#8aaa9a','#3a5a4a']),1.8);for(let i=0;i<5;i++)ln(x,'M'+(-10+i*5)+' -12C'+(-12+i*5)+' -18 '+(-8+i*5)+' -20 '+(-10+i*5)+' -24','#3a6a2a',1.8);
   C(x,2,-3,5,'#f0f0d0',1.4);C(x,2,-3,3,F.atk?'#ff3020':'#e8a020');C(x,2,-3,1.4,'#000');sh(x,'M-6 4L10 4 8 9-4 9Z','#1a0a0a',1);for(const s of[-4,2,7])sh(x,'M'+s+' 4l1 3 1-3Z','#e8e0c0');x.restore()},
  weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-30',OL,5);ln(x,'M0 8L0-30','#6a5a3a',3);for(let i=0;i<3;i++)ln(x,'M0-30l'+(-6+i*6)+' -10',OL,3.4),ln(x,'M0-30l'+(-6+i*6)+' -10','#b8c0c0',1.8);x.restore()}})},28);

 // ===== Cavalos de Gaine e Rea (dupla) =====
 R('cavgaine',200,160,.5,(x,F)=>{x.save();x.translate(-14,-10);x.scale(.86,.86);cavalo(x,{...F,leg:-F.leg,leg2:-F.leg2},{c:['#4a3a32','#2a1e18','#140e0a'],belly:'#3a2a22',mane:'#140e0a'});x.restore();
  cavalo(x,F,{c:['#b87a4a','#8a5228','#4a2a10'],belly:'#d8a878',mane:'#2a1a10',pat:(x,y0,L,H)=>{sh(x,'M-12 '+(y0-H)+'L10 '+(y0-H)+' 8 '+(y0-H*.4)+' -10 '+(y0-H*.4)+'Z','#2a5a2a',1.2);trisquel(x,-1,y0-H*.7,4.4,GOLD,1.2)}})},36);

 // ===== Corvo da Batalha =====
 R('corvobat',200,175,.5,(x,F)=>bird(x,F,{alt:64,s:1.15,hover:1.2,
  wing:(x,far)=>wingShape(x,far,['#4a4a58','#1e1e28','#0a0a10'],54,18,(x,l,w)=>{for(let i=1;i<6;i++)ln(x,'M'+l*(.18+i*.13)+' '+(-w*(.15+i*.16))+'l'+l*.06+' '+w*.5,'rgba(140,140,200,.3)',1.4)}),
  tail:(x)=>sh(x,'M-14-2L-36 4-38-4-36-10-14-8Z','#1a1a22',1.6),
  body:(x)=>{sh(x,'M-16-4C-12-14 6-16 14-10C20-4 16 6 6 8C-6 10-16 6-16-4Z',lg(x,0,-16,0,10,['#3a3a48','#121218']),2);limb(x,[[2,6],[5,13]],'#2a2a2a',2.4)},
  head:(x,F)=>{x.save();x.translate(16,-12);C(x,0,0,7,lg(x,0,-7,0,7,['#3a3a48','#121218']),1.6);C(x,2,-1,1.8,'#ff2010');sh(x,'M5-3C12-4 18 0 15 3L6 3Z','#2a2a30',1.2);if(F.atk){ln(x,'M16 1l5-2M16 2l5 1','#8a1a1a',1)}x.restore()}}),24);

 // ===== Bean Sídhe (Banshee) =====
 R('banshee',170,210,.52,(x,F)=>{const t=G_T();x.save();x.globalAlpha=.85;x.translate(0,-12-Math.sin(t*2)*4);
  hum(x,F,{skin:['#e8eef0','#b0bcc4','#6a7a84'],body:['#c8d0d8','#6a7888'],leg:30,tor:28,sw:22,ww:16,arm:16,aw:4.6,lw:5,hr:10,
   lower:(x,F,hip)=>{const w=Math.sin(t*3)*5;sh(x,'M-10 '+hip+'L10 '+hip+'C16 '+(hip+16)+' '+(12+w)+' -4 '+(6+w)+' 6C'+(2+w)+' -2 '+(-4+w)+' 4 '+(-8+w)+' -2C-14 '+(hip+14)+' -14 '+(hip+4)+' -10 '+hip+'Z',lg(x,0,hip,0,6,['rgba(200,210,220,.95)','rgba(120,140,160,0)']),0)},
   back:(x,F,top)=>{for(let i=0;i<9;i++){const w=Math.sin(t*2+i)*4;ln(x,'M0 '+(top-16)+'C'+(-8+i*2)+' '+(top-4)+' '+(-12+i*3+w)+' '+(top+14)+' '+(-16+i*3+w)+' '+(top+30),'#f0f0f4',2.2)}},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,9,lg(x,0,-9,0,9,['#f0f4f8','#a8b4bc']),1.4);sh(x,'M-10-2C-10-12 10-12 10-2C6-8-6-8-10-2Z','#f0f0f4',1);for(const s of[-2,5])E(x,s,-1,1.8,2.4,'#1a2a3a');
    if(F.atk){E(x,2,6,3,4.4,'#1a0a14');x.save();x.globalCompositeOperation='lighter';for(let i=1;i<4;i++){x.beginPath();x.arc(6,4,i*9,-.6,.6);x.strokeStyle='rgba(200,230,255,'+(.8-i*.2)+')';x.lineWidth=2;x.stroke()}x.restore()}else E(x,2,6,1.6,2.4,'#1a0a14');x.restore()}});x.restore()},20);

 // ===== Loba da Morrígan =====
 R('loba',190,150,.5,(x,F)=>cao(x,F,{L:70,c:['#a87a6a','#6a4438','#3a221a'],belly:'#c8a898',eye:'#ff3020',
  pat:(x,y0,L,H)=>{for(let i=0;i<8;i++)ln(x,'M'+(-L*.4+i*L*.1)+' '+(y0-H*.95)+'l-3-5','#3a221a',1.8)}}),30);

 // ===== Serpente de Chifres de Carneiro =====
 R('serpcarn',220,175,.5,(x,F)=>serp(x,F,{len:160,th:24,amp:9,lift:26,n:24,body:['#8ac86a','#3a8a3a','#14401a'],belly:'rgba(240,230,160,.6)',
  pat:(x,px,py,r,i)=>{if(i%3===0)trisquel(x,px,py-r*.1,r*.28,'#1a4a1a',1)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-8-8C2-12 14-10 20-3C21 2 15 6 2 6C-6 6-10 2-8-8Z',lg(x,0,-12,0,6,['#9ad87a','#2a7a2a']),1.8);
   ln(x,'M0-8C-10-18 -16-4 -8 0C-2 2 0-4-4-6',OL,6);ln(x,'M0-8C-10-18 -16-4 -8 0C-2 2 0-4-4-6','#e8d8a8',4);C(x,8,-4,2.4,'#ffe040',1);E(x,8,-4,.6,1.8,'#000');
   if(F.atk){sh(x,'M6 3L22 0 20 8 8 6Z','#8a1a1a',1);ln(x,'M20 4l6-2M20 4l6 2','#c02020',1)}x.restore()}}),44);

 // ===== Cervo de Cernunnos =====
 R('cervo',200,180,.48,(x,F)=>{const t=G_T();quad(x,F,{L:80,H:30,lh:30,stride:9,lw:5.6,body:['#b8804a','#8a5428','#4a2a10'],belly:'#e8d0b0',leg:'#8a5428',legF:'#4a2a10',foot:hoof,
  pat:(x,y0,L,H)=>torc(x,L*.36,y0-H*.6,7),tail:(x,tx,ty)=>sh(x,'M'+tx+' '+ty+'l-5-4 0 7Z','#fff',1),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-6,hy);sh(x,'M-4 6C-2-6 4-18 10-22C16-24 22-20 24-14C22-10 16-10 12-10C10-4 8 2 6 8Z',lg(x,0,-24,0,8,['#c88a50','#8a5428']),1.6);
   for(const s of[0,5]){const d='M'+(8+s)+' -22C'+(4+s)+' -34 '+(10+s)+' -44 '+(2+s)+' -56M'+(6+s)+' -32l-9-6M'+(7+s)+' -40l8-6M'+(5+s)+' -48l-7-5M'+(4+s)+' -53l6-4';ln(x,d,OL,3.8);ln(x,d,'#e8d8b8',2.2)}
   x.save();x.globalCompositeOperation='lighter';glow(x,10,-46,18,'rgba(160,255,140,'+(F.atk?.5:.18)+')');x.restore();C(x,14,-17,1.8,'#120c08');C(x,23,-14,1.4,'#1a0a06');sh(x,'M4-20l-5-3 4 6Z','#8a5428',1);x.restore()}})},32);

 // ===== Touro de Gundestrup =====
 R('touro',200,160,.5,(x,F)=>quad(x,F,{L:92,H:42,lh:22,stride:7,lw:9.4,body:['#6a5a4a','#3a2e24','#1a1410'],belly:'#5a4a3a',leg:'#3a2e24',legF:'#1a1410',foot:hoof,
  pat:(x,y0,L,H)=>{sh(x,'M10 '+(y0-H*.95)+'C14 '+(y0-H*1.25)+' 30 '+(y0-H*1.25)+' 34 '+(y0-H*.85)+'Z','#4a3e32',1.4);for(let i=0;i<5;i++){x.beginPath();x.arc(-L*.32+i*L*.14,y0-H*.6,4,0,7);x.strokeStyle='#c8c8d0';x.lineWidth=1.6;x.stroke();C(x,-L*.32+i*L*.14,y0-H*.6,1.2,'#c8c8d0')}},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*3;ln(x,'M'+tx+' '+ty+'C'+(tx-8)+' '+(ty+8)+' '+(tx-6)+' '+(ty+20+w)+' '+(tx-10)+' '+(ty+28+w),'#1a1410',2.4);E(x,tx-10,ty+30+w,2.4,4,'#1a1410',.8)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy+6);if(F.atk)x.translate(4,4);sh(x,'M-8-12C4-16 18-12 22-2C24 6 20 10 12 10C2 10-6 4-8-12Z',lg(x,0,-16,0,10,['#6a5a4a','#2a2018']),1.8);
   for(const s of[0,6]){ln(x,'M'+(s-2)+' -12C'+(s-12)+' -16 '+(s-10)+' -28 '+(s)+' -32',OL,5);ln(x,'M'+(s-2)+' -12C'+(s-12)+' -16 '+(s-10)+' -28 '+(s)+' -32','#d8d8e0',3)}
   C(x,10,-6,2,F.atk?'#ff3020':'#120c08');E(x,19,4,4,3,'#5a4a3a',1);torc(x,4,2,8);x.restore()}}),38);

 // ===== Torc Triath, Rei dos Javalis =====
 R('twrch',200,150,.5,(x,F)=>quad(x,F,{L:84,H:40,lh:14,stride:6,lw:8,body:['#5a4a42','#2e2420','#141010'],belly:'#3a2e28',leg:'#2e2420',legF:'#141010',foot:hoof,
  pat:(x,y0,L,H)=>{for(let i=0;i<14;i++){const px=-L*.42+i*L*.065;ln(x,'M'+px+' '+(y0-H*.92)+'l'+(-2)+' '+(-8-Math.sin(i)*3),'#6a5a52',2)}},
  tail:(x,tx,ty)=>ln(x,'M'+tx+' '+ty+'c-4 2-6 6-4 8','#2e2420',2),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-2,hy+6);sh(x,'M-8-14C4-18 18-10 24-2C26 4 24 8 18 8C6 8-6 4-8-14Z',lg(x,0,-18,0,8,['#5a4a42','#1e1814']),1.8);E(x,24,2,4,4.6,'#7a5a52',1.2);
   for(const s of[0,4]){ln(x,'M'+(16+s)+' 4C'+(18+s)+' -4 '+(14+s)+' -8 '+(12+s)+' -12',OL,4);ln(x,'M'+(16+s)+' 4C'+(18+s)+' -4 '+(14+s)+' -8 '+(12+s)+' -12','#f8f0d8',2.4)}
   C(x,8,-8,2.2,'#ff3020');sh(x,'M-2-14l-2-6 6 3Z','#2e2420',1);
   x.save();x.translate(2,-18);sh(x,'M-6 0L6 0 6 3-6 3Z',GOLD,1);for(let i=0;i<5;i++)ln(x,'M'+(-5+i*2.5)+' 3l0 3',GOLD,1);ln(x,'M8 2l6-8M10 2l6-6',OL,2.4);ln(x,'M8 2l6-8M10 2l6-6','#d8dce8',1.2);x.restore();x.restore()}}),36);

 // ===== Guardião do Ogham (druida) =====
 R('ogham',170,210,.52,(x,F)=>{const t=G_T();sh(x,'M-40 0L-38-44-32-48-28 0Z','#8a867a',1.4);for(let i=0;i<5;i++){x.save();x.globalCompositeOperation='lighter';ln(x,'M-34 '+(-10-i*7)+'l'+(i%2?5:-3)+' 0','rgba(140,255,160,'+(.5+.4*Math.sin(t*2+i))+')',1.6);x.restore()}ln(x,'M-34-2L-34-46','#5a564c',1);
  hum(x,F,{skin:SKIN,body:['#f0f0e8','#b8b8a8'],leg:28,tor:30,sw:26,ww:22,arm:15,aw:6,lw:6,hr:10,
   lower:(x,F,hip)=>{sh(x,'M-11 '+hip+'L11 '+hip+' 15-1-15-1Z',lg(x,0,hip,0,0,['#f0f0e8','#a8a898']),1.6);ln(x,'M0 '+hip+'L0-1','rgba(0,0,0,.15)',1.4)},
   garb:(x,top,hip,sw,ww)=>{ln(x,'M'+(-ww/2)+' '+(hip-8)+'L'+(ww/2)+' '+(hip-8),'#6aa83a',2.6);torc(x,0,top+2,7)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-11 4C-13-10-6-16 2-16C10-16 13-10 11 4L8 2C8-6 4-10 0-10C-4-10-8-6-8 2Z','#f0f0e8',1.2);C(x,0,0,8,lg(x,0,-8,0,8,['#f0c898','#c08a5c']),1.4);
    sh(x,'M-7 2C-8 14-2 22 2 22C6 22 10 14 8 2C4 5-4 5-7 2Z','#e8e8e0',1.2);C(x,4,-2,1.4,'#1a0a06');sh(x,'M-8-10C-4-14 4-14 8-10L6-8-6-8Z','#6aa83a',1);x.restore()},
   weapon:(x,hx,hy,a,F)=>cajado(x,hx,hy,a,F)})},24);

 // ===== Cavalo Solar (Belenus) =====
 R('cavsolar',200,160,.5,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,0,-40,56,'rgba(255,200,80,.25)');x.restore();
  cavalo(x,F,{c:['#fffaf0','#f0e0b0','#b8a070'],belly:'#fffaf0',mane:'#ffc040',
   pat:(x,y0,L,H)=>{x.save();x.translate(-2,y0-H*.6);x.rotate(t);C(x,0,0,8,'rgba(0,0,0,0)',0);x.beginPath();x.arc(0,0,8,0,7);x.strokeStyle=OL;x.lineWidth=3.6;x.stroke();x.strokeStyle=GOLD;x.lineWidth=2;x.stroke();for(let i=0;i<4;i++){x.rotate(PI/4);ln(x,'M-8 0L8 0',GOLD,1.6)}x.restore()},
   maneFx:(x)=>{for(let i=0;i<3;i++){const w=Math.sin(t*6+i)*3;sh(x,'M-4 4C-4-8 2-20 10-28C'+(4+w)+' -18 '+w+' -6 '+(2+i*2)+' 6Z',['#ffe060','#ffb020','#ff7a10'][i],.6)}}})},34);

 // ===== Égua de Epona =====
 R('eguaepona',200,160,.5,(x,F)=>cavalo(x,F,{c:['#e8e4e0','#b8b0a8','#7a7068'],belly:'#f8f4f0',mane:'#5a4a42',
  pat:(x,y0,L,H)=>{for(let i=0;i<9;i++)C(x,-L*.3+i*L*.07,y0-H*(.55+(i%3)*.12),2.2,'#a8a098');sh(x,'M-12 '+(y0-H)+'L10 '+(y0-H)+' 8 '+(y0-H*.4)+' -10 '+(y0-H*.4)+'Z','#7a2a5a',1.2);ln(x,'M-12 '+(y0-H*.4)+'L8 '+(y0-H*.4),GOLD,1.6)},
  extra:(x)=>{for(let i=0;i<5;i++)C(x,2+i*2.4,-6+Math.sin(i)*2,2,i%2?'#ffd030':'#ff9ad0',.6)}}),34);

 // ===== Enbarr, Cavalo de Manannán (corre sobre as ondas) =====
 R('kelpie',190,160,.5,(x,F)=>{const t=G_T();for(let i=0;i<5;i++){const w=Math.sin(t*3+i)*2;sh(x,'M'+(-50+i*22)+' -2C'+(-44+i*22)+' '+(-10+w)+' '+(-36+i*22)+' '+(-10+w)+' '+(-30+i*22)+' -2Z','rgba(200,240,255,.8)',.8)}
  x.translate(0,-6);cavalo(x,F,{c:['#9ad8d8','#4a9aa8','#1a4a5a'],belly:'#d8f4f4',mane:'#e8f8ff',eye:'#1a3a5a',
   pat:(x,y0,L,H)=>{for(let i=0;i<5;i++){x.beginPath();x.arc(-L*.3+i*L*.14,y0-H*.5,5,PI,0);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1.4;x.stroke()}},
   maneFx:(x)=>{for(let i=0;i<4;i++){const w=Math.sin(t*4+i)*3;C(x,-4+w-i*3,-6-i*6,2.4,'rgba(230,250,255,.9)',.6)}}});x.translate(0,6)},34);

 // ===== Gigante Anguípede (pernas de serpente) =====
 R('angui',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:SKIN,body:['#e8b888','#a8784a'],leg:30,tor:34,sw:34,ww:26,arm:17,aw:8.4,lw:9,hr:12,
  lower:(x,F,hip)=>{for(const s of[-1,1]){const w=F.walk?Math.sin(F.ph+(s>0?PI:0))*6:Math.sin(t*2+s)*3;const d='M'+(s*5)+' '+hip+'C'+(s*8)+' '+(hip+14)+' '+(s*20+w)+' -14 '+(s*22+w)+' -4C'+(s*24+w)+' 2 '+(s*32)+' -2 '+(s*34)+' -10';
   ln(x,d,OL,11);ln(x,d,s>0?'#5a8a3a':'#3a6a2a',8);x.save();x.translate(s*34,-10);C(x,s*2,-2,5,'#5a8a3a',1.2);C(x,s*3.4,-3,1.2,'#ffe040');x.restore()}},
  garb:(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2)+' '+(hip+4)+' '+(-ww/2)+' '+(hip+4)+'Z','#5a8a3a',1.2);for(let i=0;i<4;i++)ln(x,'M'+(-ww/2+i*ww/3)+' '+(hip-4)+'l3 6','#3a6a2a',1.2)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<7;i++){const a=-PI*.9+i*PI*.13;ln(x,'M0-4Q'+Math.cos(a)*10+' '+(Math.sin(a)*12)+' '+Math.cos(a)*16+' '+(Math.sin(a)*14+8),'#5a3a1a',2.6)}C(x,0,0,12,lg(x,0,-12,0,12,['#f0c898','#a8784a']),1.6);
   sh(x,'M-8 4C-10 14-2 20 2 20C6 20 12 14 10 4C6 7-4 7-8 4Z','#5a3a1a',1.2);C(x,5,-2,2,F.atk?'#ff3020':'#1a0a06');x.restore()},weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);sh(x,'M-8-6L8-8 10 6-6 8Z','#8a867a',1.4);x.restore()}})},30);

 // ===== Y Ddraig Goch, o Dragão Vermelho =====
 R('ddraig',220,190,.48,(x,F)=>{const t=G_T(),fl=Math.sin(F.walk?F.ph:t*2)*.5;x.translate(0,-34);
  batWing(x,6,-34,58,'#a01a10',fl,1);
  serp(x,F,{len:150,th:22,amp:10,lift:20,n:22,body:['#f04a2a','#b81a10','#5a0a06'],belly:'rgba(255,210,120,.85)',
   pat:(x,px,py,r,i)=>{if(i%2===0)sh(x,'M'+(px-3)+' '+(py-r*.45)+'l3-5 3 5Z','#5a0a06',.8);if(i===8||i===15){const w=Math.sin(t*4+i)*3;limb(x,[[px,py+r*.3],[px+3,py+r*.3+9+w],[px+9,py+r*.3+11+w]],'#b81a10',3.4);for(let k=0;k<3;k++)ln(x,'M'+(px+9)+' '+(py+r*.3+11+w)+'l'+(2+k)+' '+(k*1.4-1),'#f0e0c0',1)}},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx-2,hy);const o=F.atk?6:0;sh(x,'M-8-8C2-14 16-12 26-6L28-2C18 0 4 2-6 2Z',lg(x,0,-14,0,2,['#f05a3a','#a01a10']),1.6);sh(x,'M-6 2L26 0C24 '+(5+o)+' 10 '+(7+o)+'-4 '+(6+o)+'Z','#a01a10',1.4);
    for(let i=0;i<4;i++){sh(x,'M'+(6+i*4)+' -1l1 2.4 1-2.4Z','#fff');sh(x,'M'+(6+i*4)+' '+(3+o)+'l1-2.4 1 2.4Z','#fff')}for(const s of[0,5])ln(x,'M'+(-2+s)+' -11L'+(-12+s)+' -22',OL,3.6),ln(x,'M'+(-2+s)+' -11L'+(-12+s)+' -22','#f0e0c0',2);
    C(x,8,-7,2.4,'#ffe040',1);E(x,8,-7,.6,1.8,'#000');x.restore();if(F.atk){x.save();x.globalCompositeOperation='lighter';for(let i=0;i<4;i++)glow(x,hx+30+i*10,hy+4+i*2,12+i*3,'rgba(255,'+(160-i*30)+',40,.7)');x.restore()}}});
  batWing(x,6,-34,64,'#d02a18',fl,0);x.translate(0,34)},40);

 // ===== Golem da Forja (Goibniu) =====
 R('golem',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:['#8a7a6a','#5a4a3a','#2a2018'],body:['#6a5a4a','#2a2018'],leg:32,tor:36,sw:38,ww:28,arm:17,aw:9.4,lw:10,hr:11,bobK:.8,
  garb:(x,top,hip,sw,ww)=>{for(let i=0;i<5;i++)C(x,-sw/2+5+i*(sw-10)/4,top+5,1.8,BRONZE,.6);sh(x,'M-9 '+(top+12)+'L9 '+(top+12)+' 7 '+(top+26)+' -7 '+(top+26)+'Z','#1a1008',1.4);
   x.save();x.globalCompositeOperation='lighter';glow(x,0,top+19,18,'rgba(255,140,30,'+(.5+.3*Math.sin(t*5))+')');x.restore();sh(x,'M-6 '+(top+14)+'L6 '+(top+14)+' 5 '+(top+24)+' -5 '+(top+24)+'Z',rg(x,0,top+19,8,['#fff0a0','#ff8a20','#c8281a']),0);
   for(let i=0;i<3;i++)ln(x,'M-8 '+(top+16+i*4)+'L8 '+(top+16+i*4),'#2a2018',1.2)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-10 8L-11-8-6-12 6-12 11-8 10 8Z',lg(x,0,-12,0,8,['#9a8a7a','#4a3a2a']),1.8);ln(x,'M-8-2L8-2',OL,3.4);x.save();x.globalCompositeOperation='lighter';ln(x,'M-6-2L6-2','rgba(255,160,40,.9)',2.2);x.restore();for(const s of[-1,1])C(x,s*8,-10,1.6,BRONZE,.6);x.restore()},
  weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-26',OL,5.4);ln(x,'M0 8L0-26','#6a4a2a',3.4);sh(x,'M-10-24L10-24 10-34-10-34Z',lg(x,0,-34,0,-24,['#9aa0a8','#4a5058']),1.6);x.restore()}})},30);

 // ===== Espírito do Rio =====
 R('esprio',170,210,.52,(x,F)=>{const t=G_T();x.save();x.globalAlpha=.85;x.save();x.globalCompositeOperation='lighter';glow(x,0,-50,44,'rgba(100,200,255,.25)');x.restore();
  hum(x,F,{skin:['#a8e0f0','#5aa8c8','#2a6a8a'],body:['#8ad0e8','#2a7aa0'],leg:28,tor:28,sw:22,ww:18,arm:15,aw:5,lw:5,hr:10,
   lower:(x,F,hip)=>{const w=Math.sin(t*3)*4;sh(x,'M-10 '+hip+'L10 '+hip+'C14 '+(hip+14)+' 18 -4 '+(22+w)+' -1L'+(-22+w)+' -1C-16-4-14 '+(hip+14)+' -10 '+hip+'Z',lg(x,0,hip,0,0,['#8ad0e8','#2a7aa0']),1.4);for(let i=0;i<3;i++){x.beginPath();x.arc(-12+i*12+w,-4,5,PI,0);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=1.4;x.stroke()}},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<8;i++){const w=Math.sin(t*2+i)*3;ln(x,'M0-4C'+(-8+i*2)+' 0 '+(-14+i*3+w)+' 12 '+(-18+i*3+w)+' 24','#c8f0ff',2)}C(x,0,0,9,lg(x,0,-9,0,9,['#c8f0ff','#5aa8c8']),1.4);C(x,4,-1,1.6,'#1a4a6a');ln(x,'M2 5l4 0','#2a6a8a',1.2);x.restore()},
   weapon:(x,hx,hy,a,F)=>{for(let i=0;i<4;i++)C(x,hx+4+i*(F.atk?8:3),hy-2+Math.sin(t*4+i)*3,2,'rgba(160,230,255,.85)',.6)}});x.restore()},20);

 // ===== Cŵn Annwn (cães brancos de orelhas vermelhas) =====
 R('cwn',200,150,.5,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,0,-24,50,'rgba(200,220,255,.18)');x.restore();
  x.save();x.translate(-18,-12);x.scale(.84,.84);cao(x,{...F,leg:-F.leg,leg2:-F.leg2},{c:['#ffffff','#dcdce8','#9a9aaa'],belly:'#fff',ear:'#d02a1a',eye:'#ff3020'});x.restore();
  cao(x,F,{c:['#ffffff','#dcdce8','#9a9aaa'],belly:'#fff',ear:'#d02a1a',eye:'#ff3020'})},34);
}

// ================= Arte nova: criaturas romanas (22) =================
{const {sh,ln,lg,rg,OL,E,C,limb,glow,quad,serp,bird,wingShape,legs2,R,G_T,hum,wingsFeather,batWing,snakeHair,SKIN}=ART2,PI=Math.PI;
 const GOLD='#e8b830',RED='#b81a1a',BRONZE='#c8883a';
 const hoof=(x,fx,fy)=>E(x,fx+1,fy,3.6,2.2,'#2a2018',1);
 const louro=(x,cx,cy,r)=>{for(let i=0;i<7;i++){const a=PI*.9+i*PI*.2;sh(x,'M'+(cx+Math.cos(a)*r)+' '+(cy+Math.sin(a)*r)+'l2-3 2 3-2 3Z','#5a9a3a',.6)}};
 const cavalo=(x,F,o)=>quad(x,F,{L:86,H:34,lh:30,stride:10,lw:7.6,body:o.c,belly:o.belly,leg:o.c[1],legF:o.c[2],foot:hoof,pat:o.pat,
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*3;sh(x,'M'+tx+' '+(ty-2)+'C'+(tx-14)+' '+(ty+2)+' '+(tx-18)+' '+(ty+16+w)+' '+(tx-14)+' '+(ty+30+w)+'C'+(tx-8)+' '+(ty+18)+' '+(tx-4)+' '+(ty+8)+' '+tx+' '+(ty+4)+'Z',o.mane,1.4)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-4,hy+4);if(F.atk)x.rotate(-.3);if(o.maneFx)o.maneFx(x);sh(x,'M-6 6C-2-10 6-24 14-28C20-30 26-26 30-18C34-12 34-8 30-6C24-6 20-10 14-10C10-4 8 4 6 10Z',lg(x,0,-30,0,10,o.c),1.8);
   sh(x,'M-4 4C-2-10 4-22 12-28C8-18 6-6 4 6Z',o.mane,1.2);C(x,18,-20,1.8,'#120c08');sh(x,'M12-28l2-6 3 6Z',o.c[1],1);if(o.extra)o.extra(x);x.restore()}});
 const cavaleiro=(x,F,cols,star)=>{const b=-F.bob;x.save();x.translate(4,-62+b);sh(x,'M-8 14L8 14 6-4-6-4Z',lg(x,0,-4,0,14,cols),1.4);limb(x,[[-4,14],[-2,24],[2,30]],SKIN[1],4.4);
  const a=F.atk?-1.8:-.3;limb(x,[[4,-2],[4+Math.sin(a+PI)*-8,-2+Math.cos(a)*8],[4+Math.sin(a+PI)*-14,-2+Math.cos(a)*14]],SKIN[0],4);
  x.save();x.translate(4-Math.sin(a+PI)*14,-2+Math.cos(a)*14);x.rotate(a-.6);ln(x,'M0 10L0-30',OL,3.4);ln(x,'M0 10L0-30','#8a6a3a',1.8);sh(x,'M-2-30L0-38 2-30Z','#d8dce8',.8);x.restore();
  C(x,0,-10,6,lg(x,0,-16,0,-4,[SKIN[0],SKIN[1]]),1.4);sh(x,'M-6-12C-6-20 6-20 6-12Z','#f0f0f0',1.2);if(star){sh(x,'M0-26l1.4 3.6 3.8.2-3 2.4 1 3.6-3.2-2-3.2 2 1-3.6-3-2.4 3.8-.2Z',GOLD,.6)}C(x,3,-10,1,'#1a0a06');x.restore()};
 const galea=(x,col,crest)=>{sh(x,'M-10 0C-10-14 10-14 10 0L8 4-8 4Z',col,1.4);sh(x,'M-10 0L-12 8-7 6Z',col,1);sh(x,'M-8-10C-4-20 6-20 10-12C6-14 0-14-8-10Z',crest,1)};
 const lorica=(x,top,hip,sw,ww)=>{for(let i=0;i<4;i++)sh(x,'M'+(-sw/2+1)+' '+(top+3+i*6)+'L'+(sw/2-1)+' '+(top+3+i*6)+' '+(sw/2-2)+' '+(top+8+i*6)+' '+(-sw/2+2)+' '+(top+8+i*6)+'Z','#b8bcc8',1);
  for(let i=0;i<5;i++)sh(x,'M'+(-ww/2-2+i*(ww+4)/5)+' '+(hip-2)+'l'+((ww+4)/5-1)+' 0 0 12 '+(-(ww+4)/5+1)+' 0Z',RED,.8)};
 const toga=(cor)=>(x,top,hip,sw,ww)=>{sh(x,'M'+(-sw/2)+' '+(top+2)+'L'+(sw/2)+' '+(top+20)+' '+(sw/2)+' '+(top+26)+' '+(-sw/2)+' '+(top+8)+'Z',cor,1);ln(x,'M'+(-sw/2)+' '+(top+4)+'L'+(sw/2)+' '+(top+22),'#8a1a4a',1.6)};

 // ===== Águia de Júpiter =====
 R('aquila',190,160,.52,(x,F)=>bird(x,F,{alt:62,s:1.15,hover:1.2,
  wing:(x,far)=>wingShape(x,far,['#f0d070','#b8862a','#5a3a0a'],58,20,(x,l,w)=>{for(let i=1;i<6;i++)ln(x,'M'+l*(.2+i*.13)+' '+(-w*(.18+i*.16))+'l'+l*.05+' '+w*.5,'rgba(0,0,0,.3)',1.6)}),
  tail:(x)=>sh(x,'M-14-2L-40 6-42-4-14-8Z','#8a6018',1.6),
  body:(x,F)=>{sh(x,'M-18-4C-14-14 6-16 16-10C22-4 18 6 8 8C-6 10-18 6-18-4Z',lg(x,0,-16,0,10,['#c8963a','#6a4210']),2);limb(x,[[2,6],[6,14]],'#e8c040',3);
   x.save();x.translate(6,18);x.save();x.globalCompositeOperation='lighter';glow(x,0,0,F.atk?18:9,'rgba(255,240,140,.8)');x.restore();ln(x,'M-8-2L-2 2-4 4 4 8',OL,3.4);ln(x,'M-8-2L-2 2-4 4 4 8','#fff0a0',2);x.restore()},
  head:(x,F)=>{x.save();x.translate(18,-12);sh(x,'M-8 4C-10-6-2-12 6-11C12-10 14-4 12 4C6 8-4 8-8 4Z',lg(x,0,-12,0,6,['#f0e0b0','#b8862a']),1.8);louro(x,0,-2,9);C(x,4,-4,2.4,'#ffcc40',1);C(x,4.4,-4,1.1,'#000');sh(x,'M9-5C16-6 19-1 16 4L11 1Z','#f0c020',1.2);x.restore()}}),26);

 // ===== Cavaleiros do Lago Regilo (Dióscuros) =====
 R('dioscuro',200,190,.48,(x,F)=>{const F2={...F,leg:-F.leg,leg2:-F.leg2};x.save();x.translate(-16,-10);x.scale(.85,.85);cavalo(x,F2,{c:['#f0f0f0','#c8c8d0','#8a8a96'],belly:'#fff',mane:'#d8d8e0'});cavaleiro(x,F2,['#c8281a','#8a1a10'],1);x.restore();
  cavalo(x,F,{c:['#ffffff','#dcdce4','#9a9aa8'],belly:'#fff',mane:'#e8e8f0',pat:(x,y0,L,H)=>sh(x,'M-12 '+(y0-H)+'L10 '+(y0-H)+' 8 '+(y0-H*.4)+' -10 '+(y0-H*.4)+'Z',RED,1.2)});cavaleiro(x,F,['#c8281a','#8a1a10'],1)},38);

 // ===== Touro Branco do Capitólio =====
 R('tourocap',200,160,.5,(x,F)=>quad(x,F,{L:92,H:42,lh:22,stride:7,lw:9.4,body:['#ffffff','#e0dcd8','#a8a0a0'],belly:'#f8f4f0',leg:'#e0dcd8',legF:'#a8a0a0',foot:hoof,
  pat:(x,y0,L,H)=>{sh(x,'M-14 '+(y0-H)+'L14 '+(y0-H)+' 12 '+(y0-H*.3)+' -12 '+(y0-H*.3)+'Z','#c8281a',1.2);for(let i=0;i<3;i++)ln(x,'M'+(-10+i*10)+' '+(y0-H)+'l0 '+(H*.7),'#fff',1.4);ln(x,'M-14 '+(y0-H*.98)+'L14 '+(y0-H*.98),GOLD,2)},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*3;ln(x,'M'+tx+' '+ty+'C'+(tx-8)+' '+(ty+8)+' '+(tx-6)+' '+(ty+20+w)+' '+(tx-10)+' '+(ty+28+w),'#a8a0a0',2.4);E(x,tx-10,ty+30+w,2.4,4,'#6a6060',.8)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy+6);if(F.atk)x.translate(4,4);sh(x,'M-8-12C4-16 18-12 22-2C24 6 20 10 12 10C2 10-6 4-8-12Z',lg(x,0,-16,0,10,['#ffffff','#c8c0bc']),1.8);
   for(const s of[0,6]){ln(x,'M'+(s-2)+' -12C'+(s-12)+' -16 '+(s-10)+' -28 '+(s)+' -32',OL,5);ln(x,'M'+(s-2)+' -12C'+(s-12)+' -16 '+(s-10)+' -28 '+(s)+' -32',GOLD,3)}
   C(x,10,-6,2,'#120c08');E(x,19,4,4,3,'#e8b0a0',1);for(let i=0;i<5;i++)C(x,-2+i*3,4+Math.sin(i)*1.4,2.2,i%2?'#ffd030':'#5a9a3a',.6);sh(x,'M-4-14L-6-22-2-16Z','#c8281a',.8);x.restore()}}),38);

 // ===== Lupa Capitolina (com os gêmeos) =====
 R('lupa',190,130,.52,(x,F)=>{quad(x,F,{L:76,H:24,lh:22,stride:8,lw:6,body:['#c8a070','#8a6a3a','#4a3418'],belly:'#d8b888',leg:'#8a6a3a',legF:'#4a3418',foot:(x,fx,fy)=>E(x,fx+1,fy,3.6,1.8,'#8a6a3a',.8),
  pat:(x,y0,L,H)=>{for(let i=0;i<6;i++)ln(x,'M'+(-L*.3+i*L*.12)+' '+(y0-H*.95)+'C'+(-L*.3+i*L*.12-3)+' '+(y0-H*.7)+' '+(-L*.3+i*L*.12+2)+' '+(y0-H*.6)+' '+(-L*.3+i*L*.12)+' '+(y0-H*.5),'#6a4a22',1.6)},
  tail:(x,tx,ty,F)=>sh(x,'M'+tx+' '+ty+'C'+(tx-12)+' '+(ty+4)+' '+(tx-18)+' '+(ty+12)+' '+(tx-24)+' '+(ty+16)+'C'+(tx-14)+' '+(ty+14)+' '+(tx-6)+' '+(ty+8)+' '+tx+' '+(ty+4)+'Z','#8a6a3a',1.2),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);sh(x,'M-6 2C-6-6 4-9 10-5C14-3 22-1 24 2C18 6 6 6-6 2Z',lg(x,0,-9,0,6,['#d8b080','#6a4a22']),1.5);for(const s of[-2,4])sh(x,'M'+(s-2)+' -5l1-8 4 6Z','#8a6a3a',1.1);
   C(x,6,-2,1.8,'#1a0a06');C(x,23,1,1.5,'#1a0a06');if(F.atk){sh(x,'M8 4L22 3 18 8Z','#8a1a1a',.8);sh(x,'M10 4l1 2 1-2ZM16 4l1 2 1-2Z','#fff')}x.restore()}});
  if(!F.walk)for(const s of[-12,8]){x.save();x.translate(s,-7);x.scale(1.7,1.7);E(x,0,0,5,3.2,SKIN[0],1);C(x,4,-3,3,SKIN[0],1);sh(x,'M2-5C3-7 6-7 7-5','#5a3a1a',.8);C(x,5,-3.4,.7,'#1a0a06');limb(x,[[2,-2],[5,-8]],SKIN[1],1.8);x.restore()}},30);

 // ===== Pica-pau de Marte =====
 R('picus',200,175,.5,(x,F)=>bird(x,F,{alt:64,s:1.05,hover:1.6,
  wing:(x,far)=>wingShape(x,far,['#4a4a3a','#22221a','#0a0a08'],42,14,(x,l,w)=>{for(let i=1;i<5;i++)C(x,l*(.3+i*.14),-w*(.3+i*.14),1.6,'#f0f0e8')}),
  tail:(x)=>sh(x,'M-12-2L-28 4-28-6-12-8Z','#22221a',1.4),
  body:(x)=>{sh(x,'M-14-4C-10-14 6-16 14-10C20-4 16 6 6 8C-6 10-14 6-14-4Z',lg(x,0,-16,0,10,['#3a3a2a','#121208']),2);sh(x,'M2-2C10-2 14 2 10 6C4 8-2 6-4 2Z','#f0e8d8',1)},
  head:(x,F)=>{x.save();x.translate(14,-12);C(x,0,0,6.4,'#1a1a12',1.6);sh(x,'M-6-2C-6-12 4-12 6-4C2-6-2-6-6-2Z','#e8201a',1.2);sh(x,'M-4 2L6 2 4 5-4 4Z','#f0f0e8',.6);C(x,2,-1,1.4,'#fff');C(x,2,-1,.7,'#000');
   const L=F.atk?20:15;ln(x,'M5 0L'+L+' 0',OL,3.4);ln(x,'M5 0L'+L+' 0','#3a3a3a',2);x.restore()}}),20);

 // ===== Cavalo de Outubro (cavalo de guerra) =====
 R('equusoct',200,160,.5,(x,F)=>cavalo(x,F,{c:['#6a4a3a','#3a2418','#1a0e08'],belly:'#5a3a2a',mane:'#0e0804',
  pat:(x,y0,L,H)=>{sh(x,'M-16 '+(y0-H)+'L14 '+(y0-H)+' 12 '+(y0-H*.3)+' -14 '+(y0-H*.3)+'Z',RED,1.4);for(let i=0;i<6;i++)C(x,-12+i*5,y0-H*.32,1.6,GOLD,.6);sh(x,'M-10 '+(y0-H*1.05)+'L8 '+(y0-H*1.05)+' 8 '+(y0-H*.9)+' -10 '+(y0-H*.9)+'Z','#5a3a1a',1)},
  extra:(x)=>{sh(x,'M14-26L28-18 30-8 24-6 14-12Z','#b8bcc8',1.2);for(let i=0;i<5;i++)ln(x,'M12-28l'+(-2+i)+' -8',RED,2);C(x,20,-18,1.6,GOLD)}}),34);

 // ===== Guardião do Paládio (estátua de bronze) =====
 R('guardpal',170,210,.52,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,0,-60,46,'rgba(255,210,120,'+(F.atk?.35:.15)+')');x.restore();
  hum(x,F,{skin:['#e0a860','#a8703a','#5a3410'],body:['#d8a060','#7a4a18'],legC:['#c8904a','#7a4a18'],leg:30,tor:32,sw:30,ww:22,arm:16,aw:7,lw:8,hr:10,bobK:.6,
   lower:(x,F,hip)=>{sh(x,'M-12 '+hip+'L12 '+hip+' 15-1-15-1Z',lg(x,0,hip,0,0,['#d8a060','#7a4a18']),1.6);for(let i=0;i<4;i++)ln(x,'M'+(-9+i*6)+' '+(hip+2)+'l'+(i-1.5)*2+' '+(-hip-4),'#7a4a18',1.2)},
   garb:(x,top,hip,sw,ww)=>{sh(x,'M'+(-sw/2+2)+' '+(top+2)+'L'+(sw/2-2)+' '+(top+2)+' '+(sw/2-4)+' '+(top+16)+' '+(-sw/2+4)+' '+(top+16)+'Z','#e8b870',1.2);C(x,0,top+9,4,'#a8703a',1);snakeHair(x,0,top+9,4,6,'#7a4a18')},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,2,9,lg(x,0,-8,0,12,['#e8b070','#a8703a']),1.4);C(x,4,1,1.4,'#5a3410');x.translate(0,-2);galea(x,'#c8904a','#c8281a');x.restore()},
   offhand:(x,hx,hy)=>{x.save();x.translate(hx,hy);E(x,0,0,10,12,lg(x,-10,-12,10,12,['#f0c070','#8a5a20']),1.6);C(x,0,0,3,'#5a3410',1);x.restore()},
   weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 16L0-40',OL,4.4);ln(x,'M0 16L0-40','#a8703a',2.6);sh(x,'M-3-40L0-50 3-40Z','#f0c070',1);x.restore()}})},26);

 // ===== Mocho de Minerva =====
 R('mocho',200,175,.5,(x,F)=>{const fl=F.walk||F.atk;bird(x,F,{alt:fl?64:40,s:1.1,hover:fl?1:0,
  wing:(x,far)=>wingShape(x,far,['#b8a080','#6a5438','#3a2a18'],40,15,(x,l,w)=>{for(let i=1;i<5;i++)C(x,l*(.3+i*.14),-w*(.3+i*.12),1.4,'#f0e8d8')}),
  tail:(x)=>sh(x,'M-12-2L-24 4-24-6-12-8Z','#6a5438',1.4),
  body:(x)=>{E(x,-1,-5,14,11,lg(x,0,-16,0,6,['#b8a080','#6a5438']),2);for(let i=0;i<5;i++)ln(x,'M'+(-6+i*3)+' -8l0 5','#f0e8d8',1.2);limb(x,[[2,6],[4,11]],'#c8b090',2.2)},
  head:(x,F)=>{x.save();x.translate(10,-15);C(x,0,0,9,lg(x,0,-9,0,9,['#c8b090','#6a5438']),1.6);for(let i=0;i<5;i++)C(x,-5+i*2.6,-5,1,'#f0e8d8');for(const s of[-3.6,3.6]){C(x,s,0,3.6,'#f0e8d8',1);C(x,s,0,2.4,F.atk?'#ff6020':'#f0c020');C(x,s,0,1.2,'#000')}sh(x,'M-1 3L1 3 0 6Z','#3a2a1a',1);x.restore();
   x.save();x.globalCompositeOperation='lighter';glow(x,10,-24,10,'rgba(200,220,255,.4)');x.restore()}})},22);

 // ===== Aracne, a Tecelã (aranha) =====
 R('aracne',190,150,.55,(x,F)=>{const t=G_T(),ph=F.walk?F.ph:0,b=-F.bob;x.save();x.globalAlpha=.45;for(let i=0;i<9;i++){const a=-PI+i*PI/8;ln(x,'M-14-26L'+(-14+Math.cos(a)*44)+' '+(-26+Math.sin(a)*44),'#f0f0f0',.8)}for(let r=10;r<46;r+=9){x.beginPath();x.arc(-14,-26,r,-PI,0);x.strokeStyle='#f0f0f0';x.lineWidth=.8;x.stroke()}x.restore();x.scale(1.3,1.3);
  const pata=(i,far)=>{const s=Math.sin(ph*2+i*1.4+(far?PI:0))*4,bx=-6+i*5,dir=i<2?-1:1;limb(x,[[bx,-18+b],[bx+dir*10,-30+b],[bx+dir*18+s,-1]],far?'#3a2a3a':'#5a3a5a',2.6)};
  for(let i=0;i<4;i++)pata(i,1);E(x,-16,-20+b,16,13,lg(x,-16,-33,-16,-7,['#7a4a7a','#2a1a2a']),1.8);for(let i=0;i<3;i++)sh(x,'M'+(-22+i*6)+' '+(-26+b)+'l3 6-3 3-3-3Z','#e8b830',.6);
  C(x,4,-20+b,8,lg(x,0,-28,0,-12,['#8a5a8a','#3a2a3a']),1.6);for(let i=0;i<4;i++)C(x,6+(i%2)*3,-23+b+Math.floor(i/2)*3,1.2,F.atk?'#ff3030':'#f0e040');for(let i=0;i<4;i++)pata(i,0);
  x.save();x.translate(8,-38+b);C(x,0,0,6,SKIN[0],1.2);sh(x,'M-6-2C-8-10 6-12 7-4C4-6-2-6-6-2Z','#3a1a2a',1);C(x,2,0,1,'#1a0a06');x.restore();sh(x,'M4-28L12-28 10-42 6-42Z','#8a3a8a',1)},26);

 // ===== Guardião Bifronte (Jano) =====
 R('portao',170,210,.52,(x,F)=>{const t=G_T();sh(x,'M-40-2L-40-74C-40-92-20-96-20-96L-20-2Z','rgba(160,150,130,.55)',1);hum(x,F,{skin:SKIN,body:['#f0ece0','#b8b098'],leg:30,tor:32,sw:28,ww:22,arm:16,aw:6.4,lw:7,hr:11,
  garb:toga('#f0ece0'),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,11,lg(x,0,-11,0,11,[SKIN[0],SKIN[1]]),1.6);sh(x,'M-11 2C-12 14-6 18-2 18L-2 4Z','#c8c0b0',1);sh(x,'M11 2C12 14 6 18 2 18L2 4Z','#5a4a3a',1);
   C(x,6,-2,1.6,'#1a0a06');C(x,-6,-2,1.6,'#1a0a06');sh(x,'M11-2l4 2-4 2Z',SKIN[1],.8);sh(x,'M-11-2l-4 2 4 2Z',SKIN[1],.8);louro(x,0,-4,11);ln(x,'M0-11L0 11','rgba(0,0,0,.25)',1);x.restore()},
  offhand:(x,hx,hy)=>{x.save();x.translate(hx,hy);ln(x,'M0 0L0 12',OL,3.4);ln(x,'M0 0L0 12',GOLD,1.8);C(x,0,-3,3,'rgba(0,0,0,0)',0);x.beginPath();x.arc(0,-3,3,0,7);x.strokeStyle=GOLD;x.lineWidth=1.6;x.stroke();ln(x,'M0 10l3 0M0 8l2 0',GOLD,1.4);x.restore()},
  weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 14L0-36',OL,4.4);ln(x,'M0 14L0-36','#8a6a3a',2.6);C(x,0,-38,3,GOLD,1);x.restore()}})},24);

 // ===== Abutres do Augúrio =====
 const abutre=(x,F,dx,dy,s,ph)=>{x.save();x.translate(dx,dy);x.scale(s,s);bird(x,{...F,ph:(F.ph||0)+ph},{alt:60,hover:1,
  wing:(x,far)=>wingShape(x,far,['#7a6a5a','#3a2e24','#1a140e'],52,18,(x,l,w)=>{for(let i=1;i<6;i++)ln(x,'M'+l*(.2+i*.12)+' '+(-w*(.15+i*.15))+'l'+l*.05+' '+w*.5,'rgba(0,0,0,.4)',1.4)}),
  tail:(x)=>sh(x,'M-14-2L-30 4-30-8-14-8Z','#2a2018',1.4),
  body:(x)=>{sh(x,'M-14-4C-10-14 6-16 14-10C20-4 16 6 6 8C-6 10-14 6-14-4Z',lg(x,0,-16,0,10,['#5a4a3a','#221a12']),2);sh(x,'M6-12C10-14 16-12 18-8C14-6 8-6 4-8Z','#e8dcc8',1)},
  head:(x)=>{x.save();x.translate(18,-14);ln(x,'M-6 4C-2 0 0-4 2-6',OL,5);ln(x,'M-6 4C-2 0 0-4 2-6','#c89a8a',3);C(x,3,-7,5,'#c89a8a',1.2);C(x,5,-8,1.4,'#000');sh(x,'M7-8C12-8 14-4 12 0L9-4Z','#d8c890',1);x.restore()}});x.restore()};
 R('abutre',180,170,.52,(x,F)=>{abutre(x,F,-18,-16,.78,1.6);abutre(x,F,10,0,.95,0)},26);

 // ===== Gansos do Capitólio =====
 R('anser',200,175,.5,(x,F)=>{const g=(dx,dy,s,ph)=>{x.save();x.translate(dx,dy);x.scale(s,s);const b=-F.bob,Fp={...F,leg:F.walk?Math.sin(F.ph+ph):0};legs2(x,Fp,-10+b,['#f0901a','#c8701a'],2.6,10);
   E(x,0,-18+b,16,10,lg(x,0,-28,0,-8,['#ffffff','#d8d8e0']),1.8);sh(x,'M-14-20L-22-26-20-16Z','#e8e8f0',1);wingShape(x,0,['#ffffff','#e0e0e8','#b8b8c8'],22,8);
   x.save();x.translate(10,-22+b);const a=F.atk?.5:0;x.rotate(-a);ln(x,'M0 2C2-8 0-14 4-20',OL,6);ln(x,'M0 2C2-8 0-14 4-20','#fff',3.6);C(x,5,-21,4.4,'#fff',1.2);C(x,6,-22,1,'#000');sh(x,'M8-22L15-20 8-18Z','#f0901a',1);if(F.atk)for(let i=0;i<3;i++)ln(x,'M17 '+(-24+i*3)+'l5 '+(i-1)*2,'#fff',1.2);x.restore();x.restore()};
  g(-16,-8,.85,1.5);g(10,0,1,0)},28);

 // ===== Fogo Sagrado de Vesta =====
 R('chamav',170,210,.5,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,0,-40,50,'rgba(255,150,40,.35)');x.restore();
  sh(x,'M-20-2L20-2 16-10-16-10Z','#d8d0c0',1.4);sh(x,'M-16-10L16-10 14-20-14-20Z','#e8e0d0',1.4);E(x,0,-20,16,4,'#c8c0b0',1.2);
  const h=F.atk?1.3:1;for(let i=0;i<5;i++){const w=Math.sin(t*5+i*1.7)*4,hh=(30+i*6)*h;sh(x,'M'+(-12+i*4)+' -20C'+(-14+i*4)+' '+(-20-hh*.5)+' '+(-6+i*4+w)+' '+(-20-hh*.7)+' '+(-4+i*3+w)+' '+(-20-hh)+'C'+(2+i*2)+' '+(-20-hh*.6)+' '+(6+i)+' '+(-20-hh*.3)+' '+(4+i*2)+' -20Z',['#e8401a','#ff7a20','#ffb030','#ffe060','#fff4c0'][i],.6)}
  for(let i=0;i<4;i++){const d=(t*30+i*20)%60;x.save();x.globalAlpha=1-d/60;C(x,Math.sin(t*3+i)*10,-40-d,1.6,'#ffe060');x.restore()}},24);

 // ===== Dragões de Ceres (serpentes aladas) =====
 R('dragceres',200,160,.5,(x,F)=>{const t=G_T(),fl=Math.sin(F.walk?F.ph:t*2)*.5;x.translate(0,-26);batWing(x,0,-26,34,'#3a8a3a',fl,1);
  serp(x,F,{len:120,th:16,amp:10,lift:18,n:18,body:['#8ad06a','#3a8a3a','#14401a'],belly:'rgba(240,220,120,.7)',
   pat:(x,px,py,r,i)=>{if(i%3===0)ln(x,'M'+(px-2)+' '+(py-r*.4)+'l2-5 2 5',GOLD,1.2)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-8-7C2-11 14-9 20-3C21 2 15 6 2 6C-6 6-10 2-8-7Z',lg(x,0,-11,0,6,['#9ad87a','#2a7a2a']),1.6);for(let i=0;i<3;i++)ln(x,'M'+(-2+i*3)+' -8l-3-8',GOLD,1.4),E(x,-5+i*3,-17,1.4,2.4,GOLD);
    C(x,7,-3,2.2,'#ffe040',1);E(x,7,-3,.6,1.6,'#000');if(F.atk){sh(x,'M6 3L22 0 20 8 8 6Z','#8a1a1a',1)}x.restore()}});batWing(x,0,-26,38,'#5aaa4a',fl,0);x.translate(0,26)},36);

 // ===== Cerva de Diana =====
 R('cervadiana',190,160,.5,(x,F)=>{const t=G_T();quad(x,F,{L:70,H:24,lh:30,stride:9,lw:4.8,body:['#fff8f0','#e0d4c8','#a89888'],belly:'#fff',leg:'#e0d4c8',legF:'#a89888',foot:(x,fx,fy)=>E(x,fx+1,fy,3,2,GOLD,1),
  pat:(x,y0,L,H)=>{x.save();x.globalCompositeOperation='lighter';glow(x,0,y0-H*.6,30,'rgba(200,220,255,.25)');x.restore()},
  tail:(x,tx,ty)=>sh(x,'M'+tx+' '+ty+'l-5-4 0 7Z','#fff',1),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-6,hy);sh(x,'M-4 6C-2-6 4-18 10-22C16-24 22-20 24-14C22-10 16-10 12-10C10-4 8 2 6 8Z',lg(x,0,-24,0,8,['#fffaf4','#d0c4b8']),1.6);
   for(const s of[0,4]){const d='M'+(8+s)+' -22C'+(6+s)+' -30 '+(10+s)+' -34 '+(6+s)+' -40M'+(7+s)+' -30l-5-3';ln(x,d,OL,3);ln(x,d,GOLD,1.6)}
   C(x,14,-17,1.8,'#2a3a6a');C(x,23,-14,1.4,'#1a0a06');sh(x,'M4-20l-5-3 4 6Z','#e0d4c8',1);sh(x,'M2-18C4-24 10-24 10-18Z','rgba(0,0,0,0)',0);x.beginPath();x.arc(6,-28,4,PI*.2,PI*1.2);x.strokeStyle='#e8e8ff';x.lineWidth=1.6;x.stroke();x.restore()}})},30);

 // ===== Galo de Mercúrio =====
 R('galomerc',200,175,.5,(x,F)=>{x.scale(1.3,1.3);const b=-F.bob,t=G_T();
  for(let i=0;i<4;i++){const w=Math.sin(t*2+i)*3;sh(x,'M-10 '+(-24+b)+'C-20 '+(-38+b+i*3)+' -32 '+(-30+b+i*4+w)+' -36 '+(-16+i*3+w)+'C-28 '+(-20+b+i*3)+' -20 '+(-22+b+i*2)+' -10 '+(-18+b)+'Z',['#2a4a2a','#1a1a3a','#3a6a3a','#2a2a5a'][i],1)}
  legs2(x,F,-12+b,['#e8c040','#c8a030'],2.6,12);E(x,0,-22+b,13,10,lg(x,0,-32,0,-12,['#e8a040','#a83a1a']),1.8);sh(x,'M-6-28C0-34 8-30 8-24L0-20Z','#f0c050',1);
  x.save();x.translate(10,-34+b+(F.atk?5:0));ln(x,'M-4 12C-2 6-1 2 0-2',OL,7);ln(x,'M-4 12C-2 6-1 2 0-2','#e8a040',4.4);C(x,1,-6,5.4,'#e8b050',1.4);
  sh(x,'M-3-10l1-5 2 3 2-4 1 4 2-2 0 4Z','#e8201a',1);sh(x,'M2-2C4 2 3 5 1 5C0 3 0 0 2-2Z','#e8201a',1);C(x,3,-7,1.3,'#000');sh(x,'M5-6L10-5 5-3Z','#e8c040',1);
  for(const s of[-1,1])sh(x,'M'+(-1+s*2)+' -10C'+(-4+s*2)+' -16 '+(-10)+' -16 '+(-10)+' -12C-6-12-3-11 '+(-1+s*2)+' -10Z','#f0f0f8',.8);x.restore()},24);

 // ===== Cavalos de Netuno =====
 R('cavnet',200,160,.5,(x,F)=>{const t=G_T();for(let i=0;i<5;i++){const w=Math.sin(t*3+i)*2;sh(x,'M'+(-50+i*22)+' -2C'+(-44+i*22)+' '+(-10+w)+' '+(-36+i*22)+' '+(-10+w)+' '+(-30+i*22)+' -2Z','rgba(200,240,255,.8)',.8)}
  x.translate(0,-6);cavalo(x,F,{c:['#e8f4f8','#a8c8d8','#5a8aa0'],belly:'#fff',mane:'#7ac8e0',
   pat:(x,y0,L,H)=>{for(let i=0;i<5;i++){x.beginPath();x.arc(-L*.3+i*L*.14,y0-H*.5,5,PI,0);x.strokeStyle='rgba(80,140,180,.5)';x.lineWidth=1.4;x.stroke()}},
   maneFx:(x)=>{for(let i=0;i<4;i++){const w=Math.sin(t*4+i)*3;C(x,-4+w-i*3,-6-i*6,2.4,'rgba(230,250,255,.9)',.6)}},
   extra:(x)=>{x.save();x.translate(-2,-4);ln(x,'M0 0L-6 14',OL,2.4);ln(x,'M0 0L-6 14',GOLD,1.2);x.restore()}});x.translate(0,6)},34);

 // ===== Caco, Gigante de Fogo =====
 R('caco',170,190,.52,(x,F)=>{const t=G_T();for(let i=0;i<4;i++){x.save();x.globalAlpha=.25;C(x,Math.sin(t+i)*8,-110-((t*16+i*12)%30),8+i*2,'#3a3a3a');x.restore()}
  hum(x,F,{skin:['#c8704a','#8a3a1a','#4a1a08'],leg:30,tor:34,sw:36,ww:26,arm:18,aw:9,lw:9.4,hr:13,
   garb:(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+4)+' '+(hip+12)+' '+(-ww/2-4)+' '+(hip+12)+'Z','#5a3a2a',1.4);for(let i=0;i<5;i++)ln(x,'M'+(-ww/2+i*ww/4)+' '+(hip-4)+'l1 12','#3a2010',1.4);
    for(let i=0;i<5;i++){x.save();x.globalCompositeOperation='lighter';ln(x,'M'+(-sw/2+5+i*6)+' '+(top+6)+'l'+(i%2?3:-3)+' 14','rgba(255,140,40,.7)',1.6);x.restore()}},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<7;i++){const a=-PI*.9+i*PI*.13;ln(x,'M0-4Q'+Math.cos(a)*12+' '+(Math.sin(a)*12)+' '+Math.cos(a)*18+' '+(Math.sin(a)*14+4),'#2a1a10',2.6)}C(x,0,0,12,lg(x,0,-12,0,12,['#d8805a','#8a3a1a']),1.8);
    for(const s of[-1,5])C(x,s,-2,2.4,'#ffe040',1),C(x,s,-2,1,'#000');sh(x,'M-4 5L8 5 6 9-2 9Z','#3a0a0a',1);if(F.atk){x.save();x.globalCompositeOperation='lighter';for(let i=0;i<4;i++)glow(x,14+i*10,7+i*2,10+i*3,'rgba(255,'+(160-i*30)+',40,.75)');x.restore()}x.restore()},
   weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-24',OL,7);ln(x,'M0 8L0-24','#5a3a1a',5);sh(x,'M-6-22C-9-34-4-44 0-46C4-44 9-34 6-22Z','#4a2a10',1.6);x.restore()}})},28);

 // ===== Discórdia =====
 R('discordia',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:['#c8b8a8','#8a7a6a','#4a3a2a'],body:['#4a3a4a','#1a121a'],leg:30,tor:28,sw:22,ww:18,arm:16,aw:4.6,lw:5,hr:10,
  lower:(x,F,hip)=>{sh(x,'M-10 '+hip+'L10 '+hip+' 14-2 9 3 5-3 0 2-5-3-9 2-14-2Z',lg(x,0,hip,0,0,['#4a3a4a','#1a121a']),1.6)},
  garb:(x,top,hip,sw,ww)=>{for(let i=0;i<3;i++)ln(x,'M'+(-sw/2+3)+' '+(top+6+i*7)+'l'+(sw-6)+' 3','rgba(140,20,40,.6)',1.6)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);snakeHair(x,0,-4,12,8,'#3a6a2a');C(x,0,0,9,lg(x,0,-9,0,9,['#d8c8b8','#8a7a6a']),1.6);for(const s of[-2,5])C(x,s,-1,2,F.atk?'#ff3020':'#e8e040');ln(x,'M0 5C2 3 5 3 7 5','#3a0a0a',1.2);x.restore()},
  offhand:(x,hx,hy)=>{x.save();x.translate(hx,hy);C(x,0,0,5,rg(x,-2,-2,6,['#fff0a0','#e8b830','#8a6010']),1.2);ln(x,'M0-5l1-3','#5a3a1a',1);x.globalCompositeOperation='lighter';glow(x,0,0,10,'rgba(255,220,80,.5)');x.restore()},
  weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 4L0-2',OL,4);ln(x,'M0 4L0-2','#2a1a10',2.4);sh(x,'M-2-2L0-18 2-2Z','#c8ccd8',1);x.restore()}})},20);

 // ===== Lares Protetores (dupla) =====
 const lar=(x,F,dx,s)=>{x.save();x.translate(dx,0);x.scale(s,s);hum(x,F,{skin:SKIN,body:['#f0e8d8','#c8b898'],leg:22,tor:22,sw:20,ww:16,arm:13,aw:4.6,lw:5,hr:9,bobK:2.4,
  garb:(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-1)+' '+(hip-4)+'L'+(ww/2+1)+' '+(hip-4)+' '+(ww/2+6)+' '+(hip+10)+' '+(-ww/2-6)+' '+(hip+10)+'Z','#f0e8d8',1);ln(x,'M'+(-sw/2)+' '+(top+4)+'L'+(sw/2)+' '+(top+14),'#5a9a3a',2)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,8,lg(x,0,-8,0,8,[SKIN[0],SKIN[1]]),1.4);sh(x,'M-8-2C-8-10 8-10 8-2C4-6-4-6-8-2Z','#5a3a1a',1);louro(x,0,-3,8);C(x,3,-1,1.2,'#1a0a06');x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-.6);sh(x,'M-3 0L3 0 6-14C4-16-4-16-6-14Z',GOLD,1);E(x,0,-14,6,2,'#d8a020',.8);x.restore()}});x.restore()};
 R('lares',150,150,.55,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,0,-30,36,'rgba(255,230,150,.22)');x.restore();lar(x,{...F,ph:(F.ph||0)+1.5,bob:F.bob+Math.sin(t*4)*.6},-12,.85);lar(x,{...F,bob:F.bob+Math.sin(t*4+1.5)*.6},10,.95)},22);

 // ===== Lêmures (espectros errantes) =====
 R('lemur',150,150,.55,(x,F)=>{const t=G_T();for(const [dx,s,ph] of [[-12,.8,1],[8,1,0]]){x.save();x.translate(dx,-10-Math.sin(t*2+ph)*4);x.scale(s,s);x.globalAlpha=.75;
  sh(x,'M-10-50C-14-34-16-14-14 0C-10-4-6 2-2-2C2 2 6-4 10 0C14-4 16-14 12-30C10-44 4-56-2-56C-6-56-8-54-10-50Z',lg(x,0,-56,0,0,['#4a4a5a','#22222e','rgba(20,20,30,0)']),1.2);
  for(const s2 of[-4,4]){x.save();x.globalCompositeOperation='lighter';glow(x,s2,-42,6,F.atk?'rgba(255,80,60,.9)':'rgba(160,220,255,.8)');x.restore();C(x,s2,-42,1.6,'#fff')}E(x,0,-34,2.4,F.atk?4:2,'#0a0a12');
  const a=F.atk?-1:Math.sin(t*2+ph)*.3;limb(x,[[8,-36],[14+Math.cos(a)*4,-30+Math.sin(a)*8],[20+Math.cos(a)*8,-26+Math.sin(a)*10]],'#3a3a4a',3);x.restore()}},20);

 // ===== Fauno =====
 R('fauno',150,150,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:['#d8a878','#a8784a','#6a4a24'],leg:26,tor:26,sw:24,ww:18,arm:15,aw:5.6,lw:6,hr:10,
  lower:(x,F,hip)=>{const sw=F.walk?F.leg*7:0;for(const [s,c] of [[-1,'#5a3a1e'],[1,'#7a5430']]){const k=s*sw;limb(x,[[s*4,hip],[s*4+k*.3+4,hip+12],[s*4+k*.6-2,hip+20],[s*4+k+2,-2]],c,7);sh(x,'M'+(s*4+k-2)+' -1l4-3 4 3Z','#2a1a0a',.8)}
   for(let i=0;i<5;i++)ln(x,'M'+(-8+i*4)+' '+(hip+2)+'l-1 8','#4a2e14',1.4)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(const s of[-1,1]){ln(x,'M'+(s*4)+' -8C'+(s*8)+' -14 '+(s*12)+' -16 '+(s*10)+' -22',OL,3.6);ln(x,'M'+(s*4)+' -8C'+(s*8)+' -14 '+(s*12)+' -16 '+(s*10)+' -22','#c8b890',2)}
   C(x,0,0,10,lg(x,0,-10,0,10,['#e0b080','#a8784a']),1.6);sh(x,'M-9-4C-10-12 8-12 9-4C6-8-6-8-9-4Z','#4a2e14',1);sh(x,'M-4 6C-4 14 4 14 4 6Z','#4a2e14',1);louro(x,0,-4,10);C(x,4,-1,1.6,'#1a0a06');sh(x,'M-11-2l-4-4 1 6Z','#a8784a',.8);x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-.4);for(let i=0;i<6;i++){ln(x,'M'+(i*2.4-6)+' 0L'+(i*2.4-6)+' '+(-6-i*1.6),OL,2.6);ln(x,'M'+(i*2.4-6)+' 0L'+(i*2.4-6)+' '+(-6-i*1.6),'#c8a060',1.4)}x.restore();
   if(F.atk||Math.sin(t*2)>.6)for(let i=0;i<2;i++){const ph=(t*.8+i/2)%1;x.save();x.globalAlpha=1-ph;C(x,hx+6+ph*20,hy-14-ph*20,2,'#fff0a0',.6);ln(x,'M'+(hx+8+ph*20)+' '+(hy-14-ph*20)+'l0-7 3 2',OL,1.2);x.restore()}}})},20);
}

// ================= Arte nova: criaturas hindus (22) =================
{const {sh,ln,lg,rg,OL,E,C,limb,glow,quad,serp,bird,wingShape,legs2,R,G_T,hum,wingsFeather,SKIN}=ART2,PI=Math.PI;
 const GOLD='#e8b830',SAF='#f08a20';
 const hoof=(x,fx,fy)=>E(x,fx+1,fy,3.8,2.2,'#2a2018',1);
 const paw=c=>(x,fx,fy)=>E(x,fx+1,fy,3.8,2,c,.8);
 const guirlanda=(x,cx,cy,w)=>{for(let i=0;i<7;i++){const t=i/6,px=cx-w/2+w*t,py=cy+Math.sin(t*PI)*w*.35;C(x,px,py,2.6,i%2?'#ff9a20':'#ffd030',.6)}};
 const coroa=(x,cx,cy,s)=>{sh(x,'M'+(cx-7*s)+' '+cy+'L'+(cx-8*s)+' '+(cy-8*s)+' '+(cx-4*s)+' '+(cy-5*s)+' '+cx+' '+(cy-12*s)+' '+(cx+4*s)+' '+(cy-5*s)+' '+(cx+8*s)+' '+(cy-8*s)+' '+(cx+7*s)+' '+cy+'Z',GOLD,1.2);C(x,cx,cy-4*s,1.6*s,'#e8281a')};
 const gada=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-26',OL,5);ln(x,'M0 8L0-26','#c89a30',3);C(x,0,-32,8,rg(x,-3,-35,10,['#fff0a0','#e8b830','#8a6010']),1.6);for(let i=0;i<4;i++)ln(x,'M'+(-7+i*4.6)+' -30l0 4','#8a6010',1);C(x,0,-41,2.2,GOLD,1);x.restore()};
 const trishula=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 14L0-34',OL,4.4);ln(x,'M0 14L0-34','#8a6a3a',2.6);for(const s of[-1,0,1])sh(x,'M'+(s*7)+' -32C'+(s*8)+' -38 '+(s*6)+' -42 '+(s*6+(s?0:0))+' -46L'+(s*4)+' -38C'+(s*2)+' -36 '+(s*1)+' -34 0 -32Z','#d8dce8',1);ln(x,'M-8-32L8-32','#d8dce8',2.4);x.restore()};
 const espada=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 6L0-2',OL,5);ln(x,'M0 6L0-2','#3a2010',3);E(x,0,-2,5,1.4,GOLD,1);sh(x,'M-2-3C-4-16 2-30 6-38C4-26 4-14 2-3Z','#e0e4ee',1.2);x.restore()};
 const naja=(x,F,o)=>serp(x,F,{len:o.len||150,th:o.th||22,amp:8,lift:o.lift||34,n:24,body:o.c,belly:o.belly,pat:o.pat,
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);const n=o.hoods||1,t=G_T();
   for(const k of [...Array(n).keys()].sort((a,b)=>Math.abs(b-(n-1)/2)-Math.abs(a-(n-1)/2))){const off=(k-(n-1)/2),dx=off*(n>5?11:13),dy=Math.abs(off)*4.4-(n>1?10:0),sc=n>1?.95:1.1;x.save();x.translate(dx-2,dy);x.rotate(off*.14);x.scale(sc,sc);
    sh(x,'M-14 10C-20-6-12-22 0-24C12-22 20-6 14 10C8 4-8 4-14 10Z',lg(x,0,-24,0,10,o.c),1.8);sh(x,'M-8 6C-10-4-4-14 0-14C4-14 10-4 8 6Z',o.hoodIn||o.c[0],0);
    if(o.mark)o.mark(x);sh(x,'M-6-16C-2-22 8-22 12-16C12-12 6-10 0-10C-4-10-6-12-6-16Z',lg(x,0,-22,0,-10,o.c),1.4);C(x,2,-17,1.6,o.eye||'#ffe040');C(x,7,-17,1.6,o.eye||'#ffe040');
    if(F.atk&&k===Math.floor(n/2)){ln(x,'M10-12l8 2M10-12l8-2','#c02020',1.2)}x.restore()}
   if(o.gem){x.save();x.globalCompositeOperation='lighter';glow(x,0,-30,12,'rgba(120,220,255,.8)');x.restore();C(x,0,-30,3,'#a0f0ff',1)}x.restore()}});

 // ===== Nandi: touro branco de Shiva =====
 R('nandi',200,160,.5,(x,F)=>quad(x,F,{L:90,H:40,lh:22,stride:7,lw:9,body:['#ffffff','#e0dcd8','#a8a0a0'],belly:'#f8f4f0',leg:'#e0dcd8',legF:'#a8a0a0',foot:hoof,
  pat:(x,y0,L,H)=>{sh(x,'M14 '+(y0-H*.95)+'C18 '+(y0-H*1.4)+' 32 '+(y0-H*1.4)+' 34 '+(y0-H*.85)+'Z','#f0ece8',1.6);sh(x,'M-14 '+(y0-H)+'L14 '+(y0-H)+' 12 '+(y0-H*.35)+' -12 '+(y0-H*.35)+'Z','#c8281a',1.2);for(let i=0;i<4;i++)C(x,-9+i*6,y0-H*.7,1.6,GOLD)},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*3;ln(x,'M'+tx+' '+ty+'C'+(tx-8)+' '+(ty+8)+' '+(tx-6)+' '+(ty+20+w)+' '+(tx-10)+' '+(ty+28+w),'#a8a0a0',2.4);E(x,tx-10,ty+30+w,2.4,4,'#6a6060',.8)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy+6);sh(x,'M-8-12C4-16 18-12 22-2C24 6 20 10 12 10C2 10-6 4-8-12Z',lg(x,0,-16,0,10,['#ffffff','#c8c0bc']),1.8);
   for(const s of[0,6]){ln(x,'M'+(s-2)+' -12C'+(s-8)+' -20 '+(s-4)+' -28 '+(s+2)+' -30',OL,4.4);ln(x,'M'+(s-2)+' -12C'+(s-8)+' -20 '+(s-4)+' -28 '+(s+2)+' -30','#e8c860',2.6)}
   C(x,10,-6,1.8,'#120c08');E(x,19,4,4,3,'#e8b0a0',1);guirlanda(x,-2,0,18);sh(x,'M2-16l-2-5 5 3Z',GOLD,.8);x.restore()}}),38);

 // ===== Vasuki: rei serpente com a joia =====
 R('vasuki',220,175,.5,(x,F)=>naja(x,F,{len:160,th:22,c:['#7ad0c8','#2a8a8a','#0e3a42'],belly:'rgba(240,230,170,.7)',gem:1,hoodIn:'#e8d890',
  pat:(x,px,py,r,i)=>{if(i%3===0)C(x,px,py-r*.15,r*.18,'#0e3a42');if(i%3===1)ln(x,'M'+px+' '+(py-r*.45)+'l0 '+r*.9,GOLD,1.2)},
  mark:(x)=>{for(const s of[-1,1]){x.beginPath();x.arc(s*3.4,-2,2.4,0,7);x.strokeStyle='#0e3a42';x.lineWidth=1.4;x.stroke()}ln(x,'M-1-2L1-2','#0e3a42',1.4)}}),46);

 // ===== Bhūta: espírito errante =====
 R('bhuta',170,210,.52,(x,F)=>{const t=G_T();x.save();x.globalAlpha=.78;x.translate(0,-10-Math.sin(t*2)*4);
  hum(x,F,{skin:['#d8e0e8','#9aa8b8','#5a6878'],body:['#c8d0d8','#6a7888'],leg:26,tor:28,sw:22,ww:16,arm:15,aw:5,lw:5,hr:10,
   lower:(x,F,hip)=>{const w=Math.sin(t*3)*4;sh(x,'M-10 '+hip+'L10 '+hip+'C14 '+(hip+14)+' '+(8+w)+' -6 '+(2+w)+' 4C'+(0+w)+' -6 '+(-6+w)+' 0 '+(-10+w)+' -6C-12 '+(hip+10)+' -12 '+(hip+4)+' -10 '+hip+'Z',lg(x,0,hip,0,4,['rgba(200,210,220,.9)','rgba(120,140,160,0)']),0)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<8;i++){const a=-PI*.95+i*PI*.13;ln(x,'M0-2Q'+Math.cos(a)*10+' '+(Math.sin(a)*10)+' '+Math.cos(a)*15+' '+(Math.sin(a)*12+8),'#3a3a4a',2.2)}
    C(x,0,0,9,lg(x,0,-9,0,9,['#e8eef4','#9aa8b8']),1.4);for(const s of[-2,5])E(x,s,-1,2.2,2.8,'#0a0a14');if(F.atk)for(const s of[-2,5])C(x,s,-1,1,'#80ff80');E(x,2,6,2,2.6,'#0a0a14');x.restore()},
   weapon:(x,hx,hy,a,F)=>{if(F.atk){x.save();x.globalCompositeOperation='lighter';glow(x,hx+6,hy,18,'rgba(140,255,160,.6)');x.restore()}for(let i=0;i<4;i++)ln(x,'M'+hx+' '+hy+'l'+(4+i)+' '+(i*2-2),'#9aa8b8',1.4)}});x.restore()},20);

 // ===== Garuda: homem-águia dourado =====
 R('garuda',200,190,.5,(x,F)=>{const fl=Math.sin(F.walk?F.ph:G_T()*2)*.6;x.translate(0,-26);wingsFeather(x,-4,-52,50,['#ffe080','#e88a20','#a83a10'],fl,1);
  hum(x,F,{skin:['#e8b060','#b8803a','#7a4a1a'],body:['#e8281a','#8a1a10'],legC:['#e8c040','#b8902a'],leg:28,tor:30,sw:28,ww:18,arm:15,aw:6,lw:6,hr:10,
   garb:(x,top,hip,sw,ww)=>{guirlanda(x,0,top+4,sw-6);sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+4)+' '+(hip+12)+' '+(-ww/2-4)+' '+(hip+12)+'Z',GOLD,1.2)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,10,lg(x,0,-10,0,10,['#f0f0e8','#c8c0a8']),1.6);sh(x,'M6-4C14-6 20-2 18 4L14 6 8 2Z','#f0c020',1.4);C(x,4,-3,2,'#e8281a');C(x,4,-3,.9,'#000');coroa(x,0,-8,1);x.restore()},weapon:gada});
  wingsFeather(x,-4,-52,54,['#fff0a0','#f09a20','#c84a10'],fl,0);x.translate(0,26)},26);

 // ===== Shesha (Ananta): serpente cósmica de sete capelos =====
 R('shesha',240,200,.46,(x,F)=>{for(let i=0;i<2;i++)E(x,-20+i*14,-10-i*8,40-i*10,12-i*2,lg(x,0,-30,0,0,['#f0e8d0','#c8b890','#6a5a3a']),1.8);
  naja(x,F,{len:140,th:24,lift:40,hoods:7,c:['#f0e8d0','#b8a878','#5a4a2a'],belly:'rgba(255,240,200,.6)',hoodIn:'#e8c060',eye:'#e8281a',
   mark:(x)=>{C(x,0,-4,2.4,'#e8281a',.6)},pat:(x,px,py,r,i)=>{if(i%2)ln(x,'M'+(px-r*.3)+' '+(py-r*.4)+'l'+r*.3+' '+r*.3+' '+r*.3+'-'+r*.3,'#8a7a4a',1)}})},50);

 // ===== Jatayu: abutre-rei =====
 R('jatayu',200,175,.5,(x,F)=>bird(x,F,{alt:66,s:1.2,hover:1,
  wing:(x,far)=>wingShape(x,far,['#a87a4a','#5a3a1a','#22140a'],62,20,(x,l,w)=>{for(let i=1;i<7;i++)ln(x,'M'+l*(.2+i*.11)+' '+(-w*(.15+i*.14))+'l'+l*.05+' '+w*.55,'rgba(0,0,0,.4)',1.6)}),
  tail:(x)=>sh(x,'M-14-2L-36 4-36-8-14-8Z','#3a2414',1.6),
  body:(x)=>{sh(x,'M-16-4C-12-14 6-16 14-10C20-4 16 6 6 8C-6 10-16 6-16-4Z',lg(x,0,-16,0,10,['#8a6a4a','#3a2414']),2);sh(x,'M6-12C10-14 16-12 18-8C14-6 8-6 4-8Z','#f0e8d8',1);limb(x,[[2,6],[6,14]],'#c8b0a0',3)},
  head:(x,F)=>{x.save();x.translate(18,-14);ln(x,'M-6 4C-2 0 0-4 2-6',OL,6);ln(x,'M-6 4C-2 0 0-4 2-6','#e8b0a0',3.6);C(x,3,-7,6,'#e8a898',1.4);C(x,5,-8,1.8,'#000');sh(x,'M8-8C14-8 16-4 14 0L10-4Z','#e8d8a0',1.2);coroa(x,2,-12,.7);x.restore()}}),26);

 // ===== Hamsa: cisne sagrado =====
 R('hamsa',200,175,.5,(x,F)=>bird(x,F,{alt:60,s:1.15,hover:1.2,
  wing:(x,far)=>wingShape(x,far,['#ffffff','#e8e8f0','#b8b8c8'],52,17,(x,l,w)=>{for(let i=1;i<5;i++)ln(x,'M'+l*(.25+i*.15)+' '+(-w*(.2+i*.18))+'l'+l*.05+' '+w*.4,'rgba(0,0,60,.15)',1.2)}),
  tail:(x)=>sh(x,'M-14-4L-30 0-28-8Z','#f0f0f8',1.2),
  body:(x)=>sh(x,'M-16-4C-12-12 8-14 14-8C18-2 14 6 4 6C-8 8-16 4-16-4Z',lg(x,0,-14,0,6,['#ffffff','#d0d0e0']),2),
  head:(x,F)=>{x.save();x.translate(12,-8);ln(x,'M0 0C6-6 4-16 10-20',OL,7);ln(x,'M0 0C6-6 4-16 10-20','#ffffff',4.4);C(x,11,-21,5,'#fff',1.4);C(x,12,-22,1.3,'#000');sh(x,'M15-22L22-20 15-18Z',SAF,1);
   x.save();x.globalCompositeOperation='lighter';glow(x,11,-21,12,'rgba(255,240,180,.5)');x.restore();x.restore()}}),22);

 // ===== Rakshasa =====
 R('rakshasa',150,170,.55,(x,F)=>hum(x,F,{skin:['#5a8a6a','#2a5a3a','#0e2a1a'],body:['#5a8a6a','#2a5a3a'],leg:30,tor:34,sw:34,ww:24,arm:17,aw:8,lw:9,hr:12,
  garb:(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+4)+' '+(hip+12)+' '+(-ww/2-4)+' '+(hip+12)+'Z','#5a1a3a',1.4);ln(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6),GOLD,2.4);for(let i=0;i<5;i++)C(x,-8+i*4,top+4+Math.sin(i)*1.4,1.8,['#e8e0d0','#c8281a'][i%2],.6)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<7;i++){const a=-PI*.9+i*PI*.13;ln(x,'M0-4Q'+Math.cos(a)*12+' '+(Math.sin(a)*12)+' '+Math.cos(a)*18+' '+(Math.sin(a)*14+6),'#1a1a1a',2.6)}
   C(x,0,0,12,lg(x,0,-12,0,12,['#6a9a7a','#2a5a3a']),1.8);for(const s of[-1,1])sh(x,'M'+(s*6)+' -9C'+(s*9)+' -15 '+(s*12)+' -18 '+(s*10)+' -22C'+(s*7)+' -17 '+(s*4)+' -13 '+(s*2)+' -10Z','#e8e0c0',1.1);coroa(x,0,-10,.9);
   for(const s of[-1,5])C(x,s,-2,2.4,'#ffe040',1),C(x,s,-2,1,'#000');sh(x,'M-4 5L8 5 6 9-2 9Z','#3a0a0a',1);for(const s of[-3,6])sh(x,'M'+s+' 5l1 5 1-5Z','#fff',.6);x.restore()},weapon:espada}),30);

 // ===== Yaksha: guardião barrigudo da natureza =====
 R('yaksha',170,210,.52,(x,F)=>{x.scale(1.1,1.1);hum(x,F,{skin:['#4a8ab0','#2a5a80','#0e2a4a'],leg:28,tor:32,sw:34,ww:30,arm:16,aw:8,lw:9,hr:12,
  garb:(x,top,hip,sw,ww)=>{E(x,2,top+20,13,12,lg(x,0,top+8,0,top+32,['#5a9ac0','#2a5a80']),1.4);guirlanda(x,0,top+3,sw-4);sh(x,'M'+(-ww/2-2)+' '+(hip-4)+'L'+(ww/2+2)+' '+(hip-4)+' '+(ww/2+4)+' '+(hip+12)+' '+(-ww/2-4)+' '+(hip+12)+'Z',SAF,1.3);ln(x,'M'+(-ww/2-2)+' '+(hip-4)+'L'+(ww/2+2)+' '+(hip-4),GOLD,2.4)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,12,lg(x,0,-12,0,12,['#5a9ac0','#2a5a80']),1.6);sh(x,'M-10-6C-8-20 8-20 10-6Z',GOLD,1.2);for(let i=0;i<3;i++)C(x,-5+i*5,-12,1.6,'#e8281a');
   C(x,5,-1,2,'#ffe040');C(x,5,-1,.9,'#000');ln(x,'M0 5C4 8 8 8 10 5','#0e2a4a',1.6);for(const s of[-1,1])C(x,s*11,3,2.2,GOLD,.8);x.restore()},weapon:gada})},28);

 // ===== Mushika: rato de Ganesha =====
 R('mushika',190,150,.4,(x,F)=>{x.scale(1.4,1.4);quad(x,F,{L:52,H:20,lh:8,stride:6,lw:3.6,body:['#a8a0a8','#6a626a','#3a343a'],belly:'#d8d0d8',leg:'#e8a8a8',legF:'#b88080',
  foot:(x,fx,fy)=>E(x,fx+1,fy,2.4,1.2,'#e8a8a8',.6),
  pat:(x,y0,L,H)=>{sh(x,'M-10 '+(y0-H)+'L8 '+(y0-H)+' 6 '+(y0-H*.4)+' -8 '+(y0-H*.4)+'Z','#c8281a',1);ln(x,'M-10 '+(y0-H*.4)+'L8 '+(y0-H*.4),GOLD,1.4)},
  tail:(x,tx,ty,F)=>{const w=Math.sin(G_T()*3)*4;ln(x,'M'+tx+' '+ty+'C'+(tx-12)+' '+(ty+6)+' '+(tx-22)+' '+(ty-4+w)+' '+(tx-30)+' '+(ty+2+w),'#e8a8a8',1.8)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-6-6C2-10 12-6 18 0C12 4 2 4-6 2Z',lg(x,0,-10,0,4,['#b8b0b8','#6a626a']),1.4);C(x,0,-8,5,'#b8b0b8',1.2);C(x,0,-8,3,'#e8a8a8');C(x,8,-3,1.6,'#000');C(x,18,0,1.4,'#e87a8a');
   x.save();x.translate(20,4);C(x,0,0,4,'#f0e0b0',1);sh(x,'M-3-2C-2-6 2-6 3-2','#e8c870',.6);x.restore();x.restore()}})},16);

 // ===== Gana: servo anão de Shiva =====
 R('gana',170,210,.52,(x,F)=>hum(x,F,{skin:['#8a9ac8','#5a6a9a','#2a3460'],leg:20,tor:24,sw:30,ww:28,arm:14,aw:7,lw:8,hr:11,
  garb:(x,top,hip,sw,ww)=>{E(x,2,top+14,12,10,lg(x,0,top+4,0,top+24,['#9aaad8','#5a6a9a']),1.4);for(let i=0;i<3;i++)ln(x,'M-10 '+(top+6+i*3)+'L10 '+(top+6+i*3),'#f0f0f0',1.4);sh(x,'M'+(-ww/2)+' '+(hip-4)+'L'+(ww/2)+' '+(hip-4)+' '+(ww/2+2)+' '+(hip+8)+' '+(-ww/2-2)+' '+(hip+8)+'Z','#e8e0c8',1.2)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-6-8C-8-18 0-22 6-16C4-12 0-10-2-8Z','#3a2a1a',1.2);C(x,0,0,11,lg(x,0,-11,0,11,['#9aaad8','#5a6a9a']),1.6);for(let i=0;i<3;i++)ln(x,'M-7 '+(-6+i*2)+'L7 '+(-6+i*2),'#f0f0f0',1.2);C(x,0,-6,1.6,'#e8281a');
   C(x,5,0,2.2,'#fff');C(x,5,0,1.1,'#000');ln(x,'M1 6C4 9 7 9 9 6','#2a1a1a',1.4);x.restore()},weapon:trishula}),24);

 // ===== Pavão de Mayureshwar =====
 R('mayura',200,175,.5,(x,F)=>{x.scale(1.3,1.3);const b=-F.bob,t=G_T(),open=F.atk?1:.75+Math.sin(t*1.5)*.1;
  for(let i=0;i<13;i++){const a=-PI*.5-open*1.3+i*(open*2.6/12)-.35;const r=44;const ex=-8+Math.cos(a)*r,ey=-24+b+Math.sin(a)*r;
   ln(x,'M-8 '+(-24+b)+'L'+ex+' '+ey,'#2a7a4a',2.4);E(x,ex,ey,6,8,'#1a8a6a',1,a+PI/2);E(x,ex,ey,3.6,4.8,'#e8c030',0,a+PI/2);C(x,ex,ey,2.2,'#1a3aa8')}
  legs2(x,F,-12+b,['#a8a0a0','#7a7070'],2.4,12);E(x,0,-22+b,12,9,lg(x,0,-31,0,-13,['#3a6ae8','#1a2a8a']),1.8);
  x.save();x.translate(8,-32+b);ln(x,'M-4 10C-2 4 0 0 2-4',OL,6);ln(x,'M-4 10C-2 4 0 0 2-4','#2a5ae8',3.6);C(x,3,-7,4.4,'#2a5ae8',1.2);C(x,4,-8,1.2,'#000');sh(x,'M7-7L11-6 7-5Z','#e8c030',.8);
  for(let i=0;i<3;i++){ln(x,'M2-11l'+(-2+i*2)+' -6','#1a2a8a',1);C(x,i*2,-17,1.4,'#2ad0a0')}x.restore()},24);

 // ===== Tigre de Parvati =====
 const felino=(x,F,o)=>quad(x,F,{L:o.L||84,H:28,lh:20,stride:9,lw:7.2,body:o.c,belly:o.belly,leg:o.c[1],legF:o.c[2],foot:paw(o.c[1]),pat:o.pat,
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*4;const d='M'+tx+' '+ty+'C'+(tx-16)+' '+(ty+2)+' '+(tx-26)+' '+(ty-6+w)+' '+(tx-30)+' '+(ty-16+w);ln(x,d,OL,5.6);ln(x,d,o.c[1],3.6);if(o.tuft)C(x,tx-30,ty-17+w,3.4,o.tuft,1);if(o.tailPat)for(let i=1;i<4;i++)C(x,tx-i*8,ty-i*2+w*i/4,1.6,'#1a1a1a')},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);if(o.mane)o.mane(x);C(x,4,-2,11,lg(x,0,-13,0,9,[o.c[0],o.c[2]]),1.6);for(const s of[-4,8])sh(x,'M'+(s-3)+' -10l2-6 4 5Z',o.c[1],1.2);
   sh(x,'M10-2C16-2 18 4 14 7L6 6Z',o.muz||'#f8f0e0',1.4);if(o.face)o.face(x);for(const s of[2,9]){C(x,s,-4,2.2,'#e8c030');E(x,s,-4,.5,1.8,'#000')}C(x,15,1,1.4,'#3a1a1a');
   if(F.atk){sh(x,'M6 5L18 4 14 10Z','#8a1a1a',1);sh(x,'M8 5l1 3 1-3ZM14 5l1 3 1-3Z','#fff')}x.restore()}});
 R('tigre',200,150,.5,(x,F)=>felino(x,F,{c:['#f8a840','#e07a1a','#8a4010'],belly:'#fff4e0',tailPat:1,
  pat:(x,y0,L,H)=>{for(let i=0;i<8;i++){const px=-L*.38+i*L*.1;ln(x,'M'+px+' '+(y0-H)+'C'+(px+3)+' '+(y0-H*.7)+' '+(px-1)+' '+(y0-H*.5)+' '+(px+2)+' '+(y0-H*.3),'#1a1a1a',2.2)}},
  face:(x)=>{for(const s of[-1,1])ln(x,'M'+(4+s*7)+' -8l'+(-s*3)+' 3','#1a1a1a',1.6)}}),32);

 // ===== Cavalos de Surya =====
 R('cavsurya',200,160,.5,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,10,-40,56,'rgba(255,190,60,.3)');x.restore();
  quad(x,F,{L:86,H:34,lh:30,stride:10,lw:7.6,body:['#fff0a0','#f0b030','#a86a10'],belly:'#fff8d0',leg:'#f0b030',legF:'#a86a10',foot:hoof,
  pat:(x,y0,L,H)=>{sh(x,'M-14 '+(y0-H)+'L12 '+(y0-H)+' 10 '+(y0-H*.4)+' -12 '+(y0-H*.4)+'Z','#c8281a',1.2);for(let i=0;i<3;i++)C(x,-7+i*7,y0-H*.7,2,GOLD,.6)},
  tail:(x,tx,ty,F)=>{for(let i=0;i<3;i++){const w=Math.sin(t*6+i)*4;sh(x,'M'+tx+' '+(ty-2)+'C'+(tx-12)+' '+(ty+2+i*3)+' '+(tx-18+w)+' '+(ty+14+i*3)+' '+(tx-20+w)+' '+(ty+26)+'C'+(tx-8)+' '+(ty+14)+' '+(tx-4)+' '+(ty+6)+' '+tx+' '+(ty+4)+'Z',['#ffe060','#ff9a20','#e8401a'][i],.8)}},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-4,hy+4);if(F.atk)x.rotate(-.3);for(let i=0;i<3;i++){const w=Math.sin(t*6+i)*3;sh(x,'M-4 4C-4-8 2-20 10-28C'+(4+w)+' -18 '+(0+w)+' -6 '+(2+i*2)+' 6Z',['#ffe060','#ff9a20','#e8401a'][i],.8)}
   sh(x,'M-2 6C2-10 8-22 14-28C20-30 26-26 30-18C34-12 34-8 30-6C24-6 20-10 14-10C10-4 8 4 6 10Z',lg(x,0,-30,0,10,['#fff4b0','#e8a020']),1.8);C(x,18,-20,1.8,'#120c08');sh(x,'M12-28l2-6 3 6Z','#f0b030',1);coroa(x,12,-28,.5);x.restore()}})},34);

 // ===== Vanara: guerreiro-macaco =====
 R('vanara',150,150,.5,(x,F)=>{const t=G_T();hum(x,F,{skin:['#c8905a','#9a6232','#5a3414'],body:['#b88050','#7a4a20'],leg:24,tor:26,sw:24,ww:18,arm:16,aw:5.6,lw:6.4,hr:10,
  back:(x,F,top,hip)=>{const w=Math.sin(t*2)*6;const d='M-6 '+(hip-2)+'C-22 '+(hip+4)+' -26 '+(hip-20+w)+' -16 '+(hip-34+w)+'C-12 '+(hip-40+w)+' -6 '+(hip-38+w)+' -8 '+(hip-32+w);ln(x,d,OL,5);ln(x,d,'#9a6232',3)},
  garb:(x,top,hip,sw,ww)=>{E(x,2,top+14,7,9,'#e8c8a0');sh(x,'M'+(-ww/2-2)+' '+(hip-4)+'L'+(ww/2+2)+' '+(hip-4)+' '+(ww/2+3)+' '+(hip+8)+' '+(-ww/2-3)+' '+(hip+8)+'Z',SAF,1.2)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,10,lg(x,0,-10,0,10,['#c8905a','#7a4a20']),1.6);E(x,4,2,7,6,'#f0d0a8',1);C(x,-9,0,3.4,'#f0d0a8',1);for(const s of[1,7])C(x,s,-2,1.8,'#2a1a0a');ln(x,'M2 6l6 0','#5a2a10',1.4);coroa(x,0,-8,.8);x.restore()},weapon:gada})},22);

 // ===== Carneiro de Agni =====
 R('carnagni',200,160,.5,(x,F)=>{const t=G_T();quad(x,F,{L:78,H:34,lh:20,stride:7,lw:7,body:['#f8e8d8','#d8c0a8','#8a7058'],belly:'#fff',leg:'#5a4030',legF:'#3a2818',foot:hoof,
  pat:(x,y0,L,H)=>{for(let i=0;i<10;i++)C(x,-L*.38+i*L*.085,y0-H*(.55+(i%2)*.28),5,'#f0dcc8',.8);for(let i=0;i<4;i++){const px=-L*.3+i*L*.2;x.save();x.globalCompositeOperation='lighter';glow(x,px,y0-H*1.1,10,'rgba(255,140,30,.5)');x.restore();sh(x,'M'+(px-4)+' '+(y0-H*.95)+'C'+(px-4)+' '+(y0-H*1.3)+' '+(px+Math.sin(t*6+i)*3)+' '+(y0-H*1.4)+' '+px+' '+(y0-H*1.7)+'C'+(px+4)+' '+(y0-H*1.3)+' '+(px+4)+' '+(y0-H*1.1)+' '+(px+4)+' '+(y0-H*.95)+'Z','#ff8a20',.8)}},
  tail:(x,tx,ty)=>C(x,tx,ty,5,'#f0dcc8',1),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy+4);sh(x,'M-6-10C4-14 16-10 20-2C20 4 16 8 8 8C0 8-6 4-6-10Z',lg(x,0,-14,0,8,['#6a4a30','#3a2414']),1.8);
   ln(x,'M0-10C-10-20 -14-6 -6-2C-2 0 0-4-2-6',OL,6);ln(x,'M0-10C-10-20 -14-6 -6-2C-2 0 0-4-2-6','#c89a50',4);C(x,10,-4,2,'#ff6020');C(x,10,-4,.8,'#000');x.restore();
   if(F.atk){x.save();x.globalCompositeOperation='lighter';glow(x,hx+28,hy+4,20,'rgba(255,150,40,.8)');x.restore()}}})},32);

 // ===== Simha: leão sagrado de Durga =====
 R('simha',200,150,.5,(x,F)=>felino(x,F,{L:88,c:['#f8d080','#d8a040','#8a5a18'],belly:'#fff0c8',tuft:'#6a3a10',
  mane:(x)=>{for(let i=0;i<12;i++){const a=i*PI/6;sh(x,'M4-2L'+(4+Math.cos(a-.3)*12)+' '+(-2+Math.sin(a-.3)*12)+' '+(4+Math.cos(a)*19)+' '+(-2+Math.sin(a)*19)+' '+(4+Math.cos(a+.3)*12)+' '+(-2+Math.sin(a+.3)*12)+'Z',i%2?'#a85a18':'#8a4010',1)}coroa(x,4,-14,.8)}}),32);

 // ===== Makara: monstro marinho (crocodilo, tromba de elefante, cauda de peixe) =====
 R('makara',210,150,.5,(x,F)=>{const t=G_T();quad(x,F,{L:92,H:28,lh:12,stride:7,lw:7,knee:false,body:['#6ac8b8','#2a8a7a','#0e3a3a'],belly:'#e8e0b0',leg:'#2a8a7a',legF:'#0e3a3a',
  foot:(x,fx,fy)=>{for(let i=0;i<3;i++)ln(x,'M'+fx+' '+fy+'l'+(3+i*1.6)+' '+(i-1),'#0e3a3a',1.4)},
  pat:(x,y0,L,H)=>{for(let i=0;i<10;i++){const px=-L*.4+i*L*.085;x.beginPath();x.arc(px,y0-H*.55,4,PI,0);x.strokeStyle='#0e5a5a';x.lineWidth=1.2;x.stroke()}},
  tail:(x,tx,ty,F)=>{const w=F.walk?Math.sin(F.ph)*.3:Math.sin(t*2)*.15;x.save();x.translate(tx,ty);x.rotate(w);sh(x,'M0-6C-14-6-24 0-30 2C-30 4-24 8 0 6Z','#2a8a7a',1.6);sh(x,'M-28 2L-48-14-42 2-48 18Z',lg(x,-48,-14,-48,18,['#e8b830','#e8401a','#2a8a7a']),1.4);x.restore()},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-2,hy+2);sh(x,'M-6-10C6-14 20-10 24-2C24 4 18 8 6 8C-2 8-6 4-6-10Z',lg(x,0,-14,0,8,['#7ad8c8','#2a7a6a']),1.8);
   const tr=F.atk?-14:Math.sin(t*2)*4;const d='M20-4C30-2 34 '+(6+tr*.3)+' 32 '+(14+tr)+'C30 '+(18+tr)+' 26 '+(18+tr)+' 26 '+(14+tr);ln(x,d,OL,7);ln(x,d,'#4aa898',4.6);
   sh(x,'M12 6L8 14 14 8Z','#f8f0e0',1);ln(x,'M0-10C-6-18-2-24 4-22',OL,3.4);ln(x,'M0-10C-6-18-2-24 4-22',GOLD,2);C(x,8,-5,2.4,'#ffe040',1);E(x,8,-5,.6,1.8,'#000');x.restore()}})},38);

 // ===== Airavata: elefante celeste branco de muitas presas =====
 R('airavata',220,190,.55,(x,F)=>{const t=G_T();quad(x,F,{L:100,H:52,lh:28,stride:6,lw:13,knee:false,body:['#ffffff','#dcdce8','#9a9aaa'],belly:'#f0f0f8',leg:'#dcdce8',legF:'#9a9aaa',
  foot:(x,fx,fy)=>{E(x,fx+1,fy-1,7.4,3,'#dcdce8',1.2);for(let i=0;i<3;i++)C(x,fx-3+i*3.4,fy,1.2,'#f8f0e0')},
  pat:(x,y0,L,H)=>{sh(x,'M-22 '+(y0-H)+'C-18 '+(y0-H*1.08)+' 18 '+(y0-H*1.08)+' 22 '+(y0-H)+'L20 '+(y0-H*.4)+' -20 '+(y0-H*.4)+'Z','#c8281a',1.4);for(let i=0;i<6;i++)C(x,-16+i*6.4,y0-H*.42,2.2,GOLD,.6);
   sh(x,'M-10 '+(y0-H*1.02)+'L10 '+(y0-H*1.02)+' 8 '+(y0-H*1.24)+' -8 '+(y0-H*1.24)+'Z',GOLD,1.2)},
  tail:(x,tx,ty)=>ln(x,'M'+tx+' '+ty+'l-6 14','#9a9aaa',2.4),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-2,hy+2);sh(x,'M-10-2C-14-14-6-22 4-20C-2-10-2 6-8 14Z','#e8e8f0',1.6);
   C(x,6,-8,16,lg(x,0,-24,0,8,['#ffffff','#c8c8d8']),1.8);sh(x,'M-2-22C4-30 14-28 16-20Z',GOLD,1.2);C(x,7,-26,2,'#e8281a');
   for(let k=0;k<3;k++){ln(x,'M'+(12+k*2)+' '+(2+k*3)+'C'+(22+k*3)+' '+(4+k*3)+' '+(28+k*2)+' '+(-2+k*4)+' '+(30+k*2)+' '+(-8+k*4),OL,4);ln(x,'M'+(12+k*2)+' '+(2+k*3)+'C'+(22+k*3)+' '+(4+k*3)+' '+(28+k*2)+' '+(-2+k*4)+' '+(30+k*2)+' '+(-8+k*4),'#f8f0d8',2.4)}
   const tr=F.atk?-24:Math.sin(t*1.5)*4;const d='M18 2C24 12 22 24 '+(20+tr*.2)+' '+(34+tr*.4)+'C'+(20+tr*.3)+' '+(38+tr*.5)+' '+(24+tr*.6)+' '+(40+tr*.5)+' '+(26+tr*.7)+' '+(38+tr*.4);ln(x,d,OL,10);ln(x,d,'#e8e8f0',7.4);
   C(x,10,-10,2.2,'#120c08');x.restore()}})},48);

 // ===== Uluka: coruja branca de Lakshmi =====
 R('uluka',200,175,.5,(x,F)=>{const fl=F.walk||F.atk;bird(x,F,{alt:fl?66:40,s:1.2,hover:fl?1:0,
  wing:(x,far)=>wingShape(x,far,['#ffffff','#e8e0d0','#b8a890'],44,17,(x,l,w)=>{for(let i=1;i<5;i++)C(x,l*(.3+i*.14),-w*(.3+i*.12),1.4,'#c8b890')}),
  tail:(x)=>sh(x,'M-12-2L-26 4-26-6-12-8Z','#e8e0d0',1.4),
  body:(x)=>{E(x,-1,-5,15,12,lg(x,0,-17,0,7,['#ffffff','#d8d0c0']),2);for(let i=0;i<5;i++)C(x,-6+i*3,-4+(i%2)*3,1,'#c8b890');limb(x,[[2,6],[4,12]],'#e8c860',2.4)},
  head:(x,F)=>{x.save();x.translate(10,-16);C(x,0,0,10,lg(x,0,-10,0,10,['#ffffff','#e0d8c8']),1.6);sh(x,'M-9-2C-6-8 0-6 0 0C0-6 6-8 9-2C6 6-6 6-9-2Z','#fff8f0',1);
   for(const s of[-4,4]){C(x,s,-1,3.4,'#2a1a0a',1);C(x,s,-1,1.4,F.atk?'#ff6020':'#e8c030')}sh(x,'M-1 3L1 3 0 6Z','#c8a060',1);x.restore();
   x.save();x.globalCompositeOperation='lighter';glow(x,10,-24,10,'rgba(255,220,100,.4)');x.restore();C(x,10,-30,2,GOLD,.6)}})},24);

 // ===== Chacais de Kali (dupla) =====
 const chacal=(x,F,dx,dy,s)=>{x.save();x.translate(dx,dy);x.scale(s,s);quad(x,F,{L:58,H:20,lh:18,stride:8,lw:4.6,body:['#4a3a3a','#221818','#0e0808'],belly:'#3a2a2a',leg:'#221818',legF:'#0e0808',foot:paw('#221818'),
  tail:(x,tx,ty,F)=>sh(x,'M'+tx+' '+ty+'C'+(tx-12)+' '+(ty+4)+' '+(tx-18)+' '+(ty+12)+' '+(tx-24)+' '+(ty+16)+'C'+(tx-14)+' '+(ty+14)+' '+(tx-6)+' '+(ty+8)+' '+tx+' '+(ty+4)+'Z','#221818',1.2),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);sh(x,'M-6 2C-6-6 4-8 10-4C14-2 20 0 22 2C16 6 6 6-6 2Z',lg(x,0,-8,0,6,['#4a3a3a','#1a1010']),1.5);for(const s of[-2,4])sh(x,'M'+(s-2)+' -5l1-9 4 7Z','#221818',1.1);
   C(x,6,-2,1.8,'#ff3020');C(x,21,1,1.4,'#000');if(F.atk){sh(x,'M8 4L22 3 18 7Z','#8a1a1a',.8)}x.restore()}});x.restore()};
 R('chacais',200,150,.5,(x,F)=>{chacal(x,{...F,ph:(F.ph||0)+1.4,leg:-F.leg,leg2:-F.leg2},-18,-14,.85);chacal(x,F,10,0,1);C(x,-30,-60,0,'#000')},34);

 // ===== Kāliya: naga negra de cinco capelos =====
 R('naga',230,190,.48,(x,F)=>{x.save();x.globalCompositeOperation='lighter';glow(x,30,-50,40,'rgba(120,255,120,.15)');x.restore();
  naja(x,F,{len:160,th:22,lift:36,hoods:5,c:['#4a5a6a','#1e2a36','#0a0e14'],belly:'rgba(160,180,120,.55)',hoodIn:'#3a4a3a',eye:'#80ff60',
   pat:(x,px,py,r,i)=>{if(i%2===0)C(x,px,py-r*.12,r*.14,'#5a7a4a')},mark:(x)=>{for(const s of[-1,1])C(x,s*3,-4,1.6,'#80ff60')}})},46);
}

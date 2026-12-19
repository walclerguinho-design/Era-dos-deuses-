// ================= Arte nova: criaturas iorubás e fon (22) =================
{const {sh,ln,lg,rg,OL,E,C,limb,glow,quad,serp,bird,wingShape,legs2,R,G_T,hum,wingsFeather,SKIN}=ART2,PI=Math.PI;
 const PELE=['#8a5a3a','#5a3420','#2a160a'],GOLD='#e8b830';
 const hoof=(x,fx,fy)=>E(x,fx+1,fy,3.6,2.2,'#2a2018',1);
 const contas=(x,cx,cy,w,cols)=>{for(let i=0;i<9;i++){const t=i/8,px=cx-w/2+w*t,py=cy+Math.sin(t*PI)*w*.3;C(x,px,py,1.8,cols[i%cols.length],.5)}};
 const buzio=(x,cx,cy,s)=>{E(x,cx,cy,2.6*s,1.8*s,'#f8f0e0',.7);ln(x,'M'+(cx-1.6*s)+' '+cy+'L'+(cx+1.6*s)+' '+cy,'#8a7a60',.6)};
 const oxe=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-24',OL,5);ln(x,'M0 8L0-24','#8a4a1a',3);for(const s of[-1,1])sh(x,'M0-22C'+(s*10)+' -30 '+(s*14)+' -22 '+(s*12)+' -14C'+(s*8)+' -18 '+(s*4)+' -18 0-16Z',lg(x,0,-30,0,-14,['#f0e0a0','#c8901a']),1.4);x.restore()};
 const ada=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 6L0-2',OL,5);ln(x,'M0 6L0-2','#3a2010',3);sh(x,'M-2-2C-4-14 0-28 6-36C8-26 6-12 3-2Z',lg(x,-4,0,6,0,['#d0d8e0','#7a8290']),1.2);x.restore()};
 const saia=(cols)=>(x,top,hip,sw,ww)=>{for(let i=0;i<7;i++){const px=-ww/2-2+i*(ww+4)/6;sh(x,'M'+(px-2)+' '+(hip-4)+'L'+(px+2)+' '+(hip-4)+' '+(px+3)+' '+(hip+14)+' '+(px-1)+' '+(hip+14)+'Z',cols[i%cols.length],.8)}};
 const mariwo=(x,cy,w,col,t)=>{for(let i=0;i<11;i++){const px=-w/2+i*w/10,s=Math.sin(t*3+i)*1.4;ln(x,'M'+px+' '+cy+'l'+s+' 14',col,1.6)}};
 const cavalo=(x,F,o)=>quad(x,F,{L:86,H:34,lh:30,stride:10,lw:7.6,body:o.c,belly:o.belly,leg:o.c[1],legF:o.c[2],foot:hoof,pat:o.pat,
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*3;sh(x,'M'+tx+' '+(ty-2)+'C'+(tx-14)+' '+(ty+2)+' '+(tx-18)+' '+(ty+16+w)+' '+(tx-14)+' '+(ty+30+w)+'C'+(tx-8)+' '+(ty+18)+' '+(tx-4)+' '+(ty+8)+' '+tx+' '+(ty+4)+'Z',o.mane,1.4)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-4,hy+4);if(F.atk)x.rotate(-.3);sh(x,'M-6 6C-2-10 6-24 14-28C20-30 26-26 30-18C34-12 34-8 30-6C24-6 20-10 14-10C10-4 8 4 6 10Z',lg(x,0,-30,0,10,o.c),1.8);
   sh(x,'M-4 4C-2-10 4-22 12-28C8-18 6-6 4 6Z',o.mane,1.2);C(x,18,-20,1.8,'#120c08');sh(x,'M12-28l2-6 3 6Z',o.c[1],1);if(o.extra)o.extra(x);x.restore()}});

 // ===== Àgbò, Carneiro de Xangô =====
 R('agbo',200,160,.5,(x,F)=>{const t=G_T();quad(x,F,{L:78,H:34,lh:20,stride:7,lw:7,body:['#f0e8d8','#c8b8a0','#7a6850'],belly:'#fff',leg:'#5a4030',legF:'#3a2818',foot:hoof,
  pat:(x,y0,L,H)=>{for(let i=0;i<10;i++)C(x,-L*.38+i*L*.085,y0-H*(.55+(i%2)*.28),5,'#e8dcc8',.8);sh(x,'M-12 '+(y0-H)+'L12 '+(y0-H)+' 10 '+(y0-H*.4)+' -10 '+(y0-H*.4)+'Z','#c8281a',1.2);for(let i=0;i<5;i++)C(x,-8+i*4,y0-H*.42,1.6,i%2?'#fff':'#c8281a',.5)},
  tail:(x,tx,ty)=>C(x,tx,ty,5,'#e8dcc8',1),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy+4);sh(x,'M-6-10C4-14 16-10 20-2C20 4 16 8 8 8C0 8-6 4-6-10Z',lg(x,0,-14,0,8,['#f0e8d8','#a89878']),1.8);
   ln(x,'M2-10C-8-26 -24-14 -16 2C-10 10 0 4-4-4',OL,8);ln(x,'M2-10C-8-26 -24-14 -16 2C-10 10 0 4-4-4','#c89a50',5.6);for(let i=0;i<4;i++)ln(x,'M'+(-4-i*4)+' '+(-18+i*3)+'l2 3','#8a6a30',1);C(x,10,-4,2,'#c8281a');C(x,10,-4,.8,'#000');contas(x,4,6,14,['#c8281a','#fff']);x.restore();
   if(F.atk){x.save();x.globalCompositeOperation='lighter';let d='M'+(hx+10)+' '+(hy-40);for(let i=1;i<5;i++)d+='L'+(hx+10+(i%2?8:-4))+' '+(hy-40+i*10);ln(x,d,'rgba(255,240,140,.9)',2.4);x.restore()}}})},32);

 // ===== Cavalo de Xangô =====
 R('cavxango',200,160,.5,(x,F)=>cavalo(x,F,{c:['#c86a4a','#8a3a20','#4a1a0a'],belly:'#d88a6a',mane:'#1a0a06',
  pat:(x,y0,L,H)=>{sh(x,'M-14 '+(y0-H)+'L12 '+(y0-H)+' 10 '+(y0-H*.35)+' -12 '+(y0-H*.35)+'Z','#fff',1.2);for(let i=0;i<4;i++)sh(x,'M'+(-12+i*6)+' '+(y0-H)+'l3 0 0 '+(H*.65)+'-3 0Z','#c8281a');
   x.save();x.translate(-1,y0-H*.7);for(const s of[-1,1])sh(x,'M0 0C'+(s*6)+' -4 '+(s*8)+' 0 '+(s*7)+' 4C'+(s*4)+' 2 '+(s*2)+' 2 0 3Z',GOLD,.8);x.restore()},
  extra:(x)=>contas(x,4,0,14,['#c8281a','#fff'])}),34);

 // ===== Afẹ́fẹ́, Espírito do Vento =====
 R('afefe',170,210,.5,(x,F)=>{const t=G_T();for(let i=0;i<6;i++){const r=26-i*3.6,y=-12-i*16;x.save();x.globalAlpha=.55;E(x,Math.sin(t*3+i)*6,y,r,6,'rgba(220,235,240,.8)');x.restore();ln(x,'M'+(-r+Math.sin(t*3+i)*6)+' '+y+'a'+r+' 6 0 0 1 '+r*1.6+' -2','rgba(255,255,255,.8)',1.4)}
  for(let i=0;i<5;i++){const a=t*4+i*1.26;sh(x,'M'+(Math.cos(a)*30)+' '+(-50+Math.sin(a)*40)+'l4-2 2 4Z','#6aa83a',.6)}
  x.save();x.translate(Math.sin(t*3+6)*6,-108);C(x,0,0,11,'rgba(230,240,245,.9)',1.2);for(const s of[-4,4])E(x,s,-1,2,1.4,'#3a5a6a');E(x,0,5,F.atk?3.4:2,F.atk?2.6:1.2,'#3a5a6a');
  for(let i=0;i<3;i++)ln(x,'M8 '+(-3+i*3)+'q8-2 14 '+(i-1)*3,'rgba(255,255,255,.8)',1.2);x.restore();if(F.atk)for(let i=0;i<3;i++)ln(x,'M20 '+(-60+i*12)+'q20-6 40 0','rgba(255,255,255,.85)',2)},20);

 // ===== Ajá, Cão de Ogum =====
 R('aja',190,150,.5,(x,F)=>quad(x,F,{L:64,H:20,lh:22,stride:9,lw:5,body:['#a87a4a','#7a4e28','#3a2410'],belly:'#d8b888',leg:'#7a4e28',legF:'#3a2410',foot:(x,fx,fy)=>E(x,fx+1,fy,3.4,1.8,'#7a4e28',.8),
  pat:(x,y0,L,H)=>{for(let i=0;i<3;i++)E(x,-L*.25+i*L*.2,y0-H*.75,5,3,'#5a3418')},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*6:Math.sin(G_T()*3)*4;const d='M'+tx+' '+ty+'C'+(tx-10)+' '+(ty-8)+' '+(tx-14)+' '+(ty-14+w)+' '+(tx-10)+' '+(ty-20+w);ln(x,d,OL,5);ln(x,d,'#7a4e28',3)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);sh(x,'M-6 2C-6-6 4-9 10-5C14-3 22-1 24 2C18 6 6 6-6 2Z',lg(x,0,-9,0,6,['#b88a5a','#5a3418']),1.5);for(const s of[-2,4])sh(x,'M'+(s-2)+' -5l1-8 4 6Z','#7a4e28',1.1);
   C(x,6,-2,1.8,'#1a0a06');C(x,23,1,1.5,'#1a0a06');ln(x,'M-4 4L4 6',OL,4);ln(x,'M-4 4L4 6','#6a7a8a',2.4);for(let i=0;i<3;i++)C(x,-3+i*3,5+i*.6,1.2,'#2a8a4a');if(F.atk){sh(x,'M8 4L22 3 18 8Z','#8a1a1a',.8)}x.restore()}}),30);

 // ===== Guerreiro de Ferro (Ogum) =====
 R('guerferro',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:PELE,body:['#5a6a7a','#2a3440'],legC:['#4a5a6a','#2a3440'],leg:32,tor:34,sw:34,ww:24,arm:17,aw:8,lw:9,hr:11,
  garb:(x,top,hip,sw,ww)=>{for(let i=0;i<4;i++)ln(x,'M'+(-sw/2+2)+' '+(top+6+i*6)+'L'+(sw/2-2)+' '+(top+6+i*6),'#8a9aaa',1.4);contas(x,0,top+2,sw-4,['#2a8a4a','#1a5a2a']);mariwo(x,hip-6,ww+8,'#d8c070',t)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,10,lg(x,0,-10,0,10,[PELE[0],PELE[1]]),1.6);mariwo(x,-8,20,'#d8c070',t+1);sh(x,'M-10-4C-10-14 10-14 10-4Z','#4a5a6a',1.4);C(x,4,-1,1.8,'#1a0a06');ln(x,'M2 5l5 0','#2a1008',1.2);x.restore()},weapon:ada})},26);

 // ===== Espírito da Forja =====
 R('espforja',170,210,.52,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,0,-50,46,'rgba(255,120,30,.3)');x.restore();
  hum(x,F,{skin:['#ff9a40','#c8401a','#5a1008'],body:['#3a2a22','#1a100a'],leg:30,tor:32,sw:32,ww:24,arm:17,aw:8,lw:8,hr:11,
   garb:(x,top,hip,sw,ww)=>{for(let i=0;i<5;i++){x.save();x.globalCompositeOperation='lighter';ln(x,'M'+(-sw/2+4+i*6)+' '+(top+4)+'l'+(i%2?3:-2)+' '+(hip-top-6),'rgba(255,160,40,.8)',1.4);x.restore()}sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+4)+' '+(hip+12)+' '+(-ww/2-4)+' '+(hip+12)+'Z','#5a3a2a',1.2)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<3;i++){const w=Math.sin(t*6+i)*3;sh(x,'M'+(-7+i*5)+' -6C'+(-9+i*5)+' -14 '+(-4+i*5+w)+' -18 '+(-2+i*5+w)+' -24C'+(1+i*5)+' -16 '+(2+i*5)+' -10 '+(0+i*5)+' -6Z',['#ff4a10','#ff9a20','#ffe060'][i],.6)}
    C(x,0,0,10,lg(x,0,-10,0,10,['#3a2a22','#1a100a']),1.6);for(const s of[-3,4]){x.save();x.globalCompositeOperation='lighter';glow(x,s,-1,5,'rgba(255,180,40,.9)');x.restore();C(x,s,-1,1.6,'#ffe060')}x.restore()},
   weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-22',OL,5);ln(x,'M0 8L0-22','#6a4a2a',3);sh(x,'M-8-20L8-20 8-30-8-30Z',lg(x,0,-30,0,-20,['#9aa0a8','#3a4048']),1.4);x.restore();
    if(F.atk){x.save();x.globalCompositeOperation='lighter';for(let i=0;i<6;i++)C(x,hx+Math.cos(i)*14,hy+Math.sin(i*1.7)*10,1.4,'#ffd040');x.restore()}}})},24);

 // ===== Espírito das Águas (Iemanjá) =====
 R('espaguas',170,210,.52,(x,F)=>{const t=G_T();x.save();x.globalAlpha=.9;hum(x,F,{skin:['#7ab8e0','#3a7ab0','#1a3a6a'],body:['#a8d8f0','#3a7ab0'],leg:28,tor:28,sw:24,ww:18,arm:15,aw:5,lw:5,hr:10,
  lower:(x,F,hip)=>{const w=Math.sin(t*3)*4;sh(x,'M-10 '+hip+'L10 '+hip+'C14 '+(hip+14)+' 18 -4 '+(22+w)+' -1L'+(-22+w)+' -1C-16-4-14 '+(hip+14)+' -10 '+hip+'Z',lg(x,0,hip,0,0,['#a8d8f0','#2a6aa0']),1.4);for(let i=0;i<4;i++){x.beginPath();x.arc(-15+i*10+w,-4,4,PI,0);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1.4;x.stroke()}},
  garb:(x,top,hip,sw,ww)=>{contas(x,0,top+2,sw-4,['#c8f0ff','#fff','#7ab8e0'])},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<9;i++)ln(x,'M'+(-4+i)+' '+(-8+i*.5)+'L'+(-6+i*1.4)+' 12','#c8e8ff',1);C(x,0,0,9,lg(x,0,-9,0,9,['#8ac8f0','#3a7ab0']),1.4);sh(x,'M-8-6L-6-14-3-9 0-16 3-9 6-14 8-6Z','#e8f0f8',1);
   for(let i=0;i<5;i++)buzio(x,-6+i*3,-6,.6);C(x,4,-1,1.6,'#1a3a6a');x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);C(x,0,0,7,'#e8f0f8',1.2);C(x,0,0,4,'#c8d8e8');x.globalCompositeOperation='lighter';if(F.atk)glow(x,0,0,20,'rgba(160,220,255,.7)');x.restore()}});x.restore()},20);

 // ===== Grande Peixe =====
 R('grpeixe',220,175,.5,(x,F)=>{const t=G_T(),w=F.walk?Math.sin(F.ph):Math.sin(t*2)*.5,b=-20-F.bob*2;for(let i=0;i<4;i++){x.save();x.globalAlpha=.5;x.beginPath();x.arc(-30+i*20+Math.sin(t+i)*3,-2,8,PI,0);x.strokeStyle='#c8f0ff';x.lineWidth=1.6;x.stroke();x.restore()}
  x.save();x.translate(0,b);sh(x,'M-40 0L-66 '+(-18+w*6)+' -62 0 -66 '+(18+w*6)+'Z',lg(x,-66,-18,-66,18,['#5ab0e0','#1a5a9a']),1.6);
  sh(x,'M-44 0C-30-26 20-30 44-6C50 0 46 8 40 10C20 24-30 22-44 0Z',lg(x,0,-30,0,22,['#7ad0f0','#2a7ab8','#0e3a6a']),2);E(x,0,8,34,10,'rgba(240,250,255,.7)');
  for(let i=0;i<6;i++)for(let j=0;j<2;j++){x.beginPath();x.arc(-26+i*10,-10+j*8,4,PI*.2,PI*.8);x.strokeStyle='#1a5a9a';x.lineWidth=1.2;x.stroke()}
  sh(x,'M-10-24L6-34 14-20Z','#2a7ab8',1.4);sh(x,'M0 14L-8 26 8 16Z','#2a7ab8',1.2);C(x,30,-6,4,'#fff',1.2);C(x,31,-6,2.2,'#000');const o=F.atk?5:1;sh(x,'M44 2L52 '+(-o)+' 52 '+(4+o)+'Z','#5a1a2a',1);x.restore()},46);

 // ===== Guardião das Conchas =====
 R('conchas',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:PELE,body:['#e8e0c8','#a89878'],leg:32,tor:36,sw:36,ww:26,arm:17,aw:8.4,lw:9,hr:12,
  garb:(x,top,hip,sw,ww)=>{for(let r=0;r<6;r++)for(let c=0;c<5;c++)buzio(x,-sw/2+5+c*(sw-10)/4+(r%2)*2,top+4+r*5.4,1);saia(['#f0f0f0','#7ab8e0','#2a5a9a'])(x,top,hip,sw,ww)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,12,lg(x,0,-12,0,12,[PELE[0],PELE[1]]),1.6);sh(x,'M-12-2C-14-16 14-16 12-2Z','#e8e0c8',1.4);for(let i=0;i<6;i++)buzio(x,-9+i*3.6,-8,.8);for(let i=0;i<7;i++)buzio(x,-9+i*3,4+Math.abs(i-3)*.8+6,.6);C(x,5,-1,2,'#1a0a06');x.restore()},
  weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-28',OL,5);ln(x,'M0 8L0-28','#6a4a2a',3);E(x,0,-32,7,9,lg(x,0,-40,0,-24,['#fff0e0','#e8a890']),1.4);for(let i=0;i<4;i++)ln(x,'M-5 '+(-36+i*3)+'L5 '+(-36+i*3),'#c88a70',.8);x.restore()}})},28);

 // ===== Ìgbín, Caramujo Branco (Oxalá) =====
 R('igbin',190,120,.62,(x,F)=>{const b=-F.bob,st=F.walk?Math.sin(F.ph)*3:0,t=G_T();x.scale(1.25,1.25);
  sh(x,'M-30 0C-30-6-14-8 10-8C22-8 28-14 30-20C32-14 34-6 30 0Z',lg(x,0,-20,0,0,['#f8f4ec','#d8d0c0']),1.6);
  x.save();x.translate(28,-20+st*.3);for(const s of[-1,1]){ln(x,'M0 0C'+(s*2)+' -8 '+(s*4+2)+' -14 '+(s*5+3)+' -18',OL,3.2);ln(x,'M0 0C'+(s*2)+' -8 '+(s*4+2)+' -14 '+(s*5+3)+' -18','#e8e0d4',1.6);C(x,s*5+3,-18,2,'#2a2a2a')}x.restore();
  x.save();x.translate(-6+st,-24+b);C(x,0,0,19,lg(x,-10,-18,10,18,['#ffffff','#e8e0d0','#a89878']),2);x.beginPath();for(let k=0;k<60;k++){const a=k*.2,r=17-k*.27;const px=Math.cos(a)*r,py=Math.sin(a)*r;k?x.lineTo(px,py):x.moveTo(px,py)}x.strokeStyle='#a89878';x.lineWidth=1.6;x.stroke();
  x.globalCompositeOperation='lighter';glow(x,0,0,26,'rgba(255,255,240,'+(F.atk?.5:.18)+')');x.restore()},30);

 // ===== Pomba Branca de Oxalá =====
 R('pombab',200,175,.5,(x,F)=>{x.save();x.globalCompositeOperation='lighter';glow(x,0,-76,36,'rgba(255,255,240,.35)');x.restore();bird(x,F,{alt:66,s:1.1,hover:1.5,
  wing:(x,far)=>wingShape(x,far,['#ffffff','#e8e8f0','#b8b8c8'],46,16,(x,l,w)=>{for(let i=1;i<5;i++)ln(x,'M'+l*(.25+i*.15)+' '+(-w*(.2+i*.18))+'l'+l*.05+' '+w*.4,'rgba(0,0,40,.15)',1.2)}),
  tail:(x)=>sh(x,'M-12-2L-30 2-30-8-12-8Z','#f0f0f8',1.4),
  body:(x)=>sh(x,'M-14-4C-10-14 6-16 14-10C20-4 16 6 6 8C-6 10-14 6-14-4Z',lg(x,0,-16,0,10,['#ffffff','#d0d0e0']),2),
  head:(x,F)=>{x.save();x.translate(15,-12);C(x,0,0,6.4,'#fff',1.6);C(x,2,-1,1.4,'#2a2a2a');sh(x,'M5 0L10 1 5 3Z','#e8c0a0',1);x.restore()}})},22);

 // ===== Guardião do Pano Branco (Oxalá) =====
 R('panob',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:PELE,body:['#ffffff','#d8d8e0'],leg:30,tor:30,sw:26,ww:22,arm:15,aw:6,lw:6,hr:10,bobK:.8,
  lower:(x,F,hip)=>{sh(x,'M-12 '+hip+'L12 '+hip+' 16-1-16-1Z',lg(x,0,hip,0,0,['#ffffff','#c8c8d0']),1.6);for(let i=0;i<3;i++)ln(x,'M'+(-8+i*8)+' '+(hip+4)+'l'+(i-1)*2+' '+(-hip-6),'rgba(0,0,40,.12)',1.4)},
  garb:(x,top,hip,sw,ww)=>{contas(x,0,top+2,sw-4,['#fff','#e8e8f0']);sh(x,'M'+(-sw/2)+' '+(top+2)+'L'+(sw/2)+' '+(top+18)+' '+(sw/2)+' '+(top+24)+' '+(-sw/2)+' '+(top+8)+'Z','#f0f0f8',1)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,9,lg(x,0,-9,0,9,[PELE[0],PELE[1]]),1.4);sh(x,'M-10 2C-12-12-4-16 2-16C8-16 12-12 10 2C8-6-8-6-10 2Z','#ffffff',1.2);sh(x,'M-8-14L-6-22 0-18 6-22 8-14Z','#e8e8f0',1);C(x,4,-1,1.6,'#1a0a06');x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 14L0-40',OL,4);ln(x,'M0 14L0-40','#d8dce8',2.4);for(let i=0;i<3;i++){E(x,0,-14-i*10,6-i,1.6,'#e8eef8',.8);for(const s of[-1,1])ln(x,'M'+(s*(6-i))+' '+(-14-i*10)+'l0 4','#c8ccd8',1)}C(x,0,-44,3,'#fff',1);
   x.globalCompositeOperation='lighter';glow(x,0,-44,F.atk?20:10,'rgba(255,255,240,.7)');x.restore()}})},22);

 // ===== Ọ̀kín, Ave Real =====
 R('okin',170,150,.55,(x,F)=>bird(x,F,{alt:60,s:1.05,hover:1.3,
  wing:(x,far)=>wingShape(x,far,['#ffffff','#e8e0f0','#a898c0'],48,16),
  tail:(x,F)=>{const w=Math.sin(G_T()*3)*4;for(let i=0;i<3;i++)sh(x,'M-12-4C-30 '+(-6+i*4)+' -48 '+(-2+i*6+w)+' -64 '+(-10+i*8+w)+'C-50 '+(4+i*4)+' -30 '+(2+i*3)+' -12 0Z',['#ffffff','#e8e0f0','#c8b8e0'][i],1);C(x,-62,-6+w,3,'#2a5ae8',1);C(x,-58,6+w,2.4,'#2ad0a0',1)},
  body:(x)=>sh(x,'M-14-4C-10-14 6-16 14-10C20-4 16 6 6 8C-6 10-14 6-14-4Z',lg(x,0,-16,0,10,['#ffffff','#d8d0e8']),2),
  head:(x,F)=>{x.save();x.translate(15,-12);C(x,0,0,6.4,'#fff',1.6);for(let i=0;i<4;i++){ln(x,'M-2-5l'+(-4+i*2)+' -9','#5a4a8a',1);C(x,-6+i*2,-15,1.6,GOLD,.6)}C(x,2,-1,1.6,'#2a1a3a');sh(x,'M5-1L11 1 5 3Z','#e8a030',1);x.restore()}}),20);

 // ===== Ẹkùn, Leopardo Real =====
 R('ekun',190,120,.52,(x,F)=>{x.scale(1.1,1.1);quad(x,F,{L:82,H:26,lh:20,stride:9,lw:6.6,body:['#f8d080','#e0a840','#8a5a18'],belly:'#fff4d8',leg:'#e0a840',legF:'#8a5a18',foot:(x,fx,fy)=>E(x,fx+1,fy,3.6,1.8,'#e0a840',.8),
  pat:(x,y0,L,H)=>{for(let i=0;i<14;i++){const px=-L*.42+i*L*.065,py=y0-H*(.3+(i%3)*.22);x.beginPath();x.arc(px,py,2.6,0,5.2);x.strokeStyle='#2a1a0a';x.lineWidth=1.4;x.stroke()}},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*4;const d='M'+tx+' '+ty+'C'+(tx-16)+' '+(ty+2)+' '+(tx-26)+' '+(ty-6+w)+' '+(tx-30)+' '+(ty-16+w);ln(x,d,OL,5.4);ln(x,d,'#e0a840',3.4);for(let i=1;i<4;i++)C(x,tx-i*8,ty-i*2+w*i/4,1.4,'#2a1a0a')},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);C(x,4,-2,10,lg(x,0,-12,0,8,['#f8d890','#c88a30']),1.6);for(const s of[-3,7])sh(x,'M'+(s-3)+' -9l2-6 4 5Z','#e0a840',1.2);
   sh(x,'M10-2C16-2 18 4 14 7L6 6Z','#fff4d8',1.2);for(let i=0;i<4;i++)C(x,-2+i*3,-8+(i%2)*2,1,'#2a1a0a');for(const s of[2,8]){C(x,s,-4,2,'#e8e040');E(x,s,-4,.5,1.6,'#000')}C(x,15,1,1.4,'#3a1a1a');
   if(F.atk){sh(x,'M6 5L18 4 14 10Z','#8a1a1a',1);sh(x,'M8 5l1 3 1-3ZM14 5l1 3 1-3Z','#fff')}x.restore()}})},30);

 // ===== Ẹfọ̀n, Búfalo da Floresta (Oyá) =====
 R('efon',200,150,.5,(x,F)=>quad(x,F,{L:88,H:38,lh:18,stride:7,lw:9,body:['#a8583a','#7a3420','#3a160a'],belly:'#8a4a30',leg:'#5a2814',legF:'#3a160a',foot:hoof,
  pat:(x,y0,L,H)=>{contas(x,L*.3,y0-H*.7,14,['#8a1a3a','#e8a030'])},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*3;ln(x,'M'+tx+' '+ty+'C'+(tx-8)+' '+(ty+8)+' '+(tx-6)+' '+(ty+18+w)+' '+(tx-10)+' '+(ty+24+w),'#3a160a',2.4);E(x,tx-10,ty+26+w,2.4,4,'#1a0a04',.8)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy+6);if(F.atk)x.translate(4,4);sh(x,'M-8-12C4-16 18-12 22-2C24 6 20 10 12 10C2 10-6 4-8-12Z',lg(x,0,-16,0,10,['#a8583a','#4a1e0e']),1.8);
   for(const s of[-1,1])sh(x,'M2-12C'+(s*10+2)+' -14 '+(s*16+2)+' -8 '+(s*14+2)+' 0C'+(s*10+2)+' -6 '+(s*6+2)+' -8 2-8Z','#2a2018',1.4);sh(x,'M-4-14C0-18 8-18 10-14L8-10-2-10Z','#c8a060',1);
   for(const s of[-6,10])sh(x,'M'+s+' -6l-6-2 4 6Z','#c8a060',1);C(x,10,-6,2,'#120c08');E(x,19,4,4,3,'#5a2814',1);x.restore()}}),38);

 // ===== Aroni, Espírito das Ervas (uma perna só) =====
 R('aroni',150,170,.55,(x,F)=>{const t=G_T();hum(x,F,{skin:['#6a8a3a','#3a5a1a','#1a2e0a'],body:['#4a7a2a','#1a3a0a'],leg:24,tor:24,sw:22,ww:16,arm:14,aw:5,lw:7,hr:10,bobK:3,
  lower:(x,F,hip)=>{const j=F.walk?Math.abs(Math.sin(F.ph))*6:0;limb(x,[[0,hip],[2,hip/2-j],[0,-1-j]],'#3a5a1a',7);E(x,2,-1-j,5,2.4,'#3a5a1a',1)},
  garb:(x,top,hip,sw,ww)=>{for(let i=0;i<8;i++){const a=i*.8;sh(x,'M'+(Math.cos(a)*9)+' '+(top+10+i*2)+'c4-4 8-2 6 2c-2 4-6 2-6-2Z',i%2?'#8ac04a':'#5a9a2a',.6)}},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<6;i++){const a=-PI*.9+i*PI*.16;sh(x,'M0-6Q'+(Math.cos(a)*10)+' '+(Math.sin(a)*10-6)+' '+(Math.cos(a)*18)+' '+(Math.sin(a)*14-4)+'Q'+(Math.cos(a)*8)+' '+(Math.sin(a)*6-4)+' 0-6Z','#6aa83a',.8)}
   C(x,0,0,9,lg(x,0,-9,0,9,['#7a9a4a','#3a5a1a']),1.4);sh(x,'M6 0C12 0 14 4 10 6L4 4Z','#5a7a2a',1);C(x,3,-2,1.8,'#f0e040');C(x,3,-2,.8,'#000');x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<5;i++){const an=-1+i*.5;sh(x,'M0 0Q'+(Math.cos(an)*6)+' '+(Math.sin(an)*6-6)+' '+(Math.cos(an)*12)+' '+(Math.sin(an)*12-4)+'Q'+(Math.cos(an)*4)+' '+(Math.sin(an)*4)+' 0 0Z','#8ac04a',.6)}if(F.atk){x.globalCompositeOperation='lighter';glow(x,4,-6,18,'rgba(160,255,120,.7)')}x.restore()}})},20);

 // ===== Guardião da Encruzilhada (Exu) =====
 R('encruz',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:PELE,body:['#1a1a1a','#0a0a0a'],legC:['#c8281a','#8a1a10'],leg:30,tor:30,sw:28,ww:20,arm:16,aw:6,lw:7,hr:10,
  garb:(x,top,hip,sw,ww)=>{sh(x,'M0 '+(top+1)+'L'+(sw/2)+' '+(top+3)+' '+(ww/2)+' '+hip+' 0 '+hip+'Z','#c8281a',0);contas(x,0,top+2,sw-4,['#c8281a','#1a1a1a']);for(let i=0;i<5;i++)buzio(x,-ww/2+3+i*(ww-6)/4,hip-3,.9)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,10,lg(x,0,-10,0,10,[PELE[0],PELE[1]]),1.6);sh(x,'M-10-2C-8-10-2-14 4-16C8-24 14-28 16-26C12-20 10-12 10-2Z','#c8281a',1.4);sh(x,'M-10-2C-8-10-4-13 0-14L0-2Z','#1a1a1a',0);
   for(let i=0;i<4;i++)buzio(x,-6+i*4,-3,.7);C(x,4,1,1.8,F.atk?'#ff4020':'#1a0a06');ln(x,'M1 6C3 8 6 8 8 6','#2a1008',1.2);x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 10L0-30',OL,5);ln(x,'M0 10L0-30','#3a2010',3);C(x,0,-32,4,'#c8281a',1.2);for(let i=0;i<5;i++)buzio(x,0,-4-i*5,.8);x.restore();
   if(F.atk){x.save();x.globalCompositeOperation='lighter';glow(x,hx,hy,18,'rgba(255,60,40,.6)');x.restore()}}})},22);

 // ===== Ere, Píton Sagrada do arco-íris (Oxumarê) =====
 R('ere',220,175,.5,(x,F)=>{const cols=['#e8281a','#ff9a20','#ffe040','#4ac04a','#2a8ae8','#8a4ac8'];x.save();x.globalCompositeOperation='lighter';glow(x,0,-20,70,'rgba(255,255,200,.12)');x.restore();
  serp(x,F,{len:170,th:26,amp:9,lift:24,n:26,body:['#b8a070','#7a6040','#3a2a14'],belly:'rgba(240,230,180,.6)',
   pat:(x,px,py,r,i)=>{x.save();x.beginPath();x.ellipse(px,py,r/2,r/2,0,0,7);x.clip();E(x,px,py-r*.12,r*.5,r*.3,cols[Math.floor(i/2)%6]+'cc');x.restore()},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-10-9C2-13 16-10 24-3C24 3 16 7 2 7C-8 7-12 2-10-9Z',lg(x,0,-13,0,7,['#c8b080','#6a5030']),1.8);for(let i=0;i<6;i++)ln(x,'M'+(-6+i*3)+' -10l0 4',cols[i],1.6);
    C(x,8,-4,2.4,'#ffe040',1);E(x,8,-4,.6,1.8,'#000');if(F.atk){sh(x,'M6 4L26 1 24 9 8 7Z','#8a1a1a',1);ln(x,'M24 4l6-2M24 4l6 2','#c02020',1)}x.restore()}})},46);

 // ===== Guardião da Palha (Obaluaiê) =====
 R('palha',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:PELE,body:['#d8b870','#a8883a'],leg:30,tor:34,sw:32,ww:26,arm:16,aw:7.4,lw:8,hr:12,
  lower:(x,F,hip)=>{legs2(x,F,hip,[PELE[1],PELE[2]],7,30);for(let i=0;i<13;i++){const px=-16+i*2.6,s=Math.sin(t*2+i)*1.6;ln(x,'M'+px+' '+(hip-4)+'l'+s+' '+(-hip-10),i%2?'#c8a050':'#e8c870',2)}},
  garb:(x,top,hip,sw,ww)=>{for(let i=0;i<12;i++){const px=-sw/2+i*sw/11;ln(x,'M'+px+' '+(top-2)+'l'+(Math.sin(t*2+i))+' '+(hip-top+4),i%2?'#c8a050':'#e8c870',2)}contas(x,0,top+8,sw-6,['#1a1a1a','#c8281a','#fff'])},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-12 10C-14-6-8-18 0-20C8-18 14-6 12 10Z','#e8c870',1.6);for(let i=0;i<11;i++){const px=-11+i*2.2;ln(x,'M'+px+' '+(-16+Math.abs(px)*.6)+'l'+Math.sin(t*2+i)*1.2+' 26',i%2?'#c8a050':'#a8883a',1.8)}
   sh(x,'M-4-22L4-22 2-28-2-28Z','#c8a050',1);x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);for(let i=0;i<9;i++)ln(x,'M0 4L'+(-5+i*1.2)+' -26','#c8a050',1.2);E(x,0,0,3,4,'#8a1a1a',1);for(let i=0;i<3;i++)buzio(x,0,-4-i*5,.6);x.restore()}})},26);

 // ===== Guerreira do Rio Obá =====
 R('guerrioba',170,210,.52,(x,F)=>hum(x,F,{skin:PELE,body:['#e8a030','#a8601a'],leg:30,tor:30,sw:26,ww:22,arm:15,aw:6,lw:6.6,hr:10,
  garb:(x,top,hip,sw,ww)=>{contas(x,0,top+2,sw-4,['#c8281a','#e8a030']);saia(['#c8281a','#e8a030','#8a1a10'])(x,top,hip,sw,ww)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,9,lg(x,0,-9,0,9,[PELE[0],PELE[1]]),1.4);sh(x,'M-10 0C-12-14 10-16 10-4C6-8 0-8-6-6C-6-2-8 2-10 4Z','#c8281a',1.2);sh(x,'M-10-2C-12 4-10 8-6 8L-6-4Z','#e8a030',1);
   C(x,4,-1,1.6,'#1a0a06');ln(x,'M2 5l4 0','#5a1a10',1.2);x.restore()},
  offhand:(x,hx,hy)=>{x.save();x.translate(hx,hy);C(x,0,0,9,'#c8281a',1.6);C(x,0,0,5,'#e8a030',1);C(x,0,0,2,'#fff');x.restore()},weapon:ada}),22);

 // ===== Espírito da Lama Primordial (Nanã) =====
 R('lama',170,210,.52,(x,F)=>{const t=G_T();for(let i=0;i<4;i++)E(x,-20+i*14,-2,10,3,'#4a3a3a');hum(x,F,{skin:['#7a6a72','#4a3a42','#22181e'],body:['#6a5a62','#2a1e24'],leg:30,tor:34,sw:34,ww:28,arm:17,aw:8.6,lw:9,hr:12,bobK:.6,
  lower:(x,F,hip)=>{const s=F.walk?Math.sin(F.ph)*4:0;sh(x,'M-14 '+hip+'L14 '+hip+'C18 '+(hip/2)+' 20-6 24-1L-24-1C-20-6-18 '+(hip/2)+' -14 '+hip+'Z',lg(x,0,hip,0,0,['#6a5a62','#3a2a30']),1.6);for(let i=0;i<5;i++){const px=-18+i*9;sh(x,'M'+px+' -1q2-'+(5+s)+' 4 0Z','#4a3a42',.6)}},
  garb:(x,top,hip,sw,ww)=>{for(let i=0;i<6;i++){const px=-sw/2+5+i*(sw-10)/5,d=(t*12+i*7)%20;x.save();x.globalAlpha=1-d/20;E(x,px,top+8+d,1.8,2.6,'#4a3a42');x.restore()}contas(x,0,top+2,sw-6,['#8a4ac8','#fff'])},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-12 6C-14-8-6-14 2-14C10-14 14-8 12 6C8 12-8 12-12 6Z',lg(x,0,-14,0,12,['#8a7a82','#3a2a30']),1.8);for(let i=0;i<3;i++)E(x,-6+i*6,-12-Math.sin(t*2+i)*2,3,4,'#5a4a52',.8);
   for(const s of[-3,5])C(x,s,-2,2,F.atk?'#c890ff':'#e8d8f0');E(x,1,5,3,1.6,'#22181e');x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8C-4 0 4-12 0-26C-4-30-8-28-8-24',OL,5);ln(x,'M0 8C-4 0 4-12 0-26C-4-30-8-28-8-24','#a87acc',3);for(let i=0;i<4;i++)buzio(x,0,-4-i*5,.6);x.restore()}})},28);

 // ===== Mensageiro de Ifá (papagaio-cinzento de cauda vermelha, o ìkóóde) =====
 R('mensifa',200,175,.5,(x,F)=>bird(x,F,{alt:64,s:1.15,hover:1.3,
  wing:(x,far)=>wingShape(x,far,['#c8c8d0','#8a8a96','#4a4a56'],48,16,(x,l,w)=>{for(let i=1;i<5;i++)ln(x,'M'+l*(.25+i*.15)+' '+(-w*(.2+i*.18))+'l'+l*.05+' '+w*.4,'rgba(255,255,255,.3)',1.2)}),
  tail:(x)=>{sh(x,'M-12-4L-32 0-30-10-12-8Z','#e8201a',1.4);ln(x,'M-14-6L-32-4','#a81a10',1.2)},
  body:(x)=>{sh(x,'M-14-4C-10-14 6-16 14-10C20-4 16 6 6 8C-6 10-14 6-14-4Z',lg(x,0,-16,0,10,['#d8d8e0','#7a7a86']),2);for(let i=0;i<4;i++)ln(x,'M'+(-4+i*4)+' -10q-1 4 0 8','rgba(255,255,255,.35)',1)},
  head:(x,F)=>{x.save();x.translate(15,-12);C(x,0,0,7,lg(x,0,-7,0,7,['#e8e8f0','#9a9aa6']),1.6);E(x,2,-1,3.4,3,'#fff');C(x,2.4,-1,1.4,'#f0e040');C(x,2.4,-1,.7,'#000');
   sh(x,'M5-4C11-6 13 0 11 4C9 2 7 1 5 2Z','#2a2a2a',1.2);if(F.atk){for(let i=0;i<3;i++)C(x,14+i*5,-6-i*2,1.6,GOLD,.5)}x.restore()}}),22);
}

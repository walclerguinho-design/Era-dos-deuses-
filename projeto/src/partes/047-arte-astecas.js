// ================= Arte nova: criaturas astecas (22) =================
{const {sh,ln,lg,rg,eye,OL,E,C,limb,glow,quad,serp,bird,wingShape,legs2,R,G_T,hum,wingsFeather,SKIN}=ART2,PI=Math.PI;
 const JADE=['#7ae0a8','#2aa870','#0e5a3a'],TURQ='#2ac0c0',GOLD='#e8b830',RED='#c8281a';
 // cocar de penas (leque) — usado por guerreiros e espíritos
 const cocar=(x,cx,cy,r,cols,n)=>{n=n||7;for(let i=0;i<n;i++){const a=-PI*.9+i*(PI*.8/(n-1));const ex=cx+Math.cos(a)*r,ey=cy+Math.sin(a)*r;
   sh(x,'M'+cx+' '+cy+'Q'+(cx+Math.cos(a-.12)*r*.7)+' '+(cy+Math.sin(a-.12)*r*.7)+' '+ex+' '+ey+'Q'+(cx+Math.cos(a+.12)*r*.7)+' '+(cy+Math.sin(a+.12)*r*.7)+' '+cx+' '+cy+'Z',cols[i%cols.length],1.2)}
   C(x,cx,cy,r*.18,GOLD,1.2)};
 // macuahuitl: clava de madeira com lâminas de obsidiana
 const macua=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-36',OL,7);ln(x,'M0 8L0-36','#8a5a2a',5);
   for(let i=0;i<6;i++){const yy=-8-i*5;for(const s of[-1,1])sh(x,'M'+(s*2.5)+' '+yy+'l'+(s*4)+' -1.6 0 3.6Z','#1a1a2a',.8)}x.restore()};
 const escudo=(x,hx,hy,a,F,cols)=>{x.save();x.translate(hx,hy);C(x,0,0,9,cols[0],1.6);C(x,0,0,5.5,cols[1],1);for(let i=0;i<3;i++)ln(x,'M'+(-4+i*4)+' 8l0 6',cols[2]||'#fff',1.6);x.restore()};
 const tanga=cols=>(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-1)+' '+(hip-5)+'L'+(ww/2+1)+' '+(hip-5)+' '+(ww/2)+' '+(hip+3)+' 3 '+(hip+14)+' -3 '+(hip+14)+' '+(-ww/2)+' '+(hip+3)+'Z',cols[0],1.3);ln(x,'M'+(-ww/2-1)+' '+(hip-5)+'L'+(ww/2+1)+' '+(hip-5),cols[1],2.4)};
 const fogo=(x,cx,cy,s,t)=>{for(let i=0;i<3;i++){const w=Math.sin(t*6+i*2)*2*s;sh(x,'M'+(cx-5*s+i*3*s)+' '+cy+'C'+(cx-7*s+i*3*s)+' '+(cy-8*s)+' '+(cx-2*s+i*3*s+w)+' '+(cy-12*s)+' '+(cx+i*3*s+w)+' '+(cy-18*s)+'C'+(cx+3*s+i*3*s)+' '+(cy-10*s)+' '+(cx+4*s+i*3*s)+' '+(cy-4*s)+' '+(cx+2*s+i*3*s)+' '+cy+'Z',['#ff4a10','#ff9a20','#ffe060'][i])}};

 // ===== Xiuhcóatl: serpente de fogo turquesa =====
 R('xiuhcoatl',210,140,.52,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,10,-30,70,'rgba(60,220,255,.28)');x.restore();
  serp(x,F,{len:140,th:20,amp:8,lift:30,n:22,body:['#7af0f0','#1aa8c0','#0a4a6a'],belly:'rgba(255,200,80,.7)',
   pat:(x,px,py,r,i)=>{if(i%3===0){ln(x,'M'+px+' '+(py-r*.45)+'l0 '+r*.9,'#ffb020',1.6)}if(i%4===2)fogo(x,px,py-r*.4,.45,t+i)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-10-6C0-14 14-12 22-4C26 0 24 6 16 7C6 8-6 6-10-6Z',lg(x,0,-12,0,6,['#8af8f8','#1a8aa8']),1.8);
    sh(x,'M2-10C4-22 10-26 14-30C12-20 12-14 10-9Z','#ff9a20',1.3);sh(x,'M-4-8C-6-18-2-22 0-26C2-18 2-12 0-8Z','#ffd040',1.2);
    C(x,8,-4,2.6,'#ffe060',1);E(x,8,-4,.7,2,'#000');if(F.atk){sh(x,'M14 2L30-2 28 8 14 6Z','#a02010',1);x.save();x.globalCompositeOperation='lighter';glow(x,34,2,20,'rgba(255,140,30,.8)');x.restore()}x.restore()}})},44);

 // ===== Colibri de Huitzilopochtli =====
 R('colibri',200,175,.5,(x,F)=>{const f={...F,walk:true,ph:G_T()*45};bird(x,f,{alt:70,s:1.5,
  wing:(x,far)=>wingShape(x,far,['#a0f0ff','#3ab0e0','#1a5aa0'],34,9),
  tail:(x)=>sh(x,'M-12-4L-28 2-26-4-28-8-12-8Z','#1a7a5a',1.2),
  body:(x)=>{sh(x,'M-14-6C-10-14 6-14 12-8C16-2 10 4 2 4C-8 4-14 0-14-6Z',lg(x,0,-14,0,4,['#4af0a0','#1a9a6a']),1.8);sh(x,'M4-8C10-10 13-6 12-2C8-2 5-4 4-8Z','#ff3a5a',1)},
  head:(x,F)=>{x.save();x.translate(12,-9);C(x,0,0,6,lg(x,0,-6,0,6,['#3ae0a0','#0e7a5a']),1.6);C(x,2,-1,1.6,'#000');C(x,2.4,-1.4,.5,'#fff');
   const L=F.atk?30:24;ln(x,'M5 0L'+L+' 2',OL,3);ln(x,'M5 0L'+L+' 2','#2a2a2a',1.6);x.restore()}})},22);

 // ===== Águia de Tenochtitlan (com a serpente no bico) =====
 R('aguia',170,150,.52,(x,F)=>bird(x,F,{alt:62,s:1.1,hover:1.2,
  wing:(x,far)=>wingShape(x,far,['#c89a5a','#7a4a1e','#3a200a'],58,20,(x,l,w)=>{for(let i=1;i<6;i++)ln(x,'M'+l*(.2+i*.13)+' '+(-w*(.18+i*.16))+'l'+(l*.05)+' '+w*.5,'rgba(0,0,0,.35)',1.6)}),
  tail:(x)=>{sh(x,'M-14-2L-40 6-42-4-14-8Z','#6a3e18',1.6);ln(x,'M-30 0l0-6M-36 2l0-7','#f0e0c0',1.6)},
  body:(x)=>{sh(x,'M-18-4C-14-14 6-16 16-10C22-4 18 6 8 8C-6 10-18 6-18-4Z',lg(x,0,-16,0,10,['#a8743a','#5a3414']),2);limb(x,[[2,6],[6,14]],'#e8c040',3);for(let i=0;i<3;i++)ln(x,'M6 14l'+(i*2-2)+' 4','#1a1a1a',1.6)},
  head:(x,F)=>{x.save();x.translate(18,-12);sh(x,'M-8 4C-10-6-2-12 6-11C12-10 14-4 12 4C6 8-4 8-8 4Z',lg(x,0,-12,0,6,['#e8c890','#a8783a']),1.8);
   C(x,4,-4,2.4,'#ffcc40',1);C(x,4.4,-4,1.1,'#000');sh(x,'M9-5C16-6 19-1 16 4L11 1Z','#f0c020',1.2);
   const w=Math.sin(G_T()*5)*3;ln(x,'M14 2C18 10 10 14 14 20C18 26 '+(10+w)+' 30 '+(14+w)+' 36',OL,4.4);ln(x,'M14 2C18 10 10 14 14 20C18 26 '+(10+w)+' 30 '+(14+w)+' 36','#4a9a3a',2.6);x.restore()}}),26);

 // ===== Serpente Emplumada (Quetzalcóatl) =====
 R('serpenteE',200,150,.52,(x,F)=>{x.translate(0,-18);serp(x,F,{len:140,th:18,amp:10,lift:30,n:22,body:['#8af07a','#2aa05a','#0e5a2e'],belly:'rgba(255,220,90,.75)',
   pat:(x,px,py,r,i)=>{if(i%2===0&&i>2){const c=['#2ad0a0','#e8281a','#ffd030'][i%3];sh(x,'M'+(px-2)+' '+(py-r*.4)+'Q'+(px-6)+' '+(py-r*1.4)+' '+(px-10)+' '+(py-r*1.6)+'Q'+(px-3)+' '+(py-r*1.1)+' '+(px+2)+' '+(py-r*.4)+'Z',c,1)}},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<5;i++){const a=-2.4+i*.28;sh(x,'M-4-4Q'+(-4+Math.cos(a)*14)+' '+(-4+Math.sin(a)*14-4)+' '+(-4+Math.cos(a)*24)+' '+(-4+Math.sin(a)*24)+'Q'+(-2+Math.cos(a)*12)+' '+(-2+Math.sin(a)*12)+' -2-2Z',['#2ad0a0','#1a8a5a','#e8281a','#2ad0a0','#ffd030'][i],1.1)}
    sh(x,'M-8-7C2-11 14-9 20-3C22 2 16 6 4 6C-6 6-10 2-8-7Z',lg(x,0,-11,0,6,['#9af08a','#2a8a4a']),1.8);C(x,6,-3,2.4,'#ffe040',1);E(x,6,-3,.6,1.8,'#000');
    if(F.atk){sh(x,'M6 3L24 0 22 8 8 6Z','#a02020',1);ln(x,'M22 4l6-2M22 4l6 2','#c02020',1)}x.restore()}});x.translate(0,18)},30);

 // ===== Ave Quetzal =====
 R('quetzalave',200,175,.5,(x,F)=>bird(x,F,{alt:72,s:1.15,hover:1.4,
  wing:(x,far)=>wingShape(x,far,['#7af0a0','#1aa860','#0a5a30'],46,15),
  tail:(x,F)=>{const w=Math.sin(G_T()*3+(F.ph||0))*5;for(const [d,c] of [[0,'#2ae08a'],[5,'#0e8a4a']]){sh(x,'M-12-4C-30 '+(0+d)+' -50 '+(8+w+d)+' -74 '+(4+w+d)+'C-56 '+(14+w+d)+' -32 '+(6+d)+' -12 0Z',c,1.2)}},
  body:(x)=>{sh(x,'M-14-4C-10-14 6-16 14-10C20-4 16 6 6 8C-6 10-14 6-14-4Z',lg(x,0,-16,0,10,['#3ae08a','#0e8a4a']),2);sh(x,'M2-2C10-2 16 0 12 6C4 9-4 8-6 4Z','#e8201a',1.2)},
  head:(x,F)=>{x.save();x.translate(15,-12);C(x,0,0,7,lg(x,0,-7,0,7,['#4af0a0','#0e7a4a']),1.6);sh(x,'M-6-4C-4-14 4-14 6-6Z','#2ae08a',1.2);C(x,2,-1,1.8,'#000');C(x,2.4,-1.4,.6,'#fff');sh(x,'M6 0L12 2 6 4Z','#f0c020',1);x.restore()}}),22);

 // ===== Formiga Negra de Quetzalcóatl =====
 R('formiga',190,120,.62,(x,F)=>{x.scale(1.25,1.25);const t=F.walk?F.ph:0,b=-F.bob;
  const pata=(px,ph,far)=>{const s=Math.sin(t+ph)*5;limb(x,[[px,-14+b],[px+s*.5+6,-22+b],[px+s+10,-1]],far?'#14141c':'#2a2a36',2.4)};
  for(let i=0;i<3;i++)pata(-6+i*10,i*2.1+1,1);
  E(x,-22,-14+b,14,10,lg(x,-22,-24,-22,-4,['#4a4a5a','#16161e']),1.8);for(let i=0;i<3;i++)ln(x,'M'+(-30+i*7)+' '+(-22+b)+'l2 14','rgba(255,255,255,.12)',1.4);
  C(x,-6,-15+b,4,'#22222c',1.4);E(x,6,-16+b,10,7,lg(x,6,-23,6,-9,['#4a4a5a','#16161e']),1.6);
  for(let i=0;i<3;i++)pata(-2+i*8,i*2.1,0);
  x.save();x.translate(20,-20+b);C(x,0,0,8,lg(x,0,-8,0,8,['#555566','#16161e']),1.6);C(x,3,-2,2.2,'#d03020');C(x,3.6,-2.6,.7,'#fff');
  for(const s of[-1,1])ln(x,'M0-6C'+(s*2+2)+' -18 8 -22 14 -22','#2a2a36',1.6);
  const m=F.atk?.5:Math.sin(G_T()*4)*.1;for(const s of[-1,1]){x.save();x.translate(7,3);x.rotate(s*(.3+m));sh(x,'M0-2C6-4 12-2 12 2C9 1 4 2 0 2Z','#6a3a1a',1.2);x.restore()}x.restore()},26);

 // ===== Cipactli: crocodilo primordial com bocas nas juntas =====
 R('cipactli',200,110,.52,(x,F)=>{const boca=(px,py)=>{sh(x,'M'+(px-5)+' '+py+'Q'+px+' '+(py+5)+' '+(px+5)+' '+py+'Q'+px+' '+(py-3)+' '+(px-5)+' '+py+'Z','#8a1a1a',1);for(let i=0;i<3;i++)sh(x,'M'+(px-3+i*3)+' '+(py-.5)+'l1 2 1-2Z','#fff')};
  quad(x,F,{L:110,H:22,lh:9,stride:7,lw:7.6,knee:false,body:['#7aa08a','#3a6a5a','#16302a'],belly:'#d8c890',leg:'#3a6a5a',legF:'#1e3a32',
  foot:(x,fx,fy)=>{boca(fx,fy-4);for(let i=0;i<3;i++)ln(x,'M'+fx+' '+fy+'l'+(3+i*1.6)+' '+(i-1),'#16302a',1.4)},
  pat:(x,y0,L,H)=>{for(let i=0;i<10;i++){const px=-L*.42+i*L*.09;sh(x,'M'+(px-3)+' '+(y0-H*.9)+'l3-7 3 7Z','#c8a040',1)}for(let i=0;i<4;i++)E(x,-L*.3+i*L*.2,y0-H*.5,4,3,'#2a4a3a')},
  tail:(x,tx,ty,F)=>{const w=F.walk?Math.sin(F.ph)*6:Math.sin(G_T()*1.5)*3;sh(x,'M'+tx+' '+(ty-4)+'C'+(tx-20)+' '+(ty-2+w)+' '+(tx-34)+' '+(ty+4+w)+' '+(tx-46)+' '+(ty+10+w)+'C'+(tx-30)+' '+(ty+12)+' '+(tx-14)+' '+(ty+12)+' '+tx+' '+(ty+10)+'Z','#3a6a5a',1.8)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-2,hy+6);const o=F.atk?8:2;sh(x,'M-4-8C10-12 30-10 40-6L40-2 0 0Z','#4a7a6a',1.8);sh(x,'M-4 2L40 2C38 '+(6+o)+' 20 '+(8+o)+' 0 '+(8+o)+'Z','#3a6a5a',1.8);
   for(let i=0;i<6;i++){sh(x,'M'+(8+i*5)+' -1l1.4 3 1.4-3Z','#fff');sh(x,'M'+(8+i*5)+' '+(3+o*.8)+'l1.4-3 1.4 3Z','#fff')}C(x,6,-9,3,'#f0d040',1.2);E(x,6,-9,.8,2.4,'#000');x.restore()}})},46);

 // ===== Espectro do Espelho (Tezcatlipoca) =====
 R('espectro',150,170,.52,(x,F)=>{const t=G_T();x.save();x.globalAlpha=.85;
  for(let i=0;i<5;i++){x.save();x.globalAlpha=.18;C(x,Math.sin(t+i)*10,-30-i*16-((t*20+i*12)%20),14+i*2,'#2a2a3a');x.restore()}
  hum(x,F,{skin:['#3a3a4a','#22222e','#121218'],body:['#2a2a3a','#121218'],leg:30,tor:30,sw:24,ww:18,arm:15,aw:5.6,hr:10,
   lower:(x,F,hip)=>{const sw=F.walk?F.leg*7:0;limb(x,[[-4,hip],[-4-sw*.4,hip+15],[-4-sw,0]],'#22222e',7);limb(x,[[4,hip],[4+sw*.4,hip+15],[4+sw,-4]],'#3a3a4a',7);
    x.save();x.translate(4+sw,-3);E(x,0,0,6,5,lg(x,-6,-6,6,6,['#9aa0b0','#14141a','#5a6070']),1.4);x.globalCompositeOperation='lighter';glow(x,0,0,10,'rgba(150,160,220,.4)');x.restore()},
   garb:(x,top,hip,sw,ww)=>{for(let i=0;i<4;i++)ln(x,'M'+(-sw/2+2)+' '+(top+4+i*5)+'L'+(sw/2-2)+' '+(top+4+i*5),'rgba(200,200,90,.55)',1.6)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,10,'#1a1a22',1.6);for(let i=0;i<3;i++)ln(x,'M-9 '+(-3+i*4)+'L9 '+(-3+i*4),i===1?'#e8c030':'#121218',2.4);
    C(x,4,-2,2,F.atk?'#ff4030':'#e8e8f0');cocar(x,-2,-8,14,['#1a1a22','#4a4a5a','#e8c030'],5);x.restore()},
   weapon:(x,hx,hy)=>{x.save();x.translate(hx,hy);E(x,4,0,7,8,lg(x,0,-8,8,8,['#c0c8d8','#1a1a22','#6a7080']),1.6);x.globalCompositeOperation='lighter';glow(x,4,0,16,'rgba(160,170,240,'+(F.atk?.7:.3)+')');x.restore()}});x.restore()},20);

 // ===== Peru de Jade (Chalchiuhtotolin) =====
 R('peru',200,175,.5,(x,F)=>{x.scale(1.35,1.35);const b=-F.bob,t=G_T();
  for(let i=0;i<9;i++){const a=-PI*.95+i*PI*.11;const r=36;sh(x,'M-10 '+(-26+b)+'Q'+(-10+Math.cos(a-.08)*r*.6)+' '+(-26+b+Math.sin(a-.08)*r*.6)+' '+(-10+Math.cos(a)*r)+' '+(-26+b+Math.sin(a)*r)+'Q'+(-10+Math.cos(a+.08)*r*.6)+' '+(-26+b+Math.sin(a+.08)*r*.6)+' -10 '+(-26+b)+'Z',i%2?'#1a8a5a':'#2ac08a',1.2);
   C(x,-10+Math.cos(a)*r*.82,-26+b+Math.sin(a)*r*.82,2.4,'#e8c030',.8)}
  legs2(x,F,-14+b,['#c8a050','#9a7a3a'],3,14);
  E(x,0,-24+b,16,12,lg(x,0,-36,0,-12,['#4ad09a','#0e6a42']),1.8);for(let i=0;i<4;i++)ln(x,'M'+(-8+i*5)+' '+(-30+b)+'q2 6 0 10','rgba(0,40,20,.4)',1.4);
  x.save();x.translate(12,-34+b+(F.atk?6:Math.sin(t*3)));ln(x,'M-4 10C0 4 0-2 2-6',OL,7);ln(x,'M-4 10C0 4 0-2 2-6','#8ad0e0',4.4);
  C(x,3,-8,5.4,'#9ae0f0',1.4);C(x,4,-9,1.4,'#000');sh(x,'M7-8L12-6 7-5Z','#e8c030',1);sh(x,'M8-6C11-2 9 4 7 6C6 2 6-2 7-6Z','#d02a2a',1);x.restore()},24);

 // ===== Ahuízotl: cão d'água com mão na cauda =====
 R('ahuizotl',180,110,.52,(x,F)=>quad(x,F,{L:72,H:26,lh:14,stride:7,lw:6.4,body:['#3a4a5a','#1e2a36','#0e141a'],belly:'#4a5a6a',leg:'#1e2a36',legF:'#0e141a',
  foot:(x,fx,fy)=>{for(let i=0;i<3;i++)ln(x,'M'+fx+' '+fy+'l'+(2+i*1.4)+' '+(i-1.5),'#0e141a',1.4)},
  pat:(x,y0,L,H)=>{for(let i=0;i<8;i++)ln(x,'M'+(-L*.4+i*L*.1)+' '+(y0-H*.95)+'l-3-5','#2a3a4a',2)},
  tail:(x,tx,ty,F)=>{const w=F.atk?-14:F.walk?F.leg*6:Math.sin(G_T()*2)*4;const d='M'+tx+' '+ty+'C'+(tx-14)+' '+(ty-10)+' '+(tx-20)+' '+(ty-24+w)+' '+(tx-14)+' '+(ty-34+w);
   ln(x,d,OL,6.4);ln(x,d,'#1e2a36',4.4);x.save();x.translate(tx-14,ty-36+w);C(x,0,0,4.4,'#5a4a42',1.2);for(let i=0;i<4;i++){const a=-2.2+i*.42;ln(x,'M0 0l'+Math.cos(a)*8+' '+Math.sin(a)*8,OL,2.8);ln(x,'M0 0l'+Math.cos(a)*8+' '+Math.sin(a)*8,'#7a6a5a',1.4)}x.restore()},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-6-8C4-12 16-8 22-2C24 2 20 6 12 6C2 6-6 4-6-8Z',lg(x,0,-12,0,6,['#3a4a5a','#16202a']),1.8);
   sh(x,'M-2-8L-4-16 4-10Z','#2a3a4a',1.2);C(x,8,-4,2.2,'#c0f040',1);E(x,8,-4,.6,1.8,'#000');if(F.atk)sh(x,'M10 3L24 1 22 7Z','#8a1a1a',1);x.restore()}}),32);

 // ===== Rã de Tláloc (olhos de anéis) =====
 const sapo=(x,F,o)=>{const b=-F.bob,j=F.walk?Math.abs(Math.sin(F.ph))*8:0,s=o.s||1;x.save();x.scale(s,s);x.translate(0,-j);
  limb(x,[[-12,-8+b],[-24,-2],[-14,-1]],o.c[2],5);E(x,0,-12+b,20,13,lg(x,0,-25,0,0,o.c),1.8);E(x,4,-6+b,13,6,o.belly);if(o.pat)o.pat(x,b);
  limb(x,[[10,-6+b],[14,-1]],o.c[1],4);x.save();x.translate(14,-18+b);sh(x,'M-6 0C-4-10 10-10 16-2C14 4 6 6-4 4Z',lg(x,0,-10,0,4,o.c),1.6);
  for(const ex of[-1,6])C(x,ex,-7,4.4,o.eyeR||o.c[0],1.4);for(const ex of[-1,6]){C(x,ex,-7,2.4,'#f0e040');E(x,ex,-7,.6,2,'#000')}
  if(F.atk){const L=o.tongue||22;ln(x,'M14 0L'+(14+L)+' -2',OL,3.6);ln(x,'M14 0L'+(14+L)+' -2','#e85a7a',2);C(x,14+L,-2,2.2,'#e85a7a',1)}if(o.mouth)o.mouth(x);x.restore();x.restore()};
 R('ra',150,100,.6,(x,F)=>sapo(x,F,{s:1.5,c:['#7ad0f0','#2a8ac0','#0e3a6a'],belly:'#d8f0f8',eyeR:'#f0f0f0',
  pat:(x,b)=>{for(let i=0;i<3;i++)C(x,-10+i*8,-18+b,2,'#0e3a6a')},mouth:(x)=>{for(let i=0;i<3;i++)sh(x,'M'+(6+i*3)+' 2l1 3 1-3Z','#fff',.5)}}),24);

 // ===== Serpente da Chuva =====
 R('serpchuva',220,175,.5,(x,F)=>{const t=G_T();for(let i=0;i<10;i++){const px=-70+i*15,py=-120+((t*120+i*37)%110);ln(x,'M'+px+' '+py+'l-2 7','rgba(120,190,255,.7)',1.6)}
  sh(x,'M-70-124C-74-140-50-150-36-140C-30-156 0-158 10-144C24-154 50-148 52-132C66-130 70-116 56-112L-64-112C-80-114-80-124-70-124Z','rgba(130,150,180,.85)',1.4);
  serp(x,F,{len:170,th:28,amp:10,lift:26,n:26,body:['#8ac8f0','#2a70b0','#0e2a5a'],belly:'rgba(220,240,255,.6)',
   pat:(x,px,py,r,i)=>{if(i%2===0){C(x,px,py-r*.12,r*.16,'#0e2a5a');C(x,px,py-r*.12,r*.08,'#f0f8ff')}},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-10-9C2-13 16-10 24-3C24 3 16 7 2 7C-8 7-12 2-10-9Z',lg(x,0,-13,0,7,['#9ad8f8','#2a6aa8']),1.8);
    C(x,6,-4,3.6,'#f0f0f0',1.2);C(x,6,-4,2,'#1a4a8a');sh(x,'M14 4l2 6 2-6Z','#fff',.6);if(F.atk){sh(x,'M6 4L26 1 24 9 8 7Z','#a02020',1)}x.restore()}})},46);

 // ===== Borboleta de Xochiquetzal =====
 R('borboleta',130,140,.55,(x,F)=>{const t=G_T(),f=Math.abs(Math.sin((F.walk?F.ph:t*4)*1.6)),y=-62-F.bob*2+Math.sin(t*2)*3;x.save();x.translate(0,y);
  const asa=(far)=>{x.save();x.scale(1-f*.7*(far?1:.9),1);const o=far?'cc':'';
   sh(x,'M0 0C-8-30-40-40-42-20C-44-6-20 0 0 0Z',lg(x,0,-40,0,0,['#ff6aa0'+o,'#e8281a'+o,'#ff9a20'+o]),1.6);sh(x,'M0 0C-6 12-30 24-32 12C-34 4-16-2 0 0Z',lg(x,0,0,0,24,['#ffd030'+o,'#e86a1a'+o]),1.4);
   C(x,-26,-22,6,'#2ad0c0',1);C(x,-26,-22,2.6,'#fff');for(let i=0;i<5;i++)E(x,-20+Math.cos(i*1.26)*5,10+Math.sin(i*1.26)*5,2.4,1.6,'#fff',0,i*1.26);x.restore()};
  x.save();x.scale(-1,1);asa(1);x.restore();asa(0);
  E(x,0,0,3.4,12,'#3a1a2a',1.4);C(x,0,-13,4,'#3a1a2a',1.2);for(const s of[-1,1])ln(x,'M0-16C'+(s*4)+' -24 '+(s*7)+' -28 '+(s*9)+' -28','#3a1a2a',1.2);
  if(F.atk){x.globalCompositeOperation='lighter';for(let i=0;i<6;i++)glow(x,Math.cos(i+t*3)*24,Math.sin(i+t*3)*18,6,'rgba(255,200,120,.7)')}x.restore()},18);

 // ===== Serpente de Jade =====
 R('serpjade',180,120,.55,(x,F)=>{x.save();x.globalCompositeOperation='lighter';glow(x,0,-14,60,'rgba(80,255,160,.18)');x.restore();
  serp(x,F,{len:130,th:22,amp:8,lift:22,n:20,body:JADE,belly:'rgba(240,255,220,.55)',
   pat:(x,px,py,r,i)=>{if(i%3===0)ln(x,'M'+px+' '+(py-r*.48)+'l0 '+r*.96,GOLD,2.2);if(i%3===1)C(x,px,py-r*.15,r*.12,'#d8ffe8')},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-8-8C2-12 14-10 20-3C21 2 15 6 2 6C-6 6-10 2-8-8Z',lg(x,0,-12,0,6,['#9af0c0','#1a8a5a']),1.8);
    ln(x,'M-4-8L-4 5',GOLD,2);C(x,7,-4,2.4,'#ff4030',1);E(x,7,-4,.6,1.8,'#000');if(F.atk){sh(x,'M6 3L22 0 20 8 8 6Z','#5a1a1a',1);ln(x,'M20 4l6-2M20 4l6 2','#c02020',1)}x.restore()}})},40);

 // ===== Tecolote, a Coruja de Mictlán =====
 R('tecolote',200,175,.5,(x,F)=>{const fl=F.walk||F.atk;bird(x,F,{alt:fl?66:40,s:1.2,hover:fl?1:0,
  wing:(x,far)=>wingShape(x,far,['#a08a6a','#5a4a34','#2a2018'],44,17,(x,l,w)=>{for(let i=1;i<5;i++)ln(x,'M'+l*(.2+i*.16)+' '+(-w*(.2+i*.18))+'l'+l*.04+' '+w*.4,'#f0e0c0',1.4)}),
  tail:(x)=>sh(x,'M-12-2L-26 4-26-6-12-8Z','#5a4a34',1.4),
  body:(x)=>{E(x,-1,-5,15,12,lg(x,0,-17,0,7,['#9a8466','#4a3a28']),2);for(let i=0;i<4;i++)ln(x,'M'+(-6+i*4)+' -6l-1 4','#f0e0c0',1.2);limb(x,[[2,6],[4,12]],'#c8a050',2.4)},
  head:(x,F)=>{x.save();x.translate(10,-16);C(x,0,0,10,lg(x,0,-10,0,10,['#a8906e','#5a4a34']),1.6);for(const s of[-1,1])sh(x,'M'+(s*5)+' -8l'+(s*3)+' -9 '+(-s*4)+' 6Z','#5a4a34',1.2);
   for(const s of[-4,4]){C(x,s,-1,4.6,'#f0e0c8',1);C(x,s,-1,3,F.atk?'#ff5020':'#f0a020');C(x,s,-1,1.6,'#000')}sh(x,'M-1 3L1 3 0 7Z','#3a2a1a',1);
   for(let i=0;i<2;i++)C(x,-12+i*24,6,1.4,'#e8e0d0');x.restore()}})},24);

 // ===== Semeador de Milho (gigante) =====
 const milho=(x,cx,cy,s,rot)=>{x.save();x.translate(cx,cy);x.rotate(rot||0);x.scale(s,s);sh(x,'M-2 6C-8-2-6-14 0-20C6-14 8-2 2 6Z','#6aa83a',1);E(x,0,-8,3.6,9,'#f0c830',1);for(let i=0;i<4;i++)ln(x,'M-3 '+(-14+i*4)+'L3 '+(-14+i*4),'#c89a20',.8);x.restore()};
 R('semeador',170,210,.52,(x,F)=>{x.scale(1.15,1.15);hum(x,F,{skin:['#c88a5a','#9a5e34','#5a3418'],leg:34,tor:36,sw:34,ww:24,arm:18,aw:8,lw:9,hr:12,
  garb:(x,top,hip,sw,ww)=>{tanga(['#f0e8d0','#2aa070'])(x,top,hip,sw,ww);sh(x,'M'+(-sw/2)+' '+(top+2)+'L'+(sw/2)+' '+(top+2)+' '+(sw/2-4)+' '+(top+14)+' '+(-sw/2+4)+' '+(top+14)+'Z','#f0e8d0',1.2);for(let i=0;i<5;i++)ln(x,'M'+(-sw/2+4+i*6)+' '+(top+8)+'l3 0','#c8281a',2)},
  back:(x,F,top,hip)=>{E(x,-16,top+18,10,14,'#a8783a',1.6);ln(x,'M-12 '+(top+4)+'L10 '+(hip-4),'#6a4a1a',2.4);for(let i=0;i<3;i++)milho(x,-20+i*6,top+6,.55,-.3+i*.3)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<5;i++)milho(x,-10+i*5,-8,.7,-.6+i*.3);C(x,0,0,12,lg(x,0,-12,0,12,['#d89a6a','#9a5e34']),1.6);sh(x,'M-12-4L12-4 12 0-12 0Z','#2aa070',1);C(x,5,2,1.8,'#1a0a06');ln(x,'M3 7l5 0','#5a2a10',1.4);x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);ln(x,'M0 0L0 26',OL,5);ln(x,'M0 0L0 26','#8a5a2a',3);sh(x,'M-3 26L3 26 0 34Z','#3a3a3a',1);if(F.atk){for(let i=0;i<5;i++)C(x,10+i*5,4+i*3,1.6,'#f0c830',.6)}x.restore()}})},30);

 // ===== Ave de Fogo do Quinto Sol =====
 R('fenixsolar',150,130,.55,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,0,-70,60,'rgba(255,160,40,.4)');x.restore();
  bird(x,F,{alt:62,s:1,hover:1.6,
   wing:(x,far)=>{wingShape(x,far,['#ffe060','#ff8a20','#c82a0a'],52,18);if(!far)fogo(x,40,-14,.6,t)},
   tail:(x)=>{for(let i=0;i<3;i++){const w=Math.sin(t*5+i)*4;sh(x,'M-12-4C-26 '+(-6+i*4)+' -40 '+(-4+i*5+w)+' -54 '+(-8+i*6+w)+'C-38 '+(2+i*4)+' -24 '+(2+i*2)+' -12 0Z',['#ffe060','#ff8a20','#e8281a'][i],1)}},
   body:(x)=>sh(x,'M-14-4C-10-14 6-16 14-10C20-4 16 6 6 8C-6 10-14 6-14-4Z',lg(x,0,-16,0,10,['#fff0a0','#ff9a20','#c83a0a']),2),
   head:(x,F)=>{x.save();x.translate(15,-12);C(x,0,0,7,lg(x,0,-7,0,7,['#fff0a0','#ff8a20']),1.6);fogo(x,-4,-4,.5,t+1);C(x,2,-1,1.8,'#fff');C(x,2.4,-1,1,'#c82a0a');sh(x,'M6-1L13 1 6 3Z','#3a1a0a',1);
    x.restore();x.save();x.translate(-4,-26);C(x,0,0,10,rg(x,-3,-3,12,['#fff8c0','#ffb020','#e85a10']),1.4);for(let i=0;i<8;i++){const a=i*PI/4+t;ln(x,'M'+Math.cos(a)*11+' '+Math.sin(a)*11+'L'+Math.cos(a)*16+' '+Math.sin(a)*16,'#ffd040',2)}x.restore()}})},20);

 // ===== Guerreiro Estelar (Centzon Huitznahua) =====
 R('guerest',170,210,.52,(x,F)=>{x.scale(1.1,1.1);const t=G_T();hum(x,F,{skin:['#4a5ab8','#2a3478','#141a40'],leg:30,tor:32,sw:28,ww:20,arm:16,aw:6.4,lw:7.4,hr:10,
  garb:(x,top,hip,sw,ww)=>{tanga(['#f0f0f8','#e8c030'])(x,top,hip,sw,ww);for(let i=0;i<6;i++){const sx=-sw/2+4+((i*7)%(sw-6)),sy=top+4+i*4.4;x.save();x.globalCompositeOperation='lighter';glow(x,sx,sy,4,'rgba(255,255,255,'+(.5+.4*Math.sin(t*3+i))+')');x.restore();C(x,sx,sy,1,'#fff')}
   for(const s of[-1,1])ln(x,'M'+(s*4)+' '+(top+2)+'L'+(s*4)+' '+(hip-6),'#f0f0f8',1.8)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);cocar(x,-2,-6,18,['#f0f0f8','#2a3478','#e8c030','#f0f0f8'],7);C(x,0,0,10,lg(x,0,-10,0,10,['#5a6ac8','#2a3478']),1.6);
   ln(x,'M-9 0L9 0','#f0f0f8',3);C(x,4,-1,1.8,'#fff');C(x,4,-1,.8,'#000');x.restore()},
  offhand:(x,hx,hy,a,F)=>escudo(x,hx,hy,a,F,['#2a3478','#f0f0f8','#e8c030']),weapon:macua})},26);

 // ===== Jaguar Sombrio =====
 R('jaguar',190,120,.52,(x,F)=>{x.scale(1.1,1.1);quad(x,F,{L:84,H:28,lh:20,stride:9,lw:7,body:['#3a3440','#1a1620','#0a080e'],belly:'#2a2430',leg:'#1e1a24',legF:'#0e0c12',
  foot:(x,fx,fy)=>E(x,fx+1,fy,3.8,2,'#1e1a24',.8),
  pat:(x,y0,L,H)=>{for(let i=0;i<10;i++){const px=-L*.4+i*L*.085,py=y0-H*(.3+(i%3)*.2);C(x,px,py,3.2,'rgba(0,0,0,0)',0);x.beginPath();x.arc(px,py,3,0,7);x.strokeStyle='rgba(120,100,140,.55)';x.lineWidth=1.4;x.stroke();C(x,px,py,1,'rgba(120,100,140,.55)')}},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*4;const d='M'+tx+' '+ty+'C'+(tx-16)+' '+(ty+2)+' '+(tx-26)+' '+(ty-6+w)+' '+(tx-30)+' '+(ty-16+w);ln(x,d,OL,5.6);ln(x,d,'#1e1a24',3.6)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);C(x,4,-2,11,lg(x,0,-13,0,9,['#3a3440','#141018']),1.6);for(const s of[-4,8])sh(x,'M'+(s-3)+' -10l2-6 4 5Z','#1e1a24',1.2);
   sh(x,'M10-2C16-2 18 4 14 7L6 6Z','#2a2430',1.4);x.save();x.globalCompositeOperation='lighter';for(const s of[2,9])glow(x,s,-4,6,'rgba(255,220,60,.7)');x.restore();for(const s of[2,9]){C(x,s,-4,2.2,'#ffe040');E(x,s,-4,.5,1.8,'#000')}
   if(F.atk){sh(x,'M6 5L18 4 14 10Z','#8a1a1a',1);sh(x,'M8 5l1 3 1-3ZM14 5l1 3 1-3Z','#fff')}x.restore()}})},32);

 // ===== Espírito do Milho =====
 R('espmilho',170,210,.52,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,0,-50,40,'rgba(255,230,90,.25)');x.restore();
  hum(x,F,{skin:['#a8d860','#6aa83a','#3a6a1a'],body:['#f0d860','#c8a020'],leg:28,tor:28,sw:22,ww:16,arm:14,aw:5,lw:6,hr:10,
   garb:(x,top,hip,sw,ww)=>{for(let i=0;i<4;i++)for(let j=0;j<3;j++)C(x,-6+j*6,top+5+i*5,2,'#ffe880',.6);for(const s of[-1,1])sh(x,'M0 '+hip+'C'+(s*10)+' '+(hip-10)+' '+(s*18)+' '+(hip-6)+' '+(s*20)+' '+(hip+8)+'C'+(s*12)+' '+(hip+2)+' '+(s*6)+' '+(hip+2)+' 0 '+hip+'Z','#6aa83a',1.2)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<7;i++){const a=-PI*.85+i*PI*.12,w=Math.sin(t*2+i)*.06;ln(x,'M0-4Q'+Math.cos(a+w)*10+' '+(Math.sin(a+w)*10-4)+' '+Math.cos(a+w)*18+' '+(Math.sin(a+w)*18-2),'#e8c860',1.6)}
    sh(x,'M-10 0C-12-10 12-10 10 0C10 8 4 12 0 12C-4 12-10 8-10 0Z',lg(x,0,-10,0,12,['#f0d860','#c8a020']),1.6);C(x,4,-1,1.6,'#3a6a1a');ln(x,'M2 5l4 0','#6a4a10',1.2);x.restore()},
   weapon:(x,hx,hy,a,F)=>{milho(x,hx,hy,.9,-a+PI);if(F.atk){x.save();x.globalCompositeOperation='lighter';glow(x,hx,hy,18,'rgba(255,230,90,.7)');x.restore()}}})},20);

 // ===== Espírito da Dualidade (Ometéotl) =====
 R('dualidade',170,210,.52,(x,F)=>{const t=G_T();x.scale(1.1,1.1);x.save();x.globalCompositeOperation='lighter';glow(x,0,-56,50,'rgba(200,180,255,.22)');x.restore();
  hum(x,F,{skin:['#f0e8f8','#a8a0c0','#4a4060'],legC:['#f0e8f8','#1a1424'],armF:'#f0e8f8',armB:'#1a1424',body:['#f0e8f8','#1a1424'],leg:30,tor:32,sw:26,ww:18,arm:16,aw:6,lw:7,hr:11,
   garb:(x,top,hip,sw,ww)=>{x.save();x.beginPath();x.rect(-sw,top-2,sw,hip-top+4);x.clip();sh(x,'M'+(-sw/2)+' '+(top+2)+'C'+(-sw/2-2)+' '+(top+16)+' '+(-ww/2)+' '+(hip-6)+' '+(-ww/2)+' '+hip+'L0 '+hip+'L0 '+(top-1)+'Z','#1a1424');x.restore();
    C(x,0,top+14,6,'#e8c030',1.2);x.save();x.beginPath();x.rect(-7,top+7,7,14);x.clip();C(x,0,top+14,6,'#1a1424');x.restore();for(let i=0;i<8;i++){const a=i*PI/4+t;ln(x,'M'+Math.cos(a)*7+' '+(top+14+Math.sin(a)*7)+'l'+Math.cos(a)*3+' '+Math.sin(a)*3,'#e8c030',1.2)}},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);cocar(x,0,-6,17,['#f0e8f8','#1a1424','#e8c030'],7);C(x,0,0,11,'#f0e8f8',1.6);x.save();x.beginPath();x.rect(-12,-12,12,24);x.clip();C(x,0,0,11,'#1a1424');x.restore();
    C(x,5,-1,1.8,'#2a2040');C(x,-5,-1,1.8,F.atk?'#ff4030':'#f0e8f8');ln(x,'M0-11L0 11','#e8c030',1.2);x.restore()},
   weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);C(x,0,0,5,rg(x,-1,-1,6,['#fff8c0','#e8c030']),1);x.globalCompositeOperation='lighter';glow(x,0,0,F.atk?22:12,'rgba(255,240,180,.6)');x.restore()},
   offhand:(x,hx,hy)=>{x.save();x.translate(hx,hy);C(x,0,0,5,'#1a1424',1);x.globalCompositeOperation='lighter';glow(x,0,0,12,'rgba(140,100,220,.5)');x.restore()}})},24);

 // ===== Sapo da Terra (Tlaltecuhtli) =====
 R('sapoterra',170,120,.6,(x,F)=>sapo(x,F,{s:1.6,tongue:16,c:['#c8a060','#8a6a30','#4a3410'],belly:'#e8d8a0',eyeR:'#e8d8a0',
  pat:(x,b)=>{for(const [px,py] of [[-12,-14],[0,-20],[-4,-8]]){sh(x,'M'+(px-3)+' '+(py+b)+'Q'+px+' '+(py+b+3)+' '+(px+3)+' '+(py+b)+'Q'+px+' '+(py+b-2)+' '+(px-3)+' '+(py+b)+'Z','#8a1a1a',.8);sh(x,'M'+(px-1.6)+' '+(py+b-.4)+'l.8 1.4.8-1.4Z','#fff')}},
  mouth:(x)=>{for(let i=0;i<4;i++)sh(x,'M'+(4+i*3)+' 2l1 4 1-4Z','#fff',.5)}}),28);
}

// ================= Arte nova: criaturas japonesas (22) =================
{const {sh,ln,lg,rg,OL,E,C,limb,glow,quad,serp,bird,wingShape,legs2,R,G_T,hum,wingsFeather,SKIN}=ART2,PI=Math.PI;
 const hoof=(x,fx,fy)=>E(x,fx+1,fy,3.6,2.2,'#2a2018',1);
 const raio=(x,x0,y0,x1,y1,s)=>{let d='M'+x0+' '+y0;const n=5;for(let i=1;i<=n;i++){const t=i/n;d+='L'+(x0+(x1-x0)*t+(i<n?((i*37+s*13)%9-4)*1.6:0))+' '+(y0+(y1-y0)*t)}x.save();x.globalCompositeOperation='lighter';ln(x,d,'rgba(120,200,255,.6)',4);ln(x,d,'#f0f8ff',1.6);x.restore()};
 const fogoRaposa=(x,cx,cy,r,t)=>{x.save();x.globalCompositeOperation='lighter';glow(x,cx,cy,r*2.4,'rgba(120,200,255,.55)');x.restore();sh(x,'M'+(cx-r)+' '+cy+'C'+(cx-r)+' '+(cy-r*1.2)+' '+(cx+Math.sin(t*5)*r*.6)+' '+(cy-r*2)+' '+cx+' '+(cy-r*2.6)+'C'+(cx+r*.6)+' '+(cy-r*1.6)+' '+(cx+r)+' '+(cy-r)+' '+(cx+r)+' '+cy+'A'+r+' '+r+' 0 0 1 '+(cx-r)+' '+cy+'Z','#c8f0ff',0)};
 const shimenawa=(x,x0,y0,x1,y1)=>{ln(x,'M'+x0+' '+y0+'Q'+((x0+x1)/2)+' '+(Math.max(y0,y1)+6)+' '+x1+' '+y1,OL,4.4);ln(x,'M'+x0+' '+y0+'Q'+((x0+x1)/2)+' '+(Math.max(y0,y1)+6)+' '+x1+' '+y1,'#e8d8a0',2.8);
   for(let i=1;i<4;i++){const t=i/4,px=x0+(x1-x0)*t,py=y0+(y1-y0)*t+6*Math.sin(t*PI);sh(x,'M'+(px-2)+' '+py+'l2 3-2 3 2 3 2-3-2-3 2-3Z','#fff',.6)}};
 const cabelo=(x,cx,cy,r,col,n,t)=>{for(let i=0;i<n;i++){const a=-PI*.95+i*(PI*.9/(n-1)),w=Math.sin(t*2+i)*.1;ln(x,'M'+cx+' '+cy+'Q'+(cx+Math.cos(a+w)*r*.8)+' '+(cy+Math.sin(a+w)*r*.8)+' '+(cx+Math.cos(a+w*2)*r*1.4)+' '+(cy+Math.sin(a+w*2)*r*1.2+6),col,2.4)}};
 const katana=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 6L0-2',OL,5);ln(x,'M0 6L0-2','#2a2030',3);E(x,0,-2,4,1.4,'#c8a040',1);ln(x,'M0-3C1-16 1-28-1-40',OL,4);ln(x,'M0-3C1-16 1-28-1-40','#e8eef8',2.4);x.restore()};
 const dragHead=(x,F,c,s,t,ph)=>{x.save();x.scale(s,s);const o=F.atk?5:0;
   sh(x,'M-8-8C2-14 16-12 24-6L26-2C16 0 4 2-6 2Z',lg(x,0,-14,0,2,c),1.6);sh(x,'M-6 2L24 0C22 '+(5+o)+' 10 '+(7+o)+'-4 '+(6+o)+'Z',c[1],1.4);
   for(let i=0;i<4;i++){sh(x,'M'+(6+i*4)+' -1l1 2.4 1-2.4Z','#fff');sh(x,'M'+(6+i*4)+' '+(3+o)+'l1-2.4 1 2.4Z','#fff')}
   for(const s2 of[0,4])ln(x,'M'+(-2+s2)+' -11C'+(-8+s2)+' -20 '+(-12+s2)+' -22 '+(-16+s2)+' -24',OL,3.4),ln(x,'M'+(-2+s2)+' -11C'+(-8+s2)+' -20 '+(-12+s2)+' -22 '+(-16+s2)+' -24','#e8d8a0',1.8);
   const w=Math.sin(t*3+ph)*3;ln(x,'M22-2C30 0 34 '+(6+w)+' 40 '+(4+w),'#e8d8a0',1.2);ln(x,'M20 2C26 6 30 '+(12+w)+' 34 '+(12+w),'#e8d8a0',1.2);
   C(x,8,-7,2.4,'#ffe040',1);E(x,8,-7,.6,1.8,'#000');x.restore()};

 // ===== Yatagarasu: corvo de três patas com o sol =====
 R('yatagarasu',200,175,.5,(x,F)=>{x.save();x.globalCompositeOperation='lighter';glow(x,-4,-88,40,'rgba(255,140,40,.45)');x.restore();bird(x,F,{alt:66,s:1.2,hover:1.2,
  wing:(x,far)=>wingShape(x,far,['#4a4a5a','#1e1e28','#0a0a10'],54,18,(x,l,w)=>{for(let i=1;i<6;i++)ln(x,'M'+l*(.18+i*.13)+' '+(-w*(.15+i*.16))+'l'+l*.06+' '+w*.5,'rgba(120,120,180,.35)',1.4)}),
  tail:(x)=>sh(x,'M-14-2L-38 4-38-8-14-8Z','#1a1a22',1.6),
  body:(x)=>{sh(x,'M-16-4C-12-14 6-16 14-10C20-4 16 6 6 8C-6 10-16 6-16-4Z',lg(x,0,-16,0,10,['#3a3a4a','#121218']),2);for(const px of[-2,3,8]){limb(x,[[px,6],[px+2,14]],'#2a2a2a',2.2)}},
  head:(x,F)=>{x.save();x.translate(16,-12);C(x,0,0,7,lg(x,0,-7,0,7,['#3a3a4a','#121218']),1.6);C(x,2,-1,1.8,'#ff4020');sh(x,'M5-3C12-4 16 0 14 3L6 3Z','#2a2a30',1.2);x.restore();
   x.save();x.translate(-6,-24);C(x,0,0,9,rg(x,-3,-3,10,['#fff0b0','#ff7a20','#c8281a']),1.4);x.restore()}})},24);

 // ===== Galo de Tokoyo (cauda longa) =====
 R('galo',200,175,.5,(x,F)=>{x.scale(1.3,1.3);const b=-F.bob,t=G_T();
  for(let i=0;i<4;i++){const w=Math.sin(t*2+i)*4;sh(x,'M-10 '+(-24+b)+'C-30 '+(-34+b+i*3)+' -56 '+(-20+b+i*4+w)+' -70 '+(-4+i*2+w)+'C-52 '+(-14+b+i*4)+' -30 '+(-20+b+i*3)+' -10 '+(-18+b)+'Z',['#2a2a5a','#3a6a3a','#1a1a3a','#2a4a6a'][i],1.1)}
  legs2(x,F,-12+b,['#e8c040','#c8a030'],2.6,12);
  E(x,0,-22+b,13,10,lg(x,0,-32,0,-12,['#e8a040','#a83a1a']),1.8);sh(x,'M-6-28C0-34 8-30 8-24L0-20Z','#f0c050',1);
  x.save();x.translate(10,-34+b+(F.atk?5:0));ln(x,'M-4 12C-2 6-1 2 0-2',OL,7);ln(x,'M-4 12C-2 6-1 2 0-2','#e8a040',4.4);C(x,1,-6,5.4,'#e8b050',1.4);
  sh(x,'M-3-10l1-5 2 3 2-4 1 4 2-2 0 4Z','#e8201a',1);sh(x,'M2-2C4 2 3 5 1 5C0 3 0 0 2-2Z','#e8201a',1);C(x,3,-7,1.3,'#000');sh(x,'M5-6L10-5 5-3Z','#e8c040',1);x.restore()},24);

 // ===== Cavalo Sagrado de Ise (shinme) =====
 const cavalo=(x,F,o)=>quad(x,F,{L:86,H:34,lh:30,stride:10,lw:7.6,body:o.body,belly:o.belly,leg:o.body[1],legF:o.body[2],foot:hoof,pat:o.pat,
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*3;sh(x,'M'+tx+' '+(ty-2)+'C'+(tx-14)+' '+(ty+2)+' '+(tx-18)+' '+(ty+16+w)+' '+(tx-14)+' '+(ty+30+w)+'C'+(tx-8)+' '+(ty+18)+' '+(tx-4)+' '+(ty+8)+' '+tx+' '+(ty+4)+'Z',o.mane,1.4)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-4,hy+4);const a=F.atk?-.3:0;x.rotate(a);sh(x,'M-6 6C-2-10 6-24 14-28C20-30 26-26 30-18C34-12 34-8 30-6C24-6 20-10 14-10C10-4 8 4 6 10Z',lg(x,0,-30,0,10,o.body),1.8);
   sh(x,'M-4 4C-2-10 4-22 12-28C8-18 6-6 4 6Z',o.mane,1.2);C(x,18,-20,1.8,'#120c08');sh(x,'M12-28l2-6 3 6Z',o.body[1],1);if(o.extra)o.extra(x);x.restore()}});
 R('shinme',200,160,.5,(x,F)=>cavalo(x,F,{body:['#ffffff','#e0e0e8','#a8a8b8'],belly:'#f8f8ff',mane:'#e8e8f0',
  pat:(x,y0,L,H)=>{shimenawa(x,-L*.3,y0-H*.9,L*.2,y0-H*.95);sh(x,'M-10 '+(y0-H)+'L10 '+(y0-H)+' 8 '+(y0-H*.3)+' -8 '+(y0-H*.3)+'Z','#c8281a',1.2)},
  extra:(x)=>{for(let i=0;i<3;i++)sh(x,'M'+(4+i*3)+' -4l1.4 10-1.4 2-1.4-2Z',['#c8281a','#fff','#c8281a'][i],.6)}}),34);

 // ===== Yamata no Orochi (8 cabeças) e Gozuryū (5 cabeças) =====
 const hydra=(x,F,o)=>{const t=G_T(),b=-F.bob;for(let i=0;i<3;i++){const w=F.walk?Math.sin(F.ph+i)*6:Math.sin(t+i)*3;const d='M-20 '+(-14+b)+'C-40 '+(-10+i*3)+' -56 '+(-4+i*3+w)+' -74 '+(-6+i*4+w);ln(x,d,OL,10-i);ln(x,d,o.c[1],7-i)}
  E(x,-6,-20+b,34,20,lg(x,0,-40,0,0,o.c),2);E(x,-4,-10+b,26,8,o.belly);
  const n=o.n,ord=[...Array(n).keys()].sort((a,b)=>(a%2)-(b%2)).reverse();for(const i of ord){const far=i%2===0,bx=-22+i*(44/(n-1)),hx=-44+i*(96/(n-1))+Math.sin(t*1.4+i*1.3)*4+(F.atk&&!far?10:0),hy=-62-(far?14:0)-((i*7)%3)*6+Math.cos(t*1.2+i)*4+b;
   const d='M'+bx+' '+(-30+b)+'C'+bx+' '+(-48+b)+' '+(hx-10)+' '+(hy+18)+' '+hx+' '+hy;ln(x,d,OL,12);ln(x,d,far?o.c[2]:o.c[1],9);x.save();x.translate(hx,hy);dragHead(x,F,o.c,o.hs||.72,t,i);x.restore()}
  if(o.extra)o.extra(x,b)};
 R('orochi',240,190,.48,(x,F)=>hydra(x,F,{n:8,c:['#a8805a','#6a4a2a','#3a2414'],belly:'#d8c090',extra:(x,b)=>{for(let i=0;i<5;i++)E(x,-28+i*10,-28+b,4,2,'#c8281a')}}),48);
 R('gozuryu',240,190,.48,(x,F)=>hydra(x,F,{n:5,hs:.85,c:['#6ab0d8','#2a6a9a','#0e2a4a'],belly:'#c8e0f0',extra:(x,b)=>{x.save();x.globalCompositeOperation='lighter';glow(x,-6,-22+b,50,'rgba(80,160,255,.18)');x.restore()}}),48);

 // ===== Oni =====
 const kanabo=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-6',OL,6);ln(x,'M0 8L0-6','#3a2a1a',4);sh(x,'M-4-6L4-6 6-40-6-40Z',lg(x,-6,0,6,0,['#5a5a62','#2a2a32']),1.6);for(let i=0;i<5;i++)for(const s of[-1,1])C(x,s*4.6,-12-i*6,1.4,'#c8c8d0',.6);x.restore()};
 const tigre=(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+4)+' '+(hip+12)+' '+(-ww/2-4)+' '+(hip+12)+'Z','#f0b030',1.4);for(let i=0;i<5;i++)ln(x,'M'+(-ww/2+i*ww/4)+' '+(hip-4)+'l2 6-2 6','#1a1a1a',2)};
 R('oni',150,170,.55,(x,F)=>hum(x,F,{skin:['#e8503a','#b02a1a','#6a140a'],leg:30,tor:34,sw:36,ww:26,arm:17,aw:9,lw:10,hr:13,garb:tigre,
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);cabelo(x,0,-4,14,'#1a1a1a',7,G_T());C(x,0,0,13,lg(x,0,-13,0,13,['#f0604a','#a82a1a']),1.8);
   for(const s of[-1,1]){sh(x,'M'+(s*4)+' -10C'+(s*8)+' -14 '+(s*12)+' -18 '+(s*12)+' -24C'+(s*7)+' -20 '+(s*3)+' -17 '+(s*1)+' -12Z','#f0d890',1.3)}
   for(const s of[-1,5])C(x,s,-2,2.6,'#ffe040',1),C(x,s,-2,1.1,'#000');sh(x,'M-4 6L8 6 6 10-2 10Z','#5a0a0a',1);for(const s of[-3,6])sh(x,'M'+s+' 6l1-4 1 4Z','#fff',.6);x.restore()},weapon:kanabo}),30);

 // ===== Espírito da Tempestade (anel de tambores) =====
 R('tempest',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:['#6aa8d8','#2a68a0','#0e2a4a'],leg:28,tor:30,sw:28,ww:20,arm:15,aw:6,lw:7,hr:10,
  back:(x,F,top)=>{x.save();x.translate(0,top+4);x.rotate(t*.6);for(let i=0;i<8;i++){const a=i*PI/4;x.save();x.translate(Math.cos(a)*24,Math.sin(a)*24);C(x,0,0,5,'#c8281a',1.2);C(x,0,0,2.4,'#e8c030');x.restore()}x.restore();
   ln(x,'M0 '+(top+4)+'m-24 0a24 24 0 1 0 48 0a24 24 0 1 0-48 0','#8a5a2a',1.6)},
  garb:(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+4)+' '+(hip+14)+' '+(-ww/2-4)+' '+(hip+14)+'Z','#e8e0c8',1.2);for(let i=0;i<3;i++)ln(x,'M'+(-ww/2+i*ww/2)+' '+(hip-2)+'l0 14','#2a68a0',1.4)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);cabelo(x,0,-4,13,'#e8f0ff',7,t);C(x,0,0,10,lg(x,0,-10,0,10,['#7ab8e8','#2a68a0']),1.6);for(const s of[-1,1])sh(x,'M'+(s*4)+' -8l'+(s*3)+' -8 '+(-s*1)+' 7Z','#f0e8c8',1);C(x,4,-1,2,'#ffe040');sh(x,'M0 5L8 5 6 8Z','#3a0a0a',.8);x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 4L0-14',OL,4);ln(x,'M0 4L0-14','#e8d8a0',2.4);C(x,0,-16,3,'#e8d8a0',1);x.restore();if(F.atk)raio(x,hx,hy,hx+30,hy-40,3)}});
  if(F.atk||Math.sin(t*3)>.95)raio(x,-30,-120,-20,-60,1)},24);

 // ===== Guardião da Ponte Flutuante =====
 const naginata=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 16L0-40',OL,5);ln(x,'M0 16L0-40','#5a2a1a',3);sh(x,'M-1-40C6-46 6-56 0-62C2-54 0-46-3-40Z','#e8eef8',1.2);x.restore()};
 const armadura=(cols)=>(x,top,hip,sw,ww)=>{for(let i=0;i<4;i++)sh(x,'M'+(-sw/2+1)+' '+(top+4+i*6)+'L'+(sw/2-1)+' '+(top+4+i*6)+' '+(sw/2-2)+' '+(top+9+i*6)+' '+(-sw/2+2)+' '+(top+9+i*6)+'Z',cols[i%2],1);
   for(const s of[-1,1])sh(x,'M'+(s*(sw/2-2))+' '+(top+1)+'L'+(s*(sw/2+8))+' '+(top+4)+' '+(s*(sw/2+6))+' '+(top+14)+' '+(s*(sw/2-2))+' '+(top+12)+'Z',cols[0],1.2);
   for(let i=0;i<3;i++)sh(x,'M'+(-ww/2-3+i*(ww+6)/3)+' '+(hip-2)+'l'+((ww+6)/3)+' 0 0 14 '+(-(ww+6)/3)+' 0Z',cols[i%2],1)};
 const kabuto=(x,col,crest)=>{sh(x,'M-12 0C-12-14 12-14 12 0L14 2-14 2Z',col,1.6);sh(x,'M-14 2L-18 8-10 6ZM14 2L18 8 10 6Z',col,1);for(const k of[-1,1])sh(x,'M'+(k*2)+' -10L'+(k*13)+' -24 '+(k*15)+' -21 '+(k*5)+' -9Z',crest,1.1);C(x,0,-10,2.4,crest,1)};
 R('ponte',170,210,.52,(x,F)=>{x.scale(1.15,1.15);const t=G_T();for(let i=0;i<5;i++){x.save();x.globalAlpha=.35;E(x,-30+i*15,-2,14,4,['#ff6a6a','#ffc04a','#f0f06a','#6ae0a0','#6aa0ff'][i]);x.restore()}
  hum(x,F,{skin:SKIN,body:['#3a3a5a','#1a1a2a'],legC:['#2a2a3a','#1a1a2a'],leg:32,tor:34,sw:32,ww:22,arm:17,aw:7.4,lw:8.6,hr:11,garb:armadura(['#c8281a','#2a2a4a']),
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,2,10,lg(x,0,-8,0,12,SKIN),1.6);sh(x,'M-8 4L8 4 6 12-6 12Z','#1a1a2a',1);C(x,4,0,1.8,'#1a0a06');x.translate(0,-2);kabuto(x,'#2a2a4a','#e8c030');x.restore()},weapon:naginata})},26);

 // ===== Komainu =====
 R('komainu',190,150,.5,(x,F)=>quad(x,F,{L:72,H:32,lh:20,stride:8,lw:8,body:['#a8c8b0','#6a9a80','#3a5a48'],belly:'#d8e8d8',leg:'#6a9a80',legF:'#3a5a48',
  foot:(x,fx,fy)=>{E(x,fx+1,fy,4,2.4,'#6a9a80',1);for(let i=0;i<3;i++)C(x,fx-1+i*2.2,fy-1,1,'#2a3a30')},
  pat:(x,y0,L,H)=>{for(let i=0;i<5;i++){x.beginPath();x.arc(-L*.3+i*L*.14,y0-H*.6,4,0,PI*1.6);x.strokeStyle='#3a6a50';x.lineWidth=1.6;x.stroke()}},
  tail:(x,tx,ty,F)=>{const w=Math.sin(G_T()*2)*.2;for(let i=0;i<3;i++){x.save();x.translate(tx,ty);x.rotate(-.8-i*.4+w);sh(x,'M0 0C-4-10-2-18 4-22C2-14 6-8 4 0Z','#6a9a80',1.2);x.restore()}},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-4);for(let i=0;i<9;i++){const a=-PI*.9+i*PI*.22;x.save();x.translate(Math.cos(a)*12,Math.sin(a)*12);C(x,0,0,5.4,'#4a8a6a',1);x.beginPath();x.arc(0,0,2.6,0,5);x.strokeStyle='#2a5a40';x.lineWidth=1.2;x.stroke();x.restore()}
   C(x,2,0,11,lg(x,0,-11,0,11,['#c8e0c8','#7aa890']),1.6);for(const s of[-2,6]){C(x,s,-2,3,'#fff',1);C(x,s,-2,1.6,'#c8281a')}sh(x,'M8 3C14 2 16 6 14 9L4 9Z','#7aa890',1.2);
   const o=F.atk?4:0;sh(x,'M2 8L14 8C12 '+(12+o)+' 6 '+(13+o)+' 2 '+(11+o)+'Z','#8a1a1a',1);sh(x,'M4 8l1 2.4 1-2.4ZM10 8l1 2.4 1-2.4Z','#fff');C(x,2,-11,3,'#e8c030',1);x.restore()}}),32);

 // ===== Espírito do Pessegueiro =====
 R('pessego',170,210,.52,(x,F)=>{const t=G_T();for(let i=0;i<6;i++){const px=Math.sin(t+i*2)*30,py=-100+((t*16+i*30)%100);sh(x,'M'+px+' '+py+'c2-2 4 0 2 2c-2 2-4 0-2-2Z','#ffb0c8')}
  hum(x,F,{skin:['#f0d8c0','#c8a888','#8a6a50'],body:['#ffd0e0','#e88aa8'],leg:28,tor:30,sw:24,ww:20,arm:14,aw:5,lw:6,hr:10,
   lower:(x,F,hip)=>{sh(x,'M-10 '+hip+'L10 '+hip+' 16-2-16-2Z',lg(x,0,hip,0,0,['#ffd0e0','#c86a8a']),1.6);for(let i=0;i<4;i++)ln(x,'M'+(-12+i*8)+' -2l2-6','#8a5a3a',2)},
   garb:(x,top,hip,sw,ww)=>{ln(x,'M'+(-ww/2)+' '+(hip-6)+'L'+(ww/2)+' '+(hip-6),'#6aa83a',3)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<7;i++){const a=-PI*.95+i*PI*.15;ln(x,'M0-2L'+Math.cos(a)*16+' '+(Math.sin(a)*16-2),'#6a4a2a',2);for(let j=0;j<5;j++)C(x,Math.cos(a)*16+Math.cos(j*1.26)*2.4,Math.sin(a)*16-2+Math.sin(j*1.26)*2.4,1.8,'#ffb0c8')}
    C(x,0,0,9,lg(x,0,-9,0,9,['#f8e0c8','#c8a888']),1.6);ln(x,'M-8-4C-4-8 4-8 8-4','#3a2a1a',2.4);C(x,4,0,1.4,'#3a2a1a');ln(x,'M2 4l4 0','#c86a6a',1.2);x.restore()},
   weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);C(x,2,0,6,rg(x,0,-2,7,['#fff0d0','#ffa870','#e8606a']),1.2);sh(x,'M2-6C4-10 8-10 8-8C6-6 4-6 2-6Z','#6aa83a',.8);if(F.atk){x.globalCompositeOperation='lighter';glow(x,2,0,18,'rgba(255,180,200,.7)')}x.restore()}})},22);

 // ===== Pomba de Hachiman =====
 R('pomba',200,175,.5,(x,F)=>bird(x,F,{alt:66,s:1.1,hover:1.5,
  wing:(x,far)=>wingShape(x,far,['#ffffff','#e0e0ea','#a8a8b8'],46,16,(x,l,w)=>{for(let i=1;i<5;i++)ln(x,'M'+l*(.25+i*.15)+' '+(-w*(.2+i*.18))+'l'+l*.05+' '+w*.4,'rgba(0,0,40,.15)',1.2)}),
  tail:(x)=>sh(x,'M-12-2L-30 2-30-8-12-8Z','#e8e8f0',1.4),
  body:(x)=>sh(x,'M-14-4C-10-14 6-16 14-10C20-4 16 6 6 8C-6 10-14 6-14-4Z',lg(x,0,-16,0,10,['#ffffff','#c8c8d8']),2),
  head:(x,F)=>{x.save();x.translate(15,-12);C(x,0,0,6.4,'#f8f8ff',1.6);C(x,2,-1,1.4,'#c8281a');sh(x,'M5 0L10 1 5 3Z','#e8a0a0',1);x.restore();
   if(F.atk){x.save();x.globalCompositeOperation='lighter';glow(x,0,-4,30,'rgba(255,250,220,.6)');x.restore()}}}),22);

 // ===== Tengu =====
 const leque=(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI*.7);for(let i=0;i<7;i++){const an=-1.1+i*.36;sh(x,'M0 0L'+Math.sin(an)*18+' '+(-Math.cos(an)*18)+'L'+Math.sin(an+.36)*18+' '+(-Math.cos(an+.36)*18)+'Z',i%2?'#f0e8d8':'#d8d0c0',.8)}x.restore();if(F.atk){for(let i=0;i<3;i++)ln(x,'M'+(hx+10)+' '+(hy-10+i*8)+'q14-6 28 0','rgba(255,255,255,.7)',1.6)}};
 R('tengu',170,150,.5,(x,F)=>{const fl=Math.sin(F.walk?F.ph:G_T()*2)*.5;x.translate(0,-14);wingsFeather(x,-4,-50,40,['#4a4a5a','#22222e','#0e0e16'],fl,1);
  hum(x,F,{skin:['#e8503a','#b02a1a','#6a140a'],body:['#f0f0f0','#c8c8d0'],legC:['#e8e8f0','#a8a8b8'],leg:26,tor:28,sw:24,ww:18,arm:14,aw:5.6,lw:6,hr:10,
   garb:(x,top,hip,sw,ww)=>{for(let i=0;i<4;i++)C(x,-2,top+5+i*5,2.4,i%2?'#fff':'#e8a030',1);sh(x,'M'+(-ww/2-2)+' '+(hip-4)+'L'+(ww/2+2)+' '+(hip-4)+' '+(ww/2+4)+' '+(hip+10)+' '+(-ww/2-4)+' '+(hip+10)+'Z','#4a4a6a',1.2)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,10,lg(x,0,-10,0,10,['#f0604a','#a82a1a']),1.6);sh(x,'M4-2C10-4 22-2 26 0C20 2 10 2 4 2Z','#d83a2a',1.4);ln(x,'M-8-6C-4-9 4-9 8-6','#f0f0f0',2.4);
    C(x,4,-4,1.8,'#ffe040');C(x,4,-4,.8,'#000');sh(x,'M-4-10L4-10 3-15-3-15Z','#1a1a1a',1);x.restore()},weapon:leque});
  wingsFeather(x,-4,-50,44,['#5a5a6a','#2a2a36','#121218'],fl,0);x.translate(0,14)},20);

 // ===== Guerreiro Espiritual =====
 R('guerespi',170,210,.52,(x,F)=>{const t=G_T();x.save();x.globalAlpha=.82;x.save();x.globalCompositeOperation='lighter';glow(x,0,-50,46,'rgba(120,200,255,.3)');x.restore();
  hum(x,F,{skin:['#c8e8ff','#7ab0e0','#3a6aa0'],body:['#8ac0f0','#2a5a9a'],legC:['#6aa0d8','#2a5a9a'],leg:30,tor:32,sw:30,ww:20,arm:16,aw:6.4,lw:7.6,hr:10,garb:armadura(['#4a8ad0','#2a4a8a']),
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,2,9,'#c8e8ff',1.4);C(x,4,0,1.8,'#fff');x.translate(0,-2);kabuto(x,'#2a4a8a','#c8f0ff');x.restore()},weapon:katana});
  for(let i=0;i<5;i++){x.save();x.globalCompositeOperation='lighter';glow(x,Math.sin(t*2+i)*16,-20-((t*30+i*20)%90),5,'rgba(160,220,255,.8)');x.restore()}x.restore()},22);

 // ===== Kitsune (várias caudas) =====
 R('kitsune',190,130,.52,(x,F)=>{const t=G_T();quad(x,F,{L:64,H:22,lh:18,stride:8,lw:5.6,body:['#ffffff','#e8e0e8','#b8a8c0'],belly:'#fff',leg:'#e8e0e8',legF:'#b8a8c0',
  foot:(x,fx,fy)=>E(x,fx+1,fy,3,1.8,'#c8281a',.8),
  tail:(x,tx,ty,F)=>{for(let i=0;i<5;i++){const a=-.4-i*.32+Math.sin(t*2+i)*.1,L=34;x.save();x.translate(tx,ty);x.rotate(a+PI);sh(x,'M0-4C10-10 '+(L*.7)+' -12 '+L+' -4C'+(L*.8)+' 2 '+(L*.5)+' 6 0 4Z',lg(x,0,-10,L,0,['#ffffff','#f0e8f0']),1.2);
    sh(x,'M'+(L*.78)+' -6C'+(L*.9)+' -8 '+L+' -6 '+L+' -4C'+(L*.92)+' 0 '+(L*.84)+' 0 '+(L*.76)+' -2Z','#ff9a40',.8);x.restore()}
   fogoRaposa(x,tx-38,ty-26,4,t)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);sh(x,'M-6 4C-6-6 4-10 10-6C16-4 22 0 24 2C18 6 8 8-6 4Z',lg(x,0,-10,0,8,['#ffffff','#d8d0e0']),1.6);
   for(const s of[-2,4])sh(x,'M'+(s-3)+' -5l2-12 5 9Z','#fff',1.2),sh(x,'M'+(s-1.6)+' -6l1.4-7 2.4 5Z','#ff9a9a');ln(x,'M4-2l5 1','#c8281a',2);C(x,7,-2,1.2,'#000');C(x,23,2,1.6,'#2a2a2a');
   ln(x,'M-2 0l4 4','#c8281a',1.4);if(F.atk)fogoRaposa(x,30,0,5,t);x.restore()}});},32);

 // ===== Kappa =====
 R('kappa',140,140,.55,(x,F)=>{x.scale(1.1,1.1);hum(x,F,{skin:['#8ad06a','#4a9a3a','#1e5a1a'],leg:20,tor:22,sw:22,ww:18,arm:12,aw:5,lw:6,hr:9,
  back:(x,F,top,hip)=>{E(x,-6,(top+hip)/2,14,16,lg(x,-6,top,-6,hip,['#8a7a4a','#4a3a1a']),1.6);for(let i=0;i<3;i++)ln(x,'M-16 '+(top+6+i*7)+'l20 0','#2a2010',1.2)},
  garb:(x,top,hip,sw,ww)=>{E(x,2,(top+hip)/2,8,10,'#e8e0a0',1)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);cabelo(x,0,-4,10,'#2a6a2a',6,G_T());C(x,0,0,9,lg(x,0,-9,0,9,['#9ae07a','#4a9a3a']),1.6);E(x,0,-8,6,2.4,'#c8e8f0',1);E(x,0,-8.6,4,1.2,'#8ac0e0');
   sh(x,'M5 0C12 0 14 4 10 6L4 4Z','#e8c040',1.2);C(x,3,-2,1.8,'#000');x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);for(let i=0;i<3;i++)ln(x,'M0 0l'+(3+i)+' '+(4-i*2),'#1e5a1a',1.4);if(F.atk)for(let i=0;i<4;i++)C(x,8+i*4,-4+Math.sin(i)*3,1.6,'rgba(120,200,255,.8)');x.restore()}})},20);

 // ===== Raijū =====
 R('raiju',190,150,.5,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,0,-26,50,'rgba(120,180,255,.3)');x.restore();
  quad(x,F,{L:68,H:24,lh:18,stride:9,lw:6,body:['#c8e0ff','#5a8ae0','#1a3a8a'],belly:'#e8f0ff',leg:'#5a8ae0',legF:'#1a3a8a',
  foot:(x,fx,fy)=>{for(let i=0;i<3;i++)ln(x,'M'+fx+' '+fy+'l'+(2+i*1.4)+' '+(i-1.5),'#f0f8ff',1.4)},
  pat:(x,y0,L,H)=>{for(let i=0;i<4;i++)ln(x,'M'+(-L*.35+i*L*.2)+' '+(y0-H)+'l4 6-4 4 5 6','#ffe040',1.8)},
  tail:(x,tx,ty,F)=>{const d='M'+tx+' '+ty+'L'+(tx-10)+' '+(ty-12)+' '+(tx-4)+' '+(ty-16)+' '+(tx-16)+' '+(ty-30);ln(x,d,OL,5);ln(x,d,'#ffe040',3)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);C(x,4,-2,10,lg(x,0,-12,0,8,['#d8e8ff','#4a7ad0']),1.6);for(const s of[-3,7])sh(x,'M'+(s-3)+' -9l2-8 4 6Z','#5a8ae0',1.2);
   sh(x,'M10-2C16-2 18 3 14 6L6 5Z','#a8c8f0',1.2);C(x,6,-4,2.2,'#ffe040');E(x,6,-4,.5,1.8,'#000');x.restore();if(F.atk)raio(x,hx+10,hy,hx+40,hy+30,5)}});
  if(Math.sin(t*4)>.7)raio(x,-20,-50,-10,-20,2)},30);

 // ===== Kamaitachi (doninha de foices, num redemoinho) =====
 R('kamaitachi',190,150,.5,(x,F)=>{const t=G_T();for(let i=0;i<4;i++){x.save();x.globalAlpha=.35;x.beginPath();x.ellipse(0,-20,36-i*6,10-i,0,t*3+i,t*3+i+3.6);x.strokeStyle='#e8f0f0';x.lineWidth=2;x.stroke();x.restore()}
  quad(x,F,{L:66,H:16,lh:12,stride:9,lw:4.4,body:['#e8c890','#b08a4a','#6a4a1a'],belly:'#f8e8c8',leg:'#b08a4a',legF:'#6a4a1a',legX:[-18,18],
  foot:(x,fx,fy,far)=>{if(far)return;x.save();x.translate(fx,fy-4);sh(x,'M0 0C8-2 14-8 14-14C10-8 6-4 0-2Z','#e8eef8',1.2);x.restore()},
  tail:(x,tx,ty,F)=>sh(x,'M'+tx+' '+ty+'C'+(tx-14)+' '+(ty-10)+' '+(tx-24)+' '+(ty-6)+' '+(tx-28)+' '+(ty-14)+'C'+(tx-20)+' '+(ty+2)+' '+(tx-10)+' '+(ty+4)+' '+tx+' '+(ty+4)+'Z','#8a6a3a',1.2),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-4-6C4-10 14-6 18 0C14 4 4 4-4 2Z',lg(x,0,-10,0,4,['#f0d8a0','#b08a4a']),1.5);sh(x,'M0-6l1-4 3 3Z','#b08a4a',1);C(x,8,-3,1.6,'#000');C(x,17,0,1.2,'#2a1a0a');
   if(F.atk){x.save();x.translate(16,6);sh(x,'M0 0C10 0 18-6 20-14C16-6 8-2 0-2Z','#f0f8ff',1.2);x.restore()}x.restore()}})},30);

 // ===== Ryu, Dragão Espiritual =====
 R('ryu',220,175,.5,(x,F)=>{const t=G_T();x.save();x.globalCompositeOperation='lighter';glow(x,10,-56,60,'rgba(120,255,200,.18)');x.restore();x.translate(0,-36);
  serp(x,F,{len:180,th:18,amp:12,lift:20,n:26,body:['#8af0b0','#2a9a6a','#0e4a32'],belly:'rgba(255,230,140,.85)',
   pat:(x,px,py,r,i)=>{if(i%2===0)sh(x,'M'+(px-3)+' '+(py-r*.45)+'l3-5 3 5Z','#e8c030',.8);if(i===7||i===16){const w=Math.sin(t*4+i)*3;limb(x,[[px,py+r*.3],[px+4,py+r*.3+8+w],[px+10,py+r*.3+10+w]],'#2a9a6a',3);for(let k=0;k<3;k++)ln(x,'M'+(px+10)+' '+(py+r*.3+10+w)+'l'+(2+k)+' '+(k*1.4-1),'#e8c030',1)}},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx-4,hy+2);dragHead(x,F,['#9af0c0','#2a9a6a','#0e4a32'],.9,t,0);x.restore();if(F.atk){x.save();x.globalCompositeOperation='lighter';glow(x,hx+30,hy,22,'rgba(160,255,220,.8)');x.restore()}
    x.save();x.translate(hx+8,hy+10);C(x,0,0,4,rg(x,-1,-1,5,['#ffffff','#a0d8ff','#4a8ad0']),1);x.restore()}});x.translate(0,36)},40);

 // ===== Coelho da Lua (com o pilão do mochi) =====
 R('coelho',190,150,.5,(x,F)=>{const t=G_T(),b=-F.bob,j=F.walk?Math.abs(Math.sin(F.ph))*10:0;x.save();x.globalAlpha=.4;C(x,-14,-60,26,'#fff8d0');x.restore();
  x.save();x.translate(0,-j);E(x,-4,-16+b,18,14,lg(x,0,-30,0,0,['#ffffff','#d8d8e8']),1.8);C(x,-20,-18+b,5,'#fff',1.2);limb(x,[[6,-6+b],[10,-1]],'#e8e8f0',5);
  x.save();x.translate(12,-28+b);C(x,0,0,9,lg(x,0,-9,0,9,['#ffffff','#d8d8e8']),1.6);for(const s of[-4,2]){sh(x,'M'+(s-2)+' -6C'+(s-4)+' -20 '+(s+2)+' -28 '+(s+4)+' -22C'+(s+4)+' -14 '+(s+2)+' -8 '+(s+2)+' -6Z','#fff',1.2);E(x,s+1,-15,1.4,6,'#ffc0d0')}
  C(x,4,-1,1.8,'#c8281a');C(x,9,2,1.2,'#e8a0b0');x.restore();
  const a=F.atk?-1.2:Math.sin(t*3)*.3-.4;x.save();x.translate(8,-18+b);x.rotate(a);ln(x,'M0 0L0-24',OL,4);ln(x,'M0 0L0-24','#a8783a',2.4);E(x,0,-26,8,4.6,'#8a5a2a',1.2);x.restore();
  E(x,28,-4,10,5,'#8a5a2a',1.2);E(x,28,-8,8,3,'#f8f8f0',1);x.restore()},26);

 // ===== Ōmukade (centopeia gigante) =====
 R('omukade',200,120,.62,(x,F)=>{const t=F.walk?F.ph:G_T()*.5,n=11;const seg=[];for(let i=0;i<n;i++){const px=-50+i*10,py=-12-Math.sin(i*.7-t)*3-(i>8?(i-8)*6:0);seg.push([px,py])}
  for(let i=0;i<n;i++){const[px,py]=seg[i];for(const far of[1,0]){const s=Math.sin(t*2+i*1.3+(far?PI:0))*3;limb(x,[[px,py],[px+s+2,py+6],[px+s+4,-1]],far?'#a8603a':'#e8903a',1.8)}}
  for(let i=0;i<n;i++){const[px,py]=seg[i];E(x,px,py,7,7,lg(x,px,py-7,px,py+7,['#c8302a','#7a1a10']),1.4);ln(x,'M'+px+' '+(py-6)+'l0 12','#e8a03a',1)}
  const[hx,hy]=seg[n-1];x.save();x.translate(hx+6,hy-2);C(x,0,0,8,lg(x,0,-8,0,8,['#d8403a','#7a1a10']),1.4);C(x,3,-3,1.8,'#ffe040');for(const s of[-1,1])ln(x,'M0-6C'+(s*2+4)+' -18 12 -22 18 -20','#e8903a',1.4);
  const m=F.atk?.5:.15;for(const s of[-1,1]){x.save();x.translate(6,3);x.rotate(s*m);sh(x,'M0-2C6-4 12-2 12 2C8 1 4 2 0 2Z','#2a1a10',1);x.restore()}x.restore()},28);

 // ===== Cervo Sagrado de Kashima =====
 R('cervokas',190,160,.5,(x,F)=>quad(x,F,{L:72,H:26,lh:30,stride:9,lw:5,body:['#d8a870','#a8743a','#6a4418'],belly:'#f8e8d0',leg:'#a8743a',legF:'#6a4418',foot:hoof,
  pat:(x,y0,L,H)=>{for(let i=0;i<8;i++)C(x,-L*.35+i*L*.09,y0-H*(.6+(i%2)*.18),1.8,'#fff8e8');sh(x,'M-12 '+(y0-H)+'L10 '+(y0-H)+' 8 '+(y0-H*.4)+' -10 '+(y0-H*.4)+'Z','#c8281a',1.2);ln(x,'M-12 '+(y0-H*.4)+'L10 '+(y0-H*.4),'#e8c030',1.6)},
  tail:(x,tx,ty)=>sh(x,'M'+tx+' '+ty+'l-5-4 0 7Z','#fff',1),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-6,hy);sh(x,'M-4 6C-2-6 4-18 10-22C16-24 22-20 24-14C22-10 16-10 12-10C10-4 8 2 6 8Z',lg(x,0,-24,0,8,['#e8b880','#a8743a']),1.6);
   for(const s of[0,4]){ln(x,'M'+(8+s)+' -22C'+(6+s)+' -32 '+(10+s)+' -38 '+(4+s)+' -44M'+(7+s)+' -30l-6-4M'+(8+s)+' -36l5-4',OL,3.4);ln(x,'M'+(8+s)+' -22C'+(6+s)+' -32 '+(10+s)+' -38 '+(4+s)+' -44M'+(7+s)+' -30l-6-4M'+(8+s)+' -36l5-4','#f0e0c0',1.8)}
   C(x,14,-17,1.8,'#120c08');C(x,23,-14,1.4,'#1a0a06');sh(x,'M4-20l-5-3 4 6Z','#a8743a',1);x.restore()}}),32);

 // ===== Yomotsu-shikome (bruxa de Yomi) =====
 R('shikome',170,210,.52,(x,F)=>{const t=G_T();hum(x,F,{skin:['#9aa0a0','#6a7070','#3a4040'],body:['#4a3a4a','#1a121a'],leg:28,tor:28,sw:22,ww:20,arm:17,aw:4.6,lw:5,hr:10,bobK:2,
  lower:(x,F,hip)=>{const s=F.walk?Math.sin(F.ph)*4:0;sh(x,'M-10 '+hip+'L10 '+hip+' 14-2 8 2 2-3-4 2-10-2-14 0Z',lg(x,0,hip,0,0,['#4a3a4a','#1a121a']),1.6);limb(x,[[-4,-4],[-6+s,-1]],'#6a7070',3);limb(x,[[4,-4],[6-s,-1]],'#6a7070',3)},
  garb:(x,top,hip,sw,ww)=>{for(let i=0;i<3;i++)ln(x,'M'+(-sw/2+3)+' '+(top+6+i*7)+'l'+(sw-6)+' 2','rgba(0,0,0,.35)',1.6)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);cabelo(x,0,-6,16,'#e8e8e0',9,t);C(x,0,0,9,lg(x,0,-9,0,9,['#a8b0b0','#6a7070']),1.6);for(const s of[-2,5])C(x,s,-1,2.2,F.atk?'#ff3020':'#e8f040');
   sh(x,'M-3 5L7 5 5 9-1 9Z','#2a0a0a',.8);for(const s of[-2,1,4])sh(x,'M'+s+' 5l1 2.4 1-2.4Z','#fff');x.restore()},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI*.6);for(let i=0;i<4;i++)ln(x,'M0 0C'+(2+i)+' -4 '+(4+i*2)+' -8 '+(2+i*3)+' -12','#e8e0d0',1.4);x.restore();if(F.atk){x.save();x.globalCompositeOperation='lighter';glow(x,hx,hy,16,'rgba(150,255,150,.5)');x.restore()}}})},20);
}

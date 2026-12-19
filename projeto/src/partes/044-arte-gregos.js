// ================= Arte nova: criaturas gregas (26) =================
{const {sh,ln,lg,rg,eye,OL,E,C,limb,glow,quad,serp,bird,wingShape,legs2,R,G_T}=ART2,PI=Math.PI;
 // ---------- humanoide com braços animados ----------
 function hum(x,F,o){const y=-F.bob*(o.bobK||1.4),L=o.leg||30,T=o.tor||30,sw=o.sw||24,ww=o.ww||18,hip=-L+y,top=hip-T,l1=o.arm||15;
  const aF=F.atk===1?-2.3:F.atk===2?1.25:(F.walk?Math.sin(F.ph)*.4:.2),aB=F.walk?-Math.sin(F.ph)*.4:-.15;
  const armPts=(sx,a)=>{const s=[sx,top+5],e=[s[0]+Math.sin(a)*l1,s[1]+Math.cos(a)*l1],h=[e[0]+Math.sin(a+.45)*l1*.95,e[1]+Math.cos(a+.45)*l1*.95];return[s,e,h]};
  if(o.back)o.back(x,F,top,hip);
  const bA=armPts(-sw/2+3,aB);limb(x,bA,o.armB||o.skin[2],o.aw||6);if(o.offhand)o.offhand(x,bA[2][0],bA[2][1],aB,F);
  if(o.lower)o.lower(x,F,hip);else legs2(x,F,hip,o.legC||[o.skin[1],o.skin[2]],o.lw||7,L);
  sh(x,'M'+(-sw/2)+' '+(top+2)+'C'+(-sw/2-2)+' '+(top+T*.5)+' '+(-ww/2)+' '+(hip-6)+' '+(-ww/2)+' '+hip+'L'+(ww/2)+' '+hip+'C'+(ww/2)+' '+(hip-6)+' '+(sw/2+2)+' '+(top+T*.5)+' '+(sw/2)+' '+(top+2)+'C'+(sw/4)+' '+(top-3)+' '+(-sw/4)+' '+(top-3)+' '+(-sw/2)+' '+(top+2)+'Z',lg(x,0,top,0,hip,o.body||o.skin),2);
  if(o.garb)o.garb(x,top,hip,sw,ww,F);
  o.head(x,0,top-(o.hr||9)+3,F);
  const fA=armPts(sw/2-3,aF);if(o.weaponBehind)o.weapon(x,fA[2][0],fA[2][1],aF+.45,F);limb(x,fA,o.armF||o.skin[0],o.aw||6);if(!o.weaponBehind&&o.weapon)o.weapon(x,fA[2][0],fA[2][1],aF+.45,F);
  C(x,fA[2][0],fA[2][1],(o.aw||6)*.55,o.armF||o.skin[0],1.2)}
 const SKIN=['#e8b888','#c08a5c','#8a5a34'];
 const wingsFeather=(x,cx,cy,span,cols,flap,far)=>{x.save();x.translate(cx,cy);x.scale(-1,1);x.rotate(-.55-flap*.55+(far?.22:0));if(far)x.scale(.86,.86);const S=span;
  let d='M0 0C'+S*.2+' '+(-S*.38)+' '+S*.62+' '+(-S*.62)+' '+S*1.02+' '+(-S*.6);const tip=[S*1.02,-S*.6],end=[S*.12,S*.12],n=6;
  for(let k=1;k<=n;k++){const t=k/n,px=tip[0]+(end[0]-tip[0])*t,py=tip[1]+(end[1]-tip[1])*t,qx=px+S*.1,qy=py+S*.16-(t*S*.04);d+='Q'+qx+' '+qy+' '+px+' '+py}d+='Z';
  sh(x,d,lg(x,0,-S*.6,S*.6,S*.1,far?cols.map(c=>c+'bb'):cols),1.6);
  for(let k=1;k<n;k++){const t=k/n,px=tip[0]+(end[0]-tip[0])*t,py=tip[1]+(end[1]-tip[1])*t;ln(x,'M'+px+' '+py+'L'+(px*.55)+' '+(py*.55-S*.12),'rgba(0,0,0,.22)',1.2)}
  ln(x,'M'+S*.08+' '+(-S*.12)+'C'+S*.3+' '+(-S*.34)+' '+S*.55+' '+(-S*.44)+' '+S*.78+' '+(-S*.44),'rgba(255,255,255,.45)',1.6);x.restore()};
 const batWing=(x,cx,cy,span,col,flap,far)=>{x.save();x.translate(cx,cy);x.rotate(-.6-flap*.5+(far?.3:0));if(far)x.scale(.85,.85);
  sh(x,'M0 0L'+span*.3+' -'+span+'L'+span*.45+' -'+span*.4+'L'+span*.7+' -'+span*.75+'L'+span*.75+' -'+span*.25+'L'+span*.95+' -'+span*.4+'C'+span*.7+' 0 '+span*.3+' '+span*.1+' 0 0Z',far?col+'bb':col,1.6);x.restore()};
 const snakeHair=(x,cx,cy,r,n,col)=>{const t=G_T()*3;for(let i=0;i<n;i++){const a=-PI*.95+i*(PI*.9/(n-1)),sx=cx+Math.cos(a)*r,sy=cy+Math.sin(a)*r,ex=cx+Math.cos(a)*(r+9),ey=cy+Math.sin(a)*(r+9)+Math.sin(t+i)*2;
  ln(x,'M'+sx+' '+sy+'Q'+((sx+ex)/2+Math.sin(t+i)*3)+' '+((sy+ey)/2)+' '+ex+' '+ey,OL,4.4);ln(x,'M'+sx+' '+sy+'Q'+((sx+ex)/2+Math.sin(t+i)*3)+' '+((sy+ey)/2)+' '+ex+' '+ey,col,2.6);C(x,ex,ey,2.2,col,1)}};
 const horseHead=(x,hx,hy,F,cols,mane)=>{x.save();x.translate(hx,hy);x.rotate(F.atk?.3:-.05);limb(x,[[-6,6],[4,-12]],cols[1],13);
  sh(x,'M0-20C8-24 16-20 22-12C26-6 28 0 26 3C22 6 14 4 8 0C2-4-4-12 0-20Z',lg(x,0,-24,0,4,cols),1.8);sh(x,'M2-20L0-28 6-22Z',cols[1],1.2);
  C(x,11,-14,2,'#120c08');C(x,10.4,-14.6,.7,'#fff');E(x,24,0,1.4,1,'#3a2a2a');if(mane)for(let i=0;i<5;i++)sh(x,'M'+(-2+i*-1.6)+' '+(-18+i*6)+'l-8 2 4 4Z',mane,1);x.restore()};
 const hooves=(x,fx,fy,far)=>E(x,fx+1,fy,3.4,2,far?'#2a2420':'#3a302a',.8);

 // ===== Ciclope (forjador do raio) =====
 R('ciclope',160,180,.5,(x,F)=>hum(x,F,{skin:['#d8a070','#a8703c','#6a4220'],leg:34,tor:38,sw:40,ww:30,arm:19,aw:10,lw:11,hr:14,
  garb:(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+4)+' '+(hip+10)+' 4 '+(hip+6)+' -2 '+(hip+12)+' '+(-ww/2-4)+' '+(hip+8)+'Z','#6a4a2a',1.4);ln(x,'M'+(-sw/2+6)+' '+(top+6)+'L'+(ww/2)+' '+(hip-8),'#5a3a1a',3);ln(x,'M-6 '+(top+14)+'q6 4 12 0M-4 '+(top+22)+'q4 3 8 0','rgba(80,40,10,.4)',1.6)},
  head:(x,hx,hy,F)=>{C(x,hx,hy,14,lg(x,0,hy-14,0,hy+14,['#e0aa78','#a8703c']),2);sh(x,'M-12 '+(hy+2)+'C-10 '+(hy+18)+' 10 '+(hy+18)+' 12 '+(hy+2)+'C6 '+(hy+8)+' -6 '+(hy+8)+' -12 '+(hy+2)+'Z','#4a2a14',1.4);
   E(x,hx+2,hy-3,6.4,5.4,'#fff',1.6);C(x,hx+3.6,hy-3,3,'#3a6aa0');C(x,hx+3.6,hy-3,1.4,'#000');ln(x,'M-6 '+(hy-11)+'Q2 '+(hy-14)+' 10 '+(hy-10),OL,2.6);ln(x,'M-2 '+(hy+6)+'q4 2 8 0',OL,1.4)},
  weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 4L0-30',OL,5);ln(x,'M0 4L0-30','#7a5a3a',3);sh(x,'M-10-36L10-36 10-26-10-26Z',lg(x,0,-36,0,-26,['#c0c0c8','#6a6a74']),1.6);x.restore()}}),30);
 // ===== Águia de Zeus (com o raio nas garras) =====
 R('aguiaz',180,170,.52,(x,F)=>bird(x,F,{alt:66,s:1.15,hover:1.2,
  wing:(x,far)=>wingShape(x,far,['#a8784a','#6a4422','#3a2210'],60,20,(x,l,w)=>{for(let i=1;i<6;i++)ln(x,'M'+l*(.2+i*.13)+' '+(-w*(.15+i*.16))+'l'+(l*.06)+' '+w*.5,'rgba(0,0,0,.3)',1.6)}),
  tail:(x)=>sh(x,'M-14-2L-40 6-38-10-14-8Z','#6a4422',1.6),
  body:(x,F)=>{sh(x,'M-18-4C-14-14 6-16 16-10C22-4 18 6 8 8C-6 10-18 6-18-4Z',lg(x,0,-16,0,10,['#a8784a','#5a3418']),2);limb(x,[[2,6],[6,14]],'#e8c040',3);
   x.save();x.translate(8,18);x.rotate(.3);sh(x,'M0-6l5 7-2 1 5 8-3 1 6 10-11-10 3-1-6-7 3-1Z','#fff4a0',1.2);glow(x,3,6,14,'rgba(255,240,140,.6)');x.restore()},
  head:(x,F)=>{x.save();x.translate(18,-12);sh(x,'M-8 4C-10-6-2-12 6-11C12-10 14-4 12 4C6 8-4 8-8 4Z','#f4eee0',1.8);C(x,5,-4,2.4,'#ffb020',1);C(x,5.3,-4,1.1,'#000');ln(x,'M1-7l7 0',OL,1.4);
   sh(x,'M10-5C17-5 19 0 16 5L12 2Z','#f0c030',1.2);if(F.atk)ln(x,'M12 3l4 2','#c03020',1.4);x.restore()}}),26);
 // ===== Hecatônquiro: cem braços, cinquenta cabeças =====
 R('hecaton',180,210,.5,(x,F)=>{const t=G_T()*2;
  for(let i=0;i<6;i++){const L=i<3,j=L?i:i-3,b=-.25-j*.45+Math.sin(t+i)*.12-(F.atk?.25:0),a=L?PI-b:b,sx=L?-18:18,sy=-86;const a2=L?a+.5:a-.5;limb(x,[[sx,sy],[sx+Math.cos(a)*22,sy+Math.sin(a)*22],[sx+Math.cos(a)*22+Math.cos(a2)*18,sy+Math.sin(a)*22+Math.sin(a2)*18]],'#7a8490',6);C(x,sx+Math.cos(a)*22+Math.cos(a2)*18,sy+Math.sin(a)*22+Math.sin(a2)*18,3.4,'#8a94a0',1.2)}
  hum(x,F,{skin:['#a0a8b4','#6a7480','#3a424e'],leg:36,tor:42,sw:46,ww:32,arm:20,aw:10,lw:12,hr:13,
   garb:(x,top,hip)=>{sh(x,'M-17 '+(hip-4)+'L17 '+(hip-4)+' 18 '+(hip+10)+'-18 '+(hip+10)+'Z','#4a3a2a',1.4);for(let i=0;i<4;i++)ln(x,'M'+(-14+i*9)+' '+(top+10)+'q4 6 0 12','rgba(30,30,40,.35)',2)},
   head:(x,hx,hy,F)=>{for(const[dx,dy,s]of[[-14,4,.7],[14,4,.7],[0,0,1]]){const r=12*s;C(x,hx+dx,hy+dy,r,lg(x,0,hy-r,0,hy+r,['#b0b8c4','#6a7480']),1.8);E(x,hx+dx-3*s,hy+dy-2,1.6*s+.4,1.4*s,'#ffd040');E(x,hx+dx+3*s,hy+dy-2,1.6*s+.4,1.4*s,'#ffd040');ln(x,'M'+(hx+dx-4*s)+' '+(hy+dy+5*s)+'l'+8*s+' 0',OL,1.4)}},
   weapon:(x,hx,hy)=>{C(x,hx+4,hy-6,10,rg(x,hx,hy-10,14,['#a89a88','#6a5e50','#3a3228']),1.8);ln(x,'M'+(hx)+' '+(hy-8)+'l4 4','rgba(0,0,0,.3)',1.4)}})},34);
 // ===== Hipocampo =====
 R('hipocampo',170,130,.52,(x,F)=>{const y=-18-F.bob*2,t=G_T()*3;
  for(let i=0;i<3;i++){E(x,0,-3,40-i*10,6-i*1.4,'rgba(120,200,240,'+(.5-i*.12)+')')}
  const tl=F.walk?Math.sin(F.ph)*5:Math.sin(t)*3;
  sh(x,'M-6 '+(y-8)+'C-24 '+(y-4)+' -36 '+(y+6+tl)+' -50 '+(y+2+tl)+'C-56 '+(y-8+tl)+' -66 '+(y-6+tl)+' -66 '+(y+4+tl)+'C-58 '+(y+4+tl)+' -58 '+(y+12+tl)+' -50 '+(y+10+tl)+'C-36 '+(y+16+tl)+' -20 '+(y+12)+' -2 '+(y+8)+'Z',lg(x,0,y-10,0,y+14,['#5ad0c8','#2a8aa0','#14506a']),1.8);
  for(let i=0;i<5;i++)ln(x,'M'+(-14-i*8)+' '+(y-4+i*1.5+tl*i/5)+'q3 4 0 8','rgba(220,255,255,.5)',1.2);
  for(const s of[1,0]){const sw=F.walk?(s?F.leg2:F.leg)*6:0;limb(x,[[10+s*-4,y+4],[14+sw+s*-4,y+12],[18+sw+s*-4,y+18]],s?'#2a7a90':'#4ab0c0',6);sh(x,'M'+(18+sw+s*-4)+' '+(y+16)+'l-6 6 12 0Z','#8ae0e0',1)}
  E(x,4,y,18,12,lg(x,0,y-12,0,y+12,['#7ae0d8','#3a9ab0','#1a607a']),2);
  for(let i=0;i<6;i++)sh(x,'M'+(2-i*3)+' '+(y-22+i*4)+'l-10 -2 6 6Z','#e8f8ff',1);
  horseHead(x,16,y-6,F,['#8ae8e0','#3a9ab0','#1a607a'],0);sh(x,'M18 '+(y-24)+'l-4-8 2 0 4 6Z','#e8f8ff',1)},34);
 // ===== Tritão: com a concha =====
 R('tritao',150,170,.5,(x,F)=>hum(x,F,{skin:['#8ad0c0','#4a9a8a','#24604e'],leg:30,tor:30,sw:28,ww:20,arm:15,aw:7,hr:10,
  lower:(x,F,hip)=>{const t=F.walk?F.ph:G_T()*2;sh(x,'M-10 '+hip+'C-12 '+(hip+14)+' -8 '+(hip+24)+' -18 '+(hip+28)+'C-26 '+(hip+30)+' -34 '+(hip+26+Math.sin(t)*3)+' -40 '+(hip+18+Math.sin(t)*4)+'L-34 '+(hip+30)+' -44 '+(hip+30+Math.sin(t)*3)+'C-30 '+(hip+34)+' -6 '+(hip+36)+' 8 '+(hip+26)+'C14 '+(hip+18)+' 12 '+(hip+6)+' 10 '+hip+'Z',lg(x,0,hip,0,hip+36,['#5ab0a0','#2a7a7a','#145050']),1.8);
   for(let i=0;i<6;i++)ln(x,'M'+(-6+i*-4)+' '+(hip+12+i*3)+'q3 3 6 0','rgba(220,255,240,.45)',1.2)},
  garb:(x,top,hip)=>{for(let i=0;i<3;i++)ln(x,'M-6 '+(top+10+i*6)+'q6 2 12 0','rgba(20,60,50,.35)',1.4)},
  head:(x,hx,hy,F)=>{C(x,hx,hy,10,lg(x,0,hy-10,0,hy+10,['#9ae0d0','#4a9a8a']),1.8);sh(x,'M-10 '+(hy-2)+'C-14 '+(hy-14)+' 0 '+(hy-18)+' 10 '+(hy-10)+'C8 '+(hy-6)+' 0 '+(hy-8)+' -10 '+(hy-2)+'Z','#2a6a8a',1.2);
   sh(x,'M-8 '+(hy+4)+'C-6 '+(hy+16)+' 6 '+(hy+16)+' 8 '+(hy+4)+'Z','#2a6a8a',1.2);C(x,hx+4,hy-2,1.6,'#0c1a18');sh(x,'M-10 '+(hy-2)+'l-6-2 4 6Z','#6ac0b0',1)},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI*.9);sh(x,'M-3 0C-6-10 0-20 8-22C12-16 10-6 3 0Z',lg(x,0,-22,0,0,['#fff0e0','#e8b8a0','#b07a6a']),1.4);for(let i=0;i<3;i++)ln(x,'M'+(-2+i*2)+' '+(-4-i*5)+'l4 -2','#a06a5a',.8);x.restore();
   if(F.atk===2){x.save();x.globalAlpha=.6;for(let i=1;i<4;i++)ln(x,'M'+(hx+6+i*6)+' '+(hy-14-i*3)+'q4 6 0 12','#c0f0ff',2);x.restore()}}}),26);
 // ===== Minotauro (com o lábris) =====
 R('minotauro',160,180,.5,(x,F)=>hum(x,F,{skin:['#a8744a','#7a4a28','#4a2a14'],legC:['#6a3a1a','#4a2810'],leg:32,tor:36,sw:38,ww:26,arm:17,aw:9,lw:10,hr:13,
  garb:(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+3)+' '+(hip+12)+' '+(-ww/2-3)+' '+(hip+12)+'Z','#8a1a1a',1.4);ln(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6),'#d8a830',2.4);ln(x,'M-8 '+(top+10)+'q8 5 16 0','rgba(50,20,5,.4)',1.8)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx+3,hy);sh(x,'M-12-6C-12-16 8-18 14-8C20 0 20 8 14 12C6 14-8 12-12 4Z',lg(x,0,-16,0,14,['#9a6a40','#5a341a']),2);
   for(const s of[-1,1]){ln(x,'M'+(s*8)+' -12C'+(s*16)+' -16 '+(s*20)+' -24 '+(s*16)+' -30',OL,5.4);ln(x,'M'+(s*8)+' -12C'+(s*16)+' -16 '+(s*20)+' -24 '+(s*16)+' -30','#f0e6d0',3.2)}
   E(x,16,6,5,4,'#c89070',1.2);C(x,15,5,.9,'#3a1a10');C(x,18,5,.9,'#3a1a10');sh(x,'M15 9a3 2 0 1 0 4 0','rgba(0,0,0,0)',0);ln(x,'M14 10a3 2.4 0 1 0 5 0','#d8b040',1.4);
   C(x,6,-4,2.2,F.atk?'#ff3020':'#1a0a06');sh(x,'M-12-4l-8-4 4 8Z','#7a4a28',1.2);x.restore()},
  weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 10L0-34',OL,5);ln(x,'M0 10L0-34','#6a4a2a',3);for(const s of[-1,1])sh(x,'M0-34C'+(s*14)+' -42 '+(s*18)+' -30 '+(s*16)+' -22C'+(s*10)+' -26 '+(s*4)+' -26 0-24Z',lg(x,0,-42,0,-22,['#e0e0e8','#8a8a96']),1.6);x.restore()}}),30);
 // ===== Cérbero =====
 R('cerbero',180,140,.52,(x,F)=>quad(x,F,{L:80,H:34,lh:22,stride:8,lw:8,body:['#4a3e3a','#2a2220','#141010'],leg:'#2a2220',legF:'#181212',
  foot:(x,fx,fy)=>{for(let i=0;i<3;i++)ln(x,'M'+fx+' '+fy+'l'+(2+i*1.6)+' 1','#e8e0d0',1.2)},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*4:Math.sin(G_T()*3)*3;ln(x,'M'+tx+' '+ty+'C'+(tx-16)+' '+(ty-6)+' '+(tx-22)+' '+(ty-22+w)+' '+(tx-14)+' '+(ty-30+w),OL,7);ln(x,'M'+tx+' '+ty+'C'+(tx-16)+' '+(ty-6)+' '+(tx-22)+' '+(ty-22+w)+' '+(tx-14)+' '+(ty-30+w),'#4a7a3a',4.4);
   x.save();x.translate(tx-14,ty-30+w);sh(x,'M-4 2C-4-4 2-6 6-3C8 0 6 3 2 3Z','#5a8a4a',1.2);C(x,2,-1,1,'#ff3020');x.restore()},
  pat:(x,y0,L,H)=>{glow(x,0,y0-H*.6,46,'rgba(255,80,20,.14)');for(let i=0;i<5;i++)sh(x,'M'+(L*.1+i*4)+' '+(y0-H*.95)+'l-3-7 5 6Z','#3a3230',.8)},
  head:(x,hx,hy,F)=>{const dog=(dx,dy,s,r)=>{x.save();x.translate(hx+dx,hy+dy);x.scale(s,s);x.rotate(r+(F.atk?.25:0));limb(x,[[-10,8],[0,-4]],'#2a2220',12);
    sh(x,'M-6-14C4-18 16-14 22-6L26 0C22 6 8 6 0 4C-8 2-10-8-6-14Z',lg(x,0,-16,0,6,['#4a3e3a','#1a1414']),1.8);sh(x,'M-2-14L-4-26 6-16Z','#2a2220',1.4);E(x,0,-20,1,3,'#6a3a3a');
    if(F.atk)sh(x,'M10 2L26 0 22 8 10 6Z','#8a1a10',1.2);for(let i=0;i<3;i++)sh(x,'M'+(14+i*3)+' 1l1 3 1-3Z','#fff');E(x,25,-2,2.2,1.8,'#0c0a08');glow(x,8,-8,8,'rgba(255,60,10,.9)');C(x,8,-8,2.2,'#ff5020');x.restore()};
   dog(-12,-12,.82,-.5);dog(-8,6,.85,.35);dog(0,-2,1,0)}}),34);
 // ===== Sombra dos Mortos =====
 R('sombra',130,150,.5,(x,F)=>{const t=G_T()*2,y=-16-Math.sin(t)*3-F.bob;x.save();x.globalAlpha=.82;
  glow(x,0,y-40,44,'rgba(120,140,220,.3)');
  const w=F.walk?Math.sin(F.ph)*6:Math.sin(t*1.5)*4;
  sh(x,'M-16 '+(y-56)+'C-24 '+(y-30)+' -20 '+(y-10)+' -26 '+(y+8+w)+'L-16 '+(y+2)+' -10 '+(y+12-w)+' -4 '+(y+2)+' 4 '+(y+14+w)+' 10 '+(y+2)+' 18 '+(y+10-w)+'C16 '+(y-10)+' 22 '+(y-30)+' 16 '+(y-56)+'C8 '+(y-70)+' -8 '+(y-70)+' -16 '+(y-56)+'Z',lg(x,0,y-70,0,y+14,['#6a7098','#3a3e60','rgba(30,30,60,.2)']),1.6);
  sh(x,'M-14 '+(y-54)+'C-10 '+(y-72)+' 10 '+(y-72)+' 14 '+(y-54)+'C10 '+(y-46)+' -10 '+(y-46)+' -14 '+(y-54)+'Z','#20223a',1.2);
  for(const s of[-5,5]){glow(x,s,y-56,6,'rgba(160,220,255,.95)');E(x,s,y-56,2,2.6,'#e8f8ff')}
  const ar=F.atk?-14:0;limb(x,[[12,y-44],[24,y-34+ar],[32,y-38+ar*1.4]],'#4a4e78',5);for(let i=0;i<3;i++)ln(x,'M32 '+(y-38+ar*1.4)+'l'+(3+i)+' '+(i*2-2),'#c8d0f0',1.2);
  limb(x,[[-12,y-44],[-20,y-30],[-22,y-20]],'#3a3e60',5);x.restore()},20);
 // ===== Erínia (alada, com tocha e serpentes) =====
 R('erinia',170,200,.5,(x,F)=>{x.translate(0,-30-Math.sin(G_T()*2)*3);const fl=F.walk?Math.sin(F.ph):Math.sin(G_T()*3)*.5;
  hum(x,F,{skin:['#c8c0c8','#8a808c','#5a505c'],body:['#3a2a3a','#1e141e','#0a060a'],leg:30,tor:30,sw:24,ww:18,arm:15,aw:5.4,hr:9,
   back:(x,F,top)=>{batWing(x,-6,top+8,52,'#3a2a3a',fl,1);batWing(x,4,top+8,52,'#4a3a4a',-fl,0)},
   lower:(x,F,hip)=>{const w=F.walk?Math.sin(F.ph)*4:0;sh(x,'M-10 '+hip+'C-14 '+(hip+14)+' -16 '+(hip+24)+' -12 '+(hip+30+w)+'L-4 '+(hip+26)+' 2 '+(hip+32-w)+' 8 '+(hip+26)+' 14 '+(hip+28+w)+'C12 '+(hip+18)+' 12 '+(hip+8)+' 10 '+hip+'Z',lg(x,0,hip,0,hip+32,['#2a1e2a','#0a060a']),1.6)},
   head:(x,hx,hy,F)=>{snakeHair(x,hx,hy,8,7,'#4a8a3a');C(x,hx,hy,9,lg(x,0,hy-9,0,hy+9,['#d8d0d8','#8a808c']),1.6);glow(x,hx+3,hy-1,6,'rgba(255,60,30,.9)');E(x,hx+3,hy-1,1.6,1.2,'#ff4020');E(x,hx-3,hy-1,1.6,1.2,'#ff4020');ln(x,'M-3 '+(hy+5)+'l6 0',OL,1.2)},
   weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 6L0-20',OL,4.4);ln(x,'M0 6L0-20','#5a3a1a',2.6);x.translate(0,-22);x.globalCompositeOperation='lighter';glow(x,0,-4,14,'rgba(255,120,30,.8)');x.globalCompositeOperation='source-over';sh(x,'M-4 0C-6-6-2-10 0-16C2-10 6-6 4 0Z','#ffb030',1);sh(x,'M-2 0C-3-4-1-6 0-10C1-6 3-4 2 0Z','#fff2a0');x.restore()}})},20);
 // ===== Pégaso =====
 R('pegaso',180,170,.5,(x,F)=>{const fl=F.walk?Math.sin(F.ph):Math.sin(G_T()*2.4)*.6;x.translate(0,-40-F.bob*2);
  wingsFeather(x,-4,-30,54,['#ffffff','#e0e6f0','#a8b4c8'],fl,1);
  quad(x,{...F,bob:0,leg:F.walk?Math.sin(F.ph)*.8:.5,leg2:F.walk?Math.sin(F.ph+PI)*.8:-.3},{L:66,H:28,lh:26,stride:9,lw:5.4,body:['#ffffff','#e4e8f0','#a8b0c0'],leg:'#e8ecf4',legF:'#b0b8c8',foot:(x,fx,fy,far)=>E(x,fx+1,fy,3,1.8,'#c8a030',.8),
   tail:(x,tx,ty,F)=>{for(let i=0;i<4;i++)ln(x,'M'+tx+' '+(ty+i)+'C'+(tx-14)+' '+(ty+4+i)+' '+(tx-18)+' '+(ty+18+i*2)+' '+(tx-24)+' '+(ty+24+i*2),i%2?'#f0f4ff':'#c8d0e0',2.6)},
   head:(x,hx,hy,F)=>horseHead(x,hx,hy,F,['#ffffff','#e0e6f0','#a8b0c0'],'#f0f4ff')});
  wingsFeather(x,6,-30,58,['#ffffff','#f0f4ff','#c0cce0'],-fl,0)},26);
 // ===== Medusa: Górgona alada, olhar que petrifica =====
 R('medusa',140,170,.5,(x,F)=>hum(x,F,{skin:['#a8c898','#6a9a5a','#3a6a3a'],body:['#7a5a9a','#4a3a6a','#2a1e3a'],leg:30,tor:28,sw:24,ww:18,arm:14,aw:5.4,hr:10,
  back:(x,F,top)=>{const fl=Math.sin(G_T()*2)*.3;wingsFeather(x,-4,top+6,52,['#ffe080','#d8a030','#8a5a10'],fl,1);wingsFeather(x,2,top+6,54,['#fff0a0','#e8b030','#9a6a10'],-fl,0)},
  lower:(x,F,hip)=>{const w=F.walk?Math.sin(F.ph)*5:0;sh(x,'M-10 '+hip+'C-14 '+(hip+16)+' -16 '+(hip+26)+' -14-1L14-1C14 '+(hip+26)+' 12 '+(hip+16)+' 10 '+hip+'Z',lg(x,0,hip,0,0,['#6a4a8a','#2a1e3a']),1.6);ln(x,'M-6 '+(hip+6)+'L'+(-8+w)+' -2M4 '+(hip+6)+'L'+(4-w)+' -2','rgba(0,0,0,.3)',1.4)},
  head:(x,hx,hy,F)=>{snakeHair(x,hx,hy,9,9,'#3a8a2a');C(x,hx,hy,10,lg(x,0,hy-10,0,hy+10,['#b8d8a8','#6a9a5a']),1.6);
   const g=F.atk?16:7;glow(x,hx+3,hy-1,g,'rgba(255,240,120,.9)');E(x,hx-2,hy-1,2,1.6,'#ffe040');E(x,hx+5,hy-1,2,1.6,'#ffe040');sh(x,'M1 '+(hy+4)+'l1 3 1-3Z','#fff');ln(x,'M-2 '+(hy+5)+'l7 0',OL,1.2)},
  weapon:(x,hx,hy,a,F)=>{if(F.atk===2){x.save();x.globalCompositeOperation='lighter';for(let i=1;i<4;i++){x.globalAlpha=.6-i*.12;ln(x,'M'+(hx+i*6)+' '+(hy-6-i*3)+'q4 6 0 12','#fff080',2.4)}x.restore()}}}),22);
 // ===== Coruja de Atena =====
 R('coruja',140,150,.52,(x,F)=>bird(x,F,{alt:58,s:1.1,hover:1.6,
  wing:(x,far)=>wingShape(x,far,['#b89a70','#8a6a44','#4a3820'],40,16,(x,l,w)=>{for(let i=1;i<5;i++)C(x,l*(.2+i*.15),-w*(.3+i*.14),1.6,'rgba(255,245,220,.8)')}),
  tail:(x)=>sh(x,'M-12-4L-24-8-22 2Z','#6a5030',1.2),
  body:(x)=>{sh(x,'M-14-4C-12-16 4-18 12-12C18-6 14 6 4 8C-6 9-14 4-14-4Z',lg(x,0,-18,0,8,['#c8aa80','#8a6a44']),1.8);for(const[a,b]of[[-6,-4],[0,-1],[-2,3],[5,1]])C(x,a,b,1.3,'#f8ecd0');
   x.save();x.translate(4,10);ln(x,'M0 0l12 4','#5a7a3a',1.6);for(let i=0;i<3;i++)E(x,3+i*3.4,1.4+i*1.2,2.4,1.1,'#7a9a4a',.6,.4);C(x,12,5,1.8,'#2a3a1a');x.restore()},
  head:(x,F)=>{x.save();x.translate(14,-14);C(x,0,0,10,lg(x,0,-10,0,10,['#d0b088','#8a6a44']),1.8);E(x,0,2,8,6,'#f4e8cc');eye(x,-3.6,0,3.4,'#ffd020',.4);eye(x,4,0,3.4,'#ffd020',.4);sh(x,'M0 3L2 3 1 7Z','#3a2a1a',.8);x.restore()}}),22);
 // ===== Crisómalo: carneiro alado do velo de ouro =====
 R('crisomalo',180,150,.5,(x,F)=>{const fl=F.walk?Math.sin(F.ph):Math.sin(G_T()*2)*.4;
  x.save();x.globalCompositeOperation='lighter';glow(x,0,-36,52,'rgba(255,210,80,.25)');x.restore();
  wingsFeather(x,-4,-50-F.bob,40,['#fff4c0','#f0c840','#a07818'],fl,1);
  quad(x,F,{L:70,H:36,lh:22,stride:7,lw:6,body:['#fff0a0','#e8b830','#9a6a10'],leg:'#c89a30',legF:'#8a6418',foot:hooves,
   pat:(x,y0,L,H)=>{for(let r=0;r<3;r++)for(let c=0;c<6;c++)C(x,-L*.36+c*11+(r%2)*5,y0-H*.25-r*9,5,'rgba(255,248,200,.55)');const t=G_T()*3;for(let i=0;i<3;i++){x.globalAlpha=.5+.5*Math.sin(t+i*2);C(x,-20+i*18,y0-H*.8,1.6,'#fff');x.globalAlpha=1}},
   tail:(x,tx,ty)=>C(x,tx,ty+2,5,'#f0c840',1.2),
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);x.rotate(F.atk?.4:0);sh(x,'M-6-12C4-16 14-10 18-2C18 4 12 6 6 4C0 2-8-4-6-12Z',lg(x,0,-16,0,6,['#fff4c0','#d8a830']),1.8);
    ln(x,'M-2-10C-10-18-16-6-8-2C-2 0 0-6-4-6',OL,5.6);ln(x,'M-2-10C-10-18-16-6-8-2C-2 0 0-6-4-6','#c89a50',3.6);C(x,8,-6,1.8,'#2a1a08');E(x,17,0,1.4,1,'#6a4a2a');x.restore()}});
  wingsFeather(x,6,-50-F.bob,44,['#fffbe0','#f8d860','#b08820'],-fl,0)},34);
 // ===== Dragão Ismênio: crista dourada, três fileiras de dentes =====
 R('dragis',220,150,.5,(x,F)=>serp(x,F,{len:160,th:26,amp:8,lift:30,n:24,body:['#5aa070','#2a6a44','#143a24'],belly:'rgba(230,220,150,.6)',
  pat:(x,px,py,r,i)=>{if(i%2===0)sh(x,'M'+(px-3)+' '+(py-r*.48)+'l3 -7 3 7Z','#e8c040',1)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);for(let i=0;i<5;i++)sh(x,'M'+(-8+i*4)+' -10l'+(-2+i)+' -12 5 10Z','#f0c830',1);
   sh(x,'M-12-10C0-16 18-12 26-4C28 2 22 8 6 8C-6 8-14 2-12-10Z',lg(x,0,-14,0,8,['#6ab080','#2a6a44']),2);
   const o=F.atk?8:2;sh(x,'M4 4C12 '+(4+o)+' 24 '+(4+o)+' 28 2C20 6 10 6 4 4Z','#7a1010',1.4);for(let i=0;i<4;i++)sh(x,'M'+(8+i*4)+' 4l1.4 3 1.4-3Z','#fff');
   if(F.atk)for(const s of[-1,0,1])ln(x,'M28 3l7 '+(s*3),'#c02020',1.2);glow(x,8,-5,7,'rgba(255,200,40,.8)');C(x,8,-5,2.4,'#ffe040',1);E(x,8,-5,.7,2,'#000');x.restore()}}),48);
 // ===== Grifo =====
 R('grifo',180,170,.5,(x,F)=>{const fl=F.walk?Math.sin(F.ph):Math.sin(G_T()*2.4)*.6;x.translate(0,-36-F.bob*2);
  wingsFeather(x,-2,-30,50,['#e8d0a0','#a8804a','#5a3a1a'],fl,1);
  quad(x,{...F,bob:0,leg:.4,leg2:-.3},{L:62,H:28,lh:22,stride:8,lw:6,body:['#e8b860','#c08a34','#7a5418'],belly:'#f0d8a0',leg:'#c08a34',legF:'#8a6020',
   foot:(x,fx,fy)=>{for(let i=0;i<3;i++)ln(x,'M'+fx+' '+fy+'l'+(2+i*1.6)+' 1.6','#2a1a0a',1.4)},
   tail:(x,tx,ty)=>{ln(x,'M'+tx+' '+ty+'C'+(tx-12)+' '+(ty+2)+' '+(tx-18)+' '+(ty+14)+' '+(tx-14)+' '+(ty+20),OL,4.6);ln(x,'M'+tx+' '+ty+'C'+(tx-12)+' '+(ty+2)+' '+(tx-18)+' '+(ty+14)+' '+(tx-14)+' '+(ty+20),'#c08a34',2.6);sh(x,'M'+(tx-14)+' '+(ty+18)+'l-4 8 6-4Z','#5a3a1a',1)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);limb(x,[[-6,6],[2,-10]],'#f4eee0',12);x.translate(2,-14);sh(x,'M-8 4C-10-6-2-12 6-11C12-10 14-4 12 4C6 8-4 8-8 4Z','#f4eee0',1.8);sh(x,'M-6-8l-6-6 4 0Z','#f4eee0',1);
    C(x,5,-4,2.4,'#ff9a20',1);C(x,5.3,-4,1.1,'#000');sh(x,'M10-5C17-5 19 0 16 6L12 2Z','#f0c030',1.2);if(F.atk)ln(x,'M12 3l4 3','#c03020',1.4);x.restore()}});
  wingsFeather(x,8,-30,54,['#f4e0b0','#b8905a','#6a4a24'],-fl,0)},28);
 // ===== Pantera de Dioniso (com hera e uvas) =====
 R('pantera',180,130,.52,(x,F)=>quad(x,F,{L:80,H:26,lh:20,stride:10,lw:6,body:['#f0c060','#d0943a','#8a5a18'],belly:'#f8e4b0',leg:'#d0943a',legF:'#8a5a18',
  foot:(x,fx,fy)=>E(x,fx+1,fy,3.4,2,'#d0943a',.8),
  pat:(x,y0,L,H)=>{for(let i=0;i<11;i++){const px=-L*.38+i*7.4,py=y0-H*.5+((i*7)%3-1)*6;x.beginPath();x.arc(px,py,2.8,0,5.2);x.strokeStyle='#3a2208';x.lineWidth=1.6;x.stroke()}},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*6:Math.sin(G_T()*2)*4;ln(x,'M'+tx+' '+ty+'C'+(tx-18)+' '+(ty-2)+' '+(tx-28)+' '+(ty-12+w)+' '+(tx-30)+' '+(ty-24+w),OL,6.4);ln(x,'M'+tx+' '+ty+'C'+(tx-18)+' '+(ty-2)+' '+(tx-28)+' '+(ty-12+w)+' '+(tx-30)+' '+(ty-24+w),'#d0943a',4)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);x.rotate(F.atk?.25:0);sh(x,'M-6-12C4-16 16-12 20-4C22 2 18 6 8 6C0 6-8 0-6-12Z',lg(x,0,-16,0,6,['#f4c870','#b07a2a']),1.8);
   for(const s of[0,8])sh(x,'M'+(s-4)+' -12l2-7 4 6Z','#c08a34',1.2);C(x,8,-6,2.2,'#7ac030',1);E(x,8,-6,.6,1.8,'#000');E(x,20,-2,1.6,1.2,'#3a2208');if(F.atk){sh(x,'M10 2L20 1 18 6Z','#8a1a10',1);ln(x,'M14 2l0 3','#fff',1.2)}
   for(let i=0;i<5;i++)E(x,-6+i*3.6,-12-((i%2)*2),3,1.6,'#3a8a2a',.8,.5);for(let i=0;i<4;i++)C(x,-12+(i%2)*2.6,-2+i*2.4,2,'#7a2a8a',.8);x.restore()}}),34);
 // ===== Talos, gigante de bronze =====
 R('colosso',150,170,.52,(x,F)=>hum(x,F,{skin:['#f0c060','#c08030','#6a3a10'],leg:32,tor:36,sw:36,ww:26,arm:16,aw:9,lw:10,hr:11,
  garb:(x,top,hip,sw,ww)=>{for(let i=0;i<4;i++)ln(x,'M'+(-ww/2+2)+' '+(hip-4-i*7)+'L'+(ww/2-2)+' '+(hip-4-i*7),'rgba(90,40,0,.45)',1.2);sh(x,'M-6 '+(top+6)+'C-10 '+(top+14)+' -8 '+(top+20)+' 0 '+(top+18)+'C8 '+(top+20)+' 10 '+(top+14)+' 6 '+(top+6)+'Z','rgba(255,240,180,.35)');
   x.save();x.globalCompositeOperation='lighter';glow(x,-4,-4,8,'rgba(255,80,20,.8)');x.restore();C(x,-4,-4,1.6,'#2a1a0a',1)},
  head:(x,hx,hy,F)=>{sh(x,'M-11 '+(hy+6)+'C-12 '+(hy-10)+' -6 '+(hy-14)+' 0 '+(hy-14)+'C8 '+(hy-14)+' 12 '+(hy-8)+' 11 '+(hy+6)+'Z',lg(x,0,hy-14,0,hy+6,['#ffe090','#c08030']),1.8);
   sh(x,'M-11 '+(hy-6)+'L11 '+(hy-6)+' 10 '+(hy-2)+'-10 '+(hy-2)+'Z','#8a4a10',1);for(const s of[-4,4]){glow(x,s,hy-4,6,'rgba(255,120,30,.9)');E(x,s,hy-4,2.4,1.2,'#fff0a0')}ln(x,'M-4 '+(hy+3)+'l8 0','#5a2a08',1.4)},
  weapon:(x,hx,hy,a,F)=>{if(F.atk===1)C(x,hx,hy-8,8,rg(x,hx-2,hy-10,10,['#ffe080','#ff6010','#8a1a00']),1.4)}}),30);
 // ===== Corça de Cerineia: chifres de ouro, cascos de bronze =====
 R('corca',170,160,.5,(x,F)=>{x.save();x.globalCompositeOperation='lighter';glow(x,10,-70,26,'rgba(255,220,100,.25)');x.restore();
  quad(x,F,{L:66,H:28,lh:36,stride:11,lw:4.2,body:['#e8c088','#b8864a','#7a5428'],belly:'#faf0dc',leg:'#b8864a',legF:'#7a5428',foot:(x,fx,fy)=>E(x,fx+1,fy,2.8,1.8,'#c87a30',.8),
  tail:(x,tx,ty)=>sh(x,'M'+tx+' '+(ty-2)+'l-6-4 1 7Z','#fff',1.2),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-6,hy);x.rotate(F.atk?.5:0);limb(x,[[0,4],[6,-14]],'#b8864a',8);x.translate(6,-16);
   for(const s of[-1,1]){const d='M0-6C'+(-4+s*2)+' -18 '+(2+s*4)+' -26 '+(-2+s*6)+' -34M'+(1+s)+' -16l'+(6+s*2)+' -6M'+(0+s*2)+' -24l'+(7+s)+' -3M'+(-1+s*3)+' -30l-5-4';ln(x,d,OL,4.4);ln(x,d,'#ffd040',2.4)}
   sh(x,'M-6-6C2-10 14-6 20 0C16 5 4 6-6 2Z',lg(x,0,-10,0,6,['#f0c890','#9a6a34']),1.8);sh(x,'M-4-8L-12-14-6-4Z','#d8a060',1.2);C(x,20,0,1.6,'#1a1210');C(x,6,-3,2,'#1a1210');C(x,5.4,-3.6,.6,'#fff');x.restore()}})},28);
 // ===== Leão de Nemeia (pele invulnerável) =====
 R('leao',180,140,.52,(x,F)=>quad(x,F,{L:82,H:34,lh:20,stride:9,lw:8,body:['#ffd870','#e0a838','#9a6818'],belly:'#f8e0a0',leg:'#e0a838',legF:'#9a6818',
  foot:(x,fx,fy)=>E(x,fx+1,fy,4,2.2,'#e0a838',.8),
  pat:(x,y0,L,H)=>{const t=G_T()*2;for(let i=0;i<4;i++){x.globalAlpha=.4+.4*Math.sin(t+i*1.7);ln(x,'M'+(-L*.3+i*14)+' '+(y0-H*.8)+'l4 -4','#fff8d0',2);x.globalAlpha=1}},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*3;ln(x,'M'+tx+' '+ty+'C'+(tx-16)+' '+(ty+4)+' '+(tx-22)+' '+(ty+14+w)+' '+(tx-26)+' '+(ty+20+w),OL,5.4);ln(x,'M'+tx+' '+ty+'C'+(tx-16)+' '+(ty+4)+' '+(tx-22)+' '+(ty+14+w)+' '+(tx-26)+' '+(ty+20+w),'#e0a838',3.4);C(x,tx-26,ty+21+w,4,'#8a4a18',1.2)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-2,hy-2);x.rotate(F.atk?.2:0);for(let i=0;i<12;i++){const a=i/12*PI*2;sh(x,'M0 0L'+(Math.cos(a)*20)+' '+(Math.sin(a)*18)+'L'+(Math.cos(a+.35)*16)+' '+(Math.sin(a+.35)*15)+'Z','#a85a18',1)}
   C(x,0,0,16,rg(x,-4,-4,20,['#c87028','#8a4a10']),1.8);sh(x,'M-2-8C6-12 16-8 20 0C20 6 14 10 4 10C-4 10-6 2-2-8Z',lg(x,0,-12,0,10,['#ffd870','#c8902c']),1.8);
   E(x,19,1,2.4,2,'#4a2a14');C(x,9,-4,2,'#f0a020',1);C(x,9,-4,.9,'#000');if(F.atk){sh(x,'M8 5L20 4 18 10 8 9Z','#8a1a10',1.2);for(const s of[10,16])sh(x,'M'+s+' 5l1.2 3 1.2-3Z','#fff')}x.restore()}}),36);
 // ===== Guardiã da Lareira (fogo de Héstia) =====
 R('lareira',140,170,.5,(x,F)=>hum(x,F,{skin:SKIN,body:['#fff4e0','#e8d4b0','#a8906a'],leg:30,tor:30,sw:22,ww:18,arm:14,aw:5,hr:9,
  lower:(x,F,hip)=>{const w=F.walk?Math.sin(F.ph)*4:0;sh(x,'M-9 '+hip+'C-12 '+(hip+14)+' -14 '+(hip+24)+' -14-1L14-1C14 '+(hip+24)+' 12 '+(hip+14)+' 9 '+hip+'Z',lg(x,0,hip,0,0,['#fff4e0','#c8b08a']),1.6);for(let i=0;i<4;i++)ln(x,'M'+(-8+i*5)+' '+(hip+4)+'L'+(-10+i*6+w*.3)+' -3','rgba(120,90,50,.35)',1.2);ln(x,'M-14-4L14-4','#c84a2a',2.4)},
  garb:(x,top,hip)=>{ln(x,'M-9 '+(hip-2)+'L9 '+(hip-2),'#c84a2a',2)},
  head:(x,hx,hy,F)=>{sh(x,'M-11 '+(hy+12)+'C-14 '+(hy-4)+' -8 '+(hy-14)+' 0 '+(hy-14)+'C8 '+(hy-14)+' 14 '+(hy-4)+' 11 '+(hy+12)+'Z','#e8dcc8',1.4);C(x,hx,hy,8,lg(x,0,hy-8,0,hy+8,SKIN),1.4);C(x,hx+2.6,hy-1,1.2,'#2a1a10');C(x,hx-2.6,hy-1,1.2,'#2a1a10');ln(x,'M-1 '+(hy+4)+'l3 0','#a05040',1)},
  offhand:(x,hx,hy)=>{},
  weapon:(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy-3);sh(x,'M-8 0C-8 6 8 6 8 0Z','#b08a3a',1.4);x.globalCompositeOperation='lighter';glow(x,0,-6,F.atk?22:14,'rgba(255,140,40,.85)');x.globalCompositeOperation='source-over';
   const t=G_T()*8;sh(x,'M-6 0C-8-6-2-8 0-'+(14+Math.sin(t)*2)+'C2-8 8-6 6 0Z','#ffa020',1);sh(x,'M-3 0C-4-4-1-5 0-9C1-5 4-4 3 0Z','#fff4a0');x.restore()}}),22);
 // ===== Campe: drakaina com cauda de escorpião =====
 R('campe',190,200,.5,(x,F)=>{const t=G_T()*2,w=F.walk?Math.sin(F.ph)*4:Math.sin(t)*2;
  const tail='M-6-20C-30-16-48-30-50-56C-52-76-40-92-26-96';ln(x,tail,OL,13);ln(x,tail,'#4a3a5a',10);for(let i=0;i<7;i++){const p=i/7;C(x,-6-p*44+Math.sin(p*3)*4,-20-p*76+(p>.6?(p-.6)*20:0),5-p*1.4,'#5a4a6a',1)}
  x.save();x.translate(-26,-96);x.rotate(F.atk?.9:.2);sh(x,'M0 0C8-4 14 2 12 10L6 6 4 14C0 10-2 4 0 0Z','#2a1a2a',1.4);x.restore();
  const body=[[-6,-14,14],[6,-12,13],[16,-16,12]];for(const[a,b,r]of body)C(x,a,b+w*.3,r+1.4,OL);for(const[a,b,r]of body)C(x,a,b+w*.3,r,lg(x,a,b-r,a,b+r,['#6a7a5a','#3a4a30']));
  for(const[dx,dy,c]of[[-6,-24,'#c89040'],[10,-26,'#6a4a3a']]){C(x,dx,dy,7,c,1.4);E(x,dx+3,dy-1,1.4,1,'#ff3020');sh(x,'M'+(dx+4)+' '+(dy+3)+'l4 0-2 3Z','#fff')}
  batWing(x,6,-62,56,'#2a2030',Math.sin(t*1.4)*.3,1);
  x.save();x.translate(0,-28);hum(x,{...F,walk:false,bob:0},{skin:['#7a9a6a','#4a6a3a','#2a4220'],leg:4,tor:28,sw:24,ww:20,arm:15,aw:6,hr:10,lower:()=>{},
   head:(x,hx,hy,F)=>{snakeHair(x,hx,hy,9,7,'#2a2a2a');C(x,hx,hy,10,lg(x,0,hy-10,0,hy+10,['#8aaa7a','#4a6a3a']),1.6);glow(x,hx+3,hy-1,6,'rgba(255,40,20,.8)');E(x,hx+4,hy-1,1.6,1.2,'#ff4020');E(x,hx-2,hy-1,1.6,1.2,'#ff4020');sh(x,'M0 '+(hy+4)+'l2 4 2-4Z','#fff')},
   weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 4L0-26',OL,4);ln(x,'M0 4L0-26','#8a8a96',2.4);sh(x,'M0-26C6-28 8-36 0-40C-2-34-4-30 0-26Z','#c0c0c8',1.2);x.restore()}});x.restore();
  batWing(x,14,-62,58,'#3a2a3a',-Math.sin(t*1.4)*.3,0)},38);
 // ===== Píton de Delfos =====
 R('piton',220,150,.5,(x,F)=>{x.save();x.globalAlpha=.35;for(let i=0;i<3;i++){const ph=(G_T()*.4+i/3)%1;C(x,-40+i*30,-10-ph*50,8+ph*10,'rgba(220,230,200,'+(1-ph)*.6+')')}x.restore();
  serp(x,F,{len:170,th:30,amp:8,lift:26,n:26,body:['#9a8a4a','#6a5a24','#3a3010'],belly:'rgba(240,220,150,.6)',
  pat:(x,px,py,r,i)=>{if(i%3===0)sh(x,'M'+(px-r*.3)+' '+(py-r*.2)+'l'+r*.3+' '+(-r*.25)+' '+r*.3+' '+r*.25+' '+(-r*.3)+' '+r*.25+'Z','#3a2a10',1)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-10-10C2-15 18-11 26-3C26 3 18 8 4 8C-8 8-12 2-10-10Z',lg(x,0,-14,0,8,['#aa9a5a','#5a4a1a']),2);for(let i=0;i<4;i++)E(x,-6+i*5,-8-(i%2),2.4,1.2,'#3a8a3a',.6,-.4);
   C(x,8,-5,2.6,'#ffd030',1);E(x,8,-5,.7,2.2,'#000');if(F.atk){sh(x,'M6 4L28 1 26 10 8 8Z','#c04a40',1.2);ln(x,'M26 5l7-3M26 5l7 3','#c02020',1.2)}x.restore()}})},50);
 // ===== Argos Panoptes: o gigante de cem olhos =====
 R('argos',160,190,.5,(x,F)=>{const blink=i=>Math.sin(G_T()*1.3+i*2.1)>.92;
  const eyes=(pts,s)=>{pts.forEach(([a,b],i)=>{if(blink(i)){ln(x,'M'+(a-2.4*s)+' '+b+'l'+4.8*s+' 0',OL,1.2);return}E(x,a,b,2.6*s,1.8*s,'#fff',1);C(x,a+.4,b,1.1*s,'#2a5a9a')})};
  hum(x,F,{skin:['#d8a878','#a87448','#6a4424'],leg:36,tor:42,sw:42,ww:30,arm:18,aw:9,lw:10,hr:13,
   garb:(x,top,hip,sw,ww)=>{sh(x,'M'+(-sw/2+2)+' '+(top+4)+'L'+(ww/2+2)+' '+(hip+6)+' '+(-ww/2-2)+' '+(hip+6)+'Z','#7a5a3a',1.4);for(let i=0;i<5;i++)ln(x,'M'+(-sw/2+6+i*5)+' '+(top+6+i*3)+'l3 8','rgba(60,40,20,.4)',1.2);
    eyes([[-8,top+10],[6,top+8],[10,top+20],[-2,top+18],[-10,top+26],[4,top+30],[12,top+32]],1)},
   head:(x,hx,hy,F)=>{C(x,hx,hy,13,lg(x,0,hy-13,0,hy+13,['#e0b080','#a87448']),1.8);sh(x,'M-12 '+(hy)+'C-14 '+(hy-14)+' 0 '+(hy-18)+' 12 '+(hy-8)+'C6 '+(hy-10)+' -4 '+(hy-10)+' -12 '+hy+'Z','#4a2a14',1.2);
    eyes([[hx-4,hy-2],[hx+5,hy-2],[hx,hy-9],[hx-9,hy+3],[hx+9,hy+3]],.9);sh(x,'M-8 '+(hy+7)+'C-6 '+(hy+14)+' 6 '+(hy+14)+' 8 '+(hy+7)+'Z','#4a2a14',1.2)},
   weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);sh(x,'M-2 6L2 6 5-30C5-36-5-36-5-30Z',lg(x,-5,0,5,0,['#8a5a2a','#5a3416']),1.6);for(const[a2,b]of[[-3,-22],[2,-14],[-2,-6]])C(x,a2,b,1.4,'#3a2010');x.restore()}})},30);
 // ===== Pombas de Afrodite =====
 R('pombasaf',170,160,.5,(x,F)=>{glow(x,0,-76,46,'rgba(255,150,200,.25)');const dove=(dx,dy,s,ph)=>{x.save();x.translate(dx,dy);x.scale(s,s);bird(x,{...F,ph:F.ph+ph},{alt:60,hover:2+ph,
  wing:(x,far)=>wingShape(x,far,['#ffffff','#eef0f8','#b8c0d8'],40,14,(x,l,w)=>{for(let i=1;i<4;i++)ln(x,'M'+l*(.3+i*.17)+' '+(-w*(.4+i*.2))+'l3 6','rgba(150,160,190,.5)',1.2)}),
  tail:(x)=>sh(x,'M-12-4L-28-8-26 2-12 0Z','#e8ecf4',1.2),
  body:(x)=>sh(x,'M-14-4C-10-13 4-14 11-9C16-4 13 5 4 7C-5 8-14 4-14-4Z',lg(x,0,-14,0,8,['#ffffff','#d8dce8']),1.8),
  head:(x,F)=>{x.save();x.translate(12,-10);C(x,0,0,6.4,'#fafafe',1.6);C(x,2,-1,1.4,'#2a1a1a');sh(x,'M5-1L10 0 5 1.6Z','#e88a9a',1);x.restore()}});x.restore()};
  dove(-22,6,.85,1.3);dove(16,-4,1,0);const t=G_T();for(let i=0;i<2;i++){const ph=(t*.5+i/2)%1;x.save();x.globalAlpha=Math.sin(ph*PI);x.translate(-4+i*10,-96-ph*24);sh(x,'M0 3C-6-2-4-7 0-4C4-7 6-2 0 3Z','#ff6a9a',.8);x.restore()}},20);
 // ===== Ascálafo: transformado em coruja-das-torres por Perséfone =====
 R('ascalafo',140,150,.52,(x,F)=>bird(x,F,{alt:58,s:1.05,hover:1.6,
  wing:(x,far)=>wingShape(x,far,['#6a5a6a','#3e3242','#1e1822'],42,16,(x,l,w)=>{for(let i=1;i<5;i++)ln(x,'M'+l*(.2+i*.15)+' '+(-w*(.3+i*.15))+'l2 6','rgba(200,190,210,.4)',1.2)}),
  tail:(x)=>sh(x,'M-12-4L-24-8-22 2Z','#3e3242',1.2),
  body:(x)=>{sh(x,'M-14-4C-12-16 4-18 12-12C18-6 14 6 4 8C-6 9-14 4-14-4Z',lg(x,0,-18,0,8,['#7a6a7a','#3e3242']),1.8);x.save();x.translate(4,12);C(x,0,0,4.4,'#b01a2a',1.2);sh(x,'M-1.4-4l1.4-2 1.4 2Z','#6a1018',.6);C(x,-1.4,-.6,.8,'#ff8a9a');x.restore()},
  head:(x,F)=>{x.save();x.translate(14,-14);C(x,0,0,10,lg(x,0,-10,0,10,['#8a7a8a','#3e3242']),1.8);sh(x,'M-8-2C-8-10 8-10 8-2C8 6-8 6-8-2Z','#d8ccd8',1);eye(x,-3.4,-1,3,'#c02040',.4);eye(x,3.6,-1,3,'#c02040',.4);sh(x,'M0 3L1.6 3 .8 6Z','#2a2a2a',.8);x.restore()}}),22);
 // ===== Cratos e Bia: Força e Violência =====
 R('cratobia',190,180,.5,(x,F)=>{x.save();x.translate(-30,-4);x.scale(.86,.86);
  hum(x,{...F,ph:F.ph+1},{skin:SKIN,body:['#c84a3a','#8a2a1e','#4a1410'],leg:30,tor:30,sw:24,ww:18,arm:15,aw:6,hr:9,
   back:(x,F,top)=>{const fl=Math.sin(G_T()*2)*.3;wingsFeather(x,0,top+6,34,['#e8e0d0','#a8987a','#5a4a3a'],fl,1)},
   lower:(x,F,hip)=>{sh(x,'M-9 '+hip+'L9 '+hip+' 12 '+(hip+16)+'-12 '+(hip+16)+'Z','#8a2a1e',1.4);legs2(x,F,hip+14,[SKIN[1],SKIN[2]],5,-hip-14)},
   head:(x,hx,hy)=>{C(x,hx,hy,8,lg(x,0,hy-8,0,hy+8,SKIN),1.4);sh(x,'M-9 '+(hy-1)+'C-10 '+(hy-10)+' 8 '+(hy-12)+' 9 '+(hy-1)+'C9 '+(hy+8)+' 6 '+(hy+10)+' 4 '+(hy+12)+'L4 '+(hy)+'C0 '+(hy-4)+' -6 '+(hy-4)+' -9 '+(hy-1)+'Z','#2a1a10',1);C(x,hx+3,hy-1,1.2,'#2a1a10')},
   weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);for(let i=0;i<5;i++)E(x,0,-4-i*5,2,3,'none',1.4);x.restore()}});x.restore();
  hum(x,F,{skin:['#d8a070','#a8703c','#6a4220'],body:['#e0b050','#b0802a','#6a4a10'],leg:34,tor:34,sw:32,ww:22,arm:16,aw:8,lw:9,hr:10,
   back:(x,F,top)=>{const fl=Math.sin(G_T()*2+1)*.3;wingsFeather(x,0,top+6,42,['#f0e8d8','#b0a080','#5a4a30'],fl,1)},
   garb:(x,top,hip,sw,ww)=>{for(let i=0;i<3;i++)ln(x,'M'+(-ww/2+2)+' '+(hip-6-i*8)+'L'+(ww/2-2)+' '+(hip-6-i*8),'rgba(80,50,0,.45)',1.4);sh(x,'M'+(-ww/2-2)+' '+(hip-4)+'L'+(ww/2+2)+' '+(hip-4)+' '+(ww/2+3)+' '+(hip+10)+' '+(-ww/2-3)+' '+(hip+10)+'Z','#8a2a1e',1.2)},
   head:(x,hx,hy,F)=>{sh(x,'M-11 '+(hy+4)+'C-12 '+(hy-12)+' -6 '+(hy-14)+' 0 '+(hy-14)+'C8 '+(hy-14)+' 12 '+(hy-8)+' 11 '+(hy+4)+'L4 '+(hy+4)+' 4 '+(hy-4)+'-4 '+(hy-4)+'-4 '+(hy+4)+'Z',lg(x,0,hy-14,0,hy+4,['#f0c860','#a8781a']),1.6);sh(x,'M-2 '+(hy-14)+'C-8 '+(hy-24)+' 8 '+(hy-28)+' 14 '+(hy-18)+'C8 '+(hy-18)+' 4 '+(hy-16)+' 2 '+(hy-13)+'Z','#c83a2a',1.2);C(x,hx+5,hy,1.4,'#2a1a10')},
   weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);sh(x,'M-2 6L2 6 5-24C5-30-5-30-5-24Z',lg(x,-5,0,5,0,['#8a5a2a','#5a3416']),1.6);for(let i=0;i<4;i++)sh(x,'M-5 '+(-8-i*5)+'l-3-1 3-2Z','#c0c0c8',.8);x.restore()}})},30);
 Object.assign(ART2,{hum,wingsFeather,batWing,snakeHair,horseHead,hooves,SKIN});
}

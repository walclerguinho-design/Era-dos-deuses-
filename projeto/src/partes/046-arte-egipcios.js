// ================= Arte nova: criaturas egípcias (25) =================
{const {sh,ln,lg,rg,eye,OL,E,C,limb,glow,quad,serp,bird,wingShape,legs2,R,G_T,hum,wingsFeather,hooves,SKIN}=ART2,PI=Math.PI;
 const GOLD=['#fff0a0','#e8b830','#9a6a10'],LAP='#2a5ac8',TURQ='#3ab8b0';
 const sunDisk=(x,cx,cy,r,cobra)=>{x.save();x.globalCompositeOperation='lighter';glow(x,cx,cy,r*2.4,'rgba(255,170,40,.5)');x.restore();C(x,cx,cy,r,rg(x,cx-r*.3,cy-r*.3,r*1.3,['#fff4b0','#ff9a20','#c84a08']),1.4);if(cobra){sh(x,'M'+(cx-2)+' '+(cy+r)+'C'+(cx-4)+' '+(cy+r-6)+' '+(cx+4)+' '+(cy+r-8)+' '+(cx+2)+' '+(cy+r)+'Z','#e8b830',1)}};
 const collar=(x,cx,cy,w)=>{for(let i=0;i<3;i++)ln(x,'M'+(cx-w)+' '+(cy+i*2.4)+'Q'+cx+' '+(cy+6+i*3)+' '+(cx+w)+' '+(cy+i*2.4),[TURQ,'#e8b830',LAP][i],2)};
 const nemes=(x,hx,hy,r)=>{sh(x,'M'+(hx-r-2)+' '+(hy+r*1.6)+'C'+(hx-r-4)+' '+(hy-r*.4)+' '+(hx-r*.6)+' '+(hy-r*1.2)+' '+hx+' '+(hy-r*1.2)+'C'+(hx+r*.6)+' '+(hy-r*1.2)+' '+(hx+r+4)+' '+(hy-r*.4)+' '+(hx+r+2)+' '+(hy+r*1.6)+'L'+(hx+r*.5)+' '+(hy+r*.4)+' '+(hx-r*.5)+' '+(hy+r*.4)+'Z','#e8b830',1.6);
  for(let i=0;i<5;i++)ln(x,'M'+(hx-r-1+i*.2)+' '+(hy-r*.4+i*r*.36)+'L'+(hx-r*.5)+' '+(hy-r*.6+i*r*.3),LAP,1.6);for(let i=0;i<5;i++)ln(x,'M'+(hx+r+1-i*.2)+' '+(hy-r*.4+i*r*.36)+'L'+(hx+r*.5)+' '+(hy-r*.6+i*r*.3),LAP,1.6)};
 const lionBody=(x,F,o)=>quad(x,F,{L:o.L||80,H:o.H||30,lh:o.lh||20,stride:9,lw:7.4,body:o.body||['#f0c870','#d09a40','#8a5a18'],belly:o.belly||'#f8e2b0',leg:o.leg||'#d09a40',legF:o.legF||'#8a5a18',
  foot:(x,fx,fy)=>E(x,fx+1,fy,3.6,2,o.leg||'#d09a40',.8),pat:o.pat,
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2)*3;const d='M'+tx+' '+ty+'C'+(tx-16)+' '+(ty+4)+' '+(tx-22)+' '+(ty-8+w)+' '+(tx-24)+' '+(ty-18+w);ln(x,d,OL,5.4);ln(x,d,o.leg||'#d09a40',3.4);C(x,tx-24,ty-19+w,3.4,o.tuft||'#8a5a18',1)},head:o.head});
 const catHead=(x,F,c,extra)=>{C(x,4,-4,10,lg(x,0,-14,0,6,c),1.6);for(const s of[-3,8])sh(x,'M'+(s-3)+' -10l2-11 5 9Z',c[1],1.2);for(const s of[1,8]){C(x,s,-5,2.1,'#f0d040');E(x,s,-5,.5,1.7,'#000')}sh(x,'M4-1l2 0-1 1.4Z','#c87a7a');if(F.atk)sh(x,'M2 2L8 2 5 6Z','#8a1a10',.8);ln(x,'M8 0l7-1M8 1l7 2','#fff',.6);if(extra)extra(x)};
 const croc=(x,F,o)=>quad(x,F,{L:o.L||96,H:o.H||20,lh:o.lh||8,stride:7,lw:7,knee:false,body:o.body||['#7a9a4a','#4a6a2a','#22381a'],belly:'#d8d0a0',leg:o.body?o.body[1]:'#4a6a2a',legF:o.body?o.body[2]:'#22381a',
  foot:(x,fx,fy)=>{for(let i=0;i<3;i++)ln(x,'M'+fx+' '+fy+'l'+(3+i*1.6)+' '+(i-1),'#22381a',1.4)},
  pat:(x,y0,L,H)=>{for(let i=0;i<9;i++)sh(x,'M'+(-L*.4+i*9)+' '+(y0-H*.95)+'l3-5 3 5Z','#2a4018',1);if(o.pat)o.pat(x,y0,L,H)},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*4:Math.sin(G_T()*1.6)*3;sh(x,'M'+(tx+6)+' '+(ty-4)+'C'+(tx-20)+' '+(ty+2)+' '+(tx-40)+' '+(ty+12+w)+' '+(tx-56)+' '+(ty+16+w)+'C'+(tx-40)+' '+(ty+16+w)+' '+(tx-14)+' '+(ty+14)+' '+(tx+6)+' '+(ty+10)+'Z',(o.body||['','#4a6a2a'])[1],1.6);for(let i=1;i<5;i++)sh(x,'M'+(tx-i*10)+' '+(ty+i*2.4)+'l2-4 2 4Z','#2a4018',.8)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-4,hy+4);const o2=F.atk?.35:0;x.save();x.rotate(-o2);sh(x,'M-4-8C8-12 30-8 44-4C46-1 44 1 40 1L-2 2Z',lg(x,0,-12,0,2,o.body||['#8aaa5a','#4a6a2a']),1.8);for(let i=0;i<6;i++)sh(x,'M'+(10+i*5)+' 1l1.4 3 1.4-3Z','#fff');x.restore();
   x.save();x.rotate(o2*.6);sh(x,'M-2 2L40 1C42 4 38 7 30 7L-2 8Z',lg(x,0,1,0,8,['#6a8a3a','#3a5a22']),1.6);x.restore();C(x,6,-9,3,'#e8d040',1.2);E(x,6,-9,.7,2.4,'#000');if(o.headX)o.headX(x,F);x.restore()}});

 // ===== Escaravelho Sagrado (Khepri empurrando o sol) =====
 R('escaravelho',190,130,.55,(x,F)=>{x.scale(1.5,1.5);const y=-8-F.bob*.6,rot=F.walk?F.ph*.6:0;x.save();x.translate(40,-16);x.rotate(rot);sunDisk(x,0,0,14);x.restore();
  for(let i=0;i<3;i++){const sw=F.walk?Math.sin(F.ph+i*2)*3:0;for(const far of[1,0])limb(x,[[-10+i*10,y-6],[-14+i*10+sw,y-2],[-16+i*12+sw,-1]],far?'#0e2420':'#1a3a34',2.6)}
  sh(x,'M-30 '+(y-6)+'C-30 '+(y-30)+' 18 '+(y-32)+' 20 '+(y-6)+'C10 '+(y)+' -20 '+(y)+' -30 '+(y-6)+'Z',lg(x,-30,y-30,20,y,['#5ae8c0','#1a8a7a','#0a3a40']),2);ln(x,'M-6 '+(y-30)+'L-6 '+(y-2),OL,1.6);
  ln(x,'M-24 '+(y-20)+'Q-14 '+(y-26)+' -8 '+(y-24),'rgba(255,255,255,.5)',2);sh(x,'M18 '+(y-20)+'C26 '+(y-24)+' 32 '+(y-16)+' 28 '+(y-8)+'L20 '+(y-6)+'Z','#14403a',1.6);for(let i=0;i<4;i++)sh(x,'M'+(26+i*1.2)+' '+(y-20+i*3)+'l5-2-3 4Z','#14403a',.8)},30);
 // ===== Esfinge de Hor-em-akhet =====
 R('esfinge',190,150,.5,(x,F)=>lionBody(x,F,{L:86,H:30,lh:20,
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-2,hy-6);x.scale(1.35,1.35);nemes(x,0,0,10);C(x,0,0,9,lg(x,0,-9,0,9,['#e8b888','#a8703c']),1.6);sh(x,'M-10-4L10-4 10 0-10 0Z','#e8b830',1);sh(x,'M-1-10C-3-14 3-14 1-10Z','#e8b830',1);
   C(x,3,-1,1.4,'#1a1a1a');ln(x,'M1-1l-4 0','#1a1a1a',1);sh(x,'M-2 9L2 9 1 15-1 15Z',LAP,1);collar(x,0,8,10);x.restore()}}),38);
 // ===== Grande Gato de Rá (com a faca contra Apep) =====
 R('gatora',190,140,.52,(x,F)=>{x.save();x.translate(58,-6);sh(x,'M-30 0C-20-8-10 4 0-4C8-10 16-2 22-6L24 0Z','#5a3a5a',1.4);x.restore();
  quad(x,F,{L:70,H:26,lh:18,stride:8,lw:6,body:['#f0c070','#c89040','#7a5420'],belly:'#f8e8c0',leg:'#c89040',legF:'#7a5420',foot:(x,fx,fy)=>E(x,fx+1,fy,3,1.8,'#c89040',.8),
   pat:(x,y0,L,H)=>{for(let i=0;i<6;i++)ln(x,'M'+(-L*.3+i*9)+' '+(y0-H*.98)+'l-2 9','rgba(110,60,20,.55)',2.2);collar(x,L*.3,y0-H*.6,6)},
   tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2.6)*4;const d='M'+tx+' '+ty+'C'+(tx-12)+' '+(ty-2)+' '+(tx-18)+' '+(ty-14+w)+' '+(tx-14)+' '+(ty-24+w);ln(x,d,OL,7);ln(x,d,'#c89040',4.6)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);catHead(x,F,['#f8d080','#c89040','#7a5420']);sunDisk(x,4,-26,6);x.restore();
    x.save();x.translate(hx+8,hy+12);x.rotate(F.atk?-.8:.2);ln(x,'M0 0L14-4',OL,3.6);ln(x,'M0 0L14-4','#e0e4ec',2);ln(x,'M-3 1L1 0',OL,3);x.restore()}})},36);
 // ===== Escorpiões de Ísis (sete escorpiões) =====
 const scorp=(x,F,dx,dy,s,ph,c)=>{x.save();x.translate(dx,dy);x.scale(s,s);const t=F.walk?F.ph+ph:0;
  for(let i=0;i<4;i++)for(const far of[1,0]){const sw=Math.sin(t+i*1.4)*2;limb(x,[[-6+i*4,-6],[-8+i*4+sw,-10+(far?-1:0)],[-10+i*5+sw,-1]],far?'#5a3a10':'#8a5a20',1.6)}
  for(let i=0;i<6;i++){const a=-.2-i*.42-(F.atk?.25:0),r=10+i*1.4;C(x,-12+Math.cos(PI+a)*r*.5-i*2.2,-8-i*4.4,3.2-i*.25,lg(x,0,-30,0,0,c),1)}sh(x,'M-22-34l-4-4 6 0Z','#2a1a08',.8);
  E(x,0,-7,12,6,lg(x,0,-13,0,-1,c),1.6);for(const s2 of[0,1]){limb(x,[[10,-8+s2*2],[16,-11+s2*4]],c[1],2.4);sh(x,'M16 '+(-13+s2*4)+'l6-2-1 5-5 0Z',c[1],1)}C(x,8,-9,1,'#ff3020');x.restore()};
 R('escisis',190,120,.62,(x,F)=>{x.scale(1.45,1.45);glow(x,0,-20,50,'rgba(120,220,255,.15)');const c=['#f0c060','#b07a28','#5a3a10'];scorp(x,F,-26,-10,.7,1,c);scorp(x,F,20,-12,.72,2,c);scorp(x,F,-8,0,.9,0,c);scorp(x,F,24,2,.66,3,c)},30);
 // ===== Milhafre de Ísis =====
 R('milhafre',180,160,.52,(x,F)=>{glow(x,0,-72,40,'rgba(120,220,255,.18)');bird(x,F,{alt:66,s:1.05,hover:1.4,
  wing:(x,far)=>wingShape(x,far,['#e09a5a','#a85a2a','#4a2410'],58,16,(x,l,w)=>{sh(x,'M'+l*.55+' '+(-w*1.05)+'L'+l+' '+(-w*1.15)+' '+l*.85+' '+(-w*.4)+'Z','#2a1a10');for(let i=1;i<4;i++)ln(x,'M'+l*(.15+i*.1)+' '+(-w*(.2+i*.15))+'l3 6',TURQ,1.6)}),
  tail:(x)=>sh(x,'M-14-6L-38-12-32-4-38 4-14 0Z','#a85a2a',1.4),
  body:(x)=>sh(x,'M-16-4C-12-14 6-16 14-10C20-4 16 6 6 8C-6 10-16 6-16-4Z',lg(x,0,-16,0,10,['#e8b080','#a85a2a']),2),
  head:(x,F)=>{x.save();x.translate(16,-12);sh(x,'M-7 4C-9-6-2-11 5-10C11-9 13-3 11 4C6 7-3 7-7 4Z','#f0e0d0',1.8);C(x,5,-4,2.2,'#ffd020',1);C(x,5.3,-4,1,'#000');sh(x,'M9-5C15-5 17 0 14 4L11 1Z','#e8c040',1.2);x.restore()}})},24);
 // ===== Serpente do Nome Secreto =====
 R('sernome',200,150,.5,(x,F)=>{serp(x,F,{len:150,th:22,amp:7,lift:34,n:22,body:['#3a3a3a','#1a1a1a','#0a0a0a'],belly:'rgba(232,184,48,.7)',
  pat:(x,px,py,r,i)=>{if(i%3===0){ln(x,'M'+(px-r*.2)+' '+(py-r*.3)+'l'+r*.4+' 0','#e8b830',1.6);C(x,px,py-r*.05,1.2,'#e8b830')}},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);sh(x,'M-14 4C-18-12-6-22 2-20C10-22 22-12 18 4C12 0-8 0-14 4Z','#2a2a2a',1.6);sh(x,'M-10 2C-12-8-4-14 2-13C8-14 16-8 14 2Z','#e8b830',1);
   sh(x,'M-2-10C8-14 20-10 24-4C22 2 14 4 4 4C-4 4-6-2-2-10Z',lg(x,0,-14,0,4,['#4a4a4a','#141414']),1.8);glow(x,8,-6,8,'rgba(255,220,80,.9)');C(x,8,-6,2.2,'#ffe040');if(F.atk)ln(x,'M24-1l6-2M24-1l6 2','#c02020',1.2);x.restore();
   const t=G_T();for(let i=0;i<3;i++){const ph=(t*.6+i/3)%1;x.save();x.globalAlpha=Math.sin(ph*PI);x.translate(hx-10+i*8,hy-30-ph*20);ln(x,'M-3 0L3 0M0-4L0 4M-2-2l4 4','#ffe060',1.4);x.restore()}}})},48);
 // ===== Animal de Set =====
 R('animalset',170,130,.52,(x,F)=>quad(x,F,{L:66,H:24,lh:26,stride:9,lw:5,body:['#c8603a','#9a3a1e','#5a1e0a'],belly:'#d8805a',leg:'#9a3a1e',legF:'#5a1e0a',
  foot:(x,fx,fy)=>E(x,fx+1,fy,2.8,1.6,'#5a1e0a',.8),
  tail:(x,tx,ty)=>{ln(x,'M'+tx+' '+ty+'L'+(tx-8)+' '+(ty-26),OL,5);ln(x,'M'+tx+' '+ty+'L'+(tx-8)+' '+(ty-26),'#9a3a1e',3);for(const s of[-1,1])ln(x,'M'+(tx-8)+' '+(ty-26)+'l'+(s*4)+' -6',OL,3)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);x.rotate(F.atk?.3:0);limb(x,[[-6,6],[2,-10]],'#9a3a1e',9);x.translate(2,-14);
   sh(x,'M-6-6C2-10 12-8 18-2C24 4 26 10 24 12C18 10 10 6 2 4C-4 2-8-2-6-6Z',lg(x,0,-10,0,10,['#d0704a','#8a3018']),1.6);
   for(const s of[-3,3]){sh(x,'M'+(s-2)+' -6L'+(s-3)+' -22 '+(s+4)+' -22 '+(s+3)+' -6Z','#9a3a1e',1.4)}C(x,6,-3,1.8,'#ffd040');C(x,6,-3,.8,'#000');x.restore()}}),28);
 // ===== Hipopótamo de Set =====
 R('hiposet',200,140,.5,(x,F)=>quad(x,F,{L:100,H:46,lh:14,stride:6,lw:11,knee:false,body:['#b85a4a','#8a3a2e','#4a1a14'],belly:'#c87a6a',leg:'#8a3a2e',legF:'#4a1a14',foot:(x,fx,fy)=>E(x,fx+1,fy,5,2.4,'#4a1a14',.8),
  pat:(x,y0,L,H)=>{for(const[a,b]of[[-20,-30],[0,-36],[18,-28],[-30,-18]])E(x,a,y0+b+H*.1,5,2.6,'rgba(60,10,5,.3)')},
  tail:(x,tx,ty)=>ln(x,'M'+tx+' '+ty+'l-5 4',OL,3),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-6,hy+2);const o=F.atk?.55:0;x.save();x.rotate(-o);sh(x,'M-6-16C6-22 26-16 32-6L34 4C22 4 6 4-6 4Z',lg(x,0,-20,0,4,['#c86a5a','#8a3a2e']),2);E(x,30,-6,3,2,'#4a1a14');sh(x,'M2-18l-2-8 6 6Z','#8a3a2e',1.2);C(x,10,-10,2.4,'#fff',1);C(x,10.6,-10,1.2,'#000');if(F.atk)for(const s of[20,28])sh(x,'M'+s+' 4l2 6 2-6Z','#f8f0e0',1);x.restore();
   x.save();x.rotate(o*.5);sh(x,'M-6 4L32 4C34 12 26 16 14 16C2 16-6 12-6 4Z',lg(x,0,4,0,16,['#b85a4a','#6a2a20']),1.8);if(F.atk){sh(x,'M2 6L30 6 26 12 4 12Z','#e07a8a',1);for(const s of[8,22])sh(x,'M'+s+' 6l2-7 2 7Z','#f8f0e0',1)}x.restore();x.restore()}}),44);
 // ===== Asno Selvagem de Set =====
 R('asno',180,150,.5,(x,F)=>quad(x,F,{L:70,H:28,lh:30,stride:10,lw:5.4,body:['#c8a48a','#9a7a64','#5a4434'],belly:'#f0e4d8',leg:'#b0907a',legF:'#6a5444',foot:hooves,
  pat:(x,y0,L,H)=>{ln(x,'M'+(-L*.4)+' '+(y0-H*.96)+'L'+(L*.3)+' '+(y0-H*.96),'#3a2a1e',2.2);for(const px of[-L*.32,L*.28])for(let i=0;i<3;i++)ln(x,'M'+(px-3)+' '+(y0+6+i*6)+'l6 0','#3a2a1e',1.6)},
  tail:(x,tx,ty)=>{ln(x,'M'+tx+' '+ty+'C'+(tx-6)+' '+(ty+8)+' '+(tx-8)+' '+(ty+16)+' '+(tx-8)+' '+(ty+22),OL,3);sh(x,'M'+(tx-10)+' '+(ty+20)+'l2 8 4-8Z','#3a2a1e',1)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);x.rotate(F.atk?.3:-.05);limb(x,[[-6,6],[4,-12]],'#9a7a64',11);sh(x,'M0-20C8-24 16-20 22-12C26-6 28 0 26 3C22 6 14 4 8 0C2-4-4-12 0-20Z',lg(x,0,-24,0,4,['#c8a48a','#7a5a44']),1.8);
   E(x,24,0,4,4,'#f0e4d8',1);for(const s of[0,5])sh(x,'M'+(s)+' -18L'+(s-4)+' -36 '+(s+4)+' -20Z','#9a7a64',1.2);C(x,11,-14,2,'#120c08');ln(x,'M0-20L-8 6','#3a2a1e',2.4);x.restore()}}),36);
 // ===== Benu (a garça solar) =====
 R('fenix',180,170,.52,(x,F)=>{x.save();x.globalCompositeOperation='lighter';glow(x,4,-80,40,'rgba(255,170,60,.35)');x.restore();bird(x,F,{alt:68,s:1.1,hover:1.2,
  wing:(x,far)=>wingShape(x,far,['#c8d8f0','#7a90b8','#3a4a70'],58,16,(x,l,w)=>{sh(x,'M'+l*.55+' '+(-w*1.05)+'L'+l+' '+(-w*1.15)+' '+l*.85+' '+(-w*.4)+'Z','#ff9a30');for(let i=1;i<5;i++)ln(x,'M'+l*(.2+i*.13)+' '+(-w*(.2+i*.16))+'l3 6','rgba(255,255,255,.4)',1.2)}),
  tail:(x)=>sh(x,'M-14-6L-34-4-30 2-14 0Z','#7a90b8',1.4),
  body:(x)=>{sh(x,'M-14-4C-10-12 6-14 12-10C16-6 14 4 4 6C-6 7-14 4-14-4Z',lg(x,0,-14,0,8,['#d8e4f8','#7a90b8']),1.8);limb(x,[[0,6],[-4,20],[-6,30]],'#e8a030',2);limb(x,[[4,6],[2,20],[0,30]],'#e8a030',2)},
  head:(x,F)=>{x.save();x.translate(10,-12);limb(x,[[0,4],[6,-10],[12,-14]],'#c8d8f0',6);x.translate(12,-16);C(x,0,0,5.4,'#e0ecff',1.4);for(const s of[0,1])ln(x,'M-2-3C-8-'+(10+s*4)+' -14-'+(10+s*2)+' -18-'+(6+s*4),OL,2.4);for(const s of[0,1])ln(x,'M-2-3C-8-'+(10+s*4)+' -14-'+(10+s*2)+' -18-'+(6+s*4),'#ff9a30',1.2);
   C(x,1,-1,1.4,'#c02020');sh(x,'M3-2L20 0 3 2Z','#3a3a3a',1);sunDisk(x,0,-12,5);x.restore()}})},24);
 // ===== Guerreiros com cabeça de animal =====
 const jackal=(c,eyeC)=>(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-8 6C-10-4-6-10 0-10C6-10 10-6 12-2L22 2C22 6 16 8 8 8C0 10-6 10-8 6Z',lg(x,0,-10,0,10,c),1.6);for(const s of[-4,3])sh(x,'M'+(s-2)+' -8L'+(s-1)+' -24 '+(s+4)+' -8Z',c[1],1.4);C(x,4,-3,1.8,eyeC);ln(x,'M2-3l6-1','#e8b830',1);E(x,22,3,1.6,1.2,'#0a0a0a');sh(x,'M-10 2L-14 16-4 10Z','#e8b830',1);for(let i=0;i<3;i++)ln(x,'M-13 '+(6+i*3)+'l7-1',LAP,1.2);x.restore()};
 const kilt=(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+6)+' '+(hip+14)+' '+(-ww/2-4)+' '+(hip+12)+'Z','#f8f4e8',1.4);for(let i=0;i<4;i++)ln(x,'M'+(-ww/2+2+i*ww/4)+' '+(hip-4)+'l2 15','rgba(150,130,90,.5)',1);ln(x,'M'+(-ww/2-1)+' '+(hip-5)+'L'+(ww/2+1)+' '+(hip-5),'#e8b830',2.6);collar(x,0,top+1,sw/2-2)};
 const was=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 14L0-30',OL,3.6);ln(x,'M0 14L0-30','#e8b830',2);sh(x,'M0-30L6-34 8-30 2-28Z','#e8b830',1);ln(x,'M0 14l-3 3M0 14l3 3',OL,1.6);x.restore()};
 const khopesh=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 6L0-8',OL,4);ln(x,'M0 6L0-8','#7a5a3a',2.4);sh(x,'M0-8C2-18 2-22-2-28C6-30 12-24 10-16C8-12 4-10 2-8Z',lg(x,0,-30,0,-8,['#f0f0e0','#a8a890']),1.4);x.restore()};
 R('wepwawet',150,170,.52,(x,F)=>hum(x,F,{skin:['#c88a5a','#9a5e34','#5a3418'],leg:28,tor:28,sw:24,ww:18,arm:14,aw:5.6,hr:10,garb:kilt,head:jackal(['#e8e8ec','#a8a8b0','#5a5a64'],'#2a5ac8'),
  weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-24',OL,4);ln(x,'M0 8L0-24','#7a5a3a',2.4);C(x,0,-26,5,lg(x,0,-31,0,-21,['#f0f0e0','#a8a890']),1.4);x.restore()}}),22);
 R('anubita',150,170,.52,(x,F)=>hum(x,F,{skin:['#c88a5a','#9a5e34','#5a3418'],leg:28,tor:28,sw:24,ww:18,arm:14,aw:5.6,hr:10,garb:kilt,head:jackal(['#3a3a42','#1a1a20','#0a0a0e'],'#ffd040'),weapon:was}),22);
 R('vingador',160,180,.5,(x,F)=>hum(x,F,{skin:['#c88a5a','#9a5e34','#5a3418'],leg:32,tor:32,sw:30,ww:22,arm:16,aw:7,lw:8,hr:11,
  back:(x,F,top)=>{const fl=Math.sin(G_T()*2)*.25;wingsFeather(x,-2,top+8,44,['#e09a5a','#a85a2a','#4a2410'],fl,1)},
  garb:(x,top,hip,sw,ww)=>{kilt(x,top,hip,sw,ww);for(let r=0;r<3;r++)for(let c=0;c<3;c++)sh(x,'M'+(-ww/2+3+c*ww/3)+' '+(top+8+r*6)+'l3 4 3-4Z',[TURQ,'#e8b830'][(r+c)%2],.6)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);C(x,0,0,10,lg(x,0,-10,0,10,['#f0e8e0','#8a6a4a']),1.6);sh(x,'M-10 0C-10-8-4-12 2-12C8-12 10-6 10-2L-2 0Z','#3a2a2a',1);sh(x,'M6-4C14-4 16 0 12 6L8 2Z','#e8c040',1.2);
   E(x,3,-3,2.4,2,'#ffd040',1);C(x,3,-3,1,'#000');ln(x,'M3 0L2 8',OL,1.6);sh(x,'M-6-12L-6-22 6-22 6-12Z','#f8f4e8',1.2);sh(x,'M-4-22C-6-30 6-30 4-22Z','#c83a2a',1.2);x.restore()},weapon:khopesh}),26);
 // ===== Carneiro de Mendes =====
 const ram=(x,F,o)=>quad(x,F,{L:72,H:34,lh:20,stride:7,lw:6,body:o.body,leg:o.leg,legF:o.legF,foot:hooves,
  pat:(x,y0,L,H)=>{for(let r=0;r<3;r++)for(let c=0;c<6;c++)C(x,-L*.36+c*11+(r%2)*5,y0-H*.25-r*9,4.6,'rgba(255,255,255,.3)')},
  tail:(x,tx,ty)=>C(x,tx,ty+2,4.4,o.body[1],1.2),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);x.rotate(F.atk?.4:0);sh(x,'M-6-12C4-16 14-10 18-2C18 4 12 6 6 4C0 2-8-4-6-12Z',lg(x,0,-16,0,6,o.body),1.8);
   for(const s of[-1,1]){const d='M0-10C'+(s*8)+' -14 '+(s*16)+' -10 '+(s*22)+' -14C'+(s*26)+' -18 '+(s*30)+' -12 '+(s*34)+' -16';ln(x,d,OL,5);ln(x,d,o.horn||'#d8c8a0',3)}C(x,8,-6,1.8,'#2a1a08');E(x,17,0,1.4,1,'#5a4a3a');if(o.disk)sunDisk(x,2,-24,6,1);x.restore()}});
 R('carmendes',180,140,.5,(x,F)=>ram(x,F,{body:['#f0e8d8','#c8b8a0','#7a6a54'],leg:'#c8b8a0',legF:'#7a6a54',disk:1}),34);
 // ===== Gato Sagrado de Bastet =====
 R('gatob',160,120,.55,(x,F)=>quad(x,F,{L:60,H:22,lh:16,stride:8,lw:5,body:['#3a3a42','#1e1e24','#0a0a10'],belly:'#2a2a30',leg:'#1e1e24',legF:'#0a0a10',foot:(x,fx,fy)=>E(x,fx+1,fy,2.8,1.6,'#1e1e24',.8),
  pat:(x,y0,L,H)=>collar(x,L*.32,y0-H*.6,6),
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2.6)*4;const d='M'+tx+' '+ty+'C'+(tx-12)+' '+(ty-2)+' '+(tx-18)+' '+(ty-14+w)+' '+(tx-14)+' '+(ty-24+w);ln(x,d,OL,7);ln(x,d,'#1e1e24',4.6)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);catHead(x,F,['#4a4a52','#1e1e24','#0a0a10'],(x)=>{C(x,-4,-2,1.6,'none');x.beginPath();x.arc(-4,0,2,0,7);x.strokeStyle='#e8b830';x.lineWidth=1.4;x.stroke();sh(x,'M4-18L2-22 6-22Z','#e8b830',.8)});x.restore()}}),28);
 // ===== Leoa de Sekhmet =====
 R('leoasek',190,140,.5,(x,F)=>lionBody(x,F,{L:80,H:28,lh:22,body:['#f0b060','#c87a30','#7a4410'],leg:'#c87a30',legF:'#7a4410',
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);x.rotate(F.atk?.25:0);sh(x,'M-6-12C4-16 16-12 20-4C22 2 18 6 8 6C0 6-8 0-6-12Z',lg(x,0,-16,0,6,['#f8c070','#b06a20']),1.8);for(const s of[-2,6])sh(x,'M'+(s-3)+' -12l2-6 4 5Z','#b06a20',1);
   C(x,8,-6,2,'#ffcc20',1);C(x,8,-6,.9,'#000');E(x,20,-2,1.6,1.2,'#3a1a08');sunDisk(x,2,-22,7,1);if(F.atk){sh(x,'M10 2L20 1 18 6Z','#8a1a10',1);x.save();x.globalCompositeOperation='lighter';glow(x,28,2,14,'rgba(255,120,30,.8)');x.restore()}x.restore()}}),36);
 // ===== Vaca Celeste de Hator =====
 R('vacahat',200,150,.5,(x,F)=>quad(x,F,{L:90,H:40,lh:22,stride:7,lw:9,body:['#3a4a8a','#24306a','#121838'],belly:'#2a3a7a',leg:'#24306a',legF:'#121838',foot:hooves,
  pat:(x,y0,L,H)=>{const t=G_T()*2;for(let i=0;i<9;i++){const px=-L*.36+((i*23)%72),py=y0-H*.2-((i*13)%30);x.globalAlpha=.6+.4*Math.sin(t+i);sh(x,'M'+px+' '+(py-3)+'l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z','#fff8c0');x.globalAlpha=1}collar(x,L*.32,y0-H*.7,7)},
  tail:(x,tx,ty)=>{ln(x,'M'+tx+' '+ty+'C'+(tx-8)+' '+(ty+6)+' '+(tx-8)+' '+(ty+18)+' '+(tx-6)+' '+(ty+24),OL,3);sh(x,'M'+(tx-8)+' '+(ty+22)+'l2 8 4-8Z','#121838',1)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy+2);x.rotate(F.atk?.35:.1);sh(x,'M-6-14C4-18 18-14 24-6C28 0 28 6 24 8C14 10 2 8-4 4Z',lg(x,0,-18,0,8,['#4a5a9a','#1a2458']),1.8);E(x,24,2,5,5,'#8a9ad0',1.2);
   for(const s of[-1,1]){const d='M'+(4+s*2)+' -14C'+(-4+s*8)+' -22 '+(2+s*10)+' -32 '+(8+s*2)+' -34';ln(x,d,OL,4.6);ln(x,d,'#f0e8d0',2.8)}sunDisk(x,8,-30,6,1);C(x,10,-6,2,'#f0d040');x.restore()}}),44);
 // ===== Babuíno de Thot (com o disco lunar) =====
 R('babuino',160,170,.52,(x,F)=>{x.scale(1.3,1.3);const y=-F.bob;x.save();x.translate(0,0);
  legs2(x,F,-18+y,['#8a8a7a','#5a5a4a'],7,18);sh(x,'M-16 '+(-14+y)+'C-22 '+(-36+y)+' -10 '+(-50+y)+' 4 '+(-48+y)+'C14 '+(-46+y)+' 16 '+(-30+y)+' 12 '+(-14+y)+'Z',lg(x,0,-50+y,0,-14+y,['#b0b098','#7a7a64','#4a4a3a']),2);
  sh(x,'M-14 '+(-40+y)+'C-22 '+(-48+y)+' -18 '+(-60+y)+' -4 '+(-60+y)+'C6 '+(-60+y)+' 14 '+(-52+y)+' 10 '+(-42+y)+'Z','#c8c8b0',1.6);
  const ar=F.atk?-14:0;limb(x,[[10,-42+y],[20,-32+y+ar],[22,-22+y+ar]],'#8a8a7a',6);limb(x,[[-12,-40+y],[-18,-28+y],[-16,-18+y]],'#5a5a4a',6);
  x.save();x.translate(4,-54+y);C(x,0,0,9,'#a8a890',1.6);sh(x,'M0-2C8-4 16 0 16 6C12 10 4 8 0 6Z','#d88a8a',1.4);C(x,2,-3,1.4,'#c83a2a');C(x,7,-3,1.4,'#c83a2a');
  x.save();x.globalCompositeOperation='lighter';glow(x,0,-18,14,'rgba(200,230,255,.6)');x.restore();sh(x,'M-8-18A8 8 0 1 0 8-18A6 6 0 1 1-8-18Z','#e8f0ff',1.2);x.restore();
  if(F.atk){x.save();x.globalCompositeOperation='lighter';glow(x,24,-28+y,12,'rgba(200,230,255,.7)');x.restore()}x.restore()},20);
 // ===== Criosfinge de Amon =====
 R('criosfinge',190,150,.5,(x,F)=>lionBody(x,F,{L:86,H:30,lh:20,
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);x.scale(1.35,1.35);nemes(x,2,-4,9);x.rotate(F.atk?.3:0);sh(x,'M-6-12C4-16 14-10 18-2C18 4 12 6 6 4C0 2-8-4-6-12Z',lg(x,0,-16,0,6,['#f0d8a8','#a8804a']),1.8);
   const d='M0-10C-8-18-14-6-6-2C0 0 2-6-2-6';ln(x,d,OL,5.6);ln(x,d,'#e8b830',3.6);C(x,8,-6,1.8,'#2a1a08');E(x,17,0,1.4,1,'#5a4a3a');sh(x,'M-2-14C-4-26 2-28 4-14Z','#f0e8d0',1.2);x.restore()}}),38);
 // ===== Rãs de Heqet =====
 const frog=(x,F,dx,dy,s,ph)=>{x.save();x.translate(dx,dy);x.scale(s,s);const hop=F.walk?Math.max(0,Math.sin(F.ph+ph))*8:0,y=-hop;
  limb(x,[[-8,y-4],[-16,y-2],[-12,-1]],'#3a7a2a',4);E(x,0,y-8,12,8,lg(x,0,y-16,0,y,['#8ad05a','#4a9a2a','#24581a']),1.8);E(x,2,y-4,8,4,'#e8f0a0');for(const[a,b]of[[-6,-12],[2,-14],[-2,-8]])C(x,a,y+b,1.4,'#2a5a1a');
  for(const s2 of[2,9]){C(x,s2,y-15,3.4,'#8ad05a',1.2);C(x,s2,y-15,1.6,'#ffd040');E(x,s2,y-15,1.2,.6,'#000')}limb(x,[[8,y-4],[12,-1]],'#4a9a2a',3);if(F.atk)ln(x,'M10 '+(y-8)+'l14 -2','#e06a8a',2);x.restore()};
 R('heqet',170,110,.6,(x,F)=>{x.scale(1.6,1.6);for(let i=0;i<3;i++)E(x,-20+i*20,-3,14,3,'rgba(120,200,240,.35)');frog(x,F,-22,-4,.75,1.5);frog(x,F,20,-2,.8,3);frog(x,F,0,2,1,0)},28);
 // ===== Uraeus (a naja erguida, com o disco solar) =====
 R('wadjet',130,140,.55,(x,F)=>{const t=G_T()*2,sw=Math.sin(t)*2;sh(x,'M-30 0C-30-8-10-10 0-6C10-2 18-6 20-2L20 2Z','#c89a20',1.4);
  const d='M10-4C2-12 14-24 6-36C2-44 4-52 6-56';ln(x,d,OL,12);ln(x,d,'#e8b830',9);for(let i=0;i<5;i++)ln(x,'M'+(6+(i%2))+' '+(-10-i*9)+'l4 0',LAP,1.6);
  x.save();x.translate(6+sw,-62);sh(x,'M-14 10C-18-4-8-14 0-14C8-14 18-4 14 10C8 6-8 6-14 10Z',lg(x,0,-14,0,10,['#f8d060','#c89020']),1.6);sh(x,'M-8 6C-10-4-4-8 0-8C4-8 10-4 8 6Z',LAP,1);sh(x,'M-4 4C-4-2 4-2 4 4Z',TURQ,.8);
  sh(x,'M-4-14C-2-22 8-22 10-14C8-10 0-10-4-14Z','#e8b830',1.4);C(x,4,-16,1.4,'#c02020');sunDisk(x,2,-30,7);if(F.atk){x.save();x.globalCompositeOperation='lighter';glow(x,18,-16,14,'rgba(255,160,40,.8)');x.restore()}x.restore()},20);
 // ===== Ammit, a Devoradora (crocodilo, leão e hipopótamo) =====
 R('ammit',200,140,.5,(x,F)=>{const y0=-22-F.bob;
  quad(x,F,{L:86,H:34,lh:20,stride:8,lw:8,body:['#c88a6a','#9a5a40','#5a2a18'],belly:'#d8a888',leg:'#9a5a40',legF:'#5a2a18',foot:(x,fx,fy)=>E(x,fx+1,fy,4,2.2,'#5a2a18',.8),
   pat:(x,y0,L,H)=>{x.save();x.beginPath();x.ellipse(0,y0-H*.5,L/2-1,H/2-1,0,0,7);x.clip();sh(x,'M0 '+(y0-H)+'L'+(L/2)+' '+(y0-H)+' '+(L/2)+' '+y0+' 0 '+y0+'Z',lg(x,0,y0-H,0,y0,['#f0c060','#c88a30']));for(let i=0;i<8;i++)sh(x,'M'+(2+i*5)+' '+(y0-H*.9)+'l-3 -8 6 6Z','#a85a18',.8);x.restore()},
   tail:(x,tx,ty)=>ln(x,'M'+tx+' '+ty+'l-6 5',OL,3.4),
   head:(x,hx,hy,F)=>{x.save();x.translate(hx-6,hy-4);for(let i=0;i<10;i++){const a=-PI*.9+i*.22;sh(x,'M0 0L'+(Math.cos(a)*16)+' '+(Math.sin(a)*14)+'L'+(Math.cos(a+.2)*12)+' '+(Math.sin(a+.2)*11)+'Z',i%2?'#2a5ac8':'#e8b830',1)}
    const o=F.atk?.35:0;x.save();x.rotate(-o);sh(x,'M-4-8C8-12 30-8 40-4C42-1 40 1 36 1L-2 2Z',lg(x,0,-12,0,2,['#8aaa5a','#4a6a2a']),1.8);for(let i=0;i<5;i++)sh(x,'M'+(10+i*5)+' 1l1.4 3 1.4-3Z','#fff');x.restore();
    x.save();x.rotate(o*.6);sh(x,'M-2 2L36 1C38 4 34 7 26 7L-2 8Z',lg(x,0,1,0,8,['#6a8a3a','#3a5a22']),1.6);x.restore();C(x,6,-8,3,'#e8d040',1.2);E(x,6,-8,.7,2.4,'#000');x.restore()}})},40);
 // ===== Touro Ápis =====
 R('apis',200,150,.5,(x,F)=>quad(x,F,{L:90,H:40,lh:22,stride:7,lw:9,body:['#3a3a3e','#1e1e22','#0a0a0e'],belly:'#2a2a2e',leg:'#1e1e22',legF:'#0a0a0e',foot:hooves,
  pat:(x,y0,L,H)=>{sh(x,'M-10 '+(y0-H*.98)+'C-2 '+(y0-H*1.06)+' 10 '+(y0-H*1.0)+' 16 '+(y0-H*.9)+'L10 '+(y0-H*.7)+'C2 '+(y0-H*.8)+' -6 '+(y0-H*.8)+' -10 '+(y0-H*.98)+'Z','#e8e8ec',1);E(x,-L*.2,y0-H*.5,8,5,'#f0f0f4',1);
   sh(x,'M-30 '+(y0-H*.9)+'L-20 '+(y0-H*.9)+' -18 '+(y0-H*.3)+' -32 '+(y0-H*.3)+'Z','#c83a2a',1);for(let i=0;i<3;i++)ln(x,'M-30 '+(y0-H*(.8-i*.18))+'l10 0','#e8b830',1.4)},
  tail:(x,tx,ty)=>{ln(x,'M'+tx+' '+ty+'C'+(tx-8)+' '+(ty+6)+' '+(tx-8)+' '+(ty+18)+' '+(tx-6)+' '+(ty+24),OL,3);sh(x,'M'+(tx-8)+' '+(ty+22)+'l2 8 4-8Z','#0a0a0e',1)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy+2);x.rotate(F.atk?.4:.1);sh(x,'M-6-14C4-18 18-14 24-6C28 0 28 6 24 8C14 10 2 8-4 4Z',lg(x,0,-18,0,8,['#4a4a4e','#141418']),1.8);sh(x,'M8-12L14-12 11-6Z','#f4f4f8',.8);E(x,24,2,4.6,4.6,'#5a5a60',1.2);
   for(const s of[-1,1]){const d='M'+(4+s*2)+' -14C'+(-2+s*8)+' -18 '+(2+s*12)+' -24 '+(6+s*10)+' -28';ln(x,d,OL,4.6);ln(x,d,'#f0e8d0',2.8)}sunDisk(x,6,-26,6,1);C(x,12,-6,2,'#f0d040');x.restore()}}),44);
 // ===== Múmia =====
 R('mumia',140,170,.52,(x,F)=>{const ws=F.walk?F.ph:0;hum(x,{...F,atk:F.atk||0},{skin:['#e8dcc0','#c0b090','#7a6a4a'],leg:28,tor:28,sw:24,ww:18,arm:15,aw:6,hr:9,lw:7,
  garb:(x,top,hip,sw,ww)=>{for(let i=0;i<7;i++)ln(x,'M'+(-sw/2)+' '+(top+4+i*4.6)+'L'+(sw/2)+' '+(top+2+i*4.6+((i%2)*3)),'rgba(110,90,50,.45)',1.4);sh(x,'M'+(ww/2-2)+' '+(hip-2)+'l6 10 2-2-4-9Z','#d8ccb0',1)},
  head:(x,hx,hy,F)=>{C(x,hx,hy,9,lg(x,0,hy-9,0,hy+9,['#f0e4c8','#a89878']),1.6);for(let i=0;i<4;i++)ln(x,'M-9 '+(hy-6+i*4)+'L9 '+(hy-4+i*4-(i%2)*2),'rgba(110,90,50,.5)',1.2);sh(x,'M-5 '+(hy-3)+'L7 '+(hy-3)+' 7 '+(hy+1)+'-5 '+(hy+1)+'Z','#1a1208');
   glow(x,hx+3,hy-1,6,'rgba(120,255,160,.9)');C(x,hx-1,hy-1,1.2,'#a0ffc0');C(x,hx+4,hy-1,1.2,'#a0ffc0')}});
  const t=G_T()*2;x.save();x.globalAlpha=.5;ln(x,'M-12-20q-6 6-4 14M10-60q8 4 10 12','#e8dcc0',2);x.restore()},22);
 // ===== Petsuchos (o crocodilo sagrado de Sobek, com joias) =====
 R('petsuchos',210,120,.5,(x,F)=>croc(x,F,{body:['#8aaa5a','#4a6a2a','#22381a'],
  pat:(x,y0,L,H)=>{collar(x,L*.36,y0-H*.7,6)},
  headX:(x,F)=>{C(x,2,-2,2.6,'none');x.beginPath();x.arc(2,0,3,0,7);x.strokeStyle='#e8b830';x.lineWidth=1.6;x.stroke();sh(x,'M0-12C2-20 10-20 12-12Z','#e8b830',1.2);C(x,6,-16,2,LAP,.8)}}),44);
}

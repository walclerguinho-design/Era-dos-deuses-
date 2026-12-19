// ================= Arte nova: criaturas nórdicas (27) =================
{const {sh,ln,lg,rg,eye,OL,E,C,limb,glow,quad,serp,bird,wingShape,legs2,R,G_T,hum,wingsFeather,horseHead,hooves,SKIN}=ART2,PI=Math.PI;
 // ---------- cavalos ----------
 const horse=(x,F,o)=>quad(x,F,{L:o.L||74,H:o.H||30,lh:o.lh||30,stride:10,lw:o.lw||6,legX:o.legX,body:o.body,belly:o.belly,leg:o.leg,legF:o.legF,foot:o.foot||hooves,pat:o.pat,
  tail:(x,tx,ty)=>{for(let i=0;i<4;i++)ln(x,'M'+tx+' '+(ty+i)+'C'+(tx-14)+' '+(ty+4+i)+' '+(tx-16)+' '+(ty+18+i*2)+' '+(tx-20)+' '+(ty+26+i*2),i%2?o.mane[0]:o.mane[1],2.8)},
  head:(x,hx,hy,F)=>{horseHead(x,hx,hy,F,o.head||o.body,o.mane[0]);if(o.extraHead)o.extraHead(x,hx,hy,F)}});
 // ---------- canídeos (Fenrir, Garmr) ----------
 const wolf=(x,F,o)=>quad(x,F,{L:o.L||84,H:o.H||32,lh:o.lh||24,stride:10,lw:o.lw||8,body:o.body,belly:o.belly,leg:o.leg,legF:o.legF,
  foot:(x,fx,fy)=>{for(let i=0;i<3;i++)ln(x,'M'+fx+' '+fy+'l'+(2+i*1.6)+' 1','#e8e0d0',1.2)},pat:o.pat,
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*4:Math.sin(G_T()*2)*2;sh(x,'M'+tx+' '+(ty-2)+'C'+(tx-16)+' '+(ty-2)+' '+(tx-28)+' '+(ty+8+w)+' '+(tx-34)+' '+(ty+18+w)+'C'+(tx-22)+' '+(ty+16+w)+' '+(tx-10)+' '+(ty+10)+' '+tx+' '+(ty+6)+'Z',o.body[1],1.6)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);x.rotate(F.atk?.25:(o.howl?-.2:0));limb(x,[[-10,8],[0,-4]],o.body[1],14);for(let i=0;i<4;i++)sh(x,'M'+(-10+i*3)+' '+(-6+i*3)+'l-9 -2 5 7Z',o.body[1],1);
   sh(x,'M-8-14C4-18 18-14 24-6L30 0C26 6 10 6 0 4C-8 2-12-8-8-14Z',lg(x,0,-16,0,6,o.head||o.body),1.8);sh(x,'M-4-14L-6-26 4-16Z',o.body[1],1.4);sh(x,'M2-14L2-25 9-15Z',o.body[1],1.4);
   if(F.atk)sh(x,'M10 2L30 0 26 9 10 6Z','#8a1a10',1.2);for(let i=0;i<4;i++)sh(x,'M'+(14+i*3.4)+' 1l1.2 3.4 1.2-3.4Z','#fff');E(x,29,-2,2.4,2,'#0c0a08');
   glow(x,8,-8,8,o.eyeG||'rgba(255,200,40,.9)');C(x,8,-8,2.2,o.eye||'#ffd040');C(x,8.4,-8,.9,'#000');if(o.headX)o.headX(x,F);x.restore()}});
 // ---------- javalis ----------
 const boar=(x,F,o)=>quad(x,F,{L:o.L||76,H:o.H||36,lh:o.lh||14,stride:7,lw:7,body:o.body,leg:o.leg,legF:o.legF,foot:hooves,
  pat:(x,y0,L,H)=>{for(let i=0;i<10;i++)sh(x,'M'+(-L*.3+i*6)+' '+(y0-H*.92)+'l-2 -8 5 7Z',o.bristle,1);if(o.pat)o.pat(x,y0,L,H)},
  tail:(x,tx,ty)=>ln(x,'M'+tx+' '+ty+'c-4 0-4 6 0 6',OL,2),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-2,hy+2);x.rotate(F.atk?.35:.1);sh(x,'M-8-14C4-18 20-10 28 0L29 8C18 12 2 12-8 8Z',lg(x,0,-16,0,10,o.head||o.body),1.8);E(x,29,4,3,5,o.snout||'#c89a8a',1.2);
   ln(x,'M16 6C20 2 22-4 20-8',OL,4);ln(x,'M16 6C20 2 22-4 20-8','#f8f0e0',2.4);C(x,10,-6,2,o.eye||'#120c08');sh(x,'M-2-14L-6-24 4-16Z',o.body[1],1.4);if(o.headX)o.headX(x,F);x.restore()}});
 // ---------- guerreiro nórdico ----------
 const warrior=(x,F,o)=>hum(x,F,{skin:o.skin||SKIN,body:o.body,legC:o.legC||['#5a4a3a','#3a2e22'],leg:o.leg||32,tor:o.tor||32,sw:o.sw||30,ww:o.ww||22,arm:o.arm||16,aw:o.aw||7,lw:o.lw||8,hr:o.hr||10,back:o.back,
  garb:(x,top,hip,sw,ww,F)=>{sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+4)+' '+(hip+12)+' '+(-ww/2-4)+' '+(hip+12)+'Z',o.skirt||'#6a5a4a',1.4);ln(x,'M'+(-ww/2-1)+' '+(hip-5)+'L'+(ww/2+1)+' '+(hip-5),'#4a3018',2.6);C(x,0,hip-5,2,'#d8b040',1);
   if(o.mail)for(let r=0;r<4;r++)for(let c=0;c<4;c++)ln(x,'M'+(-ww/2+2+c*ww/4)+' '+(top+8+r*6)+'a2 2 0 0 0 4 0','rgba(255,255,255,.3)',.9);if(o.garb)o.garb(x,top,hip,sw,ww,F);
   if(o.shield){const t=top+6;x.save();x.translate(-sw/2+2,t+12);C(x,0,0,o.shR||13,lg(x,0,-13,0,13,o.shield),2);ln(x,'M-12 0L12 0M0-12L0 12','rgba(0,0,0,.25)',1.4);C(x,0,0,3.2,'#c0c0c8',1.2);if(o.rune)o.rune(x);x.restore()}},
  head:o.head,weapon:o.weapon,weaponBehind:o.weaponBehind});
 const helmet=(x,hx,hy,col,opts)=>{sh(x,'M-11 '+(hy+1)+'C-12 '+(hy-12)+' -6 '+(hy-15)+' 0 '+(hy-15)+'C6 '+(hy-15)+' 12 '+(hy-12)+' 11 '+(hy+1)+'Z',lg(x,0,hy-15,0,hy+1,col),1.6);ln(x,'M-11 '+(hy-1)+'L11 '+(hy-1),'#5a5a64',2.4);ln(x,'M3 '+(hy-1)+'L3 '+(hy+6),'#7a7a84',2.6);
  if(opts&&opts.wings)for(const s of[-1,1]){x.save();x.translate(s*10,hy-8);x.scale(s,1);sh(x,'M0 0C6-6 10-14 8-20C4-14 2-10-2-6Z','#f4f4f8',1.2);ln(x,'M2-4l4-8','rgba(0,0,0,.2)',1);x.restore()}};
 const face=(x,hx,hy,o)=>{C(x,hx,hy,10,lg(x,0,hy-10,0,hy+10,o.skin||SKIN),1.6);if(o.beard)sh(x,'M-9 '+(hy+1)+'C-9 '+(hy+16)+' 9 '+(hy+16)+' 9 '+(hy+1)+'C5 '+(hy+6)+' -5 '+(hy+6)+' -9 '+(hy+1)+'Z',o.beard,1.2);
  C(x,hx+4,hy-1,1.3,o.eye||'#1a2a4a');C(x,hx-2,hy-1,1.3,o.eye||'#1a2a4a');if(o.hair)sh(x,'M-10 '+(hy-1)+'C-12 '+(hy-12)+' 8 '+(hy-14)+' 10 '+(hy-2)+'C6 '+(hy-6)+' -4 '+(hy-6)+' -10 '+(hy-1)+'Z',o.hair,1.2)};
 const axe=(col)=>(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 8L0-30',OL,4.4);ln(x,'M0 8L0-30','#6a4a2a',2.6);sh(x,'M0-30C10-34 14-24 12-16C8-20 4-20 0-18Z',lg(x,0,-34,0,-16,col||['#e0e0e8','#8a8a96']),1.6);x.restore()};
 const hammer=(x,hx,hy,a,F)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 6L0-20',OL,4.4);ln(x,'M0 6L0-20','#6a4a2a',2.6);sh(x,'M-10-28L10-28 10-18-10-18Z',lg(x,0,-28,0,-18,['#d0d4dc','#6a6e78']),1.6);for(let i=0;i<3;i++)ln(x,'M'+(-6+i*6)+' -26l0 6','rgba(0,0,0,.25)',1);
  if(F.atk){x.globalCompositeOperation='lighter';glow(x,0,-23,16,'rgba(140,200,255,.7)');x.globalCompositeOperation='source-over';ln(x,'M-10-30l-5-6 3 0-5-7','#e8f6ff',1.4)}x.restore()};
 const sword=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 6L0-30',OL,4.6);ln(x,'M0 6L0-30',lg(x,0,-30,0,6,['#ffffff','#a0a4b0']),2.6);ln(x,'M-5 4L5 4',OL,3);ln(x,'M-5 4L5 4','#c8a040',1.8);x.restore()};
 const spear=(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 14L0-36',OL,3.6);ln(x,'M0 14L0-36','#7a5a3a',2);sh(x,'M0-46L3-36 0-34-3-36Z','#e0e4ec',1.2);x.restore()};

 // ===== Corvos Huginn e Muninn =====
 const raven=(x,F,ph,s,dx,dy,eyeC)=>{x.save();x.translate(dx,dy);x.scale(s,s);bird(x,{...F,ph:F.ph+ph},{alt:60,hover:2.2+ph,
  wing:(x,far)=>wingShape(x,far,['#3a3a4a','#1e1e2a','#0a0a12'],42,15,(x,l,w)=>{for(let i=1;i<5;i++)ln(x,'M'+l*(.25+i*.15)+' '+(-w*(.3+i*.17))+'l2 7','rgba(120,140,200,.35)',1.2)}),
  tail:(x)=>sh(x,'M-12-4L-30-10-28 4-12 0Z','#1a1a24',1.2),
  body:(x)=>sh(x,'M-14-4C-10-13 4-14 11-9C16-4 13 5 4 7C-5 8-14 4-14-4Z',lg(x,0,-14,0,8,['#3a3a4c','#14141e']),1.8),
  head:(x,F)=>{x.save();x.translate(12,-10);C(x,0,0,6.6,'#24242e',1.6);C(x,2,-1.4,1.4,eyeC);sh(x,'M4-3C10-3 14 0 12 3L5 2Z','#2a2a30',1.2);if(F.atk)ln(x,'M6 2l6 1','#c03020',1.2);x.restore()}});x.restore()};
 R('corvo',170,160,.52,(x,F)=>{raven(x,F,1.4,.85,-20,8,'#c8d8ff');raven(x,F,0,1,16,-4,'#ffe080')},20);
 // ===== Sleipnir: oito patas =====
 R('sleipnir',190,160,.5,(x,F)=>horse(x,F,{L:84,H:32,lh:32,legX:[-34,-22,18,30],body:['#d8dce4','#a0a6b2','#5a606c'],belly:'#e8ecf2',leg:'#a0a6b2',legF:'#6a707c',mane:['#f0f2f8','#9aa0ac'],
  pat:(x,y0)=>{for(const[a,b]of[[-20,-14],[-6,-18],[8,-14],[-12,-8],[4,-8]])E(x,a,y0+b,3,2,'rgba(80,90,110,.3)')},
  extraHead:(x,hx,hy,F)=>{x.save();x.translate(hx+6,hy-28);ln(x,'M-2 0l-6-6M4-2l2-8','rgba(0,0,0,0)',0);x.restore()}}),38);
 // ===== Valquíria (alada, lança e escudo) =====
 R('valquiria',170,190,.5,(x,F)=>{x.translate(0,-26-Math.sin(G_T()*2)*3);const fl=F.walk?Math.sin(F.ph):Math.sin(G_T()*2.4)*.5;
  warrior(x,F,{body:['#d8dce4','#8a909c','#4a505c'],skirt:'#2a4a8a',mail:1,shield:['#e8c860','#a8782a'],shR:11,sw:24,ww:18,leg:28,tor:28,aw:5.6,lw:6,
   back:(x,F,top)=>{wingsFeather(x,-2,top+8,52,['#ffffff','#e0e6f0','#a8b4c8'],fl,1);wingsFeather(x,4,top+8,56,['#ffffff','#f0f4ff','#c0cce0'],-fl,0)},
   head:(x,hx,hy)=>{sh(x,'M-10 '+(hy)+'C-14 '+(hy+12)+' -12 '+(hy+22)+' -6 '+(hy+26)+'L-2 '+(hy+4)+'Z','#f0d060',1.2);face(x,hx,hy,{eye:'#2a5aa0'});helmet(x,hx,hy,['#e8ecf4','#8a909c'],{wings:1})},
   weapon:spear})},24);
 // ===== Bodes de Thor (Tanngrisnir e Tanngnjóstr) =====
 const goat=(x,F,s,dx,dy,c)=>{x.save();x.translate(dx,dy);x.scale(s,s);quad(x,F,{L:56,H:26,lh:20,stride:7,lw:4.6,body:c,belly:'#e8e4dc',leg:c[1],legF:c[2],foot:hooves,
  pat:(x,y0,L,H)=>{for(let i=0;i<6;i++)ln(x,'M'+(-L*.3+i*7)+' '+(y0-H*.1)+'l-1 6',c[1],1.6)},tail:(x,tx,ty)=>sh(x,'M'+tx+' '+ty+'l-5-4 1 6Z',c[0],1),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);x.rotate(F.atk?.5:0);limb(x,[[-4,6],[2,-8]],c[1],9);x.translate(2,-10);sh(x,'M-4-8C4-10 12-6 16 0C14 4 6 4 0 2C-4 0-6-4-4-8Z',lg(x,0,-10,0,4,c),1.6);
   ln(x,'M0-8C-6-16-12-14-12-6C-12 0-8 0-8-4',OL,5);ln(x,'M0-8C-6-16-12-14-12-6C-12 0-8 0-8-4','#d8cca8',3);sh(x,'M8 2L10 10 6 4Z',c[0],1);C(x,6,-4,1.6,'#d8a020');E(x,6,-4,.4,1.4,'#000');x.restore()}});x.restore()};
 R('bode',170,120,.52,(x,F)=>{goat(x,{...F,leg:F.leg2,leg2:F.leg},.82,-26,-8,['#8a8a8a','#5a5a5a','#2a2a2a']);goat(x,F,1,14,0,['#d8d4cc','#a09a90','#5a564e'])},30);
 // ===== Mökkurkálfi: gigante de barro com coração de égua =====
 R('gmontanha',170,180,.5,(x,F)=>hum(x,F,{skin:['#b8865a','#8a5a34','#4a2e18'],leg:34,tor:40,sw:44,ww:34,arm:18,aw:11,lw:12,hr:13,bobK:.6,
  garb:(x,top,hip)=>{for(const d of['M-14 '+(top+8)+'l6 8-4 6','M10 '+(top+12)+'l-4 10 6 6','M-6 '+(hip-10)+'l8-6 6 4'])ln(x,d,'#3a2210',1.8);C(x,-4,top+16,5,'#a83a2a',1.4);glow(x,-4,top+16,9,'rgba(255,80,60,.4)');for(let i=0;i<3;i++)E(x,-14+i*12,hip-2,4,2,'#5a8a3a',.8)},
  head:(x,hx,hy,F)=>{sh(x,'M-13 '+(hy+8)+'C-14 '+(hy-8)+' -8 '+(hy-14)+' 0 '+(hy-14)+'C8 '+(hy-14)+' 14 '+(hy-8)+' 13 '+(hy+8)+'Z',lg(x,0,hy-14,0,hy+8,['#c8966a','#8a5a34']),1.8);E(x,hx-4,hy-2,2.4,1.8,'#2a1a0a');E(x,hx+5,hy-2,2.4,1.8,'#2a1a0a');ln(x,'M-5 '+(hy+5)+'l10 0',OL,1.6);for(let i=0;i<3;i++)E(x,-8+i*8,hy-13,3,1.6,'#5a8a3a',.6)},
  weapon:(x,hx,hy,a,F)=>{if(F.atk)C(x,hx,hy-4,7,'#8a5a34',1.4)}}),34);
 // ===== Guardião de Bilskírnir (salão de Thor) =====
 R('guardbil',160,190,.5,(x,F)=>warrior(x,F,{body:['#a8acb8','#6a6e7a','#3a3e48'],mail:1,skirt:'#8a2a1e',shield:['#c83a2a','#7a1a10'],sw:32,ww:24,aw:8,lw:9,
  rune:(x)=>ln(x,'M-5-6L5 6M5-6L-5 6','#f0d060',1.6),
  head:(x,hx,hy)=>{face(x,hx,hy,{beard:'#c86a2a'});helmet(x,hx,hy,['#c8ccd4','#6a6e7a'])},weapon:hammer}),28);
 // ===== Jörmungandr: a Serpente do Mundo =====
 R('jormun',230,160,.5,(x,F)=>{const t=G_T()*2;for(let i=0;i<4;i++){E(x,-70+i*46,-4,18,4,'rgba(120,190,230,.45)');sh(x,'M'+(-82+i*46)+' -4q6-8 12 0','rgba(255,255,255,.6)',0)}
  serp(x,F,{len:180,th:32,amp:9,lift:34,n:26,body:['#4a8aa0','#24586e','#0e2a3a'],belly:'rgba(180,220,200,.5)',
  pat:(x,px,py,r,i)=>{if(i%2===0)sh(x,'M'+(px-3)+' '+(py-r*.46)+'l3-8 3 8Z','#1a3a4a',1);ln(x,'M'+(px-r*.3)+' '+(py-r*.1)+'q'+r*.3+' '+r*.2+' '+r*.6+' 0','rgba(160,230,255,.35)',1.2)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);for(let i=0;i<4;i++)sh(x,'M'+(-10+i*5)+' -12l-2-10 6 8Z','#1a3a4a',1);
   sh(x,'M-14-12C0-18 20-12 30-4C32 2 24 10 6 10C-8 10-16 2-14-12Z',lg(x,0,-16,0,10,['#5a9ab0','#1a4a5e']),2);const o=F.atk?10:3;sh(x,'M4 4C12 '+(4+o)+' 26 '+(4+o)+' 32 2C24 7 12 7 4 4Z','#5a0a10',1.4);for(let i=0;i<5;i++)sh(x,'M'+(8+i*4)+' 4l1.4 4 1.4-4Z','#fff');
   glow(x,10,-6,8,'rgba(120,255,200,.8)');C(x,10,-6,2.8,'#a0ffd0',1);E(x,10,-6,.8,2.4,'#000');x.restore()}})},54);
 // ===== Svaðilfari: o garanhão que carregava pedras =====
 R('svadil',200,160,.5,(x,F)=>{x.save();x.translate(-62,-6);sh(x,'M-18-14L18-14 20 0-20 0Z',lg(x,0,-14,0,0,['#a8a49a','#6a665e']),1.6);sh(x,'M-14-26L4-26 8-14-16-14Z',lg(x,0,-26,0,-14,['#9a968c','#5a564e']),1.4);x.restore();ln(x,'M-46-18L-20-34',OL,3);ln(x,'M-46-18L-20-34','#6a4a2a',1.6);
  horse(x,F,{L:84,H:36,lh:30,lw:7.6,body:['#5a4030','#3a2618','#1e120a'],belly:'#4a3424',leg:'#3a2618',legF:'#24160c',mane:['#2a1a10','#140c06'],
   pat:(x,y0)=>{ln(x,'M-10 '+(y0-34)+'L-12 '+(y0-2)+'M16 '+(y0-34)+'L18 '+(y0-2),'#8a6a3a',2.6)}})},40);
 // ===== Fenrir (com o resto da corrente Gleipnir) =====
 R('lobo',190,150,.52,(x,F)=>{wolf(x,F,{L:90,H:36,lh:26,lw:9,body:['#6a6e74','#3a3e44','#1a1c20'],belly:'#8a8e94',leg:'#3a3e44',legF:'#24262a',eye:'#ffe060',
  pat:(x,y0,L,H)=>{for(let i=0;i<8;i++)ln(x,'M'+(-L*.36+i*9)+' '+(y0-H*.9)+'l-3-6','#24262a',1.6)},
  headX:(x,F)=>{for(let i=0;i<4;i++){E(x,-6-i*7,6+i*2,3.4,2.2,'none');x.strokeStyle='#c8c0a0';x.lineWidth=1.6;x.beginPath();x.ellipse(-6-i*7,6+i*2,3.4,2.2,.3,0,7);x.stroke()}}})},40);
 // ===== Gatos de Freya (com arreio da carruagem) =====
 const cat=(x,F,s,dx,dy,c)=>{x.save();x.translate(dx,dy);x.scale(s,s);quad(x,F,{L:56,H:22,lh:14,stride:8,lw:5,body:c,belly:'#f0ece4',leg:c[1],legF:c[2],
  foot:(x,fx,fy)=>E(x,fx+1,fy,2.8,1.6,c[1],.8),
  pat:(x,y0,L,H)=>{for(let i=0;i<5;i++)ln(x,'M'+(-L*.3+i*8)+' '+(y0-H*.98)+'l-2 8','rgba(40,30,20,.45)',2);ln(x,'M'+(L*.32)+' '+(y0-H*.9)+'L'+(L*.3)+' '+(y0-H*.1),'#c83a2a',2.4)},
  tail:(x,tx,ty,F)=>{const w=F.walk?F.leg*5:Math.sin(G_T()*2.6)*4;ln(x,'M'+tx+' '+ty+'C'+(tx-12)+' '+(ty-2)+' '+(tx-18)+' '+(ty-14+w)+' '+(tx-14)+' '+(ty-24+w),OL,7);ln(x,'M'+tx+' '+ty+'C'+(tx-12)+' '+(ty-2)+' '+(tx-18)+' '+(ty-14+w)+' '+(tx-14)+' '+(ty-24+w),c[1],4.6)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy-2);C(x,4,-4,10,lg(x,0,-14,0,6,c),1.6);for(const s2 of[-2,8])sh(x,'M'+(s2-3)+' -10l1-9 5 7Z',c[1],1.2);sh(x,'M'+(5)+' -19l0-4','rgba(0,0,0,0)',0);
   for(const s2 of[1,8]){C(x,s2,-5,2,'#9ad040');E(x,s2,-5,.5,1.6,'#000')}sh(x,'M4-1l2 0-1 1.4Z','#e8908a');if(F.atk)sh(x,'M2 2L8 2 5 6Z','#8a1a10',.8);ln(x,'M8 0l7-1M8 1l7 2','#fff',.6);x.restore()}});x.restore()};
 R('gato',170,120,.52,(x,F)=>{cat(x,{...F,leg:F.leg2,leg2:F.leg},.85,-24,-8,['#b8b0a0','#7a7060','#4a4030']);cat(x,F,1,16,0,['#d8a060','#a86a30','#6a4018'])},30);
 // ===== Hildisvíni: o javali de batalha de Freya =====
 R('javali',170,120,.52,(x,F)=>boar(x,F,{body:['#8a5a3a','#5a3420','#2a180c'],bristle:'#3a2010',leg:'#4a2a18',legF:'#2a180c',
  headX:(x)=>{sh(x,'M-6-12C0-20 12-18 16-10L10-8C6-14 0-14-4-10Z',lg(x,0,-20,0,-8,['#e0e4ec','#8a8e98']),1.2);C(x,6,-15,1.6,'#d8b040',.8)}}),34);
 // ===== Falcão de Freya =====
 const falcon=(cols,bel)=>(x,F)=>bird(x,F,{alt:66,s:1.05,hover:1.4,
  wing:(x,far)=>wingShape(x,far,cols,56,16,(x,l,w)=>{for(let i=1;i<6;i++)ln(x,'M'+l*(.2+i*.13)+' '+(-w*(.15+i*.17))+'l'+(l*.05)+' '+w*.5,'rgba(0,0,0,.3)',1.4)}),
  tail:(x)=>{sh(x,'M-14-4L-36 0-36-8-14-8Z',cols[1],1.4);for(let i=1;i<3;i++)ln(x,'M'+(-16-i*7)+' -8l0 7','rgba(0,0,0,.4)',1.6)},
  body:(x)=>{sh(x,'M-16-4C-12-14 6-16 14-10C20-4 16 6 6 8C-6 10-16 6-16-4Z',lg(x,0,-16,0,10,[bel,cols[1]]),2);for(let i=0;i<4;i++)ln(x,'M'+(-6+i*4)+' 0l1 3','rgba(60,40,20,.5)',1.2)},
  head:(x,F)=>{x.save();x.translate(16,-12);sh(x,'M-7 4C-9-6-2-11 5-10C11-9 13-3 11 4C6 7-3 7-7 4Z',cols[1],1.8);sh(x,'M2 0C2 4 0 6-2 6','rgba(0,0,0,0)',0);ln(x,'M3-2C3 2 2 4 0 6',OL,2.4);C(x,5,-4,2.4,'#ffd020',1);C(x,5.3,-4,1.1,'#000');
   sh(x,'M9-5C15-5 17 0 14 4L11 1Z','#e8c040',1.2);if(F.atk)ln(x,'M11 3l4 2','#c03020',1.4);x.restore()}});
 R('falcao',180,160,.52,falcon(['#a8805a','#6a4a2c','#3a2614'],'#f0e0c0'),24);
 R('falcfrigg',180,160,.52,(x,F)=>{glow(x,0,-72,40,'rgba(200,220,255,.2)');falcon(['#b0b8c8','#6a7488','#343a48'],'#f0f2f8')(x,F)},24);
 // ===== Gulltoppr: o cavalo de crina de ouro de Heimdall =====
 R('gulltop',190,160,.5,(x,F)=>horse(x,F,{body:['#ffffff','#e0e2e8','#a0a4b0'],belly:'#f8f8fc',leg:'#e0e2e8',legF:'#a0a4b0',mane:['#ffd84a','#e0a020'],foot:(x,fx,fy)=>E(x,fx+1,fy,3.2,1.8,'#e0b030',.8),
  pat:(x,y0)=>{ln(x,'M14 '+(y0-28)+'L18 '+(y0-4),'#8a2a7a',3);ln(x,'M14 '+(y0-28)+'L18 '+(y0-4),'#e8c040',1)}}),36);
 // ===== Guardião de Glitnir (salão de ouro e prata de Forseti, com o machado de ouro) =====
 R('glitnir',160,190,.5,(x,F)=>warrior(x,F,{body:['#f0f2f6','#b0b4c0','#6a6e7a'],mail:1,skirt:'#e0b040',shield:['#fff0a0','#d0a030'],sw:30,ww:22,
  rune:(x)=>{ln(x,'M-6 2L6 2M0-6L0 6','#8a6a10',1.4);ln(x,'M-6-2l3 4 3-4','#8a6a10',1)},
  head:(x,hx,hy)=>{face(x,hx,hy,{beard:'#e8dcc0'});helmet(x,hx,hy,['#fff4c0','#c89a30'])},weapon:axe(['#fff4a0','#d0a020'])}),28);
 // ===== Gigante de Gelo (Hrímþurs) =====
 R('ggelo',170,180,.5,(x,F)=>hum(x,F,{skin:['#d8f0ff','#9ac8e8','#5a88b0'],leg:34,tor:38,sw:42,ww:30,arm:18,aw:10,lw:12,hr:13,bobK:.8,
  garb:(x,top,hip,sw,ww)=>{sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+4)+' '+(hip+12)+' '+(-ww/2-4)+' '+(hip+12)+'Z','#e8e4dc',1.4);for(let i=0;i<5;i++)sh(x,'M'+(-ww/2+i*ww/4)+' '+(hip+12)+'l2 6 2-6Z','#fff',.6);
   for(const[a,b]of[[-14,top+2],[14,top+2]])sh(x,'M'+(a-4)+' '+b+'L'+a+' '+(b-10)+' '+(a+4)+' '+b+'Z','#f0faff',1.2)},
  head:(x,hx,hy)=>{C(x,hx,hy,13,lg(x,0,hy-13,0,hy+13,['#e8f8ff','#8ab8d8']),1.8);sh(x,'M-12 '+(hy+2)+'C-12 '+(hy+20)+' 12 '+(hy+20)+' 12 '+(hy+2)+'C6 '+(hy+8)+' -6 '+(hy+8)+' -12 '+(hy+2)+'Z','#f8fcff',1.2);for(let i=0;i<4;i++)sh(x,'M'+(-8+i*5)+' '+(hy+14)+'l1.6 6 1.6-6Z','#e0f4ff',.6);
   glow(x,hx,hy-2,10,'rgba(120,220,255,.6)');E(x,hx-4,hy-2,2.4,1.6,'#e8ffff');E(x,hx+5,hy-2,2.4,1.6,'#e8ffff');ln(x,'M-8 '+(hy-8)+'L8 '+(hy-8),'#5a88b0',2)},
  weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);sh(x,'M-3 6L3 6 7-34 0-42-7-34Z',lg(x,-7,0,7,0,['#ffffff','#a8d8f0','#5a9ac0']),1.6);ln(x,'M0 0L0-36','rgba(255,255,255,.7)',1.2);x.restore()}}),34);
 // ===== Ave Marinha de Nóatún (gaivota de Njord) =====
 R('avenoa',170,150,.52,(x,F)=>bird(x,F,{alt:62,hover:1.6,
  wing:(x,far)=>wingShape(x,far,['#f4f6f8','#c8ccd4','#3a3e48'],56,13,(x,l,w)=>sh(x,'M'+l*.78+' '+(-w*1.12)+'L'+l+' '+(-w*1.15)+' '+l*.92+' '+(-w*.6)+'Z','#1e2028')),
  tail:(x)=>sh(x,'M-12-4L-28-8-28 0-12 0Z','#f0f2f4',1.2),
  body:(x)=>sh(x,'M-16-4C-12-13 6-14 13-9C18-4 14 5 4 7C-6 8-16 4-16-4Z',lg(x,0,-14,0,8,['#ffffff','#d8dce4']),1.8),
  head:(x,F)=>{x.save();x.translate(14,-10);C(x,0,0,6.6,'#ffffff',1.6);C(x,2,-1.4,1.3,'#1a1a1a');sh(x,'M5-2L14 0 5 2Z','#f0c030',1);C(x,11,1,1,'#d02a1a');if(F.atk)ln(x,'M6 1l7 2',OL,1);x.restore()}}),22);
 // ===== Einherjar de Tyr =====
 R('einhtyr',160,190,.5,(x,F)=>warrior(x,F,{body:['#8a6a4a','#5a4028','#2e2014'],mail:1,skirt:'#3a5a8a',shield:['#5a8ac8','#2a4a8a'],sw:32,ww:24,aw:8,lw:9,
  rune:(x)=>{ln(x,'M0-7L0 7M0-7L-5-2M0-7L5-2','#f0e0a0',2)},
  head:(x,hx,hy)=>{face(x,hx,hy,{beard:'#8a5a2a'});helmet(x,hx,hy,['#b8bcc8','#5a5e6a'])},weapon:sword}),28);
 // ===== Garmr, o cão ensanguentado de Hel =====
 R('garmr',190,150,.52,(x,F)=>wolf(x,F,{L:88,H:36,lh:26,lw:9,body:['#3a3436','#1e1a1c','#0c0a0a'],leg:'#1e1a1c',legF:'#0e0c0c',eye:'#ff4020',eyeG:'rgba(255,40,10,.9)',
  pat:(x,y0,L,H)=>{glow(x,0,y0-H*.5,48,'rgba(160,200,255,.12)');for(let i=0;i<3;i++)sh(x,'M'+(L*.3-i*4)+' '+(y0-H*.4+i*3)+'c2 4 0 8-2 10c-1-4-2-6 0-10Z','#a01a14',.8)},
  headX:(x)=>{for(let i=0;i<3;i++)sh(x,'M'+(-6+i*4)+' 4c1 3 0 6-1 7c-1-3-1-5 0-7Z','#b02018',.6)}}),40);
 // ===== Sentinela de Landviði (bosque de Vidar, com a bota grossa) =====
 R('landvidi',160,190,.5,(x,F)=>warrior(x,F,{body:['#5a7a3a','#3a5a24','#1e3410'],legC:['#4a3a2a','#2a2018'],skirt:'#4a3a2a',sw:30,ww:22,aw:7,
  garb:(x,top,hip,sw,ww)=>{sh(x,'M2-1L16-1 16-10 8-12 2-10Z','#5a4630',1.4);for(let i=0;i<4;i++)ln(x,'M'+(4+i*3)+' -10l0 8','#3a2a18',1);for(let i=0;i<5;i++)E(x,-sw/2+4+i*6,top+3+(i%2)*2,4,2.4,'#6a9a3a',.8)},
  head:(x,hx,hy)=>{face(x,hx,hy,{beard:'#6a4a2a',hair:'#6a4a2a'});ln(x,'M-4 '+(hy+5)+'l8 0',OL,1.4);for(let i=0;i<4;i++)E(x,-8+i*5,hy-11,3,1.8,'#5a8a2a',.6,.3)},weapon:axe()}),28);
 // ===== Guardião das Maçãs de Idun =====
 R('macas',150,180,.5,(x,F)=>hum(x,F,{skin:SKIN,body:['#7aa04a','#4a7a2a','#24481a'],leg:30,tor:28,sw:22,ww:18,arm:14,aw:5,hr:9,
  lower:(x,F,hip)=>{sh(x,'M-9 '+hip+'C-12 '+(hip+14)+' -14 '+(hip+24)+' -14-1L14-1C14 '+(hip+24)+' 12 '+(hip+14)+' 9 '+hip+'Z',lg(x,0,hip,0,0,['#6a9a3a','#2a4a1a']),1.6)},
  head:(x,hx,hy)=>{sh(x,'M-10 '+(hy)+'C-14 '+(hy+14)+' -10 '+(hy+24)+' -4 '+(hy+26)+'L-2 '+(hy+4)+'Z','#f0d060',1.2);face(x,hx,hy,{hair:'#f0d060',eye:'#2a6a3a'});for(let i=0;i<5;i++)C(x,-8+i*4,hy-10+(i%2),2,['#ffffff','#f0a0c0'][i%2],.6)},
  offhand:(x,hx,hy)=>{x.save();x.translate(hx,hy+4);sh(x,'M-8-2L8-2 6 8-6 8Z','#a87a3a',1.4);for(let i=0;i<3;i++)C(x,-4+i*4,-4,3,'#ffd030',1);x.restore()},
  weapon:(x,hx,hy,a,F)=>{C(x,hx,hy-3,3.6,rg(x,hx-1,hy-4,4,['#fff4a0','#f0c020','#a87a10']),1.2);if(F.atk){x.globalCompositeOperation='lighter';glow(x,hx,hy-3,10,'rgba(255,220,80,.7)');x.globalCompositeOperation='source-over'}}}),22);
 // ===== Gigante de Fogo de Múspell (com a espada flamejante) =====
 R('gfogo',170,180,.5,(x,F)=>{x.save();x.globalCompositeOperation='lighter';glow(x,0,-70,70,'rgba(255,90,20,.22)');x.restore();
  hum(x,F,{skin:['#5a3a34','#3a2420','#1a0e0c'],leg:34,tor:38,sw:42,ww:30,arm:18,aw:10,lw:12,hr:13,bobK:.8,
  garb:(x,top,hip,sw,ww)=>{x.save();x.globalCompositeOperation='lighter';for(const d of['M-14 '+(top+6)+'l6 10-2 10 6 8','M12 '+(top+8)+'l-6 12 4 10','M-4 '+(hip-4)+'l8-8 6 6'])ln(x,d,'#ff6a10',2.4);x.restore();sh(x,'M'+(-ww/2-2)+' '+(hip-6)+'L'+(ww/2+2)+' '+(hip-6)+' '+(ww/2+4)+' '+(hip+12)+' '+(-ww/2-4)+' '+(hip+12)+'Z','#2a1a14',1.4)},
  head:(x,hx,hy)=>{C(x,hx,hy,13,lg(x,0,hy-13,0,hy+13,['#6a4a40','#2a1814']),1.8);const t=G_T()*8;for(let i=0;i<6;i++)sh(x,'M'+(-12+i*5)+' '+(hy-8)+'l'+(-2+Math.sin(t+i)*2)+' -'+(10+i%2*4)+' 5 9Z',['#ff6a10','#ffb020'][i%2],.8);glow(x,hx,hy-1,10,'rgba(255,120,20,.8)');E(x,hx-4,hy-1,2.6,1.6,'#fff0a0');E(x,hx+5,hy-1,2.6,1.6,'#fff0a0');ln(x,'M-5 '+(hy+6)+'l10 0','#ff6a10',1.6)},
  weapon:(x,hx,hy,a)=>{x.save();x.translate(hx,hy);x.rotate(-a+PI);ln(x,'M0 6L0-44',OL,5.4);ln(x,'M0 6L0-44',lg(x,0,-44,0,6,['#fff8c0','#ffa020','#c03008']),3.4);x.globalCompositeOperation='lighter';glow(x,0,-22,18,'rgba(255,120,30,.6)');x.restore()}})},34);
 // ===== Auðhumla: a vaca primordial lambendo o gelo =====
 R('audhumla',200,150,.5,(x,F)=>{x.save();x.translate(58,-6);sh(x,'M-12 0L-10-18 6-22 14-12 12 0Z',lg(x,0,-22,0,0,['#f4fcff','#a8d8f0']),1.6);ln(x,'M-6-14l8-2','rgba(255,255,255,.8)',1.4);x.restore();
  quad(x,F,{L:92,H:42,lh:22,stride:7,lw:9,body:['#ffffff','#e8e4dc','#a8a49a'],belly:'#f8f4ec',leg:'#e8e4dc',legF:'#a8a49a',foot:hooves,
  pat:(x,y0,L,H)=>{E(x,-L*.18,y0-H*.6,10,7,'#d8c8b0');E(x,L*.12,y0-H*.4,8,5,'#d8c8b0');sh(x,'M-8 '+(y0)+'C-8 '+(y0+8)+' 4 '+(y0+8)+' 4 '+y0+'Z','#f0b8b0',1.2);for(let i=0;i<4;i++)ln(x,'M'+(-6+i*3)+' '+(y0+6)+'l'+(i-1.5)*4+' '+(14+i*2),'rgba(255,255,255,.75)',1.6)},
  tail:(x,tx,ty)=>{ln(x,'M'+tx+' '+ty+'C'+(tx-8)+' '+(ty+6)+' '+(tx-8)+' '+(ty+18)+' '+(tx-6)+' '+(ty+24),OL,3);sh(x,'M'+(tx-8)+' '+(ty+22)+'l2 8 4-8Z','#8a7a6a',1)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy+4);x.rotate(.35);sh(x,'M-6-14C4-18 18-14 24-6C28 0 28 6 24 8C14 10 2 8-4 4Z',lg(x,0,-18,0,8,['#ffffff','#c8c4bc']),1.8);E(x,24,2,5,5,'#f0b8b0',1.2);
   for(const s of[-1,1])sh(x,'M'+(2+s*2)+' -14C'+(-4+s*2)+' -24 '+(4+s*4)+' -28 '+(8+s*2)+' -24C'+(4+s*2)+' -22 '+(4+s*2)+' -18 '+(6+s*2)+' -14Z','#f0e8d0',1.2);C(x,10,-6,2,'#1a1210');
   sh(x,'M26 8C30 12 30 16 28 18C26 14 24 12 24 10Z','#e88a8a',1);x.restore()}})},44);
 // ===== Cavalo de Baldr (radiante) =====
 R('cavbaldr',190,160,.5,(x,F)=>{x.save();x.globalCompositeOperation='lighter';glow(x,0,-50,60,'rgba(255,240,180,.3)');x.restore();
  horse(x,F,{body:['#fffef4','#f0e8cc','#b8ac88'],belly:'#fffff8',leg:'#f0e8cc',legF:'#b8ac88',mane:['#fff8d0','#e8d090'],foot:(x,fx,fy)=>E(x,fx+1,fy,3.2,1.8,'#e8c040',.8),
   pat:(x,y0)=>{sh(x,'M-12 '+(y0-30)+'L12 '+(y0-30)+' 14 '+(y0-10)+' -14 '+(y0-10)+'Z','#3a6ac8',1.2);for(let i=0;i<3;i++)C(x,-8+i*8,y0-20,2,'#f0d040')}})},36);
 // ===== Filhos de Ívaldi: anões ferreiros =====
 const dwarf=(x,F,s,dx,c,beard)=>{x.save();x.translate(dx,0);x.scale(s,s);hum(x,F,{skin:SKIN,body:c,legC:['#4a3a2a','#2a2018'],leg:18,tor:24,sw:28,ww:24,arm:12,aw:6.4,lw:7.4,hr:10,
  garb:(x,top,hip,sw,ww)=>{sh(x,'M-8 '+(top+4)+'L8 '+(top+4)+' 10 '+(hip+4)+'-10 '+(hip+4)+'Z','#6a4a2a',1.2);ln(x,'M'+(-ww/2)+' '+(hip-3)+'L'+(ww/2)+' '+(hip-3),'#3a2a1a',2.6)},
  head:(x,hx,hy)=>{face(x,hx,hy,{beard:beard,hair:beard});sh(x,'M-10 '+(hy)+'C-10 '+(hy+20)+' 10 '+(hy+20)+' 10 '+hy+'C6 '+(hy+6)+' -6 '+(hy+6)+' -10 '+hy+'Z',beard,1.2);E(x,hx+5,hy+1,2.4,1.6,'#d89a7a');sh(x,'M-10 '+(hy-4)+'C-8 '+(hy-16)+' 8 '+(hy-16)+' 10 '+(hy-4)+'Z','#7a2a1a',1.2)},
  weapon:hammer});x.restore()};
 R('ivaldi',180,150,.5,(x,F)=>{x.save();x.translate(4,-2);sh(x,'M-12-14L12-14 8-8 4-8 6 0-6 0-4-8-8-8Z',lg(x,0,-14,0,0,['#8a8e98','#3a3e48']),1.6);if(F.atk){x.globalCompositeOperation='lighter';for(let i=0;i<5;i++)C(x,-4+i*2+Math.sin(i)*4,-18-i*2,1.4,'#ffd060');x.restore()}else x.restore();
  dwarf(x,{...F,ph:F.ph+1.6},.9,-28,['#4a5a7a','#2a3a5a','#141e30'],'#d8b040');dwarf(x,F,1,26,['#7a4a3a','#4a2a1e','#24140c'],'#8a4a20');
  x.save();x.translate(4,-22);for(let i=0;i<4;i++)ln(x,'M'+(-6+i*3)+' 0q3 -8 0 -16','#ffd84a',1.4);x.restore()},34);
 // ===== Águia do Hidromel (Odin levando o hidromel da poesia) =====
 R('aguiahid',180,170,.52,(x,F)=>bird(x,F,{alt:66,s:1.15,hover:1.2,
  wing:(x,far)=>wingShape(x,far,['#5a4a3a','#3a2a1e','#1a120a'],60,20,(x,l,w)=>{for(let i=1;i<6;i++)ln(x,'M'+l*(.2+i*.13)+' '+(-w*(.15+i*.16))+'l'+(l*.06)+' '+w*.5,'rgba(255,220,140,.2)',1.6)}),
  tail:(x)=>sh(x,'M-14-2L-40 6-38-10-14-8Z','#3a2a1e',1.6),
  body:(x)=>{sh(x,'M-18-4C-14-14 6-16 16-10C22-4 18 6 8 8C-6 10-18 6-18-4Z',lg(x,0,-16,0,10,['#6a5a48','#2a1e14']),2);const t=G_T();for(let i=0;i<3;i++){const ph=(t*.8+i/3)%1;x.globalAlpha=1-ph;C(x,4+i*3,10+ph*26,2,'#f0b030',.6);x.globalAlpha=1}},
  head:(x,F)=>{x.save();x.translate(18,-12);sh(x,'M-8 4C-10-6-2-12 6-11C12-10 14-4 12 4C6 8-4 8-8 4Z','#4a3a2a',1.8);C(x,5,-4,2.4,'#ffd040',1);C(x,5.3,-4,1.1,'#000');
   sh(x,'M10-5C17-5 19 0 16 5L12 2Z','#e8c040',1.2);x.globalCompositeOperation='lighter';glow(x,16,2,8,'rgba(255,190,60,.7)');x.restore()}}),26);
 // ===== Gullinbursti: o javali de cerdas de ouro de Freyr =====
 R('gullin',170,130,.52,(x,F)=>{x.save();x.globalCompositeOperation='lighter';glow(x,0,-30,50,'rgba(255,200,60,.35)');x.restore();
  boar(x,F,{body:['#fff0a0','#e8b030','#9a6a10'],bristle:'#ffe060',leg:'#c89020',legF:'#8a6010',snout:'#f0c890',eye:'#8a2a10',
   pat:(x,y0,L,H)=>{const t=G_T()*3;for(let i=0;i<4;i++){x.globalAlpha=.5+.5*Math.sin(t+i*1.6);C(x,-L*.3+i*14,y0-H*.7,1.8,'#fff');x.globalAlpha=1}}})},34);
}

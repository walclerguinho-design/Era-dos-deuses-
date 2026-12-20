// ================= Arte nova: criaturas Tupi-Guarani (21 + Urutau na parte 042) =================
{const {sh,ln,lg,rg,eye,OL}=ART2,PI=Math.PI;
 const E=(x,cx,cy,rx,ry,fill,lw,rot)=>{x.beginPath();x.ellipse(cx,cy,rx,ry,rot||0,0,7);x.fillStyle=fill;x.fill();if(lw){x.strokeStyle=OL;x.lineWidth=lw;x.stroke()}};
 const C=(x,cx,cy,r,fill,lw)=>E(x,cx,cy,r,r,fill,lw);
 // membro com contorno (traço grosso escuro + traço colorido por cima)
 const limb=(x,pts,col,w)=>{x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);x.strokeStyle=OL;x.lineWidth=w+3.2;x.stroke();x.strokeStyle=col;x.lineWidth=w;x.stroke()};
 const shadow=(x,rx)=>{x.save();x.globalAlpha=.25;E(x,0,-2,rx,rx*.24,'#000');x.restore()};
 const team=(x,tc,rx)=>{if(!tc)return;x.save();x.globalAlpha=.6;E(x,0,-1,rx,rx*.24,tc);x.restore()};
 const glow=(x,cx,cy,r,col)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()};
 // ---------- quadrúpede genérico ----------
 function quad(x,F,o){const L=o.L,H=o.H,lh=o.lh,y0=-lh-F.bob*(o.bobK||1),st=o.stride||8,lw=o.lw||7;
  const legX=o.legX||[-L*.32,L*.28],leg=(px,sw,far)=>{const top=y0-H*.2,c=far?o.legF:o.leg;const k=o.knee===false?0:3;limb(x,[[px,top],[px+sw*st*.5+k,top+(lh+H*.2)*.55],[px+sw*st,-1]],c,lw*(o.legK||1));if(o.foot)o.foot(x,px+sw*st,-1,far)};
  for(const px of legX)leg(px+3,F.leg2,1);
  if(o.tail)o.tail(x,-L/2,y0-H*.62,F);
  E(x,0,y0-H*.5,L/2,H/2,lg(x,0,y0-H,0,y0,o.body),2.2);
  if(o.belly){x.save();x.beginPath();x.ellipse(0,y0-H*.5,L/2-1.2,H/2-1.2,0,0,7);x.clip();E(x,0,y0+H*.05,L*.42,H*.28,o.belly);x.restore()}
  if(o.pat)o.pat(x,y0,L,H);
  for(const px of legX)leg(px,F.leg,0);
  o.head(x,L/2-4,y0-H*.62,F)}
 // ---------- serpente genérica ----------
 function serp(x,F,o){const n=o.n||18,len=o.len,th=o.th,ph=F.walk?F.ph:G_T()*1.5,lift=o.lift||22;const pts=[];
  for(let i=0;i<=n;i++){const t=i/n,px=-len/2+t*len,amp=(1-t*.55)*(o.amp||7),py=-th*.55-Math.sin(t*PI*2.2-ph)*amp-(t>.82?(t-.82)/.18*lift:0);pts.push([px,py,th*(.35+.65*Math.sin(Math.min(1,t*1.4)*PI*.5))*(t>.9?.92:1)])}
  for(let i=0;i<pts.length;i++){const[px,py,r]=pts[i];C(x,px,py,r/2+1.4,OL)}
  for(let i=0;i<pts.length;i++){const[px,py,r]=pts[i];E(x,px,py,r/2,r/2,lg(x,px,py-r/2,px,py+r/2,o.body));if(o.belly)E(x,px,py+r*.28,r*.36,r*.16,o.belly);if(o.pat)o.pat(x,px,py,r,i)}
  const h=pts[pts.length-1];o.head(x,h[0]+4,h[1],F,h[2])}
 function G_T(){return typeof G!=='undefined'&&G?G.t:0}
 // ---------- ave voando ----------
 function bird(x,F,o){const a=F.walk?Math.sin(F.ph)*.8:Math.sin(G_T()*(o.hover||0))*.5,y=-(o.alt||70)-F.bob*2,s=o.s||1;x.save();x.translate(0,y);x.scale(s,s);
  const wing=(ang,far)=>{x.save();x.translate(o.sx||-2,o.sy||-4);x.rotate(-.15+ang*.65+(far?.32:0));if(far)x.scale(.8,.8);o.wing(x,far,F);x.restore()};
  wing(a,1);if(o.tail)o.tail(x,F);o.body(x,F);wing(-a,0);o.head(x,F);x.restore()}
 const wingShape=(x,far,cols,len,wid,bands)=>{const d='M0 0C'+len*.12+' '+(-wid*.6)+' '+len*.45+' '+(-wid*1.1)+' '+len+' '+(-wid*1.15)+'C'+len*1.04+' '+(-wid*.8)+' '+len*.9+' '+(-wid*.45)+' '+len*.8+' '+(-wid*.3)+'C'+len*.6+' '+(-wid*.05)+' '+len*.4+' '+wid*.05+' '+len*.15+' '+wid*.2+'Z';
  sh(x,d,lg(x,0,0,len,-wid,far?cols.map(c=>c+'cc'):cols),1.8);if(bands)bands(x,len,wid)};
 // ---------- humanoide genérico ----------
 function legs2(x,F,hip,col,w,len){const sw=F.walk?F.leg*7:0;limb(x,[[ -4,hip],[-4-sw*.4,hip+len*.5],[-4-sw,0]],col[1]||col,w);limb(x,[[4,hip],[4+sw*.4,hip+len*.5],[4+sw,0]],col[0]||col,w)}

 const R=(k,W,H,kk,fn,rx)=>ART2.reg(k,W,H,kk,(x,F,tc)=>{shadow(x,rx||22);x.save();fn(x,F,tc);x.restore();team(x,tc,(rx||22)*.5)});

 // ===== Queixadas (bando) =====
 const peccary=(x,F,s,dx,dy,collar)=>{x.save();x.translate(dx,dy);x.scale(s,s);
  quad(x,F,{L:58,H:30,lh:12,stride:6,lw:5,body:collar?['#8a7c6a','#5a4c3c','#3a3026']:['#4a4440','#2a2624','#18151a'],leg:'#2a2420',legF:'#1a1614',
   pat:(x,y0,L,H)=>{for(let i=0;i<9;i++)ln(x,'M'+(-L*.35+i*6)+' '+(y0-H*.9)+'l-2 -5',collar?'#6a5a48':'#3a3430',1.6);if(collar)ln(x,'M10 '+(y0-H*.95)+'C14 '+(y0-H*.6)+' 14 '+(y0-H*.3)+' 10 '+(y0-H*.05),'#e8e0cc',3.2)},
   head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy+(F.atk?3:0));x.rotate(F.atk?.25:.1);sh(x,'M-6-10C4-14 18-8 24 0L25 6C16 10 2 10-6 6Z',lg(x,0,-12,0,8,collar?['#7a6c5a','#4a3c2e']:['#3a3432','#1c1818']),1.8);
    if(!collar)sh(x,'M2 4C10 9 20 8 25 5L24 9C16 12 6 11 1 7Z','#ece6d6',1);E(x,25,3,2.6,4,'#c89a8a',1.2);C(x,10,-5,1.8,'#120c08');sh(x,'M0-10L-3-17 4-12Z',collar?'#5a4c3c':'#2a2420',1.2);if(F.atk)ln(x,'M18 7l3 4','#fff',1.6);x.restore()},
   tail:(x,tx,ty)=>ln(x,'M'+tx+' '+ty+'l-4 3','#1a1614',2.5)});x.restore()};
 R('queixadam',170,110,.5,(x,F)=>{peccary(x,F,.78,-38,-12);peccary(x,{...F,leg:F.leg2,leg2:F.leg},.82,36,-6);peccary(x,F,1,0,0)},34);
 // ===== Caititu montado pela Caapora =====
 R('caititu',170,150,.52,(x,F)=>{peccary(x,F,1.25,0,0,1);
  const y=-58-F.bob*1.2;x.save();x.translate(-6,y);
  limb(x,[[-2,6],[6,16],[4,24]],'#6a3a22',4.4);
  sh(x,'M-8 6C-10-8-6-20 0-22C7-22 10-10 8 6Z',lg(x,0,-22,0,6,['#8a4a2a','#5a2a16']),1.6);sh(x,'M-7 2L8 2 9 8-8 8Z','#3a7a2a',1.2);
  C(x,1,-29,8,'#7a4024',1.8);
  for(let i=0;i<7;i++)sh(x,'M'+(-8+i*2.6)+' -33l'+(-1+i*.3)+' -9 3 8Z',['#ff6a20','#ffb020','#e03a10'][i%3],.6);
  C(x,4,-30,1.6,'#ffe060');ln(x,'M6-27l10 2','#5a3a1a',2.2);E(x,16,-25,2.6,2,'#7a4a2a',1);x.globalAlpha=.5;C(x,18,-31-Math.sin(G_T()*3)*2,2.6,'#ddd');C(x,20,-37,2,'#eee');x.globalAlpha=1;
  limb(x,[[4,-14],[14,-6]],'#7a4024',3.6);ln(x,'M14-6l4 16','#6a4a2a',2.4);x.restore()},30);
 // ===== Guerreiro do Queixada (tropa única tupi do Estábulo): guerreiro pintado de urucum, cocar e tacape, montado no queixada =====
 if(!UT.queixadeiro){UT.queixadeiro=Object.assign({},UT.oyocav,{n:'Guerreiro do Queixada',ic:'🐗',civ:'tupi',hp:250,atk:14,spd:2.35,arm:2,cost:{f:90,g:80},vs:{arc:1.2,siege:1.25},sc:1});delete UT.queixadeiro.orig;
  CIVS.tupi.un.queixadeiro='Guerreiro do Queixada';UNIQ.tupi='queixadeiro';if(!BT.stable.trains.includes('queixadeiro'))BT.stable.trains.push('queixadeiro')}
 R('queixadeiro',170,150,.46,(x,F,tc)=>{peccary(x,F,1.2,0,0,0);
  const y=-54-F.bob*1.2,sw=F.atk?Math.sin(F.ph*Math.PI*2)*1.1:0;x.save();x.translate(-4,y);
  limb(x,[[-2,6],[7,15],[5,24]],'#8a4a2a',4.4);
  sh(x,'M-8 6C-10-8-6-20 0-22C7-22 10-10 8 6Z',lg(x,0,-22,0,6,['#a0582e','#6e3a1c']),1.6);
  ln(x,'M-6-14L7-14M-6-8L7-8','#c0281a',2.2);sh(x,'M-8 2L9 2 10 8-9 8Z',tc||'#3a6aa8',1.2);
  C(x,1,-29,7.5,'#8a4a2a',1.8);sh(x,'M-6-33C-4-37 6-37 8-33L8-29-6-29Z','#1a1410',1);ln(x,'M-4-27l10 0','#c0281a',2);C(x,5,-30,1.4,'#120c08');
  for(let i=0;i<9;i++){const a=-2.75+i*.31;x.save();x.translate(1+Math.cos(a)*6,-31+Math.sin(a)*6);x.rotate(a+Math.PI/2);x.fillStyle=['#e8301c','#f2c21c','#2a7ad8'][i%3];x.strokeStyle='rgba(40,20,10,.6)';x.lineWidth=.8;x.beginPath();x.ellipse(0,-7,2.6,8,0,0,Math.PI*2);x.fill();x.stroke();x.restore()}
  x.save();x.translate(7,-16);x.rotate(-.5+sw);limb(x,[[0,0],[10,-6]],'#8a4a2a',3.8);x.translate(10,-6);x.rotate(.35);sh(x,'M-1.5 6L-1.5-18C-6-22-6-30 2-32C10-30 10-22 5-18L2.5 6Z',lg(x,0,-32,0,6,['#a8703c','#5a3418']),1.6);ln(x,'M-2-20l8 0M-2-24l8 0','#e8301c',1.6);x.restore();
  x.restore()},30);
 // ===== Anta =====
 R('antam',180,130,.52,(x,F)=>quad(x,F,{L:92,H:46,lh:20,stride:8,lw:9,body:['#6a5e58','#4a403c','#2a2422'],belly:'#5a504a',leg:'#3a322e',legF:'#262020',
  foot:(x,fx,fy)=>E(x,fx+1,fy,5,2.6,'#1a1614',1),
  pat:(x,y0,L,H)=>{ln(x,'M-20 '+(y0-H*.98)+'C0 '+(y0-H*1.06)+' 20 '+(y0-H*1.0)+' 34 '+(y0-H*.85),'#3a302c',2.4)},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-4,hy+4);sh(x,'M-6-14C6-18 18-12 24-4C30 2 32 8 30 12C24 14 10 14-4 10Z',lg(x,0,-16,0,12,['#6a5e58','#3a322e']),2);
   const tr=F.atk?-6:Math.sin(G_T()*2)*2;sh(x,'M26 4C34 2 40 '+(6+tr)+' 42 '+(10+tr)+'C38 '+(13+tr)+' 32 12 28 12Z','#4a403c',1.6);
   sh(x,'M2-14C0-22 6-24 8-16Z','#4a403c',1.4);E(x,4,-16,1.4,2.4,'#e8b0a0');C(x,16,-5,2.2,'#120c08');C(x,15.4,-5.6,.7,'#fff');x.restore()},
  tail:(x,tx,ty)=>sh(x,'M'+tx+' '+ty+'l-5 2 1 4Z','#3a322e',1)}),36);
 // ===== Veado de Olhos de Fogo (Anhangá) =====
 R('veadoanh',170,160,.5,(x,F)=>quad(x,F,{L:70,H:30,lh:36,stride:10,lw:4.4,legK:1,body:['#d8a868','#a8743c','#6a4420'],belly:'#f0dcb8',leg:'#9a6634',legF:'#6a4420',
  foot:(x,fx,fy)=>E(x,fx+1,fy,2.6,1.8,'#1a1210',.8),
  tail:(x,tx,ty)=>sh(x,'M'+tx+' '+(ty-2)+'l-7-4 1 8Z','#fff',1.2),
  pat:(x,y0)=>{for(const[a,b]of[[-14,-8],[-4,-10],[6,-9],[-10,-2],[2,-3]])E(x,a,y0-30*.5+b,2,1.4,'rgba(255,245,220,.75)')},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-6,hy);x.rotate(F.atk?.5:0);limb(x,[[0,4],[6,-14]],'#a8743c',9);x.translate(6,-16);
   for(const s of[-1,1]){x.save();x.scale(1,1);ln(x,'M0-6C'+(-4+s*2)+' -18 '+(2+s*4)+' -26 '+(-2+s*6)+' -34M'+(1+s)+' -16l'+(6+s*2)+' -6M'+(0+s*2)+' -24l'+(7+s)+' -3',OL,4.2);ln(x,'M0-6C'+(-4+s*2)+' -18 '+(2+s*4)+' -26 '+(-2+s*6)+' -34M'+(1+s)+' -16l'+(6+s*2)+' -6M'+(0+s*2)+' -24l'+(7+s)+' -3','#e8dcc0',2);x.restore()}
   sh(x,'M-6-6C2-10 14-6 20 0C16 5 4 6-6 2Z',lg(x,0,-10,0,6,['#d8a868','#8a5a2c']),1.8);sh(x,'M-4-8L-12-14-6-4Z','#c8945a',1.2);C(x,20,0,1.8,'#1a1210');
   glow(x,6,-3,14,'rgba(255,90,20,.85)');C(x,6,-3,3,'#ffde40',1);C(x,6,-3,1.4,'#ff3000');x.restore()}}),28);
 // ===== Ariranha =====
 R('ariranha',170,110,.5,(x,F)=>quad(x,F,{L:84,H:24,lh:9,stride:7,lw:6,knee:false,body:['#6a4a32','#4a3020','#2a1a10'],leg:'#3a2416',legF:'#24160c',
  foot:(x,fx,fy)=>E(x,fx+1,fy,4,2,'#2a1a10',.8),
  tail:(x,tx,ty,F)=>sh(x,'M'+(tx+4)+' '+(ty-4)+'C'+(tx-14)+' '+(ty+2)+' '+(tx-26)+' '+(ty+8+(F.walk?F.leg*3:0))+' '+(tx-34)+' '+(ty+12)+'C'+(tx-22)+' '+(ty+12)+' '+(tx-8)+' '+(ty+10)+' '+(tx+4)+' '+(ty+6)+'Z','#3a2416',1.6),
  head:(x,hx,hy,F)=>{x.save();x.translate(hx-2,hy+2);sh(x,'M-8-8C2-14 16-10 22-2C22 4 16 8 4 8C-4 8-10 4-8-8Z',lg(x,0,-12,0,8,['#6a4a32','#3a2416']),1.8);
   sh(x,'M-6 4C2 2 10 4 14 8C6 12-2 12-8 8Z','#f0e0c0',1);for(let i=0;i<5;i++)C(x,-2+i*3,7-(i%2),1,'#d8c4a0');C(x,8,-4,2,'#0c0806');C(x,7.4,-4.6,.7,'#fff');C(x,22,-1,2.2,'#1a1210');ln(x,'M18 1l7 1M18 3l6 3','#e8e0d0',.7);
   C(x,-4,-10,2.6,'#4a3020',1.2);if(F.atk)sh(x,'M12 4L22 3 18 8Z','#8a2a1a',1);x.restore()}}),34);
 // ===== Jabuti =====
 R('jabuti',150,110,.6,(x,F)=>{const y0=-8-F.bob*.6;
  const lg2=(px,sw,c)=>{limb(x,[[px,y0-8],[px+sw*4,-2]],c,8);for(let i=0;i<3;i++)C(x,px+sw*4+(i-1)*2.6,-2,1.6,'#e8a030')};
  lg2(-22,F.leg2,'#5a3a28');lg2(18,F.leg2,'#5a3a28');
  const hd=F.atk?6:Math.sin(G_T()*1.4)*1.5;x.save();x.translate(34+hd,y0-14);sh(x,'M-10 0C-8-8 4-12 12-8C16-4 14 4 8 6C0 8-8 6-10 0Z',lg(x,0,-10,0,6,['#7a5a3a','#4a3020']),1.6);
  for(const[a,b]of[[-2,-6],[4,-7],[2,-2],[8,-3]])C(x,a,b,1.8,'#f0b030');C(x,7,-5,1.8,'#0c0806');if(F.atk)ln(x,'M12-1l3 1',OL,1.4);x.restore();
  sh(x,'M-40 '+(y0-6)+'C-40 '+(y0-40)+' 36 '+(y0-44)+' 38 '+(y0-6)+'C20 '+(y0)+' -22 '+(y0)+' -40 '+(y0-6)+'Z',lg(x,0,y0-42,0,y0,['#6a4e30','#3e2c1a','#24180e']),2.4);
  const sc=[[-22,-22],[0,-30],[22,-22],[-12,-12],[10,-12],[-30,-10],[30,-10]];for(const[a,b]of sc){x.save();x.translate(a,y0+b);sh(x,'M-7-5L0-8 7-5 7 4 0 7-7 4Z',lg(x,0,-8,0,7,['#c89a40','#7a5420']),1.4);sh(x,'M-3-2L0-3.5 3-2 3 2 0 3-3 2Z','#e8c060');x.restore()}
  sh(x,'M-40 '+(y0-6)+'C-20 '+(y0+2)+' 22 '+(y0+2)+' 38 '+(y0-6)+'L36 '+(y0-2)+'C20 '+(y0+4)+' -22 '+(y0+4)+' -38 '+(y0-2)+'Z','#d8b060',1.4);
  lg2(-26,F.leg,'#6a4a32');lg2(22,F.leg,'#6a4a32')},40);
 // ===== Teju Jagua: lagarto gigante com cabeças de cão e olhos de fogo =====
 R('tejujagua',200,140,.52,(x,F)=>quad(x,F,{L:100,H:30,lh:14,stride:9,lw:8,body:['#5a5448','#2a2620','#141210'],leg:'#2a2620',legF:'#1a1814',
  foot:(x,fx,fy)=>{for(let i=0;i<3;i++)ln(x,'M'+fx+' '+fy+'l'+(3+i*2)+' '+(i-1)*1.5,'#e8e0c0',1.4)},
  pat:(x,y0,L,H)=>{for(let i=0;i<7;i++){ln(x,'M'+(-L*.38+i*12)+' '+(y0-H*.98)+'l2 '+H*.7,'#e8e0c8',2.2)}glow(x,0,y0-H*.5,40,'rgba(255,140,40,.12)')},
  tail:(x,tx,ty,F)=>{sh(x,'M'+(tx+6)+' '+(ty-6)+'C'+(tx-20)+' '+(ty)+' '+(tx-40)+' '+(ty+14+(F.walk?F.leg*4:0))+' '+(tx-56)+' '+(ty+20)+'C'+(tx-38)+' '+(ty+20)+' '+(tx-14)+' '+(ty+14)+' '+(tx+6)+' '+(ty+8)+'Z','#2a2620',1.8);for(let i=1;i<5;i++)ln(x,'M'+(tx-i*10)+' '+(ty+i*3)+'l2 5','#e8e0c8',1.8)},
  head:(x,hx,hy,F)=>{const dog=(dx,dy,s,r)=>{x.save();x.translate(hx+dx,hy+dy);x.scale(s,s);x.rotate(r+(F.atk?.2:0));limb(x,[[-8,6],[2,-4]],'#2a2620',10);
    sh(x,'M-4-14C6-18 18-14 24-6L26 2C20 6 8 6 0 4C-6 2-8-8-4-14Z',lg(x,0,-16,0,6,['#4a4438','#1a1814']),1.8);sh(x,'M0-14L-2-24 6-16Z','#2a2620',1.4);
    if(F.atk)sh(x,'M12 2L26 2 22 8 12 6Z','#8a1a10',1.2);E(x,25,-3,2,1.6,'#0c0a08');glow(x,10,-8,9,'rgba(255,80,10,.9)');C(x,10,-8,2.4,'#ffd030');x.restore()};
   dog(-14,-14,.78,-.55);dog(-6,8,.8,.35);dog(2,-2,1,0)}}),44);
 // ===== Sucuri =====
 R('sucuri',210,120,.52,(x,F)=>serp(x,F,{len:150,th:28,amp:8,lift:16,n:24,body:['#7a8a3a','#4a5a1e','#2a3410'],belly:'rgba(220,210,140,.55)',
  pat:(x,px,py,r,i)=>{if(i%2===0)E(x,px,py-r*.12,r*.2,r*.14,'#1a1a0a');if(i%2===1)E(x,px-1,py+r*.14,r*.14,r*.1,'#2a2a10')},
  head:(x,hx,hy,F,r)=>{x.save();x.translate(hx,hy);sh(x,'M-8-7C2-10 14-8 20-2C20 3 14 6 2 6C-6 6-10 2-8-7Z',lg(x,0,-10,0,6,['#7a8a3a','#3a4a16']),1.8);
   ln(x,'M-4-3L12-4','#1a1a0a',1.6);C(x,6,-4,2.2,'#e8c020',1);E(x,6,-4,.6,1.8,'#000');if(F.atk){sh(x,'M4 3L22 0 20 8 6 6Z','#c04a40',1.2);ln(x,'M20 4l6 -2M20 4l6 2','#c02020',1)}x.restore()}}),44);
 // ===== Mbói Tu'i: serpente com cabeça de papagaio =====
 R('mboitui',190,140,.5,(x,F)=>serp(x,F,{len:120,th:16,amp:7,lift:26,n:18,body:['#4ab04a','#2a7a2a','#14461a'],belly:'rgba(240,230,120,.6)',
  pat:(x,px,py,r,i)=>{if(i%3===0)ln(x,'M'+(px-r*.2)+' '+(py-r*.4)+'l'+r*.2+' '+r*.3,'#1a4a1a',1.4)},
  head:(x,hx,hy,F,r)=>{x.save();x.translate(hx,hy-4);for(let i=0;i<5;i++)sh(x,'M-6 '+(-4+i*2)+'l-12 '+(-10+i*4)+' 6 2Z',['#e03030','#ffd030','#30a0e0'][i%3],1);
   sh(x,'M-10 0C-10-14 6-18 12-10C14-4 12 4 4 6C-4 8-10 6-10 0Z',lg(x,0,-16,0,6,['#6ad05a','#2a8a2a']),1.8);E(x,0,-2,5,6,'#f0f0e0');C(x,2,-4,2.4,'#ffd030',1);C(x,2.4,-4,1.1,'#000');
   const o=F.atk?4:0;sh(x,'M10-8C18-10 24-4 22 4C20 2 16 0 12 2Z','#2a2a2a',1.4);sh(x,'M11 3C16 '+(4+o)+' 19 '+(6+o)+' 18 '+(8+o)+'C15 '+(8+o)+' 12 '+(6+o)+' 10 5Z','#3a3a3a',1.2);x.restore()}}),38);
 // ===== Boitatá: serpente de fogo =====
 R('boitata',210,140,.52,(x,F)=>{x.save();x.globalCompositeOperation='lighter';glow(x,0,-26,70,'rgba(255,110,20,.35)');x.restore();
  serp(x,F,{len:150,th:20,amp:8,lift:22,n:22,body:['#fff2a0','#ffa020','#d83a08'],belly:'rgba(255,255,220,.6)',
  pat:(x,px,py,r,i)=>{const t=G_T()*6+i;sh(x,'M'+(px-r*.3)+' '+(py-r*.35)+'C'+(px-r*.2)+' '+(py-r*.9-Math.sin(t)*3)+' '+(px+r*.1)+' '+(py-r*1.1)+' '+(px+r*.15)+' '+(py-r*1.4-Math.cos(t)*3)+'C'+(px+r*.25)+' '+(py-r*.8)+' '+(px+r*.35)+' '+(py-r*.6)+' '+(px+r*.3)+' '+(py-r*.35)+'Z','rgba(255,'+(140+(i%3)*30)+',30,.9)')},
  head:(x,hx,hy,F)=>{x.save();x.translate(hx,hy);sh(x,'M-10-9C2-14 16-10 22-2C22 4 14 8 2 8C-8 8-12 2-10-9Z',lg(x,0,-12,0,8,['#fff6c0','#ff9a20','#c83008']),1.8);
   glow(x,6,-4,16,'rgba(255,255,200,.95)');C(x,6,-4,4.2,'#fffef0',1.2);C(x,6,-4,2,'#ff7a00');if(F.atk){sh(x,'M6 4L24 0 22 10 8 8Z','#7a1000',1.2);x.save();x.globalCompositeOperation='lighter';glow(x,30,4,18,'rgba(255,160,40,.9)');x.restore()}x.restore()}})},46);
 // ===== Gavião-real (Uiruuetê) =====
 R('harpia',180,170,.52,(x,F)=>bird(x,F,{alt:66,s:1.15,hover:1.2,
  wing:(x,far)=>wingShape(x,far,['#7a7a7a','#4a4a4a','#222222'],58,20,(x,l,w)=>{for(let i=1;i<6;i++)ln(x,'M'+l*(.18+i*.13)+' '+(-w*(.15+i*.16))+'l'+(l*.06)+' '+w*.5,'rgba(0,0,0,.35)',1.6)}),
  tail:(x)=>{sh(x,'M-14-2L-40 4-40-8-14-8Z','#555',1.6);for(let i=1;i<4;i++)ln(x,'M'+(-16-i*7)+' -7l0 '+(6+i*.6),'#222',2)},
  body:(x)=>{sh(x,'M-18-4C-14-14 6-16 16-10C22-4 18 6 8 8C-6 10-18 6-18-4Z',lg(x,0,-16,0,10,['#f0f0ec','#d8d8d0']),2);sh(x,'M2-12C8-14 16-12 18-8L16-4C10-8 4-8 0-8Z','#2a2a2a',1);
   limb(x,[[2,6],[6,14]],'#e8c040',3);for(let i=0;i<3;i++)ln(x,'M6 14l'+(i*2-2)+' 4','#1a1a1a',1.6)},
  head:(x,F)=>{x.save();x.translate(18,-12);sh(x,'M-8 4C-10-6-2-12 6-11C12-10 14-4 12 4C6 8-4 8-8 4Z',lg(x,0,-12,0,6,['#c8c8c4','#8a8a86']),1.8);
   sh(x,'M-4-10L-12-20-6-18-8-24-2-14Z','#5a5a5a',1.2);sh(x,'M2-11L-2-22 2-19 4-24 6-12Z','#4a4a4a',1.2);C(x,5,-4,2.6,'#ffcc40',1);C(x,5.4,-4,1.2,'#000');
   sh(x,'M10-4C16-4 18 0 16 4L12 2Z','#2a2a2a',1.2);if(F.atk)ln(x,'M12 3l4 2','#c03020',1.4);x.restore()}}),26);
 // ===== Arara-vermelha =====
 R('arara',170,170,.5,(x,F)=>bird(x,F,{alt:64,hover:1.4,
  wing:(x,far)=>wingShape(x,far,['#e02a1a','#f0c020','#2a6ae0'],52,16,(x,l,w)=>{sh(x,'M'+l*.5+' '+(-w*1.05)+'L'+l+' '+(-w*1.15)+' '+l*.8+' '+(-w*.3)+' '+l*.45+' '+(-w*.05)+'Z','#1e4ab0')}),
  tail:(x,F)=>{sh(x,'M-14-6L-58 4-56-2-14-10Z','#d82418',1.4);sh(x,'M-30-2L-58 4-56 0Z','#2a6ae0',1)},
  body:(x)=>sh(x,'M-16-4C-12-14 6-16 14-10C20-4 16 6 6 8C-6 10-16 6-16-4Z',lg(x,0,-16,0,10,['#ff4a2a','#c81a10']),2),
  head:(x,F)=>{x.save();x.translate(16,-12);sh(x,'M-7 4C-9-6-2-11 5-10C11-9 13-3 11 4C6 7-3 7-7 4Z','#e8281a',1.8);E(x,4,-3,5,4,'#f6f0ea');for(let i=0;i<3;i++)ln(x,'M'+(1+i*2)+' -1l1.2 0','#c08080',.8);
   C(x,5,-4,1.6,'#f0d040',1);C(x,5,-4,.8,'#000');const o=F.atk?3:0;sh(x,'M9-6C16-8 20-2 18 6C16 4 13 1 10 2Z','#f0e8d8',1.4);sh(x,'M10 3C13 '+(4+o)+' 15 '+(6+o)+' 14 '+(7+o)+'C12 '+(7+o)+' 10 '+(5+o)+' 9 4Z','#2a2a2a',1);x.restore()}}),24);
 // ===== Uirapuru (com notas musicais) =====
 R('uirapuru',120,120,.56,(x,F)=>{bird(x,F,{alt:56,s:1.3,hover:2,
  wing:(x,far)=>wingShape(x,far,['#8a5a32','#5a3618','#2a180a'],34,11,(x,l,w)=>{for(let i=1;i<4;i++)ln(x,'M'+l*(.3+i*.15)+' '+(-w*(.4+i*.18))+'l3 6','rgba(255,240,210,.5)',1.2)}),
  tail:(x)=>sh(x,'M-10-4L-24-10-22-2Z','#5a3618',1.2),
  body:(x)=>sh(x,'M-12-4C-8-12 4-13 10-8C14-3 12 4 4 6C-4 7-12 4-12-4Z',lg(x,0,-13,0,7,['#c8743a','#8a4a1e']),1.8),
  head:(x,F)=>{x.save();x.translate(11,-10);sh(x,'M-6 3C-7-5-1-9 4-8C9-7 10-2 9 3C5 6-2 6-6 3Z','#9a5a2a',1.6);C(x,3,-3,1.6,'#0c0806');C(x,2.6,-3.4,.5,'#fff');sh(x,'M8-2L16 0 8 1Z','#3a2a1a',1);x.restore()}});
  const t=G_T();for(let i=0;i<3;i++){const ph=(t*.8+i/3)%1;x.save();x.globalAlpha=Math.sin(ph*PI);x.translate(18+ph*20,-70-ph*34+i*4);C(x,0,0,2.4,'#ffe890',1);ln(x,'M2.2 0L2.2-9 6-7','#ffe890',1.6);x.restore()}},18);
 // ===== Mainumby: beija-flor primordial =====
 R('mainumby',150,160,.52,(x,F)=>{glow(x,6,-80,40,'rgba(120,255,200,.25)');bird(x,{...F,walk:true,ph:G_T()*40},{alt:72,s:1.7,
  wing:(x,far)=>{x.globalAlpha=far?.45:.7;wingShape(x,far,['#c8fff0','#6ad0c0','#2a8a8a'],36,10);x.globalAlpha=1},
  tail:(x)=>sh(x,'M-12-4L-28-10-26 0-12 0Z','#1a6a4a',1.2),
  body:(x)=>{sh(x,'M-12-4C-8-12 4-13 10-8C14-3 12 4 4 6C-4 7-12 4-12-4Z',lg(x,-12,-12,12,6,['#7affb0','#1ab07a','#0a5a4a']),1.8);sh(x,'M2-8C6-9 10-6 10-2L4 0Z','#ff3a8a',.8)},
  head:(x,F)=>{x.save();x.translate(11,-10);sh(x,'M-6 3C-7-5-1-9 4-8C9-7 10-2 9 3C5 6-2 6-6 3Z','#2ad09a',1.6);C(x,3,-3,1.6,'#0c0806');C(x,2.6,-3.4,.5,'#fff');ln(x,'M8-1L'+(F.atk?30:26)+' 1',OL,2.2);ln(x,'M8-1L'+(F.atk?30:26)+' 1','#3a3a3a',1);x.restore()}})},18);
 // ===== Tupã Kuéry: seres do trovão =====
 R('tupakuery',170,200,.5,(x,F)=>{const y=-F.bob*2,t=G_T();
  x.save();x.globalAlpha=.45;for(let i=0;i<7;i++)ln(x,'M'+(-14+i*5)+' '+(-30+((t*60+i*13)%28))+'l-2 6','#9ad0ff',1.4);x.restore();
  for(let i=0;i<4;i++)C(x,-10+i*7,-34+y-(i%2)*3,9,'#4a5a7a',1.6);
  const cl=[[-18,-70,16],[14,-72,16],[0,-84,20],[-10,-56,14],[10,-56,14],[0,-62,16]];for(const[a,b,r]of cl)C(x,a,b+y,r+1.6,OL);for(const[a,b,r]of cl)C(x,a,b+y,r,rg(x,a-r*.3,b+y-r*.4,r*1.4,['#8a9ac0','#4a5a80','#2a3254']));
  const arm=F.atk?-34:-6;limb(x,[[18,-74+y],[34,-66+y+arm*.3],[40,-56+y+arm]],'#4a5a80',9);limb(x,[[-18,-72+y],[-32,-60+y],[-36,-48+y]],'#3a4870',9);
  C(x,0,-106+y,14,rg(x,-4,-110+y,18,['#9aaad0','#4a5a80','#2a3254']),1.8);
  for(const s of[-5,5]){glow(x,s,-106+y,7,'rgba(255,255,160,.9)');E(x,s,-106+y,2.6,1.6,'#ffffe0')}
  const bolt='M0 0l6 8-3 1 7 10-3 1 8 12-12-12 4-1-8-9 3-1Z';x.save();x.translate(38,-62+y+arm);x.rotate(-.3);sh(x,bolt,'#fff4a0',1.4);glow(x,6,14,18,'rgba(255,240,140,.6)');x.restore();
  if(F.atk||Math.sin(t*3)>.9){x.save();x.translate(-6,-130+y);sh(x,'M0 0l5 7-2 1 5 8-10-8 3-1-6-6Z','#fff8b0',1)}x.restore()},28);
 // ===== Yvytu: vento da tempestade (redemoinho com rosto) =====
 R('yvytu',170,210,.5,(x,F)=>{const t=G_T()*4+(F.walk?F.ph:0);
  for(let i=0;i<9;i++){const yy=-14-i*13,w=8+i*5.4,off=Math.sin(t+i*.8)*4;E(x,off,yy,w+1.6,5.4+i*.3,OL);E(x,off,yy,w,4+i*.3,lg(x,0,yy-5,0,yy+5,['#e8f4ff','#9ac0d8','#5a7a9a']))}
  for(let i=0;i<9;i++){const yy=-14-i*13,w=8+i*5.4,off=Math.sin(t+i*.8)*4;ln(x,'M'+(off-w*.8)+' '+yy+'Q'+off+' '+(yy+4)+' '+(off+w*.8)+' '+(yy-1),'rgba(255,255,255,.7)',1.4)}
  for(let i=0;i<5;i++){const a=t*1.3+i*1.26,r=34+i*6;x.save();x.translate(Math.cos(a)*r,-60-i*14+Math.sin(a)*6);x.rotate(a*2);sh(x,'M0-4C4-4 6 0 0 4C-6 0-4-4 0-4Z',['#5aa03a','#8a6a2a','#3a8a3a'][i%3],.8);x.restore()}
  const fx=Math.sin(t+5*.8)*4;for(const s of[-7,7]){E(x,fx+s,-92,4,2.6,'#1a2a3a');C(x,fx+s,-92,1.2,'#e8faff')}sh(x,'M'+(fx-8)+' -80C'+(fx-2)+' '+(F.atk?-72:-77)+' '+(fx+2)+' '+(F.atk?-72:-77)+' '+(fx+8)+' -80','rgba(26,42,58,.9)',0);ln(x,'M'+(fx-8)+' -80C'+(fx-2)+' '+(F.atk?-72:-77)+' '+(fx+2)+' '+(F.atk?-72:-77)+' '+(fx+8)+' -80','#1a2a3a',2)},26);
 // ===== Fumaça do Petyngua: espírito de fumaça saindo do cachimbo =====
 R('petyngua',160,200,.5,(x,F)=>{const t=G_T()*1.6+(F.walk?F.ph*.5:0);
  sh(x,'M-14-4C-14-14-6-18 0-18C6-18 12-14 12-4C8 0-10 0-14-4Z',lg(x,0,-18,0,0,['#c88a5a','#8a4a2a','#5a2a14']),1.8);for(let i=0;i<4;i++)ln(x,'M'+(-10+i*6)+' -14l0 8','#5a2a14',1);
  sh(x,'M8-14L30-30 32-27 11-11Z','#7a5a3a',1.4);glow(x,0,-20,12,'rgba(255,140,40,.6)');
  x.save();for(let i=0;i<8;i++){const yy=-24-i*12,xx=Math.sin(t+i*.7)*(4+i*1.2),r=7+i*1.6;x.globalAlpha=.85-i*.05;C(x,xx,yy,r+1.2,'rgba(60,60,70,.5)');C(x,xx,yy,r,rg(x,xx-r*.3,yy-r*.3,r*1.3,['#ffffff','#d8d8e0','#9a9aa8']))}x.restore();
  const hx=Math.sin(t+7*.7)*12,hy=-118;C(x,hx,hy,16,rg(x,hx-5,hy-5,20,['#ffffff','#e0e0e8','#a8a8b8']),1.4);
  for(const s of[-6,6]){glow(x,hx+s,hy-2,6,'rgba(160,220,255,.9)');E(x,hx+s,hy-2,2.6,3.4,'#2a3a5a')}E(x,hx,hy+7,F.atk?4:2.4,F.atk?4:1.6,'#3a4a6a');
  for(const s of[-1,1])limb(x,[[hx+s*12,hy+10],[hx+s*22,hy+22+(F.atk?-14:0)*(s>0?1:0)],[hx+s*26,hy+14+(F.atk&&s>0?-20:0)]],'#d8d8e0',6)},22);
 // ===== Tatá-ypy: o fogo primordial =====
 R('tataypy',180,200,.5,(x,F)=>{const t=G_T()*7,y=-F.bob*2;x.save();x.globalCompositeOperation='lighter';glow(x,0,-70,80,'rgba(255,100,20,.3)');x.restore();
  const flame=(cx,cy,w,h,ph,cols)=>{const s=Math.sin(t+ph)*w*.25;sh(x,'M'+(cx-w)+' '+cy+'C'+(cx-w)+' '+(cy-h*.5)+' '+(cx-w*.3+s)+' '+(cy-h*.7)+' '+(cx+s)+' '+(cy-h)+'C'+(cx+w*.4+s)+' '+(cy-h*.6)+' '+(cx+w)+' '+(cy-h*.4)+' '+(cx+w)+' '+cy+'C'+(cx+w*.6)+' '+(cy+w*.6)+' '+(cx-w*.6)+' '+(cy+w*.6)+' '+(cx-w)+' '+cy+'Z',lg(x,cx,cy-h,cx,cy+w*.5,cols),1.6)};
  const sw=F.walk?F.leg*8:0;flame(-10-sw,-6,8,34,1,['#ffe060','#ff6a10','#a82000']);flame(10+sw,-6,8,34,2,['#ffe060','#ff6a10','#a82000']);
  flame(0,-44+y,28,80,0,['#fff8c0','#ffb020','#e04a08','#8a1a00']);flame(0,-48+y,16,56,1.5,['#ffffff','#fff080','#ffa020']);
  const ar=F.atk?-26:0;flame(-30,-66+y,9,30,3,['#ffe060','#ff6a10','#a82000']);flame(32,-68+y+ar,10,34+(F.atk?14:0),4,['#fff0a0','#ff8a20','#c03008']);
  C(x,0,-112+y,15,rg(x,-4,-116+y,20,['#fff8c0','#ffa020','#c03008']),1.6);flame(0,-118+y,14,36,5,['#fff080','#ff8a10','#c03008']);
  for(const s of[-6,6]){E(x,s,-110+y,3.2,4.2,'#3a0a00');C(x,s,-110+y,1.6,'#ffffe0')}E(x,0,-102+y,F.atk?6:4,F.atk?4:2,'#3a0a00');
  for(let i=0;i<6;i++){const ph=(G_T()*.9+i/6)%1;x.globalAlpha=1-ph;C(x,Math.sin(i*2.3)*24,-60-ph*90,1.8,'#ffd060');x.globalAlpha=1}},30);
 // ===== Jasy Jateré: menino loiro com a varinha de ouro =====
 R('jasyjatere',130,150,.56,(x,F)=>{x.scale(1.3,1.3);const y=-F.bob,t=G_T();glow(x,0,-46,34,'rgba(220,230,255,.35)');
  legs2(x,F,-22+y,['#e8c8a0','#d0ac84'],4.6,22);
  sh(x,'M-7'+(' '+(-22+y))+'C-8 '+(-36+y)+' -6 '+(-44+y)+' 0 '+(-44+y)+'C6 '+(-44+y)+' 8 '+(-36+y)+' 7 '+(-22+y)+'Z',lg(x,0,-44+y,0,-22+y,['#f8dcb8','#d8b088']),1.6);sh(x,'M-7 '+(-24+y)+'L7 '+(-24+y)+' 7 '+(-20+y)+'-7 '+(-20+y)+'Z','#e8e0c8',1);
  limb(x,[[-6,-40+y],[-10,-30+y]],'#e8c8a0',3.6);const ar=F.atk?-14:0;limb(x,[[6,-40+y],[12,-34+y+ar*.4],[16,-38+y+ar]],'#f0d0a8',3.6);
  x.save();x.translate(16,-38+y+ar);x.rotate(F.atk?-.9:-.2);ln(x,'M0 8L0-18',OL,4);ln(x,'M0 8L0-18','#ffd040',2.2);glow(x,0,-19,9+Math.sin(t*4)*2,'rgba(255,240,140,.95)');C(x,0,-19,2.6,'#fffbe0');x.restore();
  C(x,0,-52+y,10,lg(x,0,-62+y,0,-42+y,['#fae2c0','#e0b890']),1.6);
  sh(x,'M-11 '+(-52+y)+'C-13 '+(-64+y)+' -4 '+(-68+y)+' 3 '+(-66+y)+'C10 '+(-66+y)+' 13 '+(-60+y)+' 11 '+(-52+y)+'C8 '+(-58+y)+' 4 '+(-60+y)+' 0 '+(-58+y)+'C-4 '+(-60+y)+' -8 '+(-58+y)+' -11 '+(-52+y)+'Z',lg(x,0,-68+y,0,-52+y,['#fff6b0','#f0c840','#c89a20']),1.4);
  for(const s of[-4,4])C(x,s,-52+y,1.5,'#3a5a9a');ln(x,'M-2 '+(-47+y)+'Q0 '+(-45.5+y)+' 2 '+(-47+y),'#a05040',1)},18);
 // ===== Ipupiara: monstro das águas =====
 R('ipupiara',160,170,.5,(x,F)=>{const y=-F.bob*1.4;legs2(x,F,-38+y,['#3a7a6a','#24584a'],9,38);
  for(const s of[-1,1])sh(x,'M'+(s*4-6)+' 0l-6 4 18 0-4-4Z','#2a6a5a',1);
  sh(x,'M-18 '+(-38+y)+'C-24 '+(-70+y)+' -14 '+(-96+y)+' 4 '+(-96+y)+'C20 '+(-94+y)+' 26 '+(-72+y)+' 18 '+(-38+y)+'C8 '+(-32+y)+' -8 '+(-32+y)+' -18 '+(-38+y)+'Z',lg(x,0,-96+y,0,-34+y,['#5ab09a','#2a7a6a','#164a40']),2);
  sh(x,'M-8 '+(-40+y)+'C-10 '+(-60+y)+' -6 '+(-80+y)+' 4 '+(-84+y)+'C12 '+(-80+y)+' 14 '+(-60+y)+' 10 '+(-40+y)+'Z','rgba(220,230,180,.55)');
  for(let r=0;r<5;r++)for(let c=0;c<3;c++)ln(x,'M'+(-14+c*9+(r%2)*4)+' '+(-50-r*9+y)+'q3 3 6 0','rgba(10,40,30,.5)',1.2);
  for(let i=0;i<5;i++)sh(x,'M'+(-14+i*3)+' '+(-92+y+i*8)+'l-12 -4 8 10Z','#e06a3a',1.2);
  const ar=F.atk?-18:0;limb(x,[[16,-80+y],[30,-66+y+ar*.5],[34,-52+y+ar]],'#3a8a7a',8);for(let i=0;i<3;i++)ln(x,'M34 '+(-52+y+ar)+'l'+(2+i*2)+' '+(4-i),'#e8e0c0',1.6);limb(x,[[-14,-78+y],[-24,-62+y],[-24,-48+y]],'#24584a',8);
  x.save();x.translate(6,-104+y);sh(x,'M-16 6C-18-10-6-18 6-16C18-14 22-4 20 6C12 12-8 12-16 6Z',lg(x,0,-18,0,10,['#6ac0a8','#2a7a6a']),2);
  const o=F.atk?8:4;sh(x,'M-2 4C4 '+(4+o)+' 16 '+(4+o)+' 20 4C14 6 4 6-2 4Z','#3a0a10',1.4);for(let i=0;i<5;i++)sh(x,'M'+(i*4)+' 4l1.4 3 1.4-3Z','#fff');
  C(x,6,-7,4,'#ffe040',1.2);E(x,6,-7,1.2,3,'#000');sh(x,'M-10-12L-18-24-6-16Z','#e06a3a',1.2);x.restore()},26);
 // ===== Guariba (bugio): o uivo ecoa =====
 R('guariba',140,140,.52,(x,F)=>{const y=-F.bob*1.2;
  sh(x,'M-14 '+(-26+y)+'C-34 '+(-30+y)+' -40 '+(-50+y)+' -30 '+(-60+y)+'C-24 '+(-64+y)+' -20 '+(-58+y)+' -26 '+(-54+y),'rgba(0,0,0,0)',0);ln(x,'M-14 '+(-26+y)+'C-34 '+(-30+y)+' -40 '+(-50+y)+' -30 '+(-60+y)+'C-24 '+(-64+y)+' -20 '+(-58+y)+' -26 '+(-54+y),OL,6.4);ln(x,'M-14 '+(-26+y)+'C-34 '+(-30+y)+' -40 '+(-50+y)+' -30 '+(-60+y)+'C-24 '+(-64+y)+' -20 '+(-58+y)+' -26 '+(-54+y),'#9a3a14',3.6);
  legs2(x,F,-20+y,['#a8441a','#7a2a0c'],7,20);
  sh(x,'M-14 '+(-18+y)+'C-18 '+(-40+y)+' -8 '+(-52+y)+' 4 '+(-52+y)+'C14 '+(-50+y)+' 16 '+(-36+y)+' 12 '+(-18+y)+'Z',lg(x,0,-52+y,0,-16+y,['#d8682a','#a8441a','#6a2208']),2);
  const ar=F.atk?-10:0;limb(x,[[10,-46+y],[20,-36+y+ar],[22,-24+y+ar]],'#b04a1a',6);limb(x,[[-10,-46+y],[-16,-34+y],[-14,-22+y]],'#7a2a0c',6);
  x.save();x.translate(6,-60+y);C(x,0,0,11,lg(x,0,-11,0,11,['#d8682a','#8a3010']),1.8);sh(x,'M-4 2C-6 14 8 18 12 8C10 2 2 0-4 2Z','#6a2208',1.4);
  E(x,5,0,7,6,'#3a1a10');for(const s of[2,8])C(x,s,-2,1.6,'#e8c060');const o=F.atk?5:1.6;E(x,6,5,3,o,'#1a0a06');x.restore();
  if(F.atk||Math.sin(G_T()*2)>.7)for(let i=1;i<4;i++){x.save();x.globalAlpha=.8-i*.2;ln(x,'M'+(16+i*7)+' '+(-62+y-i*4)+'q4 '+(6+i*2)+' 0 '+(12+i*4),'#ffe8a0',2);x.restore()}},20);
 Object.assign(ART2,{E,C,limb,shadow,team,glow,quad,serp,bird,wingShape,legs2,R,G_T});
}

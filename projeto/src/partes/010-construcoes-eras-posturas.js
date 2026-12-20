// ================= Construções 2.5D: Japoneses, Hindus e as 3 novas (Estábulo, Oficina de Cerco, Mercado) para todos =================
const JPK={st:['#b8b4ac','#9a968e','#76726a'],pl:['#fbf8f0','#ece6d8','#cfc8b8'],wd:['#5a3e2e','#3e2a1e','#26180e'],rf:['#7a8a9a','#5a6a7a','#3a4652'],rd:['#d8382e','#b0242a','#7a1418'],go:'#e8b83a'};
const HDK={ss:['#e8a868','#c8844a','#9a5a30'],rs:['#d8785a','#b8583e','#8a3a24'],gd:['#ffe08a','#e8b83a','#a8781a'],wh:['#fbf2e2','#ecdcc4','#c8b090'],tq:'#1fb0a8',sf:'#ff9a2a'};
// telhado japonês: quatro águas com beirais curvos e pontas levantadas
function jRoof(x,P,u0,u1,v0,v1,z,rise,C,o){o=o||{};const ov=o.ov||.2,lift=o.lift||5,um=(u0+u1)/2,vm=(v0+v1)/2,du=(u1-u0)*.28;
 const A=P(u0-ov,v0-ov,z+lift),B=P(u1+ov,v0-ov,z+lift),Cc=P(u1+ov,v1+ov,z+lift*.6),D=P(u0-ov,v1+ov,z+lift),R1=P(u0+du,vm,z+rise),R2=P(u1-du,vm,z+rise);
 const mid=(p,q,dz)=>[(p[0]+q[0])/2,(p[1]+q[1])/2+dz];
 const face=(e1,e2,top,fill)=>{x.beginPath();x.moveTo(...e1);const m=mid(e1,e2,4);x.quadraticCurveTo(m[0],m[1],e2[0],e2[1]);top.forEach(p=>x.lineTo(...p));x.closePath();x.fillStyle=fill;x.fill();x.strokeStyle=OL;x.lineWidth=1;x.stroke()};
 face(A,B,[R2,R1],shade(C[1],.85));face(A,D,[R1],shade(C[2],.95));face(B,Cc,[R2],C[2]);
 const g=x.createLinearGradient(R1[0],R1[1],D[0],D[1]);g.addColorStop(0,shade(C[0],1.08));g.addColorStop(1,C[1]);face(D,Cc,[R2,R1],g);
 // fiadas de telha na face da frente
 x.save();x.beginPath();x.moveTo(...D);const m=mid(D,Cc,4);x.quadraticCurveTo(m[0],m[1],Cc[0],Cc[1]);x.lineTo(...R2);x.lineTo(...R1);x.closePath();x.clip();x.strokeStyle='rgba(20,26,34,.35)';x.lineWidth=.7;
 for(let i=1;i<9;i++){const t=i/9,p=[D[0]+(Cc[0]-D[0])*t,D[1]+(Cc[1]-D[1])*t+Math.sin(t*Math.PI)*4],q=[R1[0]+(R2[0]-R1[0])*t,R1[1]+(R2[1]-R1[1])*t];x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke()}x.restore();
 // cumeeira e ornamentos
 x.strokeStyle=OL;x.lineWidth=3;x.beginPath();x.moveTo(...R1);x.lineTo(...R2);x.stroke();x.strokeStyle=shade(C[2],.8);x.lineWidth=1.6;x.stroke();
 for(const R of[R1,R2]){if(o.gold){pth(x,[[R[0]-2,R[1]],[R[0]-1,R[1]-6,R[0]+2,R[1]-7],[R[0]+2,R[1]-2],[R[0]+1,R[1]]]);fst(x,lg(x,R[0]-2,R[1]-7,R[0]+2,R[1],['#fff0a0',JPK.go,'#8a5a10']),.6)}else{ell(x,R[0],R[1]-1,2,1.6);fst(x,shade(C[2],.7),.6)}}
 x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=.8;x.beginPath();x.moveTo(...D);x.quadraticCurveTo(...mid(D,Cc,4),...Cc);x.stroke();return z+rise}
function jLantern(x,px,py){gPoly(x,[[px-2,py],[px+2,py],[px+1.4,py-10],[px-1.4,py-10]],'#a8a49c',.6);gPoly(x,[[px-4,py-10],[px+4,py-10],[px+3,py-15],[px-3,py-15]],'#c4c0b8',.6);x.fillStyle='rgba(255,210,120,.85)';x.fillRect(px-1.6,py-14,3.2,3);pth(x,[[px-6,py-15],[px,py-20],[px+6,py-15]]);fst(x,'#8a8680',.6)}
function torii(x,P,u,v,w,h){const a=P(u,v-w,0),b=P(u,v+w,0);for(const p of[a,b]){limb(x,[p[0],p[1]],[p[0],p[1]-h],2.2,2,lg(x,p[0]-2,0,p[0]+2,0,[JPK.rd[0],JPK.rd[2]]),.8)}
 const ta=[a[0]-4,a[1]-h],tb=[b[0]+4,b[1]-h];pth(x,[[ta[0],ta[1]-1],[(ta[0]+tb[0])/2,(ta[1]+tb[1])/2-4,tb[0],tb[1]-1],[tb[0]+1,tb[1]-4],[(ta[0]+tb[0])/2,(ta[1]+tb[1])/2-8,ta[0]-1,ta[1]-4]]);fst(x,'#1a1a1e',.8);
 limb(x,[a[0],a[1]-h+6],[b[0],b[1]-h+6],1.6,1.6,JPK.rd[1],.6)}
function nobori(x,px,py,tc,h){x.fillStyle='#2a1a0e';x.fillRect(px-.8,py-h,1.6,h);gPoly(x,[[px+.8,py-h+2],[px+7,py-h+2],[px+7,py-h*.45],[px+.8,py-h*.45]],tc,.6);ell(x,px+3.9,py-h*.72,1.8,1.8);fst(x,'#fbf8f0',.4)}
function pagoda(x,P,w0,tiers,zb,h,C,gold){let z=zb,w=w0;for(let i=0;i<tiers;i++){gBox(x,P,-w,w,-w,w,z,z+h,i?JPK.wd:JPK.pl,i?'wood':'plaster');z=jRoof(x,P,-w,w,-w,w,z+h,h*.7,C,{ov:.28,lift:6,gold:gold&&i===tiers-1})-h*.35;w*=.78}
 const t=P(0,0,z);limb(x,[t[0],t[1]],[t[0],t[1]-20],1.4,1,JPK.go,.6);for(let i=0;i<4;i++){ell(x,t[0],t[1]-6-i*3.4,3-i*.4,1);fst(x,JPK.go,.4)}return z}
// hindus: torre shikhara, cúpula, pavilhão chhatri e arcos
function hShikhara(x,cx,cy,w,h,C){const n=9;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,w0=w*(1-Math.pow(t0,1.5)*.72),w1=w*(1-Math.pow(t1,1.5)*.72),y0=cy-h*t0,y1=cy-h*t1;
  pth(x,[[cx-w0,y0],[cx-w1,y1],[cx,y1-1.6],[cx+w1,y1],[cx+w0,y0],[cx,y0+2]]);fst(x,lg(x,cx-w0,0,cx+w0,0,[shade(C[0],1.05),C[1],C[2]]),.8);x.strokeStyle='rgba(90,40,10,.35)';x.lineWidth=.6;x.beginPath();x.moveTo(cx,y0+2);x.lineTo(cx,y1-1.6);x.stroke()}
 const ty=cy-h;ell(x,cx,ty-1,w*.36,w*.16);fst(x,lg(x,cx-w*.36,0,cx+w*.36,0,[HDK.gd[1],HDK.gd[0],HDK.gd[2]]),.8);x.strokeStyle='rgba(120,80,10,.6)';x.lineWidth=.5;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(cx+i*w*.1,ty-1-w*.14);x.lineTo(cx+i*w*.1,ty-1+w*.14);x.stroke()}
 ell(x,cx,ty-6,2.6,3.4);fst(x,rg(x,cx-1,ty-7,4,HDK.gd),.6);limb(x,[cx,ty-9],[cx,ty-17],.7,.5,HDK.gd[1],.4);pth(x,[[cx,ty-17],[cx+7,ty-15],[cx,ty-13]]);fst(x,HDK.sf,.4)}
function hDome(x,cx,cy,r,C,fin){pth(x,[[cx-r,cy],[cx-r*1.15,cy-r*.9,cx-r*.2,cy-r*1.5],[cx,cy-r*1.9],[cx+r*.2,cy-r*1.5,cx+r*1.15,cy-r*.9],[cx+r,cy]]);fst(x,rg(x,cx-r*.3,cy-r*1.1,r*1.6,C||HDK.wh),.9);
 if(fin!==false){limb(x,[cx,cy-r*1.9],[cx,cy-r*1.9-7],.8,.5,HDK.gd[1],.4);ell(x,cx,cy-r*1.9-3,1.6,1.6);fst(x,HDK.gd[1],.4)}}
function hChhatri(x,px,py,s,tc){s=s||1;for(const dx of[-5,5]){x.fillStyle=HDK.rs[2];x.fillRect(px+dx*s-1,py-12*s,2,12*s)}gPoly(x,[[px-7*s,py-12*s],[px+7*s,py-12*s],[px+6*s,py-14*s],[px-6*s,py-14*s]],HDK.ss[1],.6);hDome(x,px,py-14*s,5.6*s,HDK.wh);if(tc){x.fillStyle=tc;x.fillRect(px-.8,py-30*s,1.6,6)}}
function hArches(x,P,u0,u1,v,z0,z1,n,col,side){for(let i=0;i<n;i++){const a=u0+(u1-u0)*(i+.18)/n,b=u0+(u1-u0)*(i+.82)/n,zm=z0+(z1-z0)*.7;const pt=(u,z)=>side?P(v,u,z):P(u,v,z);
  const p0=pt(a,z0),p1=pt(b,z0),p2=pt(b,zm),p3=pt(a,zm),top=pt((a+b)/2,z1);x.beginPath();x.moveTo(...p0);x.lineTo(...p1);x.lineTo(...p2);x.quadraticCurveTo((p2[0]+top[0])/2+(side?0:1),top[1]+1,top[0],top[1]);x.quadraticCurveTo((p3[0]+top[0])/2,top[1]+1,p3[0],p3[1]);x.closePath();x.fillStyle=col||'#3a1e0e';x.fill();x.strokeStyle=HDK.gd[2];x.lineWidth=.6;x.stroke()}}
function sacks(x,P,u,v){for(let i=0;i<3;i++){const p=P(u+i*.16,v,0);ell(x,p[0],p[1]-4,4,5);fst(x,rg(x,p[0]-1,p[1]-6,6,['#e8d8a8','#c8b078','#8a7444']),.7)}}
function hayBale(x,P,u,v){gBox(x,P,u-.16,u+.16,v-.1,v+.1,0,7,['#f0d878','#d8b850','#b89838'],null);x.strokeStyle='rgba(120,90,20,.6)';x.lineWidth=.5;const a=P(u,v+.1,0),b=P(u,v+.1,7);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()}
// ---------- Japoneses ----------
function japBld(x,type,cx,cy,s,tc){const P=gP(cx,cy),S=JPK.st,W=JPK.wd,PL=JPK.pl,R=JPK.rf;
 if(type==='tc'){gBox(x,P,-1.3,1.3,-1.3,1.3,0,14,S,'stone');gBox(x,P,-1,1,-1,1,14,36,PL,'plaster');x.strokeStyle=W[2];x.lineWidth=2;x.beginPath();x.moveTo(...P(-1,1,30));x.lineTo(...P(1,1,30));x.lineTo(...P(1,-1,30));x.stroke();
  gPoly(x,[P(-.25,1,14),P(.25,1,14),P(.25,1,28),P(-.25,1,28)],W[1],.8);let z=jRoof(x,P,-1,1,-1,1,36,16,R,{ov:.3,lift:7});
  gBox(x,P,-.66,.66,-.66,.66,z-6,z+12,PL,'plaster');z=jRoof(x,P,-.66,.66,-.66,.66,z+12,14,R,{ov:.26,lift:6});gBox(x,P,-.4,.4,-.4,.4,z-5,z+6,PL,'plaster');jRoof(x,P,-.4,.4,-.4,.4,z+6,12,R,{ov:.22,lift:5,gold:1});
  nobori(x,...P(1.3,-1.1,0),tc,40);nobori(x,...P(-1.1,1.3,0),tc,36);jLantern(x,...P(1.45,.9,0));return}
 if(type==='house'){gBox(x,P,-.7,.66,-.66,.62,0,3,S,'stone');gBox(x,P,-.62,.58,-.58,.54,3,21,W,'wood');gPoly(x,[P(-.4,.54,4),P(.2,.54,4),P(.2,.54,17),P(-.4,.54,17)],PL[1],.7);x.strokeStyle=W[2];x.lineWidth=.6;for(let i=1;i<4;i++){x.beginPath();x.moveTo(...P(-.4+i*.15,.54,4));x.lineTo(...P(-.4+i*.15,.54,17));x.stroke()}
  jRoof(x,P,-.62,.58,-.58,.54,21,12,R,{ov:.2,lift:4});return}
 if(type==='store'){gBox(x,P,-.7,.66,-.66,.62,0,6,['#3a3a40','#26262c','#16161a'],null);gBox(x,P,-.66,.62,-.62,.58,6,26,PL,'plaster');gPoly(x,[P(-.2,.58,6),P(.15,.58,6),P(.15,.58,18),P(-.2,.58,18)],'#2a2a30',.8);
  gRoof(x,P,-.66,.62,-.62,.58,26,12,R,{});sacks(x,P,.75,.2);return}
 if(type==='farm'){const B=isoBox(x,cx,cy,s,s,1,'#6a8a5a','#4a5a32','#5a6a3a');x.save();x.globalAlpha=.55;isoBox(x,cx,cy-1,s*.92,s*.92,0,'#7ab8d8','#000','#000');x.restore();
  x.strokeStyle='#6ab84a';x.lineWidth=1.6;for(let k=1;k<7;k++){const t=k/7;for(let j=1;j<7;j++){const q=j/7;const px=B.o[0]+(B.n[0]-B.o[0])*t+(B.s[0]-B.o[0])*q,py=B.o[1]+(B.n[1]-B.o[1])*t+(B.s[1]-B.o[1])*q;x.beginPath();x.moveTo(px,py-1);x.lineTo(px-1,py-5);x.moveTo(px,py-1);x.lineTo(px+1.4,py-5);x.stroke()}}flag(x,B.n[0],B.n[1],tc,22);return}
 if(type==='dock'){dockBld(x,'jap',cx,cy,s,tc);return}
 if(type==='barracks'){gBox(x,P,-1.25,1.2,-1.1,1.05,0,4,S,'stone');gBox(x,P,-1.12,1.08,-.98,.92,4,26,W,'wood');gPoly(x,[P(-.4,.92,4),P(.3,.92,4),P(.3,.92,20),P(-.4,.92,20)],PL[1],.8);
  jRoof(x,P,-1.12,1.08,-.98,.92,26,20,R,{ov:.3,lift:7});for(let i=0;i<4;i++){const p=P(1.32,-.6+i*.32,0);limb(x,[p[0],p[1]],[p[0]+2,p[1]-30],.8,.8,'#4a2a12',.4);pth(x,[[p[0]+2,p[1]-30],[p[0]+3,p[1]-34],[p[0]+4,p[1]-30]]);fst(x,'#c8d0dc',.4)}nobori(x,...P(-1.25,1.2,0),tc,40);nobori(x,...P(1.3,1.0,0),tc,34);return}
 if(type==='temple'){gBox(x,P,-1.35,1.35,-1.35,1.35,0,6,S,'stone');pagoda(x,P,.8,3,6,18,R,true);torii(x,P,1.55,0,.6,30);jLantern(x,...P(1.4,1.1,0));jLantern(x,...P(1.4,-1.1,0));nobori(x,...P(-1.2,1.3,0),tc,34);return}
 if(type==='armory'){gBox(x,P,-.7,.66,-.66,.62,0,3,S,'stone');gBox(x,P,-.62,.58,-.58,.54,3,22,W,'wood');const c=P(-.4,-.3,22);gBox(x,P,-.5,-.3,-.4,-.2,22,40,S,'stone');jRoof(x,P,-.62,.58,-.58,.54,22,12,R,{ov:.2,lift:4});
  for(let i=0;i<3;i++){ell(x,c[0]-2+i*2,c[1]-24-i*7,4+i*1.6,3+i);x.fillStyle='rgba(120,120,120,'+(.4-i*.1)+')';x.fill()}const a=P(.85,.3,0);gPoly(x,[[a[0]-5,a[1]],[a[0]+5,a[1]],[a[0]+4,a[1]-5],[a[0]-4,a[1]-5]],'#3a3a40',.6);return}
 if(type==='tower'){gBox(x,P,-.62,.62,-.62,.62,0,12,S,'stone');gBox(x,P,-.4,.4,-.4,.4,12,52,W,'wood');x.strokeStyle=W[2];x.lineWidth=1.2;for(let z=20;z<52;z+=10){x.beginPath();x.moveTo(...P(-.4,.4,z));x.lineTo(...P(.4,.4,z-8));x.stroke()}
  gBox(x,P,-.5,.5,-.5,.5,52,60,PL,'plaster');jRoof(x,P,-.5,.5,-.5,.5,60,14,R,{ov:.26,lift:5});nobori(x,...P(.62,.62,12),tc,26);return}
 if(type==='fortress'){gBox(x,P,-1.95,1.95,-1.95,1.95,0,22,S,'stone');gMerlons(x,P,-1.95,1.95,-1.95,1.95,22,6,PL);gBox(x,P,-1.2,1.2,-1.2,1.2,22,46,PL,'plaster');let z=jRoof(x,P,-1.2,1.2,-1.2,1.2,46,18,R,{ov:.32,lift:8});
  gBox(x,P,-.8,.8,-.8,.8,z-6,z+14,PL,'plaster');z=jRoof(x,P,-.8,.8,-.8,.8,z+14,16,R,{ov:.28,lift:7});gBox(x,P,-.5,.5,-.5,.5,z-6,z+8,PL,'plaster');jRoof(x,P,-.5,.5,-.5,.5,z+8,13,R,{ov:.24,lift:6,gold:1});
  gPoly(x,[P(-.3,1.95,0),P(.3,1.95,0),P(.3,1.95,16),P(-.3,1.95,16)],W[2],.8);nobori(x,...P(1.95,-1.6,22),tc,30);nobori(x,...P(-1.6,1.95,22),tc,30);return}
 if(type==='wonder'){gBox(x,P,-2.4,2.4,-2.4,2.4,0,8,S,'stone');gBox(x,P,-2,2,-2,2,8,14,S,'stone');pagoda(x,P,1.15,5,14,20,R,true);torii(x,P,2.6,0,.8,38);for(const[u,v]of[[2.3,1.6],[2.3,-1.6],[-1.6,2.3],[1.4,2.3]])jLantern(x,...P(u,v,0));
  nobori(x,...P(-2.3,2.3,0),tc,44);nobori(x,...P(2.3,-2.3,0),tc,44);return}
 if(NEWB[type])return newBld(x,type,'jap',cx,cy,s,tc);
 gBox(x,P,-.8,.8,-.8,.8,0,20,W,'wood');jRoof(x,P,-.8,.8,-.8,.8,20,12,R,{})}
// ---------- Hindus ----------
function hinBld(x,type,cx,cy,s,tc){const P=gP(cx,cy),SS=HDK.ss,RS=HDK.rs,GD=HDK.gd,WH=HDK.wh;
 if(type==='tc'){const zt=gSteps(x,P,1.42,1.4,3,3,SS);gBox(x,P,-1.12,1.0,-1.05,.95,zt,zt+30,RS,'stone');hArches(x,P,-1.0,.9,.95,zt+2,zt+24,4,'#3a1a0e');hArches(x,P,-.95,.85,1.0,zt+2,zt+24,4,'#3a1a0e',true);
  gBox(x,P,-1.18,1.06,-1.1,1.0,zt+30,zt+34,SS,null);const c=P(-.05,-.05,zt+34);gBox(x,P,-.45,.4,-.45,.4,zt+34,zt+44,WH,null);hDome(x,c[0],c[1]-10,17,WH);
  for(const[u,v]of[[-1,-.95],[.9,-.95],[-1,.9],[.9,.9]]){const p=P(u,v,zt+34);hChhatri(x,p[0],p[1],.8)}gFlag(x,...P(1.06,-1.1,zt+34),tc,30);gFlag(x,...P(-1.18,1.0,zt+34),tc,26);return}
 if(type==='house'){gBox(x,P,-.66,.62,-.62,.58,0,22,SS,'stone');hArches(x,P,-.5,.4,.58,2,16,2,'#3a1a0e');gBox(x,P,-.7,.66,-.66,.62,22,26,RS,null);const p=P(0,0,26);hDome(x,p[0],p[1],7,WH);x.fillStyle=tc;x.fillRect(p[0]-.8,p[1]-24,1.6,5);return}
 if(type==='store'){gBox(x,P,-.7,.66,-.66,.62,0,22,RS,'stone');hArches(x,P,-.55,.5,.62,2,18,2,'#3a1a0e');gBox(x,P,-.74,.7,-.7,.66,22,26,SS,null);gMerlons(x,P,-.74,.7,-.7,.66,26,4,SS);sacks(x,P,.8,.15);return}
 if(type==='farm'){const B=isoBox(x,cx,cy,s,s,1,'#8a6a3a','#6a4a22','#7a5a2e');for(let k=1;k<6;k++){const t=k/6;for(let j=1;j<7;j++){const q=j/7;const px=B.o[0]+(B.n[0]-B.o[0])*t+(B.s[0]-B.o[0])*q,py=B.o[1]+(B.n[1]-B.o[1])*t+(B.s[1]-B.o[1])*q;
   x.fillStyle='#4a8a2a';x.fillRect(px-.6,py-4,1.2,4);ell(x,px,py-5,1.8,1.6);fst(x,(j+k)%2?HDK.sf:'#ffd040',0)}}flag(x,B.n[0],B.n[1],tc,22);return}
 if(type==='dock'){dockBld(x,'hin',cx,cy,s,tc);return}
 if(type==='barracks'){gBox(x,P,-1.2,1.15,-1.1,1.05,0,26,RS,'stone');gMerlons(x,P,-1.2,1.15,-1.1,1.05,26,6,SS);hArches(x,P,-.3,.3,1.05,0,22,1,'#2a1208');hArches(x,P,-1,1,1.15,4,20,3,'#3a1a0e',true);
  for(const[u,v]of[[1.15,-1.1],[-1.2,1.05]]){const p=P(u,v,32);hChhatri(x,p[0],p[1],.9,tc)}return}
 if(type==='temple'){const zt=gSteps(x,P,1.4,1.35,3,3,SS);gBox(x,P,-.3,1.05,-.85,.85,zt,zt+22,SS,'stone');gColonnade(x,P,1.0,.82,zt,zt+22,4,4,2.6);gBox(x,P,-.3,1.1,-.9,.9,zt+22,zt+27,RS,null);
  const p=P(-.62,-.1,zt);gBox(x,P,-1.05,-.2,-.6,.4,zt,zt+18,RS,'stone');hShikhara(x,p[0],p[1]-18,22,58,[RS[0],RS[1],RS[2]]);const q=P(.4,0,zt+27);hDome(x,q[0],q[1],9,GD);gFlag(x,...P(1.1,-.9,zt+27),tc,22);return}
 if(type==='armory'){gBox(x,P,-.66,.62,-.62,.58,0,22,RS,'stone');hArches(x,P,-.5,.4,.58,2,16,1,'#2a1208');gBox(x,P,-.7,.66,-.66,.62,22,25,SS,null);const c=P(-.4,-.3,25);gBox(x,P,-.5,-.3,-.4,-.2,25,40,SS,'stone');
  for(let i=0;i<3;i++){ell(x,c[0]-2+i*2,c[1]-18-i*7,4+i*1.6,3+i);x.fillStyle='rgba(120,120,120,'+(.4-i*.1)+')';x.fill()}return}
 if(type==='tower'){gBox(x,P,-.55,.55,-.55,.55,0,10,SS,'stone');gBox(x,P,-.42,.42,-.42,.42,10,52,RS,'stone');hArches(x,P,-.3,.3,.42,36,48,1,'#2a1208');const p=P(0,0,52);gBox(x,P,-.5,.5,-.5,.5,52,55,SS,null);hChhatri(x,p[0],p[1],1.15,tc);return}
 if(type==='fortress'){gBox(x,P,-1.9,1.9,-1.9,1.9,0,30,RS,'stone');gMerlons(x,P,-1.9,1.9,-1.9,1.9,30,7,SS);hArches(x,P,-.35,.35,1.9,0,26,1,'#2a1208');
  for(const[u,v]of[[1.75,1.75],[1.75,-1.75],[-1.75,1.75]]){const p=P(u,v,0);gBox(x,P,u-.32,u+.32,v-.32,v+.32,0,40,SS,'stone');const t=P(u,v,40);hDome(x,t[0],t[1],10,WH)}
  const c=P(-.3,-.3,30);gBox(x,P,-.8,.4,-.8,.4,30,46,SS,'stone');hDome(x,c[0],c[1]-16,15,WH);gFlag(x,...P(1.9,-1.9,37),tc,32);return}
 if(type==='wonder'){const zt=gSteps(x,P,2.42,2.35,4,3.4,SS);gBox(x,P,-1.4,1.6,-1.6,1.6,zt,zt+30,SS,'stone');gColonnade(x,P,1.55,1.5,zt,zt+30,7,7,2.8);gBox(x,P,-1.45,1.65,-1.65,1.65,zt+30,zt+36,GD,null);
  const g=P(1.75,0,0);for(let i=0;i<7;i++){gBox(x,P,1.55-i*.04,2.15-i*.04,-.6+i*.07,.6-i*.07,i*8,(i+1)*8,i%2?RS:SS,i?null:'stone')}
  for(const[u,v,w,h]of[[-.6,-.6,30,90],[.6,-1.1,18,56],[-1.1,.6,18,56]]){const p=P(u,v,zt+36);hShikhara(x,p[0],p[1],w,h,[GD[0],GD[1],GD[2]])}
  gFlag(x,...P(-1.45,1.65,zt+36),tc,36);gFlag(x,...P(1.6,-1.65,zt+36),tc,36);return}
 if(NEWB[type])return newBld(x,type,'hin',cx,cy,s,tc);
 gBox(x,P,-.8,.8,-.8,.8,0,20,RS,'stone')}
// ---------- Estábulo, Oficina de Cerco e Mercado, no estilo de cada civilização ----------
const NEWB={stable:1,siegews:1,market:1};
const CIVSTY={greg:{w:GK.pla,b:GK.sto,tex:'plaster',roof:'gable',rc:GK.tc,awn:['#c0392b','#f4ecd8']},egito:{w:['#f0d8a0','#d8bc80','#a88c58'],b:['#e0c48a','#c8a868','#98784a'],tex:'stone',roof:'flat',rc:['#3b6fb6','#2a5a9a','#1a3a6a'],awn:['#1f4fa8','#f4ecd8']},
 nord:{w:['#b08050','#80583a','#523620'],b:['#9a968e','#7a766e','#5a564e'],tex:'wood',roof:'steep',rc:['#5a4a3a','#3a2e22','#201810'],awn:['#2a6a3a','#e8dcc0']},azt:{w:['#d8c4a8','#b8a488','#8a7658'],b:['#c8b498','#a89478','#7a6a50'],tex:'stone',roof:'step',rc:['#2f9e6a','#1e7a4e','#0e4a2e'],awn:['#2f9e6a','#e0b33a']},
 jap:{w:JPK.wd,b:JPK.st,tex:'wood',roof:'jap',rc:JPK.rf,awn:['#b0242a','#fbf8f0']},hin:{w:HDK.rs,b:HDK.ss,tex:'stone',roof:'hin',rc:HDK.ss,awn:[HDK.sf,'#fbf2e2']}};
function civRoof(x,P,civ,u0,u1,v0,v1,z,tc){const S=CIVSTY[civ];if(S.roof==='gable')return gRoof(x,P,u0,u1,v0,v1,z,16,S.rc,{});if(S.roof==='steep')return gRoof(x,P,u0,u1,v0,v1,z,26,S.rc,{});if(S.roof==='jap')return jRoof(x,P,u0,u1,v0,v1,z,16,S.rc,{ov:.24,lift:5});
 gBox(x,P,u0-.06,u1+.06,v0-.06,v1+.06,z,z+4,S.roof==='hin'?HDK.rs:S.rc,null);if(S.roof==='step'){gBox(x,P,u0+.15,u1-.15,v0+.15,v1-.15,z+4,z+8,S.b,null);gMerlons(x,P,u0,u1,v0,v1,z+4,3,S.rc)}
 if(S.roof==='hin'){const p=P((u0+u1)/2,(v0+v1)/2,z+4);hDome(x,p[0],p[1],8,HDK.wh)}if(S.roof==='flat'){x.strokeStyle='#e0b33a';x.lineWidth=1.2;x.beginPath();x.moveTo(...P(u0-.06,v1+.06,z+2));x.lineTo(...P(u1+.06,v1+.06,z+2));x.lineTo(...P(u1+.06,v0-.06,z+2));x.stroke()}}
function stall(x,P,u,v,c1,c2,goods){const p=[P(u-.28,v-.22,0),P(u+.28,v-.22,0),P(u+.28,v+.22,0),P(u-.28,v+.22,0)];for(const q of[p[1],p[2],p[3]]){limb(x,q,[q[0],q[1]-18],.8,.8,'#5a3a1a',.4)}
 gBox(x,P,u-.24,u+.24,v-.18,v+.18,0,7,GK.wd,'wood');goods(x,P(u,v,7));
 const a=[P(u-.32,v-.26,20),P(u+.32,v-.26,20),P(u+.32,v+.3,15),P(u-.32,v+.3,15)];x.save();gPoly(x,a,c1,.8);gPoly(x,a);x.clip();x.fillStyle=c2;for(let i=0;i<4;i++){const t=(i+.25)/4,t2=(i+.6)/4;gPoly(x,[[a[3][0]+(a[2][0]-a[3][0])*t,a[3][1]+(a[2][1]-a[3][1])*t],[a[3][0]+(a[2][0]-a[3][0])*t2,a[3][1]+(a[2][1]-a[3][1])*t2],[a[0][0]+(a[1][0]-a[0][0])*t2,a[0][1]+(a[1][1]-a[0][1])*t2],[a[0][0]+(a[1][0]-a[0][0])*t,a[0][1]+(a[1][1]-a[0][1])*t]],c2)}x.restore()}
function newBld(x,type,civ,cx,cy,s,tc){const P=gP(cx,cy),S=CIVSTY[civ]||CIVSTY.greg;
 if(type==='stable'){gBox(x,P,-1.2,1.2,-1.0,.15,0,3,S.b,'stone');gBox(x,P,-1.12,1.12,-.92,.08,3,24,S.w,S.tex);
  for(let i=0;i<4;i++){const u0=-1.0+i*.55,u1=u0+.36;gPoly(x,[P(u0,.08,3),P(u1,.08,3),P(u1,.08,15),P((u0+u1)/2,.08,19),P(u0,.08,15)],'#2a1a0e',.8);gPoly(x,[P(u0,.08,3),P(u1,.08,3),P(u1,.08,9),P(u0,.08,9)],'#7a5a32',.5)}
  civRoof(x,P,civ,-1.12,1.12,-.92,.08,24,tc);
  for(let i=0;i<7;i++){const p=P(-1.15+i*.38,.95,0);limb(x,[p[0],p[1]],[p[0],p[1]-10],.9,.9,'#6a4a2a',.4)}x.strokeStyle='#7a5a32';x.lineWidth=1.6;for(const z of[4,8]){x.beginPath();x.moveTo(...P(-1.15,.95,z));x.lineTo(...P(1.13,.95,z));x.stroke()}
  hayBale(x,P,.95,.5);hayBale(x,P,.7,.62);gBox(x,P,-.6,-.1,.42,.56,0,5,GK.wd,'wood');gPoly(x,[P(-.58,.44,5),P(-.12,.44,5),P(-.12,.54,5),P(-.58,.54,5)],'#5a9ac8',0);
  const hp=P(.2,.55,0);ell(x,hp[0],hp[1]-12,7,4.6);fst(x,'#8a5a30',.8);limb(x,[hp[0]+5,hp[1]-14],[hp[0]+11,hp[1]-22],2.4,2,'#8a5a30',.7);ell(x,hp[0]+12,hp[1]-23,3,2.2);fst(x,'#8a5a30',.7);for(const dx of[-4,4])limb(x,[hp[0]+dx,hp[1]-10],[hp[0]+dx,hp[1]-2],1.2,1,'#6a4020',.5);
  gFlag(x,...P(1.12,-.92,24),tc,22);return}
 if(type==='siegews'){gBox(x,P,-1.25,1.25,-1.15,1.15,0,3,S.b,'stone');for(const[u,v]of[[-1.05,-.95],[1.05,-.95],[-1.05,.95],[1.05,.95]]){const p=P(u,v,3);limb(x,[p[0],p[1]],[p[0],p[1]-26],2.2,2,lg(x,p[0]-2,0,p[0]+2,0,[S.w[0],S.w[2]]),.8)}
  gBox(x,P,-1.12,1.12,-1.02,-.7,3,22,S.w,S.tex);
  const c=P(.1,.15,3);x.save();x.translate(c[0],c[1]);x.scale(.62,.62);drawCat(x,{atk:0,walk:false,ph:0,bob:0},tc);x.restore();
  for(let i=0;i<4;i++){const p=P(-.8+i*.06,.75-i*.02,i*3);gPoly(x,[[p[0]-12,p[1]],[p[0]+10,p[1]-6],[p[0]+10,p[1]-3],[p[0]-12,p[1]+3]],i%2?'#a07a50':'#8a6440',.5)}
  const g=P(.85,.7,0);ell(x,g[0],g[1]-8,7,7);fst(x,'#6a4a2a',1);ell(x,g[0],g[1]-8,3,3);fst(x,'#3a2614',.6);
  civRoof(x,P,civ,-1.12,1.12,-1.02,1.02,26,tc);gFlag(x,...P(1.12,-1.02,26),tc,22);return}
 if(type==='market'){gBox(x,P,-1.3,1.3,-1.3,1.3,0,2,S.b,'stone');gBox(x,P,-1.1,.2,-1.1,-.55,2,22,S.w,S.tex);civRoof(x,P,civ,-1.1,.2,-1.1,-.55,22,tc);
  const fr=(x,p)=>{for(let i=0;i<5;i++){ell(x,p[0]-6+i*3,p[1]-2,1.8,1.6);fst(x,['#e84a3a','#f0c040','#7ac84a','#f08a2a','#c84a8a'][i],.3)}},am=(x,p)=>{for(let i=0;i<3;i++){ell(x,p[0]-4+i*4,p[1]-4,1.8,3.2);fst(x,lg(x,0,p[1]-7,0,p[1],['#d88a4a','#8a4a1a']),.4)}},cl=(x,p)=>{for(let i=0;i<3;i++){gPoly(x,[[p[0]-6+i*4,p[1]],[p[0]-3+i*4,p[1]],[p[0]-3+i*4,p[1]-5],[p[0]-6+i*4,p[1]-5]],['#2a5ab8','#c0392b','#e8b83a'][i],.3)}};
  stall(x,P,.65,-.7,S.awn[0],S.awn[1],fr);stall(x,P,-.5,.55,S.awn[1],S.awn[0],am);stall(x,P,.75,.6,S.awn[0],S.awn[1],cl);
  gCrate(x,P,-.95,.05,.12);gCrate(x,P,-.75,-.05,.1);const f=P(0,0,2);x.fillStyle='#3a2a1a';x.fillRect(f[0]-1,f[1]-40,2,40);gFlag(x,f[0],f[1],tc,40);return}}
// despacho: novas civilizações e novas construções nas 4 originais
const bldSprCore=bldSpr;
bldSpr=function(type,civ,team){if(civ!=='jap'&&civ!=='hin'&&!NEWB[type])return bldSprCore(type,civ,team);
 SPRA['b'+type+civ+team]='b_'+type+'_'+civ;const B=BT[type],s=B.s,W=s*TW+20,H=s*TH+150;
 return sprite('b'+type+civ+team,W,H,(x,w,h)=>{const cx=w/2,cy=h-10-s*TH/2,tc=TEAMC[team];
  {const A=isoPts(cx+5,cy+3,s*1.07,s*1.07),A2=isoPts(cx+2,cy+1.5,s*1.04,s*1.04),B2=isoPts(cx,cy,s*1.01,s*1.01);x.save();if('filter' in x)x.filter='blur(4px)';poly(x,'rgba(0,0,0,.22)',A.n,A.e,A.s,A.o);x.filter='blur(1.5px)';poly(x,'rgba(10,8,2,.28)',A2.n,A2.e,A2.s,A2.o);x.restore();x.filter='none';if(type!=='farm')poly(x,'rgba(20,14,6,.3)',B2.n,B2.e,B2.s,B2.o)}
  if(civ==='jap')japBld(x,type,cx,cy,s,tc);else if(civ==='hin')hinBld(x,type,cx,cy,s,tc);else newBld(x,type,civ,cx,cy,s,tc)})};

// ================= Progressão em 6 Eras, novas construções, Arsenal completo, Mercado e regras de dano =================
// ---------- eras ----------
const AGE_MAX=6;
AGES[5]='Era Imperial';AGES[6]='Era dos Deuses';
AGECOST[5]={f:1400,g:1300,p:600,i:400};AGECOST[6]={f:2000,g:1800,p:900,i:700};AGETIME[5]=75;AGETIME[6]=90;
// ---------- construções ----------
Object.assign(BT,{
 stable:{n:'Estábulo',s:3,hp:1500,cost:{w:200,p:50},time:32,sight:6,trains:['scout','cav','elefante'],ic:'🐎',d:'Treina batedores e cavalaria (Elefantes de Guerra para os Hindus).',age:3},
 siegews:{n:'Oficina de Cerco',s:3,hp:1400,cost:{w:250,i:50},time:36,sight:6,trains:['siege','cat'],ic:'⚙',d:'Treina aríetes e catapultas para derrubar torres, fortalezas e maravilhas.',age:4},
 market:{n:'Mercado',s:3,hp:1300,cost:{w:220,g:60},time:34,sight:6,ic:'⚖',d:'Troca comida, madeira, pedra e ferro por ouro e vice-versa. Os preços mudam com cada troca.',age:2,market:1}});
BT.barracks.trains=['inf','arc','hero'];BT.barracks.d='Treina infantaria, arqueiros e heróis.';
BT.fortress.trains=['hero','elite'];BT.fortress.age=4;BT.fortress.d='Defesa poderosa. Treina heróis e, na Era Imperial, tropas de elite.';
BT.wonder.age=5;BT.wonder.d='Era Imperial. Se ficar de pé por 3 minutos depois de pronta, você vence o jogo.';
BT.house.d='+10 de população (máximo 100).';
UT.cav.age=3;UT.siege.age=4;UT.scout.age=0;
const BUILD_LIST=['house','store','farm','dock','barracks','market','temple','armory','tower','stable','fortress','siegews','wonder'];
// ---------- Arsenal: linhas por era (só o nível mais alto de cada linha vale) ----------
['armas1','armas2','armad1','armad2','muralha'].forEach(k=>delete TECHS[k]);
Object.assign(TECHS,{
 forja1:{n:'Forja de Armas I',age:2,cost:{f:150,g:100},time:30,eff:{humAtk:1.1},ic:'🗡',line:'forja',lv:1,note:'Nível I'},
 forja2:{n:'Forja de Armas II',age:3,req:'forja1',cost:{f:300,g:180,i:100},time:38,eff:{humAtk:1.15},ic:'🗡',line:'forja',lv:2,note:'Nível II, substitui o anterior'},
 forja3:{n:'Forja de Armas III',age:4,req:'forja2',cost:{f:450,g:300,i:200},time:46,eff:{humAtk:1.2},ic:'⚔',line:'forja',lv:3,note:'Nível III, substitui o anterior'},
 forja4:{n:'Forja de Armas IV',age:5,req:'forja3',cost:{f:650,g:450,i:300},time:55,eff:{humAtk:1.25},ic:'⚔',line:'forja',lv:4,note:'Nível IV, substitui o anterior'},
 armad1:{n:'Armaduras e Escudos I',age:2,cost:{f:150,p:80},time:30,eff:{humArm:1,arrowRes:.95},ic:'🛡',line:'armad',lv:1,note:'Nível I'},
 armad2:{n:'Armaduras e Escudos II',age:3,req:'armad1',cost:{f:280,p:150,i:100},time:38,eff:{humArm:2,arrowRes:.92},ic:'🛡',line:'armad',lv:2,note:'Nível II, substitui o anterior'},
 armad3:{n:'Armaduras e Escudos III',age:4,req:'armad2',cost:{f:420,p:250,i:200},time:46,eff:{humArm:3,arrowRes:.88},ic:'🛡',line:'armad',lv:3,note:'Nível III, substitui o anterior'},
 armad4:{n:'Armaduras e Escudos IV',age:5,req:'armad3',cost:{f:600,p:350,i:300},time:55,eff:{humArm:4,arrowRes:.85},ic:'🛡',line:'armad',lv:4,note:'Nível IV, substitui o anterior'},
 metal:{n:'Metalurgia de Ferro e Aço',age:3,cost:{w:200,i:200},time:40,eff:{heavyDmg:1.2,bldDmg:1.2},ic:'⚒'},
 fogo:{n:'Flechas de Fogo e Pontas Perfurantes',age:3,cost:{w:250,g:150},time:40,eff:{arcBld:1.4,arcHeavy:1.15},ic:'🔥'},
 marcha:{n:'Táticas de Formação e Marcha',age:3,cost:{f:250,g:150},time:36,eff:{milSpd:1.1,ccRes:.75},ic:'🥁'},
 engenharia:{n:'Engenharia de Cerco e Fortificação',age:4,cost:{w:400,p:400},time:50,eff:{bldHp:1.2,siegeAtk:1.25},ic:'🧱'},
 lendaria:{n:'Treinamento Lendário',age:5,cost:{f:700,g:600},time:55,eff:{humHp:1.1,mythHp:1.1},ic:'🏅'},
 colheita:{n:'Ferramentas Lendárias',age:5,cost:{w:500,g:400},time:50,eff:{gather:1.1},ic:'⛏'},
 bencao6:{n:'Bênção Bélica da 6ª Era',age:6,cost:{f:1000,g:1000,i:500},time:70,eff:{mythCd:.75,mythAtk:1.15,eliteAtk:1.2,eliteHp:1.2},ic:'✴'},
 suprema:{n:'Arsenal Supremo',age:6,cost:{w:800,g:800,i:600},time:65,eff:{humAtk:1.1,humArm:2},ic:'👑'}});
// ---------- chaves de bônus novas: textos, medição no diagnóstico e aplicação no motor ----------
Object.assign(MODDEF,{milRate:{who:'Unidades militares',what:'de velocidade de ataque',mode:'pct'},farm:{who:'Fazendas e pesca',what:'de produção',mode:'pct'},heavyHp:{who:'Unidades pesadas (cavalaria, heróis, elite e elefantes)',what:'de vida',mode:'pct'},
 arrowRes:{who:'Dano de projéteis sofrido por soldados',what:'',mode:'pct'},heavyDmg:{who:'Dano corpo a corpo contra alvos pesados',what:'',mode:'pct'},bldDmg:{who:'Dano corpo a corpo contra construções',what:'',mode:'pct'},
 arcBld:{who:'Dano de arqueiros contra construções',what:'',mode:'pct'},arcHeavy:{who:'Dano de arqueiros contra alvos pesados',what:'',mode:'pct'},ccRes:{who:'Duração de atordoamento e lentidão sofridos',what:'',mode:'pct'},
 siegeAtk:{who:'Unidades de cerco',what:'de ataque',mode:'pct'},mythCd:{who:'Recarga das skills míticas',what:'',mode:'pct'},eliteAtk:{who:'Tropas de elite',what:'de ataque',mode:'pct'},eliteHp:{who:'Tropas de elite',what:'de vida',mode:'pct'}});
const HUMC={inf:1,arc:1,cav:1,hero:1};
function isHeavy(e){if(!e||e.s)return false;const T=UT[e.type]||{};return !!(T.heavy||T.arm>=4||e.cls==='myth'||e.cls==='siege')}
// multiplicador de dano entre atacante e alvo (pesquisas, bônus de civilização, elefantes contra construções)
function dmgMult(u,e){if(!G||!u||!e)return 1;const p=G.P[u.team],T=UT[u.type]||{},ranged=T.rng>0;let m=1;
 if(p&&p.pas){if(e.s){if(!ranged&&HUMC[u.cls])m*=pas(p,'bldDmg',1);if(u.cls==='arc')m*=pas(p,'arcBld',1)}else if(isHeavy(e)){if(!ranged&&HUMC[u.cls])m*=pas(p,'heavyDmg',1);if(u.cls==='arc')m*=pas(p,'arcHeavy',1)}}
 if(e.s&&T.bldBonus)m*=T.bldBonus;
 if(!e.s&&ranged&&HUMC[e.cls]){const pe=G.P[e.team];if(pe&&pe.pas)m*=pas(pe,'arrowRes',1)}return m}
function atkRateMul(u){const p=G&&G.P[u.team];return p&&p.pas&&MILCLS[u.cls]?pas(p,'milRate',1):1}
function mskCdMul(u){const p=G&&G.P[u.team];return p&&p.pas?pas(p,'mythCd',1):1}
function ccTick(u){const p=G.P[u.team];if(!p||!p.pas)return;const f=p.pas.ccRes;if(!f||f>=1)return;
 if(u.stun>G.t&&u.ccS!==u.stun){u.stun=G.t+(u.stun-G.t)*f;u.ccS=u.stun}if(u.slowT>G.t&&u.ccL!==u.slowT){u.slowT=G.t+(u.slowT-G.t)*f;u.ccL=u.slowT}}
Object.assign(AUD_MEAS,{
 milRate:p=>atkRateMul({cls:'inf',type:'inf',team:p.id}),farm:p=>gatherRate({team:p.id,st:'farm'},'f'),heavyHp:p=>unitMaxHp(p,'cav',1),
 arrowRes:p=>dmgMult({cls:'arc',type:'arc',team:6},{cls:'inf',type:'inf',team:p.id}),heavyDmg:p=>dmgMult({cls:'inf',type:'inf',team:p.id},{cls:'myth',type:'minotauro',team:6}),
 bldDmg:p=>dmgMult({cls:'inf',type:'inf',team:p.id},{s:1,type:'house',team:6}),arcBld:p=>dmgMult({cls:'arc',type:'arc',team:p.id},{s:1,type:'house',team:6}),
 arcHeavy:p=>dmgMult({cls:'arc',type:'arc',team:p.id},{cls:'myth',type:'minotauro',team:6}),ccRes:p=>{const u={team:p.id,stun:G.t+10};ccTick(u);return u.stun-G.t},
 siegeAtk:p=>stat({type:'siege',cls:'siege',team:p.id,age:1},'atk'),mythCd:p=>mskCdMul({team:p.id}),eliteAtk:p=>stat({type:'elite',cls:'inf',team:p.id,age:1},'atk'),eliteHp:p=>unitMaxHp(p,'elite',1)});
syncModTexts();
// ---------- Mercado: preços dinâmicos por jogador ----------
const MKT_K=['f','w','p','i'];
function mktOf(p){if(!p.mkt)p.mkt={f:1,w:1,p:1,i:1,t:G?G.t:0};return p.mkt}
function mktSellGold(p,k){return Math.max(10,Math.round(70*mktOf(p)[k]))}
function mktBuyCost(p,k){return Math.max(20,Math.round(130*mktOf(p)[k]))}
function marketTrade(p,c){const[,op,k]=c.split(':');if(!MKT_K.includes(k))return false;const M=mktOf(p);
 if(op==='s'){if((p[k]||0)<100)return false;const g=mktSellGold(p,k);p[k]-=100;p.g+=g;M[k]=Math.max(.4,M[k]*.95)}
 else if(op==='b'){const c2=mktBuyCost(p,k);if(p.g<c2)return false;p.g-=c2;p[k]=(p[k]||0)+100;M[k]=Math.min(2.5,M[k]*1.05)}else return false;
 if(p.id===ME)SFX.play('coin');return true}
function marketTick(p,dt){if(!p.mkt)return;for(const k of MKT_K){const v=p.mkt[k];p.mkt[k]=v+(1-v)*Math.min(1,dt*.01)}}
function marketBtns(p){let h='<p class="sub" style="grid-column:1/-1">Troca de 100 unidades. Vender barateia o recurso; comprar o encarece.</p>';
 for(const k of MKT_K){h+='<button data-c="mk:s:'+k+'"'+((p[k]||0)<100?' disabled':'')+' data-tip="Vender 100 de '+lc(RES_N[k]||k)+' por '+mktSellGold(p,k)+' de ouro"><b>'+RES_I[k]+'→🪙</b>Vender<span class="c">+'+mktSellGold(p,k)+' 🪙</span></button>';
  h+='<button data-c="mk:b:'+k+'"'+(p.g<mktBuyCost(p,k)?' disabled':'')+' data-tip="Comprar 100 de '+lc(RES_N[k]||k)+' por '+mktBuyCost(p,k)+' de ouro"><b>🪙→'+RES_I[k]+'</b>Comprar<span class="c">−'+mktBuyCost(p,k)+' 🪙</span></button>'}return h}
// IA usa o mercado para equilibrar a economia
function aiMarket(ai,p,blds){if(!blds.some(b=>b.type==='market'&&b.done))return;ai.mktT=(ai.mktT||0)-1;if(ai.mktT>0)return;ai.mktT=8;
 const gNeed=p.age<AGE_MAX?(AGECOST[p.age+1].g||0):0,rich=MKT_K.filter(k=>p[k]>700&&!(p.age<AGE_MAX&&p[k]<(AGECOST[p.age+1][k]||0)+200)).sort((a,b)=>p[b]-p[a])[0],poor=MKT_K.filter(k=>p[k]<120)[0];
 if(rich&&p.g<Math.max(400,gNeed))marketTrade(p,'mk:s:'+rich);else if(poor&&p.g>900)marketTrade(p,'mk:b:'+poor)}
// ---------- regras de produção: unidades exclusivas de civilização ----------
function trainOK(p,k){const t=UT[k];return !!t&&(!t.civ||t.civ===p.civ)}

// ================= Mudança de Era atômica (1ª à 6ª) e desempenho do laço =================
// requisitos de construção por era (além do custo em recursos)
const AGEREQ={2:[],3:['temple'],4:['armory'],5:['fortress'],6:['siegews']};
function ageReqMissing(p,to){const req=AGEREQ[to]||[];const miss=req.filter(t=>!G.blds.some(b=>b.team===p.id&&b.type===t&&b.done&&!b.dead));return miss.map(t=>BT[t].n).join(', ')}
function ageReqOK(p,to){return!ageReqMissing(p,to)}
let AGE_ERR='';
function ownTC(p,tc){if(tc&&!tc.dead&&tc.done&&tc.team===p.id&&tc.type==='tc'&&G.blds.includes(tc))return tc;return G.blds.find(b=>b.team===p.id&&b.type==='tc'&&b.done&&!b.dead)||null}
// início: valida tudo antes de cobrar; uma única transição por vez
startAge=function(p,god,tc){AGE_ERR='';if(!G||!p||G.over){AGE_ERR='Partida encerrada.';return false}
 if(p.ageRes){AGE_ERR='Já está avançando para a '+AGES[p.ageRes.to]+'.';return false}
 if(p.age>=AGE_MAX){AGE_ERR='Você já está na '+AGES[AGE_MAX]+'.';return false}
 const to=p.age+1,opts=minorsOf(p,to)||[];if(!opts.length){AGE_ERR='Sem deuses disponíveis para a '+AGES[to]+'.';return false}
 if(!opts.includes(god))god=opts[0];
 const T=ownTC(p,tc);if(!T){AGE_ERR='É preciso um Centro da Cidade pronto.';return false}
 const miss=ageReqMissing(p,to);if(miss){AGE_ERR='Para a '+AGES[to]+' construa: '+miss+'.';return false}
 const c=AGECOST[to];if(!canPay(p,c)){AGE_ERR='Recursos insuficientes para a '+AGES[to]+' ('+missingTxt(p,c).toLowerCase()+').';return false}
 pay(p,c);p.ageRes={to,god,t:0,dur:AGETIME[to],tc:T.id,cost:c};
 const front=T.q[0];if(front&&front.k!=='age'){front.qt0=T.qt}T.q=T.q.filter(q=>q.k!=='age');T.q.unshift({k:'age',to,cost:c,god});T.qt=0;
 if(G)G.uiDirty=true;return true};
// conclusão: idempotente, aplica tudo de uma vez e só uma vez
function completeAge(p){const R=p.ageRes;if(!R)return false;p.ageRes=null;
 for(const b of G.blds)if(b.team===p.id&&b.q.length&&b.q[0].k==='age'){b.q.shift();b.qt=b.q[0]&&b.q[0].qt0?b.q[0].qt0:0;if(b.q[0])delete b.q[0].qt0}
 if(p.age>=R.to)return false;p.age=R.to;for(const u of G.units)if(u.team===p.id&&!u.dead)u.age=p.age;
 const g=GODS[R.god];if(g&&!p.gods.includes(R.god)){p.gods.push(R.god);if(g.power)p.powers.push({k:g.power,god:R.god,used:false});if(g.myth&&UT[g.myth]&&!p.myth.includes(g.myth))p.myth.push(g.myth)}
 recalcPas(p);recalcCap(p);
 if(p.id===ME){SFX.play('trumpet');msg('Você chegou à '+AGES[p.age]+(g?' com a bênção de '+g.n+'!'+(g.myth&&UT[g.myth]?' Criatura: '+UT[g.myth].n+'.':'')+(g.pn?' Poder: '+g.pn+'.':''):'!'),'g');try{renderPowers()}catch(e){}try{renderTop()}catch(e){}}
 else if(g)msg('O inimigo avançou para a '+AGES[p.age]+' ('+g.n+').','b');
 if(p.age===2&&!p.creature){const opts=(GODS[p.major].creatures||[]).filter(k=>UT[k]);if(opts.length){if(p.ai){p.creature=pick(opts);if(!p.myth.includes(p.creature))p.myth.unshift(p.creature)}else openCreaturePick()}}
 G.uiDirty=true;return true}
// progresso: só avança com um Centro da Cidade; sem nenhum, a transição é cancelada e o custo devolvido
function ageTick(p,dt){const R=p.ageRes;if(!R)return;if(!(R.dur>0)||!isFinite(R.t)){R.t=0;R.dur=AGETIME[R.to]||30}
 const T=G.blds.find(b=>b.id===R.tc&&!b.dead)||ownTC(p,null);if(!T){refund(p,R.cost||AGECOST[R.to]);p.ageRes=null;for(const b of G.blds)if(b.team===p.id)b.q=b.q.filter(q=>q.k!=='age');if(p.id===ME)msg('O avanço de era foi cancelado: sem Centro da Cidade. Recursos devolvidos.','b');return}
 if(T.id!==R.tc){R.tc=T.id;if(!T.q.length||T.q[0].k!=='age')T.q.unshift({k:'age',to:R.to,cost:R.cost,god:R.god})}
 R.t+=dt;if(R.t>=R.dur)completeAge(p)}
// ---------- desempenho ----------
// listas temporárias reaproveitadas e limpeza em intervalos (nada cresce sem limite)
const PERF={partsMax:260,fxMax:120,projMax:220,cleanT:0};
function perfClean(){if(!G)return;if(G.t-PERF.cleanT<1)return;PERF.cleanT=G.t;
 if(G.parts.length>PERF.partsMax)G.parts.splice(0,G.parts.length-PERF.partsMax);
 if(G.fx.length>PERF.fxMax)G.fx.splice(0,G.fx.length-PERF.fxMax);G.fx=G.fx.filter(f=>G.t-(f.t||0)<12);
 if(G.proj.length>PERF.projMax)G.proj.splice(0,G.proj.length-PERF.projMax);
 if(G.corpses.length)G.corpses=G.corpses.filter(c=>G.t-c.t<20);}

// ================= Pesca mais legível: barcos se espalham pelos cardumes, avisos e destaque =================
findFish=function(u,from){const c=boatComp(u);let best=null,bd=1e9;for(const r of G.res){if(r.k!=='fish'||r.amt<=0)continue;if(c>=0&&wcAt(r.x,r.y)!==c)continue;
 let busy=0;for(const o of G.units)if(o!==u&&o.cls==='boat'&&o.gres===r&&!o.dead)busy++;const d=hyp(r.x-from.x,r.y-from.y)+hyp(r.x-u.x,r.y-u.y)*.3+busy*7;if(d<bd&&d<80){bd=d;best=r}}return best};
const boatTickCore=boatTick;
boatTick=function(u,dt){boatTickCore(u,dt);
 for(const o of nearUnits(u.x,u.y,1)){if(o===u||o.cls!=='boat'||o.dead)continue;const dx=u.x-o.x,dy=u.y-o.y,d=hyp(dx,dy)||.01;if(d<.85){const k=(.85-d)*dt*3,nx=u.x+dx/d*k,ny=u.y+dy/d*k;if(!G.map.wblock[(ny|0)*N+(nx|0)]){u.x=nx;u.y=ny}}}
 if(u.team===ME&&u.st==='idle'&&!u.fishWarn&&G.t-(u.idleT||G.t)>3){u.fishWarn=1;const c=boatComp(u);const any=G.res.some(r=>r.k==='fish'&&r.amt>0&&wcAt(r.x,r.y)===c);
  msg(any?'⛵ Barco de pesca parado: clique num cardume para pescar.':'⛵ Não há mais peixes neste lago/rio. Construa uma doca em outra água com cardumes.','b')}
 if(u.st!=='idle')u.fishWarn=0};
// dica no painel da doca
const stateTxtCore=stateTxt;stateTxt=function(u){const s=stateTxtCore(u);if(u.cls==='boat'&&u.st==='fish'&&u.working)return'Pescando (+'+fmtN(boatRate(u))+' 🍖/s)';return s};

// ================= Posturas das tropas: ficar de guarda e proteger =================
let PROTECT_PICK=false;
function guardTick(){if(!G||G.t-(G.gT||0)<.4)return;G.gT=G.t;
 for(const u of G.units){const g=u.guard;if(!g||u.dead||u.hidden)continue;if(!MILCLS[u.cls]){u.guard=null;continue}let ax,ay;
  if(g.tgt){const t=g.tgt;if(t.dead||(t.s?!G.blds.includes(t):!G.units.includes(t))||t.hidden){u.guard=null;if(u.team===ME&&!g.warned){g.warned=1;msg('🤝 O alvo protegido se foi; tropas aguardando ordens.','')}continue}ax=t.x;ay=t.y}else{ax=g.x;ay=g.y}
  if(u.st==='attack'&&u.tgt&&!u.tgt.dead){if(hyp(u.tgt.x-ax,u.tgt.y-ay)>g.r+(g.hold?.3:3)){u.st='move';u.tgt=null;u.auto=false;orderMove(u,ax,ay,1)}continue}
  let best=null,bd=1e9;for(const o of nearUnits(ax,ay,g.r)){if(o.dead||o.hidden||!hostile(u.team,o.team))continue;if(o.team===2&&!(o.ast==='attack'))continue;if(u.team===ME&&!visibleTo(ME,o))continue;const d=hyp(o.x-u.x,o.y-u.y);if(d<bd){bd=d;best=o}}
  if(best){u.st='attack';u.tgt=best;u.auto=true;orderMove(u,best.x,best.y,stat(u,'rng')+.4);continue}
  if(u.st==='idle'||(u.st==='move'&&!u.goal)){const ox=g.tgt?((u.id%3)-1)*.9:0,oy=g.tgt?(((u.id/3|0)%3)-1)*.9:0,d=hyp(u.x-ax-ox,u.y-ay-oy);if(d>(g.tgt?1.6:1.2)){u.st='move';u.auto=false;orderMove(u,ax+ox,ay+oy,.5)}}}}
function setGuard(list){let n=0;list.forEach(u=>{if(u.team===ME&&MILCLS[u.cls]&&!u.dead){u.guard={x:u.x,y:u.y,r:5};u.st='idle';u.tgt=null;u.goal=null;u.path=null;n++}});return n}
const cmdUnitsPrev=cmdUnits;
cmdUnits=function(us,x,y,sh,pre){if(PROTECT_PICK){PROTECT_PICK=false;const t=pre!==undefined&&pre!==null?pre:entityAt(x,y,ME,false);
  if(t&&t.e&&t.e.team===ME&&(t.kind==='unit'||t.kind==='bld')){let n=0;us.forEach(u=>{if(u.team===ME&&MILCLS[u.cls]&&u!==t.e){u.guard={tgt:t.e,r:4.5};u.st='idle';u.tgt=null;n++}});
   msg('🤝 '+n+' unidade(s) protegendo '+(t.kind==='bld'?BT[t.e.type].n:uname(t.e.team,t.e.type))+'.','g');G.fx.push({k:'mark',x:t.e.x,y:t.e.y,t:G.t,col:'#7bc8ff'});renderPanel();return}
  msg('Escolha uma unidade ou construção sua para proteger.','b');return}
 (us||[]).forEach(u=>{if(u.team===ME)u.guard=null});return cmdUnitsPrev(us,x,y,sh,pre)};
const drawUnitPrev=drawUnit;
drawUnit=function(u){drawUnitPrev(u);if(u.healFx&&G.t-u.healFx<.9){const k=(G.t-u.healFx)/.9,sx=isoX(u.x,u.y),sy=isoY(u.x,u.y)-26-k*16;X.save();X.globalAlpha=1-k;X.fillStyle='#8ff0a8';X.font='bold 11px system-ui,sans-serif';X.textAlign='center';X.fillText('+',sx-5,sy);X.fillText('+',sx+5,sy+5);X.restore()}if(u.guard&&u.team===ME){const sx=isoX(u.x,u.y),sy=isoY(u.x,u.y)-(UT[u.type].cls==='cav'?40:32)*(UT[u.type].sc||1);X.save();X.font='10px system-ui,sans-serif';X.textAlign='center';X.globalAlpha=.9;X.fillText(u.guard.tgt?'🤝':'🛡',sx+10,sy);X.restore()}};
addEventListener('keydown',e=>{if(e.key==='Escape'&&PROTECT_PICK){PROTECT_PICK=false;msg('Proteção cancelada.')}if((e.key==='g'||e.key==='G')&&G&&!e.ctrlKey&&!e.metaKey&&sel.length){const n=setGuard(sel);if(n){msg('🛡 '+n+' unidade(s) de guarda neste local.','g');renderPanel()}}});


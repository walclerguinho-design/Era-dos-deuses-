/* ======================= render ======================= */
let hoverE=null;
function toScreen(x,y){return{x:(isoX(x,y)-CAM.x)*CAM.z+vw/2,y:(isoY(x,y)-CAM.y)*CAM.z+vh/2}}
function toWorld(sx,sy){const wx=(sx-vw/2)/CAM.z+CAM.x,wy=(sy-vh/2)/CAM.z+CAM.y;return{x:(wx/(TW/2)+wy/(TH/2))/2,y:(wy/(TH/2)-wx/(TW/2))/2}}
function bldDepth(b){return b.tx+b.ty+b.s*2-1}
function depthKey(x,y,k){const fx=Math.floor(x),fy=Math.floor(y);let best=k;
 for(let d=1;d<=3;d++){for(const[ax,ay]of[[fx-d,fy],[fx,fy-d],[fx-d,fy-d],[fx-d,fy-1],[fx-1,fy-d]]){if(ax<0||ay<0||ax>=N||ay>=N)continue;const b=G.bldAt[ay*N+ax];if(!b||BT[b.type].farm)continue;
  if((x>=b.tx+b.s-.02||y>=b.ty+b.s-.02)&&x>b.tx-.5&&y>b.ty-.5){const kk=bldDepth(b)+.05+(x+y)*.001;if(kk>best)best=kk}}}return best}
function render(){camInertia();selTrack();X.setTransform(1,0,0,1,0,0);X.fillStyle='#0b0805';X.fillRect(0,0,cv.width,cv.height);if(!G)return;
 let shx=0,shy=0;if(G.shake>0){shx=(R()-.5)*10;shy=(R()-.5)*8}
 const z=CAM.z*dpr,ox=(vw/2-CAM.x*CAM.z+shx)*dpr,oy=(vh/2-CAM.y*CAM.z+shy)*dpr;
 // terreno
 drawTerrainChunks(z,ox,oy);
 X.setTransform(z,0,0,z,ox,oy);
 // brilho da água
 X.strokeStyle='rgba(255,255,255,.45)';X.lineWidth=1;for(const sp of G.map.spark){const ph=(G.t*.35+sp.p)%1;if(ph>.5)continue;const px=sp.x+Math.sin(G.t*.3+sp.p*9)*.3,py=sp.y;const sx=isoX(px,py),sy=isoY(px,py);X.globalAlpha=Math.sin(ph/.5*Math.PI)*.9;X.beginPath();X.moveTo(sx-7,sy);X.quadraticCurveTo(sx,sy-2,sx+7,sy);X.stroke()}X.globalAlpha=1;
 // área visível
 const tl=toWorld(-100,-150),br=toWorld(vw+100,vh+250),tr=toWorld(vw+100,-150),bl=toWorld(-100,vh+250);const minS=Math.min(tl.x+tl.y,tr.x+tr.y)-2,maxS=Math.max(br.x+br.y,bl.x+bl.y)+2,minD=Math.min(tl.x-tl.y,bl.x-bl.y)-2,maxD=Math.max(tr.x-tr.y,br.x-br.y)+2;
 const onScr=(x,y)=>{const s=x+y,d=x-y;return s>=minS&&s<=maxS&&d>=minD&&d<=maxD};
 drawPatios(onScr);drawBldContact(onScr);drawResGrounds(onScr);drawWaterFx(onScr);
 // fazendas e cadáveres (chão)
 const items=[];
 const bKey=bldDepth,depthAt=depthKey;
 for(const b of G.blds){if(!onScr(b.x,b.y))continue;if(b.team!==ME&&!G.exp[(b.ty|0)*N+(b.tx|0)])continue;if(BT[b.type].farm){drawBld(b);continue}items.push([bKey(b),()=>drawBld(b)])}
 for(const c of G.corpses){if(!onScr(c.x,c.y)||!G.vis[(c.y|0)*N+(c.x|0)])continue;if(UT[c.type]&&UT[c.type].cls==='animal')continue;const a=1-(G.t-c.t)/20;const s=toScreenW(c.x,c.y);X.globalAlpha=a*.8;X.fillStyle=isPl(c.team)?TEAMC[c.team]:'#a06a3a';X.beginPath();X.ellipse(s.x,s.y-2,8,3,0,0,7);X.fill();X.fillStyle='#5a1a1a';X.beginPath();X.ellipse(s.x+3,s.y,6,2,0,0,7);X.fill();X.globalAlpha=1}
 for(const r of G.res){if(!onScr(r.x,r.y)||!G.exp[(r.y|0)*N+(r.x|0)])continue;if(r.k==='fish'||r.k==='carcass'){drawRes(r);continue}items.push([depthAt(r.x,r.y,r.x+r.y),()=>drawRes(r)])}
 for(const d of G.deco){if(!onScr(d.x,d.y)||!G.exp[(d.y|0)*N+(d.x|0)])continue;items.push([depthAt(d.x,d.y,d.x+d.y),()=>drawDeco(d)])}
 for(const u of G.units){if(u.dead||u.hidden||!onScr(u.x,u.y))continue;if(u.team!==ME&&!G.vis[(clamp(u.y|0,0,N-1))*N+clamp(u.x|0,0,N-1)])continue;if(u.team!==ME&&u.hideF>G.t)continue;items.push([(UT[u.type]&&UT[u.type].fly)?1e7+u.x+u.y:depthAt(u.x,u.y,u.x+u.y+.2),()=>drawUnitFull(u)])}
 relicItems(items,depthAt);vfxItems(items);items.sort((a,b)=>a[0]-b[0]);for(const it of items)it[1](it[2]);
 // projéteis e partículas antigas (as partículas entram na lista ordenada)
 drawProj2();
 drawFx();
 // névoa
 drawFogLow(z,ox,oy);
 X.setTransform(z,0,0,z,ox,oy);drawMapEdge();
 // pontos de encontro e fantasma de construção
 for(const b of sel)if(b.s&&b.rally&&b.team===ME){const s=toScreenW(b.rally.x,b.rally.y);X.strokeStyle='rgba(255,255,255,.4)';X.setLineDash([4,4]);X.beginPath();const bs=toScreenW(b.x,b.y);X.moveTo(bs.x,bs.y);X.lineTo(s.x,s.y);X.stroke();X.setLineDash([]);flagAt(s.x,s.y,TEAMC[ME])}
 if(placing&&ghost){const B=BT[placing],ok=canPlace(placing,ghost.x,ghost.y,ME);const sp=bldSpr(placing,G.P[ME].civ,ME);const cx=isoX(ghost.x+B.s/2,ghost.y+B.s/2),cy=isoY(ghost.x+B.s/2,ghost.y+B.s/2);
  X.globalAlpha=.6;X.drawImage(sp.c,cx-sp.w/2,cy+B.s*TH/2+10-sp.h,sp.w,sp.h);X.globalAlpha=1;X.fillStyle=ok?'rgba(80,220,100,.3)':'rgba(240,60,50,.35)';X.strokeStyle=ok?'#7bd88f':'#ff5b4b';X.lineWidth=2;diamond(ghost.x,ghost.y,B.s);X.fill();X.stroke();if(placing==='wall')drawWallGhost();else drawPlaceHelp(B,ghost.x,ghost.y,ok)}
 // poder armado
 if((armedPower!==null||armedAbil!==null)&&pointer){const w=toWorld(pointer.x,pointer.y);const s=toScreenW(w.x,w.y);X.strokeStyle='#f2c94c';X.lineWidth=2;X.setLineDash([6,4]);X.beginPath();X.ellipse(s.x,s.y,4.5*TW/2,4.5*TH/2,0,0,7);X.stroke();X.setLineDash([])}
 // caixa de seleção
 X.setTransform(dpr,0,0,dpr,0,0);
 if(boxSel){X.strokeStyle='#7bd88f';X.fillStyle='rgba(123,216,143,.12)';X.lineWidth=1.5;const x0=Math.min(boxSel.x0,boxSel.x1),y0=Math.min(boxSel.y0,boxSel.y1);X.fillRect(x0,y0,Math.abs(boxSel.x1-boxSel.x0),Math.abs(boxSel.y1-boxSel.y0));X.strokeRect(x0,y0,Math.abs(boxSel.x1-boxSel.x0),Math.abs(boxSel.y1-boxSel.y0))}
 if(G.raining&&G.raining>G.t){X.strokeStyle='rgba(180,210,255,.5)';X.lineWidth=1;X.beginPath();for(let k=0;k<120;k++){const x=(k*97+G.t*300)%vw,y=(k*57+G.t*700)%vh;X.moveTo(x,y);X.lineTo(x-3,y+10)}X.stroke()}}
function toScreenW(x,y){return{x:isoX(x,y),y:isoY(x,y)}}
function diamond(tx,ty,s){X.beginPath();X.moveTo(isoX(tx,ty),isoY(tx,ty));X.lineTo(isoX(tx+s,ty),isoY(tx+s,ty));X.lineTo(isoX(tx+s,ty+s),isoY(tx+s,ty+s));X.lineTo(isoX(tx,ty+s),isoY(tx,ty+s));X.closePath()}
function flagAt(x,y,col){X.fillStyle='#3a2a1a';X.fillRect(x-1,y-22,2,22);X.fillStyle=col;X.beginPath();X.moveTo(x+1,y-22);X.lineTo(x+14,y-17);X.lineTo(x+1,y-12);X.fill()}
function drawRes(r){const s=toScreenW(r.x,r.y);let sp;
 if(r.k==='tree'&&(tileAt(r.x,r.y)===5||tileAt(r.x,r.y)===3&&r.x+r.y<75*MK)){sp=palmSpr(r.v%2);const sw=resSway(r);if(sw){X.save();X.translate(s.x,s.y+6);X.rotate(sw);X.drawImage(sp.c,-sp.w/2,-sp.h,sp.w,sp.h);X.restore()}else X.drawImage(sp.c,s.x-sp.w/2,s.y-sp.h+6,sp.w,sp.h)}
 else if(r.k==='fish')drawFish(r,s);
 else if(r.k==='tree'){sp=treeSpr(treeVar(r));const sw=resSway(r);if(sw){X.save();X.translate(s.x,s.y+8);X.rotate(sw);X.drawImage(sp.c,-sp.w/2,-sp.h,sp.w,sp.h);X.restore()}else X.drawImage(sp.c,s.x-sp.w/2,s.y-sp.h+8,sp.w,sp.h)}
 else if(r.k==='gold'){sp=goldSpr();const sc=.6+.4*r.amt/r.max;X.drawImage(sp.c,s.x+resJolt(r)-sp.w*sc/2,s.y-sp.h*sc+10*sc,sp.w*sc,sp.h*sc);if(Math.floor(G.t*2+r.id)%7===0){X.fillStyle='#fff';X.fillRect(s.x+(h2(r.id,G.t|0,1)-.5)*30,s.y-14,2,2)}}
 else if(r.k==='stone'||r.k==='iron'){sp=r.k==='iron'?ironSpr():stoneSpr();const sc=.6+.4*r.amt/r.max;X.drawImage(sp.c,s.x+resJolt(r)-sp.w*sc/2,s.y-sp.h*sc+10*sc,sp.w*sc,sp.h*sc);if(r.k==='iron'&&Math.floor(G.t*2+r.id)%9===0){X.fillStyle='#eef6ff';X.fillRect(s.x+(h2(r.id,G.t|0,1)-.5)*28,s.y-12,2,2)}}
 else if(r.k==='bush'){sp=bushSpr(r.amt>100?2:r.amt>40?1:0);X.drawImage(sp.c,s.x-sp.w/2,s.y-sp.h+6,sp.w,sp.h)}
 else if(r.k==='carcass')drawCarcass(r,s);
 if(selRes===r){X.save();X.fillStyle='#f2c94c';X.globalAlpha=.14;X.beginPath();X.ellipse(s.x,s.y,20,10,0,0,7);X.fill();X.globalAlpha=1;X.strokeStyle='#f2c94c';X.lineWidth=1.6;X.stroke();X.restore()}hlRing(r)}
function drawBld(b){drawDockWater(b);const sp=bldSpr(b.type,G.P[b.team].civ,b.team);const cx=isoX(b.x,b.y),cy=isoY(b.x,b.y),by=cy+b.s*TH/2+10;
 if(sel.includes(b))selDiamondBld(b);hlRing(b);
 if(!b.done){X.save();const vis=b.prog;X.beginPath();X.rect(cx-sp.w/2,bldCut(sp,by,vis),sp.w,sp.h);X.clip();X.globalAlpha=.55+.45*vis;X.drawImage(sp.c,cx-sp.w/2,by-sp.h,sp.w,sp.h);X.restore();
  X.save();X.setLineDash([5,4]);X.strokeStyle=b.team===ME?'#f2e3b0':'#ffb0a0';X.lineWidth=1.5;diamond(b.tx,b.ty,b.s);X.stroke();X.restore();X.fillStyle='#a87a4a';X.fillRect(cx-b.s*16,by-16,10,6);X.fillStyle='#8a8780';X.fillRect(cx+b.s*10,by-15,9,5);X.fillRect(cx+b.s*10+2,by-19,6,4);
  X.strokeStyle='#8a6a3a';X.lineWidth=2;for(let k=-1;k<=1;k++){X.beginPath();X.moveTo(cx+k*b.s*12,by-12);X.lineTo(cx+k*b.s*12,by-12-40*b.s*.6);X.stroke()}X.beginPath();X.moveTo(cx-b.s*14,by-12-20*b.s*.6);X.lineTo(cx+b.s*14,by-12-20*b.s*.6);X.stroke()}
 else X.drawImage(sp.c,cx-sp.w/2,by-sp.h,sp.w,sp.h);
 if(b.done&&b.hp<b.maxhp*.5)bldFire(b,cx,cy,by,sp);
 if(b.hp<b.maxhp||sel.includes(b))hpBar(cx,by-sp.h+50,b.hp/b.maxhp,46,b.team);
 if(b.gar.length){X.fillStyle='#000a';X.fillRect(cx-14,cy-12,28,14);X.fillStyle='#fff';X.font='bold 10px sans-serif';X.textAlign='center';X.fillText((b.type==='hospital'?'⚕':'🔔')+b.gar.length,cx,cy-2)}}
function drawUnitFull(u){const s=toScreenW(u.x,u.y);if(sel.includes(u))selRingUnit(u,s);hlRing(u);
 drawUnit(u);mskDrawStatus(u,s);const t=UT[u.type];if(u.hp<u.maxhp||sel.includes(u)){const pk2=proKey(u),h=pk2?PRO_DEF[pk2].H*(PRO_DEF[pk2].k||.6)*Math.min(t.sc||1,1.2)-(PRO_DEF[pk2].k?2:8):t.arch?(t.arch==='giant'?50:40)*(t.sc||1):u.cls==='cav'?36:30;hpBar(s.x,s.y-h-6,u.hp/u.maxhp,t.cls==='myth'?30:20,u.team)}}
function hpBar(x,y,f,w,team){X.fillStyle='#000a';X.fillRect(x-w/2-1,y-1,w+2,5);X.fillStyle=team===ME?(f>.5?'#5ad16a':f>.25?'#f2c94c':'#ff5b4b'):team===2?'#ccc':'#ff5b4b';X.fillRect(x-w/2,y,w*clamp(f,0,1),3)}
function drawFx(){for(const f of G.fx){const s=toScreenW(f.x,f.y),a=G.t-f.t;
 if(f.k==='mark'){drawMarkFx(f,s,a)}
 else if(f.k==='txt'){X.globalAlpha=1-a/1.4;X.fillStyle='#fff';X.font='bold 11px sans-serif';X.textAlign='center';X.lineWidth=3;X.strokeStyle='#000';X.strokeText(f.txt,s.x,s.y-30-a*20);X.fillText(f.txt,s.x,s.y-30-a*20);X.globalAlpha=1}
 else if(f.k==='bolt'){if(a<.5){X.strokeStyle='#e7f5ff';X.lineWidth=f.big?5:3;X.shadowColor='#74c0fc';X.shadowBlur=20;X.beginPath();let x=s.x+(R()-.5)*20,y=s.y-500;X.moveTo(x,y);while(y<s.y){y+=30+R()*30;x+=(R()-.5)*40;X.lineTo(Math.min(y,s.y)===s.y?s.x:x,Math.min(y,s.y))}X.stroke();X.shadowBlur=0}X.fillStyle='rgba(200,230,255,'+Math.max(0,.5-a)+')';X.beginPath();X.ellipse(s.x,s.y,60,30,0,0,7);X.fill()}
 else if(f.k==='meteor'){const t2=(a)/f.delay;if(t2<1){const y=s.y-400*(1-t2),x=s.x+200*(1-t2);X.fillStyle='#ffb02a';X.shadowColor='#ff5b2a';X.shadowBlur=20;X.beginPath();X.arc(x,y,8,0,7);X.fill();X.shadowBlur=0;X.strokeStyle='rgba(255,140,40,.5)';X.lineWidth=6;X.beginPath();X.moveTo(x,y);X.lineTo(x+40,y-80);X.stroke()}else{const b=a-f.delay;X.fillStyle='rgba(255,120,40,'+Math.max(0,.7-b)+')';X.beginPath();X.ellipse(s.x,s.y,50*(.5+b),25*(.5+b),0,0,7);X.fill()}}
 else if(f.k==='healr'){for(let k=0;k<30;k++){const px=s.x+(h2(k,1,f.t*100|0)-.5)*TW*8,py=s.y+(h2(k,2,f.t*100|0)-.5)*TH*8,ph=(a*1.5+k*.07)%1;X.fillStyle='rgba(120,255,150,'+(1-ph)*.8+')';X.fillRect(px,py-80+ph*80,2,8)}X.strokeStyle='rgba(120,255,150,.5)';X.lineWidth=2;X.beginPath();X.ellipse(s.x,s.y,4.2*TW/2,4.2*TH/2,0,0,7);X.stroke()}
 else if(f.k==='quake'){X.strokeStyle='rgba(120,70,30,'+(1-a/8.5)+')';X.lineWidth=3;for(let k=0;k<6;k++){X.beginPath();X.moveTo(s.x,s.y);let x=s.x,y=s.y;for(let j=0;j<5;j++){x+=Math.cos(k)*20+(h2(k,j,1)-.5)*16;y+=Math.sin(k)*10+(h2(j,k,2)-.5)*8;X.lineTo(x,y)}X.stroke()}}
 else if(f.k==='freeze'||f.k==='armorfx'||f.k==='curse'||f.k==='wind'){const col=f.k==='freeze'?'160,220,255':f.k==='armorfx'?'255,215,90':f.k==='curse'?'90,40,120':'220,240,255';X.fillStyle='rgba('+col+','+Math.max(0,.45-a*.3)+')';X.beginPath();X.ellipse(s.x,s.y,(f.k==='armorfx'?6:4.5)*TW/2*(.6+a*.3),(f.k==='armorfx'?6:4.5)*TH/2*(.6+a*.3),0,0,7);X.fill();
  if(f.k==='wind'){X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=2;for(let k=0;k<5;k++){X.beginPath();X.arc(s.x,s.y-20,20+k*12+a*40,a*6+k,a*6+k+1.5);X.stroke()}}}
 else if(f.k==='poof'){X.fillStyle='rgba(220,220,255,'+Math.max(0,.6-a*.5)+')';X.beginPath();X.arc(s.x,s.y-10,8+a*14,0,7);X.fill()}
 else if(f.k==='shock'){X.strokeStyle=f.col;X.globalAlpha=Math.max(0,1-a*2);X.lineWidth=3;X.beginPath();X.ellipse(s.x,s.y,10+a*60,5+a*30,0,0,7);X.stroke();X.globalAlpha=1}}}

/* ======================= minimapa ======================= */
let MMBG=null;
function renderMiniOld(){const W=mm.width,H=mm.height;MX.setTransform(1,0,0,1,0,0);MX.fillStyle='#0b0805';MX.fillRect(0,0,W,H);
 // mapa em losango
 const s=W/N/2*0.98;MX.setTransform(s,s*.5*2*0.5,-s,s*.5*2*0.5,W/2,H*0.02);
 // reescala: losango centralizado
 MX.setTransform(s,s/2*1,-s,s/2*1,W/2,H/4);
 if(!MMBG){MMBG=document.createElement('canvas');MMBG.width=N;MMBG.height=N;const c=MMBG.getContext('2d');const cols=['#5f8f3a','#4c7a30','#8a6e44','#d8c58c','#2f6fa6','#e0c27a','#6e665e','#9a9284','#55693a','#6aa6b8'];for(let i=0;i<N*N;i++){c.fillStyle=cols[G.map.tile[i]];c.fillRect(i%N,(i/N)|0,1,1)}}
 MX.imageSmoothingEnabled=false;MX.drawImage(MMBG,0,0);
 for(const r of G.res){if(!G.exp[(r.y|0)*N+(r.x|0)])continue;MX.fillStyle=r.k==='tree'?'#1f4a1f':r.k==='gold'?'#ffd84a':r.k==='stone'?'#c8c8c8':r.k==='iron'?'#b0664a':r.k==='fish'?'#bfe6ff':'#e64a4a';MX.fillRect(r.x-.5,r.y-.5,1,1)}
 for(const b of G.blds){if(b.team!==ME&&!G.exp[(b.ty|0)*N+(b.tx|0)])continue;MX.fillStyle=TEAMC[b.team];MX.fillRect(b.tx,b.ty,b.s,b.s)}
 for(const u of G.units){if(u.dead||u.hidden)continue;if(u.team!==ME&&!G.vis[(clamp(u.y|0,0,N-1))*N+clamp(u.x|0,0,N-1)])continue;MX.fillStyle=isPl(u.team)?shade(TEAMC[u.team],1.3):'#ddd';MX.fillRect(u.x-.7,u.y-.7,1.4,1.4)}
 MX.globalAlpha=1;MX.drawImage(FOG,0,0);
 // câmera
 const c=[toWorld(0,0),toWorld(vw,0),toWorld(vw,vh),toWorld(0,vh)];MX.strokeStyle='#fff';MX.lineWidth=.6;MX.beginPath();c.forEach((p,i)=>i?MX.lineTo(p.x,p.y):MX.moveTo(p.x,p.y));MX.closePath();MX.stroke()}
function miniToWorld(px,py){const W=mm.width,H=mm.height,s=W/N/2*0.98;const a=s,b=s/2,c=-s,d=s/2,e=W/2,f=H/4;const x=px-e,y=py-f;const det=a*d-b*c;return{x:(d*x-c*y)/det,y:(-b*x+a*y)/det}}

/* ======================= interface ======================= */
let armedAbil=null;let sel=[],selRes=null,placing=null,ghost=null,armedPower=null,pointer=null,boxSel=null,boxMode=false;
function msg(t,c){const b=$('#msg'),d=document.createElement('div');d.className=c||'';d.textContent=t;b.prepend(d);while(b.children.length>3)b.lastChild.remove();setTimeout(()=>{d.style.opacity=0;setTimeout(()=>d.remove(),500)},5000)}
function renderTop(){const p=G.P[ME];const full=p.pop>=p.cap;
 $('#top').innerHTML='<span class="res" title="Comida">'+RES_I.f+' '+Math.floor(p.f)+'</span><span class="res" title="Madeira">'+RES_I.w+' '+Math.floor(p.w)+'</span><span class="res" title="Ouro">'+RES_I.g+' '+Math.floor(p.g)+'</span><span class="res" title="Pedra">'+RES_I.p+' '+Math.floor(p.p)+'</span><span class="res" title="Ferro">'+RES_I.i+' '+Math.floor(p.i||0)+'</span><span class="res" title="Favor divino">'+RES_I.fav+' '+Math.floor(p.fav)+'</span><span class="res pop'+(full?' full':'')+'" title="População">👥 '+p.pop+'/'+p.cap+'</span>'+
 (p.buffs.prosper>G.t?'<span class="res">✨ ouro x2 '+Math.ceil(p.buffs.prosper-G.t)+'s</span>':'')+(p.buffs.rain>G.t?'<span class="res">🌧 comida x2 '+Math.ceil(p.buffs.rain-G.t)+'s</span>':'')+
 (G.wonder&&!G.wonder.b.dead?'<span class="res" style="color:'+(G.wonder.team===ME?'#7bd88f':'#ff6b5b')+'">🏛 '+fmtT(Math.max(0,180-(G.t-G.wonder.t)))+'</span>':'')+'<span class="res" title="Adoração ao deus maior">🙏 '+p.wl+'/5</span><span class="age">'+AGES[p.age]+(p.ageRes?' → '+Math.floor(p.ageRes.t/p.ageRes.dur*100)+'%':'')+' · '+fmtT(G.t)+'</span><button class="tbtn" id="bSnd" title="Volume">'+(!SFX.on||SFX.vol<=0?'🔇':SFX.vol<1?'🔉':'🔊')+'</button><button class="tbtn" id="bSpd">'+speed+'x</button><button class="tbtn" id="bPause">'+(paused?'▶':'❚❚')+'</button>';
 $('#bSnd').onclick=()=>{SFX.init();SFX.setVol(!SFX.on||SFX.vol<=0?1:SFX.vol>=1?.5:0);renderTop()};$('#bSpd').onclick=()=>{speed=speed===1?2:speed===2?3:1;renderTop()};$('#bPause').onclick=()=>{paused=!paused;renderTop()}}
function renderPowers(){const p=G.P[ME];const nxt=p.wl<5?WOR[p.wl]:null,prev=WOR[p.wl-1];
 $('#pw').innerHTML=p.powers.map((w,i)=>'<button data-pw="'+i+'" class="'+(w.used?'used':'')+(armedPower===i?' arm':'')+'" aria-label="'+GODS[w.god].pn+'">'+POWERS[w.k].ic+'<small>'+GODS[w.god].pn+(w.used?' (usado)':'')+'</small></button>').join('')+
 '<div class="wor" title="Adoração"><b>'+GODS[p.major].ic+' '+p.wl+'</b><i style="width:'+(nxt?clamp((p.wor-prev)/(nxt-prev)*100,0,100):100)+'%"></i></div>'+
 abilities(p).map(({a,i,unlocked,ready})=>'<button data-ab="'+i+'" class="ab'+(unlocked?'':' lock')+(a.act&&unlocked&&!ready?' cd':'')+(armedAbil===i?' arm':'')+'" aria-label="'+a.n+'">'+(unlocked?(a.act?POWERS[a.act].ic:'✦'):'🔒')+(a.act&&unlocked&&!ready?'<em>'+Math.ceil(p.acd[i]-G.t)+'</em>':'')+'<small>'+a.n+(unlocked?'':' (adoração '+a.lv+')')+'</small></button>').join('');
 $('#pw').querySelectorAll('[data-pw]').forEach(b=>{b.onclick=()=>{const i=+b.dataset.pw,w=p.powers[i];if(w.used)return;armedAbil=null;if(TARGETED.includes(w.k)){armedPower=armedPower===i?null:i;placing=null;renderPowers();if(armedPower!==null)msg('Clique no mapa para usar '+GODS[w.god].pn+'.','g')}else{castPower(p,i,0,0);renderPowers()}};tipOn(b,()=>'<b>'+GODS[p.powers[+b.dataset.pw].god].pn+'</b><br>'+POWERS[p.powers[+b.dataset.pw].k].d+'<br><i>Poder divino de uso único.</i>')});
 $('#pw').querySelectorAll('[data-ab]').forEach(b=>{const i=+b.dataset.ab,a=GODS[p.major].abil[i];b.onclick=()=>{if(a.lv>p.wl){msg('Aumente a adoração a '+GODS[p.major].n+' para liberar '+a.n+'.');return}if(!a.act){msg(a.n+' é um bônus permanente: '+a.d+'.');return}if(p.acd[i]&&p.acd[i]>G.t)return;armedPower=null;if(TARGETED.includes(a.act)){armedAbil=armedAbil===i?null:i;placing=null;renderPowers();if(armedAbil!==null)msg('Clique no mapa para usar '+a.n+'.','g')}else castAbility(p,i,0,0)};
  tipOn(b,()=>'<b>'+a.n+'</b> · adoração '+a.lv+'<br>'+a.d+(a.act?'<br><i>Habilidade com recarga de '+a.cd+' s (efeito de meio poder).</i>':'<br><i>Bônus permanente.</i>')+(a.lv>p.wl?'<br>Adoração atual: '+Math.floor(p.wor)+' de '+WOR[a.lv-1]:''))})}
function tipOn(el,f){el.onmouseenter=e=>{const t=$('#tip');t.innerHTML=f();t.style.display='block';const r=el.getBoundingClientRect();t.style.left=Math.min(innerWidth-270,r.left)+'px';t.style.top=Math.max(4,r.top-t.offsetHeight-8)+'px'};el.onmouseleave=()=>$('#tip').style.display='none'}
function renderPanel(){const info=$('#info'),cmds=$('#cmds'),p=G.P[ME];$('#tip').style.display='none';
 if(!sel.length&&selRes){const r=selRes;info.innerHTML='<h3>'+({tree:'Árvore',gold:'Mina de Ouro',stone:'Mina de Pedra',iron:'Mina de Ferro',bush:'Arbusto de Frutas',carcass:'Carcaça'+(r.an?' de '+UT[r.an].n:''),fish:'Cardume de Peixes'})[r.k]+'</h3><div class="sub">'+RES_I[resKind(r)]+' '+Math.floor(r.amt)+' restantes</div>';cmds.innerHTML='';return}
 if(!sel.length){info.innerHTML='<h3>'+CIVS[p.civ].n+' · '+GODS[p.major].ic+' '+GODS[p.major].n+'</h3><div class="sub">Adoração nível '+p.wl+'/5 ('+Math.floor(p.wor)+(p.wl<5?' de '+WOR[p.wl]:'')+') · Criatura: '+(p.creature?UT[p.creature].n:'escolhida na Era Clássica')+'</div><div class="sub">Deuses: '+p.gods.map(g=>GODS[g].ic+' '+GODS[g].n).join(', ')+'</div><div class="sub">'+CIVS[p.civ].favTxt+'</div><div class="stats" style="margin-top:4px">'+p.gods.map(g=>'<span>'+GODS[g].pt+'</span>').join('')+'</div>';cmds.innerHTML='';return}
 const first=sel[0];
 if(first.s){const b=first,B=BT[b.type],own=b.team===ME;
  info.innerHTML='<h3>'+B.ic+' '+B.n+'</h3><div class="sub">'+(own?'':'Inimigo · ')+(b.done?'':'Em construção '+Math.floor(b.prog*100)+'%')+'</div><div class="hpb"><i style="width:'+b.hp/b.maxhp*100+'%"></i></div><div class="stats"><span>❤ '+Math.ceil(b.hp)+'/'+Math.ceil(b.maxhp)+'</span>'+(B.atk?'<span>🏹 '+B.atk+(b.gar.length?' +'+Math.ceil(b.gar.length*.5)+' flechas':'')+'</span>':'')+(b.type==='farm'?'<span>'+(b.farmer?'1 fazendeiro':'sem fazendeiro')+'</span>':'')+'</div>'+
  (own&&b.q.length?'<div class="qrow">'+b.q.map((q,i)=>'<span data-cq="'+i+'" title="Cancelar">'+(q.k==='age'?'⬆':q.k==='tech'?TECHS[q.id].ic:UT[q.k].ic)+(i===0?'<i style="width:'+(b.qt/(q.k==='age'?AGETIME[q.to]:q.k==='tech'?TECHS[q.id].time:UT[q.k].time)*100)+'%"></i>':'')+'</span>').join('')+'</div>'+(b.q[0].blocked?'<div class="sub" style="color:var(--bad)">População cheia: construa casas</div>':''):'');
  info.querySelectorAll('[data-cq]').forEach(s=>s.onclick=()=>{const i=+s.dataset.cq,q=b.q[i];if(q.k==='age'){p.ageRes=null}refund(p,q.cost);b.q.splice(i,1);if(i===0)b.qt=0;renderPanel()});
  if(!own||!b.done){cmds.innerHTML='';return}
  let h='';const btn=(id,ic,lbl,cost,dis,tip)=>{h+='<button data-c="'+id+'"'+(dis?' disabled':'')+' data-tip="'+(tip||'').replace(/"/g,'&quot;')+'"><b>'+ic+'</b>'+lbl+(cost?'<span class="c">'+cost+'</span>':'')+'</button>'};
  if(B.trains)B.trains.filter(k=>k==='myth'||trainOK(p,k)).forEach(k=>{if(k==='myth'){p.myth.forEach(m=>{const c=costOf(p,m);btn('t:'+m,UT[m].ic,UT[m].n,costTxt(c),!canPay(p,c)||b.q.length>=5,effTip(p,m)+'. Unidade mítica.')});if(!p.myth.length)h+='<p class="sub" style="grid-column:1/-1">Na Era Clássica você escolhe uma criatura do seu deus maior, e cada deus menor libera outra.</p>'}
   else{const t=UT[k],c=costOf(p,k),lock=t.age&&p.age<t.age;btn('t:'+k,t.ic,uname(ME,k),lock?'Era '+t.age:costTxt(c),lock||!canPay(p,c)||b.q.length>=5,effTip(p,k)+'. '+(k==='inf'?'Forte contra cavalaria.':k==='arc'?'Forte contra infantaria.':k==='cav'?'Forte contra arqueiros.':k==='hero'?'Herói: dano triplo contra criaturas míticas.':k==='siege'?'Aríete: destrói construções, fraco contra soldados.':k==='cat'?'Catapulta: atira pedras de longe contra construções.':k==='elefante'?'Elefante de Guerra: muita vida e dano extra contra construções.':k==='elite'?'Tropa de elite da Era Imperial.':k==='scout'?'Batedor rápido para explorar o mapa.':'Coleta, constrói e reza.'))}});
  if(B.techs)Object.keys(TECHS).forEach(k=>{const T=TECHS[k];if(!techFor(p,k)||p.techs.includes(k)||b.q.some(q=>q.id===k))return;const lock=T.age>p.age||(T.req&&!p.techs.includes(T.req));btn('r:'+k,T.ic,T.n,lock?'Era '+T.age:costTxt(T.cost),lock||!canPay(p,T.cost)||b.q.length>=5,T.n+': '+T.d)});
  if(b.type==='tc'){if(p.age<AGE_MAX&&!p.ageRes){const c=AGECOST[p.age+1],rq=ageReqMissing(p,p.age+1);btn('age','⬆',AGES[p.age+1],rq?'Falta: '+rq:costTxt(c),!canPay(p,c)||!!rq,'Avançar para a '+AGES[p.age+1]+'. '+(rq?'Requer: '+rq+'. ':'')+eraTxt(p.age+1)+'. Deus menor: '+(p.plan&&p.plan[p.age+1]?GODS[p.plan[p.age+1]].n:'à escolha')+'.')}btn('bell','🔔',b.gar.length?'Liberar':'Sino','',false,'Sino da cidade: aldeões próximos se abrigam e o centro atira mais flechas.')}
  if(B.market)h+=marketBtns(p);
  if(b.type==='hospital'&&b.done)h+='<button data-c="hosp" data-tip="Interna as tropas feridas próximas (até '+HOSP_CAP+'): curam 3× mais rápido e saem sozinhas quando saram."><b>⚕</b>Internar feridos<span class="c">'+b.gar.length+'/'+HOSP_CAP+'</span></button>'+(b.gar.length?'<button data-c="bell"><b>🚪</b>Liberar</button>':'')+'<p class="sub" style="grid-column:1/-1">Cura '+hospN(p)+' tropa(s) a cada '+fmtN(HOSP_T)+' s (+'+Math.round(hospAmt(p))+' de vida) num raio de '+HOSP_R+'.</p>';
  if(b.type==='temple'&&p.civ==='greg')h+='<p class="sub" style="grid-column:1/-1">Mande aldeões rezarem aqui (botão direito no templo) para gerar favor.</p>';
  cmds.innerHTML=h;bindCmds(b);return}
 if(selRes){selRes=null}
 const own=first.team===ME;const types={};sel.forEach(u=>types[u.type]=(types[u.type]||0)+1);
 if(sel.length===1){const u=first,t=UT[u.type];info.innerHTML='<h3>'+t.ic+' '+uname(u.team,u.type)+'</h3><div class="sub">'+(u.team===2?faInfo(u):own?stateTxt(u):'Inimigo')+'</div><div class="hpb"><i style="width:'+u.hp/u.maxhp*100+'%"></i></div><div class="stats"><span>❤ '+Math.ceil(u.hp)+'/'+Math.ceil(u.maxhp)+'</span><span>⚔ '+stat(u,'atk').toFixed(0)+'</span><span>🛡 '+stat(u,'arm')+'</span>'+(t.rng?'<span>🎯 '+stat(u,'rng').toFixed(1)+'</span>':'')+'<span>👟 '+stat(u,'spd').toFixed(1)+'</span>'+(u.carry?'<span>'+RES_I[u.carry.k]+' '+Math.floor(u.carry.n)+'/10</span>':'')+(u.tmp?'<span>⏳ '+Math.ceil(u.tmp-G.t)+'s</span>':'')+'</div>'+(t.cls==='myth'?mskInfo(u):'')}
 else info.innerHTML='<h3>'+sel.length+' unidades</h3><div class="selgrid">'+Object.keys(types).map(k=>'<span>'+UT[k].ic+' '+types[k]+'</span>').join('')+'</div>';
 if(!own){cmds.innerHTML='';return}
 let h='';const btn=(id,ic,lbl,cost,dis,tip)=>{h+='<button data-c="'+id+'"'+(dis?' disabled':'')+' data-tip="'+(tip||'').replace(/"/g,'&quot;')+'"><b>'+ic+'</b>'+lbl+(cost?'<span class="c">'+cost+'</span>':'')+'</button>'};
 if(sel.some(u=>u.cls==='vil'))BUILD_LIST.forEach(k=>{const B=BT[k],lock=B.age&&p.age<B.age;btn('b:'+k,B.ic,B.n,lock?'Era '+B.age:costTxt(B.cost),lock||!canPay(p,B.cost),B.n+': '+B.d)});
 if(sel.some(u=>u.cls==='myth'&&MSK[u.type]&&!u.isClone)){const mu=sel.filter(u=>u.cls==='myth'&&MSK[u.type]&&!u.isClone),rd=mu.filter(u=>mskReady(u)).length,au=mu.every(u=>u.mskAuto!==false),one=mu.length===1?MSK[mu[0].type]:null;btn('msk','✦',one?one.n:'Skills',rd+'/'+mu.length,rd===0,(one?one.n+': '+one.d:'Usa a skill das criaturas selecionadas')+' ('+rd+' pronta(s)).');btn('mska',au?'🔁':'⏸','Auto '+(au?'ligado':'desligado'),'',false,'Liga ou desliga o uso automático da skill mítica.')}if(sel.some(u=>MILCLS[u.cls])){const ag=sel.filter(u=>u.guard).length;btn('guard','🛡','Guarda',ag?ag+' em guarda':'',false,'Fica de guarda neste local (G): ataca inimigos que chegarem perto e volta ao posto.');btn('protect','🤝','Proteger','',false,'Escolha uma unidade ou construção aliada para escoltar e defender.');if(G.blds.some(o=>o.type==='hospital'&&o.team===ME&&o.done)&&sel.some(u=>canHeal(u)&&u.cls!=='vil'))btn('tohosp','⚕','Hospital','',false,'Leva as tropas feridas selecionadas para o hospital mais próximo.');if(IS_PC){btn('amove','⚔','Atacar-mover','Q',false,'Avança até o destino lutando com os inimigos do caminho (clique com o botão direito no destino).');btn('hold','⛔','Manter posição','Z',false,'Fica parado e só ataca quem entrar no alcance.')}}btn('stop','✋','Parar','',false,'Para o que estiver fazendo.');
 cmds.innerHTML=h;bindCmds(null)}
function stateTxt(u){if(u.cls==='animal'){const t=UT[u.type];return(({flee:'Fugindo',attack:'Atacando!',return:'Voltando ao território'})[u.ast]||(t.beh==='ambush'?'À espreita':'Pastando'))+' · '+t.food+' de comida · '+BEH_T[t.beh]}if(u.cls==='boat')return({fish:'Pescando',fdrop:'Levando peixe à doca',move:'Navegando'})[u.st]||'Parado';return({idle:'Parado',move:'Andando',attack:'Atacando',hunt:'Caçando',gather:'Coletando '+(u.gk?lc(RES_N[u.gk]||u.gk):''),farm:'Cultivando',toDrop:'Levando recursos',drop:'Entregando',build:'Construindo',pray:'Rezando',garrison:'Abrigando-se'})[u.st]||u.st}
function bindCmds(b){$('#cmds').querySelectorAll('[data-c]').forEach(el=>{const c=el.dataset.c;tipOn(el,()=>el.dataset.tip);el.onclick=()=>{const p=G.P[ME];
 SFX.play('click');
 if(c.startsWith('t:')){const k=c.slice(2),cost=costOf(p,k),TR=BT[b.type].trains||[];if(!UT[k]||!trainOK(p,k)||(UT[k].age&&p.age<UT[k].age)||(UT[k].cls==='myth'?!(TR.includes('myth')&&p.myth.includes(k)):!TR.includes(k)))return;if(!canPay(p,cost)||b.q.length>=5)return;pay(p,cost);b.q.push({k,cost});renderPanel()}
 else if(c.startsWith('r:')){const k=c.slice(2),T=TECHS[k];if(!T||!techFor(p,k)||!BT[b.type].techs||T.age>p.age||(T.req&&!p.techs.includes(T.req))||p.techs.includes(k)||b.q.some(q=>q.id===k))return;if(!canPay(p,T.cost)||b.q.length>=5)return;pay(p,T.cost);b.q.push({k:'tech',id:k,cost:T.cost});renderPanel()}
 else if(c==='age'){const p=G.P[ME],to=p.age+1,g=p.plan&&p.plan[to];if(g){if(startAge(p,g,b)){SFX.play('ok');msg('Avançando para a '+AGES[to]+' com '+GODS[g].n+' ('+REL[g]+')...','g')}else msg(AGE_ERR||'Recursos insuficientes.','b');renderPanel()}else{if(p.ageRes)msg('Já está avançando de era.','b');else if(ageReqMissing(p,p.age+1))msg('Para a '+AGES[p.age+1]+' construa: '+ageReqMissing(p,p.age+1)+'.','b');else openGodPick(b)}}
 else if(c.startsWith('mk:')){if(!BT[b.type].market||!marketTrade(p,c))msg('Troca indisponível.','b');renderPanel()}
 else if(c==='hosp'){const L=G.units.filter(u=>u.team===ME&&!u.hidden&&canHeal(u)&&u.cls!=='vil'&&hyp(u.x-b.x,u.y-b.y)<12).sort((a,c)=>a.hp/a.maxhp-c.hp/c.maxhp);const n=sendToHospital(L.slice(0,HOSP_CAP-b.gar.length),b);msg(n?'⚕ '+n+' ferido(s) a caminho do hospital.':'Nenhuma tropa ferida por perto.',n?'g':'b');renderPanel()}
 else if(c==='bell'){if(b.gar.length)releaseGarrison(b);else ringBell(b);renderPanel()}
 else if(c.startsWith('b:')){placing=c.slice(2);WALL_A=null;armedPower=null;msg('Escolha o local da construção ('+BT[placing].n+'). Botão direito ou Esc cancela.')}
 else if(c==='msk'){let n=0;sel.forEach(u=>{if(u.cls==='myth'&&mskManual(u))n++});if(!n)msg('Nenhuma criatura com skill pronta e alvo válido por perto.','b');renderPanel()}else if(c==='mska'){const mu=sel.filter(u=>u.cls==='myth'),on=!mu.every(u=>u.mskAuto!==false);mu.forEach(u=>u.mskAuto=on);renderPanel()}
 else if(c==='tohosp'){const n=sendToHospital(sel.filter(u=>u.team===ME));msg(n?'⚕ '+n+' ferido(s) a caminho do hospital.':'Hospital cheio ou nenhuma tropa ferida.',n?'g':'b');renderPanel()}
 else if(c==='amove'){AMOVE=true;msg('⚔ Atacar-movendo: clique com o botão direito no destino (Esc cancela).','')}
 else if(c==='hold'){const n=setHold(sel);msg(n?'⛔ '+n+' unidade(s) mantendo posição.':'Selecione tropas militares.',n?'g':'b');renderPanel()}
 else if(c==='guard'){const n=setGuard(sel);msg(n?'🛡 '+n+' unidade(s) de guarda neste local.':'Selecione tropas militares.',n?'g':'b');renderPanel()}
 else if(c==='protect'){PROTECT_PICK=true;msg('🤝 Toque/clique na unidade ou construção aliada que deve ser protegida.','')}
 else if(c==='stop'){sel.forEach(u=>u.guard=null);sel.forEach(u=>{if(u.s)return;u.st='idle';u.goal=null;u.path=null;u.tgt=null})}}})}
function openCreaturePick(){const p=G.P[ME];const opts=GODS[p.major].creatures;paused=true;
 $('#godBox').innerHTML='<h1 style="font-size:28px">Criatura de '+GODS[p.major].n+'</h1><p style="text-align:center">Os templos foram liberados. Escolha a criatura mítica que '+GODS[p.major].n+' vai enviar à sua civilização:</p><div class="gods" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">'+opts.map(k=>{const m=UT[k];return'<button class="god" data-cr="'+k+'"><span class="ic">'+m.ic+'</span><b>'+m.n+'</b><ul><li>❤ '+m.hp+' · ⚔ '+m.atk+(m.rng?' · à distância':'')+' · 👟 '+m.spd+'</li><li>'+({knock:'Empurra os inimigos',area:'Ataque em área',multi:'Ataca vários de uma vez',crit:'Golpes críticos',poison:'Envenena',freeze:'Congela',petrify:'Petrifica com o olhar',spread:'Ataque espalhado',healaura:'Cura aliados próximos',beam:'Raio de longo alcance'})[m.sp]||'Criatura versátil'+'</li><li>Custo: '+costTxt(m.cost)+'</li></ul></button>'}).join('')+'</div>';
 $('#godPick').classList.add('on');$('#godBox').querySelectorAll('[data-cr]').forEach(b=>b.onclick=()=>{p.creature=b.dataset.cr;p.myth.unshift(p.creature);$('#godPick').classList.remove('on');paused=false;SFX.play('ok');msg(GODS[p.major].n+' enviou: '+UT[p.creature].n+'! Treine no Templo.','g');renderPanel()})}
function openGodPick(tc){const p=G.P[ME];const to=p.age+1,opts=minorsOf(p,to);paused=true;
 $('#godBox').innerHTML='<h1 style="font-size:30px">'+AGES[to]+'</h1><p style="text-align:center">Escolha o deus menor que vai abençoar sua civilização. Custo: '+costTxt(AGECOST[to])+' · '+AGETIME[to]+' segundos.</p><div class="gods">'+opts.map(g=>{const G2=GODS[g],m=UT[G2.myth];return'<button class="god" data-g="'+g+'"><span class="ic">'+G2.ic+'</span><b>'+G2.n+'</b><ul><li><b>Criatura mítica:</b> '+m.ic+' '+m.n+' (❤'+m.hp+', ⚔'+m.atk+(m.rng?', à distância':'')+')</li><li><b>Poder divino:</b> '+POWERS[G2.power].ic+' '+G2.pn+': '+POWERS[G2.power].d+'</li><li><b>Bônus:</b> '+G2.pt+'</li></ul></button>'}).join('')+'</div><div class="row" style="justify-content:center;margin-top:12px"><button class="seg" id="gCancel" style="border:2px solid #8a6a3a;background:#fff6;border-radius:8px;min-height:40px;padding:0 16px;font-weight:800">Cancelar</button></div>';
 $('#godPick').classList.add('on');$('#godBox').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(startAge(p,b.dataset.g,tc)){SFX.play('ok');msg('Avançando para a '+AGES[to]+' com '+GODS[b.dataset.g].n+'...','g')}else msg(AGE_ERR||'Recursos insuficientes.','b');$('#godPick').classList.remove('on');paused=false;renderPanel()});
 $('#gCancel').onclick=()=>{$('#godPick').classList.remove('on');paused=false}}

/* ======================= entrada ======================= */
let PWT=performance.now();function perfWatch(){const n=performance.now(),d=n-PWT;PWT=n;if(!G||paused||d>200)return;FPSA.push(d);if(FPSA.length>=90){const avg=FPSA.reduce((a,b)=>a+b,0)/FPSA.length;FPSA=[];const qMin=window.PLATFORM==='MOBILE'?.85:1,qMax=window.PLATFORM==='MOBILE'?1.25:1.6;if(avg>(window.PLATFORM==='MOBILE'?20:28)&&QUAL>qMin){QUAL=Math.max(qMin,QUAL-.15);resize()}else if(avg<15&&QUAL<qMax){QUAL=Math.min(qMax,QUAL+.05);resize()}}}
function resize(){const r=cv.getBoundingClientRect();vw=Math.max(1,r.width);vh=Math.max(1,r.height);dpr=Math.min(QUAL,devicePixelRatio||1);cv.width=vw*dpr;cv.height=vh*dpr;const m=mm.getBoundingClientRect();mm.width=Math.max(60,m.width*dpr);mm.height=Math.max(60,m.height*dpr)}
new ResizeObserver(resize).observe(document.body);
const keys=new Set();let edge={x:0,y:0};
addEventListener('keydown',e=>{if(!G||$('#title').classList.contains('on'))return;const k=lc(e.key);keys.add(k);
 if(k==='escape'){placing=null;armedPower=null;armedAbil=null;renderPowers()}
 if(k===' '){e.preventDefault();paused=!paused;renderTop()}
 if(k==='h'){const tc=G.blds.find(b=>b.team===ME&&b.type==='tc');if(tc){sel=[tc];centerOn(tc.x,tc.y);renderPanel()}}
 if(k==='.')selectIdle();if(k===',')selectArmy();
 if(k==='delete'&&sel.length&&sel[0].team===ME&&!sel[0].s){sel.forEach(u=>killUnit(u));sel=[];renderPanel()}});
addEventListener('keyup',e=>keys.delete(lc(e.key)));
function centerOn(x,y){CAM.x=isoX(x,y);CAM.y=isoY(x,y)}
function selectIdle(){const v=G.units.filter(u=>u.team===ME&&u.cls==='vil'&&u.st==='idle'&&!u.dead&&!u.hidden);if(!v.length){msg('Nenhum aldeão ocioso.');return}G.idleIdx=((G.idleIdx||0)+1)%v.length;const u=v[G.idleIdx];sel=[u];centerOn(u.x,u.y);renderPanel()}
function selectArmy(){sel=G.units.filter(u=>u.team===ME&&['inf','arc','cav','myth'].includes(u.cls)&&!u.dead&&!u.hidden);if(sel.length){const c=sel.reduce((a,u)=>({x:a.x+u.x/sel.length,y:a.y+u.y/sel.length}),{x:0,y:0});centerOn(c.x,c.y)}renderPanel()}
$('#bIdle').onclick=selectIdle;$('#bArmy').onclick=selectArmy;$('#bBox').onclick=()=>{boxMode=!boxMode;$('#bBox').classList.toggle('on',boxMode)};
const ptrs=new Map();let pinch=null,downP=null,lastTap=0;
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{if(!G)return;SFX.init();try{cv.setPointerCapture(e.pointerId)}catch(_){}ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,type:e.pointerType});const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;pointer={x,y};
 if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch={d:hyp(a.x-b.x,a.y-b.y),z:CAM.z};boxSel=null;downP=null;return}
 CAMV=null;downP={x,y,btn:e.button,touch:e.pointerType!=='mouse',moved:0,t:performance.now(),cx:CAM.x,cy:CAM.y};
 if(e.pointerType==='mouse'&&e.button===0&&!placing&&armedPower===null)boxSel={x0:x,y0:y,x1:x,y1:y};
 if(e.pointerType!=='mouse'&&boxMode&&!placing&&armedPower===null)boxSel={x0:x,y0:y,x1:x,y1:y}});
cv.addEventListener('pointermove',e=>{if(!G)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;pointer={x,y};const p=ptrs.get(e.pointerId);
 if(e.pointerType==='mouse'){edge.x=x<12?-1:x>vw-12?1:0;edge.y=y<10?-1:y>vh-10?1:0}
 if(placing){const w=toWorld(x,y);const s=BT[placing].s;ghost={x:Math.round(w.x-s/2),y:Math.round(w.y-s/2)}}
 if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(pinch&&ptrs.size===2){const[a,b]=[...ptrs.values()];CAM.z=clamp(pinch.z*hyp(a.x-b.x,a.y-b.y)/pinch.d,.35,2.2);return}
 if(!downP)return;downP.moved+=Math.abs(dx)+Math.abs(dy);
 if(boxSel){boxSel.x1=x;boxSel.y1=y;return}
 if(downP.touch||downP.btn===1){CAM.x-=dx/CAM.z;CAM.y-=dy/CAM.z;const nw=performance.now(),dm=Math.max(4,nw-(downP.lt||nw-16));downP.vx=(downP.vx||0)*.5+(-dx/CAM.z/dm*1000)*.5;downP.vy=(downP.vy||0)*.5+(-dy/CAM.z/dm*1000)*.5;downP.lt=nw}});
const endP=e=>{if(!G)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!downP){boxSel=null;return}
 const d=downP;downP=null;if(d.touch&&d.moved>16&&d.lt&&performance.now()-d.lt<90&&(d.vx||d.vy))CAMV={x:clamp(d.vx,-2500,2500),y:clamp(d.vy,-2500,2500)};
 if(boxSel&&Math.abs(boxSel.x1-boxSel.x0)+Math.abs(boxSel.y1-boxSel.y0)>12){const x0=Math.min(boxSel.x0,boxSel.x1),x1=Math.max(boxSel.x0,boxSel.x1),y0=Math.min(boxSel.y0,boxSel.y1),y1=Math.max(boxSel.y0,boxSel.y1);
  let us=G.units.filter(u=>u.team===ME&&!u.dead&&!u.hidden&&(()=>{const s=toScreen(u.x,u.y);return s.x>=x0&&s.x<=x1&&s.y-12>=y0-14&&s.y-12<=y1})());const mil=us.filter(u=>u.cls!=='vil');if(mil.length&&e.shiftKey!==true&&mil.length<us.length&&us.length>mil.length)us=us;sel=e.shiftKey?[...new Set(sel.concat(us))]:us;selRes=null;boxSel=null;renderPanel();return}
 boxSel=null;if(d.moved>(d.touch?TAP_SLOP:8))return;if(d.touch&&d.moved>10&&performance.now()-d.t>260)return;if(d.touch&&performance.now()-d.t>600&&armedPower===null&&armedAbil===null&&!placing){if(sel.length||selRes){sel=[];selRes=null;renderPanel();msg('Seleção limpa.')}return}
 const w=toWorld(x,y);
 if(armedAbil!==null){if(d.btn===2){armedAbil=null;renderPowers();return}castAbility(G.P[ME],armedAbil,w.x,w.y);armedAbil=null;renderPowers();return}
 if(armedPower!==null){if(d.btn===2){armedPower=null;renderPowers();return}castPower(G.P[ME],armedPower,w.x,w.y);armedPower=null;renderPowers();return}
 if(placing){if(d.btn===2){placing=null;ghost=null;WALL_A=null;return}if(placing==='wall'){wallClick(w);return}const s=BT[placing].s;const tx=Math.round(w.x-s/2),ty=Math.round(w.y-s/2);const p=G.P[ME];
  if(BT[placing].age&&p.age<BT[placing].age){msg('Requer a '+AGES[BT[placing].age]+'.','b');placing=null;return}if(!canPlace(placing,tx,ty,ME)){msg('Não dá para construir aí: '+(placeWhy(placing,tx,ty,ME)||'local inválido')+'.','b');return}if(!canPay(p,BT[placing].cost)){msg('Recursos insuficientes.','b');placing=null;return}pay(p,BT[placing].cost);const b=placeBld(placing,ME,tx,ty,false);
  const vs=sel.filter(u=>u.cls==='vil');vs.forEach(u=>{u.st='build';u.gb=b;u.gres=null;orderMove(u,b.x,b.y,b.s/2+.2)});if(!e.shiftKey)placing=null;ghost=null;renderPanel();return}
 const ownSel=sel.length&&sel[0].team===ME;
 let tgt=pickScreen(x,y,ME)||entityAt(w.x,w.y,ME);
 const isCmd=d.btn===2||(d.touch&&ownSel&&!(tgt&&tgt.kind==='unit'&&tgt.e.team===ME)&&!(tgt&&tgt.kind==='bld'&&tgt.e.team===ME&&!sel.some(u=>u.cls==='vil')&&!sel[0].s));
 if(isCmd&&ownSel){if(sel[0].s){const b=sel[0];if(!IS_PC&&d.touch){const ct0=pickScreen(x,y,ME,true)||entityAt(w.x,w.y,ME,true);if(!ct0||ct0.kind!=='res'){sel=[];selRes=null;renderPanel();return}}if(BT[b.type].trains){const ct=pickScreen(x,y,ME,true)||entityAt(w.x,w.y,ME,true);b.rally={x:w.x,y:w.y,res:ct&&ct.kind==='res'?ct.e:null};G.fx.push({k:'mark',x:w.x,y:w.y,t:G.t,col:'#f2c94c'})}return}
  cmdUnits(sel.filter(u=>!u.s),w.x,w.y,e.shiftKey,pickScreen(x,y,ME,true)||entityAt(w.x,w.y,ME,true));return}
 if(d.btn!==0&&!d.touch)return;
 // seleção por clique
 const now=performance.now(),dbl=now-lastTap<320;lastTap=now;
 if(tgt&&tgt.kind==='unit'){const u=tgt.e;if(dbl&&u.team===ME){sel=G.units.filter(o=>o.team===ME&&o.type===u.type&&!o.dead&&!o.hidden&&(()=>{const s=toScreen(o.x,o.y);return s.x>0&&s.x<vw&&s.y>0&&s.y<vh})())}else if(e.shiftKey&&u.team===ME)sel=sel.includes(u)?sel.filter(s=>s!==u):sel.concat(u);else sel=[u];selRes=null}
 else if(tgt&&tgt.kind==='bld'){sel=[tgt.e];selRes=null}
 else if(tgt&&tgt.kind==='res'){sel=[];selRes=tgt.e}
 else{if(!d.touch){sel=[];selRes=null}}
 renderPanel()};
cv.addEventListener('pointerup',endP);cv.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);downP=null;boxSel=null;pinch=null});
cv.addEventListener('pointerleave',()=>{edge.x=edge.y=0});
cv.addEventListener('wheel',e=>{e.preventDefault();CAM.z=clamp(CAM.z*(e.deltaY<0?1.1:.9),.35,2.2)},{passive:false});
mm.addEventListener('pointerdown',e=>{mmDrag(e);try{mm.setPointerCapture(e.pointerId)}catch(_){}mm.onpointermove=ev=>{if(ev.buttons||ev.pointerType!=='mouse')mmDrag(ev)}});
mm.addEventListener('pointerup',()=>mm.onpointermove=null);
mm.addEventListener('contextmenu',e=>{e.preventDefault();const r=mm.getBoundingClientRect(),w=miniToWorld((e.clientX-r.left)*mm.width/r.width,(e.clientY-r.top)*mm.height/r.height);if(sel.length&&sel[0].team===ME&&!sel[0].s)cmdUnits(sel,w.x,w.y)});
function mmDrag(e){if(e.button===2)return;const r=mm.getBoundingClientRect(),w=miniToWorld((e.clientX-r.left)*mm.width/r.width,(e.clientY-r.top)*mm.height/r.height);centerOn(clamp(w.x,0,N),clamp(w.y,0,N))}

/* ======================= laço ======================= */
let last=0,uiT=0;
function loop(now){const dt=Math.min(.05,(now-(last||now))/1000);last=now;
 if(G){if(!paused&&!G.over){let st=dt*speed;while(st>0){const s=Math.min(.05,st);update(s);st-=s}}
  const pan=600*dt/CAM.z;let mx=edge.x,my=edge.y;if(keys.has('a')||keys.has('arrowleft'))mx=-1;if(keys.has('d')||keys.has('arrowright'))mx=1;if(keys.has('w')||keys.has('arrowup'))my=-1;if(keys.has('s')||keys.has('arrowdown'))my=1;CAM.x+=mx*pan;CAM.y+=my*pan;
  camClampMap();
  render();uiT-=dt;if(uiT<=0){uiT=.25;renderTop();renderMini();mskUi();if(Math.floor(G.t)!==G.lastPwT){G.lastPwT=Math.floor(G.t);if(Object.keys(G.P[ME].acd).length)renderPowers()}sel=sel.filter(e=>!e.dead&&!e.hidden&&(e.s?G.blds.includes(e):true));if(selRes&&!G.res.includes(selRes))selRes=null;if(sel.length||selRes)refreshPanelLight()}}
 perfWatch();requestAnimationFrame(loop)}
let lastPanelKey='';
function refreshPanelLight(){const k=sel.map(e=>e.id+':'+Math.ceil(e.hp)+':'+(e.st||'')+':'+(e.q?e.q.length+':'+(e.q[0]?Math.floor(e.qt):''):'')+':'+(e.prog||'')+':'+(e.carry?Math.floor(e.carry.n):'')).join('|')+Math.floor(G.P[ME].f/10)+Math.floor(G.P[ME].w/10)+Math.floor(G.P[ME].g/10)+Math.floor(G.P[ME].p/10)+Math.floor(G.P[ME].fav)+(selRes?selRes.amt|0:'');if(k!==lastPanelKey){lastPanelKey=k;renderPanel()}}


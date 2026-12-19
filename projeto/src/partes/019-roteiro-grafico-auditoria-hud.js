// ================= ROTEIRO GRÁFICO: alinhamento isométrico, leitura visual e perfis PC × Mobile =================
// 1) Perfis gráficos: limites de partículas, efeitos e detalhes secundários por plataforma, com nível dinâmico (2 = completo, 1 = reduzido, 0 = batalha pesada)
const GFX=Object.assign({lv:IS_PC?2:1,max:IS_PC?2:1,ft:16.7,lastR:0,lastLv:0,load:0,loadT:0},{
 PC:{nome:'PC',parts:[110,190,260],fx:[60,95,120],blur:[0,6,10],spark:[2,1,1],cap:0,ambient:[0,0,1],vis:[0,1,1],projSh:1,shadowA:.34},
 MOBILE:{nome:'Mobile',parts:[60,95,95],fx:[30,50,50],blur:[0,0,0],spark:[3,2,2],cap:40,ambient:[0,0,0],vis:[0,0,0],projSh:0,shadowA:.3}}[PLAT]);
function gfxApply(){const L=GFX.lv;PERF.partsMax=GFX.parts[L];PERF.fxMax=GFX.fx[L];PLATCFG.ambient=GFX.ambient[L];if(typeof VIS!=='undefined')VIS.on=!!GFX.vis[L];
 if(G&&G.parts&&G.parts.length>PERF.partsMax)G.parts.splice(0,G.parts.length-PERF.partsMax);if(G&&G.fx&&G.fx.length>PERF.fxMax*1.5){const keep=G.fx.filter(f=>f.k!=='txt'&&f.k!=='poof'&&f.k!=='mark');G.fx=keep.length<=PERF.fxMax*1.5?keep:keep.slice(-Math.round(PERF.fxMax*1.5))}}
// carga da batalha: quantas tropas estão na tela + tempo real entre quadros desenhados (com histerese para não ficar oscilando)
function gfxTick(now){if(!G)return;if(now-GFX.loadT>500){GFX.loadT=now;let n=0;for(const u of G.units){if(u.dead||u.hidden)continue;const s=toScreen(u.x,u.y);if(s.x>-60&&s.x<vw+60&&s.y>-80&&s.y<vh+80)n++}GFX.load=n+(G.parts?G.parts.length*.25:0)}
 const want=IS_PC?(GFX.load>240||GFX.ft>34?0:GFX.load>140||GFX.ft>22?1:2):(GFX.load>130||GFX.ft>36?0:1);
 if(want!==GFX.lv&&now-GFX.lastLv>(want<GFX.lv?1200:4000)){GFX.lv=Math.min(GFX.max,want);GFX.lastLv=now;gfxApply()}}
gfxApply();

// 2) Desfoque (shadowBlur) do canvas principal limitado pelo perfil: era o efeito mais caro nos raios, meteoros e brilhos em batalhas grandes
{const SBD=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'shadowBlur');
 if(SBD&&SBD.set)try{Object.defineProperty(X,'shadowBlur',{configurable:true,get(){return SBD.get.call(this)},set(v){SBD.set.call(this,Math.min(+v||0,GFX.blur[GFX.lv]))}})}catch(e){}}

// 3) Sombras de solo padronizadas: mesma direção de luz (alto à esquerda → sombra para baixo/direita), mesma opacidade em todas as tropas
let SHC2=null;function shadowStd(){if(SHC2)return SHC2;SHC2=document.createElement('canvas');SHC2.width=96;SHC2.height=48;const x=SHC2.getContext('2d');const g=x.createRadialGradient(48,24,0,48,24,48);
 g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.5,'rgba(0,0,0,.62)');g.addColorStop(.82,'rgba(0,0,0,.18)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,96,48);return SHC2}
unitShadow=function(r){const rx=Math.max(6,r*TW*.7),ry=Math.max(3,r*TH*.7),a=X.globalAlpha;X.globalAlpha=a*GFX.shadowA;X.drawImage(shadowStd(),-rx+rx*.16,-ry+ry*.12,rx*2,ry*2);X.globalAlpha=a};
// projéteis no ar ganham uma sombra pequena no chão: dá para ler altura e onde a flecha vai cair
const drawProj2G=drawProj2;drawProj2=function(){if(GFX.projSh&&GFX.lv>0){const S=shadowStd(),a=X.globalAlpha;for(const p of G.proj){if(!(p.z>3)||!vOn(p.x,p.y))continue;const s=toScreenW(p.x,p.y),k=clamp(1-p.z/120,.25,1);X.globalAlpha=a*.28*k;X.drawImage(S,s.x-5,s.y-2.5,10,5)}X.globalAlpha=a}drawProj2G()};
// raio e meteoro: brilho barato (traço largo translúcido) no lugar do desfoque quando o perfil corta o shadowBlur
const drawFxG=drawFx;drawFx=function(){if(GFX.blur[GFX.lv]<6){for(const f of G.fx){const a=G.t-f.t;if(f.k==='bolt'&&a<.5){const s=toScreenW(f.x,f.y);X.save();X.globalCompositeOperation='lighter';X.strokeStyle='rgba(116,192,252,'+(.35*(1-a*2))+')';X.lineWidth=f.big?16:11;X.beginPath();X.moveTo(s.x+6,s.y-480);X.lineTo(s.x,s.y);X.stroke();X.restore()}
  else if(f.k==='meteor'){const t2=a/f.delay;if(t2<1){const s=toScreenW(f.x,f.y),y=s.y-400*(1-t2),x=s.x+200*(1-t2);X.save();X.globalCompositeOperation='lighter';X.fillStyle='rgba(255,110,40,.35)';X.beginPath();X.arc(x,y,16,0,7);X.fill();X.restore()}}}}drawFxG()};

// 4) Sprites PNG enviados pelo jogador: remove fundo sólido/xadrez e franjas, recorta o vazio e ancora os pés na base da imagem
function sprClean(im){const W0=im.naturalWidth||im.width,H0=im.naturalHeight||im.height;if(!W0||!H0)return im;const sc=Math.min(1,768/Math.max(W0,H0)),w=Math.max(1,Math.round(W0*sc)),h=Math.max(1,Math.round(H0*sc));
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);let D;try{D=x.getImageData(0,0,w,h)}catch(e){return im}const d=D.data,n=w*h;
 let transp=0;for(let i=3;i<d.length;i+=16)if(d[i]<245)transp++;const hasAlpha=transp>n/16*.02;
 if(!hasAlpha){// fundo = 1 ou 2 cores dominantes da borda (2 cobre o "xadrez falso" de imagens sem transparência real)
  const cnt=new Map(),q=i=>((d[i]>>4)<<8)|((d[i+1]>>4)<<4)|(d[i+2]>>4);let bt=0;const edge=(px,py)=>{const i=(py*w+px)*4,k=q(i);cnt.set(k,(cnt.get(k)||0)+1);bt++};
  for(let px=0;px<w;px++){edge(px,0);edge(px,h-1)}for(let py=0;py<h;py++){edge(0,py);edge(w-1,py)}
  const top=[...cnt.entries()].sort((a,b)=>b[1]-a[1]),bg=[];if(top[0]&&top[0][1]>bt*.25)bg.push(top[0][0]);if(top[1]&&top[1][1]>bt*.18)bg.push(top[1][0]);
  if(bg.length){const col=bg.map(k=>[((k>>8)&15)*16+8,((k>>4)&15)*16+8,(k&15)*16+8]);const diff=i=>{let m=1e9;for(const c0 of col){const v=Math.abs(d[i]-c0[0])+Math.abs(d[i+1]-c0[1])+Math.abs(d[i+2]-c0[2]);if(v<m)m=v}return m};
   const seen=new Uint8Array(n),st=[];for(let px=0;px<w;px++){st.push(px,(h-1)*w+px)}for(let py=0;py<h;py++){st.push(py*w,py*w+w-1)}
   while(st.length){const p=st.pop();if(seen[p])continue;const i=p*4;if(diff(i)>58)continue;seen[p]=1;d[i+3]=0;const px=p%w,py=(p/w)|0;if(px>0)st.push(p-1);if(px<w-1)st.push(p+1);if(py>0)st.push(p-w);if(py<h-1)st.push(p+w)}
   for(let p=0;p<n;p++){if(seen[p])continue;const px=p%w,py=(p/w)|0;const nb=(px>0&&seen[p-1])||(px<w-1&&seen[p+1])||(py>0&&seen[p-w])||(py<h-1&&seen[p+w]);if(!nb)continue;const i=p*4,df=diff(i);if(df<110)d[i+3]=Math.round(d[i+3]*clamp((df-40)/70,0,1))}}}
 // franja clara/escura em bordas semitransparentes e pixels quase invisíveis
 for(let i=0;i<d.length;i+=4){const a=d[i+3];if(a<20){d[i+3]=0;continue}if(a<200){const l=(d[i]+d[i+1]+d[i+2])/3;if(l>225||l<18)d[i+3]=Math.round(a*.45)}}
 x.putImageData(D,0,0);
 let x0=w,y0=h,x1=-1,y1=-1;for(let py=0;py<h;py++)for(let px=0;px<w;px++){if(d[(py*w+px)*4+3]>24){if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py}}
 if(x1<0)return im;const tw=x1-x0+3,th=y1-y0+2,o=document.createElement('canvas');o.width=tw;o.height=th;o.getContext('2d').drawImage(c,x0,y0,tw-2,th-1,1,1,tw-2,th-1);
 o.naturalWidth=tw;o.naturalHeight=th;o.ok=1;o.cleaned=1;return o}
{const smLoad=SM.load.bind(SM);SM.load=function(k,url,cb){smLoad(k,url,ok=>{if(ok&&this.img[k]&&!this.img[k].cleaned){try{this.img[k]=sprClean(this.img[k])}catch(e){}}if(typeof SPR_PAD!=='undefined')SPR_PAD.clear();cb&&cb(ok)})}}
// PNG de construção/recurso: a base do desenho em código fica alguns pixels acima do fim da imagem; o PNG recortado recebe a mesma margem para assentar no losango certo
const SPR_PAD=new Map(),PAD_OF=al=>/^b_/.test(al)?10:/^r_(gold|stone|iron)/.test(al)?10:/^r_tree/.test(al)?8:/^r_(palm|bush)/.test(al)?6:0;
{const spriteG=sprite;sprite=function(key,w,h,draw){const r=spriteG(key,w,h,draw);if(!r||!r.ext)return r;const al=SPRA[key]||'',pad=PAD_OF(al);if(!pad)return r;const im=r.c,k=al+'|'+w;let e=SPR_PAD.get(k);
 if(!e||e.src!==im){const nw=im.naturalWidth||im.width,nh=im.naturalHeight||im.height,pp=Math.round(pad*nw/w),c=document.createElement('canvas');c.width=nw;c.height=nh+pp;c.getContext('2d').drawImage(im,0,0,nw,nh);c.naturalWidth=nw;c.naturalHeight=nh+pp;e={src:im,c};SPR_PAD.set(k,e)}
 return{c:e.c,w,h:w*e.c.height/e.c.width,ext:1}}}

// 5) Leitura de combate: alvo de ataque, obras, sacerdotes orando e área real de cada poder divino
const POW_AOE={bolt:[1.6,'off'],meteor:[3.2,'off'],storm:[5,'off'],quake:[4.5,'off'],freeze:[4,'off'],wind:[4.5,'off'],curse:[5,'off'],heal:[4.2,'ally'],armor:[6,'ally'],summon:[1.6,'ally']};
const AOE_COL={off:['255,96,70','#ff7a5c'],ally:['110,230,140','#8be39a'],buff:['242,201,76','#f2c94c']};
function isoRing(cx,cy,r,col,fillA,lw,dash,rot){X.save();X.beginPath();X.ellipse(cx,cy,r*TW/2,r*TH/2,0,0,7);if(fillA){X.fillStyle='rgba('+col+','+fillA+')';X.fill()}X.lineWidth=lw;X.strokeStyle='rgba('+col+',.95)';if(dash){X.setLineDash(dash);X.lineDashOffset=rot||0}X.stroke();X.restore()}
function reticle(s,r,col,t){const rx=r*TW*.5,ry=r*TH*.5,a=t*2.2;X.save();X.strokeStyle=col;X.lineWidth=2;X.lineCap='round';for(let k=0;k<4;k++){const an=a+k*Math.PI/2;X.beginPath();X.ellipse(s.x,s.y,rx,ry,0,an-.42,an+.42);X.stroke()}
 X.fillStyle=col;X.globalAlpha=.18;X.beginPath();X.ellipse(s.x,s.y,rx*.8,ry*.8,0,0,7);X.fill();X.restore()}
function entRadius(e){return e.s?e.s*.62:UT[e.type]?Math.max(.5,UT[e.type].r*(UT[e.type].sc||1)*1.5):.6}
function visibleEnt(e){return e&&!e.dead&&(e.team===ME||G.vis[clamp(e.y|0,0,N-1)*N+clamp(e.x|0,0,N-1)])}
function drawCombatReadout(){const t=G.t,tg=new Set(),build=new Set(),many=sel.length>14;
 for(const u of sel){if(u.dead||u.s||u.team!==ME)continue;const s=toScreenW(u.x,u.y);
  if(u.st==='attack'&&u.tgt&&visibleEnt(u.tgt)){tg.add(u.tgt);if(!many){const e=toScreenW(u.tgt.x,u.tgt.y);X.save();X.strokeStyle='rgba(255,106,90,.45)';X.lineWidth=1.2;X.setLineDash([3,5]);X.lineDashOffset=-t*20;X.beginPath();X.moveTo(s.x,s.y);X.lineTo(e.x,e.y);X.stroke();X.restore()}}
  else if(u.st==='build'&&u.gb&&!u.gb.dead){build.add(u.gb);if(!many){const e=toScreenW(u.gb.x,u.gb.y);X.save();X.strokeStyle='rgba(242,201,76,.4)';X.lineWidth=1.2;X.setLineDash([2,5]);X.beginPath();X.moveTo(s.x,s.y);X.lineTo(e.x,e.y);X.stroke();X.restore()}}
  else if(u.goal&&u.moving!==false&&u.path&&!many){const g=toScreenW(u.goal.x,u.goal.y);X.save();X.fillStyle='rgba(139,227,154,.75)';X.beginPath();X.ellipse(g.x,g.y,3,1.5,0,0,7);X.fill();X.restore()}}
 for(const e of tg)reticle(toScreenW(e.x,e.y),entRadius(e)*1.25,'#ff6a5a',t);
 for(const b of build){if(!b.s)continue;X.save();X.setLineDash([6,4]);X.lineDashOffset=-t*14;X.strokeStyle='#f2c94c';X.lineWidth=2;diamond(b.tx,b.ty,b.s);X.stroke();X.restore();
  if(!b.done){const s=toScreenW(b.x,b.y);X.save();X.font='bold 11px sans-serif';X.textAlign='center';X.lineWidth=3;X.strokeStyle='#000';const txt='🔨 '+Math.round(b.prog*100)+'%';X.strokeText(txt,s.x,s.y+b.s*TH/2+4);X.fillStyle='#f2e3b0';X.fillText(txt,s.x,s.y+b.s*TH/2+4);X.restore()}}}
function drawPriestReadout(){const t=G.t,showSlots=sel.length===1&&sel[0].type==='temple'&&sel[0].done?sel[0]:null;
 for(const u of G.units){if(u.type!=='priest'||u.dead||u.hidden||!u.pray||!u.working)continue;if(!visibleEnt(u))continue;const b=u.pray.b,s=toScreenW(u.x,u.y),e=toScreenW(b.x,b.y),ph=(t*.8+u.id*.37)%1;
  X.save();X.globalCompositeOperation='lighter';const g=X.createLinearGradient(s.x,s.y-20,e.x,e.y-34);g.addColorStop(0,'rgba(255,233,160,.0)');g.addColorStop(.5,'rgba(255,233,160,'+(.28+.12*Math.sin(t*3+u.id))+')');g.addColorStop(1,'rgba(255,233,160,.0)');
  X.strokeStyle=g;X.lineWidth=3;X.beginPath();X.moveTo(s.x,s.y-20);X.quadraticCurveTo((s.x+e.x)/2,Math.min(s.y,e.y)-60,e.x,e.y-34);X.stroke();
  X.fillStyle='rgba(255,233,160,'+(1-ph)*.6+')';const qx=s.x+(e.x-s.x)*ph,qy=s.y-20+(e.y-34-s.y+20)*ph-Math.sin(ph*Math.PI)*40;X.beginPath();X.arc(qx,qy,2,0,7);X.fill();
  X.strokeStyle='rgba(255,233,160,.55)';X.lineWidth=1.4;X.beginPath();X.ellipse(s.x,s.y,10,5,0,0,7);X.stroke();X.restore()}
 if(showSlots&&showSlots.team===ME&&typeof slotPos==='function'){const L=templeSlots(showSlots);for(let i=0;i<PRIEST_MAX;i++){const q=slotPos(showSlots,i),s=toScreenW(q.x,q.y),used=L.some(u=>u.pray&&u.pray.s===i);
  X.save();X.strokeStyle=used?'#ffe9a0':'rgba(255,233,160,.55)';X.fillStyle=used?'rgba(255,233,160,.35)':'rgba(255,233,160,.08)';X.lineWidth=1.5;if(!used)X.setLineDash([3,3]);X.beginPath();X.ellipse(s.x,s.y,8,4,0,0,7);X.fill();X.stroke();X.restore()}}}
function armedKind(){const p=G.P[ME];if(armedPower!==null&&p.powers[armedPower])return p.powers[armedPower].k;if(armedAbil!==null){const a=abilities(p).find(o=>o.i===armedAbil);return a&&a.a.act}return null}
function drawPowerAoE(){if((armedPower===null&&armedAbil===null)||!pointer)return;const k=armedKind();const w=toWorld(pointer.x,pointer.y),s=toScreenW(w.x,w.y),[r,kind]=POW_AOE[k]||[4.5,'buff'],[rgb,hex]=AOE_COL[kind],t=G.t;
 isoRing(s.x,s.y,r,rgb,.13+.04*Math.sin(t*4),2,[8,5],-t*20);isoRing(s.x,s.y,r*.55,rgb,0,1,[2,6],t*12);
 X.save();X.strokeStyle=hex;X.lineWidth=1.5;X.beginPath();X.moveTo(s.x-6,s.y);X.lineTo(s.x+6,s.y);X.moveTo(s.x,s.y-3);X.lineTo(s.x,s.y+3);X.stroke();X.restore();
 let nE=0,nA=0;for(const u of G.units){if(u.dead||u.hidden)continue;if(hyp(u.x-w.x,u.y-w.y)>r)continue;if(!visibleEnt(u))continue;const mine=!hostile(ME,u.team);if(mine)nA++;else nE++;
  const want=kind==='off'?!mine&&isPl(u.team):mine;if(!want)continue;const q=toScreenW(u.x,u.y);X.save();X.strokeStyle=hex;X.lineWidth=1.4;X.beginPath();X.ellipse(q.x,q.y,7,3.5,0,0,7);X.stroke();X.restore()}
 const txt=kind==='off'?(nE?nE+' alvo(s) na área':'nenhum inimigo na área'):kind==='ally'?(nA?nA+' aliado(s) na área':'nenhum aliado na área'):'';
 if(txt){X.save();X.font='600 10px "Alegreya Sans",sans-serif';X.textAlign='center';X.textBaseline='middle';const y=s.y+r*TH/2+11,w=X.measureText(txt).width+12;X.fillStyle='rgba(24,21,17,.82)';X.fillRect(s.x-w/2,y-7,w,14);X.fillStyle=hex;X.fillRect(s.x-w/2,y-7,2,14);X.fillStyle='#ece0c2';X.fillText(txt,s.x+1,y+.5);X.restore()}}

// 6) Quadro final: câmera presa ao pixel do aparelho (sem tremor nem "escorregão" do cenário com zoom), limite de quadros no celular e sobreposições claras
let GFX_SPK=null;
{const renderG=render;render=function(){const now=performance.now();
 if(GFX.cap&&G&&!paused){const iv=1000/GFX.cap;if(now<(GFX.nextR||0)-2)return;GFX.nextR=Math.max((GFX.nextR||now)+iv,now-iv)}
 const dtR=now-(GFX.lastR||now);GFX.lastR=now;if(dtR>0&&dtR<250){const base=GFX.cap?1000/GFX.cap:16.7;GFX.ft=GFX.ft*.92+Math.max(dtR,base)*.08}
 if(!G||typeof CAM==='undefined')return renderG();
 gfxTick(now);
 const z=CAM.z,px=(vw/2-CAM.x*z)*dpr,py=(vh/2-CAM.y*z)*dpr,sx=(vw/2-Math.round(px)/dpr)/z,sy=(vh/2-Math.round(py)/dpr)/z,dx=CAM.x-sx,dy=CAM.y-sy;CAM.x=sx;CAM.y=sy;
 const st=GFX.spark[GFX.lv],allSp=G.map&&G.map.spark;if(allSp&&st>1){GFX_SPK=GFX_SPK||[];GFX_SPK.length=0;for(let i=0;i<allSp.length;i+=st)GFX_SPK.push(allSp[i]);G.map.spark=GFX_SPK}
 const ap=armedPower,ab=armedAbil;armedPower=null;armedAbil=null;
 try{renderG()}finally{armedPower=ap;armedAbil=ab;if(allSp)G.map.spark=allSp}
 try{if(G&&!G.over){const zz=CAM.z*dpr,ox=(vw/2-CAM.x*CAM.z)*dpr,oy=(vh/2-CAM.y*CAM.z)*dpr;X.setTransform(zz,0,0,zz,Math.round(ox),Math.round(oy));drawPriestReadout();drawCombatReadout();drawPowerAoE();X.setTransform(1,0,0,1,0,0);X.globalAlpha=1}}catch(e){try{X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.setLineDash([])}catch(_){}}
 CAM.x+=dx;CAM.y+=dy}}
const startGameGFX=startGame;startGame=function(...a){GFX.lv=GFX.max;GFX.ft=16.7;GFX.lastLv=0;gfxApply();return startGameGFX(...a)};
window.__gfx=GFX;window.__sprClean=sprClean;

// 7) Grade de construção para TODAS as construções (como o cais): mostra ao redor do cursor os lotes livres, os ocupados e cada quadrado da planta
let PGRID=null;
function tileFree(x,y){if(!inMap(x,y))return 0;const i=y*N+x;if(!G.exp[i])return-1;if(G.map.block[i]||G.bldAt[i]||G.resAt[i])return 0;const t=G.map.tile[i];if(t===4||t===9)return 0;return 1}
function drawPlaceGrid(){if(!placing||!ghost||placing==='dock'||placing==='wall')return;const B=BT[placing];if(!B)return;const gx=ghost.x|0,gy=ghost.y|0,R0=IS_PC?8:6,key=placing+'|'+gx+','+gy+'|'+G.blds.length+'|'+G.res.length;
 if(!PGRID||PGRID.key!==key){const L=[];for(let y=gy-R0;y<=gy+B.s+R0;y++)for(let x=gx-R0;x<=gx+B.s+R0;x++){const f=tileFree(x,y);if(f<0)continue;const cx=x-(gx+B.s/2-.5),cy=y-(gy+B.s/2-.5),d=Math.hypot(cx,cy);if(d>R0+B.s/2)continue;L.push([x,y,f,d])}
  const ok=canPlace(placing,gx,gy,ME),cells=[];for(let y=gy;y<gy+B.s;y++)for(let x=gx;x<gx+B.s;x++)cells.push([x,y,tileFree(x,y)===1]);PGRID={key,L,cells,ok}}
 const maxD=R0+B.s/2;X.save();X.lineWidth=1;
 for(const[x,y,f,d]of PGRID.L){const a=clamp(1-d/maxD,0,1);if(a<=.02)continue;X.globalAlpha=a*(f?.75:.6);X.fillStyle=f?'rgba(120,230,150,.10)':'rgba(240,80,60,.16)';X.strokeStyle=f?'rgba(170,255,190,.55)':'rgba(255,120,100,.35)';diamond(x,y,1);X.fill();X.stroke()}
 X.globalAlpha=1;for(const[x,y,free]of PGRID.cells){X.fillStyle=free?(PGRID.ok?'rgba(90,230,120,.12)':'rgba(240,200,80,.16)'):'rgba(255,60,50,.4)';X.strokeStyle=free?'#9cf0b0':'#ff6b5b';X.lineWidth=1.3;diamond(x,y,1);X.fill();X.stroke()}
 X.restore()}

{const dME=drawMapEdge;drawMapEdge=function(...a){const r=dME(...a);try{drawPlaceGrid()}catch(e){}return r}}
// 8) Construções assentadas no chão: pátio de terra irregular com a cor da civilização e do terreno, sombra de contato em volta da base,
//    pedrinhas e tufos de capim que quebram a linha reta entre o desenho e o solo (tudo pré-desenhado por construção, custo quase zero por quadro)
const PATIO_CIV={greg:[150,128,96],egito:[196,166,112],egy:[196,166,112],nord:[112,98,82],azt:[142,104,70],jap:[122,114,98],hin:[172,124,82]};
function groundTone(b){const t=tileAt(b.x,b.y),ham=MAPID==='hamesfell',krik=MAPID==='krikwal';
 if(t===5||t===3)return{tuft:['#c2ab6c','#a99355'],pebble:'#9b8a6a'};if(t===7||t===6)return{tuft:['#8d8f72','#74765e'],pebble:'#7d7a74'};if(t===8)return{tuft:['#5d7c41','#486432'],pebble:'#6a6a58'};
 if(ham)return{tuft:['#7f9470','#677a5a'],pebble:'#8a8c8e',snow:1};if(krik)return{tuft:['#7d9a4a','#62803a'],pebble:'#8a7f6c'};return{tuft:['#63a03e','#4c8530'],pebble:'#8c8476'}}
const PATIO=new Map();
function patioSpr(b){const civ=G.P[b.team]?G.P[b.team].civ:'greg',key=b.id+'|'+b.s+'|'+civ+'|'+MAPID+'|'+(b.done?1:0);let e=PATIO.get(b.id);if(e&&e.key===key)return e;
 const s=b.s,ext=s+2.6,W=Math.ceil(ext*TW)+8,H=Math.ceil(ext*TH)+14,S=1,c=document.createElement('canvas');c.width=Math.ceil(W*S);c.height=Math.ceil(H*S);const x=c.getContext('2d'),ox=W/2,oy=H/2;
 const col=PATIO_CIV[civ]||PATIO_CIV.greg,gt=groundTone(b),sd=b.id*7+3;
 x.setTransform(S*TW/2,S*TH/2,-S*TW/2,S*TH/2,ox*S,oy*S);// eixo do mundo, origem no centro da construção
 const R0=s*.5+(s>=3?1.25:1);
 // pátio externo: borda irregular (ruído em várias frequências)
 for(const[lay,rk,al]of[[0,1.08,.42],[1,.86,.3]]){x.beginPath();const M=36;for(let k=0;k<=M;k++){const a=k/M*6.283,n=.80+.12*h2(sd+lay,k%M,3)+.08*h2(sd,(k>>2)%9,5),rr=R0*rk*n;const qx=Math.cos(a)*rr,qy=Math.sin(a)*rr;k?x.lineTo(qx,qy):x.moveTo(qx,qy)}x.closePath();
  const g=x.createRadialGradient(0,0,s*.3,0,0,R0*rk);const cc=lay?col.map(v=>Math.round(v*.9)):col;g.addColorStop(0,'rgba('+cc+','+al*1.5+')');g.addColorStop(.7,'rgba('+cc+','+al+')');g.addColorStop(1,'rgba('+cc+',0)');x.fillStyle=g;x.fill()}
 // sombra de contato nos quatro lados da planta (mais forte embaixo/direita, onde a luz não chega)
 const h=s/2;for(const[side,str]of[[0,.16],[1,.34],[2,.30],[3,.14]]){const d=.5;let g;if(side===0){g=x.createLinearGradient(0,-h,0,-h-d);x.fillStyle=g;g.addColorStop(0,'rgba(18,12,4,'+str+')');g.addColorStop(1,'rgba(18,12,4,0)');x.fillRect(-h,-h-d,s,d)}
  else if(side===1){g=x.createLinearGradient(0,h,0,h+d);g.addColorStop(0,'rgba(18,12,4,'+str+')');g.addColorStop(1,'rgba(18,12,4,0)');x.fillStyle=g;x.fillRect(-h,h,s,d)}
  else if(side===2){g=x.createLinearGradient(h,0,h+d,0);g.addColorStop(0,'rgba(18,12,4,'+str+')');g.addColorStop(1,'rgba(18,12,4,0)');x.fillStyle=g;x.fillRect(h,-h,d,s)}
  else{g=x.createLinearGradient(-h,0,-h-d,0);g.addColorStop(0,'rgba(18,12,4,'+str+')');g.addColorStop(1,'rgba(18,12,4,0)');x.fillStyle=g;x.fillRect(-h-d,-h,d,s)}}
 // trilhas de terra batida saindo da frente (por onde os aldeões entram e saem)
 x.strokeStyle='rgba('+col.map(v=>Math.round(v*.82))+',.28)';x.lineCap='round';x.lineWidth=.32;for(let k=0;k<2;k++){const a=.55+k*.5+(h2(sd,k,9)-.5)*.3;x.beginPath();x.moveTo(Math.cos(a)*h,Math.sin(a)*h);x.quadraticCurveTo(Math.cos(a+.2)*(R0+.3),Math.sin(a+.2)*(R0+.3),Math.cos(a)*(R0+.9),Math.sin(a)*(R0+.9));x.stroke()}
 // pedrinhas e tufos (em coordenadas de tela para não ficarem achatados)
 x.setTransform(S,0,0,S,0,0);const toS=(wx,wy)=>[ox+(wx-wy)*TW/2,oy+(wx+wy)*TH/2];
 const nP=Math.round((IS_PC?10:5)+s*3);for(let k=0;k<nP;k++){const a=h2(sd,k,11)*6.283,rr=h+.15+h2(sd,k,12)*(R0-h+.1),[px,py]=toS(Math.cos(a)*rr,Math.sin(a)*rr),r=.8+h2(sd,k,13)*1.3;
  x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(px+.6,py+.5,r*1.2,r*.6,0,0,7);x.fill();x.fillStyle=gt.pebble;x.beginPath();x.ellipse(px,py,r*1.1,r*.65,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.fillRect(px-r*.5,py-r*.4,r*.6,r*.3)}
 const nT=Math.round((IS_PC?14:7)+s*4);for(let k=0;k<nT;k++){const a=h2(sd,k,21)*6.283,rr=R0*(.82+h2(sd,k,22)*.3),[px,py]=toS(Math.cos(a)*rr,Math.sin(a)*rr),hh=2.5+h2(sd,k,23)*3;
  for(let j=-2;j<=2;j++){x.strokeStyle=gt.tuft[(k+j)&1];x.lineWidth=.9;x.beginPath();x.moveTo(px+j*.8,py);x.quadraticCurveTo(px+j*1.4,py-hh*.6,px+j*2.1,py-hh);x.stroke()}}
 if(gt.snow){x.fillStyle='rgba(235,242,250,.55)';for(let k=0;k<6;k++){const a=h2(sd,k,31)*6.283,rr=R0*(.9+h2(sd,k,32)*.2),[px,py]=toS(Math.cos(a)*rr,Math.sin(a)*rr);x.beginPath();x.ellipse(px,py,3+h2(sd,k,33)*3,1.4,0,0,7);x.fill()}}
 e={key,c,W,H,ox,oy};PATIO.set(b.id,e);if(PATIO.size>600){for(const k of PATIO.keys()){if(!G.blds.some(o=>o.id===k))PATIO.delete(k)}}return e}
// tufos e poeira na FRENTE da base (desenhados depois do prédio): escondem o corte reto do sprite sobre o terreno
const FRINGE=new Map();
function fringeSpr(b){const key=b.id+'|'+b.s+'|'+MAPID;let e=FRINGE.get(b.id);if(e&&e.key===key)return e;const s=b.s,W=Math.ceil(s*TW)+24,H=26,S=IS_PC?1.5:1,c=document.createElement('canvas');c.width=Math.ceil(W*S);c.height=Math.ceil(H*S);const x=c.getContext('2d');x.scale(S,S);
 const gt=groundTone(b),sd=b.id*13+5,half=s*TW/2,ox=W/2,base=H-8;// base = vértice de baixo da planta; bordas vão até os vértices esquerdo/direito (subindo s*TH/2)
 const n=Math.round((IS_PC?16:8)*s);for(let k=0;k<n;k++){const u=h2(sd,k,1)*2-1,px=ox+u*half,py=base-Math.abs(u)*s*TH/2+1+h2(sd,k,2)*1.5,hh=2+h2(sd,k,3)*3.2;
  if(h2(sd,k,4)<.3){x.fillStyle='rgba(120,100,70,.35)';x.beginPath();x.ellipse(px,py+.5,2.6,1,0,0,7);x.fill();continue}
  for(let j=-1;j<=1;j++){x.strokeStyle=gt.tuft[(k+j+2)&1];x.lineWidth=.85;x.beginPath();x.moveTo(px+j,py+1);x.quadraticCurveTo(px+j*1.6,py-hh*.5,px+j*2.2,py-hh);x.stroke()}}
 e={key,c,W,H,ox,base};FRINGE.set(b.id,e);if(FRINGE.size>600){for(const k of FRINGE.keys()){if(!G.blds.some(o=>o.id===k))FRINGE.delete(k)}}return e}
function patioOk(b){const B=BT[b.type];return B&&!B.farm&&!B.wall&&!b.dead&&!(b.type==='dock'&&b.wet)}
drawPatios=function(onScr){for(const b of G.blds){if(!patioOk(b)||!onScr(b.x,b.y))continue;if(b.team!==ME&&!G.exp[(b.ty|0)*N+(b.tx|0)])continue;const e=patioSpr(b),cx=isoX(b.x,b.y),cy=isoY(b.x,b.y);X.drawImage(e.c,cx-e.ox,cy-e.oy,e.W,e.H)}};
drawBldContact=function(){};// a sombra de contato agora faz parte do pátio pré-desenhado
{const drawBldO=drawBld;drawBld=function(b){drawBldO(b);if(!patioOk(b)||!b.done||CAM.z<.5||GFX.lv===0&&IS_MOB)return;try{const e=fringeSpr(b),cx=isoX(b.x,b.y),by=isoY(b.x,b.y)+b.s*TH/2;X.drawImage(e.c,cx-e.ox,by-e.base,e.W,e.H)}catch(err){}}}
{const startGP=startGame;startGame=function(...a){PATIO.clear();FRINGE.clear();PGRID=null;return startGP(...a)}}

// ================= AUDITORIA DAS 6 CIVILIZAÇÕES: itens 1 a 11 do checklist aprovado =================
// ---------- A) criaturas míticas novas (Japoneses e Hindus), mesma fórmula de custo das demais ----------
const MYTH3={
 komainu:['Komainu, Cão-Leão Guardião','quad','#5a9a7a',480,22,0,1.7,5,'',{ic:'🦁'}],
 yurei:['Yūrei','giant','#dfe8f4',300,17,5,1.8,1,'',{ic:'👻',sc:.95}],
 nue:['Nue','quad','#6a5a8a',420,22,0,2.2,2,'',{ic:'🐒'}],
 yaksha:['Yaksha','giant','#2a7a5a',560,26,0,1.4,4,'knock',{ic:'🗿',sc:1.2}],
 simha:['Simha, Leão Sagrado','quad','#e0b040',460,24,0,1.9,4,'',{ic:'🦁'}],
 airavata:['Airavata, Elefante Celeste','quad','#f4f2ee',720,28,0,1.2,5,'',{ic:'🐘',sc:1.3}]};
for(const k in MYTH3){const[n,arch,col,hp,atk,rng,spd,arm,sp,ex]=MYTH3[k];const pop=hp<300?2:hp<450?3:hp<600?4:5;
 UT[k]=Object.assign({cls:'myth',n,arch,col,hp,atk,rng,rate:rng?1.8:1.5,spd,arm,sp,pop,time:14+pop*3,sight:rng?9:8,r:.42+(pop-2)*.08,fly:false,
  cost:{f:Math.round((hp*.22+atk*2.5)/10)*10,g:Math.round((hp*.18+atk*3+rng*12)/10)*10,fav:Math.round(hp/32+atk/3)}},ex)}
Object.assign(MSK,{
 komainu:MS('duelo','Guardião do Santuário','shield','gatilho',18,0,{shF:.45,dur:5,refl:.15},'Ao ficar ferido, reduz 55% do dano por 5 s e devolve 15%.'),
 yurei:MS('area','Lamento de Yomi','eclipse','aura',18,0,{area:2.4,dmg:22,weak:.65,dur:5},'Grito fantasmagórico: dano em área e −35% de ataque nos inimigos.'),
 nue:MS('mobilidade','Nuvem Negra','pounce','investida',14,6.5,{dmg:50,stun:.8},'Salta da névoa sobre um alvo isolado e o derruba por 0,8 s.'),
 yaksha:MS('impacto','Pisada do Guardião','stomp','aura',15,0,{area:2.1,dmg:40,stun:1,kb:1},'Bate o pé no chão: dano em área, empurrão e atordoa por 1 s.'),
 simha:MS('duelo','Rugido do Leão Sagrado','execute','ativa',14,1.8,{dmg:55,pct:.05,heavy:1.4},'Bote certeiro: dano + 5% da vida do alvo, 40% mais forte contra alvos pesados.'),
 airavata:MS('impacto','Investida Celeste','stomp','aura',16,0,{area:2.4,dmg:48,stun:1,kb:1.6},'Pisoteia em área com empurrão forte e atordoa por 1 s.')});
// arte: base de criaturas já desenhadas, recolorida, com um elemento próprio (aura, chamas, halo) desenhado por cima
const auraUnder=(fn,col,ry,y)=>(x,F,tc)=>{const g=x.createRadialGradient(0,y||-30,2,0,y||-30,ry||46);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.ellipse(0,y||-30,(ry||46)*1.25,ry||46,0,0,7);x.fill();fn(x,F,tc)};
function hitodama(x,F,tc){const t=(F.ph||0)+(F.walk?0:.6);for(let i=0;i<3;i++){const a=t*1.4+i*2.1,px=Math.cos(a)*30,py=-58+Math.sin(a*1.3)*8-i*6;const g=x.createRadialGradient(px,py,0,px,py,7);g.addColorStop(0,'rgba(220,240,255,.95)');g.addColorStop(.5,'rgba(120,190,255,.55)');g.addColorStop(1,'rgba(120,190,255,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,7,0,7);x.fill();
 x.fillStyle='rgba(160,210,255,.45)';x.beginPath();x.moveTo(px-3,py);x.quadraticCurveTo(px-6,py+8,px-1,py+12);x.quadraticCurveTo(px+3,py+6,px+3,py);x.fill()}}
function nueCloud(x,F){x.fillStyle='rgba(40,34,60,.42)';for(let i=0;i<6;i++){const px=-34+i*13,py=-4+Math.sin((F.ph||0)+i)*2;x.beginPath();x.ellipse(px,py,11,5,0,0,7);x.fill()}
 x.strokeStyle='rgba(200,190,255,.55)';x.lineWidth=1;x.beginPath();x.moveTo(-20,-8);x.lineTo(-14,-16);x.lineTo(-17,-16);x.lineTo(-11,-26);x.stroke()}
function komainuMane(x,F){x.fillStyle='#c0392b';x.beginPath();x.ellipse(26,-40,9,4,.4,0,7);x.fill();ell(x,30,-36,2.6,2.6);fst(x,rg(x,29,-37,3,['#fff0a0','#e8b83a','#8a5a10']),.5)}
function yakshaCrown(x){for(let i=-2;i<=2;i++){pth(x,[[i*5-2.4,-88],[i*5,-98-(i===0?6:0)],[i*5+2.4,-88]]);fst(x,lg(x,0,-100,0,-86,['#fff0a0','#e8b83a','#8a5a10']),.5)}}
function simhaHalo(x,F){x.strokeStyle='rgba(255,200,80,.6)';x.lineWidth=1.4;const t=F.ph||0;for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.2;x.beginPath();x.moveTo(30+Math.cos(a)*12,-46+Math.sin(a)*12);x.lineTo(30+Math.cos(a)*17,-46+Math.sin(a)*17);x.stroke()}}
function airavataCrest(x){const g=x.createRadialGradient(0,-70,4,0,-70,90);g.addColorStop(0,'rgba(255,240,180,.35)');g.addColorStop(1,'rgba(255,240,180,0)');x.fillStyle=g;x.beginPath();x.ellipse(0,-70,110,80,0,0,7);x.fill()}
Object.assign(PRO_DEF,{komainu:Object.assign({},PRO_DEF.lobo),yurei:Object.assign({},PRO_DEF.sombra),nue:Object.assign({},PRO_DEF.quimera),yaksha:Object.assign({},PRO_DEF.troll),simha:Object.assign({},PRO_DEF.leao),airavata:Object.assign({},PRO_DEF.elefante,{k:.55})});
Object.assign(PRO_DRAW,{
 komainu:recolor(PRO_DRAW.lobo,'sepia(.5) hue-rotate(95deg) saturate(1.3) brightness(1.05)',komainuMane),
 yurei:auraUnder(recolor(PRO_DRAW.sombra,'grayscale(.7) brightness(1.75) contrast(.9) hue-rotate(180deg)',hitodama),'rgba(180,220,255,.28)',40,-34),
 nue:recolor(PRO_DRAW.quimera,'hue-rotate(220deg) saturate(.7) brightness(.85)',nueCloud),
 yaksha:recolor(PRO_DRAW.troll,'hue-rotate(120deg) saturate(1.4) brightness(1.05)',yakshaCrown),
 simha:recolor(PRO_DRAW.leao,'saturate(1.5) brightness(1.12) hue-rotate(-8deg)',simhaHalo),
 airavata:auraUnder(recolor(PRO_DRAW.elefante,'grayscale(.85) brightness(1.55) contrast(1.05)'),'rgba(255,236,170,.3)',70,-60)});
// ---------- B) 4º deus maior: Hachiman (Japão) e Ganesha (Índia) ----------
// novo poder divino de Hachiman: chuva de flechas sagradas numa área (dano espalhado, impacto médio)
POWERS.volley={ic:'🏹',d:'Uma chuva de flechas sagradas cai sobre os inimigos numa área.'};if(!TARGETED.includes('volley'))TARGETED.push('volley');POWER_FAV.volley=95;
GODS.hachiman=Object.assign({},{n:'Hachiman',ic:'🏹',major:1,civ:'jap',power:'volley',pn:'Chuva de Flechas Sagradas',pas:{arcAtk:1.12},pt:'Arqueiros +12% de ataque',creatures:['tengu','komainu','yurei'],
 abil:[A('Arco Sagrado',1,{pas:{arcRng:1},d:'Arqueiros +1 de alcance'}),A('Saraivada',2,{act:'volley',cd:100,d:'Chuva de flechas a cada 100 s'}),A('Guardião da Guerra',3,{pas:{humArm:1},d:'Soldados e heróis +1 de armadura'}),
  A('Vento Divino',4,{act:'wind',cd:120,d:'Kamikaze que empurra inimigos a cada 120 s'}),A('Grande Bodhisattva',5,{pas:{humAtk:1.1,mythAtk:1.1},d:'Soldados e heróis +10% de ataque · Criaturas míticas +10% de ataque'})]});
GODS.ganesha=Object.assign({},{n:'Ganesha',ic:'🐘',major:1,civ:'hin',power:'summon',sum:'airavata',pn:'Elefantes Celestes',pas:{gold:1.12},pt:'Ouro +12%',creatures:['airavata','yaksha','vanara'],
 abil:[A('Removedor de Obstáculos',1,{pas:{spd:1.06},d:'Velocidade +6%'}),A('Presas de Marfim',2,{act:'armor',cd:90,d:'Armadura extra em área a cada 90 s'}),A('Sabedoria',3,{pas:{favor:1.12},d:'Favor +12%'}),
  A('Manada Sagrada',4,{act:'summon',cd:160,d:'Invoca um Elefante Celeste a cada 160 s'}),A('Senhor dos Começos',5,{pas:{gather:1.1,heavyHp:1.1},d:'Coleta +10% · Unidades pesadas +10% de vida'})]});
// deuses menores novos que ocupam as vagas deixadas por Hachiman e Ganesha
Object.assign(GODS,{ebisu:MG('Ebisu','🎣','kappa','banquet','Rede da Fartura',{farm:1.12}),parvati:MG('Parvati','🪔','naga','banquet','Bênção de Parvati',{humHp:1.1,food:1.08})});
Object.assign(REL,{ebisu:'kami dos pescadores e da fartura',parvati:'deusa-mãe, esposa de Shiva'});
// ---------- C) deuses menores sem repetição excessiva (cada criatura no máximo 2×, cada poder 1× entre os menores) ----------
Object.assign(GODS.inari,{myth:'kitsune',power:'prosper'});Object.assign(GODS.fujin,{myth:'tengu',power:'wind'});Object.assign(GODS.raijin,{myth:'oni',power:'storm'});
Object.assign(GODS.ryujin,{myth:'ryu',power:'rain'});Object.assign(GODS.tsukuyomi,{myth:'nue',power:'curse'});Object.assign(GODS.bishamon,{myth:'komainu',power:'armor'});
Object.assign(GODS.benzaiten,{myth:'ryu',power:'bounty',pn:'Moedas de Benzaiten'});Object.assign(GODS.takemikazuchi,{myth:'omukade',power:'bolt'});Object.assign(GODS.izanami,{myth:'yurei',power:'meteor'});
Object.assign(GODS.surya,{myth:'garuda',power:'meteor'});Object.assign(GODS.hanuman,{myth:'vanara',power:'armor'});Object.assign(GODS.agni,{myth:'rakshasa',power:'storm'});
Object.assign(GODS.durga,{myth:'simha',power:'freeze',pn:'Olhar de Durga'});Object.assign(GODS.varuna,{myth:'makara',power:'rain'});Object.assign(GODS.indra,{myth:'airavata',power:'bolt'});
Object.assign(GODS.lakshmi,{myth:'yaksha',power:'prosper'});Object.assign(GODS.kali,{myth:'asura',power:'curse'});Object.assign(GODS.krishna,{myth:'garuda',power:'heal'});
const MIN_JAP={2:['inari','ebisu'],3:['raijin','fujin'],4:['ryujin','tsukuyomi'],5:['bishamon','benzaiten'],6:['takemikazuchi','izanami']};
const MIN_HIN={2:['parvati','surya'],3:['hanuman','agni'],4:['durga','varuna'],5:['indra','lakshmi'],6:['kali','krishna']};
CIVS.jap.majors=['amaterasu','susanoo','izanagi','hachiman'];CIVS.hin.majors=['shiva','vishnu','brahma','ganesha'];CIVS.jap.minors=JSON.parse(JSON.stringify(MIN_JAP));CIVS.hin.minors=JSON.parse(JSON.stringify(MIN_HIN));
const flipM=M=>{const o={};for(const a in M)o[a]=M[a].slice().reverse();return o};
GODS.amaterasu.minors=JSON.parse(JSON.stringify(MIN_JAP));GODS.susanoo.minors=flipM(MIN_JAP);GODS.izanagi.minors=JSON.parse(JSON.stringify(MIN_JAP));GODS.hachiman.minors=flipM(MIN_JAP);
GODS.shiva.minors=JSON.parse(JSON.stringify(MIN_HIN));GODS.vishnu.minors=flipM(MIN_HIN);GODS.brahma.minors=JSON.parse(JSON.stringify(MIN_HIN));GODS.ganesha.minors=flipM(MIN_HIN);
for(const g of['hachiman','ganesha','amaterasu','susanoo','izanagi','shiva','vishnu','brahma'])GODS[g].civ=GODS[g].civ||(['hachiman','amaterasu','susanoo','izanagi'].includes(g)?'jap':'hin');
// poderes novos/ajustados: chuva de flechas e invocação de Elefantes Celestes (2 por poder, 1 por habilidade)
{const doEffectV=doEffect;doEffect=function(p,k,x,y,m,label,sum){
 if(k==='volley'){G.fx.push({k:'volley',x,y,t:G.t,team:p.id,m:m||1,n:Math.round(26*(m||1)),last:0});if(p.id===ME||G.vis[clamp(y|0,0,N-1)*N+clamp(x|0,0,N-1)])SFX.play('bow',1);return}
 if(k==='summon'&&sum==='airavata'){const n=Math.max(1,Math.round(2*(m||1)));for(let i=0;i<n;i++){const q=landNear?landNear(x+(R()-.5)*2,y+(R()-.5)*2,3):null;const u=spawnUnit('airavata',p.id,q?q.x+.5:x,q?q.y+.5:y,{tmp:45});if(u)G.fx.push({k:'poof',x:u.x,y:u.y,t:G.t})}if(p.id===ME)msg('🐘 '+(label||'Elefantes Celestes')+': '+n+' Airavata atendem ao chamado.','g');return}
 return doEffectV(p,k,x,y,m,label,sum)}}
{const fxTickV=fxTick;fxTick=function(dt){fxTickV(dt);if(!G)return;for(const f of G.fx){if(f.k!=='volley'||f.n<=0)continue;if(G.t-f.last<.04)continue;f.last=G.t;const per=Math.max(1,Math.round(dt/.04));for(let j=0;j<per&&f.n>0;j++){f.n--;
  const foes=nearUnits(f.x,f.y,4.5).filter(o=>hostile(f.team,o.team)&&!o.dead);const tg=foes.length?pick(foes):null;const tx=tg?tg.x:f.x+(R()-.5)*7,ty=tg?tg.y:f.y+(R()-.5)*7;
  G.proj.push({k:'arrow',x:tx-2.2,y:ty-2.2,z:150,tgt:tg,tx,ty,dmg:tg?38*(f.m||1):0,team:f.team,sp:16,from:'pow'})}}}}
{const usePowerAIV=usePowerAI;usePowerAI=function(p,targets,defense,FOE){const i=p.powers?p.powers.findIndex(w=>w.k==='volley'&&!w.used):-1;if(i>=0&&targets&&targets.length>=3&&R()<.3){const t=targets[0];if(castPower(p,i,t.x,t.y))return}return usePowerAIV(p,targets,defense,FOE)}}
// desenho da chuva de flechas (área + flechas caindo)
{const drawFxV=drawFx;drawFx=function(){drawFxV();for(const f of G.fx){if(f.k!=='volley')continue;const a=G.t-f.t;if(a>1.3)continue;const s=toScreenW(f.x,f.y);X.save();X.globalAlpha=Math.max(0,.5-a*.35);X.strokeStyle='#f2c94c';X.lineWidth=2;X.setLineDash([5,4]);X.beginPath();X.ellipse(s.x,s.y,4.5*TW/2,4.5*TH/2,0,0,7);X.stroke();X.setLineDash([]);
 X.globalAlpha=1;X.strokeStyle='rgba(60,40,20,.85)';X.lineWidth=1.2;for(let k=0;k<14;k++){const ph=(a*2.2+k*.071)%1,px=s.x+(h2(k,3,f.t*100|0)-.5)*TW*4,py=s.y+(h2(k,4,f.t*100|0)-.5)*TH*4-(1-ph)*120;X.beginPath();X.moveTo(px-3,py-9);X.lineTo(px,py);X.stroke()}X.restore()}}}
if(typeof POW_AOE!=='undefined')POW_AOE.volley=[4.5,'off'];
// ---------- D) unidade única de Era 3 no Estábulo para Gregos, Egípcios, Nórdicos, Astecas e Japoneses ----------
const UNIQ={greg:'hetairos',egito:'carroarq',nord:'varegue',azt:'ocelote',jap:'yabusame',hin:'elefante'};
Object.assign(UT,{
 hetairos:{cls:'cav',hp:230,atk:15,rng:0,rate:1.4,spd:2.35,arm:3,cost:{f:100,g:90,i:40},time:22,pop:3,sight:8,r:.42,ic:'🐎',age:3,civ:'greg',heavy:1,vs:{arc:1.2,siege:1.3},tip:'Hetairos: cavalaria de choque macedônia, forte contra arqueiros e máquinas de cerco.'},
 carroarq:{cls:'cav',hp:200,atk:11,rng:5,rate:1.7,spd:2.1,arm:2,cost:{w:90,g:100,i:30},time:22,pop:3,sight:9,r:.5,ic:'🏹',age:3,civ:'egito',sc:1.05,tip:'Carro Arqueiro: carruagem rápida com arqueiro, atira enquanto avança.'},
 varegue:{cls:'cav',hp:260,atk:17,rng:0,rate:1.6,spd:2.0,arm:3,cost:{f:110,g:90,i:50},time:24,pop:3,sight:8,r:.44,ic:'🪓',age:3,civ:'nord',heavy:1,bldBonus:1.4,vs:{inf:1.15},tip:'Cavaleiro Varegue: choque pesado com machado dinamarquês, bom contra infantaria e construções.'},
 ocelote:{cls:'cav',hp:165,atk:13,rng:0,rate:1.1,spd:2.6,arm:1,cost:{f:90,g:70},time:16,pop:2,sight:9,r:.34,ic:'🐆',age:3,civ:'azt',vs:{arc:1.3,vil:1.3},tip:'Guerreiro Ocelote: corredor de elite muito veloz, caça arqueiros e aldeões.'},
 yabusame:{cls:'cav',hp:180,atk:10,rng:5.5,rate:1.6,spd:2.5,arm:1,cost:{w:80,g:100,i:20},time:20,pop:2,sight:9,r:.4,ic:'🎯',age:3,civ:'jap',tip:'Yabusame: arqueiro samurai a cavalo, muito rápido e com bom alcance.'}});
UT.elefante.tip='Elefante de Guerra: muita vida e dano extra contra construções.';
Object.assign(CIVS.greg.un,{hetairos:'Hetairos',fboat:'Hálieus (barco grego)'});Object.assign(CIVS.egito.un,{carroarq:'Carro Arqueiro',fboat:'Barco de Papiro'});Object.assign(CIVS.nord.un,{varegue:'Cavaleiro Varegue',fboat:'Faering'});
Object.assign(CIVS.azt.un,{ocelote:'Guerreiro Ocelote',fboat:'Acalli (canoa asteca)'});Object.assign(CIVS.jap.un,{yabusame:'Yabusame',fboat:'Sampan'});Object.assign(CIVS.hin.un,{fboat:'Dhow Pesqueiro'});
for(const k of['hetairos','carroarq','varegue','ocelote','yabusame'])if(!BT.stable.trains.includes(k))BT.stable.trains.push(k);
BT.stable.d='Treina batedores, cavalaria e a unidade única de cada povo (Hetairos, Carro Arqueiro, Cavaleiro Varegue, Guerreiro Ocelote, Yabusame e Elefante de Guerra).';
markMil();
// bônus da unidade contra classes específicas
{const dmgMultU=dmgMult;dmgMult=function(u,e){let m=dmgMultU(u,e);const T=u&&UT[u.type];if(T&&T.vs&&e){const c=e.s?'bld':e.cls;if(T.vs[c])m*=T.vs[c]}return m}}
// arco nas mãos do cavaleiro (Yabusame e Carro Arqueiro): puxa no quadro 1, solta no quadro 2
function riderBow(x,hip,at,sk,o){const sh=[7,hip[1]-20],hd=[25,hip[1]-24],L=o.L||13,top=o.asym?L*1.35:L,bot=o.asym?L*.7:L;
 const pull=at===1?-16:at===2?-3:-4;x.save();x.translate(hd[0],hd[1]);
 x.strokeStyle=OL;x.lineWidth=3.2;x.beginPath();x.moveTo(-1,-top);x.quadraticCurveTo(at===1?11:8,(bot-top)/2,-1,bot);x.stroke();x.strokeStyle=o.col||'#7a4a20';x.lineWidth=1.9;x.stroke();
 if(o.wrap){x.strokeStyle=o.wrap;x.lineWidth=1;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(5,i*1.4-1);x.lineTo(8,i*1.4-1);x.stroke()}}
 x.strokeStyle='rgba(245,238,220,.95)';x.lineWidth=.6;x.beginPath();x.moveTo(-1,-top);x.lineTo(pull,0);x.lineTo(-1,bot);x.stroke();
 if(at!==2){limb(x,[pull,0],[pull+24,0],.55,.55,'#c8a060',.3);pth(x,[[pull+24,-1.6],[pull+29,0],[pull+24,1.6]]);fst(x,'#c8ccd4',.4);pth(x,[[pull,-1.8],[pull+4,0],[pull,1.8]]);fst(x,o.fletch||'#f4ecd8',.3)}
 x.restore();
 const hb=[hd[0]+pull,hd[1]];limb(x,[2,hip[1]-21],[(2+hb[0])/2,hip[1]-14],3.8,3.4,o.sleeve?lg(x,0,0,12,0,o.sleeve):sk(0,12,.8),1);limb(x,[(2+hb[0])/2,hip[1]-14],hb,3.4,3,sk(0,12,.8),1);ell(x,hb[0],hb[1],2.7,2.5);fst(x,o.hand,.8);
 limb(x,sh,hd,4,3.2,o.sleeve?lg(x,sh[0]-4,0,sh[0]+4,0,o.sleeve):sk(sh[0]-4,sh[0]+4,1),1);ell(x,sh[0],sh[1],4.6,4.4);fst(x,o.pad||o.hand,1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,o.hand,.9)}
function quiverOn(x,px,py,col,fl){x.save();x.translate(px,py);x.rotate(-.5);pth(x,[[-3,-2],[3,-2],[3,18],[-3,18]]);fst(x,lg(x,-3,0,3,0,col),1);for(let i=0;i<4;i++){x.strokeStyle='#5a3a1a';x.lineWidth=.8;x.beginPath();x.moveTo(-2+i*1.4,-2);x.lineTo(-2.4+i*1.6,-8);x.stroke();pth(x,[[-3.4+i*1.6,-8],[-2.4+i*1.6,-12],[-1.4+i*1.6,-8]]);fst(x,fl[i%fl.length],.3)}x.restore()}
// Hetairos: cavalo negro com xairel de pele de leopardo, capa púrpura, elmo beócio e lança longa (xyston)
function boeotian(x){pth(x,[[-10,3],[-11,-1],[-8,-4],[-6,-10],[0,-13],[6,-11],[8,-5],[11,-2],[11,2],[6,0],[-4,0]]);fst(x,rg(x,-1,-8,12,[GBZ[0],GBZ[1],GBZ[2]]),1.1);x.strokeStyle=GBZ[3];x.lineWidth=.7;x.beginPath();x.moveTo(-9,-2);x.quadraticCurveTo(0,-4,10,-1);x.stroke();
 x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=.8;x.beginPath();x.arc(-1,-8,5,3.6,4.8);x.stroke()}
function drawHetairos(x,F,tc){const y0=-F.bob;gHorse(x,F,tc,{armor:1,H:['#3e2e24','#261a12','#120a06'],metal:GBZ,cloth:['#9a4ab8','#6a2a8a','#2e0e40']});
 const cl=[[-20,-52+y0],[6,-53+y0],[8,-44+y0],[-22,-43+y0]];pth(x,cl);fst(x,lg(x,-22,-53+y0,8,-43+y0,['#f0c060','#d8a040','#9a6a20']),.9);x.save();pth(x,cl);x.clip();for(let i=0;i<14;i++){const px=-20+((i*7)%28),py=-51+((i*5)%8)+y0;x.strokeStyle='rgba(50,24,6,.85)';x.lineWidth=.8;x.beginPath();x.arc(px,py,1.3,0,7);x.stroke()}x.restore();
 gRider(x,F,tc,{torso:['#fbf6ea','#e2d6bc','#a8987a'],thigh:['#f2ece0','#b8b0a0'],shin:[GBZ[2],GBZ[1],GBZ[0]],
  back:(x,y0)=>{const fl=F.walk?Math.sin(F.ph)*2.5:0;pth(x,[[-6,-74+y0],[6,-74+y0],[2,-62+y0],[-16-fl,-44+y0],[-28-fl,-50+y0],[-18,-66+y0]]);fst(x,lg(x,-28,-74+y0,6,-44+y0,['#b05ac8','#7a2a9a','#3a0e50']),1);x.strokeStyle='#e8b83a';x.lineWidth=.8;x.beginPath();x.moveTo(-16-fl,-45+y0);x.lineTo(-27-fl,-50+y0);x.stroke()},
  chest:(x,hip)=>{x.strokeStyle='#c8a040';x.lineWidth=1;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-7,hip[1]-18+i*4);x.lineTo(9,hip[1]-18+i*4);x.stroke()}ell(x,1,hip[1]-14,3,3);fst(x,rg(x,0,hip[1]-15,3,['#fff0b0','#e0b33a','#8a5a10']),.6);
   for(let i=0;i<5;i++){pth(x,[[-6+i*3,hip[1]],[-3+i*3,hip[1]],[-3.4+i*3,hip[1]+6],[-6.4+i*3,hip[1]+6]]);fst(x,'#f4ecd8',.5)}pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},
  head:(x)=>{ell(x,0,3,5,5);fst(x,'#d09a70',.6);boeotian(x)},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[12,hip[1]-30]:at===2?[19,hip[1]-16]:[15,hip[1]-13],hd=at===1?[16,hip[1]-36]:at===2?[28,hip[1]-14]:[23,hip[1]-11];const ang=at===1?-.15:at===2?.2:.08;
   x.save();x.translate(hd[0],hd[1]);x.rotate(ang);limb(x,[-46,0],[40,0],1.3,1.2,lg(x,0,-2,0,2,['#4a2a10','#b08050','#4a2a10']),.6);pth(x,[[40,-1.6],[44,-3.6],[56,0],[44,3.6],[40,1.6]]);fst(x,lg(x,40,-4,56,4,['#fff0c0','#d8a040','#6a4214']),.8);pth(x,[[-46,-1.4],[-52,0],[-46,1.4]]);fst(x,GBZ[1],.5);x.restore();
   limb(x,sh,el,4,3.6,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.8,4.6);fst(x,lg(x,sh[0]-5,sh[1]-5,sh[0]+5,sh[1]+5,[GBZ[0],GBZ[1],GBZ[2]]),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,'#e0b088',.9)}})}
// Carro Arqueiro egípcio: carruagem azul e ouro, cavalos negro e cinza, arqueiro com arco composto
function drawCarroArq(x,F,tc){const y0=-F.bob*.35,at=F.atk,rot=F.walk?F.ph*1.6:.3;
 eWheel(x,-24,-17+y0,10.5,rot+.4,.62);const F2=Object.assign({},F,{leg:F.leg2,leg2:F.leg});
 x.save();x.translate(24,-4);x.scale(.72,.72);gHorse(x,F2,tc,{H:['#7a7a82','#4e4e56','#26262c'],cloth:['#4adcc8',ETQ,'#146a5a']});x.restore();
 x.strokeStyle=OL;x.lineWidth=3;x.beginPath();x.moveTo(-14,-24+y0);x.quadraticCurveTo(2,-26+y0,16,-30);x.stroke();x.strokeStyle='#e0b33a';x.lineWidth=1.6;x.stroke();
 x.save();x.translate(14,0);x.scale(.76,.76);gHorse(x,F,tc,{H:['#2e2620','#1a1410','#0a0806'],cloth:['#4a7ae0',EBL,'#0a2058']});x.restore();
 // plumas nos cavalos
 for(const[px,py]of[[34,-60],[42,-58]]){pth(x,[[px,py+y0],[px-2,py-10+y0],[px+3,py-12+y0],[px+2,py+y0]]);fst(x,'#e84a3a',.5)}
 x.save();x.translate(-27,0);gRider(x,F,tc,{skin:ESK,hx:0,hy:-36,torso:['#fbf6e8','#e0d4b8','#a8987a'],thigh:ELIN,
  back:(x,y0)=>quiverOn(x,-8,-58+y0,['#d8a860','#8a5a28'],['#f4ecd8','#2fb0a0']),
  chest:(x,hip)=>{usekh(x,hip[0]+1,hip[1]-21,4,[EGO,ETQ,EBL]);x.strokeStyle='#e0b33a';x.lineWidth=1.2;x.beginPath();x.moveTo(hip[0]-7,hip[1]-6);x.lineTo(hip[0]+9,hip[1]-6);x.stroke()},
  head:(x)=>{eFace(x,{wig:false});const kh=[[-7.6,4],[-8.6,-4],[-5,-10.6],[2,-11.4],[6.6,-8],[7.2,-3.6],[2,-5],[-2.6,-4.6],[-3.6,4]];pth(x,kh);fst(x,lg(x,-8,-11,7,4,['#5a8ae8',EBL,'#0a2058']),1);x.fillStyle=EGO;for(let i=0;i<5;i++){ell(x,-5+i*2.4,-7+(i%2),.7,.7);x.fill()}
   pth(x,[[3,-11],[6,-15],[5,-10]]);fst(x,EGO,.5)},
  arms:(x,hip,at,sk)=>riderBow(x,hip,at,sk,{col:'#5a3418',wrap:EGO,hand:ESK[0],pad:EGO,L:14,fletch:ETQ})});x.restore();
 const box=[[-40,-40+y0],[-34,-44+y0],[-12,-44+y0],[-8,-38+y0],[-10,-22+y0],[-42,-22+y0]];pth(x,box);fst(x,lg(x,-42,-44+y0,-8,-22+y0,['#5a8ae8','#1f4fa8','#0a2058']),1.3);
 x.save();pth(x,box);x.clip();x.fillStyle=EGO;x.fillRect(-44,-41+y0,40,2.2);x.fillStyle='#e84a3a';x.fillRect(-44,-31+y0,40,1.6);x.fillStyle=EGO;x.fillRect(-44,-26+y0,40,1.2);
 x.fillStyle=EGO;for(let i=0;i<3;i++){pth(x,[[-36+i*9,-36+y0],[-33+i*9,-40+y0],[-30+i*9,-36+y0],[-33+i*9,-33+y0]]);x.fill()}x.restore();
 pth(x,[[-12,-42+y0],[-7,-44+y0],[-5,-30+y0],[-9,-28+y0]]);fst(x,lg(x,-12,0,-5,0,['#d8a860','#8a5a28']),.8);x.fillStyle=tc;x.fillRect(-11,-38+y0,5,1.4);
 x.fillStyle='#3a2a1a';x.fillRect(-42,-66+y0,1.4,26);pth(x,[[-40.6,-66+y0],[-30,-63+y0],[-40.6,-59+y0]]);fst(x,tc,.5);
 eWheel(x,-26,-14+y0,12,rot,1)}
// Cavaleiro Varegue: cavalo pesado com barda de malha, cota longa, elmo de nasal, escudo amendoado e machado dinamarquês
function kiteShield(x,cx,cy,tc){x.save();x.translate(cx,cy);pth(x,[[-8,-12],[8,-12],[9,-4],[0,16],[-9,-4]]);fst(x,lg(x,-9,0,9,0,[shade(tc,1.15),tc,shade(tc,.7)]),1.2);x.strokeStyle='#f2e8d0';x.lineWidth=1.6;x.beginPath();x.moveTo(0,-12);x.lineTo(0,15);x.moveTo(-8.4,-5);x.lineTo(8.4,-5);x.stroke();
 x.strokeStyle=NIR[2];x.lineWidth=1.2;x.beginPath();x.moveTo(-8,-12);x.lineTo(8,-12);x.lineTo(9,-4);x.lineTo(0,16);x.lineTo(-9,-4);x.closePath();x.stroke();ell(x,0,-5,2.4,2.4);fst(x,rg(x,-.5,-5.5,3,[NIR[0],NIR[1],NIR[2]]),.6);x.restore()}
function drawVaregue(x,F,tc){const y0=-F.bob;gHorse(x,F,tc,{armor:1,H:['#4a3e36','#2e2620','#16120e'],metal:NIR,cloth:['#6a6e78','#44484e','#22262a']});
 x.save();const bd=[[-28,-46+y0],[10,-50+y0],[14,-30+y0],[-26,-28+y0]];pth(x,bd);x.clip();x.strokeStyle='rgba(30,34,40,.4)';x.lineWidth=.45;for(let r=0;r<14;r++)for(let i=0;i<15;i++){x.beginPath();x.arc(-28+i*3+(r%2)*1.5,-50+r*1.6+y0,1,0,Math.PI);x.stroke()}x.restore();
 gRider(x,F,tc,{skin:NSK,torso:[NIR[0],NIR[1],NIR[2]],thigh:[NIR[1],NIR[2]],shin:['#5a4a36','#2e2418'],
  back:(x,y0)=>{kiteShield(x,-8,-58+y0,tc)},
  chest:(x,hip)=>{x.save();x.beginPath();x.rect(-9,hip[1]-23,20,26);x.clip();x.strokeStyle='rgba(30,34,40,.5)';x.lineWidth=.45;for(let r=0;r<16;r++)for(let i=0;i<7;i++){x.beginPath();x.arc(-8+i*3+(r%2)*1.5,hip[1]-22+r*1.6,1,0,Math.PI);x.stroke()}x.restore();
   pth(x,[[-7,hip[1]-3],[9,hip[1]-3],[9,hip[1]],[-7,hip[1]]]);fst(x,'#5a3a1a',.6);ell(x,1,hip[1]-1.5,1.6,1.6);fst(x,'#c8ccd4',.4);x.fillStyle=tc;x.fillRect(-7,hip[1]-23,16,2)},
  head:(x)=>nHead(x,{hair:'#8a5a2a',helm:'nasal',beard:1}),
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[6,hip[1]-36]:at===2?[18,hip[1]-18]:[14,hip[1]-14],hd=at===1?[0,hip[1]-48]:at===2?[28,hip[1]-18]:[22,hip[1]-12];const ang=at===1?-2.2:at===2?.6:-.9;
   x.save();x.translate(hd[0],hd[1]);x.rotate(ang);nAxe(x,true);x.restore();limb(x,sh,el,4,3.6,lg(x,sh[0]-4,0,sh[0]+4,0,[NIR[2],NIR[1],NIR[0]]),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.8,4.6);fst(x,rg(x,sh[0],sh[1],5,[NIR[0],NIR[1],NIR[2]]),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,'#5a3a1a',.9)}})}
// Guerreiro Ocelote: corpo pintado com rosetas, elmo de cabeça de ocelote, adaga de obsidiana e escudo de penas, em corrida baixa
function drawOcelote(x,F,tc){const O=['#e8b070','#c07a3a','#6a3a12'];
 const ros=(x,pts)=>{for(const[a,b,r]of pts){x.strokeStyle='rgba(30,14,2,.9)';x.lineWidth=.9;x.beginPath();x.arc(a,b,r,.3,5.6);x.stroke();x.fillStyle='rgba(120,60,14,.6)';x.beginPath();x.arc(a,b,r*.5,0,7);x.fill()}};
 x.save();x.translate(0,4);x.rotate(.06);
 egHum(x,F,tc,{skin:O,kilt:['#fbf4e0','#d8c8a0'],foot:'#5a3410',thigh:O,shin:O,
  back:(x,y0,at,F)=>{const sw=F.walk?Math.sin(F.ph)*.3:0;x.save();x.translate(-9,-38+y0);x.rotate(.7+sw);x.strokeStyle=OL;x.lineWidth=3.8;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-10,8,-12,20);x.stroke();x.strokeStyle=O[1];x.lineWidth=2.4;x.stroke();x.strokeStyle='#1a0c02';x.lineWidth=1.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-5-i*2.6,4+i*5);x.lineTo(-3-i*2.6,6+i*5);x.stroke()}x.restore();
   for(let i=0;i<5;i++){const a=-1.2+i*.32;pth(x,[[-6,-62+y0],[-6+Math.cos(a)*16,-62+y0+Math.sin(a)*16],[-4+Math.cos(a)*14,-60+y0+Math.sin(a)*14]]);fst(x,[AJD,ARD,AGO,AJD,ATQ][i],.5)}},
  legDeco:(x,h,kn,ft,k)=>ros(x,[[h[0],h[1]+6,1.4],[kn[0]+1,kn[1]-3,1.2],[kn[0],kn[1]+6,1.1]]),
  armDeco:(x,sh,e,hd,k)=>ros(x,[[(sh[0]+e[0])/2,(sh[1]+e[1])/2,1.2]]),
  chest:(x,y0)=>{ros(x,[[-7,-56+y0,1.7],[1,-53+y0,1.9],[8,-57+y0,1.5],[-4,-46+y0,1.6],[6,-46+y0,1.6]]);x.strokeStyle='#1a0c02';x.lineWidth=1.2;x.beginPath();x.moveTo(-3,-62+y0);x.lineTo(-1,-44+y0);x.stroke()},
  apron:(x,y0)=>{pth(x,[[-3,-39+y0],[4,-39+y0],[5,-26+y0],[-4,-26+y0]]);fst(x,lg(x,0,-39+y0,0,-26+y0,['#ffffff','#d8ccb0']),.6);x.fillStyle=ATQ;x.fillRect(-3,-29+y0,8,1.6)},
  belt:[AGO,'#8a5a10'],
  head:(x)=>{ell(x,1,1,5.6,6);fst(x,rg(x,1,0,7,ASK),1);pth(x,[[-9,4],[-10,-3],[-7,-10],[-1,-13],[6,-12],[11,-7],[12,-2],[7,-1],[3,-5],[-3,-4],[-4,4]]);fst(x,rg(x,0,-6,13,O),1.1);
   pth(x,[[-6,-11],[-7,-17],[-2,-12]]);fst(x,O[1],.7);pth(x,[[2,-13],[3,-18],[6,-12]]);fst(x,O[1],.7);ros(x,[[-4,-7,1.3],[2,-9,1.2],[7,-7,1]]);
   pth(x,[[7,-1],[13,-2],[12,1],[7,1]]);fst(x,'#fbf4e0',.5);ell(x,8,-7,1.2,1);x.fillStyle='#e8d020';x.fill()},
  arms:(x,y0,at,sk,F)=>{const shF=[11,-58+y0],el=at===1?[16,-70+y0]:at===2?[24,-52+y0]:[18,-48+y0],hd=at===1?[14,-80+y0]:at===2?[34,-50+y0]:[26,-42+y0];
   x.save();x.translate(hd[0],hd[1]);x.rotate(at===1?-1.4:at===2?.1:-.5);limb(x,[-4,0],[6,0],1.5,1.5,'#5a3418',.5);pth(x,[[6,-2.6],[18,-1],[20,0],[18,1],[6,2.6]]);fst(x,lg(x,6,-3,20,3,['#3a3a4a','#121218','#4a4a5e']),.7);x.restore();
   limb(x,shF,el,4.4,3.8,sk(shF[0]-4,shF[0]+4,1),1);limb(x,el,hd,3.8,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,hd[0],hd[1],3,2.8);fst(x,O[0],.9);
   aShield(x,-12,-50+y0,tc,{base:['#f0d080',AGO,'#8a5a10'],fringe:[AJD,ARD,ATQ]})}});
 x.restore()}
// Yabusame: samurai a cavalo com arco yumi assimétrico, armadura laqueada vermelha, horo (capa-balão) e eboshi
function drawYabusame(x,F,tc){const y0=-F.bob;gHorse(x,F,tc,{armor:1,H:['#a8764a','#6e4626','#3a220e'],metal:['#fff0a0',JGO,'#8a5a10','#4a2c0a'],cloth:JRD});
 gRider(x,F,tc,{skin:JSK,torso:[JRD[0],JRD[1],JRD[2]],thigh:[JIN[0],JIN[2]],shin:[JLQ[0],JLQ[1]],
  back:(x,y0)=>{const fl=F.walk?Math.sin(F.ph)*2:0;ell(x,-14-fl*.5,-62+y0,12+fl*.3,10);fst(x,rg(x,-16,-66+y0,14,['#fbf8f0',shade(tc,1.2),tc]),1);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.ellipse(-14-fl*.5,-62+y0,12-i*4,10-i*3,0,0,7);x.stroke()}
   quiverOn(x,-6,-60+y0,[JLQ[0],JLQ[2]],['#fbf8f0','#141418'])},
  chest:(x,hip)=>{x.strokeStyle=JGO;x.lineWidth=.8;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-7,hip[1]-20+i*3.6);x.lineTo(9,hip[1]-20+i*3.6);x.stroke()}pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},
  head:(x)=>{jFace(x);pth(x,[[-7,-4],[-6,-12],[0,-17],[5,-15],[6,-8],[3,-5]]);fst(x,lg(x,-7,-17,6,-4,['#3a3a44','#141418']),1);x.strokeStyle='#fbf8f0';x.lineWidth=.6;x.beginPath();x.moveTo(-6,-6);x.lineTo(5,-7);x.stroke();
   x.strokeStyle='#fbf8f0';x.lineWidth=.8;x.beginPath();x.moveTo(-6,-4);x.quadraticCurveTo(-3,2,2,4);x.stroke()},
  arms:(x,hip,at,sk)=>riderBow(x,hip,at,sk,{col:'#2a1a10',asym:1,L:16,wrap:JRD[0],hand:JSK[0],pad:JRD[0],sleeve:[JRD[2],JRD[0]],fletch:'#fbf8f0'})})}
Object.assign(PRO_DEF,{hetairos_greg:{W:160,H:140,k:.44},carroarq_egito:Object.assign({},PRO_DEF.cav_egito),varegue_nord:{W:160,H:140,k:.44},ocelote_azt:{W:130,H:124,k:.4},yabusame_jap:{W:160,H:150,k:.43}});
Object.assign(PRO_DRAW,{hetairos_greg:drawHetairos,carroarq_egito:drawCarroArq,varegue_nord:drawVaregue,ocelote_azt:drawOcelote,yabusame_jap:drawYabusame});
// dica correta nos botões de treino das unidades novas
{const renderPanelU=renderPanel;renderPanel=function(){renderPanelU();try{if(!G)return;const p=G.P[ME];document.querySelectorAll('#cmds [data-c^="t:"]').forEach(b=>{const k=b.dataset.c.slice(2);const t=UT[k];if(t&&t.tip&&t.cls!=='myth')b.dataset.tip=effTip(p,k)+'. '+t.tip})}catch(e){}}}
// IA: inclui a unidade única do próprio povo no Estábulo (todos os níveis)
{const aiPickUnitU=aiPickUnit;aiPickUnit=function(ai,p,FOE,mix){const u=UNIQ[p.civ];if(u&&u!=='elefante'&&p.age>=3&&mix.includes('cav')&&trainOK(p,u)&&R()<.38&&canPay(p,costOf(p,u)))return u;return aiPickUnitU(ai,p,FOE,mix)}}
// ---------- E) catapulta própria para cada uma das 6 civilizações ----------
function catBase(x,F,tc,o){const at=F.atk,rot=F.walk?F.ph:0,W=o.W,M=o.M||['#c8ccd4','#8a8e96','#4a4e56'],arm=at===1?-1.25:at===2?.18:-.28;
 const wheel=(cx,cy,r)=>{if(o.wheel==='sled')return;if(o.wheel==='egy'){eWheel(x,cx,cy,r,rot,1);return}ell(x,cx,cy,r,r);fst(x,rg(x,cx-1,cy-1,r,[W[0],W[1],W[2]]),1.2);
  if(o.wheel==='disk'){ell(x,cx,cy,r*.62,r*.62);x.strokeStyle=M[1];x.lineWidth=1.2;x.stroke();for(let i=0;i<6;i++){const a=rot+i*Math.PI/3;ell(x,cx+Math.cos(a)*r*.8,cy+Math.sin(a)*r*.8,.9,.9);x.fillStyle=M[0];x.fill()}}
  else{x.strokeStyle=W[2];x.lineWidth=1.6;for(let i=0;i<(o.spokes||4);i++){const a=rot+i*Math.PI/(o.spokes||4);x.beginPath();x.moveTo(cx+Math.cos(a)*(r-1.4),cy+Math.sin(a)*(r-1.4));x.lineTo(cx-Math.cos(a)*(r-1.4),cy-Math.sin(a)*(r-1.4));x.stroke()}}
  ell(x,cx,cy,r+.6,r+.6);x.strokeStyle=M[2];x.lineWidth=1;x.stroke();ell(x,cx,cy,2.2,2.2);fst(x,M[1],.6)};
 if(o.wheel==='sled'){for(const dy of[0,3]){pth(x,[[-38,-6+dy],[34,-6+dy],[40,-12+dy],[38,-13+dy],[32,-8+dy],[-36,-8+dy]]);fst(x,lg(x,0,-13,0,-4,[W[0],W[2]]),1)}x.strokeStyle='#d8c890';x.lineWidth=.8;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-28+i*14,-8);x.lineTo(-28+i*14,-15);x.stroke()}}
 wheel(-24,-10,9);wheel(22,-10,9);
 // chassi
 const ch=[[-36,-15],[34,-15],[31,-25],[-32,-25]];pth(x,ch);fst(x,lg(x,0,-25,0,-15,[W[0],W[1],W[2]]),1.2);x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=.6;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-30+i*11,-24);x.lineTo(-31+i*11,-16);x.stroke()}
 o.band&&o.band(x);
 // estrutura
 if(o.frame==='box'){limb(x,[-20,-25],[-20,-58],2.6,2.4,W[1],1);limb(x,[6,-25],[6,-58],2.6,2.4,W[1],1);limb(x,[-23,-58],[9,-58],2.6,2.6,W[2],.8);limb(x,[-20,-40],[6,-40],1.6,1.6,W[2],.6)}
 else{limb(x,[-18,-25],[-6,-54],2.6,2.2,W[1],1);limb(x,[16,-25],[2,-54],2.6,2.2,W[1],1);limb(x,[-8,-52],[4,-52],2.4,2.4,W[2],.8)}
 // mola de torção (feixe de cordas) ou contrapeso
 if(o.torsion){for(let i=0;i<6;i++){ell(x,-15+i*2,-30,2.4,4.4);fst(x,o.rope||'#c8a070',.4)}pth(x,[[-18,-36],[-2,-36],[-2,-33],[-18,-33]]);fst(x,lg(x,0,-36,0,-33,M),.6);pth(x,[[-18,-27],[-2,-27],[-2,-24],[-18,-24]]);fst(x,lg(x,0,-27,0,-24,M),.6)}
 else{for(let i=0;i<5;i++){ell(x,-14+i*2,-30,2.4,4);fst(x,o.rope||'#c8a070',.4)}}
 // braço
 x.save();x.translate(-12,-30);x.rotate(arm);limb(x,[0,0],[46,0],2.8,2,lg(x,0,-3,0,3,[W[0],W[2]]),1);if(o.armBand){x.fillStyle=o.armBand;for(let i=0;i<3;i++)x.fillRect(10+i*11,-2.6,2.4,5.2)}
 if(!o.torsion&&o.weight){x.save();x.translate(-2,0);x.rotate(-arm);pth(x,[[-7,0],[7,0],[6,10],[-6,10]]);fst(x,lg(x,-7,0,7,0,o.weight),1);x.restore()}
 if(o.cup==='sling'){x.strokeStyle='#5a4a30';x.lineWidth=1;x.beginPath();x.moveTo(46,0);x.quadraticCurveTo(52,8,48,12);x.stroke();ell(x,48,12,4,2.6);fst(x,o.slingCol||'#e8dcc0',.6);if(at!==2){ell(x,48,9,4.2,4);fst(x,rg(x,47,8,5,o.stone||['#c4c0b4','#8a867c','#4a4840']),.8)}}
 else{ell(x,48,-2,6.4,4);fst(x,o.cupCol||'#5a3a1a',1);if(at!==2){ell(x,48,-6,4.6,4.4);fst(x,rg(x,47,-7,5,o.stone||['#c4c0b4','#8a867c','#4a4840']),.8)}}
 o.armOrn&&o.armOrn(x);x.restore();
 o.orn&&o.orn(x,F,tc);
 pth(x,[[-30,-21],[-22,-21],[-22,-17],[-30,-17]]);fst(x,tc,.6)}
const CATD={
 greg:(x,F,tc)=>catBase(x,F,tc,{W:['#b08a5a','#7a5a34','#3e2a14'],M:[GBZ[0],GBZ[1],GBZ[2]],torsion:1,frame:'A',spokes:4,rope:'#d8b880',
  band:x=>{x.strokeStyle=GBZ[1];x.lineWidth=1.2;x.beginPath();for(let i=0;i<9;i++){const px=-32+i*7;x.moveTo(px,-17);x.lineTo(px,-22);x.lineTo(px+4,-22);x.lineTo(px+4,-19);x.lineTo(px+2,-19)}x.stroke()},
  orn:(x,F,tc)=>{x.fillStyle='#3a2a1a';x.fillRect(26,-46,1.4,22);pth(x,[[27.4,-46],[38,-43],[27.4,-40]]);fst(x,tc,.5);ell(x,-6,-55,3,3);fst(x,rg(x,-7,-56,3,[GBZ[0],GBZ[1],GBZ[2]]),.6)}}),
 egito:(x,F,tc)=>catBase(x,F,tc,{W:['#d8b878','#a8844a','#5a4220'],M:['#fff0b0',EGO,'#8a5a10'],frame:'A',wheel:'egy',cup:'sling',slingCol:'#fbf6e8',armBand:EBL,
  band:x=>{x.fillStyle=EBL;x.fillRect(-34,-23,66,2);x.fillStyle=EGO;x.fillRect(-34,-20,66,1.4);x.fillStyle='#e84a3a';x.fillRect(-34,-18,66,1)},
  orn:(x)=>{for(const px of[-6,2]){pth(x,[[px-4,-56],[px,-62],[px+4,-56],[px+2,-54],[px-2,-54]]);fst(x,lg(x,px-4,-62,px+4,-54,['#7ac84a','#2f9e44']),.5)}}}),
 nord:(x,F,tc)=>catBase(x,F,tc,{W:['#8a6a48','#5e4428','#2e2010'],M:[NIR[0],NIR[1],NIR[2]],frame:'box',weight:['#6a6e76','#3a3e44'],spokes:3,rope:'#a88a5a',
  band:x=>{x.fillStyle=NIR[2];for(let i=0;i<5;i++)x.fillRect(-30+i*14,-25,2.4,10);nbShield(x,-26,-20,4.6,tc,true);nbShield(x,26,-20,4.6,tc,true)},
  armOrn:x=>{pth(x,[[-6,-3],[-12,-7],[-15,-4],[-12,0],[-14,3],[-6,3]]);fst(x,lg(x,-15,-7,-6,3,['#8a6a48','#3e2a14']),.7);ell(x,-12,-4,.8,.8);x.fillStyle='#e8d020';x.fill()},
  orn:(x)=>{x.strokeStyle='rgba(30,20,8,.4)';x.lineWidth=.5;for(let i=0;i<8;i++){x.beginPath();x.moveTo(-20,-30-i*3.5);x.lineTo(-19,-32-i*3.5);x.stroke()}}}),
 azt:(x,F,tc)=>catBase(x,F,tc,{W:['#c8a070','#946a3e','#4e3418'],M:[ATQ,AJD,'#0a5a5a'],frame:'A',wheel:'sled',cup:'sling',slingCol:'#f4ecd8',armBand:ARD,stone:['#5a5a6a','#2a2a36','#121218'],
  band:x=>{x.fillStyle=ATQ;x.fillRect(-32,-23,64,2);x.fillStyle=ARD;for(let i=0;i<8;i++)x.fillRect(-30+i*8,-20,3,2)},
  orn:(x)=>{for(let i=0;i<5;i++){const a=-2.2+i*.35;pth(x,[[-6,-54],[-6+Math.cos(a)*12,-54+Math.sin(a)*12],[-4+Math.cos(a)*10,-52+Math.sin(a)*10]]);fst(x,[AJD,ARD,AGO,ATQ,AJD][i],.4)}}}),
 jap:(x,F,tc)=>catBase(x,F,tc,{W:[JLQ[0],JLQ[1],JLQ[2]],M:['#fff0a0',JGO,'#8a5a10'],frame:'box',weight:[JLQ[0],JLQ[2]],spokes:4,rope:JRD[0],armBand:JRD[0],
  band:x=>{x.fillStyle=JRD[1];x.fillRect(-34,-22,66,2.2);ell(x,0,-20,3.4,3.4);fst(x,'#fbf8f0',.5);ell(x,0,-20,1.6,1.6);x.fillStyle=JRD[0];x.fill()},
  orn:(x,F,tc)=>{pth(x,[[-27,-58],[13,-58],[16,-62],[-30,-62]]);fst(x,'#1a1a1e',.6);x.fillStyle='#2a1a0e';x.fillRect(24,-58,1.4,34);pth(x,[[25.4,-56],[31,-56],[31,-36],[25.4,-36]]);fst(x,tc,.5);ell(x,28.2,-46,2,2);fst(x,'#fbf8f0',.3)}}),
 hin:(x,F,tc)=>catBase(x,F,tc,{W:['#c88a5a','#9a5a30','#5a3418'],M:[HDK.gd[0],HDK.gd[1],HDK.gd[2]],torsion:1,frame:'A',wheel:'disk',rope:HDK.sf,armBand:HDK.gd[1],
  band:x=>{x.fillStyle=HDK.sf;x.fillRect(-34,-23,66,2);x.fillStyle=HDK.gd[1];for(let i=0;i<10;i++){ell(x,-30+i*7,-19,1.2,1.2);x.fill()}},
  orn:(x,F,tc)=>{hDome(x,-6,-55,4.2,HDK.gd);pth(x,[[20,-38],[34,-38],[32,-26],[22,-26]]);fst(x,lg(x,20,-38,34,-26,[HDK.sf,'#c86a10']),.6);x.fillStyle='#3a2a1a';x.fillRect(26.4,-52,1.2,14);pth(x,[[27.6,-52],[34,-50],[27.6,-48]]);fst(x,tc,.4)}})};
delete PRO_DEF.cat;delete PRO_DRAW.cat;
for(const c in CATD){PRO_DEF['cat_'+c]={W:160,H:124,k:.44};PRO_DRAW['cat_'+c]=CATD[c]}
// a Oficina de Cerco mostra a catapulta do próprio povo
let CAT_CTX='greg';drawCat=function(x,F,tc){return(CATD[CAT_CTX]||CATD.greg)(x,F,tc)};
{const newBldC=newBld;newBld=function(x,type,civ,...r){const o=CAT_CTX;CAT_CTX=civ;try{return newBldC(x,type,civ,...r)}finally{CAT_CTX=o}}}
// ---------- F) aríete próprio para Gregos, Japoneses e Hindus ----------
function drawSiegeGreg2(x,F,tc){const y0=-F.bob*.3;drawSiegeGreg(x,F,tc,{band:'#1f4fa8'});
 // frontão grego triangular com acrotério e escudo redondo pendurado
 pth(x,[[-30,-61+y0],[-1,-72+y0],[28,-61+y0]]);fst(x,lg(x,0,-72+y0,0,-61+y0,['#f4ecd8','#d8ccb0']),1);x.strokeStyle='#1f4fa8';x.lineWidth=.8;x.beginPath();x.moveTo(-24,-62.5+y0);x.lineTo(22,-62.5+y0);x.stroke();
 ell(x,-1,-73+y0,2,2);fst(x,GBZ[1],.5);gShield(x,-20,-30+y0,6,tc)}
function drawSiegeJap(x,F,tc){const y0=-F.bob*.3;drawSiegeGreg(x,F,tc,{roof:[JLQ[0],JLQ[1],JLQ[2]],band:JRD[1],head:['#d8dce4','#7a808a','#2a2e34'],reed:0});
 // painéis de bambu (takeba) na lateral e telhado curvo laqueado com pontas levantadas
 for(let i=0;i<9;i++){limb(x,[-30+i*7,-40+y0],[-30+i*7,-19+y0],1.6,1.6,lg(x,-32+i*7,0,-28+i*7,0,['#c8b060','#8a7a30']),.5)}x.strokeStyle='#4a3a10';x.lineWidth=.8;for(const z of[-34,-26]){x.beginPath();x.moveTo(-32,z+y0);x.lineTo(32,z+y0);x.stroke()}
 pth(x,[[-38,-58+y0],[-36,-66+y0],[-28,-64+y0,0,-66+y0],[28,-64+y0],[36,-66+y0],[38,-58+y0],[30,-60+y0,0,-62+y0],[-30,-60+y0]]);fst(x,lg(x,0,-66+y0,0,-58+y0,['#3a3a44','#141418']),1);
 x.fillStyle='#2a1a0e';x.fillRect(-34,-92+y0,1.4,30);pth(x,[[-32.6,-90+y0],[-24,-90+y0],[-24,-70+y0],[-32.6,-70+y0]]);fst(x,tc,.5);ell(x,-28.3,-80+y0,2.2,2.2);fst(x,'#fbf8f0',.3)}
function drawSiegeHin(x,F,tc){const y0=-F.bob*.3;drawSiegeGreg(x,F,tc,{roof:[HDK.rs[0],HDK.rs[1],HDK.rs[2]],band:HDK.sf,head:[HDK.gd[0],HDK.gd[1],HDK.gd[2]]});
 // cobertura com cúpulas (chhatri) e cabeça de elefante dourada na ponta da tora
 hDome(x,-14,-60+y0,7,HDK.wh);hDome(x,10,-60+y0,7,HDK.wh);x.fillStyle=HDK.sf;for(let i=0;i<6;i++){pth(x,[[-30+i*10,-41+y0],[-25+i*10,-41+y0],[-27.5+i*10,-35+y0]]);x.fill()}
 x.save();x.translate(F.atk===1?-9:F.atk===2?7:0,0);pth(x,[[40,-31+y0],[47,-28+y0],[49,-22+y0],[46,-14+y0],[43,-15+y0],[44,-22+y0],[40,-24+y0]]);fst(x,lg(x,40,-31+y0,49,-14+y0,[HDK.gd[0],HDK.gd[1],HDK.gd[2]]),.8);pth(x,[[44,-24+y0],[51,-22+y0],[44,-21+y0]]);fst(x,'#fbf8f0',.4);x.restore();
 x.fillStyle='#3a2a1a';x.fillRect(30,-84+y0,1.4,24);pth(x,[[31.4,-84+y0],[40,-81+y0],[31.4,-77+y0]]);fst(x,tc,.4)}
PRO_DRAW.siege_greg=drawSiegeGreg2;PRO_DRAW.siege_jap=drawSiegeJap;PRO_DRAW.siege_hin=drawSiegeHin;
PRO_DEF.siege_jap=Object.assign({},PRO_DEF.siege_greg,{H:(PRO_DEF.siege_greg.H||120)+12});PRO_DEF.siege_hin=Object.assign({},PRO_DEF.siege_greg,{H:(PRO_DEF.siege_greg.H||120)+12});PRO_DEF.siege_greg=Object.assign({},PRO_DEF.siege_greg,{H:(PRO_DEF.siege_greg.H||120)+6});
// ---------- G) barco de pesca próprio: Sampan japonês e Dhow hindu ----------
function boatWater(x){pth(x,[[-46,0],[-30,-5,-10,-4],[10,-5,30,-4],[44,-1],[30,4,10,5],[-10,4,-30,5]]);fst(x,'rgba(20,52,110,.55)',0);x.strokeStyle='rgba(230,245,255,.75)';x.lineWidth=1;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-38+i*20,1+(i%2));x.quadraticCurveTo(-33+i*20,-1+(i%2),-28+i*20,1+(i%2));x.stroke()}}
function boatNet(x,work,fx){const nb=work?10:0;pth(x,[[fx-10,-17],[fx+6,-17],[fx+8,-8+nb*.2],[fx+2,-2+nb],[fx-6,-4+nb]]);x.fillStyle='rgba(225,215,185,.25)';x.fill();x.strokeStyle='rgba(225,215,185,.85)';x.lineWidth=.45;for(let i=0;i<5;i++){x.beginPath();x.moveTo(fx-9+i*3.4,-17);x.lineTo(fx-6+i*3,-3+nb);x.stroke()}
 if(work){x.strokeStyle='rgba(230,245,255,.8)';x.lineWidth=.8;x.beginPath();x.ellipse(fx-2,2+nb*.4,10,2.6,0,0,7);x.stroke()}}
function boatFish(x,cx,cy,full){if(!full)return;for(let i=0;i<4;i++){ell(x,cx-3+i*2,cy-(i%2),2.6,1.1,.3);fst(x,lg(x,0,cy-2,0,cy+1,['#e0e8f0','#7a8a9a']),.3)}}
function drawFboatJap(x,F,tc){const v=F.v||'',work=v.includes('w'),full=v.includes('c'),y0=F.walk?Math.sin(F.ph)*1.2:0;boatWater(x);x.save();x.translate(0,y0);x.rotate(F.walk?Math.sin(F.ph)*.02:0);
 // casco reto de cedro com proa alta e quadrada (sampan)
 pth(x,[[-32,-20],[30,-22],[34,-30],[36,-29],[32,-16],[-28,-15]]);fst(x,lg(x,0,-30,0,-15,['#b89a70','#8a6a44','#4a3420']),1.2);x.strokeStyle='rgba(40,24,8,.5)';x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-30,-18.5+i*1.4);x.lineTo(31,-20.5+i*1.4);x.stroke()}
 pth(x,[[-32,-20],[-38,-26],[-36,-27],[-30,-23]]);fst(x,'#8a6a44',.9);pth(x,[[-30,-23],[30,-25],[30,-22],[-32,-20]]);fst(x,'#d8c090',.6);
 // cabine de palha (tomaya) com esteira
 pth(x,[[-24,-24],[-4,-25],[-2,-40],[-14,-46],[-26,-40]]);fst(x,lg(x,-26,-46,-2,-24,['#e8d08a','#c8a85a','#8a7034']),1);x.strokeStyle='rgba(90,70,20,.5)';x.lineWidth=.5;for(let i=0;i<8;i++){x.beginPath();x.moveTo(-25+i*2.8,-26);x.lineTo(-24+i*2.6,-41);x.stroke()}
 // lanterna de papel e remo de popa (ro)
 x.strokeStyle='#2a1a0e';x.lineWidth=.8;x.beginPath();x.moveTo(-2,-40);x.lineTo(4,-46);x.stroke();ell(x,4,-41,2.4,3.4);fst(x,lg(x,0,-45,0,-37,['#ff7a4a','#d8382e']),.5);x.fillStyle='#141418';x.fillRect(2.6,-45,2.8,.8);
 limb(x,[-30,-24],[-46,-4],1.1,1.4,lg(x,-46,0,-30,0,['#4a3420','#a07a4a']),.6);
 // pescador com chapéu cônico
 const fx=14,fy=-24;limb(x,[fx,fy],[fx,fy-12],3.4,3,lg(x,fx-3,0,fx+3,0,[JIN[2],JIN[0]]),.9);ell(x,fx+1,fy-15,3,3);fst(x,JSK[0],.7);pth(x,[[fx-7,fy-15],[fx+1,fy-21],[fx+9,fy-15]]);fst(x,lg(x,0,fy-21,0,fy-15,['#e8d08a','#a8883a']),.7);
 limb(x,[fx+2,fy-9],[fx+12,fy-20],1,1,'#7a5a32',.4);x.strokeStyle='rgba(240,240,240,.7)';x.lineWidth=.4;x.beginPath();x.moveTo(fx+22,fy-30);x.quadraticCurveTo(fx+28,fy-10,fx+26,fy+20);x.stroke();limb(x,[fx+12,fy-20],[fx+22,fy-30],.7,.5,'#7a5a32',.3);
 boatFish(x,22,-26,full);boatNet(x,work,-8);
 // bandeira da equipe na popa e mon
 x.fillStyle='#2a1a0e';x.fillRect(-28,-50,1.2,26);pth(x,[[-26.8,-50],[-20,-50],[-20,-38],[-26.8,-38]]);fst(x,tc,.5);ell(x,-23.4,-44,1.6,1.6);fst(x,'#fbf8f0',.3);x.restore()}
function drawFboatHin(x,F,tc){const v=F.v||'',work=v.includes('w'),full=v.includes('c'),y0=F.walk?Math.sin(F.ph)*1.2:0;boatWater(x);x.save();x.translate(0,y0);x.rotate(F.walk?Math.sin(F.ph)*.02:0);
 // casco de teca em meia-lua, pintado com faixas e olho na proa
 const hull=[[-36,-26],[-30,-18],[-20,-14],[16,-14],[30,-20],[38,-30],[34,-24],[20,-22],[-20,-22],[-32,-24]];pth(x,hull);fst(x,lg(x,0,-30,0,-14,['#c88a5a','#9a5a30','#5a3418']),1.2);
 x.save();pth(x,hull);x.clip();x.fillStyle=HDK.sf;x.fillRect(-40,-21,80,1.8);x.fillStyle=HTQ;x.fillRect(-40,-18,80,1.4);x.fillStyle='#fbf2e2';for(let i=0;i<8;i++){ell(x,-26+i*7,-16,1,1);x.fill()}x.restore();
 ell(x,31,-24,2.6,1.6,-.4);fst(x,'#fbf2e2',.6);ell(x,31.6,-24,1,1);x.fillStyle='#121016';x.fill();
 // vela latina (triangular) cor de açafrão
 const mx=2;limb(x,[mx,-22],[mx,-80],1.5,1.1,lg(x,mx-2,0,mx+2,0,['#3a2410','#7a5a32']),.6);x.strokeStyle='#5a3a1a';x.lineWidth=1.4;x.beginPath();x.moveTo(mx-26,-38);x.lineTo(mx+18,-86);x.stroke();
 pth(x,[[mx-24,-40],[mx+17,-84],[mx+20,-40]]);fst(x,lg(x,mx-24,-84,mx+20,-40,['#ffd08a',HDK.sf,'#c86a10']),1);x.strokeStyle='rgba(120,60,10,.4)';x.lineWidth=.5;for(let i=1;i<4;i++){x.beginPath();x.moveTo(mx-24+i*10,-40-i*11);x.lineTo(mx+19,-40);x.stroke()}
 ell(x,mx+4,-54,3.2,3.2);fst(x,tc,.4);
 // guirlanda de calêndulas e pescador de turbante
 x.fillStyle='#ffb020';for(let i=0;i<7;i++){ell(x,-28+i*3.4,-23+Math.sin(i)*1.2,1.2,1.2);x.fill()}
 const fx=16,fy=-22;limb(x,[fx,fy],[fx,fy-12],3.4,3,lg(x,fx-3,0,fx+3,0,['#fbf6e8','#d8ccb0']),.9);ell(x,fx+1,fy-15,3,3);fst(x,HSK[0],.7);pth(x,[[fx-3,fy-16],[fx-3,fy-20],[fx+1,fy-21.4],[fx+4.6,fy-19.6],[fx+4,fy-16]]);fst(x,HSF[1],.6);
 boatFish(x,-14,-25,full);boatNet(x,work,-10);x.restore()}
PRO_DRAW.fboat_jap=drawFboatJap;PRO_DRAW.fboat_hin=drawFboatHin;PRO_DEF.fboat_jap=Object.assign({},PRO_DEF.fboat_greg);PRO_DEF.fboat_hin=Object.assign({},PRO_DEF.fboat_greg);
// barco grego: detalhe próprio (olho apotropaico já existente + faixa de meandro azul na vela e remo de esparrela)
{const fbG=PRO_DRAW.fboat_greg;PRO_DRAW.fboat_greg=(x,F,tc)=>{fbG(x,F,tc);const y0=F.walk?Math.sin(F.ph)*1.2:0;x.save();x.translate(0,y0);x.strokeStyle='#e8b83a';x.lineWidth=.9;x.beginPath();for(let i=0;i<6;i++){const px=-12+i*5.5;x.moveTo(px,-43);x.lineTo(px,-46);x.lineTo(px+3,-46);x.lineTo(px+3,-44.5)}x.stroke();
 limb(x,[-26,-20],[-44,-2],1.1,1.5,lg(x,-44,0,-26,0,['#4a3420','#a07a4a']),.6);x.restore()}}
// ---------- H) Estábulos egípcio, asteca e hindu com arquitetura própria e Doca hindu (ghat) ----------
function stableEgito(x,P,tc){const W=['#f0d8a0','#d8bc80','#a88c58'],B=['#e0c48a','#c8a868','#98784a'];
 gBox(x,P,-1.3,1.3,-1.1,.2,0,4,B,'stone');gBox(x,P,-1.2,1.2,-1.0,.1,4,26,W,'stone');
 // cornija em gola (cavetto) azul e ouro
 gBox(x,P,-1.28,1.28,-1.08,.18,26,30,['#3b6fb6','#2a5a9a','#1a3a6a'],null);x.strokeStyle='#e0b33a';x.lineWidth=1.2;x.beginPath();x.moveTo(...P(-1.28,.18,28));x.lineTo(...P(1.28,.18,28));x.lineTo(...P(1.28,-1.08,28));x.stroke();
 // colunas papiriformes na frente e baias escuras
 for(let i=0;i<5;i++){const u=-1.05+i*.52;const b=P(u,.12,4),t=P(u,.12,24);limb(x,b,t,2.2,2.6,lg(x,b[0]-2,0,b[0]+2,0,['#f4e4b8','#c8a868']),.7);pth(x,[[t[0]-4,t[1]],[t[0]-3,t[1]-3],[t[0]+3,t[1]-3],[t[0]+4,t[1]]]);fst(x,'#2f9e6a',.5)}
 for(let i=0;i<4;i++){const u0=-.98+i*.52,u1=u0+.32;gPoly(x,[P(u0,.1,4),P(u1,.1,4),P(u1,.1,18),P(u0,.1,18)],'#2a1a0e',.6)}
 // friso com cavalos pintados
 x.fillStyle='#1f4fa8';for(let i=0;i<5;i++){const p=P(-1.1+i*.5,.12,21);ell(x,p[0],p[1],3.4,1.6);x.fill();x.fillRect(p[0]+2,p[1]-3,1.2,3)}
 // obeliscos de entrada e cocho de água
 for(const u of[-1.5,1.45]){const b=P(u,.55,0);pth(x,[[b[0]-3,b[1]],[b[0]+3,b[1]],[b[0]+1.6,b[1]-30],[b[0],b[1]-34],[b[0]-1.6,b[1]-30]]);fst(x,lg(x,b[0]-3,0,b[0]+3,0,['#f4e4b8','#c8a868','#98784a']),.8);pth(x,[[b[0]-1.6,b[1]-30],[b[0],b[1]-34],[b[0]+1.6,b[1]-30]]);fst(x,'#e0b33a',.4)}
 gBox(x,P,-.5,.2,.5,.66,0,5,B,'stone');gPoly(x,[P(-.48,.52,5),P(.18,.52,5),P(.18,.64,5),P(-.48,.64,5)],'#4aa8d8',0);
 for(let i=0;i<2;i++){const p=P(.5+i*.3,.6,0);ell(x,p[0],p[1]-6,6,3.6);fst(x,'#e8d8a8',.6)}gFlag(x,...P(1.2,-1.0,30),tc,24)}
function stableAzt(x,P,tc){const S=['#c8b498','#a89478','#7a6a50'];
 // plataforma em talude-tablero
 gBox(x,P,-1.35,1.35,-1.2,1.2,0,6,S,'stone');gBox(x,P,-1.25,1.25,-1.1,1.1,6,9,['#2f9e6a','#1e7a4e','#0e4a2e'],null);x.fillStyle='#c0392b';for(let i=0;i<9;i++){const p=P(-1.2+i*.3,1.1,7.5);x.fillRect(p[0]-1.2,p[1]-1,2.4,2)}
 // salão aberto: pilares de madeira pintados e telhado alto de palha
 for(const[u,v]of[[-1.05,-.9],[1.05,-.9],[-1.05,.9],[1.05,.9],[0,.9],[0,-.9]]){const b=P(u,v,9),t=P(u,v,30);limb(x,b,t,2,2,lg(x,b[0]-2,0,b[0]+2,0,['#c8a070','#7a5430']),.7);x.fillStyle='#2fb0c0';x.fillRect(b[0]-2,b[1]-12,4,2)}
 const A=P(-1.2,-1.05,30),Bq=P(1.2,-1.05,30),C=P(1.2,1.05,30),D=P(-1.2,1.05,30),R1=P(-.5,0,52),R2=P(.5,0,52);
 gPoly(x,[A,Bq,R2,R1],'#a8883a',.8);gPoly(x,[A,D,R1],'#b8983e',.8);gPoly(x,[Bq,C,R2],'#8a6a2a',.9);gPoly(x,[D,C,R2,R1],'#d8b860',.9);
 x.save();gPoly(x,[D,C,R2,R1]);x.clip();x.strokeStyle='rgba(110,80,20,.55)';x.lineWidth=.6;for(let i=0;i<22;i++){const t=i/22;x.beginPath();x.moveTo(D[0]+(C[0]-D[0])*t,D[1]+(C[1]-D[1])*t);x.lineTo(R1[0]+(R2[0]-R1[0])*t,R1[1]+(R2[1]-R1[1])*t-1);x.stroke()}x.restore();
 x.strokeStyle='#2a1a0e';x.lineWidth=2;x.beginPath();x.moveTo(...R1);x.lineTo(...R2);x.stroke();
 // estandarte de penas de águia e jaguar, tambor huehuetl e cabaças de água
 const f=P(1.3,1.2,0);x.fillStyle='#3a2a1a';x.fillRect(f[0]-1,f[1]-46,2,46);for(let i=0;i<6;i++){const a=-2.6+i*.3;pth(x,[[f[0],f[1]-44],[f[0]+Math.cos(a)*14,f[1]-44+Math.sin(a)*14],[f[0]+Math.cos(a)*12+2,f[1]-42+Math.sin(a)*12]]);fst(x,[AJD,ARD,AGO,ATQ,AJD,ARD][i],.4)}ell(x,f[0],f[1]-44,3.2,3.2);fst(x,tc,.5);
 const d=P(-.6,.7,9);ell(x,d[0],d[1]-8,4.6,2.4);fst(x,'#e8d8b0',.6);pth(x,[[d[0]-4.6,d[1]-8],[d[0]+4.6,d[1]-8],[d[0]+4,d[1]],[d[0]-4,d[1]]]);fst(x,lg(x,d[0]-5,0,d[0]+5,0,['#a0703c','#5a3418']),.6);
 for(let i=0;i<3;i++){const p=P(.3+i*.22,.75,9);ell(x,p[0],p[1]-4,2.8,3.4);fst(x,rg(x,p[0]-1,p[1]-5,4,['#e0b860','#a87a30','#5a3a10']),.5)}}
function stableHin(x,P,tc){const SS=HDK.ss,RS=HDK.rs;
 gBox(x,P,-1.3,1.3,-1.15,1.15,0,4,SS,'stone');gBox(x,P,-1.2,1.2,-1.05,-.15,4,30,RS,'stone');
 // arcada polilobada alta (passagem de elefantes) e galeria lateral
 hArches(x,P,-1.1,1.1,-.15,4,26,3,'#2a1208');hArches(x,P,-1.0,-.2,1.2,4,22,2,'#3a1a0e',true);
 gBox(x,P,-1.26,1.26,-1.11,-.09,30,34,SS,null);gMerlons(x,P,-1.26,1.26,-1.11,-.09,34,4,SS);
 const c=P(0,-.6,34);hDome(x,c[0],c[1],12,HDK.wh);for(const u of[-1.05,1.05]){const p=P(u,-.2,34);hChhatri(x,p[0],p[1],.75)}
 // toldo cor de açafrão, cocho de pedra e argola de amarração
 const a=[P(-1.1,0,22),P(1.1,0,22),P(1.1,.4,16),P(-1.1,.4,16)];x.save();gPoly(x,a,HDK.sf,.8);gPoly(x,a);x.clip();x.fillStyle='#fbf2e2';for(let i=0;i<6;i++){const t=(i+.3)/6,t2=(i+.55)/6;gPoly(x,[[a[3][0]+(a[2][0]-a[3][0])*t,a[3][1]+(a[2][1]-a[3][1])*t],[a[3][0]+(a[2][0]-a[3][0])*t2,a[3][1]+(a[2][1]-a[3][1])*t2],[a[0][0]+(a[1][0]-a[0][0])*t2,a[0][1]+(a[1][1]-a[0][1])*t2],[a[0][0]+(a[1][0]-a[0][0])*t,a[0][1]+(a[1][1]-a[0][1])*t]],'#fbf2e2')}x.restore();
 for(const u of[-1.1,1.1]){const b=P(u,.4,4),t=P(u,.4,16);limb(x,b,t,1.2,1.2,'#5a3a1a',.4)}
 gBox(x,P,-.4,.6,.62,.8,4,9,SS,'stone');gPoly(x,[P(-.38,.64,9),P(.58,.64,9),P(.58,.78,9),P(-.38,.78,9)],'#3aa8c8',0);
 const r=P(.95,.75,4);x.strokeStyle='#e8b83a';x.lineWidth=1.4;x.beginPath();x.ellipse(r[0],r[1]-8,3,4,0,0,7);x.stroke();x.fillStyle='#5a3a1a';x.fillRect(r[0]-1,r[1]-6,2,6);
 gFlag(x,...P(1.2,-1.05,34),tc,26)}
function dockHin(x,cx,cy,s,tc){const P=gP(cx,cy),SS=HDK.ss,RS=HDK.rs;
 // ghat: plataforma de arenito com degraus descendo para a água
 for(let i=0;i<4;i++){const k=i*.16;gBox(x,P,-1+k*0,1-k,-1+k,1,0,(4-i)*2.4,i%2?SS:RS,null)}
 gBox(x,P,-1,.1,-1,-.1,9.6,12,SS,'stone');
 // pavilhão chhatri com sino, postes de amarração listrados e lamparinas
 const c=P(-.55,-.55,12);hChhatri(x,c[0],c[1],1.1,tc);
 for(const[u,v]of[[.85,-.85],[.85,.85],[-.85,.85]]){const b=P(u,v,2),t=P(u,v,14);limb(x,b,t,1.6,1.4,lg(x,b[0]-2,0,b[0]+2,0,['#fbf2e2','#c8b090']),.6);x.fillStyle=HDK.sf;x.fillRect(t[0]-1.6,t[1]+3,3.2,2);x.fillRect(t[0]-1.6,t[1]+8,3.2,2)}
 for(const[u,v]of[[.2,.95],[.6,.95]]){const p=P(u,v,2.4);ell(x,p[0],p[1]-1,2.2,1.1);fst(x,'#c8844a',.4);ell(x,p[0],p[1]-3.4,1,1.6);x.fillStyle='rgba(255,200,80,.95)';x.fill()}
 // corda de amarração e flores na escada
 x.strokeStyle='#d8c090';x.lineWidth=.8;x.beginPath();const a=P(.85,.85,10);x.moveTo(...a);x.quadraticCurveTo(a[0]+10,a[1]+10,a[0]+18,a[1]+6);x.stroke();
 x.fillStyle='#ffb020';for(let i=0;i<8;i++){const p=P(-.9+i*.24,.98,2.6);ell(x,p[0],p[1],1.1,1.1);x.fill()}gFlag(x,...P(.1,-1,12),tc,22)}
{const bldSprH=bldSpr;bldSpr=function(type,civ,team){const own=(type==='stable'&&(civ==='egito'||civ==='azt'||civ==='hin'))||(type==='dock'&&civ==='hin');if(!own)return bldSprH(type,civ,team);
 SPRA['b'+type+civ+team+'v2']='b_'+type+'_'+civ;const B=BT[type],s=B.s,W=s*TW+20,H=s*TH+150;
 return sprite('b'+type+civ+team+'v2',W,H,(x,w,h)=>{const cx=w/2,cy=h-10-s*TH/2,tc=TEAMC[team];
  {const A=isoPts(cx+5,cy+3,s*1.07,s*1.07),A2=isoPts(cx+2,cy+1.5,s*1.04,s*1.04);x.save();if('filter' in x)x.filter='blur(4px)';poly(x,'rgba(0,0,0,.22)',A.n,A.e,A.s,A.o);x.filter='blur(1.5px)';poly(x,'rgba(10,8,2,.28)',A2.n,A2.e,A2.s,A2.o);x.restore();x.filter='none'}
  const P=gP(cx,cy);if(type==='dock')dockHin(x,cx,cy,s,tc);else if(civ==='egito')stableEgito(x,P,tc);else if(civ==='azt')stableAzt(x,P,tc);else stableHin(x,P,tc)})}}
// ---------- I) IDs do exportador padronizados em tipo_civ (nomes internos) com apelidos antigos aceitos ----------
const CIVID=['greg','egito','nord','azt','jap','hin'];
function KNORM(k){if(typeof k!=='string')return k;let s=k.replace(/_egy$/,'_egito').replace(/_nor$/,'_nord');
 s=s.replace(/^u_ram_/,'u_siege_').replace(/^u_fish_/,'u_fboat_').replace(/^u_sam_jap$/,'u_hero_jap').replace(/^u_ele_hin$/,'u_elefante_hin').replace(/^u_cat$/,'u_cat_greg');return s}
{const g0=SM.get.bind(SM),l0=SM.load.bind(SM),c0=SM.clear.bind(SM);SM.get=k=>g0(KNORM(k));SM.load=(k,u,cb)=>l0(KNORM(k),u,cb);SM.clear=k=>c0(KNORM(k))}
{const akI=artKeys;artKeys=function(){const out=akI().map(e=>Object.assign({},e,{k:KNORM(e.k)}));const have=new Set(out.map(e=>e.k));
 // catapultas por civilização (antes uma só) e unidades únicas do Estábulo
 for(const c of CIVID){const k='u_cat_'+c;const i=out.findIndex(e=>e.k===k);const ent={k,g:'Unidades · '+CIVS[c].n,n:(CIVS[c].un.cat||'Catapulta')+' ★',mk:()=>proPreview('cat_'+c)};if(i>=0)out[i]=ent;else out.push(ent);have.add(k)}
 for(const c of CIVID){const t=UNIQ[c];if(!t||!UT[t]||!CIVS[c])continue;const k='u_'+t+'_'+c;if(have.has(k))continue;out.push({k,g:'Unidades · '+CIVS[c].n,n:(CIVS[c].un[t]||UT[t].n||t)+' ★ (única)',mk:()=>PRO_DEF[t+'_'+c]?proPreview(t+'_'+c):proPreview(t)});have.add(k)}
 const seen=new Set();return out.filter(e=>{if(seen.has(e.k))return false;seen.add(e.k);return true})}}
window.__KNORM=KNORM;
// ---------- J) Arsenal: pesquisas de máquinas de cerco e de criaturas míticas ----------
Object.assign(TECHS,{
 cerco1:{n:'Projéteis Lavrados',age:4,cost:{w:300,p:150,i:100},time:40,eff:{siegeAtk:1.15},ic:'⚙',d:'Unidades de cerco +15% de ataque'},
 cerco2:{n:'Contrapesos Calibrados',age:5,req:'cerco1',cost:{w:400,g:250,i:200},time:45,eff:{siegeRng:1},ic:'🎯',d:'Catapultas +1 de alcance'},
 mito1:{n:'Rituais de Invocação',age:3,cost:{f:250,g:200},time:35,eff:{mythAtk:1.12},ic:'✨',d:'Criaturas míticas +12% de ataque'},
 mito2:{n:'Bênção Ancestral',age:5,req:'mito1',cost:{f:400,g:300,i:100},time:45,eff:{mythHp:1.15},ic:'🜂',d:'Criaturas míticas +15% de vida'}});
MOD_ADD.siegeRng=1;MODDEF.siegeRng={who:'Catapultas',what:'de alcance',mode:'add'};
{const statS=stat;stat=function(u,k){let v=statS(u,k);if(k==='rng'&&u.cls==='siege'&&v>0){const p=G&&G.P[u.team];if(p&&p.pas)v+=pas(p,'siegeRng',0)}return v}}
AUD_MEAS.siegeRng=p=>stat({type:'cat',cls:'siege',team:p.id,age:1},'rng');AUD_ADD.siegeRng=1;
if(!AUD_MEAS.siegeAtk)AUD_MEAS.siegeAtk=p=>stat({type:'cat',cls:'siege',team:p.id,age:1},'atk');
syncModTexts();
// ---------- K) IA nos níveis Médio e Difícil ergue Muralha e Portão quando a base é atacada ----------
function aiWallTick(ai){if(!G||G.over||G.diff<1)return;const p=G.P[ai.team];if(!p||p.age<(BT.wall.age||4))return;if(ai.wallT&&G.t<ai.wallT)return;ai.wallT=G.t+8;
 const tc=G.blds.find(b=>b.team===ai.team&&b.type==='tc');if(!tc)return;
 const foes=G.units.filter(o=>hostile(ai.team,o.team)&&!o.dead&&!o.hidden&&o.cls!=='vil'&&o.cls!=='animal'&&hyp(o.x-tc.x,o.y-tc.y)<20);if(foes.length<3)return;
 const mine=G.blds.filter(b=>b.team===ai.team&&(b.type==='wall'||b.type==='gate')).length;if(mine>=(G.diff===2?40:24))return;
 const cxF=foes.reduce((s,o)=>s+o.x,0)/foes.length,cyF=foes.reduce((s,o)=>s+o.y,0)/foes.length,ang=Math.atan2(cyF-tc.y,cxF-tc.x),R0=tc.s/2+4.5;
 const vils=G.units.filter(u=>u.team===ai.team&&!u.dead&&u.cls==='vil');if(!vils.length)return;let placed=0,gateDone=false;const seg=G.diff===2?9:6;
 for(let i=-Math.floor(seg/2);i<=Math.floor(seg/2);i++){const a=ang+i*(1/R0),tx=Math.round(tc.x+Math.cos(a)*R0-.5),ty=Math.round(tc.y+Math.sin(a)*R0-.5);
  const type=(i===0&&!gateDone)?'gate':'wall';const c=BT[type].cost;if(!canPay(p,c))break;if(!canPlace(type,tx,ty,ai.team))continue;pay(p,c);const b=placeBld(type,ai.team,tx,ty,false);if(!b)continue;if(type==='gate')gateDone=true;placed++;
  const v=vils.filter(v=>v.st!=='build').sort((q,r)=>hyp(q.x-b.x,q.y-b.y)-hyp(r.x-b.x,r.y-b.y))[0];if(v){v.st='build';v.gb=b;orderMove(v,b.x,b.y,b.s/2+.3)}}
 if(placed)ai.wallsBuilt=(ai.wallsBuilt||0)+placed}
{const aiTickW=aiTick;aiTick=function(ai,dt){aiTickW(ai,dt);try{aiWallTick(ai)}catch(e){ai.wallT=G?G.t+20:0;loopFault('IA (muralhas)',e)}}}
// ---------- L) os novos deuses e criaturas entram no diagnóstico e nos textos ----------
for(const g in GODS){const D=GODS[g];if(D.myth&&!UT[D.myth])console.warn('mito ausente',g,D.myth)}
window.__civAudit=()=>({majors:Object.fromEntries(CIVID.map(c=>[c,CIVS[c].majors.length])),uniq:UNIQ});

// ================= DIREÇÃO DE ARTE: HUD de pedra, bronze e pergaminho + micro-detalhes de mundo vivo =================
// VOICE: RTS clássico, sóbrio; IDEA: mesa de comando gravada em pedra com marcos de bronze; COLOUR: basalto, bronze escovado, pergaminho e um sotaque da civilização ativa;
// TYPE: Cinzel só em títulos, eras, civilizações e poderes; números em Alegreya Sans com algarismos tabulares
const CIV_ACC={greg:['#4a78b8','Ω'],egito:['#2f9e8f','𓂀'],nord:['#a8483a','ᚱ'],azt:['#3a9a62','◈'],jap:['#c0392b','◉'],hin:['#d9862b','☸']};
const HUD3_CSS=`
:root{--st0:#1d1a16;--st1:#26221d;--st2:#302b24;--br:#a8854e;--br2:#c9a666;--brd:#5c4626;--pa:#ece0c2;--pa2:#d9c9a2;--ink:#1e160c;--mut3:#b9aa8a;--acc:#4a78b8}
body.hud3 #game{background:#0c0a08}
/* barra superior: faixa de basalto com filete de bronze */
body.hud3 .top{background:linear-gradient(#2c2721,#1f1b17)!important;border-bottom:1px solid var(--br)!important;box-shadow:0 1px 0 #000,0 3px 6px rgba(0,0,0,.45)!important;gap:5px!important}
body.hud3 .top .res{background:rgba(0,0,0,.32)!important;border:1px solid rgba(201,166,102,.22)!important;border-radius:4px!important;box-shadow:none!important;color:var(--pa)!important;font:800 14px "Alegreya Sans",system-ui,sans-serif!important;font-variant-numeric:tabular-nums;letter-spacing:.01em;padding:2px 7px!important}
body.hud3 .top .res.full{color:#ff8a78!important;border-color:rgba(255,120,100,.45)!important}
body.hud3 .top .age{background:linear-gradient(#2a251f,#1b1814)!important;border:1px solid var(--br)!important;border-left:4px solid var(--acc)!important;border-radius:3px!important;box-shadow:inset 0 0 0 1px #000!important;color:var(--pa)!important;font:700 13px Cinzel,serif!important;letter-spacing:.08em!important;padding:3px 12px!important;text-shadow:none!important}
body.hud3 .top .age::before{content:attr(data-em);margin-right:7px;color:var(--acc);font-family:serif}
body.hud3 .top .tbtn{background:linear-gradient(#2e2923,#211d18)!important;border:1px solid var(--brd)!important;color:var(--pa2)!important;border-radius:3px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.05)!important}
body.hud3 .top .tbtn:hover{border-color:var(--br)!important;filter:none!important;color:var(--pa)!important}
body.hud3 .top .tbtn.on{background:var(--br)!important;color:var(--ink)!important;border-color:var(--br2)!important}
/* painel inferior: pedra lisa, molduras finas, sem frisos decorativos */
body.hud3 .bot{background:linear-gradient(#25211c,#1a1713)!important;border-top:1px solid var(--br)!important;box-shadow:0 -1px 0 #000,0 -3px 8px rgba(0,0,0,.4)!important}
body.hud3 .panel{background:linear-gradient(#1f1c18,#191612)!important;border:1px solid var(--brd)!important;border-radius:3px!important;box-shadow:inset 0 0 0 1px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.04)!important;padding-top:7px!important;color:var(--pa)!important}
body.hud3 .panel::before{display:none!important}
body.hud3 .info h3{font:700 14px Cinzel,serif!important;color:var(--pa)!important;letter-spacing:.05em;border-bottom:1px solid rgba(168,133,78,.35);padding-bottom:3px;margin-bottom:3px!important}
body.hud3 .info h3::first-letter{color:var(--br2)}
body.hud3 .info .sub{color:var(--mut3)!important}
body.hud3 .info .stats{font-variant-numeric:tabular-nums;color:var(--pa2)}
body.hud3 .hpb{background:#0b0a08!important;border:1px solid #000!important;border-radius:2px!important;height:6px!important}
body.hud3 .hpb i{background:linear-gradient(#8fd08a,#4f9a4a)!important;border-radius:1px!important}
body.hud3 .qrow span{background:#141210!important;border:1px solid var(--brd)!important;border-radius:3px!important;box-shadow:none!important}
body.hud3 .qrow span i{background:var(--acc)!important;opacity:.85}
body.hud3 .selgrid span{background:#141210!important;border:1px solid var(--brd)!important;border-radius:3px!important}
body.hud3 .cmds button{background:linear-gradient(#2c2822,#1e1b17)!important;border:1px solid var(--brd)!important;border-radius:3px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.05),0 1px 0 #000!important;color:var(--pa)!important}
body.hud3 .cmds button:hover:not(:disabled){border-color:var(--br2)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 1px 0 #000!important;filter:none!important}
body.hud3 .cmds button.on{border-color:var(--acc)!important;box-shadow:inset 0 0 0 1px var(--acc)!important}
body.hud3 .cmds button:disabled{opacity:.42!important}
body.hud3 .cmds button .c{color:var(--br2)!important;font-variant-numeric:tabular-nums;font-weight:800}
/* minimapa: anel de bronze simples */
body.hud3 #mm{border:3px solid var(--br)!important;box-shadow:0 0 0 1px #000,0 0 0 4px var(--st1),0 0 0 5px var(--brd)!important;background:#07090b!important}
/* poderes e adoração: medalhões de bronze, sem brilho pulsante */
body.hud3 .pw button{border:2px solid var(--br)!important;background:radial-gradient(circle at 40% 35%,#3a342c,#15120f)!important;box-shadow:0 1px 0 #000,inset 0 0 0 1px #000!important;animation:none!important}
body.hud3 .pw button.arm{border-color:var(--acc)!important;box-shadow:0 0 0 2px var(--acc),inset 0 0 0 1px #000!important;background:radial-gradient(circle at 40% 35%,#4a4236,#1d1914)!important}
body.hud3 .pw button.ab{border-radius:4px!important;border:1px solid var(--brd)!important;background:linear-gradient(#2c2822,#1e1b17)!important}
body.hud3 .pw button small{background:var(--pa)!important;color:var(--ink)!important;border:1px solid var(--brd);border-radius:2px!important;font:700 12px Cinzel,serif!important;letter-spacing:.03em}
body.hud3 .wor{background:#15120f!important;border:1px solid var(--br)!important;border-radius:3px!important;color:var(--pa)!important}
body.hud3 .wor i{background:var(--acc)!important}
/* botões laterais (ociosos, cidade, exército) */
body.hud3 .idle button{background:linear-gradient(#2c2822,#1e1b17)!important;border:1px solid var(--brd)!important;border-radius:3px!important;color:var(--pa)!important;box-shadow:0 1px 0 #000!important;font-weight:800}
body.hud3 .idle button.on{background:var(--br)!important;color:var(--ink)!important;box-shadow:none!important}
/* avisos: placas curtas com marca da civilização à esquerda */
body.hud3 .msg div{background:rgba(24,21,17,.86)!important;border:1px solid rgba(168,133,78,.55)!important;border-left:3px solid var(--acc)!important;border-radius:3px!important;color:var(--pa)!important;backdrop-filter:none!important;box-shadow:0 2px 6px rgba(0,0,0,.4)!important}
body.hud3 .msg div.b{border-left-color:#c8503e!important;color:#ffd7cc!important}
body.hud3 .msg div.g{border-left-color:var(--br2)!important}
/* dica: pergaminho com tinta escura */
body.hud3 .tip{background:var(--pa)!important;color:var(--ink)!important;border:1px solid var(--brd)!important;border-radius:2px!important;box-shadow:0 3px 8px rgba(0,0,0,.45)!important}
body.hud3 .tip b{color:#5a3a12}
/* painel lateral do PC */
body.hud3 #pcSide{background:linear-gradient(180deg,rgba(29,26,22,.9),rgba(20,18,15,.9))!important;border:1px solid var(--brd)!important;border-radius:3px!important;box-shadow:0 3px 10px rgba(0,0,0,.4)!important;color:var(--pa)!important;font:12px/1.35 "Alegreya Sans",system-ui,sans-serif!important;font-variant-numeric:tabular-nums}
body.hud3 #pcSide h4{font:700 12px Cinzel,serif!important;color:var(--br2)!important;border-bottom:1px solid rgba(168,133,78,.3)!important;letter-spacing:.06em}
/* templo e sacerdotes */
body.hud3 #prTxt{color:var(--pa2)}
body.hud3 #pw em.fc,body.hud3 #pw em.fc.free{background:var(--pa)!important;color:var(--ink)!important;border:1px solid var(--brd)!important;box-shadow:none!important;text-shadow:none!important}
/* celular: barras mais baixas, centro do mapa livre */
@media (max-width:760px){body.hud3 .top .res{font-size:12.5px!important;padding:1px 5px!important}body.hud3 .top .age{font-size:11px!important;padding:2px 8px!important;letter-spacing:.04em!important}body.hud3 .pw button{width:40px!important;height:40px!important;font-size:19px!important}}
@media (max-height:500px){body.hud3 .bot{height:min(31vh,124px)!important;padding-top:4px!important;padding-bottom:calc(4px + env(safe-area-inset-bottom))!important}body.hud3 .cmds button{min-height:0!important}}
@media (max-width:760px) and (min-height:501px){body.hud3 .bot{height:min(30vh,196px)!important}}
@media (max-height:500px){body.hud3 .top{padding-top:2px!important;padding-bottom:2px!important}body.hud3 .idle button{min-height:32px!important;padding:0 8px!important}}
`;
{const st=document.createElement('style');st.id='hud3css';st.textContent=HUD3_CSS;document.head.appendChild(st);document.body.classList.add('hud3')}
function hudCiv(civ){const a=CIV_ACC[civ]||CIV_ACC.greg;document.documentElement.style.setProperty('--acc',a[0]);document.body.dataset.civ=civ;const ag=document.querySelector('.top .age');if(ag)ag.dataset.em=a[1]}
{const rtH=renderTop;renderTop=function(){rtH();try{if(G&&G.P[ME]){const ag=document.querySelector('.top .age');const em=(CIV_ACC[G.P[ME].civ]||CIV_ACC.greg)[1];if(ag&&ag.dataset.em!==em)ag.dataset.em=em}}catch(e){}}}
{const sgH=startGame;startGame=function(...a){const r=sgH(...a);try{hudCiv(G.P[ME].civ)}catch(e){}return r}}

// ---------- micro-detalhes de mundo vivo (limitados pelo perfil gráfico PC × Mobile) ----------
const LIVE={dust:[],smoke:[],shore:null,flakes:[],dustT:0,smokeT:0};
const LIVE_CAP=()=>IS_PC?[[0,0,0],[50,70,0],[110,90,1]][GFX.lv]:[[0,0,0],[24,30,0],[24,30,0]][GFX.lv];// [poeira, fumaça, flocos]
function liveReset(){LIVE.dust.length=0;LIVE.smoke.length=0;LIVE.shore=null;LIVE.flakes.length=0}
function dustCol(u){const t=tileAt(u.x,u.y);if(MAPID==='hamesfell'&&t!==5&&t!==3)return'225,230,236';return t===5||t===3?'214,190,140':t===7||t===6?'170,164,150':'160,132,96'}
function liveTick(dt){if(!G||paused||G.over)return;const cap=LIVE_CAP(),d=Math.min(.05,dt)*speed;
 // poeira de cavalaria, cerco, elefantes e criaturas grandes em movimento
 if(cap[0]){LIVE.dustT-=d;if(LIVE.dustT<=0){LIVE.dustT=IS_PC?.09:.2;for(const u of G.units){if(LIVE.dust.length>=cap[0])break;if(u.dead||u.hidden||!u.goal||u.working)continue;const c=u.cls;if(c!=='cav'&&c!=='siege'&&!(c==='myth'&&(UT[u.type].pop||1)>=4))continue;
   if(!vOn(u.x,u.y))continue;if(u.team!==ME&&!G.vis[clamp(u.y|0,0,N-1)*N+clamp(u.x|0,0,N-1)])continue;const t=tileAt(u.x,u.y);if(t===4||t===9)continue;if(R()>(c==='siege'?.7:.45))continue;
   LIVE.dust.push({x:u.x-(u.dir||1)*.18+(R()-.5)*.2,y:u.y+(R()-.5)*.2,l:1,s:2+R()*2,c:dustCol(u),vz:4+R()*4,z:1})}}}
 for(const p of LIVE.dust){p.l-=d*1.4;p.s+=d*5;p.z+=p.vz*d}LIVE.dust=LIVE.dust.filter(p=>p.l>0);
 // fumaça leve de Arsenal e Oficina de Cerco em atividade (fila ou obra concluída)
 if(cap[1]){LIVE.smokeT-=d;if(LIVE.smokeT<=0){LIVE.smokeT=IS_PC?.22:.5;for(const b of G.blds){if(LIVE.smoke.length>=cap[1])break;if(!b.done||b.dead||(b.type!=='armory'&&b.type!=='siegews'&&b.type!=='hospital'))continue;if(b.type==='hospital'&&R()<.6)continue;if(!vOn(b.x,b.y))continue;if(b.team!==ME&&!G.exp[(b.y|0)*N+(b.x|0)])continue;
   const act=b.q&&b.q.length;if(!act&&R()<.55)continue;LIVE.smoke.push({x:b.x-.35+(R()-.5)*.1,y:b.y-.35,z:44+R()*6,l:1,s:3+R()*2,vx:(R()-.3)*3,vz:9+R()*5})}}}
 for(const p of LIVE.smoke){p.l-=d*.33;p.s+=d*4.2;p.z+=p.vz*d;p.vx+=d*1.2}LIVE.smoke=LIVE.smoke.filter(p=>p.l>0)}
// partículas no chão entram na ordenação por profundidade (passam atrás das tropas da frente)
{const vfxL=vfxItems;vfxItems=function(items){vfxL(items);if(!G||!LIVE.dust.length)return;for(const p of LIVE.dust){items.push([depthKey(p.x,p.y,p.x+p.y-.05),()=>{const s=toScreenW(p.x,p.y);X.fillStyle='rgba('+p.c+','+(p.l*.32).toFixed(3)+')';X.beginPath();X.ellipse(s.x,s.y-p.z,p.s*1.5,p.s,0,0,7);X.fill()}])}}}
// ondulação discreta na linha da costa (anéis finos que se abrem e somem), desenhada junto da água
function shoreList(){if(LIVE.shore)return LIVE.shore;const L=[],T=G.map.tile;for(let i=0;i<N*N;i+=1){if(T[i]!==4)continue;const x=i%N,y=(i/N)|0;let land=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=(y+dy)*N+x+dx;if(x+dx<0||y+dy<0||x+dx>=N||y+dy>=N)continue;if(T[j]!==4&&T[j]!==9)land++}if(land&&((x*7+y*13)%3===0))L.push({x:x+.5,y:y+.5,p:h2(x,y,5)})}LIVE.shore=L;return L}
{const dwL=drawWaterFx;drawWaterFx=function(onScr){dwL(onScr);if(!G||GFX.lv===0||CAM.z<.6)return;const L=shoreList(),t=G.t,max=IS_PC?(GFX.lv===2?90:50):24;let n=0;X.save();X.lineWidth=1;
 for(const s of L){if(!onScr(s.x,s.y))continue;if(!G.exp[(s.y|0)*N+(s.x|0)])continue;const ph=(t*.28+s.p)%1;if(ph>.7)continue;const k=ph/.7,c=toScreenW(s.x,s.y);X.strokeStyle='rgba(235,245,255,'+((1-k)*.32).toFixed(3)+')';X.beginPath();X.ellipse(c.x,c.y,6+k*10,3+k*5,0,Math.PI*.05,Math.PI*.95);X.stroke();if(++n>=max)break}X.restore()}}
// fumaça e clima do bioma desenhados por cima (sem desfoque, só formas translúcidas)
function liveDraw(){if(!G)return;const cap=LIVE_CAP();
 for(const p of LIVE.smoke){const s=toScreenW(p.x,p.y),a=p.l*.22;X.fillStyle='rgba(120,116,110,'+a.toFixed(3)+')';X.beginPath();X.arc(s.x+p.vx,s.y-p.z,p.s,0,7);X.fill()}
 // Hamesfell: neve fina; Krikwal: poeira dourada no ar; Val'era: o pólen do PC já existente
 if(cap[2]&&(MAPID==='hamesfell'||MAPID==='krikwal')){const n=MAPID==='hamesfell'?(IS_PC?70:0):(IS_PC?26:0);while(LIVE.flakes.length<n)LIVE.flakes.push({x:R()*vw,y:R()*vh,s:.6+R()*1.4,v:8+R()*16,w:R()*6.28});if(LIVE.flakes.length>n)LIVE.flakes.length=n;
  X.save();X.setTransform(dpr,0,0,dpr,0,0);const snow=MAPID==='hamesfell',dt=paused?0:.016*speed;X.fillStyle=snow?'rgba(245,248,255,.75)':'rgba(230,200,130,.35)';
  for(const f of LIVE.flakes){f.y+=f.v*dt*(snow?1:.25);f.w+=dt;f.x+=Math.sin(f.w)*(snow?.3:.6)+(snow?0:.25);if(f.y>vh+4){f.y=-4;f.x=R()*vw}if(f.x>vw+4)f.x=-4;X.beginPath();X.arc(f.x,f.y,f.s,0,7);X.fill()}X.restore()}}
{const rL=render;let lastL=performance.now();render=function(){const n=performance.now(),dt=(n-lastL)/1000;lastL=n;rL();try{if(G&&!G.over){liveTick(dt);const z=CAM.z*dpr,ox=(vw/2-CAM.x*CAM.z)*dpr,oy=(vh/2-CAM.y*CAM.z)*dpr;X.setTransform(z,0,0,z,Math.round(ox),Math.round(oy));liveDraw();X.setTransform(1,0,0,1,0,0)}}catch(e){liveReset();try{X.setTransform(1,0,0,1,0,0)}catch(_){}}}}
{const sgL=startGame;startGame=function(...a){liveReset();return sgL(...a)}}
// ---------- indicadores mais precisos e discretos: anel de seleção fino em dois traços e bandeira de rally com haste ----------
selRingUnit=function(u,s){const t=UT[u.type],r=t.r*(t.sc||1),rx=Math.max(9,r*TW*.72),ry=Math.max(4.5,r*TH*.72),c=selCol(u.team),pulse=u.selT&&G.t-u.selT<.3?1+(.3-(G.t-u.selT))*.6:1;
 X.save();X.lineWidth=2.6;X.strokeStyle='rgba(0,0,0,.45)';X.beginPath();X.ellipse(s.x,s.y,rx*pulse,ry*pulse,0,0,7);X.stroke();X.lineWidth=1.3;X.strokeStyle=c;X.beginPath();X.ellipse(s.x,s.y,rx*pulse,ry*pulse,0,Math.PI*.08,Math.PI*.92);X.stroke();X.beginPath();X.ellipse(s.x,s.y,rx*pulse,ry*pulse,0,Math.PI*1.08,Math.PI*1.92);X.stroke();X.restore()};
window.__live=LIVE;


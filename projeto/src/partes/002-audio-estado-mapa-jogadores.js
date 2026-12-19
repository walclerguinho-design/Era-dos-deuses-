/* ======================= áudio (Web Audio API) ======================= */
const SFX={ctx:null,on:true,last:{},master:null,noise:null,
 init(){if(this.ctx){if(this.ctx.state!=='running')this.ctx.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext)();this.master=this.ctx.createGain();this.master.gain.value=.55;
  const comp=this.ctx.createDynamicsCompressor();this.master.connect(comp);comp.connect(this.ctx.destination);
  const b=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.noise=b}catch(e){this.ctx=null}},
 can(k,gap){const t=performance.now();if((this.last[k]||0)+gap>t)return false;this.last[k]=t;return true},
 env(g,t,a,peak,dec){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec)},
 nz(t,dur,freq,q,peak,type,slide){const c=this.ctx,s=c.createBufferSource();s.buffer=this.noise;const f=c.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(freq*(this.pv||1),t);if(slide)f.frequency.exponentialRampToValueAtTime(slide*(this.pv||1),t+dur);f.Q.value=q;const g=c.createGain();this.env(g,t,.004,peak,dur);s.connect(f);f.connect(g);g.connect(this.bus||this.master);s.start(t,Math.random()*1.2);s.stop(t+dur+.1)},
 tone(t,freq,dur,type,peak,slide){const c=this.ctx,o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(freq*(this.pv||1),t);if(slide)o.frequency.exponentialRampToValueAtTime(slide*(this.pv||1),t+dur);const g=c.createGain();this.env(g,t,.004,peak,dur);o.connect(g);g.connect(this.bus||this.master);o.start(t);o.stop(t+dur+.1)},
 brass(t,f,dur,peak){const c=this.ctx,g=c.createGain(),fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(500,t);fl.frequency.linearRampToValueAtTime(2800,t+.07);fl.frequency.linearRampToValueAtTime(1800,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+.05);g.gain.setValueAtTime(peak,t+dur*.75);g.gain.exponentialRampToValueAtTime(.0001,t+dur);fl.connect(g);g.connect(this.master);
  [1,1.006,.996].forEach(m=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*m*.97,t);o.frequency.linearRampToValueAtTime(f*m,t+.05);const v=c.createOscillator(),vg=c.createGain();v.frequency.value=5.5;vg.gain.value=f*.006;v.connect(vg);vg.connect(o.frequency);o.connect(fl);o.start(t);o.stop(t+dur+.05);v.start(t);v.stop(t+dur+.05)})},
 play(k,vol){if(!this.on||!this.ctx||this.ctx.state!=='running')return;vol=vol==null?1:vol;const t=this.ctx.currentTime+.01;
  switch(k){
  case'chop':if(!this.can(k,130))return;this.nz(t,.06,1500+R()*500,2.5,.5*vol);this.tone(t,200+R()*40,.07,'triangle',.35*vol,80);this.nz(t+.02,.12,600,1,.12*vol,'lowpass');break;
  case'pick':if(!this.can(k,150))return;this.tone(t,2300+R()*400,.16,'square',.05*vol,2100);this.tone(t,3400+R()*300,.22,'sine',.09*vol);this.nz(t,.035,4500,2,.3*vol);break;
  case'clash':if(!this.can(k,80))return;{const f=2800+R()*1800;this.nz(t,.09,f,5,.45*vol);this.tone(t,f*.42,.28,'sine',.08*vol,f*.4);this.tone(t,f*.61,.22,'sine',.05*vol);this.nz(t,.05,800,1,.2*vol,'lowpass')}break;
  case'heavy':if(!this.can(k,140))return;this.nz(t,.25,300,1,.55*vol,'lowpass',80);this.tone(t,110,.25,'sine',.35*vol,45);break;
  case'bow':if(!this.can(k,110))return;this.tone(t,380+R()*60,.09,'triangle',.14*vol,160);this.nz(t+.01,.16,3000,1,.09*vol,'highpass');break;
  case'thunder':this.nz(t,.18,2500,.8,.9*vol,'highpass');this.nz(t,2.2,140,.6,1*vol,'lowpass',50);this.nz(t+.25,1.6,320,.7,.5*vol,'lowpass',70);this.tone(t,55,1.6,'sine',.5*vol,28);break;
  case'boom':if(!this.can(k,90))return;this.nz(t,.9,220,.8,.8*vol,'lowpass',60);this.tone(t,80,.6,'sine',.5*vol,35);break;
  case'trumpet':[[0,392,.22],[.24,523,.22],[.48,659,.22],[.74,784,1.1]].forEach(([d,f,du])=>this.brass(t+d,f,du,.17*vol));[[.74,523],[.74,659]].forEach(([d,f])=>this.brass(t+d,f,1.1,.09*vol));this.nz(t+.74,.9,180,.7,.25*vol,'lowpass');break;
  case'horn':this.brass(t,147,1.4,.2*vol);this.brass(t+.02,98,1.4,.14*vol);break;
  case'magic':for(let i=0;i<6;i++)this.tone(t+i*.06,880*Math.pow(1.26,i),.5,'sine',.06*vol);this.nz(t,.8,6000,3,.08*vol,'bandpass',2000);break;
  case'build':if(!this.can(k,240))return;this.nz(t,.04,1100,4,.35*vol);this.tone(t,320,.06,'square',.05*vol,180);break;
  case'click':if(!this.can(k,50))return;this.tone(t,760,.05,'sine',.07*vol,540);break;
  case'ok':if(!this.can(k,200))return;this.tone(t,523,.12,'triangle',.12*vol);this.tone(t+.1,784,.18,'triangle',.12*vol);break;
  case'bad':if(!this.can(k,300))return;this.tone(t,220,.25,'square',.06*vol,160);break}}};
function sfxAt(k,x,y,team){if(!SFX.on||!SFX.ctx||!G)return;if(team!==undefined&&team!==ME&&G.vis[clamp(y|0,0,N-1)*N+clamp(x|0,0,N-1)]!==2)return;const s=toScreen(x,y);if(s.x<-60||s.x>vw+60||s.y<-60||s.y>vh+60)return;const d=hyp(s.x-vw/2,s.y-vh/2)/Math.max(vw,vh);SFX.play(k,clamp(1.15-d*1.2,.15,1)*clamp(CAM.z,.45,1),(s.x-vw/2)/(vw/2)*.65)}

/* ======================= estado ======================= */
let G=null,ME=0,CAM={x:0,y:0,z:1},paused=false,speed=1;
let X=null;const cv=$('#cv');X=cv.getContext('2d');const mm=$('#mm'),MX=mm.getContext('2d');
let vw=1,vh=1,dpr=1,QUAL=window.PLATFORM==='MOBILE'?1.15:(window.matchMedia&&matchMedia('(pointer:coarse)').matches)?1.6:2,FPSA=[];
let nid=1;

/* ======================= mapa ======================= */
function genMap(S){const tile=new Uint8Array(N*N),block=new Uint8Array(N*N);
 // 0 grama,1 grama escura,2 terra,3 areia da margem,4 água,5 deserto,6 montanha,7 rochoso,8 pântano,9 vau raso
 const rc=d=>{const a=Math.abs(d);return 58+5*Math.sin(a*.09+S%7)+2.5*Math.sin(a*.23+1)};
 const lakes=[[48,48,6.4,1],[25,71,4.4,0],[71,25,4.4,0],[8,22,3.1,2],[22,8,3.1,2]];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X_=x/MK,Y_=y/MK,a=Math.min(X_,Y_),b=Math.max(X_,Y_),i=y*N+x,sm=X_+Y_,d=X_-Y_;
  const n=fbm(a*.07,b*.07,S)*.75+fbm(Math.min(x,y)*.09,Math.max(x,y)*.09,S+31)*.25;let t=n>.62?1:n<.3?2:0;const r0=rc(d);
  if(sm<r0-2.6)t=5;
  const me=136+(fbm(a*.11,b*.11,S+9)-.5)*14;
  const ridge=1-Math.abs(fbm(a*.09,b*.09,S+13)*2-1);if(sm>me){t=7;if(ridge>.9||(sm>me+18&&ridge>.8)||sm>me+36)t=6}
  else if(sm>74&&sm<128&&Math.abs(d)>14&&Math.abs(d)<60&&ridge>.93&&hyp(X_-14,Y_-81)>16&&hyp(X_-81,Y_-14)>16){t=6}else if(sm>74&&sm<128&&Math.abs(d)>14&&ridge>.88&&t!==6)t=7;
  const dr=Math.abs(sm-r0);if(dr<2.35)t=4;else if(dr<3.25)t=3;
  // riacho do rio até o lago central (na diagonal)
  if(Math.abs(d)<1.9&&sm>r0&&sm<90)t=Math.abs(sm-76)<1.6?9:4;
  for(const[lx,ly,lr,kind]of lakes){const dd=hyp(X_-lx,Y_-ly)+(fbm(a*.3,b*.3,S+4)-.5)*1.6;if(dd<lr)t=4;else if(t!==4&&t!==9){if(kind===1&&dd<lr+4)t=8;else if(dd<lr+1.1)t=3}}
  tile[i]=t}
 // vaus para atravessar o rio
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(tile[i]!==4)continue;const d=(x-y)/MK,sm=(x+y)/MK;if(Math.abs(sm-rc(d))<3&&[24,50].some(f=>Math.abs(Math.abs(d)-f)<1.8))tile[i]=9}
 for(let i=0;i<N*N;i++)block[i]=tile[i]===4||tile[i]===6?1:0;
 // clareira das bases
 G.bases.map(b=>[b.x,b.y]).forEach(([bx,by])=>{for(let y=by-7;y<=by+7;y++)for(let x=bx-7;x<=bx+7;x++)if(inMap(x,y)&&hyp(x-bx,y-by)<7.5){const i=y*N+x;if(tile[i]>=3&&tile[i]!==5){tile[i]=tile[i]===3&&bx+by<40*MK?5:0;block[i]=0}}});
 // tudo que não é alcançável a pé vira montanha
 const seen=new Uint8Array(N*N),st=[G.bases[0].y*N+G.bases[0].x];seen[st[0]]=1;while(st.length){const c=st.pop(),cx=c%N,cy=(c/N)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(!inMap(nx,ny))continue;const ni=ny*N+nx;if(seen[ni]||block[ni])continue;seen[ni]=1;st.push(ni)}}
 for(let i=0;i<N*N;i++)if(!block[i]&&!seen[i]){tile[i]=6;block[i]=1}
 const wblock=new Uint8Array(N*N);for(let i=0;i<N*N;i++)wblock[i]=tile[i]===4||tile[i]===9?0:1;
 // profundidade (distância até a terra)
 const wd=new Float32Array(N*N);const q=[];for(let i=0;i<N*N;i++){if(wblock[i]){wd[i]=0;q.push(i)}else wd[i]=99}
 for(let h=0;h<q.length;h++){const c=q[h],cx=c%N,cy=(c/N)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(!inMap(nx,ny))continue;const ni=ny*N+nx;if(wd[ni]>wd[c]+1){wd[ni]=wd[c]+1;q.push(ni)}}}
 for(let i=0;i<N*N;i++)if(tile[i]===9)wd[i]=.6;
 const spark=[];for(let k=0;k<9000&&spark.length<Math.round(260*MK*MK);k++){const i=ri(0,N*N-1);if(tile[i]===4)spark.push({x:i%N+R(),y:((i/N)|0)+R(),p:R()})}
 return{tile,block,wblock,wd,spark}}
function isWater(x,y){if(!inMap(x,y))return false;const t=G.map.tile[(y|0)*N+(x|0)];return t===4||t===9}
function nearWater(x,y,r){r=r||1.5;for(let yy=Math.floor(y-r);yy<=y+r;yy++)for(let xx=Math.floor(x-r);xx<=x+r;xx++)if(isWater(xx,yy))return true;return false}
function waterNear(x,y,r){let best=null,bd=1e9;for(let yy=Math.floor(y-r);yy<=y+r;yy++)for(let xx=Math.floor(x-r);xx<=x+r;xx++){if(!inMap(xx,yy)||G.map.wblock[yy*N+xx])continue;const d=hyp(xx+.5-x,yy+.5-y);if(d<bd){bd=d;best={x:xx+.5,y:yy+.5}}}return best}
function landNear(x,y,r){let best=null,bd=1e9;for(let yy=Math.floor(y-r);yy<=y+r;yy++)for(let xx=Math.floor(x-r);xx<=x+r;xx++){if(!inMap(xx,yy)||G.map.block[yy*N+xx]||G.resAt[yy*N+xx])continue;const d=hyp(xx+.5-x,yy+.5-y);if(d<bd){bd=d;best={x:xx,y:yy}}}return best}
function tileAt(x,y){return inMap(x,y)?G.map.tile[(y|0)*N+(x|0)]:6}
// procura um tile na metade do jogador (y>x) que satisfaça a condição; o espelho (y,x) fica para o inimigo
function halfSpot(cond,tries){for(let k=0;k<(tries||400);k++){const x=ri(1,N-2),y=ri(1,N-2);if(y<=x+1)continue;if(cond(x,y))return{x,y}}return null}
function mirror(f){f(false);f(true)}
function populateMap(){const B0=G.bases[0];
 const open=(x,y)=>!G.map.block[y*N+x]&&!G.resAt[y*N+x]&&!G.bldAt[y*N+x];
 const farBase=(x,y,r)=>!nearBase(x,y,r)&&!nearBase(y,x,r);
 const spawnA=(type,x,y,n,spread)=>{for(let j=0;j<n;j++){let px=x+(R()-.5)*(spread||2),py=y+(R()-.5)*(spread||2);const T=UT[type];if(!inMap(px,py))continue;const t=tileAt(px,py);if(t===6||(!T.amph&&(t===4)))continue;const u=spawnUnit(type,2,px,py);u.home={x:px,y:py}}};
 const both=(fn)=>{const s=fn.spot;if(!s)return;fn(s.x,s.y);fn(s.y,s.x)};
 const feat=(cond,act,n)=>{n=Math.round(n*MK*1.15);for(let k=0;k<n;k++){const s=halfSpot(cond);if(!s)continue;act(s.x,s.y);act(s.y,s.x)}};
 // florestas comuns
 feat((x,y)=>[0,1,2].includes(tileAt(x,y))&&farBase(x,y,10),(x,y)=>placeForest(x,y,ri(18,34),ri(2,4)),18);
 // florestas densas (ursos)
 const dense=[];feat((x,y)=>{const sm=(x+y)/MK;return sm>66&&sm<128&&Math.abs(x-y)/MK>22&&[0,1].includes(tileAt(x,y))&&farBase(x,y,15)},(x,y)=>{placeForest(x,y,ri(48,60),5);dense.push({x,y})},2);
 // palmeiras nos oásis e na beira do rio no deserto, árvores nas montanhas
 feat((x,y)=>tileAt(x,y)===5||tileAt(x,y)===3&&x+y<70*MK,(x,y)=>placeForest(x,y,ri(4,8),1.8),6);
 feat((x,y)=>tileAt(x,y)===7,(x,y)=>placeForest(x,y,ri(6,12),2.2),4);
 // ouro e pedra pelo mapa
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,14)&&x+y>70*MK&&x+y<130*MK,(x,y)=>{placeGold(x,y,1800);placeGold(x+1,y,1800)},3);
 const rockyGold=[];feat((x,y)=>tileAt(x,y)===7&&tileAt(x+1,y)===7,(x,y)=>{placeGold(x,y,2600);placeGold(x+1,y,2600);rockyGold.push({x,y})},3);
 feat((x,y)=>tileAt(x,y)===7,(x,y)=>{placeStone(x,y,2000);placeStone(x,y+1,2000)},2);
 feat((x,y)=>tileAt(x,y)===7,(x,y)=>{placeIron(x,y,2200);placeIron(x+1,y,2200)},3);
 feat((x,y)=>tileAt(x,y)===5,(x,y)=>{placeIron(x,y,1800);placeIron(x,y+1,1800)},1);
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,14),(x,y)=>{placeIron(x,y,1500);placeIron(x+1,y,1500)},2);
 feat((x,y)=>tileAt(x,y)===5,(x,y)=>{placeGold(x,y,2200);placeGold(x+1,y,2200)},2);
 feat((x,y)=>tileAt(x,y)===5,(x,y)=>{placeStone(x,y,1800);placeStone(x+1,y,1800)},2);
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,14),(x,y)=>{placeStone(x,y,1500);placeStone(x+1,y,1500)},2);
 feat((x,y)=>[0,1].includes(tileAt(x,y))&&farBase(x,y,12),(x,y)=>placeBerries(x,y,6),3);
 // fauna por bioma
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,11)&&x+y>64*MK,(x,y)=>spawnA('deer',x,y,ri(3,5),3),5);
 feat((x,y)=>[0,2].includes(tileAt(x,y))&&farBase(x,y,9)&&x+y>64*MK,(x,y)=>spawnA('rabbit',x,y,ri(2,3),3),6);
 feat((x,y)=>[0,1].includes(tileAt(x,y))&&farBase(x,y,12)&&x+y>64*MK,(x,y)=>spawnA('peacock',x,y,2,2),4);
 feat((x,y)=>[0,1].includes(tileAt(x,y))&&farBase(x,y,16)&&x+y>64*MK,(x,y)=>spawnA('boar',x,y,R()<.5?1:2,1.5),4);
 dense.forEach(d=>{const s=landNear(d.x,d.y,4);if(s)spawnA('bear',s.x+.5,s.y+.5,1,.5)});
 feat((x,y)=>[0,1].includes(tileAt(x,y))&&farBase(x,y,24),(x,y)=>spawnA('wolf',x,y,3,2),2);
 rockyGold.forEach(g=>{const s=landNear(g.x+2,g.y+2,3);if(s)spawnA('puma',s.x+.5,s.y+.5,1,.5)});
 feat((x,y)=>tileAt(x,y)===7&&farBase(x,y,20),(x,y)=>spawnA('puma',x,y,1,.5),2);
 feat((x,y)=>tileAt(x,y)===5,(x,y)=>spawnA('gazelle',x,y,ri(3,5),3),3);
 feat((x,y)=>tileAt(x,y)===5,(x,y)=>spawnA('camel',x,y,2,2),2);
 // água: peixes, jacarés e hipopótamos
 const shoreW=(x,y)=>tileAt(x,y)===4&&nearLand(x,y);
 feat((x,y)=>shoreW(x,y)&&!G.resAt[y*N+x],(x,y)=>{if(!G.resAt[y*N+x]&&tileAt(x,y)===4)addFish(x,y)},22);
 feat((x,y)=>tileAt(x,y)===4&&!nearLand(x,y)&&!G.resAt[y*N+x],(x,y)=>{if(!G.resAt[y*N+x]&&tileAt(x,y)===4)addFish(x,y)},10);
 feat((x,y)=>shoreW(x,y)&&farBase(x,y,14)&&!(hyp(x-25*MK,y-71*MK)<7*MK)&&!(hyp(x-71*MK,y-25*MK)<7*MK),(x,y)=>spawnA('croc',x+.5,y+.5,1,.3),4);
 feat((x,y)=>shoreW(x,y)&&hyp(x-48*MK,y-48*MK)<9*MK,(x,y)=>spawnA('croc',x+.5,y+.5,1,.3),1);
 spawnHippos(farBase,spawnA);
 // decoração: picos, cactos, juncos e pedrinhas
 G.deco=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const t=G.map.tile[y*N+x],r=h2(x,y,G.seed);
  if(t===6&&r<.55)G.deco.push({k:'peak',x:x+.5+(h2(x,y,3)-.5)*.6,y:y+.5+(h2(x,y,4)-.5)*.6,sc:.75+h2(x,y,5)*.6,v:(r*100|0)%3});
  else if(t===5&&r<.035&&!G.resAt[y*N+x])G.deco.push({k:'cactus',x:x+.5,y:y+.5,sc:.8+h2(x,y,5)*.5,v:0});
  else if(t===8&&r<.25&&!G.resAt[y*N+x])G.deco.push({k:'reed',x:x+.3+h2(x,y,6)*.4,y:y+.5,sc:1,v:0});
  else if(t===7&&r<.08&&!G.resAt[y*N+x])G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.7+h2(x,y,5)*.6,v:0})}}
function nearLand(x,y){for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const t=tileAt(x+dx,y+dy);if(t!==4&&t!==6&&t!==9)return true}return false}
function addFish(x,y){const r=addRes('fish',x,y,120);r.shore=nearLand(x,y);r.ph=R()*7;return r}
function inMap(x,y){return x>=0&&y>=0&&x<N&&y<N}
function freeArea(tx,ty,s){for(let y=ty;y<ty+s;y++)for(let x=tx;x<tx+s;x++){if(!inMap(x,y)||G.map.block[y*N+x])return false}return true}
function addRes(k,x,y,amt){if(!(amt>0))amt={tree:120,gold:800,stone:600,iron:700,bush:150,fish:300,carcass:100}[k]||100;const r={id:nid++,k,x:x+.5,y:y+.5,amt,max:amt,v:ri(0,3)};G.res.push(r);if(k==='tree'||k==='gold'||k==='stone'||k==='iron')G.map.block[(y|0)*N+(x|0)]=1;G.resAt[(y|0)*N+(x|0)]=r;return r}
function placeForest(cx,cy,n,rad){for(let k=0;k<n;k++){const a=R()*7,d=Math.sqrt(R())*rad;const x=Math.round(cx+Math.cos(a)*d),y=Math.round(cy+Math.sin(a)*d);if(inMap(x,y)&&!G.map.block[y*N+x]&&G.map.tile[y*N+x]!==4&&G.map.tile[y*N+x]!==9&&!G.resAt[y*N+x]&&!G.bldAt[y*N+x]&&!nearBase(x,y,5))addRes('tree',x,y,120)}}
function nearBase(x,y,r){return G.bases.some(b=>hyp(b.x-x,b.y-y)<r)}
function placeGold(x,y,amt){x=Math.round(x);y=Math.round(y);for(let k=0;k<20;k++){if(inMap(x,y)&&!G.map.block[y*N+x]&&G.map.tile[y*N+x]!==4&&!G.resAt[y*N+x]){addRes('gold',x,y,amt);return}x+=ri(-1,1);y+=ri(-1,1)}}
function placeStone(x,y,amt){x=Math.round(x);y=Math.round(y);for(let k=0;k<20;k++){if(inMap(x,y)&&!G.map.block[y*N+x]&&G.map.tile[y*N+x]!==4&&!G.resAt[y*N+x]){addRes('stone',x,y,amt);return}x+=ri(-1,1);y+=ri(-1,1)}}
function placeIron(x,y,amt){x=Math.round(x);y=Math.round(y);const free=(a,b)=>{let n=0;for(let yy=b-1;yy<=b+1;yy++)for(let xx=a-1;xx<=a+1;xx++)if((xx!==a||yy!==b)&&inMap(xx,yy)&&!G.map.block[yy*N+xx])n++;return n};let fb=null;for(let k=0;k<40;k++){if(inMap(x,y)&&!G.map.block[y*N+x]&&G.map.tile[y*N+x]!==4&&!G.resAt[y*N+x]){if(free(x,y)>=5){addRes('iron',x,y,amt);return}if(!fb)fb=[x,y]}x+=ri(-1,1);y+=ri(-1,1)}if(fb)addRes('iron',fb[0],fb[1],amt)}
function placeBerries(cx,cy,n){for(let k=0;k<n;k++){const x=Math.round(cx+ri(-1,1)+(k%3)),y=Math.round(cy+Math.floor(k/3)+ri(0,1));if(inMap(x,y)&&!G.map.block[y*N+x]&&!G.resAt[y*N+x]&&G.map.tile[y*N+x]!==4)addRes('bush',x,y,150)}}

/* ======================= jogadores e entidades ======================= */
function newPlayer(id,civ,god,ai){return{id,civ,major:god,ai,f:200,w:150,g:100,p:50,i:0,fav:0,wor:0,wl:1,pop:0,cap:0,age:1,ageRes:null,gods:[god],powers:[{k:GODS[god].power,god,used:false}],pas:{},buffs:{},myth:[],techs:[],acd:{},kills:0,lost:0,stat:{f:0,w:0,g:0,p:0,i:0},creature:null}}
function pas(p,k,def){return p.pas[k]??def}
function recalcPas(p){p.pas={};const add=P=>{for(const k in P){if(k==='infArm'||k==='arcRng'||k==='regen'||k==='humArm')p.pas[k]=(p.pas[k]||0)+P[k];else p.pas[k]=(p.pas[k]||1)*P[k]}};
 if(CIVS[p.civ]&&CIVS[p.civ].bonus)add(CIVS[p.civ].bonus);p.gods.forEach(g=>add(GODS[g].pas));((GODS[p.major]&&GODS[p.major].abil)||[]).forEach(a=>{if(a.pas&&a.lv<=p.wl)add(a.pas)});p.techs.forEach(t=>add(TECHS[t].eff));applyHpBonuses(p)}
function uname(team,type){const t=UT[type];if(t.n)return t.n;const civ=G.P[team]?G.P[team].civ:'greg';return CIVS[civ].un[type]||type}
function spawnUnit(type,team,x,y,opt){const t=UT[type],p=G.P[team];let hp=unitMaxHp(p,type,p?p.age:1);
 const u={id:nid++,type,cls:t.cls,team,x,y,hp,maxhp:hp,st:'idle',tgt:null,path:null,pi:0,carry:null,cd:0,dir:1,an:R()*10,vx:0,vy:0,goal:null,tmp:opt&&opt.tmp?G.t+opt.tmp:0,frozen:0,anim:0,lastHit:-9,age:p?p.age:1};
 G.units.push(u);if(p&&t.pop)p.pop+=t.pop;return u}
function placeBld(type,team,tx,ty,done){const b=BT[type],p=G.P[team];let hp=bldMaxHp(p,type);
 const o={id:nid++,type,team,tx,ty,s:b.s,x:tx+b.s/2,y:ty+b.s/2,hp:done?hp:1,maxhp:hp,prog:done?1:0,done:!!done,q:[],qt:0,rally:null,gar:[],cd:0,farmer:null};
 for(let y=ty;y<ty+b.s;y++)for(let x=tx;x<tx+b.s;x++){if(!b.farm)G.map.block[y*N+x]=1;G.bldAt[y*N+x]=o}
 G.blds.push(o);if(p)recalcCap(p);return o}
function removeBld(o){for(let y=o.ty;y<o.ty+o.s;y++)for(let x=o.tx;x<o.tx+o.s;x++){const tt=G.map.tile[y*N+x];G.map.block[y*N+x]=tt===4||tt===6?1:0;G.bldAt[y*N+x]=null}
 G.blds.splice(G.blds.indexOf(o),1);const p=G.P[o.team];if(p&&o.done&&BT[o.type].pop)p.cap=Math.max(0,p.cap-BT[o.type].pop);
 o.gar.forEach(u=>{u.hidden=false;u.st='idle'});o.dead=true;
 for(let k=0;k<30;k++)G.parts.push({x:o.x+(R()-.5)*o.s,y:o.y+(R()-.5)*o.s,z:R()*20,vx:(R()-.5)*1.5,vy:(R()-.5)*1.5,vz:R()*30,life:1.5,col:k%2?'#6b5a4a':'#a89a8a',sz:4})}
function removeRes(r){vfxResGone(r);G.res.splice(G.res.indexOf(r),1);const i=(r.y|0)*N+(r.x|0);if(G.resAt[i]===r){G.resAt[i]=null;if(r.k==='tree'||r.k==='gold'||r.k==='stone'||r.k==='iron')G.map.block[i]=0}}
// minas sempre visíveis e acessíveis: tira árvores que ficam logo à frente (na visão isométrica) e garante ao menos uma saída livre
function clearMineFront(){for(const m of G.res.filter(r=>r.k==='gold'||r.k==='stone'||r.k==='iron')){const tx=Math.floor(m.x),ty=Math.floor(m.y);
 for(const[dx,dy]of[[1,0],[0,1],[1,1],[2,1],[1,2],[2,2]]){const x=tx+dx,y=ty+dy;if(!inMap(x,y))continue;const t=G.resAt[y*N+x];if(t&&t.k==='tree')removeRes(t)}
 if(!resOpen(m)){for(const[dx,dy]of[[1,0],[0,1],[-1,0],[0,-1]]){const t=G.resAt[(ty+dy)*N+tx+dx];if(t&&t.k==='tree'){removeRes(t);break}}}}}
function killUnit(u,by){if(u.dead)return;if(u.cls==='myth'&&mskOnDeath(u))return;u.dead=true;u.hp=0;const p=G.P[u.team];if(p){p.pop-=UT[u.type].pop||0;p.lost++}
 if(by!==undefined&&G.P[by]){G.P[by].kills++;if(CIVS[G.P[by].civ].fav==='sacrifice'&&u.cls!=='animal')addFavor(G.P[by],u.cls==='myth'?6:1.6)}
 if(u.cls==='animal'){let cx=u.x,cy=u.y;if(G.map.block[(cy|0)*N+(cx|0)]||G.resAt[(cy|0)*N+(cx|0)]){const l=landNear(cx,cy,4);if(l){cx=l.x+.5;cy=l.y+.5}}const c=addRes('carcass',cx-.5,cy-.5,UT[u.type].food);c.x=cx;c.y=cy;c.an=u.type;if(by===ME)G.fx.push({k:'txt',x:cx,y:cy,t:G.t,txt:'🍖 '+UT[u.type].food+' de carne'})}
 G.corpses.push({x:u.x,y:u.y,type:u.type,team:u.team,t:G.t,dir:u.dir});
 if(u.hidden){const b=G.blds.find(b=>b.gar.includes(u));if(b)b.gar.splice(b.gar.indexOf(u),1)}
 const fb=G.blds.find(b=>b.farmer===u.id);if(fb)fb.farmer=null;}
function addFavor(p,v){const m=v*pas(p,'favor',1);p.fav=Math.min(100,p.fav+m);p.wor+=m;let lv=1;WOR.forEach((t,i)=>{if(p.wor>=t)lv=i+1});
 if(lv>p.wl){p.wl=lv;recalcPas(p);const a=GODS[p.major].abil[lv-1];if(p.id===ME){msg('🙏 Adoração nível '+lv+': '+GODS[p.major].n+' concede "'+a.n+'" ('+a.d+').','g');SFX.play('magic');renderPowers()}}}
function canPay(p,c){return(p.f>=(c.f||0))&&(p.w>=(c.w||0))&&(p.g>=(c.g||0))&&(p.p>=(c.p||0))&&((p.i||0)>=(c.i||0))&&(p.fav>=(c.fav||0))}
function pay(p,c){p.f-=c.f||0;p.w-=c.w||0;p.g-=c.g||0;p.p-=c.p||0;p.i=(p.i||0)-(c.i||0);p.fav-=c.fav||0}
function refund(p,c){p.f+=c.f||0;p.w+=c.w||0;p.g+=c.g||0;p.p+=c.p||0;p.i=(p.i||0)+(c.i||0);p.fav+=c.fav||0}
function costOf(p,type){const t=UT[type];const c=Object.assign({},t.cost||{});if(c.g)c.g=Math.round(c.g*pas(p,'unitGold',1));return c}
function costTxt(c){return Object.keys(c).filter(k=>c[k]).map(k=>RES_I[k]+c[k]).join(' ')}


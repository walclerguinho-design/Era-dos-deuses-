/* ======================= novo jogo ======================= */
function newGame(civ,god,enemy,egod,diff,ex){ex=ex||{};nid=1;const seed=ri(1,99999);
 G={t:0,seed,diff,map:null,P:[],units:[],blds:[],res:[],proj:[],fx:[],parts:[],corpses:[],resAt:new Array(N*N).fill(null),bldAt:new Array(N*N).fill(null),vis:new Uint8Array(N*N),exp:new Uint8Array(N*N),bases:rollBases(ex),allied:!!ex.allied,side:ex.side||null,deco:[],over:false,ai:null,msgs:[],pq:[]};
 G.map=genMap(seed);
 G.P=[newPlayer(0,civ,god,false),newPlayer(1,enemy,egod,true)];if(ex.c3)G.P[3]=newPlayer(3,ex.c3,ex.g3,true);if(ex.c4)G.P[4]=newPlayer(4,ex.c4,ex.g4,true);G.wonder=null;
 G.P.forEach(recalcPas);
 G.bases.forEach((b,i)=>{const tm=b.team;const tc=placeBld('tc',tm,b.x-1,b.y-1,true);
  for(let k=0;k<3;k++)spawnUnit('vil',tm,b.x+(k-1)*.9,b.y+2.3);spawnUnit('scout',tm,b.x+2.4,b.y+.5);
  const P=(dx,dy)=>i===3?{x:b.x-dx,y:b.y+dy}:i===2?{x:b.x+dx,y:b.y-dy}:i?{x:b.x+dy,y:b.y+dx}:{x:b.x+dx,y:b.y+dy};let q;
  const herd=(type,dx,dy,n)=>{const c=P(dx,dy);for(let k=0;k<n;k++){const x=c.x+(R()-.5)*2,y=c.y+(R()-.5)*2;if(!G.map.block[(y|0)*N+(x|0)]){const u=spawnUnit(type,2,x,y);u.home={x,y}}}};
  q=P(5,3);placeBerries(q.x,q.y,7);q=P(-2,-7);placeStone(q.x,q.y,1200);q=P(-3,-7);placeStone(q.x,q.y,1200);
  q=P(-5,4);placeGold(q.x,q.y,1600);q=P(8,7);placeIron(q.x,q.y,1200);q=P(9,7);placeIron(q.x,q.y,1200);q=P(7,-6);placeGold(q.x,q.y,1600);q=P(16,2);placeGold(q.x,q.y,1500);q=P(17,2);placeGold(q.x,q.y,1500);
  herd('deer',9,0,4);herd('rabbit',1,8,3);herd('peacock',-10,-9,2);herd('deer',12,9,3);
  q=P(-8,-1);placeForest(q.x,q.y,32,3.6);q=P(-14,12);placeForest(q.x,q.y,26,3.4);q=P(18,-10);placeGold(q.x,q.y,1400);q=P(19,-10);placeGold(q.x,q.y,1400);q=P(-16,-4);placeStone(q.x,q.y,1300);q=P(-16,-3);placeStone(q.x,q.y,1300);q=P(1,10);placeForest(q.x,q.y,24,3.2);q=P(9,7);placeForest(q.x,q.y,18,2.6);q=P(-5,-13);placeForest(q.x,q.y,24,3);
  if(i===2){[[8,22],[22,8]].map(([a,c])=>[Math.round(a*MK),Math.round(c*MK)]).forEach(([ox,oy])=>{let n=0;for(let y=oy-4;y<=oy+4&&n<3;y++)for(let x=ox-4;x<=ox+4&&n<3;x++)if(tileAt(x,y)===4&&nearLand(x,y)&&!G.resAt[y*N+x]){addFish(x,y);n++}});q=P(-6,-3);placeForest(q.x,q.y,16,2.6);q=P(3,-9);placeForest(q.x,q.y,14,2.4);return}
  const pc=i?{x:Math.round(71*MK),y:Math.round(25*MK)}:{x:Math.round(25*MK),y:Math.round(71*MK)};let nf=0;for(let y=pc.y-7;y<=pc.y+7&&nf<7;y++)for(let x=pc.x-7;x<=pc.x+7&&nf<7;x++){const xx=i?pc.x+(y-pc.y):x,yy=i?pc.y+(x-pc.x):y;if(tileAt(xx,yy)===4&&nearLand(xx,yy)&&!G.resAt[yy*N+xx]&&h2(x,y,7)<.5){addFish(xx,yy);nf++}}});
 populateMap();validateWildlife();rotateWorld(ri(0,3));
 G.ai=newAI(1);G.ais=[G.ai];if(G.P[3])G.ais.push(newAI(3));if(G.P[4])G.ais.push(newAI(4));buildTerrain();updateFog(true);
 const b=G.bases[ME];CAM.x=isoX(b.x,b.y);CAM.y=isoY(b.x,b.y);CAM.z=vw<700?.75:1;
 msg('Os deuses observam. Construa sua cidade e destrua o Centro da Cidade inimigo!','g');
 {const F=TEAMS.filter(t=>t!==ME&&G.P[t]),en=F.filter(t=>hostile(ME,t)),al=F.filter(t=>!hostile(ME,t)),nm=t=>CIVS[G.P[t].civ].n+' de '+GODS[G.P[t].major].n;const juntos=en.length>1&&en.every(t=>!hostile(en[0],t));msg((en.length>1?'Inimigos: ':'Inimigo: ')+en.map(nm).join(', ')+(en.length>1?(juntos?' (aliados contra você)':' (todos contra todos)'):'')+(al.length?' · Aliado: '+al.map(nm).join(', '):'')+'.')}}

/* ======================= caminhos (A*) ======================= */
function findPath(sx,sy,tx,ty,reach,nav){sx=clamp(sx|0,0,N-1);sy=clamp(sy|0,0,N-1);
 const blk=nav?G.map.wblock:G.map.block,start=sy*N+sx,gs=new Float32Array(N*N).fill(1e9),from=new Int32Array(N*N).fill(-1),closed=new Uint8Array(N*N),f=new Float32Array(N*N);gs[start]=0;
 const hh=i=>{const x=i%N,y=(i/N)|0;return hyp(x+.5-tx,y+.5-ty)};const H=[];const push=i=>{H.push(i);let k=H.length-1;while(k>0){const p=(k-1)>>1;if(f[H[p]]<=f[H[k]])break;[H[p],H[k]]=[H[k],H[p]];k=p}};
 const pop=()=>{const top=H[0],last=H.pop();if(H.length){H[0]=last;let k=0;for(;;){const l=2*k+1,r=l+1;let m=k;if(l<H.length&&f[H[l]]<f[H[m]])m=l;if(r<H.length&&f[H[r]]<f[H[m]])m=r;if(m===k)break;[H[m],H[k]]=[H[k],H[m]];k=m}}return top};
 f[start]=hh(start);push(start);let best=start,bh=hh(start),it=0;
 while(H.length&&it<22000){it++;const cur=pop();if(closed[cur])continue;closed[cur]=1;const ch=hh(cur);if(ch<bh){bh=ch;best=cur}if(ch<=reach+.71)return build(cur);
  const cx=cur%N,cy=(cur/N)|0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=cx+dx,ny=cy+dy;if(!inMap(nx,ny))continue;const ni=ny*N+nx;if(closed[ni]||blk[ni])continue;if(dx&&dy&&(blk[cy*N+nx]||blk[ny*N+cx]))continue;
   const ng=gs[cur]+(dx&&dy?1.414:1);if(ng<gs[ni]){gs[ni]=ng;from[ni]=cur;f[ni]=ng+hh(ni)*1.05;push(ni)}}}
 return build(best);
 function build(i){const p=[];while(i!==-1&&i!==start){p.push({x:i%N+.5,y:((i/N)|0)+.5});i=from[i]}p.reverse();return p}}
function orderMove(u,x,y,reach){u.goal={x,y,reach:reach||0};u.path=null;u.needPath=true;G.pq.push(u)}
function processPaths(){let n=0;while(G.pq.length&&n<10){const u=G.pq.shift();if(u.dead||!u.needPath||!u.goal)continue;u.needPath=false;n++;
 const g=u.goal;const nav=u.cls==='boat';if(hyp(g.x-u.x,g.y-u.y)<1.5&&!blockedLine(u.x,u.y,g.x,g.y,nav)){u.path=[];u.pi=0;continue}
 u.path=findPath(u.x,u.y,g.x,g.y,g.reach,nav);u.pi=0}}
function blockedLine(x0,y0,x1,y1,nav){const BL=nav?G.map.wblock:G.map.block;const d=hyp(x1-x0,y1-y0),n=Math.ceil(d*2);for(let k=1;k<n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;if(BL[(y|0)*N+(x|0)])return true}return false}

/* ======================= distâncias e alvos ======================= */
function entR(e){return e.s?e.s/2:e.k?.45:(UT[e.type]||{r:.4}).r}
function distTo(u,e){if(e.s){const dx=Math.max(e.tx-u.x,0,u.x-(e.tx+e.s)),dy=Math.max(e.ty-u.y,0,u.y-(e.ty+e.s));return hyp(dx,dy)}return Math.max(0,hyp(e.x-u.x,e.y-u.y)-entR(e))}
const enemyOf=(a,b)=>a!==b&&b!==2&&a!==2||((a===2)!==(b===2)&&false);
function hostile(a,b){return a!==b&&a!==2&&b!==2&&a!==undefined&&b!==undefined&&(G&&G.side?G.side[a]!==G.side[b]:!(G&&G.allied&&a!==ME&&b!==ME))}
function visibleTo(team,e){if(team!==ME)return true;const i=(clamp(e.y|0,0,N-1))*N+clamp(e.x|0,0,N-1);return G.vis[i]===2}

/* ======================= comandos ======================= */
function cmdUnitsBase(us,x,y,shift,pre){const tgtE=pre!==undefined?pre:entityAt(x,y,us[0]?us[0].team:ME,true);
 const isVil=u=>u.cls==='vil';const ofs=formation(us.length);
 us.forEach((u,k)=>{if(u.cls==='boat'){u.tgt=null;u.gres=null;if(tgtE&&tgtE.kind==='res'&&tgtE.e.k==='fish'){u.st='fish';u.gres=tgtE.e;orderMove(u,tgtE.e.x,tgtE.e.y,.9)}else if(tgtE&&tgtE.kind==='bld'&&tgtE.e.type==='dock'&&tgtE.e.team===u.team&&u.carry){u.st='fdrop'}else{const o=ofs[k];orderMove(u,x+o.x,y+o.y,0);u.st='move'}return}
  u.tgt=null;u.gres=null;u.gb=null;u.st='idle';u.resume=null;u.gWait=0;
  if(tgtE){const e=tgtE.e;
   if(tgtE.kind==='unit'&&hostile(u.team,e.team)){u.st='attack';u.tgt=e;orderMove(u,e.x,e.y,stat(u,'rng')+entR(e));return}
   if(tgtE.kind==='unit'&&e.team===2&&e.cls==='animal'){if(isVil(u)){u.st='hunt';u.tgt=e;orderMove(u,e.x,e.y,1.2)}else{u.st='attack';u.tgt=e;orderMove(u,e.x,e.y,stat(u,'rng')+.4)}return}
   if(tgtE.kind==='bld'&&hostile(u.team,e.team)){u.st='attack';u.tgt=e;orderMove(u,e.x,e.y,stat(u,'rng')+e.s/2);return}
   if(tgtE.kind==='res'&&isVil(u)){u.st='gather';u.gres=e;u.gk=resKind(e);orderMove(u,e.x,e.y,.75);return}
   if(tgtE.kind==='bld'&&e.team===u.team&&isVil(u)){if(!e.done||e.hp<e.maxhp){u.st='build';u.gb=e;orderMove(u,e.x,e.y,e.s/2+.3);return}
    if(e.type==='temple'&&['pray','sacrifice'].includes(CIVS[G.P[u.team].civ].fav)){u.st='pray';u.gb=e;orderMove(u,e.x,e.y,e.s/2+1.2);return}
    if(BT[e.type].farm){let fm=farmWorker(e)===u||farmFree(e)?e:G.blds.filter(b=>b.team===u.team&&BT[b.type].farm&&farmFree(b)).sort((a,c)=>hyp(a.x-e.x,a.y-e.y)-hyp(c.x-e.x,c.y-e.y))[0];if(fm){fm.farmer=u.id;u.st='farm';u.gb=fm;u.dropFor='farm';u.carry=u.carry&&u.carry.k==='f'?u.carry:null;orderMove(u,fm.x,fm.y,.3);return}if(u.team===ME)msg('Todas as fazendas já têm trabalhador. Construa mais fazendas.')}
    if(BT[e.type].drop&&u.carry){u.st='drop';u.gb=e;orderMove(u,e.x,e.y,e.s/2+.3);return}}}
  const o=ofs[k];orderMove(u,x+o.x,y+o.y,0);u.st='move'});
 if(us.length&&us[0].team===ME)SFX.play('click',.7);if(us.length)G.fx.push({k:'mark',x,y,t:G.t,col:tgtE&&tgtE.kind!=='res'&&tgtE.e.team!==us[0].team&&tgtE.e.team!==undefined&&tgtE.e.team!==2?'#ff5b4b':'#7bd88f'})}
function formation(n){const out=[];const cols=Math.ceil(Math.sqrt(n));for(let k=0;k<n;k++){const r=Math.floor(k/cols),c=k%cols;out.push({x:(c-(cols-1)/2)*.75,y:(r-(Math.ceil(n/cols)-1)/2)*.75})}return out}
function resKind(r){return r.k==='tree'?'w':r.k==='gold'?'g':r.k==='stone'?'p':r.k==='iron'?'i':'f'}
function entityAt(x,y,team,cmd){// prioriza unidades (em ordens, ignora as próprias)
 let best=null,bd=.9;for(const u of G.units){if(u.dead||u.hidden)continue;if(cmd&&u.team===team)continue;if(u.team!==team&&!visibleTo(ME,u))continue;const d=hyp(u.x-x,u.y-y)-UT[u.type].r*.6;if(d<bd){bd=d;best={kind:'unit',e:u}}}
 if(best)return best;const i=clamp(y|0,0,N-1)*N+clamp(x|0,0,N-1);const b=G.bldAt[i];if(b&&(b.team===team||G.exp[i]))return{kind:'bld',e:b};
 let rb=null,rd=1.05;for(const r of G.res){const d=hyp(r.x-x,r.y-y);if(d<rd&&G.exp[(r.y|0)*N+(r.x|0)]){rd=d;rb=r}}if(rb)return{kind:'res',e:rb};return null}
// teste de pixel: o clique acerta onde o sprite está realmente desenhado (com 4 px de tolerância, ignorando sombras)
function sprHit(sp,dx,dy,dw,dh,sx,sy){const pad=4;if(sx<dx-pad||sx>dx+dw+pad||sy<dy-pad||sy>dy+dh+pad)return false;
 const c=sp.c;if(!(c instanceof HTMLCanvasElement))return sx>=dx&&sx<=dx+dw&&sy>=dy+dh*.25&&sy<=dy+dh;
 const W=c.width,H=c.height;let A=SPRHITA.get(c);if(!A||A.w!==W||A.h!==H){let cx;try{cx=c.getContext('2d')}catch(e){cx=null}if(!cx)return true;try{const d=cx.getImageData(0,0,W,H).data,m=new Uint8Array(W*H);for(let i=0;i<m.length;i++)m[i]=d[i*4+3];A={w:W,h:H,m};SPRHITA.set(c,A)}catch(e){return true}}
 for(const[ox,oy]of[[0,0],[pad,0],[-pad,0],[0,pad],[0,-pad],[pad*.7,pad*.7],[-pad*.7,-pad*.7]]){const px=Math.floor((sx+ox-dx)/dw*W),py=Math.floor((sy+oy-dy)/dh*H);if(px<0||py<0||px>=W||py>=H)continue;
  if(A.m[py*W+px]>110)return true}return false}
const SPRHITA=new WeakMap();// máscara de opacidade de cada sprite, lida uma única vez
// retângulo e sprite de um recurso exatamente como drawRes desenha (em coordenadas de tela)
function resDrawBox(r){const z=CAM.z,s=toScreen(r.x,r.y);let sp,ox,oy,w,h;
 if(r.k==='tree'&&(tileAt(r.x,r.y)===5||tileAt(r.x,r.y)===3&&r.x+r.y<75*MK)){sp=palmSpr(r.v%2);w=sp.w;h=sp.h;ox=-w/2;oy=-h+6}
 else if(r.k==='tree'){sp=treeSpr(treeVar(r));w=sp.w;h=sp.h;ox=-w/2;oy=-h+8}
 else if(r.k==='gold'||r.k==='stone'||r.k==='iron'){sp=r.k==='gold'?goldSpr():r.k==='iron'?ironSpr():stoneSpr();const sc=.6+.4*Math.max(0,r.amt)/r.max;w=sp.w*sc;h=sp.h*sc;ox=-w/2;oy=-h+10*sc}
 else if(r.k==='bush'){sp=bushSpr(r.amt>100?2:r.amt>40?1:0);w=sp.w;h=sp.h;ox=-w/2;oy=-h+6}
 else return{sp:null,x:s.x-14*z,y:s.y-10*z,w:28*z,h:16*z};
 return{sp,x:s.x+ox*z,y:s.y+oy*z,w:w*z,h:h*z}}
// cmd=true: ordem (clique direito); ignora as próprias unidades, que não são alvo de ordem
function pickScreen(sx,sy,team,cmd){const z=CAM.z;let best=null,bs=-1e9;const trees=[],mines=[];
 const take=(kind,e,depth,bonus)=>{const sc=depth+bonus;if(sc>bs){bs=sc;best={kind,e}}};
 for(const u of G.units){if(u.dead||u.hidden)continue;if(u.team!==team&&!visibleTo(ME,u))continue;if(cmd&&u.team===team)continue;
  const t=UT[u.type],sc=t.sc||1,s=toScreen(u.x,u.y);let w,hg;
  const pk=proKey(u);if(pk){const D=PRO_DEF[pk],k=Math.min(sc,1.2)*(D.k||.62);w=D.W*k*.55;hg=D.H*k*.8}else{w=Math.max(20,t.r*TW*1.5*sc);hg=(t.arch?(t.arch==='giant'?50:38):u.cls==='cav'||u.cls==='siege'?34:28)*sc}
  if(sx>=s.x-w*z/2&&sx<=s.x+w*z/2&&sy>=s.y-hg*z&&sy<=s.y+6*z)take('unit',u,depthKey(u.x,u.y,u.x+u.y+.2),cmd?.3:4)}
 for(const b of G.blds){if(b.team!==team&&!G.exp[b.ty*N+b.tx])continue;const sp=bldSpr(b.type,G.P[b.team].civ,b.team),s=toScreen(b.x,b.y);const by=s.y+(b.s*TH/2+10)*z;
  if(BT[b.type].farm){if(Math.abs(sx-s.x)/(b.s*TW/2*z)+Math.abs(sy-s.y)/(b.s*TH/2*z)<=1)take('bld',b,b.tx+b.ty-50,0);continue}
  if(sprHit(sp,s.x-sp.w/2*z,by-sp.h*z,sp.w*z,sp.h*z,sx,sy))take('bld',b,bldDepth(b),0)}
 for(const r of G.res){if(!G.exp[(r.y|0)*N+(r.x|0)])continue;const s=toScreen(r.x,r.y);if(Math.abs(sx-s.x)>80*z||sy>s.y+20*z||sy<s.y-140*z)continue;
  const B=resDrawBox(r);const hit=B.sp?sprHit(B.sp,B.x,B.y,B.w,B.h,sx,sy):(sx>=B.x&&sx<=B.x+B.w&&sy>=B.y&&sy<=B.y+B.h);
  if(hit){if(r.k==='tree')trees.push({r,B});else{const mine=r.k==='gold'||r.k==='stone'||r.k==='iron';if(mine)mines.push(r);take('res',r,depthKey(r.x,r.y,r.x+r.y),mine?.25:0)}}}
 // árvores: o tronco é sempre da árvore; na copa, uma mina de ouro/pedreira atrás tem preferência
 for(const{r,B}of trees){const trunk=sy>=B.y+B.h*.68;if(!trunk&&mines.length)continue;take('res',r,depthKey(r.x,r.y,r.x+r.y),0)}
 return best}
function stat(u,k){const t=UT[u.type],p=G.P[u.team];let v=t[k];if(!p)return v;
 if(k==='atk'){if(['inf','arc','cav','hero'].includes(u.cls))v*=pas(p,'humAtk',1);if(u.cls==='inf')v*=pas(p,'infAtk',1);if(u.cls==='arc')v*=pas(p,'arcAtk',1);if(u.cls==='cav')v*=pas(p,'cavAtk',1);if(u.cls==='myth')v*=pas(p,'mythAtk',1);if(t.elite)v*=pas(p,'eliteAtk',1);if(u.cls==='siege')v*=pas(p,'siegeAtk',1);
  if(u.buffA&&u.buffA>G.t)v*=1.25;if(u.curse&&u.curse>G.t)v*=.5;if(u.atkT>G.t)v*=u.atkF;if(u.weakT>G.t)v*=u.weakF;v*=1+(u.age-1)*.06}
 if(k==='arm'){if(['inf','arc','cav','hero'].includes(u.cls))v+=pas(p,'humArm',0);if(u.cls==='inf')v+=pas(p,'infArm',0);if(u.buffA&&u.buffA>G.t)v+=4;if(u.armT>G.t)v=Math.max(0,v+u.armD)}
 if(k==='rng'&&u.cls==='arc')v+=pas(p,'arcRng',0);
 if(k==='spd'){v*=pas(p,'spd',1);if(MILCLS[u.cls])v*=pas(p,'milSpd',1);if(u.slowT>G.t)v*=u.slowF;if(u.hasteT>G.t)v*=u.hasteF;if(u.root>G.t)v=0}
 return v}
function gatherRate(u,k){const p=G.P[u.team];let r=k==='w'?.7:k==='g'?.62:k==='p'||k==='i'?.55:.85;if(u.gres&&(u.gres.k==='carcass'||u.gres.k==='fish'))r=1.1;if(u.st==='farm')r=.5;if(u.st==='farm'||u.gres&&u.gres.k==='fish')r*=pas(p,'farm',1);
 r*=pas(p,'gather',1);if(k==='f')r*=pas(p,'food',1);if(k==='g')r*=pas(p,'gold',1);if(k==='p')r*=pas(p,'stone',1);if(k==='i')r*=pas(p,'iron',1);if(k==='w')r*=pas(p,'wood',1);if(k==='g'&&p.buffs.prosper>G.t)r*=2;if(k==='f'&&p.buffs.rain>G.t)r*=2;if(p.ai)r*=AIP().gather;return r}
/* ======================= simulação ======================= */
const GRID=new Array(N*N);let GUSED=[];
function rebuildGrid(){for(const i of GUSED)GRID[i].length=0;GUSED=[];for(const u of G.units){if(u.dead||u.hidden)continue;const x=u.x|0,y=u.y|0;if(x<0||y<0||x>=N||y>=N)continue;const i=y*N+x;let c=GRID[i];if(!c)c=GRID[i]=[];if(!c.length)GUSED.push(i);c.push(u)}}
function nearUnits(x,y,r){const out=[];const x0=Math.max(0,Math.floor(x-r)),x1=Math.min(N-1,Math.floor(x+r)),y0=Math.max(0,Math.floor(y-r)),y1=Math.min(N-1,Math.floor(y+r)),r2=r*r;for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){const c=GRID[yy*N+xx];if(c&&c.length)for(const u of c){const dx=u.x-x,dy=u.y-y;if(dx*dx+dy*dy<=r2)out.push(u)}}return out}
function update(dt){G.t+=dt;resTick(dt);rebuildGrid();processPaths();
 G.P.forEach((p,i)=>playerTick(p,dt));
 for(const b of G.blds)bldTick(b,dt);
 for(const u of G.units)if(!u.dead)unitTick(u,dt);
 separation(dt);
 if(G.units.some(u=>u.dead))G.units=G.units.filter(u=>!u.dead);unstickUnits();
 projTick(dt);fxTick(dt);
 if(G.t-(G.lastFog||0)>.25){G.lastFog=G.t;updateFog()}
 for(const a of G.ais||[G.ai])aiTick(a,dt);
 stateGuard();guardTick();hospitalTick();wallTick();if(G.uiDirty){G.uiDirty=false;if(typeof renderPanel==='function')try{renderPanel()}catch(e){}}
 perfClean();
 checkEnd()}
function playerTick(p,dt){
 ageTick(p,dt);
 if(G.wonder&&G.wonder.team===p.id){const w=G.wonder.b;if(w.dead){G.wonder=null;msg('A Maravilha foi destruída!',p.id===ME?'b':'g')}}
 const civ=CIVS[p.civ];
 if(civ.fav==='temple')G.blds.forEach(b=>{if(b.team===p.id&&b.done&&(b.type==='temple'||b.type==='wonder'||b.type==='fortress'))addFavor(p,(b.type==='temple'?.11:.06)*dt)});
 if(p.pas.regen)G.units.forEach(u=>{if(u.team===p.id&&['inf','arc','cav','hero'].includes(u.cls)&&u.hp<u.maxhp&&G.t-u.lastHit>5)u.hp=Math.min(u.maxhp,u.hp+REGEN_RATE*p.pas.regen*dt)});}
function bldTick(b,dt){const B=BT[b.type],p=G.P[b.team];if(!b.done)return;
 if(b.q.length&&b.q[0].k==='age'){const it=b.q[0];if(!p.ageRes||p.ageRes.to!==it.to){b.q.shift();b.qt=0}else b.qt=p.ageRes.t*(AGETIME[it.to]/p.ageRes.dur)}else if(b.q.length){const it=b.q[0];const dur=it.k==='age'?AGETIME[it.to]:it.k==='tech'?TECHS[it.id].time:UT[it.k].time;
  if(it.k!=='age'&&it.k!=='tech'&&UT[it.k].pop&&p.pop+UT[it.k].pop>p.cap){it.blocked=true}else{it.blocked=false;b.qt+=dt*(p.ai?AIP().train:1);if(b.qt>=dur){b.qt=0;b.q.shift();
   if(it.k==='tech'){p.techs.push(it.id);recalcPas(p);if(b.team===ME){msg('Pesquisa concluída: '+TECHS[it.id].n+'.','g');SFX.play('ok')}if(sel.includes(b))renderPanel()}
   else if(it.k!=='age'){const ang=R()*7;const sx=b.x+Math.cos(ang)*(b.s/2+.6),sy=b.y+b.s/2+.6;const u=spawnUnit(it.k,b.team,clamp(sx,0,N-1),clamp(sy,0,N-1));if(u.cls==='boat'){const w=waterNear(b.x,b.y,4);if(w){u.x=w.x;u.y=w.y}u.st='fish'}
    if(b.rally&&u.cls!=='boat'){if(b.rally.res&&u.cls==='vil'&&G.res.includes(b.rally.res)){u.st='gather';u.gres=b.rally.res;u.gk=resKind(b.rally.res);orderMove(u,u.gres.x,u.gres.y,.75)}else{u.st='move';orderMove(u,b.rally.x,b.rally.y,0)}}
    if(b.team===ME&&sel.includes(b))renderPanel()}}}}
 // ataque de torre / centro
 if(B.atk){b.cd-=dt;if(b.cd<=0){const rng=B.rng;let best=null,bd=1e9;for(const u of nearUnits(b.x,b.y,rng+1.5)){if(u.dead||!hostile(b.team,u.team))continue;const d=distTo(u,b);if(d<=rng&&d<bd){bd=d;best=u}}
  if(best){const arrows=1+(b.type==='tc'?b.gar.length*.5:0);for(let k=0;k<Math.min(6,Math.ceil(arrows));k++)G.proj.push({k:'arrow',x:b.x,y:b.y,z:40,tgt:best,dmg:B.atk*(k===0?1:.8),team:b.team,sp:12,from:'bld'});b.cd=B.rate}}}
 if(b.type==='tc'&&b.gar.length)b.gar.forEach(u=>u.hp=Math.min(u.maxhp,u.hp+2*dt))}
function unitTick(u,dt){ccTick(u);const t=UT[u.type],p=G.P[u.team];if(u.hidden)return;
 if(u.tmp&&G.t>u.tmp){u.dead=true;G.fx.push({k:'poof',x:u.x,y:u.y,t:G.t});if(p)p.pop-=t.pop||0;return}
 if(u.poison&&u.poison>G.t){u.hp-=4*dt;if(u.hp<=0){killUnit(u,u.poisonBy);return}}
 if(u.frozen>G.t)return;
 if(u.stun>G.t){u.working=false;return}if(u.cls==='myth'&&mskTick(u,dt))return;
 u.cd-=dt;u.an+=dt;
 if(u.cls==='animal')return animalTick(u,dt);
 if(u.cls==='boat')return boatTick(u,dt);
 if(t.sp==='healaura'&&Math.floor(G.t*2)!==Math.floor((G.t-dt)*2))nearUnits(u.x,u.y,3).forEach(o=>{if(o.team===u.team&&o.hp<o.maxhp&&o!==u){o.hp=Math.min(o.maxhp,o.hp+6);G.parts.push({x:o.x,y:o.y,z:20,vx:0,vy:0,vz:12,life:.8,col:'#9be7a8',sz:3})}});
 switch(u.st){
 case'idle':{if(u.cls!=='vil'&&(u.acqT=(u.acqT||0)-dt)<=0){u.acqT=.18+R()*.07;const e=acquire(u,stat(u,'sight')*.9);if(e){u.st='attack';u.tgt=e;u.auto=true;orderMove(u,e.x,e.y,stat(u,'rng')+entR(e))}}
  else if(u.team===ME&&!u.idleT)u.idleT=G.t;break}
 case'move':{if(arrive(u,dt)){u.st='idle';u.goal=null}break}
 case'attack':{const e=u.tgt;if(!e||e.dead||(e.hp<=0)){u.tgt=null;u.st='idle';if(u.cls!=='vil'){const n=acquire(u,stat(u,'sight'));if(n){u.tgt=n;u.st='attack';orderMove(u,n.x,n.y,stat(u,'rng')+entR(n))}}break}
  const rng=stat(u,'rng'),d=distTo(u,e);
  if(d<=Math.max(.35,rng)+.25){u.path=null;u.dir=e.x-e.y>u.x-u.y?1:-1;if(u.cd<=0){attack(u,e);u.cd=Math.max(u.cd,-.1)+t.rate/atkRateMul(u)}}
  else{if(!u.path||(u.goal&&(!u.goal||hyp(u.goal.x-e.x,u.goal.y-e.y)>1.5)&&!u.needPath))orderMove(u,e.x,e.y,rng+entR(e)*.9);arrive(u,dt);
   if(u.auto&&u.cls!=='vil'&&hyp(e.x-u.x,e.y-u.y)>stat(u,'sight')*1.8){u.st='idle';u.tgt=null;u.auto=false}}break}
 case'hunt':{const e=u.tgt;if(!e||e.dead){const c=G.res.find(r=>r.k==='carcass'&&hyp(r.x-u.x,r.y-u.y)<3);const rs=u.resume;u.resume=null;if(rs&&G.res.includes(rs.r)&&(!c||u.carry&&u.carry.k===rs.k)){u.st='gather';u.gres=rs.r;u.gk=rs.k;orderMove(u,rs.r.x,rs.r.y,.75)}else if(c){u.st='gather';u.gres=c;u.gk='f';orderMove(u,c.x,c.y,.6)}else u.st='idle';break}
  if(distTo(u,e)<=(UT[e.type].small?3.4:2.4)){u.dir=e.x-e.y>u.x-u.y?1:-1;u.path=null;if(u.cd<=0){dmg(e,UT[e.type].small?16:UT[e.type].beh==='flee'||UT[e.type].beh==='herd'||UT[e.type].beh==='zigzag'?8:7,u);u.cd=1.1;G.proj.push({k:'dart',x:u.x,y:u.y,tx:e.x,ty:e.y,z:10,sp:14,dmg:0,team:u.team,fx:1});G.parts.push({x:e.x,y:e.y,z:6,vx:(R()-.5),vy:(R()-.5),vz:10,life:.4,col:'#c33',sz:2})}}else{if(!u.path||u.needPath===false&&(!u.goal||hyp(u.goal.x-e.x,u.goal.y-e.y)>1))orderMove(u,e.x,e.y,1.2);arrive(u,dt)}break}
 case'gather':{const r=u.gres;if(!r||!G.res.includes(r)){const n=findRes(u,u.gk,u.lastResPos||u);if(n){u.gres=n;orderMove(u,n.x,n.y,.75)}else{u.st=u.carry?'toDrop':'idle'}break}
  if(u.carry&&u.carry.k!==u.gk)u.carry=null;
  if(resReach(u,r)){u.path=null;u.gWait=0;u.gRef=null;u.dir=r.x-r.y>u.x-u.y?1:-1;u.working=true;const k=u.gk,amt=Math.min(r.amt,gatherRate(u,k)*dt);r.amt-=amt;u.carry={k,n:(u.carry?u.carry.n:0)+amt};u.lastResPos={x:r.x,y:r.y};
   if(workStrike(u))vfxGather(u,r);
   if(r.amt<=0)removeRes(r);if(u.carry.n>=carryCap(u,10)){u.st='toDrop';u.working=false;u.dropFor='gather'}}
  else{if(!u.path&&!u.needPath)orderMove(u,r.x,r.y,.75);arrive(u,dt);
   // sem se aproximar do recurso por 2,5 s (cercado por prédios/outros recursos/aldeões): troca para outro tile do mesmo tipo
   const dr=hyp(r.x-u.x,r.y-u.y);if(u.gRef!==r||dr<u.gBest-.15){u.gRef=r;u.gBest=dr;u.gWait=0}else if(!u.needPath){u.gWait=(u.gWait||0)+dt;
    if(u.gWait>2.5){u.gWait=0;u.gRef=null;const n=findRes(u,u.gk,r,r);if(n){u.gres=n;orderMove(u,n.x,n.y,.75)}else{u.st=u.carry&&u.carry.n>=1?'toDrop':'idle';u.dropFor='gather';if(u.team===ME&&u.st==='idle')msg('Esse recurso está cercado: não há como chegar até ele.','b')}}}}break}
 case'farm':{const b=u.gb;if(!b||b.dead){u.st='idle';break}if(u.carry&&u.carry.k!=='f')u.carry=null;
  if(hyp(b.x-u.x,b.y-u.y)<1.3){u.path=null;u.working=true;u.carry={k:'f',n:(u.carry?u.carry.n:0)+gatherRate(u,'f')*dt};if(u.carry.n>=carryCap(u,10)){u.st='toDrop';u.dropFor='farm';u.working=false}
   if(workStrike(u))vfxFarm(u,b)}else{if(!u.path&&!u.needPath)orderMove(u,b.x,b.y,.3);arrive(u,dt)}break}
 case'toDrop':{const d=nearestDrop(u);if(!d){u.st='idle';break}if(distTo(u,d)<=.9){deposit(u);if(u.dropFor==='farm'&&u.gb&&!u.gb.dead){u.st='farm';orderMove(u,u.gb.x,u.gb.y,.3)}else if(u.gres&&G.res.includes(u.gres)){u.st='gather';orderMove(u,u.gres.x,u.gres.y,.75)}else{const n=findRes(u,u.gk,u.lastResPos||u);if(n){u.gres=n;u.st='gather';orderMove(u,n.x,n.y,.75)}else u.st='idle'}}
  else{if(!u.path&&!u.needPath||(u.goal&&u.goal.dropId!==d.id)){orderMove(u,d.x,d.y,d.s/2+.2);u.goal.dropId=d.id}arrive(u,dt)}break}
 case'drop':{const d=u.gb;if(!d||d.dead){u.st='idle';break}if(distTo(u,d)<=.9){deposit(u);u.st='idle'}else arrive(u,dt);break}
 case'build':{const b=u.gb;if(!b||b.dead){u.st='idle';break}if(b.done&&b.hp>=b.maxhp){u.st='idle';autoAfterBuild(u,b);break}
  if(distTo(u,b)<=.9){u.path=null;u.working=true;u.dir=b.x-b.y>u.x-u.y?1:-1;
   if(!b.done){const B=BT[b.type];b.prog=Math.min(1,b.prog+dt/(B.time*(p&&p.ai?AIP().build:1)));b.hp=Math.max(b.hp,b.maxhp*b.prog);if(b.prog>=1){b.done=true;b.hp=Math.max(b.hp,b.maxhp*.999);if(b.type==='wonder'&&!G.wonder){G.wonder={team:b.team,t:G.t,b};SFX.play(b.team===ME?'trumpet':'horn');msg(b.team===ME?'🏛 Sua Maravilha está pronta! Defenda-a por 3 minutos para vencer.':'🏛 O inimigo terminou uma Maravilha! Destrua-a em 3 minutos ou perderá.',b.team===ME?'g':'b')}if(B.pop&&p)p.cap=Math.min(POPMAX,p.cap+B.pop);if(b.team===ME)msg(B.n+' construído.');if(sel.includes(b))renderPanel()}}
   else{if(p.w>=.4*dt*10){p.w-=.4*dt*10*.25;b.hp=Math.min(b.maxhp,b.hp+dt*40)}}
   if(workStrike(u))vfxBuild(u,b)}
  else{if(!u.path&&!u.needPath)orderMove(u,b.x,b.y,b.s/2+.2);arrive(u,dt)}break}
 case'pray':{const b=u.gb;if(!b||b.dead){u.st='idle';break}if(distTo(u,b)<=1.6){u.path=null;u.working=true;const civ=CIVS[p.civ].fav;addFavor(p,dt*(civ==='pray'?.075:.04));if(R()<dt*.8)G.parts.push({x:u.x,y:u.y,z:24,vx:0,vy:0,vz:14,life:1.2,col:'#ffe58a',sz:2.5})}else{if(!u.path&&!u.needPath)orderMove(u,b.x,b.y,b.s/2+1.2);arrive(u,dt)}break}
 case'garrison':{const b=u.gb;if(!b||b.dead){u.st='idle';break}if(distTo(u,b)<=.9){u.hidden=true;b.gar.push(u);u.path=null;if(sel.includes(u)){sel=sel.filter(s=>s!==u);renderPanel()}}else arrive(u,dt);break}}
 if(u.st!=='gather'&&u.st!=='farm'&&u.st!=='build'&&u.st!=='pray')u.working=false}
function farmWorker(b){if(b.farmer==null)return null;const f=G.units.find(u=>u.id===b.farmer);if(!f||f.dead||f.gb!==b||!(f.st==='farm'||(f.st==='toDrop'&&f.dropFor==='farm'))){b.farmer=null;return null}return f}
function farmFree(b){return b.done&&!farmWorker(b)}
function autoAfterBuild(u,b){if(BT[b.type].farm&&farmFree(b)){b.farmer=u.id;u.st='farm';u.gb=b;u.dropFor='farm';return}if(b.type==='temple'&&['pray','sacrifice'].includes(CIVS[G.P[u.team].civ].fav)&&u.team!==ME){u.st='pray';u.gb=b;return}
 const near=G.blds.find(o=>o.team===u.team&&(!o.done||o.hp<o.maxhp)&&hyp(o.x-u.x,o.y-u.y)<10);if(near){u.st='build';u.gb=near;return}
 if(BT[b.type].drop){const r=findRes(u,pick(['w','g','f']),u);if(r){u.st='gather';u.gres=r;u.gk=resKind(r);orderMove(u,r.x,r.y,.75)}}}
function deposit(u){if(!u.carry)return;const p=G.P[u.team];const n=Math.floor(u.carry.n);p[u.carry.k]+=n;p.stat[u.carry.k]+=n;if(u.team===ME&&n>0)G.fx.push({k:'txt',x:u.x,y:u.y,t:G.t,txt:'+'+n+' '+RES_I[u.carry.k]});u.carry=null}
function nearestDrop(u){let b=null,bd=1e9;for(const o of G.blds){if(o.team!==u.team||!o.done||!BT[o.type].drop||(BT[o.type].dropK&&u.carry&&!BT[o.type].dropK.includes(u.carry.k)))continue;const d=distTo(u,o);if(d<bd){bd=d;b=o}}return b}
function resReach(u,r){if(r.k==='fish')return hyp(r.x-u.x,r.y-u.y)<=2.2;const tx=Math.floor(r.x),ty=Math.floor(r.y);const dx=Math.max(tx-u.x,0,u.x-(tx+1)),dy=Math.max(ty-u.y,0,u.y-(ty+1));const ax=Math.abs(Math.floor(u.x)-tx),ay=Math.abs(Math.floor(u.y)-ty);return ax<=1&&ay<=1&&hyp(dx,dy)<=.85}
function resOpen(r){if(r.k==='fish'||r.k==='carcass'||r.k==='bush')return true;const tx=Math.floor(r.x),ty=Math.floor(r.y);for(let yy=ty-1;yy<=ty+1;yy++)for(let xx=tx-1;xx<=tx+1;xx++){if((xx!==tx||yy!==ty)&&inMap(xx,yy)&&!G.map.block[yy*N+xx]&&!G.bldAt[yy*N+xx])return true}return false}
function findRes(u,k,from,skip){let best=null,bd=1e9;for(const r of G.res){if(resKind(r)!==k||r===skip||!(r.amt>0))continue;if(!resOpen(r))continue;if(r.k==='fish'&&!r.shore)continue;if(r.k==='carcass'&&k!=='f')continue;const d=hyp(r.x-from.x,r.y-from.y)+hyp(r.x-u.x,r.y-u.y)*.3;const crowd=0;if(d<bd&&d<34){bd=d;best=r}}return best}
function arrive(u,dt){const g=u.goal;if(!g)return true;if(u.needPath)return false;
 let tx,ty;if(u.path&&u.pi<u.path.length){const w=u.path[u.pi];tx=w.x;ty=w.y;if(hyp(tx-u.x,ty-u.y)<.35){u.pi++;return false}}else{tx=g.x;ty=g.y}
 const d=hyp(tx-u.x,ty-u.y),last=!u.path||u.pi>=u.path.length;if(!(d>1e-6)){if(!last)u.pi++;return last}if(last&&hyp(g.x-u.x,g.y-u.y)<=Math.max(.15,g.reach)){u.vx=u.vy=0;return true}
 const sp=stat(u,'spd')*dt;const s=Math.min(d,sp),nx=u.x+(tx-u.x)/d*s,ny=u.y+(ty-u.y)/d*s;
 const UTu=UT[u.type]||{},BK=u.cls==='boat'?G.map.wblock:(UTu.amph&&u.cls==='myth'&&typeof movAB==='function')?movAB():G.map.block;if(UTu.fly||!BK[(ny|0)*N+(nx|0)]||BK[(u.y|0)*N+(u.x|0)]){u.x=nx;u.y=ny}else{if(last&&hyp(g.x-u.x,g.y-u.y)<=g.reach+1.3){u.vx=u.vy=0;return true}if(!u.stuckT||G.t-u.stuckT>1){u.stuckT=G.t;u.needPath=true;G.pq.push(u)}}
 u.dir=(tx-ty)>(u.x-u.y)?1:-1;u.anim+=dt*stat(u,'spd')*4;
 if(last&&d<.05)return true;return false}
function bldPush(u){const r=Math.min(.32,(UT[u.type].r||.25)*(UT[u.type].sc||1));const cx=Math.floor(u.x),cy=Math.floor(u.y);
 for(let yy=cy-1;yy<=cy+1;yy++)for(let xx=cx-1;xx<=cx+1;xx++){if(!inMap(xx,yy))continue;const b=G.bldAt[yy*N+xx];if(!b||BT[b.type].farm||(UT[u.type].fly)||(b.type==='gate'&&!hostile(u.team,b.team)))continue;
  const x0=b.tx-r,x1=b.tx+b.s+r,y0=b.ty-r,y1=b.ty+b.s+r;if(!(u.x>x0&&u.x<x1&&u.y>y0&&u.y<y1))continue;
  const c=[[u.x-x0,x0-.001,u.y],[x1-u.x,x1+.001,u.y],[u.y-y0,u.x,y0-.001],[y1-u.y,u.x,y1+.001]].sort((a,b2)=>a[0]-b2[0]);
  for(const[,nx,ny]of c){if(inMap(nx,ny)&&!G.map.block[Math.floor(ny)*N+Math.floor(nx)]){u.x=nx;u.y=ny;return}}
  const l=landNear(u.x,u.y,4);if(l){u.x=l.x+.5;u.y=l.y+.5}return}}
function separation(dt){for(const u of G.units){if(u.dead||u.hidden||u.cls==='boat')continue;bldPush(u);const r=UT[u.type].r;let px=0,py=0;
 for(const o of nearUnits(u.x,u.y,1.2)){if(o===u)continue;const dx=u.x-o.x,dy=u.y-o.y,d=hyp(dx,dy)||.01,m=r+UT[o.type].r;if(d<m){const f=(m-d)/m;px+=dx/d*f;py+=dy/d*f}}
 if(px||py){const w=u.working?.25:1;const nx=u.x+px*dt*2.2*w,ny=u.y+py*dt*2.2*w;if(inMap(nx,ny)&&!G.map.block[(ny|0)*N+(nx|0)]){u.x=nx;u.y=ny}}}}
function acquire(u,r){let best=null,bd=1e9;for(const o of nearUnits(u.x,u.y,r)){if(o.dead||!hostile(u.team,o.team)||o.hidden)continue;const d=hyp(o.x-u.x,o.y-u.y)-(o.cls==='vil'?-1:0);if(d<bd){bd=d;best=o}}
 if(best)return best;for(const b of G.blds){if(!hostile(u.team,b.team))continue;const d=distTo(u,b);if(d<r*.8&&d<bd){bd=d;best=b}}return best}
function bonusBase(a,d){const ca=a.cls,cd=d.s?'bld':d.cls;let m=1;
 if(ca==='inf'&&cd==='cav')m=2.5;if(ca==='cav'&&cd==='arc')m=2;if(ca==='arc'&&cd==='inf')m=1.5;if(ca==='inf'&&cd==='myth')m=1.2;if(ca==='hero'&&cd==='myth')m=3;if(ca==='myth'&&['inf','arc','cav','vil'].includes(cd))m=1.3;if(ca==='siege')m=.35;if(cd==='siege'&&(ca==='inf'||ca==='cav'||ca==='hero'))m=2;
 if(cd==='bld'){m=ca==='siege'?4:ca==='arc'?.25:ca==='myth'?1.6:ca==='vil'?.4:ca==='hero'?.8:.7}return m}
function attack(u,e){const t=UT[u.type];const a=stat(u,'atk');
 if(t.sp==='petrify'&&R()<.12&&e.cls&&e.cls!=='myth'){e.frozen=G.t+6}
 if(stat(u,'rng')>0){const kind=t.sp==='beam'?'beam':u.type==='cat'?'rock':u.cls==='myth'?(u.type==='troll'?'rock':'bolt2'):u.type==='arc'&&G.P[u.team].civ==='azt'?'dart':'arrow';
  const n=t.sp==='spread'?3:1;for(let k=0;k<n;k++){let tg=e;if(k>0){const o=nearUnits(e.x,e.y,2).filter(o=>hostile(u.team,o.team));if(o.length)tg=pick(o)}G.proj.push({k:kind,x:u.x,y:u.y,z:t.cls==='myth'?30:14,tgt:tg,dmg:a,team:u.team,src:u,sp:kind==='beam'?30:10})}
  sfxAt(kind==='axe'||kind==='dart'?'throw':kind==='beam'?'magicz':kind==='rock'?'throwH':'bow',u.x,u.y,u.team);return}
 hit(u,e,a);vfxMelee(u,e);
 if(t.sp==='area'||t.sp==='knock'||t.sp==='multi'){const os=nearUnits(e.x,e.y,t.sp==='multi'?1.8:1.4).filter(o=>o!==e&&hostile(u.team,o.team));os.slice(0,t.sp==='multi'?2:5).forEach(o=>{hit(u,o,a*(t.sp==='multi'?.8:.55));if(t.sp==='knock')applyKnock(o,u.x,u.y,.9)});
  G.fx.push({k:'shock',x:e.x,y:e.y,t:G.t,col:t.head==='fire'?'#ff7a2a':'#e9dcc0'})}
 if(t.sp==='freeze'&&e.cls&&R()<.3)e.frozen=G.t+3;if(t.sp==='petrify'&&e.cls&&e.cls!=='myth'&&R()<.12){e.frozen=G.t+6;G.fx.push({k:'freeze',x:e.x,y:e.y,t:G.t})}
 if(t.sp==='poison'&&e.cls){e.poison=G.t+5;e.poisonBy=u.team}
 if(t.sp==='crit'&&R()<.25)hit(u,e,a)}
function hit(u,e,a){const m=bonus(u,e);let arm=e.s?0:stat(e,'arm');if(arm&&e.cls==='myth'&&MSK[e.type]&&(MSK[e.type].role==='impacto'||MSK[e.type].role==='area')&&UT[u.type]&&UT[u.type].rng>0)arm*=.5;const dv=Math.max(1,a*m*dmgMult(u,e)-arm);dmg(e,dv,u);if(u.lsT>G.t&&u.hp>0)u.hp=Math.min(u.maxhp,u.hp+dv*(u.lsF||.35))}
function dmg(e,v,src){if(e.dead)return;if(!isFinite(v)||v<0)v=0;if(e.cls&&!e.s)v=mskTake(e,v,src);e.hp-=v;if(e.cls)e.lastHit=G.t;const team=src&&src.team!==undefined?src.team:src;
 if(src&&src.team!==undefined&&G.P[src.team]&&CIVS[G.P[src.team].civ].fav==='combat'&&e.team!==2)addFavor(G.P[src.team],v*.012*(src.cls==='hero'?2:1));
 for(let k=0;k<(v>20?2:1);k++)G.parts.push({x:e.x,y:e.y,z:e.s?20:8,vx:(R()-.5)*2,vy:(R()-.5)*2,vz:10+R()*15,life:.4,col:e.s?'#a89a8a':'#d33',sz:2});
 if(e.s){if(e.hp<=0){if(e.team===ME)msg(BT[e.type].n+' destruído!','b');vfxCollapse(e);removeBld(e)}return}
 if(e.cls==='animal'&&e.hp>0)animalHurt(e,src);
 if(e.hp<=0)killUnit(e,src&&src.team!==undefined?src.team:undefined);
 else if(src&&src.cls==='animal'&&isPl(e.team))retaliate(e,src);
 else if(e.cls!=='vil'&&e.st==='idle'&&src&&src.team!==undefined&&hostile(e.team,src.team)&&!src.s){e.st='attack';e.tgt=src;e.auto=true;orderMove(e,src.x,src.y,stat(e,'rng')+.4)}
 else if(e.cls==='vil'&&e.team!==ME&&src&&!src.s&&hostile(e.team,src.team)&&e.st!=='garrison'){/* IA: aldeões fogem para o centro */const tc=G.blds.find(b=>b.team===e.team&&b.type==='tc');if(tc&&R()<.3){e.st='garrison';e.gb=tc;orderMove(e,tc.x,tc.y,tc.s/2)}}}
/* ===== IA dos animais ===== */
function aPassT(type,x,y){if(!inMap(x,y))return false;const i=(y|0)*N+(x|0);const b=G.bldAt[i];if(b&&!BT[b.type].farm)return false;const t=G.map.tile[i];if(UT[type].amph)return t!==6&&!(G.map.block[i]&&t!==4);return !G.map.block[i]}
function aFreeT(type,x,y){const r=UT[type].r*.85+.08;return aPassT(type,x,y)&&aPassT(type,x+r,y)&&aPassT(type,x-r,y)&&aPassT(type,x,y+r)&&aPassT(type,x,y-r)}
function aPass(u,x,y){return aFreeT(u.type,x,y)}
function spotOK(type,x,y,self,loose){if(!aFreeT(type,x,y))return false;const T=UT[type],t=tileAt(x,y);
 if(!T.amph&&(t===4||t===9))return false;
 if(type==='croc'&&!(((t===4||t===9)&&nearLand(x|0,y|0))||((t===3||t===8)&&nearWater(x,y,1.2))))return false;
 if(type==='hippo'&&!(t===4||t===9||nearWater(x,y,1)))return false;
 const rs=G.resAt[(y|0)*N+(x|0)];if(rs&&rs.k!=='carcass')return false;
 if(!loose)for(const o of G.units){if(o===self||o.dead||o.cls!=='animal')continue;const dx=o.x-x,dy=o.y-y,m=T.r+UT[o.type].r;if(dx*dx+dy*dy<m*m)return false}
 return true}
function animalSpot(type,x,y,self,loose){if(spotOK(type,x,y,self,loose))return{x,y};const fx=Math.floor(x),fy=Math.floor(y);
 for(let r=1;r<=8;r++){const c=[];for(let yy=fy-r;yy<=fy+r;yy++)for(let xx=fx-r;xx<=fx+r;xx++){if(Math.max(Math.abs(xx-fx),Math.abs(yy-fy))!==r)continue;c.push({x:xx+.5,y:yy+.5})}c.sort((a,b)=>hyp(a.x-x,a.y-y)-hyp(b.x-x,b.y-y));for(const p of c)if(spotOK(type,p.x,p.y,self,loose))return p}return null}
function validateWildlife(){G.units=G.units.filter(u=>{if(u.cls!=='animal')return true;const p=animalSpot(u.type,u.x,u.y,u);if(!p)return false;u.x=p.x;u.y=p.y;u.home={x:p.x,y:p.y};return true});
 G.res=G.res.filter(r=>{if(r.k==='fish'&&tileAt(r.x,r.y)!==4){if(G.resAt[(r.y|0)*N+(r.x|0)]===r)G.resAt[(r.y|0)*N+(r.x|0)]=null;return false}return true})}
function unstickOld(u){const st=u.ast||'graze';
 if(st==='attack'){u.ast='return';u.tgt=null}
 else if(st==='return'){if(u.stk<1.6)return;u.home={x:u.x,y:u.y};u.ast='graze';u.calm=G.t+3;u.wg=null}
 else if(st==='flee'){for(let k=0;k<10;k++){const a=R()*6.283;if(aFreeT(u.type,u.x+Math.cos(a)*1.6,u.y+Math.sin(a)*1.6)){u.fx=u.x-Math.cos(a)*3;u.fy=u.y-Math.sin(a)*3;break}}}
 else u.wg=null;u.stk=0;u.lastO=0}
const AOFS=[0,.5,-.5,1,-1,1.5,-1.5,2.1,-2.1];
function aMove(u,tx,ty,sp,dt){u.tried=true;const dx=tx-u.x,dy=ty-u.y,d=hyp(dx,dy);if(d<.06)return 1;const want=Math.atan2(dy,dx);if(u.hd===undefined||!(u.cur>.05))u.hd=want;let df=want-u.hd;while(df>Math.PI)df-=6.2832;while(df<-Math.PI)df+=6.2832;const tr=(u.type==='rabbit'?11:u.type==='croc'||u.type==='hippo'||u.type==='camel'?3.4:6.5)*dt;if(Math.abs(df)>2.4&&d<1.2)u.hd=want;else u.hd+=Math.max(-tr,Math.min(tr,df));const c0=u.cur>.05?u.cur:sp*.35;u.cur=c0+(sp-c0)*Math.min(1,dt*(sp>c0?3.2:6));const s=Math.min(d,u.cur*dt),a=Math.abs(df)<.3?want:u.hd;
 const lo=u.lastO||0;for(let q=-1;q<AOFS.length;q++){const o=q<0?lo:AOFS[q];if(q>=0&&o===lo)continue;const cx=Math.cos(a+o),cy=Math.sin(a+o),nx=u.x+cx*s,ny=u.y+cy*s;if(aPass(u,nx,ny)){u.x=nx;u.y=ny;u.lastO=Math.abs(o)<.01?0:o;if(Math.abs(cx-cy)>.3){const nd=cx-cy>0?1:-1;if(nd!==u.dir){u.dirC=(u.dirC||0)+dt;if(u.dirC>.12||!u.dir){u.dir=nd;u.dirC=0}}else u.dirC=0}u.anim+=dt*u.cur*4;u.moving=true;return d<=s+.01?1:0}}u.lastO=0;return-1}
function startAtk(u,e){if(!e||e.cls==='boat')return;const t=UT[u.type];u.ast='attack';u.tgt=e;u.atkT=G.t;if(e.team===ME&&(!G.animalWarn||G.t-G.animalWarn>25)){G.animalWarn=G.t;msg('⚠ '+t.n+' atacou suas unidades!','b')}}
function animalHurtOld(e,src){const t=UT[e.type];const sx=src&&src.x!==undefined?src.x:e.x+R()-.5,sy=src&&src.y!==undefined?src.y:e.y+R()-.5;
 if(['flee','zigzag','herd'].includes(t.beh)){const fl=o=>{o.ast='flee';o.fx=sx;o.fy=sy;o.fleeT=G.t+(t.beh==='herd'?2.6:t.beh==='zigzag'?3:2.2)};fl(e);if(t.beh==='herd')nearUnits(e.x,e.y,6).forEach(o=>{if(o.type===e.type&&!o.dead&&o!==e)fl(o)});return}
 const real=src&&src.x!==undefined&&src.team!==undefined&&isPl(src.team)&&!src.s&&!src.dead;
 if(real&&e.ast!=='attack')startAtk(e,src);
 if(real&&e.type==='wolf')nearUnits(e.x,e.y,6).forEach(o=>{if(o.type==='wolf'&&!o.dead&&o.ast!=='attack')startAtk(o,src)})}
function retaliate(e,src){if(e.hidden||e.dead)return;if(e.cls==='vil'){if(['hunt','garrison','build'].includes(e.st)&&e.st!=='build')return;if(e.st==='gather'&&e.gres&&e.gres.k!=='carcass')e.resume={r:e.gres,k:e.gk};e.st='hunt';e.tgt=src;e.gres=null;orderMove(e,src.x,src.y,1.2)}
 else if(e.cls==='boat'){const d=G.blds.find(b=>b.team===e.team&&b.type==='dock'&&b.done);if(d&&e.st!=='fdrop'){e.st='fdrop';orderMove(e,d.x,d.y,d.s/2+1.3)}}
 else if(e.st==='idle'||(e.st==='move'&&e.auto)||e.st==='gather'){e.st='attack';e.tgt=src;e.auto=true;orderMove(e,src.x,src.y,stat(e,'rng')+.4)}}
function animalTick(u,dt){u.tried=false;u.chkT=(u.chkT||0)-dt;if(u.chkT<=0){u.chkT=.5;if(!aFreeT(u.type,u.x,u.y)){const p=animalSpot(u.type,u.x,u.y,u,true);if(p){u.x=p.x;u.y=p.y}}}
 animalTick0(u,dt);if(!u.moving)u.cur=(u.cur||0)*Math.pow(.02,dt);if(u.tried&&!u.moving){u.stk=(u.stk||0)+dt;if(u.stk>.5)unstick(u)}else if(u.moving)u.stk=0}
function animalTick0Old(u,dt){const t=UT[u.type];u.moving=false;if(!u.home)u.home={x:u.x,y:u.y};u.cd-=dt;
 if((t.beh==='aggro'||t.beh==='ambush')&&u.ast!=='attack'&&u.ast!=='return'&&!(u.calm>G.t)){u.scanT=(u.scanT||0)-dt;if(u.scanT<=0){u.scanT=.35;
  const e=nearUnits(u.x,u.y,t.ar).find(o=>isPl(o.team)&&!o.dead&&!o.hidden&&(t.beh!=='ambush'||hyp(o.x-u.home.x,o.y-u.home.y)<t.leash+1.5));if(e)startAtk(u,e)}}
 switch(u.ast||'graze'){
 case'flee':{if(G.t>u.fleeT){u.ast='graze';u.home={x:u.x,y:u.y};u.wg=null;break}
  let ax=u.x-u.fx,ay=u.y-u.fy;const d=hyp(ax,ay)||1;ax/=d;ay/=d;
  if(t.beh==='zigzag'){const z=Math.sin(G.t*7+u.id)*1.3,c=Math.cos(z),s=Math.sin(z);const nx=ax*c-ay*s;ay=ax*s+ay*c;ax=nx}
  if(aMove(u,u.x+ax*2,u.y+ay*2,t.fs,dt)<0){u.fx=u.x-ay;u.fy=u.y+ax}break}
 case'attack':{const e=u.tgt,hd=hyp(u.x-u.home.x,u.y-u.home.y);
  if(!e||e.dead||e.hidden||hd>t.leash||G.t-u.atkT>(t.chase||10)){u.ast='return';u.tgt=null;break}
  const d=hyp(e.x-u.x,e.y-u.y)-UT[e.type].r-t.r;
  if(d<=.3){u.dir=e.x-e.y>u.x-u.y?1:-1;if(u.cd<=0){u.cd=t.rate;u.bite=G.t;dmg(e,t.atk,u);sfxAt('hit',u.x,u.y,2);for(let k=0;k<3;k++)G.parts.push({x:e.x,y:e.y,z:6,vx:(R()-.5)*2,vy:(R()-.5)*2,vz:10,life:.4,col:'#c33',sz:2})}}
  else{const sp=t.beh==='ambush'&&G.t-u.atkT<1.6?t.fs:t.fs*(t.beh==='ambush'?.6:.85);aMove(u,e.x,e.y,sp,dt)}break}
 case'return':{const r=aMove(u,u.home.x,u.home.y,t.fs*.6,dt);if(r===1||hyp(u.x-u.home.x,u.y-u.home.y)<.5||r<0&&hyp(u.x-u.home.x,u.y-u.home.y)<1.5){u.ast='graze';u.calm=G.t+(t.beh==='ambush'?3:4);u.wg=null}break}
 default:{
  if(t.beh==='ambush'){if(!u.wg&&R()<dt*.07){const a=R()*7,r=R()*1.4,nx=u.home.x+Math.cos(a)*r,ny=u.home.y+Math.sin(a)*r;if(aPass(u,nx,ny)&&nearWater(nx,ny,1))u.wg={x:nx,y:ny}}
   if(u.wg&&aMove(u,u.wg.x,u.wg.y,t.spd*.35,dt)!==0)u.wg=null;break}
  if(!u.wg){if(R()<dt*(u.type==='rabbit'?.6:.3)){const a=R()*7,r=.5+R()*(t.amph?1.8:3.5),nx=u.home.x+Math.cos(a)*r,ny=u.home.y+Math.sin(a)*r;if(aPass(u,nx,ny)&&(!t.amph||nearWater(nx,ny,1.2)))u.wg={x:nx,y:ny}}}
  else if(aMove(u,u.wg.x,u.wg.y,t.spd*(u.type==='rabbit'?1.6:.7),dt)!==0)u.wg=null}}}
function resTick(dt){for(let k=G.res.length-1;k>=0;k--){const r=G.res[k];if(r.k==='carcass'){r.amt-=dt/3;if(r.amt<=0)removeRes(r)}}}

/* ===== barcos de pesca ===== */
function nearestDock(u){let b=null,bd=1e9;for(const o of G.blds){if(o.team!==u.team||!o.done||o.type!=='dock')continue;const d=hyp(o.x-u.x,o.y-u.y);if(d<bd){bd=d;b=o}}return b}
function findFish(u,from){let best=null,bd=1e9;for(const r of G.res){if(r.k!=='fish')continue;const d=hyp(r.x-from.x,r.y-from.y)+hyp(r.x-u.x,r.y-u.y)*.3;if(d<bd&&d<40){bd=d;best=r}}return best}
function boatTick(u,dt){u.working=false;
 if(u.st==='fish'){let r=u.gres;if(!r||!G.res.includes(r)){r=u.gres=findFish(u,u.lastResPos||u);if(!r){u.st=u.carry?'fdrop':'idle';return}orderMove(u,r.x,r.y,.9)}
  if(hyp(r.x-u.x,r.y-u.y)<=1.5){u.path=null;u.working=true;u.dir=r.x-r.y>u.x-u.y?1:-1;const amt=Math.min(r.amt,boatRate(u)*dt);r.amt-=amt;u.carry={k:'f',n:(u.carry&&u.carry.k==='f'?u.carry.n:0)+amt};u.lastResPos={x:r.x,y:r.y};if(R()<dt*.75)vfxFish(u,r);
   if(r.amt<=0)removeRes(r);if(u.carry.n>=carryCap(u,20)){u.st='fdrop';const d=nearestDock(u);if(d)orderMove(u,d.x,d.y,d.s/2+1.3)}}
  else{if(!u.path&&!u.needPath)orderMove(u,r.x,r.y,.9);arrive(u,dt)}}
 else if(u.st==='fdrop'){const d=nearestDock(u);if(!d){u.st='idle';return}if(distTo(u,d)<=1.7){deposit(u);u.st='fish';if(u.gres&&G.res.includes(u.gres))orderMove(u,u.gres.x,u.gres.y,.9)}else{if(!u.path&&!u.needPath)orderMove(u,d.x,d.y,d.s/2+1.3);arrive(u,dt)}}
 else if(u.st==='move'){if(arrive(u,dt)){u.st='idle';u.goal=null}}
 else if(u.st==='idle'&&u.team===ME&&!u.idleT)u.idleT=G.t}
function projTick(dt){for(const p of G.proj){const t=p.tgt;if(t&&!t.dead){p.tx=t.x;p.ty=t.y}const dx=p.tx-p.x,dy=p.ty-p.y,d=hyp(dx,dy);const s=p.sp*dt;
 if(d<=s||!isFinite(d)){p.done=true;if(p.msk){try{p.msk(p)}catch(e){}continue}vfxProjHit(p,t);if(t&&!t.dead){if(p.from==='bld')dmg(t,Math.max(1,p.dmg-(t.s?0:stat(t,'arm'))*.5),{team:p.team,s:1});else if(p.src)hit(p.src.dead?{cls:'arc',type:'arc',team:p.team}:p.src,t,p.dmg);else dmg(t,p.dmg,{team:p.team})}continue}
 p.x+=dx/d*s;p.y+=dy/d*s;projArc(p,d-s)}
 G.proj=G.proj.filter(p=>!p.done)}
function fxTick(dt){vfxTick(dt);mskFieldTick(dt);for(const q of G.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.vz-=40*dt;if(q.z<0){q.z=0;q.vz*=-.3;q.vx*=.6;q.vy*=.6}q.life-=dt}G.parts=G.parts.filter(q=>q.life>0);if(G.parts.length>140)G.parts.splice(0,G.parts.length-140);if(G.parts.length>700)G.parts.splice(0,G.parts.length-700);
 for(const f of G.fx){if(f.k==='meteor'&&!f.hit&&G.t-f.t>=f.delay){f.hit=1;areaDmg(f.team,f.x,f.y,1.5,140,.6);SFX.play('boom',.8);for(let k=0;k<14;k++)G.parts.push({x:f.x,y:f.y,z:2,vx:(R()-.5)*4,vy:(R()-.5)*4,vz:20+R()*30,life:1,col:k%2?'#ff7a2a':'#ffd24a',sz:3});G.shake=.4}
  if(f.k==='quake'&&G.t-f.t<8){if(Math.floor(G.t*2)!==Math.floor((G.t-dt)*2)){G.blds.filter(b=>hostile(f.team,b.team)&&hyp(b.x-f.x,b.y-f.y)<4.5).forEach(b=>dmg(b,70*(f.m||1),{team:f.team,s:1}));nearUnits(f.x,f.y,4).filter(o=>hostile(f.team,o.team)).forEach(o=>dmg(o,6,{team:f.team}));G.shake=.3}}
  if(f.k==='healr'&&G.t-f.t<10)nearUnits(f.x,f.y,4.2).forEach(o=>{if(o.team===f.team)o.hp=Math.min(o.maxhp,o.hp+30*(f.m||1)*dt)});
  if(f.k==='storm'&&f.n>0&&G.t-f.last>.35){f.last=G.t;f.n--;const tg=pick(nearUnits(f.x,f.y,5).filter(o=>hostile(f.team,o.team)));const bx=tg?tg.x:f.x+(R()-.5)*8,by=tg?tg.y:f.y+(R()-.5)*8;G.fx.push({k:'bolt',x:bx,y:by,t:G.t});SFX.play('thunder',.55);if(tg)dmg(tg,110,{team:f.team});G.shake=.2}}
 G.fx=G.fx.filter(f=>G.t-f.t<(f.k==='quake'?8.5:f.k==='healr'?10:f.k==='storm'?5:f.k==='freeze'?2:f.k==='txt'?1.4:f.k==='meteor'?f.delay+1:f.k==='mark'?.6:1.2));if(G.shake>0)G.shake-=dt}
function areaDmg(team,x,y,r,v,bm){nearUnits(x,y,r).forEach(o=>{if(hostile(team,o.team))dmg(o,v,{team})});G.blds.forEach(b=>{if(hostile(team,b.team)&&hyp(b.x-x,b.y-y)<r+b.s/2)dmg(b,v*bm,{team,s:1})})}

/* ======================= poderes ======================= */
function doEffect(p,k,x,y,m,label,sum){const team=p.id;
 SFX.play(['bolt','storm'].includes(k)?'thunder':['meteor','quake'].includes(k)?'boom':'magic',m<1?.7:1);
 switch(k){
 case'bolt':{G.fx.push({k:'bolt',x,y,t:G.t,big:m>=1?1:0});const os=nearUnits(x,y,1.6).filter(o=>hostile(team,o.team));os.forEach((o,i)=>dmg(o,(i===0?650:160)*m,{team}));const b=G.bldAt[clamp(y|0,0,N-1)*N+clamp(x|0,0,N-1)];if(b&&hostile(team,b.team))dmg(b,500*m,{team,s:1});G.shake=.6*m;break}
 case'meteor':for(let k2=0;k2<Math.round(8*m);k2++)G.fx.push({k:'meteor',x:x+(R()-.5)*5,y:y+(R()-.5)*5,t:G.t,delay:.4+k2*.35,team});break;
 case'heal':G.fx.push({k:'healr',x,y,t:G.t,team,m});break;
 case'bounty':p.g+=Math.round(300*m);break;
 case'banquet':p.f+=Math.round(500*m);break;
 case'storm':G.fx.push({k:'storm',x,y,t:G.t,team,n:Math.round(12*m),last:0});break;
 case'prosper':p.buffs.prosper=G.t+60*m;break;
 case'summon':{const kind=sum||'einherjar',n=Math.max(2,Math.round((kind==='serpente'?7:kind==='einherjar'?4:6)*m));for(let k2=0;k2<n;k2++){const u=spawnUnit(kind,team,x+(R()-.5)*2,y+(R()-.5)*2,{tmp:45});G.fx.push({k:'poof',x:u.x,y:u.y,t:G.t})}break}
 case'quake':G.fx.push({k:'quake',x,y,t:G.t,team,m});break;
 case'freeze':G.fx.push({k:'freeze',x,y,t:G.t});nearUnits(x,y,4).forEach(o=>{if(hostile(team,o.team))o.frozen=G.t+12*m});break;
 case'armor':G.fx.push({k:'armorfx',x,y,t:G.t});nearUnits(x,y,6).forEach(o=>{if(o.team===team)o.buffA=G.t+45*m});break;
 case'wind':G.fx.push({k:'wind',x,y,t:G.t});nearUnits(x,y,4.5).forEach(o=>{if(!hostile(team,o.team))return;const dx=o.x-x,dy=o.y-y,d=hyp(dx,dy)||1;for(let s=0;s<6;s++){const nx=o.x+dx/d*.5*m,ny=o.y+dy/d*.5*m;if(inMap(nx,ny)&&!G.map.block[(ny|0)*N+(nx|0)]){o.x=nx;o.y=ny}}dmg(o,60*m,{team})});break;
 case'rain':p.buffs.rain=G.t+90*m;G.units.forEach(o=>{if(o.team===team)o.hp=Math.min(o.maxhp,o.hp+o.maxhp*.3*m)});G.raining=G.t+12;break;
 case'curse':G.fx.push({k:'curse',x,y,t:G.t});nearUnits(x,y,5).forEach(o=>{if(hostile(team,o.team))o.curse=G.t+30*m});break}
 if(team===ME)msg((m<1?'Habilidade: ':'')+label+'!','g');else msg('O inimigo usou '+label+'!','b')}
function castPower(p,idx,x,y){const pw=p.powers[idx];if(!pw||pw.used)return false;pw.used=true;const g=GODS[pw.god];doEffect(p,pw.k,x,y,1,g.pn,g.sum);if(p.id===ME)renderPowers();return true}
function abilities(p){return(GODS[p.major].abil||[]).map((a,i)=>({a,i,unlocked:a.lv<=p.wl,ready:!p.acd[i]||p.acd[i]<=G.t}))}
function castAbility(p,i,x,y){const a=GODS[p.major].abil[i];if(!a||!a.act||a.lv>p.wl)return false;if(p.acd[i]&&p.acd[i]>G.t)return false;p.acd[i]=G.t+a.cd;doEffect(p,a.act,x,y,.5,a.n,GODS[p.major].sum||'einherjar');if(p.id===ME)renderPowers();return true}

/* ======================= névoa ======================= */
function updateFog(force){const v=G.vis;for(let i=0;i<v.length;i++)if(v[i]===2)v[i]=1;
 const mark=(x,y,r)=>{const r2=r*r;for(let yy=Math.max(0,Math.floor(y-r));yy<=Math.min(N-1,Math.ceil(y+r));yy++)for(let xx=Math.max(0,Math.floor(x-r));xx<=Math.min(N-1,Math.ceil(x+r));xx++){if((xx+.5-x)**2+(yy+.5-y)**2<=r2){v[yy*N+xx]=2;G.exp[yy*N+xx]=1}}};
 for(const u of G.units)if(u.team===ME&&!u.dead&&!u.hidden)mark(u.x,u.y,sightOf(u));
 for(const b of G.blds)if(b.team===ME)mark(b.x,b.y,BT[b.type].sight+b.s/2);
 if(G.reveal&&G.reveal.t>G.t)mark(G.reveal.x,G.reveal.y,12);
 if(G.over)for(let i=0;i<v.length;i++){v[i]=2;G.exp[i]=1}
 if(!FOG){FOG=document.createElement('canvas');FOG.width=N;FOG.height=N;FOGD=FOG.getContext('2d').createImageData(N,N)}
 const d=FOGD.data;if(!FOGA||FOGA.length!==N*N)FOGA=new Float32Array(N*N);for(let i=0;i<N*N;i++)FOGA[i]=v[i]===2?0:G.exp[i]?132:255;blurMask(FOGA,2);
 for(let i=0;i<N*N;i++){const a=v[i]===2?Math.min(FOGA[i],70):FOGA[i];d[i*4]=10;d[i*4+1]=8;d[i*4+2]=14;d[i*4+3]=a}FOG.getContext('2d').putImageData(FOGD,0,0)}
let FOGA=null;
let FOG=null,FOGD=null;


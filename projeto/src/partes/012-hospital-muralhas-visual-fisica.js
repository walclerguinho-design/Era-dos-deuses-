// ================= Hospital (Era 2), Muralhas de Pedra e Portões (Era 4) =================
Object.assign(BT,{
 hospital:{n:'Hospital',s:2,hp:1100,cost:{w:150,p:100,g:60},time:30,sight:6,ic:'⚕',age:2,heal:1,d:'Cura as tropas aliadas feridas ao redor a cada 2,5 s e pode internar feridos para cura rápida.'},
 wall:{n:'Muralha de Pedra',s:1,hp:900,cost:{p:24,w:6},time:7,sight:3,ic:'🧱',age:4,wall:1,d:'Toque no início e no fim do trecho para erguer a muralha. Muito resistente; só cerco e criaturas de impacto a derrubam rápido.'},
 gate:{n:'Portão',s:1,hp:1300,cost:{p:60,w:30,g:10},time:14,sight:4,ic:'🚪',age:4,wall:1,gate:1,d:'Trecho de muralha que deixa passar suas tropas e bloqueia os inimigos.'}});
Object.assign(TECHS,{medicina:{n:'Medicina de Campanha',age:3,cost:{f:220,g:160},time:36,eff:{hospN:1,hospHeal:1.5},ic:'⚕'},
 cantaria:{n:'Cantaria Reforçada',age:4,cost:{p:300,w:150},time:42,eff:{wallHp:1.3},ic:'🧱'}});
BUILD_LIST.splice(BUILD_LIST.indexOf('market')+1,0,'hospital');BUILD_LIST.splice(BUILD_LIST.indexOf('siegews')+1,0,'wall','gate');
Object.assign(MODDEF,{hospN:{who:'Hospitais atendem',what:'tropa(s) por pulso',mode:'add'},hospHeal:{who:'Cura dos hospitais',what:'',mode:'pct'},wallHp:{who:'Muralhas e portões',what:'de vida',mode:'pct'}});
MOD_ADD.hospN=1;AUD_ADD.hospN=1;
// ---------- hospital ----------
const HOSP_R=6,HOSP_T=2.5,HOSP_CAP=6;
function hospN(p){return 3+(p.age>=4?1:0)+(p.age>=6?1:0)+Math.round(pas(p,'hospN',0))}
function hospAmt(p){return 20*pas(p,'hospHeal',1)}
const HEALC={inf:1,arc:1,cav:1,hero:1,vil:1,myth:1,scout:1};
function canHeal(u){return!u.dead&&HEALC[u.cls]&&u.hp<u.maxhp-.5}
function hospRelease(b,u){u.hidden=false;const k=b.gar.indexOf(u);if(k>=0)b.gar.splice(k,1);const a=G.t*1.7+u.id;u.x=b.x+Math.cos(a)*(b.s/2+.6);u.y=b.y+b.s/2+.6;u.st='idle';u.goal=null;u.path=null}
function hospitalTick(){if(!G||G.t-(G.hospT||0)<HOSP_T)return;G.hospT=G.t;
 for(const b of G.blds){if(b.type!=='hospital'||!b.done||b.dead)continue;const p=G.P[b.team];if(!p)continue;const amt=hospAmt(p);let n=hospN(p),healed=0;
  for(const u of b.gar.slice()){u.hp=Math.min(u.maxhp,u.hp+amt*3);u.healFx=G.t;if(u.hp>=u.maxhp-.5)hospRelease(b,u)}
  const L=nearUnits(b.x,b.y,HOSP_R).filter(u=>u.team===b.team&&!u.hidden&&canHeal(u)).sort((a,c)=>a.hp/a.maxhp-c.hp/c.maxhp);
  for(const u of L){if(n<=0)break;u.hp=Math.min(u.maxhp,u.hp+(u.cls==='myth'?amt*.5:amt));u.healFx=G.t;n--;healed++}
  if(healed||b.gar.length){b.pulseT=G.t;if(b.team===ME&&G.vis[(b.y|0)*N+(b.x|0)]===2)sfxAt('magicz',b.x,b.y,b.team)}}}
function hospOf(team,x,y){let best=null,bd=1e9;for(const b of G.blds)if(b.type==='hospital'&&b.team===team&&b.done&&!b.dead&&b.gar.length<HOSP_CAP){const d=hyp(b.x-x,b.y-y);if(d<bd){bd=d;best=b}}return best}
function sendToHospital(list,b){let n=0;for(const u of list){if(u.dead||u.hidden||!canHeal(u)||u.cls==='vil')continue;const h=b||hospOf(u.team,u.x,u.y);if(!h||h.gar.length+n>=HOSP_CAP)continue;
 u.prevSt=null;u.guard=null;u.amove=null;u.st='garrison';u.gb=h;u.tgt=null;orderMove(u,h.x,h.y,h.s/2);n++}return n}
// ---------- muralhas: conexões, portões e brechas ----------
function isWallAt(x,y,team){if(!inMap(x,y))return false;const b=G.bldAt[y*N+x];return!!(b&&BT[b.type].wall&&b.team===team&&!b.dead)}
function wallMask(b){return(isWallAt(b.tx+1,b.ty,b.team)?1:0)|(isWallAt(b.tx,b.ty+1,b.team)?2:0)|(isWallAt(b.tx-1,b.ty,b.team)?4:0)|(isWallAt(b.tx,b.ty-1,b.team)?8:0)}
function gateOpen(b){if(b.type!=='gate')return false;for(const u of nearUnits(b.x,b.y,1.6))if(!u.dead&&!u.hidden&&u.team===b.team)return true;return false}
const placeBldWall=placeBld;
placeBld=function(type,team,tx,ty,done){const o=placeBldWall(type,team,tx,ty,done);if(type==='gate')G.map.block[ty*N+tx]=0;return o};
const WSTY={greg:{C:['#ece6d8','#d2c8b4','#a89e88'],h:24,cap:'merl'},egito:{C:['#ecd4a4','#d4b680','#aa8a58'],h:24,cap:'band',band:'#2a5ab8'},nord:{C:['#a8a49c','#86827a','#5e5a52'],h:13,cap:'stake'},
 azt:{C:['#d8ccb4','#bcae94','#8e8068'],h:24,cap:'step',band:'#2f9e6a'},jap:{C:['#b4b0a6','#96928a','#706c64'],h:14,cap:'jap'},hin:{C:['#e08460','#c0603e','#8e3e24'],h:26,cap:'round'}};
function wallDraw(x,P,civ,mask,tc,gate,open){const S=WSTY[civ]||WSTY.greg,t=.2,H=S.h;
 const seg=(u0,u1,v0,v1)=>{if(S.cap==='jap'){gBox(x,P,u0-(u0<0?.06:0),u1+(u1>0?.06:0),v0-(v0<0?.08:0),v1+(v1>0?.08:0),0,H,S.C,'stone');gBox(x,P,u0,u1,v0,v1,H,H+12,JPK.pl,'plaster');gBox(x,P,u0-.03,u1+.03,v0-.05,v1+.05,H+12,H+15,['#4a5664','#36404a','#222a32'],null);return}
  gBox(x,P,u0,u1,v0,v1,0,H,S.C,'stone');
  if(S.cap==='merl'||S.cap==='step'||S.cap==='round')gMerlons(x,P,u0,u1,v0,v1,H,S.cap==='round'?5:4,S.C);
  if(S.band){x.strokeStyle=S.band;x.lineWidth=1.6;x.beginPath();x.moveTo(...P(u0,v1,H-4));x.lineTo(...P(u1,v1,H-4));x.lineTo(...P(u1,v0,H-4));x.stroke()}
  if(S.cap==='stake'){const n=Math.max(2,Math.round(Math.max(u1-u0,v1-v0)*8));for(let i=0;i<=n;i++){const k=i/n,u=u0+(u1-u0)*k,v=v0+(v1-v0)*k,p=P(u,v,H);x.fillStyle=i%2?'#7a5232':'#8e6440';x.fillRect(p[0]-1.6,p[1]-12,3.2,12);pth(x,[[p[0]-1.6,p[1]-12],[p[0],p[1]-16],[p[0]+1.6,p[1]-12]]);fst(x,'#6a4428',.4)}}};
 if(mask&8)seg(-t,t,-.5,0);if(mask&4)seg(-.5,0,-t,t);
 const straight=mask===5||mask===10,tower=!straight&&!gate,th=tower?H+(S.cap==='jap'?14:10):H;
 if(gate){const alongU=(mask&5)||!(mask&10);const pl=alongU?[[-.5,-.28],[.28,.5]]:[[-.5,-.28],[.28,.5]];
  for(const[a,c]of pl){if(alongU)gBox(x,P,a,c,-t-.04,t+.04,0,H+8,S.C,'stone');else gBox(x,P,-t-.04,t+.04,a,c,0,H+8,S.C,'stone')}
  if(alongU){gBox(x,P,-.28,.28,-t,t,H-4,H+8,S.C,'stone');gPoly(x,[P(-.24,t,0),P(.24,t,0),P(.24,t,H-6),P(0,t,H-1),P(-.24,t,H-6)],open?'#1a120a':'#6a4426',.8);if(!open){x.strokeStyle='#3a2414';x.lineWidth=.8;for(const k of[-.12,0,.12]){x.beginPath();x.moveTo(...P(k,t,0));x.lineTo(...P(k,t,H-3));x.stroke()}}}
  else{gBox(x,P,-t,t,-.28,.28,H-4,H+8,S.C,'stone');gPoly(x,[P(t,-.24,0),P(t,.24,0),P(t,.24,H-6),P(t,0,H-1),P(t,-.24,H-6)],open?'#1a120a':'#6a4426',.8)}
  const f=P(0,0,H+8);gFlag(x,f[0],f[1],tc,14)}
 else{if(S.cap==='jap'){gBox(x,P,-t-.1,t+.1,-t-.1,t+.1,0,H,S.C,'stone');gBox(x,P,-t,t,-t,t,H,th,JPK.pl,'plaster');jRoof(x,P,-t,t,-t,t,th,8,JPK.rf,{ov:.12,lift:3})}
  else{gBox(x,P,-t-.05,t+.05,-t-.05,t+.05,0,th,S.C,'stone');if(S.cap==='round'&&tower){const p=P(0,0,th);hDome(x,p[0],p[1],6,HDK.wh)}else if(S.cap!=='stake'&&S.cap!=='band')gMerlons(x,P,-t-.05,t+.05,-t-.05,t+.05,th,4,S.C);else if(S.cap==='band'&&tower){gBox(x,P,-t-.08,t+.08,-t-.08,t+.08,th,th+3,S.C,null)}else if(S.cap==='stake'){const p=P(0,0,th);x.fillStyle='#7a5232';x.fillRect(p[0]-2,p[1]-12,4,12)}}
  if(tower){const p=P(0,0,th);x.fillStyle='#3a2a1a';x.fillRect(p[0]-.6,p[1]-16,1.2,10);pth(x,[[p[0]+.6,p[1]-16],[p[0]+7,p[1]-14],[p[0]+.6,p[1]-12]]);fst(x,tc,.4)}}
 if(mask&1)seg(0,.5,-t,t);if(mask&2)seg(-t,t,0,.5)}
function wallSpr(civ,team,mask,gate,open){const key='w'+civ+team+mask+(gate?'g':'')+(open?'o':'');SPRA[key]='b_'+(gate?'gate':'wall')+'_'+civ;
 return sprite(key,TW+30,TH+120,(x,w,h)=>{const cx=w/2,cy=h-10-TH/2;{const A=isoPts(cx+3,cy+2,1.02,1.02);x.save();if('filter' in x)x.filter='blur(2px)';poly(x,'rgba(0,0,0,.2)',A.n,A.e,A.s,A.o);x.restore();x.filter='none'}wallDraw(x,gP(cx,cy),civ,mask,TEAMC[team],gate,open)})}
let WALL_CTX=null;
const bldSprWall=bldSpr;
bldSpr=function(type,civ,team){if(BT[type]&&BT[type].wall){const b=WALL_CTX;const mask=b?wallMask(b):(type==='gate'?5:5);return wallSpr(civ,team,mask,type==='gate',b?gateOpen(b):false)}
 return bldSprWall(type,civ,team)};
const drawBldWall=drawBld;
drawBld=function(b){if(BT[b.type].wall){WALL_CTX=b;try{drawBldWall(b)}finally{WALL_CTX=null}return}
 if(b.type==='hospital'&&b.done&&(sel.includes(b)||G.t-(b.pulseT||-9)<.6)){const cx=isoX(b.x,b.y),cy=isoY(b.x,b.y),a=sel.includes(b)?.5:.5*(1-(G.t-b.pulseT)/.6);X.save();X.globalAlpha=Math.max(0,a);X.setLineDash([6,5]);X.strokeStyle='#8ff0b0';X.lineWidth=1.6;X.beginPath();X.ellipse(cx,cy,HOSP_R*TW*.707,HOSP_R*TH*.707,0,0,7);X.stroke();X.restore()}
 drawBldWall(b)};
// muralha em linha: primeiro toque marca o início, o segundo ergue os trechos válidos (até 30)
let WALL_A=null;
function wallLine(a,b){const L=[];let x=a.x,y=a.y;L.push({x,y});while((x!==b.x||y!==b.y)&&L.length<30){const dx=b.x-x,dy=b.y-y;if(Math.abs(dx)>=Math.abs(dy))x+=Math.sign(dx);else y+=Math.sign(dy);L.push({x,y})}return L}
function wallClick(w){const p=G.P[ME],t={x:Math.floor(w.x),y:Math.floor(w.y)};if(p.age<BT.wall.age){msg('Requer a '+AGES[BT.wall.age]+'.','b');placing=null;WALL_A=null;return}
 if(!WALL_A){WALL_A=t;msg('🧱 Agora toque onde a muralha termina.','');return}
 const L=wallLine(WALL_A,t);WALL_A=null;let n=0,first=null;const c=BT.wall.cost;
 for(const q of L){if(!canPlace('wall',q.x,q.y,ME))continue;if(!canPay(p,c)){msg('Recursos acabaram: '+n+' trecho(s) erguido(s).','b');break}pay(p,c);const o=placeBld('wall',ME,q.x,q.y,false);if(!first)first=o;n++}
 if(!n){msg('Nenhum trecho cabe nesse caminho.','b');return}
 const vs=sel.filter(u=>u.cls==='vil'&&u.team===ME);vs.forEach(v=>{v.st='build';v.gb=first;orderMove(v,first.x,first.y,.8)});msg('🧱 '+n+' trecho(s) de muralha encomendado(s).'+(vs.length?'':' Mande aldeões construir.'),'g');placing=null;ghost=null;SFX.play('ok')}
function drawWallGhost(){if(placing!=='wall'||!ghost)return;const a=WALL_A||{x:ghost.x,y:ghost.y};const L=WALL_A?wallLine(WALL_A,{x:ghost.x,y:ghost.y}):[a];
 X.save();for(const q of L){const ok=canPlace('wall',q.x,q.y,ME);X.fillStyle=ok?'rgba(120,230,140,.28)':'rgba(255,90,70,.3)';X.strokeStyle=ok?'#8fe0a8':'#ff8a6a';X.lineWidth=1;diamond(q.x,q.y,1);X.fill();X.stroke()}
 const c=BT.wall.cost,cnt=L.filter(q=>canPlace('wall',q.x,q.y,ME)).length,last=L[L.length-1],sx=isoX(last.x+.5,last.y+.5),sy=isoY(last.x+.5,last.y+.5)-34;
 X.font='bold 12px system-ui,sans-serif';X.textAlign='center';X.fillStyle='rgba(10,30,20,.85)';const txt=(WALL_A?cnt+' trecho(s) · ':'Toque no início · ')+'🪨'+(c.p*Math.max(1,cnt))+' 🪵'+(c.w*Math.max(1,cnt));const w=X.measureText(txt).width+14;X.fillRect(sx-w/2,sy-10,w,20);X.fillStyle='#dcffe6';X.fillText(txt,sx,sy+4);X.restore()}
// tropas travadas diante de muralhas atacam o trecho mais próximo; depois retomam o alvo
function wallTick(){if(!G||G.t-(G.wbT||0)<.5)return;G.wbT=G.t;if(!G.blds.some(b=>BT[b.type].wall))return;
 for(const u of G.units){if(u.dead||u.hidden||u.cls==='vil'||u.cls==='boat'||(UT[u.type]||{}).fly)continue;
  if(u.brFor&&(!u.tgt||u.tgt.dead)){const o=u.brFor;u.brFor=null;if(o&&!o.dead&&(o.s?G.blds.includes(o):true)){u.st='attack';u.tgt=o;orderMove(u,o.x,o.y,stat(u,'rng')+(o.s?o.s/2:.4))}continue}
  if(u.st!=='attack'||!u.tgt||u.tgt.dead||(u.tgt.type&&BT[u.tgt.type]&&BT[u.tgt.type].wall))continue;
  const moved=u.brX===undefined?1:hyp(u.x-u.brX,u.y-u.brY);u.brX=u.x;u.brY=u.y;if(moved>.15){u.brN=0;continue}if(distTo(u,u.tgt)<=stat(u,'rng')+.8)continue;u.brN=(u.brN||0)+1;if(u.brN<3)continue;u.brN=0;
  let best=null,bd=4;for(const b of G.blds){if(!BT[b.type].wall||b.dead||!hostile(u.team,b.team))continue;const d=hyp(b.x-u.x,b.y-u.y);if(d<bd){bd=d;best=b}}
  if(best){u.brFor=u.tgt;u.tgt=best;orderMove(u,best.x,best.y,stat(u,'rng')+.5)}}}
// dano reduzido em muralhas (cerco e criaturas de impacto são as exceções)
const dmgMultWall=dmgMult;
dmgMult=function(u,e){let m=dmgMultWall(u,e);if(e&&e.type&&BT[e.type]&&BT[e.type].wall){if(u.cls==='siege')return m;if(u.cls==='myth'){const S=MSK[u.type];return m*(S&&S.role==='impacto'?.7:.35)}return m*((UT[u.type]||{}).rng>0?.12:.25)}return m};
Object.assign(AUD_MEAS,{hospN:p=>hospN(p),hospHeal:p=>hospAmt(p),wallHp:p=>bldMaxHp(p,'wall')});
syncModTexts();
// arte do hospital nas 6 civilizações: casa de cura, tenda, leitos, ervas, água e incenso
NEWB.hospital=1;
function hospDraw(x,civ,cx,cy,s,tc){const P=gP(cx,cy),S=CIVSTY[civ]||CIVSTY.greg;gBox(x,P,-1.0,1.0,-1.0,1.0,0,2,S.b,'stone');
 gBox(x,P,-.85,.15,-.85,-.15,2,22,S.w,S.tex);gPoly(x,[P(-.5,-.15,2),P(-.2,-.15,2),P(-.2,-.15,14),P(-.35,-.15,17),P(-.5,-.15,14)],'#2a1a0e',.7);civRoof(x,P,civ,-.85,.15,-.85,-.15,22,tc);
 const sp=P(-.85,-.85,22);for(let i=0;i<3;i++){ell(x,sp[0]+4+i*2,sp[1]-8-i*7,3+i,2.4+i*.8);x.fillStyle='rgba(235,235,225,'+(.35-i*.09)+')';x.fill()}
 const post=[P(.05,.05,2),P(.9,.05,2),P(.9,.9,2),P(.05,.9,2)];for(const q of post.slice(1))limb(x,q,[q[0],q[1]-17],.8,.8,'#6a4a2a',.4);
 for(const[u,v]of[[.3,.35],[.65,.35],[.3,.65],[.65,.65]]){gBox(x,P,u-.13,u+.13,v-.07,v+.07,2,6,['#f6f2e8','#dcd6c8','#b8b0a0'],null);const h=P(u+.06,v,6);ell(x,h[0],h[1]-1,2.2,1.4);fst(x,'#e8d0b0',.4)}
 const a=[P(0,0,20),P(.95,0,20),P(.95,.95,15),P(0,.95,15)];gPoly(x,a,'#f4efe2',.9);x.save();gPoly(x,a);x.clip();x.fillStyle=S.awn[0];for(let i=0;i<3;i++){const t=(i+.3)/3,t2=(i+.55)/3;gPoly(x,[[a[3][0]+(a[2][0]-a[3][0])*t,a[3][1]+(a[2][1]-a[3][1])*t],[a[3][0]+(a[2][0]-a[3][0])*t2,a[3][1]+(a[2][1]-a[3][1])*t2],[a[0][0]+(a[1][0]-a[0][0])*t2,a[0][1]+(a[1][1]-a[0][1])*t2],[a[0][0]+(a[1][0]-a[0][0])*t,a[0][1]+(a[1][1]-a[0][1])*t]],S.awn[0])}x.restore();
 const lf=P(.48,.48,18);ell(x,lf[0],lf[1]-1,5,3);fst(x,'#fbf8f0',.6);pth(x,[[lf[0]-3,lf[1]],[lf[0],lf[1]-4,lf[0]+3,lf[1]-1],[lf[0],lf[1]+1.4]]);fst(x,'#3aa05a',.4);
 for(const[u,v]of[[-.75,.4],[-.75,.75],[-.4,.85]]){const p=P(u,v,2);gPoly(x,[[p[0]-3,p[1]],[p[0]+3,p[1]],[p[0]+2.4,p[1]-5],[p[0]-2.4,p[1]-5]],'#a8603a',.5);for(let i=0;i<5;i++){ell(x,p[0]-2.6+i*1.3,p[1]-6.5-(i%2)*1.6,1.8,2.2);fst(x,i%2?'#5aa84a':'#3e8a3a',0)}}
 const w=P(-.35,.45,2);ell(x,w[0],w[1]-2,6.4,3.2);fst(x,'#8a7e6e',.7);ell(x,w[0],w[1]-2.6,4.6,2.1);fst(x,lg(x,0,w[1]-5,0,w[1],['#a8e0f8','#4a9ac8']),0);
 const f=P(.95,-.95,2);gFlag(x,f[0],f[1],tc,30)}
const newBldHosp=newBld;newBld=function(x,type,civ,cx,cy,s,tc){if(type==='hospital')return hospDraw(x,civ,cx,cy,s,tc);return newBldHosp(x,type,civ,cx,cy,s,tc)};

// ================= Versão PC: acabamento visual (luz direcional, sombras projetadas, água viva, atmosfera e HUD) =================
// Tudo aqui é pré-renderizado e guardado em cache; no celular só a barra de vida nova e os marcadores são usados.
const VIS={on:IS_PC,sil:new Map(),water:null,vig:null,vigK:'',pollen:[],sparks:[],sparkT:0};
// ---------- luz quente do alto à esquerda e sombra fria à direita, aplicada uma vez em cada sprite do cache ----------
function lightPass(x,w,h,a1,a2){x.save();x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'rgba(255,226,168,'+a1+')');g.addColorStop(.45,'rgba(255,240,210,0)');g.addColorStop(.62,'rgba(40,56,110,0)');g.addColorStop(1,'rgba(30,44,96,'+a2+')');
 x.fillStyle=g;x.fillRect(0,0,w,h);const v=x.createLinearGradient(0,h*.82,0,h);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,8,4,.16)');x.fillStyle=v;x.fillRect(0,h*.82,w,h*.18);x.restore()}
function sprPost(key,x,w,h){if(!VIS.on)return;if(/^b[a-z]+\d$/.test(key)||/^w[a-z]/.test(key))lightPass(x,w,h,.17,.2);else if(/^(tree|palm|bush|gold|stone|iron|peak|rock|cactus)/.test(key))lightPass(x,w,h,.14,.16)}
function proPost(x,D){if(!VIS.on)return;x.save();x.setTransform(1,0,0,1,0,0);lightPass(x,x.canvas.width,x.canvas.height,.12,.15);x.restore()}
// ---------- sombras projetadas: silhueta borrada (meia resolução) do próprio sprite, inclinada para baixo/direita ----------
function silOf(sp){let c=VIS.sil.get(sp.c);if(c)return c;c=document.createElement('canvas');const W=Math.max(8,Math.round(sp.w)),H=Math.max(8,Math.round(sp.h));c.width=W;c.height=H;const x=c.getContext('2d');
 if('filter' in x)x.filter='blur(1.6px)';x.drawImage(sp.c,0,0,W,H);x.filter='none';x.globalCompositeOperation='source-in';x.fillStyle='rgb(16,20,36)';x.fillRect(0,0,W,H);VIS.sil.set(sp.c,c);if(VIS.sil.size>900)VIS.sil.delete(VIS.sil.keys().next().value);return c}
function castShadow(sp,x0,y0,pivot,alpha){const c=silOf(sp);X.save();X.globalAlpha=alpha;X.transform(1,0,-.9,-.32,.9*pivot,1.32*pivot);X.drawImage(c,x0,y0,sp.w,sp.h);X.restore()}
const drawBldVis=drawBld;
drawBld=function(b){if(VIS.on&&b.done&&!b.dead&&!BT[b.type].farm&&!(b.type==='dock'&&b.wet)&&CAM.z>.55){WALL_CTX=BT[b.type].wall?b:null;const sp=bldSpr(b.type,G.P[b.team].civ,b.team);WALL_CTX=null;const cx=isoX(b.x,b.y),cy=isoY(b.x,b.y),by=cy+b.s*TH/2+10;
  castShadow(sp,cx-sp.w/2,by-sp.h,cy+b.s*TH*.3,BT[b.type].wall?.22:.3)}drawBldVis(b)};
const drawResVis=drawRes;
drawRes=function(r){if(VIS.on&&r.k==='tree'&&!r.shk&&CAM.z>.85){const sw=Math.sin(G.t*1.1+r.id*1.7)*.012;const b=resBase(r);if(b){X.save();X.translate(b.x,b.y);X.transform(1,0,sw,1,0,0);X.translate(-b.x,-b.y);drawResVis(r);X.restore();return}}drawResVis(r)};
const GBS={};
function groundBakeShadow(kind,v,sp,gap){const key=kind+v+'|'+sp.w+'x'+sp.h;if(GBS[key])return GBS[key];const g0=groundBake(kind,v),h=sp.h,w=sp.w,bx=Math.max(g0.w/2,w/2)+4,by=g0.h/2+4;
 const W=Math.ceil(bx+w/2+.9*h+8),H=Math.ceil(by+Math.max(g0.h/2,.34*h+gap)+8),c=document.createElement('canvas');c.width=W*2;c.height=H*2;const x=c.getContext('2d');x.scale(2,2);
 const sil=silOf(sp);x.save();x.globalAlpha=kind==='mine'?.2:.27;x.transform(1,0,-.9,-.32,.9*by,1.32*by);x.drawImage(sil,bx-w/2,by+gap-h,w,h);x.restore();
 x.drawImage(g0.c,bx-g0.w/2,by-g0.h/2,g0.w,g0.h);return GBS[key]={c,w:W,h:H,bx,by}}
const drawResGroundsPrev=drawResGrounds;
drawResGrounds=function(onScr){if(!VIS.on)return drawResGroundsPrev(onScr);const far=CAM.z<.7;
 for(const r of G.res){if(r.k==='fish'||r.k==='carcass'||(far&&(r.k==='tree'||r.k==='bush'))||!onScr(r.x,r.y)||!G.exp[(r.y|0)*N+(r.x|0)])continue;const b=resBase(r);if(!b)continue;
  if(b.kind==='bush'){const g=groundBake('bush',r.id%6);X.drawImage(g.c,b.x-g.w/2,b.y-g.h/2,g.w,g.h);continue}
  const sp=b.kind==='palm'?palmSpr(r.v%2):b.kind==='tree'?treeSpr(treeVar(r)):r.k==='gold'?goldSpr():r.k==='iron'?ironSpr():stoneSpr();const gap=sprBaseGap(sp),k=b.kind==='mine'?b.sc:1;
  const g=groundBakeShadow(b.kind,r.id%6,sp,gap);X.drawImage(g.c,b.x-g.bx*k,b.y-g.by*k,g.w*k,g.h*k)}
 if(!far)for(const d of G.deco){if((d.k!=='rock'&&d.k!=='cactus')||!onScr(d.x,d.y)||!G.exp[(d.y|0)*N+(d.x|0)])continue;const s2=toScreenW(d.x,d.y),k=d.k==='rock'?d.sc||1:.7,g=groundBake('rock',0);X.drawImage(g.c,s2.x-g.w*k/2,s2.y-g.h*k/2+2,g.w*k,g.h*k)}};
// ---------- água viva: brilhos de sol e espuma nas margens (listas pré-calculadas por partida) ----------
function waterLists(){if(VIS.water&&VIS.water.seed===G.seed&&VIS.water.rot===G.rot)return VIS.water;const glint=[],shore=[];const T=G.map.tile;
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x;if(T[i]!==4)continue;const hh=h2(x,y,77);if(hh<.16)glint.push({x:x+.2+h2(x,y,78)*.6,y:y+.2+h2(x,y,79)*.6,h:hh*40});
  const d=[];if(T[i+1]!==4&&T[i+1]!==9)d.push(0);if(T[i+N]!==4&&T[i+N]!==9)d.push(1);if(T[i-1]!==4&&T[i-1]!==9)d.push(2);if(T[i-N]!==4&&T[i-N]!==9)d.push(3);if(d.length)shore.push({x,y,d,h:hh*30})}
 return VIS.water={glint,shore,seed:G.seed,rot:G.rot}}
function drawWaterFx(onScr){if(!VIS.on||CAM.z<.6)return;const W=waterLists(),t=G.t;X.save();X.lineCap='round';
 for(const g of W.glint){if(!onScr(g.x,g.y)||!G.exp[(g.y|0)*N+(g.x|0)])continue;const a=Math.pow(Math.max(0,Math.sin(t*1.7+g.h)),6);if(a<.05)continue;const s=toScreenW(g.x,g.y);X.strokeStyle='rgba(255,252,230,'+(a*.8)+')';X.lineWidth=1.4;X.beginPath();X.moveTo(s.x-4,s.y);X.lineTo(s.x+4,s.y);X.stroke();if(a>.6){X.beginPath();X.moveTo(s.x,s.y-2);X.lineTo(s.x,s.y+2);X.stroke()}}
 const E=[[1,.5],[.5,1],[0,.5],[.5,0]],AX=[[0,1],[1,0],[0,1],[1,0]];
 for(const o of W.shore){if(!onScr(o.x+.5,o.y+.5)||!G.exp[o.y*N+o.x])continue;const a=.22+.14*Math.sin(t*1.3+o.h);X.strokeStyle='rgba(240,250,255,'+a+')';X.lineWidth=1.6;
  for(const d of o.d){const ex=o.x+E[d][0],ey=o.y+E[d][1],off=.08+.05*Math.sin(t*1.6+o.h+d),ix=ex+(d===0?-off:d===2?off:0),iy=ey+(d===1?-off:d===3?off:0),ax=AX[d][0]*.42,ay=AX[d][1]*.42;
   const p1=toScreenW(ix-ax,iy-ay),p2=toScreenW(ix+ax,iy+ay),pm=toScreenW(ix,iy);X.beginPath();X.moveTo(p1.x,p1.y);X.quadraticCurveTo(pm.x,pm.y+1.5,p2.x,p2.y);X.stroke()}}
 for(const u of G.units){if(u.cls!=='boat'||u.dead||!u.goal||!onScr(u.x,u.y))continue;const s=toScreenW(u.x,u.y),k=(t*1.4+u.id)%1;X.strokeStyle='rgba(235,248,255,'+(.4*(1-k))+')';X.lineWidth=1.2;X.beginPath();X.ellipse(s.x,s.y+3,8+k*14,3+k*5,0,0,7);X.stroke()}
 X.restore()}
// ---------- atmosfera: pólen e folhas ao vento, faíscas de forjas e vinheta suave ----------
function atmoDraw(dt){if(!VIS.on||!G)return;const d=Math.min(.05,dt)*(paused?0:1);X.save();X.setTransform(dpr,0,0,dpr,0,0);
 if(VIS.pollen.length<34)for(let i=VIS.pollen.length;i<34;i++)VIS.pollen.push({x:R()*vw,y:R()*vh,v:8+R()*14,ph:R()*6,leaf:R()<.35,s:.6+R()*.9});
 for(const p of VIS.pollen){p.x+=(p.v+Math.sin(G.t*.7+p.ph)*6)*d;p.y+=(4+Math.cos(G.t*1.1+p.ph)*5)*d;if(p.x>vw+10){p.x=-10;p.y=R()*vh}if(p.y>vh+10)p.y=-10;
  if(p.leaf){X.save();X.translate(p.x,p.y);X.rotate(G.t*1.5+p.ph);X.fillStyle='rgba(150,120,50,.5)';X.beginPath();X.ellipse(0,0,3*p.s,1.4*p.s,0,0,7);X.fill();X.restore()}else{X.fillStyle='rgba(255,248,210,.55)';X.fillRect(p.x,p.y,1.6*p.s,1.6*p.s)}}
 VIS.sparkT-=d;if(VIS.sparkT<=0){VIS.sparkT=.12;for(const b of G.blds){if(!b.done||b.dead||(b.type!=='armory'&&b.type!=='siegews'))continue;const s=toScreen(b.x,b.y);if(s.x<-50||s.x>vw+50||s.y<-80||s.y>vh+50||!G.exp[(b.y|0)*N+(b.x|0)])continue;if(VIS.sparks.length<70)VIS.sparks.push({wx:b.x-.3,wy:b.y-.3,z:28+R()*10,vz:20+R()*25,vx:(R()-.5)*10,l:1})}}
 for(const sp of VIS.sparks){sp.l-=d*1.2;sp.z+=sp.vz*d;sp.vz-=18*d;const s=toScreen(sp.wx,sp.wy);const px=s.x+sp.vx*(1-sp.l)*CAM.z,py=s.y-sp.z*CAM.z;X.fillStyle='rgba(255,'+(160+Math.round(sp.l*80))+',60,'+Math.max(0,sp.l)+')';X.fillRect(px,py,2,2)}
 VIS.sparks=VIS.sparks.filter(s=>s.l>0);
 X.restore()}
if(VIS.on&&!document.getElementById('vig')){const v=document.createElement('div');v.id='vig';v.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:1;background:radial-gradient(ellipse 75% 70% at 50% 52%,rgba(0,0,0,0) 62%,rgba(14,10,24,.3) 100%),linear-gradient(180deg,rgba(255,214,150,.05),rgba(255,214,150,0) 40%)';cv.insertAdjacentElement('afterend',v)}
// ---------- barras de vida e marcadores de destino refinados (PC e Mobile) ----------
hpBar=function(x,y,f,w,team){f=clamp(f,0,1);const h=4,r=2;X.save();X.fillStyle='rgba(8,6,4,.78)';X.beginPath();X.roundRect?X.roundRect(x-w/2-1.5,y-1.5,w+3,h+3,r+1):X.rect(x-w/2-1.5,y-1.5,w+3,h+3);X.fill();
 const c=team===ME?(f>.5?['#8cf09a','#3caa52']:f>.25?['#ffe08a','#d8a22a']:['#ff9a8a','#d23a2a']):team===2?['#e8e4dc','#a8a49c']:['#ff8a7a','#c02a22'];const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);X.fillStyle=g;
 if(f>0){X.beginPath();X.roundRect?X.roundRect(x-w/2,y,Math.max(1.5,w*f),h,r):X.rect(x-w/2,y,w*f,h);X.fill()}X.fillStyle='rgba(255,255,255,.28)';X.fillRect(x-w/2+1,y+.4,Math.max(0,w*f-2),1);
 if(w>=30){X.fillStyle='rgba(0,0,0,.35)';for(let i=1;i<4;i++)X.fillRect(x-w/2+w*i/4,y,.8,h)}X.strokeStyle=team===ME?'rgba(232,196,106,.7)':'rgba(255,140,120,.55)';X.lineWidth=.8;X.beginPath();X.roundRect?X.roundRect(x-w/2-1.5,y-1.5,w+3,h+3,r+1):X.rect(x-w/2-1.5,y-1.5,w+3,h+3);X.stroke();X.restore()};
function drawMarkFx(f,s,a){const k=a/.6;if(k>=1)return;X.save();X.globalAlpha=1-k;X.strokeStyle=f.col;X.lineWidth=2;X.beginPath();X.ellipse(s.x,s.y,8+k*16,4+k*8,0,0,7);X.stroke();X.lineWidth=1.2;X.beginPath();X.ellipse(s.x,s.y,4+k*6,2+k*3,0,0,7);X.stroke();
 X.fillStyle=f.col;for(let i=0;i<4;i++){const ang=i*Math.PI/2+.785,rx=Math.cos(ang)*(16-k*10),ry=Math.sin(ang)*(8-k*5),px=s.x+rx,py=s.y+ry;X.save();X.translate(px,py);X.rotate(Math.atan2(-ry*2,-rx));X.beginPath();X.moveTo(3,0);X.lineTo(-2,-2.4);X.lineTo(-2,2.4);X.closePath();X.fill();X.restore()}X.restore()}
// ---------- integração ----------
const renderVisCore=render;let VIS_LAST=performance.now();
render=function(){const n=performance.now(),dt=(n-VIS_LAST)/1000;VIS_LAST=n;renderVisCore();try{atmoDraw(dt)}catch(e){VIS.sparks=[]}};
const startGameVis=startGame;startGame=function(...a){VIS.water=null;VIS.sparks=[];VIS.pollen=[];VIS.sil.clear();return startGameVis(...a)};
{const st=document.createElement('style');st.textContent=`
body.plat-pc .bot>div,body.plat-pc .bot section{background:linear-gradient(180deg,rgba(32,24,14,.96),rgba(18,13,8,.97))!important;box-shadow:inset 0 1px 0 rgba(255,226,160,.18),inset 0 0 0 1px rgba(201,162,74,.35),0 -4px 14px rgba(0,0,0,.35)}
body.plat-pc #cmds button{background:linear-gradient(180deg,#3a2c18,#22180c)!important;border:1px solid rgba(201,162,74,.65)!important;box-shadow:inset 0 1px 0 rgba(255,230,170,.22),0 2px 4px rgba(0,0,0,.4);transition:transform .08s,box-shadow .12s,filter .12s}
body.plat-pc #cmds button:hover:not(:disabled){filter:brightness(1.18);box-shadow:inset 0 1px 0 rgba(255,230,170,.3),0 0 10px rgba(232,196,106,.45);transform:translateY(-1px)}
body.plat-pc #cmds button b{text-shadow:0 0 6px rgba(255,214,120,.45)}body.plat-pc #top{background:linear-gradient(180deg,rgba(28,20,10,.95),rgba(16,11,6,.92))!important;box-shadow:0 2px 10px rgba(0,0,0,.45),inset 0 -1px 0 rgba(201,162,74,.4)}
body.plat-pc #top .res,body.plat-pc #top .age{background:linear-gradient(180deg,rgba(60,44,22,.9),rgba(30,22,12,.9))!important;border:1px solid rgba(201,162,74,.5)!important;box-shadow:inset 0 1px 0 rgba(255,230,170,.18)}
body.plat-pc .idle button{background:linear-gradient(180deg,#2c3a5c,#1a2238)!important;border:1px solid rgba(232,196,106,.75)!important;box-shadow:inset 0 1px 0 rgba(200,220,255,.2),0 3px 8px rgba(0,0,0,.45)}
body.plat-pc #mini,body.plat-pc canvas#mini{filter:drop-shadow(0 0 6px rgba(232,196,106,.35))}`;document.head.appendChild(st)}

// ================= Zoom estável: terreno por níveis de detalhe e construção gradual de blocos =================
// Longe (zoom < 0,75): o mapa inteiro sai de uma única textura. Perto: blocos detalhados, no máximo 2 novos por quadro,
// com a textura geral por baixo enquanto os blocos que faltam ficam prontos — sem travadas ao aproximar/afastar.
let TCH_BUDGET=2;
function drawTerrainOverview(z,ox,oy){X.setTransform(z,0,0,z,ox,oy);X.imageSmoothingEnabled=true;X.save();X.transform(TW/2/TP,TH/2/TP,-TW/2/TP,TH/2/TP,0,0);X.drawImage(TERR,0,0);X.restore()}
drawTerrainChunks=function(z,ox,oy){if(!TERR)return;const zz=z/(dpr||1);if(zz<.75){drawTerrainOverview(z,ox,oy);return}
 const CH=512,SC=1.5,P=12,minX=-N*TW/2,k=1/TP;X.setTransform(z,0,0,z,ox,oy);X.imageSmoothingEnabled=true;
 const x0=-ox/z,x1=(cv.width-ox)/z,y0=-oy/z,y1=(cv.height-oy)/z,nx=Math.ceil(N*TW/CH),ny=Math.ceil(N*TH/CH);
 const cx0=Math.max(0,Math.floor((x0-minX)/CH)),cx1=Math.min(nx-1,Math.floor((x1-minX)/CH)),cy0=Math.max(0,Math.floor(y0/CH)),cy1=Math.min(ny-1,Math.floor(y1/CH));
 let missing=false;for(let cy=cy0;cy<=cy1&&!missing;cy++)for(let cx=cx0;cx<=cx1;cx++)if(!TCH.has(cx*64+cy)){missing=true;break}
 if(missing){drawTerrainOverview(z,ox,oy);X.setTransform(z,0,0,z,ox,oy)}
 let budget=TCH_BUDGET;const cap=Math.max(30,(cx1-cx0+3)*(cy1-cy0+3));
 for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++){const key=cx*64+cy;let c=TCH.get(key);
  if(!c){if(budget<=0)continue;budget--;c=document.createElement('canvas');c.width=c.height=Math.ceil((CH+2*P)*SC);const g=c.getContext('2d');g.imageSmoothingEnabled=true;const gx0=cx*CH+minX-P,gy0=cy*CH-P;
   g.setTransform(SC*TW/2*k,SC*TH/2*k,-SC*TW/2*k,SC*TH/2*k,-gx0*SC,-gy0*SC);g.drawImage(TERR,0,0);chunkDetail(g,gx0,gy0,CH+2*P,SC);while(TCH.size>=cap)TCH.delete(TCH.keys().next().value)}
  else TCH.delete(key);TCH.set(key,c);X.drawImage(c,P*SC,P*SC,CH*SC,CH*SC,cx*CH+minX,cy*CH,CH+.75,CH+.75)}};
// quadros de unidades criados aos poucos: no máximo ~6 ms por quadro; enquanto isso usa o quadro parado já pronto
const PF={left:6,any:{},queue:[],qset:new Set(),zoomT:0,lastZ:0};
const proFrameCore=proFrame;
proFrame=function(type,f,tc,v){v=v||'';const key=type+f+tc+v;const hit=PRO[key];if(hit)return hit;
 if(PF.left<=0){const alt=PRO[type+'i'+tc+v]||PF.any[type+tc];if(alt){if(!PF.qset.has(key)){PF.qset.add(key);PF.queue.push([type,f,tc,v])}return alt}}
 const a=performance.now();const r=proFrameCore(type,f,tc,v);PF.left-=performance.now()-a;PF.any[type+tc]=r;return r};
function pfWarm(){let n=0;while(PF.left>0&&PF.queue.length&&n<4){const[t,f,tc,v]=PF.queue.shift();PF.qset.delete(t+f+tc+v);if(!PRO[t+f+tc+v]){const a=performance.now();PF.any[t+tc]=proFrameCore(t,f,tc,v);PF.left-=performance.now()-a}n++}}
// durante o zoom não cria blocos novos de terreno (usa a textura geral); cria quando o zoom para
const dtcStable=drawTerrainChunks;
drawTerrainChunks=function(z,ox,oy){const n=performance.now();if(Math.abs(CAM.z-PF.lastZ)>.0005){PF.zoomT=n;PF.lastZ=CAM.z}TCH_BUDGET=n-PF.zoomT<180?0:1;dtcStable(z,ox,oy)};
const renderPF=render;render=function(){PF.left=6;renderPF();pfWarm()};
const startGamePF=startGame;startGame=function(...a){PF.queue=[];PF.qset.clear();PF.any={};return startGamePF(...a)};

// ================= Física consistente e interface sem cortes =================
// ---------- raio real de cada unidade (tamanho visual incluído) ----------
function radOf(u){const t=UT[u.type]||{};return clamp((t.r||.3)*Math.min(1.5,t.sc||1),.18,.78)}
function walkable(u,x,y){if(!inMap(x|0,y|0)||x<.25||y<.25||x>N-.25||y>N-.25)return false;if((UT[u.type]||{}).fly)return true;const i=(y|0)*N+(x|0);if(u.cls==='boat')return!G.map.wblock[i];
 if(!G.map.block[i])return true;const b=G.bldAt[i];return!!(b&&b.type==='gate'&&!hostile(u.team,b.team))}
// ---------- separação suave: raios reais, direção estável mesmo empilhadas, amortecida (sem tremer) ----------
separation=function(dt){const k=Math.min(dt,.05);for(const u of G.units){if(u.dead||u.hidden)continue;
  if(!isFinite(u.x)||!isFinite(u.y)){u.x=u.lgx||N/2;u.y=u.lgy||N/2;u.path=null;u.goal=null}
  kbTick(u,k);if(u.cls!=='boat')bldPush(u);
  if(!walkable(u,u.x,u.y)&&!(u.cls!=='boat'&&G.bldAt[(u.y|0)*N+(u.x|0)])){const q=u.cls==='boat'?waterNear(u.x,u.y,4):landNear(u.x,u.y,4);if(q){u.x=q.x+.5;u.y=q.y+.5;u.path=null;if(u.goal)u.needPath=true}}
  const r=radOf(u);let px=0,py=0,n=0;
  for(const o of nearUnits(u.x,u.y,1.6)){if(o===u||o.dead||o.hidden)continue;if((o.cls==='boat')!==(u.cls==='boat'))continue;const m=r+radOf(o);let dx=u.x-o.x,dy=u.y-o.y,d=hyp(dx,dy);if(d>=m)continue;
   if(d<1e-4){const a=((u.id*928371+o.id*12547)%628)/100;dx=Math.cos(a);dy=Math.sin(a);d=1}else{dx/=d;dy/=d}const f=(m-hyp(u.x-o.x,u.y-o.y))/m;if(f<.04)continue;
   const w=o.goal&&!u.goal?1.3:u.goal&&!o.goal?.7:1;px+=dx*f*w;py+=dy*f*w;n++}
  u.svx=(u.svx||0)*.55+px*.45;u.svy=(u.svy||0)*.55+py*.45;if(!n&&Math.abs(u.svx)+Math.abs(u.svy)<.01){u.svx=u.svy=0}
  if(u.svx||u.svy){const wk=u.working?.3:1;let mx=u.svx*k*2.4*wk,my=u.svy*k*2.4*wk;const l=hyp(mx,my),cap=.35*r;if(l>cap){mx*=cap/l;my*=cap/l}
   const nx=u.x+mx,ny=u.y+my;if(walkable(u,nx,ny)){u.x=nx;u.y=ny}else if(walkable(u,nx,u.y))u.x=nx;else if(walkable(u,u.x,ny))u.y=ny}
  u.lgx=u.x;u.lgy=u.y}};
// ---------- empurrão (knockback) com desaceleração e colisão a cada passo ----------
function applyKnock(o,fx,fy,d){if(!o||o.s||o.dead||!d)return;if(o.cls==='myth'&&UT[o.type].hp>=600)d*=.5;if(o.cls==='siege')d*=.4;let dx=o.x-fx,dy=o.y-fy,l=hyp(dx,dy);if(l<1e-4){const a=(o.id%628)/100;dx=Math.cos(a);dy=Math.sin(a);l=1}
 const v=d*7;o.kb={vx:dx/l*v,vy:dy/l*v};o.path=null;if(o.goal)o.needPath=true}
function kbTick(u,dt){const K=u.kb;if(!K)return;const steps=3;for(let i=0;i<steps;i++){const nx=u.x+K.vx*dt/steps,ny=u.y+K.vy*dt/steps;if(!walkable(u,nx,ny)||G.bldAt[(ny|0)*N+(nx|0)]&&G.bldAt[(ny|0)*N+(nx|0)].type!=='gate'){u.kb=null;return}u.x=nx;u.y=ny}
 const f=Math.exp(-7*dt);K.vx*=f;K.vy*=f;if(hyp(K.vx,K.vy)<.15)u.kb=null}
mKnock=function(o,fx,fy,d){applyKnock(o,fx,fy,d)};
// ---------- projéteis: alvo real, vida máxima e sem NaN ----------
const projTickCore=projTick;
projTick=function(dt){for(const p of G.proj){if(p.tx===undefined||!isFinite(p.tx)){const t=p.tgt;if(t&&isFinite(t.x)){p.tx=t.x;p.ty=t.y}else{p.done=true}}p.age=(p.age||0)+dt;if(p.age>6)p.done=true;if(!isFinite(p.x)||!isFinite(p.y))p.done=true}
 G.proj=G.proj.filter(p=>!p.done);projTickCore(dt)};
// ---------- UI: custo faltante em vermelho, nomes longos sem cortar, barra superior que quebra em telas estreitas ----------
function costOfCmd(p,c){if(c.startsWith('b:'))return(BT[c.slice(2)]||{}).cost;if(c.startsWith('t:')){const k=c.slice(2);return UT[k]?costOf(p,k):null}if(c.startsWith('r:'))return(TECHS[c.slice(2)]||{}).cost;if(c==='age'&&p.age<AGE_MAX)return AGECOST[p.age+1];return null}
function decorateCmds(){const box=document.getElementById('cmds');if(!box||!G)return;const p=G.P[ME];
 box.querySelectorAll('button[data-c]').forEach(b=>{const c=b.dataset.c,cost=costOfCmd(p,c);const nameLen=(b.textContent||'').replace(/[^\p{L}\s]/gu,'').trim().length;if(nameLen>17)b.classList.add('lg');if(nameLen>26)b.classList.add('xl');
  if(!cost)return;const span=b.querySelector('.c');if(!span||/Era|Falta|Requer/.test(span.textContent))return;let h='',lack=false;for(const k in cost){if(!cost[k])continue;const miss=(p[k]||0)<cost[k];if(miss)lack=true;h+='<i class="'+(miss?'no':'')+'">'+RES_I[k]+cost[k]+'</i> '}if(h){span.innerHTML=h.trim();b.classList.toggle('lack',lack)}})}
const renderPanelUI=renderPanel;renderPanel=function(){renderPanelUI();try{decorateCmds()}catch(e){}};
{const st=document.createElement('style');st.textContent=`
.cmds button{white-space:normal;overflow:hidden;word-break:normal;overflow-wrap:break-word;hyphens:auto}
.cmds button.lg{font-size:9.5px!important;line-height:1.02}.cmds button.xl{font-size:8.6px!important;letter-spacing:-.01em}
.cmds button .c i{font-style:normal;white-space:nowrap}.cmds button .c i.no{color:#ff8a7a;text-shadow:0 0 4px rgba(255,60,40,.5)}
.cmds button.lack:not(:disabled){filter:saturate(.75)}
body.plat-pc .cmds{grid-template-columns:repeat(auto-fill,minmax(62px,1fr))!important}
@media (max-width:600px){.top{flex-wrap:wrap!important;overflow-x:visible!important;row-gap:3px;justify-content:center}.top .age{order:20;flex:1 1 100%;max-width:none!important;text-align:center;margin-left:0!important}.top .res{font-size:12px!important;padding:1px 5px!important}.top .tbtn{min-height:28px!important}}
section.scr .box{max-width:min(94vw,760px);max-height:calc(100vh - 24px);overflow-y:auto;overflow-wrap:break-word}
.tip{max-width:min(320px,90vw)!important;white-space:normal!important;overflow-wrap:break-word}
.msg div{max-width:min(92vw,620px);white-space:normal;overflow-wrap:break-word;text-align:center}
#pcSide .r span{min-width:0;overflow-wrap:anywhere}`;document.head.appendChild(st)}

function proFrame(type,f,tc,v){v=v||'';const key=type+f+tc+v;if(PRO[key])return PRO[key];const D=PRO_DEF[type];const c=document.createElement('canvas');c.width=Math.round(D.W*PSCV);c.height=Math.round(D.H*PSCV);const x=c.getContext('2d');
 x.clearRect(0,0,c.width,c.height);x.scale(PSCV,PSCV);x.translate(D.W/2,D.H-4);x.lineCap='round';const FP=frameParams(f);FP.v=v;PRO_DRAW[type](x,FP,tc);if(typeof proPost==='function')proPost(x,D);return PRO[key]={c,w:D.W,h:D.H}}
function proKey(u){if(PRO_DEF[u.type])return u.type;const c=G&&G.P[u.team]?G.P[u.team].civ:'greg',k=u.type+'_'+c;return PRO_DEF[k]?k:null}
function drawPro(u,tc,d,key){key=key||u.type;const t=UT[u.type],D=PRO_DEF[key];const walking=u.goal&&u.st!=='idle'&&!u.working;let f='i';
 if(u.cd>t.rate-.45&&(u.st==='attack'))f=u.cd>t.rate-.22?'a0':'a1';else if(u.working&&u.cls==='vil')f=Math.floor(G.t*2.6+u.id*.37)%2?'a0':'a1';else if(walking)f='w'+(Math.floor(u.anim*1.4)%4+4)%4;
 const sp=proFrame(key,f,tc,D.vari?D.vari(u):''),sc=Math.min(t.sc||1,1.2)*(D.k||.62);X.save();X.scale(d*sc,sc);if(!walking&&f==='i'&&u.cls!=='siege'&&u.cls!=='boat'){const br=1+Math.sin(G.t*2+u.id)*.012;X.scale(1,br)}X.drawImage(sp.c,-sp.w/2,-sp.h+4,sp.w,sp.h);X.restore()}
function proPreview(type){return proFrame(type,'i',TEAMC[0])}

function drawUnit(u){const t=UT[u.type],sx=isoX(u.x,u.y),sy=isoY(u.x,u.y),tc=isPl(u.team)?TEAMC[u.team]:'#888';const civ=G.P[u.team]?G.P[u.team].civ:'greg';
 const ov=unitOverride(u);if(ov){X.save();X.translate(sx,sy);unitShadow(t.r);const w=Math.max(26,t.r*TW*2.4)*(t.sc||1),hh=w*ov.naturalHeight/ov.naturalWidth;X.scale(u.dir||1,1);X.drawImage(ov,-w/2,-hh+4,w,hh);if(isPl(u.team)){X.fillStyle=tc;X.fillRect(-4,-hh-2,8,3)}X.restore();return}
 const walking=u.goal&&!u.working&&(u.vx!==0||true)&&u.st!=='idle',leg=Math.sin(u.anim*1.6)*(walking?3:0),bob=walking?Math.abs(Math.sin(u.anim*1.6))*1.2:0;const d=u.dir;
 X.save();X.translate(sx,sy-(u.dz||0));if(u.frozen>G.t)X.globalAlpha=.85;if(u.tmp)X.globalAlpha=.75;
 unitShadow(t.r*(u.cls==='boat'?1.1:1));
 if(u.cls==='animal'){drawAnimal(u);X.restore();return}
 const pk=proKey(u);
 if(u.cls==='boat'){if(pk)drawPro(u,tc,d,pk);else drawBoat(u,tc,d);X.restore();return}
 if(false){X.fillStyle='#a06a3a';X.beginPath();X.ellipse(0,-9-bob,9,5,0,0,7);X.fill();X.fillRect(-6,-6,2,6+leg*.3);X.fillRect(4,-6,2,6-leg*.3);X.beginPath();X.ellipse(d*9,-14-bob,3.5,4,d*.4,0,7);X.fill();X.strokeStyle='#5a3a1a';X.lineWidth=1.2;X.beginPath();X.moveTo(d*9,-18);X.lineTo(d*7,-24);X.moveTo(d*10,-18);X.lineTo(d*13,-23);X.stroke();X.fillStyle='#fff';X.fillRect(-d*9,-11,2,2);X.restore();return}
 if(pk)drawPro(u,tc,d,pk);else if(t.arch)drawMyth(u,t,tc,d,leg,bob);else if(u.cls==='siege')drawRam(u,civ,tc,d);else if(u.cls==='cav'||u.type==='scout')drawRider(u,civ,tc,d,leg,bob);else{if(u.cls==='hero'){X.scale(1.2,1.2);X.fillStyle='rgba(255,215,90,.35)';X.beginPath();X.arc(0,-16,12,0,7);X.fill();X.fillStyle='#c0392b';X.beginPath();X.moveTo(-5,-17);X.lineTo(-8-d*3,-3);X.lineTo(4,-4);X.fill()}drawHuman(u,civ,tc,d,leg,bob)}
 if(u.frozen>G.t){X.fillStyle='rgba(160,220,255,.45)';X.beginPath();X.ellipse(0,-14,t.r*TW*.5,18*(t.sc||1),0,0,7);X.fill()}
 if(u.buffA>G.t){X.strokeStyle='rgba(255,215,90,.8)';X.lineWidth=1.5;X.beginPath();X.ellipse(0,-12,10,16,0,0,7);X.stroke()}
 if(u.curse>G.t){X.fillStyle='rgba(60,20,80,.35)';X.beginPath();X.arc(0,-14,10,0,7);X.fill()}
 X.restore()}
function drawRam(u,civ,tc,d){const w=civ==='nord'?'#6e4526':'#8a5a32';X.fillStyle='#3a2a1a';[-10,10].forEach(o=>{X.beginPath();X.arc(o,-3,4,0,7);X.fill()});
 X.fillStyle=w;X.beginPath();X.moveTo(-16,-6);X.lineTo(16,-6);X.lineTo(12,-24);X.lineTo(-12,-24);X.fill();X.fillStyle=shade(w,.8);X.beginPath();X.moveTo(-12,-24);X.lineTo(0,-32);X.lineTo(12,-24);X.fill();
 const pk=u.cd>UT.siege.rate-.4?4:0;X.fillStyle='#5a3a1c';X.fillRect(d>0?8+pk:-26-pk,-16,18,5);X.fillStyle='#868e96';X.fillRect(d>0?24+pk:-28-pk,-17,5,7);X.fillStyle=tc;X.fillRect(-10,-20,20,3)}
function helmet(civ,d,y,tc){if(civ==='greg'){X.fillStyle='#c9a24a';X.beginPath();X.arc(0,y,4.4,Math.PI,0);X.fill();X.fillStyle=tc;X.fillRect(-1.2,y-8,2.4,5);X.fillRect(-d*4,y-7,d*6,2)}
 else if(civ==='egito'){X.fillStyle='#e9d9a0';X.beginPath();X.moveTo(-5,y+3);X.lineTo(-4,y-4);X.lineTo(4,y-4);X.lineTo(5,y+3);X.fill();X.fillStyle=tc;X.fillRect(-4,y-2,8,1.5)}
 else if(civ==='nord'){X.fillStyle='#9aa0a6';X.beginPath();X.arc(0,y,4.4,Math.PI,0);X.fill();X.strokeStyle='#e9e4d4';X.lineWidth=1.6;X.beginPath();X.moveTo(-4,y-1);X.quadraticCurveTo(-7,y-4,-6,y-8);X.moveTo(4,y-1);X.quadraticCurveTo(7,y-4,6,y-8);X.stroke()}
 else{for(let k=0;k<5;k++){X.fillStyle=k%2?'#2f9e6a':tc;X.beginPath();X.ellipse(-4+k*2,y-5,1.4,4.5,(k-2)*.3,0,7);X.fill()}X.fillStyle='#e0b33a';X.fillRect(-4,y-1.5,8,2)}}
function drawHuman(u,civ,tc,d,leg,bob){const skin=civ==='egito'||civ==='azt'?'#b07a4a':'#e0b08a',tun=civ==='greg'?'#f1ece0':civ==='egito'?'#f3e9c8':civ==='nord'?'#6b4a2a':'#e9dcb8';const y=-bob;
 X.fillStyle='#3a2a1a';X.fillRect(-3,-7,2,7+leg*.4);X.fillRect(1,-7,2,7-leg*.4);
 X.fillStyle=tun;X.beginPath();X.moveTo(-5,-7+y);X.lineTo(-4,-17+y);X.lineTo(4,-17+y);X.lineTo(5,-7+y);X.fill();X.fillStyle=tc;X.fillRect(-4,-13+y,8,2.2);
 X.fillStyle=skin;X.beginPath();X.arc(0,-20+y,3.6,0,7);X.fill();
 if(u.cls==='vil'){X.fillStyle=civ==='nord'?'#c9a26a':'#8a6a3a';X.beginPath();X.arc(0,-21.5+y,3.8,Math.PI,0);X.fill();
  const sw=u.working?Math.sin(G.t*9+u.id)*.9:0;X.save();X.translate(d*4,-14+y);X.rotate(d*(-.6+sw));X.strokeStyle='#6b4a2a';X.lineWidth=1.5;X.beginPath();X.moveTo(0,0);X.lineTo(0,-9);X.stroke();X.fillStyle='#9aa0a6';X.fillRect(-2.5,-10,5,2.4);X.restore();
  if(u.carry&&u.carry.n>1){X.fillStyle=u.carry.k==='w'?'#8a5a32':u.carry.k==='g'?'#f2c94c':'#d6283a';X.fillRect(-d*6-2,-16+y,4,4)}
  if(u.st==='pray'&&u.working){X.fillStyle='rgba(255,230,140,.6)';X.beginPath();X.arc(0,-24,6,0,7);X.fill()}return}
 helmet(civ,d,-21+y,tc);
 if(u.cls==='inf'||u.cls==='hero'||u.ghost||u.skel){const a=u.cd>UT[u.type].rate-.3?.8:0;X.strokeStyle='#6b4a2a';X.lineWidth=1.6;X.beginPath();X.moveTo(d*4,-8+y);X.lineTo(d*(6+a*6),-28+y+a*8);X.stroke();X.fillStyle='#cfd4da';X.beginPath();X.moveTo(d*(6+a*6),-31+y+a*8);X.lineTo(d*(5+a*6)-1,-27+y+a*8);X.lineTo(d*(7+a*6)+1,-27+y+a*8);X.fill();
  X.fillStyle=civ==='greg'?'#c9a24a':civ==='nord'?'#8a5a32':civ==='azt'?'#2f9e6a':'#e3c88a';X.beginPath();X.ellipse(-d*4,-12+y,4,6,0,0,7);X.fill();X.fillStyle=tc;X.beginPath();X.arc(-d*4,-12+y,2,0,7);X.fill()}
 else if(u.cls==='arc'){X.strokeStyle='#5a3a1c';X.lineWidth=1.4;X.beginPath();X.arc(d*5,-15+y,6,-1.3,1.3);X.stroke();X.strokeStyle='#ddd';X.lineWidth=.6;X.beginPath();X.moveTo(d*5+1.6,-21+y);X.lineTo(d*5+1.6,-9+y);X.stroke()}
 if(u.ghost){X.globalAlpha=.6}if(u.skel){X.fillStyle='#e9e4d4';X.beginPath();X.arc(0,-20+y,3.8,0,7);X.fill();X.fillStyle='#222';X.fillRect(-2,-21+y,1.4,1.4);X.fillRect(.8,-21+y,1.4,1.4)}}
function drawRider(u,civ,tc,d,leg,bob){const y=-bob,camel=civ==='egito'&&u.type==='cav',eagle=civ==='azt';
 if(eagle){drawHuman(u,civ,tc,d,leg,bob);X.fillStyle='#7a5a32';X.beginPath();X.moveTo(-3,-16+y);X.quadraticCurveTo(-14,-22+y,-12,-10+y);X.fill();X.beginPath();X.moveTo(3,-16+y);X.quadraticCurveTo(14,-22+y,12,-10+y);X.fill();return}
 const hc=camel?'#c9a265':u.type==='scout'?'#8a6a4a':'#5a3a24';X.fillStyle=hc;X.fillRect(-7,-9,2,9+leg*.4);X.fillRect(5,-9,2,9-leg*.4);X.fillRect(-3,-9,2,9-leg*.3);X.fillRect(2,-9,2,9+leg*.3);
 X.beginPath();X.ellipse(0,-12+y,10,5,0,0,7);X.fill();if(camel){X.beginPath();X.arc(-2,-17+y,4,Math.PI,0);X.fill()}
 X.beginPath();X.moveTo(d*7,-14+y);X.lineTo(d*12,-24+y);X.lineTo(d*15,-22+y);X.lineTo(d*10,-12+y);X.fill();X.fillStyle='#2a1a0a';X.fillRect(-d*11,-14+y,2,6);
 X.fillStyle=tc;X.fillRect(-5,-15+y,10,3);
 const skin=civ==='egito'?'#b07a4a':'#e0b08a';X.fillStyle=civ==='nord'?'#6b4a2a':'#f1ece0';X.fillRect(-3,-24+y,6,8);X.fillStyle=skin;X.beginPath();X.arc(0,-27+y,3.4,0,7);X.fill();helmet(civ,d,-28+y,tc);
 X.strokeStyle='#6b4a2a';X.lineWidth=1.4;X.beginPath();X.moveTo(-d*2,-18+y);X.lineTo(d*12,-30+y);X.stroke()}
function drawMyth(u,t,tc,d,leg,bob){const s=t.sc||1,y=-bob,c=t.col;X.scale(s,s);if(t.ghost)X.globalAlpha*=.75;
 const atk=u.cd>t.rate-.35?1:0;
 if(t.arch==='giant'){X.fillStyle=shade(c,.7);X.fillRect(-7,-14,5,14+leg*.5);X.fillRect(2,-14,5,14-leg*.5);
  X.fillStyle=c;X.beginPath();X.moveTo(-11,-14+y);X.lineTo(-13,-36+y);X.lineTo(13,-36+y);X.lineTo(11,-14+y);X.fill();X.fillStyle=shade(c,1.15);X.fillRect(-11,-36+y,8,20);
  X.fillStyle=tc;X.fillRect(-11,-20+y,22,3);
  X.fillStyle=c;X.fillRect(-17,-34+y,5,16);X.fillRect(12,-34+y,5,16);
  const hy=-42+y;
  if(t.head==='bull'){X.fillStyle='#5a3a1c';X.beginPath();X.ellipse(0,hy,7,6,0,0,7);X.fill();X.fillStyle='#e9e4d4';X.beginPath();X.moveTo(-6,hy-3);X.quadraticCurveTo(-14,hy-6,-12,hy-12);X.lineTo(-5,hy-5);X.fill();X.beginPath();X.moveTo(6,hy-3);X.quadraticCurveTo(14,hy-6,12,hy-12);X.lineTo(5,hy-5);X.fill();X.fillStyle='#c33';X.fillRect(-3,hy-1,2,2);X.fillRect(1,hy-1,2,2)}
  else if(t.head==='jackal'){X.fillStyle='#1a1a1a';X.beginPath();X.ellipse(d*2,hy,5,5,0,0,7);X.fill();X.beginPath();X.moveTo(d*3,hy);X.lineTo(d*11,hy+2);X.lineTo(d*3,hy+4);X.fill();X.beginPath();X.moveTo(-3,hy-3);X.lineTo(-2,hy-12);X.lineTo(1,hy-4);X.fill();X.beginPath();X.moveTo(2,hy-3);X.lineTo(4,hy-12);X.lineTo(5,hy-3);X.fill();X.fillStyle='#d4a72c';X.fillRect(-6,-34+y,12,3)}
  else if(t.head==='troll'){X.fillStyle=shade(c,1.1);X.beginPath();X.ellipse(0,hy+2,7,6,0,0,7);X.fill();X.fillStyle='#e9e4d4';X.fillRect(-3,hy+5,2,3);X.fillRect(1,hy+5,2,3);X.fillStyle='#ffef6a';X.fillRect(-3,hy,2,2);X.fillRect(1,hy,2,2)}
  else if(t.head==='skull'){X.fillStyle='#f1ece0';X.beginPath();X.arc(0,hy,6,0,7);X.fill();X.fillStyle='#111';X.beginPath();X.arc(-2.4,hy,1.8,0,7);X.arc(2.4,hy,1.8,0,7);X.fill();X.fillStyle='#e0b33a';for(let k=0;k<5;k++){X.fillRect(-6+k*3,hy-9-Math.abs(k-2),2,5)}}
  else if(t.head==='fire'){X.fillStyle='#3a1a0a';X.beginPath();X.arc(0,hy,6,0,7);X.fill();for(let k=0;k<6;k++){X.fillStyle=k%2?'#ff7a2a':'#ffd24a';X.beginPath();X.ellipse(-5+k*2,hy-6-Math.sin(G.t*10+k)*2,2,5,0,0,7);X.fill()}X.fillStyle='#ffd24a';X.fillRect(-3,hy-1,2,2);X.fillRect(1,hy-1,2,2)}
  else if(t.head==='cyclops'){X.fillStyle=shade(c,1.1);X.beginPath();X.arc(0,hy,7,0,7);X.fill();X.fillStyle='#fff';X.beginPath();X.arc(0,hy-1,3,0,7);X.fill();X.fillStyle='#c33';X.beginPath();X.arc(d*.8,hy-1,1.5,0,7);X.fill();X.fillStyle='#5a3a1c';X.fillRect(-5,hy+4,10,2)}
  else if(t.head==='triton'){X.fillStyle='#4dabf7';X.beginPath();X.arc(0,hy,6,0,7);X.fill();X.fillStyle='#d0ebff';X.fillRect(-3,hy-1,2,2);X.fillRect(1,hy-1,2,2);X.fillStyle='#1971c2';for(let k=0;k<3;k++){X.beginPath();X.moveTo(-5+k*4,hy-4);X.lineTo(-4+k*4,hy-11);X.lineTo(-2+k*4,hy-4);X.fill()}}
  else if(t.head==='shadow'||t.head==='ghost'){X.fillStyle=t.head==='ghost'?'#d0ebff':'#1a1a24';X.beginPath();X.arc(0,hy,6,0,7);X.fill();X.fillStyle=t.head==='ghost'?'#1c7ed6':'#b197fc';X.fillRect(-3,hy-1,2,2);X.fillRect(1,hy-1,2,2);if(t.head==='ghost'){X.fillStyle='#9aa0a6';X.beginPath();X.arc(0,hy-3,6,Math.PI,0);X.fill()}}
  else if(t.head==='medusa'){X.fillStyle='#9bc28a';X.beginPath();X.arc(0,hy,5.5,0,7);X.fill();X.strokeStyle='#2f6a2a';X.lineWidth=1.6;for(let k=0;k<7;k++){const a=-Math.PI+k*Math.PI/6;X.beginPath();X.moveTo(Math.cos(a)*5,hy+Math.sin(a)*5);X.quadraticCurveTo(Math.cos(a)*10,hy+Math.sin(a)*9+Math.sin(G.t*6+k)*2,Math.cos(a)*12,hy+Math.sin(a)*11);X.stroke()}X.fillStyle='#ffe066';X.fillRect(-3,hy-1,2,2);X.fillRect(1,hy-1,2,2)}
  else if(t.head==='stone'){X.fillStyle=shade(c,1.1);X.fillRect(-6,hy-6,12,12);X.fillStyle=shade(c,.75);X.fillRect(-6,hy+2,12,4);X.fillStyle='#ffd24a';X.fillRect(-4,hy-2,3,2);X.fillRect(1,hy-2,3,2)}
  else if(t.head==='mummy'){X.fillStyle='#e9e0c8';X.beginPath();X.arc(0,hy,6,0,7);X.fill();X.strokeStyle='#b8ad90';X.lineWidth=1;for(let k=0;k<4;k++){X.beginPath();X.moveTo(-6,hy-4+k*3);X.lineTo(6,hy-3+k*3);X.stroke()}X.fillStyle='#69db7c';X.fillRect(-3,hy-1,2,1.5);X.fillRect(1,hy-1,2,1.5)}
  else if(t.head==='falcon'){X.fillStyle='#3b5a8a';X.beginPath();X.arc(0,hy,6,0,7);X.fill();X.fillStyle='#f2c94c';X.beginPath();X.moveTo(d*4,hy);X.lineTo(d*10,hy+2);X.lineTo(d*4,hy+3);X.fill();X.fillStyle='#fff';X.fillRect(d*2,hy-2,2,2);X.fillStyle='#d4a72c';X.fillRect(-7,hy-8,14,3)}
  else if(t.head==='serpentw'){X.fillStyle='#2f9e6a';X.beginPath();X.ellipse(d*2,hy,6,5,0,0,7);X.fill();X.fillStyle='#fff';X.fillRect(d*5,hy+1,1.5,2);for(let k=0;k<5;k++){X.fillStyle=k%2?'#e03131':'#ffd43b';X.beginPath();X.ellipse(-4+k*2,hy-7,1.4,5,(k-2)*.3,0,7);X.fill()}}
  else if(t.head==='ice'){X.fillStyle='#d0ebff';X.beginPath();X.arc(0,hy,6,0,7);X.fill();X.fillStyle='#a5d8ff';for(let k=0;k<4;k++){X.beginPath();X.moveTo(-6+k*4,hy-3);X.lineTo(-5+k*4,hy-12);X.lineTo(-3+k*4,hy-3);X.fill()}X.fillStyle='#1c7ed6';X.fillRect(-3,hy-1,2,2);X.fillRect(1,hy-1,2,2)}
  // arma
  X.save();X.translate(d*15,-28+y);X.rotate(d*(atk?.9:-.3));
  if(t.wep==='axe'){X.fillStyle='#5a3a1c';X.fillRect(-1,-18,2.5,24);X.fillStyle='#cfd4da';X.beginPath();X.moveTo(0,-18);X.quadraticCurveTo(d*12,-14,0,-6);X.fill()}
  else if(t.wep==='blade'){X.fillStyle='#d4a72c';X.fillRect(-1,-2,2,6);X.fillStyle='#e9ecef';X.beginPath();X.moveTo(-1.5,-2);X.quadraticCurveTo(d*8,-12,0,-22);X.lineTo(1.5,-2);X.fill()}
  else if(t.wep==='sword'){X.fillStyle='#ffb02a';X.fillRect(-2,-30,4,32)}
  else if(t.wep==='club'){X.fillStyle=t.head==='ice'?'#a5d8ff':'#8a6a4a';X.beginPath();X.moveTo(-1.5,4);X.lineTo(-4,-20);X.lineTo(4,-20);X.lineTo(1.5,4);X.fill()}
  else if(t.wep==='rock'){X.fillStyle='#868e96';X.beginPath();X.arc(0,-6,6,0,7);X.fill()}
  else if(t.wep==='trident'){X.fillStyle='#d4a72c';X.fillRect(-1,-26,2,32);X.fillRect(-5,-28,10,2);X.fillRect(-5,-34,2,6);X.fillRect(-1,-36,2,8);X.fillRect(3,-34,2,6)}
  else if(t.wep==='bow'){X.strokeStyle='#5a3a1c';X.lineWidth=1.6;X.beginPath();X.arc(0,-8,8,-1.3,1.3);X.stroke()}
  X.restore()}
 else if(t.arch==='quad'){const L=shade(c,.7);X.fillStyle=L;[-10,-5,5,10].forEach((lx,i)=>X.fillRect(lx-1.5,-10,3,10+(i%2?leg:-leg)*.5));
  X.fillStyle=c;X.beginPath();X.ellipse(0,-14+y,15,7,0,0,7);X.fill();X.fillStyle=shade(c,1.15);X.beginPath();X.ellipse(-3,-17+y,10,3,0,0,7);X.fill();
  X.fillStyle=tc;X.fillRect(-4,-21+y,8,2);
  const hx=d*14,hy=-20+y;
  if(t.head==='lion'||t.head==='human'){X.fillStyle=t.head==='lion'?'#8a4a1a':'#d4a72c';X.beginPath();X.arc(hx,hy,8,0,7);X.fill();X.fillStyle=t.head==='human'?'#c9935a':shade(c,1.1);X.beginPath();X.arc(hx+d*1,hy+1,5,0,7);X.fill();if(t.head==='human'){X.fillStyle='#3b6fb6';X.fillRect(hx-5,hy-7,10,3)}X.fillStyle='#111';X.fillRect(hx+d*2,hy,1.5,1.5)}
  else if(t.head==='horse'||t.head==='bird'||t.head==='goat'||t.head==='boar'||t.head==='wolf'||t.head==='cat'||t.head==='frog'||t.head==='beetle'||t.head==='chimera'||t.head==='cerberus'){
   const hc=t.head==='bird'?'#f1ece0':c;
   if(t.head==='cerberus'){for(let k=-1;k<=1;k++){X.fillStyle=shade(c,1+k*.08);X.beginPath();X.ellipse(hx+k*3,hy-k*4,5,4.5,0,0,7);X.fill();X.beginPath();X.moveTo(hx+k*3+d*3,hy-k*4);X.lineTo(hx+k*3+d*9,hy-k*4+2);X.lineTo(hx+k*3+d*3,hy-k*4+3);X.fill();X.fillStyle='#ff6b2b';X.fillRect(hx+k*3+d*2,hy-k*4-2,1.6,1.6)}}
   else if(t.head==='beetle'){X.fillStyle='#1f4a3f';X.beginPath();X.ellipse(0,-15+y,15,8,0,0,7);X.fill();X.strokeStyle='#d4a72c';X.lineWidth=1.2;X.beginPath();X.moveTo(0,-23+y);X.lineTo(0,-8+y);X.stroke();X.fillStyle='#2f6a5a';X.beginPath();X.arc(hx-d*2,hy+5,5,0,7);X.fill();X.strokeStyle='#2f6a5a';X.lineWidth=2;X.beginPath();X.moveTo(hx,hy+3);X.lineTo(hx+d*8,hy-4);X.stroke()}
   else if(t.head==='frog'){X.fillStyle=shade(c,1.15);X.beginPath();X.ellipse(hx-d*2,hy+4,7,5,0,0,7);X.fill();X.fillStyle='#ffe066';X.beginPath();X.arc(hx-d*4,hy,2,0,7);X.arc(hx+d*1,hy,2,0,7);X.fill()}
   else{X.fillStyle=hc;X.beginPath();X.ellipse(hx,hy,6,5,d*.3,0,7);X.fill();
    if(t.head==='horse'){X.beginPath();X.moveTo(hx,hy);X.lineTo(hx+d*9,hy+4);X.lineTo(hx+d*8,hy+7);X.lineTo(hx-d*1,hy+4);X.fill();X.fillStyle=shade(c,.7);X.fillRect(hx-d*4-1,hy-6,2,8)}
    if(t.head==='bird'){X.fillStyle='#f2c94c';X.beginPath();X.moveTo(hx+d*4,hy-1);X.lineTo(hx+d*10,hy+1);X.lineTo(hx+d*4,hy+3);X.fill()}
    if(t.head==='goat'){X.strokeStyle='#868e96';X.lineWidth=2;X.beginPath();X.arc(hx-d*2,hy-5,4,Math.PI,Math.PI*1.9);X.stroke()}
    if(t.head==='boar'){X.fillStyle='#fff';X.fillRect(hx+d*4,hy+1,d*3,1.5);X.fillStyle='#ffd43b';for(let k=0;k<5;k++)X.fillRect(-8+k*4,-22+y,2,4)}
    if(t.head==='wolf'||t.head==='cat'||t.head==='chimera'){X.fillStyle=hc;X.beginPath();X.moveTo(hx-3,hy-3);X.lineTo(hx-2,hy-9);X.lineTo(hx,hy-4);X.fill();X.beginPath();X.moveTo(hx+2,hy-3);X.lineTo(hx+4,hy-9);X.lineTo(hx+5,hy-3);X.fill();X.beginPath();X.moveTo(hx+d*3,hy);X.lineTo(hx+d*9,hy+2);X.lineTo(hx+d*3,hy+3);X.fill()}
    if(t.head==='chimera'){X.fillStyle='#8a5a2a';X.beginPath();X.arc(hx-d*6,hy-4,4,0,7);X.fill();X.strokeStyle='#adb5bd';X.lineWidth=1.6;X.beginPath();X.arc(hx-d*7,hy-8,3,Math.PI,Math.PI*1.9);X.stroke()}
    X.fillStyle=t.head==='wolf'?'#ffd24a':'#111';X.fillRect(hx+d*2,hy-1,1.6,1.6)}
   if(t.wings){const fl=Math.sin(G.t*8+u.id)*6;X.fillStyle=t.head==='bird'?'#c9a24a':'#f8f9fa';X.beginPath();X.moveTo(-3,-18+y);X.quadraticCurveTo(-14,-34+y-fl,-24,-26+y-fl);X.quadraticCurveTo(-12,-22+y,-3,-15+y);X.fill();X.fillStyle=shade(X.fillStyle.startsWith('#')?X.fillStyle:'#dddddd',.9);X.beginPath();X.moveTo(3,-18+y);X.quadraticCurveTo(10,-32+y-fl,20,-28+y-fl);X.quadraticCurveTo(10,-22+y,3,-15+y);X.fill()}}
  else if(t.head==='croc'){X.fillStyle=c;X.beginPath();X.moveTo(hx-d*4,hy-3);X.lineTo(hx+d*12,hy+1);X.lineTo(hx-d*4,hy+4);X.fill();X.fillStyle='#fff';for(let k=0;k<4;k++)X.fillRect(hx+d*(k*3),hy+1,1,1.5);X.fillStyle='#ffd24a';X.beginPath();X.arc(hx,hy-6,3,0,7);X.fill()}
  else if(t.head==='dog'||t.head==='jaguar'){X.fillStyle=c;X.beginPath();X.ellipse(hx,hy,6,5,0,0,7);X.fill();X.beginPath();X.moveTo(hx-3,hy-3);X.lineTo(hx-2,hy-9);X.lineTo(hx,hy-4);X.fill();X.beginPath();X.moveTo(hx+2,hy-3);X.lineTo(hx+4,hy-9);X.lineTo(hx+5,hy-3);X.fill();X.fillStyle=t.head==='jaguar'?'#b197fc':'#ffd24a';X.fillRect(hx+d*2,hy-1,2,2);
   if(t.head==='jaguar'){X.fillStyle='#1a1028';for(let k=0;k<6;k++){X.beginPath();X.arc(-9+k*4,-15+y+(k%2)*2,1.4,0,7);X.fill()}}}
  X.strokeStyle=c;X.lineWidth=2.5;X.beginPath();X.moveTo(-d*14,-15+y);X.quadraticCurveTo(-d*22,-22+y,-d*18,-30+y);X.stroke();if(t.tail==='spike'){X.fillStyle='#3a2a1a';for(let k=0;k<4;k++){X.beginPath();X.moveTo(-d*18,-30+y);X.lineTo(-d*(16+k*2),-37+y);X.lineTo(-d*(19+k*1.5),-31+y);X.fill()}}
  if(t.tail==='fish'){X.fillStyle=shade(c,.85);X.beginPath();X.moveTo(-d*14,-14+y);X.quadraticCurveTo(-d*24,-6+y,-d*28,-14+y);X.lineTo(-d*24,-20+y);X.fill()}
  if(u.type==='esfinge'){X.fillStyle='#e9d9a0';X.beginPath();X.moveTo(-8,-18+y);X.quadraticCurveTo(-4,-30+y,4,-20+y);X.fill()}}
 else if(t.arch==='serpent'){const nh=t.heads||1;X.fillStyle=c;for(let k=0;k<5;k++){X.beginPath();X.ellipse(-12+k*6,-6+Math.sin(G.t*4+k)*1.5,6,4,0,0,7);X.fill()}
  X.fillStyle=shade(c,.75);X.beginPath();X.ellipse(0,-10+y,10,8,0,0,7);X.fill();
  for(let h=0;h<nh;h++){const ox=(h-(nh-1)/2)*8,sw=Math.sin(G.t*3+h)*3;X.strokeStyle=c;X.lineWidth=5;X.beginPath();X.moveTo(ox*.5,-12+y);X.quadraticCurveTo(ox+sw,-28+y,ox+d*4,-36+y+(atk&&h===0?6:0));X.stroke();
   X.fillStyle=shade(c,1.1);X.beginPath();X.ellipse(ox+d*6,-37+y+(atk&&h===0?6:0),6,4,0,0,7);X.fill();X.fillStyle='#ffd24a';X.fillRect(ox+d*7,-39+y,1.6,1.6)}
  if(t.feathers){for(let k=0;k<7;k++){X.fillStyle=k%2?'#e03131':'#ffd43b';X.beginPath();X.ellipse(-8+k*3,-20+y,1.6,6,(k-3)*.25,0,7);X.fill()}X.fillStyle='#69db7c';X.beginPath();X.moveTo(-4,-18+y);X.quadraticCurveTo(-22,-30+y,-18,-12+y);X.fill();X.beginPath();X.moveTo(4,-18+y);X.quadraticCurveTo(22,-30+y,18,-12+y);X.fill()}
  X.fillStyle=tc;X.fillRect(-5,-9+y,10,2)}
 else if(t.arch==='centaur'){const hc=t.rider?'#f8f9fa':c;X.fillStyle=shade(hc,.75);[-9,-4,4,9].forEach((lx,i)=>X.fillRect(lx-1.5,-10,3,10+(i%2?leg:-leg)*.5));X.fillStyle=hc;X.beginPath();X.ellipse(0,-13+y,12,6,0,0,7);X.fill();
  if(t.rider){X.beginPath();X.moveTo(d*8,-15+y);X.lineTo(d*13,-25+y);X.lineTo(d*16,-23+y);X.lineTo(d*11,-13+y);X.fill();X.fillStyle='#e9ecef';X.beginPath();X.moveTo(-2,-16+y);X.quadraticCurveTo(-20,-34+y,-24,-16+y);X.quadraticCurveTo(-14,-20+y,-2,-14+y);X.fill();X.fillStyle='#c9a24a';X.fillRect(-3,-28+y,6,10);X.fillStyle='#f6d2b8';X.beginPath();X.arc(0,-31+y,3.4,0,7);X.fill();X.fillStyle='#f2c94c';X.beginPath();X.arc(0,-33+y,3.6,Math.PI,0);X.fill();X.strokeStyle='#cfd4da';X.lineWidth=1.5;X.beginPath();X.moveTo(d*3,-22+y);X.lineTo(d*14,-36+y);X.stroke()}
  else{X.fillStyle='#d9a37a';X.fillRect(d*6-3,-28+y,6,14);X.beginPath();X.arc(d*6,-31+y,3.6,0,7);X.fill();X.fillStyle='#5a3a1c';X.beginPath();X.arc(d*6,-32.5+y,3.8,Math.PI,0);X.fill();X.strokeStyle='#5a3a1c';X.lineWidth=1.4;X.beginPath();X.arc(d*11,-22+y,6,-1.3,1.3);X.stroke()}
  X.fillStyle=tc;X.fillRect(-6,-16+y,8,2.4)}
 else if(t.arch==='scorp'){X.fillStyle=shade(c,.7);for(let k=0;k<3;k++){X.fillRect(-12+k*4,-6,2,6+(k%2?leg:-leg)*.3);X.fillRect(4+k*4,-6,2,6+(k%2?-leg:leg)*.3)}X.fillStyle=c;X.beginPath();X.ellipse(0,-9+y,13,6,0,0,7);X.fill();
  X.strokeStyle=c;X.lineWidth=4;X.beginPath();X.moveTo(-d*10,-10+y);X.quadraticCurveTo(-d*22,-30+y,-d*6,-34+y+(atk?8:0));X.stroke();X.fillStyle='#3a1a0a';X.beginPath();X.arc(-d*6,-34+y+(atk?8:0),3,0,7);X.fill();
  X.fillStyle='#b07a4a';X.fillRect(d*6-3,-26+y,7,14);X.beginPath();X.arc(d*7,-29+y,3.5,0,7);X.fill();X.fillStyle='#d4a72c';X.fillRect(d*7-4,-33+y,8,3);X.fillStyle=tc;X.fillRect(-6,-12+y,12,2)}
 else if(t.arch==='bird'){const fl=Math.sin(G.t*9+u.id)*9,hy=-34+Math.sin(G.t*2+u.id)*3;X.fillStyle='rgba(0,0,0,.18)';X.beginPath();X.ellipse(0,0,12,4,0,0,7);X.fill();
  X.fillStyle=shade(c,.8);X.beginPath();X.moveTo(-2,hy);X.quadraticCurveTo(-16,hy-12-fl,-28,hy-4-fl);X.quadraticCurveTo(-14,hy+2,-2,hy+4);X.fill();X.fillStyle=c;X.beginPath();X.moveTo(2,hy);X.quadraticCurveTo(16,hy-12-fl,28,hy-4-fl);X.quadraticCurveTo(14,hy+2,2,hy+4);X.fill();
  X.fillStyle=c;X.beginPath();X.ellipse(0,hy+1,6,8,0,0,7);X.fill();X.fillStyle=shade(c,1.2);X.beginPath();X.arc(d*3,hy-6,4,0,7);X.fill();X.fillStyle='#f2c94c';X.beginPath();X.moveTo(d*6,hy-7);X.lineTo(d*11,hy-5);X.lineTo(d*6,hy-4);X.fill();
  if(u.type==='fenix'||u.type==='fenixsolar'){for(let k=0;k<3;k++){X.fillStyle=k%2?'#ffd24a':'#ff6b2b';X.beginPath();X.ellipse(-d*(4+k*3),hy+8+k*3,2,6,0,0,7);X.fill()}}
  X.fillStyle=tc;X.fillRect(-3,hy+5,6,2)}
 else if(t.arch==='snake'){X.fillStyle=c;for(let k=0;k<4;k++){X.beginPath();X.ellipse(-6+k*4,-3+Math.sin(G.t*6+k+u.id)*1.5,3.5,2.5,0,0,7);X.fill()}X.beginPath();X.ellipse(d*9,-6,4,3,0,0,7);X.fill();X.fillStyle='#ffd24a';X.fillRect(d*10,-7,1.3,1.3)}}


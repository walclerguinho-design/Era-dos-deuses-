// ================= IA de fauna baseada em etologia =================
// Referências de comportamento usadas como regra de jogo:
// - distância de alerta e de fuga (flight initiation distance) por espécie, que cresce com a ameaça e diminui com a habituação a humanos;
// - efeito do tamanho do grupo: bandos maiores detectam antes ("muitos olhos") e cada indivíduo vigia menos;
// - rebanho egoísta (Hamilton): na fuga, os animais puxam para o centro do bando; alarme se espalha entre coespecíficos e, mais fraco, entre espécies;
// - orçamento de atividades: pastar, vigiar e descansar em ciclos; o líder desloca a área de uso; bandos vão beber juntos;
// - coelho congela antes de correr em zigue-zague para a toca; gazela faz "stotting" (pinote) ao iniciar a fuga;
// - lobos caçam em matilha por perseguição longa e cercam a presa; puma é caçador solitário de espreita e arrancada curta;
// - jacaré embosca animais que vão beber; javali, urso e hipopótamo avisam antes de investir (às vezes é só blefe);
// - predadores feridos recuam; predadores evitam grupos humanos; presas se reproduzem devagar até a população original.
const ETH={deer:{role:'prey',al:7,fid:4.2,coh:3,drink:[80,140],grp:1,act:[.55,.22,.23]},
 gazelle:{role:'prey',al:8.5,fid:5,coh:3,drink:[160,260],grp:1,stot:1,act:[.6,.25,.15]},
 rabbit:{role:'prey',al:5,fid:1.5,coh:2.4,freeze:1,small:1,act:[.6,.25,.15]},
 peacock:{role:'prey',al:6,fid:2,coh:2.6,display:1,small:1,act:[.55,.2,.25]},
 camel:{role:'prey',al:6,fid:2.8,coh:3.4,drink:[420,640],grp:1,act:[.5,.15,.35]},
 boar:{role:'def',al:5.5,warn:3.2,charge:1.8,coh:2.6,drink:[120,200],act:[.6,.15,.25],retreat:.35},
 wolf:{role:'pred',al:7,pack:1,coh:3,hunt:[150,240],prey:{deer:1,gazelle:.8,rabbit:.6,peacock:.6,camel:.3},act:[.3,.25,.45],avoid:3.5,retreat:.3},
 bear:{role:'def',al:6,warn:4,charge:2.3,coh:0,forage:1,act:[.55,.15,.3],retreat:.3,bluff:.35},
 puma:{role:'pred',al:7,solo:1,stalk:1,hunt:[170,280],prey:{deer:1,gazelle:.9,rabbit:.7,peacock:.8,boar:.3},act:[.25,.25,.5],avoid:4,retreat:.35},
 croc:{role:'ambush',al:4,act:[0,.3,.7]},
 hippo:{role:'terr',al:5,warn:3.6,charge:3,coh:0,act:[.4,.2,.4],bluff:.3}};
const FA_IDX=new Map();let FA_IDXT=-1;
function faById(id){if(!G)return null;if(G.t-FA_IDXT>1||FA_IDXT>G.t){FA_IDX.clear();for(const o of G.units)if(o.cls==='animal'&&!o.dead)FA_IDX.set(o.id,o);FA_IDXT=G.t}const o=FA_IDX.get(id);return o&&!o.dead?o:null}
function faFace(u,o){if(Math.abs((o.x-o.y)-(u.x-u.y))>.05)u.dir=(o.x-o.y)>(u.x-u.y)?1:-1}
function faLeader(u){const E=ETH[u.type];if(!E||!E.coh)return u;if(u.herd===undefined){let best=null;for(const o of nearUnits(u.x,u.y,5))if(o!==u&&o.type===u.type&&!o.dead&&o.herd!==undefined){const l=faById(o.herd);if(l){best=o;break}}u.herd=best?best.herd:u.id}
 let l=faById(u.herd);if(!l){let nb=null;for(const o of nearUnits(u.x,u.y,E.coh*2))if(o!==u&&o.type===u.type&&!o.dead&&faById(o.herd)){nb=o;break}u.herd=nb?nb.herd:u.id;l=faById(u.herd)||u}return l}
function faThreat(u,o,E){if(o===u||o.dead||o.hidden)return 0;if(isPl(o.team)&&o.cls!=='boat')return o.cls==='vil'?1:1.25;
 if(o.cls==='animal'){const O=ETH[o.type];if(!O)return 0;if(O.role==='pred'&&O.prey&&O.prey[u.type])return o.ast==='hunt'?(o.pose==='s'?.45:1.4):.6;if(o.type==='croc'&&E.role==='prey')return .5;if(o.type==='hippo'&&u.type!=='hippo'&&E.role!=='pred')return .4}return 0}
function faScan(u,E){const out={d:1e9,o:null,w:0,n:1,cx:u.x,cy:u.y,hum:0,lone:null};let sx=u.x,sy=u.y;
 for(const o of nearUnits(u.x,u.y,Math.max(E.al,E.coh*1.6||0))){if(o===u||o.dead)continue;const d=hyp(o.x-u.x,o.y-u.y);
  if(o.type===u.type&&d<(E.coh||0)*1.6){out.n++;sx+=o.x;sy+=o.y}
  if(isPl(o.team)&&!o.hidden&&o.cls!=='boat'&&d<(E.avoid||5)){out.hum++;if(!out.lone||d<hyp(out.lone.x-u.x,out.lone.y-u.y))out.lone=o}
  const w=faThreat(u,o,E);if(w>0){const de=d/w;if(de<out.d){out.d=de;out.o=o;out.w=w;out.rd=d}}}
 out.cx=sx/out.n;out.cy=sy/out.n;return out}
function faFlee(u,sx,sy,dur){const sm=ETH[u.type]&&ETH[u.type].small;u.ast='flee';u.fx=sx;u.fy=sy;u.fleeT=G.t+(sm?1.3+R()*.5:(dur||2.6+R()));u.fleeS=G.t;u.pose='';u.wg=null}
function faAlarm(u,sx,sy,r,cross){for(const o of nearUnits(u.x,u.y,r)){if(o===u||o.dead||o.cls!=='animal')continue;const O=ETH[o.type];if(!O||O.role!=='prey')continue;if(o.type===u.type){if(o.ast!=='flee')faFlee(o,sx,sy)}else if(cross&&o.ast!=='flee'&&o.ast!=='alert'){o.ast='alert';o.alT=G.t+1.5;o.alO=null;o.pose='a'}}}
function faWaterSpot(u,r){const fx=u.x|0,fy=u.y|0;for(let k=2;k<=r;k++){const c=[];for(let yy=fy-k;yy<=fy+k;yy+=1)for(let xx=fx-k;xx<=fx+k;xx++){if(Math.max(Math.abs(xx-fx),Math.abs(yy-fy))!==k)continue;if((xx*7+yy*13+k)%3)continue;c.push([xx+.5,yy+.5])}
  for(const [px,py] of c)if(inMap(px,py)&&!isWater(px,py)&&nearWater(px,py,1.1)&&spotOK(u.type,px,py,u,true))return{x:px,y:py}}return null}
function faNearBld(x,y,r){for(const b of G.blds)if(isPl(b.team)&&hyp(b.x-x,b.y-y)<r+b.s/2)return true;return false}
function faAct(u,E,n){const w=E.act||[.5,.2,.3],vig=w[1]/Math.sqrt(Math.max(1,n));const s=w[0]+vig+w[2];let r=R()*s;
 if(r<w[0]){u.act='graze';u.actT=G.t+4+R()*7}else if(r<w[0]+vig){u.act='vigil';u.actT=G.t+2+R()*3}else{u.act='rest';u.actT=G.t+10+R()*16}
 if(E.display&&u.act==='vigil'&&R()<.5){u.act='display';u.actT=G.t+3+R()*3}}
function faPrey(u,E,sc){let best=null,bs=1e9;for(const o of nearUnits(u.x,u.y,14)){if(o.dead||o.cls!=='animal'||!E.prey[o.type])continue;const d=hyp(o.x-u.x,o.y-u.y);let iso=0;for(const q of nearUnits(o.x,o.y,2.5))if(q!==o&&q.type===o.type&&!q.dead)iso++;
  const s=(d+(o.hp/UT[o.type].hp)*4+iso*1.2-(o.young?3:0))/E.prey[o.type];if(s<bs){bs=s;best=o}}return best}

function animalHurt(e,src){const t=UT[e.type],E=ETH[e.type]||{role:'prey'};e.hab=0;const sx=src&&src.x!==undefined?src.x:e.x+R()-.5,sy=src&&src.y!==undefined?src.y:e.y+R()-.5;
 if(E.role==='prey'){faFlee(e,sx,sy,E.freeze?3.2:2.8);faAlarm(e,sx,sy,E.small?E.coh*1.2:7,!E.small);return}
 const hpR=e.hp/t.hp;if(E.retreat&&hpR<E.retreat){faFlee(e,sx,sy,3.5);return}
 const real=src&&src.x!==undefined&&!src.s&&!src.dead&&src!==e&&(src.cls==='animal'||(src.team!==undefined&&isPl(src.team)));
 if(real&&e.ast!=='attack')startAtk(e,src);
 if(real&&e.type==='wolf')nearUnits(e.x,e.y,6).forEach(o=>{if(o.type==='wolf'&&!o.dead&&o.ast!=='attack'&&o!==e)startAtk(o,src)})}
function unstick(u){const st=u.ast||'graze';
 if(st==='attack'){u.ast='return';u.tgt=null}
 else if(st==='return'){if(u.stk<1.6)return;u.home={x:u.x,y:u.y};u.ast='graze';u.calm=G.t+3;u.wg=null}
 else if(st==='flee'){for(let k=0;k<10;k++){const a=R()*6.283;if(aFreeT(u.type,u.x+Math.cos(a)*1.6,u.y+Math.sin(a)*1.6)){u.fx=u.x-Math.cos(a)*3;u.fy=u.y-Math.sin(a)*3;break}}}
 else if(st==='drink'||st==='hunt'||st==='feed'||st==='avoid'){if(u.stk<1.2)return;u.ast='graze';u.tgt=null;u.wg=null;if(st==='drink')u.thirst=20+R()*20}
 else u.wg=null;u.stk=0;u.lastO=0}

function animalTick0(u,dt){faPopTick();const t=UT[u.type],E=ETH[u.type]||ETH.deer;u.moving=false;if(!u.home)u.home={x:u.x,y:u.y};u.cd-=dt;
 if(u.stam===undefined){u.stam=1;u.hab=0;u.thirst=E.drink?E.drink[0]*R():1e9;u.hung=E.hunt?E.hunt[0]*(.3+R()*.7):1e9;u.actT=0;u.scanT=R()*.5}
 if(u.young&&G.t>u.young)u.young=0;
 u.thirst-=dt;u.hung-=dt;if(u.ast!=='flee')u.stam=Math.min(1,u.stam+dt*.06);
 // varredura do ambiente (escalonada)
 u.scanT-=dt;let sc=u.sc0;if(u.scanT<=0){u.scanT=.45+R()*.15;sc=u.sc0=faScan(u,E);
  if(u.lastD!==undefined&&sc.o&&isPl(sc.o.team)&&sc.rd>=u.lastD-.1&&u.ast==='alert')u.hab=Math.min(.55,(u.hab||0)+.02);u.lastD=sc.o?sc.rd:undefined;
  faDecide(u,E,t,sc)}
 faRun(u,E,t,dt,sc)}

function faDecide(u,E,t,sc){const st=u.ast||'graze';if(st==='attack'||st==='return'||st==='flee'&&G.t<u.fleeT)return;
 const thr=sc&&sc.o,d=thr?sc.d:1e9,rd=thr?sc.rd:1e9;
 if(E.role==='prey'){if(st==='feed')return;
  const alD=E.al*(1+Math.min(sc.n-1,6)*.07),fid=E.fid*(1-(isPl(thr&&thr.team)?(u.hab||0):0))*(sc.w>1?1.25:1);
  if(thr&&d<fid){if(E.freeze&&st!=='freeze'&&st!=='flee'&&rd>fid*.55&&!(u.frzDone>G.t)){u.ast='freeze';u.frzT=G.t+1.4+R()*1.6;u.frzDone=G.t+8;u.pose='f';faFace(u,thr);return}
   if(st==='freeze'&&rd>fid*.55&&G.t<u.frzT)return;
   faFlee(u,thr.x,thr.y);faAlarm(u,thr.x,thr.y,E.small?E.coh*1.2:E.coh*2.2,!E.small);return}
  if(thr&&d<alD&&st!=='drink'){if(st!=='alert'&&st!=='freeze'){u.ast='alert';u.alT=G.t+1.2+R()*1.6;u.pose='a'}u.alO=thr;faFace(u,thr);return}
  if(st==='alert'&&G.t>u.alT){u.ast='graze';u.pose='';u.actT=0}if(st==='freeze'&&G.t>u.frzT){u.ast='graze';u.pose=''}return}
 if(E.role==='def'||E.role==='terr'){if(st==='feed')return;
  let o=thr;if(E.role==='terr'){const hw=hyp(u.x-u.home.x,u.y-u.home.y)<3.5;if(!hw)o=null}
  if(o&&rd<E.warn){if(st!=='warn'){u.ast='warn';u.wnT=G.t+1.1+R()*.9;u.pose=u.type==='boar'?'a':'d';u.wnO=o}faFace(u,o);
   if(rd<E.charge||G.t>u.wnT&&rd<E.warn*.85){u.pose='';if(E.bluff&&R()<E.bluff){u.ast='bluff';u.blT=G.t+.8;u.tgt=o}else startAtk(u,o)}return}
  if(st==='warn'){u.ast='graze';u.pose='';u.actT=0}return}
 if(E.role==='pred'){const hpR=u.hp/t.hp;
  // evita grupos humanos (recua), mas defende a presa abatida de curto alcance
  if(sc.hum>=(E.pack?3:2)&&st!=='attack'){const L=sc.lone;if(L){u.ast='avoid';u.fx=L.x;u.fy=L.y;u.avT=G.t+2.5;u.pose='';u.tgt=null}return}
  if(st==='feed'&&sc.lone&&hyp(sc.lone.x-u.x,sc.lone.y-u.y)<2.4){startAtk(u,sc.lone);return}
  const pack=E.pack?sc.n:1,hungry=u.hung<(E.hunt?E.hunt[0]*.4:0);
  // ataque a humano isolado: lobos em matilha com fome; puma de emboscada a aldeão sozinho
  if(sc.lone&&sc.hum===1&&(hungry||u.hung<0)&&st!=='hunt'&&(E.pack?pack>=2:sc.lone.cls==='vil')&&hpR>.6){const L=sc.lone;if(E.stalk){u.ast='hunt';u.tgt=L;u.huntT=G.t;u.burst=0}else{startAtk(u,L);for(const o of nearUnits(u.x,u.y,5))if(o.type===u.type&&!o.dead&&o!==u&&o.ast!=='attack')startAtk(o,L)}return}
  if(st==='graze'&&u.hung<=0&&faLeader(u)===u){const p=faPrey(u,E,sc);if(p){u.ast='hunt';u.tgt=p;u.huntT=G.t;u.burst=0;u.pose=E.stalk?'s':'';if(E.pack)for(const o of nearUnits(u.x,u.y,8))if(o.type===u.type&&!o.dead&&o!==u&&(o.ast||'graze')==='graze'){o.ast='hunt';o.tgt=p;o.huntT=G.t;o.burst=0}}else u.hung=8+R()*10}
  return}
 if(E.role==='ambush'){if(st!=='graze')return;for(const o of nearUnits(u.x,u.y,2.8)){if(o.dead||o===u||o.cls!=='animal'||o.type==='croc'||o.type==='hippo')continue;if(o.ast==='drink'||hyp(o.x-u.x,o.y-u.y)<1.4){startAtk(u,o);return}}
  if(!(u.calm>G.t)){const e=nearUnits(u.x,u.y,t.ar).find(o=>isPl(o.team)&&!o.dead&&!o.hidden&&hyp(o.x-u.home.x,o.y-u.home.y)<t.leash+1.5);if(e)startAtk(u,e)}}}

function faRun(u,E,t,dt,sc){const st=u.ast||'graze';
 switch(st){
 case'flee':{if(G.t>u.fleeT){const s2=faScan(u,E);u.sc0=s2;if(s2.o&&s2.d<E.al){u.ast='alert';u.alT=G.t+1.2;u.pose='a';faFace(u,s2.o)}else{u.ast='graze';u.pose='';u.actT=0;if(faLeader(u)===u)u.home={x:u.x,y:u.y}}u.wg=null;break}
  let ax=u.x-u.fx,ay=u.y-u.fy;const d=hyp(ax,ay)||1;ax/=d;ay/=d;
  if(E.grp&&sc&&sc.n>1){const hx=sc.cx-u.x,hy=sc.cy-u.y,hd=hyp(hx,hy);if(hd>.6){ax=ax*.7+hx/hd*.3;ay=ay*.7+hy/hd*.3}}
  if(E.freeze){const bx=u.home.x-u.x,by=u.home.y-u.y,bd=hyp(bx,by);if(bd>.8&&(bx*ax+by*ay)/bd>-.2){ax=ax*.4+bx/bd*.6;ay=ay*.4+by/bd*.6}}
  if(t.beh==='zigzag'||E.freeze){const z=Math.sin(G.t*7+u.id)*1.2,c=Math.cos(z),s=Math.sin(z);const nx=ax*c-ay*s;ay=ax*s+ay*c;ax=nx}
  u.stam=Math.max(0,u.stam-dt*(E.small?.25:E.role==='prey'?.09:.12));const sp=t.fs*(.55+.45*u.stam);
  u.pose=E.stot&&G.t-u.fleeS<.9?'k':'';
  if(aMove(u,u.x+ax*2,u.y+ay*2,sp,dt)<0){u.fx=u.x-ay;u.fy=u.y+ax}break}
 case'alert':case'freeze':case'warn':{if(u.alO&&!u.alO.dead&&st==='alert')faFace(u,u.alO);break}
 case'bluff':{const o=u.tgt;if(!o||o.dead||G.t>u.blT){u.ast='return';u.tgt=null;break}aMove(u,o.x,o.y,t.fs,dt);break}
 case'avoid':{if(G.t>u.avT){u.ast='graze';u.home={x:u.x,y:u.y};u.actT=0;break}let ax=u.x-u.fx,ay=u.y-u.fy;const d=hyp(ax,ay)||1;if(aMove(u,u.x+ax/d*2,u.y+ay/d*2,t.fs*.7,dt)<0){u.fx=u.x+ay;u.fy=u.y-ax}break}
 case'drink':{if(!u.dk){u.ast='graze';break}const r=aMove(u,u.dk.x,u.dk.y,t.spd*.9,dt);if(r!==0&&!u.dkT){u.dkT=G.t+5+R()*3}if(u.dkT){u.pose='g';u.moving=false;if(G.t>u.dkT){u.dk=null;u.dkT=0;u.thirst=E.drink[0]+R()*(E.drink[1]-E.drink[0]);u.ast='graze';u.pose='';u.wg={x:u.home.x,y:u.home.y}}}break}
 case'hunt':{const p=u.tgt;if(!p||p.dead){const c=G.res.find(r=>r.k==='carcass'&&hyp(r.x-u.x,r.y-u.y)<3.5);if(c){u.ast='feed';u.car=c;u.fdT=G.t+18+R()*12}else{u.ast='graze';u.hung=10+R()*10}u.tgt=null;u.pose='';break}
  if(p.hidden||G.t-u.huntT>(E.pack?16:12)||hyp(p.x-u.x,p.y-u.y)>14){u.ast='graze';u.tgt=null;u.pose='';u.hung=12+R()*15;u.home={x:u.x,y:u.y};break}
  const d=hyp(p.x-u.x,p.y-u.y)-UT[p.type].r-t.r;
  if(d<=.3){u.pose='';faFace(u,p);if(u.cd<=0){u.cd=t.rate;u.bite=G.t;dmg(p,t.atk,u);vfxBite(u,p)}break}
  let tx=p.x,ty=p.y;if(E.pack&&d>1.6){const px=-(p.y-u.y),py=p.x-u.x,pl=hyp(px,py)||1,s=(u.id%2?1:-1)*1.3;tx+=px/pl*s;ty+=py/pl*s}
  let sp;if(E.stalk){if(!u.burst&&d<2.8){u.burst=G.t}if(u.burst){u.pose='';sp=t.fs*1.18;if(G.t-u.burst>4){u.ast='graze';u.tgt=null;u.hung=20+R()*20;u.act='rest';u.actT=G.t+15;break}}else{u.pose='s';sp=t.spd*.45}}
  else sp=d>5?t.spd*.8:t.fs*.97*(.6+.4*u.stam);if(!E.stalk&&d<=5)u.stam=Math.max(0,u.stam-dt*.04);
  aMove(u,tx,ty,sp,dt);break}
 case'feed':{const c=u.car;if(!c||!G.res.includes(c)||c.amt<=4||G.t>u.fdT){u.ast='graze';u.car=null;u.pose='';u.hung=E.hunt?E.hunt[0]+R()*(E.hunt[1]-E.hunt[0]):60;u.act='rest';u.actT=G.t+20+R()*15;u.home={x:u.x,y:u.y};break}
  if(hyp(c.x-u.x,c.y-u.y)>.7){aMove(u,c.x,c.y,t.spd*.8,dt);u.pose=''}else{u.pose='g';faFace(u,c);c.amt=Math.max(4,c.amt-dt*.7)}break}
 case'attack':{const e=u.tgt,hd=hyp(u.x-u.home.x,u.y-u.home.y);
  if(!e||e.dead){if(e&&e.dead&&(E.role==='pred'||E.role==='ambush')){const c=G.res.find(r=>r.k==='carcass'&&hyp(r.x-u.x,r.y-u.y)<3);if(c){u.ast='feed';u.car=c;u.fdT=G.t+15+R()*10;u.tgt=null;break}}u.ast='return';u.tgt=null;break}
  if(e.hidden||hd>t.leash*(E.role==='pred'?1.6:1)||G.t-u.atkT>(t.chase||10)){u.ast='return';u.tgt=null;break}
  const d=hyp(e.x-u.x,e.y-u.y)-UT[e.type].r-t.r;
  if(d<=.3){faFace(u,e);if(u.cd<=0){u.cd=t.rate;u.bite=G.t;dmg(e,t.atk,u);vfxBite(u,e)}}
  else{const sp=t.beh==='ambush'&&G.t-u.atkT<1.6?t.fs:t.fs*(t.beh==='ambush'?.6:.85);aMove(u,e.x,e.y,sp,dt)}u.pose='';break}
 case'return':{u.pose='';const r=aMove(u,u.home.x,u.home.y,t.fs*.6,dt);if(r===1||hyp(u.x-u.home.x,u.y-u.home.y)<.5||r<0&&hyp(u.x-u.home.x,u.y-u.home.y)<1.5){u.ast='graze';u.calm=G.t+(t.beh==='ambush'?3:4);u.wg=null}break}
 default:{faIdle(u,E,t,dt,sc)}}}

function faIdle(u,E,t,dt,sc){const L=faLeader(u),n=sc?sc.n:1;
 // ida à água em bando (o líder escolhe o ponto)
 if(E.drink&&u.thirst<=0&&L===u){const w=faWaterSpot(u,14);if(w){const mem=[u];if(E.coh)for(const o of nearUnits(u.x,u.y,E.coh*2))if(o!==u&&o.type===u.type&&!o.dead&&(o.ast||'graze')==='graze')mem.push(o);
   mem.forEach((o,i)=>{o.ast='drink';o.dk={x:w.x+(i?(R()-.5)*1.4:0),y:w.y+(i?(R()-.5)*1.4:0)};o.dkT=0;o.pose='';const p=animalSpot(o.type,o.dk.x,o.dk.y,o,true);if(p)o.dk=p});return}u.thirst=40+R()*40}
 if(E.drink&&u.thirst<-60)u.thirst=E.drink[0];
 if(G.t>(u.actT||0)){faAct(u,E,n);u.wg=null;
  // o líder desloca a área de uso de vez em quando, evitando estruturas humanas
  if(L===u&&u.act==='graze'&&R()<.18&&t.beh!=='ambush'&&!t.amph){for(let k=0;k<6;k++){const a=R()*6.283,r=2+R()*3,nx=u.home.x+Math.cos(a)*r,ny=u.home.y+Math.sin(a)*r;if(inMap(nx,ny)&&aPass(u,nx,ny)&&!faNearBld(nx,ny,6)){u.home={x:nx,y:ny};u.wg={x:nx,y:ny};u.wgF=1;break}}}
  if(u.act==='graze'&&E.forage&&R()<.4){const fx=u.x|0,fy=u.y|0;outer:for(let yy=fy-5;yy<=fy+5;yy++)for(let xx=fx-5;xx<=fx+5;xx++){if(!inMap(xx,yy))continue;const r=G.resAt[yy*N+xx];if(r&&r.k==='bush'){const p=animalSpot(u.type,r.x+.9,r.y+.6,u,true);if(p){u.wg=p;u.wgF=1;break outer}}}}}
 const act=u.act||'graze';
 if(u.wg){const gw=act==='graze'&&!u.wgF&&E.role!=='pred'&&t.beh!=='ambush'&&u.type!=='rabbit';u.pose=gw?'g':'';if(aMove(u,u.wg.x,u.wg.y,t.spd*(u.type==='rabbit'?1.4:gw?.4:.6),dt)!==0){u.wg=null;u.wgF=0}return}
 if(act==='rest'){u.pose=t.beh==='ambush'&&!isWater(u.x,u.y)&&u.id%3===0?'d':'r';return}
 if(act==='vigil'){u.pose='a';return}
 if(act==='display'){u.pose='d';return}
 // pastando: passos curtos em volta do centro do bando
 u.pose=E.role==='pred'||t.beh==='ambush'?'':'g';
 if(R()<dt*(u.type==='rabbit'?.5:.22)){const c=L!==u&&E.coh?{x:L.x,y:L.y}:u.home,rr=E.coh?E.coh*.7:(t.amph?1.6:3),a=R()*6.283,r=.4+R()*rr,nx=c.x+Math.cos(a)*r,ny=c.y+Math.sin(a)*r;
  if(aPass(u,nx,ny)&&(!t.amph||nearWater(nx,ny,1.4))&&(t.beh!=='ambush'||nearWater(nx,ny,1)))u.wg={x:nx,y:ny}}}

// dinâmica populacional: nascimentos lentos até a população inicial
let FA_POP=null,FA_POPT=0;
function faPopTick(){if(!G)return;if(!FA_POP||FA_POP.g!==G){FA_POP={g:G,init:{}};for(const u of G.units)if(u.cls==='animal'&&!u.dead)FA_POP.init[u.type]=(FA_POP.init[u.type]||0)+1;FA_POPT=G.t;return}
 if(G.t-FA_POPT<25)return;FA_POPT=G.t;const cnt={};const by={};for(const u of G.units)if(u.cls==='animal'&&!u.dead){cnt[u.type]=(cnt[u.type]||0)+1;(by[u.type]=by[u.type]||[]).push(u)}
 for(const k in FA_POP.init){const E=ETH[k];if(!E||!(cnt[k]<FA_POP.init[k]))continue;if(R()>(E.role==='pred'?.12:.35))continue;const list=(by[k]||[]).filter(o=>!o.young&&(o.ast||'graze')==='graze');if(list.length<2)continue;
  const m=list[(R()*list.length)|0];const p=animalSpot(k,m.x+(R()-.5)*1.2,m.y+(R()-.5)*1.2,null);if(!p)continue;const c=spawnUnit(k,2,p.x,p.y);c.home={x:m.home.x,y:m.home.y};c.herd=m.herd;c.young=G.t+90;c.hp=Math.round(UT[k].hp*.6)}}

// texto do painel: porte, carne e o que o animal está fazendo
function faInfo(u){const t=UT[u.type],E=ETH[u.type]||{},f=t.food,porte=f<60?'pequeno':f<200?'médio':'grande';
 const st=u.ast||'graze',a=u.act||'graze',S={alert:'em alerta',flee:'fugindo',freeze:'paralisado',drink:'bebendo água',hunt:'caçando'+(u.tgt?' '+lc(unitNameSafe(u.tgt)):''),feed:'comendo',warn:'ameaçando',bluff:'investindo',attack:'atacando',avoid:'evitando humanos',return:'voltando'};
 const doing=S[st]||(a==='rest'?'descansando':a==='vigil'?'vigiando':a==='display'?'exibindo-se':E.role==='pred'||E.role==='ambush'?'rondando':'pastando');
 const dang=E.role==='pred'||E.role==='def'||E.role==='terr'||E.role==='ambush';return 'Animal selvagem · porte '+porte+' · 🍖 '+f+' de carne · '+doing+(dang?' · ⚠ perigoso: leve 3+ aldeões ou soldados':'')}

// ================= VFX e SFX de coleta e combate =================
// Partículas em coordenadas do mundo (x,y em tiles, z em px), ordenadas com unidades/prédios, com sombra no chão e reaproveitadas (pool).
function vOn(x,y){const s=toScreen(x,y);return s.x>-90&&s.x<vw+90&&s.y>-140&&s.y<vh+140}
const VFXP=[];const SOFTC={},PSPRC={};
// lascas/estilhaços/folhas pré-renderizados em 8 ângulos (desenho rápido por drawImage)
function pSpr(k,col,rb){const key=k+col+rb;let c=PSPRC[key];if(c)return c;c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.translate(16,16);x.scale(4,4);x.rotate(rb*Math.PI/8);x.fillStyle=col;
 if(k==='chip'){x.fillRect(-1.8,-.7,3.6,1.4);x.fillStyle='rgba(60,36,14,.45)';x.fillRect(-1.8,.1,3.6,.6)}else if(k==='leaf'){x.beginPath();x.ellipse(0,0,2,.9,0,0,7);x.fill();x.strokeStyle='rgba(20,40,10,.4)';x.lineWidth=.25;x.beginPath();x.moveTo(-2,0);x.lineTo(2,0);x.stroke()}
 else{x.beginPath();x.moveTo(-2,1);x.lineTo(-.4,-1.6);x.lineTo(2,-.2);x.lineTo(.6,1.4);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.25;x.stroke()}return PSPRC[key]=c}
function softSpr(col){let c=SOFTC[col];if(c)return c;c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,col);g.addColorStop(.55,col.replace(/[\d.]+\)$/,m=>(parseFloat(m)*.45).toFixed(2)+')'));g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return SOFTC[col]=c}const VFX_MAX=window.PLATFORM==='MOBILE'?110:300;
const VFXQ={q:1,ft:16,t:0};
function vfxNew(o){if(!G)return null;if(VFXQ.q<1&&o.k!=='slash'&&o.k!=='flash'&&o.k!=='ring'&&o.k!=='smoke'&&Math.random()>VFXQ.q)return null;if(!G.vfx)G.vfx=[];if(G.vfx.length>=VFX_MAX){let mi=0,ml=1e9;for(let i=0;i<G.vfx.length;i+=7){if(G.vfx[i].life<ml){ml=G.vfx[i].life;mi=i}}const old=G.vfx[mi];G.vfx[mi]=G.vfx[G.vfx.length-1];G.vfx.pop();VFXP.push(old)}
 const p=VFXP.pop()||{};p.k=o.k;p.x=o.x;p.y=o.y;p.z=o.z||0;p.vx=o.vx||0;p.vy=o.vy||0;p.vz=o.vz||0;p.g=o.g===undefined?70:o.g;p.life=p.max=o.life||1;p.sz=o.sz||2;p.col=o.col||'#fff';p.rot=o.rot===undefined?Math.random()*6.28:o.rot;p.vr=o.vr===undefined?(Math.random()-.5)*14:o.vr;
 p.bn=o.bn===undefined?.3:o.bn;p.sh=o.sh!==false;p.r=o.r||0;p.gr=o.gr||0;p.a=o.a||0;p.dk=o.dk===undefined?.3:o.dk;p.drag=o.drag===undefined?1.2:o.drag;p.tg=o.tg||null;p.seed=Math.random()*6.28;p.al=o.al===undefined?1:o.al;p.rest=false;G.vfx.push(p);return p}
const rr=(a,b)=>a+Math.random()*(b-a);
function vfxTick(dt){if(!G||!G.vfx)return;const V=G.vfx;for(let i=V.length-1;i>=0;i--){const p=V[i];p.life-=dt;if(p.life<=0){V[i]=V[V.length-1];V.pop();VFXP.push(p);continue}
  const dr=Math.exp(-p.drag*dt);
  switch(p.k){
  case'dust':p.r+=p.gr*dt;p.gr*=Math.exp(-1.6*dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vx*=dr;p.vy*=dr;p.vz*=Math.exp(-.8*dt);break;
  case'smoke':p.r+=p.gr*dt;p.gr*=Math.exp(-.5*dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz*=Math.exp(-.12*dt);break;
  case'ring':p.r+=p.gr*dt;p.gr*=Math.exp(-2*dt);break;
  case'slash':case'flash':break;
  case'ember':p.x+=p.vx*dt+Math.sin(p.seed+p.life*9)*.15*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz*=Math.exp(-.5*dt);break;
  case'gain':{const t=p.tg;if(t&&!t.dead){const k=Math.min(1,dt*7);p.x+=(t.x-p.x)*k;p.y+=(t.y-p.y)*k;p.z+=(14-p.z)*k}break}
  case'leaf':p.vz=Math.max(p.vz-p.g*dt,-9);p.x+=(p.vx+Math.sin(p.seed+p.life*6)*.5)*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vx*=dr;p.vy*=dr;p.rot+=p.vr*dt;if(p.z<=0){p.z=0;p.vx=p.vy=p.vz=0;p.vr=0}break;
  default:if(p.rest)break;p.vz-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=p.vr*dt;
   if(p.z<=0){p.z=0;if(p.bn>0&&p.vz<-6){p.vz=-p.vz*p.bn;p.vx*=.5;p.vy*=.5;p.vr*=.5}else{p.vz=0;p.vx*=.3;p.vy*=.3;p.vr=0;p.rest=true;p.life=Math.min(p.life,.45);p.max=Math.max(p.life,.01)*2.6}}}}}
// insere as partículas na lista ordenada por profundidade
function vfxItems(items){if(!G)return;{const now=performance.now();if(VFXQ.t&&now-VFXQ.t<200)VFXQ.ft=VFXQ.ft*.94+(now-VFXQ.t)*.06;VFXQ.t=now;VFXQ.q=clamp((23-VFXQ.ft)/6,.25,1)}const V=G.vfx||[],gnd=[];for(const p of V){if(!vOn(p.x,p.y))continue;const i=(clamp(p.y|0,0,N-1))*N+clamp(p.x|0,0,N-1);if(G.vis[i]!==2)continue;if(p.k==='ring'||p.rest||(p.z<=0&&p.k==='leaf')){gnd.push(p);continue}items.push([depthKey(p.x,p.y,p.x+p.y+p.dk),vfxDraw,p])}
 if(gnd.length)items.push([-1e12,()=>{for(const p of gnd)vfxDraw(p)}]);
 for(const q of G.parts){if(!vOn(q.x,q.y))continue;items.push([depthKey(q.x,q.y,q.x+q.y+.35),partDraw,q])}}
function partDraw(q){const s=toScreenW(q.x,q.y),a=Math.min(1,q.life*2.2);if(q.z>.5){X.globalAlpha=a*.22;X.fillStyle='#000';X.beginPath();X.ellipse(s.x,s.y,q.sz*.7,q.sz*.35,0,0,7);X.fill()}X.globalAlpha=a;X.fillStyle=q.col;X.beginPath();X.arc(s.x,s.y-q.z,q.sz*.55,0,7);X.fill();X.globalAlpha=1}
function vfxDraw(p){const s=toScreenW(p.x,p.y),f=p.life/p.max,fade=Math.min(1,f*2.6)*p.al,sy=s.y-p.z;
 if(p.sh&&p.z>2&&p.sz>1.6&&(p.k==='chip'||p.k==='shard'||p.k==='debris')){X.globalAlpha=fade*.3*Math.max(.2,1-p.z/50);X.drawImage(softSpr('rgba(0,0,0,.8)'),s.x-p.sz,s.y-p.sz*.45,p.sz*2,p.sz*.9)}
 X.globalAlpha=fade;
 switch(p.k){
 case'chip':case'leaf':case'shard':case'debris':{const rb=((Math.round(p.rot/(Math.PI/8))%8)+8)%8,k=p.sz/2,c=pSpr(p.k==='debris'?'shard':p.k,p.col,rb),w=Math.round(16*k);X.drawImage(c,Math.round(s.x-w/2),Math.round(sy-w/2),w,w);if(p.a&&p.k==='shard'){X.fillStyle='rgba(255,250,220,.85)';X.fillRect(s.x-p.sz*.2,sy-p.sz*.5,p.sz*.5,p.sz*.3)}break}
 case'drop':X.fillStyle=p.col;X.beginPath();X.ellipse(s.x,sy,p.sz*.55,p.sz*.55+Math.min(1.2,Math.abs(p.vz)*.03),0,0,7);X.fill();break;
 case'dust':case'smoke':{const r=Math.max(.5,p.r),ky=p.k==='dust'?.62:1;X.globalAlpha=fade*(p.k==='smoke'?.27:.6)*Math.min(1,(p.max-p.life)*(p.k==='smoke'?3:8));X.drawImage(softSpr(p.col),s.x-r,sy-r*ky,r*2,r*2*ky);break}
 case'ring':X.strokeStyle=p.col;X.lineWidth=1;X.beginPath();X.ellipse(s.x,s.y,p.r,p.r*.48,0,0,7);X.stroke();break;
 case'spark':{X.globalCompositeOperation='lighter';const L=p.sz*2.2,vx=(p.vx-p.vy)*TW/2,vy=(p.vx+p.vy)*TH/2-p.vz,m=Math.hypot(vx,vy)||1;X.strokeStyle=p.col;X.lineWidth=1;X.beginPath();X.moveTo(s.x,sy);X.lineTo(s.x-vx/m*L,sy-vy/m*L);X.stroke();X.globalCompositeOperation='source-over';break}
 case'ember':X.globalCompositeOperation='lighter';X.fillStyle=p.col;X.beginPath();X.arc(s.x,sy,p.sz*.5,0,7);X.fill();X.globalCompositeOperation='source-over';break;
 case'flash':{X.globalCompositeOperation='lighter';const r=p.sz*(1.4-f*.4);X.globalAlpha=f*p.al;X.drawImage(softSpr(p.col),s.x-r,sy-r,r*2,r*2);X.globalCompositeOperation='source-over';break}
 case'slash':{const prog=1-f,R0=p.r,a0=p.a-1.1+prog*.5,a1=p.a+1.1*Math.min(1,prog*2.4);X.lineCap='round';for(let k=0;k<3;k++){X.globalAlpha=f*(.75-k*.22)*p.al;X.strokeStyle=k?p.col:'#ffffff';X.lineWidth=(2.2-k*.6)*(1-prog*.5);X.beginPath();X.ellipse(s.x,sy,R0+k*1.2,(R0+k*1.2)*.6,0,a0+k*.18,a1-k*.12);X.stroke()}X.lineCap='butt';break}
 case'gain':X.fillStyle=p.col;X.beginPath();X.arc(s.x,sy,p.sz*.6,0,7);X.fill();break}
 X.globalAlpha=1}

// ---------- quadro de impacto sincronizado com o golpe da ferramenta ----------
function workStrike(u){const ph=Math.floor(G.t*2.6+u.id*.37);if(u.wph===undefined){u.wph=ph;return false}if(ph!==u.wph){u.wph=ph;return ph%2===0}return false}
function resSway(r){if(!r.shk||!G)return 0;const a=G.t-r.shk;return a<.75?Math.sin(a*26)*Math.exp(-a*6)*.05:0}
function resJolt(r){if(!r.shk||!G)return 0;const a=G.t-r.shk;return a<.22?Math.sin(a*90)*1.3*(1-a/.22):0}
const WOODC=['#ecd09a','#cfa265','#a8783f','#e0b878'],LEAFC=['#6aa848','#4e8a36','#88b858','#3e7030'],PALMC=['#7ab04a','#5a9038','#9ac060'];
const OREC={gold:['#f6d35a','#d8a62e','#a87a18','#8a7a60'],iron:['#a8b0bc','#7a828e','#565e6a','#8a8478'],stone:['#cdc5b4','#a8a090','#847c6e','#9a9282']};
function isPalmRes(r){return r.k==='tree'&&(tileAt(r.x,r.y)===5||tileAt(r.x,r.y)===3&&r.x+r.y<75*MK)}
function vfxGather(u,r){const k=r.k,dx=u.x-r.x,dy=u.y-r.y,dl=Math.hypot(dx,dy)||1,ox=r.x+dx/dl*.32,oy=r.y+dy/dl*.32,px=-dy/dl,py=dx/dl;r.shk=G.t;
 if(k==='tree'){const palm=isPalmRes(r);for(let i=0;i<2+(Math.random()*2|0);i++){const s=(Math.random()<.5?-1:1);vfxNew({k:'chip',x:ox,y:oy,z:rr(7,12),vx:px*s*rr(.6,1.4)+dx/dl*rr(.2,.7),vy:py*s*rr(.6,1.4)+dy/dl*rr(.2,.7),vz:rr(18,32),g:85,life:rr(.9,1.4),sz:rr(1.4,2.3),col:WOODC[i%4],bn:.25})}
  if(Math.random()<.4)for(let i=0;i<1+(Math.random()*1.6|0);i++)vfxNew({k:'leaf',x:r.x+rr(-.3,.3),y:r.y+rr(-.3,.3),z:rr(26,40),vx:rr(-.4,.4),vy:rr(-.4,.4),vz:rr(2,6),g:9,life:rr(1.6,2.4),sz:rr(1.6,2.4),col:(palm?PALMC:LEAFC)[i%3],drag:.8,vr:rr(-4,4)});
  vfxNew({k:'gain',x:ox,y:oy,z:10,life:.35,sz:2,col:'#c89a5a',tg:u,sh:false});sfxAt('wood',r.x,r.y,u.team);if(Math.random()<.35)sfxAt('leaves',r.x,r.y,u.team);return}
 if(k==='gold'||k==='iron'||k==='stone'){const C=OREC[k];for(let i=0;i<2+(Math.random()*2|0);i++){const s=(Math.random()<.5?-1:1);vfxNew({k:'shard',x:ox,y:oy,z:rr(5,9),vx:px*s*rr(.4,1.1)+dx/dl*rr(.3,.8),vy:py*s*rr(.4,1.1)+dy/dl*rr(.3,.8),vz:rr(14,24),g:95,life:rr(.8,1.2),sz:rr(1.1,1.9),col:C[i%4],bn:.35,a:(k!=='stone'&&i===0)?1:0})}
  vfxNew({k:'dust',x:ox+dx/dl*.1,y:oy+dy/dl*.1,z:2,vx:dx/dl*.25,vy:dy/dl*.25,vz:3,life:rr(.8,1.1),r:2,gr:16,col:k==='gold'?'rgba(200,180,140,.75)':'rgba(170,165,155,.75)',drag:2});
  if(k!=='stone'&&Math.random()<.6)vfxNew({k:'spark',x:ox,y:oy,z:rr(6,9),vx:rr(-.8,.8),vy:rr(-.8,.8),vz:rr(10,18),g:60,life:rr(.12,.2),sz:1.4,col:k==='gold'?'#ffe9a0':'#e6f2ff',sh:false});
  vfxNew({k:'gain',x:ox,y:oy,z:8,life:.35,sz:1.8,col:C[0],tg:u,sh:false});sfxAt(k,r.x,r.y,u.team);return}
 if(k==='bush'){for(let i=0;i<2;i++)vfxNew({k:'leaf',x:ox,y:oy,z:rr(6,10),vx:rr(-.5,.5),vy:rr(-.5,.5),vz:rr(6,12),g:22,life:rr(1,1.5),sz:rr(1.3,1.9),col:LEAFC[i],drag:1});
  vfxNew({k:'drop',x:ox,y:oy,z:7,vx:dx/dl*.4,vy:dy/dl*.4,vz:rr(8,14),g:80,life:.8,sz:1.8,col:'#c8283a',bn:.3});vfxNew({k:'gain',x:ox,y:oy,z:6,life:.3,sz:1.8,col:'#d6283a',tg:u,sh:false});sfxAt('berry',r.x,r.y,u.team);return}
 if(k==='carcass'){vfxNew({k:'dust',x:ox,y:oy,z:1,life:.7,r:1.6,gr:10,col:'rgba(150,120,90,.6)',drag:2});for(let i=0;i<2;i++)vfxNew({k:'drop',x:ox,y:oy,z:4,vx:rr(-.5,.5),vy:rr(-.5,.5),vz:rr(6,10),g:80,life:.6,sz:1.3,col:'#7a1414',bn:0});sfxAt('thud',r.x,r.y,u.team);return}
 if(k==='fish'){vfxFish(u,r)}}
function vfxFarm(u,b){const ox=u.x+rr(-.25,.25),oy=u.y+rr(-.25,.25);for(let i=0;i<2+(Math.random()*2|0);i++)vfxNew({k:'chip',x:ox,y:oy,z:rr(3,6),vx:rr(-.6,.6),vy:rr(-.6,.6),vz:rr(10,18),g:60,life:rr(.7,1),sz:rr(1,1.6),col:['#f0d070','#d8b048','#c8a03a'][i%3],bn:.2});
 vfxNew({k:'dust',x:ox,y:oy,z:1,vx:rr(-.2,.2),vy:rr(-.2,.2),life:.9,r:1.6,gr:12,col:'rgba(170,140,90,.55)',drag:2});sfxAt('harvest',u.x,u.y,u.team)}
function vfxBuild(u,b){const dx=u.x-b.x,dy=u.y-b.y,dl=Math.hypot(dx,dy)||1,k=Math.max(0,1-(b.s*.42)/dl),ox=b.x+dx*k,oy=b.y+dy*k;
 vfxNew({k:'dust',x:ox,y:oy,z:3,vx:dx/dl*.3,vy:dy/dl*.3,vz:4,life:.8,r:1.8,gr:14,col:'rgba(200,180,150,.6)',drag:2});
 for(let i=0;i<1+(Math.random()*2|0);i++)vfxNew({k:'chip',x:ox,y:oy,z:rr(6,12),vx:dx/dl*rr(.3,.8)+rr(-.4,.4),vy:dy/dl*rr(.3,.8)+rr(-.4,.4),vz:rr(14,22),g:85,life:rr(.7,1),sz:rr(1.2,1.8),col:WOODC[i%4],bn:.25});sfxAt('build',b.x,b.y,u.team)}
function vfxFish(u,r){const x=r.x+rr(-.4,.4),y=r.y+rr(-.4,.4);vfxNew({k:'ring',x,y,life:1.4,r:2,gr:16,col:'rgba(230,245,255,.75)'});if(Math.random()<.5)vfxNew({k:'ring',x,y,life:1.1,r:1,gr:10,col:'rgba(230,245,255,.6)'});
 for(let i=0;i<3;i++)vfxNew({k:'drop',x,y,z:1,vx:rr(-.5,.5),vy:rr(-.5,.5),vz:rr(10,18),g:70,life:.6,sz:1.3,col:'#e2f2ff',bn:0,sh:false});sfxAt('splash',x,y,u.team)}
function vfxResGone(r){if(!G||G.t<2)return;if(r.k==='tree'){const palm=isPalmRes(r);for(let i=0;i<6;i++)vfxNew({k:'leaf',x:r.x+rr(-.4,.4),y:r.y+rr(-.4,.4),z:rr(18,40),vx:rr(-.8,.8),vy:rr(-.8,.8),vz:rr(4,10),g:9,life:rr(1.6,2.6),sz:rr(1.6,2.6),col:(palm?PALMC:LEAFC)[i%3],drag:.8});
  vfxNew({k:'dust',x:r.x,y:r.y,z:2,life:1.2,r:3,gr:20,col:'rgba(160,140,110,.6)',drag:2});sfxAt('crack',r.x,r.y)}
 else if(r.k==='gold'||r.k==='iron'||r.k==='stone'){for(let i=0;i<5;i++)vfxNew({k:'shard',x:r.x+rr(-.3,.3),y:r.y+rr(-.3,.3),z:rr(4,10),vx:rr(-1,1),vy:rr(-1,1),vz:rr(12,22),g:95,life:1.2,sz:rr(1.2,2),col:OREC[r.k][i%4],bn:.3});vfxNew({k:'dust',x:r.x,y:r.y,z:2,life:1.3,r:3,gr:22,col:'rgba(170,165,155,.65)',drag:2});sfxAt('stone',r.x,r.y)}}

// ---------- combate ----------
const ARMORED={inf:1,cav:1,hero:1,myth:1,siege:1};
function scrAng(ax,ay,bx,by){return Math.atan2(isoY(bx,by)-isoY(ax,ay),isoX(bx,by)-isoX(ax,ay))}
const BMAT={greg:['#f2ece0','#d8cfc0','#c8603a','#a89e8a'],egito:['#e8cc94','#cbab72','#3b6fb6','#a88a5a'],nord:['#8a5c36','#6a4426','#a8a296','#4a3a2a'],azt:['#e6dcc4','#bfae8e','#2f9e6a','#b8302a']};
function bldPoint(b,fx,fy){const dx=fx-b.x,dy=fy-b.y,dl=Math.hypot(dx,dy)||1,k=Math.max(0,1-(b.s*.45)/dl);return{x:b.x+dx*k,y:b.y+dy*k}}
function vfxBldHit(b,fx,fy,heavy,src){const p=bldPoint(b,fx,fy),civ=G.P[b.team]?G.P[b.team].civ:'greg',C=BMAT[civ]||BMAT.greg,n=heavy?6:2;
 for(let i=0;i<n;i++)vfxNew({k:heavy?'debris':'shard',x:p.x,y:p.y,z:rr(10,heavy?34:20),vx:(p.x-b.x)*rr(.3,.9)+rr(-.5,.5),vy:(p.y-b.y)*rr(.3,.9)+rr(-.5,.5),vz:rr(6,heavy?24:14),g:95,life:rr(1,1.6),sz:heavy?rr(2,3.4):rr(1.2,1.8),col:C[i%4],bn:.25,dk:b.s*.5});
 vfxNew({k:'dust',x:p.x,y:p.y,z:3,vx:(p.x-b.x)*.2,vy:(p.y-b.y)*.2,vz:4,life:heavy?1.6:.9,r:heavy?4:2,gr:heavy?28:14,col:'rgba(190,175,150,.7)',drag:1.6,dk:b.s*.5});
 if(heavy){vfxNew({k:'dust',x:p.x+rr(-.3,.3),y:p.y+rr(-.3,.3),z:10,vz:6,life:1.8,r:4,gr:24,col:'rgba(170,160,140,.6)',drag:1.4,dk:b.s*.5});G.shake=Math.max(G.shake||0,.12)}
 sfxAt(heavy?'crash':'arrowhit',p.x,p.y,src&&src.team)}
function vfxMelee(u,e){if(!e)return;const civ=G.P[u.team]?G.P[u.team].civ:'greg',heavy=u.cls==='myth'||u.cls==='siege'||(UT[u.type].sc||1)>1.25;
 if(e.s){vfxBldHit(e,u.x,u.y,heavy||u.cls==='siege',u);return}
 const ang=scrAng(u.x,u.y,e.x,e.y),armored=!!ARMORED[e.cls],ex=e.x-(e.x-u.x)*.15,ey=e.y-(e.y-u.y)*.15,zH=e.cls==='myth'?22:e.cls==='cav'?16:11;
 if(u.cls!=='siege')vfxNew({k:'slash',x:ex,y:ey,z:zH,life:.17,r:heavy?13:8.5,a:ang,col:civ==='azt'?'#a8c8ff':heavy?'#ffe6b0':'#e8eef8',sh:false,dk:.45});
 if(armored&&u.cls!=='vil'){for(let i=0;i<(heavy?5:3);i++)vfxNew({k:'spark',x:ex,y:ey,z:zH+rr(-2,2),vx:Math.cos(ang)*rr(.4,1.4)+rr(-.6,.6),vy:Math.sin(ang)*rr(.4,1.4)+rr(-.6,.6),vz:rr(6,18),g:70,life:rr(.12,.24),sz:rr(1.1,1.8),col:i%2?'#fff3c0':'#ffc870',sh:false,dk:.5});vfxNew({k:'flash',x:ex,y:ey,z:zH,life:.1,sz:heavy?8:5,col:'rgba(255,236,190,.8)',sh:false,dk:.5})}
 else for(let i=0;i<2;i++)vfxNew({k:'drop',x:ex,y:ey,z:zH-2,vx:Math.cos(ang)*rr(.3,.9),vy:Math.sin(ang)*rr(.3,.9),vz:rr(4,10),g:80,life:rr(.4,.6),sz:rr(1,1.5),col:'#8a1a1a',bn:0,dk:.45});
 if(heavy||u.cls==='cav'){vfxNew({k:'dust',x:u.x,y:u.y,z:1,vx:-Math.cos(ang)*.2,vy:-Math.sin(ang)*.2,life:.9,r:2.4,gr:heavy?22:14,col:'rgba(170,150,120,.55)',drag:2});if(heavy)G.shake=Math.max(G.shake||0,.08)}
 const shieldy=e.cls==='inf'&&(G.P[e.team]&&['greg','nord'].includes(G.P[e.team].civ))&&Math.random()<.4;
 sfxAt(u.cls==='myth'?'heavy':u.cls==='vil'?'thud':shieldy?'shield':civ==='azt'&&u.cls!=='cav'?'club':armored?'clash':'cut',u.x,u.y,u.team)}
function vfxBite(u,e){if(!e||e.dead&&!e.x)return;const ang=scrAng(u.x,u.y,e.x,e.y),ex=e.x-(e.x-u.x)*.2,ey=e.y-(e.y-u.y)*.2;
 for(let i=0;i<2;i++)vfxNew({k:'drop',x:ex,y:ey,z:8,vx:Math.cos(ang)*rr(.3,.8),vy:Math.sin(ang)*rr(.3,.8),vz:rr(4,10),g:80,life:.5,sz:1.3,col:'#8a1a1a',bn:0});
 vfxNew({k:'dust',x:u.x,y:u.y,z:1,life:.7,r:1.8,gr:12,col:'rgba(160,140,110,.5)',drag:2});sfxAt('hit',u.x,u.y,2)}
// projéteis: arco isométrico, sombra no chão e rastro
function projArc(p,rem){if(p.d0===undefined){p.d0=Math.max(rem+.01,.5);p.z0=p.z;p.zt=p.tgt&&p.tgt.s?20:10}const t=clamp(1-rem/p.d0,0,1),arc=p.k==='beam'?0:Math.min(28,p.d0*5)*(p.k==='rock'?1.25:1);p.z=p.z0+(p.zt-p.z0)*t+arc*4*t*(1-t)}
function vfxProjHit(p,t){const x=t&&!t.dead?t.x:p.tx,y=t&&!t.dead?t.y:p.ty;if(x===undefined)return;
 if(p.k==='beam'){vfxNew({k:'flash',x,y,z:12,life:.18,sz:10,col:'rgba(255,240,150,.9)',sh:false});return}
 if(p.k==='rock'||p.k==='bolt2'){if(t&&t.s){vfxBldHit(t,p.x,p.y,true,p);return}vfxNew({k:'dust',x,y,z:2,life:1,r:3,gr:20,col:'rgba(170,160,140,.6)',drag:2});for(let i=0;i<3;i++)vfxNew({k:'shard',x,y,z:4,vx:rr(-1,1),vy:rr(-1,1),vz:rr(10,18),life:.9,sz:1.6,col:'#8a8478',bn:.3});sfxAt('crash',x,y);return}
 if(!t||t.dead){vfxNew({k:'dust',x,y,z:1,life:.6,r:1.4,gr:8,col:'rgba(160,140,110,.55)',drag:2});return}
 if(t.s){vfxBldHit(t,p.x,p.y,false,p);return}
 if(p.fx||!ARMORED[t.cls]){for(let i=0;i<2;i++)vfxNew({k:'drop',x,y,z:9,vx:rr(-.5,.5),vy:rr(-.5,.5),vz:rr(4,9),g:80,life:.5,sz:1.2,col:'#8a1a1a',bn:0});vfxNew({k:'dust',x,y,z:1,life:.6,r:1.4,gr:8,col:'rgba(160,140,110,.45)',drag:2});sfxAt('thud',x,y,p.team);return}
 for(let i=0;i<2;i++)vfxNew({k:'spark',x,y,z:11,vx:rr(-.8,.8),vy:rr(-.8,.8),vz:rr(6,14),g:60,life:.15,sz:1.2,col:'#fff0c0',sh:false});sfxAt('tink',x,y,p.team)}
function drawProj2(){for(const p of G.proj){if(!vOn(p.x,p.y))continue;const s=toScreenW(p.x,p.y),sx=s.x,sy=s.y-p.z;
  if(p.k!=='beam'){X.globalAlpha=.25*Math.max(.25,1-p.z/60);X.fillStyle='#000';X.beginPath();X.ellipse(s.x,s.y,p.k==='rock'?4:3,p.k==='rock'?2:1.3,0,0,7);X.fill();X.globalAlpha=1}
  const lx=p.lsx===undefined?sx-Math.cos(scrAng(p.x,p.y,p.tx,p.ty))*4:p.lsx,ly=p.lsy===undefined?sy:p.lsy,ang=Math.atan2(sy-ly,sx-lx);
  if(p.lsx!==undefined&&(Math.abs(sx-lx)>.01||Math.abs(sy-ly)>.01)){X.strokeStyle=p.k==='beam'?'rgba(255,230,120,.5)':'rgba(255,255,255,.28)';X.lineWidth=p.k==='beam'?3:1;X.beginPath();X.moveTo(sx,sy);X.lineTo(sx-Math.cos(ang)*12,sy-Math.sin(ang)*12);X.stroke()}
  if(Math.hypot(sx-(p.lsx||sx),sy-(p.lsy||sy))>.3){p.lsx=sx;p.lsy=sy;p.la=ang}const a=p.la===undefined?ang:p.la;
  X.save();X.translate(sx,sy);X.rotate(a);
  if(p.k==='arrow'||p.k==='dart'){X.strokeStyle='#4a3218';X.lineWidth=1.3;X.beginPath();X.moveTo(-7,0);X.lineTo(5,0);X.stroke();X.fillStyle='#d8dde4';X.beginPath();X.moveTo(7,0);X.lineTo(4,-1.6);X.lineTo(4,1.6);X.closePath();X.fill();X.fillStyle=p.k==='dart'?'#2f9e6a':'#e8e0d0';X.fillRect(-8,-1.4,2.4,2.8)}
  else if(p.k==='axe'){X.rotate(G.t*18);X.fillStyle='#6a4a28';X.fillRect(-5,-.8,10,1.6);X.fillStyle='#cfd4da';X.beginPath();X.moveTo(3,-1);X.lineTo(6,-4);X.lineTo(7,2);X.lineTo(3,1);X.closePath();X.fill()}
  else if(p.k==='rock'){X.rotate(G.t*6);X.fillStyle='#8a8478';X.beginPath();X.moveTo(-4,-2);X.lineTo(0,-4);X.lineTo(4,-1);X.lineTo(3,3);X.lineTo(-3,3);X.closePath();X.fill();X.strokeStyle='rgba(0,0,0,.35)';X.lineWidth=.6;X.stroke()}
  else if(p.k==='beam'){X.globalCompositeOperation='lighter';X.strokeStyle='#ffe066';X.lineWidth=3;X.beginPath();X.moveTo(-14,0);X.lineTo(4,0);X.stroke();X.globalCompositeOperation='source-over'}
  else{X.fillStyle='#b2f2bb';X.beginPath();X.arc(0,0,3.5,0,7);X.fill();X.fillStyle='rgba(180,255,190,.4)';X.beginPath();X.arc(-4,0,5,0,7);X.fill()}X.restore()}}
// prédio danificado: fumaça e fogo presos ao prédio, com brasas e estalos
function bldFire(b,cx,cy,by,sp){const tier=b.hp<b.maxhp*.3?2:1,n=tier===2?3:2,tt=G.t;if(b.fxT===undefined)b.fxT=tt;const emit=tt-b.fxT>(tier===2?.18:.32);if(emit)b.fxT=tt;
 for(let k=0;k<n;k++){const hx=(h2(b.id,k,3)-.5)*sp.w*.5,hy=by-sp.h*(.38+h2(k,b.id,5)*.25);
  if(tier===2){const fl=Math.sin(tt*13+k*2)*1.6,fh=8+Math.sin(tt*9+k)*2.4;X.globalCompositeOperation='lighter';const g=X.createRadialGradient(cx+hx,hy-3,0,cx+hx,hy-3,12);g.addColorStop(0,'rgba(255,170,60,.45)');g.addColorStop(1,'rgba(255,120,30,0)');X.fillStyle=g;X.beginPath();X.arc(cx+hx,hy-3,12,0,7);X.fill();X.globalCompositeOperation='source-over';
   X.fillStyle='#ff8a2a';X.beginPath();X.moveTo(cx+hx-4,hy);X.quadraticCurveTo(cx+hx-4+fl,hy-fh*.6,cx+hx+fl*.6,hy-fh-3);X.quadraticCurveTo(cx+hx+4+fl,hy-fh*.5,cx+hx+4,hy);X.closePath();X.fill();
   X.fillStyle='#ffd870';X.beginPath();X.moveTo(cx+hx-2,hy);X.quadraticCurveTo(cx+hx-1.6+fl*.5,hy-fh*.4,cx+hx+fl*.4,hy-fh*.7);X.quadraticCurveTo(cx+hx+2+fl*.5,hy-fh*.3,cx+hx+2,hy);X.closePath();X.fill()}
  if(emit){const wx=b.x+hx/TW,wy=b.y-hx/TW,z=cy-hy;vfxNew({k:'smoke',x:wx,y:wy,z:z+4,vx:rr(.25,.4),vy:rr(-.3,-.15),vz:rr(16,24),life:rr(2.6,3.4),r:3,gr:17,col:tier===2?'rgba(74,68,62,.8)':'rgba(120,114,106,.7)',drag:.3,sh:false,dk:b.s*.5+.2});
   if(tier===2&&Math.random()<.7)vfxNew({k:'ember',x:wx,y:wy,z:z+6,vx:rr(-.2,.3),vy:rr(-.2,.2),vz:rr(14,24),life:rr(.8,1.4),sz:rr(1,1.6),col:'#ffb040',sh:false,dk:b.s*.5+.2})}}
 if(tier===2&&(!b.sndT||tt-b.sndT>1.6+h2(b.id,1,1))){b.sndT=tt;sfxAt('fire',b.x,b.y)}}
function vfxCollapse(b){const civ=G.P[b.team]?G.P[b.team].civ:'greg',C=BMAT[civ]||BMAT.greg;for(let i=0;i<16;i++){const a=Math.random()*6.28,d=Math.random()*b.s*.5;vfxNew({k:'debris',x:b.x+Math.cos(a)*d,y:b.y+Math.sin(a)*d,z:rr(10,50),vx:Math.cos(a)*rr(.5,1.6),vy:Math.sin(a)*rr(.5,1.6),vz:rr(8,30),g:95,life:rr(1.4,2.2),sz:rr(2,4),col:C[i%4],bn:.25,dk:b.s*.3})}
 for(let i=0;i<6;i++){const a=i/6*6.28;vfxNew({k:'dust',x:b.x+Math.cos(a)*b.s*.35,y:b.y+Math.sin(a)*b.s*.35,z:rr(2,14),vx:Math.cos(a)*.5,vy:Math.sin(a)*.5,vz:rr(3,8),life:rr(2,2.8),r:5,gr:30,col:'rgba(180,165,140,.7)',drag:1.2,dk:b.s*.3})}
 G.shake=Math.max(G.shake||0,.35);sfxAt('collapse',b.x,b.y)}

// ---------- mixagem: pan estéreo, variação de timbre, limite de vozes e densidade ----------
SFX.vol=1;SFX.voices=[];SFX.recent={};
const SFX_PRI={collapse:3,crash:3,boom:3,thunder:3,trumpet:3,horn:3,magic:2,clash:2,cut:2,club:2,heavy:2,shield:2,hit:2,thud:1,tink:1,arrowhit:1,bow:1,throw:1,throwH:1,wood:0,leaves:0,crack:1,stone:0,iron:0,gold:0,harvest:0,berry:0,splash:0,build:0,fire:0,chop:0,pick:0,click:3,ok:3,bad:3,magicz:1};
const SFX_NEW={
 wood(t,v){this.nz(t,.05,1250,3,.42*v);this.tone(t,175,.09,'triangle',.36*v,88);this.nz(t+.015,.16,700,.8,.12*v,'lowpass')},
 leaves(t,v){this.nz(t,.38,5200,.6,.07*v,'highpass',2600)},
 crack(t,v){this.nz(t,.07,2600,2,.38*v);this.nz(t+.06,.55,520,.7,.32*v,'lowpass',110);this.tone(t+.05,92,.45,'sine',.26*v,44);this.nz(t+.1,.6,5000,.6,.07*v,'highpass',2400)},
 stone(t,v){this.nz(t,.03,3300,3,.42*v);this.tone(t,900,.05,'square',.035*v,620);this.nz(t,.12,480,1,.2*v,'lowpass')},
 iron(t,v){this.nz(t,.03,3600,3,.38*v);this.tone(t,1860,.26,'sine',.07*v);this.tone(t,2790,.18,'sine',.045*v);this.nz(t,.1,500,1,.16*v,'lowpass')},
 gold(t,v){this.nz(t,.03,4000,3,.34*v);this.tone(t,2620,.32,'sine',.065*v);this.tone(t,3930,.2,'sine',.04*v);this.nz(t,.1,520,1,.14*v,'lowpass')},
 harvest(t,v){this.nz(t,.18,3000,.8,.12*v,'bandpass',1500);this.nz(t+.05,.12,6000,.5,.05*v,'highpass')},
 berry(t,v){this.nz(t,.12,2500,1,.1*v);this.tone(t,600,.04,'sine',.04*v,400)},
 splash(t,v){this.nz(t,.26,1800,1,.17*v,'bandpass',480);this.tone(t+.05,700+R()*300,.08,'sine',.035*v,1400);this.tone(t+.12,900+R()*200,.06,'sine',.025*v,1700)},
 thud(t,v){this.nz(t,.09,380,1,.38*v,'lowpass',140);this.tone(t,120,.1,'sine',.24*v,70)},
 cut(t,v){this.nz(t,.08,5200,1,.16*v,'highpass',2000);this.nz(t+.04,.08,420,1,.34*v,'lowpass');this.tone(t+.04,140,.08,'sine',.17*v,80)},
 shield(t,v){this.nz(t+.005,.07,260,3,.48*v);this.tone(t,190,.12,'triangle',.24*v,110);this.nz(t,.03,2600,2,.12*v)},
 club(t,v){this.nz(t,.06,900,2,.38*v);this.tone(t,150,.1,'triangle',.28*v,90);this.nz(t+.02,.05,6500,4,.13*v)},
 tink(t,v){this.nz(t,.02,5000,4,.22*v);this.tone(t,3200,.1,'sine',.045*v)},
 arrowhit(t,v){this.nz(t,.04,1400,3,.28*v);this.tone(t,260,.06,'triangle',.14*v,140)},
 throw(t,v){this.nz(t,.2,1800,1.2,.12*v,'bandpass',600)},
 throwH(t,v){this.nz(t,.3,600,1,.2*v,'lowpass',200)},
 magicz(t,v){this.tone(t,880,.2,'sine',.06*v,1760);this.nz(t,.2,4000,2,.05*v)},
 crash(t,v){this.nz(t,.5,180,.8,.55*v,'lowpass',60);this.tone(t,70,.4,'sine',.38*v,35);for(let i=0;i<4;i++)this.nz(t+.04+i*.07*Math.random(),.05,2200+Math.random()*1500,3,.16*v)},
 collapse(t,v){this.nz(t,1.4,160,.7,.75*v,'lowpass',45);this.tone(t,55,1,'sine',.42*v,28);for(let i=0;i<8;i++)this.nz(t+Math.random()*.9,.05,1800+Math.random()*2000,3,.14*v);this.nz(t+.2,1.2,900,.6,.14*v,'bandpass',300)},
 fire(t,v){for(let i=0;i<6;i++)this.nz(t+Math.random()*.5,.02,2500+Math.random()*3000,2,.055*v,'highpass');this.nz(t,.6,400,.5,.05*v,'lowpass')},
 hit(t,v){this.nz(t,.08,500,1.2,.34*v,'lowpass',160);this.tone(t,95,.14,'sawtooth',.07*v,60)}};
{const _play=SFX.play.bind(SFX);
 SFX.play=function(k,vol,pan){if(!this.on||!this.ctx||this.ctx.state!=='running'||this.vol<=0)return;vol=(vol==null?1:vol);const now=this.ctx.currentTime,pr=SFX_PRI[k]===undefined?2:SFX_PRI[k];
  this.voices=this.voices.filter(e=>e>now);if(this.voices.length>=(pr>=3?18:pr>=2?13:9))return;
  const rc=this.recent[k]=(this.recent[k]||[]).filter(e=>e>now-.3);if(rc.length>=(pr>=3?4:pr>=2?3:2))return;const dens=1/(1+rc.length*.45);rc.push(now);
  if(SFX_NEW[k]){const last=this.last[k]||0,tms=performance.now();if(tms-last<35)return;this.last[k]=tms}
  this.voices.push(now+(pr>=3?1.4:.5));
  let bus=null;try{if(this.ctx.createStereoPanner){bus=this.ctx.createStereoPanner();bus.pan.value=clamp(pan||0,-1,1);bus.connect(this.master)}}catch(e){bus=null}
  this.bus=bus;this.pv=.93+Math.random()*.14;
  try{if(SFX_NEW[k])SFX_NEW[k].call(this,now+.01,vol*dens);else _play(k,vol*dens)}finally{this.bus=null;this.pv=1}};
 SFX.setVol=function(v){this.vol=v;this.on=v>0;if(this.master)this.master.gain.value=.55*v}}


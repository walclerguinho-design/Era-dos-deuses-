/* ======================= IA ======================= */
function newAI(team){return{team,t:0,wave:0,built:{},think:0,attacking:false,mode:'eco',nextAt:undefined,grp:null,rally:null,theme:'equilibrado',foe:undefined,foeT:0,dockFail:0}}
function aiFoe(ai){const alive=t=>G.P[t]&&G.blds.some(b=>b.team===t&&b.type==='tc');const c=TEAMS.filter(t=>t!==ai.team&&alive(t)&&hostile(ai.team,t));if(!c.length)return ME===ai.team?1:ME;if(ai.foe!==undefined&&c.includes(ai.foe)&&G.t<(ai.foeT||0))return ai.foe;
 const my=G.blds.find(b=>b.team===ai.team&&b.type==='tc');ai.foeT=G.t+120;ai.foe=c.sort((a,b)=>{const ta=G.blds.find(o=>o.team===a&&o.type==='tc'),tb=G.blds.find(o=>o.team===b&&o.type==='tc');return(my?hyp(ta.x-my.x,ta.y-my.y):0)*(a===ME?.8:1)-(my?hyp(tb.x-my.x,tb.y-my.y):0)*(b===ME?.8:1)})[0];return ai.foe}
function aiTick(ai,dt){const p=G.P[ai.team],FOE=aiFoe(ai);if(!p||G.over)return;ai.t+=dt;ai.think-=dt;if(ai.think>0)return;ai.think=1;
 const PD=AIP();
 const my=G.units.filter(u=>u.team===ai.team&&!u.dead),vils=my.filter(u=>u.cls==='vil'),army=my.filter(u=>['inf','arc','cav','myth','hero','siege'].includes(u.cls)&&!u.tmp);
 const blds=G.blds.filter(b=>b.team===ai.team),tc=blds.find(b=>b.type==='tc');if(!tc)return;
 const has=k=>{const L=blds.filter(b=>b.type===k);if(ai.bf&&ai.bf[k]>=6){if(G.t>(ai.bfT[k]||0)){ai.bf[k]=0;return L}return L.concat([{type:k,done:false,q:[]},{type:k,done:false,q:[]}])}return L};
 // defesa
 const threat=G.units.filter(o=>hostile(ai.team,o.team)&&!o.dead&&!o.hidden&&hyp(o.x-tc.x,o.y-tc.y)<14);
 if(threat.length){army.filter(a=>(a.st==='idle'||a.st==='move')&&!(ai.mode==='attack'&&ai.grp&&ai.grp.has(a.id))).forEach(a=>{const e=threat[0];a.st='attack';a.tgt=e;orderMove(a,e.x,e.y,stat(a,'rng')+.4)});
  if(threat.length>4&&threat.filter(o=>o.cls!=='vil').length>3&&tc.gar.length===0&&R()<.5)ringBell(tc);
  usePowerAI(p,threat,true,FOE)}
 const nextCost=p.age<AGE_MAX?AGECOST[p.age+1]:null;
 const ecoOK=p.age<AGE_MAX&&ageReqOK(p,p.age+1)&&vils.length>=8+p.age*3&&blds.filter(b=>b.done&&b.type!=='house'&&b.type!=='farm').length>=1+p.age;const saving=!p.ageRes&&ecoOK&&aiAgeOK(ai,p,FOE)&&threat.length<6;
 // aldeões
 const vilTarget=PD.vil0+(p.age-1)*PD.vilAge;if(vils.length+tc.q.filter(q=>q.k==='vil').length<vilTarget&&tc.q.length<2&&canPay(p,costOf(p,'vil'))&&!(saving&&p.f<nextCost.f+50&&vils.length>=10+p.age*3)&&p.pop<p.cap){pay(p,costOf(p,'vil'));tc.q.push({k:'vil',cost:costOf(p,'vil')})}
 // distribuir aldeões ociosos
 const want={f:.45,w:.32,g:.23,p:0,i:0};if(p.age>=2)Object.assign(want,{f:.38,w:.26,g:.21,p:.08,i:.07});if(p.age>=3)Object.assign(want,{f:.34,w:.22,g:.22,p:.12,i:.1});
 ['g','p','w','i'].forEach(k=>{if(p[k]>700)want[k]=Math.min(want[k],.04)});if(p.f<200)want.f+=.12;if(p.g<150)want.g+=.12;if(nextCost)for(const k in nextCost)if(want[k]!==undefined&&p[k]<nextCost[k])want[k]+=.1;if(p.w<150)want.w+=.08;if(p.f>900){want.f=Math.min(want.f,.22);const mv=vils.filter(v=>v.st==='gather'&&v.gk==='f').slice(0,2);mv.forEach(v=>{v.st='idle';v.gres=null;v.carry=0})}
 const cnt={f:0,w:0,g:0,p:0,i:0};vils.forEach(v=>{const k=v.st==='farm'?'f':v.gk;if(['gather','toDrop','farm'].includes(v.st)&&cnt[k]!==undefined)cnt[k]++});
 ['g','p','w','i'].forEach(k=>{if(p[k]>800){const mv=vils.filter(v=>v.st==='gather'&&v.gk===k).slice(0,2);mv.forEach(v=>{v.st='idle';v.gres=null;v.carry=0;cnt[k]--})}});
 if(p.w<60){const mv=vils.filter(v=>v.st==='gather'&&(v.gk==='g'||v.gk==='p'||v.gk==='i')).slice(0,2);mv.forEach(v=>{v.st='idle';v.gres=null;cnt[v.gk]--});want.w+=.15}
 vils.filter(v=>v.st==='idle').forEach(v=>{const need=Object.keys(want).filter(k=>want[k]>0).sort((a,b)=>(cnt[a]/(vils.length||1)-want[a])-(cnt[b]/(vils.length||1)-want[b]))[0];
  if(need==='f'){const car=G.res.find(r=>r.k==='carcass'&&hyp(r.x-tc.x,r.y-tc.y)<17);const prey=car?null:G.units.filter(a=>a.cls==='animal'&&!a.dead&&['flee','zigzag','herd'].includes(UT[a.type].beh)&&hyp(a.x-tc.x,a.y-tc.y)<17).sort((a,b)=>hyp(a.x-v.x,a.y-v.y)-hyp(b.x-v.x,b.y-v.y))[0];if(prey&&R()<.75){v.st='hunt';v.tgt=prey;orderMove(v,prey.x,prey.y,1.2);cnt.f++;return}}
  let r=findRes(v,need,tc);if(need==='f'&&(!r||hyp(r.x-tc.x,r.y-tc.y)>14)){const fm=G.blds.find(b=>b.team===ai.team&&b.type==='farm'&&farmFree(b));if(fm){fm.farmer=v.id;v.st='farm';v.gb=fm;v.dropFor='farm';orderMove(v,fm.x,fm.y,.3);cnt.f++;return}}
  if(!r)r=findRes(v,pick(['w','g','p','i']),tc);if(r){v.st='gather';v.gres=r;v.gk=resKind(r);orderMove(v,r.x,r.y,.75);cnt[v.gk]++}});
 if(tc.gar.length&&!nearUnits(tc.x,tc.y,9).some(o=>hostile(ai.team,o.team)))releaseGarrison(tc);
 // construções
 // obras paradas: chama construtores; se ficarem abandonadas por muito tempo, cancela e devolve parte do custo
 blds.forEach(b=>{if(b.done)return;const crew=vils.filter(v=>v.st==='build'&&v.gb===b).length;if(crew){b.aiIdle=0;return}b.aiIdle=(b.aiIdle||0)+1;
  if(b.aiIdle>150&&b.prog<.15){const c=BT[b.type].cost;for(const k in c)p[k]+=Math.round(c[k]*.5);removeBld(b);if(b.type==='dock')ai.dockFail=9;return}
  if(b.aiIdle%8===3&&!threat.length){vils.filter(v=>v.st!=='build').sort((a,c)=>hyp(a.x-b.x,a.y-b.y)-hyp(c.x-b.x,c.y-b.y)).slice(0,b.type==='house'||b.type==='farm'?1:2).forEach(v=>{v.st='build';v.gb=b;orderMove(v,b.x,b.y,b.s/2+.2)})}});
 const building=blds.some(b=>!b.done&&!b.dead&&b.type!=='farm'&&b.type!=='house');
 const tryBuild=(type,near,spread)=>{if(building&&type!=='house'&&type!=='farm')return false;const c=BT[type].cost;if(!canPay(p,c))return false;const spot=findSpot(type,near.x,near.y,(spread||6)+Math.min(12,((ai.bf&&ai.bf[type])||0)*2+((ai.bfR&&ai.bfR[type])||0)*3),ai.team);if(!spot){ai.bfR=ai.bfR||{};if(ai.bf&&ai.bf[type]===5)ai.bfR[type]=(ai.bfR[type]||0)+1;ai.bf=ai.bf||{};ai.bfT=ai.bfT||{};ai.bf[type]=(ai.bf[type]||0)+1;if(ai.bf[type]===6)ai.bfT[type]=G.t+90;return false}pay(p,c);const b=placeBld(type,ai.team,spot.x,spot.y,false);
  const bs=vils.filter(v=>v.st!=='build').sort((a,c)=>hyp(a.x-b.x,a.y-b.y)-hyp(c.x-b.x,c.y-b.y)).slice(0,type==='house'||type==='farm'?1:type==='wonder'?6:2);bs.forEach(v=>{v.st='build';v.gb=b;orderMove(v,b.x,b.y,b.s/2+.2)});return true};
 const foodSrc=G.res.filter(r=>(r.k==='bush'||r.k==='carcass')&&hyp(r.x-tc.x,r.y-tc.y)<16).length+G.units.filter(u=>u.cls==='animal'&&['flee','zigzag','herd'].includes(UT[u.type].beh)&&hyp(u.x-tc.x,u.y-tc.y)<16).length;
 const freeFarm=G.blds.some(b=>b.team===ai.team&&b.type==='farm'&&farmFree(b));if((foodSrc<3||cnt.f<vils.length*want.f-1)&&!freeFarm&&has('farm').filter(b=>!b.done).length<2&&has('farm').length<Math.min(16,Math.ceil(vils.length*.55))&&p.w>=90)tryBuild('farm',tc,12);
 if(p.cap<POPMAX&&p.pop>=p.cap-3&&!blds.some(b=>b.type==='house'&&!b.done))tryBuild('house',tc,7);
 else if(!has('barracks').length&&ai.t>70)tryBuild('barracks',tc,8);
 else if(has('store').length<2&&ai.t>100){const wood=G.res.filter(r=>r.k==='tree').sort((a,b)=>hyp(a.x-tc.x,a.y-tc.y)-hyp(b.x-tc.x,b.y-tc.y))[8];if(wood)tryBuild('store',wood,4)}
 else if(p.age>=2&&!has('temple').length)tryBuild('temple',tc,8);
 else if(p.age>=2&&!has('armory').length)tryBuild('armory',tc,8);
 else if(p.age>=2&&!has('tower').length)tryBuild('tower',{x:tc.x-3,y:tc.y+3},5);
 else if(p.age>=2&&!has('hospital').length&&ai.t>PD.grace*.5)tryBuild('hospital',tc,8);
 else if(p.age>=3&&!has('stable').length)tryBuild('stable',tc,9);
 else if(p.age>=3&&!has('market').length&&(p.f>700||p.w>700||p.p>500))tryBuild('market',tc,9);
 else if(p.age>=4&&!has('fortress').length)tryBuild('fortress',tc,10);
 else if(p.age>=4&&!has('siegews').length)tryBuild('siegews',tc,10);
 else if(has('barracks').length<2&&p.age>=3)tryBuild('barracks',tc,9);
 else if(p.age>=5&&!has('wonder').length&&G.diff>0&&p.f>1100&&p.w>1100&&p.g>1100&&p.p>1100)tryBuild('wonder',tc,12);
 // doca e barcos de pesca
 if(!has('dock').length&&ai.t>140&&!building&&(ai.dockFail||0)<14&&p.w>=100){const fsh=G.res.filter(r=>r.k==='fish').sort((a,b)=>hyp(a.x-tc.x,a.y-tc.y)-hyp(b.x-tc.x,b.y-tc.y))[0];if(fsh&&hyp(fsh.x-tc.x,fsh.y-tc.y)<26){if(!tryBuild('dock',fsh,5))ai.dockFail=(ai.dockFail||0)+1}else ai.dockFail=9}
 const dk=has('dock').filter(b=>b.done)[0];if(dk&&!dk.q.length&&my.filter(u=>u.cls==='boat').length<[2,3,4][G.diff]&&!saving){const c=costOf(p,'fboat');if(canPay(p,c)&&p.pop<p.cap){pay(p,c);dk.q.push({k:'fboat',cost:c})}}
 // pesquisas
 const arm=has('armory').filter(b=>b.done)[0];if(arm&&!arm.q.length){const t=Object.keys(TECHS).find(k=>techFor(p,k)&&!p.techs.includes(k)&&TECHS[k].age<=p.age&&(!TECHS[k].req||p.techs.includes(TECHS[k].req))&&canPay(p,TECHS[k].cost));if(t&&!saving&&ai.t>PD.techAt){pay(p,TECHS[t].cost);arm.q.push({k:'tech',id:t,cost:TECHS[t].cost})}}
 // eras
 if(!p.ageRes&&p.age<AGE_MAX&&!tc.q.some(q=>q.k==='age')){if(canPay(p,nextCost)&&saving){startAge(p,pick(minorsOf(p,p.age+1)),tc)}}
 // exército
 const rax=blds.filter(b=>b.done&&(b.type==='barracks'||b.type==='stable'||b.type==='fortress'));const mix=['inf','inf','arc','arc'];if(p.age>=2)mix.push('inf','hero');if(p.age>=3)mix.push('cav','cav');if(p.age>=5)mix.push('elite','elite');if(p.civ==='hin'&&p.age>=3)mix.push('elefante');aiMarket(ai,p,blds);
 const enemyMyth=G.units.filter(o=>hostile(ai.team,o.team)&&o.cls==='myth').length;if(enemyMyth>2)mix.push('hero','hero');
 const armyCap=aiArmyCap(ai,p,FOE),armyPop=aiMil(ai.team)+rax.reduce((s,b)=>s+b.q.length,0);rax.forEach(b=>{if(!saving&&b.q.length<2&&p.pop<p.cap&&(armyPop<armyCap||threat.length)&&vils.length>=Math.min(10,vilTarget-4)){const k=aiPickUnit(ai,p,FOE,mix.filter(m=>(BT[b.type].trains||[]).includes(m)&&trainOK(p,m)));if(!k)return;const c=costOf(p,k);if((!UT[k].age||p.age>=UT[k].age)&&canPay(p,c)&&(p.f>250||ai.t>200)){pay(p,c);b.q.push({k,cost:c})}}});
 const fort=has('siegews').filter(b=>b.done)[0];if(fort&&fort.q.length<1&&!saving&&army.filter(a=>a.cls==='siege').length<(G.diff+1)&&ai.t>PD.grace){const sk=R()<.5?'cat':'siege',c=costOf(p,sk);if(canPay(p,c)&&p.pop+3<=p.cap){pay(p,c);fort.q.push({k:sk,cost:c})}}
 const tmp=has('temple').filter(b=>b.done)[0];if(tmp&&p.myth.length&&tmp.q.length<1&&aiMythOK(ai,p,army)&&(armyPop<armyCap||threat.length)){const k=pick(p.myth),c=costOf(p,k);if(canPay(p,c)&&p.pop+UT[k].pop<=p.cap){pay(p,c);tmp.q.push({k,cost:c})}}
 if(tmp&&['pray','sacrifice'].includes(CIVS[p.civ].fav)){const pr=vils.filter(v=>v.st==='pray').length;if(pr<3&&vils.length>10){const v=vils.find(v=>v.st==='gather'&&v.gk==='w');if(v){v.st='pray';v.gb=tmp;orderMove(v,tmp.x,tmp.y,tmp.s/2+1.2)}}}
 // ondas de ataque (prioriza a Maravilha inimiga)
 const ew=G.wonder&&hostile(ai.team,G.wonder.team)&&!G.wonder.b.dead?G.wonder.b:null;
 aiWave(ai,p,army,FOE,ew,tc);
 if(ai.attacking){const attackers=army.filter(a=>a.st==='attack');if(attackers.length){const mine=G.units.filter(o=>hostile(ai.team,o.team)&&!o.dead&&!o.hidden&&o.cls!=='vil'&&nearUnits(attackers[0].x,attackers[0].y,6).includes(o));if(mine.length>=3&&ai.t>PD.grace)usePowerAI(p,mine,false,FOE)}else if(ai.mode!=='muster')ai.attacking=false}
 if(p.powers.some(w=>!w.used&&['bounty','banquet','prosper','rain'].includes(w.k))&&ai.t>300&&R()<.02){const i=p.powers.findIndex(w=>!w.used&&['bounty','banquet','prosper','rain'].includes(w.k));castPower(p,i,tc.x,tc.y)}
 // habilidades do deus maior
 abilities(p).forEach(({a,i,unlocked,ready})=>{if(!unlocked||!ready||!a.act)return;if(['bounty','prosper','banquet'].includes(a.act)){castAbility(p,i,tc.x,tc.y);return}
  if(['heal','armor'].includes(a.act)){const hurt=army.filter(u=>u.hp<u.maxhp*.6);if(hurt.length>=3)castAbility(p,i,hurt[0].x,hurt[0].y);return}
  const foes=G.units.filter(o=>hostile(ai.team,o.team)&&!o.dead&&!o.hidden&&o.cls!=='vil'&&army.some(a2=>hyp(a2.x-o.x,a2.y-o.y)<8));if(foes.length>=3&&(ai.t>PD.grace||threat.length)){let best=foes[0],bs=0;foes.forEach(t=>{const n=foes.filter(o=>hyp(o.x-t.x,o.y-t.y)<3).length;if(n>bs){bs=n;best=t}});if(a.act==='quake'){const b=G.blds.find(b=>b.team===FOE&&hyp(b.x-best.x,b.y-best.y)<10);if(b)castAbility(p,i,b.x,b.y)}else castAbility(p,i,best.x,best.y)}})}
function usePowerAI(p,targets,defense,FOE){if(R()>.35)return;const off=['bolt','meteor','storm','quake','freeze','wind','curse','summon'];const i=p.powers.findIndex(w=>!w.used&&off.includes(w.k));if(i<0)return;
 let best=targets[0],bs=0;targets.forEach(t=>{const n=targets.filter(o=>hyp(o.x-t.x,o.y-t.y)<3).length;if(n>bs){bs=n;best=t}});
 if(p.powers[i].k==='quake'){const b=G.blds.find(b=>b.team===FOE&&!defense);if(b){castPower(p,i,b.x,b.y);return}if(defense)return}
 if(bs>=2||p.powers[i].k==='bolt')castPower(p,i,best.x,best.y)}
function findSpot(type,cx,cy,rad,team){const s=BT[type].s;for(let k=0;k<80;k++){const r=2+Math.sqrt(R())*rad,a=R()*7;const tx=Math.round(cx+Math.cos(a)*r-s/2),ty=Math.round(cy+Math.sin(a)*r-s/2);if(canPlace(type,tx,ty,team,true))return{x:tx,y:ty}}return null}
function canPlace(type,tx,ty,team,ai){const s=BT[type].s;if(!freeArea(tx,ty,s))return false;if(type==='dock'){let w=0;for(let y=ty-1;y<=ty+s;y++)for(let x=tx-1;x<=tx+s;x++)if(isWater(x,y))w++;if(w<2)return false}for(let y=ty;y<ty+s;y++)for(let x=tx;x<tx+s;x++){if(G.resAt[y*N+x]||G.bldAt[y*N+x])return false;if(team===ME&&!G.exp[y*N+x])return false}
 if(ai)for(let y=ty-1;y<=ty+s;y++)for(let x=tx-1;x<=tx+s;x++)if(inMap(x,y)&&(G.bldAt[y*N+x]||G.map.block[y*N+x]&&!(type==='dock'&&isWater(x,y))))return false;
 for(const u of G.units)if(!u.dead&&!u.hidden&&u.team!==team&&u.x>tx&&u.x<tx+s&&u.y>ty&&u.y<ty+s)return false;return true}
function startAge(p,god,tc){const c=AGECOST[p.age+1];if(!canPay(p,c))return false;pay(p,c);p.ageRes={to:p.age+1,god,t:0,dur:AGETIME[p.age+1]};tc.q.unshift({k:'age',to:p.age+1,cost:c,god});tc.q=tc.q.filter((q,i)=>i===0||q.k!=='age');return true}
function ringBell(tc){const vs=G.units.filter(u=>u.team===tc.team&&u.cls==='vil'&&!u.dead&&!u.hidden&&hyp(u.x-tc.x,u.y-tc.y)<14);vs.forEach(u=>{u.prevSt={st:u.st,gres:u.gres,gk:u.gk,gb:u.gb};u.st='garrison';u.gb=tc;orderMove(u,tc.x,tc.y,tc.s/2)});tc.bell=true;if(tc.team===ME)msg('🔔 Sino da cidade! '+vs.length+' aldeões correm para o Centro da Cidade.','b')}
function releaseGarrison(b){b.gar.forEach((u,k)=>{u.hidden=false;u.x=b.x+Math.cos(k)*(b.s/2+.5);u.y=b.y+b.s/2+.5;const ps=u.prevSt;u.st='idle';if(ps&&ps.st==='gather'&&ps.gres&&G.res.includes(ps.gres)){u.st='gather';u.gres=ps.gres;u.gk=ps.gk;orderMove(u,ps.gres.x,ps.gres.y,.75)}else if(ps&&ps.st==='farm'&&ps.gb&&!ps.gb.dead){u.st='farm';u.gb=ps.gb;orderMove(u,ps.gb.x,ps.gb.y,.3)}});b.gar=[];b.bell=false}
function checkEnd(){if(G.over)return;if(G.wonder&&!G.wonder.b.dead&&G.t-G.wonder.t>=180){G.over=true;updateFog(true);const w=G.wonder.team;setTimeout(()=>endGame(w===ME,'wonder'),1500);return}const has=t=>G.blds.some(b=>b.team===t&&b.type==='tc');const tc0=has(0),foes=TEAMS.filter(t=>t!==0&&G.P[t]),left=foes.filter(has);foes.forEach(t=>{if(!has(t)&&!G.P[t].out){G.P[t].out=true;if(left.length)msg('🏛 '+CIVS[G.P[t].civ].n+' foram derrotados!','g')}});if(!left.length||!tc0){G.over=true;updateFog(true);setTimeout(()=>endGame(tc0&&!left.length),1500)}}


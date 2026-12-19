// ================= Skills míticas e matriz de papéis =================
// Cada criatura mítica tem um papel tático e uma skill única (tipo, recarga, alcance/área, efeito real, VFX/SFX).
const MROLE={impacto:{n:'Impacto / quebra-formação',ic:'💥',forte:'grupos de infantaria, aldeões e linhas compactas',fraco:'tiros à distância concentrados, lentidão e criaturas ágeis'},
 duelo:{n:'Duelo / caça a alvos pesados',ic:'⚔',forte:'unidades de muita vida ou armadura, heróis, cavalaria e criaturas grandes',fraco:'enxames de infantaria barata e ataques à distância contínuos'},
 area:{n:'Área / controle / cerco',ic:'🌀',forte:'grupos compactos e construções',fraco:'unidades rápidas que fecham distância (cavalaria, criaturas ágeis) e tiros de longe'},
 mobilidade:{n:'Mobilidade / flanqueio',ic:'🪶',forte:'arqueiros, suporte, aríetes e unidades isoladas',fraco:'troca franca prolongada contra criaturas de impacto e duelo e contra infantaria'}};
const MTYPE={ativa:'Ativa (recarga)',gatilho:'Reação / gatilho',aura:'Aura em área',investida:'Investida direcionada'};
const MS=(role,n,kind,type,cd,rng,o,d)=>Object.assign({role,n,kind,type,cd,rng},o||{},{d});
const MSK={
 serpente:MS('mobilidade','Bote Venenoso','bite','ativa',10,1.6,{dmg:22,poison:5},'Morde com veneno forte (dano contínuo por 5 s).'),
 ciclope:MS('impacto','Pisada do Ciclope','stomp','aura',15,0,{area:2.1,dmg:40,stun:1.1,kb:.8},'Pisa o chão: dano em área, empurra e atordoa por 1,1 s.'),
 pegaso:MS('mobilidade','Mergulho do Olimpo','dive','investida',13,7,{dmg:45,stun:.6,area:.9},'Mergulha sobre arqueiros/aríetes distantes e os atordoa.'),
 grifo:MS('mobilidade','Garras do Céu','pounce','investida',14,6.5,{dmg:55,stun:.8},'Salta sobre um alvo isolado ou de suporte e o derruba por 0,8 s.'),
 hipocampo:MS('impacto','Onda de Arrebentação','charge','investida',14,5.5,{dmg:34,kb:1.5,stun:.5,area:1.3,slow:.6},'Investida que empurra a linha inimiga e deixa os atingidos lentos.'),
 escila:MS('area','Seis Cabeças','cleave','aura',12,0,{area:2.3,dmg:38,slow:.65},'Ataca todos ao redor e deixa os atingidos lentos por 3 s.'),
 tritao:MS('duelo','Arpão do Tridente','harpoon','ativa',14,5.5,{dmg:50},'Fisga um alvo pesado à distância e o puxa para perto.'),
 cerbero:MS('area','Fogo do Hades','breath','ativa',14,3.6,{dmg:42,burn:4,ang:.7},'Sopra fogo em cone: dano e queimadura.'),
 sombra:MS('mobilidade','Passo das Sombras','blink','investida',14,7,{mult:2.2,dodge:.6,dodgeT:2},'Teleporta para trás do alvo, golpe crítico e esquiva 60% por 2 s.'),
 medusa:MS('area','Olhar Petrificante','gaze','ativa',20,6,{stun:3.5},'Petrifica o alvo mais forte por 3,5 s (criaturas e heróis resistem a parte).'),
 minotauro:MS('impacto','Investida do Labirinto','charge','investida',13,6,{dmg:45,kb:2,stun:.8,area:1.4},'Investe em linha reta: dano, empurrão forte e atordoamento.'),
 leao:MS('duelo','Pele Invulnerável','shield','gatilho',18,0,{shF:.4,dur:5,refl:.2},'Ao ficar ferido, reduz 60% do dano por 5 s e devolve 20%.'),
 centauro:MS('mobilidade','Tiro em Movimento','kite','ativa',12,7,{n:3,dmg:20,haste:1.35,dur:3},'Dispara 3 flechas em alvos diferentes e acelera por 3 s.'),
 manticora:MS('area','Chuva de Espinhos','barrage','ativa',15,6.5,{area:1.8,dmg:36,poison:4,bld:1.3},'Lança espinhos venenosos numa área distante.'),
 hidra:MS('duelo','Cabeças Renascidas','regrow','gatilho',25,0,{heal:.3,atk:1.25,dur:6},'Abaixo de 50% de vida, regenera 30% e ataca 25% mais forte por 6 s.'),
 colosso:MS('area','Punho de Bronze','smash','ativa',16,2.4,{dmg:55,bld:2.6,area:1.6,stun:.6},'Golpe esmagador: dano enorme em construções e atordoa ao redor.'),
 quimera:MS('area','Sopro Triplo','breath','ativa',14,4,{dmg:38,burn:3,poison:3,ang:.75},'Cone de fogo e veneno.'),
 fenix:MS('area','Renascer das Cinzas','rebirth','gatilho',90,0,{heal:.4,area:1.9,dmg:40},'Ao morrer, renasce com 40% de vida e explode em chamas.'),
 esfinge:MS('duelo','Enigma da Esfinge','confuse','ativa',16,4,{dmg:30,weak:.6,armD:-3,dur:6},'Confunde o alvo: −40% de ataque e −3 de armadura por 6 s.'),
 escaravelho:MS('area','Carapaça Sagrada','aegis','aura',22,0,{area:3,shF:.65,dur:6},'Aliados próximos recebem 35% menos dano por 6 s.'),
 wadjet:MS('area','Cuspe da Naja','spit','ativa',13,6,{area:1.4,dmg:20,poison:7},'Cospe veneno numa área: dano contínuo forte.'),
 petsuchos:MS('area','Raio Solar','beamline','ativa',16,7.5,{dmg:52,width:.6,bld:1.8},'Raio em linha reta que atravessa inimigos e queima construções.'),
 animalset:MS('mobilidade','Fúria do Deserto','frenzy','gatilho',16,0,{haste:1.35,rate:1.6,dur:5},'Em combate, ataca 60% mais rápido e corre 35% mais por 5 s.'),
 escorpiao:MS('duelo','Ferrão Mortal','execute','ativa',14,1.7,{dmg:45,pct:.08,poison:5},'Ferroada: dano + 8% da vida máxima do alvo e veneno.'),
 anubita:MS('mobilidade','Salto do Chacal','pounce','investida',13,6,{dmg:48,stun:.5},'Salta sobre um alvo isolado e o atordoa.'),
 mumia:MS('area','Praga do Faraó','plague','aura',16,0,{area:2.4,poison:6,weak:.75,dur:6},'Espalha uma praga: veneno e −25% de ataque nos inimigos próximos.'),
 vingador:MS('duelo','Golpe do Falcão','execute','ativa',15,1.8,{dmg:70,pct:.05,heavy:1.6},'Golpe devastador, 60% mais forte contra criaturas e heróis.'),
 lobo:MS('mobilidade','Caça Voraz','pounce','investida',12,6.5,{dmg:44,bleed:5},'Salta na presa isolada e a faz sangrar por 5 s.'),
 corvo:MS('mobilidade','Olhos de Odin','mark','aura',15,5,{area:3,dur:8},'Marca inimigos numa área: recebem 25% mais dano por 8 s.'),
 valquiria:MS('mobilidade','Escolha das Valquírias','healpulse','aura',16,0,{area:3.2,heal:80,shF:.8,dur:4},'Cura aliados próximos e dá 20% de proteção por 4 s.'),
 troll:MS('area','Arremesso de Pedregulho','boulder','ativa',15,6.5,{area:1.5,dmg:42,kb:.9,bld:2},'Arremessa um pedregulho: dano em área, empurrão e dano dobrado em construções.'),
 gmontanha:MS('impacto','Avalanche','stomp','aura',16,0,{area:2.6,dmg:52,kb:1.4,slow:.6},'Faz o chão desabar: dano, empurrão e lentidão.'),
 bode:MS('impacto','Cabeçada do Trovão','charge','investida',12,5.5,{dmg:32,kb:1.2,stun:.4,area:1.2,chain:2},'Investida elétrica que salta para mais 2 inimigos.'),
 gfogo:MS('area','Chamas de Muspelheim','firefield','aura',18,0,{area:2.1,dps:14,dur:5,bld:1.5},'Incendeia o chão ao redor por 5 s (forte contra construções).'),
 nidhogg:MS('duelo','Roer a Raiz','execute','ativa',15,1.8,{dmg:50,armD:-4,dur:8},'Mordida que arranca 4 de armadura do alvo por 8 s.'),
 gato:MS('mobilidade','Bote Felino','pounce','investida',12,6,{dmg:42,dodge:.5,dodgeT:3},'Salta no alvo e fica com 50% de esquiva por 3 s.'),
 javali:MS('impacto','Cerdas de Ouro','charge','investida',14,6,{dmg:38,kb:1.6,stun:.5,area:1.4,weak:.7,dur:4},'Investida dourada que ofusca: −30% de ataque nos atingidos.'),
 einheri:MS('duelo','Fúria Berserker','berserk','gatilho',20,0,{atk:1.5,ls:.35,dur:6},'Abaixo de 50% de vida: +50% de ataque e rouba vida por 6 s.'),
 ggelo:MS('area','Nevasca','frost','aura',16,0,{area:2.6,dmg:28,slow:.5,dur:5,stun:1.2},'Nevasca: lentidão de 50% e congela quem está no centro.'),
 aguia:MS('mobilidade','Mergulho Solar','dive','investida',13,7,{dmg:44,weak:.7,dur:4,area:.9},'Mergulha sobre alvos distantes e os ofusca (−30% de ataque).'),
 gserpente:MS('duelo','Constrição','grab','ativa',15,1.8,{dps:16,dur:3},'Enrola o alvo: imobiliza por 3 s com dano contínuo.'),
 xiuhcoatl:MS('area','Serpente de Fogo','beamline','ativa',15,6,{dmg:34,width:.7,burn:4,bld:1.3},'Rastro de fogo em linha que incendeia os atingidos.'),
 serpenteE:MS('mobilidade','Vento de Quetzal','gust','ativa',15,3.5,{kb:2,slow:.7,dur:3,ang:.8,haste:1.3},'Rajada em cone que empurra e retarda; acelera a si mesma.'),
 borboleta:MS('area','Revoada de Obsidiana','healpulse','aura',16,0,{area:3,heal:60,dmg:16},'Cura aliados e corta inimigos ao redor.'),
 ahuizotl:MS('impacto','Afogar','charge','investida',14,5,{dmg:36,kb:.4,root:2,area:1.2},'Investe e prende os atingidos no lugar por 2 s.'),
 jaguar:MS('duelo','Golpe do Jaguar Sombrio','execute','ativa',13,1.8,{dmg:55,pct:.06,heavy:1.4,dodge:.4,dodgeT:2},'Golpe certeiro contra alvos pesados e some nas sombras (esquiva).'),
 espectro:MS('mobilidade','Reflexo do Espelho','clone','ativa',20,4,{dur:8,hp:.35},'Cria uma cópia ilusória que luta por 8 s.'),
 cipactli:MS('impacto','Devorar','devour','ativa',16,1.9,{kill:140,dmg:60,heal:.15},'Engole uma unidade comum pequena de uma vez; nos grandes, dano pesado.'),
 ra:MS('area','Chuva Ácida','spit','ativa',13,5.5,{area:1.8,dmg:16,poison:4,slow:.7},'Ácido em área: veneno leve e lentidão.'),
 serpjade:MS('duelo','Escamas de Jade','reflect','gatilho',18,0,{refl:.35,dur:6,heal:.15},'Ao apanhar, devolve 35% do dano por 6 s e se cura 15%.'),
 esqueleto:MS('impacto','Ossos Estilhaçados','stomp','aura',15,0,{area:2.2,dmg:40,kb:1,weak:.7,dur:5},'Explode em estilhaços: dano, empurrão e medo (−30% de ataque).'),
 colossoP:MS('area','Terra Partida','beamline','ativa',17,6,{dmg:44,width:.9,kb:1.2,bld:2.2,stun:.5},'Racha o chão em linha: empurra, atordoa e destrói construções.'),
 fenixsolar:MS('area','Supernova','firefield','ativa',18,5.5,{area:1.8,dps:16,dur:5,atTarget:1,bld:1.4},'Incendeia uma área distante por 5 s.'),
 tzitzimitl:MS('area','Eclipse','eclipse','aura',18,0,{area:3,dmg:30,weak:.5,dur:5},'Escurece a área: dano e −50% de ataque nos inimigos.'),
 einherjar:MS('duelo','Fúria Berserker','berserk','gatilho',20,0,{atk:1.4,ls:.3,dur:5},'Abaixo de 50% de vida: +40% de ataque e rouba vida.'),
 esqueletinho:MS('impacto','Ossos Estilhaçados','stomp','aura',14,0,{area:1.6,dmg:20,kb:.6},'Explode em estilhaços ao redor.')};
// cópia de skill para criaturas míticas sem entrada própria (nenhuma deve ficar sem; o diagnóstico acusa)
for(const k in UT)if(UT[k].cls==='myth'&&!MSK[k]){const t=UT[k];MSK[k]=t.rng?MS('area','Disparo Concentrado','barrage','ativa',15,t.rng+1,{area:1.4,dmg:Math.round(t.atk*1.6)},'Disparo em área.'):MS('impacto','Golpe Brutal','stomp','aura',15,0,{area:1.8,dmg:Math.round(t.atk*1.4),kb:.8},'Golpe em área que empurra.')}

// ---------- matriz de vantagens e fraquezas (entra em bonus()) ----------
function mythMatrix(a,d){const ar=a&&a.cls==='myth'&&MSK[a.type]?MSK[a.type].role:null,dr=d&&!d.s&&d.cls==='myth'&&MSK[d.type]?MSK[d.type].role:null;if(!ar&&!dr)return 1;let m=1;const T=d.s?null:UT[d.type],ranged=a&&UT[a.type]&&UT[a.type].rng>0;
 if(ar==='impacto'){if(d.cls==='inf'||d.cls==='vil')m*=1.25;if(dr==='mobilidade')m*=.8}
 if(ar==='duelo'){if((d.cls==='myth'&&T&&(T.hp>=450||T.arm>=4))||d.cls==='hero'||d.cls==='cav')m*=1.35;if(d.cls==='inf'||d.cls==='vil')m*=.85}
 if(ar==='area'){if(d.s)m*=1.35;if(dr==='mobilidade')m*=.85}
 if(ar==='mobilidade'){if(d.cls==='arc'||d.cls==='siege')m*=1.4;if(dr==='area')m*=1.25;if(dr==='impacto'||dr==='duelo')m*=.85}
 if(dr==='impacto'&&ranged)m*=1.6;
 if(dr==='duelo'){if(a.cls==='inf'||a.cls==='vil')m*=1.2;if(ranged)m*=1.15}
 if(dr==='area'&&(a.cls==='cav'||ar==='mobilidade'))m*=1.3;if(dr==='area'&&ranged)m*=1.5;
 if(dr==='mobilidade'&&(ar==='impacto'||ar==='duelo'||a.cls==='inf'))m*=1.2;
 return m}

// ---------- utilidades ----------
const mFoes=(u,x,y,r)=>nearUnits(x,y,r).filter(o=>!o.dead&&!o.hidden&&o.team!==2&&o.cls!=='boat'&&hostile(u.team,o.team));
const mPals=(u,x,y,r)=>nearUnits(x,y,r).filter(o=>!o.dead&&!o.hidden&&o.team===u.team);
const mBlds=(u,x,y,r)=>G.blds.filter(b=>!b.dead&&hostile(u.team,b.team)&&hyp(b.x-x,b.y-y)<r+b.s/2);
function mReady(u){return !u.isClone&&(u.mskCd||0)<=G.t}
const mskReady=mReady;
function mPassable(x,y){return inMap(x,y)&&!G.map.block[(y|0)*N+(x|0)]}
function mKnock(o,fx,fy,d){if(o.s||!d||o.cls==='myth'&&UT[o.type].hp>=600)d*=o.s?0:.5;const dx=o.x-fx,dy=o.y-fy,l=hyp(dx,dy)||1;let k=0;for(let s=1;s<=6;s++){const nx=o.x+dx/l*d*s/6,ny=o.y+dy/l*d*s/6;if(!mPassable(nx,ny))break;k=s}if(k){o.x+=dx/l*d*k/6;o.y+=dy/l*d*k/6;o.path=null;if(o.goal)o.needPath=true}}
function mStun(o,dur){if(o.s||!dur)return;const r=o.cls==='hero'?.5:o.cls==='myth'?.6:1;o.stun=Math.max(o.stun||0,G.t+dur*r)}
function mApply(u,o,S,dmgV){if(o.dead)return;if(dmgV)hit(u,o,dmgV*(o.s&&S.bld?S.bld:1));if(o.dead||o.s)return;const T=G.t,du=S.dur||4;
 if(S.kb)mKnock(o,u.x,u.y,S.kb);if(S.stun)mStun(o,S.stun);if(S.slow){o.slowT=T+(S.dur||3);o.slowF=S.slow}if(S.root){o.root=T+S.root}
 if(S.weak){o.weakT=T+du;o.weakF=S.weak}if(S.armD){o.armT=T+du;o.armD=S.armD}if(S.poison||S.burn||S.bleed){o.poison=Math.max(o.poison||0,T+(S.poison||S.burn||S.bleed));o.poisonBy=u.team}}
function mDash(u,tx,ty,dur,arc,end){let ex=u.x,ey=u.y;for(let s=1;s<=12;s++){const nx=u.x+(tx-u.x)*s/12,ny=u.y+(ty-u.y)*s/12;if(!mPassable(nx,ny)&&!arc)break;if(mPassable(nx,ny)){ex=nx;ey=ny}}u.dash={x0:u.x,y0:u.y,x1:ex,y1:ey,t0:G.t,dur,arc:arc||0,end};u.path=null;u.dir=(ex-ey)>(u.x-u.y)?1:-1}
function mFx(x,y,col,n,big){G.fx.push({k:'shock',x,y,t:G.t,col:col||'#ffe6b0'});if(typeof vfxNew==='function'){vfxNew({k:'dust',x,y,z:2,life:big?1.6:1,r:big?4:2.5,gr:big?30:18,col:'rgba(180,160,130,.65)',drag:1.6});for(let i=0;i<(n||4);i++)vfxNew({k:'spark',x,y,z:8,vx:(Math.random()-.5)*3,vy:(Math.random()-.5)*3,vz:8+Math.random()*12,g:50,life:.3,sz:1.6,col:col||'#ffe6b0',sh:false})}}
function mSnd(k,u){sfxAt(k,u.x,u.y,u.team)}
function inCone(u,o,dir,ang,len){const dx=o.x-u.x,dy=o.y-u.y,d=hyp(dx,dy);if(d>len||d<.05)return d<.05;let a=Math.atan2(dy,dx)-dir;while(a>Math.PI)a-=6.283;while(a<-Math.PI)a+=6.283;return Math.abs(a)<=ang}
function onLine(u,o,dir,len,w){const dx=o.x-u.x,dy=o.y-u.y,t=dx*Math.cos(dir)+dy*Math.sin(dir);if(t<0||t>len)return false;return Math.abs(-dx*Math.sin(dir)+dy*Math.cos(dir))<=w+(o.s?o.s/2:0)}
function mCluster(u,e,r){return mFoes(u,e.x,e.y,r||1.4).length}
function heavyT(o){return o.s?false:o.cls==='hero'||o.cls==='cav'||(o.cls==='myth'&&(UT[o.type].hp>=420||UT[o.type].arm>=4))}
function isoT(u,o){return mPals({team:o.team},o.x,o.y,2.2).length<=1}
function mPick(u,r,score,min){let best=null,bs=-1e9;for(const o of mFoes(u,u.x,u.y,r)){const d=hyp(o.x-u.x,o.y-u.y);if(min&&d<min)continue;const s=score(o,d);if(s>bs){bs=s;best=o}}return best}

// ---------- tipos de skill: escolha inteligente de alvo + execução ----------
const MKIND={
 charge:{pick:(u,S,man)=>{const e=mPick(u,S.rng,(o,d)=>mCluster(u,o,S.area)*2+(o.cls==='inf'||o.cls==='vil'||o.cls==='arc'?1.5:0)-d*.15,1.6);return e&&(man||mCluster(u,e,S.area)>=2||e.cls!=='myth')?e:null},
  run:(u,S,e)=>{const dx=e.x-u.x,dy=e.y-u.y,l=hyp(dx,dy)||1;mSnd('heavy',u);mDash(u,e.x-dx/l*.5,e.y-dy/l*.5,.32,0,()=>{const hits=mFoes(u,u.x,u.y,S.area);hits.forEach(o=>mApply(u,o,S,S.dmg));
   if(S.chain){let from=e;for(let i=0;i<S.chain;i++){const n=mFoes(u,from.x,from.y,3).find(o=>!hits.includes(o));if(!n)break;hits.push(n);mApply(u,n,{},S.dmg*.6);G.fx.push({k:'bolt',x:n.x,y:n.y,t:G.t});from=n}}
   mFx(u.x,u.y,'#ffd8a0',6,1);mSnd('crash',u);G.shake=Math.max(G.shake||0,.15)})}},
 pounce:{pick:(u,S,man)=>mPick(u,S.rng,(o,d)=>(o.cls==='arc'||o.cls==='siege'?4:0)+(isoT(u,o)?3:0)+(1-o.hp/o.maxhp)*2-(heavyT(o)?2:0)-d*.1,man?0:2),
  run:(u,S,e)=>{mSnd('throw',u);mDash(u,e.x,e.y,.42,16,()=>{if(!e.dead){mApply(u,e,S,S.dmg);mFx(e.x,e.y,'#ffe0a0',4)}if(S.dodge){u.dodgeT=G.t+(S.dodgeT||2);u.dodgeF=S.dodge}mSnd('cut',u)})}},
 dive:{pick:(u,S,man)=>mPick(u,S.rng,(o,d)=>(o.cls==='arc'||o.cls==='siege'?6:0)+(isoT(u,o)?2:0)+d*.2,man?0:2.5),
  run:(u,S,e)=>{mSnd('throw',u);mDash(u,e.x,e.y,.5,34,()=>{mFoes(u,u.x,u.y,S.area||.9).forEach(o=>mApply(u,o,S,o===e?S.dmg:S.dmg*.5));mFx(u.x,u.y,'#fff0c0',6);mSnd('crash',u)})}},
 blink:{pick:(u,S,man)=>mPick(u,S.rng,(o,d)=>(o.cls==='arc'?4:0)+(isoT(u,o)?2:0)+(1-o.hp/o.maxhp)*3,man?0:1.5),
  run:(u,S,e)=>{G.fx.push({k:'poof',x:u.x,y:u.y,t:G.t});const dx=e.x-u.x,dy=e.y-u.y,l=hyp(dx,dy)||1,bx=e.x+dx/l*.6,by=e.y+dy/l*.6;if(mPassable(bx,by)){u.x=bx;u.y=by}u.path=null;G.fx.push({k:'poof',x:u.x,y:u.y,t:G.t});
   hit(u,e,stat(u,'atk')*S.mult);u.dodgeT=G.t+S.dodgeT;u.dodgeF=S.dodge;u.tgt=e;u.st='attack';mSnd('cut',u);if(typeof vfxMelee==='function')vfxMelee(u,e)}},
 stomp:{pick:(u,S,man)=>{const n=mFoes(u,u.x,u.y,S.area);return n.length>=(man?1:2)||n.some(o=>o.cls==='myth')?n[0]:null},
  run:(u,S)=>{mFoes(u,u.x,u.y,S.area).forEach(o=>mApply(u,o,S,S.dmg));mFx(u.x,u.y,'#e8d0a0',8,1);mSnd('crash',u);G.shake=Math.max(G.shake||0,.2)}},
 cleave:{pick:(u,S,man)=>{const n=mFoes(u,u.x,u.y,S.area);return n.length>=(man?1:2)?n[0]:null},run:(u,S)=>{mFoes(u,u.x,u.y,S.area).forEach(o=>mApply(u,o,S,S.dmg));mFx(u.x,u.y,'#a8e0ff',6);mSnd('clash',u)}},
 breath:{pick:(u,S,man)=>{const e=mPick(u,S.rng,(o,d)=>mCluster(u,o,1.5)*2-d*.2);if(!e)return null;const dir=Math.atan2(e.y-u.y,e.x-u.x);const n=mFoes(u,u.x,u.y,S.rng).filter(o=>inCone(u,o,dir,S.ang,S.rng)).length;return n>=(man?1:2)||e.cls==='myth'?e:null},
  run:(u,S,e)=>{const dir=Math.atan2(e.y-u.y,e.x-u.x);faceTo(u,e);mFoes(u,u.x,u.y,S.rng).filter(o=>inCone(u,o,dir,S.ang,S.rng)).forEach(o=>mApply(u,o,S,S.dmg));
   for(let i=0;i<14;i++){const a=dir+(Math.random()-.5)*S.ang*2,d=Math.random()*S.rng;if(typeof vfxNew==='function')vfxNew({k:i%3?'ember':'smoke',x:u.x+Math.cos(a)*d,y:u.y+Math.sin(a)*d,z:6+Math.random()*8,vx:Math.cos(a)*.6,vy:Math.sin(a)*.6,vz:6,life:.8+Math.random()*.5,sz:2,r:2,gr:10,col:S.poison?'rgba(140,220,90,.8)':i%3?'#ffb040':'rgba(80,60,50,.6)',sh:false})}mSnd('fire',u);mSnd('heavy',u)}},
 boulder:{pick:(u,S,man)=>{const b=mBlds(u,u.x,u.y,S.rng)[0];const e=mPick(u,S.rng,(o,d)=>mCluster(u,o,S.area)*2,1.5);return e&&(man||mCluster(u,e,S.area)>=2)?e:(b&&S.bld?b:null)},
  run:(u,S,e)=>{mProj(u,e,'rock',S,p=>{mFoes(u,p.tx,p.ty,S.area).forEach(o=>mApply(u,o,S,S.dmg));mBlds(u,p.tx,p.ty,S.area*.6).forEach(b=>mApply(u,b,S,S.dmg));mFx(p.tx,p.ty,'#c8b090',5,1);sfxAt('crash',p.tx,p.ty)});mSnd('throwH',u)}},
 spit:{pick:(u,S,man)=>{const e=mPick(u,S.rng,(o,d)=>mCluster(u,o,S.area)*2+(o.cls==='myth'?1:0),1);return e&&(man||mCluster(u,e,S.area)>=2||e.cls==='myth')?e:null},
  run:(u,S,e)=>{mProj(u,e,'bolt2',S,p=>{mFoes(u,p.tx,p.ty,S.area).forEach(o=>mApply(u,o,S,S.dmg));for(let i=0;i<8;i++)if(typeof vfxNew==='function')vfxNew({k:'drop',x:p.tx+(Math.random()-.5)*S.area,y:p.ty+(Math.random()-.5)*S.area,z:6,vz:8,g:60,life:.6,sz:1.6,col:'#8ad04a',bn:0});sfxAt('splash',p.tx,p.ty)});mSnd('throw',u)}},
 barrage:{pick:(u,S,man)=>{const b=S.bld?mBlds(u,u.x,u.y,S.rng)[0]:null;const e=mPick(u,S.rng,(o,d)=>mCluster(u,o,S.area)*2,1);return e&&(man||mCluster(u,e,S.area)>=2)?e:b},
  run:(u,S,e)=>{for(let i=0;i<5;i++){const f={x:e.x+(Math.random()-.5)*S.area,y:e.y+(Math.random()-.5)*S.area};mProj(u,f,'arrow',S,i?null:(p=>{mFoes(u,e.x,e.y,S.area).forEach(o=>mApply(u,o,S,S.dmg));mBlds(u,e.x,e.y,S.area*.6).forEach(b=>mApply(u,b,S,S.dmg));mFx(e.x,e.y,'#d8e0a0',3)}))}mSnd('bow',u)}},
 beamline:{pick:(u,S,man)=>{const e=mPick(u,S.rng,(o,d)=>{const dir=Math.atan2(o.y-u.y,o.x-u.x);return mFoes(u,u.x,u.y,S.rng).filter(q=>onLine(u,q,dir,S.rng,S.width)).length*2+(o.s?1:0)},1);if(e){const dir=Math.atan2(e.y-u.y,e.x-u.x);if(man||mFoes(u,u.x,u.y,S.rng).filter(q=>onLine(u,q,dir,S.rng,S.width)).length>=2)return e}return S.bld?mBlds(u,u.x,u.y,S.rng)[0]||null:null},
  run:(u,S,e)=>{const dir=Math.atan2(e.y-u.y,e.x-u.x);faceTo(u,e);mFoes(u,u.x,u.y,S.rng).filter(o=>onLine(u,o,dir,S.rng,S.width)).forEach(o=>mApply(u,o,S,S.dmg));G.blds.filter(b=>hostile(u.team,b.team)&&onLine(u,b,dir,S.rng,S.width)).forEach(b=>mApply(u,b,S,S.dmg));
   for(let i=0;i<=10;i++){const d=S.rng*i/10;if(typeof vfxNew==='function'){vfxNew({k:'flash',x:u.x+Math.cos(dir)*d,y:u.y+Math.sin(dir)*d,z:8,life:.35,sz:7,col:S.burn?'rgba(255,150,60,.85)':S.kb?'rgba(200,170,120,.8)':'rgba(255,236,140,.9)',sh:false});if(S.kb)vfxNew({k:'dust',x:u.x+Math.cos(dir)*d,y:u.y+Math.sin(dir)*d,z:2,life:1.2,r:2,gr:16,col:'rgba(170,150,120,.65)',drag:2})}}mSnd(S.kb?'crash':'magicz',u)}},
 gaze:{pick:(u,S)=>mPick(u,S.rng,(o,d)=>(o.cls==='myth'?UT[o.type].hp/50:0)+(o.cls==='hero'?12:0)+(o.cls==='cav'?4:0)+o.hp/100),
  run:(u,S,e)=>{faceTo(u,e);mStun(e,S.stun);e.petrT=G.t+S.stun*(e.cls==='myth'?.6:e.cls==='hero'?.5:1);G.fx.push({k:'freeze',x:e.x,y:e.y,t:G.t});mSnd('magicz',u)}},
 harpoon:{pick:(u,S,man)=>mPick(u,S.rng,(o,d)=>(heavyT(o)?5:0)+(o.cls==='arc'?2:0)+d*.3,2.2),
  run:(u,S,e)=>{faceTo(u,e);const dx=u.x-e.x,dy=u.y-e.y,l=hyp(dx,dy)||1;let k=0;for(let s=1;s<=10;s++){const nx=e.x+dx/l*(l-1)*s/10,ny=e.y+dy/l*(l-1)*s/10;if(!mPassable(nx,ny))break;k=s}e.x+=dx/l*(l-1)*k/10;e.y+=dy/l*(l-1)*k/10;e.path=null;mStun(e,.4);hit(u,e,S.dmg);u.tgt=e;u.st='attack';mSnd('cut',u);mFx(e.x,e.y,'#bfe0ff',3)}},
 grab:{pick:(u,S)=>mPick(u,S.rng,(o,d)=>(heavyT(o)?5:0)+o.hp/100),run:(u,S,e)=>{e.root=G.t+S.dur;e.grabT=G.t+S.dur;e.grabBy=u;e.grabDps=S.dps;mStun(e,.5);u.tgt=e;u.st='attack';mSnd('shield',u)}},
 execute:{pick:(u,S,man)=>{const e=mPick(u,S.rng,(o,d)=>(heavyT(o)?6:0)+o.hp/80);return e&&(man||heavyT(e)||e.hp>=250)?e:null},
  run:(u,S,e)=>{faceTo(u,e);let v=S.dmg+(S.pct||0)*(e.maxhp||0);if(S.heavy&&heavyT(e))v*=S.heavy;mApply(u,e,S,v);if(S.dodge){u.dodgeT=G.t+(S.dodgeT||2);u.dodgeF=S.dodge}if(typeof vfxMelee==='function')vfxMelee(u,e);mFx(e.x,e.y,'#ff8a6a',5);mSnd('heavy',u)}},
 confuse:{pick:(u,S,man)=>{const e=mPick(u,S.rng,(o,d)=>(heavyT(o)?5:0)+stat(o,'atk')/10);return e&&(man||heavyT(e))?e:null},run:(u,S,e)=>{mApply(u,e,S,S.dmg);G.fx.push({k:'curse',x:e.x,y:e.y,t:G.t});mSnd('magicz',u)}},
 shield:{trig:(u,S)=>u.hp<u.maxhp*.7&&mFoes(u,u.x,u.y,2.5).length>0,run:(u,S)=>{u.shT=G.t+S.dur;u.shF=S.shF;if(S.refl){u.reflT=G.t+S.dur;u.reflF=S.refl}G.fx.push({k:'armorfx',x:u.x,y:u.y,t:G.t});mSnd('shield',u)}},
 reflect:{trig:(u,S)=>u.hp<u.maxhp*.75&&G.t-(u.lastHit||-9)<1,run:(u,S)=>{u.reflT=G.t+S.dur;u.reflF=S.refl;u.hp=Math.min(u.maxhp,u.hp+u.maxhp*S.heal);G.fx.push({k:'armorfx',x:u.x,y:u.y,t:G.t});mSnd('tink',u)}},
 aegis:{trig:(u,S)=>{const f=mFoes(u,u.x,u.y,S.area+1.5).length;return f>=1&&(mPals(u,u.x,u.y,S.area).length>=2||f>=3||u.hp<u.maxhp*.6)},run:(u,S)=>{mPals(u,u.x,u.y,S.area).forEach(o=>{o.shT=G.t+S.dur;o.shF=S.shF});G.fx.push({k:'armorfx',x:u.x,y:u.y,t:G.t});mSnd('shield',u)}},
 regrow:{trig:(u,S)=>u.hp<u.maxhp*.5,run:(u,S)=>{u.hp=Math.min(u.maxhp,u.hp+u.maxhp*S.heal);u.atkT=G.t+S.dur;u.atkF=S.atk;G.fx.push({k:'healr',x:u.x,y:u.y,t:G.t-.9});mSnd('magicz',u)}},
 berserk:{trig:(u,S)=>u.hp<u.maxhp*.5&&mFoes(u,u.x,u.y,2).length>0,run:(u,S)=>{u.atkT=G.t+S.dur;u.atkF=S.atk;u.lsT=G.t+S.dur;u.lsF=S.ls||.35;G.fx.push({k:'shock',x:u.x,y:u.y,t:G.t,col:'#ff5a3a'});mSnd('heavy',u)}},
 rebirth:{trig:()=>false,run:()=>{}},
 frenzy:{trig:(u,S)=>mFoes(u,u.x,u.y,1.8).length>0,run:(u,S)=>{u.hasteT=G.t+S.dur;u.hasteF=S.haste;u.rateT=G.t+S.dur;u.rateF=S.rate;G.fx.push({k:'shock',x:u.x,y:u.y,t:G.t,col:'#ffb040'});mSnd('heavy',u)}},
 howl:{trig:(u,S)=>mPals(u,u.x,u.y,4).length>=2&&mFoes(u,u.x,u.y,5).length>0,run:(u,S)=>{mPals(u,u.x,u.y,4).forEach(o=>{o.atkT=G.t+6;o.atkF=1.25});mSnd('horn',u)}},
 healpulse:{pick:(u,S,man)=>{const h=mPals(u,u.x,u.y,S.area).filter(o=>o.hp<o.maxhp*.75&&!o.s);return h.length>=(man?1:2)||h.some(o=>o.hp<o.maxhp*.5)||(S.dmg&&mFoes(u,u.x,u.y,S.area).length>=2)?(h[0]||u):null},
  run:(u,S)=>{mPals(u,u.x,u.y,S.area).forEach(o=>{if(o.s)return;o.hp=Math.min(o.maxhp,o.hp+S.heal);if(S.shF){o.shT=G.t+S.dur;o.shF=S.shF}});if(S.dmg)mFoes(u,u.x,u.y,S.area).forEach(o=>mApply(u,o,{},S.dmg));G.fx.push({k:'healr',x:u.x,y:u.y,t:G.t-.6});mSnd('magicz',u)}},
 plague:{pick:(u,S,man)=>{const n=mFoes(u,u.x,u.y,S.area);return n.length>=(man?1:2)?n[0]:null},run:(u,S)=>{mFoes(u,u.x,u.y,S.area).forEach(o=>mApply(u,o,S,0));G.fx.push({k:'curse',x:u.x,y:u.y,t:G.t});mSnd('fire',u)}},
 frost:{pick:(u,S,man)=>{const n=mFoes(u,u.x,u.y,S.area);return n.length>=(man?1:2)?n[0]:null},run:(u,S)=>{mFoes(u,u.x,u.y,S.area).forEach(o=>{mApply(u,o,{dmg:0,slow:S.slow,dur:S.dur},S.dmg);if(hyp(o.x-u.x,o.y-u.y)<1.2){mStun(o,S.stun);o.frozen=Math.max(o.frozen||0,G.t+S.stun*.6)}});G.fx.push({k:'freeze',x:u.x,y:u.y,t:G.t});mSnd('magicz',u)}},
 firefield:{pick:(u,S,man)=>{if(S.atTarget){const e=mPick(u,S.rng,(o,d)=>mCluster(u,o,S.area)*2,1);const b=mBlds(u,u.x,u.y,S.rng)[0];return e&&(man||mCluster(u,e,S.area)>=2)?e:b||null}const n=mFoes(u,u.x,u.y,S.area);return n.length>=(man?1:2)||mBlds(u,u.x,u.y,S.area).length?u:null},
  run:(u,S,e)=>{const x=S.atTarget?e.x:u.x,y=S.atTarget?e.y:u.y;(G.mskF=G.mskF||[]).push({x,y,r:S.area,team:u.team,until:G.t+S.dur,dps:S.dps,src:u,bld:S.bld||1,nt:0});mFx(x,y,'#ff8a2a',8,1);mSnd('fire',u);mSnd('crash',u)}},
 eclipse:{pick:(u,S,man)=>{const n=mFoes(u,u.x,u.y,S.area);return n.length>=(man?1:2)?n[0]:null},run:(u,S)=>{mFoes(u,u.x,u.y,S.area).forEach(o=>mApply(u,o,S,S.dmg));G.fx.push({k:'curse',x:u.x,y:u.y,t:G.t});G.fx.push({k:'shock',x:u.x,y:u.y,t:G.t,col:'#3a2a5a'});mSnd('thunder',u)}},
 mark:{pick:(u,S,man)=>{const e=mPick(u,S.rng,(o,d)=>mCluster(u,o,S.area));return e&&(man||mCluster(u,e,S.area)>=2)?e:null},run:(u,S,e)=>{mFoes(u,e.x,e.y,S.area).forEach(o=>{o.markT=G.t+S.dur});G.fx.push({k:'mark',x:e.x,y:e.y,t:G.t,col:'#ff4a3a'});mSnd('magicz',u)}},
 clone:{pick:(u,S)=>mPick(u,S.rng,(o,d)=>-d),run:(u,S,e)=>{const p=animalSpot?{x:u.x+.6,y:u.y+.4}:{x:u.x,y:u.y};const c=spawnUnit(u.type,u.team,mPassable(p.x,p.y)?p.x:u.x,mPassable(p.x,p.y)?p.y:u.y,{tmp:S.dur});c.isClone=true;c.hp=c.maxhp=Math.round(u.maxhp*S.hp);c.st='attack';c.tgt=e;orderMove(c,e.x,e.y,.5);G.fx.push({k:'poof',x:c.x,y:c.y,t:G.t});mSnd('magicz',u)}},
 devour:{pick:(u,S,man)=>mPick(u,S.rng,(o,d)=>(o.cls!=='myth'&&o.cls!=='hero'&&o.hp<=S.kill?8:0)+o.hp/100),
  run:(u,S,e)=>{faceTo(u,e);if(e.cls!=='myth'&&e.cls!=='hero'&&!e.s&&e.hp<=S.kill){killUnit(e,u.team);u.hp=Math.min(u.maxhp,u.hp+u.maxhp*S.heal);mFx(e.x,e.y,'#8a1a1a',4)}else hit(u,e,S.dmg);mSnd('heavy',u)}},
 gust:{pick:(u,S,man)=>{const e=mPick(u,S.rng,(o,d)=>mCluster(u,o,1.5));if(!e)return null;const dir=Math.atan2(e.y-u.y,e.x-u.x);return mFoes(u,u.x,u.y,S.rng).filter(o=>inCone(u,o,dir,S.ang,S.rng)).length>=(man?1:2)?e:null},
  run:(u,S,e)=>{const dir=Math.atan2(e.y-u.y,e.x-u.x);mFoes(u,u.x,u.y,S.rng).filter(o=>inCone(u,o,dir,S.ang,S.rng)).forEach(o=>mApply(u,o,S,0));u.hasteT=G.t+3;u.hasteF=S.haste;G.fx.push({k:'wind',x:u.x,y:u.y,t:G.t});mSnd('throw',u)}},
 kite:{pick:(u,S,man)=>mPick(u,S.rng,(o,d)=>-d),run:(u,S)=>{const ts=mFoes(u,u.x,u.y,S.rng).sort((a,b)=>hyp(a.x-u.x,a.y-u.y)-hyp(b.x-u.x,b.y-u.y)).slice(0,S.n);ts.forEach(o=>G.proj.push({k:'arrow',x:u.x,y:u.y,z:16,tgt:o,dmg:S.dmg,team:u.team,src:u,sp:12}));u.hasteT=G.t+S.dur;u.hasteF=S.haste;mSnd('bow',u)}},
 smash:{pick:(u,S,man)=>{const b=mBlds(u,u.x,u.y,S.rng)[0];if(b)return b;const n=mFoes(u,u.x,u.y,S.area);return n.length>=(man?1:2)?n[0]:null},
  run:(u,S,e)=>{if(e.s)mApply(u,e,S,S.dmg);mFoes(u,u.x,u.y,S.area).forEach(o=>mApply(u,o,{stun:S.stun},S.dmg*.6));if(typeof vfxBldHit==='function'&&e.s)vfxBldHit(e,u.x,u.y,true,u);mFx(u.x,u.y,'#e0c890',6,1);mSnd('crash',u);G.shake=Math.max(G.shake||0,.2)}},
 bite:{pick:(u,S)=>mPick(u,S.rng,(o,d)=>o.hp/50),run:(u,S,e)=>{mApply(u,e,S,S.dmg);if(typeof vfxBite==='function')vfxBite(u,e)}}};
function faceTo(u,e){u.dir=(e.x-e.y)>(u.x-u.y)?1:-1}
function mProj(u,e,k,S,onHit){G.proj.push({k,x:u.x,y:u.y,z:20,tgt:null,tx:e.x,ty:e.y,dmg:0,team:u.team,sp:9,msk:onHit||(()=>{})})}

// ---------- ciclo por criatura ----------
function mskTick(u,dt){const S=MSK[u.type];if(!S)return false;if(u.mskCd===undefined)u.mskCd=G.t+Math.min(4,S.cd*.2);
 if(u.dash){const D=u.dash,t=Math.min(1,(G.t-D.t0)/D.dur);u.x=D.x0+(D.x1-D.x0)*t;u.y=D.y0+(D.y1-D.y0)*t;u.dz=D.arc*4*t*(1-t);u.moving=true;u.anim+=dt*8;if(t>=1){u.dash=null;u.dz=0;try{D.end&&D.end()}catch(e){}}return true}
 if(u.rateT>G.t)u.cd-=dt*(u.rateF-1);
 if(u.isClone||u.stun>G.t)return false;u.mskScan=(u.mskScan||0)-dt;if(u.mskScan>0)return false;u.mskScan=.35;
 if(!mReady(u))return false;const auto=u.mskAuto!==false||!isPl(u.team)||G.P[u.team]&&G.P[u.team].ai;if(!auto)return false;
 const K=MKIND[S.kind];if(!K)return false;
 if(K.trig){if(K.trig(u,S)){K.run(u,S);u.mskCd=G.t+S.cd*mskCdMul(u);u.mskLast=G.t}return false}
 const busy=u.st==='attack'||u.st==='idle'||u.st==='move'&&u.auto||(G.P[u.team]&&G.P[u.team].ai);if(!busy)return false;
 const tg=K.pick(u,S,false);if(tg){K.run(u,S,tg);u.mskCd=G.t+S.cd*mskCdMul(u);u.mskLast=G.t}return false}
function mskManual(u){const S=MSK[u.type];if(!S||!mReady(u)||u.stun>G.t||u.dash)return false;const K=MKIND[S.kind];if(!K)return false;
 if(K.trig){K.run(u,S);u.mskCd=G.t+S.cd*mskCdMul(u);return true}const tg=K.pick(u,S,true);if(!tg)return false;K.run(u,S,tg);u.mskCd=G.t+S.cd*mskCdMul(u);return true}
function mskOnDeath(u){const S=MSK[u.type];if(!S||S.kind!=='rebirth'||u.isClone||!mReady(u))return false;u.hp=u.maxhp*S.heal;u.mskCd=G.t+S.cd*mskCdMul(u);u.mskLast=G.t;
 mFoes(u,u.x,u.y,S.area).forEach(o=>mApply(u,o,{burn:3},S.dmg));mFx(u.x,u.y,'#ff9a3a',10,1);G.fx.push({k:'healr',x:u.x,y:u.y,t:G.t-.8});mSnd('fire',u);mSnd('magicz',u);return true}
// dano recebido: escudo, marca, esquiva e reflexo
function mskTake(e,v,src){if(e.shT>G.t)v*=e.shF;if(e.markT>G.t)v*=1.25;if(e.dodgeT>G.t&&Math.random()<e.dodgeF){if(typeof vfxNew==='function')vfxNew({k:'flash',x:e.x,y:e.y,z:12,life:.12,sz:5,col:'rgba(200,220,255,.8)',sh:false});return 0}
 if(e.reflT>G.t&&src&&src.hp>0&&!src.s&&src!==e&&!src.__rf){src.__rf=1;try{dmg(src,v*e.reflF,e)}finally{src.__rf=0}}return v}
// campos de fogo persistentes e agarrões
function mskFieldTick(dt){if(!G)return;if(G.mskF&&G.mskF.length){G.mskF=G.mskF.filter(f=>f.until>G.t);for(const f of G.mskF){f.nt-=dt;if(f.nt>0)continue;f.nt=.5;const u=f.src&&!f.src.dead?f.src:{team:f.team,cls:'myth',type:'gfogo'};
  nearUnits(f.x,f.y,f.r).forEach(o=>{if(!o.dead&&!o.hidden&&o.team!==2&&hostile(f.team,o.team)){dmg(o,f.dps*.5,{team:f.team});if(G.P[o.team]&&G.P[o.team].ai&&o.st!=='attack'&&o.cls!=='vil'){const a=Math.atan2(o.y-f.y,o.x-f.x);orderMove(o,o.x+Math.cos(a)*(f.r+1),o.y+Math.sin(a)*(f.r+1),.3)}}});
  G.blds.forEach(b=>{if(hostile(f.team,b.team)&&hyp(b.x-f.x,b.y-f.y)<f.r+b.s/2)dmg(b,f.dps*.5*f.bld,{team:f.team,s:1})});
  if(typeof vfxNew==='function')for(let i=0;i<5;i++){const a=Math.random()*6.283,d=Math.sqrt(Math.random())*f.r;vfxNew({k:i%2?'ember':'smoke',x:f.x+Math.cos(a)*d,y:f.y+Math.sin(a)*d,z:2,vx:0,vy:0,vz:i%2?14:8,life:1+Math.random(),sz:1.6,r:2,gr:10,col:i%2?'#ffa040':'rgba(70,56,46,.6)',sh:false})}
  if(Math.random()<.35)sfxAt('fire',f.x,f.y)}}
 for(const o of G.units){if(o.grabT>G.t&&!o.dead){if(!o.grabBy||o.grabBy.dead){o.grabT=0;o.root=0;continue}o.hp-=o.grabDps*dt;if(o.hp<=0)killUnit(o,o.grabBy.team)}}}
// indicadores de status sobre a unidade e da skill pronta/recarga
function mskDrawStatus(u,s){const T=G.t,top=-(UT[u.type].cls==='myth'?(UT[u.type].arch==='giant'?50:40)*(UT[u.type].sc||1):30)-(u.dz||0);let ix=s.x-10;const ic=(t,col)=>{X.fillStyle='rgba(0,0,0,.55)';X.beginPath();X.arc(ix,s.y+top-12,5,0,7);X.fill();X.fillStyle=col;X.font='bold 7px sans-serif';X.textAlign='center';X.fillText(t,ix,s.y+top-9.5);ix+=11};
 if(u.stun>T){for(let i=0;i<3;i++){const a=T*6+i*2.09;X.fillStyle='#ffe066';X.beginPath();X.arc(s.x+Math.cos(a)*7,s.y+top-4+Math.sin(a)*2.5,1.6,0,7);X.fill()}}
 if(u.shT>T){X.strokeStyle='rgba(255,215,90,.7)';X.lineWidth=1.2;X.beginPath();X.ellipse(s.x,s.y-12,11,15,0,0,7);X.stroke()}
 if(u.root>T){X.strokeStyle='rgba(90,160,80,.85)';X.lineWidth=1.4;X.beginPath();X.ellipse(s.x,s.y,9,4,0,0,7);X.stroke()}
 if(u.slowT>T)ic('❄','#9fd8ff');if(u.weakT>T)ic('↓','#c89aff');if(u.armT>T&&u.armD<0)ic('🛡','#ff8a6a');if(u.markT>T)ic('◎','#ff5a4a');if(u.atkT>T)ic('↑','#ffb040');if(u.hasteT>T)ic('»','#9affb0');if(u.dodgeT>T)ic('~','#d8e8ff');if(u.reflT>T)ic('⟲','#ffe7a0');
 if(u.cls==='myth'&&MSK[u.type]&&!u.isClone&&(u.team===ME&&sel.includes(u))){const r=mReady(u),f=r?1:1-((u.mskCd-T)/MSK[u.type].cd);const cx=s.x+12,cy=s.y+top-4;X.fillStyle='rgba(0,0,0,.55)';X.beginPath();X.arc(cx,cy,5,0,7);X.fill();X.strokeStyle=r?'#ffd67a':'rgba(255,214,122,.55)';X.lineWidth=1.6;X.beginPath();X.arc(cx,cy,5,-Math.PI/2,-Math.PI/2+6.283*clamp(f,0,1));X.stroke();X.fillStyle=r?'#ffe9a0':'#a89a7a';X.font='bold 7px sans-serif';X.textAlign='center';X.fillText('✦',cx,cy+2.5)}}
// ficha da unidade
function mskInfo(u){const S=MSK[u.type];if(!S)return'';const R=MROLE[S.role],r=mReady(u),left=Math.max(0,Math.ceil((u.mskCd||0)-G.t));
 return'<div class="mskbox" style="margin-top:6px;padding:6px 8px;border:1px solid rgba(201,162,74,.55);border-radius:8px;background:rgba(201,162,74,.1);font-size:12.5px;line-height:1.35"><b style="color:#ffe2a0">✦ '+S.n+'</b> <span style="opacity:.8">· '+MTYPE[S.type]+' · recarga '+S.cd+' s'+(S.rng?' · alcance '+S.rng:'')+' · </span><span id="mskcd" style="font-weight:800;color:'+(r?'#7bd88f':'#f2c94c')+'">'+(u.isClone?'ilusão':r?'PRONTA':left+' s')+'</span><br>'+S.d+'<br><span style="color:#ffd67a">'+R.ic+' '+R.n+'</span> · <span style="color:#9fe0a0">forte: '+R.forte+'</span> · <span style="color:#ff9a8a">fraco: '+R.fraco+'</span></div>'}
function mskUi(){const el=document.getElementById('mskcd');if(!el||sel.length!==1||!sel[0]||sel[0].cls!=='myth')return;const u=sel[0],r=mReady(u),left=Math.max(0,Math.ceil((u.mskCd||0)-G.t));el.textContent=u.isClone?'ilusão':r?'PRONTA':left+' s';el.style.color=r?'#7bd88f':'#f2c94c'}
function bonus(a,d){return bonusBase(a,d)*mythMatrix(a,d)}

// ================= Polimento de jogabilidade, encaixe e HUD =================
const POLISH_CSS=`
.msg{top:8px!important;gap:3px!important;width:min(70%,520px)!important}
.msg div{font-size:13px!important;padding:4px 12px!important;border-radius:999px!important;background:rgba(8,14,22,.78)!important;backdrop-filter:blur(2px);box-shadow:0 2px 8px rgba(0,0,0,.35)}
.msg div:nth-child(n+3){display:none}
@media (max-width:760px){.msg{left:62px!important;right:122px!important;transform:none!important;width:auto!important;top:6px!important}.msg div{font-size:12px!important;padding:3px 9px!important;line-height:1.25}.msg div:nth-child(n+2){display:none}}
.rot{bottom:8px!important;top:auto!important;left:50%!important;font-size:11px!important;padding:3px 9px!important;border-radius:999px!important;opacity:0;animation:rotHint 7s ease 1.2s forwards}
@keyframes rotHint{0%{opacity:0}8%,80%{opacity:.85}100%{opacity:0;visibility:hidden}}
.idle button,.pw button,.top .tbtn,.cmds button,.seg button,.tbtn{transition:transform .08s ease,filter .12s ease,box-shadow .12s ease}
.idle button:active,.pw button:active,.top .tbtn:active,.cmds button:not(:disabled):active,.tbtn:active{transform:translateY(1px) scale(.96);filter:brightness(1.3)}
.idle button:hover,.cmds button:not(:disabled):hover,.top .tbtn:hover{filter:brightness(1.15)}
.idle button:focus-visible,.cmds button:focus-visible,.pw button:focus-visible,.top .tbtn:focus-visible{outline:2px solid #ffe08a;outline-offset:2px}
.idle button.on,.cmds button.on{box-shadow:0 0 0 2px #ffe08a,0 0 12px rgba(255,214,122,.55)!important}
body .bot .info{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-bottom:4px}
body .bot .cmds{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-bottom:4px}
body .bot .info .stats{display:flex!important;flex-wrap:wrap;gap:2px 8px}
@media (max-width:760px){body .bot{height:min(38vh,210px)!important}body .bot .info h3{font-size:14px!important;line-height:1.15}body .bot .info .stats{font-size:11px!important}body .bot .info .sub{font-size:11px!important;line-height:1.3}body .bot .info p,body .bot .info div{line-height:1.3}.mskbox{font-size:11px!important}}
@media (max-width:760px){.top .res{font-size:12.5px!important;padding:1px 6px!important;gap:3px!important}.top{gap:4px!important}}
@media (max-height:500px){body .bot{height:min(42vh,150px)!important}.msg{top:4px!important;left:auto!important;right:132px!important;transform:none!important;width:min(46%,420px)!important;align-items:flex-end!important}.msg div{font-size:11px!important;padding:3px 9px!important;text-align:right}.msg div:nth-child(n+2){display:none}.pw{max-height:calc(100% - 12px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}.pw::-webkit-scrollbar{display:none}}
.cmds button{overflow:hidden}
body .bot:has(.cmds:empty){grid-template-columns:minmax(0,1fr) auto!important}body .bot .cmds:empty{display:none}
@media (max-width:760px),(max-height:500px){.cmds button{font-size:9.5px!important;letter-spacing:-.2px;word-break:break-word}}
`;
{const st=document.createElement('style');st.textContent=POLISH_CSS;document.head.appendChild(st)}
// botão de centralizar na cidade (e tecla H)
{const idle=document.getElementById('idle');if(idle&&!document.getElementById('bHome')){const b=document.createElement('button');b.id='bHome';b.textContent='🏛 Cidade';b.title='Centralizar no Centro da Cidade (H)';idle.insertBefore(b,idle.children[1]||null);b.onclick=()=>camHome()}}
let HOMEI=0;function camHome(){if(!G)return;const tcs=G.blds.filter(b=>b.team===ME&&!b.dead&&(b.type==='tc'||b.type==='fortress'));if(!tcs.length)return;const b=tcs[HOMEI++%tcs.length];CAM.x=isoX(b.x,b.y);CAM.y=isoY(b.x,b.y);CAMV=null;sel=[b];selRes=null;renderPanel()}
addEventListener('keydown',e=>{if(!G||e.target.tagName==='INPUT')return;if(e.key==='h'||e.key==='H')camHome()});
// inércia da câmera ao arrastar com o dedo
let CAMV=null,CAMT=0;function camInertia(){const now=performance.now(),dt=Math.min(.05,(now-(CAMT||now))/1000);CAMT=now;if(!CAMV||!G)return;CAM.x+=CAMV.x*dt;CAM.y+=CAMV.y*dt;const k=Math.exp(-5*dt);CAMV.x*=k;CAMV.y*=k;if(Math.hypot(CAMV.x,CAMV.y)<8)CAMV=null}
// anel de seleção no chão (unidades) e losango ampliado com cantoneiras (construções)
function selCol(team){return team===ME?'#8be39a':team===2?'#f2e3a0':'#ff6a5a'}
function selRingUnit(u,s){const t=UT[u.type],r=t.r*(t.sc||1),rx=Math.max(9,r*TW*.72),ry=Math.max(4.5,r*TH*.72),c=selCol(u.team),pulse=u.selT&&G.t-u.selT<.35?1+(.35-(G.t-u.selT))*.9:1;
 X.save();X.translate(s.x,s.y);X.scale(pulse,pulse);X.fillStyle=c;X.globalAlpha=.14;X.beginPath();X.ellipse(0,0,rx,ry,0,0,7);X.fill();X.globalAlpha=.95;X.strokeStyle=c;X.lineWidth=1.6;X.beginPath();X.ellipse(0,0,rx,ry,0,0,7);X.stroke();
 X.globalAlpha=.55;X.lineWidth=1;X.beginPath();X.ellipse(0,0,rx+2.5,ry+1.3,0,.2,1.2);X.stroke();X.beginPath();X.ellipse(0,0,rx+2.5,ry+1.3,0,Math.PI+.2,Math.PI+1.2);X.stroke();X.restore()}
function selDiamondBld(b){const c=selCol(b.team),e=.35,x0=b.tx-e,y0=b.ty-e,S=b.s+e*2,P=(i,j)=>[isoX(i,j),isoY(i,j)],pts=[P(x0,y0),P(x0+S,y0),P(x0+S,y0+S),P(x0,y0+S)];
 X.save();X.fillStyle=c;X.globalAlpha=.12;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.closePath();X.fill();X.globalAlpha=.9;X.strokeStyle=c;X.lineWidth=1.6;X.stroke();
 X.lineWidth=3;X.globalAlpha=1;const L=.22;for(let i=0;i<4;i++){const a=pts[i],bq=pts[(i+1)%4],cq=pts[(i+3)%4];X.beginPath();X.moveTo(a[0]+(bq[0]-a[0])*L,a[1]+(bq[1]-a[1])*L);X.lineTo(...a);X.lineTo(a[0]+(cq[0]-a[0])*L,a[1]+(cq[1]-a[1])*L);X.stroke()}X.restore()}
// destaque rápido do alvo de uma ordem (unidade, construção ou recurso)
function hlRing(o){if(!o||!o.hlT||G.t-o.hlT>.6)return;const a=1-(G.t-o.hlT)/.6,s=toScreenW(o.x,o.y),r=o.s?o.s*TW*.42:(UT[o.type]?UT[o.type].r*(UT[o.type].sc||1)*TW*.8:16);X.save();X.globalAlpha=a;X.strokeStyle=o.hlC||'#fff';X.lineWidth=2;X.beginPath();X.ellipse(s.x,s.y,r*(1.25-a*.25),r*.5*(1.25-a*.25),0,0,7);X.stroke();X.restore()}
// pátio sob as construções: terra batida com borda orgânica, sombra de contato junto à base e calçamento nas grandes
function drawPatios(onScr){X.save();X.transform(TW/2,TH/2,-TW/2,TH/2,0,0);
 for(const b of G.blds){if(BT[b.type].farm||b.dead||(b.type==='dock'&&b.wet))continue;if(!onScr(b.x,b.y))continue;if(b.team!==ME&&!G.exp[(b.ty|0)*N+(b.tx|0)])continue;const big=b.s>=3,R0=b.s*.5+(big?1.35:1.05);
  X.beginPath();for(let k=0;k<=18;k++){const a=k/18*6.283,rr=R0*(.86+.14*h2(b.id,k%18,7)),qx=b.x+Math.cos(a)*rr*1.05,qy=b.y+Math.sin(a)*rr*1.05;k?X.lineTo(qx,qy):X.moveTo(qx,qy)}X.closePath();
  const g=X.createRadialGradient(b.x,b.y,b.s*.35,b.x,b.y,R0*1.05);g.addColorStop(0,'rgba(128,100,64,.62)');g.addColorStop(.62,'rgba(138,110,70,.38)');g.addColorStop(1,'rgba(140,112,72,0)');X.fillStyle=g;X.fill();
}
 X.restore()}
// minimapa: terreno explorado nítido, inexplorado escuro, minerais e construções destacados, câmera em dourado
let MMEX=null,MMEXT=-9,MMBG2=null;
function renderMini(){const W=mm.width,H=mm.height;MX.setTransform(1,0,0,1,0,0);const bg=MX.createRadialGradient(W/2,H/2,W*.1,W/2,H/2,W*.75);bg.addColorStop(0,'#16222e');bg.addColorStop(1,'#0a1018');MX.fillStyle=bg;MX.fillRect(0,0,W,H);
 const s=W/N/2*.98;MX.setTransform(s,s/2,-s,s/2,W/2,H/4);
 if(!MMBG2){MMBG2=document.createElement('canvas');MMBG2.width=N;MMBG2.height=N;const c=MMBG2.getContext('2d');const cols=['#78ad4c','#5f9440','#a8875a','#e8d49a','#3a86c4','#ecd08c','#8a8278','#b4ab9a','#6a8448','#80bccc'];for(let i=0;i<N*N;i++){c.fillStyle=cols[G.map.tile[i]]||'#555';c.fillRect(i%N,(i/N)|0,1,1)}}
 if(!MMEX||MMEX.width!==N){MMEX=document.createElement('canvas');MMEX.width=N;MMEX.height=N;MMEX.getContext('2d',{willReadFrequently:true})}
 if(G.t-MMEXT>.5||MMEXT>G.t){MMEXT=G.t;const c=MMEX.getContext('2d');c.clearRect(0,0,N,N);c.drawImage(MMBG2,0,0);const im=c.getImageData(0,0,N,N),d=im.data;for(let i=0;i<N*N;i++){if(!G.exp[i])d[i*4+3]=0;else if(G.vis[i]!==2){d[i*4]*=.62;d[i*4+1]*=.62;d[i*4+2]*=.66}}c.putImageData(im,0,0)}
 MX.imageSmoothingEnabled=false;MX.fillStyle='rgba(40,56,70,.55)';MX.fillRect(0,0,N,N);MX.drawImage(MMEX,0,0);
 MX.strokeStyle='rgba(201,162,74,.55)';MX.lineWidth=.8;MX.strokeRect(0,0,N,N);
 for(const r of G.res){const i=(r.y|0)*N+(r.x|0);if(!G.exp[i])continue;if(r.k==='tree'){MX.fillStyle='rgba(28,64,26,.85)';MX.fillRect(r.x-.5,r.y-.5,1,1);continue}
  const col=r.k==='gold'?'#ffd84a':r.k==='stone'?'#e6e6e6':r.k==='iron'?'#9ec4e8':r.k==='fish'?'#d8f2ff':r.k==='bush'?'#ff6a7a':r.k==='carcass'?'#ff8a5a':null;if(!col)continue;const z=r.k==='gold'||r.k==='stone'||r.k==='iron'?2.2:1.4;MX.fillStyle='rgba(0,0,0,.6)';MX.fillRect(r.x-z/2-.4,r.y-z/2-.4,z+.8,z+.8);MX.fillStyle=col;MX.fillRect(r.x-z/2,r.y-z/2,z,z)}
 for(const b of G.blds){if(b.team!==ME&&!G.exp[(b.ty|0)*N+(b.tx|0)])continue;const z=Math.max(b.s,2.2),o=(z-b.s)/2;MX.fillStyle='rgba(0,0,0,.75)';MX.fillRect(b.tx-o-.6,b.ty-o-.6,z+1.2,z+1.2);MX.fillStyle=TEAMC[b.team];MX.fillRect(b.tx-o,b.ty-o,z,z);if(b.type==='tc'||b.type==='wonder'){MX.fillStyle='#fff';MX.fillRect(b.x-.7,b.y-.7,1.4,1.4)}}
 for(const u of G.units){if(u.dead||u.hidden)continue;if(u.team!==ME&&!G.vis[(clamp(u.y|0,0,N-1))*N+clamp(u.x|0,0,N-1)])continue;if(u.cls==='animal'){MX.fillStyle='rgba(240,230,200,.7)';MX.fillRect(u.x-.5,u.y-.5,1,1);continue}MX.fillStyle=isPl(u.team)?shade(TEAMC[u.team],1.35):'#ddd';MX.fillRect(u.x-.9,u.y-.9,1.8,1.8)}
 const c=[toWorld(0,0),toWorld(vw,0),toWorld(vw,vh),toWorld(0,vh)];MX.lineJoin='round';MX.strokeStyle='rgba(0,0,0,.6)';MX.lineWidth=2.4;MX.beginPath();c.forEach((p,i)=>i?MX.lineTo(p.x,p.y):MX.moveTo(p.x,p.y));MX.closePath();MX.stroke();MX.strokeStyle='#ffd67a';MX.lineWidth=1.1;MX.stroke()}
// feedback de ordens: onda no chão com a cor do tipo de ordem e destaque do alvo
function cmdUnits(us,x,y,shift,pre){const r=cmdUnitsBase(us,x,y,shift,pre);if(!G||!us||!us.length)return r;const tg=pre||entityAt(x,y,ME,true);let col='#ffffff',o=null;
 if(tg){o=tg.e;if(tg.kind==='unit'&&hostile(ME,o.team))col='#ff5a4a';else if(tg.kind==='bld'&&hostile(ME,o.team))col='#ff5a4a';else if(tg.kind==='res')col='#ffd67a';else if(tg.kind==='unit'&&o.team===2)col='#ff9a5a';else if(tg.kind==='bld')col='#8ad0ff'}
 if(o){o.hlT=G.t;o.hlC=col}const px=o?o.x:x,py=o?o.y:y;if(typeof vfxNew==='function'){vfxNew({k:'ring',x:px,y:py,life:.55,r:3,gr:26,col:col==='#ffffff'?'rgba(255,255,255,.9)':col,sh:false});vfxNew({k:'ring',x:px,y:py,life:.4,r:1,gr:14,col:col==='#ffffff'?'rgba(255,255,255,.7)':col,sh:false})}return r}
let PREVSEL=new Set();function selTrack(){if(!G)return;const cur=new Set(sel);for(const u of sel)if(!PREVSEL.has(u))u.selT=G.t;PREVSEL=cur}

// ================= Regras centralizadas e diagnóstico =================
// Bônus de civilização como dados (lidos por recalcPas → pas → stat/costOf/gatherRate), sem checagens soltas pelo código.
CIVS.greg.bonus={infArm:1};CIVS.greg.bonTxt='Infantaria +1 de armadura';
CIVS.egito.bonus={unitGold:.85};CIVS.egito.bonTxt='Unidades custam 15% menos ouro';
CIVS.nord.bonus={infAtk:1.08};CIVS.nord.bonTxt='Infantaria +8% de ataque';
CIVS.azt.bonus={milSpd:1.07};CIVS.azt.bonTxt='Unidades militares 7% mais rápidas';
// a doca recebe só comida (peixe); centro e armazém recebem tudo
BT.dock.dropK=['f'];BT.store.d='Ponto de entrega de madeira, ouro, pedra, ferro e comida.';
function unitMaxHp(p,type,age){const t=UT[type];let hp=t.hp;if(!p)return hp;if(t.cls==='myth')hp*=pas(p,'mythHp',1);if(['inf','arc','cav','hero'].includes(t.cls))hp*=pas(p,'humHp',1)*(1+((age||1)-1)*.08);if(t.heavy)hp*=pas(p,'heavyHp',1);if(t.elite)hp*=pas(p,'eliteHp',1);return hp}
function bldMaxHp(p,type){return BT[type].hp*(p?pas(p,'bldHp',1)*(BT[type].wall?pas(p,'wallHp',1):1):1)}
function recalcCap(p){if(!G||!G.blds)return;let c=0;for(const b of G.blds)if(b.team===p.id&&b.done&&!b.dead&&BT[b.type].pop)c+=BT[b.type].pop;p.cap=Math.min(POPMAX,c)}
// bônus de vida aplicados também ao que já existe (ex.: deus menor novo ou Alvenaria), preservando a proporção de vida
function applyHpBonuses(p){if(!G||!G.units||p.id===undefined||G.P[p.id]!==p)return;
 for(const b of G.blds){if(b.team!==p.id)continue;const m=bldMaxHp(p,b.type);if(Math.abs(m-b.maxhp)>.5){b.hp=b.hp*m/b.maxhp;b.maxhp=m}}
 for(const u of G.units){if(u.team!==p.id||u.dead||u.tmp)continue;const m=unitMaxHp(p,u.type,u.age);if(Math.abs(m-u.maxhp)>.5){u.hp=u.hp*m/u.maxhp;u.maxhp=m}}}
// atributos efetivos de uma unidade que o jogador treinaria agora (fichas mostram o valor real)
function effUnit(p,type){const t=UT[type],G0=G;const u={type,cls:t.cls,team:p.id,age:p.age};return{hp:Math.round(unitMaxHp(p,type,p.age)),atk:+stat(u,'atk').toFixed(1),arm:stat(u,'arm'),rng:t.rng?+stat(u,'rng').toFixed(1):0,spd:+stat(u,'spd').toFixed(2)}}
function effTip(p,type){const e=effUnit(p,type),t=UT[type],b=(v,base)=>v!==base?' ('+(v>base?'+':'')+(Math.round((v-base)*10)/10)+')':'';
 return (t.n||uname(p.id,type))+': ❤'+e.hp+b(e.hp,t.hp)+' ⚔'+e.atk+b(e.atk,t.atk)+' 🛡'+e.arm+b(e.arm,t.arm)+(t.rng?' 🎯'+e.rng+b(e.rng,t.rng):'')+' 👟'+e.spd+(t.cls==='myth'&&typeof MSK!=='undefined'&&MSK[type]?' · ✦ '+MSK[type].n+' ('+MROLE[MSK[type].role].n+'): '+MSK[type].d:'')}

// ---------- diagnóstico de regras ----------
const AUD_MEAS={
 infAtk:p=>stat({type:'inf',cls:'inf',team:p.id,age:1},'atk'),arcAtk:p=>stat({type:'arc',cls:'arc',team:p.id,age:1},'atk'),cavAtk:p=>stat({type:'cav',cls:'cav',team:p.id,age:1},'atk'),
 humAtk:p=>stat({type:'arc',cls:'arc',team:p.id,age:1},'atk'),mythAtk:p=>stat({type:'minotauro',cls:'myth',team:p.id,age:1},'atk'),
 infArm:p=>stat({type:'inf',cls:'inf',team:p.id,age:1},'arm'),humArm:p=>stat({type:'arc',cls:'arc',team:p.id,age:1},'arm'),arcRng:p=>stat({type:'arc',cls:'arc',team:p.id,age:1},'rng'),
 spd:p=>stat({type:'vil',cls:'vil',team:p.id,age:1},'spd'),milSpd:p=>stat({type:'inf',cls:'inf',team:p.id,age:1},'spd'),
 gather:p=>gatherRate({team:p.id,st:'gather'},'w')/(pas(p,'wood',1)),food:p=>gatherRate({team:p.id,st:'gather'},'f')/pas(p,'gather',1),gold:p=>gatherRate({team:p.id,st:'gather'},'g')/pas(p,'gather',1),
 stone:p=>gatherRate({team:p.id,st:'gather'},'p')/pas(p,'gather',1),iron:p=>gatherRate({team:p.id,st:'gather'},'i')/pas(p,'gather',1),wood:p=>gatherRate({team:p.id,st:'gather'},'w')/pas(p,'gather',1),
 humHp:p=>unitMaxHp(p,'inf',1),mythHp:p=>unitMaxHp(p,'minotauro',1),bldHp:p=>bldMaxHp(p,'house'),unitGold:p=>costOf(p,'cav').g||costOf(p,'hero').g,
 favor:p=>{const f0=p.fav,w0=p.wor,l0=p.wl;p.fav=0;p.wor=1e6;p.wl=5;addFavor(p,10);const r=p.fav;p.fav=f0;p.wor=w0;p.wl=l0;return r},
 regen:p=>p.pas.regen?(/p\.pas\.regen/.test(playerTick.toString())?1:0):0};
const AUD_ADD={infArm:1,arcRng:1,humArm:1,regen:1};
function audPlayer(civ,gods,major,wl,techs){return{id:7,civ,gods:gods||[],major:major||'zeus',wl:wl||0,techs:techs||[],pas:{},buffs:{},ai:false,age:1,fav:0,wor:0,acd:{}}}
function audWith(p,fn){const g0=G;let made=false;if(!G){G={t:0,P:[],units:[],blds:[],diff:1};made=true}const keep=G.P[7];G.P[7]=p;try{recalcPas(p);return fn()}finally{if(keep===undefined)delete G.P[7];else G.P[7]=keep;if(made)G=g0}}
function audEffect(src,P,civ,godsA,godsB,major,wlA,wlB){const out=[];for(const k in P){const m=AUD_MEAS[k];if(!m){out.push({ok:false,area:'bônus',msg:src+': chave "'+k+'" não tem regra de cálculo'});continue}
  const pa=audPlayer(civ,godsA,major,wlA),pb=audPlayer(civ,godsB,major,wlB);const a=audWith(pa,()=>m(pa)),b=audWith(pb,()=>m(pb));
  const want=AUD_ADD[k]?(k==='regen'?1:P[k]):P[k];let ok,got;
  if(k==='regen'){got=b;ok=b===1}else if(AUD_ADD[k]){got=+(b-a).toFixed(3);ok=Math.abs(got-want)<.01}else{got=a?+(b/a).toFixed(3):0;ok=Math.abs(got-want)<.012}
  out.push({ok,area:'bônus',msg:src+' · '+k+': esperado '+(AUD_ADD[k]?'+'+want:'×'+want)+', medido '+(AUD_ADD[k]?'+'+got:'×'+got)})}return out}
function audText(src,txt,P){if(!txt||!P)return null;const keys=Object.keys(P);if(keys.length!==1)return null;const k=keys[0],v=P[k];const m=txt.match(/([+-]?\d+)\s*%/);
 if(m&&!AUD_ADD[k]){const pct=Math.round((v-1)*100);const n=Math.abs(+m[1])*(txt.includes('menos')||m[1].startsWith('-')?-1:1);if(Math.abs(Math.abs(n)-Math.abs(pct))>1)return{ok:false,area:'texto',msg:src+': texto diz '+m[0]+' mas o valor é ×'+v}}
 const a=txt.match(/\+(\d+(?:[.,]\d+)?) de (armadura|alcance)/);if(a&&AUD_ADD[k]&&Math.abs(parseFloat(a[1].replace(',','.'))-v)>.01)return{ok:false,area:'texto',msg:src+': texto diz +'+a[1]+' mas o valor é +'+v};return{ok:true,area:'texto',msg:src+': texto confere'}}
let AUD_FIX=false;// a auditoria só lê; corrigir é explícito: auditoriaCorrigir()
function auditoriaCorrigir(){AUD_FIX=true;try{return auditoria(false)}finally{AUD_FIX=false}}
function auditoria(quiet){const R0=[];const push=r=>{if(r)R0.push(r)};
 // 1) bônus de civilização
 for(const c in CIVS){const B=CIVS[c].bonus;if(!B){push({ok:false,area:'civilização',msg:CIVS[c].n+': sem bônus definido'});continue}
  const pa=audPlayer('__base');for(const k in B){const m=AUD_MEAS[k];audOnly(k,B[k]);const pb=audPlayer('__aud');if(!m){push({ok:false,area:'civilização',msg:CIVS[c].n+': chave "'+k+'" sem regra'});continue}const a=audWith(pa,()=>m(pa)),b=audWith(pb,()=>m(pb));const ok=AUD_ADD[k]?Math.abs((b-a)-B[k])<.01:Math.abs(b/a-B[k])<.012;
   push({ok,area:'civilização',msg:CIVS[c].n+' · '+k+': esperado '+(AUD_ADD[k]?'+'+B[k]:'×'+B[k])+', medido '+(AUD_ADD[k]?'+'+(b-a).toFixed(2):'×'+(b/a).toFixed(3))})}
  push(audText('Civilização '+CIVS[c].n,CIVS[c].bonTxt,B))}
 // 2) deuses (passivo próprio e habilidades por nível de adoração)
 for(const g in GODS){const G2=GODS[g];if(G2.pas){audEffect(G2.n,G2.pas,'__base',[],[g],'__none',0,0).forEach(push);push(audText(G2.n,G2.pt,G2.pas))}
  (G2.abil||[]).forEach(a=>{if(a.pas){audEffect(G2.n+' / '+a.n,a.pas,'__base',[],[],g,a.lv-1,a.lv).forEach(push);push(audText(G2.n+' / '+a.n,a.d,a.pas))}
   if(a.act&&!POWERS[a.act])push({ok:false,area:'poder',msg:G2.n+' / '+a.n+': efeito "'+a.act+'" inexistente'})});
  if(G2.power&&!POWERS[G2.power])push({ok:false,area:'poder',msg:G2.n+': poder "'+G2.power+'" inexistente'});
  [].concat(G2.creatures||[],G2.myth?[G2.myth]:[],G2.sum?[G2.sum]:[]).forEach(u=>{if(!UT[u])push({ok:false,area:'dados',msg:G2.n+': criatura "'+u+'" não existe'})})}
 // 3) tecnologias
 for(const t in TECHS){const T=TECHS[t];const pa=audPlayer('__base'),pb=audPlayer('__base',[],'__none',0,[t]);
  for(const k in T.eff){const m=AUD_MEAS[k];if(!m){push({ok:false,area:'tecnologia',msg:T.n+': chave "'+k+'" sem regra'});continue}const a=audWith(pa,()=>m(pa)),b=audWith(pb,()=>m(pb));const ok=AUD_ADD[k]?Math.abs((b-a)-T.eff[k])<.01:Math.abs(b/a-T.eff[k])<.012;
   push({ok,area:'tecnologia',msg:T.n+' · '+k+': esperado '+(AUD_ADD[k]?'+'+T.eff[k]:'×'+T.eff[k])+', medido '+(AUD_ADD[k]?'+'+(b-a).toFixed(2):'×'+(b/a).toFixed(3))})}
  if(T.req&&!TECHS[T.req])push({ok:false,area:'tecnologia',msg:T.n+': pré-requisito inexistente'});push(audText('Tecnologia '+T.n,T.d,T.eff))}
 // 4) integridade de dados
 for(const b in BT){(BT[b].trains||[]).forEach(k=>{if(k!=='myth'&&!UT[k])push({ok:false,area:'dados',msg:BT[b].n+' treina "'+k+'" inexistente'})});if(!(BT[b].hp>0))push({ok:false,area:'dados',msg:BT[b].n+': vida inválida'})}
 for(const k in UT){const t=UT[k];if(!(t.hp>0))push({ok:false,area:'dados',msg:k+': vida inválida'});if(t.cls==='myth'&&typeof MSK!=='undefined'&&!MSK[k])push({ok:false,area:'mítico',msg:(t.n||k)+': sem skill mítica'})}
 {const my=Object.keys(UT).filter(k=>UT[k].cls==='myth'),ok=typeof MSK!=='undefined'?my.filter(k=>MSK[k]&&MKIND[MSK[k].kind]).length:0;push({ok:ok===my.length,area:'mítico',msg:'Criaturas míticas com skill funcional: '+ok+'/'+my.length})}
 // 5) estado da partida em andamento
 if(G&&G.P&&G.units&&G.map){for(const p of G.P){if(!p||p.id===undefined)continue;const c0=p.cap;recalcCap(p);push({ok:c0===p.cap,area:'partida',msg:'População máxima de '+(CIVS[p.civ]?CIVS[p.civ].n:p.id)+': '+p.cap+(c0!==p.cap?' (estava '+c0+')':'')});
   ['f','w','g','p','i'].forEach(k=>{if((p[k]||0)<-.01){push({ok:false,area:'partida',msg:'Recurso negativo '+k+': '+p[k]});p[k]=0}})}
  let bad=0,stuck=0,deadT=0;for(const u of G.units){if(u.dead)continue;if(u.cls!=='boat'&&!UT[u.type].amph&&!u.hidden&&G.map.block[(u.y|0)*N+(u.x|0)]&&!G.bldAt[(u.y|0)*N+(u.x|0)])bad++;if(u.tgt&&u.tgt.dead){deadT++;if(AUD_FIX){u.tgt=null;if(u.st==='attack')u.st='idle'}}if(u.goal&&u.stuckN>8)stuck++}
  push({ok:bad===0,area:'partida',msg:'Unidades sobre tiles bloqueados: '+bad});push({ok:true,area:'partida',msg:'Alvos mortos limpos: '+deadT});push({ok:stuck===0,area:'partida',msg:'Unidades presas há mais de 8 s: '+stuck});
  let occ=0;for(const b of G.blds)for(let y=b.ty;y<b.ty+b.s;y++)for(let x=b.tx;x<b.tx+b.s;x++)if(G.bldAt[y*N+x]!==b)occ++;push({ok:occ===0,area:'partida',msg:'Ocupação de tiles das construções inconsistente: '+occ})}
 const fails=R0.filter(r=>!r.ok);if(!quiet){console.groupCollapsed('Era dos Deuses · diagnóstico de regras: '+(R0.length-fails.length)+' ok, '+fails.length+' falha(s)');fails.forEach(f=>console.warn('['+f.area+'] '+f.msg));console.groupEnd()}
 return{total:R0.length,ok:R0.length-fails.length,fails,items:R0}}
window.auditoria=()=>auditoria(false);
function openDiag(){const r=auditoria(true),wasP=paused;paused=true;let el=document.getElementById('diagScr');if(!el){el=document.createElement('section');el.className='scr';el.id='diagScr';el.innerHTML='<div class="box" id="diagBox" style="max-width:860px"></div>';document.body.appendChild(el)}
 const areas=[...new Set(r.items.map(i=>i.area))];
 document.getElementById('diagBox').innerHTML='<h1 style="font-size:26px">🩺 Diagnóstico de regras</h1><p class="sub">'+r.ok+' de '+r.total+' verificações passaram. Cada bônus é medido no cálculo real do jogo (ataque, armadura, coleta, custo, vida, favor), comparado com o valor declarado e com o texto mostrado ao jogador.</p>'+
  areas.map(a=>{const it=r.items.filter(i=>i.area===a),f=it.filter(i=>!i.ok);return'<details'+(f.length?' open':'')+' style="margin:6px 0"><summary style="cursor:pointer;font-weight:800">'+(f.length?'⚠ ':'✓ ')+a+' — '+(it.length-f.length)+'/'+it.length+'</summary><div style="font-size:13px;max-height:220px;overflow:auto;padding:4px 8px">'+it.map(i=>'<div style="color:'+(i.ok?'#2d6a2d':'#a02818')+'">'+(i.ok?'✓ ':'✗ ')+i.msg+'</div>').join('')+'</div></details>'}).join('')+
  '<div class="row" style="justify-content:center;margin-top:10px"><button class="go" id="diagClose">Fechar</button></div>';
 el.classList.add('on');document.getElementById('diagClose').onclick=()=>{el.classList.remove('on');paused=wasP&&!!G}}

// destravador: unidade com destino que não sai do lugar recalcula caminho, é empurrada para tile livre e, se insistir, desiste da ordem
function unstickUnits(){if(!G||G.t-(G.unsT||0)<.5)return;G.unsT=G.t;for(const u of G.units){if(u.dead||u.hidden||u.cls==='animal'||u.cls==='boat'||!u.goal||u.working||(UT[u.type]&&(UT[u.type].fly||UT[u.type].amph))){u.stuckN=0;continue}
  const lx=u.unsX,ly=u.unsY;u.unsX=u.x;u.unsY=u.y;if(lx===undefined)continue;const g=u.goal,far=hyp(g.x-u.x,g.y-u.y)>Math.max(.4,g.reach+.2);
  if(far&&hyp(u.x-lx,u.y-ly)<.03&&!u.needPath&&!(u.st==='attack'&&u.tgt&&distTo(u,u.tgt)<=stat(u,'rng')+.5)){u.stuckN=(u.stuckN||0)+1;
   if(u.stuckN===3||u.stuckN===6){u.needPath=true;u.path=null;G.pq.push(u);if(G.map.block[(u.y|0)*N+(u.x|0)]){const l=landNear(u.x,u.y,3);if(l){u.x=l.x+.5;u.y=l.y+.5}}}
   if(u.stuckN>=10){u.goal=null;u.path=null;u.stuckN=0;u.st='idle';u.tgt=null;u.working=false}}else u.stuckN=0}}

// ================= Diretor da IA e perfis de dificuldade =================
// Uma tabela única define ritmo, janelas de preparação, escalonamento e vantagens por dificuldade.
const AIDIFF=[
 {n:'Fácil',grace:780,first:900,gap:[330,270],size0:4,sizeGrow:2,sizeMax:12,relA:.7,relB:1,extra:0,armyMax:[0,6,10,14,18,22,26],crossGap:240,retreat:0,coord:false,raid:false,
  ageAt:[0,0,480,1080,1620,2280,2940],ageLead:0,catchup:600,vil0:13,vilAge:3,mythMax:1,mythAge:3,techAt:420,gather:.85,train:.85,build:1.2,warn:true,
  intro:'Fácil: os inimigos devem demorar uns 15 minutos para atacar e vêm em grupos pequenos.'},
 {n:'Normal',grace:600,first:690,gap:[270,210],size0:5,sizeGrow:2,sizeMax:16,relA:.8,relB:2,extra:0,armyMax:[0,8,14,20,26,32,36],crossGap:200,retreat:.3,coord:true,raid:false,
  ageAt:[0,0,330,780,1260,1800,2400],ageLead:1,catchup:300,vil0:16,vilAge:4,mythMax:2,mythAge:2,techAt:300,gather:.95,train:.95,build:1,warn:true,
  intro:'Normal: a primeira onda inimiga costuma vir depois dos 11 minutos, em grupos moderados.'},
 {n:'Difícil',grace:300,first:360,extra:4,armyMax:[0,12,22,32,40,46,50],gap:[160,120],size0:9,sizeGrow:3,sizeMax:28,relA:1.4,relB:5,crossGap:90,retreat:.35,coord:true,raid:true,
  ageAt:[0,0,260,620,1020,1450,1900],ageLead:1,catchup:150,vil0:22,vilAge:4,mythMax:4,mythAge:2,techAt:150,gather:1.12,train:1.1,build:.85,warn:false,
  intro:'Difícil: os inimigos atacam a partir dos 6 minutos, com exércitos coordenados.'}];
function AIP(){return AIDIFF[clamp(G&&G.diff!==undefined?G.diff:1,0,2)]}
const MILCLS={inf:1,arc:1,cav:1,myth:1,hero:1,siege:1};
function aiMil(team){let n=0;for(const u of G.units)if(u.team===team&&!u.dead&&MILCLS[u.cls]&&!u.tmp)n+=UT[u.type].pop||1;return n}
// era: só avança se a economia permitir, depois do horário mínimo e sem disparar na frente do jogador
function aiAgeOK(ai,p,FOE){const P=AIP(),nx=p.age+1;if(nx>AGE_MAX)return false;if(ai.t<P.ageAt[nx])return false;const me=G.P[ME];if(!me||me===p)return true;
 if(nx<=me.age+P.ageLead)return true;return ai.t>=P.ageAt[nx]+P.catchup}
// teto do exército proporcional ao exército do jogador (evita acumular muito à frente)
function aiArmyCap(ai,p,FOE){const P=AIP(),foe=aiMil(FOE);return Math.min(P.armyMax[p.age],Math.max(P.size0+4,Math.round(foe*P.relA*1.3+P.relB+4+p.age*2+(G.diff===2?4:0))))}
function aiMythOK(ai,p,army){const P=AIP();return p.age>=P.mythAge&&army.filter(a=>a.cls==='myth').length<P.mythMax}
// composição: responde ao que o adversário tem e varia o tema de cada onda
function aiPickUnit(ai,p,FOE,mix){const seen={inf:0,arc:0,cav:0,myth:0};for(const o of G.units)if(o.team===FOE&&!o.dead&&seen[o.cls]!==undefined)seen[o.cls]++;
 const w={inf:2,arc:2,cav:p.age>=3?1.5:0,hero:p.age>=2?.6:0,scout:0,elite:p.age>=5?1.6:0,elefante:p.civ==='hin'&&p.age>=3?1.2:0};if(!mix.length)return null;w.arc+=seen.inf*.35;w.cav+=p.age>=2?seen.arc*.4:0;w.inf+=seen.cav*.45;w.hero+=p.age>=2?seen.myth*.8:0;
 const th=ai.theme||'equilibrado';if(th==='infantaria')w.inf*=1.8;if(th==='arqueiros')w.arc*=1.8;if(th==='cavalaria'&&p.age>=2)w.cav*=1.9;
 const opts=Object.keys(w).filter(k=>w[k]>0&&UT[k]&&mix.includes(k)&&(!UT[k].age||p.age>=UT[k].age));if(!opts.length)return pick(mix);
 let r=R()*opts.reduce((s,k)=>s+w[k],0);for(const k of opts){r-=w[k];if(r<=0)return k}return opts[0]}
function aiRally(ai,tc,FOE){const ft=G.blds.find(b=>b.team===FOE&&b.type==='tc')||G.blds.find(b=>b.team===FOE);if(!ft)return{x:tc.x,y:tc.y};const dx=ft.x-tc.x,dy=ft.y-tc.y,l=hyp(dx,dy)||1,d=Math.min(9,l*.3);const q=landNear(tc.x+dx/l*d,tc.y+dy/l*d,4);return q?{x:q.x+.5,y:q.y+.5}:{x:tc.x,y:tc.y}}
function aiTarget(ai,FOE,from){const P=AIP(),fb=G.blds.filter(b=>b.team===FOE&&!b.dead);if(!fb.length)return null;
 if(P.coord&&R()<.45){const eco=fb.filter(b=>['house','store','farm','dock'].includes(b.type)).sort((a,b)=>hyp(a.x-from.x,a.y-from.y)-hyp(b.x-from.x,b.y-from.y))[0];if(eco)return eco}
 return fb.find(b=>b.type==='tc')||fb.sort((a,b)=>hyp(a.x-from.x,a.y-from.y)-hyp(b.x-from.x,b.y-from.y))[0]}
function aiWaveSize(ai,FOE){const P=AIP(),base=Math.min(P.sizeMax,P.size0+P.sizeGrow*ai.wave),foe=aiMil(FOE);return Math.max(Math.min(P.size0,4),Math.min(base,Math.round(foe*P.relA+P.relB)))}
const AI_THEMES=['equilibrado','infantaria','arqueiros','cavalaria'];
function aiWave(ai,p,army,FOE,ew,tc){const P=AIP(),vsMe=FOE===ME;if(ai.nextAt===undefined){ai.nextAt=P.first*(.92+R()*.16);ai.mode='eco';ai.wave=0;ai.theme='equilibrado';ai.raidAt=P.raid?720:1e9;if(vsMe&&G.ais&&G.ais[0]===ai)msg('🎚 '+P.intro,'')}
 // ataque em andamento: recua para reagrupar se o grupo sangrar demais
 if(ai.mode==='attack'){const g=army.filter(a=>ai.grp&&ai.grp.has(a.id));const hp=g.reduce((s,a)=>s+a.hp,0);
  if(!g.length||g.every(a=>a.st!=='attack'&&a.st!=='move')){ai.mode='eco';ai.attacking=false;return}
  if(P.retreat&&hp<ai.grpHp*P.retreat&&!ew){g.forEach(a=>{a.st='move';a.tgt=null;a.auto=false;orderMove(a,ai.rally.x+R()-.5,ai.rally.y+R()-.5,1.5)});ai.mode='eco';ai.attacking=false;ai.nextAt=Math.max(ai.nextAt,ai.t+P.gap[1]*.8);if(vsMe)msg('O exército inimigo recuou para se reagrupar.','g')}return}
 // reunião no ponto de encontro antes de atacar
 if(ai.mode==='muster'){army.filter(a=>!ai.grp.has(a.id)&&a.st==='idle').slice(0,Math.max(0,ai.need+(P.extra||0)-ai.grp.size)).forEach(a=>{ai.grp.add(a.id);a.st='move';orderMove(a,ai.rally.x+R()-.5,ai.rally.y+R()-.5,1.5)});
  const g=army.filter(a=>ai.grp.has(a.id));const there=g.filter(a=>hyp(a.x-ai.rally.x,a.y-ai.rally.y)<4.5).length;
  if((there>=Math.ceil(g.length*.8)&&g.length>=Math.ceil(ai.need*.8))||ai.t>ai.musterT){const tg=ew||aiTarget(ai,FOE,ai.rally);if(!tg||!g.length){ai.mode='eco';ai.nextAt=ai.t+30;return}
   g.forEach(a=>{a.st='attack';a.tgt=tg;a.auto=false;orderMove(a,tg.x,tg.y,stat(a,'rng')+tg.s/2)});ai.wave++;ai.mode='attack';ai.attacking=true;ai.grpHp=g.reduce((s,a)=>s+a.hp,0);
   const gp=P.gap[0]+(P.gap[1]-P.gap[0])*Math.min(1,ai.wave/5);ai.nextAt=ai.t+gp*(.9+R()*.2);if(vsMe){G.aiTok=G.t+P.crossGap;if(!ew){SFX.play('horn');msg('⚔ Onda inimiga nº '+ai.wave+' ('+g.length+' unidades, '+ai.theme+') a caminho!','b')}}
   ai.theme=pick(AI_THEMES)}return}
 // economia: incursão rápida (difícil) e decisão da próxima onda
 if(P.raid&&ai.t>ai.raidAt&&!ai.attacking){const cav=army.filter(a=>a.cls==='cav'&&a.st==='idle').slice(0,3);const v=G.units.filter(o=>o.team===FOE&&o.cls==='vil'&&!o.dead&&!o.hidden);if(cav.length>=2&&v.length){const t=pick(v);cav.forEach(a=>{a.st='attack';a.tgt=t;a.auto=false;orderMove(a,t.x,t.y,.5)})}ai.raidAt=ai.t+240}
 if(!ew&&(ai.t<ai.nextAt||ai.t<P.grace))return;if(vsMe&&!ew&&G.t<(G.aiTok||0)){ai.nextAt=ai.t+15;return}
 const need=ew?2:aiWaveSize(ai,FOE),avail=army.filter(a=>a.st==='idle'||(a.st==='move'&&!a.tgt));
 if(avail.length<Math.max(ew?1:3,Math.ceil(need*.6))){ai.nextAt=ai.t+20;return}
 avail.sort((a,b)=>hyp(a.x-tc.x,a.y-tc.y)-hyp(b.x-tc.x,b.y-tc.y));if(!ew)avail.splice(need+(P.extra||0));ai.need=need;ai.grp=new Set(avail.map(a=>a.id));ai.rally=aiRally(ai,tc,FOE);ai.musterT=ai.t+(ew?5:P.coord?45:20);ai.mode='muster';
 avail.forEach(a=>{a.st='move';a.tgt=null;a.auto=false;orderMove(a,ai.rally.x+R()*1.6-.8,ai.rally.y+R()*1.6-.8,1.5)});
 if(vsMe&&P.warn&&!ew)msg('🔭 O inimigo está reunindo tropas para atacar.','')}
// resumo do estado da IA (diagnóstico e testes)
function aiStatus(){return(G.ais||[]).map(a=>{const p=G.P[a.team];return{time:Math.round(a.t),mode:a.mode||'eco',wave:a.wave||0,next:Math.round((a.nextAt||0)-a.t),age:p.age,mil:aiMil(a.team),vils:G.units.filter(u=>u.team===a.team&&u.cls==='vil'&&!u.dead).length,myth:G.units.filter(u=>u.team===a.team&&u.cls==='myth'&&!u.dead).length}})}

// ================= Regras e porcentagens: fonte única, textos gerados dos valores reais e guarda de estado =================
// Ordem de aplicação (stat): base → multiplicadores permanentes (civilização × deuses × habilidades × tecnologias, todos multiplicativos entre si)
// → efeitos temporários (bênçãos, maldições, habilidades míticas) → bônus de era. Armadura e alcance somam valores fixos. Nada é aplicado duas vezes.
const MODDEF={
 humAtk:{who:'Soldados e heróis',what:'de ataque',mode:'pct'},infAtk:{who:'Infantaria',what:'de ataque',mode:'pct'},arcAtk:{who:'Arqueiros',what:'de ataque',mode:'pct'},
 cavAtk:{who:'Cavalaria',what:'de ataque',mode:'pct'},mythAtk:{who:'Míticos',what:'de ataque',mode:'pct'},
 humHp:{who:'Soldados e heróis',what:'de vida',mode:'pct'},mythHp:{who:'Míticos',what:'de vida',mode:'pct'},bldHp:{who:'Construções',what:'de vida',mode:'pct'},
 gather:{who:'Coleta de todos os recursos',what:'',mode:'pct'},food:{who:'Coleta de comida',what:'',mode:'pct'},wood:{who:'Coleta de madeira',what:'',mode:'pct'},
 gold:{who:'Coleta de ouro',what:'',mode:'pct'},stone:{who:'Coleta de pedra',what:'',mode:'pct'},iron:{who:'Coleta de ferro',what:'',mode:'pct'},
 favor:{who:'Ganho de favor',what:'',mode:'pct'},spd:{who:'Todas as unidades',what:'de velocidade',mode:'pct'},milSpd:{who:'Unidades militares',what:'de velocidade',mode:'pct'},
 unitGold:{who:'Custo em ouro das unidades',what:'',mode:'pct'},
 infArm:{who:'Infantaria',what:'de armadura',mode:'add'},humArm:{who:'Soldados e heróis',what:'de armadura',mode:'add'},arcRng:{who:'Arqueiros',what:'de alcance',mode:'add'},
 regen:{who:'Soldados e heróis',what:'',mode:'regen'}};
const MOD_ADD={infArm:1,humArm:1,arcRng:1,regen:1};
const REGEN_RATE=1.2,ERA_ATK=.06,ERA_HP=.08;
// normaliza chaves (acentos, maiúsculas, nomes alternativos) para a chave oficial do motor
const MOD_ALIAS={ataqueinfantaria:'infAtk',ouro:'gold',madeira:'wood',comida:'food',pedra:'stone',ferro:'iron',coleta:'gather',favor:'favor',velocidade:'spd'};
function modKey(k){if(MODDEF[k])return k;const low=String(k).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
 for(const m in MODDEF)if(m.toLowerCase()===low)return m;return MOD_ALIAS[low.replace(/[^a-z]/g,'')]||null}
function modNormalize(P,src){if(!P)return P;for(const k of Object.keys(P)){const m=modKey(k);if(m===k)continue;const v=P[k];delete P[k];
 if(m){P[m]=MOD_ADD[m]?(P[m]||0)+v:(P[m]||1)*v}else(G_MOD_BAD.push(src+': chave desconhecida "'+k+'"'))}return P}
const G_MOD_BAD=[];
const fmtN=v=>{const r=Math.round(v*10)/10;return(r%1?r.toFixed(1):String(r)).replace('.',',')};
function modPhrase(k,v){const D=MODDEF[k];if(!D)return k+' '+v;
 if(D.mode==='regen')return D.who+' se curam '+fmtN(REGEN_RATE*v)+' de vida/s fora de combate';
 if(D.mode==='add')return D.who+' '+(v>=0?'+':'−')+fmtN(Math.abs(v))+' '+D.what;
 const p=Math.abs(v-1)*100;return D.who+' '+(v>=1?'+':'−')+fmtN(p)+'%'+(D.what?' '+D.what:'')}
// junta itens de mesmo efeito e valor: "Infantaria e míticos +15% de ataque"
function pasTxt(P){if(!P)return'';const grp=[];for(const k in P){const D=MODDEF[k];if(!D){grp.push({t:modPhrase(k,P[k])});continue}
  if(D.mode==='pct'&&D.what){const g=grp.find(x=>x.what===D.what&&x.v===P[k]&&x.mode==='pct');if(g){g.who.push(D.who);continue}grp.push({who:[D.who],what:D.what,v:P[k],mode:'pct',k});continue}
  if(D.mode==='add'){const g=grp.find(x=>x.what===D.what&&x.v===P[k]&&x.mode==='add');if(g){g.who.push(D.who);continue}grp.push({who:[D.who],what:D.what,v:P[k],mode:'add',k});continue}
  grp.push({t:modPhrase(k,P[k])})}
 return grp.map(g=>{if(g.t)return g.t;const who=g.who.length>1?g.who.slice(0,-1).join(', ')+' e '+g.who[g.who.length-1].toLowerCase():g.who[0];
  const w=who.charAt(0)+who.slice(1).replace(/ e ([A-ZÁÉ])/g,(m,c)=>' e '+c.toLowerCase()).replace(/, ([A-ZÁÉ])/g,(m,c)=>', '+c.toLowerCase());
  return g.mode==='add'?w+' '+(g.v>=0?'+':'−')+fmtN(Math.abs(g.v))+' '+g.what:w+' '+(g.v>=1?'+':'−')+fmtN(Math.abs(g.v-1)*100)+'% '+g.what}).join(' · ')}
// reescreve todos os textos de bônus a partir dos valores reais (texto e motor nunca divergem)
function syncModTexts(){for(const c in CIVS){const B=modNormalize(CIVS[c].bonus,'civ '+c);if(B){CIVS[c].bonTxt0=CIVS[c].bonTxt0||CIVS[c].bonTxt;CIVS[c].bonTxt=pasTxt(B)}}
 for(const g in GODS){const D=GODS[g];if(D.pas){modNormalize(D.pas,'deus '+g);D.pt0=D.pt0||D.pt;D.pt=pasTxt(D.pas)}
  (D.abil||[]).forEach(a=>{if(!a.pas)return;modNormalize(a.pas,'habilidade '+a.n);a.d0=a.d0||a.d;a.d=a.act?(a.d0.split(' · ')[0]+' · '+pasTxt(a.pas)):pasTxt(a.pas)})}
 for(const t in TECHS){const T=TECHS[t];if(T.eff){modNormalize(T.eff,'tecnologia '+t);T.d0=T.d0||T.d;T.d=pasTxt(T.eff)+(T.note?' · '+T.note:'')}}}
syncModTexts();
// recalcPas único: soma o que é fixo, multiplica o que é porcentagem, normaliza chaves e marca a interface para atualizar
const recalcPasOld=recalcPas;
recalcPas=function(p){if(!p)return;p.pas={};p.pasSrc=[];const add=(P,src)=>{if(!P)return;p.pasSrc.push({src,P});for(const k0 in P){const k=modKey(k0)||k0,v=+P[k0];if(!isFinite(v))continue;
   if(MOD_ADD[k])p.pas[k]=(p.pas[k]||0)+v;else p.pas[k]=(p.pas[k]??1)*v}};
 if(CIVS[p.civ]&&CIVS[p.civ].bonus)add(CIVS[p.civ].bonus,'🏛 '+CIVS[p.civ].n);
 (p.gods||[]).forEach(g=>GODS[g]&&add(GODS[g].pas,'⚡ '+GODS[g].n));
 ((GODS[p.major]&&GODS[p.major].abil)||[]).forEach(a=>{if(a.pas&&a.lv<=p.wl)add(a.pas,'✨ '+a.n+' (adoração '+a.lv+')')});
 (p.techs||[]).forEach(t=>{const T=TECHS[t];if(!T)return;if(T.line&&p.techs.some(o=>TECHS[o]&&TECHS[o].line===T.line&&TECHS[o].lv>T.lv))return;add(T.eff,'🔨 '+T.n)});
 applyHpBonuses(p);if(G&&p.id===ME)G.uiDirty=true};
// texto do bônus de era (aplicado a todas as unidades do jogador, inclusive as já treinadas)
function eraTxt(age){const n=Math.max(0,(age||1)-1);return n?'Bônus de era: todas as unidades +'+fmtN(n*ERA_ATK*100)+'% de ataque · soldados e heróis +'+fmtN(n*ERA_HP*100)+'% de vida':'Sem bônus de era ainda'}
// painel de bônus ativos: fontes e totais reais da partida
function openBonus(){if(!G)return;const p=G.P[ME];recalcPas(p);const wasP=paused;paused=true;let el=document.getElementById('bonScr');
 if(!el){el=document.createElement('section');el.className='scr';el.id='bonScr';el.innerHTML='<div class="box" id="bonBox" style="max-width:720px"></div>';document.body.appendChild(el)}
 const tot=Object.keys(p.pas).filter(k=>MOD_ADD[k]?p.pas[k]!==0:Math.abs(p.pas[k]-1)>1e-4).map(k=>'<li>'+modPhrase(k,p.pas[k])+'</li>').join('')||'<li>Nenhum bônus ativo</li>';
 const src=p.pasSrc.map(s=>'<li><b>'+s.src+'</b>: '+pasTxt(s.P)+'</li>').join('')||'<li>—</li>';
 const buf=[];if(p.buffs){if(p.buffs.prosper>G.t)buf.push('Prosperidade: coleta de ouro ×2 ('+Math.ceil(p.buffs.prosper-G.t)+' s)');for(const k in p.buffs)if(k!=='prosper'&&p.buffs[k]>G.t)buf.push(k+' ('+Math.ceil(p.buffs[k]-G.t)+' s)')}
 const rates=['f','w','g','p','i'].map(k=>RES_I[k]+' '+fmtN(gatherRate({team:ME,st:'gather',gk:k},k))+'/s').join(' · ');
 document.getElementById('bonBox').innerHTML='<h1 style="font-size:24px">📜 Bônus ativos</h1><p class="sub">Valores reais usados no cálculo agora. '+eraTxt(p.age)+'.</p>'+
  '<h3>Total</h3><ul style="text-align:left;font-size:14px;margin:4px 0 10px">'+tot+'</ul><h3>De onde vem</h3><ul style="text-align:left;font-size:13px;margin:4px 0 10px">'+src+'</ul>'+
  (buf.length?'<h3>Temporários</h3><ul style="text-align:left;font-size:13px">'+buf.map(b=>'<li>'+b+'</li>').join('')+'</ul>':'')+
  '<p style="font-size:13px">Coleta por aldeão: '+rates+'</p><p style="font-size:12px;opacity:.8">Ordem: base → porcentagens permanentes (multiplicam entre si) → efeitos temporários → era. Armadura e alcance somam valores fixos.</p>'+
  '<div class="row" style="justify-content:center;margin-top:8px"><button class="go" id="bonClose">Fechar</button></div>';
 el.classList.add('on');document.getElementById('bonClose').onclick=()=>{el.classList.remove('on');paused=wasP&&!!G}}
{const idle=document.getElementById('idle');if(idle&&!document.getElementById('bBon')){const b=document.createElement('button');b.id='bBon';b.textContent='📜 Bônus';b.title='Bônus ativos e porcentagens reais (B)';idle.appendChild(b);b.onclick=()=>openBonus()}}
addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if((e.key==='b'||e.key==='B')&&G&&!e.ctrlKey&&!e.metaKey){const el=document.getElementById('bonScr');if(el&&el.classList.contains('on'))document.getElementById('bonClose').click();else openBonus()}});
// guarda de estado: corrige NaN/undefined, contadores presos e população divergente sem travar a partida
// verificações extras no diagnóstico: chaves válidas, texto = valor, roubo de vida, cura e velocidade militar
const auditoriaBase=auditoria;
auditoria=function(quiet){const r=auditoriaBase(true),add=(ok,area,m)=>r.items.push({ok:!!ok,area,msg:m});
 add(!G_MOD_BAD.length,'porcentagens',G_MOD_BAD.length?'Chaves desconhecidas: '+G_MOD_BAD.join('; '):'Todas as chaves de bônus são reconhecidas pelo motor');
 for(const c in CIVS)if(CIVS[c].bonus)add(CIVS[c].bonTxt===pasTxt(CIVS[c].bonus),'porcentagens','Texto de '+CIVS[c].n+' gerado do valor real: '+CIVS[c].bonTxt);
 for(const g in GODS){const D=GODS[g];if(D.pas)add(D.pt===pasTxt(D.pas),'porcentagens','Texto de '+D.n+' = valor real');(D.abil||[]).forEach(a=>{if(a.pas)add(a.d.endsWith(pasTxt(a.pas)),'porcentagens','Texto de '+a.n+' = valor real')})}
 for(const t in TECHS)if(TECHS[t].eff)add(TECHS[t].d.startsWith(pasTxt(TECHS[t].eff)),'porcentagens','Texto de '+TECHS[t].n+' = valor real');
 const pz=audPlayer('azt'),pg=audPlayer('greg');const bz=audWith(pz,()=>stat({type:'fboat',cls:'boat',team:pz.id,age:1},'spd')),bg=audWith(pg,()=>stat({type:'fboat',cls:'boat',team:pg.id,age:1},'spd'));
 add(Math.abs(bz-bg)<1e-6,'porcentagens','Velocidade militar asteca não acelera barcos de pesca ('+bz.toFixed(2)+' = '+bg.toFixed(2)+')');
 const iz=audWith(pz,()=>stat({type:'inf',cls:'inf',team:pz.id,age:1},'spd')),ig=audWith(pg,()=>stat({type:'inf',cls:'inf',team:pg.id,age:1},'spd'));
 {const wz=(CIVS.azt.bonus&&CIVS.azt.bonus.milSpd)||1;add(Math.abs(iz/ig-wz)<.002,'porcentagens','Velocidade militar asteca: ×'+(iz/ig).toFixed(3)+' (esperado ×'+String(wz).replace('.',',')+')')}
 add(typeof REGEN_RATE==='number'&&/REGEN_RATE\*p\.pas\.regen/.test(playerTick.toString()),'porcentagens','Cura passiva soma entre fontes (taxa '+fmtN(REGEN_RATE)+'/s por fonte)');
 add(/u\.lsF\|\|\.35/.test(hit.toString()),'porcentagens','Roubo de vida usa o valor de cada criatura');
 add(/stateGuard\(\)/.test((typeof updateCore==='function'?updateCore:update).toString()),'estabilidade','Guarda de estado ativa no laço do jogo');
 r.total=r.items.length;r.ok=r.items.filter(i=>i.ok).length;r.fails=r.items.filter(i=>!i.ok);if(!quiet)console.info('Diagnóstico de regras: '+r.ok+'/'+r.total+' ok');return r};
function stateGuard(){if(!G||G.over||G.t-(G.guardT||0)<2)return;G.guardT=G.t;let fix=0;const popOf={};
 for(const p of G.P){if(!p||p.id===undefined)continue;for(const k of['f','w','g','p','i','fav']){if(!isFinite(p[k])){p[k]=0;fix++}if(p[k]<0){p[k]=0;fix++}}if(p.fav>100)p.fav=100;if(!isFinite(p.wor)){p.wor=0;fix++}popOf[p.id]=0;
  if(p.ageRes&&(!isFinite(p.ageRes.t)||!isFinite(p.ageRes.dur))){p.ageRes.t=p.ageRes.dur||1;fix++}}
 for(const u of G.units){if(u.dead)continue;if(!isFinite(u.x)||!isFinite(u.y)){const q=landNear(u.unsX||N/2,u.unsY||N/2,6)||{x:N/2,y:N/2};u.x=q.x+.5;u.y=q.y+.5;u.path=null;u.goal=null;u.st='idle';fix++}
  if(!isFinite(u.maxhp)||u.maxhp<=0){u.maxhp=UT[u.type].hp;fix++}if(!isFinite(u.hp)){u.hp=u.maxhp;fix++}if(u.hp>u.maxhp)u.hp=u.maxhp;
  if(!isFinite(u.cd))u.cd=0;if(u.carry&&!isFinite(u.carry.n)){u.carry=null;fix++}
  if(u.st==='attack'&&u.tgt&&u.tgt.dead&&u.cls!=='animal'){u.st='idle';u.tgt=null;fix++}
  if(popOf[u.team]!==undefined)popOf[u.team]+=UT[u.type].pop||0}
 for(const b of G.blds){if(!isFinite(b.hp)){b.hp=b.maxhp||BT[b.type].hp;fix++}if(!isFinite(b.qt))b.qt=0;if(!isFinite(b.prog)){b.prog=b.done?1:0;fix++}if(b.hp>b.maxhp)b.hp=b.maxhp}
 for(const p of G.P){if(!p||popOf[p.id]===undefined)continue;if(p.pop!==popOf[p.id]){p.pop=popOf[p.id];fix++}recalcCap(p)}
 if(fix){G.guardFix=(G.guardFix||0)+fix;console.info('Guarda de estado corrigiu '+fix+' valor(es)')}}

// ================= Água, pesca e Docas: componentes navegáveis, colocação na margem, feedback e coleta =================
// corpos d'água conectados (barcos só pescam e entregam dentro do mesmo lago/rio)
function waterComps(){if(G.map.wc)return G.map.wc;const wc=new Int32Array(N*N).fill(-1),sz=[];let c=0;
 for(let i=0;i<N*N;i++){if(G.map.wblock[i]||wc[i]>=0)continue;const st=[i];wc[i]=c;let n=0;while(st.length){const k=st.pop();n++;const x=k%N,y=(k/N)|0;
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(!inMap(nx,ny))continue;const ni=ny*N+nx;if(G.map.wblock[ni]||wc[ni]>=0)continue;wc[ni]=c;st.push(ni)}}sz.push(n);c++}
 G.map.wc=wc;G.map.wcSize=sz;return wc}
function wcAt(x,y){if(!inMap(x|0,y|0))return-1;return waterComps()[(y|0)*N+(x|0)]}
// corpos d'água que encostam numa doca (pegada + anel ao redor)
function dockComps(b){if(b.wcs)return b.wcs;const set=new Set();for(let y=b.ty-1;y<=b.ty+b.s;y++)for(let x=b.tx-1;x<=b.tx+b.s;x++){const c=wcAt(x,y);if(c>=0)set.add(c)}b.wcs=set;return set}
function boatComp(u){let c=wcAt(u.x,u.y);if(c<0){const w=waterNear(u.x,u.y,2);if(w)c=wcAt(w.x,w.y)}return c}
// regra única da Doca: pode encostar na margem (até metade sobre a água) ou ficar em terra colada à água
function dockWhy(tx,ty,team){const s=BT.dock.s;let W=0,L=0,RW=0;
 for(let y=ty;y<ty+s;y++)for(let x=tx;x<tx+s;x++){if(!inMap(x,y))return'Fora do mapa';const i=y*N+x,t=G.map.tile[i];
  if(t===6)return'Terreno montanhoso';if(t===9)return'Não pode bloquear o vau';if(G.resAt[i]||G.bldAt[i])return'Local ocupado';if(team===ME&&!G.exp[i])return'Área inexplorada';
  if(t===4)W++;else if(G.map.block[i])return'Terreno bloqueado';else L++}
 for(let y=ty-1;y<=ty+s;y++)for(let x=tx-1;x<=tx+s;x++){if(x>=tx&&x<tx+s&&y>=ty&&y<ty+s)continue;if(inMap(x,y)&&G.map.tile[y*N+x]===4)RW++}
 if(!L)return'Precisa encostar na margem (uma parte em terra)';if(W>s)return'Muito dentro da água';if(!W&&RW<2)return'Longe da água: encoste na margem';if(W+RW<3)return'Água rasa demais para barcos';
 for(const u of G.units)if(!u.dead&&!u.hidden&&u.team!==team&&u.team!==2&&u.x>tx&&u.x<tx+s&&u.y>ty&&u.y<ty+s)return'Unidade inimiga no local';return''}
const canPlaceBase=canPlace;
canPlace=function(type,tx,ty,team,ai){if(type!=='dock')return canPlaceBase(type,tx,ty,team,ai);if(dockWhy(tx,ty,team))return false;
 if(ai)for(let y=ty-1;y<=ty+BT.dock.s;y++)for(let x=tx-1;x<=tx+BT.dock.s;x++)if(inMap(x,y)&&G.bldAt[y*N+x])return false;return true};
// motivo legível para qualquer construção (mostrado no fantasma e na mensagem)
function placeWhy(type,tx,ty,team){if(type==='dock')return dockWhy(tx,ty,team);if(canPlaceBase(type,tx,ty,team))return'';const s=BT[type].s;
 for(let y=ty;y<ty+s;y++)for(let x=tx;x<tx+s;x++){if(!inMap(x,y))return'Fora do mapa';const i=y*N+x;if(team===ME&&!G.exp[i])return'Área inexplorada';if(G.resAt[i])return'Recurso no caminho';if(G.bldAt[i])return'Sobrepõe outra construção';
  const t=G.map.tile[i];if(t===4||t===9)return'Não pode construir na água';if(t===6)return'Terreno montanhoso';if(G.map.block[i])return'Terreno bloqueado'}
 return'Unidade inimiga no local'}
function missingTxt(p,c){const f=[];for(const k in c){const d=Math.ceil(c[k]-(p[k]||0));if(d>0)f.push(d+' '+lc(RES_N[k]||k))}return f.length?'Faltam '+f.join(', '):''}
// rótulo e marcações durante o posicionamento
let DOCKHINT=null;
function drawPlaceHelp(B,gx,gy,ok){const p=G.P[ME],why=ok?'':placeWhy(placing,gx,gy,ME),miss=missingTxt(p,B.cost||{}),age=B.age&&p.age<B.age?'Requer a '+AGES[B.age]:'';
 if(placing==='dock'){const key=gx+','+gy;if(!DOCKHINT||DOCKHINT.key!==key){const L=[];for(let y=gy-9;y<=gy+9;y++)for(let x=gx-9;x<=gx+9;x++){if(!inMap(x,y)||!G.exp[y*N+x])continue;if(!dockWhy(x,y,ME))L.push([x,y])}DOCKHINT={key,L}}
  X.save();X.globalAlpha=.55;for(const[x,y]of DOCKHINT.L){X.fillStyle='rgba(90,210,255,.18)';X.strokeStyle='rgba(140,230,255,.55)';X.lineWidth=1;diamond(x,y,1);X.fill();X.stroke()}X.restore()}
 const txt=age||(!ok?why:miss)||(placing==='dock'?'⚓ Margem válida':'');if(!txt)return;
 const cx=isoX(gx+B.s/2,gy+B.s/2),cy=isoY(gx+B.s/2,gy+B.s/2)-B.s*TH-26;X.save();X.font='bold 12px system-ui,sans-serif';X.textAlign='center';X.textBaseline='middle';
 const w=X.measureText(txt).width+14,bad=!ok||age||miss;X.fillStyle=bad?'rgba(70,16,10,.82)':'rgba(10,50,30,.82)';X.strokeStyle=bad?'#ff8a6a':'#8fe0a8';X.lineWidth=1;
 X.beginPath();X.roundRect?X.roundRect(cx-w/2,cy-10,w,20,6):X.rect(cx-w/2,cy-10,w,20);X.fill();X.stroke();X.fillStyle=bad?'#ffd8cc':'#dcffe6';X.fillText(txt,cx,cy+.5);X.restore()}
// píer: estacas e espuma onde a doca toca a água (assentamento na linha d'água)
function drawDockWater(b){if(b.type!=='dock'||b.dead)return;if(b.wet===undefined){b.wet=0;for(let y=b.ty;y<b.ty+b.s;y++)for(let x=b.tx;x<b.tx+b.s;x++)if(G.map.tile[y*N+x]===4)b.wet++}if(!b.wet)return;
 for(let y=b.ty;y<b.ty+b.s;y++)for(let x=b.tx;x<b.tx+b.s;x++){if(G.map.tile[y*N+x]!==4)continue;const s=toScreenW(x+.5,y+.5),ph=G.t*1.6+x*1.3+y;
  X.strokeStyle='rgba(235,248,255,'+(.35+.15*Math.sin(ph))+')';X.lineWidth=1.2;X.beginPath();X.ellipse(s.x,s.y+2,TW*.36+Math.sin(ph)*1.5,TH*.32,0,0,7);X.stroke();
  X.fillStyle='#4a2e16';for(const[ox,oy]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]]){const q=toScreenW(x+.5+ox,y+.5+oy);X.fillRect(q.x-1.5,q.y-8,3,10);X.fillStyle='rgba(220,240,255,.5)';X.fillRect(q.x-2.5,q.y+1,5,1.2);X.fillStyle='#4a2e16'}}}
// barcos: peixe e doca do mesmo corpo d'água; taxa de pesca usa os mesmos bônus da coleta (coleta geral × comida × dificuldade)
findFish=function(u,from){const c=boatComp(u);let best=null,bd=1e9;for(const r of G.res){if(r.k!=='fish'||r.amt<=0)continue;if(c>=0&&wcAt(r.x,r.y)!==c)continue;const d=hyp(r.x-from.x,r.y-from.y)+hyp(r.x-u.x,r.y-u.y)*.3;if(d<bd&&d<70){bd=d;best=r}}return best};
nearestDock=function(u){const c=u.cls==='boat'?boatComp(u):-1;let b=null,bd=1e9;for(const o of G.blds){if(o.team!==u.team||!o.done||o.type!=='dock'||o.dead)continue;if(c>=0&&!dockComps(o).has(c))continue;const d=hyp(o.x-u.x,o.y-u.y);if(d<bd){bd=d;b=o}}return b};
function boatRate(u){return 1.45*gatherRate({team:u.team,st:'gather',gres:{k:'fish'},gk:'f'},'f')/1.1}
// resumo para testes e diagnóstico
function waterReport(){waterComps();const tc=G.blds.find(b=>b.team===ME&&b.type==='tc');const fish=G.res.filter(r=>r.k==='fish');
 return{bodies:G.map.wcSize.length,water:G.map.wcSize.reduce((a,b)=>a+b,0),fish:fish.length,food:Math.round(fish.reduce((s,r)=>s+r.amt,0)),near:tc?fish.filter(r=>hyp(r.x-tc.x,r.y-tc.y)<30).length:0}}
const placeBldBase=placeBld;
placeBld=function(type,team,tx,ty,done){const o=placeBldBase(type,team,tx,ty,done);if(type==='dock'){o.wet=0;for(let y=ty;y<ty+o.s;y++)for(let x=tx;x<tx+o.s;x++)if(inMap(x,y)&&G.map.tile[y*N+x]===4)o.wet++;o.wcs=null}return o};

// ================= Assentamento no solo, bordas do mapa e início variado =================
// ---------- base real de cada sprite (linha mais baixa do tronco/caule/base), medida no próprio desenho ----------
const SPRBASE=new Map();
function sprBaseGap(sp){if(SPRBASE.has(sp))return SPRBASE.get(sp);let gap=0;const c=sp.c;
 try{const W=c.width,H=c.height,x=c.getContext('2d');const x0=Math.floor(W*.36),x1=Math.ceil(W*.64);const d=x.getImageData(x0,0,x1-x0,H).data,w=x1-x0;
  let row=H-1;outer:for(;row>=0;row--){for(let i=0;i<w;i++)if(d[(row*w+i)*4+3]>170)break outer}gap=(H-1-row)/H*sp.h}catch(e){gap=0}
 SPRBASE.set(sp,gap);return gap}
// ponto de contato com o chão, exatamente onde drawRes posiciona cada recurso (coordenadas de mundo-tela)
function resBase(r){if(r.gb&&r.gb.amt===r.amt){const s=toScreenW(r.x,r.y);return{x:s.x,y:s.y+r.gb.dy,sc:r.gb.sc,kind:r.gb.kind,w:r.gb.w}}const o=resBase0(r);if(o){const s=toScreenW(r.x,r.y);r.gb={amt:r.amt,dy:o.y-s.y,sc:o.sc,kind:o.kind,w:o.w}}return o}
function resBase0(r){const s=toScreenW(r.x,r.y);let sp,bottom,sc=1,kind;
 if(r.k==='tree'&&(tileAt(r.x,r.y)===5||tileAt(r.x,r.y)===3&&r.x+r.y<75*MK)){sp=palmSpr(r.v%2);bottom=s.y+6;kind='palm'}
 else if(r.k==='tree'){sp=treeSpr(treeVar(r));bottom=s.y+8;kind='tree'}
 else if(r.k==='gold'||r.k==='stone'||r.k==='iron'){sp=r.k==='gold'?goldSpr():r.k==='iron'?ironSpr():stoneSpr();sc=.6+.4*r.amt/r.max;bottom=s.y+10*sc;kind='mine'}
 else if(r.k==='bush'){sp=bushSpr(r.amt>100?2:r.amt>40?1:0);bottom=s.y+6;kind='bush'}
 else return null;
 return{x:s.x,y:bottom-sprBaseGap(sp)*sc,sc,kind,w:sp.w*sc}}
// manchas de chão pré-desenhadas (sem bordas: tudo termina em alfa 0)
const GPATCH={};
function groundPatch(kind){if(GPATCH[kind])return GPATCH[kind];const S={tree:[34,15],palm:[26,11],bush:[28,12],mine:[54,22],rock:[22,9]}[kind];const c=document.createElement('canvas');c.width=S[0]*2*2;c.height=S[1]*2*2;const x=c.getContext('2d');x.scale(2,2);
 const cx=S[0],cy=S[1];x.save();x.translate(cx,cy);x.scale(1,S[1]/S[0]);const g=x.createRadialGradient(0,0,0,0,0,S[0]);
 const col=kind==='mine'||kind==='rock'?'92,82,70':'74,56,32';g.addColorStop(0,'rgba('+col+',.42)');g.addColorStop(.55,'rgba('+col+',.22)');g.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g;x.beginPath();x.arc(0,0,S[0],0,7);x.fill();x.restore();
 GPATCH[kind]={c,w:S[0]*2,h:S[1]*2};return GPATCH[kind]}
let CSHD=null;function contactShadow(){if(CSHD)return CSHD;CSHD=document.createElement('canvas');CSHD.width=64;CSHD.height=24;const x=CSHD.getContext('2d');x.translate(32,12);x.scale(1,.375);
 const g=x.createRadialGradient(0,0,0,0,0,32);g.addColorStop(0,'rgba(18,12,4,.62)');g.addColorStop(.5,'rgba(18,12,4,.34)');g.addColorStop(1,'rgba(18,12,4,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,32,0,7);x.fill();return CSHD}
// raízes e pedriscos determinísticos por recurso
function drawRoots(r,b){const n=4+(r.id%3),len=b.kind==='palm'?4.5:6.5;X.strokeStyle='rgba(78,50,24,.85)';X.lineCap='round';
 for(let k=0;k<n;k++){const a=Math.PI*(.05+.9*(k+.5)/n)+(h2(r.id,k,11)-.5)*.35,l=len*(.7+.6*h2(r.id,k,12));const ex=b.x+Math.cos(a)*l*1.6*(k%2?1:-1),ey=b.y+Math.sin(a)*l*.45;
  X.lineWidth=k<2?2:1.4;X.beginPath();X.moveTo(b.x+(k%2?1.5:-1.5),b.y-1);X.quadraticCurveTo((b.x+ex)/2,b.y+.6,ex,ey);X.stroke()}X.lineCap='butt'}
function drawPebbles(r,b){const n=4+(r.id%4);for(let k=0;k<n;k++){const a=h2(r.id,k,21)*6.28,rr=b.w*(.28+.22*h2(r.id,k,22));const px=b.x+Math.cos(a)*rr,py=b.y+Math.sin(a)*rr*.4;
  X.fillStyle=k%2?'rgba(120,112,100,.9)':'rgba(160,150,134,.9)';X.beginPath();X.ellipse(px,py,1.6+h2(r.id,k,23)*1.4,1+h2(r.id,k,24)*.8,0,0,7);X.fill()}}
// passada de chão: antes dos objetos; cada recurso usa um único sprite pré-assado (mancha + sombra + raízes/pedriscos)
const GBAKE={};
function groundBake(kind,v){const key=kind+v;if(GBAKE[key])return GBAKE[key];const P=groundPatch(kind),sh=contactShadow(),pad=4,W=P.w+pad*2,H=P.h+pad*2,c=document.createElement('canvas');c.width=W*2;c.height=H*2;
 const x=c.getContext('2d');x.scale(2,2);const cx=W/2,cy=H/2;x.drawImage(P.c,cx-P.w/2,cy-P.h/2+1,P.w,P.h);const sw={tree:22,palm:16,bush:24,mine:40,rock:18}[kind];
 x.globalAlpha=kind==='bush'?.55:.75;x.drawImage(sh,cx-sw/2+1.5,cy-sw*.19+.5,sw,sw*.375);x.globalAlpha=1;
 const fake={id:v*7+3,x:0,y:0},b={x:cx,y:cy,w:sw*1.4,kind};const X0=X;X=x;try{if(kind==='tree'||kind==='palm')drawRoots(fake,b);else if(kind==='mine')drawPebbles(fake,b)}finally{X=X0}
 return GBAKE[key]={c,w:W,h:H}}
function drawResGrounds(onScr){const far=CAM.z<.7;
 for(const r of G.res){if(r.k==='fish'||r.k==='carcass'||(far&&(r.k==='tree'||r.k==='bush'))||!onScr(r.x,r.y)||!G.exp[(r.y|0)*N+(r.x|0)])continue;const b=resBase(r);if(!b)continue;const g=groundBake(b.kind,r.id%6),k=b.kind==='mine'?b.sc:1;
  X.drawImage(g.c,b.x-g.w*k/2,b.y-g.h*k/2,g.w*k,g.h*k)}
 if(!far)for(const d of G.deco){if((d.k!=='rock'&&d.k!=='cactus')||!onScr(d.x,d.y)||!G.exp[(d.y|0)*N+(d.x|0)])continue;const s=toScreenW(d.x,d.y),k=d.k==='rock'?d.sc||1:.7,g=groundBake('rock',0);X.drawImage(g.c,s.x-g.w*k/2,s.y-g.h*k/2+2,g.w*k,g.h*k)}}
// sombra de contato e oclusão na base das construções (faces da frente), sem contornos retos
function drawBldContact(onScr){X.save();X.transform(TW/2,TH/2,-TW/2,TH/2,0,0);
 for(const b of G.blds){if(b.dead||BT[b.type].farm||!onScr(b.x,b.y))continue;if(b.team!==ME&&!G.exp[(b.ty|0)*N+(b.tx|0)])continue;if(b.type==='dock'&&b.wet)continue;const e=b.s,d=.55;
  let g=X.createLinearGradient(0,b.ty+e,0,b.ty+e+d);g.addColorStop(0,'rgba(20,14,6,.34)');g.addColorStop(1,'rgba(20,14,6,0)');X.fillStyle=g;X.fillRect(b.tx+.08,b.ty+e,e-.08,d);
  g=X.createLinearGradient(b.tx+e,0,b.tx+e+d,0);g.addColorStop(0,'rgba(20,14,6,.28)');g.addColorStop(1,'rgba(20,14,6,0)');X.fillStyle=g;X.fillRect(b.tx+e,b.ty+.08,d,e-.08)}X.restore()}
// ---------- bordas do mapa: névoa orgânica que esconde o recorte reto do terreno ----------
let EDGEM=null;
function buildEdgeMask(){const P=12,K=4,S=(N+2*P)*K,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),img=x.createImageData(S,S),d=img.data;const bg=[11,8,5];
 for(let py=0;py<S;py++)for(let px=0;px<S;px++){const tx=px/K-P,ty=py/K-P;const dist=Math.min(tx,ty,N-tx,N-ty);const n=fbm(tx*.13,ty*.13,G.seed+77);const e=1.0+n*1.4;
  let a;if(dist<=e-1.7)a=1;else if(dist>=e+1.1)a=0;else{const t=(dist-(e-1.7))/2.8;a=1-t*t*(3-2*t)}const i=(py*S+px)*4;d[i]=bg[0];d[i+1]=bg[1];d[i+2]=bg[2];d[i+3]=Math.round(a*255)}
 x.putImageData(img,0,0);EDGEM={c,P};return EDGEM}
function drawMapEdge(){const a=toWorld(0,0),b2=toWorld(vw,0),c2=toWorld(0,vh),d2=toWorld(vw,vh),xs=[a.x,b2.x,c2.x,d2.x],ys=[a.y,b2.y,c2.y,d2.y];if(Math.min(...xs)>5&&Math.min(...ys)>5&&Math.max(...xs)<N-5&&Math.max(...ys)<N-5)return;if(!EDGEM||EDGEM.seed!==G.seed){buildEdgeMask();EDGEM.seed=G.seed}X.save();X.transform(TW/2,TH/2,-TW/2,TH/2,0,0);X.imageSmoothingEnabled=true;X.drawImage(EDGEM.c,-EDGEM.P,-EDGEM.P,N+2*EDGEM.P,N+2*EDGEM.P);X.restore()}
// câmera presa ao losango do mapa (com folga), sem mostrar vazio além da névoa
function camClampMap(){const hx=TW/2,hy=TH/2;let x=(CAM.x/hx+CAM.y/hy)/2,y=(CAM.y/hy-CAM.x/hx)/2;const m=4+Math.min(10,vw/(TW*CAM.z)*.35);const cx=clamp(x,m,N-m),cy=clamp(y,m,N-m);
 if(cx!==x||cy!==y){CAM.x=isoX(cx,cy);CAM.y=isoY(cx,cy);if(typeof CAMV!=='undefined'&&CAMV){CAMV.x*=.5;CAMV.y*=.5}}}
// ---------- início variado: posição sorteada e espelhada (justa), com rotação do mapa inteiro ----------
function rollBases(ex){const c=.707,lakes=[[25,71,4.4],[71,25,4.4],[48,48,6.4],[8,22,3.1],[22,8,3.1]];let t=0,p=0;
 for(let k=0;k<30;k++){const tt=ri(0,7),pp=ri(-3,3),bx=14*MK+tt*c+pp*c,by=81*MK-tt*c+pp*c;
  if(bx<12||by>N-13)continue;if(lakes.some(([lx,ly,lr])=>hyp(bx/MK-lx,by/MK-ly)<lr+7))continue;t=tt;p=pp;break}
 const b0={x:Math.round(14*MK+t*c+p*c),y:Math.round(81*MK-t*c+p*c),team:0},b1={x:b0.y,y:b0.x,team:1};
 const L=[b0,b1];if(ex.c3)L.push({x:Math.round(16*MK+t*c*.5),y:Math.round(16*MK+t*c*.5),team:3});if(ex.c4)L.push({x:N-Math.round(16*MK+t*c*.5),y:N-Math.round(16*MK+t*c*.5),team:4});return L}
// gira o mapa completo k×90° (terreno, recursos, construções, unidades, decoração): cada partida começa num canto diferente
function rotateWorld(k){k=((k%4)+4)%4;if(!k)return;for(let r=0;r<k;r++){
  const rt=(x,y)=>[N-y,x],ri_=i=>{const x=i%N,y=(i/N)|0;return x*N+(N-1-y)};
  for(const key in G.map){const A=G.map[key];if(A&&A.length===N*N&&typeof A!=='string'){const B=new A.constructor(N*N);for(let i=0;i<N*N;i++)B[ri_(i)]=A[i];G.map[key]=B}}
  delete G.map.wc;delete G.map.wcSize;
  for(const key of['resAt','bldAt']){const A=G[key],B=new Array(N*N).fill(null);for(let i=0;i<N*N;i++)B[ri_(i)]=A[i];G[key]=B}
  for(const key of['vis','exp']){G[key]=new Uint8Array(N*N)}
  const pt=o=>{if(!o)return;const[a,b]=rt(o.x,o.y);o.x=a;o.y=b};
  (G.map.spark||[]).forEach(pt);G.res.forEach(pt);G.deco.forEach(pt);
  G.units.forEach(u=>{pt(u);pt(u.home);u.goal=null;u.path=null;u.wg=null});
  G.blds.forEach(b=>{const ntx=N-b.ty-b.s,nty=b.tx;b.tx=ntx;b.ty=nty;b.x=b.tx+b.s/2;b.y=b.ty+b.s/2;b.wcs=null});
  G.bases.forEach(b=>{const tc=G.blds.find(o=>o.team===b.team&&o.type==='tc');if(tc){b.x=Math.round(tc.x-.5);b.y=Math.round(tc.y-.5)}})}
 G.rot=k}

// ================= Fechamento: fim de partida, entrada limpa, blindagem do laço e registro de conteúdo =================
// ---------- última configuração para "Jogar de novo" ----------
let LASTSTART=null;
const startGameCore=startGame;
startGame=function(c1,g1,c2,g2,d,plan){LASTSTART=[c1,g1,c2,g2,d,plan];releaseInput();closeAllScr();ENDT.forEach(clearTimeout);ENDT.length=0;LOOPERR.n=0;
 const ban=document.getElementById('endBanner');if(ban)ban.remove();return startGameCore(c1,g1,c2,g2,d,plan)};
// ---------- temporizadores de fim presos à partida atual (nunca disparam numa partida nova) ----------
const ENDT=[];
function endLater(fn,ms){const g=G;ENDT.push(setTimeout(()=>{if(G===g&&g)try{fn()}catch(e){console.error(e)}},ms))}
// faixa de vitória/derrota durante a transição para o placar
const END_CSS=`#endBanner{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%) scale(.6);z-index:60;pointer-events:none;font:900 clamp(34px,8vw,78px)/1 Georgia,serif;letter-spacing:.06em;
 text-shadow:0 3px 0 #0008,0 0 28px currentColor;opacity:0;animation:endIn 1.4s ease forwards}#endBanner.win{color:#ffd86a}#endBanner.lose{color:#ff6a5a}
#endBanner small{display:block;font:700 clamp(13px,2.4vw,20px)/1.3 system-ui,sans-serif;letter-spacing:0;color:#f4ead2;text-align:center;margin-top:8px}
@keyframes endIn{0%{opacity:0;transform:translate(-50%,-50%) scale(.6)}35%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}60%,100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
#msg,#msg *{pointer-events:none}
#endScr .row{gap:10px;flex-wrap:wrap}#endScr .go.alt{background:linear-gradient(#5a6a7a,#3a4652)!important}
.qbtn-flash{animation:qbF .35s ease}@keyframes qbF{0%{filter:brightness(1.6)}100%{filter:none}}`;
{const st=document.createElement('style');st.textContent=END_CSS;document.head.appendChild(st)}
function endBanner(win,how){const old=document.getElementById('endBanner');if(old)old.remove();const d=document.createElement('div');d.id='endBanner';d.className=win?'win':'lose';
 d.innerHTML=(win?'VITÓRIA!':'DERROTA')+'<small>'+(how==='wonder'?(win?'Sua Maravilha resistiu':'A Maravilha inimiga resistiu'):win?'O último Centro da Cidade inimigo caiu':'Seu último Centro da Cidade caiu')+'</small>';document.body.appendChild(d)}
// regra única de fim de partida (Maravilha ou Centros da Cidade), com aviso imediato, som e placar
checkEnd=function(){if(!G||G.over)return;
 if(G.wonder&&G.wonder.b&&!G.wonder.b.dead&&G.t-G.wonder.t>=180){const win=G.wonder.team===ME||(G.wonder.team!==ME&&!hostile(ME,G.wonder.team));finishGame(win,'wonder');return}
 const has=t=>G.blds.some(b=>b.team===t&&b.type==='tc'&&!b.dead);const tc0=has(ME),foes=TEAMS.filter(t=>t!==ME&&G.P[t]&&hostile(ME,t)),left=foes.filter(has);
 foes.forEach(t=>{if(!has(t)&&!G.P[t].out){G.P[t].out=true;if(left.length){msg('🏛 '+CIVS[G.P[t].civ].n+' foram derrotados!','g');SFX.play('horn',.6)}}});
 if(!tc0)finishGame(false,'tc');else if(!left.length)finishGame(true,'tc')};
function finishGame(win,how){if(G.over)return;G.over=true;placing=null;ghost=null;armedPower=null;armedAbil=null;releaseInput();try{updateFog(true)}catch(e){}
 SFX.play(win?'trumpet':'horn');endBanner(win,how);endLater(()=>{const b=document.getElementById('endBanner');if(b)b.remove();endGame(win,how)},2200)}
// placar com "Jogar de novo" (mesma configuração) e "Menu inicial"
const endGameCore=endGame;
endGame=function(win,how){endGameCore(win,how);const row=document.querySelector('#endBox .row');if(!row)return;
 row.innerHTML='<button class="go" id="bAgain">🔁 Jogar de novo</button><button class="go alt" id="bMenu">🏠 Menu inicial</button>';
 document.getElementById('bAgain').onclick=()=>{$('#endScr').classList.remove('on');if(LASTSTART)startGame(...LASTSTART);else goMenu()};
 document.getElementById('bMenu').onclick=()=>goMenu()};
function goMenu(){ENDT.forEach(clearTimeout);ENDT.length=0;closeAllScr();releaseInput();const b=document.getElementById('endBanner');if(b)b.remove();
 $('#game').style.display='none';$('#title').classList.add('on');G=null;sel=[];selRes=null;placing=null;ghost=null;paused=false;speed=1;if(typeof titleStartBg==='function')titleStartBg()}
// ---------- entrada limpa: nada fica "preso" depois de fechar janelas, trocar de aba ou terminar a partida ----------
function releaseInput(){try{keys.clear()}catch(e){}try{ptrs.clear()}catch(e){}pinch=null;downP=null;boxSel=null;edge.x=0;edge.y=0;if(typeof CAMV!=='undefined')CAMV=null}
function closeAllScr(){document.querySelectorAll('section.scr.on').forEach(el=>{if(el.id!=='title')el.classList.remove('on')})}
addEventListener('blur',releaseInput);document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseInput()});
new MutationObserver(ms=>{for(const m of ms){const el=m.target;if(el.classList&&el.classList.contains('scr')&&m.oldValue&&/\bon\b/.test(m.oldValue)!==el.classList.contains('on')){releaseInput();break}}})
 .observe(document.body,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){edge.x=0;edge.y=0}});
// botões rápidos: resposta imediata ao toque (sem esperar o clique sintético) e brilho de confirmação
document.addEventListener('pointerup',e=>{const el=e.target&&e.target.closest&&e.target.closest('#bIdle,#bArmy,#bHome,#bSpd,#bPause,#bBon,#bBox');if(!el)return;el.classList.remove('qbtn-flash');void el.offsetWidth;el.classList.add('qbtn-flash')});
// ---------- blindagem do laço: um erro isolado nunca congela o jogo ----------
const LOOPERR={n:0,last:'',t:0};
function loopFault(where,e){LOOPERR.n++;const m=where+': '+(e&&e.message||e);if(m!==LOOPERR.last||performance.now()-LOOPERR.t>5000){console.error('[Era dos Deuses] '+m,e);LOOPERR.last=m;LOOPERR.t=performance.now()}
 try{if(G){G.guardT=-9;stateGuard();for(const u of G.units){if(u.tgt&&u.tgt.dead){u.tgt=null;if(u.st==='attack')u.st='idle'}if(u.gres&&!G.res.includes(u.gres)&&u.st==='gather'){u.gres=null;u.st='idle'}}}}catch(_){}
 if(LOOPERR.n===3&&G&&!G.over)msg('⚙ Um erro foi contornado automaticamente; a partida continua.','')}
const updateCore=update;update=function(dt){if(!isFinite(dt)||dt<=0)return;try{updateCore(dt)}catch(e){loopFault('simulação',e)}};
const renderCore=render;render=function(){try{renderCore()}catch(e){try{X.restore();X.setTransform(1,0,0,1,0,0);X.globalAlpha=1}catch(_){}loopFault('desenho',e)}};
const aiTickCore=aiTick;aiTick=function(ai,dt){try{aiTickCore(ai,dt)}catch(e){ai.think=2;loopFault('IA',e)}};
// ---------- registro de conteúdo: novas civilizações, deuses, unidades, construções e tecnologias entram por aqui ----------
const Conteudo={
 civ(key,def){if(CIVS[key])throw new Error('Civilização já existe: '+key);for(const f of['n','majors','un'])if(def[f]===undefined)throw new Error('Civilização '+key+' sem campo '+f);CIVS[key]=def;syncModTexts();return def},
 deus(key,def){if(GODS[key])throw new Error('Deus já existe: '+key);for(const f of['n','power'])if(def[f]===undefined)throw new Error('Deus '+key+' sem campo '+f);GODS[key]=def;syncModTexts();return def},
 unidade(key,def){if(UT[key])throw new Error('Unidade já existe: '+key);for(const f of['cls','hp','atk','spd','cost','time'])if(def[f]===undefined)throw new Error('Unidade '+key+' sem campo '+f);UT[key]=Object.assign({rng:0,arm:0,rate:1.5,pop:1,sight:5,r:.35},def);return UT[key]},
 construcao(key,def){if(BT[key])throw new Error('Construção já existe: '+key);for(const f of['n','s','hp','cost','time'])if(def[f]===undefined)throw new Error('Construção '+key+' sem campo '+f);BT[key]=def;return def},
 tecnologia(key,def){if(TECHS[key])throw new Error('Tecnologia já existe: '+key);for(const f of['n','age','cost','time','eff'])if(def[f]===undefined)throw new Error('Tecnologia '+key+' sem campo '+f);TECHS[key]=def;syncModTexts();return def},
 validar(){return auditoria(true)}};
window.Conteudo=Conteudo;


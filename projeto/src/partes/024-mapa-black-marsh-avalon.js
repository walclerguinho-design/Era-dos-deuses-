// ================= Pântano de Avalon: margens, círculo de ilhas, ilha central e Árvores Sagradas =================
// Três regiões: Margens (bases), Círculo das Ilhas (seis ilhas) e Ilha Central de Avalon.
// Todas as ilhas ficam ligadas por passarelas de madeira sobre água rasa (vau, tile 9): nada de transporte naval,
// nenhuma área inacessível. Barcos de pesca passam por baixo das passarelas.
// Árvores Sagradas: pontos neutros capturáveis. Só o dono atual recebe Favor; a árvore central rende mais.
// A captura roda só no anfitrião (ou no jogo solo); o convidado recebe o estado pelo snapshot.
MAPS.avalon={n:'Pântano de Avalon',sub:'Pântano das brumas · ilhas e passarelas',ic:'🌫️',
 d:'Margens pantanosas cercam um lago escuro com um círculo de seis ilhas e a grande Ilha Central de Avalon. Passarelas de madeira sobre a água rasa ligam tudo: não é preciso barco. Juncos, cogumelos, círculos de pedra e ruínas antigas; cervos, javalis, raposas e lobos nas matas fechadas. Pesca farta no lago.',
 tags:['Árvores Sagradas','Ilhas com passarelas','Pesca no lago'],edge:[10,16,14]};
MAP_STRONG.avalon={txt:'Árvores Sagradas: cada ilha tem uma árvore que dá Favor contínuo a quem a domina — a Macieira da ilha central vale mais',tag:'★ Favor sagrado',mul:{}};
{const M=MAPS.avalon,S=MAP_STRONG.avalon;if(!M.tags.includes(S.tag))M.tags.unshift(S.tag);if(!M.d.includes(S.txt))M.d+=' Ponto forte — '+S.txt+'.'}
MM_COLS.avalon=['#5c7a40','#4b6834','#6a5a40','#968a64','#2e4e4a','#a89a70','#6a6a62','#7c7a6c','#4e5e3a','#6f8a74'];
TERRAIN_THEME.avalon={pal:[[92,118,62],[74,100,52],[104,88,62],[150,136,98],[46,78,74],[168,152,110],[104,104,96],[124,122,108],[78,94,58],[96,118,104]],
 rock:[110,110,100],lit:[56,70,40],dirt:[96,80,58],shore:[132,122,90],wet:[92,96,70],gk:[.78,.84,.8],
 water:(dep,nz)=>{const f1=clamp(dep/2.2,0,1),f2=clamp((dep-2.2)/6,0,1),A=[84,116,92],B=[44,80,76],C=[22,48,54];return[0,1,2].map(k=>(A[k]*(1-f1)+B[k]*f1)*(1-f2)+C[k]*f2+nz*8)},wmin:[14,36,40],shallow:[30,34,22]};

// ---------- geometria (em unidades de 96; espelhada na diagonal x↔y como os outros mapas) ----------
const AV_C=48,AV_RING=20.5,AV_LAKE=31;
function avIslands(){const L=[{x:AV_C,y:AV_C,r:7.4,big:1,a:-1}];for(const a of[45,105,165,225,285,345]){const t=a*Math.PI/180;L.push({x:AV_C+Math.cos(t)*AV_RING,y:AV_C+Math.sin(t)*AV_RING,r:5.6,big:0,a})}return L}
function avLinks(){const I=avIslands(),byA=a=>I.find(o=>o.a===a),L=[];
 // margem → cada ilha do círculo
 for(const o of I)if(!o.big){const t=o.a*Math.PI/180;L.push([o.x,o.y,AV_C+Math.cos(t)*(AV_LAKE+3.5),AV_C+Math.sin(t)*(AV_LAKE+3.5)])}
 // ilhas vizinhas do círculo
 const A=[45,105,165,225,285,345];for(let k=0;k<6;k++){const p=byA(A[k]),q=byA(A[(k+1)%6]);L.push([p.x,p.y,q.x,q.y])}
 // ilha central ↔ as quatro ilhas voltadas para as bases (as duas da diagonal ficam só no círculo)
 for(const a of[105,165,285,345]){const o=byA(a);L.push([AV_C,AV_C,o.x,o.y])}
 return L}
function segD(px,py,ax,ay,bx,by){const vx=bx-ax,vy=by-ay,L=vx*vx+vy*vy||1;const t=clamp(((px-ax)*vx+(py-ay)*vy)/L,0,1);return hyp(px-(ax+vx*t),py-(ay+vy*t))}

function genMapAvalon(S){const tile=new Uint8Array(N*N),I=avIslands();
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X_=x/MK,Y_=y/MK,a=Math.min(X_,Y_),b=Math.max(X_,Y_),i=y*N+x;
  const dc=hyp(X_-AV_C,Y_-AV_C),cn=fbm(a*.09,b*.09,S+3),cn2=fbm(a*.22,b*.22,S+8);
  let water=dc<AV_LAKE+(cn-.5)*5+(cn2-.5)*1.6;
  if(water)for(const o of I){const di=hyp(X_-o.x,Y_-o.y);if(di<o.r*(.86+.3*fbm(a*.25+Math.min(o.x,o.y),b*.25+Math.max(o.x,o.y),S+11))){water=false;break}}
  if(water){tile[i]=4;continue}
  const n=fbm(a*.07,b*.07,S)*.75+fbm(Math.min(x,y)*.09,Math.max(x,y)*.09,S+31)*.25;let t=n>.6?1:n<.3?2:0;
  const ridge=1-Math.abs(fbm(a*.09,b*.09,S+13)*2-1);
  if(dc>58&&ridge>.9)t=6;else if(dc>50&&ridge>.82)t=7;
  else if(dc>AV_LAKE+2&&fbm(a*.11,b*.11,S+21)>.66)t=8;   // brejos nas margens
  tile[i]=t}
 // poças de turfa (água) só longe das bases e da costa do lago, pequenas e cercadas de brejo
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x;if(tile[i]!==8)continue;const X_=x/MK,Y_=y/MK,a=Math.min(X_,Y_),b=Math.max(X_,Y_);
  if(fbm(a*.11,b*.11,S+21)>.74&&hyp(X_-AV_C,Y_-AV_C)>AV_LAKE+6)tile[i]=4}
 // brejo e lama na beira da água (margens e ilhas)
 const cd=new Float32Array(N*N).fill(99),q=[];for(let i=0;i<N*N;i++)if(tile[i]===4){cd[i]=0;q.push(i)}
 for(let h=0;h<q.length;h++){const c=q[h],cx=c%N,cy=(c/N)|0;if(cd[c]>=3)continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(!inMap(nx,ny))continue;const ni=ny*N+nx;if(cd[ni]>cd[c]+1){cd[ni]=cd[c]+1;q.push(ni)}}}
 for(let i=0;i<N*N;i++){if(tile[i]===4||tile[i]===6)continue;const x=i%N,y=(i/N)|0,hh=h2(Math.min(x,y),Math.max(x,y),S+5);
  if(cd[i]<=1)tile[i]=hh<.45?8:3;else if(cd[i]<=2&&hh<.5)tile[i]=8}
 // passarelas: água rasa transitável (vau) ao longo de cada ligação, ~3 tiles de largura
 for(const[ax,ay,bx,by]of avLinks()){const A=[ax*MK,ay*MK],B=[bx*MK,by*MK],x0=Math.floor(Math.min(A[0],B[0])-3),x1=Math.ceil(Math.max(A[0],B[0])+3),y0=Math.floor(Math.min(A[1],B[1])-3),y1=Math.ceil(Math.max(A[1],B[1])+3);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!inMap(x,y))continue;const i=y*N+x;if(tile[i]!==4)continue;if(segD(x+.5,y+.5,A[0],A[1],B[0],B[1])<1.55)tile[i]=9}}
 // centro das ilhas sempre em chão firme (onde ficam as Árvores Sagradas)
 for(const o of I){const cx=o.x*MK,cy=o.y*MK,rr=o.big?3.2:2.2;for(let y=Math.floor(cy-rr);y<=cy+rr;y++)for(let x=Math.floor(cx-rr);x<=cx+rr;x++)if(inMap(x,y)&&hyp(x+.5-cx,y+.5-cy)<rr)tile[y*N+x]=0}
 return mapFinish(tile,-1)}

// ---------- povoamento ----------
const AV_NAMES=['Teixo Ancestral','Carvalho das Brumas','Amieiro dos Druidas','Sorveira Sagrada','Freixo do Lago','Azevinho Antigo'];
function populateAvalon(){const{farBase,spawnA,feat,shoreW,fishAt}=mapPopTools();
 swapAnimals('peacock','rabbit');
 const I=avIslands(),B=G.map.block,reserve=[],trunks=[];
 // posições das árvores e reserva de espaço em volta (nada nasce colado a elas)
 const spots=I.map((o,k)=>{const cx=Math.round(o.x*MK),cy=Math.round(o.y*MK);return o.big?{x:cx,y:cy,big:1,cx,cy}:{x:cx+.5,y:cy+.5,big:0,cx,cy}});
 for(const s of spots){const rr=s.big?3.4:2.6;for(let y=Math.floor(s.y-rr);y<=s.y+rr;y++)for(let x=Math.floor(s.x-rr);x<=s.x+rr;x++){if(!inMap(x,y))continue;const i=y*N+x;if(hyp(x+.5-s.x,y+.5-s.y)>rr||B[i])continue;B[i]=1;reserve.push(i)}
  if(s.big){for(const[dx,dy]of[[-1,-1],[0,-1],[-1,0],[0,0]])trunks.push((s.cy+dy)*N+s.cx+dx)}else trunks.push(s.cy*N+s.cx)}
 const shore=(x,y)=>hyp(x/MK-AV_C,y/MK-AV_C)>AV_LAKE+4;
 const land=(x,y,L)=>(L||[0,1,2]).includes(tileAt(x,y));
 // margens: bosques úmidos e duas grandes matas fechadas nos cantos (onde vivem os lobos)
 feat((x,y)=>shore(x,y)&&land(x,y)&&farBase(x,y,10),(x,y)=>placeForest(x,y,ri(16,28),ri(2,4)),15);
 const dense=[];feat((x,y)=>hyp(x/MK-AV_C,y/MK-AV_C)>48&&land(x,y,[0,1])&&farBase(x,y,18),(x,y)=>{placeForest(x,y,ri(40,52),5);dense.push({x,y})},2);
 feat((x,y)=>tileAt(x,y)===7,(x,y)=>placeForest(x,y,ri(5,10),2),2);
 // minas das margens (iguais para os dois lados)
 feat((x,y)=>shore(x,y)&&land(x,y,[0,2])&&farBase(x,y,14),(x,y)=>{placeGold(x,y,1800);placeGold(x+1,y,1800)},2);
 const rockyGold=[];feat((x,y)=>tileAt(x,y)===7&&tileAt(x+1,y)===7,(x,y)=>{placeGold(x,y,2400);placeGold(x+1,y,2400);rockyGold.push({x,y})},2);
 feat((x,y)=>(tileAt(x,y)===7||(shore(x,y)&&land(x,y,[0,2])))&&farBase(x,y,14),(x,y)=>{placeStone(x,y,1800);placeStone(x,y+1,1800)},2);
 feat((x,y)=>(tileAt(x,y)===7||(shore(x,y)&&land(x,y,[0,2])))&&farBase(x,y,14),(x,y)=>{placeIron(x,y,1800);placeIron(x+1,y,1800)},2);
 feat((x,y)=>shore(x,y)&&land(x,y,[0,1])&&farBase(x,y,12),(x,y)=>placeBerries(x,y,6),4);
 // ilhas: cada par espelhado recebe o mesmo recurso; as ilhas da diagonal e a central recebem posições simétricas
 const half=I.filter(o=>!o.big&&o.y>o.x+1),diag=I.filter(o=>!o.big&&Math.abs(o.x-o.y)<1),C=I.find(o=>o.big);
 const both=(fx,fy,act)=>{act(fx,fy);act(fy,fx)};
 for(const o of half){const t=o.a*Math.PI/180,ux=Math.cos(t),uy=Math.sin(t),px=-uy,py=ux,cx=o.x*MK,cy=o.y*MK,r=o.r*MK;
  const gold=o.a===105;
  both(Math.round(cx+ux*r*.42+px*r*.38),Math.round(cy+uy*r*.42+py*r*.38),(x,y)=>{if(gold){placeGold(x,y,1600);placeGold(x+1,y,1600)}else{placeIron(x,y,1600);placeIron(x+1,y,1600)}});
  both(Math.round(cx-px*r*.45),Math.round(cy-py*r*.45),(x,y)=>placeForest(x,y,ri(7,10),1.6));
  both(Math.round(cx+ux*r*.45-px*r*.3),Math.round(cy+uy*r*.45-py*r*.3),(x,y)=>placeBerries(x,y,4))}
 for(const o of diag){const cx=o.x*MK,cy=o.y*MK,r=o.r*MK,sg=o.a===45?1:-1;
  both(Math.round(cx+sg*r*.5),Math.round(cy),(x,y)=>{placeStone(x,y,1500)});
  both(Math.round(cx+sg*r*.25),Math.round(cy-sg*r*.5),(x,y)=>placeForest(x,y,ri(5,8),1.4))}
 {const cx=C.x*MK,cy=C.y*MK,r=C.r*MK;for(const[dx,dy]of[[.62,0],[-.62,0]])both(Math.round(cx+dx*r),Math.round(cy+dy*r),(x,y)=>{placeGold(x,y,2600);placeGold(x,y+1,2600)})}
 // fauna das matas úmidas das Ilhas Britânicas: cervo-vermelho, javali, raposa, coelho, lobo nas matas fechadas, lince raro
 feat((x,y)=>shore(x,y)&&land(x,y,[0,2])&&farBase(x,y,11),(x,y)=>spawnA('deer',x,y,ri(3,5),3),5);
 feat((x,y)=>land(x,y,[0,2,3])&&farBase(x,y,9),(x,y)=>spawnA('rabbit',x,y,ri(2,3),3),5);
 feat((x,y)=>shore(x,y)&&land(x,y,[0,1])&&farBase(x,y,16),(x,y)=>spawnA('boar',x,y,R()<.5?1:2,1.5),4);
 feat((x,y)=>shore(x,y)&&land(x,y)&&farBase(x,y,14),(x,y)=>spawnA('raposa',x,y,1,.5),3);
 dense.forEach(d=>{const s=landNear(d.x+3,d.y+3,5);if(s)spawnA('wolf',s.x+.5,s.y+.5,3,1.6)});
 rockyGold.forEach((g,i)=>{if(i%2)return;const s=landNear(g.x+2,g.y+2,3);if(s)spawnA('lince',s.x+.5,s.y+.5,1,.5)});
 // lago: lúcios, percas e enguias junto às margens e às ilhas
 const wd=G.map.wd;
 feat((x,y)=>shoreW(x,y)&&!G.resAt[y*N+x],fishAt,24);
 feat((x,y)=>tileAt(x,y)===4&&wd[y*N+x]>=1.5&&wd[y*N+x]<=3&&!G.resAt[y*N+x],(x,y)=>{fishAt(x,y);fishAt(x+1,y)},7);
 fishPerComp(8,3);
 // decoração: juncos no brejo, cogumelos, pedras, círculos de pedra e ruínas
 mapDeco((t,x,y,r)=>{if(t===8&&r<.22)G.deco.push({k:'reed',x:x+.3+h2(x,y,6)*.4,y:y+.5,sc:1,v:0});
  else if(t===7&&r<.07)G.deco.push({k:'rock',x:x+.5,y:y+.5,sc:.7+h2(x,y,5)*.6,v:0});
  else if((t===0||t===1||t===2)&&r>.988&&!B[y*N+x]&&!G.resAt[y*N+x])G.deco.push({k:'mush',x:x+.5,y:y+.5,sc:.8+h2(x,y,7)*.5,v:(h2(x,y,8)*3)|0})});
 const okDeco=(x,y)=>inMap(x|0,y|0)&&!B[(y|0)*N+(x|0)]&&!G.resAt[(y|0)*N+(x|0)]&&tileAt(x,y)!==4&&tileAt(x,y)!==9;
 const stones=(cx,cy,R0,n,sc)=>{for(let k=0;k<n;k++){const a=k/n*6.283+.3,x=cx+Math.cos(a)*R0,y=cy+Math.sin(a)*R0;if(inMap(x|0,y|0)&&tileAt(x,y)!==4&&tileAt(x,y)!==9)G.deco.push({k:'menir',x,y,sc:sc*(.85+h2(k,n,3)*.3),v:k%3})}};
 // círculo de pedras em volta da Macieira central (as pedras não bloqueiam passagem)
 stones(spots[0].x,spots[0].y,3.9,9,1.05);
 // dois círculos menores e ruínas nas margens, espelhados
 for(let k=0;k<30;k++){const s=halfSpot((x,y)=>shore(x,y)&&land(x,y)&&farBase(x,y,16)&&okDeco(x,y)&&okDeco(x+2,y)&&okDeco(x-2,y));if(!s)continue;stones(s.x+.5,s.y+.5,2,6,.8);stones(s.y+.5,s.x+.5,2,6,.8);break}
 let nr=0;for(let k=0;k<60&&nr<3;k++){const s=halfSpot((x,y)=>shore(x,y)&&land(x,y)&&farBase(x,y,13)&&okDeco(x,y)&&okDeco(y,x));if(!s)continue;G.deco.push({k:'ruina',x:s.x+.5,y:s.y+.5,sc:.9+h2(s.x,s.y,3)*.3,v:nr%2});G.deco.push({k:'ruina',x:s.y+.5,y:s.x+.5,sc:.9+h2(s.x,s.y,3)*.3,v:nr%2});nr++}
 for(const o of diag){const x=o.x*MK+(o.a===45?-1:1)*o.r*MK*.45,y=o.y*MK+(o.a===45?-1:1)*o.r*MK*.45;if(okDeco(x,y))G.deco.push({k:'ruina',x,y,sc:.85,v:1})}
 // libera a reserva, deixa só o tronco bloqueado e cria as Árvores Sagradas
 for(const i of reserve)B[i]=0;for(const i of trunks)B[i]=1;
 for(const r of G.res.slice())for(const s of spots)if(hyp(r.x-s.x,r.y-s.y)<(s.big?3:2.2)){removeRes(r);break}
 spots.forEach((s,k)=>G.deco.push({k:'sacred',x:s.x,y:s.y,sc:1,v:0,big:s.big,sid:k,nm:s.big?'Macieira Sagrada de Avalon':AV_NAMES[(k-1)%6],own:-1,cp:0,ct:-1,st:'neutra'}))}

{const gM=genMap;genMap=function(S){if(MAPID==='avalon')return genMapAvalon(S);return gM(S)}}
{const pM=populateMap;populateMap=function(){if(MAPID==='avalon')return populateAvalon();return pM()}}

// ---------- Árvores Sagradas: regras ----------
const SAC={R:3.6,T:12,rate:[.04,.1],step:.25};
function sacList(){if(!G||MAPID!=='avalon'||!G.deco)return null;if(G._sacD!==G.deco||G._sacN!==G.deco.length){G._sacD=G.deco;G._sacN=G.deco.length;G._sac=G.deco.filter(d=>d.k==='sacred').sort((a,b)=>a.sid-b.sid)}return G._sac}
function sacRate(d){return SAC.rate[d.big?1:0]}
function teamName(t){return t===ME?'Você':G.P[t]&&CIVS[G.P[t].civ]?CIVS[G.P[t].civ].n:'Inimigo'}
function sacEvent(d,kind,team,prev){if(!G)return;
 if(kind==='own'){if(team===ME)msg('🌳 '+d.nm+' é sua! +'+(sacRate(d)*60).toFixed(1).replace('.',',')+' Favor/min','g');else if(team!==undefined)msg('🌳 '+teamName(team)+' dominou '+d.nm+'.','b')}
 else if(kind==='lost'&&prev===ME)msg('⚠ Você perdeu '+d.nm+' — a árvore voltou a ser neutra.','b')}
function sacredTick(dt){const L=sacList();if(!L||!L.length||G.over)return;G._sacAcc=(G._sacAcc||0)+dt;if(G._sacAcc<SAC.step)return;const st=G._sacAcc;G._sacAcc=0;
 const R2=SAC.R*SAC.R;
 for(const d of L){const pres={};let nT=0;
  for(const u of G.units){if(u.dead||u.hidden||u.team===2||u.cls==='boat'||u.cls==='animal')continue;const dx=u.x-d.x,dy=u.y-d.y;if(dx*dx+dy*dy>R2)continue;if(pres[u.team]===undefined)nT++;pres[u.team]=(pres[u.team]||0)+(u.cls==='vil'?.5:1)}
  if(nT>1){d.st='disputa'}
  else if(nT===1){const t=+Object.keys(pres)[0],sp=st*Math.min(3,1+.5*(pres[t]-1))/SAC.T*(d.big?.67:1);
   if(d.own===t){d.cp=Math.min(1,d.cp+sp);d.ct=-1;d.st='dominada'}
   else if(d.own<0){if(d.ct!==t){d.ct=t;d.cp=0}d.cp+=sp;d.st='captura';if(d.cp>=1){d.own=t;d.cp=1;d.ct=-1;d.st='dominada';sacEvent(d,'own',t)}}
   else{d.ct=t;d.cp-=sp;d.st='captura';if(d.cp<=0){const prev=d.own;d.own=-1;d.cp=0;d.ct=t;sacEvent(d,'lost',t,prev)}}}
  else{if(d.own<0){if(d.cp>0){d.cp=Math.max(0,d.cp-st/40);if(!d.cp)d.ct=-1}d.st='neutra'}else{if(d.cp<1)d.cp=Math.min(1,d.cp+st/40);d.ct=-1;d.st='dominada'}}
  if(d.own>=0&&G.P[d.own]){const p=G.P[d.own];addFavor(p,sacRate(d)*st);p.sacFav=(p.sacFav||0)+sacRate(d)*st}}}
{const uS=update;update=function(dt){uS(dt);try{if(MAPID==='avalon'&&G&&!(typeof NET!=='undefined'&&NET.role==='guest'))sacredTick(dt)}catch(e){console.warn('[árvores sagradas]',e)}}}
// rede: o anfitrião manda o estado das árvores em cada snapshot; o convidado aplica e mostra os avisos
{const nS=netSend;netSend=function(o){try{if(o&&o.t==='SNAP'&&MAPID==='avalon'){const L=sacList();if(L&&L.length)o.SC=L.map(d=>[d.own,Math.round(d.cp*100),d.ct])}}catch(e){}return nS.apply(this,arguments)}}
{const gS=guestSnap;guestSnap=function(m){const r=gS(m);try{const L=sacList();if(m&&m.SC&&L)m.SC.forEach((a,i)=>{const d=L[i];if(!d)return;const prev=d.own;d.own=a[0];d.cp=a[1]/100;d.ct=a[2];d.st=d.own>=0?(d.ct>=0?'captura':'dominada'):(d.ct>=0?'captura':'neutra');if(prev!==d.own){if(d.own>=0)sacEvent(d,'own',d.own);else sacEvent(d,'lost',d.ct,prev)}})}catch(e){}return r}}
// nada de construir em cima das passarelas nem colado às árvores (elas precisam ficar disputáveis)
function avPlaceBad(type,tx,ty){if(MAPID!=='avalon'||!G||!BT[type])return'';const s=BT[type].s;
 for(let y=ty;y<ty+s;y++)for(let x=tx;x<tx+s;x++)if(inMap(x,y)&&G.map.tile[y*N+x]===9)return'Não dá para construir sobre as passarelas.';
 const L=sacList();if(L)for(const d of L)if(hyp(tx+s/2-d.x,ty+s/2-d.y)<s/2+(d.big?3:2.4))return'Perto demais de uma Árvore Sagrada.';return''}
{const cP=canPlace;canPlace=function(type,tx,ty,team,ai){if(avPlaceBad(type,tx,ty))return false;return cP(type,tx,ty,team,ai)}}
{const pW=placeWhy;placeWhy=function(type,tx,ty,team){const w=avPlaceBad(type,tx,ty);if(w)return w;return pW(type,tx,ty,team)}}
// IA: manda um pequeno grupo ocioso para a árvore mais próxima que não é sua
function aiSacred(ai){if(MAPID!=='avalon'||!G||G.over)return;const L=sacList();if(!L||!L.length)return;if(G.t<(ai.sacT||100))return;ai.sacT=G.t+(G.diff===0?34:G.diff===2?14:20);
 const tc=G.blds.find(b=>b.team===ai.team&&b.type==='tc'&&!b.dead);if(!tc)return;
 const idle=G.units.filter(u=>!u.dead&&u.team===ai.team&&(u.cls==='inf'||u.cls==='arc'||u.cls==='cav'||u.cls==='myth'||u.cls==='hero')&&u.st==='idle');if(idle.length<3)return;
 const cand=L.filter(d=>d.own!==ai.team).map(d=>({d,s:hyp(d.x-tc.x,d.y-tc.y)-(d.big?6:0)+(d.own>=0?8:0)})).sort((a,b)=>a.s-b.s);if(!cand.length)return;const d=cand[0].d;
 const grp=idle.sort((a,b)=>hyp(a.x-d.x,a.y-d.y)-hyp(b.x-d.x,b.y-d.y)).slice(0,Math.min(5,idle.length-1));
 cmdUnitsBase(grp,d.x+1.4,d.y+1.4,false,null)}
{const aT=aiTick;aiTick=function(ai,dt){aT(ai,dt);try{aiSacred(ai)}catch(e){ai.sacT=G?G.t+20:0}}}

// ---------- sprites do pântano ----------
const AVS={};
function avSpr(key,w,h,draw){if(AVS[key])return AVS[key];const S=window.PLATFORM==='MOBILE'?2:3,c=document.createElement('canvas');c.width=w*S;c.height=h*S;const x=c.getContext('2d');x.scale(S,S);draw(x,w,h);return AVS[key]={c,w,h}}
function blob(x,cx,cy,rx,ry,c0,c1){const g=x.createRadialGradient(cx-rx*.3,cy-ry*.35,1,cx,cy,Math.max(rx,ry));g.addColorStop(0,c0);g.addColorStop(1,c1);x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill()}
function avTrunk(x,pts,w0,w1,c0,c1){const n=pts.length-1;x.beginPath();const L=[],Rr=[];for(let i=0;i<=n;i++){const[px,py]=pts[i],w=w0+(w1-w0)*i/n;const[qx,qy]=pts[Math.min(n,i+1)],[ox,oy]=pts[Math.max(0,i-1)];let dx=qx-ox,dy=qy-oy;const l=hyp(dx,dy)||1;dx/=l;dy/=l;L.push([px-dy*w/2,py+dx*w/2]);Rr.push([px+dy*w/2,py-dx*w/2])}
 x.moveTo(L[0][0],L[0][1]);for(const p of L)x.lineTo(p[0],p[1]);for(const p of Rr.reverse())x.lineTo(p[0],p[1]);x.closePath();const g=x.createLinearGradient(pts[0][0]-w0,0,pts[0][0]+w0,0);g.addColorStop(0,c0);g.addColorStop(1,c1);x.fillStyle=g;x.fill();x.strokeStyle='rgba(20,14,8,.7)';x.lineWidth=.9;x.stroke()}
// árvores do pântano: salgueiro-chorão, amieiro retorcido, tronco morto com musgo e teixo escuro
function swampTreeSpr(v){v=((v%4)+4)%4;return sprite('treeav'+v,56,84,(x,w,h)=>{const cx=w/2,by=h-8;softShadow(x,cx+6,by,19,6.4,.32);
 if(v===0){avTrunk(x,[[cx,by],[cx-2,by-14],[cx+2,by-28],[cx,by-40]],7,4,'#6a5a40','#3a2e1e');
  blob(x,cx,by-48,22,16,'#7f9a5c','#3f5a34');
  x.strokeStyle='#557040';x.lineWidth=1.2;for(let k=0;k<22;k++){const a=-1.2+k/21*2.4,sx=cx+Math.sin(a)*20,sy=by-50+Math.cos(a)*6,l=18+h2(k,v,3)*16;x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx+Math.sin(a)*4,sy+l*.5,sx+Math.sin(a)*6,sy+l);x.stroke()}
  x.strokeStyle='rgba(170,200,120,.6)';x.lineWidth=.8;for(let k=0;k<10;k++){const sx=cx-14+k*3,sy=by-56+h2(k,1,4)*8;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+1,sy+14+h2(k,2,4)*8);x.stroke()}}
 else if(v===1){avTrunk(x,[[cx,by],[cx+5,by-12],[cx-4,by-24],[cx+3,by-36],[cx-1,by-46]],8,3,'#5a4a36','#2e2418');
  x.strokeStyle='#3a2e1e';x.lineWidth=2.4;x.beginPath();x.moveTo(cx-3,by-26);x.quadraticCurveTo(cx-14,by-32,cx-17,by-44);x.moveTo(cx+3,by-36);x.quadraticCurveTo(cx+14,by-40,cx+16,by-52);x.stroke();
  for(const[ox,oy,r]of[[-16,-48,11],[15,-55,12],[0,-60,14],[-6,-50,10],[8,-46,9]])blob(x,cx+ox,by+oy,r,r*.8,'#5f7a48','#24391f');
  x.fillStyle='rgba(200,220,150,.35)';for(let k=0;k<14;k++){x.fillRect(cx-16+h2(k,3,v)*32,by-66+h2(k,4,v)*20,1.5,1.5)}}
 else if(v===2){avTrunk(x,[[cx,by],[cx-1,by-16],[cx+3,by-30],[cx+1,by-44]],8,3,'#6e6452','#3c3428');
  x.strokeStyle='#4a4234';x.lineWidth=2;x.beginPath();x.moveTo(cx+2,by-30);x.lineTo(cx+14,by-42);x.moveTo(cx,by-22);x.lineTo(cx-12,by-34);x.lineTo(cx-16,by-32);x.moveTo(cx+1,by-42);x.lineTo(cx-6,by-54);x.stroke();
  x.strokeStyle='#7d9a52';x.lineWidth=1.1;for(const[sx,sy]of[[cx+12,by-41],[cx-14,by-33],[cx-5,by-52],[cx+6,by-36]]){for(let k=0;k<4;k++){x.beginPath();x.moveTo(sx+k-1.5,sy);x.lineTo(sx+k-1.5+(k%2?1:-1),sy+8+k*2);x.stroke()}}
  blob(x,cx-4,by-56,6,4,'#6a8a4a','#33482a');blob(x,cx+13,by-44,5,3.5,'#6a8a4a','#33482a');x.fillStyle='#4f6a3a';x.beginPath();x.ellipse(cx-2,by-6,8,3,0,0,7);x.fill()}
 else{avTrunk(x,[[cx,by],[cx,by-12]],7,5,'#5a3e2a','#2e2016');
  for(let k=0;k<5;k++){const yy=by-12-k*12,rr=19-k*3.4;blob(x,cx+(k%2?1.5:-1.5),yy,rr,rr*.62,'#3f6a46','#162c1c')}
  x.fillStyle='rgba(180,40,40,.85)';for(let k=0;k<6;k++){x.beginPath();x.arc(cx-12+h2(k,7,1)*24,by-16-h2(k,8,1)*40,1.1,0,7);x.fill()}}})}
function mushSpr(v){return avSpr('mush'+v,24,20,(x,w,h)=>{softShadow(x,w/2,h-3,9,2.4,.3);const caps=v===0?['#b3402e','#e8dcc0']:v===1?['#9a6a3a','#e2d2a8']:['#c9b48a','#f2ead2'];
 for(const[ox,s]of[[-5,.8],[2,1],[7,.65]]){const cx=w/2+ox,by=h-3;x.fillStyle='#efe6cf';x.fillRect(cx-1.2*s,by-8*s,2.4*s,8*s);x.fillStyle=caps[0];x.beginPath();x.ellipse(cx,by-8*s,5*s,3.4*s,0,Math.PI,0);x.fill();x.strokeStyle='rgba(40,20,10,.6)';x.lineWidth=.7;x.stroke();if(v===0){x.fillStyle=caps[1];x.fillRect(cx-2*s,by-10*s,1.2,1.2);x.fillRect(cx+1.5*s,by-9.6*s,1.2,1.2)}}})}
function menirSpr(v){return avSpr('menir'+v,24,50,(x,w,h)=>{softShadow(x,w/2+2,h-4,10,3,.34);const by=h-4,cx=w/2,tw=v===1?6:8;
 x.beginPath();x.moveTo(cx-tw-1,by);x.lineTo(cx-tw+1,by-30-v*4);x.quadraticCurveTo(cx,by-42-v*4,cx+tw-1,by-32-v*3);x.lineTo(cx+tw+1,by);x.closePath();const g=x.createLinearGradient(cx-tw,0,cx+tw,0);g.addColorStop(0,'#a7a698');g.addColorStop(.55,'#86857a');g.addColorStop(1,'#5a5a52');x.fillStyle=g;x.fill();x.strokeStyle='rgba(30,30,26,.7)';x.lineWidth=1;x.stroke();
 x.fillStyle='rgba(96,124,64,.75)';x.beginPath();x.ellipse(cx-2,by-3,tw*.9,3,0,0,7);x.fill();x.beginPath();x.ellipse(cx-tw*.4,by-24,2.6,4,.3,0,7);x.fill();
 x.strokeStyle='rgba(60,60,52,.6)';x.lineWidth=.8;x.beginPath();x.moveTo(cx-2,by-28);x.lineTo(cx+1,by-20);x.lineTo(cx-1,by-12);x.stroke()})}
function ruinaSpr(v){return avSpr('ruina'+v,64,54,(x,w,h)=>{softShadow(x,w/2+4,h-6,28,7,.32);const by=h-6,st=(sx,sy,sw,sh,c)=>{x.fillStyle=c;x.fillRect(sx,sy,sw,sh);x.strokeStyle='rgba(30,28,22,.55)';x.lineWidth=.8;x.strokeRect(sx,sy,sw,sh)};
 const C=['#9c968a','#8a8478','#a8a294','#7c776c'];
 if(v===0){for(let r=0;r<5;r++)for(let k=0;k<5-r+(r<2?1:0);k++)st(6+k*9+(r%2)*4,by-8-r*7,9,7,C[(r+k)%4]);
  x.lineWidth=7;x.strokeStyle='#8f8a7e';x.beginPath();x.arc(46,by-18,9,Math.PI,0);x.stroke();st(36,by-20,6,20,C[1]);st(52,by-24,6,24,C[2])}
 else{st(10,by-30,10,30,C[0]);st(10,by-38,12,8,C[2]);st(40,by-22,10,22,C[1]);for(const[sx,sy]of[[24,by-6],[30,by-5],[52,by-4],[4,by-4]])st(sx,sy,8,5,C[3]);st(22,by-36,26,6,C[2])}
 x.fillStyle='rgba(92,122,62,.7)';for(let k=0;k<9;k++){x.beginPath();x.ellipse(6+h2(k,v,1)*50,by-2-h2(k,v,2)*30,3,1.8,0,0,7);x.fill()}
 x.strokeStyle='#5f7a40';x.lineWidth=1;for(let k=0;k<5;k++){const sx=12+k*10;x.beginPath();x.moveTo(sx,by-28+k*2);x.quadraticCurveTo(sx+3,by-18,sx+1,by-10+k);x.stroke()}})}
// Árvores Sagradas: teixo antigo com runas que brilham; a central é a Macieira de Avalon, com flores e maçãs douradas
function sacredSpr(big){return avSpr('sacred2'+big,big?160:112,big?204:152,(x,w,h)=>{const cx=w/2,by=h-14,K=big?1.45:1;
 const au=x.createRadialGradient(cx,by-(big?120:90),4,cx,by-(big?120:90),70*K);au.addColorStop(0,big?'rgba(255,236,150,.32)':'rgba(170,255,220,.24)');au.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=au;x.fillRect(0,0,w,h);
 softShadow(x,cx+8,by,34*K,10*K,.38);
 x.fillStyle='#3a2a1a';for(const s of[-1,1])for(const k of[0,1]){x.beginPath();x.moveTo(cx+s*6*K,by-10*K);x.quadraticCurveTo(cx+s*(16+k*8)*K,by-4*K,cx+s*(24+k*10)*K,by+2+k*2);x.lineTo(cx+s*(20+k*8)*K,by+3+k*2);x.quadraticCurveTo(cx+s*12*K,by-2,cx+s*3*K,by-4*K);x.fill()}
 avTrunk(x,[[cx,by],[cx-5*K,by-18*K],[cx+4*K,by-36*K],[cx-2*K,by-54*K],[cx+1*K,by-64*K]],22*K,10*K,big?'#7a6248':'#5e4630','#2a1c10');
 x.strokeStyle='rgba(18,12,6,.55)';x.lineWidth=1.1;for(let k=0;k<6;k++){x.beginPath();x.moveTo(cx-8*K+k*3*K,by-4);x.bezierCurveTo(cx-10*K+k*3*K,by-24*K,cx-4*K+k*2.6*K,by-40*K,cx-6*K+k*2.4*K,by-58*K);x.stroke()}
 x.save();x.shadowColor=big?'#ffe08a':'#8ff7ff';x.shadowBlur=6;x.strokeStyle=big?'#ffe9a8':'#b8fbff';x.lineWidth=1.4;const gy=by-30*K;
 x.beginPath();x.moveTo(cx-4,gy);x.lineTo(cx-4,gy-9);x.moveTo(cx-4,gy-5);x.lineTo(cx,gy-8);x.moveTo(cx+4,gy+4);x.lineTo(cx+4,gy-5);x.lineTo(cx+7,gy-1);x.moveTo(cx-2,gy+12);x.lineTo(cx+3,gy+8);x.lineTo(cx-2,gy+4);x.stroke();x.restore();
 x.strokeStyle='#2e2014';x.lineWidth=5*K;x.lineCap='round';x.beginPath();x.moveTo(cx-1,by-52*K);x.quadraticCurveTo(cx-22*K,by-60*K,cx-34*K,by-74*K);x.moveTo(cx+1,by-56*K);x.quadraticCurveTo(cx+22*K,by-62*K,cx+34*K,by-80*K);x.stroke();
 const CS=big?1.4:1,L=[[-38,-74,13],[38,-76,13],[-30,-84,22],[28,-88,22],[0,-80,20],[0,-102,27],[-14,-112,18],[16,-110,18]];
 for(const[ox,oy,r]of L)blob(x,cx+ox*CS,by+oy*CS,r*CS,r*CS*.8,big?'#a9cf8a':'#4f7f4a',big?'#3f6a3a':'#17301c');
 for(let k=0;k<(big?120:70);k++){const a=h2(k,big,1)*6.283,rr=Math.sqrt(h2(k,big,2)),px=cx+Math.cos(a)*rr*(big?66:44),py=by-(big?130:94)+Math.sin(a)*rr*(big?42:30);x.fillStyle=big?(k%3?'rgba(230,250,200,.55)':'rgba(255,255,255,.75)'):(k%2?'rgba(140,200,120,.5)':'rgba(30,70,40,.55)');x.fillRect(px,py,big?2:1.6,big?2:1.6)}
 if(big){for(let k=0;k<22;k++){const a=h2(k,5,3)*6.283,rr=.35+.65*Math.sqrt(h2(k,6,3)),px=cx+Math.cos(a)*rr*66,py=by-128+Math.sin(a)*rr*38;const g=x.createRadialGradient(px-1,py-1,.5,px,py,3.4);g.addColorStop(0,'#fff6c8');g.addColorStop(.5,'#f2c84a');g.addColorStop(1,'#a86e14');x.fillStyle=g;x.beginPath();x.arc(px,py,3.2,0,7);x.fill()}}
 else{x.strokeStyle='rgba(150,180,110,.7)';x.lineWidth=1;for(let k=0;k<16;k++){const sx=cx-32+k*4.2,sy=by-80+h2(k,9,2)*10;x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx+2,sy+10,sx+1,sy+16+h2(k,3,9)*12);x.stroke()}}})}
{const dD=drawDeco;drawDeco=function(d){if(d.k==='sacred')return drawSacred(d);if(d.k!=='mush'&&d.k!=='menir'&&d.k!=='ruina')return dD(d);
 const s=toScreenW(d.x,d.y),sp=d.k==='mush'?mushSpr(d.v||0):d.k==='menir'?menirSpr(d.v||0):ruinaSpr(d.v||0),k=d.sc||1,w=sp.w*k,h=sp.h*k;X.drawImage(sp.c,s.x-w/2,s.y-h+(d.k==='ruina'?7:4)*k,w,h)}}
function sacCol(t){return t>=0?TEAMC[t]||'#ffffff':null}
function drawSacred(d){const s=toScreenW(d.x,d.y),sp=sacredSpr(d.big?1:0);X.drawImage(sp.c,s.x-sp.w/2,s.y-sp.h+14,sp.w,sp.h);
 const col=sacCol(d.own),t=G.t,K=d.big?1.45:1;
 // fita no tronco e estandarte com a cor do dono
 if(col){X.save();X.strokeStyle=col;X.lineWidth=4;X.beginPath();X.ellipse(s.x-2,s.y-26*K,11*K,4*K,0,.15,Math.PI-.15);X.stroke();X.strokeStyle='rgba(0,0,0,.35)';X.lineWidth=1;X.stroke();
  const px=s.x+30*K,py=s.y+4;X.strokeStyle='#3a2a18';X.lineWidth=2.2;X.beginPath();X.moveTo(px,py);X.lineTo(px,py-50*K);X.stroke();X.fillStyle='#e6c46a';X.beginPath();X.arc(px,py-51*K,2.2,0,7);X.fill();
  const wv=Math.sin(t*3+d.sid)*2.5;X.fillStyle=col;X.beginPath();X.moveTo(px,py-48*K);X.quadraticCurveTo(px+10,py-46*K+wv,px+20,py-44*K+wv*1.4);X.lineTo(px+16,py-38*K+wv);X.lineTo(px+20,py-32*K+wv*1.2);X.quadraticCurveTo(px+10,py-34*K+wv*.6,px,py-32*K);X.closePath();X.fill();X.strokeStyle='rgba(0,0,0,.45)';X.lineWidth=1;X.stroke();X.restore()}
 // luzes que flutuam em volta da copa (cor do dono; prateadas quando neutra)
 const lc=col||'#dfffe6',n=d.big?7:5;X.save();X.globalCompositeOperation='lighter';
 for(let k=0;k<n;k++){const a=t*.5+k*6.283/n+d.sid,rx=(d.big?66:44)*(.7+.3*Math.sin(t*.7+k)),px=s.x+Math.cos(a)*rx,py=s.y-(d.big?128:94)+Math.sin(a*1.3)*14-Math.sin(t+k)*6,al=.45+.35*Math.sin(t*2+k*1.7);
  X.globalAlpha=al;X.fillStyle=lc;X.beginPath();X.arc(px,py,d.big?2.6:2,0,7);X.fill();X.globalAlpha=al*.35;X.beginPath();X.arc(px,py,d.big?6:4.5,0,7);X.fill()}X.restore()}
// área de captura no chão: anel na cor do dono e arco de progresso na cor de quem está capturando
{const dG=drawResGrounds;drawResGrounds=function(onScr){dG(onScr);if(MAPID!=='avalon')return;const L=sacList();if(!L)return;
 for(const d of L){if(!onScr(d.x,d.y)||!G.exp[(d.y|0)*N+(d.x|0)])continue;const s=toScreenW(d.x,d.y),rx=SAC.R*TW*.707,ry=SAC.R*TH*.707,col=sacCol(d.own);
  X.save();const g=X.createRadialGradient(s.x,s.y,4,s.x,s.y,rx);g.addColorStop(0,col?col+'55':'rgba(200,255,220,.22)');g.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=g;X.beginPath();X.ellipse(s.x,s.y,rx,ry,0,0,7);X.fill();
  X.setLineDash([10,7]);X.lineWidth=2;X.strokeStyle=col||'rgba(225,255,235,.65)';X.globalAlpha=.85;X.beginPath();X.ellipse(s.x,s.y,rx,ry,0,0,7);X.stroke();X.setLineDash([]);
  if(d.ct>=0&&d.cp>0&&d.cp<1){X.globalAlpha=1;X.lineWidth=5;X.strokeStyle=d.own>=0?col:sacCol(d.ct);X.beginPath();X.ellipse(s.x,s.y,rx,ry,0,-Math.PI/2,-Math.PI/2+d.cp*6.283);X.stroke()}
  if(d.st==='disputa'){X.globalAlpha=.6+.4*Math.sin(G.t*8);X.lineWidth=3;X.strokeStyle='#ffd34a';X.beginPath();X.ellipse(s.x,s.y,rx+4,ry+2,0,0,7);X.stroke()}
  X.restore()}}}
// passarelas de madeira (sobre o vau) e vitórias-régias nas águas rasas: assadas no bloco do terreno
{const cD=chunkDetail;chunkDetail=function(g,X0,Y0,CH,SC){cD(g,X0,Y0,CH,SC);if(MAPID!=='avalon')return;try{avChunk(g,X0,Y0,CH,SC)}catch(e){console.warn('[avalon chão]',e)}}}
function avChunk(g,X0,Y0,CH,SC){const M=G.map,T=M.tile;g.save();g.setTransform(SC,0,0,SC,-X0*SC,-Y0*SC);
 const isF=(x,y)=>inMap(x,y)&&T[y*N+x]===9,walk=(x,y)=>inMap(x,y)&&T[y*N+x]!==4;
 for(let v=0;v<N;v++)for(let u=0;u<N;u++){const wx=(u-v)*TW/2,wy=(u+v+1)*TH/2;if(wx<X0-TW||wx>X0+CH+TW||wy<Y0-TH||wy>Y0+CH+TH)continue;const t=T[v*N+u];
  if(t===9){let ax=0,ay=0;for(let k=-3;k<=3;k++){if(isF(u+k,v))ax++;if(isF(u,v+k))ay++}const alongX=ax>=ay;
   const P=[[wx,wy-TH/2],[wx+TW/2,wy],[wx,wy+TH/2],[wx-TW/2,wy]];g.fillStyle='#7a5a36';g.beginPath();g.moveTo(...P[0]);for(const p of P)g.lineTo(p[0],p[1]);g.closePath();g.fill();
   g.strokeStyle='rgba(44,28,14,.75)';g.lineWidth=1;for(let k=1;k<6;k++){const f=k/6;if(alongX){const a=[P[0][0]+(P[3][0]-P[0][0])*f,P[0][1]+(P[3][1]-P[0][1])*f],b=[P[1][0]+(P[2][0]-P[1][0])*f,P[1][1]+(P[2][1]-P[1][1])*f];g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}else{const a=[P[0][0]+(P[1][0]-P[0][0])*f,P[0][1]+(P[1][1]-P[0][1])*f],b=[P[3][0]+(P[2][0]-P[3][0])*f,P[3][1]+(P[2][1]-P[3][1])*f];g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
   g.fillStyle='rgba(255,230,180,.08)';g.beginPath();g.moveTo(...P[0]);g.lineTo(...P[1]);g.lineTo(wx,wy);g.closePath();g.fill();
   // corrimão e estacas nas bordas que dão para a água
   const E=[[0,-1,P[0],P[3]],[1,0,P[0],P[1]],[0,1,P[1],P[2]],[-1,0,P[3],P[2]]];g.strokeStyle='#4a321a';g.lineWidth=2;
   for(const[dx,dy,a,b]of E){if(walk(u+dx,v+dy)&&T[(v+dy)*N+u+dx]!==4)continue;g.beginPath();g.moveTo(a[0],a[1]-5);g.lineTo(b[0],b[1]-5);g.stroke();g.fillStyle='#3a2612';g.fillRect(a[0]-1.2,a[1]-7,2.4,8);g.fillRect((a[0]+b[0])/2-1.2,(a[1]+b[1])/2-7,2.4,8)}}
  else if(t===4&&M.wd[v*N+u]<=2.2){const r=h2(u,v,77);if(r<.13){for(let k=0;k<3;k++){const px=wx+(h2(u,v,78+k)-.5)*TW*.6,py=wy+(h2(u,v,81+k)-.5)*TH*.6,rr=2.4+h2(u,v,84+k)*2.6;g.fillStyle=k%2?'#5f8a46':'#4e7a3c';g.beginPath();g.ellipse(px,py,rr,rr*.5,0,.35,6.0);g.lineTo(px,py);g.fill();if(r<.03&&k===0){g.fillStyle='#f4e6f0';g.beginPath();g.arc(px+1,py-1,1.6,0,7);g.fill()}}}}}
 g.restore()}
// névoa leve sobre o pântano (PC em qualidade Alta); no celular só o tom da vinheta
const MISTC=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(226,236,230,.9)');g.addColorStop(.6,'rgba(226,236,230,.35)');g.addColorStop(1,'rgba(226,236,230,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return c})();
const MIST=[];
{const aD=atmoDraw;atmoDraw=function(dt){aD(dt);if(MAPID!=='avalon'||!G||!IS_PC)return;try{if(qualTier&&qualTier()==='leve')return}catch(e){}
 if(MIST.length<7)for(let i=MIST.length;i<7;i++)MIST.push({x:R()*vw,y:R()*vh,s:180+R()*220,v:4+R()*6,ph:R()*6});
 const d=Math.min(.05,dt)*(paused?0:1);X.save();X.setTransform(dpr,0,0,dpr,0,0);
 for(const m of MIST){m.x+=m.v*d;if(m.x-m.s>vw){m.x=-m.s;m.y=R()*vh}X.globalAlpha=.07+.04*Math.sin(G.t*.2+m.ph);X.drawImage(MISTC,m.x-m.s,m.y-m.s*.45,m.s*2,m.s*.9)}X.restore()}}
{const mT=mapTint;mapTint=function(){mT();if(MAPID!=='avalon')return;const v=document.getElementById('vig');if(v)v.style.background='radial-gradient(ellipse 75% 70% at 50% 52%,rgba(0,0,0,0) 58%,rgba(16,30,26,.42) 100%),linear-gradient(180deg,rgba(200,220,210,.10),rgba(200,220,210,0) 50%)'}}
// nomes reais da flora e da pesca do pântano
{const nN=natName;natName=function(r){if(MAPID==='avalon'){if(r.k==='tree'){const v=r.v%4;return v===0?'Salgueiro-chorão':v===1?'Amieiro':v===2?'Bétula-de-pântano (seca, com musgo)':'Teixo'}if(r.k==='bush')return'Amoras-silvestres';if(r.k==='fish')return'Lúcios, percas e enguias'}return nN(r)}}

// ---------- painel das Árvores Sagradas (estado, dono e Favor) ----------
{const css=document.createElement('style');css.textContent=`
#sacP{position:absolute;left:8px;bottom:8px;z-index:6;display:none;flex-direction:column;gap:4px;padding:6px 8px 7px;background:linear-gradient(180deg,rgba(242,230,198,.94),rgba(222,204,160,.94));border:1px solid #c9a24a;outline:1px solid rgba(58,36,14,.55);border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.35);font:700 11px 'Alegreya Sans',sans-serif;color:#2b1d10;max-width:260px;pointer-events:auto}
#sacP.on{display:flex}#sacP b{font:800 12px Cinzel,serif;letter-spacing:.02em}
#sacP .sr{display:flex;gap:5px;align-items:center;flex-wrap:wrap}
#sacP .sb{--c:#cfe8d6;--q:#cfe8d6;--p:0deg;width:22px;height:22px;border-radius:50%;padding:0;border:2px solid #3a2a18;cursor:pointer;background:conic-gradient(var(--q) var(--p),rgba(0,0,0,0) 0),radial-gradient(circle,var(--c) 0 52%,#5a4630 54%);font-size:11px;line-height:18px;color:#1d140a;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}
#sacP .sb.big{width:28px;height:28px;font-size:14px;line-height:24px}
#sacP .sb.dis{animation:sacPulse .6s infinite alternate}@keyframes sacPulse{to{box-shadow:0 0 0 3px #ffd34a}}
#sacP small{font:700 11px 'Alegreya Sans',sans-serif;color:#3b2a14}
body.plat-mobile #sacP{bottom:4px;left:54px;padding:3px 6px;max-width:none;flex-direction:row;align-items:center;gap:6px}body.plat-mobile #sacP b{font-size:13px;letter-spacing:0}body.plat-mobile #sacP b span{display:none}body.plat-mobile #sacP small{font-size:10px;max-width:120px;line-height:1.1}body.plat-mobile #sacP .sb{width:20px;height:20px;line-height:16px}body.plat-mobile #sacP .sb.big{width:24px;height:24px}`;document.head.appendChild(css)}
function sacPanel(){let p=document.getElementById('sacP');const L=sacList(),show=!!(G&&L&&L.length&&document.getElementById('game')&&document.getElementById('game').style.display!=='none');
 if(!show){if(p)p.classList.remove('on');return}
 if(!p){const host=document.querySelector('.mapw');if(!host)return;p=document.createElement('div');p.id='sacP';p.innerHTML='<b>🌳<span> Árvores Sagradas</span></b><div class="sr"></div><small></small>';host.appendChild(p);
  p.addEventListener('click',e=>{const b=e.target.closest('.sb');if(!b)return;const d=(sacList()||[])[+b.dataset.i];if(d){CAM.x=isoX(d.x,d.y);CAM.y=isoY(d.x,d.y)}})}
 p.classList.add('on');const row=p.querySelector('.sr');if(row.children.length!==L.length)row.innerHTML=L.map((d,i)=>'<button class="sb'+(d.big?' big':'')+'" data-i="'+i+'">'+(d.big?'🍎':'')+'</button>').join('');
 let mine=0,foe=0,neu=0,fav=0;
 L.forEach((d,i)=>{const b=row.children[i],c=sacCol(d.own)||'#cfe8d6',q=d.ct>=0?(d.own>=0?(sacCol(d.own)||'#fff'):(sacCol(d.ct)||'#fff')):c,pp=d.ct>=0?Math.round(d.cp*360):0;
  b.style.setProperty('--c',c);b.style.setProperty('--q',q);b.style.setProperty('--p',pp+'deg');b.classList.toggle('dis',d.st==='disputa');
  const who=d.own<0?'neutra':d.own===ME?'sua':'de '+teamName(d.own),stt=d.st==='disputa'?' · em disputa':d.st==='captura'?(d.own>=0?' · sendo tomada ('+Math.round(d.cp*100)+'%)':' · captura de '+teamName(d.ct)+' '+Math.round(d.cp*100)+'%'):'';
  b.title=d.nm+' — '+who+stt+' · +'+(sacRate(d)*60).toFixed(1).replace('.',',')+' Favor/min para o dono. Toque para ver no mapa.';b.setAttribute('aria-label',b.title);
  if(d.own===ME){mine++;fav+=sacRate(d)*60}else if(d.own<0)neu++;else foe++});
 const fs=fav.toFixed(1).replace('.',',');p.querySelector('small').textContent=document.body.classList.contains('plat-mobile')?'Suas '+mine+'/'+L.length+' · +'+fs+' Favor/min':'Suas '+mine+' · Inimigas '+foe+' · Neutras '+neu+' — +'+fs+' Favor/min'}
setInterval(()=>{try{sacPanel()}catch(e){}},400);
// minimapa: marca as árvores com a cor do dono
{const rM=renderMini;renderMini=function(){rM();try{if(MAPID!=='avalon')return;const L=sacList();if(!L)return;const W=mm.width,s=W/N/2*.98;MX.save();MX.setTransform(s,s/2,-s,s/2,W/2,mm.height/4);
 for(const d of L){const c=sacCol(d.own)||'#dfffe6',r=d.big?2.6:1.9;MX.fillStyle='#1a120a';MX.fillRect(d.x-r-.7,d.y-r-.7,2*r+1.4,2*r+1.4);MX.fillStyle=c;MX.fillRect(d.x-r,d.y-r,2*r,2*r);if(d.big){MX.fillStyle='#f2c84a';MX.fillRect(d.x-.8,d.y-.8,1.6,1.6)}}MX.restore()}catch(e){}}}
try{mapCards()}catch(e){}


// ================= DESEMPENHO AO CRIAR TROPAS + PERFIL AUTOMÁTICO PARA NOTEBOOKS =================
// Causa principal da trava: cada pose nova de tropa (andar, atacar, carregar recurso) era desenhada em um canvas 3× maior
// que o necessário (ex.: 480×420 px para uma unidade que aparece com ~70 px na tela). Com as novas unidades/catapultas por
// civilização, criar tropas passou a gerar dezenas desses quadros gigantes, mais as cópias reduzidas (mipmaps) e o envio
// de texturas para a placa de vídeo — pesado em notebooks com vídeo integrado. Agora os quadros saem na resolução certa,
// são preparados com antecedência em segundo plano e o perfil gráfico se ajusta ao aparelho.
function hwInfo(){let gpu='';try{const c=document.createElement('canvas'),gl=c.getContext('webgl')||c.getContext('experimental-webgl');if(gl){const e=gl.getExtension('WEBGL_debug_renderer_info');gpu=String(e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)||'');const lose=gl.getExtension('WEBGL_lose_context');if(lose)lose.loseContext()}}catch(e){}
 const cores=navigator.hardwareConcurrency||4,mem=navigator.deviceMemory||0,igpu=/intel|uhd|iris|hd graphics|radeon\(tm\) graphics|radeon graphics|vega|mali|adreno|powervr|apple gpu|swiftshader|llvmpipe|microsoft basic/i.test(gpu),dgpu=/nvidia|geforce|rtx|gtx|radeon rx|radeon pro|arc a/i.test(gpu);
 const weak=!dgpu&&(igpu||cores<=4||(mem&&mem<=4));return{gpu,cores,mem,igpu,dgpu,weak}}
const HW=hwInfo();
let QPREF='auto';try{QPREF=localStorage.getItem('edd_qual')||'auto'}catch(e){}
function qualTier(){if(QPREF==='leve')return'leve';if(QPREF==='alta')return'alta';if(IS_MOB)return'leve';return HW.weak?'leve':'alta'}
function applyTier(first){const t=qualTier();
 // escala dos quadros das tropas: 2× no PC forte, 1,6× em notebook de vídeo integrado e no celular (ainda acima da tela em qualquer zoom)
 const ps=typeof psWant==='function'?psWant(t):(t==='alta'?2:1.6);if(ps!==PSCV){PSCV=ps;if(!first){for(const k in PRO)delete PRO[k];for(const k in PRO_ANY)delete PRO_ANY[k];PF.any={};PF.queue.length=0;PF.qset.clear();if(typeof FA_C!=='undefined')for(const k in FA_C)delete FA_C[k]}}
 if(IS_PC){const cap=t==='alta'?Math.min(1.6,Math.max(1,devicePixelRatio||1)):1;if(QUAL>cap||first){QUAL=cap;try{resize()}catch(e){}}
  GFX.max=t==='alta'?2:1;if(GFX.lv>GFX.max){GFX.lv=GFX.max}
  // nível 1 (reduzido) não troca mais o visual das construções nem as nuvens: só corta partículas (evita "piscadas" e recálculos)
  GFX.vis=t==='alta'?[0,1,1]:[0,0,0];GFX.ambient=t==='alta'?[0,0,1]:[0,0,0];GFX.parts=t==='alta'?[110,190,260]:[70,120,120];GFX.fx=t==='alta'?[60,95,120]:[40,60,60];GFX.blur=t==='alta'?[0,6,10]:[0,0,0];GFX.spark=t==='alta'?[2,1,1]:[3,2,2];gfxApply()}
 const b=document.getElementById('bQual');if(b)b.textContent='⚙ '+({auto:'Auto',leve:'Leve',alta:'Alta'})[QPREF]+(QPREF==='auto'?' ('+(t==='alta'?'alta':'leve')+')':'')}
applyTier(true);
// teto de resolução respeitado também quando o ajuste automático de FPS tenta subir a qualidade
{const pwQ=perfWatch;perfWatch=function(){pwQ();const t=qualTier();if(IS_PC&&t==='leve'&&QUAL>1){QUAL=1;try{resize()}catch(e){}}}}
// botão de qualidade na barra superior (Auto → Leve → Alta), salvo no navegador
let QBTN=null;function qualBtn(){if(IS_MOB)return;const top=document.getElementById('top');if(!top)return;if(QBTN&&QBTN.parentElement===top)return;if(QBTN){const snd0=document.getElementById('bSnd');if(snd0&&snd0.parentElement===top)top.insertBefore(QBTN,snd0);else top.appendChild(QBTN);return}const b=document.createElement('button');QBTN=b;b.id='bQual';b.className='tbtn';b.title='Qualidade gráfica: Auto detecta o seu aparelho; Leve para notebooks com vídeo integrado; Alta para placas de vídeo dedicadas';
 const snd=document.getElementById('bSnd');if(snd)top.insertBefore(b,snd);else top.appendChild(b);
 b.onclick=()=>{QPREF=QPREF==='auto'?'leve':QPREF==='leve'?'alta':'auto';try{localStorage.setItem('edd_qual',QPREF)}catch(e){}applyTier(false);msg('Qualidade gráfica: '+b.textContent.replace('⚙ ','')+'.','g')};applyTier(false)}
qualBtn();
{const rtQ=renderTop;renderTop=function(){rtQ();try{qualBtn()}catch(e){}}}
// quadros das tropas do próprio povo preparados aos poucos logo no início da partida (sem travar: entram na fila gradual de 6 ms por quadro)
function warmOwnFrames(){if(!G||!G.P[ME])return;const civ=G.P[ME].civ,tc=TEAMC[ME],types=['vil','scout','inf','arc','cav','hero','elite','siege','cat','fboat','priest'];if(UNIQ&&UNIQ[civ])types.push(UNIQ[civ]);
 const keys=[];for(const t of types){if(UT[t]&&UT[t].civ&&UT[t].civ!==civ)continue;const pk=PRO_DEF[t+'_'+civ]?t+'_'+civ:PRO_DEF[t]?t:null;if(!pk)continue;for(const f of['i','w0','w1','w2','w3','a0','a1'])keys.push([pk,f,tc,''])}
 for(const k of keys){const key=k[0]+k[1]+k[2]+k[3];if(PRO[key]||PF.qset.has(key))continue;PF.qset.add(key);PF.queue.push(k)}}
{const sgW=startGame;startGame=function(...a){const r=sgW(...a);try{applyTier(false);setTimeout(warmOwnFrames,1500)}catch(e){}return r}}
// o processamento da fila gradual só acontece quando sobra tempo no quadro (não compete com quadros já lentos)
{const pfW=pfWarm;pfWarm=function(){if(GFX.ft>24&&PF.queue.length<40)return;return pfW()}}
window.__hw=HW;window.__tier=qualTier;

// ================= SIMULAÇÃO LEVE COM MUITAS TROPAS: separação sem alocação, raio em cache e fauna escalonada =================
// Causa medida: com centenas de unidades, a "separação" (empurrão suave entre tropas) criava uma lista nova de vizinhos para
// CADA unidade em CADA passo (centenas de arrays por passo, ~30% do tempo da simulação), e os animais do mapa inteiro faziam
// varreduras de vizinhança em raios grandes mesmo longe de qualquer tropa (~20%). Cada tropa nova aumentava os dois custos.
// raio físico guardado na unidade (recalculado só se o tipo mudar)
function radU(u){if(u._rt!==u.type){u._rt=u.type;const t=UT[u.type]||{};u._r=clamp((t.r||.3)*Math.min(1.5,t.sc||1),.18,.78)}return u._r}
radOf=radU;
let SEP_TICK=0;
separation=function(dt){const k=Math.min(dt,.05);SEP_TICK++;
 for(const u of G.units){if(u.dead||u.hidden)continue;
  if(!isFinite(u.x)||!isFinite(u.y)){u.x=u.lgx||N/2;u.y=u.lgy||N/2;u.path=null;u.goal=null}
  kbTick(u,k);if(u.cls!=='boat')bldPush(u);
  if(!walkable(u,u.x,u.y)&&!(u.cls!=='boat'&&G.bldAt[(u.y|0)*N+(u.x|0)])){const q=u.cls==='boat'?waterNear(u.x,u.y,4):landNear(u.x,u.y,4);if(q){u.x=q.x+.5;u.y=q.y+.5;u.path=null;if(u.goal)u.needPath=true}}
  // tropas paradas e já acomodadas checam vizinhos 1 passo a cada 3 (quem anda, luta ou foi empurrado checa sempre)
  const settled=!u.goal&&!u.kb&&!u.svx&&!u.svy&&u.st!=='attack';if(settled&&((SEP_TICK+u.id)%3)!==0){u.lgx=u.x;u.lgy=u.y;continue}
  const r=radU(u),boat=u.cls==='boat';let px=0,py=0,n=0;
  const x0=Math.max(0,Math.floor(u.x-1.6)),x1=Math.min(N-1,Math.floor(u.x+1.6)),y0=Math.max(0,Math.floor(u.y-1.6)),y1=Math.min(N-1,Math.floor(u.y+1.6));
  for(let yy=y0;yy<=y1;yy++){const row=yy*N;for(let xx=x0;xx<=x1;xx++){const c=GRID[row+xx];if(!c||!c.length)continue;
   for(let j=0;j<c.length;j++){const o=c[j];if(o===u||o.dead||o.hidden)continue;if((o.cls==='boat')!==boat)continue;let dx=u.x-o.x,dy=u.y-o.y;const d2=dx*dx+dy*dy;if(d2>2.56)continue;
    const m=r+radU(o);let d=Math.sqrt(d2);if(d>=m)continue;const f=(m-d)/m;
    if(d<1e-4){const a=((u.id*928371+o.id*12547)%628)/100;dx=Math.cos(a);dy=Math.sin(a)}else{dx/=d;dy/=d}if(f<.04)continue;
    const w=o.goal&&!u.goal?1.3:u.goal&&!o.goal?.7:1;px+=dx*f*w;py+=dy*f*w;n++}}}
  u.svx=(u.svx||0)*.55+px*.45;u.svy=(u.svy||0)*.55+py*.45;if(!n&&Math.abs(u.svx)+Math.abs(u.svy)<.01){u.svx=u.svy=0}
  if(u.svx||u.svy){const wk=u.working?.3:1;let mx=u.svx*k*2.4*wk,my=u.svy*k*2.4*wk;const l=Math.hypot(mx,my),cap=.35*r;if(l>cap){mx*=cap/l;my*=cap/l}
   const nx=u.x+mx,ny=u.y+my;if(walkable(u,nx,ny)){u.x=nx;u.y=ny}else if(walkable(u,nx,u.y))u.x=nx;else if(walkable(u,u.x,ny))u.y=ny}
  u.lgx=u.x;u.lgy=u.y}};
// fauna: animais longe de qualquer tropa/construção e fora da vista do jogador pensam 1 vez a cada 4 passos (com o tempo acumulado)
const AOCC={t:-1,S:8,cells:null,w:0};
function aOccRebuild(){const S=AOCC.S,w=Math.ceil(N/S);if(!AOCC.cells||AOCC.w!==w){AOCC.cells=new Uint8Array(w*w);AOCC.w=w}else AOCC.cells.fill(0);const C=AOCC.cells;
 const mark=(x,y)=>{const cx=(x/S)|0,cy=(y/S)|0;for(let j=cy-1;j<=cy+1;j++)for(let i=cx-1;i<=cx+1;i++)if(i>=0&&j>=0&&i<w&&j<w)C[j*w+i]=1};
 for(const u of G.units){if(u.dead||u.cls==='animal')continue;mark(u.x,u.y)}for(const b of G.blds){if(!b.dead)mark(b.x,b.y)}AOCC.t=G.t}
function animalNear(u){if(G.t-AOCC.t>.5||AOCC.t>G.t)aOccRebuild();const S=AOCC.S,w=AOCC.w,cx=clamp((u.x/S)|0,0,w-1),cy=clamp((u.y/S)|0,0,w-1);return AOCC.cells[cy*w+cx]===1}
{const animalTickS=animalTick;animalTick=function(u,dt){if(u.ast==='flee'||u.tgt||u.kb||(G.vis&&G.vis[clamp(u.y|0,0,N-1)*N+clamp(u.x|0,0,N-1)])||animalNear(u)){if(u._adt){dt+=u._adt;u._adt=0}return animalTickS(u,Math.min(dt,.25))}
 u._adt=(u._adt||0)+dt;if(((u._an=(u._an||0)+1)&3)!==0)return;const d=Math.min(u._adt,.25);u._adt=0;return animalTickS(u,d)}}
{const sgS=startGame;startGame=function(...a){AOCC.t=-1;AOCC.cells=null;SEP_TICK=0;return sgS(...a)}}
// overlays de prioridade baixa: leitura dos sacerdotes só percorre a lista de sacerdotes (atualizada a cada 0,5 s), não todas as unidades
let PRL={t:-1,L:[]};
{const dpr0=drawPriestReadout;drawPriestReadout=function(){if(G.t-PRL.t>.5||PRL.t>G.t){PRL.t=G.t;PRL.L=G.units.filter(u=>u.type==='priest'&&!u.dead)}const all=G.units;G.units=PRL.L;try{dpr0()}finally{G.units=all}}}
// pátios e tufos das construções: 4 variações compartilhadas por tamanho/povo/terreno (antes, uma imagem grande por construção)
{const patioO=patioSpr,fringeO=fringeSpr,PIDX=new Map();let PN=900000;
 const tone=b=>{const t=tileAt(b.x,b.y);return t===5||t===3?'s':t===7||t===6?'r':t===8?'w':'g'};
 const fake=(b,k)=>{let id=PIDX.get(k);if(id===undefined){id=PN++;PIDX.set(k,id)}return{id,s:b.s,team:b.team,done:b.done,x:b.x,y:b.y,type:b.type,tx:b.tx,ty:b.ty}};
 patioSpr=function(b){const civ=G.P[b.team]?G.P[b.team].civ:'greg';return patioO(fake(b,'p|'+b.s+'|'+civ+'|'+tone(b)+'|'+(b.done?1:0)+'|'+(b.id&3)))};
 fringeSpr=function(b){return fringeO(fake(b,'f|'+b.s+'|'+tone(b)+'|'+(b.id&3)))};
 const sgP=startGame;startGame=function(...a){PIDX.clear();PN=900000;return sgP(...a)}}

// ================= NÉVOA DE GUERRA INCREMENTAL (só as células que mudaram) =================
// Antes: a cada atualização (4× por segundo com tropas andando) a névoa inteira do mapa era recalculada e desfocada,
// reenviada por completo, e o minimapa era refeito lendo pixels da placa de vídeo (getImageData), o que obriga o
// navegador a esperar a GPU — um microengasgo a cada vez que terreno novo aparecia. Agora só o retângulo alterado
// é recalculado e enviado, o minimapa é atualizado em memória sem ler a GPU e a névoa projetada na tela só é
// redesenhada quando a câmera ou a névoa mudam.
const FOGX={vis:null,ver:0,passes:2,mmBase:null,mmSrc:null,mmImg:null,TA:new Float32Array(N*N),TB:new Float32Array(N*N),lowKey:''};
function fogPasses(){return(IS_MOB||(typeof qualTier==='function'&&qualTier()==='leve'))?1:2}
function fogProfile(){const leve=IS_MOB||(typeof qualTier==='function'&&qualTier()==='leve');PERF2.fogEvery=IS_MOB?.4:leve?.34:.25;FOGX.passes=fogPasses()}
fogProfile();
// valor bruto de cada célula: 0 = à vista, 132 = explorada, 255 = desconhecida
function fogRaw(i){const v=G.vis[i];return v===2?0:G.exp[i]?132:255}
function fogRegion(ax0,ay0,ax1,ay1){const P=FOGX.passes,bx0=Math.max(0,ax0-P-1),by0=Math.max(0,ay0-P-1),bx1=Math.min(N-1,ax1+P+1),by1=Math.min(N-1,ay1+P+1),w=bx1-bx0+1,h=by1-by0+1,A=FOGX.TA,T=FOGX.TB;
 for(let y=0;y<h;y++){const r=(by0+y)*N,o=y*w;for(let x=0;x<w;x++)A[o+x]=fogRaw(r+bx0+x)}
 for(let p=0;p<P;p++){for(let y=0;y<h;y++){const o=y*w;for(let x=0;x<w;x++){const i=o+x,gx=bx0+x;T[i]=gx===0||x===0?(A[i]+A[i+1])/2:gx===N-1||x===w-1?(A[i-1]+A[i])/2:(A[i-1]+A[i]+A[i+1])/3}}
  for(let y=0;y<h;y++){const o=y*w,gy=by0+y;for(let x=0;x<w;x++){const i=o+x;A[i]=gy===0||y===0?(T[i]+T[i+w])/2:gy===N-1||y===h-1?(T[i-w]+T[i])/2:(T[i-w]+T[i]+T[i+w])/3}}}
 const d=FOGD.data,v=G.vis;for(let y=ay0;y<=ay1;y++){for(let x=ax0;x<=ax1;x++){const gi=y*N+x,li=(y-by0)*w+(x-bx0),val=A[li];FOGA[gi]=val;const j=gi*4;d[j]=10;d[j+1]=8;d[j+2]=14;d[j+3]=v[gi]===2?Math.min(val,70):val}}
 FOG.getContext('2d').putImageData(FOGD,0,0,ax0,ay0,ax1-ax0+1,ay1-ay0+1);mmPatch(ax0,ay0,ax1,ay1);FOGX.ver++}
// minimapa: cores do terreno lidas uma única vez; depois só a área alterada é escrita
function mmEnsure(){if(typeof MMEX==='undefined'||!MMEX||!MMBG2)return false;if(FOGX.mmSrc!==MMBG2||!FOGX.mmBase){const c=document.createElement('canvas');c.width=N;c.height=N;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(MMBG2,0,0);FOGX.mmBase=x.getImageData(0,0,N,N).data.slice();FOGX.mmSrc=MMBG2;FOGX.mmImg=new ImageData(N,N);mmPatch(0,0,N-1,N-1,true)}return true}
function mmPatch(x0,y0,x1,y1,inner){if(!inner&&!mmEnsure())return;if(!FOGX.mmBase)return;const B=FOGX.mmBase,D=FOGX.mmImg.data,v=G.vis,E=G.exp;
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*N+x,j=i*4;if(!E[i]){D[j+3]=0;continue}const dim=v[i]!==2;D[j]=dim?B[j]*.62:B[j];D[j+1]=dim?B[j+1]*.62:B[j+1];D[j+2]=dim?B[j+2]*.66:B[j+2];D[j+3]=B[j+3]}
 MMEX.getContext('2d').putImageData(FOGX.mmImg,0,0,x0,y0,x1-x0+1,y1-y0+1)}
{const rmF=renderMini;renderMini=function(){if(G&&typeof MMEX!=='undefined'&&MMEX&&FOGX.mmSrc===MMBG2&&FOGX.mmBase)MMEXT=G.t;const r=rmF();try{if(G&&(FOGX.mmSrc!==MMBG2||!FOGX.mmBase))mmEnsure()}catch(e){}return r}}
updateFog=function(force){if(!G)return;const sig=fogSig();if(!force&&sig===FOGSIG&&FOG)return;FOGSIG=sig;const v=G.vis,E=G.exp;
 for(let i=0;i<v.length;i++)if(v[i]===2)v[i]=1;
 const mark=(x,y,r)=>{const r2=r*r,y0=Math.max(0,Math.floor(y-r)),y1=Math.min(N-1,Math.ceil(y+r)),x0=Math.max(0,Math.floor(x-r)),x1=Math.min(N-1,Math.ceil(x+r));for(let yy=y0;yy<=y1;yy++){const dy=(yy+.5-y)**2,row=yy*N;for(let xx=x0;xx<=x1;xx++){if((xx+.5-x)**2+dy<=r2){v[row+xx]=2;E[row+xx]=1}}}};
 for(const u of G.units)if(u.team===ME&&!u.dead&&!u.hidden)mark(u.x,u.y,sightOf(u));
 for(const b of G.blds)if(b.team===ME)mark(b.x,b.y,BT[b.type].sight+b.s/2);
 if(G.reveal&&G.reveal.t>G.t)mark(G.reveal.x,G.reveal.y,12);
 if(G.over)for(let i=0;i<v.length;i++){v[i]=2;E[i]=1}
 let full=!!force;
 if(!FOG){FOG=document.createElement('canvas');FOG.width=N;FOG.height=N;FOGD=FOG.getContext('2d').createImageData(N,N);full=true}
 if(!FOGA||FOGA.length!==N*N){FOGA=new Float32Array(N*N);full=true}
 if(!FOGX.vis||FOGX.vis.length!==N*N){FOGX.vis=new Uint8Array(N*N);full=true}
 if(FOGX.passes!==fogPasses()){FOGX.passes=fogPasses();full=true}
 // retângulo das células que mudaram de estado (à vista ↔ explorada/desconhecida)
 const S=FOGX.vis;let x0=N,y0=N,x1=-1,y1=-1;
 for(let y=0;y<N;y++){const r=y*N;for(let x=0;x<N;x++){const i=r+x,s=v[i]===2?1:E[i]?2:0;if(s!==S[i]){S[i]=s;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}}
 if(full){x0=0;y0=0;x1=N-1;y1=N-1}
 if(x1<0)return;
 const P=FOGX.passes;fogRegion(Math.max(0,x0-P),Math.max(0,y0-P),Math.min(N-1,x1+P),Math.min(N-1,y1+P))};
// névoa projetada na tela: refeita só quando a câmera, o tamanho do canvas ou a névoa mudam
drawFogLow=function(z,ox,oy){const q=IS_MOB?5:4,w=Math.ceil(cv.width/q),hh=Math.ceil(cv.height/q);let fresh=false;if(!FOGL||FOGL.width!==w||FOGL.height!==hh){FOGL=document.createElement('canvas');FOGL.width=w;FOGL.height=hh;fresh=true}
 const key=w+'|'+hh+'|'+z.toFixed(4)+'|'+Math.round(ox)+'|'+Math.round(oy)+'|'+FOGX.ver;
 if(fresh||key!==FOGX.lowKey){FOGX.lowKey=key;const g=FOGL.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,hh);g.imageSmoothingEnabled=true;g.setTransform(z*TW/2/q,z*TH/2/q,-z*TW/2/q,z*TH/2/q,ox/q,oy/q);if(FOG)g.drawImage(FOG,0,0);g.setTransform(1,0,0,1,0,0);g.drawImage(vignette(),0,0,w,hh)}
 X.setTransform(1,0,0,1,0,0);X.imageSmoothingEnabled=true;X.drawImage(FOGL,0,0,w*q,hh*q);X.setTransform(z,0,0,z,ox,oy)};
{const sgF=startGame;startGame=function(...a){FOGX.vis=null;FOGX.mmBase=null;FOGX.mmSrc=null;FOGX.lowKey='';fogProfile();return sgF(...a)}}
// o botão ⚙ também ajusta a névoa (Leve = 1 passada de suavização e atualização um pouco mais espaçada)
if(typeof applyTier==='function'){const atF=applyTier;applyTier=function(first){atF(first);try{fogProfile();if(G&&!first){FOGX.lowKey='';updateFog(true)}}catch(e){}}}
window.__fogx=FOGX;

// ================= ERRO "toLowerCase" EM undefined E LAÇO PRINCIPAL À PROVA DE FALHAS =================
// Causa: o painel de um animal selecionado descreve o que ele faz; quando um predador (urso, lobo...) caçava uma tropa,
// o texto usava UT[tipo].n.toLowerCase(). As unidades das civilizações não têm "n" (o nome vem de CIVS[civ].un, por povo),
// então o valor era undefined e a exceção estourava dentro do laço do jogo, a cada 0,25 s, interrompendo o próximo quadro.
// minúsculas sem risco: aceita undefined/null/números
function lc(s){return String(s==null?'':s).toLowerCase()}
// nome de qualquer unidade (de povo, mítica ou animal), sempre com texto válido
function unitNameSafe(u){if(!u)return'';try{const n=u.team!=null&&typeof uname==='function'?uname(u.team,u.type):null;if(n)return n}catch(e){}const t=UT[u.type];return(t&&t.n)||u.type||''}
// painel e atualizações leves protegidos: um erro pontual vira aviso no console e o painel é refeito no próximo ciclo
{const rplS=refreshPanelLight;refreshPanelLight=function(){try{return rplS()}catch(e){loopFault('painel',e);try{renderPanel()}catch(_){}}}}
{const rmS=renderMini;renderMini=function(){try{return rmS()}catch(e){loopFault('minimapa',e);try{MX.setTransform(1,0,0,1,0,0)}catch(_){}}}}
{const rtS=renderTop;renderTop=function(){try{return rtS()}catch(e){loopFault('barra superior',e)}}}
// o laço principal sempre agenda o próximo quadro, mesmo se algo falhar no meio (o jogo não congela mais)
{const loopCore=loop;loop=function(now){let ok=false;try{loopCore(now);ok=true}catch(e){loopFault('quadro',e);try{X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';X.setLineDash([])}catch(_){}}if(!ok)requestAnimationFrame(loop)}}

// ================= MULTIPLAYER SEGURO, SESSÕES LIMPAS E PLACAR CORRETO =================
// modo de desenvolvimento explícito: ?dev=1 na URL ou localStorage edd_dev=1 (só então os ganchos de teste existem)
function isDev(){try{return /[?&]dev=1(&|$)/.test(location.search)||localStorage.getItem('edd_dev')==='1'}catch(e){return false}}
// ---------- 1) lado do jogador sempre correto entre partidas ----------
// guestInit() põe ME=1; nada voltava para 0. Agora: toda partida que não seja a do convidado começa com ME=0,
// e qualquer partida iniciada fora do fluxo online encerra a sessão anterior antes de começar.
{const gI=guestInit;guestInit=function(m){NET.ginit=true;try{$('#endScr').classList.remove('on');return gI(m)}finally{NET.ginit=false}}}
{const hS=hostStart;hostStart=function(){NET.hstart=true;try{$('#endScr').classList.remove('on');return hS()}finally{NET.hstart=false}}}
if(window.__netTest)window.__netTest.hostStart=()=>hostStart();
{const sgM=startGame;startGame=function(...a){if(!NET.ginit){if(!NET.hstart&&NET.role)netReset();ME=0}return sgM(...a)}}
{const gmM=goMenu;goMenu=function(...a){const r=gmM(...a);if(!NET.role||!NET.started)ME=0;return r}}
// ---------- 2) limpeza completa da sessão ----------
const NKN={B:new Map(),R:new Map(),reset(){this.B.clear();this.R.clear()}};
{const nrM=netReset;netReset=function(){nrM();Object.assign(NET,{fxT:0,atkT:0,rlT:0,crOpen:false,bad:0,keyT:0,snapT:0,hostT:0,applying:false,lastRx:0,rmPend:null,iceFail:false,ginit:false,hstart:false});NFOG.g=null;NFOG.t=-9;NKN.reset();ME=0;try{const b=document.getElementById('bAgain');if(b)b.disabled=false}catch(e){}}}
// ---------- 3) placar final: jogador local contra TODOS os adversários hostis (sem contar a si mesmo) ----------
function foesAgg(){const foes=G.P.filter(q=>q&&q.id!==undefined&&q.civ&&q.id!==ME&&hostile(ME,q.id));if(foes.length<=1)return foes[0]||G.P.find(q=>q&&q.civ&&q.id!==ME);
 const sum=k=>foes.reduce((s,q)=>s+(q[k]||0),0),ss=k=>foes.reduce((s,q)=>s+((q.stat&&q.stat[k])||0),0);
 return{civ:foes[0].civ,lbl:foes.map(q=>CIVS[q.civ].n).join(' + '),age:Math.max(...foes.map(q=>q.age||1)),gods:foes.flatMap(q=>q.gods||[]),kills:sum('kills'),lost:sum('lost'),wl:Math.max(...foes.map(q=>q.wl||0)),stat:{f:ss('f'),p:ss('p'),i:ss('i'),w:ss('w'),g:ss('g')}}}
// ---------- 4) névoa de guerra real no 1x1: o anfitrião só envia ao convidado o que ele pode conhecer ----------
// unidades inimigas: só enquanto visíveis (ao sair da visão, somem do convidado); construções inimigas: atualizadas só quando
// visíveis e mantidas como "última vista" quando saem da visão (some apenas quando o convidado vê o lugar vazio);
// recursos: só os explorados, com quantidade atualizada apenas quando visíveis; recursos do anfitrião ficam ocultos.
const gIdx=(x,y)=>clamp(y|0,0,N-1)*N+clamp(x|0,0,N-1);
const gVis=(x,y)=>NFOG.vis[gIdx(x,y)]===2,gExp=(x,y)=>NFOG.exp[gIdx(x,y)]===1;
function gSeesU(u){return u.team===1||(!u.hidden&&gVis(u.x,u.y))}
function gSeesB(b){if(b.team===1)return true;const s=b.s||1;for(let y=b.ty;y<b.ty+s;y++)for(let x=b.tx;x<b.tx+s;x++)if(gVis(x+.5,y+.5))return true;return false}
function redactP(p){const o=plState(p);if(!o)return o;for(const k of['f','w','g','p','i','fav','wor','pop','cap','kills','lost'])o[k]=0;o.ageRes=null;o.techs=[];o.acd={};o.buffs={};o.pas={};o.stat={f:0,w:0,g:0,p:0,i:0};o.powers=[];o.plan=null;return o}
function guestSumOf(nU,nB,nR,Psent){let s=nU*7+nB*13+nR;for(let i=0;i<G.P.length;i++){const p=G.P[i];if(!p||p.id===undefined)continue;const q=Psent[i]||p;s+=Math.round((q.f||0)+(q.w||0)+(q.g||0)+(q.p||0)+(q.i||0))}return s}
hostFull=function(){NET.sent.clear();NET.sentB.clear();NET.sentR.clear();NKN.reset();NFOG.g=null;guestFogTick();const M=G.map;
 const U=G.units.filter(u=>!u.dead&&gSeesU(u)).map(uArr);
 const B=[];for(const b of G.blds){if(b.dead||!gSeesB(b))continue;const a=bArr(b);B.push(a);if(b.team!==1)NKN.B.set(b.id,{x:b.x,y:b.y,a})}
 const R=[];for(const r of G.res){if(!gExp(r.x,r.y))continue;const a=rArr(r);R.push(a);NKN.R.set(r.id,{x:r.x,y:r.y})}
 const P=[redactP(G.P[0]),plState(G.P[1])];
 return{v:NET.ver,seed:G.seed,map:MAPID,rot:G.rot||0,diff:G.diff,tile:Array.from(M.tile),bases:[G.bases[1],G.bases[1]],deco:G.deco,P,civ:[G.P[0].civ,G.P[1].civ],gt:G.t,U,B,R,sum:guestSumOf(U.length,B.length,R.length,P)}};
hostSnap=function(full){guestFogTick();const P=[redactP(G.P[0]),plState(G.P[1])];const sP=JSON.stringify(P),sameP=!full&&sP===NET.lastP;NET.lastP=sP;const out={t:'SNAP',gt:Math.round(G.t*100)/100,P:sameP?null:P,full:full?1:0};const U=[],B=[],R=[];
 const liveU=new Set(),liveB=new Set(),liveR=new Set();
 const M=[];for(const u of G.units){if(u.dead||!gSeesU(u))continue;liveU.add(u.id);const a=uArr(u),s=a.join('|');const o=NET.sent.get(u.id);if(full||o!==s){const q=a.slice(5);q[4]=Math.round(q[4]*2)/2;q[7]=q[7]/3|0;const rk=a[0]+'|'+a[1]+'|'+a[2]+'|'+q.join('|');if(!full&&o!==undefined&&NET.sentK&&NET.sentK.get(u.id)===rk)M.push(a[0],Math.round(a[3]*10),Math.round(a[4]*10));else U.push(a);NET.sent.set(u.id,s);if(NET.sentK)NET.sentK.set(u.id,rk)}}
 const aliveB=new Map();for(const b of G.blds)if(!b.dead)aliveB.set(b.id,b);
 for(const b of aliveB.values()){if(gSeesB(b)){liveB.add(b.id);const a=bArr(b),s=JSON.stringify(a);if(b.team!==1)NKN.B.set(b.id,{x:b.x,y:b.y,a});if(full||NET.sentB.get(b.id)!==s){B.push(a);NET.sentB.set(b.id,s)}}
  else if(NKN.B.has(b.id)){liveB.add(b.id);if(full)B.push(NKN.B.get(b.id).a)}}
 for(const[id,k]of NKN.B)if(!aliveB.has(id)){if(gVis(k.x,k.y)){NKN.B.delete(id)}else{liveB.add(id);if(full)B.push(k.a)}}
 const aliveR=new Map();for(const r of G.res)aliveR.set(r.id,r);
 for(const r of aliveR.values()){if(!gExp(r.x,r.y)&&!NKN.R.has(r.id))continue;liveR.add(r.id);NKN.R.set(r.id,{x:r.x,y:r.y});if(!gVis(r.x,r.y)&&NET.sentR.has(r.id))continue;const s=r.amt|0;if(NET.sentR.get(r.id)!==s){R.push(rArr(r));NET.sentR.set(r.id,s)}}
 for(const[id,k]of NKN.R)if(!aliveR.has(id)){if(gVis(k.x,k.y))NKN.R.delete(id);else liveR.add(id)}
 const Ud=[],Bd=[],Rd=[];for(const id of NET.sent.keys())if(!liveU.has(id)){Ud.push(id);NET.sent.delete(id)}for(const id of NET.sentB.keys())if(!liveB.has(id)){Bd.push(id);NET.sentB.delete(id);NKN.B.delete(id)}for(const id of NET.sentR.keys())if(!liveR.has(id)){Rd.push(id);NET.sentR.delete(id);NKN.R.delete(id)}
 out.U=U;out.M=M;out.B=B;out.R=R;out.Ud=Ud;out.Bd=Bd;out.Rd=Rd;
 out.J=G.proj.filter(p=>p.team===1||gVis(p.x,p.y)).map(primObj);out.F=G.fx.filter(f=>(f.t||0)>NET.fxT&&(f.x===undefined||f.team===1||gVis(f.x,f.y))).map(primObj);NET.fxT=G.t;
 out.W=G.wonder&&!G.wonder.b.dead?{team:G.wonder.team,t:G.wonder.t,b:G.wonder.b.id}:null;if(full)out.sum=guestSumOf(liveU.size,liveB.size,liveR.size,P);netSend(out)};
// estatísticas completas só no fim (para o placar), nunca durante a partida
{const fgS=finishGame;finishGame=function(win,how){if(netHost()&&G&&!G.over)netSend({t:'STATS',P:[plState(G.P[0]),plState(G.P[1])]});return fgS(win,how)}}
// ---------- 5) revanche coordenada (ninguém recomeça sozinho; o anfitrião inicia com as mesmas configurações) ----------
function rmUi(state){const row=document.querySelector('#endBox .row');if(!row||!G||!G.net)return;let note=document.getElementById('rmNote');if(!note){note=document.createElement('p');note.id='rmNote';note.style.cssText='text-align:center;font-weight:700;margin:8px 0 0';row.parentElement.insertBefore(note,row)}
 const bA=document.getElementById('bAgain');if(!bA)return;bA.disabled=false;
 if(state==='me'){note.textContent='Pedido de revanche enviado. Aguardando o oponente aceitar…';bA.textContent='⏳ Aguardando…';bA.disabled=true}
 else if(state==='them'){note.textContent='⚔ O oponente quer uma revanche com as mesmas civilizações e o mesmo mapa.';bA.textContent='✅ Aceitar revanche';let no=document.getElementById('bNoRm');if(!no){no=document.createElement('button');no.id='bNoRm';no.className='go alt';no.textContent='✖ Recusar';no.onclick=()=>{netSend({t:'RM_NO'});NET.rmPend=null;rmUi('none')};row.appendChild(no)}}
 else if(state==='starting'){note.textContent='Revanche aceita. Iniciando…';bA.disabled=true}
 else if(state==='lost'){note.textContent='A conexão com o oponente foi perdida. Volte ao menu para criar uma nova sala.';bA.disabled=true}
 else{note.textContent='';bA.textContent='🔁 Pedir revanche';const no=document.getElementById('bNoRm');if(no)no.remove()}}
function rmStart(){NET.rmPend=null;rmUi('starting');if(netHost())setTimeout(()=>{if(NET.transport&&!NET.lost)hostStart()},400)}
{const egR=endGame;endGame=function(win,how){egR(win,how);if(!G||!G.net||!NET.role)return;const bA=document.getElementById('bAgain'),bM=document.getElementById('bMenu');
 if(bA){bA.textContent='🔁 Pedir revanche';bA.onclick=()=>{if(NET.lost||!NET.transport){rmUi('lost');return}if(NET.rmPend==='them'){netSend({t:'RM_OK'});rmStart();return}NET.rmPend='me';netSend({t:'RM_REQ'});rmUi('me')}}
 if(bM)bM.onclick=()=>{try{if(NET.transport&&!NET.lost)netSend({t:'BYE',why:'O oponente voltou ao menu.'})}catch(e){}setTimeout(()=>{netReset();$('#endScr').classList.remove('on');goMenu()},120)};
 if(NET.lost||!NET.transport)rmUi('lost');else if(NET.rmPend==='them')rmUi('them');else rmUi('none')}}
// novas mensagens
{const onM=onNetMsg;onNetMsg=function(m){if(m&&typeof m==='object'){NET.lastRx=performance.now();
  if(m.t==='STATS'){if(netGuest()&&G&&Array.isArray(m.P))try{applyPlayers(m.P)}catch(e){}return}
  if(m.t==='RM_REQ'){if(!G||!G.over)return;if(NET.rmPend==='me'){if(netHost())rmStart();else{netSend({t:'RM_OK'});rmStart()}return}NET.rmPend='them';rmUi('them');SFX.play('ok');return}
  if(m.t==='RM_OK'){if(NET.rmPend==='me'||netHost())rmStart();return}
  if(m.t==='RM_NO'){NET.rmPend=null;rmUi('none');const n=document.getElementById('rmNote');if(n)n.textContent='O oponente recusou a revanche.';return}
  if(m.t==='BYE'&&G&&NET.role&&(NET.started||G.over)){msg('🌐 '+String(m.why||'O oponente saiu.').slice(0,120),'b');rmUi('lost');NET.lost=true;return}}
 return onM(m)}}
// a perda de conexão na tela final também desativa a revanche
{const nlR=netLost;netLost=function(why){const r=nlR(why);if(G&&G.over)rmUi('lost');return r}}
// ---------- 6) conexão: TURN configurável (sem credenciais no código) e mensagens claras ----------
// ordem: window.EDD_TURN (definido por quem hospeda o arquivo) + o que o jogador salvar em "Rede avançada"
function turnList(){let L=[];try{const s=localStorage.getItem('edd_turn');if(s){const v=JSON.parse(s);if(Array.isArray(v))L=v}}catch(e){}if(Array.isArray(window.EDD_TURN))L=L.concat(window.EDD_TURN);
 return L.filter(t=>t&&typeof t.urls==='string'&&/^turns?:/i.test(t.urls)).map(t=>({urls:t.urls.trim(),username:String(t.username||''),credential:String(t.credential||'')}))}
function applyTurn(){const base=PEER_OPTS.config.iceServers.filter(s=>!/^turns?:/i.test(String(s.urls)));PEER_OPTS.config.iceServers=base.concat(turnList())}
{const hR=hostRoom;hostRoom=function(...a){applyTurn();return hR(...a)}}
{const jR=joinRoom;joinRoom=function(...a){applyTurn();NET.iceFail=false;return jR(...a)}}
function netHelpText(){return turnList().length?'Há um servidor TURN configurado; se mesmo assim falhar, confira os dados dele em "Rede avançada".':'Sem servidor TURN, a conexão direta pode falhar em 4G, redes de operadora (CGNAT) ou redes corporativas. Uma das duas pessoas pode tentar outra rede (por exemplo, Wi-Fi de casa) ou configurar um TURN em "Rede avançada".'}
{const oL=openLobby;openLobby=function(...a){const r=oL(...a);try{const s=document.getElementById('netScr');if(s&&!document.getElementById('nTurn')){const box=s.querySelector('.box')||s;const d=document.createElement('details');d.id='nTurn';d.style.cssText='margin-top:10px;font-size:13px';
  const cur=turnList()[0]||{urls:'',username:'',credential:''};
  d.innerHTML='<summary style="cursor:pointer;font-weight:800">⚙ Rede avançada (TURN)</summary><p style="margin:6px 0">A conexão é direta entre os dois navegadores (STUN). Em algumas redes ela não fecha; um servidor TURN retransmite os dados. Use um serviço seu ou contratado — o jogo não traz credenciais.</p>'+
   '<input id="tU" placeholder="turn:servidor:3478" style="width:100%;margin:3px 0;padding:6px;text-transform:none;letter-spacing:normal;font-size:14px" value="'+escT(cur.urls)+'"><input id="tN" placeholder="usuário" style="width:100%;margin:3px 0;padding:6px;text-transform:none;letter-spacing:normal;font-size:14px" value="'+escT(cur.username)+'"><input id="tP" placeholder="senha" type="password" style="width:100%;margin:3px 0;padding:6px;text-transform:none;letter-spacing:normal;font-size:14px" value="'+escT(cur.credential)+'">'+
   '<div style="display:flex;gap:6px;margin-top:4px"><button class="go" id="tSave" style="flex:1">Salvar</button><button class="go alt" id="tClr" style="flex:1">Remover</button></div><p id="tMsg" style="margin:6px 0 0;opacity:.85">'+(turnList().length?'TURN configurado.':'Nenhum TURN configurado.')+'</p>';
  box.appendChild(d);
  d.querySelector('#tSave').onclick=()=>{const u=d.querySelector('#tU').value.trim();if(!/^turns?:/i.test(u)){d.querySelector('#tMsg').textContent='O endereço precisa começar com turn: ou turns:';return}try{localStorage.setItem('edd_turn',JSON.stringify([{urls:u,username:d.querySelector('#tN').value,credential:d.querySelector('#tP').value}]))}catch(e){}d.querySelector('#tMsg').textContent='TURN salvo neste navegador.'};
  d.querySelector('#tClr').onclick=()=>{try{localStorage.removeItem('edd_turn')}catch(e){}d.querySelector('#tMsg').textContent='TURN removido.'}}}catch(e){}return r}}
{const bn=document.getElementById('bNet');if(bn)bn.onclick=()=>openLobby()}
// ---------- 7) ganchos de depuração só no modo de desenvolvimento ----------
// Remove SÓ os ganchos criados pelo próprio jogo. A versão anterior apagava todo global iniciado por "__" — inclusive os do
// visualizador de Artifacts do Claude, do navegador ou de extensões —, e o script deles quebrava depois com
// "Cannot read properties of undefined (reading 'toLowerCase')".
const EDD_HOOKS=['__G','__E','__netTest','__KNORM','__civAudit','__fogx','__gfx','__hw','__live','__sprClean','__tier','__g','__T','__RT'];
setTimeout(()=>{if(isDev())return;for(const k of EDD_HOOKS){if(Object.prototype.hasOwnProperty.call(window,k))try{delete window[k]}catch(e){}}},0);
// diagnóstico: um erro não tratado mostra arquivo, linha e função num aviso discreto (o erro continua no console, nada é escondido)
window.addEventListener('error',ev=>{try{const e=ev.error,st=(e&&e.stack?String(e.stack):'').split('\n').slice(0,4).join('\n');console.error('[Era dos Deuses] erro não tratado:',ev.message,ev.filename+':'+ev.lineno+':'+ev.colno,st);
 let d=document.getElementById('eddErr');if(!d){d=document.createElement('div');d.id='eddErr';d.style.cssText='position:fixed;left:8px;bottom:8px;z-index:99999;max-width:min(520px,92vw);background:rgba(30,14,10,.94);color:#f4e4c8;border:1px solid #a8603a;border-radius:6px;padding:8px 10px;font:12px/1.35 monospace;white-space:pre-wrap;cursor:pointer';d.title='Toque para fechar';d.onclick=()=>d.remove();document.body.appendChild(d)}
 d.textContent='Erro capturado (tire um print e envie):\n'+ev.message+'\nlinha '+ev.lineno+':'+ev.colno+(st?'\n'+st:'')}catch(_){}});


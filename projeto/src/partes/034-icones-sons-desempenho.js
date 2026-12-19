/* ======================= p119: ÍCONES (game-icons.net, CC BY 3.0) =======================
 Troca os emojis da interface (botões, painel, barra de recursos, tela inicial) por ícones vetoriais do
 projeto game-icons.net — licença Creative Commons BY 3.0 (crédito aos autores na tela inicial).
 Só a interface HTML muda; nada do que é desenhado no mapa é alterado. */
const GI_SKIP={SCRIPT:1,STYLE:1,OPTION:1,SELECT:1,TEXTAREA:1,INPUT:1,CANVAS:1,svg:1,SVG:1,TITLE:1};
const GI_COL={meat:'#ef8a68',log:'#d09a5c','two-coins':'#f4cf52','stone-block':'#c4c4bc','metal-bar':'#a8c4dc',sparkles:'#d4b0ff',village:'#a8d8ff',prayer:'#ffd88a',amphora:'#e0a070'};
let GI_RX=null;
function giInit(){const keys=Object.keys(GI_MAP).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));GI_RX=new RegExp('('+keys.join('|')+')\\uFE0F?','gu');
 const st=document.createElement('style');st.id='gicss';st.textContent='.gix{display:inline-block;width:1.18em;height:1.18em;vertical-align:-.22em;fill:currentColor;color:#f0dca8;filter:drop-shadow(0 1px 0 rgba(0,0,0,.65));flex:none}'
  +'#cmds b .gix,.cmds b .gix{width:1.5em;height:1.5em;vertical-align:-.3em}.res .gix{width:1.25em;height:1.25em}#top .gix{margin-right:2px}'
  +'.gi-credit{position:absolute;left:12px;top:42px;font:11px/1.3 sans-serif;color:rgba(240,225,190,.6);z-index:30;cursor:pointer;user-select:none}.gi-credit span{display:none;position:absolute;left:0;top:16px;width:340px;background:rgba(14,18,30,.96);border:1px solid rgba(220,190,120,.5);border-radius:6px;padding:8px 10px;color:#eadcb8}.gi-credit.open span{display:block}.gi-credit a{color:rgba(240,225,190,.75)}';
 document.head.appendChild(st)}
function giSVG(name){const c=GI_COL[name];return'<svg class="gix gi-'+name+'" viewBox="0 0 512 512" aria-hidden="true"'+(c?' style="color:'+c+'"':'')+'>'+GI_ICO[name]+'</svg>'}
const GI_TPL={};function giNode(name){let t=GI_TPL[name];if(!t){t=document.createElement('template');t.innerHTML=giSVG(name);GI_TPL[name]=t}return t.content.firstChild.cloneNode(true)}
function giText(tn){const s=tn.nodeValue;if(!s||s.length>600)return;GI_RX.lastIndex=0;if(!GI_RX.test(s))return;GI_RX.lastIndex=0;const f=document.createDocumentFragment();let last=0,m;
 while((m=GI_RX.exec(s))){if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));const nm=GI_MAP[m[1]];f.appendChild(nm&&GI_ICO[nm]?giNode(nm):document.createTextNode(m[0]));last=m.index+m[0].length}
 if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));tn.parentNode&&tn.parentNode.replaceChild(f,tn)}
function giWalk(root){if(!root)return;if(root.nodeType===3){const p=root.parentNode;if(p&&!GI_SKIP[p.nodeName]&&!(p.closest&&p.closest('svg,select,option,textarea')))giText(root);return}
 if(root.nodeType!==1||GI_SKIP[root.nodeName])return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode;return(!p||GI_SKIP[p.nodeName]||(p.closest&&p.closest('svg,select,option,textarea')))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});const L=[];while(w.nextNode())L.push(w.currentNode);for(const t of L)giText(t)}
let GI_ON=true,GI_MO=null;
function giStart(){if(GI_MO||!GI_ON)return;giInit();giWalk(document.body);GI_MO=new MutationObserver(recs=>{for(const r of recs){if(r.type==='characterData')giWalk(r.target);else for(const n of r.addedNodes)giWalk(n)}});GI_MO.observe(document.body,{childList:true,subtree:true,characterData:true});
 const t=document.getElementById('title');if(t&&!t.querySelector('.gi-credit')){const d=document.createElement('div');d.className='gi-credit';d.innerHTML='ⓘ Créditos<span>Ícones: <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a>, licença CC BY 3.0 — autores: '+GI_AUTH.join(', ')+'. Efeitos sonoros gerados com ZzFX (Frank Force, licença MIT).</span>';d.onclick=e=>{if(e.target.tagName!=='A')d.classList.toggle('open')};t.appendChild(d)}}
if(typeof IS_PC!=='undefined'&&IS_PC){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',giStart);else setTimeout(giStart,0)}

/*P119END*/
/*P120START*//* ZzFX v1.4.0 (sintetizador de efeitos) — Frank Force, https://github.com/KilledByAPixel/ZzFX */
/*

  ZzFX MIT License
  
  Copyright (c) 2019 - Frank Force
  
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  
*/

const ZZFX_SR=44100;
    function zzfxBuild
    (
        volume = 1, 
        randomness = .05,
        frequency = 220,
        attack = 0,
        sustain = 0,
        release = .1,
        shape = 0,
        shapeCurve = 1,
        slide = 0, 
        deltaSlide = 0, 
        pitchJump = 0, 
        pitchJumpTime = 0, 
        repeatTime = 0, 
        noise = 0,
        modulation = 0,
        bitCrush = 0,
        delay = 0,
        sustainVolume = 1,
        decay = 0,
        tremolo = 0,
        filter = 0
    )
    {
        // init parameters
        let sampleRate = ZZFX_SR,
            PI2 = Math.PI*2, 
            abs = Math.abs, 
            sign = v => v<0?-1:1, 
            startSlide = slide *= 500 * PI2 / sampleRate / sampleRate,
            startFrequency = frequency *= 
                (1 + randomness*2*Math.random() - randomness) * PI2 / sampleRate,
            modOffset = 0, // modulation offset  
            repeat = 0,    // repeat offset
            crush = 0,     // bit crush offset
            jump = 1,      // pitch jump timer
            length,        // sample length
            b,             // sample buffer
            t = 0,         // sample time
            i = 0,         // sample index 
            s = 0,         // sample value
        f,             // wave frequency

        // biquad LP/HP filter
        quality = 2, w = PI2 * abs(filter) * 2 / sampleRate,
        cos = Math.cos(w), alpha = Math.sin(w) / 2 / quality,
        a0 = 1 + alpha, a1 = -2*cos / a0, a2 = (1 - alpha) / a0,
        b0 = (1 + sign(filter) * cos) / 2 / a0, 
        b1 = -(sign(filter) + cos) / a0, b2 = b0,
        x2 = 0, x1 = 0, y2 = 0, y1 = 0;

        // scale by sample rate
        const minAttack = 9; // prevent pop if attack is 0
        attack = attack * sampleRate || minAttack;
        decay *= sampleRate;
        sustain *= sampleRate;
        release *= sampleRate;
        delay *= sampleRate;
        deltaSlide *= 500 * PI2 / sampleRate**3;
        modulation *= PI2 / sampleRate;
        pitchJump *= PI2 / sampleRate;
        pitchJumpTime *= sampleRate;
        repeatTime = repeatTime * sampleRate | 0;

        // allocate the full sample buffer up front, much faster than growing an array
        length = attack + decay + sustain + release + delay | 0;
        b = new Float32Array(length > 0 ? length : 0);

        // generate waveform
        for(; i < length; b[i++] = s * volume)                 // sample
        {
            if (!(++crush%(bitCrush*100|0)))                   // bit crush
            {
                s = shape? shape>1? shape>2? shape>3? shape>4? // wave shape
                    (t/PI2%1 < shapeCurve/2? 1 : -1) :         // 5 square duty
                    Math.sin(t**3) :                           // 4 noise
                    Math.max(Math.min(Math.tan(t),1),-1):      // 3 tan
                    1-(2*t/PI2%2+2)%2:                         // 2 saw
                    1-4*abs(Math.round(t/PI2)-t/PI2):          // 1 triangle
                    Math.sin(t);                               // 0 sin

                s = (repeatTime ?
                        1 - tremolo + tremolo*Math.sin(PI2*i/repeatTime) // tremolo
                        : 1) *
                    (shape>4?s:sign(s)*abs(s)**shapeCurve) * // shape curve
                    (i < attack ? i/attack :                 // attack
                    i < attack + decay ?                     // decay
                    1-((i-attack)/decay)*(1-sustainVolume) : // decay falloff
                    i < attack  + decay + sustain ?          // sustain
                    sustainVolume :                          // sustain volume
                    i < length - delay ?                     // release
                    (length - i - delay)/release *           // release falloff
                    sustainVolume :                          // release volume
                    0);                                      // post release

                s = delay ? s/2 + (delay > i ? 0 :           // delay
                    (i<length-delay? 1 : (length-i)/delay) * // release delay 
                    b[i-delay|0]/2/volume) : s;              // sample delay

                if (filter)                                  // apply filter
                    s = y1 = b2*x2 + b1*(x2=x1) + b0*(x1=s) - a2*y2 - a1*(y2=y1);
            }

            f = (frequency += slide += deltaSlide) *// frequency
                Math.cos(modulation*modOffset++);   // modulation
            t += f + f*noise*(i*i*PI2%2-1);         // noise

            if (jump && ++jump > pitchJumpTime)     // pitch jump
            { 
                frequency += pitchJump;             // apply pitch jump
                startFrequency += pitchJump;        // also apply to start
                jump = 0;                           // stop pitch jump time
            } 

            if (repeatTime && !(++repeat % repeatTime)) // repeat
            { 
                frequency = startFrequency;   // reset frequency
                slide = startSlide;           // reset slide
                jump ||= 1;                   // reset pitch jump time
            }
        }

        return b; // return sample buffer
    }

/* ======================= p120: SONS COM ZzFX =======================
 Efeitos novos e camadas extras gerados por código com o ZzFX (MIT): moedas do mercado, unidade pronta,
 pesquisa concluída, rugido de criatura mítica, chegada de herói, queda de unidade e um som próprio para cada
 poder divino. Os buffers são gerados uma vez (3 variações cada) e tocados pelo mesmo mixer do jogo
 (respeitam volume, mudo, panorama e o limite de vozes). */
const ZZ_DEF={
 coin:[1,.05,1675,0,.06,.24,1,1.82,0,0,837,.06],
 trained:[.55,0,440,.02,.08,.22,0,1.6,0,0,220,.06],
 research:[.65,0,523,.02,.18,.45,0,2,0,0,262,.12,0,0,0,0,.08],
 roar:[1.1,.15,85,.06,.35,.55,3,2.2,-.6,0,0,0,0,.4,6,0,.06,.6,.15,.25],
 heroic:[.75,0,392,.03,.25,.5,1,1.5,0,0,196,.15,0,0,0,0,.1],
 fall:[.45,.15,210,.01,.04,.22,2,1.2,-8,0,0,0,0,0,0,0,0,.4],
 heal:[.6,0,700,.08,.3,.5,0,1.5,4,0,0,0,.08,0,0,0,0,.7,0,.15],
 freeze:[.7,.05,1800,.01,.15,.55,0,3,-4,0,0,0,.04,0,25,0,0,.5],
 wind:[.6,.3,240,.35,.5,.6,4,0,0,0,0,0,0,7,0,0,0,.5,0,0,700],
 quake:[1.3,.1,50,.02,.5,.9,4,.4,-.5,0,0,0,0,1.5,0,.4,0,.5,.3],
 meteor:[1.2,.1,300,.01,.2,.8,4,.6,-4,0,0,0,0,2,0,.3,0,.5,.2],
 curse:[.6,.1,160,.1,.3,.5,2,1,-1,0,0,0,0,0,12,0,0,.6,0,.4],
 bless:[.6,0,660,.05,.25,.5,0,1.8,0,0,330,.1,.1],
 // camadas extras sobre sons que já existiam
 zbuild:[.45,.1,160,0,.01,.07,4,2.4,0,0,0,0,0,1.2,0,.1,.02,.6],
 zclash:[.3,.2,2400,0,.01,.1,3,2.2,0,0,0,0,0,3,0,.15,0,.5,0,0,3200],
 zchop:[.35,.1,140,0,.02,.1,4,1.4,-2,0,0,0,0,1.8,0,.1],
 zbow:[.28,.1,280,.01,.02,.1,2,2,-18]};
const ZZ_LAYER={build:'zbuild',clash:'zclash',chop:'zchop',bow:'zbow'};
const ZZ_POWER={heal:'heal',freeze:'freeze',wind:'wind',quake:'quake',meteor:'meteor',curse:'curse',armor:'bless',prosper:'coin',bounty:'coin',banquet:'bless',rain:'bless'};
const ZZ_BUF={};
function zzBuf(k){if(!SFX.ctx)return null;let L=ZZ_BUF[k];if(!L){L=ZZ_BUF[k]=[];for(let i=0;i<3;i++){const s=zzfxBuild(...ZZ_DEF[k]);const b=SFX.ctx.createBuffer(1,s.length,ZZFX_SR);b.getChannelData(0).set(s);L.push(b)}}return L[(Math.random()*L.length)|0]}
function zzPlay(k,vol,pan){try{const c=SFX.ctx;if(!c||c.state!=='running'||!SFX.on||SFX.vol<=0)return;const b=zzBuf(k);if(!b)return;const s=c.createBufferSource();s.buffer=b;s.playbackRate.value=.96+Math.random()*.08;
 const g=c.createGain();g.gain.value=.32*(vol==null?1:vol);let out=g;if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=clamp(pan||0,-1,1);g.connect(p);out=p}else out=g;out.connect(SFX.master);s.connect(g);s.start()}catch(e){}}
{const sp=SFX.play;SFX.play=function(k,vol,pan){if(ZZ_DEF[k]){const now=performance.now();SFX._zz=SFX._zz||{};if(now-(SFX._zz[k]||0)<70)return;SFX._zz[k]=now;zzPlay(k,vol,pan);return}
 const r=sp.apply(this,arguments);const L=ZZ_LAYER[k];if(L){const now=performance.now();SFX._zz=SFX._zz||{};if(now-(SFX._zz[L]||0)>120){SFX._zz[L]=now;zzPlay(L,vol,pan)}}return r}}
// pré-gera os buffers quando o áudio é liberado (evita travadinha no primeiro som)
{const si=SFX.init;SFX.init=function(){const r=si.apply(this,arguments);try{if(this.ctx&&!ZZ_BUF._pre){ZZ_BUF._pre=1;setTimeout(()=>{for(const k in ZZ_DEF)zzBuf(k)},50)}}catch(e){}return r}}
// eventos: unidade pronta, pesquisa, criatura mítica, herói
{const bt=bldTick;bldTick=function(b,dt){const q0=b&&b.q&&b.q[0];const r=bt.apply(this,arguments);try{if(q0&&b.team===ME&&b.q[0]!==q0&&q0.k!=='age'&&!b.q.includes(q0)){
  if(q0.k==='tech')sfxAt('research',b.x,b.y,b.team);else{const t=UT[q0.k];sfxAt(t&&t.cls==='myth'?'roar':t&&t.cls==='hero'?'heroic':'trained',b.x,b.y,b.team)}}}catch(e){}return r}}
// queda de unidade (visível na tela)
{const ku=killUnit;killUnit=function(u){const was=u&&!u.dead;const r=ku.apply(this,arguments);try{if(was&&u.cls!=='boat'&&G&&G.t>1)sfxAt(u.cls==='myth'?'roar':'fall',u.x,u.y,u.team===ME?ME:2)}catch(e){}return r}}
// poderes divinos: som próprio de cada efeito
{const cp=castPower;castPower=function(p,idx,x,y){const pw=p&&p.powers&&p.powers[idx];const k=pw&&pw.k;const r=cp.apply(this,arguments);try{if(r&&ZZ_POWER[k])sfxAt(ZZ_POWER[k],x,y,p.id===ME?ME:undefined)}catch(e){}return r}}
// mercado: moedas

/*P120END*/
/*P121START*//* ======================= p121: IA ESTRATÉGICA + MOVIMENTO EM MASSA + DETECÇÃO DE DESSINCRONIA =======================
 A) Mapa de influência: a IA mede onde está a força militar de cada lado (unidades + torres/fortalezas/centros)
    e escolhe como alvo a construção de mais valor que estiver MENOS defendida ("ponto fraco").
 B) Personalidade da IA pelo deus maior: Agressiva, Saqueadora, Defensiva ou Econômica (muda o tempo do 1º ataque,
    o intervalo e o tamanho das ondas, e a Saqueadora faz incursões de cavalaria nos aldeões).
 C) Campo de fluxo: quando 6+ unidades recebem ordem para o mesmo lugar, um único mapa de distâncias é calculado
    e todas seguem por ele (em vez de um A* por unidade).
 D) Multijogador: soma de verificação por "baldes" (ideia de árvore de Merkle) nos snapshots completos;
    o convidado descobre QUAIS entidades divergiram e o anfitrião reenvia só elas. */
// ---------- A) mapa de influência ----------
const INF_C=6;let INF=null;
function infBuild(){const C=Math.ceil(N/INF_C),T=TEAMS.length?Math.max(...TEAMS)+1:3;const M=[];for(let t=0;t<Math.max(T,3);t++)M.push(new Float32Array(C*C));
 const add=(t,x,y,w)=>{if(!M[t])return;const cx=(x/INF_C)|0,cy=(y/INF_C)|0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const X=cx+dx,Y=cy+dy;if(X<0||Y<0||X>=C||Y>=C)continue;M[t][Y*C+X]+=w/(1+Math.hypot(dx,dy))}};
 for(const u of G.units){if(u.dead||u.hidden||u.team<0||!isPl(u.team))continue;const t=UT[u.type];if(!t||!['inf','arc','cav','hero','myth','siege'].includes(t.cls))continue;add(u.team,u.x,u.y,(u.hp/100)*((t.atk||5)/10+.5))}
 for(const b of G.blds){if(b.dead||!b.done||!isPl(b.team))continue;const w=b.type==='fortress'?22:b.type==='tower'?7:b.type==='tc'?9:0;if(w)add(b.team,b.x,b.y,w*(b.hp/b.maxhp))}
 INF={M,C,t:G.t,g:G};return INF}
function infAt(team,x,y){if(!INF||INF.g!==G||G.t-INF.t>5)infBuild();const m=INF.M[team];if(!m)return 0;const cx=clamp((x/INF_C)|0,0,INF.C-1),cy=clamp((y/INF_C)|0,0,INF.C-1);return m[cy*INF.C+cx]}
const INF_VAL={tc:6,wonder:10,temple:5,market:4,armory:4,barracks:4,stable:4,siegews:4,store:3,dock:3,hospital:3,farm:2.4,house:2,tower:1,fortress:1.5};
function aiArmyPow(ai){let s=0;for(const u of G.units){if(u.dead||u.team!==ai.team)continue;const t=UT[u.type];if(t&&['inf','arc','cav','hero','myth','siege'].includes(t.cls))s+=(u.hp/100)*((t.atk||5)/10+.5)}return s}
{const at=aiTarget;aiTarget=function(ai,FOE,from){const base=at.apply(this,arguments);try{const P=AIP(),use=[.4,.75,1][clamp(G.diff|0,0,2)];if(R()>use)return base;
 const fb=G.blds.filter(b=>b.team===FOE&&!b.dead&&INF_VAL[b.type]);if(!fb.length)return base;const my=aiArmyPow(ai),pers=ai.pers||{};let best=null,bs=-1e9;
 for(const b of fb){const thr=infAt(FOE,b.x,b.y);let v=INF_VAL[b.type];if(pers.k==='raid'&&['house','farm','store','dock','market'].includes(b.type))v*=1.5;if(b.type==='tc'&&my>thr*1.6)v*=2.2;// exército forte: golpe decisivo
  const s=v/(1+thr*.6)-hyp(b.x-from.x,b.y-from.y)*.02;if(s>bs){bs=s;best=b}}
 if(best){ai.lastWeak={x:best.x,y:best.y,type:best.type,thr:Math.round(infAt(FOE,best.x,best.y))};return best}}catch(e){}return base}}
// ---------- B) personalidades ----------
const AI_PERS={agr:{n:'Agressiva',first:.82,gap:.85,size:.95,d:'ataca cedo e com frequência'},raid:{n:'Saqueadora',first:.95,gap:1,size:1,d:'faz incursões rápidas nos aldeões e mira a economia'},
 def:{n:'Defensiva',first:1.2,gap:1.1,size:1.1,d:'demora a atacar, mas com ondas maiores'},eco:{n:'Econômica',first:1.15,gap:1.2,size:1.2,d:'cresce a economia e ataca com exércitos grandes'}};
const AI_GODP={};for(const g of['zeus','set','thor','huitzi','susanoo','shiva','morrigan','ogum','marte','tupa','hachiman','xango'])AI_GODP[g]='agr';
for(const g of['poseidon','hades','loki','tezca','lugh','kuaray','izanagi'])AI_GODP[g]='raid';for(const g of['atena','isis','freya','amaterasu','vishnu','oxala','minerva','jano','nanderu'])AI_GODP[g]='def';
for(const g of['ra','osiris','odin','quetzal','tlaloc','brahma','ganesha','dagda','cernunnos','iemanja','jupiter','jasy'])AI_GODP[g]='eco';
function aiPers(ai){if(ai.pers)return ai.pers;const p=G.P[ai.team],k=(p&&AI_GODP[p.major])||'agr';ai.pers=Object.assign({k},AI_PERS[k]);return ai.pers}
{const aw=aiWave;aiWave=function(ai,p,army,FOE,ew,tc){const first=ai.nextAt===undefined,w0=ai.wave||0;const r=aw.apply(this,arguments);try{const pe=aiPers(ai);
  if(first&&ai.nextAt!==undefined){ai.nextAt=ai.t+(ai.nextAt-ai.t)*pe.first;if(FOE===ME&&G.P[ai.team])msg('🎚 IA de '+(CIVS[G.P[ai.team].civ]||{}).n+': personalidade '+pe.n+' ('+GODS[G.P[ai.team].major].n+') — '+pe.d+'.','')}
  if((ai.wave||0)>w0&&ai.nextAt>ai.t)ai.nextAt=ai.t+(ai.nextAt-ai.t)*pe.gap;
  // incursões da Saqueadora
  if(pe.k==='raid'&&!ai.attacking&&ai.t>(ai.raid2At||(ai.raid2At=420+R()*60))){ai.raid2At=ai.t+190+R()*40;const fast=army.filter(a=>a.cls!=='siege'&&a.cls!=='hero'&&a.st!=='attack'&&!(ai.grp&&ai.grp.has(a.id))).sort((x,y)=>(UT[y.type].spd||0)-(UT[x.type].spd||0)).slice(0,4);
   const vs=G.units.filter(o=>o.team===FOE&&o.cls==='vil'&&!o.dead&&!o.hidden);if(fast.length>=2&&vs.length){let t=null,bs=1e9;for(const v of vs){const s=infAt(FOE,v.x,v.y)*3+hyp(v.x-fast[0].x,v.y-fast[0].y)*.05;if(s<bs){bs=s;t=v}}
    if(t){fast.forEach(a=>{a.st='attack';a.tgt=t;a.auto=false;orderMove(a,t.x,t.y,.5)});ai.raids=(ai.raids||0)+1}}}}catch(e){}return r}}
{const ws=aiWaveSize;aiWaveSize=function(ai,FOE){const n=ws.apply(this,arguments);try{return Math.max(2,Math.round(n*aiPers(ai).size))}catch(e){return n}}}
// ---------- C) campo de fluxo para grupos ----------
const FF={hits:0,units:0,ms:0};
function ffField(gx,gy){const n=N*N,D=new Float32Array(n).fill(1e9),BL=G.map.block,Q=[];const gi=clamp(gy|0,0,N-1)*N+clamp(gx|0,0,N-1);D[gi]=0;
 // Dijkstra com fila de prioridade simples (balde por distância inteira*10)
 const B=[];const push=(i,d)=>{const k=(d*10)|0;(B[k]||(B[k]=[])).push(i)};push(gi,0);
 for(let k=0;k<B.length;k++){const L=B[k];if(!L)continue;for(let j=0;j<L.length;j++){const cur=L[j],dc=D[cur];if(((dc*10)|0)!==k)continue;const cx=cur%N,cy=(cur/N)|0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const ni=ny*N+nx;if(BL[ni])continue;if(dx&&dy&&(BL[cy*N+nx]||BL[ny*N+cx]))continue;
   const nd=dc+(dx&&dy?1.414:1);if(nd<D[ni]){D[ni]=nd;push(ni,nd)}}}B[k]=null}
 return D}
function ffTrace(D,u){let i=clamp(u.y|0,0,N-1)*N+clamp(u.x|0,0,N-1);if(D[i]>=1e9)return null;const pts=[];let pdx=9,pdy=9,steps=0;
 while(D[i]>2.2&&steps++<600){const cx=i%N,cy=(i/N)|0;let bi=-1,bd=D[i];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const ni=ny*N+nx;if(D[ni]<bd){bd=D[ni];bi=ni}}
  if(bi<0)break;const dx=(bi%N)-cx,dy=((bi/N)|0)-cy;if(dx!==pdx||dy!==pdy){if(pts.length||steps>1)pts.push({x:cx+.5,y:cy+.5});pdx=dx;pdy=dy}i=bi}
 pts.push({x:i%N+.5,y:((i/N)|0)+.5});return pts}
{const pp=processPaths;FF.orig=pp;processPaths=function(){try{if(!FF.off&&G&&G.pq&&G.pq.length>=6){const groups=new Map();for(const u of G.pq){if(u.dead||!u.needPath||!u.goal||u.cls==='boat'||u.cls==='animal')continue;const t=UT[u.type];if(t&&(t.fly||(t.amph&&u.cls==='myth')))continue;
   if(hyp(u.goal.x-u.x,u.goal.y-u.y)<8)continue;const k=((u.goal.x/4)|0)+','+((u.goal.y/4)|0);let L=groups.get(k);if(!L)groups.set(k,L=[]);L.push(u)}
  let ng=0;for(const L of groups.values()){if(L.length<6)continue;if(ng++>=2)break;const t0=performance.now();let gx=0,gy=0;for(const u of L){gx+=u.goal.x;gy+=u.goal.y}gx/=L.length;gy/=L.length;const D=ffField(gx,gy);
   for(const u of L){const p=ffTrace(D,u);if(!p)continue;const last=p[p.length-1];if(!blockedLine(last.x,last.y,u.goal.x,u.goal.y,false))p.push({x:u.goal.x,y:u.goal.y});else continue;u.path=p;u.pi=0;u.needPath=false;FF.units++}
   FF.hits++;FF.ms+=performance.now()-t0}}}catch(e){}return pp.apply(this,arguments)}}
// ---------- D) detecção de dessincronia por baldes ----------
const MKB_N=16;function mkHash(h,v){h=Math.imul(h^v,2654435761)>>>0;return(h^(h>>>15))>>>0}
function mkStr(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return h}
function mkFromArrays(U,B){const k=new Array(MKB_N).fill(0);for(const a of U){const b=a[0]&(MKB_N-1);k[b]=(k[b]+mkHash(mkHash(mkHash(a[0],mkStr(a[1])),a[2]+7),Math.round(a[5])))>>>0}
 for(const a of B){const b=(a[0]*7)&(MKB_N-1);k[b]=(k[b]+mkHash(mkHash(mkHash(a[0]+99991,mkStr(a[1])),a[2]+7),Math.round(a[5])))>>>0}return k}
function mkFromState(){const U=[],B=[];for(const[id,u]of NET.UM)if(!u.dead)U.push([id,u.type,u.team,0,0,u.hp]);for(const[id,b]of NET.BM)if(!b.dead)B.push([id,b.type,b.team,0,0,b.hp]);return mkFromArrays(U,B)}
const MKS={checks:0,bad:0,fixed:0,req:0};
{const ns=netSend;netSend=function(m){try{if(m&&m.t==='SNAP'&&m.full&&netHost()&&m.U&&m.B)m.MK=mkFromArrays(m.U,m.B)}catch(e){}return ns.apply(this,arguments)}}
{const gs=guestSnap;guestSnap=function(m){const r=gs.apply(this,arguments);try{if(m&&m.full&&m.MK){MKS.checks++;const mine=mkFromState(),bad=[];for(let i=0;i<MKB_N;i++)if(mine[i]!==m.MK[i])bad.push(i);
  if(bad.length){MKS.bad++;NET.mkBad=(NET.mkBad||0)+1;if(NET.mkBad>=2){NET.mkBad=0;MKS.req++;netSend({t:'CMD',c:'MKFIX',b:bad})}}else{if(NET.mkWas)MKS.fixed++;NET.mkBad=0}NET.mkWas=bad.length>0}}catch(e){}return r}}
{const he=hostExec;hostExec=function(m){if(m&&m.c==='MKFIX'){try{const S=new Set((Array.isArray(m.b)?m.b:[]).filter(i=>i>=0&&i<MKB_N));for(const u of G.units)if(S.has(u.id&(MKB_N-1)))NET.sent.delete(u.id);for(const b of G.blds)if(S.has((b.id*7)&(MKB_N-1)))NET.sentB.delete(b.id);MKS.req++}catch(e){}return}return he.apply(this,arguments)}}
// Saqueadora treina cavalaria para as incursões (até 4 rápidas)
{const pu=aiPickUnit;aiPickUnit=function(ai,p,FOE,mix){try{const pe=aiPers(ai);if(pe.k==='raid'&&p.age>=2&&mix&&mix.includes('cav')&&(!UT.cav.age||p.age>=UT.cav.age)){const n=G.units.filter(u=>u.team===ai.team&&!u.dead&&(u.cls==='cav'||u.type==='scout')).length;if(n<4&&R()<.6)return'cav'}}catch(e){}return pu.apply(this,arguments)}}

/*P121END*/
/*P122START*//* stats.js — MIT License — Copyright (c) 2009-2016 stats.js authors — https://github.com/mrdoob/stats.js */
// stats.js - http://github.com/mrdoob/stats.js
(function(f,e){"object"===typeof exports&&"undefined"!==typeof module?module.exports=e():"function"===typeof define&&define.amd?define(e):f.Stats=e()})(window,function(){var f=function(){function e(a){c.appendChild(a.dom);return a}function u(a){for(var d=0;d<c.children.length;d++)c.children[d].style.display=d===a?"block":"none";l=a}var l=0,c=document.createElement("div");c.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000";c.addEventListener("click",function(a){a.preventDefault();
u(++l%c.children.length)},!1);var k=(performance||Date).now(),g=k,a=0,r=e(new f.Panel("FPS","#0ff","#002")),h=e(new f.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var t=e(new f.Panel("MB","#f08","#201"));u(0);return{REVISION:16,dom:c,addPanel:e,showPanel:u,begin:function(){k=(performance||Date).now()},end:function(){a++;var c=(performance||Date).now();h.update(c-k,200);if(c>=g+1E3&&(r.update(1E3*a/(c-g),100),g=c,a=0,t)){var d=performance.memory;t.update(d.usedJSHeapSize/
1048576,d.jsHeapSizeLimit/1048576)}return c},update:function(){k=this.end()},domElement:c,setMode:u}};f.Panel=function(e,f,l){var c=Infinity,k=0,g=Math.round,a=g(window.devicePixelRatio||1),r=80*a,h=48*a,t=3*a,v=2*a,d=3*a,m=15*a,n=74*a,p=30*a,q=document.createElement("canvas");q.width=r;q.height=h;q.style.cssText="width:80px;height:48px";var b=q.getContext("2d");b.font="bold "+9*a+"px Helvetica,Arial,sans-serif";b.textBaseline="top";b.fillStyle=l;b.fillRect(0,0,r,h);b.fillStyle=f;b.fillText(e,t,v);
b.fillRect(d,m,n,p);b.fillStyle=l;b.globalAlpha=.9;b.fillRect(d,m,n,p);return{dom:q,update:function(h,w){c=Math.min(c,h);k=Math.max(k,h);b.fillStyle=l;b.globalAlpha=1;b.fillRect(0,0,r,m);b.fillStyle=f;b.fillText(g(h)+" "+e+" ("+g(c)+"-"+g(k)+")",t,v);b.drawImage(q,d+a,m,n-a,p,d,m,n-a,p);b.fillRect(d+n-a,m,a,p);b.fillStyle=l;b.globalAlpha=.9;b.fillRect(d+n-a,m,a,g((1-h/w)*p))}}};return f});


/* ======================= p122: desempenho e jogabilidade (pesquisa GitHub) =======================
 - Painel stats.js (MIT, mrdoob): F3 mostra FPS / ms por quadro / memória.
 - Simulação em passo fixo com desenho interpolado (o padrão do MainLoop.js, MIT, IceCreamYou; implementação própria):
   a lógica roda a 30 passos/s e o desenho usa posições interpoladas, então a tela continua lisa a 60 FPS.
 - Fila de ordens com Shift, Patrulha (P), Produção contínua (R), Militar ocioso (N) e Replay tático no fim da partida.
   (ideias de OpenRA / 0 A.D.; nenhum código deles foi usado) */
const FIXS={on:IS_PC&&!/[?&]fix=0/.test(location.search),a:1,t0:0,n:0,hz:30};
function fixDt(){return speed<=1?1/FIXS.hz:Math.min(.05,speed/FIXS.hz)}
function fixPre(){FIXS.t0=G.t;for(const u of G.units){u.px=u.x;u.py=u.y}if(G.proj)for(const p of G.proj){p.px=p.x;p.py=p.y}}
{const r0=render;render=function(){if(!G||!FIXS.on||FIXS.a>=.999||paused||G.over)return r0.apply(this,arguments);
 const a=FIXS.a,sv=[],sp=[];
 for(const u of G.units){if(u.px===undefined)continue;const dx=u.x-u.px,dy=u.y-u.py;if((dx===0&&dy===0)||dx*dx+dy*dy>4)continue;sv.push(u,u.x,u.y);u.x=u.px+dx*a;u.y=u.py+dy*a}
 if(G.proj)for(const p of G.proj){if(p.px===undefined)continue;const dx=p.x-p.px,dy=p.y-p.py;if((dx===0&&dy===0)||dx*dx+dy*dy>9)continue;sp.push(p,p.x,p.y);p.x=p.px+dx*a;p.y=p.py+dy*a}
 const t=G.t;G.t=FIXS.t0+(t-FIXS.t0)*a;
 try{return r0.apply(this,arguments)}finally{G.t=t;for(let i=0;i<sv.length;i+=3){sv[i].x=sv[i+1];sv[i].y=sv[i+2]}for(let i=0;i<sp.length;i+=3){sp[i].x=sp[i+1];sp[i].y=sp[i+2]}}}}
// ---------- painel de FPS (stats.js) ----------
const STATP={o:null,on:false};
function statsToggle(){if(!window.Stats)return;if(!STATP.o){const s=new Stats();s.showPanel(0);s.dom.style.cssText='position:fixed;left:70px;top:52px;z-index:9999;cursor:pointer;opacity:.9';s.dom.title='Clique: FPS / ms / memória · F3 esconde';const tag=document.createElement('div');tag.style.cssText='position:fixed;left:70px;top:102px;z-index:9999;font:11px monospace;color:#cfe;background:rgba(0,0,20,.7);padding:2px 5px;border-radius:3px;pointer-events:none';STATP.tag=tag;document.body.appendChild(s.dom);document.body.appendChild(tag);STATP.o=s}
 STATP.on=!STATP.on;STATP.o.dom.style.display=STATP.on?'block':'none';STATP.tag.style.display=STATP.on?'block':'none'}
{const f=loop;loop=function(now){if(STATP.on&&STATP.o){STATP.o.begin();try{return f.apply(this,arguments)}finally{STATP.o.end();if(G&&(!STATP.lt||now-STATP.lt>500)){STATP.lt=now;{const ch=document.getElementById('campHud');let top=52;if(ch&&ch.style.display!=='none'&&ch.offsetParent!==null){const r=ch.getBoundingClientRect();if(r.height>0)top=Math.round(r.bottom+6)}STATP.o.dom.style.top=top+'px';STATP.tag.style.top=(top+50)+'px'}STATP.tag.textContent=(FIXS.on?'lógica '+Math.round(1/fixDt())+' passos/s · ':'')+(G.units.length)+' unidades · teto '+((window.__FP&&__FP.mode)||60)+' FPS'}}}return f.apply(this,arguments)}}
addEventListener('keydown',e=>{if(e.key==='F3'){e.preventDefault();statsToggle()}});

// ---------- fila de ordens com Shift ----------
const WQ_MAX=8;
function wqValid(o){if(!o||!o.k)return undefined;let e=null;try{e=byId(o.k,o.id)}catch(_){}if(!e||e.dead)return undefined;if(o.k==='res'&&!G.res.includes(e))return undefined;if(o.k==='bld'&&!G.blds.includes(e))return undefined;return{kind:o.k,e}}
{const base=cmdUnitsBase;cmdUnitsBase=function(us,x,y,shift,pre){if(!G||!us||!us.length)return base.apply(this,arguments);
 const mine=us.filter(u=>u&&!u.s&&!u.dead);
 if(shift&&mine.length){const busy=mine.filter(u=>(u.wq&&u.wq.length)||u.st==='move'||u.st==='build'||u.st==='attack'||u.st==='garrison');
  if(busy.length){const ofs=formation(mine.length),tg=pre!==undefined?pre:entityAt(x,y,mine[0].team,true);const free=[];
   mine.forEach((u,k)=>{if(!busy.includes(u)){free.push(u);return}if(!u.wq)u.wq=[];if(u.wq.length>=WQ_MAX)u.wq.shift();const o=ofs[k]||{x:0,y:0};u.wq.push(tg&&tg.e&&tg.e.id!==undefined?{x:tg.e.x,y:tg.e.y,k:tg.kind,id:tg.e.id}:{x:x+o.x,y:y+o.y})});
   if(free.length)base.call(this,free,x,y,false,pre);if(G.fx)G.fx.push({k:'mark',x,y,t:G.t,col:'#9ad0ff'});return}}
 for(const u of mine){u.wq=null;u.patrol=null}
 return base.apply(this,arguments)}}
function wqTick(){if(G.t-(G.wqT||0)<.25)return;G.wqT=G.t;
 for(const u of G.units){if(u.dead){u.wq=null;u.patrol=null;continue}
  if(u.wq&&u.wq.length&&(u.st==='idle'||((u.st==='gather'||u.st==='farm'||u.st==='hunt')&&u.wqPrev==='build'))&&!u.guard){const o=u.wq.shift();const pre=wqValid(o);const q=u.wq;u.wq=null;
   try{cmdUnitsBase([u],pre?pre.e.x:o.x,pre?pre.e.y:o.y,false,pre||(o.k?undefined:null))}catch(e){}u.wq=q.length?q:null}
  else if(u.patrol&&!u.amove&&!u.guard&&u.st==='idle'){const P=u.patrol,to=P.to?P.a:P.b;P.to=P.to?0:1;u.amove={x:to.x,y:to.y};u.st='move';u.tgt=null;orderMove(u,to.x,to.y,.8)}if(u.wq)u.wqPrev=u.st}}
{const f=update;update=function(dt){const r=f.apply(this,arguments);if(G&&!G.over){try{wqTick();repTick();rplTick()}catch(e){if(typeof loopFault==='function')loopFault('p122',e)}}return r}}

// ---------- patrulha (P → botão direito) ----------
let PATROL=false;
function setPatrol(list,x,y){let n=0;for(const u of list){if(!u||u.dead||u.s||!MILCLS[u.cls])continue;u.guard=null;u.wq=null;u.patrol={a:{x:u.x,y:u.y},b:{x,y},to:1};u.amove={x,y};u.st='move';u.tgt=null;orderMove(u,x+R()*1.2-.6,y+R()*1.2-.6,.8);n++}return n}
{const f=cmdUnits;cmdUnits=function(us,x,y,sh,tg){
 if(PATROL&&!NET.applying){PATROL=false;const mil=(us||[]).filter(u=>u&&u.team===ME&&MILCLS[u.cls]&&!u.dead);if(!mil.length)return f.apply(this,arguments);
  if(typeof netGuest==='function'&&netGuest()){netSend({t:'CMD',c:'PATROL',ids:mil.map(u=>u.id),x:Math.round(x*100)/100,y:Math.round(y*100)/100});msg('🔄 Patrulha enviada ao anfitrião.','g');return}
  const n=setPatrol(mil,x,y);if(n){msg('🔄 '+n+' unidade(s) patrulhando. Shift não é necessário; qualquer nova ordem cancela.','g');if(G.fx)G.fx.push({k:'mark',x,y,t:G.t,col:'#c89aff'});try{SFX.play('click',.6)}catch(e){}}return}
 if(!sh)(us||[]).forEach(u=>{if(u&&!u.s){u.patrol=null;if(u.amove&&!AMOVE)u.amove=null}});
 return f.apply(this,arguments)}}
{const f=hostExec;hostExec=function(m){if(m&&m.c==='PATROL'){try{if(!G||G.over)return;const us=(Array.isArray(m.ids)?m.ids.slice(0,200):[]).map(id=>byId('unit',id)).filter(u=>u&&u.team===1&&!u.dead);const n=v=>typeof v==='number'&&isFinite(v)?v:0;if(us.length)setPatrol(us,clamp(n(m.x),0,N-1),clamp(n(m.y),0,N-1))}catch(e){}return}
 if(m&&m.c==='REPEAT'){try{const b=byId('bld',m.b);if(b&&b.team===1)b.rep=m.k&&UT[m.k]&&(BT[b.type].trains||[]).includes(UT[m.k].cls==='myth'?'myth':m.k)?m.k:null}catch(e){}return}
 return f.apply(this,arguments)}}
{const f=setHold;setHold=function(list){(list||[]).forEach(u=>{if(u){u.patrol=null;u.wq=null}});return f.apply(this,arguments)}}
if(typeof setGuard==='function'){const f=setGuard;setGuard=function(list){(list||[]).forEach(u=>{if(u){u.patrol=null;u.wq=null}});return f.apply(this,arguments)}}

// ---------- produção contínua (R) ----------
const REPG={};// convidado: o que pediu para repetir (só exibição)
function repOf(b){return typeof netGuest==='function'&&netGuest()?REPG[b.id]||null:b.rep||null}
function repLast(b){const q=(b.q||[]).filter(x=>x.k!=='tech'&&UT[x.k]);return q.length?q[q.length-1].k:b.lastTrain||null}
function repToggle(b){if(!b||b.team!==ME||!b.s||!BT[b.type].trains)return;const cur=repOf(b);let k=null;
 if(!cur){k=repLast(b);if(!k){msg('Treine uma unidade primeiro: a produção contínua repete a última.','b');return}}
 if(typeof netGuest==='function'&&netGuest()){REPG[b.id]=k;netSend({t:'CMD',c:'REPEAT',b:b.id,k})}else b.rep=k;
 msg(k?'🔁 Produção contínua: '+uname(b.team,k)+' (para quando faltar recurso ou população; tenta de novo sozinha).':'⏹ Produção contínua desligada.','g');renderPanel()}
function repTick(){if(G.t-(G.repT||0)<.5)return;G.repT=G.t;const host=typeof netHost==='function'&&netHost();
 for(const b of G.blds){if(!b.done||b.dead||!b.q)continue;for(const x of b.q)if(x.k!=='tech'&&UT[x.k])b.lastTrain=x.k;
  if(!b.rep||b.q.length)continue;
  if(b.team===ME){const m0=msg,sp=SFX.play,tp=typeof tipOn==='function'?tipOn:null;msg=()=>{};SFX.play=()=>{};try{runCode('t:'+b.rep,b)}catch(e){}finally{msg=m0;SFX.play=sp}}
  else if(host&&b.team===1){try{hostExec({c:'TRAIN_UNIT',code:'t:'+b.rep,b:b.id,ids:[]})}catch(e){}}}}

// ---------- militar ocioso (N) ----------
function selectIdleMil(){if(!G)return;const v=G.units.filter(u=>u.team===ME&&MILCLS[u.cls]&&!u.dead&&!u.hidden&&!u.isClone&&u.st==='idle'&&!u.patrol&&!u.guard&&!(u.wq&&u.wq.length));
 if(!v.length){msg('Nenhuma unidade militar ociosa.');return}G.idleMilIdx=((G.idleMilIdx||0)+1)%v.length;const u=v[G.idleMilIdx];
 const grp=v.filter(o=>hyp(o.x-u.x,o.y-u.y)<6);sel=grp;selRes=null;centerOn(u.x,u.y);renderPanel();msg('😴 '+grp.length+' militar(es) ocioso(s) aqui · '+v.length+' no total.')}
{const bi=document.getElementById('bIdle');if(bi&&!document.getElementById('bIdleMil')){const b=bi.cloneNode(false);b.id='bIdleMil';b.textContent='🛡 Tropa ociosa';b.title='Militar ocioso (N)';b.onclick=selectIdleMil;bi.after(b)}}

addEventListener('keydown',e=>{if(!G||e.ctrlKey||e.metaKey||e.altKey||(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))||$('#title').classList.contains('on'))return;const k=(e.key||'').toLowerCase();
 if(k==='p'&&sel.some(u=>u.team===ME&&MILCLS[u.cls])){PATROL=true;AMOVE=false;msg('🔄 Patrulha: clique com o botão direito no ponto final (Esc cancela).','')}
 else if(k==='n')selectIdleMil();
 else if(k==='r'&&sel.length===1&&sel[0].s)repToggle(sel[0]);
 else if(k==='escape'&&PATROL){PATROL=false;msg('Patrulha cancelada.')}});

// botões no painel
{const f=renderPanel;renderPanel=function(){const r=f.apply(this,arguments);try{if(!G||!IS_PC)return r;const c=document.getElementById('cmds');if(!c)return r;
 if(sel.length===1&&sel[0].s&&sel[0].team===ME&&sel[0].done&&BT[sel[0].type].trains){const b=sel[0],on=repOf(b),bt=document.createElement('button');bt.className='p122b'+(on?' on':'');bt.innerHTML='🔁<small>'+(on?'Repetindo: '+uname(b.team,on):'Repetir última')+'</small>';bt.title='Produção contínua (R)';bt.onclick=e=>{e.stopPropagation();repToggle(b)};c.appendChild(bt)}
 else if(sel.some(u=>u.team===ME&&MILCLS[u.cls]&&!u.s)){const bt=document.createElement('button');bt.className='p122b'+(PATROL?' on':'');bt.innerHTML='🔄<small>Patrulhar (P)</small>';bt.title='Clique e depois botão direito no ponto final';bt.onclick=e=>{e.stopPropagation();PATROL=true;AMOVE=false;msg('🔄 Patrulha: clique com o botão direito no ponto final (Esc cancela).','')};c.appendChild(bt)}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent='#cmds .p122b{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:64px;min-height:52px;margin:2px;padding:4px 6px;border-radius:6px;border:1px solid rgba(201,162,74,.6);background:linear-gradient(#2e3a46,#1c242c);color:#f2e6c8;font-size:18px;cursor:pointer;vertical-align:top}#cmds .p122b small{font-size:10px;line-height:1.1;margin-top:2px;max-width:90px;text-align:center}#cmds .p122b.on{border-color:#7ae08a;box-shadow:0 0 8px rgba(120,230,140,.5)}#cmds .p122b:hover{filter:brightness(1.2)}';document.head.appendChild(st)}

// linhas de fila/patrulha das unidades selecionadas
{const r0=render;render=function(){const r=r0.apply(this,arguments);try{if(!G||!sel.length||sel[0].s)return r;let k=0;X.save();X.setTransform(dpr,0,0,dpr,0,0);X.lineWidth=1.5;
 for(const u of sel){if(k++>40)break;if(u.team!==ME)continue;const pts=[];if(u.wq)for(const o of u.wq)pts.push(o);
  if(pts.length){X.strokeStyle='rgba(154,208,255,.75)';X.setLineDash([5,4]);X.beginPath();let s=toScreen(u.x,u.y);X.moveTo(s.x,s.y);for(const p of pts){s=toScreen(p.x,p.y);X.lineTo(s.x,s.y)}X.stroke();X.setLineDash([]);X.fillStyle='#9ad0ff';for(const p of pts){s=toScreen(p.x,p.y);X.beginPath();X.arc(s.x,s.y,3.5,0,7);X.fill()}}
  if(u.patrol){const a=toScreen(u.patrol.a.x,u.patrol.a.y),b=toScreen(u.patrol.b.x,u.patrol.b.y);X.strokeStyle='rgba(200,154,255,.7)';X.setLineDash([3,5]);X.beginPath();X.moveTo(a.x,a.y);X.lineTo(b.x,b.y);X.stroke();X.setLineDash([]);X.fillStyle='#c89aff';for(const p of [a,b]){X.beginPath();X.arc(p.x,p.y,4,0,7);X.fill()}}}
 X.restore()}catch(e){}return r}}

// ---------- replay tático: grava a partida a cada 1 s e reproduz no fim ----------
const RPL={g:null,fr:[],step:1};
const RPL_CLS={vil:1,inf:2,arc:3,cav:4,myth:5,hero:6,boat:7,siege:8};
function rplTick(){if(RPL.g!==G){RPL.g=G;RPL.fr=[];RPL.civ=null}if(G.t-(RPL.lt||-9)<RPL.step&&RPL.fr.length&&RPL.lt<=G.t)return;RPL.lt=G.t;
 if(RPL.fr.length>=5400)return;// 90 min
 const U=[];for(const u of G.units){if(u.dead||u.hidden||u.cls==='animal')continue;U.push(u.id,Math.round(u.x*8),Math.round(u.y*8),u.team,RPL_CLS[u.cls]||2)}
 const B=[];for(const b of G.blds){if(b.dead)continue;B.push(b.tx,b.ty,b.s,b.team,(b.type==='tc'||b.type==='wonder'?2:0)|(b.done?1:0),Math.round(b.hp/Math.max(1,b.maxhp)*9))}
 const P=[];for(const t of TEAMS){const p=G.P[t];if(p)P.push(t,p.pop||0,p.age||0)}
 RPL.fr.push({t:G.t,u:Int32Array.from(U),b:Int16Array.from(B),p:P});
 if(!RPL.civ){RPL.civ={};for(const t of TEAMS)if(G.P[t])RPL.civ[t]=G.P[t].civ}}
function rplOpen(){if(!RPL.fr.length){msg('Sem gravação desta partida.');return}const F=RPL.fr;let el=document.getElementById('rplScr');if(!el){el=document.createElement('section');el.className='scr';el.id='rplScr';document.body.appendChild(el)}
 el.innerHTML='<div class="box" style="width:min(96vw,1100px);max-width:none;padding:12px"><h1 style="font-size:22px;margin:0 0 6px">🎬 Replay tático</h1><div class="dim" style="font-size:12px;margin-bottom:6px">Visão do mapa inteiro, sem névoa. Gravado a cada segundo de jogo.</div><canvas id="rplC" style="width:100%;height:min(62vh,600px);background:#0a1018;border-radius:8px;display:block"></canvas>'+
 '<div class="row" style="align-items:center;gap:8px;margin-top:8px;flex-wrap:nowrap"><button class="go" id="rplP" style="min-width:92px">Pausar</button><select id="rplS" style="padding:6px;background:#1c242c;color:#f2e6c8;border:1px solid #c9a24a;border-radius:6px"><option value="4">4×</option><option value="8" selected>8×</option><option value="16">16×</option><option value="32">32×</option></select><input type="range" id="rplR" min="0" max="'+(F.length-1)+'" step="0.01" value="0" style="flex:1"><span id="rplT" style="font:13px monospace;min-width:90px;text-align:right"></span><button class="go alt" id="rplX">Fechar</button></div></div>';
 el.classList.add('on');const cv=el.querySelector('#rplC'),g=cv.getContext('2d');let pos=0,play=true,last=performance.now(),alive=true;
 const fmt=s=>(s/60|0)+':'+String(s%60|0).padStart(2,'0'),T=F[F.length-1].t;
 el.querySelector('#rplP').onclick=e=>{play=!play;e.target.textContent=play?'Pausar':'Tocar'};el.querySelector('#rplR').oninput=e=>{pos=+e.target.value};
 el.querySelector('#rplX').onclick=()=>{alive=false;el.classList.remove('on')};
 const draw=()=>{const W=cv.width=cv.clientWidth*(window.devicePixelRatio||1),H=cv.height=cv.clientHeight*(window.devicePixelRatio||1);g.setTransform(1,0,0,1,0,0);g.fillStyle='#0a1018';g.fillRect(0,0,W,H);
  const s=Math.min(W/N/2*.98,H/N*.98);g.setTransform(s,s/2,-s,s/2,W/2,(H-s*N)/2);g.imageSmoothingEnabled=false;if(MMBG2)g.drawImage(MMBG2,0,0);g.strokeStyle='rgba(201,162,74,.6)';g.lineWidth=.5;g.strokeRect(0,0,N,N);
  const i=Math.min(F.length-1,Math.floor(pos)),fa=F[i],fb=F[Math.min(F.length-1,i+1)],a=pos-i;
  for(let k=0;k<fa.b.length;k+=6){const tx=fa.b[k],ty=fa.b[k+1],sz=fa.b[k+2],tm=fa.b[k+3],fl=fa.b[k+4];g.fillStyle='rgba(0,0,0,.7)';g.fillRect(tx-.5,ty-.5,sz+1,sz+1);g.globalAlpha=fl&1?1:.45;g.fillStyle=TEAMC[tm]||'#999';g.fillRect(tx,ty,sz,sz);g.globalAlpha=1;if(fl&2){g.fillStyle='#fff';g.fillRect(tx+sz/2-.7,ty+sz/2-.7,1.4,1.4)}}
  const ub=new Map();for(let k=0;k<fb.u.length;k+=5)ub.set(fb.u[k],k);
  for(let k=0;k<fa.u.length;k+=5){let x=fa.u[k+1]/8,y=fa.u[k+2]/8;const j=ub.get(fa.u[k]);if(j!==undefined){x+=(fb.u[j+1]/8-x)*a;y+=(fb.u[j+2]/8-y)*a}const tm=fa.u[k+3],c=fa.u[k+4];g.fillStyle=isPl(tm)?shade(TEAMC[tm],1.35):'#ccc';const z=c===5||c===6?3:c===1?1.8:2.3;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x-z/2-.3,y-z/2-.3,z+.6,z+.6);g.fillStyle=isPl(tm)?shade(TEAMC[tm],1.35):'#ccc';g.fillRect(x-z/2,y-z/2,z,z)}
  g.setTransform(1,0,0,1,0,0);const dp=window.devicePixelRatio||1;g.font=(13*dp)+'px sans-serif';let yy=18*dp;for(let k=0;k<fa.p.length;k+=3){const tm=fa.p[k];g.fillStyle=TEAMC[tm];g.fillRect(10*dp,yy-10*dp,10*dp,10*dp);g.fillStyle='#f2e6c8';const cv2=RPL.civ&&RPL.civ[tm],cn=cv2&&CIVS[cv2]?CIVS[cv2].n:'';g.fillText((tm===ME?'Você':'Jogador '+(tm+1))+(cn?' · '+cn:'')+' · pop '+fa.p[k+1]+' · '+(AGES[fa.p[k+2]]||''),26*dp,yy);yy+=18*dp}
  el.querySelector('#rplT').textContent=fmt(fa.t+(fb.t-fa.t)*a)+' / '+fmt(T);el.querySelector('#rplR').value=pos};
 const tick=now=>{if(!alive||!el.classList.contains('on'))return;const d=Math.min(.1,(now-last)/1000);last=now;if(play){pos+=d*(+el.querySelector('#rplS').value)/RPL.step;if(pos>=F.length-1){pos=F.length-1;play=false;el.querySelector('#rplP').textContent='Tocar'}}try{draw()}catch(e){}requestAnimationFrame(tick)};requestAnimationFrame(tick)}
{const f=endGame;endGame=function(win,how){const r=f.apply(this,arguments);try{if(!IS_PC)return r;const row=document.querySelector('#endBox .row');if(row&&!document.getElementById('bRpl')&&RPL.fr.length>3){const b=document.createElement('button');b.className='go alt';b.id='bRpl';b.textContent='🎬 Replay';b.onclick=rplOpen;row.appendChild(b)}}catch(e){}return r}}

// ajuda F1: novos atalhos
{const f=openHelp;openHelp=function(){const r=f.apply(this,arguments);try{const tb=document.querySelector('#helpScr table');if(tb&&!tb.dataset.p122){tb.dataset.p122=1;const R2=(k,d)=>'<tr><td>'+k.split(' ').map(x=>'<kbd>'+x+'</kbd>').join(' ')+'</td><td>'+d+'</td></tr>';
 tb.insertAdjacentHTML('beforeend',R2('Shift + botão-dir','Enfileirar ordens (pontos de caminho, coletar, construir em sequência)')+R2('P → botão-dir','Patrulhar entre a posição atual e o ponto')+R2('N','Militar ocioso')+R2('R','Produção contínua no prédio selecionado')+R2('F3','Painel de FPS / ms / memória'))}}catch(e){}return r}}
if(/[?&]dev=1/.test(location.search))window.__P122={FIXS,RPL,setPatrol,repToggle,selectIdleMil,statsToggle,STATP};
// lembra a última unidade pedida em cada prédio (também no convidado, antes de chegar o estado do anfitrião)
{const f=runCode;runCode=function(code,b){try{if(b&&typeof code==='string'&&code.startsWith('t:')&&UT[code.slice(2)])b.lastTrain=code.slice(2)}catch(e){}return f.apply(this,arguments)}}
{const f=netSend;netSend=function(m){try{if(m&&m.t==='CMD'&&(m.c==='TRAIN_UNIT'||m.c==='CODE')&&typeof m.code==='string'&&m.code.startsWith('t:')&&m.b){const b=byId('bld',m.b);if(b&&UT[m.code.slice(2)])b.lastTrain=m.code.slice(2)}}catch(e){}return f.apply(this,arguments)}}
// ordens armadas (P / Q) não ficam presas: Q desarma P, trocar a seleção desarma as duas, nova partida zera
const ARM={k:''};function selKey(){return sel.length+':'+(sel[0]?(sel[0].s?'b':'u')+sel[0].id:'')+':'+(sel[sel.length-1]?sel[sel.length-1].id:'')}
addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase();if(k==='q'&&PATROL)PATROL=false},true);
{const f=render;render=function(){const r=f.apply(this,arguments);try{if(G){const k=selKey();if(PATROL||AMOVE){if(!ARM.k)ARM.k=k;else if(ARM.k!==k){if(PATROL||AMOVE)msg('Ordem cancelada: a seleção mudou.');PATROL=false;AMOVE=false;ARM.k=''}}else ARM.k=''}}catch(e){}return r}}
{const f=startGame;startGame=function(){PATROL=false;ARM.k='';return f.apply(this,arguments)}}
// barra de cima cabe em telas menores (1024–1200 px)
{const st=document.createElement('style');st.textContent='@media (max-width:1240px){#top{gap:3px!important;padding-left:4px!important;padding-right:4px!important}#top .res{font-size:11.5px!important;padding:1px 4px!important;gap:2px!important}#top .age{font-size:11.5px!important;padding:2px 6px!important;letter-spacing:0!important}#top .tbtn{padding:2px 5px!important;min-width:0!important}#bQual{font-size:0!important;padding:2px 6px!important}#bQual .gix{width:18px;height:18px;vertical-align:middle}}@media (max-width:1060px){#top .res{font-size:11px!important;padding:1px 3px!important}#top .tbtn{padding:1px 4px!important;font-size:12px!important}#top .age{font-size:11px!important;padding:2px 4px!important}}';document.head.appendChild(st)}
// Esc fecha a janela aberta de cima (ajuda, bônus, campanha, salvar, multijogador, replay, diagnóstico...)
const ESC_WIN=['rplScr','helpScr','bonScr','diagScr','saveBox','campBox','heroBox','netScr'];
function escVisible(el){if(!el)return false;const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0}
function escClose(){for(const id of ESC_WIN){const el=document.getElementById(id);if(!escVisible(el))continue;if(el.classList.contains('scr')&&!el.classList.contains('on'))continue;
 const bs=[...el.querySelectorAll('button')].filter(b=>escVisible(b));const b=bs.find(b=>/^(✕|×|x)$/i.test(b.textContent.trim())||/helpClose|Close|Fechar/i.test(b.id))||bs.find(b=>/^(Fechar|Voltar|Cancelar|OK|Continuar)\b/i.test(b.textContent.trim()));
 if(b){b.click();return true}if(el.classList.contains('scr')){el.classList.remove('on');return true}el.style.display='none';return true}
 // diálogos de escolha (era) com botão Cancelar
 const dl=[...document.querySelectorAll('.scr.on')].filter(s=>s.id!=='title'&&s.id!=='endScr'&&escVisible(s));for(const s of dl.reverse()){const b=[...s.querySelectorAll('button')].find(b=>/^Cancelar/i.test(b.textContent.trim())&&escVisible(b));if(b){b.click();return true}}return false}
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if((e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)))return;if(PATROL||AMOVE||(typeof placing!=='undefined'&&placing))return;if(escClose()){e.preventDefault();e.stopImmediatePropagation()}},true);
{const st=document.createElement('style');st.textContent='#ffa button:not(.on){color:#e8dcc0!important}#ffa button.on{background-image:linear-gradient(rgba(70,120,170,.6),rgba(30,60,95,.6))!important}';document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent='#godBox .gods{align-items:stretch}#godBox .god{display:flex!important;flex-direction:column;justify-content:flex-start;align-items:center}#godBox .god ul{align-self:stretch}#gCancel{display:inline-flex!important;align-items:center;justify-content:center;line-height:1}';document.head.appendChild(st)}
// ícones próprios para os guardiões celtas (antes usavam a máscara de demônio japonês)
if(UT.caldeirao)UT.caldeirao.ic='🍲';if(UT.brunab)UT.brunab.ic='🗿';

/*P122END*/

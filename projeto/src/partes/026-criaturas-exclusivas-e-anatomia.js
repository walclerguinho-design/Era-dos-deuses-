// ================= Criaturas exclusivas por deus (opção B): 3 por deus maior, 1 por deus menor, sem repetir na cultura =================
// Criaturas novas usam desenho PROVISÓRIO (base existente com outra cor) até ganharem arte própria, cultura por cultura.
{const N=[ // chave, nome, arquétipo, base de arte/habilidade, filtro, vida, ataque, alcance, velocidade, armadura
['aguiaz','Águia de Zeus','bird','aguia','hue-rotate(-20deg) saturate(.6) brightness(1.1)',340,18,4,2.4,1],['hecaton','Hecatônquiro, o Cem-Braços','giant','ciclope','brightness(.85) saturate(.7)',640,28,0,1.3,5],
['erinia','Erínia','giant','medusa','hue-rotate(200deg) brightness(.8)',320,18,4,2.2,1],['coruja','Coruja de Atena','bird','corvo','sepia(.8) brightness(1.4)',280,14,4,2.6,1],
['argos','Argos Panoptes','giant','ciclope','hue-rotate(90deg)',560,24,0,1.5,3],['dragis','Dragão Ismênio','serpent','hidra','hue-rotate(60deg)',520,24,0,1.8,3],
['pantera','Pantera de Dioniso','quad','jaguar','hue-rotate(250deg) brightness(1.3)',360,20,0,2.6,1],['corca','Corça de Cerineia','quad','bode','sepia(1) saturate(2) brightness(1.4)',300,15,0,3,1],
['lareira','Guardiã da Lareira','giant','gfogo','brightness(1.2)',380,16,4,1.8,2],['campe','Campe','scorp','escorpiao','hue-rotate(120deg)',560,26,0,1.6,4],['piton','Píton de Delfos','serpent','serpjade','hue-rotate(-60deg) brightness(.8)',540,24,0,1.7,3],
['escisis','Escorpiões de Ísis','scorp','omukade','sepia(1) hue-rotate(-20deg)',360,20,0,2.2,3],['milhafre','Milhafre de Ísis','bird','corvo','sepia(.7) brightness(1.2)',300,16,4,2.6,1],
['sernome','Serpente do Nome Secreto','serpent','wadjet','hue-rotate(40deg)',420,20,4,1.8,2],['gatora','Grande Gato de Rá','quad','gato','sepia(.5) brightness(1.2)',400,22,0,2.5,2],
['hiposet','Hipopótamo de Set','quad','petsuchos','hue-rotate(-30deg) brightness(.7)',620,24,0,1.4,5],['asno','Asno Selvagem de Set','quad','bode','brightness(.8) sepia(.4)',320,16,0,2.9,1],
['apis','Touro Ápis','quad','bode','brightness(.35) contrast(1.3)',560,24,0,1.9,4],['carmendes','Carneiro de Mendes','quad','bode','sepia(.6)',440,20,0,2.2,3],
['gatob','Gato Sagrado de Bastet','quad','gato','brightness(.6)',300,17,0,2.8,1],['leoasek','Leoa de Sekhmet','quad','leao','sepia(.4) saturate(1.4)',460,24,0,2.3,2],
['vacahat','Vaca Celeste de Hator','quad','bode','brightness(1.4) sepia(.3)',520,16,0,1.8,4,'valquiria'],['babuino','Babuíno de Thot','giant','vanara','sepia(.6) brightness(.9)',320,16,4,2.2,1],
['criosfinge','Criosfinge de Amon','quad','esfinge','hue-rotate(-20deg) brightness(.9)',520,24,0,1.7,4],['ammit','Ammit, a Devoradora','quad','petsuchos','hue-rotate(30deg) saturate(1.3)',560,26,0,1.8,3],
['sleipnir','Sleipnir','quad','kelpie','grayscale(1) brightness(1.1)',460,22,0,3,2],['guardbil','Guardião de Bilskírnir','giant','einheri','brightness(1.1)',520,22,0,1.6,4],
['jormun','Jörmungandr','serpent','nidhogg','hue-rotate(120deg)',640,26,0,1.5,4],['svadil','Svaðilfari','quad','kelpie','sepia(.6) brightness(.8)',520,22,0,2.4,3],
['skoll','Sköll e Hati','quad','lobo','sepia(.7) hue-rotate(-20deg) brightness(1.2)',380,20,0,2.8,1],['falcao','Falcão de Freya','bird','corvo','sepia(.6) brightness(1.3)',280,16,4,2.8,1],
['gulltop','Gulltoppr','quad','kelpie','sepia(1) saturate(2) brightness(1.3)',400,18,0,3,2],['glitnir','Guardião de Glitnir','giant','einheri','hue-rotate(180deg)',520,16,0,1.5,5],
['avenoa','Ave Marinha de Nóatún','bird','corvo','grayscale(1) brightness(1.6)',240,12,4,3,0],['garmr','Garmr, Cão de Hel','quad','cerbero','hue-rotate(160deg) brightness(.7)',460,24,0,2.4,2],
['landvidi','Sentinela de Landviði','giant','troll','hue-rotate(60deg)',420,22,0,2,2],['macas','Guardião das Maçãs','giant','einheri','sepia(.8) saturate(1.5)',360,14,4,1.8,2,'valquiria'],
['audhumla','Auðhumla','quad','bode','grayscale(1) brightness(1.5)',640,18,0,1.4,5],
['colibri','Colibri de Huitzilopochtli','bird','borboleta','hue-rotate(90deg)',260,15,4,3,0],['quetzalave','Ave Quetzal','bird','aguia','hue-rotate(100deg) saturate(1.5)',320,17,4,2.6,1],
['formiga','Formiga Negra de Quetzalcóatl','scorp','omukade','brightness(.4)',420,20,0,2.2,4],['peru','Peru de Jade (Chalchiuhtotolin)','bird','aguia','hue-rotate(140deg) brightness(.8)',380,18,0,2.2,2],
['serpchuva','Serpente da Chuva','serpent','serpjade','hue-rotate(80deg)',480,20,4,1.8,2],['xolo','Xoloitzcuintle','quad','lobo','grayscale(1) brightness(.5)',320,18,0,2.7,1],
['semeador','Semeador de Milho','giant','colossoP','sepia(.8) hue-rotate(20deg)',420,16,0,1.8,3,'valquiria'],['espmilho','Espírito do Milho','giant','espectro','sepia(1) saturate(2)',320,14,4,2,1,'valquiria'],
['dualidade','Espírito da Dualidade','giant','espectro','invert(.2) hue-rotate(180deg)',460,22,0,1.9,3],['guerest','Guerreiro Estelar (Centzon Huitznahua)','giant','gserpente','hue-rotate(200deg)',400,22,0,2.2,2],
['yatagarasu','Yatagarasu','bird','corvo','brightness(.6)',320,18,4,2.8,1],['galo','Galo de Tokoyo','bird','corvo','sepia(1) saturate(3) hue-rotate(-20deg)',260,14,0,2.8,1],
['shinme','Cavalo Sagrado de Ise','quad','kelpie','grayscale(1) brightness(1.7)',420,18,0,2.9,2],['orochi','Yamata no Orochi','serpent','hidra','hue-rotate(160deg) brightness(.8)',680,28,0,1.4,5],
['tempest','Espírito da Tempestade','giant','yurei','hue-rotate(200deg) brightness(1.2)',360,18,5,2.2,1,'banshee'],['ponte','Guardião da Ponte Flutuante','giant','oni','hue-rotate(160deg) brightness(1.2)',560,20,0,1.5,5],
['pessego','Espírito do Pessegueiro','giant','kappa','hue-rotate(-60deg) brightness(1.2)',340,14,4,2,1,'valquiria'],['pomba','Pomba de Hachiman','bird','corvo','grayscale(1) brightness(1.8)',240,12,4,3,0],
['guerespi','Guerreiro Espiritual','giant','yurei','sepia(.6)',420,22,0,2.2,2,'oni'],['raiju','Raijū','quad','kitsune','hue-rotate(200deg) saturate(2)',380,22,0,2.8,1],
['kamaitachi','Kamaitachi','quad','kitsune','grayscale(.6) brightness(.9)',300,20,0,3,1],['coelho','Coelho da Lua','quad','kitsune','grayscale(1) brightness(1.6)',260,12,0,3,0],
['gozuryu','Gozuryū, Dragão de Cinco Cabeças','serpent','ryu','hue-rotate(90deg)',620,24,4,1.6,4],['cervokas','Cervo Sagrado de Kashima','quad','bode','sepia(.8) brightness(1.2)',360,18,0,2.8,2],
['shikome','Yomotsu-shikome','giant','yurei','hue-rotate(90deg) brightness(.7)',360,20,0,2.6,1,'oni'],
['nandi','Nandi','quad','bode','grayscale(1) brightness(1.6)',600,22,0,1.7,5,'airavata'],['vasuki','Vasuki','serpent','naga','hue-rotate(160deg)',520,22,4,1.8,3],
['bhuta','Bhūta','giant','yaksha','hue-rotate(200deg) brightness(.7)',320,18,0,2.4,1,'rakshasa'],['shesha','Shesha (Ananta)','serpent','naga','grayscale(.5) brightness(1.4)',640,22,4,1.4,5],
['jatayu','Jatayu','bird','garuda','sepia(.6) brightness(.8)',380,20,0,2.6,2],['hamsa','Hamsa','bird','garuda','grayscale(1) brightness(1.8)',300,14,4,2.6,1],
['mushika','Mushika','quad','kitsune','grayscale(1) brightness(.7)',220,12,0,3.1,0],['gana','Gana','giant','yaksha','hue-rotate(40deg)',420,22,0,2,3],
['mayura','Pavão de Mayureshwar','bird','okin','hue-rotate(30deg)',340,18,4,2.6,1],['tigre','Tigre de Parvati','quad','simha','sepia(.7) saturate(2)',420,24,0,2.6,2],
['cavsurya','Cavalos de Surya','quad','kelpie','sepia(1) saturate(3) brightness(1.4)',440,22,0,3,2],['carnagni','Carneiro de Agni','quad','bode','sepia(1) saturate(2) hue-rotate(-20deg)',420,22,0,2.3,3],
['uluka','Uluka, Coruja de Lakshmi','bird','corvo','sepia(.9) brightness(1.4)',280,14,4,2.6,1],['chacais','Chacais de Kali','quad','lobo','brightness(.35)',340,20,0,2.8,1],
['caldeirao','Guardião do Caldeirão','giant','fomor','hue-rotate(-40deg) brightness(.9)',620,20,0,1.4,5,'valquiria'],['uaithne','Uaithne, a Harpa Viva','giant','banshee','sepia(1) saturate(2)',300,16,5,2,1],
['brunab','Guardião de Brú na Bóinne','giant','fomor','grayscale(.8) brightness(1.2)',560,22,0,1.5,4],['cavgaine','Cavalos de Gaine e Rea','quad','kelpie','sepia(.8) brightness(.9)',440,22,0,2.9,2],
['corvobat','Corvo da Batalha','bird','corvo','brightness(.5)',300,18,4,2.8,1],['loba','Loba da Morrígan','quad','cusith','hue-rotate(200deg) brightness(.6)',380,22,0,2.7,1],
['serpcarn','Serpente de Chifres de Carneiro','serpent','ddraig','hue-rotate(110deg)',500,20,0,1.8,3,'ere'],['cervo','Cervo de Cernunnos','quad','bode','sepia(.7) brightness(1.1)',380,18,0,2.8,2],
['touro','Touro de Gundestrup','quad','bode','brightness(.5)',600,24,0,1.8,4,'efon'],['ogham','Guardião do Ogham','giant','banshee','hue-rotate(60deg)',320,16,5,2,1],
['cavsolar','Cavalo Solar','quad','kelpie','sepia(1) saturate(3) brightness(1.6)',400,22,0,3,1],['eguaepona','Égua de Epona','quad','kelpie','grayscale(.7) brightness(1.3)',420,18,0,2.9,2],
['angui','Gigante Anguípede','giant','fomor','hue-rotate(160deg)',600,26,0,1.4,4],['golem','Golem da Forja','giant','fomor','grayscale(1) brightness(.8)',600,26,0,1.3,5],
['esprio','Espírito do Rio','giant','banshee','hue-rotate(-30deg)',320,14,4,2.2,1,'aroni'],['cwn','Cŵn Annwn','quad','cusith','grayscale(1) brightness(1.8)',360,20,0,2.8,1],
['agbo','Àgbò, Carneiro de Xangô','quad','efon','brightness(1.6) sepia(.4)',440,22,0,2.2,3],['cavxango','Cavalo de Xangô','quad','kelpie','sepia(.5) hue-rotate(-30deg) saturate(2)',440,22,0,2.9,2],
['afefe','Afẹ́fẹ́, Espírito do Vento','giant','aroni','grayscale(.8) brightness(1.5)',300,16,5,2.6,1,'banshee'],['aja','Ajá, Cão de Ogum','quad','cusith','sepia(.6) brightness(.9)',340,20,0,2.8,1],
['guerferro','Guerreiro de Ferro','giant','iroko','grayscale(1) brightness(.7)',560,24,0,1.6,5],['espforja','Espírito da Forja','giant','iroko','sepia(1) saturate(3) hue-rotate(-30deg)',400,20,4,1.8,2,'ddraig'],
['espaguas','Espírito das Águas','giant','aroni','hue-rotate(150deg)',320,14,4,2.2,1],['grpeixe','Grande Peixe','serpent','ere','hue-rotate(160deg) brightness(1.2)',480,20,0,1.9,3],
['conchas','Guardião das Conchas','giant','iroko','hue-rotate(180deg) brightness(1.3)',560,18,0,1.4,5],['igbin','Ìgbín, Caramujo Branco','quad','efon','grayscale(1) brightness(1.7)',720,16,0,1,7],
['pombab','Pomba Branca de Oxalá','bird','okin','grayscale(1) brightness(1.9)',260,12,4,3,0],['panob','Guardião do Pano Branco','giant','aroni','grayscale(1) brightness(1.8)',360,14,4,2,2],
['encruz','Guardião da Encruzilhada','giant','aroni','hue-rotate(-90deg) saturate(1.5)',300,18,0,3,1,'okin'],['palha','Guardião da Palha','giant','iroko','sepia(1) brightness(1.3)',440,16,0,1.8,3,'aroni'],
['guerrioba','Guerreira do Rio Obá','giant','aroni','hue-rotate(-140deg)',400,24,0,2.3,2,'ekun'],['lama','Espírito da Lama Primordial','giant','iroko','brightness(.5) sepia(.6)',520,18,0,1.4,4,'ggelo'],
['mensifa','Mensageiro de Ifá','bird','okin','hue-rotate(60deg)',260,12,4,3,0]];
 const ORIG=new Set(['lareira','guardbil','glitnir','landvidi','macas','semeador','espmilho','dualidade','espectro','fenixsolar','ponte','tempest','pessego','guerespi','caldeirao','brunab','ogham','cavsolar','golem','esprio','espaguas','conchas','panob','guerferro','espforja','encruz','palha','guerrioba','lama','mensifa']);
 for(const[k,n,arch,base,flt,hp,atk,rng,spd,arm,msk]of N){if(UT[k])continue;const pop=hp<300?2:hp<450?3:hp<600?4:5,B=UT[base]||{};
  UT[k]={cls:'myth',n,arch,col:B.col||'#888',hp,atk,rng,rate:rng?1.8:1.5,spd,arm,sp:'',pop,time:14+pop*3,sight:rng?9:8,r:.42+(pop-2)*.08,fly:arch==='bird',ic:B.ic||'✦',sc:B.sc,prov:1,
   cost:{f:Math.round((hp*.22+atk*2.5)/10)*10,g:Math.round((hp*.18+atk*3+rng*12)/10)*10,fav:Math.round(hp/32+atk/3)}};
  if(PRO_DEF[base]&&PRO_DRAW[base]){PRO_DEF[k]=Object.assign({},PRO_DEF[base]);PRO_DRAW[k]=recolor(PRO_DRAW[base],flt)}
  const S=MSK[msk||base];if(S)MSK[k]=Object.assign({},S)}
 for(const k of ORIG)if(UT[k])UT[k].orig=1;
 const RN={colosso:'Talos, Gigante de Bronze',fenix:'Benu',wadjet:'Uraeus',borboleta:'Borboleta de Xochiquetzal',cusith:'Failinis, o Cão de Lugh',kelpie:'Enbarr, Cavalo de Manannán',twrch:'Torc Triath, Rei dos Javalis',
  esfinge:'Esfinge de Hor-em-akhet',javali:'Hildisvíni',gmontanha:'Hrungnir',fenixsolar:'Ave de Fogo do Quinto Sol',lobo:'Fenrir',corvo:'Corvos Huginn e Muninn',bode:'Bodes de Thor',gato:'Gatos de Freya',aguia:'Águia de Tenochtitlan',naga:'Kāliya',sombra:'Sombra dos Mortos',ra:'Rã de Tláloc',serpenteE:'Serpente Emplumada (emblema de Quetzalcóatl)'};
 for(const k in RN)if(UT[k])UT[k].n=RN[k];
 const MAJ={zeus:['ciclope','aguiaz','hecaton'],poseidon:['hipocampo','tritao','minotauro'],hades:['cerbero','sombra','erinia'],atena:['pegaso','medusa','coruja'],
  ra:['escaravelho','esfinge','gatora'],isis:['escisis','milhafre','sernome'],set:['animalset','hiposet','asno'],osiris:['fenix','apis','carmendes'],
  odin:['corvo','sleipnir','valquiria'],thor:['bode','gmontanha','guardbil'],loki:['jormun','svadil','skoll'],freya:['gato','javali','falcao'],
  huitzi:['xiuhcoatl','colibri','aguia'],quetzal:['serpenteE','quetzalave','formiga'],tezca:['cipactli','espectro','peru'],tlaloc:['ahuizotl','ra','serpchuva'],
  amaterasu:['yatagarasu','galo','shinme'],susanoo:['orochi','oni','tempest'],izanagi:['ponte','komainu','pessego'],hachiman:['pomba','tengu','guerespi'],
  shiva:['nandi','vasuki','bhuta'],vishnu:['garuda','shesha','jatayu'],brahma:['hamsa','rakshasa','yaksha'],ganesha:['mushika','gana','mayura'],
  dagda:['caldeirao','uaithne','brunab'],lugh:['cusith','fomor','cavgaine'],morrigan:['corvobat','banshee','loba'],cernunnos:['serpcarn','cervo','touro'],
  xango:['agbo','cavxango','afefe'],ogum:['aja','guerferro','espforja'],iemanja:['espaguas','grpeixe','conchas'],oxala:['igbin','pombab','panob']};
 const MIN={hermes:'argos',ares:'dragis',apolo:'grifo',dioniso:'pantera',hefesto:'colosso',artemis:'corca',heracles:'leao',hestia:'lareira',cronos:'campe',gaia:'piton',
  bast:'gatob',anubis:'anubita',sekhmet:'leoasek',hator:'vacahat',horus:'vingador',thot:'babuino',amon:'criosfinge',hapi:'petsuchos',aton:'wadjet',maat:'ammit',
  heimdall:'gulltop',forseti:'glitnir',skadi:'ggelo',njord:'avenoa',tyr:'lobo',hel:'garmr',vidar:'landvidi',idun:'macas',surtr:'gfogo',ymir:'audhumla',
  xochi:'borboleta',chalchi:'serpjade',mictlan:'xolo',xipe:'semeador',tonatiuh:'fenixsolar',coyol:'guerest',tepeyollotl:'jaguar',centeotl:'espmilho',ometeotl:'dualidade',tlaltecuhtli:'tzitzimitl',
  inari:'kitsune',ebisu:'kappa',raijin:'raiju',fujin:'kamaitachi',ryujin:'ryu',tsukuyomi:'coelho',bishamon:'omukade',benzaiten:'gozuryu',takemikazuchi:'cervokas',izanami:'shikome',
  parvati:'tigre',surya:'cavsurya',hanuman:'vanara',agni:'carnagni',durga:'simha',varuna:'makara',indra:'airavata',lakshmi:'uluka',kali:'chacais',krishna:'naga',
  brigid:'twrch',ogma:'ogham',belenus:'cavsolar',epona:'eguaepona',manannan:'kelpie',taranis:'angui',nuada:'ddraig',goibniu:'golem',danu:'esprio',arawn:'cwn',
  oxum:'okin',oxossi:'ekun',oya:'efon',ossaim:'aroni',exu:'encruz',oxumare:'ere',obaluaie:'palha',oba:'guerrioba',nana:'lama',orunmila:'mensifa'};
 for(const g in MAJ)if(GODS[g])GODS[g].creatures=MAJ[g].slice();
 for(const g in MIN)if(GODS[g])GODS[g].myth=MIN[g];
 for(const k of['cila','escila','hidra','quimera','centauro','manticora','mumia','escorpiao','colossoP','troll','einheri','nidhogg','esqueleto','nue','yurei','asura','iroko','serpente','gserpente'])if(UT[k])UT[k].reserve=1;
 for(const c in CIVS){const L=[];for(const g of CIVS[c].majors)L.push(...(GODS[g].creatures||[]));for(const a in CIVS[c].minors)for(const g of CIVS[c].minors[a])L.push(GODS[g].myth);for(const k of L)if(UT[k]&&!UT[k].civ)UT[k].civ=c}}
// verificação só de leitura: repetição na cultura, deus sem criatura, criatura inexistente, sem cultura, sem deus (fora da reserva), nomes repetidos, sem desenho
function auditCriaturas(){const R=[],seen={},used={};
 for(const c in CIVS){const by={};const add=(g,k)=>{if(!k){R.push({ok:false,area:'criaturas',msg:CIVS[c].n+': '+GODS[g].n+' sem criatura'});return}
   if(!UT[k]){R.push({ok:false,area:'criaturas',msg:GODS[g].n+': criatura inexistente "'+k+'"'});return}(by[k]=by[k]||[]).push(GODS[g].n);used[k]=1};
  for(const g of CIVS[c].majors){const L=GODS[g].creatures||[];if(L.length!==3)R.push({ok:false,area:'criaturas',msg:GODS[g].n+': deus maior deve ter 3 criaturas (tem '+L.length+')'});L.forEach(k=>add(g,k))}
  for(const a in CIVS[c].minors)for(const g of CIVS[c].minors[a])add(g,GODS[g].myth);
  for(const k in by)R.push(by[k].length>1?{ok:false,area:'criaturas',msg:CIVS[c].n+': '+UT[k].n+' repetida em '+by[k].join(', ')}:{ok:true,area:'criaturas',msg:CIVS[c].n+': '+UT[k].n+' exclusiva de '+by[k][0]})}
 for(const k in UT){const u=UT[k];if(u.cls!=='myth')continue;
  if(!used[k]&&!u.reserve&&!u.summon)R.push({ok:false,area:'criaturas',msg:u.n+' sem deus e fora da reserva'});
  if(used[k]&&!u.civ)R.push({ok:false,area:'criaturas',msg:u.n+' sem cultura'});
  if(used[k]&&!PRO_DRAW[k])R.push({ok:false,area:'criaturas',msg:u.n+' sem desenho'});
  if(used[k]){if(seen[u.n])R.push({ok:false,area:'criaturas',msg:'Nome repetido: '+u.n});seen[u.n]=1}}
 return R}
{const aO=auditoria;auditoria=function(quiet){const r=aO(quiet);try{const X=auditCriaturas();r.items=r.items.concat(X);const f=X.filter(i=>!i.ok);r.fails=r.fails.concat(f);r.total=r.items.length;r.ok=r.total-r.fails.length}catch(e){}return r}}

// ================= p89: anatomia procedural própria (sem recolor) para criaturas que usavam o desenho de outra =================
const CK=(()=>{const PI=Math.PI,rn=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G3=(x,x0,y0,x1,y1,C)=>lg(x,x0,y0,x1,y1,[C[0],C[1],C[2]]),R3=(x,cx,cy,r,C)=>rg(x,cx,cy,r,[C[0],C[1],C[2]]);
const sh=(c,k)=>c[0]==='#'&&c.length===7?shade(c,k):c,A=(c,a)=>c[0]==='#'&&c.length===7?c+Math.round(a*255).toString(16).padStart(2,'0'):c;
const clipDo=(x,f)=>{x.save();x.clip();f();x.restore()};
const stroke=(x,col,w,pts)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];p.length===4?x.quadraticCurveTo(p[0],p[1],p[2],p[3]):p.length===6?x.bezierCurveTo(...p):x.lineTo(p[0],p[1])}x.stroke()};
const line2=(x,col,w,pts)=>{stroke(x,OL,w+1.6,pts);stroke(x,col,w,pts)};
const eye=(x,ex,ey,r,S)=>{if(S.glow){glowEye(x,ex,ey,r,S.glow);return}ell(x,ex,ey,r,r*.85);x.fillStyle=S.eyeC||'#1a1008';x.fill();ell(x,ex+r*.3,ey-r*.3,r*.35,r*.35);x.fillStyle='#fff';x.fill()};
function texture(x,k,bx,by,bw,bh,C,sd){sd=sd||3;const d=C[2];
 if(k==='spots'||k==='rosette'||k==='dapple'){for(let i=0;i<16;i++){const px=bx+rn(sd+i)*bw,py=by+rn(sd+i*3.1)*bh,r=1.3+rn(sd+i*7)*2.3;ell(x,px,py,r,r*.8);if(k==='rosette'){x.strokeStyle=d;x.lineWidth=1.1;x.stroke()}else{x.fillStyle=k==='dapple'?'rgba(255,255,255,.35)':A(d,.7);x.fill()}}}
 else if(k==='stripes'){x.strokeStyle=A(d,.85);x.lineWidth=2;for(let i=0;i<9;i++){const px=bx+bw*(.08+i*.1);x.beginPath();x.moveTo(px,by);x.quadraticCurveTo(px+4,by+bh*.4,px-2,by+bh*.7);x.stroke()}}
 else if(k==='scales'||k==='feather'){x.strokeStyle=A(d,.5);x.lineWidth=.8;for(let r=0;r<bh;r+=4)for(let c=(r/4%2)*3;c<bw;c+=6){x.beginPath();k==='scales'?x.arc(bx+c,by+r,3,0,PI):(x.moveTo(bx+c-2.5,by+r-1),x.lineTo(bx+c,by+r+1.5),x.lineTo(bx+c+2.5,by+r-1));x.stroke()}}
 else if(k==='stone'){x.strokeStyle='rgba(20,14,10,.5)';x.lineWidth=1;for(let i=0;i<8;i++){let px=bx+rn(sd+i)*bw,py=by+rn(sd+i*2)*bh;x.beginPath();x.moveTo(px,py);for(let j=0;j<3;j++){px+=(rn(sd+i*9+j)-.5)*10;py+=4+rn(sd+j)*4;x.lineTo(px,py)}x.stroke()}for(let i=0;i<6;i++){ell(x,bx+rn(sd+i*5)*bw,by+rn(sd+i*11)*bh,3,2);x.fillStyle='rgba(255,255,255,.12)';x.fill()}}
 else if(k==='metal'){x.fillStyle='rgba(255,255,255,.22)';x.fillRect(bx,by+bh*.25,bw,bh*.08);x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<10;i++){ell(x,bx+rn(sd+i)*bw,by+rn(sd+i*4)*bh,.9,.9);x.fill()}x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.8;for(let r=by+6;r<by+bh;r+=9){x.beginPath();x.moveTo(bx,r);x.lineTo(bx+bw,r);x.stroke()}}
 else if(k==='bark'||k==='straw'){x.strokeStyle=k==='straw'?'rgba(120,80,20,.55)':'rgba(40,24,10,.5)';x.lineWidth=k==='straw'?.7:1.1;for(let i=0;i<(k==='straw'?26:12);i++){const px=bx+rn(sd+i)*bw;x.beginPath();x.moveTo(px,by);x.bezierCurveTo(px+3,by+bh*.3,px-3,by+bh*.6,px+1,by+bh);x.stroke()}}
 else if(k==='water'){x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1;for(let r=by+4;r<by+bh;r+=6){x.beginPath();for(let c=0;c<=bw;c+=4)x.lineTo(bx+c,r+Math.sin(c*.4+r)*1.6);x.stroke()}}
 else if(k==='wool'||k==='cowrie'){for(let i=0;i<22;i++){const px=bx+rn(sd+i)*bw,py=by+rn(sd+i*6)*bh;ell(x,px,py,k==='wool'?2.4:1.6,k==='wool'?2.1:1);x.fillStyle=k==='wool'?'rgba(255,255,255,.38)':'#fbf6e6';x.fill();if(k==='cowrie'){x.strokeStyle='#8a7a5a';x.lineWidth=.5;x.beginPath();x.moveTo(px-1,py);x.lineTo(px+1,py);x.stroke()}}}
 else if(k==='eyes'){for(let i=0;i<14;i++){const px=bx+rn(sd+i)*bw,py=by+rn(sd+i*5)*bh;ell(x,px,py,2,1.3);x.fillStyle='#fff6d0';x.fill();ell(x,px,py,.8,.8);x.fillStyle='#2a60c0';x.fill()}}
 else if(k==='runes'){x.strokeStyle='#8ff0ff';x.lineWidth=1;x.shadowColor='#8ff0ff';x.shadowBlur=4;for(let i=0;i<6;i++){const px=bx+rn(sd+i)*bw,py=by+rn(sd+i*3)*bh;x.beginPath();x.moveTo(px,py);x.lineTo(px,py+5);x.moveTo(px,py+1);x.lineTo(px+2.5,py-1);x.stroke()}x.shadowBlur=0}
 else if(k==='spiral'){x.strokeStyle='rgba(30,20,10,.55)';x.lineWidth=1.1;for(let i=0;i<3;i++){const cx=bx+bw*(.25+i*.25),cy=by+bh*(.35+(i%2)*.25);x.beginPath();for(let t=0;t<12;t+=.3){const r=t*.45;x.lineTo(cx+Math.cos(t)*r,cy+Math.sin(t)*r)}x.stroke()}}
 else if(k==='fur'){x.strokeStyle=A(d,.45);x.lineWidth=.8;for(let i=0;i<24;i++){const px=bx+rn(sd+i)*bw,py=by+rn(sd+i*2)*bh;x.beginPath();x.moveTo(px,py);x.lineTo(px-2,py+3);x.stroke()}}
 else if(k==='band'){}}
// ---------------- QUADRÚPEDE ----------------
function qLegs(x,F,S,L,H,D,by,far){const C=S.C,k=far?.7:1,n=(S.legs||4)/4,lw=S.lw||1;
 for(const[hx0,front]of[[-L*.62,0],[L*.58,1]])for(let j=0;j<n;j++){const off=(n>1?(j-(n-1)/2)*L*.24:0)+(far?-3:0),sw=(front?(far?F.leg2:F.leg):(far?F.leg:F.leg2))*(j%2?-1:1);
  const hip=[hx0+off,by+D*.35],foot=[hip[0]+sw*7*(S.H||1)+(front?2:0),-2],kn=[hip[0]+(front?3:-5)+sw*3,hip[1]+(foot[1]-hip[1])*.5];
  const w0=D*.5*lw,w1=D*.28*lw,w2=D*.21*lw;limb(x,hip,kn,w0,w1,lg(x,hip[0]-w0,0,hip[0]+w0,0,[sh(C[2],k),sh(C[1],k),sh(C[0],k)]),1);limb(x,kn,foot,w1,w2,sh(S.legC||C[1],k*.95),1);
  const f=S.feet||'paw';if(f==='hoof'){pth(x,[[foot[0]-w2-.6,foot[1]-1],[foot[0]+w2+.6,foot[1]-1],[foot[0]+w2+1.6,foot[1]+2.4],[foot[0]-w2-.8,foot[1]+2.4]]);fst(x,sh(S.hoofC||'#3a2a1a',k),.8)}
  else if(f==='pad'){ell(x,foot[0],foot[1]+1,w2+2,2.6);fst(x,sh(C[2],k),.9)}
  else{ell(x,foot[0]+1.5,foot[1]+1,w2+2.2,2.6);fst(x,sh(S.legC||C[1],k),.9);x.fillStyle=f==='claw'?'#2a1a10':'#f4ead6';for(let i=0;i<3;i++){x.beginPath();x.moveTo(foot[0]+2+i*1.8,foot[1]+2);x.lineTo(foot[0]+3.6+i*1.8,foot[1]+(f==='claw'?5.5:4.2));x.lineTo(foot[0]+4+i*1.8,foot[1]+2);x.fill()}}}}
function qTail(x,F,S,tx,ty){const t=S.tail||'thin',C=S.C,TC=S.TC||C[1];if(t==='none')return;x.save();x.translate(tx,ty);x.rotate(F.walk?Math.sin(F.ph)*.18:0);
 if(t==='thin'||t==='rat'){line2(x,t==='rat'?'#d8a0a0':TC,t==='rat'?1.6:2.8,[[0,0],[-12,4,-18,-6,-16,-16]]);if(S.tuft){furEll(x,-16,-19,3.6,5,7,.3,.3);fst(x,S.tuft,.8)}}
 else if(t==='bushy'){pth(x,[[0,-2],[-14,-11,-26,-7],[-31,1],[-20,6,-8,5],[0,3]]);fst(x,G3(x,0,0,-30,0,[TC,C[1],S.TT||C[0]]),1)}
 else if(t==='horse'){for(let i=0;i<6;i++)line2(x,S.MC||C[2],1.6,[[0,i*.8-2],[-8,4+i,-8-i*1.4,18+i*1.2]])}
 else if(t==='tuft'){line2(x,TC,1.8,[[0,0],[-5,8,-6,16]]);furEll(x,-6,19,2.8,4,6,.3,0);fst(x,S.tuft||C[2],.8)}
 else if(t==='short'){pth(x,[[0,-2],[-7,-6],[-5,2]]);fst(x,TC,.8)}
 else if(t==='pom'){furEll(x,-2,-1,4.2,4,8,.25,0);fst(x,S.TT||'#ffffff',.8)}
 else if(t==='croc'||t==='fish'){pth(x,[[0,-6],[-16,-4,-30,4],[-18,5,0,6]]);fst(x,G3(x,0,-6,0,6,C),1);if(t==='fish'){pth(x,[[-28,3],[-38,-6],[-35,4],[-38,13]]);fst(x,S.finC||C[0],.9)}}
 else if(t==='fire'){for(let i=0;i<3;i++){pth(x,[[0,i-2],[-10,-8-i*3,-18+i*2,-14-i*4],[-12,-4,0,i+2]]);fst(x,['#ffd040','#ff8020','#e03010'][i],0)}}
 else if(t==='bolt'){x.shadowColor='#bfe8ff';x.shadowBlur=6;line2(x,'#e8f8ff',2,[[0,0],[-6,-6],[-3,-8],[-11,-16],[-8,-17],[-16,-26]]);x.shadowBlur=0}
 else if(t==='forked'){line2(x,TC,2.4,[[0,0],[-10,2,-16,-6]]);line2(x,TC,1.6,[[-16,-6],[-19,-10]]);line2(x,TC,1.6,[[-16,-6],[-20,-4]])}
 x.restore()}
function qHead(x,F,S,hx,hy,at){const C=S.HC||S.C,op=at===2?1:at===1?.35:0;x.save();x.translate(hx,hy);const hs=(S.hs||1)*1.35;x.scale(hs,hs);x.rotate((S.hr||0)+(at===2?.1:at===1?-.16:0));
 const jaw=(len,col)=>{x.save();x.translate(2,3);x.rotate(op*.45);pth(x,[[0,0],[len,0],[len-1,2.6],[0,3]]);fst(x,col,.8);if(op){x.fillStyle='#fff';for(let i=0;i<3;i++){x.beginPath();x.moveTo(len-2-i*3,0);x.lineTo(len-1.3-i*3,-1.6);x.lineTo(len-.6-i*3,0);x.fill()}}x.restore()};
 const ears=(a,b,inner)=>{pth(x,a);fst(x,S.earCol||C[2],.8);pth(x,b);fst(x,S.earCol||C[1],.8);if(inner){pth(x,[[b[0][0]+1,b[0][1]],[b[1][0],b[1][1]+3],[b[2][0]-1,b[2][1]]]);fst(x,inner,0)}};
 switch(S.head){
 case'canine':ears([[-5,-4],[-7,-14],[-1,-6]],[[-1,-5],[0,-15],[3,-5]],S.earC);ell(x,0,0,7,6);fst(x,R3(x,0,-1,8,C),1);jaw(11,C[1]);pth(x,[[3,-4],[14,-1],[15,2],[12,3],[3,4]]);fst(x,lg(x,3,0,15,0,[C[0],C[1]]),1);ell(x,14.6,-.4,1.6,1.3);fst(x,'#1a1008',.4);eye(x,3,-2,1.2,S);break;
 case'feline':ears([[-5,-3],[-7,-12],[-1,-6]],[[0,-6],[2,-13],[5,-5]],'#e8a8a0');ell(x,0,0,8,7.2);fst(x,R3(x,0,-1,9,C),1.1);jaw(9,C[1]);ell(x,7,2.4,5,4);fst(x,lg(x,7,-2,7,6,[S.muz||'#f6ead0',C[0]]),.9);pth(x,[[10.4,-.2],[12.4,.4],[11,2]]);fst(x,'#c87878',.5);
  x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(10,2.4+i);x.lineTo(19,1+i*2.2);x.stroke()}eye(x,4,-2.2,1.3,Object.assign({eyeC:'#a07a10'},S));break;
 case'bovine':ell(x,-6,-3,5,2.1,-.3);fst(x,C[1],.8);pth(x,[[-7,-6],[4,-7],[11,1],[12,7],[6,9],[-5,6]]);fst(x,R3(x,0,-2,12,C),1.1);ell(x,10,5,4.6,3.8);fst(x,S.muz||'#c89a88',.9);ell(x,12,4,.9,.7);x.fillStyle='#2a1010';x.fill();if(S.blaze){pth(x,[[-2,-6],[3,-6],[1,0]]);fst(x,S.blaze,0)}eye(x,2,-2,1.2,S);break;
 case'equine':pth(x,[[-3,-7],[-2,-15],[1,-7]]);fst(x,C[1],.8);pth(x,[[-5,-7],[3,-8],[15,3],[15,8],[9,10],[-6,3]]);fst(x,R3(x,1,-2,13,C),1.1);ell(x,14,6,1,.8);x.fillStyle='#1a1008';x.fill();furEll(x,-1,-8,3.5,2.4,6,.3,.4);fst(x,S.MC||C[2],.6);if(S.blaze){pth(x,[[2,-7],[5,-6],[14,4],[12,5]]);fst(x,S.blaze,0)}eye(x,2,-2.6,1.2,S);break;
 case'cervine':ell(x,-5,-6,5,2,-.6);fst(x,C[1],.8);pth(x,[[-5,-6],[3,-6],[12,2],[12,5],[7,7],[-5,3]]);fst(x,R3(x,0,-2,11,C),1);ell(x,12,3,1.4,1.2);fst(x,'#1a1008',.3);eye(x,2,-2,1.3,S);break;
 case'ovine':furEll(x,-1,-1,8,7,10,.2,0);fst(x,S.WC||'#f0ead8',1);pth(x,[[1,-3],[11,1],[11,5],[3,6]]);fst(x,C[1],.9);eye(x,4,-1,1.1,S);break;
 case'rodent':ell(x,-3,-8,5,5.5);fst(x,C[1],.9);ell(x,-3,-8,3,3.4);fst(x,'#e8a8a8',0);pth(x,[[-6,-5],[2,-6],[13,1],[12,3],[-5,4]]);fst(x,R3(x,0,-2,10,C),1);ell(x,13,1,1.2,1);fst(x,'#e07a8a',.3);x.strokeStyle='rgba(30,20,10,.6)';x.lineWidth=.4;for(let i=0;i<3;i++){x.beginPath();x.moveTo(11,2);x.lineTo(20,i*2-1);x.stroke()}eye(x,4,-1.5,1.3,S);break;
 case'lago':for(const[a,r]of[[-4,-.25],[0,.12]]){ell(x,a,-14,2.6,9,r);fst(x,C[1],.8);ell(x,a,-14,1.2,6.5,r);fst(x,'#f0b8c0',0)}ell(x,0,0,7,6);fst(x,R3(x,0,-1,8,C),1);ell(x,6,1.4,3.4,3);fst(x,C[0],.6);ell(x,9,.6,1,.8);fst(x,'#e07a8a',0);eye(x,2.6,-1.6,1.3,S);break;
 case'hippo':ell(x,-5,-9,2,1.6);fst(x,C[1],.6);pth(x,[[-8,-8],[6,-9],[16,-3],[17,4],[-7,6]]);fst(x,R3(x,2,-3,16,C),1.2);x.save();x.translate(-2,4);x.rotate(op*.6);pth(x,[[0,0],[18,0],[17,6],[0,5]]);fst(x,C[1],1);if(op){pth(x,[[1,0],[16,0],[15,3],[2,3]]);fst(x,'#c86070',0);x.fillStyle='#fff6e0';x.fillRect(13,-3,2,4);x.fillRect(4,-3,2,4)}x.restore();ell(x,15,-3,1.4,1);fst(x,'#3a1a1a',0);eye(x,1,-8,1.4,S);break;
 case'croc':x.save();x.translate(-3,1);x.rotate(op*.45);pth(x,[[0,0],[24,0],[23,3],[0,4]]);fst(x,C[1],.9);x.restore();pth(x,[[-5,-6],[4,-5],[24,-1],[24,1],[-4,1]]);fst(x,G3(x,0,-6,0,1,C),1);x.fillStyle='#fff8e0';for(let i=0;i<6;i++){x.beginPath();x.moveTo(6+i*3,1);x.lineTo(7+i*3,3);x.lineTo(8+i*3,1);x.fill()}ell(x,1,-6,2.6,2.2);fst(x,C[1],.8);eye(x,1.4,-6.4,1.2,S);if(S.trunk){line2(x,C[1],3.2,[[22,-1],[30,0,30,8,26,10]])}break;
 case'boar':furEll(x,-3,-6,7,3,8,.5,-.3);fst(x,C[2],.6);pth(x,[[-7,-7],[4,-6],[12,0],[13,5],[-6,5]]);fst(x,R3(x,0,-2,11,C),1.1);ell(x,13,2.6,1.6,2.8);fst(x,'#d8a0a0',.7);pth(x,[[9,4],[13,-2],[11,4]]);fst(x,'#fff8e0',.6);pth(x,[[-4,-6],[-7,-11],[-1,-6]]);fst(x,C[1],.7);eye(x,3,-2,1.1,S);break;
 case'dragon':pth(x,[[-6,-6],[6,-5],[18,0],[18,3],[6,5],[-5,4]]);fst(x,R3(x,2,-2,14,C),1.1);jaw(15,C[1]);for(let i=0;i<4;i++){pth(x,[[-4+i*3,-5],[-6+i*3,-10],[-1+i*3,-5]]);fst(x,S.HN||'#e8d8a0',.5)}eye(x,5,-2,1.2,S);break;
 case'weasel':ears([[-4,-4],[-5,-9],[-1,-5]],[[-1,-5],[0,-10],[2,-5]],'#e8a8a0');pth(x,[[-6,-4],[3,-5],[13,0],[12,3],[-5,4]]);fst(x,R3(x,0,-1,10,C),1);ell(x,12.6,.4,1.2,1);fst(x,'#1a1008',0);ell(x,4,2.4,4,1.8);fst(x,S.muz||'#fff4e0',0);eye(x,3,-1.6,1.1,S);break;
 }
 const H=S.horn,HC=S.HN||'#efe2bc';
 if(H==='bull'){for(const s of[0,1]){pth(x,[[-2+s*3,-6],[-9+s*4,-11,-2+s*4,-18],[0+s*4,-16,1+s*3,-7]]);fst(x,lg(x,0,-18,0,-6,['#fffaf0',HC,'#8a7a5a']),.8)}}
 else if(H==='lyre'){pth(x,[[-2,-6],[-11,-13,-5,-24],[-3,-23,0,-7]]);fst(x,HC,.8);pth(x,[[2,-6],[11,-13,5,-24],[4,-23,4,-7]]);fst(x,HC,.8)}
 else if(H==='ram'){x.lineCap='round';for(const[w,c]of[[5.2,OL],[3.6,HC]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();for(let t=0;t<5.4;t+=.2){const r=7.5-t*1.05;x.lineTo(-3+Math.cos(t+PI*1.2)*r*1.1,-2+Math.sin(t+PI*1.2)*r)}x.stroke()}}
 else if(H==='wavy'){for(const s of[-1,1]){line2(x,HC,2.4,[[0,-6],[s*5,-9],[s*9,-6],[s*13,-10],[s*17,-7]])}}
 else if(H==='antler'||H==='gold'){const c=H==='gold'?'#f0c040':'#d8c49a';line2(x,c,2,[[-1,-6],[-6,-14,-10,-24]]);line2(x,c,1.5,[[-5,-13],[-1,-19]]);line2(x,c,1.5,[[-8,-19],[-4,-25]]);line2(x,c,1.5,[[-9,-21],[-15,-26]]);line2(x,c,1.8,[[2,-6],[2,-14,6,-22]]);line2(x,c,1.3,[[3,-13],[8,-15]])}
 else if(H==='goat'){line2(x,HC,2.6,[[-1,-6],[-6,-16,-14,-14]])}
 else if(H==='straight'){line2(x,HC,2.4,[[-1,-6],[-5,-16],[-6,-22]]);line2(x,HC,2,[[2,-6],[1,-16],[2,-21]])}
 else if(H==='one'){line2(x,HC,2.6,[[1,-6],[2,-12],[1,-16]])}
 if(S.disk){const g=x.createRadialGradient(-1,-26,1,-1,-26,7);g.addColorStop(0,'#fff0a0');g.addColorStop(.6,'#ff7a20');g.addColorStop(1,'#b02010');ell(x,-1,-25,6,6);fst(x,g,.8);if(S.disk==='uraeus'){pth(x,[[-1,-19],[1,-23],[2,-19]]);fst(x,'#2a8a4a',.5)}}
 if(S.moon){x.save();x.translate(-1,-24);x.fillStyle='#f6f0d0';x.beginPath();x.arc(0,0,5.5,0,7);x.fill();x.fillStyle='rgba(0,0,0,0)';x.restore()}
 if(S.comb){for(let i=0;i<3;i++){x.save();x.translate(0,-9);x.rotate(-.5+i*.5);x.fillStyle=['#e8e0c0','#5a5a62','#c0c0c8'][i];x.fillRect(-1,-8,2,8);x.restore()}}
 if(S.glowmark){ell(x,1,-5,1.6,1.6);fst(x,S.glowmark,.4)}
 x.restore()}
function qMane(x,F,S,nb,hx,hy,D){const M=S.MC||S.C[2];
 if(S.mane==='lion'){furEll(x,hx-3,hy+1,D*1.35,D*1.45,16,.22,.2);fst(x,rg(x,hx-4,hy-2,D*1.6,[S.MA||M,M,sh(M,.55)]),1.1)}
 else if(S.mane==='curls'){for(let i=0;i<9;i++){const t=i/8,px=nb[0]+(hx-nb[0])*t-3,py=nb[1]+(hy-nb[1])*t-D*.5;ell(x,px,py,3.4,3.4);fst(x,M,.7);x.strokeStyle=sh(M,.5);x.lineWidth=.7;x.beginPath();x.arc(px,py,1.8,0,4.5);x.stroke()}}
 else if(S.mane==='fire'){for(let i=0;i<7;i++){const t=i/6,px=nb[0]+(hx-nb[0])*t-2,py=nb[1]+(hy-nb[1])*t-D*.45;pth(x,[[px-3,py+2],[px-5,py-9,px+1,py-12],[px,py-5,px+3,py+2]]);fst(x,i%2?'#ffb030':'#ff5a10',0)}}
 else{pth(x,[[nb[0]-4,nb[1]-D*.4],[hx-5,hy-6],[hx-1,hy-8],[nb[0]+4,nb[1]-D*.7]]);fst(x,M,.9);x.strokeStyle=sh(M,.6);x.lineWidth=.6;for(let i=0;i<6;i++){const t=i/5;x.beginPath();x.moveTo(nb[0]-4+(hx-nb[0])*t,nb[1]-D*.4+(hy-nb[1])*t);x.lineTo(nb[0]-7+(hx-nb[0])*t,nb[1]-D*.2+(hy-nb[1])*t);x.stroke()}}}
function wingPair(x,F,S,sx,sy,near){const W=S.W||S.C,k=near?1:.72,fl=F.walk?Math.sin(F.ph*2):F.atk===1?1:F.atk===2?-.4:.35,sp=34*(S.span||1);const tx=sx-sp*.55-(near?0:4),ty=sy-sp*.85*fl-4;
 if(S.bat){pth(x,[[sx,sy],[sx-sp*.15,sy-sp*.5*fl-6,tx,ty],[tx-sp*.1,ty+sp*.25,tx+sp*.1,ty+sp*.32],[sx-sp*.25,sy+2,sx-sp*.2,sy+6],[sx-4,sy+4]]);fst(x,G3(x,sx,sy,tx,ty,[sh(W[0],k),sh(W[1],k),sh(W[2],k)]),1);x.strokeStyle=sh(W[2],k*.7);x.lineWidth=1;for(let i=1;i<4;i++){x.beginPath();x.moveTo(tx,ty);x.lineTo(sx-sp*.15*i,sy+3);x.stroke()}return}
 pth(x,[[sx,sy],[sx-sp*.15,sy-sp*.5*fl-6,tx,ty],[tx-sp*.22,ty+sp*.2],[sx-sp*.35,sy+4],[sx-6,sy+5]]);fst(x,G3(x,sx,sy,tx,ty,[sh(W[0],k),sh(W[1],k),sh(W[2],k)]),1);
 for(let i=0;i<5;i++){const px=tx+(sx-tx)*i*.16,py=ty+(sy-ty)*i*.16+3;ell(x,px-4,py+2,6,2,Math.atan2(sy-ty,sx-tx)+.6);fst(x,sh(W[i%2?1:2],k),.5)}}
function quad(x,F,tc,S){const C=S.C,at=F.atk,y0=-F.bob,L=26*(S.L||1),H=22*(S.H||1),D=11*(S.bulk||1),by=-H-D+y0,hu=S.hump||0,sl=S.slope||0;
 if(S.pair){x.save();x.translate(-16,-6);x.globalAlpha=.92;quad(x,F,tc,Object.assign({},S,{pair:0,C:S.C2||S.C,HC:S.C2||S.HC,ext:null}));x.restore();x.globalAlpha=1}
 if(S.back)S.back(x,F,tc,S,L,D,by);
 qTail(x,F,S,-L*.98,by-D*.35+sl*D*.3);if(S.wings)wingPair(x,F,S,L*.15,by-D*.9,0);qLegs(x,F,S,L,H,D,by,1);
 pth(x,[[-L,by-D*.5+sl*D*.4],[-L*.55,by-D*1.12+sl*D*.3,0,by-D*1.02],[L*.32,by-D*(1.05+hu*.6),L*.62,by-D*(1.05+hu)-sl*D*.3],[L*1.08,by-D*(.75+hu*.5),L*1.05,by+D*.15],[L*.98,by+D*.85,L*.55,by+D*.95],[0,by+D*(1.05+(S.belly||0)),-L*.6,by+D*.88],[-L*1.18,by+D*.55,-L,by-D*.5+sl*D*.4]]);
 fst(x,rg(x,-L*.1,by-D*.5,L*1.25,[C[0],C[1],C[2]]),1.2);clipDo(x,()=>{ell(x,0,by+D*.9,L*.9,D*.45);x.fillStyle=S.bellyC||'rgba(255,248,230,.22)';x.fill();if(S.pat)texture(x,S.pat,-L*1.1,by-D*1.4,L*2.2,D*2.6,S.PC||C,7)});
 if(S.body)S.body(x,F,tc,S,L,D,by);qLegs(x,F,S,L,H,D,by,0);
 const nb=[L*.8,by-D*.45-hu*D*.5],nl=D*(S.neck===undefined?.6:S.neck)*1.7,na=(S.na===undefined?40:S.na)*PI/180;let hx=nb[0]+Math.cos(na)*nl,hy=nb[1]-Math.sin(na)*nl;if(at===1){hx-=3;hy-=4}if(at===2){hx+=7;hy+=4}
 if(nl>2)limb(x,nb,[hx,hy],D*.62*(S.nw||1),D*.42*(S.nw||1),G3(x,nb[0],nb[1]-D,nb[0],nb[1]+D,C),1.1);if(S.mane&&S.mane!=='lion')qMane(x,F,S,nb,hx,hy,D);
if(S.mane==='lion')qMane(x,F,S,nb,hx,hy,D);
 const cx=nb[0]+(hx-nb[0])*.3,cy=nb[1]+(hy-nb[1])*.3;ell(x,cx,cy,2,D*.55*(S.nw||1),-na*.6);fst(x,tc,.7);if(S.collar){ell(x,cx,cy+D*.35,1.6,1.6);fst(x,S.collar,.5)}
 qHead(x,F,S,hx,hy,at);if(S.wings)wingPair(x,F,S,L*.25,by-D*.95,1);if(S.front)S.front(x,F,tc,S,L,D,by,hx,hy)}
// ---------------- AVE ----------------
function bHead(x,S,hx,hy,at,sz){x.save();x.translate(hx,hy);x.scale(sz*(S.hs||1),sz*(S.hs||1));const C=S.HC||S.C,op=at===2?1:0;
 if(S.head==='owl'){if(S.crest==='tuft'){pth(x,[[-6,-5],[-8,-12],[-3,-7]]);fst(x,C[1],.6);pth(x,[[3,-7],[6,-12],[6,-5]]);fst(x,C[1],.6)}ell(x,0,0,8,8);fst(x,R3(x,0,-1,9,C),1.1);ell(x,1,1,6.6,6);fst(x,S.face||C[0],.6);for(const e of[-2.4,3.4]){ell(x,e,0,2.2,2.2);fst(x,S.eyeO||'#ffc820',.4);ell(x,e,0,1.1,1.1);x.fillStyle='#000';x.fill()}pth(x,[[.2,2],[1.6,2],[.9,4.6]]);fst(x,'#d8b040',.4);x.restore();return}
 if(S.crest==='plume'||S.crest==='crestlong'){pth(x,[[-4,-3],[-12,-12,-6,-10],[2,-6]]);fst(x,S.CC||C[1],.7)}
 if(S.crest==='peacock'){for(let i=0;i<4;i++){line2(x,'#2a6a8a',.5,[[-1+i,-4],[-3+i*1.6,-12]]);ell(x,-3+i*1.6,-12.5,1.2,1.2);fst(x,'#3ab0c0',0)}}
 ell(x,0,0,6,5.4);fst(x,R3(x,0,-1,7,C),1);if(S.bald){ell(x,1,-1,4.5,3.8);fst(x,S.bald,.5)}
 const B=S.beakC||'#e0b040';switch(S.beak||'short'){
  case'hook':pth(x,[[4,-2.2],[10,-1.4],[11.4,2.4],[8,1],[4,2]]);fst(x,B,.7);break;
  case'long':pth(x,[[4,-1.2],[18,.4-op],[4,1.6]]);fst(x,B,.6);break;
  case'needle':pth(x,[[4,-.7],[22,-.2],[4,.9]]);fst(x,'#1a1a1a',.4);break;
  case'duck':pth(x,[[4,-1.8],[12,-.4],[12.4,1.6],[4,2]]);fst(x,B,.6);ell(x,4.4,-1.6,1.4,1.2);fst(x,'#1a1a1a',0);break;
  case'crow':pth(x,[[4,-2.6],[13,-.2],[4,2]]);fst(x,'#1a1a20',.6);break;
  case'parrot':pth(x,[[3,-3],[9,-3,10,2],[7,4],[4,2]]);fst(x,'#1a1a1a',.6);break;
  default:pth(x,[[4,-1.6],[9.4,.2],[4,1.8]]);fst(x,B,.6)}
 if(op){line2(x,'#c03030',.6,[[5,1],[9,3]])}
 if(S.crest==='comb'){for(let i=0;i<4;i++){ell(x,-2+i*2.2,-5.6,1.8,2.6);fst(x,'#e02a20',.5)}ell(x,6,3.6,1.6,2.4);fst(x,'#e02a20',.5)}
 if(S.crest==='snood'){line2(x,'#d02a30',1.6,[[4,-2],[8,2],[7,7]]);ell(x,4,4,2,3);fst(x,'#3a7ad0',.4)}
 if(S.crest==='crown'){pth(x,[[-4,-4],[-3,-10],[-1,-6],[1,-11],[3,-6],[5,-10],[5,-4]]);fst(x,'#f0c040',.6)}
 if(S.neckRing){ell(x,-3,4,4,2);fst(x,S.neckRing,0)}
 eye(x,1.6,-1.4,1.2,S);x.restore()}
function bTail(x,F,S,tx,ty,fly){const T=S.tail||'short',W=S.TC||(S.W||S.C)[1];x.save();x.translate(tx,ty);const sw=F.walk?Math.sin(F.ph*2)*.06:0;x.rotate(sw);
 if(T==='short'){pth(x,[[0,-3],[-12,-2],[-13,3],[0,3]]);fst(x,W,.8)}
 else if(T==='wedge'){pth(x,[[0,-3],[-17,-6],[-17,6],[0,3]]);fst(x,W,.8)}
 else if(T==='forked'){pth(x,[[0,-3],[-19,-8],[-13,0],[-19,7],[0,3]]);fst(x,W,.8)}
 else if(T==='long'){line2(x,W,2.6,[[0,0],[-20,4,-38,-2,-56,10]]);line2(x,W,2.2,[[0,1],[-18,8,-34,6,-50,16]]);pth(x,[[0,-3],[-10,-2],[-10,3],[0,3]]);fst(x,S.TC2||W,.7)}
 else if(T==='train'){for(let i=0;i<9;i++){const a=PI+(i-4)*.07+(fly?0:.35),L2=44+rn(i)*6,ex=Math.cos(a)*L2,ey=Math.sin(a)*L2*(fly?.4:1)+ (fly?0:L2*.35);line2(x,'#2a7a3a',1,[[0,0],[ex,ey]]);ell(x,ex,ey,3.4,2.6,a);fst(x,'#2a9a6a',.4);ell(x,ex,ey,1.8,1.4,a);fst(x,'#f0c020',0);ell(x,ex,ey,.9,.8,a);fst(x,'#1a3aa0',0)}}
 else if(T==='fanUp'){for(let i=0;i<11;i++){const a=-PI*.95+i*PI*.09;x.save();x.rotate(a);pth(x,[[0,-2],[24,-3.4],[25,0],[24,3.4],[0,2]]);fst(x,lg(x,0,0,25,0,[W,S.TC2||'#3a2a1a',W]),.6);x.restore()}}
 else if(T==='sickle'){for(let i=0;i<4;i++)line2(x,i%2?'#1a5a3a':'#2a2a3a',2.2,[[0,0],[-6,-16-i*3,-16-i*2,-14-i*2],[-20-i*2,-6,-22-i,4+i*2]])}
 else if(T==='fan'){for(let i=0;i<7;i++){x.save();x.rotate(PI*.85+i*.06-.2);pth(x,[[0,-1.6],[16,-2.4],[17,0],[16,2.4],[0,1.6]]);fst(x,W,.5);x.restore()}}
 else if(T==='red'){pth(x,[[0,-3],[-11,-3],[-12,3],[0,3]]);fst(x,'#d02a20',.8)}
 x.restore()}
function bird(x,F,tc,S){const C=S.C,W=S.W||C,at=F.atk,fly=S.pose!=='stand',sz=S.sz||1,y0=-F.bob;
 const by=fly?-64*(S.alt||1)+y0+(F.walk?Math.sin(F.ph*2)*2:0):-(18*(S.legH||1))-9*sz+y0,fl=fly?(F.walk?Math.sin(F.ph*2):at===1?1:at===2?-.5:.35):0;
 if(S.halo){const g=x.createRadialGradient(0,by-4,2,0,by-4,30*sz);g.addColorStop(0,'rgba(255,220,120,.85)');g.addColorStop(.5,'rgba(255,150,40,.35)');g.addColorStop(1,'rgba(255,120,20,0)');x.fillStyle=g;x.beginPath();x.arc(0,by-4,30*sz,0,7);x.fill()}
 const SW=Object.assign({},S,{W,span:(S.span||1)*sz});if(fly)wingPair(x,F,SW,2,by-5*sz,0);
 bTail(x,F,S,-11*sz,by+1,fly);
 const legs=S.legs||2,LC=S.legC||'#d8a040';if(fly){for(let i=0;i<legs;i++){line2(x,LC,1.4,[[-2+i*3,by+6*sz],[-6+i*3,by+12*sz],[-4+i*3,by+15*sz]]);if(S.grab===1&&i===0)S.grabFn&&S.grabFn(x,-4,by+16*sz)}}
 else{const lh=18*(S.legH||1);for(let i=0;i<legs;i++){const sw=(i%2?F.leg:F.leg2)*4;const hp=[-2+i*3,by+6*sz],kn=[hp[0]-2+sw*.4,hp[1]+lh*.5],ft=[hp[0]+sw,-1];line2(x,LC,1.6,[hp,kn,ft]);line2(x,LC,1,[ft,[ft[0]+4,ft[1]]]);line2(x,LC,1,[ft,[ft[0]-3,ft[1]]])}}
 ell(x,0,by,14*sz*(S.bw||1),9*sz*(S.bh||1),fly?-.15:-.3);fst(x,R3(x,-2,by-3,15*sz,C),1.1);clipDo(x,()=>{if(S.breast){ell(x,8*sz,by+4*sz,8*sz,6*sz);x.fillStyle=S.breast;x.fill()}texture(x,S.pat||'feather',-14*sz,by-9*sz,28*sz,18*sz,C,5)});
 if(!fly){pth(x,[[8*sz,by-5*sz],[-6*sz,by-8*sz,-16*sz,by-1],[-4*sz,by+6*sz,8*sz,by+2*sz]]);fst(x,G3(x,0,by-8,0,by+6,W),.9)}
 const nl=(S.neck===undefined?.3:S.neck)*20*sz,hx=12*sz+nl*.45+(at===2?5:0),hy=by-6*sz-nl+(at===2?4:0);if(nl>3){line2(x,(S.NC||C[1]),5*sz,[[8*sz,by-3*sz],[hx-4,(by+hy)/2,hx,hy]])}
 ell(x,7*sz,by-4*sz,2.6,2);fst(x,tc,.5);bHead(x,S,hx,hy,at,sz);if(fly)wingPair(x,F,SW,4,by-7*sz,1);if(S.front)S.front(x,F,tc,S,by,sz)}
// ---------------- SERPENTE / DRAGÃO ----------------
function tube(x,P,S,C,k){k=k||1;const up=[],dn=[];for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],tx=b[0]-a[0],ty=b[1]-a[1],L=Math.hypot(tx,ty)||1,nx=-ty/L,ny=tx/L,r=P[i][2];up.push([P[i][0]-nx*r,P[i][1]-ny*r]);dn.push([P[i][0]+nx*r,P[i][1]+ny*r])}
 x.beginPath();x.moveTo(up[0][0],up[0][1]);for(const p of up)x.lineTo(p[0],p[1]);for(let i=dn.length-1;i>=0;i--)x.lineTo(dn[i][0],dn[i][1]);x.closePath();
 let mnY=1e9,mxY=-1e9;P.forEach(p=>{mnY=Math.min(mnY,p[1]-p[2]);mxY=Math.max(mxY,p[1]+p[2])});fst(x,lg(x,0,mnY,0,mxY,[sh(C[0],k),sh(C[1],k),sh(C[2],k)]),1.1);
 clipDo(x,()=>{if(S.bands){for(let i=1;i<P.length-1;i++){x.beginPath();x.moveTo(up[i][0],up[i][1]);x.lineTo(up[i+1][0],up[i+1][1]);x.lineTo(dn[i+1][0],dn[i+1][1]);x.lineTo(dn[i][0],dn[i][1]);x.closePath();x.fillStyle=A(S.bands[i%S.bands.length],.8);x.fill()}}
  if(S.diamond){for(let i=2;i<P.length-1;i+=2){const p=P[i];pth(x,[[p[0],p[1]-p[2]],[p[0]+p[2]*.8,p[1]],[p[0],p[1]+p[2]*.4],[p[0]-p[2]*.8,p[1]]]);x.fillStyle=A(S.diamond,.75);x.fill()}}
  x.beginPath();for(let i=0;i<P.length;i++){const q=[P[i][0]+(dn[i][0]-P[i][0])*.45,P[i][1]+(dn[i][1]-P[i][1])*.45];i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])}for(let i=dn.length-1;i>=0;i--)x.lineTo(dn[i][0],dn[i][1]);x.fillStyle=A(S.BY||'#f0e0a8',.85);x.fill();
  x.strokeStyle='rgba(60,40,10,.35)';x.lineWidth=.6;for(let i=1;i<P.length;i++){const q=[P[i][0]+(dn[i][0]-P[i][0])*.45,P[i][1]+(dn[i][1]-P[i][1])*.45];x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(dn[i][0],dn[i][1]);x.stroke()}
  if(S.tex)texture(x,S.tex,mnY>0?0:-200,mnY,400,mxY-mnY,C,9)});
 return{up,dn}}
function dorsal(x,P,E,S,k){const t=S.dorsal;if(!t)return;for(let i=2;i<P.length-2;i+=(t==='mane'?1:2)){const p=E.up[i],q=E.up[i+1]||p,a=Math.atan2(q[1]-p[1],q[0]-p[0])-PI/2,r=P[i][2];
 x.save();x.translate(p[0],p[1]);x.rotate(a);
 if(t==='spines'){pth(x,[[-2,1],[0,-r*.9],[2,1]]);fst(x,sh(S.DC||'#e8d8a0',k),.5)}
 else if(t==='mane'){furEll(x,0,-1.5,2.2,r*.45,5,.4,0);fst(x,sh(S.DC||'#f0e0b0',k),.4)}
 else if(t==='fins'){pth(x,[[-3,1],[-1,-r*1.1],[3,-r*.4],[3,1]]);fst(x,A(sh(S.DC||'#a0e0e0',k),.85),.5)}
 else if(t==='feathers'){ell(x,0,-r*.6,1.6,r*.7,.4);fst(x,sh(S.DC||'#3aa060',k),.4)}
 else if(t==='moss'){furEll(x,0,-1,3,2.4,6,.4,0);fst(x,sh('#4a6a2a',k),.4);if(i%6===2){line2(x,'#3a2a1a',1,[[0,0],[0,-7]]);pth(x,[[-3,-5],[0,-12],[3,-5]]);fst(x,'#2a5a2a',.4)}}
 else if(t==='crest'){pth(x,[[-2,1],[0,-r*1.2],[2,1]]);fst(x,sh('#f0c040',k),.5)}
 x.restore()}}
function sHead(x,S,hx,hy,ang,at,k){const C=S.HC||S.C,op=at===2?1:at===1?.3:0;x.save();x.translate(hx,hy);x.rotate(ang*.55+(at===2?.1:0));const hs=S.hs||1;x.scale(hs,hs);const sc=c=>sh(c,k);
 const fang=(len)=>{x.save();x.translate(-2,2);x.rotate(op*.5);pth(x,[[0,0],[len,0],[len-1,3],[0,3.4]]);fst(x,sc(C[1]),.8);x.fillStyle='#fff8e0';for(let i=0;i<3;i++){x.beginPath();x.moveTo(len-2-i*3.4,0);x.lineTo(len-1.3-i*3.4,-2);x.lineTo(len-.5-i*3.4,0);x.fill()}x.restore()};
 const tongue=()=>{if(op)line2(x,'#d02a30',.7,[[10,1],[15,2],[17,0]])};
 switch(S.head){
 case'east':{for(const s of[0,1])line2(x,sc('#e0c890'),1.6,[[-3+s*2,-5],[-10+s*2,-12],[-16+s*3,-11]]);line2(x,sc('#e0c890'),1.2,[[-9,-11],[-10,-16]]);line2(x,sc('#e0c890'),1.2,[[-13,-11],[-16,-15]]);
  furEll(x,-6,1,6,7,8,.35,.3);fst(x,sc(S.DC||'#f0e0b0'),.6);fang(16);pth(x,[[-6,-6],[4,-6],[16,-3],[18,1],[14,3],[-5,4]]);fst(x,R3(x,2,-2,14,C.map(sc)),1.1);
  ell(x,4,-6,3,2);fst(x,sc(C[1]),.6);x.strokeStyle=sc('#f0e0b0');x.lineWidth=.9;for(const s of[-1,1]){x.beginPath();x.moveTo(16,0);x.bezierCurveTo(22,-4+s*3,24,4+s*4,30,s*8);x.stroke()}ell(x,17,-1,1,.8);x.fillStyle='#1a1008';x.fill();eye(x,5,-3,1.4,S);break}
 case'ox':{for(const s of[0,1])line2(x,sc('#f2e6c0'),2.2,[[-3+s*4,-6],[-1+s*5,-14],[3+s*5,-20]]);for(const s of[-1,1]){pth(x,[[-4,0],[-12,s*7-1],[-6,3]]);fst(x,sc(S.DC||'#e0c050'),.6)}fang(13);pth(x,[[-7,-7],[5,-8],[14,-3],[15,5],[6,7],[-6,6]]);fst(x,R3(x,2,-2,13,C.map(sc)),1.2);ell(x,13,1,2.6,2.4);fst(x,sc(C[0]),.5);ell(x,14,0,.8,.7);x.fillStyle='#1a1008';x.fill();eye(x,3,-3,1.4,S);break}
 case'orochi':{fang(13);pth(x,[[-6,-5],[6,-5],[15,-1],[15,2],[-5,4]]);fst(x,R3(x,1,-2,12,C.map(sc)),1);pth(x,[[-3,-5],[-5,-9],[0,-5]]);fst(x,sc('#c8b890'),.5);tongue();eye(x,4,-2.4,1.3,S);break}
 case'cobra':case'hoods':{x.rotate(-(ang*.55+(at===2?.1:0)));const n=S.head==='hoods'?(S.nh||5):1;for(let i=0;i<n;i++){const a=n>1?(i-(n-1)/2)*(1.9/(n-1)):0;x.save();x.translate(-2,4);x.rotate(a);x.translate(0,n>1?-12:-4);ell(x,-2,2,7.5,11);fst(x,R3(x,-2,0,9,C.map(sc)),1);if(S.spect){x.strokeStyle=S.spect;x.lineWidth=1;x.beginPath();x.arc(-2,0,2.4,0,7);x.stroke()}pth(x,[[-2,-4],[6,-3],[10,0],[6,3],[-2,3]]);fst(x,sc(C[1]),.8);eye(x,3,-1.4,1,S);x.restore()}if(S.gem){ell(x,-3,-14,2.4,2.4);fst(x,S.gem,.6)}if(n===1)tongue();break}
 case'fish':{pth(x,[[-6,-8],[6,-6],[14,0],[6,6],[-6,8]]);fst(x,R3(x,0,-2,13,C.map(sc)),1.1);line2(x,sc(C[2]),.8,[[-3,-6],[-1,0],[-3,6]]);x.strokeStyle=sc('#e8c070');x.lineWidth=.8;x.beginPath();x.moveTo(12,2);x.quadraticCurveTo(16,6,13,10);x.stroke();ell(x,4,-2,2.2,2.2);fst(x,'#fff',.5);ell(x,4.4,-2,1.1,1.1);x.fillStyle='#111';x.fill();break}
 case'west':{for(const s of[0,1])line2(x,sc(S.HN||'#e8d8a0'),2,[[-3+s*2,-5],[-9+s*2,-10,-14+s*3,-8]]);fang(15);pth(x,[[-6,-6],[6,-5],[17,0],[17,3],[6,5],[-5,4]]);fst(x,R3(x,2,-2,14,C.map(sc)),1.1);eye(x,5,-2.4,1.3,S);break}
 default:{fang(11);pth(x,[[-4,-4],[6,-3.6],[11.5,0],[6,3.6],[-4,4]]);fst(x,R3(x,1,-1,10,C.map(sc)),1);tongue();
  if(S.headX==='ram'){x.lineCap='round';for(const[w,c]of[[4.6,OL],[3,sc('#efe2bc')]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();for(let t=0;t<5;t+=.2){const r=6-t*.9;x.lineTo(-1+Math.cos(t+PI)*r,-3+Math.sin(t+PI)*r)}x.stroke()}}
  if(S.headX==='crest'){pth(x,[[-6,-2],[-4,-12],[0,-4],[2,-10],[4,-3]]);fst(x,sc('#f0c040'),.6)}
  if(S.headX==='feather'){for(let i=0;i<5;i++){ell(x,-4+i*.8,-6-i*.4,1.4,5,-.6+i*.3);fst(x,sc(['#3ab060','#e0c030','#3a80d0'][i%3]),.4)}}
  if(S.headX==='cloud'){for(let i=0;i<3;i++){ell(x,-4+i*4,-5-i,3.4,2.6);fst(x,'rgba(240,248,255,.9)',.4)}}
  eye(x,3.6,-1.6,1.2,S)}}
 x.restore()}
function sPts(S,F,at,n,o){o=o||{};const ph=(F.walk?F.ph:0)+(S.ph0||0),Ls=(o.len||S.len||1)*46,R=(o.thick||S.thick||1)*7,yb=o.yb!==undefined?o.yb:S.hover?-48*(S.alt||1):-R-1,Am=(S.amp||1)*(S.hover?10:4),fr=S.waves||2.2,rise=(S.rise===undefined?1:S.rise)*30,P=[];
 for(let i=0;i<=n;i++){const t=i/n;let px=(o.x0||0)-Ls+t*Ls*2,py=yb-Am*Math.sin(t*fr*PI+ph)*(S.hover?1:(.3+.7*t));if(t>.72){const q=Math.pow((t-.72)/.28,2);py-=q*rise;px-=q*rise*.25}
  if(at===2&&t>.8){px+=(t-.8)/.2*9;py+=(t-.8)/.2*4}if(at===1&&t>.8){px-=(t-.8)/.2*5;py-=(t-.8)/.2*6}const r=R*(.18+.82*Math.sin(Math.min(1,t*1.5)*PI/2))*(t>.9?.88:1);P.push([px,py,r])}return P}
function eLegs(x,F,P,E,S,k,which){for(const ti of which){const i=Math.round(ti*(P.length-1)),p=E.dn[i],sw=F.walk?Math.sin(F.ph+ti*5)*3:0;limb(x,p,[p[0]+3+sw,p[1]+9],2.6,1.8,sh(S.C[1],k),.9);for(let c=0;c<3;c++)line2(x,'#e8d8b0',.6,[[p[0]+3+sw,p[1]+9],[p[0]+2+sw+c*2,p[1]+12]])}}
function serp(x,F,tc,S){const C=S.C,at=F.atk;if(S.back)S.back(x,F,tc,S);
 if(S.heads>1){const nH=S.heads,cy=-14*(S.thick||1);
  if(S.tails){for(let i=0;i<S.tails;i++){const P=sPts(Object.assign({},S,{hover:0,amp:.6,rise:0}),F,0,10,{len:.55,thick:.55,x0:-26-i*3,yb:-5-i*1.2});P.reverse();P.forEach(p=>p[2]*=1);tube(x,P.slice(0,8),S,C,.75)}}
  ell(x,0,cy+4,30*(S.thick||1),16*(S.thick||1));fst(x,rg(x,-6,cy-4,34,[C[0],C[1],C[2]]),1.2);clipDo(x,()=>{if(S.tex)texture(x,S.tex,-34,cy-14,68,32,C,4);if(S.dorsal==='moss'){for(let i=0;i<9;i++){furEll(x,-24+i*6,cy-10+Math.abs(i-4)*1.6,4,2.6,6,.4,0);x.fillStyle='#4a6a2a';x.fill()}}});
  if(S.dorsal==='moss'){for(let i=0;i<3;i++){const px=-14+i*12,py=cy-12;line2(x,'#3a2a1a',1.2,[[px,py],[px,py-10]]);pth(x,[[px-5,py-6],[px,py-18],[px+5,py-6]]);fst(x,'#2a5a2a',.5)}}
  for(let h=0;h<nH;h++){const back=h%2===0,k=back?.78:1,f=(h-(nH-1)/2)/(nH>1?(nH-1)/2:1),bx=f*18*(S.thick||1),by0=cy-6,sw=F.walk?Math.sin(F.ph+h)*3:0;
   const hx=bx+14+f*10+(at===2?8:0)+sw,hy=by0-30-(1-Math.abs(f))*14-(back?6:0)+(at===1?-6:0);const P=[];for(let i=0;i<=10;i++){const t=i/10,mx=bx+(hx-bx)*t+Math.sin(t*PI)*(-6+f*4),my=by0+(hy-by0)*t;P.push([mx,my,(S.neckR||4.2)*(1-t*.3)])}
   if(back){const E=tube(x,P,S,C,k);dorsal(x,P,E,S,k);sHead(x,S,hx,hy,-.3+f*.3,at,k)}}
  for(let h=0;h<nH;h++){if(h%2===0)continue;const f=(h-(nH-1)/2)/(nH>1?(nH-1)/2:1),bx=f*18*(S.thick||1),by0=cy-6,sw=F.walk?Math.sin(F.ph+h)*3:0;const hx=bx+14+f*10+(at===2?8:0)+sw,hy=by0-30-(1-Math.abs(f))*14+(at===1?-6:0);const P=[];for(let i=0;i<=10;i++){const t=i/10;P.push([bx+(hx-bx)*t+Math.sin(t*PI)*(-6+f*4),by0+(hy-by0)*t,(S.neckR||4.2)*(1-t*.3)])}const E=tube(x,P,S,C,1);dorsal(x,P,E,S,1);sHead(x,S,hx,hy,-.3+f*.3,at,1)}
  ell(x,-4,cy+10,6,2.2);fst(x,tc,.6);if(S.front)S.front(x,F,tc,S);return}
 if(S.coil){const R=7*(S.thick||1);for(let i=0;i<3;i++){ell(x,-6,-R*.9-i*R*1.1,22-i*4,R*.95);fst(x,lg(x,0,-R*2-i*R,0,-i*R*1.1,[C[0],C[1],C[2]]),1.1);clipDo(x,()=>{if(S.bands)for(let j=0;j<8;j++){x.fillStyle=A(S.bands[j%S.bands.length],.8);x.fillRect(-30+j*7,-60,3.4,80)}if(S.tex)texture(x,S.tex,-30,-40,60,40,C,i+2)})}}
 const P=sPts(S,F,at,26,S.coil?{len:.55,yb:-7*(S.thick||1)*3,x0:4}:null);const E=tube(x,P,S,C,1);dorsal(x,P,E,S,1);if(S.legs4)eLegs(x,F,P,E,S,1,[.35,.62]);
 if(S.tailFin){const p=P[0];pth(x,[[p[0]+2,p[1]],[p[0]-10,p[1]-10],[p[0]-6,p[1]],[p[0]-10,p[1]+10]]);fst(x,S.finC||C[0],.9)}
 const n=P.length-1,ang=Math.atan2(P[n][1]-P[n-2][1],P[n][0]-P[n-2][0]);ell(x,P[Math.round(n*.62)][0],P[Math.round(n*.62)][1],1.6,P[Math.round(n*.62)][2]*.9,.2);fst(x,tc,.5);sHead(x,S,P[n][0],P[n][1],ang,at,1);if(S.front)S.front(x,F,tc,S,P)}
// ---------------- GIGANTE / HUMANOIDE ----------------
function weapon(x,w,at,o){o=o||{};x.lineCap='round';switch(w){
 case'club':pth(x,[[-1.6,4],[-4.6,-30,0,-34],[4.6,-30,1.6,4]]);fst(x,lg(x,-4,0,4,0,['#5a3a1a','#8a5a2a','#4a2a10']),1);for(let i=0;i<3;i++){ell(x,(i-1)*2,-18-i*5,.9,.9);fst(x,'#3a2410',0)}break;
 case'bone':line2(x,'#efe6cc',3,[[0,4],[0,-28]]);ell(x,-2,-30,3,2.4);fst(x,'#efe6cc',.8);ell(x,2,-30,3,2.4);fst(x,'#efe6cc',.8);break;
 case'hammer':line2(x,'#6a4a2a',2.4,[[0,6],[0,-28]]);pth(x,[[-8,-34],[8,-34],[8,-24],[-8,-24]]);fst(x,lg(x,0,-34,0,-24,o.M||['#d0d4dc','#8a8e98','#4a4e58']),1);break;
 case'mace':line2(x,'#5a4a3a',2.4,[[0,6],[0,-26]]);ell(x,0,-30,6,6);fst(x,rg(x,0,-31,7,o.M||['#d8dce4','#8a8e98','#3a3e48']),1);for(let i=0;i<6;i++){const a=i*PI/3;pth(x,[[Math.cos(a)*5,-30+Math.sin(a)*5],[Math.cos(a)*9,-30+Math.sin(a)*9],[Math.cos(a+.3)*5,-30+Math.sin(a+.3)*5]]);fst(x,'#5a5e68',.4)}break;
 case'spear':case'naginata':line2(x,'#6a4a2a',1.8,[[0,8],[0,-44]]);if(w==='spear'){pth(x,[[0,-56],[3,-46],[0,-42],[-3,-46]]);fst(x,'#d8dce4',.7)}else{pth(x,[[0,-44],[1,-52,6,-60],[4,-50,2,-44]]);fst(x,'#e0e4ec',.7)}if(o.tassel){line2(x,o.tassel,1.4,[[0,-42],[-3,-36]])}break;
 case'sword':case'ada':line2(x,'#3a2a1a',2.4,[[0,6],[0,0]]);pth(x,[[-5,0],[5,0],[5,-1.6],[-5,-1.6]]);fst(x,'#c8a040',.6);if(w==='ada'){pth(x,[[-1.6,-1.6],[1.6,-1.6],[5,-26],[0,-30],[-2,-26]]);fst(x,lg(x,0,-30,0,0,['#f0f4fa','#9aa0aa']),.8)}else{pth(x,[[-1.6,-1.6],[1.6,-1.6],[1,-30],[0,-33],[-1,-30]]);fst(x,lg(x,0,-30,0,0,['#f0f4fa','#9aa0aa']),.8)}break;
 case'torch':line2(x,'#5a3a1a',2.2,[[0,6],[0,-16]]);for(let i=0;i<3;i++){pth(x,[[-4+i,-16],[-5+i*2,-26-i*3,0,-30-i*2],[3-i,-24,4-i,-16]]);fst(x,['#ff5010','#ff9a20','#ffe060'][i],0)}break;
 case'staff':case'opaxoro':case'ogham':line2(x,o.SC||'#7a5a3a',2,[[0,8],[0,-46]]);if(w==='opaxoro'){for(let i=0;i<3;i++){ell(x,0,-30-i*6,4-i,1.4);fst(x,'#f4f4ee',.5)}pth(x,[[-2,-50],[3,-52],[1,-48]]);fst(x,'#fbfbf6',.5)}else if(w==='ogham'){x.strokeStyle='#e8e0c0';x.lineWidth=.8;for(let i=0;i<7;i++){x.beginPath();x.moveTo(-2,-10-i*5);x.lineTo(2,-12-i*5);x.stroke()}ell(x,0,-48,3,3);fst(x,'#9ad0ff',.5)}else if(o.top){o.top(x)}break;
 case'tongs':line2(x,'#3a3a40',1.6,[[0,4],[-2,-22]]);line2(x,'#3a3a40',1.6,[[0,4],[2,-22]]);pth(x,[[-4,-22],[4,-22],[4,-28],[-4,-28]]);fst(x,lg(x,0,-28,0,-22,['#fff0a0','#ff8020','#c02a10']),.6);break;
 case'sickle':line2(x,'#6a4a2a',2,[[0,6],[0,-14]]);pth(x,[[0,-14],[10,-24,2,-32],[6,-24,-1,-16]]);fst(x,'#d8dce4',.7);break;
 case'bow':x.strokeStyle='#5a3a1a';x.lineWidth=2;x.beginPath();x.arc(-6,-12,18,-1.1,1.1);x.stroke();x.strokeStyle='#e8e0c0';x.lineWidth=.6;x.beginPath();x.moveTo(-6+18*Math.cos(-1.1),-12+18*Math.sin(-1.1));x.lineTo(-6+18*Math.cos(1.1),-12+18*Math.sin(1.1));x.stroke();break;
 case'abebe':line2(x,'#c8a040',1.4,[[0,6],[0,-6]]);ell(x,0,-14,9,9);fst(x,rg(x,0,-15,10,['#f4f8ff','#9ac8e8','#4a7ab0']),1);ell(x,0,-14,5,5);fst(x,'#e8f0ff',.6);break;
 case'ogo':line2(x,'#5a3a1a',2.6,[[0,6],[0,-24]]);for(let i=0;i<3;i++){ell(x,(i-1)*3.6,-26-(i%2)*3,2.6,3.2);fst(x,'#c89a50',.6)}break;
 case'ibiri':for(let i=0;i<9;i++)line2(x,'#c8a050',.8,[[0,4],[(i-4)*1.6,-26-Math.abs(i-4)]]);ell(x,0,-8,3,6);fst(x,'#5a3a8a',.6);for(let i=0;i<4;i++){ell(x,0,-4-i*2.6,1,.8);fst(x,'#fbf6e6',0)}break;
 case'xaxara':for(let i=0;i<11;i++)line2(x,'#d8b060',.8,[[0,2],[(i-5)*1.4,-22-Math.abs(i-5)*.6]]);ell(x,0,-6,3.6,4);fst(x,'#8a3a2a',.6);for(let i=0;i<5;i++){ell(x,(i-2)*2,-10,1.1,.7);fst(x,'#fbf6e6',0)}break;
 case'ladle':line2(x,'#5a3a1a',2.2,[[0,6],[0,-26]]);ell(x,0,-30,6,4);fst(x,lg(x,0,-34,0,-26,['#e0b060','#9a6a20']),1);break;
 case'harpoon':line2(x,'#6a5a3a',1.8,[[0,8],[0,-40]]);pth(x,[[0,-48],[3,-40],[0,-42],[-3,-40]]);fst(x,'#c8ccd4',.6);line2(x,'#c8ccd4',1,[[0,-42],[3,-38]]);break;
 case'digging':line2(x,'#7a5a2a',2,[[0,8],[0,-30]]);pth(x,[[-3,-30],[3,-30],[0,-38]]);fst(x,'#9a7a3a',.6);break;
 case'macuahuitl':pth(x,[[-2,4],[-3,-30],[3,-30],[2,4]]);fst(x,'#6a4a2a',1);x.fillStyle='#1a1a24';for(let i=0;i<6;i++){x.fillRect(-5,-27+i*5,2.4,3);x.fillRect(2.6,-27+i*5,2.4,3)}break;
 case'branch':line2(x,'#6a4a2a',2.2,[[0,6],[0,-26]]);line2(x,'#6a4a2a',1.2,[[0,-16],[-6,-24]]);for(let i=0;i<5;i++){ell(x,-6+i*3,-26-(i%2)*4,2.4,2.4);fst(x,i%2?'#f6b0c0':'#ff9a7a',.4)}break;
 case'drum':ell(x,0,-6,6,7);fst(x,lg(x,-6,0,6,0,['#8a5a2a','#c8904a','#6a3a1a']),1);ell(x,0,-12,6,2);fst(x,'#f0e0c0',.6);break;
 case'orb':{const g=x.createRadialGradient(0,-6,0,0,-6,8);g.addColorStop(0,'#ffffff');g.addColorStop(.4,o.OC||'#9ad8ff');g.addColorStop(1,'rgba(90,160,255,0)');x.fillStyle=g;x.beginPath();x.arc(0,-6,8,0,7);x.fill();break}
 case'basket':ell(x,0,-4,7,5);fst(x,lg(x,0,-9,0,1,['#d8a050','#8a5a20']),1);for(let i=0;i<4;i++){ell(x,-4+i*2.6,-9,2.2,2.2);fst(x,'#f0c020',.5)}break;
 case'bag':ell(x,0,-2,6,7);fst(x,'#a08050',1);ell(x,0,-9,3,1.4);fst(x,'#f0d050',.5);break;
 case'claws':for(let i=0;i<3;i++)line2(x,'#f0e8d0',1,[[0,0],[2+i*2,-6+i]]);break;
 case'shield':ell(x,0,-6,9,11);fst(x,lg(x,-9,0,9,0,o.M||['#c8ccd4','#8a8e98','#4a4e58']),1.2);ell(x,0,-6,2.6,2.6);fst(x,'#e0c050',.6);break;
 case'boulder':ell(x,0,-6,8,7);fst(x,rg(x,-2,-8,9,['#b8b4aa','#7a766c','#3e3a34']),1.2);texture(x,'stone',-8,-13,16,14,['','','#000'],4);break;
 case'pail':pth(x,[[-5,-12],[5,-12],[4,0],[-4,0]]);fst(x,'#d8dce4',.8);break;
 }}
function gHead(x,S,at,hx,hy,tc){x.save();x.translate(hx,hy);const s=S.hsz||1.15;x.scale(s,s);const C=S.HC||S.C,K=S.skinC||C;
 const face=(f)=>{ell(x,0,0,7,8);fst(x,R3(x,1,-2,9,K),1.1);if(f!=='noface'){eye(x,3,-1,1.1,S);x.strokeStyle='rgba(40,20,10,.6)';x.lineWidth=.8;x.beginPath();x.moveTo(3,4);x.lineTo(6,4.4);x.stroke()}};
 switch(S.head){
 case'human':face();break;
 case'cyclops':ell(x,0,0,7.5,8.4);fst(x,R3(x,1,-2,9,K),1.1);ell(x,3,-1.6,2.6,2);fst(x,'#fff6d0',.6);ell(x,3.6,-1.6,1.2,1.2);x.fillStyle='#202060';x.fill();break;
 case'multi':for(const[a,b]of[[-7,-4],[7,-3],[0,-6]]){ell(x,a,b,5.6,6.4);fst(x,R3(x,a,b-2,7,K),1);eye(x,a+2.4,b-1,1,S)}break;
 case'baboon':ell(x,-1,0,8,8);fst(x,R3(x,0,-2,9,C),1.1);pth(x,[[2,-4],[12,-1],[12,5],[3,5]]);fst(x,S.face||'#d88a7a',.9);ell(x,11,1,1,.8);x.fillStyle='#2a1010';x.fill();eye(x,4,-2.6,1.1,S);furEll(x,-4,4,8,6,10,.3,0);fst(x,C[0],.6);break;
 case'skull':ell(x,0,-1,7,7.6);fst(x,'#efe6cc',1);ell(x,2.6,-1,1.8,2);x.fillStyle='#1a1008';x.fill();x.fillStyle='#1a1008';x.fillRect(3,4,4,1.2);break;
 case'hood':pth(x,[[-8,8],[-9,-8,0,-12],[8,-8,8,8]]);fst(x,G3(x,0,-12,0,8,S.garbC||['#5a5a6a','#2a2a3a','#14141c']),1);ell(x,2,0,5,6);x.fillStyle='#08060c';x.fill();glowEye(x,1,-1,.9,S.glow||'#9ad8ff');glowEye(x,4.4,-1,.9,S.glow||'#9ad8ff');break;
 case'helm':ell(x,0,0,7,8);fst(x,K[1],1);pth(x,[[-8,2],[-8,-6,0,-11],[8,-6,8,2],[8,6],[-8,6]]);fst(x,lg(x,-8,-11,8,6,['#d8dce4','#7a7e88','#3a3e48']),1.2);x.fillStyle='#14141a';x.fillRect(0,-2,8,2.2);if(S.glow)glowEye(x,5,-1,.9,S.glow);line2(x,'#5a5e68',1,[[0,-11],[0,6]]);break;
 case'flame':for(let i=0;i<4;i++){pth(x,[[-7+i,6],[-9+i*3,-8-i*3,0,-16-i*2],[7-i,-6,7-i,6]]);fst(x,['#c02a10','#ff6a10','#ffb030','#fff0a0'][i],0)}glowEye(x,3,-1,1,'#ffffff');break;
 case'stone':pth(x,[[-7,7],[-8,-6],[-3,-10],[6,-9],[8,-2],[7,7]]);fst(x,G3(x,0,-10,0,7,C),1.2);texture(x,'spiral',-6,-8,12,12,C,2);glowEye(x,3,-2,1,S.glow||'#9af0ff');break;
 case'tree':furEll(x,-1,-6,12,10,12,.25,0);fst(x,rg(x,-2,-9,13,S.leafC||['#9ad06a','#4a8a2a','#24501a']),1);if(S.blossom){for(let i=0;i<8;i++){ell(x,-9+rn(i)*18,-12+rn(i*3)*12,1.6,1.6);fst(x,S.blossom,0)}}ell(x,2,2,5,5.4);fst(x,R3(x,2,1,6,K),1);eye(x,4,1,.9,S);break;
 case'beast':furEll(x,-2,-2,10,10,14,.35,0);fst(x,lg(x,-10,-12,8,6,[S.hairC||'#4a4a52','#1a1a1e']),1);ell(x,1,1,6.6,7.2);fst(x,R3(x,2,-1,8,K),1.1);x.fillStyle='#fff';x.beginPath();x.moveTo(3,5);x.lineTo(3.8,8);x.lineTo(4.6,5);x.moveTo(6,5);x.lineTo(6.6,8);x.lineTo(7.2,5);x.fill();eye(x,4,-1,1.2,Object.assign({glow:S.glow||'#ffd030'},S));break;
 case'water':ell(x,0,0,7,8.4);fst(x,rg(x,1,-2,9,['#e8f8ff','#7ac0e8','#2a6aa8']),1);texture(x,'water',-7,-8,14,16,C,1);glowEye(x,3,-1,.9,'#ffffff');break;
 case'cloud':for(let i=0;i<6;i++){ell(x,-8+i*3.4,-4+(i%2)*3,5,4.4);fst(x,i%2?'#7a8498':'#a8b0c0',.6)}glowEye(x,3,-1,1,'#bfe8ff');line2(x,'#fff6a0',1.2,[[6,4],[3,9],[7,9],[4,15]]);break;
 case'straw':for(let i=0;i<16;i++){const a=-PI+i*PI/15;line2(x,i%2?'#c89a40':'#e0b860',1.4,[[0,-6],[Math.cos(a)*12,Math.sin(a)*4+15]])}pth(x,[[-6,-10],[0,-18],[6,-10]]);fst(x,'#d8b060',.8);break;
 case'harp':pth(x,[[-6,10],[-8,-10,4,-14],[10,-8,8,10]]);x.strokeStyle='#c8902a';x.lineWidth=2.4;x.stroke();x.strokeStyle='#f6e8b0';x.lineWidth=.5;for(let i=0;i<6;i++){x.beginPath();x.moveTo(-5+i*2.4,-10+i*.4);x.lineTo(-5+i*2.4,9);x.stroke()}glowEye(x,1,-12,1,'#ffe8a0');break;
 case'mask':ell(x,0,0,7,8.6);fst(x,R3(x,1,-2,9,S.maskC||['#f4f0e0','#c8b890','#7a6a4a']),1.1);x.fillStyle='#1a1008';x.fillRect(1,-2,3,1.4);x.fillRect(5,-2,2,1.4);x.strokeStyle=S.paint||'#c02a20';x.lineWidth=1;x.beginPath();x.moveTo(-6,2);x.lineTo(7,2);x.stroke();break;
 case'half':ell(x,0,0,7,8);fst(x,'#f4e8c8',1.1);x.save();ell(x,0,0,7,8);x.clip();x.fillStyle='#1a1428';x.fillRect(-8,-9,8,18);x.restore();ell(x,0,0,7,8);x.strokeStyle=OL;x.lineWidth=1;x.stroke();glowEye(x,3,-1,1,'#ffd040');glowEye(x,-3,-1,1,'#9ad8ff');break;
 case'corn':ell(x,0,0,6.4,7.4);fst(x,R3(x,1,-2,8,K),1);for(let i=0;i<5;i++)line2(x,'#e8d070',1,[[-2+i,-6],[-6+i*3,-16-i]]);eye(x,3,-1,1,S);break;
 case'wolf':pth(x,[[-4,-4],[-5,-12],[0,-6]]);fst(x,C[2],.7);ell(x,0,0,7,6.4);fst(x,R3(x,0,-1,8,C),1);pth(x,[[3,-3],[13,0],[12,3],[3,4]]);fst(x,C[1],.9);eye(x,3,-2,1.1,S);break;
 }
 if(S.hairlong){pth(x,[[-7,-4],[-12,8,-10,22],[-4,14,-2,6]]);fst(x,S.hairC||'#e8e8f0',.7)}
 if(S.beard){furEll(x,3,7,5,5,8,.3,0);fst(x,S.beard,.6)}
 if(S.snakes){for(let i=0;i<6;i++){const a=-PI*.9+i*.36;line2(x,'#3a7a3a',1.4,[[Math.cos(a)*5,-2+Math.sin(a)*5],[Math.cos(a)*10,-2+Math.sin(a)*10+3,Math.cos(a+.3)*13,-2+Math.sin(a+.3)*12]])}}
 if(S.horns==='ram'){x.strokeStyle=OL;x.lineWidth=3.6;x.beginPath();x.arc(-3,-4,5,PI*.9,PI*2.3);x.stroke();x.strokeStyle='#efe2bc';x.lineWidth=2.2;x.stroke()}
 else if(S.horns==='goat'){line2(x,'#d8c8a0',2,[[-2,-6],[-8,-14,-12,-10]]);line2(x,'#d8c8a0',2,[[2,-7],[0,-15,-4,-14]])}
 else if(S.horns==='bull'){line2(x,'#efe6cc',2.2,[[-4,-5],[-10,-10,-8,-16]]);line2(x,'#efe6cc',2.2,[[4,-5],[9,-10,7,-16]])}
 if(S.crown){pth(x,[[-6,-6],[-6,-12],[-3,-9],[0,-14],[3,-9],[6,-12],[6,-6]]);fst(x,S.crown,.7);ell(x,0,-9,1.2,1.2);fst(x,'#e03040',0)}
 if(S.veil){pth(x,[[-8,-4],[-9,-10,0,-11],[8,-10,7,-2],[9,12],[-10,12]]);fst(x,A(S.veil,.85),.6)}
 if(S.moondisk){ell(x,0,-15,6,6);fst(x,rg(x,0,-16,7,['#ffffff','#e0e8f0','#a0b0c0']),.8)}
 if(S.headband){x.fillStyle=S.headband;x.fillRect(-7,-5,14,2)}
 x.restore()}
function giant(x,F,tc,S){const at=F.atk,h=S.h||1.2,wd=S.wd||1,C=S.C,K=S.skinC||C;x.save();x.scale(h,h);const y0=-F.bob/h,hipY=-36*(S.legL||1)+y0,shY=hipY-30*(S.torsoL||1),lean=(S.hunch||0)*8,sw=12*wd,hw=9*wd*(S.belly?1.25:1),ph=F.walk?F.ph:0;
 const hx=lean+1,hy=shY-11*(S.hsz||1.15)+(S.hunch||0)*4,arm=(far)=>{const s=far?-1:1,shx=lean+s*sw*.75,shy=shY+3;let hand,el;if(far){hand=[lean-sw*.5+F.leg*4,hipY+4];el=[lean-sw-2,shY+16]}else if(at===1){hand=[lean+sw*.3,shY-24];el=[lean+sw+5,shY-6]}else if(at===2){hand=[lean+sw*1.8+6,shY+12];el=[lean+sw*1.3,shY+6]}else{hand=[lean+sw+3,hipY+2];el=[lean+sw+4,shY+16]}
  const aw=(S.armW||5)*wd,col=far?sh(K[2],1):lg(x,shx-aw,0,shx+aw,0,[K[2],K[1],K[0]]);limb(x,[shx,shy],el,aw,aw*.8,col,1);limb(x,el,hand,aw*.8,aw*.62,far?sh(K[1],.7):K[1],1);ell(x,hand[0],hand[1],aw*.75,aw*.7);fst(x,far?sh(K[1],.7):K[1],.9);return hand};
 if(S.backFx)S.backFx(x,F,tc,S,{hipY,shY,lean,sw});
 if(S.wings){const W=S.wingC||['#3a3a48','#22222c','#101016'];const SW={W,span:S.wspan||1.1,bat:S.wings==='bat',C:W};wingPair(x,F,SW,lean-2,shY+2,0)}
 if(S.cape){pth(x,[[lean-sw,shY],[lean-sw*1.4,hipY+10],[lean-sw*1.2-6,-4+y0],[lean+sw*.4,-4+y0],[lean+sw*.6,shY]]);fst(x,G3(x,0,shY,0,0,S.cape),1)}
 if(S.arms>2){const n=S.arms-2;for(let i=0;i<n;i++){const a=-PI*.95+i*(PI*.9/(n-1||1)),r=26+(i%2)*6,hx2=lean+Math.cos(a)*r*.9,hy2=shY-4+Math.sin(a)*r*.75+(F.walk?Math.sin(ph+i)*2:0),shp=[lean+(i%2?3:-3),shY+2],aw=3.6*wd;limb(x,shp,[hx2,hy2],aw,aw*.7,sh(K[1],.78),.9);ell(x,hx2,hy2,aw,aw*.9);fst(x,sh(K[1],.8),.8);if(i%3===0){ell(x,hx2,hy2-4,4,3.4);fst(x,'#8a8478',.8)}}}
 arm(true);
 const lo=S.lower||'leg';if(lo==='leg'||lo==='oneleg'){const legs=lo==='oneleg'?[0]:[-1,1];for(const s of legs){const sw2=(s<0?F.leg2:F.leg)*6,hp=[lean*.3+s*4*wd,hipY],kn=[hp[0]+sw2*.5+2,hipY+17*(S.legL||1)],ft=[hp[0]+sw2,-2];const lw=(S.legW||5.4)*wd*(lo==='oneleg'?1.3:1);limb(x,hp,kn,lw,lw*.8,s<0?sh(K[2],1):lg(x,hp[0]-lw,0,hp[0]+lw,0,[K[2],K[1],K[0]]),1);limb(x,kn,ft,lw*.8,lw*.62,s<0?sh(K[1],.75):K[1],1);ell(x,ft[0]+2,ft[1]+.6,lw*.9,2.2);fst(x,S.footC||sh(K[2],.8),.8)}}
 else if(lo==='ghost'){pth(x,[[lean*.3-hw,hipY],[lean*.3-hw*1.2,hipY+14,-hw*.6+Math.sin(ph)*3,-8+y0],[-hw*.1,-14+y0],[hw*.3+Math.sin(ph+1)*3,-6+y0],[hw*.9,hipY+12,lean*.3+hw,hipY]]);fst(x,G3(x,0,hipY,0,0,[A(S.garbC?S.garbC[0]:C[0],.9),A(S.garbC?S.garbC[1]:C[1],.6),A(S.garbC?S.garbC[2]:C[2],.1)]),0)}
 else if(lo==='robe'){pth(x,[[lean*.3-hw,hipY-2],[-hw*1.45,-2+y0],[hw*1.45,-2+y0],[lean*.3+hw,hipY-2]]);fst(x,G3(x,-hw,0,hw,0,S.garbC||C),1);ell(x,hw*.8+F.leg*2,-1.6,3.4,1.8);fst(x,'#3a2a1a',.6)}
 else if(lo==='water'){pth(x,[[lean*.3-hw,hipY],[-hw*.4+Math.sin(ph)*2,-14+y0],[-hw*1.6,-2],[hw*1.6,-2],[hw*.4,-14+y0],[lean*.3+hw,hipY]]);fst(x,lg(x,0,hipY,0,0,['rgba(150,210,240,.9)','rgba(60,140,200,.85)','rgba(220,240,255,.9)']),.9);texture(x,'water',-hw*1.6,hipY,hw*3.2,-hipY,C,2)}
 else if(lo==='cloud'||lo==='swirl'){for(let i=0;i<5;i++){ell(x,lean*.3+Math.sin(ph+i)*3-(i%2?3:-3),hipY+6+i*6,hw*(1.1-i*.15),5);fst(x,lo==='cloud'?(i%2?'#6a7488':'#9aa2b4'):'rgba(230,240,255,.75)',.6)}}
 else if(lo==='serp'){const P=[];for(let i=0;i<=16;i++){const t=i/16;P.push([lean*.3-t*28+Math.sin(t*5+ph)*4,hipY+t*30-Math.max(0,t-.6)*20,(hw*.9)*(1-t*.7)])}tube(x,P.slice().reverse(),{BY:'#e0d8a0'},S.tailC||C,1);if(S.sting){const p=P[16];pth(x,[[p[0],p[1]],[p[0]-6,p[1]-10],[p[0]+2,p[1]-4]]);fst(x,'#2a1a10',.6)}}
 else if(lo==='twinserp'){for(const s of[-1,1]){const P=[];for(let i=0;i<=12;i++){const t=i/12;P.push([lean*.3+s*3+t*s*16,hipY+t*30-Math.max(0,t-.7)*18,5.4*(1-t*.6)])}tube(x,s<0?P:P.slice().reverse(),{BY:'#d8d0a0'},S.tailC||['#7a9a5a','#4a6a3a','#24361a'],s<0?.75:1);const p=P[12];sHead(x,{head:'snake',C:S.tailC||['#7a9a5a','#4a6a3a','#24361a']},p[0],p[1]-2,s<0?-PI:0,at,s<0?.75:1)}}
 else if(lo==='roots'){for(let i=0;i<6;i++)line2(x,'#5a3a1a',2.4,[[lean*.3+(i-2.5)*3,hipY],[(i-2.5)*7,-6,(i-2.5)*10,-1]]);pth(x,[[lean*.3-hw,hipY],[-hw,-10],[hw,-10],[lean*.3+hw,hipY]]);fst(x,lg(x,0,hipY,0,-10,['#7a5a3a','#4a3018']),1)}
 // tronco
 if(S.torso==='cauldron'){ell(x,lean,(shY+hipY)/2,sw*1.3,(hipY-shY)*.6);fst(x,rg(x,lean-3,(shY+hipY)/2-4,sw*1.5,['#c88a40','#8a5a20','#4a2a0a']),1.3);ell(x,lean,shY+2,sw*1.2,3);fst(x,'#2a1a0a',.8)}
 else{pth(x,[[lean*.3-hw,hipY],[lean-sw,shY+3],[lean-sw*.55,shY-3],[lean+sw*.55,shY-3],[lean+sw,shY+3],[lean*.3+hw,hipY]]);fst(x,G3(x,lean-sw,0,lean+sw,0,[K[0],K[1],K[2]]),1.2);clipDo(x,()=>{if(S.tex)texture(x,S.tex,lean-sw-2,shY-4,sw*2+4,hipY-shY+6,K,6);if(S.chestFx)S.chestFx(x,F,tc,S,{hipY,shY,lean,sw})})}
 const gb=S.garb,GC=S.garbC||['#e8e0c8','#b8a888','#6a5a40'];
 if(gb==='loin'){pth(x,[[lean*.3-hw,hipY-3],[lean*.3+hw,hipY-3],[lean*.3+hw*.6,hipY+12],[lean*.3-hw*.6,hipY+12]]);fst(x,G3(x,0,hipY,0,hipY+12,GC),.9)}
 else if(gb==='robe'||gb==='dress'){pth(x,[[lean-sw*.9,shY],[lean+sw*.9,shY],[lean*.3+hw*1.1,hipY+(gb==='dress'?20:4)],[lean*.3-hw*1.1,hipY+(gb==='dress'?20:4)]]);fst(x,G3(x,-sw,0,sw,0,GC),1)}
 else if(gb==='armor'){pth(x,[[lean-sw*.85,shY+1],[lean+sw*.85,shY+1],[lean*.3+hw,hipY-1],[lean*.3-hw,hipY-1]]);fst(x,lg(x,-sw,0,sw,0,S.armC||['#d8dce4','#8a8e98','#3a3e48']),1.1);for(const s of[-1,1]){ell(x,lean+s*sw*.85,shY+2,5*wd,4);fst(x,lg(x,0,shY-2,0,shY+6,S.armC||['#e8ecf4','#8a8e98','#3a3e48']),1)}texture(x,'metal',lean-sw,shY,sw*2,hipY-shY,C,3)}
 else if(gb==='toga'){pth(x,[[lean-sw*.9,shY],[lean+sw*.3,shY],[lean*.3+hw,hipY+6],[lean*.3-hw,hipY+2]]);fst(x,G3(x,0,shY,0,hipY,GC),.9)}
 else if(gb==='rags'){pth(x,[[lean-sw*.9,shY+2],[lean+sw*.9,shY+2],[lean*.3+hw,hipY+8],[lean*.3+hw*.4,hipY+3],[lean*.3,hipY+10],[lean*.3-hw*.4,hipY+4],[lean*.3-hw,hipY+9]]);fst(x,G3(x,0,shY,0,hipY,GC),.9)}
 else if(gb==='leaves'){for(let i=0;i<8;i++){ell(x,lean*.3-hw+i*hw*.28,hipY+4+(i%2)*3,3,6,(i-4)*.15);fst(x,i%2?'#4a8a2a':'#6aa83a',.5)}}
 x.fillStyle=tc;x.fillRect(lean*.3-hw,hipY-4,hw*2,3);if(S.necklace){for(let i=0;i<7;i++){ell(x,lean-6+i*2,shY+1+Math.sin(i/6*PI)*3,1.2,1.2);fst(x,S.necklace[i%S.necklace.length],.3)}}
 gHead(x,S,at,hx,hy,tc);if(S.halo){x.strokeStyle=S.halo;x.lineWidth=1.6;x.beginPath();x.arc(hx-2,hy-2,12*(S.hsz||1.15),0,7);x.stroke()}
 const hand=arm(false);if(S.w){x.save();x.translate(hand[0],hand[1]);x.rotate(at===1?-1.3:at===2?1.5:.25+(S.wr||0));weapon(x,S.w,at,S.wo);x.restore()}
 if(S.off){x.save();x.translate(lean-sw*.4,hipY-4);weapon(x,S.off,0,S.offo);x.restore()}
 if(S.wings)wingPair(x,F,{W:S.wingC||['#3a3a48','#22222c','#101016'],span:S.wspan||1.1,bat:S.wings==='bat',C:S.wingC||['#3a3a48','#22222c','#101016']},lean,shY+1,1);if(S.frontFx)S.frontFx(x,F,tc,S,{hipY,shY,lean,sw,hand});x.restore()}
// ---------------- ARTRÓPODE / ESPECIAIS ----------------
function bug(x,F,tc,S){const C=S.C,at=F.atk,y0=-F.bob,ph=F.walk?F.ph:0;
 if(S.kind==='scorp'){const one=(ox,oy,s,k)=>{x.save();x.translate(ox,oy);x.scale(s,s);for(let i=0;i<4;i++){const lx=-8+i*5,sw=Math.sin(ph+i)*2;line2(x,sh(C[2],k),1.2,[[lx,-6],[lx-3+sw,-10],[lx-5+sw,-1]])}
   pth(x,[[-12,-5],[-12,-11,0,-11],[10,-10,12,-6],[10,-2,0,-2],[-10,-2,-12,-5]]);fst(x,R3(x,-1,-8,13,C.map(c=>sh(c,k))),1);for(let i=0;i<5;i++){const a=-PI*.15-i*.36-(at===1?.2:0),r=12+i*1.6;ell(x,-12+Math.cos(PI+a)*r*.5-i*2,-8-i*4.2,2.6-i*.2,2.2);fst(x,sh(C[1],k),.7)}pth(x,[[-20,-27],[-15,-31],[-14,-25]]);fst(x,'#2a1a10',.5);
   for(const s of[0,1]){line2(x,sh(C[1],k),1.6,[[10,-7+s*2],[16,-10+s*4]]);pth(x,[[16,-12+s*4],[22,-14+s*4+(at===2?-2:0)],[21,-9+s*4],[16,-8+s*4]]);fst(x,sh(C[1],k),.7)}ell(x,tc?10:10,-8,1.4,1.4);fst(x,tc,.4);x.restore()};
  one(-10,y0-2,.7,.72);one(10,y0-6,.7,.8);one(0,y0,.95,1);return}
 if(S.kind==='ant'){for(let i=0;i<3;i++){for(const far of[1,0]){const sw=Math.sin(ph+i*2+(far?PI:0))*3;line2(x,sh(C[2],far?.7:1),1.4,[[-2+i*5,-12+y0],[-6+i*5+sw,-18+y0],[-9+i*6+sw,-1]])}}
  ell(x,-16,-14+y0,10,8);fst(x,R3(x,-17,-17,11,C),1.1);ell(x,-3,-15+y0,6,4.6);fst(x,R3(x,-3,-17,7,C),1);ell(x,8,-18+y0,6.4,5.6);fst(x,R3(x,8,-20,7,C),1);
  for(const s of[0,1])line2(x,C[1],1,[[10,-22+y0],[14+s*3,-30+y0],[18+s*3,-28+y0]]);line2(x,'#2a1a10',1.4,[[13,-15+y0],[17,-13+y0+(at===2?3:0)]]);ell(x,17,-19+y0,4,3);fst(x,'#f0d050',.6);ell(x,-3,-11+y0,2,1.4);fst(x,tc,.4);return}
 if(S.kind==='centi'){const n=12;for(let i=n;i>=0;i--){const px=-30+i*5,py=-7+Math.sin(ph+i*.7)*2+y0;for(const far of[1,0])line2(x,sh('#e0a040',far?.7:1),1,[[px,py],[px-2+(far?-2:2),py+7]]);ell(x,px,py,4.2,3.6);fst(x,R3(x,px,py-1,5,C),.9)}const hx=34,hy=-10+y0;ell(x,hx,hy,5,4.4);fst(x,R3(x,hx,hy-1,6,C),1);for(const s of[-1,1])line2(x,'#2a1a10',1.2,[[hx+3,hy+1],[hx+7,hy+s*3+(at===2?2:0)]]);line2(x,C[0],.8,[[hx+2,hy-3],[hx+8,hy-10]]);eye(x,hx+2,hy-1,.8,S);ell(x,0,y0-10,1.6,1.6);fst(x,tc,.4);return}
 if(S.kind==='snail'){const sw=F.walk?Math.sin(ph)*1.5:0;pth(x,[[-26,-2],[-20,-8,0,-9],[16,-9,22,-6],[30,-12+sw,32,-18],[34,-12,28,-3],[20,0,0,0],[-26,-2]]);fst(x,lg(x,0,-18,0,0,['#f4f0e6','#d8cfc0','#a89a88']),1.1);line2(x,'#d8cfc0',1.2,[[30,-15],[33,-24]]);line2(x,'#d8cfc0',1.2,[[28,-14],[29,-22]]);ell(x,33,-24,1.2,1.2);fst(x,'#3a2a1a',0);
  ell(x,-6,-22+y0*.3,20,18);fst(x,rg(x,-10,-28,22,['#ffffff','#ece6da','#b8ae9a']),1.4);x.strokeStyle='#a89a84';x.lineWidth=1.4;x.beginPath();for(let t=0;t<13;t+=.25){const r=17-t*1.25;x.lineTo(-6+Math.cos(t)*r,-22+Math.sin(t)*r*.9)}x.stroke();for(let i=0;i<9;i++){ell(x,-6+Math.cos(i*.7)*15,-22+Math.sin(i*.7)*13,1.2,1.2);fst(x,['#ffffff','#e8d8a0'][i%2],.3)}ell(x,-6,-4,6,1.8);fst(x,tc,.5);return}}
// ---------------- registro ----------------
const ARCH={quad:[190,150,.5],bird:[200,175,.5],serp:[220,175,.5],giant:[170,210,.52],bug:[190,120,.5]};
function reg(k,arch,S){if(!UT[k])return;const d=ARCH[arch];PRO_DEF[k]={W:d[0],H:d[1],k:d[2]*(S.k||1)};const fn=arch==='quad'?quad:arch==='bird'?bird:arch==='serp'?serp:arch==='giant'?giant:bug;PRO_DRAW[k]=S.alpha?(x,F,tc)=>{x.globalAlpha=S.alpha;fn(x,F,tc,S);x.globalAlpha=1}:(x,F,tc)=>fn(x,F,tc,S);UT[k].art='own'}
return{reg,quad,bird,serp,giant,bug,weapon,line2,texture,qHead,qTail,bHead,bTail,wingPair,sHead,tube}})();

// ================= p89b: fichas visuais (anatomia própria) de cada criatura =================
{const PI=Math.PI;const Q=(k,S)=>CK.reg(k,'quad',S),B=(k,S)=>CK.reg(k,'bird',S),SP=(k,S)=>CK.reg(k,'serp',S),GI=(k,S)=>CK.reg(k,'giant',S),BG=(k,S)=>CK.reg(k,'bug',S),L2=CK.line2;
 const blanket=(col,trim)=>(x,F,tc,S,L,D,by)=>{pth(x,[[-L*.45,by-D*1.02],[L*.42,by-D*1.06],[L*.5,by+D*.35],[-L*.5,by+D*.38]]);fst(x,lg(x,0,by-D,0,by+D*.4,[col[0],col[1],col[2]]),1);x.strokeStyle=trim;x.lineWidth=2;x.beginPath();x.moveTo(-L*.5,by+D*.3);x.lineTo(L*.5,by+D*.28);x.stroke();for(let i=0;i<6;i++){L2(x,trim,1,[[-L*.45+i*L*.18,by+D*.36],[-L*.45+i*L*.18,by+D*.62]])}};
 const sunBack=(r,c)=>(x,F,tc,S,L,D,by)=>{const g=x.createRadialGradient(-6,(by||-60)-18,2,-6,(by||-60)-18,r);g.addColorStop(0,c+'ee');g.addColorStop(.5,c+'66');g.addColorStop(1,c+'00');x.fillStyle=g;x.beginPath();x.arc(-6,(by||-60)-18,r,0,7);x.fill()};
 const ripple=(x,w)=>{for(let i=0;i<3;i++){ell(x,0,-1,w-i*8,4-i);x.strokeStyle='rgba(160,210,240,'+(.7-i*.2)+')';x.lineWidth=1.4;x.stroke()}};
 const sparks=(x,cx,cy,r,col)=>{x.shadowColor=col;x.shadowBlur=5;for(let i=0;i<4;i++){const a=i*1.7+cx*.1,px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r*.6;L2(x,col,1,[[px,py],[px+3,py-4],[px+1,py-5],[px+5,py-10]])}x.shadowBlur=0};
 // ---------- GREGOS ----------
 B('aguiaz',{C:['#a8784a','#6a4422','#3a2210'],W:['#8a5a30','#5a3418','#2a160a'],HC:['#fbf6ec','#e0d6c0','#9a8c70'],beak:'hook',tail:'wedge',TC:'#f4eee0',span:1.35,sz:1.15,legC:'#e8c040',grab:1,grabFn:(x,gx,gy)=>{x.shadowColor='#fff0a0';x.shadowBlur=6;L2(x,'#ffe060',1.8,[[gx-8,gy],[gx-2,gy+3],[gx-4,gy+5],[gx+6,gy+9]]);x.shadowBlur=0}});
 B('coruja',{head:'owl',C:['#c8b090','#8a7458','#4a3a28'],W:['#a89070','#6a5a40','#3a2e1e'],face:'#efe2c8',pat:'spots',sz:.85,tail:'short',span:.95,front:(x,F,tc,S,by,sz)=>{L2(x,'#5a7a3a',1,[[10,by+8],[16,by+12]]);for(let i=0;i<3;i++){ell(x,11+i*2,by+9+i*1.2,1.6,.8,.5);fst(x,'#7a9a4a',.3)}}});
 GI('erinia',{wspan:1.7,h:1.15,wd:.85,C:['#d8d0d8','#9a909c','#5a505c'],garb:'dress',garbC:['#3a2a3a','#1e141e','#0a060a'],head:'human',snakes:1,hairlong:1,hairC:'#1a141a',wings:'bat',wingC:['#4a3a4a','#2a1e2a','#140e14'],w:'torch',glow:'#ff4030'});
 GI('argos',{h:1.45,wd:1.15,C:['#e0b890','#b08060','#6a4a30'],tex:'eyes',head:'human',garb:'loin',garbC:['#8a5a3a','#5a3a20','#2a1a0a'],w:'club',beard:'#4a3020'});
 GI('hecaton',{h:1.5,wd:1.3,arms:8,head:'multi',C:['#c8a888','#8a6a50','#4a3828'],garb:'loin',garbC:['#6a6a6a','#3a3a3a','#1a1a1a'],w:'boulder',armW:5.6});
 Q('pantera',{head:'feline',C:['#f0c870','#c89038','#7a5418'],pat:'rosette',PC:['','','#3a2410'],tail:'thin',L:1.05,H:.95,front:(x,F,tc,S,L,D,by)=>{for(let i=0;i<6;i++){ell(x,L*.55+i*2.4,by-D*.6+Math.sin(i)*2,2.2,1.4,.6);fst(x,'#4a8a2a',.3)}for(let i=0;i<5;i++){ell(x,L*.7+(i%2)*2,by-D*.2+i*1.6,1.4,1.4);fst(x,'#6a2a8a',.3)}}});
 Q('corca',{head:'cervine',horn:'gold',C:['#f2d27a','#c8a040','#7a5a18'],feet:'hoof',hoofC:'#c87a2a',L:.95,H:1.25,lw:.7,tail:'short',neck:.9,na:55});
 GI('lareira',{h:1.1,wd:.9,lower:'robe',garb:'robe',garbC:['#f0e6d0','#c8b898','#8a7a5a'],C:['#e8c8a8','#b89070','#7a5a40'],head:'human',veil:'#e8e0d0',w:'torch',backFx:(x,F,tc,S,o)=>{const g=x.createRadialGradient(o.lean,o.shY+10,2,o.lean,o.shY+10,30);g.addColorStop(0,'rgba(255,170,60,.55)');g.addColorStop(1,'rgba(255,120,20,0)');x.fillStyle=g;x.beginPath();x.arc(o.lean,o.shY+10,30,0,7);x.fill()}});
 GI('campe',{wspan:1.5,h:1.3,lower:'serp',sting:1,tailC:['#5a6a3a','#36442a','#1a2210'],C:['#8a9a7a','#5a6a4a','#2a3a20'],head:'beast',hairC:'#1a2a1a',wings:'bat',wingC:['#4a5a3a','#2a3620','#141c0e'],w:'claws',glow:'#d0ff40'});
 SP('piton',{C:['#c8b070','#8a6a30','#4a3410'],diamond:'#3a2410',thick:1.5,len:1.3,head:'snake',BY:'#e8dca8',rise:.8});
 SP('dragis',{C:['#4a8a5a','#2a5a3a','#123020'],head:'snake',headX:'crest',dorsal:'crest',thick:1.2,len:1.2,BY:'#d8e0a0',glow:'#ffd030'});
 // ---------- EGÍPCIOS ----------
 BG('escisis',{k:1.6,kind:'scorp',C:['#e0b060','#a87830','#5a3a10']});
 B('milhafre',{C:['#b07a4a','#7a4a28','#3a2210'],W:['#9a6a3a','#5a3a1a','#2a1a0a'],HC:['#e8dcc8','#b8a888','#6a5a40'],beak:'hook',tail:'forked',TC:'#8a5a30',span:1.3});
 SP('sernome',{C:['#d8b050','#a07820','#5a3a08'],head:'snake',thick:.8,len:.9,glow:'#80ffe0',bands:['#2a6aa0','#d8b050'],front:(x,F,tc,S,P)=>{const p=P[P.length-1];x.fillStyle='rgba(120,255,220,.8)';x.font='bold 6px serif';['☥','✦','◉'].forEach((g,i)=>x.fillText(g,p[0]-14+i*9,p[1]-10-(i%2)*4))}});
 Q('gatora',{head:'feline',C:['#f0b060','#c87a28','#7a4410'],pat:'stripes',PC:['','','#8a4a10'],tail:'thin',L:1.05,front:(x,F,tc,S,L,D,by)=>{x.save();x.translate(L*1.08,by+D*.2);x.rotate(F.atk===2?.6:-.6);pth(x,[[0,0],[2,-3],[14,-4],[2,1]]);fst(x,'#e8ecf4',.7);x.fillStyle='#6a4a2a';x.fillRect(-4,-1.6,5,3);x.restore()}});
 Q('hiposet',{head:'hippo',C:['#9a5a50','#6a3a34','#3a1e1a'],L:1.25,H:.6,bulk:1.6,lw:1.6,feet:'pad',tail:'short',neck:.15,na:10,hs:1.2,belly:.2});
 Q('asno',{head:'equine',C:['#c8beb0','#968a7a','#5a5044'],feet:'hoof',tail:'forked',TC:'#3a2e24',MC:'#3a2e24',mane:'neck',L:.95,H:1.05,neck:.8,na:50,body:(x,F,tc,S,L,D,by)=>{L2(x,'#4a3e34',1.4,[[-L,by-D*.6],[L*.6,by-D*1.05]])},front:(x,F,tc,S,L,D,by,hx,hy)=>{for(const s of[0,3]){ell(x,hx-3+s,hy-13,2.2,7,-.2+s*.08);fst(x,'#968a7a',.8)}}});
 Q('apis',{head:'bovine',horn:'lyre',disk:'uraeus',C:['#4a4440','#24201e','#0e0c0a'],blaze:'#f4f0e6',feet:'hoof',tail:'tuft',hump:.25,L:1.1,bulk:1.25,H:.95,body:blanket(['#d04a2a','#a02a14','#5a1408'],'#e8c040')});
 Q('carmendes',{head:'ovine',horn:'wavy',WC:'#e8dcc0',C:['#e8dcc0','#b8a888','#7a6a50'],pat:'wool',feet:'hoof',tail:'short',bulk:1.15,disk:'sun'});
 Q('gatob',{head:'feline',C:['#3a3438','#1e1a1e','#0a080a'],collar:'#e0b040',tail:'thin',L:.9,H:.95,k:.9,front:(x,F,tc,S,L,D,by,hx,hy)=>{ell(x,hx-2,hy+3,1,1.6);fst(x,'#f0c040',.4)}});
 Q('leoasek',{head:'feline',C:['#e8b860','#b8803a','#6a4418'],disk:'uraeus',tail:'thin',tuft:'#6a4418',L:1.1,bulk:1.05});
 Q('vacahat',{head:'bovine',horn:'lyre',disk:'uraeus',C:['#f6efe2','#d8ccb8','#9a8a70'],pat:'spots',PC:['','','#5a4030'],feet:'hoof',tail:'tuft',bulk:1.1,collar:'#30a0a0',front:(x,F,tc,S,L,D,by)=>{for(let i=0;i<7;i++){ell(x,L*.8+i*1.4,by-D*.2+Math.sin(i*.5)*3,1.2,1.2);fst(x,i%2?'#30a0a0':'#e0b040',.3)}}});
 GI('babuino',{h:1.1,hsz:1.7,hunch:1,C:['#c8c0a8','#9a9278','#5a5444'],head:'baboon',face:'#e09a8a',moondisk:1,tex:'fur',legL:.8,w:'orb',wo:{OC:'#e8f0ff'}});
 Q('criosfinge',{head:'ovine',horn:'ram',WC:'#d8b068',C:['#e8c070','#b88a3a','#6a4a18'],tail:'thin',tuft:'#6a4a18',L:1.15,H:.8,bulk:1.15,neck:.3,front:(x,F,tc,S,L,D,by,hx,hy)=>{for(let i=0;i<5;i++){pth(x,[[hx-6+i*1.2,hy+4],[hx-9+i*1.2,hy+16],[hx-7+i*1.2,hy+16],[hx-4+i*1.2,hy+4]]);fst(x,i%2?'#2a4aa0':'#e0b040',.3)}}});
 Q('ammit',{head:'croc',C:['#c89848','#8a6428','#4a3010'],HC:['#6a8a4a','#3a5a2a','#1a2a10'],mane:'lion',MC:'#a8701a',MA:'#e0a040',tail:'short',L:1.1,bulk:1.3,lw:1.3,H:.8,hs:1.1,body:(x,F,tc,S,L,D,by)=>{x.save();x.beginPath();x.rect(-L*1.3,by-D*2,L*1.05,D*4);x.clip();ell(x,-L*.4,by,L*.85,D*1.2);x.fillStyle='rgba(110,90,96,.75)';x.fill();x.restore()}});
 // ---------- NÓRDICOS ----------
 Q('sleipnir',{head:'equine',C:['#d8dce0','#9aa0a8','#5a6068'],legs:8,feet:'hoof',tail:'horse',MC:'#f0f2f4',mane:'neck',L:1.25,H:1.1,neck:.9,na:50,pat:'dapple',body:blanket(['#3a4a6a','#22304a','#101828'],'#c8c8d0')});
 GI('guardbil',{h:1.35,wd:1.25,C:['#e8c8a0','#b89070','#6a4a30'],garb:'armor',armC:['#d8b880','#9a7840','#4a3a1a'],head:'helm',beard:'#c84a20',w:'mace',chestFx:(x,F,tc,S,o)=>{sparks(x,o.lean,o.shY+12,6,'#bfe8ff')}});
 SP('jormun',{C:['#4a8a8a','#2a5a62','#12303a'],head:'west',HN:'#c8d8c0',thick:1.9,len:1.3,amp:1.6,waves:1.4,dorsal:'fins',DC:'#7ac0b0',BY:'#a8c8b0',rise:1.3,tex:'scales',back:(x)=>ripple(x,60)});
 Q('svadil',{head:'equine',C:['#8a5a30','#5a3418','#2a160a'],L:1.3,bulk:1.4,H:1.05,lw:1.4,feet:'hoof',tail:'horse',MC:'#1e1008',mane:'neck',neck:.8,na:42,hs:1.15,back:(x,F,tc,S,L,D,by)=>{pth(x,[[-L*2.1,-22],[-L*1.3,-24],[-L*1.25,-2],[-L*2.15,-2]]);fst(x,lg(x,0,-24,0,-2,['#b8b4aa','#7a766c','#3e3a34']),1.2);L2(x,'#5a3a1a',1.2,[[-L*1.25,-12],[-L*.9,by]])}});
 Q('skoll',{pair:1,head:'canine',C:['#c8a878','#8a7048','#4a3a22'],C2:['#8a90a8','#5a6078','#2a3044'],tail:'bushy',slope:.3,back:(x)=>{const s=(cx,cy,c0,c1)=>{const g=x.createRadialGradient(cx,cy,1,cx,cy,12);g.addColorStop(0,c0);g.addColorStop(1,c1);x.fillStyle=g;x.beginPath();x.arc(cx,cy,9,0,7);x.fill()};s(-46,-96,'#fff6c0','rgba(255,160,40,.2)');s(30,-104,'#f4f6ff','rgba(160,180,255,.15)')}});
 B('falcao',{C:['#8a8a90','#5a5a64','#2a2a34'],W:['#7a7a84','#4a4a56','#22222a'],breast:'#efe2c8',beak:'hook',tail:'wedge',span:1.15,sz:.95,legC:'#f0c030'});
 Q('gulltop',{head:'equine',C:['#e8c070','#c09040','#7a5a1a'],MC:'#fff0a0',mane:'neck',tail:'horse',feet:'hoof',hoofC:'#f0c040',L:1.1,H:1.15,neck:.9,na:52});
 GI('glitnir',{h:1.3,wd:1.1,garb:'armor',armC:['#f4f6fa','#b8c0cc','#6a7480'],C:['#e8d0b0','#b89878','#6a5038'],head:'helm',glow:'#ffe080',w:'staff',wo:{SC:'#e0b040',top:(x)=>{L2(x,'#e0b040',1,[[-7,-46],[7,-46]]);for(const s of[-1,1]){L2(x,'#e0b040',.6,[[s*7,-46],[s*7,-40]]);ell(x,s*7,-39,3,1);fst(x,'#f0c040',.4)}}},off:'shield',offo:{M:['#f8e8a0','#e0b040','#8a6010']}});
 B('avenoa',{C:['#f8f8f8','#d8dce0','#9aa0a8'],W:['#c8ccd4','#8a909a','#2a2a2e'],beak:'short',beakC:'#f0c030',tail:'short',span:1.4,sz:.9});
 Q('garmr',{head:'canine',C:['#4a3a3a','#2a1e1e','#120c0c'],glow:'#ff4020',tail:'bushy',TT:'#2a1e1e',L:1.1,H:1.05,bulk:1.1,slope:.2,collar:'#8a8a90',bellyC:'rgba(150,30,20,.35)',front:(x,F,tc,S,L,D,by)=>{for(let i=0;i<3;i++){ell(x,L*.95+i*3,by-D*.1+i*2,1.6,1.1,.6);x.strokeStyle='#9a9aa0';x.lineWidth=1;x.stroke()}}});
 GI('landvidi',{h:1.3,wd:1.05,C:['#8a9a6a','#5a6a40','#2a3a1a'],tex:'bark',head:'tree',leafC:['#8ab060','#4a7a2a','#24401a'],garb:'leaves',footC:'#2a1a0a',legW:6.6,w:'sword'});
 GI('macas',{h:1.05,wd:.85,lower:'robe',garb:'robe',garbC:['#c8e0a0','#8ab060','#4a7030'],C:['#f0d8c0','#c8a888','#8a6a50'],head:'human',hairlong:1,hairC:'#e8c860',crown:'#8ac050',w:'basket'});
 Q('audhumla',{head:'bovine',horn:'bull',C:['#ffffff','#e0e6ee','#a8b4c4'],feet:'hoof',tail:'tuft',L:1.35,bulk:1.5,H:1.1,hump:.2,belly:.25,muz:'#e8c8c8',body:(x,F,tc,S,L,D,by)=>{for(let i=0;i<4;i++){ell(x,-L*.2+i*3,by+D*1.08,1.4,2.6);fst(x,'#f0b8b8',.5)}x.fillStyle='rgba(200,235,255,.8)';for(let i=0;i<8;i++){x.fillRect(-L+i*L*.28,by-D*1.1+(i%3)*3,1.4,1.4)}}});
 // ---------- ASTECAS ----------
 B('colibri',{C:['#7af0a0','#2ab070','#106a40'],W:['#9af0d0','#40a8a0','#1a5a5a'],breast:'#ff4a6a',beak:'needle',tail:'forked',TC:'#1a6a5a',sz:.75,span:.8,alt:1.1,pat:'scales'});
 B('quetzalave',{C:['#6ae08a','#2a9a5a','#105a30'],W:['#5ad07a','#2a8a4a','#104a24'],breast:'#e02a30',beak:'short',beakC:'#f0d040',crest:'crestlong',CC:'#3ac070',tail:'long',TC:'#3ac070',TC2:'#f4f0e0',span:1.1});
 BG('formiga',{k:1.5,kind:'ant',C:['#4a4248','#221e22','#08060a']});
 B('peru',{pose:'stand',C:['#4ac090','#1a7a5a','#0a3a2a'],W:['#3aa080','#1a6a50','#0a3a2a'],HC:['#c8e0f0','#7ab0d0','#3a6a90'],crest:'snood',beak:'short',tail:'fanUp',TC:'#2a9a6a',TC2:'#c8f0e0',sz:1.2,neckRing:'#40d0a0',legC:'#c8a080'});
 SP('serpchuva',{C:['#6ac0e0','#2a80b0','#104a70'],head:'snake',headX:'cloud',dorsal:'feathers',DC:'#4ad0a0',hover:1,alt:.9,thick:.9,len:1.1,BY:'#d8f0f8',front:(x,F,tc,S,P)=>{x.fillStyle='rgba(150,210,255,.8)';for(let i=0;i<9;i++){const p=P[2+i*2];x.fillRect(p[0],p[1]+10+((i*7)%9),1,4)}}});
 Q('xolo',{head:'canine',C:['#5a5458','#3a3438','#1a161a'],tail:'thin',L:.9,H:1.05,lw:.8,hs:.95,collar:'#30c0c0',earCol:'#4a4448',front:(x,F,tc,S,L,D,by,hx,hy)=>{furEll(x,hx-1,hy-7,3,2,6,.4,0);fst(x,'#d8d0c8',.4)}});
 GI('semeador',{h:1.05,C:['#c8905a','#9a6a3a','#5a3a1a'],head:'corn',garb:'loin',garbC:['#f0e8d0','#c8b898','#8a7a5a'],w:'digging',off:'bag'});
 GI('espmilho',{h:1.25,wd:.75,C:['#c8d870','#8aa83a','#4a6a1a'],skinC:['#d8e890','#9ab84a','#5a7a2a'],head:'corn',tex:'bark',lower:'ghost',garbC:['#c8d870','#8aa83a','#4a6a1a'],w:'orb',wo:{OC:'#ffe060'},chestFx:(x,F,tc,S,o)=>{for(let i=0;i<3;i++){ell(x,o.lean-6+i*6,o.shY+12+i*3,2.2,5,.3);fst(x,'#f0d050',.5)}}});
 GI('dualidade',{h:1.2,C:['#f4e8c8','#a89878','#3a3048'],head:'half',lower:'ghost',garb:'toga',garbC:['#e8d8b0','#6a5a8a','#1a1428'],w:'orb',wo:{OC:'#ffd040'},off:'orb',offo:{OC:'#9ad8ff'},chestFx:(x,F,tc,S,o)=>{x.fillStyle='rgba(20,14,40,.55)';x.fillRect(o.lean-o.sw-2,o.shY-6,o.sw+2,60)}});
 GI('guerest',{h:1.15,C:['#3a4a8a','#22306a','#101a40'],head:'mask',maskC:['#2a2a5a','#1a1a3a','#0a0a1a'],paint:'#f0f0ff',garb:'loin',garbC:['#e8e0c8','#b8a888','#6a5a40'],w:'macuahuitl',chestFx:(x,F,tc,S,o)=>{x.fillStyle='#ffffff';for(let i=0;i<9;i++){x.fillRect(o.lean-o.sw+((i*7)%(o.sw*2)),o.shY+((i*11)%28),1.4,1.4)}},backFx:(x,F,tc,S,o)=>{for(let i=0;i<5;i++)L2(x,i%2?'#3ac070':'#e8d040',1.6,[[o.lean-4,o.shY+2],[o.lean-10-i*3,o.shY-20-i*3]])}});
 // ---------- JAPONESES ----------
 B('yatagarasu',{C:['#3a3a48','#1a1a24','#08080c'],W:['#3a3a50','#1a1a28','#0a0a10'],beak:'crow',legs:3,legC:'#3a3a3a',halo:1,sz:1.05,span:1.25,tail:'wedge',glow:'#ffb020'});
 B('galo',{pose:'stand',C:['#f0a040','#c86020','#6a2a10'],W:['#a84a20','#6a2a10','#2a0a04'],HC:['#f8c060','#e08030','#8a3a10'],crest:'comb',beak:'short',tail:'sickle',legH:1.1,legC:'#e8c040'});
 Q('shinme',{head:'equine',C:['#ffffff','#e8ecf0','#a8b0bc'],MC:'#f4f6f8',mane:'neck',tail:'horse',feet:'hoof',L:1.1,H:1.15,neck:.9,na:52,body:blanket(['#d83a2a','#a02014','#5a0c06'],'#f0c040'),front:(x,F,tc,S,L,D,by,hx,hy)=>{for(let i=0;i<2;i++){x.fillStyle='#ffffff';x.strokeStyle='#9aa0aa';x.lineWidth=.4;pth(x,[[L*.7+i*5,by-D*.4],[L*.7+i*5+3,by-D*.4],[L*.7+i*5+1,by+D*.1],[L*.7+i*5+4,by+D*.1],[L*.7+i*5+2,by+D*.6]],false);x.stroke()}}});
 SP('orochi',{heads:8,tails:6,C:['#6a5a4a','#3a3028','#1a140e'],HC:['#7a6a52','#4a3a28','#1e160c'],head:'orochi',glow:'#ff2020',BY:'#c83a2a',dorsal:'moss',thick:1.25,neckR:4,tex:'scales'});
 GI('tempest',{h:1.25,C:['#9aa6c0','#5a6684','#2a3248'],head:'cloud',lower:'cloud',w:'orb',wo:{OC:'#fff6a0'},frontFx:(x,F,tc,S,o)=>{sparks(x,o.hand[0],o.hand[1]-6,8,'#fff6a0')},backFx:(x,F,tc,S,o)=>{for(let i=0;i<3;i++){x.strokeStyle='rgba(200,220,255,.6)';x.lineWidth=1.2;x.beginPath();x.arc(o.lean,o.shY+10,18+i*6,-2.6+i*.3,-1+i*.3);x.stroke()}}});
 GI('ponte',{h:1.45,wd:1.15,C:['#e0c0a0','#b08868','#6a4a30'],garb:'armor',armC:['#c84a3a','#8a2a20','#4a1410'],head:'helm',glow:'#9ad8ff',w:'naginata',wo:{tassel:'#e0b040'},backFx:(x,F,tc,S,o)=>{const cols=['#e04040','#f0a030','#f0e040','#40b060','#4080e0'];cols.forEach((c,i)=>{x.strokeStyle=c+'aa';x.lineWidth=2;x.beginPath();x.arc(o.lean,o.hipY+30,34-i*2.2,PI*1.1,PI*1.9);x.stroke()})}});
 GI('pessego',{h:1.15,C:['#8a6a4a','#5a3e24','#2a1a0a'],tex:'bark',head:'tree',leafC:['#a8d080','#5a9a3a','#2a5a1a'],blossom:'#ffb0c8',lower:'roots',w:'branch'});
 GI('guerespi',{h:1.25,wd:1.05,alpha:.82,C:['#bfe8ff','#7ab0d8','#3a6a98'],skinC:['#d8f0ff','#9ac8e8','#5a8ab8'],garb:'armor',armC:['#a8c8e8','#5a7a9a','#2a3a5a'],head:'helm',glow:'#e0ffff',lower:'ghost',garbC:['#bfe8ff','#7ab0d8','#3a6a98'],w:'naginata'});
 GI('shikome',{h:1.05,wd:.8,hunch:1.2,C:['#a8a888','#6a6a52','#3a3a28'],head:'beast',hairC:'#1a1a14',hairlong:1,glow:'#ff3020',garb:'rags',garbC:['#6a6a6a','#3a3a3a','#1a1a1a'],w:'claws',legL:.85});
 Q('raiju',{head:'weasel',C:['#d8f0ff','#7ab8f0','#2a5ab0'],glow:'#ffffff',tail:'bolt',H:.9,lw:.8,slope:-.1,muz:'#ffffff',body:(x,F,tc,S,L,D,by)=>sparks(x,0,by-D,D*1.4,'#e8f8ff')});
 Q('kamaitachi',{head:'weasel',C:['#e0c8a0','#b08a5a','#6a4a24'],tail:'bushy',TT:'#fff4e0',H:.65,bulk:.75,lw:.75,L:1.1,front:(x,F,tc,S,L,D,by)=>{pth(x,[[L*.6,-8],[L*1.2,-16,L*1.3,-6],[L*1,-10,L*.7,-6]]);fst(x,'#e8ecf4',.6);x.strokeStyle='rgba(220,240,255,.6)';x.lineWidth=1;for(let i=0;i<3;i++){x.beginPath();x.arc(-6,by,14+i*5,-.4,1.4);x.stroke()}}});
 Q('coelho',{head:'lago',C:['#ffffff','#e6e8ee','#aeb4c4'],tail:'pom',L:.8,H:.7,hs:1.1,back:(x,F,tc,S,L,D,by)=>{ell(x,-14,by-34,15,15);fst(x,rg(x,-16,by-36,16,['#fffbe8','#f0e6c0','#c8bc90']),.6)},front:(x,F,tc,S,L,D,by)=>{pth(x,[[L*1.1,-12],[L*1.7,-12],[L*1.55,-1],[L*1.25,-1]]);fst(x,'#a87a4a',.8);L2(x,'#c89a6a',2,[[L*1.4,-12],[L*1.2,-22+(F.atk?6:0)]])}});
 SP('gozuryu',{heads:5,C:['#e0c050','#a08020','#5a4008'],HC:['#d0d860','#90a028','#4a5808'],head:'ox',DC:'#40b0a0',dorsal:'fins',tex:'scales',BY:'#f0e8b0',thick:1.15,neckR:4.6,glow:'#40ffe0',back:(x)=>ripple(x,56)});
 SP('ryu',{hover:1,C:['#4ac0a8','#1a8a7a','#0a4a44'],head:'east',DC:'#f0e8c0',dorsal:'mane',legs4:1,len:1.4,thick:1.05,amp:1.2,waves:2.6,BY:'#e8e0a8',glow:'#ffd040',front:(x,F,tc,S,P)=>{const p=P[Math.round(P.length*.62)];const g=x.createRadialGradient(p[0]+8,p[1]+16,0,p[0]+8,p[1]+16,6);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#bfefff');g.addColorStop(1,'rgba(120,200,255,0)');x.fillStyle=g;x.beginPath();x.arc(p[0]+8,p[1]+16,6,0,7);x.fill();for(let i=0;i<3;i++){const cx=-34+i*30,cy=-34+(i%2)*8;for(let j=0;j<4;j++){ell(x,cx+j*5-7,cy-(j%2)*3,5,4);fst(x,'rgba(255,255,255,.82)',0)}}}});
 Q('cervokas',{head:'cervine',horn:'antler',C:['#c8844a','#9a5a28','#5a3410'],pat:'dapple',feet:'hoof',tail:'short',H:1.2,lw:.7,neck:.9,na:55,front:(x,F,tc,S,L,D,by,hx,hy)=>{L2(x,'#d8c890',1.8,[[L*.75,by-D*.9],[hx-4,hy+5]]);for(let i=0;i<2;i++){pth(x,[[L*.9+i*4,by-D*.6],[L*.9+i*4+2,by-D*.6],[L*.9+i*4,by-D*.2],[L*.9+i*4+3,by]],false);x.strokeStyle='#fff';x.lineWidth=1;x.stroke()}}});
 Q('komainu',{head:'feline',horn:'one',C:['#c8c0b0','#9a9282','#5a5448'],mane:'curls',MC:'#7a7262',tail:'bushy',TC:'#8a8272',bulk:1.15,lw:1.15,H:.9,pat:'stone',collar:'#c83a2a'});
 // ---------- HINDUS ----------
 Q('nandi',{head:'bovine',horn:'bull',C:['#ffffff','#e6e2da','#aaa498'],hump:.6,feet:'hoof',tail:'tuft',tuft:'#4a4440',L:1.15,bulk:1.3,collar:'#e0b040',body:blanket(['#c83a5a','#902040','#4a0c20'],'#f0c040'),front:(x,F,tc,S,L,D,by)=>{for(let i=0;i<8;i++){ell(x,L*.78+i*1.6,by-D*.3+Math.sin(i*.45)*4,1.8,1.8);fst(x,i%2?'#ff9a20':'#ffd030',.3)}}});
 SP('vasuki',{hs:1.7,coil:1,C:['#4a7ab0','#2a4a80','#12244a'],head:'cobra',spect:'#e0e8ff',gem:'#ff3050',BY:'#d8e0f0',thick:1.2,rise:1.6});
 GI('bhuta',{h:1,wd:.85,C:['#9a9aa8','#6a6a78','#3a3a46'],head:'beast',hairC:'#3a2a1a',belly:1,garb:'loin',garbC:['#e0a040','#a06a20','#5a3a10'],w:'bone',necklace:['#efe6cc'],legL:.85});
 SP('shesha',{hs:1.6,coil:1,C:['#f0f0f4','#c8ccd8','#8a90a8'],head:'hoods',nh:7,spect:'#3a60b0',BY:'#f8f0d8',thick:1.5,rise:1.5,back:(x)=>{const g=x.createRadialGradient(0,-60,4,0,-60,44);g.addColorStop(0,'rgba(255,240,200,.5)');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.beginPath();x.arc(0,-60,44,0,7);x.fill()}});
 B('jatayu',{C:['#8a6a4a','#5a3e24','#2a1a0a'],W:['#7a5a3a','#4a3018','#22140a'],HC:['#e8b8a0','#c88a70','#7a4a30'],bald:'#e0a890',neckRing:'#f0ece0',beak:'hook',beakC:'#d8c8a0',neck:.5,span:1.5,sz:1.2,tail:'wedge',crest:'crown'});
 B('hamsa',{pose:'stand',C:['#ffffff','#eef0f4','#b8c0cc'],W:['#ffffff','#e0e4ea','#a8b0bc'],beak:'duck',beakC:'#f08a20',neck:1.1,NC:'#f4f6f8',sz:1.15,legH:.6,legC:'#2a2a2a',front:(x)=>ripple(x,26)});
 Q('mushika',{head:'rodent',C:['#a8988a','#7a6a5c','#4a3e34'],tail:'rat',L:.75,H:.55,bulk:.8,lw:.8,k:.8,front:(x,F,tc,S,L,D,by)=>{ell(x,L*1.2,by+D*.2,3.4,3.4);fst(x,rg(x,L*1.2-1,by+D*.2-1,4,['#ffd080','#f0a030','#a06010']),.6)}});
 GI('gana',{h:.85,wd:1.25,belly:1,C:['#e0b080','#b88050','#7a5030'],head:'human',crown:'#e0b040',garb:'loin',garbC:['#f0c040','#c08a20','#7a5010'],w:'drum',necklace:['#f0c040','#e04030'],legL:.75});
 B('mayura',{pose:'stand',C:['#3a8ad8','#1a5aa8','#0a2a68'],W:['#8a7a50','#5a4a2a','#2a2010'],NC:'#2a7ad0',neck:.9,crest:'peacock',beak:'short',tail:'train',sz:1.05,legH:1.2,legC:'#9a8a7a'});
 Q('tigre',{head:'feline',C:['#f8a840','#d87a20','#8a4410'],pat:'stripes',PC:['','','#1a1008'],muz:'#fff6e8',tail:'thin',L:1.15,bulk:1.1,body:blanket(['#2a8a5a','#1a5a3a','#0a2a1a'],'#f0c040')});
 Q('cavsurya',{pair:1,head:'equine',C:['#f8d870','#e0a830','#8a6010'],C2:['#f0a040','#c87020','#6a3a08'],MC:'#fff4c0',mane:'neck',tail:'horse',feet:'hoof',L:1.1,H:1.1,neck:.9,na:50,back:(x,F,tc,S,L,D,by)=>{for(let i=0;i<12;i++){const a=i*PI/6;L2(x,'#ffd040',1,[[Math.cos(a)*30,by-30+Math.sin(a)*30],[Math.cos(a)*40,by-30+Math.sin(a)*40]])}}});
 Q('carnagni',{head:'ovine',horn:'ram',WC:'#e86a30',C:['#e87a40','#b84a1a','#6a2408'],pat:'wool',feet:'hoof',tail:'fire',bulk:1.15,glow:'#ffe040'});
 B('uluka',{head:'owl',C:['#f0d8a8','#c8a870','#7a5a30'],W:['#e0c890','#a8844a','#5a4020'],face:'#ffffff',eyeO:'#2a1a10',pat:'spots',sz:.95,tail:'short'});
 Q('chacais',{pair:1,head:'canine',C:['#c8a060','#906a30','#4a3410'],C2:['#6a5a4a','#3a3028','#1a140c'],tail:'bushy',TT:'#1a1008',H:1.05,lw:.75,slope:.15,L:.95});
 Q('simha',{head:'feline',C:['#f4c870','#d09a40','#8a5a1a'],mane:'lion',MC:'#c87a20',MA:'#f0b040',tail:'thin',tuft:'#8a4a10',L:1.15,bulk:1.15,H:1.05,body:blanket(['#c82a2a','#901818','#4a0808'],'#f0c040')});
 Q('makara',{head:'croc',trunk:1,C:['#4ab0a0','#2a7a7a','#104a4a'],tail:'fish',finC:'#7ad0c0',pat:'scales',L:1.25,H:.6,bulk:1.15,feet:'claw',back:(x)=>ripple(x,50)});
 SP('naga',{hs:1.7,C:['#3a4a7a','#1e2850','#0c1028'],head:'hoods',nh:5,spect:'#a0c0ff',BY:'#8aa0c8',thick:1.25,rise:1.4,back:(x)=>ripple(x,48)});
 GI('yaksha',{h:1.25,wd:1.2,belly:1,C:['#c89060','#9a6438','#5a3818'],crown:'#e0b040',head:'human',garb:'loin',garbC:['#e04a3a','#a02a20','#5a1410'],necklace:['#f0c040','#40c0a0'],w:'mace',wo:{M:['#f8e0a0','#e0b040','#8a6010']}});
 B('garuda',{C:['#f0a040','#d06a20','#7a3410'],W:['#e04a2a','#a02a14','#5a1408'],HC:['#f8d070','#e0a030','#8a5a10'],crest:'crown',beak:'hook',sz:1.35,span:1.45,tail:'fan',TC:'#e04a2a',breast:'#f8d070',legC:'#e0b040'});
 B('pomba',{C:['#c8ccd4','#9aa0aa','#5a606c'],W:['#b8bcc4','#8a909a','#4a505a'],neckRing:'#5ab090',beak:'short',beakC:'#3a3a3a',sz:.8,tail:'fan',eyeC:'#e04020'});
 // ---------- CELTAS ----------
 GI('caldeirao',{h:1.35,wd:1.3,belly:1,C:['#c89a70','#9a6a44','#5a3a20'],head:'human',beard:'#8a4a20',hairlong:1,hairC:'#8a4a20',garb:'loin',garbC:['#6a8a4a','#3a5a2a','#1a2a10'],w:'ladle',backFx:(x,F,tc,S,o)=>{ell(x,o.lean-14,o.shY+12,14,12);fst(x,rg(x,o.lean-18,o.shY+8,16,['#d8a050','#8a5a20','#3a2008']),1.2);ell(x,o.lean-14,o.shY+1,12,3);fst(x,'#2a1a08',.8);for(let i=0;i<3;i++){ell(x,o.lean-18+i*4,o.shY-6-i*4,3,2.4);fst(x,'rgba(240,240,240,.5)',0)}}});
 GI('uaithne',{h:1.05,wd:.85,head:'harp',hsz:1.4,C:['#c8a060','#8a6a30','#4a3410'],lower:'ghost',garbC:['#f0e0a0','#c8a050','#7a5a20'],tex:'bark',w:'orb',wo:{OC:'#ffe8a0'},frontFx:(x,F,tc,S,o)=>{x.fillStyle='#ffe8a0';x.font='7px serif';x.fillText('♪',o.lean+10,o.shY-20);x.fillText('♫',o.lean-16,o.shY-28)}});
 GI('brunab',{h:1.45,wd:1.3,C:['#a8a49a','#7a766c','#4a463e'],head:'stone',tex:'spiral',legW:7,armW:6.4,glow:'#9af0ff'});
 Q('cavgaine',{pair:1,head:'equine',C:['#6a5a52','#3e322c','#1e1612'],C2:['#9a8a7a','#6a5a4a','#3a2e22'],pat:'dapple',MC:'#1a1210',mane:'neck',tail:'horse',feet:'hoof',L:1.1,H:1.1,neck:.85,na:50});
 B('corvobat',{C:['#5a5a64','#3a3a42','#18181e'],W:['#2a2a32','#16161c','#08080a'],HC:['#2a2a32','#16161c','#08080a'],beak:'crow',tail:'wedge',span:1.2,glow:'#ff3030'});
 Q('loba',{head:'canine',C:['#b0805a','#7a5038','#3e2618'],tail:'bushy',TT:'#e8dcc8',L:1.05,H:1.05,slope:.15,glow:'#ff6020',earC:'#e8b0a0'});
 SP('serpcarn',{C:['#8aa850','#5a7a2a','#2a4010'],head:'snake',headX:'ram',diamond:'#2a3a10',thick:1.25,len:1.1,BY:'#e8e0a8',rise:1.1});
 Q('cervo',{head:'cervine',horn:'antler',C:['#a8784a','#7a4e2a','#3e2410'],feet:'hoof',tail:'short',L:1.15,H:1.25,lw:.75,neck:1,na:55,hs:1.15,front:(x,F,tc,S,L,D,by,hx,hy)=>{x.strokeStyle='#e0b040';x.lineWidth=1.8;x.beginPath();x.arc(hx-8,hy-12,4,0,PI*1.6);x.stroke()}});
 Q('touro',{head:'bovine',horn:'bull',HN:'#f4ecd8',C:['#6a5240','#3e2e22','#1a120c'],hump:.4,L:1.25,bulk:1.4,lw:1.25,feet:'hoof',tail:'tuft',pat:'dapple'});
 Q('twrch',{head:'boar',C:['#6a5a4a','#3e3228','#1a140c'],comb:1,tail:'short',L:1.15,bulk:1.3,H:.85,lw:1.2,feet:'hoof',slope:-.2,glow:'#ff8020',hs:1.15});
 GI('ogham',{h:1.15,wd:.95,lower:'robe',garb:'robe',garbC:['#e8e8e0','#b8b8b0','#7a7a72'],C:['#d8c0a0','#a88a6a','#6a5038'],head:'hood',garbHood:1,glow:'#9ad8ff',w:'ogham'});
 Q('cavsolar',{head:'equine',C:['#f8e8a0','#e8c050','#a07818'],MC:'#ff8a20',mane:'fire',tail:'fire',feet:'hoof',L:1.1,H:1.15,neck:.9,na:50,back:(x,F,tc,S,L,D,by)=>{x.save();x.translate(-6,by-26);x.strokeStyle='rgba(255,200,60,.85)';x.lineWidth=2.2;x.beginPath();x.arc(0,0,22,0,7);x.stroke();for(let i=0;i<8;i++){const a=i*PI/4+(F.walk?F.ph*.2:0);x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*22,Math.sin(a)*22);x.stroke()}x.restore()}});
 Q('eguaepona',{head:'equine',C:['#e8e4dc','#c0b8aa','#7a7266'],MC:'#5a4a3a',mane:'neck',tail:'horse',feet:'hoof',L:1.05,H:1.1,neck:.85,na:48,body:blanket(['#3a5aa0','#22387a','#101c44'],'#e8d8a0'),front:(x,F,tc,S,L,D,by)=>{ell(x,-L*.2,by-D*1.3,5,3);fst(x,'#c8904a',.6);for(let i=0;i<3;i++){ell(x,-L*.2-3+i*3,by-D*1.6,1.6,1.6);fst(x,['#d83a2a','#e8c030','#5a9a3a'][i],.3)}}});
 GI('angui',{h:1.3,wd:1.15,lower:'twinserp',C:['#d8b890','#a88060','#6a4a30'],head:'human',beard:'#5a4a3a',hairlong:1,hairC:'#5a4a3a',w:'boulder'});
 Q('ddraig',{head:'dragon',C:['#e04a3a','#a82a1a','#5a1408'],HC:['#e85a40','#b0301a','#5a1408'],wings:1,bat:1,W:['#e05a40','#a02a18','#4a1008'],span:1.3,tail:'croc',feet:'claw',L:1.15,H:.9,bulk:1.1,neck:1.1,na:50,pat:'scales',glow:'#ffd030'});
 GI('golem',{h:1.45,wd:1.35,C:['#7a7e88','#4a4e58','#22262e'],head:'helm',glow:'#ff8020',tex:'metal',w:'hammer',legW:7,armW:6.6,chestFx:(x,F,tc,S,o)=>{const g=x.createRadialGradient(o.lean,o.shY+12,1,o.lean,o.shY+12,8);g.addColorStop(0,'#fff0a0');g.addColorStop(.5,'#ff8020');g.addColorStop(1,'rgba(200,40,10,.2)');x.fillStyle=g;x.fillRect(o.lean-6,o.shY+6,12,12)}});
 GI('esprio',{h:1.1,wd:.85,head:'water',lower:'water',C:['#8ad0c0','#3a9a8a','#105a50'],skinC:['#b8f0e4','#5ac0b0','#1a7a6a'],tex:'water',hairlong:1,hairC:'#c8fff0',w:'orb',wo:{OC:'#c8fff0'},frontFx:(x,F,tc,S,o)=>{for(let i=0;i<4;i++){L2(x,'#5a8a3a',1.2,[[o.lean-14+i*3,-2],[o.lean-15+i*3,-18-i*2]]);ell(x,o.lean-15+i*3,-20-i*2,1.2,3);fst(x,'#7a5a2a',.3)}}});
 Q('cwn',{head:'canine',C:['#ffffff','#e8ecf0','#a8b0bc'],earCol:'#d82a2a',tail:'thin',L:1.05,H:1.15,lw:.75,glow:'#ff4040'});
 Q('cusith',{head:'canine',C:['#9a9aa0','#6a6a72','#3a3a42'],tail:'thin',L:1.1,H:1.2,lw:.7,slope:-.15,neck:.8,na:45,collar:'#e0b040'});
 GI('fomor',{h:1.4,wd:1.2,hunch:1,C:['#7a9a8a','#4a6a5a','#22362a'],head:'beast',horns:'goat',hairC:'#2a4a3a',glow:'#d0ff60',garb:'rags',garbC:['#4a6a4a','#2a3a2a','#141e14'],w:'harpoon',tex:'scales',frontFx:(x,F,tc,S,o)=>{for(let i=0;i<4;i++)L2(x,'#3a6a2a',1,[[o.lean-8+i*5,o.hipY],[o.lean-10+i*5,o.hipY+12]])}});
 GI('banshee',{h:1.1,wd:.8,lower:'ghost',alpha:.9,C:['#e8eef4','#b0bcc8','#6a7888'],head:'human',hairlong:1,hairC:'#f4f6fa',garb:'robe',garbC:['#c8d0d8','#8a96a4','#4a5664'],glow:'#c8e8ff',frontFx:(x,F,tc,S,o)=>{for(let i=0;i<3;i++){x.strokeStyle='rgba(200,230,255,'+(.7-i*.2)+')';x.lineWidth=1.2;x.beginPath();x.arc(o.lean+10,o.shY-12,6+i*5,-.8,.8);x.stroke()}}});
 // ---------- IORUBÁS ----------
 const beads=(c1,c2)=>(x,F,tc,S,L,D,by)=>{for(let i=0;i<9;i++){ell(x,L*.76+i*1.5,by-D*.3+Math.sin(i*.4)*4,1.4,1.4);fst(x,i%2?c1:c2,.3)}};
 Q('agbo',{head:'ovine',horn:'ram',WC:'#f6f2e8',C:['#f6f2e8','#d8d0c0','#9a907e'],pat:'wool',feet:'hoof',tail:'short',bulk:1.2,collar:'#d02a20',front:beads('#d02a20','#ffffff')});
 Q('cavxango',{head:'equine',C:['#b8502a','#843014','#461406'],MC:'#1a0a04',mane:'neck',tail:'horse',feet:'hoof',L:1.1,H:1.1,neck:.85,na:48,body:blanket(['#d02a20','#9a1a10','#4a0804'],'#ffffff'),front:beads('#d02a20','#ffffff')});
 GI('afefe',{h:1.1,wd:.8,lower:'swirl',alpha:.88,C:['#e8f0f8','#b8c8d8','#7a8ca0'],head:'human',hairlong:1,hairC:'#f4f8ff',glow:'#e8f8ff',w:'orb',wo:{OC:'#ffffff'},frontFx:(x,F,tc,S,o)=>{for(let i=0;i<3;i++){x.strokeStyle='rgba(240,248,255,.7)';x.lineWidth=1.2;x.beginPath();x.arc(o.lean+6-i*8,o.shY+i*12,10,PI*.2,PI*1.3);x.stroke()}}});
 Q('aja',{head:'canine',C:['#a8784a','#7a5030','#3e2614'],tail:'thin',collar:'#5a5e68',earC:'#e8b0a0',front:(x,F,tc,S,L,D,by)=>{for(let i=0;i<3;i++){ell(x,L*.9+i*2.6,by-D*.4+i*1.4,1.5,1.1,.6);x.strokeStyle='#5a5e68';x.lineWidth=1;x.stroke()}}});
 GI('guerferro',{h:1.3,wd:1.2,C:['#7a5a40','#5a3a24','#2a1a0c'],garb:'armor',armC:['#8a8e98','#4a4e58','#22262e'],head:'helm',glow:'#ff8a30',w:'ada',off:'shield',offo:{M:['#9aa0a8','#5a6068','#2a3038']},frontFx:(x,F,tc,S,o)=>{for(let i=0;i<10;i++)L2(x,i%2?'#7ab040':'#5a9a30',.9,[[o.lean-10+i*2.2,o.hipY-2],[o.lean-11+i*2.2,o.hipY+12]])}});
 GI('espforja',{h:1.2,wd:1.1,C:['#4a3a34','#2a1e1a','#120a08'],head:'flame',tex:'stone',w:'tongs',chestFx:(x,F,tc,S,o)=>{x.strokeStyle='#ff8a20';x.lineWidth=1.2;x.shadowColor='#ff6010';x.shadowBlur=4;for(let i=0;i<4;i++){x.beginPath();x.moveTo(o.lean-8+i*5,o.shY+2);x.lineTo(o.lean-6+i*5,o.shY+12);x.lineTo(o.lean-9+i*5,o.shY+22);x.stroke()}x.shadowBlur=0}});
 GI('espaguas',{h:1.1,wd:.85,head:'water',lower:'robe',C:['#7ab0e0','#3a70b0','#1a3a70'],skinC:['#a8d8f8','#5a98d0','#2a5a98'],hairlong:1,hairC:'#d8f0ff',w:'abebe',necklace:['#c8e8ff','#ffffff'],garb:'dress',garbC:['#4a80c8','#2a5098','#142a58']});
 GI('conchas',{h:1.4,wd:1.25,C:['#7a5a40','#5a3a24','#2a1a0c'],garb:'armor',armC:['#f8f4ea','#d8d0c0','#9a907e'],head:'mask',maskC:['#fbf6ec','#e0d6c4','#a89a84'],paint:'#4a80c8',w:'spear',off:'shield',offo:{M:['#fbf6ec','#e0d6c4','#a89a84']},chestFx:(x,F,tc,S,o)=>CK.texture(x,'cowrie',o.lean-o.sw,o.shY,o.sw*2,30,['','',''],5)});
 BG('igbin',{k:1.25,kind:'snail',C:['#f4f0e6','#d8cfc0','#a89a88']});
 B('pombab',{pose:'stand',C:['#ffffff','#f0f2f6','#c0c6d0'],W:['#ffffff','#eceef2','#b8bec8'],beak:'short',beakC:'#e8a8a0',sz:.9,legH:.6,legC:'#e07a7a',tail:'fan',TC:'#ffffff',neckRing:'#f4ecd0'});
 GI('panob',{h:1.2,lower:'robe',garb:'robe',garbC:['#ffffff','#e8e8ea','#b8bcc4'],C:['#8a6040','#5a3a20','#2a1a0a'],head:'human',beard:'#f4f4f4',headband:'#ffffff',w:'opaxoro'});
 GI('aroni',{h:.8,wd:.9,lower:'oneleg',C:['#8a6a40','#5a4424','#2a1e0e'],head:'human',hairlong:1,hairC:'#3a5a2a',garb:'leaves',w:'orb',wo:{OC:'#a0ff80'}});
 GI('encruz',{h:1.1,wd:.95,C:['#5a3a2a','#3a2216','#1a0e08'],head:'mask',maskC:['#e04a3a','#a02a20','#5a1410'],paint:'#1a1a1a',garb:'loin',garbC:['#e04a3a','#1a1a1a','#0a0a0a'],w:'ogo',necklace:['#e04a3a','#1a1a1a'],frontFx:(x,F,tc,S,o)=>{L2(x,'rgba(240,230,200,.8)',1,[[o.lean-16,-2],[o.lean+16,-2]]);L2(x,'rgba(240,230,200,.8)',1,[[o.lean-4,-8],[o.lean+4,4]])}});
 GI('palha',{hsz:1.9,h:1.15,wd:1.05,head:'straw',C:['#e0b860','#b88a3a','#6a4a18'],tex:'straw',lower:'robe',garb:'robe',garbC:['#e0b860','#b88a3a','#6a4a18'],w:'xaxara'});
 GI('guerrioba',{h:1.15,wd:.95,C:['#8a5a3a','#5a3a20','#2a1a0a'],head:'human',headband:'#d84a20',garb:'dress',garbC:['#e86a2a','#b84a14','#6a2408'],w:'sword',off:'shield',offo:{M:['#e8a040','#b06a14','#5a3008']},necklace:['#e86a2a','#ffffff']});
 GI('lama',{h:1.1,hunch:.6,C:['#5a4030','#3a2618','#1a0e06'],head:'human',hairlong:1,hairC:'#e8e8ec',garb:'robe',lower:'robe',garbC:['#8a6aa8','#5a3a7a','#2a1a40'],w:'ibiri',frontFx:(x,F,tc,S,o)=>{ell(x,o.lean+4,-1,22,3.4);fst(x,'rgba(90,64,40,.75)',0)}});
 B('mensifa',{C:['#a8acb4','#7a7e88','#4a4e58'],W:['#9a9ea8','#6a6e78','#3a3e48'],beak:'parrot',tail:'red',sz:.9,span:1.05});
 SP('ere',{C:['#f0d050','#d08030','#7a3a10'],bands:['#e03030','#f09030','#f0e040','#40b060','#3070d0','#7040b0'],head:'snake',thick:1.1,len:1.3,hover:1,alt:.7,amp:1.6,waves:1.2,BY:'#ffffff',back:(x)=>{['#e03030','#f09030','#f0e040','#40b060','#3070d0','#7040b0'].forEach((c,i)=>{x.strokeStyle=c+'66';x.lineWidth=2.4;x.beginPath();x.arc(0,-10,62-i*3,PI*1.05,PI*1.95);x.stroke()})}});
 SP('grpeixe',{C:['#8ac8d8','#4a8aa8','#1a4a68'],head:'fish',tailFin:1,finC:'#c8e8f0',dorsal:'fins',DC:'#c8e8f0',tex:'scales',thick:1.6,len:.9,amp:.6,rise:.2,hover:1,alt:.35,BY:'#f0f4f8'});
 BG('omukade',{k:1.45,kind:'centi',C:['#9a3a24','#6a2414','#300e06'],glow:'#ffd030'});
}


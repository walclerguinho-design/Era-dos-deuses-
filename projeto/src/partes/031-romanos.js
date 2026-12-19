/* ======================= p113: EXPANSÃO — ROMANOS =======================
 Mesma arquitetura das outras culturas: Conteudo.civ, GODS com A()/MG(), criaturas pela tabela por deus (3 por maior, 1 por menor),
 bônus pelo sistema central de modificadores (MODDEF), tecnologias exclusivas (campo civ), heróis divinos, arte e construções próprias.
 Identidade: legiões e disciplina, engenharia (pedra, muralhas, aquedutos), estradas, fortificações. Diferente dos Gregos:
 sem heróis míticos no centro, arquitetura de tijolo/estuque vermelho com arcos, pódio e anfiteatro. */
// ---------- 0) tecnologias exclusivas de civilização (o campo civ passa a ser respeitado nos 3 lugares que listam pesquisas) ----------
function techFor(p,k){const T=TECHS[k];return !!T&&(!T.civ||(p&&T.civ===p.civ))}
// ---------- 1) civilização ----------
const RSK=['#e8b892','#c08a64','#7a4a2c'],RRD=['#d0402e','#a0281c','#5a1008'],RGO='#e2b440',RMT=['#e4e6ea','#a6aab2','#5a5e66'],RBR=['#a0603e','#7a4428','#4a2412'];
Conteudo.civ('rom',{n:'Romanos',ic:'🦅',fav:'pray',favTxt:'Cidadãos e flâmines oferecem sacrifícios no Templo',st:{wall:'#c86a4a',wall2:'#a04a30',roof:'#b5512f',trim:'#e2b440'},
 un:{vil:'Colono',scout:'Explorator',inf:'Legionário',arc:'Sagitário Auxiliar',cav:'Equites',hero:'Centurião Primipilo',siege:'Aríete',elite:'Guarda Pretoriana',cat:'Onagro',triarius:'Triário',fboat:'Barco de pesca'},
 desc:'Legiões disciplinadas, engenharia, estradas e fortificações que sustentam a expansão.',majors:['jupiter','marte','minerva','jano'],
 minors:{2:['vesta','ceres'],3:['diana','mercurio'],4:['netuno','vulcano'],5:['bellona','quirino'],6:['plutao','saturno']},bonus:{stone:1.15,humHp:1.08,wallHp:1.15}});
CIVID.push('rom');
Object.assign(GODS,{
 jupiter:{n:'Júpiter',ic:'⚡',major:1,power:'bolt',pn:'Raio de Júpiter Ótimo Máximo',pas:{humAtk:1.06,bldHp:1.06},pt:'Soldados e heróis +6% de ataque · Construções +6% de vida',creatures:[],
  abil:[A('Tríade Capitolina',1,{pas:{favor:1.06},d:'Favor +6%'}),A('Raio do Capitólio',2,{act:'bolt',cd:90,d:'Raio a cada 90 s'}),A('Júpiter Estator',3,{pas:{humHp:1.08},d:'Soldados e heróis +8% de vida (o que detém a fuga)'}),
   A('Tempestade do Céu',4,{act:'storm',cd:150,d:'Tempestade de raios a cada 150 s'}),A('Ótimo Máximo',5,{pas:{humAtk:1.1,bldHp:1.1},d:'Soldados e heróis +10% de ataque · Construções +10% de vida'})]},
 marte:{n:'Marte',ic:'🛡',major:1,power:'armor',pn:'Escudo de Marte (Ancile)',pas:{infAtk:1.08},pt:'Infantaria +8% de ataque',creatures:[],
  abil:[A('Campo de Marte',1,{pas:{milRate:1.05},d:'Unidades militares atacam 5% mais rápido'}),A('Lança de Marte',2,{act:'bolt',cd:100,d:'Golpe divino a cada 100 s'}),A('Pai de Rômulo',3,{pas:{infArm:1},d:'Infantaria +1 de armadura'}),
   A('Marte Vingador',4,{act:'armor',cd:140,d:'Armadura e ataque extras em área a cada 140 s'}),A('Guardião das Lavouras',5,{pas:{infAtk:1.1,farm:1.08},d:'Infantaria +10% de ataque · Fazendas +8%'})]},
 minerva:{n:'Minerva',ic:'🦉',major:1,power:'heal',pn:'Sabedoria de Minerva',pas:{stone:1.08,bldHp:1.05},pt:'Coleta de pedra +8% · Construções +5% de vida',creatures:[],
  abil:[A('Patrona dos Ofícios',1,{pas:{gather:1.05},d:'Coleta +5%'}),A('Remédio de Minerva Médica',2,{act:'heal',cd:100,d:'Cura em área a cada 100 s'}),A('Engenho',3,{pas:{siegeAtk:1.12},d:'Unidades de cerco +12% de ataque'}),
   A('Égide da Guerra Justa',4,{act:'freeze',cd:150,d:'Paralisa inimigos em área a cada 150 s'}),A('Quinquátria',5,{pas:{bldHp:1.12,stone:1.08},d:'Construções +12% de vida · Pedra +8%'})]},
 jano:{n:'Jano',ic:'🚪',major:1,power:'wind',pn:'Portas de Jano',pas:{wallHp:1.1,milSpd:1.04},pt:'Muralhas +10% de vida · Militares +4% de velocidade',creatures:[],
  abil:[A('Deus dos Começos',1,{pas:{food:1.06},d:'Coleta de comida +6%'}),A('Portas Abertas',2,{act:'wind',cd:100,d:'Vento que empurra inimigos a cada 100 s'}),A('Guardião dos Portões',3,{pas:{wallHp:1.12},d:'Muralhas +12% de vida'}),
   A('Duas Faces',4,{act:'curse',cd:140,d:'Inimigos numa área perdem ataque a cada 140 s'}),A('Pai dos Deuses (Ianus Pater)',5,{pas:{humHp:1.08,milSpd:1.05},d:'Soldados e heróis +8% de vida · Militares +5% de velocidade'})]},
 vesta:MG('Vesta','🔥','chamav','heal','Fogo Sagrado de Vesta',{bldHp:1.1}),ceres:MG('Ceres','🌾','dragceres','prosper','Colheita de Ceres',{farm:1.12}),
 diana:MG('Diana','🏹','cervadiana','banquet','Caçada de Diana',{arcAtk:1.1}),mercurio:MG('Mercúrio','🪽','galomerc','bounty','Lucro de Mercúrio',{gold:1.12}),
 netuno:MG('Netuno','🔱','cavnet','freeze','Ira de Netuno',{food:1.1}),vulcano:MG('Vulcano','⚒','caco','meteor','Fogo de Vulcano',{iron:1.12}),
 bellona:MG('Belona','⚔','discordia','armor','Fúria de Belona',{infAtk:1.1}),quirino:MG('Quirino','🏛','lares','rain','Proteção de Quirino',{humHp:1.08}),
 plutao:MG('Plutão (Dis Pater)','💀','lemur','curse','Domínio de Dis Pater',{mythAtk:1.12,gold:1.05}),saturno:MG('Saturno','⏳','fauno','prosper','Idade de Ouro de Saturno',{gather:1.08})});
Object.assign(REL,{jupiter:'deus supremo do Estado romano, cultuado no Capitólio com Juno e Minerva (Tríade Capitolina)',marte:'deus da guerra e protetor das lavouras, pai de Rômulo e Remo',
 minerva:'deusa dos ofícios, da sabedoria e da guerra justa, membro da Tríade Capitolina',jano:'deus das portas, dos começos e das passagens; seu templo ficava aberto em tempo de guerra',
 vesta:'deusa do lar e do fogo sagrado guardado pelas Vestais',ceres:'deusa dos cereais e da colheita, cultuada no Aventino',diana:'deusa da caça e das matas, com templo no Aventino',
 mercurio:'deus do comércio e dos mensageiros, templo dedicado em 495 a.C.',netuno:'deus das águas e dos cavalos (Netuno Equestre)',vulcano:'deus do fogo e da forja, cultuado no Volcanal',
 bellona:'deusa romana da guerra, cujo templo recebia o Senado para tratar de guerras',quirino:'deus do povo romano (os Quirites), identificado com Rômulo divinizado',
 plutao:'Dis Pater, senhor do submundo, honrado nos Jogos Tarentinos',saturno:'deus da semeadura e da Idade de Ouro; seu templo guardava o tesouro público (Aerarium)'});
{const M={2:['vesta','ceres'],3:['diana','mercurio'],4:['netuno','vulcano'],5:['bellona','quirino'],6:['plutao','saturno']},flip=o=>{const r={};for(const a in o)r[a]=o[a].slice().reverse();return r};
 GODS.jupiter.minors=JSON.parse(JSON.stringify(M));GODS.marte.minors=flip(M);GODS.minerva.minors=JSON.parse(JSON.stringify(M));GODS.jano.minors=flip(M);
 for(const g of['jupiter','marte','minerva','jano','vesta','ceres','diana','mercurio','netuno','vulcano','bellona','quirino','plutao','saturno'])GODS[g].civ='rom'}
// ---------- 2) criaturas (22, exclusivas por deus) — arte provisória sobre arquétipos existentes, como nas culturas anteriores ----------
// chave, nome, arquétipo, base, filtro, vida, ataque, alcance, velocidade, armadura, habilidade-base, origem
const ROM_MY=[
 ['aquila','Águia de Júpiter','bird','aguia','sepia(.3) saturate(1.3) brightness(1.1)',360,18,4,2.5,1,'aguia','A águia, ave de Júpiter e emblema das legiões'],
 ['dioscuro','Cavaleiros do Lago Regilo','quad','sleipnir','brightness(1.25) saturate(.6)',520,24,0,2.2,3,'sleipnir','Castor e Pólux, que segundo Tito Lívio lutaram por Roma no Lago Regilo'],
 ['tourocap','Touro Branco do Capitólio','quad','touro','grayscale(.8) brightness(1.4)',600,26,0,1.6,4,'touro','Touro branco sacrificado a Júpiter no Capitólio'],
 ['lupa','Lupa Capitolina','quad','lobo','sepia(.6) saturate(1.2) brightness(1.05)',380,21,0,2.6,2,'lobo','A loba que amamentou Rômulo e Remo'],
 ['picus','Pica-pau de Marte','bird','falcao','hue-rotate(-30deg) saturate(1.4)',260,14,4,2.9,0,'falcao','O pica-pau, ave de Marte que ajudou a alimentar os gêmeos'],
 ['equusoct','Cavalo de Outubro','quad','shinme','sepia(.5) saturate(1.6) hue-rotate(-15deg) brightness(.9)',480,22,0,2.4,2,'shinme','Cavalo de guerra consagrado a Marte nos Idos de Outubro'],
 ['guardpal','Guardião do Paládio','giant','colosso','sepia(.4) brightness(1.15)',640,25,0,1.3,6,'colosso','O Paládio, imagem de Minerva guardada no templo de Vesta (adaptação)'],
 ['mocho','Mocho de Minerva','bird','coruja','hue-rotate(20deg) saturate(.8) brightness(.95)',280,15,5,2.5,0,'coruja','O mocho, ave associada a Minerva na arte romana'],
 ['aracne','Aracne, a Tecelã','scorp','escorpiao','hue-rotate(160deg) saturate(.5) brightness(.8)',420,20,4,1.9,2,'escorpiao','A tecelã que desafiou Minerva (Ovídio, Metamorfoses 6)'],
 ['portao','Guardião Bifronte','giant','guardbil','sepia(.5) saturate(.8) brightness(1.1)',560,23,0,1.4,5,'guardbil','Guardião de duas faces dos portões de Jano (adaptação)'],
 ['abutre','Abutres do Augúrio','bird','corvo','sepia(.7) brightness(1.05)',300,16,4,2.7,1,'corvo','Os doze abutres do augúrio de Rômulo (Tito Lívio 1.7)'],
 ['anser','Gansos do Capitólio','bird','pomba','grayscale(.9) brightness(1.5)',240,10,0,2.4,0,'pomba','Os gansos de Juno que salvaram o Capitólio dos gauleses (Tito Lívio 5.47)'],
 ['chamav','Fogo Sagrado de Vesta','giant','lareira','hue-rotate(-10deg) saturate(1.3) brightness(1.1)',360,18,5,1.8,1,'lareira','O fogo eterno do templo de Vesta'],
 ['dragceres','Dragões de Ceres','serpent','serpjade','hue-rotate(60deg) saturate(.9)',480,21,0,1.8,3,'serpjade','As serpentes aladas que puxavam o carro de Ceres (Ovídio, Metamorfoses 5)'],
 ['cervadiana','Cerva de Diana','quad','cervo','sepia(.4) brightness(1.15)',320,16,0,2.8,1,'cervo','A cerva consagrada a Diana'],
 ['galomerc','Galo de Mercúrio','bird','galo','saturate(1.4) brightness(1.05)',260,13,0,2.6,1,'galo','O galo, atributo de Mercúrio na arte romana'],
 ['cavnet','Cavalos de Netuno','quad','kelpie','hue-rotate(-20deg) saturate(1.2) brightness(1.1)',460,21,0,2.4,2,'kelpie','Netuno Equestre, honrado na festa da Consuália'],
 ['caco','Caco, Gigante de Fogo','giant','troll','sepia(.5) saturate(2) hue-rotate(-20deg) brightness(.85)',620,27,0,1.3,4,'troll','Filho de Vulcano que cuspia fogo no Aventino (Virgílio, Eneida 8)'],
 ['discordia','Discórdia','giant','erinia','hue-rotate(120deg) brightness(.75)',340,19,4,2.1,1,'erinia','A Discórdia que acompanha Belona na batalha (Virgílio, Eneida 8.702)'],
 ['lares','Lares Protetores','giant','sombra','hue-rotate(200deg) saturate(.6) brightness(1.5)',380,18,0,1.9,2,'sombra','Os Lares, espíritos guardiões da casa e da cidade'],
 ['lemur','Lêmures','giant','yurei','hue-rotate(250deg) saturate(.5) brightness(.9)',360,19,0,2.0,1,'yurei','Espíritos errantes dos mortos, afastados na festa da Lemúria (Ovídio, Fastos 5)'],
 ['fauno','Fauno','giant','vanara','sepia(.5) saturate(.9) brightness(.95)',340,18,0,2.4,2,'vanara','Fauno, neto de Saturno, deus dos bosques (Virgílio, Eneida 7.48)']];
for(const[k,n,arch,base,flt,hp,atk,rng,spd,arm,msk,org]of ROM_MY){const pop=hp<300?2:hp<450?3:hp<600?4:5,B=UT[base]||{};
 UT[k]={cls:'myth',n,arch,col:B.col||'#888',hp,atk,rng,rate:rng?1.8:1.5,spd,arm,sp:'',pop,time:14+pop*3,sight:rng?9:8,r:.42+(pop-2)*.08,fly:arch==='bird',ic:B.ic||'✦',sc:B.sc,prov:1,civ:'rom',tip:n+': '+org+'.',
  cost:{f:Math.round((hp*.22+atk*2.5)/10)*10,g:Math.round((hp*.18+atk*3+rng*12)/10)*10,fav:Math.round(hp/32+atk/3)}};
 if(PRO_DEF[base]&&PRO_DRAW[base]){PRO_DEF[k]=Object.assign({},PRO_DEF[base]);PRO_DRAW[k]=recolor(PRO_DRAW[base],flt)}const S=MSK[msk||base];if(S)MSK[k]=Object.assign({},S)}
// ---------- 2b) identidade própria das criaturas romanas: detalhes desenhados sobre o corpo do arquétipo ----------
const ROV={
 laurel:(x,cx,cy,s)=>{x.strokeStyle='#8a6a10';x.lineWidth=1.2*s;for(const d of[-1,1]){x.beginPath();x.arc(cx,cy,9*s,Math.PI*(d<0?.55:-.55)+(d<0?0:Math.PI),Math.PI*(d<0?1.45:.45)+(d<0?0:Math.PI*0),d>0);x.stroke()}
  for(let i=0;i<10;i++){const a=Math.PI*(.6+i*.18);ell(x,cx+Math.cos(a)*9*s,cy+Math.sin(a)*9*s,2.6*s,1.2*s,a);fst(x,i%2?'#e2b440':'#c89a20',.3)}},
 spqr:(x,cx,cy,s,tc)=>{x.fillStyle='#4a2a14';x.fillRect(cx-1*s,cy-26*s,2*s,34*s);pth(x,[[cx-8*s,cy-24*s],[cx+8*s,cy-24*s],[cx+8*s,cy-12*s],[cx,cy-9*s],[cx-8*s,cy-12*s]]);fst(x,'#a0281c',.6);
  x.fillStyle='#e2b440';x.font='bold '+(4.4*s)+'px serif';x.textAlign='center';x.fillText('SPQR',cx,cy-16*s);pth(x,[[cx-5*s,cy-27*s],[cx,cy-32*s],[cx+5*s,cy-27*s],[cx,cy-25*s]]);fst(x,'#e2b440',.4)},
 twins:(x,cx,cy,s)=>{for(const d of[-1,1]){const bx=cx+d*7*s;ell(x,bx,cy,4.2*s,3*s);fst(x,lg(x,bx-4,0,bx+4,0,['#f0c8a0','#d09a70','#8a5a3a']),.6);ell(x,bx+d*3.4*s,cy-2.4*s,2.4*s,2.2*s);fst(x,'#f0c8a0',.5)}},
 crest:(x,cx,cy,s)=>{pth(x,[[cx-3*s,cy],[cx-1*s,cy-7*s],[cx+3*s,cy-9*s],[cx+5*s,cy-3*s],[cx+3*s,cy+1*s]]);fst(x,lg(x,cx-3,cy-9,cx+5,cy,['#ff4a30','#c81e14','#6a0a06']),.6)},
 infula:(x,cx,cy,s)=>{x.strokeStyle='#f6f2e6';x.lineWidth=2.6*s;x.beginPath();x.moveTo(cx-10*s,cy);x.quadraticCurveTo(cx,cy+5*s,cx+10*s,cy);x.stroke();x.strokeStyle='#a0281c';x.lineWidth=1*s;for(let i=0;i<5;i++){x.beginPath();x.moveTo(cx-8*s+i*4*s,cy+1*s);x.lineTo(cx-7*s+i*4*s,cy+9*s);x.stroke()}},
 stars:(x,cx,cy,s)=>{for(let i=0;i<2;i++){const px=cx-6*s+i*12*s,py=cy;x.fillStyle='#fff6c8';pth(x,[[px,py-4*s],[px+1.2*s,py-1.2*s],[px+4*s,py],[px+1.2*s,py+1.2*s],[px,py+4*s],[px-1.2*s,py+1.2*s],[px-4*s,py],[px-1.2*s,py-1.2*s]]);fst(x,'#fff6c8',.3)}},
 plume:(x,cx,cy,s)=>{pth(x,[[cx-2*s,cy],[cx-5*s,cy-10*s],[cx+1*s,cy-14*s],[cx+5*s,cy-8*s],[cx+3*s,cy]]);fst(x,lg(x,cx-5,cy-14,cx+5,cy,['#e84a3a','#a0281c','#5a1008']),.6)},
 palladium:(x,cx,cy,s)=>{ell(x,cx,cy,7*s,8*s);fst(x,lg(x,cx-7,cy-8,cx+7,cy+8,['#fff0a8','#e2b440','#8a5a10']),.8);ell(x,cx,cy,2.6*s,2.6*s);fst(x,'#3a4a8a',.4)},
 web:(x,cx,cy,s)=>{x.strokeStyle='rgba(240,240,250,.75)';x.lineWidth=.6*s;for(let i=0;i<8;i++){const a=i*Math.PI/4;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*12*s,cy+Math.sin(a)*12*s);x.stroke()}for(let r=4;r<=12;r+=4){x.beginPath();for(let i=0;i<=8;i++){const a=i*Math.PI/4;const px=cx+Math.cos(a)*r*s,py=cy+Math.sin(a)*r*s;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}},
 twoface:(x,cx,cy,s)=>{for(const d of[-1,1]){ell(x,cx+d*5*s,cy,4*s,5*s);fst(x,lg(x,cx-4,cy-5,cx+4,cy+5,['#fff0a8','#e2b440','#8a5a10']),.6);ell(x,cx+d*6.6*s,cy-1*s,.9*s,.9*s);fst(x,'#2a1a0a',0)}},
 augur:(x,cx,cy,s)=>{x.strokeStyle='#8a6a10';x.lineWidth=1.4*s;x.beginPath();x.moveTo(cx,cy+6*s);x.lineTo(cx,cy-6*s);x.arc(cx+3*s,cy-6*s,3*s,Math.PI,Math.PI*2.4);x.stroke()},
 geese:(x,cx,cy,s)=>{x.strokeStyle='#e2b440';x.lineWidth=1.2*s;x.beginPath();x.arc(cx,cy,5*s,0,7);x.stroke();x.fillStyle='rgba(255,240,200,.35)';x.beginPath();x.arc(cx,cy,9*s,0,7);x.fill()},
 flame:(x,cx,cy,s)=>{for(let i=0;i<3;i++){const px=cx-5*s+i*5*s;pth(x,[[px-3*s,cy],[px,cy-(9+i%2*4)*s],[px+3*s,cy]]);fst(x,lg(x,px,cy-12,px,cy,['#fff2a0','#f8a030','#c8401a']),0)}},
 wings:(x,cx,cy,s)=>{for(const d of[-1,1]){pth(x,[[cx,cy],[cx+d*12*s,cy-10*s],[cx+d*16*s,cy-4*s],[cx+d*10*s,cy+2*s]]);fst(x,lg(x,cx,cy-10,cx+d*16,cy,['#e8f0d0','#a8c070','#5a7a30']),.6)}},
 grain:(x,cx,cy,s)=>{for(let i=0;i<3;i++){const px=cx-4*s+i*4*s;x.strokeStyle='#8a6a20';x.lineWidth=.8*s;x.beginPath();x.moveTo(px,cy+6*s);x.lineTo(px,cy-6*s);x.stroke();for(let j=0;j<4;j++){ell(x,px-1.2*s,cy-5*s+j*2.4*s,1.2*s,.8*s,-.5);fst(x,'#e8c050',0);ell(x,px+1.2*s,cy-5*s+j*2.4*s,1.2*s,.8*s,.5);fst(x,'#e8c050',0)}}},
 crescent:(x,cx,cy,s)=>{x.fillStyle='#f6f2e6';x.beginPath();x.arc(cx,cy,5*s,0,7);x.fill();x.fillStyle='rgba(0,0,0,0)';x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(cx+2.4*s,cy-1*s,4.4*s,0,7);x.fill();x.restore()},
 caduceus:(x,cx,cy,s)=>{x.strokeStyle='#e2b440';x.lineWidth=1.2*s;x.beginPath();x.moveTo(cx,cy+8*s);x.lineTo(cx,cy-8*s);x.stroke();for(let i=0;i<3;i++){x.beginPath();x.arc(cx,cy+4*s-i*4*s,2.6*s,0,Math.PI);x.stroke()}pth(x,[[cx,cy-8*s],[cx-6*s,cy-11*s],[cx-1*s,cy-7*s]]);fst(x,'#f6f2e6',.3);pth(x,[[cx,cy-8*s],[cx+6*s,cy-11*s],[cx+1*s,cy-7*s]]);fst(x,'#f6f2e6',.3)},
 trident:(x,cx,cy,s)=>{x.fillStyle='#e2b440';x.fillRect(cx-.8*s,cy-10*s,1.6*s,20*s);for(const d of[-4,0,4]){pth(x,[[cx+d*s-1*s,cy-10*s],[cx+d*s,cy-15*s],[cx+d*s+1*s,cy-10*s]]);fst(x,'#e2b440',.3)}x.fillRect(cx-4.6*s,cy-10.6*s,9.2*s,1.4*s)},
 smoke:(x,cx,cy,s)=>{for(let i=0;i<4;i++){ell(x,cx-4*s+i*3*s,cy-i*4*s,4*s,3*s);fst(x,'rgba(60,50,46,.5)',0)}},
 torch:(x,cx,cy,s)=>{x.fillStyle='#4a2a14';x.fillRect(cx-1*s,cy-4*s,2*s,14*s);ROV.flame(x,cx,cy-4*s,s*.6)},
 lar:(x,cx,cy,s)=>{x.fillStyle='rgba(255,220,150,.3)';x.beginPath();x.arc(cx,cy,10*s,0,7);x.fill();ell(x,cx,cy,3*s,4*s);fst(x,'#e2b440',.4);x.strokeStyle='#e2b440';x.lineWidth=1*s;x.beginPath();x.moveTo(cx-6*s,cy+6*s);x.lineTo(cx+6*s,cy+6*s);x.stroke()},
 mask:(x,cx,cy,s)=>{ell(x,cx,cy,5*s,6*s);fst(x,'rgba(240,240,250,.75)',.4);ell(x,cx-1.8*s,cy-1*s,1*s,1.4*s);fst(x,'#1a1020',0);ell(x,cx+1.8*s,cy-1*s,1*s,1.4*s);fst(x,'#1a1020',0)},
 pipes:(x,cx,cy,s)=>{for(let i=0;i<5;i++){x.fillStyle=i%2?'#c8a060':'#a8804a';x.fillRect(cx-5*s+i*2.2*s,cy-(6+i*1.4)*s,2*s,(6+i*1.4)*s)}x.fillStyle='#6a4426';x.fillRect(cx-5.4*s,cy-3*s,11.4*s,1.4*s)}};
// onde cada detalhe vai, em fração do quadro (fx=−0,5..0,5 da largura, fy=0..1 da altura, de baixo para cima)
const ROM_EXTRA={aquila:[['laurel',0,.55,1]],dioscuro:[['stars',.0,1.02,.9],['plume',.36,.95,1]],tourocap:[['infula',.12,.55,1.1]],lupa:[['twins',.02,.1,1]],picus:[['crest',.3,.9,1.1]],equusoct:[['plume',.36,.96,1],['infula',.15,.62,.8]],
 guardpal:[['palladium',-.2,.55,1.2],['spqr',.32,.4,1]],mocho:[['laurel',.1,.86,.8]],aracne:[['web',-.25,.62,1.1]],portao:[['twoface',.05,.95,1]],abutre:[['augur',-.42,.6,1]],anser:[['geese',.2,.8,.8]],
 chamav:[['flame',0,1.0,1.1]],dragceres:[['wings',.05,.62,1],['grain',.3,.5,.9]],cervadiana:[['crescent',.32,1.02,1]],galomerc:[['caduceus',-.42,.55,.9]],cavnet:[['trident',-.42,.62,1]],
 caco:[['smoke',.3,1.0,1],['flame',.3,.92,.7]],discordia:[['torch',.45,.6,1]],lares:[['lar',-.4,.45,1]],lemur:[['mask',.12,.86,.9]],fauno:[['pipes',.42,.55,1]]};
// contorno real do corpo (medido uma vez no quadro parado do arquétipo), para os detalhes ficarem sobre a criatura
const ROM_BB={};function romBBox(base){if(ROM_BB[base])return ROM_BB[base];const D=PRO_DEF[base],c=document.createElement('canvas');c.width=D.W;c.height=D.H;const g=c.getContext('2d',{willReadFrequently:true});g.translate(D.W/2,D.H-4);g.lineCap='round';
 try{const F=frameParams('i');PRO_DRAW[base](g,F,'#888')}catch(e){}const d=g.getImageData(0,0,D.W,D.H).data;let x0=D.W,x1=0,y0=D.H,y1=0;for(let y=0;y<D.H;y++)for(let x=0;x<D.W;x++)if(d[(y*D.W+x)*4+3]>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<x0){x0=0;x1=D.W;y0=0;y1=D.H}return ROM_BB[base]={x0:x0-D.W/2,x1:x1-D.W/2,top:y0-(D.H-4),bot:y1-(D.H-4)}}
for(const k in ROM_EXTRA){const base=(ROM_MY.find(r=>r[0]===k)||[])[3],flt=(ROM_MY.find(r=>r[0]===k)||[])[4];if(!base||!PRO_DRAW[base])continue;const D=PRO_DEF[base],body=recolor(PRO_DRAW[base],flt),L=ROM_EXTRA[k];
 PRO_DRAW[k]=function romCreature(x,F,tc){body(x,F,tc);const B=romBBox(base),y0=-(F.bob||0),w=B.x1-B.x0,h=B.bot-B.top,cx=(B.x0+B.x1)/2;for(const[t,fx,fy,s]of L)ROV[t](x,cx+fx*w,B.bot-fy*h+y0,s,tc)};PRO_DEF[k]=Object.assign({},D)}
Object.assign(GODS.jupiter,{creatures:['aquila','dioscuro','tourocap']});Object.assign(GODS.marte,{creatures:['lupa','picus','equusoct']});
Object.assign(GODS.minerva,{creatures:['guardpal','mocho','aracne']});Object.assign(GODS.jano,{creatures:['portao','abutre','anser']});
// ---------- 3) unidade única e tecnologias exclusivas ----------
UT.triarius={cls:'inf',hp:210,atk:12,rng:0,rate:1.4,spd:1.35,arm:4,cost:{f:70,g:60,i:20},time:18,pop:2,sight:7,r:.36,ic:'🛡',age:3,civ:'rom',mil:true,sc:1.04,vs:{cav:1.35},
 tip:'Triário: veterano da terceira linha da legião manipular, de lança longa e escudo grande — resiste a cargas de cavalaria.'};
if(!BT.barracks.trains.includes('triarius'))BT.barracks.trains.push('triarius');
Object.assign(TECHS,{
 viae:{n:'Estradas Romanas (Viae)',age:2,cost:{w:200,p:150},time:40,eff:{spd:1.06},ic:'🛣',civ:'rom',d:'Todas as unidades +6% de velocidade'},
 aquaeductus:{n:'Aquedutos',age:3,cost:{p:250,w:150},time:45,eff:{farm:1.12},ic:'🌉',civ:'rom',d:'Fazendas +12% de produção'},
 castra:{n:'Castra e Muralhas',age:3,cost:{p:300,g:150},time:45,eff:{wallHp:1.25},ic:'🏰',civ:'rom',d:'Muralhas e portões +25% de vida'},
 marius:{n:'Reforma de Mário',age:4,cost:{f:300,g:300,i:100},time:50,eff:{infAtk:1.1,humHp:1.05},ic:'🦅',civ:'rom',d:'Infantaria +10% de ataque · Soldados e heróis +5% de vida'}});
for(const k of['viae','aquaeductus','castra','marius'])TECHS[k].d0=TECHS[k].d;
try{syncModTexts()}catch(e){}
// ---------- 4) bônus, cartão e textos ----------
CIV_ART.rom={ic:'🦅',tag:'Legiões, estradas e a engenharia do Império',bon:'Pedra +15%, soldados +8% de vida, muralhas +15%'};
CIV_SPEC.rom={spec:'Legiões disciplinadas, engenharia de pedra e fortificações',bonus:{stone:1.15,humHp:1.08,wallHp:1.15}};
CIVS.rom.spec=CIV_SPEC.rom.spec;CIVS.rom.bonus=Object.assign({},CIV_SPEC.rom.bonus);try{CIVS.rom.bonTxt=pasTxt(CIVS.rom.bonus)}catch(e){}
try{for(let i=G_MOD_BAD.length-1;i>=0;i--)if(/rom: /.test(G_MOD_BAD[i]))G_MOD_BAD.splice(i,1)}catch(e){}
PRIEST_N.rom='Flâmine';CIVS.rom.un.priest='Flâmine';
VX_CIVT.rom=['#e2b440','rgba(200,60,40,.2)','repeating-linear-gradient(90deg,#e2b440 0 6px,#a0281c 6px 9px,#e2b440 9px 11px,#a0281c 11px 16px)'];
// ---------- 5) arte das unidades (peças romanas sobre o boneco base) ----------
function rFace(x,o){gFace(x,{skin:RSK,hair:'#2a1a0e',beard:o&&o.beard})}
function galea(x,o){o=o||{};const C=o.C||RMT;pth(x,[[-7.6,1],[-8,-6],[-4,-10.4],[3,-10.6],[7.4,-6],[7.6,-1],[4.4,-1],[4,-5],[-4,-5],[-5,2]]);fst(x,lg(x,-8,-10,8,1,C),1.1);
 pth(x,[[-8.4,-2],[-11,1],[-10,3.4],[-7,1]]);fst(x,C[1],.6);pth(x,[[2.6,-2],[5.6,-2],[5.4,4.2],[3,4.6]]);fst(x,C[1],.6);x.strokeStyle=RGO;x.lineWidth=.8;x.beginPath();x.moveTo(-7,-4.4);x.lineTo(7,-4.4);x.stroke();
 if(o.crest==='long'){pth(x,[[-3,-10],[-1,-17],[8,-15],[9,-10]]);fst(x,lg(x,-3,-17,9,-10,RRD),.9)}
 else if(o.crest==='trans'){pth(x,[[-6,-12],[-5,-18.5],[6,-18.5],[7,-12]]);fst(x,lg(x,-6,-18,7,-12,RRD),.9);x.strokeStyle='rgba(60,10,6,.6)';x.lineWidth=.5;for(let i=-4;i<=5;i+=1.5){x.beginPath();x.moveTo(i,-12);x.lineTo(i,-18);x.stroke()}}
 else if(o.crest==='plume'){pth(x,[[-2,-10],[-6,-20],[2,-24],[8,-18],[6,-10]]);fst(x,lg(x,-6,-24,8,-10,o.pc||['#6a4ab0','#4a2a8a','#2a1458']),.9)}
 else{ell(x,0,-11,1.6,1.4);fst(x,RGO,.4)}}
function scutum(x,cx,cy,tc,o){o=o||{};const w=o.w||9.6,h=o.h||16;
 pth(x,[[cx-w,cy-h],[cx+w*.5,cy-h-2],[cx+w*.9,cy-h+1],[cx+w*.9,cy+h-1],[cx+w*.5,cy+h+2],[cx-w,cy+h]]);fst(x,lg(x,cx-w,0,cx+w,0,o.oval?['#3a4a8a','#22306a','#121a40']:RRD),1.2);
 x.strokeStyle=RGO;x.lineWidth=1;x.strokeRect(cx-w+2,cy-h+2,w*1.6,h*2-4);ell(x,cx-w*.15,cy,3.4,3.4);fst(x,lg(x,cx-3,cy-3,cx+3,cy+3,['#fff0a8',RGO,'#8a5a10']),.6);
 x.strokeStyle=RGO;x.lineWidth=1.2;for(const s of[-1,1]){x.beginPath();x.moveTo(cx-w*.15,cy+s*4);x.quadraticCurveTo(cx-w*.6,cy+s*9,cx-w+3,cy+s*(h-4));x.moveTo(cx-w*.15,cy+s*4);x.quadraticCurveTo(cx+w*.3,cy+s*9,cx+w*.6,cy+s*(h-4));x.stroke()}
 x.fillStyle=tc;x.fillRect(cx-w+2,cy-1.2,w*1.6,2.4)}
function lorica(x,y0,o){o=o||{};const C=o.C||RMT;pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[11,-40+y0],[-11,-40+y0]]);fst(x,lg(x,-12,-62+y0,12,-40+y0,C),1.1);
 if(o.mail){x.strokeStyle='rgba(40,44,52,.4)';x.lineWidth=.5;for(let r=0;r<7;r++)for(let i=0;i<9;i++){x.beginPath();x.arc(-9+i*2.3+(r%2)*1.1,-58+r*2.6+y0,.9,0,Math.PI);x.stroke()}return}
 x.strokeStyle='rgba(40,44,52,.75)';x.lineWidth=.9;for(let r=0;r<6;r++){x.beginPath();x.moveTo(-11.4,-55+r*2.8+y0);x.lineTo(11.4,-55+r*2.8+y0);x.stroke()}
 pth(x,[[-12,-58+y0],[-14,-55+y0],[-11,-51+y0],[-8,-57+y0]]);fst(x,C[0],.6);pth(x,[[12,-58+y0],[14,-55+y0],[11,-51+y0],[8,-57+y0]]);fst(x,C[0],.6);
 x.fillStyle=RGO;for(const p of[[-5,-60],[5,-60],[0,-46]]){x.beginPath();x.arc(p[0],p[1]+y0,.9,0,7);x.fill()}}
function phalerae(x,y0){for(let r=0;r<3;r++)for(let i=0;i<3;i++){ell(x,-5+i*5,-58+r*5+y0,1.8,1.8);fst(x,lg(x,-6+i*5,-60+r*5+y0,-3+i*5,-56+r*5+y0,['#fff0a8',RGO,'#8a5a10']),.4)}}
function gladius(x){x.fillStyle='#e4e6ea';pth(x,[[-1.6,-2],[-1.8,-17],[0,-21],[1.8,-17],[1.6,-2]]);fst(x,lg(x,-2,0,2,0,['#f8f8fa','#c4c8d0','#8a8e96']),.6);x.fillStyle='#6a4426';x.fillRect(-1.2,-1,2.4,5);ell(x,0,-1.2,3.4,1.2);fst(x,RGO,.4);ell(x,0,5,1.6,1.4);fst(x,RGO,.4)}
function pilum(x,L){L=L||40;x.fillStyle='#6a4a2a';x.fillRect(-1,-L*.55,2,L*.85);x.fillStyle='#a6aab2';x.fillRect(-.6,-L,1.2,L*.45);pth(x,[[-1.8,-L],[0,-L-5],[1.8,-L]]);fst(x,'#d8dce2',.5)}
function rTunic(y0,c){return(x)=>{pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-11,-60+y0,11,-40+y0,c||RRD),1)}}
const rKilt=['#c8402e','#6a1408'],rBelt=['#6a4426','#3a2410'];
function drawVilRom(x,F,tc){drawVilGreg(x,F,tc,(tool,ck)=>({skin:RSK,kilt:['#b89a6a','#6a5030'],foot:'#5a3a1c',belt:rBelt,
 chest:(x,y0)=>{pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-11,-60+y0,11,-40+y0,['#d8c09a','#b89a6a','#7a5a38']),1);x.fillStyle=tc;x.fillRect(-9,-44+y0,18,2)},
 head:(x)=>rFace(x),weapon:(x)=>gTool(x,tool)}))}
function drawInfRom(x,F,tc){egHum(x,F,tc,{skin:RSK,kilt:rKilt,shin:RSK,foot:'#5a3a1c',chest:(x,y0)=>lorica(x,y0),belt:rBelt,
 front:(x,y0,at)=>scutum(x,-12,-46+y0+(at===1?-3:0),tc),head:(x)=>{rFace(x);galea(x)},weapon:(x)=>gladius(x)})}
function drawArcRom(x,F,tc){egHum(x,F,tc,{skin:RSK,kilt:['#7a8a5a','#3a4a2a'],shin:RSK,foot:'#5a3a1c',back:(x,y0)=>quiverOn(x,-10,-56+y0,['#8a5a2a','#4a2a10'],['#e8e0c8',tc]),
 chest:(x,y0)=>lorica(x,y0,{mail:1}),belt:rBelt,head:(x)=>{rFace(x);galea(x,{C:['#d8c49a','#a8905a','#5a4420']})},arms:(x,y0,at,sk)=>gArcherArms(x,y0,at,sk,RSK)})}
function drawHeroRom(x,F,tc){egHum(x,F,tc,{skin:RSK,kilt:rKilt,shin:['#e4e6ea','#a6aab2'],foot:'#5a3a1c',pauldron:['#fff0a8',RGO,'#8a5a10'],
 back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*2.4:at?3:0;pth(x,[[-9,-62+y0],[7,-62+y0],[3,-40+y0],[-6-fl,-14],[-18-fl,-16],[-22-fl*1.2,-24],[-16,-48+y0]]);fst(x,lg(x,-22,-60+y0,0,-14,RRD),1.2)},
 chest:(x,y0)=>{lorica(x,y0,{mail:1});phalerae(x,y0)},belt:[RGO,'#8a5a10'],front:(x,y0,at)=>scutum(x,-12,-47+y0+(at===1?-3:0),tc,{oval:0,w:8.6,h:14}),
 head:(x)=>{rFace(x,{beard:0});galea(x,{crest:'trans',C:['#fff0a8',RGO,'#8a5a10']})},weapon:(x)=>gladius(x)})}
function drawEliteRom(x,F,tc){egHum(x,F,tc,{skin:RSK,kilt:['#f0e8d8','#8a7a5a'],shin:['#fff0a8',RGO],foot:'#5a3a1c',pauldron:['#fff0a8',RGO,'#8a5a10'],
 back:(x,y0)=>{pth(x,[[-9,-62+y0],[7,-62+y0],[2,-40+y0],[-4,-14],[-18,-16],[-15,-48+y0]]);fst(x,lg(x,-18,-60+y0,0,-14,['#6a4ab0','#4a2a8a','#2a1458']),1.1)},
 chest:(x,y0)=>lorica(x,y0,{C:['#fff0a8',RGO,'#8a5a10']}),belt:[RGO,'#8a5a10'],front:(x,y0,at)=>scutum(x,-12,-46+y0+(at===1?-3:0),tc,{oval:1}),
 head:(x)=>{rFace(x);galea(x,{crest:'plume',C:['#fff0a8',RGO,'#8a5a10']})},weapon:(x)=>{x.save();x.scale(.85,.85);pilum(x,42);x.restore()}})}
function drawTriarius(x,F,tc){egHum(x,F,tc,{skin:RSK,kilt:['#8a3a2a','#4a1a10'],shin:['#c8ccd2','#8a8e96'],foot:'#5a3a1c',chest:(x,y0)=>lorica(x,y0,{mail:1}),belt:rBelt,
 front:(x,y0,at)=>scutum(x,-12,-46+y0+(at===1?-3:0),tc,{w:10.4,h:17}),head:(x)=>{rFace(x,{beard:1});galea(x,{crest:'long'})},reach:1,weapon:(x)=>{x.save();x.rotate(Math.PI/2);x.scale(1.05,1.05);pilum(x,46);x.restore()}})}
function drawScoutRom(x,F,tc){gHorse(x,F,tc,{H:['#a87a4a','#7a5430','#3e2a14'],cloth:RRD});
 gRider(x,F,tc,{skin:RSK,torso:RRD,thigh:['#c8402e','#a0281c','#5a1008'],chest:(x,hip)=>{pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},head:(x)=>{rFace(x);galea(x,{C:['#d8c49a','#a8905a','#5a4420']})},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],hd=at?[24,hip[1]-18]:[20,hip[1]-8];x.save();x.translate(hd[0],hd[1]);x.rotate(at?-.2:-.9);gladius(x);x.restore();limb(x,sh,hd,4,3.2,sk(sh[0]-4,sh[0]+4,1),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,RSK[0],.9)}})}
function drawCavRom(x,F,tc){gHorse(x,F,tc,{H:['#e8dcc8','#b8a888','#6a5a40'],cloth:RRD,metal:RMT});
 gRider(x,F,tc,{skin:RSK,torso:RMT,thigh:['#c8402e','#a0281c','#5a1008'],
  back:(x,y0)=>{pth(x,[[-8,-100+y0],[2,-100+y0],[-6,-84+y0],[-22,-78+y0],[-24,-90+y0]]);fst(x,lg(x,-24,-100+y0,2,-78+y0,RRD),1)},
  chest:(x,hip)=>{x.strokeStyle='rgba(40,44,52,.4)';x.lineWidth=.5;for(let r=0;r<5;r++){x.beginPath();x.moveTo(-6,hip[1]-20+r*3.4);x.lineTo(9,hip[1]-20+r*3.4);x.stroke()}},
  head:(x)=>{rFace(x);galea(x,{crest:'long'})},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],hd=at?[26,hip[1]-24]:[20,hip[1]-10];x.save();x.translate(hd[0],hd[1]);x.rotate(at?.4:-.2);x.scale(.9,.9);pilum(x,44);x.restore();limb(x,sh,hd,4,3.2,sk(sh[0]-4,sh[0]+4,1),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,RSK[0],.9)}})}
Object.assign(PRO_DEF,{vil_rom:Object.assign({},PRO_DEF.vil_greg),scout_rom:{W:140,H:120,k:.4},inf_rom:{W:130,H:130,k:.4},arc_rom:{W:120,H:110,k:.4},cav_rom:{W:150,H:140,k:.42},hero_rom:{W:150,H:140,k:.42},
 siege_rom:Object.assign({},PRO_DEF.siege_greg),fboat_rom:Object.assign({},PRO_DEF.fboat_greg),elite_rom:{W:150,H:140,k:.44},triarius_rom:{W:140,H:140,k:.42}});
for(const t of['vil','scout','inf','arc','cav','hero','siege','fboat'])delete PRO_DEF[t+'_rom'].vari;PRO_DEF.vil_rom.vari=PRO_DEF.vil_greg.vari;PRO_DEF.fboat_rom.vari=PRO_DEF.fboat_greg.vari;
Object.assign(PRO_DRAW,{vil_rom:drawVilRom,scout_rom:drawScoutRom,inf_rom:drawInfRom,arc_rom:drawArcRom,cav_rom:drawCavRom,hero_rom:drawHeroRom,siege_rom:PRO_DRAW.siege_greg,fboat_rom:PRO_DRAW.fboat_greg,elite_rom:drawEliteRom,triarius_rom:drawTriarius});
CATD.rom=(x,F,tc)=>catBase(x,F,tc,{W:['#a87a4a','#7a5430','#3e2a14'],M:RMT,torsion:1,frame:'A',spokes:8,rope:'#8a6a3a',armBand:RRD[0],band:x=>{x.fillStyle=RRD[1];x.fillRect(-34,-22,66,2.2);x.fillStyle=RGO;for(let k=0;k<6;k++)x.fillRect(-30+k*11,-21.6,3,1.4)}});
PRO_DEF.cat_rom={W:160,H:124,k:.44};PRO_DRAW.cat_rom=CATD.rom;
{const W={toga:['#f6f2e6','#ddd6c4','#a8a08a']};const R0=robeParts(W.toga,RRD[1]);PRO_DEF.priest_rom={W:110,H:124,k:.4,vari:u=>u.working?'p':''};
 PRO_DRAW.priest_rom=(x,F,tc)=>egHum(x,F,tc,{skin:RSK,kilt:[W.toga[0],W.toga[2]],thigh:W.toga,shin:[W.toga[1],W.toga[2]],foot:'#6a4a2a',belt:[RRD[0],RRD[2]],apron:R0.apron,chest:R0.chest,
  head:(x)=>{rFace(x,{beard:1});pth(x,[[-6.6,-4],[-6,-9],[0,-11],[6,-9],[6.6,-4]]);fst(x,'#f6f2e6',.8);x.strokeStyle='#6a4426';x.lineWidth=1.4;x.beginPath();x.moveTo(0,-11);x.lineTo(0,-19);x.stroke();ell(x,0,-19.5,1.4,1.4);fst(x,'#f6f2e6',.4)},
  arms:priestArms(W.toga,RSK,(x)=>{x.strokeStyle='#5a3a18';x.lineWidth=1.6;x.beginPath();x.moveTo(0,4);x.lineTo(0,-12);x.stroke();x.beginPath();x.arc(2.6,-12,2.6,Math.PI,Math.PI*2.3);x.stroke()})})}
// ---------- 6) construções romanas: tijolo e estuque vermelho, arcos, pódio, castro e anfiteatro ----------
CIVSTY.rom={w:['#d8805a','#b45e3e','#7a3a22'],b:['#e8dcc4','#c8b894','#8a7a5a'],tex:'plaster',roof:'gable',rc:['#c8643a','#a04a28','#6a2a14'],awn:[RRD[0],'#f4ecd8']};
WSTY.rom={C:['#e2d6bc','#c4b48e','#8e7e5c'],h:24,cap:'merl'};PATIO_CIV.rom=[160,132,100];
const RTRAV=['#efe6d2','#d4c8ac','#9a8e72'],RPLA=CIVSTY.rom.w;
function rArcade(x,P,u0,u1,v,z0,z1,n,dark){for(let i=0;i<n;i++){const a=u0+(u1-u0)*(i+.18)/n,b=u0+(u1-u0)*(i+.82)/n,m=(a+b)/2,h=z0+(z1-z0)*.62,top=z0+(z1-z0)*.88;
 const pts=[P(a,v,z0),P(a,v,h)];for(let k=0;k<=6;k++){const t=k/6,ang=Math.PI*(1-t);pts.push(P(m+(b-a)/2*Math.cos(ang),v,h+(top-h)*Math.sin(ang)))}pts.push(P(b,v,h),P(b,v,z0));gPoly(x,pts,dark||'#2a160c',.6)}}
function rArcadeR(x,P,u,v0,v1,z0,z1,n){for(let i=0;i<n;i++){const a=v0+(v1-v0)*(i+.18)/n,b=v0+(v1-v0)*(i+.82)/n,m=(a+b)/2,h=z0+(z1-z0)*.62,top=z0+(z1-z0)*.88;
 const pts=[P(u,a,z0),P(u,a,h)];for(let k=0;k<=6;k++){const t=k/6,ang=Math.PI*(1-t);pts.push(P(u,m+(b-a)/2*Math.cos(ang),h+(top-h)*Math.sin(ang)))}pts.push(P(u,b,h),P(u,b,z0));gPoly(x,pts,'#2a160c',.6)}}
function rTiles(x,P,u0,u1,v0,v1,z,tc){civRoof(x,P,'rom',u0,u1,v0,v1,z,tc)}
function rStandard(x,p,tc,h){h=h||34;x.fillStyle='#4a2a14';x.fillRect(p[0]-1,p[1]-h,2,h);pth(x,[[p[0]-6,p[1]-h+2],[p[0]+6,p[1]-h+2],[p[0]+6,p[1]-h+12],[p[0],p[1]-h+15],[p[0]-6,p[1]-h+12]]);fst(x,tc,.6);
 x.fillStyle=RGO;pth(x,[[p[0]-5,p[1]-h-1],[p[0],p[1]-h-6],[p[0]+5,p[1]-h-1],[p[0]+2,p[1]-h-2],[p[0],p[1]-h+1],[p[0]-2,p[1]-h-2]]);fst(x,RGO,.5)}
function rPodiumTemple(x,P,u0,u1,v0,v1,pod,zh,tc){gBox(x,P,u0,u1,v0,v1,0,pod,RTRAV,'stone');
 for(let k=0;k<4;k++){const vv=v1+.08+k*.07;gBox(x,P,u0+.25,u1-.25,v1-.02,vv+.07,0,pod-k*(pod/4),RTRAV,'stone')}
 const cu0=u0+.12,cu1=u1-.12;gBox(x,P,cu0,cu1,v0+.1,v1-.5,pod,pod+zh,RPLA,'plaster');
 for(let i=0;i<5;i++){const u=cu0+(cu1-cu0)*i/4;gCol(x,P,u,v1-.12,pod,pod+zh,2.6)}
 gBox(x,P,cu0-.04,cu1+.04,v0+.06,v1-.06,pod+zh,pod+zh+4,RTRAV,'stone');
 const a=P(cu0-.06,v1-.06,pod+zh+4),b=P(cu1+.06,v1-.06,pod+zh+4),c=P((cu0+cu1)/2,v1-.06,pod+zh+18);gPoly(x,[a,b,c],RTRAV[1],1);gPoly(x,[[a[0]+6,a[1]-2],[b[0]-6,b[1]-2],[c[0],c[1]+4]],'#c8643a',.4);
 gRoof(x,P,cu0-.04,cu1+.04,v0+.06,v1-.06,pod+zh+4,14,CIVSTY.rom.rc,{})}
function rAmphi(x,cx,cy,s,tc){const rx=s*TW/2*.92,ry=s*TH/2*.92,cyy=cy-2;const tiers=[[0,18],[18,34],[34,48]];
 for(let t=0;t<3;t++){const[z0,z1]=tiers[t],k=1-t*.02;const band=[];for(let i=0;i<=40;i++){const a=Math.PI*i/40;band.push([cx+Math.cos(a)*rx*k,cyy+Math.sin(a)*ry*k-z0])}for(let i=40;i>=0;i--){const a=Math.PI*i/40;band.push([cx+Math.cos(a)*rx*k,cyy+Math.sin(a)*ry*k-z1])}
  gPoly(x,band,t%2?RTRAV[1]:RTRAV[0],.9);for(let i=1;i<14;i++){const a=Math.PI*i/14,px=cx+Math.cos(a)*rx*k,py=cyy+Math.sin(a)*ry*k;if(t<2){ell(x,px,py-z0-(z1-z0)*.55,2.6,(z1-z0)*.3);fst(x,'#3a2414',0)}else{x.fillStyle='#8a7a5a';x.fillRect(px-1.6,py-z1+2,3.2,(z1-z0)-6)}}}
 const top=[];for(let i=0;i<=40;i++){const a=Math.PI*2*i/40;top.push([cx+Math.cos(a)*rx*.98,cyy+Math.sin(a)*ry*.98-48])}gPoly(x,top,RTRAV[2],.8);
 const sand=[];for(let i=0;i<=40;i++){const a=Math.PI*2*i/40;sand.push([cx+Math.cos(a)*rx*.62,cyy+Math.sin(a)*ry*.62-30])}gPoly(x,sand,'#d8b47a',.6);
 const seats=[];for(let i=0;i<=40;i++){const a=Math.PI*2*i/40;seats.push([cx+Math.cos(a)*rx*.86,cyy+Math.sin(a)*ry*.86-44])}x.strokeStyle='rgba(120,100,70,.6)';x.lineWidth=1;x.beginPath();seats.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();
 gFlag(x,cx-rx*.7,cyy-50,tc,26);gFlag(x,cx+rx*.7,cyy-50,tc,26)}
function romBld(x,type,cx,cy,s,tc){const P=gP(cx,cy);
 if(type==='tc'){gBox(x,P,-1.5,1.5,-1.5,1.5,0,3,RTRAV,'stone');// fórum: pátio, basílica com arcada e pórtico
  gBox(x,P,-1.35,1.35,-1.35,-.35,3,30,RPLA,'plaster');rArcade(x,P,-1.3,1.3,-.35,3,28,6);rTiles(x,P,-1.35,1.35,-1.35,-.35,30,tc);
  gBox(x,P,.4,1.35,-.3,1.35,3,20,RPLA,'plaster');rArcadeR(x,P,1.35,-.25,1.3,3,18,3);rTiles(x,P,.4,1.35,-.3,1.35,20,null);
  for(let i=0;i<4;i++)gCol(x,P,-1.2+i*.4,1.25,3,20,2.2);gBox(x,P,-1.3,.1,1.12,1.32,20,23,RTRAV,'stone');rStandard(x,P(-.55,.4,3),tc,40);return}
 if(type==='house'){gBox(x,P,-.72,.68,-.68,.64,0,2,RTRAV,'stone');gBox(x,P,-.58,.52,-.52,.46,2,18,RPLA,'plaster');gBox(x,P,-.58,.05,-.52,.46,18,28,RPLA,'plaster');
  gPoly(x,[P(-.2,.46,2),P(.1,.46,2),P(.1,.46,11),P(-.05,.46,14),P(-.2,.46,11)],'#2a160c',.6);rTiles(x,P,-.58,.05,-.52,.46,28,null);rTiles(x,P,.05,.52,-.52,.46,18,null);gFlag(x,...P(.55,-.5,0),tc,18);return}
 if(type==='store'){gBox(x,P,-.72,.68,-.68,.64,0,2,RTRAV,'stone');gBox(x,P,-.6,.55,-.5,.48,2,20,RPLA,'plaster');rArcade(x,P,-.55,.5,.48,2,18,3);rTiles(x,P,-.6,.55,-.5,.48,20,tc);
  for(let i=0;i<3;i++){const p=P(.62,-.3+i*.3,0);ell(x,p[0],p[1]-4,3.4,4.6);fst(x,lg(x,p[0]-4,0,p[0]+4,0,['#d89a6a','#a05a34','#5a2a10']),.6)}return}
 if(type==='farm'){const B=isoBox(x,cx,cy,s,s,1,'#8a6a3a','#5a4220','#6a4a28');x.strokeStyle='#5a3a1c';x.lineWidth=1;
  for(let k=1;k<7;k++){const t=k/7;const a=[B.o[0]+(B.n[0]-B.o[0])*t,B.o[1]+(B.n[1]-B.o[1])*t],b=[B.s[0]+(B.e[0]-B.s[0])*t,B.s[1]+(B.e[1]-B.s[1])*t];x.beginPath();x.moveTo(a[0],a[1]-1);x.lineTo(b[0],b[1]-1);x.stroke();
   for(let j=1;j<8;j++){const q=j/8,px=a[0]+(b[0]-a[0])*q,py=a[1]+(b[1]-a[1])*q;ell(x,px,py-4,2.6,3.2);fst(x,j%2?'#4a8a3a':'#6a9a3a',.4)}}flag(x,B.n[0],B.n[1],tc,22);return}
 if(type==='dock'){dockBld(x,'rom',cx,cy,s,tc);return}
 if(type==='barracks'){gBox(x,P,-1.25,1.2,-1.1,1.05,0,3,RTRAV,'stone');// principia do castro com paliçada
  for(let i=0;i<9;i++){const u=-1.2+i*.3;gBox(x,P,u,u+.08,1.0,1.06,3,14,['#a87a4a','#7a5430','#3e2a14'],'wood')}
  gBox(x,P,-1.0,1.0,-.95,.25,3,22,RPLA,'plaster');rArcade(x,P,-.95,.95,.25,3,20,4);rTiles(x,P,-1.0,1.0,-.95,.25,22,tc);
  for(let i=0;i<3;i++){const p=P(-.8+i*.6,.65,3);scutum(x,p[0],p[1]-12,tc,{w:5,h:8})}rStandard(x,P(1.05,.9,3),tc,40);return}
 if(type==='temple'){gBox(x,P,-1.45,1.45,-1.45,1.45,0,2,RTRAV,'stone');rPodiumTemple(x,P,-.85,.85,-1.2,.9,14,26,tc);
  const al=P(.1,1.25,2);gPoly(x,[[al[0]-6,al[1]],[al[0]+6,al[1]],[al[0]+5,al[1]-6],[al[0]-5,al[1]-6]],RTRAV[1],.6);ell(x,al[0],al[1]-7,3,1.6);fst(x,'#f07a2a',.4);gFlag(x,...P(1.35,-1.35,0),tc,30);return}
 if(type==='armory'){gBox(x,P,-.72,.68,-.68,.64,0,2,RTRAV,'stone');gBox(x,P,-.6,.55,-.55,.45,2,18,RBR,'stone');rArcade(x,P,-.55,.5,.45,2,16,2);rTiles(x,P,-.6,.55,-.55,.45,18,tc);
  const a=P(.62,.2,0);gPoly(x,[[a[0]-6,a[1]],[a[0]+6,a[1]],[a[0]+5,a[1]-6],[a[0]-5,a[1]-6]],'#3a3a40',.6);ell(x,a[0]-11,a[1]-2,4,2.4);fst(x,'#f07a2a',.5);return}
 if(type==='tower'){gBox(x,P,-.62,.58,-.58,.54,0,2,RTRAV,'stone');gBox(x,P,-.48,.44,-.44,.4,2,56,RTRAV,'stone');gPoly(x,[P(-.2,.4,40),P(.12,.4,40),P(.12,.4,48),P(-.04,.4,50),P(-.2,.4,48)],'#2a160c',.5);
  for(let i=0;i<4;i++){gBox(x,P,-.48+i*.25,-.48+i*.25+.14,.3,.4,56,62,RTRAV,'stone');gBox(x,P,.3,.44,-.44+i*.22,-.44+i*.22+.12,56,62,RTRAV,'stone')}rStandard(x,P(-.1,-.1,56),tc,24);return}
 if(type==='fortress'){gBox(x,P,-1.5,1.5,-1.5,1.5,0,3,RTRAV,'stone');// castro: muralha com torres nos cantos e portão em arco
  gBox(x,P,-1.4,1.4,-1.4,-1.2,3,26,RTRAV,'stone');gBox(x,P,-1.4,-1.2,-1.4,1.4,3,26,RTRAV,'stone');gBox(x,P,-.6,.6,-.6,.4,3,34,RPLA,'plaster');rTiles(x,P,-.6,.6,-.6,.4,34,tc);
  gBox(x,P,1.2,1.4,-1.4,1.4,3,26,RTRAV,'stone');gBox(x,P,-1.4,-.25,1.2,1.4,3,26,RTRAV,'stone');gBox(x,P,.25,1.4,1.2,1.4,3,26,RTRAV,'stone');
  for(const[u,v]of[[-1.4,-1.4],[1.1,-1.4],[-1.4,1.1],[1.1,1.1]])gBox(x,P,u,u+.32,v,v+.32,3,40,RTRAV,'stone');
  gBox(x,P,-.3,.3,1.18,1.42,3,36,RTRAV,'stone');gPoly(x,[P(-.18,1.42,3),P(.18,1.42,3),P(.18,1.42,18),P(0,1.42,24),P(-.18,1.42,18)],'#2a160c',.6);rStandard(x,P(0,.9,3),tc,44);return}
 if(type==='wonder'){gBox(x,P,-s/2+.1,s/2-.1,-s/2+.1,s/2-.1,0,2,RTRAV,'stone');rAmphi(x,cx,cy,s,tc);return}
 if(type==='market'){gBox(x,P,-1.2,1.2,-1.0,1.0,0,2,RTRAV,'stone');gBox(x,P,-1.1,1.1,-.9,.1,2,20,RPLA,'plaster');rArcade(x,P,-1.05,1.05,.1,2,18,5,'#3a2010');rTiles(x,P,-1.1,1.1,-.9,.1,20,tc);
  for(let i=0;i<4;i++){const p=P(-.9+i*.6,.6,2);ell(x,p[0],p[1]-3,4,2.4);fst(x,i%2?'#e8c050':'#a0281c',.5)}return}
 if(type==='hospital')return hospDraw(x,'rom',cx,cy,s,tc);
 if(NEWB[type])return newBld(x,type,'rom',cx,cy,s,tc);
 gBox(x,P,-.6,.6,-.6,.6,0,16,RPLA,'plaster');rTiles(x,P,-.6,.6,-.6,.6,16,tc)}
{const bS=bldSpr;bldSpr=function(type,civ,team){if(civ!=='rom'||!BT[type]||BT[type].wall)return bS(type,civ,team);
 SPRA['b'+type+civ+team]='b_'+type+'_'+civ;const B=BT[type],s=B.s,W=s*TW+20,H=s*TH+150;
 return sprite('b'+type+civ+team,W,H,(x,w,h)=>{const cx=w/2,cy=h-10-s*TH/2,tc=TEAMC[team];
  {const A=isoPts(cx+5,cy+3,s*1.07,s*1.07),A2=isoPts(cx+2,cy+1.5,s*1.04,s*1.04),B2=isoPts(cx,cy,s*1.01,s*1.01);poly(x,'rgba(0,0,0,.18)',A.n,A.e,A.s,A.o);poly(x,'rgba(10,8,2,.24)',A2.n,A2.e,A2.s,A2.o);if(type!=='farm')poly(x,'rgba(20,14,6,.3)',B2.n,B2.e,B2.s,B2.o)}
  romBld(x,type,cx,cy,s,tc)})}}
// ---------- 7) cena do cartão de seleção ----------
{const cS=civScene;civScene=function(civ,cv){if(civ!=='rom')return cS(civ,cv);const W=320,H=200,d=2;cv.width=W*d;cv.height=H*d;const x=cv.getContext('2d');x.scale(d,d);x.lineCap='round';
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#e8a868');g.addColorStop(.5,'#f2d4a2');g.addColorStop(1,'#e6cfa4');x.fillStyle=g;x.fillRect(0,0,W,H);
 tHills(x,W,112,10,'#9a8a6a',2.4);
 // aqueduto ao fundo
 x.fillStyle='#c8a880';for(let i=0;i<9;i++){const ax=10+i*34;x.fillRect(ax,98,6,40);x.beginPath();x.arc(ax+20,110,14,Math.PI,0);x.lineTo(ax+34,98);x.lineTo(ax,98);x.closePath();x.fill()}x.fillRect(0,92,W,8);
 x.fillStyle='rgba(232,168,104,.55)';for(let i=0;i<9;i++){const ax=10+i*34;x.beginPath();x.arc(ax+20,112,11,Math.PI,0);x.lineTo(ax+31,138);x.lineTo(ax+9,138);x.closePath();x.fill()}
 const gr=x.createLinearGradient(0,136,0,H);gr.addColorStop(0,'#a89060');gr.addColorStop(1,'#6a5430');x.fillStyle=gr;x.beginPath();x.moveTo(0,146);x.quadraticCurveTo(W*.5,132,W,142);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill();
 tBld(x,'temple','rom',236,180,.52);tUnit(x,'hero_rom',122,194,.85);tUnit(x,'inf_rom',78,198,.85,1);tUnit(x,'inf_rom',166,198,.8);
 const v=x.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,6,2,.55)');x.fillStyle=v;x.fillRect(0,0,W,H)}}
// ---------- 8) tecnologias por civilização: pesquisa liberada só para a cultura dona ----------

// ---------- 9) heróis divinos dos deuses romanos (mesmo formato de HERO_DATA) ----------
const HERO_ROM=[
['jupiter','Cipião Africano','L','Segundo Tito Lívio, subia sozinho ao templo de Júpiter no Capitólio antes de qualquer decisão pública.','Tito Lívio, História de Roma 26.19','cmd','galeaT,sword,scutum,#a0281c,gold',['auraAtk','Favor do Capitólio'],['rally','Zama'],['strike','Raio de Júpiter','bolt']],
['marte','Rômulo','M','Filho de Marte e de Reia Sílvia, fundador de Roma.','Tito Lívio, História de Roma 1.4','duel','galeaL,sword,scutum,#a0281c,segm',['crit','Filho de Marte'],['charge','Fundação de Roma'],['summon','Primeira Legião','inf']],
['minerva','Domiciano','H','Imperador devoto de Minerva, que considerava sua protetora.','Suetônio, Domiciano 15; Cássio Dião 67.16','cmd','laurel,sword,none,#6a4ab0,white',['auraBld','Fórum de Minerva'],['repair','Engenharia Imperial'],['shield','Égide de Minerva']],
['jano','Numa Pompílio','L','Segundo rei de Roma, construiu o templo de Jano, aberto na guerra e fechado na paz.','Tito Lívio, História de Roma 1.19','myst','laurel,staff,none,#e8e0c8,robe',['auraArm','Portas Fechadas'],['stun','Paz de Numa'],['shield','Templo de Jano']],
['vesta','Reia Sílvia','L','Vestal, mãe de Rômulo e Remo.','Tito Lívio, História de Roma 1.3-4','myst','vestal,staff,none,#f0e8d8,white,f',['auraRegen','Chama de Vesta'],['heal','Fogo Sagrado'],['summon','Filhos de Marte','inf']],
['ceres','Espúrio Cássio','L','Cônsul que, segundo a tradição, teve seus bens consagrados a Ceres.','Tito Lívio, História de Roma 2.41','cmd','laurel,spear,scutum,#c8a030,tunic',['auraGather','Lei Agrária'],['eco','Celeiros de Ceres'],['heal','Pão da Plebe']],
['diana','Sérvio Túlio','L','Rei que fundou o templo de Diana no Aventino.','Tito Lívio, História de Roma 1.45','hunt','crown,bow,none,#3a6a2a,tunic',['crit','Arco do Aventino'],['strike','Flecha de Diana','bolt'],['slow','Bosque Sagrado']],
['mercurio','Marco Letório','H','Centurião escolhido para dedicar o templo de Mercúrio em 495 a.C.','Tito Lívio, História de Roma 2.27','skir','galeaT,sword,scutum,#c8a030,segm',['dodge','Pés de Mercúrio'],['gold','Comércio do Aventino'],['haste','Mensageiro dos Deuses']],
['netuno','Sexto Pompeu','H','Comandante naval que se apresentava como filho de Netuno.','Cássio Dião, História Romana 48.19; Apiano, Guerras Civis 5.100','cmd','bare,spear,none,#2a5a8a,segm',['auraSpd','Senhor dos Mares'],['slow','Tempestade de Netuno'],['summon','Frota da Sicília','inf']],
['vulcano','Tito Tácio','L','Rei sabino que, segundo Varrão, consagrou altares a Vulcano e outros deuses.','Varrão, Sobre a Língua Latina 5.74','tank','galea,hammer,scutum,#8a2a0a,mail',['thorns','Forja do Volcanal'],['dot','Fogo de Vulcano','meteor'],['nova','Fúria da Forja','meteor']],
['bellona','Ápio Cláudio Cego','H','Prometeu e construiu um templo a Belona durante a guerra contra os samnitas (296 a.C.).','Tito Lívio, História de Roma 10.19','cmd','bare,staff,none,#a0281c,robe',['fearAura','Voto a Belona'],['rally','Via Ápia'],['berserk','Fúria de Belona']],
['quirino','Júlio Próculo','L','Afirmou ter visto Rômulo divinizado como o deus Quirino.','Tito Lívio, História de Roma 1.16','skir','bare,spear,none,#e8e0c8,tunic',['auraSpd','Visão de Quirino'],['reveal','Aparição de Rômulo'],['rally','Povo dos Quirites']],
['plutao','Valésio','L','Fundou os Jogos Tarentinos em honra a Dis Pater e Prosérpina.','Valério Máximo, Feitos e Ditos Memoráveis 2.4.5','myst','hood,staff,none,#2a2a3a,robe',['fearAura','Altar do Tarento'],['drain','Domínio de Dis'],['summon','Manes','inf']],
['saturno','Cincinato','T','Associação temática: o ditador agricultor; Saturno é deus da semeadura e da Idade de Ouro.','Tito Lívio, História de Roma 3.26','tank','bare,spear,scutum,#c8a030,tunic',['auraGather','Arado de Cincinato'],['eco','Idade de Ouro'],['shield','Ditador da República']]];
HSK7.rom=RSK;HAIR.rom='#2a1a0e';
HEADS.galea=(x,o)=>{rFace(x);galea(x)};HEADS.galeaT=(x,o)=>{rFace(x);galea(x,{crest:'trans',C:['#fff0a8',RGO,'#8a5a10']})};HEADS.galeaL=(x,o)=>{rFace(x);galea(x,{crest:'long'})};
HEADS.vestal=(x,o)=>{rFace(x);pth(x,[[-7.6,2],[-8,-6],[-3,-10],[3,-10],[7.6,-6],[7.4,-1],[3,-3],[-6,6]]);fst(x,'#f6f2e6',.8);x.strokeStyle=RRD[1];x.lineWidth=1.2;x.beginPath();x.moveTo(-7.4,-5);x.quadraticCurveTo(0,-9,7.2,-5);x.stroke()};
SHIELDS.scutum=(x,y0,tc)=>scutum(x,-12,-46+y0,'#c8a040');ARMOR.segm=RMT;
for(const r of HERO_ROM){const [god,name,kind,rel,src,role,look,P,A2,S]=r;if(!GODS[god])continue;const civ='rom',R=HERO_ROLE[role],key='hd_'+god;
 const H={key,god,civ,name,kind,rel,src,role,look,bl:[P,A2,S],era:godEra(civ,god)};HEROES[key]=H;HERO_BY_GOD[god]=key;HERO_DATA.push(r);
 UT[key]={cls:'hero',dh:god,n:name,hp:R.hp,atk:R.atk,rng:R.rng,rate:R.rate,spd:R.spd,arm:R.arm,cost:Object.assign({},R.cost),time:R.time,pop:3,sight:10,r:.4,ic:'⭐',age:2,heavy:1,mil:true,sc:1.08,civ};
 PRO_DEF[key]={W:150,H:140,k:.42};((h,c)=>{PRO_DRAW[key]=(x,F,tc)=>{egHum(x,F,tc,heroLook(h,c));x.fillStyle='rgba(255,215,90,.9)';x.beginPath();x.moveTo(-3,-92+(-F.bob||0));x.lineTo(0,-98);x.lineTo(3,-92);x.lineTo(0,-89);x.fill()}})(H,civ)}


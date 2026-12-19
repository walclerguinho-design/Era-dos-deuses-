// ================= Expansão: Japoneses e Hindus (dados, deuses, unidades, criaturas e arte) =================
// ---------- paletas ----------
const JSK=['#f4d6b4','#d4a47c','#8a5a3a'],JLQ=['#4a4a5a','#2a2a36','#121218'],JRD=['#e04a40','#a81e24','#5a0e10'],JGO='#e8b83a',JIN=['#4a5a9a','#2a3a72','#141c3e'],JWH=['#fbf8f0','#e2dccc'];
const HSK=['#d09464','#9e663c','#5a3418'],HSF=['#ffbe50','#e8821e','#8a440a'],HTQ='#1fb0a8',HGO='#ecc040',HWH=['#fbf6e8','#e0d4b8'],HRD=['#d8483a','#a02a22','#5a120c'];
// ---------- civilizações ----------
CIVS.jap={n:'Japoneses',ic:'⛩',fav:'combat',favTxt:'Favor vem da honra conquistada em combate',st:{wall:'#3a2a22',wall2:'#2a1e18',roof:'#5a6a7a',trim:'#b8202a'},
 un:{vil:'Camponês',scout:'Batedor Shinobi',inf:'Ashigaru',arc:'Arqueiro Yumi',cav:'Cavalaria Samurai',hero:'Samurai',siege:'Aríete',elite:'Samurai Hatamoto',cat:'Catapulta',fboat:'Barco de Pesca'},
 desc:'Disciplina militar, honra em batalha e arrozais eficientes.',majors:['amaterasu','susanoo','izanagi'],minors:{2:['inari','hachiman'],3:['raijin','fujin'],4:['ryujin','tsukuyomi'],5:['bishamon','benzaiten'],6:['takemikazuchi','izanami']},bonus:{milRate:1.1,farm:1.15}};
CIVS.hin={n:'Hindus',ic:'🪷',fav:'temple',favTxt:'Templos geram favor sozinhos',st:{wall:'#d0904e',wall2:'#a8603a',roof:'#d8a040',trim:'#1fa8a0'},
 un:{vil:'Aldeão',scout:'Batedor Sowar',inf:'Guerreiro Rajput',arc:'Arqueiro de Arco Longo',cav:'Cavaleiro Kshatriya',hero:'Maharaja Guerreiro',siege:'Aríete',elite:'Guarda Real',cat:'Catapulta',elefante:'Elefante de Guerra',fboat:'Barco de Pesca'},
 desc:'Templos dourados, favor divino abundante e elefantes de guerra.',majors:['shiva','vishnu','brahma'],minors:{2:['ganesha','surya'],3:['hanuman','agni'],4:['durga','varuna'],5:['indra','lakshmi'],6:['kali','krishna']},bonus:{favor:1.15,heavyHp:1.15,gather:1.05}};
Object.assign(CIVS.greg.un,{elite:'Guarda Espartana',cat:'Catapulta'});Object.assign(CIVS.egito.un,{elite:'Guarda Medjay',cat:'Catapulta'});Object.assign(CIVS.nord.un,{elite:'Berserker',cat:'Catapulta'});Object.assign(CIVS.azt.un,{elite:'Guerreiro Coiote',cat:'Catapulta'});
// ---------- deuses maiores ----------
Object.assign(GODS,{
 amaterasu:{n:'Amaterasu',ic:'☀',major:1,power:'heal',pn:'Luz de Amaterasu',pas:{milRate:1.08},creatures:['kitsune','tengu','oni'],abil:[A('Espelho Sagrado',1,{pas:{favor:1.15}}),A('Raio do Sol',2,{act:'bolt',cd:90,d:'Raio de sol a cada 90 s'}),A('Colheita Celestial',3,{pas:{farm:1.1}}),A('Aurora',4,{act:'heal',cd:120,d:'Cura em área a cada 120 s'}),A('Deusa do Sol',5,{pas:{mythAtk:1.2,humHp:1.1}})]},
 susanoo:{n:'Susanoo',ic:'🌊',major:1,power:'storm',pn:'Tempestade de Susanoo',pas:{infAtk:1.12},creatures:['oni','ryu','kappa'],abil:[A('Fúria da Tempestade',1,{pas:{infAtk:1.08}}),A('Ventania',2,{act:'wind',cd:100,d:'Vento que empurra inimigos a cada 100 s'}),A('Espada Kusanagi',3,{pas:{humAtk:1.08}}),A('Tufão',4,{act:'storm',cd:150,d:'Tempestade de raios a cada 150 s'}),A('Senhor dos Mares',5,{pas:{cavAtk:1.15,mythHp:1.15}})]},
 izanagi:{n:'Izanagi',ic:'🗡',major:1,power:'quake',pn:'Lança Celestial',pas:{bldHp:1.15},creatures:['kitsune','omukade','kappa'],abil:[A('Criação',1,{pas:{gather:1.08}}),A('Purificação',2,{act:'freeze',cd:100,d:'Congela inimigos numa área a cada 100 s'}),A('Terra Firme',3,{pas:{bldHp:1.2}}),A('Lança Celeste',4,{act:'quake',cd:160,d:'Terremoto a cada 160 s'}),A('Pai das Ilhas',5,{pas:{humHp:1.15,gather:1.05}})]},
 shiva:{n:'Shiva',ic:'🔱',major:1,power:'quake',pn:'Dança de Shiva',pas:{mythAtk:1.12},creatures:['rakshasa','naga','asura'],abil:[A('Meditação',1,{pas:{favor:1.15}}),A('Terceiro Olho',2,{act:'bolt',cd:90,d:'Raio do terceiro olho a cada 90 s'}),A('Trishula',3,{pas:{infAtk:1.1}}),A('Tandava',4,{act:'quake',cd:160,d:'Terremoto a cada 160 s'}),A('Destruidor',5,{pas:{mythAtk:1.15,humAtk:1.1}})]},
 vishnu:{n:'Vishnu',ic:'🪷',major:1,power:'heal',pn:'Proteção de Vishnu',pas:{humHp:1.12},creatures:['garuda','vanara','naga'],abil:[A('Preservação',1,{pas:{bldHp:1.15}}),A('Chakra',2,{act:'armor',cd:90,d:'Armadura extra em área a cada 90 s'}),A('Avatar',3,{pas:{heavyHp:1.1}}),A('Sudarshana',4,{act:'storm',cd:150,d:'Tempestade de raios a cada 150 s'}),A('Senhor do Universo',5,{pas:{gather:1.1,humHp:1.1}})]},
 brahma:{n:'Brahma',ic:'📜',major:1,power:'prosper',pn:'Sabedoria de Brahma',pas:{gather:1.08},creatures:['makara','vanara','garuda'],abil:[A('Vedas',1,{pas:{favor:1.1}}),A('Criação',2,{act:'banquet',cd:100,d:'Comida extra a cada 100 s'}),A('Lótus',3,{pas:{food:1.15}}),A('Hamsa',4,{act:'rain',cd:120,d:'Chuva divina a cada 120 s'}),A('Criador',5,{pas:{gather:1.1,favor:1.15}})]}});
// ---------- deuses menores (Japão, Índia) e bênçãos das Eras 5 e 6 de todas as civilizações ----------
const MG=(n,ic,myth,power,pn,pas)=>({n,ic,myth,power,pn,pas});
Object.assign(GODS,{
 inari:MG('Inari','🦊','kitsune','prosper','Arroz de Inari',{farm:1.1}),hachiman:MG('Hachiman','🏹','tengu','armor','Bênção de Hachiman',{arcAtk:1.12}),
 raijin:MG('Raijin','⚡','oni','storm','Tambores do Trovão',{infAtk:1.1}),fujin:MG('Fujin','🌬','kappa','wind','Saco dos Ventos',{spd:1.08}),
 ryujin:MG('Ryujin','🐉','ryu','rain','Joias da Maré',{mythHp:1.15}),tsukuyomi:MG('Tsukuyomi','🌙','omukade','curse','Eclipse Lunar',{mythAtk:1.12}),
 bishamon:MG('Bishamonten','🛡','tengu','armor','Guardião do Norte',{humAtk:1.1}),benzaiten:MG('Benzaiten','🎶','kitsune','prosper','Melodia da Fortuna',{gather:1.1,favor:1.1}),
 takemikazuchi:MG('Takemikazuchi','⚔','ryu','bolt','Espada do Trovão',{humAtk:1.15,milRate:1.05}),izanami:MG('Izanami','🌸','oni','meteor','Fogo de Yomi',{mythAtk:1.2,mythHp:1.2}),
 ganesha:MG('Ganesha','🐘','naga','bounty','Remoção de Obstáculos',{gold:1.15}),surya:MG('Surya','☀','garuda','meteor','Carruagem do Sol',{arcAtk:1.12}),
 hanuman:MG('Hanuman','🐒','vanara','armor','Força de Hanuman',{infAtk:1.1}),agni:MG('Agni','🔥','rakshasa','storm','Chamas de Agni',{siegeAtk:1.15}),
 durga:MG('Durga','🦁','asura','curse','Fúria de Durga',{heavyHp:1.1}),varuna:MG('Varuna','🌊','makara','rain','Chuvas de Varuna',{food:1.12}),
 indra:MG('Indra','⚡','garuda','bolt','Vajra de Indra',{humAtk:1.1}),lakshmi:MG('Lakshmi','💰','naga','prosper','Riqueza de Lakshmi',{gather:1.1,gold:1.1}),
 kali:MG('Kali','🗡','asura','curse','Dança de Kali',{humAtk:1.15,mythAtk:1.15}),krishna:MG('Krishna','🪈','naga','heal','Flauta de Krishna',{humHp:1.15,favor:1.2}),
 heracles:MG('Héracles','💪','colosso','armor','Doze Trabalhos',{humAtk:1.1}),hestia:MG('Héstia','🔥','pegaso','banquet','Lareira de Héstia',{gather:1.1,bldHp:1.1}),
 cronos:MG('Cronos','⏳','colosso','meteor','Foice do Tempo',{mythAtk:1.2,mythHp:1.15}),gaia:MG('Gaia','🌍','hidra','quake','Fúria da Terra',{humHp:1.15,gather:1.1}),
 amon:MG('Amon','👑','esfinge','bolt','Sopro de Amon',{humAtk:1.1}),hapi:MG('Hapi','🌊','petsuchos','rain','Cheia do Nilo',{food:1.15,gather:1.05}),
 aton:MG('Aton','☀','fenixsolar','meteor','Disco Solar',{mythAtk:1.2,mythHp:1.15}),maat:MG('Maat','⚖','colossoP','heal','Equilíbrio de Maat',{humHp:1.15,favor:1.15}),
 vidar:MG('Vidar','🥾','troll','armor','Vingança Silenciosa',{humAtk:1.1}),idun:MG('Idun','🍎','valquiria','rain','Maçãs de Idun',{humHp:1.1,food:1.1}),
 surtr:MG('Surtr','🔥','gfogo','meteor','Espada Flamejante',{mythAtk:1.2,siegeAtk:1.15}),ymir:MG('Ymir','🧊','ggelo','freeze','Sangue Gelado',{mythHp:1.2,humHp:1.1}),
 tepeyollotl:MG('Tepeyollotl','🐆','jaguar','armor','Coração da Montanha',{humAtk:1.1}),centeotl:MG('Centeotl','🌽','serpenteE','banquet','Milho Sagrado',{food:1.15,gather:1.05}),
 ometeotl:MG('Ometeotl','☯','tzitzimitl','storm','Dualidade Suprema',{mythAtk:1.2,mythHp:1.15}),tlaltecuhtli:MG('Tlaltecuhtli','🌋','cipactli','quake','Boca da Terra',{bldHp:1.2,humHp:1.1})});
Object.assign(REL,{inari:'kami do arroz e das raposas',hachiman:'kami da guerra e dos arqueiros',raijin:'kami do trovão',fujin:'kami dos ventos',ryujin:'rei-dragão dos mares',tsukuyomi:'kami da lua, irmão de Amaterasu',
 bishamon:'guardião guerreiro do norte',benzaiten:'deusa da música e da fortuna',takemikazuchi:'kami do trovão e das espadas',izanami:'deusa da criação e de Yomi',
 ganesha:'filho de Shiva e Parvati',surya:'deus do sol',hanuman:'devoto de Rama, filho do vento',agni:'deus do fogo sagrado',durga:'deusa guerreira invencível',varuna:'senhor das águas',
 indra:'rei dos deuses e do trovão',lakshmi:'deusa da riqueza, esposa de Vishnu',kali:'deusa do tempo e da destruição',krishna:'avatar de Vishnu',
 heracles:'herói divino, filho de Zeus',hestia:'deusa da lareira',cronos:'titã do tempo, pai de Zeus',gaia:'mãe-terra primordial',amon:'rei oculto dos deuses',hapi:'deus da cheia do Nilo',aton:'disco solar divino',maat:'deusa da verdade e da ordem',
 vidar:'filho silencioso de Odin',idun:'guardiã das maçãs da juventude',surtr:'gigante de fogo de Muspelheim',ymir:'gigante primordial do gelo',tepeyollotl:'jaguar das montanhas',centeotl:'deus do milho',ometeotl:'deus dual da criação',tlaltecuhtli:'monstro da terra'});
const ERA56={greg:{5:['heracles','hestia'],6:['cronos','gaia']},egito:{5:['amon','hapi'],6:['aton','maat']},nord:{5:['vidar','idun'],6:['surtr','ymir']},azt:{5:['tepeyollotl','centeotl'],6:['ometeotl','tlaltecuhtli']}};
for(const c in ERA56){Object.assign(CIVS[c].minors,ERA56[c]);CIVS[c].majors.forEach(m=>{if(GODS[m].minors)Object.assign(GODS[m].minors,ERA56[c])})}
GODS.amaterasu.minors={2:['inari','hachiman'],3:['raijin','fujin'],4:['ryujin','tsukuyomi'],5:['bishamon','benzaiten'],6:['takemikazuchi','izanami']};
GODS.susanoo.minors={2:['hachiman','inari'],3:['raijin','fujin'],4:['ryujin','tsukuyomi'],5:['bishamon','benzaiten'],6:['takemikazuchi','izanami']};
GODS.izanagi.minors={2:['inari','hachiman'],3:['fujin','raijin'],4:['tsukuyomi','ryujin'],5:['benzaiten','bishamon'],6:['izanami','takemikazuchi']};
GODS.shiva.minors={2:['ganesha','surya'],3:['agni','hanuman'],4:['durga','varuna'],5:['indra','lakshmi'],6:['kali','krishna']};
GODS.vishnu.minors={2:['surya','ganesha'],3:['hanuman','agni'],4:['varuna','durga'],5:['lakshmi','indra'],6:['krishna','kali']};
GODS.brahma.minors={2:['ganesha','surya'],3:['hanuman','agni'],4:['varuna','durga'],5:['lakshmi','indra'],6:['krishna','kali']};
// ---------- novas unidades: elite (Era 5), catapulta (Oficina de Cerco) e elefante de guerra (Hindus) ----------
Object.assign(UT,{
 elite:{cls:'inf',hp:240,atk:17,rng:0,rate:1.2,spd:1.55,arm:4,cost:{f:120,g:110,i:40},time:20,pop:2,sight:8,r:.36,ic:'🎖',age:5,elite:1,heavy:1},
 cat:{cls:'siege',hp:260,atk:44,rng:9,rate:4,spd:.95,arm:3,cost:{w:260,g:120,i:60},time:26,pop:3,sight:10,r:.55,ic:'🪨',age:4,bldOnly:0,splash:1.2},
 elefante:{cls:'cav',hp:520,atk:24,rng:0,rate:1.9,spd:1.25,arm:3,cost:{f:180,g:140,i:40},time:28,pop:4,sight:9,r:.6,ic:'🐘',age:3,civ:'hin',heavy:1,bldBonus:1.8,sc:1.25}});
UT.cav.heavy=1;UT.hero.heavy=1;
// ---------- criaturas míticas novas (mesma fórmula de custo das demais) ----------
const MYTH2={
 oni:['Oni','giant','#c0392b',560,27,0,1.35,4,'knock',{ic:'👹',sc:1.25}],tengu:['Tengu','giant','#a8282a',300,18,0,2.6,1,'',{ic:'👺'}],kitsune:['Kitsune','quad','#f4f0e6',340,17,5,2.2,1,'',{ic:'🦊'}],
 ryu:['Ryu, Dragão Espiritual','serpent','#2a9a8a',640,22,5,1.6,3,'',{ic:'🐉'}],kappa:['Kappa','giant','#5a9a3a',380,19,0,1.7,4,'',{ic:'🐢',sc:.95}],omukade:['Ōmukade','scorp','#7a2a1a',400,21,4,1.7,2,'',{ic:'🐛'}],
 rakshasa:['Rakshasa','giant','#3a4a8a',520,25,0,1.6,3,'',{ic:'👹',sc:1.15}],garuda:['Garuda','bird','#e0a020',380,20,0,2.7,2,'',{ic:'🦅'}],naga:['Naga','serpent','#2a8a6a',520,20,4.5,1.5,3,'',{ic:'🐍'}],
 asura:['Asura','giant','#8a1a2a',620,28,0,1.4,4,'',{ic:'😈',sc:1.25}],vanara:['Vanara','giant','#8a5a2a',330,18,0,2.4,2,'',{ic:'🐒'}],makara:['Makara','quad','#2a7a8a',560,24,0,1.6,4,'',{ic:'🐊'}]};
for(const k in MYTH2){const[n,arch,col,hp,atk,rng,spd,arm,sp,ex]=MYTH2[k];const pop=hp<300?2:hp<450?3:hp<600?4:5;
 UT[k]=Object.assign({cls:'myth',n,arch,col,hp,atk,rng,rate:rng?1.8:1.5,spd,arm,sp,pop,time:14+pop*3,sight:rng?9:8,r:.42+(pop-2)*.08,fly:arch==='bird',
  cost:{f:Math.round((hp*.22+atk*2.5)/10)*10,g:Math.round((hp*.18+atk*3+rng*12)/10)*10,fav:Math.round(hp/32+atk/3)}},ex)}
// ================= CELTAS (parte 1: povo, deuses, criaturas e unidade única) =================
// Baseado na mitologia irlandesa, galesa e gaulesa. Deuses e criaturas descritos pelo papel que têm nos mitos.
CIVS.celt={n:'Celtas',ic:'☘',fav:'pray',favTxt:'Aldeões e druidas oram no Nemeton (Templo)',st:{wall:'#a8956a',wall2:'#85704a',roof:'#c8a24a',trim:'#2f7a4a'},
 un:{vil:'Aldeão',scout:'Batedor',inf:'Guerreiro Gaulês',arc:'Arqueiro Celta',cav:'Cavaleiro Gaulês',hero:'Campeão Cú Chulainn',siege:'Aríete',elite:'Guerreiro Gaesata',cat:'Catapulta',carro:'Carro de Guerra',fboat:'Currach (barco de couro)'},
 desc:'Guerreiros de investida, carros de guerra e druidas das florestas sagradas.',majors:['dagda','lugh','morrigan','cernunnos'],
 minors:{2:['brigid','ogma'],3:['belenus','epona'],4:['manannan','taranis'],5:['nuada','goibniu'],6:['danu','arawn']},bonus:{wood:1.15,cavAtk:1.1,bldHp:.9}};
Object.assign(GODS,{
 dagda:{n:'Dagda',ic:'🍲',major:1,power:'quake',pn:'Clava do Dagda',pas:{humHp:1.1},pt:'Soldados e heróis +10% de vida',creatures:['fomor','cusith','twrch'],
  abil:[A('Caldeirão da Fartura',1,{pas:{food:1.1},d:'Coleta de comida +10%'}),A('Harpa das Estações',2,{act:'heal',cd:100,d:'Cura em área a cada 100 s'}),A('Bom Deus',3,{pas:{bldHp:1.15},d:'Construções +15% de vida'}),
   A('Golpe da Clava',4,{act:'quake',cd:160,d:'Terremoto a cada 160 s'}),A('Pai de Todos',5,{pas:{humHp:1.1,gather:1.05},d:'Soldados e heróis +10% de vida · Coleta +5%'})]},
 lugh:{n:'Lugh',ic:'☀',major:1,power:'meteor',pn:'Lança Flamejante de Lugh',pas:{arcAtk:1.12},pt:'Arqueiros +12% de ataque',creatures:['cusith','kelpie','ddraig'],
  abil:[A('Mestre de Todas as Artes',1,{pas:{gather:1.06},d:'Coleta +6%'}),A('Funda de Lugh',2,{act:'bolt',cd:90,d:'Pedra de funda divina a cada 90 s'}),A('Braço Longo',3,{pas:{arcRng:1},d:'Arqueiros +1 de alcance'}),
   A('Lança de Fogo',4,{act:'meteor',cd:150,d:'Chuva de fogo a cada 150 s'}),A('Samildánach',5,{pas:{humAtk:1.1,mythAtk:1.1},d:'Soldados e heróis +10% de ataque · Míticos +10% de ataque'})]},
 morrigan:{n:'Morrígan',ic:'🪶',major:1,power:'curse',pn:'Presságio da Morrígan',pas:{infAtk:1.1},pt:'Infantaria +10% de ataque',creatures:['banshee','fomor','cusith'],
  abil:[A('Corvos da Batalha',1,{pas:{milSpd:1.04},d:'Unidades militares +4% de velocidade'}),A('Grito de Guerra',2,{act:'curse',cd:100,d:'Inimigos numa área perdem ataque a cada 100 s'}),A('Rainha Fantasma',3,{pas:{humAtk:1.08},d:'Soldados e heróis +8% de ataque'}),
   A('Fúria da Batalha',4,{act:'storm',cd:150,d:'Tempestade de raios a cada 150 s'}),A('Senhora do Destino',5,{pas:{mythAtk:1.15,infAtk:1.1},d:'Míticos +15% de ataque · Infantaria +10% de ataque'})]},
 cernunnos:{n:'Cernunnos',ic:'🦌',major:1,power:'heal',pn:'Renovação de Cernunnos',pas:{wood:1.1},pt:'Coleta de madeira +10%',creatures:['twrch','cusith','kelpie'],
  abil:[A('Senhor dos Animais',1,{pas:{food:1.08},d:'Coleta de comida +8%'}),A('Galhada Sagrada',2,{act:'armor',cd:90,d:'Armadura extra em área a cada 90 s'}),A('Floresta Viva',3,{pas:{wood:1.1},d:'Coleta de madeira +10%'}),
   A('Caçada Selvagem',4,{act:'wind',cd:120,d:'Vento que empurra inimigos a cada 120 s'}),A('Guardião da Natureza',5,{pas:{humHp:1.1,mythHp:1.15},d:'Soldados e heróis +10% de vida · Míticos +15% de vida'})]},
 brigid:MG('Brigid','🔥','cusith','rain','Poço Sagrado de Brigid',{humHp:1.1}),ogma:MG('Ogma','ᚑ','fomor','armor','Força de Ogma',{infAtk:1.1}),
 belenus:MG('Belenus','🌞','ddraig','bolt','Luz de Belenus',{arcAtk:1.12}),epona:MG('Epona','🐎','kelpie','banquet','Fartura de Epona',{cavAtk:1.1}),
 manannan:MG('Manannán','🌊','kelpie','freeze','Névoa de Manannán',{food:1.12}),taranis:MG('Taranis','☸','ddraig','storm','Roda do Trovão',{humAtk:1.1}),
 nuada:MG('Nuada','🗡','cusith','meteor','Espada da Luz',{heavyHp:1.1}),goibniu:MG('Goibniu','⚒','fomor','bounty','Forja de Goibniu',{iron:1.15}),
 danu:MG('Danu','🌿','twrch','prosper','Dádivas de Danu',{gather:1.1,favor:1.1}),arawn:MG('Arawn','🐕','banshee','curse','Cães de Annwn',{mythAtk:1.15,mythHp:1.15})});
Object.assign(REL,{dagda:'deus-pai irlandês, do caldeirão e da clava',lugh:'deus irlandês de todas as artes, da lança e da luz',morrigan:'deusa irlandesa da guerra e do destino',cernunnos:'deus gaulês dos chifres, dos animais e da floresta',
 brigid:'deusa irlandesa do fogo, da cura e da forja, filha do Dagda',ogma:'campeão dos Tuatha Dé Danann, criador do ogham',belenus:'deus gaulês da luz e do fogo de Beltane',epona:'deusa gaulesa dos cavalos',
 manannan:'senhor irlandês do mar e das névoas',taranis:'deus gaulês do trovão e da roda',nuada:'rei dos Tuatha Dé Danann, da Espada da Luz',goibniu:'ferreiro dos Tuatha Dé Danann',danu:'deusa-mãe dos Tuatha Dé Danann',arawn:'rei galês de Annwn, o Outro Mundo'});
{const M={2:['brigid','ogma'],3:['belenus','epona'],4:['manannan','taranis'],5:['nuada','goibniu'],6:['danu','arawn']},flip=o=>{const r={};for(const a in o)r[a]=o[a].slice().reverse();return r};
 GODS.dagda.minors=JSON.parse(JSON.stringify(M));GODS.lugh.minors=flip(M);GODS.morrigan.minors=JSON.parse(JSON.stringify(M));GODS.cernunnos.minors=flip(M);
 for(const g of['dagda','lugh','morrigan','cernunnos','brigid','ogma','belenus','epona','manannan','taranis','nuada','goibniu','danu','arawn'])GODS[g].civ='celt'}
// criaturas (mesma fórmula de custo das demais)
{const MY={cusith:['Cù-Sìth, Cão Encantado','quad','#2f5a3a',360,19,0,2.6,1,'',{ic:'🐕'}],kelpie:['Kelpie, Cavalo das Águas','quad','#2a5a6a',420,20,0,2.4,2,'',{ic:'🐴'}],
  fomor:['Fomoriano','giant','#5a6a4a',600,28,0,1.35,4,'knock',{ic:'👹',sc:1.25}],banshee:['Bean Sídhe (Banshee)','giant','#c8d8e8',300,15,5,2.0,1,'',{ic:'👻'}],
  twrch:['Twrch Trwyth, Javali Rei','quad','#4a3428',560,26,0,1.7,4,'',{ic:'🐗',sc:1.2}],ddraig:['Y Ddraig Goch, Dragão Vermelho','serpent','#b0302a',640,23,5,1.6,3,'',{ic:'🐉'}]};
 for(const k in MY){const[n,arch,col,hp,atk,rng,spd,arm,sp,ex]=MY[k];const pop=hp<300?2:hp<450?3:hp<600?4:5;
  UT[k]=Object.assign({cls:'myth',n,arch,col,hp,atk,rng,rate:rng?1.8:1.5,spd,arm,sp,pop,time:14+pop*3,sight:rng?9:8,r:.42+(pop-2)*.08,fly:arch==='bird',
   cost:{f:Math.round((hp*.22+atk*2.5)/10)*10,g:Math.round((hp*.18+atk*3+rng*12)/10)*10,fav:Math.round(hp/32+atk/3)}},ex)}}
Object.assign(MSK,{
 cusith:MS('mobilidade','Salto do Cù-Sìth','pounce','investida',12,6,{dmg:44,stun:.6},'Salta sobre um alvo isolado e o atordoa.'),
 kelpie:MS('duelo','Arrasto do Kelpie','grab','ativa',15,1.6,{dps:15,dur:3},'Prende o alvo na crina encharcada e o imobiliza por 3 s com dano contínuo.'),
 fomor:MS('impacto','Golpe Fomoriano','stomp','aura',15,0,{area:2.2,dmg:42,stun:1,kb:1.2},'Bate no chão: dano em área, empurrão e atordoamento de 1 s.'),
 banshee:MS('area','Lamento da Banshee','eclipse','aura',18,0,{area:2.6,dmg:20,weak:.6,dur:5},'Lamento do Outro Mundo: dano em área e −40% de ataque nos inimigos.'),
 twrch:MS('impacto','Investida do Javali Rei','charge','investida',14,5.5,{dmg:42,kb:1.6,stun:.5,area:1.4},'Atropela a formação inimiga, empurra e atordoa.'),
 ddraig:MS('area','Fogo do Dragão Vermelho','spit','ativa',14,4.5,{area:1.9,dmg:24,poison:4},'Cospe fogo numa área: dano imediato e queimadura por 4 s.')});
UT.carro={cls:'cav',hp:240,atk:14,rng:0,rate:1.5,spd:2.45,arm:2,cost:{f:90,w:80,g:80},time:22,pop:3,sight:9,r:.5,ic:'🛞',age:3,civ:'celt',sc:1.05,vs:{arc:1.25,vil:1.25},
 tip:'Carro de Guerra: carro leve celta com condutor e guerreiro; avança rápido e atropela arqueiros e aldeões.'};

// ================= IORUBÁS (parte 1: povo, orixás, criaturas e unidade única) =================
// Orixás aparecem como divindades, pelo papel que têm na tradição iorubá (e no Candomblé brasileiro), nunca como monstros.
// As criaturas são animais e espíritos da natureza dos contos iorubás, enviados a serviço dos orixás.
CIVS.ior={n:'Iorubás',ic:'👑',fav:'temple',favTxt:'Os templos dos orixás geram Favor (mais templos, mais Favor)',st:{wall:'#b0603a',wall2:'#8a4a2a',roof:'#c8a24a',trim:'#2e3a72'},
 un:{vil:'Aldeão',scout:'Batedor',inf:'Guerreiro de Oyó',arc:'Arqueiro Iorubá',cav:'Cavaleiro Iorubá',hero:'Herói Oranmiyan',siege:'Aríete',elite:'Eso de Oyó',cat:'Catapulta',oyocav:'Cavalaria Real de Oyó',fboat:'Canoa de pesca'},
 desc:'Reinos de cidades muradas, mercados ricos, a cavalaria de Oyó e o culto aos orixás.',majors:['xango','ogum','iemanja','oxala'],
 minors:{2:['oxum','oxossi'],3:['oya','ossaim'],4:['exu','oxumare'],5:['obaluaie','oba'],6:['nana','orunmila']},bonus:{favor:1.1,gold:1.1,wallHp:1.2}};
Object.assign(GODS,{
 xango:{n:'Xangô',ic:'⚡',major:1,power:'storm',pn:'Raios de Xangô',pas:{humAtk:1.08},pt:'Soldados e heróis +8% de ataque',creatures:['ekun','efon','okin'],
  abil:[A('Oxê, o Machado Duplo',1,{pas:{infAtk:1.06},d:'Infantaria +6% de ataque'}),A('Pedra de Raio',2,{act:'bolt',cd:90,d:'Raio a cada 90 s'}),A('Justiça do Rei',3,{pas:{bldHp:1.12},d:'Construções +12% de vida'}),
   A('Fogo de Xangô',4,{act:'meteor',cd:150,d:'Chuva de fogo a cada 150 s'}),A('Rei de Oyó',5,{pas:{humAtk:1.1,bldHp:1.1},d:'Soldados e heróis +10% de ataque · Construções +10% de vida'})]},
 ogum:{n:'Ogum',ic:'⚔',major:1,power:'armor',pn:'Couraça de Ogum',pas:{infAtk:1.08,iron:1.1},pt:'Infantaria +8% de ataque · Ferro +10%',creatures:['ekun','iroko','efon'],
  abil:[A('Senhor do Ferro',1,{pas:{iron:1.08},d:'Coleta de ferro +8%'}),A('Abre-Caminhos',2,{act:'wind',cd:100,d:'Vento que empurra inimigos a cada 100 s'}),A('Ferreiro dos Orixás',3,{pas:{infArm:1},d:'Infantaria +1 de armadura'}),
   A('Guerra Justa',4,{act:'armor',cd:140,d:'Armadura e ataque extras em área a cada 140 s'}),A('General dos Orixás',5,{pas:{humHp:1.1,infAtk:1.1},d:'Soldados e heróis +10% de vida · Infantaria +10% de ataque'})]},
 iemanja:{n:'Iemanjá',ic:'🌊',major:1,power:'heal',pn:'Águas de Iemanjá',pas:{food:1.1},pt:'Coleta de comida +10%',creatures:['ere','okin','aroni'],
  abil:[A('Mãe dos Peixes',1,{pas:{food:1.08},d:'Coleta de comida +8%'}),A('Maré Mansa',2,{act:'rain',cd:110,d:'Comida em dobro e cura a cada 110 s'}),A('Proteção Materna',3,{pas:{humHp:1.08},d:'Soldados e heróis +8% de vida'}),
   A('Ressaca do Mar',4,{act:'freeze',cd:150,d:'Congela inimigos em área a cada 150 s'}),A('Rainha do Mar',5,{pas:{favor:1.1,mythHp:1.15},d:'Favor +10% · Míticos +15% de vida'})]},
 oxala:{n:'Oxalá',ic:'🕊',major:1,power:'rain',pn:'Bênção de Oxalá',pas:{humHp:1.08,favor:1.05},pt:'Soldados e heróis +8% de vida · Favor +5%',creatures:['okin','aroni','iroko'],
  abil:[A('Pano Branco',1,{pas:{gather:1.05},d:'Coleta +5%'}),A('Paz de Oxalá',2,{act:'heal',cd:100,d:'Cura em área a cada 100 s'}),A('Criador dos Corpos',3,{pas:{humHp:1.08},d:'Soldados e heróis +8% de vida'}),
   A('Cajado Opaxorô',4,{act:'curse',cd:140,d:'Inimigos numa área perdem ataque a cada 140 s'}),A('Pai da Criação',5,{pas:{favor:1.1,bldHp:1.15},d:'Favor +10% · Construções +15% de vida'})]},
 oxum:MG('Oxum','💛','okin','prosper','Ouro de Oxum',{gold:1.12}),oxossi:MG('Oxóssi','🏹','ekun','banquet','Caçada de Oxóssi',{food:1.1}),
 oya:MG('Oyá (Iansã)','🌪','efon','wind','Ventos de Oyá',{milSpd:1.05}),ossaim:MG('Ossaim','🌿','aroni','rain','Folhas de Ossaim',{humHp:1.08}),
 exu:MG('Exu','🔱','ekun','bolt','Ogó de Exu',{gather:1.06}),oxumare:MG('Oxumarê','🌈','ere','bounty','Riqueza de Oxumarê',{gold:1.1,favor:1.05}),
 obaluaie:MG('Obaluaiê','🌾','aroni','heal','Cura de Obaluaiê',{heavyHp:1.1}),oba:MG('Obá','🛡','efon','armor','Escudo de Obá',{infAtk:1.1}),
 nana:MG('Nanã','🏺','iroko','freeze','Lama de Nanã',{humHp:1.1}),orunmila:MG('Orunmilá','🔮','okin','curse','Destino de Ifá',{favor:1.12})});
Object.assign(REL,{xango:'orixá do trovão, do fogo e da justiça, rei de Oyó',ogum:'orixá do ferro, da guerra e dos caminhos',iemanja:'orixá das águas e do mar, mãe dos orixás',oxala:'orixá da criação e da paz, pai dos orixás',
 oxum:'orixá dos rios, do ouro e do amor',oxossi:'orixá da caça e das matas',oya:'orixá dos ventos e das tempestades',ossaim:'orixá das folhas e da medicina',exu:'orixá mensageiro, guardião dos caminhos e das encruzilhadas',
 oxumare:'orixá do arco-íris e dos ciclos',obaluaie:'orixá da cura e da saúde',oba:'orixá guerreira dos rios',nana:'orixá mais antiga, das águas paradas e da lama da criação',orunmila:'orixá da sabedoria e do oráculo de Ifá'});
{const M={2:['oxum','oxossi'],3:['oya','ossaim'],4:['exu','oxumare'],5:['obaluaie','oba'],6:['nana','orunmila']},flip=o=>{const r={};for(const a in o)r[a]=o[a].slice().reverse();return r};
 GODS.xango.minors=JSON.parse(JSON.stringify(M));GODS.ogum.minors=flip(M);GODS.iemanja.minors=JSON.parse(JSON.stringify(M));GODS.oxala.minors=flip(M);
 for(const g of['xango','ogum','iemanja','oxala','oxum','oxossi','oya','ossaim','exu','oxumare','obaluaie','oba','nana','orunmila'])GODS[g].civ='ior'}
{const MY={ekun:['Ẹkùn, Leopardo Real','quad','#c89a3a',360,20,0,2.6,1,'',{ic:'🐆'}],efon:['Ẹfọ̀n, Búfalo da Floresta','quad','#3a2a22',520,24,0,1.8,4,'',{ic:'🐃',sc:1.15}],
  aroni:['Aroni, Espírito das Ervas','giant','#5a7a3a',300,14,5,2.0,1,'',{ic:'🍃'}],iroko:['Guardião do Iroko','giant','#5a4a2a',620,27,0,1.3,5,'knock',{ic:'🌳',sc:1.25}],
  okin:['Ọ̀kín, Ave Real','bird','#2a8a8a',340,18,4,2.4,1,'',{ic:'🦚'}],ere:['Ere, Píton Sagrada','serpent','#6a5a2a',480,21,0,1.8,3,'',{ic:'🐍'}]};
 for(const k in MY){const[n,arch,col,hp,atk,rng,spd,arm,sp,ex]=MY[k];const pop=hp<300?2:hp<450?3:hp<600?4:5;
  UT[k]=Object.assign({cls:'myth',n,arch,col,hp,atk,rng,rate:rng?1.8:1.5,spd,arm,sp,pop,time:14+pop*3,sight:rng?9:8,r:.42+(pop-2)*.08,fly:arch==='bird',
   cost:{f:Math.round((hp*.22+atk*2.5)/10)*10,g:Math.round((hp*.18+atk*3+rng*12)/10)*10,fav:Math.round(hp/32+atk/3)}},ex)}}
Object.assign(MSK,{
 ekun:MS('mobilidade','Bote do Leopardo','pounce','investida',12,6,{dmg:46,stun:.5},'Salta sobre um alvo isolado e o atordoa.'),
 efon:MS('impacto','Investida do Búfalo','charge','investida',14,5.5,{dmg:40,kb:1.5,stun:.5,area:1.4},'Avança de chifres baixos: empurra e atordoa a formação inimiga.'),
 aroni:MS('mobilidade','Ervas de Aroni','healpulse','aura',16,0,{area:3,heal:60},'Espalha ervas curativas: cura os aliados próximos.'),
 iroko:MS('impacto','Raízes do Iroko','stomp','aura',15,0,{area:2.3,dmg:40,stun:1,kb:1},'Raízes saem do chão: dano em área e atordoamento de 1 s.'),
 okin:MS('mobilidade','Leque de Penas','dive','investida',13,6,{dmg:36,stun:.5,area:1.2},'Mergulha sobre os inimigos e abre o leque de penas: dano em área.'),
 ere:MS('duelo','Abraço da Píton','grab','ativa',15,1.6,{dps:16,dur:3},'Enrola o alvo e o imobiliza por 3 s com dano contínuo.')});
UT.oyocav={cls:'cav',hp:270,atk:15,rng:0,rate:1.6,spd:2.3,arm:3,cost:{f:100,g:100},time:24,pop:3,sight:9,r:.5,ic:'🐎',age:3,civ:'ior',sc:1.08,vs:{inf:1.15,arc:1.15},
 tip:'Cavalaria Real de Oyó: a cavalaria pesada que fez a fama do Império de Oyó, com armadura acolchoada e lança longa.'};

Object.assign(MSK,{
 oni:MS('impacto','Golpe Sísmico','stomp','aura',15,0,{area:2.2,dmg:44,stun:1,kb:1.4},'Bate o kanabō no chão: dano em área, empurrão pesado e atordoa por 1 s.'),
 tengu:MS('mobilidade','Rasante do Tengu','dive','investida',13,7,{dmg:46,stun:.6,area:.9},'Mergulha pelo flanco sobre arqueiros e aríetes distantes e os atordoa.'),
 kitsune:MS('area','Fogo-Fátuo de Nove Caudas','eclipse','aura',18,0,{area:2.6,dmg:26,weak:.6,dur:5},'Chamas ilusórias: dano em área e −40% de ataque nos inimigos.'),
 ryu:MS('area','Névoa do Dragão','frost','aura',16,0,{area:2.6,dmg:30,slow:.5,dur:5,stun:1},'Névoa gelada: lentidão de 50% e congela quem está no centro.'),
 kappa:MS('duelo','Afogamento','grab','ativa',15,1.6,{dps:16,dur:3},'Agarra o alvo e o imobiliza por 3 s com dano contínuo.'),
 omukade:MS('area','Peçonha da Centopeia','spit','ativa',13,4.5,{area:1.8,dmg:18,poison:5,slow:.6},'Cospe peçonha numa área: veneno e lentidão.'),
 rakshasa:MS('impacto','Investida Demoníaca','charge','investida',14,5.5,{dmg:40,kb:1.6,stun:.5,area:1.4,weak:.75,dur:4},'Rompe a formação inimiga, empurra e drena 25% do ataque dos atingidos.'),
 garuda:MS('mobilidade','Mergulho de Garuda','dive','investida',13,7.5,{dmg:50,stun:.7,area:1},'Mergulha sobre unidades leves e de cerco e as atordoa.'),
 naga:MS('area','Veneno da Serpente Real','plague','aura',16,0,{area:2.6,poison:6,weak:.75,dur:6},'Espalha veneno e −25% de ataque nos inimigos próximos.'),
 asura:MS('duelo','Quatro Braços','execute','ativa',14,1.8,{dmg:60,pct:.06,heavy:1.5},'Golpe devastador: dano + 6% da vida do alvo, 50% mais forte contra alvos pesados.'),
 vanara:MS('mobilidade','Salto do Vanara','pounce','investida',12,6,{dmg:46,stun:.6},'Salta sobre um alvo isolado e o atordoa.'),
 makara:MS('duelo','Mandíbulas do Makara','devour','ativa',16,1.6,{kill:140,dmg:60,heal:.15},'Engole uma unidade pequena; nos grandes, dano pesado e se cura.')});
// ---------- acessórios de arte ----------
function jFace(x,o){gFace(x,{skin:JSK,hair:'#141016',beard:o&&o.beard});if(o&&o.knot){ell(x,-4,-9,2.6,2);fst(x,'#141016',.6)}}
function hFace(x,o){gFace(x,{skin:HSK,hair:'#141016',beard:o&&o.beard});x.strokeStyle='#141016';x.lineWidth=1.3;x.beginPath();x.moveTo(2,2.6);x.quadraticCurveTo(5,1.4,7.6,3.4);x.stroke()}
function jingasa(x,tc){pth(x,[[-13,-1],[0,-12],[14,-1],[2,1.8]]);fst(x,lg(x,-13,-12,14,2,[JLQ[0],JLQ[1],JLQ[2]]),1);x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=.6;x.beginPath();x.moveTo(-8,-3);x.lineTo(0,-10);x.stroke();ell(x,1,-5.5,2.2,1.6);fst(x,tc,.5)}
function kabuto(x,o){o=o||{};pth(x,[[-9,3],[-10,-4],[-6,-10],[2,-11],[8,-7],[8,-3],[3,-4],[-2,-2],[-4,5]]);fst(x,lg(x,-10,-11,8,4,[JLQ[0],JLQ[1],JLQ[2]]),1.1);
 for(let i=0;i<3;i++){pth(x,[[-10-i*.8,1+i*3],[-2,0+i*3],[-2,3+i*3],[-11-i*.8,4+i*3]]);fst(x,i%2?JRD[1]:JRD[0],.6)}
 x.strokeStyle=JGO;x.lineWidth=.8;x.beginPath();x.moveTo(-6,-10);x.quadraticCurveTo(0,-12.4,8,-7);x.stroke();
 if(o.horns){x.strokeStyle=OL;x.lineWidth=2.6;x.beginPath();x.moveTo(2,-9);x.quadraticCurveTo(-2,-20,4,-24);x.moveTo(4,-9);x.quadraticCurveTo(10,-18,14,-20);x.stroke();x.strokeStyle=o.gold?'#fff0a0':JGO;x.lineWidth=1.6;x.stroke();ell(x,3,-9,2,1.6);fst(x,JGO,.5)}
 if(o.mask){pth(x,[[1,0],[7,-.6],[8,4],[4,6],[1,4]]);fst(x,lg(x,1,0,8,6,[JRD[0],JRD[2]]),.7);x.strokeStyle='#f4f0e0';x.lineWidth=.6;x.beginPath();x.moveTo(3,4.6);x.lineTo(7,4);x.stroke()}}
function turban(x,col,o){o=o||{};const C=col||HWH;pth(x,[[-8,3],[-9.4,-5],[-5,-10.4],[3,-11],[8,-7],[7.4,-3],[2,-4.6],[-3,-3.6],[-3.6,3]]);fst(x,lg(x,-9,-11,8,3,[shade(C[0],1.05),C[0],C[1]]),1.1);
 x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=.7;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-8.6,-4+i*2.4);x.quadraticCurveTo(0,-9+i*2.4,7.6,-5.6+i*2.4);x.stroke()}
 ell(x,4,-7.2,1.8,2.2);fst(x,o.jewel||HTQ,.6);ell(x,4,-7.6,.7,.8);x.fillStyle='#fff';x.fill();
 if(o.plume){x.save();x.translate(4,-9);x.rotate(-.5);pth(x,[[0,0],[-3,-8,0,-15],[3,-8,0,0]]);fst(x,lg(x,0,-15,0,0,[o.plume,'#ffffff']),.6);x.restore()}
 if(o.crown){for(let i=0;i<4;i++){pth(x,[[-6+i*3.4,-9.6],[-4.6+i*3.4,-14],[-3.2+i*3.4,-9.6]]);fst(x,HGO,.5)}}}
function jYari(x){limb(x,[-26,0],[42,0],1.3,1.3,lg(x,0,-2,0,2,['#2a1a0e','#6a4022','#2a1a0e']),.7);x.fillStyle=JRD[0];x.fillRect(36,-1.8,3,3.6);pth(x,[[42,-1.6],[45,-3],[56,0],[45,3],[42,1.6]]);fst(x,lg(x,42,-3,56,3,['#ffffff','#c8d0dc','#6a7484']),.8)}
function katana(x){limb(x,[-7,0],[3,0],1.5,1.5,'#141418',.6);x.strokeStyle=JGO;x.lineWidth=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-6+i*3,-1.4);x.lineTo(-4+i*3,1.4);x.stroke()}ell(x,3.6,0,1.4,3.4);fst(x,JGO,.5);
 pth(x,[[4.6,-1.4],[18,-2.6,32,-5],[34,-4.4],[20,-.6,4.6,1.2]]);fst(x,lg(x,4,-4,34,2,['#ffffff','#dfe6ee','#8a96a6']),.8);x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=.5;x.beginPath();x.moveTo(6,-.8);x.quadraticCurveTo(20,-2.2,32,-4.2);x.stroke()}
function talwar(x){limb(x,[-6,0],[3,0],1.6,1.6,HGO,.6);ell(x,-6,0,2,2);fst(x,HGO,.5);limb(x,[2,-4],[2,4],1,1,HGO,.5);pth(x,[[3,-1.6],[16,-2.4],[27,0,30,5],[24,2,16,2],[3,1.6]]);fst(x,lg(x,3,-3,30,5,['#ffffff','#d0d8e2','#7a8494']),.9)}
function dhal(x,cx,cy,tc){ell(x,cx,cy,9,10.4);fst(x,rg(x,cx-2,cy-3,12,['#8a5a2a','#5a3418','#2a1608']),1.2);ell(x,cx,cy,6,7);x.strokeStyle=HGO;x.lineWidth=1;x.stroke();for(let i=0;i<4;i++){const a=i*Math.PI/2+.6;ell(x,cx+Math.cos(a)*4,cy+Math.sin(a)*4.6,1.6,1.6);fst(x,HGO,.5)}ell(x,cx,cy,2,2);fst(x,tc,.5)}
function sashimono(x,y0,tc,F){const fl=F&&F.walk?Math.sin(F.ph)*1.5:0;limb(x,[-8,-50+y0],[-8,-104+y0],1,1,'#2a1a0e',.5);pth(x,[[-8,-104+y0],[4+fl,-102+y0],[4+fl,-80+y0],[-8,-80+y0]]);fst(x,tc,.8);ell(x,-2+fl/2,-92+y0,3.2,3.2);fst(x,'#fbf8f0',.5)}
function gada(x){limb(x,[-6,0],[22,0],1.6,1.4,HGO,.7);ell(x,25,0,5.4,5.4);fst(x,rg(x,24,-1,6,['#fff0a0',HGO,'#8a5a10']),1);x.strokeStyle='#8a5a10';x.lineWidth=.6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(25+Math.cos(i*.8)*5,Math.sin(i*.8)*5);x.lineTo(25-Math.cos(i*.8)*5,-Math.sin(i*.8)*5);x.stroke()}}
function kanabo(x){limb(x,[-6,0],[8,0],2,2,'#3a2414',.7);pth(x,[[8,-3.4],[34,-5.6],[36,0],[34,5.6],[8,3.4]]);fst(x,lg(x,8,-6,36,6,['#6a6e78','#3a3e46','#16181c']),1);x.fillStyle='#c8ccd4';for(let i=0;i<6;i++){x.beginPath();x.arc(12+i*4.4,(i%2?-3:3),1,0,7);x.fill()}}
// recoloração por matriz (mesmas fórmulas dos filtros CSS), aplicada uma vez nos pixels: muito mais rápida que ctx.filter
const FXM_C=new Map();
function fxParse(f){if(FXM_C.has(f))return FXM_C.get(f);let M=[1,0,0,0,0,1,0,0,0,0,1,0],ok=true;
 const mul=(A,B)=>{const R=[];for(let i=0;i<3;i++){for(let j=0;j<3;j++)R[i*4+j]=B[i*4]*A[j]+B[i*4+1]*A[4+j]+B[i*4+2]*A[8+j];R[i*4+3]=B[i*4]*A[3]+B[i*4+1]*A[7]+B[i*4+2]*A[11]+B[i*4+3]}return R};
 const re=/([a-z-]+)\(\s*([-\d.]+)\s*(deg|%)?\s*\)/g;let m;
 while((m=re.exec(f))){let v=parseFloat(m[2]);if(m[3]==='%')v/=100;const n=m[1];let B=null;
  if(n==='brightness')B=[v,0,0,0,0,v,0,0,0,0,v,0];
  else if(n==='contrast'){const o=.5-.5*v;B=[v,0,0,o,0,v,0,o,0,0,v,o]}
  else if(n==='saturate'){const s=v;B=[.213+.787*s,.715-.715*s,.072-.072*s,0,.213-.213*s,.715+.285*s,.072-.072*s,0,.213-.213*s,.715-.715*s,.072+.928*s,0]}
  else if(n==='grayscale'){const a=1-Math.min(1,v);B=[.2126+.7874*a,.7152-.7152*a,.0722-.0722*a,0,.2126-.2126*a,.7152+.2848*a,.0722-.0722*a,0,.2126-.2126*a,.7152-.7152*a,.0722+.9278*a,0]}
  else if(n==='sepia'){const a=1-Math.min(1,v);B=[.393+.607*a,.769-.769*a,.189-.189*a,0,.349-.349*a,.686+.314*a,.168-.168*a,0,.272-.272*a,.534-.534*a,.131+.869*a,0]}
  else if(n==='hue-rotate'){const r=v*Math.PI/180,c=Math.cos(r),s=Math.sin(r);B=[.213+c*.787-s*.213,.715-c*.715-s*.715,.072-c*.072+s*.928,0,.213-c*.213+s*.143,.715+c*.285+s*.140,.072-c*.072-s*.283,0,.213-c*.213-s*.787,.715-c*.715+s*.715,.072+c*.928+s*.072,0]}
  else ok=false;if(B)M=mul(M,B)}
 const r=ok?M:null;FXM_C.set(f,r);return r}
function fxFilterDraw(x,filter,fn){const M=fxParse(filter),c0=x.canvas;if(!M||!c0||!c0.width||typeof x.getTransform!=='function'){x.save();x.filter=filter;fn(x);x.restore();x.filter='none';return}
 const o=document.createElement('canvas');o.width=c0.width;o.height=c0.height;const g=o.getContext('2d',{willReadFrequently:true});g.setTransform(x.getTransform());g.lineCap=x.lineCap;g.lineJoin=x.lineJoin;fn(g);
 const im=g.getImageData(0,0,o.width,o.height),d=im.data,m=M;
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],gg=d[i+1],b=d[i+2];d[i]=m[0]*r+m[1]*gg+m[2]*b+m[3]*255;d[i+1]=m[4]*r+m[5]*gg+m[6]*b+m[7]*255;d[i+2]=m[8]*r+m[9]*gg+m[10]*b+m[11]*255}
 g.putImageData(im,0,0);x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(o,0,0);x.restore()}
const recolor=(fn,filter,extra)=>(x,F,tc)=>{fxFilterDraw(x,filter,g=>fn(g,F,tc));if(extra)extra(x,F,tc)};
const bigHum=(sc,P)=>(x,F,tc)=>{x.save();x.scale(sc,sc);egHum(x,F,tc,typeof P==='function'?P(x,F,tc):P);x.restore()};
// ---------- unidades japonesas ----------
function drawVilJap(x,F,tc){drawVilGreg(x,F,tc,(tool,ck)=>({skin:JSK,kilt:['#6a7a5a','#3e4a32'],foot:'#4a3a2a',belt:['#3a2a1a','#1a120a'],
 chest:(x,y0)=>{pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-11,-60+y0,11,-40+y0,['#8a9a7a','#5a6a4a','#36422a']),1);x.strokeStyle='#e8e0c8';x.lineWidth=1;x.beginPath();x.moveTo(-6,-61+y0);x.lineTo(2,-46+y0);x.moveTo(6,-61+y0);x.lineTo(-1,-50+y0);x.stroke()},
 head:(x)=>{jFace(x,{knot:1});jingasa(x,'#c8a050')},weapon:(x)=>gTool(x,tool)}))}
function drawInfJap(x,F,tc){egHum(x,F,tc,{skin:JSK,kilt:[JLQ[0],JLQ[2]],shin:[JLQ[0],JLQ[1]],foot:'#2a1a10',pauldron:[JLQ[0],JLQ[1],JLQ[2]],
 apron:(x,y0)=>{for(let i=0;i<5;i++){pth(x,[[-10+i*4.2,-39+y0],[-6.4+i*4.2,-39+y0],[-6.8+i*4.2,-27+y0],[-10.4+i*4.2,-27+y0]]);fst(x,i%2?JLQ[1]:JLQ[0],.6);x.fillStyle=JRD[0];x.fillRect(-10+i*4.2,-31+y0,3.4,1)}},
 chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-12,-62+y0,12,-40+y0,[JLQ[0],JLQ[1],JLQ[2]]),1.1);
  x.strokeStyle=JRD[0];x.lineWidth=.9;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-10,-56+i*4.4+y0);x.lineTo(10,-56+i*4.4+y0);x.stroke()}ell(x,0,-51+y0,3,3);fst(x,tc,.6)},
 back:(x,y0,at,F)=>sashimono(x,y0,tc,F),belt:[JRD[0],JRD[2]],head:(x)=>{jFace(x);jingasa(x,tc)},
 pose:(at,y0)=>at===1?{grip:[4,-56+y0],elb:[14,-58+y0],ang:-.12}:at===2?{grip:[18,-54+y0],elb:[18,-56+y0],ang:0}:{grip:[16,-46+y0],elb:[16,-52+y0],ang:-1.2},weapon:(x)=>jYari(x)})}
function drawArcJap(x,F,tc){egHum(x,F,tc,{skin:JSK,kilt:[JIN[0],JIN[2]],foot:'#2a1a10',
 back:(x,y0)=>{x.save();x.translate(-10,-56+y0);x.rotate(-.3);pth(x,[[-3,-2],[3,-2],[3,22],[-3,22]]);fst(x,lg(x,-3,0,3,0,[JLQ[2],JLQ[0],JLQ[2]]),1);for(let i=0;i<4;i++){x.strokeStyle='#5a3a1a';x.lineWidth=.8;x.beginPath();x.moveTo(-2+i*1.4,-2);x.lineTo(-2.4+i*1.6,-9);x.stroke();pth(x,[[-3.4+i*1.6,-9],[-2.4+i*1.6,-13],[-1.4+i*1.6,-9]]);fst(x,i%2?'#fbf8f0':tc,.3)}x.restore()},
 chest:(x,y0)=>{pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-11,-60+y0,11,-40+y0,[JIN[0],JIN[1],JIN[2]]),1);x.strokeStyle=JWH[0];x.lineWidth=1.2;x.beginPath();x.moveTo(-6,-61+y0);x.lineTo(3,-45+y0);x.moveTo(6,-61+y0);x.lineTo(-1,-50+y0);x.stroke();x.fillStyle=tc;x.fillRect(-9,-44+y0,18,2)},
 belt:[JWH[0],JWH[1]],head:(x)=>{jFace(x,{knot:1});x.strokeStyle=JWH[0];x.lineWidth=2;x.beginPath();x.moveTo(-7,-4);x.quadraticCurveTo(0,-7.4,6.6,-4.4);x.stroke();x.strokeStyle=tc;x.lineWidth=.8;x.stroke()},
 arms:(x,y0,at,sk)=>gArcherArms(x,y0,at,sk,JSK)})}
function drawHeroJap(x,F,tc,gold){const G2=gold?['#fff0a0','#e8b83a','#8a5a10']:JLQ;egHum(x,F,tc,{skin:JSK,kilt:[JRD[0],JRD[2]],shin:[G2[0],G2[1]],foot:'#2a1a10',pauldron:[JRD[0],JRD[1],JRD[2]],
 back:(x,y0,at,F)=>sashimono(x,y0,tc,F),
 apron:(x,y0)=>{for(let i=0;i<5;i++){pth(x,[[-11+i*4.4,-39+y0],[-7+i*4.4,-39+y0],[-7.6+i*4.4,-24+y0],[-11.6+i*4.4,-24+y0]]);fst(x,lg(x,0,-39+y0,0,-24+y0,[JRD[0],JRD[2]]),.6);x.strokeStyle=JGO;x.lineWidth=.5;for(let j=0;j<3;j++){x.beginPath();x.moveTo(-11+i*4.4,-35+j*4+y0);x.lineTo(-7+i*4.4,-35+j*4+y0);x.stroke()}}},
 chest:(x,y0)=>{pth(x,[[-13,-58+y0],[-6,-64+y0],[6,-64+y0],[13,-58+y0],[11,-40+y0],[-11,-40+y0]]);fst(x,lg(x,-13,-62+y0,13,-40+y0,[G2[0],G2[1],G2[2]]),1.2);
  x.strokeStyle=JRD[0];x.lineWidth=1;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-11,-55+i*4+y0);x.lineTo(11,-55+i*4+y0);x.stroke()}x.strokeStyle=JGO;x.lineWidth=.7;x.beginPath();x.moveTo(-11,-57+y0);x.lineTo(11,-57+y0);x.stroke()},
 belt:[JGO,'#8a5a10'],head:(x)=>{jFace(x);kabuto(x,{horns:1,mask:1,gold})},
 pose:(at,y0)=>at===1?{grip:[2,-84+y0],elb:[14,-74+y0],ang:-2.2}:at===2?{grip:[26,-48+y0],elb:[22,-56+y0],ang:.3}:{grip:[18,-42+y0],elb:[18,-50+y0],ang:-1.1},weapon:(x)=>katana(x)})}
function drawCavJap(x,F,tc){gHorse(x,F,tc,{armor:1,H:['#4a3a2e','#2a1e16','#120c08'],metal:JLQ,cloth:JRD});
 gRider(x,F,tc,{skin:JSK,torso:[JLQ[0],JLQ[1],JLQ[2]],thigh:[JRD[0],JRD[2]],shin:[JLQ[0],JLQ[1]],
  back:(x,y0)=>sashimono(x,y0-6,tc,F),
  chest:(x,hip)=>{x.strokeStyle=JRD[0];x.lineWidth=1;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-7,hip[1]-19+i*4);x.lineTo(9,hip[1]-19+i*4);x.stroke()}pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},
  head:(x)=>{jFace(x);kabuto(x,{horns:1})},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[12,hip[1]-34]:at===2?[18,hip[1]-16]:[15,hip[1]-12],hd=at===1?[8,hip[1]-44]:at===2?[28,hip[1]-16]:[24,hip[1]-10];const ang=at===1?.3:at===2?.25:-.4;
   x.save();x.translate(hd[0],hd[1]);x.rotate(ang);jYari(x);x.restore();limb(x,sh,el,4,3.6,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.6,4.4);fst(x,lg(x,sh[0]-4,0,sh[0]+4,0,[JRD[0],JRD[2]]),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,JSK[0],.9)}})}
function drawScoutJap(x,F,tc){gHorse(x,F,tc,{H:['#8a6a4a','#5a3e26','#2a1a0e']});
 gRider(x,F,tc,{skin:JSK,torso:['#3a3a44','#22222a','#101014'],chest:(x,hip)=>{pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},
  head:(x)=>{jFace(x);pth(x,[[-8,4],[-9,-4],[-5,-10],[3,-10.6],[7.6,-6.4],[7,-2],[3,-3.4],[-2,-3],[-3,4]]);fst(x,lg(x,-9,-10,7,4,['#3a3a44','#141418']),1);pth(x,[[1,1],[8,0],[8,4],[2,5]]);fst(x,'#22222a',.6)},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],hd=at?[24,hip[1]-18]:[20,hip[1]-8];x.save();x.translate(hd[0],hd[1]);x.rotate(at?-.2:-.9);katana(x);x.restore();limb(x,sh,hd,4,3.2,sk(sh[0]-4,sh[0]+4,1),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,JSK[0],.9)}})}
// ---------- unidades hindus ----------
function drawVilHin(x,F,tc){drawVilGreg(x,F,tc,(tool,ck)=>({skin:HSK,kilt:HWH,foot:'#6a4a2a',belt:[HSF[1],HSF[2]],
 chest:(x,y0)=>{pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-11,-60+y0,11,-40+y0,[HWH[0],HWH[1],'#b8a888']),1);x.strokeStyle=HSF[1];x.lineWidth=1.4;x.beginPath();x.moveTo(-10,-60+y0);x.lineTo(9,-42+y0);x.stroke()},
 head:(x)=>{hFace(x);turban(x,[HSF[0],HSF[1]])},weapon:(x)=>gTool(x,tool)}))}
function drawInfHin(x,F,tc){egHum(x,F,tc,{skin:HSK,kilt:[HSF[0],HSF[2]],shin:['#dfe4ea','#8a94a2'],foot:'#5a3a18',pauldron:['#e6eaf0','#a8b0bc','#5a6270'],
 chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-12,-62+y0,12,-40+y0,['#e6eaf0','#a8b0bc','#5a6270']),1.1);
  x.fillStyle='rgba(40,40,50,.35)';for(let r=0;r<5;r++)for(let c=0;c<6;c++){x.beginPath();x.arc(-9+c*3.6+(r%2)*1.8,-58+r*3.8+y0,.7,0,7);x.fill()}x.fillStyle=tc;x.fillRect(-10,-43+y0,20,2.4)},
 apron:(x,y0)=>{pth(x,[[-4,-39+y0],[4,-39+y0],[6,-22+y0],[-6,-22+y0]]);fst(x,lg(x,0,-39+y0,0,-22+y0,[HSF[0],HSF[2]]),.7)},
 belt:[HGO,'#8a5a10'],front:(x,y0,at)=>dhal(x,-11,-48+y0+(at===1?-3:0),tc),head:(x)=>{hFace(x);turban(x,[HSF[0],HSF[1]],{plume:'#e8e0d0'})},
 pose:(at,y0)=>at===1?{grip:[4,-84+y0],elb:[16,-74+y0],ang:-2.2}:at===2?{grip:[26,-48+y0],elb:[22,-56+y0],ang:.4}:{grip:[18,-42+y0],elb:[18,-50+y0],ang:-.9},weapon:(x)=>talwar(x)})}
function drawArcHin(x,F,tc){egHum(x,F,tc,{skin:HSK,kilt:HWH,foot:'#6a4a2a',
 back:(x,y0)=>{x.save();x.translate(-10,-56+y0);x.rotate(-.3);pth(x,[[-3,-2],[3,-2],[3,22],[-3,22]]);fst(x,lg(x,-3,0,3,0,['#7a4a1a','#c8904a','#5a3410']),1);x.fillStyle=HTQ;x.fillRect(-3,4,6,1.6);for(let i=0;i<4;i++){x.strokeStyle='#5a3a1a';x.lineWidth=.8;x.beginPath();x.moveTo(-2+i*1.4,-2);x.lineTo(-2.4+i*1.6,-9);x.stroke();pth(x,[[-3.4+i*1.6,-9],[-2.4+i*1.6,-13],[-1.4+i*1.6,-9]]);fst(x,i%2?HSF[0]:tc,.3)}x.restore()},
 chest:(x,y0)=>{pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-11,-60+y0,11,-40+y0,['#fbf6e8','#e0d4b8','#a8987a']),1);x.strokeStyle=HTQ;x.lineWidth=1.2;x.beginPath();x.moveTo(-10,-60+y0);x.lineTo(9,-42+y0);x.stroke();x.fillStyle=tc;x.fillRect(-9,-44+y0,18,2)},
 belt:[HTQ,'#0a6a62'],head:(x)=>{hFace(x);turban(x,['#fbf6e8','#d8ccb0'],{jewel:HSF[1]})},arms:(x,y0,at,sk)=>gArcherArms(x,y0,at,sk,HSK)})}
function drawHeroHin(x,F,tc,gold){egHum(x,F,tc,{skin:HSK,kilt:[HSF[0],HSF[2]],shin:['#fff0a0','#b07a18'],foot:'#5a3a18',pauldron:['#fff0a0','#e8b83a','#8a5a10'],
 back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*2.4:at?3:0;pth(x,[[-9,-62+y0],[7,-62+y0],[3,-40+y0],[-6-fl,-14],[-18-fl,-16],[-22-fl*1.2,-24],[-16,-48+y0]]);fst(x,lg(x,-22,-60+y0,0,-14,gold?['#fff0a0','#e8b83a','#8a5a10']:[HTQ,'#0a7a72','#043a36']),1.2)},
 chest:(x,y0)=>{pth(x,[[-12,-58+y0],[-6,-63+y0],[6,-63+y0],[12,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-12,-62+y0,12,-40+y0,['#fff0a0','#e8b83a','#8a5a10']),1.2);for(let i=0;i<5;i++){ell(x,-8+i*4,-60+y0+Math.abs(i-2)*1.6,1.4,1.6);fst(x,i%2?HTQ:HRD[0],.4)}x.fillStyle=tc;x.fillRect(-10,-43+y0,20,2.4)},
 apron:(x,y0)=>{pth(x,[[-5,-39+y0],[5,-39+y0],[7,-21+y0],[-7,-21+y0]]);fst(x,lg(x,-5,0,5,0,[HGO,'#fff0a0',HGO]),.8)},
 belt:[HGO,'#8a5a10'],front:(x,y0,at)=>dhal(x,-11,-48+y0+(at===1?-3:0),tc),head:(x)=>{hFace(x,{beard:1});turban(x,gold?['#fff4c0','#e8b83a']:[HSF[0],HSF[1]],{plume:'#ffffff',crown:1,jewel:HRD[0]})},
 pose:(at,y0)=>at===1?{grip:[4,-84+y0],elb:[16,-74+y0],ang:-2.2}:at===2?{grip:[26,-48+y0],elb:[22,-56+y0],ang:.4}:{grip:[18,-42+y0],elb:[18,-50+y0],ang:-.9},weapon:(x)=>talwar(x)})}
function drawCavHin(x,F,tc){gHorse(x,F,tc,{armor:1,H:['#e8e0d0','#b8ac98','#6a5e4e'],metal:['#fff0a0','#e8b83a','#8a5a10'],cloth:[HSF[0],HSF[1],HSF[2]]});
 gRider(x,F,tc,{skin:HSK,torso:['#e6eaf0','#a8b0bc','#5a6270'],thigh:[HSF[0],HSF[2]],
  back:(x,y0)=>{pth(x,[[-8,-100+y0],[2,-100+y0],[-6,-86+y0],[-20,-80+y0],[-22,-90+y0]]);fst(x,lg(x,-22,-100+y0,2,-80+y0,[HTQ,'#0a7a72','#043a36']),1)},
  chest:(x,hip)=>{pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},head:(x)=>{hFace(x);turban(x,[HSF[0],HSF[1]],{plume:'#ffffff'})},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],el=at===1?[12,hip[1]-34]:at===2?[18,hip[1]-16]:[15,hip[1]-12],hd=at===1?[8,hip[1]-44]:at===2?[28,hip[1]-16]:[24,hip[1]-10];x.save();x.translate(hd[0],hd[1]);x.rotate(at===1?.3:at===2?.25:-.4);eSpear(x);x.restore();
   limb(x,sh,el,4,3.6,sk(sh[0]-4,sh[0]+4,1),1);limb(x,el,hd,3.6,3.2,sk(el[0]-4,el[0]+4,1),1);ell(x,sh[0],sh[1],4.6,4.4);fst(x,lg(x,sh[0]-4,0,sh[0]+4,0,['#fff0a0',HGO]),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,HSK[0],.9)}})}
function drawScoutHin(x,F,tc){gHorse(x,F,tc,{H:['#a8784a','#6e4a28','#3a2410']});
 gRider(x,F,tc,{skin:HSK,torso:['#fbf6e8','#e0d4b8','#a8987a'],chest:(x,hip)=>{pth(x,[[-6,hip[1]-3],[8,hip[1]-3],[8,hip[1]],[-6,hip[1]]]);fst(x,tc,.6)},head:(x)=>{hFace(x);turban(x,[HTQ,'#0a7a72'])},
  arms:(x,hip,at,sk)=>{const sh=[7,hip[1]-20],hd=at?[24,hip[1]-18]:[20,hip[1]-8];x.save();x.translate(hd[0],hd[1]);x.rotate(at?-.2:-.9);talwar(x);x.restore();limb(x,sh,hd,4,3.2,sk(sh[0]-4,sh[0]+4,1),1);ell(x,hd[0],hd[1],2.9,2.7);fst(x,HSK[0],.9)}})}
// elefante de guerra com howdah
function drawElefante(x,F,tc){const C=['#a8a49e','#7e7a74','#4a4642'],y0=-F.bob*1.4,at=F.atk,sw=F.walk?1:0;
 const leg=(hx,ph,k)=>{const s=Math.sin(F.ph+ph)*sw;limb(x,[hx,-44+y0],[hx+s*5,-6],11,10,lg(x,hx-11,0,hx+11,0,[shade(C[2],k),shade(C[1],k),shade(C[0],k)]),1.2);ell(x,hx+s*5,-4,11,4.6);fst(x,shade('#d8d0c4',k),.9)};
 leg(-30,Math.PI,.72);leg(22,0,.72);
 x.save();x.translate(-52,-62+y0);x.rotate(F.walk?Math.sin(F.ph)*.15:0);x.strokeStyle=OL;x.lineWidth=3.6;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-8,10,-6,26);x.stroke();x.strokeStyle=C[1];x.lineWidth=2;x.stroke();x.restore();
 pth(x,[[-54,-62+y0],[-56,-90+y0,-30,-102+y0],[0,-102+y0],[30,-102+y0,46,-88+y0],[48,-64+y0],[44,-40+y0],[20,-30+y0,-10,-30+y0],[-40,-32+y0],[-54,-42+y0]]);fst(x,rg(x,-4,-80+y0,60,[C[0],C[1],C[2]]),1.6);
 x.strokeStyle='rgba(30,26,22,.35)';x.lineWidth=.9;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-40+i*16,-36+y0);x.quadraticCurveTo(-36+i*16,-46+y0,-40+i*16,-56+y0);x.stroke()}
 // manta e howdah
 pth(x,[[-36,-100+y0],[28,-100+y0],[32,-66+y0],[-40,-66+y0]]);fst(x,lg(x,0,-100+y0,0,-66+y0,[HRD[0],HRD[1],HRD[2]]),1.2);x.fillStyle=HGO;x.fillRect(-40,-70+y0,72,3);for(let i=0;i<8;i++){pth(x,[[-38+i*9,-67+y0],[-33+i*9,-67+y0],[-35.5+i*9,-60+y0]]);fst(x,HGO,.4)}
 ell(x,-4,-84+y0,9,6);fst(x,tc,.7);
 pth(x,[[-26,-100+y0],[18,-100+y0],[16,-118+y0],[-24,-118+y0]]);fst(x,lg(x,-26,0,18,0,['#8a5a2a','#c89050','#6a4018']),1.1);x.fillStyle=HGO;x.fillRect(-26,-108+y0,44,2);
 for(const px of[-22,-4,14]){limb(x,[px,-118+y0],[px,-134+y0],1.2,1.2,HGO,.5)}pth(x,[[-28,-134+y0],[-4,-150+y0],[20,-134+y0]]);fst(x,lg(x,-28,-150+y0,20,-134+y0,[HSF[0],HSF[1],HSF[2]]),1);ell(x,-4,-152+y0,2.4,3);fst(x,HGO,.6);
 // arqueiro no howdah
 x.save();x.translate(-6,-118+y0);ell(x,0,-6,5,6);fst(x,lg(x,-5,0,5,0,['#e6eaf0','#8a94a2']),.8);x.translate(0,-16);x.scale(.8,.8);hFace(x);turban(x,[HSF[0],HSF[1]]);x.restore();
 // cabeça, orelha, presas e tromba
 const hx=40,hy=-82+y0,tr=at===1?-.9:at===2?.5:F.walk?Math.sin(F.ph)*.12:0;
 pth(x,[[hx-12,hy-16],[hx-30,hy-10,hx-28,hy+12],[hx-14,hy+20],[hx-6,hy+6]]);fst(x,lg(x,hx-30,0,hx-6,0,[shade(C[2],.9),C[1],C[0]]),1.2);
 ell(x,hx,hy,18,17);fst(x,rg(x,hx-2,hy-4,20,[C[0],C[1],C[2]]),1.3);pth(x,[[hx-10,hy-16],[hx+10,hy-17],[hx+6,hy-6],[hx-6,hy-6]]);fst(x,lg(x,0,hy-17,0,hy-6,[HGO,'#8a5a10']),.8);ell(x,hx,hy-12,2.4,2.4);fst(x,HTQ,.5);
 ell(x,hx+7,hy-2,2,1.6);x.fillStyle='#1a120a';x.fill();
 x.save();x.translate(hx+12,hy+6);x.rotate(tr);x.strokeStyle=OL;x.lineWidth=9.6;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(14,10,10,30);x.quadraticCurveTo(8,40,14,44);x.stroke();x.strokeStyle=C[1];x.lineWidth=7.4;x.stroke();
 x.strokeStyle='rgba(30,26,22,.35)';x.lineWidth=.7;for(let i=0;i<6;i++){x.beginPath();x.moveTo(8+i*.6,6+i*6);x.lineTo(14+i*.4,7+i*6);x.stroke()}x.restore();
 pth(x,[[hx+8,hy+10],[hx+24,hy+14,hx+30,hy+4],[hx+26,hy+16,hx+10,hy+15]]);fst(x,lg(x,hx+8,0,hx+30,0,['#fffaf0','#e8dcc4']),.9);
 leg(-24,0,1);leg(28,Math.PI,1)}
// catapulta (todas as civilizações)
function drawCat(x,F,tc){const at=F.atk,rot=F.walk?F.ph:0,W=['#a07a50','#6a4a2c','#3a2614'],arm=at===1?-1.2:at===2?.15:-.25;
 const wheel=(cx,cy,r)=>{ell(x,cx,cy,r,r);fst(x,rg(x,cx-1,cy-1,r,[W[0],W[1],W[2]]),1.2);x.strokeStyle=W[2];x.lineWidth=1.6;for(let i=0;i<3;i++){const a=rot+i*Math.PI/3;x.beginPath();x.moveTo(cx+Math.cos(a)*(r-1.4),cy+Math.sin(a)*(r-1.4));x.lineTo(cx-Math.cos(a)*(r-1.4),cy-Math.sin(a)*(r-1.4));x.stroke()}ell(x,cx,cy,2,2);fst(x,'#4a4e56',.6)};
 wheel(-24,-10,9);wheel(22,-10,9);pth(x,[[-34,-16],[34,-16],[30,-26],[-30,-26]]);fst(x,lg(x,0,-26,0,-16,[W[0],W[2]]),1.2);
 limb(x,[-18,-26],[-6,-52],2.6,2.2,W[1],1);limb(x,[16,-26],[2,-52],2.6,2.2,W[1],1);limb(x,[-8,-50],[4,-50],2.4,2.4,W[2],.8);
 for(let i=0;i<5;i++){ell(x,-14+i*2,-30,2.4,4);fst(x,'#c8a070',.4)}
 x.save();x.translate(-12,-30);x.rotate(arm);limb(x,[0,0],[46,0],2.8,2,lg(x,0,-3,0,3,[W[0],W[2]]),1);ell(x,48,-2,6.4,4);fst(x,'#5a3a1a',1);if(at!==2){ell(x,48,-6,4.6,4.4);fst(x,rg(x,47,-7,5,['#c4c0b4','#8a867c','#4a4840']),.8)}x.restore();
 pth(x,[[-30,-22],[-22,-22],[-22,-18],[-30,-18]]);fst(x,tc,.6)}
// tropas de elite (Era 5): versão dourada do soldado de cada povo
const eliteOf=base=>(x,F,tc)=>{fxFilterDraw(x,'sepia(.35) saturate(1.5) brightness(1.08)',g=>base(g,F,tc));
 x.save();x.globalCompositeOperation='source-over';ell(x,0,-2,18,4.4);x.strokeStyle='rgba(255,214,90,.55)';x.lineWidth=1.4;x.stroke();x.restore()};
// ---------- criaturas novas ----------
function drawOni(x,F,tc){bigHum(1.3,{skin:['#ee7a5a','#c43c2a','#6a1a12'],kilt:['#f0c040','#a07010'],foot:'#4a1a0a',
 apron:(x,y0)=>{x.fillStyle='#1a1008';for(let i=0;i<5;i++){x.beginPath();x.moveTo(-11+i*5,-38+y0);x.lineTo(-9+i*5,-24+y0);x.lineTo(-7.6+i*5,-38+y0);x.fill()}},
 chest:(x,y0)=>{x.strokeStyle='rgba(80,10,6,.5)';x.lineWidth=1;x.beginPath();x.moveTo(-8,-53+y0);x.quadraticCurveTo(-1,-48+y0,0,-54+y0);x.moveTo(8,-53+y0);x.quadraticCurveTo(1,-48+y0,0,-54+y0);x.stroke();x.fillStyle=tc;x.fillRect(-10,-41+y0,20,3)},
 belt:['#3a2a1a','#1a120a'],
 head:(x,at)=>{furEll(x,-2,-2,10,10,12,.25,0);fst(x,lg(x,-10,-12,8,6,['#4a3a2a','#1a1008']),1);ell(x,1,1,7,7.4);fst(x,rg(x,2,-1,9,['#ee7a5a','#c43c2a','#6a1a12']),1.1);
  for(const s of[-1,1]){pth(x,[[1+s*3,-5],[1+s*6,-16],[1+s*1.4,-6]]);fst(x,lg(x,0,-16,0,-5,['#fff8e0','#c8b890']),.8)}glowEye(x,4,-1,1.3,'#ffd030');
  pth(x,[[2,4],[9,3],[8,7],[3,7]]);fst(x,'#5a0a06',.7);x.fillStyle='#fff';x.beginPath();x.moveTo(3,4);x.lineTo(3.6,1);x.lineTo(4.4,4);x.moveTo(7,4);x.lineTo(7.6,1);x.lineTo(8.2,4);x.fill()},
 pose:(at,y0)=>at===1?{grip:[0,-86+y0],elb:[14,-74+y0],ang:-2.3}:at===2?{grip:[28,-46+y0],elb:[24,-56+y0],ang:.5}:{grip:[18,-40+y0],elb:[18,-50+y0],ang:-1.3},weapon:(x)=>kanabo(x)})(x,F,tc)}
function drawTengu(x,F,tc){const wf=F.walk?Math.sin(F.ph*2)*.15:F.atk?.4:0;
 x.save();for(const s of[-1,1]){x.save();x.translate(-6,-60+F.bob*-1);x.rotate(s*(-.5-wf)-.4);for(let i=0;i<6;i++){pth(x,[[0,0],[-34+i*3,-6+i*5],[-30+i*3,-1+i*5]]);fst(x,i%2?'#2a2a32':'#141418',.6)}x.restore()}x.restore();
 egHum(x,F,tc,{skin:['#ee6a5a','#c03a2a','#6a1a12'],kilt:JWH,foot:'#2a1a10',
  chest:(x,y0)=>{pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,lg(x,-11,-60+y0,11,-40+y0,[JWH[0],JWH[1],'#b8b0a0']),1);for(let i=0;i<3;i++){ell(x,-4+i*4,-58+y0,1.8,1.8);fst(x,i===1?tc:'#fff',.4)}},
  belt:[JIN[0],JIN[2]],
  head:(x)=>{ell(x,0,0,6.6,7.2);fst(x,rg(x,1,-1,8,['#ee6a5a','#c03a2a','#6a1a12']),1.1);pth(x,[[4,-2],[18,1],[5,2.4]]);fst(x,lg(x,4,-2,18,2,['#f07a6a','#a02a1a']),.8);
   x.strokeStyle='#fff';x.lineWidth=1.4;x.beginPath();x.moveTo(-1,-3);x.lineTo(5,-4);x.stroke();glowEye(x,3.4,-1.4,.9,'#ffe060');pth(x,[[-3,3],[0,9],[5,8],[3,4]]);fst(x,'#f4f0e6',.6);pth(x,[[-3,-6],[1,-12],[5,-6]]);fst(x,'#141418',.7)},
  pose:(at,y0)=>at===1?{grip:[2,-84+y0],elb:[14,-74+y0],ang:-2.2}:at===2?{grip:[26,-46+y0],elb:[22,-56+y0],ang:.4}:{grip:[18,-42+y0],elb:[18,-50+y0],ang:-1.1},weapon:(x)=>{limb(x,[-20,0],[30,0],1.2,1.2,'#5a3a1a',.6);ell(x,32,0,4,4);x.strokeStyle=JGO;x.lineWidth=1.2;x.stroke()}})}
function drawKappa(x,F,tc){bigHum(.95,{skin:['#9ad06a','#5a9a3a','#2a5a1a'],kilt:['#7a9a5a','#3a5a2a'],foot:'#2a4a1a',
 back:(x,y0)=>{ell(x,-10,-50+y0,11,14);fst(x,rg(x,-12,-54+y0,15,['#c8a050','#8a6a2a','#4a3410']),1.2);x.strokeStyle='#4a3410';x.lineWidth=.8;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-18,-58+i*6+y0);x.lineTo(-2,-58+i*6+y0);x.stroke()}},
 chest:(x,y0)=>{pth(x,[[-8,-56+y0],[8,-56+y0],[7,-42+y0],[-7,-42+y0]]);fst(x,lg(x,0,-56+y0,0,-42+y0,['#f0e0a0','#c8b070']),.7);x.fillStyle=tc;x.fillRect(-9,-41+y0,18,2.4)},belt:['#5a7a3a','#2a4a1a'],
 head:(x)=>{ell(x,0,0,7,7);fst(x,rg(x,1,-1,8,['#9ad06a','#5a9a3a','#2a5a1a']),1.1);pth(x,[[4,0],[11,2],[5,4]]);fst(x,'#e0b040',.7);glowEye(x,3,-2,1,'#ffd040');
  furEll(x,0,-7,7.6,2.4,10,.4,0);fst(x,'#2a3a1a',.8);ell(x,0,-8,5.4,1.6);fst(x,lg(x,0,-10,0,-6,['#c8e8f8','#6aa0c0']),.8)},
 arms:(x,y0,at,sk)=>{const sh=[11,-58+y0],hd=at===2?[28,-50+y0]:at===1?[20,-74+y0]:[18,-40+y0];limb(x,sh,hd,4.4,3.6,sk(sh[0]-5,sh[0]+5,1),1.1);for(let i=0;i<3;i++){limb(x,hd,[hd[0]+5,hd[1]-3+i*3],1.2,.8,'#e8e0c0',.5)}}})(x,F,tc)}
function drawRakshasa(x,F,tc){bigHum(1.18,{skin:['#7a8ac8','#3a4a8a','#1a2450'],kilt:[HSF[0],HSF[2]],shin:['#fff0a0','#a87a18'],foot:'#1a1430',pauldron:['#fff0a0','#e8b83a','#8a5a10'],
 chest:(x,y0)=>{x.strokeStyle='rgba(10,10,40,.5)';x.lineWidth=1;x.beginPath();x.moveTo(-8,-53+y0);x.quadraticCurveTo(-1,-48+y0,0,-54+y0);x.moveTo(8,-53+y0);x.quadraticCurveTo(1,-48+y0,0,-54+y0);x.stroke();usekh(x,0,-62+y0,5,[HGO,HRD[0]]);x.fillStyle=tc;x.fillRect(-10,-41+y0,20,3)},
 belt:[HGO,'#8a5a10'],
 head:(x)=>{furEll(x,-3,-1,10,11,12,.3,0);fst(x,lg(x,-10,-12,6,8,['#3a2030','#120810']),1);ell(x,1,0,7,7.4);fst(x,rg(x,2,-1,9,['#7a8ac8','#3a4a8a','#1a2450']),1.1);glowEye(x,4,-1.6,1.2,'#ff5030');
  for(const s of[0,1])pth(x,[[3+s*4,4],[4+s*4,10],[5.6+s*4,4]]),fst(x,'#fff8e8',.5);for(let i=0;i<5;i++){pth(x,[[-6+i*3.2,-6],[-4.6+i*3.2,-12],[-3.2+i*3.2,-6]]);fst(x,HGO,.5)}},
 pose:(at,y0)=>at===1?{grip:[2,-86+y0],elb:[16,-74+y0],ang:-2.3}:at===2?{grip:[28,-46+y0],elb:[24,-56+y0],ang:.5}:{grip:[18,-40+y0],elb:[18,-50+y0],ang:-1},weapon:(x)=>{x.save();x.scale(1.4,1.4);talwar(x);x.restore()}})(x,F,tc)}
function drawAsura(x,F,tc){const at=F.atk;bigHum(1.28,{skin:['#d86a5a','#9a2a2a','#4a1010'],kilt:['#2a1a3a','#120a1a'],shin:['#fff0a0','#a87a18'],foot:'#1a0a0a',pauldron:['#fff0a0','#e8b83a','#8a5a10'],
 back:(x,y0)=>{for(const[ang,dy]of[[at?-2.4:-1.6,-60],[at?.6:-.4,-52]]){x.save();x.translate(-12,dy+y0);limb(x,[0,0],[-10,-14],4,3.4,lg(x,-10,0,0,0,['#4a1010','#9a2a2a']),1);x.translate(-10,-14);x.rotate(ang);talwar(x);x.restore()}},
 chest:(x,y0)=>{usekh(x,0,-62+y0,5,[HGO,'#2a1a3a']);x.fillStyle=tc;x.fillRect(-10,-41+y0,20,3)},belt:[HGO,'#8a5a10'],
 head:(x)=>{ell(x,1,0,7,7.4);fst(x,rg(x,2,-1,9,['#d86a5a','#9a2a2a','#4a1010']),1.1);glowEye(x,4,-1.6,1.2,'#ffe040');x.strokeStyle='#1a0a0a';x.lineWidth=1.4;x.beginPath();x.moveTo(2,3);x.quadraticCurveTo(5,1.4,8,3.6);x.stroke();
  for(let i=0;i<5;i++){pth(x,[[-7+i*3.4,-6],[-5.4+i*3.4,-15+Math.abs(i-2)*2],[-3.8+i*3.4,-6]]);fst(x,lg(x,0,-15,0,-6,['#fff0a0',HGO]),.5)}ell(x,1,-7,1.6,1.6);fst(x,HTQ,.5)},
 pose:(at,y0)=>at===1?{grip:[2,-86+y0],elb:[16,-74+y0],ang:-2.3}:at===2?{grip:[28,-46+y0],elb:[24,-56+y0],ang:.5}:{grip:[18,-40+y0],elb:[18,-50+y0],ang:-1},weapon:(x)=>gada(x)})(x,F,tc)}
function drawVanara(x,F,tc){egHum(x,F,tc,{skin:['#c8905a','#8a5a2a','#4a2c10'],kilt:[HSF[0],HSF[2]],foot:'#3a2410',
 back:(x,y0)=>{x.save();x.translate(-10,-36+y0);x.rotate(F.walk?Math.sin(F.ph)*.2:0);x.strokeStyle=OL;x.lineWidth=4.4;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-18,4,-24,-20,-12,-30);x.stroke();x.strokeStyle='#8a5a2a';x.lineWidth=2.8;x.stroke();x.restore()},
 chest:(x,y0)=>{pth(x,[[-7,-56+y0],[7,-56+y0],[6,-42+y0],[-6,-42+y0]]);fst(x,lg(x,0,-56+y0,0,-42+y0,['#e8c090','#b88a5a']),.6);x.fillStyle=tc;x.fillRect(-9,-41+y0,18,2.4)},belt:[HGO,'#8a5a10'],
 head:(x)=>{furEll(x,0,0,8,8,12,.2,0);fst(x,rg(x,0,-1,9,['#c8905a','#8a5a2a','#4a2c10']),1.1);ell(x,4,2,5,4);fst(x,'#e8c090',.8);ell(x,4,-1.6,1,1);x.fillStyle='#1a1008';x.fill();ell(x,-6,0,2.4,3);fst(x,'#e8c090',.6);for(let i=0;i<3;i++){pth(x,[[-4+i*3,-7],[-3+i*3,-11],[-2+i*3,-7]]);fst(x,HGO,.4)}},
 pose:(at,y0)=>at===1?{grip:[2,-86+y0],elb:[14,-74+y0],ang:-2.3}:at===2?{grip:[26,-46+y0],elb:[22,-56+y0],ang:.5}:{grip:[18,-40+y0],elb:[18,-50+y0],ang:-1},weapon:(x)=>gada(x)})}
function drawKitsune(x,F,tc){const C=['#fffaf2','#f0d2b0','#b0845a'],y0=-F.bob,at=F.atk,ph=F.ph||0;
 for(let i=0;i<9;i++){x.save();x.translate(-28,-38+y0);x.rotate(-.9+i*.22+(F.walk?Math.sin(ph+i)*.05:0));pth(x,[[0,-3],[-14,-6,-28,-2],[-34,2],[-26,4,-12,5],[0,3]]);fst(x,lg(x,0,0,-34,0,[C[1],C[0],'#ffffff']),.8);ell(x,-31,1.6,3,2.2);fst(x,'#ffffff',.4);x.restore()}
 lionLegs(x,F,C,y0,true);lionTorso(x,y0,C);lionLegs(x,F,C,y0,false);
 x.save();x.translate(22+(at===2?4:0),-46+y0);x.rotate(at===1?-.2:0);ell(x,0,0,9,8);fst(x,rg(x,-1,-2,10,C),1.1);
 for(const s of[-1,1]){pth(x,[[-2+s*3,-6],[-1+s*5,-17],[2+s*2,-6]]);fst(x,lg(x,0,-17,0,-6,['#ffffff',C[1]]),.8)}
 pth(x,[[4,-2],[18,2],[16,5],[5,5]]);fst(x,lg(x,4,-2,18,5,[C[0],C[1]]),.9);ell(x,18,2.6,1.4,1.2);x.fillStyle='#1a1008';x.fill();
 x.strokeStyle='#c8202a';x.lineWidth=1.2;x.beginPath();x.moveTo(-2,-5);x.quadraticCurveTo(3,-8,7,-4);x.moveTo(2,1);x.lineTo(8,0);x.stroke();glowEye(x,6,-2.4,1.1,'#ffb020');x.restore();
 for(let i=0;i<3;i++){const a=ph+i*2.1+(at?1:0),fx=Math.cos(a)*16,fy=-70+Math.sin(a)*6+y0;const g=x.createRadialGradient(fx,fy,0,fx,fy,6);g.addColorStop(0,'rgba(200,240,255,.95)');g.addColorStop(.5,'rgba(90,160,255,.6)');g.addColorStop(1,'rgba(90,160,255,0)');x.fillStyle=g;x.beginPath();x.arc(fx,fy,6,0,7);x.fill()}
 pth(x,[[10,-36+y0],[24,-34+y0],[24,-31+y0],[10,-33+y0]]);fst(x,tc,.6)}
// ---------- registro de arte ----------
Object.assign(PRO_DEF,{
 vil_jap:Object.assign({},PRO_DEF.vil_greg),scout_jap:{W:140,H:120,k:.4},inf_jap:{W:130,H:140,k:.4},arc_jap:{W:120,H:110,k:.4},cav_jap:{W:150,H:140,k:.42},hero_jap:{W:150,H:140,k:.42},siege_jap:Object.assign({},PRO_DEF.siege_greg),fboat_jap:Object.assign({},PRO_DEF.fboat_greg),elite_jap:{W:150,H:140,k:.44},
 vil_hin:Object.assign({},PRO_DEF.vil_greg),scout_hin:{W:140,H:120,k:.4},inf_hin:{W:130,H:130,k:.4},arc_hin:{W:120,H:110,k:.4},cav_hin:{W:150,H:140,k:.42},hero_hin:{W:150,H:140,k:.42},siege_hin:Object.assign({},PRO_DEF.siege_greg),fboat_hin:Object.assign({},PRO_DEF.fboat_greg),elite_hin:{W:150,H:140,k:.44},
 elite_greg:Object.assign({},PRO_DEF.hero_greg,{k:.44}),elite_egito:Object.assign({},PRO_DEF.hero_egito,{k:.44}),elite_nord:Object.assign({},PRO_DEF.hero_nord,{k:.44}),elite_azt:Object.assign({},PRO_DEF.hero_azt,{k:.44}),
 elefante:{W:220,H:190,k:.5},cat:{W:160,H:120,k:.44},
 oni:{W:150,H:170,k:.55},tengu:{W:170,H:140,k:.5},kappa:{W:120,H:120,k:.5},rakshasa:{W:150,H:160,k:.55},asura:{W:170,H:180,k:.55},vanara:{W:130,H:130,k:.5},kitsune:{W:170,H:120},
 ryu:Object.assign({},PRO_DEF.nidhogg),naga:Object.assign({},PRO_DEF.serpjade),garuda:Object.assign({},PRO_DEF.aguia),makara:Object.assign({},PRO_DEF.cipactli),omukade:Object.assign({},PRO_DEF.escorpiao)});
['vil','scout','inf','arc','cav','hero','siege','fboat'].forEach(t=>{delete PRO_DEF[t+'_jap'].vari;delete PRO_DEF[t+'_hin'].vari});PRO_DEF.vil_jap.vari=PRO_DEF.vil_greg.vari;PRO_DEF.vil_hin.vari=PRO_DEF.vil_greg.vari;PRO_DEF.fboat_jap.vari=PRO_DEF.fboat_greg.vari;PRO_DEF.fboat_hin.vari=PRO_DEF.fboat_greg.vari;
Object.assign(PRO_DRAW,{vil_jap:drawVilJap,scout_jap:drawScoutJap,inf_jap:drawInfJap,arc_jap:drawArcJap,cav_jap:drawCavJap,hero_jap:(x,F,tc)=>drawHeroJap(x,F,tc,false),siege_jap:drawSiegeGreg,fboat_jap:PRO_DRAW.fboat_greg,elite_jap:(x,F,tc)=>drawHeroJap(x,F,tc,true),
 vil_hin:drawVilHin,scout_hin:drawScoutHin,inf_hin:drawInfHin,arc_hin:drawArcHin,cav_hin:drawCavHin,hero_hin:(x,F,tc)=>drawHeroHin(x,F,tc,false),siege_hin:drawSiegeGreg,fboat_hin:PRO_DRAW.fboat_greg,elite_hin:(x,F,tc)=>drawHeroHin(x,F,tc,true),
 elite_greg:eliteOf(PRO_DRAW.hero_greg),elite_egito:eliteOf(PRO_DRAW.hero_egito),elite_nord:eliteOf(PRO_DRAW.hero_nord),elite_azt:eliteOf(PRO_DRAW.hero_azt),
 elefante:drawElefante,cat:drawCat,oni:drawOni,tengu:drawTengu,kappa:drawKappa,rakshasa:drawRakshasa,asura:drawAsura,vanara:drawVanara,kitsune:drawKitsune,
 ryu:recolor(PRO_DRAW.nidhogg,'hue-rotate(60deg) saturate(1.4) brightness(1.1)'),naga:recolor(PRO_DRAW.serpjade,'hue-rotate(40deg) saturate(1.2)'),garuda:recolor(PRO_DRAW.aguia,'sepia(.6) saturate(2.2) hue-rotate(-12deg) brightness(1.1)'),
 makara:recolor(PRO_DRAW.cipactli,'hue-rotate(50deg) saturate(1.3)'),omukade:recolor(PRO_DRAW.escorpiao,'hue-rotate(-30deg) saturate(1.4) brightness(.9)')});
// elite: quem usa a arte do soldado da própria civilização (proKey resolve elite_<civ>)


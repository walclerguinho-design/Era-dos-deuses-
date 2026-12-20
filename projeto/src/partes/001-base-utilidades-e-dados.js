if(window.PLATFORM!=='PC'&&window.PLATFORM!=='MOBILE')window.PLATFORM=(window.matchMedia&&matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<820)?'MOBILE':'PC';
var TAP_SLOP=window.PLATFORM==='MOBILE'?22:16;
{
/* ======================= utilidades ======================= */
const $=s=>document.querySelector(s);
const R=Math.random,ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hyp=(a,b)=>Math.sqrt(a*a+b*b);
function h2(x,y,s){let h=(x*374761393+y*668265263+s*982451653)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vn(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=h2(xi,yi,s),b=h2(xi+1,yi,s),c=h2(xi,yi+1,s),d=h2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const fbm=(x,y,s)=>vn(x,y,s)*.55+vn(x*2,y*2,s+7)*.3+vn(x*4,y*4,s+13)*.15;
function shade(hex,f){const n=parseInt(hex.slice(1),16);return'rgb('+Math.min(255,(n>>16)*f|0)+','+Math.min(255,(n>>8&255)*f|0)+','+Math.min(255,(n&255)*f|0)+')'}
const fmtT=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const N=window.PLATFORM==='MOBILE'?168:192,TW=64,TH=32,MK=N/96;
const isoX=(x,y)=>(x-y)*TW/2,isoY=(x,y)=>(x+y)*TH/2;

/* ======================= dados: civilizações e deuses ======================= */
const TEAMC=['#2f6fd6','#d63a2f','#e9e4d4','#9b4fd1','#e0a526'];const isPl=t=>t===0||t===1||t===3||t===4;const TEAMS=[0,1,3,4];
const CIVS={
 greg:{n:'Gregos',ic:'🏛',fav:'pray',favTxt:'Aldeões rezam no Templo',st:{wall:'#efe7d6',wall2:'#d8ccb4',roof:'#a8432f',trim:'#c9a24a'},un:{vil:'Aldeão',scout:'Batedor',inf:'Hoplita',arc:'Toxota',cav:'Hipeu',hero:'Herói Aquiles',siege:'Aríete'},desc:'Hoplitas resistentes e os deuses do Olimpo.',majors:['zeus','poseidon','hades','atena'],minors:{2:['hermes','ares'],3:['apolo','dioniso'],4:['hefesto','artemis']}},
 egito:{n:'Egípcios',ic:'𓂀',fav:'temple',favTxt:'Templos geram favor sozinhos',st:{wall:'#e3c88a',wall2:'#c9a865',roof:'#3b6fb6',trim:'#d4a72c'},un:{vil:'Trabalhador',scout:'Batedor',inf:'Lanceiro',arc:'Arqueiro do Nilo',cav:'Cameleiro',hero:'Faraó Guerreiro',siege:'Aríete'},desc:'Economia forte e monumentos sob o sol.',majors:['ra','isis','set','osiris'],minors:{2:['bast','anubis'],3:['sekhmet','hator'],4:['horus','thot']}},
 nord:{n:'Nórdicos',ic:'ᛟ',fav:'combat',favTxt:'Favor vem do combate',st:{wall:'#8a5a32',wall2:'#6e4526',roof:'#4a3a2a',trim:'#c9a24a'},un:{vil:'Coletor',scout:'Batedor',inf:'Huscarl',arc:'Lançador de Machados',cav:'Jarl',hero:'Hersir',siege:'Aríete'},desc:'Guerreiros brutais que ganham favor lutando.',majors:['odin','thor','loki','freya'],minors:{2:['heimdall','forseti'],3:['skadi','njord'],4:['tyr','hel']}},
 azt:{n:'Astecas',ic:'☀',fav:'sacrifice',favTxt:'Favor das orações e dos inimigos abatidos',st:{wall:'#b9a48a',wall2:'#9a8569',roof:'#2f9e6a',trim:'#e0b33a'},un:{vil:'Macehual',scout:'Batedor',inf:'Guerreiro Jaguar',arc:'Atirador de Atlatl',cav:'Guerreiro Águia',hero:'Cavaleiro do Sol',siege:'Aríete'},desc:'Guerreiros velozes e deuses do sol e da noite.',majors:['huitzi','quetzal','tezca','tlaloc'],minors:{2:['xochi','chalchi'],3:['mictlan','xipe'],4:['tonatiuh','coyol']}}};
const A=(n,lv,o)=>Object.assign({n,lv},o);
const GODS={
 /* gregos maiores */
 zeus:{n:'Zeus',ic:'⚡',major:1,power:'bolt',pn:'Relâmpago de Zeus',pas:{infAtk:1.15},pt:'Infantaria +15% de ataque',creatures:['ciclope','pegaso','grifo'],abil:[A('Fúria Divina',1,{pas:{infAtk:1.1},d:'Infantaria +10% de ataque'}),A('Raio Menor',2,{act:'bolt',cd:90,d:'Raio menor a cada 90 s'}),A('Égide',3,{pas:{bldHp:1.3},d:'Construções +30% de vida'}),A('Tempestade do Olimpo',4,{act:'storm',cd:150,d:'Tempestade de raios a cada 150 s'}),A('Rei dos Deuses',5,{pas:{favor:1.3,mythAtk:1.2},d:'+30% de favor e míticos +20% de ataque'})]},
 poseidon:{n:'Poseidon',ic:'🔱',major:1,power:'quake',pn:'Terremoto de Poseidon',pas:{cavAtk:1.15},pt:'Cavalaria +15% de ataque',creatures:['hipocampo','escila','tritao'],abil:[A('Cavalos do Mar',1,{pas:{spd:1.06},d:'Unidades 6% mais rápidas'}),A('Onda Gigante',2,{act:'wind',cd:100,d:'Onda que empurra inimigos a cada 100 s'}),A('Senhor das Águas',3,{pas:{food:1.15},d:'Comida +15%'}),A('Maremoto',4,{act:'quake',cd:160,d:'Terremoto a cada 160 s'}),A('Tridente',5,{pas:{mythHp:1.25,cavAtk:1.15},d:'Míticos +25% de vida, cavalaria +15% de ataque'})]},
 hades:{n:'Hades',ic:'💀',major:1,power:'summon',sum:'esqueletinho',pn:'Exército dos Mortos',pas:{arcAtk:1.15},pt:'Arqueiros +15% de ataque',creatures:['cerbero','sombra','medusa'],abil:[A('Riqueza do Submundo',1,{pas:{gold:1.15},d:'Ouro +15%'}),A('Toque da Morte',2,{act:'curse',cd:90,d:'Maldição em área a cada 90 s'}),A('Almas Errantes',3,{pas:{regen:1},d:'Soldados se curam devagar'}),A('Portões do Hades',4,{act:'summon',cd:180,d:'Invoca mortos-vivos a cada 180 s'}),A('Senhor dos Mortos',5,{pas:{bldHp:1.2,humHp:1.15},d:'Construções +20% e soldados +15% de vida'})]},
 atena:{n:'Atena',ic:'🦉',major:1,power:'heal',pn:'Restauração de Atena',pas:{infArm:2},pt:'Infantaria +2 de armadura',creatures:['minotauro','leao','pegaso'],abil:[A('Sabedoria',1,{pas:{gather:1.08},d:'Coleta 8% mais rápida'}),A('Escudo de Atena',2,{act:'armor',cd:90,d:'Armadura extra em área a cada 90 s'}),A('Estrategista',3,{pas:{humHp:1.1},d:'Soldados +10% de vida'}),A('Restauração',4,{act:'heal',cd:120,d:'Cura em área a cada 120 s'}),A('Nike, a Vitória',5,{pas:{infAtk:1.2,arcAtk:1.15},d:'Infantaria +20% e arqueiros +15% de ataque'})]},
 /* gregos menores */
 hermes:{n:'Hermes',ic:'🪽',myth:'centauro',power:'bounty',pn:'Dádiva de Hermes',pas:{spd:1.1},pt:'Unidades 10% mais rápidas'},
 ares:{n:'Ares',ic:'🗡',myth:'ciclope',power:'armor',pn:'Sangue de Ares',pas:{infAtk:1.1},pt:'Infantaria +10% de ataque'},
 apolo:{n:'Apolo',ic:'☀',myth:'manticora',power:'storm',pn:'Flechas de Apolo',pas:{arcRng:1.5},pt:'Arqueiros +1,5 de alcance'},
 dioniso:{n:'Dioniso',ic:'🍇',myth:'hidra',power:'banquet',pn:'Banquete de Dioniso',pas:{mythHp:1.15},pt:'Míticos +15% de vida'},
 hefesto:{n:'Hefesto',ic:'🔨',myth:'colosso',power:'meteor',pn:'Fogo da Forja',pas:{bldHp:1.2,infArm:1},pt:'Construções +20% de vida e infantaria +1 de armadura'},
 artemis:{n:'Ártemis',ic:'🏹',myth:'quimera',power:'freeze',pn:'Luar de Ártemis',pas:{arcAtk:1.2},pt:'Arqueiros +20% de ataque'},
 /* egípcios maiores */
 ra:{n:'Rá',ic:'☀',major:1,power:'meteor',pn:'Chuva de Fogo de Rá',pas:{gather:1.1},pt:'Coleta 10% mais rápida',creatures:['fenix','esfinge','escaravelho'],abil:[A('Sol Nascente',1,{pas:{food:1.1},d:'Comida +10%'}),A('Raio Solar',2,{act:'bolt',cd:100,d:'Raio de sol a cada 100 s'}),A('Olho de Rá',3,{pas:{arcRng:1},d:'Arqueiros +1 de alcance'}),A('Fogo do Céu',4,{act:'meteor',cd:170,d:'Chuva de fogo a cada 170 s'}),A('Disco Solar',5,{pas:{mythAtk:1.2,favor:1.2},d:'Míticos +20% de ataque e +20% de favor'})]},
 isis:{n:'Ísis',ic:'🪶',major:1,power:'heal',pn:'Bênção de Ísis',pas:{humHp:1.1},pt:'Soldados +10% de vida',creatures:['esfinge','wadjet','petsuchos'],abil:[A('Magia de Ísis',1,{pas:{favor:1.15},d:'+15% de favor'}),A('Cura',2,{act:'heal',cd:90,d:'Cura em área a cada 90 s'}),A('Proteção',3,{pas:{infArm:1},d:'Infantaria +1 de armadura'}),A('Cheia do Nilo',4,{act:'prosper',cd:150,d:'Ouro em dobro a cada 150 s'}),A('Mãe Divina',5,{pas:{mythHp:1.2,gather:1.1},d:'Míticos +20% de vida e coleta +10%'})]},
 set:{n:'Set',ic:'🐺',major:1,power:'summon',sum:'serpente',pn:'Bestas de Set',pas:{mythAtk:1.15},pt:'Míticos +15% de ataque',creatures:['animalset','escorpiao','anubita'],abil:[A('Caos',1,{pas:{cavAtk:1.1},d:'Cavalaria +10% de ataque'}),A('Tempestade de Areia',2,{act:'curse',cd:100,d:'Inimigos enfraquecidos a cada 100 s'}),A('Senhor do Deserto',3,{pas:{spd:1.06},d:'Unidades 6% mais rápidas'}),A('Praga',4,{act:'summon',cd:170,d:'Invoca serpentes a cada 170 s'}),A('Fúria de Set',5,{pas:{mythAtk:1.2,infAtk:1.1},d:'Míticos +20% e infantaria +10% de ataque'})]},
 osiris:{n:'Osíris',ic:'🌾',major:1,power:'summon',sum:'esqueletinho',pn:'Múmias de Osíris',pas:{bldHp:1.15},pt:'Construções +15% de vida',creatures:['mumia','anubita','fenix'],abil:[A('Colheita',1,{pas:{food:1.12},d:'Comida +12%'}),A('Juízo',2,{act:'bolt',cd:100,d:'Raio de julgamento a cada 100 s'}),A('Vida Eterna',3,{pas:{regen:1},d:'Soldados se curam devagar'}),A('Exército Eterno',4,{act:'summon',cd:180,d:'Invoca guerreiros a cada 180 s'}),A('Rei do Além',5,{pas:{humHp:1.15,mythHp:1.15},d:'Soldados e míticos +15% de vida'})]},
 /* egípcios menores */
 bast:{n:'Bastet',ic:'🐈',myth:'esfinge',power:'banquet',pn:'Banquete de Bastet',pas:{food:1.15},pt:'Comida +15%'},
 anubis:{n:'Anúbis',ic:'🐺',myth:'anubita',power:'summon',sum:'serpente',pn:'Praga de Serpentes',pas:{mythAtk:1.1},pt:'Míticos +10% de ataque'},
 sekhmet:{n:'Sekhmet',ic:'🦁',myth:'escorpiao',power:'quake',pn:'Fúria de Sekhmet',pas:{bldHp:1.2},pt:'Construções +20% de vida'},
 hator:{n:'Hator',ic:'🐄',myth:'petsuchos',power:'heal',pn:'Bênção de Hator',pas:{humHp:1.1},pt:'Soldados +10% de vida'},
 horus:{n:'Hórus',ic:'🦅',myth:'vingador',power:'bolt',pn:'Olho de Hórus',pas:{infAtk:1.1},pt:'Infantaria +10% de ataque'},
 thot:{n:'Thot',ic:'📜',myth:'fenix',power:'prosper',pn:'Sabedoria de Thot',pas:{favor:1.2},pt:'+20% de favor'},
 /* nórdicos maiores */
 odin:{n:'Odin',ic:'👁',major:1,power:'summon',sum:'einherjar',pn:'Einherjar de Odin',pas:{regen:1},pt:'Soldados se curam devagar',creatures:['lobo','corvo','valquiria'],abil:[A('Corvos de Odin',1,{pas:{spd:1.05},d:'Unidades 5% mais rápidas'}),A('Lança Gungnir',2,{act:'bolt',cd:100,d:'Lança divina a cada 100 s'}),A('Sabedoria do Poço',3,{pas:{favor:1.15},d:'+15% de favor'}),A('Valhalla',4,{act:'summon',cd:180,d:'Invoca einherjar a cada 180 s'}),A('Pai de Todos',5,{pas:{infAtk:1.15,humHp:1.1},d:'Infantaria +15% de ataque e soldados +10% de vida'})]},
 thor:{n:'Thor',ic:'🔨',major:1,power:'quake',pn:'Martelo de Thor',pas:{infAtk:1.12},pt:'Infantaria +12% de ataque',creatures:['troll','gmontanha','bode'],abil:[A('Força de Thor',1,{pas:{infArm:1},d:'Infantaria +1 de armadura'}),A('Trovão',2,{act:'bolt',cd:90,d:'Trovão a cada 90 s'}),A('Forja dos Anões',3,{pas:{gold:1.15},d:'Ouro +15%'}),A('Mjölnir',4,{act:'storm',cd:160,d:'Tempestade de raios a cada 160 s'}),A('Deus do Trovão',5,{pas:{infAtk:1.15,mythAtk:1.15},d:'Infantaria e míticos +15% de ataque'})]},
 loki:{n:'Loki',ic:'🐍',major:1,power:'curse',pn:'Truque de Loki',pas:{spd:1.08},pt:'Unidades 8% mais rápidas',creatures:['gfogo','nidhogg','lobo'],abil:[A('Astúcia',1,{pas:{cavAtk:1.1},d:'Cavalaria +10% de ataque'}),A('Ilusão',2,{act:'curse',cd:90,d:'Maldição a cada 90 s'}),A('Fogo Selvagem',3,{pas:{mythAtk:1.1},d:'Míticos +10% de ataque'}),A('Ragnarök',4,{act:'meteor',cd:170,d:'Chuva de fogo a cada 170 s'}),A('Pai dos Monstros',5,{pas:{mythHp:1.25},d:'Míticos +25% de vida'})]},
 freya:{n:'Freya',ic:'🌸',major:1,power:'prosper',pn:'Ouro de Freya',pas:{favor:1.2},pt:'+20% de favor',creatures:['valquiria','gato','javali'],abil:[A('Fertilidade',1,{pas:{food:1.12},d:'Comida +12%'}),A('Lágrimas de Ouro',2,{act:'bounty',cd:120,d:'+150 de ouro a cada 120 s'}),A('Escolhidas',3,{pas:{mythHp:1.1},d:'Míticos +10% de vida'}),A('Bênção de Freya',4,{act:'heal',cd:120,d:'Cura em área a cada 120 s'}),A('Senhora de Fólkvangr',5,{pas:{humHp:1.15,gather:1.1},d:'Soldados +15% de vida e coleta +10%'})]},
 /* nórdicos menores */
 heimdall:{n:'Heimdall',ic:'📯',myth:'einheri',power:'armor',pn:'Vigília de Heimdall',pas:{bldHp:1.2},pt:'Construções +20% de vida'},
 forseti:{n:'Forseti',ic:'⚖',myth:'troll',power:'heal',pn:'Justiça de Forseti',pas:{regen:1},pt:'Soldados se curam devagar'},
 skadi:{n:'Skadi',ic:'❄',myth:'ggelo',power:'freeze',pn:'Inverno de Skadi',pas:{arcAtk:1.2},pt:'Arqueiros +20% de ataque'},
 njord:{n:'Njord',ic:'🌊',myth:'gmontanha',power:'wind',pn:'Vento de Njord',pas:{gather:1.1},pt:'Coleta 10% mais rápida'},
 tyr:{n:'Tyr',ic:'🛡',myth:'lobo',power:'curse',pn:'Sacrifício de Tyr',pas:{infAtk:1.1},pt:'Infantaria +10% de ataque'},
 hel:{n:'Hel',ic:'💀',myth:'gfogo',power:'summon',sum:'esqueletinho',pn:'Exército de Hel',pas:{mythHp:1.15},pt:'Míticos +15% de vida'},
 /* astecas maiores */
 huitzi:{n:'Huitzilopochtli',ic:'☀',major:1,power:'armor',pn:'Escudo do Sol',pas:{infAtk:1.12},pt:'Infantaria +12% de ataque',creatures:['aguia','gserpente','xiuhcoatl'],abil:[A('Guerra Florida',1,{pas:{favor:1.15},d:'+15% de favor'}),A('Sol Guerreiro',2,{act:'armor',cd:90,d:'Bênção de guerra a cada 90 s'}),A('Coragem',3,{pas:{humHp:1.1},d:'Soldados +10% de vida'}),A('Fogo Solar',4,{act:'meteor',cd:170,d:'Chuva de fogo a cada 170 s'}),A('Colibri do Sul',5,{pas:{infAtk:1.15,spd:1.06},d:'Infantaria +15% de ataque e unidades mais rápidas'})]},
 quetzal:{n:'Quetzalcóatl',ic:'🐉',major:1,power:'wind',pn:'Vento Divino',pas:{gather:1.08},pt:'Coleta 8% mais rápida',creatures:['serpenteE','aguia','borboleta'],abil:[A('Sabedoria',1,{pas:{food:1.1},d:'Comida +10%'}),A('Sopro',2,{act:'wind',cd:90,d:'Vento divino a cada 90 s'}),A('Serpente Emplumada',3,{pas:{mythAtk:1.1},d:'Míticos +10% de ataque'}),A('Estrela da Manhã',4,{act:'bolt',cd:120,d:'Raio de Vênus a cada 120 s'}),A('O Criador',5,{pas:{gather:1.12,favor:1.15},d:'Coleta +12% e +15% de favor'})]},
 tezca:{n:'Tezcatlipoca',ic:'🪞',major:1,power:'curse',pn:'Espelho Fumegante',pas:{cavAtk:1.2},pt:'Cavalaria +20% de ataque',creatures:['jaguar','espectro','cipactli'],abil:[A('Noite Eterna',1,{pas:{spd:1.05},d:'Unidades 5% mais rápidas'}),A('Espelho Escuro',2,{act:'curse',cd:90,d:'Maldição a cada 90 s'}),A('Jaguar',3,{pas:{mythAtk:1.15},d:'Míticos +15% de ataque'}),A('Fumaça Negra',4,{act:'freeze',cd:160,d:'Paralisa inimigos a cada 160 s'}),A('Senhor da Noite',5,{pas:{mythHp:1.2,cavAtk:1.1},d:'Míticos +20% de vida, cavalaria +10% de ataque'})]},
 tlaloc:{n:'Tláloc',ic:'🌧',major:1,power:'rain',pn:'Chuva de Tláloc',pas:{food:1.15},pt:'Comida +15%',creatures:['ahuizotl','cipactli','ra'],abil:[A('Chuva Mansa',1,{pas:{gather:1.06},d:'Coleta 6% mais rápida'}),A('Relâmpago',2,{act:'bolt',cd:100,d:'Relâmpago a cada 100 s'}),A('Rios Sagrados',3,{pas:{regen:1},d:'Soldados se curam devagar'}),A('Tempestade',4,{act:'storm',cd:160,d:'Tempestade a cada 160 s'}),A('Tlalocan',5,{pas:{humHp:1.12,food:1.15},d:'Soldados +12% de vida e comida +15%'})]},
 /* astecas menores */
 xochi:{n:'Xochiquetzal',ic:'🌺',myth:'borboleta',power:'heal',pn:'Flores de Xochiquetzal',pas:{favor:1.15},pt:'+15% de favor'},
 chalchi:{n:'Chalchiuhtlicue',ic:'💧',myth:'serpjade',power:'rain',pn:'Águas Sagradas',pas:{food:1.12},pt:'Comida +12%'},
 mictlan:{n:'Mictlantecuhtli',ic:'💀',myth:'esqueleto',power:'summon',sum:'esqueletinho',pn:'Exército de Mictlán',pas:{mythHp:1.15},pt:'Míticos +15% de vida'},
 xipe:{n:'Xipe Totec',ic:'🌽',myth:'colossoP',power:'prosper',pn:'Renovação',pas:{gather:1.08},pt:'Coleta 8% mais rápida'},
 tonatiuh:{n:'Tonatiuh',ic:'🌞',myth:'fenixsolar',power:'meteor',pn:'Quinto Sol',pas:{infAtk:1.1},pt:'Infantaria +10% de ataque'},
 coyol:{n:'Coyolxauhqui',ic:'🌙',myth:'tzitzimitl',power:'curse',pn:'Lua Partida',pas:{mythAtk:1.15},pt:'Míticos +15% de ataque'}};
Object.keys(CIVS).forEach(c=>{CIVS[c].majors.forEach(g=>GODS[g].civ=c)});
const WOR=[0,40,100,200,350];
const POWERS={bolt:{ic:'⚡',d:'Um raio divino atinge o alvo com dano massivo.'},meteor:{ic:'☄',d:'Bolas de fogo caem do céu numa área.'},heal:{ic:'✚',d:'Chuva de cura regenera suas unidades na área.'},bounty:{ic:'💰',d:'Ganhe ouro na hora.'},banquet:{ic:'🍖',d:'Ganhe comida na hora.'},storm:{ic:'🌩',d:'Vários raios atingem inimigos numa área.'},prosper:{ic:'✨',d:'Coleta de ouro em dobro por um tempo.'},summon:{ic:'👻',d:'Invoca guerreiros temporários no local.'},quake:{ic:'🌋',d:'Terremoto que destrói construções inimigas.'},freeze:{ic:'❄',d:'Congela os inimigos da área.'},armor:{ic:'🛡',d:'Suas unidades na área ganham armadura e ataque.'},wind:{ic:'🌪',d:'Vento que empurra e fere os inimigos.'},rain:{ic:'🌧',d:'Comida em dobro e cura as unidades.'},curse:{ic:'🪞',d:'Inimigos na área perdem metade do ataque.'}};
const TARGETED=['bolt','meteor','heal','storm','summon','quake','freeze','armor','wind','curse'];
/* unidades */
const UT={
 vil:{cls:'vil',hp:75,atk:3,rng:0,rate:1.5,spd:1.5,arm:0,cost:{f:50},time:10,pop:1,sight:6,r:.3,ic:'👷'},
 scout:{cls:'cav',hp:160,atk:4,rng:0,rate:1.5,spd:2.9,arm:1,cost:{f:60,g:20},time:12,pop:1,sight:11,r:.38,ic:'🐎'},
 inf:{cls:'inf',hp:140,atk:10,rng:0,rate:1.3,spd:1.45,arm:2,cost:{f:50,g:40},time:12,pop:1,sight:7,r:.33,ic:'🛡'},
 arc:{cls:'arc',hp:80,atk:7,rng:6,rate:1.8,spd:1.45,arm:0,cost:{w:50,g:40},time:12,pop:1,sight:8,r:.3,ic:'🏹'},
 cav:{cls:'cav',hp:170,atk:9,rng:0,rate:1.4,spd:2.4,arm:1,cost:{f:60,g:45,i:20},time:14,pop:2,sight:8,r:.4,ic:'🐴',age:2},
 hero:{cls:'hero',hp:300,atk:16,rng:0,rate:1.3,spd:1.7,arm:3,cost:{f:150,g:150},time:20,pop:2,sight:9,r:.38,ic:'🦸',age:2},
 siege:{cls:'siege',hp:320,atk:30,rng:0,rate:2.5,spd:1.1,arm:5,cost:{w:200,g:80,i:40},time:22,pop:3,sight:5,r:.55,ic:'🪵',age:3},
 deer:{cls:'animal',hp:40,atk:0,rng:0,rate:2,spd:2,arm:0,sight:5,r:.3,ic:'🦌'},
 serpente:{cls:'myth',n:'Serpente',hp:90,atk:9,rng:0,rate:1.2,spd:1.8,arm:1,sight:6,r:.3,arch:'snake',col:'#5c8a2a',pop:0,ic:'🐍'},
 einherjar:{cls:'inf',n:'Einherjar',hp:200,atk:14,rng:0,rate:1.3,spd:1.6,arm:3,sight:7,r:.33,ghost:1,pop:0,ic:'👻'},
 esqueletinho:{cls:'inf',n:'Guerreiro Morto-Vivo',hp:110,atk:11,rng:0,rate:1.3,spd:1.5,arm:1,sight:7,r:.32,skel:1,pop:0,ic:'💀'}};
/* criaturas míticas: [nome, arquétipo, cor, vida, ataque, alcance, velocidade, armadura, especial, extras] */
const MYTH={
 ciclope:['Ciclope','giant','#9a8a6a',520,26,0,1.4,3,'knock',{head:'cyclops',wep:'club',sc:1.3,ic:'👁'}],
 pegaso:['Pégaso','quad','#f8f9fa',280,15,0,2.9,1,'',{head:'horse',wings:1,ic:'🦄'}],
 grifo:['Grifo','quad','#c9a24a',360,20,0,2.4,2,'',{head:'bird',wings:1,ic:'🦅'}],
 hipocampo:['Hipocampo','quad','#4dabf7',380,20,0,2.2,2,'knock',{head:'horse',tail:'fish',ic:'🐴'}],
 escila:['Cila','serpent','#2b8a8a',600,20,0,1.3,3,'multi',{heads:4,ic:'🐙'}],
 tritao:['Tritão','giant','#3b8fd6',430,22,0,1.6,3,'',{head:'triton',wep:'trident',ic:'🔱'}],
 cerbero:['Cérbero','quad','#3a2a2a',500,26,0,1.9,3,'multi',{head:'cerberus',ic:'🐕'}],
 sombra:['Sombra','giant','#2b2b3a',300,24,0,2.1,1,'crit',{head:'shadow',wep:'blade',ghost:1,ic:'👤'}],
 medusa:['Medusa','giant','#5a8a4a',310,18,6,1.3,1,'petrify',{head:'medusa',wep:'bow',sc:.9,ic:'🐍'}],
 minotauro:['Minotauro','giant','#7a4a2a',430,26,0,1.55,3,'knock',{head:'bull',wep:'axe',ic:'🐂'}],
 leao:['Leão de Nemeia','quad','#d9a441',470,24,0,1.8,5,'',{head:'lion',ic:'🦁'}],
 centauro:['Centauro','centaur','#a0703c',300,17,6.5,2.3,1,'',{ic:'🏹'}],
 manticora:['Mantícora','quad','#c07a2c',400,16,5.5,1.6,2,'spread',{head:'lion',tail:'spike',ic:'🦂'}],
 hidra:['Hidra','serpent','#3d8b3d',620,22,0,1.3,3,'multi',{heads:3,ic:'🐉'}],
 colosso:['Colosso de Bronze','giant','#b08a4a',820,30,0,1.1,6,'area',{head:'stone',wep:'sword',sc:1.6,ic:'🗿'}],
 quimera:['Quimera','quad','#a0522d',460,20,4,1.6,3,'spread',{head:'chimera',tail:'snake',ic:'🔥'}],
 fenix:['Fênix','bird','#ff6b2b',330,18,5,2.3,1,'spread',{ic:'🔥'}],
 esfinge:['Esfinge','quad','#d9b45a',460,22,0,1.5,4,'area',{head:'human',ic:'🦁'}],
 escaravelho:['Escaravelho Sagrado','quad','#2f6a5a',580,22,0,1.2,6,'area',{head:'beetle',ic:'🪲'}],
 wadjet:['Wadjet','serpent','#2f9e44',330,18,5,1.6,2,'poison',{heads:1,ic:'🐍'}],
 petsuchos:['Petsuchos','quad','#4a7a3a',340,22,7,1.2,2,'beam',{head:'croc',ic:'🐊'}],
 animalset:['Animal de Set','quad','#8a3a2a',380,22,0,2.3,2,'',{head:'dog',ic:'🐕'}],
 escorpiao:['Homem-Escorpião','scorp','#8a5a2a',520,28,0,1.4,4,'poison',{ic:'🦂'}],
 anubita:['Anúbite','giant','#2a2a2a',260,24,0,2.4,1,'',{head:'jackal',wep:'blade',sc:.8,ic:'🐺'}],
 mumia:['Múmia','giant','#e9e0c8',420,20,0,1.2,2,'poison',{head:'mummy',wep:'none',ic:'🧟'}],
 vingador:['Vingador de Hórus','giant','#3b6fb6',540,30,0,1.6,4,'area',{head:'falcon',wep:'blade',sc:1.2,ic:'🦅'}],
 lobo:['Lobo de Fenrir','quad','#6c757d',300,22,0,2.6,1,'crit',{head:'wolf',ic:'🐺'}],
 corvo:['Corvo de Odin','bird','#222222',220,12,0,3,0,'',{ic:'🐦‍⬛'}],
 valquiria:['Valquíria','centaur','#f1f3f5',320,16,0,2.6,2,'healaura',{rider:1,wings:1,ic:'🪽'}],
 troll:['Troll','giant','#5a7a3a',390,18,5,1.5,2,'',{head:'troll',wep:'rock',ic:'🧌'}],
 gmontanha:['Gigante da Montanha','giant','#868e96',780,28,0,1.15,6,'area',{head:'troll',wep:'club',sc:1.5,ic:'⛰'}],
 bode:['Bode de Thor','quad','#adb5bd',340,20,0,2.2,2,'knock',{head:'goat',ic:'🐐'}],
 gfogo:['Gigante de Fogo','giant','#c0392b',640,30,0,1.3,4,'area',{head:'fire',wep:'sword',sc:1.4,ic:'🔥'}],
 nidhogg:['Níðhöggr','serpent','#2b5a2b',660,26,0,1.2,4,'area',{heads:1,ic:'🐉'}],
 gato:['Gato de Freya','quad','#ced4da',300,20,0,2.5,1,'crit',{head:'cat',ic:'🐈'}],
 javali:['Gullinbursti','quad','#d4a72c',470,22,0,2,3,'knock',{head:'boar',ic:'🐗'}],
 einheri:['Einheri','giant','#a5d8ff',330,20,0,1.7,3,'',{head:'ghost',wep:'axe',sc:.9,ghost:1,ic:'👻'}],
 ggelo:['Gigante de Gelo','giant','#74c0fc',600,26,0,1.3,4,'freeze',{head:'ice',wep:'club',sc:1.4,ic:'🧊'}],
 aguia:['Águia Solar','bird','#d4a72c',300,20,0,2.6,1,'',{ic:'🦅'}],
 gserpente:['Guerreiro Serpente','giant','#2f9e6a',430,24,0,1.6,3,'',{head:'serpentw',wep:'blade',ic:'🐍'}],
 xiuhcoatl:['Xiuhcóatl','serpent','#ff6b2b',370,20,5,1.6,2,'spread',{heads:1,feathers:1,ic:'🔥'}],
 serpenteE:['Serpente Emplumada','serpent','#2f9e44',340,19,5.5,1.9,2,'',{heads:1,feathers:1,ic:'🐉'}],
 borboleta:['Borboleta de Obsidiana','bird','#e64980',260,14,4,2.2,1,'healaura',{ic:'🦋'}],
 ahuizotl:['Ahuízotl','quad','#1c7ed6',370,24,0,2,2,'knock',{head:'dog',ic:'🐕'}],
 jaguar:['Jaguar Sombrio','quad','#3b2a4a',430,30,0,2.2,3,'crit',{head:'jaguar',ic:'🐆'}],
 espectro:['Espectro do Espelho','giant','#3b2a4a',320,24,0,2,1,'crit',{head:'shadow',wep:'blade',ghost:1,ic:'👤'}],
 cipactli:['Cipactli','quad','#2f5a3a',580,24,0,1.3,4,'area',{head:'croc',ic:'🐊'}],
 ra:['Rã de Tláloc','quad','#5c940d',300,18,4,1.6,1,'poison',{head:'frog',ic:'🐸'}],
 serpjade:['Serpente de Jade','serpent','#20c997',400,20,4,1.6,2,'',{heads:1,ic:'🐍'}],
 esqueleto:['Esqueleto Gigante','giant','#e9e4d4',580,28,0,1.3,4,'area',{head:'skull',wep:'club',sc:1.3,ic:'💀'}],
 colossoP:['Colosso de Pedra','giant','#a0522d',760,28,0,1.1,6,'area',{head:'stone',wep:'club',sc:1.5,ic:'🗿'}],
 fenixsolar:['Fênix Solar','bird','#ffd43b',380,22,5,2.2,2,'spread',{ic:'🌞'}],
 tzitzimitl:['Tzitzimitl','giant','#4c1d95',620,30,0,1.3,4,'area',{head:'skull',wep:'blade',sc:1.4,ic:'💫'}]};
for(const k in MYTH){const[n,arch,col,hp,atk,rng,spd,arm,sp,ex]=MYTH[k];const pop=hp<300?2:hp<450?3:hp<600?4:5;
 UT[k]=Object.assign({cls:'myth',n,arch,col,hp,atk,rng,rate:rng?1.8:1.5,spd,arm,sp,pop,time:14+pop*3,sight:rng?9:8,r:.42+(pop-2)*.08,fly:arch==='bird',
  cost:{f:Math.round((hp*.22+atk*2.5)/10)*10,g:Math.round((hp*.18+atk*3+rng*12)/10)*10,fav:Math.round(hp/32+atk/3)}},ex)}
const BT={
 tc:{n:'Centro da Cidade',s:3,hp:2600,cost:{},time:0,pop:10,sight:10,atk:8,rng:7.5,rate:2,drop:1,trains:['vil'],ic:'🏰',d:'Cria aldeões, avança de era e recebe recursos.'},
 house:{n:'Casa',s:2,hp:600,cost:{w:60},time:14,pop:10,sight:4,ic:'🏠',d:'+10 de população (máximo 50).'},
 store:{n:'Armazém',s:2,hp:600,cost:{w:80},time:14,sight:5,drop:1,ic:'📦',d:'Ponto de entrega de madeira, ouro, pedra e comida.'},
 farm:{n:'Fazenda',s:3,hp:300,cost:{w:70},time:10,sight:3,farm:1,ic:'🌾',d:'Fonte de comida infinita para 1 aldeão.'},
 barracks:{n:'Quartel',s:3,hp:1400,cost:{w:150},time:28,sight:6,trains:['inf','arc','cav','hero'],ic:'⚔',d:'Treina infantaria, arqueiros, cavalaria e heróis.'},
 temple:{n:'Templo',s:3,hp:1600,cost:{w:150,p:100},time:34,sight:6,trains:['myth'],ic:'⛩',d:'Gera favor e treina criaturas míticas.',age:2},
 armory:{n:'Arsenal',s:2,hp:900,cost:{w:150,g:50},time:24,sight:5,techs:1,ic:'🔨',d:'Pesquisa armas, armaduras e ferramentas.',age:2},
 tower:{n:'Torre de Guarda',s:2,hp:1000,cost:{w:100,p:80},time:28,sight:9,atk:10,rng:7.5,rate:2,ic:'🗼',d:'Atira flechas em inimigos próximos.',age:2},
 fortress:{n:'Fortaleza',s:4,hp:3400,cost:{w:300,p:500},time:60,sight:10,atk:14,rng:8.5,rate:1.5,trains:['siege','hero'],ic:'🏯',d:'Defesa poderosa. Treina aríetes e heróis.',age:3},
 wonder:{n:'Maravilha',s:5,hp:6000,cost:{f:1000,w:1000,g:1000,p:1000},time:240,sight:10,ic:'🏛',d:'Se ficar de pé por 3 minutos depois de pronta, você vence o jogo.',age:4}};
/* ===== deuses menores ligados ao deus maior (família, aliados e filhos) ===== */
Object.assign(GODS,{
 hera:{n:'Hera',ic:'👑',myth:'leao',power:'armor',pn:'Égide de Hera',pas:{bldHp:1.2},pt:'Construções +20% de vida'},
 afrodite:{n:'Afrodite',ic:'🌹',myth:'hipocampo',power:'heal',pn:'Graça de Afrodite',pas:{favor:1.15},pt:'+15% de favor'},
 persefone:{n:'Perséfone',ic:'🌸',myth:'sombra',power:'rain',pn:'Primavera de Perséfone',pas:{food:1.12},pt:'Comida +12%'},
 nike:{n:'Nike',ic:'🏅',myth:'grifo',power:'wind',pn:'Asas de Nike',pas:{infAtk:1.1},pt:'Infantaria +10% de ataque'},
 ptah:{n:'Ptah',ic:'🏺',myth:'escaravelho',power:'prosper',pn:'Obra de Ptah',pas:{gather:1.08},pt:'Coleta +8%'},
 sobek:{n:'Sobek',ic:'🐊',myth:'petsuchos',power:'curse',pn:'Mandíbula de Sobek',pas:{mythHp:1.15},pt:'Míticos +15% de vida'},
 neftis:{n:'Néftis',ic:'🕯',myth:'mumia',power:'summon',pn:'Lamento de Néftis',pas:{regen:1},pt:'Soldados se curam fora de combate'},
 frigg:{n:'Frigg',ic:'🧶',myth:'valquiria',power:'heal',pn:'Manto de Frigg',pas:{humHp:1.1},pt:'Soldados +10% de vida'},
 sif:{n:'Sif',ic:'🌾',myth:'bode',power:'banquet',pn:'Colheita de Sif',pas:{food:1.15},pt:'Comida +15%'},
 baldr:{n:'Baldr',ic:'🌞',myth:'corvo',power:'armor',pn:'Luz de Baldr',pas:{infArm:1},pt:'Infantaria +1 de armadura'},
 bragi:{n:'Bragi',ic:'🎶',myth:'gato',power:'wind',pn:'Canção de Bragi',pas:{spd:1.08},pt:'Unidades 8% mais rápidas'},
 freyr:{n:'Freyr',ic:'🐗',myth:'javali',power:'rain',pn:'Fartura de Freyr',pas:{gather:1.1},pt:'Coleta +10%'},
 coatlicue:{n:'Coatlicue',ic:'🐍',myth:'gserpente',power:'quake',pn:'Ira de Coatlicue',pas:{mythAtk:1.12},pt:'Míticos +12% de ataque'},
 mixcoatl:{n:'Mixcóatl',ic:'🏹',myth:'jaguar',power:'storm',pn:'Caçada de Mixcóatl',pas:{arcAtk:1.15},pt:'Arqueiros +15% de ataque'},
 xolotl:{n:'Xólotl',ic:'🐕',myth:'ahuizotl',power:'summon',pn:'Guia de Xólotl',pas:{spd:1.08},pt:'Unidades 8% mais rápidas'},
 itzpapalotl:{n:'Itzpapálotl',ic:'🦋',myth:'espectro',power:'curse',pn:'Garras de Obsidiana',pas:{cavAtk:1.12},pt:'Cavalaria +12% de ataque'}});
const MINORS={
 zeus:{2:['hermes','ares'],3:['apolo','dioniso'],4:['hefesto','hera']},
 poseidon:{2:['ares','hermes'],3:['dioniso','afrodite'],4:['hefesto','artemis']},
 hades:{2:['persefone','ares'],3:['apolo','afrodite'],4:['artemis','hefesto']},
 atena:{2:['nike','hermes'],3:['apolo','hefesto'],4:['artemis','hera']},
 ra:{2:['bast','ptah'],3:['sekhmet','sobek'],4:['horus','thot']},
 isis:{2:['bast','ptah'],3:['hator','neftis'],4:['horus','thot']},
 set:{2:['anubis','ptah'],3:['sekhmet','sobek'],4:['neftis','thot']},
 osiris:{2:['anubis','bast'],3:['hator','sobek'],4:['horus','thot']},
 odin:{2:['heimdall','frigg'],3:['njord','skadi'],4:['baldr','tyr']},
 thor:{2:['forseti','sif'],3:['skadi','bragi'],4:['tyr','baldr']},
 loki:{2:['heimdall','forseti'],3:['skadi','bragi'],4:['hel','tyr']},
 freya:{2:['frigg','heimdall'],3:['njord','bragi'],4:['baldr','freyr']},
 huitzi:{2:['coatlicue','coyol'],3:['tonatiuh','mixcoatl'],4:['xipe','mictlan']},
 quetzal:{2:['xolotl','xochi'],3:['tonatiuh','chalchi'],4:['mictlan','itzpapalotl']},
 tezca:{2:['xochi','mixcoatl'],3:['mictlan','itzpapalotl'],4:['xipe','coyol']},
 tlaloc:{2:['chalchi','xochi'],3:['tonatiuh','mixcoatl'],4:['mictlan','xipe']}};
const REL={hermes:'filho de Zeus',ares:'filho de Zeus',apolo:'filho de Zeus',dioniso:'filho de Zeus',hefesto:'filho de Zeus e Hera',hera:'esposa de Zeus',afrodite:'nascida da espuma do mar',persefone:'esposa de Hades',nike:'companheira de Atena',artemis:'filha de Zeus',
 bast:'filha de Rá',ptah:'deus criador aliado',sekhmet:'filha de Rá',sobek:'deus do Nilo',hator:'filha de Rá',neftis:'irmã de Ísis e Osíris',anubis:'filho de Osíris',horus:'filho de Ísis e Osíris',thot:'conselheiro de Rá',
 heimdall:'filho de Odin',frigg:'esposa de Odin',njord:'aliado dos Æsir',skadi:'aliada dos Æsir',baldr:'filho de Odin',tyr:'filho de Odin',forseti:'aliado de Thor',sif:'esposa de Thor',bragi:'filho de Odin',hel:'filha de Loki',freyr:'irmão de Freya',
 coatlicue:'mãe de Huitzilopochtli',coyol:'irmã de Huitzilopochtli',tonatiuh:'deus do Sol',mixcoatl:'aspecto de Tezcatlipoca',xipe:'aliado dos guerreiros',mictlan:'senhor do submundo',xolotl:'gêmeo de Quetzalcóatl',xochi:'esposa de Tezcatlipoca',chalchi:'esposa de Tlaloc',itzpapalotl:'deusa guerreira'};
for(const k in MINORS)GODS[k].minors=MINORS[k];
function minorsOf(p,age){return GODS[p.major].minors[age]}

/* ===== fauna ===== */
const AN=(n,ic,hp,food,beh,o)=>Object.assign({cls:'animal',n,ic,hp,food,beh,atk:0,rng:0,rate:1.5,spd:1,arm:0,sight:5,r:.3,fs:2.6},o||{});
Object.assign(UT,{
 deer:AN('Cervo','🦌',40,160,'herd',{spd:1.1,fs:2.8}),
 rabbit:AN('Coelho','🐇',10,30,'flee',{spd:1.1,fs:2.6,r:.18,small:1}),
 peacock:AN('Pavão','🦚',14,45,'zigzag',{spd:.7,fs:1.9,r:.24,small:1}),
 gazelle:AN('Gazela','🦌',30,110,'herd',{spd:1.2,fs:3.4,r:.26}),
 camel:AN('Camelo','🐪',120,380,'flee',{spd:.7,fs:1.9,r:.42}),
 boar:AN('Javali','🐗',160,220,'terr',{atk:8,rate:1.5,spd:.9,fs:2.6,r:.32,leash:8}),
 wolf:AN('Lobo','🐺',90,90,'aggro',{atk:8,rate:1.2,spd:1,fs:2.9,r:.28,ar:4,leash:10}),
 bear:AN('Urso','🐻',300,420,'aggro',{atk:12,rate:1.8,spd:.8,fs:2.4,r:.42,ar:3.5,leash:8}),
 puma:AN('Leão da Montanha','🐆',160,130,'aggro',{atk:10,rate:1.1,spd:1,fs:3.2,r:.32,ar:4.5,leash:10}),
 croc:AN('Jacaré','🐊',220,260,'ambush',{atk:20,rate:1.6,spd:.5,fs:3.6,r:.4,ar:3.6,leash:4.5,amph:1,chase:4}),
 hippo:AN('Hipopótamo','🦛',320,600,'terr',{atk:16,rate:1.8,spd:.6,fs:2.3,r:.5,leash:4,amph:1,chase:5}),
 fboat:{cls:'boat',n:'Barco de Pesca',hp:90,atk:0,rng:0,rate:2,spd:2,arm:1,cost:{w:50},time:12,pop:1,sight:6,r:.42,ic:'⛵',naval:1}});
BT.dock={n:'Doca',s:2,hp:500,cost:{w:100},time:16,sight:6,drop:1,trains:['fboat'],ic:'⚓',dock:1,d:'Construída na margem de lagos e rios (pode avançar sobre a água). Treina Barcos de Pesca, que saem pescando sozinhos nos cardumes do mesmo lago ou rio, e recebe recursos.'};
const BEH_T={herd:'Assustadiço, vive em bando',flee:'Dócil, foge rápido',zigzag:'Dócil, foge em zigue-zague',terr:'Territorial, contra-ataca',aggro:'Predador, ataca quem chega perto',ambush:'Predador de emboscada na água'};

const TECHS={
 mach:{n:'Machados Afiados',age:1,cost:{f:100,w:80},time:25,eff:{wood:1.15},ic:'🪓',d:'Madeira +15%'},
 ferr:{n:'Picaretas de Ferro',age:2,cost:{w:150,g:50},time:25,eff:{gold:1.15,stone:1.15,iron:1.15},ic:'⛏',d:'Ouro, pedra e ferro +15%'},
 armas1:{n:'Armas de Bronze',age:2,cost:{f:150,g:100},time:30,eff:{humAtk:1.1},ic:'🗡',d:'Soldados e heróis +10% de ataque'},
 armad1:{n:'Armadura de Bronze',age:2,cost:{f:150,p:80},time:30,eff:{humArm:1},ic:'🛡',d:'Soldados e heróis +1 de armadura'},
 armas2:{n:'Armas de Ferro',age:3,req:'armas1',cost:{f:300,g:150,i:150},time:40,eff:{humAtk:1.12},ic:'⚔',d:'Soldados e heróis +12% de ataque'},
 armad2:{n:'Armadura de Ferro',age:3,req:'armad1',cost:{f:300,p:100,i:150},time:40,eff:{humArm:1},ic:'🛡',d:'Soldados e heróis +1 de armadura'},
 muralha:{n:'Alvenaria',age:3,cost:{w:200,p:200},time:35,eff:{bldHp:1.2},ic:'🧱',d:'Construções +20% de vida'}};
const AGES=['','Era Arcaica','Era Clássica','Era Heroica','Era Mítica'];
const AGECOST={2:{f:400},3:{f:800,g:500},4:{f:1000,g:1000,p:400}},AGETIME={2:30,3:45,4:60};
const RES_N={f:'Comida',w:'Madeira',g:'Ouro',p:'Pedra',i:'Ferro',fav:'Favor'},RES_I={f:'🍖',w:'🪵',g:'🪙',p:'🪨',i:'🔩',fav:'✨'};
const POPMAX=100;


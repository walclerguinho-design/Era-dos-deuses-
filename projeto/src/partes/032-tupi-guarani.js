/* ======================= p115: EXPANSÃO — POVOS TUPI-GUARANI =======================
 Arte NOVA (desenhada aqui): unidades com pintura de jenipapo/urucum, acangatara e tacape; 22 criaturas com corpos próprios
 (sem reaproveitar desenho de outra cultura); aldeia com malocas, ocara, paliçada dupla e opy (casa de reza guarani).
 Mitologia: distingue tradição documentada (cronistas do séc. XVI, etnografia Mbyá), variação regional, construções
 posteriores (Couto de Magalhães, séc. XIX) e adaptação do jogo. Bônus pelo sistema central (MODDEF). */
// ---------- paleta ----------
const TSK=['#c8865a','#9a5c36','#5a3018'],TRU=['#e04a24','#b02e12','#6a1606'],TJE='#1a1a22',TYE='#f2c84a',TGR=['#3a8a3a','#24622a','#103a14'],TBL=['#2a6ac8','#1a4a9a','#0e2a5a'],TST=['#d8c08a','#b09a62','#6a5a34'];
// ---------- 1) civilização e deuses ----------
Conteudo.civ('tupi',{n:'Tupi-Guarani',ic:'🪶',fav:'pray',favTxt:'Os pajés e a aldeia cantam e dançam na opy (casa de reza)',st:{wall:'#c8a060',wall2:'#9a7840',roof:'#b89a50',trim:'#e04a24'},
 un:{vil:'Aldeão',scout:'Corredor da Mata',inf:'Guerreiro do Tacape',arc:'Arqueiro Tupinambá',cav:'Guerreiro Veloz',hero:'Morubixaba',siege:'Aríete de Tronco',elite:'Guerreiro Abaeté',cat:'Catapulta',cacador:'Caçador da Mata',fboat:'Canoa (igara)'},
 desc:'Aldeias de malocas, arqueiros exímios, caça e roça de mandioca, e o conhecimento da mata.',majors:['tupa','nanderu','kuaray','jasy'],
 minors:{2:['curupira','iara'],3:['anhanga','caapora'],4:['sume','karai'],5:['ruda','jakaira'],6:['mona','maira']},bonus:{food:1.12,arcAtk:1.1,regen:1}});
CIVID.push('tupi');
Object.assign(GODS,{
 tupa:{n:'Tupã',ic:'⚡',major:1,power:'storm',pn:'Trovão de Tupã',pas:{arcAtk:1.08},pt:'Arqueiros +8% de ataque',creatures:['harpia','tupakuery','jacare'],
  abil:[A('Voz do Trovão',1,{pas:{milRate:1.04},d:'Militares atacam 4% mais rápido'}),A('Relâmpago',2,{act:'bolt',cd:90,d:'Raio a cada 90 s'}),A('Chuva da Roça',3,{pas:{farm:1.1},d:'Fazendas +10%'}),
   A('Tempestade',4,{act:'storm',cd:150,d:'Tempestade de raios a cada 150 s'}),A('Senhor do Trovão',5,{pas:{arcAtk:1.1,humHp:1.06},d:'Arqueiros +10% de ataque · Soldados e heróis +6% de vida'})]},
 nanderu:{n:'Ñanderu (Pai Primeiro)',ic:'🔥',major:1,power:'heal',pn:'Canto de Ñanderu',pas:{favor:1.08,food:1.05},pt:'Favor +8% · Comida +5%',creatures:['jaguarete','tejujagua','jabuti'],
  abil:[A('Fogo, Neblina e Canto',1,{pas:{favor:1.06},d:'Favor +6%'}),A('Canto que Cura',2,{act:'heal',cd:100,d:'Cura em área a cada 100 s'}),A('Terra Firme',3,{pas:{bldHp:1.1},d:'Construções +10% de vida'}),
   A('Neblina Primordial',4,{act:'freeze',cd:150,d:'Paralisa inimigos em área a cada 150 s'}),A('Pai Primeiro',5,{pas:{favor:1.1,regen:1},d:'Favor +10% · Soldados e heróis recuperam vida'})]},
 kuaray:{n:'Kuaray (Sol)',ic:'☀',major:1,power:'meteor',pn:'Fogo de Kuaray',pas:{food:1.08,milSpd:1.04},pt:'Comida +8% · Militares +4% de velocidade',creatures:['arara','ariranha','sucuri'],
  abil:[A('Caçador Gêmeo',1,{pas:{food:1.06},d:'Coleta de comida +6%'}),A('Flecha do Sol',2,{act:'bolt',cd:90,d:'Golpe de luz a cada 90 s'}),A('Dia Longo',3,{pas:{gather:1.05},d:'Coleta +5%'}),
   A('Calor do Meio-Dia',4,{act:'meteor',cd:150,d:'Chuva de fogo a cada 150 s'}),A('Sol que Guia',5,{pas:{arcAtk:1.08,milSpd:1.05},d:'Arqueiros +8% de ataque · Militares +5% de velocidade'})]},
 jasy:{n:'Jasy (Lua)',ic:'🌙',major:1,power:'curse',pn:'Sombra de Jasy',pas:{regen:1,humHp:1.04},pt:'Soldados e heróis recuperam vida · +4% de vida',creatures:['mboitui','jasyjatere','urutau'],
  abil:[A('Irmão de Kuaray',1,{pas:{milSpd:1.04},d:'Militares +4% de velocidade'}),A('Noite na Mata',2,{act:'curse',cd:100,d:'Inimigos numa área perdem ataque a cada 100 s'}),A('Lua Cheia',3,{pas:{humHp:1.06},d:'Soldados e heróis +6% de vida'}),
   A('Eclipse',4,{act:'freeze',cd:150,d:'Paralisa inimigos em área a cada 150 s'}),A('Senhora da Noite',5,{pas:{mythAtk:1.12,regen:1},d:'Míticos +12% de ataque · recuperação de vida'})]},
 curupira:MG('Curupira','🦶','queixadam','wind','Rastro Invertido',{wood:1.1}),iara:MG('Iara','🌊','ipupiara','freeze','Canto das Águas',{food:1.1}),
 anhanga:MG('Anhangá','🦌','veadoanh','curse','Olhos de Fogo',{mythAtk:1.1}),caapora:MG('Caapora','🐗','aoao','banquet','Protetor da Caça',{food:1.1}),
 sume:MG('Sumé','🌱','antam','prosper','Ensinamento de Sumé',{farm:1.12}),karai:MG('Karaí','🔥','boitata','meteor','Fogo de Karaí',{arcAtk:1.1}),
 ruda:MG('Rudá','💘','uirapuru','heal','Canto de Rudá',{humHp:1.08}),jakaira:MG('Jakaira','🌫','monai','rain','Neblina de Jakaira',{farm:1.1,favor:1.05}),
 mona:MG('Monã','🌍','tatucanastra','quake','Fúria de Monã',{bldHp:1.1}),maira:MG('Maíra','🪵','guariba','bounty','Dádivas de Maíra',{gather:1.08})});
Object.assign(REL,{tupa:'ser do trovão; os jesuítas usaram o nome Tupã para o Deus cristão',nanderu:'o Pai Primeiro dos Mbyá-Guarani, criador pela chama, a neblina e o canto',kuaray:'o Sol, herói gêmeo dos mitos guarani',jasy:'a Lua, irmão gêmeo de Kuaray nos mitos guarani',
 curupira:'guardião da mata e da caça, registrado por Anchieta em 1560',iara:'senhora das águas; deriva do monstro Ipupiara, com influência europeia desde o séc. XVIII',anhanga:'espírito da mata e da caça, demonizado pelos missionários',caapora:'protetor dos animais e da caça no folclore',
 sume:'herói civilizador tupinambá dos relatos coloniais, que teria ensinado o cultivo',karai:'divindade guarani do fogo (Karai Ru Ete); karaí também eram os profetas tupi-guarani',ruda:'deus do amor na lista de Couto de Magalhães (séc. XIX), de autenticidade discutida',
 jakaira:'divindade mbyá da neblina e da primavera (Jakaira Ru Ete)',mona:'criador tupinambá registrado por André Thevet (1557)',maira:'herói transformador tupinambá (Maíra) registrado por Thevet'});
{const M={2:['curupira','iara'],3:['anhanga','caapora'],4:['sume','karai'],5:['ruda','jakaira'],6:['mona','maira']},flip=o=>{const r={};for(const a in o)r[a]=o[a].slice().reverse();return r};
 GODS.tupa.minors=JSON.parse(JSON.stringify(M));GODS.nanderu.minors=flip(M);GODS.kuaray.minors=JSON.parse(JSON.stringify(M));GODS.jasy.minors=flip(M);
 for(const g of['tupa','nanderu','kuaray','jasy','curupira','iara','anhanga','caapora','sume','karai','ruda','jakaira','mona','maira'])GODS[g].civ='tupi'}
// ---------- 2) arte das criaturas: corpos desenhados para esta cultura ----------
const TG={};
// quadrúpede (onça, anta, queixada, veado, tatu, ariranha, Teju Jagua, Ao Ao)
TG.quad=(x,F,o)=>{const y0=-(F.bob||0),L=o.len||46,H=o.h||22,top=-(o.legH||16)-H,cx=0,at=F.atk,lunge=at===2?6:at===1?-2:0,B=o.C,leg=(px,ph,back)=>{const sw=F.walk?Math.sin(F.ph+ph)*6:0,k=back?.72:1;
  limb(x,[px,top+H*.7+y0],[px+sw*.5,-(o.legH||16)*.45],o.legW||5,(o.legW||5)*.8,lg(x,px-5,0,px+5,0,[shade(B[1],k),shade(B[0],k),shade(B[1],k)]),1.1);limb(x,[px+sw*.5,-(o.legH||16)*.45],[px+sw,-1],(o.legW||5)*.8,(o.legW||5)*.7,shade(B[1],k*.9),1);ell(x,px+sw+1.5,-1.5,(o.legW||5)*.75,2);fst(x,shade(B[2],k),.6)};
 leg(-L*.36,Math.PI,true);leg(L*.3,0,true);
 if(o.tail){x.strokeStyle=shade(B[1],.9);x.lineWidth=o.tailW||3;x.lineCap='round';x.beginPath();x.moveTo(-L*.5,top+H*.35+y0);x.quadraticCurveTo(-L*.75,top+H*(o.tail==='up'?-.4:.9)+y0+(F.walk?Math.sin(F.ph)*3:0),-L*(o.tail==='up'?.7:.82),top+H*(o.tail==='up'?-.6:1.3)+y0);x.stroke()}
 pth(x,[[-L*.52,top+H*.5+y0],[-L*.46,top+H*.05+y0],[0,top-H*.08+y0],[L*.42,top+H*.08+y0],[L*.52,top+H*.55+y0],[L*.36,top+H*1.0+y0],[-L*.36,top+H*1.0+y0]]);fst(x,lg(x,0,top+y0,0,top+H+y0,[B[0],B[1],B[2]]),1.2);
 if(o.belly){pth(x,[[-L*.34,top+H*.82+y0],[L*.34,top+H*.82+y0],[L*.28,top+H*1.0+y0],[-L*.28,top+H*1.0+y0]]);fst(x,o.belly,0)}
 o.pat&&o.pat(x,L,H,top,y0);
 leg(-L*.3,0,false);leg(L*.36,Math.PI,false);
 x.save();x.translate(L*.5+lunge,top+H*.35+y0);x.rotate(at===2?.18:at===1?-.25:0);o.head(x,B,at);x.restore()};
// ave (gavião-real, arara, urutau, uirapuru)
TG.bird=(x,F,o)=>{const y0=-(F.bob||0),S=o.s||1,B=o.C,fl=F.walk?Math.sin(F.ph*2):Math.sin((F.t||0)*3)*.3,at=F.atk,by=-(o.alt||34)*S+y0;
 if(!o.perch){ell(x,0,-2,10*S,3*S);fst(x,'rgba(0,0,0,.18)',0)}
 x.save();x.translate(0,by);
 if(o.tail){pth(x,[[-10*S,0],[-(10+o.tail)*S,4*S],[-(10+o.tail)*S,10*S],[-8*S,4*S]]);fst(x,lg(x,-10*S,0,-(10+o.tail)*S,0,[B[1],B[2]]),1)}
 const wingY=-6*S-fl*10*S;pth(x,[[-4*S,-2*S],[-22*S,wingY],[-30*S,wingY+6*S],[-6*S,4*S]]);fst(x,lg(x,0,wingY,0,6*S,o.wing||[B[1],B[2]]),1.1);
 ell(x,0,0,13*S,8*S);fst(x,rg(x,-2*S,-3*S,13*S,[B[0],B[1],B[2]]),1.2);o.belly&&(ell(x,3*S,3*S,7*S,4.5*S),fst(x,o.belly,0));
 pth(x,[[2*S,-2*S],[18*S,wingY*.9],[26*S,wingY*.9+5*S],[6*S,4*S]]);fst(x,lg(x,0,wingY,0,6*S,o.wing||[B[0],B[1]]),1.1);
 x.save();x.translate(12*S+(at===2?4:0),-7*S);o.head(x,B,S,at);x.restore();
 if(o.perch){x.strokeStyle='#5a3a1c';x.lineWidth=1.4;x.beginPath();x.moveTo(-2*S,7*S);x.lineTo(-2*S,12*S);x.moveTo(3*S,7*S);x.lineTo(3*S,12*S);x.stroke()}
 x.restore();if(o.perch){limb(x,[0,by+12*S],[0,-2],2.4,2.4,'#6a4a2a',.8)}};
// serpente (sucuri, Mbói Tu'i, Moñái, Boitatá)
TG.serp=(x,F,o)=>{const y0=-(F.bob||0),N=14,L=o.len||70,W=o.w||7,ph=F.walk?F.ph:(F.t||0)*1.5,at=F.atk,B=o.C,pts=[];
 for(let i=0;i<=N;i++){const t=i/N,px=-L*.55+t*L*.95,py=-W-Math.sin(t*Math.PI*2.2+ph)*W*1.1*(1-t*.4)-(t>.82?(t-.82)*(o.rise||60):0);pts.push([px,py+y0])}
 if(o.glow){x.save();x.globalAlpha=.35;for(const p of pts){const g=x.createRadialGradient(p[0],p[1],1,p[0],p[1],W*2.4);g.addColorStop(0,o.glow);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(p[0]-W*3,p[1]-W*3,W*6,W*6)}x.restore()}
 for(let i=0;i<N;i++){const a=pts[i],b=pts[i+1],w=W*(.55+.45*Math.sin(Math.PI*Math.min(1,(i+2)/N)));limb(x,a,b,w,w,lg(x,a[0],a[1]-w,a[0],a[1]+w,[B[0],B[1],B[2]]),1.1);if(o.pat&&i%2===0)o.pat(x,a,w,i)}
 const h=pts[N];x.save();x.translate(h[0]+(at===2?5:0),h[1]);x.rotate(at===1?-.35:-.1);o.head(x,B,W,at);x.restore()};
// figura de pé (espírito do trovão, Jasy Jateré, Ipupiara, guariba)
TG.stand=(x,F,o)=>{const y0=-(F.bob||0),S=o.s||1,B=o.C,at=F.atk,sw=F.walk?Math.sin(F.ph):0;
 const legs=(k)=>{for(const[s,ph]of[[-1,0],[1,Math.PI]]){const w=F.walk?Math.sin(F.ph+ph)*5*S:0;limb(x,[s*4*S,-26*S+y0],[s*4*S+w,-2],4.4*S,3.6*S,shade(B[1],s<0?.75:1),1);ell(x,s*4*S+w+2*S,-1.5,4*S,2);fst(x,shade(B[2],1),.5)}};
 if(o.tailFish){pth(x,[[-6*S,-28*S+y0],[6*S,-28*S+y0],[8*S,-10*S],[2*S,-2],[16*S,-6*S+sw*3],[14*S,3],[-2*S,0],[-8*S,-12*S]]);fst(x,lg(x,-8*S,-28*S,16*S,0,o.tailFish),1.1)}else legs();
 o.back&&o.back(x,y0,S,at);
 pth(x,[[-9*S,-26*S+y0],[-11*S,-44*S+y0],[-6*S,-52*S+y0],[6*S,-52*S+y0],[11*S,-44*S+y0],[9*S,-26*S+y0]]);fst(x,lg(x,-11*S,-52*S+y0,11*S,-26*S+y0,[B[0],B[1],B[2]]),1.2);
 o.chest&&o.chest(x,y0,S);
 const sh=[8*S,-46*S+y0],hd=at===1?[14*S,-62*S+y0]:at===2?[24*S,-40*S+y0]:[14*S,-30*S+y0];limb(x,sh,hd,3.8*S,3.2*S,shade(B[1],1),1);o.hand&&(x.save(),x.translate(hd[0],hd[1]),o.hand(x,S,at),x.restore());
 x.save();x.translate(1*S,-58*S+y0);o.head(x,B,S,at);x.restore()};
// jabuti e jacaré
TG.turtle=(x,F,o)=>{const y0=-(F.bob||0),B=o.C,sw=F.walk?Math.sin(F.ph)*4:0,at=F.atk;for(const[px,ph]of[[-18,0],[14,Math.PI],[-10,Math.PI],[20,0]]){const w=F.walk?Math.sin(F.ph+ph)*4:0;ell(x,px+w,-4,6,5);fst(x,lg(x,px-6,0,px+6,0,['#9a8a5a','#6a5a34']),1)}
 x.save();x.translate(30+(at===2?5:0),-14+y0);ell(x,0,0,8,6);fst(x,lg(x,-8,-6,8,6,['#a89a68','#6a5a34']),1);ell(x,4,-2,1.3,1.3);fst(x,'#1a1008',0);x.restore();
 pth(x,[[-30,-8+y0],[-26,-28+y0],[-8,-38+y0],[12,-38+y0],[28,-26+y0],[32,-8+y0]]);fst(x,rg(x,-2,-30+y0,36,[B[0],B[1],B[2]]),1.4);
 x.strokeStyle='rgba(40,28,10,.7)';x.lineWidth=1.2;for(const[cx,cy]of[[-14,-22],[2,-28],[18,-20],[-4,-14],[12,-12]]){x.beginPath();for(let k=0;k<6;k++){const a=k/6*Math.PI*2;const px=cx+Math.cos(a)*7,py=cy+y0+Math.sin(a)*5;k?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();x.stroke()}
 x.fillStyle=TYE;x.globalAlpha=.6;for(const[cx,cy]of[[-14,-22],[2,-28],[18,-20]]){x.beginPath();x.arc(cx,cy+y0,1.6,0,7);x.fill()}x.globalAlpha=1};
TG.croc=(x,F,o)=>{const y0=-(F.bob||0),B=o.C,at=F.atk,jaw=at===1?.35:at===2?.05:0;for(const[px,ph]of[[-24,0],[16,Math.PI],[-14,Math.PI],[24,0]]){const w=F.walk?Math.sin(F.ph+ph)*5:0;limb(x,[px,-10+y0],[px+w,-1],4,3.4,shade(B[1],.9),1)}
 const tw=F.walk?Math.sin(F.ph)*5:0;pth(x,[[-30,-10+y0],[-62,-6+tw],[-62,-3+tw],[-30,-4+y0]]);fst(x,lg(x,-62,0,-30,0,[B[2],B[1]]),1);
 pth(x,[[-32,-12+y0],[-20,-20+y0],[22,-20+y0],[34,-13+y0],[30,-4+y0],[-30,-4+y0]]);fst(x,lg(x,0,-20+y0,0,-4+y0,[B[0],B[1],B[2]]),1.2);
 x.fillStyle=shade(B[2],.9);for(let i=0;i<9;i++){pth(x,[[-26+i*6,-19+y0],[-24+i*6,-23+y0],[-22+i*6,-19+y0]]);fst(x,shade(B[2],.9),0)}
 x.save();x.translate(32,-13+y0);x.save();x.rotate(-jaw);pth(x,[[0,-6],[26,-4],[28,-1],[0,0]]);fst(x,lg(x,0,-6,28,0,[B[0],B[1]]),1);x.restore();x.save();x.rotate(jaw*.6);pth(x,[[0,0],[26,1],[24,4],[0,4]]);fst(x,B[1],1);x.restore();
 x.fillStyle='#fff6d0';for(let i=0;i<5;i++){pth(x,[[4+i*5,-1],[5.5+i*5,1.6],[7+i*5,-1]]);fst(x,'#fff6d0',0)}ell(x,6,-7,2.2,2);fst(x,TYE,.5);x.restore()};
// cabeças
const THD={
 cat:(spots)=>(x,B,at)=>{ell(x,6,-2,11,9);fst(x,rg(x,4,-5,12,[B[0],B[1],B[2]]),1.1);pth(x,[[-2,-9],[0,-16],[5,-10]]);fst(x,B[1],.8);ell(x,15,1,5,4);fst(x,shade(B[0],1.15),.8);ell(x,19,0,1.8,1.4);fst(x,'#2a1810',0);
  ell(x,9,-4,2,1.6);fst(x,'#f2d24a',.4);ell(x,9.4,-4,.8,1.4);fst(x,'#100804',0);if(at){pth(x,[[13,4],[15,9],[17,4]]);fst(x,'#fff',.3)}if(spots){x.fillStyle='rgba(30,16,8,.8)';for(const[px,py]of[[2,-6],[0,0],[5,3]]){x.beginPath();x.arc(px,py,1.2,0,7);x.fill()}}},
 tapir:(x,B)=>{ell(x,6,0,12,9);fst(x,rg(x,4,-3,12,[B[0],B[1],B[2]]),1.1);pth(x,[[14,-4],[26,2],[25,6],[14,5]]);fst(x,lg(x,14,-4,26,6,[B[1],B[2]]),1);ell(x,1,-8,3.6,4.4);fst(x,B[1],.8);ell(x,9,-3,1.4,1.4);fst(x,'#100804',0);x.strokeStyle='#e8dcc0';x.lineWidth=1.4;x.beginPath();x.arc(1,-8,3,Math.PI*1.2,Math.PI*1.9);x.stroke()},
 pig:(tusk)=>(x,B)=>{pth(x,[[-2,-8],[14,-6],[22,0],[22,6],[10,8],[-2,6]]);fst(x,lg(x,-2,-8,22,8,[B[0],B[1],B[2]]),1.1);ell(x,22,3,3,3.6);fst(x,shade(B[0],1.2),.6);ell(x,8,-3,1.4,1.4);fst(x,'#100804',0);
  x.strokeStyle='#e8e0c8';x.lineWidth=1.6;x.beginPath();x.moveTo(14,6);x.quadraticCurveTo(18,10,16,12);x.stroke();if(tusk){x.lineWidth=2.6;x.beginPath();x.moveTo(15,5);x.quadraticCurveTo(24,6,22,14);x.stroke()}x.strokeStyle=shade(B[2],1);x.lineWidth=1.4;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-4+i*3,-8);x.lineTo(-6+i*3,-14);x.stroke()}},
 deer:(fire)=>(x,B)=>{limb(x,[-2,4],[6,-14],6,4.6,B[1],1);ell(x,10,-16,8,5.6,-.3);fst(x,lg(x,2,-20,18,-12,[B[0],B[1]]),1);ell(x,4,-22,2,4.4,-.6);fst(x,B[1],.6);
  x.strokeStyle='#e8dcc0';x.lineWidth=1.6;x.beginPath();x.moveTo(6,-20);x.lineTo(4,-32);x.lineTo(0,-36);x.moveTo(4,-30);x.lineTo(9,-35);x.moveTo(5,-26);x.lineTo(-1,-29);x.stroke();
  ell(x,12,-17,1.8,1.6);fst(x,fire?'#ff6a20':'#100804',0);if(fire){const g=x.createRadialGradient(12,-17,0,12,-17,7);g.addColorStop(0,'rgba(255,140,40,.9)');g.addColorStop(1,'rgba(255,80,0,0)');x.fillStyle=g;x.fillRect(4,-25,16,16)}},
 lizdog:(x,B,at)=>{pth(x,[[-4,-8],[16,-8],[26,-2],[26,4],[12,7],[-4,5]]);fst(x,lg(x,-4,-8,26,7,[B[0],B[1],B[2]]),1.1);pth(x,[[0,-8],[3,-16],[8,-9]]);fst(x,B[1],.8);pth(x,[[6,-8],[10,-15],[13,-8]]);fst(x,B[1],.8);
  ell(x,13,-3,2.6,2);fst(x,'#ff4a20',.4);x.fillStyle='rgba(255,90,30,.35)';x.beginPath();x.arc(13,-3,6,0,7);x.fill();if(at){x.fillStyle='#fff6d0';for(let i=0;i<4;i++){pth(x,[[14+i*3,4],[15.5+i*3,7],[17+i*3,4]]);fst(x,'#fff6d0',0)}}},
 otter:(x,B)=>{ell(x,6,-1,10,7);fst(x,rg(x,4,-4,10,[B[0],B[1],B[2]]),1.1);ell(x,7,4,7,3.4);fst(x,'#e8dcc0',.4);ell(x,15,0,2,1.6);fst(x,'#100804',0);ell(x,8,-4,1.3,1.3);fst(x,'#100804',0);ell(x,-1,-6,2,2);fst(x,B[1],.6)},
 armad:(x,B)=>{pth(x,[[-2,-6],[18,-2],[24,4],[10,6],[-2,4]]);fst(x,lg(x,-2,-6,24,6,['#d8c8a0','#a89068']),1);ell(x,2,-9,2.4,4,-.4);fst(x,'#a89068',.6);ell(x,10,-1,1.2,1.2);fst(x,'#100804',0)},
 monkey:(x,B)=>{ell(x,0,0,8,8.6);fst(x,rg(x,-1,-2,9,[B[0],B[1],B[2]]),1.1);ell(x,3,2,5,5);fst(x,'#3a1e10',.6);ell(x,2,-2,1.2,1.2);fst(x,'#fff',0);ell(x,5,-2,1.2,1.2);fst(x,'#fff',0);pth(x,[[-6,4],[-8,12],[0,10],[8,12],[6,4]]);fst(x,B[1],.8)}};
// pássaros: cabeças
const TBH={
 harpy:(x,B,S,at)=>{ell(x,0,0,7*S,6*S);fst(x,rg(x,-1*S,-2*S,7*S,['#d8d8d8','#9a9a9a','#4a4a4a']),1);for(const s of[-1,1]){pth(x,[[s*2*S-2*S,-5*S],[s*4*S-3*S,-14*S],[s*2*S+1*S,-6*S]]);fst(x,'#3a3a3a',.6)}pth(x,[[5*S,-2*S],[12*S,0],[6*S,4*S]]);fst(x,'#2a2a2a',.6);ell(x,2*S,-1.5*S,1.4*S,1.4*S);fst(x,'#f2c84a',.3)},
 parrot:(c)=>(x,B,S)=>{ell(x,0,0,6.4*S,6*S);fst(x,rg(x,-1*S,-2*S,7*S,[B[0],B[1],B[2]]),1);ell(x,2*S,-1*S,3*S,3*S);fst(x,'#f6f2e6',.4);ell(x,2.4*S,-1*S,1*S,1*S);fst(x,'#100804',0);pth(x,[[4*S,-3*S],[11*S,0],[9*S,6*S],[4*S,3*S]]);fst(x,c||'#f2e8d0',.8)},
 night:(x,B,S)=>{ell(x,0,0,7*S,6*S);fst(x,rg(x,-1*S,-2*S,7*S,[B[0],B[1],B[2]]),1);ell(x,2*S,-1*S,3*S,3*S);fst(x,'#f2c84a',.4);ell(x,2*S,-1*S,1.4*S,1.4*S);fst(x,'#100804',0);pth(x,[[5*S,0],[9*S,1*S],[5*S,2.4*S]]);fst(x,'#3a2a1a',.4)},
 small:(x,B,S)=>{ell(x,0,0,5.4*S,5*S);fst(x,rg(x,-1*S,-2*S,6*S,[B[0],B[1],B[2]]),1);ell(x,1.6*S,-1*S,1*S,1*S);fst(x,'#100804',0);pth(x,[[4*S,-1*S],[9*S,0],[4*S,1.4*S]]);fst(x,'#3a2a1a',.4)}};
// serpentes: cabeças
const TSH={
 snake:(x,B,W,at)=>{pth(x,[[-2,-W*.8],[W*2.6,-W*.5],[W*3.2,0],[W*2.6,W*.5],[-2,W*.8]]);fst(x,lg(x,0,-W,0,W,[B[0],B[1]]),1);ell(x,W*1.6,-W*.35,W*.3,W*.25);fst(x,'#f2c84a',.3);if(at){x.strokeStyle='#c81e1e';x.lineWidth=1;x.beginPath();x.moveTo(W*3.2,0);x.lineTo(W*4.4,-1);x.moveTo(W*3.2,0);x.lineTo(W*4.4,1.6);x.stroke()}},
 parrot:(x,B,W)=>{ell(x,W*1.2,0,W*1.6,W*1.3);fst(x,rg(x,W,-W*.4,W*1.6,['#7ad84a','#3aa82a','#1a6a14']),1);pth(x,[[W*2.2,-W*.6],[W*3.8,0],[W*3,W*1.2],[W*2.2,W*.6]]);fst(x,'#f2e8d0',.8);ell(x,W*1.4,-W*.4,W*.4,W*.4);fst(x,'#fff',.3);ell(x,W*1.5,-W*.4,W*.2,W*.2);fst(x,'#100804',0);
  for(let i=0;i<4;i++){pth(x,[[W*.4+i*W*.4,-W*1.1],[W*.2+i*W*.4,-W*2.4],[W*.9+i*W*.4,-W*1.2]]);fst(x,['#e04a24','#f2c84a','#2a6ac8','#e04a24'][i],.4)}},
 horned:(x,B,W)=>{TSH.snake(x,B,W,0);for(const[a,c]of[[-.5,'#e04a24'],[-.9,'#2a6ac8']]){x.save();x.rotate(a);pth(x,[[W*.4,-W*.6],[W*.9,-W*3.4],[W*1.3,-W*.6]]);fst(x,c,.5);x.restore()}},
 fire:(x,B,W,at)=>{TSH.snake(x,B,W,at);for(const p of[[W*1.6,-W*.35],[W*1.2,W*.2]]){const g=x.createRadialGradient(p[0],p[1],0,p[0],p[1],W*1.4);g.addColorStop(0,'rgba(255,240,160,1)');g.addColorStop(.4,'rgba(255,140,30,.8)');g.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=g;x.fillRect(p[0]-W*1.5,p[1]-W*1.5,W*3,W*3)}}};
// padrões
const TPT={rosette:(x,L,H,top,y0)=>{x.fillStyle='rgba(40,22,8,.75)';for(let i=0;i<14;i++){const px=-L*.4+((i*37)%100)/100*L*.8,py=top+H*.15+((i*53)%70)/100*H*.7+y0;x.beginPath();x.arc(px,py,2.4,0,Math.PI*1.6);x.lineWidth=1.3;x.strokeStyle='rgba(40,22,8,.8)';x.stroke()}},
 stripes:(x,L,H,top,y0)=>{x.strokeStyle='rgba(240,232,210,.7)';x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-L*.3+i*L*.2,top+H*.1+y0);x.lineTo(-L*.34+i*L*.2,top+H*.8+y0);x.stroke()}},
 bands:(x,L,H,top,y0)=>{x.strokeStyle='rgba(60,40,20,.6)';x.lineWidth=1.4;for(let i=0;i<7;i++){x.beginPath();x.moveTo(-L*.4+i*L*.13,top+y0);x.lineTo(-L*.42+i*L*.13,top+H*.95+y0);x.stroke()}},
 crest:(x,L,H,top,y0)=>{x.fillStyle='#2a1a10';for(let i=0;i<9;i++){pth(x,[[-L*.4+i*L*.1,top+H*.05+y0],[-L*.37+i*L*.1,top-H*.35+y0],[-L*.32+i*L*.1,top+H*.05+y0]]);fst(x,'#2a1a10',0)}},
 anaconda:(x,a,w,i)=>{ell(x,a[0],a[1],w*.5,w*.4);fst(x,'rgba(30,24,10,.75)',0)},embers:(x,a,w,i)=>{ell(x,a[0],a[1]-w*.3,w*.35,w*.25);fst(x,'rgba(255,230,140,.85)',0)},
 bluebands:(x,a,w,i)=>{if(i%4===0){ell(x,a[0],a[1],w*.4,w*.9);fst(x,'rgba(42,106,200,.7)',0)}}};
// as 22 criaturas (corpo próprio + parâmetros)
const TUPI_ART={
 jaguarete:[150,110,.5,(x,F)=>TG.quad(x,F,{C:['#e8b04a','#c88a2a','#7a4a10'],len:52,h:20,legH:16,tail:'down',belly:'#f6e8c8',pat:TPT.rosette,head:THD.cat(true)})],
 queixadam:[140,96,.46,(x,F)=>TG.quad(x,F,{C:['#5a4a3a','#3a2e22','#1e160e'],len:44,h:20,legH:12,legW:4,pat:TPT.crest,head:THD.pig(false)})],
 aoao:[160,120,.52,(x,F)=>TG.quad(x,F,{C:['#6a5a48','#4a3a2a','#2a1e12'],len:58,h:28,legH:15,legW:6,pat:TPT.crest,head:THD.pig(true)})],
 antam:[160,116,.5,(x,F)=>TG.quad(x,F,{C:['#5a4e48','#3a322e','#1e1a16'],len:58,h:28,legH:16,legW:6.4,head:THD.tapir})],
 veadoanh:[150,130,.48,(x,F)=>TG.quad(x,F,{C:['#f2ece0','#c8c0b0','#8a8274'],len:44,h:18,legH:22,legW:3.6,tail:'up',tailW:2,head:THD.deer(true)})],
 tatucanastra:[150,100,.5,(x,F)=>TG.quad(x,F,{C:['#b8a078','#8a7450','#5a4a30'],len:54,h:24,legH:9,legW:5.6,pat:TPT.bands,tail:'down',tailW:4,head:THD.armad})],
 ariranha:[140,92,.56,(x,F)=>TG.quad(x,F,{C:['#6a4a2a','#4a3018','#2a1a0a'],len:50,h:14,legH:8,legW:4,tail:'down',tailW:5,head:THD.otter})],
 tejujagua:[170,116,.52,(x,F)=>TG.quad(x,F,{C:['#6a8a3a','#4a6a24','#2a3e12'],len:62,h:20,legH:10,legW:6,tail:'down',tailW:6,pat:TPT.crest,head:THD.lizdog})],
 harpia:[140,130,.56,(x,F)=>TG.bird(x,F,{C:['#9a9aa0','#5a5a62','#2a2a30'],s:1.25,alt:40,tail:12,belly:'#f0f0ee',wing:['#4a4a52','#1e1e24'],head:TBH.harpy})],
 arara:[130,130,.54,(x,F)=>TG.bird(x,F,{C:['#e8341c','#b81e10','#6a0e06'],s:1.05,alt:44,tail:26,wing:['#2a6ac8','#f2c84a'],head:TBH.parrot('#f2e8d0')})],
 urutau:[110,120,.54,(x,F)=>TG.bird(x,F,{C:['#9a8a6a','#6a5a40','#3a3020'],s:1,alt:26,perch:1,tail:10,wing:['#7a6a4a','#4a3a26'],head:TBH.night})],
 uirapuru:[100,100,.52,(x,F)=>TG.bird(x,F,{C:['#c84a1a','#8a2e10','#4a1606'],s:.8,alt:34,tail:8,belly:'#f2c84a',wing:['#5a3a1a','#2a1a0a'],head:TBH.small})],
 sucuri:[200,110,.52,(x,F)=>TG.serp(x,F,{C:['#7a8a3a','#4e5e22','#26300e'],len:110,w:9,rise:40,pat:TPT.anaconda,head:TSH.snake})],
 mboitui:[170,130,.5,(x,F)=>TG.serp(x,F,{C:['#5ab83a','#2e8a22','#14500e'],len:84,w:7,rise:70,head:TSH.parrot})],
 monai:[190,130,.52,(x,F)=>TG.serp(x,F,{C:['#8a6aa8','#5a4280','#2e2048'],len:100,w:8,rise:60,pat:TPT.bluebands,head:TSH.horned})],
 boitata:[190,130,.52,(x,F)=>TG.serp(x,F,{C:['#ff9a30','#e04a10','#7a1a04'],len:100,w:7,rise:60,glow:'rgba(255,140,30,.9)',pat:TPT.embers,head:TSH.fire})],
 jabuti:[140,90,.64,(x,F)=>TG.turtle(x,F,{C:['#a8803a','#7a5a22','#3a2a0e']})],
 jacare:[180,90,.6,(x,F)=>TG.croc(x,F,{C:['#5a6a3a','#3a4a24','#1e2810']})],
 tupakuery:[150,160,.5,(x,F)=>TG.stand(x,F,{C:['#7a90b8','#4a5a82','#222c48'],s:1.25,
  back:(x,y0,S)=>{const g=x.createRadialGradient(0,-50*S+y0,4,0,-50*S+y0,40*S);g.addColorStop(0,'rgba(200,220,255,.35)');g.addColorStop(1,'rgba(120,150,220,0)');x.fillStyle=g;x.fillRect(-44*S,-94*S+y0,88*S,90*S);for(let i=0;i<5;i++){ell(x,-22*S+i*11*S,-78*S+y0-(i%2)*4*S,12*S,7*S);fst(x,'rgba(90,100,130,.85)',0)}},
  chest:(x,y0,S)=>{x.strokeStyle='#f6f2a0';x.lineWidth=1.6*S;x.beginPath();x.moveTo(-4*S,-50*S+y0);x.lineTo(1*S,-42*S+y0);x.lineTo(-3*S,-40*S+y0);x.lineTo(3*S,-30*S+y0);x.stroke()},
  hand:(x,S,at)=>{x.strokeStyle='#fff6a0';x.lineWidth=2*S;x.beginPath();x.moveTo(0,0);x.lineTo(6*S,-8*S);x.lineTo(2*S,-10*S);x.lineTo(10*S,-22*S);x.stroke();if(at){const g=x.createRadialGradient(10*S,-22*S,0,10*S,-22*S,10*S);g.addColorStop(0,'rgba(255,255,200,.9)');g.addColorStop(1,'rgba(255,255,200,0)');x.fillStyle=g;x.fillRect(0,-32*S,20*S,20*S)}},
  head:(x,B,S)=>{ell(x,0,0,8*S,8*S);fst(x,rg(x,0,-2*S,8*S,[B[0],B[1],B[2]]),1);ell(x,3*S,-1*S,1.6*S,1.2*S);fst(x,'#f6f6c0',0);ell(x,-2*S,-1*S,1.6*S,1.2*S);fst(x,'#f6f6c0',0);for(let i=0;i<5;i++){pth(x,[[-6*S+i*3*S,-6*S],[-5*S+i*3*S,-14*S-(i%2)*3*S],[-3*S+i*3*S,-6*S]]);fst(x,'rgba(230,240,255,.9)',0)}}})],
 jasyjatere:[110,110,.52,(x,F)=>TG.stand(x,F,{C:['#e8c070','#c89a48','#7a5a22'],s:.8,
  hand:(x,S)=>{x.fillStyle='#e8c050';x.fillRect(-1*S,-18*S,2*S,30*S);ell(x,0,-19*S,3*S,3*S);fst(x,'#f6e080',.5)},
  head:(x,B,S)=>{ell(x,0,0,7.6*S,8*S);fst(x,rg(x,0,-2*S,8*S,['#f0c8a0','#d09a70','#8a5a3a']),1);pth(x,[[-8*S,0],[-9*S,-9*S],[0,-12*S],[8*S,-9*S],[7*S,-2*S],[0,-6*S]]);fst(x,'#f6e080',.8);ell(x,3*S,-1*S,1.2*S,1.2*S);fst(x,'#3a2a10',0)}})],
 ipupiara:[150,140,.48,(x,F)=>TG.stand(x,F,{C:['#5a8a8a','#3a6a6a','#1a3a3a'],s:1.15,tailFish:['#6aa0a0','#3a6a6a','#1a3a3a'],
  chest:(x,y0,S)=>{x.strokeStyle='rgba(20,50,50,.6)';x.lineWidth=.8;for(let r=0;r<5;r++){x.beginPath();x.arc(-4*S+(r%2)*4*S,-46*S+r*4*S+y0,3*S,0,Math.PI);x.stroke()}},
  hand:(x,S,at)=>{for(let i=0;i<3;i++){pth(x,[[0,0],[4*S+i*2*S,-6*S+i*3*S],[2*S,2*S]]);fst(x,'#d8e8e0',.3)}},
  head:(x,B,S,at)=>{ell(x,0,0,8*S,7.6*S);fst(x,rg(x,0,-2*S,8*S,[B[0],B[1],B[2]]),1);ell(x,4*S,-1*S,1.8*S,1.8*S);fst(x,'#f2f2a0',.3);ell(x,4.2*S,-1*S,.8*S,.8*S);fst(x,'#100804',0);x.strokeStyle='#2a3a3a';x.lineWidth=.8;for(let i=0;i<4;i++){x.beginPath();x.moveTo(6*S,2*S+i);x.lineTo(13*S,1*S+i*2.4);x.stroke()}
   if(at){x.fillStyle='#fff6d0';for(let i=0;i<4;i++){pth(x,[[2*S+i*1.6*S,3*S],[2.8*S+i*1.6*S,6*S],[3.6*S+i*1.6*S,3*S]]);fst(x,'#fff6d0',0)}}}})],
 guariba:[130,120,.44,(x,F)=>TG.stand(x,F,{C:['#a8501e','#7a3410','#3e1806'],s:.95,
  back:(x,y0,S)=>{x.strokeStyle='#7a3410';x.lineWidth=3*S;x.lineCap='round';x.beginPath();x.moveTo(-8*S,-30*S+y0);x.quadraticCurveTo(-28*S,-30*S,-24*S,-56*S+y0);x.quadraticCurveTo(-20*S,-64*S+y0,-14*S,-58*S+y0);x.stroke()},head:THD.monkey})]};
// ---------- criaturas: dados (22, uma cultura só) ----------
// chave, nome, arquétipo de jogo, vida, ataque, alcance, velocidade, armadura, habilidade (MSK existente), origem/categoria
const TUPI_MY=[
 ['harpia','Gavião-real (Uiruuetê)','bird',360,19,0,2.8,1,'aguia','animal da mata atlântica e amazônica; nome tupi registrado por cronistas'],
 ['tupakuery','Tupã Kuéry, Seres do Trovão','giant',580,24,5,1.5,3,'tempest','seres-trovão auxiliares da criação nos relatos mbyá (adaptação)'],
 ['jacare','Jacaré-açu','quad',560,24,0,1.5,4,'cipactli','animal dos rios'],
 ['jaguarete','Onça (Jaguaretê)','quad',400,22,0,2.6,2,'jaguar','animal; a onça é central na cosmologia tupi-guarani'],
 ['tejujagua','Teju Jagua','quad',600,25,0,1.4,4,'gmontanha','um dos sete monstros do folclore guarani do Paraguai (variação regional)'],
 ['jabuti','Jabuti','quad',620,16,0,1.1,7,'golem','o jabuti esperto das histórias recolhidas por Couto de Magalhães (séc. XIX)'],
 ['arara','Arara-vermelha','bird',280,15,4,2.8,0,'falcao','ave; penas usadas nos adornos tupinambá'],
 ['ariranha','Ariranha','quad',340,18,0,2.4,1,'gato','animal dos rios'],
 ['sucuri','Sucuri (Cobra-grande)','serpent',560,24,0,1.6,3,'serpjade','animal; a cobra-grande é lenda amazônica de base indígena'],
 ['mboitui','Mbói Tu\'i','serpent',440,20,0,1.9,2,'serpente','monstro guarani com cabeça de papagaio (variação regional paraguaia)'],
 ['jasyjatere','Jasy Jateré','giant',260,12,4,2.6,0,'aroni','espírito guarani da hora da sesta, de cabelos dourados (variação regional)'],
 ['urutau','Urutau (Mãe-da-lua)','bird',240,12,4,2.4,0,'coruja','ave noturna cercada de lendas populares'],
 ['queixadam','Bando de Queixadas','quad',380,19,0,2.3,2,'javali','animal protegido pelo Curupira nas histórias'],
 ['ipupiara','Ipupiara','giant',500,22,0,1.7,3,'tritao','monstro das águas descrito por Gândavo e Anchieta no séc. XVI'],
 ['veadoanh','Veado de Olhos de Fogo','quad',340,17,0,2.8,1,'cervo','forma de Anhangá no folclore (o veado branco de olhos de fogo)'],
 ['aoao','Ao Ao','quad',520,23,0,1.8,3,'javali','monstro-pecari do folclore guarani (variação regional)'],
 ['antam','Anta (Tapira)','quad',600,20,0,1.6,4,'touro','animal; grande caça das aldeias'],
 ['boitata','Boitatá','serpent',480,22,4,1.8,2,'serpente','cobra de fogo registrada por Anchieta (1560); associada aqui a Karaí, o fogo'],
 ['uirapuru','Uirapuru','bird',220,10,4,3.0,0,'pomba','pássaro de canto lendário ligado ao amor (adaptação com Rudá)'],
 ['monai','Moñái','serpent',520,22,0,1.7,3,'serpente','serpente de chifres, senhora dos campos no folclore guarani'],
 ['tatucanastra','Tatu-canastra','quad',580,17,0,1.4,6,'golem','animal; o maior tatu (adaptação com Monã)'],
 ['guariba','Guariba (Bugio)','giant',300,15,4,2.6,1,'vanara','macaco-uivador da mata (adaptação com Maíra)']];
for(const[k,n,arch,hp,atk,rng,spd,arm,msk,org]of TUPI_MY){const pop=hp<300?2:hp<450?3:hp<600?4:5,A0=TUPI_ART[k];
 UT[k]={cls:'myth',n,arch,col:'#6a8a3a',hp,atk,rng,rate:rng?1.8:1.5,spd,arm,sp:'',pop,time:14+pop*3,sight:rng?9:8,r:.42+(pop-2)*.08,fly:arch==='bird',ic:'🪶',civ:'tupi',tip:n+': '+org+'.',
  cost:{f:Math.round((hp*.22+atk*2.5)/10)*10,g:Math.round((hp*.18+atk*3+rng*12)/10)*10,fav:Math.round(hp/32+atk/3)}};
 if(A0){PRO_DEF[k]={W:A0[0],H:A0[1],k:A0[2]};PRO_DRAW[k]=((f)=>function tupiCreature(x,F,tc){f(x,F,tc)})(A0[3])}
 const S=MSK[msk];if(S)MSK[k]=Object.assign({},S)}

// nomes próprios das habilidades (mesma mecânica do sistema central de habilidades, texto desta cultura)
{const N={harpia:['Garras do Uiruuetê','Mergulha do alto sobre alvos distantes e os deixa atordoados (−30% de ataque).'],tupakuery:['Ribombar do Trovão','Os seres do trovão estrondam: dano em área e −40% de ataque nos inimigos.'],
 jacare:['Bote do Jacaré','Abocanha uma unidade comum pequena de uma vez; nos grandes, dano pesado.'],jaguarete:['Salto da Onça','Ataque certeiro contra alvos pesados e some na mata (esquiva).'],
 tejujagua:['Fúria da Caverna','O senhor das cavernas faz o chão ceder: dano, empurrão e lentidão.'],jabuti:['Casco que Esmaga','Bate no chão com o casco: dano em área, empurrão e atordoamento de 1 s.'],
 arara:['Grito da Arara','Marca inimigos numa área: recebem 25% mais dano por 8 s.'],ariranha:['Bote da Ariranha','Salta no alvo e fica com 50% de esquiva por 3 s.'],
 sucuri:['Abraço da Sucuri','Ao apanhar, devolve 35% do dano por 6 s e se cura 15%.'],mboitui:['Bico Venenoso','Morde com veneno forte (dano contínuo por 5 s).'],
 jasyjatere:['Bastão Dourado','Toca o bastão de ouro: cura os aliados próximos.'],urutau:['Olhar da Mãe-da-lua','Marca inimigos numa área: recebem 25% mais dano por 8 s.'],
 queixadam:['Estouro da Vara','O bando de queixadas avança batendo os dentes: −30% de ataque nos atingidos.'],ipupiara:['Puxão das Águas','Agarra um alvo pesado à distância e o arrasta para perto.'],
 veadoanh:['Investida de Anhangá','Investida de olhos em brasa que salta para mais 2 inimigos.'],aoao:['Estouro do Ao Ao','Investida furiosa que ofusca: −30% de ataque nos atingidos.'],
 antam:['Arrancada da Anta','Avança pela mata derrubando tudo: empurra e atordoa a formação inimiga.'],boitata:['Fogo do Boitatá','Queima com fogo-fátuo (dano contínuo por 5 s).'],
 uirapuru:['Canto do Uirapuru','Ao ouvir o canto, os inimigos numa área ficam distraídos: recebem 25% mais dano por 8 s.'],monai:['Chifres de Moñái','Golpeia com veneno (dano contínuo por 5 s).'],
 tatucanastra:['Escavação','Cava e irrompe do chão: dano em área, empurrão e atordoamento de 1 s.'],guariba:['Uivo do Bugio','Salta sobre um alvo isolado e o atordoa.']};
 for(const k in N)if(MSK[k]){MSK[k].n=N[k][0];MSK[k].d=N[k][1]}}
for(const[g,L]of[['tupa',['harpia','tupakuery','jacare']],['nanderu',['jaguarete','tejujagua','jabuti']],['kuaray',['arara','ariranha','sucuri']],['jasy',['mboitui','jasyjatere','urutau']]])GODS[g].creatures=L;
// ---------- 3) unidades (arte própria) ----------
function tFace(x,o){gFace(x,{skin:TSK,hair:'#141010',beard:0});x.fillStyle='#141010';pth(x,[[-7.4,2],[-7.6,-6],[-4,-9.6],[4,-9.6],[7,-6],[6.6,-3],[-3,-4.6],[-5,3]]);fst(x,'#141010',0);
 if(!o||o.paint!==false){x.fillStyle=TJE;x.fillRect(1,1.4,6,1.2);x.fillStyle=TRU[0];x.fillRect(1,-3.4,5.4,1)}}
function acangatara(x,cols,big){const n=big?11:7,r=big?13:10;for(let i=0;i<n;i++){const a=Math.PI*(1.08+i*(.84/(n-1)));pth(x,[[Math.cos(a)*6,Math.sin(a)*6-4],[Math.cos(a-.08)*r,Math.sin(a-.08)*r-6],[Math.cos(a)*(r+3),Math.sin(a)*(r+3)-6],[Math.cos(a+.08)*r,Math.sin(a+.08)*r-6]]);fst(x,cols[i%cols.length],.4)}
 x.fillStyle=TYE;x.fillRect(-7,-6,14,1.8)}
function tPaint(x,y0,red){pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,rg(x,-2,-52+y0,17,TSK),1.1);x.strokeStyle=TJE;x.lineWidth=1.2;
 for(let r=0;r<3;r++){x.beginPath();for(let i=0;i<6;i++){const px=-9+i*3.6,py=-55+r*5+y0+(i%2?2:0);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}if(red){x.fillStyle='rgba(224,74,36,.55)';x.fillRect(-10,-47+y0,20,4)}}
function tacape(x){pth(x,[[-1.6,4],[-2,-14],[-5,-22],[0,-30],[5,-22],[2,-14],[1.6,4]]);fst(x,lg(x,-5,0,5,0,['#8a5a2a','#5a3418','#2a1608']),1);x.strokeStyle='#e8dcc0';x.lineWidth=.6;x.beginPath();x.moveTo(-3,-22);x.lineTo(3,-22);x.moveTo(-2.4,-18);x.lineTo(2.4,-18);x.stroke();
 for(let i=0;i<3;i++){pth(x,[[0,2],[-3+i*3,8],[-1+i*3,8]]);fst(x,[TRU[0],TYE,TBL[0]][i],.3)}}
function tBow(x){x.strokeStyle='#5a3418';x.lineWidth=2.4;x.beginPath();x.arc(-8,-14,20,-1.25,1.25);x.stroke();x.strokeStyle='#e8dcc0';x.lineWidth=.6;x.beginPath();x.moveTo(-8+20*Math.cos(-1.25),-14+20*Math.sin(-1.25));x.lineTo(-8+20*Math.cos(1.25),-14+20*Math.sin(1.25));x.stroke()}
const tKilt=['#c8a060','#7a5a2a'],tBelt=['#e8c050','#8a5a10'];
function drawVilTupi(x,F,tc){drawVilGreg(x,F,tc,(tool,ck)=>({skin:TSK,kilt:['#b89a62','#6a5030'],shin:TSK,foot:TSK[1],belt:['#8a5a2a','#4a2a10'],chest:(x,y0)=>{tPaint(x,y0,false);x.fillStyle=tc;x.fillRect(-9,-44+y0,18,2)},head:(x)=>tFace(x,{paint:false}),weapon:(x)=>gTool(x,tool)}))}
function drawInfTupi(x,F,tc){egHum(x,F,tc,{skin:TSK,kilt:tKilt,shin:TSK,foot:TSK[1],chest:(x,y0)=>{tPaint(x,y0,true);x.fillStyle=tc;x.fillRect(-9,-44+y0,18,2.2)},belt:tBelt,
 armDeco:(x,sh,el,hd)=>{x.fillStyle=TRU[0];ell(x,el[0],el[1],2.4,1.4);fst(x,TRU[0],0)},head:(x)=>{tFace(x);acangatara(x,[TRU[0],TYE,TRU[1]])},weapon:(x)=>tacape(x)})}
function drawArcTupi(x,F,tc){egHum(x,F,tc,{skin:TSK,kilt:['#a88a52','#5a4220'],shin:TSK,foot:TSK[1],back:(x,y0)=>quiverOn(x,-10,-56+y0,['#8a6a3a','#4a3418'],['#e8e0c8',tc]),
 chest:(x,y0)=>{tPaint(x,y0,false);x.fillStyle=tc;x.fillRect(-9,-44+y0,18,2)},belt:tBelt,head:(x)=>{tFace(x);acangatara(x,[TBL[0],TYE,TGR[0]])},arms:(x,y0,at,sk)=>gArcherArms(x,y0,at,sk,TSK)})}
function drawScoutTupi(x,F,tc){egHum(x,F,tc,{skin:TSK,kilt:['#8a7a4a','#4a3e20'],shin:TSK,foot:TSK[1],chest:(x,y0)=>{tPaint(x,y0,false)},belt:['#8a5a2a','#4a2a10'],head:(x)=>{tFace(x);x.fillStyle=TRU[0];x.fillRect(-7,-6,14,1.6)},reach:1,weapon:(x)=>{x.save();x.rotate(Math.PI/2);x.fillStyle='#6a4a2a';x.fillRect(-1,-34,2,44);pth(x,[[-2,-34],[0,-41],[2,-34]]);fst(x,'#d8dce2',.4);x.restore()}})}
function drawCavTupi(x,F,tc){egHum(x,F,tc,{skin:TSK,kilt:TRU.slice(0,2),thigh:TSK,shin:TSK,foot:TSK[1],chest:(x,y0)=>{tPaint(x,y0,true)},belt:tBelt,
 back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*3:0;for(let i=0;i<5;i++){pth(x,[[-6,-56+y0+i*3],[-20-fl,-58+y0+i*5],[-18-fl,-52+y0+i*5]]);fst(x,[TRU[0],TYE,TBL[0],TRU[1],TYE][i],.4)}},
 head:(x)=>{tFace(x);acangatara(x,[TYE,TRU[0]])},weapon:(x)=>{x.save();x.scale(.9,.9);tacape(x);x.restore()}})}
function drawHeroTupi(x,F,tc){egHum(x,F,tc,{skin:TSK,kilt:TRU.slice(0,2),thigh:TSK,shin:TSK,foot:TSK[1],
 back:(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*2.4:at?3:0;// manto de penas tupinambá
  pth(x,[[-10,-62+y0],[8,-62+y0],[4,-36+y0],[-4-fl,-12],[-20-fl,-14],[-24-fl*1.2,-28],[-16,-50+y0]]);fst(x,lg(x,-22,-60+y0,0,-12,TRU),1.2);x.fillStyle='rgba(242,200,74,.7)';for(let r=0;r<6;r++)for(let i=0;i<4;i++){ell(x,-16+i*5-fl*.5,-54+r*7+y0,1.8,2.6);fst(x,r%2?TYE:'#f6a030',0)}},
 chest:(x,y0)=>{tPaint(x,y0,true);for(let i=0;i<7;i++){ell(x,-7+i*2.3,-60+y0+Math.abs(i-3)*.8,1.1,1.4);fst(x,'#f6f2e6',.3)}},belt:tBelt,
 head:(x)=>{tFace(x);acangatara(x,[TRU[0],TYE,TBL[0],TRU[1]],true)},weapon:(x)=>{x.save();x.scale(1.15,1.15);tacape(x);x.restore()}})}
function drawEliteTupi(x,F,tc){egHum(x,F,tc,{skin:TSK,kilt:['#2a2a32','#0e0e14'],thigh:TSK,shin:TSK,foot:TSK[1],chest:(x,y0)=>{pth(x,[[-11,-58+y0],[0,-62+y0],[11,-58+y0],[10,-40+y0],[-10,-40+y0]]);fst(x,TJE,1.1);x.strokeStyle=TRU[0];x.lineWidth=1.4;for(let r=0;r<3;r++){x.beginPath();x.moveTo(-9,-54+r*5+y0);x.lineTo(9,-54+r*5+y0);x.stroke()}},belt:tBelt,
 armDeco:(x,sh,el)=>{ell(x,el[0],el[1],2.4,1.4);fst(x,TYE,0)},head:(x)=>{tFace(x);acangatara(x,[TJE,TRU[0],TYE])},weapon:(x)=>{x.save();x.scale(1.1,1.1);tacape(x);x.restore()}})}
function drawCacador(x,F,tc){egHum(x,F,tc,{skin:TSK,kilt:TGR.slice(0,2),shin:TSK,foot:TSK[1],back:(x,y0)=>quiverOn(x,-10,-56+y0,['#6a5a2a','#3a2e14'],['#e8e0c8',tc]),
 chest:(x,y0)=>{tPaint(x,y0,false);x.fillStyle=TGR[0];x.fillRect(-10,-50+y0,20,3)},belt:['#6a4a2a','#3a2410'],head:(x)=>{tFace(x);for(let i=0;i<5;i++){ell(x,-6+i*3,-9-(i%2)*2,1.6,3.4);fst(x,TGR[i%2],.3)}},arms:(x,y0,at,sk)=>gArcherArms(x,y0,at,sk,TSK)})}
UT.cacador={cls:'arc',hp:80,atk:9,rng:7,rate:1.5,spd:1.9,arm:1,cost:{f:50,w:50,g:20},time:16,pop:1,sight:9,r:.33,ic:'🏹',age:3,civ:'tupi',mil:true,vs:{inf:1.15,myth:1.15},
 tip:'Caçador da Mata: arqueiro leve e rápido, que conhece as trilhas da floresta.'};
if(!BT.barracks.trains.includes('cacador'))BT.barracks.trains.push('cacador');

// canoa (igara) escavada em tronco, com remadores e rede
function drawCanoe(x,F,tc){const v=F.v||'',bob=Math.sin((F.t||0)*2)*1.2,w=v.includes('w');x.save();x.translate(0,bob);
 ell(x,0,-2,46,7);fst(x,'rgba(30,60,90,.35)',0);
 pth(x,[[-46,-12],[-40,-4],[38,-4],[48,-14],[40,-10],[-38,-10]]);fst(x,lg(x,0,-14,0,-2,['#a0703a','#6a4422','#3a220e']),1.2);
 x.strokeStyle='#e8c050';x.lineWidth=1;x.beginPath();x.moveTo(-36,-8);x.lineTo(36,-8);x.stroke();x.fillStyle=TRU[0];for(let i=0;i<6;i++)x.fillRect(-30+i*12,-9,4,2);
 for(const[px,ph]of[[-18,0],[10,Math.PI]]){const r=Math.sin((F.t||0)*4+ph)*(F.walk?6:2);ell(x,px,-22,5,8);fst(x,rg(x,px,-24,7,TSK),1);ell(x,px+1,-33,4,4);fst(x,TSK[1],1);x.fillStyle='#141010';x.fillRect(px-4,-37,8,3);
  x.strokeStyle='#5a3418';x.lineWidth=1.6;x.beginPath();x.moveTo(px+3,-24);x.lineTo(px+8+r,-2);x.stroke();ell(x,px+8+r,-1,2,4);fst(x,'#5a3418',0)}
 if(w){x.strokeStyle='rgba(230,220,190,.8)';x.lineWidth=.6;for(let i=0;i<5;i++){x.beginPath();x.moveTo(30,-12);x.lineTo(40+i*3,4);x.stroke()}}
 if(v.includes('c')){for(let i=0;i<3;i++){ell(x,-4+i*5,-12,3,1.6);fst(x,'#9ab0c0',.4)}}
 x.fillStyle=tc;x.fillRect(40,-26,1.6,14);pth(x,[[41.6,-26],[50,-23],[41.6,-20]]);fst(x,tc,.4);x.restore()}
// aríete de tronco num trenó coberto de palha, empurrado por guerreiros
function drawRamTupi(x,F,tc){const at=F.atk,push=at===1?-6:at===2?6:0,sw=F.walk?Math.sin(F.ph)*4:0;
 for(const px of[-34,-22]){limb(x,[px,-34],[px-6+sw,-2],4,3.4,TSK[1],1);limb(x,[px+4,-34],[px+10-sw,-2],4,3.4,TSK[0],1);ell(x,px+2,-44,7,10);fst(x,rg(x,px,-46,9,TSK),1);ell(x,px+3,-58,5,5);fst(x,TSK[1],1);x.fillStyle='#141010';x.fillRect(px-2,-63,10,3);x.fillStyle=TRU[0];x.fillRect(px-3,-47,10,2)}
 pth(x,[[-28,-6],[34,-6],[40,-2],[-30,-2]]);fst(x,'#5a3e1e',1);
 for(const u of[-20,22]){limb(x,[u,-6],[u,-34],2.4,2,'#6a4a2a',.6)}
 x.save();x.translate(push,0);const L=[[-30,-22],[46,-22]];limb(x,L[0],L[1],7,7,lg(x,0,-29,0,-15,['#b08050','#7a5430','#3a2410']),1.2);pth(x,[[46,-30],[56,-22],[46,-14]]);fst(x,'#3a2410',1);
 x.strokeStyle='#e8c050';x.lineWidth=1.2;for(const u of[-10,10,30]){x.beginPath();x.moveTo(u,-29);x.lineTo(u,-15);x.stroke()}x.restore();
 pth(x,[[-28,-34],[30,-34],[38,-46],[-20,-50]]);fst(x,lg(x,0,-50,0,-34,['#d8b860','#b09040','#6a5420']),1.1);x.strokeStyle='rgba(90,66,26,.6)';x.lineWidth=.8;for(let i=0;i<8;i++){x.beginPath();x.moveTo(-24+i*8,-49);x.lineTo(-26+i*8,-34);x.stroke()}
 gFlag(x,30,-46,tc,12)}
Object.assign(PRO_DEF,{vil_tupi:Object.assign({},PRO_DEF.vil_greg),scout_tupi:{W:130,H:130,k:.4},inf_tupi:{W:130,H:130,k:.4},arc_tupi:{W:120,H:110,k:.4},cav_tupi:{W:130,H:130,k:.42},hero_tupi:{W:150,H:140,k:.42},
 siege_tupi:{W:140,H:106,k:.44},fboat_tupi:Object.assign({},PRO_DEF.fboat_greg),elite_tupi:{W:140,H:140,k:.44},cacador_tupi:{W:120,H:110,k:.4}});
for(const t of['vil','scout','inf','arc','cav','hero','siege','fboat'])delete PRO_DEF[t+'_tupi'].vari;PRO_DEF.vil_tupi.vari=PRO_DEF.vil_greg.vari;PRO_DEF.fboat_tupi.vari=PRO_DEF.fboat_greg.vari;
Object.assign(PRO_DRAW,{vil_tupi:drawVilTupi,scout_tupi:drawScoutTupi,inf_tupi:drawInfTupi,arc_tupi:drawArcTupi,cav_tupi:drawCavTupi,hero_tupi:drawHeroTupi,siege_tupi:drawRamTupi,fboat_tupi:drawCanoe,elite_tupi:drawEliteTupi,cacador_tupi:drawCacador});
CATD.tupi=(x,F,tc)=>catBase(x,F,tc,{W:['#9a7a4a','#6a5030','#3a2a14'],M:['#b8a078','#8a7450','#5a4a30'],torsion:1,frame:'A',spokes:6,rope:'#8a6a3a',armBand:TRU[0],band:x=>{x.fillStyle=TRU[1];x.fillRect(-34,-22,66,2.2);x.fillStyle=TYE;for(let k=0;k<6;k++)x.fillRect(-30+k*11,-21.6,3,1.4)}});
PRO_DEF.cat_tupi={W:160,H:124,k:.44};PRO_DRAW.cat_tupi=CATD.tupi;
PRIEST_N.tupi='Pajé';CIVS.tupi.un.priest='Pajé';
{PRO_DEF.priest_tupi={W:110,H:124,k:.4,vari:u=>u.working?'p':''};
 PRO_DRAW.priest_tupi=(x,F,tc)=>egHum(x,F,tc,{skin:TSK,kilt:['#c8a060','#7a5a2a'],shin:TSK,foot:TSK[1],chest:(x,y0)=>{tPaint(x,y0,false);for(let i=0;i<9;i++){ell(x,-8+i*2,-61+y0+Math.abs(i-4)*.6,1,1.3);fst(x,i%2?TRU[0]:'#f6f2e6',.2)}},belt:tBelt,
  head:(x)=>{tFace(x);acangatara(x,[TYE,'#f6f2e6',TRU[0]],true)},weapon:(x)=>{x.fillStyle='#6a4426';x.fillRect(-1,-14,2,18);ell(x,0,-18,5,6);fst(x,lg(x,-5,-24,5,-12,['#c89a5a','#8a5a2a','#4a2a10']),.8);x.fillStyle='#f6f2e6';for(let i=0;i<3;i++){x.beginPath();x.arc(-2+i*2,-18,.7,0,7);x.fill()}for(let i=0;i<3;i++){pth(x,[[0,-24],[-3+i*3,-31],[-1+i*3,-30]]);fst(x,[TRU[0],TYE,TBL[0]][i],.3)}}})}// maracá
// ---------- 4) construções: aldeia (malocas, ocara, paliçada, opy) ----------
CIVSTY.tupi={w:['#c8a060','#9a7840','#5a4220'],b:['#9a7a4a','#6a5030','#3a2a14'],tex:'wood',roof:'steep',rc:['#d8b860','#b09040','#6a5420'],awn:[TRU[0],'#f2e8d0']};
WSTY.tupi={C:['#9a7a4a','#74583a','#4a3620'],h:20,cap:'stake'};PATIO_CIV.tupi=[150,124,84];
// maloca: casa comprida de palha em arco (cobre do chão ao topo)
function maloca(x,P,u0,u1,v0,v1,h,tc){const vm=(v0+v1)/2,n=10;for(const side of[0,1]){const pts=[];for(let i=0;i<=n;i++){const t=i/n,a=Math.PI*t,vv=vm+(side?1:-1)*Math.cos(a)*(v1-v0)/2*0,z=Math.sin(a)*h;pts.push(t)}}
 const prof=(u,k)=>{const L=[];for(let i=0;i<=12;i++){const a=Math.PI*i/12;L.push(P(u,vm-Math.cos(a)*(v1-v0)/2,Math.sin(a)*h*k))}return L};
 const far=prof(u0,1),near=prof(u1,1);
 // telhado de palha (faixa lateral visível) e frente em arco
 const side=[];for(let i=0;i<=12;i++){const a=Math.PI*i/12;if(Math.cos(a)<=.02)side.push(P(u0,vm-Math.cos(a)*(v1-v0)/2,Math.sin(a)*h))}for(let i=12;i>=0;i--){const a=Math.PI*i/12;if(Math.cos(a)<=.02)side.push(P(u1,vm-Math.cos(a)*(v1-v0)/2,Math.sin(a)*h))}
 gPoly(x,side,'#b8984e',1.1);x.strokeStyle='rgba(90,66,26,.55)';x.lineWidth=.8;for(let k=1;k<9;k++){const u=u0+(u1-u0)*k/9;const a=P(u,v1,0),b=P(u,vm,h);x.beginPath();x.moveTo(a[0],a[1]);x.quadraticCurveTo((a[0]+b[0])/2+6,(a[1]+b[1])/2,b[0],b[1]);x.stroke()}
 const top=[];for(let i=0;i<=12;i++){const a=Math.PI*i/12;if(Math.cos(a)>=-.02)top.push(P(u0,vm-Math.cos(a)*(v1-v0)/2,Math.sin(a)*h))}for(let i=12;i>=0;i--){const a=Math.PI*i/12;if(Math.cos(a)>=-.02)top.push(P(u1,vm-Math.cos(a)*(v1-v0)/2,Math.sin(a)*h))}
 gPoly(x,top,'#d8b860',1.1);x.strokeStyle='rgba(120,90,36,.45)';for(let k=1;k<9;k++){const u=u0+(u1-u0)*k/9;const a=P(u,v0,0),b=P(u,vm,h);x.beginPath();x.moveTo(a[0],a[1]);x.quadraticCurveTo((a[0]+b[0])/2-4,(a[1]+b[1])/2,b[0],b[1]);x.stroke()}
 gPoly(x,near,'#c8a458',1.2);const d=[P(u1,vm-.12,0),P(u1,vm+.12,0),P(u1,vm+.12,h*.42),P(u1,vm,h*.52),P(u1,vm-.12,h*.42)];gPoly(x,d,'#2a1a0a',.6);
 x.strokeStyle='rgba(90,66,26,.6)';x.lineWidth=.8;for(let k=1;k<6;k++){x.beginPath();const q=prof(u1,k/6);q.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()}
 if(tc){const f=P(u1,vm,h);gFlag(x,f[0],f[1]+2,tc,16)}}
function palisade(x,P,r,h,gap){const posts=(a0,a1,fix,alongU)=>{for(let t=a0;t<=a1;t+=.16){const p0=alongU?P(t,fix,0):P(fix,t,0),p1=alongU?P(t,fix,h):P(fix,t,h);limb(x,p0,p1,2.2,1.8,'#7a5a32',.5);pth(x,[[p1[0]-2,p1[1]],[p1[0],p1[1]-4],[p1[0]+2,p1[1]]]);fst(x,'#5a3e1e',.3)}};
 posts(-r,r,-r,true);posts(-r,r,-r,false);posts(-r,-gap,r,true);posts(gap,r,r,true);posts(-r,r,r,false)}
function opy(x,P,h,tc){// casa de reza guarani: palha até o chão, porta voltada ao nascente
 const r=.75,c=P(0,0,0);const pts=[];for(let i=0;i<=24;i++){const a=Math.PI*i/24;pts.push(P(Math.cos(a)*r,Math.sin(a)*r*0+(-r+i/24*2*r)*0,0))}
 const base=[];for(let i=0;i<=32;i++){const a=Math.PI*2*i/32;base.push(P(Math.cos(a)*r,Math.sin(a)*r,0))}const apex=P(0,0,h);
 const front=[];for(let i=0;i<=16;i++){const a=-Math.PI/4+Math.PI*i/16;front.push(P(Math.cos(a)*r,Math.sin(a)*r,0))}front.push(apex);gPoly(x,front,'#c8a458',1.2);
 x.strokeStyle='rgba(90,66,26,.55)';x.lineWidth=.8;for(let i=0;i<=12;i++){const a=-Math.PI/4+Math.PI*i/12;const b=P(Math.cos(a)*r,Math.sin(a)*r,0);x.beginPath();x.moveTo(b[0],b[1]);x.lineTo(apex[0],apex[1]);x.stroke()}
 const d=[P(.5,.53,0),P(.62,.38,0),P(.6,.36,h*.3),P(.5,.5,h*.3)];gPoly(x,d,'#2a1a0a',.5);ell(x,apex[0],apex[1]-2,3,2);fst(x,'#e8c050',.4);if(tc)gFlag(x,apex[0],apex[1],tc,14)}
function canoes(x,P,u,v){for(let i=0;i<2;i++){const a=P(u+i*.25,v,0),b=P(u+i*.25+.5,v+.1,0);pth(x,[[a[0],a[1]],[b[0],b[1]],[b[0]-4,b[1]+3],[a[0]+4,a[1]+3]]);fst(x,'#7a5430',.6)}}
function roca(x,B,tc){for(let k=1;k<6;k++){const t=k/6;for(let j=1;j<7;j++){const q=j/7;const px=B.o[0]+(B.n[0]-B.o[0])*t+(B.s[0]-B.o[0])*q,py=B.o[1]+(B.n[1]-B.o[1])*t+(B.s[1]-B.o[1])*q;
 ell(x,px,py,3.4,1.8);fst(x,'#7a4a24',.3);x.strokeStyle='#5a3a1c';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px,py-9);x.stroke();for(let l=0;l<5;l++){const a=-Math.PI/2+(l-2)*.6;ell(x,px+Math.cos(a)*4,py-9+Math.sin(a)*4,2.6,.9,a);fst(x,'#3a8a3a',0)}}}flag(x,B.n[0],B.n[1],tc,22)}
function tupiBld(x,type,cx,cy,s,tc){const P=gP(cx,cy);
 if(type==='tc'){const B=isoBox(x,cx,cy,s,s,1,'#a88a5a','#7a6038','#8a7046');// taba: ocara no meio, malocas em volta e paliçada
  maloca(x,P,-1.4,-.2,-1.45,-.75,30,null);maloca(x,P,.25,1.4,-1.45,-.75,26,null);maloca(x,P,-1.45,-.75,-.35,.85,24,null);palisade(x,P,1.48,14,.35);
  const c=P(.35,.35,0);ell(x,c[0],c[1],18,9);fst(x,'rgba(110,80,40,.35)',0);gBrazier(x,c[0],c[1]);maloca(x,P,.5,1.35,.1,.8,22,tc);return}
 if(type==='house'){maloca(x,P,-.62,.58,-.42,.38,24,null);gFlag(x,...P(.6,-.5,0),tc,18);return}
 if(type==='store'){gBox(x,P,-.6,.5,-.5,.4,0,10,['#9a7a4a','#6a5030','#3a2a14'],'wood');civRoof(x,P,'tupi',-.62,.52,-.52,.42,10,tc);for(let i=0;i<3;i++){const p=P(.62,-.3+i*.3,0);ell(x,p[0],p[1]-4,3.6,4.4);fst(x,lg(x,p[0]-4,0,p[0]+4,0,['#c89a5a','#8a5a2a','#4a2a10']),.6)}return}
 if(type==='farm'){const B=isoBox(x,cx,cy,s,s,1,'#8a6a3a','#5a4220','#6a4a28');roca(x,B,tc);return}
 if(type==='dock'){dockBld(x,'tupi',cx,cy,s,tc);canoes(x,P,-.8,.9);return}
 if(type==='barracks'){maloca(x,P,-1.2,1.1,-1.0,.0,28,tc);for(let i=0;i<4;i++){const p=P(-.9+i*.55,.5,0);x.save();x.translate(p[0],p[1]-4);x.rotate(.15);tacape(x);x.restore()}palisade(x,P,1.25,10,.3);return}
 if(type==='temple'){const B=isoBox(x,cx,cy,s,s,1,'#a88a5a','#7a6038','#8a7046');opy(x,gP(cx-6,cy-4),46,tc);const c=P(.8,.8,0);for(let i=0;i<3;i++){const p=[c[0]-8+i*8,c[1]];x.fillStyle='#6a4426';x.fillRect(p[0]-1,p[1]-16,2,16);ell(x,p[0],p[1]-18,3.4,4);fst(x,'#a86a2a',.5)}return}
 if(type==='armory'){gBox(x,P,-.6,.5,-.5,.4,0,4,['#9a7a4a','#6a5030','#3a2a14'],'wood');for(const[u,v]of[[-.5,-.4],[.4,-.4],[-.5,.3],[.4,.3]])limb(x,P(u,v,0),P(u,v,18),1.8,1.6,'#6a4a2a',.5);civRoof(x,P,'tupi',-.62,.52,-.52,.42,18,tc);const a=P(.1,.1,0);ell(x,a[0],a[1]-2,5,2.6);fst(x,'#f07a2a',.5);return}
 if(type==='tower'){for(const[u,v]of[[-.4,-.4],[.36,-.4],[-.4,.36],[.36,.36]])limb(x,P(u,v,0),P(u,v,40),2.2,2,'#6a4a2a',.6);gBox(x,P,-.48,.44,-.48,.44,40,44,['#9a7a4a','#6a5030','#3a2a14'],'wood');civRoof(x,P,'tupi',-.5,.46,-.5,.46,52,tc);
  x.strokeStyle='#7a5a32';x.lineWidth=1.2;for(let z=8;z<40;z+=10){const a=P(-.4,.36,z),b=P(.36,.36,z+8);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}return}
 if(type==='fortress'){isoBox(x,cx,cy,s,s,1,'#a88a5a','#7a6038','#8a7046');palisade(x,P,1.45,20,.3);palisade(x,P,1.15,14,.25);maloca(x,P,-.9,.6,-.8,.2,30,tc);maloca(x,P,.1,.9,.3,.9,22,null);return}
 if(type==='wonder'){isoBox(x,cx,cy,s,s,1,'#a88a5a','#7a6038','#8a7046');opy(x,gP(cx,cy-6),88,tc);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const p=P(Math.cos(a)*1.6,Math.sin(a)*1.6,0);x.fillStyle='#6a4426';x.fillRect(p[0]-1,p[1]-20,2,20);ell(x,p[0],p[1]-22,4,4.6);fst(x,lg(x,p[0]-4,0,p[0]+4,0,['#c89a5a','#8a5a2a','#4a2a10']),.6)}return}
 if(type==='market'){for(const[u,v]of[[-.9,-.7],[.8,-.7],[-.9,.6],[.8,.6]])limb(x,P(u,v,0),P(u,v,16),1.8,1.6,'#6a4a2a',.5);civRoof(x,P,'tupi',-1.0,.9,-.8,.7,16,tc);for(let i=0;i<4;i++){const p=P(-.6+i*.4,.3,0);ell(x,p[0],p[1]-3,4,2.4);fst(x,[TRU[0],TYE,'#c89a5a',TGR[0]][i],.5)}return}
 if(type==='stable'){maloca(x,P,-1.2,.2,-1.1,-.3,24,tc);for(let t=-1.2;t<=1.2;t+=.2){limb(x,P(t,1.2,0),P(t,1.2,10),1.6,1.4,'#7a5a32',.4);limb(x,P(1.2,t,0),P(1.2,t,10),1.6,1.4,'#7a5a32',.4)}const a=P(-1.2,1.2,7),b=P(1.2,1.2,7),c=P(1.2,-1.2,7);x.strokeStyle='#5a3e1e';x.lineWidth=1.4;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(c[0],c[1]);x.stroke();const t=P(.6,.6,0);ell(x,t[0],t[1]-3,9,3.6);fst(x,'#6a8a3a',.5);return}
 if(type==='siegews'){for(const[u,v]of[[-1,-.8],[.9,-.8],[-1,.7],[.9,.7]])limb(x,P(u,v,0),P(u,v,20),2,1.8,'#6a4a2a',.5);civRoof(x,P,'tupi',-1.1,1,-.9,.8,20,tc);for(let i=0;i<3;i++){const a=P(-.8,-.3+i*.35,2+i*.2),b=P(.9,-.3+i*.35,2+i*.2);limb(x,a,b,4,4,lg(x,a[0],a[1]-4,a[0],a[1]+4,['#a07a4a','#6a4a2a','#3a2410']),.6)}return}
 if(type==='hospital'){maloca(x,P,-1,.9,-.8,.2,26,tc);for(let i=0;i<2;i++){const a=P(-.6+i*.8,.7,8),b=P(-.1+i*.8,.7,8);x.strokeStyle='#e8dcc0';x.lineWidth=1;x.beginPath();x.moveTo(a[0],a[1]);x.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+6,b[0],b[1]);x.stroke();x.strokeStyle=TRU[0];x.lineWidth=3;x.beginPath();x.moveTo(a[0]+2,a[1]+2);x.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+6,b[0]-2,b[1]+2);x.stroke()}const g=P(.7,.7,0);ell(x,g[0],g[1]-3,5,3);fst(x,'#3a8a3a',.5);return}
 if(NEWB[type])return newBld(x,type,'tupi',cx,cy,s,tc);
 maloca(x,P,-.6,.6,-.45,.45,22,tc)}
{const bS=bldSpr;bldSpr=function(type,civ,team){if(civ!=='tupi'||!BT[type]||BT[type].wall)return bS(type,civ,team);
 SPRA['b'+type+civ+team]='b_'+type+'_'+civ;const B=BT[type],s=B.s,W=s*TW+20,H=s*TH+150;
 return sprite('b'+type+civ+team,W,H,(x,w,h)=>{const cx=w/2,cy=h-10-s*TH/2,tc=TEAMC[team];
  {const A=isoPts(cx+5,cy+3,s*1.07,s*1.07),A2=isoPts(cx+2,cy+1.5,s*1.04,s*1.04),B2=isoPts(cx,cy,s*1.01,s*1.01);poly(x,'rgba(0,0,0,.18)',A.n,A.e,A.s,A.o);poly(x,'rgba(10,8,2,.24)',A2.n,A2.e,A2.s,A2.o);if(type!=='farm')poly(x,'rgba(20,14,6,.3)',B2.n,B2.e,B2.s,B2.o)}
  tupiBld(x,type,cx,cy,s,tc)})}}
// ---------- 5) bônus, tecnologias, cartão e tema ----------
Object.assign(TECHS,{
 coivara:{n:'Roça de Coivara',age:2,cost:{w:150,f:150},time:40,eff:{farm:1.12},ic:'🌱',civ:'tupi',d:'Fazendas +12% de produção'},
 peabiru:{n:'Caminho do Peabiru',age:3,cost:{f:250,g:150},time:45,eff:{spd:1.06},ic:'🧭',civ:'tupi',d:'Todas as unidades +6% de velocidade'},
 paudarco:{n:'Arcos de Pau-d\'arco',age:3,cost:{w:300,g:150},time:45,eff:{arcRng:1},ic:'🏹',civ:'tupi',d:'Arqueiros +1 de alcance'},
 pajelanca:{n:'Saber do Pajé',age:4,cost:{f:300,g:250},time:50,eff:{humHp:1.08},ic:'🌿',civ:'tupi',d:'Soldados e heróis +8% de vida'}});
for(const k of['coivara','peabiru','paudarco','pajelanca'])TECHS[k].d0=TECHS[k].d;
try{syncModTexts()}catch(e){}
CIV_ART.tupi={ic:'🪶',tag:'Aldeias de malocas, arcos e o saber da mata',bon:'Comida +12%, arqueiros +10%, recuperação de vida'};
CIV_SPEC.tupi={spec:'Arqueiros exímios, caça e roça, e o conhecimento da mata',bonus:{food:1.12,arcAtk:1.1,regen:1}};
CIVS.tupi.spec=CIV_SPEC.tupi.spec;CIVS.tupi.bonus=Object.assign({},CIV_SPEC.tupi.bonus);try{CIVS.tupi.bonTxt=pasTxt(CIVS.tupi.bonus)}catch(e){}
try{for(let i=G_MOD_BAD.length-1;i>=0;i--)if(/tupi: /.test(G_MOD_BAD[i]))G_MOD_BAD.splice(i,1)}catch(e){}
VX_CIVT.tupi=['#f2c84a','rgba(60,140,60,.2)','repeating-linear-gradient(90deg,#f2c84a 0 6px,#b02e12 6px 9px,#1a1a22 9px 11px,#b02e12 11px 16px)'];
{const cS=civScene;civScene=function(civ,cv){if(civ!=='tupi')return cS(civ,cv);const W=320,H=200,d=2;cv.width=W*d;cv.height=H*d;const x=cv.getContext('2d');x.scale(d,d);x.lineCap='round';
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f0a860');g.addColorStop(.45,'#f6d898');g.addColorStop(1,'#a8c890');x.fillStyle=g;x.fillRect(0,0,W,H);
 const sg=x.createRadialGradient(250,50,0,250,50,60);sg.addColorStop(0,'rgba(255,240,190,.95)');sg.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=sg;x.fillRect(0,0,W,H);
 for(let i=0;i<14;i++){const tx=i*24+(i%2)*8,th=50+(i*37)%30;x.fillStyle=i%2?'#2a6a2a':'#3a7a34';x.beginPath();x.arc(tx,120-th*.3,22,0,7);x.fill();x.fillStyle='#4a3a1a';x.fillRect(tx-2,120-th*.3,4,30)}
 const gr=x.createLinearGradient(0,136,0,H);gr.addColorStop(0,'#8aa060');gr.addColorStop(1,'#5a6a3a');x.fillStyle=gr;x.beginPath();x.moveTo(0,142);x.quadraticCurveTo(W*.5,128,W,140);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill();
 tBld(x,'tc','tupi',232,182,.52);tUnit(x,'hero_tupi',120,194,.85);tUnit(x,'arc_tupi',78,198,.85,1);tUnit(x,'jaguarete',170,196,.5);
 const v=x.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,6,2,.55)');x.fillStyle=v;x.fillRect(0,0,W,H)}}
// ---------- 6) heróis divinos ----------
const HERO_TUPI=[
['tupa','Cunhambebe','H','Figura histórica: chefe tupinambá do séc. XVI temido em guerra; associação temática com o trovão.','Hans Staden, Duas viagens ao Brasil (1557)','cmd','tacapeHead,club,none,#b02e12,bare',['auraAtk','Chefe Tupinambá'],['charge','Ataque à Aldeia'],['strike','Trovão de Tupã','bolt']],
['nanderu','Sepé Tiaraju','H','Figura histórica: líder guarani na Guerra Guaranítica (1754–1756); associação temática.','Relatos da Guerra Guaranítica; tradição missioneira do RS','cmd','tacapeHead,spear,none,#e04a24,bare',['auraArm','Esta Terra Tem Dono'],['rally','Sete Povos'],['shield','Canto de Ñanderu']],
['kuaray','Arariboia','H','Figura histórica: chefe temiminó que fundou a aldeia de São Lourenço (Niterói); associação temática.','Crônicas da conquista da Guanabara (1567)','hunt','tacapeHead,bow,none,#f2c84a,bare',['crit','Cobra Feroz'],['strike','Flecha do Sol','bolt'],['summon','Guerreiros Temiminó','arc']],
['jasy','Bartira (M\'bicy)','T','Figura histórica tupiniquim, filha de Tibiriçá; associação temática com a lua.','Tradição paulista do séc. XVI','myst','tacapeHead,staff,none,#2a6ac8,bare,f',['auraRegen','Luz da Lua'],['heal','Ervas da Aldeia'],['slow','Noite na Mata']],
['curupira','Tibiriçá','H','Figura histórica: chefe tupiniquim de Piratininga; associação temática com o guardião da mata.','Cartas jesuíticas do séc. XVI','tank','tacapeHead,club,none,#3a8a3a,bare',['thorns','Guardião de Piratininga'],['fear','Rastro do Curupira'],['shield','Mata Fechada']],
['iara','Paraguaçu','H','Figura histórica tupinambá da Bahia; associação temática com as águas.','Tradição baiana do séc. XVI','myst','tacapeHead,staff,none,#2a8a8a,bare,f',['favor','Senhora da Baía'],['slow','Canto das Águas'],['convert','Encanto da Iara']],
['anhanga','Aimberê','H','Figura histórica: líder da Confederação dos Tamoios; associação temática.','Relatos da Confederação dos Tamoios (1554–1567)','duel','tacapeHead,club,none,#1a1a22,bare',['fearAura','Confederação dos Tamoios'],['berserk','Fúria Tamoia'],['drain','Olhos de Fogo']],
['caapora','Pindobuçu','H','Figura histórica: chefe tamoio de Iperoig; associação temática com o protetor da caça.','Anchieta, cartas (1563)','hunt','tacapeHead,bow,none,#6a4a2a,bare',['crit','Caçador de Iperoig'],['summon','Bando de Queixadas','inf'],['slow','Trilha Perdida']],
['sume','Piquerobi','H','Figura histórica tupiniquim, irmão de Tibiriçá; associação temática com o herói civilizador.','Cartas jesuíticas do séc. XVI','cmd','tacapeHead,spear,none,#c8a060,bare',['auraGather','Roça Farta'],['eco','Ensinamento de Sumé'],['heal','Mandioca Nova']],
['karai','Oberá','H','Figura histórica: profeta guarani (karaí) do séc. XVI no Paraguai; os karaí eram os profetas tupi-guarani.','Crônicas do Paraguai colonial (1579)','myst','tacapeHead,staff,none,#e04a24,bare',['favor','Profeta Karaí'],['dot','Fogo de Karaí','meteor'],['nova','Terra sem Males','meteor']],
['ruda','Moema','L','Personagem literária do poema Caramuru (1781); associação temática com Rudá, deus do amor da lista de Couto de Magalhães.','Santa Rita Durão, Caramuru (1781)','skir','tacapeHead,spear,none,#c84a8a,bare,f',['dodge','Nado de Moema'],['haste','Canto de Rudá'],['heal','Amor que Cura']],
['jakaira','Nicolau Neenguiru','H','Figura histórica: cacique guarani na Guerra Guaranítica; associação temática.','Relatos da Guerra Guaranítica','cmd','tacapeHead,spear,none,#8a6aa8,bare',['auraArm','Neblina Protetora'],['stun','Neblina de Jakaira'],['rally','Povos das Missões']],
['mona','Japiaçu','H','Figura histórica: chefe tupinambá do Maranhão descrito pelos capuchinhos; associação temática.','Claude d\'Abbeville, História da missão (1614)','tank','tacapeHead,club,none,#8a6a3a,bare',['selfRegen','Força da Terra'],['nova','Fúria de Monã','quake'],['invuln','Dilúvio e Fogo']],
['maira','Momboré-uaçu','H','Figura histórica: ancião tupinambá cujo discurso foi registrado em 1612; associação temática.','Claude d\'Abbeville, História da missão (1614)','myst','tacapeHead,staff,none,#5a4a2a,bare',['auraBld','Palavra do Ancião'],['reveal','Memória dos Antigos'],['shield','Dádivas de Maíra']]];
HSK7.tupi=TSK;HAIR.tupi='#141010';HEADS.tacapeHead=(x,o)=>{tFace(x);acangatara(x,o&&o.fem?[TYE,'#f6f2e6',TRU[0]]:[TRU[0],TYE,TBL[0]])};
for(const r of HERO_TUPI){const [god,name,kind,rel,src,role,look,P,A2,S]=r;if(!GODS[god])continue;const civ='tupi',R=HERO_ROLE[role],key='hd_'+god;
 const H={key,god,civ,name,kind,rel,src,role,look,bl:[P,A2,S],era:godEra(civ,god)};HEROES[key]=H;HERO_BY_GOD[god]=key;HERO_DATA.push(r);
 UT[key]={cls:'hero',dh:god,n:name,hp:R.hp,atk:R.atk,rng:R.rng,rate:R.rate,spd:R.spd,arm:R.arm,cost:Object.assign({},R.cost),time:R.time,pop:3,sight:10,r:.4,ic:'⭐',age:2,heavy:1,mil:true,sc:1.08,civ};
 PRO_DEF[key]={W:150,H:140,k:.42};((h,c)=>{PRO_DRAW[key]=(x,F,tc)=>{const LK=heroLook(h,c);LK.chest=(x,y0)=>tPaint(x,y0,true);egHum(x,F,tc,LK);x.fillStyle='rgba(255,215,90,.9)';x.beginPath();x.moveTo(-3,-92+(-F.bob||0));x.lineTo(0,-98);x.lineTo(3,-92);x.lineTo(0,-89);x.fill()}})(H,civ)}


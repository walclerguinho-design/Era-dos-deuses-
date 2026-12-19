/* ======================= p107: HERÓIS DIVINOS — dados (um herói por deus maior e menor) =======================
 Formato: [deus, nome, tipo, relação com o deus, fonte, papel tático, aparência, passiva, ativa, suprema]
 tipo: H = figura histórica · L = lenda/tradição · M = narrativa mitológica · T = associação temática (adaptação do jogo, sem relação documentada direta)
 aparência: cabeça,arma,escudo,capa,armadura[,f = feminina]
 bênção: [efeito, nome próprio, efeito visual opcional] — os números vêm da tabela de efeitos (HB_FX) */
const HERO_DATA=[
// ---------------- GREGOS ----------------
['zeus','Perseu','M','Filho de Zeus e Dânae; decapitou a Medusa com a ajuda dos deuses.','Hesíodo, Teogonia 280; Apolodoro, Biblioteca 2.4','skir','crest,xiphos,round,#b0302a,bronze',['vsMyth','Matador de Górgonas'],['stun','Cabeça da Medusa'],['strike','Harpe de Zeus','bolt']],
['poseidon','Teseu','M','Filho de Poseidon na tradição de Trezena; vencedor do Minotauro.','Baquílides, Ditirambo 17; Plutarco, Vida de Teseu 6','duel','corinth,sword,hoplon,#1f4fa8,bronze',['auraSpd','Caminho de Trezena'],['charge','Investida do Labirinto'],['summon','Cavalos de Poseidon','cav']],
['hades','Orfeu','M','Desceu ao Hades e comoveu Hades e Perséfone com sua lira.','Ovídio, Metamorfoses 10.1-85; Virgílio, Geórgicas 4','myst','laurel,lyre,none,#4a2a6a,robe',['auraRegen','Canto que Acalma'],['fear','Lira do Submundo'],['convert','Encanto de Orfeu']],
['atena','Odisseu','M','Protegido de Atena ao longo da Odisseia; idealizou o Cavalo de Troia.','Homero, Odisseia 13; Virgílio, Eneida 2','cmd','pilos,spear,round,#6a5a30,leather',['auraRange','Astúcia de Ítaca'],['reveal','Olhos de Atena'],['summon','Cavalo de Troia','inf']],
['hermes','Autólico','M','Filho de Hermes, avô de Odisseu, mestre dos furtos.','Homero, Odisseia 19.394-398; Apolodoro 1.9.16','skir','petasos,xiphos,none,#c88a2a,tunic',['dodge','Pés de Hermes'],['gold','Furto de Autólico'],['haste','Sandálias Aladas']],
['ares','Pentesileia','M','Rainha amazona, filha de Ares, lutou em Troia.','Etiópida (resumo de Proclo); Quinto de Esmirna, Pós-Homéricas 1','duel','crest,dane,pelta,#8a1a12,scale,f',['auraAtk','Sangue de Ares'],['berserk','Fúria Amazona'],['nova','Machado Bipene','quake']],
['apolo','Heitor','M','Protegido por Apolo, que o defendeu com a égide na Ilíada.','Homero, Ilíada 15.220-262 e 15.308','tank','corinth,spear,hoplon,#7a3a12,bronze',['auraArm','Muralha de Troia'],['shield','Égide de Apolo'],['heal','Cura de Apolo']],
['dioniso','Ariadne','M','Esposa de Dioniso, que a tornou imortal.','Hesíodo, Teogonia 947-949; Ovídio, Fastos 3.459','myst','ivy,thyrsus,none,#6a2a7a,robe,f',['favor','Coroa de Ariadne'],['slow','Videiras de Naxos'],['dot','Frenesi das Mênades','curse']],
['hefesto','Aquiles','M','Lutou com a armadura forjada por Hefesto.','Homero, Ilíada 18.468-617; Estácio, Aquileida 1','duel','crest,spear,hoplon,#c0a030,bronze',['thorns','Escudo de Aquiles'],['charge','Ira de Aquiles'],['invuln','Pele Invulnerável']],
['artemis','Atalanta','M','Caçadora consagrada a Ártemis; participou da caça ao javali de Cálidon.','Apolodoro 3.9.2; Ovídio, Metamorfoses 8.317','hunt','braid,bow,none,#3a6a2a,tunic,f',['crit','Flecha de Ártemis'],['haste','Corrida de Atalanta'],['strike','Javali de Cálidon','bolt']],
['heracles','Iolau','M','Sobrinho e companheiro de Héracles; cauterizou as cabeças da Hidra.','Apolodoro 2.5.2; Eurípides, Heráclidas','cmd','lion,club,round,#a06a20,leather',['selfRegen','Juventude Renovada'],['dot','Tocha da Hidra','meteor'],['rally','Companheiro de Héracles']],
['hestia','Eneias','M','Levou de Troia os Penates e o fogo sagrado de Vesta (Héstia).','Virgílio, Eneida 2.293-297','cmd','crest,spear,oval,#8a6a2a,bronze',['auraBld','Lar Sagrado'],['repair','Fogo de Vesta'],['summon','Fundação de Lavínio','inf']],
['cronos','Quíron','M','Centauro filho de Cronos, mestre de heróis como Aquiles.','Apolodoro 1.2.4; Píndaro, Pítica 3','hunt','laurel,bow,none,#5a4a2a,robe',['auraRegen','Medicina de Quíron'],['strike','Flecha do Centauro','bolt'],['heal','Sabedoria de Quíron']],
['gaia','Anteu','M','Filho de Gaia, invencível enquanto tocava a terra.','Apolodoro 2.5.11; Píndaro, Ístmica 4','tank','bare,club,none,#5a3a1a,bare',['selfRegen','Força da Terra'],['nova','Abraço de Anteu','quake'],['invuln','Toque de Gaia']],
// ---------------- EGÍPCIOS ----------------
['ra','Ramsés II','H','Usava o título "Filho de Rá"; celebrou Qadesh em seus templos.','Poema de Qadesh (Abu Simbel, Luxor); Encyclopaedia Britannica','cmd','khepresh,khopesh,none,#1f4fa8,gold',['auraAtk','Filho de Rá'],['charge','Carga de Qadesh'],['nova','Disco Solar','meteor']],
['isis','Cleópatra VII','H','Apresentava-se publicamente como a "Nova Ísis".','Plutarco, Vida de Antônio 54','myst','vulture,ankh,none,#2a8a8a,white,f',['favor','Nova Ísis'],['heal','Lágrimas de Ísis'],['convert','Encanto da Rainha']],
['set','Seti I','H','Seu nome significa "o de Set"; faraó guerreiro da 19ª dinastia.','Encyclopaedia Britannica; relevos de batalha de Karnak','duel','nemesR,khopesh,none,#8a2a1a,scale',['fearAura','Fúria do Deserto'],['dot','Tempestade de Areia','wind'],['berserk','Força de Set']],
['osiris','Ikhernofret','H','Tesoureiro de Senusret III que organizou os Mistérios de Osíris em Abidos.','Estela de Ikhernofret, Museu Egípcio de Berlim (ÄM 1204)','myst','shaved,staff,none,#3a6a3a,white',['auraRegen','Mistérios de Abidos'],['shield','Proteção do Djed'],['summon','Renascidos de Osíris','inf']],
['bast','Osorkon II','H','Rei bubastita que ampliou o templo de Bastet em Bubástis.','É. Naville, Bubastis (1891); Encyclopaedia Britannica','skir','nemes,khopesh,round,#c8a030,tunic',['dodge','Agilidade de Bastet'],['eco','Festival de Bubástis'],['haste','Garras de Bastet']],
['anubis','Tutancâmon','T','Seu tesouro funerário era guardado pelo santuário de Anúbis.','Objeto Carter 261, Museu Egípcio do Cairo','hunt','nemesB,bow,none,#2a2a3a,gold',['auraArm','Guardião da Necrópole'],['strike','Arco Real','bolt'],['fear','Chacal de Anúbis']],
['sekhmet','Amenhotep III','H','Encomendou centenas de estátuas de Sekhmet.','Templo de Mut em Karnak; The Metropolitan Museum of Art','cmd','khepresh,mace,none,#a02a1a,gold',['auraAtk','Olho de Rá'],['dot','Hálito de Sekhmet','curse'],['heal','Sekhmet Apaziguada']],
['hator','Hatshepsut','H','Construiu a capela de Hator em Deir el-Bahari.','Templo de Deir el-Bahari; The Metropolitan Museum of Art','cmd','nemes,staff,none,#c8902a,white,f',['auraGather','Expedição a Punt'],['gold','Tesouros de Punt'],['rally','Filha de Amon']],
['horus','Narmer','H','Rei-Hórus da unificação do Egito.','Paleta de Narmer, Museu Egípcio do Cairo (CG 14716)','duel','hedjet,mace,none,#e8e0c8,tunic',['crit','Olho de Hórus'],['charge','Unificação'],['stun','Clava de Narmer']],
['thot','Imhotep','H','Arquiteto de Djoser; mais tarde venerado e associado a Thot.','Encyclopaedia Britannica; tradição do período ptolomaico','myst','shaved,staff,none,#2a5a8a,white',['auraBld','Arquiteto de Saqqara'],['repair','Escriba de Thot'],['favor','Sabedoria de Thot']],
['amon','Tutmés III','H','Faraó guerreiro que registrou suas campanhas a Amon em Karnak.','Anais de Tutmés III, Templo de Karnak','cmd','khepresh,khopesh,oval,#2a3a8a,scale',['auraArm','Campanha de Megido'],['rally','Ordem de Amon'],['summon','Exército de Tebas','inf']],
['hapi','Amenemhat III','H','Seu reinado registrou as cheias do Nilo em Semna e fez obras no Faium.','Inscrições de cheia de Semna; Encyclopaedia Britannica','myst','nemes,staff,none,#2a7a8a,white',['auraGather','Cheia Abundante'],['eco','Canais do Faium'],['slow','Inundação']],
['aton','Aquenáton','H','Faraó que elevou Aton a divindade central.','Grande Hino a Aton (tumba de Ay, Amarna); Encyclopaedia Britannica','myst','khepresh,ankh,none,#e8b030,white',['favor','Raios de Aton'],['nova','Disco de Aton','meteor'],['heal','Luz que Dá Vida']],
['maat','Rekhmire','H','Vizir; os vizires portavam o título de "sacerdote de Maat".','Tumba TT100, Tebas ("Deveres do Vizir")','cmd','shaved,staff,none,#e8e0c8,white',['auraArm','Lei do Vizir'],['stun','Julgamento'],['shield','Equilíbrio de Maat']],
// ---------------- NÓRDICOS ----------------
['odin','Ívar, o Sem-Ossos','L','Líder do Grande Exército; os filhos de Ragnar levavam o estandarte do corvo, ave de Odin.','Crônica Anglo-Saxã (878); Anais de São Neots','cmd','vhelm,axe,round,#1a1a2a,mail',['auraAtk','Estandarte do Corvo'],['reveal','Corvos de Odin'],['rally','Grande Exército']],
['thor','Þjálfi','M','Servo e companheiro de viagem de Thor.','Edda em prosa, Gylfaginning 44-47','skir','bare,hammer,round,#6a3a1a,leather',['auraSpd','Corredor de Thor'],['strike','Eco do Mjölnir','bolt'],['nova','Trovão de Thor','bolt']],
['loki','Sigurd','M','O ouro de Andvari, tomado por Loki, dá início à saga de Sigurd.','Reginsmál; Saga dos Volsungos 14','duel','vhelm,sword,kite,#8a1a12,mail',['vsMyth','Matador de Fáfnir'],['gold','Ouro de Andvari'],['invuln','Sangue do Dragão']],
['freya','Óttar','M','Protegido de Freyja, que o transforma no javali Hildisvíni.','Hyndluljóð','tank','boar,spear,round,#a06a2a,mail',['thorns','Javali Hildisvíni'],['shield','Favor de Freyja'],['summon','Escolhidos de Fólkvangr','inf']],
['heimdall','Jarl','M','Filho de Ríg (Heimdall) e ancestral dos nobres.','Rígsþula','cmd','vhelm,sword,round,#c0c0c8,mail',['auraRange','Vigia de Bifröst'],['reveal','Visão de Heimdall'],['rally','Gjallarhorn']],
['forseti','Radbod','H','Rei dos frísios; a ilha de Fositesland era santuário de Fosite.','Alcuíno, Vida de Willibrord 10','tank','crown,spear,round,#2a5a3a,mail',['auraArm','Lei Frísia'],['stun','Julgamento de Forseti'],['shield','Ilha Sagrada']],
['skadi','Sæmingr','M','Filho de Skaði e Odin, ancestral dos jarls de Hlaðir.','Heimskringla, Saga dos Ynglingos 8','hunt','wolf,bow,none,#e0e8f0,leather',['crit','Caçador da Neve'],['slow','Nevasca'],['stun','Inverno de Skaði']],
['njord','Egill Skallagrímsson','L','Invocou Freyr e Njörðr em sua maldição contra o rei Érico.','Saga de Egill, cap. 56','duel','vhelm,axe,round,#2a4a6a,mail',['lifesteal','Poeta-Guerreiro'],['fear','Poste de Insulto'],['nova','Ira dos Mares','wind']],
['tyr','Harigast','H','O capacete de Negau B traz "harigasti teiwa", lido como dedicatória a Teiwaz (Týr); leitura acadêmica debatida.','Capacete de Negau B, Kunsthistorisches Museum Wien','tank','negau,spear,round,#5a4a2a,mail',['fearAura','Juramento de Týr'],['shield','Mão de Týr'],['berserk','Lança de Teiwaz']],
['hel','Hermóðr','M','Cavalgou até o reino de Hel para pedir o retorno de Baldr.','Edda em prosa, Gylfaginning 49','skir','vhelm,sword,none,#3a3a4a,mail',['dodge','Montaria de Sleipnir'],['haste','Cavalgada a Hel'],['heal','Pedido a Hel']],
['vidar','Amleth','T','Associação temática: o vingador silencioso do pai, como Víðarr vinga Odin.','Saxo Gramático, Gesta Danorum 3-4; Völuspá 55','duel','bare,sword,none,#2a2a2a,leather',['crit','Silêncio do Vingador'],['charge','Vingança'],['strike','Sapato de Víðarr','bolt']],
['idun','Bragi Boddason','T','Escaldo histórico; o deus Bragi, marido de Iðunn, é provavelmente sua deificação.','Edda em prosa, Gylfaginning 26; Skáldskaparmál','myst','bare,lyre,none,#4a7a2a,robe',['auraRegen','Maçãs da Juventude'],['heal','Canto de Bragi'],['rally','Poema Heroico']],
['surtr','Ingólfr Arnarson','T','Associação regional: primeiro colono da Islândia, terra de vulcões onde Surtr nomeia Surtshellir e Surtsey.','Landnámabók; Völuspá 52','tank','vhelm,dane,none,#8a2a0a,mail',['auraBld','Terra de Fogo'],['dot','Lava','meteor'],['nova','Espada Flamejante','meteor']],
['ymir','Starkaðr','L','Descendente de gigantes (neto de um gigante de oito braços).','Saga de Gautrek 7; Saxo Gramático, Gesta Danorum 6','tank','bare,dane,none,#4a4a3a,leather',['selfRegen','Sangue de Gigante'],['nova','Força dos Jötnar','quake'],['berserk','Três Vidas de Starkaðr']],
// ---------------- ASTECAS ----------------
['huitzi','Tenoch','L','Conduziu os mexicas, guiados por Huitzilopochtli, à fundação de Tenochtitlan.','Códice Mendoza, fólio 2r','cmd','eagle,club,chimalli,#2a6aa8,cotton',['auraAtk','Águia sobre o Nopal'],['rally','Guerra Florida'],['summon','Guerreiros Águia','inf']],
['quetzal','Topiltzin Quetzalcóatl','L','Governante tolteca de Tula identificado com Quetzalcóatl.','Anales de Cuauhtitlan; Códice Florentino, livro 3','myst','plume,staff,none,#2a8a5a,cotton',['favor','Serpente Emplumada'],['heal','Sabedoria Tolteca'],['haste','Vento de Ehécatl']],
['tezca','Huémac','L','Rei de Tula enganado por Tezcatlipoca.','Códice Florentino, livro 3','duel','jaguar,club,chimalli,#1a1a1a,cotton',['fearAura','Espelho Fumegante'],['fear','Ilusão de Tezcatlipoca'],['drain','Noite e Vento']],
['tlaloc','Ahuítzotl','H','Inaugurou o aqueduto de Acuecuexatl com oferendas às divindades da água.','Diego Durán, Historia de las Indias, caps. 48-49','cmd','plume,club,chimalli,#2a6a8a,cotton',['auraGather','Chuva Fértil'],['slow','Enchente de Acuecuexatl'],['strike','Raio de Tláloc','bolt']],
['xochi','Macuilxochitzin','T','Associação temática: poetisa mexica cujo canto sobrevive; Xochiquetzal rege flores e artes.','M. León-Portilla, Quince poetas del mundo náhuatl','myst','flowers,staff,none,#c84a8a,cotton,f',['auraRegen','Canto Florido'],['eco','Ofício das Artes'],['convert','Encanto das Flores']],
['chalchi','Chimalpopoca','T','Associação temática: obteve água de Chapultepec para Tenochtitlan.','Diego Durán, Historia de las Indias, cap. 9','cmd','plume,club,chimalli,#2a8a6a,cotton',['auraGather','Água de Chapultepec'],['heal','Saia de Jade'],['slow','Correnteza']],
['mictlan','Moctezuma II','T','Tentou fugir para Cincalco, entrada do mundo dos mortos.','Diego Durán, Historia de las Indias, cap. 67','cmd','xiuhuitzolli,club,chimalli,#2a5aa8,cotton',['fearAura','Senhor de Tenochtitlan'],['summon','Ossos de Mictlan','inf'],['drain','Nove Níveis de Mictlan']],
['xipe','Tlahuicole','L','Guerreiro tlaxcalteca que lutou no sacrifício gladiatório da festa de Xipe Totec.','Diego Muñoz Camargo, Historia de Tlaxcala','duel','bare,club,chimalli,#a0302a,cotton',['thorns','Pedra Temalácatl'],['berserk','Último Combate'],['nova','Pele Renovada','quake']],
['tonatiuh','Cuauhtémoc','T','Associação temática: seu nome é "águia que desce"; a águia era ave do Sol.','Códice Florentino, livro 12','skir','eagle,club,chimalli,#c8a030,cotton',['auraSpd','Ordem das Águias'],['charge','Mergulho da Águia'],['nova','Quinto Sol','meteor']],
['coyol','Axayácatl','H','A Pedra de Coyolxauhqui do Templo Mayor data de seu governo.','Projeto Templo Mayor (INAH), fase IVb','duel','plume,club,chimalli,#8a8ac8,cotton',['vsBld','Conquistador de Tlatelolco'],['strike','Golpe Lunar','bolt'],['fear','Queda de Coyolxauhqui']],
['tepeyollotl','Tlacaélel','T','Associação temática: arquiteto do poder militar mexica e das ordens guerreiras águia e jaguar.','Diego Durán, Historia de las Indias, caps. 10-30','tank','jaguar,club,chimalli,#c88a2a,cotton',['auraArm','Ordem Jaguar'],['nova','Rugido da Montanha','quake'],['shield','Coração da Montanha']],
['centeotl','Moctezuma I','T','Associação temática: enfrentou a grande fome do ano Um Coelho (1454).','Diego Durán, Historia de las Indias, cap. 30','cmd','xiuhuitzolli,club,chimalli,#c8b030,cotton',['auraGather','Celeiros de Ilhuicamina'],['gold','Milho dos Celeiros'],['heal','Colheita de Centéotl']],
['ometeotl','Nezahualcóyotl','H','Rei-poeta de Texcoco; honrou o "Senhor do Perto e do Junto" (Tloque Nahuaque).','Fernando de Alva Ixtlilxóchitl, Historia de la nación chichimeca','myst','xiuhuitzolli,staff,none,#e8e0c8,cotton',['favor','Canto do Senhor Dual'],['reveal','Sabedoria de Texcoco'],['shield','Dualidade']],
['tlaltecuhtli','Itzcóatl','T','Associação temática: refundou o poder mexica após vencer Azcapotzalco.','Diego Durán, Historia de las Indias, caps. 8-11','tank','jaguar,club,chimalli,#5a3a2a,cotton',['selfRegen','Pele da Terra'],['nova','Mandíbulas da Terra','quake'],['stun','Terra que Devora']],
// ---------------- JAPONESES ----------------
['amaterasu','Imperador Jimmu','L','Primeiro imperador, descendente de Amaterasu; guiado pelo corvo Yatagarasu.','Kojiki; Nihon Shoki, livro 3','cmd','mizura,sword,none,#e8e0c8,white',['auraAtk','Linhagem do Sol'],['reveal','Corvo Yatagarasu'],['nova','Espelho Yata','meteor']],
['susanoo','Yamato Takeru','L','Empunhou a Kusanagi, espada que Susanoo tirou da serpente Orochi.','Kojiki, livro 2','duel','mizura,katana,none,#5a2a7a,lamellar',['crit','Kusanagi'],['dot','Campo em Chamas','meteor'],['nova','Ira de Susanoo','wind']],
['izanagi','Abe no Seimei','T','Associação temática: mestre de ritos de purificação, que remontam ao misogi de Izanagi.','Konjaku Monogatarishū; Kojiki (purificação de Izanagi)','myst','eboshi,fan,none,#e8e8f0,robe',['auraRegen','Misogi'],['fear','Exorcismo'],['stun','Selo do Pentagrama']],
['hachiman','Minamoto no Yoshiie','H','Conhecido como Hachiman Tarō, "primogênito de Hachiman".','Mutsu Waki; Encyclopaedia Britannica','hunt','kabuto,bow,none,#8a1a12,lamellar',['auraRange','Primogênito de Hachiman'],['strike','Flecha de Yoshiie','bolt'],['rally','Deus da Guerra']],
['inari','Sanjō Munechika','L','Forjou a espada Kogitsunemaru com a ajuda de Inari.','Peça de nō "Kokaji"','cmd','eboshi,katana,none,#c84a2a,robe',['auraGather','Arroz de Inari'],['summon','Raposas Kitsune','inf'],['rally','Kogitsunemaru']],
['ebisu','Kinokuniya Bunzaemon','T','Associação temática: comerciante do período Edo; Ebisu protege pescadores e comerciantes.','Tradição popular de Edo; Encyclopaedia Britannica (Ebisu)','myst','eboshi,fan,none,#2a6a8a,robe',['auraGather','Sorte do Pescador'],['gold','Grande Pesca'],['eco','Mercado de Nishinomiya']],
['raijin','Sugawara no Michizane','L','Após a morte, foi associado a raios e venerado como Tenjin.','Kitano Tenjin Engi Emaki','myst','eboshi,fan,none,#2a2a6a,robe',['favor','Tenjin'],['strike','Raio de Kitano','bolt'],['dot','Tempestade de Raijin','bolt']],
['fujin','Hōjō Tokimune','H','Regente durante os "ventos divinos" que dispersaram as frotas mongóis.','Mōko Shūrai Ekotoba; Encyclopaedia Britannica','cmd','kabuto,naginata,none,#2a5a3a,lamellar',['auraArm','Muralha de Hakata'],['slow','Kamikaze'],['nova','Saco de Ventos de Fūjin','wind']],
['ryujin','Fujiwara no Hidesato','L','Como Tawara Tōda, ajudou o Rei Dragão do lago Biwa.','Tawara Tōda Monogatari (otogizōshi)','hunt','kabuto,bow,none,#2a6a6a,lamellar',['vsMyth','Matador da Centopeia'],['strike','Flecha Sagrada','bolt'],['heal','Dádivas do Palácio do Dragão']],
['tsukuyomi','Princesa Kaguya','T','Associação temática: a princesa vinda da Lua.','Taketori Monogatari','myst','longhair,fan,none,#c8c8e8,robe,f',['dodge','Luz da Lua'],['slow','Noite Lunar'],['fear','Corte da Lua']],
['bishamon','Uesugi Kenshin','H','Devoto de Bishamonten; seu estandarte trazia o ideograma 毘.','Encyclopaedia Britannica; Museu Uesugi (Yonezawa)','cmd','hood,katana,none,#1a1a2a,lamellar',['auraAtk','Estandarte 毘'],['charge','Investida de Kawanakajima'],['shield','Proteção de Bishamon']],
['benzaiten','Taira no Tsunemasa','L','Tocou biwa para Benzaiten no santuário de Chikubushima.','Heike Monogatari, cap. 7','myst','eboshi,lyre,none,#8a2a6a,robe',['favor','Biwa de Seizan'],['heal','Melodia de Chikubushima'],['convert','Encanto de Benzaiten']],
['takemikazuchi','Tsukahara Bokuden','H','Espadachim de Kashima, santuário de Takemikazuchi.','Kashima Shintō-ryū; Encyclopaedia Britannica','duel','topknot,katana,none,#3a3a3a,robe',['lifesteal','Mestre de Kashima'],['strike','Hitotsu no Tachi','bolt'],['invuln','Vencer sem Espada']],
['izanami','Ono no Takamura','T','Associação temática: a lenda diz que servia ao rei do submundo pelo poço de Rokudō Chinnōji.','Konjaku Monogatarishū; templo Rokudō Chinnōji (Quioto)','myst','eboshi,staff,none,#3a1a3a,robe',['fearAura','Poço de Rokudō'],['drain','Portão de Yomi'],['summon','Mensageiros do Submundo','inf']],
// ---------------- HINDUS ----------------
['shiva','Rajaraja Chola I','H','Construiu o grande templo Brihadisvara dedicado a Shiva.','UNESCO, Grandes Templos Chola Vivos','cmd','mukut,sword,round,#c8902a,gold',['auraBld','Templo de Thanjavur'],['rally','Exército Chola'],['nova','Dança de Naṭarāja','quake']],
['vishnu','Krishnadevaraya','H','Imperador de Vijayanagara, devoto de Venkateshvara (Vishnu).','Encyclopaedia Britannica; estátuas de Tirumala','cmd','mukut,sword,round,#2a4aa8,gold',['auraArm','Devoto de Venkateshvara'],['shield','Concha de Vishnu'],['rally','Império de Vijayanagara']],
['brahma','Vishvamitra','M','Brahma lhe concede o título de brahmarshi; mestre de Rama.','Ramayana, Bala Kanda 65','myst','jata,staff,none,#e8b030,robe',['favor','Brahmarshi'],['strike','Armas Divinas','bolt'],['summon','Céu de Trishanku','inf']],
['ganesha','Vyasa','M','A tradição diz que Ganesha escreveu o Mahabharata ditado por Vyasa.','Mahabharata, Adi Parva (tradição)','myst','jata,staff,none,#c86a2a,robe',['auraSpd','Removedor de Obstáculos'],['reveal','Visão de Vyasa'],['heal','Bênção de Ganesha']],
['parvati','Savitri','T','Associação temática: exemplo de devoção que vence até Yama.','Mahabharata, Vana Parva (Savitri e Satyavan)','myst','longhair,staff,none,#c82a5a,robe,f',['auraRegen','Devoção de Savitri'],['heal','Voto Sagrado'],['shield','Diálogo com Yama']],
['surya','Karna','M','Filho de Surya, nascido com armadura e brincos solares.','Mahabharata, Adi Parva','hunt','mukut,bow,none,#e8a030,gold',['thorns','Kavacha Solar'],['strike','Vasavi Shakti','bolt'],['nova','Brilho de Surya','meteor']],
['hanuman','Bhima','M','Irmão de Hanuman (ambos filhos de Vayu); os dois se encontram na floresta.','Mahabharata, Vana Parva','tank','bare,gada,none,#8a3a1a,bare',['selfRegen','Filho do Vento'],['nova','Maça de Bhima','quake'],['berserk','Força de Hanuman']],
['agni','Dhrishtadyumna','M','Nasceu do fogo sacrificial de Drupada.','Mahabharata, Adi Parva','cmd','mukut,sword,round,#c83a1a,gold',['auraAtk','Nascido do Fogo'],['dot','Chamas de Agni','meteor'],['rally','Comandante dos Pandavas']],
['durga','Shivaji','H','Devoto de Bhavani, forma de Durga, segundo a tradição da espada Bhavani.','Encyclopaedia Britannica; tradição do templo de Tuljapur','skir','turban,sword,round,#e87a1a,leather',['dodge','Guerra nas Montanhas'],['charge','Ataque Noturno'],['nova','Espada Bhavani','wind']],
['varuna','Nala','M','Construiu a ponte para Lanka quando o oceano (Varuna) permitiu a travessia.','Ramayana, Yuddha Kanda 22','tank','bare,hammer,none,#2a6a8a,bare',['auraBld','Ponte de Nala'],['repair','Pedras que Flutuam'],['slow','Mar de Varuna']],
['indra','Arjuna','M','Filho de Indra, arqueiro do Gandiva.','Mahabharata, Adi Parva','hunt','mukut,bow,none,#2a4a8a,gold',['crit','Gandiva'],['strike','Flechas de Arjuna','bolt'],['dot','Vajra de Indra','bolt']],
['lakshmi','Rani Lakshmibai','T','Associação temática: a rainha de Jhansi, cujo nome homenageia Lakshmi.','Encyclopaedia Britannica','skir','turban,sword,round,#c8302a,leather,f',['auraGather','Prosperidade'],['gold','Tesouro de Jhansi'],['charge','Rainha de Jhansi']],
['kali','Pratapaditya','T','Associação temática: rei de Jessore ligado na tradição bengali ao templo de Kali Jeshoreshwari.','Tradição bengali (Jeshoreshwari); Encyclopaedia Britannica (Jessore)','duel','turban,sword,round,#1a1a3a,leather',['fearAura','Fúria de Kali'],['drain','Sede de Kali'],['berserk','Dança de Kali']],
['krishna','Satyaki','M','Discípulo e aliado de Krishna na guerra de Kurukshetra.','Mahabharata, Drona Parva','duel','mukut,sword,round,#2a8a8a,gold',['lifesteal','Discípulo de Krishna'],['charge','Carro de Satyaki'],['nova','Sudarshana Chakra','wind']],
// ---------------- CELTAS ----------------
['dagda','Fionn mac Cumhaill','T','Associação temática: herói maior da tradição irlandesa; abundância e banquete, domínios do Dagda.','Ciclo Feniano (Acallam na Senórach)','cmd','torc,spear,targe,#2a6a2a,tunic',['auraRegen','Caldeirão do Dagda'],['nova','Clava do Dagda','quake'],['heal','Banquete Sem Fim']],
['lugh','Cú Chulainn','M','Filho de Lugh.','Compert Con Culainn; Táin Bó Cúailnge','duel','torc,spear,targe,#3a5a2a,tunic',['crit','Gáe Bolga'],['berserk','Ríastrad'],['strike','Lança de Lugh','bolt']],
['morrigan','Brian Boru','L','Nas narrativas da batalha de Clontarf, a Badb (aspecto da Morrígan) paira sobre os combatentes.','Cogad Gáedel re Gallaib','cmd','crown,sword,targe,#2a2a4a,mail',['fearAura','Corvo de Batalha'],['reveal','Profecia da Morrígan'],['rally','Clontarf']],
['cernunnos','Vercingetórix','T','Associação temática: líder gaulês; Cernunnos é deus gaulês (Caldeirão de Gundestrup).','Júlio César, De Bello Gallico 7; Caldeirão de Gundestrup (Museu Nacional da Dinamarca)','cmd','wingh,sword,oval,#6a4a2a,mail',['auraSpd','Senhor dos Animais'],['summon','Cervos e Lobos','cav'],['rally','Alésia']],
['brigid','Brígida de Kildare','L','A chama perpétua de Kildare e a festa de Imbolc ligam a deusa e a santa.','Cogitosus, Vida de Brígida; Geraldo de Gales, Topographia Hibernica','myst','hood,staff,none,#e8e0c8,robe,f',['auraRegen','Chama de Kildare'],['heal','Manto de Brígida'],['shield','Fogo Sagrado']],
['ogma','Amergin','T','Associação temática: poeta dos milésios; Ogma (Ogmios) prende os ouvintes com correntes da língua.','Lebor Gabála Érenn; Luciano, Héracles 1-6','myst','torc,staff,none,#5a4a8a,robe',['favor','Ogham'],['slow','Canto de Amergin'],['stun','Correntes de Ogmios']],
['belenus','Breno','T','Associação temática: chefe gaulês que saqueou Roma; Belenus é deus solar gaulês.','Tito Lívio, História de Roma 5.38-48','duel','wingh,sword,oval,#c8902a,mail',['vsBld','Saque de Roma'],['strike','Vae Victis','bolt'],['nova','Fogo de Beltane','meteor']],
['epona','Cômio','T','Associação temática: chefe e cavaleiro atrébate; Epona era protetora dos cavalos e da cavalaria.','Júlio César, De Bello Gallico','skir','torc,spear,oval,#8a6a2a,tunic',['dodge','Cavaleiro Gaulês'],['charge','Carga da Cavalaria'],['haste','Égua de Epona']],
['manannan','Bran mac Febail','M','Encontra Manannán sobre o mar durante sua viagem.','Imram Brain','hunt','torc,bow,none,#2a6a8a,tunic',['selfRegen','Ilha das Mulheres'],['slow','Névoa de Manannán'],['summon','Cavalos do Mar','cav']],
['taranis','Ambiórix','T','Associação temática: chefe dos eburões; Lucano cita Taranis entre os deuses gauleses.','Júlio César, De Bello Gallico 5-6; Lucano, Farsália 1.444','duel','wingh,sword,oval,#3a3a6a,mail',['auraAtk','Roda de Taranis'],['strike','Raio Celta','bolt'],['dot','Tempestade de Taranis','bolt']],
['nuada','Lludd Llaw Eraint','L','Rei lendário galês, cognato de Nuada (Nodens).','Cyfranc Lludd a Llefelys','tank','crown,sword,targe,#c0c0c8,mail',['auraArm','Mão de Prata'],['shield','Rei dos Tuatha'],['strike','Espada da Luz','bolt']],
['goibniu','Culann','M','Ferreiro do Ulster, dono do cão que Cú Chulainn matou.','Táin Bó Cúailnge (Macgnímrada)','tank','bare,hammer,none,#5a3a1a,leather',['auraRegen','Festa de Goibniu'],['repair','Forja de Culann'],['summon','Cão de Culann','inf']],
['danu','Nemed','T','Associação temática: líder de uma das invasões míticas da Irlanda.','Lebor Gabála Érenn','cmd','torc,spear,targe,#2a5a3a,tunic',['auraGather','Terra Nova'],['eco','Clareiras de Nemed'],['heal','Mãe dos Deuses']],
['arawn','Pwyll','M','Trocou de lugar com Arawn, rei de Annwn, por um ano.','Mabinogi, Pwyll Pendefig Dyfed','duel','crown,sword,round,#2a2a2a,mail',['lifesteal','Senhor de Annwn'],['summon','Cães de Annwn','inf'],['drain','Um Golpe Só']],
// ---------------- IORUBÁS ----------------
['xango','Oranmiyan','L','Fundador de Oyó e pai de Xangô segundo as tradições de Oyó.','S. Johnson, The History of the Yorubas (1921); tradições de Ifé e Oyó','cmd','ade,sword,round,#c8302a,white',['auraAtk','Opa de Oranmiyan'],['strike','Pedra de Raio','bolt'],['rally','Fundação de Oyó']],
['ogum','Onirê, filho de Ogum','L','A tradição conta que Ogum tomou Irê e pôs o próprio filho no trono.','Tradição oral de Irê-Ekiti; Encyclopedia of African Religion (SAGE)','duel','fila,sword,round,#2a4a8a,white',['crit','Ferro de Ogum'],['charge','Abrir Caminhos'],['nova','Guerra de Irê','quake']],
['iemanja','Lisabi','T','Associação regional: herói dos egbás de Abeokuta, onde está o santuário principal de Iemanjá.','Encyclopedia of African Religion (SAGE), verbete Yemonja; tradição egbá','cmd','fila,sword,round,#2a6aa8,white',['auraGather','Rio Ogun'],['heal','Águas de Iemanjá'],['slow','Maré']],
['oxala','Obameri','L','Celebrado com Obatalá no festival Ìtàpá de Ifé.','Tradição de Ilé-Ifẹ̀ (festival Ìtàpá)','tank','ade,staff,round,#e8e8e8,white',['auraArm','Pano Branco'],['shield','Paz de Oxalá'],['heal','Ìtàpá']],
['oxum','Larooye','L','Fundador de Oxogbô; selou um pacto de proteção com Oxum.','UNESCO, Bosque Sagrado de Osun-Osogbo (nº 1118)','cmd','ade,sword,round,#e8b030,white',['auraGather','Pacto do Bosque'],['heal','Água de Oxum'],['gold','Mercado de Ontoto']],
['oxossi','Sopasan','L','Ancestral dos reis de Ketu, terra que o candomblé associa a Oxóssi.','Tradições de Ifé (dinastia de Ketu); estudos sobre o candomblé Ketu','hunt','fila,bow,none,#2a6a3a,white',['crit','Ofá'],['strike','Flecha Única','bolt'],['summon','Caçadores de Ketu','arc']],
['oya','Seh-Dong-Hong-Beh','T','Associação temática: general das Agojie do Daomé; Oyá é a orixá guerreira dos ventos.','Relatos de 1851 (ataque a Abeokuta); Encyclopaedia Britannica (Agojie)','skir','headwrap,sword,none,#8a2a1a,white,f',['auraSpd','Ventos de Oyá'],['dot','Tempestade de Oyá','wind'],['fear','Eguns']],
['ossaim','Elesije','T','Associação temática: um dos dezesseis anciãos de Ifé; Ossaim rege as folhas e a cura.','Tradições de Ilé-Ifẹ̀ (Ooye Merindinlogun)','myst','fila,staff,none,#2a7a2a,white',['auraRegen','Folhas Sagradas'],['heal','Ewé de Ossaim'],['slow','Veneno da Mata']],
['exu','Bashorun Gaa','T','Associação temática: ministro de Oyó famoso pela astúcia; Exu rege encruzilhadas e trocas.','S. Johnson, The History of the Yorubas (1921)','skir','fila,club,none,#1a1a1a,white',['dodge','Encruzilhada'],['gold','Troca de Exu'],['convert','Palavra de Exu']],
['oxumare','Dakodonu','T','Associação temática: rei do Daomé; a serpente-arco-íris tem paralelo no vodum Dan.','História do Reino do Daomé (tradições de Abomé)','skir','fila,spear,none,#2a8a6a,white',['auraSpd','Arco-Íris'],['haste','Serpente que Circula'],['heal','Renovação']],
['obaluaie','Kpengla','T','Associação temática: rei do Daomé que morreu de varíola, doença ligada a Sakpata/Obaluaiê.','E. Soumonni, Disease, religion and medicine (2012)','tank','straw,staff,none,#8a6a3a,white',['thorns','Palha de Obaluaiê'],['dot','Doença','curse'],['heal','Cura de Obaluaiê']],
['oba','Moremi Ajasoro','T','Associação temática: heroína de Ifé; Obá é a orixá guerreira, esposa de Xangô.','Tradições de Ilé-Ifẹ̀ (festival Edi)','duel','headwrap,sword,round,#c84a2a,white,f',['lifesteal','Coragem de Moremi'],['berserk','Guerreira de Obá'],['fear','Festival Edi']],
['nana','Hangbe','T','Associação temática: rainha do Daomé; Nanã é a orixá mais antiga, das águas paradas.','História do Reino do Daomé','myst','headwrap,staff,none,#6a2a6a,white,f',['auraArm','Lama Primordial'],['slow','Pântano de Nanã'],['summon','Ancestrais','inf']],
['orunmila','Setilu','L','Segundo Johnson, o menino cego Setilu teria difundido a adivinhação de Ifá.','S. Johnson, The History of the Yorubas (1921)','myst','fila,staff,none,#3a7a3a,white',['favor','Ọpọ́n Ifá'],['reveal','Odu de Ifá'],['shield','Destino Revelado']]
];

/* ======================= p107: HERÓIS DIVINOS — regras, bênçãos, aparência, Fortaleza e ficha ======================= */
// ---------- tabela central dos efeitos das bênçãos (A = ativa, S = suprema) ----------
const HB_FX={
 // passivas
 auraAtk:{p:1,v:.12,r:6,d:v=>'Aliados num raio de 6: +'+Math.round(v*100)+'% de ataque.'},
 auraArm:{p:1,v:2,r:6,d:v=>'Aliados num raio de 6: +'+v+' de armadura.'},
 auraSpd:{p:1,v:.12,r:6,d:v=>'Aliados num raio de 6: +'+Math.round(v*100)+'% de velocidade.'},
 auraRegen:{p:1,v:2,r:5,d:v=>'Aliados num raio de 5 recuperam '+v+' de vida por segundo.'},
 auraGather:{p:1,v:.15,r:7,d:v=>'Aldeões num raio de 7 coletam '+Math.round(v*100)+'% mais rápido.'},
 auraRange:{p:1,v:1,r:6,d:v=>'Unidades à distância num raio de 6: +'+v+' de alcance.'},
 auraBld:{p:1,v:4,r:6,d:v=>'Construções aliadas num raio de 6 se reparam '+v+' de vida por segundo.'},
 fearAura:{p:1,v:.12,r:5,d:v=>'Inimigos num raio de 5 causam '+Math.round(v*100)+'% menos dano.'},
 lifesteal:{p:1,v:.15,d:v=>'O herói recupera '+Math.round(v*100)+'% do dano que causa.'},
 crit:{p:1,v:.2,d:v=>Math.round(v*100)+'% de chance de golpe crítico (dano dobrado).'},
 thorns:{p:1,v:.25,d:v=>'Devolve '+Math.round(v*100)+'% do dano corpo a corpo recebido.'},
 selfRegen:{p:1,v:4,d:v=>'O herói recupera '+v+' de vida por segundo.'},
 vsMyth:{p:1,v:1.5,d:v=>'Causa '+Math.round((v-1)*100)+'% mais dano a criaturas míticas.'},
 vsBld:{p:1,v:2,d:v=>'Causa o dobro de dano a construções.'},
 favor:{p:1,v:4,d:v=>'Gera +'+v+' de favor por minuto.'},
 dodge:{p:1,v:.2,d:v=>Math.round(v*100)+'% de chance de esquivar de ataques.'},
 // ativas e supremas (S multiplica a força)
 rally:{v:.25,dur:12,r:7,d:(v,o)=>'Aliados num raio de '+o.r+': +'+Math.round(v*100)+'% de ataque por '+o.dur+' s.'},
 shield:{v:.35,dur:12,r:7,d:(v,o)=>'Aliados num raio de '+o.r+' sofrem '+Math.round(v*100)+'% menos dano por '+o.dur+' s.'},
 heal:{v:120,r:6,d:(v,o)=>'Cura '+v+' de vida dos aliados num raio de '+o.r+'.'},
 charge:{v:60,r:2,d:(v,o)=>'Avança até o inimigo mais próximo (até 10), causa '+v+' de dano em área e atordoa por 1,5 s.'},
 nova:{v:70,r:4,d:(v,o)=>'Causa '+v+' de dano aos inimigos num raio de '+o.r+'.'},
 strike:{v:150,d:(v,o)=>'Causa '+v+' de dano ao inimigo mais próximo (até 9).'},
 stun:{dur:4,r:4,d:(v,o)=>'Paralisa os inimigos num raio de '+o.r+' por '+o.dur+' s.'},
 summon:{n:3,dur:40,d:(v,o)=>'Invoca '+o.n+' guerreiros aliados por '+o.dur+' s.'},
 berserk:{v:.6,dur:10,d:(v,o)=>'O herói ganha +'+Math.round(v*100)+'% de ataque e +30% de velocidade por '+o.dur+' s.'},
 invuln:{dur:6,d:(v,o)=>'O herói não sofre dano por '+o.dur+' s.'},
 drain:{v:50,r:4,d:(v,o)=>'Causa '+v+' de dano a cada inimigo num raio de '+o.r+' e cura o herói pelo total.'},
 fear:{dur:5,r:5,d:(v,o)=>'Inimigos num raio de '+o.r+' fogem por '+o.dur+' s.'},
 slow:{v:.5,dur:10,r:6,d:(v,o)=>'Inimigos num raio de '+o.r+' ficam '+Math.round(v*100)+'% mais lentos por '+o.dur+' s.'},
 dot:{v:15,dur:8,r:3.5,d:(v,o)=>'Área que causa '+v+' de dano por segundo aos inimigos por '+o.dur+' s (raio '+o.r+').'},
 eco:{v:.4,dur:30,r:8,d:(v,o)=>'Aldeões num raio de '+o.r+' coletam +'+Math.round(v*100)+'% por '+o.dur+' s.'},
 gold:{v:150,d:(v,o)=>'Recebe '+v+' de ouro.'},
 repair:{v:300,r:7,d:(v,o)=>'Repara '+v+' de vida das construções aliadas num raio de '+o.r+'.'},
 reveal:{r:14,dur:20,d:(v,o)=>'Revela o mapa num raio de '+o.r+' em volta do herói por '+o.dur+' s.'},
 convert:{n:1,r:5,d:(v,o)=>'Converte '+o.n+' soldado(s) inimigo(s) num raio de '+o.r+' (não afeta heróis nem míticos).'},
 haste:{v:.4,dur:12,r:7,d:(v,o)=>'Aliados num raio de '+o.r+': +'+Math.round(v*100)+'% de velocidade por '+o.dur+' s.'},
 favor_a:{v:25,d:v=>'Recebe '+v+' de favor.'}};
// força da suprema em relação à ativa
function hbOpts(k,slot){const b=HB_FX[k==='favor'&&slot?'favor_a':k];if(!b)return null;const o=Object.assign({},b);if(slot===2){if(o.v!==undefined)o.v=k==='shield'?.55:k==='slow'?.65:k==='berserk'?1:k==='haste'||k==='eco'?o.v*1.75:k==='rally'?.45:Math.round(o.v*(o.v<1?1.8:2.1)*100)/100;if(o.dur)o.dur=Math.round(o.dur*1.5);if(o.r)o.r=o.r+1.5;if(o.n)o.n=o.n*2}return o}
const HB_COST=[0,20,45],HB_CD=[0,45,120];
// ---------- papéis táticos: atributos base de cada herói ----------
const HERO_ROLE={
 duel:{hp:620,atk:30,arm:3,spd:1.75,rate:1.2,rng:0,cost:{f:200,g:260,fav:20},time:34,t:'Duelista: dano alto, defesa baixa'},
 tank:{hp:920,atk:20,arm:7,spd:1.45,rate:1.4,rng:0,cost:{f:260,g:220,fav:20},time:38,t:'Protetor: muita vida e armadura, lento'},
 cmd:{hp:720,atk:23,arm:5,spd:1.6,rate:1.3,rng:0,cost:{f:220,g:260,fav:25},time:36,t:'Comandante: equilibrado, fortalece o exército'},
 hunt:{hp:520,atk:22,arm:2,spd:1.8,rate:1.5,rng:6.5,cost:{f:180,g:260,fav:20},time:32,t:'Caçador: ataca à distância, frágil de perto'},
 myst:{hp:500,atk:15,arm:2,spd:1.6,rate:1.6,rng:5,cost:{f:180,g:240,fav:35},time:32,t:'Místico: pouco combate, bênçãos fortes'},
 skir:{hp:560,atk:24,arm:3,spd:2.1,rate:1.15,rng:0,cost:{f:200,g:230,fav:20},time:30,t:'Batedor: muito rápido, ataca e recua'}};
const HEROES={},HERO_BY_GOD={};
function godEra(civ,god){const c=CIVS[civ];if(!c)return 99;if(c.majors.includes(god))return 2;for(const a in c.minors)if(c.minors[a].includes(god))return +a;return 99}
function godCiv(god){for(const c in CIVS){if(CIVS[c].majors.includes(god))return c;for(const a in CIVS[c].minors)if(CIVS[c].minors[a].includes(god))return c}return null}
// ---------- aparência: peças desenhadas sobre o boneco base (egHum) ----------
const HSK7={greg:['#f4cca4','#d09a70','#8a5a3a'],egito:['#e0a878','#b07a4a','#6a4220'],nord:['#f6d6b6','#d8a882','#8a5a3a'],azt:['#d89a68','#a86a3a','#5a3418'],jap:['#f4d2ae','#d4a47e','#8a5a3a'],hin:['#d8a070','#a8703e','#5a3418'],celt:['#f6d8ba','#d8aa84','#8a5a3a'],ior:['#a86a3e','#7a4620','#3a1e0a']};
const HAIR={greg:'#3a2412',egito:'#141010',nord:'#c8a050',azt:'#141010',jap:'#141010',hin:'#1a1210',celt:'#b0582a',ior:'#141010'};
function hFace7(x,o){const S=o.skin;x.fillStyle=S[1];x.beginPath();x.ellipse(0,0,7.2,8.2,0,0,7);x.fill();x.fillStyle=S[0];x.beginPath();x.ellipse(1.6,-1,4.8,5.8,0,0,7);x.fill();x.fillStyle='#1a1008';x.beginPath();x.arc(3.6,-1.2,1.05,0,7);x.fill();x.strokeStyle=S[2];x.lineWidth=.8;x.beginPath();x.moveTo(2.4,3.6);x.lineTo(5,3.4);x.stroke();
 if(!o.fem&&o.beard){x.fillStyle=o.hair;x.beginPath();x.moveTo(-5,1);x.quadraticCurveTo(-3,9,2,9.5);x.quadraticCurveTo(6,8,6.6,3.6);x.lineTo(4,5);x.quadraticCurveTo(0,6,-2,1);x.fill()}}
function hHair(x,o,long){x.fillStyle=o.hair;x.beginPath();x.moveTo(-7.5,1);x.quadraticCurveTo(-8,-9,0,-9.5);x.quadraticCurveTo(7,-9,7.4,-3);x.lineTo(4,-6);x.quadraticCurveTo(-2,-6,-4,2);x.closePath();x.fill();if(long||o.fem){x.beginPath();x.moveTo(-7.5,-2);x.quadraticCurveTo(-11,10,-6,16);x.lineTo(-3,14);x.quadraticCurveTo(-5,6,-3,-2);x.fill()}}
const HEADS={
 crest:(x,o)=>{hFace7(x,o);x.fillStyle='#c8902a';x.beginPath();x.arc(0,-2,8.2,Math.PI*1.02,Math.PI*2.02);x.lineTo(7.6,1);x.lineTo(5,1);x.lineTo(5,-3);x.lineTo(-6,-3);x.lineTo(-8,4);x.closePath();x.fill();x.fillStyle=o.cape||'#b0302a';x.beginPath();x.moveTo(-9,-9);x.quadraticCurveTo(0,-20,10,-10);x.lineTo(7,-8);x.quadraticCurveTo(0,-14,-6,-7);x.fill()},
 corinth:(x,o)=>{x.fillStyle='#b8862a';x.beginPath();x.ellipse(0,0,8,9,0,0,7);x.fill();x.fillStyle='#1a1008';x.fillRect(1.5,-2.5,6,1.8);x.fillRect(3.5,-1,1.8,7);x.fillStyle=o.cape||'#1f4fa8';x.beginPath();x.moveTo(-10,-7);x.quadraticCurveTo(-2,-21,9,-10);x.lineTo(6,-8);x.quadraticCurveTo(-1,-15,-7,-5);x.fill()},
 laurel:(x,o)=>{hFace7(x,o);hHair(x,o);x.fillStyle='#5a8a2a';for(let i=0;i<7;i++){const a=Math.PI*(1.05+i*.13);x.beginPath();x.ellipse(Math.cos(a)*7.5,Math.sin(a)*7.5-1,2.4,1.1,a,0,7);x.fill()}},
 ivy:(x,o)=>{hFace7(x,o);hHair(x,o,1);x.fillStyle='#4a7a2a';for(let i=0;i<6;i++){const a=Math.PI*(1.1+i*.16);x.beginPath();x.arc(Math.cos(a)*7.6,Math.sin(a)*7.6-1,2,0,7);x.fill()}x.fillStyle='#6a2a7a';x.beginPath();x.arc(-6,-4,1.6,0,7);x.arc(-4,-7,1.6,0,7);x.fill()},
 pilos:(x,o)=>{hFace7(x,o);x.fillStyle='#7a5a32';x.beginPath();x.moveTo(-8,-2);x.lineTo(0,-15);x.lineTo(8,-2);x.closePath();x.fill()},
 petasos:(x,o)=>{hFace7(x,o);hHair(x,o);x.fillStyle='#8a6a3a';x.beginPath();x.ellipse(0,-6,12,3,0,0,7);x.fill();x.beginPath();x.arc(0,-6,6,Math.PI,0);x.fill();x.fillStyle='#f0f0f0';x.beginPath();x.moveTo(-6,-8);x.lineTo(-11,-14);x.lineTo(-5,-11);x.fill()},
 lion:(x,o)=>{hFace7(x,o);x.fillStyle='#c8902a';x.beginPath();x.arc(0,-2,9.5,Math.PI*.9,Math.PI*2.1);x.lineTo(-9,8);x.closePath();x.fill();x.fillStyle='#a06a18';for(let i=0;i<5;i++){x.beginPath();x.arc(-9+i*1,-3+i*3,2.2,0,7);x.fill()}},
 bare:(x,o)=>{hFace7(x,o);hHair(x,o)},
 braid:(x,o)=>{hFace7(x,o);hHair(x,o,1);x.fillStyle=o.hair;x.beginPath();x.ellipse(-6,10,2,5,.3,0,7);x.fill()},
 longhair:(x,o)=>{hFace7(x,o);hHair(x,o,1);x.fillStyle=o.hair;x.beginPath();x.moveTo(-7,0);x.quadraticCurveTo(-12,14,-4,22);x.lineTo(-2,14);x.fill()},
 nemes:(x,o)=>{hFace7(x,o);if(typeof nemesH==='function')nemesH(x,'#e8c050','#2a4aa8');else{x.fillStyle='#e8c050';x.fillRect(-9,-8,6,20)}},
 nemesB:(x,o)=>{hFace7(x,o);if(typeof nemesH==='function')nemesH(x,'#1a1a2a','#e8c050')},
 nemesR:(x,o)=>{hFace7(x,o);if(typeof nemesH==='function')nemesH(x,'#c8402a','#e8c050')},
 khepresh:(x,o)=>{hFace7(x,o);x.fillStyle='#2a4ab0';x.beginPath();x.moveTo(-8,0);x.quadraticCurveTo(-10,-14,0,-17);x.quadraticCurveTo(9,-14,7,-2);x.closePath();x.fill();x.fillStyle='#e8c050';for(let i=0;i<5;i++){x.beginPath();x.arc(-4+i*2.4,-10+(i%2)*3,.9,0,7);x.fill()}x.fillStyle='#e8c050';x.beginPath();x.arc(6,-6,1.6,0,7);x.fill()},
 hedjet:(x,o)=>{hFace7(x,o);x.fillStyle='#f4f0e0';x.beginPath();x.moveTo(-7,-2);x.quadraticCurveTo(-6,-20,0,-24);x.quadraticCurveTo(6,-20,6,-2);x.closePath();x.fill();x.strokeStyle='#c8c0a8';x.lineWidth=.7;x.stroke()},
 vulture:(x,o)=>{hFace7(x,o);hHair(x,o,1);x.fillStyle='#e8c050';x.beginPath();x.ellipse(0,-6,8.6,4,0,Math.PI,0);x.fill();x.fillStyle='#2a8a8a';x.fillRect(-7,-7,13,1.6);x.fillStyle='#e8c050';x.beginPath();x.arc(6,-7,1.8,0,7);x.fill()},
 shaved:(x,o)=>{hFace7(x,Object.assign({},o,{beard:0}));x.fillStyle=o.skin[2];x.globalAlpha=.25;x.beginPath();x.arc(0,-3,7,Math.PI,0);x.fill();x.globalAlpha=1},
 vhelm:(x,o)=>{hFace7(x,o);x.fillStyle='#8a8e96';x.beginPath();x.arc(0,-2,8.2,Math.PI,0);x.lineTo(8,0);x.lineTo(-8,0);x.fill();x.fillStyle='#5a5e66';x.fillRect(-1,-10,2,10);x.fillRect(-8,-3,16,1.6);x.fillRect(3.5,-2,1.8,6)},
 negau:(x,o)=>{hFace7(x,o);x.fillStyle='#a07a3a';x.beginPath();x.ellipse(0,-4,8,6,0,Math.PI,0);x.fill();x.beginPath();x.ellipse(0,-3,11,2,0,0,7);x.fill()},
 wolf:(x,o)=>{hFace7(x,o);x.fillStyle='#8a8a90';x.beginPath();x.arc(0,-2,9,Math.PI*.95,Math.PI*2.05);x.lineTo(-10,10);x.closePath();x.fill();x.fillStyle='#6a6a70';x.beginPath();x.moveTo(-4,-10);x.lineTo(-2,-16);x.lineTo(1,-10);x.fill();x.beginPath();x.moveTo(3,-9);x.lineTo(6,-14);x.lineTo(7,-7);x.fill()},
 boar:(x,o)=>{hFace7(x,o);x.fillStyle='#8a8e96';x.beginPath();x.arc(0,-2,8.2,Math.PI,0);x.fill();x.fillStyle='#c8902a';x.beginPath();x.ellipse(0,-11,6,2.6,0,0,7);x.fill();x.fillStyle='#f0e8d0';x.beginPath();x.moveTo(5,-11);x.lineTo(9,-13);x.lineTo(6,-10);x.fill()},
 crown:(x,o)=>{hFace7(x,o);hHair(x,o);x.fillStyle='#e8c050';x.beginPath();x.moveTo(-7,-6);x.lineTo(-7,-12);x.lineTo(-4,-9);x.lineTo(-1,-13);x.lineTo(2,-9);x.lineTo(5,-13);x.lineTo(7,-6);x.closePath();x.fill()},
 wingh:(x,o)=>{hFace7(x,o);x.fillStyle='#9a9ea6';x.beginPath();x.arc(0,-2,8,Math.PI,0);x.fill();x.fillStyle='#e8e8f0';x.beginPath();x.moveTo(-6,-6);x.quadraticCurveTo(-16,-14,-12,-2);x.closePath();x.fill();x.beginPath();x.moveTo(6,-6);x.quadraticCurveTo(15,-14,11,-2);x.closePath();x.fill()},
 torc:(x,o)=>{hFace7(x,o);x.fillStyle=o.hair;for(let i=0;i<7;i++){const a=Math.PI*(1.05+i*.14);x.beginPath();x.moveTo(Math.cos(a)*6,Math.sin(a)*6-1);x.lineTo(Math.cos(a)*12,Math.sin(a)*12-2);x.lineTo(Math.cos(a+.2)*6,Math.sin(a+.2)*6-1);x.fill()}x.strokeStyle='#e8c050';x.lineWidth=2;x.beginPath();x.arc(0,8,6,.3,Math.PI-.3);x.stroke()},
 hood:(x,o)=>{hFace7(x,o);x.fillStyle=o.cape||'#3a3a4a';x.beginPath();x.arc(0,-1,9.6,Math.PI*.85,Math.PI*2.15);x.lineTo(-9,12);x.closePath();x.fill()},
 eagle:(x,o)=>{hFace7(x,o);x.fillStyle='#6a4a2a';x.beginPath();x.arc(0,-3,9,Math.PI*.95,Math.PI*2.05);x.fill();x.fillStyle='#e8c050';x.beginPath();x.moveTo(5,-6);x.lineTo(13,-3);x.lineTo(5,-1);x.fill();x.fillStyle='#f0f0f0';x.beginPath();x.arc(3,-7,1.4,0,7);x.fill();x.fillStyle=o.cape||'#2a6aa8';for(let i=0;i<4;i++){x.beginPath();x.ellipse(-8+i*1.5,-12+i*.5,1.4,5,-.5+i*.2,0,7);x.fill()}},
 jaguar:(x,o)=>{hFace7(x,o);x.fillStyle='#d8a030';x.beginPath();x.arc(0,-3,9.2,Math.PI*.95,Math.PI*2.05);x.fill();x.fillStyle='#3a2a10';for(let i=0;i<6;i++){x.beginPath();x.arc(-6+i*2.4,-7+(i%2)*3,1,0,7);x.fill()}x.fillStyle='#f0e8d0';x.beginPath();x.moveTo(4,-3);x.lineTo(6,1);x.lineTo(8,-3);x.fill()},
 plume:(x,o)=>{hFace7(x,o);hHair(x,o);const c=[o.cape||'#2a8a5a','#e8c050','#c83a2a'];for(let i=0;i<7;i++){x.fillStyle=c[i%3];x.beginPath();x.ellipse(-8+i*2.6,-12-Math.abs(3-i)*-.6,1.6,7,-.6+i*.2,0,7);x.fill()}x.fillStyle='#e8c050';x.fillRect(-8,-6,16,2)},
 xiuhuitzolli:(x,o)=>{hFace7(x,o);hHair(x,o);x.fillStyle='#2a8ac8';x.beginPath();x.moveTo(-7,-5);x.lineTo(-5,-13);x.lineTo(6,-15);x.lineTo(7,-5);x.closePath();x.fill();x.fillStyle='#e8c050';x.fillRect(-7,-6,14,1.6)},
 flowers:(x,o)=>{hFace7(x,o);hHair(x,o,1);['#e84a8a','#e8c050','#f0f0f0'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.arc(-6+i*4,-8+i,2.2,0,7);x.fill()})},
 mizura:(x,o)=>{hFace7(x,o);hHair(x,o);x.fillStyle=o.hair;x.beginPath();x.ellipse(-7,6,2.4,4,0,0,7);x.fill();x.fillStyle='#e8e0c8';x.fillRect(-9,4,4,1.4)},
 kabuto:(x,o)=>{hFace7(x,o);x.fillStyle='#2a2a30';x.beginPath();x.arc(0,-2,8.6,Math.PI,0);x.fill();x.beginPath();x.moveTo(-9,-2);x.lineTo(-12,4);x.lineTo(-6,2);x.fill();x.strokeStyle='#e8c050';x.lineWidth=1.6;x.beginPath();x.moveTo(-2,-8);x.quadraticCurveTo(-8,-18,-10,-20);x.moveTo(2,-8);x.quadraticCurveTo(8,-18,10,-20);x.stroke()},
 eboshi:(x,o)=>{hFace7(x,o);x.fillStyle='#141418';x.beginPath();x.moveTo(-6,-6);x.lineTo(-4,-20);x.quadraticCurveTo(2,-22,5,-15);x.lineTo(6,-6);x.closePath();x.fill()},
 topknot:(x,o)=>{hFace7(x,o);hHair(x,o);x.fillStyle=o.hair;x.fillRect(-1,-14,3,6)},
 mukut:(x,o)=>{hFace7(x,o);hHair(x,o);x.fillStyle='#e8b030';x.beginPath();x.moveTo(-7,-5);x.lineTo(-6,-15);x.lineTo(0,-20);x.lineTo(6,-15);x.lineTo(7,-5);x.closePath();x.fill();x.fillStyle='#c82a2a';x.beginPath();x.arc(0,-11,1.8,0,7);x.fill()},
 jata:(x,o)=>{hFace7(x,Object.assign({},o,{beard:1,hair:'#d8d0c0'}));x.fillStyle='#3a2a1a';x.beginPath();x.ellipse(0,-11,4,5,0,0,7);x.fill()},
 turban:(x,o)=>{hFace7(x,o);x.fillStyle=o.cape||'#e87a1a';x.beginPath();x.ellipse(0,-6,8.6,5.6,0,Math.PI*.9,Math.PI*2.1);x.fill();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=.8;x.beginPath();x.moveTo(-7,-6);x.quadraticCurveTo(0,-11,7,-6);x.stroke()},
 ade:(x,o)=>{hFace7(x,o);x.fillStyle='#e8c050';x.beginPath();x.moveTo(-7,-5);x.quadraticCurveTo(-6,-18,0,-21);x.quadraticCurveTo(6,-18,7,-5);x.closePath();x.fill();for(let i=0;i<6;i++){x.fillStyle=i%2?'#c83a2a':'#2a6aa8';x.fillRect(-6+i*2.2,-4,1.2,6)}x.fillStyle='#f0f0f0';x.beginPath();x.arc(0,-21,1.8,0,7);x.fill()},
 fila:(x,o)=>{hFace7(x,o);x.fillStyle=o.cape||'#2a4a8a';x.beginPath();x.moveTo(-7,-5);x.quadraticCurveTo(-4,-15,6,-12);x.lineTo(7,-5);x.closePath();x.fill()},
 headwrap:(x,o)=>{hFace7(x,o);x.fillStyle=o.cape||'#c84a2a';x.beginPath();x.ellipse(0,-7,8.4,6.4,0,Math.PI*.95,Math.PI*2.05);x.fill();x.beginPath();x.moveTo(-4,-12);x.quadraticCurveTo(-8,-20,0,-18);x.quadraticCurveTo(8,-19,6,-11);x.fill()},
 straw:(x,o)=>{x.fillStyle='#c8a050';x.beginPath();x.moveTo(-10,14);x.quadraticCurveTo(-11,-14,0,-18);x.quadraticCurveTo(11,-14,10,14);x.closePath();x.fill();x.strokeStyle='#8a6a2a';x.lineWidth=.7;for(let i=-8;i<=8;i+=2.4){x.beginPath();x.moveTo(i,-10);x.lineTo(i*1.15,14);x.stroke()}}};
const WEAPS={
 spear:(x)=>{x.fillStyle='#6b4a2a';x.fillRect(-1,-36,2,52);x.fillStyle='#d8dce2';x.beginPath();x.moveTo(-3,-36);x.lineTo(0,-46);x.lineTo(3,-36);x.fill()},
 sword:(x)=>{x.fillStyle='#d8dce2';x.fillRect(-1.4,-26,2.8,24);x.fillStyle='#c8902a';x.fillRect(-5,-3,10,2.4);x.fillStyle='#5a3a1a';x.fillRect(-1.2,-1,2.4,6)},
 xiphos:(x)=>{x.fillStyle='#d8dce2';x.beginPath();x.moveTo(-2,-2);x.quadraticCurveTo(-3.4,-12,0,-20);x.quadraticCurveTo(3.4,-12,2,-2);x.fill();x.fillStyle='#c8902a';x.fillRect(-4,-3,8,2)},
 khopesh:(x)=>{x.strokeStyle='#d8c890';x.lineWidth=3;x.beginPath();x.moveTo(0,0);x.lineTo(0,-12);x.quadraticCurveTo(0,-22,8,-22);x.stroke()},
 axe:(x)=>{x.fillStyle='#6b4a2a';x.fillRect(-1.2,-26,2.4,30);x.fillStyle='#b8bcc4';x.beginPath();x.moveTo(1,-25);x.quadraticCurveTo(11,-27,10,-15);x.lineTo(1,-18);x.fill()},
 dane:(x)=>{x.fillStyle='#6b4a2a';x.fillRect(-1.2,-38,2.4,46);x.fillStyle='#b8bcc4';x.beginPath();x.moveTo(1,-37);x.quadraticCurveTo(14,-40,13,-24);x.lineTo(1,-28);x.fill();x.beginPath();x.moveTo(-1,-37);x.quadraticCurveTo(-12,-38,-11,-28);x.lineTo(-1,-30);x.fill()},
 mace:(x)=>{x.fillStyle='#6b4a2a';x.fillRect(-1.2,-20,2.4,24);x.fillStyle='#c8c0a8';x.beginPath();x.ellipse(0,-23,4.4,5.4,0,0,7);x.fill()},
 club:(x)=>{x.fillStyle='#7a5228';x.beginPath();x.moveTo(-2.4,2);x.lineTo(-3.6,-26);x.lineTo(3.6,-26);x.lineTo(2.4,2);x.fill();x.fillStyle='#1a1a22';for(let i=0;i<5;i++){x.beginPath();x.moveTo(-3.6,-24+i*5);x.lineTo(-6,-22+i*5);x.lineTo(-3.4,-21+i*5);x.fill();x.beginPath();x.moveTo(3.6,-24+i*5);x.lineTo(6,-22+i*5);x.lineTo(3.4,-21+i*5);x.fill()}},
 bow:(x)=>{x.strokeStyle='#6b4a2a';x.lineWidth=2.4;x.beginPath();x.arc(-6,-12,16,-1.2,1.2);x.stroke();x.strokeStyle='#e8e0c8';x.lineWidth=.7;x.beginPath();x.moveTo(-6+16*Math.cos(-1.2),-12+16*Math.sin(-1.2));x.lineTo(-6+16*Math.cos(1.2),-12+16*Math.sin(1.2));x.stroke()},
 staff:(x)=>{x.fillStyle='#7a5228';x.fillRect(-1.2,-40,2.4,50);x.fillStyle='#e8c050';x.beginPath();x.arc(0,-42,3.2,0,7);x.fill()},
 ankh:(x)=>{x.fillStyle='#7a5228';x.fillRect(-1,-30,2,40);x.strokeStyle='#e8c050';x.lineWidth=2;x.beginPath();x.ellipse(0,-36,3,4.4,0,0,7);x.moveTo(-5,-31);x.lineTo(5,-31);x.stroke()},
 thyrsus:(x)=>{x.fillStyle='#7a5228';x.fillRect(-1,-36,2,46);x.fillStyle='#a06a2a';x.beginPath();x.ellipse(0,-40,3.6,5.6,0,0,7);x.fill();x.fillStyle='#4a7a2a';x.beginPath();x.ellipse(-3,-32,3,1.4,-.5,0,7);x.fill()},
 trident:(x)=>{x.fillStyle='#6b4a2a';x.fillRect(-1,-34,2,48);x.fillStyle='#d8dce2';x.fillRect(-6,-36,12,2);x.fillRect(-6,-44,2,8);x.fillRect(-1,-46,2,10);x.fillRect(4,-44,2,8)},
 katana:(x)=>{x.strokeStyle='#e0e4ea';x.lineWidth=2.6;x.beginPath();x.moveTo(0,-4);x.quadraticCurveTo(1.6,-18,3,-30);x.stroke();x.fillStyle='#c8902a';x.beginPath();x.ellipse(0,-3,3.4,1.4,0,0,7);x.fill();x.fillStyle='#1a1a1a';x.fillRect(-1.2,-2,2.4,7)},
 naginata:(x)=>{x.fillStyle='#3a2a1a';x.fillRect(-1,-34,2,50);x.strokeStyle='#e0e4ea';x.lineWidth=2.6;x.beginPath();x.moveTo(0,-34);x.quadraticCurveTo(3,-42,6,-48);x.stroke()},
 gada:(x)=>{x.fillStyle='#c8902a';x.fillRect(-1.6,-24,3.2,28);x.fillStyle='#e8b030';x.beginPath();x.arc(0,-28,7,0,7);x.fill();x.strokeStyle='#8a5a10';x.lineWidth=1;x.beginPath();x.arc(0,-28,7,0,7);x.stroke()},
 hammer:(x)=>{x.fillStyle='#6b4a2a';x.fillRect(-1.2,-22,2.4,26);x.fillStyle='#8a8e96';x.fillRect(-7,-30,14,9)},
 lyre:(x)=>{x.strokeStyle='#c8902a';x.lineWidth=2;x.beginPath();x.moveTo(-5,-2);x.quadraticCurveTo(-9,-14,-5,-20);x.moveTo(5,-2);x.quadraticCurveTo(9,-14,5,-20);x.moveTo(-6,-18);x.lineTo(6,-18);x.moveTo(-5,-2);x.lineTo(5,-2);x.stroke();x.strokeStyle='#f0f0f0';x.lineWidth=.5;for(let i=-3;i<=3;i+=2){x.beginPath();x.moveTo(i,-3);x.lineTo(i,-17);x.stroke()}},
 fan:(x)=>{x.fillStyle='#3a2a1a';x.fillRect(-1,-10,2,14);x.fillStyle='#e8e0c8';x.beginPath();x.moveTo(0,-8);x.arc(0,-8,11,-2.4,-.7);x.closePath();x.fill();x.fillStyle='#c83a2a';x.beginPath();x.arc(0,-14,2.4,0,7);x.fill()}};
const SHIELDS={
 round:(x,y0,tc)=>{x.fillStyle='#7a5228';x.beginPath();x.arc(-12,-48+y0,10,0,7);x.fill();x.fillStyle=tc;x.beginPath();x.arc(-12,-48+y0,6,0,7);x.fill();x.fillStyle='#c8c0a8';x.beginPath();x.arc(-12,-48+y0,2.4,0,7);x.fill()},
 hoplon:(x,y0,tc)=>{x.fillStyle='#c8902a';x.beginPath();x.arc(-12,-48+y0,11,0,7);x.fill();x.fillStyle=tc;x.beginPath();x.arc(-12,-48+y0,7.6,0,7);x.fill();x.fillStyle='#f0e0a0';x.beginPath();x.moveTo(-12,-54+y0);x.lineTo(-9,-46+y0);x.lineTo(-15,-46+y0);x.fill()},
 oval:(x,y0,tc)=>{x.fillStyle='#8a6a3a';x.beginPath();x.ellipse(-12,-46+y0,7,13,0,0,7);x.fill();x.fillStyle=tc;x.fillRect(-13.5,-58+y0,3,24)},
 kite:(x,y0,tc)=>{x.fillStyle=tc;x.beginPath();x.moveTo(-20,-58+y0);x.lineTo(-4,-58+y0);x.lineTo(-12,-32+y0);x.closePath();x.fill();x.strokeStyle='#e8c050';x.lineWidth=1.2;x.stroke()},
 pelta:(x,y0,tc)=>{x.fillStyle='#7a5228';x.beginPath();x.arc(-12,-46+y0,10,Math.PI*.15,Math.PI*1.85);x.quadraticCurveTo(-8,-46+y0,-12+10*Math.cos(Math.PI*.15),-46+y0+10*Math.sin(Math.PI*.15));x.fill()},
 targe:(x,y0,tc)=>{x.fillStyle='#5a3a1a';x.beginPath();x.arc(-12,-48+y0,9,0,7);x.fill();x.strokeStyle='#e8c050';x.lineWidth=1;x.beginPath();x.arc(-12,-48+y0,6,0,7);x.stroke();x.fillStyle=tc;x.beginPath();x.arc(-12,-48+y0,2.6,0,7);x.fill()},
 chimalli:(x,y0,tc)=>{x.fillStyle='#e8e0c8';x.beginPath();x.arc(-12,-48+y0,10,0,7);x.fill();x.fillStyle=tc;x.beginPath();x.arc(-12,-48+y0,6.4,0,7);x.fill();x.fillStyle='#2a8a5a';for(let i=0;i<5;i++){x.beginPath();x.ellipse(-16+i*2,-36+y0,1.2,4,0,0,7);x.fill()}}};
const ARMOR={bronze:['#f0c868','#c8902a','#7a5212'],scale:['#c8ccd2','#8a8e96','#4a4e56'],mail:['#b8bcc4','#7a7e86','#3a3e46'],gold:['#f8e080','#e0b030','#8a6010'],leather:['#b8885a','#8a5a32','#4a2a10'],lamellar:['#c84a3a','#8a1a12','#3a0806'],white:['#ffffff','#e0dcd0','#9a9488'],robe:['#e8dcc0','#b8a888','#6a5a40'],tunic:['#e8dcb8','#b8a880','#6a5a38'],cotton:['#f4f0e0','#d8d0b8','#8a8270'],bare:null};
function heroLook(H,civ){const L=H.look.split(','),hd=L[0],wp=L[1],sh=L[2],cape=L[3],ar=L[4],fem=L[5]==='f';const skin=HSK7[civ]||HSK7.greg,hair=HAIR[civ]||'#2a1a10',A=ARMOR[ar];const o={skin,hair,fem,beard:!fem&&H.role!=='skir'&&H.role!=='hunt',cape};
 const P={skin,kilt:[A?A[1]:shade(cape,1.1),A?A[2]:shade(cape,.6)],foot:'#4a2a10',shin:A&&ar!=='robe'&&ar!=='cotton'?[A[0],A[1]]:null,sleeve:ar==='robe'||ar==='white'||ar==='cotton'?A:null,
  back:cape&&cape!=='none'?(x,y0,at,F)=>{const fl=F.walk?Math.sin(F.ph)*3:at?4:0;x.fillStyle=shade(cape,.8);x.beginPath();x.moveTo(-10,-62+y0);x.lineTo(8,-62+y0);x.lineTo(4,-40+y0);x.lineTo(-6-fl,-12);x.lineTo(-24-fl,-14);x.lineTo(-30-fl*1.3,-24);x.lineTo(-20,-46+y0);x.closePath();x.fill();x.fillStyle=cape;x.beginPath();x.moveTo(-8,-62+y0);x.lineTo(6,-62+y0);x.lineTo(-4-fl,-16);x.lineTo(-20-fl,-18);x.closePath();x.fill()}:null,
  chest:A?(x,y0)=>{x.fillStyle=A[1];x.beginPath();x.moveTo(-13,-58+y0);x.lineTo(-6,-64+y0);x.lineTo(6,-64+y0);x.lineTo(13,-58+y0);x.lineTo(11,-40+y0);x.lineTo(-11,-40+y0);x.closePath();x.fill();x.fillStyle=A[0];x.beginPath();x.moveTo(-8,-58+y0);x.lineTo(0,-62+y0);x.lineTo(8,-58+y0);x.lineTo(6,-46+y0);x.lineTo(-6,-46+y0);x.closePath();x.fill();
   if(ar==='scale'||ar==='mail'||ar==='lamellar'){x.strokeStyle=A[2];x.lineWidth=.6;for(let r=0;r<5;r++){x.beginPath();x.moveTo(-10,-56+r*3.4+y0);x.lineTo(10,-56+r*3.4+y0);x.stroke()}}}:null,
  front:SHIELDS[sh]?(x,y0,at)=>SHIELDS[sh](x,y0+(at===1?-3:0),'#c8a040'):null,
  head:(x,at,F)=>{(HEADS[hd]||HEADS.bare)(x,o)},
  weapon:WEAPS[wp]?(x,at)=>WEAPS[wp](x,at):null,belt:['#f2c84a','#8a5a10']};
 if(wp==='bow')P.reach=1;return P}
// ---------- registro dos heróis no jogo ----------
for(const r of HERO_DATA){const [god,name,kind,rel,src,role,look,P,A,S]=r;const civ=godCiv(god);if(!civ||!GODS[god])continue;const R=HERO_ROLE[role],key='hd_'+god;
 const H={key,god,civ,name,kind,rel,src,role,look,bl:[P,A,S],era:godEra(civ,god)};HEROES[key]=H;HERO_BY_GOD[god]=key;
 UT[key]={cls:'hero',dh:god,n:name,hp:R.hp,atk:R.atk,rng:R.rng,rate:R.rate,spd:R.spd,arm:R.arm,cost:Object.assign({},R.cost),time:R.time,pop:3,sight:10,r:.4,ic:'⭐',age:2,heavy:1,mil:true,sc:1.08,civ};
 PRO_DEF[key]={W:150,H:140,k:.42};((h,c)=>{PRO_DRAW[key]=(x,F,tc)=>{const LK=heroLook(h,c);egHum(x,F,tc,LK);x.fillStyle='rgba(255,215,90,.9)';x.beginPath();x.moveTo(-3,-92+(-F.bob||0));x.lineTo(0,-98);x.lineTo(3,-92);x.lineTo(0,-89);x.fill()}})(H,civ)}
BT.fortress.age=2;
// ---------- regras de recrutamento ----------
function heroGods(p){const g=[p.major];if(p.gods)for(const x of p.gods)if(!g.includes(x))g.push(x);return g}
function heroStatus(p,key){const H=HEROES[key];if(!H||!p)return{ok:false,why:'Herói inexistente.'};if(H.civ!==p.civ)return{ok:false,why:'Pertence a outra civilização.'};
 if(!heroGods(p).includes(H.god))return{ok:false,why:H.era===2?'Exige '+GODS[H.god].n+' como deus maior.':'Escolha '+GODS[H.god].n+' ao avançar para a '+AGES[H.era]+'.'};
 if(p.age<Math.max(2,H.era))return{ok:false,why:'Exige a '+AGES[Math.max(2,H.era)]+'.'};
 if(G.units.some(u=>!u.dead&&u.team===p.id&&u.type===key))return{ok:false,why:'Já está em campo (um por jogador).',alive:1};
 if(G.blds.some(b=>b.team===p.id&&b.q&&b.q.some(q=>q.k===key)))return{ok:false,why:'Já está em treinamento.',queued:1};
 return{ok:true}}
{const f=trainOK;trainOK=function(p,k){if(UT[k]&&UT[k].dh)return heroStatus(p,k).ok&&f.apply(this,arguments)!==false;return f.apply(this,arguments)}}
{const f=runCode;runCode=function(code,b){if(b&&code&&code.startsWith('t:hd_')){const k=code.slice(2),TR=BT[b.type].trains||(BT[b.type].trains=[]);if(b.type!=='fortress'||!b.done)return;const had=TR.includes(k);if(!had)TR.push(k);try{return f.apply(this,arguments)}finally{if(!had){const i=TR.indexOf(k);if(i>=0)TR.splice(i,1)}}}return f.apply(this,arguments)}}
// evolução por era: +15% de vida e ataque na Era Heroica, +10% extra na Era Mítica
{const f=unitMaxHp;unitMaxHp=function(p,type,age){let hp=f.apply(this,arguments);if(UT[type]&&UT[type].dh&&p)hp*=(p.age>=3?1.15:1)*(p.age>=4?1.1:1);return hp}}
{const f=completeAge;completeAge=function(p){const a0=p&&p.age,r=f.apply(this,arguments);try{if(p&&p.age>a0&&(p.age===3||p.age===4)){const k=p.age===3?1.15:1.1;for(const u of G.units)if(u.team===p.id&&!u.dead&&UT[u.type].dh){u.maxhp*=k;u.hp*=k}}}catch(e){}return r}}
function supremeOK(p){return p&&p.age>=4}
// ---------- efeitos em combate (passivas, buffs temporários) ----------
const HP_={};function hPas(u){const H=HEROES[u.type];return H?H.bl[0][0]:null}
{const f=stat;stat=function(u,k){let v=f.apply(this,arguments);try{const a=u._ha&&u._ha.t>G.t?u._ha:null;
 if(k==='atk'){if(a){v*=(1+a.atk)*(1-a.weak)}if(u.hbA&&u.hbA.t>G.t)v*=u.hbA.f}
 else if(k==='arm'){if(a)v+=a.arm}
 else if(k==='spd'){if(a)v*=1+a.spd;if(u.hbS&&u.hbS.t>G.t)v*=u.hbS.f;if(u.hbSl&&u.hbSl.t>G.t)v*=u.hbSl.f}
 else if(k==='rng'){if(a&&v>0)v+=a.rng}}catch(e){}return v}}
{const f=gatherRate;gatherRate=function(u){let r=f.apply(this,arguments);try{const a=u._ha&&u._ha.t>G.t?u._ha:null;if(a&&a.gat)r*=1+a.gat;if(u.hbE&&u.hbE.t>G.t)r*=u.hbE.f}catch(e){}return r}}
{const f=dmg;dmg=function(e,v,src){try{if(e&&e.cls){if(e.hbI&&e.hbI>G.t)return;if(e.hbD&&e.hbD.t>G.t)v*=e.hbD.f;const pe=hPas(e);if(pe==='dodge'&&R()<HB_FX.dodge.v)return;
  if(pe==='thorns'&&src&&src.cls&&src.team!==e.team&&!(stat(src,'rng')>0)&&!src.dead){const t=v*HB_FX.thorns.v;setTimeout(()=>{},0);src.hp-=t;if(src.hp<=0&&!src.dead)killUnit(src,e)}}
 if(src&&src.cls&&UT[src.type]&&UT[src.type].dh){const ps=hPas(src);if(ps==='crit'&&R()<HB_FX.crit.v)v*=2;if(ps==='vsMyth'&&e&&e.cls==='myth')v*=HB_FX.vsMyth.v;if(ps==='vsBld'&&e&&e.s)v*=HB_FX.vsBld.v;if(ps==='lifesteal'&&!src.dead)src.hp=Math.min(src.maxhp,src.hp+v*HB_FX.lifesteal.v)}}catch(_){}
 return f.call(this,e,v,src)}}
// tick das passivas (a cada 0,5 s, só no anfitrião / jogo local)
let HB_T=0;
function heroTick(){if(!G||G.over||(typeof netGuest==='function'&&netGuest()))return;if(G.t-HB_T<.5)return;HB_T=G.t;const now=G.t,exp=now+.65;
 for(const h of G.units){if(h.dead||!UT[h.type].dh)continue;const H=HEROES[h.type];if(!H)continue;const pk=H.bl[0][0],F=HB_FX[pk],p=G.P[h.team];
  if(pk==='selfRegen'&&h.hp<h.maxhp)h.hp=Math.min(h.maxhp,h.hp+F.v*.5);
  else if(pk==='favor'&&p)p.fav=(p.fav||0)+F.v/120;
  else if(F.r){if(pk==='auraBld'){for(const b of G.blds)if(b.team===h.team&&b.done&&b.hp<b.maxhp&&hyp(b.x-h.x,b.y-h.y)<F.r+b.s/2)b.hp=Math.min(b.maxhp,b.hp+F.v*.5)}
   else for(const o of nearUnits(h.x,h.y,F.r)){if(o.dead)continue;const ally=o.team===h.team,foe=hostile(h.team,o.team)&&o.team!==2;
    if(pk==='fearAura'){if(foe){const a=o._ha&&o._ha.t>now?o._ha:(o._ha={t:exp,atk:0,arm:0,spd:0,rng:0,gat:0,weak:0});a.t=exp;a.weak=Math.max(a.weak,F.v)}continue}
    if(!ally||o.cls==='animal')continue;if(pk==='auraRegen'){if(o.hp<o.maxhp)o.hp=Math.min(o.maxhp,o.hp+F.v*.5);continue}
    if(pk==='auraGather'&&o.cls!=='vil')continue;if(pk==='auraRange'&&!(UT[o.type].rng>0))continue;
    const a=o._ha&&o._ha.t>now?o._ha:(o._ha={t:exp,atk:0,arm:0,spd:0,rng:0,gat:0,weak:0});a.t=exp;
    if(pk==='auraAtk')a.atk=Math.max(a.atk,F.v);else if(pk==='auraArm')a.arm=Math.max(a.arm,F.v);else if(pk==='auraSpd')a.spd=Math.max(a.spd,F.v);else if(pk==='auraGather')a.gat=Math.max(a.gat,F.v);else if(pk==='auraRange')a.rng=Math.max(a.rng,F.v)}}}
 heroAI()}
// ---------- bênçãos ativas e supremas ----------
function hbState(u,slot){const H=HEROES[u.type];if(!H)return{ok:false,why:'—'};const p=G.P[u.team];if(slot===2&&!supremeOK(p))return{ok:false,lock:1,why:'Bloqueada até a Era Mítica'};const cd=(u.hcd&&u.hcd[slot])||0;if(cd>G.t)return{ok:false,cd:Math.ceil(cd-G.t),why:'Recarga: '+Math.ceil(cd-G.t)+' s'};if((p.fav||0)<HB_COST[slot])return{ok:false,why:'Favor insuficiente ('+HB_COST[slot]+')'};if(u.frozen>G.t||u.stun>G.t)return{ok:false,why:'Herói paralisado'};return{ok:true}}
function hbNearestFoe(u,r){let best=null,bd=r;for(const o of nearUnits(u.x,u.y,r)){if(o.dead||!hostile(u.team,o.team)||o.team===2||o.hidden)continue;const d=hyp(o.x-u.x,o.y-u.y);if(d<bd){bd=d;best=o}}if(!best)for(const b of G.blds){if(!hostile(u.team,b.team)||b.team===2)continue;const d=hyp(b.x-u.x,b.y-u.y)-b.s/2;if(d<bd){bd=d;best=b}}return best}
function hbFoesIn(u,x,y,r){return nearUnits(x,y,r).filter(o=>!o.dead&&hostile(u.team,o.team)&&o.team!==2)}
function hbAllies(u,r){return nearUnits(u.x,u.y,r).filter(o=>!o.dead&&o.team===u.team&&o.cls!=='animal')}
function heroBless(u,slot){if(!u||u.dead||!HEROES[u.type]||slot<1||slot>2)return false;const st=hbState(u,slot);if(!st.ok)return false;const H=HEROES[u.type],[k,nm,fxk]=H.bl[slot],o=hbOpts(k,slot),p=G.P[u.team];if(!o)return false;
 const t=G.t,tm=u.team,mark=(kind,x,y)=>G.fx.push({k:kind,x,y,t,big:slot===2});let done=true;
 switch(k){
  case'rally':for(const a of hbAllies(u,o.r)){a.hbA={t:t+o.dur,f:Math.max(1+o.v,a.hbA&&a.hbA.t>t?a.hbA.f:1)}}mark('armorfx',u.x,u.y);break;
  case'shield':for(const a of hbAllies(u,o.r))a.hbD={t:t+o.dur,f:Math.min(1-o.v,a.hbD&&a.hbD.t>t?a.hbD.f:1)};mark('armorfx',u.x,u.y);break;
  case'heal':for(const a of hbAllies(u,o.r))a.hp=Math.min(a.maxhp,a.hp+o.v);mark('healr',u.x,u.y);break;
  case'haste':for(const a of hbAllies(u,o.r))a.hbS={t:t+o.dur,f:1+o.v};mark('wind',u.x,u.y);break;
  case'eco':for(const a of nearUnits(u.x,u.y,o.r))if(a.team===tm&&a.cls==='vil')a.hbE={t:t+o.dur,f:1+o.v};mark('healr',u.x,u.y);break;
  case'berserk':u.hbA={t:t+o.dur,f:1+o.v};u.hbS={t:t+o.dur,f:1.3};mark('armorfx',u.x,u.y);break;
  case'invuln':u.hbI=t+o.dur;mark('armorfx',u.x,u.y);break;
  case'nova':for(const e of hbFoesIn(u,u.x,u.y,o.r))dmg(e,o.v,u);for(const b of G.blds)if(hostile(tm,b.team)&&b.team!==2&&hyp(b.x-u.x,b.y-u.y)<o.r+b.s/2)dmg(b,o.v*.5,u);mark(fxk||'quake',u.x,u.y);break;
  case'drain':{let tot=0;for(const e of hbFoesIn(u,u.x,u.y,o.r)){const h0=e.hp;dmg(e,o.v,u);tot+=Math.max(0,h0-Math.max(0,e.hp))}u.hp=Math.min(u.maxhp,u.hp+tot);mark('curse',u.x,u.y);break}
  case'strike':{const e=hbNearestFoe(u,9);if(!e){done=false;break}dmg(e,o.v,u);mark(fxk||'bolt',e.x,e.y);break}
  case'charge':{const e=hbNearestFoe(u,10);if(!e||!e.cls){done=false;break}const dx=e.x-u.x,dy=e.y-u.y,d=hyp(dx,dy)||1,nx=e.x-dx/d*.8,ny=e.y-dy/d*.8;if(inMap(nx,ny)&&!G.map.block[(ny|0)*N+(nx|0)]){u.x=nx;u.y=ny}for(const f of hbFoesIn(u,e.x,e.y,o.r)){dmg(f,o.v,u);f.stun=t+1.5}mark('quake',e.x,e.y);break}
  case'stun':for(const e of hbFoesIn(u,u.x,u.y,o.r))e.frozen=t+o.dur;mark('freeze',u.x,u.y);break;
  case'slow':for(const e of hbFoesIn(u,u.x,u.y,o.r))e.hbSl={t:t+o.dur,f:1-o.v};mark('freeze',u.x,u.y);break;
  case'fear':for(const e of hbFoesIn(u,u.x,u.y,o.r)){if(e.cls==='myth'&&slot===1)continue;const dx=e.x-u.x,dy=e.y-u.y,d=hyp(dx,dy)||1,tx=clamp(e.x+dx/d*7,1,N-2),ty=clamp(e.y+dy/d*7,1,N-2);e.tgt=null;e.st='move';try{orderMove(e,tx,ty)}catch(_){}e.stun=0;e.hbF=t+o.dur}mark('curse',u.x,u.y);break;
  case'dot':if(!G.hbDot)G.hbDot=[];G.hbDot.push({x:u.x,y:u.y,r:o.r,v:o.v,te:t+o.dur,tm,src:u.id});mark(fxk||'meteor',u.x,u.y);break;
  case'summon':{const ty=fxk&&UT[fxk]?fxk:'inf';for(let i=0;i<o.n;i++){const a=i/o.n*Math.PI*2,x=u.x+Math.cos(a)*1.2,y=u.y+Math.sin(a)*1.2;if(inMap(x,y)&&!G.map.block[(y|0)*N+(x|0)]){const s=spawnUnit(ty,tm,x,y,{tmp:o.dur});if(s)s.summoned=1}}mark('poof',u.x,u.y);break}
  case'gold':if(p){p.g+=o.v;if(H.god==='hermes'||H.god==='exu'||H.god==='loki'){const foe=G.P.find(q=>q&&q.id!==tm&&q.id!==2&&hostile(tm,q.id));if(foe){const st=Math.min(foe.g,Math.round(o.v*.5));foe.g-=st;p.g+=st}}}mark('healr',u.x,u.y);break;
  case'repair':for(const b of G.blds)if(b.team===tm&&hyp(b.x-u.x,b.y-u.y)<o.r+b.s/2)b.hp=Math.min(b.maxhp,b.hp+o.v);mark('healr',u.x,u.y);break;
  case'reveal':if(!G.hbRev)G.hbRev=[];G.hbRev.push({x:u.x,y:u.y,r:o.r,te:t+o.dur,tm});mark('wind',u.x,u.y);break;
  case'convert':{let n=o.n;for(const e of hbFoesIn(u,u.x,u.y,o.r)){if(n<=0)break;if(e.cls==='hero'||e.cls==='myth'||e.cls==='siege'||e.cls==='boat'||e.cls==='animal'||UT[e.type].dh)continue;e.team=tm;e.tgt=null;e.st='idle';e.goal=null;n--}if(n===o.n){done=false;break}mark('poof',u.x,u.y);break}
  case'favor':if(p)p.fav=(p.fav||0)+o.v;mark('healr',u.x,u.y);break;
  default:done=false}
 if(!done)return false;p.fav-=HB_COST[slot];u.hcd=u.hcd||[0,0,0];u.hcd[slot]=t+HB_CD[slot];
 if(tm===ME||G.vis[(u.y|0)*N+(u.x|0)]===2)msg('⭐ '+H.name+': '+nm+'!',tm===ME?'g':'b');try{if(typeof pwSnd==='function')pwSnd(k==='heal'?'heal':k==='stun'||k==='slow'?'freeze':k==='summon'?'summon':'impact')}catch(e){}return true}
// áreas de dano contínuo e de visão
function hbAreaTick(dt){if(!G)return;if(G.hbDot&&G.hbDot.length){G.hbDot=G.hbDot.filter(d=>d.te>G.t);for(const d of G.hbDot){const src=G.units.find(u=>u.id===d.src)||{team:d.tm};for(const e of nearUnits(d.x,d.y,d.r))if(!e.dead&&hostile(d.tm,e.team)&&e.team!==2)dmg(e,d.v*dt,src.cls?src:null)}}
 if(G.hbRev&&G.hbRev.length){G.hbRev=G.hbRev.filter(r=>r.te>G.t);for(const r of G.hbRev)if(r.tm===ME){const r2=r.r;for(let y=Math.max(0,r.y-r2|0);y<Math.min(N,r.y+r2+1);y++)for(let x=Math.max(0,r.x-r2|0);x<Math.min(N,r.x+r2+1);x++)if(hyp(x-r.x,y-r.y)<r2){G.exp[y*N+x]=1;G.vis[y*N+x]=2}}}
 for(const u of G.units)if(u.hbF&&u.hbF>G.t&&!u.dead){u.tgt=null}}
{let acc=0;const f=update;update=function(dt){f(dt);try{if(!(typeof netGuest==='function'&&netGuest())){heroTick();acc+=dt;if(acc>=.25){hbAreaTick(acc);acc=0}}else if(G&&G.hbRev)hbAreaTick(0)}catch(e){}}}
// ---------- IA: recruta o herói do seu panteão e usa as bênçãos ----------
let HBAI_T=0;
function heroAI(){if(G.t-HBAI_T<1.5)return;HBAI_T=G.t;for(const p of G.P){if(!p||!p.ai||p.id===ME&&!G.P[ME].ai)continue;
  for(const u of G.units){if(u.dead||u.team!==p.id||!HEROES[u.type])continue;const foes=hbFoesIn(u,u.x,u.y,7).length;const H=HEROES[u.type];
   for(const s of [2,1]){if(!hbState(u,s).ok)continue;const k=H.bl[s][0];const want=(k==='heal'?u.hp<u.maxhp*.6||hbAllies(u,6).some(a=>a.hp<a.maxhp*.5):k==='eco'||k==='gold'||k==='favor'||k==='repair'?(k==='repair'?G.blds.some(b=>b.team===p.id&&b.hp<b.maxhp*.7&&hyp(b.x-u.x,b.y-u.y)<8):foes===0&&s===1):k==='reveal'?foes===0&&R()<.2:k==='invuln'?u.hp<u.maxhp*.45&&foes>0:foes>=(s===2?4:2));if(want&&heroBless(u,s))break}}}}
{const f=aiTick;aiTick=function(ai,dt){const r=f.apply(this,arguments);try{if(G&&!G.over&&ai&&ai.think===1){ai.hdT=(ai.hdT||0)-1;if(ai.hdT<=0){ai.hdT=20;const p=G.P[ai.team];const fort=G.blds.find(b=>b.team===ai.team&&b.type==='fortress'&&b.done&&b.q.length<3);if(fort&&p){for(const g of heroGods(p)){const k=HERO_BY_GOD[g];if(!k)continue;if(!heroStatus(p,k).ok)continue;const c=costOf(p,k);if(!canPay(p,c))continue;pay(p,c);fort.q.push({k,cost:c});break}}}}}catch(e){}return r}}
// ---------- multijogador: o convidado pede a bênção, o anfitrião executa; recargas vão no pacote ----------
function heroBlessCmd(u,slot){if(typeof netGuest==='function'&&netGuest()){netSend({t:'CMD',c:'HBLESS',id:u.id,s:slot});return true}return heroBless(u,slot)}
{const f=hostExec;hostExec=function(m){if(m&&m.c==='HBLESS'){try{if(!G||G.over)return;const u=byId('unit',m.id);if(u&&u.team===1&&!u.dead){const me0=ME;ME=1;const ms=msg;msg=()=>{};try{heroBless(u,m.s===2?2:1)}finally{ME=me0;msg=ms}}}catch(e){}return}return f.apply(this,arguments)}}
{const f=netSend;netSend=function(m){try{if(m&&m.t==='SNAP'&&typeof netHost==='function'&&netHost()){const HB=[];for(const u of G.units)if(!u.dead&&u.team===1&&HEROES[u.type]&&u.hcd)HB.push([u.id,u.hcd[1]||0,u.hcd[2]||0]);if(HB.length)m.HB=HB;if(G.hbRev&&G.hbRev.some(r=>r.tm===1))m.HR=G.hbRev.filter(r=>r.tm===1)}}catch(e){}return f.apply(this,arguments)}}
{const f=guestSnap;guestSnap=function(m){f(m);try{if(m&&m.HB)for(const [id,a,b] of m.HB){const u=NET.UM.get(id);if(u)u.hcd=[0,a,b]}if(m&&m.HR){G.hbRev=m.HR.map(r=>Object.assign({},r,{tm:ME}))}}catch(e){}}}
// ---------- interface: seção Heróis Divinos na Fortaleza ----------
const HB_CSS='#heroBox{position:fixed;inset:0;z-index:64;display:flex;align-items:center;justify-content:center;background:rgba(4,8,20,.72)}#heroBox .hb{background:linear-gradient(#16223a,#0c1426);color:#f0e2b8;border:2px solid #c8a24a;border-radius:14px;width:min(980px,96vw);max-height:92vh;overflow:auto;padding:14px 16px;box-shadow:0 12px 50px #000c;font:13px system-ui,sans-serif}#heroBox h2{margin:0 0 2px;font:700 22px Georgia,serif;color:#ffd98a;text-align:center;letter-spacing:.04em}#heroBox .sub{text-align:center;opacity:.8;margin-bottom:10px}#heroBox .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px}#heroBox .card{display:flex;gap:10px;background:#1c2b48;border:1px solid #5a6a8a;border-radius:10px;padding:9px}#heroBox .card.lock{opacity:.55;filter:saturate(.5)}#heroBox .card canvas{width:84px;height:84px;border-radius:8px;background:radial-gradient(#2a3a5a,#101828);border:1px solid #c8a24a;flex:none}#heroBox .nm{font:700 15px Georgia,serif;color:#ffd98a}#heroBox .gd{font-size:12px;opacity:.85}#heroBox .ds{font-size:12px;margin:4px 0;line-height:1.35}#heroBox .src{font-size:11px;opacity:.65;font-style:italic}#heroBox .st{font-size:11.5px;margin:3px 0;color:#cfe0ff}#heroBox .bl{font-size:11.5px;margin:2px 0}#heroBox .bl b{color:#ffd98a}#heroBox button{background:linear-gradient(#e8c870,#b08a30);color:#2a1a04;border:1px solid #6a4a10;border-radius:8px;font-weight:700;padding:6px 10px;cursor:pointer;margin-top:4px}#heroBox button[disabled]{background:#3a4258;color:#9aa;border-color:#2a3048;cursor:default}#heroBox .why{font-size:11.5px;color:#ffb0a0;margin-top:3px}#heroBox .tag{display:inline-block;font-size:10px;padding:1px 6px;border-radius:6px;background:#2a3a5a;margin-left:4px}';
{const s=document.createElement('style');s.textContent=HB_CSS;document.head.appendChild(s)}
const KIND_TXT={H:'figura histórica',L:'lenda / tradição',M:'narrativa mitológica',T:'associação temática (adaptação do jogo)'};
function blessLine(H,slot){const [k,nm]=H.bl[slot],o=hbOpts(k,slot);const lab=['Passiva','Ativa','Suprema'][slot];return '<div class="bl"><b>'+lab+' — '+nm+':</b> '+(o?o.d(o.v,o):'')+(slot?' <span class="tag">✨'+HB_COST[slot]+' · ⏳'+HB_CD[slot]+'s</span>':'')+(slot===2?' <span class="tag">Era Mítica</span>':'')+'</div>'}
function heroPortrait(key,team){const c=document.createElement('canvas');c.width=168;c.height=168;try{const sp=proFrame(key,'i',TEAMC[team]||TEAMC[0],'');const g=c.getContext('2d');const s=Math.min(168/sp.c.width*1.9,168/sp.c.height*2.6);g.imageSmoothingQuality='high';g.drawImage(sp.c,84-sp.c.width*s/2,150-sp.c.height*s*.92,sp.c.width*s,sp.c.height*s)}catch(e){}return c}
function openHeroBox(fort){const p=G.P[ME];let d=document.getElementById('heroBox');if(d)d.remove();d=document.createElement('div');d.id='heroBox';
 const keys=Object.values(HEROES).filter(H=>H.civ===p.civ).sort((a,b)=>a.era-b.era).map(H=>H.key);
 d.innerHTML='<div class="hb"><h2>⭐ Heróis Divinos</h2><div class="sub">'+CIVS[p.civ].n+' · cada deus do seu panteão tem um campeão. Um exemplar de cada por jogador.</div><div class="grid"></div><div style="text-align:center;margin-top:10px"><button data-x="1">Fechar</button></div></div>';
 const grid=d.querySelector('.grid');
 for(const key of keys){const H=HEROES[key],ut=UT[key],st=heroStatus(p,key),c=costOf(p,key),R=HERO_ROLE[H.role];const card=document.createElement('div');card.className='card'+(st.ok?'':' lock');card.appendChild(heroPortrait(key,ME));const info=document.createElement('div');
  const hp=Math.round(unitMaxHp(p,key,p.age));info.innerHTML='<div class="nm">'+H.name+'</div><div class="gd">'+GODS[H.god].ic+' '+GODS[H.god].n+' · '+CIVS[H.civ].n+' · '+(H.era===2?'Deus maior':AGES[H.era])+'</div><div class="ds">'+H.rel+' <span class="tag">'+KIND_TXT[H.kind]+'</span></div><div class="src">Fonte: '+H.src+'</div>'+
   '<div class="st">'+R.t+'<br>❤'+hp+' ⚔'+ut.atk+' 🛡'+ut.arm+' 👟'+ut.spd+(ut.rng?' 🎯'+ut.rng:'')+' · 👥'+ut.pop+' · ⏱'+ut.time+'s</div>'+blessLine(H,0)+blessLine(H,1)+blessLine(H,2)+
   '<div class="st">Custo: '+Object.entries(c).map(([k,v])=>(RES_I&&RES_I[k]?RES_I[k]:k)+v).join(' ')+' · Requer a '+AGES[Math.max(2,H.era)]+'</div>';
  const b=document.createElement('button');b.textContent=st.ok?'Recrutar':'Indisponível';b.disabled=!st.ok||!canPay(p,c)||!fort;if(st.ok&&!canPay(p,c))b.textContent='Recursos insuficientes';b.onclick=()=>{recruitHero(key,fort);openHeroBox(fort)};info.appendChild(b);if(!st.ok){const w=document.createElement('div');w.className='why';w.textContent=st.why;info.appendChild(w)}
  card.appendChild(info);grid.appendChild(card)}
 d.onclick=e=>{if(e.target===d||e.target.dataset.x)d.remove()};document.body.appendChild(d)}
function recruitHero(key,fort){if(!fort||fort.dead)return;if(typeof netGuest==='function'&&netGuest()){netSend({t:'CMD',c:'TRAIN_UNIT',code:'t:'+key,b:fort.id});msg('Pedido de recrutamento enviado.','g');return}runCode('t:'+key,fort);renderPanel()}
// ---------- ficha do herói no painel e botões das bênçãos ----------
function hbBtnLabel(u,s){const H=HEROES[u.type],[k,nm]=H.bl[s],st=hbState(u,s);return(s===2?'🌟':'✨')+' '+nm+'<br><small>'+(st.ok?'✨'+HB_COST[s]+' favor':st.lock?'🔒 Era Mítica':st.cd?'⏳ '+st.cd+' s':st.why)+'</small>'}
{const f=renderPanel;renderPanel=function(){const r=f.apply(this,arguments);try{if(!G)return r;const cm=document.getElementById('cmds'),inf=document.getElementById('info');
  if(sel.length===1&&sel[0].s&&sel[0].type==='fortress'&&sel[0].team===ME&&sel[0].done&&cm&&!cm.querySelector('[data-hbox]')){const st=cm.querySelector('button');const b=st?st.cloneNode(false):document.createElement('button');b.removeAttribute('data-c');b.dataset.hbox=1;b.className=(st&&st.className)||'';b.innerHTML='⭐<br>Heróis Divinos';b.title='Abrir a seção de Heróis Divinos';b.onclick=e=>{e.stopPropagation();openHeroBox(sel[0])};cm.insertBefore(b,cm.firstChild)}
  if(sel.length===1&&HEROES[sel[0].type]&&inf&&cm){const u=sel[0],H=HEROES[u.type];const box=document.createElement('div');box.className='hbsheet';box.style.cssText='margin-top:4px;padding:5px 7px;border-radius:8px;background:linear-gradient(#16223a,#0c1426);color:#f0e2b8;border:1px solid #c8a24a;font-size:11.5px;line-height:1.35';
   box.innerHTML='<b style="color:#ffd98a;font:700 13px Georgia,serif">⭐ '+H.name+'</b> · '+GODS[H.god].ic+' '+GODS[H.god].n+'<br>'+HERO_ROLE[H.role].t+'<br>⚔'+Math.round(stat(u,'atk'))+' 🛡'+Math.round(stat(u,'arm'))+' 👟'+(Math.round(stat(u,'spd')*100)/100)+(UT[u.type].rng?' 🎯'+stat(u,'rng'):'')+'<br><b>Passiva — '+H.bl[0][1]+':</b> '+(()=>{const o=HB_FX[H.bl[0][0]];return o.d(o.v,o)})();inf.appendChild(box);
   if(u.team===ME){const st=cm.querySelector('button');for(const s of [1,2]){const b=st?st.cloneNode(false):document.createElement('button');b.removeAttribute('data-c');b.dataset.hb=s;b.className=(st&&st.className)||'';b.innerHTML=hbBtnLabel(u,s);const o=hbOpts(H.bl[s][0],s);b.title=(s===2?'Suprema':'Ativa')+' — '+H.bl[s][1]+': '+o.d(o.v,o);b.disabled=!hbState(u,s).ok;b.onclick=e=>{e.stopPropagation();if(heroBlessCmd(u,s))renderPanel()};cm.appendChild(b)}}}}catch(e){}return r}}
// atualiza os rótulos de recarga sem refazer o painel inteiro
{let tk=0;const f=render;render=function(){f.apply(this,arguments);if(performance.now()-tk<400)return;tk=performance.now();try{if(sel.length===1&&HEROES[sel[0].type]){const u=sel[0];document.querySelectorAll('#cmds [data-hb]').forEach(b=>{const s=+b.dataset.hb;const h=hbBtnLabel(u,s);if(b.innerHTML!==h)b.innerHTML=h;b.disabled=!hbState(u,s).ok})}}catch(e){}}}
// brilho dourado sob os heróis divinos
{const f=drawUnitFull;drawUnitFull=function(u){if(UT[u.type]&&UT[u.type].dh&&!u.dead){try{const s=toScreenW(u.x,u.y);X.save();X.globalAlpha=.35+.12*Math.sin(G.t*2.5+u.id);X.strokeStyle='#ffd24a';X.lineWidth=2;X.beginPath();X.ellipse(s.x,s.y,14,7,0,0,7);X.stroke();X.restore()}catch(e){}}return f.apply(this,arguments)}}

/* ======================= p109: Dádivas sem repetição ======================= 
 Antes: a opção não escolhida continuava valendo e o sorteio preferia uma lista curta ligada ao deus, então a mesma dupla voltava em toda era.
 Agora: nenhuma dádiva já oferecida (escolhida ou recusada) volta na mesma partida. O sorteio é determinístico (civ+deus+jogador+era),
 o que mantém anfitrião e convidado com as mesmas opções. Os valores continuam iguais (+8% ou equivalente). */
function dogHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function dogOfferKeys(p,age,memo){memo=memo||{};if(memo[age])return memo[age];const seen=new Set((p.dog||[]).filter(d=>d.age<age).map(d=>d.k));for(let a=2;a<age;a++)for(const k of dogOfferKeys(p,a,memo))seen.add(k);
 const g=GODS[p.major],godK=new Set();(g.abil||[]).forEach(a=>a.pas&&Object.keys(a.pas).forEach(k=>godK.add(k)));Object.keys(g.pas||{}).forEach(k=>godK.add(k));
 const pick=(list,salt)=>{let L=list.filter(k=>!seen.has(k));if(!L.length)L=list.filter(k=>!(p.dog||[]).some(d=>d.k===k));if(!L.length)L=list.slice();const h=dogHash(p.civ+'|'+p.major+'|'+p.id+'|'+age+'|'+salt);const pref=L.filter(k=>godK.has(k));const src=pref.length&&h%3===0?pref:L;return src[h%src.length]};
 const r=[pick(DOG_MIL,'m'),pick(DOG_ECO,'e')];memo[age]=r;return r}
dogOptions=function(p,age){const [a,b]=dogOfferKeys(p,age);const va=MOD_ADD[a]?1:1.08,vb=b==='unitGold'?.92:MOD_ADD[b]?1:1.08;return[{k:a,v:va,n:'Caminho da Guerra',d:dogLabel(a,va),ic:'⚔'},{k:b,v:vb,n:'Caminho da Prosperidade',d:dogLabel(b,vb),ic:'🌾'}]};

/* ======================= p108: animação ligada ao movimento real + queda ao morrer + medições =======================
 - Caminhada só quando a unidade realmente se deslocou (antes: bastava ter destino, então andava parada quando bloqueada).
 - O quadro da passada avança pela distância percorrida (u.anim), então os pés não deslizam.
 - Corrida: unidades a mais de 2,3 casas/s inclinam o corpo para a frente.
 - Morte: o sprite da unidade tomba em 0,45 s e some, antes da mancha de corpo já existente.
 - Só visual: nenhuma regra de jogo, IA ou rede foi alterada. */
const AN8={moveWin:.14,run:2.3};
drawPro=function(u,tc,d,key){key=key||u.type;const t=UT[u.type],D=PRO_DEF[key];
 // movimento real medido entre quadros desenhados
 const now=G.t;if(u._px===undefined){u._px=u.x;u._py=u.y;u._pt=now}const dd=hyp(u.x-u._px,u.y-u._py),dtt=now-u._pt;
 if(dd>.0015&&dtt<.3){u._mvT=now;if(dtt>0)u._sp=Math.min(6,dd/dtt)}if(dtt>0||dd>.0015){u._px=u.x;u._py=u.y;u._pt=now}
 const moving=u.cls==='siege'||u.cls==='boat'?(u.goal&&u.st!=='idle'&&!u.working):(u._mvT!==undefined&&now-u._mvT<AN8.moveWin);
 let f='i';
 if(u.cd>t.rate-.45&&(u.st==='attack'))f=u.cd>t.rate-.22?'a0':'a1';
 else if(u.working&&u.cls==='vil'&&!moving)f=Math.floor(G.t*2.6+u.id*.37)%2?'a0':'a1';
 else if(moving)f='w'+(Math.floor(u.anim*1.4)%4+4)%4;
 const sp=proFrame(key,f,tc,D.vari?D.vari(u):''),sc=Math.min(t.sc||1,1.2)*(D.k||.62);X.save();X.scale(d*sc,sc);
 if(f[0]==='w'&&(u._sp||0)>AN8.run&&u.cls!=='siege'&&u.cls!=='boat')X.transform(1,0,-.07,1,0,0);
 else if(f==='i'&&u.cls!=='siege'&&u.cls!=='boat'){const br=1+Math.sin(G.t*2+u.id)*.012;X.scale(1,br)}
 X.drawImage(sp.c,-sp.w/2,-sp.h+4,sp.w,sp.h);X.restore()};
// queda ao morrer (quadro do próprio sprite, girando sobre os pés)
{const f=killUnit;killUnit=function(u,by){const was=u&&!u.dead;const r=f.apply(this,arguments);try{if(was&&u.dead&&u.cls!=='animal'&&!u.hidden&&G){const key=proKey(u);if(key){(G.dyn||(G.dyn=[])).push({key,tc:isPl(u.team)?TEAMC[u.team]:'#888',d:u.dir||1,x:u.x,y:u.y,t:G.t,sc:Math.min(UT[u.type].sc||1,1.2)*(PRO_DEF[key].k||.62)});if(G.dyn.length>60)G.dyn.shift()}}}catch(e){}return r}}
function drawDying(){if(!G||!G.dyn||!G.dyn.length)return;G.dyn=G.dyn.filter(e=>G.t-e.t<1);for(const e of G.dyn){if(!G.vis[(e.y|0)*N+(e.x|0)])continue;const k=Math.min(1,(G.t-e.t)/.45),ease=k*k*(3-2*k),a=G.t-e.t<.6?1:1-(G.t-e.t-.6)/.4;let sp;try{sp=proFrame(e.key,'i',e.tc,'')}catch(_){continue}
 const s=toScreenW(e.x,e.y);X.save();X.globalAlpha=Math.max(0,a);X.translate(s.x,s.y);X.scale(e.d*e.sc,e.sc);X.rotate(-ease*1.35);X.drawImage(sp.c,-sp.w/2,-sp.h+4,sp.w,sp.h);X.restore()}}
{const f=drawTerrainChunks;drawTerrainChunks=function(z,ox,oy){const r=f.apply(this,arguments);try{X.setTransform(z,0,0,z,ox,oy);drawDying()}catch(e){}return r}}

/* ======================= p110: desempenho — menos lixo de memória por tique e sprites de animais sem picos =======================
 Medido (Chrome headless, exército grande): ~13 MB alocados por segundo de jogo → coletas de lixo frequentes e pausas de até 400 ms.
 1) faScan (percepção dos animais): mesma lógica e mesma ordem de varredura, mas lendo a grade direto em vez de criar uma lista nova
    por animal a cada tique. Resultado idêntico — a IA dos animais não muda.
 2) rebuildGrid: reaproveita a lista de células usadas em vez de criar uma nova a cada tique.
 3) Quadros dos animais entram no mesmo orçamento por quadro que já existia para as unidades (PF): sem picos ao surgir um animal novo. */
faScan=function(u,E){const out={d:1e9,o:null,w:0,n:1,cx:u.x,cy:u.y,hum:0,lone:null};let sx=u.x,sy=u.y;
 const r=Math.max(E.al,E.coh*1.6||0),x=u.x,y=u.y,x0=Math.max(0,Math.floor(x-r)),x1=Math.min(N-1,Math.floor(x+r)),y0=Math.max(0,Math.floor(y-r)),y1=Math.min(N-1,Math.floor(y+r)),r2=r*r;
 for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){const c=GRID[yy*N+xx];if(!c||!c.length)continue;for(let j=0;j<c.length;j++){const o=c[j];const ex=o.x-x,ey=o.y-y;if(ex*ex+ey*ey>r2)continue;
  if(o===u||o.dead)continue;const d=hyp(o.x-u.x,o.y-u.y);
  if(o.type===u.type&&d<(E.coh||0)*1.6){out.n++;sx+=o.x;sy+=o.y}
  if(isPl(o.team)&&!o.hidden&&o.cls!=='boat'&&d<(E.avoid||5)){out.hum++;if(!out.lone||d<hyp(out.lone.x-u.x,out.lone.y-u.y))out.lone=o}
  const w=faThreat(u,o,E);if(w>0){const de=d/w;if(de<out.d){out.d=de;out.o=o;out.w=w;out.rd=d}}}}
 out.cx=sx/out.n;out.cy=sy/out.n;return out};
rebuildGrid=function(){for(let k=0;k<GUSED.length;k++)GRID[GUSED[k]].length=0;GUSED.length=0;for(const u of G.units){if(u.dead||u.hidden)continue;const x=u.x|0,y=u.y|0;if(x<0||y<0||x>=N||y>=N)continue;const i=y*N+x;let c=GRID[i];if(!c)c=GRID[i]=[];if(!c.length)GUSED.push(i);c.push(u)}};
const FAQ={q:[],s:new Set()};
{const ff=faPF;faPF=function(type,f,v){const c=FA_C[type+'|'+f+'|'+v];if(c)return c;
 if(PF.left<=0){const fb=FA_C[type+'|i|'+v]||FA_C[type+'|w0|'+v];if(fb){const k=type+'|'+f+'|'+v;if(!FAQ.s.has(k)){FAQ.s.add(k);FAQ.q.push([type,f,v])}return fb}}
 const a=performance.now(),r=ff.call(this,type,f,v);PF.left-=performance.now()-a;
 if(f==='i')for(let i=0;i<8;i++){const k=type+'|w'+i+'|'+v;if(!FA_C[k]&&!FAQ.s.has(k)){FAQ.s.add(k);FAQ.q.push([type,'w'+i,v])}}return r}}
{const f=render;render=function(){f.apply(this,arguments);try{let n=0;while(PF.left>0&&FAQ.q.length&&n<3){const [t,fr,v]=FAQ.q.shift();FAQ.s.delete(t+'|'+fr+'|'+v);if(!FA_C[t+'|'+fr+'|'+v]){const a=performance.now();faPF(t,fr,v);PF.left-=performance.now()-a}n++}}catch(e){}}}
{const f=startGame;startGame=function(){FAQ.q.length=0;FAQ.s.clear();return f.apply(this,arguments)}}

/* ======================= p111: PC — manchas de chão sob recursos removidas (autorizado pelo jogador; ~3,9 ms/quadro no Alta) ======================= */
if(typeof IS_PC!=='undefined'&&IS_PC){const RG0=drawResGrounds,NORES=[];drawResGrounds=function(onScr){if(!G)return;const r=G.res;G.res=NORES;try{return RG0(onScr)}finally{G.res=r}}}// só as manchas sob recursos somem; ruínas, marcas de queimado e círculos sagrados continuam


// ================= Apuração mitológica (dez/2026): criaturas, bônus, poderes e heróis fiéis aos mitos =================
// Ver AUDITORIA-MITOLOGICA.md. Roda depois de todos os dados: só ajusta GODS, UT, CIVS e HERO_BY_GOD.
{const nova=(k,base,n,flt,ic)=>{if(UT[k]||!UT[base])return;UT[k]=Object.assign({},UT[base],{n});if(ic)UT[k].ic=ic;delete UT[k].orig;
  if(PRO_DEF[base]&&PRO_DRAW[base]){PRO_DEF[k]=Object.assign({},PRO_DEF[base]);PRO_DRAW[k]=flt?recolor(PRO_DRAW[base],flt):PRO_DRAW[base]}
  if(MSK[base])MSK[k]=Object.assign({},MSK[base])};
 // criaturas novas (desenho derivado de uma base parecida)
 nova('crisomalo','agbo','Crisómalo, o Carneiro do Velo de Ouro','sepia(1) saturate(3) brightness(1.25)','🐏');
 nova('pombasaf','pombab','Pombas de Afrodite','sepia(.4) hue-rotate(300deg) saturate(1.6)','🕊');
 nova('ascalafo','coruja','Ascálafo, o Vigia do Pomar','brightness(.55) saturate(.6) hue-rotate(220deg)','🦉');
 nova('cratobia','guerferro','Cratos e Bia, Força e Violência','sepia(.6) saturate(1.4) brightness(1.1)','⚔');
 nova('wepwawet','anubita','Wepwawet, o Abridor de Caminhos','grayscale(.7) brightness(1.2)','🐺');
 nova('heqet','ra','Rãs de Heqet','hue-rotate(40deg) saturate(1.3)','🐸');
 nova('einhtyr','guerferro','Einherjar de Tyr','grayscale(.5) brightness(1.05)','🛡');
 nova('falcfrigg','falcao','Falcão de Frigg (manto de penas)','grayscale(.6) brightness(1.2)','🦅');
 nova('cavbaldr','gulltop','Cavalo de Baldr','grayscale(1) brightness(1.5)','🐴');
 nova('ivaldi','guerferro','Filhos de Ívaldi, Anões Ferreiros','brightness(.8) sepia(.5)','⚒');
 nova('aguiahid','aguiaz','Águia do Hidromel','hue-rotate(-30deg) saturate(1.4)','🦅');
 nova('gullin','javali','Gullinbursti, o Javali de Ouro','sepia(1) saturate(3.5) brightness(1.3)','🐗');
 nova('tecolote','coruja','Tecolote, a Coruja de Mictlán','brightness(.5) saturate(.4)','🦉');
 nova('venado2','cervo','Veado de Duas Cabeças','hue-rotate(-20deg) brightness(.9)','🦌');
 nova('sapoterra','ra','Sapo da Terra (Tlaltecuhtli)','brightness(.75) sepia(.6)','🐸');
 nova('yvytu','afefe','Yvytu, o Vento da Tempestade','hue-rotate(180deg) brightness(.9)','🌪');
 nova('mainumby','colibri','Mainumby, o Beija-flor Primordial','hue-rotate(60deg) saturate(1.4)','🐦');
 nova('caititu','javali','Caititu, Montaria da Caapora','brightness(.85) sepia(.3)','🐗');
 nova('petyngua','esprio','Fumaça do Petyngua (cachimbo sagrado)','grayscale(1) brightness(1.3)','💨');
 nova('tataypy','gfogo','Tatá-ypy, o Fogo Primordial','hue-rotate(-15deg) saturate(1.6)','🔥');
 if(UT.gmontanha)UT.gmontanha.n='Mökkurkálfi, o Gigante de Barro';
 // criatura de cada deus menor
 const MIN={hermes:'crisomalo',hera:'argos',afrodite:'pombasaf',persefone:'ascalafo',nike:'cratobia',ptah:'apis',hapi:'heqet',
  tyr:'einhtyr',frigg:'falcfrigg',baldr:'cavbaldr',sif:'ivaldi',bragi:'aguiahid',freyr:'gullin',
  xolotl:'xolo',mictlan:'tecolote',mixcoatl:'venado2',itzpapalotl:'tzitzimitl',tlaltecuhtli:'sapoterra',caapora:'caititu',jakaira:'petyngua',mona:'tataypy'};
 for(const g in MIN)if(GODS[g]&&UT[MIN[g]])GODS[g].myth=MIN[g];
 const troca=(g,de,para)=>{const c=GODS[g]&&GODS[g].creatures;if(c&&UT[para]){const i=c.indexOf(de);if(i>=0)c[i]=para}};
 troca('osiris','apis','wepwawet');troca('loki','skoll','lobo');troca('tupa','jacare','yvytu');troca('nanderu','jaguarete','mainumby');
 // bônus fiéis ao mito (texto gerado dos valores reais)
 const pt=p=>Object.keys(p).map(k=>modPhrase(k,p[k])).join(' · ');
 const PAS={hades:{gold:1.12,mythHp:1.1},osiris:{food:1.12,bldHp:1.05},sekhmet:{infAtk:1.1},dioniso:{favor:1.15},obaluaie:{regen:1},mona:{mythAtk:1.1}};
 for(const g in PAS)if(GODS[g]){GODS[g].pas=PAS[g];GODS[g].pt=pt(PAS[g])}
 if(GODS.tezca)GODS.tezca.pt=GODS.tezca.pt.replace('Cavalaria','Guerreiros Águia (cavalaria)');
 // poderes
 if(GODS.atena){GODS.atena.power='armor';GODS.atena.pn='Égide de Atena'}
 if(GODS.anubis)GODS.anubis.pn='Guardião da Necrópole';
 // Jasy: na tradição guarani é o irmão mais novo de Kuaray
 if(GODS.jasy)for(const a of GODS.jasy.abil||[])if(a.n==='Senhora da Noite')a.n='Senhor da Noite';
 // heróis: Starkaðr é o protegido de Odin
 {const a='hd_odin',b='hd_ymir';for(const M of[UT,HEROES,PRO_DEF,PRO_DRAW,MSK])if(M[a]&&M[b]){const t=M[a];M[a]=M[b];M[b]=t}
  for(const[k,g]of[[a,'odin'],[b,'ymir']])for(const M of[UT,HEROES])if(M[k]&&'god'in M[k]){M[k].god=g;if('key'in M[k])M[k].key=k}}
 // civilizações
 if(CIVS.ior)CIVS.ior.n='Iorubás e Fon';
 if(CIVS.tupi)CIVS.tupi.desc+=' Os deuses unem a tradição guarani (Ñanderu, os gêmeos Kuaray e Jasy, Tupã do trovão) e o panteão tupi registrado no séc. XIX (Rudá, Anhangá, Caapora, Curupira).';
}

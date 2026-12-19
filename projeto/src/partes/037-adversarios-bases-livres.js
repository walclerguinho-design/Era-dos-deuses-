/* ======================= p123: MAIS ADVERSÁRIOS — bases sempre acessíveis =======================
 Com até 4 jogadores (você + 3, ou 2×2 com aliado) as bases ocupam os quatro cantos do mapa. Em alguns mapas
 (Val'era, Krikwal) um canto pode ficar cercado de montanha/gelo; o gerador então transforma a clareira inteira
 em montanha ("tudo que não é alcançável a pé a partir da base 0 vira montanha") e os aldeões nascem presos.
 Este passo roda DEPOIS de todas as camadas do gerador: reabre a clareira de cada base e cava um corredor
 (só por montanha/rocha, nunca pela água) até a parte do mapa que a base 0 alcança. */
{const gmB=genMap;genMap=function(S){const m=gmB(S);try{if(G&&G.bases&&G.bases.length>2&&m&&m.tile)liberarBases(m)}catch(e){console.warn('[bases] reparo falhou',e)}return m}}
function liberarBases(m){const T=m.tile,B=m.block,agua=i=>T[i]===4||T[i]===9,rocha=i=>T[i]===6||T[i]===8;
 const abrir=(i)=>{if(rocha(i)){T[i]=0;B[i]=0}};
 const alcance=()=>{const b0=G.bases[0],s=new Uint8Array(N*N),st=[b0.y*N+b0.x];s[st[0]]=1;
  while(st.length){const c=st.pop(),cx=c%N,cy=(c/N)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const ni=ny*N+nx;if(s[ni]||B[ni])continue;s[ni]=1;st.push(ni)}}return s};
 for(const b of G.bases){
  // clareira: raio 6,5 em volta do Centro da Cidade
  for(let y=b.y-7;y<=b.y+7;y++)for(let x=b.x-7;x<=b.x+7;x++)if(x>0&&y>0&&x<N-1&&y<N-1&&hyp(x-b.x,y-b.y)<6.6)abrir(y*N+x);
  const vivo=alcance();if(vivo[b.y*N+b.x])continue;
  // corredor: caminho mais curto (busca em largura) atravessando só terra/montanha até a área alcançável
  const prev=new Int32Array(N*N).fill(-1),ini=b.y*N+b.x,q=[ini];prev[ini]=ini;let fim=-1;
  for(let h=0;h<q.length&&fim<0;h++){const c=q[h],cx=c%N,cy=(c/N)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(nx<1||ny<1||nx>=N-1||ny>=N-1)continue;const ni=ny*N+nx;if(prev[ni]>=0||agua(ni))continue;prev[ni]=c;if(vivo[ni]){fim=ni;break}q.push(ni)}}
  if(fim<0)continue;
  for(let c=fim;c!==ini;c=prev[c]){const cx=c%N,cy=(c/N)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)abrir((cy+dy)*N+cx+dx)}}
}

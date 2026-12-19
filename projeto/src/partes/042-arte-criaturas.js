// ================= Arte nova das criaturas míticas (desenho vetorial detalhado, estilo SVG via Path2D) =================
// Cada criatura tem poses próprias (parada / em movimento / ataque). ART2.reg(chave, caixa, função de desenho).
const ART2=(()=>{const P={},path=d=>P[d]||(P[d]=new Path2D(d));
 const OL='#22190f';
 function sh(x,d,fill,lw,stroke){const p=path(d);x.fillStyle=fill;x.fill(p);if(lw){x.strokeStyle=stroke||OL;x.lineWidth=lw;x.lineJoin='round';x.stroke(p)}}
 function ln(x,d,col,lw){x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.stroke(path(d))}
 function lg(x,x0,y0,x1,y1,cs){const g=x.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
 function rg(x,cx,cy,r,cs){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
 function eye(x,cx,cy,r,iris,look){x.beginPath();x.arc(cx,cy,r+1.4,0,7);x.fillStyle=OL;x.fill();x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle=rg(x,cx-r*.3,cy-r*.3,r*1.3,['#fff8c0',iris,'#8a5a00']);x.fill();
  x.beginPath();x.arc(cx+(look||0),cy,r*.48,0,7);x.fillStyle='#0b0704';x.fill();x.beginPath();x.arc(cx-r*.35+(look||0)*.5,cy-r*.4,r*.24,0,7);x.fillStyle='#fff';x.fill()}
 function reg(k,W,H,kk,fn){if(!UT[k])return;PRO_DEF[k]={W,H,k:kk};PRO_DRAW[k]=fn;UT[k].art='own';UT[k].art2=1;for(const q in PRO)if(q.indexOf(k)===0)delete PRO[q]}
 return{sh,ln,lg,rg,eye,reg,OL,path}})();

// ---------- Urutau (Mãe-da-lua): pousado num toco quando parado (a famosa camuflagem de galho), voa batendo asas ----------
{const {sh,ln,lg,rg,eye,OL}=ART2;
 const BARK=['#cbbfa6','#9a8c72','#5e5240'];
 function streaks(x,pts){for(const[a,b,c,d]of pts)ln(x,'M'+a+' '+b+'L'+c+' '+d,'rgba(40,30,18,.55)',1.1)}
 function perched(x,F){
  // toco de galho quebrado
  sh(x,'M-11 0C-12-12-10-26-9-36L-5-33-2-38 2-34 6-39 9-35C10-24 11-12 12 0Z',lg(x,-12,0,12,0,['#4a3624','#7a5a3a','#3a2818']),1.6);
  ln(x,'M-6-4C-5-14-6-22-4-30','#2e2014',1);ln(x,'M5-2C6-12 4-20 6-28','#2e2014',1);
  // cauda descendo rente ao toco (imita o galho)
  sh(x,'M-5-46L-9-14-3-12 5-44Z',lg(x,-8,-40,4,-14,['#a89a80','#6a5c46']),1.6);
  for(let i=0;i<4;i++)ln(x,'M'+(-7.5+i*.6)+' '+(-38+i*7)+'L'+(2.6-i*.4)+' '+(-40+i*7),'rgba(40,30,18,.6)',1.2);
  // corpo ereto
  sh(x,'M0-92C15-90 17-68 13-50C9-40-9-40-13-50C-17-68-15-90 0-92Z',lg(x,-14,-90,14,-42,BARK),2);
  streaks(x,[[-6,-74,-7,-62],[-1,-70,-2,-56],[4,-72,4,-60],[8,-66,8,-54],[-9,-62,-9,-52],[0,-56,1,-46]]);
  for(const[a,b]of[[-4,-66],[3,-62],[-7,-56],[6,-52],[-2,-50]]){x.beginPath();x.ellipse(a,b,1.6,1,0,0,7);x.fillStyle='rgba(240,230,205,.8)';x.fill()}
  // asa dobrada
  sh(x,'M7-82C17-72 17-54 11-42L6-46C10-58 10-70 3-79Z',lg(x,4,-80,16,-44,['#8a7c64','#4e4434']),1.6);
  for(let i=0;i<4;i++)ln(x,'M'+(8+i*.8)+' '+(-74+i*8)+'L'+(13+i*.3)+' '+(-72+i*8),'rgba(235,225,200,.7)',1);
  // cabeça larga e achatada
  sh(x,'M-15-80C-16-94-7-101 1-100C10-100 17-94 15-80C10-76-10-76-15-80Z',lg(x,0,-101,0,-76,['#d6cbb2','#a0927a','#6a5e4a']),2);
  ln(x,'M-8-97L-6-93M-2-99L-1-95M4-99L4-95M9-97L8-93','rgba(40,30,18,.5)',1);
  eye(x,-6,-87,5.2,'#f2c21a',.6);eye(x,6.5,-87,5.2,'#f2c21a',.6);
  // bico minúsculo e a boca enorme (marca do urutau)
  ln(x,'M-11-79.5C-5-77.5 5-77.5 12-79.5',OL,1.3);sh(x,'M0-82L3-82 1.5-78Z','#3a2e22',.8);
  // cerdas
  ln(x,'M-11-80L-14-82M12-80L15-82',OL,.8)}
 function flying(x,F){const a=F.walk?Math.sin(F.ph)*0.75:0,y=-74-F.bob*2;x.save();x.translate(0,y);x.scale(1.2,1.2);
  const wing=(ang,far)=>{x.save();x.translate(-2,-2);x.rotate(-0.1+ang*.6+(far?.3:0));if(far)x.scale(.82,.82);
   sh(x,'M0 0C6-14 22-36 50-46C54-38 48-28 42-22C34-12 24-2 10 6Z',lg(x,0,0,50,-40,far?['#6a5c48','#3e3426']:['#a89a80','#6a5c46','#4a3e2e']),1.8);
   for(let i=1;i<6;i++)ln(x,'M'+(6+i*7)+' '+(-6-i*5.5)+'L'+(10+i*6)+' '+(1-i*4),'rgba(40,30,18,.55)',1.2);
   for(let i=1;i<5;i++){x.beginPath();x.ellipse(12+i*8,-8-i*6,1.8,1,-.6,0,7);x.fillStyle='rgba(235,225,200,.7)';x.fill()}x.restore()};
  wing(a,1);
  // cauda longa barrada
  sh(x,'M-14-2L-50 6-48-6-14-8Z',lg(x,-50,0,-14,0,['#5e5240','#9a8c72']),1.6);for(let i=1;i<5;i++)ln(x,'M'+(-14-i*8)+' '+(-7.5+i*.3)+'L'+(-15-i*8)+' '+(-1.5+i*1.6),'rgba(40,30,18,.6)',1.3);
  // corpo
  sh(x,'M-18-4C-14-14 6-16 16-10C22-4 18 6 8 8C-6 10-18 6-18-4Z',lg(x,0,-16,0,10,BARK),2);
  streaks(x,[[-10,-8,-4,-6],[-2,-10,5,-8],[0,-2,8,0],[-12,0,-5,2]]);
  wing(-a,0);
  // cabeça
  x.translate(18,-10);sh(x,'M-10 4C-12-8-4-14 4-13C12-13 16-6 14 4C9 8-6 8-10 4Z',lg(x,0,-14,0,8,['#d6cbb2','#a0927a','#6a5e4a']),2);
  eye(x,-1,-4,4.6,'#f2c21a',.8);eye(x,9,-4,4.6,'#f2c21a',.8);
  if(F.atk){const o=F.atk===2?7:4;sh(x,'M-6 3C-2 '+(3+o)+' 10 '+(3+o)+' 13 2C8 4 -2 4-6 3Z','#6a1a14',1.4);sh(x,'M-3 4C0 '+(3+o*.7)+' 8 '+(3+o*.7)+' 10 3Z','#c0504a',0)}
  else ln(x,'M-7 3C-1 5 7 5 13 2',OL,1.2);
  x.restore()}
 ART2.reg('urutau',200,175,.52,(x,F,tc)=>{
  x.save();x.globalAlpha=.25;x.beginPath();x.ellipse(0,-2,20,5,0,0,7);x.fillStyle='#000';x.fill();x.restore();
  if(F.walk||F.atk)flying(x,F);else perched(x,F);
  if(tc){x.beginPath();x.ellipse(0,-1,9,2.2,0,0,7);x.fillStyle=tc;x.globalAlpha=.6;x.fill();x.globalAlpha=1}})}

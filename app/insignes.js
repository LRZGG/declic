/* Vignettes du profil. Les façades restent lisibles à petite échelle.
   La profondeur fuit vers la droite. Les dessins sont partagés par les vues. */
window.INSIGNES=(()=>{
const papier='var(--papier)',pierre='var(--pierre)',gris='var(--ombre)',nuit='var(--creux)',
      trait='var(--mine)',fin='var(--filet)',bleu='var(--indigo)',clair='var(--azur)';
const suite=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const g=(t,corps)=>`<g transform="${t}">${corps}</g>`;
const place=(x,y,s,k=1)=>g(`translate(${x} ${y}) scale(${k})`,s);
const forme=(d,c=papier,l=trait,w=1.15)=>`<path d="${d}" fill="${c}" stroke="${l}" stroke-width="${w}"/>`;
const filet=(d,l=fin,w=.82)=>forme(d,'none',l,w);
const rect=(x,y,w,h,c,l,a)=>forme(`M${x} ${y}h${w}v${h}h-${w}Z`,c,l,a);
const rond=(x,y,a,b,c=papier,l=trait,w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${l}" stroke-width="${w}"/>`;
const point=(x,y,r=1,c=trait)=>rond(x,y,r,r,c,'none');
const axe=(x,y,r)=>rond(x,y,r,r,pierre)+rond(x,y,r*.54,r*.54,gris)+point(x,y,1);
const sommet=(x,y,w,d,c=papier)=>forme(`M${x} ${y}l${d*.6} ${-d*.5}h${w}l${-d*.6} ${d*.5}Z`,c);
const bloc=(x,y,w,d,h,c=pierre,t=papier,b=gris)=>
  forme(`M${x+w} ${y}l${d*.6} ${-d*.5}v${h}l${-d*.6} ${d*.5}Z`,b)+rect(x,y,w,h,c)+sommet(x,y,w,d,t);
const bande=(y,w,d,h,c)=>bloc(-w/2,y,w,d,h,c);
const flanc=(x,y,corps)=>g(`matrix(.6 -.5 0 1 ${x} ${y})`,corps);
const table=(x,y,corps)=>g(`matrix(1 0 .6 -.5 ${x} ${y})`,corps);
const hatch=(x,y,w,h,n)=>suite(n,i=>filet(`M${x+(i+.5)*w/n} ${y}v${h}`));
const oblique=(x,y,s)=>g(`matrix(1 .16 0 1 ${x} ${y})`,s);
function cyl(x,y,r,h,c=pierre){
  const b=.25*r;
  return forme(`M${x-r} ${y}a${r} ${b} 0 0 0 ${2*r} 0v${h}a${r} ${b} 0 0 1 ${-2*r} 0Z`,c)
    +forme(`M${x+.4*r} ${y}L${x+r} ${y}v${h}q${-r*.14} ${b*.7} ${-r*.6} ${b*.9}Z`,c===bleu?nuit:gris,'none')
    +rond(x,y,r,b,c===bleu?clair:papier);
}
function socle(div){
  return forme('M-65 162H64L110 124 48 110 -67 153Z','var(--halo)','none')
    +bande(157,122,56,5)+bande(145,116,52,12)
    +flanc(58,145,hatch(0,0,52,12,5))
    +suite(4,i=>rect(-53+27*i,148,24,6,i<=div?bleu:papier,i<=div?bleu:fin,.95))
    +bande(142,122,56,3);
}
// Une colonne complète, chapiteau, volutes, cannelures et plinthe.
function colonne(x,y,h,w){
  const motif=bloc(-11,-5,22,10,5)+cyl(2,-9,10,4)
    +forme('M-6 -73H10L11 -10Q2 -6 -7 -10Z',pierre)
    +forme('M5 -72H10L11 -10 6 -9Z',gris,'none')
    +suite(7,i=>filet(`M${-5+i*2.35} -72l${(i-3)*.25} 62`,i>4?trait:fin,.75))
    +cyl(2,-77,9,4)+forme('M-10 -85H14L11 -77Q2 -74 -7 -77Z',pierre)
    +bloc(-11,-91,22,11,6)+rect(-10,-85,20,4,gris)
    +[-8,8].map(v=>rond(v,-82,3.8,3.8)+point(v,-82,1.6,fin)).join('');
  return g(`translate(${x} ${y}) scale(${w/22} ${h/91})`,motif);
}
function entablement(y,w,d){
  return bande(y+11,w,d,5)+bande(y+3,w,d,8,pierre)
    +suite(12,i=>rect(-w/2+2+i*w/12,y+4,w/28,6,gris,fin,.65))
    +flanc(w/2,y+3,hatch(0,0,d,8,7))+bande(y,w+6,d+2,3);
}
function arc(){
  const v=(a,r)=>[r*Math.cos(a),99-r*Math.sin(a)].join(' ');
  return forme('M-49 140V48H49V140H26V99A26 26 0 0 0 -26 99V140Z',gris)
    +forme('M-26 141V99L-8 84V126Z',nuit)
    +forme('M-26 99A26 26 0 0 1 26 99L44 84A26 26 0 0 0 -8 84Z',nuit)
    +flanc(49,48,rect(0,0,30,92,gris)+hatch(0,0,30,92,5))
    +forme('M-49 141V50H49V141H26V99A26 26 0 0 0 -26 99V141Z',pierre)
    +suite(10,i=>{const a=i*Math.PI/10,b=a+Math.PI/10;
      return forme(`M${v(a,27)}L${v(a,40)}A40 40 0 0 0 ${v(b,40)}L${v(b,27)}Z`,i%2?pierre:papier,trait,.85)})
    +forme('M-6 55H6L4 75H-4Z',bleu)
    +[-38,38].map(x=>bloc(x-13,135,26,4,7)+rect(x-10,103,20,32,pierre)+suite(4,i=>filet(`M${x-10} ${109+i*7}h20`))
      +bloc(x-13,98,26,4,5)).join('')
    +entablement(40,102,32)+bande(26,99,30,14)+rect(-25,29,50,8,papier)
    +filet('M-20 32H20M-16 35H16')+bande(22,108,32,4);
}
function temple(){
  return bande(135,112,48,6)+bande(131,105,46,4)
    +bloc(-41,70,82,28,61,gris)+rect(-12,87,24,44,nuit)
    +[3,2,1].map(i=>colonne(45+i*6,131-i*5,57,13)).join('')
    +suite(6,i=>colonne(-45+i*18,131,57,14))
    +entablement(58,108,42)
    +forme('M-55 58 0 30 55 58Z',pierre)
    +forme('M-41 54 0 35 41 54Z',gris)
    +forme('M0 30 26 8 81 36 55 58Z',clair)
    +suite(7,i=>filet(`M${4+i*7} ${32+i*3.55}l26 -22`,bleu,.9))
    +forme('M-59 58 0 26 59 58 56 60 0 32 -56 60Z')
    +rond(0,46,5.3,5.3,papier)+point(0,46,2.7,bleu);
}
function coupole(){
  const d=forme('M-43 65C-43 37 -23 20 0 18C23 20 43 37 43 65Q0 81 -43 65Z',clair)
    +suite(11,i=>{const x=(i-5)*8;return filet(`M0 18Q${x} 23 ${x} ${73-(x*x)/215}`,bleu,1.2)})
    +forme('M-43 65Q0 81 43 65V71Q0 91 -43 71Z')
    +cyl(0,13,9,7)+cyl(0,9,6,6,bleu)+point(0,7,3);
  return bande(137,113,49,5)+bande(133,105,46,4)
    +cyl(8,76,45,45,gris)
    +suite(8,i=>{const a=(i+.45)*Math.PI/8,x=49*Math.cos(a)+6,y=119+12*Math.sin(a);return colonne(x,y,41,10)})
    +cyl(8,76,52,6)+cyl(8,60,46,16)
    +suite(11,i=>{const a=(i+.5)*Math.PI/11;return rect(6+45*Math.cos(a),62+11*Math.sin(a),4,10,nuit,trait,.7)})
    +place(8,1,d,.93)
    +bloc(-33,102,66,21,31,nuit)+suite(4,i=>colonne(-34+i*22,133,33,10))
    +bande(95,79,20,6)+forme('M-42 96 0 77 42 96Z')+forme('M-28 92 0 82 28 92Z',gris);
}
const etudes=[
  ()=>bande(134,58,32,8)+bande(120,49,29,14)+bande(115,54,30,5)
    +forme('M-16 115H16L11 38H-11Z',pierre)+forme('M16 115 31 102 23 28 11 38Z',gris)
    +forme('M-11 38H11L6 15Z',papier)+forme('M6 15 11 38 23 28Z',bleu)
    +rect(-5,54,10,27,papier)+hatch(-4,58,8,19,3)+filet('M-15 101H15L30 88'),
  ()=>bande(136,63,36,6)+bande(119,52,30,17)+rect(-15,124,30,7,bleu)
    +colonne(-4,119,95,37)+bloc(-24,17,45,22,6),
  ()=>bande(135,98,39,7)+[17,0].map(y=>[-32,32].map(x=>colonne(x+.6*y,135-.5*y,88,23)).join('')).join('')
    +entablement(31,96,34)+rect(-46,43,92,3,bleu,bleu)+bande(26,101,36,5),
  arc,temple,coupole
];
const cache=new Map();
function svg(cle,classe,vue,dessin){
  if(!cache.has(cle))cache.set(cle,`<svg class="${classe} gravure" viewBox="${vue}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${dessin()}</svg>`);
  return cache.get(cle);
}
function blason(r,div=0){
  if(r<0)return '';
  return svg('r'+r+div,'blason','0 -4 184 188',()=>oblique(77,4,socle(div)+etudes[r]()));
}

// L'échiquier. Les rangées sont peintes de l'arrière vers l'avant.
function echiquier(){
  const pied=(x,y,r)=>cyl(x,y-4,r,4)+cyl(x,y-7,r*.82,3);
  const pion=pied(0,0,9)+forme('M-6 -7Q-2 -12 -3 -20H3Q2 -12 6 -7Q0 -4 -6 -7Z')+cyl(0,-19,5,2)+rond(0,-24,5.3,5.3);
  const tour=pied(0,0,11)+forme('M-8 -7Q-5 -19 -7 -28H7Q5 -19 8 -7Q0 -3 -8 -7Z',pierre)
    +cyl(0,-32,10,5)+rond(0,-32,6,1.8,nuit)+[-9,-2,5].map(x=>rect(x,-37,4,6,pierre)).join('');
  const cavalier=cyl(0,-5,18,5,bleu)+cyl(0,-10,16,5,clair)
    +forme('M-13 -10C-7 -26 9 -28 6 -43L-11 -31 -20 -35 -16 -46 -9 -52 -7 -61 0 -57 3 -68 9 -60Q27 -53 19 -29L15 -11Q2 -4 -13 -10Z',bleu)
    +forme('M4 -57Q23 -50 12 -23L19 -27Q27 -53 9 -60Z',clair)
    +suite(6,i=>filet(`M${[10,14,16,16,15,14][i]} ${-51+5*i}l5 -2`,nuit,.9))
    +filet('M-14 -43L-8 -46 -2 -54M-10 -34Q0 -42 6 -43M9 -44Q13 -34 4 -27',papier,1.2)
    +point(-5,-52,1.7,papier)+point(-15,-37,1.2,papier)+cyl(0,-12,16,2,bleu);
  const plan=g('matrix(1 .5 -1 .5 140 38)',
    rect(-4,-4,136,136,pierre)+suite(64,i=>rect(16*(i%8),16*Math.floor(i/8),16,16,(i+Math.floor(i/8))%2?gris:papier,fin,.7))
    +[[-2,-2],[-2,130],[130,-2],[130,130]].map(([x,y])=>point(x,y,1)).join(''));
  const pieces=[[0,1,tour],[1,3,pion],[2,0,pion],[5,1,tour],[2,5,pion],[4,4,place(0,0,cavalier,1.07)],[6,3,pion],[5,7,tour]];
  return forme('M6 121 140 52 274 121 140 193Z','var(--halo)','none')
    +forme('M4 102 140 170 276 102V113L140 181 4 113Z',pierre)
    +forme('M140 170 276 102V113L140 181Z',gris)+filet('M4 109 140 177 276 109')+plan
    +pieces.map(([x,y,s])=>place(140+(x-y)*16,46+(x+y)*8,s)).join('');
}
function pont(){
  const poutre=(x,y,X,Y,w=4,c=pierre)=>filet(`M${x} ${y}L${X} ${Y}`,trait,w+1.6)+filet(`M${x} ${y}L${X} ${Y}`,c,w);
  const travee=()=>suite(6,i=>{
    const x=34*i;
    return poutre(x,0,x+17,-39,3,clair)+poutre(x+17,-39,x+34,0,3,clair)
      +poutre(x+17,-39,x+17,0,1.3)+axe(x,0,3.8)+axe(x+17,-39,3.7);
  })+poutre(17,-39,187,-39,4,bleu)+poutre(0,0,204,0,5,bleu)
    +suite(7,i=>axe(i*34,0,3))+suite(6,i=>point(17+i*34,-39,1.9,papier));
  const pile=bloc(-11,155,22,44,7)+bloc(-7,110,14,39,45)+rect(-3,115,6,36,gris)
    +bloc(-10,104,20,43,6)+flanc(7,110,suite(4,i=>filet(`M0 ${i*10}h39`)));
  return oblique(21,3,
    suite(15,i=>filet(`M${(i%4)*54+12} ${130+(i*19)%35}h${18+(i*23)%40}`,fin,.85))
    +[0,68,136,204].map(x=>place(x,0,pile)).join('')
    +place(24,78,travee())
    +suite(6,i=>poutre(17+i*34,59,41+i*34,39,3,gris))
    +bloc(-4,98,212,40,6)+table(0,98,suite(9,i=>rect(4+22*i,19,14,2,papier,fin,.7)))
    +suite(17,i=>filet(`M${12*i} 97v-11`,trait,1.3))+filet('M0 86H204M0 92H204',trait,1.5)
    +place(0,98,travee()));
}
function lunette(){
  const jambe=(x,y)=>g(`translate(139 97) rotate(${-Math.atan2(x-139,y-97)*180/Math.PI})`,(()=>{
    const h=Math.hypot(x-139,y-97);
    return rect(-4,0,8,h-8,pierre)+rect(-6,0,12,h*.61)+rect(1,0,5,h*.61,gris)+rect(-7,h*.6,14,6,bleu)
      +rect(-5,h-10,10,8,gris)+forme(`M-5 ${h-2}h10L0 ${h+4}Z`,nuit)+suite(4,i=>point(-1,h*.61+10+i*4,.85));
  })());
  const tube=g('translate(139 66) rotate(-23)',
    rect(-105,-7,34,14,gris)+rect(-111,-11,11,22,pierre)+hatch(-110,-10,9,20,4)
    +rect(-94,-9,17,18,papier)+rect(-82,-13,15,26,pierre)
    +rect(-70,-18,140,36,pierre)+rect(-70,6,140,11,gris,'none')+filet('M-70 -11H70',papier,3)
    +[-66,-23,18,62].map(x=>rect(x,-20,8,40,gris)+rect(x,-17,5,30,pierre,fin)+point(x+3,0,1.3)).join('')
    +rect(-46,-26,5,8,gris)+rect(-18,-26,5,8,gris)+rect(-58,-32,54,8,pierre)+rect(-7,-34,7,12,gris)
    +rect(66,-23,31,46,bleu)+filet('M68 -16H96',clair,2)+rond(98,0,9,23,papier)
    +rond(98,0,6,19,nuit)+rond(99,0,4,15,bleu)+filet('M98 -11L97 0',papier,1.8)
    +rect(72,-23,3,46,clair));
  return rond(142,171,94,12,'var(--halo)','none')+jambe(148,161)
    +forme('M99 143 144 129 184 144 140 152Z',pierre)+filet('M114 144 145 133 175 145Z')
    +jambe(72,174)+jambe(208,170)
    +cyl(139,91,21,9)+cyl(139,86,17,6,gris)+rect(129,56,20,30,gris)
    +tube+forme('M121 84V63Q137 50 153 63V84Q137 92 121 84Z',pierre)
    +axe(137,72,13)+suite(12,i=>g(`rotate(${i*30} 137 72)`,filet('M137 60v2.5',trait,.8)))
    +filet('M138 72 168 104',trait,3)+filet('M168 104 176 112',bleu,6);
}
function presse(){
  const pied=bloc(-6,150,13,16,12,gris);
  const montant=bloc(-8,61,16,18,81)+rect(-4,63,8,73,gris,fin)
    +bloc(-12,129,24,21,8)+bloc(-11,57,22,21,10)+axe(0,62,3)+axe(1,133,2);
  const vis=rect(-7,16,14,80,gris)+suite(18,i=>filet(`M-7 ${21+i*4}l14 -4`,trait,1.5));
  return oblique(95,4,forme('M-78 167H72L141 107H-9Z','var(--halo)','none')
    +[-60,60].map(x=>place(x,0,pied)+place(x+50,-42,pied)).join('')
    +bloc(-75,139,150,100,14)+rect(-70,143,140,6,pierre,fin)
    +[-62,62].map(x=>place(x+29,-24,montant)).join('')
    +place(29,-24,bloc(-45,109,91,26,6,gris))
    +bloc(-52,131,105,73,8,gris)+bloc(-47,126,94,68,5)
    +table(-41,126,rect(0,0,82,56,papier)+rect(6,5,70,44,clair,bleu)
      +rect(10,9,17,35,bleu)+suite(6,i=>filet(`M32 ${12+i*5}h${i===5?23:37}`,bleu,1.6)))
    +place(27,-5,vis)+bloc(-28,80,108,31,10,bleu)+bloc(-17,68,85,15,12)
    +[0,1].map(i=>place((i?62:-62)+15,-12,montant)).join('')
    +bloc(-61,36,154,26,17)+rect(-57,40,146,9,pierre,fin)+[-48,80].map(x=>axe(x,45,5)).join('')
    +rect(20,54,14,10,gris)+suite(3,i=>filet(`M20 ${57+i*3}l14 -3`,trait,1.3))+cyl(27,22,14,10)+cyl(27,11,8,12,gris)+cyl(27,7,10,4)
    +filet('M-21 29 89 0',trait,6)+filet('M-21 29 89 0',papier,3)
    +[-21,89].map((x,i)=>rond(x,i?0:29,6,6,bleu)).join('')
    +axe(27,16,7));
}
function livres(){
  function livre(x,y,l,c){
    return place(x,y,bloc(0,21,l,91,4,c)+bloc(2,3,l-4,88,18,papier)
      +suite(5,i=>filet(`M4 ${6+i*3}h${l-8}`,fin,.65))
      +flanc(l-2,3,suite(5,i=>filet(`M0 ${3+i*3}h88`,fin,.6)))
      +bloc(0,0,l,91,4,c,c)+forme('M6 2Q-4 13 6 24H-1Q-10 12 -1 0Z',c)
      +forme(`M${l*.6} 12h12l-3 20 -5 -5 -6 5Z`,bleu));
  }
  const boussole=rond(0,4,38,38,gris)+rond(0,0,38,38,papier)+rond(0,0,32,32,pierre)
    +suite(40,i=>g(`rotate(${i*9})`,filet(`M0 -32v${i%5?3:6}`,trait,1)))
    +suite(8,i=>g(`rotate(${i*45})`,forme('M-4 0 0 -23 4 0Z',i%2?gris:papier)))
    +g('rotate(28)',forme('M-5 0 0 -29 5 0 0 29Z',bleu))+axe(0,0,4);
  const compas=forme('M-4 0 -45 83 -39 80 4 1Z',pierre)+forme('M-4 0 41 80 45 83 4 0Z',gris)
    +rect(-5,-15,10,13,gris)+axe(0,0,9)+filet('M-27 36Q0 49 27 36',trait,2)
    +axe(21,38,3)+axe(-21,38,3);
  return oblique(34,5,forme('M-10 158H151L214 107H63Z','var(--halo)','none')
    +livre(0,132,147,gris)+livre(11,104,141,bleu)+livre(2,76,138,pierre)
    +table(2,76,rect(5,5,127,81,'none',fin)+place(43,48,boussole)+place(103,21,compas,.59)));
}
const objets=[echiquier,pont,lunette,presse,livres];
const icone=i=>objets[i]?svg('p'+i,'symbole','0 0 280 200',objets[i]):'';
return {blason,icone};
})();

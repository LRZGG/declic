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
const sommet=(x,y,w,d,c=papier)=>forme(`M${x} ${y}l${d*.6} ${-d*.5}h${w}l${-d*.6} ${d*.5}Z`,c);
const bloc=(x,y,w,d,h,c=pierre,t=papier,b=gris)=>
  forme(`M${x+w} ${y}l${d*.6} ${-d*.5}v${h}l${-d*.6} ${d*.5}Z`,b)+rect(x,y,w,h,c)+sommet(x,y,w,d,t);
const bande=(y,w,d,h,c)=>bloc(-w/2,y,w,d,h,c);
const flanc=(x,y,corps)=>g(`matrix(.6 -.5 0 1 ${x} ${y})`,corps);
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
// La rotonde est vue de face. Seul le socle carré suit la fuite des autres rangs.
function coupole(){
  const tour=cyl(0,125,57,5)+cyl(0,121,54,4)+cyl(0,76,43,45,gris);
  // Même angle pour la base, le chapiteau et la corniche de chaque travée.
  const travees=suite(7,i=>{
    const a=(i-3)*Math.PI/8,x=43*Math.sin(a),y=121+10.75*Math.cos(a);
    const w=12*Math.cos(a);
    return place(x,y,forme(`M${-w/2} 0v-27a${w/2} 8 0 0 1 ${w} 0V0Z`,nuit));
  });
  const colonnade=suite(8,i=>{
    const a=(i-3.5)*Math.PI/8,x=49*Math.sin(a),y=121+12.25*Math.cos(a);
    return place(x,y,cyl(0,-3,5,3)+cyl(0,-5,4,2)
      +forme('M-3.4 -5L-2.9 -38H2.9L3.4 -5Q0 -3 -3.4 -5Z')
      +filet('M-1 -38V-4.5M1.3 -38V-4.5')
      +cyl(0,-40,4,2)+cyl(0,-44,5,4));
  });
  const corniche=cyl(0,73,55,5)+cyl(0,65,50,8)
    +suite(19,i=>{
      const a=(i-9)*Math.PI/19;
      return rect(49*Math.sin(a)-1.4,66+12.5*Math.cos(a),2.8,5,gris,fin,.65);
    })+cyl(0,62,53,4)+cyl(0,59,46,3);
  const dome=forme('M-44 59C-44 37 -27 18 0 14C27 18 44 37 44 59A44 11 0 0 1 -44 59Z',clair)
    +suite(9,i=>{
      const a=(i-4)*Math.PI/10,x=44*Math.sin(a),y=59+11*Math.cos(a);
      return filet(`M0 14C${x*.62} 20 ${x} 39 ${x} ${y}`,bleu,1.35);
    });
  const lanterne=cyl(0,14,9,3)+cyl(0,5,6,9)
    +[-4,0,4].map(x=>rect(x-1,7,2,6,nuit,fin,.5)).join('')
    +cyl(0,3,7,2)+forme('M-6 3Q0 -6 6 3Q0 6 -6 3Z',bleu);
  return place(93,3,tour+travees+colonnade+corniche+dome+lanterne);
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
  arc,temple
];
const cache=new Map();
function svg(cle,classe,vue,dessin){
  if(!cache.has(cle))cache.set(cle,`<svg class="${classe} gravure" viewBox="${vue}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${dessin()}</svg>`);
  return cache.get(cle);
}
function blason(r,div=0){
  if(r<0)return '';
  return svg('r'+r+div,'blason','0 -4 184 188',()=>oblique(77,4,socle(div))+(r===5?coupole():oblique(77,4,etudes[r]())));
}

// Emblèmes de face. La découpe de chaque monture se lit aussi en vignette.
// Les facettes suivent le contour, sans dégradés à identifiants partagés.
const encre='var(--fond-email)',email='var(--email)',acier='var(--acier)',
      argent='var(--argent)',reflet='var(--reflet)',lapis='var(--lapis)';
const pan=(d,c)=>forme(d,c,'none');
const miroir=s=>s+g('scale(-1 1)',s);
const trace=pts=>'M'+pts.map(p=>p.join(' ')).join('L')+'Z';
function monture(pts){
  const bord=trace(pts);
  const dedans=pts.map(([x,y])=>[.88*x,.88*y]);
  const biseau=suite(pts.length,i=>{
    const j=(i+1)%pts.length,[x,y]=pts[i],[u,v]=pts[j];
    const lumiere=(u-x+y-v)/Math.hypot(u-x,v-y);
    return forme(trace([pts[i],pts[j],dedans[j],dedans[i]]),
      lumiere>1?reflet:lumiere>0?argent:lumiere>-.9?acier:email,encre,.9);
  });
  return place(0,3,forme(bord,encre,encre,3))
    +forme(bord,encre,acier,4)+biseau+g('scale(.88)',forme(bord,encre,encre,2))
    +g('scale(.83)',forme(bord,email,lapis,2))
    +g('scale(.77)',forme(bord,encre,acier,1.15));
}
function stratege(){
  const cadre=monture([[0,-87],[50,-68],[73,-68],[73,6],[59,42],[0,88],[-59,42],[-73,6],[-73,-68],[-50,-68]]);
  const criniere=pan('M-3 -47Q46 -45 48 10L37 4L43 24L33 17L35 33L16 32Z',lapis)
    +pan('M5 -42Q35 -36 43 -2Q29 -29 5 -33Z',argent);
  const cheval=forme('M-33 34Q-26 14 -6 3L-2 -10L-16 -2L-30 0L-40 8L-50 2L-49 -9L-29 -31L-26 -41L-17 -44L-21 -57L-7 -50L0 -60L4 -43Q35 -25 26 34Z',reflet,encre,3)
    +pan('M-31 31L-1 5L8 -19L-16 -7L-29 -4L-44 4L-40 6L-29 -2L-16 -3L-2 -10L-6 3Q-24 13 -31 31Z',acier)
    +pan('M3 -40Q30 -19 25 32H1Q22 -1 3 -40Z',argent)
    +pan('M12 -26Q27 -4 25 32H12Q23 3 12 -26Z',acier)
    +pan('M-28 -27L-13 -32L-21 -24L-27 -24Z',encre)
    +pan('M-46 -7L-39 -11L-44 -4Z',encre);
  return cadre+place(1,0,criniere+cheval+forme('M-35 31H29L34 40H-40Z',argent,encre,3)
    +pan('M-29 44H24L19 49H-24Z',lapis),.91);
}
function architecte(){
  const cadre=monture([[0,-89],[76,-45],[76,43],[0,88],[-76,43],[-76,-45]]);
  const equerre=forme('M-57 -14L0 41L57 -14V1L0 57L-57 1Z',lapis,encre,2)
    +filet('M-57 -14L0 41L57 -14',argent,2);
  const bras=miroir(
    forme('M-11 -37L-44 24L-44 33L-30 27L0 -23Z',reflet,encre,2.5)
    +pan('M-43 31L-7 -29L-2 -23L-31 26Z',acier)
    +pan('M-43 32L-36 29L-45 39Z',argent));
  return cadre+equerre+rect(-5,-63,10,19,argent,encre,2)
    +filet('M-31 3Q0 15 31 3',argent,4)+bras
    +rond(0,-32,15,15,argent,encre,3)+point(0,-32,8,encre)+point(0,-32,4,lapis)
    +pan('M0 15L5 21L0 27L-5 21Z',reflet);
}
function chercheur(){
  const cadran=rond(0,2,82,82,encre,acier,2)+rond(0,0,80,80,encre,argent,3)
    +suite(60,i=>g(`rotate(${i*6})`,filet(i%5?'M0 -77v4':'M0 -77v9',i%5?acier:reflet,i%5?1.2:3)))
    +suite(4,i=>g(`rotate(${i*90})`,forme('M-10 -77L0 -94L10 -77L0 -65Z',lapis,encre,2)
      +pan('M0 -92V-68L-8 -77Z',reflet)))+rond(0,0,65,65,encre,lapis,2);
  const orbites=suite(3,i=>g(`rotate(${i*120})`,rond(0,0,21,56,'none',encre,9)
    +rond(0,0,21,56,'none',i===1?argent:reflet,5.5)
    +rond(0,-56,6.6,6.6,lapis,encre,2)+point(-1,-57,2,reflet)));
  return cadran+orbites+rond(0,0,12,12,lapis,argent,2)+point(-3,-3,4,reflet);
}
function createur(){
  const cadre=monture([[0,-85],[56,-55],[56,25],[0,89],[-56,25],[-56,-55]]);
  const ailes=miroir(suite(3,i=>place(3*i,21*i,
    forme(`M-38 ${-17-i*3}L-96 -43L-81 -20L-38 ${-4-i*3}Z`,argent,encre,2.4)
    +pan(`M-40 ${-16-i*3}L-93 -41L-75 -25L-40 ${-10-i*3}Z`,reflet))));
  const plume=forme('M0 -58L34 3L18 31H-18L-34 3Z',reflet,encre,3)
    +pan('M0 -53L32 3L17 29H0Z',argent)
    +miroir(pan('M-31 3L-18 7L-16 29Z',acier))
    +filet('M0 -54V-2',encre,4)+point(0,-2,9,encre)
    +forme('M-20 33H20V42H-20Z',lapis,encre,2)+pan('M-13 46H13L0 60Z',argent);
  return cadre+miroir(pan('M-57 -30L-30 -19L-29 32L-58 20Z',encre))+ailes+plume;
}
function polymathe(){
  const cadre=monture([[0,-90],[28,-66],[68,-68],[68,-30],[90,0],[68,30],[68,58],[38,58],[0,88],[-38,58],[-68,58],[-68,30],[-90,0],[-68,-30],[-68,-68],[-28,-66]]);
  const livre=miroir(pan('M0 43Q-16 29 -54 30V-6L-47 -12V20Q-21 20 0 34Z',lapis)
    +forme('M0 36Q-18 22 -47 23V-19Q-20 -17 0 -2Z',reflet,encre,2.5)
    +pan('M-20 -10L-2 -1V32L-13 26Z',argent)
    +filet('M-39 0Q-25 1 -12 9M-39 9Q-25 10 -12 18',acier,2));
  const etoile=suite(6,i=>g(`rotate(${60*i})`,pan('M-8 -13L0 -40L8 -13L0 0Z',reflet)
    +pan('M0 -40L8 -13L0 0Z',lapis)));
  const contour=trace(Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6,r=i%2?15:40;
    return [r*Math.sin(a),-r*Math.cos(a)];
  }));
  return cadre+place(0,5,livre)+place(0,-25,forme(contour,encre,encre,7)+etoile,.91)
    +point(0,-25,7,encre)+point(0,-25,4,argent)
    +pan('M-10 53L0 58L10 53L0 65Z',reflet);
}
const emblemes=[stratege,architecte,chercheur,createur,polymathe];
const icone=i=>emblemes[i]?svg('p'+i,'symbole','-100 -100 200 200',emblemes[i]):'';
return {blason,icone};
})();

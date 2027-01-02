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

// Emblèmes de classe en plan d'atelier. À gauche de l'axe la vue, à droite la coupe.
// La coupe est calculée ici, sans clipPath ni identifiant, car un même dessin revient plusieurs fois par page.
// icone(i,true) sert sous 60 pixels, avec des traits épais, une coupe pleine et sans axes.
const arr=v=>+v.toFixed(2);
const chemin=(l,ferme=true)=>'M'+l.map(p=>arr(p[0])+' '+arr(p[1])).join('L')+(ferme?'Z':'');
const carre=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const polygone=(n,r,a0=-90)=>Array.from({length:n},(_,i)=>{const a=(a0+i*360/n)*Math.PI/180;return [r*Math.cos(a),r*Math.sin(a)]});
const decale=(l,[x,y])=>l.map(p=>[p[0]+x,p[1]+y]), reflete=l=>l.map(p=>[-p[0],p[1]]).reverse();
function adoucit(l,r){
  return l.flatMap((p,i)=>{
    const a=l[(i+l.length-1)%l.length],b=l[(i+1)%l.length];
    const da=Math.hypot(a[0]-p[0],a[1]-p[1]),db=Math.hypot(b[0]-p[0],b[1]-p[1]),q=Math.min(r,da/2.2,db/2.2);
    const A=p.map((v,k)=>v+(a[k]-v)*q/da),B=p.map((v,k)=>v+(b[k]-v)*q/db);
    return [0,.25,.5,.75,1].map(u=>[0,1].map(k=>(1-u)**2*A[k]+2*u*(1-u)*p[k]+u*u*B[k]));
  });
}
const arcade=(r,a,b,y)=>Array.from({length:13},(_,i)=>{const t=(a+(b-a)*i/12)*Math.PI/180;return [r*Math.cos(t),y+r*Math.sin(t)]});
// Ce qui reste d'un contour à droite de l'axe.
function moitie(l){
  const o=[];
  l.forEach((p,i)=>{
    const q=l[(i+1)%l.length];
    if(p[0]>=0)o.push(p);
    if(p[0]*q[0]<0)o.push([0,p[1]+(q[1]-p[1])*p[0]/(p[0]-q[0])]);
  });
  return o;
}
// Hachures à 45 degrés, coupées aux bords de la pièce.
function hachures(l,pas=6){
  const traits=[],u=l.map(p=>p[0]+p[1]);
  for(let c=Math.ceil(Math.min(...u)/pas)*pas;c<Math.max(...u);c+=pas){
    const x=[];
    l.forEach((p,i)=>{
      const q=l[(i+1)%l.length],a=p[0]+p[1]-c-.001,b=q[0]+q[1]-c-.001;
      if(a*b<0)x.push(p[0]+(q[0]-p[0])*a/(a-b));
    });
    x.sort((a,b)=>a-b);
    for(let i=0;i+1<x.length;i+=2)traits.push(chemin([[x[i],c-x[i]],[x[i+1],c-x[i+1]]],false));
  }
  return traits.join('');
}
const roue=adoucit(polygone(6,1,0).flatMap((_,i)=>[[-15,85],[15,85],[19,73],[41,73]].map(([a,r])=>{
  const b=(i*60+a-90)*Math.PI/180;return [r*Math.cos(b),r*Math.sin(b)]})),4);
const branche=[[-9,-29],[0,-24],[-24,30],[-33,46],[-32,27]];
const alveole=c=>decale(adoucit(polygone(6,15,0),2),c);
const classes=[
  // Le Stratège. Un cavalier d'échecs sur un écu.
  {cadre:adoucit([[-62,-66],[0,-80],[62,-66],[62,14],[40,54],[0,84],[-40,54],[-62,14]],7),
   pieces:[adoucit([[-25,30],[-21,15],[-3,0],[-4,-7],[-17,-3],[-26,6],[-37,1],[-38,-9],[-21,-28],[-18,-44],[-8,-37],[0,-41],[18,-32],[28,-12],[29,10],[24,30]],4),adoucit(carre(-33,33,66,11),2)],
   trous:[[-15,-20,2.6]],traits:[[[4,-30],[15,-17],[18,2],[14,24]]]},
  // L'Architecte. Un compas dans un écrou.
  {cadre:adoucit(polygone(6,84),9),
   pieces:[[...arcade(40,52,128,-28),...arcade(33,128,52,-28)],branche,reflete(branche),adoucit(carre(-4.5,-56,9,16),2),decale(polygone(24,11),[0,-32])],
   trous:[[0,-32,3.6]],traits:[]},
  // Le Chercheur. Une fiole graduée sur un cadran.
  {cadre:polygone(72,78),cadran:true,
   pieces:[adoucit([[-9,-36],[9,-36],[9,-10],[34,34],[28,44],[-28,44],[-34,34],[-9,-10]],6),adoucit(carre(-14,-46,28,9),2.5)],
   trous:[[6,22,4.6],[14,33,3.2],[1,6,2.6]],traits:[[[-17,6],[-9,6]],[[-23,17],[-12,17]],[[-29,28],[-15,28]]]},
  // Le Créateur. Une plume de dessin dans un losange.
  {cadre:adoucit([[0,-88],[66,-30],[66,30],[0,88],[-66,30],[-66,-30]],10),
   pieces:[adoucit([[-14,-30],[14,-30],[26,4],[0,52],[-26,4]],3),adoucit(carre(-18,-46,36,13),2.5)],
   trous:[[0,2,5]],traits:[[[0,7],[0,50]],[[-18,-39.5],[18,-39.5]]]},
  // Le Polymathe. Six alvéoles pour les six familles, réunies dans une roue à six dents.
  {cadre:roue,coeur:6,pieces:[...polygone(6,29).map(alveole),alveole([0,0])],trous:[],traits:[]}
];
function embleme({cadre,cadran,pieces,coeur,trous,traits},petit){
  const e=petit?{cadre:6.5,piece:5,trait:4}:{cadre:3,piece:2.4,trait:1.7};
  const rayon=(a,r)=>[r*Math.cos(a),r*Math.sin(a)];
  let s=forme(chemin(cadre),papier,trait,e.cadre);
  if(!petit){
    s+=filet(chemin(cadre.map(p=>p.map(v=>.9*v))),fin,1.2);
    if(cadran)s+=suite(36,i=>{const a=i*Math.PI/18;return filet(chemin([rayon(a,78),rayon(a,70.5)],false),i%3?fin:trait,i%3?1:1.8)});
    s+=['M0 -97V97','M-97 0H97'].map(d=>`<path d="${d}" fill="none" stroke="${fin}" stroke-dasharray="13 4 2.5 4"/>`).join('');
  }
  let corps=pieces.map((p,i)=>forme(chemin(p),i===coeur?bleu:papier,'none')).join('');
  pieces.forEach((p,i)=>{
    const m=moitie(p);
    if(i===coeur||m.length<3)return;
    corps+=forme(chemin(m),petit?bleu:clair,'none');
    if(!petit)corps+=filet(hachures(m),bleu,1.5);
  });
  corps+=pieces.map(p=>filet(chemin(p),trait,e.piece)).join('');
  if(!petit)corps+=traits.map(t=>filet(chemin(t,false),trait,e.trait)).join('');
  corps+=trous.slice(0,petit?1:9).map(([x,y,r])=>rond(x,y,petit?r+2:r,petit?r+2:r,papier,trait,petit?3:2)).join('');
  return s+(petit?g('scale(1.16)',corps):corps);
}
const icone=(i,petit)=>classes[i]?svg('p'+i+(petit?'s':''),'symbole',petit?'-92 -92 184 184':'-100 -100 200 200',()=>embleme(classes[i],petit)):'';
return {blason,icone};
})();

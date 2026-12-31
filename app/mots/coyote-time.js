/* Sur deux falaises, le coureur peut encore prendre son élan dans le vide si son saut tombe dans le délai de grâce. */
const hauteur = (i,r) => {
  if(i<0 || (i>=16 && r.t<=r.n)) return 40;
  const u=i-r.t;
  if(u<0 || r.t>r.n) return Math.max(0,40-.5*i*i);
  return 40-.5*r.t*r.t*(1-u/(16-r.t))+144*u*(16-i)/(16-r.t)**2;
};
function coureur(P,x,z,foulee) {
  let s='';
  for(const d of [-1,1]){
    const a=5*d*foulee, y=d*3;
    s+=plaque(P,[[x-3,y,z+14],[x+2,y,z+14],[x+a+2,y,z+3],[x+a-2,y,z+3]],2);
    s+=boite(P,x+a-3,y-2.5,z,10,5,4);
  }
  s+=boite(P,x-9,-5,z+13,6,10,10);
  s+=boite(P,x-5,-6,z+12,12,12,12,4);
  s+=boite(P,x-4,5,z+15,7,5,8);
  s+=boite(P,x-2,6,z+14,9,4,4)+cylindre(P,x+7,8,z+14,2.4,4);
  s+=cylindre(P,x+3,0,z+24,7,9)+cylindre(P,x+3,0,z+33,8,4);
  s+=boite(P,x+3,-6,z+32,11,12,2)+boite(P,x+5,-6,z+26,6,12,5);
  return couleur('bleu',s);
}
machine = {
  titre:'Un saut dans le vide',
  explication:'Saut fictif au ralenti. Décale l’appui rouge après le bord. La réglette jaune montre jusqu’où le jeu accepte encore le saut.',
  cadrage:{points:[[-116,-40,-15],[116,40,-15],[-116,40,0],[116,-40,0],[-100,-18,82],[101,-18,82],[24,0,117]],azimut:74,elevation:23,hauteur:235},
  reglages:[{id:'t',nom:'Appui après le bord (images)',min:0,max:8,pas:1,valeur:3},
    {id:'n',nom:'Tolérance (images)',min:0,max:8,pas:1,valeur:4}],
  etat:{i:18},boutons:[{id:'saut',nom:'Rejouer au ralenti'}],
  appuie(id,e){e.i=-4;},
  pas(dt,e){e.i=Math.min(18,e.i+dt*12);return e.i<18;},
  dessine(e,r,P) {
    let s=socle(P,-116,-40,232,80);
    for(const x of [-109,68]){
      const w=x<0?49:41;
      for(let j=0;j<3;j++){
        const a=j%2?14:23;
        s+=boite(P,x+2,-22,j*11,a,46,11,3)+boite(P,x+2+a,-21,j*11,w-a-4,44,11,3);
      }
      s+=boite(P,x,-26,33,w,52,7,4)+L(k.planOutline({x:x+4,y:-22,w:w-8,d:44,r:3},40,P));
    }
    s+=cylindre(P,99,-17,40,4,4)+cylindre(P,99,-17,44,1,39);
    s+=plaque(P,[[99,-17,82],[79,-17,76],[99,-17,70]],1);
    if(r.n) {
      s+=couleur('jaune',boite(P,-61,24,36,r.n*8+1,7,4,1));
      for(let j=1;j<=r.n;j++) s+=trait(P,[-61+j*8,27,40],[-61+j*8,31,40]);
    }
    const manque=r.t>r.n;
    for(let i=0;i<=(manque?8:16);i++) {
      const z=hauteur(i,r);
      s+=i===r.t?bille(P,-60+8*i,0,z,3.7):k.dotsSvg([k.iso([-60+8*i,0,z],P)],{size:1.9,tone:'hi'});
    }
    const i=manque?Math.min(e.i,Math.sqrt(80)):e.i;
    return s+coureur(P,-60+8*i,hauteur(i,r),i>=0&&i<16?1:Math.cos(i*2));
  },
  lecture(e,r) {
    return 'Appui rouge à **'+r.t+'**, limite à **'+r.n+'**. '+(r.t>r.n?'Trop tard, tu tombes.':'Le saut part !');
  }
};

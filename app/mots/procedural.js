/* Sur une table de relief, tourner la roue de la graine règle les hauteurs du terrain et retrouver son cran restitue les mêmes îles. */
function terrain(r) {
  let n=r.g;
  return Array.from({length:32},(_,i)=>{
    n=(n*16807)%2147483647;
    return {x:(i%8-3.5)*18+27,y:(Math.floor(i/8)-1.5)*22,h:n%7};
  });
}
machine = {
  titre:'La fabrique des îles',
  explication:'Table de relief fictive. Chaque cran fixe la graine qui commande les pistons. Change de graine puis reviens au même cran, à niveau de mer égal.',
  cadrage:{points:[[-116,-61,-15],[116,61,-15],[-116,61,0],[116,-61,0],[-100,-42,41],[100,-46,58],[-46,-46,58]],azimut:60,elevation:40,hauteur:233},
  reglages:[{id:'g',nom:'Graine',min:1,max:50,pas:1,valeur:17},{id:'eau',nom:'Niveau de la mer',min:0,max:6,pas:1,valeur:2}],
  dessine(e,r,P) {
    let s=socle(P,-116,-61,232,122)+boite(P,-49,-48,0,152,96,7,4);
    s+=L(k.planOutline({x:-47,y:-46,w:148,d:92,r:2},7,P));
    // Le petit pignon tourne en sens inverse de la roue de sélection.
    const angle=(r.g-1)*Math.PI/25;
    s+=boite(P,-108,-44,0,58,87,8,8);
    for(const [x,y,ray,a,n] of [[-80,-17,20,angle,16],[-68,16,12,-2*angle,8]]) {
      const pt=(t,d)=>[x+d*Math.sin(t),y-d*Math.cos(t)];
      const contour=Array.from({length:4*n},(_,i)=>pt(a+i*Math.PI/(2*n),i%4<2?ray+2:ray-1));
      s+=S(k.extrude(contour,8,5,P,{convex:false}));
      s+=cylindre(P,x,y,13,ray-4,5)+L(k.knurl(x,y,ray-4,13,18,36,P));
      s+=L(k.ring(x,y,ray-6,18,P));
      s+=L(k.lineOnTop([x,y],pt(a,ray-6),18,P),'hi');
      s+=cylindre(P,x,y,18,2,2);
    }
    s+=boite(P,-100,9,8,20,18,4)+texte(P,-90,18,12,r.g,11);
    return s+range(P,terrain(r).map(({x,y,h})=>{
      const hauteur=4+7*Math.max(h,r.eau);
      const plan={x:x-9,y:y-11,w:18,d:22,r:.7};
      let svg=S(k.slabOf(plan,7,hauteur,P,2,.5),{tone:'mid'});
      if(h<=r.eau) svg+=couleur('bleu','<path class="iso-top" d="'+k.planOutline(plan,7+hauteur,P,2)+'"/>');
      return {x,y,svg};
    }));
  },
  lecture(e,r) {
    const n=terrain(r).filter(p=>p.h>r.eau).length;
    return 'Graine **'+r.g+'**. Dalles au sec : **'+n+'/32**. '+(n?'Monte la mer sans changer le terrain.':'Tout est sous l’eau.');
  }
}

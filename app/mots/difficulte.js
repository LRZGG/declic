/* Sur une piste de montagne, le cycliste grimpe une pente dont on déplace le passage raide sans changer le sommet. */
const altitude = (x,r) => 7+55*((x+108)/216)**r.p;
const pente = (x,r) => 55*r.p/216*((x+108)/216)**(r.p-1);
machine = {
  titre:'Le col à vélo',
  explication:'Piste fictive. Le sommet reste à la même hauteur. Décale l’effort vers la fin, puis déplace le vélo pour sentir où ça grimpe le plus.',
  cadrage:{ points:[[-116,-26,-13],[116,26,-13],[-116,26,0],[116,-26,0],[105,-18,119],[-94,-20,48]],azimut:74,elevation:21,hauteur:185 },
  reglages:[{id:'p',nom:'Effort concentré à la fin',min:1,max:4,pas:.25,valeur:3},
    {id:'x',nom:'Position du vélo',min:-86,max:84,pas:1,valeur:57}],
  dessine(e,r,P) {
    const chemin=(x,y,d=0)=>[x,y,altitude(x,r)+d];
    const face=(points,c)=>plaque(P,points,c);
    let s=socle(P,-116,-27,232,54);
    for(let i=0;i<8;i++){
      const a=i*27-108,b=a+27;
      s+=face([[a,10,0],[b,10,0],chemin(b,10,-3),chemin(a,10,-3)],i%2+1);
      const m=(a+b)/2;
      s+=L(k.sideRing(chemin(m,10,-5),1.2,'y',P),'hi');
    }
    s+=face([[108,-16,0],[108,10,0],chemin(108,10,-3),chemin(108,-16,-3)],0);
    for(let i=0;i<24;i++){
      const a=i*9-108,b=a+9;
      s+=face([chemin(a,-16),chemin(b,-16),chemin(b,16),chemin(a,16)],3);
      s+=face([chemin(a,16),chemin(b,16),chemin(b,16,-3),chemin(a,16,-3)],i%2?1:2);
      if(i%2===0) s+=trait(P,chemin(a,-10),chemin(b,-10));
    }
    const sommet=altitude(105,r);
    s+=cylindre(P,105,-11,sommet,1.3,36)+plaque(P,[[105,-11,sommet+36],[86,-11,sommet+31],[105,-11,sommet+25]],1);
    // Centres décalés selon la normale de la piste au contact de chaque pneu.
    const roue=x=>{
      const a=Math.atan(pente(x,r)), u=x-10*Math.sin(a), z=altitude(x,r)+10*Math.cos(a);
      s+=L(k.sideRing([u,0,z],10,'y',P,40)+k.sideRing([u,0,z],8.6,'y',P,40),'hi');
      for(let j=0;j<5;j++) {
        const t=j*Math.PI/5+x/10, dx=8.6*Math.cos(t),dz=8.6*Math.sin(t);
        s+=trait(P,[u-dx,0,z-dz],[u+dx,0,z+dz],'mid');
      }
      return [u,z];
    };
    const [x,z]=roue(r.x-14),[u,v]=roue(r.x+14);
    const a=Math.atan2(v-z,u-x);
    const pt=(i,h)=>[x+i*Math.cos(a)-h*Math.sin(a),1,z+i*Math.sin(a)+h*Math.cos(a)];
    const axe=[x,1,z],fourche=[u,1,v],selle=pt(9,14),pedale=pt(14,0),guidon=pt(24,16);
    const barre=(p,q)=>k.wireSvg(k.iso(p,P),k.iso(q,P),{tone:'hi',size:1.3});
    s+=barre(axe,selle)+barre(axe,pedale)+barre(selle,pedale)+barre(selle,guidon)+barre(pedale,guidon)+barre(guidon,fourche);
    s+=L(k.sideRing(pedale,3,'y',P),'hi');
    const epaule=pt(17,26),genou=pt(19,8);
    s+=couleur('bleu',face([pt(6,14),pt(14,28),pt(20,25),pt(12,13)],1));
    s+=barre(selle,genou)+barre(genou,pedale)+barre(epaule,guidon);
    const tete=pt(19,31);
    return s+'<path class="ent" d="'+k.sideRing(tete,4.7,'y',P,32)+'"/>'+barre(pt(15,32),pt(25,32));
  },
  lecture(e,r) {
    return 'Pente ici : **'+nombre(pente(r.x,r)*100,0)+' %**. Au sommet : **'+nombre(pente(108,r)*100,0)+' %**. '+(r.p===1?'Montée régulière.':'Garde du souffle pour la fin.');
  }
}

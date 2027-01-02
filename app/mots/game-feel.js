/* Sur une manette à ressort, le manche suit le doigt tandis que le palet prend du retard ou rebondit, ce qui change la sensation de contrôle. */
machine = {
  titre:'Le palet sous le doigt',
  explication:'Manette fictive. Fais glisser le manche et arrête-le au centre de la cible. Plus le palet a du ressort, plus il dépasse ta main.',
  cadrage:{ points:[[-112,-57,-14],[112,57,-14],[-112,57,0],[112,-57,0],[-91,-38,22],[85,31,42]], azimut:74,elevation:44,hauteur:212 },
  reglages:[{id:'x',nom:'Déplace le manche',min:-70,max:70,pas:1,valeur:-34},
    {id:'rebond',nom:'Rebond',min:0,max:10,pas:1,valeur:7}],
  etat:{x:-34,v:0,main:-34}, boutons:[{id:'viser',nom:'Viser le centre'},{id:'bord',nom:'Revenir au bord'}],
  appuie(id,e,r) { e.cible=id==='viser'?0:-70; e.depart=r.x; },
  pas(dt,e,r) {
    if(e.depart!==r.x) e.cible=null;
    e.main=e.cible??r.x;
    const amortissement=36-3.1*r.rebond;
    for(let i=0;i<12;i++){
      e.v+=(324*(e.main-e.x)-amortissement*e.v)*dt/12;
      e.x+=e.v*dt/12;
      if(Math.abs(e.x)>78) { e.x=78*Math.sign(e.x); e.v*=-.2; }
    }
    if(Math.abs(e.x-e.main)+Math.abs(e.v)<.05) { e.x=e.main; e.v=0; return false; }
    return true;
  },
  dessine(e,r,P) {
    let s=socle(P,-112,-56,224,112);
    const coque={x:-106,y:-50,w:212,d:100,r:18};
    s+=S(k.slabOf(coque,0,9,P,10,1.3),{tone:'mid',inner:L(k.sideSeam(coque,4,P,10))});
    for(const y of [-23,21]){
      s+=boite(P,-96,y-18,9,192,36,2,12);
      s+=L(k.planOutline({x:-92,y:y-14,w:184,d:28,r:10},11,P));
      for(const x of [-88,88]) s+=boite(P,x-3,y-9,11,6,18,11);
    }
    for(const rad of [4,9,13]) s+=L(k.ring(0,-23,rad,11,P),'hi');
    s+=couleur('bleu',cylindre(P,e.x,-23,11,11,7))+L(k.ring(e.x,-23,8,18,P));
    const x=e.main;
    for(const [a,b] of [[-85,x-12],[x+12,85]]){
      const ressort=k.coil(a,b,[21,16],4.6,9,'x',P);
      s+=L(ressort.back,'lo')+boite(P,a,19,14,b-a,4,4)+L(ressort.front,'hi');
    }
    s+=boite(P,x-12,9,11,24,24,10,5)+cylindre(P,x,21,21,8,3)+cylindre(P,x,21,24,4,10);
    s+=cylindre(P,x,21,34,14,8)+L(k.knurl(x,21,14,34,42,48,P),'lo');
    s+=L([6,9,12].map(a=>k.ring(x,21,a,42,P)).join(''));
    return s+k.dotsSvg(k.pointsAt([[-92,-40,9],[92,-40,9],[-92,40,9],[92,40,9]],P),{size:1});
  },
  lecture(e) {
    const d=Math.abs(e.x-e.main);
    return 'Écart main et palet : **'+nombre(d)+'**. '+(Math.abs(e.x)<5?'Dans le mille !':'Vise les cercles.');
  }
}

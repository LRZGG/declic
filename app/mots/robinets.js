/* Dans un évier en coupe, le robinet remplit la cuve et la bonde la vide, comme les primes et les taxes changent la monnaie en circulation. */
const solde = r => 8 + r.p - r.t;
machine = {
  titre: 'Une prime dans l’évier',
  explication: 'Dans ce jeu fictif, l’eau représente les pièces en circulation. Règle les primes et ouvre la bonde des taxes. Essaie deux débits égaux.',
  cadrage: { points: [[-102,-48,0],[102,48,0],[-102,48,0],[102,-48,0],[-95,-18,116],[78,-36,70]], azimut: 58, elevation: 32, hauteur: 248 },
  reglages: [{ id:'p', nom:'Pièces créées par tour', min:0, max:8, pas:1, valeur:6 },
    { id:'t', nom:'Pièces détruites par tour', min:0, max:8, pas:1, valeur:3 }],
  etat: { temps:1 }, boutons: [{ id:'jouer', nom:'Voir un tour' }],
  appuie(id,e) { e.temps=0; },
  pas(dt,e) { e.temps=Math.min(1,e.temps+dt/1.6); return e.temps<1; },
  dessine(e,r,P) {
    const z=24+2.35*(8+e.temps*(r.p-r.t));
    let s='';
    for(const y of [-30,30]) for(const x of [-76,76])
      s+=cylindre(P,x,y,0,8,3)+cylindre(P,x,y,3,5,16);
    // Siphon et bonde, visibles sous la découpe.
    s+=cylindre(P,49,24,6,9,13)+cylindre(P,49,24,0,12,6);
    s+=boite(P,43,33,1,12,14,10)+boite(P,41,47,0,16,4,12);
    s+=L(k.sideRing([49,51,6],4,'y',P),'hi');
    s+=boite(P,-96,-42,19,192,84,5,6);
    s+=boite(P,-96,-42,24,192,7,40)+boite(P,-96,-35,24,7,75,40);
    s+=boite(P,-99,-45,64,198,13,3)+boite(P,-99,-32,64,13,75,3);
    if(z===24) s+=cylindre(P,49,24,24,9,1)+L(k.ring(49,24,7,25,P))+k.dotsSvg(k.dotGrid(45,20,3,3,4,25,P),{size:1});
    if(z>24) {
      s+=boite(P,-89,-35,24,178,69,z-24,1);
      s+=couleur('bleu',boite(P,-89,-35,z-.5,178,69,.5,1));

      if(r.p) s+=L([6,10,15].map(a=>k.ring(-28,0,a,z,P)).join(''),'hi');
      if(r.t) {
        s+=cylindre(P,49,24,z,9,1)+L(k.ring(49,24,7,z+1,P),'hi');
        s+=k.dotsSvg(k.dotGrid(45,20,3,3,4,z+1,P),{size:1,tone:'hi'});
      }
    }
    // Col de cygne carré, raccords et croisillon.
    s+=cylindre(P,-92,0,67,9,4)+cylindre(P,-92,0,71,5,19);
    s+=cylindre(P,-92,0,90,8,10)+boite(P,-84,-5,90,62,10,10,4);
    s+=cylindre(P,-92,0,100,3,4)+boite(P,-108,-2,104,32,4,4)+boite(P,-94,-14,104,4,28,4);
    s+=cylindre(P,-92,0,108,4,2);
    if(r.p) s+=couleur('bleu',cylindre(P,-28,0,z,Math.sqrt(r.p)*1.6,81-z));
    s+=cylindre(P,-28,0,81,6,6)+L(k.knurl(-28,0,6,81,87,28,P))+cylindre(P,-28,0,87,5,3);
    s+=boite(P,89,-35,24,7,76,40)+boite(P,86,-32,64,13,75,3);
    s+=boite(P,-96,34,24,192,8,3);
    // Échelle de la coupe et tirette de vidange.
    s+=boite(P,76,34,27,15,7,37);
    for(let i=2;i<=16;i+=2) s+=trait(P,[76,41,24+i*2.35],[i%4?81:87,41,24+i*2.35]);
    const h=r.t*1.6;
    s+=cylindre(P,92,16,67,5,3)+cylindre(P,92,16,70,2,h+.5)+cylindre(P,92,16,70.5+h,6,4);
    return s+L(k.knurl(92,16,6,70.5+h,74.5+h,24,P));
  },
  lecture(e,r) {
    const d=r.p-r.t;
    return 'Au départ, **8** pièces. '+(e.temps<1?'Le tour est en cours…':'Après le tour, **'+solde(r)+'**. '+(d===0?'Tout se compense.':d>0?'Le stock grimpe.':'Le stock baisse.'));
  }
}

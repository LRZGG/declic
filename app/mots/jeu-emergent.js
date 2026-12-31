const passage = (e,r) => e.flottent && e.solides && r.n === 6;
machine = {
  titre: 'Traverser avec la cargaison',
  explication: 'Rivière fictive sans saut. Les caisses se posent côte à côte. Essaie de les faire flotter puis de les rendre assez solides pour marcher dessus.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'n', nom: 'Caisses alignées', min: 1, max: 6, pas: 1, valeur: 5 }],
  etat: { flottent: true, solides: true },
  boutons: [{ id: 'eau', nom: 'Flotter ou couler' }, { id: 'poids', nom: 'Rigide ou fragile' }],
  appuie(id, e) {
    if (id === 'eau') e.flottent = !e.flottent;
    else e.solides = !e.solides;
  },
  dessine(e, r, P) {
    let s = socle(P, -116, -56, 232, 112) + couleur('bleu', boite(P, -72,-47,0,144,94,12));
    for (const x of [-108,72]) s += boite(P,x,-47,0,36,94,30);
    for (let i=0; i<r.n; i++) {
      const x = -72+24*i, z = e.flottent ? 10 : 0;
      s += couleur(e.solides ? '' : 'rouge', boite(P,x,-16,z,24,32,e.flottent ? 20 : 6));
      const h = z+(e.flottent ? 20 : 6);
      s += trait(P,[x+2,-14,h],[x+22,14,h]) + trait(P,[x+22,-14,h],[x+2,14,h]);
    }
    const a = passage(e,r) ? 90 : e.flottent && e.solides ? -84+r.n*24 : -90;
    return s + couleur('jaune', cylindre(P,a,0,30,8,19));
  },
  lecture(e, r) {
    return (e.flottent ? 'À flot' : 'Au fond') + (e.solides ? ', rigides. ' : ', fragiles. ') + (passage(e,r) ? '**Traversée réussie** sans outil pour construire un pont !' : !e.flottent || !e.solides ? 'Le pion reste à quai.' : 'Cases à combler : **' + (6-r.n) + '**.');
  }
};

machine = {
  titre: 'La commande arrive trop tard',
  explication: 'Course fictive au ralenti. Au repère jaune, le pilote freine net mais le réseau tarde. Le gris poursuit sa route prévue. Rejoue pour voir le bleu corriger sa position.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'n', nom: 'Retard en images', min: 0, max: 8, pas: 1, valeur: 5 }],
  boutons: [{ id: 'rejouer', nom: 'Rejouer' }, { id: 'mode', nom: 'Freiner ou continuer' }],
  etat: { t: 2, frein: true },
  appuie(id, e) { if (id === 'mode') e.frein = !e.frein; e.t = 0; },
  pas(dt,e) { e.t = Math.min(e.t+dt,2); return e.t < 2; },
  dessine(e, r, P) {
    const prevu = -24+14*r.n;
    const x = e.t < .5 ? -94+140*e.t : -24+14*Math.min(r.n,(e.t-.5)*8);
    const corrige = e.frein && e.t >= .5+r.n/8;
    let s = socle(P, -116, -52, 232, 104) + reglette(P, -94, 102, 32, 14);
    s += couleur('jaune', boite(P, -26, -40, 0, 4, 68, 3));
    for (const y of [-23, 12]) {
      const a = y > 0 && corrige ? -24 : x;
      s += trait(P, [-106,y,1],[106,y,1]);
      s += couleur(y > 0 ? 'bleu' : '', boite(P, a-12,y-8,3,24,16,8) + boite(P,a-8,y-6,11,11,12,7));
    }
    if (corrige && r.n) s += rayon(P, [-24,12,18],[prevu,12,18]);
    return s;
  },
  lecture(e, r) {
    if (e.t < .5+r.n/8) return 'Le jeu prévoit que l’autre **continue**.';
    return e.frein && r.n ? 'Freinage reçu. **' + r.n + ' images** à recalculer. Le bleu revient au repère.' : e.frein ? 'Freinage reçu à temps. Rien à corriger.' : 'Prévision juste. **Aucune correction**, même avec du retard.';
  }
};

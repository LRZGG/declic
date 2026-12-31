const position = t => Math.max(-92, Math.min(92, -92+180*t));
machine = {
  titre: 'Le frein sous le doigt',
  explication: 'Deux patins fictifs glissent à la même vitesse. Touche Freiner pour arrêter le gris aussitôt et le bleu après le délai choisi.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'ms', nom: 'Retard du frein bleu en ms', min: 0, max: 600, pas: 20, valeur: 240 }],
  boutons: [{ id: 'go', nom: 'Lancer' }, { id: 'stop', nom: 'Freiner' }],
  etat: { t: .64, frein: .4, roule: false },
  appuie(id, e) {
    if (id === 'go') { e.t = 0; e.frein = null; e.roule = true; }
    else if (e.frein === null) e.frein = e.t;
  },
  pas(dt, e, r) {
    if (!e.roule) return false;
    e.t += dt;
    e.roule = position(e.t) < 92 && (e.frein === null || e.t < e.frein+r.ms/1000);
    return e.roule;
  },
  dessine(e, r, P) {
    let s = socle(P, -116, -56, 232, 112) + reglette(P, -96, 96, 36, 12);
    for (const y of [-28, 12]) {
      const t = e.frein === null ? e.t : Math.min(e.roule ? e.t : Infinity, e.frein+(y > 0 ? r.ms/1000 : 0));
      const x = position(t);
      s += tige(P, [-105,y,3], [105,y,3]);
      s += couleur(y > 0 ? 'bleu' : '', boite(P, x-12, y-10, 4, 24, 20, 14));
    }
    return s;
  },
  lecture(e, r) {
    if (e.roule) return e.frein === null ? 'Touche **Freiner** !' : 'Frein demandé…';
    if (e.frein === null) return 'Butée atteinte. Relance et freine plus tôt.';
    return 'Retard : **' + r.ms + ' ms**. Le bleu avance encore de **' + nombre(position(e.frein+r.ms/1000)-position(e.frein)) + '** unités avant l’arrêt.';
  }
};

/* Le même nombre d'appuis sur deux boutons. */
machine = {
  titre: 'Appuie quinze fois',
  explication: 'À gauche, le bouton « volume à 5 ». À droite, le bouton « volume plus 1 ». Appuie plusieurs fois, comme un réseau qui renvoie la même demande parce qu\'il n\'a pas eu de réponse.',
  cadrage: { points: [[-98, -40, -15], [98, -40, -15], [-98, 40, -15], [98, 40, -15], [50, 0, 100]], azimut: 58, elevation: 28, hauteur: 300 },
  reglages: [], boutons: [{ id: 'a', nom: 'Appuyer sur les deux' }, { id: 'z', nom: 'Remettre à zéro' }], etat: { n: 1 },
  appuie(id, e) { e.n = id === 'z' ? 0 : Math.min(15, e.n + 1); },
  dessine(e, r, P) { const a = e.n ? 5 : 0, h = 6; const p = (x, n, c) => { const l = [cylindre(P, x, 30, 0, 9, 4)]; let s = l[0]; for (let i = 0; i < n; i++) s = couleur(c, cylindre(P, x, -6, i * h, 18, h - .6)).replace(/^/, i ? s : '') || s; return s; }; let s = socle(P, -98, -40, 196, 80); for (const [x, n, c] of [[-48, a, 'bleu'], [48, e.n, 'rouge']]) { for (let i = 0; i < n; i++) s += couleur(c, cylindre(P, x, -8, i * h, 18, h - .5)); s += couleur('jaune', cylindre(P, x, 28, 0, 9, 4)); } return s; },
  lecture(e) { return e.n + (e.n > 1 ? ' appuis' : ' appui') + '. À gauche, volume **' + (e.n ? 5 : 0) + '**. À droite, volume **' + e.n + '**. ' + (e.n > 1 ? 'À gauche, on peut réessayer sans risque : c\'est idempotent.' : 'Continue d\'appuyer.'); }
};

const hauteur = (i, r) => {
  if (i < 0) return 40;
  const u = i-r.t;
  if (u < 0 || r.t > r.n) return Math.max(0, 40-.5*i*i);
  if (i >= 16) return 40;
  return 40 - .5*r.t*r.t*(1-u/(16-r.t)) + 192*u*(16-i)/(16-r.t)**2;
};
machine = {
  titre: 'Un saut dans le vide',
  explication: 'Saut fictif au ralenti. Décale l’appui après le bord. La bande jaune montre jusqu’où le jeu accepte encore le saut.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 't', nom: 'Appui après le bord (images)', min: 0, max: 8, pas: 1, valeur: 3 },
    { id: 'n', nom: 'Tolérance (images)', min: 0, max: 8, pas: 1, valeur: 4 }],
  etat: { i: 18 }, boutons: [{ id: 'saut', nom: 'Rejouer au ralenti' }],
  appuie(id, e) { e.i = -4; },
  pas(dt, e) { e.i = Math.min(18, e.i+dt*12); return e.i < 18; },
  dessine(e, r, P) {
    let s = socle(P, -116, -48, 232, 96) + boite(P, -108, -25, 0, 48, 50, 40) + boite(P, 68, -25, 0, 40, 50, 40);
    if (r.n) s += couleur('jaune', boite(P, -60, 26, 38, r.n*8, 6, 2));
    for (let i = 0; i <= 16; i++) {
      const z = hauteur(i,r);
      if (i > r.t && r.t > r.n && !z) break;
      s += couleur(i === r.t ? 'rouge' : '', cylindre(P, -60+8*i, 0, z, i === r.t ? 4 : 1.6, 2));
    }
    const i = r.t > r.n ? Math.min(e.i, Math.sqrt(80)) : e.i;
    return s + couleur('bleu', boite(P, -66+8*i, -6, hauteur(i,r), 12, 12, 12));
  },
  lecture(e, r) {
    return 'Appui rouge à **' + r.t + '**, limite à **' + r.n + '**. ' + (r.t > r.n ? 'Trop tard, tu tombes.' : 'Le saut part !');
  }
};

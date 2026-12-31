const attendu = r => 1/(1+10**(r.d/400));
const variation = (e,r) => 32*(e.score-attendu(r));
machine = {
  titre: 'La victoire qui surprend',
  explication: 'Exemple Elo à deux joueurs, avec un coefficient choisi de 32. Le piquet bleu est ta cote, le gris celle de l’autre. En jaune, ta nouvelle cote. Le MMR de Riot reste secret.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'd', nom: 'Avance de l’autre en points', min: -400, max: 400, pas: 20, valeur: 200 }],
  etat: { score: 1 }, boutons: [{ id: '1', nom: 'Victoire' }, { id: '0.5', nom: 'Nul' }, { id: '0', nom: 'Défaite' }],
  appuie(id,e) { e.score = Number(id); },
  dessine(e, r, P) {
    const x = r.d/4, d = variation(e,r);
    let s = socle(P, -116, -56, 232, 112) + reglette(P, -100, 100, -20, 10);
    s += cylindre(P, x, -32, 0, 7, 40) + couleur('bleu', cylindre(P, 0, -6, 0, 7, 40));
    s += rayon(P, [0,-6,40], [d/4,8,34]) + couleur('jaune', cylindre(P, d/4, 8, 0, 5, 34));
    s += reglette(P, -96, 96, 36, 12);
    if (!d) return s;
    return s + couleur('jaune', boite(P, Math.min(0,d*3), 24, 0, Math.abs(d*3), 10, 10));
  },
  lecture(e, r) {
    const d = variation(e,r);
    return 'Score attendu : **' + nombre(attendu(r),2) + '** sur 1. Variation : **' + (d>0 ? '+' : '') + nombre(d) + '**. La barre du bas agrandit cet écart.';
  }
};

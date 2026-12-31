/* Se mettre d'accord sur une clé sans jamais l'envoyer en clair. */
const mix = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
machine = {
  titre: 'Un secret commun, sans se croiser',
  explication: 'À gauche Alice, à droite Bob, au milieu tout le monde regarde. La boîte bleue est la clé publique, la bille jaune le secret tiré par Bob. L\'espion voit passer la boîte, jamais ce qu\'il y a dedans.',
  cadrage: { points: [[-116, -44, -15], [116, -44, -15], [-116, 44, -15], [116, 44, -15], [-90, -20, 66]], azimut: 62, elevation: 28, hauteur: 250 },
  reglages: [{ id: 'e', nom: 'Avancer dans l\'échange', min: 0, max: 3, pas: .05, valeur: 0 }], boutons: [], etat: {},
  dessine(etat, r, P) {
    const e = r.e, x = e <= 1 ? mix(-52, 52, e) : e <= 2 ? 52 : mix(52, -52, e - 2), plein = e > 1.5, l = [
      { x: -92, y: -18, z: 0, svg: boite(P, -104, -30, 0, 24, 24, 50, 3) }, { x: 92, y: -18, z: 0, svg: boite(P, 80, -30, 0, 24, 24, 50, 3) },
      { x: 0, y: -28, z: 0, svg: cylindre(P, 0, -28, 0, 8, 34) }, { x: x, y: 14, z: 0, svg: couleur('bleu', boite(P, x - 13, 1, 0, 26, 26, plein ? 24 : 14, 3)) }];
    let s = socle(P, -116, -44, 232, 88) + trait(P, [-60, 34, 0], [60, 34, 0], 'lo') + range(P, l) + couleur('rouge', cylindre(P, -92, 22, 0, 5, 16));
    if (e > 1.05) { const b = e < 1.5 ? mix(92, 66, (e - 1.05) / .45) : 92; s += couleur('jaune', cylindre(P, e < 1.5 ? b : 92, 24, 0, 6, 7)); }
    if (e > 2.95) s += couleur('jaune', cylindre(P, -70, 34, 0, 6, 7));
    return s + texte(P, -92, 40, .3, 'Alice', 10) + texte(P, 92, 40, .3, 'Bob', 10);
  },
  lecture(etat, r) { const e = r.e; return e < .1 ? 'Alice garde sa clé rouge et prépare une **boîte ouverte**.' : e < 1 ? 'Elle envoie la boîte ouverte. **Tout le monde peut la voir.**' : e < 1.5 ? 'Bob tire un secret au hasard.' : e < 2.05 ? 'Il en enferme une copie. **La boîte est fermée, même pour lui.**' : e < 2.95 ? 'La boîte revient. L\'espion la voit, sans pouvoir l\'ouvrir.' : 'Alice l\'ouvre avec sa clé rouge. **Ils ont le même secret.**'; }
};

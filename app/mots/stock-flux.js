/* La baignoire : niveau = départ + (robinet - bonde) x temps. */
const nv = r => Math.max(0, Math.min(100, 30 + (r.e - r.s) * r.t / 4));
machine = {
  titre: 'Ferme à moitié, ça monte encore',
  explication: 'En bleu, le niveau de la baignoire. À gauche, en rouge, ce qui entre. À droite, en jaune, ce qui sort. Laisse couler, puis baisse le robinet de moitié. Le niveau ne descend que si le jaune dépasse le rouge. Vrai calcul.',
  cadrage: { points: [[-112, -44, -15], [112, -44, -15], [-112, 44, -15], [112, 44, -15], [0, -30, 74]], azimut: 58, elevation: 32, hauteur: 290 },
  reglages: [{ id: 'e', nom: 'Robinet (litres par minute)', min: 0, max: 20, pas: 1, valeur: 10 }, { id: 's', nom: 'Bonde (litres par minute)', min: 0, max: 20, pas: 1, valeur: 6 }, { id: 't', nom: 'Minutes', min: 0, max: 40, pas: 1, valeur: 20 }], boutons: [], etat: {},
  dessine(e, r, P) { const h = nv(r) * .56; return socle(P, -112, -44, 224, 88) + couleur('rouge', cylindre(P, -88, 0, 0, 11, Math.max(.8, r.e * 3.4))) + boite(P, -58, -34, 0, 116, 5, 60, 1) + boite(P, -58, -29, 0, 5, 58, 60, 1) + (h > .5 ? couleur('bleu', boite(P, -52, -28, 0, 104, 56, h, 1)) : '') + boite(P, 53, -29, 0, 5, 58, 60, 1) + boite(P, -58, 29, 0, 116, 5, 10, 1) + couleur('jaune', cylindre(P, 88, 0, 0, 11, Math.max(.8, r.s * 3.4))); },
  lecture(e, r) { const d = r.e - r.s, n = nv(r); return 'Niveau : **' + Math.round(n) + ' %**. ' + (n >= 100 ? 'Ça déborde.' : n <= 0 ? 'Vide.' : d > 0 ? 'Il monte de ' + d + ' litres par minute. **Baisser le robinet ne suffit pas**, tant qu\'il dépasse la bonde.' : d < 0 ? 'Enfin, il descend : la bonde dépasse le robinet.' : 'Il ne bouge plus. Et il reste là où il est.'); }
};

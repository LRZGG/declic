/* Deux broches rondes, deux fentes plates, et une pièce entre les deux. */
machine = {
  titre: 'La pièce entre les deux',
  explication: 'À gauche, ton chargeur, avec ses broches rondes. À droite, la prise du mur, avec ses fentes plates. Pousse-le. Puis ajoute l\'adaptateur, en jaune, et recommence.',
  cadrage: { points: [[-114, -40, -15], [114, -40, -15], [-114, 40, -15], [114, 40, -15], [80, 0, 62]], azimut: 60, elevation: 32, hauteur: 280 },
  reglages: [{ id: 'x', nom: 'Pousser le chargeur', min: 0, max: 100, pas: 1, valeur: 20 }], boutons: [{ id: 'a', nom: 'Avec ou sans adaptateur' }], etat: { a: 0 },
  appuie(id, e) { e.a = 1 - e.a; },
  dessine(e, r, P) { const max = e.a ? 58 : 66, x = -100 + Math.min(max, r.x * .9), ok = e.a && r.x * .9 >= max; let s = socle(P, -114, -40, 228, 80); const l = [{ x: x + 16, y: 0, svg: couleur(ok ? 'bleu' : '', boite(P, x, -20, 0, 34, 40, 34, 4)) + couleur('rouge', boite(P, x + 34, -13, 14, 14, 6, 6, 3) + boite(P, x + 34, 7, 14, 14, 6, 6, 3)) }]; if (e.a) l.push({ x: 26, y: 0, svg: couleur('jaune', boite(P, 6, -18, 4, 38, 36, 28, 2)) }); l.push({ x: 78, y: 0, svg: couleur(ok ? 'bleu' : '', boite(P, 46, -32, 0, 18, 64, 56, 2)) + couleur(ok ? 'jaune' : '', cylindre(P, 92, 0, 0, 9, 30)) }); return s + range(P, l); },
  lecture(e, r) { const m = r.x * .9; return e.a ? (m >= 58 ? '**Ça marche**, la lampe s\'allume. Ni le chargeur ni le mur n\'ont changé.' : 'L\'adaptateur est posé. Pousse encore.') : m >= 66 ? '**Ça bute.** Deux broches rondes, deux fentes plates.' : 'Pousse le chargeur jusqu\'au mur.'; }
};

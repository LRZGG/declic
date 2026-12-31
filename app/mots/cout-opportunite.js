/* Une assiette, dix places, trois plats. */
machine = {
  titre: 'Dix places, pas une de plus',
  explication: 'Ta journée a dix cases. Bleu : le projet A, qui rapporte 5 par case. Rouge : le projet B, qui rapporte 8 mais n\'a besoin que de 6 cases. Donne des cases à A, et regarde ce que tu laisses sur la table.',
  cadrage: { points: [[-110, -48, -15], [110, -48, -15], [-110, 48, -15], [110, 48, -15], [80, 0, 80]], azimut: 58, elevation: 34, hauteur: 290 },
  reglages: [{ id: 'a', nom: 'Cases données au projet A', min: 0, max: 10, pas: 1, valeur: 7 }], boutons: [], etat: {},
  dessine(e, r, P) { const b = Math.min(6, 10 - r.a), g = 5 * r.a + 8 * b, l = []; for (let i = 0; i < 10; i++) { const x = -92 + (i % 5) * 25, y = i < 5 ? -20 : 20, c = i < r.a ? 'bleu' : i < r.a + b ? 'rouge' : ''; l.push({ x, y, svg: couleur(c, boite(P, x - 11, y - 16, 0, 22, 32, c ? 14 : 1, 2)) }); } l.push({ x: 74, y: 0, svg: cylindre(P, 74, 0, 0, 22, 2) + couleur('jaune', cylindre(P, 74, 0, 2, 16, g)) }); return socle(P, -110, -48, 220, 96) + range(P, l); },
  lecture(e, r) { const b = Math.min(6, 10 - r.a), g = 5 * r.a + 8 * b; return 'Tu gagnes **' + g + '**. ' + (g === 68 ? 'C\'est le maximum : B d\'abord, A avec ce qui reste.' : r.a < 4 ? 'Il reste ' + (10 - r.a - b) + ' case' + (10 - r.a - b > 1 ? 's vides' : ' vide') + '. Le meilleur choix donnait 68.' : 'Le meilleur choix donnait 68. **' + (68 - g) + '** perdus, et aucune facture ne te le dira.'); }
};

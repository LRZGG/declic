/* Cent personnes dont le test est positif. Combien sont vraiment malades ? Formule de Bayes. */
const q = r => { const p = r.f / 1000; return p / (p + (1 - p) * r.e / 100); };
machine = {
  titre: 'Positif ne veut pas dire malade',
  explication: 'Cent personnes, toutes avec un test positif. En rouge, celles qui sont vraiment malades. En gris, les fausses alertes. Le test ne rate aucun malade. Change la fréquence de la maladie, sans toucher au test. Calcul exact.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -50, 22]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'f', nom: 'Malades pour 1 000 personnes', min: 1, max: 300, pas: 1, valeur: 1 }, { id: 'e', nom: 'Fausses alertes du test (%)', min: 1, max: 20, pas: 1, valeur: 5 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = Math.round(q(r) * 100), l = []; for (let i = 0; i < 100; i++) { const x = -95 + (i % 20) * 10, y = -44 + Math.floor(i / 20) * 22, on = (i * 37 + 11) % 100 < n, b = cylindre(P, x, y, 0, 3.6, on ? 17 : 7); l.push({ x, y, svg: on ? couleur('rouge', b) : b }); } return socle(P, -112, -62, 224, 124) + range(P, l); },
  lecture(e, r) { const n = Math.round(q(r) * 100); return 'Test positif, et **' + (n < 1 ? 'moins d\'une chance' : n + (n > 1 ? ' chances' : ' chance')) + ' sur 100** d\'être malade. ' + (n < 20 ? 'Le test est bon. La maladie est juste très rare.' : n < 60 ? 'Même test, autre population, autre réponse.' : 'Là, le positif veut vraiment dire quelque chose.'); }
};

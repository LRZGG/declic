/* Trois façons de se dire bonjour, et une salle qui grandit. */
const nb = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
machine = {
  titre: 'La salle grandit, et le travail ?',
  explication: 'Gris : saluer d\'un signe, un seul geste. Bleu : tu serres la main de tout le monde. Rouge : chacun serre la main de chacun. Double la salle, et regarde lequel explose.',
  cadrage: { points: [[-100, -40, -15], [100, -40, -15], [-100, 40, -15], [100, 40, -15], [56, 0, 104]], azimut: 58, elevation: 28, hauteur: 310 },
  reglages: [{ id: 'n', nom: 'Personnes dans la salle', min: 2, max: 40, pas: 1, valeur: 20 }], boutons: [], etat: {},
  dessine(e, r, P) { const h = [1, r.n - 1, r.n * (r.n - 1) / 2].map(v => Math.max(.8, v / 780 * 100)); return socle(P, -100, -40, 200, 80) + range(P, h.map((v, i) => ({ x: -58 + i * 58, y: 0, svg: couleur(['', 'bleu', 'rouge'][i], boite(P, -76 + i * 58, -18, 0, 36, 36, v, 2)) }))); },
  lecture(e, r) { const q = r.n * (r.n - 1) / 2, d = 2 * r.n; return 'À ' + r.n + ' : 1 geste, **' + (r.n - 1) + (r.n > 2 ? ' poignées' : ' poignée') + '**, ou **' + nb(q) + '**. Double la salle : 1, ' + (d - 1) + ', et ' + nb(d * (d - 1) / 2) + '.'; }
};

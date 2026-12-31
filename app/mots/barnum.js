/* Cent personnes, une phrase. Chaque détail en plus en écarte la moitié. */
const PH = ['Tu doutes parfois.', '… et tu aimes voyager.', '… et tu as un frère.', '… et tu joues d\'un instrument.', '… et tu détestes la coriandre.', '… et tu as vécu à l\'étranger.', '… et tu as eu un chien roux.'];
machine = {
  titre: 'À qui va cette phrase ?',
  explication: 'Cent personnes. En rouge, celles qui se disent « c\'est tout moi ». Ajoute des détails à la phrase. Je suppose que chaque détail est vrai pour une personne sur deux : c\'est une simplification.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -50, 22]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'd', nom: 'Détails dans la phrase', min: 0, max: 6, pas: 1, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = Math.round(96 / 2 ** r.d), l = []; for (let i = 0; i < 100; i++) { const x = -95 + (i % 20) * 10, y = -44 + Math.floor(i / 20) * 22, on = (i * 37 + 11) % 100 < n, b = cylindre(P, x, y, 0, 3.6, on ? 16 : 4); l.push({ x, y, svg: on ? couleur('rouge', b) : b }); } return socle(P, -112, -62, 224, 124) + range(P, l); },
  lecture(e, r) { const n = Math.round(96 / 2 ** r.d); return '« ' + PH[r.d] + ' » **' + n + ' sur 100** se reconnaissent. ' + (n > 90 ? 'Elle va à tout le monde, donc elle ne dit rien.' : n < 5 ? 'Là, elle parle vraiment de quelqu\'un.' : 'Elle commence à trier.'); }
};

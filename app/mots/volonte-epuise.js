/* Vingt-quatre labos. On ne publie que les beaux résultats, et l'effet apparaît. */
const B = Array.from({ length: 24 }, (_, i) => Math.sin(i * 12.9898) * 43758.5453 % 1), M = B.reduce((a, b) => a + b, 0) / 24, X = r => B.map(b => r.v / 100 + (b - M) * .42);
machine = {
  titre: 'Le tiroir des études ratées',
  explication: 'Vingt-quatre labos refont la même étude. Chaque barre est l\'effet trouvé, au-dessus du socle s\'il est positif. En rouge, les études publiées. Règle le vrai effet sur zéro, puis ne publie que les beaux résultats.',
  cadrage: { points: [[-114, -36, -15], [114, -36, -15], [-114, 36, -15], [114, 36, -15], [0, 0, 84]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'v', nom: 'Vrai effet (centièmes)', min: 0, max: 60, pas: 5, valeur: 0 }], boutons: [{ id: 't', nom: 'Tout publier, ou le plus beau' }], etat: { t: 0 },
  appuie(id, e) { e.t = 1 - e.t; },
  dessine(e, r, P) { const z = 36; let s = socle(P, -114, -36, 228, 72) + trait(P, [-108, -26, 0], [-108, -26, z], 'mid') + trait(P, [108, -26, 0], [108, -26, z], 'mid') + rayon(P, [-108, -26, z], [108, -26, z]); return s + range(P, X(r).map((v, i) => { const x = -103 + i * 9, p = e.t || v > .15; return { x, y: 0, svg: couleur(p ? 'rouge' : '', boite(P, x - 3.6, -12, 0, 7.2, 24, Math.max(1, Math.min(100, z + v * 70)), 1)) }; })); },
  lecture(e, r) { const L = X(r), p = e.t ? L : L.filter(v => v > .15), m = p.length ? p.reduce((a, b) => a + b, 0) / p.length : 0; return p.length + ' études publiées sur 24. Effet moyen annoncé : **' + nombre(Math.abs(m) < .005 ? 0 : m, 2) + '**. Vrai effet : **' + nombre(r.v / 100, 2) + '**. ' + (!e.t && r.v < 10 ? 'Personne n\'a triché. On a juste rangé les autres dans un tiroir.' : e.t ? 'Tout est sur la table : on retrouve la vérité.' : 'Gonflé, mais il y a bien quelque chose.'); }
};

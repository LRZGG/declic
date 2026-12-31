/* Trente-deux enfants. Pointure et lecture montent ensemble, à cause de l'âge. */
const K = Array.from({ length: 32 }, (_, i) => { const a = i % 4, u = ((i * 13 + 15) % 31) / 31 - .5, v = ((i * 15) % 29) / 29 - .5; return { a, x: a * 26 + u * 26, y: a * 24 + v * 24 }; }), AG = [6, 8, 10, 12];
function cor(L) { const n = L.length, mx = L.reduce((s, k) => s + k.x, 0) / n, my = L.reduce((s, k) => s + k.y, 0) / n; let a = 0, b = 0, c = 0; for (const k of L) { a += (k.x - mx) * (k.y - my); b += (k.x - mx) ** 2; c += (k.y - my) ** 2; } return a / Math.sqrt(b * c); }
machine = {
  titre: 'Les grands pieds lisent mieux',
  explication: 'Chaque pion est un enfant. Vers la droite, de plus grands pieds. Vers le fond, il lit mieux. Le lien est net. Maintenant, garde un seul âge à la fois, en rouge. Enfants inventés, corrélation calculée.',
  cadrage: { points: [[-114, -66, -15], [114, -66, -15], [-114, 66, -15], [114, 66, -15], [0, 0, 20]], azimut: 56, elevation: 46, hauteur: 310 },
  reglages: [{ id: 'a', nom: 'Âge gardé (0 : tous)', min: 0, max: 4, pas: 1, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { return socle(P, -114, -66, 228, 132) + trait(P, [-104, 56, .3], [104, 56, .3], 'mid') + trait(P, [-104, 56, .3], [-104, -56, .3], 'mid') + texte(P, 78, 63, .3, 'pieds', 10) + range(P, K.map(k => { const x = -78 + k.x * 1.75, y = 42 - k.y * 1.1, on = r.a === 0 || k.a === r.a - 1; return { x, y, svg: on ? couleur(r.a ? 'rouge' : 'bleu', cylindre(P, x, y, 0, 4.4, 13)) : cylindre(P, x, y, 0, 4.4, 1.5) }; })); },
  lecture(e, r) { const L = r.a ? K.filter(k => k.a === r.a - 1) : K, c = cor(L); return r.a ? 'Seulement les enfants de ' + AG[r.a - 1] + ' ans : corrélation de **' + nombre(c, 2) + '**. ' + (Math.abs(c) < .3 ? 'Le lien a fondu. **C\'était l\'âge.**' : 'Il reste un peu de hasard, avec huit enfants seulement.') : 'Tous les âges mélangés : corrélation de **' + nombre(c, 2) + '**. Faut-il leur acheter de plus grandes chaussures ?'; }
};

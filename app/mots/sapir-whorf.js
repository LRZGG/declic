/* Douze nuances continues. Les mots posent des frontières entre elles. */
const N = 12, gr = (i, n) => Math.floor(i * n / N);
machine = {
  titre: 'Les mots posent les frontières',
  explication: 'Douze nuances, du clair au foncé, sans aucune cassure. Chaque mot en regroupe quelques-unes, d\'une même couleur. Compare les deux nuances marquées en avant : elles sont toujours aussi proches. Est-ce qu\'elles portent le même nom ?',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [90, 0, 60]], azimut: 60, elevation: 32, hauteur: 280 },
  reglages: [{ id: 'n', nom: 'Mots dans la langue', min: 1, max: 6, pas: 1, valeur: 2 }, { id: 'p', nom: 'Nuances à comparer', min: 1, max: 11, pas: 1, valeur: 6 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let i = 0; i < N; i++) { const x = -94 + i * 17, g = gr(i, r.n), on = i === r.p - 1 || i === r.p; l.push({ x, y: on ? 14 : -10, svg: couleur(['bleu', 'jaune', 'rouge'][g % 3], boite(P, x - 7.5, on ? 0 : -24, 0, 15, 28, 8 + i * 4, 1)) }); } let s = socle(P, -114, -44, 228, 88); for (let i = 1; i < N; i++) if (gr(i, r.n) !== gr(i - 1, r.n)) { const x = -94 + i * 17 - 8.5; s += trait(P, [x, -40, .3], [x, 40, .3]); } return s + range(P, l); },
  lecture(e, r) { const m = gr(r.p - 1, r.n) === gr(r.p, r.n); return '**' + r.n + (r.n > 1 ? ' mots' : ' mot') + '** pour douze nuances. Les nuances ' + r.p + ' et ' + (r.p + 1) + ' ont ' + (m ? '**le même nom** : on les confond un peu plus facilement.' : '**deux noms** : on les distingue un tout petit peu plus vite.') + ' L\'écart entre elles, lui, n\'a pas changé.'; }
};

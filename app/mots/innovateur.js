/* Le besoin du client monte doucement. Le petit nouveau monte plus vite. */
const G = a => 52 + 4.2 * a, N = a => 8 + 6.4 * a, B = a => 42 + 1.2 * a;
machine = {
  titre: 'Le produit qui faisait rire',
  explication: 'Vers la droite, les années. Bleu : le produit du leader. Rouge : le petit nouveau, moins cher et moins bon. Jaune : ce dont le client a vraiment besoin. Ne cherche pas quand le rouge dépasse le bleu : cherche quand il dépasse le jaune. Courbes inventées.',
  cadrage: { points: [[-114, -58, -15], [114, -58, -15], [-114, 58, -15], [114, 58, -15], [90, -30, 98]], azimut: 58, elevation: 32, hauteur: 310 },
  reglages: [{ id: 'a', nom: 'Années', min: 0, max: 10, pas: 1, valeur: 3 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let i = 0; i <= 10; i++) { const x = -95 + i * 19, v = i <= r.a; [[-36, G(i), 'bleu'], [0, B(i), 'jaune'], [36, N(i), 'rouge']].forEach(([y, h, c]) => l.push({ x, y, svg: couleur(v ? c : '', boite(P, x - 7, y - 9, 0, 14, 18, v ? h * .98 : 1, 1)) })); } return socle(P, -114, -58, 228, 116) + range(P, l); },
  lecture(e, r) { const g = Math.round(G(r.a)), n = Math.round(N(r.a)), b = Math.round(B(r.a)); return 'Année ' + r.a + '. Leader : ' + g + '. Nouveau : **' + n + '**. Besoin : ' + b + '. ' + (n < b - 20 ? 'Le client rit, le leader aussi.' : n < b ? 'Il s\'approche. Au comité, on en parle deux minutes.' : '**Il suffit au client, et il est moins cher.** Il est toujours moins bon que le leader. Ça ne compte plus.'); }
};

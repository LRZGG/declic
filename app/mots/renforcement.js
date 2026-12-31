/* Trois leviers, des chances de gain cachées. Il essaie, il note, il refait ce qui paie. */
const V = [.3, .7, .5], sim = (n, eps) => { let g = 7; const h = () => (g = (g * 16807) % 2147483647) / 2147483647, c = [0, 0, 0], s = [0, 0, 0]; let t = 0; for (let i = 0; i < n; i++) { const m = c.map((x, k) => x ? s[k] / x : (k === 0 ? .01 : 0)), a = h() < eps ? Math.floor(h() * 3) : m.indexOf(Math.max(...m)), w = h() < V[a] ? 1 : 0; c[a]++; s[a] += w; t += w; } return { c, s, t }; };
machine = {
  titre: 'Il refait ce qui a payé',
  explication: 'Trois leviers donnent une croquette plus ou moins souvent. Il ne le sait pas. Bleu : ses essais sur chacun. Le meilleur est celui du milieu. Mets la curiosité à zéro : il s\'enferme dans son premier choix.',
  cadrage: { points: [[-100, -44, -15], [100, -44, -15], [-100, 44, -15], [100, 44, -15], [0, 0, 92]], azimut: 58, elevation: 30, hauteur: 300 },
  reglages: [{ id: 'n', nom: 'Nombre d\'essais', min: 0, max: 200, pas: 5, valeur: 120 }, { id: 'e', nom: 'Curiosité (%)', min: 0, max: 100, pas: 5, valeur: 15 }], boutons: [], etat: {},
  dessine(e, r, P) { const o = sim(r.n, r.e / 100), l = []; o.c.forEach((c, i) => { const x = -60 + i * 60; l.push({ x: x - 10, y: 0, svg: couleur('bleu', boite(P, x - 20, -14, 0, 20, 28, Math.max(1, c / 200 * 90), 1)) }, { x: x + 12, y: 0, svg: couleur('jaune', cylindre(P, x + 12, 0, 0, 7, Math.max(1, o.s[i] / 200 * 90))) }); }); return socle(P, -100, -44, 200, 88) + range(P, l) + [30, 70, 50].map((v, i) => texte(P, -60 + i * 60, 36, .3, v + ' %', 10)).join(''); },
  lecture(e, r) { const o = sim(r.n, r.e / 100); return r.n ? '**' + o.t + ' croquettes en ' + r.n + ' essais**, soit ' + Math.round(100 * o.t / r.n) + ' %. ' + (r.e === 0 ? 'Jamais curieux, il ne saura pas qu\'il y a mieux.' : r.e > 60 ? 'Trop curieux : il essaie sans profiter.' : o.c[1] > r.n * .5 ? 'Il a trouvé le bon levier.' : 'Il cherche encore.') : 'Il n\'a encore rien essayé.'; }
};

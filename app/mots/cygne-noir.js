/* La confiance de la dinde : règle de Laplace, (jours + 1) / (jours + 2). */
const conf = n => 100 * (n + 1) / (n + 2);
machine = {
  titre: 'La dinde n\'a jamais été aussi sûre',
  explication: 'Chaque barre bleue est la confiance de la dinde : « demain, on me nourrira ». Elle monte à chaque repas, avec un vrai calcul de probabilité. Pousse le temps jusqu\'au bout. La barre rouge, c\'est la veille de Noël.',
  cadrage: { points: [[-114, -34, -15], [114, -34, -15], [-114, 34, -15], [114, 34, -15], [0, 0, 92]], azimut: 60, elevation: 28, hauteur: 290 },
  reglages: [{ id: 'j', nom: 'Jours nourrie', min: 0, max: 1000, pas: 25, valeur: 975 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = [], fin = r.j >= 1000; for (let i = 0; i <= 20; i++) { const d = i * 50, x = -100 + i * 10; if (d > r.j) { l.push({ x, y: 0, svg: boite(P, x - 4.2, -14, 0, 8.4, 28, .8, 1) }); continue; } const mort = fin && i === 20; l.push({ x, y: 0, svg: couleur(mort ? 'rouge' : 'bleu', boite(P, x - 4.2, -14, 0, 8.4, 28, mort ? 2 : (conf(d) - 45) * 1.55, 1)) }); } return socle(P, -114, -34, 228, 68) + range(P, l); },
  lecture(e, r) { return r.j >= 1000 ? '**Jour 1 000 : Noël.** Toutes ses données étaient justes. Il manquait celle qui comptait.' : r.j === 0 ? 'Premier jour. Une chance sur deux, se dit-elle.' : 'Jour ' + r.j + '. Confiance : **' + nombre(conf(r.j), r.j > 200 ? 2 : 1) + ' %**. ' + (r.j > 900 ? 'Elle n\'a jamais été aussi tranquille, et jamais aussi près.' : 'Chaque repas la rassure un peu plus.'); }
};

/* Un même acte, réparti sur une chaîne. La part que chacun ressent fond. */
machine = {
  titre: 'Chacun n\'a fait que sa partie',
  explication: 'Une file de personnes ordinaires, en bleu : chacune transmet le dossier. La hauteur est la part de faute qu\'elle ressent. En rouge, au bout, ce qui est fait à quelqu\'un. Allonge la file, puis fais dire non à une seule personne.',
  cadrage: { points: [[-114, -34, -15], [114, -34, -15], [-114, 34, -15], [114, 34, -15], [-60, 0, 90]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'n', nom: 'Personnes dans la chaîne', min: 1, max: 10, pas: 1, valeur: 8 }], boutons: [{ id: 'q', nom: 'Quelqu\'un dit non' }], etat: { q: 0 },
  appuie(id, e) { e.q = 1 - e.q; },
  dessine(e, r, P) { const n = r.n, l = [], k = Math.floor(n / 2); let s = socle(P, -114, -34, 228, 68); for (let i = 0; i < n; i++) { const x = -100 + i * 16.5, non = e.q && i === k; l.push({ x, y: 0, svg: couleur(non ? 'jaune' : e.q && i > k ? '' : 'bleu', cylindre(P, x, 0, 0, 6.5, non ? 40 : 5 + 80 / n)) }); } if (!e.q || n < 1) s += rayon(P, [-100, 22, 1], [84, 22, 1]); else s += rayon(P, [-100, 22, 1], [-100 + k * 16.5, 22, 1]); l.push({ x: 92, y: 0, svg: e.q ? boite(P, 78, -16, 0, 28, 32, 2, 3) : couleur('rouge', boite(P, 78, -16, 0, 28, 32, 60, 3)) }); return s + range(P, l); },
  lecture(e, r) { return e.q ? '**Une personne a dit non, et tout s\'arrête là.** Pas besoin d\'un héros à chaque poste.' : r.n === 1 ? 'Seul, il porte **100 %** de l\'acte. Il hésite beaucoup plus.' : r.n + ' personnes. Chacune se sent coupable à **' + Math.round(100 / r.n) + ' %**. Au bout, l\'acte est **entier**.'; }
};

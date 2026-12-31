/* Six niveaux de confiance annoncés, et la part de réponses justes. */
const N = [50, 60, 70, 80, 90, 100], vr = (n, r) => Math.max(5, Math.min(100, 50 + (n - 50) * (1 - r.k / 100)));
machine = {
  titre: 'Ce que valent tes « je suis sûr »',
  explication: 'Six groupes de réponses, de « 50 % sûr » à « certain ». Gris : ce que tu annonces. Bleu : la part où tu as raison. Quand l\'écart est grand, la barre passe au rouge. Règle ton excès de confiance jusqu\'à aligner les deux.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [100, 0, 92]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'k', nom: 'Excès de confiance (%)', min: -40, max: 100, pas: 5, valeur: 60 }], boutons: [], etat: {},
  dessine(e, r, P) { return socle(P, -114, -44, 228, 88) + range(P, N.flatMap((n, i) => { const x = -90 + i * 36, v = vr(n, r); return [{ x, y: -16, svg: boite(P, x - 12, -28, 0, 24, 22, n * .85, 2) }, { x, y: 16, svg: couleur(Math.abs(v - n) > 9 ? 'rouge' : 'bleu', boite(P, x - 12, 6, 0, 24, 22, v * .85, 2)) }]; })); },
  lecture(e, r) { const v = Math.round(vr(90, r)); return 'Quand tu dis « sûr à 90 % », tu as raison **' + v + ' fois sur 100**. ' + (r.k > 15 ? 'Trop sûr de toi. Tes « 90 » valent ' + v + '.' : r.k < -10 ? 'Trop prudent : tu en sais plus que tu ne le dis.' : '**Bien réglé.** On peut se servir de tes chiffres.'); }
};

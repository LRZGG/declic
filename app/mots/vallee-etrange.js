/* La courbe de Mori, dessinée d'intuition en 1970. */
const f = (x, m) => { const a = x < 70 ? x / 70 * 62 : 62 - 0, v = -((m ? 78 : 58) * Math.exp(-((x - 86) ** 2) / 50)); return Math.max(-30, (x < 70 ? a : 62 + (x - 70) * 1.05) + v) * (m && x < 70 ? 1.12 : 1); };
machine = {
  titre: 'Presque humain, et ça grince',
  explication: 'Vers la droite, le robot ressemble de plus en plus à un humain. La hauteur dit à quel point il nous plaît. Juste avant la fin, tout s\'effondre. Mets-le en mouvement : la vallée se creuse. Courbe d\'intuition, pas une mesure.',
  cadrage: { points: [[-114, -36, -15], [114, -36, -15], [-114, 36, -15], [114, 36, -15], [100, 0, 118]], azimut: 62, elevation: 26, hauteur: 310 },
  reglages: [{ id: 'x', nom: 'Ressemblance (%)', min: 0, max: 100, pas: 1, valeur: 86 }], boutons: [{ id: 'm', nom: 'Immobile, ou en mouvement' }], etat: { m: 0 },
  appuie(id, e) { e.m = 1 - e.m; },
  dessine(e, r, P) { let pion = ''; const l = [], k = Math.round(r.x / 100 * 24); for (let i = 0; i <= 24; i++) { const x = -102 + i * 8.5, v = i * 100 / 24, h = Math.max(1, (f(i === k ? r.x : v, e.m) + 32) * .72); l.push({ x, y: 0, svg: couleur(v > 77 && v < 95 ? 'rouge' : 'bleu', boite(P, x - 4, -15, 0, 8, 30, h, .5)) }); if (i === k) pion = couleur('jaune', cylindre(P, x, 0, h, 6, 30)); } return socle(P, -114, -36, 228, 72) + range(P, l) + pion; },
  lecture(e, r) { const x = r.x; return (x < 25 ? 'Un bras d\'usine. **Indifférence.**' : x < 55 ? 'Une peluche, un petit robot rond. **On l\'aime bien.**' : x < 78 ? 'Un robot de dessin animé. **Très attachant.**' : x < 95 ? 'Un visage presque réel. **Malaise.** Quelque chose cloche, et on ne sait pas quoi.' : 'Un vrai humain, ou parfaitement imité. **Tout va bien.**') + (e.m && x >= 78 && x < 95 ? ' Quand il bouge, c\'est pire.' : ''); }
};

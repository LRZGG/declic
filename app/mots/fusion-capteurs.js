/* Deux mesures floues, et leur combinaison. Vrai calcul, celui du filtre de Kalman. */
const G = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s)), A = -14, B = 22;
machine = {
  titre: 'Deux flous font un net',
  explication: 'Bleu : ce que dit le premier capteur. Rouge : ce que dit le second. Plus c\'est large, moins il est sûr. Jaune, devant : les deux combinés. Rends un capteur très flou, et regarde qui le jaune écoute.',
  cadrage: { points: [[-114, -62, -15], [114, -62, -15], [-114, 62, -15], [114, 62, -15], [0, 0, 84]], azimut: 60, elevation: 32, hauteur: 310 },
  reglages: [{ id: 'a', nom: 'Flou du capteur bleu (m)', min: 2, max: 20, pas: 1, valeur: 8 }, { id: 'b', nom: 'Flou du capteur rouge (m)', min: 2, max: 20, pas: 1, valeur: 12 }], boutons: [], etat: {},
  dessine(e, r, P) { const f = fu(r), l = [], n = 27; for (const [y, m, s, c] of [[-40, A, r.a * 2.4, 'bleu'], [0, B, r.b * 2.4, 'rouge'], [40, f.m, f.s * 2.4, 'jaune']]) for (let i = 0; i < n; i++) { const x = -104 + i * 8; l.push({ x, y, svg: couleur(c, boite(P, x - 3.7, y - 13, 0, 7.4, 26, Math.max(.6, 82 * Math.min(1, (5 / s) ** .6) * G(x, m, s)), .5)) }); } return socle(P, -114, -62, 228, 124) + range(P, l); },
  lecture(e, r) { const f = fu(r), p = Math.round(100 * f.w); return 'Bleu : à ' + r.a + ' m près. Rouge : à ' + r.b + ' m près. Ensemble : **à ' + nombre(f.s) + ' m près**. Il écoute le bleu à ' + p + ' %. ' + (Math.abs(p - 50) > 40 ? 'L\'autre ne compte presque plus, et il aide quand même.' : 'Mieux que chacun tout seul.'); }
};
function fu(r) { const a = 1 / r.a ** 2, b = 1 / r.b ** 2; return { s: Math.sqrt(1 / (a + b)), m: (A * a + B * b) / (a + b), w: a / (a + b) }; }

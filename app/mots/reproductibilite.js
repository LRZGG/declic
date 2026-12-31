/* Cent études positives publiées. Combien tiennent quand on les refait ? Calcul classique, au seuil de 5 %. */
const q = r => { const p = r.v / 100, w = r.p / 100, vp = p * w, fp = (1 - p) * .05, t = vp + fp; return { v: vp / t, re: (vp * w + fp * .05) / t }; };
machine = {
  titre: 'Refais-le, pour voir',
  explication: 'Cent études qui ont « trouvé quelque chose ». Rouge : celles qui retrouvent le résultat quand on les refait. Gris : les autres. Règle la part de bonnes idées au départ, et la puissance, c\'est-à-dire la chance de repérer un effet réel.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -50, 22]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'v', nom: 'Bonnes idées au départ (%)', min: 5, max: 90, pas: 5, valeur: 25 }, { id: 'p', nom: 'Puissance des études (%)', min: 10, max: 95, pas: 5, valeur: 45 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = Math.round(q(r).re * 100), l = []; for (let i = 0; i < 100; i++) { const x = -95 + (i % 20) * 10, y = -44 + Math.floor(i / 20) * 22, on = (i * 37 + 11) % 100 < n, b = cylindre(P, x, y, 0, 3.6, on ? 16 : 4); l.push({ x, y, svg: on ? couleur('rouge', b) : b }); } return socle(P, -112, -62, 224, 124) + range(P, l); },
  lecture(e, r) { const o = q(r), n = Math.round(o.re * 100); return '**' + n + ' sur 100** retrouvent le résultat, et ' + Math.round(o.v * 100) + ' décrivent un effet réel. ' + (n < 45 ? 'Personne n\'a triché : de petites études et des idées osées suffisent.' : n > 75 ? 'De grandes études, sur de bonnes idées : là, c\'est solide.' : 'Mieux, mais une bonne partie ne tient pas.'); }
};

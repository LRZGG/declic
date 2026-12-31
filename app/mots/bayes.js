/* Cent opérations bancaires, un détecteur de fraude, et beaucoup de fausses alertes. */
const cpt = r => { const vp = Math.round(r.p * .9), fp = Math.round((100 - r.p) * r.f / 100); return { vp, fp, t: vp + fp }; };
machine = {
  titre: 'Une alerte, combien de vraies ?',
  explication: 'Cent paiements. Rouge et haut : une fraude repérée. Jaune : une fausse alerte. Le détecteur attrape 90 % des fraudes. Rends la fraude rare, et regarde qui domine parmi les alertes.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -50, 26]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'p', nom: 'Fraudes, sur 100 paiements', min: 1, max: 50, pas: 1, valeur: 5 }, { id: 'f', nom: 'Fausses alertes (%)', min: 0, max: 30, pas: 1, valeur: 10 }], boutons: [], etat: {},
  dessine(etat, r, P) {
    const c = cpt(r), l = []; for (let i = 0; i < 100; i++) { const x = -95 + (i % 20) * 10, y = -44 + Math.floor(i / 20) * 22, vp = i < c.vp, rate = !vp && i < r.p, fp = i >= r.p && pris(i - r.p, 100 - r.p, c.fp), b = cylindre(P, x, y, 0, 3.6, vp ? 20 : fp ? 13 : 4); l.push({ x, y, z: 0, svg: vp ? couleur('rouge', b) : rate ? couleur('bleu', b) : fp ? couleur('jaune', b) : b }); }
    return socle(P, -112, -62, 224, 124) + range(P, l);
  },
  lecture(etat, r) { const c = cpt(r); return c.t ? c.t + (c.t > 1 ? ' alertes' : ' alerte') + ', dont ' + c.vp + (c.vp > 1 ? ' vraies' : ' vraie') + '. Une alerte a **' + Math.round(100 * c.vp / c.t) + ' % de chances** d\'être une fraude.' : 'Aucune alerte.'; }
};
/* répartit les fausses alertes régulièrement parmi les paiements normaux */
function pris(k, n, m) { return Math.floor((k + 1) * m / n) > Math.floor(k * m / n); }

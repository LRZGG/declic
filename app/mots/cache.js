/* Une petite réserve proche, un grand stock lointain. On garde ce qui vient de servir. */
const SU = [2, 5, 2, 7, 2, 5, 1, 2, 5, 7, 2, 4, 5, 2, 7, 2, 0, 5, 2, 7, 5, 2, 6, 2, 5, 7, 2, 3];
machine = {
  titre: 'Garder sous la main',
  explication: 'À gauche, la petite réserve : tout près. À droite, le grand stock : loin et lent. Chaque demande passe d\'abord par la réserve. Si elle est pleine, l\'objet oublié depuis le plus longtemps s\'en va.',
  cadrage: { points: [[-114, -50, -15], [114, -50, -15], [-114, 50, -15], [114, 50, -15], [60, -30, 40]], azimut: 60, elevation: 34, hauteur: 270 },
  reglages: [{ id: 'n', nom: 'Taille de la réserve', min: 1, max: 5, pas: 1, valeur: 2 }], boutons: [{ id: 'un', nom: 'Demander' }, { id: 'vingt', nom: '20 demandes' }, { id: 'z', nom: 'Vider' }], etat: { c: [], i: 0, ok: 0, t: 0, d: null, h: 0 },
  appuie(id, e, r) { if (id === 'z') { e.c = []; e.i = e.ok = e.t = 0; e.d = null; return; } for (let k = 0; k < (id === 'un' ? 1 : 20); k++) { const x = SU[e.i++ % SU.length]; e.c = e.c.slice(0, r.n); e.h = e.c.includes(x) ? 1 : 0; e.ok += e.h; e.t++; e.c = [x, ...e.c.filter(y => y !== x)].slice(0, r.n); e.d = x; } },
  dessine(e, r, P) {
    const c = e.c.slice(0, r.n); let s = socle(P, -114, -50, 228, 100);
    for (let i = 0; i < r.n; i++) { const y = -42 + i * 17; s += boite(P, -98, y, 0, 34, 13, 2, 1); if (c[i] != null) s += couleur(i ? 'bleu' : e.h ? 'bleu' : 'rouge', boite(P, -94, y + 1.5, 2, 26, 10, 14, 1)) + texte(P, -52, y + 8, .3, String(c[i]), 11); }
    for (let i = 0; i < 8; i++) { const x = 24 + (i % 4) * 21, y = -30 + Math.floor(i / 4) * 36, b = boite(P, x, y, 0, 15, 20, 22, 1); s += e.d === i && !e.h ? couleur('rouge', b) : b; s += texte(P, x + 7, y + 28, .3, String(i), 10); }
    return e.d != null && !e.h ? s + rayon(P, [18, 0, 6], [-46, -36, 6]) : s;
  },
  lecture(e, r) { return e.t ? 'Objet ' + e.d + ' : ' + (e.h ? '**déjà sous la main.**' : '**il a fallu aller loin.**') + ' En tout, ' + e.ok + ' sur ' + e.t + ' évitent le trajet, soit ' + Math.round(100 * e.ok / e.t) + ' %.' : 'La réserve est vide. Demande quelque chose.'; }
};

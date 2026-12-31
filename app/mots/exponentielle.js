/* Plier une feuille : chaque pli double l'épaisseur. */
machine = {
  titre: 'Rien, rien, rien, puis tout',
  explication: 'Une feuille de 0,1 mm. Chaque barre est l\'épaisseur après un pli de plus, à la même échelle. La dernière écrase toujours toutes les autres : elle vaut à elle seule plus que leur somme.',
  cadrage: { points: [[-114, -34, -15], [114, -34, -15], [-114, 34, -15], [114, 34, -15], [96, 0, 96]], azimut: 62, elevation: 26, hauteur: 270 },
  reglages: [{ id: 'n', nom: 'Nombre de plis', min: 1, max: 42, pas: 1, valeur: 7 }], boutons: [], etat: {},
  dessine(etat, r, P) { let s = socle(P, -114, -34, 228, 68); const k = 12; for (let i = 0; i < k; i++) { const n = r.n - k + 1 + i; if (n < 0) continue; const h = Math.max(.6, 92 * Math.pow(2, n - r.n)), b = boite(P, -106 + i * 18, -11, 0, 13, 22, h, 1); s += couleur(i === k - 1 ? 'rouge' : 'bleu', b); } return s; },
  lecture(etat, r) { const mm = .1 * Math.pow(2, r.n), f = x => x >= 1e3 ? String(Math.round(x)).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0') : nombre(x, x < 10 ? 1 : 0), t = mm < 10 ? f(mm) + ' mm' : mm < 1e3 ? f(mm / 10) + ' cm' : mm < 1e6 ? f(mm / 1e3) + ' m' : f(mm / 1e6) + ' km'; return r.n + (r.n > 1 ? ' plis' : ' pli') + ' : **' + t + '**. ' + (r.n > 41 ? 'Plus loin que la Lune.' : r.n > 26 ? 'Plus haut que l\'Everest.' : r.n > 21 ? 'Plus haut que la tour Eiffel.' : r.n > 14 ? 'Plus haut que toi.' : r.n > 9 ? 'Déjà une belle tranche.' : 'Presque rien.'); }
};

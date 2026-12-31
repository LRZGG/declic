/* Multiplier est immédiat, revenir en arrière oblige à chercher. */
const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23];
machine = {
  titre: 'Facile dans un sens',
  explication: 'Le rectangle a pour côtés deux nombres premiers secrets. Sa surface est publique. Retrouver les côtés demande d\'essayer. Avec 617 chiffres au lieu de 3, personne n\'y arrive.',
  cadrage: { points: [[-116, -62, -15], [116, -62, -15], [-116, 62, -15], [116, 62, -15], [84, 0, 84]], azimut: 58, elevation: 34, hauteur: 290 },
  reglages: [{ id: 'p', nom: 'Premier nombre secret', min: 0, max: 8, pas: 1, valeur: 5 }, { id: 'q', nom: 'Second nombre secret', min: 0, max: 8, pas: 1, valeur: 6 }], boutons: [], etat: {},
  dessine(etat, r, P) {
    const p = PR[r.p], q = PR[r.q], u = 4.7, w = q * u, d = p * u, x0 = -46 - w / 2, y0 = -d / 2, e = Math.min(p, q) - 1;
    let s = socle(P, -116, -62, 232, 124) + couleur('bleu', boite(P, x0, y0, 0, w, d, 5, 1));
    for (let i = 1; i < q; i++) s += trait(P, [x0 + i * u, y0, 5], [x0 + i * u, y0 + d, 5], 'mid');
    for (let i = 1; i < p; i++) s += trait(P, [x0, y0 + i * u, 5], [x0 + w, y0 + i * u, 5], 'mid');
    s += couleur('rouge', boite(P, 60, -46, 0, 22, 22, Math.max(.5, e * 3.6), 1)) + boite(P, 60, 14, 0, 22, 22, 3.6, 1);
    return s + texte(P, 71, -12, .3, 'retour', 11) + texte(P, 71, 48, .3, 'aller', 11);
  },
  lecture(etat, r) { const p = PR[r.p], q = PR[r.q], e = Math.min(p, q) - 1; return p + ' × ' + q + ' = **' + p * q + '**, en un calcul. Dans l\'autre sens : ' + e + (e > 1 ? ' divisions' : ' division') + ' à tenter pour retrouver ' + Math.min(p, q) + '.'; }
};

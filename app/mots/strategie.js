/* Même départ, même arrivée, trois façons de calculer le trajet. */
const T = [['Le plus rapide', [[-84, 30], [-84, -36], [84, -36], [84, 30]], 31, 38, 4], ['Le plus court', [[-84, 30], [-30, 10], [30, 34], [84, 30]], 46, 24, 0], ['Sans péage', [[-84, 30], [-20, -8], [40, -14], [84, 30]], 39, 29, 0]];
machine = {
  titre: 'Le même GPS, un autre calcul',
  explication: 'Le départ, l\'arrivée et l\'écran ne changent jamais. On échange seulement la pièce jaune, celle qui calcule. Chaque stratégie a la même forme : c\'est pour ça qu\'elle entre dans la même encoche. Trajets inventés.',
  cadrage: { points: [[-108, -58, -15], [108, -58, -15], [-108, 62, -15], [108, 62, -15], [0, -40, 30]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 's', nom: 'Stratégie', min: 1, max: 3, pas: 1, valeur: 1 }], boutons: [], etat: {},
  dessine(e, r, P) { const k = r.s - 1; let s = socle(P, -108, -58, 216, 120); T.forEach(([, p], i) => { if (i !== k) for (let j = 1; j < p.length; j++) s += trait(P, [...p[j - 1], .3], [...p[j], .3], 'mid'); }); const p = T[k][1]; for (let j = 1; j < p.length; j++) s += couleur('bleu', tige(P, [...p[j - 1], 1], [...p[j], 1])); s += range(P, [{ x: -84, y: 30, svg: cylindre(P, -84, 30, 0, 7, 16) }, { x: 84, y: 30, svg: couleur('rouge', cylindre(P, 84, 30, 0, 7, 24)) }]); for (let i = 0; i < 3; i++) { const x = -42 + i * 30, on = i === k; s += on ? couleur('jaune', boite(P, x, 44, 0, 24, 12, 12, 1)) : boite(P, x, 44, 0, 24, 12, 3, 1); } return s; },
  lecture(e, r) { const t = T[r.s - 1]; return '**' + t[0] + '** : ' + t[2] + ' minutes, ' + t[3] + ' km, ' + (t[4] ? t[4] + ' € de péage' : 'aucun péage') + '. Rien d\'autre n\'a bougé dans l\'appli.'; }
};

/* Six tâches. Ce que ça nous coûte, ce que ça coûte à une machine. */
const T = [['Calculer 4 517 × 893', 80, 3], ['Jouer aux échecs', 85, 18], ['Traduire un texte', 65, 30], ['Reconnaître une tasse', 8, 45], ['Marcher en forêt', 12, 75], ['Plier une serviette', 10, 92]];
machine = {
  titre: 'Facile pour toi, dur pour elle',
  explication: 'Six tâches. Bleu : l\'effort que ça te demande, à toi. Rouge : la difficulté pour une machine. Les deux escaliers vont en sens inverse. Hauteurs inventées, pour montrer l\'idée.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [0, 0, 84]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 't', nom: 'Tâche', min: 1, max: 6, pas: 1, valeur: 6 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; let s = socle(P, -114, -44, 228, 88) + couleur('jaune', boite(P, -108 + (r.t - 1) * 36, -38, 0, 35, 76, 1.5, 2)); T.forEach(([, a, b], i) => { const x = -90 + i * 36, on = i === r.t - 1, z = on ? 1.5 : 0; l.push({ x, y: -18, svg: couleur('bleu', cylindre(P, x, -18, z, 10, a * .85)) }, { x, y: 18, svg: couleur('rouge', cylindre(P, x, 18, z, 10, b * .85)) }); }); return s + range(P, l); },
  lecture(e, r) { const [n, a, b] = T[r.t - 1]; return '**' + n + '.** ' + (a > b ? 'Dur pour toi, facile pour une machine.' : 'Tu le fais sans y penser. **Pour un robot, c\'est l\'enfer.**'); }
};

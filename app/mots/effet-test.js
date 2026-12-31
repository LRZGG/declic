/* Relire ou se tester : l'oubli d'après. Mesures de Roediger et Karpicke, 2006, en % du texte rappelé. */
const D = [[0, 81, 75], [2, 54, 68], [7, 42, 56]], v = (j, k) => { let i = 0; while (i < 1 && j > D[i + 1][0]) i++; const a = D[i], b = D[i + 1]; return a[k] + (b[k] - a[k]) * (j - a[0]) / (b[0] - a[0]); };
machine = {
  titre: 'Relire perd à la longue',
  explication: 'Ce qu\'il reste d\'un texte. Rouge : relu deux fois. Bleu : lu une fois, puis récité de mémoire. Mesuré après 5 minutes, 2 jours et 7 jours par Roediger et Karpicke en 2006. Entre les trois, je trace une ligne droite.',
  cadrage: { points: [[-112, -44, -15], [112, -44, -15], [-112, 44, -15], [112, 44, -15], [-90, 0, 84]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'j', nom: 'Jours après', min: 0, max: 7, pas: 1, valeur: 7 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let j = 0; j <= 7; j++) { const x = -88 + j * 25; for (const [y, k, c] of [[-18, 1, 'rouge'], [18, 2, 'bleu']]) l.push({ x, y, svg: j <= r.j ? couleur(c, boite(P, x - 9, y - 10, 0, 18, 20, v(j, k) * .9, 1)) : boite(P, x - 9, y - 10, 0, 18, 20, .8, 1) }); } return socle(P, -112, -44, 224, 88) + range(P, l); },
  lecture(e, r) { const a = Math.round(v(r.j, 1)), b = Math.round(v(r.j, 2)); return (r.j ? 'Après ' + r.j + (r.j > 1 ? ' jours' : ' jour') : 'Tout de suite') + ' : **relire ' + a + ' %, se tester ' + b + ' %**. ' + (a > b ? 'Relire donne l\'impression de savoir.' : 'Se tester était plus dur, et ça reste mieux.'); }
};

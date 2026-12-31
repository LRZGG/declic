/* « Le chat dort car il est las » : chaque mot répartit son attention sur les autres. Poids inventés, normalisés pour de vrai. */
const M = ['le', 'chat', 'dort', 'car', 'il', 'est', 'las'], S = [[2, 3, 0, 0, 0, 0, 0], [1, 2, 2, 0, 1, 0, 1], [0, 3, 2, 1, 1, 0, 2], [0, 0, 2, 2, 0, 1, 1], [0, 4, 1, 0, 1, 1, 1], [0, 1, 0, 0, 3, 1, 2], [0, 2, 2, 0, 3, 1, 1]], pw = (i, r) => { const v = S[i].map(x => Math.exp(x * r.n / 50)), t = v.reduce((a, b) => a + b, 0); return v.map(x => x / t); };
machine = {
  titre: 'Qui regarde qui ?',
  explication: 'Une phrase de sept mots. En rouge, celui qui regarde. La hauteur dit combien il écoute chaque mot, et le total fait toujours 100 %. Choisis le 5, « il » : à qui pense-t-il ? Poids inventés pour l\'exemple.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [0, -20, 84]], azimut: 60, elevation: 32, hauteur: 300 },
  reglages: [{ id: 'q', nom: 'Le mot qui regarde', min: 1, max: 7, pas: 1, valeur: 5 }, { id: 'n', nom: 'Netteté', min: 0, max: 100, pas: 5, valeur: 50 }], boutons: [], etat: {},
  dessine(e, r, P) { const i = r.q - 1, p = pw(i, r), X = k => -90 + k * 30, l = []; let s = socle(P, -114, -44, 228, 88); p.forEach((v, k) => { if (v > .06) s += rayon(P, [X(i), 14, 1], [X(k), -10, 1]); l.push({ x: X(k), y: -20, svg: couleur('bleu', boite(P, X(k) - 10, -30, 0, 20, 20, Math.max(1, v * 88), 1)) }, { x: X(k), y: 22, svg: couleur(k === i ? 'rouge' : '', boite(P, X(k) - 13, 12, 0, 26, 18, 5, 2) + texte(P, X(k), 24.5, 5.2, M[k], 10)) }); }); return s + range(P, l); },
  lecture(e, r) { const i = r.q - 1, p = pw(i, r), m = p.indexOf(Math.max(...p)); return r.n === 0 ? 'Netteté à zéro : **« ' + M[i] + ' » écoute tout le monde pareil**. Il ne comprend rien.' : '« ' + M[i] + ' » écoute surtout **« ' + M[m] + ' », à ' + Math.round(p[m] * 100) + ' %**. ' + (i === 4 && m === 1 ? 'Il a trouvé de qui on parle.' : 'Les autres comptent un peu.'); }
};

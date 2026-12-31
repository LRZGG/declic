/* Des mots découpés en pièces. Le découpage est un exemple, chaque modèle a le sien. */
const M = [['chat', ['chat']], ['bonjour', ['bon', 'jour']], ['géographie', ['gé', 'ograph', 'ie']], ['anticonstitutionnellement', ['anti', 'constit', 'ution', 'nel', 'lement']], ['Gurgoglione', ['G', 'urg', 'og', 'li', 'one']]];
machine = {
  titre: 'Un mot, combien de pièces ?',
  explication: 'Un modèle ne lit pas des lettres, il lit des pièces numérotées. Un mot courant tient en une pièce, un mot rare en demande plusieurs. Découpage d\'exemple : chaque modèle a le sien.',
  cadrage: { points: [[-114, -34, -15], [114, -34, -15], [-114, 34, -15], [114, 34, -15], [0, -10, 30]], azimut: 60, elevation: 40, hauteur: 240 },
  reglages: [{ id: 'm', nom: 'Changer de mot', min: 1, max: 5, pas: 1, valeur: 3 }, { id: 'e', nom: 'Écarter les pièces', min: 0, max: 100, pas: 5, valeur: 60 }], boutons: [], etat: {},
  dessine(e, r, P) { const t = M[r.m - 1][1], w = t.map(x => Math.max(15, x.length * 7 + 5)), g = r.e * .1, W = w.reduce((a, b) => a + b, 0) + g * (t.length - 1); let x = -W / 2, s = socle(P, -114, -34, 228, 68); const T = ['bleu', 'jaune', 'rouge', 'bleu', 'jaune']; t.forEach((k, i) => { s += couleur(T[i], boite(P, x, -13, 0, w[i], 26, 14, 1.5) + texte(P, x + w[i] / 2, 4, 14.2, k, 10)); x += w[i] + g; }); return s; },
  lecture(e, r) { const [m, t] = M[r.m - 1]; return '« ' + m + ' » : ' + [...m].length + ' lettres, **' + t.length + (t.length > 1 ? ' tokens' : ' token') + '**. ' + (r.m === 5 ? 'Un nom rare part en miettes.' : t.length > 2 ? 'Pour lui, compter les lettres est difficile : il ne les voit pas.' : 'Un mot courant, presque une seule pièce.'); }
};

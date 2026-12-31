/* Les équipes devant, le logiciel derrière. Il prend leur forme. */
machine = {
  titre: 'Le logiciel copie les équipes',
  explication: 'Devant, en bleu, les équipes : douze personnes. Derrière, en rouge, le logiciel qu\'elles vont produire. Change le découpage. Puis fâche-les : la fissure passe pile entre deux équipes.',
  cadrage: { points: [[-114, -54, -15], [114, -54, -15], [-114, 54, -15], [114, 54, -15], [0, -30, 50]], azimut: 58, elevation: 34, hauteur: 280 },
  reglages: [{ id: 'n', nom: 'Nombre d\'équipes', min: 1, max: 4, pas: 1, valeur: 3 }], boutons: [{ id: 'f', nom: 'Elles se parlent, ou non' }], etat: { f: 0 },
  appuie(id, e) { e.f = 1 - e.f; },
  dessine(e, r, P) { const n = r.n, g = e.f ? 16 : 5, w = (204 - g * (n - 1)) / n, l = []; let s = socle(P, -114, -54, 228, 108); for (let k = 0; k < n; k++) { const x = -102 + k * (w + g); l.push({ x: x + w / 2, y: -26, svg: couleur('rouge', boite(P, x, -42, 0, w, 32, 36, 2)) }); const m = 12 / n; for (let i = 0; i < m; i++) { const q = x + (i + .5) * w / m; l.push({ x: q, y: 30, svg: couleur('bleu', cylindre(P, q, 30, 0, 5.5, 16)) }); } if (k && !e.f) l.push({ x: x - g / 2, y: -8, svg: couleur('jaune', boite(P, x - g - 4, -9, 14, g + 8, 5, 8, 1)) }); } return s + range(P, l); },
  lecture(e, r) { const n = r.n; return n === 1 ? '**Une équipe, un seul gros bloc.** Personne ne sait où le couper.' : '**' + n + ' équipes, ' + n + ' morceaux.** ' + (e.f ? 'Elles ne se parlent plus : ' + (n - 1) + (n > 2 ? ' trous' : ' trou') + ', exactement là où passaient les frontières.' : 'Les attaches jaunes sont les endroits où elles se mettent d\'accord.'); }
};

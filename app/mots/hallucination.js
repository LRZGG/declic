/* Quatre réponses possibles. La vraie est rarement la plus plausible quand le modèle n'a rien appris dessus. */
const p = r => { const s = r.s / 100, v = [.1 + 2.6 * s * s, .8, .62, .5], t = v.reduce((a, b) => a + b, 0); return v.map(x => x / t); };
machine = {
  titre: 'Il répond, qu\'il sache ou non',
  explication: 'Bleu : la vraie réponse. Rouge : des réponses fausses, mais qui sonnent bien. Le modèle dit la plus haute. Baisse ce qu\'il a appris : il ne se tait pas, il change juste de réponse. Autorise-le à dire « je ne sais pas ». Chiffres inventés.',
  cadrage: { points: [[-104, -44, -15], [104, -44, -15], [-104, 44, -15], [104, 44, -15], [0, -30, 86]], azimut: 60, elevation: 30, hauteur: 300 },
  reglages: [{ id: 's', nom: 'Ce qu\'il a appris là-dessus (%)', min: 0, max: 100, pas: 5, valeur: 30 }], boutons: [{ id: 'd', nom: 'Droit de dire « je ne sais pas »' }], etat: { d: 0 },
  appuie(id, e) { e.d = 1 - e.d; },
  dessine(e, r, P) { const v = p(r), m = Math.max(...v), h = .5 * 100; let s = socle(P, -104, -44, 208, 88); if (e.d) s += trait(P, [-98, -34, 0], [-98, -34, h], 'mid') + trait(P, [98, -34, 0], [98, -34, h], 'mid') + rayon(P, [-98, -34, h], [98, -34, h]); return s + range(P, v.map((x, i) => { const X = -69 + i * 46, dit = x === m && !(e.d && m < .5); return { x: X, y: 0, svg: (dit ? couleur('jaune', boite(P, X - 21, -21, 0, 42, 42, 3, 3)) : '') + couleur(i ? 'rouge' : 'bleu', cylindre(P, X, 0, dit ? 3 : 0, 13, x * 100)) }; })); },
  lecture(e, r) { const v = p(r), m = Math.max(...v), k = v.indexOf(m); return e.d && m < .5 ? 'Sa meilleure piste ne fait que ' + Math.round(m * 100) + ' %. **« Je ne sais pas. »** C\'est la bonne réponse.' : k === 0 ? '**Réponse juste**, sûre à ' + Math.round(m * 100) + ' %.' : '**Réponse fausse**, dite avec le même aplomb. Elle était juste la plus plausible, à ' + Math.round(m * 100) + ' %.'; }
};

/* Le signal suit l'écart entre ce qu'on reçoit et ce qu'on attendait. */
machine = {
  titre: 'Le signal de la surprise',
  explication: 'Bleu : ce que tu attends. Jaune : ce que tu reçois. Rouge : la dopamine, avec son niveau normal en pointillé. Donne une récompense, puis recommence plusieurs fois : le rouge se calme. Et là, ne donne rien.',
  cadrage: { points: [[-104, -42, -15], [104, -42, -15], [-104, 42, -15], [104, 42, -15], [70, 0, 92]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [], boutons: [{ id: 'd', nom: 'Donner' }, { id: 'n', nom: 'Ne rien donner' }, { id: 'z', nom: 'Oublier' }], etat: { a: 0, r: 1, e: 1, n: 1 },
  appuie(id, e) { if (id === 'z') { e.a = 0; e.r = 0; e.e = 0; e.n = 0; return; } if (e.n) e.a += .35 * e.e; e.r = id === 'd' ? 1 : 0; e.e = e.r - e.a; e.n++; },
  dessine(e, r, P) { const N = 44; let s = socle(P, -104, -42, 208, 84) + trait(P, [28, -30, 0], [28, -30, N], 'mid') + trait(P, [98, -30, 0], [98, -30, N], 'mid') + rayon(P, [28, -30, N], [98, -30, N]); return s + range(P, [{ x: -64, y: 0, svg: couleur('bleu', cylindre(P, -64, 0, 0, 17, 1 + e.a * 84)) }, { x: -8, y: 0, svg: couleur('jaune', cylindre(P, -8, 0, 0, 17, 1 + e.r * 84)) }, { x: 63, y: 4, svg: couleur('rouge', cylindre(P, 63, 4, 0, 17, Math.max(1, N + e.e * 42))) }]); },
  lecture(e) { if (!e.n) return 'Il n\'attend rien. **Signal normal.** Donne-lui quelque chose.'; const q = Math.round(e.e * 100); return 'Attendu à ' + Math.round(e.a * 100) + ' %, ' + (e.r ? 'reçu' : 'rien reçu') + '. Signal : **' + (q > 0 ? '+' : '') + nombre(q, 0) + '**. ' + (q > 60 ? 'Énorme surprise.' : q > 15 ? 'Encore une bonne surprise, moins forte.' : q >= -15 ? 'Prévu, donc presque rien. Essaie de ne rien donner.' : 'Déception : le signal passe sous la normale.'); }
};

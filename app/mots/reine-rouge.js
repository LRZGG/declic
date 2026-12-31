/* Le lièvre et le renard s'améliorent ensemble. Les vitesses montent, l'écart non. */
machine = {
  titre: 'Courir pour rester en place',
  explication: 'Bleu : la vitesse du lièvre. Rouge : celle du renard. Jaune : la part des lièvres attrapés. À chaque époque, chacun répond à l\'autre. Fais passer le temps, puis bloque le lièvre. Chiffres inventés.',
  cadrage: { points: [[-104, -42, -15], [104, -42, -15], [-104, 42, -15], [104, 42, -15], [0, 0, 100]], azimut: 58, elevation: 28, hauteur: 310 },
  reglages: [], boutons: [{ id: 't', nom: 'Une époque' }, { id: 'b', nom: 'Bloquer le lièvre' }, { id: 'z', nom: 'Départ' }], etat: { l: 30, r: 30, g: 0, b: 0 },
  appuie(id, e) { if (id === 'z') { e.l = 30; e.r = 30; e.g = 0; e.b = 0; } else if (id === 'b') e.b = 1 - e.b; else if (e.r < 92) { e.g++; if (!e.b) e.l += 6; e.r += 6; } },
  dessine(e, r, P) { return socle(P, -104, -42, 208, 84) + range(P, [[-62, e.l, e.b ? '' : 'bleu'], [0, e.r, 'rouge'], [62, pr(e), 'jaune']].map(([x, v, c]) => ({ x, y: 0, svg: couleur(c, cylindre(P, x, 0, 0, 18, Math.max(1, v))) }))); },
  lecture(e) { const p = pr(e); return 'Époque ' + e.g + '. Lièvre à ' + e.l + ', renard à ' + e.r + '. Attrapés : **' + p + ' %**. ' + (e.g === 0 ? 'Fais passer le temps.' : e.l === e.r ? 'Tout le monde court plus vite, **et rien n\'a changé**.' : 'Il n\'a pas ralenti. **Il a juste arrêté de progresser.**'); }
};
function pr(e) { return Math.min(98, 30 + Math.round((e.r - e.l) * 1.7)); }

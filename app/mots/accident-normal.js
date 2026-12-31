/* Huit étapes. Un choc passe de l'une à l'autre, amorti par le mou, amplifié par la complexité. */
const ch = r => { const L = [18]; for (let i = 1; i < 8; i++) L.push(Math.max(0, L[i - 1] * (1 + r.c / 20) - r.m * 1.6)); return L; };
machine = {
  titre: 'Une petite panne, huit étapes',
  explication: 'Une panne banale à gauche, toujours la même. Chaque colonne est l\'étape suivante, avec la gravité du problème quand il arrive. Bleu : on gère. Rouge : ça dépasse. Règle la complexité, puis donne du mou entre les étapes. Modèle inventé.',
  cadrage: { points: [[-114, -36, -15], [114, -36, -15], [-114, 36, -15], [114, 36, -15], [80, 0, 100]], azimut: 60, elevation: 28, hauteur: 290 },
  reglages: [{ id: 'c', nom: 'Complexité', min: 0, max: 10, pas: 1, valeur: 7 }, { id: 'm', nom: 'Mou entre les étapes', min: 0, max: 5, pas: 1, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { const L = ch(r); return socle(P, -114, -36, 228, 72) + range(P, L.map((v, i) => { const x = -91 + i * 26; return { x, y: 0, svg: couleur(v > 40 ? 'rouge' : 'bleu', cylindre(P, x, 0, 0, 9, Math.max(1, Math.min(102, v)))) }; })); },
  lecture(e, r) { const L = ch(r), i = L.findIndex(v => v > 40); return i > 0 ? 'La même petite panne dépasse tout le monde à l\'**étape ' + (i + 1) + '**. ' + (r.m === 0 ? 'Personne n\'a fait de faute. Il n\'y avait pas le temps de s\'arrêter.' : 'Un peu de mou, mais pas assez.') : L[7] < 1 ? '**La panne s\'éteint toute seule.** Le lendemain, personne ne s\'en souvient.' : '**Ça tient.** Le problème voyage, sans jamais dépasser personne.'; }
};

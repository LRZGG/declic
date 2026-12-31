/* Une horloge que tout le monde regarde. Dérègle-la : tout le monde se trompe. */
machine = {
  titre: 'L\'horloge de la gare',
  explication: 'Au centre, le seul exemplaire. Autour, huit programmes qui le lisent. Dérègle-le d\'une minute, ou donne à chacun sa copie, et regarde qui se trompe.',
  cadrage: { points: [[-108, -66, -15], [108, -66, -15], [-108, 66, -15], [108, 66, -15], [0, 0, 62]], azimut: 55, elevation: 38, hauteur: 310 },
  reglages: [], boutons: [{ id: 'd', nom: 'Dérégler, ou réparer' }, { id: 'c', nom: 'Partagée, ou copiée' }], etat: { d: 0, c: 0 },
  appuie(id, e) { e[id] = 1 - e[id]; },
  dessine(e, r, P) { const l = []; let s = socle(P, -108, -66, 216, 132); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .39, x = 82 * Math.cos(a), y = 48 * Math.sin(a), f = e.d && (!e.c || i === 1); if (!e.c) s += trait(P, [0, 0, 0], [x, y, 0], 'mid'); l.push({ x, y, svg: couleur(f ? 'rouge' : 'bleu', cylindre(P, x, y, 0, 9, 14)) + (e.c ? couleur('jaune', cylindre(P, x, y, 14, 5, 8)) : '') }); } if (!e.c) l.push({ x: 0, y: 0, svg: couleur(e.d ? 'rouge' : 'jaune', cylindre(P, 0, 0, 0, 17, 48)) }); return s + range(P, l); },
  lecture(e) { return e.c ? (e.d ? '**1 seul se trompe.** Mais avec huit horloges, laquelle croire ?' : 'Huit copies. **Huit horloges à mettre à l\'heure.**') : e.d ? '**8 sur 8 se trompent**, sans savoir pourquoi. C\'est le danger d\'une chose partagée.' : 'Une seule horloge, **tout le monde d\'accord**. Pratique.'; }
};

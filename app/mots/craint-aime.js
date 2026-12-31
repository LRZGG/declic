/* Trois façons de tenir : l'affection, la crainte, et la haine quand on dépasse. */
const c = (e, r) => { const h = Math.max(0, r.p - 60) * 2.2, k = e.c ? .35 : 1; return { h, f: Math.max(0, Math.min(100, r.a * .6 * k + r.p * .75 - h)) }; };
machine = {
  titre: 'La fin de la phrase',
  explication: 'Règle combien on t\'aime, et combien on te craint. Bleu : la loyauté qui en résulte. Rouge : la haine, qui arrive quand la crainte dépasse les bornes. Fais venir une crise : l\'affection fond plus vite que la crainte. Et pousse la crainte à fond. Modèle inventé.',
  cadrage: { points: [[-104, -42, -15], [104, -42, -15], [-104, 42, -15], [104, 42, -15], [30, 0, 100]], azimut: 60, elevation: 28, hauteur: 300 },
  reglages: [{ id: 'a', nom: 'On t\'aime', min: 0, max: 100, pas: 5, valeur: 70 }, { id: 'p', nom: 'On te craint', min: 0, max: 100, pas: 5, valeur: 10 }], boutons: [{ id: 'c', nom: 'Une crise arrive, ou passe' }], etat: { c: 0 },
  appuie(id, e) { e.c = 1 - e.c; },
  dessine(e, r, P) { const o = c(e, r); return socle(P, -104, -42, 208, 84) + range(P, [{ x: -48, y: 0, svg: couleur('bleu', cylindre(P, -48, 0, 0, 24, Math.max(1, o.f))) }, { x: 48, y: 0, svg: couleur('rouge', cylindre(P, 48, 0, 0, 24, Math.max(1, o.h))) }]) + (e.c ? couleur('jaune', boite(P, -96, 30, 0, 192, 6, 5, 1)) : ''); },
  lecture(e, r) { const o = c(e, r), f = Math.round(o.f); return (e.c ? 'En pleine crise' : 'Par temps calme') + ', loyauté : **' + f + '**. ' + (o.h > 30 ? '**On te hait.** Tout le monde attend que tu tournes le dos. Machiavel t\'avait prévenu.' : e.c && r.a > r.p + 20 ? 'Ils t\'aimaient. Ils ont surtout filé.' : r.p >= 40 && r.p <= 60 ? 'Ferme, prévisible, pas humiliant. Ça tient, même quand ça secoue.' : f < 30 ? 'Ni aimé ni craint. On te demande ton nom.' : 'Ça marche, tant que rien n\'arrive.'); }
};

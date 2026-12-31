/* Quatre places sur l'établi de la tête. Au-delà, tout s'écroule. */
machine = {
  titre: 'Quatre places, et tout tombe',
  explication: 'Bleu : les choses à tenir en tête. Jaune : ce que tu as écrit sur un papier. On tient environ quatre éléments nouveaux à la fois. Dépasse, puis pose-en sur le papier. Seuil simplifié.',
  cadrage: { points: [[-108, -52, -15], [108, -52, -15], [-108, 52, -15], [108, 52, -15], [-40, 0, 80]], azimut: 56, elevation: 34, hauteur: 300 },
  reglages: [{ id: 'n', nom: 'Choses à gérer', min: 1, max: 8, pas: 1, valeur: 6 }, { id: 'p', nom: 'Notées sur papier', min: 0, max: 8, pas: 1, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { const p = Math.min(r.p, r.n), t = r.n - p, ko = t > 4; let s = socle(P, -108, -52, 216, 104) + boite(P, 44, -36, 0, 48, 72, 2, 1); if (!ko) for (let i = 0; i < t; i++) s += couleur('bleu', boite(P, -62, -16, i * 17, 32, 32, 16, 2)); else { const c = [[-86, -30], [-52, -34], [-20, -16], [-78, 8], [-40, 6], [-8, 26], [-60, 32], [14, -28]]; s += range(P, c.slice(0, t).map(([x, y]) => ({ x, y, svg: couleur('rouge', boite(P, x - 12, y - 10, 0, 24, 20, 10, 2)) }))); } return s + range(P, Array.from({ length: p }, (_, i) => { const x = 56 + (i % 2) * 22, y = -27 + Math.floor(i / 2) * 18; return { x, y, svg: couleur('jaune', boite(P, x - 8, y - 6, 2, 16, 12, 4, 1)) }; })); },
  lecture(e, r) { const p = Math.min(r.p, r.n), t = r.n - p; return t > 4 ? t + ' choses en tête : **tout tombe**, pas seulement la cinquième. Note-en ' + (t - 4) + '.' : '**' + t + (t > 1 ? ' choses' : ' chose') + ' en tête**' + (p ? ', ' + p + ' sur le papier' : '') + '. ' + (t === 4 ? 'C\'est plein, mais ça tient.' : 'Il reste de la place pour réfléchir.'); }
};

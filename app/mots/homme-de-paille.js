/* La vraie idée est solide. Sa caricature tombe au premier coup. */
const V = ['« On pourrait tester avant de livrer. »', '« Tu veux tout tester, à chaque fois ? »', '« Donc on ne livrera plus jamais rien. »', '« En fait, tu détestes ce projet. »'];
machine = {
  titre: 'Il a gagné contre un mannequin',
  explication: 'En bleu, ta vraie idée. En jaune, ce que l\'autre prétend que tu as dit. Déforme-la de plus en plus, puis envoie le coup : le mannequin tombe, tout le monde applaudit, et ton idée n\'a pas bougé.',
  cadrage: { points: [[-108, -46, -15], [108, -46, -15], [-108, 46, -15], [108, 46, -15], [0, 0, 78]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'd', nom: 'Déformation', min: 0, max: 3, pas: 1, valeur: 2 }], boutons: [{ id: 'c', nom: 'Envoyer le coup' }], etat: { c: 0 },
  appuie(id, e) { e.c = 1 - e.c; },
  dessine(e, r, P) { const d = r.d, L = 30 - d * 7, ko = e.c && d > 0; let s = socle(P, -108, -46, 216, 92); s += range(P, [{ x: -58, y: -10, svg: couleur('bleu', boite(P, -78, -30, 0, 40, 40, 52, 3)) }]); s += ko ? couleur('jaune', boite(P, 26, -L / 2, 0, 62, L, L, 4)) : couleur('jaune', boite(P, 40 - L / 2, -L / 2, 0, L, L, 56, 3)) + trait(P, [40 - L / 2 - 14, 0, 40], [40 + L / 2 + 14, 0, 40]); return s + couleur('rouge', cylindre(P, e.c ? (d ? 6 : 14) : -14, 24, 0, 11, 22)); },
  lecture(e, r) { return V[r.d] + ' ' + (r.d === 0 ? (e.c ? '**C\'est ta vraie idée : elle encaisse le coup.** Il faut répondre pour de bon.' : 'Pas de déformation : c\'est ce que tu as dit.') : e.c ? '**Démolie !** Sauf que tu n\'as jamais dit ça.' : 'De plus en plus maigre, de plus en plus facile à renverser.'); }
};

/* Un iceberg. Plus on se connaît, moins on a besoin de dire. */
const S = [['« Il fait 14 degrés et j\'ai froid. Peux-tu te lever et fermer la fenêtre du salon, s\'il te plaît ? »', 20], ['« Tu peux fermer la fenêtre ? J\'ai froid. »', 8], ['« Il fait froid, non ? »', 4], ['« Brr. »', 1], ['Un regard vers la fenêtre.', 0]];
machine = {
  titre: 'Les mots sont la pointe',
  explication: 'La plaque bleue est la surface de l\'eau. Au-dessus, en rouge, ce qu\'on dit. En dessous, en jaune, ce que l\'autre doit deviner. Fais connaissance : le message reste le même, et les mots disparaissent.',
  cadrage: { points: [[-84, -60, -15], [84, -60, -15], [-84, 60, -15], [84, 60, -15], [0, 0, 112]], azimut: 52, elevation: 26, hauteur: 310 },
  reglages: [{ id: 'c', nom: 'À quel point on se connaît', min: 0, max: 4, pas: 1, valeur: 2 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = S[r.c][1], h = 4 + n * 2.6, b = 50, t = (1 - n / 24), R = 16 + t * 26; let s = socle(P, -84, -60, 168, 120); s += couleur('jaune', cylindre(P, 0, 0, 0, R * .6, b * .4) + cylindre(P, 0, 0, b * .4, R, b * .6)); const e1 = [[-80, -56], [80, -56], [80, 56], [-80, 56]].map(q => [...q, b]); s += trait(P, e1[0], e1[1]) + trait(P, e1[1], e1[2]) + trait(P, e1[2], e1[3]) + trait(P, e1[3], e1[0]); for (const q of e1) s += trait(P, [q[0], q[1], 0], q, 'mid'); for (const y of [-36, 36]) s += couleur('bleu', tige(P, [-78, y, b], [78, y, b])); return s + (n ? couleur('rouge', cylindre(P, 0, 0, b, Math.max(7, R * .55 + n * .5), h)) : ''); },
  lecture(e, r) { const [t, n] = S[r.c]; return t + ' **' + (n ? n + (n > 1 ? ' mots' : ' mot') : 'Aucun mot') + '**, et le même message. ' + (r.c === 0 ? 'C\'est comme ça qu\'il faut parler à une IA qui ne sait rien de toi.' : r.c === 4 ? 'Avec un inconnu, ou une IA, ça ne marche pas.' : ''); }
};

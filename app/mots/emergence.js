/* Le Jeu de la vie : deux règles par case, et un planeur que personne n'a dessiné. */
const W = 12, H = 8, G = ['1,0', '2,1', '0,2', '1,2', '2,2'], pas1 = c => { const n = {}; for (const k of c) { const [x, y] = k.split(',').map(Number); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (a || b) { const q = (x + a + W) % W + ',' + (y + b + H) % H; n[q] = (n[q] || 0) + 1; } } return Object.keys(n).filter(k => n[k] === 3 || n[k] === 2 && c.includes(k)); };
machine = {
  titre: 'Personne ne pilote',
  explication: 'Chaque case ne regarde que ses huit voisines : elle naît avec 3, survit avec 2 ou 3, meurt sinon. Avance de quatre temps, plusieurs fois : une forme traverse le plateau. Aucune règle ne parle de se déplacer.',
  cadrage: { points: [[-112, -78, -15], [112, -78, -15], [-112, 78, -15], [112, 78, -15], [0, -40, 16]], azimut: 54, elevation: 46, hauteur: 310 },
  reglages: [], boutons: [{ id: 'u', nom: 'Un temps' }, { id: 'q', nom: 'Quatre' }, { id: 'h', nom: 'Au hasard' }], etat: { c: G, n: 0, h: 0 },
  appuie(id, e) { if (id === 'h') { e.c = []; for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (Math.random() < .3) e.c.push(x + ',' + y); e.n = 0; e.h = 1; return; } for (let k = 0; k < (id === 'u' ? 1 : 4); k++) { e.c = pas1(e.c); e.n++; } },
  dessine(e, r, P) { const X = i => -99 + i * 18, Y = j => -63 + j * 18; let s = socle(P, -112, -78, 224, 156); for (let i = 0; i <= W; i++) s += trait(P, [X(i) - 9, -72, .2], [X(i) - 9, 72, .2], 'lo'); for (let j = 0; j <= H; j++) s += trait(P, [-108, Y(j) - 9, .2], [108, Y(j) - 9, .2], 'lo'); return s + range(P, e.c.map(k => { const [i, j] = k.split(',').map(Number); return { x: X(i), y: Y(j), svg: couleur('bleu', boite(P, X(i) - 7.5, Y(j) - 7.5, 0, 15, 15, 9, 1)) }; })); },
  lecture(e) { return 'Temps ' + e.n + ', **' + e.c.length + ' cases vivantes**. ' + (e.h ? (e.c.length ? 'Des formes stables et des clignotants apparaissent tout seuls.' : 'Tout s\'est éteint. Relance au hasard.') : e.n >= 4 && e.n % 4 === 0 ? 'La même forme, décalée d\'une case en diagonale.' : 'On l\'appelle le planeur.'); }
};

/* Une vraie petite fonction de hachage (FNV-1a, 32 bits) : une lettre change, tout change. */
const T = ['Bonjour Lorenzo', 'Bonjour Lorenza', 'bonjour Lorenzo', 'Bonjour Lorenzo.', 'B'], h = s => { let v = 0x811c9dc5; for (let k = 0; k < 2; k++) for (const c of s) { v ^= c.codePointAt(0); v = Math.imul(v, 0x01000193) >>> 0; } v ^= v >>> 15; v = Math.imul(v, 0x85ebca6b) >>> 0; return (v ^ v >>> 13) >>> 0; };
machine = {
  titre: 'Une lettre change, tout change',
  explication: 'L\'empreinte d\'un texte : 32 cases, allumées ou non. En rouge, celles qui ont changé par rapport au premier texte. Les textes 2, 3 et 4 en diffèrent d\'un seul caractère. L\'empreinte est calculée pour de vrai, avec une version jouet.',
  cadrage: { points: [[-100, -56, -15], [100, -56, -15], [-100, 56, -15], [100, 56, -15], [0, -40, 24]], azimut: 56, elevation: 42, hauteur: 290 },
  reglages: [{ id: 't', nom: 'Changer de texte', min: 1, max: 5, pas: 1, valeur: 1 }], boutons: [], etat: {},
  dessine(e, r, P) { const a = h(T[0]), b = h(T[r.t - 1]), l = []; for (let i = 0; i < 32; i++) { const x = -80 + (i % 8) * 23, y = -36 + Math.floor(i / 8) * 24, u = b >>> i & 1, d = u !== (a >>> i & 1), c = boite(P, x - 9, y - 9, 0, 18, 18, u ? 16 : 3, 1.5); l.push({ x, y, svg: couleur(d ? 'rouge' : u ? 'bleu' : '', c) }); } return socle(P, -100, -56, 200, 112) + range(P, l); },
  lecture(e, r) { const a = h(T[0]), b = h(T[r.t - 1]); let n = 0; for (let i = 0; i < 32; i++) n += (a ^ b) >>> i & 1; return '« ' + T[r.t - 1] + ' » donne **' + b.toString(16).padStart(8, '0') + '**. ' + (r.t === 1 ? 'Toujours la même, à chaque fois.' : n + ' cases sur 32 ont changé' + (r.t === 5 ? ', et l\'empreinte fait la même taille pour une seule lettre.' : '.')); }
};

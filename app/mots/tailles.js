/* La taille d'une signature, en octets, à l'échelle. */
const S = [['Ed25519', 64, 'courbe elliptique, cassable par un ordinateur quantique'], ['FN-DSA-512', 666, 'réseaux euclidiens, norme encore en brouillon'], ['ML-DSA-65', 3309, 'réseaux euclidiens, le choix courant'], ['SLH-DSA-128s', 7856, 'fonctions de hachage, le plan B']];
const mille = v => String(v).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0');
machine = {
  titre: 'Le prix de la sécurité, en octets',
  explication: 'Chaque tour est la taille d\'une seule signature, à la même échelle. Un site web en envoie plusieurs à chaque connexion : c\'est pour ça que les signatures avancent moins vite que le chiffrement.',
  cadrage: { points: [[-110, -40, -15], [110, -40, -15], [-110, 40, -15], [110, 40, -15], [74, 0, 104]], azimut: 60, elevation: 27, hauteur: 290 },
  reglages: [{ id: 'i', nom: 'Choisir une signature', min: 0, max: 3, pas: 1, valeur: 2 }], boutons: [], etat: {},
  dessine(etat, r, P) { return socle(P, -110, -40, 220, 80) + S.map((s, i) => { const b = boite(P, -92 + i * 50, -17, 0, 34, 34, Math.max(.8, s[1] / 7856 * 100), 2); return i === r.i ? couleur(i ? 'bleu' : 'rouge', b) : b; }).join(''); },
  lecture(etat, r) { const s = S[r.i]; return '**' + s[0] + ' : ' + mille(s[1]) + ' octets**' + (r.i ? ', soit ' + Math.round(s[1] / 64) + ' fois Ed25519' : '') + '. Base : ' + s[2] + '.'; }
};

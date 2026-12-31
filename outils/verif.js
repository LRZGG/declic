// node outils/verif.js : vérifie les fiches, les liens, les icônes et chaque maquette. Rien à installer.
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process'), crypto = require('crypto');
const APP = path.join(__dirname, '..', 'app'), lis = f => fs.readFileSync(path.join(APP, f), 'utf8'), pb = [], dit = (o, t) => pb.push(o + ' : ' + t);
/* 1. la syntaxe */
const html = lis('index.html'), scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]).filter(f => !/^https?:/.test(f));
for (const f of scripts) { if (!fs.existsSync(path.join(APP, f))) dit(f, 'chargé dans index.html mais absent'); else try { new vm.Script(lis(f), { filename: f }); } catch (e) { dit(f, e.message); } }
[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m, i) => { try { new vm.Script(m[1]); } catch (e) { dit('index.html, script ' + (i + 1), e.message); } });
try { execFileSync('node', ['--check', '--input-type=module'], { input: lis('cristal.js'), stdio: ['pipe', 'pipe', 'pipe'] }); } catch (e) { dit('cristal.js', String(e.stderr).slice(0, 300)); }
/* 2. les fiches */
const w = { addEventListener() {}, matchMedia: () => ({ matches: false }) }; w.window = w; const c = vm.createContext(w);
for (const f of scripts.filter(f => !['usine.js', 'machines.js', 'iso-kit.js', 'atelier.js', 'exemple.js'].includes(f))) try { vm.runInContext(lis(f), c, { filename: f }); } catch (e) { dit(f, 'ne se charge pas : ' + e.message); }
const M = w.MOTS || [], P = w.POINTS || [], ids = new Set([...M, ...P].map(x => x.id)), arbre = lis('arbre.js'), vus = new Set();
/* mots de la base, connus de l'appli mais pas des fichiers */
const BASE = new Set(['mot_contrefactuel']);
for (const m of M) {
  if (vus.has(m.id)) dit(m.id, 'identifiant en double'); vus.add(m.id);
  for (const k of ['fr', 'sens', 'image', 'dire', 'hist', 'q', 'pq']) if (!m[k]) dit(m.id, 'champ manquant : ' + k);
  if (m.cartes?.length !== 2) dit(m.id, 'il faut deux cartes'); if (m.choix?.length !== 3) dit(m.id, 'il faut trois choix'); if (m.ou?.length !== 3) dit(m.id, 'il faut trois domaines d\'usage');
  for (const l of m.lien || []) if (!ids.has(l) && !BASE.has(l)) dit(m.id, 'lien vers un mot inconnu : ' + l);
  if (!w.ARBRE?.DOM?.[m.cat || 'penser']) dit(m.id, 'domaine inconnu : ' + m.cat);
  if (!m.viz) dit(m.id, 'pas de maquette'); else if (!fs.existsSync(path.join(APP, 'mots', m.viz + '.js'))) dit(m.id, 'maquette absente : mots/' + m.viz + '.js');
  if (m.ic && !arbre.includes(m.ic + ': {') && !arbre.includes("'" + m.ic + "': {")) dit(m.id, 'icône absente : ' + m.ic);
  if (/[\u2013\u2014]/.test(JSON.stringify(m))) dit(m.id, 'tiret long');
}
/* 3. les maquettes, dans tous les sens */
let nb = 0;
for (const f of fs.readdirSync(path.join(APP, 'mots')).filter(f => f.endsWith('.js'))) { nb++; try { essaie(lis('mots/' + f)); } catch (e) { dit('mots/' + f, e.message); } }
function essaie(code) {
  const ok = a => a.flat(9).forEach(x => { if (typeof x === 'number' && !Number.isFinite(x)) throw Error('nombre invalide'); }), g = (...a) => (ok(a.slice(1)), '<g/>');
  const lib = { k: { iso: ([x, y, z]) => (ok([x, y, z]), [x - y, (x + y) / 2 - z]) }, couleur: (c, s) => { if (!['bleu', 'rouge', 'jaune', ''].includes(c)) throw Error('couleur inconnue : ' + c); return s; }, range: (P, l) => l.filter(Boolean).map(q => (ok([q.x, q.y]), q.svg)).join(''), nombre: (v, n) => Number(v).toFixed(n == null ? 1 : n).replace('.', ',') };
  for (const k of ['socle', 'boite', 'cylindre', 'bille', 'tige', 'trait', 'rayon', 'courbe', 'plaque', 'texte', 'reglette']) lib[k] = g;
  const m = Function(...Object.keys(lib), 'let machine;{' + code + '\n}return machine')(...Object.values(lib));
  for (const k of ['titre', 'explication', 'cadrage', 'dessine', 'lecture']) if (!m?.[k]) throw Error('champ manquant : ' + k);
  const R = m.reglages || [], B = m.boutons || []; if (R.length > 4 || B.length > 3) throw Error('trop de commandes');
  const vu = (e, r) => { for (const s of [m.dessine(e, r, { scale: 1 }), String(m.lecture(e, r))]) if (/NaN|Infinity|undefined/.test(s)) throw Error('valeur cassée avec ' + JSON.stringify(r)); };
  let L = [{}]; for (const q of R) L = L.flatMap(r => [q.min, q.valeur, q.max].map(v => ({ ...r, [q.id]: v })));
  for (const r of L.slice(0, 120)) { let e = JSON.parse(JSON.stringify(m.etat || {})); vu(e, r); for (let i = 0; i < (B.length ? 12 : 1); i++) { if (B.length) m.appuie(B[i % B.length].id, e, r); let n = 0; while (m.pas && n < 900 && m.pas(.05, e, r)) n++; if (n >= 900) throw Error('l\'animation ne s\'arrête jamais'); vu(e, r); } }
}
/* 4. ce qui a changé depuis le départ */
const dep = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'depart.json'), 'utf8')).fichiers, ici = {}, va = d => { for (const f of fs.readdirSync(path.join(APP, d), { withFileTypes: true })) { const p = path.posix.join(d, f.name); if (f.isDirectory()) va(p); else ici[p] = crypto.createHash('sha256').update(fs.readFileSync(path.join(APP, p))).digest('hex'); } }; va('');
const chg = Object.keys(ici).filter(f => dep[f] && dep[f] !== ici[f]), plus = Object.keys(ici).filter(f => !dep[f]), moins = Object.keys(dep).filter(f => !ici[f]);
console.log(`${M.length} mots, ${P.length} leçons, ${nb} maquettes.`); console.log('Depuis le départ :', chg.length, 'modifiés,', plus.length, 'ajoutés,', moins.length, 'supprimés.'); for (const f of [...chg, ...plus.map(f => '+ ' + f), ...moins.map(f => '- ' + f)]) console.log('  ', f);
if (pb.length) { console.log('\n' + pb.length + ' problème(s) :'); pb.forEach(p => console.log(' -', p)); process.exit(1); } console.log('Tout est bon.');

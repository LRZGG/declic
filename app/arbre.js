/* L'arbre de compétences dessiné comme un schéma de câblage.
   PLAN vient d'un calcul (placement et routage) : chaque fil a sa piste, trois croisements en tout. */
window.ARBRE = (() => {
/* Pictos des notions, case de 40. s : trait, t : trait fin, d : pointillé fin, f : plein. */
const o = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, q = (x, y, w, h = w, r = 1.5) => `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}v${-(h - 2 * r)}q0 ${-r} ${r} ${-r}z`;
const tuiles = (x, y, n, w, p, sauf = []) => { let r = ''; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (!sauf.includes(j * n + i)) r += q(x + i * p, y + j * p, w); return r; };
const GL = {
  nash: { s: 'M6 33V24Q6 17 13 17H27Q34 17 34 10V6M6 6V10Q6 17 13 17M27 17Q34 17 34 24V33', f: o(20,17,3) },
  'point-focal': { s: o(20,16,11)+'M20 9V16L26 19M20 27V34M14 34H26', f: o(20,16,1.5) },
  'chasse-cerf': { s: 'M18 19 10 16 6 7M22 19 30 16 34 7M12 16 14 6M28 16 26 6M13 20 20 18 27 20 23 33H17Z', f: o(20,30,1.6) },
  ultimatum: { s: 'M4 23H18L15 30H7ZM22 23H36L33 30H25ZM20 6V34', t: o(11,17,3)+o(29,17,3)+o(29,10,3) },
  'donnant-donnant': { s: o(9,12,4)+o(20,12,4)+o(20,28,4)+o(31,28,4), d: 'M9 17 20 23M20 17 31 23' },
  procedural: { t: q(5, 6, 30, 28), s: 'M6 28 14 17 20 23 27 12 34 22', f: o(13, 12, 2) },
  'power-creep': { t: 'M5 33H35', s: 'M8 30V25H14V30M17 30V20H23V30M26 30V14H32V30M7 17 30 5M23 4 30 5 28 11' },
  robinets: { s: 'M5 8H20V15M6 20V32H34V20M14 5H26', t: 'M9 26H31M20 18V23' },
  rollback: { s: 'M5 18 15 9V15H25A9 9 0 0 1 25 33H15M5 18 15 26V21H25', d: 'M15 5H33' },
  'jeu-emergent': { s: q(5, 15, 9) + q(16, 15, 9) + q(27, 15, 9), t: 'M4 30Q8 26 12 30T20 30T28 30T36 30M10 10H30' },
  'game-feel': { s: q(10, 18, 20, 10, 4) + 'M20 6V13M10 9 14 14M30 9 26 14', t: 'M6 32H34' },
  'coyote-time': { s: 'M4 23H16V34M28 34V23H36', d: 'M9 18H20Q27 3 35 17', f: o(20, 18, 3) },
  hitbox: { d: q(6, 6, 28, 28), s: 'M10 30 27 10 30 10 30 14 13 32M9 22 18 30' },
  'i-frames': { t: q(4, 10, 8, 20) + q(28, 10, 8, 20), s: 'M20 7 26 10V20Q26 26 20 31Q14 26 14 20V10Z' },
  'elo-mmr': { t: 'M6 8V33H35', s: 'M10 28 16 21 22 25 32 10M24 10H32V18', f: o(16, 21, 2) },
  serie: { s: q(6, 9, 28, 24) + 'M6 16H34M13 6V12M27 6V12M10 24L13 27 18 21M21 24L24 27 30 20' },
  zeigarnik: { s: 'M34 20A14 14 0 1 1 20 6', d: 'M20 6A14 14 0 0 1 34 20', f: o(20, 20, 3) },
  surjustification: { s: o(20, 15, 9) + 'M14 22 10 34 20 29 30 34 26 22', f: o(20, 15, 3) },
  'dark-pattern': { s: q(5, 6, 30, 28) + 'M10 18H30M12 12H21', f: q(10, 23, 16, 6), d: 'M29 24V28' },
  'pity-timer': { t: 'M6 32H34M30 6V32', s: 'M6 26H13V20H21V14H30', f: o(30, 14, 4) },
  'core-loop': { s: 'M31 13A13 13 0 1 0 33 23M23 13H31V5', f: o(20, 20, 4) },
  metajeu: { t: q(6, 8, 17, 24), s: q(17, 11, 16, 22), f: 'M25 15 30 22 25 29 20 22Z' },
  grind: { s: 'M5 30H35M8 25V16M14 25V16M20 25V16M26 25V16M5 23 30 17', t: 'M8 9H32' },
  difficulte: { s: 'M5 31H13V24H21V18H28V8H35', d: 'M6 25 28 5' },
  equilibrage: { s: 'M5 13H35M20 7V33M12 33H28', t: 'M10 13 4 25H16ZM30 13 24 25H36Z' },
  vecteur: { t: 'M7 6V33H34', s: 'M7 33 29 11M18.5 11H29V21.5' },
  moyenne: { s: 'M9 33V22M16.5 33V9M24 33V26M31 33V13', d: 'M5 18H35' },
  distance: { t: 'M8 31H32V9M27 31V26H32', s: 'M8 31 32 9', f: o(8, 31, 2.6) + o(32, 9, 2.6) },
  variance: { t: 'M20 5V35', s: 'M20 10H29M20 17H10M20 24H33M20 31H15', f: o(29, 10, 2.3) + o(10, 17, 2.3) + o(33, 24, 2.3) + o(14, 31, 2.3) },
  projection: { t: 'M5 33H35', d: 'M29 9V31', s: 'M9 28 29 8M9 33H29', f: o(29, 8, 2.4) },
  modele: { s: q(11, 11, 18, 18, 3) + 'M4 20H11M29 20H36M32.5 16.5 36 20 32.5 23.5', f: o(20, 20, 3) },
  pente: { s: 'M6 7Q17 32 28 32Q32 32 35 30', t: 'M7.5 13.3 21 32', f: o(14, 22.3, 2.6) },
  descente: { s: 'M5 7Q20 55 35 7', f: o(12.4, 13.5, 1.6) + o(14.7, 20, 2) + o(20, 27, 3.2) },
  autosupervise: { s: q(7, 7, 12) + q(21, 7, 12) + q(7, 21, 12), d: q(21, 21, 12) , f: o(27, 27, 2) },
  'moyenne-mobile': { t: 'M5 28 10 13 15 30 20 13 25 27 30 9 35 20', s: 'M5 27C14 25 23 22 35 14' },
  embedding: { s: 'M8 7V33L23 26V14z', f: o(31, 12, 2.3) + o(31, 20, 2.3) + o(31, 28, 2.3) },
  patchs: { s: tuiles(6.5, 6.5, 3, 7.5, 9.8) },
  edp: { s: 'M6 8V32L15 25.500V14.500zM34 8V32L25 25.500V14.500z', f: o(20, 20, 2.4) },
  sonde: { s: 'M8 33 32 7', f: o(10, 13, 2.3) + o(18, 9, 2.3) + o(12, 21, 2.3), t: o(29, 18, 2.3) + o(22, 30, 2.3) + o(31, 28, 2.3) },
  'pourquoi-pas-pixels': { s: o(20, 20, 14.5) + 'M9.7 30.3 30.3 9.7', f: q(13, 12.5, 6, 6, .5) + q(21.5, 21, 6, 6, .5) },
  'trois-blocs': { s: q(5.5, 7, 12, 10) + q(22.5, 7, 12, 10) + q(14, 25, 12, 10) + 'M11.5 17V21H28.5V17M20 21V25' },
  masquage: { s: tuiles(6.5, 6.5, 3, 7.5, 9.8, [4, 5, 7, 8]), f: q(16.3, 16.3, 17.3) },
  'sortie-masquee': { s: 'M5 9V31L16 25V15z' + q(21, 12.5, 6.5) + q(29.5, 21, 6.5) + q(21, 21, 6.5), f: q(29.5, 12.5, 6.5) },
  'jepa-llm': { s: 'M5 12H16M5 18H13M5 24H16M5 30H11' + o(29, 21, 6.5), t: 'M20.5 7V33', f: o(29, 21, 2.2) },
  effondrement: { s: 'M6 6 13.5 13.500M13.5 8V13.500H8M34 6 26.5 13.500M26.5 8V13.500H32M6 34 13.5 26.500M13.5 32V26.500H8M34 34 26.5 26.500M26.5 32V26.500H32', f: o(20, 20, 3) },
  'ema-stop': { t: 'M5 12H35M5 28H35', d: 'M27 15 15 25', s: o(13, 28, 3.6), f: o(29, 12, 3.6) },
  gaussienne: { s: 'M4 32C14 32 14 8 20 8S26 32 36 32', d: 'M20 12V32' },
  isotrope: { t: o(20, 20, 14.5), f: o(20, 20, 2) + [0, 1, 2, 3, 4, 5].map(i => o(+(20 + 8.5 * Math.cos(i * Math.PI / 3)).toFixed(1), +(20 + 8.5 * Math.sin(i * Math.PI / 3)).toFixed(1), 2)).join('') },
  sigreg: { s: o(20, 12.5, 8) + 'M6 35C15 35 16 25.5 20 25.500S25 35 34 35', d: 'M12 14V33M28 14V33' },
  vjepa: { s: q(5, 9, 30, 22, 3), f: 'M17 15.200V24.800L25 20z' },
  energie: { s: 'M8.5 30A14.5 14.5 0 1 1 31.5 30M20 21 27.5 13.5', f: o(20, 21, 2.8), t: 'M9 21H11.500M28.5 21H31M20 10V12.5' },
  actions: { s: q(9, 28, 22, 6, 2) + 'M20 28V15M9 7 5 11 9 15M31 7 35 11 31 15', f: o(20, 11, 4.2) },
  cem: { s: o(20, 20, 6.5), t: o(20, 20, 14.5), f: o(20, 20, 1.8) + o(17.5, 16.7, 1.5) + o(23.5, 21.5, 1.5) + o(10.5, 13.5, 1.5) + o(29, 28, 1.5) + o(30, 12, 1.5) },
  mpc: { s: 'M7 32 14 22M29 17V5L36 8.5 29 12', d: 'M14 22 21 27 29 17', f: o(7, 32, 2.4) + o(14, 22, 2.4), t: o(21, 27, 2) + o(29, 17, 2) },
  limites: { s: 'M20 6.5 35 32H5zM20 15V23', f: o(20, 27.5, 1.6) },
  plus: { s: 'M20 10V30M10 20H30' },
  thermo: { s: 'M20 5C22 13 31 16 31 25A11 11 0 0 1 9 25C9 20 12 18 13 13 16 15 18 11 20 5z', t: 'M20 19C21 23 25 24 25 28A5 5 0 0 1 15 28C15 25 19 23 20 19z' },
  entropie: { t: q(5, 7, 30, 26, 3), f: [[11, 13], [18, 25], [14, 20], [24, 14], [29, 27], [30, 18], [22, 20], [10, 28], [25, 29], [18, 12]].map(z => o(z[0], z[1], 1.9)).join('') },
  resonance: { s: 'M4 20C5.5 18 6.5 18 8 20S10.5 23 12 20 15 13 17 20 20.5 30 23 20 26 5 29 20 34 35 36 20' },
  pattern: { s: q(6, 6, 12) + 'M28 6 34 18H22z' + q(22, 22, 12) + 'M12 22 18 34H6z' },
  factory: { s: 'M5 34V19L14 24V19L23 24V8H29V24H35V34z', f: q(10, 28, 4, 3, .5) + q(18, 28, 4, 3, .5) + q(26, 28, 4, 3, .5) },
  singleton: { s: o(20, 20, 14) + 'M16.5 15.5 20.5 12.500V27.500M16.5 27.500H24.5' },
  observateur: { s: 'M13 13A10 10 0 0 0 13 27M27 13A10 10 0 0 1 27 27M8.5 8.500A16.5 16.5 0 0 0 8.5 31.500M31.5 8.500A16.5 16.5 0 0 1 31.5 31.5', f: o(20, 20, 3.4) },
  strategie: { s: 'M8 20C14 6 26 6 32 20M8 20H32', d: 'M8 20C14 34 26 34 32 20', f: o(8, 20, 2.8) + o(32, 20, 2.8) },
  adaptateur: { s: 'M5 12H13V28H5M35 12H27V28H35M17 17H23V23H17zM13 20H17M23 20H27', },
  idempotent: { s: 'M10 15H30M10 25H30', t: o(20, 20, 15) },
  mot: { s: 'M6 30 13.5 10 21 30M8.6 23.5H18.4' + o(28, 24.5, 5.2) + 'M33.5 18.5V30' },
  abstraction: { s: 'M20 5.5 34 12.5 20 19.5 6 12.5zM6 20 20 27 34 20', t: 'M6 27.5 20 34.5 34 27.5' },
  latent: { t: 'M7 6V33H34', f: o(14, 26, 2.3) + o(19, 22, 2.3) + o(29, 10, 2.3) + o(25, 14, 2.3), d: o(27, 12, 7) },
  granularite: { s: q(5, 12, 16), f: tuiles(24, 12, 3, 3.8, 6.1) },
  orthogonal: { s: 'M8 7V32H33M4.5 10.5 8 7 11.5 10.5M29.5 28.5 33 32 29.5 35.5', t: 'M8 25H15V32' },
  exponentielle: { t: 'M6 6V34H35', s: 'M7 32C22 32 29 26 32 7' },
  logarithme: { t: 'M6 6V34H35', s: 'M8 33C9 16 16 11 34 9' },
  matrice: { s: 'M11 6H7V34H11M29 6H33V34H29', f: [0, 1, 2].map(j => [0, 1, 2].map(i => o(13.5 + i * 6.5, 12 + j * 8, 1.9)).join('')).join('') },
  graphe: { s: 'M10 11 29 9M10 11 14 29M29 9 14 29M29 9 32 27M14 29 32 27', f: o(10, 11, 3) + o(29, 9, 3) + o(14, 29, 3) + o(32, 27, 3) },
  correlation: { t: 'M6 6V34H35', d: 'M9 30 33 10', f: o(12, 26, 2) + o(16, 28, 2) + o(19, 20, 2) + o(24, 21, 2) + o(26, 13, 2) + o(31, 14, 2) },
  bayes: { s: o(15.500, 20, 10) + o(24.5, 20, 10), f: o(20, 20, 2.6) },
  neurones: { t: 'M9 12 20 9M9 12 20 20M9 12 20 31M9 28 20 9M9 28 20 20M9 28 20 31M20 9 31 20M20 20 31 20M20 31 31 20', f: o(9, 12, 2.7) + o(9, 28, 2.7) + o(20, 9, 2.7) + o(20, 20, 2.7) + o(20, 31, 2.7) + o(31, 20, 2.7) },
  surapprentissage: { d: 'M6 28C14 18 26 18 34 12', s: 'M6 30C9 8 12 34 16 22S21 8 24 22 31 32 34 8', f: o(10, 20, 1.9) + o(20, 15.500, 1.9) + o(29, 25, 1.9) },
  token: { s: q(5, 14, 11, 12, 2) + q(18, 14, 6, 12, 2) + q(26, 14, 9, 12, 2), t: 'M5 31H35' },
  attention: { t: 'M9 11 20 29M15 11 20 29M31 11 20 29', s: 'M25 11 20 29', f: o(9, 10, 2) + o(15, 10, 2) + o(25, 10, 3.6) + o(31, 10, 2) + o(20, 30, 3) },
  renforcement: { s: 'M30 15A12 12 0 1 0 32 22M31 7V15H23', f: 'M20 14.500 21.900 18.600 26.300 19.100 23 22.100 23.900 26.500 20 24.300 16.100 26.500 17 22.100 13.700 19.100 18.100 18.600z' },
  hallucination: { s: 'M8 8H32V26H21L14 33V26H8z', d: 'M13 14H27M13 20H22', f: o(27, 20, 1.6) },
  rag: { s: 'M6 9C11 7 16 8 20 11 24 8 29 7 34 9V30C29 28 24 29 20 32 16 29 11 28 6 30zM20 11V32', f: q(24, 14.500, 6, 2.2, .5) + q(24, 19.500, 6, 2.2, .5) },
  agent: { s: q(9, 13, 22, 17, 4) + 'M20 13V7M5 19V24M35 19V24M16 25H24', f: o(15.500, 19.500, 2) + o(24.500, 19.500, 2) + o(20, 6, 2) },
  levier: { s: 'M5 27 35 13M20 21 14.500 33H25.500z', f: q(27, 5.500, 7, 7, 1) + o(8, 21.500, 2.2) },
  bascule: { s: 'M5 12C9 32 15 32 19 22 22 14 25 34 35 34', f: o(17.500, 18, 3), t: 'M22 11H33M30 8 33 11 30 14' },
  emergence: { s: 'M20 5 33 12.500V27.500L20 35 7 27.500V12.500z', f: [[20, 13], [14, 17], [26, 17], [14, 24], [26, 24], [20, 28]].map(z => o(z[0], z[1], 1.9)).join(''), t: 'M20 13 26 17V24L20 28 14 24V17z' },
  resilience: { t: 'M5 33H35', s: 'M10 33C10 20 14 10 30 9M24 5 30.500 9 25 14', d: 'M10 33V7' },
  redondance: { s: q(6, 6, 17, 17, 2.5), t: q(11.500, 11.500, 17, 17, 2.5), d: q(17, 17, 17, 17, 2.5), f: o(14.500, 14.500, 2) },
  'boite-noire': { f: q(12, 11, 16, 18, 2), s: 'M4 20H12M28 20H36M32.500 16.500 36 20 32.500 23.500' },
  inertie: { s: o(25, 20, 9), t: 'M4 14H13M6 20H13M4 26H13', f: o(25, 20, 2.2) },
  'energie-phys': { s: 'M22 5 10 22H19L17 35 30 17H21z' },
  onde: { s: 'M4 20C7 8 11 8 14 20S21 32 24 20 31 8 36 18', t: 'M4 20H36' },
  relativite: { s: o(14, 14, 8.5) + 'M14 9V14L17.500 16', d: o(27.500, 27.500, 7), t: 'M27.500 23.500V27.500H31' },
  incertitude: { d: o(20, 20, 14), t: o(20, 20, 8.5), f: o(17, 18, 1.6) + o(22.500, 21.500, 1.6) + o(20, 25, 1.2) + o(24, 16, 1.2), s: 'M20 3.500V9M20 31V36.500' },
  complexite: { t: 'M6 6V34H35', s: 'M7 33C18 33 23 24 25 7M7 33 33 21', d: 'M7 30H33' },
  recursif: { s: q(5, 5, 30, 30, 3), t: q(10.500, 10.500, 19, 19, 2.5), d: q(15.500, 15.500, 9, 9, 1.5), f: o(20, 20, 1.7) },
  cache: { s: q(5, 13, 11, 14, 2) + 'M19 20H25M22 17 19 20 22 23', t: q(27, 6, 8, 8, 1) + q(27, 16, 8, 8, 1) + q(27, 26, 8, 8, 1), f: q(8, 17, 5, 6, .8) },
  hachage: { s: 'M15 6 11 34M29 6 25 34M7 14.500H34M6 25.500H33' },
  api: { s: 'M12 9C7 9 9 18 5 20 9 22 7 31 12 31M28 9C33 9 31 18 35 20 31 22 33 31 28 31', f: o(14, 20, 2) + o(20, 20, 2) + o(26, 20, 2) },
  couplage: { s: q(5, 14, 17, 12, 6) + q(18, 14, 17, 12, 6) },
  dette: { s: o(20, 20, 14) + 'M20 11V20L26 25', t: 'M20 3.500V6M20 34V36.500M3.500 20H6M34 20H36.500', f: o(20, 20, 2) },
  concurrence: { s: 'M5 9H13C20 9 20 20 26 20M5 31H13C20 31 20 20 26 20', f: q(25, 15.500, 9, 9, 1.5) },
  incitation: { s: 'M8 6V27M8 6C20 6 27 7 27 14', t: 'M27 14V19', f: 'M27 19C22 19 22 26 27 33 32 26 32 19 27 19z' },
  dilemme: { s: q(6, 6, 28, 28, 2.5) + 'M20 6V34M6 20H34', f: q(23, 23, 8, 8, 1) },
  externalite: { s: q(6, 16, 15, 17, 2) + 'M10 16V9H15V16', d: 'M15 7C21 2 25 9 31 6M21 24H28', f: o(32, 24, 3) },
  'cout-opportunite': { s: 'M20 34V21L9 9M9 16V9H16', d: 'M20 21 31 9M24 9H31V16' },
  'effet-reseau': { s: 'M20 20 20 7M20 20 32 14M20 20 31 30M20 20 9 30M20 20 8 14', t: 'M20 7 32 14 31 30 9 30 8 14z', f: o(20, 20, 3.4) + o(20, 7, 2.2) + o(32, 14, 2.2) + o(31, 30, 2.2) + o(9, 30, 2.2) + o(8, 14, 2.2) },
  metacognition: { s: 'M14 34V28C8 26 6 21 7 16 9 8 17 5 24 7 31 9 34 15 32 20L34 25H31V30H25V34', t: o(19, 17, 6), f: o(19, 17, 2.2) },
  'biais-confirmation': { s: o(17, 17, 10.500) + 'M25 25 34 34', f: 'M11.500 17.300 13.200 15.500 16 18.400 21.300 12.600 23 14.300 16 21.900z' },
  'effet-test': { s: q(8, 6, 24, 28, 3) + 'M16 15A4 4 0 1 1 21 18.800C20 19.300 20 20.300 20 22', f: o(20, 27, 1.8) },
  'charge-cognitive': { s: 'M9 24H31L28 34H12z', f: o(20, 19.500, 2.8) + o(14, 16, 2.8) + o(26, 16, 2.8) + o(20, 11.500, 2.8), d: o(20, 5, 2.4) },
  selection: { s: 'M5 7H35L24 21V33L16 29V21z', f: o(14, 12, 1.9) + o(20, 12, 1.9) + o(26, 12, 1.9) },
  adn: { s: 'M12 5C12 14 28 14 28 20S12 26 12 35M28 5C28 14 12 14 12 20S28 26 28 35', t: 'M13 8H27M13.500 20H26.500M13 32H27' },
  homeostasie: { t: 'M5 20H35', s: 'M5 20C8 5 12 6 15 20S21 29 24 20 29 16 35 20', d: 'M5 12H35M5 28H35' },
  plasticite: { s: 'M20 34C20 24 12 25 11 15M20 26C21 18 29 20 30 11', t: 'M11 15 6 10M11 15 13 7M30 11 26 5M30 11 35 8', f: o(20, 34, 2.4) + o(11, 15, 2.2) + o(30, 11, 2.2) },
  serendipite: { t: 'M6 33C12 14 17 34 22 22', d: 'M22 22C25 14 30 16 34 9', s: 'M22 13V17.500M22 26.500V31M13 22H17.500M26.500 22H31', f: o(22, 22, 3) + o(6, 33, 2) },
  heuristique: { d: 'M7 32C4 10 22 34 20 20S30 4 33 9', s: 'M9.5 29.8 30.5 11.2', f: o(7, 32, 2.6) + o(33, 9, 2.6) },
  goulot: { s: 'M4 9H11C18 9 16 16 20 16S22 9 29 9H36M4 31H11C18 31 16 24 20 24S22 31 29 31H36', t: 'M6 20H33M29.5 17 33 20 29.5 23' },
  retroaction: { s: 'M30.5 12.5A13 13 0 1 0 33 20M31.5 5.5V13H24', f: o(20, 20, 2.8) },
  'cle-publique': { s: o(12.5, 20, 7) + 'M19.500 20H35M29 20V26.500M34 20V25', f: o(12.5, 20, 2.2) },
  qubit: { t: o(20, 20, 14.5) + 'M20 5.500V34.500', d: 'M5.5 20A14.5 5 0 0 0 34.5 20A14.5 5 0 0 0 5.5 20', s: 'M20 20 28.5 10.5', f: o(28.5, 10.5, 2.8) },
  shor: { t: 'M5 33H35', s: 'M7 33V28M12 33V20M17 33V9M22 33V28M27 33V20M32 33V9', d: 'M7 5H22', f: o(7, 5, 1.6) + o(22, 5, 1.6) },
  recolter: { s: q(6, 17, 17, 16, 2.5) + 'M10 17V12.500A4.5 4.5 0 0 1 19 12.500V17', t: o(30, 11, 5.5) + 'M30 8V11H32.500', f: o(14.5, 25, 2.3) },
  reseau: { f: [0, 1, 2, 3].map(j => [0, 1, 2, 3].map(i => o(6 + i * 7.5 + j * 1.8, 33 - j * 8.6, 1.7)).join('')).join(''), s: 'M6 33 13.5 33M6 33 7.8 24.4' },
  lwe: { t: 'M5 33 35 8', f: o(9, 26, 2.2) + o(14, 28.5, 2.2) + o(20, 17.5, 2.2) + o(25, 19.5, 2.2) + o(31, 8.5, 2.2), d: 'M9 29.500V26M14 25.500V28.500M20 20.500V17.500M25 16.500V19.500' },
  kem: { s: 'M7 16 20 10 33 16V29L20 35 7 29zM7 16 20 22 33 16M20 22V35', f: o(20, 5.5, 2.3) },
  signature: { s: 'M6 27C10 10 16 8 15 17S9 30 14 28 20 18 22 21 22 28 26 26 31 21 34 22', t: 'M6 34H34' },
  hybride: { s: q(6, 18, 12, 14, 2) + q(22, 18, 12, 14, 2) + 'M9 18V13.500A3 3 0 0 1 15 13.500V18M25 18V13.500A3 3 0 0 1 31 13.500V18', f: o(12, 25, 2) + o(28, 25, 2) },
  'crypto-agilite': { s: 'M8 16A13 13 0 0 1 31 13M31.500 6V13.500H24M32 24A13 13 0 0 1 9 27M8.500 34V26.500H16', f: q(16.5, 17, 7, 6.500, 1) },
  'dunning-kruger': { t: 'M6 6V34H35', s: 'M7 31C10 4 15 4 18 22S28 20 34 11', f: o(11.500, 12, 2.4) },
  survivant: { s: 'M20 5V34M6 21 20 15 34 21M14 33 20 30 26 33', f: o(11, 27, 1.6) + o(29, 27, 1.6) + o(20, 10, 1.6), t: 'M9 20V24M31 20V24' },
  ancrage: { s: 'M20 13V34M13 17H27M7 24C8 31 13 34 20 34S32 31 33 24', t: 'M4.500 27 7 23.500 10.500 26M29.500 26 33 23.500 35.500 27', f: o(20, 8.500, 3.2) },
  halo: { s: o(20, 25, 7.5), d: o(20, 20, 15), t: 'M11 11.500A11 3.600 0 0 1 29 11.500A11 3.600 0 0 1 11 11.500' },
  barnum: { s: o(12, 14, 4.5) + o(28, 14, 4.5) + 'M5 30C5 23 19 23 19 30M21 30C21 23 35 23 35 30', d: 'M5 35H35' },
  simpson: { t: 'M6 6V34H35', s: 'M10 21 17 13M23 31 32 23', d: 'M9 12 33 30' },
  'regression-moyenne': { d: 'M5 22H35', s: 'M6 30 13 7 20 24 27 19 34 22', f: o(13, 7, 2.6) },
  'cout-irrecuperable': { s: 'M5 14H12V33H28V14H35', f: o(20, 28, 3.4), t: 'M20 6V20M16.500 16.500 20 20 23.500 16.500' },
  goodhart: { s: o(18, 22, 13), t: o(18, 22, 7.5), f: o(18, 22, 2.4), d: 'M18 22 34 6' },
  ockham: { s: 'M6 28 25 9 32 16 13 35zM25 9 29 5 36 12 32 16', t: 'M5 14H15M5 20H9' },
  caverne: { s: 'M4 34C4 14 12 6 20 6S36 14 36 34z', f: 'M15 34V24A5 5 0 0 1 25 24V34z' },
  thesee: { s: 'M5 24H35L30 33H10zM20 24V6', t: 'M20 8 31 20H20M13 24 14.500 33M27 24 25.500 33' },
  falsifiable: { s: 'M10 8H30M10 32H30', d: 'M20 8V32', f: 'M13 14 14.800 12.200 20 17.400 25.200 12.200 27 14 21.800 19.200 27 24.400 25.200 26.200 20 21 14.800 26.200 13 24.400 18.200 19.200z' },
  maieutique: { s: 'M6 7H24V21H15L10 26V21H6z', t: 'M28 15H35V28H31V33L26 28H18', f: o(11, 14, 1.6) + o(15, 14, 1.6) + o(19, 14, 1.6) },
  'chambre-chinoise': { s: q(10, 6, 20, 28, 2) + 'M3 24H14M26 24H37M33.500 20.500 37 24 33.500 27.500', t: 'M15 12H25M15 17H25M20 12V21' },
  stoicisme: { s: o(16, 24, 11), t: o(16, 24, 5.5), f: o(16, 24, 2), d: 'M16 24 35 5' },
  tramway: { s: 'M4 14H36M14 14 24 30H36', t: 'M8 11V17M20 11V17M30 11V17M30 27V33', f: o(32, 14, 0.1) + o(14, 14, 2.6) },
  catalyseur: { d: 'M5 27C13 27 14 5 20 5S27 32 35 32', s: 'M5 27C13 27 14 16 20 16S27 32 35 32', f: o(7, 23.500, 2.4) },
  equilibre: { s: 'M5 15H33M28 10 33 15M35 25H7M12 30 7 25' },
  'tableau-periodique': { s: 'M5 6H11V34H5zM29 6H35V34H29z', t: 'M11 20H29V34H11M17 20V34M23 20V34M5 13H11M5 20H11M5 27H35M29 13H35', f: q(5, 13, 6, 7, .5) },
  chiralite: { d: 'M20 4V36', s: 'M16 30V12L8 8M16 20H7M24 30V12L32 8M24 20H33', f: o(16, 30, 2.4) + o(24, 30, 2.4) },
  jurisprudence: { s: 'M20 6V32M12 33H28M8 11H32', t: 'M8 11 4 22H12zM32 11 28 22H36z', f: 'M4 22A4 4 0 0 0 12 22zM28 22A4 4 0 0 0 36 22z' },
  moravec: { s: 'M6 34V26H13V19H20V12H27V6H34', t: 'M6 6V13H13V20H20V27H27V34H34' },
  'degres-liberte': { s: 'M8 33L13 17 27 21 31 8' + o(8, 33, 2.4), t: 'M8 33L22 32 17 14 31 8', f: o(13, 17, 2.2) + o(27, 21, 2.2) + o(31, 8, 2.6) },
  derive: { s: 'M7 33C15 27 23 24 32 27', d: 'M7 33L33 7', f: o(7, 33, 2.4), t: o(33, 7, 2.8) },
  'sim-reel': { s: q(4, 12, 13, 13, 1.5) + 'M27 11L34 14V24L29 28 23 24 22 15z', t: 'M4 18H17M10.5 12V25', d: 'M10 32C15 36 24 36 29 32' },
  'fusion-capteurs': { s: 'M5 32C13 32 14 8 20 8S27 32 35 32', t: 'M3 32C8 32 9 21 14 21S21 32 26 32M14 32C19 32 20 21 26 21S32 32 37 32' },
  'cinematique-inverse': { s: 'M8 32L15 14 29 18' + o(8, 32, 2.6), t: 'M29 11V25M22 18H36' + o(29, 18, 4.5), f: o(15, 14, 2.2) },
  'codage-predictif': { s: 'M12 7V31M8 27L12 32 16 27', t: 'M28 33V9M24 13L28 8 32 13', d: 'M4 20H36' },
  'cellules-lieu': { s: q(5, 5, 30, 30, 3), t: o(14, 14, 5.5) + o(26, 16, 5.5) + o(17, 27, 5.5), f: o(26, 16, 2.4) },
  dopamine: { s: 'M4 26H11L15 8 19 26H23L26 33 29 26H36', d: 'M4 17H36' },
  homoncule: { s: o(20, 10, 5) + 'M20 15V26M20 26L16 35M20 26L24 35', t: 'M20 19H13M20 19H27', f: q(4, 14, 9, 10, 3) + q(27, 14, 9, 10, 3) },
  'neurones-miroirs': { s: 'M15 33V24C15 19 5 19 5 24V33' + o(10, 12, 4.5), t: 'M35 33V24C35 19 25 19 25 24V33' + o(30, 12, 4.5), d: 'M20 5V35' },
  'potentiel-action': { s: 'M4 29H12L16 6 21 34 25 28H36', d: 'M4 21H36' },
  affordance: { s: 'M9 35V5H29V35M5 35H35', t: 'M24 16V25', f: o(24, 16, 1.8) + o(24, 25, 1.8) },
  flow: { s: 'M6 5V34H35', t: 'M6 25L26 5M15 34L35 14', f: o(22, 19, 2.8) },
  'vallee-etrange': { s: 'M4 32C14 29 20 9 24 9 28 9 26 31 30 31 33 31 33 14 36 6', d: 'M4 34H36' },
  'ligne-desir': { s: 'M7 33C13 25 25 15 33 7', t: 'M7 33V7H33', f: o(7, 33, 2.4) + o(33, 7, 2.4) },
  'loi-fitts': { s: o(28, 14, 8), t: 'M6 34L20 20M20 26V20H14', f: o(28, 14, 2.6) },
  'recompense-variable': { s: q(5, 9, 30, 19, 3) + 'M15 9V28M25 9V28', t: 'M10 34H30', f: o(10, 18.5, 2.4) + o(20, 18.5, 2.4) + o(30, 18.5, 2.4) },
  'homme-de-paille': { s: 'M20 16V35M7 19H33', t: 'M7 15V23M33 15V23M16 35L20 28 24 35' + o(20, 11, 4.5), d: 'M12 6H28' },
  'faux-dilemme': { s: q(5, 12, 11, 22, 1) + q(24, 12, 11, 22, 1), d: 'M20 5V35', f: o(13, 24, 1.5) + o(27, 24, 1.5) },
  'pente-glissante': { s: 'M5 9L35 33H5z', f: o(15, 11.5, 3.4), t: 'M21 13L28 18.5M28 13.5V18.5H23' },
  overton: { s: q(11, 9, 16, 22, 1.5), t: 'M19 9V31M11 20H27', d: 'M3 35H37', f: 'M31 16L37 20 31 24z' },
  implicite: { s: 'M4 16H36M14 16L20 6 26 16', t: 'M10 16L6 24 14 35 25 34 34 25 30 16' },
  polysemie: { s: o(20, 9, 4), t: 'M20 13V28M17 12L9 27M23 12L31 27', f: o(8, 30, 3) + o(20, 31, 3) + o(32, 30, 3) },
  metaphore: { s: 'M5 28C5 14 14 9 20 9S35 14 35 28', t: 'M5 28V34M35 28V34M12 28V17M28 28V17M20 28V9M3 28H37' },
  'sapir-whorf': { s: 'M5 7H35V25H19L11 33V25H5z', t: 'M15 7V25M25 7V25', f: q(17.5, 13, 5, 6, 1) },
  brouillard: { s: 'M12 22C6 22 5 14 11 13 12 6 23 5 25 11 33 9 36 20 29 22z', d: 'M6 28H34M10 34H30' },
  ooda: { s: 'M20 6A14 14 0 0 1 34 20M34 20A14 14 0 0 1 20 34M20 34A14 14 0 0 1 6 20M6 20A14 14 0 0 1 14 7.5', t: 'M10 5.5L15 7 13 12', f: o(20, 6, 2.6) + o(34, 20, 2.6) + o(20, 34, 2.6) + o(6, 20, 2.6) },
  'reine-rouge': { s: 'M7 29L5 11 13 18 20 7 27 18 35 11 33 29z', t: 'M8 35H32', f: o(20, 22, 2.2) },
  fermi: { s: 'M7 14C9 28 22 33 30 30zM18 24L14 35H25L22 30', t: 'M18 22L27 13', d: 'M29 5C33 6 35 9 35 13', f: o(27, 13, 2) },
  horizon: { s: o(20, 20, 8), t: 'M4 24C8 33 32 30 36 16', d: o(20, 20, 14), f: o(20, 20, 5) },
  dyson: { s: o(20, 20, 5.5), t: 'M8 13A14 14 0 0 1 32 13M8 27A14 14 0 0 0 32 27', f: q(4, 17, 5, 6, 1) + q(31, 17, 5, 6, 1) + q(17, 3, 6, 5, 1) + q(17, 32, 6, 5, 1) },
  placebo: { s: 'M10 25L25 10A5 5 0 0 1 32 17L17 32A5 5 0 0 1 10 25zM17.5 17.5L24.5 24.5', d: 'M6 12L12 6M28 34L34 28' },
  'double-aveugle': { s: 'M3 14C8 8 14 8 18 14 14 20 8 20 3 14zM22 26C26 20 32 20 37 26 32 32 26 32 22 26z', t: 'M5 21L16 7M24 33L35 19', f: o(10.5, 14, 1.8) + o(29.5, 26, 1.8) },
  temoin: { s: 'M8 6V29C8 35 17 35 17 29V6M6 6H19', t: 'M23 6V29C23 35 32 35 32 29V6M21 6H34', f: 'M9 18H16V29C16 33 9 33 9 29z' },
  confusion: { s: o(20, 9, 4), t: 'M17 12L10 25M23 12L30 25', d: 'M13 30H27', f: o(9, 30, 3.4) + o(31, 30, 3.4) },
  reproductibilite: { s: 'M7 20A13 13 0 0 1 30 11M33 20A13 13 0 0 1 10 29', t: 'M31 4V12H23M9 36V28H17', f: o(20, 20, 2.8) },
  'valeur-p': { s: 'M5 20C10 9 23 9 29 20 23 31 10 31 5 20zM29 20L36 12V28z', t: 'M9 15.5L13 19.5M13 15.5L9 19.5M20 14V26' },
  'cygne-noir': { s: 'M9 28C9 34 31 35 33 25 30 27 24 24 19 25 16 25 15 22 17 19 20 15 20 7 14 7 11 7 9 9 9 11L5 12', f: 'M12 28C15 32 28 32 31 27 26 29 18 26 12 28z' + o(13, 10, 1.3) },
  'queue-epaisse': { s: 'M4 8C8 8 8 27 15 29 22 30 29 30 36 27', t: 'M4 34H36', f: o(33, 24, 2.8) },
  antifragile: { s: 'M20 35V17M20 24C13 24 9 20 9 13 16 13 20 17 20 24zM20 19C20 12 24 7 32 7 32 14 27 19 20 19z', d: 'M6 35H34' },
  'jouer-sa-peau': { s: 'M20 5L33 10V19C33 27 27 32 20 35 13 32 7 27 7 19V10z', t: 'M14 16L20 13 26 16M20 13V26', f: o(20, 27, 2) },
  lindy: { s: 'M12 5H28M12 35H28M14 5C14 14 26 26 26 35M26 5C26 14 14 26 14 35', f: 'M17 33H23L20 27z', d: 'M20 14V24' },
  'main-invisible': { s: 'M6 34V14M20 34V14M34 34V14', t: 'M6 10H34', f: o(6, 10, 2.6) + o(20, 10, 2.6) + o(34, 10, 2.6), d: 'M3 34H37' },
  'destruction-creatrice': { s: 'M20 35V20M20 24C14 24 11 20 11 14 17 14 20 18 20 24M20 21C26 21 29 16 29 9 23 9 20 14 20 21', d: 'M5 35H35' },
  'peter': { s: 'M5 35H13V27H21V19H29V11H36', f: o(32, 6, 3), t: 'M36 11V35H5' },
  'liens-faibles': { s: o(9, 12, 3) + o(6, 24, 3) + o(15, 21, 3) + o(31, 14, 3) + o(34, 27, 3) + o(25, 29, 3), t: 'M9 15L7 21M9 24L12 22M11 14L14 18M32 17L33 24M31 27L28 28M29 17L26 26', d: 'M18 20L28 15' },
  'dunbar': { s: o(20, 20, 4) + o(20, 20, 10), d: o(20, 20, 16), f: o(20, 20, 1.6) },
  'contrat-social': { s: q(9, 4, 22, 32, 3), t: 'M14 11H26M14 16H26M14 21H22', f: o(16, 30, 2) + o(24, 30, 2) },
  'sans-combattre': { s: 'M7 36V14H12V18H17V14H23V18H28V14H33V36', d: 'M16 36V28H24V36', f: 'M20 4V12L28 8z' },
  'friction': { s: q(6, 12, 13, 13, 2), t: 'M23 18.500H35M31 14.500L35 18.500 31 22.500', d: 'M4 30H36M7 34H33' },
  'craint-aime': { s: 'M20 5V35M8 13H32', t: 'M8 13L4 23H12zM32 13L28 23H36z', f: o(20, 13, 2.4) },
  'agnosie': { s: 'M4 20C9 11 31 11 36 20 31 29 9 29 4 20z' + o(20, 20, 5), t: 'M8 34L32 6' },
  'equilibre-ponctue': { s: 'M4 31H18V11H36', t: 'M4 35H36', d: 'M4 31L36 11' },
  'gall': { s: q(4, 26, 9, 9, 2) + q(22, 17, 14, 18, 3), t: 'M22 26H36M29 17V35', d: 'M8 22C8 12 14 8 24 10', f: 'M24 6.500L30 11 24 14z' },
  'cathedrale-bazar': { s: 'M4 35V18L11 5 18 18V35z', t: 'M11 5V2', f: o(25, 32, 2) + o(32, 34, 2) + o(29, 25, 2) + o(36, 27, 2) + o(24, 19, 2) + o(34, 17, 2) },
  'asimov': { s: q(9, 12, 22, 17, 4), t: 'M20 12V6M14 35H26M20 29V35', f: o(15, 20, 2) + o(25, 20, 2) + o(20, 5, 2) },
  'prison-stanford': { s: q(6, 6, 28, 28, 3), t: 'M13 6V34M20 6V34M27 6V34', f: o(20, 20, 3) },
  'paradoxe-choix': { s: 'M20 36V22', t: 'M20 22L6 8M20 22L14 5M20 22V4M20 22L26 5M20 22L34 8', f: o(20, 22, 2.6) },
  'effet-mozart': { s: 'M13 30V8L31 5V26', t: 'M13 14L31 11', f: o(9.500, 30, 3.500) + o(27.500, 26, 3.500) },
  'aversion-perte': { s: 'M20 6V32M12 34H28M7 18L33 10', t: 'M3 26A4 4 0 0 0 11 26L7 18zM29 18A4 4 0 0 0 37 18L33 10z', f: o(20, 14, 2) },
  'taux-de-base': { s: q(5, 5, 30, 30, 3), t: o(13, 13, 2.4) + o(20, 13, 2.4) + o(27, 13, 2.4) + o(13, 20, 2.4) + o(20, 20, 2.4) + o(13, 27, 2.4) + o(20, 27, 2.4) + o(27, 27, 2.4), f: o(27, 20, 2.8) },
  'erreur-planification': { s: 'M5 12H18V18H5zM5 24H26V30H5z', d: 'M18 15H35M26 27H35', t: 'M35 7V35', f: 'M35 7L28 10 35 13z' },
  calibration: { s: 'M6 27A14 14 0 0 1 34 27', t: 'M10 27H6M34 27H30M20 13V17M11 18L14 20.5M29 18L26 20.5', f: o(20, 27, 2.6) + 'M19 27L25 17 21.5 28z' },
  premortem: { s: 'M10 35V17C10 5 30 5 30 17V35M5 35H35', t: 'M20 13V24M15 17H25', d: 'M4 8L8 12M36 8L32 12' },
  brooks: { s: o(20, 7, 2.8) + o(7, 17, 2.8) + o(33, 17, 2.8) + o(12, 32, 2.8) + o(28, 32, 2.8), t: 'M18 9L9 15M22 9L31 15M10 17H30M8 20L11 29M32 20L29 29M15 32H25M19 10L13 29M21 10L27 29M10 19L26 30M30 19L14 30' },
  conway: { s: q(5, 6, 13, 11, 1.5) + q(22, 6, 13, 11, 1.5), t: 'M18 11.5H22M11.5 17V24M28.5 17V24', f: o(8, 28, 2.4) + o(15, 28, 2.4) + o(25, 28, 2.4) + o(32, 28, 2.4) },
  chesterton: { s: 'M9 34V9L11.5 6 14 9V34M26 34V9L28.5 6 31 9V34M5 15H35M5 25H35', d: 'M18 30L22 10' },
  'lecon-amere': { s: 'M5 33C18 32 27 25 34 6', t: 'M5 20C14 14 24 13 35 13', f: o(28.5, 17.5, 2.6), d: 'M5 36H35' },
  lisibilite: { s: q(20, 6, 15, 28, 1.5), t: 'M24 11V29M27.5 11V29M31 11V29', d: 'M15 6V34', f: o(6, 10, 2) + o(11, 16, 1.5) + o(5, 21, 1.6) + o(11, 26, 2.2) + o(6, 32, 1.6) },
  'biens-communs': { s: 'M4 30C10 26 14 34 20 30 26 26 30 34 36 30', t: 'M20 27V19M13 27L15 19M27 27L25 19', f: o(20, 13, 3) + o(11, 14, 2.6) + o(29, 14, 2.6) },
  paradigme: { s: o(12, 21, 7) + o(28, 21, 7), t: 'M19 20C19.5 18.5 20.5 18.5 21 20M5 20L3 13M35 20L37 13', f: o(28, 21, 2) },
  meme: { s: q(5, 7, 13, 13, 3), t: q(22, 7, 13, 13, 3) + q(5, 23, 13, 13, 3), d: q(22, 23, 13, 13, 3), f: o(11.5, 13.5, 2.4) + o(28.5, 13.5, 2) + o(11.5, 29.5, 2) },
  'desir-mimetique': { s: o(20, 9, 4), t: 'M12 26L18 13M28 26L22 13', f: o(9, 30, 3.6) + o(31, 30, 3.6), d: 'M14 30H26' },
  panoptique: { s: o(20, 20, 14.5) + o(20, 20, 4.5), t: 'M20 5.5V11M20 29V34.5M5.5 20H11M29 20H34.5M9.7 9.7L13.6 13.6M30.3 30.3L26.4 26.4M30.3 9.7L26.4 13.6M9.7 30.3L13.6 26.4', f: o(20, 20, 1.7) },
  'banalite-mal': { s: 'M11 27V13L20 9 29 13V27M7 27H33V34H7z', t: 'M15 17H25M15 21H25', f: o(20, 30.5, 1.8) },
  'voile-ignorance': { s: 'M7 12C11 7 15 16 20 11 25 6 29 16 33 11V27C29 32 25 22 20 27 15 32 11 23 7 28z', d: 'M12 19H28', t: o(20, 19, 5) },
  'dix-mille-heures': { s: o(20, 21, 13), t: 'M20 13V21L26 25M17 4H23M20 4V8', d: 'M6 6L34 36' },
  marshmallow: { s: 'M10 13V27C10 33 30 33 30 27V13', t: 'M10 13C10 7 30 7 30 13 30 19 10 19 10 13z', d: 'M20 22V29' },
  'volonte-epuise': { s: q(5, 13, 26, 15, 3) + 'M31 18H35V23H31', f: q(8, 16, 5, 9, 1), d: 'M16 20.5H28' },
  'preuve-sociale': { s: 'M20 34V22', t: 'M10 34V24M30 34V24', f: o(20, 16, 3.4) + o(10, 19, 3) + o(30, 19, 3), d: 'M20 11V4M10 14L16 5M30 14L24 5' },
  'effet-papillon': { s: 'M20 13C16 4 5 5 6 14 7 20 14 21 20 21 26 21 33 20 34 14 35 5 24 4 20 13zM20 21C13 21 9 26 11 31 14 36 19 31 20 25 21 31 26 36 29 31 31 26 27 21 20 21z', t: 'M20 12V30M20 12L16 6M20 12L24 6' },
  incompletude: { s: q(5, 12, 23, 23, 2), t: 'M11 18H22M11 24H22M11 30H18', f: o(33, 8, 3), d: 'M28 13L31 10' },
  'petit-monde': { s: o(20, 20, 14), t: 'M8 13L31 28M30 11L15 33', f: o(20, 6, 2) + o(8, 13, 2.2) + o(30, 11, 2.2) + o(6.5, 24, 2) + o(31, 28, 2.2) + o(15, 33, 2.2) },
  'accident-normal': { s: 'M20 5L36 33H4z', t: 'M20 14V23', f: o(20, 28, 1.8), d: 'M10 36H30' },
  'stock-flux': { s: 'M7 14V30C7 33 9 34 11 34H25C28 34 29 33 29 30V14', t: 'M7 22C11 19 14 25 18 22 22 19 25 25 29 22M29 29H36V34', f: o(14, 11, 1.7), d: 'M14 3V9' },
  parkinson: { s: q(5, 12, 30, 21, 3) + 'M14 12V7H26V12', t: 'M5 20H35M16 20V24H24V20' },
  innovateur: { s: 'M5 14L35 6', t: 'M5 34L35 12', d: 'M5 22H35', f: 'M35 12L28.5 13.5 32 18z' },
  ethos: { s: 'M7 12H33V16H7z', t: 'M11 16L7 34M29 16L33 34M20 16V34', f: o(7, 34, 1.8) + o(33, 34, 1.8) + o(20, 34, 1.8) },
  performatif: { s: 'M5 7H35V25H20L12 33V25H5z', f: 'M21 9.5L14 17.5H19L17.5 23 26 14.5H20.5z' },
  endosymbiose: { s: 'M20 4C31 4 36 12 36 21 36 30 29 36 20 36 11 36 4 30 4 20 4 11 10 4 20 4z', t: o(13, 14, 4.5), f: q(18, 20, 13, 8, 4) },
  cargo: { s: 'M20 4L23 14 36 21V24L23 21V29L27 33V35L20 33 13 35V33L17 29V21L4 24V21L17 14z', d: 'M2 9H12M28 9H38' },
  braitenberg: { s: q(12, 10, 16, 22, 4), t: 'M15 14L25 28M25 14L15 28', f: o(15, 8, 2.6) + o(25, 8, 2.6) + q(7, 25, 4, 8, 1) + q(29, 25, 4, 8, 1) },
  'membre-fantome': { s: o(20, 8, 4) + 'M20 12V26L15 36M20 26L25 36M20 16L10 23', d: 'M20 16L30 23 31 30' },
  trombones: { s: 'M27 12V27A7 7 0 0 1 13 27V11A5 5 0 0 1 23 11V26A2.6 2.6 0 0 1 17.8 26V14' },
  'separation-pouvoirs': { s: 'M4 12L20 5 36 12M5 34H35', t: 'M9 14V31M20 14V31M31 14V31', f: q(7, 28, 4, 4, .5) + q(18, 28, 4, 4, .5) + q(29, 28, 4, 4, .5) },
  'point-bleu': { s: 'M5 5H35V35H5z', d: 'M22 5L16 35', t: 'M28 5L24 35', f: o(19, 21, 1.7) },
  'abus-de-droit': { s: 'M7 34V14L10 8 13 14V34M17 34V14L20 8 23 14V34M27 34V14L30 8 33 14V34', t: 'M4 24H36' },
  proportionnalite: { s: q(5, 26, 6, 8, 1) + q(14, 20, 6, 14, 1) + q(23, 13, 6, 21, 1), d: 'M4 17H36', f: q(23, 13, 6, 21, 1) },
  'charge-preuve': { s: 'M8 5H26L32 11V35H8zM26 5V11H32', t: 'M13 17H27M13 22H22', f: o(24.500, 28, 3.4) },
  isomorphe: { s: 'M7 8 17 8 12 18zM23 30 33 33 29 21z', d: 'M15 19 22 26', f: o(7, 8, 2.3) + o(17, 8, 2.3) + o(12, 18, 2.3) + o(23, 30, 2.3) + o(33, 33, 2.3) + o(29, 21, 2.3) }
};

const PLAN = {"pos":{"vecteur":[1,0],"distance":[2,0],"projection":[2,1],"moyenne":[1,1],"variance":[0,1],"moyenne-mobile":[2,3],"modele":[1,3],"pente":[1,2],"autosupervise":[0,3],"descente":[0,2],"embedding":[1,4],"patchs":[0,4],"edp":[2,4],"trois-blocs":[1,6],"masquage":[0,6],"jepa-llm":[2,5],"pourquoi-pas-pixels":[1,5],"sortie-masquee":[2,6],"isotrope":[1,8],"sonde":[0,7],"effondrement":[1,7],"gaussienne":[0,8],"sigreg":[2,8],"ema-stop":[2,7],"vjepa":[0,9],"actions":[0,10],"cem":[1,9],"mpc":[1,10],"limites":[2,10],"energie":[2,9]},"r0":[0,2,4,5,7,9],"nt":[1,1,1,1,2,1,2,1,1,1,0],"lanes":[2,2,2,4],"pin":{"modele>embedding":0,"vecteur>embedding":12,"embedding>pourquoi-pas-pixels":0,"autosupervise>pourquoi-pas-pixels":-12,"pourquoi-pas-pixels>trois-blocs":0,"patchs>trois-blocs":-12,"edp>trois-blocs":12,"trois-blocs>effondrement":0,"variance>effondrement":-12,"variance>gaussienne":-12,"moyenne-mobile>ema-stop":12,"masquage>vjepa":-12,"vjepa>actions":0,"energie>mpc":12,"moyenne>pente":0,"moyenne>moyenne-mobile":-12,"distance>projection":0,"distance>energie":12,"gaussienne>cem":-12,"projection>isotrope":12},"tr":{"vecteur@0":0,"distance@0":0,"projection@1":0,"moyenne@1":0,"variance@1":0,"moyenne@2":0,"autosupervise@3":0,"moyenne-mobile@3":0,"vecteur@3":0,"patchs@4":0,"edp@4":0,"autosupervise@4":1,"edp@5":0,"patchs@5":0,"masquage@6":0,"variance@6":1,"moyenne-mobile@6":0,"variance@7":0,"projection@7":0,"masquage@8":0,"gaussienne@8":0,"distance@8":0,"energie@9":0},"nets":[{"a":"modele","adj":["embedding"],"far":[],"side":["autosupervise"]},{"a":"vecteur","adj":[],"far":["embedding"],"side":["distance"],"ch":2,"l":0},{"a":"autosupervise","adj":[],"far":["pourquoi-pas-pixels"],"side":[],"ch":1,"l":1},{"a":"embedding","adj":["pourquoi-pas-pixels"],"far":[],"side":["patchs","edp"]},{"a":"pourquoi-pas-pixels","adj":["trois-blocs"],"far":[],"side":["jepa-llm"]},{"a":"patchs","adj":[],"far":["trois-blocs"],"side":[],"ch":1,"l":0},{"a":"edp","adj":[],"far":["trois-blocs"],"side":[],"ch":3,"l":0},{"a":"trois-blocs","adj":["effondrement"],"far":[],"side":["masquage","sortie-masquee"]},{"a":"variance","adj":[],"far":["effondrement","gaussienne"],"side":[],"ch":0,"l":1},{"a":"effondrement","adj":[],"far":[],"side":["ema-stop","sonde"]},{"a":"moyenne-mobile","adj":[],"far":["ema-stop"],"side":[],"ch":3,"l":1},{"a":"masquage","adj":[],"far":["vjepa"],"side":[],"ch":0,"l":0},{"a":"vjepa","adj":["actions"],"far":[],"side":[]},{"a":"actions","adj":[],"far":[],"side":["mpc"]},{"a":"energie","adj":["mpc"],"far":[],"side":["cem"]},{"a":"mpc","adj":[],"far":[],"side":["limites"]},{"a":"moyenne","adj":["pente"],"far":["moyenne-mobile"],"side":["variance"],"ch":2,"l":1},{"a":"pente","adj":[],"far":[],"side":["descente"]},{"a":"distance","adj":["projection"],"far":["energie"],"side":[],"ch":3,"l":3},{"a":"gaussienne","adj":["cem"],"far":[],"side":["isotrope"]},{"a":"projection","adj":[],"far":["isotrope"],"side":[],"ch":3,"l":2},{"a":"isotrope","adj":[],"far":[],"side":["sigreg"]}]};
const CH = [['Mesurer', ['vecteur', 'distance', 'moyenne', 'variance', 'projection']], ['Apprendre', ['pente', 'descente', 'modele', 'autosupervise', 'moyenne-mobile']], ['Voir', ['embedding', 'patchs', 'edp']], ['Deviner', ['pourquoi-pas-pixels', 'jepa-llm', 'trois-blocs', 'masquage', 'sortie-masquee']], ['Ne pas tricher', ['effondrement', 'ema-stop', 'sonde', 'gaussienne', 'isotrope', 'sigreg']], ['Agir', ['vjepa', 'energie', 'cem', 'actions', 'mpc', 'limites']]];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const picto = id => { const g = GL[id] || GL.plus; return `<svg class="pi" viewBox="0 0 40 40" aria-hidden="true">${['t', 'd', 's', 'f'].map(c => g[c] ? `<path class="${c}" d="${g[c]}"/>` : '').join('')}</svg>`; };
/* la puce : le picto d'une notion dans sa pièce, avec son état */
const puce = (id, k) => `<i class="pu ${k}">${picto(id)}</i>`;
const regle = (n, t) => `<div class="regl" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${n}"><i style="width:${t ? 100 * n / t : 0}%"></i></div>`;

/* c = { k(id), nom(id), dit(id), ok(id), suivant, W } */
function schema(c) {
  const W = c.W, B = W < 330 ? 20 : 26, pas = W < 330 ? 5 : 6.5, HC = 86, { pos, nt, lanes, nets, pin, tr, r0 } = PLAN, R = nt.length;
  const can = lanes.map((n, k) => (k ? 9 : 8) + n * pas), w = Math.floor((W - B - 6 - can.reduce((a, b) => a + b)) / 3), jeu = W < 330 ? .7 : 1;
  const G = [B]; for (let k = 1; k < 4; k++) G[k] = G[k - 1] + can[k - 1] + w;
  const X = x => G[x] + can[x] + w / 2, LX = (k, l) => G[k] + can[k] / 2 + (l - (lanes[k] - 1) / 2) * pas;
  const T = []; let y = 8; for (let r = 0; r < R; r++) { T[r] = y; y += HC + (r === R - 1 ? 8 : 30 + nt[r] * pas + (r0.includes(r + 1) ? 12 : 0)); } const Ht = y;
  const bas = r => T[r] + HC, TY = (g, t) => bas(g) + (T[g + 1] - bas(g) - (r0.includes(g + 1) ? 14 : 0) - (nt[g] - 1) * pas) / 2 + t * pas;
  /* zones : une par chapitre */
  const zones = CH.map(([n, L], i) => { const a = r0[i], z = (r0[i + 1] ?? R) - 1, t = i ? T[a] - 10 : 0, b = z === R - 1 ? Ht : T[z + 1] - 16, f = L.filter(c.ok).length;
    return `<div class="zo" style="top:${t}px;height:${b - t}px"><p><b>${i + 1}</b> ${n} <span>${f}/${L.length}</span></p></div>`; }).join('');
  let fils = '', dessus = '';
  for (const n of nets) { const [cx, r] = pos[n.a], x0 = X(cx), S = [], br = [], P = b => X(pos[b][0]) + (pin[n.a + '>' + b] || 0) * jeu, k = n.a + '@' + r, y0 = k in tr ? TY(r, tr[k]) : bas(r) + 10;
    for (const b of n.side) { const d = pos[b][0] > cx ? 1 : -1; br.push([b, [[x0 + d * w / 2, T[r] + 26], [X(pos[b][0]) - d * w / 2, T[r] + 26]]]); }
    for (const b of n.adj) br.push([b, [[x0, bas(r)], [x0, y0], [P(b), y0], [P(b), T[r + 1]]]]);
    for (const b of n.far) { const q = pos[b][1], g = q - 1, lx = LX(n.ch, n.l), y1 = TY(g, tr[n.a + '@' + g]); br.push([b, [[x0, bas(r)], [x0, y0], [lx, y0], [lx, y1], [P(b), y1], [P(b), T[q]]]]); }
    /* degré de chaque point du réseau : à trois branches ou plus, on pose un point de jonction */
    const seg = br.flatMap(([, p]) => p.slice(1).map((q, i) => [p[i], q]).filter(([a, b]) => Math.hypot(a[0] - b[0], a[1] - b[1]) > .3)), D = new Map();
    for (const p of seg.flat()) { const s = new Set(), e = .3; for (const [a, b] of seg) { const h = Math.abs(a[1] - b[1]) < e; if (h && Math.abs(p[1] - a[1]) < e) { if (Math.min(a[0], b[0]) < p[0] - e && Math.max(a[0], b[0]) > p[0] - e) s.add('g'); if (Math.max(a[0], b[0]) > p[0] + e && Math.min(a[0], b[0]) < p[0] + e) s.add('d'); } if (!h && Math.abs(p[0] - a[0]) < e) { if (Math.min(a[1], b[1]) < p[1] - e && Math.max(a[1], b[1]) > p[1] - e) s.add('h'); if (Math.max(a[1], b[1]) > p[1] + e && Math.min(a[1], b[1]) < p[1] + e) s.add('b'); } } D.set(p.map(v => v.toFixed(1)).join(), [p, s.size]); }
    const deg = p => D.get(p.map(v => v.toFixed(1)).join())?.[1] || 0;
    const tr_ = p => { p = p.filter((q, i) => !i || Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) > .3); let d = 'M' + p[0].map(v => +v.toFixed(1)); for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], z = p[i + 1]; if (!z || deg(b) > 2) { d += 'L' + b.map(v => +v.toFixed(1)); continue; } const u = q => { const l = Math.hypot(q[0] - b[0], q[1] - b[1]), t = Math.min(6, l / 2) / l; return [b[0] + (q[0] - b[0]) * t, b[1] + (q[1] - b[1]) * t].map(v => +v.toFixed(1)); }; d += `L${u(a)}Q${b.map(v => +v.toFixed(1))} ${u(z)}`; } return d; };
    const ds = br.map(([b, p]) => [b, tr_(p), p[p.length - 1], p[0]]), J = [...D.values()].filter(q => q[1] > 2).map(q => `<circle cx="${q[0][0].toFixed(1)}" cy="${q[0][1].toFixed(1)}" r="2.8"/>`).join('');
    fils += `<g class="${c.ok(n.a) ? 'vu' : ''}">${ds.map(q => `<path class="ha" d="${q[1]}"/>`).join('')}${ds.map(q => `<path d="${q[1]}"/>`).join('')}${J}${ds.map(q => `<circle class="br" cx="${q[2][0]}" cy="${q[2][1]}" r="2.2"/><circle class="br" cx="${q[3][0]}" cy="${q[3][1]}" r="2.2"/>`).join('')}</g>`;
    dessus += ds.map(q => `<path data-a="${n.a}" data-b="${q[0]}" d="${q[1]}"/>`).join(''); }
  return `<div class="sch2" style="height:${Ht}px">${zones}<svg class="fil" width="${W}" height="${Ht}" aria-hidden="true">${fils}<g class="des">${dessus}</g></svg>${Object.entries(pos).map(([id, [x, r]]) => `<button class="nd ${c.k(id)}${c.suivant === id ? ' suiv' : ''}${c.hors(id) ? ' hors' : ''}" data-p="${id}" style="left:${X(x) - w / 2}px;top:${T[r]}px;width:${w}px;height:${HC}px" aria-label="${esc(c.nom(id).replace(/\u00ad/g, ''))}, ${c.dit(id)}, ${DOM[c.dom(id)].n}${c.suivant === id ? ', à faire ensuite' : ''}"><em>${DOM[c.dom(id)].t}</em>${picto(id)}<span>${esc(c.nom(id))}</span></button>`).join('')}</div>`;
}
/* les domaines : un repère court, comme sur un schéma électrique */
const DOM = { maths: { t: 'M', n: 'Maths' }, ia: { t: 'IA', n: 'IA' }, penser: { t: 'PE', n: 'Penser' }, sys: { t: 'SY', n: 'Systèmes' }, code: { t: 'IN', n: 'Informatique' }, dp: { t: 'DP', n: 'Design patterns' }, phys: { t: 'PH', n: 'Physique' }, pq: { t: 'PQ', n: 'Post-quantique' }, eco: { t: 'EC', n: 'Économie et jeux' }, theorie: { t: 'TJ', n: 'Théorie des jeux' }, cerveau: { t: 'PS', n: 'Psycho' }, neuro: { t: 'NE', n: 'Neuro' }, vivant: { t: 'VI', n: 'Vivant' }, philo: { t: 'PL', n: 'Philosophie' }, chimie: { t: 'CH', n: 'Chimie' }, droit: { t: 'DR', n: 'Droit' }, robo: { t: 'RO', n: 'Robotique' }, design: { t: 'DE', n: 'Design et jeux' }, lang: { t: 'LA', n: 'Langage' }, rhet: { t: 'RH', n: 'Rhétorique' }, strat: { t: 'ST', n: 'Stratégie' }, cosmos: { t: 'CO', n: 'Cosmos' }, sci: { t: 'MS', n: 'Méthode scientifique' } };
/* la place de chaque mot (3 par ligne) et ses fils : [départ, arrivées]. Une arrivée est à côté, ou sur la ligne d'en dessous. Un mot ajouté le soir prend la première place libre, les autres ne bougent pas. */
const PLACE = {
  theorie: [['point-focal', 'nash', 'ultimatum', 'chasse-cerf', 'donnant-donnant'], [
    ['point-focal', ['nash', 'chasse-cerf']], ['nash', ['ultimatum', 'chasse-cerf']], ['chasse-cerf', ['donnant-donnant']]
  ]],
  maths: [['orthogonal', 'matrice', 'graphe', 'exponentielle', 'logarithme', 'isomorphe', 'correlation', 'bayes', 'simpson', 'regression-moyenne', 'queue-epaisse', 'petit-monde', 'incompletude'], [['regression-moyenne', ['queue-epaisse']], ['orthogonal', ['matrice']], ['matrice', ['graphe']], ['graphe', ['isomorphe']], ['exponentielle', ['logarithme']], ['correlation', ['bayes', 'regression-moyenne']], ['bayes', ['simpson']]]],
  ia: [['surapprentissage', 'neurones', 'latent', 'token', 'attention', 'renforcement', 'hallucination', 'rag', 'agent', 'lecon-amere', 'trombones'], [['agent', ['trombones']], ['neurones', ['surapprentissage', 'latent', 'attention']], ['token', ['attention']], ['hallucination', ['rag']], ['rag', ['agent']], ['renforcement', ['agent']]]],
  code: [['complexite', 'recursif', 'concurrence', 'hachage', 'cache', 'idempotent', 'api', 'couplage', 'dette', 'brooks', 'conway', 'gall', 'cathedrale-bazar'], [['complexite', ['recursif', 'hachage']], ['hachage', ['cache']], ['concurrence', ['idempotent']], ['api', ['couplage']], ['couplage', ['conway', 'dette']]]],
  sys: [['levier', 'retroaction', 'bascule', 'goulot', 'resilience', 'emergence', 'boite-noire', 'redondance', 'antifragile', 'accident-normal', 'stock-flux', 'lisibilite', 'liens-faibles'], [['redondance', ['accident-normal']], ['retroaction', ['levier', 'bascule', 'resilience']], ['levier', ['goulot']], ['bascule', ['emergence']], ['resilience', ['redondance', 'antifragile']]]],
  eco: [['incitation', 'dilemme', 'externalite', 'goodhart', 'cout-opportunite', 'cout-irrecuperable', 'effet-reseau', 'biens-communs', 'jouer-sa-peau', 'parkinson', 'main-invisible', 'destruction-creatrice', 'peter'], [['incitation', ['dilemme', 'goodhart']], ['dilemme', ['externalite']], ['cout-opportunite', ['cout-irrecuperable']]]],
  cerveau: [['biais-confirmation', 'metacognition', 'effet-test', 'survivant', 'charge-cognitive', 'dunning-kruger', 'ancrage', 'halo', 'barnum', 'aversion-perte', 'taux-de-base', 'erreur-planification', 'preuve-sociale', 'marshmallow', 'volonte-epuise', 'dix-mille-heures', 'prison-stanford', 'effet-mozart'], [['taux-de-base', ['erreur-planification']], ['marshmallow', ['volonte-epuise']], ['metacognition', ['biais-confirmation', 'effet-test', 'charge-cognitive', 'dunning-kruger']], ['biais-confirmation', ['survivant']], ['ancrage', ['aversion-perte', 'halo']], ['halo', ['barnum']]]],
  philo: [['ockham', 'falsifiable', 'maieutique', 'thesee', 'chambre-chinoise', 'caverne', 'stoicisme', 'tramway', 'voile-ignorance', 'desir-mimetique', 'panoptique', 'banalite-mal'], [['tramway', ['voile-ignorance']], ['panoptique', ['banalite-mal']], ['falsifiable', ['ockham']], ['maieutique', ['caverne']], ['stoicisme', ['tramway']]]],
  chimie: [['catalyseur', 'equilibre', 0, 'tableau-periodique', 'chiralite'], [['catalyseur', ['equilibre']], ['tableau-periodique', ['chiralite']]]],
  droit: [['jurisprudence', 'abus-de-droit', 'proportionnalite', 'charge-preuve', 'separation-pouvoirs', 'contrat-social'], [['charge-preuve', ['separation-pouvoirs']], ['jurisprudence', ['abus-de-droit', 'charge-preuve']], ['abus-de-droit', ['proportionnalite']]]],
  robo: [['degres-liberte', 'cinematique-inverse', 'derive', 'moravec', 'sim-reel', 'fusion-capteurs', 'braitenberg', 'asimov'], [['degres-liberte', ['cinematique-inverse']], ['derive', ['fusion-capteurs']], ['moravec', ['sim-reel']]]],
  neuro: [['potentiel-action', 'plasticite', 'homoncule', 'dopamine', 'codage-predictif', 'cellules-lieu', 'neurones-miroirs', 'membre-fantome', 'agnosie'], [['potentiel-action', ['plasticite']], ['plasticite', ['homoncule']], ['dopamine', ['codage-predictif']]]],
  design: [[
    'affordance', 'loi-fitts', 'ligne-desir',
    'flow', 'recompense-variable', 'vallee-etrange',
    'paradoxe-choix', 'core-loop', 'metajeu',
    'difficulte', 'grind', 'equilibrage',
    'zeigarnik', 'serie', 'surjustification',
    'dark-pattern', 'pity-timer', 'game-feel',
    'hitbox', 'i-frames', 'coyote-time',
    'elo-mmr', 'rollback', 'procedural',
    'power-creep', 'robinets', 'jeu-emergent'
  ], [
    ['affordance', ['loi-fitts']],
    ['flow', ['recompense-variable']],
    ['core-loop', ['difficulte', 'metajeu', 'grind']],
    ['recompense-variable', ['core-loop']],
    ['metajeu', ['equilibrage']],
    ['difficulte', ['grind']],
    ['grind', ['serie']],
    ['serie', ['zeigarnik', 'surjustification', 'pity-timer']],
    ['dark-pattern', ['pity-timer']],
    ['game-feel', ['coyote-time']],
    ['hitbox', ['i-frames']],
    ['i-frames', ['coyote-time', 'rollback']],
    ['elo-mmr', ['rollback', 'power-creep']],
    ['power-creep', ['robinets']],
    ['procedural', ['jeu-emergent']]
  ]],
  lang: [['implicite', 'polysemie', 'performatif', 'metaphore', 'sapir-whorf'], [['implicite', ['polysemie']], ['metaphore', ['sapir-whorf']]]],
  rhet: [['homme-de-paille', 'faux-dilemme', 'ethos', 'pente-glissante', 'overton'], [['homme-de-paille', ['faux-dilemme', 'pente-glissante']]]],
  strat: [['brouillard', 'ooda', 'reine-rouge', 'innovateur', 'sans-combattre', 'friction', 'craint-aime'], [['brouillard', ['ooda']]]],
  cosmos: [['horizon', 'fermi', 'dyson', 'point-bleu'], [['fermi', ['dyson']]]],
  sci: [['temoin', 'placebo', 'double-aveugle', 'confusion', 'valeur-p', 'reproductibilite', 'paradigme', 'cargo'], [['temoin', ['placebo', 'confusion']], ['placebo', ['double-aveugle']], ['valeur-p', ['reproductibilite']]]],
  vivant: [['adn', 'selection', 'homeostasie', 'meme', 'endosymbiose', 'equilibre-ponctue', 'dunbar'], [['adn', ['selection']], ['selection', ['meme', 'endosymbiose']]]],
  penser: [['abstraction', 'granularite', 0, 'heuristique', 'serendipite', 'mot_contrefactuel', 'chesterton', 'cygne-noir', 'premortem', 'lindy', 'calibration'], [['mot_contrefactuel', ['premortem']], ['cygne-noir', ['lindy']], ['abstraction', ['granularite']], ['heuristique', ['serendipite']], ['serendipite', ['mot_contrefactuel']]]],
  phys: [['entropie', 'thermodynamique', 'resonance', 'inertie', 'energie-phys', 'onde', 0, 'relativite', 'incertitude', 'effet-papillon'], [['thermodynamique', ['entropie', 'resonance', 'energie-phys']], ['resonance', ['onde']], ['energie-phys', ['inertie', 'relativite']], ['onde', ['incertitude']]]],
  dp: [['factory', 'design-pattern', 'observateur', 'strategie', 'adaptateur', 'singleton'], [['design-pattern', ['factory', 'observateur', 'strategie', 'adaptateur', 'singleton']]]],
  pq: [['cle-publique', 'qubit', 'shor', 'lwe', 'reseau', 'recolter', 'kem', 'signature', 'hybride', 0, 0, 'crypto-agilite'], [['cle-publique', ['qubit']], ['qubit', ['shor']], ['shor', ['recolter']], ['recolter', ['reseau']], ['reseau', ['lwe']], ['lwe', ['kem']], ['kem', ['signature']], ['signature', ['hybride']], ['hybride', ['crypto-agilite']]]] };
const COURT = { nash: 'Nash', 'chasse-cerf': 'Chasse au cerf', ultimatum: 'Ultimatum', 'donnant-donnant': 'Donnant-donnant', 'procedural': 'Pro­cé­du­ral', 'robinets': 'Robinets et éviers', 'jeu-emergent': 'Jeu émergent', 'zeigarnik': 'Zeigarnik', 'surjustification': 'Sur­justi­fi­cation', 'dark-pattern': 'Dark pattern', 'difficulte': 'Difficulté', 'equilibrage': 'Équi­li­brage', 'main-invisible': 'Main invisible', 'destruction-creatrice': 'Destruction créatrice', 'peter': 'Principe de Peter', 'liens-faibles': 'Liens faibles', 'dunbar': 'Nombre de Dunbar', 'contrat-social': 'Contrat social', 'sans-combattre': 'Vaincre sans combattre', 'craint-aime': 'Craint ou aimé', 'equilibre-ponctue': 'Équilibre ponctué', 'gall': 'Loi de Gall', 'cathedrale-bazar': 'Cathédrale et bazar', 'asimov': 'Lois d\'Asimov', 'prison-stanford': 'Prison de Stanford', 'paradoxe-choix': 'Paradoxe du choix', 'effet-mozart': 'Effet Mozart', 'cygne-noir': 'Cygne noir', 'queue-epaisse': 'Queue épaisse', 'antifragile': 'Anti\u00adfragile', 'jouer-sa-peau': 'Jouer sa peau', 'lindy': 'Effet Lindy', 'aversion-perte': 'Aversion à la perte', 'taux-de-base': 'Taux de base', 'erreur-planification': 'Erreur de planifi\u00adcation', 'calibration': 'Cali\u00adbration', 'premortem': 'Pré-mortem', 'brooks': 'Loi de Brooks', 'conway': 'Loi de Conway', 'chesterton': 'Barrière de Chesterton', 'lecon-amere': 'Leçon amère', 'lisibilite': 'Lisi\u00adbilité', 'biens-communs': 'Biens communs', 'desir-mimetique': 'Désir mimétique', 'banalite-mal': 'Banalité du mal', 'voile-ignorance': 'Voile d\'ignorance', 'dix-mille-heures': '10 000 heures', 'marshmallow': 'Test du marsh\u00admallow', 'volonte-epuise': 'Volonté qui s\'épuise', 'preuve-sociale': 'Preuve sociale', 'effet-papillon': 'Effet papillon', 'incompletude': 'Incom\u00adplétude', 'petit-monde': 'Petit monde', 'accident-normal': 'Accident normal', 'stock-flux': 'Stock et flux', 'parkinson': 'Loi de Parkinson', 'innovateur': 'Dilemme de l\'inno\u00advateur', 'ethos': 'Ethos, pathos, logos', 'performatif': 'Perfor\u00admatif', 'endosymbiose': 'Endo\u00adsymbiose', 'cargo': 'Culte du cargo', 'braitenberg': 'Véhicules de Braiten\u00adberg', 'membre-fantome': 'Membre fantôme', 'trombones': 'Trom\u00adbones', 'separation-pouvoirs': 'Sépara\u00adtion des pouvoirs', 'point-bleu': 'Point bleu pâle', 'paradigme': 'Para\u00addigme', 'panoptique': 'Panop\u00adtique', moravec: 'Moravec', 'degres-liberte': 'Degrés de liberté', derive: 'Dérive', 'sim-reel': 'Simu\u00adlation au réel', 'fusion-capteurs': 'Fusion de capteurs', 'cinematique-inverse': 'Cinéma\u00adtique inverse', 'codage-predictif': 'Codage pré\u00addictif', 'cellules-lieu': 'Cellules de lieu', dopamine: 'Dopamine', homoncule: 'Homon\u00adcule', 'neurones-miroirs': 'Neurones miroirs', 'potentiel-action': 'Potentiel d\'action', affordance: 'Affor\u00addance', flow: 'Flow', 'vallee-etrange': 'Vallée de l\'étrange', 'ligne-desir': 'Ligne de désir', 'loi-fitts': 'Loi de Fitts', 'recompense-variable': 'Récom\u00adpense variable', 'homme-de-paille': 'Homme de paille', 'faux-dilemme': 'Faux dilemme', 'pente-glissante': 'Pente glissante', overton: 'Fenêtre d\'Overton', implicite: 'Implicite', polysemie: 'Poly\u00adsémie', metaphore: 'Méta\u00adphore', 'sapir-whorf': 'Sapir-Whorf', brouillard: 'Brouillard de guerre', ooda: 'Boucle OODA', 'reine-rouge': 'Reine rouge', fermi: 'Paradoxe de Fermi', horizon: 'Horizon', dyson: 'Sphère de Dyson', placebo: 'Placebo', 'double-aveugle': 'Double aveugle', temoin: 'Groupe témoin', confusion: 'Facteur de confusion', reproductibilite: 'Reproduc\u00adtibilité', 'valeur-p': 'Valeur p', 'dunning-kruger': 'Dunning-Kruger', survivant: 'Biais du survivant', simpson: 'Paradoxe de Simpson', 'regression-moyenne': 'Régres\u00adsion', 'cout-irrecuperable': 'Coût irrécu\u00adpérable', falsifiable: 'Falsi\u00adfiable', maieutique: 'Maïeu\u00adtique', caverne: 'Caverne', 'chambre-chinoise': 'Chambre chinoise', thesee: 'Bateau de Thésée', stoicisme: 'Contrôle', tramway: 'Tramway', catalyseur: 'Cataly\u00adseur', equilibre: 'Équi\u00adlibre', 'tableau-periodique': 'Tableau pério\u00addique', chiralite: 'Chira\u00adlité', jurisprudence: 'Jurispru\u00addence', proportionnalite: 'Propor\u00adtionnalité', 'charge-preuve': 'Charge de la preuve', exponentielle: 'Exponen\u00adtielle', logarithme: 'Loga\u00adrithme', correlation: 'Corré\u00adlation', neurones: 'Réseau de neurones', surapprentissage: 'Surappren\u00adtissage', renforcement: 'Renfor\u00adcement', hallucination: 'Halluci\u00adnation', bascule: 'Point de bascule', emergence: 'Émer\u00adgence', redondance: 'Redon\u00addance', incertitude: 'Incerti\u00adtude', relativite: 'Relati\u00advité', complexite: 'Comple\u00adxité', concurrence: 'Concur\u00adrence', dette: 'Dette technique', dilemme: 'Dilemme du prisonnier', externalite: 'Externa\u00adlité', 'cout-opportunite': 'Coût d\'oppor\u00adtunité', metacognition: 'Méta\u00adcognition', 'biais-confirmation': 'Biais de confir\u00admation', selection: 'Sélection naturelle', homeostasie: 'Homéo\u00adstasie', plasticite: 'Plasti\u00adcité', goulot: 'Goulot', retroaction: 'Rétro\u00adaction', thermodynamique: 'Thermo\u00addynamique', recolter: 'Récolter d\'avance', lwe: 'LWE, avec erreurs', kem: 'Encap\u00adsulation', signature: 'Signature', mot_contrefactuel: 'Contre\u00adfactuel', serendipite: 'Séren\u00addipité', hybride: 'Hybri\u00addation', shor: 'Shor', isomorphe: 'Iso\u00admorphe', abstraction: 'Abs\u00adtraction', idempotent: 'Idem\u00adpotent' };
/* une planche : les mots d'un domaine, câblés. c = { W, k(id), dit(id), nom(m), lien(m), num } */
function planche(d, L, c) {
  const [pl, fx] = PLACE[d] || [[], []], ici = new Map(L.map(m => [m.id, m])), S = pl.map(id => ici.has(id) ? id : 0), W = c.W, H = 86, gy = 30, gx = W < 330 ? 16 : 22, w = Math.floor((W - 24 - 2 * gx) / 3), libre = i => !(d === 'pq' && i < pl.length);
  for (const m of L) if (!pl.includes(m.id)) { let i = S.findIndex((x, i) => !x && libre(i)); if (i < 0) i = S.length; S[i] = m.id; }
  while (S.length && !S[S.length - 1]) S.pop();
  const R = Math.ceil(S.length / 3), pos = new Map(); S.forEach((id, i) => id && pos.set(id, [i % 3, Math.floor(i / 3)]));
  const X = x => 12 + x * (w + gx) + w / 2, T = r => 12 + r * (H + gy), nets = fx.filter(n => pos.has(n[0])).map(([a, b]) => [a, b.filter(x => pos.has(x))]), deja = new Set(nets.flatMap(([a, B]) => B.flatMap(b => [a + b, b + a])));
  /* un mot du soir se branche tout seul sur un voisin auquel il est relié */
  for (const m of L) if (!pl.includes(m.id)) for (const b of c.lien(m)) if (pos.has(b) && !deja.has(m.id + b)) { const p = pos.get(m.id), q = pos.get(b), cote = p[1] === q[1] && Math.abs(p[0] - q[0]) === 1, bas = p[0] === q[0] && Math.abs(p[1] - q[1]) === 1; if (cote || bas) { nets.push(p[1] > q[1] ? [b, [m.id]] : [m.id, [b]]); deja.add(m.id + b).add(b + m.id); } }
  const rd = (x, y) => `<circle class="br" cx="${x}" cy="${y}" r="2.2"/>`, fils = nets.filter(n => n[1].length).map(([a, B]) => { const [x, r] = pos.get(a), sous = B.filter(b => pos.get(b)[1] > r), y0 = T(r) + H, ym = y0 + gy / 2, y1 = T(r + 1); let s = '';
    for (const b of B) if (!sous.includes(b)) { const t = pos.get(b)[0] > x ? 1 : -1, x0 = X(x) + t * w / 2, x1 = X(pos.get(b)[0]) - t * w / 2, y = T(r) + 26; s += `<path d="M${x0} ${y}H${x1}"/>` + rd(x0, y) + rd(x1, y); }
    for (const b of sous) { const q = X(pos.get(b)[0]), p = X(x); s += q === p ? `<path d="M${p} ${y0}V${y1}"/>` : `<path d="M${p} ${y0}V${ym}H${q + (q > p ? -6 : 6)}Q${q} ${ym} ${q} ${ym + 6}V${y1}"/>`; s += rd(q, y1); }
    if (sous.length) s += rd(X(x), y0); if (sous.length > 1) s += `<circle cx="${X(x)}" cy="${ym}" r="2.8"/>`;
    return `<g class="${['compris', 'solide'].includes(c.k(a)) ? 'vu' : ''}">${s}</g>`; }).join('');
  const Ht = T(R - 1) + H + 12;
  return `<div class="plc" style="height:${Ht}px"><svg class="fil" width="${W}" height="${Ht}" aria-hidden="true">${fils}</svg>${[...pos].sort((a, b) => S.indexOf(a[0]) - S.indexOf(b[0])).map(([id, [x, r]]) => { const n = c.num?.(id); return `<button class="nd ${c.k(id)}" data-w="${esc(id)}" style="left:${X(x) - w / 2}px;top:${T(r)}px;width:${w}px;height:${H}px" aria-label="${n ? n + ', ' : ''}${esc(ici.get(id).fr)}, ${c.dit(id)}">${n ? `<em>${n}</em>` : ''}${picto(ici.get(id).ic || 'mot')}<span lang="fr">${esc(COURT[id] || ici.get(id).fr.replace(/\s*\(.*$/, '').replace(/^./, x => x.toUpperCase()))}</span></button>`; }).join('')}</div>`;
}
return { picto, puce, regle, schema, planche, DOM, CH, chapitre: id => CH.findIndex(c => c[1].includes(id)) };
})();

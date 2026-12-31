/* L'usine : fait tourner une machine écrite par Claude. Son code vit dans un worker, sans accès à la page ;
   il renvoie un dessin, dont on ne garde que des formes simples. */
let base = null;
const lis = f => fetch(f).then(r => { if (!r.ok) throw Error(f); return r.text(); });
async function socleCode() {
  if (base) return base;
  const [kit, at] = await Promise.all([lis('iso-kit.js'), lis('atelier.js')]), noms = [...kit.matchAll(/^export (?:const|function) (\w+)/gm)].map(m => m[1]);
  return base = `'use strict';for(const n of ['fetch','XMLHttpRequest','WebSocket','EventSource','importScripts','indexedDB','caches','BroadcastChannel','Worker','navigator'])try{Object.defineProperty(self,n,{value:undefined})}catch(e){}
const k=(()=>{${kit.replace(/^export /gm, '')}\nreturn{${noms.join(',')}}})();\n${at}\n`;
}
const HOTE = `
;let r={},P,H,etat;const num=(v,d)=>Number.isFinite(+v)?+v:d;
function rends(bouge){const svg=String(machine.dessine(etat,r,P));if(/NaN|Infinity|undefined/.test(svg))throw Error('Le dessin contient une valeur invalide (NaN, Infinity ou undefined).');if(svg.length>6e5)throw Error('Dessin trop lourd.');postMessage({svg,lecture:machine.lecture?String(machine.lecture(etat,r)):'',bouge:!!bouge})}
onmessage=({data:d})=>{try{
 if(d.t==='init'){if(typeof machine!=='object'||!machine||typeof machine.dessine!=='function')throw Error('machine.dessine manque.');const c=machine.cadrage||{};H=Math.min(420,Math.max(160,num(c.hauteur,280)));P=k.fitProjection(c.points||[[-120,-60,-15],[120,-60,-15],[120,60,-15],[-120,60,-15],[0,0,80]],360,H,{pad:8,azimuth:Math.min(75,Math.max(35,num(c.azimut,55))),elevation:Math.min(50,Math.max(18,num(c.elevation,30)))});etat=JSON.parse(JSON.stringify(machine.etat||{}));
  const R=(machine.reglages||[]).slice(0,4).map((q,i)=>({id:'r'+i,cle:String(q.id),nom:String(q.nom),min:num(q.min,0),max:num(q.max,1),pas:num(q.pas,.01),valeur:num(q.valeur,0)})),B=(machine.boutons||[]).slice(0,3).map(q=>({cle:String(q.id),nom:String(q.nom)}));R.forEach(q=>r[q.cle]=q.valeur);postMessage({titre:String(machine.titre||'Machine'),explication:String(machine.explication||''),H,R,B});rends(machine.pas?1:0)}
 if(d.t==='regle'){r[d.cle]=d.v;rends(1)}
 if(d.t==='bouton'){machine.appuie&&machine.appuie(d.cle,etat,r);rends(1)}
 if(d.t==='pas'){rends(machine.pas?machine.pas(Math.min(d.dt,.05),etat,r):0)}
}catch(e){postMessage({erreur:String(e&&e.message||e)})}};`;
const BAL = new Set(['g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon', 'text']), ATT = new Set(['class', 'd', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'width', 'height', 'points', 'transform', 'opacity', 'font-size', 'text-anchor', 'data-tone', 'data-shade', 'data-lit', 'data-seamless']);
function propre(svg) {
  const doc = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${svg}</svg>`, 'image/svg+xml'); if (doc.querySelector('parsererror')) throw Error('Le dessin est mal formé.');
  for (const e of [...doc.documentElement.querySelectorAll('*')]) { if (!BAL.has(e.localName)) { e.remove(); continue; } for (const a of [...e.attributes]) if (!ATT.has(a.name)) e.removeAttribute(a.name); }
  return [...doc.documentElement.childNodes].map(n => document.importNode(n, true));
}
const ech = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), gras = t => ech(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').replace(/ ([:;?!%])/g, '\u00a0$1');
/* promesse tenue au premier dessin, rejetée si le code plante ou tourne en rond */
export async function tourne(b, code, { apercu = 0, surErreur } = {}) {
  const url = URL.createObjectURL(new Blob([await socleCode(), 'let machine;\n{', code, '\n}', HOTE], { type: 'text/javascript' })), w = new Worker(url);
  return new Promise((ok, ko) => {
    let pret = 0, garde = 0, att = 0, der = 0, suite = null, svgE, info = {}; const q = s => b.querySelector(s);
    const fin = m => { clearTimeout(garde); w.terminate(); URL.revokeObjectURL(url); if (!pret) ko(Error(m)); else surErreur?.(m); };
    const dis = m => { if (att) { suite = m.t === 'pas' && suite ? suite : m; return; } att = 1; clearTimeout(garde); garde = setTimeout(() => fin('Le code tourne en rond.'), pret ? 1500 : 5000); w.postMessage(m); };
    const image = n => { if (!b.isConnected && !apercu) { clearTimeout(garde); w.terminate(); return; } const dt = der ? (n - der) / 1000 : .016; der = n; dis({ t: 'pas', dt }); };
    w.onerror = e => { e.preventDefault(); fin(e.message || 'Le code ne se lit pas.'); };
    w.onmessage = ({ data: d }) => { try {
      if (d.erreur) return fin(d.erreur);
      if (d.R) { info = d; b.innerHTML = `<figure class="iso mch"><svg class="iso-svg" viewBox="0 0 360 ${d.H}" role="img" aria-label="${ech(d.titre + '. ' + d.explication)}"></svg>${apercu ? '' : `<p class="lu" role="status"></p><div class="cmd">${d.R.map(x => `<label>${ech(x.nom)}<input type="range" data-r="${x.id}" min="${x.min}" max="${x.max}" step="${x.pas}" value="${x.valeur}"></label>`).join('')}${d.B.length ? `<div class="${d.B.length === 3 ? 'trois' : d.B.length === 2 ? 'deux' : ''}">${d.B.map((x, i) => `<button type="button" data-b="${i}"${d.B.length === 1 ? ' style="width:100%"' : ''}>${ech(x.nom)}</button>`).join('')}</div>` : ''}</div><figcaption>${gras(d.explication)}</figcaption>`}</figure>`; svgE = q('svg');
        d.R.forEach(x => { const e = q(`[data-r="${x.id}"]`); if (e) e.oninput = () => dis({ t: 'regle', cle: x.cle, v: +e.value }); }); d.B.forEach((x, i) => { const e = q(`[data-b="${i}"]`); if (e) e.onclick = () => { der = 0; dis({ t: 'bouton', cle: x.cle }); }; }); return; }
      att = 0; clearTimeout(garde); svgE.replaceChildren(...propre(d.svg)); if (q('.lu')) { const t = gras(d.lecture); if (q('.lu').innerHTML !== t) q('.lu').innerHTML = t; }
      if (!pret) { pret = 1; ok({ titre: info.titre, explication: info.explication, arrete: () => { clearTimeout(garde); w.terminate(); } }); if (apercu) { w.terminate(); return; } }
      if (suite) { const m = suite; suite = null; dis(m); } else if (d.bouge) requestAnimationFrame(image); else der = 0;
    } catch (e) { fin(e.message); } };
    dis({ t: 'init' });
  });
}
export const exemple = () => lis('exemple.js');
/* le mode d'emploi donné à Claude */
export async function consigne() { return `Tu fabriques une petite machine interactive, dessinée en 3D isométrique, qui fait COMPRENDRE une idée en la manipulant. L'objet est l'explication : pas de boîtes avec des flèches, un vrai objet d'atelier dont le mouvement EST l'idée. Tous les nombres affichés sont calculés, jamais inventés.

TU ÉCRIS du JavaScript simple qui affecte la variable machine (déjà déclarée) :
machine = {
  titre, explication,            // 6 mots maximum ; 2 phrases simples maximum
  cadrage: { points: [[x,y,z],...], azimut: 40 à 70, elevation: 22 à 42, hauteur: 200 à 340 },   // points : tous les extrêmes de la machine
  reglages: [{ id, nom, min, max, pas, valeur }],     // 0 à 3 curseurs
  boutons: [{ id, nom }],                             // 0 à 3
  etat: { ... },                                      // données JSON
  appuie(id, etat, r) { },                            // facultatif, modifie etat
  pas(dt, etat, r) { return true; },                  // facultatif, animation : renvoie true tant que ça bouge
  dessine(etat, r, P) { return svg; },                // une chaîne, dessinée de l'arrière vers l'avant
  lecture(etat, r) { return 'texte **gras**'; }       // une ou deux phrases courtes, avec les vrais nombres
}
r contient la valeur des curseurs par id.

LE MONDE : x et y au sol, z vers le haut, unités d'environ 1 pixel. Une machine tient dans x de -120 à 120, y de -60 à 60, z de 0 à 150. Le lecteur regarde depuis les grands x et les grands y : ce qui a un grand x + y est DEVANT et se dessine APRÈS. Dessine : socle, puis le reste par profondeur (aide : range).

LES PIÈCES (P en premier) : socle(P,x,y,largeur,profondeur) dessus à z=0 ; reglette(P,x0,x1,y,pas) ; boite(P,x,y,z,w,d,h,rayon) ; cylindre(P,x,y,z,r,h) ; bille(P,x,y,z,r) ; tige(P,[x,y,z],[x,y,z]) barre épaisse ; trait(P,a,b) ; rayon(P,a,b) pointillé ; courbe(P,[[x,y,z],...]) ; plaque(P,[4 points],ombre 0 à 3) ; texte(P,x,y,z,'mot',taille) gravé à plat, 1 à 3 lettres ; couleur('bleu'|'rouge'|'jaune', svg) ; range(P,[{x,y,z,svg},...]) trie par profondeur ; nombre(v, décimales).
Le reste reste gris. La couleur ne sert qu'à ce qu'il faut regarder.

RÈGLES : pas de réseau, pas de DOM, pas d'import, pas de boucle infinie. 60 pièces maximum par dessin. Aucune valeur NaN. Les valeurs au repos doivent déjà montrer quelque chose. Français simple, sans tiret long.

EXEMPLE COMPLET
${await exemple()}

Réponds avec un seul bloc de code \`\`\`js et rien d'autre.`; }
export const extrait = t => { const m = String(t).match(/```(?:js|javascript)?\s*\n([\s\S]*?)```/); return (m ? m[1] : t).trim(); };

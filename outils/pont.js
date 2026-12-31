// node outils/pont.js · Toutes les combinaisons de réponses, sans navigateur ni données privées.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const app = f => readFileSync(join(__dirname, '../app', f), 'utf8');
const ctx = vm.createContext({ window: {} });
for (const [,f] of app('index.html').matchAll(/<script src="([a-z-]+\.js)"><\/script>/g)) {
  if (!['arbre.js','machines.js','usine.js','exemple.js','estime.js','points.js'].includes(f))
    vm.runInContext(app(f),ctx,{filename:f});
}
const { PONT, MOTS, JEU } = ctx.window;
const clefs = new Set();
let essais = 0;
for(let j=0;j<PONT.parcours.length;j++){
  const d = new Date(Date.UTC(2026,0,1+j)).toISOString().slice(0,10);
  const a = PONT.etat(d);
  assert(!clefs.has(a.p.cle));
  clefs.add(a.p.cle);
  assert.equal(new Set(a.p.ids).size,3);
  assert(new Set(a.p.ids.map(id=>MOTS.find(m=>m.id===id).cat||'penser')).size>1,a.p.nom);
  function verifie(etat, total) {
    assert.equal(etat.z,total);
    if(etat.termine){
      assert.equal(PONT.repond(etat,true,JEU.PTS),null);
      assert.equal(etat.jeu.length,3);
      assert.equal(total,etat.juste*JEU.PTS.pont+etat.repris*JEU.PTS.reprise);
      essais++;
      return;
    }
    const q=PONT.question(etat,MOTS,d);
    assert.equal(new Set(q.choix.map(c=>c.texte)).size,3);
    assert.equal(q.choix.filter(c=>c.bon).length,1);
    assert.equal(q.choix.find(c=>c.bon).texte,etat.revanche?q.m.fr:q.m.choix[0]);
    assert(q.explication);
    assert.deepEqual(PONT.question(etat,MOTS,d),q);
    for(const ok of [true,false]){
      const e=PONT.repond(etat,ok,JEU.PTS);
      const suite=PONT.etat(d,JSON.parse(JSON.stringify(e)));
      assert.equal(suite.p.cle,etat.p.cle);
      assert.equal(suite.jeu[etat.i],ok?etat.revanche?'R':'J':etat.revanche?'F':'E');
      verifie(suite,total+(ok?etat.revanche?JEU.PTS.reprise:JEU.PTS.pont:0));
    }
  }
  verifie(a,0);
}
assert.equal(essais,27*clefs.size);
console.log(clefs.size,'ponts,',essais,'parties complètes vérifiées.');

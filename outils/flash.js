// node outils/flash.js · Rotation et corrections sur les fiches publiques.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const w={};
w.window=w;
vm.createContext(w);
for(const f of ['mots','pq','plus','idees','horizons','livres','classiques','jeux','theorie','flash'])
  vm.runInContext(fs.readFileSync(__dirname+'/../app/'+f+'.js','utf8'),w);
const {etat,tire}=w.FLASH;
const jour='2028-02-29',mots=w.MOTS;
const options={mots,duJour:mots[7].id,dus:new Set([mots[1].id]),acquis:id=>id===mots[3].id,illustrable:m=>!!m.viz};
const e=etat(jour);
assert.equal(tire(e,options).mot.id,options.duJour);
assert.equal(tire(e,options).mot.id,mots[1].id);
assert.equal(tire(e,options).mot.id,mots[3].id);
console.log('ok Mot du jour puis mot à revoir et mot connu');
for(const mode of ['quiz','lecture','visuel','alternance']){
  let s=etat(jour),ordre=[];
  for(let i=0;i<2*mots.length;i++){
    s=etat(jour,JSON.parse(JSON.stringify(s)));
    s.mode=mode==='alternance'?['lecture','visuel','quiz'][i%3]:mode;
    const c=tire(s,options);
    ordre.push(c.mot.id);
    assert.equal(c.mode,s.mode);
    if(s.mode==='lecture')assert.equal(c.choix,undefined);
    else{
      assert.equal(new Set(c.choix).size,2);
      if(c.binaire)assert.equal(c.choix[c.bon],c.proposition===c.mot.fr?'Vrai':'Faux');
      else assert.equal(c.choix[c.bon],c.mot.fr);
      if(mode==='quiz')assert.equal(c.binaire,i%2===1);
    }
    if(s.mode==='visuel')assert.ok(c.mot.viz);
  }
  assert.equal(new Set(ordre.slice(0,mots.length)).size,mots.length);
  assert.deepEqual(ordre.slice(0,mots.length),ordre.slice(mots.length));
  assert.equal(s.vus.length,mots.length);
  const lendemain=etat('2028-03-01',s);
  assert.equal(lendemain.mode,s.mode);
  assert.equal(lendemain.vus.length,0);
  assert.equal(tire(lendemain,options).mot.id,options.duJour);
  console.log('ok',mode,ordre.length,'tirages, rechargements et changement de date');
}
const s=etat(jour,{jour,mode:'inconnu',vus:42});
assert.equal(s.mode,'quiz');
s.mode='visuel';
const prive={fr:'Exemple fictif',id:'mot_essai',sens:'Sans illustration.'};
const d={...options,mots:[prive,mots[0],mots[1]],duJour:prive.id};
assert.equal(tire(s,d).mot.id,mots[1].id);
assert.equal(tire(s,d).mot.id,mots[0].id);
s.mode='lecture';
assert.equal(tire(s,d).mot.id,prive.id);
assert.equal(tire(s,{...options,mots:[]}),null);
console.log('ok Préférences invalides, mot sans maquette et liste vide');

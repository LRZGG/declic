// node outils/solo.js · Comptes et dates fictifs, sans accès à une base.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const w={}; w.window=w;vm.createContext(w);
for(const f of ['solo','jeu','cas','insignes','profil'])vm.runInContext(fs.readFileSync(__dirname+'/../app/'+f+'.js','utf8'),w);
const {JEU,SOLO,CAS}=w;
const date=s=>Date.parse(s+'T12:00Z'),plus=(s,j)=>new Date(date(s)+864e5*j).toISOString().slice(0,10),gap=(a,b)=>(date(b)-date(a))/864e5;
const t='2028-03-31',base=()=>({jours:new Map(),cartes:[],appris:[],notions:[],boss:{},aujourdhui:t,plus,gap});
const mot=(id,dom='theorie',solo=1)=>({id,dom,solo,s:2,l:[]});
const rempli=n=>Array.from({length:n},(_,i)=>mot('m'+i));
const joue=o=>JEU.calcul(o);
const note=(o,d,k,x)=>{if(!o.jours.has(d))o.jours.set(d,new Map());o.jours.get(d).set(k,x)};
function verifie(nom,essai){essai();console.log('ok',nom)}
verifie('Ancien journal conservé, nouveaux tarifs et paris',()=>{
  const o=base();
  note(o,t,'a',{r:3,b:2,m:1,l:1,x:'juste',p:-4,z:30});
  assert.equal(joue(o).points,3+4+1+2+15-4+30);
  assert.equal(JEU.valeur({r:1,b:1,b5:1,m:1,m2:1,val:20}),27);
  assert.equal(JEU.valeur({r:2,sr:1}),1);
  assert.equal(JEU.valeur({r:1,...JEU.mise(2,false,false,0)}),0);
  assert.equal(JEU.valeur(JEU.mise(2,true,false,3)),3);
  assert.equal(JEU.PTS.quete*3+JEU.PTS.trois,20);
  assert.equal(JEU.fois(10),1.5);
  assert.equal(JEU.bonus(10)+JEU.bonus(11),5);
  assert.equal(JEU.niveau(900).l,10);
});
verifie('Aucun historique, puis notion apprise et rang conservé',()=>{
  const o=base();assert.equal(joue(o).rang,'Novice IV');
  const h=joue(o).historique;assert.equal(SOLO.comparaison(h,'mots').y,null);
  o.notions=rempli(100);
  assert.equal(joue(o).r,1);
  o.notions.forEach(n=>n.solo=0);
  assert.equal(joue(o).r,3);
  assert.equal(joue(o).D.get('theorie').boss,'expert');
  o.notions.forEach(n=>n.solo=1);
  note(o,t,'_grade_theorie',{grade:3});
  assert.equal(joue(o).D.get('theorie').r,3);
});
verifie('Les promotions exigent une preuve, les rappels doivent être distincts',()=>{
  const o=base();o.notions=rempli(100);
  for(let i=0;i<10;i++)note(o,t,'m'+i,{r:1,b:1,x:'juste'});
  assert.equal(joue(o).solo.total.epreuve,2);
  note(o,t,'_oral_tous',{test:2});
  assert.equal(joue(o).r,2);
  assert.equal(joue(o).solo.total.epreuve,0);
  for(let i=0;i<5;i++)note(o,t,'m'+i,{lointain:1,x:'juste',r:1,b:1});
  assert.equal(joue(o).solo.total.epreuve,3);
  note(o,t,'_oral_tous',{test:3});
  assert.equal(joue(o).r,3);
});
verifie('Cas pratique, boss final, prestige et seuil de 30 jours',()=>{
  const o=base();o.notions=rempli(5);o.boss.theorie={g:1};
  const z=()=>joue(o).D.get('theorie');
  assert.equal(z().boss,'');
  note(o,t,'_cas_theorie',{cas:1,z:30});assert.equal(z().boss,'maitre');
  for(let i=1;i<=5;i++){
    o.boss.theorie={g:1,m:i,d:plus(t,-29)};
    assert.equal(z().boss,'');assert.equal(z().r,5);assert.equal(z().et,i-1);assert.equal(z().div,Math.min(i-1,3));
    o.boss.theorie.d=plus(t,-30);assert.equal(z().boss,'etoile');
  }
});
verifie('Une forme qui baisse laisse le titre intact',()=>{
  const o=base();o.notions=[mot('a')];o.boss.theorie={g:1};
  o.cartes=[{mo:'a',n:1,g:3,due:plus(t,1),last:t}];
  assert.equal(joue(o).solo.total.aJour,1);o.aujourdhui=plus(t,1);
  assert.equal(joue(o).solo.total.aJour,0);assert.equal(joue(o).D.get('theorie').r,4);
});
verifie('Chaque domaine a un cas et un groupe, les cinq profils sont accessibles',()=>{
  assert.equal(Object.keys(CAS).length,JEU.RANGES.flat().length);
  for(const d of JEU.RANGES.flat()){
    assert.equal(CAS[d].length,5);assert.equal(new Set(CAS[d]).size,5);
    assert.equal(SOLO.profils.filter(p=>p[2].includes(d)).length,1);
  }
  for(let i=0;i<4;i++){const o=base();o.notions=[mot('a',SOLO.profils[i][2][0])];assert.equal(joue(o).solo.identite.id,i)}
  const o=base();o.notions=JEU.RANGES.flatMap(([k])=>rempli(5).map((n,i)=>mot(k+i,k,0)));
  assert.equal(joue(o).solo.identite.id,4);
});
verifie('Comparaison par jour, lundi, dimanche, mois bissextile et record',()=>{
  const o=base();o.aujourdhui='2028-01-03';
  o.appris=[{id:'mt_a',k:'mt',d:'2027-12-27'},{id:'mt_b',k:'mt',d:'2027-12-30'},{id:'pt_une',k:'pt',d:'2028-01-03'}];
  const comp=(mode,mesure='mots')=>SOLO.comparaison(joue(o).historique,mesure,mode);
  assert.equal(comp().nb,1);assert.equal(comp().x,0);assert.equal(comp().y,1);
  assert.equal(comp().lignes[1].x,null);
  assert.equal(comp('record').meilleur[1].mots,2);
  assert.equal(comp('semaine','lecons').x,1);
  o.aujourdhui='2028-01-09';assert.equal(comp().y,2);
  o.aujourdhui=t;assert.equal(comp('mois').nb,29);assert.equal(comp('mois').lignes[28].avant,'2028-02-29');
});
verifie('24 dessins, titres et divisions',()=>{
  for(let r=0;r<6;r++)for(let d=0;d<4;d++){
    const svg=w.INSIGNES.blason(r,d);assert.ok(svg.includes('<svg'));assert.ok(!/undefined|NaN/.test(svg));
  }
});
verifie('Cinq emblèmes de classe distincts',()=>{
  const dessins=SOLO.profils.map((_,i)=>w.INSIGNES.icone(i));
  assert.equal(new Set(dessins).size,5);
  for(const dessin of dessins){
    assert.ok(dessin.startsWith('<svg'));
    assert.ok(!/undefined|NaN|Infinity/.test(dessin));
  }
});

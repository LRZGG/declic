/* Progression solo. Fonctions sans accès au stockage ou à l'interface. */
window.SOLO=(()=>{
const divisions=['IV','III','II','I'];
const profils=[
  ['Le Stratège','Relier les choix et leurs conséquences.',['theorie','eco','strat','cerveau']],
  ['L’Architecte','Assembler des systèmes qui tiennent.',['sys','code','dp','ia','robo','pq']],
  ['Le Chercheur','Mettre les intuitions à l’épreuve.',['sci','maths','phys','chimie','cosmos','neuro','vivant']],
  ['Le Créateur','Concevoir, jouer et transmettre.',['design','lang','rhet','penser','philo','droit']],
  ['Le Polymathe','Faire dialoguer les six familles.',[]]
];
function identite(D,familles){
  const compte=d=>{const z=D.get(d);return z?z.n+z.ex+z.long+z.cas:0};
  const poids=profils.slice(0,4).map(p=>p[2].reduce((s,d)=>s+compte(d),0));
  const top=Math.max(...poids), large=familles.filter(f=>f.some(d=>D.get(d)?.r>=2)).length;
  return {poids,large,id:large===familles.length?4:top?poids.indexOf(top):-1};
}
// Les preuves s'accumulent. La forme, elle, varie selon les échéances des cartes.
function preuves(o){
  const parId=new Map(), examens=new Map(), acquis=new Map();
  function ligne(id){
    if(!parId.has(id))parId.set(id,{rappel:0,ex:0,long:0,cas:0,aJour:0,vues:0,retard:0});
    return parId.get(id);
  }
  for(const [d,m] of o.jours)for(const [id,x] of m){
    if(id.startsWith('_grade_')){const k=id.slice(7);acquis.set(k,Math.max(acquis.get(k)||0,x.grade||0));continue}
    if(id.startsWith('_oral_')){const k=id.slice(6);examens.set(k,Math.max(examens.get(k)||0,x.test||0));continue}
    const p=ligne(id);
    if(x.b)p.rappel=1;
    if(x.x==='juste'||x.val>=20)p.ex=1;
    if(x.lointain)p.long=1;
    if(x.cas)p.cas=1;
  }
  for(const c of o.cartes){
    const p=ligne(c.mo||c.p);
    if(c.due<=o.aujourdhui)p.retard++;
    if(!c.n)continue;
    p.vues++;
    if(c.g>=3){
      p.rappel=1;
      if(c.due>o.aujourdhui)p.aJour++;
    }
  }
  function resume(liste){
    const z={t:liste.length,n:0,avant:0,ex:0,rappel:0,long:0,cas:0,aJour:0,vues:0,retard:0};
    for(const n of liste)if(n.s>1){
      z.n++;
      if(!n.solo)z.avant++;
      const p=ligne(n.id);
      if(n.s>3||n.explique)p.ex=1;
      for(const k in p)z[k]+=p[k];
    }
    return z;
  }
  return {resume,examens,acquis,parId};
}
// Un rang acquis reste un plancher, même si le catalogue s'agrandit.
function grade(z,k,M,preuves,boss,noms,global=false){
  const {examens,acquis}=preuves, ancien=M.reduce((r,n,i)=>z.avant>=n?i:r,-1);
  const acquisAvant=global?(z.anciensMaitres>=5?5:z.anciensExperts>=5?4:ancien):boss.m?5:boss.g?4:ancien;
  const plancher=Math.max(acquisAvant,acquis.get(k)??-1);
  const test=examens.get(k)||0;
  const besoin=(lib,v,but,type,base=0)=>({lib,v,but,type,base});
  const niveaux=M.map((n,i)=>[besoin('Notions apprises',z.n,n,'apprendre',M[i-1]||0)]);
  niveaux[2].push(besoin('Notions rappelées',z.rappel,global?10:2,'rappel'));
  niveaux[3].push(besoin('Explications justes',z.ex,global?10:2,'ex'),besoin('Rappels après 21 jours',z.long,global?5:1,'long'));
  if(global){
    niveaux.push([besoin('Domaines Expert',z.experts,5,'domaines')],[besoin('Domaines Maître',z.maitres,5,'domaines')]);
    niveaux.push([besoin('Étoiles de prestige',z.et,3,'domaines')]);
  }else{
    niveaux.push([besoin('Boss réussi',+!!boss.g,1,'boss')],[
      besoin('Notions apprises',z.n,z.t,'apprendre',M[3]),besoin('Cas pratique réussi',z.cas,1,'cas'),besoin('Boss final réussi',+!!boss.m,1,'boss')
    ],[besoin('Étoiles de prestige',z.et,3,'boss')]);
  }
  // Pour les rangs intermédiaires, une épreuve courte valide les acquis.
  let r=plancher;
  while(r<5&&niveaux[r+1].every(b=>b.v>=b.but)&&(![2,3].includes(r+1)||test>=r+1))r++;
  const buts=niveaux[r+1], pret=buts.every(b=>b.v>=b.but);
  const epreuve=pret&&(r===1||r===2)?r+1:0;
  const part=b=>b.v>=b.but?1:Math.max(0,(b.v-b.base)/(b.but-b.base));
  let f=buts.reduce((s,b)=>s+part(b),0)/buts.length;
  if(r===1||r===2)f*=.95;
  if(r===3&&!global){
    // Le boss reste accessible dès Performant. Les trois repères mesurent la préparation.
    buts.unshift(besoin('Notions apprises',z.n,z.t,'apprendre'),besoin('Rappels après 21 jours',z.long,2,'long'),besoin('Explications justes',z.ex,3,'ex'));
    f=buts.reduce((s,b)=>s+part(b),0)/buts.length;
  }
  if(r===5)f=Math.min(1,z.et/3);
  const div=r===5?Math.min(z.et,3):Math.min(3,Math.floor(f*4));
  const nom=r<0?'':noms[r]+' '+divisions[div], cible=r<5?noms[r+1]:'Prestige';
  const suivant=buts.find(b=>b.v<b.but);
  const vers=r===3&&!global?'Le boss est disponible':epreuve?'Épreuve de promotion disponible':suivant?suivant.lib+' · '+suivant.v+' / '+suivant.but:'Prestige confirmé';
  return Object.assign(z,{r,div,nom,cible,buts,epreuve,vers,pct:Math.floor(100*f),but:[0,1,vers]});
}
function calcule(o,M,glob,noms,familles){
  const p=preuves(o),D=new Map(),groupes=new Map();
  for(const x of o.notions){
    if(!groupes.has(x.dom))groupes.set(x.dom,[]);
    groupes.get(x.dom).push(x);
  }
  const total=p.resume(o.notions);
  Object.assign(total,{experts:0,maitres:0,anciensExperts:0,anciensMaitres:0,et:0});
  for(const [k,L]of groupes){
    const b=o.boss[k]||{}, z=p.resume(L);
    z.et=Math.max(0,(b.m||0)-1);
    z.cas=p.parId.get('_cas_'+k)?.cas||0;
    grade(z,k,M(z.t),p,b,noms);
    z.repos=b.p===o.aujourdhui;
    z.attente=z.r===5&&b.d?Math.max(0,30-o.gap(b.d,o.aujourdhui)):0;
    z.boss=z.r===3?'expert':z.n===z.t&&z.r===4&&z.cas?'maitre':z.n===z.t&&z.r===5&&!z.attente?'etoile':'';
    if(z.r>=4){total.experts++;if(!b.soloG)total.anciensExperts++}
    if(z.r>=5){total.maitres++;if(!b.soloM)total.anciensMaitres++}
    total.et+=z.et;
    D.set(k,z);
  }
  grade(total,'tous',glob,p,{},noms,true);
  return {D,total,identite:identite(D,familles),preuves:p.parId,acquis:p.acquis};
}

// Dates civiles locales. Une absence avant le premier historique reste inconnue.
function historique(o,points){
  const jours=new Map();
  function jour(d){
    if(!jours.has(d))jours.set(d,{xp:0,mots:0,lecons:0,cartes:0,bonnes:0,long:0,ex:0,noms:[]});
    return jours.get(d);
  }
  for(const [d,v]of points)if(d)jour(d).xp=v;
  for(const x of o.appris)if(x.d){
    const j=jour(x.d);
    if(x.k==='mt'){j.mots++;j.noms.push(x.id.slice(3))}
    else j.lecons++;
  }
  for(const [d,m]of o.jours)for(const [id,x]of m){
    if(id.startsWith('_')&&id!=='_n')continue;
    const j=jour(d);
    j.cartes+=x.r||0;j.bonnes+=x.b||0;j.long+=x.lointain||0;
    if(x.x==='juste'||x.val>=20)j.ex++;
  }
  const dates=[...jours.keys()].filter(d=>d<=o.aujourdhui).sort();
  const debut=dates[0]||o.aujourdhui;
  const lundi=d=>o.plus(d,-((new Date(d+'T12:00:00').getDay()+6)%7));
  const semaines=new Map();
  for(const d of dates){
    const s=lundi(d);
    if(!semaines.has(s))semaines.set(s,{});
    const v=semaines.get(s);
    for(const [k,n] of Object.entries(jours.get(d)))if(typeof n==='number')v[k]=(v[k]||0)+n;
  }
  return {jours,semaines,debut,lundi:lundi(o.aujourdhui),today:o.aujourdhui,plus:o.plus,gap:o.gap};
}
function comparaison(h,cle,mode='semaine'){
  const {today:t,plus,gap,debut,lundi}=h;
  const mois=mode==='mois',debutM=t.slice(0,8)+'01',avantM=plus(debutM,-1);
  const joursM=+avantM.slice(8), nb=mois?Math.min(+t.slice(8),joursM):gap(lundi,t)+1;
  const a=mois?debutM:lundi;
  let b=mois?avantM.slice(0,8)+'01':plus(a,-7);
  const passe=[...h.semaines].filter(([d])=>d<lundi&&d>=debut);
  const meilleur=passe.sort((x,y)=>(y[1][cle]||0)-(x[1][cle]||0))[0];
  const memoire=passe.filter(([,x])=>x.cartes>=5).sort((a,b)=>b[1].bonnes/b[1].cartes-a[1].bonnes/a[1].cartes)[0];
  if(mode==='record')b=meilleur?.[0];
  const valeur=d=>!d||d<debut||d>t?null:h.jours.get(d)?.[cle]||0;
  const lignes=Array.from({length:mois?nb:7},(_,i)=>{
    const d=plus(a,i),avant=b?plus(b,i):null;
    return {d,avant,x:valeur(d),y:valeur(avant)};
  });
  const valides=lignes.filter(l=>l.x!=null&&l.y!=null);
  const total=(L,k)=>L.reduce((s,l)=>s+(l[k]||0),0);
  return {lignes,nb,communs:valides.length,x:total(valides.length?valides:lignes,'x'),y:valides.length?total(valides,'y'):null,meilleur,memoire};
}
return {calcule,historique,comparaison,profils,divisions};
})();

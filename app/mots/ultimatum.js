/* Sur un plateau de partage, les pièces se répartissent entre deux coupelles et disparaissent des deux côtés si le destinataire refuse. */
function coupelle(P,x,n,c){
  let s=cylindre(P,x,0,0,43,5)+cylindre(P,x,0,5,47,5);
  s+=L([43,40,25].map(a=>k.ring(x,0,a,10,P)).join(''));
  for(let i=0;i<n;i++){
    const z=10+i*4;
    s+=couleur(c,cylindre(P,x,0,z,23,4)+L(k.knurl(x,0,23,z,z+4,30,P)));
  }
  if(n) s+=L(k.ring(x,0,19,10+n*4,P))+texte(P,x,0,10+n*4,n,16);
  return s;
}
machine={
  titre:'Tout peut disparaître',
  explication:'Partage fictif de 10 jetons. Tu gardes la pile bleue. L’autre reçoit la jaune et peut tout annuler. Après sa décision, déplace le curseur pour essayer une nouvelle offre.',
  cadrage:{points:[[-116,-61,-15],[116,61,-15],[-116,61,0],[116,-61,0],[-90,-24,52],[90,-24,52]],azimut:65,elevation:38,hauteur:213},
  reglages:[{id:'n',nom:'Jetons pour l’autre',min:0,max:10,pas:1,valeur:2}],
  etat:{n:2,choix:''},
  boutons:[{id:'oui',nom:'Accepter'},{id:'non',nom:'Refuser'},{id:'reset',nom:'Rejouer'}],
  appuie(id,e,r) {
    if(id==='reset'||r.n!==e.n) e.choix='';
    if(!e.choix&&id!=='reset') e.choix=id;
    e.n=r.n;
  },
  pas(dt,e,r){if(e.n!==r.n) {e.choix='';e.n=r.n;} return false;},
  dessine(e,r,P){
    const c=e.n===r.n?e.choix:'', vide=c==='non';
    let s=socle(P,-116,-61,232,122);
    s+=coupelle(P,-56,vide?0:10-r.n,'bleu')+coupelle(P,56,vide?0:r.n,'jaune');
    s+=boite(P,-6,-37,0,12,74,6,4)+boite(P,-3,-34,6,6,68,1,2);
    const y=vide?26:c?-26:0;
    s+=couleur(vide?'rouge':'',cylindre(P,0,y,7,8,4)+cylindre(P,0,y,11,5,6)+cylindre(P,0,y,17,8,4));
    return s;
  },
  lecture(e,r){
    const c=e.n===r.n?e.choix:'';
    if(c==='non')return '**Refus.** Personne ne garde de jeton. Rejoue pour faire une autre offre.';
    return (c?'**Accord.**':'Offre en attente.')+' Toi **'+(10-r.n)+'**, l’autre **'+r.n+'**.';
  }
};

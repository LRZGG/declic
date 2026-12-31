/* Dans deux distributeurs, les jetons de la deuxième rangée reproduisent avec un tour de retard les dons de la première. */
// Le reçu du bas ne dépend que du geste précédent du haut.
machine={
  titre:'Un tour de retard',
  explication:'Exemple fictif déjà commencé. En haut, tes gestes. En bas, la réponse de l’autre. Un jeton pour un don, une croix pour un refus. L’autre commence par donner, puis copie ton tour précédent. Les six derniers tours restent visibles.',
  cadrage:{points:[[-116,-63,-15],[116,63,-15],[-116,63,0],[116,-63,0],[-102,-45,45],[86,-35,20]],azimut:71,elevation:40,hauteur:211},
  reglages:[],
  boutons:[{id:'oui',nom:'Donner'},{id:'non',nom:'Refuser'},{id:'reset',nom:'Effacer'}],
  etat:{haut:'101',bas:'110',tour:3},
  appuie(id,e){
    if(id==='reset'){e.haut=e.bas='';e.tour=0;return;}
    e.bas=(e.bas+(e.haut.slice(-1)||'1')).slice(-6);
    e.haut=(e.haut+(id==='oui'?'1':'0')).slice(-6);
    e.tour++;
  },
  dessine(e,r,P){
    let s=socle(P,-116,-63,232,126);
    for(const y of [-30,24]){
      const ligne=y<0?e.haut:e.bas, c=y<0?'bleu':'jaune';
      s+=boite(P,-109,y-23,0,218,46,6,6);
      for(const dy of [-20,17]) s+=boite(P,-99,y+dy,6,202,3,4,1);
      s+=boite(P,-107,y-17,6,31,34,26,4);
      s+=boite(P,-109,y-19,32,35,38,5,4);
      s+=couleur(c,cylindre(P,-91,y,37,11,5))+L(k.ring(-91,y,8,42,P));
      s+=boite(P,-101,y+17,13,19,1,6,1);
      for(let j=0;j<6;j++){
        const x=-59+30*j;
        s+=L(k.ring(x,y,13,6,P)+k.ring(x,y,11,6,P));
        if(ligne[j]==='1') s+=couleur(c,cylindre(P,x,y,6,12,6)+L(k.ring(x,y,9,12,P))+L(k.knurl(x,y,12,6,12,28,P)));
        if(ligne[j]==='0') for(const d of [-1,1]) s+=trait(P,[x-7,y+d*7,6],[x+7,y-d*7,6]);
      }
    }
    for(let j=0;j<e.haut.length;j++) s+=texte(P,-59+30*j,53,0,e.tour-e.haut.length+1+j,10);
    return s;
  },
  lecture(e){
    if(!e.tour)return 'À toi de jouer. **L’autre donnera au premier tour.**';
    return 'Tour **'+e.tour+'**. '+(e.bas.endsWith('1')?'L’autre donne.':'L’autre refuse.')+' Au prochain tour, '+(e.haut.endsWith('1')?'il donnera.':'il refusera.');
  }
};

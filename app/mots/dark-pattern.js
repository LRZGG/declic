/* Sur une double porte, on multiplie les verrous du refus pendant que l’accord garde une seule poignée, ce qui rend le choix inégal. */
const reste = (e,r) => Math.max(0,r.n-e.gestes);
machine = {
  titre:'La porte du refus',
  explication:'Parcours fictif. La porte de gauche demande un geste. À droite, chaque verrou supplémentaire ajoute un geste avant la poignée. Essaie les deux chemins.',
  cadrage:{points:[[-115,-27,-15],[115,30,-15],[-115,30,0],[115,-27,0],[-100,-10,105],[100,-10,105]],azimut:74,elevation:21,hauteur:222},
  reglages:[{id:'n',nom:'Gestes pour refuser',min:1,max:6,pas:1,valeur:5}],
  boutons:[{id:'oui',nom:'Accepter'},{id:'non',nom:'Refuser'},{id:'reset',nom:'Refermer'}],
  etat:{gestes:0,oui:false},
  appuie(id,e,r) {
    if(id==='reset') {e.oui=false;e.gestes=0;}
    if(id==='oui') e.oui=true;
    if(id==='non'&&reste(e,r)>0) e.gestes++;
  },
  dessine(e,r,P) {
    let s=socle(P,-115,-30,230,60);
    for(const x of [-53,53]) {
      const oui=x<0, ouvert=oui?e.oui:reste(e,r)===0;
      s+=boite(P,x-45,-12,0,90,25,4);
      s+=boite(P,x-35,-9,4,70,6,92,1);
      for(const d of [-43,35]) s+=boite(P,x+d,-11,4,8,19,92);
      s+=boite(P,x-45,-13,96,90,23,7);
      if(!ouvert){
        s+=boite(P,x-34,-3,4,68,6,91,1);
        for(const z of [13,60]) s+=boite(P,x-27,3,z,42,2,26);
        for(const z of [15,77]) s+=cylindre(P,x-34,6,z,3,10)+L(k.sideArc(x-34,6,3,z+5,P));
        s+=boite(P,x+1,4,43,9,6,15)+boite(P,x-12,10,49,21,6,4);
        s+=L(k.sideRing([x+5,10,46],1.6,'y',P),'hi');
      } else {
        // Vantail ouvert sur la gauche.
        s+=boite(P,x-36,8,4,5,39,91);
        s+=boite(P,x-31,34,47,5,10,4);
      }
      s+=texte(P,x,23,0,oui?'OUI':'NON',12);
      if(!oui && !ouvert) for(let i=0;i<r.n-1;i++){
        const z=15+i*16, ferme=i>=e.gestes;
        s+=boite(P,x+18,3,z,14,6,9)+boite(P,x+36,8,z,6,5,9);
        s+=couleur(ferme?'rouge':'',boite(P,x+(ferme?24:14),9,z+2,18,4,5));
        s+=cylindre(P,x+(ferme?26:16),13,z+2,2,8);
      }
    }
    return s;
  },
  lecture(e,r) {
    const n=reste(e,r);
    return 'Accepter : **1 geste**. Refuser : **'+r.n+'**. '+(!n?'Porte ouverte.':n===1?'Il reste la poignée.':n===2?'Encore **un verrou** à tirer.':'Encore **'+(n-1)+'** verrous à tirer.');
  }
}

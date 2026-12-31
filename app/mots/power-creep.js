/* Sur le râtelier, les nouvelles épées s’allongent à prix égal tandis que la première garde sa taille et perd son intérêt. */
machine = {
  titre:'Une lame par saison',
  explication:'Forge fictive à prix et vitesse constants. La traverse marque la pointe de la première épée. Chaque saison ajoute le même bonus. Ramène-le à zéro.',
  cadrage:{points:[[-116,-40,-15],[116,40,-15],[-116,40,0],[116,-40,0],[-108,-14,60],[99,0,104]],azimut:74,elevation:23,hauteur:211},
  reglages:[{id:'n',nom:'Saisons après la première',min:1,max:6,pas:1,valeur:5},{id:'b',nom:'Bonus par saison',min:0,max:4,pas:1,valeur:2}],
  dessine(e,r,P) {
    let s=socle(P,-116,-40,232,80);
    for(const x of [-106,106]) s+=cylindre(P,x,-6,0,6,4)+cylindre(P,x,-6,4,2,51);
    s+=boite(P,-108,-8,55,216,4,2,1);
    s+=boite(P,-102,-12,0,204,24,5,4);
    for(let i=0;i<7;i++){
      const x=(i-3)*29;
      s+=L(k.ring(x,0,9,5,P)+k.ring(x,0,7,5,P));
      if(i>r.n) continue;
      const force=10+i*r.b,z=26+2*force;
      s+=cylindre(P,x,0,5,6,5)+cylindre(P,x,0,10,3.8,12);
      s+=L([12,15,18,21].map(h=>k.sideArc(x,0,3.8,h,P)).join(''));
      s+=boite(P,x-12,-4,22,24,8,4,1)+L(k.sideRing([x,4,24],1.5,'y',P));
      const sommet=[x,0,z+9],pied=[x,3,26],arete=[x,3,z];
      let lame='';
      for(const d of [-7,7]) lame+=plaque(P,[[x+d,0,26],[x+d,0,z],sommet,arete,pied],d<0?3:1);
      s+=couleur(i===r.n&&r.b?'rouge':'',lame);
      s+=texte(P,x,24,0,force,12);
    }
    return s;
  },
  lecture(e,r) {
    const force=10+r.n*r.b;
    return 'Même prix : **10** au départ, **'+force+'** maintenant. '+(force===10?'Plus de surenchère.':'La nouvelle frappe **'+(force-10)*10+' %** plus fort.');
  }
}

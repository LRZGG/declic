/* Dans la presse, les dents descendent sur une frise et seules les images protégées échappent au choc. */
const vuln = (i) => i<4 || i>7;
machine = {
  titre:'Passer sous la presse',
  explication:'Chronologie fictive. Chaque dalle vaut une image. Pendant l’esquive, les dents au-dessus du bleu se rétractent. Lance la presse et cherche le coup qui déborde.',
  cadrage:{points:[[-116,-42,-15],[116,45,-15],[-116,45,0],[116,-42,0],[-115,-18,91],[115,-18,91]],azimut:72,elevation:31,hauteur:225},
  reglages:[{id:'t',nom:'Début du coup',min:1,max:10,pas:1,valeur:4},{id:'n',nom:'Durée du coup en images',min:1,max:5,pas:1,valeur:4}],
  etat:{t:1},boutons:[{id:'go',nom:'Actionner la presse'}],
  appuie(id,e){e.t=0;},
  pas(dt,e){e.t=Math.min(1,e.t+dt/1.35);return e.t<1;},
  dessine(e,r,P) {
    let s=socle(P,-116,-43,232,88);
    const x=(r.t-8)*14,w=14*r.n,c=x+w/2;
    const h=21*Math.sin(Math.PI*e.t)**2;
    for(const u of [-106,106]){
      s+=cylindre(P,u,0,0,8,6)+cylindre(P,u,0,6,4,67)+cylindre(P,u,0,73,7,5);
      s+=L(k.sideArc(u,0,4,11,P)+k.sideArc(u,0,4,67,P));
    }
    for(let i=1;i<=14;i++){
      const u=(i-7.5)*14;
      s+=couleur(vuln(i)?'':'bleu',boite(P,u-6,-18,0,12,36,9,1));
      s+=texte(P,u,29,0,i,10);
    }
    for(let i=r.t;i<r.t+r.n;i++){
      const u=(i-7.5)*14, actif=vuln(i), bas=(actif?9:22)+h;
      s+=couleur(actif?'rouge':'',boite(P,u-5,-10,bas,10,20,30+h-bas,1));
    }
    s+=boite(P,x,-14,30+h,w,28,8);
    s+=k.dotsSvg(k.pointsAt([x+3,x+w-3].map(u=>[u,14,34+h]),P),{size:.8,tone:'hi'});
    s+=cylindre(P,c,0,38+h,6,4)+cylindre(P,c,0,42+h,3,24-h);
    s+=cylindre(P,c,0,66,6,5)+boite(P,-111,-6,78,222,12,7);
    s+=boite(P,c-9,-10,71,18,20,17);
    s+=cylindre(P,c,0,88,7,5)+L(k.knurl(c,0,7,88,93,30,P));
    return s+L(k.ring(c,0,4,93,P));
  },
  lecture(e,r) {
    const fin=r.t+r.n-1;
    const n=Array.from({length:r.n},(_,i)=>r.t+i).filter(vuln).length;
    return 'Coup de **'+r.t+' à '+fin+'**. '+(n?'Images à découvert : **'+n+'**.':'**Esquivé** de bout en bout.');
  }
}

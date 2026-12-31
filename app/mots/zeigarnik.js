/* Sur deux râteliers de couture, on désigne les bobines dont on se souvient pour comparer les ouvrages interrompus et ceux qui sont finis. */
machine = {
  titre:'Des bobines en mémoire',
  explication:'Expérience fictive. En haut, le bobinage est interrompu. En bas, il est terminé. Marque en bleu les travaux cités de mémoire.',
  cadrage:{points:[[-114,-60,-15],[114,60,-15],[-114,60,0],[114,-60,0],[-104,-46,80],[104,-46,80]],azimut:73,elevation:34,hauteur:261},
  reglages:[{id:'a',nom:'Interrompus cités',min:0,max:5,pas:1,valeur:3},
    {id:'b',nom:'Terminés cités',min:0,max:5,pas:1,valeur:3}],
  dessine(e,r,P) {
    let s=socle(P,-114,-60,228,120);
    for(const x of [-96,96]) s+=boite(P,x-6,-45,0,12,32,31);
    for(const fin of [false,true]) {
      const z=fin?5:36,y=fin?27:-29;
      s+=boite(P,-105,y-20,z-5,210,40,5,4);
      s+=L(k.planOutline({x:-103,y:y-18,w:206,d:36,r:3},z,P));
      for(let i=0;i<5;i++){
        const x=(i-2)*40, h=fin?29:9;
        s+=cylindre(P,x,y,z,16,3);
        s+=cylindre(P,x,y,z+3,13,h);
        let fil='';
        for(let j=2;j<h;j+=2) fil+=k.sideArc(x,y,13,z+3+j,P);
        s+=L(fil,'mid');
        if(!fin){
          s+=cylindre(P,x,y,z+3+h,5,29-h);
          s+=k.wireSvg(k.iso([x,y+13,z+8],P),k.iso([x+17,y+15,z],P),{via:[k.iso([x+6,y+16,z],P)],size:.8});
        }
        s+=couleur(i<(fin?r.b:r.a)?'bleu':'',cylindre(P,x,y,z+32,16,3));
        s+=L(k.ring(x,y,12,z+35,P))+cylindre(P,x,y,z+35,4,3)+L(k.ring(x,y,2,z+38,P));
      }
    }
    return s;
  },
  lecture(e,r) {
    return 'Interrompus **'+r.a+'/5**, terminés **'+r.b+'/5**. '+(r.a>r.b?'Écart dans le sens attendu.':r.a===r.b?'Aucun avantage.':'Écart inverse.')+' Un seul essai ne tranche pas.';
  }
}

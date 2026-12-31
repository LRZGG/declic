/* Vues du profil. Les données et les actions viennent de l'application. */
window.PROFIL=(()=>{
const {blason,icone}=INSIGNES;
const lib={xp:'Points',mots:'Mots appris',cartes:'Révisions',long:'Rappels à 21 j',ex:'Explications justes',lecons:'Leçons'};
const modes={semaine:'Semaine',mois:'Mois',record:'Record'};
const jours=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
const court=d=>d?new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short'}):'';
const nb=n=>n==null?'—':n.toLocaleString('fr-FR');
const diff=(a,b)=>a==null||b==null?'—':(a>b?'+':'')+nb(a-b);
const barre=n=>`<span class="jauge"><i style="width:${n}%"></i></span>`;
const onglets=(liste,cle,actif,label)=>`<div class="onglets" role="group" aria-label="${label}">${Object.entries(liste).map(([k,t])=>`<button data-${cle}="${k}" aria-pressed="${actif===k}">${t}</button>`).join('')}</div>`;
const onglet=t=>onglets({rang:'Maîtrise',graph:'Progrès',guide:'Insignes'},'onglet',t,'Mon profil');
const titre=G=>SOLO.profils[G.solo.identite.id]?.[0]||'Profil en découverte';
const stade=n=>n<10?'':n<30?'Cuivre':n<60?'Argent':n<100?'Or':'Platine';
function signature(G){
  return `<button class="signature" data-profil="rang">${blason(G.r,G.solo.total.div)}<span><small>${titre(G)}</small><b>${G.rang}</b></span><span class="ouvrir">Mon profil ›</span></button>`;
}
const cadre=G=>`<div class="carriere" data-metal="${stade(G.niv.l)}"><b>Niveau ${G.niv.l} ${stade(G.niv.l)?'· '+stade(G.niv.l):''}</b><span>${nb(G.points)} pts</span>${barre(100*G.niv.part)}<small>Prochaine dizaine au niveau ${(Math.floor(G.niv.l/10)+1)*10}</small></div>`;
function record(h,cle,mode){
  const c=SOLO.comparaison(h,cle,mode),m=c.meilleur,r=c.memoire;
  return `<section class="records"><h2>Records personnels</h2><div><span>${lib[cle]} · meilleure semaine</span><strong>${m?nb(m[1][cle]||0):'—'}</strong></div>
    <p class="mute">${m?'Du '+court(m[0])+' au '+court(h.plus(m[0],6)):'Après une première semaine complète.'}</p>
    <div><span>Meilleur taux de réussite</span><strong>${r?Math.round(100*r[1].bonnes/r[1].cartes)+' %':'—'}</strong></div>
    <p class="mute">${r?nb(r[1].bonnes)+' sur '+nb(r[1].cartes)+' révisions, semaine du '+court(r[0])+'. ':''}Semaines terminées avec au moins 5 révisions.</p></section>`;
}
function graphe(G,state,opts){
  const {esc,noms,objectif,mini}=opts;
  const cle=state.mesure||'mots',mode=state.periode||'semaine',h=G.historique;
  const {lignes:L,x,y,nb:n,communs,meilleur}=SOLO.comparaison(h,cle,mode);
  const mois=mode==='mois',autre=mois?'Mois dernier':mode==='record'?'Semaine record':'Semaine passée';
  const max=Math.max(cle==='mots'?objectif:1,...L.flatMap(l=>[l.x,l.y])),i=state.jourChoisi??n-1,l=L[i]||L[n-1];
  const delta=diff(x,y);
  const t=(k,d)=>`<span>${d?court(d):'Sans date'}</span><b>${nb(k)}</b>`;
  const barreV=(v,k)=>`<i class="${k}" style="height:${v==null?0:100*v/max}%"></i>`;
  const ancien=mode==='record'?meilleur?.[0]:L[0].avant;
  const joursM=mois&&n<+h.today.slice(8);
  const legende=communs===0?'Pas encore de période comparable.':communs<n?'Écart sur '+communs+' jour'+(communs>1?'s':'')+' en commun.':
    (mois?'Du 1 au '+n:n===1?'Lundi':'Du lundi au '+['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'][n-1])+(joursM?' · mois précédent plus court.':', à jours égaux.');
  const mots=d=>(h.jours.get(d)?.noms||[]).map(id=>esc(noms.get(id)||'Fiche indisponible')).join(', ');
  const nomsJ=cle==='mots'&&!mini?[l.d,l.avant].filter(d=>d&&mots(d)).map(d=>`<p><b>${court(d)}</b> · ${mots(d)}</p>`).join(''):'';
  const ajd=h.jours.get(h.today)?.mots||0;
  return `<section class="duel ${mini?'court':''}">
    ${mini?`<div class="tete"><h2>Toi contre toi</h2><button class="lien" data-profil="graph">Détails ›</button></div>`:onglets(modes,'periode',mode,'Période')}
    ${onglets(mini?{mots:'Mots appris',xp:'Points',cartes:'Révisions'}:lib,'mesure',cle,'Mesure')}
    <div class="totaux">
      <span><small>${mois?'Ce mois':'Cette semaine'}</small><strong>${nb(x)}</strong></span>
      <span><small>${autre}</small><strong>${nb(y)}</strong></span>
      <span class="ecart ${x>y&&y!=null?'plus':''}"><small>Écart</small><strong>${delta}</strong></span>
    </div>
    <p class="mute">${legende}</p>
    <div class="histogramme ${mois?'mensuel':''}" role="group" aria-label="${lib[cle]}, comparaison jour par jour">
    ${L.map((j,k)=>`<button data-date="${k}" aria-pressed="${l===j}" aria-label="${court(j.d)}, ${nb(j.x)}. ${court(j.avant)}, ${nb(j.y)}.">
      <span>${cle==='mots'?`<em style="bottom:${100*objectif/max}%"></em>`:''}${barreV(j.x,'actuel')}${barreV(j.y,'ancien')}</span><small>${mois?k+1:jours[k]}</small></button>`).join('')}</div>
    <div class="lecture-jour" aria-live="polite">${t(l.x,l.d)}${t(l.y,l.avant)}<span>Écart</span><b>${diff(l.x,l.y)}</b></div>
    ${nomsJ?`<div class="detail-jour">${nomsJ}</div>`:''}
    ${mini?'':`<small class="mute">${cle==='long'?'Réussites avec au moins 21 jours depuis le dernier essai. ':''}Comparaison avec ${ancien?'la période du '+court(ancien):'un record à venir'}. Un tiret indique un jour futur ou sans historique.</small>`}
    ${cle==='mots'?`<div class="objectif"><small class="repere">Pointillés · objectif actuel de ${objectif} mot${objectif>1?'s':''} par jour</small><span><b>${ajd} / ${objectif}</b> · mots aujourd’hui</span>${!mini?'<button class="lien" id="regler">Régler</button>':''}
    ${barre(Math.min(100,ajd*100/objectif))}
    ${ajd<objectif&&opts.reste?`<button data-suite-mot>Apprendre un mot · encore ${Math.min(opts.reste,objectif-ajd)}</button>`:`<small>${ajd>=objectif?'Objectif atteint':'Tous les mots sont appris'}</small>`}</div>`:''}
    ${!mini&&state.reglage&&cle==='mots'?onglets({1:'1',2:'2',3:'3',5:'5'},'objectif',String(objectif),'Mots par jour')+'<small>Objectif quotidien sur cet appareil, sans prime.</small>':''}
    </section>${mini?'':record(h,cle,mode)}`;
}
const niveaux=['Découvre les premières notions.','Reconnais les notions et leur sens.','Retrouve les réponses sans aide.','Explique et retiens dans le temps.','Réussis le boss du domaine.','Applique et réussis le boss final.'];
function galerie(G,s){
  const rank=s.apercu??G.r,div=s.division??G.solo.total.div,ident=G.solo.identite;
  const choix=s.classe??Math.max(0,ident.id),p=SOLO.profils[choix];
  return `<section class="galerie">
    <div class="tete"><h2>Les six rangs</h2><small>24 divisions</small></div>
    <div class="vitrine">${JEU.RANGS.map((nom,i)=>`<button data-insigne="${i}" aria-pressed="${i===rank}">${blason(i,div)}<span>${nom}</span></button>`).join('')}</div>
    ${onglets(Object.fromEntries(SOLO.divisions.map((n,i)=>[i,n])),'division',String(div),'Aperçu de la division')}
    <div class="legende-rang"><small>Aperçu</small><h3>${JEU.RANGS[rank]} ${SOLO.divisions[div]}</h3><p>${niveaux[rank]}</p></div>
    <p class="mute">Chaque rivet clair marque une division. De IV à I, puis au rang suivant. Les étoiles récompensent un nouveau sans-faute après 30 jours.</p>
    </section>
    <section class="galerie"><h2>Les cinq profils</h2>
    <div class="portraits">${SOLO.profils.map(([nom],i)=>`<button data-classe="${i}" aria-pressed="${i===choix}" aria-label="${nom}">${icone(i)}</button>`).join('')}</div>
    <div class="legende-rang"><small>${choix===ident.id?'Ton profil actuel':'Aperçu'}</small><h3>${p[0]}</h3><p>${p[1]}</p></div>
    <p class="mute">${choix===4?'Atteins Compétent dans au moins un domaine de chacune des six familles.':p[2].map(d=>s.libelles[d]).filter(Boolean).join(' · ')}</p>
    <p class="mute">Ton profil suit tes acquis. Chaque notion apprise, expliquée, retrouvée après 21 jours et chaque cas réussi apporte une marque dans son groupe. Le groupe en tête donne ton titre. En cas d’égalité, le premier affiché passe devant. Polymathe prime dès que les six familles sont représentées.</p>
    <div class="affinites">${SOLO.profils.map(([nom],i)=>`<div>${icone(i)}<b>${nom}</b><span>${i===4?ident.large+' / 6':nb(ident.poids[i])}</span></div>`).join('')}</div>
    <h3>Cadres de niveau</h3><div class="metaux">${[10,30,60,100].map(n=>`<div class="carriere" data-metal="${stade(n)}">${stade(n)} · ${n}</div>`).join('')}</div>
    </section>`;
}
function maitrise(G,s,options){
  const {domaines,action,esc}=options,id=s.d||'tous',z=G.D.get(id)||G.solo.total;
  const forme=z.vues?Math.round(100*z.aJour/z.vues):null;
  const select=`<label class="contexte">Rang<select id="domaine"><option value="tous">Global</option>${domaines.map(([d,t])=>`<option value="${esc(d)}" ${id===d?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
  return `${select}<section class="fiche-grade">
    <div class="hero-grade">${blason(z.r,z.div)}<div>
      <small>${z.r<0?'Première découverte':z.r===5?'Prestige · '+z.et+' ★':'Division '+SOLO.divisions[z.div]}</small>
      <h2>${z.nom||'À découvrir'}</h2><p>${nb(z.n)} notion${z.n>1?'s':''} sur ${z.t}</p>
    </div></div>
    <div class="prochain"><span>${z.r===5?'Prestige':('Vers '+z.cible)}</span><b>${z.pct} %</b></div>${barre(z.pct)}
    <div class="criteres">${z.buts.map(b=>`<div class="${b.v>=b.but?'acquis':''}"><i>${b.v>=b.but?'✓':'·'}</i><span>${b.lib}</span><b>${nb(Math.min(b.v,b.but))} / ${b.but}</b></div>`).join('')}</div>
    ${z.r===3&&id!=='tous'?'<small class="mute">Les trois premiers repères indiquent ta préparation. Seul le boss est obligatoire à ce stade.</small>':''}
    ${action}
  </section>
  <section class="forme"><div class="tete"><h2>Forme du moment</h2><b>${forme==null?'—':forme+' %'}</b></div>
    ${barre(forme||0)}<p>${z.vues?z.aJour+' sur '+z.vues+' cartes déjà révisées sont réussies et encore à jour.':'Tes premières révisions donneront une mesure.'}</p>
    <p class="mute">Le rang reste acquis. La forme suit les échéances. ${z.retard?z.retard+' à revoir, nouvelles cartes comprises.':''}</p>
    ${z.retard?'<button id="consolider">Réviser les cartes dues</button>':''}
  </section>
  ${cadre(G)}
  <button class="identite" data-onglet="guide">${icone(G.solo.identite.id)}<span><small>Ton profil actuel</small><b>${titre(G)}</b></span><b>›</b></button>
  <details class="dt"><summary>Comment monter ?</summary><p>Les divisions suivent les critères du rang. Les épreuves de trois questions complètent la barre de 95 à 100 % avant Compétent et Performant. Une fois Performant, réussis les boss de cinq domaines pour le titre global. Pour Maître, réussis les cinq finales. Dans un domaine, termine les notions, résous un cas puis passe le boss final sans faute.</p><p>À chaque nouvelle finale réussie après 30 jours, une étoile reste sur le titre. Trois étoiles amènent à Maître I, puis tu continues à les collectionner.</p></details>`;
}
return {signature,stade,onglet,maitrise,galerie,graphe};
})();

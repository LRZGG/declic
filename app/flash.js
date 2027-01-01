/* Flash reste un entraînement libre. Seuls le mode et la rotation sont locaux. */
window.FLASH=(()=>{
const modes={quiz:'Quiz',lecture:'Lecture',visuel:'Visuel'};
const cle='declic-flash-1';
const symbole='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M14 2 4 14h7l-1 8 10-12h-7z"/></svg>';
let memoire;
function etat(jour,ancien){
  const mode=Object.hasOwn(modes,ancien?.mode)?ancien.mode:'quiz';
  if(ancien?.jour!==jour||!Array.isArray(ancien.vus))return {jour,mode,vus:[],binaire:false};
  return {jour,mode,vus:[...new Set(ancien.vus.filter(i=>typeof i==='string'))],binaire:!!ancien.binaire};
}
function charge(jour){
  try{memoire??=JSON.parse(localStorage.getItem(cle))}catch{}
  return etat(jour,memoire);
}
function garde(e){
  memoire=e;
  try{localStorage.setItem(cle,JSON.stringify(e))}catch{}
}
const texte=s=>typeof s==='string'&&s.trim();
const nom=m=>m.fr.trim().toLocaleLowerCase('fr');
const hasard=L=>L[Math.floor(Math.random()*L.length)];
// Une file commune aux trois modes. Après le premier tour, le plus ancien
// mot compatible passe en tête, même si on a fermé et rouvert la page.
function tire(e,{mots,duJour,dus,acquis,illustrable}){
  const tous=mots.filter(m=>texte(m.fr)&&texte(m.sens));
  const liste=e.mode==='visuel'?tous.filter(illustrable):tous;
  if(!liste.length)return null;
  const vus=new Set(e.vus),neufs=liste.filter(m=>!vus.has(m.id));
  const jour=neufs.find(m=>m.id===duJour);
  let mot=jour;
  if(!mot&&neufs.length){
    const aRevoir=neufs.filter(m=>dus.has(m.id));
    const connus=neufs.filter(m=>acquis(m.id));
    mot=hasard(aRevoir.length?aRevoir:connus.length?connus:neufs);
  }
  if(!mot){
    const index=new Map(liste.map(m=>[m.id,m]));
    mot=e.vus.map(id=>index.get(id)).find(Boolean);
  }
  e.vus=e.vus.filter(id=>id!==mot.id);
  e.vus.push(mot.id);
  const c={mot,jour:!!jour,connu:!!acquis(mot.id),mode:e.mode};
  if(e.mode==='lecture')return c;
  const autres=tous.filter(m=>nom(m)!==nom(mot)&&m.sens!==mot.sens);
  if(!autres.length)return {...c,mode:'lecture'};
  const proches=autres.filter(m=>m.cat===mot.cat);
  const autre=hasard(proches.length?proches:autres);
  c.bon=Math.random()<.5?0:1;
  if(e.mode==='quiz'){
    c.binaire=e.binaire;
    e.binaire=!e.binaire;
  }
  if(c.binaire){
    c.proposition=c.bon===0?mot.fr:autre.fr;
    c.choix=['Vrai','Faux'];
  }else c.choix=c.bon===0?[mot.fr,autre.fr]:[autre.fr,mot.fr];
  return c;
}
function ouvrir({donnees,today,vue,esc,puce,dessine,sortir}){
  let e=charge(today());
  function suivante(mode=e.mode){
    e=etat(today(),e);
    e.mode=mode;
    const c=tire(e,donnees());
    garde(e);
    const tabs=Object.entries(modes).map(([k,t])=>`<button data-flash="${k}" aria-pressed="${mode===k}">${t}</button>`).join('');
    const haut=`<header class="flash-tete"><button id="quitteFlash">‹ Séance</button><h1>${symbole}Flash</h1>
      <span aria-label="Mots présentés aujourd’hui">${e.vus.length} ${e.vus.length>1?'mots':'mot'}</span></header>
      <div class="onglets" role="group" aria-label="Mode Flash">${tabs}</div>`;
    const lecture=c?.mode==='lecture',visuel=c?.mode==='visuel';
    const m=c?.mot;
    function affiche(){
      if(!m)return '<p>Aucune carte disponible dans ce mode. Essaie un autre onglet.</p>';
      const type=lecture?'Lecture':visuel?'Quelle notion ?':c.binaire?'Vrai ou faux ?':c.connu?'Souvenir':'Quel mot ?';
      const titre=c.jour?'Mot du jour':type;
      // En très petit écran, rendre la place du pictogramme aux textes longs.
      const long=lecture?m.fr.length+m.sens.length+(texte(m.image)||'').length>315:m.sens.length>138;
      const icone=`<div class="dessin-plan flash-picto${long?' flash-facultatif':''}">${puce(m)}</div>`;
      const indice=c.binaire?`<h2>${esc(c.proposition)}</h2><p>${esc(m.sens)}</p>`:
        visuel?'<div id="flashImage" class="dessin-plan"><span class="mute">Chargement…</span></div><button id="indiceFlash" class="lien">Indice</button>':
        lecture?`${icone}<h2>${esc(m.fr)}</h2><p>${esc(m.sens)}</p>`:
        `${icone}<h2 class="flash-def">${esc(m.sens)}</h2>`;
      const exemple=texte(m.image)?`<p class="flash-exemple">${esc(m.image)}</p>`:'';
      const choix=lecture?'':c.choix.map((t,i)=>`<button data-reponse="${i}">${esc(t)}</button>`).join('');
      return `<section class="flash-carte" aria-live="polite">
        <div class="flash-repere"><b>${titre}</b><span>${c.jour?type:esc(window.CATS[m.cat]||'')}</span></div>
        <div class="flash-indice">${indice}${lecture?exemple:''}</div>
        <div class="flash-actions${c.binaire?' binaire':''}">${choix}
          <button id="suiteFlash" class="${lecture?'go':''}">${lecture?'Mot suivant ›':'Passer'}</button>
        </div></section>`;
    }
    vue(haut+affiche(),{quitteFlash:sortir,suiteFlash:()=>suivante()});
    const racine=document.querySelector('.flash-tete').parentElement;
    racine.querySelectorAll('[data-flash]').forEach(b=>b.onclick=()=>{
      if(b.dataset.flash!==mode)suivante(b.dataset.flash);
    });
    scrollTo(0,0);
    if(!m)return;
    const zone=racine.querySelector('.flash-indice'),actions=racine.querySelector('.flash-actions');
    const boutons=[...actions.querySelectorAll('[data-reponse]')];
    function repond(i){
      if(!actions.isConnected||!boutons[i].isConnected)return;
      const ok=c.bon===i;
      const verdict=(ok?'Bien vu':'À retenir')+(c.binaire?(c.bon===0?' · Vrai':' · Faux'):'');
      const explication=visuel?m.sens:texte(m.image)?m.image:m.sens;
      zone.innerHTML=`${puce(m)}<b class="flash-verdict ${ok?'juste':''}">${ok?'✓ ':''}${verdict}</b>
         <h2>${esc(m.fr)}</h2><p>${esc(explication)}</p>`;
      actions.innerHTML='<button class="go" id="suiteFlash">Mot suivant ›</button>';
      actions.querySelector('button').onclick=()=>suivante();
      scrollTo(0,0);
    }
    boutons.forEach((b,i)=>b.onclick=()=>repond(i));
    if(visuel){
      const image=zone.querySelector('#flashImage'),indice=zone.querySelector('#indiceFlash');
      const aide=document.createElement('p');
      aide.className='flash-aide';
      aide.textContent=m.sens;
      indice.onclick=()=>indice.replaceWith(aide);
      boutons.forEach(b=>b.disabled=true);
      dessine(image,m).catch(()=>{
        if(!image.isConnected)return;
        image.textContent='Image indisponible';
        indice.replaceWith(aide);
      }).finally(()=>boutons.forEach(b=>b.disabled=false));
    }
  }
  suivante();
}
return {ouvrir,etat,tire,symbole};
})();

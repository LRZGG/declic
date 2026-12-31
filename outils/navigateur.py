"""python3 outils/navigateur.py : ouvre l'appli comme un iPhone, avec de vrais gestes au doigt.
Les données sont inventées, ce ne sont pas celles de Lorenzo. Les images vont dans outils/images/."""
import datetime as dt, functools, http.server, json, pathlib, sys, threading, time
from playwright.sync_api import sync_playwright

ICI = pathlib.Path(__file__).parent; APP = ICI.parent / 'app'; IMG = ICI / 'images'; IMG.mkdir(exist_ok=True)
class Muet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Muet, directory=str(APP))); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/index.html'; pb = []
def ok(nom, v, detail=''):
    print('ok   ' if v else 'RATÉ ', nom, detail); v or pb.append(nom)
J = lambda k: (dt.date.today() + dt.timedelta(days=k)).isoformat(); T = lambda k: int(time.time() * 1000) + k * 86400000

def donnees(mots):
    d = {'meta': {'k': 'meta', 'd': J(-9), 'niv': {'c': 3, 'm': 2}, 'rates': [6], 'serie': {'c': 0, 'm': 0}, 'at': 1}, 'pt_distance': {'k': 'pt', 'cr': T(-9), 'd': J(-9), 'at': 1}}
    pris = [m for m in mots if m[1] == 'chimie'] + [m for m in mots if m[1] == 'eco'][:8]
    for i, (x, _) in enumerate(pris):
        d['mt_' + x] = {'k': 'mt', 'cr': T(-9) + i, 'd': J(-9), 'vd': 'juste', 'at': 1}
        for j in range(2): d[f'card_{x}_{j}'] = {'k': 'card', 'f': f'Question {j} sur {x} ?', 'b': 'Réponse', 'cr': T(-9), 'due': J(0), 'g': 3, 'n': 2, 'last': J(-3), 'S': 5, 'D': 5, 'mo': x, 'at': 1}
    return d

with sync_playwright() as pw:
    nav = pw.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'])
    def page(data, w=390, h=844, theme='light'):
        c = nav.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, color_scheme=theme, has_touch=True, is_mobile=True); p = c.new_page()
        p.on('pageerror', lambda e: ok('erreur dans la page', False, str(e)))
        c.add_init_script("if(!sessionStorage.ok){sessionStorage.ok=1;localStorage.clear();localStorage['declic-jepa-1']=" + json.dumps(json.dumps(data)) + "}")
        p.goto(URL); p.wait_for_timeout(1200); return p
    def calme(p):
        for _ in range(6):
            if p.query_selector('.fete'): p.evaluate("document.querySelector('.fete')?.click()"); p.wait_for_timeout(350)
    large = lambda p: p.evaluate('document.documentElement.scrollWidth <= innerWidth')
    vide = page({}); ok('démarre sans aucune donnée', len(vide.inner_text('#app')) > 40); mots = vide.evaluate("MOTS.map(m=>[m.id,m.cat||'penser'])"); D = donnees(mots)

    for w, h in ((390, 844), (320, 640)):
        for th in ('light', 'dark'):
            p = page(D, w, h, th); calme(p); p.wait_for_timeout(700)
            for v in ('jour', 'arbre', 'labo', 'cartes', 'notes', 'prof'):
                p.tap(f'[data-v={v}]'); p.wait_for_timeout(500); calme(p); ok(f'{v} tient en largeur', large(p), f'{w} {th}'); p.screenshot(path=IMG / f'{v}-{w}-{th}.png')
            p.tap('[data-v=jour]'); p.wait_for_timeout(500); calme(p); p.tap('#hc'); p.wait_for_timeout(1600); calme(p); ok('explorer tient en largeur', large(p), f'{w} {th}'); p.screenshot(path=IMG / f'explorer-{w}-{th}.png'); p.context.close()

    soir = {'k': 'mot', 'fr': 'Point focal', 'en': 'focal point', 'cat': 'strat', 'd': J(-1), 'cr': T(-1), 'at': 1, 'sens': 'Un essai.', 'image': 'Un essai.', 'q': 'Un essai ?', 'choix': ['a', 'b', 'c'], 'pq': '', 'dire': '', 'ou': [], 'prompt': ['', ''], 'pas': ['', ''], 'cartes': [], 'hist': 'Histoire du soir.', 'lien': []}
    for nom, plus, attendu in (('pas encore appris', {}, 'point-focal'), ('déjà appris', {'mt_mot_essai': {'k': 'mt', 'cr': T(-1), 'd': J(-1), 'vd': 'juste', 'at': 1}}, 'mot_essai')):
        p = page({**D, 'mot_essai': soir, **plus}); calme(p); p.tap('[data-v=cartes]'); p.wait_for_timeout(400); p.get_by_role('button', name='Mot du jour').first.click(); p.wait_for_timeout(500); calme(p)
        r = p.evaluate("[...document.querySelectorAll('[data-w]')].filter(b=>b.textContent.includes('Point focal')).map(b=>b.dataset.w)"); ok('mot du soir aussi dans les fichiers, ' + nom, set(r) == {attendu}, str(r))
        p.context.close()
    p = page(D); calme(p); cdp = p.context.new_cdp_session(p); env = lambda t, pts: cdp.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [{'x': a, 'y': b, 'id': i} for i, (a, b) in enumerate(pts)]})
    def glisse(x, y, dx, dy):
        env('touchStart', [(x, y)])
        for i in range(1, 11): env('touchMove', [(x + dx * i / 10, y + dy * i / 10)]); p.wait_for_timeout(16)
        env('touchEnd', [])
    IMAGE = lambda: p.evaluate("(()=>{const e=[...document.querySelectorAll('.cri .gr')].map(b=>b.style.transform).join();return e})()")
    def milieu(): b = p.query_selector('#ch').bounding_box(); return b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
    p.wait_for_timeout(800); x, y = milieu(); a = IMAGE(); glisse(x - 40, y, 90, 3); p.wait_for_timeout(900); ok('accueil : le doigt tourne le dessin', a != IMAGE())
    p.tap('#hc'); p.wait_for_timeout(1600); calme(p); x, y = milieu()
    for nom, dx, dy in (('gauche droite', 80, 0), ('haut bas', 0, 80), ('en biais', 60, 50)): a = IMAGE(); glisse(x - dx / 2, y - dy / 2, dx, dy); p.wait_for_timeout(1100); ok('explorer : tourne ' + nom, a != IMAGE())
    a = IMAGE(); p.wait_for_timeout(1500); ok('explorer : rien ne bouge tout seul', a == IMAGE())
    ok('le texte ne se sélectionne pas', p.evaluate("getComputedStyle(document.querySelector('h1')).userSelect") == 'none')
    p.evaluate("document.querySelector('[data-bo]').click()"); p.wait_for_timeout(400); p.tap('#a'); p.wait_for_timeout(400); ok('le boss pose ses questions', len(p.query_selector_all('.choix button')) >= 3); p.screenshot(path=IMG / 'boss.png')
    p.tap('[data-v=jour]'); p.wait_for_timeout(500); calme(p); avant = int(p.get_attribute('#sc', 'aria-label').replace('\u202f', '')); p.tap('#a'); p.wait_for_timeout(500)
    for _ in range(4):
        if p.query_selector('#fl'): p.evaluate("document.querySelector('#s').click()"); p.wait_for_timeout(80); p.evaluate("document.querySelector('.not3 [data-g=\"3\"]').click()")
        elif p.query_selector('#va'): p.evaluate("document.querySelector('#va').click()"); p.wait_for_timeout(80); p.evaluate("document.querySelector('#su2').click()")
        p.wait_for_timeout(500)
    ok('les points montent pendant les cartes', int(p.get_attribute('#sc', 'aria-label').replace('\u202f', '')) > avant); p.screenshot(path=IMG / 'revision.png')
    p.tap('[data-v=prof]'); p.wait_for_timeout(300); p.fill('textarea', 'essai'); ok('on peut écrire au prof', p.input_value('textarea') == 'essai')

    # Pont du jour. Une première erreur, une réussite, puis une pause avec rechargement.
    p = page({'meta':D['meta']},320,640,'dark'); calme(p)
    p.emulate_media(reduced_motion='reduce')
    p.set_default_timeout(12000)
    def points(p):
        return int(p.get_attribute('#sc','aria-label').replace('\u202f',''))
    def etat_pont(p):
        return p.evaluate("""() => Object.values(JSON.parse(localStorage['declic-jepa-1'])).find(j=>j.e?._pont)?.e._pont""")
    def repondre(p, bon):
        index=p.evaluate("""bon=>{
          const date=new Date(), d=[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
          const val=Object.values(JSON.parse(localStorage['declic-jepa-1'])).find(j=>j.e?._pont)?.e._pont;
          return PONT.question(PONT.etat(d,val),MOTS,d).choix.findIndex(c=>c.bon===bon)
        }""",bon)
        b=p.locator(f'[data-rep="{index}"]')
        b.evaluate("e=>e.scrollIntoView({block:'center'})"); b.tap()
        p.wait_for_selector('#avancePont')
        ok('le bouton de correction ne passe pas sous la navigation',p.evaluate("document.getElementById('avancePont').getBoundingClientRect().bottom<=document.getElementById('nav').getBoundingClientRect().top+1"))
        p.tap('#avancePont')
    def lance(p):
        p.locator('#pont').evaluate("e=>e.scrollIntoView({block:'center'})");p.tap('#pont')
    avant=points(p); lance(p)
    ok('ouvrir le pont ne donne pas de point',etat_pont(p) is None)
    repondre(p,False); repondre(p,True)
    p.reload();p.wait_for_timeout(600);calme(p);lance(p)
    ok('le pont reprend à la troisième question',etat_pont(p)['jeu']=='EJ' and '3 sur 3' in p.inner_text('.etapes'))
    p.screenshot(path=IMG/'pont-320-dark.png')
    repondre(p,True); repondre(p,True)
    ok('une revanche et deux réussites', etat_pont(p)['jeu']=='RJJ' and etat_pont(p)['z']==12)
    p.tap('#finPont');calme(p)
    ok('points du pont dans le total',points(p)==avant+12)
    p.locator('#jo').evaluate('e=>e.click()')
    p.locator('[data-passer]').first.evaluate('e=>e.click()')
    ok('bilan sans nouveau gain',len(p.query_selector_all('[data-rep]'))==0 and etat_pont(p)['z']==12)
    p.locator('[data-fiche]').first.evaluate('e=>e.click()')
    p.tap('#bk')
    ok('retour au bilan depuis la fiche',p.locator('#finPont').count()==1)
    p.context.close()

    # Trois vraies cartes de vocabulaire, un rattrapage, un second échec.
    base={'meta':D['meta'],**{k:v for k,v in D.items() if k.startswith('card_')}}
    p=page(base); calme(p); p.set_default_timeout(12000)
    p.tap('[data-taille="3"]');p.reload();p.wait_for_timeout(700);calme(p)
    ok('longueur mémorisée',p.get_attribute('[data-taille="3"]','aria-pressed')=='true')
    avant=points(p);p.tap('#a')
    for note in (1,1,3,3,1):
        p.tap('#s');p.locator(f'button[data-g="{note}"]').evaluate('e=>e.click()')
    p.wait_for_timeout(1200)
    ok('une seule seconde chance par carte',p.locator('.resultats').count()==1 and '1 carte à retravailler' in p.inner_text('#app'))
    ok('bilan exact sans points pour la même erreur répétée',points(p)-avant==8 and p.get_attribute('#gain','aria-label')=='8')
    p.screenshot(path=IMG/'bilan-390-light.png')
    p.locator('[data-pl="rev:erreurs"] .ph button').evaluate('e=>e.click()')
    ok('les deux erreurs sont consultables',p.locator('[data-pl="rev:erreurs"] .retour-jeu').count()==2)
    p.context.close()

print('\nTout est bon.' if not pb else f'\n{len(pb)} raté(s).'); sys.exit(bool(pb))

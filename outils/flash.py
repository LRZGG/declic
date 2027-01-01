"""python3 outils/flash.py · Flash au doigt, avec un compte entièrement fictif."""
import datetime as dt
import functools
import http.server
import json
import pathlib
import threading
from playwright.sync_api import sync_playwright

ICI = pathlib.Path(__file__).parent
IMAGES = ICI / 'images'
IMAGES.mkdir(exist_ok=True)
class Muet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0),
    functools.partial(Muet, directory=str(ICI.parent / 'app')))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_port}/index.html'
hier = (dt.date.today() - dt.timedelta(days=1)).isoformat()
data = {'meta': {'k':'meta', 'd':hier, 'niv':{'m':2,'c':2}, 'at':1}}
for mot in ['nash','core-loop','chasse-cerf']:
    data['mt_'+mot] = {'k':'mt','d':hier,'vd':'juste','cr':1,'at':1}
data['card_nash'] = {'k':'card','mo':'nash','f':'Essai','b':'Réponse','g':3,
                     'due':hier,'n':2,'last':hier,'cr':1,'at':1,'S':5,'D':5}
def verifier(nav, largeur, hauteur, theme):
    p = nav.new_page(viewport={'width':largeur,'height':hauteur}, device_scale_factor=2,
        has_touch=True, is_mobile=True, color_scheme=theme, reduced_motion='reduce')
    p.set_default_timeout(12000)
    erreurs = []
    p.on('pageerror', lambda e: erreurs.append(str(e)))
    p.route('https://**', lambda r:r.abort())
    p.add_init_script("if (!localStorage['declic-jepa-1']) localStorage['declic-jepa-1']="+json.dumps(json.dumps(data)))
    p.goto(url)
    p.wait_for_selector('#flash')
    def mem():
        return p.evaluate("JSON.parse(localStorage['declic-flash-1'])")
    def base():
        return p.evaluate("JSON.parse(localStorage['declic-jepa-1'])")
    def photo(t):
        p.wait_for_timeout(120)
        assert not p.locator('input,textarea').count()
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert p.locator('#nav').is_hidden()
        p.screenshot(path=IMAGES/f'flash-{t}-{largeur}-{theme}.png')
    p.wait_for_timeout(600)
    avant = base()
    p.tap('#flash')
    assert mem()['vus']==['abstraction']
    photo('quiz')
    p.get_by_role('button',name='Abstraction',exact=True).tap()
    assert p.locator('.flash-verdict.juste').count()==1
    photo('reponse')
    p.tap('#suiteFlash')
    assert mem()['vus'][-1]=='nash'
    assert p.locator('.binaire').count()
    photo('vrai')
    p.tap('[data-flash="lecture"]')
    assert not p.locator('[data-reponse]').count()
    photo('lecture')
    p.tap('[data-flash="visuel"]')
    p.wait_for_selector('#flashImage svg')
    photo('visuel')
    p.tap('#indiceFlash')
    assert p.locator('.flash-aide').inner_text()
    p.tap('[data-reponse="1"]')
    assert p.locator('.flash-verdict').count()==1
    p.tap('#quitteFlash')
    assert p.locator('#nav').is_visible()
    p.tap('#flash')
    assert mem()['mode']=='visuel'
    p.tap('[data-flash="lecture"]')
    for _ in range(6):
        p.tap('#suiteFlash')
    vus=mem()['vus']
    assert len(set(vus))==len(vus)==12
    p.reload()
    p.tap('#flash')
    assert mem()['mode']=='lecture' and mem()['vus'][:-1]==vus
    p.route('**/mots/*.js', lambda r:r.abort())
    p.tap('[data-flash="visuel"]')
    p.wait_for_selector('.flash-aide')
    assert p.locator('[data-reponse="0"]').is_enabled()
    p.tap('#suiteFlash')
    p.tap('[data-flash="quiz"]')
    p.wait_for_timeout(300)
    assert p.locator('#flashImage').count()==0
    assert len(set(mem()['vus']))==16
    assert base()==avant, 'La base de progression a changé'
    assert not erreurs, erreurs
    p.context.close()
    print('ok', largeur, theme, '16 cartes, retour, rechargement, indice et panne de maquette')

with sync_playwright() as pw:
    navigateur = pw.chromium.launch(args=['--disable-webgl'])
    for w,h in [(320,640),(390,844)]:
        for t in ['light','dark']:
            verifier(navigateur,w,h,t)
    navigateur.close()
srv.shutdown()

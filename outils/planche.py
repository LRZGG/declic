"""python3 outils/planche.py core-loop robinets ... : dessine ces maquettes à trois réglages (départ, minimum, maximum),
en clair et en sombre, à 320 et 390 pixels. Les images vont dans outils/images/. À regarder une par une, puis en zoomant."""
import functools, http.server, pathlib, sys, threading
from playwright.sync_api import sync_playwright

ICI = pathlib.Path(__file__).parent; APP = ICI.parent / 'app'; IMG = ICI / 'images'; IMG.mkdir(exist_ok=True); ids = sys.argv[1:]
if not ids: sys.exit('Donne au moins un mot : python3 outils/planche.py core-loop robinets')
class Muet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Muet, directory=str(APP))); threading.Thread(target=srv.serve_forever, daemon=True).start(); rates = 0
JS = """async ([ids, l]) => { const u = await import('./usine.js'), R = []; document.head.append(...document.querySelectorAll('body style, body link')); document.documentElement.style.cssText = 'height:auto;overflow:visible';
  document.body.innerHTML = `<div id="g" style="display:grid;grid-template-columns:repeat(3,${l - 32}px);gap:24px 16px;padding:12px;width:max-content"></div>`; document.body.style.cssText = 'display:block;overflow:visible;height:auto;max-width:none;position:static';
  for (const i of ids) for (const etat of ['départ', 'minimum', 'maximum']) { const d = document.createElement('div'), h = document.createElement('b'), m = document.createElement('div'); h.textContent = i + ', ' + etat; d.append(h, m); g.append(d);
    try { const f = await fetch('mots/' + i + '.js'); if (!f.ok) throw Error('fichier absent'); await u.tourne(m, await f.text()); if (etat !== 'départ') for (const e of m.querySelectorAll('input')) { e.value = etat === 'minimum' ? e.min : e.max; e.oninput(); await new Promise(r => setTimeout(r, 60)); }
      if (etat === 'départ') R.push([i, m.querySelectorAll('.iso-svg *').length]); } catch (e) { R.push([i, 'RATÉ ' + e.message]); } }
  return R; }"""
with sync_playwright() as pw:
    nav = pw.chromium.launch()
    for l in (390, 320):
        for th in ('light', 'dark'):
            p = nav.new_page(viewport={'width': 3 * l + 60, 'height': 900}, color_scheme=th, device_scale_factor=2); p.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); p.wait_for_timeout(900)
            r = p.evaluate(JS, [ids, l]); p.wait_for_timeout(1500); f = IMG / f'planche-{l}-{th}.png'; p.locator('#g').screenshot(path=f); p.close(); print(f.name)
            if l == 390 and th == 'light': [print('  ', i, n if isinstance(n, str) else f'{n} formes') for i, n in r]
            rates += sum(isinstance(n, str) for _, n in r)
sys.exit(bool(rates))

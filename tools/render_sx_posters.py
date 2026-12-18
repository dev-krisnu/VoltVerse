#!/usr/bin/env python3
"""Renders still posters (landscape and portrait WebP) of every background in assets/sx-manifest.json.
Posters are what phones, reduced-motion users and the loading moment show instead of the live animation.
Run: python3 tools/render_sx_posters.py [id ...]   (skips posters that exist unless ids are given)"""
import json, sys, pathlib, threading, socketserver, http.server, functools, time
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{srv.server_address[1]}/'
man = json.loads((ROOT / 'assets/sx-manifest.json').read_text())
only = set(sys.argv[1:]); t0 = time.time()
(ROOT / 'assets/backgrounds/posters').mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for bg in man['backgrounds']:
        if time.time() - t0 > 230: print('time budget reached; rerun to continue'); break
        for key, (w, h) in (('h', (1280, 720)), ('v', (540, 960))):
            out = ROOT / bg['poster'][key]
            if out.exists() and not only: continue
            if only and bg['id'] not in only: continue
            pg = b.new_page(viewport={'width': w, 'height': h})
            pg.goto(base + bg['file'] + '?dpr=1&theme=dark', wait_until='load'); pg.wait_for_timeout(3500)
            tmp = out.with_suffix('.png'); pg.screenshot(path=str(tmp)); pg.close()
            Image.open(tmp).convert('RGB').save(out, 'WEBP', quality=72, method=6); tmp.unlink()
            print(bg['id'], key, out.stat().st_size // 1024, 'KB')
    b.close()

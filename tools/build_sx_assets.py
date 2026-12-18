#!/usr/bin/env python3
"""Builds self-contained intro and background pages from the original design files in design-source/.
Run: python3 tools/build_sx_assets.py   (needs node and network access to npm for the tailwindcss CLI)
Output: assets/intros/*.html, assets/backgrounds/*.html, assets/sx-manifest.json
Originals are never edited. To add a background or intro: drop the file in design-source/, add an entry in INTROS or BACKGROUNDS below, run this script, then tools/render_sx_posters.py."""
import json, re, subprocess, tempfile, os, pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / 'design-source', ROOT / 'assets'

INTROS = [  # id, source file, seconds the overlay stays up, title
    ('assemble', 'SIMULATE_X__ELECTRICAL__-_Opening_Animation.html', 4.4, 'Facet assembly'),
    ('levitation', 'SIMULATE_X__ELECTRICAL__-_3D_Magnetic_Levitation_Opening.html', 3.8, 'Magnetic levitation'),
    ('blueprint', 'SIMULATE_X__ELECTRICAL__-_High-Voltage_Blueprint-to-Crystal_Opening.html', 3.8, 'Blueprint to crystal'),
    ('pendulum', 'SIMULATE_X__ELECTRICAL____Harmonic_Pendulum___Ray-Traced_Refraction_Lock.html', 4.0, 'Harmonic pendulum'),
    ('splash-bar', 'SIMULATE_X__ELECTRICAL__-_Opening_Website_View.html', 3.4, 'Crystal and progress bar'),
    ('splash-pulse', 'SIMULATE_X__ELECTRICAL__-_Opening_Landing_View.html', 3.4, 'Crystal and pulse'),
]
BACKGROUNDS = [  # id, source file, title
    ('midnight-coffee', 'Aesthetic_Midnight-Navy___Roasted-Coffee_Nature_Study_Ambiance___Ambient_Music_Background.html', 'Midnight navy and coffee'),
    ('warm-lofi', 'Aesthetic_Warm_Dark-Brown_Lo-Fi_Study_Ambiance___Ambient_Music_Background.html', 'Warm lo-fi study'),
    ('calm-nature', 'Calm_Nature___Study_Dark_Background.html', 'Calm nature'),
    ('dark-botanical', 'Dark_Botanical___Electrical_Study_Background.html', 'Dark botanical'),
    ('hydro-dam', 'Hydroelectric_Dam___Gorge_Reservoir_Night-Mode_Study_Ambiance__1_.html', 'Hydroelectric dam'),
    ('isometric-lattice', 'Isometric_Circuit-Lattice___Stator_Winding_Background.html', 'Isometric circuit lattice'),
    ('neon-transformer', 'Minimal_Neon_Transformer___Transmission_Tower_Background.html', 'Neon transformer and tower'),
    ('substation-phasor', 'Minimal_Substation_Busbar___Harmonic_Phasor_Field.html', 'Substation phasor field'),
    ('hv-cable', 'Minimalist_Neon_3-Core_HV_Power_Cable___Dielectric_Field.html', 'HV cable'),
    ('coastal-wind', 'Nocturnal_Blue-Vibe_Coastal_Wind_Farm___Highway_Study_Background.html', 'Coastal wind farm'),
    ('railway-viaduct', 'Nocturnal_Electric_Railway_Viaduct__Train___Traction_Substation_Study_Background.html', 'Railway viaduct'),
    ('geothermal', 'Nocturnal_Geothermal_Steam_Plant___Volcanic_Valley_Power_Grid_Study_Background.html', 'Geothermal valley'),
    ('offshore-hvdc', 'Offshore_Wind_Farm__HVDC_Platform___Moonlit_Pier_Study_Background.html', 'Offshore wind and HVDC'),
    ('serene-blue', 'Serene_Blue-Vibe_Natural_Electrical_Night_Study_Background__1_.html', 'Serene blue night'),
]

EMBED_JS = r"""<script>/* sx-embed: quality cap, no audio, pausable animation, theme flag */
(function(){var q=new URLSearchParams(location.search),cap=parseFloat(q.get('dpr')||'1.5'),real=window.devicePixelRatio||1;
try{Object.defineProperty(window,'devicePixelRatio',{get:function(){return Math.min(real,cap)}})}catch(e){}
window.AudioContext=window.webkitAudioContext=undefined;
var paused=false,queue=[],raf=window.requestAnimationFrame.bind(window);
window.requestAnimationFrame=function(cb){if(paused){queue.push(cb);return 0}return raf(cb)};
addEventListener('message',function(e){var d=e.data||{};if(d.type==='sx-pause')paused=true;else if(d.type==='sx-resume'&&paused){paused=false;var l=queue;queue=[];l.forEach(function(f){raf(f)})}});
var t=q.get('theme')==='light'?'light':'dark';document.documentElement.setAttribute('data-sx-theme',t);if(t==='dark')document.documentElement.classList.add('dark');
})();</script>"""

FONTS = {
    'Montserrat': ('montserrat-latin-wght-normal.woff2', '400 700'),
    'Plus Jakarta Sans': ('plus-jakarta-sans-latin-wght-normal.woff2', '400 700'),
    'Inter': ('inter-latin-wght-normal.woff2', '100 900'),
    'JetBrains Mono': ('jetbrains-mono-latin-wght-normal.woff2', '100 800'),
}

def font_css(html):
    css = ''
    for fam, (file, w) in FONTS.items():
        if fam in html or fam.replace(' ', '+') in html:
            css += f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(../fonts/{file}) format("woff2")}}'
    return css

def tailwind_css(markup, config_obj):
    with tempfile.TemporaryDirectory() as d:
        d = pathlib.Path(d)
        (d / 'in.css').write_text('@tailwind base;@tailwind components;@tailwind utilities;')
        (d / 'page.html').write_text(markup)
        cfg = f"module.exports={{content:['{d}/page.html'],{('...' + config_obj) if False else ''}"
        cfg = 'module.exports=Object.assign(' + (config_obj or '{}') + ',{content:["' + str(d / 'page.html') + '"]});'
        (d / 'tw.config.cjs').write_text(cfg)
        r = subprocess.run(['npx', '--yes', 'tailwindcss@3.4.17', '-c', str(d / 'tw.config.cjs'), '-i', str(d / 'in.css'), '-o', str(d / 'out.css'), '--minify'], capture_output=True, text=True)
        if r.returncode: raise SystemExit(r.stderr)
        return (d / 'out.css').read_text()

def extract_config(html):
    m = re.search(r'<script>\s*tailwind\.config\s*=\s*(\{.*?\})\s*;?\s*</script>', html, re.S)
    return (m.group(1), m.group(0)) if m else (None, None)

def clean(html):
    cfg, block = extract_config(html)
    if block: html = html.replace(block, '')
    html = re.sub(r'<script src="https://cdn\.tailwindcss\.com"></script>', '', html)
    html = re.sub(r'<link[^>]+(?:fonts\.googleapis|fonts\.gstatic|cdnjs\.cloudflare)[^>]*>', '', html)
    return html, cfg

def inject(html, css, extra_css=''):
    head_add = EMBED_JS + f'<style>{font_css(html)}{css}{extra_css}</style>'
    return re.sub(r'<head[^>]*>', lambda m: m.group(0) + '\n' + head_add, html, count=1)

def depth_block(html, start_tag_idx):
    depth, i = 0, start_tag_idx
    for m in re.finditer(r'<div\b|</div>', html[start_tag_idx:]):
        depth += 1 if m.group(0) == '<div' else -1
        if depth == 0: return html[start_tag_idx:start_tag_idx + m.end()]
    raise ValueError('unbalanced div')

def dark_variant_css(html):
    """The four alabaster intros are light-only in the originals. This adds a dark stage: same logo and motion, deep navy backdrop, light wordmark."""
    names = set(re.findall(r'\.([\w-]+)\s*\{[^}]*243, 242, 238[^}]*\}', html))
    css = 'html[data-sx-theme=dark]{--bg-alabaster:#070D19}html[data-sx-theme=dark],html[data-sx-theme=dark] body{background:#070D19!important}'
    for n in names:
        css += f'html[data-sx-theme=dark] .{n}{{background:radial-gradient(circle at 50% 45%,rgba(46,98,140,.42) 0%,#0a1426 55%,#050a14 100%)!important}}'
    css += 'html[data-sx-theme=dark] [id^="brand"],html[data-sx-theme=dark] [id^="brand"] *{color:#F3F6FA!important}html[data-sx-theme=dark] [class*="text-[#1"]{color:#F3F6FA!important}html[data-sx-theme=dark] .brand-title,html[data-sx-theme=dark] .brand-subtitle{color:#F3F6FA!important}'
    return css

def build_embed(src_name, folder, hide_css=''):
    html = (SRC / folder / src_name).read_text(encoding='utf-8')
    html, cfg = clean(html)
    css = tailwind_css(html, cfg)
    if folder == 'intros': hide_css += dark_variant_css(html)
    return inject(html, css, hide_css)

def build_splash(src_name, overlay_id, js, hide_css):
    html = (SRC / 'intros' / src_name).read_text(encoding='utf-8')
    html, cfg = clean(html)
    styles = '\n'.join(re.findall(r'<style[^>]*>.*?</style>', html, re.S))
    i = html.find(f'id="{overlay_id}"'); i = html.rfind('<div', 0, i)
    overlay = depth_block(html, i)
    overlay = re.sub(r'<button[^>]*id="skip-intro-btn".*?</button>', '', overlay, flags=re.S)
    page = f'<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Simulate-X Electrical</title>{styles}</head><body>{overlay}<script>{js}</script></body></html>'
    css = tailwind_css(page, cfg)
    return inject(page, css, hide_css)

SPLASH_BAR_JS = """(function(){var bar=document.getElementById('splash-progress-bar'),st=document.getElementById('splash-status-text');
bar.style.width='15%';st.textContent='Assembling geometry...';
setTimeout(function(){bar.style.width='62%';st.textContent='Loading 3D core...'},750);
setTimeout(function(){bar.style.width='100%';st.textContent='Simulate-X Electrical ready'},1650);})();"""
SPLASH_PULSE_JS = """(function(){var $=function(i){return document.getElementById(i)},bar=$('intro-progress-bar'),pct=$('intro-percent'),st=$('intro-status-text'),ty=$('intro-typography'),svg=$('intro-svg-logo');
var steps=[[15,'ASSEMBLING GEOMETRY...'],[45,'LOADING 3D CORE...'],[75,'PREPARING THE LIBRARY...'],[100,'SIMULATE-X ELECTRICAL READY']];
svg.classList.add('animate-intro');setTimeout(function(){ty.classList.remove('opacity-0','translate-y-4')},550);
var p=0,t=setInterval(function(){p=Math.min(100,p+2);bar.style.width=p+'%';pct.textContent=p+'%';for(var i=0;i<steps.length;i++){if(p<=steps[i][0]){st.textContent=steps[i][1];break}}if(p>=100)clearInterval(t)},42);})();"""

def main():
    (OUT / 'intros').mkdir(parents=True, exist_ok=True); (OUT / 'backgrounds').mkdir(parents=True, exist_ok=True)
    hide_replay = '#replayBtn,#replayButton,#skip-intro-btn,#replay-intro-btn{display:none!important}html,body{overflow:hidden}'
    manifest = {'intros': [], 'backgrounds': []}
    for id_, f, secs, title in INTROS:
        if id_ == 'splash-bar': out = build_splash(f, 'splash-overlay', SPLASH_BAR_JS, hide_replay)
        elif id_ == 'splash-pulse': out = build_splash(f, 'intro-overlay', SPLASH_PULSE_JS, hide_replay)
        else: out = build_embed(f, 'intros', hide_replay)
        (OUT / 'intros' / f'{id_}.html').write_text(out, encoding='utf-8')
        manifest['intros'].append({'id': id_, 'file': f'assets/intros/{id_}.html', 'seconds': secs, 'title': title})
        print('intro', id_, len(out) // 1024, 'KB')
    for id_, f, title in BACKGROUNDS:
        out = build_embed(f, 'backgrounds', 'html,body{margin:0;overflow:hidden}')
        (OUT / 'backgrounds' / f'{id_}.html').write_text(out, encoding='utf-8')
        manifest['backgrounds'].append({'id': id_, 'file': f'assets/backgrounds/{id_}.html', 'poster': {'h': f'assets/backgrounds/posters/{id_}-h.webp', 'v': f'assets/backgrounds/posters/{id_}-v.webp'}, 'title': title})
        print('bg', id_, len(out) // 1024, 'KB')
    (OUT / 'sx-manifest.json').write_text(json.dumps(manifest, indent=2) + '\n')
    (ROOT / 'js' / 'sx-assets.js').write_text('/* generated by tools/build_sx_assets.py: do not edit */\nwindow.SX_ASSETS = ' + json.dumps(manifest, separators=(',', ':')) + ';\n')

if __name__ == '__main__': main()

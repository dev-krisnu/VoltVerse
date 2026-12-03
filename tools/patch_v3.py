import re, glob
NAV = re.compile(r'(<nav class="app-nav[^"]*"[^>]*>)(.*?)(</nav>)', re.S)
TAB = re.compile(r'<a [^>]*class="nav-tab"[^>]*>.*?</a>', re.S)
def trim_nav(m):
    tabs = TAB.findall(m.group(2))
    keep = []
    cur = [i for i, t in enumerate(tabs) if 'aria-current="page"' in t]
    for i, t in enumerate(tabs):
        h = re.search(r'href="([^"]*)"', t).group(1)
        if h == 'index.html#library':   # Library == Home, drop it everywhere
            continue
        keep.append((i, t, h))
    home = [k for k in keep if k[2] == 'index.html']
    rest = [k for k in keep if k[2] != 'index.html']
    c = cur[0] if cur else 0
    # current page + nearest siblings, at most 3 page buttons
    rest.sort(key=lambda k: abs(k[0] - c))
    pick = sorted(rest[:3], key=lambda k: k[0])
    return m.group(1) + ''.join(k[1] for k in home + pick) + m.group(3)
CARD = re.compile(r'\s*<a href="[^"]*"[^>]*class="block[^"]*border-cyan-500/40[^"]*"[^>]*>.*?</a>', re.S)
for f in glob.glob('*.html'):
    s = o = open(f, encoding='utf-8').read()
    s = NAV.sub(trim_nav, s)
    s = CARD.sub('', s)                        # "Next:" / "Explore more" suggestion cards
    if 'css/glass.css' not in s and '</head>' in s:
        s = s.replace('</head>', '<link rel="stylesheet" href="css/glass.css"><script src="js/vx.js" defer></script></head>', 1)
    if s != o: open(f, 'w', encoding='utf-8').write(s); print('patched', f)

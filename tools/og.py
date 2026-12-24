"""Desenha as imagens de compartilhamento: og-image.png (português) e og-image-en.png (inglês), 1200 x 630.
Usa as cores, as fontes e os mapas do próprio site (index.html, já gerado). Precisa do Playwright e do Chrome.
Uso: python tools/og.py (depois de python tools/build.py)"""
import os, re
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
FONTS = '\n'.join(re.findall(r'<link rel="(?:preconnect|stylesheet)" href="https://fonts\.(?:googleapis|gstatic)\.com[^>]*>', html))
BR, AU = (re.search(rf'<svg class="map-{x}".*?</svg>', html, re.S)[0] for x in ('br', 'au'))
TEXTOS = {'og-image.png': ('pt-BR', 'na', 'Brasileiros <i>na</i> Austrália', 'Criadores, cidades, agências, apps e guia de chegada'),
          'og-image-en.png': ('en-AU', 'in', 'Brazilians <i>in</i> Australia', 'Creators, cities, agencies, apps and an arrival guide')}
CSS = '''*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;border:14px solid #003c3c;background:#fff;color:#003c3c;display:grid;align-content:center;justify-items:center;gap:26px;position:relative;font-family:"Stack Sans Headline"}
.m{font-weight:280;font-size:46px;letter-spacing:-.04em}.m b{font-weight:inherit;color:#008c78}.m b+span+b{color:#fab400}.m span{font:600 24px "Instrument Sans";letter-spacing:0;color:#456f6c;margin:0 3px}
h1{display:flex;align-items:center;gap:32px;font-weight:280;font-size:80px;letter-spacing:-.03em;line-height:1.1;white-space:nowrap}h1 i{font-style:normal;color:#008c78}
svg{height:88px;width:auto}.map-br path{fill:#008c78}.map-au path{fill:#fab400}
p{font:400 30px "Space Grotesk";color:#456f6c}
body::after{content:"";position:absolute;inset:auto 0 0 0;height:16px;background:linear-gradient(90deg,#008c78 50%,#fab400 50%)}'''

with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome')
    g = b.new_page(viewport={'width': 1200, 'height': 630})
    for arq, (lang, na, titulo, sub) in TEXTOS.items():
        g.set_content(f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8">{FONTS}<style>{CSS}</style></head><body>'
                      f'<div class="m"><b>BR</b><span>{na}</span><b>AU</b></div><h1>{BR}<span>{titulo}</span>{AU}</h1><p>{sub}</p></body></html>', wait_until='networkidle')
        g.evaluate('document.fonts.ready')
        if not g.evaluate("document.fonts.check('280 80px \"Stack Sans Headline\"') && [...document.fonts].some(f => f.status === 'loaded')"):
            raise SystemExit('a fonte do título não carregou')
        g.screenshot(path=os.path.join(ROOT, arq))
        print(arq)
    b.close()
# Brasileiros na Austrália: gera o site publicado a partir de _src/site.html.
#
# _src/site.html é a fonte (todos os dados: CREATORS_RAW, AGENCIES_RAW, APPS, PROFILES, DICT, FACTS, REELS, guia, I18N).
# Ele não é publicado (o GitHub Pages ignora pastas que começam com "_"). Rode depois de qualquer mudança:
#     python tools/build.py
#
# O que sai:
#   index.html, agencias/, apps-e-perfis/, ...   uma página de verdade por seção, em português, na raiz
#   en/, en/agencies/, en/apps-and-accounts/...    as mesmas páginas em inglês, independentes
#   */index.md                                     cada página em Markdown, para assistentes de IA
#   assets/site.css, assets/site.js                estilo e scripts compartilhados (filtros, busca, quiz)
#   404.html, sitemap.xml (com hreflang), llms.txt, llms-full.txt, llms-full-en.txt
#
# O conteúdo de cada página já vem renderizado no HTML (o Chrome sem janela roda a fonte nas duas línguas e
# guarda o resultado), então buscadores e robôs de IA leem tudo sem rodar JavaScript. Cada página tem título,
# descrição, canonical, hreflang, Open Graph, trilha (breadcrumb) e JSON-LD próprios.
import re, os, json, html as H, subprocess, tempfile, datetime, hashlib, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://brasileirosnaaustralia.biblioverse.org/'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
SRC = os.path.join(ROOT, '_src', 'site.html')
TODAY = datetime.date.today().isoformat()
PUBLISHED = '2026-10-14'  # primeira publicação no GitHub Pages
MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

# chave (id da seção na fonte), caminho em português, caminho em inglês, tipo schema.org
PAGES = [('criadores', '', '', 'CollectionPage'),
         ('agencias', 'agencias/', 'agencies/', 'CollectionPage'),
         ('apps', 'apps-e-perfis/', 'apps-and-accounts/', 'CollectionPage'),
         ('fatos', 'conheca-a-australia/', 'australia-facts/', 'WebPage'),
         ('cidades', 'qual-cidade/', 'which-city/', 'WebPage'),
         ('guia', 'guia-de-chegada/', 'arrival-guide/', 'WebPage'),
         ('dicionario', 'girias/', 'slang/', 'CollectionPage'),
         ('reels', 'videos/', 'videos/', 'CollectionPage'),
         ('sobre', 'sobre/', 'about/', 'AboutPage'),
         ('privacidade', 'privacidade/', 'privacy/', 'WebPage')]
SLUG = {k: {'pt': pt, 'en': 'en/' + en} for k, pt, en, _ in PAGES}
KIND = {k: t for k, _, _, t in PAGES}
PAGE_ORDER = [k for k, *_ in PAGES]
TAB_ORDER = [k for k in PAGE_ORDER if k != 'privacidade']  # a privacidade não tem aba: o link fica no rodapé
path = lambda k, lang: '/' + SLUG[k][lang]
url = lambda k, lang: BASE + SLUG[k][lang]

# ------------------------------------------------------------------ fonte: data de atualização
raw = open(SRC, 'rb').read().decode('utf-8')
NL = '\r\n' if '\r\n' in raw else '\n'
src = raw.replace('\r\n', '\n')
d_ = datetime.date.today()
upd_pt = f'<span data-i18n="kupd">Atualizado em <time datetime="{TODAY}">{d_.day} de {MESES[d_.month - 1]} de {d_.year}</time></span>'
upd_en = f'Updated <time datetime=\\"{TODAY}\\">{d_.day} {MONTHS[d_.month - 1]} {d_.year}</time>'
src = re.sub(r'<!-- upd:start -->.*?<!-- upd:end -->', lambda m: f'<!-- upd:start -->{upd_pt}<!-- upd:end -->', src, flags=re.S)
src = re.sub(r'"kupd": "(?:[^"\\]|\\.)*"', lambda m: f'"kupd": "{upd_en}"', src)  # aceita \" dentro do valor
src = re.sub(r'<!-- seo:start -->.*?<!-- seo:end -->', '<!-- seo:start --><!-- JSON-LD gerado por página em tools/build.py --><!-- seo:end -->', src, flags=re.S)
if src.replace('\n', NL) != raw:
    open(SRC, 'w', encoding='utf-8', newline='').write(src.replace('\n', NL))

# ------------------------------------------------------------------ Chrome: dados e HTML renderizado nas duas línguas
EXPORT = r'''
window.__BNA=function(lang){LANG=lang;renderAll();return{
 creators:creators.map(c=>({...c,cityL:c.city?tC(c.city):"",typesL:c.types.map(tT)})),
 agencies,
 apps:APPS.map(([c,items])=>[tA(c),items.map(([n,d,u])=>[tA(n),tA(d),u]).sort((a,b)=>a[0].localeCompare(b[0],lang,{sensitivity:"base"}))]),
 profiles:PROFILES.map(([c,l])=>[tP(c),l]),
 dict:DICT,facts:FACTS,
 reels:REELS.map((r,i)=>[EN()&&REELS_EN[i]||r[0],r[1]]).filter(r=>r[1]),
 cities:CITYDATA.map((c,i)=>{const e=CITY_EN[i];const g=k=>EN()?e[k]:c[k];return{n:c.n,c:c.c,st:c.st,rent:c.rent,sum:c.sum,win:c.win,pop:g("pop"),reg:g("reg"),pro:g("pro"),con:g("con"),bom:g("bom"),s:c.s}})
}};
'''

DUMP = r'''<pre id="o"></pre><script>
const inl=el=>[...el.childNodes].map(n=>n.nodeType===3?n.textContent:n.nodeType!==1?"":n.tagName==="A"?`[${n.textContent.trim()}](${n.href})`:n.tagName==="B"||n.tagName==="STRONG"?`**${inl(n).trim()}**`:inl(n)).join("").replace(/\s+/g," ");
function md(el){const o=[];for(const c of el.children){const t=c.tagName;
  if(t==="H2")o.push("### "+inl(c).trim());
  else if(t==="H3")o.push("#### "+inl(c).trim());
  else if(t==="UL"||t==="OL")o.push([...c.children].map(li=>"- "+inl(li).trim()).join("\n"));
  else if(t==="DIV"&&c.classList.contains("phones"))o.push([...c.children].map(x=>`- **${txt(x.querySelector("b"))}**: ${txt(x.querySelector("span"))}`).join("\n"));
  else if(t==="DIV"&&[...c.children].some(x=>/^(H2|H3|P|UL|OL|DIV)$/.test(x.tagName)))o.push(md(c));
  else{const s=inl(c).trim();if(s)o.push(s)}}
  return o.filter(Boolean).join("\n\n")}
const txt=el=>el?inl(el).trim():"";
const out={};
for(const lang of ["pt","en"]){
  const d=window.__BNA(lang);
  d.title=document.title;
  d.lede=txt(document.querySelector(".hero .lede"));
  d.lede2=txt(document.querySelector(".hero .lede2"));
  d.footer=[...document.querySelectorAll("footer .wrap > span")].map(txt);
  d.sec={};
  document.querySelectorAll("main section").forEach(s=>{d.sec[s.id]={h:txt(s.querySelector("h2")),p:txt(s.querySelector(".sh p")),
    notes:[...s.querySelectorAll(".costbox p.src, .popcard p.src")].map(txt),
    src:[...s.querySelectorAll(".fsrc a")].map(a=>[a.textContent.trim(),a.href])}});
  d.tabs=Object.fromEntries([...document.querySelectorAll(".tab")].map(t=>[t.dataset.tab,t.textContent.trim()]));
  d.guide=[...document.querySelectorAll("#guide details")].map(x=>({t:txt(x.querySelector("summary h2")),s:txt(x.querySelector("summary p")),
    h:[...x.querySelectorAll(".leg-body h3")].map(txt),body:md(x.querySelector(".leg-body"))}));
  d.join=[txt(document.querySelector("#criadores .join h3")),txt(document.querySelector("#criadores .join p"))];
  d.notice=txt(document.querySelector("#criadores .notice"));
  d.faqh=txt(document.querySelector("#faq h2"));d.faqp=txt(document.querySelector("#faq .faq-note"));
  d.faq=[...document.querySelectorAll("#faq details")].map(x=>[txt(x.querySelector("summary")),txt(x.querySelector("p"))]);
  d.priv=md(document.querySelector("#privacidade .prose"));
  d.about={label:txt(document.querySelector("#sobre .about-id .label")),name:txt(document.querySelector("#sobre .about-id h2")),
    role:txt(document.querySelector("#sobre .role")),body:[...document.querySelectorAll("#sobre .about-body > p:not(.label)")].map(txt)};
  d.html={sections:{},hero:document.querySelector(".hero").outerHTML,footer:document.querySelector("footer .wrap").innerHTML,
    hint:document.querySelector("#hint span").innerHTML,na:document.querySelector(".brand i").textContent};
  document.querySelectorAll("main section").forEach(s=>{d.html.sections[s.id]=s.outerHTML});
  out[lang]=d;
}
document.getElementById("o").textContent=JSON.stringify(out);
</script>'''


def load():
    i = src.rindex('\n})();\n</script>')
    s = src[:i] + EXPORT + src[i:]
    s = s.replace('</body>', DUMP + '</body>', 1)
    page = os.path.join(tempfile.gettempdir(), 'bna-dump.html')
    open(page, 'w', encoding='utf-8').write(s)
    r = subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--allow-file-access-from-files',
                        '--virtual-time-budget=5000', '--dump-dom', 'file:///' + page.replace('\\', '/')],
                       capture_output=True, encoding='utf-8')
    m = re.search(r'<pre id="o">(.*?)</pre>', r.stdout, re.S)
    if not m or not m.group(1).strip():
        raise SystemExit('O Chrome não devolveu os dados. stderr:\n' + r.stderr[-2000:])
    return json.loads(H.unescape(m.group(1)))


D = load()
P, E = D['pt'], D['en']
DATA = {'pt': P, 'en': E}
ig = lambda h: f'https://www.instagram.com/{h}/'
esc = lambda s: H.escape(s, quote=True)

W = {'pt': {'site': 'Brasileiros na Austrália', 'nocity': 'Cidade indefinida', 'aussie': 'australiano de coração brasileiro',
            'office': 'escritório na Austrália', 'focus': 'foco na Austrália', 'apps': 'Apps e serviços', 'profiles': 'Perfis',
            'rent': 'Aluguel de apartamento por semana', 'pop': 'População', 'max': 'Máxima em janeiro e julho',
            'visa': 'Visto', 'jobs': 'Emprego', 'br': 'Comunidade brasileira', 'pro': 'A favor', 'con': 'Contra',
            'good': 'Bom para', 'src': 'Fontes', 'stats': 'Números', 'popcities': 'Cidades mais populosas',
            'other': 'Outra língua', 'home': 'Início', 'sections': 'Seções', 'crumbs': 'Você está em',
            'brand': 'Brasileiros na Austrália, página inicial', 'clocks': 'Horário agora nas capitais australianas',
            'menu': 'Abrir menu', 'close': 'Fechar', 'md': 'Esta página em Markdown',
            'full_other': f'[Full content in English]({BASE}llms-full-en.txt)'},
     'en': {'site': 'Brazilians in Australia', 'nocity': 'City to be confirmed', 'aussie': 'Australian with a Brazilian heart',
            'office': 'office in Australia', 'focus': 'Australia focus', 'apps': 'Apps and services', 'profiles': 'Accounts',
            'rent': 'Unit rent per week', 'pop': 'Population', 'max': 'Max temperature in January and July',
            'visa': 'Visa', 'jobs': 'Jobs', 'br': 'Brazilian community', 'pro': 'Pros', 'con': 'Cons',
            'good': 'Good for', 'src': 'Sources', 'stats': 'Key numbers', 'popcities': 'Most populous cities',
            'other': 'Other language', 'home': 'Home', 'sections': 'Sections', 'crumbs': 'You are here',
            'brand': 'Brazilians in Australia, home page', 'clocks': 'Current time in Australian capital cities',
            'menu': 'Open menu', 'close': 'Close', 'md': 'This page in Markdown',
            'full_other': f'[Conteúdo completo em português]({BASE}llms-full.txt)'}}

N = {'criadores': len(P['creators']), 'agencias': len(P['agencies']), 'apps': sum(len(i) for _, i in P['apps']),
     'perfis': sum(len(i) for _, i in P['profiles']), 'dicionario': len(P['dict']), 'cidades': len(P['cities']),
     'guia': len(P['guide']), 'reels': len(P['reels'])}

# título e descrição de cada página (os números vêm dos dados)
META = {
    'criadores': {'pt': ('Brasileiros na Austrália | Criadores de conteúdo, cidades e guia de chegada',
                         f"Diretório com {N['criadores']} brasileiros que criam conteúdo sobre a vida na Austrália, por cidade e tipo de conteúdo, mais agências, apps, comparador de cidades e guia de chegada."),
                  'en': ('Brazilians in Australia | Content creators, cities and arrival guide',
                         f"A directory of {N['criadores']} Brazilians making content about life in Australia, by city and content type, plus study agencies, apps, a city comparison and an arrival guide.")},
    'agencias': {'pt': ('Agências de intercâmbio para a Austrália | Brasileiros na Austrália',
                        f"{N['agencias']} agências de intercâmbio para a Austrália em ordem alfabética, com o Instagram de cada uma e quem tem foco ou escritório no país. Compare antes de fechar."),
                 'en': ('Study abroad agencies for Australia | Brazilians in Australia',
                        f"{N['agencias']} Brazilian study abroad agencies for Australia in alphabetical order, with their Instagram and which ones focus on Australia or have an office there.")},
    'apps': {'pt': ('Apps para morar na Austrália | Brasileiros na Austrália',
                    f"{N['apps']} apps e serviços que brasileiros usam no dia a dia na Austrália (banco, aluguel, transporte, emprego, saúde) e {N['perfis']} perfis que ajudam a entender o país."),
             'en': ('Apps for living in Australia | Brazilians in Australia',
                    f"{N['apps']} apps and services Brazilians use every day in Australia (banking, rentals, transport, jobs, health) and {N['perfis']} accounts that help you understand the country.")},
    'fatos': {'pt': ('Conheça a Austrália: fatos e números | Brasileiros na Austrália',
                     'O essencial sobre a Austrália antes de chegar: população, geografia, governo, economia, natureza, esporte e as 25 cidades mais populosas, com dados oficiais.'),
              'en': ('Australia 101: facts and figures | Brazilians in Australia',
                     'The essentials about Australia before you arrive: population, geography, government, economy, nature, sport and the 25 most populous cities, from official data.')},
    'cidades': {'pt': ('Qual a melhor cidade da Austrália para morar? | Brasileiros na Austrália',
                       f"Compare {N['cidades']} cidades australianas lado a lado: aluguel, clima, emprego, comunidade brasileira e visto regional. Responda quatro perguntas e veja quais combinam com você."),
                'en': ('Which Australian city should you live in? | Brazilians in Australia',
                       f"Compare {N['cidades']} Australian cities side by side: rent, weather, jobs, Brazilian community and regional visa benefits. Answer four questions to see your best matches.")},
    'guia': {'pt': ('Guia de chegada na Austrália passo a passo | Brasileiros na Austrália',
                    f"Do Brasil até o primeiro carro em {N['guia']} etapas: visto, seguro saúde, TFN, banco, celular, aluguel e trabalho, com valores conferidos e perguntas frequentes."),
             'en': ('Moving to Australia: step-by-step arrival guide | Brazilians in Australia',
                    f"From Brazil to your first car in {N['guia']} steps: visa, health cover, TFN, bank, phone, rentals and work, with checked figures and frequently asked questions.")},
    'dicionario': {'pt': ('Gírias australianas com tradução | Brasileiros na Austrália',
                          f"{N['dicionario']} gírias e termos australianos do dia a dia, de arvo a servo, com o significado em português e em inglês."),
                   'en': ('Aussie slang dictionary | Brazilians in Australia',
                          f"{N['dicionario']} everyday Australian slang words and terms, from arvo to servo, with their meaning in English and Portuguese.")},
    'reels': {'pt': ('Vídeos sobre a Austrália para brasileiros | Brasileiros na Austrália',
                     'Vídeos curtos sobre a Austrália para brasileiros: comparações, curiosidades e o que ninguém conta antes da mudança.'),
              'en': ('Videos about Australia for Brazilians | Brazilians in Australia',
                     'Short videos about Australia for Brazilians: comparisons, fun facts and what nobody tells you before the move.')},
    'sobre': {'pt': ('Sobre | Brasileiros na Austrália', 'Quem fez o Brasileiros na Austrália, por que o diretório existe e outros projetos para conhecer o Brasil e a Austrália.'),
              'en': ('About | Brazilians in Australia', 'Who made Brazilians in Australia, why the directory exists and other projects about Brazil and Australia.')},
    'privacidade': {'pt': ('Privacidade | Brasileiros na Austrália', 'O que o Brasileiros na Austrália registra, de onde vem a lista de criadores, como pedir correção ou retirada e quais serviços de terceiros o site usa.'),
                    'en': ('Privacy | Brazilians in Australia', 'What Brazilians in Australia records, where the creators list comes from, how to ask for a correction or removal and which third-party services the site uses.')},
}


def h1(k, lang):  # título visível da página
    if k == 'sobre':
        return 'Sobre' if lang == 'pt' else 'About'
    return DATA[lang]['sec'][k]['h']


def label(k, lang): return DATA[lang]['tabs'].get(k) or h1(k, lang)


# ------------------------------------------------------------------ Markdown (llms-full e uma versão por página)
def creators_by_city(d, lang):
    groups = {}
    for c in d['creators']:
        groups.setdefault(c['cityL'] or '', []).append(c)
    keys = sorted((k for k in groups if k), key=lambda k: (-len(groups[k]), k)) + ([''] if '' in groups else [])
    return [(k or W[lang]['nocity'], groups[k]) for k in keys]


def creator_line(c, lang):
    extra = f", {W[lang]['aussie']}" if c['au'] else ''
    return f"- [{c['name']}]({ig(c['handle'])}) @{c['handle']}: {', '.join(c['typesL'])}{extra}"


def badge(b, lang): return {2: W[lang]['office'], 1: W[lang]['focus']}.get(b, '')


def md_section(d, lang, k):
    w, s = W[lang], d['sec']
    head = lambda: [f"## {s[k]['h']}", '', s[k]['p'], '', f'Link: {url(k, lang)}', '']
    srcs = lambda: ([f"### {w['src']}", ''] + [f'- [{t}]({u})' for t, u in s[k]['src']] + ['']) if s[k]['src'] else []
    L2 = (lambda p, e: p) if lang == 'pt' else (lambda p, e: e)
    o = []
    if k == 'criadores':
        o += head()
        for city, cs in creators_by_city(d, lang):
            o += [f'### {city} ({len(cs)})', ''] + [creator_line(c, lang) for c in cs] + ['']
        o += [f"{d['join'][0]} {d['join'][1]}", '', d['notice'], '']
    elif k == 'agencias':
        o += head()
        for a in sorted(d['agencies'], key=lambda a: a['name'].lower()):
            bd = badge(a['b'], lang)
            o.append(f"- [{a['name']}]({ig(a['handle'])}) @{a['handle']}" + (f': {bd}' if bd else ''))
        o.append('')
    elif k == 'apps':
        o += head() + [f"### {w['apps']}", '']
        for cat, items in d['apps']:
            o += [f'#### {cat}', ''] + [f'- [{n}]({u}): {desc}' for n, desc, u in items] + ['']
        o += [f"### {w['profiles']}", '']
        for cat, items in d['profiles']:
            o += [f'#### {cat}', ''] + [f'- [{n}]({ig(h)}) @{h}' for n, h in items] + ['']
    elif k == 'fatos':
        f = d['facts']
        o += head() + [f"### {w['stats']}", ''] + [f'- **{L2(vp, ve)}** {L2(lp, le)}' for vp, ve, lp, le in f['stats']] + ['']
        o += [f'### {L2(tp, te)}\n\n{L2(dp, de)}\n' for tp, te, dp, de in f['facts']]
        fmt = (lambda n: f'{n:,}'.replace(',', '.')) if lang == 'pt' else (lambda n: f'{n:,}')
        o += [f"### {w['popcities']}", ''] + [f'{rk}. {L2(np_, ne)} ({st}): {fmt(pop)}' for rk, np_, ne, pop, st in f['cities']]
        o += [''] + s['fatos']['notes'] + [''] + srcs()
    elif k == 'cidades':
        o += head()
        for c in d['cities']:
            o += [f"### {c['n']} ({c['c']} · {c['st']})", '',
                  f"- {w['rent']}: A$ {c['rent']}", f"- {w['pop']}: {c['pop']}", f"- {w['max']}: {c['sum']} · {c['win']}",
                  f"- {w['visa']}: {c['reg']}", f"- {w['jobs']}: {c['s']['emprego']}/5 · {w['br']}: {c['s']['br']}/5",
                  f"- {w['pro']}: {c['pro']}", f"- {w['con']}: {c['con']}", f"- {w['good']}: {c['bom']}", '']
        o += s['cidades']['notes'] + [''] + srcs()
    elif k == 'guia':
        o += head()
        for i, g in enumerate(d['guide'], 1):
            o += [f"### {i}. {g['t']}", '', f"_{g['s']}_", '', g['body'], '']
        o += [f"## {d['faqh']}", '', d['faqp'], '', f"Link: {url('guia', lang)}#faq", '']
        for q, a in d['faq']:
            o += [f'### {q}', '', a, '']
    elif k == 'dicionario':
        o += head()
        o += [f'- **{t}**: {pt} ({en})' if lang == 'pt' else f'- **{t}**: {en}' for t, en, pt in d['dict']] + ['']
    elif k == 'reels':
        o += head() + [f'- [{t}]({u})' for t, u in d['reels']] + ['']
    elif k == 'sobre':
        a = d['about']
        o += [f"## {h1('sobre', lang)}", '', f'Link: {url("sobre", lang)}', '', f"{a['label']}: {a['name']}. {a['role']}", ''] + [p + '\n' for p in a['body']]
    elif k == 'privacidade':
        o += head() + [re.sub(r'file:///[^)#]*#contato-lista', url('criadores', lang) + '#contato-lista', d['priv']), '']
    return o


def tidy(lines): return re.sub(r'\n{3,}', '\n\n', '\n'.join(lines)).strip() + '\n'


def full(d, lang):
    w = W[lang]
    name = 'Brasileiros na Austrália' if lang == 'pt' else 'Brasileiros na Austrália (Brazilians in Australia)'
    out = [f"# {name}", '', f"> {d['lede']}", '', d['lede2'], '',
           f"{w['other']}: {w['full_other']}. " + ' '.join(d['footer'][1:]), '']
    for k in PAGE_ORDER:
        out += md_section(d, lang, k) + ['']
    return tidy(out)


def page_md(k, lang):
    d, w = DATA[lang], W[lang]
    other = 'en' if lang == 'pt' else 'pt'
    o = [f"# {h1(k, lang)} · {w['site']}", '', f"> {META[k][lang][1]}", '',
         f"URL: {url(k, lang)}", f"{w['other']}: {url(k, other)}index.md", ' '.join(d['footer'][1:]), '']
    body = md_section(d, lang, k)
    return tidy(o + body)


def index_md():
    p, e, s = P, E, P['sec']
    cnt = {'criadores': f"{N['criadores']} criadores", 'agencias': f"{N['agencias']} agências",
           'apps': f"{N['apps']} apps e serviços, {N['perfis']} perfis", 'cidades': f"{N['cidades']} cidades comparadas",
           'guia': f"{N['guia']} etapas e perguntas frequentes", 'dicionario': f"{N['dicionario']} termos", 'reels': f"{N['reels']} vídeos", 'fatos': '', 'sobre': '', 'privacidade': ''}
    o = ['# Brasileiros na Austrália', '', f"> {p['lede']}", '',
         'Diretório gratuito e bilíngue para brasileiros que vivem ou querem viver na Austrália, parte da BiblioVerse. '
         'Cada seção é uma página própria: o português (pt-BR) fica na raiz e o inglês (en-AU) em /en/. '
         'Todas as páginas trazem o conteúdo completo no HTML e também têm uma versão em Markdown (index.md). '
         f"Atualizado em {TODAY}.", '',
         '## Conteúdo completo', '',
         f'- [Conteúdo completo em português]({BASE}llms-full.txt): todos os criadores por cidade, agências, apps, perfis, fatos, cidades, guia de chegada, dicionário e vídeos',
         f'- [Full content in English]({BASE}llms-full-en.txt): the same content in English', '',
         '## Páginas', '']
    for k in PAGE_ORDER:
        desc = s[k]['p'] if k != 'sobre' else META['sobre']['pt'][1]
        o.append(f"- [{h1(k, 'pt')}]({url(k, 'pt')}): {desc}" + (f" ({cnt[k]})" if cnt[k] else '') + f" · [Markdown]({url(k, 'pt')}index.md)")
    o += ['', f"## {p['faqh']}", '', f"{p['faqp']} Link: {url('guia', 'pt')}#faq", ''] + [f'- **{q}** {a}' for q, a in p['faq']]
    o += ['', '## In English', '']
    for k in PAGE_ORDER:
        desc = e['sec'][k]['p'] if k != 'sobre' else META['sobre']['en'][1]
        o.append(f"- [{h1(k, 'en')}]({url(k, 'en')}): {desc} · [Markdown]({url(k, 'en')}index.md)")
    o += ['', '## Optional', '',
          '- [Cultura Australiana](https://australianculture.biblioverse.org/llms.txt): guia da cultura australiana, da mesma família de projetos',
          '- [Cultura Brasileira](https://brazilianculture.biblioverse.org/llms.txt): guia da cultura brasileira',
          '- [BiblioVerse](https://biblioverse.org/llms.txt): a biblioteca de bibliotecas da qual este site faz parte']
    return '\n'.join(o) + '\n'


def write(name, text, quiet=False):
    p = os.path.join(ROOT, name)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8', newline='\n').write(text)
    if not quiet:
        print(f'{name}: {len(text.encode("utf-8")):,} bytes')


write('llms.txt', index_md())
write('llms-full.txt', full(P, 'pt'))
write('llms-full-en.txt', full(E, 'en'))

# ------------------------------------------------------------------ JSON-LD por página
AUTHOR = {'@type': 'Person', '@id': BASE + '#julio', 'name': 'Julio Cesar Prava', 'url': 'https://www.instagram.com/gdayjulio/',
          'sameAs': ['https://www.instagram.com/gdayjulio/', 'https://www.tiktok.com/@gdayjulio',
                     'https://www.linkedin.com/in/juliocesarprava', 'https://www.behance.net/juliocesarprava']}
PUBLISHER = {'@type': 'Organization', '@id': 'https://biblioverse.org/#org', 'name': 'BiblioVerse', 'url': 'https://biblioverse.org/'}
WEBSITE = {'@type': 'WebSite', '@id': BASE + '#website', 'name': 'Brasileiros na Austrália', 'alternateName': 'Brazilians in Australia',
           'url': BASE, 'inLanguage': ['pt-BR', 'en-AU'],
           'description': META['criadores']['pt'][1], 'author': {'@id': AUTHOR['@id']}, 'publisher': {'@id': PUBLISHER['@id']}}
LANGTAG = {'pt': 'pt-BR', 'en': 'en-AU'}
OG = {'pt': BASE + 'og-image.png', 'en': BASE + 'og-image-en.png'}  # desenhadas por tools/og.py


def main_entity(k, lang):
    d, w, u = DATA[lang], W[lang], url(k, lang)
    s = d['sec']
    ID = u + '#main'
    if k == 'criadores':
        return [{'@type': 'ItemList', '@id': ID, 'name': s[k]['h'], 'description': s[k]['p'], 'numberOfItems': len(d['creators']),
                 'itemListElement': [{'@type': 'ListItem', 'position': i, 'name': c['name'], 'url': ig(c['handle']),
                                      'description': ' · '.join(x for x in [c['cityL'] or w['nocity'], ', '.join(c['typesL']), w['aussie'] if c['au'] else ''] if x)}
                                     for i, c in enumerate(d['creators'], 1)]}]
    if k == 'agencias':
        return [{'@type': 'ItemList', '@id': ID, 'name': s[k]['h'], 'description': s[k]['p'], 'numberOfItems': len(d['agencies']),
                 'itemListElement': [{'@type': 'ListItem', 'position': i, 'item': {'@type': 'Organization', 'name': a['name'], 'sameAs': ig(a['handle']),
                                      **({'description': badge(a['b'], lang).capitalize()} if a['b'] else {})}}
                                     for i, a in enumerate(sorted(d['agencies'], key=lambda a: a['name'].lower()), 1)]}]
    if k == 'apps':
        apps = [(cat, n, ds, uu) for cat, items in d['apps'] for n, ds, uu in items]
        profs = [(cat, n, h) for cat, items in d['profiles'] for n, h in items]
        return [{'@type': 'ItemList', '@id': ID, 'name': w['apps'], 'description': s[k]['p'], 'numberOfItems': len(apps),
                 'itemListElement': [{'@type': 'ListItem', 'position': i, 'name': n, 'url': uu, 'description': f'{cat}: {ds}'}
                                     for i, (cat, n, ds, uu) in enumerate(apps, 1)]},
                {'@type': 'ItemList', '@id': u + '#perfis', 'name': w['profiles'], 'numberOfItems': len(profs),
                 'itemListElement': [{'@type': 'ListItem', 'position': i, 'name': n, 'url': ig(h), 'description': cat}
                                     for i, (cat, n, h) in enumerate(profs, 1)]}]
    if k == 'fatos':
        return [{'@type': 'Country', '@id': ID, 'name': 'Austrália' if lang == 'pt' else 'Australia', 'sameAs': 'https://www.wikidata.org/wiki/Q408',
                 'description': s[k]['p']}]
    if k == 'cidades':
        return [{'@type': 'ItemList', '@id': ID, 'name': s[k]['h'], 'description': s[k]['p'], 'numberOfItems': len(d['cities']),
                 'itemListElement': [{'@type': 'ListItem', 'position': i, 'item': {'@type': 'City', 'name': c['n'],
                                      'containedInPlace': {'@type': 'State', 'name': c['st']},
                                      'description': f"{c['pro']} {w['con']}: {c['con']} {w['rent']}: A$ {c['rent']}."}}
                                     for i, c in enumerate(d['cities'], 1)]}]
    if k == 'guia':
        return [{'@type': 'HowTo', '@id': ID, 'name': s[k]['h'], 'description': s[k]['p'], 'inLanguage': LANGTAG[lang],
                 'step': [{'@type': 'HowToStep', 'position': i, 'name': g['t'], 'text': g['s'], 'url': f'{u}#etapa-{i}',
                           'itemListElement': [{'@type': 'HowToDirection', 'text': h} for h in g['h']]}
                          for i, g in enumerate(d['guide'], 1)]},
                {'@type': 'FAQPage', '@id': u + '#faq', 'name': d['faqh'], 'description': d['faqp'], 'inLanguage': LANGTAG[lang],
                 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in d['faq']]}]
    if k == 'dicionario':
        return [{'@type': 'DefinedTermSet', '@id': ID, 'name': s[k]['h'], 'description': s[k]['p'], 'inLanguage': LANGTAG[lang],
                 'hasDefinedTerm': [{'@type': 'DefinedTerm', 'name': t, 'description': f'{pt} ({en})' if lang == 'pt' else en} for t, en, pt in d['dict']]}]
    if k == 'reels':
        return [{'@type': 'ItemList', '@id': ID, 'name': s[k]['h'], 'numberOfItems': len(d['reels']),
                 'itemListElement': [{'@type': 'ListItem', 'position': i, 'name': t, 'url': uu} for i, (t, uu) in enumerate(d['reels'], 1)]}]
    if k == 'sobre':
        return [dict(AUTHOR, jobTitle='Designer gráfico e criador de conteúdo' if lang == 'pt' else 'Graphic designer and content creator',
                     homeLocation={'@type': 'City', 'name': 'Brisbane'})]
    return []


def jsonld(k, lang):
    u = url(k, lang)
    ents = main_entity(k, lang)
    page = {'@type': KIND[k], '@id': u + '#webpage', 'url': u, 'name': META[k][lang][0], 'description': META[k][lang][1],
            'inLanguage': LANGTAG[lang], 'isPartOf': {'@id': WEBSITE['@id']}, 'datePublished': PUBLISHED, 'dateModified': TODAY,
            'author': {'@id': AUTHOR['@id']}, 'publisher': {'@id': PUBLISHER['@id']}, 'image': OG[lang],
            'about': [{'@type': 'Country', 'name': 'Austrália' if lang == 'pt' else 'Australia', 'sameAs': 'https://www.wikidata.org/wiki/Q408'},
                      {'@type': 'Thing', 'name': 'Imigração brasileira na Austrália' if lang == 'pt' else 'Brazilian migration to Australia'}],
            'audience': {'@type': 'Audience', 'audienceType': 'Brasileiros que vivem ou querem viver na Austrália' if lang == 'pt'
                         else 'Brazilians living in or moving to Australia'}}
    if ents:
        page['mainEntity'] = {'@id': ents[0]['@id']}
        if len(ents) > 1:
            page['hasPart'] = [{'@id': x['@id']} for x in ents[1:]]
    graph = [WEBSITE, page]
    if k != 'criadores':
        bc = {'@type': 'BreadcrumbList', '@id': u + '#breadcrumb', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': W[lang]['home'], 'item': url('criadores', lang)},
            {'@type': 'ListItem', 'position': 2, 'name': label(k, lang), 'item': u}]}
        page['breadcrumb'] = {'@id': bc['@id']}
        graph.append(bc)
    graph += ents
    if k != 'sobre':
        graph.append(AUTHOR)
    graph.append(PUBLISHER)
    ld = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, separators=(',', ':'))
    return ld.replace('</', '<\\/')


# ------------------------------------------------------------------ CSS e JS compartilhados
css = re.search(r'<style>\n(.*?)</style>', src, re.S).group(1)
css += '''
/* ---------- PÁGINAS (gerado por tools/build.py) ---------- */
a.tab{text-decoration:none;display:inline-block}
.tab[aria-current="page"]{color:var(--ink);border-bottom-color:var(--yellow)}
@media (max-width:1179px){.site .tabs-row a.tab{display:block}.site .tabs-row .tab[aria-current="page"]{border-bottom-color:var(--soft);border-left-color:var(--yellow);padding-left:10px}}
.lang a{font:700 12px var(--mono);letter-spacing:.06em;padding:5px 9px;background:var(--card);color:var(--ink);text-decoration:none}
.lang a+a{border-left:2px solid var(--ink)}
.lang a[aria-current="true"]{background:var(--ink);color:var(--paper)}
.sh h1{flex:none;font-size:clamp(28px,3.6vw,44px);font-weight:280;letter-spacing:-.02em;line-height:1}
.crumbs{margin:0 0 18px;text-align:center;font:600 11px var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink2)}
.crumbs ol{list-style:none;margin:0;padding:0;display:inline-flex;flex-wrap:wrap;gap:4px 8px;justify-content:center}
.crumbs li+li::before{content:"›";margin-right:8px;opacity:.6}
.crumbs a{color:inherit;text-decoration:underline;text-underline-offset:3px}
.skip{position:absolute;left:-9999px;top:0;z-index:9999;background:var(--yellow);color:var(--yellow-ink);padding:8px 12px;font-weight:700}
.skip:focus{left:8px;top:52px}
.pagelinks{display:grid;gap:10px;max-width:520px;margin:0 auto;padding:0;list-style:none;text-align:center}
.pagelinks a{font-weight:700}
'''
js = re.search(r'<script>\n(\(function\(\)\{.*?\}\)\(\);)\n</script>', src, re.S).group(1)
js = re.sub(r'const I18N=\{.*?\};\n', 'const I18N={};\n', js, count=1, flags=re.S)  # as páginas já vêm traduzidas
ver = lambda t: hashlib.sha1(t.encode('utf-8')).hexdigest()[:10]
write('assets/site.css', css)
write('assets/site.js', js)
CSSV, JSV = ver(css), ver(js)

FONTS = '\n'.join(re.findall(r'<link rel="(?:preconnect|stylesheet)" href="https://fonts\.(?:googleapis|gstatic)\.com[^>]*>', src))
BVBAR = re.search(r'<!-- BiblioVerse Superbar -->\n<nav id="bvbar".*?</nav>', src, re.S).group(0)
BEACON = re.search(r'<!-- Cloudflare Web Analytics -->.*?<!-- End Cloudflare Web Analytics -->', src, re.S).group(0)


def local(h, lang):  # âncoras do arquivo-fonte (uma página só) viram endereços das páginas
    return h.replace('href="#privacidade"', f'href="{path("privacidade", lang)}"').replace('href="#contato-lista"', f'href="{path("criadores", lang)}#contato-lista"')


def clean(h):
    h = re.sub(r'\s(?:data-i18n|data-ph-en|data-ph-pt|data-aria-en|data-aria-pt)="[^"]*"', '', h)
    return h


# PT na raiz: endereços antigos (#guia, ?lang=en) levam para as páginas novas
LEGACY = {'pt': {'criadores': '/', **{k: path(k, 'pt') for k in TAB_ORDER if k != 'criadores'}, 'perfis': path('apps', 'pt') + '#perfis', 'faq': path('guia', 'pt') + '#faq'},
          'en': {'criadores': '/en/', **{k: path(k, 'en') for k in TAB_ORDER if k != 'criadores'}, 'perfis': path('apps', 'en') + '#perfis', 'faq': path('guia', 'en') + '#faq'}}
REDIRECT = ('<script>(function(){var M=' + json.dumps(LEGACY, separators=(',', ':')) +
            ',h=location.hash.slice(1),en=/[?&]lang=en(&|$)/.test(location.search),t=(en?M.en:M.pt)[h]||(en?"/en/":"");'
            'if(t&&t!==location.pathname+location.hash)location.replace(t)})();</script>')


def head(k, lang, extra=''):
    title, desc = META[k][lang]
    u = url(k, lang)
    other = 'en' if lang == 'pt' else 'pt'
    loc, oloc = ('pt_BR', 'en_AU') if lang == 'pt' else ('en_AU', 'pt_BR')
    return f'''<!doctype html>
<html lang="{LANGTAG[lang]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
{extra}<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="author" content="Julio Cesar Prava">
<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1">
<meta name="theme-color" content="#003c3c">
<link rel="canonical" href="{u}">
<link rel="alternate" hreflang="pt" href="{url(k, 'pt')}">
<link rel="alternate" hreflang="en" href="{url(k, 'en')}">
<link rel="alternate" hreflang="x-default" href="{url(k, 'pt')}">
<link rel="alternate" type="text/markdown" href="{u}index.md" title="{esc(W[lang]['md'])}">
<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{W[lang]['site']}">
<meta property="og:locale" content="{loc}">
<meta property="og:locale:alternate" content="{oloc}">
<meta property="og:url" content="{u}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{OG[lang]}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{esc(W[lang]['site'])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(title)}">
<meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{OG[lang]}">
<script type="application/ld+json">{jsonld(k, lang)}</script>
{FONTS}
<link rel="stylesheet" href="/assets/site.css?v={CSSV}">
<script src="https://biblioverse.org/superbar_specials.js" defer></script>
<script src="/assets/site.js?v={JSV}" defer></script>
</head>'''


def header(k, lang):
    d, w = DATA[lang], W[lang]
    tabs = '\n'.join(f'      <a class="tab" href="{path(t, lang)}"' + (' aria-current="page"' if t == k else '') + f'>{esc(label(t, lang))}</a>' for t in TAB_ORDER)
    kk = k if k in SLUG else 'criadores'
    pt_on, en_on = ('true', 'false') if lang == 'pt' else ('false', 'true')
    return f'''<a class="skip" href="#conteudo">{'Pular para o conteúdo' if lang == 'pt' else 'Skip to content'}</a>
<div class="topbar"><div class="wrap clocks" id="clocks" aria-label="{w['clocks']}"></div></div>

<header class="site">
  <div class="wrap">
    <a class="brand" id="brand" href="{path('criadores', lang)}" aria-label="{w['brand']}"><b class="br">BR</b><i>{esc(d['html']['na'])}</i><b class="au">AU</b></a>
    <nav class="tabs-row" id="tabs-nav" aria-label="{w['sections']}">
{tabs}
    </nav>
    <div class="lang" role="group" aria-label="Idioma / Language"><a href="{path(kk, 'pt')}" hreflang="pt-BR" lang="pt-BR" aria-current="{pt_on}" title="Português">BR</a><a href="{path(kk, 'en')}" hreflang="en-AU" lang="en-AU" aria-current="{en_on}" title="English">EN</a></div>
    <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="tabs-nav" aria-label="{w['menu']}"><span></span><span></span><span></span></button>
    <div class="hint" id="hint" hidden><span>{d['html']['hint']}</span><button type="button" id="hint-x" aria-label="{w['close']}">×</button></div>
  </div>
</header>'''


def crumbs(k, lang):
    return (f'<nav class="crumbs" aria-label="{W[lang]["crumbs"]}"><ol><li><a href="{path("criadores", lang)}">{W[lang]["home"]}</a></li>'
            f'<li><span aria-current="page">{esc(label(k, lang))}</span></li></ol></nav>')


def section(k, lang):
    h = local(clean(DATA[lang]['html']['sections'][k]), lang)
    h = re.sub(r'^<section id="(\w+)"[^>]*>', r'<section id="\1" class="wrap">', h)
    if k == 'criadores':
        return h
    top = crumbs(k, lang)
    if k == 'sobre':
        top += f'\n    <div class="sh"><h1>{h1(k, lang)}</h1><p>{esc(META[k][lang][1])}</p></div>'
    else:
        h, n = re.subn(r'(<div class="sh">\s*)<h2>(.*?)</h2>', r'\1<h1>\2</h1>', h, count=1, flags=re.S)
        assert n == 1, k
    if k == 'guia':  # âncoras para cada etapa (usadas no JSON-LD)
        i = iter(range(1, 100))
        h = re.sub(r'<details class="leg"', lambda m: f'<details class="leg" id="etapa-{next(i)}"', h)
    return re.sub(r'^(<section[^>]*>)', lambda m: m.group(1) + '\n    ' + top, h)


def footer(lang):
    return f'<footer>\n  <div class="wrap">{local(clean(DATA[lang]["html"]["footer"]), lang).strip()}</div>\n</footer>'


def page(k, lang):
    hero = clean(DATA[lang]['html']['hero']) + '\n' if k == 'criadores' else ''
    extra = REDIRECT + '\n' if (k == 'criadores' and lang == 'pt') else ''
    return f'''{head(k, lang, extra)}
<body data-page="{k}">
{BVBAR}
{header(k, lang)}

{hero}<main id="conteudo">
  {section(k, lang)}
</main>

{footer(lang)}
{BEACON}
</body>
</html>
'''


for lang in ('pt', 'en'):
    for k in PAGE_ORDER:
        rel = SLUG[k][lang]
        write(rel + 'index.html', page(k, lang), quiet=True)
        write(rel + 'index.md', page_md(k, lang), quiet=True)
print(f'páginas: {len(PAGE_ORDER) * 2} HTML + {len(PAGE_ORDER) * 2} Markdown')

# 404: GitHub Pages serve este arquivo para endereços que não existem
links = lambda lang: '\n'.join(f'<li><a href="{path(k, lang)}">{esc(h1(k, lang) if k != "criadores" else label(k, lang))}</a></li>' for k in TAB_ORDER)
nf = page('criadores', 'pt')
nf = nf.split('<main id="conteudo">')[0].split('<section class="hero">')[0]
nf = re.sub(r'<script type="application/ld\+json">.*?</script>\n', '', nf, flags=re.S)
nf = re.sub(r'<script>\(function\(\)\{var M=.*?</script>\n', '', nf, flags=re.S)
nf = nf.replace('<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1">', '<meta name="robots" content="noindex">')
nf = re.sub(r'<link rel="(?:canonical|alternate)"[^>]*>\n', '', nf)
nf = nf.replace(f'<title>{esc(META["criadores"]["pt"][0])}</title>', '<title>Página não encontrada | Brasileiros na Austrália</title>')
nf = nf.replace(' aria-current="page"', '').replace('data-page="criadores"', 'data-page="404"')
nf += f'''<main id="conteudo">
  <section class="wrap">
    <div class="sh"><h1>Página não encontrada</h1><p>Este endereço não existe mais ou mudou de lugar. Escolha uma das seções abaixo. / This page does not exist. Pick a section below.</p></div>
    <ul class="pagelinks">
{links('pt')}
<li><a href="/en/" lang="en-AU">English version</a></li>
    </ul>
  </section>
</main>

{footer('pt')}
{BEACON}
</body>
</html>
'''
write('404.html', nf)

# ------------------------------------------------------------------ sitemap com hreflang
rows = []
for k in PAGE_ORDER:
    alts = (f'    <xhtml:link rel="alternate" hreflang="pt" href="{url(k, "pt")}"/>\n'
            f'    <xhtml:link rel="alternate" hreflang="en" href="{url(k, "en")}"/>\n'
            f'    <xhtml:link rel="alternate" hreflang="x-default" href="{url(k, "pt")}"/>\n')
    for lang in ('pt', 'en'):
        rows.append(f'  <url><loc>{url(k, lang)}</loc><lastmod>{TODAY}</lastmod>\n{alts}  </url>')
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
      + '\n'.join(rows) + '\n</urlset>\n')

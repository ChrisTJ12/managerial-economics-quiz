#!/usr/bin/env python3
"""Build guide.html: Modules 1-5 flyers as one interactive, self-contained page.

Usage:  python3 build_guide.py [--content DIR] [--out guide.html]

Reads (never writes) ../flyer/module1..5.html. Optional expanded notes from
UCLA Buddy are read from content/module<N>.md, one "## <flyer heading>" block
per section, and slotted into the matching card (fuzzy heading match).
"""
import argparse, base64, difflib, html, io, json, os, re, sys
from bs4 import BeautifulSoup, NavigableString

HERE = os.path.dirname(os.path.abspath(__file__))
FLYER = os.path.join(HERE, '..', 'flyer')
sys.path.insert(0, HERE)
from guide_data import FORMULAS, DEFINITIONS, WIDGETS, SYNONYMS, MODULE_TOPICS, FINDER, TERMS, TERM_NOTATION  # noqa: E402
import tex  # noqa: E402

FONT_DIR = os.path.join(os.path.dirname(HERE), 'fonts')
FONTS = {
    'Source Sans 3': (FONT_DIR + '/Source Sans 3/SourceSans3-VariableFont_wght.ttf', '200 900', 'normal', None),
    'Source Sans 3 i': (FONT_DIR + '/Source Sans 3/SourceSans3-Italic-VariableFont_wght.ttf', '200 900', 'italic', None),
    'Fraunces': (FONT_DIR + '/Fraunces/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf', '300 900', 'normal', {'SOFT': 0, 'WONK': 1}),
}

log = []


# ------------------------------------------------------------------ helpers
def norm(s):
    s = html.unescape(s).lower()
    s = s.replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"')
    s = re.sub(r'^\s*(?:[0-9]+|★|✓|ta)\s+', '', s)        # leading badge (number, star, check, TA)
    s = re.sub(r'\s+', ' ', s).strip()
    return s


def fmt(f):
    """Formula mini-markup -> HTML (stacked fractions, sub/superscripts)."""
    f = html.escape(f, quote=False)
    for _ in range(3):  # nested fractions
        f = re.sub(r'\[\[((?:(?!\[\[).)*?)\|\|((?:(?!\[\[).)*?)\]\]',
                   r'<span class="sf"><span class="sn">\1</span><span class="sd">\2</span></span>', f)
    f = re.sub(r'_\{([^}]*)\}', r'<sub>\1</sub>', f)
    f = re.sub(r'\^\{([^}]*)\}', r'<sup>\1</sup>', f)
    f = re.sub(r' {3,}', '<span class="fgap"></span>', f)
    return f


def lookup(table, mod, title):
    n = norm(title)
    out = []
    for k, v in table.items():
        km, kt = k.split(':', 1)
        if km == 'm%d' % mod and n.startswith(kt):
            out.extend(v)
    return out


PX = re.compile(r'(-?\d+(?:\.\d+)?)px')


def scale_px(decls):
    def r(m):
        v = float(m.group(1))
        if abs(v) <= 3:
            return m.group(0)
        return 'calc(%spx * var(--k))' % m.group(1)
    return PX.sub(r, decls)


def scope_css(css, mod):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    out = []
    for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', css):
        sel, body = m.group(1).strip(), m.group(2).strip()
        if sel.startswith('@font-face'):
            continue
        sels = []
        for s in sel.split(','):
            s = s.strip()
            if s in ('*', 'html', 'body') or s.startswith('.page'):
                continue
            sels.append('.mod-%d %s' % (mod, s))
        if sels:
            out.append('%s { %s }' % (', '.join(sels), scale_px(body)))
    return '\n'.join(out)


# ------------------------------------------------------------------ markdown (small, safe subset)
def md_inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)', r'<i>\1</i>', t)
    t = re.sub(r'(?<![\w])_(?!\s)(.+?)(?<!\s)_(?![\w])', r'<i>\1</i>', t)
    t = re.sub(r'\[([^\[\]\x00]{3,}?)\](?!\()', r'<span class="cite">\1</span>', t)
    return t


MATH = []


def protect_math(text):
    """Swap $$..$$, \\[..\\] and \\(..\\) for placeholders before markdown runs."""
    def disp(m):
        MATH.append(tex.render(m.group(1), True)); return '\n\x00D%d\x00\n' % (len(MATH) - 1)
    def inl(m):
        MATH.append(tex.render(m.group(1), False)); return '\x00I%d\x00' % (len(MATH) - 1)
    text = re.sub(r'\$\$(.+?)\$\$', disp, text, flags=re.S)
    text = re.sub(r'\\\[(.+?)\\\]', disp, text, flags=re.S)
    text = re.sub(r'\\\((.+?)\\\)', inl, text, flags=re.S)
    return text


def restore_math(h):
    h = re.sub(r'<p>\s*\x00D(\d+)\x00\s*</p>', lambda m: '<div class="mathblock">%s</div>' % MATH[int(m.group(1))], h)
    h = re.sub(r'\x00[DI](\d+)\x00', lambda m: MATH[int(m.group(1))], h)
    return h


def md(text_lines):
    return restore_math(md_blocks(text_lines))


def md_line(s):
    return restore_math(md_inline(s))


def md_blocks(lines):
    """Render markdown lines to HTML. Returns html string."""
    out, i = [], 0
    while i < len(lines):
        ln = lines[i]
        s = ln.strip()
        if not s:
            i += 1; continue
        if s.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                rows.append(lines[i].strip()); i += 1
            cells = [[c.strip() for c in r.strip('|').split('|')] for r in rows]
            cells = [c for c in cells if not all(re.fullmatch(r':?-{2,}:?', x or '-') for x in c)]
            if cells:
                h = '<div class="tblwrap"><table class="mdt"><thead><tr>' + ''.join('<th>%s</th>' % md_inline(c) for c in cells[0]) + '</tr></thead><tbody>'
                for r in cells[1:]:
                    h += '<tr>' + ''.join('<td>%s</td>' % md_inline(c) for c in r) + '</tr>'
                out.append(h + '</tbody></table></div>')
            continue
        m = re.match(r'^(#{3,6})\s+(.*)', s)
        if m:
            out.append('<h4>%s</h4>' % md_inline(m.group(2))); i += 1; continue
        if re.match(r'^([-*+]|\d+[.)])\s+', s):
            ordered = bool(re.match(r'^\d+[.)]\s+', s))
            items = []
            while i < len(lines) and re.match(r'^\s*([-*+]|\d+[.)])\s+', lines[i]):
                item = re.sub(r'^\s*([-*+]|\d+[.)])\s+', '', lines[i]); i += 1
                while i < len(lines) and lines[i].strip() and lines[i].startswith(('  ', '\t')) and not re.match(r'^\s*([-*+]|\d+[.)])\s+', lines[i]):
                    item += ' ' + lines[i].strip(); i += 1
                items.append('<li>%s</li>' % md_inline(item))
            tag = 'ol' if ordered else 'ul'
            out.append('<%s>%s</%s>' % (tag, ''.join(items), tag)); continue
        if s.startswith('>'):
            buf = []
            while i < len(lines) and lines[i].strip().startswith('>'):
                buf.append(lines[i].strip()[1:].strip()); i += 1
            out.append('<div class="callout">%s</div>' % md_inline(' '.join(buf))); continue
        buf = []
        while i < len(lines) and lines[i].strip() and not re.match(r'^\s*(#|\||>|[-*+]\s|\d+[.)]\s)', lines[i]):
            buf.append(lines[i].strip()); i += 1
        if buf:
            out.append('<p>%s</p>' % md_inline(' '.join(buf)))
        else:
            out.append('<p>%s</p>' % md_inline(s)); i += 1
    return '\n'.join(out)


KIND = [  # sub-heading keywords -> styled box kind
    ('skip', ('widget idea',)),
    ('formula', ('formula', 'equation', 'how to compute', 'how to find', 'math')),
    ('def', ('definition', 'key term', 'vocab', 'terms')),
    ('trap', ('trap', 'mistake', 'pitfall', 'watch out', 'common error', 'careful')),
    ('example', ('example', 'worked', 'practice', 'problem')),
    ('explain', ('explain', 'intuition', 'why', 'big idea', 'overview', 'concept')),
]


def kind_of(title):
    t = title.lower()
    for k, words in KIND:
        if any(w in t for w in words):
            return k
    return 'note'


def parse_md(path):
    """Return list of (heading, [(subtitle, kind, html, raw_lines)])."""
    text = open(path, encoding='utf-8').read()
    text = re.sub(r'<!--.*?-->', '', text, flags=re.S)
    text = re.split(r'(?m)^(?:-{3,}\s*\n\s*)?\*\*Gaps and notes', text)[0]   # module footer: reported, not shown
    text = re.sub(r'(?m)^\s*-{3,}\s*$', '', text)
    text = protect_math(text)
    secs, cur = [], None
    for ln in text.splitlines():
        m = re.match(r'^##\s+(.*?)\s*#*\s*$', ln)
        if m and not ln.startswith('###'):
            cur = [m.group(1), []]; secs.append(cur); continue
        if re.match(r'^#\s', ln):
            continue
        if cur is not None:
            cur[1].append(ln)
    out = []
    for head, lines in secs:
        parts, sub, buf = [], None, []
        for ln in lines:
            m = re.match(r'^###\s+(.*)', ln.strip())
            if m:
                if buf or sub:
                    parts.append((sub, buf))
                sub, buf = m.group(1).strip(), []
            else:
                buf.append(ln)
        parts.append((sub, buf))
        rendered = []
        for sub, buf in parts:
            if not sub and not any(b.strip() for b in buf):
                continue
            k = kind_of(sub or '')
            if k == 'skip':
                continue
            rendered.append((sub, k, md(buf), buf))
        out.append((head, rendered))
    return out


def md_definitions(buf):
    """Pull '- **Term**: definition' / '- **Term** — def' lines out of a Definitions block."""
    defs = []
    for ln in buf:
        m = re.match(r'^\s*[-*+]\s+\*\*(.+?)\*\*\s*[:—–-]?\s*(.*)$', ln)
        if m and m.group(2).strip():
            term = m.group(1).strip().rstrip(':').strip()
            defs.append((md_line(term), md_line(m.group(2).strip()), re.sub(r'\x00I\d+\x00', '', term)))
    return defs


def match_heading(head, titles):
    n = norm(head)
    best, score = None, 0.0
    for t in titles:
        tn = norm(t)
        if n == tn:
            return t, 1.0
        r = difflib.SequenceMatcher(None, n, tn).ratio()
        if tn.startswith(n) or n.startswith(tn):
            r = max(r, 0.9)
        a, b = set(re.findall(r'\w+', n)), set(re.findall(r'\w+', tn))
        if a and b:
            r = max(r, 0.95 * len(a & b) / len(a | b))
        if r > score:
            best, score = t, r
    return (best, score) if score >= 0.6 else (None, score)


# ------------------------------------------------------------------ flyer processing
def box_formulas(items, cls='fbox'):
    rows = ''.join('<div class="frow"><div class="f">%s</div>%s</div>' % (
        fmt(f), ('<div class="fv">%s</div>' % fmt(v)) if v else '') for f, v in items)
    return '<div class="%s"><div class="blab">Formulas</div>%s</div>' % (cls, rows)


def box_defs(items):
    rows = ''.join('<div class="drow"><dt>%s</dt><dd>%s</dd></div>' % (fmt(t), fmt(d)) for t, d in items)
    return '<dl class="dbox"><div class="blab">Definitions</div>%s</dl>' % rows


def note_block(sub, kind, h):
    head = '<div class="nlab">%s</div>' % md_line(sub) if sub else ''
    return '<div class="note note-%s">%s%s</div>' % (kind, head, h)


def split_notes(parts, label=True):
    """Group Buddy notes into: explanation (left column), formulas + key terms (middle),
    worked examples + exam traps (bottom row)."""
    left = mid = bot = ''
    for sub, kind, h, raw in parts:
        blk = note_block(sub, kind, h)
        if kind in ('example', 'trap'):
            bot += blk
        elif kind in ('formula', 'def'):
            mid += blk
        else:
            left += blk
    src = '<div class="nsrc">From your course files (UCLA Buddy)</div>'
    first = 'left' if left else 'mid' if mid else 'bot' if bot else None
    if label and first:
        if first == 'left': left = src + left
        elif first == 'mid': mid = src + mid
        else: bot = src + bot
    return left, mid, bot


def expanded_html(sid, title, wids_html, parts, label=True):
    left, mid, bot = split_notes(parts, label)
    zones = ''
    if left:
        zones += '<div class="notes zx">%s</div>' % left
    if wids_html:
        zones += '<div class="zw">%s</div>' % wids_html
    if mid:
        zones += '<div class="notes zm">%s</div>' % mid
    if bot:
        zones += '<div class="notes zb">%s</div>' % bot
    return ('<div class="more" id="%s-more" role="region" aria-label="More on %s"><div class="more-in">%s</div></div>') % (
        sid, html.escape(title, quote=True), zones)


def make_toggle_header(card):
    h2 = card.find('h2')
    soup = card
    while getattr(soup, 'name', None) != '[document]':
        soup = soup.parent
    btn = soup.new_tag('button', attrs={'type': 'button', 'class': 'ctgl', 'aria-haspopup': 'dialog'})
    ttl = soup.new_tag('span', attrs={'class': 'ttl'})
    for ch in list(h2.contents):
        if getattr(ch, 'name', None) == 'span' and 'num' in (ch.get('class') or []):
            btn.append(ch.extract())
        else:
            ttl.append(ch.extract())
    if not btn.find(class_='num'):
        badge = soup.new_tag('span', attrs={'class': 'num gold', 'aria-hidden': 'true'})
        badge.string = '+'
        btn.append(badge)
    btn.append(ttl)
    h2.append(btn)
    h2['class'] = [c for c in h2.get('class', []) if c not in ('tgl', 'chead')] + ['chead']


def squash(el):
    return re.sub(r'\s+', ' ', el.get_text(' ')).strip()


def summary_of(card):
    base = card.find(class_='cbase')
    if base is not None:
        for p in base.find_all('p'):
            if 'calclinks' in (p.get('class') or []):
                continue
            t = re.sub(r'\s+', ' ', p.get_text('')).strip()
            if t:
                return t[:200]
        for sel in ('.callout', '.mini', '.eqpair', 'li', 'td'):
            hit = base.select_one(sel)
            if hit is not None and squash(hit):
                return squash(hit)[:200]
        if squash(base):
            return squash(base)[:200]
    row = card.select_one('.gboxes .frow .f')
    return squash(row)[:200] if row is not None else ''


def add_summary(card):
    soup = card
    while getattr(soup, 'name', None) != '[document]':
        soup = soup.parent
    p = soup.new_tag('p', attrs={'class': 'tsum'})
    p.string = summary_of(card)
    card.find('h2').insert_after(p)


def wrap_base(card):
    """Wrap the flyer's own content (between the header and the boxes) in .cbase."""
    kids = [k for k in card.children if not isinstance(k, NavigableString)]
    start = None
    body = []
    for k in kids:
        cls = k.get('class') or []
        if k.name == 'h2':
            start = True; continue
        if 'gboxes' in cls or 'more' in cls:
            break
        body.append(k)
    if not body:
        return
    soup = card
    while getattr(soup, 'name', None) != '[document]':
        soup = soup.parent
    wrap = soup.new_tag('div', attrs={'class': 'cbase'})
    body[0].insert_before(wrap)
    for b in body:
        wrap.append(b.extract())


def widget_html(wtype, cfg):
    return ('<div class="widget" data-w="%s" data-cfg="%s"><div class="wfallback">Interactive chart: '
            'open this page in a browser with JavaScript to use it.</div></div>') % (
        wtype, html.escape(json.dumps(cfg, ensure_ascii=False), quote=True))


def buddy_formulas(parts):
    """Display formulas ($$..$$) from a Buddy 'Formulas' block, already rendered."""
    out = []
    for sub, kind, h, raw in parts:
        if kind == 'formula':
            out.extend(re.findall(r'<div class="mathblock">(.*?)</div>(?=<|\n|$)', h, flags=re.S))
    return out


def is_sample(title):
    return 'sample test question' in norm(title)


def build_module(mod, content_dir, store):
    src = open(os.path.join(FLYER, 'module%d.html' % mod), encoding='utf-8').read()
    soup = BeautifulSoup(src, 'html.parser')
    css = '\n'.join(s.get_text() for s in soup.find_all('style'))
    page = soup.find(class_='page')
    header = page.find('header', recursive=False)
    subtitle = header.find(class_='sub').get_text(' ', strip=True)

    md_secs = []
    mdp = os.path.join(content_dir, 'module%d.md' % mod)
    if os.path.exists(mdp):
        md_secs = parse_md(mdp)
        store['md_found'].append(os.path.relpath(mdp, HERE))
        keep = []
        for head, parts in md_secs:
            if is_sample(head):
                store['removed'].append('module%d.md: "## %s"' % (mod, head))
            else:
                keep.append((head, parts))
        md_secs = keep

    sections = page.find_all('section')
    titles = [s.find('h2').get_text(' ', strip=True) for s in sections]
    md_by_title, new_topics = {}, []
    for head, parts in md_secs:
        t, sc = match_heading(head, titles)
        if t is None and is_sample(head):
            store['removed'].append('module%d.md: "## %s"' % (mod, head))
            continue
        if t is None:
            if re.match(r'^\s*new\s*:', head, re.I):
                new_topics.append((re.sub(r'^\s*new\s*:\s*', '', head, flags=re.I), parts))
                store['new_topics'].append('module%d.md: "## %s"' % (mod, head))
            else:
                store['unmatched'].append('module%d.md: "## %s" (best score %.2f)' % (mod, head, sc))
            continue
        md_by_title.setdefault(t, []).extend(parts)
        store['matched'].append('module%d.md: "%s" -> "%s" (%.2f)' % (mod, head, t, sc))

    if md_secs:
        for tt in titles:
            if tt not in md_by_title and not is_sample(tt):
                store['no_notes'].append('module%d: "%s"' % (mod, tt))
    sheet = []
    for idx, (sec, title) in enumerate(zip(sections, titles), 1):
        if is_sample(title):
            store['removed'].append('module%d flyer: "%s"' % (mod, title))
            par = sec.parent
            sec.decompose()
            if par is not page and not par.find('section'):
                par.decompose()
            continue
        sid = 'm%d-s%d' % (mod, idx)
        sec['id'] = sid
        sec['class'] = sec.get('class', []) + ['gcard']
        clean_title = re.sub(r'^\s*(?:\d+|★|✓|TA)\s+', '', title)
        store['sections'].append((mod, idx, clean_title))
        for t in sec.find_all('table'):
            wrap = soup.new_tag('div', attrs={'class': 'tblwrap'})
            t.wrap(wrap)
        forms = lookup(FORMULAS, mod, title)
        defs = lookup(DEFINITIONS, mod, title)
        wids = lookup(WIDGETS, mod, title)
        parts = md_by_title.get(title, [])
        visible = ''
        if forms:
            visible += box_formulas(forms)
            sheet.append((sid, clean_title, forms))
            for f, v in forms:
                store['formulas'].append((mod, sid, clean_title, fmt(f), fmt(v) if v else '', 'flyer'))
        for f in buddy_formulas(parts):
            store['formulas'].append((mod, sid, clean_title, f, '', 'buddy'))
        if defs:
            visible += box_defs(defs)
            for d in defs:
                store['defs'].append((mod, sid, clean_title, fmt(d[0]), fmt(d[1]), 'flyer', d[0]))
        for sub, kind, h, raw in parts:
            if kind == 'def':
                for th, dh, key in md_definitions(raw):
                    store['defs'].append((mod, sid, clean_title, th, dh, 'buddy', key))
        wh = ''
        for wtype, cfg in wids:
            store['widgets'].append((mod, sid, clean_title, wtype))
            wh += widget_html(wtype, cfg)
        if visible:
            sec.append(BeautifulSoup('<div class="gboxes">%s</div>' % visible, 'html.parser'))
        if wh or parts:
            sec['class'] = sec['class'] + ['has-more']
            more = expanded_html(sid, clean_title, wh, parts)
            if forms:
                more = more.replace('<div class="nlab">Formulas</div>', '<div class="nlab">More formulas</div>')
            sec.append(BeautifulSoup(more, 'html.parser'))

    # topics UCLA Buddy found in the course files that the flyer lacks -> extra cards
    if new_topics:
        cards = ''
        for k, (title, parts) in enumerate(new_topics, 1):
            sid = 'm%d-n%d' % (mod, k)
            store['sections'].append((mod, 'new%d' % k, title))
            shown = [p for p in parts if p[1] in ('explain', 'note')][:1]
            rest = [p for p in parts if p not in shown]
            for f in buddy_formulas(parts):
                store['formulas'].append((mod, sid, title, f, '', 'buddy'))
            for sub, kind, h, raw in parts:
                if kind == 'def':
                    for th, dh, key in md_definitions(raw):
                        store['defs'].append((mod, sid, title, th, dh, 'buddy', key))
            body = '<div class="newtag" title="Topic from your course files that the flyer does not have">New</div>'
            body += ''.join('<div class="newx">%s</div>' % h for _, _, h, _ in shown)
            if rest:
                body += expanded_html(sid, title, '', rest, label=False)
            cards += '<section class="card gcard newcard%s" id="%s"><h2 class="chead">%s</h2>%s</section>' % (
                ' has-more' if rest else '', sid, html.escape(title), body)
        extra = BeautifulSoup('<div class="newrow"><div class="newhead">New: also in your course files</div><div class="row r3 newgrid">%s</div></div>' % cards, 'html.parser')
        foot = page.find('footer', recursive=False)
        if foot is not None:
            foot.insert_before(extra)
        else:
            page.append(extra)

    # clickable headers: every card that has extra content gets a real <button> header
    for sec in page.find_all(class_='gcard'):
        wrap_base(sec)
        make_toggle_header(sec)
        add_summary(sec)
        if not sec.find(class_='tsum').get_text():
            store['no_summary'].append(sec.get('id'))

    for t in page.select('svg text'):
        try:
            if float(t.get('y', '0')) < 0:
                t['y'] = str(-float(t['y']))
                store['fixed_labels'] += 1
        except ValueError:
            pass
    for el in page.find_all(style=True):
        if el.find_parent('svg') is None and el.name != 'svg':
            el['style'] = scale_px(el['style'])
    header['class'] = header.get('class', []) + ['mhead']
    body_parts = []
    for k in [k for k in page.children if not isinstance(k, NavigableString)]:
        body_parts.append(str(k))
        if k is header:
            body_parts.append(formula_sheet(mod, sheet))
    store['subtitles'][mod] = subtitle
    return scope_css(css, mod), ''.join(body_parts)


def formula_sheet(mod, sheet):
    if not sheet:
        return ''
    items = ''
    for sid, title, forms in sheet:
        items += '<div class="fsg"><a href="#%s" class="fst">%s</a>%s</div>' % (
            sid, html.escape(title), ''.join('<div class="fsf">%s</div>' % fmt(f) for f, _ in forms))
    return ('<details class="fsheet" open><summary><span class="fs-k">Module %d</span> Formula sheet'
            '<span class="fs-n">%d formulas · tap a title to jump</span></summary><div class="fsgrid">%s</div></details>') % (
        mod, sum(len(f) for _, _, f in sheet), items)


def global_views(store):
    fh = ''
    for mod in range(1, 6):
        rows = [f for f in store['formulas'] if f[0] == mod]
        if not rows:
            continue
        fh += '<h3 class="gv-mod">Module %d</h3><div class="gv-grid">' % mod
        for _, sid, title, f, v, origin in rows:
            fh += '<a class="gv-f%s" href="#%s"><div class="f">%s</div>%s<div class="gv-src">%s%s</div></a>' % (
                ' buddy' if origin == 'buddy' else '', sid, f, ('<div class="fv">%s</div>' % v) if v else '',
                html.escape(title), ' · UCLA Buddy' if origin == 'buddy' else '')
        fh += '</div>'
    norm_key = lambda key: re.sub(r'[^a-z0-9]', '', key.lower())
    dkey = lambda d: norm_key(d[6])
    first, extra = {}, {}
    for d in store['defs']:
        k = dkey(d)
        if k in first:
            if all(sid != d[1] for sid, _ in extra[k]) and d[1] != first[k][1]:
                extra[k].append((d[1], d[2]))
        else:
            first[k], extra[k] = d, []
    dh = ''
    for mod in range(1, 6):
        rows = sorted([d for d in first.values() if d[0] == mod], key=dkey)
        if not rows:
            continue
        dh += '<h3 class="gv-mod">Module %d</h3><dl class="gv-dl">' % mod
        for _, sid, title, th, ddh, origin, key in rows:
            q = re.sub(r'<[^>]+>', '', th + ' ' + ddh).lower()
            also = ''.join(' <a href="#%s" class="gv-src">%s</a>' % (s2, html.escape(t2)) for s2, t2 in extra[norm_key(key)])
            dh += '<div class="gv-d%s" data-q="%s"><dt>%s</dt><dd>%s <a href="#%s" class="gv-src">%s%s</a>%s</dd></div>' % (
                ' buddy' if origin == 'buddy' else '', html.escape(html.unescape(q), quote=True), th, ddh, sid,
                html.escape(title), ' · UCLA Buddy' if origin == 'buddy' else '', also)
        dh += '</dl>'
    return fh, dh


# ------------------------------------------------------------------ fonts
def font_faces(text):
    try:
        from fontTools import subset
        from fontTools.ttLib import TTFont
        from fontTools.varLib import instancer
    except Exception as e:  # pragma: no cover
        log.append('fontTools missing (%s); falling back to system fonts' % e)
        return ''
    chars = set(text) | set(chr(c) for c in range(0x20, 0x7f)) | set(chr(c) for c in range(0xa0, 0x180))
    chars |= set('–—‘’“”•…′″←↑→↓↔⇒⇔≈≠≤≥−×÷½⅓⅔¼¾²³¹⁰⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉ₑ∞Δ√±·★✓▾▴▸◂αβε€£')
    css = []
    for name, (path, wght, style, pin) in FONTS.items():
        family = name.replace(' i', '') if name.endswith(' i') else name
        f = TTFont(path, lazy=False)
        if pin:
            f = instancer.instantiateVariableFont(f, pin)
            tmp = io.BytesIO(); f.save(tmp); tmp.seek(0); f = TTFont(tmp, lazy=False)
        opts = subset.Options()
        opts.flavor = 'woff'
        opts.layout_features = ['*']
        opts.name_IDs = ['*']
        opts.notdef_outline = True
        sub = subset.Subsetter(opts)
        sub.populate(unicodes=[ord(c) for c in chars])
        sub.subset(f)
        buf = io.BytesIO()
        f.flavor = 'woff'
        f.save(buf)
        b = base64.b64encode(buf.getvalue()).decode()
        css.append('@font-face{font-family:"%s";src:url(data:font/woff;base64,%s) format("woff");font-weight:%s;font-style:%s;font-display:swap}' % (family, b, wght, style))
        log.append('font %s: %d KB' % (name, len(buf.getvalue()) // 1024))
    return '\n'.join(css)


# ------------------------------------------------------------------ main

CALC_ANCHORS = os.path.join(os.path.dirname(HERE), 'calc', 'anchors.json')


def add_calculator_links(page, store):
    """Small 'Open calculator' links in each guide section listed in ../calc/anchors.json."""
    if not os.path.exists(CALC_ANCHORS):
        store['calc_links'] = 'anchors.json not found'
        return page
    anchors = json.load(open(CALC_ANCHORS, encoding='utf-8'))
    by_sec = {}
    for a in anchors:
        for rank, gid in enumerate(a.get('guide', [])):
            by_sec.setdefault(gid, []).append((rank, a['anchor'], a.get('title', '')))
    by_sec = {gid: [(anc, t) for _, anc, t in sorted(lst, key=lambda x: x[0])] for gid, lst in by_sec.items()}
    soup = BeautifulSoup(page, 'html.parser')
    log = []
    for gid, lst in by_sec.items():
        card = soup.find(id=gid)
        if card is None or 'gcard' not in (card.get('class') or []):
            log.append('no guide card for %s' % gid); continue
        row = soup.new_tag('p', attrs={'class': 'calclinks'})
        if len(lst) == 1:
            link = soup.new_tag('a', attrs={'class': 'calclink', 'href': '#calc/%s' % lst[0][0]})
            link.string = 'Open calculator →'
            row.append(link)
        else:
            lab = soup.new_tag('span', attrs={'class': 'calclab'}); lab.string = 'Open calculator:'
            row.append(lab)
            for i, (anchor, title) in enumerate(lst):
                if i:
                    sep = soup.new_tag('span', attrs={'class': 'calcsep', 'aria-hidden': 'true'}); sep.string = '·'
                    row.append(sep)
                link = soup.new_tag('a', attrs={'class': 'calclink', 'href': '#calc/%s' % anchor})
                link.string = title
                row.append(link)
            ar = soup.new_tag('span', attrs={'class': 'calclab', 'aria-hidden': 'true'}); ar.string = '→'
            row.append(ar)
        base = card.find(class_='cbase', recursive=False)
        if base is not None:
            base.append(row)
        else:
            h2 = card.find('h2', recursive=False)
            h2.insert_after(row)
        log.append('%s: %s' % (gid, ', '.join(a for a, _ in lst)))
    store['calc_links'] = log
    return str(soup)

def finder_html(page):
    soup = BeautifulSoup(page, 'html.parser')
    calc_titles = {a['anchor']: a['title'] for a in json.load(open(os.path.join(HERE, '..', 'calc', 'anchors.json'), encoding='utf-8'))}
    rows, cur = [], None
    for cue, gid, calcs in FINDER:
        card = soup.find(id=gid)
        assert card is not None and 'gcard' in card.get('class', []), 'finder: no guide card ' + gid
        missing = [c for c in calcs if c not in calc_titles]
        assert not missing, 'finder: no calculator ' + ', '.join(missing)
        m = int(gid[1])
        if m != cur:
            rows.append('<li class="fnd-m">Module %d \u00b7 %s</li>' % (m, html.escape(MODULE_TOPICS[m])))
            cur = m
        num = card.select_one('.num').get_text(strip=True)
        sec = 'M%d %s' % (m, '\u00a7' + num if num.isdigit() else 'extra')
        links = ''.join('<a class="fnd-c" href="#calc/%s">%s \u2192</a>' % (c, html.escape(calc_titles[c])) for c in calcs)
        rows.append('<li><a class="fnd-q" href="#%s" title="%s">%s <span>%s</span></a>%s</li>' % (
            gid, html.escape(card.select_one('.ttl').get_text(strip=True)), html.escape(cue), sec, links))
    return ('<details class="finder" id="finder"><summary>Exam question finder</summary>'
            '<p class="fnd-h">What the question shows \u2192 the card that explains it and the calculator that solves it.</p>'
            '<ul class="fnd-list">%s</ul></details>' % ''.join(rows))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--content', default=os.path.join(HERE, 'content'))
    ap.add_argument('--out', default=os.path.join(HERE, 'guide.html'))
    ap.add_argument('--no-fonts', action='store_true')
    a = ap.parse_args()

    store = dict(sections=[], formulas=[], defs=[], widgets=[], md_found=[], unmatched=[], matched=[], new_topics=[], no_notes=[], removed=[], subtitles={}, no_summary=[], fixed_labels=0)
    css_parts, mods = [], []
    for m in range(1, 6):
        c, b = build_module(m, a.content, store)
        css_parts.append(c)
        mods.append('<section class="module mod-%d" id="m%d" data-mod="%d">%s</section>' % (m, m, m, b))
    fh, dh = global_views(store)

    tpl = open(os.path.join(HERE, 'assets', 'template.html'), encoding='utf-8').read()
    gcss = open(os.path.join(HERE, 'assets', 'guide.css'), encoding='utf-8').read()
    js = open(os.path.join(HERE, 'assets', 'guide.js'), encoding='utf-8').read()
    sjs = open(os.path.join(HERE, 'assets', 'search.js'), encoding='utf-8').read()
    wjs = open(os.path.join(HERE, 'assets', 'widgets.js'), encoding='utf-8').read()
    navmods = ''.join('<a href="#m%d" data-mod="m%d" title="Module %d: %s">M%d<small class="tn-sub">%s</small></a>' % (
        m, m, m, html.escape(store['subtitles'][m].split('·')[0].strip()), m, html.escape(MODULE_TOPICS[m])) for m in range(1, 6))
    labels = json.dumps({('m%d' % m): store['subtitles'][m].split('·')[0].strip() for m in range(1, 6)}, ensure_ascii=False)
    page = (tpl.replace('/*FLYER_CSS*/', '\n'.join(css_parts))
               .replace('/*GUIDE_CSS*/', gcss)
               .replace('<!--NAV_MODS-->', navmods)
               .replace('<!--MODULES-->', '\n'.join(mods))
               .replace('<!--ALL_FORMULAS-->', fh)
               .replace('<!--ALL_DEFS-->', dh)
               .replace('/*MOD_LABELS*/', labels)
               .replace('/*WIDGETS_JS*/', wjs)
               .replace('/*GUIDE_JS*/', js)
               .replace('/*SEARCH_JS*/', sjs)
               .replace('/*SYNONYMS*/', json.dumps(SYNONYMS, ensure_ascii=False))
               .replace('/*TERMS*/', json.dumps({'terms': TERMS, 'notation': TERM_NOTATION}, ensure_ascii=False))
               .replace('<!--BUILD_INFO-->', 'Built from the five Module flyers%s.' % (
                   ' plus UCLA Buddy notes from %s' % ', '.join(os.path.basename(x) for x in store['md_found']) if store['md_found'] else '')))
    page = add_calculator_links(page, store)
    page = page.replace('<!--FINDER-->', finder_html(page))
    import merge_calc
    cp = merge_calc.calc_parts()
    page = (page.replace('<!--CALC_VIEW-->', cp['html'])
                .replace('/*CALC_CSS*/', cp['css'])
                .replace('/*CALC_JS*/', cp['js'])
                .replace('/*VIEWS_JS*/', open(os.path.join(HERE, 'assets', 'views.js'), encoding='utf-8').read()))
    if not a.no_fonts:
        text = BeautifulSoup(page, 'html.parser').get_text()
        page = page.replace('/*FONTS*/', font_faces(text + wjs))
    else:
        page = page.replace('/*FONTS*/', '')
    assert 'http://' not in page.replace('http://www.w3.org', '') and 'https://' not in page, 'external URL in output'
    open(a.out, 'w', encoding='utf-8').write(page)

    print('wrote %s (%d KB)' % (a.out, len(page.encode()) // 1024))
    print('sections:', len(store['sections']), '| formulas:', len(store['formulas']), '| definitions:', len(store['defs']), '| widgets:', len(store['widgets']))
    print('flyer svg labels with a negative y moved inside the chart:', store['fixed_labels'])
    print('content files found:', store['md_found'] or 'none')
    for s in store['matched']:
        print('  matched', s)
    print('matched sections: %d' % len(store['matched']))
    for s in store['removed']:
        print('  removed (Sample Test Questions):', s)
    for s in store['no_notes']:
        print('  flyer section with no UCLA Buddy notes:', s)
    for s in store['new_topics']:
        print('  NEW TOPIC (extra card)', s)
    for s in store['unmatched']:
        print('  UNMATCHED', s)
    for l in log:
        print(' ', l)
    json.dump({'sections': store['sections'], 'widgets': store['widgets'], 'unmatched': store['unmatched'],
               'matched': store['matched'], 'new_topics': store['new_topics'], 'no_notes': store['no_notes'], 'removed': store['removed'], 'md_found': store['md_found'], 'no_summary': store['no_summary']},
              open(os.path.join(HERE, 'build_report.json'), 'w'), indent=1, ensure_ascii=False)


if __name__ == '__main__':
    main()

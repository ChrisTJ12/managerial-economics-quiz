"""Import the calculators build (../calc, left untouched) into the guide as a second view.

- modules HTML from build_calc.build_modules()
- calc.css scoped under #cview (so it cannot restyle the guide); guide.shared.css is skipped (it is a copy of the guide CSS)
- calc_logic.js + calc_ui.js included unchanged except that calc_ui's own hash/scroll-spy handling is switched off
  (the merged views.js routes hashes like #calc/<anchor>)
- ids that collide with the guide (m1..m5) get a calc- prefix; links inside the view are rewritten to #calc/<anchor>
- each calculator card's "Guide:" links become in-page hashes plus a small "← Back to guide" link
"""
import os, re, sys, importlib.util

CALC_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'calc')
GUIDE_IDS_CLASH = {'m1', 'm2', 'm3', 'm4', 'm5', 'top'}


def _load_build_calc():
    spec = importlib.util.spec_from_file_location('build_calc_imported', os.path.join(CALC_DIR, 'build_calc.py'))
    mod = importlib.util.module_from_spec(spec)
    sys.dont_write_bytecode = True
    spec.loader.exec_module(mod)          # only defines things; main() is under __main__
    return mod


def _split_top(css):
    """Yield (prelude, body, is_block) top-level chunks, keeping comments out."""
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    i, n, out = 0, len(css), []
    while i < n:
        j = css.find('{', i)
        if j < 0:
            break
        prelude = css[i:j].strip()
        depth, k = 1, j + 1
        while k < n and depth:
            if css[k] == '{':
                depth += 1
            elif css[k] == '}':
                depth -= 1
            k += 1
        out.append((prelude, css[j + 1:k - 1]))
        i = k
    return out


def scope_css(css, scope='#cview'):
    out = []
    for prelude, body in _split_top(css):
        if prelude.startswith('@media') or prelude.startswith('@supports'):
            out.append('%s {\n%s\n}' % (prelude, scope_css(body, scope)))
        elif prelude.startswith('@keyframes') or prelude.startswith('@font-face'):
            name = prelude.split()[1] if len(prelude.split()) > 1 else ''
            if prelude.startswith('@keyframes') and name == 'flash':
                prelude = prelude.replace('flash', 'cflash', 1)
            out.append('%s {%s}' % (prelude, body))
        else:
            sels = []
            for s in prelude.split(','):
                s = s.strip()
                if not s or s in ('html', 'body', '*', ':root'):
                    continue
                sels.append('%s %s' % (scope, s))
            if sels:
                b = body.replace('animation: flash', 'animation: cflash')
                out.append('%s {%s}' % (', '.join(sels), b))
    return '\n'.join(out)


def _rewrite_ids(html_text):
    for gid in GUIDE_IDS_CLASH:
        html_text = re.sub(r'\bid="%s"' % gid, 'id="calc-%s"' % gid, html_text)
    return html_text


def _calc_href(anchor):
    return '#calc/' + anchor


def calc_parts():
    bc = _load_build_calc()
    mods, _nav = bc.build_modules()
    intro = ('<div class="intro"><div class="intro-k">Managerial Economics · FEMBA 405 · Final exam Saturday, Dec 12</div>'
             '<p>Every calculation from your course, grouped by module. Type in the <b>yellow</b> boxes; '
             'the <b>green</b> boxes calculate. Each one starts with a class example so you can check it, and Reset to example brings it back. '
             'Phones: use the ± button for negative numbers.</p></div>')
    footer = ('<footer class="cfoot-page">Covers every calculation type in your course files. '
              'Numbers update as you type; nothing is saved or sent anywhere.</footer>')
    body = intro + mods + footer
    body = _rewrite_ids(body)
    body = re.sub(r'<section class="module mod-(\d)"', r'<section class="module"', body)   # flyer CSS is scoped to .mod-N

    # internal links: href="#x" -> href="#calc/x"
    body = re.sub(r'href="#([^"]+)"', lambda m: 'href="#calc/%s"' % m.group(1), body)

    # calculator -> guide links: guide.html#id -> #id, and add "← Back to guide"
    anchors = {a['anchor']: a for a in bc.ANCHORS}

    def fix_card(m):
        card = m.group(0)
        cid = re.search(r'\bid="([^"]+)"', card).group(1)
        card = re.sub(r'href="guide\.html#([^"]+)"', r'href="#\1"', card)
        first = None
        gl = re.search(r'<div class="glinks">(.*?)</div>', card, flags=re.S)
        if gl:
            hs = re.findall(r'href="#([^"]+)"', gl.group(1))
            first = hs[0] if hs else None
        if first is None and cid in anchors and anchors[cid].get('guide'):
            first = anchors[cid]['guide'][0]
        if first:
            back = '<a class="backguide" href="#%s">← Back to guide</a>' % first
            if gl:
                card = card.replace(gl.group(0), back + gl.group(0), 1)
            else:
                card = card.replace('</article>', '<div class="cfoot">%s</div></article>' % back, 1)
        return card

    body = re.sub(r'<article class="ccard.*?</article>', fix_card, body, flags=re.S)
    body = body.replace('href="guide.html"', 'href="#top"')

    css = scope_css(open(os.path.join(CALC_DIR, 'assets', 'calc.css'), encoding='utf-8').read())
    logic = open(os.path.join(CALC_DIR, 'calc_logic.js'), encoding='utf-8').read()
    ui = open(os.path.join(CALC_DIR, 'calc_ui.js'), encoding='utf-8').read()
    # switch off calc_ui's own hash flash and scroll spy (views.js handles routing; guide.js handles the nav spy)
    ui2 = ui.replace("window.addEventListener('hashchange', flash);", "")
    ui2 = ui2.replace("  nav(); flash();", "")
    assert ui2 != ui
    return {'html': body, 'css': css, 'js': logic + '\n' + ui2, 'anchors': bc.ANCHORS}

#!/usr/bin/env python3
"""Copy the shared look (vars, nav, formula/definition boxes, stacked fractions) out of the guide's CSS into
assets/guide.shared.css, so the calculators page never depends on the guide build while it is being edited.
Reads ../guide_html/assets/guide.css (never writes there)."""
import re, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'guide_html', 'assets', 'guide.css')
OUT = os.path.join(HERE, 'assets', 'guide.shared.css')
KEEP = (':root', '*', 'html {', 'body', 'button, input, select', '.nojs-msg', '.topnav', '.tn-', '.gpage', '.intro',
        '.fbox', '.blab', '.frow', '.dbox', '.sf')
css = re.sub(r'/\*.*?\*/', '', open(SRC).read(), flags=re.S)
blocks = re.findall(r'(@media[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}|@supports[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}|[^{}@]+\{[^{}]*\})', css)
out = ['/* Copied from guide_html/assets/guide.css by sync_css.py - do not edit by hand. */']
for b in blocks:
    b = b.strip()
    head = b.split('{', 1)[0].strip()
    if head.startswith('@'):
        inner = re.findall(r'([^{}]+)\{', b.split('{', 1)[1])
        if inner and all(any((s.strip()+' {').startswith(k) or s.strip().startswith(k) for k in KEEP) for i in inner for s in i.split(',')):
            out.append(b)
    elif all(any((s.strip()+' {').startswith(k) or s.strip().startswith(k) for k in KEEP) for s in head.split(',')):
        out.append(b)
open(OUT, 'w').write('\n'.join(out) + '\n')
print('kept', len(out) - 1, 'blocks ->', OUT)

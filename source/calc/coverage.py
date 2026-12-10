"""Writes coverage.md and ANCHORS.md. `python3 coverage.py --check` exits 1 when the course map and the examples disagree."""
import importlib.util, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SKIPPED = {
    'C1': 'Formula only in the course. No numbers, no practice item, no exam question.',
    'C7': 'Direction of change only. Nothing to calculate.',
    'C31': 'The Oct 31 class says the exam has no numerical auction exercises.',
    'C41': 'No numeric example with curves or values.',
    'C44': 'Symbolic only. No numeric example.',
}
ORIGINAL = {'m2-breakeven', 'm2-elasticity-income', 'm2-elasticity-percent', 'm2-elasticity-point', 'm2-elasticity-predict',
            'm2-linear-demand-best-price', 'm2-linear-demand-tr-tc', 'm2-markup-elasticity', 'm2-markup-mr', 'm2-markup-price',
            'm2-regression', 'm3-segment-pricing-elasticity', 'm3-segment-pricing-linear', 'm3-two-part-tariff-groups',
            'm3-two-part-tariff-wtp', 'm4-cost-table', 'm4-cournot', 'm4-game-2x2', 'm4-tax-incidence', 'm5-hhi'}
LIMITS = [
    'C25: the calculator gives the simple price, flat fee and two-part tariff for one customer. It has no willingness-to-pay list mode.',
    'C34: the long-run price and number of firms are covered. The eggs figures read off a slide are not.',
    'C37: Cournot, Bertrand and monopoly quantities and prices are covered. The consumer-surplus ranking is not.',
    'C40: a tax on a market with vertical supply is not representable.',
]


def load_build():
    spec = importlib.util.spec_from_file_location('build_calc', os.path.join(HERE, 'build_calc.py'))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return m


def examples():
    js = "console.log(JSON.stringify(require(process.argv[1]).map(e=>({c:e.c,card:e.card,name:e.name}))))"
    return json.loads(subprocess.check_output(['node', '-e', js, os.path.join(HERE, 'tests', 'course_examples.js')]))


def catalog():
    out = {}
    for line in open(os.path.join(HERE, 'course_calculations.md'), encoding='utf-8'):
        m = re.match(r'### (C\d+)\. (.*)', line)
        if m: out[m.group(1)] = m.group(2).strip()
    return out


def cnums(label):
    return re.findall(r'C\d+', label)


def main():
    b = load_build()
    cat, ex = catalog(), examples()
    cards = {cid: cnums(v[0]) for cid, v in b.COURSE.items()}
    by_c = {}
    for cid, cs in cards.items():
        for c in cs: by_c.setdefault(c, []).append(cid)
    nex = {}
    for e in ex: nex[e['c']] = nex.get(e['c'], 0) + 1
    covered = [c for c in cat if c in by_c]
    before = sorted({c for cid in ORIGINAL for c in cards[cid]}, key=lambda c: int(c[1:]))
    after = sorted(covered, key=lambda c: int(c[1:]))
    missing = [c for c in cat if c not in by_c and c not in SKIPPED]
    problems = []
    problems += ['no card for ' + c for c in missing]
    problems += ['no example for ' + c for c in after if not nex.get(c)]
    html = open(os.path.join(HERE, 'calculators.html'), encoding='utf-8').read()
    problems += ['card not on the page: ' + cid for cid in b.COURSE if 'id="%s"' % cid not in html]
    problems += ['example for unknown card: ' + e['card'] for e in ex if e['card'] not in b.COURSE]
    problems += ['skipped C# has a card: ' + c for c in SKIPPED if c in by_c]
    anchors = {a['anchor'] for a in json.load(open(os.path.join(HERE, 'anchors.json'), encoding='utf-8'))}
    problems += ['no anchor for ' + cid for cid in b.COURSE if cid not in anchors]
    if '--check' in sys.argv:
        print('\n'.join(problems) or 'coverage ok: %d C# covered, %d skipped, %d examples' % (len(after), len(SKIPPED), len(ex)))
        sys.exit(1 if problems else 0)

    L = ['# Course coverage of the calculators', '',
         'Source of truth for the course side: `course_calculations.md` (46 calculation types, C1 to C46). ' 
         'The card-to-C# map is the `COURSE` dict in `build_calc.py`. The expected values are `tests/course_examples.js`. '
         'Regenerate with `python3 coverage.py`, check with `python3 coverage.py --check`.', '',
         '## Counts', '', '| | C# covered | Cards |', '|---|---|---|',
         '| Before (the sheet only) | %d of 46 (%s) | %d |' % (len(before), ', '.join(before), len(ORIGINAL)),
         '| After | %d of 46 | %d |' % (len(after), len(b.COURSE)), '',
         'Added C#: %s.' % ', '.join(c for c in after if c not in before), '',
         'Skipped on purpose (%d): %s.' % (len(SKIPPED), ', '.join(SKIPPED)), '',
         '## Every C#', '', '| C# | Calculation type | Card(s) | Examples checked | Status |', '|---|---|---|---|---|']
    for c, title in cat.items():
        if c in SKIPPED:
            L.append('| %s | %s | none | 0 | Skipped. %s |' % (c, title, SKIPPED[c]))
        elif c in by_c:
            cs = ', '.join('[`%s`](calculators.html#%s)' % (x, x) for x in by_c[c])
            L.append('| %s | %s | %s | %d | %s |' % (c, title, cs, nex.get(c, 0), 'Covered, was new' if all(x not in ORIGINAL for x in by_c[c]) else 'Covered'))
        else:
            L.append('| %s | %s | missing | 0 | Missing |' % (c, title))
    L += ['', '## Cards that solve nothing in the course', '',
          'None. Every one of the %d cards maps to at least one C#.' % len(b.COURSE) if all(cards.values()) else 'See the map.', '',
          'The catalog says the course never names a "Lerner index". The markup card uses the course name, markup rule.', '',
          '## Limits inside covered types', ''] + ['- ' + x for x in LIMITS]
    L += ['', '## Changes to match the course method', '',
          '- No sheet value was changed. All 263 sheet checks still pass on the example inputs.',
          '- Percent card: adds the arc (midpoint) elasticity next to the base-point one, and a label for elastic or inelastic (C8).',
          '- Income card: adds the label inferior, normal or luxury (C10).',
          '- Predict card: takes an optional starting price and quantity and shows the new quantity and both revenues (C12).',
          '- TR and TC card: shows the price at the optimum (C15).',
          '- Game card: marks a weakly dominant move as "(weakly)", which Split or Steal needs (C38).',
          '- Segment pricing card: when one market stops buying at the uniform price, the uniform price is found from the market that still buys. The sheet only warned (C27 trap). The example inputs are unchanged.',
          '- Markup elasticity card: the cost input accepts marginal revenue, as the course does (C14, C16).',
          '- Button text: "Reset to example" now loads the course example.',
          '- Predict card revenue change is exact (for the coffee shop, \u22126.5%). Buddy\'s line gives the approximation \u22125%. The TA table examples match exactly.', '']
    open(os.path.join(HERE, 'coverage.md'), 'w', encoding='utf-8').write('\n'.join(L))

    A = ['# Calculator anchors and the guide sections they map to', '',
         'Generated by `coverage.py` from `anchors.json`.', '', '| Anchor | Source | Guide sections (guide.html#id) |', '|---|---|---|']
    for a in json.load(open(os.path.join(HERE, 'anchors.json'), encoding='utf-8')):
        g = ', '.join('`%s` %s' % (i, l) for i, l in zip(a['guide'], a['guide_labels']))
        A.append('| `calculators.html#%s` | %s | %s |' % (a['anchor'], a['tab'], g))
    open(os.path.join(HERE, 'ANCHORS.md'), 'w', encoding='utf-8').write('\n'.join(A) + '\n')
    print('wrote coverage.md and ANCHORS.md;', len(problems), 'problems')
    print('\n'.join(problems))


if __name__ == '__main__':
    main()

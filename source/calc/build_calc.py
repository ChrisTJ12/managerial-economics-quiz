#!/usr/bin/env python3
"""Build calculators.html: one self-contained offline page with the calculators from the Google Sheet
"CT - Econ Final Formula Calculator", grouped by module, with the guide's look.

    python3 build_calc.py            # -> calculators.html, anchors.json

Reads only files in this folder (assets/guide.shared.css is a snapshot made by sync_css.py) plus the system
fonts (embedded as subsets). Nothing is fetched at run time; the page has no external requests.
"""
import base64, html, io, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SHEET_URL = 'https://docs.google.com/spreadsheets/d/1DWctJnr3dfAxBtqvLWhHhgK2K9zIk-VrIH7eowZbue4/edit'
FONT_DIR = os.path.join(os.path.dirname(HERE), 'fonts')
FONTS = {
    'Source Sans 3': (FONT_DIR + '/Source Sans 3/SourceSans3-VariableFont_wght.ttf', '200 900', 'normal', None),
    'Fraunces': (FONT_DIR + '/Fraunces/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf', '300 900', 'normal', {'SOFT': 0, 'WONK': 1}),
}
E = html.escape

# card id -> (course calculation numbers in course_calculations.md, short name). The one place that says what each card solves.
COURSE = {
    'm1-marginal': ('C2', 'Marginal cost and marginal analysis'),
    'm1-consumer-surplus': ('C3, C4', 'Demand from willingness to pay, consumer surplus'),
    'm1-flip-line': ('C5', 'Flip a demand or supply line'),
    'm1-equilibrium': ('C6', 'Market equilibrium and a demand shift'),
    'm2-elasticity-percent': ('C8', 'Elasticity from two points (base and arc)'),
    'm2-elasticity-point': ('C9', 'Point elasticity from a demand curve'),
    'm2-elasticity-income': ('C10', 'Income elasticity'),
    'm2-elasticity-cross': ('C11', 'Cross-price elasticity'),
    'm2-elasticity-predict': ('C12', 'Quantity and revenue change from elasticity'),
    'm2-markup-mr': ('C14, C16', 'MR from price and elasticity, which way to move price'),
    'm2-markup-price': ('C16', 'Markup rule: optimal price'),
    'm2-markup-elasticity': ('C14, C16', 'Elasticity from price and MC (or MR)'),
    'm2-linear-demand-best-price': ('C9, C13, C15', 'Monopoly profit max with linear demand'),
    'm2-linear-demand-tr-tc': ('C15', 'Profit max from TR and TC equations'),
    'm2-regression': ('C17', 'Demand from a regression'),
    'm2-breakeven': ('C18', 'Break-even quantity'),
    'm2-economic-profit': ('C19', 'Economic vs accounting profit'),
    'm2-revenue-max': ('C20', 'Revenue-maximizing vs profit-maximizing price'),
    'm3-segment-pricing-linear': ('C26', 'Segment pricing and arbitrage'),
    'm3-segment-pricing-elasticity': ('C16, C26', 'Segment pricing with the markup rule'),
    'm3-add-demand': ('C27', 'Adding demand curves'),
    'm3-two-part-tariff-groups': ('C30', 'Two-part tariff, two customer types'),
    'm3-two-part-tariff-wtp': ('C28, C29', 'Simple price and flat fee from a WTP table'),
    'm3-one-customer': ('C25, C29, C30', 'Simple price, flat fee, two-part tariff'),
    'm3-cost-curves': ('C21, C34', 'Cost curves and long-run equilibrium'),
    'm3-production': ('C22', 'Marginal product and returns to scale'),
    'm3-cost-effectiveness': ('C23', 'Cost-effectiveness'),
    'm3-sunk-cost': ('C24', 'Sunk costs: finish or stop'),
    'm4-cost-table': ('C21, C33', 'Cost table and the shutdown rule'),
    'm4-price-taker': ('C32, C33', 'Price-taker profit maximization'),
    'm4-operate-shutdown': ('C33', 'Operate or shut down'),
    'm4-monopoly-vs-competition': ('C35', 'Monopoly vs perfect competition'),
    'm4-surplus': ('C39', 'Consumer surplus, producer surplus, deadweight loss'),
    'm4-tax-incidence': ('C40', 'Per-unit tax'),
    'm4-cournot': ('C36, C37', 'Cournot, Bertrand and monopoly'),
    'm4-game-2x2': ('C38', 'Payoff tables and Nash equilibrium'),
    'm4-beauty-contest': ('C42', 'Beauty contest'),
    'm5-hhi': ('C43', 'HHI'),
    'm5-realtor': ('C45', 'Principal-agent: realtor commission'),
    'm5-adverse-selection': ('C46', 'Adverse selection'),
}


# --------------------------------------------------------------------------- markup helpers
def fmt(f):
    """Formula mini-markup -> HTML. ⟦num;;den⟧ is a stacked fraction (nestable); _{x} sub; ^{x} sup."""
    f = E(f, quote=False)
    for _ in range(4):
        f = re.sub(r'⟦((?:(?!⟦).)*?);;((?:(?!⟦).)*?)⟧',
                   r'<span class="sf"><span class="sn">\1</span><span class="sd">\2</span></span>', f)
    f = re.sub(r'_\{([^}]*)\}', r'<sub>\1</sub>', f)
    f = re.sub(r'\^\{([^}]*)\}', r'<sup>\1</sup>', f)
    f = re.sub(r' {3,}', '<span class="fgap"></span>', f)
    return f


class Card:
    """Collects the HTML of one calculator card and its metadata."""
    def __init__(self, cid, title, letter=None, wide=False, demand=None, clear='Clear'):
        self.id, self.title, self.letter, self.wide, self.demand, self.clear = cid, title, letter, wide, demand, clear
        self.inputs, self.outputs = [], []

    def key(self, k):
        return '%s__%s' % (self.id, k)

    def fld(self, k, label, default='', pre=None, suf=None, signed=False, pct=False, hint=None, text=False, ph=None, tight=False, dem=None, keep=False):
        iid = self.key(k)
        self.inputs.append(k)
        p = '<span class="pre">%s</span>' % E(pre) if pre else ''
        s = '<span class="suf">%s</span>' % E(suf) if suf else ''
        if pct:
            s = '<span class="suf">%</span>'
        attrs = 'id="%s" data-in="%s" data-default="%s" autocomplete="off" autocorrect="off" spellcheck="false" value="%s"' % (iid, k, E(str(default)), E(str(default)))
        if text:
            attrs += ' type="text" data-text="1"'
        else:
            attrs += ' type="text" inputmode="decimal" enterkeyhint="done"'
            if pct:
                attrs += ' data-pct="1"'
        if ph:
            attrs += ' placeholder="%s"' % E(ph)
        if keep:
            attrs += ' data-keep="1"'
        lab_html = E(label)
        if dem:
            role, grp = dem[0], dem[1:]
            attrs += ' data-d%s="%s"' % ('int' if role == 'i' else 'slope', grp)
            lab_html = '<span class="ln">%s</span><span class="la">%s</span>' % (E(label), E(ALT_LABEL[self.demand][role]))
        pm = '<button type="button" class="pm" aria-label="Flip sign of %s" title="Flip sign">\u00b1</button>' % E(label) if signed and not text else ''
        h = '<span class="fhint">%s</span>' % E(hint) if hint else ''
        lab = '<label for="%s">%s</label>' % (iid, lab_html) if label else ''
        return '<div class="fld">%s<div class="fi%s">%s<input %s>%s%s</div>%s</div>' % (lab, ' txt' if text else '', p, attrs, s, pm, h)

    def cellin(self, k, default='', signed=False, pct=False, aria='', text=False, ph=None):
        """Bare input for use inside a table cell (no label)."""
        iid = self.key(k)
        self.inputs.append(k)
        s = '<span class="suf">%</span>' if pct else ''
        attrs = 'id="%s" data-in="%s" data-default="%s" autocomplete="off" autocorrect="off" spellcheck="false" value="%s" aria-label="%s" type="text"' % (iid, k, E(str(default)), E(str(default)), E(aria))
        attrs += ' data-text="1"' if text else ' inputmode="decimal" enterkeyhint="done"'
        if pct and not text:
            attrs += ' data-pct="1"'
        if ph:
            attrs += ' placeholder="%s"' % E(ph)
        pm = '<button type="button" class="pm" aria-label="Flip sign: %s" title="Flip sign">\u00b1</button>' % E(aria) if signed else ''
        return '<div class="fi%s"><input %s>%s%s</div>' % (' txt' if text else '', attrs, s, pm)

    def out(self, k, label, f='num', note=None, step=False, key=False, dp=None, warn=False, vis=False):
        self.outputs.append(k)
        cls = 'orow' + (' step' if step else '') + (' key' if key else '') + (' warn' if warn else '')
        d = ' data-dp="%d"' % dp if dp is not None else ''
        n = '<span class="on%s">%s</span>' % (' ex' if note and EXAMPLE_NOTE.match(note) else '', E(note)) if note else ''
        v = ' data-vis="%s" hidden' % k if vis else ''
        return '<div class="%s"%s><span class="ol">%s</span><span class="ov" data-out="%s" data-fmt="%s"%s aria-live="polite">\u2014</span>%s</div>' % (cls, v, E(label), k, f, d, n)

    def dform(self):
        alt = 'P' if self.demand == 'Q' else 'Q'
        b = lambda f: '<button type="button" data-form="%s" aria-pressed="%s">%s</button>' % (f, 'true' if f == self.demand else 'false', FORM_TEXT[f])
        return '<div class="dform" role="group" aria-label="Demand is written as">%s%s</div>' % (b(self.demand), b(alt))

    def echo(self, *groups):
        spec = '|'.join('%s:%s:%s' % g for g in groups)
        return '<div class="decho" data-eq="%s" aria-live="polite"></div>' % E(spec)

    def mxout(self, k, label, f='num', dp=None):
        self.outputs.append(k)
        d = ' data-dp="%d"' % dp if dp is not None else ''
        return '<div class="orow"><span class="ol">%s</span><span class="ov" data-out="%s" data-fmt="%s"%s aria-live="polite">\u2014</span></div>' % (E(label), k, f, d)


EXAMPLE_NOTE = re.compile(r'(PS\d|Class answer|Practice|BMW|Q\d|At \$|Reaction function|Opera vs|Search engines|\$?\d)')
FORM_TEXT = {'Q': 'Q = a \u2212 bP', 'P': 'P = a \u2212 bQ'}
ALT_LABEL = {'Q': {'i': 'a (price when Q = 0)', 's': 'b (drop in P per extra unit)'},
             'P': {'i': 'a (quantity when P = 0)', 's': 'b (drop in Q per $1)'}}


def fbox(rows, label='Formula'):
    out = '<div class="fbox"><div class="blab">%s</div>' % label
    for r in rows:
        if isinstance(r, tuple):
            out += '<div class="frow"><div class="f">%s</div><div class="fv">%s</div></div>' % (fmt(r[0]), E(r[1]))
        else:
            out += '<div class="frow"><div class="f">%s</div></div>' % fmt(r)
    return out + '</div>'


def sec(t, anchor=None):
    return '<div class="sub-h"%s>%s</div>' % (' id="%s"' % anchor if anchor else '', E(t))


def outs(*items):
    return '<div class="outs">%s</div>' % ''.join(items)


def ins(*items):
    return '<div class="ins">%s</div>' % ''.join(items)


def render(card, forwhat, formulas, body, guide, extra_foot=''):
    links = ''.join('<a href="guide.html#%s">%s</a>' % (gid, E(lbl)) for gid, lbl in guide)
    letter = '<span class="letter">%s</span>' % card.letter if card.letter else ''
    native = ' data-native="%s"' % card.demand if card.demand else ''
    short = card.clear.split(' (')[0]
    tools = ('<span class="exb">Example loaded \u2014 click %s for exam numbers</span><button type="button" class="clear">%s</button>' % (E(short), E(card.clear)))
    return ('<article class="ccard%s" id="%s" data-card="%s" aria-label="%s"%s>'
            '<h4>%s%s</h4><div class="crs"><span>Course: %s \u00b7 %s</span>%s</div><p class="for">%s</p>%s%s'
            '<div class="cfoot"><button type="button" class="reset">Reset to example</button>'
            '<div class="glinks">Guide: %s</div></div></article>') % (
        ' wide' if card.wide else '', card.id, card.id, E(card.title), native, letter, E(card.title), COURSE[card.id][0], E(COURSE[card.id][1]), tools, E(forwhat),
        fbox(formulas) if formulas else '', body, links)


# --------------------------------------------------------------------------- the calculators
CARDS = []   # (module, tab_id, tab_title, tab_sub, exam_flag, [card html])
ANCHORS = []  # for anchors.json


def reg(mod, tab, card, guide, tabsheet):
    ANCHORS.append({'anchor': card.id, 'module': mod, 'tab': tabsheet, 'title': card.title,
                    'guide': [g for g, _ in guide], 'guide_labels': [l for _, l in guide]})


# ---- Elasticity (Main - Elasticity)
G_E1 = ('m2-s1', '§1 What elasticity measures'); G_E2 = ('m2-s2', '§2 Income and cross-price elasticity')
G_E3 = ('m2-s3', '§3 Own-price elasticity'); G_E4 = ('m2-s4', '§4 Elasticity along a linear demand curve')
G_E5 = ('m2-s5', '§5 Elasticity from a full demand curve'); G_E6 = ('m2-s6', '§6 Total revenue and elasticity')
G_E11 = ('m2-s11', '§11 Estimating demand with regression')

c = Card('m2-elasticity-percent', 'Percent version', 'A')
body = ins(c.fld('op', 'Old price', 38, pre='$'), c.fld('np', 'New price', 19.95, pre='$'),
           c.fld('oq', 'Old quantity', 1), c.fld('nq', 'New quantity', 10))
body += sec('Steps') + outs(c.out('pP', '% change in price', 'pct', step=True), c.out('pQ', '% change in quantity', 'pct', step=True))
body += outs(c.out('E', 'Elasticity E', 'num', 'Class answer: about \u221218.9 (Pursecase, $38 to $19.95, 10x the sales)', key=True),
             c.out('Ea', 'Arc (midpoint) elasticity', 'num'))
g = [G_E1, G_E3]
CARDS.append(('m2', 'm2-elasticity', c, render(c, 'How much quantity responds to a change in price, from an old and a new price and quantity.',
    ['E = ⟦%ΔQ;;%ΔP⟧   where   %Δ = ⟦new \u2212 old;;old⟧     Arc: divide each change by the average of old and new instead', '|E| > 1 elastic \u00b7 |E| = 1 unit elastic \u00b7 |E| < 1 inelastic. Own-price E should be negative.'], body, g), 'Main - Elasticity'))
reg('m2', 'm2-elasticity', c, g, 'Main - Elasticity')

c = Card('m2-elasticity-point', 'Point version', 'B')
body = ins(c.fld('slope', 'Slope dQ/dP (price coefficient)', -127358.26, signed=True, hint='The b in Q = a + bP, with its minus sign'),
           c.fld('p', 'Price', 7.2, pre='$'), c.fld('q', 'Quantity at that price', 306797))
body += outs(c.out('E', 'Elasticity E', 'num', 'PS2 answer: about \u22122.99 (Pie Hard regression)', key=True))
g = [G_E5, G_E11]
CARDS.append(('m2', 'm2-elasticity', c, render(c, 'Elasticity when you have a demand equation or a regression slope.',
    ['E = ⟦ΔQ;;ΔP⟧ × ⟦P;;Q⟧'], body, g), 'Main - Elasticity'))
reg('m2', 'm2-elasticity', c, g, 'Main - Elasticity')

c = Card('m2-elasticity-income', 'Income elasticity', 'C')
body = ins(c.fld('pI', '% change in income', 5, pct=True, signed=True), c.fld('pQ', '% change in quantity', -2, pct=True, signed=True))
body += outs(c.out('E', 'Income elasticity', 'num', 'Practice answer: \u22120.4, an inferior good (ramen, practice exam Q14)', key=True))
g = [G_E2]
CARDS.append(('m2', 'm2-elasticity', c, render(c, 'How quantity responds to a change in income.',
    [('E_{income} = ⟦%ΔQ;;%ΔIncome⟧', 'Negative = inferior good, positive = normal good.')], body, g), 'Main - Elasticity'))
reg('m2', 'm2-elasticity', c, g, 'Main - Elasticity')

c = Card('m2-elasticity-predict', 'Predict quantity and revenue', 'D')
body = ins(c.fld('E', 'Elasticity E', -1.5, signed=True), c.fld('pP', 'Planned % change in price', 10, pct=True, signed=True),
           c.fld('p0', 'Starting price (optional)', 45, pre='$'), c.fld('q0', 'Starting quantity (optional)', 1200))
body += outs(c.out('pQ', 'Predicted % change in quantity', 'pct', 'PS1 answer: \u221215% (E = \u22121.5, raise price 10%)', key=True),
             c.out('pR', 'Predicted % change in revenue', 'pct', 'Revenue falls when demand is elastic and you raise price', key=True),
             c.out('q1', 'New quantity', 'num'), c.out('r0', 'Revenue before', 'usd'), c.out('r1', 'Revenue after', 'usd'))
g = [G_E3, G_E6, ('m1-n2', 'M1 Revenue when the price changes')]
CARDS.append(('m2', 'm2-elasticity', c, render(c, 'Use a known elasticity to predict what a price change does to quantity and revenue.',
    ['%ΔQ = E × %ΔP', 'Revenue change = (1 + %ΔP) × (1 + %ΔQ) \u2212 1'], body, g), 'Main - Elasticity'))
reg('m2', 'm2-elasticity', c, g, 'Main - Elasticity')

# ---- MR and Markup
G_M8 = ('m2-s8', '§8 Marginal revenue and price'); G_M9 = ('m2-s9', '§9 Profit maximization: MR = MC')
G_M10 = ('m2-s10', '§10 Markup rule (Ramsey pricing)'); G_M19 = ('m3-s19', 'M3 §19 Economies of scale (iPhone, E = 1.83)')
c = Card('m2-markup-mr', 'MR at the current price', 'A')
body = ins(c.fld('p', 'Current price', 36000, pre='$'), c.fld('E', 'Elasticity E', -2, signed=True), c.fld('mc', 'Marginal cost', 20000, pre='$'))
body += outs(c.out('mr', 'Marginal revenue', 'usd', 'BMW US: $18,000', key=True), c.out('todo', 'MR − MC', 'usd', key=True))
g = [G_M8, G_M9]
CARDS.append(('m2', 'm2-markup', c, render(c, 'Marginal revenue at the current price, and which way to move the price.',
    ['MR = P × (1 \u2212 ⟦1;;|E|⟧)', 'MR > MC \u2192 sell more, lower the price.   MR < MC \u2192 sell less, raise the price.'], body, g), 'Main - MR and Markup'))
reg('m2', 'm2-markup', c, g, 'Main - MR and Markup')

c = Card('m2-markup-price', 'Optimal price from MC and elasticity', 'B')
body = ins(c.fld('mc', 'Marginal cost', 20000, pre='$'), c.fld('E', 'Elasticity E', -2, signed=True))
body += outs(c.out('p', 'Optimal price', 'usd', 'BMW US: $40,000. Germany (E = \u22123): $30,000', key=True))
g = [G_M10, G_M9, ('m2-n4', 'Constant-elasticity demand')]
CARDS.append(('m2', 'm2-markup', c, render(c, 'The profit-maximizing price when you know MC and elasticity.',
    ['MR = MC   \u2192   P = ⟦MC;;1 \u2212 ⟦1;;|E|⟧⟧   (only works when |E| > 1)'], body, g), 'Main - MR and Markup'))
reg('m2', 'm2-markup', c, g, 'Main - MR and Markup')

c = Card('m2-markup-elasticity', 'Elasticity implied by price and MC', 'C')
body = ins(c.fld('p', 'Price', 1100, pre='$'), c.fld('mc', 'Marginal cost (or marginal revenue)', 500, pre='$'))
body += outs(c.out('E', '|E| the firm faces', 'num', 'Class answer: 1.83 (iPhone)', key=True))
g = [G_M10, G_M19]
CARDS.append(('m2', 'm2-markup', c, render(c, 'The elasticity a firm must be facing if its price and marginal cost are both profit-maximizing.',
    ['|E| = ⟦P;;P \u2212 MC⟧'], body, g), 'Main - MR and Markup'))
reg('m2', 'm2-markup', c, g, 'Main - MR and Markup')

# ---- Linear Demand
G_L4 = ('m2-s4', '§4 Elasticity along linear demand'); G_L7 = ('m2-s7', '§7 Marginal revenue: three steps')
G_S6_EARLY = ('m3-s6', 'M3 §6 Adding demand curves'); G_L6 = ('m1-s6', 'M1 §6 Consumer surplus'); G_L5 = ('m4-s5', 'M4 §5 Monopoly'); G_Lc = ('m2-n3', 'Choke price and several variables')
c = Card('m2-linear-demand-best-price', 'Best price and quantity', 'A', wide=False, demand='Q')
body = c.dform() + ins(c.fld('a', 'a (quantity when price is 0)', 2000000, dem='i'), c.fld('b', 'b (drop in Q per $1 of price)', 20000, dem='s'),
           c.fld('mc', 'Marginal cost', 5, pre='$'), c.fld('fc', 'Fixed cost', 40000000, pre='$')) + c.echo(('', 'a', 'b'))
body += sec('Steps') + outs(c.out('choke', 'Choke price a/b (price where Q = 0)', 'usd', step=True))
body += outs(c.out('Q', 'Optimal quantity Q*', 'int', 'PS2 answer: 950,000 (pharma, US market)', key=True),
             c.out('P', 'Optimal price P*', 'usd', 'PS2 answer: $52.50', key=True),
             c.out('profit', 'Profit', 'usd'), c.out('cs', 'Consumer surplus', 'usd'),
             c.out('E', 'Elasticity at P*', 'num', 'Always elastic (|E| > 1) at the optimum when MC > 0'))
body += sec('Check a given price on the same demand', 'm2-linear-demand-check-price')
body += ins(c.fld('pg', 'Price you\u2019re given', 60, pre='$'))
body += outs(c.out('qg', 'Quantity at that price', 'int', step=True), c.out('Eg', 'Elasticity at that price', 'num', step=True),
             c.out('mrg', 'MR at that price', 'usd', step=True), c.out('todo', 'MR − MC at that price', 'usd', key=True))
g = [G_L4, G_L7, G_M9, G_L6, G_L5, G_S6_EARLY, G_Lc]
CARDS.append(('m2', 'm2-linear-demand', c, render(c, 'When you\u2019re given a demand equation Q = a \u2212 bP and a marginal cost. Rewrite P = c \u2212 dQ as a = c/d and b = 1/d first.',
    ['Q = a \u2212 b × P   \u2192   P = ⟦a;;b⟧ \u2212 ⟦Q;;b⟧', 'TR = ⟦a;;b⟧ × Q \u2212 ⟦Q^{2};;b⟧     MR = ⟦a;;b⟧ \u2212 ⟦2Q;;b⟧',
     'MR = MC:   Q* = ⟦a \u2212 b × MC;;2⟧     P* = ⟦⟦a;;b⟧ + MC;;2⟧',
     'Profit = (P \u2212 MC) × Q \u2212 FC     CS = ½ × Q × (⟦a;;b⟧ \u2212 P)     E = \u2212b × ⟦P;;Q⟧'], body, g), 'Main - Linear Demand'))
reg('m2', 'm2-linear-demand', c, g, 'Main - Linear Demand')

c = Card('m2-linear-demand-tr-tc', 'From TR and TC equations', 'C')
body = ins(c.fld('c1', 'c\u2081 (number in front of Q in TR)', 50), c.fld('c2', 'c\u2082 (number in front of Q\u00b2 in TR)', 0.5),
           c.fld('fc', 'FC (constant in TC)', 100, pre='$'), c.fld('d1', 'd\u2081 (number in front of Q in TC)', 0), c.fld('d2', 'd\u2082 (number in front of Q\u00b2 in TC)', 2))
body += outs(c.out('c2note', 'Sign of c\u2082', 'text', warn=True, vis=True), c.out('Q', 'Profit-maximizing Q', 'num', 'Practice answer: Q = 10 (practice exam Q5)', key=True), c.out('P', 'Price at that Q', 'usd'), c.out('profit', 'Profit at that Q', 'usd'))
g = [G_L7, G_M9, ('m3-s16', 'M3 §16 Dictionary of costs')]
CARDS.append(('m2', 'm2-linear-demand', c, render(c, 'When you\u2019re given total revenue and total cost equations instead: MR = dTR/dQ, MC = dTC/dQ, set them equal.',
    ['TR = c_{1}Q \u2212 c_{2}Q^{2}     TC = FC + d_{1}Q + d_{2}Q^{2}', 'MR = c_{1} \u2212 2c_{2}Q     MC = d_{1} + 2d_{2}Q',
     'Q* = ⟦c_{1} \u2212 d_{1};;2c_{2} + 2d_{2}⟧'], body, g), 'Main - Linear Demand'))
reg('m2', 'm2-linear-demand', c, g, 'Main - Linear Demand')

# ---- Regression
c = Card('m2-regression', 'Demand from a regression', wide=False, clear='Start blank (1 variable: Price only)')
names = [('Price (P)', -127358.26, 7.2, True), ('Advertising (A)', 5.351, 30000, False), ('Competitor price (PX)', 29403.9, 6, False),
         ('Income (Y)', 0.3243, 43000, False), ('Population (Pop)', 0.02396, 7782654, False), ('Time (T)', 4395.64, 9, False),
         ('Other variable 7', '', '', False), ('Other variable 8', '', '', False)]
body = ins(c.fld('int', 'Intercept', 646825.75, signed=True, hint='PS2 Pie Hard example (Washington DC\u2013Baltimore)'))
rows = '<div class="vhead"><span>Variable</span><span>Coefficient</span><span>Value</span></div>'
for i, (nm, b, x, first) in enumerate(names, 1):
    hid = ' hidden data-extra="1"' if i > 6 else ''
    rows += ('<div class="vrow"%s><div class="vl">%s</div><div class="vc"><span class="cap">Coefficient</span>%s</div><div class="vc"><span class="cap">Value</span>%s</div></div>'
             % (hid, E(nm) + (' <small>(keep price in row 1)</small>' if first else ''),
                c.cellin('b%d' % i, b, signed=True, aria=nm + ' coefficient'), c.cellin('x%d' % i, x, signed=True, aria=nm + ' value')))
body += '<div class="vtab">%s</div>' % rows
body += '<div class="rowbtn"><button type="button" class="addrow">+ Add a variable</button></div>'
body += ('<div class="caution" data-stale-edited="int b1" data-stale-example="b2 b3 b4 b5 b6 b7 b8" role="alert" hidden><b>Rows 2\u20138 still hold the class example.</b> '
         'They change the prediction. For a price-only regression, click Start blank (top of this card) or clear those rows.</div>')
body += ins(c.fld('mc', 'Marginal cost (optional)', '', pre='$', hint='Leave blank to skip the MR vs MC comparison'))
body += outs(c.out('Q', 'Predicted quantity', 'num', 'PS2 answer: about 306,797 (the sheet computes 306,777.73)', dp=2, key=True),
             c.out('E', 'Elasticity at this price', 'num', 'PS2 answer: about \u22122.99', key=True),
             c.out('mr', 'Marginal revenue', 'usd'), c.out('todo', 'MR − MC', 'usd', key=True))
g = [G_E11, ('m2-s12', '§12 Reading regression output'), G_E5]
CARDS.append(('m2', 'm2-regression', c, render(c, 'Predict quantity from regression output, then decide on price.',
    ['Predicted Q = intercept + (coefficient × value) for every variable', 'E = price coefficient × ⟦P;;Q⟧     MR = P × (1 \u2212 ⟦1;;|E|⟧)',
     ('P-value below 0.05 = statistically significant. R\u00b2 = share of the variation in Q the model explains.', '')], body, g), 'Main - Regression Demand'))
reg('m2', 'm2-regression', c, g, 'Main - Regression Demand')

# ---- Breakeven
c = Card('m2-breakeven', 'Breakeven quantity')
body = ins(c.fld('fc', 'Fixed cost ($ millions)', 6000, hint='Boeing 797: $6 billion = 6,000 ($ millions)'), c.fld('p', 'Price per unit', 140),
           c.fld('avc', 'Average variable cost per unit', 100), c.fld('q', 'Expected quantity (optional)', 110))
body += outs(c.out('qbe', 'Breakeven quantity', 'num', 'PS1 answer: 150 planes', key=True), c.out('profit', 'Profit at expected quantity', 'num', 'PS1 answer: \u22121,600 ($ \u22121.6 billion)', key=True))
g = [('m2-n1', 'Break-even quantity')]
CARDS.append(('m2', 'm2-breakeven', c, render(c, 'How many units you need to sell to cover fixed costs. Keep all money in the same units.',
    ['Breakeven: TR = TC   \u2192   Q = ⟦FC;;P \u2212 AVC⟧', 'Profit at a quantity = (P \u2212 AVC) × Q \u2212 FC'], body, g), 'Add - Breakeven'))
reg('m2', 'm2-breakeven', c, g, 'Add - Breakeven')

# ---- Segment pricing (M3)
G_S3 = ('m3-s3', '§3 Segment pricing'); G_S5 = ('m3-s5', '§5 Impediments to segment pricing'); G_S6 = ('m3-s6', '§6 Adding demand curves')
G_Sn = ('m3-n2', 'Segment vs uniform pricing (US/Brazil)')
c = Card('m3-segment-pricing-linear', 'Linear demand in two markets', 'A', wide=True, demand='Q')
mx = c.dform() + '<div class="mx"><div class="mxh">Market 1</div><div class="mxh">Market 2</div>'
mx += c.fld('a1', 'a (quantity at price 0)', 2000000, dem='i1') + c.fld('a2', 'a (quantity at price 0)', 200000, dem='i2')
mx += c.fld('b1', 'b (drop in Q per $1)', 20000, dem='s1') + c.fld('b2', 'b (drop in Q per $1)', 3000, dem='s2') + '</div>'
mx += c.echo(('Market 1', 'a1', 'b1'), ('Market 2', 'a2', 'b2'))
body = mx + ins(c.fld('mc', 'Marginal cost (same in both)', 5, pre='$'))
body += sec('Per market') + '<div class="mxo">' + c.mxout('choke1', 'Market 1 choke price a/b', 'usd') + c.mxout('choke2', 'Market 2 choke price a/b', 'usd') + \
    c.mxout('P1', 'Market 1 segment price', 'usd') + c.mxout('P2', 'Market 2 segment price', 'usd') + \
    c.mxout('Q1', 'Market 1 segment quantity', 'int') + c.mxout('Q2', 'Market 2 segment quantity', 'int') + \
    c.mxout('vp1', 'Market 1 variable profit', 'usd') + c.mxout('vp2', 'Market 2 variable profit', 'usd') + '</div>'
body += '<div class="fhint ex">PS2 check: US $52.50, Brazil $35.83.</div>'
body += sec('Totals and the uniform-price comparison')
body += ins(c.fld('fc', 'Total fixed cost', 41000000, pre='$'), c.fld('mon', 'Cost to block arbitrage (monitoring)', 1500000, pre='$'))
body += outs(c.out('gap', 'Price gap between markets', 'usd', 'Parallel imports happen if this gap beats the cost of moving the product', step=True),
             c.out('seg', 'Segment pricing profit (after monitoring)', 'usd', key=True),
             c.out('Pu', 'Uniform price', 'usd', 'PS2 answer: about $50.33', key=True),
             c.out('Qu', 'Uniform total quantity', 'int', step=True),
             c.out('uni', 'Uniform pricing profit', 'usd', key=True))
body += '<div class="caution" hidden>Heads up: at the uniform price one market no longer buys (its choke price is at or below it). The uniform price shown comes from the market that still buys, so the usual add-the-demands formula was not used.</div>'
g = [G_S3, G_S5, G_S6, G_Sn]
CARDS.append(('m3', 'm3-segment-pricing', c, render(c, 'Different prices for different markets, compared with one uniform price. Write each market\u2019s demand as Q = a \u2212 bP and use the same MC in both.',
    ['Each market: MR = MC   \u2192   P = ⟦⟦a;;b⟧ + MC;;2⟧     Q = ⟦a \u2212 b × MC;;2⟧',
     'Uniform price: add the demands, Q = (a_{1} + a_{2}) \u2212 (b_{1} + b_{2}) × P, then solve the same way.',
     'Segment profit = variable profit in both markets \u2212 fixed cost \u2212 monitoring cost'], body, g), 'Main - Segment Pricing'))
reg('m3', 'm3-segment-pricing', c, g, 'Main - Segment Pricing')

c = Card('m3-segment-pricing-elasticity', 'Constant elasticity in two markets', 'B', wide=True)
mx = '<div class="mx"><div class="mxh">Market 1 (US)</div><div class="mxh">Market 2 (Germany)</div>'
mx += c.fld('p1', 'Current price', 36000, pre='$') + c.fld('p2', 'Current price', 36000, pre='$')
mx += c.fld('mc1', 'Marginal cost', 20000, pre='$') + c.fld('mc2', 'Marginal cost', 20000, pre='$')
mx += c.fld('E1', 'Elasticity E', -2, signed=True) + c.fld('E2', 'Elasticity E', -3, signed=True) + '</div>'
body = mx + '<div class="mxo">' + c.mxout('mr1', 'Market 1 MR at current price', 'usd') + c.mxout('mr2', 'Market 2 MR at current price', 'usd') + \
    c.mxout('todo1', 'Market 1: MR − MC', 'usd') + c.mxout('todo2', 'Market 2: MR − MC', 'usd') + \
    c.mxout('opt1', 'Market 1 optimal price', 'usd') + c.mxout('opt2', 'Market 2 optimal price', 'usd') + '</div>'
body += '<div class="fhint ex">BMW check: MR is $18,000 in the US and $24,000 in Germany. Optimal price: US $40,000, Germany $30,000.</div>'
g = [G_S3, G_M10]
CARDS.append(('m3', 'm3-segment-pricing', c, render(c, 'The BMW version: you know each market\u2019s elasticity instead of its demand curve. The more elastic market gets the lower price.',
    ['MR = P × (1 \u2212 ⟦1;;|E|⟧)     P = ⟦MC;;1 \u2212 ⟦1;;|E|⟧⟧',
     'Segment pricing only works if elasticities differ AND you can stop resale (arbitrage, parallel imports).'], body, g), 'Main - Segment Pricing'))
reg('m3', 'm3-segment-pricing', c, g, 'Main - Segment Pricing')

# ---- Two-part tariff
G_T7 = ('m3-s7', '§7 Volume pricing: flat fee'); G_T8 = ('m3-s8', '§8 Two-part tariff'); G_Tn = ('m3-n1', 'Pricing from a total-WTP table'); G_T9 = ('m3-s9', '§9 TA takeaways: pricing')
c = Card('m3-two-part-tariff-groups', 'Two customer groups', 'A', wide=True, demand='Q')
mx = c.dform() + '<div class="mx"><div class="mxh">Group 1 (businesses)</div><div class="mxh">Group 2 (academics)</div>'
for k, lab, d1, d2, pre in [('a', 'a (per customer, at price 0)', 10, 8, None), ('b', 'b', 1, 1, None), ('mc', 'Marginal cost', 2, 2, '$'),
                            ('n', 'Number of customers', 10, 10, None), ('sc', 'Scale ($ per unit of surplus)', 1, 1, None)]:
    dem = {'a': 'i', 'b': 's'}.get(k)
    mx += c.fld(k + '1', lab, d1, pre=pre, dem=dem and dem + '1', keep=k == 'sc') + c.fld(k + '2', lab, d2, pre=pre, dem=dem and dem + '2', keep=k == 'sc')
mx += '</div>' + c.echo(('Group 1', 'a1', 'b1'), ('Group 2', 'a2', 'b2'))
body = mx + '<div class="fhint">Scale: leave at 1. PS2 counted surplus in millions of seconds \u00d7 cents, so its dollar answers use 10,000.</div>'
body += '<div class="mxo">' + c.mxout('fee1', 'Group 1 usage fee (= MC)', 'usd') + c.mxout('fee2', 'Group 2 usage fee (= MC)', 'usd') + \
    c.mxout('use1', 'Group 1 usage per customer', 'num') + c.mxout('use2', 'Group 2 usage per customer', 'num') + \
    c.mxout('entry1', 'Group 1 entry fee per customer', 'usd') + c.mxout('entry2', 'Group 2 entry fee per customer', 'usd') + \
    c.mxout('gp1', 'Group 1 profit', 'usd') + c.mxout('gp2', 'Group 2 profit', 'usd') + '</div>'
body += outs(c.out('total', 'Total profit', 'usd', 'PS2 answer: fees 32 and 18, total 500 (\u00d7 10,000 = $5,000,000 per month)', key=True))
g = [G_T8, G_T9, G_T7]
CARDS.append(('m3', 'm3-two-part-tariff', c, render(c, 'Entry fee plus a per-unit fee (PS2 Super Computer, businesses vs academics). Write each group\u2019s demand per customer as Q = a \u2212 bP.',
    ['Usage fee = MC.   Each customer then uses Q = a \u2212 b × MC.',
     'Entry fee = that customer\u2019s consumer surplus = ½ × Q × (⟦a;;b⟧ \u2212 MC)',
     'Profit = (entry fee × customers) + (usage fee \u2212 MC) × total usage \u2212 fixed cost. Usage profit is zero, so all profit comes from the entry fee.'], body, g), 'Main - Two-Part Tariff'))
reg('m3', 'm3-two-part-tariff', c, g, 'Main - Two-Part Tariff')

c = Card('m3-two-part-tariff-wtp', 'Willingness-to-pay table', 'B', wide=True)
wtp = [25, 48, 69, 88, 105, 120, 133, 144, 153, 160, 165, 168, 169, 169]
body = ins(c.fld('mc', 'Marginal cost per unit', 0, pre='$'), c.fld('fee', 'Flat fee you\u2019re asked about (optional)', 125, pre='$'))
c.outputs += ['c%d' % n for n in range(1, 21)] + ['d%d' % n for n in range(1, 21)] + ['e%d' % n for n in range(1, 21)]
rows = ''
for n in range(1, 21):
    hid = ' hidden data-extra="1"' if n > 15 else ''
    d = wtp[n - 1] if n <= len(wtp) else ''
    rows += ('<tr%s><td class="qn">%d</td><td>%s</td><td class="ov2" data-out="c%d" data-fmt="usd">\u2014</td><td class="ov2" data-out="d%d" data-fmt="usd">\u2014</td><td class="ov2" data-out="e%d" data-fmt="usd">\u2014</td></tr>'
             % (hid, n, c.cellin('t%d' % n, d, aria='Total WTP for %d units' % n), n, n, n))
body += ('<div class="tblwrap"><table class="rt"><colgroup><col style="width:14%%"><col style="width:22%%"><col style="width:20%%"><col style="width:22%%"><col style="width:22%%"></colgroup><thead><tr><th>Units</th><th>Total WTP</th><th>Marginal WTP</th><th>Profit at that price</th><th>Total WTP \u2212 MC×units</th></tr></thead><tbody>%s</tbody></table></div>' % rows)
body += '<div class="rowbtn"><button type="button" class="addrow">+ Add a row</button></div>'
body += sec('Simple price (pay per unit)') + outs(c.out('price', 'Best simple price', 'usd', 'Practice answer: $13', key=True), c.out('units', 'Units sold at that price', 'int', step=True),
             c.out('profit', 'Profit at best simple price', 'usd', 'Practice answer: $91', key=True))
body += sec('Flat fee (usage price $0)') + outs(c.out('nsat', 'Units used (until marginal WTP hits 0)', 'int', step=True),
             c.out('flatMax', 'Highest flat fee the customer accepts', 'usd', '$169: the customer watches all 14 movies (the 14th is worth $0)'),
             c.out('flatBest', 'Profit at that highest fee', 'usd', step=True),
             c.out('flatProfit', 'Profit with the flat fee asked about', 'usd', 'Fee \u2212 MC \u00d7 units used, or $0 if the fee is above total WTP'),
             c.out('extra', 'Extra profit vs best simple price', 'usd', 'Practice answer: $34', key=True))
body += sec('Two-part tariff (usage price = MC)') + outs(c.out('tptUnits', 'Units used', 'int', step=True),
             c.out('tptFee', 'Entry fee (total WTP \u2212 MC \u00d7 units)', 'usd'), c.out('tptProfit', 'Two-part tariff profit', 'usd', key=True))
g = [G_Tn, G_T7, ('m1-s5', 'M1 §5 Willingness to pay')]
CARDS.append(('m3', 'm3-two-part-tariff', c, render(c, 'Choosing between a per-unit price and a flat fee (practice exam, Amazon Prime). Type the total willingness to pay for 1, 2, 3 \u2026 units.',
    ['Marginal WTP of unit k = total WTP(k) \u2212 total WTP(k \u2212 1)',
     'Best simple price = the marginal WTP that maximizes (price \u2212 MC) × units',
     'Flat fee (usage price $0): the customer uses every unit until marginal WTP hits 0. Highest fee = total WTP there. Profit = fee \u2212 MC × units used.',
     'Two-part tariff: usage price = MC. Entry fee = the largest total WTP \u2212 MC × units.'], body, g), 'Main - Two-Part Tariff'))
reg('m3', 'm3-two-part-tariff', c, g, 'Main - Two-Part Tariff')

# ---- Cost table (M4)
G_C3 = ('m4-s3', '§3 Perfect competition: short run'); G_C4 = ('m4-s4', '§4 Perfect competition: long run'); G_C16 = ('m3-s16', 'M3 §16 Dictionary of costs'); G_C17 = ('m3-s17', 'M3 §17 Cost curves')
c = Card('m4-cost-table', 'Cost table: output, profit, operate or shut down', wide=True)
body = ins(c.fld('fc', 'Fixed cost', 80, pre='$', hint='No FC given? Row 1 AFC \u00d7 1. Leave this blank and type the AFC column.'),
           c.fld('price', 'Market price', 26, pre='$', hint='Try 26, 31 and 13 (practice exam questions)'))
rows = ''
atc = [100, 58, 44, 36.25, 31.4, 28.33, 26.29, 26.13, 26.56, 27.3, 28.45, 30, 31.92]
for n in range(1, 21):
    hid = ' hidden data-extra="1"' if n > 14 else ''
    cell = lambda k, lab, d='': c.cellin('%s%d' % (k, n), d, aria='%s at output %d' % (lab, n))
    rows += '<tr%s><td class="qn">%d</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>' % (
        hid, n, cell('tc', 'TC'), cell('afc', 'AFC'), cell('avcin', 'AVC'), cell('atc', 'ATC', atc[n - 1] if n <= len(atc) else ''), cell('mcin', 'MC'))
body += sec('Copy the columns the question gives. TC wins over ATC; a typed MC or AVC is used as is.')
body += '<div class="tblwrap"><table class="rt"><colgroup><col style="width:10%%"><col style="width:18%%"><col style="width:18%%"><col style="width:18%%"><col style="width:18%%"><col style="width:18%%"></colgroup><thead><tr><th>Output Q</th><th>TC</th><th>AFC</th><th>AVC</th><th>ATC</th><th>MC</th></tr></thead><tbody>%s</tbody></table></div>' % rows
body += '<div class="rowbtn"><button type="button" class="addrow">+ Add a row</button></div>'
rows = ''
for n in range(1, 21):
    cells = ''.join('<td data-out="%s%d" data-fmt="usd" data-dp="2">\u2014</td>' % (k, n) for k in ['used', 'mc', 'avc', 'atc', 'pr'])
    rows += '<tr data-row="%d" data-vis="used%d" hidden><td>%d</td>%s</tr>' % (n, n, n, cells)
    c.outputs += ['%s%d' % (k, n) for k in ['used', 'mc', 'avc', 'atc', 'pr']]
body += sec('Steps: the table the sheet builds from your numbers')
body += '<div class="tblwrap"><table class="rt res"><colgroup><col style="width:9%%"><col style="width:17%%"><col style="width:16%%"><col style="width:16%%"><col style="width:16%%"><col style="width:26%%"></colgroup><thead><tr><th>Q</th><th>TC used</th><th>MC</th><th>AVC</th><th>ATC</th><th>Profit at this Q</th></tr></thead><tbody>%s</tbody></table></div>' % rows
body += sec('Answers') + outs(c.out('fcu', 'Fixed cost used', 'usd', step=True), c.out('q', 'Largest Q where MC \u2264 price', 'int', key=True), c.out('avc', 'AVC at that Q', 'usd', step=True), c.out('atc', 'ATC at that Q', 'usd', step=True),
    c.out('shut', 'Profit if it produces 0 (\u2212FC)', 'usd', key=True),
    c.out('be', 'Breakeven price (minimum ATC)', 'usd', 'Long-run competitive price'), c.out('sd', 'Shutdown price (minimum AVC)', 'usd'))
g = [G_C3, G_C4, G_C16, G_C17, ('m4-s2', '§2 Price taker vs. price searcher')]
CARDS.append(('m4', 'm4-cost-table', c, render(c, 'Price-taker questions with a table of costs.',
    ['TC = FC + VC     AFC = ⟦FC;;Q⟧     AVC = ⟦VC;;Q⟧     ATC = ⟦TC;;Q⟧ = AFC + AVC     MC = TC(Q) \u2212 TC(Q \u2212 1)',
     'Price taker: produce the largest Q where MC \u2264 P (on the rising part of MC).',
     'Profit = (P \u2212 ATC) × Q. If P \u2265 AVC, operate (even at a loss). If P < AVC, shut down and lose only the fixed cost.',
     'Long run: price falls to the minimum of ATC, so economic profit is zero.'], body, g), 'Main - Cost Table'))
reg('m4', 'm4-cost-table', c, g, 'Main - Cost Table')

# ---- Tax incidence
G_X12 = ('m4-s12', '§12 Taxes: who bears them'); G_X13 = ('m4-s13', '§13 Incidence, minimum wage, taxi medallions'); G_X7 = ('m1-s7', 'M1 §7 Market equilibrium'); G_X9 = ('m1-s9', 'M1 §9 Math of demand and supply')
c = Card('m4-tax-incidence', 'Per-unit tax: incidence and deadweight loss', demand='P')
body = c.dform() + ins(c.fld('a', 'Demand intercept a', 200, hint='PS3 teddy bears: P = 200 \u2212 0.2Q', dem='i'), c.fld('b', 'Demand slope b', 0.2, dem='s'),
           c.fld('c', 'Supply intercept c', 100, hint='Supply: P = 100 + 0.3Q'), c.fld('d', 'Supply slope d', 0.3), c.fld('t', 'Tax per unit', 20, pre='$')) + c.echo(('Demand', 'a', 'b'))
body += sec('Steps') + outs(c.out('Q0', 'Quantity before tax', 'num', 'PS3: 200', step=True), c.out('P0', 'Price before tax', 'usd', 'PS3: $160', step=True))
body += outs(c.out('Q1', 'Quantity after tax', 'num', 'PS3: 160', key=True), c.out('Pb', 'Price buyers pay', 'usd', 'PS3: $168', key=True), c.out('Ps', 'Price sellers keep', 'usd', 'PS3: $148', key=True),
             c.out('shB', 'Share of tax paid by buyers', 'pct', 'PS3: 40%', key=True), c.out('shS', 'Share of tax paid by sellers', 'pct'),
             c.out('rev', 'Government tax revenue', 'usd'), c.out('dwl', 'Deadweight loss', 'usd'))
g = [G_X12, G_X13, G_X7, G_X9, ('m4-n3', 'Tariffs as taxes')]
CARDS.append(('m4', 'm4-tax-incidence', c, render(c, 'Who pays a tax and what it costs the market. Write demand and supply with P on the left, and type b and d as positive numbers.',
    ['Demand: P = a \u2212 b × Q     Supply: P = c + d × Q', 'No tax: Q_{0} = ⟦a \u2212 c;;b + d⟧     P_{0} = a \u2212 b × Q_{0}',
     'Tax t per unit: Q_{1} = ⟦a \u2212 c \u2212 t;;b + d⟧.   Buyers pay P_{b} = a \u2212 b × Q_{1}.   Sellers keep P_{s} = P_{b} \u2212 t',
     'Buyers\u2019 share = ⟦P_{b} \u2212 P_{0};;t⟧     Tax revenue = t × Q_{1}     Deadweight loss = ½ × t × (Q_{0} \u2212 Q_{1})',
     'It doesn\u2019t matter who sends the check. The burden falls more on the less elastic side.'], body, g), 'Add - Tax Incidence'))
reg('m4', 'm4-tax-incidence', c, g, 'Add - Tax Incidence')

# ---- Cournot
c = Card('m4-cournot', 'Cournot duopoly (and monopoly, competition, Bertrand)', demand='P')
body = c.dform() + ins(c.fld('A', 'A (price when Q = 0)', 100, hint='Airbus vs Boeing: P = 100 \u2212 Q', dem='i'), c.fld('B', 'B (slope)', 1, dem='s'),
           c.fld('mc1', 'MC of firm 1', 10, pre='$'), c.fld('mc2', 'MC of firm 2', 10, pre='$')) + c.echo(('', 'A', 'B'))
body += sec('Cournot (two firms choose quantities at the same time)')
body += outs(c.out('refl', 'Firm 1 reaction: intercept', 'num', 'Reaction function: q\u2081 = 45 \u2212 0.5 × q\u2082', step=True),
             c.out('q1', 'Cournot q\u2081', 'num', 'Class answer: 30', key=True), c.out('q2', 'Cournot q\u2082', 'num', key=True),
             c.out('P', 'Cournot price', 'usd', 'Class answer: $40', key=True), c.out('pi1', 'Firm 1 profit', 'usd', 'Class answer: 900'), c.out('pi2', 'Firm 2 profit', 'usd'))
body += sec('Monopoly, and perfect competition or Bertrand (uses firm 1\u2019s MC)')
body += outs(c.out('qm', 'Monopoly quantity', 'num', '45'), c.out('pm', 'Monopoly price', 'usd', '$55'),
             c.out('qc', 'Competition / Bertrand quantity', 'num', '90'), c.out('pc', 'Competition / Bertrand price', 'usd', '$10, zero profit'))
g = [('m4-s7', '§7 Oligopoly: Cournot'), ('m4-s8', '§8 Oligopoly: Bertrand'), G_L5, ('m4-s10', '§10 Cournot as a game, and collusion')]
CARDS.append(('m4', 'm4-cournot', c, render(c, 'Two firms choosing quantities at the same time. Write market demand as P = A \u2212 B × Q.',
    ['Market demand: P = A \u2212 B × (q_{1} + q_{2})', 'Reaction function of firm 1:  q_{1} = ⟦A \u2212 MC_{1};;2B⟧ \u2212 ⟦q_{2};;2⟧',
     'Cournot equilibrium:  q_{1} = ⟦A \u2212 2·MC_{1} + MC_{2};;3B⟧     q_{2} = ⟦A \u2212 2·MC_{2} + MC_{1};;3B⟧',
     'Monopoly:  Q = ⟦A \u2212 MC;;2B⟧,  P = ⟦A + MC;;2⟧.     Perfect competition and Bertrand:  P = MC,  Q = ⟦A \u2212 MC;;B⟧'], body, g), 'Add - Cournot'))
reg('m4', 'm4-cournot', c, g, 'Add - Cournot')

# ---- Game 2x2
c = Card('m4-game-2x2', '2x2 game: best responses and Nash equilibria', wide=False)
body = '<div class="gnames">' + c.fld('row1', 'Row player, move 1', 'Invest', text=True) + c.fld('col1', 'Column player, move 1', 'Invest', text=True) + \
    c.fld('row2', 'Row player, move 2', 'Don\u2019t invest', text=True) + c.fld('col2', 'Column player, move 2', 'Don\u2019t invest', text=True) + '</div>'
pay = {'11': (40, 20), '12': (80, -20), '21': (-20, 60), '22': (60, 40)}
def gcell(k):
    r, cc = pay[k]
    return '<div class="gcell" data-cell="%s"><div><label for="%s">Row gets</label>%s</div><div><label for="%s">Column gets</label>%s</div></div>' % (
        k, c.key('r' + k), c.fld('r' + k, '', r, signed=True), c.key('c' + k), c.fld('c' + k, '', cc, signed=True))
body += sec('Payoffs: first number goes to the row player, second to the column player')
body += ('<div class="gmat"><div></div><div class="gh">Column move 1</div><div class="gh">Column move 2</div>'
         '<div class="gh side">Row move 1</div>%s%s<div class="gh side">Row move 2</div>%s%s</div>') % (gcell('11'), gcell('12'), gcell('21'), gcell('22'))

body += outs(c.out('count', 'Number of Nash equilibria', 'int', 'Opera vs Bowling (5,3 \u00b7 0,0 \u00b7 0,0 \u00b7 2,5) gives 2', key=True))
g = [('m4-s9', '§9 Game theory: payoff tables'), ('m4-s10', '§10 Cournot as a game, and collusion'), ('m4-n1', 'Price fixing and the ice-cream game')]
CARDS.append(('m4', 'm4-games', c, render(c, 'Checks a payoff table for dominant strategies and Nash equilibria (practice Q25: P&G as row vs Kimberly-Clark as column).',
    ['Best response: for each move by the other player, pick your move with the higher payoff.',
     'Dominant strategy: the same move is your best response no matter what the other player does.',
     'Nash equilibrium: a cell where both players are playing a best response (nobody wants to switch).'], body, g), 'Add - Game 2x2'))
reg('m4', 'm4-game-2x2', c, g, 'Add - Game 2x2')

# ---- HHI
c = Card('m5-hhi', 'Herfindahl-Hirschman Index (HHI)')
firms = [('Google', 92), ('Bing', 2), ('Yahoo', 1), ('Baidu', 1)]
rows = ''
for i in range(1, 11):
    hid = ' hidden data-extra="1"' if i > 5 else ''
    nm, sh = firms[i - 1] if i <= len(firms) else ('', '')
    rows += '<tr%s><td class="qn">%d</td><td>%s</td></tr>' % (hid, i, c.cellin('s%d' % i, sh, pct=True, aria='Market share of firm %d (percent)' % i))
body = sec('Market share of each firm, as a percent (92 means 92%). Leave unused rows blank.')
body += '<div class="tblwrap"><table class="rt"><colgroup><col style="width:14%%"><col style="width:86%%"></colgroup><thead><tr><th>#</th><th>Market share</th></tr></thead><tbody>%s</tbody></table></div>' % rows
body += '<div class="rowbtn"><button type="button" class="addrow">+ Add a firm</button></div>'
body += '<div class="fhint ex">Example: Google 92, Bing 2, Yahoo 1, Baidu 1.</div>'
body += outs(c.out('total', 'Total of shares entered', 'pct', step=True), c.out('hhi', 'HHI (0 to 1)', 'num', 'Search engines: 0.847', dp=4, key=True),
             c.out('hhi10k', 'HHI (0 to 10,000 scale)', 'int', key=True))
g = [('m5-s1', '§1 Measuring market power'), ('m5-s2', '§2 Define the market first')]
CARDS.append(('m5', 'm5-hhi', c, render(c, 'How concentrated a market is. The answer depends on how you define the market (Windows: 70% of desktops, under 1% of all computing devices).',
    ['HHI = s_{1}^{2} + s_{2}^{2} + \u2026 + s_{N}^{2}   with shares as decimals (92% = 0.92)',
     'Ranges from 0 to 1 (or 0 to 10,000 if shares are in whole percents). DOJ in class: 0.15 to 0.25 moderate, above 0.25 high.'], body, g), 'Add - HHI'))
reg('m5', 'm5-hhi', c, g, 'Add - HHI')

# --------------------------------------------------------------------------- calculations from the course catalog (course_calculations.md)
CATALOG = 'Course catalog'


def tout(c, k, f='usd', dp=None):
    """Output cell inside a table row."""
    c.outputs.append(k)
    d = ' data-dp="%d"' % dp if dp is not None else ''
    return '<td class="ov2" data-out="%s" data-fmt="%s"%s>\u2014</td>' % (k, f, d)


def rtable(widths, heads, rows):
    cg = ''.join('<col style="width:%s%%">' % w for w in widths)
    th = ''.join('<th>%s</th>' % E(h) for h in heads)
    return '<div class="tblwrap"><table class="rt"><colgroup>%s</colgroup><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % (cg, th, ''.join(rows))


def addrow(label):
    return '<div class="rowbtn"><button type="button" class="addrow">%s</button></div>' % E(label)


def course_card(mod, tab, c, forwhat, formulas, body, guide):
    CARDS.append((mod, tab, c, render(c, forwhat, formulas, body, guide), CATALOG))
    reg(mod, tab, c, guide, CATALOG)


# ---- Module 1
G_M1S3 = ('m1-s3', 'M1 §3 Marginal analysis'); G_M1S4 = ('m1-s4', 'M1 §4 Supply and demand'); G_M1S5 = ('m1-s5', 'M1 §5 Willingness to pay')
G_M1S6 = ('m1-s6', 'M1 §6 Consumer surplus'); G_M1S7 = ('m1-s7', 'M1 §7 Market equilibrium'); G_M1S8 = ('m1-s8', 'M1 §8 Comparative statics')
G_M1S9 = ('m1-s9', 'M1 §9 Math of demand and supply')

c = Card('m1-marginal', 'Marginal cost and how many units to do', 'A')
body = sec('Marginal cost from two total costs')
body += ins(c.fld('t0', 'Total cost at the lower quantity', 26, pre='$'), c.fld('q0', 'Lower quantity', 1), c.fld('t1', 'Total cost at the higher quantity', 48, pre='$'), c.fld('q1', 'Higher quantity', 2))
body += outs(c.out('mc', 'Marginal cost per unit', 'usd', key=True))
body += sec('Marginal benefit against marginal cost, unit by unit')
mb, mcs = [900, 700, 600, 400], [400, 500, 550, 650]
rows = []
for n in range(1, 9):
    hid = ' hidden data-extra="1"' if n > 5 else ''
    rows.append('<tr%s><td class="qn">%d</td><td>%s</td><td>%s</td>%s</tr>' % (hid, n, c.cellin('mb%d' % n, mb[n - 1] if n <= 4 else '', aria='Marginal benefit of unit %d' % n),
                c.cellin('mc%d' % n, mcs[n - 1] if n <= 4 else '', aria='Marginal cost of unit %d' % n), tout(c, 'n%d' % n)))
body += rtable([14, 29, 29, 28], ['Unit', 'Marginal benefit', 'Marginal cost', 'Net gain'], rows) + addrow('+ Add a unit')
body += outs(c.out('units', 'Units worth doing', 'int', key=True), c.out('gain', 'Total net gain', 'usd', key=True))
g = [G_M1S3]
course_card('m1', 'm1-marginal-analysis', c, 'Marginal cost is the change in total cost, never total cost divided by quantity. Keep doing units while marginal benefit is at least marginal cost.',
    ['MC = ⟦TC_{new} \u2212 TC_{old};;Q_{new} \u2212 Q_{old}⟧', 'Do a unit if MB \u2265 MC. Stop at the first unit where MB < MC.'], body, g)

c = Card('m1-consumer-surplus', 'Demand from willingness to pay, and consumer surplus', 'A', demand='P')
body = sec('From what each buyer would pay')
wtp = [12, 9, 6, 3, 0]
rows = []
for n in range(1, 9):
    hid = ' hidden data-extra="1"' if n > 5 else ''
    rows.append('<tr%s><td class="qn">%d</td><td>%s</td></tr>' % (hid, n, c.cellin('w%d' % n, wtp[n - 1] if n <= 5 else '', aria='Willingness to pay of buyer %d' % n)))
body += rtable([14, 86], ['Buyer', 'Willingness to pay ($)'], rows) + addrow('+ Add a buyer')
body += ins(c.fld('p', 'Price', 3, pre='$'))
body += outs(c.out('qd', 'Buyers (quantity demanded)', 'int', key=True), c.out('cs', 'Consumer surplus', 'usd', key=True), c.out('rev', 'Revenue', 'usd'))
body += sec('From a straight-line demand curve') + c.dform()
body += ins(c.fld('al', 'Choke price (price when Q = 0)', 20, pre='$', dem='i'), c.fld('be', 'Slope (price drop per extra unit)', 1, dem='s'), c.fld('pt', 'Price', 10, pre='$')) + c.echo(('', 'al', 'be'))
body += outs(c.out('qt', 'Quantity', 'num'), c.out('cst', 'Consumer surplus', 'usd', key=True), c.out('revt', 'Revenue', 'usd'))
g = [G_M1S5, G_M1S6]
course_card('m1', 'm1-surplus', c, 'Quantity demanded counts the buyers whose willingness to pay is at least the price. A buyer who does not buy adds nothing to consumer surplus.',
    ['CS = the sum of (WTP \u2212 P) over the buyers who buy', 'Straight line: CS = ½ × Q × (P_{choke} \u2212 P)     Revenue = P × Q'], body, g)

c = Card('m1-flip-line', 'Flip a demand or supply line', 'A')
body = sec('Price form to quantity form:  P = c + d × Q')
body += ins(c.fld('pc', 'c (price when Q = 0)', 400, signed=True), c.fld('pd', 'd (slope of P on Q)', -0.25, signed=True))
body += '<div class="decho" data-line="pc:pd:P:Q" aria-live="polite"></div>'
body += outs(c.out('qa', 'a (quantity when P = 0)', 'num', key=True), c.out('qb', 'b (slope of Q on P)', 'num', key=True))
body += sec('Quantity form to price form:  Q = a + b × P')
body += ins(c.fld('qa2', 'a (quantity when P = 0)', 300, signed=True), c.fld('qb2', 'b (slope of Q on P)', -10, signed=True))
body += '<div class="decho" data-line="qa2:qb2:Q:P" aria-live="polite"></div>'
body += outs(c.out('pc2', 'c (price when Q = 0)', 'num', key=True), c.out('pd2', 'd (slope of P on Q)', 'num', key=True))
g = [G_M1S9, G_M1S4]
course_card('m1', 'm1-market', c, 'Elasticity needs the quantity form and marginal revenue needs the price form, so flip first. Demand slopes down, so its slope is negative.',
    ['P = c + d × Q   \u2194   Q = a + b × P     with a = ⟦\u2212c;;d⟧ and b = ⟦1;;d⟧', 'A demand shift of x units at every price adds x to a, never to c.'], body, g)

c = Card('m1-equilibrium', 'Market equilibrium and a demand shift', 'B', demand='Q')
body = c.dform() + ins(c.fld('da', 'Demand: a in Q = a \u2212 b × P', 300, dem='i'), c.fld('db', 'Demand: b (positive)', 10, dem='s'), c.fld('sa', 'Supply: c in Q = c + d × P', -300, signed=True), c.fld('sb', 'Supply: d (positive)', 20),
           c.fld('sh', 'Demand shift (units at every price)', 100, signed=True)) + c.echo(('Demand', 'da', 'db'))
body += outs(c.out('P0', 'Equilibrium price', 'usd', key=True), c.out('Q0', 'Equilibrium quantity', 'num', key=True),
             c.out('P1', 'Price after the shift', 'usd', key=True), c.out('Q1', 'Quantity after the shift', 'num', key=True))
g = [G_M1S7, G_M1S9, G_M1S8, ('m1-s10', 'M1 §10 Change in quantity demanded vs. change in demand')]
course_card('m1', 'm1-market', c, 'Write both curves with Q on the left. Supply does not move when demand shifts. The market slides along it, so quantity rises by less than the shift.',
    ['Q_{D} = a \u2212 b × P     Q_{S} = c + d × P', 'Q_{D} = Q_{S}   \u2192   P* = ⟦a \u2212 c;;b + d⟧     Q* = a \u2212 b × P*'], body, g)

# ---- Module 2
c = Card('m2-elasticity-cross', 'Cross-price elasticity', 'E')
body = sec('From percent changes')
body += ins(c.fld('pQ', '% change in my good\u2019s quantity', 1.5, pct=True, signed=True), c.fld('pX', '% change in the other good\u2019s price', 10, pct=True, signed=True))
body += outs(c.out('E', 'Cross-price elasticity', 'num', key=True))
body += sec('From a demand equation')
body += ins(c.fld('coef', 'Coefficient on the other good\u2019s price', 1, signed=True), c.fld('px', 'Other good\u2019s price', 5, pre='$'), c.fld('q', 'Quantity of my good', 50))
body += outs(c.out('E2', 'Cross-price elasticity', 'num', key=True))
g = [G_E2, G_E5]
course_card('m2', 'm2-elasticity', c, 'How my good\u2019s quantity responds to a change in another good\u2019s price. Hold every other variable at its given value.',
    [('E_{cross} = ⟦%ΔQ;;%ΔP_{other}⟧ = coefficient × ⟦P_{other};;Q⟧', 'Positive = substitutes, negative = complements.')], body, g)

c = Card('m2-economic-profit', 'Economic profit vs accounting profit', 'A')
body = ins(c.fld('rev', 'Revenue', 300000, pre='$'), c.fld('cost', 'Explicit costs', 200000, pre='$'), c.fld('opp', 'Opportunity cost (best alternative)', 150000, pre='$'))
body += outs(c.out('acc', 'Accounting profit', 'usd'), c.out('econ', 'Economic profit', 'usd', key=True))
g = [('m2-s15', '§15 Opportunity cost and relevant costs')]
course_card('m2', 'm2-revenue-profit', c, 'Subtract what you gave up, such as the salary from the job you left. A cost that is the same under every option is not relevant.',
    ['Accounting profit = revenue \u2212 explicit costs', 'Economic profit = accounting profit \u2212 opportunity cost'], body, g)

c = Card('m2-revenue-max', 'Revenue-maximizing and profit-maximizing price', 'B', demand='Q')
body = c.dform() + ins(c.fld('a', 'a (quantity when price is 0)', 2176.55, dem='i'), c.fld('b', 'b (drop in Q per $1)', 56.6, dem='s'), c.fld('mc', 'Marginal cost (optional)', 5, pre='$')) + c.echo(('', 'a', 'b'))
body += outs(c.out('choke', 'Choke price a/b (price where Q = 0)', 'usd', step=True))
body += sec('Revenue-maximizing (MR = 0, where E = \u22121)')
body += outs(c.out('Prev', 'Price', 'usd', key=True), c.out('Qrev', 'Quantity', 'num', key=True), c.out('TR', 'Revenue', 'usd'))
body += sec('Profit-maximizing (MR = MC, a higher price)')
body += outs(c.out('Pprof', 'Price', 'usd', key=True), c.out('Qprof', 'Quantity', 'num', key=True))
g = [('m2-n2', 'Revenue-maximizing vs. profit-maximizing price'), G_M9, ('m2-n3', 'Choke price and several variables'), G_E6, G_L7]
course_card('m2', 'm2-revenue-profit', c, 'With no cost given, maximize revenue (MR = 0). With a marginal cost, maximize profit (MR = MC).',
    ['MR = 0   \u2192   Q = ⟦a;;2⟧     P = ⟦a;;2b⟧', 'MR = MC   \u2192   Q = ⟦a \u2212 b × MC;;2⟧     P = ⟦⟦a;;b⟧ + MC;;2⟧'], body, g)

# ---- Module 3
G_C16b = ('m3-s16', 'M3 §16 Dictionary of costs')
c = Card('m3-cost-curves', 'Cost curves from a TC equation', 'A', wide=False)
body = ins(c.fld('fc', 'a = Fixed cost FC (constant in TC)', 1000, pre='$'), c.fld('b', 'b (number in front of Q in TC)', 100), c.fld('c', 'c (number in front of Q\u00b2 in TC)', 10),
           c.fld('d', 'd (number in front of Q\u00b3 in TC, optional)', ''),
           c.fld('q', 'Quantity Q', 10), c.fld('qm', 'Market quantity at the long-run price (optional)', ''))
body += sec('At this quantity')
body += outs(c.out('tc', 'Total cost', 'usd'), c.out('vc', 'Variable cost', 'usd'), c.out('mc', 'Marginal cost', 'usd', key=True), c.out('avc', 'Average variable cost', 'usd'),
             c.out('afc', 'Average fixed cost', 'usd'), c.out('atc', 'Average total cost', 'usd', key=True))
body += sec('Lowest average cost (the long-run competitive price)')
body += outs(c.out('qmin', 'Output at minimum ATC, per firm', 'num', key=True), c.out('atcmin', 'Minimum ATC = long-run price', 'usd', key=True), c.out('n', 'Number of firms', 'num', key=True))
g = [G_C16b, ('m3-s17', 'M3 §17 Cost curves'), ('m3-s21', 'M3 §21 TA takeaways: costs'), G_C4]
course_card('m3', 'm3-costs', c, 'All the cost curves from one equation. MC is the slope of TC. ATC is lowest where MC crosses it, not where MC is lowest.',
    ['TC = FC + b × Q + c × Q\u00b2     MC = b + 2c × Q     AVC = b + c × Q', 'AFC = ⟦FC;;Q⟧     ATC = AFC + AVC.   ATC is lowest where MC = ATC: Q = the square root of ⟦FC;;c⟧',
     'Long-run price = minimum ATC.   Number of firms = ⟦market quantity;;Q per firm⟧'], body, g)

c = Card('m3-production', 'Marginal product and returns to scale', 'B')
body = sec('Output as you add workers (capital fixed)')
outp = [263, 293, 321, 346, 368, 388]
rows = []
for n in range(1, 9):
    hid = ' hidden data-extra="1"' if n > 6 else ''
    mp = tout(c, 'mp%d' % n, 'num') if n > 1 else '<td class="ov2">\u2014</td>'
    rows.append('<tr%s><td class="qn">%d</td><td>%s</td>%s</tr>' % (hid, n, c.cellin('o%d' % n, outp[n - 1] if n <= 6 else '', aria='Output at row %d' % n), mp))
body += rtable([16, 42, 42], ['Row (+1 worker)', 'Output', 'Marginal product'], rows) + addrow('+ Add a row')
body += sec('Double every input')
body += ins(c.fld('f1', 'Output before doubling', 93), c.fld('f2', 'Output after doubling', 190))
g = [('m3-s13', 'M3 §13 The production function'), ('m3-s14', 'M3 §14 Diminishing returns'), ('m3-s15', 'M3 §15 Returns to scale')]
course_card('m3', 'm3-costs', c, 'Diminishing returns change one input (short run). Returns to scale change all inputs together (long run).',
    ['MP_{L} = ⟦ΔQ;;ΔL⟧ (capital fixed). Diminishing returns: MP is positive but keeps falling.', 'Double all inputs. Output that more than doubles is increasing returns, exactly doubles is constant, less is decreasing.'], body, g)

c = Card('m3-cost-effectiveness', 'Cost-effectiveness: benefit per dollar', 'C')
body = ''
opts = [('Mexico', 25, 2.10), ('Spain', 100, 12.66), ('U.S.', 61, 16.98), ('Britain', 44, 13.74)]
rows = []
for n in range(1, 7):
    hid = ' hidden data-extra="1"' if n > 4 else ''
    nm, bn, ct = opts[n - 1] if n <= 4 else ('', '', '')
    rows.append('<tr%s><td>%s</td><td>%s</td><td>%s</td>%s</tr>' % (hid, c.cellin('nm%d' % n, nm, aria='Option %d name' % n, text=True), c.cellin('ben%d' % n, bn, aria='Benefit of option %d' % n),
                c.cellin('cost%d' % n, ct, aria='Cost of option %d' % n), tout(c, 'r%d' % n, 'num', 2)))
body += rtable([28, 24, 22, 26], ['Option', 'Benefit', 'Cost', 'Benefit per $'], rows) + addrow('+ Add an option')

g = [('m3-s20', 'M3 §20 Principle of cost effectiveness')]
course_card('m3', 'm3-costs', c, 'Pick the highest benefit per dollar, not the lowest price. Benefit here is the productivity index and cost is the wage.',
    ['Cost-effectiveness = ⟦benefit;;cost⟧'], body, g)

c = Card('m3-sunk-cost', 'Sunk costs: finish or stop', 'D')
body = ins(c.fld('rev', 'Expected revenue', 150), c.fld('budget', 'Total budget to finish', 175), c.fld('sunk', 'Already spent (sunk)', 100))
body += outs(c.out('remain', 'Cost still to come', 'num', key=True), c.out('fin', 'Net if you finish', 'num'), c.out('stop', 'Net if you stop', 'num'))
g = [('m3-s18', 'M3 §18 Fixed costs vs. sunk costs'), ('m2-s15', '§15 Opportunity cost and relevant costs')]
course_card('m3', 'm3-costs', c, 'Ignore money already spent. Compare the revenue still to come with the cost still to come. Any one unit works (the Waterworld numbers are in $ millions).',
    ['Cost still to come = budget \u2212 sunk', 'Finish if expected revenue \u2265 cost still to come'], body, g)

c = Card('m3-add-demand', 'Adding demand curves', 'C', wide=True, demand='Q')
mx = c.dform() + '<div class="mx"><div class="mxh">Group 1</div><div class="mxh">Group 2</div>'
mx += c.fld('a1', 'a (quantity at price 0)', 100, dem='i1') + c.fld('a2', 'a (quantity at price 0)', 150, dem='i2')
mx += c.fld('b1', 'b (drop in Q per $1)', 0.5, dem='s1') + c.fld('b2', 'b (drop in Q per $1)', 1, dem='s2')
mx += c.fld('n1', 'Number of customers', 1, keep=True) + c.fld('n2', 'Number of customers', 1, keep=True) + '</div>' + c.echo(('Group 1', 'a1', 'b1'), ('Group 2', 'a2', 'b2'))
body = mx + ins(c.fld('p', 'Price', 50, pre='$'))
body += '<div class="mxo">' + c.mxout('q1', 'Group 1 quantity', 'num') + c.mxout('q2', 'Group 2 quantity', 'num') + '</div>'
body += outs(c.out('qj', 'Joint quantity at this price', 'num', key=True), c.out('ja', 'Joint line while both buy: a', 'num', step=True), c.out('jb', 'Joint line while both buy: b', 'num', step=True),
             c.out('kink', 'Kink price (below it both groups buy)', 'usd', step=True))
body += sec('Price this joint demand') + ins(c.fld('mc', 'Marginal cost', '', pre='$'))
body += outs(c.out('bP', 'Best price', 'usd', key=True), c.out('bQ', 'Quantity', 'num', key=True), c.out('bProfit', 'Profit (before fixed cost)', 'usd', key=True))
g = [G_S6, G_S3]
course_card('m3', 'm3-segment-pricing', c, 'Add quantities at each price, never prices. A group whose quantity would be negative counts as zero.',
    ['Q_{joint} = n_{1} × (a_{1} \u2212 b_{1} × P) + n_{2} × (a_{2} \u2212 b_{2} × P), each group at least 0', 'Below the kink: Q = (n_{1}a_{1} + n_{2}a_{2}) \u2212 (n_{1}b_{1} + n_{2}b_{2}) × P'], body, g)

c = Card('m3-one-customer', 'One customer: simple price, flat fee, two-part tariff', 'C', demand='Q')
body = c.dform() + ins(c.fld('a', 'a (quantity when price is 0)', 20, dem='i'), c.fld('b', 'b (drop in Q per $1)', 1, dem='s'), c.fld('mc', 'Marginal cost', 10, pre='$')) + c.echo(('', 'a', 'b'))
body += sec('Simple price')
body += outs(c.out('sP', 'Price', 'usd'), c.out('sQ', 'Quantity', 'num'), c.out('sProfit', 'Profit', 'usd', key=True))
body += sec('Flat fee (unlimited use)')
body += outs(c.out('fFee', 'Highest fee the customer accepts', 'usd'), c.out('fUse', 'Usage at price 0', 'num'), c.out('fProfit', 'Profit (fee \u2212 MC × usage)', 'usd', key=True))
body += sec('Two-part tariff (usage fee = MC)')
body += outs(c.out('tQ', 'Usage per customer', 'num'), c.out('tFee', 'Fixed fee (= consumer surplus)', 'usd'), c.out('tProfit', 'Profit (also first-degree price discrimination)', 'usd', key=True))
g = [('m3-s2', '§2 First-degree price discrimination'), G_T7, G_T8, G_T9]
course_card('m3', 'm3-two-part-tariff', c, 'One customer with demand Q = a \u2212 bP. A flat fee overuses when MC is above zero, so the two-part tariff wins.',
    ['Simple: Q = ⟦a \u2212 b × MC;;2⟧     P = ⟦⟦a;;b⟧ + MC;;2⟧', 'Flat fee = area under demand = ½ × a × ⟦a;;b⟧.   Customer uses Q = a.',
     'Two-part: usage fee = MC, Q = a \u2212 b × MC, fixed fee = ½ × Q × (⟦a;;b⟧ \u2212 MC)'], body, g)

# ---- Module 4
G_M4S2 = ('m4-s2', '§2 Price taker vs. price searcher')
c = Card('m4-price-taker', 'Price taker: output, profit, shut down', 'A')
body = ins(c.fld('price', 'Market price', 602, pre='$'), c.fld('fc', 'Fixed cost', 0, pre='$'), c.fld('d1', 'd\u2081 (number in front of Q in TC)', 2), c.fld('d2', 'd\u2082 (number in front of Q\u00b2 in TC)', 2.5))
body += outs(c.out('q', 'Profit-maximizing Q', 'num', key=True), c.out('tr', 'Revenue', 'usd'), c.out('tc', 'Total cost', 'usd'), c.out('profit', 'Profit (negative = loss)', 'usd', key=True),
             c.out('atc', 'ATC at that Q', 'usd'), c.out('avc', 'AVC at that Q', 'usd'), c.out('shut', 'Profit if it produces 0 (−FC)', 'usd'))
g = [G_C3, G_M4S2]
course_card('m4', 'm4-competition', c, 'A price taker faces a flat price, so MR = P. Set the price equal to MC, then compare with AVC.',
    ['TC = FC + d_{1}Q + d_{2}Q\u00b2     MC = d_{1} + 2d_{2}Q', 'P = MC   \u2192   Q* = ⟦P \u2212 d_{1};;2d_{2}⟧     Profit = P × Q \u2212 TC', 'Operate if P \u2265 AVC. Shutting down loses only the fixed cost.'], body, g)

c = Card('m4-operate-shutdown', 'Operate or shut down: per-unit numbers', 'B')
body = sec('From per-unit numbers')
body += ins(c.fld('price', 'Price', 10, pre='$'), c.fld('avc', 'AVC at the output where MC = price', 5, pre='$'), c.fld('atc', 'ATC at that output', 11, pre='$'))
body += outs(c.out('op', 'Profit per unit if it produces (P − ATC)', 'usd'), c.out('fixed', 'Fixed cost per unit (ATC − AVC)', 'usd'), c.out('shut', 'Profit per unit if it produces 0 (−fixed cost per unit)', 'usd'))
body += sec('Or from a TC equation: TC = a + bQ + cQ\u00b2 (+ dQ\u00b3)')
body += ins(c.fld('a', 'a = fixed cost (constant in TC)', '', pre='$'), c.fld('b', 'b (number in front of Q)', ''), c.fld('c', 'c (number in front of Q\u00b2)', ''),
            c.fld('d', 'd (number in front of Q\u00b3, optional)', ''))
body += outs(c.out('pq', 'Q* where P = MC', 'num', key=True), c.out('pfc', 'FC (the constant term)', 'usd'), c.out('pvc', 'VC (every term with Q)', 'usd'),
             c.out('pavc', 'AVC = VC/Q', 'usd', key=True), c.out('patc', 'ATC = TC/Q', 'usd'), c.out('pmc', 'MC = dTC/dQ', 'usd'),
             c.out('ptr', 'Revenue = P \u00d7 Q*', 'usd'), c.out('ptc', 'Total cost at Q*', 'usd'), c.out('pprofit', 'Profit if it produces Q* (negative = loss)', 'usd', key=True),
             c.out('pshut', 'Profit if it produces 0 (\u2212FC)', 'usd', key=True))
g = [G_C3, ('m3-s18', 'M3 §18 Fixed costs vs. sunk costs')]
course_card('m4', 'm4-competition', c, 'Fixed costs are sunk in the short run, so compare the price with AVC, not ATC.',
    ['Operate if P \u2265 AVC.  Shut down if P < AVC.', 'Profit per unit = P \u2212 ATC     Fixed cost per unit = ATC \u2212 AVC'], body, g)

c = Card('m4-monopoly-vs-competition', 'Monopoly vs perfect competition', 'A', demand='P')
body = c.dform() + ins(c.fld('a', 'A (price when Q = 0)', 100, dem='i'), c.fld('b', 'B (slope)', 1, dem='s'), c.fld('mc', 'Marginal cost', 20, pre='$'), c.fld('fc', 'Fixed cost (optional)', 0, pre='$')) + c.echo(('', 'a', 'b'))
body += sec('Perfect competition (P = MC)')
body += outs(c.out('pcQ', 'Quantity', 'num'), c.out('pcP', 'Price', 'usd'), c.out('pcCS', 'Consumer surplus', 'usd', key=True), c.out('pcProfit', 'Profit', 'usd'))
body += sec('Monopoly (MR = MC, price read off demand)')
body += outs(c.out('mQ', 'Quantity', 'num'), c.out('mP', 'Price', 'usd'), c.out('mCS', 'Consumer surplus', 'usd', key=True), c.out('mProfit', 'Profit', 'usd', key=True))
body += outs(c.out('dwl', 'Deadweight loss', 'usd', key=True))
g = [G_L5, ('m4-s11', '§11 Regulation: surplus and deadweight loss'), ('m4-s1', '§1 Four market structures'), ('m5-s3', 'M5 Effects of market power'), ('m5-s6', 'M5 TA takeaways: monopoly and welfare')]
course_card('m4', 'm4-welfare', c, 'Write demand as P = A \u2212 B × Q. The monopolist sets MR = MC for quantity, then reads the price off demand.',
    ['Competition: Q = ⟦A \u2212 MC;;B⟧     P = MC     CS = ½ × Q × (A \u2212 P)', 'Monopoly: Q = ⟦A \u2212 MC;;2B⟧     P = A \u2212 B × Q     Profit = (P \u2212 MC) × Q \u2212 FC',
     'Deadweight loss = ½ × (Q_{comp} \u2212 Q_{mono}) × (P_{mono} \u2212 MC)'], body, g)

c = Card('m4-surplus', 'Consumer surplus, producer surplus and deadweight loss', 'B', demand='P')
body = c.dform() + ins(c.fld('a', 'Demand intercept a', 70, dem='i'), c.fld('b', 'Demand slope b', 2, dem='s'), c.fld('c', 'Supply intercept c', 10), c.fld('d', 'Supply slope d', 1), c.fld('q1', 'Restricted quantity (optional)', 16)) + c.echo(('Demand', 'a', 'b'))
body += outs(c.out('Q', 'Equilibrium quantity', 'num'), c.out('P', 'Equilibrium price', 'usd'), c.out('cs', 'Consumer surplus', 'usd', key=True), c.out('ps', 'Producer surplus', 'usd', key=True),
             c.out('ts', 'Total surplus', 'usd'), c.out('dwl', 'Deadweight loss at the restricted quantity', 'usd', key=True))
g = [('m4-s11', '§11 Regulation: surplus and deadweight loss'), G_M1S6, G_M1S7]
course_card('m4', 'm4-welfare', c, 'Write demand and supply with P on the left, and type b and d as positive numbers.',
    ['Demand: P = a \u2212 b × Q     Supply: P = c + d × Q     Q* = ⟦a \u2212 c;;b + d⟧     P* = a \u2212 b × Q*', 'CS = ½ × Q* × (a \u2212 P*)     PS = ½ × Q* × (P* \u2212 c)',
     'DWL = ½ × (Q* \u2212 Q_{1}) × (WTP \u2212 cost) at Q_{1}, with WTP = a \u2212 b × Q_{1} and cost = c + d × Q_{1}'], body, g)

c = Card('m4-beauty-contest', 'Beauty contest: two thirds of the average', 'B')
body = ins(c.fld('avg', 'Average of everyone\u2019s guesses', 48.46), c.fld('k', 'Level of thinking k', 1))
body += outs(c.out('target', 'Winning number (two thirds of the average)', 'num', key=True, dp=2), c.out('lvl', 'Level-k guess, starting from 50', 'num', key=True, dp=2))
g = [('m4-n2', 'The beauty contest')]
course_card('m4', 'm4-games', c, 'Guessing what others will guess. The Nash equilibrium is everyone choosing 0, the limit as k grows.',
    ['Winning number = ⟦2;;3⟧ × average', 'Level k guess = 50 × (⟦2;;3⟧)^{k}'], body, g)

# ---- Module 5
c = Card('m5-realtor', 'Realtor commission: whose interest is whose', 'A')
body = ins(c.fld('p0', 'Sale price now', 1000000, pre='$'), c.fld('p1', 'Sale price if you wait', 1200000, pre='$'), c.fld('rate', 'Commission', 5, pct=True))
body += outs(c.out('s0', 'Seller nets now', 'usd'), c.out('s1', 'Seller nets if waiting', 'usd'), c.out('r0', 'Realtor earns now', 'usd'), c.out('r1', 'Realtor earns if waiting', 'usd'),
             c.out('sg', 'Seller\u2019s gain from waiting', 'usd', key=True), c.out('rg', 'Realtor\u2019s gain from waiting', 'usd', key=True))
g = [('m5-s8', '§7 Solutions to the principal-agent problem'), ('m5-s7', '§6 Asymmetric information'), ('m5-n3', 'Principal-agent cheat table')]
course_card('m5', 'm5-information', c, 'The agent is paid a share of the price, so a small gain from waiting is worth little to the realtor while it is worth a lot to the seller.',
    ['Seller nets = price × (1 \u2212 commission)     Realtor earns = price × commission'], body, g)

c = Card('m5-adverse-selection', 'Adverse selection: the unravelling offer', 'B')
vals = [2, 4, 6, 8, 10, 12, 14]
rows = []
for n in range(1, 11):
    hid = ' hidden data-extra="1"' if n > 7 else ''
    rows.append('<tr%s><td class="qn">%d</td><td>%s</td></tr>' % (hid, n, c.cellin('v%d' % n, vals[n - 1] if n <= 7 else '', aria='Value of item %d to its owner' % n)))
body = rtable([14, 86], ['Item', 'Value to its owner'], rows) + addrow('+ Add an item')
body += outs(c.out('slide', 'Offers if the best item leaves each round (class slide)', 'text', key=True),
             c.out('thr', 'Offers if every owner above the offer leaves (practice items)', 'text', key=True))
g = [('m5-s11', '§10 Adverse selection'), ('m5-s7', '§6 Asymmetric information')]
course_card('m5', 'm5-information', c, 'Buyers cannot tell items apart, so they offer the average value of what is still for sale. Owners of better items pull out and the offer keeps falling.',
    ['Offer = ⟦sum of the values still for sale;;number still for sale⟧', 'An owner sells only if the offer is at least the item\u2019s value. Repeat until nobody leaves.'], body, g)

# --------------------------------------------------------------------------- page assembly
MODULES = {
    'm1': ('Module 1', 'Principles of economics and market equilibrium', ''),
    'm2': ('Module 2', 'Demand analysis: elasticity, marginal revenue, MR = MC and estimating demand', ''),
    'm3': ('Module 3', 'Complex pricing, auctions and costs', ''),
    'm4': ('Module 4', 'Market structure, game theory and regulation', ''),
    'm5': ('Module 5', 'Market power, asymmetric information & review of course themes', ''),
}
TABS = {  # tab id -> (title, source tab or catalog, kind, subtitle). Order here is the order on the page. kind: "Main" / "Additional" (the sheet's own split) or "Course" (added from the course catalog)
    'm1-marginal-analysis': ('Marginal analysis', CATALOG, 'Course', 'Marginal cost, and how many units to do.'),
    'm1-surplus': ('Willingness to pay and consumer surplus', CATALOG, 'Course', 'Demand from what buyers would pay, and the surplus they keep.'),
    'm1-market': ('Demand, supply and equilibrium', CATALOG, 'Course', 'Flip a line between price form and quantity form, then find the equilibrium.'),
    'm2-elasticity': ('Elasticity', 'Main - Elasticity', 'Main', 'How much quantity responds to a change in price (or income).'),
    'm2-markup': ('Marginal revenue and the markup rule', 'Main - MR and Markup', 'Main', 'Marginal revenue and the profit-maximizing price when you know elasticity.'),
    'm2-linear-demand': ('Linear demand: best price and quantity', 'Main - Linear Demand', 'Main', 'When you\u2019re given a demand equation and a marginal cost.'),
    'm2-regression': ('Demand from a regression', 'Main - Regression Demand', 'Main', 'Predict quantity from regression output, then decide on price.'),
    'm2-revenue-profit': ('Revenue-maximizing price and economic profit', CATALOG, 'Course', 'Max revenue vs max profit, and what profit means once opportunity cost is counted.'),
    'm2-breakeven': ('Breakeven quantity', 'Add - Breakeven', 'Additional', 'How many units you need to sell to cover fixed costs.'),
    'm3-segment-pricing': ('Segment pricing (third-degree price discrimination)', 'Main - Segment Pricing', 'Main', 'Different prices for different markets, compared with one uniform price.'),
    'm3-two-part-tariff': ('Two-part tariff and willingness-to-pay tables', 'Main - Two-Part Tariff', 'Main', 'Entry fee plus a per-unit fee, and choosing between a per-unit price and a flat fee.'),
    'm3-costs': ('Costs and production', CATALOG, 'Course', 'Cost curves, marginal product, cost-effectiveness and sunk costs.'),
    'm4-cost-table': ('Cost table', 'Main - Cost Table', 'Main', 'Output, profit, operate or shut down.'),
    'm4-competition': ('Price taker: output and shutdown', CATALOG, 'Course', 'Set price equal to marginal cost, then decide whether to operate.'),
    'm4-welfare': ('Monopoly, surplus and deadweight loss', CATALOG, 'Course', 'What monopoly or a quantity limit does to surplus.'),
    'm4-tax-incidence': ('Per-unit tax', 'Add - Tax Incidence', 'Additional', 'Who pays a tax and what it costs the market.'),
    'm4-cournot': ('Cournot duopoly', 'Add - Cournot', 'Additional', 'Two firms choosing quantities at the same time.'),
    'm4-games': ('Games', 'Add - Game 2x2', 'Additional', 'Best responses and Nash equilibria from a payoff table, and the beauty contest.'),
    'm5-hhi': ('HHI', 'Add - HHI', 'Additional', 'How concentrated a market is.'),
    'm5-information': ('Incentives and information', CATALOG, 'Course', 'Commission incentives and the unravelling of a market with hidden quality.'),
}


def tab_html(tab_id, cards):
    title, sheet, kind, sub = TABS[tab_id]
    flag = {'Main': '<span class="tag">Likely on the exam</span>', 'Additional': '<span class="tag ref">Less likely \u00b7 reference</span>',
            'Course': '<span class="tag ref">From the course materials</span>'}[kind]
    multi = len(cards) > 1
    wid = ' id="%s"' % tab_id if multi else ''
    h = '<div class="tg-h"><h3>%s</h3>%s<span class="tg-s">%s</span></div>' % (E(title), flag, E(sub))
    return '<div class="tabgrp"%s>%s<div class="cards">%s</div></div>' % (wid, h, ''.join(c[3] for c in cards))


def build_modules():
    out, nav = '', ''
    for m in ['m1', 'm2', 'm3', 'm4', 'm5']:
        kicker, sub, _ = MODULES[m]
        tabs = [(t, [x for x in CARDS if x[1] == t]) for t in TABS if t.startswith(m + '-') and any(x[1] == t for x in CARDS)]
        n = sum(len(cs) for _, cs in tabs)
        badge = '%d calculator%s' % (n, '' if n == 1 else 's')
        idx = ''.join('<a href="#%s">%s</a>' % (cs[0][2].id if len(cs) == 1 else t, E(TABS[t][0].split(':')[0].split(' (')[0])) for t, cs in tabs)
        body = '<div class="modidx" aria-label="Calculators in this module">%s</div>' % idx if idx else ''
        out += ('<section class="module mod-%s" id="%s" data-mod="%s"><header class="mhead"><div><div class="mh-k">%s</div><h2>%s</h2></div>'
                '<div class="mh-badge">%s</div></header>%s%s</section>') % (m[1], m, m, kicker, E(sub), badge, body, ''.join(tab_html(t, cs) for t, cs in tabs))
        nav += '<a href="#%s" data-mod="%s" title="%s">M%s</a>' % (m, m, E(sub), m[1])
    return out, nav


def font_faces(text):
    from fontTools.ttLib import TTFont
    from fontTools import subset
    from fontTools.varLib import instancer
    chars = set(text) | set(chr(c) for c in range(0x20, 0x7f)) | set(chr(c) for c in range(0xa0, 0x180))
    chars |= set('\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026\u2032\u2033\u2190\u2191\u2192\u2193\u2194\u21d2\u2248\u2260\u2264\u2265\u2212\u00d7\u00f7\u00bd\u2082\u2081\u2080\u00b2\u00b1\u0394\u2211\u2197\u25be')
    css = []
    for name, (path, wght, style, pin) in FONTS.items():
        f = TTFont(path, lazy=False)
        if pin:
            f = instancer.instantiateVariableFont(f, pin)
            tmp = io.BytesIO(); f.save(tmp); tmp.seek(0); f = TTFont(tmp, lazy=False)
        o = subset.Options(); o.flavor = 'woff'; o.layout_features = ['*']; o.name_IDs = ['*']; o.notdef_outline = True
        s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(f)
        buf = io.BytesIO(); f.flavor = 'woff'; f.save(buf)
        css.append('@font-face{font-family:"%s";src:url(data:font/woff;base64,%s) format("woff");font-weight:%s;font-style:%s;font-display:swap}'
                   % (name, base64.b64encode(buf.getvalue()).decode(), wght, style))
    return '\n'.join(css)


def main():
    mods, nav = build_modules()
    read = lambda p: open(os.path.join(HERE, p), encoding='utf-8').read()
    page = '''<!DOCTYPE html>
<html lang="en" class="nojs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light">
<title>Managerial Economics \u00b7 Exam calculators</title>
<script>document.documentElement.className = 'js';</script>
<style>
/*FONTS*/
/*SHARED_CSS*/
/*CALC_CSS*/
</style>
</head>
<body>
<noscript><div class="nojs-msg">The calculators need JavaScript to compute. Every formula is still shown below. If this opened in a file preview (for example on iPhone), open it in Safari.</div></noscript>
<nav class="topnav" aria-label="Modules">
  <div class="tn-in">
    <a class="tn-brand" href="#top">ME<span> \u00b7 Calculators</span></a>
    <div class="tn-mods">%(nav)s<a href="guide.html" class="tn-x" title="Back to the study guide">Guide<span> \u2197</span></a></div>
  </div>
</nav>
<main class="gpage" id="top">
  <div class="intro">
    <div class="intro-k">Managerial Economics \u00b7 FEMBA 405 \u00b7 Final exam Saturday, Dec 12</div>
    <p>One calculator for every numeric calculation the course asks, grouped by module. Type in the <b>yellow</b> boxes; the <b>green</b> boxes calculate. Each one starts with a course example you can check, and <b>Reset to example</b> brings it back. Phones: use the \u00b1 button for negative numbers.</p>
  </div>
%(mods)s
  <footer class="cfoot-page">Built from the sheet \u201cCT - Econ Final Formula Calculator\u201d (<a href="%(sheet)s">open the sheet</a>) and checked against the worked examples in your course materials. Numbers update as you type; nothing is saved or sent anywhere.</footer>
</main>
<script>
/*LOGIC_JS*/
</script>
<script>
/*UI_JS*/
</script>
</body>
</html>
''' % {'nav': nav, 'mods': mods, 'sheet': SHEET_URL}
    visible = re.sub(r'<[^>]+>', ' ', page)
    try:
        fonts = font_faces(html.unescape(visible))
    except Exception as e:  # pragma: no cover
        print('font embedding failed:', e); fonts = ''
    page = (page.replace('/*FONTS*/', fonts).replace('/*SHARED_CSS*/', read('assets/guide.shared.css')).replace('/*CALC_CSS*/', read('assets/calc.css'))
            .replace('/*LOGIC_JS*/', read('calc_logic.js')).replace('/*UI_JS*/', read('calc_ui.js')))
    open(os.path.join(HERE, 'calculators.html'), 'w', encoding='utf-8').write(page)
    json.dump(ANCHORS, open(os.path.join(HERE, 'anchors.json'), 'w'), indent=1, ensure_ascii=False)
    print('calculators.html: %d KB, %d cards, %d anchors' % (len(page) // 1024, len(ANCHORS), len(ANCHORS)))


if __name__ == '__main__':
    main()

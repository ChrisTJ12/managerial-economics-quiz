"""Tiny LaTeX-math -> HTML converter for the subset UCLA Buddy's notes use.
Output uses the same stacked-fraction markup (.sf/.sn/.sd) as the flyers."""
import html

SYM = {
 'times': '×', 'cdot': '·', 'Delta': 'Δ', 'delta': 'δ', 'approx': '≈', 'ge': '≥', 'geq': '≥', 'le': '≤', 'leq': '≤',
 'neq': '≠', 'ne': '≠', 'Rightarrow': '⇒', 'Longrightarrow': '⟹', 'Leftrightarrow': '⇔', 'iff': '⇔', 'to': '→',
 'rightarrow': '→', 'leftarrow': '←', 'infty': '∞', 'dots': '…', 'ldots': '…', 'cdots': '⋯', 'pm': '±', 'div': '÷',
 'sum': 'Σ', 'partial': '∂', 'alpha': 'α', 'beta': 'β', 'gamma': 'γ', 'varepsilon': 'ε', 'epsilon': 'ε', 'pi': 'π',
 'sigma': 'σ', 'mu': 'μ', 'lambda': 'λ', 'theta': 'θ', 'rho': 'ρ', 'tau': 'τ', 'Pi': 'Π', 'Sigma': 'Σ',
 'ln': 'ln', 'log': 'log', 'Pr': 'Pr', 'max': 'max', 'min': 'min', 'quad': '\u2003', 'qquad': '\u2003\u2003',
 ';': '\u2004', ',': '\u2009', ':': '\u2005', '!': '', ' ': ' ', '%': '%', '$': '$', '{': '{', '}': '}', '&': '&amp;',
 'checkmark': '✓', 'star': '★', 'circ': '∘', 'prime': '′', 'mid': '|', 'vert': '|', 'lvert': '|', 'rvert': '|',
 'langle': '⟨', 'rangle': '⟩', 'cup': '∪', 'cap': '∩', 'in': '∈', 'forall': '∀', 'equiv': '≡', 'propto': '∝',
 'uparrow': '↑', 'downarrow': '↓', 'lfloor': '⌊', 'rfloor': '⌋', '#': '#', '_': '_',
}
FRAC = ('frac', 'dfrac', 'tfrac')
TEXT = ('text', 'mathrm', 'textrm', 'textbf', 'mathbf', 'textit', 'mathit', 'operatorname', 'mbox')


class P:
    def __init__(self, s):
        self.s, self.i = s, 0

    def peek(self):
        return self.s[self.i] if self.i < len(self.s) else ''

    def cmd(self):
        j = self.i + 1
        if j < len(self.s) and not self.s[j].isalpha():
            self.i = j + 1
            return self.s[j]
        while j < len(self.s) and self.s[j].isalpha():
            j += 1
        name = self.s[self.i + 1:j]
        self.i = j
        return name

    def group_raw(self):
        """Raw text of the next {...} group (or single token)."""
        while self.peek() == ' ':
            self.i += 1
        if self.peek() == '{':
            depth, j = 0, self.i
            while j < len(self.s):
                if self.s[j] == '\\':
                    j += 2; continue
                if self.s[j] == '{':
                    depth += 1
                elif self.s[j] == '}':
                    depth -= 1
                    if depth == 0:
                        break
                j += 1
            raw = self.s[self.i + 1:j]
            self.i = j + 1
            return raw
        if self.peek() == '\\':
            st = self.i
            self.cmd()
            return self.s[st:self.i]
        ch = self.peek()
        self.i += 1
        return ch

    def arg(self):
        return conv(self.group_raw())


def conv(s):
    p, out = P(s), []
    while p.i < len(s):
        c = p.peek()
        if c == '\\':
            name = p.cmd()
            if name in FRAC:
                a = p.arg(); b = p.arg()
                out.append('<span class="sf"><span class="sn">%s</span><span class="sd">%s</span></span>' % (a, b))
            elif name in TEXT:
                out.append('<span class="tx">%s</span>' % html.escape(p.group_raw().replace('\\', ''), quote=False).replace('~', ' '))
            elif name == 'sqrt':
                out.append('√<span class="sq">%s</span>' % p.arg())
            elif name in ('bar', 'overline'):
                out.append('<span class="ov">%s</span>' % p.arg())
            elif name in ('hat', 'widehat'):
                out.append('%ŝ' % p.arg())
            elif name in ('left', 'right', 'big', 'Big', 'bigg', 'Bigg', 'bigl', 'bigr', 'Bigl', 'Bigr'):
                d = p.peek()
                if d == '\\':
                    nm = p.cmd(); out.append(SYM.get(nm, nm if nm in '{}|' else ''))
                else:
                    p.i += 1
                    if d != '.':
                        out.append(html.escape(d, quote=False))
            elif name == 'begin':
                env = p.group_raw()
                end = s.find('\\end{%s}' % env, p.i)
                body = s[p.i:end if end >= 0 else len(s)]
                p.i = (end + len('\\end{%s}' % env)) if end >= 0 else len(s)
                rows = [r for r in body.split('\\\\') if r.strip()]
                cells = ''.join('<span class="cr">%s</span>' % '<span class="cc">\u2003</span>'.join(conv(c) for c in r.split('&')) for r in rows)
                out.append('<span class="cases">%s</span>' % cells if env == 'cases' else '<span class="arr">%s</span>' % cells)
            elif name == '\\':
                out.append('<br>')
            elif name in SYM:
                out.append(SYM[name])
            else:
                out.append(html.escape(name, quote=False))
        elif c in '^_':
            p.i += 1
            a = p.arg()
            out.append(('<sup>%s</sup>' if c == '^' else '<sub>%s</sub>') % a)
        elif c == '{':
            out.append(conv(p.group_raw()))
        elif c == '}':
            p.i += 1
        elif c == '~':
            out.append('\u00a0'); p.i += 1
        elif c == '-':
            out.append('−'); p.i += 1
        else:
            out.append(html.escape(c, quote=False)); p.i += 1
    return ''.join(out)


def render(tex, display=False):
    h = conv(tex.strip())
    return '<span class="%s">%s</span>' % ('mathd' if display else 'math', h)


if __name__ == '__main__':
    for t in [r'MR = P \times \left(1 - \frac{1}{|E|}\right)', r'\Pr(\text{win}) = \left(\frac{B}{10}\right)^2',
              r'\text{Surplus}_i = \begin{cases} v_i - p & \text{if } i \text{ wins} \\ 0 & \text{otherwise} \end{cases}',
              r'P = \$1{,}100', r'Q_S = \bar{Q}', r'V = (R_0 - C_0) + \frac{R_1 - C_1}{1 + r} + \frac{R_2 - C_2}{(1 + r)^2}']:
        print(render(t))

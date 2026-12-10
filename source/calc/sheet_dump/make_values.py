"""Turn the raw read_range dumps (FORMULA + UNFORMATTED_VALUE) into sheet_values.json / sheet_formulas.json.
Sheet: CT - Econ Final Formula Calculator (1DWctJnr3dfAxBtqvLWhHhgK2K9zIk-VrIH7eowZbue4), read 2026-12-08."""
import json, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from dump import dump
A = '/cursor/stores/user/grok-bot/agents/0e7f00e0-a00f-4043-874d-49efc5e1bdfe/assets/'
PAIRS = [('01M9CPMD84298A5KAXW1PXW8E3.txt', '01M9CPMF46MA8CZXT9JBRMF9V1.txt'),
         ('01M9CPMNNZFWQ06CQTR9J547PC.txt', '01M9CPMR2P99V932373G2RMR80.txt'),
         ('01M9CPN103B0WJJ909PW6BRXAY.txt', '01M9CPN32SR92MWF7GPH3436NH.txt'),
         ('01M9CPN6BCX5CZ7GA1BEFV1B96.txt', '01M9CPN7K5X841548GFHWV9EDB.txt')]
def conv(s):
    try: return float(s) if ('.' in s or 'e' in s.lower()) else int(s)
    except ValueError: return s
vals, forms = {}, {}
for f, v in PAIRS:
    F, V = dump(A + f), dump(A + v)
    for tab in F:
        forms[tab] = F[tab]
        vals[tab] = {k: conv(x) for k, x in V[tab].items()}
json.dump(vals, open(os.path.join(os.path.dirname(__file__), 'sheet_values.json'), 'w'), indent=1, ensure_ascii=False)
json.dump(forms, open(os.path.join(os.path.dirname(__file__), 'sheet_formulas.json'), 'w'), indent=1, ensure_ascii=False)
print({t: len(x) for t, x in vals.items()})

"""(card id, output key) -> (sheet tab, cell). Used to write tests/cell_map.json."""
import json, os
M = {}
def add(card, tab, mp):
    for k, cell in mp.items(): M.setdefault(card, {})[k] = [tab, cell]
add('m2-elasticity-percent', 'Main - Elasticity', {'pP': 'B23', 'pQ': 'B24', 'E': 'B25'})
add('m2-elasticity-point', 'Main - Elasticity', {'E': 'B31', 'kind': 'B32'})
add('m2-elasticity-income', 'Main - Elasticity', {'E': 'B37'})
add('m2-elasticity-predict', 'Main - Elasticity', {'pQ': 'B42', 'pR': 'B43'})
add('m2-markup-mr', 'Main - MR and Markup', {'mr': 'B20', 'todo': 'B21'})
add('m2-markup-price', 'Main - MR and Markup', {'p': 'B26'})
add('m2-markup-elasticity', 'Main - MR and Markup', {'E': 'B31'})
add('m2-linear-demand-best-price', 'Main - Linear Demand', {'choke': 'B23', 'Q': 'B24', 'P': 'B25', 'profit': 'B26', 'cs': 'B27', 'E': 'B28', 'qg': 'B32', 'Eg': 'B33', 'mrg': 'B34', 'todo': 'B35'})
add('m2-linear-demand-tr-tc', 'Main - Linear Demand', {'Q': 'B44', 'profit': 'B45'})
add('m2-regression', 'Main - Regression Demand', {'Q': 'B28', 'E': 'B29', 'mr': 'B30', 'todo': 'B31'})
add('m2-breakeven', 'Add - Breakeven', {'qbe': 'B17', 'profit': 'B18'})
add('m3-segment-pricing-linear', 'Main - Segment Pricing', {'choke1': 'B21', 'choke2': 'C21', 'P1': 'B22', 'P2': 'C22', 'Q1': 'B23', 'Q2': 'C23', 'vp1': 'B24', 'vp2': 'C24',
    'gap': 'B29', 'seg': 'B30', 'Pu': 'B31', 'Qu': 'B32', 'uni': 'B33', 'better': 'B34'})
add('m3-segment-pricing-elasticity', 'Main - Segment Pricing', {'mr1': 'B40', 'mr2': 'C40', 'todo1': 'B41', 'todo2': 'C41', 'opt1': 'B42', 'opt2': 'C42'})
add('m3-two-part-tariff-groups', 'Main - Two-Part Tariff', {'fee1': 'B23', 'fee2': 'C23', 'use1': 'B24', 'use2': 'C24', 'entry1': 'B25', 'entry2': 'C25', 'gp1': 'B26', 'gp2': 'C26', 'total': 'B27'})
w = {'price': 'B54', 'units': 'B55', 'profit': 'B56', 'flatMax': 'B57', 'flatProfit': 'B58', 'extra': 'B59'}
for n in range(1, 21):
    w['c%d' % n] = 'C%d' % (32 + n); w['d%d' % n] = 'D%d' % (32 + n); w['e%d' % n] = 'E%d' % (32 + n)
add('m3-two-part-tariff-wtp', 'Main - Two-Part Tariff', w)
ct = {'q': 'B42', 'avc': 'B43', 'atc': 'B44', 'decision': 'B45', 'units': 'B46', 'profit': 'B47', 'be': 'B48', 'sd': 'B49'}
for n in range(1, 21):
    for k, col in [('used', 'D'), ('mc', 'E'), ('avc', 'F'), ('atc', 'G'), ('pr', 'H')]: ct['%s%d' % (k, n)] = '%s%d' % (col, 20 + n)
add('m4-cost-table', 'Main - Cost Table', ct)
add('m4-tax-incidence', 'Add - Tax Incidence', {'Q0': 'B21', 'P0': 'B22', 'Q1': 'B23', 'Pb': 'B24', 'Ps': 'B25', 'shB': 'B26', 'shS': 'B27', 'rev': 'B28', 'dwl': 'B29'})
add('m4-cournot', 'Add - Cournot', {'refl': 'B19', 'q1': 'B20', 'q2': 'B21', 'P': 'B22', 'pi1': 'B23', 'pi2': 'B24', 'qm': 'B25', 'pm': 'B26', 'qc': 'B27', 'pc': 'B28'})
add('m4-game-2x2', 'Add - Game 2x2', {'n11': 'B28', 'n12': 'B29', 'n21': 'B30', 'n22': 'B31', 'count': 'B32', 'rowDom': 'B33', 'colDom': 'B34'})
add('m5-hhi', 'Add - HHI', {'total': 'B25', 'hhi': 'B26', 'hhi10k': 'B27', 'conc': 'B28'})
if __name__ == '__main__':
    vals = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'sheet_dump', 'sheet_values.json')))
    out = {c: {k: {'tab': t, 'cell': cell, 'sheet': vals[t].get(cell)} for k, (t, cell) in d.items()} for c, d in M.items()}
    json.dump(out, open(os.path.join(os.path.dirname(__file__), 'expected_from_sheet.json'), 'w'), indent=1, ensure_ascii=False)
    print(sum(len(d) for d in out.values()), 'checked output cells in', len(out), 'cards')

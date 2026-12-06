#!/usr/bin/env python3
"""Build data/records.js (the Record Book) from tools/espn-matchups.json + data/history.js.

Yearly update: re-pull espn-matchups.json from ESPN (league 1799), then run
    python3 tools/build_records.py
"""
import json, re, os, collections, statistics, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw = json.load(open(os.path.join(ROOT, 'tools/espn-matchups.json')))
H = json.loads(subprocess.check_output(['node', '-e',
    'const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
    f'vm.runInContext(fs.readFileSync({json.dumps(os.path.join(ROOT,"data/history.js"))},"utf8")+";globalThis.H=HISTORY;",c);'
    'process.stdout.write(JSON.stringify(c.H));']))

norm = lambda s: ' '.join(s.lower().split())
CANON = {'steven miller': 'Steve Miller', 'tim vanderwist': 'Tim Vanderwist', "bobby o'brien": "Bob O'Brien",
         'bobby *': "Bob O'Brien", 'william schechter': 'Will Schechter', 'michael jako': 'Michael Jacko',
         'dj byers': 'D.J. Byers', 'daniel moentmann': 'Dan Moentmann', 'cameron stuart': 'Cameron Stuart'}
def canon_owner(owners):
    out = []
    for o in owners:
        n = 'Tim Vanderwist' if o.startswith('{') else CANON.get(o.lower(), o)
        if n not in out: out.append(n)
    return ' & '.join(out)

# ---------- flatten: one row per team per matchup ----------
teams, rows = {}, []
FIRST_SEASON = 2008  # league decision: the record book starts in 2008
for s in raw['seasons']:
    y = s['y']
    if y < FIRST_SEASON: continue
    hs = H.get(str(y))
    byname = {norm(r[1]): r[2] for r in hs['standings']} if hs else {}
    for t in s['teams']:
        teams[(y, t['id'])] = {'owner': byname.get(norm(t['name'])) or canon_owner(t['owners']),
                               'team': ' '.join(t['name'].split())}
    for g in s['games']:
        for me, op, side in ((g['h'], g['a'], 'HOME'), (g['a'], g['h'], 'AWAY')):
            if g['tier'] == 'NONE':
                # ESPN's winner field is wrong for 2016-2018 regular seasons; decide from category counts
                res = 'W' if me['w'] > me['l'] else ('L' if me['w'] < me['l'] else 'T')
            else:  # playoffs: keep ESPN's call, which includes tiebreakers
                res = 'W' if g['win'] == side else ('T' if g['win'] == 'TIE' else 'L')
            rows.append(dict(y=y, wk=g['p'], po=g['tier'] != 'NONE', tier=g['tier'], tid=me['t'], oid=op['t'],
                             cw=me['w'], cl=me['l'], ct=me['ti'], res=res,
                             s={int(k): v for k, v in me['s'].items()}, inel=set(me['inel'])))
for r in rows:
    r['owner'] = teams[(r['y'], r['tid'])]['owner']; r['team'] = teams[(r['y'], r['tid'])]['team']
    r['opp'] = teams[(r['y'], r['oid'])]['owner']
reg = [r for r in rows if not r['po']]

# ---------- week size: flag extended (All-Star / opening) and short weeks ----------
wk_tot = collections.defaultdict(lambda: [0, 0, 0])
for r in reg:
    a = wk_tot[(r['y'], r['wk'])]; a[0] += r['s'].get(20, 0); a[1] += r['s'].get(48, 0); a[2] += 1
size = {}
for y in {k[0] for k in wk_tot}:
    wks = [k for k in wk_tot if k[0] == y]
    mr = statistics.median(wk_tot[k][0] / wk_tot[k][2] for k in wks)
    mk = statistics.median(wk_tot[k][1] / wk_tot[k][2] for k in wks)
    for k in wks:
        size[k] = (wk_tot[k][0] / wk_tot[k][2] / mr + wk_tot[k][1] / wk_tot[k][2] / mk) / 2
for r in reg:
    z = size[(r['y'], r['wk'])]
    r['wtype'] = 'long' if z > 1.3 else ('short' if z < 0.75 else 'std')

# ---------- helpers ----------
def fmt(cat, v):
    if cat in (2, 17): return f"{v:.3f}".lstrip('0')
    if cat in (47, 41): return f"{v:.2f}"
    return str(int(round(v)))
def entry(r, cat):
    return {'v': fmt(cat, r['s'][cat]), 'owner': r['owner'], 'team': r['team'], 'y': r['y'], 'wk': r['wk'],
            'opp': r['opp'], 'res': f"{r['cw']}-{r['cl']}-{r['ct']}", 'long': r.get('wtype') == 'long'}
def ranked(pool, cat, best_high, n=5):
    c = [r for r in pool if cat in r['s'] and not (cat in (47, 41) and cat in r['inel'])]
    c.sort(key=lambda r: (-r['s'][cat] if best_high else r['s'][cat], r['y'], r['wk']))
    return with_ties(c, n, lambda r: r['s'][cat], lambda r: entry(r, cat))

def with_ties(sorted_items, n, val, make, max_extra=3):
    """Top n, plus anyone tied with the last spot; if that tie is huge, cut it and report how many more."""
    out = sorted_items[:n]
    k = len(out)
    while k < len(sorted_items) and val(sorted_items[k]) == val(out[-1]): k += 1
    if k - n <= max_extra:
        return [make(r) for r in sorted_items[:k]]
    res = [make(r) for r in out]
    res.append({'more': k - n, 'v': res[-1]['v']})
    return res

CATS = [  # id, label, higher-is-better, era note
    (20, 'Runs', True, None), (5, 'Home Runs', True, None), (21, 'RBI', True, None), (23, 'Stolen Bases', True, None),
    (17, 'OBP', True, '2018–present'), (2, 'AVG', True, '2008–2017'),
    (53, 'Wins', True, None), (57, 'Saves', True, None), (48, 'Strikeouts', True, None),
    (47, 'ERA', False, None), (41, 'WHIP', False, None)]

def build(reg, nseas):
    std = [r for r in reg if r['wtype'] == 'std']
    nonshort = [r for r in reg if r['wtype'] != 'short']
    weekly = []
    for cid, label, hi, note in CATS:
        weekly.append({'cat': label, 'note': note, 'best': 'low' if not hi else 'high',
                       'std': ranked(std, cid, hi), 'all': ranked(nonshort, cid, hi)})
    shame = []
    for cid, label, hi, note in CATS:
        if cid in (23, 57, 53): continue  # zero-SB/SV/W weeks are too common to be interesting
        shame.append({'cat': label, 'note': note, 'list': ranked(std, cid, not hi, 3)})

    # ---------- sweeps (10-0) ----------
    sweep_for, sweep_against = collections.Counter(), collections.Counter()
    sweeps = []
    for r in reg:
        if r['cw'] == 10 and r['cl'] == 0 and r['ct'] == 0:
            sweep_for[r['owner']] += 1; sweep_against[r['opp']] += 1
            sweeps.append({'owner': r['owner'], 'opp': r['opp'], 'y': r['y'], 'wk': r['wk']})

    # ---------- seasons (regular season, per team-season) ----------
    season = collections.defaultdict(lambda: {'cw': 0, 'cl': 0, 'ct': 0, 'mw': 0, 'ml': 0, 'mt': 0, 'sw': 0, 'wks': 0, 'tot': collections.Counter()})
    for r in reg:
        k = (r['y'], r['tid']); a = season[k]
        a['cw'] += r['cw']; a['cl'] += r['cl']; a['ct'] += r['ct']; a['wks'] += 1
        a[{'W': 'mw', 'L': 'ml', 'T': 'mt'}[r['res']]] += 1
        if r['cw'] == 10 and r['cl'] == 0: a['sw'] += 1
        for c in (20, 5, 21, 23, 53, 57, 48): a['tot'][c] += r['s'].get(c, 0)
    def sentry(k, v):
        a = season[k]; t = teams[k]
        return {'v': v, 'owner': t['owner'], 'team': t['team'], 'y': k[0], 'rec': f"{a['cw']}-{a['cl']}-{a['ct']}", 'wks': a['wks']}
    def pct(a): g = a['cw'] + a['cl'] + a['ct']; return (a['cw'] + 0.5 * a['ct']) / g if g else 0
    def srank(keyf, fmtf, rev=True, n=5):
        ks = sorted(season, key=lambda k: (-keyf(k) if rev else keyf(k), k[0]))
        return with_ties(ks, n, lambda k: round(keyf(k), 6), lambda k: sentry(k, fmtf(keyf(k))))
    seasons = [
        {'title': 'Best category win %', 'list': srank(lambda k: pct(season[k]), lambda v: f"{v:.3f}".lstrip('0'))},
        {'title': 'Worst category win %', 'list': srank(lambda k: pct(season[k]), lambda v: f"{v:.3f}".lstrip('0'), rev=False)},
        {'title': 'Most matchup wins', 'list': srank(lambda k: season[k]['mw'], str)},
        {'title': 'Most 10-0 sweeps', 'list': srank(lambda k: season[k]['sw'], str, n=3)},
    ]
    for c, label in ((20, 'Runs'), (5, 'Home Runs'), (23, 'Stolen Bases'), (48, 'Strikeouts'), (57, 'Saves')):
        seasons.append({'title': f'Most {label}', 'list': srank(lambda k, c=c: season[k]['tot'][c], lambda v: str(int(v)), n=3)})

    # ---------- all-time owner table ----------
    own = collections.defaultdict(lambda: {'yrs': set(), 'cw': 0, 'cl': 0, 'ct': 0, 'mw': 0, 'ml': 0, 'mt': 0, 'sw': 0, 'swa': 0})
    for r in reg:
        a = own[r['owner']]; a['yrs'].add(r['y'])
        a['cw'] += r['cw']; a['cl'] += r['cl']; a['ct'] += r['ct']
        a[{'W': 'mw', 'L': 'ml', 'T': 'mt'}[r['res']]] += 1
    for o, n in sweep_for.items(): own[o]['sw'] = n
    for o, n in sweep_against.items(): own[o]['swa'] = n
    alltime = sorted([{'owner': o, 'seasons': len(a['yrs']), 'span': f"{min(a['yrs'])}–{max(a['yrs'])}",
                       'mrec': f"{a['mw']}-{a['ml']}-{a['mt']}", 'crec': f"{a['cw']}-{a['cl']}-{a['ct']}",
                       'pct': f"{pct(a):.3f}".lstrip('0'), 'sw': a['sw'], 'swa': a['swa']}
                      for o, a in own.items() if len(a['yrs']) >= min(3, nseas) and '&' not in o],
                     key=lambda x: -float(x['pct']))

    # ---------- streaks (consecutive regular-season matchups, carried across seasons) ----------
    by_owner = collections.defaultdict(list)
    for r in sorted(reg, key=lambda r: (r['y'], r['wk'])):
        by_owner[r['owner']].append(r)
    def streaks(want):
        best = []
        for o, rs in by_owner.items():
            run = []
            def flush():
                if len(run) >= 2:
                    best.append({'owner': o, 'n': len(run), 'from': f"{run[0]['y']} wk {run[0]['wk']}", 'to': f"{run[-1]['y']} wk {run[-1]['wk']}"})
                run.clear()
            prev = None
            for r in rs:
                # a streak can't jump over a season that isn't in this era's filter
                if prev and ALL_SEASONS.index(r['y']) - ALL_SEASONS.index(prev['y']) > 1: flush()
                if r['res'] == want: run.append(r)
                else: flush()
                prev = r
            flush()
        best.sort(key=lambda x: (-x['n'], x['from']))
        return best[:5]

    # ---------- rivalries (current owners, regular season) ----------
    current = set(H[str(max(int(y) for y in H))] and [r[2] for r in H[str(max(int(y) for y in H))]['standings']])
    h2h = collections.defaultdict(lambda: [0, 0, 0])
    for r in reg:
        if r['owner'] in current and r['opp'] in current and r['owner'] < r['opp']:
            h2h[(r['owner'], r['opp'])][{'W': 0, 'L': 1, 'T': 2}[r['res']]] += 1
    riv = []
    for (a, b), (w, l, t) in h2h.items():
        g = w + l + t
        if g < min(10, 2 * nseas): continue
        lead, trail, lw, ll = (a, b, w, l) if w >= l else (b, a, l, w)
        riv.append({'a': lead, 'b': trail, 'rec': f"{lw}-{ll}-{t}", 'g': g, 'gap': (lw - ll) / g})
    lopsided = sorted(riv, key=lambda x: -x['gap'])[:5]
    most_played = sorted(riv, key=lambda x: (-x['g'], -x['gap']))[:5]
    for x in lopsided + most_played: x.pop('gap', None)


    return {
        'span': f"{min(r['y'] for r in reg)}–{max(r['y'] for r in reg)}", 'matchups': len(reg) // 2,
        'weekly': [w for w in weekly if w['std'] or w['all']], 'shame': [w for w in shame if w['list']],
        'seasons': seasons, 'alltime': alltime,
        'sweepsBy': sweep_for.most_common(5), 'sweptMost': sweep_against.most_common(5),
        'winStreaks': streaks('W'), 'loseStreaks': streaks('L'),
        'rivalLopsided': lopsided, 'rivalMostPlayed': most_played,
    }

# ---------- roster eras (starting lineup slots from ESPN settings) ----------
ERAS = [
    {'id': 'all', 'label': 'All eras', 'years': None, 'desc': 'Every season since 2008'},
    {'id': 'e13', 'label': '2008–2013', 'years': range(2008, 2014),
     'desc': '13 hitters: C, 1B, 2B, 3B, SS, CI, MI, 4 OF, 2 UTIL'},
    {'id': 'e15', 'label': '2014–17 & 2021–26', 'years': [*range(2014, 2018), *range(2021, 2100)],
     'desc': '15 hitters: adds IF and a 5th OF'},
    {'id': 'e16', 'label': '2018–2019', 'years': range(2018, 2020),
     'desc': '16 hitters: the 15-hitter lineup plus a 2nd C'},
]
ALL_SEASONS = sorted({r['y'] for r in reg})
books = {}
for era in ERAS:
    sub = reg if era['years'] is None else [r for r in reg if r['y'] in era['years']]
    books[era['id']] = build(sub, len({r['y'] for r in sub}))
out = {
    'built': raw.get('pulled', '')[:10],
    'eras': [{k: e[k] for k in ('id', 'label', 'desc')} | {'span': books[e['id']]['span'], 'matchups': books[e['id']]['matchups']} for e in ERAS],
    'books': books,
}
with open(os.path.join(ROOT, 'data/records.js'), 'w') as f:
    f.write('// GENERATED by tools/build_records.py from ESPN matchup data. Do not edit by hand.\n')
    f.write('const RECORD_BOOK = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('records written:', {k: v['matchups'] for k, v in books.items()})

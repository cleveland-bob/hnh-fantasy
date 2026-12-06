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
CHAMPS = json.loads(subprocess.check_output(['node', '-e',
    'const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
    f'vm.runInContext(fs.readFileSync({json.dumps(os.path.join(ROOT,"data/history.js"))},"utf8")+";globalThis.C=CHAMPS_BY_YEAR;",c);'
    'process.stdout.write(JSON.stringify(c.C));']))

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
# Co-owned seasons count as one joint entry (league decision). Red Magic 2009-11 is already joint on the
# History page, and so is Goldman Sachs 2012-17 (co-owned until Matt went solo in 2018). Kept here as a
# safeguard in case the History page ever lists those seasons under one name.
JOINT = {(y, 'goldman sachs'): 'Matt Lojewski & Marzooq Momen' for y in range(2012, 2018)}
for s in raw['seasons']:
    y = s['y']
    if y < FIRST_SEASON: continue
    hs = H.get(str(y))
    byname = {norm(r[1]): r[2] for r in hs['standings']} if hs else {}
    for t in s['teams']:
        owner = JOINT.get((y, norm(t['name']))) or byname.get(norm(t['name'])) or canon_owner(t['owners'])
        teams[(y, t['id'])] = {'owner': owner,
                               'team': ' '.join(t['name'].split()),
                               # ESPN full-season totals: every week the team played, playoffs/consolation included
                               'season': {int(k): v for k, v in (t.get('season') or {}).items()},
                               'allwks': sum(1 for g in s['games'] if t['id'] in (g['h']['t'], g['a']['t']))}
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

# ---------- playoffs: winners bracket only ----------
# ESPN's playoff winner field is unreliable (5-5 finals often say TIE), so: category score first;
# if level, the team that shows up in a later round advanced; for finals, use CHAMPS_BY_YEAR.
po = []
for s in raw['seasons']:
    y = s['y']
    if y < FIRST_SEASON: continue
    wb = [g for g in s['games'] if g['tier'] == 'WINNERS_BRACKET']
    if not wb: continue
    pers = sorted({g['p'] for g in wb})
    names = {0: 'Final', 1: 'Semifinal', 2: 'Quarterfinal'}
    for g in wb:
        rnd = names.get(len(pers) - 1 - pers.index(g['p']), 'Playoff')
        h, a = g['h'], g['a']
        later = {x['h']['t'] for x in wb if x['p'] > g['p']} | {x['a']['t'] for x in wb if x['p'] > g['p']}
        tb = h['w'] == a['w']
        if not tb:
            win = h['t'] if h['w'] > a['w'] else a['t']
        elif rnd == 'Final':
            win = h['t'] if teams[(y, h['t'])]['owner'] == CHAMPS.get(str(y)) else a['t']
        elif h['t'] in later or a['t'] in later:
            win = h['t'] if h['t'] in later else a['t']
        else:
            win = h['t'] if g['win'] == 'HOME' else a['t']
        for me, op in ((h, a), (a, h)):
            po.append(dict(y=y, wk=g['p'], rnd=rnd, tb=tb, res='W' if me['t'] == win else 'L',
                           cw=me['w'], cl=me['l'], ct=me['ti'], s={int(k): v for k, v in me['s'].items()},
                           inel=set(me['inel']), owner=teams[(y, me['t'])]['owner'], team=teams[(y, me['t'])]['team'],
                           opp=teams[(y, op['t'])]['owner'], two_wk=y >= 2012))
# roto seasons (2020) have no matchups; their champion still counts as a title
ROTO = []
for y, v in H.items():
    if v.get('roto') and int(y) >= FIRST_SEASON:
        st = v['standings']
        ROTO.append({'y': int(y), 'champ': st[0][2], 'team': st[0][1], 'pts': st[0][3].replace('pts', ''),
                     'runner': st[1][2], 'runnerPts': st[1][3].replace('pts', '')})
# sanity: every final winner must match the champions list
for r in po:
    if r['rnd'] == 'Final' and r['res'] == 'W':
        assert r['owner'] == CHAMPS.get(str(r['y'])), (r['y'], r['owner'], CHAMPS.get(str(r['y'])))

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

def build(reg, nseas, po, roto):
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
    # single-season category records: counting stats are regular-season sums from the matchups;
    # rate stats (AVG/OBP, ERA, WHIP) use ESPN's full-season figures (playoff/consolation weeks included),
    # because ESPN doesn't keep the at-bats/innings needed to rebuild regular-season rates before 2019
    RATE = (2, 17, 47, 41)
    season_cats = []
    for cid, label, hi, note in CATS:
        if cid in RATE:
            val = lambda k, cid=cid: teams[k]['season'].get(cid)
        else:
            val = lambda k, cid=cid: season[k]['tot'][cid] if cid in season[k]['tot'] or season[k]['wks'] else None
        ks = [k for k in season if val(k) is not None]
        if not ks: continue
        ks.sort(key=lambda k: (-val(k) if hi else val(k), k[0]))
        def mk(k, cid=cid, val=val):
            e = sentry(k, fmt(cid, val(k)))
            if cid in RATE:
                e['wks'] = teams[k]['allwks']; e['full'] = True
            return e
        lst = with_ties(ks, 5, lambda k, val=val: round(val(k), 4), mk)
        season_cats.append({'title': ('Best ' if cid in RATE else 'Most ') + label,
                            'note': (note + ' · ' if note else '') + ('full season' if cid in RATE else 'regular season'),
                            'list': lst})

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
                      for o, a in own.items() if len(a['yrs']) >= min(3, nseas)],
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


    # ---------- playoff records ----------
    def pentry(r, cat):
        return {'v': fmt(cat, r['s'][cat]), 'owner': r['owner'], 'team': r['team'], 'y': r['y'], 'wk': r['wk'],
                'opp': r['opp'], 'res': f"{r['cw']}-{r['cl']}-{r['ct']}", 'rnd': r['rnd'], 'won': r['res'] == 'W'}
    two = [r for r in po if r['two_wk']]
    pweekly = []
    for cid, label, hi, note in CATS:
        c = [r for r in two if cid in r['s'] and not (cid in (47, 41) and cid in r['inel'])]
        c.sort(key=lambda r: (-r['s'][cid] if hi else r['s'][cid], r['y']))
        lst = with_ties(c, 3, lambda r: r['s'][cid], lambda r: pentry(r, cid))
        if lst: pweekly.append({'cat': label, 'note': note, 'best': 'high' if hi else 'low', 'list': lst})
    finals = []
    for r in sorted((r for r in po if r['rnd'] == 'Final' and r['res'] == 'W'), key=lambda r: -r['y']):
        finals.append({'y': r['y'], 'champ': r['owner'], 'team': r['team'], 'score': f"{r['cw']}-{r['cl']}-{r['ct']}",
                       'runner': r['opp'], 'tb': r['tb']})
    for r in roto:
        finals.append({'y': r['y'], 'champ': r['champ'], 'team': r['team'], 'score': f"{r['pts']} pts",
                       'runner': r['runner'], 'runnerPts': r['runnerPts'], 'tb': False, 'roto': True})
    finals.sort(key=lambda f: -f['y'])
    pown = collections.defaultdict(lambda: {'apps': set(), 'w': 0, 'l': 0, 'finals': 0, 'titles': 0, 'roto': 0})
    for r in po:
        a = pown[r['owner']]; a['apps'].add(r['y']); a['w' if r['res'] == 'W' else 'l'] += 1
        if r['rnd'] == 'Final':
            a['finals'] += 1
            if r['res'] == 'W': a['titles'] += 1
    for r in roto:
        a = pown[r['champ']]; a['titles'] += 1; a['roto'] += 1
    powners = sorted(({'owner': o, 'apps': len(a['apps']), 'rec': f"{a['w']}-{a['l']}", 'finals': a['finals'], 'titles': a['titles'], 'roto': a['roto'],
                       'pct': f"{a['w'] / (a['w'] + a['l']):.3f}".lstrip('0') if a['w'] + a['l'] else '-'}
                      for o, a in pown.items()), key=lambda x: (-x['titles'], -x['finals'], -x['apps'], x['owner']))
    blow = sorted((r for r in po if r['res'] == 'W'), key=lambda r: (-(r['cw'] - r['cl']), -r['y']))
    blowouts = [{'owner': r['owner'], 'opp': r['opp'], 'y': r['y'], 'rnd': r['rnd'], 'score': f"{r['cw']}-{r['cl']}-{r['ct']}"} for r in blow[:5]]
    tbs = [{'owner': r['owner'], 'opp': r['opp'], 'y': r['y'], 'rnd': r['rnd'], 'score': f"{r['cw']}-{r['cl']}-{r['ct']}"}
           for r in sorted((r for r in po if r['res'] == 'W' and r['tb']), key=lambda r: -r['y'])]
    playoffs = {'weekly': pweekly, 'finals': finals, 'owners': powners, 'blowouts': blowouts, 'tiebreaks': tbs,
                'twoWkSpan': f"{min(r['y'] for r in two)}–{max(r['y'] for r in two)}" if two else ''}

    return {
        'span': f"{min(r['y'] for r in reg)}–{max(r['y'] for r in reg)}", 'matchups': len(reg) // 2,
        'weekly': [w for w in weekly if w['std'] or w['all']], 'shame': [w for w in shame if w['list']],
        'seasons': seasons, 'seasonCats': season_cats, 'alltime': alltime,
        'sweepsBy': sweep_for.most_common(5), 'sweptMost': sweep_against.most_common(5),
        'winStreaks': streaks('W'), 'loseStreaks': streaks('L'),
        'rivalLopsided': lopsided, 'rivalMostPlayed': most_played,
        'playoffs': playoffs,
    }

# ---------- roster eras (starting lineup slots from ESPN settings) ----------
ERAS = [  # button order on the page
    {'id': 'all', 'label': 'All eras', 'years': None, 'desc': 'Every season since 2008'},
    {'id': 'e15', 'label': 'Modern Era', 'years': [*range(2014, 2018), *range(2020, 2100)],  # 2020 (roto) had this lineup
     'desc': '2014–2017 & 2020–present · 15 hitters: C, 1B, 2B, 3B, SS, CI, MI, IF, 5 OF, 2 UTIL'},
    {'id': 'e16', 'label': 'Two Catcher Era', 'years': range(2018, 2020),
     'desc': '2018–2019 · 16 hitters: the Modern Era lineup plus a 2nd C'},
    {'id': 'e13', 'label': 'Early Era', 'years': range(2008, 2014),
     'desc': '2008–2013 · 13 hitters: C, 1B, 2B, 3B, SS, CI, MI, 4 OF, 2 UTIL'},
]
ALL_SEASONS = sorted({r['y'] for r in reg})
# regular-season matchups per team, by season (2024-25 list a 19th week, but week 1 had no matchups)
REG_LEN = {y: max(collections.Counter(r['tid'] for r in reg if r['y'] == y).values()) for y in ALL_SEASONS}
SEASON_LENGTHS = [
    {'id': 'all', 'label': 'All lengths', 'desc': 'Every season'},
    {'id': 'm20', 'label': '20 matchups', 'desc': '2013–2019'},
    {'id': 'm18', 'label': '18 matchups', 'desc': '2021–present'},
]
books = {}
for era in ERAS:
    pick = (lambda rs: rs) if era['years'] is None else (lambda rs: [r for r in rs if r['y'] in era['years']])
    sub = pick(reg)
    books[era['id']] = build(sub, len({r['y'] for r in sub}), pick(po), pick(ROTO))
    # Single-Season section has its own season-length filter (regular-season matchups per team)
    by_len = {}
    for lid, n in (('m20', 20), ('m18', 18)):
        yrs = {y for y, c in REG_LEN.items() if c == n}
        s2 = [r for r in sub if r['y'] in yrs]
        if s2:
            bk = build(s2, len({r['y'] for r in s2}), [r for r in pick(po) if r['y'] in yrs], [])
            by_len[lid] = {'seasons': bk['seasons'], 'seasonCats': bk['seasonCats']}
        else:
            by_len[lid] = None
    books[era['id']]['seasonsByLen'] = by_len
out = {
    'built': raw.get('pulled', '')[:10],
    'eras': [{k: e[k] for k in ('id', 'label', 'desc')} | {'span': books[e['id']]['span'], 'matchups': books[e['id']]['matchups']} for e in ERAS],
    'books': books,
    'seasonLengths': SEASON_LENGTHS,
}
with open(os.path.join(ROOT, 'data/records.js'), 'w') as f:
    f.write('// GENERATED by tools/build_records.py from ESPN matchup data. Do not edit by hand.\n')
    f.write('const RECORD_BOOK = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('records written:', {k: v['matchups'] for k, v in books.items()})

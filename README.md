# hnhfantasy.com

Half-n-Half Fantasy Baseball league site. Plain HTML/CSS/JS, no build step.
Pushing to `main` on GitHub redeploys the site on Netlify automatically.

## Layout

| File | What's in it |
|---|---|
| `index.html` | Page markup only |
| `styles.css` | All styling |
| `app.js` | Site logic (history, owners, DA VAULT, trade machine, FAAB renderer) |
| `data/history.js` | `HISTORY` (standings by season) and `CHAMPS_BY_YEAR` |
| `data/owners.js` | Owner bios, team lineage, past owners, headshot paths |
| `data/contracts.js` | Keeper contracts (`CONTRACT_DATA`) |
| `data/faab.js` | Opening-day FAAB results by year |
| `data/records.js` | Record Book (generated — don't edit by hand) |
| `tools/espn-matchups.json` | Every matchup since 2008 plus each team's full-season totals, pulled from ESPN's league API (league 1799). The record book starts in 2008 by league decision. |
| `tools/build_records.py` | Rebuilds `data/records.js` from the two files above |
| `images/` | Owner headshots |

## Yearly update checklist

1. `data/history.js` – add the new season at the top of `HISTORY`; add the champion to `CHAMPS_BY_YEAR`.
2. `data/owners.js` – add the year to the champion's `champs`, update `teamNow` / `lineage` for renamed teams.
3. `index.html` – bump the Seasons count on the home page.
4. `data/faab.js` / `data/contracts.js` – new FAAB day and keeper contracts when available.
5. Record Book – re-pull `tools/espn-matchups.json` from ESPN, then run `python3 tools/build_records.py` (needs Python 3 and Node).

ESPN quirk: the matchup `winner` field is wrong for 2016–2018 regular seasons (everything says TIE), so the builder decides regular-season results from category counts. Playoff ties (5-5) are also mislabeled; the builder gives a tied playoff game to the team that advanced, and a tied final to the champion in `CHAMPS_BY_YEAR` (it stops with an error if a final ever disagrees with that list).

Roster eras (Record Book filter: Modern, Two Catcher, Early) come from ESPN lineup settings (2020, a roto season, used the Modern lineup): 2008–13 = 13 hitters (C, 1B, 2B, 3B, SS, CI, MI, 4 OF, 2 UTIL); 2014 added IF + 5th OF (15 hitters); 2018–19 added a 2nd C (16 hitters). Edit `ERAS` in `tools/build_records.py` if the lineup changes.

Rules: bio and constitution text stay verbatim (intentional misspellings included).
Contract math lives in `getSalaryForYear` in `app.js`; every view uses it.

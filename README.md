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
| `tools/espn-matchups.json` | Every matchup since 2007, pulled from ESPN's league API (league 1799) |
| `tools/build_records.py` | Rebuilds `data/records.js` from the two files above |
| `images/` | Owner headshots |

## Yearly update checklist

1. `data/history.js` – add the new season at the top of `HISTORY`; add the champion to `CHAMPS_BY_YEAR`.
2. `data/owners.js` – add the year to the champion's `champs`, update `teamNow` / `lineage` for renamed teams.
3. `index.html` – bump the Seasons count on the home page.
4. `data/faab.js` / `data/contracts.js` – new FAAB day and keeper contracts when available.
5. Record Book – re-pull `tools/espn-matchups.json` from ESPN, then run `python3 tools/build_records.py` (needs Python 3 and Node).

ESPN quirk: the matchup `winner` field is wrong for 2016–2018 regular seasons (everything says TIE), so the builder decides regular-season results from category counts.

Rules: bio and constitution text stay verbatim (intentional misspellings included).
Contract math lives in `getSalaryForYear` in `app.js`; every view uses it.

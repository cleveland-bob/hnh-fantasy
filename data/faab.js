// Opening-day FAAB results, newest year first. Text is verbatim from the league PDFs.
// Each row: pos, team, player, posTag, bid, result; add won:false for unsuccessful bids, drop:"..." for a drop note.
// "---" draws a divider line between teams.

const FAAB_HISTORY = [
 {
  "title": "2026 FAAB Day",
  "round": "Round XXI",
  "meta": "Tuesday, Mar. 24, 2026 &middot; 33 adds &middot; $160 FAAB spent",
  "rows": [
   {
    "pos": "1",
    "team": "Sippin on Gin Andrus",
    "player": "Connelly Early",
    "posTag": "BOS, SP",
    "bid": "$15",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Connelly Early",
    "posTag": "BOS, SP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Connelly Early",
    "posTag": "BOS, SP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Once Daily Guardians",
    "player": "Connelly Early",
    "posTag": "BOS, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Connelly Early",
    "posTag": "BOS, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "2",
    "team": "Mr. Balloon Hands",
    "player": "Cole Sands",
    "posTag": "MIN, RP",
    "bid": "$14",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Cole Sands",
    "posTag": "MIN, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Cole Sands",
    "posTag": "MIN, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "3",
    "team": "Mr. Balloon Hands",
    "player": "Victor Vodnik",
    "posTag": "COL, RP",
    "bid": "$14",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Victor Vodnik",
    "posTag": "COL, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "4",
    "team": "Mr. Balloon Hands",
    "player": "Hogan Harris",
    "posTag": "ATH, RP",
    "bid": "$14",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Hogan Harris",
    "posTag": "ATH, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Hogan Harris",
    "posTag": "ATH, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "5",
    "team": "Once Daily Guardians",
    "player": "Max Meyer",
    "posTag": "MIA, SP",
    "bid": "$11",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Max Meyer",
    "posTag": "MIA, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Max Meyer",
    "posTag": "MIA, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Max Meyer",
    "posTag": "MIA, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "6",
    "team": "Sippin on Gin Andrus",
    "player": "Mick Abel",
    "posTag": "MIN, SP",
    "bid": "$10",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Mick Abel",
    "posTag": "MIN, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Mick Abel",
    "posTag": "MIN, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Mick Abel",
    "posTag": "MIN, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "7",
    "team": "Sippin on Gin Andrus",
    "player": "Cody Ponce",
    "posTag": "TOR, SP",
    "bid": "$8",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Cody Ponce",
    "posTag": "TOR, SP",
    "bid": "$6",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Cody Ponce",
    "posTag": "TOR, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Once Daily Guardians",
    "player": "Cody Ponce",
    "posTag": "TOR, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "8",
    "team": "Sippin on Gin Andrus",
    "player": "Mike Burrows",
    "posTag": "HOU, SP",
    "bid": "$8",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "My Neck My Back My Micky Moniak",
    "player": "Mike Burrows",
    "posTag": "HOU, SP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Mike Burrows",
    "posTag": "HOU, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Once Daily Guardians",
    "player": "Mike Burrows",
    "posTag": "HOU, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "9",
    "team": "Sippin on Gin Andrus",
    "player": "Will Warren",
    "posTag": "NYY, SP",
    "bid": "$8",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Will Warren",
    "posTag": "NYY, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Once Daily Guardians",
    "player": "Will Warren",
    "posTag": "NYY, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Seth Halvorsen",
    "posTag": "COL, RP",
    "bid": "$7",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "10",
    "team": "Mr. Balloon Hands",
    "player": "Seth Halvorsen",
    "posTag": "COL, RP",
    "bid": "$2",
    "result": "✓ Added",
    "drop": "tim dropped Yainer Diaz, HOU C to Waivers"
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Seth Halvorsen",
    "posTag": "COL, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "11",
    "team": "Sippin on Gin Andrus",
    "player": "Andrew Vaughn",
    "posTag": "MIL, 1B",
    "bid": "$7",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "12",
    "team": "Once Daily Guardians",
    "player": "Matt Wallner",
    "posTag": "MIN, RF",
    "bid": "$6",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "13",
    "team": "My Neck My Back My Micky Moniak",
    "player": "David Peterson",
    "posTag": "NYM, SP",
    "bid": "$5",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Once Daily Guardians",
    "player": "David Peterson",
    "posTag": "NYM, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "David Peterson",
    "posTag": "NYM, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "14",
    "team": "Westside Gunnar",
    "player": "Garrett Cleavinger",
    "posTag": "TB, RP",
    "bid": "$5",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Garrett Cleavinger",
    "posTag": "TB, RP",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "15",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Matthew Liberatore",
    "posTag": "STL, SP",
    "bid": "$5",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Matthew Liberatore",
    "posTag": "STL, SP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Matthew Liberatore",
    "posTag": "STL, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Mark Leiter Jr.",
    "posTag": "ATH, RP",
    "bid": "$5",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Mark Leiter Jr.",
    "posTag": "ATH, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Mark Leiter Jr.",
    "posTag": "ATH, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "16",
    "team": "Sippin on Gin Andrus",
    "player": "Cole Young",
    "posTag": "SEA, 2B",
    "bid": "$5",
    "result": "✓ Added",
    "drop": "BRAD dropped Jonathan India, KC 2B to Waivers"
   },
   "---",
   {
    "pos": "17",
    "team": "Sippin on Gin Andrus",
    "player": "Josh Smith",
    "posTag": "TEX, SS",
    "bid": "$5",
    "result": "✓ Added",
    "drop": "BRAD dropped Carlos Correa, HOU SS to Waivers"
   },
   "---",
   {
    "pos": "18",
    "team": "My Neck My Back My Micky Moniak",
    "player": "Owen Caissie",
    "posTag": "MIA, RF",
    "bid": "$4",
    "result": "✓ Added",
    "drop": "MICK dropped Bryce Eldridge, SF DH to Waivers"
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Owen Caissie",
    "posTag": "MIA, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "19",
    "team": "Dickinson Baseball Club",
    "player": "Marcell Ozuna",
    "posTag": "PIT, DH",
    "bid": "$3",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Once Daily Guardians",
    "player": "Marcell Ozuna",
    "posTag": "PIT, DH",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Parker Messick",
    "posTag": "CLE, SP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Parker Messick",
    "posTag": "CLE, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Max Muncy",
    "posTag": "ATH, 3B",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Brandon Sproat",
    "posTag": "MIL, SP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "20",
    "team": "The Eighters",
    "player": "Brandon Sproat",
    "posTag": "MIL, SP",
    "bid": "$2",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Once Daily Guardians",
    "player": "Brandon Sproat",
    "posTag": "MIL, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Brandon Sproat",
    "posTag": "MIL, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "My Neck My Back My Micky Moniak",
    "player": "Marcelo Mayer",
    "posTag": "BOS, 3B",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Matt Svanson",
    "posTag": "STL, RP",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Luis Severino",
    "posTag": "ATH, SP",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "21",
    "team": "Mr. Balloon Hands",
    "player": "Luis Severino",
    "posTag": "ATH, SP",
    "bid": "$2",
    "result": "✓ Added",
    "drop": "tim dropped Noah Cameron, KC SP to Waivers"
   },
   "---",
   {
    "pos": "22",
    "team": "Westside Gunnar",
    "player": "Tommy Edman",
    "posTag": "LAD, 2B",
    "bid": "$2",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Otto Lopez",
    "posTag": "MIA, SS",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Otto Lopez",
    "posTag": "MIA, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Otto Lopez",
    "posTag": "MIA, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Otto Lopez",
    "posTag": "MIA, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "23",
    "team": "Reign of Terror",
    "player": "Roki Sasaki",
    "posTag": "LAD, SP",
    "bid": "$1",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Roki Sasaki",
    "posTag": "LAD, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "24",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Dustin May",
    "posTag": "STL, SP",
    "bid": "$1",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Merrill Kelly",
    "posTag": "ARI, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Merrill Kelly",
    "posTag": "ARI, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "25",
    "team": "Dickinson Baseball Club",
    "player": "Cade Cavalli",
    "posTag": "WSH, SP",
    "bid": "$1",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Cade Cavalli",
    "posTag": "WSH, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Gavin Sheets",
    "posTag": "SD, LF",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "26",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Jordan Beck",
    "posTag": "COL, LF",
    "bid": "$1",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "27",
    "team": "Dickinson Baseball Club",
    "player": "Jacob Lopez",
    "posTag": "ATH, SP",
    "bid": "$1",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Jacob Lopez",
    "posTag": "ATH, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Luis Arraez",
    "posTag": "SF, 1B",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Grayson Rodriguez",
    "posTag": "LAA, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Rhett Lowder",
    "posTag": "CIN, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Brandon Marsh",
    "posTag": "PHI, CF",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Willi Castro",
    "posTag": "COL, RF",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Willi Castro",
    "posTag": "COL, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "28",
    "team": "Once Daily Guardians",
    "player": "Chad Patrick",
    "posTag": "MIL, SP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Chad Patrick",
    "posTag": "MIL, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Chad Patrick",
    "posTag": "MIL, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Brett Baty",
    "posTag": "NYM, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Luis Garcia Jr.",
    "posTag": "WSH, 2B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Carson Williams",
    "posTag": "TB, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Ernie Clement",
    "posTag": "TOR, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Kyle Harrison",
    "posTag": "MIL, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "29",
    "team": "Reign of Terror",
    "player": "Kyle Harrison",
    "posTag": "MIL, SP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Brayan Bello",
    "posTag": "BOS, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Grant Holmes",
    "posTag": "ATL, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "30",
    "team": "The Eighters",
    "player": "Reid Detmers",
    "posTag": "LAA, RP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Jordan Romano",
    "posTag": "LAA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Chris Martin",
    "posTag": "TEX, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "31",
    "team": "Reign of Terror",
    "player": "Chris Martin",
    "posTag": "TEX, RP",
    "bid": "$0",
    "result": "✓ Added",
    "drop": "MATT dropped Cole Henry, WSH RP to Waivers"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Chris Martin",
    "posTag": "TEX, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Drew Pomeranz",
    "posTag": "LAA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Hunter Harvey",
    "posTag": "CHC, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Sean Manaea",
    "posTag": "NYM, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Clay Holmes",
    "posTag": "NYM, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Jose Soriano",
    "posTag": "LAA, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Mitch Keller",
    "posTag": "PIT, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Yusei Kikuchi",
    "posTag": "LAA, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Brady Singer",
    "posTag": "CIN, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Josh Lowe",
    "posTag": "LAA, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Mickey Moniak",
    "posTag": "COL, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "32",
    "team": "Once Daily Guardians",
    "player": "Joe Boyle",
    "posTag": "TB, SP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Ian Seymour",
    "posTag": "TB, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "33",
    "team": "Reign of Terror",
    "player": "Simeon Woods Richardson",
    "posTag": "MIN, SP",
    "bid": "$0",
    "result": "✓ Added"
   }
  ]
 },
 {
  "title": "2025 FAAB Day",
  "round": "Round XX",
  "meta": "Wednesday, Mar. 26, 2025 &middot; 29 adds &middot; $97 FAAB spent",
  "rows": [
   {
    "pos": "1",
    "team": "The Eighters",
    "player": "Luke Jackson",
    "posTag": "FA, RP",
    "bid": "$23",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Luke Jackson",
    "posTag": "FA, RP",
    "bid": "$21",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Luke Jackson",
    "posTag": "FA, RP",
    "bid": "$9",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Salary Ballasteros",
    "player": "Luke Jackson",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Luke Jackson",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Luke Jackson",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Mike Clevinger",
    "posTag": "FA, SP",
    "bid": "$22",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "2",
    "team": "Mr. Balloon Hands",
    "player": "Mike Clevinger",
    "posTag": "FA, SP",
    "bid": "$6",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Mike Clevinger",
    "posTag": "FA, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Salary Ballasteros",
    "player": "Mike Clevinger",
    "posTag": "FA, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "3",
    "team": "Mr. Balloon Hands",
    "player": "Graham Ashcraft",
    "posTag": "Cin, SP",
    "bid": "$9",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Graham Ashcraft",
    "posTag": "Cin, SP",
    "bid": "$8",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Graham Ashcraft",
    "posTag": "Cin, SP",
    "bid": "$6",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Graham Ashcraft",
    "posTag": "Cin, SP",
    "bid": "$5",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Graham Ashcraft",
    "posTag": "Cin, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Graham Ashcraft",
    "posTag": "Cin, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "4",
    "team": "The Eighters",
    "player": "Max Meyer",
    "posTag": "Mia, SP",
    "bid": "$8",
    "result": "✓ Added",
    "drop": "Bob dropped Hayden Birdsong, SF SP to Waivers"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Max Meyer",
    "posTag": "Mia, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "5",
    "team": "Sippin on Gin Andrus",
    "player": "Spencer Torkelson",
    "posTag": "Det, 1B",
    "bid": "$7",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "Spencer Torkelson",
    "posTag": "Det, 1B",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "My Neck My Back My Micky Moniak",
    "player": "Spencer Torkelson",
    "posTag": "Det, 1B",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Scott Barlow",
    "posTag": "FA, RP",
    "bid": "$6",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "6",
    "team": "Westside Gunnar",
    "player": "Scott Barlow",
    "posTag": "FA, RP",
    "bid": "$5",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Scott Barlow",
    "posTag": "FA, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Scott Barlow",
    "posTag": "FA, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Scott Barlow",
    "posTag": "FA, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Scott Barlow",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Salary Ballasteros",
    "player": "Scott Barlow",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "7",
    "team": "My Neck My Back My Micky Moniak",
    "player": "Kyle Manzardo",
    "posTag": "Cle, DH",
    "bid": "$5",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Kyle Manzardo",
    "posTag": "Cle, DH",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Kyle Manzardo",
    "posTag": "Cle, DH",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Tylor Megill",
    "posTag": "NYM, SP",
    "bid": "$5",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "8",
    "team": "The Eighters",
    "player": "Tylor Megill",
    "posTag": "NYM, SP",
    "bid": "$5",
    "result": "✓ Added",
    "drop": "Bob dropped Andrew Painter, Phi SP to Waivers"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Kumar Rocker",
    "posTag": "Tex, SP",
    "bid": "$5",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Kumar Rocker",
    "posTag": "Tex, SP",
    "bid": "$5",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "9",
    "team": "My Neck My Back My Micky Moniak",
    "player": "Kumar Rocker",
    "posTag": "Tex, SP",
    "bid": "$1",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "10",
    "team": "Reign of Terror",
    "player": "Jung Hoo Lee",
    "posTag": "SF, CF",
    "bid": "$4",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Jung Hoo Lee",
    "posTag": "SF, CF",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Jung Hoo Lee",
    "posTag": "SF, CF",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "Jung Hoo Lee",
    "posTag": "SF, CF",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Jung Hoo Lee",
    "posTag": "SF, CF",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Salary Ballasteros",
    "player": "Jung Hoo Lee",
    "posTag": "SF, CF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "11",
    "team": "Dickinson Baseball Club",
    "player": "Gavin Lux",
    "posTag": "Cin, 2B",
    "bid": "$3",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "12",
    "team": "Westside Gunnar",
    "player": "Victor Vodnik",
    "posTag": "Col, RP",
    "bid": "$3",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Victor Vodnik",
    "posTag": "Col, RP",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Salary Ballasteros",
    "player": "Victor Vodnik",
    "posTag": "Col, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "13",
    "team": "My Neck My Back My Micky Moniak",
    "player": "Will Vest",
    "posTag": "Det, RP",
    "bid": "$3",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Will Vest",
    "posTag": "Det, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "14",
    "team": "Salary Ballasteros",
    "player": "Ryan O'Hearn",
    "posTag": "Pit, 1B",
    "bid": "$2",
    "result": "✓ Added",
    "drop": "MILL dropped Pavin Smith, Ari 1B to Waivers"
   },
   "---",
   {
    "pos": "15",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Austin Hays",
    "posTag": "FA, LF",
    "bid": "$2",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Austin Hays",
    "posTag": "FA, LF",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "16",
    "team": "Goldman Sachs",
    "player": "Ryan McMahon",
    "posTag": "NYY, 3B",
    "bid": "$2",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Tyler Holton",
    "posTag": "Det, RP",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Jose Alvarado",
    "posTag": "Phi, RP",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "17",
    "team": "Salary Ballasteros",
    "player": "Jose Soriano",
    "posTag": "LAA, SP",
    "bid": "$2",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "18",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Nick Martinez",
    "posTag": "FA, RP",
    "bid": "$2",
    "result": "✓ Added",
    "drop": "JOSH dropped Liam Hendriks, FA RP to Waivers"
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Nick Martinez",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "TJ Friedl",
    "posTag": "Cin, CF",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Landen Roupp",
    "posTag": "SF, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "19",
    "team": "Sippin on Gin Andrus",
    "player": "Landen Roupp",
    "posTag": "SF, RP",
    "bid": "$0",
    "result": "✓ Added",
    "drop": "BRAD dropped Griffin Jax, TB RP to Waivers"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Sean Burke",
    "posTag": "ChW, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Casey Mize",
    "posTag": "Det, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "20",
    "team": "Dickinson Baseball Club",
    "player": "Tony Santillan",
    "posTag": "Cin, RP",
    "bid": "$1",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "21",
    "team": "Westside Gunnar",
    "player": "Joey Ortiz",
    "posTag": "Mil, 3B",
    "bid": "$1",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "My Neck My Back My Micky Moniak",
    "player": "Joey Ortiz",
    "posTag": "Mil, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "22",
    "team": "My Neck My Back My Micky Moniak",
    "player": "David Peterson",
    "posTag": "NYM, SP",
    "bid": "$1",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "23",
    "team": "Salary Ballasteros",
    "player": "Michael Conforto",
    "posTag": "FA, LF",
    "bid": "$1",
    "result": "✓ Added",
    "drop": "MILL dropped Chandler Simpson, TB CF to Waivers"
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "Michael Conforto",
    "posTag": "FA, LF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Michael Conforto",
    "posTag": "FA, LF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Colt Keith",
    "posTag": "Det, 2B",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Colt Keith",
    "posTag": "Det, 2B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "24",
    "team": "Salary Ballasteros",
    "player": "Kris Bubic",
    "posTag": "KC, RP",
    "bid": "$1",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Kris Bubic",
    "posTag": "KC, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Brett Baty",
    "posTag": "NYM, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Brett Baty",
    "posTag": "NYM, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Sal Frelick",
    "posTag": "Mil, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Trevor Story",
    "posTag": "Bos, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Salary Ballasteros",
    "player": "Trevor Story",
    "posTag": "Bos, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Joel Payamps",
    "posTag": "Atl, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "AJ Smith-Shawver",
    "posTag": "Atl, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "25",
    "team": "The Eighters",
    "player": "Alan Roden",
    "posTag": "Min, RF",
    "bid": "$0",
    "result": "✓ Added",
    "drop": "Bob dropped Tommy Pham, FA RF to Waivers"
   },
   "---",
   {
    "pos": "26",
    "team": "Reign of Terror",
    "player": "Ha-Seong Kim",
    "posTag": "Atl, SS",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Ben Rice",
    "posTag": "NYY, 1B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Bryan Abreu",
    "posTag": "Hou, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Ben Joyce",
    "posTag": "LAA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Emilio Pagan",
    "posTag": "Cin, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Merrill Kelly",
    "posTag": "Ari, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Max Muncy",
    "posTag": "Ath, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Jorge Polanco",
    "posTag": "NYM, 2B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Salary Ballasteros",
    "player": "Wilyer Abreu",
    "posTag": "Bos, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Salary Ballasteros",
    "player": "Wilyer Abreu",
    "posTag": "Bos, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Salary Ballasteros",
    "player": "Nolan Schanuel",
    "posTag": "LAA, 1B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Salary Ballasteros",
    "player": "Andrew Heaney",
    "posTag": "FA, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Jack Leiter",
    "posTag": "Tex, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "27",
    "team": "Reign of Terror",
    "player": "LaMonte Wade Jr.",
    "posTag": "FA, 1B",
    "bid": "$0",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "28",
    "team": "Reign of Terror",
    "player": "Jo Adell",
    "posTag": "LAA, RF",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Ryan Bliss",
    "posTag": "Sea, 2B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "29",
    "team": "Reign of Terror",
    "player": "Austin Wells",
    "posTag": "NYY, C",
    "bid": "$0",
    "result": "✓ Added",
    "drop": "MATT dropped Logan O'Hoppe, LAA C to Waivers"
   }
  ]
 },
 {
  "title": "2024 FAAB Day",
  "round": "Round XIX",
  "meta": "Wednesday, Mar. 27, 2024 &middot; 33 adds &middot; $161 FAAB spent",
  "rows": [
   {
    "pos": "1",
    "team": "Sippin on Gin Andrus",
    "player": "Kevin Ginkel",
    "posTag": "Ari, RP",
    "bid": "$55",
    "result": "✓ Added",
    "drop": "BRAD dropped Matt Wallner, Min LF to Waivers"
   },
   {
    "pos": "",
    "team": "Bour on the Floor!",
    "player": "Kevin Ginkel",
    "posTag": "Ari, RP",
    "bid": "$40",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Kevin Ginkel",
    "posTag": "Ari, RP",
    "bid": "$28",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Kevin Ginkel",
    "posTag": "Ari, RP",
    "bid": "$12",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Kevin Ginkel",
    "posTag": "Ari, RP",
    "bid": "$10",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Kevin Ginkel",
    "posTag": "Ari, RP",
    "bid": "$6",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "2",
    "team": "Mr. Balloon Hands",
    "player": "Justin Lawrence",
    "posTag": "Col, RP",
    "bid": "$14",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Bour on the Floor!",
    "player": "Justin Lawrence",
    "posTag": "Col, RP",
    "bid": "$6",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Justin Lawrence",
    "posTag": "Col, RP",
    "bid": "$4",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Justin Lawrence",
    "posTag": "Col, RP",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "3",
    "team": "Mr. Balloon Hands",
    "player": "Tyler Kinley",
    "posTag": "Col, RP",
    "bid": "$13",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "4",
    "team": "Sippin on Gin Andrus",
    "player": "Luis Gil",
    "posTag": "NYY, SP",
    "bid": "$12",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Luis Gil",
    "posTag": "NYY, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Luis Gil",
    "posTag": "NYY, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "5",
    "team": "Dickinson Baseball Club",
    "player": "Aaron Civale",
    "posTag": "Mil, SP",
    "bid": "$11",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "Aaron Civale",
    "posTag": "Mil, SP",
    "bid": "$4",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Aaron Civale",
    "posTag": "Mil, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "6",
    "team": "Dickinson Baseball Club",
    "player": "Yusei Kikuchi",
    "posTag": "LAA, SP",
    "bid": "$8",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "Yusei Kikuchi",
    "posTag": "LAA, SP",
    "bid": "$4",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "7",
    "team": "Hooked on Graterol",
    "player": "Edouard Julien",
    "posTag": "Min, 2B",
    "bid": "$7",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Edouard Julien",
    "posTag": "Min, 2B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "8",
    "team": "The Eighters",
    "player": "Jared Jones",
    "posTag": "Pit, SP",
    "bid": "$6",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Jared Jones",
    "posTag": "Pit, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Jared Jones",
    "posTag": "Pit, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Jared Jones",
    "posTag": "Pit, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "9",
    "team": "Goldman Sachs",
    "player": "Jeff McNeil",
    "posTag": "NYM, 2B",
    "bid": "$5",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Hooked on Graterol",
    "player": "Jeff McNeil",
    "posTag": "NYM, 2B",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Jeff McNeil",
    "posTag": "NYM, 2B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "10",
    "team": "Dickinson Baseball Club",
    "player": "Max Kepler",
    "posTag": "Phi, RF",
    "bid": "$3",
    "result": "✓ Added",
    "drop": "JERE dropped Jose Siri, NYM CF to Waivers"
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Max Kepler",
    "posTag": "Phi, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "11",
    "team": "Hooked on Graterol",
    "player": "Colton Cowser",
    "posTag": "Bal, RF",
    "bid": "$3",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "12",
    "team": "Goldman Sachs",
    "player": "Andrew Benintendi",
    "posTag": "ChW, LF",
    "bid": "$3",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "13",
    "team": "Hooked on Graterol",
    "player": "Zach Neto",
    "posTag": "LAA, SS",
    "bid": "$3",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "Alex Verdugo",
    "posTag": "FA, RF",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "14",
    "team": "Westside Gunnar",
    "player": "Alex Verdugo",
    "posTag": "FA, RF",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "Kenta Maeda",
    "posTag": "Det, SP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "15",
    "team": "Mr. Balloon Hands",
    "player": "Kenta Maeda",
    "posTag": "Det, SP",
    "bid": "$1",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Kenta Maeda",
    "posTag": "Det, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "16",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Dean Kremer",
    "posTag": "Bal, SP",
    "bid": "$2",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "17",
    "team": "Sippin on Gin Andrus",
    "player": "Jack Flaherty",
    "posTag": "FA, SP",
    "bid": "$2",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Hooked on Graterol",
    "player": "Jack Flaherty",
    "posTag": "FA, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "18",
    "team": "Dickinson Baseball Club",
    "player": "James McArthur",
    "posTag": "KC, RP",
    "bid": "$2",
    "result": "✓ Added",
    "drop": "JERE dropped Jose Caballero, TB 2B to Waivers"
   },
   "---",
   {
    "pos": "19",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "MacKenzie Gore",
    "posTag": "Wsh, SP",
    "bid": "$2",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "MacKenzie Gore",
    "posTag": "Wsh, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "MacKenzie Gore",
    "posTag": "Wsh, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Trevor Megill",
    "posTag": "Mil, RP",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "20",
    "team": "Bour on the Floor!",
    "player": "Trevor Megill",
    "posTag": "Mil, RP",
    "bid": "$1",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "21",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Sean Manaea",
    "posTag": "NYM, RP",
    "bid": "$2",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "22",
    "team": "Bour on the Floor!",
    "player": "Jordan Hicks",
    "posTag": "SF, RP",
    "bid": "$1",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Jordan Hicks",
    "posTag": "SF, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Hooked on Graterol",
    "player": "Luke Raley",
    "posTag": "Sea, RF",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "23",
    "team": "Sippin on Gin Andrus",
    "player": "Nick Lodolo",
    "posTag": "Cin, SP",
    "bid": "$1",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "24",
    "team": "Dickinson Baseball Club",
    "player": "Logan Allen",
    "posTag": "Cle, SP",
    "bid": "$1",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "25",
    "team": "Bour on the Floor!",
    "player": "Sean Murphy",
    "posTag": "Atl, C",
    "bid": "$1",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "26",
    "team": "Mr. Balloon Hands",
    "player": "Ceddanne Rafaela",
    "posTag": "Bos, CF",
    "bid": "$1",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Ceddanne Rafaela",
    "posTag": "Bos, CF",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Westside Gunnar",
    "player": "Ceddanne Rafaela",
    "posTag": "Bos, CF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Ceddanne Rafaela",
    "posTag": "Bos, CF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "DL Hall",
    "posTag": "Mil, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "DL Hall",
    "posTag": "Mil, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "DL Hall",
    "posTag": "Mil, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "James Paxton",
    "posTag": "FA, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Hector Neris",
    "posTag": "FA, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "27",
    "team": "Bour on the Floor!",
    "player": "Brock Stewart",
    "posTag": "Min, RP",
    "bid": "$1",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "28",
    "team": "Reign of Terror",
    "player": "Kutter Crawford",
    "posTag": "Bos, SP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Kutter Crawford",
    "posTag": "Bos, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Kutter Crawford",
    "posTag": "Bos, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "29",
    "team": "Westside Gunnar",
    "player": "David Robertson",
    "posTag": "Tex, RP",
    "bid": "$0",
    "result": "✓ Added",
    "drop": "MIKE dropped Tylor Megill, NYM SP to Waivers"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Seth Lugo",
    "posTag": "KC, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Hooked on Graterol",
    "player": "Amed Rosario",
    "posTag": "Wsh, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Hooked on Graterol",
    "player": "Wander Franco",
    "posTag": "TB, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Tanner Houck",
    "posTag": "Bos, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "30",
    "team": "Reign of Terror",
    "player": "Tanner Houck",
    "posTag": "Bos, SP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Garrett Whitlock",
    "posTag": "Bos, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Garrett Whitlock",
    "posTag": "Bos, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Lance Lynn",
    "posTag": "FA, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Lance Lynn",
    "posTag": "FA, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Griffin Canning",
    "posTag": "NYM, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Trevor Rogers",
    "posTag": "Bal, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Chase Silseth",
    "posTag": "LAA, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Joe Boyle",
    "posTag": "TB, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Chris Martin",
    "posTag": "Tex, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Josiah Gray",
    "posTag": "Wsh, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "Dane Dunning",
    "posTag": "Tex, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "John Brebbia",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Bour on the Floor!",
    "player": "MJ Melendez",
    "posTag": "KC, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Bour on the Floor!",
    "player": "Kungkuan Giljegiljaw",
    "posTag": "Cle, C",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "31",
    "team": "Westside Gunnar",
    "player": "Will Benson",
    "posTag": "Cin, RF",
    "bid": "$0",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "32",
    "team": "Westside Gunnar",
    "player": "Brent Rooker",
    "posTag": "Oak, RF",
    "bid": "$0",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "33",
    "team": "Westside Gunnar",
    "player": "Yainer Diaz",
    "posTag": "Hou, C",
    "bid": "$0",
    "result": "✓ Added",
    "drop": "MIKE dropped Salvador Perez, KC C to Waivers"
   }
  ]
 },
 {
  "title": "2023 FAAB Day",
  "round": "Round XVIII",
  "meta": "Wednesday, Mar. 29, 2023 &middot; 25 adds &middot; $182 FAAB spent",
  "rows": [
   {
    "pos": "1",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "David Robertson",
    "posTag": "Mia, RP",
    "bid": "$96",
    "result": "✓ Added",
    "drop": "JOSH dropped Adbert Alzolay, ChC RP to Waivers"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "David Robertson",
    "posTag": "Mia, RP",
    "bid": "$33",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "David Robertson",
    "posTag": "Mia, RP",
    "bid": "$31",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "David Robertson",
    "posTag": "Mia, RP",
    "bid": "$22",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "David Robertson",
    "posTag": "Mia, RP",
    "bid": "$12",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "David Robertson",
    "posTag": "Mia, RP",
    "bid": "$7",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "God Doumit",
    "player": "David Robertson",
    "posTag": "Mia, RP",
    "bid": "$5",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "David Robertson",
    "posTag": "Mia, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "2",
    "team": "Mr. Balloon Hands",
    "player": "A.J. Minter",
    "posTag": "Atl, RP",
    "bid": "$18",
    "result": "✓ Added",
    "drop": "tim dropped Vaughn Grissom, Bos 2B to Waivers"
   },
   {
    "pos": "",
    "team": "Mr. Balloon Hands",
    "player": "A.J. Minter",
    "posTag": "Atl, RP",
    "bid": "$18",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "A.J. Minter",
    "posTag": "Atl, RP",
    "bid": "$16",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "A.J. Minter",
    "posTag": "Atl, RP",
    "bid": "$10",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "A.J. Minter",
    "posTag": "Atl, RP",
    "bid": "$10",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "A.J. Minter",
    "posTag": "Atl, RP",
    "bid": "$8",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "God Doumit",
    "player": "A.J. Minter",
    "posTag": "Atl, RP",
    "bid": "$5",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "A.J. Minter",
    "posTag": "Atl, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "3",
    "team": "The Eighters",
    "player": "Hayden Wesneski",
    "posTag": "ChC, SP",
    "bid": "$9",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Hayden Wesneski",
    "posTag": "ChC, SP",
    "bid": "$7",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Hayden Wesneski",
    "posTag": "ChC, SP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Hayden Wesneski",
    "posTag": "ChC, SP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "4",
    "team": "The Eighters",
    "player": "Matthew Boyd",
    "posTag": "FA, RP",
    "bid": "$9",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "5",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Tony Gonsolin",
    "posTag": "LAD, SP",
    "bid": "$7",
    "result": "✓ Added",
    "drop": "JOSH dropped Mike Clevinger, FA SP to Waivers"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Tony Gonsolin",
    "posTag": "LAD, SP",
    "bid": "$7",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Tony Gonsolin",
    "posTag": "LAD, SP",
    "bid": "$7",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Tony Gonsolin",
    "posTag": "LAD, SP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Probation Period",
    "player": "Tony Gonsolin",
    "posTag": "LAD, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "Tony Gonsolin",
    "posTag": "LAD, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Tony Gonsolin",
    "posTag": "LAD, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "6",
    "team": "The Eighters",
    "player": "Ryan McMahon",
    "posTag": "Col, 3B",
    "bid": "$7",
    "result": "✓ Added",
    "drop": "Bob dropped Brett Baty, NYM 3B to Waivers"
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "Ryan McMahon",
    "posTag": "Col, 3B",
    "bid": "$5",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "God Doumit",
    "player": "Ryan McMahon",
    "posTag": "Col, 3B",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Ryan McMahon",
    "posTag": "Col, 3B",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Ryan McMahon",
    "posTag": "Col, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Gabriel Moreno",
    "posTag": "Ari, C",
    "bid": "$7",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Graham Ashcraft",
    "posTag": "Cin, SP",
    "bid": "$7",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Graham Ashcraft",
    "posTag": "Cin, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Graham Ashcraft",
    "posTag": "Cin, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "7",
    "team": "Reign of Terror",
    "player": "Graham Ashcraft",
    "posTag": "Cin, SP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Jared Shuster",
    "posTag": "ChW, SP",
    "bid": "$7",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Jared Shuster",
    "posTag": "ChW, SP",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "8",
    "team": "Dickinson Baseball Club",
    "player": "Jared Shuster",
    "posTag": "ChW, SP",
    "bid": "$2",
    "result": "✓ Added",
    "drop": "JERE dropped Bailey Ober, Min SP to Waivers"
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Jared Shuster",
    "posTag": "ChW, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "9",
    "team": "God Doumit",
    "player": "Justin Turner",
    "posTag": "FA, 3B",
    "bid": "$5",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Goldman Sachs",
    "player": "Justin Turner",
    "posTag": "FA, 3B",
    "bid": "$5",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Justin Turner",
    "posTag": "FA, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "Justin Turner",
    "posTag": "FA, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "10",
    "team": "Goldman Sachs",
    "player": "Craig Kimbrel",
    "posTag": "Bal, RP",
    "bid": "$5",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Craig Kimbrel",
    "posTag": "Bal, RP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Craig Kimbrel",
    "posTag": "Bal, RP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Craig Kimbrel",
    "posTag": "Bal, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Craig Kimbrel",
    "posTag": "Bal, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Craig Kimbrel",
    "posTag": "Bal, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "Craig Kimbrel",
    "posTag": "Bal, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Brad Boxberger",
    "posTag": "FA, RP",
    "bid": "$5",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "11",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Brad Boxberger",
    "posTag": "FA, RP",
    "bid": "$5",
    "result": "✓ Added",
    "drop": "JOSH dropped Spencer Steer, Cin 3B to Waivers"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Brad Boxberger",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "12",
    "team": "Sippin on Gin Andrus",
    "player": "Darick Hall",
    "posTag": "Phi, DH",
    "bid": "$4",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "13",
    "team": "Dickinson Baseball Club",
    "player": "Alex Cobb",
    "posTag": "SF, SP",
    "bid": "$4",
    "result": "✓ Added"
   },
   "---",
   {
    "pos": "14",
    "team": "Dickinson Baseball Club",
    "player": "Nathan Eovaldi",
    "posTag": "Tex, SP",
    "bid": "$4",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Nathan Eovaldi",
    "posTag": "Tex, SP",
    "bid": "$2",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "15",
    "team": "God Doumit",
    "player": "Scott McGough",
    "posTag": "Ari, RP",
    "bid": "$3",
    "result": "✓ Added",
    "drop": "MILL dropped A.J. Puk, Mia RP to Waivers"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Scott McGough",
    "posTag": "Ari, RP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Scott McGough",
    "posTag": "Ari, RP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "16",
    "team": "Goldman Sachs",
    "player": "Brandon Drury",
    "posTag": "LAA, 3B",
    "bid": "$3",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Adam Ottavino",
    "posTag": "FA, RP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Cory Lidle&#39;s Aviators",
    "player": "Adam Ottavino",
    "posTag": "FA, RP",
    "bid": "$3",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Dylan Dodd",
    "posTag": "Atl, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Brayan Bello",
    "posTag": "Bos, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Garrett Whitlock",
    "posTag": "Bos, RP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Garrett Whitlock",
    "posTag": "Bos, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Lance McCullers Jr.",
    "posTag": "Hou, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "17",
    "team": "Sippin on Gin Andrus",
    "player": "Lance McCullers Jr.",
    "posTag": "Hou, SP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "Lance McCullers Jr.",
    "posTag": "Hou, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Steven Matz",
    "posTag": "StL, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Jhony Brito",
    "posTag": "SD, SP",
    "bid": "$1",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "18",
    "team": "Goldman Sachs",
    "player": "Ha-Seong Kim",
    "posTag": "SD, SS",
    "bid": "$1",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Ha-Seong Kim",
    "posTag": "SD, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Ha-Seong Kim",
    "posTag": "SD, SS",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "19",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "Liam Hendriks",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Sippin on Gin Andrus",
    "player": "Liam Hendriks",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "20",
    "team": "Probation Period",
    "player": "Oscar Gonzalez",
    "posTag": "NYY, RF",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "Oscar Gonzalez",
    "posTag": "NYY, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "21",
    "team": "Reign of Terror",
    "player": "Isaac Paredes",
    "posTag": "TB, 3B",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Blake Sabol",
    "posTag": "SF, C",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Yasmani Grandal",
    "posTag": "FA, C",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "The Eighters",
    "player": "Mark Canha",
    "posTag": "Det, LF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "22",
    "team": "Sippin on Gin Andrus",
    "player": "Daniel Hudson",
    "posTag": "FA, RP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "God Doumit",
    "player": "Max Kepler",
    "posTag": "Min, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "God Doumit",
    "player": "Jurickson Profar",
    "posTag": "SD, LF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "Jurickson Profar",
    "posTag": "SD, LF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "23",
    "team": "Reign of Terror",
    "player": "Jurickson Profar",
    "posTag": "SD, LF",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "God Doumit",
    "player": "Nolan Gorman",
    "posTag": "StL, 2B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Probation Period",
    "player": "Nolan Gorman",
    "posTag": "StL, 2B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "God Doumit",
    "player": "Michael Brantley",
    "posTag": "Hou, LF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Will Smith",
    "posTag": "KC, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Will Smith",
    "posTag": "KC, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "David Peterson",
    "posTag": "NYM, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Michael Kopech",
    "posTag": "ChW, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "24",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "Michael Kopech",
    "posTag": "ChW, SP",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Michael Kopech",
    "posTag": "ChW, SP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Jose Alvarado",
    "posTag": "Phi, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Dickinson Baseball Club",
    "player": "Rafael Montero",
    "posTag": "Hou, RP",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "James Outman",
    "posTag": "LAD, LF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Yusei Kikuchi I Say Vuh Vuhgina",
    "player": "Joey Meneses",
    "posTag": "Wsh, 1B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Joey Meneses",
    "posTag": "Wsh, 1B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   "---",
   {
    "pos": "25",
    "team": "Reign of Terror",
    "player": "Mike Yastrzemski",
    "posTag": "SF, RF",
    "bid": "$0",
    "result": "✓ Added"
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Luis Urias",
    "posTag": "Sea, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Elehuris Montero",
    "posTag": "Col, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Nick Gordon",
    "posTag": "Min, LF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Jeimer Candelario",
    "posTag": "Cin, 3B",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   },
   {
    "pos": "",
    "team": "Reign of Terror",
    "player": "Josh Lowe",
    "posTag": "TB, RF",
    "bid": "$0",
    "result": "Unsuccessful",
    "won": false
   }
  ]
 }
];

// Owner bios, franchise lineage, past owners. Keep bio text verbatim (including misspellings).

const OWNER_DATA = [
  { name:"Bob O'Brien", founding:true, initials:"BO", champs:[2011], teamNow:"The Eighters",
    bio:"6x first loser! League historian and custodian of the keeper doc. I will always push the chips to the middle because you never know when you might get hit by a bus. Promised a league site in 2014, finally delivering in 2026. Let that be a lesson: the arc of the fantasy universe is long but it bends toward website.",
    lineage:["Rick Pitino 3 Grand (2009)","USS Friendshipmen (2010)","Rauch King (2011)","The People's Republic (2012)","The Chupacabra (2013)","The Eighters (2014–2015)","User Error (2016)","The Eighters (2017–present)"] },
  { name:"Jeremy Klein", founding:true, initials:"JK", champs:[2009,2015,2026], teamNow:"Dickinson Baseball Club",
    bio:"The founder and longtime commish of Half-n-Half, Jere is the co-host of the Half-n-Half Fantasy Baseball Podcast™ and the solo moderator of all rules talk. In fact, Jere loves rules talk so much he became an attorney so he could partake in rules talk as a career. Perhaps some recency bias but he proposed the Half-n-Half Guillotine™ which was the best idea to come out of the league in years, sadly it was defeated by the laissez fair caucus.",
    lineage:["Two Car Accident (2009)","Did you see my new shirt? (2010)","Concrete 1 My Face 0 (2011)","Thrusting Panthers (2012)","Tire Rotation (2013)","Closers-Greinke = Playoffs? (2014)","Dickinson Baseball Club (2015–present)"] },
  { name:"Brad Ansec", initials:"BA", champs:[2017,2018,2020,2024], teamNow:"Sippin on Gin Andrus",
    bio:"AKA Steve the Intern, Brad is notorious for his trade proposals where he will explain at length why you should do the trade, and well, he's still considering whether or not he'd even do it. Honestly he's not even really sure. This is all before mentioning that he has a highly condensed schedule of errands that he'd like to run including getting a front end alingmnet, getting his tires rotated, and returning items from Christmas!",
    lineage:["Pretty Boi Swag (2010)","Da Champ Is Here (2011–2012)","2Divisions= 2thumbsdown (2013)","Touched By An Angel Pagan (2014)","Sippin on Gin Andrus (2015–present)"] },
  { name:"Tim Vanderwist", initials:"TV", champs:[], teamNow:"Mr. Balloon Hands",
    bio:"Non-competitive in his first ten years of ownership until he acquired Ohtani at which point he's proven to be a contender! Unfortunately he typically runs into the buzzsaw that is \"boat season\" around July/August, those beers will not drink themselves. Sole member of the HNH \"Quality Starts\" caucus. At the HNH Round 18 destination draft, while betting on Hawaii volleyball at 3am he astutely noted that \"you can't just walk into Hawaii\" — which is true.",
    lineage:["Mr. Balloon Hands / Mr. Ballon Hands (2010–present)"] },
  { name:"Michael Jacko", founding:true, initials:"MJ", champs:[2013,2014,2019,2021], teamNow:"Westside Gunnar",
    bio:"If you send Mike a text message with a dumb trade proposal or scathing commentary on another team, it's going to end up in the league group chat. Mike holds a sterling record of Half-n-Half success achieved largely before he fathered two children—a re-examination of his priorities ought to be in order.",
    lineage:["You've Got the Jungle Fever (2009)","Sid the Sloth (2010)","Da Champ Is Queer (2011–2012)","8 Ball of Phil Coke (2013)","All I Know Is Cueto (2014)","Stanton Like My Daddy (2015–2022)","Westside Gunnar (2024–present)"] },
  { name:"Josh Schechter", founding:true, initials:"JS", champs:[2016], teamNow:"Cory Lidle's Aviators",
    bio:"A charter member of Half-n-Half, Josh's teams have historically been feast or famine. Lately there's been a lot of famine which many are ascribing to the ownership policy of \"consider selling in April if weeks 1 and 2 go poorly.\" Half-n-Half does appreciate the geographic diversity of a Chicago-based owner, if only for the time zone quirks it introduces.",
    lineage:["Cory Lidle's Aviators (2008–present)"] },
  { name:"Will Schechter", initials:"WS", champs:[], teamNow:"My Neck My Back My Micky Moniak",
    bio:"Newest member of Half-n-Half, Will has brought a glimmer of hope for the rotating door that was the 10th franchise. His competency is almost shocking given his pedigree as \"Josh's Brother.\" If he leads the 10th franchise to a playoff berth, it will be the first in franchise history during the 4-team playoff era of 2009-present.",
    lineage:["D.J. Byers franchise (inherited ~2023)","KZ & WC era: Probation Period (2022–2023)","Hooked on Graterol (2024)","My Neck My Back My Micky Moniak (2025–present)"] },
  { name:"Matt Lojewski", initials:"ML", champs:[2023], teamNow:"Reign of Terror",
    bio:"The most prolific scout of young talent since Epstein, Matt is the obligatory \"prospects guy\" of HNH. Much like the bene gesserit, his plans are measured in centuries, which is about how often he will win a ring. One of the times I was happiest for another owner however was when Matt & Marzooq rostered Jason Heyward for a full season while he was in the minors, and then he went yard in his first big league AB.",
    lineage:["Red Magic (2009–2011, co-owned with Marzooq)","Goldman Sachs (2012–2017, co-owned with Marzooq)","3 Comma Assets Under Mgmt (2018–2020)","The Golden Gods (2021–2022)","Reign of Terror (2023–present)"] },
  { name:"Marzooq Momen", founding:true, initials:"MM", champs:[], teamNow:"Goldman Sachs",
    bio:"Second chair of the HNH legal bench, Zooq is the only charter member of the league to have never secured a ring. Beloved by all for regularly hosting winter meetings and/or draft day. Reliably avails himself for all league functions and generally is a steady presence for the league, even if it's usually in the basement. Very good.",
    lineage:["Red Magic (2009–2011, co-owned with Matt)","Goldman Sachs (2012–2017, co-owned with Matt)","Goldman Sachs (2018–present)"] },
  { name:"Steve Miller", founding:true, initials:"SM", champs:[2022,2025], teamNow:"Once Daily Guardians",
    bio:"What is there to say about Steve that hasn't already been said by Bob? A prolific streamer of hitters and pitchers, when the transaction counter was still around Steve would regularly surpass his owner-peers by three digit sums. Will call you out for using big words in conversation (he doesn't understand them). Recalcitrant to change, thus leading the league's Laissez Faire caucus.",
    lineage:["April in the D (2009)","Frederick Keys (2010)","Steve The Intern (2013)","Vogt for Pedro (2014)","Alpha Slappa Bagga (2015–2021)","Costovertebral Dysfunction (2022)","God Doumit (2023)","Bour on the Floor! (2024)","Salary Ballasteros (2025)","Once Daily Guardians (2026)"] },
];

const MEMORIAM_DATA = [
  { name:"Kellin Zalernaitis & Wes Crum (KZ & WC)", initials:"🤝", years:"2022–2023", champs:[],
    teamNames:["Probation Period"],
    transferredTo:"Will Schechter",
    eulogy:"[Write-up coming]",
    stats:{seasons:2, champs:0} },
  { name:"D.J. Byers", initials:"☠️", years:"2015–2021", champs:[],
    teamNames:["Josh Hamilton's Coke Dealer","Extra Large or Trumbo Sized","Right in The Bumgarner","Return of the Trumbo Size","Mike Bolsinger","The Astros are Cheaters","Bourbon Legends"],
    transferredTo:"KZ & WC → Will Schechter",
    eulogy:"[Write-up coming]",
    stats:{seasons:7, champs:0} },
  { name:"Zak Hembree", initials:"🪦", years:"2006–2017", founding:true, champs:[2010,2012],
    teamNames:["Mike Vick and Zak Hembree Inc","Master Batters","Mutt Cutts","Junkyard Gang's Third Reich","Triple Stamp A Double Stamp","Team Pup And Suds","Dirty Mike and The Boys","Clay Buchholz Doesn't Shower","Sexy and Cano It","Panik! At The Disco"],
    transferredTo:"Matt Lojewski",
    eulogy:"[Write-up coming]",
    stats:{seasons:10, champs:2} },
  { name:"Brett Baskin", initials:"🪦", years:"2006–2014", founding:true, champs:[],
    teamNames:["Theres A Tiger In The Bathroom","The Man The Myth The Legend","Otis Amey","Fake ID All Stars","The Clown Questioners Bro"],
    transferredTo:"Unknown",
    eulogy:"[Write-up coming]",
    stats:{seasons:6, champs:0} },
  { name:"Dan Moentmann", initials:"🪦", years:"~2009", champs:[],
    teamNames:["Is Pimping Easy?"],
    transferredTo:"Unknown",
    eulogy:"[Write-up coming]",
    stats:{seasons:1, champs:0} },
  { name:"Eric Kuznik", initials:"☠️", years:"~2008", champs:[2008],
    teamNames:["The Show"],
    transferredTo:"Unknown",
    eulogy:"[Write-up coming]",
    stats:{seasons:1, champs:1} },
];

const VAULT_OWNERS = ["Michael Jacko","Jeremy Klein","Josh Schechter","Marzooq Momen","Bob O'Brien","Steve Miller","Tim Vanderwist","Brad Ansec","Will Schechter","Matt Lojewski"];

const ALL_FRANCHISE_OWNERS = ["Michael Jacko","Jeremy Klein","Josh Schechter","Marzooq Momen","Bob O'Brien","Steve Miller","Tim Vanderwist","Brad Ansec","Will Schechter","Matt Lojewski"];

// Owner headshots (files in /images)
const OWNER_IMAGES = {
  "Bob O'Brien": "images/bob-o-brien.jpg",
  "Brad Ansec": "images/brad-ansec.jpg",
  "Jeremy Klein": "images/jeremy-klein.jpg",
  "Josh Schechter": "images/josh-schechter.jpg",
  "Marzooq Momen": "images/marzooq-momen.jpg",
  "Matt Lojewski": "images/matt-lojewski.jpg",
  "Michael Jacko": "images/michael-jacko.jpg",
  "Steve Miller": "images/steve-miller.jpg",
  "Will Schechter": "images/will-schechter.jpg"
};

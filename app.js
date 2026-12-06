function displayOwnerName(owner) {
  if (owner === 'Marzooq & Matt') return 'Goldman 1.0';
  if (owner === 'KZ & WC') return 'KZ&WC';
  if (!owner) return owner;
  const parts = owner.split(' ');
  return parts.length > 1 ? parts[0][0] + '. ' + parts[parts.length - 1] : owner;
}


// Full league history
/* HISTORY → moved to data/ */

// Owner data with full franchise lineage + all historical team names
/* OWNER_DATA → moved to data/ */

// In Memoriam
/* MEMORIAM_DATA → moved to data/ */

// Champions lookup
/* CHAMPS_BY_YEAR → moved to data/ */

function buildHistory() {
  const c = document.getElementById('historyList');

  // Era divider helper
  function eraDivider(text, sub) {
    return `<div style="display:flex;align-items:center;gap:1rem;margin:1.5rem 0 1rem">
      <div style="flex:1;height:1px;background:var(--border)"></div>
      <div style="text-align:center">
        <div style="font-size:0.65rem;text-transform:uppercase;letter-spacing:0.15em;color:var(--gold);font-weight:600">${text}</div>
        ${sub ? `<div style="font-size:0.6rem;color:var(--grey);margin-top:0.2rem;letter-spacing:0.05em">${sub}</div>` : ''}
      </div>
      <div style="flex:1;height:1px;background:var(--border)"></div>
    </div>`;
  }

  // All years newest first
  const allYears = [2026,2025,2024,2023,2022,2021,2020,2019,2018,2017,2016,2015,2014,2013,2012,2011,2010,2009,2008,2007];

  allYears.forEach((yr, i) => {
    const d = HISTORY[yr];
    if (!d) return;

    // Era dividers — insert BEFORE the older year
    if (yr === 2020) c.innerHTML += eraDivider('20-Week → 18-Week Regular Season', 'Schedule shortened starting 2021 season');
    if (yr === 2017) c.innerHTML += eraDivider('AVG → OBP', 'Scoring format change after 2017 season');
    if (yr === 2013) c.innerHTML += eraDivider('Snake Draft → Auction', 'Format change after 2013 season');
    if (yr === 2008) c.innerHTML += eraDivider('6 Playoff Teams → 4 Playoff Teams', 'Playoff field reduced after 2008 season');

    const champ = d.champ || (d.standings[0] && d.standings[0][2]) || 'Unknown';
    const champTeam = d.standings[0][1];
    const open = i === 0;

    // Notes on the year card
    const notes = [];
    if (d.roto) notes.push('<span style="font-size:0.68rem;background:rgba(201,168,76,0.12);color:var(--gold);border:1px solid rgba(201,168,76,0.25);padding:0.12rem 0.45rem;border-radius:4px;font-weight:600">Roto format · COVID-19</span>');
    const noteHtml = notes.length ? `<div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.3rem">${notes.join('')}</div>` : '';

    // Playoff cutoff: 6 teams in 2008 (playoffs6 flag), 4 teams from 2009 on (per ESPN brackets)
    const playoffCutoff = d.playoffs6 ? 6 : 4;

    const rows = d.standings.map(([rank, team, owner, record]) => {
      const isChamp = rank === 1;
      const isPlayoff = rank <= playoffCutoff;
      const isPlayoffBubble = rank === playoffCutoff; // last playoff spot

      let rowStyle = '';
      if (isChamp) rowStyle = 'background:rgba(201,168,76,0.06)';
      else if (isPlayoff) rowStyle = 'background:rgba(74,222,128,0.03)';

      const rankColor = isChamp ? 'color:var(--gold);font-weight:700' : isPlayoff ? 'color:#4ade80' : 'color:var(--grey)';
      const teamStyle = isChamp ? 'font-weight:600;color:var(--white)' : isPlayoff ? 'color:rgba(245,240,232,0.85)' : 'color:rgba(245,240,232,0.5)';
      const ownerDisplay = owner === '???' ? `<span style="color:rgba(138,148,166,0.4);font-size:0.78rem">Unknown</span>` : `<span style="color:var(--grey);font-size:0.8rem">${owner}</span>`;

      const playoffMarker = isChamp ? ' 🏆' : (isPlayoff && !isChamp) ? ' <span style="font-size:0.65rem;color:#4ade80;opacity:0.7">●</span>' : '';

      // Divider row after last playoff spot
      const dividerRow = isPlayoffBubble ? `<tr><td colspan="4" style="padding:0;height:1px;background:rgba(74,222,128,0.15)"></td></tr>` : '';

      return `<tr style="${rowStyle}">
        <td class="rank" style="${rankColor}">${rank}</td>
        <td style="${teamStyle}">${team}${playoffMarker}</td>
        <td>${ownerDisplay}</td>
        <td style="font-family:'DM Mono',monospace;font-size:0.78rem;color:var(--grey)">${record}</td>
      </tr>${dividerRow}`;
    }).join('');

    c.innerHTML += `<div class="year-card">
      <div class="year-header${open ? ' open' : ''}" onclick="toggleCollapse(this)">
        <div class="year-left"><span class="year-num">${yr}</span>
          <div>
            <div class="champion-name">🏆 ${champ}</div>
            <div class="champion-team">${champTeam}</div>
            ${noteHtml}
          </div>
        </div>
        <div class="year-meta"><span class="chevron${open ? ' open' : ''}">▼</span></div>
      </div>
      <div class="year-body${open ? ' open' : ''}">
        <table class="standings-table">
          <thead><tr><th>#</th><th>Team</th><th>Owner</th><th>Record</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div></div>`;
  });
}
buildHistory();

function loadMoreYears(){ /* all years now loaded on init */ }

function loadMoreYears(){
  const c=document.getElementById('historyList');
  const btn=document.querySelector('.load-more-btn');
  if(btn)btn.style.display='none';
  [2014,2013,2012,2011,2010,2009,2008,2007].forEach(yr=>{
    const d=HISTORY[yr];
    if(!d)return;
    const champ=d.champ==='???'?'Champion TBD':d.champ;
    const champTeam=d.standings[0][1];
    const rows=d.standings.map(([rank,team,owner,record])=>{
      const ownerDisplay=owner==='???'?`<span style="color:rgba(138,148,166,0.4);font-size:0.78rem">TBD</span>`:
        `<span style="color:var(--grey);font-size:0.8rem">${owner}</span>`;
      const rankStyle=rank===1?'color:var(--gold);font-weight:700':rank<=4?'color:#4ade80':'color:var(--grey)';
      return `<tr><td class="rank" style="${rankStyle}">${rank}</td><td>${team}${rank===1?' 🏆':''}</td><td>${ownerDisplay}</td>
        <td style="font-size:0.8rem;color:var(--grey)">${record}</td></tr>`;
    }).join('');
    c.innerHTML+=`<div class="year-card">
      <div class="year-header" onclick="toggleCollapse(this)">
        <div class="year-left"><span class="year-num">${yr}</span>
          <div><div class="champion-name">🏆 ${champ}</div><div class="champion-team">${champTeam}</div></div>
        </div>
        <div class="year-meta"><span class="chevron">▼</span></div>
      </div>
      <div class="year-body">
        <table class="standings-table">
          <thead><tr><th>#</th><th>Team</th><th>Owner</th><th>Record</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div></div>`;
  });
}

/* OWNER_IMAGES → moved to data/ */

function buildOwners() {
  const c = document.getElementById('ownersList');

  OWNER_DATA.forEach(o => {
    const champCount = o.champs.length;
    const champBadge = champCount > 0
      ? `<span class="badge badge-champ">🏆 ${champCount}× Champ</span>`
      : '<span class="badge" style="background:rgba(138,148,166,0.1);color:var(--grey);border:1px solid rgba(138,148,166,0.2)">No rings yet</span>';
    const foundingBadge = o.founding
      ? '<span class="badge" style="background:rgba(201,168,76,0.08);color:var(--gold);border:1px solid rgba(201,168,76,0.25);font-size:0.6rem">⭐ Founding Owner</span>'
      : '';
    const champPills = o.champs.map(y => `<span class="year-pill champ">🏆 ${y}</span>`).join('');

    // Compute stats from HISTORY
    let playoffCount = 0;
    let bestPct = null, bestPctYear = null, bestRecord = '';
    let worstPct = null, worstPctYear = null, worstRecord = '';
    let totalSeasons = 0;

    Object.entries(HISTORY).forEach(([yr, data]) => {
      data.standings.forEach(([rank, team, owner, record]) => {
        if (owner !== o.name) return;
        const playoffCutoff = data.playoffs6 ? 6 : 4;
        if (rank <= playoffCutoff) playoffCount++;
        totalSeasons++;
        // Parse W-L-T
        const parts = record.split('-').map(Number);
        if (parts.length >= 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
          const w = parts[0], l = parts[1], t = parts[2] || 0;
          const total = w + l + t;
          if (total > 0) {
            const pct = (w + t * 0.5) / total;
            if (bestPct === null || pct > bestPct) {
              bestPct = pct; bestPctYear = yr; bestRecord = record;
            }
            if (worstPct === null || pct < worstPct) {
              worstPct = pct; worstPctYear = yr; worstRecord = record;
            }
          }
        }
      });
    });

    const fmtPct = pct => pct !== null ? '.' + Math.round(pct * 1000).toString().padStart(3, '0') : '—';
    const bestBox = bestPct !== null
      ? `<div style="background:var(--navy3);border-radius:8px;padding:0.75rem 0.9rem;border:1px solid var(--border)">
           <div style="font-size:0.6rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--grey);margin-bottom:0.35rem;font-weight:600">Best Regular Season Win %</div>
           <div style="font-family:'Playfair Display',serif;font-size:1.4rem;font-weight:900;color:#4ade80">${fmtPct(bestPct)}</div>
           <div style="font-size:0.7rem;color:var(--grey);margin-top:0.15rem">${bestRecord} &middot; ${bestPctYear}</div>
         </div>`
      : '';
    const worstBox = worstPct !== null
      ? `<div style="background:var(--navy3);border-radius:8px;padding:0.75rem 0.9rem;border:1px solid var(--border)">
           <div style="font-size:0.6rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--grey);margin-bottom:0.35rem;font-weight:600">Worst Regular Season Win %</div>
           <div style="font-family:'Playfair Display',serif;font-size:1.4rem;font-weight:900;color:#f87171">${fmtPct(worstPct)}</div>
           <div style="font-size:0.7rem;color:var(--grey);margin-top:0.15rem">${worstRecord} &middot; ${worstPctYear}</div>
         </div>`
      : '';

    c.innerHTML += `<div class="owner-card">
      <div class="owner-header" onclick="toggleOwner(this)">
        <div class="owner-avatar" style="overflow:hidden;flex-shrink:0">${
      OWNER_IMAGES[o.name]
        ? `<img src="${OWNER_IMAGES[o.name]}" style="width:100%;height:100%;object-fit:cover;object-position:center top;display:block">`
        : o.initials
    }</div>
        <div class="owner-info"><div class="owner-name">${o.name}</div>
        <div class="owner-since">${o.teamNow}</div></div>
        <div class="owner-badges">${foundingBadge}${champBadge}</div>
        <span class="chevron" style="margin-left:1rem">▼</span>
      </div>
      <div class="owner-body">
        <div>
          ${o.bio ? `<p style="font-size:0.88rem;line-height:1.8;color:rgba(245,240,232,0.78);font-style:italic;border-left:3px solid var(--gold);padding-left:0.9rem;margin-bottom:1.25rem">${o.bio}</p>` : ''}
          <div>
            <h4 style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--grey);margin-bottom:0.65rem;font-weight:600">Championships</h4>
            <div class="banner-rafters">
              ${o.champs.length ? o.champs.map(y => `
                <div class="champ-banner">
                  <div class="banner-body">
                    <div class="banner-year">${y}</div>
                    <div class="banner-label">CHAMPS</div>
                  </div>
                </div>`).join('') : '<span style="font-size:0.8rem;color:var(--grey);font-style:italic">No rings yet</span>'}
            </div>
          </div>
        </div>
        <div>
          <div class="owner-stat-grid">
            <div class="owner-stat-box"><span class="val">${champCount || '—'}</span><span class="lbl">Championships</span></div>
            <div class="owner-stat-box"><span class="val">${playoffCount || '—'}</span><span class="lbl">Playoff Apps</span></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.5rem;margin-top:0.6rem">
            ${bestBox}
            ${worstBox}
          </div>
        </div>
      </div></div>`;
  });
}
buildOwners();

function buildMemoriam() {
  const c = document.getElementById('memoriamList');
  MEMORIAM_DATA.forEach((m, i) => {
    const foundingBadge = m.founding
      ? '<span class="memoriam-badge" style="background:rgba(201,168,76,0.1);color:var(--gold);border:1px solid rgba(201,168,76,0.3)">⭐ Founding Owner</span>'
      : '';
    const champBadge = m.champs.length
      ? `<span class="memoriam-badge">🏆 ${m.champs.length}× Champ</span>`
      : '<span class="memoriam-badge">0 Championships</span>';

    c.innerHTML += `
      <div class="memoriam-card">
        <div class="memoriam-header" style="cursor:default">
          <div class="memoriam-avatar">${m.initials}</div>
          <div style="flex:1">
            <div class="memoriam-name">${m.name}</div>
            <div class="memoriam-years">Active ${m.years}</div>
          </div>
          <div style="display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap">
            ${foundingBadge}
            ${champBadge}
          </div>
        </div>
      </div>`;
  });
}
buildMemoriam();

function filterKeepers(owner, btn) {
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#keepersTbody tr').forEach(r=>{
    r.style.display=(owner==='all'||r.dataset.owner===owner)?'':'none';
  });
}
function filterFinal(btn) {
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#keepersTbody tr').forEach(r=>{
    r.style.display=r.dataset.final==='yes'?'':'none';
  });
}

// loadMoreYears defined above in buildHistory section

function toggleCollapse(h){const b=h.nextElementSibling,v=h.querySelector('.chevron'),o=b.classList.contains('open');b.classList.toggle('open',!o);h.classList.toggle('open',!o);v.classList.toggle('open',!o);}
function toggleOwner(h){const b=h.nextElementSibling,v=h.querySelector('.chevron'),o=b.classList.contains('open');b.classList.toggle('open',!o);v.classList.toggle('open',!o);}
function toggleMem(h){const b=h.nextElementSibling,v=h.querySelector('.chevron'),o=b.classList.contains('open');b.classList.toggle('open',!o);v.classList.toggle('open',!o);}

// SALARY CALC - UNIFIED
function calcPlayerSalary() {
  const purpose = document.getElementById('p-purpose').value;
  const q1 = document.getElementById('p-q1');
  const q2 = document.getElementById('p-q2');
  const qFaab = document.getElementById('p-q-faab');
  const qWhen = document.getElementById('p-q-when');
  const qSal = document.getElementById('p-q-sal');
  const res = document.getElementById('player-sal-result');

  [q1, q2, qFaab, qWhen, qSal].forEach(el => el.style.display = 'none');
  res.style.display = 'none';

  if (!purpose) return;

  q1.style.display = 'block';
  const drafted = document.getElementById('p-drafted').value;
  if (!drafted) return;

  if (purpose === 'trade') {
    if (drafted === 'no') {
      res.style.display = 'block';
      res.innerHTML = '<span class="sal-val sal-trade">$1</span> — not drafted at auction, trade salary = $1';
      return;
    }
    // Show salary input right after drafted=yes
    qSal.style.display = 'block';
    const s = parseInt(document.getElementById('p-sal').value);
    if (!s) return;

    q2.style.display = 'block';
    const held = document.getElementById('p-held').value;
    if (!held) return;
    if (held === 'yes') {
      res.style.display = 'block';
      res.innerHTML = `<span class="sal-val sal-trade">$${s}</span> — held since auction, trade salary = auction salary`;
      return;
    }
    qFaab.style.display = 'block';
    const faab = document.getElementById('p-faab').value;
    if (!faab) return;
    if (faab === 'yes') {
      res.style.display = 'block';
      res.innerHTML = '<span class="sal-val sal-trade">$1</span> — spent &gt;2 FAAB periods on waivers, trade salary = $1';
    } else {
      res.style.display = 'block';
      res.innerHTML = `<span class="sal-val sal-trade">$${s}</span> — re-added within 2 FAAB periods, retains auction salary`;
    }

  } else { // keeper
    if (drafted === 'no') {
      qWhen.style.display = 'block';
      const when = document.getElementById('p-when').value;
      if (!when) return;
      res.style.display = 'block';
      res.innerHTML = when === 'before'
        ? '<span class="sal-val sal-keep">$7</span> — not drafted, added before deadline, keeper base = $7'
        : '<span class="sal-val sal-keep">$10</span> — not drafted, added after deadline, keeper base = $10';
      return;
    }
    // Show salary input right after drafted=yes
    qSal.style.display = 'block';
    const s = parseInt(document.getElementById('p-sal').value);
    if (!s) return;

    q2.style.display = 'block';
    const held = document.getElementById('p-held').value;
    if (!held) return;
    if (held === 'yes') {
      res.style.display = 'block';
      res.innerHTML = `<span class="sal-val sal-keep">$${s}</span> — held since auction, keeper base = auction salary`;
      return;
    }
    qFaab.style.display = 'block';
    const faab = document.getElementById('p-faab').value;
    if (!faab) return;
    if (faab === 'yes') {
      qWhen.style.display = 'block';
      const when = document.getElementById('p-when').value;
      if (!when) return;
      res.style.display = 'block';
      res.innerHTML = when === 'before'
        ? '<span class="sal-val sal-keep">$7</span> — &gt;2 FAAB periods on waivers, added before deadline, keeper base = $7'
        : '<span class="sal-val sal-keep">$10</span> — &gt;2 FAAB periods on waivers, added after deadline, keeper base = $10';
    } else {
      res.style.display = 'block';
      res.innerHTML = `<span class="sal-val sal-keep">$${s}</span> — re-added within 2 FAAB periods, retains auction salary`;
    }
  }
}

function resetPlayerSalary() {
  ['p-purpose','p-drafted','p-held','p-faab','p-when'].forEach(id => document.getElementById(id).value = '');
  const salEl = document.getElementById('p-sal');
  if (salEl) salEl.value = '';
  ['p-q1','p-q2','p-q-faab','p-q-when','p-q-sal'].forEach(id => document.getElementById(id).style.display = 'none');
  document.getElementById('player-sal-result').style.display = 'none';
}


function updateSalarySummary() {
  const {total:sA} = getTradeRows('rows-a');
  const {total:sB} = getTradeRows('rows-b');
  const diff = Math.abs(sA - sB);
  document.getElementById('sumA').textContent = `$${sA}`;
  document.getElementById('sumB').textContent = `$${sB}`;
  const netEl = document.getElementById('sumNet');
  netEl.textContent = `$${diff}`;
  netEl.classList.toggle('over', diff > 15);
}

function addPlayerRow(containerId) {
  const container = document.getElementById(containerId);
  const row = document.createElement('div');
  row.className = 'player-row';
  row.innerHTML = `
    <div style="display:flex;align-items:center;gap:0.5rem">
      <input class="trade-input player-row-name" placeholder="Player name" oninput="resetResult();updateSalarySummary()" style="flex:1;min-width:0">
      <input type="number" class="trade-input player-row-sal" min="0" placeholder="$" oninput="resetResult();updateSalarySummary()" style="width:68px;flex-shrink:0">
      <button class="tm-remove-btn" onclick="this.closest('.player-row').remove();resetResult();updateSalarySummary()" title="Remove">✕</button>
    </div>`;
  container.appendChild(row);
  row.querySelector('.player-row-name').focus();
}

function getTradeRows(containerId) {
  const rows = document.querySelectorAll(`#${containerId} .player-row`);
  let total = 0, count = 0;
  rows.forEach(r => {
    const name = r.querySelector('.player-row-name').value.trim();
    const sal = parseFloat(r.querySelector('.player-row-sal').value) || 0;
    total += sal;
    if (name) count++;
  });
  return { count, total };
}

function resetResult(){const r=document.getElementById('tradeResult');r.style.display='none';r.className='trade-result';}

function evaluateTrade(){
  const {count:cA, total:sA} = getTradeRows('rows-a');
  const {count:cB, total:sB} = getTradeRows('rows-b');
  const r=document.getElementById('tradeResult');
  const issues=[],checks=[];

  if(cA===0||cB===0)issues.push('Both sides must include at least one player.');
  else if(cA + cB > 10) issues.push(`Total of ${cA + cB} players exceeds the 10-player limit between two teams in a rolling 3-week window.`);
  else checks.push({ok:true,msg:`${cA} player(s) from Your Team, ${cB} player(s) from Their Team (${cA+cB} total)`});

  if(sA > 0 || sB > 0) {
    const diff = Math.abs(sA - sB);
    const netReceiver = sA > sB ? 'Their Team' : 'Your Team';
    checks.push({ok:true,msg:`Salary: Your Team $${sA} ↔ Their Team $${sB} (net difference: $${diff})`});
    if(diff > 15) issues.push(`Net salary difference is $${diff} — exceeds the $15 in-season rolling-3-week limit. This trade is only legal in the offseason.`);
    else if(diff > 0) checks.push({ok:true,msg:`$${diff} net salary to ${netReceiver} — within $15 in-season cap`});
    else checks.push({ok:true,msg:'Even salary swap — no net acquisition'});
  }

  checks.push({ok:true,msg:'All trades require Commissioner review + one roster-lock before going live'});

  r.style.display='block';
  const rulesHtml=[
    ...issues.map(i=>`<div class="rule-item"><span class="rule-check">❌</span><span class="rule-text">${i}</span></div>`),
    ...checks.map(c=>`<div class="rule-item"><span class="rule-check">✅</span><span class="rule-text">${c.msg}</span></div>`)
  ].join('');

  if(issues.length > 0){
    r.className='trade-result rejected';
    r.innerHTML=`<div class="result-icon">❌</div><div class="result-title">Trade Not Permitted</div><div class="result-reason">This trade violates one or more Half-n-Half rules.</div><div class="rules-list">${rulesHtml}</div>`;
  } else {
    r.className='trade-result approved';
    r.innerHTML=`<div class="result-icon">✅</div><div class="result-title">Trade Approved</div><div class="result-reason">Passes all automated rule checks. Submit to the Commissioner — goes live after one roster-lock review period.</div><div class="rules-list">${rulesHtml}</div>`;
  }
  r.scrollIntoView({behavior:'smooth',block:'nearest'});
}


// ============================================================
// THE VAULT — CONTRACT DATA
// ============================================================
// Contract entry format:
// { owner, player, startYear, endYear, startSalary, contractLength, contractType, tradeFrom, tradeTo, tradeYear, renewed }
// contractType: 'new' | 'trade' | 'renewal'
// All years are the year the salary was PAID (i.e. season year)

/* CONTRACT_DATA → moved to data/ */

/* VAULT_OWNERS → moved to data/ */
/* ALL_FRANCHISE_OWNERS → moved to data/ */
// Contract-era champions, derived from CHAMPS_BY_YEAR so there is only one list to update
const CHAMP_YEARS_MAP = Object.fromEntries(Object.entries(CHAMPS_BY_YEAR).filter(([y]) => +y >= 2015));

// Escalation rates by contract length
const ESCALATION = {1:10, 2:8, 3:5, 4:4, 5:3};

function getSalaryForYear(contract, year, asOwner) {
  if (!contract.startYear || contract.startSalary === undefined) return null;
  if (year < contract.startYear || year > contract.endYear) return null;
  if (asOwner) {
    // Walk tradeChain to find who owns it this year
    const effectiveOwner = getEffectiveOwner(contract, year);
    if (effectiveOwner !== asOwner) return null;
  } else {
    // No asOwner: only return salary for years before first trade
    if (contract.tradeTo && year >= contract.tradeYear) return null;
  }
  const escalation = ESCALATION[contract.contractLength] || 3;
  // For renewals: use renewedSalary if set, else fall back to startSalary as the renewal base
  if (contract.renewedYear && year >= contract.renewedYear) {
    const renewalBase = contract.renewedSalary != null ? contract.renewedSalary : contract.startSalary;
    const yearsIntoRenewal = year - contract.renewedYear;
    return renewalBase + (yearsIntoRenewal * escalation);
  }
  const yearsIn = year - contract.startYear;
  return contract.startSalary + (yearsIn * escalation);
}

function getRawSalary(contract, year) {
  // Compute salary for a year with no ownership checks — caller must verify ownership first
  if (!contract.startYear || contract.startSalary === undefined) return null;
  if (year < contract.startYear || year > contract.endYear) return null;
  const escalation = ESCALATION[contract.contractLength] || 3;
  if (contract.renewedYear && year >= contract.renewedYear) {
    const renewalBase = contract.renewedSalary != null ? contract.renewedSalary : contract.startSalary;
    return renewalBase + ((year - contract.renewedYear) * escalation);
  }
  return contract.startSalary + ((year - contract.startYear) * escalation);
}

function getEffectiveOwner(contract, year) {
  // Walk tradeChain (multi-hop) or simple tradeTo to find owner in a given year
  if (contract.tradeChain) {
    for (let i = contract.tradeChain.length - 1; i >= 0; i--) {
      const hop = contract.tradeChain[i];
      if (hop.year && year >= hop.year) return hop.to;
    }
  } else if (contract.tradeTo && contract.tradeYear && year >= contract.tradeYear) {
    return contract.tradeTo;
  }
  return contract.owner;
}

function getOwnerForYear(contract, year) {
  if (!contract.startYear || year < contract.startYear || year > contract.endYear) return null;
  return getEffectiveOwner(contract, year);
}

function getOwnerForYearDeep(contract, year) {
  // Like getOwnerForYear but also handles CONTRACT_DATA chains (multi-trade)
  // Walk the tradeTo chain to find who holds it in that year
  let c = contract;
  while (c) {
    if (year < c.startYear || year > c.endYear) return null;
    if (!c.tradeTo || year < c.tradeYear) return c.owner;
    // Find next leg
    const next = CONTRACT_DATA.find(x => x.player === c.player && x.owner === c.tradeTo && x.contractType === 'inherited');
    if (next) { c = next; } else { return c.tradeTo; }
  }
  return null;
}

function getContractsForOwner(ownerName, year) {
  // Returns all contract rows where ownerName is the effective owner in that year
  // Includes both direct ownership AND inferred ownership via tradeTo
  const seen = new Set();
  const result = [];
  CONTRACT_DATA.forEach(c => {
    if (seen.has(c.player + c.startYear + c.owner)) return;
    const effectiveOwner = getOwnerForYear(c, year);
    if (effectiveOwner === ownerName) {
      seen.add(c.player + c.startYear + c.owner);
      result.push(c);
    }
  });
  return result;
}

function getOwnerHistory(contract) {
  // Returns the full list of { owner, tradeYear } for a contract
  const history = [{ owner: contract.owner, from: contract.startYear, tradeTo: contract.tradeTo, tradeYear: contract.tradeYear }];
  let current = contract;
  while (current.tradeTo) {
    const next = CONTRACT_DATA.find(x => x.player === current.player && x.owner === current.tradeTo && x.contractType === 'inherited');
    if (!next) {
      history.push({ owner: current.tradeTo, from: current.tradeYear, tradeTo: null, tradeYear: null });
      break;
    }
    history.push({ owner: next.owner, from: next.startYear || current.tradeYear, tradeTo: next.tradeTo, tradeYear: next.tradeYear });
    current = next;
  }
  return history;
}

function getYearsRemaining(contract, fromYear) {
  const effectiveEnd = contract.tradeTo ? Math.min(contract.endYear, contract.tradeYear - 1) : contract.endYear;
  return Math.max(0, effectiveEnd - fromYear + 1);
}

function getTotalRemaining(contract, fromYear) {
  let total = 0;
  const effectiveEnd = contract.tradeTo ? Math.min(contract.endYear, contract.tradeYear - 1) : contract.endYear;
  for (let y = fromYear; y <= effectiveEnd; y++) {
    const sal = getSalaryForYear(contract, y);
    if (sal !== null) total += sal;
  }
  return total;
}

// Build trade log from CONTRACT_DATA
function buildTradeLog() {
  const trades = [];
  CONTRACT_DATA.forEach(c => {
    if (c.tradeTo && c.tradeYear) {
      const salAtTrade = getSalaryForYear(c, c.tradeYear) || getSalaryForYear(c, c.tradeYear - 1);
      const yrsLeft = getYearsRemaining(c, c.tradeYear);
      const fromDisplay = c.passthrough && !c.passthrough.startsWith('Note:') ? c.passthrough : c.owner;
      // Build year-by-year salary schedule for the receiving owner
      const schedule = [];
      for (let y = c.tradeYear; y <= c.endYear; y++) {
        const sal = getSalaryForYear(c, y, c.tradeTo);
        if (sal !== null) schedule.push({ year: y, salary: sal });
      }
      trades.push({ year: c.tradeYear, player: c.player, from: fromDisplay, fromFull: c.owner, to: c.tradeTo, salary: salAtTrade, yearsLeft: yrsLeft, schedule });
    }
    if (c.contractType === 'trade' && c.tradeFrom && c.tradeFrom !== 'unknown') {
      // Already captured from the other side
    }
  });
  return trades.sort((a,b) => b.year - a.year);
}

// ---- TIMELINE ----
// Current view mode: 'league-active' | 'owner-active' | 'owner-all'
let tlViewMode = 'league-active';
let tlSelectedOwner = null;

function renderOwnerTable(ownerName, activeOnly) {
  const THIS_YEAR = 2026;
  const startYear = activeOnly ? THIS_YEAR : 2015;
  const years = [];
  for (let y = startYear; y <= 2030; y++) years.push(y);

  // For active view: include contracts where this owner is the effective owner this year
  // For all-contracts view: include contracts originally signed by this owner
  let allContracts, players;
  if (activeOnly) {
    // Get all contracts where ownerName is the TERMINAL effective owner in THIS_YEAR
    // i.e. getOwnerForYear returns ownerName AND no later row in the chain also covers THIS_YEAR
    allContracts = CONTRACT_DATA.filter(c => {
      if (getOwnerForYear(c, THIS_YEAR) !== ownerName) return false;
      // Check if there's an inherited row for the tradeTo owner that also covers THIS_YEAR
      if (c.tradeTo && c.tradeYear <= THIS_YEAR) {
        const nextRow = CONTRACT_DATA.find(x => x.player === c.player && x.owner === c.tradeTo && x.contractType === 'inherited');
        if (nextRow && getOwnerForYear(nextRow, THIS_YEAR) !== ownerName) return false;
      }
      return true;
    });
    players = [...new Set(allContracts.map(c => c.player))];
  } else {
    // Include any contract where ownerName was the effective owner in ANY year
    const allYears = [];
    for (let y = 2015; y <= 2030; y++) allYears.push(y);
    allContracts = CONTRACT_DATA.filter(c =>
      c.owner === ownerName ||
      allYears.some(y => getOwnerForYear(c, y) === ownerName)
    );
    players = [...new Set(allContracts.map(c => c.player))];
  }

  const ownerHeaderRow = `<tr><th style="text-align:left;min-width:180px;width:180px;background:var(--navy2);color:var(--gold);font-size:0.75rem;letter-spacing:0.05em" colspan="${years.length + 1}">${(ownerName === 'Marzooq & Matt' ? 'Goldman 1.0' : ownerName).toUpperCase()}</th></tr>`;
  let headerRow = '<tr><th style="text-align:left;min-width:180px;width:180px">Player</th>';
  years.forEach(y => {
    const isChamp = CHAMP_YEARS_MAP[y] === ownerName;
    headerRow += `<th class="${isChamp ? 'champ-yr' : ''}">${y}${isChamp ? ' 🏆' : ''}</th>`;
  });
  headerRow += '</tr>';

  let rows = '';
  players.forEach(player => {
    // Use all contracts for this player so inferred ownership salaries can be computed
    const playerContracts = CONTRACT_DATA.filter(c => c.player === player);
    const tradeInYear = {};
    CONTRACT_DATA.forEach(c => {
      if (c.player === player && c.tradeTo === ownerName && c.tradeYear) {
        // Use passthrough name if set, otherwise last name of original owner
        const fromName = c.passthrough
          ? c.passthrough
          : displayOwnerName(c.owner);
        tradeInYear[c.tradeYear] = fromName;
      }
    });

    rows += `<tr><td class="player-name">${player}</td>`;
    years.forEach(y => {
      let cell = '<td></td>';
      if (tradeInYear[y + 1]) {
        cell = `<td><span class="tl-cell tl-trade-in" style="font-style:italic;opacity:0.6">← ${tradeInYear[y + 1]}</span></td>`;
      }
      playerContracts.forEach(c => {
        const sal = getSalaryForYear(c, y, ownerName);
        if (sal === null) return;
        const isOneYear = c.contractLength === 1;
        const isFinal = y === c.endYear; // last year of contract is always red
        const isFirst = y === c.startYear;
        const isRenewal = c.contractType === 'renewal';
        let cls = 'tl-cont';
        if (isOneYear) cls = 'tl-oneyear';
        else if (isFinal) cls = 'tl-final';
        else if (isRenewal && isFirst) cls = 'tl-renewal';
        else if (isFirst) cls = 'tl-new';
        cell = `<td><span class="tl-cell ${cls}">$${sal}</span></td>`;
      });
      playerContracts.forEach(c => {
        if (c.tradeTo && c.tradeYear === y && c.owner === ownerName) {
          cell = `<td><span class="tl-cell tl-traded-out">→ ${displayOwnerName(c.tradeTo)}</span></td>`;
        }
      });
      rows += cell;
    });
    rows += '</tr>';
  });

  return `<div class="timeline-wrap"><table class="timeline-table"><thead>${ownerHeaderRow}${headerRow}</thead><tbody>${rows}</tbody></table></div>`;
}

function buildTimeline(ownerName) {
  tlSelectedOwner = ownerName;
  const activeOnly = tlViewMode === 'owner-active';
  document.getElementById('tlTableWrap').innerHTML = renderOwnerTable(ownerName, activeOnly);
}

function buildLeagueView() {
  const THIS_YEAR = 2026;
  const wrap = document.getElementById('tlTableWrap');
  const years = [];
  for (let y = THIS_YEAR; y <= 2030; y++) years.push(y);

  let html = '';
  VAULT_OWNERS.forEach(ownerName => {
    const contracts = CONTRACT_DATA.filter(c => {
      if (getOwnerForYear(c, THIS_YEAR) !== ownerName) return false;
      if (c.tradeTo && c.tradeYear <= THIS_YEAR) {
        const nextRow = CONTRACT_DATA.find(x => x.player === c.player && x.owner === c.tradeTo && x.contractType === 'inherited');
        if (nextRow && getOwnerForYear(nextRow, THIS_YEAR) !== ownerName) return false;
      }
      return true;
    });
    const players = [...new Set(contracts.map(c => c.player))];
    if (!players.length) return;

    let headerRow = `<tr><th style="text-align:left;min-width:180px;width:180px;background:var(--navy2);color:var(--gold);font-size:0.75rem;letter-spacing:0.05em" colspan="${years.length + 1}">${(ownerName === 'Marzooq & Matt' ? 'Goldman 1.0' : ownerName).toUpperCase()}</th></tr>`;
    headerRow += '<tr><th style="text-align:left;min-width:180px;width:180px">Player</th>';
    years.forEach(y => {
      const isChamp = CHAMP_YEARS_MAP[y] === ownerName;
      headerRow += `<th class="${isChamp ? 'champ-yr' : ''}">${y}${isChamp ? ' 🏆' : ''}</th>`;
    });
    headerRow += '</tr>';

    let rows = '';
    players.forEach(player => {
      const playerContracts = CONTRACT_DATA.filter(c => c.player === player);
      const tradeInYear = {};
      CONTRACT_DATA.forEach(c => {
        if (c.player === player && c.tradeTo === ownerName && c.tradeYear) {
          const fromNameL = c.passthrough
          ? c.passthrough
          : displayOwnerName(c.owner);
        tradeInYear[c.tradeYear] = fromNameL;
        }
      });
      rows += `<tr><td class="player-name">${player}</td>`;
      years.forEach(y => {
        let cell = '<td></td>';
        if (tradeInYear[y + 1]) {
          cell = `<td><span class="tl-cell tl-trade-in" style="font-style:italic;opacity:0.6">← ${tradeInYear[y + 1]}</span></td>`;
        }
        playerContracts.forEach(c => {
          const sal = getSalaryForYear(c, y, ownerName);
          if (sal === null) return;
          const isOneYear = c.contractLength === 1;
          const isFinal = y === c.endYear; // last year of contract is always red
          const isFirst = y === c.startYear;
          const isRenewal = c.contractType === 'renewal';
          let cls = 'tl-cont';
          if (isOneYear) cls = 'tl-oneyear';
          else if (isFinal) cls = 'tl-final';
          else if (isRenewal && isFirst) cls = 'tl-renewal';
          else if (isFirst) cls = 'tl-new';
          cell = `<td><span class="tl-cell ${cls}">$${sal}</span></td>`;
        });
        playerContracts.forEach(c => {
          if (c.tradeTo && c.tradeYear === y && c.owner === ownerName) {
            cell = `<td><span class="tl-cell tl-traded-out">→ ${displayOwnerName(c.tradeTo)}</span></td>`;
          }
        });
        rows += cell;
      });
      rows += '</tr>';
    });
    html += `<div style="margin-bottom:1.75rem"><div class="timeline-wrap"><table class="timeline-table">${headerRow}${rows}</table></div></div>`;
  });
  wrap.innerHTML = html;
}

function setViewMode(mode) {
  tlViewMode = mode;
  if (mode === 'league-active') {
    // Deselect owner chips
    document.querySelectorAll('.tl-owner-select-btn').forEach(b => b.classList.remove('active'));
    // Gray out owner view buttons again
    document.querySelectorAll('.tl-view-btn').forEach(b => {
      if (b.dataset.mode === 'owner-active' || b.dataset.mode === 'owner-all') {
        b.disabled = true; b.style.opacity = '0.35'; b.style.cursor = 'not-allowed';
      }
    });
  }
  if (mode === 'league-active') {
    buildLeagueView();
  } else if (tlSelectedOwner) {
    buildTimeline(tlSelectedOwner);
  }
}

function initTimeline() {
  const wrap = document.getElementById('tlOwnerBtns');
  wrap.innerHTML = '';

  // Row 1 — View mode
  const row1 = document.createElement('div');
  row1.style.cssText = 'display:flex;align-items:center;gap:0.4rem;margin-bottom:0.5rem;flex-wrap:wrap';
  const viewLabel = document.createElement('span');
  viewLabel.style.cssText = 'font-size:0.68rem;color:var(--grey);text-transform:uppercase;letter-spacing:0.07em;padding:0.35rem 0.5rem;align-self:center';
  viewLabel.textContent = 'View:';
  row1.appendChild(viewLabel);

  const viewModes = [
    { key: 'league-active', label: 'All Active Contracts' },
    { key: 'owner-active', label: 'Owner Active Contracts' },
    { key: 'owner-all',    label: 'Owner All Contracts' },
  ];
  viewModes.forEach(({ key, label }) => {
    const btn = document.createElement('button');
    const isOwnerMode = key === 'owner-active' || key === 'owner-all';
    btn.className = 'tl-owner-btn tl-view-btn' + (key === 'league-active' ? ' active' : '');
    if (isOwnerMode) { btn.disabled = true; btn.style.opacity = '0.35'; btn.style.cursor = 'not-allowed'; }
    btn.textContent = label;
    btn.dataset.mode = key;
    btn.onclick = () => {
      if (btn.disabled) return;
      document.querySelectorAll('.tl-view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      setViewMode(key);
    };
    row1.appendChild(btn);
  });
  wrap.appendChild(row1);

  // Row 2 — By Owner
  const row2 = document.createElement('div');
  row2.style.cssText = 'display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.5rem';
  const div1 = document.createElement('span');
  div1.style.cssText = 'font-size:0.68rem;color:var(--grey);text-transform:uppercase;letter-spacing:0.07em;padding:0.35rem 0.5rem;align-self:center';
  div1.textContent = 'By Owner:';
  row2.appendChild(div1);
  VAULT_OWNERS.forEach(o => {
    const btn = document.createElement('button');
    btn.className = 'tl-owner-btn tl-owner-select-btn';
    btn.textContent = displayOwnerName(o);
    btn.title = o;
    btn.onclick = () => {
      document.querySelectorAll('.tl-owner-select-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // Enable owner view buttons
      document.querySelectorAll('.tl-view-btn').forEach(b => {
        if (b.dataset.mode === 'owner-active' || b.dataset.mode === 'owner-all') {
          b.disabled = false; b.style.opacity = ''; b.style.cursor = '';
        }
      });
      // If current mode is league-active, switch to owner-active
      if (tlViewMode === 'league-active') {
        tlViewMode = 'owner-active';
        document.querySelectorAll('.tl-view-btn').forEach(b => {
          b.classList.toggle('active', b.dataset.mode === 'owner-active');
        });
      }
      buildTimeline(o);
    };
    row2.appendChild(btn);
  });
  wrap.appendChild(row2);

  // Row 3 — Historical
  const row3 = document.createElement('div');
  row3.style.cssText = 'display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem';
  const div2 = document.createElement('span');
  div2.style.cssText = 'font-size:0.68rem;color:var(--grey);text-transform:uppercase;letter-spacing:0.07em;padding:0.35rem 0.5rem;align-self:center';
  div2.textContent = 'Historical:';
  row3.appendChild(div2);
  ['D.J. Byers','KZ & WC','Zak Hembree','Marzooq & Matt'].forEach(o => {
    const btn = document.createElement('button');
    btn.className = 'tl-owner-btn tl-owner-select-btn';
    btn.textContent = displayOwnerName(o);
    btn.title = o;
    btn.style.borderColor = 'rgba(248,113,113,0.3)';
    btn.style.color = '#f87171';
    btn.onclick = () => {
      document.querySelectorAll('.tl-owner-select-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (tlViewMode === 'league-active') {
        tlViewMode = 'owner-all';
        document.querySelectorAll('.tl-view-btn').forEach(b => {
          b.classList.toggle('active', b.dataset.mode === 'owner-all');
        });
      }
      buildTimeline(o);
    };
    row3.appendChild(btn);
  });
  wrap.appendChild(row3);

  buildLeagueView();
}

// ---- PLAYER SEARCH ----
function searchPlayers(query) {
  const res = document.getElementById('playerSearchResults');
  if (!query || query.length < 2) { res.innerHTML = ''; return; }
  const q = query.toLowerCase();
  const matches = [...new Set(CONTRACT_DATA.filter(c => c.player.toLowerCase().includes(q)).map(c => c.player))];
  if (!matches.length) { res.innerHTML = '<div class="no-results">No players found.</div>'; return; }
  res.innerHTML = matches.slice(0, 8).map(player => {
    const contracts = CONTRACT_DATA.filter(c => c.player === player).sort((a,b) => a.startYear - b.startYear);
    const rows = contracts.map(c => {
      const tradeNote = c.tradeTo ? ` → <span style="color:#a78bfa">${c.tradeTo}</span>` : '';
      const typeLabel = c.contractType === 'trade' ? ' <span style="color:#a78bfa;font-size:0.7rem">(traded in)</span>' : c.contractType === 'renewal' ? ' <span style="color:#fbbf24;font-size:0.7rem">(renewal)</span>' : '';
      const sal = getSalaryForYear(c, c.startYear);
      return `<div class="player-history-row">
        <span class="player-year-badge">${c.startYear}${c.endYear > c.startYear ? '–' + c.endYear : ''}</span>
        <span class="player-owner-tag">${c.owner}${typeLabel}</span>
        <span class="player-sal-tag">$${sal}</span>
        <span class="player-contract-tag">${c.contractLength}-yr contract${tradeNote}</span>
      </div>`;
    }).join('');
    return `<div class="player-result-card"><div class="player-result-name">${player}</div>${rows}</div>`;
  }).join('');
}

// ---- CONTRACT EXPLORER ----

// switchDataset removed — unified CONTRACT_DATA

function initExplorer() {
  const wrap = document.getElementById('explorerEraChips');
  wrap.innerHTML = '';
  [['active','Active'],['historical','Historical']].forEach(([val, label], i) => {
    const btn = document.createElement('button');
    btn.className = 'tl-owner-btn' + (i === 0 ? ' active' : '');
    btn.textContent = label;
    btn.dataset.era = val;
    btn.onclick = function() {
      document.querySelectorAll('#explorerEraChips .tl-owner-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      window._explorerSortYear = null;
      buildExplorer();
    };
    wrap.appendChild(btn);
  });
  buildExplorer();
}


function buildExplorer(ownerFilter, sortYear) {
  const activeEraBtn = document.querySelector('#explorerEraChips .tl-owner-btn.active');
  const era = activeEraBtn ? activeEraBtn.dataset.era : 'active';

  if (ownerFilter === undefined) ownerFilter = 'all';
  if (sortYear === undefined) sortYear = window._explorerSortYear || null;
  window._explorerSortYear = sortYear;

  const NAME_W = 180;
  const YR_W = 90;

  let years, ownersToShow;
  if (era === 'active') {
    years = [2026, 2027, 2028, 2029, 2030];
    ownersToShow = VAULT_OWNERS;
  } else {
    years = [2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026];
    ownersToShow = ALL_FRANCHISE_OWNERS;
  }

  const wrap = document.getElementById('explorerBlocks');

  // Build data using SAME logic as renderOwnerTable (timeline)
  const ownerData = [];
  ownersToShow.forEach(ownerName => {
    // Find all contracts where this owner was effective in any of these years
    const relevantContracts = CONTRACT_DATA.filter(c =>
      years.some(y => getSalaryForYear(c, y, ownerName) !== null)
    );
    if (!relevantContracts.length) return;

    const players = [...new Set(relevantContracts.map(c => c.player))];

    // Per-year totals: sum getSalaryForYear(c, y, ownerName) for all contracts
    const yearTotals = {};
    years.forEach(y => {
      let t = 0;
      relevantContracts.forEach(c => {
        const s = getSalaryForYear(c, y, ownerName);
        if (s !== null) t += s;
      });
      yearTotals[y] = t || null;
    });

    if (Object.values(yearTotals).every(v => !v)) return;
    ownerData.push({ ownerName, players, yearTotals, relevantContracts });
  });

  if (sortYear) ownerData.sort((a, b) => (b.yearTotals[sortYear] || 0) - (a.yearTotals[sortYear] || 0));

  if (!ownerData.length) {
    wrap.innerHTML = '<p style="color:var(--grey);padding:1rem 0">No contract data found.</p>';
    return;
  }

  const colgroup = `<colgroup>
    <col style="width:${NAME_W}px;min-width:${NAME_W}px">
    ${years.map(() => `<col style="width:${YR_W}px;min-width:${YR_W}px">`).join('')}
  </colgroup>`;

  const yearHeaders = years.map(y => {
    const isActive = sortYear === y;
    return `<th style="text-align:center;cursor:pointer;user-select:none;color:${isActive ? 'var(--gold)' : 'var(--grey)'};font-size:0.67rem;letter-spacing:0.05em;padding:0.55rem 0.65rem;background:var(--navy3);border-bottom:1px solid var(--border)" onclick="buildExplorer(undefined,${isActive ? 'null' : y})">${y}${isActive ? ' ↓' : ''}</th>`;
  }).join('');

  const headerTable = `<div style="background:var(--navy3);border:1px solid var(--border);border-radius:8px 8px 0 0;overflow:hidden;margin-bottom:2px">
    <table style="width:100%;table-layout:fixed;border-collapse:collapse">
      ${colgroup}
      <thead><tr>
        <th style="text-align:left;font-size:0.68rem;color:var(--grey);letter-spacing:0.06em;padding:0.55rem 1.1rem;background:var(--navy3);position:sticky;left:0;z-index:3">Owner</th>
        ${yearHeaders}
      </tr></thead>
    </table>
  </div>`;

  const blocks = ownerData.map(({ ownerName, players, yearTotals, relevantContracts }, idx) => {
    const isLast = idx === ownerData.length - 1;

    const totalCells = years.map(y => {
      const isActive = sortYear === y;
      return yearTotals[y]
        ? `<td style="text-align:center;font-family:'DM Mono',monospace;font-size:0.88rem;color:${isActive ? 'var(--gold)' : 'rgba(201,168,76,0.8)'};font-weight:${isActive ? '700' : '500'};padding:0.6rem 0.65rem">$${yearTotals[y]}</td>`
        : `<td style="text-align:center;color:rgba(138,148,166,0.25);font-size:0.75rem;padding:0.6rem 0.65rem">—</td>`;
    }).join('');

    const detailRows = players.map(player => {
      const playerContracts = relevantContracts.filter(c => c.player === player);
      const cells = years.map(y => {
        let sal = null, matchC = null;
        playerContracts.forEach(c => {
          const s = getSalaryForYear(c, y, ownerName);
          if (s !== null) { sal = s; matchC = c; }
        });
        if (sal === null) return '<td></td>';
        const isOneYear  = matchC && matchC.contractLength === 1;
        const isFinal    = matchC && y === matchC.endYear;
        const isRenewal  = matchC && matchC.contractType === 'renewal' && y === matchC.renewedYear;
        const isFirst    = matchC && y === matchC.startYear;
        let cls = 'tl-cont';
        if (isOneYear) cls = 'tl-oneyear';
        else if (isFinal) cls = 'tl-final';
        else if (isRenewal) cls = 'tl-renewal';
        else if (isFirst) cls = 'tl-new';
        return `<td style="text-align:center;padding:0.35rem 0.65rem"><span class="tl-cell ${cls}">$${sal}</span></td>`;
      }).join('');
      return `<tr style="background:var(--navy3)">
        <td style="padding:0.35rem 0.65rem 0.35rem 1.6rem;font-size:0.79rem;color:rgba(245,240,232,0.7);border-bottom:1px solid rgba(255,255,255,0.03);position:sticky;left:0;z-index:2;background:var(--navy3)">${player}</td>${cells}
      </tr>`;
    }).join('');

    const radius = isLast ? 'border-radius:0 0 8px 8px' : '';
    return `<div style="margin-bottom:2px;border:1px solid var(--border);border-top:none;${radius}">
      <table style="width:100%;table-layout:fixed;border-collapse:collapse">
        ${colgroup}
        <tbody>
          <tr style="cursor:pointer;background:var(--navy2)" onclick="(function(r){const d=r.nextElementSibling;const ch=r.querySelector('.exp-chevron');const open=d.style.display!=='none';d.style.display=open?'none':'';ch.style.transform=open?'':'rotate(90deg)'})(this)">
            <td style="padding:0.55rem 1.1rem;font-size:0.8rem;font-weight:600;color:var(--white);white-space:nowrap;position:sticky;left:0;z-index:2;background:var(--navy2)">
              <span class="exp-chevron" style="display:inline-block;font-size:0.58rem;margin-right:0.45rem;transition:transform 0.2s;color:var(--grey)">▶</span>
              ${displayOwnerName(ownerName)}
              <span style="font-size:0.65rem;color:var(--grey);font-weight:400;margin-left:0.3rem">${players.length} contract${players.length !== 1 ? 's' : ''}</span>
            </td>
            ${totalCells}
          </tr>
          <tr style="display:none">
            <td colspan="${years.length + 1}" style="padding:0">
              <table style="width:100%;table-layout:fixed;border-collapse:collapse">
                ${colgroup}<tbody>${detailRows}</tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    </div>`;
  }).join('');

  wrap.innerHTML = `<div style="overflow-x:auto">
    <div style="display:inline-block;min-width:100%">
      ${headerTable}${blocks}
    </div>
  </div>`;
}


// ---- TRADE LOG ----
function initTradeLog() {
  const trades = buildTradeLog();
  const filters = document.getElementById('tradeLogFilters');
  const owners = ['All', ...VAULT_OWNERS.map(o => displayOwnerName(o))];
  filters.innerHTML = '';
  owners.forEach((o, i) => {
    const btn = document.createElement('button');
    btn.className = 'tl-owner-btn' + (i===0?' active':'');
    btn.textContent = o;
    btn.onclick = () => {
      document.querySelectorAll('#tradeLogFilters .tl-owner-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const fullOwner = o==='All' ? 'All' : VAULT_OWNERS.find(v=>(v.split(' ').length > 1 ? v.split(' ')[0][0] + '. ' + v.split(' ').slice(-1)[0] : v)===o) || o;
      renderTradeLog(buildTradeLog(), fullOwner);
    };
    filters.appendChild(btn);
  });
  renderTradeLog(trades, 'All');
}

function filterTradeLog(owner, btn) {
  document.querySelectorAll('#tradeLogFilters .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const trades = buildTradeLog();
  renderTradeLog(trades, owner);
}

function renderTradeLog(trades, filter) {
  const el = document.getElementById('tradeLogEntries');
  const filtered = filter === 'All' ? trades : trades.filter(t =>
    t.from === filter || t.to === filter || t.from.includes(filter) || t.to.includes(filter)
  );
  if (!filtered.length) { el.innerHTML = '<div class="no-results">No trades found.</div>'; return; }
  const fromShort = name => displayOwnerName(VAULT_OWNERS.find(v => v === name) ? name : (ALL_FRANCHISE_OWNERS.find(v => v === name) ? name : name) || name);
  el.innerHTML = filtered.map(t => `
    <div class="trade-log-entry">
      <span class="trade-log-year">${t.year}</span>
      <div class="trade-log-middle">
        <span class="trade-log-player">${t.player}</span>
        <div class="trade-log-route">
          <span class="trade-log-owner from">${displayOwnerName(t.from)}</span>
          <span class="trade-log-chevron">→</span>
          <span class="trade-log-owner to">${displayOwnerName(t.to)}</span>
        </div>
      </div>
      <div class="trade-log-meta">
        ${t.schedule && t.schedule.length ? t.schedule.map(s => `<span class="trade-log-salary">${s.year}: <span style="color:var(--gold)">$${s.salary}</span></span>`).join('') : (t.salary ? `<span class="trade-log-salary">$${t.salary}/yr</span>` : '')}
      </div>
    </div>`).join('');
}


// ---- VAULT TAB SWITCHER ----
function vaultTab(name, btn) {
  document.querySelectorAll('.vault-tab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.vault-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('vault-' + name).classList.add('active');
  if (name === 'timeline') initTimeline();
  if (name === 'explorer') initExplorer();
  if (name === 'trades') initTradeLog();
}

// Init vault when page loads
document.addEventListener('DOMContentLoaded', () => {
  const heroList = document.getElementById('heroOwnersList');
  if (heroList) {
    const owners = ["Brad Ansec","Jeremy Klein","Josh Schechter","Matt Lojewski","Marzooq Momen","Michael Jacko","Bob O'Brien","Steve Miller","Tim Vanderwist","Will Schechter"];
    heroList.innerHTML = '<div style="font-size:0.62rem;text-transform:uppercase;letter-spacing:0.2em;color:var(--grey);margin-bottom:0.75rem;width:100%">Ownership</div>' + owners.map(o => `<span class="owner-pill">${o}</span>`).join('');
  }
  // Pre-init timeline since it's the default active panel
  setTimeout(initTimeline, 50);
});

// Also init when vault page is shown
function toggleMenu() {
  const nav = document.getElementById('navLinks');
  const burger = document.getElementById('hamburger');
  nav.classList.toggle('open');
  burger.classList.toggle('open');
}
function toggleVaultDropdown(e) {
  e && e.stopPropagation();
  document.getElementById('vaultDropdownWrap').classList.toggle('open');
}
document.addEventListener('click', function() {
  var w = document.getElementById('vaultDropdownWrap');
  if (w) w.classList.remove('open');
});


function initTradeMachine() {
  if (!document.querySelector('#rows-a .player-row')) addPlayerRow('rows-a');
  if (!document.querySelector('#rows-b .player-row')) addPlayerRow('rows-b');
}

let _vaultInited = false;
let _tradeInited = false;
function showPage(id,btn){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  // Close mobile menu on navigation
  const navEl = document.getElementById('navLinks');
  const burgerEl = document.getElementById('hamburger');
  if (navEl) navEl.classList.remove('open');
  if (burgerEl) burgerEl.classList.remove('open');
  document.querySelectorAll('.nav-links button').forEach(b=>b.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  if(btn)btn.classList.add('active');
  window.scrollTo(0,0);
  if(id==='vault' && !_vaultInited){ _vaultInited=true; setTimeout(initTimeline,50); }
  if(id==='trades' && !_tradeInited){ _tradeInited=true; setTimeout(initTradeMachine,50); }
}


  // Stadium background for home page
  (function() {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function() {
      const el = document.getElementById('page-home');
      if (el) {
        el.style.backgroundImage = [
          'linear-gradient(to bottom, rgba(10,14,23,0.80) 0%, rgba(10,14,23,0.68) 40%, rgba(10,14,23,0.93) 100%)',
          'url("' + img.src + '")'
        ].join(',');
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center 30%';
        el.style.backgroundRepeat = 'no-repeat';
      }
    };
    img.src = 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Cleveland_Guardians_vs._New_York_Yankees_on_Oct_17_2024_%2854102149292%29.jpg';
  })();

// ---- FAAB HISTORY (renders data/faab.js) ----
function faabRowHtml(r) {
  if (r === '---') return '<tr class="faab-divider"><td colspan="6"></td></tr>';
  const won = r.won !== false;
  return `<tr class="${won ? '' : 'faab-fail'}"><td class="faab-pos-cell">${r.pos}</td><td class="faab-team-cell">${r.team}</td><td class="faab-player-cell">${r.player}</td><td class="faab-postag-cell">${r.posTag}</td><td class="faab-bid-cell faab-bid-${won ? 'won' : 'lost'}">${r.bid}</td><td class="faab-result-cell"><span class="faab-badge-${won ? 'added' : 'fail'}">${r.result}</span>${r.drop !== undefined ? `<div class="faab-drop-note">${r.drop}</div>` : ''}</td></tr>`;
}
function faabYearHtml(y) {
  return `<div class="faab-year-block">
        <div class="faab-year-header" onclick="(function(el){var b=el.nextElementSibling;var c=el.querySelector('.faab-chevron');var o=b.style.display!=='none';b.style.display=o?'none':'block';c.style.transform=o?'':'rotate(90deg)'})(this)">
          <div>
            <span class="faab-year-title">${y.title} <span class="faab-round-tag">${y.round}</span></span>
            <div class="faab-year-meta">${y.meta}</div>
          </div>
          <span class="faab-chevron">&#9658;</span>
        </div>
        <div class="faab-year-body">
          <div style="overflow-x:auto">
            <table class="faab-table">
              <thead><tr>
                <th style="width:36px;text-align:center">#</th>
                <th>Team</th>
                <th>Player</th>
                <th>Pos</th>
                <th class="r">Bid</th>
                <th>Result</th>
              </tr></thead>
              <tbody>${y.rows.map(faabRowHtml).join('\n')}
</tbody>
            </table>
          </div>
        </div>
      </div>`;
}
function buildFaab() {
  const el = document.getElementById('faabList');
  if (el) el.outerHTML = FAAB_HISTORY.map(faabYearHtml).join('');
}

buildFaab();

// ---- RECORD BOOK (renders data/records.js, built by tools/build_records.py) ----
let rbIncludeLong = false;
let rbEra = 'all';
let rbLen = 'all';  // Single-Season section only
function rbEsc(s) { return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function rbRows(list, metaFn) {
  return list.map((e, i) => e.more ? `<div class="rb-row"><span class="rb-val" style="font-size:0.8rem;color:var(--grey)">${rbEsc(e.v)}</span><span class="rb-who" style="color:var(--grey2);font-weight:400">…and ${e.more} more tied</span></div>` : `<div class="rb-row${i === 0 || e.v === list[0].v ? ' lead' : ''}">
      <span class="rb-val">${rbEsc(e.v)}</span>
      <span class="rb-who">${rbEsc(e.owner)}${e.long ? '<span class="rb-long">LONG WK</span>' : ''}<span class="rb-meta">${metaFn(e)}</span></span>
    </div>`).join('');
}
const rbWeekMeta = e => `${rbEsc(e.team)} · ${e.y} wk ${e.wk} · vs ${rbEsc(e.opp)} (${e.res})`;
const rbSeasonMeta = e => e.full ? `${rbEsc(e.team)} · ${e.y} · ${e.wks} wks incl. playoffs` : `${rbEsc(e.team)} · ${e.y} · ${e.rec} · ${e.wks} wks`;
function rbCard(title, sub, body) {
  return `<div class="rb-card"><div class="rb-card-title"><span>${title}</span>${sub ? `<em>${sub}</em>` : ''}</div>${body}</div>`;
}
// Which sections are expanded; kept across filter changes. All start collapsed.
const rbOpen = {};
const RB_SECTIONS = ['weekly', 'seasons', 'playoffs', 'alltime', 'streaks', 'shame'];
function rbBlock(id, title, note, inner) {
  const open = !!rbOpen[id];
  return `<div class="rb-block${open ? ' open' : ''}">
    <button class="rb-block-head" aria-expanded="${open}" onclick="rbToggle('${id}')">
      <div><div class="rb-h">${title}</div>${note ? `<div class="rb-note">${note}</div>` : ''}</div>
      <span class="rb-chevron">▼</span>
    </button>
    <div class="rb-block-body">${inner}</div>
  </div>`;
}
function rbToggle(id) { rbOpen[id] = !rbOpen[id]; buildRecordBook(); }
function rbSetAll(open) { RB_SECTIONS.forEach(id => rbOpen[id] = open); buildRecordBook(); }
function rbFilters(R) {
  const era = R.eras.find(e => e.id === rbEra);
  return `<div class="rb-filters">
    <div class="rb-filter-row">
      <span class="rb-filter-label">Roster era</span>
      ${R.eras.map(e => `<button class="filter-btn${e.id === rbEra ? ' active' : ''}" onclick="rbEra='${e.id}';buildRecordBook()">${rbEsc(e.label)}</button>`).join('')}
    </div>
    <div class="rb-filter-desc">${rbEsc(era.desc)} · ${era.matchups.toLocaleString()} matchups · pitching slots unchanged (2 P, 3 SP, 3 RP)</div>
    <div class="rb-filter-row" style="justify-content:space-between">
      <label class="rb-toggle"><input type="checkbox" ${rbIncludeLong ? 'checked' : ''} onchange="rbIncludeLong=this.checked;buildRecordBook()"> Include extended weeks (opening week, All-Star break) in single-week records</label>
      <span class="rb-expand"><button onclick="rbSetAll(true)">Expand all</button> · <button onclick="rbSetAll(false)">Collapse all</button></span>
    </div>
  </div>`;
}
function buildRecordBook() {
  const R = (typeof RECORD_BOOK !== 'undefined') ? RECORD_BOOK : null;
  const el = document.getElementById('recordBook');
  if (!R || !el) return;
  const B = R.books[rbEra] || R.books.all;
  const all = R.eras.find(e => e.id === 'all');
  document.getElementById('rbSub').textContent =
    `Every regular-season matchup from ${all.span}, ${all.matchups.toLocaleString()} in all (2020 was roto, so no matchups). Ties at the cutoff are listed.`;

  const weekly = B.weekly.map(w => rbCard(w.cat + (w.best === 'low' ? ' (lowest)' : ''), w.note,
    rbRows(rbIncludeLong ? w.all : w.std, rbWeekMeta))).join('');
  const shame = B.shame.map(w => rbCard(w.cat, w.note, rbRows(w.list, rbWeekMeta))).join('');
  // Single-Season section: optional season-length filter on top of the era filter
  const lenDef = (R.seasonLengths || []).find(l => l.id === rbLen) || { id: 'all' };
  const SB = rbLen === 'all' ? B : (B.seasonsByLen || {})[rbLen];
  const lenChips = (R.seasonLengths || []).length ? `<div class="rb-filter-row" style="margin-bottom:0.4rem">
      <span class="rb-filter-label">Season length</span>
      ${R.seasonLengths.map(l => `<button class="filter-btn${l.id === rbLen ? ' active' : ''}" onclick="rbLen='${l.id}';buildRecordBook()">${rbEsc(l.label)}</button>`).join('')}
    </div><div class="rb-filter-desc" style="margin-bottom:1rem">${rbEsc(lenDef.desc || '')}</div>` : '';
  const seasons = SB ? SB.seasons.map(s => rbCard(s.title, 'regular season', rbRows(s.list, rbSeasonMeta))).join('') : '';
  const seasonCats = SB ? (SB.seasonCats || []).map(s => rbCard(s.title, s.note, rbRows(s.list, rbSeasonMeta))).join('') : '';

  const at = `<div class="rb-table-wrap"><table class="rb-table"><thead><tr>
      <th>Owner</th><th>Seasons</th><th>Matchups W-L-T</th><th>Categories W-L-T</th><th>Cat %</th><th>10-0 sweeps</th><th>Got swept</th>
    </tr></thead><tbody>${B.alltime.map(a => `<tr><td>${rbEsc(a.owner)}</td><td class="num">${a.seasons} <span style="color:var(--grey)">(${a.span})</span></td>
      <td class="num">${a.mrec}</td><td class="num">${a.crec}</td><td class="num pct">${a.pct}</td><td class="num">${a.sw}</td><td class="num">${a.swa}</td></tr>`).join('')}</tbody></table></div>`;

  const streakRows = list => list.map((s, i) => `<div class="rb-row${i === 0 || s.n === list[0].n ? ' lead' : ''}"><span class="rb-val">${s.n}</span>
      <span class="rb-who">${rbEsc(s.owner)}<span class="rb-meta">${s.from} → ${s.to}</span></span></div>`).join('');
  const countRows = list => list.map(([o, n], i) => `<div class="rb-row${i === 0 || n === list[0][1] ? ' lead' : ''}"><span class="rb-val">${n}</span><span class="rb-who">${rbEsc(o)}</span></div>`).join('');
  const rivRows = list => list.map(r => `<div class="rb-row"><span class="rb-val" style="font-size:0.82rem">${r.rec}</span>
      <span class="rb-who">${rbEsc(r.a)} over ${rbEsc(r.b)}<span class="rb-meta">${r.g} meetings</span></span></div>`).join('');
  const misc = [
    B.winStreaks.length && rbCard('Longest winning streak', 'matchups', streakRows(B.winStreaks)),
    B.loseStreaks.length && rbCard('Longest losing streak', 'matchups', streakRows(B.loseStreaks)),
    B.sweepsBy.length && rbCard('Most 10-0 sweeps', '', countRows(B.sweepsBy)),
    B.sweptMost.length && rbCard('Most times swept 10-0', '', countRows(B.sweptMost)),
    B.rivalLopsided.length && rbCard('Most lopsided rivalries', 'current owners', rivRows(B.rivalLopsided)),
    B.rivalMostPlayed.length && rbCard('Most-played rivalries', 'current owners', rivRows(B.rivalMostPlayed)),
  ].filter(Boolean).join('');

  const P = B.playoffs;
  const pMeta = e => `${rbEsc(e.team)} · ${e.y} ${e.rnd} · vs ${rbEsc(e.opp)} (${e.res}${e.won ? ', won' : ', lost'})`;
  const finalsTable = `<div class="rb-table-wrap"><table class="rb-table"><thead><tr><th>Year</th><th>Champion</th><th>Score</th><th>Runner-up</th></tr></thead><tbody>${
    P.finals.map(f => `<tr><td class="num">${f.y}</td><td>🏆 ${rbEsc(f.champ)} <span style="color:var(--grey2);font-size:0.74rem">${rbEsc(f.team)}</span></td>
      <td class="num">${f.score}${f.tb ? '<span class="rb-long" title="Tied on categories; won on the tiebreaker">TIEBREAK</span>' : ''}${f.roto ? '<span class="rb-long" title="2020 was played as a roto league; title decided by season points">ROTO</span>' : ''}</td><td>${rbEsc(f.runner)}${f.roto ? ` <span style="color:var(--grey2);font-size:0.74rem">${f.runnerPts} pts</span>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
  const pOwnTable = `<div class="rb-table-wrap" style="margin-top:2px"><table class="rb-table"><thead><tr><th>Owner</th><th>Playoff trips</th><th>Playoff W-L</th><th>Win %</th><th>Finals</th><th>Titles</th></tr></thead><tbody>${
    P.owners.map(o => `<tr><td>${rbEsc(o.owner)}</td><td class="num">${o.apps}</td><td class="num">${o.rec}</td><td class="num">${o.pct}</td><td class="num">${o.finals}</td><td class="num">${o.titles ? '🏆 ' + o.titles : '0'}${o.roto ? ' <span style="color:var(--grey)">(incl. roto)</span>' : ''}</td></tr>`).join('')}</tbody></table></div>`;
  const gameRows = list => list.map(g => `<div class="rb-row"><span class="rb-val" style="font-size:0.82rem">${g.score}</span>
      <span class="rb-who">${rbEsc(g.owner)} over ${rbEsc(g.opp)}<span class="rb-meta">${g.y} ${g.rnd}</span></span></div>`).join('');
  const pCards = P.weekly.map(w => rbCard(w.cat + (w.best === 'low' ? ' (lowest)' : ''), w.note, rbRows(w.list, pMeta)))
    .concat([P.blowouts.length && rbCard('Biggest playoff wins', '', gameRows(P.blowouts)),
             P.tiebreaks.length && rbCard('Won on the tiebreaker', 'tied on categories', gameRows(P.tiebreaks))]).filter(Boolean).join('');
  const playoffBlock = P.finals.length ? rbBlock('playoffs', 'Playoff <span>Records</span>',
      'Winners bracket only, plus the 2020 roto title. A game tied on categories goes to the team that advanced, or to the champion in the final.',
      finalsTable + pOwnTable +
      (pCards ? `<div class="rb-note" style="margin:1.4rem 0 0.7rem">Single-matchup bests from two-week playoff rounds (${P.twoWkSpan || '—'}); rounds before 2012 lasted one week.</div><div class="rb-grid">${pCards}</div>` : '')) : '';

  el.innerHTML = rbFilters(R) +
    rbBlock('weekly', 'Single-Week <span>Records</span>', 'Best one-week matchup totals. Pitching ratios only count weeks that met the innings minimum.', `<div class="rb-grid">${weekly}</div>`) +
    rbBlock('seasons', 'Single-Season <span>Records</span>', 'Best seasons in every category, plus regular-season results. Regular seasons have run 18 to 23 matchups; 2020 (roto, 60 games) is left out.',
      lenChips + (SB ? `<div class="rb-note" style="margin-bottom:0.7rem">Counting stats (R, HR, RBI, SB, W, SV, K) are regular season only. Rate stats (AVG/OBP, ERA, WHIP) are ESPN's full-season figures, which include playoff and consolation weeks, because ESPN doesn't keep the at-bats and innings needed to rebuild regular-season rates before 2019.</div><div class="rb-grid">${seasonCats}</div><div class="rb-note" style="margin:1.4rem 0 0.7rem">Regular-season results</div><div class="rb-grid">${seasons}</div>`
        : `<div class="rb-note">No ${rbEsc(lenDef.label || '')} seasons in this roster era.</div>`)) +
    playoffBlock +
    rbBlock('alltime', 'All-Time <span>Owners</span>', 'Regular-season records, ranked by category win %.', at) +
    rbBlock('streaks', 'Streaks, Sweeps &amp; <span>Rivalries</span>', 'Streaks carry over between seasons, but not across seasons the filter leaves out.', `<div class="rb-grid">${misc}</div>`) +
    rbBlock('shame', 'Hall of <span>Shame</span>', 'Worst single weeks, standard-length weeks only.', `<div class="rb-grid">${shame}</div>`);
}
buildRecordBook();

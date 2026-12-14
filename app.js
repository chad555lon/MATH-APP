// Forma Maths 2.0 — Main Application Controller
const $ = s => document.querySelector(s), main = $('main'), modal = $('dialog');

const paths = {
  Today: 'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
  Courses: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  Progress: 'M4 20v-6m7 6V4m7 16V9',
  Lab: 'M9 3h6m-5 0v6l-5 9a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 18l-5-9V3',
  settings: 'M4 7h6m4 0h6M4 17h10m4 0h2M14 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  next: 'M9 6l6 6-6 6',
  close: 'M6 6l12 12M6 18 18 6',
  time: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  fire: 'M12 22C2 22 3 12 7 8q0 4 2 4Q13 8 11 2c12 8 11 20 1 20Z',
  0: 'M3 18h18M6 21V3M3 5q9 25 18 0',
  1: 'M2 14q5-18 10-3t10-3',
  2: 'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M8 8h.2M12 12h.2M16 16h.2',
  3: 'M4 20V11h3v9zM11 20V4h3v16zM18 20V8h3v12z',
  check: 'M4 12l5 5 11-11',
  edit: 'M4 20l1-5L17 3l4 4L9 19zM14 6l4 4',
  mix: 'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
  cloud: 'M17.5 19H9a5 5 0 1 1 1-9.9A6 6 0 0 1 21 11.5a4 4 0 0 1-3.5 7.5Z',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm3-12-2 5-5 2 2-5 5-2Z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z',
  lock: 'M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5z',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.3-4.3',
  calc: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 4h8M8 12h2m4 0h2M8 16h2m4 0h2',
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15',
  target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-6a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'
};

function icon(k) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
}

function surface() {
  let s = '<svg class="art" viewBox="0 0 400 300" aria-hidden="true"><g stroke="#428967" fill="none" stroke-width=".85">';
  const point = (x, y) => [212 + 83 * x - 49 * y, 213 + 20 * x + 37 * y - 59 * (x * x + y * y)];
  for (let i = -15; i <= 15; i++) for (let flip of [true, false]) {
    let p = [];
    for (let j = -30; j <= 30; j++) {
      let u = i / 10, v = j / 20;
      if (u * u + v * v <= 2.56) p.push(point(...(flip ? [u, v] : [v, u])));
    }
    s += '<polyline points="' + p.join(' ') + '"/>';
  }
  const rim = Array.from({ length: 121 }, (_, i) => point(1.6 * Math.cos(i * Math.PI / 60), 1.6 * Math.sin(i * Math.PI / 60)));
  return s + '<polyline points="' + rim.join(' ') + '"/><path d="M42 172L380 254M84 310L353 107M212 271V9" stroke="#195740"/><g fill="#13533e"><circle cx="212" cy="213" r="5"/><circle cx="295" cy="174" r="4"/><circle cx="129" cy="134" r="4"/></g></g><g font-family="Georgia" font-size="17" font-style="italic" fill="#18533b"><text x="380" y="245">x</text><text x="358" y="106">y</text><text x="221" y="19">z</text></g></svg>';
}

const day = (n = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-');
};

function loadInitialData() {
  const raw = JSON.parse(localStorage.getItem('forma') || 'null');
  const base = raw || { goal: 30, days: {}, skills: {} };
  base.goal = [30, 60, 90, 120, 150].includes(base.goal) ? base.goal : 30;
  base.days ??= {};
  base.skills ??= {};
  base.mistakes ??= [];
  base.theme ??= 'auto';
  base.focusTrack ??= null;
  base.sprintBest ??= 0;
  base.updatedAt ??= Date.now();
  return base;
}

let data = loadInitialData();
let page = 'Today', track = 0, session = null, diagSession = null;
let courseSearch = '', courseFilter = 'all', courseView = 'list', collapsedUnits = new Set();
let sprintTimerId = null;

function applyTheme() {
  const t = data.theme || 'auto';
  if (t === 'dark') document.documentElement.dataset.theme = 'dark';
  else if (t === 'light') document.documentElement.dataset.theme = 'light';
  else delete document.documentElement.dataset.theme;
}
applyTheme();

function save(triggerSync = true) {
  data.updatedAt = Date.now();
  localStorage.setItem('forma', JSON.stringify(data));
  if (triggerSync && typeof Sync !== 'undefined') Sync.schedulePush();
}

// Keep global helpers compatible with existing tests & scripts
const skill = t => data.skills[t.id] || {};
const done = t => !!skill(t).level;
const due = t => done(t) && (skill(t).due || 0) <= Date.now();
const groups = c => topics.filter(t => t.track === c);

function queue() {
  return Adaptive.buildQueue(data, data.focusTrack);
}

function tierBadge(tier) {
  const names = ['', 'Foundations', 'Developing', 'Intermediate', 'Advanced', 'Mastery'];
  return `<span class="tier t-lv${tier}">${names[tier] || 'Core'}</span>`;
}

function masteryDots(t) {
  const lv = skill(t).level || 0;
  if (!lv) return '';
  return `<span class="mdots" title="Mastery level ${lv}/5">${Array.from({ length: 5 }, (_, i) => `<b class="${i < lv ? 'on' : ''}"></b>`).join('')}</span>`;
}

function row(t, opts = {}) {
  const unlocked = Adaptive.isUnlocked(data, t);
  const missing = Adaptive.missingPrereqs(data, t);
  const statusTxt = due(t)
    ? 'Review due'
    : done(t)
      ? (skill(t).placed ? 'Placed out' : `Mastery L${skill(t).level}`)
      : skill(t).score
        ? `In progress (${skill(t).score}/3)`
        : unlocked
          ? 'Ready to learn'
          : `Needs ${missing.length} prereq${missing.length > 1 ? 's' : ''}`;
  const right = done(t) && !due(t)
    ? `${masteryDots(t)}${icon('check')}`
    : !unlocked && !done(t)
      ? `<span class="lock-ic" title="Prerequisites recommended">${icon('lock')}</span>`
      : `<small class="duration">5 min</small>`;
  const subtitle = opts.showUnit ? `${t.unit} · ${statusTxt}` : `${courses[t.track]} · ${statusTxt}`;
  return `<button class="row ${!unlocked && !done(t) ? 'locked-row' : ''}" onclick="lesson(${t.id})"><span class="tile t${t.track}">${icon(t.track)}</span><span class="grow"><b>${t.name}</b><small>${subtitle}</small></span>${right}${icon('next')}</button>`;
}

function syncBadgeHtml() {
  const st = Sync.getState();
  const labels = { local: 'Sync', syncing: 'Syncing…', synced: 'Synced', offline: 'Offline', error: 'Sync err' };
  return `<button class="sync-pill st-${st.status}" aria-label="Cross-device sync" onclick="openSyncModal()" title="Automatic progress sync">${icon('cloud')}<span>${labels[st.status] || 'Sync'}</span></button>`;
}

function renderHeader() {
  let streak = 0, i = data.days[day()] ? 0 : 1;
  while (data.days[day(-i++)]) streak++;
  $('header').innerHTML = `<div class="bar"><button class="brand" onclick="go('Today')"><img src="192.png" alt="">Forma</button><nav>${['Today', 'Courses', 'Progress', 'Lab'].map(p => `<button class="${page === p ? 'active' : ''}" onclick="go('${p}')">${icon(p)}${p}</button>`).join('')}</nav><span class="streak">${icon('fire')}${streak} day${streak === 1 ? '' : 's'}</span>${syncBadgeHtml()}<button aria-label="Settings" onclick="settings()">${icon('settings')}</button></div>`;
}

function render() {
  clearSprintTimer();
  Visuals.clearTimers();
  renderHeader();

  if (page === 'Today') renderToday();
  else if (page === 'Courses') renderCourses();
  else if (page === 'Progress') renderProgress();
  else if (page === 'Lab') Visuals.renderLab(main, 'clt');
}

// ============================================================================
// TODAY DASHBOARD
// ============================================================================
function renderToday() {
  const q = queue();
  const [t, ...rest] = q;
  const xp = data.days[day()] || 0;
  const offset = (new Date().getDay() + 6) % 7;
  const dueCount = topics.filter(due).length;
  const weakCount = (data.mistakes || []).length;
  const showDiagPrompt = !data.diagnostic && topics.filter(done).length < 15;
  const frontierCount = topics.filter(x => !done(x) && Adaptive.isUnlocked(data, x)).length;

  main.innerHTML = `
    <div class="heading"><h1>Today</h1><span>${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span></div>
    ${showDiagPrompt ? `
      <article class="diag-banner">
        <div class="diag-b-left">
          <span class="tile t2">${icon('compass')}</span>
          <div>
            <b>Find your exact starting point</b>
            <small>Take a 4-minute adaptive diagnostic to place out of topics you already know across all ${topics.length} lessons.</small>
          </div>
        </div>
        <button class="primary compact" onclick="openDiagnosticIntro()">Take diagnostic ${icon('arrow')}</button>
      </article>` : ''}
    <div class="dashboard">
      <section>
        <article class="hero">
          ${surface()}
          <div class="front">
            <label><i></i>${due(t) ? 'Review due' : done(t) ? 'Practice' : 'Adaptive next'}</label>
            <h2>${t.name}</h2>
            <div class="meta">${courses[t.track]} <em>·</em> ${t.unit} <em>·</em> ${icon('time')} 5 min <em>·</em> 30 XP</div>
            <button class="primary" onclick="lesson(${t.id})">${done(t) ? 'Start review' : skill(t).score ? 'Continue lesson' : 'Start lesson'} ${icon('arrow')}</button>
          </div>
        </article>
        <div class="heading sub">
          <h3>Adaptive study queue <span class="count-pill">${dueCount ? `${dueCount} due · ` : ''}${frontierCount} unlocked</span></h3>
          <button onclick="go('Courses')">All ${topics.length} lessons ${icon('next')}</button>
        </div>
        <article>${rest.slice(0, 4).map(x => row(x)).join('') || '<p>All caught up for today.</p>'}</article>
        <div class="quick-grid">
          <article class="pad quick-card" onclick="openDiagnosticIntro()">
            <span class="tile t0">${icon('compass')}</span>
            <b>Placement diagnostic</b>
            <small>${data.diagnostic ? 'Retake or place in another track' : 'Adapt the curriculum to your level'}</small>
          </article>
          <article class="pad quick-card" onclick="go('Lab')">
            <span class="tile t3">${icon('Lab')}</span>
            <b>Simulations lab</b>
            <small>CLT, Bayesian updating, regression & grapher</small>
          </article>
          <article class="pad quick-card" onclick="startSprint()">
            <span class="tile t1">${icon('bolt')}</span>
            <b>2-minute fluency sprint</b>
            <small>${data.sprintBest ? `Personal best: ${data.sprintBest} solved` : 'Rapid recall across your tracks'}</small>
          </article>
        </div>
      </section>
      <aside>
        <article class="pad">
          <div class="heading"><h3>Daily goal</h3><button aria-label="Edit daily goal" onclick="settings()">${icon('edit')}</button></div>
          <div class="ring" style="--p:${Math.min(100, xp / data.goal * 100)}%"><div><strong>${xp}</strong><small>of ${data.goal} XP</small></div></div>
          <div class="week">${[...'MTWTFSS'].map((l, j) => `<div class="${j === offset ? 'current' : ''}">${l}<span class="${data.days[day(j - offset)] >= data.goal ? 'hit' : ''}">${data.days[day(j - offset)] >= data.goal ? icon('check') : ''}</span></div>`).join('')}</div>
        </article>
        <article class="pad practice">
          <span class="tile">${icon('mix')}</span>
          <h3>Mixed practice</h3>
          <p>Try 5 adaptive questions across your courses.</p>
          <button class="outline" onclick="mix()">Start practice ${icon('arrow')}</button>
          ${weakCount ? `<button class="outline ghost-btn" onclick="startWeakSpots()">Drill ${weakCount} weak spot${weakCount === 1 ? '' : 's'} ${icon('target')}</button>` : ''}
        </article>
      </aside>
    </div>`;
}

// ============================================================================
// COURSES (Search, Filter, Units Accordion & Interactive Knowledge Map)
// ============================================================================
function renderCourses() {
  const trackTopics = groups(track);
  const doneInTrack = trackTopics.filter(done).length;
  const qLower = courseSearch.trim().toLowerCase();

  const filtered = trackTopics.filter(t => {
    if (qLower && !(t.name.toLowerCase().includes(qLower) || t.unit.toLowerCase().includes(qLower) || t.rule.toLowerCase().includes(qLower))) return false;
    if (courseFilter === 'ready') return !done(t) && Adaptive.isUnlocked(data, t);
    if (courseFilter === 'due') return due(t);
    if (courseFilter === 'done') return done(t);
    if (courseFilter === 'locked') return !done(t) && !Adaptive.isUnlocked(data, t);
    return true;
  });

  // Group filtered topics by unit
  const unitMap = new Map();
  for (const t of filtered) {
    if (!unitMap.has(t.unit)) unitMap.set(t.unit, []);
    unitMap.get(t.unit).push(t);
  }

  let bodyHtml = '';
  if (courseView === 'map') {
    bodyHtml = renderKnowledgeMapHtml(trackTopics);
  } else {
    bodyHtml = [...unitMap.entries()].map(([unitName, list]) => {
      const unitAll = trackTopics.filter(t => t.unit === unitName);
      const unitDone = unitAll.filter(done).length;
      const key = `${track}:${unitName}`;
      const isCollapsed = collapsedUnits.has(key) && !qLower;
      return `
        <article class="unit-card">
          <button class="unit-head" onclick="toggleUnit('${key.replace(/'/g, "\\'")}')">
            <div class="grow">
              <b>${unitName}</b>
              <small>${unitDone} of ${unitAll.length} mastered</small>
            </div>
            <progress max="${unitAll.length}" value="${unitDone}" class="unit-prog"></progress>
            <span class="chev ${isCollapsed ? 'rot' : ''}">${icon('next')}</span>
          </button>
          ${isCollapsed ? '' : `<div class="unit-rows">${list.map(t => row(t, { showUnit: false })).join('')}</div>`}
        </article>`;
    }).join('') || '<article class="pad"><p>No lessons match this filter.</p></article>';
  }

  main.innerHTML = `
    <div class="heading">
      <h1>Courses</h1>
      <div class="head-actions">
        <button class="chip" onclick="openDiagnosticIntro(${track})">${icon('compass')} Place in ${courses[track]}</button>
        <button class="chip" onclick="openFormulas()">${icon('book')} Formulas</button>
      </div>
    </div>
    <div class="tabs">${courses.map((c, i) => `<button class="${i === track ? 'active' : ''}" onclick="track=${i};render()">${icon(i)}${c} <span class="tab-cnt">${groups(i).filter(done).length}/${groups(i).length}</span></button>`).join('')}</div>
    <div class="course-toolbar">
      <div class="search-wrap">${icon('search')}<input id="c-search" value="${courseSearch.replace(/"/g, '&quot;')}" placeholder="Search ${trackTopics.length} ${courses[track]} lessons…" aria-label="Search lessons"></div>
      <div class="filter-pills">
        ${[['all', 'All'], ['ready', 'Ready'], ['due', 'Due'], ['done', 'Mastered'], ['locked', 'Locked']].map(([k, l]) => `<button class="chip ${courseFilter === k ? 'active' : ''}" onclick="courseFilter='${k}';render()">${l}</button>`).join('')}
        <button class="chip ${courseView === 'map' ? 'active' : ''}" onclick="courseView=courseView==='map'?'list':'map';render()">${icon('map')} ${courseView === 'map' ? 'List view' : 'Knowledge map'}</button>
      </div>
    </div>
    <div class="track-summary"><span>${doneInTrack} of ${trackTopics.length} mastered in ${courses[track]} (${Math.round(doneInTrack / Math.max(1, trackTopics.length) * 100)}%)</span><progress max="${trackTopics.length}" value="${doneInTrack}"></progress></div>
    ${bodyHtml}`;

  const sInp = $('#c-search');
  if (sInp) {
    sInp.oninput = e => {
      const pos = e.target.selectionStart;
      courseSearch = e.target.value;
      renderCourses();
      const again = $('#c-search');
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    };
  }
}

function toggleUnit(key) {
  if (collapsedUnits.has(key)) collapsedUnits.delete(key);
  else collapsedUnits.add(key);
  renderCourses();
}

function renderKnowledgeMapHtml(trackTopics) {
  // Organise topics into Tier columns (Tier 1..5) and draw crisp prerequisite dependency graph
  const byTier = [1, 2, 3, 4, 5].map(k => trackTopics.filter(t => (t.tier || 1) === k));
  const tierLabels = ['Tier 1 · Foundations', 'Tier 2 · Developing', 'Tier 3 · Intermediate', 'Tier 4 · Advanced', 'Tier 5 · Mastery'];
  return `
    <article class="pad kmap-wrap">
      <div class="kmap-head">
        <div><h3>${courses[track]} Prerequisite Knowledge Map</h3><p>Skills unlock left-to-right as prerequisites are mastered. Click any node to open the lesson.</p></div>
        <div class="vis-legend">
          <span><i style="background:#105540"></i>Mastered</span>
          <span><i style="background:#e5f2e8;border:1.5px solid #105540"></i>Ready Frontier</span>
          <span><i style="background:#e58732"></i>Due</span>
          <span><i style="background:#dfe5e1"></i>Prereqs Needed</span>
        </div>
      </div>
      <div class="kmap-cols">
        ${byTier.map((col, idx) => `
          <div class="kmap-col">
            <div class="kmap-col-title">${tierLabels[idx]} (${col.filter(done).length}/${col.length})</div>
            <div class="kmap-nodes">
              ${col.map(t => {
                const st = due(t) ? 'due' : done(t) ? 'done' : Adaptive.isUnlocked(data, t) ? 'ready' : 'locked';
                const prereqNames = (t.prereqs || []).map(id => topics[id]?.name).filter(Boolean).join(', ');
                return `<button class="knode k-${st}" onclick="lesson(${t.id})" title="${t.name}${prereqNames ? ' · Prereqs: ' + prereqNames : ''}"><span>${t.name}</span>${t.prereqs.length ? `<small>${t.prereqs.length} prereq${t.prereqs.length > 1 ? 's' : ''}</small>` : '<small>Root skill</small>'}</button>`;
              }).join('')}
            </div>
          </div>`).join('')}
      </div>
    </article>`;
}

// ============================================================================
// PROGRESS & ANALYTICS
// ============================================================================
function renderProgress() {
  const totalDone = topics.filter(done).length;
  const totalXP = Object.values(data.days).reduce((a, b) => a + b, 0);
  const dueList = topics.filter(due);

  // Accuracy stats
  let totalAtt = 0, totalCor = 0;
  for (const s of Object.values(data.skills)) {
    totalAtt += s.attempts || 0;
    totalCor += s.correct || 0;
  }
  const accuracy = totalAtt ? Math.round((totalCor / totalAtt) * 100) : null;

  // 12-week (84-day) Activity Heatmap
  const cells = [];
  for (let d = -83; d <= 0; d++) {
    const dk = day(d);
    const v = data.days[dk] || 0;
    const lv = v === 0 ? 0 : v < data.goal * 0.5 ? 1 : v < data.goal ? 2 : v < data.goal * 2 ? 3 : 4;
    cells.push(`<span class="hm-c lv${lv}" title="${dk}: ${v} XP"></span>`);
  }

  // Review forecast (next 7 days)
  const now = Date.now();
  const forecast = Array.from({ length: 7 }, (_, i) => {
    const start = now + i * 86400000, end = start + 86400000;
    const count = topics.filter(t => {
      const s = skill(t);
      if (!s.level) return false;
      return i === 0 ? (s.due || 0) <= end : (s.due > start && s.due <= end);
    }).length;
    const label = i === 0 ? 'Today' : i === 1 ? 'Tmrw' : new Date(start).toLocaleDateString('en-GB', { weekday: 'short' });
    return { label, count };
  });
  const maxFc = Math.max(1, ...forecast.map(f => f.count));

  // Achievements
  const badges = [
    { ok: totalDone >= 1, name: 'First Mastery', desc: 'Complete 1 lesson' },
    { ok: !!data.diagnostic, name: 'Mapped Out', desc: 'Finish a diagnostic' },
    { ok: totalDone >= 25, name: '25 Lessons', desc: 'Master 25 skills' },
    { ok: groups(2).filter(done).length >= 15, name: 'Probabilist', desc: '15 Probability lessons' },
    { ok: groups(3).filter(done).length >= 15, name: 'Statistician', desc: '15 Statistics lessons' },
    { ok: totalXP >= 500, name: '500 XP', desc: 'Earn 500 total XP' },
    { ok: (data.sprintBest || 0) >= 8, name: 'Quick Mind', desc: '8+ in Fluency Sprint' },
    { ok: Sync.getState().mode !== 'none', name: 'Cloud Synced', desc: 'Enable auto-sync' }
  ];

  main.innerHTML = `
    <div class="heading">
      <h1>Progress</h1>
      <div class="head-actions">
        <button class="chip" onclick="openDiagnosticIntro()">${icon('compass')} ${data.diagnostic ? 'Retake diagnostic' : 'Take diagnostic'}</button>
        <button class="chip" onclick="openFormulas()">${icon('book')} Formula sheet</button>
      </div>
    </div>
    <article class="pad">
      <h3>${totalDone} of ${topics.length} lessons complete</h3>
      <p>${totalXP.toLocaleString()} XP earned · ${dueList.length} review${dueList.length === 1 ? '' : 's'} due${accuracy !== null ? ` · ${accuracy}% lifetime accuracy` : ''}</p>
      ${courses.map((c, i) => `<button class="row" onclick="track=${i};go('Courses')"><span class="tile t${i}">${icon(i)}</span><div class="grow">${c}<progress max="${groups(i).length}" value="${groups(i).filter(done).length}"></progress></div>${groups(i).filter(done).length}/${groups(i).length}${icon('next')}</button>`).join('')}
    </article>

    <div class="prog-grid">
      <article class="pad">
        <h3>12-week study activity</h3>
        <p>Each tile reflects XP earned against your ${data.goal} XP daily goal.</p>
        <div class="heatmap">${cells.join('')}</div>
      </article>
      <article class="pad">
        <h3>7-day review forecast</h3>
        <p>Scheduled spaced-repetition reviews across all mastered topics.</p>
        <div class="forecast">
          ${forecast.map(f => `<div class="fc-col"><span class="fc-n">${f.count || ''}</span><div class="fc-bar-wrap"><div class="fc-bar" style="height:${Math.max(6, (f.count / maxFc) * 100)}%"></div></div><small>${f.label}</small></div>`).join('')}
        </div>
      </article>
    </div>

    ${data.diagnostic ? `
      <article class="pad diag-summary">
        <div class="heading"><h3>Latest placement diagnostic</h3><span>${new Date(data.diagnostic.completedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span></div>
        <div class="diag-res-grid">
          ${data.diagnostic.results.map(r => `<div class="diag-res-tile"><span class="tile t${r.track}">${icon(r.track)}</span><div><b>${courses[r.track]}</b><small>${r.tierLabel} · ${r.placedCount} placed</small></div></div>`).join('')}
        </div>
      </article>` : ''}

    <article class="pad" style="margin-top:20px">
      <h3>Milestones</h3>
      <div class="badge-grid">${badges.map(b => `<div class="badge ${b.ok ? 'earned' : ''}"><b>${b.ok ? '✓ ' : ''}${b.name}</b><small>${b.desc}</small></div>`).join('')}</div>
    </article>

    <h3 class="sub">Reviews due (${dueList.length})</h3>
    <article>${dueList.slice(0, 15).map(t => row(t)).join('') || '<p>Nothing due. Your first review is scheduled after completing a lesson.</p>'}</article>`;
}

// ============================================================================
// NAVIGATION
// ============================================================================
function go(p) {
  session = null;
  diagSession = null;
  clearSprintTimer();
  Visuals.clearTimers();
  page = p;
  render();
  window.scrollTo(0, 0);
}

// ============================================================================
// LESSONS, ADAPTIVE PRACTICE, WEAK SPOTS & FLUENCY SPRINT
// ============================================================================
function card(t, body, headerLabel) {
  main.innerHTML = `<article class="study pad"><div class="heading"><label>${headerLabel || `${courses[t.track]} · ${t.unit}`}</label><div class="study-tools"><button class="tool-btn" onclick="openFormulas()" title="Formula sheet">${icon('book')}</button><button aria-label="Exit" onclick="go(page)">${icon('close')}</button></div></div><h2>${t.name}</h2>${body}</article>`;
  window.scrollTo(0, 0);
}

function lesson(id) {
  const t = topics[id];
  if (!t) return;
  const missing = Adaptive.missingPrereqs(data, t);
  const prereqs = (t.prereqs || []).map(pid => topics[pid]).filter(Boolean);
  session = {
    list: [t],
    index: 0,
    score: skill(t).score || 0,
    wrong: 0,
    used: new Set([t.sample[0]]),
    earned: 0,
    targetScore: 3
  };

  const prereqHtml = prereqs.length ? `
    <div class="prereq-bar ${missing.length ? 'warn' : ''}">
      <span class="prereq-lbl">${missing.length ? 'Recommended prerequisites:' : 'Prerequisites mastered:'}</span>
      <div class="prereq-chips">${prereqs.map(p => `<button class="pchip ${done(p) ? 'ok' : 'miss'}" onclick="lesson(${p.id})">${done(p) ? '✓ ' : ''}${p.name}</button>`).join('')}</div>
    </div>` : '';

  card(t, `
    <div class="lesson-meta-row">${tierBadge(t.tier)}${skill(t).level ? `<span class="lv-pill">Mastery Level ${skill(t).level}/5</span>` : ''}</div>
    ${prereqHtml}
    <p>${t.rule}</p>
    ${t.visual ? '<div id="lesson-vis"></div>' : ''}
    <div class="example"><label>Worked example</label><h3>${t.sample[0]}</h3><p>${t.sample[2]}</p></div>
    <p>Get 3 correct to master this lesson. Enter a fraction, decimal (to 3 places), or expression like <code>sqrt(2)</code> or <code>ln(2)</code>.</p>
    <div class="study-actions">
      <button class="primary" onclick="question()">Start questions ${icon('arrow')}</button>
      ${missing.length && !done(t) ? `<button class="outline compact-out" onclick="lesson(${missing[0].id})">Study ${missing[0].name} first</button>` : ''}
    </div>`);

  if (t.visual) Visuals.mountLessonVisual($('#lesson-vis'), t.visual);
}

function mix() {
  let pool = topics.filter(done);
  if (pool.length < 5) pool = topics.filter(t => Adaptive.isUnlocked(data, t));
  if (pool.length < 5) pool = topics.slice();
  const copy = pool.slice();
  const list = Array.from({ length: 5 }, () => copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  session = { list, index: 0, score: 0, wrong: 0, used: new Set(), earned: 0, mixed: true, label: 'Mixed practice' };
  question();
}

function startWeakSpots() {
  const ids = (data.mistakes || []).map(m => m.id).filter(id => topics[id]);
  if (!ids.length) return mix();
  const list = ids.slice(0, 5).map(id => topics[id]);
  session = { list, index: 0, score: 0, wrong: 0, used: new Set(), earned: 0, mixed: true, label: 'Weak spots drill' };
  question();
}

function clearSprintTimer() {
  if (sprintTimerId) { clearInterval(sprintTimerId); sprintTimerId = null; }
}

function startSprint() {
  let pool = topics.filter(done);
  if (pool.length < 8) pool = topics.filter(t => (t.tier || 1) <= 2);
  session = {
    list: pool,
    index: 0,
    score: 0,
    wrong: 0,
    used: new Set(),
    earned: 0,
    sprint: true,
    endsAt: Date.now() + 120000
  };
  nextSprintQuestion();
  clearSprintTimer();
  sprintTimerId = setInterval(() => {
    if (!session || !session.sprint) { clearSprintTimer(); return; }
    const left = Math.max(0, Math.ceil((session.endsAt - Date.now()) / 1000));
    const el = $('#sprint-clock');
    if (el) el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    if (left <= 0) finishSprint();
  }, 300);
}

function nextSprintQuestion() {
  const s = session;
  const t = s.list[Math.floor(Math.random() * s.list.length)];
  s.currentTopic = t;
  s.q = Adaptive.pickQuestion(t, s.used, 'easy');
  const left = Math.max(0, Math.ceil((s.endsAt - Date.now()) / 1000));
  card(t, `
    <div class="sprint-bar"><span>Solved: <b>${s.score}</b></span><span>Best: <b>${data.sprintBest || 0}</b></span><span class="clock" id="sprint-clock">${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}</span></div>
    <h3>${s.q[0]}</h3>
    <form><input required autocomplete="off" aria-label="Your answer" placeholder="Fast answer…"><button class="primary">Submit</button></form>
    <div id="feedback"></div>`, '2-Minute Fluency Sprint');
  $('form input').focus();
  $('form').onsubmit = e => {
    e.preventDefault();
    const input = $('form input');
    const n = M.evalExpr(input.value);
    if (!Number.isFinite(n)) { input.setCustomValidity('Enter a number, fraction, or math expression.'); input.reportValidity(); input.oninput = () => input.setCustomValidity(''); return; }
    const ok = Math.abs(n - s.q[1]) <= Math.max(0.0005000001, Math.abs(s.q[1]) * 0.002);
    if (ok) {
      s.score++; s.earned += 5;
      data.days[day()] = (data.days[day()] || 0) + 5;
      if (s.score > (data.sprintBest || 0)) data.sprintBest = s.score;
      save();
      nextSprintQuestion();
    } else {
      s.wrong++;
      $('#feedback').innerHTML = `<div class="example wrong"><b>Answer ≈ ${M.fmt(s.q[1], 3)}</b><p>${s.q[2]}</p></div><button class="primary" onclick="nextSprintQuestion()">Next ${icon('arrow')}</button>`;
      $('#feedback button').focus();
    }
  };
}

function finishSprint() {
  clearSprintTimer();
  const s = session;
  session = null;
  main.innerHTML = `<article class="study pad">
    <div class="heading"><label>2-Minute Fluency Sprint</label><button aria-label="Exit" onclick="go('Today')">${icon('close')}</button></div>
    <h2>Time’s up!</h2>
    <div class="stat-strip">
      <div><span>Solved</span><b>${s.score}</b></div>
      <div><span>Personal Best</span><b>${data.sprintBest || 0}</b></div>
      <div><span>XP Earned</span><b>+${s.earned} XP</b></div>
    </div>
    <div class="study-actions">
      <button class="primary" onclick="startSprint()">Run again ${icon('bolt')}</button>
      <button class="outline compact-out" onclick="go('Today')">Back to Today</button>
    </div>
  </article>`;
}

function question() {
  const s = session;
  const t = s.list[s.index];
  // Adaptive difficulty mode inside a lesson
  const mode = s.mixed ? 'normal' : s.score === 0 ? 'easy' : s.score >= 2 || (skill(t).level || 0) >= 2 ? 'hard' : 'normal';
  s.q = Adaptive.pickQuestion(t, s.used, mode);
  s.qStart = Date.now();

  const total = s.mixed ? s.list.length : (s.targetScore || 3);
  const progressText = s.mixed
    ? `${s.label || 'Mixed practice'} · ${s.index + 1} of ${total}`
    : `${s.score} of ${total} correct`;

  // Show remediation banner if learner has missed 2+ in this lesson and has weak prerequisites
  const rem = !s.mixed && s.wrong >= 2 ? Adaptive.getRemediationPrereqs(data, t) : [];
  const remHtml = rem.length ? `
    <div class="rem-banner">
      <b>Adaptive tip:</b> Brushing up on a prerequisite may make this click right away:
      <div class="prereq-chips">${rem.map(r => `<button class="pchip miss" onclick="lesson(${r.topic.id})">${r.topic.name} (${r.reason})</button>`).join('')}</div>
    </div>` : '';

  card(t, `
    <p class="q-prog">${progressText}</p>
    ${remHtml}
    <h3>${s.q[0]}</h3>
    <form>
      <input required autocomplete="off" aria-label="Your answer" placeholder="Your answer (e.g. 3/4, 0.25, sqrt(2))">
      <small>Accepts decimals (3 d.p.), fractions, %, or expressions (sqrt, ln, exp, pi)</small>
      <button class="primary">Check answer</button>
    </form>
    <div class="study-extras">
      <details><summary>Show hint</summary><p>${t.hint || t.rule}</p>${t.hint ? `<p class="hint-sub">${t.rule}</p>` : ''}</details>
      <details><summary>${icon('calc')} Quick calculator</summary>
        <div class="mini-calc">
          <input id="calc-in" placeholder="e.g. (3/4)^2, ln(5), exp(-1/3), sqrt(18)" autocomplete="off">
          <span id="calc-out">= —</span>
        </div>
      </details>
      ${t.visual ? `<details id="q-vis-det"><summary>Interactive visual aid</summary><div id="q-vis"></div></details>` : ''}
    </div>
    <div id="feedback"></div>`);

  const ansInput = $('form input');
  if (ansInput) ansInput.focus();
  $('form').onsubmit = e => { e.preventDefault(); answer(t); };

  const calcIn = $('#calc-in');
  if (calcIn) {
    calcIn.oninput = () => {
      const val = M.evalExpr(calcIn.value);
      $('#calc-out').textContent = Number.isFinite(val) ? `= ${M.fmt(val, 5)}` : '= —';
    };
  }
  const visDet = $('#q-vis-det');
  if (visDet) {
    visDet.ontoggle = () => {
      if (visDet.open && !$('#q-vis').hasChildNodes()) Visuals.mountLessonVisual($('#q-vis'), t.visual);
    };
  }
}

function answer(t) {
  const input = $('form input');
  const raw = input.value.trim();
  const n = M.evalExpr(raw);
  if (!raw || !Number.isFinite(n)) {
    input.setCustomValidity('Enter a number, fraction (e.g. 2/3), or math expression.');
    input.reportValidity();
    input.oninput = () => input.setCustomValidity('');
    return;
  }

  const s = session;
  const expected = s.q[1];
  const tol = Math.max(0.0005000001, Math.abs(expected) * 0.0015);
  const ok = Math.abs(n - expected) <= tol;
  const elapsed = Date.now() - (s.qStart || Date.now());

  input.disabled = true;
  $('form button')?.remove();
  document.querySelectorAll('.study-extras').forEach(el => el.remove());

  if (ok) {
    s.score++;
    s.earned += 10;
    data.days[day()] = (data.days[day()] || 0) + 10;
  } else {
    s.wrong++;
  }
  if (s.mixed) s.index++;

  Adaptive.recordAnswer(data, t, ok, !!s.mixed, elapsed);
  const total = s.mixed ? s.list.length : (s.targetScore || 3);
  const finished = s.mixed ? s.index === total : s.score === total;

  let completionNote = '';
  if (!s.mixed) {
    const rec = data.skills[t.id] ??= {};
    rec.score = s.score;
    if (finished) {
      const info = Adaptive.completeLesson(data, t, s.wrong);
      const newlyUnlocked = (t.unlocks || []).map(id => topics[id]).filter(u => u && !done(u) && Adaptive.isUnlocked(data, u));
      completionNote = `<p class="next-rev">Mastery Level ${info.level}/5 · Next review in ${info.days} day${info.days === 1 ? '' : 's'}.</p>` +
        (newlyUnlocked.length ? `<div class="unlock-box"><b>Newly unlocked:</b><div class="prereq-chips">${newlyUnlocked.slice(0, 4).map(u => `<button class="pchip ok" onclick="lesson(${u.id})">${u.name} →</button>`).join('')}</div></div>` : '');
    }
  } else if (!ok && data.skills[t.id]?.level) {
    data.skills[t.id].due = Date.now();
  }
  save();

  $('#feedback').innerHTML = `
    <div class="example ${ok ? '' : 'wrong'}">
      <b>${ok ? 'Correct · +10 XP' : 'Answer ≈ ' + Number(expected.toFixed(4))}</b>
      <p>${s.q[2]}</p>
    </div>
    ${finished ? `<h3>${s.mixed ? `${s.score} of ${total} correct` : 'Lesson complete'} · +${s.earned} XP</h3>${completionNote}` : ''}
    <button class="primary" onclick="${finished ? 'go(page)' : 'question()'}">${finished ? 'Done' : 'Next question'} ${icon('arrow')}</button>`;
  $('#feedback button').focus();
}

// ============================================================================
// DIAGNOSTIC PLACEMENT ASSESSMENT UI
// ============================================================================
function openDiagnosticIntro(preTrack = null) {
  session = null;
  clearSprintTimer();
  Visuals.clearTimers();
  main.innerHTML = `
    <article class="study pad">
      <div class="heading"><label>Adaptive Placement Diagnostic</label><button aria-label="Exit" onclick="go(page)">${icon('close')}</button></div>
      <h2>Find your exact knowledge frontier</h2>
      <p>Forma adapts each question to your previous answer — jumping upward when you know a concept and crediting its prerequisites, or stepping down to pinpoint where to start.</p>
      <div class="diag-modes">
        <button class="diag-opt ${preTrack === null ? 'rec' : ''}" onclick="startDiagnostic('all')">
          <span class="tile t0">${icon('compass')}</span>
          <div class="grow"><b>Full Placement (All 4 tracks)</b><small>10–16 adaptive questions · ~4 minutes · Places across all ${topics.length} lessons</small></div>
          ${icon('next')}
        </button>
        ${courses.map((c, i) => `
          <button class="diag-opt ${preTrack === i ? 'rec' : ''}" onclick="startDiagnostic(${i})">
            <span class="tile t${i}">${icon(i)}</span>
            <div class="grow"><b>${c} Only</b><small>4–6 adaptive questions · ${groups(i).length} lessons in track</small></div>
            ${icon('next')}
          </button>`).join('')}
      </div>
      <p class="muted-sm">Tip: Never guess — use “I don’t know yet” so your study queue builds the right foundation.</p>
    </article>`;
  window.scrollTo(0, 0);
}

function startDiagnostic(scope) {
  diagSession = Adaptive.createDiagnostic(scope);
  renderDiagnosticStep();
}

function renderDiagnosticStep() {
  const step = Adaptive.nextDiagnosticStep(diagSession);
  if (!step) return finishDiagnostic();

  const pct = Math.min(95, Math.round(((step.overallStep - 1) / step.overallEst) * 100));
  main.innerHTML = `
    <article class="study pad">
      <div class="heading">
        <label>Diagnostic · ${courses[step.track]}</label>
        <button aria-label="Exit" onclick="if(confirm('Exit diagnostic without saving placement?'))go('Today')">${icon('close')}</button>
      </div>
      <div class="diag-bar-wrap"><div class="diag-bar" style="width:${Math.max(8, pct)}%"></div></div>
      <div class="lesson-meta-row">
        <span>Question ${step.overallStep} of ~${step.overallEst}</span>
        ${tierBadge(step.tier)}
        <span class="lv-pill">${step.topic.unit}</span>
      </div>
      <h3>${step.q[0]}</h3>
      <form id="diag-form">
        <input required autocomplete="off" aria-label="Your answer" placeholder="Enter your answer">
        <small>Fraction, decimal to 3 places, or expression (sqrt, ln, exp)</small>
        <div class="study-actions">
          <button class="primary">Submit answer</button>
          <button type="button" class="outline compact-out" id="diag-skip">I don’t know yet</button>
        </div>
      </form>
      <div id="feedback"></div>
    </article>`;
  window.scrollTo(0, 0);
  $('#diag-form input').focus();

  $('#diag-skip').onclick = () => handleDiagnosticOutcome('skip');
  $('#diag-form').onsubmit = e => {
    e.preventDefault();
    const inp = $('#diag-form input');
    const n = M.evalExpr(inp.value);
    if (!inp.value.trim() || !Number.isFinite(n)) {
      inp.setCustomValidity('Enter a number, fraction, or click “I don’t know yet”.');
      inp.reportValidity();
      inp.oninput = () => inp.setCustomValidity('');
      return;
    }
    const expected = step.q[1];
    const tol = Math.max(0.0005000001, Math.abs(expected) * 0.002);
    handleDiagnosticOutcome(Math.abs(n - expected) <= tol ? 'correct' : 'wrong');
  };
}

function handleDiagnosticOutcome(outcome) {
  const q = diagSession.currentQ;
  Adaptive.answerDiagnostic(diagSession, outcome);
  $('#diag-form input').disabled = true;
  document.querySelectorAll('#diag-form button').forEach(b => b.remove());
  const msg = outcome === 'correct'
    ? 'Correct — stepping up difficulty'
    : outcome === 'skip'
      ? `Skipped · Answer ≈ ${M.fmt(q[1], 3)}`
      : `Not quite · Answer ≈ ${M.fmt(q[1], 3)}`;
  $('#feedback').innerHTML = `
    <div class="example ${outcome === 'correct' ? '' : 'wrong'}"><b>${msg}</b><p>${q[2]}</p></div>
    <button class="primary" onclick="renderDiagnosticStep()">Continue ${icon('arrow')}</button>`;
  $('#feedback button').focus();
}

function finishDiagnostic() {
  const report = Adaptive.finalizeDiagnostic(data, diagSession);
  save();
  diagSession = null;
  const totalPlaced = report.results.reduce((s, r) => s + r.placedCount, 0);

  main.innerHTML = `
    <article class="study pad">
      <div class="heading"><label>Placement Complete</label><button aria-label="Exit" onclick="go('Today')">${icon('close')}</button></div>
      <h2>Your personalised frontier is ready</h2>
      <p>You placed out of <b>${totalPlaced}</b> foundational lesson${totalPlaced === 1 ? '' : 's'} with prerequisite credit. Your adaptive study queue now starts right at your optimal challenge level.</p>
      <div class="diag-report-list">
        ${report.results.map(r => `
          <div class="diag-rep-row">
            <span class="tile t${r.track}">${icon(r.track)}</span>
            <div class="grow">
              <b>${courses[r.track]} — ${r.tierLabel}</b>
              <small>${r.correct}/${r.total} diagnostic items correct · ${r.placedCount} lessons credited</small>
            </div>
            ${r.nextTopicId !== null ? `<button class="chip active" onclick="lesson(${r.nextTopicId})">Start next →</button>` : '<span class="lv-pill">Track complete</span>'}
          </div>`).join('')}
      </div>
      <div class="study-actions">
        <button class="primary" onclick="go('Today')">Go to my study queue ${icon('arrow')}</button>
        <button class="outline compact-out" onclick="track=${report.results[0].track};courseView='map';go('Courses')">View knowledge map</button>
      </div>
    </article>`;
  window.scrollTo(0, 0);
}

// ============================================================================
// FORMULA & STATISTICAL REFERENCE SHEET MODAL
// ============================================================================
function openFormulas() {
  modal.classList.add('wide-modal');
  modal.innerHTML = `
    <div class="heading"><h3>Formula & Distribution Sheet</h3><button aria-label="Close" onclick="modal.close()">${icon('close')}</button></div>
    <div class="ref-sections">
      <b>Key Probability Distributions</b>
      <table class="ref-tbl">
        <thead><tr><th>Distribution</th><th>PMF / PDF</th><th>Mean</th><th>Variance</th></tr></thead>
        <tbody>
          <tr><td>Bernoulli(p)</td><td>pˣ(1−p)¹⁻ˣ</td><td>p</td><td>p(1−p)</td></tr>
          <tr><td>Binomial(n, p)</td><td>C(n,k)pᵏ(1−p)ⁿ⁻ᵏ</td><td>np</td><td>np(1−p)</td></tr>
          <tr><td>Geometric(p)</td><td>(1−p)ᵏ⁻¹p</td><td>1/p</td><td>(1−p)/p²</td></tr>
          <tr><td>Poisson(λ)</td><td>e⁻λ λᵏ / k!</td><td>λ</td><td>λ</td></tr>
          <tr><td>Uniform(a, b)</td><td>1/(b−a)</td><td>(a+b)/2</td><td>(b−a)²/12</td></tr>
          <tr><td>Exponential(λ)</td><td>λe⁻λˣ</td><td>1/λ</td><td>1/λ²</td></tr>
          <tr><td>Normal(μ, σ²)</td><td>(σ√2π)⁻¹e^−z²/2</td><td>μ</td><td>σ²</td></tr>
          <tr><td>Gamma(α, rate β)</td><td>βᵅxᵅ⁻¹e⁻ᵝˣ/Γ(α)</td><td>α/β</td><td>α/β²</td></tr>
          <tr><td>Beta(α, β)</td><td>xᵅ⁻¹(1−x)ᵝ⁻¹/B(α,β)</td><td>α/(α+β)</td><td>αβ/[(α+β)²(α+β+1)]</td></tr>
        </tbody>
      </table>
      <b>Critical z* Values & Inference</b>
      <p class="ref-p">90% CI: <code>z* = 1.645</code> · 95% CI: <code>z* = 1.960</code> · 99% CI: <code>z* = 2.576</code><br>
      SE(x̄) = σ/√n · SE(p̂) = √[p(1−p)/n] · OLS slope: b₁ = r(s_y/s_x) · χ² = Σ(O−E)²/E<br>
      Bayes: P(A|B) = P(B|A)P(A)/P(B) · Beta–Binomial Posterior: Beta(α + k, β + n − k)</p>
      <b>Calculus & Linear Algebra</b>
      <p class="ref-p">Power: (xⁿ)′ = nxⁿ⁻¹ · Chain: (f(g))′ = f′(g)g′ · Product: (uv)′ = u′v + uv′<br>
      Geometric sum: A/(1−r) (|r|<1) · det([[a,b],[c,d]]) = ad − bc · λ² − tr(A)λ + det(A) = 0</p>
    </div>`;
  modal.showModal();
  modal.onclose = () => modal.classList.remove('wide-modal');
}

// ============================================================================
// AUTOMATIC CROSS-DEVICE SYNC MODAL
// ============================================================================
function openSyncModal() {
  const st = Sync.getState();
  const isConnected = st.mode !== 'none';
  const syncCode = Sync.createSyncCode(data);
  const pairUrl = isConnected ? Sync.createPairingLink() : '';

  modal.classList.add('wide-modal');
  modal.innerHTML = `
    <div class="heading"><h3>Automatic Cross-Device Sync</h3><button aria-label="Close" onclick="modal.close()">${icon('close')}</button></div>
    <div class="sync-status-card st-${st.status}">
      <div>
        <b>Status: ${st.status === 'synced' ? 'Auto-sync active' : st.status === 'syncing' ? 'Syncing…' : st.status === 'offline' ? 'Offline (changes queued)' : st.status === 'error' ? 'Sync error' : 'Local device only'}</b>
        <small>${st.lastSyncAt ? 'Last synced ' + new Date(st.lastSyncAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : 'Progress automatically merges conflict-free across devices once connected.'}${st.lastError ? ' · ' + st.lastError : ''}</small>
      </div>
      ${isConnected ? `<button class="chip active" onclick="doManualSync()">Sync now</button>` : ''}
    </div>

    ${isConnected ? `
      <b>Connected via ${st.mode === 'gist' ? 'Private GitHub Gist' : 'Custom Sync Endpoint'}</b>
      ${st.gistId ? `<p class="muted-sm">Gist ID: <code>${st.gistId}</code></p>` : ''}
      <div class="sync-pair-box">
        <b>Pair another device (iPhone, iPad, or laptop)</b>
        <p class="muted-sm">Open this private link on your other device to enable automatic two-way sync immediately. Keep this link secret.</p>
        <div class="sync-row">
          <input readonly value="${pairUrl}" id="pair-url">
          <button class="chip active" onclick="copyText('#pair-url', this)">Copy link</button>
        </div>
      </div>
      <div class="study-actions" style="margin-top:14px">
        <button class="outline compact-out" onclick="Sync.disconnect();openSyncModal();renderHeader()">Disconnect cloud sync</button>
      </div>
    ` : `
      <b>Option 1 · Automatic GitHub Gist Sync (Free & Private)</b>
      <p class="muted-sm">Paste a GitHub Personal Access Token with <code>gist</code> permission. Forma automatically creates a private Gist and syncs every change in the background.</p>
      <div class="sync-form">
        <input id="gh-tok" type="password" placeholder="GitHub Token (ghp_… or github_pat_…)" autocomplete="off">
        <input id="gh-gid" placeholder="Existing Gist ID (optional — leave blank to create new)" autocomplete="off">
        <button class="primary" style="margin-top:6px" onclick="handleConnectGist()">Enable automatic Gist sync</button>
      </div>

      <details class="sync-adv">
        <summary>Option 2 · Custom HTTPS JSON Sync Endpoint (Cloudflare KV / Self-Hosted)</summary>
        <div class="sync-form" style="margin-top:10px">
          <input id="ep-url" placeholder="https://your-sync-worker.example.com/forma" autocomplete="off">
          <input id="ep-auth" type="password" placeholder="Authorization header (optional, e.g. Bearer xxx)" autocomplete="off">
          <button class="outline" onclick="handleConnectEndpoint()">Connect custom endpoint</button>
        </div>
      </details>
    `}

    <details class="sync-adv" ${!isConnected ? 'open' : ''}>
      <summary>Option 3 · Instant Sync Code (No account required)</summary>
      <p class="muted-sm" style="margin:8px 0">Copy this compact code and paste it on another device to smart-merge progress without losing work on either device.</p>
      <div class="sync-row">
        <input readonly id="snap-code" value="${syncCode}">
        <button class="chip" onclick="copyText('#snap-code', this)">Copy code</button>
      </div>
      <div class="sync-row" style="margin-top:8px">
        <input id="snap-in" placeholder="Paste FORMA2:… code from another device">
        <button class="chip active" onclick="applySyncCode()">Merge</button>
      </div>
    </details>`;
  modal.showModal();
  modal.onclose = () => modal.classList.remove('wide-modal');
}

async function handleConnectGist() {
  const tok = $('#gh-tok').value.trim(), gid = $('#gh-gid').value.trim();
  if (!tok) return alert('Paste a GitHub token with gist scope first.');
  const ok = await Sync.connectGist(tok, gid);
  openSyncModal();
  renderHeader();
  if (!ok) alert('Could not connect: ' + (Sync.getState().lastError || 'Check token and network.'));
}

async function handleConnectEndpoint() {
  const url = $('#ep-url').value.trim(), auth = $('#ep-auth').value.trim();
  if (!url) return alert('Enter a valid HTTPS endpoint URL.');
  const ok = await Sync.connectEndpoint(url, auth);
  openSyncModal();
  renderHeader();
  if (!ok) alert('Could not connect: ' + (Sync.getState().lastError || 'Check URL and CORS headers.'));
}

async function doManualSync() {
  await Sync.syncNow(true);
  openSyncModal();
  render();
}

function copyText(sel, btn) {
  const el = $(sel);
  if (!el) return;
  el.select();
  navigator.clipboard?.writeText(el.value).catch(() => document.execCommand('copy'));
  const orig = btn.textContent;
  btn.textContent = 'Copied!';
  setTimeout(() => { btn.textContent = orig; }, 1600);
}

function applySyncCode() {
  try {
    const raw = $('#snap-in').value.trim();
    if (!raw) return;
    const remote = Sync.decodeSyncCode(raw);
    data = Sync.mergeProgress(data, remote);
    save();
    modal.close();
    render();
    alert('Progress merged successfully!');
  } catch {
    alert('Could not read that Sync Code. Make sure you copied the full FORMA2:… string.');
  }
}

// ============================================================================
// SETTINGS MODAL (Preserves Export/Import & Goal Select compatibility)
// ============================================================================
function settings() {
  const st = Sync.getState();
  modal.innerHTML = `
    <div class="heading"><h3>Settings</h3><button aria-label="Close" onclick="modal.close()">${icon('close')}</button></div>
    <p>Daily XP goal</p>
    <select id="set-goal" aria-label="Daily XP goal">${[30, 60, 90, 120, 150].map(n => `<option ${data.goal === n ? 'selected' : ''} value="${n}">${n} XP</option>`).join('')}</select>
    <p>Appearance</p>
    <select id="set-theme" aria-label="Appearance">${[['auto', 'System default'], ['light', 'Light (Botanical)'], ['dark', 'Dark (Forest)']].map(([k, l]) => `<option ${(data.theme || 'auto') === k ? 'selected' : ''} value="${k}">${l}</option>`).join('')}</select>
    <p>Study queue focus</p>
    <select id="set-focus" aria-label="Study queue focus">
      <option value="" ${data.focusTrack === null ? 'selected' : ''}>All tracks (balanced)</option>
      ${courses.map((c, i) => `<option value="${i}" ${data.focusTrack === i ? 'selected' : ''}>${c} only</option>`).join('')}
    </select>
    <b>Cross-device sync</b>
    <p class="muted-sm">Status: ${st.mode === 'none' ? 'Not connected (local only)' : `Connected (${st.mode})`}. <button class="link-btn" onclick="modal.close();openSyncModal()">Configure auto-sync →</button></p>
    <b>Transfer progress (JSON)</b>
    <p class="muted-sm">Export a backup file or import one from another device.</p>
    <div class="backup"><button onclick="backup()">Export</button><button onclick="this.nextElementSibling.click()">Import</button><input hidden type="file" accept=".json" onchange="restore(this)"></div>
    <b>Install on iPhone</b>
    <p class="muted-sm">Open the hosted app in Safari, tap Share, then Add to Home Screen.</p>
    <button class="primary" onclick="saveSettings()">Save settings</button>`;
  modal.showModal();
}

function saveSettings() {
  data.goal = Number($('#set-goal').value);
  data.theme = $('#set-theme').value;
  const f = $('#set-focus').value;
  data.focusTrack = f === '' ? null : Number(f);
  applyTheme();
  save();
  modal.close();
  render();
}

function backup() {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify({ forma: 2, data })], { type: 'application/json' }));
  link.download = 'forma-' + day() + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

async function restore(input) {
  if (!input.files.length) return;
  try {
    const file = input.files[0];
    if (file.size > 2000000) throw Error();
    const parsed = JSON.parse(await file.text());
    const { forma, data: source } = parsed;
    if ((forma !== 1 && forma !== 2) || ![30, 60, 90, 120, 150].includes(source.goal)) throw Error();
    const next = {
      goal: source.goal,
      theme: source.theme || data.theme || 'auto',
      focusTrack: source.focusTrack ?? null,
      days: {},
      skills: {},
      mistakes: Array.isArray(source.mistakes) ? source.mistakes.filter(m => m && topics[m.id]).slice(0, 40) : [],
      diagnostic: source.diagnostic || null,
      sprintBest: Number.isSafeInteger(source.sprintBest) ? source.sprintBest : 0,
      updatedAt: Date.now()
    };
    for (const [key, value] of Object.entries(source.days || {})) {
      if (!/^\d{4}-\d{1,2}-\d{1,2}$/.test(key) || !Number.isSafeInteger(value) || value < 0) throw Error();
      next.days[key] = value;
    }
    for (const [key, r] of Object.entries(source.skills || {})) {
      if (!/^\d+$/.test(key) || !topics[key] || ![0, 1, 2].includes(r.score ?? 0) || ![0, 1, 2, 3, 4, 5].includes(r.level ?? 0) || !Number.isSafeInteger(r.due ?? 0)) throw Error();
      next.skills[key] = {
        level: r.level ?? 0,
        score: r.score ?? 0,
        due: r.due ?? 0,
        ease: typeof r.ease === 'number' ? r.ease : 2.3,
        attempts: r.attempts || 0,
        correct: r.correct || 0,
        streak: r.streak || 0,
        placed: !!r.placed,
        lastSeen: r.lastSeen || 0
      };
    }
    if (confirm('Replace progress on this device with this backup?')) {
      localStorage.setItem('forma', JSON.stringify(next));
      data = next;
      session = null;
      applyTheme();
      modal.close();
      render();
      Sync.schedulePush();
    }
  } catch {
    alert('Could not read this backup. Choose a Forma JSON export.');
  }
  input.value = '';
}

// Keyboard shortcuts (Esc to exit study, ? for formulas)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.open && (session || diagSession)) {
    go(page);
  }
});

// Initialize Automatic Cross-Device Sync Engine
Sync.onStatus(() => {
  if (!session && !diagSession) renderHeader();
});
Sync.init({
  getLocalData: () => data,
  onDataMerged: (merged, fromOtherTab) => {
    data = merged;
    localStorage.setItem('forma', JSON.stringify(data));
    applyTheme();
    if (!session && !diagSession) render();
    else if (!fromOtherTab) renderHeader();
  }
});

render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');

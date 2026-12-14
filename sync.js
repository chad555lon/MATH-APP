// Automatic Cross-Device Synchronisation & Conflict-Free Progress Merge Engine
const Sync = (() => {
  const CFG_KEY = 'forma_sync_cfg';
  const GIST_FILE = 'forma-maths-progress.json';

  let cfg = loadCfg();
  let status = cfg.mode === 'none' ? 'local' : (navigator.onLine ? 'synced' : 'offline');
  let lastSyncAt = cfg.lastSyncAt || 0;
  let lastError = '';
  let pushTimer = null;
  let pendingPush = false;
  let isSyncing = false;
  let listeners = [];
  let onDataMerged = null;
  let getLocalData = null;

  const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('forma-sync') : null;

  function loadCfg() {
    try {
      return JSON.parse(localStorage.getItem(CFG_KEY) || 'null') || { mode: 'none', token: '', gistId: '', endpoint: '', authHeader: '', lastSyncAt: 0 };
    } catch {
      return { mode: 'none', token: '', gistId: '', endpoint: '', authHeader: '', lastSyncAt: 0 };
    }
  }

  function saveCfg() {
    localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
  }

  function emit() {
    for (const fn of listeners) fn(getState());
  }

  function getState() {
    return {
      mode: cfg.mode,
      status,
      lastSyncAt,
      lastError,
      pendingPush,
      gistId: cfg.gistId,
      endpoint: cfg.endpoint,
      hasToken: !!cfg.token
    };
  }

  function onStatus(fn) {
    listeners.push(fn);
  }

  // Conflict-free CRDT-style merge of two Forma progress objects
  function mergeProgress(local, remote) {
    if (!remote || typeof remote !== 'object') return local;
    const lTime = local.updatedAt || 0;
    const rTime = remote.updatedAt || 0;
    const newer = rTime > lTime ? remote : local;

    const merged = {
      goal: [30, 60, 90, 120, 150].includes(newer.goal) ? newer.goal : (local.goal || 30),
      theme: newer.theme || local.theme || 'auto',
      focusTrack: newer.focusTrack ?? local.focusTrack ?? null,
      days: {},
      skills: {},
      mistakes: [],
      diagnostic: (remote.diagnostic?.completedAt || 0) > (local.diagnostic?.completedAt || 0)
        ? remote.diagnostic : (local.diagnostic || null),
      sprintBest: Math.max(local.sprintBest || 0, remote.sprintBest || 0),
      updatedAt: Math.max(lTime, rTime)
    };

    // Days XP: take max per day so offline work on separate devices never vanishes
    const allDays = new Set([...Object.keys(local.days || {}), ...Object.keys(remote.days || {})]);
    for (const d of allDays) {
      if (!/^\d{4}-\d{1,2}-\d{1,2}$/.test(d)) continue;
      merged.days[d] = Math.max(Number(local.days?.[d]) || 0, Number(remote.days?.[d]) || 0);
    }

    // Skills: keep highest mastery / latest interaction cleanly
    const allSkills = new Set([...Object.keys(local.skills || {}), ...Object.keys(remote.skills || {})]);
    for (const id of allSkills) {
      if (!topics[id]) continue;
      const a = local.skills?.[id], b = remote.skills?.[id];
      if (!a) { merged.skills[id] = { ...b }; continue; }
      if (!b) { merged.skills[id] = { ...a }; continue; }
      const aLast = a.lastSeen || a.due || 0;
      const bLast = b.lastSeen || b.due || 0;
      const pick = (b.level || 0) > (a.level || 0)
        ? b
        : (a.level || 0) > (b.level || 0)
          ? a
          : (bLast >= aLast ? b : a);
      merged.skills[id] = {
        level: Math.max(a.level || 0, b.level || 0),
        score: pick.score || 0,
        due: pick.due || 0,
        ease: pick.ease || a.ease || b.ease || 2.3,
        attempts: Math.max(a.attempts || 0, b.attempts || 0),
        correct: Math.max(a.correct || 0, b.correct || 0),
        streak: pick.streak || 0,
        placed: !!(a.placed && b.placed),
        lastSeen: Math.max(aLast, bLast)
      };
    }

    // Mistakes union
    const mMap = new Map();
    for (const m of [...(local.mistakes || []), ...(remote.mistakes || [])]) {
      if (m && topics[m.id]) {
        const prev = mMap.get(m.id);
        if (!prev || (m.at || 0) > (prev.at || 0)) mMap.set(m.id, { id: m.id, at: m.at || 0 });
      }
    }
    merged.mistakes = [...mMap.values()].sort((x, y) => y.at - x.at).slice(0, 40);

    return merged;
  }

  // --- Remote Provider I/O ---
  async function fetchRemote() {
    if (cfg.mode === 'gist') {
      if (!cfg.token || !cfg.gistId) return null;
      const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`, {
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          Accept: 'application/vnd.github+json'
        },
        cache: 'no-store'
      });
      if (!res.ok) throw new Error(`GitHub Gist fetch failed (${res.status})`);
      const gist = await res.json();
      const file = gist.files?.[GIST_FILE] || Object.values(gist.files || {})[0];
      if (!file || !file.content) return null;
      const parsed = JSON.parse(file.content);
      return parsed.data || parsed;
    }
    if (cfg.mode === 'endpoint') {
      if (!cfg.endpoint) return null;
      const headers = { Accept: 'application/json' };
      if (cfg.authHeader) headers.Authorization = cfg.authHeader;
      const res = await fetch(cfg.endpoint, { headers, cache: 'no-store' });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`Sync endpoint GET failed (${res.status})`);
      const parsed = await res.json();
      return parsed.data || parsed;
    }
    return null;
  }

  async function pushRemote(payloadData) {
    const bodyObj = { forma: 2, updatedAt: Date.now(), data: payloadData };
    if (cfg.mode === 'gist') {
      if (!cfg.token) throw new Error('Missing GitHub token');
      const headers = {
        Authorization: `Bearer ${cfg.token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json'
      };
      if (!cfg.gistId) {
        const res = await fetch('https://api.github.com/gists', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            description: 'Forma Maths automatic cross-device progress sync',
            public: false,
            files: { [GIST_FILE]: { content: JSON.stringify(bodyObj) } }
          })
        });
        if (!res.ok) throw new Error(`Could not create Gist (${res.status})`);
        const created = await res.json();
        cfg.gistId = created.id;
        saveCfg();
      } else {
        const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify({
            files: { [GIST_FILE]: { content: JSON.stringify(bodyObj) } }
          })
        });
        if (!res.ok) throw new Error(`Could not update Gist (${res.status})`);
      }
      return true;
    }
    if (cfg.mode === 'endpoint') {
      if (!cfg.endpoint) throw new Error('Missing sync URL');
      const headers = { 'Content-Type': 'application/json' };
      if (cfg.authHeader) headers.Authorization = cfg.authHeader;
      const res = await fetch(cfg.endpoint, {
        method: 'PUT',
        headers,
        body: JSON.stringify(bodyObj)
      });
      if (!res.ok) throw new Error(`Sync endpoint PUT failed (${res.status})`);
      return true;
    }
    return false;
  }

  // Full bidirectional sync: pull -> CRDT merge -> push if changed or pending
  async function syncNow(forcePush = false) {
    if (cfg.mode === 'none') {
      status = 'local'; emit(); return false;
    }
    if (!navigator.onLine) {
      status = 'offline';
      if (forcePush) pendingPush = true;
      emit();
      return false;
    }
    if (isSyncing) return false;
    isSyncing = true;
    status = 'syncing';
    lastError = '';
    emit();

    try {
      const local = getLocalData ? getLocalData() : null;
      let merged = local;
      if (cfg.gistId || cfg.mode === 'endpoint') {
        const remote = await fetchRemote();
        if (remote) {
          merged = mergeProgress(local, remote);
          if (onDataMerged) onDataMerged(merged);
        }
      }
      if (merged && (forcePush || pendingPush || !cfg.gistId || (merged.updatedAt || 0) >= (lastSyncAt || 0))) {
        await pushRemote(merged);
      }
      pendingPush = false;
      lastSyncAt = Date.now();
      cfg.lastSyncAt = lastSyncAt;
      saveCfg();
      status = 'synced';
      emit();
      return true;
    } catch (err) {
      lastError = err?.message || 'Sync failed';
      status = 'error';
      if (forcePush) pendingPush = true;
      emit();
      return false;
    } finally {
      isSyncing = false;
    }
  }

  function schedulePush() {
    if (bc) {
      try { bc.postMessage({ type: 'updated', at: Date.now() }); } catch {}
    }
    if (cfg.mode === 'none') return;
    pendingPush = true;
    clearTimeout(pushTimer);
    if (!navigator.onLine) {
      status = 'offline'; emit(); return;
    }
    pushTimer = setTimeout(() => syncNow(true), 1400);
  }

  // Connect a cloud provider and immediately perform initial bidirectional sync
  async function connectGist(token, gistId = '') {
    cfg.mode = 'gist';
    cfg.token = token.trim();
    cfg.gistId = gistId.trim();
    saveCfg();
    return await syncNow(true);
  }

  async function connectEndpoint(endpoint, authHeader = '') {
    cfg.mode = 'endpoint';
    cfg.endpoint = endpoint.trim();
    cfg.authHeader = authHeader.trim();
    saveCfg();
    return await syncNow(true);
  }

  function disconnect() {
    cfg = { mode: 'none', token: '', gistId: '', endpoint: '', authHeader: '', lastSyncAt: 0 };
    saveCfg();
    status = 'local';
    lastError = '';
    pendingPush = false;
    emit();
  }

  // Device Pairing Link (encodes cloud sync config into URL hash for 1-tap pairing on phone/tablet)
  function createPairingLink() {
    if (cfg.mode === 'none') return '';
    const payload = cfg.mode === 'gist'
      ? { m: 'gist', t: cfg.token, g: cfg.gistId }
      : { m: 'endpoint', e: cfg.endpoint, a: cfg.authHeader };
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return location.origin + location.pathname + '#pair=' + b64;
  }

  // Compact Zero-Account Sync Code (encodes progress snapshot directly for instant merge)
  function createSyncCode(dataObj) {
    // Minify skills to [id, level, score, dueDayOffset] for super compact codes
    const min = {
      g: dataObj.goal,
      d: dataObj.days,
      s: Object.entries(dataObj.skills || {}).map(([id, r]) => [Number(id), r.level || 0, r.score || 0, r.due || 0, r.placed ? 1 : 0]),
      b: dataObj.sprintBest || 0,
      u: dataObj.updatedAt || Date.now()
    };
    const json = JSON.stringify(min);
    const b64 = btoa(unescape(encodeURIComponent(json)))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return 'FORMA2:' + b64;
  }

  function decodeSyncCode(code) {
    const clean = code.trim().replace(/^.*#snap=/, '').replace(/^FORMA2:/, '');
    const padded = clean.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((clean.length + 3) % 4);
    const min = JSON.parse(decodeURIComponent(escape(atob(padded))));
    const skills = {};
    for (const row of (min.s || [])) {
      const [id, level, score, due, placed] = row;
      if (topics[id]) skills[id] = { level, score, due, placed: !!placed, lastSeen: min.u || Date.now() };
    }
    return {
      goal: [30, 60, 90, 120, 150].includes(min.g) ? min.g : 30,
      days: min.d || {},
      skills,
      sprintBest: min.b || 0,
      updatedAt: min.u || Date.now()
    };
  }

  // Handle incoming #pair=... or #snap=... URL hash automatically on startup
  async function checkUrlHash() {
    const h = location.hash || '';
    if (h.startsWith('#pair=')) {
      try {
        const raw = h.slice(6);
        const padded = raw.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((raw.length + 3) % 4);
        const p = JSON.parse(decodeURIComponent(escape(atob(padded))));
        history.replaceState(null, '', location.pathname + location.search);
        if (p.m === 'gist' && p.t) {
          await connectGist(p.t, p.g || '');
          return { type: 'paired', mode: 'gist' };
        }
        if (p.m === 'endpoint' && p.e) {
          await connectEndpoint(p.e, p.a || '');
          return { type: 'paired', mode: 'endpoint' };
        }
      } catch (e) {
        lastError = 'Invalid pairing link';
        emit();
      }
    } else if (h.startsWith('#snap=')) {
      try {
        const remote = decodeSyncCode(h);
        history.replaceState(null, '', location.pathname + location.search);
        if (getLocalData && onDataMerged) {
          const merged = mergeProgress(getLocalData(), remote);
          onDataMerged(merged);
          return { type: 'snapshot' };
        }
      } catch {}
    }
    return null;
  }

  function init(hooks) {
    getLocalData = hooks.getLocalData;
    onDataMerged = hooks.onDataMerged;

    // Cross-tab instant sync
    if (bc) {
      bc.onmessage = () => {
        try {
          const latest = JSON.parse(localStorage.getItem('forma') || 'null');
          if (latest && onDataMerged) onDataMerged(latest, true);
        } catch {}
      };
    }
    window.addEventListener('storage', e => {
      if (e.key === 'forma' && e.newValue) {
        try {
          const latest = JSON.parse(e.newValue);
          if (latest && onDataMerged) onDataMerged(latest, true);
        } catch {}
      }
    });

    // Automatic cloud sync triggers: online, visibility focus, and periodic 60s background sync
    window.addEventListener('online', () => {
      if (cfg.mode !== 'none') syncNow(pendingPush);
    });
    window.addEventListener('offline', () => {
      if (cfg.mode !== 'none') { status = 'offline'; emit(); }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && cfg.mode !== 'none') {
        syncNow(pendingPush);
      }
    });
    setInterval(() => {
      if (document.visibilityState === 'visible' && cfg.mode !== 'none' && navigator.onLine) {
        syncNow(pendingPush);
      }
    }, 60000);

    // Check pairing/snapshot links, else run initial pull if connected
    checkUrlHash().then(res => {
      if (!res && cfg.mode !== 'none') syncNow(false);
    });
  }

  return {
    init, getState, onStatus, mergeProgress,
    syncNow, schedulePush, connectGist, connectEndpoint, disconnect,
    createPairingLink, createSyncCode, decodeSyncCode
  };
})();

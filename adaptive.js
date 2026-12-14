// Adaptive Prerequisite Knowledge Graph, Spaced Repetition & Diagnostic Placement Engine
const Adaptive = (() => {
  const DAY_MS = 86400000;
  const BASE_INTERVALS = [0, 1, 3, 7, 16, 35];

  function getSkill(data, id) {
    return (data.skills && data.skills[id]) || {};
  }

  function isDone(data, t) {
    const id = typeof t === 'number' ? t : t.id;
    return !!(getSkill(data, id).level);
  }

  function isDue(data, t) {
    const id = typeof t === 'number' ? t : t.id;
    const s = getSkill(data, id);
    return !!s.level && (s.due || 0) <= Date.now();
  }

  // Transitive prerequisites (ancestors) via BFS
  function getAncestors(topicId) {
    const visited = new Set();
    const q = [...((topics[topicId] && topics[topicId].prereqs) || [])];
    while (q.length) {
      const id = q.shift();
      if (visited.has(id) || !topics[id]) continue;
      visited.add(id);
      for (const p of topics[id].prereqs || []) {
        if (!visited.has(p)) q.push(p);
      }
    }
    return [...visited];
  }

  // Transitive dependents (descendants) via BFS
  function getDescendants(topicId) {
    const visited = new Set();
    const q = [...((topics[topicId] && topics[topicId].unlocks) || [])];
    while (q.length) {
      const id = q.shift();
      if (visited.has(id) || !topics[id]) continue;
      visited.add(id);
      for (const u of topics[id].unlocks || []) {
        if (!visited.has(u)) q.push(u);
      }
    }
    return [...visited];
  }

  function missingPrereqs(data, topic) {
    return (topic.prereqs || [])
      .map(id => topics[id])
      .filter(p => p && !isDone(data, p));
  }

  function isUnlocked(data, topic) {
    return missingPrereqs(data, topic).length === 0;
  }

  // Estimate current memory strength (0..1) using an exponential forgetting curve
  function retention(data, topic) {
    const s = getSkill(data, topic.id);
    if (!s.level) return 0;
    const now = Date.now();
    const ease = s.ease || 2.3;
    const stabilityDays = BASE_INTERVALS[Math.min(5, s.level)] * (ease / 2.3);
    const last = s.lastSeen || ((s.due || now) - stabilityDays * DAY_MS);
    const elapsedDays = Math.max(0, (now - last) / DAY_MS);
    return Math.exp(-elapsedDays / Math.max(0.5, stabilityDays * 1.44));
  }

  // Record a question answer and update adaptive spaced-repetition & implicit prereq credit
  function recordAnswer(data, topic, correct, isMixed = false, elapsedMs = 0) {
    const now = Date.now();
    const rec = (data.skills[topic.id] ??= {});
    rec.attempts = (rec.attempts || 0) + 1;
    if (correct) {
      rec.correct = (rec.correct || 0) + 1;
      rec.streak = (rec.streak || 0) + 1;
    } else {
      rec.streak = 0;
    }
    rec.lastSeen = now;
    if (elapsedMs > 0 && elapsedMs < 300000) {
      rec.avgTimeMs = rec.avgTimeMs ? Math.round(rec.avgTimeMs * 0.7 + elapsedMs * 0.3) : Math.round(elapsedMs);
    }

    // Track mistake log for Weak Spots drill
    data.mistakes ??= [];
    if (!correct) {
      data.mistakes = data.mistakes.filter(m => m.id !== topic.id);
      data.mistakes.unshift({ id: topic.id, at: now });
      if (data.mistakes.length > 40) data.mistakes.length = 40;
    } else if (!isMixed && rec.streak >= 2) {
      data.mistakes = data.mistakes.filter(m => m.id !== topic.id);
    }
    return rec;
  }

  // Called when a lesson (or review) is completed
  function completeLesson(data, topic, wrongCount = 0) {
    const now = Date.now();
    const rec = (data.skills[topic.id] ??= {});
    rec.score = 0;
    rec.placed = false;
    const prevLevel = rec.level || 0;
    const ease = rec.ease || 2.3;

    // Adjust ease based on performance
    const nextEase = wrongCount === 0
      ? Math.min(3.0, ease + 0.15)
      : wrongCount === 1
        ? Math.max(1.5, ease - 0.05)
        : Math.max(1.4, ease - 0.25);

    rec.ease = Number(nextEase.toFixed(2));
    rec.level = Math.min(5, prevLevel + 1);
    const days = Math.max(1, Math.round(BASE_INTERVALS[rec.level] * (rec.ease / 2.3)));
    rec.due = now + days * DAY_MS;
    rec.lastSeen = now;

    // Implicit review credit (FIRe-style) for direct mastered prerequisites
    for (const pid of topic.prereqs || []) {
      const pRec = data.skills[pid];
      if (pRec && pRec.level) {
        const bonusDays = Math.max(1, Math.round(BASE_INTERVALS[pRec.level] * 0.35));
        const baseTime = Math.max(now, pRec.due || now);
        pRec.due = Math.min(now + 45 * DAY_MS, baseTime + bonusDays * DAY_MS);
        pRec.lastSeen = now;
      }
    }

    // If user jumped ahead and passed a locked lesson, softly credit direct prereqs if needed?
    // Keep explicit mastery honest, only grant implicit review to already-mastered prereqs.
    return { days, level: rec.level };
  }

  // Detect weak prerequisites when a learner struggles inside a lesson
  function getRemediationPrereqs(data, topic) {
    const candidates = [];
    for (const pid of topic.prereqs || []) {
      const p = topics[pid];
      if (!p) continue;
      const s = getSkill(data, pid);
      const acc = s.attempts ? (s.correct || 0) / s.attempts : 1;
      if (!s.level || isDue(data, p) || acc < 0.7 || retention(data, p) < 0.5) {
        candidates.push({
          topic: p,
          reason: !s.level ? 'Not completed yet' : isDue(data, p) ? 'Review due' : 'Low accuracy'
        });
      }
    }
    return candidates;
  }

  // Build adaptive Study Queue:
  // 1) Overdue reviews (foundations first, urgency-weighted)
  // 2) Frontier unlocked lessons balanced across tracks & ordered by tier/unit
  function buildQueue(data, focusTrack = null) {
    const dueList = topics
      .filter(t => isDue(data, t) && (focusTrack === null || t.track === focusTrack))
      .sort((a, b) => {
        const ra = retention(data, a), rb = retention(data, b);
        if (Math.abs(ra - rb) > 0.12) return ra - rb; // most forgotten first
        if (a.tier !== b.tier) return a.tier - b.tier; // foundational prereqs first
        return (getSkill(data, a.id).due || 0) - (getSkill(data, b.id).due || 0);
      });

    // Unlocked frontier per track
    const trackOrder = focusTrack !== null ? [focusTrack] : [0, 2, 3, 1];
    const perTrack = {};
    for (const c of trackOrder) {
      perTrack[c] = topics
        .filter(t => t.track === c && !isDone(data, t) && isUnlocked(data, t))
        .sort((a, b) => {
          // In-progress lessons first
          const sa = getSkill(data, a.id).score || 0;
          const sb = getSkill(data, b.id).score || 0;
          if (sa !== sb) return sb - sa;
          if (a.tier !== b.tier) return a.tier - b.tier;
          return a.id - b.id;
        });
    }

    const frontier = [];
    const maxLen = Math.max(...trackOrder.map(c => perTrack[c].length), 0);
    for (let i = 0; i < Math.min(maxLen, 20); i++) {
      for (const c of trackOrder) {
        if (perTrack[c][i]) frontier.push(perTrack[c][i]);
      }
    }

    const combined = [...dueList, ...frontier];
    if (combined.length) return combined;

    // Fallback: any unfinished topic or soonest review
    const remaining = topics.filter(t => !isDone(data, t));
    if (remaining.length) return remaining;
    return topics.slice().sort((a, b) => (getSkill(data, a.id).due || 0) - (getSkill(data, b.id).due || 0));
  }

  // Adaptive parameter selection for question generation
  function pickQuestion(topic, usedSet, difficultyMode = 'normal') {
    const pool = [];
    let aMin = 2, aMax = 8, bMax = 13;
    if (difficultyMode === 'easy') { aMax = 5; bMax = 9; }
    else if (difficultyMode === 'hard') { aMin = 4; aMax = 8; bMax = 13; }

    for (let a = aMin; a <= aMax; a++) {
      for (let b = a + 1; b <= bMax; b++) {
        const q = topic.generate(a, b);
        if (!usedSet.has(q[0])) pool.push(q);
      }
    }
    if (!pool.length) {
      for (let a = 2; a <= 8; a++) {
        for (let b = a + 1; b <= 13; b++) {
          const q = topic.generate(a, b);
          if (!usedSet.has(q[0])) pool.push(q);
        }
      }
    }
    if (!pool.length) {
      usedSet.clear();
      return pickQuestion(topic, usedSet, 'normal');
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    usedSet.add(chosen[0]);
    return chosen;
  }

  // ==========================================================================
  // DIAGNOSTIC PLACEMENT ASSESSMENT ENGINE (Adaptive Staircase per Track)
  // ==========================================================================
  function createDiagnostic(trackScope = 'all') {
    const selectedTracks = trackScope === 'all' ? [0, 1, 2, 3] : [Number(trackScope)];
    const maxPerTrack = trackScope === 'all' ? 4 : 6;

    const trackStates = selectedTracks.map(tr => {
      // Group topics in this track by tier 1..5, prioritizing high-unlock central topics
      const byTier = { 1: [], 2: [], 3: [], 4: [], 5: [] };
      for (const t of topics) {
        if (t.track === tr) {
          const k = Math.min(5, Math.max(1, t.tier || 1));
          byTier[k].push(t);
        }
      }
      for (let k = 1; k <= 5; k++) {
        byTier[k].sort((a, b) => (b.unlocks.length - a.unlocks.length) || (a.id - b.id));
      }
      return {
        track: tr,
        byTier,
        usedIds: new Set(),
        low: 0,      // highest confirmed mastered tier (0 = none)
        high: 6,     // lowest confirmed unmastered tier (6 = above max)
        currentTier: 2,
        asked: 0,
        maxQ: maxPerTrack,
        correctIds: [],
        missedIds: [],
        history: [],
        done: false
      };
    });

    return {
      scope: trackScope,
      trackStates,
      activeIdx: 0,
      totalAsked: 0,
      maxTotal: selectedTracks.length * maxPerTrack,
      currentTopic: null,
      currentQ: null,
      startedAt: Date.now()
    };
  }

  function nextDiagnosticStep(diag) {
    // Advance to next unfinished track
    while (diag.activeIdx < diag.trackStates.length && diag.trackStates[diag.activeIdx].done) {
      diag.activeIdx++;
    }
    if (diag.activeIdx >= diag.trackStates.length) return null;

    const st = diag.trackStates[diag.activeIdx];
    // Pick an unused topic at st.currentTier (or closest available tier inside (low, high))
    let topic = null;
    const candidateTiers = [st.currentTier];
    for (let d = 1; d <= 4; d++) {
      if (st.currentTier + d < st.high && st.currentTier + d <= 5) candidateTiers.push(st.currentTier + d);
      if (st.currentTier - d > st.low && st.currentTier - d >= 1) candidateTiers.push(st.currentTier - d);
    }
    for (const tier of candidateTiers) {
      const list = (st.byTier[tier] || []).filter(t => !st.usedIds.has(t.id));
      if (list.length) {
        // Pick from top few representative topics for slight variety
        topic = list[Math.floor(Math.random() * Math.min(3, list.length))];
        break;
      }
    }
    if (!topic) {
      st.done = true;
      return nextDiagnosticStep(diag);
    }

    st.usedIds.add(topic.id);
    const q = pickQuestion(topic, new Set(), 'normal');
    diag.currentTopic = topic;
    diag.currentQ = q;
    diag.questionStartedAt = Date.now();
    return {
      topic,
      q,
      track: st.track,
      tier: topic.tier,
      trackProgress: st.asked + 1,
      trackMax: st.maxQ,
      overallStep: diag.totalAsked + 1,
      overallEst: diag.maxTotal
    };
  }

  function answerDiagnostic(diag, outcome) {
    // outcome: 'correct' | 'wrong' | 'skip'
    const st = diag.trackStates[diag.activeIdx];
    const topic = diag.currentTopic;
    const tier = topic.tier || 1;
    st.asked++;
    diag.totalAsked++;
    st.history.push({ id: topic.id, name: topic.name, tier, outcome });

    if (outcome === 'correct') {
      st.correctIds.push(topic.id);
      st.low = Math.max(st.low, tier);
      // Jump up smoothly toward upper bound
      if (st.high - st.low <= 1) {
        st.done = true;
      } else {
        st.currentTier = Math.min(5, Math.ceil((st.low + Math.min(5, st.high - 1)) / 2));
        if (st.currentTier <= st.low) st.currentTier = Math.min(5, st.low + 1);
      }
    } else {
      st.missedIds.push(topic.id);
      st.high = Math.min(st.high, tier);
      if (st.high - st.low <= 1) {
        st.done = true;
      } else {
        st.currentTier = Math.max(1, Math.floor((Math.max(1, st.low + 1) + st.high) / 2));
        if (st.currentTier >= st.high) st.currentTier = Math.max(1, st.high - 1);
      }
    }

    if (st.asked >= st.maxQ || (st.low >= 5) || (st.high <= 1)) {
      st.done = true;
    }
    return {
      outcome,
      topic,
      trackDone: st.done
    };
  }

  function finalizeDiagnostic(data, diag) {
    const now = Date.now();
    const results = [];

    for (const st of diag.trackStates) {
      const placedSet = new Set();
      // 1) Credit all topics in this track with tier <= st.low (excluding missed topics & their descendants)
      const blocked = new Set();
      for (const mid of st.missedIds) {
        blocked.add(mid);
        for (const d of getDescendants(mid)) blocked.add(d);
      }

      for (const t of topics) {
        if (t.track === st.track && t.tier <= st.low && !blocked.has(t.id)) {
          placedSet.add(t.id);
        }
      }
      // 2) Credit every correctly answered topic AND its transitive prerequisites
      for (const cid of st.correctIds) {
        placedSet.add(cid);
        for (const anc of getAncestors(cid)) {
          if (!blocked.has(anc)) placedSet.add(anc);
        }
      }

      // Apply placement credit to data.skills with staggered review dates (3–14 days out)
      let newlyPlaced = 0;
      let idx = 0;
      for (const id of placedSet) {
        const existing = data.skills[id];
        if (!existing || !existing.level) {
          const staggerDays = 3 + (idx++ % 12);
          data.skills[id] = {
            level: 1,
            score: 0,
            due: now + staggerDays * DAY_MS,
            ease: 2.3,
            placed: true,
            lastSeen: now,
            attempts: existing?.attempts || 0,
            correct: existing?.correct || 0
          };
          newlyPlaced++;
        }
      }

      // Find recommended starting frontier lesson in this track
      const trackFrontier = topics
        .filter(t => t.track === st.track && !isDone(data, t) && isUnlocked(data, t))
        .sort((a, b) => (a.tier - b.tier) || (a.id - b.id));

      const tierLabels = ['Foundations', 'Developing', 'Intermediate', 'Proficient', 'Advanced', 'Mastery'];
      results.push({
        track: st.track,
        placedTier: st.low,
        tierLabel: tierLabels[Math.min(5, st.low)],
        placedCount: placedSet.size,
        newlyPlaced,
        correct: st.correctIds.length,
        total: st.asked,
        nextTopicId: trackFrontier[0]?.id ?? null,
        history: st.history
      });
    }

    data.diagnostic = {
      completedAt: now,
      scope: diag.scope,
      results
    };
    return data.diagnostic;
  }

  return {
    getSkill, isDone, isDue, getAncestors, getDescendants,
    missingPrereqs, isUnlocked, retention,
    recordAnswer, completeLesson, getRemediationPrereqs,
    buildQueue, pickQuestion,
    createDiagnostic, nextDiagnosticStep, answerDiagnostic, finalizeDiagnostic
  };
})();

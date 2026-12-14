// Interactive Graphs, Lesson Visualizers & Statistical Simulations Lab
const Visuals = (() => {
  const { fmt, normPDF, normCDF, tPDF, tCDF, chi2PDF, chi2CDF, gammaPDF, gammaCDF, betaPDF, betaCDF, expPDF, expCDF, binomPMF, binomCDF, poisPMF, poisCDF, ols, randNorm, evalExpr } = M;

  // Clean timer tracking so switching tabs never leaks animations
  let activeIntervals = [];
  function clearTimers() {
    for (const id of activeIntervals) clearInterval(id);
    activeIntervals = [];
  }
  function addTimer(fn, ms) {
    const id = setInterval(fn, ms);
    activeIntervals.push(id);
    return id;
  }

  // Helper: SVG polyline path from points
  function poly(pts) {
    return pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  }

  // ==========================================================================
  // 1) EMBEDDED LESSON VISUALIZERS (Compact, interactive SVG + sliders)
  // ==========================================================================
  function mountLessonVisual(container, kind) {
    if (!container || !kind) return;
    clearTimers();

    if (kind === 'normal' || kind === 'clt') {
      let mu = 0, sd = 1, z = 1.2;
      const draw = () => {
        const W = 440, H = 185, padL = 28, padR = 16, padT = 16, padB = 28;
        const xMin = -4, xMax = 4;
        const sx = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
        const maxY = Math.max(0.42, normPDF(mu, mu, sd) * 1.15);
        const sy = y => H - padB - (y / maxY) * (H - padT - padB);
        const curve = [], shade = [];
        const xVal = mu + z * sd;
        for (let i = 0; i <= 140; i++) {
          const x = xMin + (i / 140) * (xMax - xMin);
          const y = normPDF(x, mu, sd);
          curve.push([sx(x), sy(y)]);
          if (x <= xVal) shade.push([sx(x), sy(y)]);
        }
        const areaPts = shade.length ? [[shade[0][0], sy(0)], ...shade, [shade[shade.length - 1][0], sy(0)]] : [];
        const prob = normCDF(xVal, mu, sd);
        container.innerHTML = `
          <div class="vis-box">
            <div class="vis-head"><b>Interactive Normal Distribution</b><span class="vis-stat">P(X ≤ ${fmt(xVal, 2)}) = ${fmt(prob, 4)} · z = ${fmt(z, 2)}</span></div>
            <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
              <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="var(--line)" stroke-width="1.5"/>
              ${[-3, -2, -1, 0, 1, 2, 3].map(t => `<line x1="${sx(t)}" y1="${sy(0)}" x2="${sx(t)}" y2="${sy(0) + 4}" stroke="var(--muted)"/><text x="${sx(t)}" y="${H - 8}" text-anchor="middle" class="vis-lbl">${t}</text>`).join('')}
              ${areaPts.length ? `<polygon points="${poly(areaPts)}" fill="var(--green)" opacity="0.22"/>` : ''}
              <polyline points="${poly(curve)}" fill="none" stroke="var(--green)" stroke-width="2.3"/>
              <line x1="${sx(xVal)}" y1="${sy(0)}" x2="${sx(xVal)}" y2="${sy(normPDF(xVal, mu, sd))}" stroke="#c2571a" stroke-width="2" stroke-dasharray="4 3"/>
              <circle cx="${sx(xVal)}" cy="${sy(normPDF(xVal, mu, sd))}" r="4.5" fill="#c2571a"/>
            </svg>
            <div class="vis-ctrls">
              <label>μ = ${fmt(mu, 1)}<input type="range" min="-2" max="2" step="0.2" value="${mu}" data-k="mu"></label>
              <label>σ = ${fmt(sd, 2)}<input type="range" min="0.4" max="2" step="0.1" value="${sd}" data-k="sd"></label>
              <label>z = ${fmt(z, 2)}<input type="range" min="-3" max="3" step="0.1" value="${z}" data-k="z"></label>
            </div>
          </div>`;
        container.querySelectorAll('input').forEach(inp => inp.oninput = e => {
          const k = e.target.dataset.k, v = Number(e.target.value);
          if (k === 'mu') mu = v; else if (k === 'sd') sd = v; else z = v;
          draw();
        });
      };
      draw();
      return;
    }

    if (kind === 'binomial' || kind === 'poisson') {
      let n = 12, p = 0.4, lam = 4;
      const isBin = kind === 'binomial';
      const draw = () => {
        const W = 440, H = 185, padL = 32, padR = 14, padT = 16, padB = 28;
        const maxK = isBin ? n : Math.max(12, Math.ceil(lam + 4 * Math.sqrt(lam)));
        const vals = [];
        for (let k = 0; k <= maxK; k++) vals.push(isBin ? binomPMF(k, n, p) : poisPMF(k, lam));
        const maxP = Math.max(...vals, 0.05) * 1.15;
        const barW = (W - padL - padR) / (maxK + 1);
        const meanV = isBin ? n * p : lam;
        const sdV = isBin ? Math.sqrt(n * p * (1 - p)) : Math.sqrt(lam);
        const bars = vals.map((v, k) => {
          const bh = (v / maxP) * (H - padT - padB);
          const x = padL + k * barW + barW * 0.14;
          const y = H - padB - bh;
          const showLbl = maxK <= 15 || k % 2 === 0;
          return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(3, barW * 0.72).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="var(--green)" opacity="0.8"><title>k=${k}: P=${v.toFixed(4)}</title></rect>` +
            (showLbl ? `<text x="${(x + barW * 0.36).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="vis-lbl">${k}</text>` : '');
        }).join('');
        container.innerHTML = `
          <div class="vis-box">
            <div class="vis-head"><b>${isBin ? `Binomial(${n}, ${fmt(p, 2)})` : `Poisson(λ = ${fmt(lam, 1)})`} PMF</b><span class="vis-stat">E[X] = ${fmt(meanV, 2)} · SD = ${fmt(sdV, 2)}</span></div>
            <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
              <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--line)" stroke-width="1.5"/>
              ${bars}
            </svg>
            <div class="vis-ctrls">
              ${isBin
                ? `<label>n = ${n}<input type="range" min="3" max="25" step="1" value="${n}" data-k="n"></label><label>p = ${fmt(p, 2)}<input type="range" min="0.05" max="0.95" step="0.05" value="${p}" data-k="p"></label>`
                : `<label>λ = ${fmt(lam, 1)}<input type="range" min="0.5" max="12" step="0.5" value="${lam}" data-k="lam"></label>`}
            </div>
          </div>`;
        container.querySelectorAll('input').forEach(inp => inp.oninput = e => {
          const k = e.target.dataset.k, v = Number(e.target.value);
          if (k === 'n') n = v; else if (k === 'p') p = v; else lam = v;
          draw();
        });
      };
      draw();
      return;
    }

    if (kind === 'bayes') {
      let prev = 0.15, sens = 0.9, fpr = 0.1;
      const draw = () => {
        const tp = prev * sens, fn = prev * (1 - sens), fp = (1 - prev) * fpr, tn = (1 - prev) * (1 - fpr);
        const ppv = tp / (tp + fp);
        const W = 440, H = 148, pad = 16, bw = W - 2 * pad, bh = H - 36;
        const wD = bw * prev, wH = bw - wD;
        const hTP = bh * sens, hFP = bh * fpr;
        container.innerHTML = `
          <div class="vis-box">
            <div class="vis-head"><b>Bayes’ Theorem Area Diagram</b><span class="vis-stat">Posterior P(H | +) = ${fmt(ppv * 100, 1)}%</span></div>
            <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
              <rect x="${pad}" y="12" width="${wD}" height="${hTP}" fill="#105540" opacity="0.85"/>
              <rect x="${pad}" y="${12 + hTP}" width="${wD}" height="${bh - hTP}" fill="#90b8a6" opacity="0.45"/>
              <rect x="${pad + wD}" y="12" width="${wH}" height="${hFP}" fill="#d97724" opacity="0.78"/>
              <rect x="${pad + wD}" y="${12 + hFP}" width="${wH}" height="${bh - hFP}" fill="#e5ece8"/>
              <text x="${pad + wD / 2}" y="${H - 6}" text-anchor="middle" class="vis-lbl">Prior ${Math.round(prev * 100)}%</text>
              <text x="${pad + wD + wH / 2}" y="${H - 6}" text-anchor="middle" class="vis-lbl">Complement ${Math.round((1 - prev) * 100)}%</text>
            </svg>
            <div class="vis-legend"><span><i style="background:#105540"></i>True + (${fmt(tp * 100, 1)}%)</span><span><i style="background:#d97724"></i>False + (${fmt(fp * 100, 1)}%)</span><span><i style="background:#90b8a6"></i>False − (${fmt(fn * 100, 1)}%)</span></div>
            <div class="vis-ctrls">
              <label>Prior ${Math.round(prev * 100)}%<input type="range" min="0.02" max="0.6" step="0.02" value="${prev}" data-k="prev"></label>
              <label>Sens ${Math.round(sens * 100)}%<input type="range" min="0.5" max="0.99" step="0.01" value="${sens}" data-k="sens"></label>
              <label>FPR ${Math.round(fpr * 100)}%<input type="range" min="0.01" max="0.4" step="0.01" value="${fpr}" data-k="fpr"></label>
            </div>
          </div>`;
        container.querySelectorAll('input').forEach(inp => inp.oninput = e => {
          const k = e.target.dataset.k, v = Number(e.target.value);
          if (k === 'prev') prev = v; else if (k === 'sens') sens = v; else fpr = v;
          draw();
        });
      };
      draw();
      return;
    }

    if (kind === 'quadratic' || kind === 'derivative' || kind === 'integral') {
      let p1 = kind === 'quadratic' ? 1 : 1.5, p2 = kind === 'quadratic' ? 4 : 3.5;
      const draw = () => {
        const W = 440, H = 180, padL = 30, padR = 16, padT = 16, padB = 26;
        const xMin = -1, xMax = 6, yMin = -4, yMax = 10;
        const sx = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
        const sy = y => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);
        const fn = kind === 'quadratic'
          ? x => (x - p1) * (x - p2)
          : x => 0.45 * x * x - 0.8 * x + 1.2;
        const df = x => 0.9 * x - 0.8;
        const pts = [];
        for (let i = 0; i <= 100; i++) {
          const x = xMin + (i / 100) * (xMax - xMin);
          const y = Math.max(yMin - 1, Math.min(yMax + 1, fn(x)));
          pts.push([sx(x), sy(y)]);
        }
        let extra = '', stat = '', ctrls = '';
        if (kind === 'quadratic') {
          const vx = (p1 + p2) / 2, vy = fn(vx);
          stat = `Roots: ${fmt(p1, 1)}, ${fmt(p2, 1)} · Vertex: (${fmt(vx, 2)}, ${fmt(vy, 2)})`;
          extra = `<circle cx="${sx(p1)}" cy="${sy(0)}" r="4.5" fill="#c2571a"/><circle cx="${sx(p2)}" cy="${sy(0)}" r="4.5" fill="#c2571a"/><circle cx="${sx(vx)}" cy="${sy(vy)}" r="4" fill="#105540"/>`;
          ctrls = `<label>Root r₁ = ${fmt(p1, 1)}<input type="range" min="0" max="5" step="0.5" value="${p1}" data-k="p1"></label><label>Root r₂ = ${fmt(p2, 1)}<input type="range" min="0" max="5" step="0.5" value="${p2}" data-k="p2"></label>`;
        } else if (kind === 'derivative') {
          const x0 = p1, y0 = fn(x0), m = df(x0);
          stat = `x₀ = ${fmt(x0, 2)} · f(x₀) = ${fmt(y0, 2)} · Slope f′(x₀) = ${fmt(m, 2)}`;
          extra = `<line x1="${sx(x0 - 1.5)}" y1="${sy(y0 - 1.5 * m)}" x2="${sx(x0 + 1.5)}" y2="${sy(y0 + 1.5 * m)}" stroke="#c2571a" stroke-width="2"/><circle cx="${sx(x0)}" cy="${sy(y0)}" r="4.5" fill="#c2571a"/>`;
          ctrls = `<label>Point x₀ = ${fmt(x0, 2)}<input type="range" min="0" max="5" step="0.2" value="${x0}" data-k="p1"></label>`;
        } else {
          const a = Math.min(p1, p2), b = Math.max(p1, p2);
          const shade = [];
          for (let i = 0; i <= 50; i++) {
            const x = a + (i / 50) * (b - a);
            shade.push([sx(x), sy(fn(x))]);
          }
          const F = x => 0.15 * x ** 3 - 0.4 * x ** 2 + 1.2 * x;
          const area = F(b) - F(a);
          stat = `∫[${fmt(a, 1)}, ${fmt(b, 1)}] f(x) dx = ${fmt(area, 3)}`;
          extra = `<polygon points="${poly([[sx(a), sy(0)], ...shade, [sx(b), sy(0)]])}" fill="var(--green)" opacity="0.24"/>`;
          ctrls = `<label>Lower a = ${fmt(a, 1)}<input type="range" min="0" max="4.5" step="0.25" value="${p1}" data-k="p1"></label><label>Upper b = ${fmt(b, 1)}<input type="range" min="0.5" max="5.5" step="0.25" value="${p2}" data-k="p2"></label>`;
        }
        container.innerHTML = `
          <div class="vis-box">
            <div class="vis-head"><b>${kind === 'quadratic' ? 'Parabola & Roots' : kind === 'derivative' ? 'Tangent Line & Derivative' : 'Definite Integral Area'}</b><span class="vis-stat">${stat}</span></div>
            <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
              <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="var(--line)" stroke-width="1.5"/>
              <line x1="${sx(0)}" y1="${padT}" x2="${sx(0)}" y2="${H - padB}" stroke="var(--line)" stroke-width="1.5"/>
              ${extra}
              <polyline points="${poly(pts)}" fill="none" stroke="var(--green)" stroke-width="2.3"/>
            </svg>
            <div class="vis-ctrls">${ctrls}</div>
          </div>`;
        container.querySelectorAll('input').forEach(inp => inp.oninput = e => {
          const k = e.target.dataset.k, v = Number(e.target.value);
          if (k === 'p1') p1 = v; else p2 = v;
          draw();
        });
      };
      draw();
      return;
    }

    if (kind === 'beta' || kind === 'exponential') {
      let a = kind === 'beta' ? 3 : 1.2, b = 3;
      const isBeta = kind === 'beta';
      const draw = () => {
        const W = 440, H = 180, padL = 28, padR = 16, padT = 16, padB = 26;
        const xMax = isBeta ? 1 : 6;
        const pts = [];
        let maxY = 0.5;
        for (let i = 1; i <= 119; i++) {
          const x = (i / 120) * xMax;
          const y = isBeta ? betaPDF(x, a, b) : expPDF(x, a);
          if (Number.isFinite(y)) maxY = Math.max(maxY, y);
        }
        maxY *= 1.15;
        const sx = x => padL + (x / xMax) * (W - padL - padR);
        const sy = y => H - padB - (Math.min(maxY, y) / maxY) * (H - padT - padB);
        for (let i = 1; i <= 119; i++) {
          const x = (i / 120) * xMax;
          pts.push([sx(x), sy(isBeta ? betaPDF(x, a, b) : expPDF(x, a))]);
        }
        const meanV = isBeta ? a / (a + b) : 1 / a;
        container.innerHTML = `
          <div class="vis-box">
            <div class="vis-head"><b>${isBeta ? `Beta(α=${a}, β=${b})` : `Exponential(λ=${fmt(a, 1)})`} PDF</b><span class="vis-stat">Mean = ${fmt(meanV, 3)}</span></div>
            <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
              <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="var(--line)" stroke-width="1.5"/>
              <polygon points="${poly([[pts[0][0], sy(0)], ...pts, [pts[pts.length - 1][0], sy(0)]])}" fill="var(--green)" opacity="0.18"/>
              <polyline points="${poly(pts)}" fill="none" stroke="var(--green)" stroke-width="2.3"/>
              <line x1="${sx(meanV)}" y1="${sy(0)}" x2="${sx(meanV)}" y2="${padT}" stroke="#c2571a" stroke-dasharray="4 3" stroke-width="1.8"/>
            </svg>
            <div class="vis-ctrls">
              ${isBeta
                ? `<label>α = ${a}<input type="range" min="1" max="12" step="1" value="${a}" data-k="a"></label><label>β = ${b}<input type="range" min="1" max="12" step="1" value="${b}" data-k="b"></label>`
                : `<label>Rate λ = ${fmt(a, 1)}<input type="range" min="0.3" max="3" step="0.1" value="${a}" data-k="a"></label>`}
            </div>
          </div>`;
        container.querySelectorAll('input').forEach(inp => inp.oninput = e => {
          if (e.target.dataset.k === 'a') a = Number(e.target.value); else b = Number(e.target.value);
          draw();
        });
      };
      draw();
      return;
    }

    if (kind === 'regression') {
      let slope = 0.8, noise = 0.6;
      const baseX = [1, 1.8, 2.5, 3.2, 4, 4.7, 5.5, 6.2, 7, 7.8];
      const baseE = [0.6, -0.8, 0.4, -0.5, 0.9, -0.7, 0.3, -0.9, 0.7, -0.4];
      const draw = () => {
        const ys = baseX.map((x, i) => 1.5 + slope * x + noise * baseE[i]);
        const fit = ols(baseX, ys);
        const W = 440, H = 180, padL = 28, padR = 16, padT = 16, padB = 24;
        const sx = x => padL + (x / 9) * (W - padL - padR);
        const sy = y => H - padB - ((y + 1) / 11) * (H - padT - padB);
        const dots = baseX.map((x, i) => {
          const yhat = fit.intercept + fit.slope * x;
          return `<line x1="${sx(x)}" y1="${sy(ys[i])}" x2="${sx(x)}" y2="${sy(yhat)}" stroke="#d97724" stroke-width="1.3" opacity="0.7"/><circle cx="${sx(x)}" cy="${sy(ys[i])}" r="4" fill="#105540"/>`;
        }).join('');
        container.innerHTML = `
          <div class="vis-box">
            <div class="vis-head"><b>OLS Regression & Residuals</b><span class="vis-stat">r = ${fmt(fit.r, 3)} · R² = ${fmt(fit.r2, 3)} · ŷ = ${fmt(fit.intercept, 2)} + ${fmt(fit.slope, 2)}x</span></div>
            <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
              <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--line)" stroke-width="1.5"/>
              <line x1="${sx(0.5)}" y1="${sy(fit.intercept + fit.slope * 0.5)}" x2="${sx(8.5)}" y2="${sy(fit.intercept + fit.slope * 8.5)}" stroke="#105540" stroke-width="2.2"/>
              ${dots}
            </svg>
            <div class="vis-ctrls">
              <label>Slope = ${fmt(slope, 2)}<input type="range" min="-0.6" max="1.2" step="0.1" value="${slope}" data-k="s"></label>
              <label>Noise = ${fmt(noise, 1)}<input type="range" min="0" max="2.5" step="0.2" value="${noise}" data-k="n"></label>
            </div>
          </div>`;
        container.querySelectorAll('input').forEach(inp => inp.oninput = e => {
          if (e.target.dataset.k === 's') slope = Number(e.target.value); else noise = Number(e.target.value);
          draw();
        });
      };
      draw();
      return;
    }

    if (kind === 'hypothesis') {
      let shift = 2.0, alpha = 0.05;
      const draw = () => {
        const W = 440, H = 180, padL = 24, padR = 16, padT = 16, padB = 26;
        const xMin = -3.5, xMax = 6.5;
        const sx = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
        const sy = y => H - padB - (y / 0.45) * (H - padT - padB);
        const zCrit = M.normInv(1 - alpha);
        const power = 1 - normCDF(zCrit - shift);
        const c0 = [], c1 = [], alphaPoly = [], pwrPoly = [];
        for (let i = 0; i <= 140; i++) {
          const x = xMin + (i / 140) * (xMax - xMin);
          const y0 = normPDF(x, 0, 1), y1 = normPDF(x, shift, 1);
          c0.push([sx(x), sy(y0)]);
          c1.push([sx(x), sy(y1)]);
          if (x >= zCrit) {
            alphaPoly.push([sx(x), sy(y0)]);
            pwrPoly.push([sx(x), sy(y1)]);
          }
        }
        container.innerHTML = `
          <div class="vis-box">
            <div class="vis-head"><b>H₀ vs H₁ · Significance & Power</b><span class="vis-stat">α = ${alpha} · Power (1−β) = ${fmt(power * 100, 1)}%</span></div>
            <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
              <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="var(--line)" stroke-width="1.5"/>
              ${pwrPoly.length ? `<polygon points="${poly([[pwrPoly[0][0], sy(0)], ...pwrPoly, [pwrPoly[pwrPoly.length - 1][0], sy(0)]])}" fill="#105540" opacity="0.22"/>` : ''}
              ${alphaPoly.length ? `<polygon points="${poly([[alphaPoly[0][0], sy(0)], ...alphaPoly, [alphaPoly[alphaPoly.length - 1][0], sy(0)]])}" fill="#c2571a" opacity="0.38"/>` : ''}
              <polyline points="${poly(c0)}" fill="none" stroke="#65716b" stroke-width="2"/>
              <polyline points="${poly(c1)}" fill="none" stroke="#105540" stroke-width="2.2"/>
              <line x1="${sx(zCrit)}" y1="${sy(0)}" x2="${sx(zCrit)}" y2="${padT}" stroke="#c2571a" stroke-dasharray="4 3" stroke-width="1.8"/>
            </svg>
            <div class="vis-ctrls">
              <label>Effect shift δ/SE = ${fmt(shift, 1)}<input type="range" min="0.5" max="4" step="0.2" value="${shift}" data-k="s"></label>
              <label>α = ${alpha}<input type="range" min="0.01" max="0.15" step="0.01" value="${alpha}" data-k="a"></label>
            </div>
          </div>`;
        container.querySelectorAll('input').forEach(inp => inp.oninput = e => {
          if (e.target.dataset.k === 's') shift = Number(e.target.value); else alpha = Number(e.target.value);
          draw();
        });
      };
      draw();
      return;
    }

    if (kind === 'matrix' || kind === 'trig' || kind === 'ellipse' || kind === 'polar' || kind === 'series' || kind === 'markov') {
      let a = kind === 'markov' ? 0.3 : kind === 'series' ? 0.5 : 2;
      let b = kind === 'markov' ? 0.5 : 1.2;
      const draw = () => {
        const W = 440, H = 172;
        if (kind === 'markov') {
          const pi0 = b / (a + b), pi1 = a / (a + b);
          container.innerHTML = `
            <div class="vis-box">
              <div class="vis-head"><b>2-State Markov Chain</b><span class="vis-stat">Stationary: π₀ = ${fmt(pi0, 3)}, π₁ = ${fmt(pi1, 3)}</span></div>
              <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
                <path d="M145 68 Q220 26 295 68" fill="none" stroke="#105540" stroke-width="2"/>
                <path d="M295 104 Q220 146 145 104" fill="none" stroke="#c2571a" stroke-width="2"/>
                <circle cx="120" cy="86" r="30" fill="#e5f2e8" stroke="#105540" stroke-width="2"/>
                <circle cx="320" cy="86" r="30" fill="#ffedd7" stroke="#c2571a" stroke-width="2"/>
                <text x="120" y="83" text-anchor="middle" font-weight="700" font-size="14" fill="#105540">State 0</text>
                <text x="120" y="99" text-anchor="middle" font-size="11" fill="#105540">${Math.round(pi0 * 100)}%</text>
                <text x="320" y="83" text-anchor="middle" font-weight="700" font-size="14" fill="#a85a17">State 1</text>
                <text x="320" y="99" text-anchor="middle" font-size="11" fill="#a85a17">${Math.round(pi1 * 100)}%</text>
                <text x="220" y="38" text-anchor="middle" class="vis-lbl">p = ${fmt(a, 2)} →</text>
                <text x="220" y="142" text-anchor="middle" class="vis-lbl">← q = ${fmt(b, 2)}</text>
              </svg>
              <div class="vis-ctrls">
                <label>p = P(0→1) = ${fmt(a, 2)}<input type="range" min="0.05" max="0.95" step="0.05" value="${a}" data-k="a"></label>
                <label>q = P(1→0) = ${fmt(b, 2)}<input type="range" min="0.05" max="0.95" step="0.05" value="${b}" data-k="b"></label>
              </div>
            </div>`;
        } else if (kind === 'series') {
          const r = a, limit = 1 / (1 - r);
          const bars = [];
          let sum = 0;
          for (let i = 0; i < 8; i++) {
            sum += r ** i;
            const h = (sum / (limit * 1.15)) * 115;
            bars.push(`<rect x="${36 + i * 48}" y="${145 - h}" width="32" height="${h}" rx="4" fill="#105540" opacity="${0.35 + i * 0.08}"/><text x="${52 + i * 48}" y="162" text-anchor="middle" class="vis-lbl">S${i + 1}</text>`);
          }
          const limY = 145 - (limit / (limit * 1.15)) * 115;
          container.innerHTML = `
            <div class="vis-box">
              <div class="vis-head"><b>Geometric Partial Sums (A = 1)</b><span class="vis-stat">S∞ = 1/(1−r) = ${fmt(limit, 3)}</span></div>
              <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
                <line x1="24" y1="145" x2="420" y2="145" stroke="var(--line)"/>
                <line x1="24" y1="${limY}" x2="420" y2="${limY}" stroke="#c2571a" stroke-dasharray="5 3" stroke-width="1.6"/>
                ${bars.join('')}
              </svg>
              <div class="vis-ctrls"><label>Ratio r = ${fmt(r, 2)}<input type="range" min="0.1" max="0.85" step="0.05" value="${r}" data-k="a"></label></div>
            </div>`;
        } else if (kind === 'trig') {
          const deg = Math.round(a * 25), rad = deg * Math.PI / 180;
          const cx = 140, cy = 88, R = 62;
          const px = cx + R * Math.cos(rad), py = cy - R * Math.sin(rad);
          container.innerHTML = `
            <div class="vis-box">
              <div class="vis-head"><b>Unit Circle & Right Triangle</b><span class="vis-stat">sin=${fmt(Math.sin(rad), 3)} · cos=${fmt(Math.cos(rad), 3)} · tan=${fmt(Math.tan(rad), 3)}</span></div>
              <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
                <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--line)" stroke-width="1.5"/>
                <line x1="${cx - R - 14}" y1="${cy}" x2="${cx + R + 14}" y2="${cy}" stroke="var(--line)"/>
                <line x1="${cx}" y1="${cy - R - 12}" x2="${cx}" y2="${cy + R + 12}" stroke="var(--line)"/>
                <polygon points="${cx},${cy} ${px},${cy} ${px},${py}" fill="#105540" opacity="0.16"/>
                <line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="#105540" stroke-width="2.4"/>
                <line x1="${px}" y1="${cy}" x2="${px}" y2="${py}" stroke="#c2571a" stroke-width="2.2"/>
                <circle cx="${px}" cy="${py}" r="4.5" fill="#105540"/>
                <text x="275" y="68" class="vis-lbl" font-size="13">θ = ${deg}° (${fmt(rad, 2)} rad)</text>
                <text x="275" y="92" class="vis-lbl" font-size="13">Opposite (sin θ) = ${fmt(Math.sin(rad), 3)}</text>
                <text x="275" y="114" class="vis-lbl" font-size="13">Adjacent (cos θ) = ${fmt(Math.cos(rad), 3)}</text>
              </svg>
              <div class="vis-ctrls"><label>Angle θ = ${deg}°<input type="range" min="0.4" max="3.4" step="0.1" value="${a}" data-k="a"></label></div>
            </div>`;
        } else if (kind === 'matrix') {
          const det = a * b - 0.5;
          const ox = 150, oy = 128, sc = 28;
          const p0 = [ox, oy], p1 = [ox + a * sc, oy - 0.5 * sc], p2 = [ox + (a + 1) * sc, oy - (0.5 + b) * sc], p3 = [ox + 1 * sc, oy - b * sc];
          container.innerHTML = `
            <div class="vis-box">
              <div class="vis-head"><b>2×2 Matrix Area Scaling</b><span class="vis-stat">det([[${fmt(a, 1)}, 1], [0.5, ${fmt(b, 1)}]]) = ${fmt(det, 2)}</span></div>
              <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
                <rect x="${ox}" y="${oy - sc}" width="${sc}" height="${sc}" fill="none" stroke="var(--muted)" stroke-dasharray="3 3"/>
                <polygon points="${poly([p0, p1, p2, p3])}" fill="#105540" opacity="0.24" stroke="#105540" stroke-width="2"/>
                <text x="310" y="75" class="vis-lbl" font-size="13">Unit square area = 1</text>
                <text x="310" y="98" class="vis-lbl" font-size="13">Transformed area = ${fmt(Math.abs(det), 2)}</text>
              </svg>
              <div class="vis-ctrls">
                <label>a₁₁ = ${fmt(a, 1)}<input type="range" min="0.5" max="3.5" step="0.2" value="${a}" data-k="a"></label>
                <label>a₂₂ = ${fmt(b, 1)}<input type="range" min="0.5" max="3" step="0.2" value="${b}" data-k="b"></label>
              </div>
            </div>`;
        } else {
          // Ellipse / Polar
          const rx = a * 34, ry = b * 34;
          const big = Math.max(a, b), sml = Math.min(a, b), ecc = Math.sqrt(Math.max(0, 1 - (sml * sml) / (big * big)));
          container.innerHTML = `
            <div class="vis-box">
              <div class="vis-head"><b>Ellipse Geometry</b><span class="vis-stat">a = ${fmt(a, 1)}, b = ${fmt(b, 1)} · e = ${fmt(ecc, 3)}</span></div>
              <svg viewBox="0 0 ${W} ${H}" class="vis-svg">
                <line x1="60" y1="86" x2="380" y2="86" stroke="var(--line)"/><line x1="220" y1="16" x2="220" y2="156" stroke="var(--line)"/>
                <ellipse cx="220" cy="86" rx="${rx}" ry="${ry}" fill="#105540" fill-opacity="0.14" stroke="#105540" stroke-width="2.2"/>
              </svg>
              <div class="vis-ctrls">
                <label>Semi-axis a = ${fmt(a, 1)}<input type="range" min="0.8" max="4" step="0.2" value="${a}" data-k="a"></label>
                <label>Semi-axis b = ${fmt(b, 1)}<input type="range" min="0.8" max="2" step="0.1" value="${b}" data-k="b"></label>
              </div>
            </div>`;
        }
        container.querySelectorAll('input').forEach(inp => inp.oninput = e => {
          if (e.target.dataset.k === 'a') a = Number(e.target.value); else b = Number(e.target.value);
          draw();
        });
      };
      draw();
    }
  }

  // ==========================================================================
  // 2) INTERACTIVE LAB TAB (8 Full Simulations & Graphing Studios)
  // ==========================================================================
  const LAB_TOOLS = [
    { id: 'grapher', name: 'Function & Calculus', desc: 'Plot f(x), derivative f′(x), tangents & definite integrals' },
    { id: 'dist', name: 'Distributions', desc: 'Explore 8 continuous & discrete distributions with tail areas' },
    { id: 'clt', name: 'CLT Simulator', desc: 'Watch sample means converge to a Normal distribution' },
    { id: 'lln', name: 'Monte Carlo & LLN', desc: 'Coin flips, Monty Hall & Monte Carlo π estimation' },
    { id: 'reg', name: 'Regression Studio', desc: 'Click to plot points, drag outliers & inspect OLS residuals' },
    { id: 'power', name: 'Hypothesis & Power', desc: 'Visualise α, β, Type I/II errors & statistical power' },
    { id: 'bayes', name: 'Bayesian Updating', desc: 'Watch Beta prior morph into posterior as data arrive' },
    { id: 'markov', name: 'Markov Chains', desc: 'Simulate state transitions & stationary convergence' }
  ];

  function renderLab(container, activeId = 'clt') {
    clearTimers();
    container.innerHTML = `
      <div class="heading"><h1>Interactive Lab</h1><span>Graphs & statistical simulations</span></div>
      <div class="lab-pills">${LAB_TOOLS.map(t => `<button class="${t.id === activeId ? 'active' : ''}" data-tool="${t.id}">${t.name}</button>`).join('')}</div>
      <article class="pad lab-stage" id="lab-stage"></article>`;
    container.querySelectorAll('.lab-pills button').forEach(btn => {
      btn.onclick = () => renderLab(container, btn.dataset.tool);
    });
    const stage = container.querySelector('#lab-stage');
    if (activeId === 'grapher') mountGrapher(stage);
    else if (activeId === 'dist') mountDistExplorer(stage);
    else if (activeId === 'clt') mountCLTSim(stage);
    else if (activeId === 'lln') mountLLNSim(stage);
    else if (activeId === 'reg') mountRegStudio(stage);
    else if (activeId === 'power') mountPowerLab(stage);
    else if (activeId === 'bayes') mountBayesLab(stage);
    else if (activeId === 'markov') mountMarkovLab(stage);
  }

  // --- LAB 1: Function & Calculus Grapher ---
  function mountGrapher(stage) {
    let expr = '0.25*x^3 - x + 1', x0 = 1.2, intA = -1, intB = 2, showDeriv = true, showInt = true, range = 5;
    const presets = [
      ['Cubic', '0.25*x^3 - x + 1'],
      ['Sine wave', '2*sin(x)'],
      ['Bell curve', '3*exp(-x^2/2)'],
      ['Parabola', '0.5*x^2 - 2'],
      ['Logistic', '4/(1 + exp(-x))']
    ];
    const render = () => {
      const f = x => evalExpr(expr, { x });
      const df = x => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4;
      // Simpson's rule for integral on [intA, intB]
      const a = Math.min(intA, intB), b = Math.max(intA, intB), N = 80, h = (b - a) / N;
      let area = 0;
      for (let i = 0; i <= N; i++) {
        const y = f(a + i * h);
        if (Number.isFinite(y)) area += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * y;
      }
      area = (h / 3) * area;

      const W = 680, H = 310, padL = 40, padR = 20, padT = 20, padB = 30;
      const xMin = -range, xMax = range, yMin = -range, yMax = range;
      const sx = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
      const sy = y => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);
      const clampY = y => Math.max(yMin - 1, Math.min(yMax + 1, y));

      const ptsF = [], ptsD = [], shade = [];
      for (let i = 0; i <= 220; i++) {
        const x = xMin + (i / 220) * (xMax - xMin);
        const y = f(x), dy = df(x);
        if (Number.isFinite(y) && Math.abs(y) < 1e4) ptsF.push([sx(x), sy(clampY(y))]);
        if (showDeriv && Number.isFinite(dy) && Math.abs(dy) < 1e4) ptsD.push([sx(x), sy(clampY(dy))]);
        if (showInt && x >= a && x <= b && Number.isFinite(y)) shade.push([sx(x), sy(clampY(y))]);
      }
      const y0 = f(x0), m0 = df(x0);
      const tanLine = Number.isFinite(y0) && Number.isFinite(m0)
        ? `<line x1="${sx(x0 - 2)}" y1="${sy(clampY(y0 - 2 * m0))}" x2="${sx(x0 + 2)}" y2="${sy(clampY(y0 + 2 * m0))}" stroke="#c2571a" stroke-width="2"/><circle cx="${sx(x0)}" cy="${sy(clampY(y0))}" r="5" fill="#c2571a"/>`
        : '';

      stage.innerHTML = `
        <div class="lab-top">
          <div><h3>Function & Calculus Grapher</h3><p>Type any expression in x using +, −, *, /, ^, sin, cos, exp, ln, sqrt.</p></div>
          <div class="lab-presets">${presets.map(([n, e]) => `<button class="chip" data-e="${e}">${n}</button>`).join('')}</div>
        </div>
        <div class="lab-input-row">
          <label class="inline-lbl">f(x) = <input id="g-expr" value="${expr}"></label>
          <label class="chk"><input type="checkbox" id="g-d" ${showDeriv ? 'checked' : ''}> Show f′(x)</label>
          <label class="chk"><input type="checkbox" id="g-i" ${showInt ? 'checked' : ''}> Shade ∫ f(x) dx</label>
        </div>
        <div class="stat-strip">
          <div><span>f(${fmt(x0, 2)})</span><b>${Number.isFinite(y0) ? fmt(y0, 3) : '—'}</b></div>
          <div><span>Slope f′(${fmt(x0, 2)})</span><b>${Number.isFinite(m0) ? fmt(m0, 3) : '—'}</b></div>
          <div><span>∫[${fmt(a, 1)}, ${fmt(b, 1)}] f(x) dx</span><b>${Number.isFinite(area) ? fmt(area, 3) : '—'}</b></div>
        </div>
        <svg viewBox="0 0 ${W} ${H}" class="vis-svg lab-svg">
          <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="var(--line)" stroke-width="1.5"/>
          <line x1="${sx(0)}" y1="${padT}" x2="${sx(0)}" y2="${H - padB}" stroke="var(--line)" stroke-width="1.5"/>
          ${showInt && shade.length ? `<polygon points="${poly([[shade[0][0], sy(0)], ...shade, [shade[shade.length - 1][0], sy(0)]])}" fill="#105540" opacity="0.18"/>` : ''}
          ${showDeriv && ptsD.length ? `<polyline points="${poly(ptsD)}" fill="none" stroke="#6f4eb8" stroke-width="1.7" stroke-dasharray="5 4"/>` : ''}
          ${ptsF.length ? `<polyline points="${poly(ptsF)}" fill="none" stroke="#105540" stroke-width="2.5"/>` : ''}
          ${tanLine}
        </svg>
        <div class="vis-ctrls">
          <label>Tangent x₀ = ${fmt(x0, 2)}<input type="range" min="${-range}" max="${range}" step="0.1" value="${x0}" id="g-x0"></label>
          <label>Integral a = ${fmt(intA, 1)}<input type="range" min="${-range}" max="${range}" step="0.25" value="${intA}" id="g-a"></label>
          <label>Integral b = ${fmt(intB, 1)}<input type="range" min="${-range}" max="${range}" step="0.25" value="${intB}" id="g-b"></label>
          <label>Zoom ±${range}<input type="range" min="2" max="10" step="1" value="${range}" id="g-r"></label>
        </div>`;
      stage.querySelectorAll('.chip').forEach(c => c.onclick = () => { expr = c.dataset.e; render(); });
      stage.querySelector('#g-expr').onchange = e => { expr = e.target.value; render(); };
      stage.querySelector('#g-d').onchange = e => { showDeriv = e.target.checked; render(); };
      stage.querySelector('#g-i').onchange = e => { showInt = e.target.checked; render(); };
      stage.querySelector('#g-x0').oninput = e => { x0 = Number(e.target.value); render(); };
      stage.querySelector('#g-a').oninput = e => { intA = Number(e.target.value); render(); };
      stage.querySelector('#g-b').oninput = e => { intB = Number(e.target.value); render(); };
      stage.querySelector('#g-r').oninput = e => { range = Number(e.target.value); render(); };
    };
    render();
  }

  // --- LAB 2: Probability Distribution Explorer ---
  function mountDistExplorer(stage) {
    let dist = 'normal', p1 = 0, p2 = 1, lo = -1.5, hi = 1.5;
    const defaults = {
      normal: [0, 1, -1.5, 1.5],
      t: [5, 0, -2, 2],
      chi2: [5, 0, 1, 9],
      binomial: [20, 0.4, 5, 11],
      poisson: [5, 0, 2, 7],
      exp: [0.8, 0, 0.5, 2.5],
      gamma: [3, 1.2, 1, 5],
      beta: [3, 5, 0.2, 0.6]
    };
    const render = () => {
      const W = 680, H = 290, padL = 36, padR = 18, padT = 18, padB = 30;
      let meanV = 0, varV = 0, prob = 0, svgBody = '', ctrls = '';
      const a = Math.min(lo, hi), b = Math.max(lo, hi);

      if (dist === 'binomial' || dist === 'poisson') {
        const isBin = dist === 'binomial';
        const n = Math.round(p1), p = p2, lam = p1;
        const maxK = isBin ? n : Math.max(16, Math.ceil(lam + 4 * Math.sqrt(lam)));
        meanV = isBin ? n * p : lam;
        varV = isBin ? n * p * (1 - p) : lam;
        const vals = Array.from({ length: maxK + 1 }, (_, k) => isBin ? binomPMF(k, n, p) : poisPMF(k, lam));
        const maxP = Math.max(...vals, 0.05) * 1.15;
        const bw = (W - padL - padR) / (maxK + 1);
        prob = vals.reduce((s, v, k) => s + (k >= Math.ceil(a) && k <= Math.floor(b) ? v : 0), 0);
        svgBody = `<line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--line)" stroke-width="1.5"/>` +
          vals.map((v, k) => {
            const h = (v / maxP) * (H - padT - padB);
            const inR = k >= Math.ceil(a) && k <= Math.floor(b);
            const x = padL + k * bw + bw * 0.14;
            return `<rect x="${x.toFixed(1)}" y="${(H - padB - h).toFixed(1)}" width="${Math.max(3, bw * 0.72).toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${inR ? '#105540' : '#a8bdb3'}"/>` +
              (maxK <= 24 || k % 2 === 0 ? `<text x="${(x + bw * 0.36).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="vis-lbl">${k}</text>` : '');
          }).join('');
        ctrls = isBin
          ? `<label>n = ${n}<input type="range" min="4" max="35" step="1" value="${n}" data-k="p1"></label><label>p = ${fmt(p, 2)}<input type="range" min="0.05" max="0.95" step="0.05" value="${p}" data-k="p2"></label><label>Lower k = ${Math.round(lo)}<input type="range" min="0" max="${n}" step="1" value="${lo}" data-k="lo"></label><label>Upper k = ${Math.round(hi)}<input type="range" min="0" max="${n}" step="1" value="${hi}" data-k="hi"></label>`
          : `<label>λ = ${fmt(lam, 1)}<input type="range" min="0.5" max="15" step="0.5" value="${lam}" data-k="p1"></label><label>Lower k = ${Math.round(lo)}<input type="range" min="0" max="${maxK}" step="1" value="${lo}" data-k="lo"></label><label>Upper k = ${Math.round(hi)}<input type="range" min="0" max="${maxK}" step="1" value="${hi}" data-k="hi"></label>`;
      } else {
        let xMin = -4, xMax = 4, pdf, cdf;
        if (dist === 'normal') {
          xMin = p1 - 4 * p2; xMax = p1 + 4 * p2;
          pdf = x => normPDF(x, p1, p2); cdf = x => normCDF(x, p1, p2);
          meanV = p1; varV = p2 * p2;
          ctrls = `<label>μ = ${fmt(p1, 1)}<input type="range" min="-3" max="3" step="0.2" value="${p1}" data-k="p1"></label><label>σ = ${fmt(p2, 2)}<input type="range" min="0.4" max="2.5" step="0.1" value="${p2}" data-k="p2"></label>`;
        } else if (dist === 't') {
          xMin = -5; xMax = 5;
          pdf = x => tPDF(x, p1); cdf = x => tCDF(x, p1);
          meanV = 0; varV = p1 > 2 ? p1 / (p1 - 2) : Infinity;
          ctrls = `<label>df ν = ${p1}<input type="range" min="1" max="30" step="1" value="${p1}" data-k="p1"></label>`;
        } else if (dist === 'chi2') {
          xMin = 0; xMax = Math.max(16, p1 * 3);
          pdf = x => chi2PDF(x, p1); cdf = x => chi2CDF(x, p1);
          meanV = p1; varV = 2 * p1;
          ctrls = `<label>df k = ${p1}<input type="range" min="1" max="20" step="1" value="${p1}" data-k="p1"></label>`;
        } else if (dist === 'exp') {
          xMin = 0; xMax = 6 / p1;
          pdf = x => expPDF(x, p1); cdf = x => expCDF(x, p1);
          meanV = 1 / p1; varV = 1 / (p1 * p1);
          ctrls = `<label>Rate λ = ${fmt(p1, 2)}<input type="range" min="0.2" max="3" step="0.1" value="${p1}" data-k="p1"></label>`;
        } else if (dist === 'gamma') {
          xMin = 0; xMax = Math.max(10, (p1 / p2) * 3.5);
          pdf = x => gammaPDF(x, p1, 1 / p2); cdf = x => gammaCDF(x, p1, 1 / p2);
          meanV = p1 / p2; varV = p1 / (p2 * p2);
          ctrls = `<label>Shape α = ${fmt(p1, 1)}<input type="range" min="1" max="10" step="0.5" value="${p1}" data-k="p1"></label><label>Rate β = ${fmt(p2, 1)}<input type="range" min="0.4" max="3" step="0.2" value="${p2}" data-k="p2"></label>`;
        } else {
          xMin = 0; xMax = 1;
          pdf = x => betaPDF(x, p1, p2); cdf = x => betaCDF(x, p1, p2);
          meanV = p1 / (p1 + p2); varV = (p1 * p2) / ((p1 + p2) ** 2 * (p1 + p2 + 1));
          ctrls = `<label>α = ${fmt(p1, 1)}<input type="range" min="0.5" max="15" step="0.5" value="${p1}" data-k="p1"></label><label>β = ${fmt(p2, 1)}<input type="range" min="0.5" max="15" step="0.5" value="${p2}" data-k="p2"></label>`;
        }
        prob = Math.max(0, cdf(b) - cdf(a));
        let maxY = 0.05;
        const xs = [], ys = [];
        for (let i = 1; i < 180; i++) {
          const x = xMin + (i / 180) * (xMax - xMin);
          const y = pdf(x);
          xs.push(x); ys.push(Number.isFinite(y) ? y : 0);
          if (Number.isFinite(y)) maxY = Math.max(maxY, y);
        }
        maxY *= 1.15;
        const sx = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
        const sy = y => H - padB - (Math.min(maxY, y) / maxY) * (H - padT - padB);
        const curve = xs.map((x, i) => [sx(x), sy(ys[i])]);
        const shade = xs.map((x, i) => x >= a && x <= b ? [sx(x), sy(ys[i])] : null).filter(Boolean);
        const ticks = Array.from({ length: 6 }, (_, i) => xMin + (i / 5) * (xMax - xMin));
        svgBody = `
          <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="var(--line)" stroke-width="1.5"/>
          ${ticks.map(t => `<text x="${sx(t)}" y="${H - 8}" text-anchor="middle" class="vis-lbl">${fmt(t, 2)}</text>`).join('')}
          ${shade.length ? `<polygon points="${poly([[shade[0][0], sy(0)], ...shade, [shade[shade.length - 1][0], sy(0)]])}" fill="#105540" opacity="0.24"/>` : ''}
          <polyline points="${poly(curve)}" fill="none" stroke="#105540" stroke-width="2.5"/>`;
        const step = (xMax - xMin) / 40;
        ctrls += `<label>Lower = ${fmt(lo, 2)}<input type="range" min="${xMin}" max="${xMax}" step="${step}" value="${Math.max(xMin, Math.min(xMax, lo))}" data-k="lo"></label>
                  <label>Upper = ${fmt(hi, 2)}<input type="range" min="${xMin}" max="${xMax}" step="${step}" value="${Math.max(xMin, Math.min(xMax, hi))}" data-k="hi"></label>`;
      }

      stage.innerHTML = `
        <div class="lab-top">
          <div><h3>Probability Distribution Explorer</h3><p>Compare shapes, parameters, moments, and exact shaded interval probabilities.</p></div>
          <div class="lab-presets">${[['normal', 'Normal'], ['t', 'Student t'], ['chi2', 'Chi-Squared'], ['binomial', 'Binomial'], ['poisson', 'Poisson'], ['exp', 'Exponential'], ['gamma', 'Gamma'], ['beta', 'Beta']].map(([k, l]) => `<button class="chip ${dist === k ? 'active' : ''}" data-d="${k}">${l}</button>`).join('')}</div>
        </div>
        <div class="stat-strip">
          <div><span>P(${fmt(a, 2)} ≤ X ≤ ${fmt(b, 2)})</span><b>${fmt(prob, 4)}</b></div>
          <div><span>Mean E[X]</span><b>${fmt(meanV, 3)}</b></div>
          <div><span>Variance Var(X)</span><b>${Number.isFinite(varV) ? fmt(varV, 3) : '∞'}</b></div>
          <div><span>SD</span><b>${Number.isFinite(varV) ? fmt(Math.sqrt(varV), 3) : '∞'}</b></div>
        </div>
        <svg viewBox="0 0 ${W} ${H}" class="vis-svg lab-svg">${svgBody}</svg>
        <div class="vis-ctrls">${ctrls}</div>`;
      stage.querySelectorAll('.chip').forEach(c => c.onclick = () => {
        dist = c.dataset.d;
        [p1, p2, lo, hi] = defaults[dist];
        render();
      });
      stage.querySelectorAll('input').forEach(inp => inp.oninput = e => {
        const k = e.target.dataset.k, v = Number(e.target.value);
        if (k === 'p1') p1 = v; else if (k === 'p2') p2 = v; else if (k === 'lo') lo = v; else hi = v;
        render();
      });
    };
    render();
  }

  // --- LAB 3: Central Limit Theorem Simulator ---
  function mountCLTSim(stage) {
    let parent = 'exp', n = 10, means = [], running = false, showNormal = true;
    const parents = {
      uniform: { name: 'Uniform(0, 1)', mu: 0.5, sd: 1 / Math.sqrt(12), min: 0, max: 1, sample: () => Math.random() },
      exp: { name: 'Skewed Exponential', mu: 1, sd: 1, min: 0, max: 4.5, sample: () => -Math.log(1 - Math.random()) },
      bimodal: { name: 'Bimodal (U-shape)', mu: 0.5, sd: 0.42, min: 0, max: 1, sample: () => (Math.random() < 0.5 ? 0.12 : 0.88) + (Math.random() - 0.5) * 0.2 },
      die: { name: 'Fair 6-Sided Die', mu: 3.5, sd: Math.sqrt(35 / 12), min: 1, max: 6, sample: () => 1 + Math.floor(Math.random() * 6) },
      bernoulli: { name: 'Bernoulli(0.25)', mu: 0.25, sd: Math.sqrt(0.25 * 0.75), min: 0, max: 1, sample: () => Math.random() < 0.25 ? 1 : 0 }
    };

    const drawSamples = count => {
      const p = parents[parent];
      for (let i = 0; i < count; i++) {
        let s = 0;
        for (let j = 0; j < n; j++) s += p.sample();
        means.push(s / n);
      }
      if (means.length > 5000) means = means.slice(-5000);
    };

    const render = () => {
      const p = parents[parent];
      const theoSE = p.sd / Math.sqrt(n);
      const empMean = means.length ? M.mean(means) : null;
      const empSE = means.length > 1 ? M.sd(means, true) : null;

      const W = 680, H = 290, padL = 34, padR = 18, padT = 18, padB = 30;
      const bins = 36, xMin = p.min, xMax = p.max;
      const counts = new Array(bins).fill(0);
      const bwData = (xMax - xMin) / bins;
      for (const m of means) {
        const idx = Math.floor((m - xMin) / bwData);
        if (idx >= 0 && idx < bins) counts[idx]++;
      }
      const densities = counts.map(c => means.length ? c / (means.length * bwData) : 0);
      const peakNorm = normPDF(p.mu, p.mu, theoSE);
      const maxY = Math.max(...densities, showNormal ? peakNorm : 0, 0.2) * 1.15;
      const sx = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
      const sy = y => H - padB - (Math.min(maxY, y) / maxY) * (H - padT - padB);

      const bars = densities.map((d, i) => {
        const x = sx(xMin + i * bwData), w = (W - padL - padR) / bins;
        const h = sy(0) - sy(d);
        return `<rect x="${(x + 1).toFixed(1)}" y="${sy(d).toFixed(1)}" width="${Math.max(2, w - 2).toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" rx="2" fill="#105540" opacity="0.72"/>`;
      }).join('');

      const normPts = [];
      if (showNormal) {
        for (let i = 0; i <= 160; i++) {
          const x = xMin + (i / 160) * (xMax - xMin);
          normPts.push([sx(x), sy(normPDF(x, p.mu, theoSE))]);
        }
      }

      stage.innerHTML = `
        <div class="lab-top">
          <div><h3>Central Limit Theorem Simulator</h3><p>Draw repeated samples of size n from any parent population and watch X̄ become Normal.</p></div>
          <div class="lab-presets">${Object.entries(parents).map(([k, v]) => `<button class="chip ${parent === k ? 'active' : ''}" data-p="${k}">${v.name}</button>`).join('')}</div>
        </div>
        <div class="stat-strip">
          <div><span>Samples Drawn</span><b>${means.length.toLocaleString()}</b></div>
          <div><span>Theoretical μ / SE</span><b>${fmt(p.mu, 2)} / ${fmt(theoSE, 3)}</b></div>
          <div><span>Empirical Mean(X̄)</span><b>${empMean !== null ? fmt(empMean, 3) : '—'}</b></div>
          <div><span>Empirical SD(X̄)</span><b>${empSE !== null ? fmt(empSE, 3) : '—'}</b></div>
        </div>
        <svg viewBox="0 0 ${W} ${H}" class="vis-svg lab-svg">
          <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="var(--line)" stroke-width="1.5"/>
          ${bars}
          ${showNormal ? `<polyline points="${poly(normPts)}" fill="none" stroke="#c2571a" stroke-width="2.4"/>` : ''}
          ${[0, 0.25, 0.5, 0.75, 1].map(f => { const xv = xMin + f * (xMax - xMin); return `<text x="${sx(xv)}" y="${H - 8}" text-anchor="middle" class="vis-lbl">${fmt(xv, 2)}</text>`; }).join('')}
        </svg>
        <div class="lab-actions">
          <button class="chip" id="clt-1">+1</button>
          <button class="chip" id="clt-25">+25</button>
          <button class="chip" id="clt-250">+250</button>
          <button class="chip ${running ? 'active' : ''}" id="clt-auto">${running ? 'Pause' : 'Auto-Run'}</button>
          <button class="chip" id="clt-clr">Reset</button>
          <label class="chk"><input type="checkbox" id="clt-ov" ${showNormal ? 'checked' : ''}> Theoretical Normal N(μ, σ²/n)</label>
        </div>
        <div class="vis-ctrls">
          <label>Sample size n = ${n}<input type="range" min="1" max="50" step="1" value="${n}" id="clt-n"></label>
        </div>`;

      stage.querySelectorAll('.lab-presets .chip').forEach(c => c.onclick = () => { parent = c.dataset.p; means = []; drawSamples(40); render(); });
      stage.querySelector('#clt-1').onclick = () => { drawSamples(1); render(); };
      stage.querySelector('#clt-25').onclick = () => { drawSamples(25); render(); };
      stage.querySelector('#clt-250').onclick = () => { drawSamples(250); render(); };
      stage.querySelector('#clt-clr').onclick = () => { running = false; clearTimers(); means = []; render(); };
      stage.querySelector('#clt-ov').onchange = e => { showNormal = e.target.checked; render(); };
      stage.querySelector('#clt-n').oninput = e => { n = Number(e.target.value); means = []; drawSamples(40); render(); };
      stage.querySelector('#clt-auto').onclick = () => {
        running = !running;
        clearTimers();
        if (running) addTimer(() => { drawSamples(20); render(); }, 180);
        render();
      };
    };
    drawSamples(80);
    render();
  }

  // --- LAB 4: Law of Large Numbers & Monte Carlo ---
  function mountLLNSim(stage) {
    let mode = 'coin', pBias = 0.5, history = [], hits = 0, trials = 0, running = false;
    let dartPts = [];
    const step = k => {
      for (let i = 0; i < k; i++) {
        trials++;
        if (mode === 'coin') {
          if (Math.random() < pBias) hits++;
          history.push(hits / trials);
        } else if (mode === 'monty') {
          // Switching wins whenever initial guess != car (2/3 of the time)
          const car = Math.floor(Math.random() * 3), pick = Math.floor(Math.random() * 3);
          if (car !== pick) hits++;
          history.push(hits / trials);
        } else {
          const x = Math.random() * 2 - 1, y = Math.random() * 2 - 1;
          const inside = x * x + y * y <= 1;
          if (inside) hits++;
          if (dartPts.length < 400) dartPts.push([x, y, inside]);
          history.push(4 * hits / trials);
        }
      }
      if (history.length > 600) {
        // Keep subsampled curve so plotting stays snappy
        history = history.filter((_, idx) => idx % 2 === 0 || idx === history.length - 1);
      }
    };

    const render = () => {
      const target = mode === 'coin' ? pBias : mode === 'monty' ? 2 / 3 : Math.PI;
      const curVal = trials ? (mode === 'pi' ? 4 * hits / trials : hits / trials) : 0;
      const W = 680, H = 270, padL = 42, padR = 18, padT = 18, padB = 28;
      const yMin = mode === 'pi' ? 2.2 : 0, yMax = mode === 'pi' ? 4.0 : 1;
      const sx = i => padL + (i / Math.max(1, history.length - 1)) * (W - padL - padR);
      const sy = y => H - padB - ((Math.max(yMin, Math.min(yMax, y)) - yMin) / (yMax - yMin)) * (H - padT - padB);
      const pts = history.map((v, i) => [sx(i), sy(v)]);

      stage.innerHTML = `
        <div class="lab-top">
          <div><h3>Law of Large Numbers & Monte Carlo</h3><p>Watch empirical frequencies converge to theoretical probabilities as n grows.</p></div>
          <div class="lab-presets">
            <button class="chip ${mode === 'coin' ? 'active' : ''}" data-m="coin">Biased Coin</button>
            <button class="chip ${mode === 'monty' ? 'active' : ''}" data-m="monty">Monty Hall (Switch)</button>
            <button class="chip ${mode === 'pi' ? 'active' : ''}" data-m="pi">Monte Carlo π</button>
          </div>
        </div>
        <div class="stat-strip">
          <div><span>Total Trials</span><b>${trials.toLocaleString()}</b></div>
          <div><span>${mode === 'pi' ? 'Estimated π' : 'Empirical Rate'}</span><b>${trials ? fmt(curVal, 4) : '—'}</b></div>
          <div><span>Theoretical Value</span><b>${fmt(target, 4)}</b></div>
          <div><span>Absolute Error</span><b>${trials ? fmt(Math.abs(curVal - target), 4) : '—'}</b></div>
        </div>
        <div class="${mode === 'pi' ? 'pi-grid' : ''}">
          <svg viewBox="0 0 ${W} ${H}" class="vis-svg lab-svg">
            <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--line)"/>
            <line x1="${padL}" y1="${sy(target)}" x2="${W - padR}" y2="${sy(target)}" stroke="#c2571a" stroke-dasharray="6 4" stroke-width="1.8"/>
            <text x="${padL + 4}" y="${sy(target) - 6}" class="vis-lbl" fill="#c2571a">Theory = ${fmt(target, 3)}</text>
            ${pts.length > 1 ? `<polyline points="${poly(pts)}" fill="none" stroke="#105540" stroke-width="2.2"/>` : ''}
          </svg>
          ${mode === 'pi' ? `<svg viewBox="-1.1 -1.1 2.2 2.2" class="vis-svg pi-board"><rect x="-1" y="-1" width="2" height="2" fill="none" stroke="var(--line)" stroke-width="0.03"/><circle cx="0" cy="0" r="1" fill="#105540" fill-opacity="0.09" stroke="#105540" stroke-width="0.03"/>${dartPts.map(([x, y, ok]) => `<circle cx="${x.toFixed(3)}" cy="${y.toFixed(3)}" r="0.025" fill="${ok ? '#105540' : '#d97724'}"/>`).join('')}</svg>` : ''}
        </div>
        <div class="lab-actions">
          <button class="chip" id="lln-10">+10</button>
          <button class="chip" id="lln-100">+100</button>
          <button class="chip" id="lln-1000">+1,000</button>
          <button class="chip ${running ? 'active' : ''}" id="lln-auto">${running ? 'Pause' : 'Auto-Run'}</button>
          <button class="chip" id="lln-rst">Reset</button>
        </div>
        ${mode === 'coin' ? `<div class="vis-ctrls"><label>True P(Heads) = ${fmt(pBias, 2)}<input type="range" min="0.1" max="0.9" step="0.05" value="${pBias}" id="lln-p"></label></div>` : ''}`;

      stage.querySelectorAll('.lab-presets .chip').forEach(c => c.onclick = () => {
        running = false; clearTimers(); mode = c.dataset.m; hits = 0; trials = 0; history = []; dartPts = []; step(30); render();
      });
      stage.querySelector('#lln-10').onclick = () => { step(10); render(); };
      stage.querySelector('#lln-100').onclick = () => { step(100); render(); };
      stage.querySelector('#lln-1000').onclick = () => { step(1000); render(); };
      stage.querySelector('#lln-rst').onclick = () => { running = false; clearTimers(); hits = 0; trials = 0; history = []; dartPts = []; render(); };
      stage.querySelector('#lln-auto').onclick = () => {
        running = !running; clearTimers();
        if (running) addTimer(() => { step(25); render(); }, 160);
        render();
      };
      const pSl = stage.querySelector('#lln-p');
      if (pSl) pSl.oninput = e => { pBias = Number(e.target.value); hits = 0; trials = 0; history = []; step(30); render(); };
    };
    step(40);
    render();
  }

  // --- LAB 5: Interactive Regression & Correlation Studio ---
  function mountRegStudio(stage) {
    let pts = [[1, 2.2], [2, 3.1], [3, 4.4], [4, 4.8], [5, 6.2], [6, 6.9], [7, 8.1], [8, 8.6]];
    let showRes = true, showSq = false;

    const render = () => {
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      const fit = pts.length >= 2 ? ols(xs, ys) : { slope: 0, intercept: 0, r: 0, r2: 0, rmse: 0 };
      const W = 680, H = 310, padL = 38, padR = 18, padT = 18, padB = 28;
      const sx = x => padL + (x / 10) * (W - padL - padR);
      const sy = y => H - padB - (y / 10) * (H - padT - padB);
      const invX = px => Math.max(0.2, Math.min(9.8, ((px - padL) / (W - padL - padR)) * 10));
      const invY = py => Math.max(0.2, Math.min(9.8, (1 - (py - padT) / (H - padT - padB)) * 10));

      const extras = pts.map(([x, y], idx) => {
        const yh = fit.intercept + fit.slope * x;
        const px = sx(x), py = sy(y), pyh = sy(yh), side = Math.abs(py - pyh);
        const sq = showSq ? `<rect x="${px}" y="${Math.min(py, pyh)}" width="${side}" height="${side}" fill="#d97724" opacity="0.14" stroke="#d97724" stroke-width="0.8"/>` : '';
        const res = showRes ? `<line x1="${px}" y1="${py}" x2="${px}" y2="${pyh}" stroke="#d97724" stroke-width="1.6" stroke-dasharray="3 2"/>` : '';
        return `${sq}${res}<circle class="reg-pt" data-i="${idx}" cx="${px}" cy="${py}" r="6" fill="#105540" stroke="white" stroke-width="1.8" style="cursor:pointer"><title>(${fmt(x, 1)}, ${fmt(y, 1)}) — click to remove</title></circle>`;
      }).join('');

      stage.innerHTML = `
        <div class="lab-top">
          <div><h3>Regression & Correlation Studio</h3><p>Click anywhere on the plot to add points; click an existing point to remove it and watch OLS update.</p></div>
          <div class="lab-presets">
            <button class="chip" data-pr="lin">Linear</button>
            <button class="chip" data-pr="out">High-Leverage Outlier</button>
            <button class="chip" data-pr="neg">Negative</button>
            <button class="chip" data-pr="clr">Clear</button>
          </div>
        </div>
        <div class="stat-strip">
          <div><span>Fitted Line</span><b>ŷ = ${fmt(fit.intercept, 2)} + ${fmt(fit.slope, 2)}x</b></div>
          <div><span>Correlation r</span><b>${fmt(fit.r, 3)}</b></div>
          <div><span>R²</span><b>${fmt(fit.r2, 3)}</b></div>
          <div><span>RMSE</span><b>${fmt(fit.rmse, 3)}</b></div>
        </div>
        <svg viewBox="0 0 ${W} ${H}" class="vis-svg lab-svg" id="reg-svg" style="cursor:crosshair">
          ${[0, 2, 4, 6, 8, 10].map(v => `<line x1="${sx(v)}" y1="${padT}" x2="${sx(v)}" y2="${H - padB}" stroke="var(--line)" opacity="0.45"/><line x1="${padL}" y1="${sy(v)}" x2="${W - padR}" y2="${sy(v)}" stroke="var(--line)" opacity="0.45"/><text x="${sx(v)}" y="${H - 8}" text-anchor="middle" class="vis-lbl">${v}</text><text x="${padL - 8}" y="${sy(v) + 4}" text-anchor="end" class="vis-lbl">${v}</text>`).join('')}
          ${pts.length >= 2 ? `<line x1="${sx(0)}" y1="${sy(fit.intercept)}" x2="${sx(10)}" y2="${sy(fit.intercept + 10 * fit.slope)}" stroke="#105540" stroke-width="2.5"/>` : ''}
          ${extras}
        </svg>
        <div class="lab-actions">
          <label class="chk"><input type="checkbox" id="reg-res" ${showRes ? 'checked' : ''}> Show Residuals</label>
          <label class="chk"><input type="checkbox" id="reg-sq" ${showSq ? 'checked' : ''}> Show Squared-Error Boxes</label>
        </div>`;

      stage.querySelectorAll('.lab-presets .chip').forEach(c => c.onclick = () => {
        const pr = c.dataset.pr;
        if (pr === 'lin') pts = [[1, 2.2], [2, 3.1], [3, 4.4], [4, 4.8], [5, 6.2], [6, 6.9], [7, 8.1], [8, 8.6]];
        else if (pr === 'out') pts = [[1, 2], [2, 2.6], [3, 3.3], [4, 4.1], [5, 4.7], [9.2, 1.5]];
        else if (pr === 'neg') pts = [[1, 8.8], [2.2, 7.4], [3.5, 6.8], [5, 5.2], [6.5, 3.9], [8, 2.5], [9, 1.8]];
        else pts = [];
        render();
      });
      stage.querySelector('#reg-res').onchange = e => { showRes = e.target.checked; render(); };
      stage.querySelector('#reg-sq').onchange = e => { showSq = e.target.checked; render(); };
      const svg = stage.querySelector('#reg-svg');
      svg.onclick = e => {
        if (e.target.classList.contains('reg-pt')) {
          pts.splice(Number(e.target.dataset.i), 1);
          render();
          return;
        }
        const rect = svg.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * W;
        const py = ((e.clientY - rect.top) / rect.height) * H;
        pts.push([invX(px), invY(py)]);
        render();
      };
    };
    render();
  }

  // --- LAB 6: Hypothesis Testing & Power Visualizer ---
  function mountPowerLab(stage) {
    let delta = 0.6, n = 25, sd = 1.2, alpha = 0.05;
    const render = () => {
      const se = sd / Math.sqrt(n);
      const zCrit = M.normInv(1 - alpha);
      const xCrit = zCrit * se;
      const beta = normCDF((xCrit - delta) / se);
      const power = 1 - beta;
      const nFor80 = Math.ceil(((M.normInv(1 - alpha) + M.normInv(0.8)) * sd / Math.max(0.05, delta)) ** 2);

      const W = 680, H = 280, padL = 30, padR = 18, padT = 18, padB = 30;
      const xMin = -3.5 * se, xMax = delta + 3.5 * se;
      const peak = normPDF(0, 0, se) * 1.15;
      const sx = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
      const sy = y => H - padB - (y / peak) * (H - padT - padB);
      const c0 = [], c1 = [], pAlpha = [], pBeta = [], pPwr = [];
      for (let i = 0; i <= 180; i++) {
        const x = xMin + (i / 180) * (xMax - xMin);
        const y0 = normPDF(x, 0, se), y1 = normPDF(x, delta, se);
        c0.push([sx(x), sy(y0)]); c1.push([sx(x), sy(y1)]);
        if (x >= xCrit) { pAlpha.push([sx(x), sy(y0)]); pPwr.push([sx(x), sy(y1)]); }
        else { pBeta.push([sx(x), sy(y1)]); }
      }

      stage.innerHTML = `
        <div class="lab-top"><div><h3>Hypothesis Testing & Statistical Power</h3><p>Explore how effect size δ, sample size n, noise σ, and α govern Type I error, Type II error, and Power.</p></div></div>
        <div class="stat-strip">
          <div><span>Type I Error (α)</span><b>${fmt(alpha * 100, 1)}%</b></div>
          <div><span>Type II Error (β)</span><b>${fmt(beta * 100, 1)}%</b></div>
          <div><span>Power (1 − β)</span><b>${fmt(power * 100, 1)}%</b></div>
          <div><span>n needed for 80% Power</span><b>${nFor80}</b></div>
        </div>
        <svg viewBox="0 0 ${W} ${H}" class="vis-svg lab-svg">
          <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="var(--line)"/>
          ${pPwr.length ? `<polygon points="${poly([[pPwr[0][0], sy(0)], ...pPwr, [pPwr[pPwr.length - 1][0], sy(0)]])}" fill="#105540" opacity="0.22"/>` : ''}
          ${pBeta.length ? `<polygon points="${poly([[pBeta[0][0], sy(0)], ...pBeta, [pBeta[pBeta.length - 1][0], sy(0)]])}" fill="#356bbb" opacity="0.18"/>` : ''}
          ${pAlpha.length ? `<polygon points="${poly([[pAlpha[0][0], sy(0)], ...pAlpha, [pAlpha[pAlpha.length - 1][0], sy(0)]])}" fill="#c2571a" opacity="0.45"/>` : ''}
          <polyline points="${poly(c0)}" fill="none" stroke="#65716b" stroke-width="2"/>
          <polyline points="${poly(c1)}" fill="none" stroke="#105540" stroke-width="2.4"/>
          <line x1="${sx(xCrit)}" y1="${sy(0)}" x2="${sx(xCrit)}" y2="${padT}" stroke="#c2571a" stroke-dasharray="5 3" stroke-width="2"/>
          <text x="${sx(0)}" y="${H - 8}" text-anchor="middle" class="vis-lbl">H₀: μ = 0</text>
          <text x="${sx(delta)}" y="${H - 8}" text-anchor="middle" class="vis-lbl">H₁: μ = ${fmt(delta, 2)}</text>
        </svg>
        <div class="vis-legend"><span><i style="background:#c2571a"></i>Type I (α)</span><span><i style="background:#356bbb"></i>Type II (β)</span><span><i style="background:#105540"></i>Power (1 − β)</span></div>
        <div class="vis-ctrls">
          <label>Effect δ = ${fmt(delta, 2)}<input type="range" min="0.1" max="1.5" step="0.05" value="${delta}" data-k="d"></label>
          <label>Sample n = ${n}<input type="range" min="5" max="120" step="5" value="${n}" data-k="n"></label>
          <label>Noise σ = ${fmt(sd, 1)}<input type="range" min="0.5" max="2.5" step="0.1" value="${sd}" data-k="s"></label>
          <label>α = ${alpha}<input type="range" min="0.01" max="0.15" step="0.01" value="${alpha}" data-k="a"></label>
        </div>`;
      stage.querySelectorAll('input').forEach(inp => inp.oninput = e => {
        const k = e.target.dataset.k, v = Number(e.target.value);
        if (k === 'd') delta = v; else if (k === 'n') n = v; else if (k === 's') sd = v; else alpha = v;
        render();
      });
    };
    render();
  }

  // --- LAB 7: Bayesian Beta-Binomial Updating ---
  function mountBayesLab(stage) {
    let a0 = 2, b0 = 2, trueP = 0.65, heads = 0, tails = 0;
    const render = () => {
      const aPost = a0 + heads, bPost = b0 + tails;
      const postMean = aPost / (aPost + bPost);
      const mapEst = (aPost > 1 && bPost > 1) ? (aPost - 1) / (aPost + bPost - 2) : postMean;
      const mle = (heads + tails) ? heads / (heads + tails) : null;

      const W = 680, H = 270, padL = 30, padR = 18, padT = 18, padB = 30;
      let maxY = 1.5;
      const priorPts = [], postPts = [];
      for (let i = 1; i <= 159; i++) {
        const x = i / 160;
        maxY = Math.max(maxY, betaPDF(x, a0, b0), betaPDF(x, aPost, bPost));
      }
      maxY *= 1.15;
      const sx = x => padL + x * (W - padL - padR);
      const sy = y => H - padB - (Math.min(maxY, y) / maxY) * (H - padT - padB);
      for (let i = 1; i <= 159; i++) {
        const x = i / 160;
        priorPts.push([sx(x), sy(betaPDF(x, a0, b0))]);
        postPts.push([sx(x), sy(betaPDF(x, aPost, bPost))]);
      }

      stage.innerHTML = `
        <div class="lab-top"><div><h3>Bayesian Updating Lab (Beta–Binomial)</h3><p>Observe coin flips from a coin with true bias p and watch the posterior concentrate around truth.</p></div></div>
        <div class="stat-strip">
          <div><span>Observed Data</span><b>${heads} H, ${tails} T</b></div>
          <div><span>Posterior Beta(α, β)</span><b>Beta(${aPost}, ${bPost})</b></div>
          <div><span>Posterior Mean / MAP</span><b>${fmt(postMean, 3)} / ${fmt(mapEst, 3)}</b></div>
          <div><span>MLE (k/n)</span><b>${mle !== null ? fmt(mle, 3) : '—'}</b></div>
        </div>
        <svg viewBox="0 0 ${W} ${H}" class="vis-svg lab-svg">
          <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="var(--line)"/>
          <polygon points="${poly([[postPts[0][0], sy(0)], ...postPts, [postPts[postPts.length - 1][0], sy(0)]])}" fill="#105540" opacity="0.22"/>
          <polyline points="${poly(priorPts)}" fill="none" stroke="#65716b" stroke-width="2" stroke-dasharray="5 4"/>
          <polyline points="${poly(postPts)}" fill="none" stroke="#105540" stroke-width="2.6"/>
          <line x1="${sx(trueP)}" y1="${sy(0)}" x2="${sx(trueP)}" y2="${padT}" stroke="#c2571a" stroke-width="2" stroke-dasharray="4 3"/>
          ${[0, 0.25, 0.5, 0.75, 1].map(v => `<text x="${sx(v)}" y="${H - 8}" text-anchor="middle" class="vis-lbl">${v}</text>`).join('')}
        </svg>
        <div class="lab-actions">
          <button class="chip" id="b-h">+1 Head</button>
          <button class="chip" id="b-t">+1 Tail</button>
          <button class="chip" id="b-10">Simulate +10 Flips</button>
          <button class="chip" id="b-50">Simulate +50 Flips</button>
          <button class="chip" id="b-rst">Reset Data</button>
        </div>
        <div class="vis-ctrls">
          <label>Prior α₀ = ${a0}<input type="range" min="1" max="15" step="1" value="${a0}" data-k="a0"></label>
          <label>Prior β₀ = ${b0}<input type="range" min="1" max="15" step="1" value="${b0}" data-k="b0"></label>
          <label>True p = ${fmt(trueP, 2)}<input type="range" min="0.1" max="0.9" step="0.05" value="${trueP}" data-k="tp"></label>
        </div>`;

      stage.querySelector('#b-h').onclick = () => { heads++; render(); };
      stage.querySelector('#b-t').onclick = () => { tails++; render(); };
      stage.querySelector('#b-10').onclick = () => { for (let i = 0; i < 10; i++) (Math.random() < trueP ? heads++ : tails++); render(); };
      stage.querySelector('#b-50').onclick = () => { for (let i = 0; i < 50; i++) (Math.random() < trueP ? heads++ : tails++); render(); };
      stage.querySelector('#b-rst').onclick = () => { heads = 0; tails = 0; render(); };
      stage.querySelectorAll('input').forEach(inp => inp.oninput = e => {
        const k = e.target.dataset.k, v = Number(e.target.value);
        if (k === 'a0') a0 = v; else if (k === 'b0') b0 = v; else trueP = v;
        render();
      });
    };
    render();
  }

  // --- LAB 8: Markov Chain Simulator ---
  function mountMarkovLab(stage) {
    let p01 = 0.3, p10 = 0.5, state = 0, steps = 0, visits0 = 1, fracHist = [1], running = false;
    const step = k => {
      for (let i = 0; i < k; i++) {
        state = state === 0 ? (Math.random() < p01 ? 1 : 0) : (Math.random() < p10 ? 0 : 1);
        steps++;
        if (state === 0) visits0++;
        fracHist.push(visits0 / (steps + 1));
      }
      if (fracHist.length > 500) fracHist = fracHist.filter((_, i) => i % 2 === 0 || i === fracHist.length - 1);
    };
    const render = () => {
      const pi0 = p10 / (p01 + p10), emp0 = visits0 / (steps + 1);
      const W = 680, H = 250, padL = 38, padR = 18, padT = 18, padB = 26;
      const sx = i => padL + (i / Math.max(1, fracHist.length - 1)) * (W - padL - padR);
      const sy = y => H - padB - y * (H - padT - padB);
      const pts = fracHist.map((v, i) => [sx(i), sy(v)]);

      stage.innerHTML = `
        <div class="lab-top"><div><h3>Markov Chain Stationary Simulator</h3><p>Simulate transitions between State 0 and State 1 and watch occupancy converge to π₀ = q / (p + q).</p></div></div>
        <div class="stat-strip">
          <div><span>Current State</span><b>State ${state}</b></div>
          <div><span>Steps Simulated</span><b>${steps}</b></div>
          <div><span>Empirical Time in State 0</span><b>${fmt(emp0 * 100, 1)}%</b></div>
          <div><span>Stationary π₀</span><b>${fmt(pi0 * 100, 1)}%</b></div>
        </div>
        <svg viewBox="0 0 ${W} ${H}" class="vis-svg lab-svg">
          <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="var(--line)"/>
          <line x1="${padL}" y1="${sy(pi0)}" x2="${W - padR}" y2="${sy(pi0)}" stroke="#c2571a" stroke-dasharray="6 4" stroke-width="1.8"/>
          <text x="${padL + 6}" y="${sy(pi0) - 6}" class="vis-lbl" fill="#c2571a">Stationary π₀ = ${fmt(pi0, 3)}</text>
          ${pts.length > 1 ? `<polyline points="${poly(pts)}" fill="none" stroke="#105540" stroke-width="2.3"/>` : ''}
        </svg>
        <div class="lab-actions">
          <button class="chip" id="mk-1">+1 Step</button>
          <button class="chip" id="mk-25">+25 Steps</button>
          <button class="chip" id="mk-250">+250 Steps</button>
          <button class="chip ${running ? 'active' : ''}" id="mk-auto">${running ? 'Pause' : 'Auto-Run'}</button>
          <button class="chip" id="mk-rst">Reset</button>
        </div>
        <div class="vis-ctrls">
          <label>p = P(0 → 1) = ${fmt(p01, 2)}<input type="range" min="0.05" max="0.95" step="0.05" value="${p01}" data-k="p01"></label>
          <label>q = P(1 → 0) = ${fmt(p10, 2)}<input type="range" min="0.05" max="0.95" step="0.05" value="${p10}" data-k="p10"></label>
        </div>`;

      stage.querySelector('#mk-1').onclick = () => { step(1); render(); };
      stage.querySelector('#mk-25').onclick = () => { step(25); render(); };
      stage.querySelector('#mk-250').onclick = () => { step(250); render(); };
      stage.querySelector('#mk-rst').onclick = () => { running = false; clearTimers(); state = 0; steps = 0; visits0 = 1; fracHist = [1]; render(); };
      stage.querySelector('#mk-auto').onclick = () => {
        running = !running; clearTimers();
        if (running) addTimer(() => { step(10); render(); }, 160);
        render();
      };
      stage.querySelectorAll('input').forEach(inp => inp.oninput = e => {
        if (e.target.dataset.k === 'p01') p01 = Number(e.target.value); else p10 = Number(e.target.value);
        steps = 0; visits0 = state === 0 ? 1 : 0; fracHist = [visits0]; render();
      });
    };
    step(20);
    render();
  }

  return { mountLessonVisual, renderLab, clearTimers, LAB_TOOLS };
})();

// Shared mathematical, statistical, and answer-parsing utilities for Forma Maths
const M = (() => {
  const PI = Math.PI, E = Math.E, SQRT2 = Math.SQRT2, SQRT2PI = Math.sqrt(2 * PI);

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) { const t = b; b = a % b; a = t; }
    return a || 1;
  }

  function lcm(a, b) {
    return a && b ? Math.abs(Math.round(a * b)) / gcd(a, b) : 0;
  }

  function frac(num, den) {
    if (den === 0) return 'undefined';
    if (num === 0) return '0';
    const sign = (num < 0) !== (den < 0) ? '−' : '';
    num = Math.abs(Math.round(num));
    den = Math.abs(Math.round(den));
    const g = gcd(num, den);
    num /= g; den /= g;
    return den === 1 ? sign + num : `${sign}${num}/${den}`;
  }

  function fmt(x, digits = 4) {
    if (!Number.isFinite(x)) return String(x);
    if (Math.abs(x) < 1e-12) return '0';
    const rounded = Number(x.toFixed(digits));
    return String(rounded).replace('-', '−');
  }

  const _factCache = [1, 1];
  function fact(n) {
    n = Math.round(n);
    if (n < 0) return NaN;
    if (n > 170) return Infinity;
    for (let i = _factCache.length; i <= n; i++) _factCache[i] = _factCache[i - 1] * i;
    return _factCache[n];
  }

  function gammaLn(z) {
    const g = 7;
    const p = [
      0.99999999999980993, 676.5203681218851, -1259.1392167224028,
      771.32342877765313, -176.61502916214059, 12.507343278686905,
      -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) return Math.log(PI / Math.sin(PI * z)) - gammaLn(1 - z);
    z -= 1;
    let x = p[0];
    for (let i = 1; i < g + 2; i++) x += p[i] / (z + i);
    const t = z + g + 0.5;
    return 0.5 * Math.log(2 * PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function logFact(n) {
    return n <= 1 ? 0 : gammaLn(n + 1);
  }

  function nCr(n, k) {
    n = Math.round(n); k = Math.round(k);
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    k = Math.min(k, n - k);
    let r = 1;
    for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
    return Math.round(r);
  }

  function nPr(n, k) {
    n = Math.round(n); k = Math.round(k);
    if (k < 0 || k > n) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r *= (n - i);
    return r;
  }

  // Error function (Abramowitz & Stegun 7.1.26, max error < 1.5e-7)
  function erf(x) {
    const sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * x);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return sign * y;
  }

  function normPDF(x, mu = 0, sd = 1) {
    const z = (x - mu) / sd;
    return Math.exp(-0.5 * z * z) / (sd * SQRT2PI);
  }

  function normCDF(x, mu = 0, sd = 1) {
    return 0.5 * (1 + erf((x - mu) / (sd * SQRT2)));
  }

  // Acklam's inverse normal CDF approximation (precision ~1e-9)
  function normInv(p, mu = 0, sd = 1) {
    if (p <= 0) return -Infinity;
    if (p >= 1) return Infinity;
    const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
    const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    const plow = 0.02425, phigh = 1 - plow;
    let q, r, z;
    if (p < plow) {
      q = Math.sqrt(-2 * Math.log(p));
      z = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    } else if (p <= phigh) {
      q = p - 0.5; r = q * q;
      z = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
    } else {
      q = Math.sqrt(-2 * Math.log(1 - p));
      z = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    return mu + sd * z;
  }

  // Regularized lower incomplete gamma P(a, x)
  function gammainc(a, x) {
    if (x <= 0) return 0;
    if (x < a + 1) {
      let ap = a, sum = 1 / a, del = sum;
      for (let n = 1; n <= 120; n++) {
        ap += 1;
        del *= x / ap;
        sum += del;
        if (Math.abs(del) < Math.abs(sum) * 1e-12) break;
      }
      return sum * Math.exp(-x + a * Math.log(x) - gammaLn(a));
    } else {
      let b = x + 1 - a, c = 1e30, d = 1 / b, h = d;
      for (let i = 1; i <= 120; i++) {
        const an = -i * (i - a);
        b += 2;
        d = an * d + b; if (Math.abs(d) < 1e-30) d = 1e-30;
        c = b + an / c; if (Math.abs(c) < 1e-30) c = 1e-30;
        d = 1 / d;
        const del = d * c;
        h *= del;
        if (Math.abs(del - 1) < 1e-12) break;
      }
      return 1 - Math.exp(-x + a * Math.log(x) - gammaLn(a)) * h;
    }
  }

  // Regularized incomplete beta I_x(a, b) via Lentz continued fraction
  function betainc(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const bt = Math.exp(gammaLn(a + b) - gammaLn(a) - gammaLn(b) + a * Math.log(x) + b * Math.log(1 - x));
    const cf = (x, a, b) => {
      let qab = a + b, qap = a + 1, qam = a - 1;
      let c = 1, d = 1 - qab * x / qap;
      if (Math.abs(d) < 1e-30) d = 1e-30;
      d = 1 / d; let h = d;
      for (let m = 1; m <= 120; m++) {
        const m2 = 2 * m;
        let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
        d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
        c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30;
        d = 1 / d; h *= d * c;
        aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
        d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
        c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30;
        d = 1 / d;
        const del = d * c;
        h *= del;
        if (Math.abs(del - 1) < 1e-12) break;
      }
      return h;
    };
    return x < (a + 1) / (a + b + 2) ? bt * cf(x, a, b) / a : 1 - bt * cf(1 - x, b, a) / b;
  }

  function tPDF(x, df) {
    return Math.exp(gammaLn((df + 1) / 2) - gammaLn(df / 2)) / Math.sqrt(df * PI) * Math.pow(1 + (x * x) / df, -(df + 1) / 2);
  }

  function tCDF(x, df) {
    const p = 0.5 * betainc(df / (df + x * x), df / 2, 0.5);
    return x >= 0 ? 1 - p : p;
  }

  function chi2PDF(x, df) {
    if (x <= 0) return 0;
    const k = df / 2;
    return Math.exp((k - 1) * Math.log(x) - x / 2 - k * Math.log(2) - gammaLn(k));
  }

  function chi2CDF(x, df) {
    return x <= 0 ? 0 : gammainc(df / 2, x / 2);
  }

  function gammaPDF(x, shape, scale = 1) {
    if (x <= 0) return 0;
    return Math.exp((shape - 1) * Math.log(x) - x / scale - shape * Math.log(scale) - gammaLn(shape));
  }

  function gammaCDF(x, shape, scale = 1) {
    return x <= 0 ? 0 : gammainc(shape, x / scale);
  }

  function betaPDF(x, a, b) {
    if (x <= 0 || x >= 1) return 0;
    return Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) + gammaLn(a + b) - gammaLn(a) - gammaLn(b));
  }

  function betaCDF(x, a, b) {
    return betainc(x, a, b);
  }

  function expPDF(x, lam) {
    return x < 0 ? 0 : lam * Math.exp(-lam * x);
  }

  function expCDF(x, lam) {
    return x < 0 ? 0 : 1 - Math.exp(-lam * x);
  }

  function binomPMF(k, n, p) {
    if (k < 0 || k > n || !Number.isInteger(k)) return 0;
    if (p === 0) return k === 0 ? 1 : 0;
    if (p === 1) return k === n ? 1 : 0;
    return Math.exp(logFact(n) - logFact(k) - logFact(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }

  function binomCDF(k, n, p) {
    let s = 0;
    for (let i = 0; i <= Math.floor(k); i++) s += binomPMF(i, n, p);
    return Math.min(1, s);
  }

  function poisPMF(k, lam) {
    if (k < 0 || !Number.isInteger(k)) return 0;
    if (lam === 0) return k === 0 ? 1 : 0;
    return Math.exp(k * Math.log(lam) - lam - logFact(k));
  }

  function poisCDF(k, lam) {
    let s = 0;
    for (let i = 0; i <= Math.floor(k); i++) s += poisPMF(i, lam);
    return Math.min(1, s);
  }

  function geomPMF(k, p) {
    // Support k = 1, 2, ... (trials until first success)
    return k < 1 ? 0 : Math.pow(1 - p, k - 1) * p;
  }

  function negBinomPMF(k, r, p) {
    // k = total trials for r-th success (k >= r)
    return k < r ? 0 : nCr(k - 1, r - 1) * Math.pow(p, r) * Math.pow(1 - p, k - r);
  }

  function hyperGeomPMF(k, N, K, n) {
    if (k < Math.max(0, n - (N - K)) || k > Math.min(n, K)) return 0;
    return (nCr(K, k) * nCr(N - K, n - k)) / nCr(N, n);
  }

  // Descriptive stats
  function mean(arr) { return arr.reduce((a, b) => a + b, 0) / arr.length; }
  function median(arr) {
    const s = arr.slice().sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function variance(arr, sample = false) {
    const mu = mean(arr);
    const ss = arr.reduce((s, x) => s + (x - mu) ** 2, 0);
    return ss / (arr.length - (sample ? 1 : 0));
  }
  function sd(arr, sample = false) { return Math.sqrt(variance(arr, sample)); }

  function ols(xs, ys) {
    const mx = mean(xs), my = mean(ys);
    let sxx = 0, syy = 0, sxy = 0;
    for (let i = 0; i < xs.length; i++) {
      const dx = xs[i] - mx, dy = ys[i] - my;
      sxx += dx * dx; syy += dy * dy; sxy += dx * dy;
    }
    const slope = sxx ? sxy / sxx : 0;
    const intercept = my - slope * mx;
    const r = (sxx && syy) ? sxy / Math.sqrt(sxx * syy) : 0;
    const sse = xs.reduce((acc, x, i) => acc + (ys[i] - (intercept + slope * x)) ** 2, 0);
    const rmse = Math.sqrt(sse / Math.max(1, xs.length));
    return { slope, intercept, r, r2: r * r, mx, my, sxx, syy, sxy, sse, rmse };
  }

  // Seeded PRNG (mulberry32) & Box-Muller
  function rng(seed = 12345) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randNorm(rand = Math.random) {
    let u = 0, v = 0;
    while (u === 0) u = rand();
    while (v === 0) v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * PI * v);
  }

  // Safe recursive-descent math expression evaluator for answers & calculator
  function evalExpr(raw, vars = {}) {
    if (typeof raw !== 'string') return NaN;
    let s = raw.trim()
      .replace(/[−–—]/g, '-')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/√/g, 'sqrt')
      .replace(/,/g, '.');
    if (!s) return NaN;

    // Handle trailing percent like "45%" -> 0.45 (only when single token or simple number%)
    s = s.replace(/(\d+(?:\.\d+)?)\s*%/g, '($1/100)');

    // Tokenize
    const tokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/\d|\./.test(ch)) {
        let num = '';
        while (i < s.length && /[\d.]/.test(s[i])) num += s[i++];
        if (i < s.length && (s[i] === 'e' || s[i] === 'E') && /[\d+-]/.test(s[i + 1] || '')) {
          num += s[i++];
          if (s[i] === '+' || s[i] === '-') num += s[i++];
          while (i < s.length && /\d/.test(s[i])) num += s[i++];
        }
        const val = Number(num);
        if (!Number.isFinite(val)) return NaN;
        tokens.push({ t: 'num', v: val });
        continue;
      }
      if (/[a-zA-Z_]/.test(ch)) {
        let id = '';
        while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) id += s[i++];
        tokens.push({ t: 'id', v: id.toLowerCase() });
        continue;
      }
      if ('+-*/^()!'.includes(ch)) {
        tokens.push({ t: 'op', v: ch });
        i++;
        continue;
      }
      return NaN;
    }

    // Insert implicit multiplication (e.g. 2pi, 2(3+1), (2)(3), 2x)
    const out = [];
    for (let k = 0; k < tokens.length; k++) {
      const cur = tokens[k], prev = out[out.length - 1];
      if (prev) {
        const prevVal = prev.t === 'num' || (prev.t === 'op' && (prev.v === ')' || prev.v === '!')) || (prev.t === 'id' && (prev.v in vars || prev.v === 'pi' || prev.v === 'e'));
        const curStarts = cur.t === 'num' || cur.t === 'id' || (cur.t === 'op' && cur.v === '(');
        if (prevVal && curStarts) out.push({ t: 'op', v: '*' });
      }
      out.push(cur);
    }

    let pos = 0;
    const peek = () => out[pos];
    const next = () => out[pos++];

    function parseAdd() {
      let left = parseMul();
      while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        const op = next().v;
        const right = parseMul();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseMul() {
      let left = parseUnary();
      while (peek() && peek().t === 'op' && (peek().v === '*' || peek().v === '/')) {
        const op = next().v;
        const right = parseUnary();
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        const op = next().v;
        const v = parseUnary();
        return op === '-' ? -v : v;
      }
      return parsePow();
    }

    function parsePow() {
      let base = parsePostfix();
      if (peek() && peek().t === 'op' && peek().v === '^') {
        next();
        const exp = parseUnary();
        base = Math.pow(base, exp);
      }
      return base;
    }

    function parsePostfix() {
      let val = parsePrimary();
      while (peek() && peek().t === 'op' && peek().v === '!') {
        next();
        val = fact(val);
      }
      return val;
    }

    const fns = {
      sqrt: Math.sqrt, abs: Math.abs, sin: Math.sin, cos: Math.cos, tan: Math.tan,
      asin: Math.asin, acos: Math.acos, atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
      ln: Math.log, log: Math.log10, log10: Math.log10, log2: Math.log2, exp: Math.exp,
      floor: Math.floor, ceil: Math.ceil, round: Math.round,
      phi: x => normCDF(x), normcdf: x => normCDF(x), normpdf: x => normPDF(x), erf
    };

    function parsePrimary() {
      const tok = peek();
      if (!tok) return NaN;
      if (tok.t === 'num') { next(); return tok.v; }
      if (tok.t === 'op' && tok.v === '(') {
        next();
        const v = parseAdd();
        if (!peek() || peek().t !== 'op' || peek().v !== ')') return NaN;
        next();
        return v;
      }
      if (tok.t === 'id') {
        next();
        if (tok.v === 'pi') return PI;
        if (tok.v === 'e') return E;
        if (Object.prototype.hasOwnProperty.call(vars, tok.v)) return vars[tok.v];
        if (fns[tok.v]) {
          if (peek() && peek().t === 'op' && peek().v === '(') {
            next();
            const arg = parseAdd();
            if (!peek() || peek().t !== 'op' || peek().v !== ')') return NaN;
            next();
            return fns[tok.v](arg);
          }
          // Allow sqrt2 or ln2 shorthand if immediately followed by primary
          return fns[tok.v](parseUnary());
        }
        return NaN;
      }
      return NaN;
    }

    const res = parseAdd();
    if (pos !== out.length || !Number.isFinite(res)) return NaN;
    return res;
  }

  return {
    PI, E, SQRT2, SQRT2PI,
    gcd, lcm, frac, fmt, fact, logFact, gammaLn, nCr, nPr,
    erf, normPDF, normCDF, normInv, gammainc, betainc,
    tPDF, tCDF, chi2PDF, chi2CDF, gammaPDF, gammaCDF, betaPDF, betaCDF,
    expPDF, expCDF, binomPMF, binomCDF, poisPMF, poisCDF, geomPMF, negBinomPMF, hyperGeomPMF,
    mean, median, variance, sd, ols, rng, randNorm, evalExpr
  };
})();

// Advanced Probability, Statistics & Foundations Expansion (+75 lessons -> 400+ total)
(() => {
  const { frac, fmt, fact, nCr, normCDF, normInv, binomPMF, poisPMF, hyperGeomPMF } = M;

  // --------------------------------------------------------------------------
  // EXTRA PROBABILITY (+35 lessons)
  // --------------------------------------------------------------------------
  addBatch(2, 'Applied & Advanced Probability', [
    {
      slug: 'p_dice_sum', name: 'Two-dice sum probabilities', tier: 1, prereqs: ['p_sample_space'],
      rule: 'When rolling two fair 6-sided dice (36 outcomes), the number of ways to roll sum s (2 ≤ s ≤ 12) is 6 − |s − 7|.',
      hint: 'Count pairs (i, j) summing to s and divide by 36.',
      gen: (a, b) => {
        const s = Math.min(12, Math.max(2, a + 2));
        const ways = 6 - Math.abs(s - 7);
        return [`Two fair 6-sided dice are rolled. Find the probability their sum is ${s}.`, ways / 36, `Ways to sum to ${s} = ${ways} out of 36 ⇒ ${frac(ways, 36)}.`];
      }
    },
    {
      slug: 'p_cond_dice', name: 'Conditional dice sums', tier: 2, prereqs: ['p_dice_sum', 'p_conditional'],
      rule: 'Restrict to the outcomes satisfying the given condition, then count how many satisfy the target event.',
      hint: 'If the first die is fixed at k, only the second die varies over 1..6.',
      gen: (a, b) => {
        const k = Math.min(6, a);
        const target = Math.min(k + 5, k + 2);
        const ways = 7 - (target - k);
        return [`Two fair 6-sided dice are rolled. Given the first die is ${k}, find P(sum ≥ ${target}).`, ways / 6, `Need second die ≥ ${target - k}, which gives ${ways} of 6 outcomes = ${frac(ways, 6)}.`];
      }
    },
    {
      slug: 'p_binom_at_most_1', name: 'Binomial cumulative P(X ≤ 1)', tier: 3, prereqs: ['p_binomial'], visual: 'binomial',
      rule: 'P(X ≤ 1) = P(X = 0) + P(X = 1) = (1 − p)ⁿ + n·p·(1 − p)ⁿ⁻¹.',
      hint: 'Add P(X = 0) and P(X = 1).',
      gen: (a, b) => {
        const p = 1 / b, ans = (1 - p) ** a + a * p * (1 - p) ** (a - 1);
        return [`X ~ Binomial(${a}, 1/${b}). Find P(X ≤ 1).`, ans, `(1−1/${b})^${a} + ${a}(1/${b})(1−1/${b})^${a - 1} ≈ ${fmt(ans)}.`];
      }
    },
    {
      slug: 'p_hypergeom_exact', name: 'Hypergeometric exact probability', tier: 3, prereqs: ['p_hypergeom_ev'],
      rule: 'P(X = k) = C(K, k) C(N − K, n − k) / C(N, n) when drawing n without replacement from N (K successes).',
      hint: 'Compute C(K, 1) × C(N−K, 1) / C(N, 2) for 1 of each.',
      gen: (a, b) => [`An urn has ${a} red and ${b} white balls. Draw 2 without replacement. Find P(1 red and 1 white).`, hyperGeomPMF(1, a + b, a, 2), `C(${a},1)C(${b},1) / C(${a + b},2) = ${frac(2 * a * b, (a + b) * (a + b - 1))}.`]
    },
    {
      slug: 'p_hypergeom_var', name: 'Hypergeometric variance', tier: 4, prereqs: ['p_hypergeom_ev', 's_fpc'],
      rule: 'Var(X) = n · p(1 − p) · (N − n)/(N − 1), where p = K/N. Sampling without replacement shrinks variance.',
      hint: 'Multiply Binomial variance np(1−p) by (N − n)/(N − 1).',
      gen: (a, b) => {
        const N = 2 * b, K = b, n = a;
        const v = n * 0.25 * (N - n) / (N - 1);
        return [`Draw n = ${n} without replacement from N = ${N} balls (half red). Find Var(red balls drawn).`, v, `${n}(0.25)(${N - n}/${N - 1}) = ${frac(n * (N - n), 4 * (N - 1))}.`];
      }
    },
    {
      slug: 'p_pois_approx_binom', name: 'Poisson approximation to Binomial', tier: 3, prereqs: ['p_poisson', 'p_binomial'], visual: 'poisson',
      rule: 'When n is large and p is small, Binomial(n, p) ≈ Poisson(λ = np).',
      hint: 'Set λ = np and evaluate P(X = 1) = λe^(−λ).',
      gen: (a, b) => {
        const lam = a / 2;
        return [`n = ${a * 50} trials each succeed with p = 0.01. Use the Poisson approximation (λ = np) to estimate P(X = 1).`, poisPMF(1, lam), `λ = ${lam}. P(X = 1) ≈ ${lam}e^(−${lam}) ≈ ${fmt(poisPMF(1, lam))}.`];
      }
    },
    {
      slug: 'p_pois_cond_binom', name: 'Poisson conditioned on sum is Binomial', tier: 4, prereqs: ['p_poisson_sum'], visual: 'binomial',
      rule: 'If X ~ Pois(λ₁) and Y ~ Pois(λ₂) are independent, then X | (X + Y = n) ~ Binomial(n, λ₁/(λ₁ + λ₂)).',
      hint: 'Conditional mean of X given X + Y = n is n · λ₁ / (λ₁ + λ₂).',
      gen: (a, b) => [`Independent X ~ Pois(${a}) and Y ~ Pois(${b}). Given X + Y = 10, find E[X | X + Y = 10].`, 10 * a / (a + b), `X | (X+Y=10) ~ Bin(10, ${a}/${a + b}), so E = ${frac(10 * a, a + b)}.`]
    },
    {
      slug: 'p_negbinom_var', name: 'Negative binomial variance', tier: 4, prereqs: ['p_negbinom'],
      rule: 'For X = total trials to reach r successes with prob p, Var(X) = r(1 − p) / p².',
      hint: 'Compute r(1 − p) / p².',
      gen: (a, b) => [`Trials succeed with p = 1/${a}. Find the variance of the number of trials needed for ${b} successes.`, b * (1 - 1 / a) * a * a, `${b}(1 − 1/${a}) / (1/${a})² = ${b * a * (a - 1)}.`]
    },
    {
      slug: 'p_geom_sum_tail', name: 'Geometric tail probability P(X > k)', tier: 3, prereqs: ['p_geom_pmf'],
      rule: 'The first success occurs AFTER trial k iff the first k trials all fail: P(X > k) = (1 − p)ᵏ.',
      hint: 'Compute (1 − p)^k.',
      gen: (a, b) => [`Each attempt succeeds with prob 1/${b}. Find the probability it takes MORE than ${a} attempts to get the first success.`, ((b - 1) / b) ** a, `(${b - 1}/${b})^${a} ≈ ${fmt(((b - 1) / b) ** a)}.`]
    },
    {
      slug: 'p_exp_max', name: 'Expected maximum of two exponentials', tier: 4, prereqs: ['p_exp_min'], visual: 'exponential',
      rule: 'For two independent Exp(λ) variables, wait time to first is 1/(2λ) and remaining wait for second is 1/λ (memorylessness), so E[max] = 3 / (2λ).',
      hint: 'E[max(X₁, X₂)] = E[X₁] + E[X₂] − E[min(X₁, X₂)].',
      gen: (a, b) => [`Two independent parallel parts have lifetimes Exp(rate 1/${a}) and Exp(rate 1/${b}). Find E[max lifetime].`, a + b - (a * b) / (a + b), `E[X] + E[Y] − E[min] = ${a} + ${b} − ${frac(a * b, a + b)} = ${fmt(a + b - (a * b) / (a + b))}.`]
    },
    {
      slug: 'p_weibull', name: 'Weibull survival function', tier: 4, prereqs: ['p_exp_cdf'], visual: 'exponential',
      rule: 'For Weibull with scale λ and shape k, survival is S(t) = P(T > t) = exp(−(t/λ)ᵏ). When k > 1, failure rate increases with age.',
      hint: 'Evaluate exp(−(t/λ)²).',
      gen: (a, b) => [`A machine lifetime is Weibull(shape k = 2, scale λ = ${b} yrs). Find P(survives past ${a} yrs).`, Math.exp(-((a / b) ** 2)), `exp(−(${a}/${b})²) ≈ ${fmt(Math.exp(-((a / b) ** 2)))}.`]
    },
    {
      slug: 'p_laplace', name: 'Laplace (double exponential) distribution', tier: 4, prereqs: ['p_exp_ev_var'],
      rule: 'For X ~ Laplace(μ, scale b), f(x) = (1/(2b)) exp(−|x − μ|/b), E[X] = μ, and Var(X) = 2b².',
      hint: 'Var(X) = 2b² and P(|X − μ| > t) = e^(−t/b).',
      gen: (a, b) => [`X ~ Laplace(mean = 0, scale = ${a}). Find P(|X| > ${b}).`, Math.exp(-b / a), `By symmetry, P(|X| > ${b}) = exp(−${b}/${a}) ≈ ${fmt(Math.exp(-b / a))}.`]
    },
    {
      slug: 'p_cauchy_median', name: 'Cauchy distribution (undefined mean)', tier: 4, prereqs: ['p_cont_median'],
      rule: 'Standard Cauchy has PDF 1/[π(1 + x²)] and CDF ½ + (1/π) arctan(x). Its mean does not exist, yet its median is x₀ and IQR is 2γ.',
      hint: 'Use P(−1 ≤ X ≤ 1) = 0.5 for Standard Cauchy; P(X ≤ x) = 0.5 + arctan(x)/π.',
      gen: (a, b) => [`X ~ Cauchy(location = ${b}, scale = ${a}). Find the upper quartile Q₃ (75th percentile).`, b + a, `For Cauchy(x₀, γ), Q₁ = x₀ − γ and Q₃ = x₀ + γ = ${b} + ${a} = ${b + a}.`]
    },
    {
      slug: 'p_chi2_ev_var', name: 'Chi-squared mean & variance', tier: 3, prereqs: ['p_std_normal_prob'], visual: 'normal',
      rule: 'If X ~ χ²_k (sum of k squared standard normals), then E[X] = k and Var(X) = 2k.',
      hint: 'Mean = df, Variance = 2 × df.',
      gen: (a, b) => [`If X ~ χ²_${b} and Y ~ χ²_${a} are independent, find Var(X + Y).`, 2 * (a + b), `X + Y ~ χ²_${a + b}, so Var = 2(${a + b}) = ${2 * (a + b)}.`]
    },
    {
      slug: 'p_t_dist_var', name: 'Student’s t variance', tier: 4, prereqs: ['p_chi2_ev_var'], visual: 'normal',
      rule: 'For T ~ t_ν with ν > 2 degrees of freedom, E[T] = 0 and Var(T) = ν / (ν − 2) > 1 (heavier tails than N(0, 1)).',
      hint: 'Compute df / (df − 2).',
      gen: (a, b) => [`Find the variance of Student’s t distribution with ν = ${b} degrees of freedom.`, b / (b - 2), `Var(T) = ${b} / (${b} − 2) = ${frac(b, b - 2)}.`]
    },
    {
      slug: 'p_order_kth', name: 'General k-th order statistic of Uniform(0, 1)', tier: 4, prereqs: ['p_order_stat_max', 'p_beta_dist'], visual: 'beta',
      rule: 'The k-th smallest of n i.i.d. Uniform(0, 1) draws follows Beta(k, n + 1 − k), with E[U_(k)] = k / (n + 1).',
      hint: 'Compute k / (n + 1).',
      gen: (a, b) => [`Draw n = ${b} independent Uniform(0, 1) numbers. Find the expected value of the ${a}-th smallest draw.`, a / (b + 1), `U_(${a}) ~ Beta(${a}, ${b + 1 - a}), so E = ${frac(a, b + 1)}.`]
    },
    {
      slug: 'p_order_range', name: 'Expected range of uniform draws', tier: 4, prereqs: ['p_order_stat_min', 'p_order_stat_max'],
      rule: 'For n i.i.d. Uniform(0, c) draws, E[Range] = E[max − min] = c · (n − 1) / (n + 1).',
      hint: 'Compute c × (n − 1) / (n + 1).',
      gen: (a, b) => [`Draw n = ${a} independent Uniform(0, ${b}) values. Find E[max − min].`, b * (a - 1) / (a + 1), `${b} × (${a} − 1)/(${a} + 1) = ${frac(b * (a - 1), a + 1)}.`]
    },
    {
      slug: 'p_convolution_disc', name: 'Convolution of independent discrete RVs', tier: 4, prereqs: ['p_joint_marg'],
      rule: 'For independent X and Y, P(X + Y = s) = Σ_k P(X = k) P(Y = s − k).',
      hint: 'Multiply matching probabilities whose indices sum to the target.',
      gen: (a, b) => [`Independent X, Y ∈ {0, 1} have P(X=1) = ${a}/10 and P(Y=1) = ${b}/20. Find P(X + Y = 1).`, (a / 10) * (1 - b / 20) + (1 - a / 10) * (b / 20), `P(1,0) + P(0,1) = (${a / 10})(${fmt(1 - b / 20)}) + (${fmt(1 - a / 10)})(${b / 20}) = ${fmt((a / 10) * (1 - b / 20) + (1 - a / 10) * (b / 20))}.`]
    },
    {
      slug: 'p_cantelli', name: 'One-sided Chebyshev (Cantelli’s) bound', tier: 5, prereqs: ['p_chebyshev'],
      rule: 'For any RV with mean μ and variance σ², P(X − μ ≥ c) ≤ σ² / (σ² + c²) for c > 0 (tighter than two-sided Chebyshev!).',
      hint: 'Compute σ² / (σ² + c²).',
      gen: (a, b) => [`X has mean 0 and SD ${a}. Use Cantelli’s inequality to upper-bound P(X ≥ ${b}).`, (a * a) / (a * a + b * b), `${a}² / (${a}² + ${b}²) = ${frac(a * a, a * a + b * b)}.`]
    },
    {
      slug: 'p_martingale_opt', name: 'Martingales & optional stopping', tier: 5, prereqs: ['p_gambler_fair'],
      rule: 'A martingale satisfies E[M_{n+1} | F_n] = M_n. Under optional stopping, E[M_τ] = M₀.',
      hint: 'At stopping time τ, expected wealth equals starting wealth M₀.',
      gen: (a, b) => [`A fair bet starts at M₀ = £${a}. You stop when wealth hits £0 or £${b}. By optional stopping, find P(hit £${b}).`, a / b, `E[M_τ] = ${b}·p + 0·(1−p) = ${a} ⇒ p = ${frac(a, b)}.`]
    },
    {
      slug: 'p_gambler_biased', name: 'Gambler’s ruin (biased coin)', tier: 5, prereqs: ['p_gambler_fair'],
      rule: 'With win prob p ≠ ½ and q = 1 − p, starting at k with target N, P(reach N) = [1 − (q/p)ᵏ] / [1 − (q/p)ᴺ].',
      hint: 'Compute r = q/p, then (1 − r^k) / (1 − r^N).',
      gen: (a, b) => {
        const p = 0.6, q = 0.4, r = q / p, k = 1, N = Math.min(5, a);
        const ans = (1 - r ** k) / (1 - r ** N);
        return [`Win prob is p = 0.6 each £1 bet. Starting with £1, find P(reach £${N} before £0).`, ans, `r = 0.4/0.6 = 2/3. P = (1 − 2/3) / (1 − (2/3)^${N}) ≈ ${fmt(ans)}.`];
      }
    },
    {
      slug: 'p_absorbing_markov', name: 'Absorbing Markov chain expected steps', tier: 5, prereqs: ['p_markov_stat'], visual: 'markov',
      rule: 'First-step analysis: set E[T_i] = 1 + Σ P_{ij} E[T_j] and solve the linear equations.',
      hint: 'If from state A you absorb with prob p or stay in A with prob 1−p, E[T_A] = 1/p.',
      gen: (a, b) => [`Each day a job finishes with prob ${a}/${b}, else stays in progress. Starting in progress, find expected days to finish.`, b / a, `E[T] = 1 + (1 − ${a}/${b})E[T] ⇒ E[T] = ${frac(b, a)} days.`]
    },
    {
      slug: 'p_poisson_unif', name: 'Conditional arrival times in Poisson process', tier: 4, prereqs: ['p_poisson_split', 'p_unif_cont'],
      rule: 'Given N(T) = n arrivals in [0, T], the unordered arrival times are i.i.d. Uniform(0, T).',
      hint: 'Given 1 arrival in [0, T], its arrival time is Uniform(0, T).',
      gen: (a, b) => [`Exactly 1 Poisson arrival occurred in [0, ${b}] hours. Find the probability it occurred during the first ${a} hours.`, a / b, `Arrival time is Uniform(0, ${b}), so P(T₁ ≤ ${a}) = ${frac(a, b)}.`]
    },
    {
      slug: 'p_renewal_rate', name: 'Elementary renewal theorem', tier: 4, prereqs: ['p_exp_ev_var'],
      rule: 'If inter-renewal times have finite mean μ, the long-run renewal rate is lim N(t)/t = 1/μ.',
      hint: 'Long-run replacement rate per unit time is 1 / E[lifetime].',
      gen: (a, b) => [`A bulb lasts on average ${a} months and takes ${b - a} months to replace. Find the long-run fraction of time the bulb is working.`, a / b, `Cycle length = ${b} months, working time = ${a} months ⇒ ${frac(a, b)}.`]
    },
    {
      slug: 'p_secretary', name: 'Optimal stopping & 1/e secretary rule', tier: 4, prereqs: ['p_surprisal'],
      rule: 'In the classic secretary problem for large n, reject the first n/e ≈ 0.368n candidates to benchmark, then pick the first better one; success prob ≈ 1/e ≈ 0.368.',
      hint: 'Compute round(n / e).',
      gen: (a, b) => [`Using the 1/e optimal stopping rule on ${b * 10} candidates, approximately how many initial candidates should you observe and reject?`, (b * 10) / Math.E, `${b * 10} / e ≈ ${fmt((b * 10) / Math.E)}.`]
    },
    {
      slug: 'p_mutual_info', name: 'Joint entropy & mutual information', tier: 5, prereqs: ['p_entropy_bin'],
      rule: 'Mutual information I(X; Y) = H(X) + H(Y) − H(X, Y). If X and Y are independent, I(X; Y) = 0 and H(X, Y) = H(X) + H(Y).',
      hint: 'Use I(X; Y) = H(X) + H(Y) − H(X, Y).',
      gen: (a, b) => [`H(X) = ${b / 2} bits, H(Y) = ${a / 2} bits, and joint entropy H(X, Y) = ${(a + b) / 2 - 0.5} bits. Find mutual information I(X; Y).`, 0.5, `I(X; Y) = ${b / 2} + ${a / 2} − ${(a + b) / 2 - 0.5} = 0.5 bits.`]
    },
    {
      slug: 'p_evpi', name: 'Expected value of perfect information (EVPI)', tier: 4, prereqs: ['p_fair_price'],
      rule: 'EVPI = E[best decision with hindsight] − max(E[decision without information]). It is the maximum rational price for a perfect forecast.',
      hint: 'Compare expected payoff with perfect foresight to expected payoff of the best fixed choice.',
      gen: (a, b) => [`With 50/50 chance of Boom (+£${b * 10}) or Bust (−£${a * 10}) if you invest (else £0). Find EVPI.`, 0.5 * a * 10, `With foresight: invest only in Boom ⇒ E = £${5 * b}. Without foresight: invest ⇒ E = £${5 * (b - a)}. EVPI = £${5 * a}.`]
    },
    {
      slug: 'p_monte_carlo_se', name: 'Monte Carlo estimation error', tier: 4, prereqs: ['s_prop_se'], visual: 'clt',
      rule: 'Estimating p via N independent Monte Carlo samples has standard error √[p(1−p)/N] ≤ 1/(2√N).',
      hint: 'Compute 1 / (2√N) for worst-case SE.',
      gen: (a, b) => [`Using N = ${4 * b * b} Monte Carlo trials, what is the maximum possible standard error 1/(2√N) of the estimated probability?`, 1 / (4 * b), `1 / (2 × ${2 * b}) = 1/${4 * b} = ${fmt(1 / (4 * b))}.`]
    },
    {
      slug: 'p_importance_weight', name: 'Importance sampling weights', tier: 5, prereqs: ['p_pdf_prob'],
      rule: 'To estimate E_p[f(X)] using draws from proposal q, weight each sample by the likelihood ratio w(x) = p(x) / q(x).',
      hint: 'Divide target density p(x) by proposal density q(x).',
      gen: (a, b) => [`Target density at x is ${a}/20 and proposal density is ${b}/40. Find the importance weight w(x) = p(x)/q(x).`, (2 * a) / b, `(${a}/20) / (${b}/40) = ${frac(2 * a, b)}.`]
    },
    {
      slug: 'p_expected_min_geom', name: 'Minimum of independent geometrics', tier: 4, prereqs: ['p_geom_ev_var'],
      rule: 'If X ~ Geom(p₁) and Y ~ Geom(p₂) independently, min(X, Y) ~ Geom(p₁ + p₂ − p₁p₂).',
      hint: 'Combined success probability per round is 1 − (1−p₁)(1−p₂).',
      gen: (a, b) => {
        const p1 = a / 10, p2 = 0.5, pm = p1 + p2 - p1 * p2;
        return [`Two independent machines fail each day with probs ${a}/10 and 0.5. Find expected days until the FIRST failure.`, 1 / pm, `p_min = ${p1} + 0.5 − ${fmt(0.5 * p1)} = ${fmt(pm)}, E[min] = ${fmt(1 / pm)} days.`];
      }
    }
  ]);

  // --------------------------------------------------------------------------
  // EXTRA STATISTICS (+35 lessons)
  // --------------------------------------------------------------------------
  addBatch(3, 'Advanced & Applied Statistics', [
    {
      slug: 's_kaplan_meier', name: 'Survival analysis (Kaplan–Meier step)', tier: 4, prereqs: ['p_mult_rule'],
      rule: 'Kaplan–Meier updates survival at event time t_i via Ŝ(t_i) = Ŝ(t_{i−1}) · (1 − d_i / n_i), where d_i events occur among n_i at risk.',
      hint: 'Multiply previous survival by (1 − deaths / at-risk).',
      gen: (a, b) => [`Survival before t = 1 is 0.8. At t = 1, ${a} of ${b * 2} at-risk patients experience the event. Find Ŝ(1).`, 0.8 * (1 - a / (2 * b)), `0.8 × (1 − ${a}/${2 * b}) = ${fmt(0.8 * (1 - a / (2 * b)))}.`]
    },
    {
      slug: 's_hazard_rate', name: 'Hazard function & constant hazard', tier: 4, prereqs: ['p_exp_cdf'],
      rule: 'The instantaneous hazard is h(t) = f(t) / S(t). For constant hazard λ, survival is S(t) = e^(−λt) and median survival is (ln 2)/λ.',
      hint: 'Hazard ratio compares h₁(t) / h₀(t).',
      gen: (a, b) => [`Control group has constant hazard ${b}/100 per month; treatment has hazard ${a}/100 per month. Find the hazard ratio (treatment / control).`, a / b, `HR = (${a}/100) / (${b}/100) = ${frac(a, b)}.`]
    },
    {
      slug: 's_did_estimator', name: 'Causal inference: Difference-in-Differences', tier: 4, prereqs: ['s_diff_means_se'],
      rule: 'DiD = (Ȳ_{T,post} − Ȳ_{T,pre}) − (Ȳ_{C,post} − Ȳ_{C,pre}), removing both baseline group differences and common time trends.',
      hint: 'Subtract the control group’s change from the treated group’s change.',
      gen: (a, b) => [`Treated rose from 50 to ${50 + b * 2}; Control rose from 40 to ${40 + a * 2}. Find the Difference-in-Differences treatment effect.`, 2 * (b - a), `(${2 * b}) − (${2 * a}) = ${2 * (b - a)}.`]
    },
    {
      slug: 's_iv_wald', name: 'Instrumental variables (Wald estimator)', tier: 5, prereqs: ['s_did_estimator'],
      rule: 'With binary instrument Z, the causal effect of treatment D on outcome Y is β_IV = (E[Y|Z=1] − E[Y|Z=0]) / (E[D|Z=1] − E[D|Z=0]) (ITT / compliance).',
      hint: 'Divide the Intent-to-Treat effect by the compliance rate.',
      gen: (a, b) => [`An encouragement raises outcomes by £${b * 10} (ITT) and boosts programme uptake by ${a * 10}%. Find the IV (LATE) causal effect.`, (b * 10) / (a / 10), `£${b * 10} / ${a / 10} = £${fmt(100 * b / a)}.`]
    },
    {
      slug: 's_ipw', name: 'Inverse probability weighting (IPW)', tier: 5, prereqs: ['p_importance_weight'],
      rule: 'In observational studies with propensity score e(x) = P(T = 1 | X = x), treated units receive weight 1/e(x) and controls 1/(1 − e(x)).',
      hint: 'For a treated unit, IPW weight is 1 / propensity score.',
      gen: (a, b) => [`A treated patient has propensity score e(x) = ${a}/${b}. Find their IPW weight.`, b / a, `w = 1 / (${a}/${b}) = ${frac(b, a)}.`]
    },
    {
      slug: 's_pca_var', name: 'PCA proportion of variance explained', tier: 4, prereqs: ['f3_eigenvalues'],
      rule: 'Principal components are eigenvectors of the covariance matrix; PC_k explains λ_k / Σ λ_j of total variance.',
      hint: 'Divide the top eigenvalue by the sum of all eigenvalues.',
      gen: (a, b) => [`A 3D covariance matrix has eigenvalues ${b}, ${a}, and 1. What fraction of total variance is explained by PC1?`, b / (a + b + 1), `${b} / (${b} + ${a} + 1) = ${frac(b, a + b + 1)}.`]
    },
    {
      slug: 's_bootstrap_oob', name: 'Bootstrap out-of-bag probability', tier: 4, prereqs: ['p_at_least_one'],
      rule: 'When sampling n items with replacement from n, a specific item is omitted with probability (1 − 1/n)ⁿ → 1/e ≈ 0.368.',
      hint: 'Compute (1 − 1/n)^n.',
      gen: (a, b) => [`In a bootstrap sample of size n = ${b} drawn with replacement from ${b} points, find the exact probability a given point is NOT selected.`, ((b - 1) / b) ** b, `((${b} − 1)/${b})^${b} ≈ ${fmt(((b - 1) / b) ** b)}.`]
    },
    {
      slug: 's_jackknife', name: 'Leave-one-out jackknife mean', tier: 3, prereqs: ['s_arith_mean'],
      rule: 'The leave-one-out mean omitting x_i is x̄_{(−i)} = (n x̄ − x_i) / (n − 1).',
      hint: 'Subtract the omitted value from the total sum and divide by (n − 1).',
      gen: (a, b) => [`5 values have mean ${b}. Omitting the value ${a}, find the leave-one-out mean of the remaining 4 values.`, (5 * b - a) / 4, `(5×${b} − ${a}) / 4 = ${frac(5 * b - a, 4)}.`]
    },
    {
      slug: 's_benjamini_hochberg', name: 'Benjamini–Hochberg FDR threshold', tier: 4, prereqs: ['s_bonferroni'],
      rule: 'Ordering m p-values p_(1) ≤ … ≤ p_(m), the k-th BH critical threshold at FDR level q is (k / m) · q.',
      hint: 'Multiply (rank k / total tests m) by q.',
      gen: (a, b) => [`Testing m = ${b * 2} hypotheses at FDR q = 0.10, find the BH threshold for the ${a}-th smallest p-value.`, (a / (2 * b)) * 0.1, `(${a} / ${2 * b}) × 0.10 = ${fmt((a / (2 * b)) * 0.1)}.`]
    },
    {
      slug: 's_roc_fpr', name: 'False positive rate & specificity', tier: 2, prereqs: ['s_precision_recall'],
      rule: 'Specificity = TN / (TN + FP), and False Positive Rate FPR = 1 − Specificity = FP / (TN + FP).',
      hint: 'Divide FP by all actual negatives (TN + FP).',
      gen: (a, b) => [`Among ${b * 10} healthy patients, a screen produces ${a} false positives. Find the Specificity.`, (10 * b - a) / (10 * b), `TN = ${10 * b - a}. Specificity = ${frac(10 * b - a, 10 * b)}.`]
    },
    {
      slug: 's_brier_score', name: 'Brier score for probability forecasts', tier: 3, prereqs: ['s_bias_mse'],
      rule: 'Brier score BS = (1/n) Σ (p_i − y_i)² measures calibration and sharpness of probabilistic predictions (0 is perfect).',
      hint: 'Compute (predicted probability − actual outcome)².',
      gen: (a, b) => [`A weather model forecasts rain probability ${a}/10 on a day it rains (y = 1) and ${a}/10 on a dry day (y = 0). Find the mean Brier score.`, (((a / 10 - 1) ** 2) + ((a / 10) ** 2)) / 2, `[(${fmt(a / 10 - 1)})² + (${a / 10})²] / 2 = ${fmt((((a / 10 - 1) ** 2) + ((a / 10) ** 2)) / 2)}.`]
    },
    {
      slug: 's_log_loss', name: 'Log-loss (negative log-likelihood)', tier: 4, prereqs: ['p_cross_entropy', 's_brier_score'],
      rule: 'Binary log-loss averages −[y ln p + (1 − y) ln(1 − p)]. Confident wrong predictions incur huge penalties.',
      hint: 'For y = 0 and predicted prob p, loss is −ln(1 − p).',
      gen: (a, b) => [`Event does NOT happen (y = 0), but model predicted p = ${a}/${b}. Find the log-loss in nats.`, -Math.log(1 - a / b), `−ln(1 − ${a}/${b}) = −ln(${b - a}/${b}) ≈ ${fmt(-Math.log(1 - a / b))}.`]
    },
    {
      slug: 's_k_fold_cv', name: 'k-fold cross-validation train/val sizes', tier: 2, prereqs: ['s_mean_median'],
      rule: 'In k-fold CV on N samples, each fold trains on N(k − 1)/k points and validates on N/k points.',
      hint: 'Training fraction per fold is (k − 1) / k.',
      gen: (a, b) => [`You run ${a}-fold cross-validation on ${a * b * 10} rows. How many rows are in each training split?`, (a - 1) * b * 10, `(${a} − 1)/${a} × ${a * b * 10} = ${(a - 1) * b * 10}.`]
    },
    {
      slug: 's_cohen_kappa', name: 'Inter-rater agreement (Cohen’s κ)', tier: 4, prereqs: ['s_chi2_expected'],
      rule: 'Cohen’s κ = (p_o − p_e) / (1 − p_e) adjusts observed agreement p_o for chance agreement p_e.',
      hint: 'Compute (p_o − p_e) / (1 − p_e).',
      gen: (a, b) => {
        const pe = 0.5, po = (50 + a * 5) / 100;
        return [`Two raters agree ${Math.round(po * 100)}% of the time, while chance agreement is 50%. Find Cohen’s κ.`, (po - pe) / (1 - pe), `(${po} − 0.5) / (1 − 0.5) = ${fmt((po - pe) / (1 - pe))}.`];
      }
    },
    {
      slug: 's_gini_impurity', name: 'Decision tree Gini impurity', tier: 3, prereqs: ['p_bernoulli'],
      rule: 'For binary class proportions p and 1 − p, Gini impurity is 1 − p² − (1 − p)² = 2p(1 − p).',
      hint: 'Compute 2p(1 − p).',
      gen: (a, b) => [`A decision tree node has ${a} positive and ${b - a} negative samples. Find its Gini impurity.`, 2 * (a / b) * (1 - a / b), `2(${a}/${b})(${b - a}/${b}) = ${frac(2 * a * (b - a), b * b)}.`]
    },
    {
      slug: 's_info_gain', name: 'Information gain for tree splits', tier: 4, prereqs: ['p_entropy_bin', 's_gini_impurity'],
      rule: 'Information Gain = H(parent) − Σ (n_c / n) H(child_c). Pure children have entropy 0.',
      hint: 'Subtract the weighted average child entropy from the parent entropy.',
      gen: (a, b) => [`A parent node has entropy 1 bit and splits 50/50 into two children of entropies ${a}/20 and ${b}/20 bits. Find the information gain.`, 1 - (a + b) / 40, `1 − 0.5(${a}/20 + ${b}/20) = ${frac(40 - a - b, 40)} bits.`]
    },
    {
      slug: 's_mahalanobis', name: 'Standardised distance & Mahalanobis intuition', tier: 4, prereqs: ['s_normal'],
      rule: 'For uncorrelated variables, squared Mahalanobis distance is Σ (x_j − μ_j)² / σ_j² = Σ z_j².',
      hint: 'Sum the squared z-scores across dimensions.',
      gen: (a, b) => [`Independent features have z-scores z₁ = ${a}/2 and z₂ = ${b}/2. Find the squared Mahalanobis distance D².`, (a * a + b * b) / 4, `(${a}/2)² + (${b}/2)² = ${frac(a * a + b * b, 4)}.`]
    },
    {
      slug: 's_cronbach_alpha', name: 'Reliability & Spearman–Brown prophecy', tier: 4, prereqs: ['s_corr'],
      rule: 'Doubling the length of a parallel test raises reliability r to r_new = 2r / (1 + r); multiplying by k gives kr / (1 + (k−1)r).',
      hint: 'Use 2r / (1 + r) for doubling test length.',
      gen: (a, b) => {
        const r = a / b;
        return [`A quiz has reliability r = ${a}/${b}. Using the Spearman–Brown formula, what is its reliability if you double the number of items?`, (2 * r) / (1 + r), `2(${a}/${b}) / (1 + ${a}/${b}) = ${frac(2 * a, a + b)}.`];
      }
    },
    {
      slug: 's_delta_method', name: 'The Delta method for variance', tier: 5, prereqs: ['f3_chain_rule', 's_se'],
      rule: 'If √n(θ̂ − θ) ≈ N(0, σ²), then Var(g(θ̂)) ≈ [g′(θ)]² · Var(θ̂).',
      hint: 'Multiply Var(θ̂) by [g′(θ)]².',
      gen: (a, b) => [`An estimator has μ = ${a} and Var(θ̂) = 1/${b}. Use the Delta method to approximate Var(θ̂²).`, (4 * a * a) / b, `g′(x) = 2x ⇒ [2(${a})]² × (1/${b}) = ${frac(4 * a * a, b)}.`]
    },
    {
      slug: 's_icc', name: 'Intraclass correlation (ICC) & design effect', tier: 4, prereqs: ['s_anova_ss'],
      rule: 'In cluster sampling with cluster size m and intraclass correlation ρ, the Design Effect is DEFF = 1 + (m − 1)ρ, inflating variance.',
      hint: 'Compute 1 + (m − 1) · ρ.',
      gen: (a, b) => [`Cluster trials have m = ${b + 1} patients per clinic and ICC ρ = ${a}/100. Find the Design Effect DEFF.`, 1 + b * (a / 100), `1 + (${b + 1} − 1)(${a / 100}) = ${fmt(1 + b * a / 100)}.`]
    },
    {
      slug: 's_seasonal_idx', name: 'Deseasonalising a time series', tier: 3, prereqs: ['s_sma'],
      rule: 'In a multiplicative seasonal model Y_t = Trend × Seasonal, deseasonalised value = Observed / Seasonal Index.',
      hint: 'Divide observed sales by the seasonal index.',
      gen: (a, b) => [`Q4 sales are £${b * 120} and the Q4 seasonal index is 1.2. Find the deseasonalised Q4 sales.`, b * 100, `£${b * 120} / 1.2 = £${b * 100}.`]
    },
    {
      slug: 's_bias_var_ml', name: 'Prediction error (Bias² + Variance + Noise)', tier: 4, prereqs: ['s_bias_mse'],
      rule: 'Expected test MSE decomposes into Irreducible Noise σ² + Bias² + Variance.',
      hint: 'Sum σ², Bias², and Variance.',
      gen: (a, b) => [`A model has Bias = ${a}/2, Variance = ${b}/4, and irreducible noise σ² = 1. Find expected test MSE.`, (a * a) / 4 + b / 4 + 1, `(${a}/2)² + ${b}/4 + 1 = ${frac(a * a + b + 4, 4)}.`]
    },
    {
      slug: 's_quantile_loss', name: 'Pinball (quantile) loss', tier: 4, prereqs: ['s_mad'],
      rule: 'For quantile τ ∈ (0, 1), pinball loss is τ(y − ŷ) if y ≥ ŷ, and (1 − τ)(ŷ − y) if y < ŷ.',
      hint: 'Check whether y ≥ ŷ (multiply error by τ) or y < ŷ (multiply by 1 − τ).',
      gen: (a, b) => [`Forecasting the 90th percentile (τ = 0.9), you predict ŷ = ${a * 10} and observe y = ${b * 10}. Find the pinball loss.`, 0.9 * (b - a) * 10, `Since y > ŷ, loss = 0.9 × (${b * 10} − ${a * 10}) = ${fmt(9 * (b - a))}.`]
    },
    {
      slug: 's_poisson_reg', name: 'Poisson regression (log link)', tier: 4, prereqs: ['s_logistic_or', 'p_poisson'],
      rule: 'In Poisson regression ln(μ) = β₀ + β₁x, increasing x by 1 unit multiplies expected count μ by e^(β₁).',
      hint: 'Compute exp(β₀ + β₁x).',
      gen: (a, b) => [`A Poisson GLM has ln(μ) = 0 + (${a}/10)x. Find the predicted expected count μ at x = 5.`, Math.exp(0.5 * a), `μ = exp(${0.5 * a}) ≈ ${fmt(Math.exp(0.5 * a))}.`]
    },
    {
      slug: 's_welch_df', name: 'Equal-variance vs Welch t degrees of freedom', tier: 3, prereqs: ['s_welch_t'],
      rule: 'For a pooled two-sample t-test with sizes n₁ and n₂, df = n₁ + n₂ − 2.',
      hint: 'Add both sample sizes and subtract 2.',
      gen: (a, b) => [`A pooled two-sample t-test compares groups of size ${a * 5} and ${b * 5}. Find the degrees of freedom.`, 5 * (a + b) - 2, `${a * 5} + ${b * 5} − 2 = ${5 * (a + b) - 2}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // EXTRA FOUNDATIONS II & III (+20 lessons)
  // --------------------------------------------------------------------------
  addBatch(0, 'Algebra & Polynomials', [
    {
      slug: 'f2_completing_sq', name: 'Completing the square', tier: 1, prereqs: ['f2_vertex'], visual: 'quadratic',
      rule: 'Write x² + bx + c as (x + b/2)² + (c − b²/4).',
      hint: 'The constant outside the square is c − (b/2)².',
      gen: (a, b) => [`Rewrite x² + ${2 * a}x + ${b * 5} in the form (x + h)² + k. Find k.`, 5 * b - a * a, `(x + ${a})² + (${5 * b} − ${a * a}) ⇒ k = ${5 * b - a * a}.`]
    },
    {
      slug: 'f2_abs_eq', name: 'Absolute value equations', tier: 1, prereqs: ['f2_quadratics'],
      rule: '|x − c| = r has two solutions: x = c + r and x = c − r (for r ≥ 0).',
      hint: 'The two solutions are c + r and c − r.',
      gen: (a, b) => [`Find the sum of both solutions to |2x − ${2 * b}| = ${2 * a}.`, 2 * b, `Solutions are ${b + a} and ${b - a}; their sum is ${2 * b}.`]
    },
    {
      slug: 'f2_exponents', name: 'Fractional & negative exponents', tier: 1, prereqs: ['f2_logs'],
      rule: 'x^(m/n) = (ⁿ√x)^m and x^(−k) = 1 / xᵏ.',
      hint: 'Take the square root first, then raise to the numerator power.',
      gen: (a, b) => [`Evaluate (${a * a})^(3/2) ÷ ${a}.`, a * a, `(${a * a})^(3/2) = ${a}³ = ${a ** 3}; dividing by ${a} gives ${a * a}.`]
    },
    {
      slug: 'f2_trig_ident_tan', name: 'Secant & tangent identity', tier: 2, prereqs: ['f2_pythag_trig'],
      rule: 'Dividing sin²θ + cos²θ = 1 by cos²θ yields 1 + tan²θ = sec²θ.',
      hint: 'Add 1 to tan²θ.',
      gen: (a, b) => [`If tan θ = ${a}/${b}, find sec²θ.`, 1 + (a * a) / (b * b), `1 + (${a}/${b})² = ${frac(a * a + b * b, b * b)}.`]
    },
    {
      slug: 'f2_area_between', name: 'Area between curves', tier: 3, prereqs: ['f2_antideriv'], visual: 'integral',
      rule: 'Area between upper curve f(x) and lower curve g(x) on [a, b] is ∫ₐᵇ [f(x) − g(x)] dx.',
      hint: 'Integrate (upper − lower) from 0 to 2.',
      gen: (a, b) => [`Find the area between y = ${b}x and y = ${a}x on [0, 2].`, 2 * (b - a), `∫₀² (${b - a})x dx = (${b - a})[x²/2]₀² = ${2 * (b - a)}.`]
    }
  ]);

  addBatch(1, 'Linear Algebra & Multivariable', [
    {
      slug: 'f3_orthog_proj', name: 'Orthogonal complement & Gram–Schmidt', tier: 4, prereqs: ['f2_vec_proj'],
      rule: 'To orthogonalise u against v, subtract its projection onto v: u_⊥ = u − [(u·v)/(v·v)] v.',
      hint: 'Find the first component of u − proj_v(u).',
      gen: (a, b) => [`Subtract the projection of u = (${a}, ${b}) onto v = (1, 0). Find the y-component of the remaining orthogonal vector.`, b, `proj_{(1,0)}(${a}, ${b}) = (${a}, 0), leaving (0, ${b}).`]
    },
    {
      slug: 'f3_mat_rank', name: 'Singular matrices & zero determinant', tier: 3, prereqs: ['f3_determinants'],
      rule: 'A square matrix is singular (non-invertible) iff det(A) = 0.',
      hint: 'Set ad − bc = 0 and solve for k.',
      gen: (a, b) => [`Find k so that [[${a}, ${b}], [2, k]] is singular (non-invertible).`, (2 * b) / a, `${a}k − 2(${b}) = 0 ⇒ k = ${frac(2 * b, a)}.`]
    },
    {
      slug: 'f3_frobenius', name: 'Frobenius norm of a matrix', tier: 3, prereqs: ['f3_mat_trace'],
      rule: 'The squared Frobenius norm ‖A‖_F² is the sum of squares of all entries of A (equivalently tr(AᵀA)).',
      hint: 'Square every entry of the matrix and add them up.',
      gen: (a, b) => [`Find the squared Frobenius norm ‖A‖_F² of A = [[${a}, 1], [−2, ${b}]].`, a * a + b * b + 5, `${a}² + 1² + (−2)² + ${b}² = ${a * a + b * b + 5}.`]
    },
    {
      slug: 'f3_hessian', name: 'Hessian determinant (2D extrema)', tier: 5, prereqs: ['f3_partial_deriv', 'f3_determinants'],
      rule: 'The Hessian determinant is D = f_xx f_yy − (f_xy)². At a critical point, D > 0 and f_xx > 0 indicates a local minimum.',
      hint: 'Compute f_xx, f_yy, and f_xy, then f_xx·f_yy − f_xy².',
      gen: (a, b) => [`For f(x, y) = ${a}x² + 2xy + ${b}y², find the Hessian determinant D = f_xx f_yy − f_xy².`, 4 * a * b - 4, `f_xx = ${2 * a}, f_yy = ${2 * b}, f_xy = 2 ⇒ D = ${4 * a * b} − 4 = ${4 * a * b - 4}.`]
    },
    {
      slug: 'f3_jacobian_polar', name: 'Jacobian determinant in polar change of variables', tier: 5, prereqs: ['f3_double_int', 'f3_polar'],
      rule: 'Changing to polar coordinates introduces Jacobian factor r: dx dy = r dr dθ.',
      hint: 'Evaluate ∫₀^(2π) ∫₀^R r dr dθ = πR², or ∫₀^R r² dr = R³/3.',
      gen: (a, b) => [`Evaluate ∫₀^${a} r · ${b} dr (the radial part of a polar integral).`, 0.5 * b * a * a, `${b}[r²/2]₀^${a} = ${frac(b * a * a, 2)}.`]
    }
  ]);

  // Resolve all prerequisite slugs into numeric IDs and build reverse unlock graph
  resolvePrereqs();
})();

// Comprehensive Statistics Curriculum (Track 3) — 135+ lessons across 9 units
(() => {
  const { frac, fmt, normCDF, normInv, chi2CDF, tCDF } = M;

  // --------------------------------------------------------------------------
  // UNIT 1: Descriptive Statistics & EDA
  // --------------------------------------------------------------------------
  addBatch(3, 'Descriptive Statistics', [
    {
      slug: 's_arith_mean', name: 'Arithmetic mean & missing value', tier: 1, prereqs: ['s_mean_median'],
      rule: 'The sum of n observations equals n · x̄. To find a missing value, subtract the known values from n · x̄.',
      hint: 'Multiply the target mean by the total count, then subtract the known values.',
      gen: (a, b) => [`Four numbers have mean ${b}. Three of them are ${a}, ${b}, and ${b + 1}. Find the fourth number.`, 3 * b - a - 1, `Total = 4(${b}) = ${4 * b}. Missing = ${4 * b} − (${a} + ${b} + ${b + 1}) = ${3 * b - a - 1}.`]
    },
    {
      slug: 's_geom_mean', name: 'Geometric mean & growth rates', tier: 2, prereqs: ['s_mean_median'],
      rule: 'The geometric mean of positive numbers x₁, …, xₙ is (x₁ · … · xₙ)^(1/n). It averages multiplicative ratios.',
      hint: 'Multiply the two numbers and take the square root.',
      gen: (a, b) => [`Find the geometric mean of ${a * a} and ${b * b}.`, a * b, `√(${a * a} × ${b * b}) = ${a} × ${b} = ${a * b}.`]
    },
    {
      slug: 's_harm_mean', name: 'Harmonic mean & average speed', tier: 2, prereqs: ['s_geom_mean'],
      rule: 'The harmonic mean of two positive rates u and v is 2uv / (u + v). Use it for average speed over equal distances.',
      hint: 'Compute 2uv / (u + v).',
      gen: (a, b) => [`A car drives a route at ${a * 10} km/h and returns along the same route at ${b * 10} km/h. Find the average speed.`, (20 * a * b) / (a + b), `2(${a * 10})(${b * 10}) / (${(a + b) * 10}) = ${frac(20 * a * b, a + b)} km/h.`]
    },
    {
      slug: 's_trimmed_mean', name: 'Trimmed mean (robust location)', tier: 1, prereqs: ['s_mean_median'],
      rule: 'A trimmed mean discards the smallest and largest extremes before averaging, reducing outlier sensitivity.',
      hint: 'Sort the values, drop the single lowest and single highest, then average the middle values.',
      gen: (a, b) => [`Find the trimmed mean (dropping min and max) of 1, ${a}, ${b}, ${b + 2}, 99.`, (a + 2 * b + 2) / 3, `Drop 1 and 99; average ${a}, ${b}, ${b + 2} to get ${frac(a + 2 * b + 2, 3)}.`]
    },
    {
      slug: 's_iqr', name: 'Quartiles & interquartile range (IQR)', tier: 1, prereqs: ['s_mean_median'],
      rule: 'IQR = Q₃ − Q₁ measures the spread of the middle 50% of a dataset.',
      hint: 'Subtract the first quartile Q₁ from the third quartile Q₃.',
      gen: (a, b) => [`A dataset has Q₁ = ${a * 4}, median = ${b * 4}, Q₃ = ${b * 6}. Find the IQR.`, 6 * b - 4 * a, `IQR = Q₃ − Q₁ = ${6 * b} − ${4 * a} = ${6 * b - 4 * a}.`]
    },
    {
      slug: 's_tukey_fences', name: 'Tukey outlier fences', tier: 2, prereqs: ['s_iqr'],
      rule: 'Values above Q₃ + 1.5·IQR or below Q₁ − 1.5·IQR are flagged as outliers.',
      hint: 'Compute Q₃ + 1.5 × (Q₃ − Q₁).',
      gen: (a, b) => [`A distribution has Q₁ = ${2 * a} and Q₃ = ${2 * b}. Find the upper Tukey outlier fence.`, 2 * b + 1.5 * (2 * b - 2 * a), `IQR = ${2 * (b - a)}. Upper fence = ${2 * b} + 1.5(${2 * (b - a)}) = ${5 * b - 3 * a}.`]
    },
    {
      slug: 's_mad', name: 'Mean absolute deviation (MAD)', tier: 1, prereqs: ['s_mean_median'],
      rule: 'MAD = (1/n) Σ |xᵢ − x̄| measures average absolute distance from the mean.',
      hint: 'Find the mean, take absolute differences from it, and average them.',
      gen: (a, b) => [`Find the mean absolute deviation (MAD) of ${b - a}, ${b}, ${b}, ${b + a}.`, a / 2, `Mean = ${b}. Deviations: ${a}, 0, 0, ${a}. Average = ${2 * a}/4 = ${frac(a, 2)}.`]
    },
    {
      slug: 's_sample_var', name: 'Sample variance (Bessel’s correction)', tier: 2, prereqs: ['s_pop_var'],
      rule: 'Sample variance divides by n − 1 instead of n to remain unbiased: s² = Σ(xᵢ − x̄)² / (n − 1).',
      hint: 'Compute sum of squared deviations from the mean, then divide by (n − 1) = 2.',
      gen: (a, b) => [`Find the SAMPLE variance s² of ${b - a}, ${b}, ${b + a}.`, a * a, `Mean = ${b}. Sum of squares = ${a * a} + 0 + ${a * a} = ${2 * a * a}. Divide by n − 1 = 2 to get ${a * a}.`]
    },
    {
      slug: 's_cv', name: 'Coefficient of variation', tier: 2, prereqs: ['s_sd'],
      rule: 'CV = s / x̄ expresses standard deviation as a dimensionless ratio of the mean.',
      hint: 'Divide the standard deviation by the mean.',
      gen: (a, b) => [`A portfolio has mean return ${b}% and standard deviation ${a}%. Find its coefficient of variation (ratio, not %).`, a / b, `CV = ${a} / ${b} = ${frac(a, b)}.`]
    },
    {
      slug: 's_rescale', name: 'Linear rescaling of mean & SD', tier: 2, prereqs: ['s_sd'],
      rule: 'Transforming y = cx + d multiplies SD by |c| (ignoring shift d) and transforms the mean to c·x̄ + d.',
      hint: 'For SD, only multiply by |c|; adding a constant does not change spread.',
      gen: (a, b) => [`Temperatures have SD ${a}°C. Convert to Fahrenheit (F = 1.8C + 32). Find the new SD in °F.`, 1.8 * a, `Only scaling affects SD: 1.8 × ${a} = ${fmt(1.8 * a)}°F.`]
    },
    {
      slug: 's_z_inverse', name: 'Recovering x from a z-score', tier: 2, prereqs: ['s_normal'], visual: 'normal',
      rule: 'If z = (x − μ)/σ, then x = μ + zσ.',
      hint: 'Multiply z by σ and add μ.',
      gen: (a, b) => [`Test scores have mean 70 and SD ${a}. What score corresponds to a z-score of ${b - a}?`, 70 + a * (b - a), `x = 70 + (${b - a})(${a}) = ${70 + a * (b - a)}.`]
    },
    {
      slug: 's_empirical_rule', name: 'Empirical rule (68–95–99.7)', tier: 2, prereqs: ['s_normal'], visual: 'normal',
      rule: 'For bell-shaped data, ~68% lies within μ ± σ, ~95% within μ ± 2σ, and ~99.7% within μ ± 3σ.',
      hint: 'Upper 95% boundary is μ + 2σ.',
      gen: (a, b) => [`Heights are normal with μ = ${150 + b} cm and σ = ${a} cm. By the empirical rule, 95% lie between ${150 + b - 2 * a} and what upper value?`, 150 + b + 2 * a, `μ + 2σ = ${150 + b} + 2(${a}) = ${150 + b + 2 * a} cm.`]
    },
    {
      slug: 's_pooled_var', name: 'Pooled sample variance', tier: 3, prereqs: ['s_sample_var'],
      rule: 'With two samples of sizes n₁, n₂ and variances s₁², s₂², s_p² = [(n₁−1)s₁² + (n₂−1)s₂²] / (n₁ + n₂ − 2).',
      hint: 'Weight each variance by its degrees of freedom (nᵢ − 1).',
      gen: (a, b) => [`Sample 1 (n=6) has s₁² = ${a}; Sample 2 (n=11) has s₂² = ${b}. Find the pooled variance s_p².`, (5 * a + 10 * b) / 15, `(5×${a} + 10×${b}) / 15 = ${frac(a + 2 * b, 3)}.`]
    },
    {
      slug: 's_skewness', name: 'Pearson’s skewness coefficient', tier: 2, prereqs: ['s_sd'],
      rule: 'Pearson’s second skewness coefficient is 3(mean − median) / SD. Positive indicates right skew.',
      hint: 'Compute 3(x̄ − median) / s.',
      gen: (a, b) => [`A dataset has mean ${b * 2}, median ${b * 2 - a}, and SD ${b}. Find Pearson’s skewness 3(mean − median)/SD.`, (3 * a) / b, `3(${a}) / ${b} = ${frac(3 * a, b)}.`]
    },
    {
      slug: 's_simpson_rates', name: 'Combined rates & Simpson’s paradox', tier: 2, prereqs: ['s_weighted_mean'],
      rule: 'Overall success rate is total successes divided by total trials — NOT the simple average of subgroup rates.',
      hint: 'Add successes across both groups and divide by total cases across both groups.',
      gen: (a, b) => [`Group 1 has ${a}/10 successes; Group 2 has ${b}/40 successes. Find the overall combined success rate.`, (a + b) / 50, `(${a} + ${b}) / (10 + 40) = ${frac(a + b, 50)}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 2: Sampling Distributions & Estimation
  // --------------------------------------------------------------------------
  addBatch(3, 'Distributions & Sampling', [
    {
      slug: 's_prop_se', name: 'Standard error of a sample proportion', tier: 3, prereqs: ['s_se', 'p_bernoulli'], visual: 'clt',
      rule: 'For a sample proportion p̂ from n i.i.d. Bernoulli(p) trials, SE(p̂) = √[p(1 − p) / n].',
      hint: 'Compute √(p(1 − p) / n).',
      gen: (a, b) => [`With true p = 0.5 and sample size n = ${b * b}, find SE(p̂).`, 0.5 / b, `√(0.25 / ${b * b}) = 0.5 / ${b} = ${frac(1, 2 * b)}.`]
    },
    {
      slug: 's_fpc', name: 'Finite population correction (FPC)', tier: 3, prereqs: ['s_se'],
      rule: 'When sampling n without replacement from finite population N, multiply SE by √[(N − n)/(N − 1)].',
      hint: 'Compute √[(N − n) / (N − 1)].',
      gen: (a, b) => {
        const N = b * 10 + 1, n = a * 10 + 1;
        return [`Sampling n = ${n} without replacement from N = ${N}. Find the squared finite population correction factor (N−n)/(N−1).`, (N - n) / (N - 1), `(${N} − ${n}) / (${N} − 1) = ${frac(b - a, b)}.`];
      }
    },
    {
      slug: 's_bias_mse', name: 'Bias–variance decomposition of MSE', tier: 3, prereqs: ['s_pop_var'],
      rule: 'Mean Squared Error of an estimator θ̂ decomposes as MSE(θ̂) = Var(θ̂) + [Bias(θ̂)]².',
      hint: 'Add Variance and Bias squared.',
      gen: (a, b) => [`An estimator has Bias = ${a} and Variance = ${b}. Find its Mean Squared Error (MSE).`, a * a + b, `MSE = Var + Bias² = ${b} + ${a}² = ${a * a + b}.`]
    },
    {
      slug: 's_rel_eff', name: 'Relative efficiency of estimators', tier: 3, prereqs: ['s_bias_mse'],
      rule: 'For two unbiased estimators θ̂₁ and θ̂₂, the relative efficiency of θ̂₁ to θ̂₂ is Var(θ̂₂) / Var(θ̂₁).',
      hint: 'Divide Var(θ̂₂) by Var(θ̂₁); values > 1 mean θ̂₁ is more efficient.',
      gen: (a, b) => [`Unbiased estimators θ̂₁ and θ̂₂ have variances ${a} and ${b}. Find the relative efficiency of θ̂₁ relative to θ̂₂.`, b / a, `Var(θ̂₂)/Var(θ̂₁) = ${frac(b, a)}.`]
    },
    {
      slug: 's_mom_exp', name: 'Method of moments (Exponential)', tier: 3, prereqs: ['p_exp_ev_var'],
      rule: 'Set sample moments equal to theoretical moments. For Exp(λ), E[X] = 1/λ ⇒ λ̂_MoM = 1 / x̄.',
      hint: 'Take the reciprocal of the sample mean.',
      gen: (a, b) => [`Wait times from Exp(λ) have sample mean x̄ = ${a}/${b} hours. Find the Method of Moments estimate λ̂.`, b / a, `1 / (${a}/${b}) = ${frac(b, a)} per hour.`]
    },
    {
      slug: 's_mom_unif', name: 'Method of moments (Uniform)', tier: 3, prereqs: ['p_unif_cont'],
      rule: 'For X ~ Uniform(0, θ), E[X] = θ/2, so the Method of Moments estimator is θ̂_MoM = 2x̄.',
      hint: 'Double the sample mean.',
      gen: (a, b) => [`Data from Uniform(0, θ) are ${a}, ${b}, ${a + b}. Find the Method of Moments estimate θ̂.`, 2 * (2 * a + 2 * b) / 3, `x̄ = ${frac(2 * a + 2 * b, 3)}, so θ̂ = 2x̄ = ${frac(4 * (a + b), 3)}.`]
    },
    {
      slug: 's_mle_bern', name: 'MLE for Bernoulli / Binomial', tier: 3, prereqs: ['f3_optimisation', 'p_binomial'],
      rule: 'Maximising the log-likelihood k ln p + (n − k) ln(1 − p) gives p̂_MLE = k / n (the sample proportion).',
      hint: 'Divide observed successes by total trials.',
      gen: (a, b) => [`In ${b * 2} independent coin flips, you observe ${a} heads. Find the MLE p̂ for P(heads).`, a / (2 * b), `p̂_MLE = ${a} / ${2 * b} = ${frac(a, 2 * b)}.`]
    },
    {
      slug: 's_mle_pois', name: 'MLE for Poisson rate', tier: 3, prereqs: ['s_mle_bern', 'p_poisson'],
      rule: 'For i.i.d. Poisson(λ) observations x₁, …, xₙ, the MLE is the sample mean λ̂_MLE = x̄.',
      hint: 'Average the observed counts.',
      gen: (a, b) => [`Hourly counts from Poisson(λ) are ${a}, ${b}, ${a + 2}, ${b - 2}. Find the MLE λ̂.`, (2 * a + 2 * b) / 4, `x̄ = (${a} + ${b} + ${a + 2} + ${b - 2}) / 4 = ${fmt((a + b) / 2)}.`]
    },
    {
      slug: 's_mle_unif', name: 'MLE for Uniform(0, θ)', tier: 4, prereqs: ['s_mle_bern', 'p_order_stat_max'],
      rule: 'The likelihood is θ^(−n) for θ ≥ max(xᵢ) and 0 otherwise, maximised at the smallest valid θ: θ̂_MLE = max(xᵢ).',
      hint: 'The MLE of the upper endpoint of Uniform(0, θ) is the sample maximum.',
      gen: (a, b) => [`A sample from Uniform(0, θ) is {${a}, 1, ${b + 3}, ${a + 2}}. Find the MLE θ̂.`, b + 3, `Likelihood θ^(−n) is maximised at the sample maximum = ${b + 3}.`]
    },
    {
      slug: 's_mle_norm_var', name: 'MLE for Normal variance', tier: 4, prereqs: ['s_mle_pois', 's_pop_var'],
      rule: 'The MLE for Normal variance divides by n (not n − 1): σ̂²_MLE = (1/n) Σ(xᵢ − x̄)². It is slightly biased.',
      hint: 'Divide sum of squared deviations by n = 4 (NOT n − 1).',
      gen: (a, b) => [`Four Normal observations are ${b - a}, ${b}, ${b}, ${b + a}. Find the MLE σ̂²_MLE.`, (a * a) / 2, `Mean = ${b}, SS = 2(${a}²) = ${2 * a * a}. Divide by n = 4: ${frac(a * a, 2)}.`]
    },
    {
      slug: 's_mle_invariance', name: 'Invariance property of MLE', tier: 4, prereqs: ['s_mle_pois'],
      rule: 'If θ̂ is the MLE of θ, then g(θ̂) is the MLE of g(θ). For Poisson(λ), the MLE of P(X = 0) = e^(−λ) is e^(−λ̂).',
      hint: 'Plug λ̂ = x̄ directly into e^(−λ).',
      gen: (a, b) => [`Poisson counts have sample mean x̄ = ${a}/${b}. Find the MLE of P(X = 0).`, Math.exp(-a / b), `By MLE invariance, P̂(0) = exp(−λ̂) = exp(−${a}/${b}) ≈ ${fmt(Math.exp(-a / b))}.`]
    },
    {
      slug: 's_fisher_info', name: 'Fisher information & Cramér–Rao bound', tier: 5, prereqs: ['s_mle_bern', 's_bias_mse'],
      rule: 'For n i.i.d. observations, Fisher information is I_n(θ) = n · I₁(θ), and any unbiased estimator satisfies Var(θ̂) ≥ 1 / I_n(θ). For Poisson(λ), I₁(λ) = 1/λ.',
      hint: 'For Poisson(λ) with n samples, CRLB = λ / n.',
      gen: (a, b) => [`Find the Cramér–Rao lower bound for the variance of an unbiased estimator of λ from n = ${b * 2} i.i.d. Poisson(${a}) draws.`, a / (2 * b), `I_n(λ) = n/λ = ${2 * b}/${a}, so CRLB = λ/n = ${frac(a, 2 * b)}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 3: Confidence Intervals & Sample Size
  // --------------------------------------------------------------------------
  addBatch(3, 'Confidence Intervals', [
    {
      slug: 's_ci_90_99', name: '90% and 99% normal confidence intervals', tier: 3, prereqs: ['s_ci'], visual: 'normal',
      rule: 'Critical z* values: 90% → 1.645, 95% → 1.96, 99% → 2.576. Margin of error ME = z* · SE.',
      hint: 'For 99% CI, use z* = 2.576.',
      gen: (a, b) => [`Estimate = ${b * 10}, SE = ${a}. Find the upper 99% confidence limit (use z* = 2.576).`, b * 10 + 2.576 * a, `${b * 10} + 2.576 × ${a} = ${fmt(b * 10 + 2.576 * a)}.`]
    },
    {
      slug: 's_ci_width', name: 'Margin of error & interval width', tier: 3, prereqs: ['s_ci'], visual: 'normal',
      rule: 'Full CI width = 2 × ME = 2 z* (σ / √n). Quadrupling sample size halves the width.',
      hint: 'To cut margin of error by a factor of k, multiply sample size by k².',
      gen: (a, b) => [`A study of n = ${b * 10} gives margin of error ME. What sample size cuts ME by a factor of ${a}?`, b * 10 * a * a, `Since ME ∝ 1/√n, multiply n by ${a}²: ${b * 10} × ${a * a} = ${b * 10 * a * a}.`]
    },
    {
      slug: 's_sample_size_mean', name: 'Required sample size for a mean', tier: 3, prereqs: ['s_ci_width'],
      rule: 'To achieve margin of error E at 95% confidence (z* = 1.96), n = ⌈(1.96 σ / E)²⌉.',
      hint: 'Compute (1.96 × σ / E)² and round UP to the next integer.',
      gen: (a, b) => {
        const n = Math.ceil((1.96 * b / a) ** 2);
        return [`Known σ = ${b}. Find the minimum integer sample size n for a 95% CI with margin of error at most ${a}.`, n, `(1.96 × ${b} / ${a})² = ${fmt((1.96 * b / a) ** 2)} ⇒ round up to ${n}.`];
      }
    },
    {
      slug: 's_sample_size_prop', name: 'Required sample size for a proportion', tier: 3, prereqs: ['s_sample_size_mean', 's_prop_se'],
      rule: 'Using worst-case p = 0.5 (maximising p(1−p) = 0.25), n = ⌈0.25 (z* / E)²⌉. At 95%, n ≈ ⌈0.9604 / E²⌉.',
      hint: 'Compute ceil(0.25 × (1.96 / E)²).',
      gen: (a, b) => {
        const E = a / 100;
        const n = Math.ceil(0.25 * (1.96 / E) ** 2);
        return [`Find the conservative minimum sample size n for a 95% CI of a proportion within ±${a}% (E = ${E}).`, n, `0.25 × (1.96/${E})² = ${fmt(0.25 * (1.96 / E) ** 2)} ⇒ ${n}.`];
      }
    },
    {
      slug: 's_prop_ci', name: 'Confidence interval for a proportion', tier: 3, prereqs: ['s_ci', 's_prop_se'], visual: 'normal',
      rule: 'Wald 95% CI for p is p̂ ± 1.96 √[p̂(1 − p̂)/n].',
      hint: 'Compute p̂ + 1.96 × √(p̂(1−p̂)/n).',
      gen: (a, b) => {
        const n = 100, p = (a * 5 + 20) / 100, se = Math.sqrt(p * (1 - p) / n);
        return [`In n = 100 trials, ${Math.round(p * 100)} succeed. Find the upper 95% Wald confidence limit for p.`, p + 1.96 * se, `p̂ = ${p}, SE = ${fmt(se)}, upper = ${fmt(p + 1.96 * se)}.`];
      }
    },
    {
      slug: 's_t_ci', name: 'One-sample Student’s t confidence interval', tier: 3, prereqs: ['s_ci', 's_sample_var'], visual: 'normal',
      rule: 'When σ is unknown, use t_{n−1, α/2} instead of z*: x̄ ± t* (s / √n).',
      hint: 'Compute x̄ + t* × (s / √n).',
      gen: (a, b) => [`With n = 16, x̄ = ${b * 5}, s = ${a * 4}, and t*_{15} = 2.131, find the upper 95% t-confidence limit.`, b * 5 + 2.131 * a, `SE = ${a * 4}/4 = ${a}. Upper = ${b * 5} + 2.131(${a}) = ${fmt(b * 5 + 2.131 * a)}.`]
    },
    {
      slug: 's_diff_means_se', name: 'SE for difference of two independent means', tier: 3, prereqs: ['s_se', 'p_var_sum_indep'],
      rule: 'For independent samples, SE(x̄₁ − x̄₂) = √(s₁²/n₁ + s₂²/n₂).',
      hint: 'Add the two squared standard errors, then take the square root.',
      gen: (a, b) => [`Sample 1: s₁² = ${a * 10}, n₁ = 10. Sample 2: s₂² = ${b * 10}, n₂ = 10. Find SE(x̄₁ − x̄₂).`, Math.sqrt(a + b), `√(${a * 10}/10 + ${b * 10}/10) = √${a + b} ≈ ${fmt(Math.sqrt(a + b))}.`]
    },
    {
      slug: 's_diff_props_se', name: 'SE for difference of two proportions', tier: 3, prereqs: ['s_prop_se', 's_diff_means_se'],
      rule: 'For two independent proportions, SE(p̂₁ − p̂₂) = √[p̂₁(1−p̂₁)/n₁ + p̂₂(1−p̂₂)/n₂].',
      hint: 'Compute √(p₁(1−p₁)/n₁ + p₂(1−p₂)/n₂).',
      gen: (a, b) => {
        const p1 = a / 10, p2 = 0.5, n = 100;
        const se = Math.sqrt((p1 * (1 - p1) + p2 * (1 - p2)) / n);
        return [`Group A (n=100) has p̂₁ = ${p1}; Group B (n=100) has p̂₂ = 0.5. Find SE(p̂₁ − p̂₂).`, se, `√[(${fmt(p1 * (1 - p1))} + 0.25)/100] ≈ ${fmt(se)}.`];
      }
    },
    {
      slug: 's_agresti_coull', name: 'Agresti–Coull adjusted proportion', tier: 4, prereqs: ['s_prop_ci'],
      rule: 'For small samples at 95%, add 2 successes and 2 failures: p̃ = (x + 2)/(n + 4) to dramatically improve CI coverage.',
      hint: 'Add 2 to numerator and 4 to denominator.',
      gen: (a, b) => [`With ${a} successes in ${b} trials, find the Agresti–Coull centre p̃ = (x + 2)/(n + 4).`, (a + 2) / (b + 4), `(${a} + 2) / (${b} + 4) = ${frac(a + 2, b + 4)}.`]
    },
    {
      slug: 's_var_ci', name: 'Chi-squared CI for population variance', tier: 4, prereqs: ['s_sample_var'],
      rule: 'For normal data, (n − 1)s² / σ² ~ χ²_{n−1}, so the 95% CI for σ² is [(n−1)s² / χ²_upper, (n−1)s² / χ²_lower].',
      hint: 'Divide (n − 1)s² by the upper chi-square quantile to get the lower CI bound.',
      gen: (a, b) => [`For n = 11, s² = ${b}, and χ²_{10, 0.975} = 20.483, find the lower 95% CI bound for σ².`, (10 * b) / 20.483, `10 × ${b} / 20.483 ≈ ${fmt((10 * b) / 20.483)}.`]
    },
    {
      slug: 's_simultaneous_ci', name: 'Simultaneous coverage of independent CIs', tier: 3, prereqs: ['s_ci', 'p_independent'],
      rule: 'If k independent 95% CIs are built, the probability ALL k cover their true parameters simultaneously is 0.95ᵏ.',
      hint: 'Raise 0.95 to the power k.',
      gen: (a, b) => [`You construct ${a} independent 95% confidence intervals. Find the probability ALL ${a} contain their true parameters.`, 0.95 ** a, `0.95^${a} ≈ ${fmt(0.95 ** a)}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 4: Hypothesis Testing & Power
  // --------------------------------------------------------------------------
  addBatch(3, 'Hypothesis Testing', [
    {
      slug: 's_z_test_stat', name: 'One-sample z-test statistic', tier: 3, prereqs: ['s_hyp_test', 's_se'], visual: 'hypothesis',
      rule: 'Test H₀: μ = μ₀ with known σ using Z = (x̄ − μ₀) / (σ / √n).',
      hint: 'Compute (x̄ − μ₀) / (σ / √n).',
      gen: (a, b) => [`Test H₀: μ = 50 with σ = ${a}, n = ${b * b}, and sample mean x̄ = 52. Find the z-statistic.`, 2 * b / a, `SE = ${a}/${b}. z = (52 − 50) / (${a}/${b}) = ${frac(2 * b, a)}.`]
    },
    {
      slug: 's_z_pvalue', name: 'Computing exact p-values from z', tier: 3, prereqs: ['s_z_test_stat', 'p_std_normal_prob'], visual: 'hypothesis',
      rule: 'For a two-sided z-test, p-value = 2(1 − Φ(|z|)). For an upper one-sided test, p-value = 1 − Φ(z).',
      hint: 'Compute 2 × (1 − Φ(|z|)).',
      gen: (a, b) => {
        const z = a / 3;
        return [`A two-sided z-test yields z = ${fmt(z)}. Find the two-sided p-value.`, 2 * (1 - normCDF(z)), `2(1 − Φ(${fmt(z)})) ≈ ${fmt(2 * (1 - normCDF(z)))}.`];
      }
    },
    {
      slug: 's_t_test_stat', name: 'One-sample t-test statistic', tier: 3, prereqs: ['s_z_test_stat', 's_sample_var'], visual: 'hypothesis',
      rule: 'When σ is unknown, t = (x̄ − μ₀) / (s / √n) follows a t_{n−1} distribution under H₀.',
      hint: 'Compute (x̄ − μ₀) / (s / √n).',
      gen: (a, b) => [`Test H₀: μ = 100 with n = 25, x̄ = ${100 + b}, and s = ${5 * a}. Find the t-statistic.`, b / a, `SE = ${5 * a}/5 = ${a}. t = ${b}/${a} = ${frac(b, a)}.`]
    },
    {
      slug: 's_prop_z_test', name: 'One-sample proportion z-test', tier: 3, prereqs: ['s_z_test_stat', 's_prop_se'], visual: 'hypothesis',
      rule: 'Under H₀: p = p₀, use the NULL standard error: z = (p̂ − p₀) / √[p₀(1 − p₀)/n].',
      hint: 'Use p₀ = 0.5 in the denominator, NOT p̂.',
      gen: (a, b) => [`Test H₀: p = 0.5 with n = 100 and ${50 + a} heads observed. Find the z-statistic.`, (a / 100) / 0.05, `SE₀ = √(0.25/100) = 0.05. z = ${(a / 100)} / 0.05 = ${fmt(a / 5)}.`]
    },
    {
      slug: 's_paired_t', name: 'Paired t-test', tier: 3, prereqs: ['s_t_test_stat'],
      rule: 'For matched pairs, compute differences dᵢ = xᵢ − yᵢ and run a one-sample t-test on d̄: t = d̄ / (s_d / √n).',
      hint: 'Treat the differences as a single sample and divide d̄ by s_d/√n.',
      gen: (a, b) => [`In 16 paired subjects, mean improvement is d̄ = ${b} with SD of differences s_d = ${4 * a}. Find t.`, b / a, `SE = ${4 * a}/√16 = ${a}. t = ${b}/${a} = ${frac(b, a)}.`]
    },
    {
      slug: 's_two_prop_pool', name: 'Pooled proportion for two-proportion z-test', tier: 3, prereqs: ['s_prop_z_test'],
      rule: 'Under H₀: p₁ = p₂, pool the counts to estimate the shared rate: p̂_pool = (x₁ + x₂) / (n₁ + n₂).',
      hint: 'Sum both numerators and divide by sum of both sample sizes.',
      gen: (a, b) => [`Group 1 has ${a}/20 conversions; Group 2 has ${b}/30 conversions. Find the pooled proportion p̂_pool under H₀.`, (a + b) / 50, `(${a} + ${b}) / (20 + 30) = ${frac(a + b, 50)}.`]
    },
    {
      slug: 's_welch_t', name: 'Two-sample Welch t-statistic', tier: 3, prereqs: ['s_t_test_stat', 's_diff_means_se'],
      rule: 'Welch’s t-test does not assume equal variances: t = (x̄₁ − x̄₂) / √(s₁²/n₁ + s₂²/n₂).',
      hint: 'Divide the difference in means by √(s₁²/n₁ + s₂²/n₂).',
      gen: (a, b) => [`Group 1: x̄₁ = ${b * 2}, s₁²/n₁ = 9. Group 2: x̄₂ = ${a * 2}, s₂²/n₂ = 16. Find Welch’s t.`, (2 * b - 2 * a) / 5, `SE = √(9 + 16) = 5. t = ${2 * (b - a)}/5 = ${frac(2 * (b - a), 5)}.`]
    },
    {
      slug: 's_fwer', name: 'Multiple testing & family-wise error rate', tier: 3, prereqs: ['s_hyp_test', 'p_at_least_one'],
      rule: 'Running m independent true-null tests at level α produces at least one false positive with probability 1 − (1 − α)ᵐ.',
      hint: 'Compute 1 − (1 − α)^m.',
      gen: (a, b) => [`You run ${b} independent tests at α = 0.05 when all nulls are true. Find the probability of at least one false positive.`, 1 - 0.95 ** b, `1 − 0.95^${b} ≈ ${fmt(1 - 0.95 ** b)}.`]
    },
    {
      slug: 's_bonferroni', name: 'Bonferroni correction', tier: 3, prereqs: ['s_fwer'],
      rule: 'To control family-wise error rate at α across m tests, test each hypothesis at α_adj = α / m.',
      hint: 'Divide α by the number of hypotheses m.',
      gen: (a, b) => [`To maintain FWER ≤ 0.05 across ${b * 2} comparisons, what per-test Bonferroni threshold α_adj is required?`, 0.05 / (2 * b), `0.05 / ${2 * b} = ${fmt(0.05 / (2 * b))}.`]
    },
    {
      slug: 's_power_calc', name: 'Statistical power (1 − β)', tier: 4, prereqs: ['s_z_pvalue'], visual: 'hypothesis',
      rule: 'Power = P(reject H₀ | H₁ is true). For an upper one-sided z-test at α = 0.05 (z_crit = 1.645), Power = 1 − Φ(1.645 − δ/SE).',
      hint: 'Compute z_shift = (μ₁ − μ₀) / SE, then 1 − Φ(1.645 − z_shift).',
      gen: (a, b) => {
        const shift = b / a;
        const pwr = 1 - normCDF(1.64485 - shift);
        return [`One-sided α = 0.05 z-test has SE = ${a} and true shift μ₁ − μ₀ = ${b}. Find the statistical power.`, pwr, `Non-centrality = ${b}/${a} = ${fmt(shift)}. Power = 1 − Φ(1.645 − ${fmt(shift)}) ≈ ${fmt(pwr)}.`];
      }
    },
    {
      slug: 's_cohen_d', name: 'Effect size (Cohen’s d)', tier: 3, prereqs: ['s_pooled_var'],
      rule: 'Cohen’s d = (x̄₁ − x̄₂) / s_pooled measures mean difference in units of standard deviations.',
      hint: 'Divide the difference in means by the pooled standard deviation.',
      gen: (a, b) => [`Treatment mean is ${50 + b}, control mean is ${50 + a}, and pooled SD is 5. Find Cohen’s d.`, (b - a) / 5, `(${b} − ${a}) / 5 = ${frac(b - a, 5)}.`]
    },
    {
      slug: 's_lrt', name: 'Likelihood ratio test (Wilks’ theorem)', tier: 5, prereqs: ['s_mle_bern', 's_hyp_test'],
      rule: 'The LRT statistic is G = −2(ℓ₀ − ℓ₁) = 2(ℓ₁ − ℓ₀), which converges to χ²_df under H₀.',
      hint: 'Compute 2 × (log-likelihood under H₁ minus log-likelihood under H₀).',
      gen: (a, b) => [`Max log-likelihood under H₀ is −${b * 10} and under full model H₁ is −${b * 10 - a}. Find the LRT statistic −2 ln Λ.`, 2 * a, `2[(−${b * 10 - a}) − (−${b * 10})] = ${2 * a}.`]
    },
    {
      slug: 's_exact_binom_p', name: 'Exact binomial hypothesis test', tier: 4, prereqs: ['p_binomial', 's_hyp_test'], visual: 'binomial',
      rule: 'For small n under H₀: p = 0.5, the exact upper-tail p-value for observing k = n−1 or n heads is (n + 1) / 2ⁿ.',
      hint: 'Sum P(X = n − 1) + P(X = n) = (n + 1) / 2ⁿ.',
      gen: (a, b) => [`Testing H₀: p = 0.5 (upper one-sided) with ${a + 2} coin flips, you observe ${a + 1} heads. Find the exact p-value P(X ≥ ${a + 1}).`, (a + 3) / (2 ** (a + 2)), `P(${a + 1}) + P(${a + 2}) = (${a + 2} + 1)/2^${a + 2} = ${frac(a + 3, 2 ** (a + 2))}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 5: Chi-Squared, ANOVA & Non-Parametrics
  // --------------------------------------------------------------------------
  addBatch(3, 'Chi-Squared, ANOVA & Non-Parametrics', [
    {
      slug: 's_chi2_gof', name: 'Chi-squared goodness-of-fit statistic', tier: 3, prereqs: ['s_hyp_test'], visual: 'normal',
      rule: 'χ² = Σ (Oᵢ − Eᵢ)² / Eᵢ compares observed counts Oᵢ to expected counts Eᵢ under H₀.',
      hint: 'Sum (Observed − Expected)² / Expected over all categories.',
      gen: (a, b) => [`A fair coin is flipped ${2 * (a + b)} times, giving ${2 * b} heads and ${2 * a} tails. Find the χ² goodness-of-fit statistic.`, 2 * ((b - a) ** 2) / (a + b), `E = ${a + b} each. χ² = (${b - a})²/${a + b} + (${a - b})²/${a + b} = ${frac(2 * (b - a) ** 2, a + b)}.`]
    },
    {
      slug: 's_chi2_expected', name: 'Contingency table expected counts', tier: 3, prereqs: ['s_chi2_gof'],
      rule: 'Under independence, the expected count in cell (i, j) is (Row i total × Column j total) / Grand total.',
      hint: 'Multiply row total by column total and divide by N.',
      gen: (a, b) => [`In a table of N = 100, Row 1 totals ${a * 5} and Column 1 totals ${b * 5}. Find the expected count in cell (1, 1) under independence.`, (a * b * 25) / 100, `(${a * 5} × ${b * 5}) / 100 = ${frac(a * b, 4)}.`]
    },
    {
      slug: 's_chi2_df', name: 'Chi-squared degrees of freedom', tier: 3, prereqs: ['s_chi2_expected'],
      rule: 'An r × c contingency table test of independence has df = (r − 1)(c − 1).',
      hint: 'Multiply (rows − 1) by (columns − 1).',
      gen: (a, b) => [`A contingency table has ${a} rows and ${b} columns. Find the degrees of freedom for a χ² test of independence.`, (a - 1) * (b - 1), `(${a} − 1)(${b} − 1) = ${(a - 1) * (b - 1)}.`]
    },
    {
      slug: 's_odds_ratio', name: '2×2 table odds ratio', tier: 3, prereqs: ['s_chi2_expected', 'p_prob_to_odds'],
      rule: 'For a 2×2 table [[A, B], [C, D]], the odds ratio is OR = (A/B) / (C/D) = AD / BC.',
      hint: 'Cross-multiply: (A × D) / (B × C).',
      gen: (a, b) => [`Exposed group: ${b} cases, ${a} controls. Unexposed: ${a} cases, ${b} controls. Find the odds ratio OR.`, (b * b) / (a * a), `OR = (${b}×${b}) / (${a}×${a}) = ${frac(b * b, a * a)}.`]
    },
    {
      slug: 's_rel_risk', name: 'Relative risk (risk ratio)', tier: 3, prereqs: ['s_odds_ratio'],
      rule: 'Relative Risk RR = P(Event | Exposed) / P(Event | Unexposed).',
      hint: 'Divide the event rate in the exposed group by the event rate in the unexposed group.',
      gen: (a, b) => [`Exposed risk is ${b}/50; unexposed risk is ${a}/50. Find the relative risk RR.`, b / a, `(${b}/50) / (${a}/50) = ${frac(b, a)}.`]
    },
    {
      slug: 's_anova_ss', name: 'One-way ANOVA sum of squares', tier: 3, prereqs: ['s_sample_var'],
      rule: 'Total variation splits cleanly: SST = SSB (between groups) + SSW (within groups).',
      hint: 'Subtract SSW from SST (or add SSB + SSW).',
      gen: (a, b) => [`In a one-way ANOVA, SST = ${b * 20} and SSW = ${a * 10}. Find η² = SSB / SST (proportion of variance explained).`, (20 * b - 10 * a) / (20 * b), `SSB = ${20 * b - 10 * a}. η² = ${20 * b - 10 * a}/${20 * b} = ${frac(2 * b - a, 2 * b)}.`]
    },
    {
      slug: 's_anova_f', name: 'One-way ANOVA F-statistic', tier: 4, prereqs: ['s_anova_ss'],
      rule: 'For k groups and N total observations, MSB = SSB/(k − 1), MSW = SSW/(N − k), and F = MSB / MSW.',
      hint: 'Divide Mean Square Between by Mean Square Within.',
      gen: (a, b) => [`One-way ANOVA with k = 4 groups and N = 24 gives SSB = ${3 * b} and SSW = ${20 * a}. Find F.`, b / a, `MSB = ${3 * b}/3 = ${b}, MSW = ${20 * a}/20 = ${a}, so F = ${frac(b, a)}.`]
    },
    {
      slug: 's_spearman', name: 'Spearman’s rank correlation', tier: 3, prereqs: ['s_corr'],
      rule: 'Without ties, Spearman’s ρ = 1 − [6 Σ dᵢ²] / [n(n² − 1)], where dᵢ are rank differences.',
      hint: 'Substitute Σ dᵢ² and n into 1 − 6Σd² / (n(n² − 1)).',
      gen: (a, b) => [`For n = ${b} paired observations with no ties, the sum of squared rank differences is Σdᵢ² = ${a * 2}. Find Spearman’s ρ.`, 1 - (12 * a) / (b * (b * b - 1)), `1 − 6(${2 * a}) / [${b}(${b * b - 1})] = ${fmt(1 - (12 * a) / (b * (b * b - 1)))}.`]
    },
    {
      slug: 's_mann_whitney', name: 'Mann–Whitney U null mean', tier: 4, prereqs: ['s_spearman'],
      rule: 'For independent samples of sizes n₁ and n₂ under H₀ (identical distributions), E[U] = n₁n₂ / 2.',
      hint: 'Multiply the two sample sizes and divide by 2.',
      gen: (a, b) => [`In a Mann–Whitney U test with sample sizes n₁ = ${a} and n₂ = ${b}, find E[U] under H₀.`, (a * b) / 2, `E[U] = (${a} × ${b}) / 2 = ${fmt(a * b / 2)}.`]
    },
    {
      slug: 's_chi2_pval', name: 'Chi-squared tail probability', tier: 4, prereqs: ['s_chi2_gof', 's_chi2_df'],
      rule: 'The p-value for a chi-squared test is P(χ²_df ≥ observed) = 1 − F_{χ²}(observed, df).',
      hint: 'For df = 2, χ²_2 ~ Exp(rate = 1/2), so P(χ²_2 ≥ x) = e^(−x/2)!',
      gen: (a, b) => [`A χ² test with df = 2 yields χ² = ${a}. Find the exact p-value (hint: χ²_2 has survival e^(−x/2)).`, Math.exp(-a / 2), `For df = 2, P(χ²_2 ≥ ${a}) = exp(−${a}/2) ≈ ${fmt(Math.exp(-a / 2))}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 6: Correlation, Regression & Modelling
  // --------------------------------------------------------------------------
  addBatch(3, 'Correlation & Regression', [
    {
      slug: 's_r_squared', name: 'Coefficient of determination (R²)', tier: 2, prereqs: ['s_corr'], visual: 'regression',
      rule: 'In simple linear regression, R² = r² = 1 − SSE/SST is the fraction of variance in y explained by x.',
      hint: 'Compute 1 − SSE / SST.',
      gen: (a, b) => [`A regression has SST = ${b * 10} and SSE = ${a * 10}. Find R².`, 1 - a / b, `1 − ${a * 10}/${b * 10} = ${frac(b - a, b)}.`]
    },
    {
      slug: 's_ols_slope', name: 'OLS slope from r and standard deviations', tier: 3, prereqs: ['s_corr', 's_linreg'], visual: 'regression',
      rule: 'The least-squares slope is b₁ = r · (s_y / s_x).',
      hint: 'Multiply correlation r by s_y / s_x.',
      gen: (a, b) => [`Given r = 0.8, s_x = ${a}, and s_y = ${b}, find the OLS regression slope b₁.`, 0.8 * b / a, `b₁ = 0.8 × (${b}/${a}) = ${fmt(0.8 * b / a)}.`]
    },
    {
      slug: 's_ols_intercept', name: 'OLS intercept through (x̄, ȳ)', tier: 3, prereqs: ['s_ols_slope'], visual: 'regression',
      rule: 'Every OLS line passes through (x̄, ȳ), so the intercept is b₀ = ȳ − b₁x̄.',
      hint: 'Substitute x̄, ȳ, and b₁ into b₀ = ȳ − b₁x̄.',
      gen: (a, b) => [`A dataset has x̄ = ${a}, ȳ = ${b * 4}, and OLS slope b₁ = 2. Find the intercept b₀.`, 4 * b - 2 * a, `b₀ = ${4 * b} − 2(${a}) = ${4 * b - 2 * a}.`]
    },
    {
      slug: 's_residuals', name: 'Regression residuals', tier: 2, prereqs: ['s_linreg'], visual: 'regression',
      rule: 'A residual is observed minus predicted: eᵢ = yᵢ − ŷᵢ. Positive residuals lie above the line.',
      hint: 'Compute ŷ at x, then compute y − ŷ.',
      gen: (a, b) => [`The fitted line is ŷ = ${a}x + 4. An observation is (2, ${b * 3}). Find its residual e = y − ŷ.`, 3 * b - (2 * a + 4), `ŷ = ${2 * a + 4}, so e = ${3 * b} − ${2 * a + 4} = ${3 * b - 2 * a - 4}.`]
    },
    {
      slug: 's_rse', name: 'Residual standard error (s_e)', tier: 3, prereqs: ['s_residuals', 's_sample_var'], visual: 'regression',
      rule: 'In simple linear regression with n points (2 parameters), residual standard error is s_e = √[SSE / (n − 2)].',
      hint: 'Divide SSE by (n − 2) and take the square root.',
      gen: (a, b) => [`A simple regression on n = 12 points has SSE = ${10 * a * a}. Find the residual standard error s_e.`, a, `√(${10 * a * a} / (12 − 2)) = √(${a * a}) = ${a}.`]
    },
    {
      slug: 's_slope_t', name: 'Hypothesis test for regression slope', tier: 4, prereqs: ['s_rse', 's_t_test_stat'], visual: 'regression',
      rule: 'Test H₀: β₁ = 0 using t = b₁ / SE(b₁) with df = n − 2.',
      hint: 'Divide the estimated slope by its standard error.',
      gen: (a, b) => [`An OLS slope is b₁ = ${b / 2} with SE(b₁) = ${a / 4}. Find the t-statistic for testing H₀: β₁ = 0.`, (2 * b) / a, `(${b}/2) / (${a}/4) = ${frac(2 * b, a)}.`]
    },
    {
      slug: 's_reg_mean', name: 'Regression to the mean', tier: 3, prereqs: ['s_ols_slope'], visual: 'regression',
      rule: 'In standardised units, predicted z_y = r · z_x. Because |r| < 1, extreme scores regress toward the mean.',
      hint: 'Multiply z_x by r to get predicted z_y.',
      gen: (a, b) => [`Test–retest correlation is r = ${a}/10. A student scores z = ${b - a} SDs above mean on Test 1. Predict their z-score on Test 2.`, (a / 10) * (b - a), `ẑ₂ = r · z₁ = (${a / 10})(${b - a}) = ${fmt((a / 10) * (b - a))}.`]
    },
    {
      slug: 's_adj_r2', name: 'Adjusted R² in multiple regression', tier: 4, prereqs: ['s_r_squared'],
      rule: 'R²_adj = 1 − (1 − R²) · (n − 1) / (n − p − 1), penalising extra predictors p.',
      hint: 'Substitute R², n, and p into the adjusted R² formula.',
      gen: (a, b) => {
        const r2 = 0.8, n = b * 2 + 5, p = a;
        const adj = 1 - (1 - r2) * (n - 1) / (n - p - 1);
        return [`A multiple regression with n = ${n} and p = ${p} predictors has R² = 0.8. Find adjusted R².`, adj, `1 − 0.2 × ${n - 1}/${n - p - 1} ≈ ${fmt(adj)}.`];
      }
    },
    {
      slug: 's_vif', name: 'Variance inflation factor (VIF)', tier: 4, prereqs: ['s_adj_r2'],
      rule: 'VIF_j = 1 / (1 − R²_j) measures how much collinearity with other predictors inflates Var(b_j). VIF > 5–10 flags multicollinearity.',
      hint: 'Compute 1 / (1 − R²_j).',
      gen: (a, b) => [`Regressing predictor X₁ on the other predictors yields R₁² = ${a}/${b}. Find the VIF of X₁.`, b / (b - a), `1 / (1 − ${a}/${b}) = ${frac(b, b - a)}.`]
    },
    {
      slug: 's_leverage', name: 'Leverage of an observation', tier: 4, prereqs: ['s_rse'], visual: 'regression',
      rule: 'In simple regression, leverage h_i = 1/n + (xᵢ − x̄)² / S_xx. Average leverage across n points is (p + 1)/n.',
      hint: 'Compute 1/n + (xᵢ − x̄)² / S_xx.',
      gen: (a, b) => [`With n = 10, x̄ = 5, and S_xx = ${b * 10}, find the leverage h_i of a point at x = ${5 + a}.`, 0.1 + (a * a) / (10 * b), `1/10 + ${a}²/${10 * b} = ${fmt(0.1 + (a * a) / (10 * b))}.`]
    },
    {
      slug: 's_f_from_r2', name: 'Overall F-statistic from R²', tier: 4, prereqs: ['s_adj_r2', 's_anova_f'],
      rule: 'For a regression with p predictors and n points, F = [R² / p] / [(1 − R²) / (n − p − 1)].',
      hint: 'Compute (R² / p) ÷ ((1 − R²) / (n − p − 1)).',
      gen: (a, b) => {
        const r2 = a / b, p = 2, n = 23;
        const F = (r2 / p) / ((1 - r2) / (n - p - 1));
        return [`With n = 23, p = 2 predictors, and R² = ${a}/${b}, find the overall regression F-statistic.`, F, `(${a}/${b} ÷ 2) / (${b - a}/${b} ÷ 20) = ${frac(10 * a, b - a)}.`];
      }
    },
    {
      slug: 's_ridge_shrink', name: 'Ridge regression (L2 shrinkage)', tier: 5, prereqs: ['s_ols_slope'],
      rule: 'For standardised orthogonal predictor with OLS estimate β̂_OLS and penalty λ, Ridge shrinks it to β̂_ridge = β̂_OLS / (1 + λ).',
      hint: 'Divide the OLS estimate by (1 + λ).',
      gen: (a, b) => [`For an orthonormal feature with β̂_OLS = ${b} and Ridge penalty λ = ${a}/4, find β̂_ridge.`, b / (1 + a / 4), `${b} / (1 + ${a}/4) = ${frac(4 * b, 4 + a)}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 7: Logistic Regression, Classification & Model Selection
  // --------------------------------------------------------------------------
  addBatch(3, 'Classification & Model Selection', [
    {
      slug: 's_logit', name: 'Logit (log-odds) transformation', tier: 3, prereqs: ['p_prob_to_odds', 'f2_nat_log'],
      rule: 'The logit function maps probability p ∈ (0, 1) to ℝ: logit(p) = ln[p / (1 − p)].',
      hint: 'Compute ln(p / (1 − p)).',
      gen: (a, b) => [`Find the log-odds logit(p) for probability p = ${a}/${b}.`, Math.log(a / (b - a)), `ln(${a}/${b - a}) ≈ ${fmt(Math.log(a / (b - a)))}.`]
    },
    {
      slug: 's_sigmoid', name: 'Logistic (sigmoid) probability', tier: 3, prereqs: ['s_logit'],
      rule: 'Given linear predictor η = β₀ + β₁x, the predicted probability is p = 1 / (1 + e^(−η)).',
      hint: 'Compute 1 / (1 + exp(−η)).',
      gen: (a, b) => [`A logistic model gives linear score η = ${b - a}/4. Find the predicted probability p = σ(η).`, 1 / (1 + Math.exp(-(b - a) / 4)), `1 / (1 + exp(−${(b - a) / 4})) ≈ ${fmt(1 / (1 + Math.exp(-(b - a) / 4)))}.`]
    },
    {
      slug: 's_logistic_or', name: 'Odds ratio from logistic slope', tier: 4, prereqs: ['s_sigmoid', 's_odds_ratio'],
      rule: 'Increasing x by 1 unit multiplies the odds by e^(β₁). Increasing x by Δ multiplies odds by e^(Δβ₁).',
      hint: 'Evaluate exp(β₁).',
      gen: (a, b) => [`A logistic regression has slope β₁ = ${a}/10. By what factor do the odds multiply when x increases by 2 units?`, Math.exp(0.2 * a), `exp(2 × ${a / 10}) = exp(${fmt(0.2 * a)}) ≈ ${fmt(Math.exp(0.2 * a))}.`]
    },
    {
      slug: 's_precision_recall', name: 'Precision and recall', tier: 2, prereqs: ['p_conditional'],
      rule: 'Precision = TP / (TP + FP); Recall (Sensitivity) = TP / (TP + FN).',
      hint: 'Precision divides TP by all predicted positives (TP + FP).',
      gen: (a, b) => [`A classifier has TP = ${b * 5}, FP = ${a * 5}, FN = 10. Find its Precision.`, b / (b + a), `${b * 5} / (${b * 5} + ${a * 5}) = ${frac(b, b + a)}.`]
    },
    {
      slug: 's_f1_score', name: 'F1 score (harmonic mean)', tier: 3, prereqs: ['s_precision_recall', 's_harm_mean'],
      rule: 'F1 = 2 · (Precision · Recall) / (Precision + Recall) = 2TP / (2TP + FP + FN).',
      hint: 'Take the harmonic mean of Precision and Recall.',
      gen: (a, b) => [`A model has Precision = ${a}/10 and Recall = ${b}/15. Find its F1 score.`, (2 * (a / 10) * (b / 15)) / (a / 10 + b / 15), `2(${a / 10})(${fmt(b / 15)}) / (${a / 10} + ${fmt(b / 15)}) ≈ ${fmt((2 * (a / 10) * (b / 15)) / (a / 10 + b / 15))}.`]
    },
    {
      slug: 's_aic_bic', name: 'Model selection with AIC & BIC', tier: 4, prereqs: ['s_lrt'],
      rule: 'AIC = 2k − 2 ln(L̂) and BIC = k ln(n) − 2 ln(L̂). Lower values indicate a better fit-complexity trade-off.',
      hint: 'Compute 2k − 2·(log-likelihood).',
      gen: (a, b) => [`A model with k = ${a} parameters has maximised log-likelihood ℓ = −${b * 10}. Find its AIC.`, 2 * a + 20 * b, `AIC = 2(${a}) − 2(−${b * 10}) = ${2 * a + 20 * b}.`]
    },
    {
      slug: 's_bic_calc', name: 'Bayesian Information Criterion (BIC)', tier: 4, prereqs: ['s_aic_bic'],
      rule: 'BIC = k ln(n) − 2ℓ penalises complexity more heavily than AIC whenever ln(n) > 2 (i.e. n ≥ 8).',
      hint: 'Compute k·ln(n) − 2ℓ.',
      gen: (a, b) => [`With n = 100, k = ${a} parameters, and log-likelihood ℓ = −${b * 5}, find BIC.`, a * Math.log(100) + 10 * b, `${a} ln(100) + ${10 * b} ≈ ${fmt(a * Math.log(100) + 10 * b)}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 8: Bayesian Statistics
  // --------------------------------------------------------------------------
  addBatch(3, 'Bayesian Statistics', [
    {
      slug: 's_beta_binom_post', name: 'Beta–Binomial posterior mean', tier: 4, prereqs: ['p_beta_dist', 'p_bayes_sequential'], visual: 'beta',
      rule: 'With prior p ~ Beta(α, β) and k successes in n trials, the posterior is Beta(α + k, β + n − k) with mean (α + k)/(α + β + n).',
      hint: 'Add successes to α and failures to β, then compute α_post / (α_post + β_post).',
      gen: (a, b) => [`Prior is Beta(2, 2). You observe ${a} heads in ${b} tosses. Find the posterior mean E[p | data].`, (2 + a) / (4 + b), `Posterior is Beta(${2 + a}, ${2 + b - a}). Mean = ${2 + a}/${4 + b} = ${frac(2 + a, 4 + b)}.`]
    },
    {
      slug: 's_beta_binom_map', name: 'Beta–Binomial MAP estimate', tier: 4, prereqs: ['s_beta_binom_post', 'p_beta_var'], visual: 'beta',
      rule: 'The Maximum A Posteriori (MAP) estimate is the mode of the posterior: (α_post − 1) / (α_post + β_post − 2).',
      hint: 'Compute (α + k − 1) / (α + β + n − 2).',
      gen: (a, b) => [`Prior is Beta(3, 3). Data show ${a} successes in ${b} trials. Find the MAP estimate of p.`, (2 + a) / (4 + b), `Posterior Beta(${3 + a}, ${3 + b - a}) has mode (${2 + a})/(${4 + b}) = ${frac(2 + a, 4 + b)}.`]
    },
    {
      slug: 's_laplace_smooth', name: 'Laplace smoothing (posterior predictive)', tier: 4, prereqs: ['s_beta_binom_post'], visual: 'beta',
      rule: 'With a Uniform Beta(1, 1) prior, the posterior predictive probability that the NEXT trial succeeds is (k + 1)/(n + 2) (Laplace’s rule of succession).',
      hint: 'Use (successes + 1) / (trials + 2).',
      gen: (a, b) => [`Starting with a uniform Beta(1, 1) prior, ${a} of ${b} trials succeeded. Find the posterior predictive probability the next trial succeeds.`, (a + 1) / (b + 2), `(${a} + 1) / (${b} + 2) = ${frac(a + 1, b + 2)}.`]
    },
    {
      slug: 's_gamma_pois', name: 'Gamma–Poisson conjugate updating', tier: 4, prereqs: ['p_gamma_dist', 'p_poisson'], visual: 'exponential',
      rule: 'With prior λ ~ Gamma(α, rate β) and n observations summing to S, posterior is Gamma(α + S, rate β + n) with mean (α + S)/(β + n).',
      hint: 'Add total observed count to α and number of periods to β.',
      gen: (a, b) => [`Prior rate is Gamma(shape=2, rate=1). Over ${a} hours you observe ${b * 2} total arrivals. Find the posterior mean of λ.`, (2 + 2 * b) / (1 + a), `Posterior Gamma(${2 + 2 * b}, rate ${1 + a}) has mean ${frac(2 + 2 * b, 1 + a)}.`]
    },
    {
      slug: 's_normal_normal', name: 'Normal–Normal conjugate posterior mean', tier: 5, prereqs: ['s_beta_binom_post', 's_normal'], visual: 'normal',
      rule: 'Precision τ = 1/σ² adds: τ_post = τ_0 + n·τ_data, and μ_post = (τ_0 μ_0 + n τ_data x̄) / τ_post.',
      hint: 'Take the precision-weighted average of prior mean and sample mean.',
      gen: (a, b) => [`Prior μ ~ N(0, var=1) (precision 1). One observation x = ${b} has known variance 1/${a} (precision ${a}). Find the posterior mean of μ.`, (a * b) / (1 + a), `(1×0 + ${a}×${b}) / (1 + ${a}) = ${frac(a * b, 1 + a)}.`]
    },
    {
      slug: 's_normal_post_var', name: 'Normal–Normal posterior variance', tier: 5, prereqs: ['s_normal_normal'], visual: 'normal',
      rule: 'Posterior precision equals prior precision plus data precision: 1/σ²_post = 1/σ²_0 + n/σ².',
      hint: 'Sum the precisions and take the reciprocal.',
      gen: (a, b) => [`Prior precision is ${a}, and n = ${b} observations each contribute precision 1. Find the posterior variance.`, 1 / (a + b), `Posterior precision = ${a} + ${b}, so Var_post = 1/${a + b}.`]
    },
    {
      slug: 's_bayes_factor', name: 'Bayes factors & model odds', tier: 4, prereqs: ['p_bayes_odds'],
      rule: 'Posterior model odds = Prior model odds × BF₁₀, where BF₁₀ = P(Data | M₁) / P(Data | M₀).',
      hint: 'Convert posterior odds O to probability via O / (1 + O).',
      gen: (a, b) => [`Equal prior odds (1:1) between M₁ and M₀. Data yield Bayes factor BF₁₀ = ${b}/${a}. Find posterior P(M₁ | data).`, b / (a + b), `Posterior odds = ${b}/${a} ⇒ P(M₁ | data) = ${b}/(${a} + ${b}) = ${frac(b, a + b)}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 9: Experimental Design, A/B Testing & Time Series
  // --------------------------------------------------------------------------
  addBatch(3, 'A/B Testing & Time Series', [
    {
      slug: 's_ab_lift', name: 'A/B testing relative vs absolute lift', tier: 2, prereqs: ['s_rel_risk'],
      rule: 'Absolute lift = p_B − p_A; Relative lift = (p_B − p_A) / p_A.',
      hint: 'Divide (p_B − p_A) by baseline p_A.',
      gen: (a, b) => [`Control converts at ${a}% and Variant converts at ${b}%. Find the relative lift (as a decimal ratio, e.g. 0.25 for +25%).`, (b - a) / a, `(${b} − ${a}) / ${a} = ${frac(b - a, a)}.`]
    },
    {
      slug: 's_ab_mde', name: 'A/B test sample size scaling (MDE)', tier: 3, prereqs: ['s_ab_lift', 's_ci_width'],
      rule: 'Required sample size per variant scales as 1 / MDE². Detecting half the effect requires 4× as many users.',
      hint: 'Multiply base sample size by (MDE_old / MDE_new)².',
      gen: (a, b) => [`Detecting a ${b}% lift takes 1000 users/group. How many users/group are needed to detect a smaller ${a}% lift at the same power?`, 1000 * (b / a) ** 2, `1000 × (${b}/${a})² = ${fmt(1000 * (b / a) ** 2)}.`]
    },
    {
      slug: 's_srm_check', name: 'Sample Ratio Mismatch (SRM) check', tier: 3, prereqs: ['s_chi2_gof'],
      rule: 'In a 50/50 split of N users, E = N/2 per arm. χ² = (n_A − n_B)² / N flags traffic assignment bugs when p < 0.001.',
      hint: 'Compute (n_A − n_B)² / (n_A + n_B).',
      gen: (a, b) => [`A 50/50 A/B test gets ${500 + 10 * b} in Control and ${500 - 10 * b} in Variant. Find the SRM χ² statistic.`, (20 * b) ** 2 / 1000, `(${20 * b})² / 1000 = ${fmt((400 * b * b) / 1000)}.`]
    },
    {
      slug: 's_sma', name: 'Simple moving average (SMA)', tier: 2, prereqs: ['s_mean_median'],
      rule: 'A k-period simple moving average averages the k most recent observations to smooth noise.',
      hint: 'Average the last 3 values in the series.',
      gen: (a, b) => [`Daily sales are 4, ${a}, ${b}, ${b + 3}. Find the 3-day simple moving average at the final day.`, (a + 2 * b + 3) / 3, `(${a} + ${b} + ${b + 3}) / 3 = ${frac(a + 2 * b + 3, 3)}.`]
    },
    {
      slug: 's_exp_smooth', name: 'Exponential smoothing', tier: 3, prereqs: ['s_sma'],
      rule: 'Simple exponential smoothing updates forecasts via S_t = α y_t + (1 − α) S_{t−1} with 0 < α < 1.',
      hint: 'Compute α·y_t + (1 − α)·S_{t−1}.',
      gen: (a, b) => [`With α = 0.2, previous level S_{t−1} = ${a * 10}, and new observation y_t = ${b * 10}, find S_t.`, 0.2 * b * 10 + 0.8 * a * 10, `0.2(${b * 10}) + 0.8(${a * 10}) = ${fmt(2 * b + 8 * a)}.`]
    },
    {
      slug: 's_ar1_mean', name: 'AR(1) stationary mean', tier: 4, prereqs: ['f3_geom_series', 's_exp_smooth'],
      rule: 'For a stationary AR(1) process X_t = c + φ X_{t−1} + ε_t (|φ| < 1), the long-run mean is μ = c / (1 − φ).',
      hint: 'Solve μ = c + φμ for μ.',
      gen: (a, b) => [`Find the stationary mean of X_t = ${b} + (${a}/10)X_{t−1} + ε_t.`, b / (1 - a / 10), `μ = ${b} / (1 − ${a / 10}) = ${frac(10 * b, 10 - a)}.`]
    },
    {
      slug: 's_ar1_var', name: 'AR(1) stationary variance', tier: 4, prereqs: ['s_ar1_mean', 'p_var_linear'],
      rule: 'For stationary X_t = c + φ X_{t−1} + ε_t with Var(ε_t) = σ² and |φ| < 1, Var(X_t) = σ² / (1 − φ²).',
      hint: 'Compute σ² / (1 − φ²).',
      gen: (a, b) => [`An AR(1) process has φ = 0.6 and white-noise variance σ² = ${b * 16}. Find its stationary variance.`, (16 * b) / 0.64, `${16 * b} / (1 − 0.36) = ${16 * b} / 0.64 = ${25 * b}.`]
    },
    {
      slug: 's_ar1_acf', name: 'AR(1) autocorrelation decay', tier: 4, prereqs: ['s_ar1_var'],
      rule: 'In a stationary AR(1) process, the lag-k autocorrelation decays geometrically: ρ(k) = φᵏ.',
      hint: 'Raise φ to the lag k.',
      gen: (a, b) => [`An AR(1) series has φ = ${a}/10. Find its lag-2 autocorrelation ρ(2).`, (a / 10) ** 2, `(${a / 10})² = ${fmt((a / 10) ** 2)}.`]
    }
  ]);
})();

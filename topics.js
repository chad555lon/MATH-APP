const courses = ['Foundations II', 'Foundations III', 'Probability', 'Statistics'];
const topics = [];
const topicBySlug = {};

function add(track, name, rule, generate, meta = {}) {
  const sample = generate(3, 5);
  const id = topics.length;
  const slug = meta.slug || ('t' + id);
  const topic = {
    track,
    name,
    rule,
    generate,
    sample,
    id,
    slug,
    unit: meta.unit || courses[track],
    tier: meta.tier || 1,
    prereqRefs: meta.prereqs || [],
    prereqs: [],
    visual: meta.visual || null,
    hint: meta.hint || null
  };
  topics.push(topic);
  topicBySlug[slug] = topic;
  return topic;
}

function addBatch(track, unit, items) {
  for (const item of items) {
    add(track, item.name, item.rule, item.gen, {
      slug: item.slug,
      unit,
      tier: item.tier || 1,
      prereqs: item.prereqs || [],
      visual: item.visual || null,
      hint: item.hint || null
    });
  }
}

function resolvePrereqs() {
  for (const t of topics) {
    const resolved = [];
    for (const ref of t.prereqRefs) {
      const target = typeof ref === 'number' ? topics[ref] : topicBySlug[ref];
      if (target && target.id !== t.id && !resolved.includes(target.id)) {
        resolved.push(target.id);
      }
    }
    t.prereqs = resolved;
  }
  // Build reverse dependency map (unlocks)
  for (const t of topics) t.unlocks = [];
  for (const t of topics) {
    for (const pid of t.prereqs) {
      if (topics[pid]) topics[pid].unlocks.push(t.id);
    }
  }
}

// ============================================================================
// ORIGINAL 39 LESSONS (IDs 0–38 preserved in exact order for saved progress)
// ============================================================================

// Track 0: Foundations II (IDs 0–9)
add(0, 'Quadratic equations',
  'To factor x² + bx + c, find two numbers that add to b and multiply to c. Set each factor equal to zero.',
  (a, b) => [`Find the larger root of x² − ${a + b}x + ${a * b} = 0.`, b, `(x − ${a})(x − ${b}) = 0. The roots are ${a} and ${b}, so choose ${b}.`],
  { slug: 'f2_quadratics', unit: 'Algebra & Polynomials', tier: 1, prereqs: [], visual: 'quadratic', hint: 'Factor into (x − r₁)(x − r₂) = 0 where r₁ + r₂ = −b and r₁·r₂ = c.' });

add(0, 'Polynomial remainders',
  'The remainder when dividing p(x) by x − a equals p(a). Substitute a into the polynomial.',
  (a, b) => [`Divide x³ + ${b} by x − ${a}. What is the remainder?`, a ** 3 + b, `Evaluate ${a}³ + ${b} = ${a ** 3 + b}.`],
  { slug: 'f2_poly_rem', unit: 'Algebra & Polynomials', tier: 1, prereqs: ['f2_quadratics'], hint: 'Remainder Theorem: remainder of p(x) ÷ (x − a) is p(a).' });

add(0, 'Complex numbers',
  'For a complex number x + yi the squared modulus is x² + y², the squared distance from the origin.',
  (a, b) => [`Find |z|² for z = ${a} − ${b}i.`, a * a + b * b, `${a}² + (−${b})² = ${a * a + b * b}.`],
  { slug: 'f2_complex', unit: 'Algebra & Polynomials', tier: 2, prereqs: ['f2_quadratics'], hint: '|x + yi|² = x² + y² (remember i² = −1 does not make y² negative).' });

add(0, 'Function composition',
  'Work from the inside out. For f(g(x)), use the output of g as the input to f.',
  (a, b) => [`f(x) = x² and g(x) = x + ${b}. Find f(g(${a})).`, (a + b) ** 2, `g gives ${a + b}. Squaring gives ${(a + b) ** 2}.`],
  { slug: 'f2_composition', unit: 'Functions & Logarithms', tier: 1, prereqs: ['f2_quadratics'], hint: 'First compute y = g(x), then compute f(y).' });

add(0, 'Logarithms',
  'A logarithm asks which power of the base gives the argument. For example, log₂ 8 = 3 because 2³ = 8.',
  (a, b) => [`Solve ${a}ˣ = ${a ** (b - a + 1)} for x.`, b - a + 1, `Divide by ${a} repeatedly until you reach 1. This takes ${b - a + 1} steps.`],
  { slug: 'f2_logs', unit: 'Functions & Logarithms', tier: 2, prereqs: ['f2_composition'], hint: 'If aˣ = N, then x = logₐ(N) = ln(N) / ln(a).' });

add(0, 'Right triangle trigonometry',
  'The tangent of an acute angle is the opposite side divided by the adjacent side in a right triangle.',
  (a, b) => [`Opposite side = ${a}, adjacent side = ${b}. Find tan θ.`, a / b, `Opposite ÷ adjacent = ${a}/${b}.`],
  { slug: 'f2_trig', unit: 'Trigonometry & Vectors', tier: 2, prereqs: ['f2_quadratics'], visual: 'trig', hint: 'SOH-CAH-TOA: tan θ = opposite / adjacent.' });

add(0, 'Vector products',
  'Multiply corresponding components and add to obtain the dot product.',
  (a, b) => [`Find (${a}, 2) · (3, ${b}).`, 3 * a + 2 * b, `3 × ${a} + 2 × ${b} = ${3 * a + 2 * b}.`],
  { slug: 'f2_vectors', unit: 'Trigonometry & Vectors', tier: 2, prereqs: ['f2_trig'], hint: '(u₁, u₂) · (v₁, v₂) = u₁v₁ + u₂v₂.' });

add(0, 'Limits',
  'For a removable hole, factor and cancel the common term before evaluating the limit.',
  (a, b) => [`As x approaches ${b}, what does (x² − ${b * b}) / (x − ${b}) approach?`, 2 * b, `The numerator factors as (x − ${b})(x + ${b}). Near ${b} the quotient is x + ${b}, approaching ${2 * b}.`],
  { slug: 'f2_limits', unit: 'Introductory Calculus', tier: 3, prereqs: ['f2_poly_rem', 'f2_composition'], hint: 'Factor the difference of squares: x² − c² = (x − c)(x + c).' });

add(0, 'The power rule',
  'The derivative of cxⁿ is cnxⁿ⁻¹. Multiply by the exponent and reduce the exponent by one.',
  (a, b) => [`If f(x) = ${a}x², find f′(${b}).`, 2 * a * b, `f′(x) = ${2 * a}x. At x = ${b} this gives ${2 * a * b}.`],
  { slug: 'f2_power_rule', unit: 'Introductory Calculus', tier: 3, prereqs: ['f2_limits'], visual: 'derivative', hint: 'd/dx [c·xⁿ] = c·n·xⁿ⁻¹, then substitute x.' });

add(0, 'Antiderivatives',
  'Reverse differentiation by increasing the power by one and dividing by the new power. Use a known value to determine the constant.',
  (a, b) => [`F′(x) = ${2 * a}x and F(0) = ${b}. Find F(2).`, 4 * a + b, `F(x) = ${a}x² + ${b}, giving ${4 * a + b} at 2.`],
  { slug: 'f2_antideriv', unit: 'Introductory Calculus', tier: 3, prereqs: ['f2_power_rule'], visual: 'integral', hint: 'Integrate term by term to get F(x) = ax² + C, then use F(0) to find C.' });

// Track 1: Foundations III (IDs 10–18)
add(1, 'Geometric series',
  'For |r| < 1 the infinite sum starting at A with common ratio r is A / (1 − r).',
  (a, b) => [`A series starts at ${b} and each term is 1/${a} of the previous term. Find its infinite sum.`, a * b / (a - 1), `${b} ÷ (1 − 1/${a}) = ${a * b}/${a - 1}.`],
  { slug: 'f3_geom_series', unit: 'Sequences & Series', tier: 2, prereqs: ['f2_limits'], visual: 'series', hint: 'S = A / (1 − r) when |r| < 1.' });

add(1, 'Absolute inequalities',
  '|x − c| ≤ r describes all points within distance r of c. The endpoints are c − r and c + r.',
  (a, b) => [`Find the smallest x satisfying |x − ${b}| ≤ ${a}.`, b - a, `The left endpoint is ${b} − ${a} = ${b - a}.`],
  { slug: 'f3_abs_ineq', unit: 'Inequalities & Coordinates', tier: 1, prereqs: [], hint: '|x − c| ≤ r is equivalent to c − r ≤ x ≤ c + r.' });

add(1, 'Polar coordinates',
  'The squared polar radius is x² + y² by Pythagoras. Substitute the parameter value first.',
  (a, b) => [`x = ${a}t, y = ${b}. Find r² at t = 2.`, 4 * a * a + b * b, `x = ${2 * a}, so r² = ${2 * a}² + ${b}² = ${4 * a * a + b * b}.`],
  { slug: 'f3_polar', unit: 'Inequalities & Coordinates', tier: 2, prereqs: ['f2_trig'], visual: 'polar', hint: 'Compute x and y at the given t, then r² = x² + y².' });

add(1, 'Ellipses',
  'In x²/a² + y²/b² = 1 the larger denominator gives the square of the semi-major axis. Double its square root for the full length.',
  (a, b) => [`Find the major axis length of x²/${a * a} + y²/${b * b} = 1.`, 2 * b, `Twice the square root of ${b * b} is ${2 * b}.`],
  { slug: 'f3_ellipses', unit: 'Conics & Geometry', tier: 2, prereqs: ['f3_polar'], visual: 'ellipse', hint: 'Major axis length = 2 × max(a, b).' });

add(1, 'The chain rule',
  'Differentiate the outer function, then multiply by the derivative of the inner function.',
  (a, b) => [`f(x) = (${a}x + ${b})². Find f′(0).`, 2 * a * b, `f′(x) = 2(${a}x + ${b}) × ${a}. At zero this is ${2 * a * b}.`],
  { slug: 'f3_chain_rule', unit: 'Advanced Calculus', tier: 3, prereqs: ['f2_power_rule', 'f2_composition'], visual: 'derivative', hint: 'd/dx [g(h(x))] = g′(h(x)) · h′(x).' });

add(1, 'Optimisation',
  'At the maximum of a downward-opening parabola the derivative is zero. Solve for the input.',
  (a, b) => [`Which x maximises ${2 * b}x − ${a}x²?`, b / a, `Set ${2 * b} − ${2 * a}x = 0, giving x = ${b}/${a}.`],
  { slug: 'f3_optimisation', unit: 'Advanced Calculus', tier: 3, prereqs: ['f2_power_rule'], visual: 'quadratic', hint: 'Find f′(x), set f′(x) = 0, and solve for x.' });

add(1, 'Definite integrals',
  'Find an antiderivative and subtract its value at the lower limit from its value at the upper limit.',
  (a, b) => [`Integrate 2x from ${a} to ${b}.`, b * b - a * a, `Use x² at the endpoints to get ${b}² − ${a}² = ${b * b - a * a}.`],
  { slug: 'f3_def_integrals', unit: 'Advanced Calculus', tier: 3, prereqs: ['f2_antideriv'], visual: 'integral', hint: 'Fundamental Theorem of Calculus: ∫ₐᵇ f(x) dx = F(b) − F(a).' });

add(1, 'Differential equations',
  'If y′ = ky, the solution is y(t) = y(0)eᵏᵗ. Use e raised to ln 2 = 2.',
  (a, b) => [`y′ = ${a}y and y(0) = ${b}. Find y(ln 2).`, b * 2 ** a, `y(ln 2) = ${b} × 2^${a} = ${b * 2 ** a}.`],
  { slug: 'f3_ode', unit: 'Differential Equations', tier: 4, prereqs: ['f3_chain_rule', 'f2_logs'], hint: 'Substitute t = ln 2 into y(t) = y(0)·e^(kt), noting e^(k ln 2) = 2^k.' });

add(1, 'Matrix determinants',
  'For a 2 × 2 matrix, multiply down the main diagonal and subtract the product of the other diagonal.',
  (a, b) => [`Find the determinant of the matrix with rows (${a}, 2) and (3, ${b}).`, a * b - 6, `${a} × ${b} − 2 × 3 = ${a * b - 6}.`],
  { slug: 'f3_determinants', unit: 'Linear Algebra', tier: 3, prereqs: ['f2_vectors'], visual: 'matrix', hint: 'det([[a, b], [c, d]]) = ad − bc.' });

// Track 2: Probability (IDs 19–28)
add(2, 'Basic probability',
  'When all outcomes are equally likely, divide the number of favourable outcomes by the total number of outcomes. Give probabilities between 0 and 1.',
  (a, b) => [`A bag holds ${a} red and ${b} blue beads. What is the probability of drawing red at random?`, a / (a + b), `${a} red out of ${a + b} beads gives ${a}/${a + b}.`],
  { slug: 'p_basic', unit: 'Foundations of Probability', tier: 1, prereqs: [], hint: 'P(A) = (favourable outcomes) / (total outcomes).' });

add(2, 'Complement rule',
  'The probabilities of an event and its complement sum to one.',
  (a, b) => [`The probability of rain is ${a}/${b}. What is the probability of no rain?`, 1 - a / b, `1 − ${a}/${b} = ${b - a}/${b}.`],
  { slug: 'p_complement', unit: 'Foundations of Probability', tier: 1, prereqs: ['p_basic'], hint: 'P(Aᶜ) = 1 − P(A).' });

add(2, 'Counting combinations',
  'To choose two distinct items without regard to order, count ordered pairs and divide by two.',
  (a, b) => [`How many pairs can you choose from ${b} people?`, b * (b - 1) / 2, `${b} × ${b - 1} ÷ 2 = ${b * (b - 1) / 2}.`],
  { slug: 'p_combinations', unit: 'Combinatorics & Counting', tier: 1, prereqs: ['p_basic'], hint: 'C(n, 2) = n(n − 1) / 2.' });

add(2, 'Independent events',
  'When one outcome does not change the chance of another, multiply their probabilities to find the chance of both.',
  (a, b) => [`Two independent trials each succeed with probability ${a}/${b}. Find the chance both succeed.`, (a / b) ** 2, `Multiply ${a}/${b} by itself to get ${a * a}/${b * b}.`],
  { slug: 'p_independent', unit: 'Conditional Probability & Independence', tier: 2, prereqs: ['p_complement'], hint: 'For independent events A and B, P(A ∩ B) = P(A)·P(B).' });

add(2, 'Conditional probability',
  'Restrict the sample space to the group given in the condition. Divide the count meeting both criteria by the size of that group.',
  (a, b) => [`Of 30 people, ${b} cycle and ${a} both cycle and swim. Given someone cycles, what is the probability they swim?`, a / b, `Among the ${b} cyclists, ${a} swim. The conditional probability is ${a}/${b}.`],
  { slug: 'p_conditional', unit: 'Conditional Probability & Independence', tier: 2, prereqs: ['p_basic'], hint: 'P(B | A) = P(A ∩ B) / P(A).' });

add(2, 'Sampling without replacement',
  'After a successful draw, remove one favourable item and one item from the total. Multiply the two successive probabilities.',
  (a, b) => [`A box has ${a} gold balls among ${b} balls. Find the probability of two gold draws without replacement.`, a * (a - 1) / (b * (b - 1)), `${a}/${b} × ${a - 1}/${b - 1} = ${a * (a - 1)}/${b * (b - 1)}.`],
  { slug: 'p_no_replace', unit: 'Conditional Probability & Independence', tier: 2, prereqs: ['p_conditional'], hint: 'P(1st gold) × P(2nd gold | 1st gold).' });

add(2, 'Bayes’ rule',
  'Reverse a conditional probability by finding the share of the observed outcome attributable to each source. With equally likely sources, divide the first likelihood by their sum.',
  (a, b) => [`Pick A or B with equal probability. A yields red ${a}0% of the time and B yields red ${b * 5}% of the time. Given red, find P(A | red).`, 2 * a / (2 * a + b), `The equal prior weights cancel. Divide ${a * 10} by ${a * 10 + b * 5}.`],
  { slug: 'p_bayes', unit: 'Conditional Probability & Independence', tier: 3, prereqs: ['p_conditional'], visual: 'bayes', hint: 'P(A | E) = P(E | A)P(A) / [P(E | A)P(A) + P(E | B)P(B)].' });

add(2, 'Expected value',
  'Multiply each possible payoff by its probability and add the results.',
  (a, b) => [`A game pays ${b} points with probability 1/${a}, otherwise zero. Find the expected payout.`, b / a, `${b} × 1/${a} + 0 = ${b}/${a}.`],
  { slug: 'p_expected_val', unit: 'Discrete Random Variables', tier: 2, prereqs: ['p_basic'], hint: 'E[X] = Σ x · P(X = x).' });

add(2, 'Binomial distribution',
  'For exactly one success in n independent trials, there are n possible positions. Multiply n by p and by (1 − p) raised to n − 1.',
  (a, b) => [`Find the chance of exactly one head in ${a} fair coin tosses.`, a / 2 ** a, `There are ${a} favourable sequences out of ${2 ** a}.`],
  { slug: 'p_binomial', unit: 'Discrete Random Variables', tier: 3, prereqs: ['p_independent', 'p_combinations'], visual: 'binomial', hint: 'P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ.' });

add(2, 'Poisson counts',
  'For a Poisson process with mean λ per unit time, the chance of zero events in t units is exp(−λt).',
  (a, b) => [`Arrivals follow a Poisson process averaging ${a} per hour. Find the probability of no arrivals in ${b * 5} minutes.`, Math.exp(-a * b / 12), `Convert minutes to hours. Evaluate exp(−${a * b}/12).`],
  { slug: 'p_poisson', unit: 'Discrete Random Variables', tier: 3, prereqs: ['p_binomial'], visual: 'poisson', hint: 'Scale the rate to the time interval: μ = λt, then P(X = 0) = e^(−μ).' });

// Track 3: Statistics (IDs 29–38)
add(3, 'Mean and median',
  'Order the values to find the middle. With an even count, average the two central values.',
  (a, b) => [`Find the median of ${b}, 1, 20, ${a}.`, (a + b) / 2, `The middle values are ${a} and ${b}. Their mean is ${(a + b) / 2}.`],
  { slug: 's_mean_median', unit: 'Descriptive Statistics', tier: 1, prereqs: [], hint: 'Sort ascending, then average the two middle numbers.' });

add(3, 'Weighted means',
  'Multiply each group mean by its size and divide the combined total by the overall count.',
  (a, b) => [`Two scores average ${a} and three others average ${b}. Find the overall mean.`, (2 * a + 3 * b) / 5, `(${2 * a} + ${3 * b}) ÷ 5 = ${(2 * a + 3 * b) / 5}.`],
  { slug: 's_weighted_mean', unit: 'Descriptive Statistics', tier: 1, prereqs: ['s_mean_median'], hint: 'Weighted mean = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂).' });

add(3, 'Population variance',
  'Variance measures spread. Average the squared differences from the population mean.',
  (a, b) => [`Find the population variance of ${b - a}, ${b}, ${b + a}.`, 2 * a * a / 3, `The mean is ${b}. Average ${a * a}, 0 and ${a * a} to get ${2 * a * a}/3.`],
  { slug: 's_pop_var', unit: 'Descriptive Statistics', tier: 2, prereqs: ['s_mean_median'], hint: 'σ² = (1/N) Σ (xᵢ − μ)².' });

add(3, 'Standard deviation',
  'Standard deviation is the positive square root of variance. It has the same units as the measurements.',
  (a, b) => [`A sample has variance ${b * b}. Find its standard deviation.`, b, `√${b * b} = ${b}.`],
  { slug: 's_sd', unit: 'Descriptive Statistics', tier: 2, prereqs: ['s_pop_var'], hint: 's = √(s²).' });

add(3, 'Normal distributions',
  'A z-score measures the number of standard deviations above the mean. Subtract the mean and divide by the standard deviation.',
  (a, b) => [`A normal variable has mean 50 and standard deviation ${a}. Find the z-score of ${50 - b}.`, -b / a, `(${50 - b} − 50) ÷ ${a} = −${b}/${a}.`],
  { slug: 's_normal', unit: 'Distributions & Sampling', tier: 2, prereqs: ['s_sd'], visual: 'normal', hint: 'z = (x − μ) / σ.' });

add(3, 'Standard error',
  'For independent, identically distributed observations the standard deviation of the sample mean equals the population standard deviation divided by √n.',
  (a, b) => [`For ${b * b} independent observations from a population with standard deviation ${a}, find the standard error of the mean.`, a / b, `${a} ÷ √${b * b} = ${a}/${b}.`],
  { slug: 's_se', unit: 'Distributions & Sampling', tier: 3, prereqs: ['s_sd', 's_normal'], visual: 'clt', hint: 'SE(x̄) = σ / √n.' });

add(3, 'Confidence intervals',
  'A two-sided 95% normal interval with known standard error extends 1.96 standard errors either side of the estimate.',
  (a, b) => [`Estimate = ${b * 10}, standard error = ${a}. Find the upper 95% normal confidence limit.`, b * 10 + 1.96 * a, `${b * 10} + 1.96 × ${a} = ${(b * 10 + 1.96 * a).toFixed(2)}.`],
  { slug: 's_ci', unit: 'Confidence Intervals', tier: 3, prereqs: ['s_se'], visual: 'normal', hint: 'Upper limit = estimate + 1.96 × SE.' });

add(3, 'Hypothesis tests',
  'For a symmetric continuous null distribution centred at zero, double the probability beyond the absolute observed statistic in the upper tail for a two-sided test.',
  (a, b) => [`A positive observed z has upper-tail probability ${b / 1000}. Find the two-sided p-value.`, b / 500, `Double the single tail to get ${b / 500}.`],
  { slug: 's_hyp_test', unit: 'Hypothesis Testing', tier: 3, prereqs: ['s_ci'], visual: 'hypothesis', hint: 'Two-sided p-value = 2 × one-sided tail probability.' });

add(3, 'Correlation',
  'Pearson correlation is covariance divided by the product of the two standard deviations.',
  (a, b) => [`Covariance = −${a}, standard deviations = 2 and ${b}. Find r.`, -a / (2 * b), `Divide −${a} by ${2 * b}.`],
  { slug: 's_corr', unit: 'Correlation & Regression', tier: 3, prereqs: ['s_sd'], visual: 'regression', hint: 'r = Cov(X, Y) / (σ_X · σ_Y).' });

add(3, 'Linear regression',
  'Predict the response by multiplying the input by the fitted slope and adding the intercept.',
  (a, b) => [`The fitted line is ŷ = ${b} − ${a}x. Predict y at x = 3.`, b - 3 * a, `${b} − ${3 * a} = ${b - 3 * a}.`],
  { slug: 's_linreg', unit: 'Correlation & Regression', tier: 3, prereqs: ['s_corr'], visual: 'regression', hint: 'Substitute x directly into ŷ = b₀ + b₁x.' });

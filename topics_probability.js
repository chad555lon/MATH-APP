// Comprehensive Probability Curriculum (Track 2) — 125+ lessons across 9 units
(() => {
  const { frac, fmt, fact, nCr, nPr, binomPMF, poisPMF, geomPMF, hyperGeomPMF, normCDF, normInv } = M;

  // --------------------------------------------------------------------------
  // UNIT 1: Foundations of Probability
  // --------------------------------------------------------------------------
  addBatch(2, 'Foundations of Probability', [
    {
      slug: 'p_sample_space', name: 'Sample space counting', tier: 1, prereqs: ['p_basic'],
      rule: 'When rolling independent dice or flipping coins, multiply the number of outcomes at each stage to find |Ω|.',
      hint: 'Multiply the choices per stage.',
      gen: (a, b) => [`You flip ${a} coins and roll one ${b}-sided die. How many outcomes are in the sample space?`, (2 ** a) * b, `2^${a} × ${b} = ${2 ** a} × ${b} = ${(2 ** a) * b}.`]
    },
    {
      slug: 'p_mutually_excl', name: 'Mutually exclusive events', tier: 1, prereqs: ['p_basic'],
      rule: 'If A and B cannot occur together (disjoint), then P(A ∪ B) = P(A) + P(B).',
      hint: 'Add the probabilities directly since P(A ∩ B) = 0.',
      gen: (a, b) => [`A jar has ${a} red, ${b} green, and 5 yellow marbles. Find P(red or green).`, (a + b) / (a + b + 5), `Disjoint events: (${a} + ${b}) / ${a + b + 5} = ${frac(a + b, a + b + 5)}.`]
    },
    {
      slug: 'p_addition_rule', name: 'General addition rule', tier: 1, prereqs: ['p_mutually_excl'],
      rule: 'For any two events A and B, P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
      hint: 'Subtract the overlap so you do not double-count it.',
      gen: (a, b) => [`P(A) = ${a}/20, P(B) = ${b}/20, and P(A ∩ B) = 1/20. Find P(A ∪ B).`, (a + b - 1) / 20, `(${a} + ${b} − 1)/20 = ${frac(a + b - 1, 20)}.`]
    },
    {
      slug: 'p_intersection_from_union', name: 'Finding overlap from union', tier: 1, prereqs: ['p_addition_rule'],
      rule: 'Rearranging the addition rule gives P(A ∩ B) = P(A) + P(B) − P(A ∪ B).',
      hint: 'Compute P(A) + P(B) − P(A ∪ B).',
      gen: (a, b) => [`In a class of 30, ${b + 8} study French, ${a + 10} study Spanish, and ${b + 12} study at least one. How many study both?`, a + 6, `Both = (${b + 8}) + (${a + 10}) − (${b + 12}) = ${a + 6}.`]
    },
    {
      slug: 'p_only_a', name: 'Symmetric difference & A only', tier: 1, prereqs: ['p_addition_rule'],
      rule: 'P(A only) = P(A \\ B) = P(A) − P(A ∩ B).',
      hint: 'Subtract the intersection from P(A).',
      gen: (a, b) => [`P(A) = ${b}/20 and P(A ∩ B) = ${a}/20. Find P(A and not B).`, (b - a) / 20, `P(A \\ B) = ${b}/20 − ${a}/20 = ${frac(b - a, 20)}.`]
    },
    {
      slug: 'p_demorgan', name: 'De Morgan’s probability laws', tier: 2, prereqs: ['p_complement', 'p_addition_rule'],
      rule: 'P(neither A nor B) = P(Aᶜ ∩ Bᶜ) = 1 − P(A ∪ B).',
      hint: 'First compute P(A ∪ B), then subtract from 1.',
      gen: (a, b) => [`P(A) = ${a}/25, P(B) = ${b}/25, P(A ∩ B) = 1/25. Find P(neither A nor B).`, 1 - (a + b - 1) / 25, `P(A ∪ B) = ${a + b - 1}/25, so P(neither) = 1 − ${a + b - 1}/25 = ${frac(26 - a - b, 25)}.`]
    },
    {
      slug: 'p_odds_to_prob', name: 'Odds and probability conversion', tier: 1, prereqs: ['p_complement'],
      rule: 'Odds in favour of A are p / (1 − p). Given odds a : b in favour, P(A) = a / (a + b).',
      hint: 'Probability = favourable parts / total parts.',
      gen: (a, b) => [`The odds in favour of an event are ${a} to ${b}. What is its probability?`, a / (a + b), `p = ${a} / (${a} + ${b}) = ${frac(a, a + b)}.`]
    },
    {
      slug: 'p_prob_to_odds', name: 'Probability to odds', tier: 1, prereqs: ['p_odds_to_prob'],
      rule: 'For probability p, the odds in favour are p / (1 − p).',
      hint: 'Divide p by (1 − p).',
      gen: (a, b) => [`An event has probability ${a}/${b}. Find its odds in favour (as a ratio p/(1 − p)).`, a / (b - a), `(${a}/${b}) / (${b - a}/${b}) = ${frac(a, b - a)}.`]
    },
    {
      slug: 'p_at_least_one', name: 'The “at least one” complement trick', tier: 2, prereqs: ['p_complement', 'p_independent'],
      rule: 'P(at least one success in n independent trials) = 1 − (1 − p)ⁿ.',
      hint: 'Compute the chance of zero successes, then subtract from 1.',
      gen: (a, b) => [`Each of ${a} independent sensors detects a fault with probability 1/${b}. Find the probability at least one detects it.`, 1 - ((b - 1) / b) ** a, `1 − (${b - 1}/${b})^${a} ≈ ${fmt(1 - ((b - 1) / b) ** a)}.`]
    },
    {
      slug: 'p_boole_bonf', name: 'Union bound & Bonferroni inequality', tier: 2, prereqs: ['p_addition_rule'],
      rule: 'Bonferroni’s lower bound states P(A ∩ B) ≥ max(0, P(A) + P(B) − 1).',
      hint: 'Compute P(A) + P(B) − 1.',
      gen: (a, b) => [`P(A) = ${b + 5}/20 and P(B) = ${a + 10}/20. Find the tightest guaranteed lower bound for P(A ∩ B).`, Math.max(0, (b + 5 + a + 10) / 20 - 1), `P(A) + P(B) − 1 = (${a + b + 15} − 20)/20 = ${frac(Math.max(0, a + b - 5), 20)}.`]
    },
    {
      slug: 'p_geom_prob_1d', name: 'Geometric probability (length)', tier: 2, prereqs: ['p_basic'],
      rule: 'For a uniformly chosen point on an interval, probability equals favourable length divided by total length.',
      hint: 'Divide the favourable interval width by the total width.',
      gen: (a, b) => [`A bus arrives uniformly between 0 and ${b * 2} minutes. Find the probability you wait at most ${a} minutes.`, a / (2 * b), `${a} / ${2 * b} = ${frac(a, 2 * b)}.`]
    },
    {
      slug: 'p_geom_prob_2d', name: 'Geometric probability (area)', tier: 2, prereqs: ['p_geom_prob_1d'],
      rule: 'For a uniformly chosen point in a 2D region, probability equals favourable area divided by total area.',
      hint: 'Compare circle area πr² to target area πR², so ratio is (r/R)².',
      gen: (a, b) => [`A dart lands uniformly on a circular target of radius ${b}. Find the probability it lands within distance ${a} of the centre.`, (a * a) / (b * b), `Area ratio = (π·${a}²) / (π·${b}²) = ${frac(a * a, b * b)}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 2: Combinatorics & Counting
  // --------------------------------------------------------------------------
  addBatch(2, 'Combinatorics & Counting', [
    {
      slug: 'p_permutations', name: 'Permutations (ordered arrangements)', tier: 1, prereqs: ['p_sample_space'],
      rule: 'The number of ordered arrangements of k distinct items from n is P(n, k) = n! / (n − k)!.',
      hint: 'Multiply n × (n − 1) × (n − 2) for k = 3.',
      gen: (a, b) => [`How many ways can gold, silver, and bronze medals be awarded among ${b} runners?`, nPr(b, 3), `${b} × ${b - 1} × ${b - 2} = ${nPr(b, 3)}.`]
    },
    {
      slug: 'p_circular_perm', name: 'Circular permutations', tier: 2, prereqs: ['p_permutations'],
      rule: 'Fixing one seat to remove rotational symmetry, n distinct people can sit around a round table in (n − 1)! ways.',
      hint: 'Compute (n − 1)!.',
      gen: (a, b) => [`In how many distinct ways can ${a + 2} people sit around a circular table (rotations considered identical)?`, fact(a + 1), `(${a + 2} − 1)! = ${a + 1}! = ${fact(a + 1)}.`]
    },
    {
      slug: 'p_multiset_perm', name: 'Permutations with repeated items', tier: 2, prereqs: ['p_permutations'],
      rule: 'Arranging n items with identical groups of sizes k₁, k₂, … gives n! / (k₁! k₂! …).',
      hint: 'Divide total factorial by the factorials of repeated counts.',
      gen: (a, b) => [`How many distinct strings can be formed from ${a} A’s and 2 B’s?`, nCr(a + 2, 2), `(${a + 2})! / (${a}! 2!) = C(${a + 2}, 2) = ${nCr(a + 2, 2)}.`]
    },
    {
      slug: 'p_general_ncr', name: 'General binomial coefficients C(n, k)', tier: 2, prereqs: ['p_combinations'],
      rule: 'Choosing k items from n without order gives C(n, k) = n! / (k!(n − k)!).',
      hint: 'Compute n(n−1)(n−2) / 6 for k = 3.',
      gen: (a, b) => [`How many 3-person committees can be chosen from ${b} candidates?`, nCr(b, 3), `C(${b}, 3) = (${b}×${b - 1}×${b - 2})/6 = ${nCr(b, 3)}.`]
    },
    {
      slug: 'p_committee_split', name: 'Multi-group committee selection', tier: 2, prereqs: ['p_general_ncr'],
      rule: 'When selecting k₁ from group 1 and k₂ from group 2, multiply C(n₁, k₁) × C(n₂, k₂).',
      hint: 'Multiply the independent combination counts.',
      gen: (a, b) => [`Choose 1 analyst from ${a} analysts and 2 engineers from ${b} engineers. How many teams are possible?`, a * nCr(b, 2), `C(${a}, 1) × C(${b}, 2) = ${a} × ${nCr(b, 2)} = ${a * nCr(b, 2)}.`]
    },
    {
      slug: 'p_stars_bars_nonneg', name: 'Stars and bars (non-negative)', tier: 3, prereqs: ['p_general_ncr'],
      rule: 'The number of non-negative integer solutions to x₁ + … + x_k = n is C(n + k − 1, k − 1).',
      hint: 'For 3 variables summing to n, the count is C(n + 2, 2).',
      gen: (a, b) => [`How many non-negative integer solutions satisfy x + y + z = ${b}?`, nCr(b + 2, 2), `C(${b} + 3 − 1, 2) = C(${b + 2}, 2) = ${nCr(b + 2, 2)}.`]
    },
    {
      slug: 'p_stars_bars_pos', name: 'Stars and bars (positive integers)', tier: 3, prereqs: ['p_stars_bars_nonneg'],
      rule: 'The number of positive integer solutions (each xᵢ ≥ 1) to x₁ + … + x_k = n is C(n − 1, k − 1).',
      hint: 'Give 1 to each variable first, or use C(n − 1, k − 1).',
      gen: (a, b) => [`How many positive integer solutions satisfy x + y + z = ${b + 2}?`, nCr(b + 1, 2), `C(${b + 2} − 1, 3 − 1) = C(${b + 1}, 2) = ${nCr(b + 1, 2)}.`]
    },
    {
      slug: 'p_lattice_paths', name: 'Grid lattice paths', tier: 2, prereqs: ['p_multiset_perm'],
      rule: 'Moving only right (R) and up (U) from (0, 0) to (m, n) requires C(m + n, m) paths.',
      hint: 'Choose which m of the m + n steps go right.',
      gen: (a, b) => [`How many shortest grid paths go from (0, 0) to (${a}, 3) moving only right or up?`, nCr(a + 3, 3), `C(${a} + 3, 3) = C(${a + 3}, 3) = ${nCr(a + 3, 3)}.`]
    },
    {
      slug: 'p_multinomial', name: 'Multinomial coefficients', tier: 3, prereqs: ['p_multiset_perm'],
      rule: 'Partitioning n distinct objects into labelled groups of sizes n₁, n₂, n₃ gives n! / (n₁! n₂! n₃!).',
      hint: 'Compute (a + 2 + 1)! / (a! · 2! · 1!).',
      gen: (a, b) => [`How many ways to assign ${a + 3} distinct tasks into groups of sizes ${a}, 2, and 1?`, fact(a + 3) / (fact(a) * 2), `(${a + 3})! / (${a}! 2! 1!) = ${(a + 3) * (a + 2) * (a + 1) / 2}.`]
    },
    {
      slug: 'p_pigeonhole', name: 'Pigeonhole principle', tier: 2, prereqs: ['p_sample_space'],
      rule: 'To guarantee at least k items in one of m categories, you need m(k − 1) + 1 items.',
      hint: 'Worst case puts (k − 1) items in every category before the next forces k.',
      gen: (a, b) => [`A drawer has socks in ${b} colours. What is the minimum number of socks to draw to guarantee ${a} of the same colour?`, b * (a - 1) + 1, `${b}(${a} − 1) + 1 = ${b * (a - 1) + 1}.`]
    },
    {
      slug: 'p_inc_exc_3', name: 'Inclusion–exclusion (multiples)', tier: 3, prereqs: ['p_addition_rule'],
      rule: '|A ∪ B| = |A| + |B| − |A ∩ B|. For multiples of p or q up to N, subtract multiples of lcm(p, q).',
      hint: 'Count multiples of 2 plus multiples of 3, minus multiples of 6.',
      gen: (a, b) => [`How many integers from 1 to ${6 * b} are divisible by 2 or 3?`, 3 * b + 2 * b - b, `${3 * b} + ${2 * b} − ${b} = ${4 * b}.`]
    },
    {
      slug: 'p_derangements', name: 'Derangements (no fixed points)', tier: 4, prereqs: ['p_inc_exc_3', 'p_permutations'],
      rule: 'The number of derangements of n items satisfies D_n = n! Σ_{k=0}^n (−1)ᵏ/k! (D₁=0, D₂=1, D₃=2, D₄=9, D₅=44).',
      hint: 'Probability no item returns to its own slot is D_n / n! ≈ 1/e.',
      gen: (a, b) => {
        const d = [1, 0, 1, 2, 9, 44, 265, 1854];
        const n = Math.min(7, a + 1);
        return [`${n} letters are placed randomly into ${n} addressed envelopes. Find the probability that NO letter goes into the right envelope.`, d[n] / fact(n), `D_${n} / ${n}! = ${d[n]} / ${fact(n)} = ${frac(d[n], fact(n))}.`];
      }
    },
    {
      slug: 'p_birthday_pair', name: 'Birthday collision probability', tier: 3, prereqs: ['p_at_least_one', 'p_permutations'],
      rule: 'With k items drawn uniformly with replacement from N slots, P(at least one collision) = 1 − P(N, k) / Nᵏ.',
      hint: 'Compute 1 − (N/N)·((N−1)/N)·((N−2)/N).',
      gen: (a, b) => [`3 hashes are assigned uniformly to ${b} buckets. Find the probability of at least one collision.`, 1 - (b * (b - 1) * (b - 2)) / (b ** 3), `1 − (${b}×${b - 1}×${b - 2})/${b}³ = ${fmt(1 - (b * (b - 1) * (b - 2)) / (b ** 3))}.`]
    },
    {
      slug: 'p_comb_prob', name: 'Combinatorial sampling probability', tier: 2, prereqs: ['p_general_ncr', 'p_basic'],
      rule: 'When drawing a hand of size n from a finite pool, divide favourable combinations by C(N, n).',
      hint: 'Use C(a, 2) / C(a + b, 2).',
      gen: (a, b) => [`A box has ${a} defective and ${b} good chips. Choose 2 at random. Find P(both defective).`, nCr(a, 2) / nCr(a + b, 2), `C(${a}, 2) / C(${a + b}, 2) = ${nCr(a, 2)} / ${nCr(a + b, 2)} = ${frac(nCr(a, 2), nCr(a + b, 2))}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 3: Conditional Probability & Bayes
  // --------------------------------------------------------------------------
  addBatch(2, 'Conditional Probability & Independence', [
    {
      slug: 'p_mult_rule', name: 'General multiplication rule', tier: 2, prereqs: ['p_conditional'],
      rule: 'For any two events, P(A ∩ B) = P(A) · P(B | A).',
      hint: 'Multiply the prior probability by the conditional probability.',
      gen: (a, b) => [`P(A) = ${a}/10 and P(B | A) = ${b}/20. Find P(A ∩ B).`, (a * b) / 200, `(${a}/10) × (${b}/20) = ${frac(a * b, 200)}.`]
    },
    {
      slug: 'p_total_prob', name: 'Law of total probability', tier: 3, prereqs: ['p_mult_rule'], visual: 'bayes',
      rule: 'If B₁, B₂ partition the sample space, P(A) = P(A | B₁)P(B₁) + P(A | B₂)P(B₂).',
      hint: 'Weight each conditional probability by its branch probability and sum.',
      gen: (a, b) => [`Factory 1 makes 40% of parts (${a}% faulty); Factory 2 makes 60% (${b}% faulty). Find overall P(faulty).`, 0.4 * (a / 100) + 0.6 * (b / 100), `0.40(${a / 100}) + 0.60(${b / 100}) = ${fmt(0.4 * a / 100 + 0.6 * b / 100)}.`]
    },
    {
      slug: 'p_bayes_unequal', name: 'Bayes’ theorem with unequal priors', tier: 3, prereqs: ['p_bayes', 'p_total_prob'], visual: 'bayes',
      rule: 'P(B₁ | A) = P(A | B₁)P(B₁) / [P(A | B₁)P(B₁) + P(A | B₂)P(B₂)].',
      hint: 'Divide the Factory 1 faulty contribution by the total faulty probability.',
      gen: (a, b) => {
        const num = 0.25 * a, den = 0.25 * a + 0.75 * b;
        return [`Machine 1 makes 25% of bolts (${a}% defective); Machine 2 makes 75% (${b}% defective). Given a defective bolt, find P(Machine 1).`, num / den, `(0.25×${a}) / (0.25×${a} + 0.75×${b}) = ${a} / ${a + 3 * b} = ${frac(a, a + 3 * b)}.`];
      }
    },
    {
      slug: 'p_diagnostic_ppv', name: 'Diagnostic testing (PPV)', tier: 3, prereqs: ['p_bayes_unequal'], visual: 'bayes',
      rule: 'Positive Predictive Value PPV = P(Disease | +) = (Sens · Prev) / [Sens · Prev + (1 − Spec)(1 − Prev)].',
      hint: 'Compute True Positives / (True Positives + False Positives).',
      gen: (a, b) => {
        const prev = a / 100, sens = 0.9, fpr = b / 100;
        const tp = sens * prev, fp = fpr * (1 - prev);
        return [`Disease prevalence is ${a}%, test sensitivity is 90%, and false-positive rate is ${b}%. Find P(Disease | positive test).`, tp / (tp + fp), `TP = 0.9×${prev} = ${fmt(tp)}, FP = ${fpr}×${fmt(1 - prev)} = ${fmt(fp)}. PPV = ${fmt(tp / (tp + fp))}.`];
      }
    },
    {
      slug: 'p_diagnostic_npv', name: 'Diagnostic testing (NPV)', tier: 3, prereqs: ['p_diagnostic_ppv'], visual: 'bayes',
      rule: 'Negative Predictive Value NPV = P(Healthy | −) = TN / (TN + FN).',
      hint: 'TN = Spec × (1 − Prev); FN = (1 − Sens) × Prev.',
      gen: (a, b) => {
        const prev = a / 100, sens = 0.9, spec = (100 - b) / 100;
        const tn = spec * (1 - prev), fn = (1 - sens) * prev;
        return [`Prevalence is ${a}%, sensitivity is 90%, specificity is ${100 - b}%. Find P(Healthy | negative test).`, tn / (tn + fn), `TN = ${fmt(tn)}, FN = ${fmt(fn)}. NPV = ${fmt(tn / (tn + fn))}.`]
      }
    },
    {
      slug: 'p_bayes_odds', name: 'Odds form of Bayes’ theorem', tier: 3, prereqs: ['p_bayes_unequal', 'p_odds_to_prob'], visual: 'bayes',
      rule: 'Posterior odds = Prior odds × Likelihood ratio, where LR = P(E | H) / P(E | Hᶜ).',
      hint: 'Multiply prior odds by the likelihood ratio.',
      gen: (a, b) => [`Prior odds for H are 1 : ${b}. Evidence has likelihood ratio ${a}. Find the posterior odds (as a number).`, a / b, `Posterior odds = (1/${b}) × ${a} = ${frac(a, b)}.`]
    },
    {
      slug: 'p_bayes_sequential', name: 'Sequential Bayesian updating', tier: 4, prereqs: ['p_bayes_odds'], visual: 'bayes',
      rule: 'With conditionally independent observations, multiply the prior odds by the product of the likelihood ratios.',
      hint: 'Two fair-vs-biased coin flips multiply the likelihood ratio twice.',
      gen: (a, b) => {
        const p1 = 0.5, p2 = b / 20;
        const post = (p2 * p2) / (p1 * p1 + p2 * p2);
        return [`A coin is equally likely to be fair (p=0.5) or biased (p=${b}/20). You flip 2 heads in a row. Find P(biased | HH).`, post, `(${p2}²) / (0.5² + ${p2}²) = ${fmt(post)}.`];
      }
    },
    {
      slug: 'p_indep_check', name: 'Testing independence of events', tier: 2, prereqs: ['p_independent', 'p_conditional'],
      rule: 'Events A and B are independent iff P(A ∩ B) = P(A)P(B). Then P(A ∪ B) = P(A) + P(B) − P(A)P(B).',
      hint: 'Use P(A ∪ B) = P(A) + P(B) − P(A)P(B).',
      gen: (a, b) => [`A and B are independent with P(A) = ${a}/10 and P(B) = ${b}/20. Find P(A ∪ B).`, a / 10 + b / 20 - (a * b) / 200, `${a}/10 + ${b}/20 − ${a * b}/200 = ${frac(20 * a + 10 * b - a * b, 200)}.`]
    },
    {
      slug: 'p_reliability_series', name: 'System reliability (series)', tier: 2, prereqs: ['p_independent'],
      rule: 'A series system works only if ALL independent components work: R = Π rᵢ.',
      hint: 'Multiply the component reliabilities.',
      gen: (a, b) => [`${a} independent components in series each work with probability ${b}/15. Find system reliability.`, (b / 15) ** a, `(${b}/15)^${a} ≈ ${fmt((b / 15) ** a)}.`]
    },
    {
      slug: 'p_reliability_parallel', name: 'System reliability (parallel)', tier: 2, prereqs: ['p_reliability_series', 'p_at_least_one'],
      rule: 'A parallel (redundant) system works if AT LEAST ONE component works: R = 1 − Π (1 − rᵢ).',
      hint: 'Compute 1 − (failure probability)^n.',
      gen: (a, b) => [`2 independent backup servers in parallel have failure probabilities ${a}/20 and ${b}/20. Find P(system stays up).`, 1 - (a * b) / 400, `1 − (${a}/20)(${b}/20) = ${frac(400 - a * b, 400)}.`]
    },
    {
      slug: 'p_monty_hall', name: 'Generalised Monty Hall problem', tier: 3, prereqs: ['p_bayes'],
      rule: 'With N doors (1 prize), host opens k empty doors. Switching to a remaining unopened door wins with probability (N − 1) / [N(N − k − 1)].',
      hint: 'When host opens N − 2 empty doors, switching wins with probability (N − 1)/N.',
      gen: (a, b) => [`In a ${b}-door Monty Hall game (1 car), you pick 1 door and the host opens ${b - 2} empty doors. Find P(win if you switch).`, (b - 1) / b, `Staying wins 1/${b}; switching inherits the remaining (${b - 1})/${b}.`]
    },
    {
      slug: 'p_polya_urn', name: 'Pólya’s urn symmetry', tier: 3, prereqs: ['p_total_prob'],
      rule: 'In Pólya’s urn (replace drawn ball plus c copies of same colour), the marginal probability of red on ANY draw n equals the initial proportion.',
      hint: 'By exchangeability / total probability, P(2nd red) = P(1st red).',
      gen: (a, b) => [`An urn has ${a} red and ${b} blue balls. Draw one, return it with 2 more of the same colour, then draw again. Find P(2nd draw is red).`, a / (a + b), `By Pólya’s urn invariance, P(R₂) = ${a}/(${a + b}) = ${frac(a, a + b)}.`]
    },
    {
      slug: 'p_three_step_chain', name: 'Chain rule of probability', tier: 2, prereqs: ['p_no_replace'],
      rule: 'P(A ∩ B ∩ C) = P(A) · P(B | A) · P(C | A ∩ B).',
      hint: 'Multiply three successive draw probabilities without replacement.',
      gen: (a, b) => [`A deck has ${a + 2} aces among ${b + 4} cards. Draw 3 without replacement. Find P(all 3 are aces).`, (a + 2) * (a + 1) * a / ((b + 4) * (b + 3) * (b + 2)), `(${a + 2}/${b + 4})×(${a + 1}/${b + 3})×(${a}/${b + 2}) = ${frac((a + 2) * (a + 1) * a, (b + 4) * (b + 3) * (b + 2))}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 4: Discrete Random Variables
  // --------------------------------------------------------------------------
  addBatch(2, 'Discrete Random Variables', [
    {
      slug: 'p_pmf_norm', name: 'PMF normalisation constant', tier: 2, prereqs: ['p_expected_val'],
      rule: 'A valid probability mass function satisfies p(x) ≥ 0 and Σ p(x) = 1.',
      hint: 'Sum the unnormalised weights and set c × sum = 1.',
      gen: (a, b) => [`A discrete RV has P(X = k) = c·k for k ∈ {1, 2, …, ${a}}. Find c.`, 2 / (a * (a + 1)), `1 + 2 + … + ${a} = ${a * (a + 1) / 2}, so c = ${frac(2, a * (a + 1))}.`]
    },
    {
      slug: 'p_disc_cdf', name: 'Discrete CDF to PMF', tier: 2, prereqs: ['p_pmf_norm'],
      rule: 'The CDF is F(x) = P(X ≤ x). For integers, P(X = k) = F(k) − F(k − 1).',
      hint: 'Subtract F(k − 1) from F(k).',
      gen: (a, b) => [`An integer RV has F(3) = ${a}/20 and F(4) = ${b}/20. Find P(X = 4).`, (b - a) / 20, `F(4) − F(3) = ${b}/20 − ${a}/20 = ${frac(b - a, 20)}.`]
    },
    {
      slug: 'p_ev_linear', name: 'Linearity of expectation (scaling)', tier: 2, prereqs: ['p_expected_val'],
      rule: 'For any constants c, d and random variable X, E[cX + d] = c·E[X] + d.',
      hint: 'Substitute E[X] directly into c·E[X] + d.',
      gen: (a, b) => [`If E[X] = ${b}, find E[${a}X − 5].`, a * b - 5, `${a}(${b}) − 5 = ${a * b - 5}.`]
    },
    {
      slug: 'p_ev_sum', name: 'Linearity of expectation (sums)', tier: 2, prereqs: ['p_ev_linear'],
      rule: 'E[X + Y] = E[X] + E[Y] ALWAYS holds — even when X and Y are dependent!',
      hint: 'Add the individual expectations directly.',
      gen: (a, b) => [`Even if X and Y are correlated, if E[X] = ${a} and E[Y] = ${b}, find E[2X + 3Y].`, 2 * a + 3 * b, `2(${a}) + 3(${b}) = ${2 * a + 3 * b}.`]
    },
    {
      slug: 'p_lotus', name: 'Law of the unconscious statistician', tier: 3, prereqs: ['p_expected_val'],
      rule: 'To find E[g(X)], compute Σ g(x)·P(X = x) without finding the distribution of g(X).',
      hint: 'Compute x²·P(X = x) for each outcome and sum.',
      gen: (a, b) => [`X takes values ${a} (prob 1/3) and ${b} (prob 2/3). Find E[X²].`, (a * a + 2 * b * b) / 3, `${a}²(1/3) + ${b}²(2/3) = (${a * a} + ${2 * b * b})/3 = ${frac(a * a + 2 * b * b, 3)}.`]
    },
    {
      slug: 'p_rv_variance', name: 'Variance of a random variable', tier: 3, prereqs: ['p_lotus'],
      rule: 'Var(X) = E[X²] − (E[X])².',
      hint: 'Subtract the square of the mean from E[X²].',
      gen: (a, b) => [`A random variable has E[X] = ${a} and E[X²] = ${a * a + b}. Find Var(X).`, b, `Var(X) = ${a * a + b} − ${a}² = ${b}.`]
    },
    {
      slug: 'p_var_linear', name: 'Variance of linear transformations', tier: 3, prereqs: ['p_rv_variance'],
      rule: 'Shifting by a constant does not change variance; scaling multiplies variance by the square: Var(cX + d) = c² Var(X).',
      hint: 'Square the coefficient multiplying X and ignore the additive constant.',
      gen: (a, b) => [`If Var(X) = ${b}, find Var(${a}X + 100).`, a * a * b, `${a}² × ${b} = ${a * a * b}.`]
    },
    {
      slug: 'p_bernoulli', name: 'Bernoulli distribution', tier: 2, prereqs: ['p_rv_variance'],
      rule: 'For X ~ Bernoulli(p), E[X] = p and Var(X) = p(1 − p).',
      hint: 'Multiply p by (1 − p).',
      gen: (a, b) => [`X ~ Bernoulli(${a}/${b}). Find Var(X).`, (a / b) * (1 - a / b), `(${a}/${b})(1 − ${a}/${b}) = ${frac(a * (b - a), b * b)}.`]
    },
    {
      slug: 'p_binom_ev_var', name: 'Binomial mean and variance', tier: 3, prereqs: ['p_binomial', 'p_bernoulli'], visual: 'binomial',
      rule: 'For X ~ Binomial(n, p), E[X] = np and Var(X) = np(1 − p).',
      hint: 'Use Var(X) = n·p·(1 − p).',
      gen: (a, b) => [`X ~ Binomial(${b * 5}, ${a}/10). Find Var(X).`, 5 * b * (a / 10) * (1 - a / 10), `${5 * b} × ${a / 10} × ${fmt(1 - a / 10)} = ${fmt(5 * b * (a / 10) * (1 - a / 10))}.`]
    },
    {
      slug: 'p_binom_general', name: 'Binomial exact probabilities', tier: 3, prereqs: ['p_binomial'], visual: 'binomial',
      rule: 'P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ.',
      hint: 'Compute C(n, 2) × p² × (1 − p)ⁿ⁻².',
      gen: (a, b) => {
        const n = Math.min(8, a + 2), p = 1 / 3;
        return [`X ~ Binomial(${n}, 1/3). Find P(X = 2).`, binomPMF(2, n, p), `C(${n}, 2)(1/3)²(2/3)^${n - 2} = ${fmt(binomPMF(2, n, p))}.`];
      }
    },
    {
      slug: 'p_binom_mode', name: 'Mode of a binomial distribution', tier: 3, prereqs: ['p_binom_ev_var'], visual: 'binomial',
      rule: 'The most likely value (mode) of Binomial(n, p) is ⌊(n + 1)p⌋.',
      hint: 'Compute floor((n + 1) · p).',
      gen: (a, b) => {
        const n = b * 4, p = a / 10;
        return [`Find the mode (most likely outcome) of Binomial(${n}, ${a}/10).`, Math.floor((n + 1) * p), `⌊(${n} + 1) × ${p}⌋ = ⌊${fmt((n + 1) * p)}⌋ = ${Math.floor((n + 1) * p)}.`];
      }
    },
    {
      slug: 'p_geom_pmf', name: 'Geometric distribution PMF', tier: 3, prereqs: ['p_independent'],
      rule: 'If X is the number of independent trials until the first success (prob p), P(X = k) = (1 − p)ᵏ⁻¹ p.',
      hint: 'You need (k − 1) failures followed by 1 success.',
      gen: (a, b) => [`A shooter hits with probability ${a}/10. Find the probability the first hit is on shot 3.`, ((10 - a) / 10) ** 2 * (a / 10), `(${(10 - a) / 10})² × (${a / 10}) = ${fmt(geomPMF(3, a / 10))}.`]
    },
    {
      slug: 'p_geom_ev_var', name: 'Geometric mean & variance', tier: 3, prereqs: ['p_geom_pmf', 'p_rv_variance'],
      rule: 'For X ~ Geometric(p) on {1, 2, …}, E[X] = 1/p and Var(X) = (1 − p)/p².',
      hint: 'Expected wait time is 1 / p.',
      gen: (a, b) => [`Each trial succeeds independently with probability ${a}/${b}. Find the expected number of trials until the first success.`, b / a, `E[X] = 1 / (${a}/${b}) = ${frac(b, a)}.`]
    },
    {
      slug: 'p_geom_memoryless', name: 'Geometric memorylessness', tier: 3, prereqs: ['p_geom_pmf'],
      rule: 'P(X > m + n | X > m) = P(X > n) = (1 − p)ⁿ. Past failures do not change future waiting time.',
      hint: 'Past failures reset; find P(X > n) = (1 − p)ⁿ.',
      gen: (a, b) => [`A process with success probability 1/${b} has already failed ${a} times. Find the probability it fails at least 2 MORE times.`, ((b - 1) / b) ** 2, `By memorylessness, P(more than 2 failures) = (${b - 1}/${b})² = ${frac((b - 1) ** 2, b * b)}.`]
    },
    {
      slug: 'p_negbinom', name: 'Negative binomial distribution', tier: 4, prereqs: ['p_geom_ev_var'],
      rule: 'For X = trials until r-th success, P(X = k) = C(k − 1, r − 1) pʳ (1 − p)ᵏ⁻ʳ, E[X] = r/p, Var(X) = r(1 − p)/p².',
      hint: 'Sum of r independent Geometric(p) waiting times: E[X] = r / p.',
      gen: (a, b) => [`Trials succeed with probability ${a}/${b}. Find the expected number of trials to obtain 3 successes.`, 3 * b / a, `E[X] = r/p = 3 ÷ (${a}/${b}) = ${frac(3 * b, a)}.`]
    },
    {
      slug: 'p_hypergeom_ev', name: 'Hypergeometric distribution', tier: 3, prereqs: ['p_comb_prob', 'p_ev_sum'],
      rule: 'Drawing n items without replacement from N items (K successes): E[X] = n(K/N) and P(X = k) = C(K, k)C(N−K, n−k)/C(N, n).',
      hint: 'Expected count is still n × (K / N) by linearity of expectation.',
      gen: (a, b) => [`Draw ${a} cards without replacement from a pool of ${b + 5} cards containing ${a + 1} winners. Find E[winners drawn].`, a * (a + 1) / (b + 5), `E[X] = nK/N = ${a} × ${a + 1} / ${b + 5} = ${frac(a * (a + 1), b + 5)}.`]
    },
    {
      slug: 'p_poisson_pmf', name: 'Poisson exact probabilities', tier: 3, prereqs: ['p_poisson'], visual: 'poisson',
      rule: 'For X ~ Poisson(λ), P(X = k) = e^(−λ) λᵏ / k!.',
      hint: 'Evaluate e^(−λ) · λ² / 2 for k = 2.',
      gen: (a, b) => [`X ~ Poisson(${a}). Find P(X = 2).`, poisPMF(2, a), `e^(−${a}) · ${a}² / 2! = ${fmt(poisPMF(2, a))}.`]
    },
    {
      slug: 'p_poisson_ev_var', name: 'Poisson mean & second moment', tier: 3, prereqs: ['p_poisson_pmf', 'p_rv_variance'], visual: 'poisson',
      rule: 'For X ~ Poisson(λ), E[X] = λ and Var(X) = λ, so E[X²] = λ + λ².',
      hint: 'Use E[X²] = Var(X) + (E[X])² = λ + λ².',
      gen: (a, b) => [`If X ~ Poisson(${b}), find E[X²].`, b + b * b, `E[X²] = Var(X) + E[X]² = ${b} + ${b}² = ${b + b * b}.`]
    },
    {
      slug: 'p_poisson_sum', name: 'Sum of independent Poissons', tier: 3, prereqs: ['p_poisson_ev_var'], visual: 'poisson',
      rule: 'If X ~ Poisson(λ₁) and Y ~ Poisson(λ₂) are independent, then X + Y ~ Poisson(λ₁ + λ₂).',
      hint: 'Add the rates λ = λ₁ + λ₂, then compute P(X + Y = 0) = e^(−λ).',
      gen: (a, b) => [`Independent counts X ~ Pois(${a}/4) and Y ~ Pois(${b}/4). Find P(X + Y = 0).`, Math.exp(-(a + b) / 4), `X + Y ~ Pois(${(a + b) / 4}), so P(0) = exp(−${frac(a + b, 4)}) ≈ ${fmt(Math.exp(-(a + b) / 4))}.`]
    },
    {
      slug: 'p_disc_unif', name: 'Discrete uniform distribution', tier: 2, prereqs: ['p_rv_variance'],
      rule: 'For X uniform on {1, 2, …, n}, E[X] = (n + 1)/2 and Var(X) = (n² − 1)/12.',
      hint: 'Use Var(X) = (n² − 1) / 12.',
      gen: (a, b) => [`Find the variance of a fair ${b}-sided die labelled 1 to ${b}.`, (b * b - 1) / 12, `Var = (${b}² − 1) / 12 = ${frac(b * b - 1, 12)}.`]
    },
    {
      slug: 'p_indicators', name: 'Indicator random variables', tier: 4, prereqs: ['p_ev_sum', 'p_bernoulli'],
      rule: 'Write a complex count as X = I₁ + … + Iₙ where each indicator Iⱼ is 1 if event j occurs. Then E[X] = Σ P(event j).',
      hint: 'Each pair of adjacent flips has probability p² of being HH; multiply by (n − 1) pairs.',
      gen: (a, b) => [`A coin with P(H) = ${a}/10 is tossed ${b} times. Find the expected number of adjacent HH pairs.`, (b - 1) * (a / 10) ** 2, `There are ${b - 1} adjacent pairs, each HH with prob (${a / 10})². E = ${(b - 1)} × ${fmt((a / 10) ** 2)} = ${fmt((b - 1) * (a / 10) ** 2)}.`]
    },
    {
      slug: 'p_coupon_collector', name: 'Coupon collector problem', tier: 4, prereqs: ['p_geom_ev_var', 'p_ev_sum'],
      rule: 'Expected draws to collect all n distinct equally likely coupons is n · H_n = n(1 + 1/2 + … + 1/n).',
      hint: 'Sum n/n + n/(n−1) + … + n/1.',
      gen: (a, b) => {
        const n = Math.min(6, a + 1);
        let h = 0; for (let i = 1; i <= n; i++) h += 1 / i;
        return [`Each cereal box has one of ${n} equally likely toys. Find the expected number of boxes to collect all ${n} toys.`, n * h, `${n} × H_${n} = ${fmt(n * h)}.`];
      }
    },
    {
      slug: 'p_hat_check', name: 'Fixed points & hat-check problem', tier: 3, prereqs: ['p_indicators'],
      rule: 'If n hats are randomly returned to n guests, each guest gets their own with prob 1/n, so E[matches] = n(1/n) = 1. For k hats assigned to k of n slots, E = k/n.',
      hint: 'Multiply the probability a specific item matches by the number of items.',
      gen: (a, b) => [`A deck of ${b} numbered cards is shuffled and dealt. You win ${a} points for each card in its own numbered position. Find your expected score.`, a, `Expected matches = 1 (regardless of ${b}), so E[score] = ${a} × 1 = ${a}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 5: Continuous Random Variables
  // --------------------------------------------------------------------------
  addBatch(2, 'Continuous Random Variables', [
    {
      slug: 'p_pdf_norm', name: 'PDF normalisation constant', tier: 3, prereqs: ['f3_def_integrals', 'p_pmf_norm'],
      rule: 'A continuous PDF f(x) ≥ 0 must integrate to 1 over its support: ∫ f(x) dx = 1.',
      hint: 'Integrate c·x from 0 to b and set equal to 1.',
      gen: (a, b) => [`A PDF is f(x) = c·x on [0, ${b}] and 0 elsewhere. Find c.`, 2 / (b * b), `∫₀^${b} cx dx = c·${b}²/2 = 1 ⇒ c = ${frac(2, b * b)}.`]
    },
    {
      slug: 'p_pdf_prob', name: 'Integrating a PDF for probabilities', tier: 3, prereqs: ['p_pdf_norm'], visual: 'integral',
      rule: 'For a continuous RV, P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx = F(b) − F(a).',
      hint: 'Integrate 2x/b² from 0 to a to get (a/b)².',
      gen: (a, b) => [`X has PDF f(x) = 2x/${b * b} on [0, ${b}]. Find P(X ≤ ${a}).`, (a * a) / (b * b), `F(${a}) = ∫₀^${a} (2x/${b * b}) dx = (${a}/${b})² = ${frac(a * a, b * b)}.`]
    },
    {
      slug: 'p_cont_ev', name: 'Continuous expected value', tier: 3, prereqs: ['p_pdf_prob'],
      rule: 'For a continuous RV, E[X] = ∫ x · f(x) dx.',
      hint: 'Integrate x · f(x) over the support.',
      gen: (a, b) => [`X has PDF f(x) = (${a} + 1)x^${a} on [0, 1]. Find E[X].`, (a + 1) / (a + 2), `∫₀¹ (${a + 1})x^${a + 1} dx = ${frac(a + 1, a + 2)}.`]
    },
    {
      slug: 'p_cont_median', name: 'Quantiles & median of a continuous RV', tier: 3, prereqs: ['p_pdf_prob'],
      rule: 'The p-th quantile q satisfies F(q) = p. The median solves F(m) = 0.5.',
      hint: 'Set F(m) = 1/2 and solve for m.',
      gen: (a, b) => [`X has CDF F(x) = x²/${b * b} on [0, ${b}]. Find the median of X.`, b / Math.SQRT2, `m²/${b * b} = 1/2 ⇒ m = ${b}/√2 ≈ ${fmt(b / Math.SQRT2)}.`]
    },
    {
      slug: 'p_unif_cont', name: 'Continuous uniform distribution', tier: 2, prereqs: ['p_geom_prob_1d', 'p_rv_variance'],
      rule: 'For X ~ Uniform(a, b), E[X] = (a + b)/2 and Var(X) = (b − a)² / 12.',
      hint: 'Use Var(X) = (b − a)² / 12.',
      gen: (a, b) => [`X ~ Uniform(${a}, ${b}). Find Var(X).`, ((b - a) ** 2) / 12, `(${b} − ${a})² / 12 = ${frac((b - a) ** 2, 12)}.`]
    },
    {
      slug: 'p_exp_cdf', name: 'Exponential survival & CDF', tier: 3, prereqs: ['f3_improper_int', 'p_poisson'], visual: 'exponential',
      rule: 'For X ~ Exponential(λ), f(x) = λe^(−λx), F(x) = 1 − e^(−λx), and P(X > x) = e^(−λx).',
      hint: 'Compute P(X > t) = exp(−λt).',
      gen: (a, b) => [`Component lifetime is Exponential with rate λ = 1/${b} per hour. Find P(lifetime > ${a} hours).`, Math.exp(-a / b), `e^(−${a}/${b}) ≈ ${fmt(Math.exp(-a / b))}.`]
    },
    {
      slug: 'p_exp_ev_var', name: 'Exponential mean, variance & median', tier: 3, prereqs: ['p_exp_cdf'], visual: 'exponential',
      rule: 'For X ~ Exponential(λ), E[X] = 1/λ, Var(X) = 1/λ², and median = (ln 2)/λ.',
      hint: 'Median = mean × ln 2.',
      gen: (a, b) => [`An exponential waiting time has mean ${b} minutes. Find its median waiting time.`, b * Math.LN2, `Median = ${b} ln 2 ≈ ${fmt(b * Math.LN2)} min.`]
    },
    {
      slug: 'p_exp_min', name: 'Minimum of independent exponentials', tier: 4, prereqs: ['p_exp_cdf', 'p_independent'], visual: 'exponential',
      rule: 'If X₁ ~ Exp(λ₁) and X₂ ~ Exp(λ₂) are independent, then min(X₁, X₂) ~ Exp(λ₁ + λ₂), and P(X₁ < X₂) = λ₁/(λ₁ + λ₂).',
      hint: 'The faster rate wins with probability λ₁ / (λ₁ + λ₂).',
      gen: (a, b) => [`Two independent bulbs fail at exponential rates ${a}/yr and ${b}/yr. Find the expected time until the FIRST bulb fails.`, 1 / (a + b), `min(X₁, X₂) ~ Exp(${a + b}), so E[min] = 1/${a + b} ≈ ${fmt(1 / (a + b))} yr.`]
    },
    {
      slug: 'p_exp_race', name: 'Competing exponential clocks', tier: 4, prereqs: ['p_exp_min'], visual: 'exponential',
      rule: 'For independent X ~ Exp(λ₁) and Y ~ Exp(λ₂), P(X < Y) = λ₁ / (λ₁ + λ₂).',
      hint: 'Divide λ₁ by (λ₁ + λ₂).',
      gen: (a, b) => [`Server A finishes in Exp(rate ${a}) and Server B in Exp(rate ${b}), independently. Find P(A finishes before B).`, a / (a + b), `${a} / (${a} + ${b}) = ${frac(a, a + b)}.`]
    },
    {
      slug: 'p_gamma_dist', name: 'Gamma & Erlang distributions', tier: 4, prereqs: ['p_exp_ev_var'], visual: 'exponential',
      rule: 'The sum of k independent Exp(λ) variables is Gamma(shape=k, rate=λ), with E[X] = k/λ and Var(X) = k/λ².',
      hint: 'Add the means (or variances) of k independent Exp(λ) waiting times.',
      gen: (a, b) => [`Events arrive at Poisson rate ${b} per hour. Find the variance of the waiting time until the ${a}-th event.`, a / (b * b), `Gamma(${a}, rate ${b}) has Var = ${a}/${b}² = ${frac(a, b * b)}.`]
    },
    {
      slug: 'p_beta_dist', name: 'Beta distribution mean & variance', tier: 4, prereqs: ['p_cont_ev'], visual: 'beta',
      rule: 'For X ~ Beta(α, β) on (0, 1), E[X] = α / (α + β) and Var(X) = αβ / [(α + β)²(α + β + 1)].',
      hint: 'Mean is α / (α + β).',
      gen: (a, b) => [`X ~ Beta(${a}, ${b}). Find E[X].`, a / (a + b), `${a} / (${a} + ${b}) = ${frac(a, a + b)}.`]
    },
    {
      slug: 'p_beta_var', name: 'Beta distribution variance & mode', tier: 4, prereqs: ['p_beta_dist'], visual: 'beta',
      rule: 'For X ~ Beta(α, β) with α, β > 1, mode = (α − 1)/(α + β − 2) and Var(X) = αβ / [(α+β)²(α+β+1)].',
      hint: 'Compute (α − 1) / (α + β − 2).',
      gen: (a, b) => [`Find the mode of X ~ Beta(${a}, ${b}).`, (a - 1) / (a + b - 2), `(${a} − 1) / (${a} + ${b} − 2) = ${frac(a - 1, a + b - 2)}.`]
    },
    {
      slug: 'p_std_normal_prob', name: 'Standard normal probabilities', tier: 3, prereqs: ['s_normal'], visual: 'normal',
      rule: 'For Z ~ N(0, 1), P(Z ≤ z) = Φ(z), P(Z > z) = 1 − Φ(z), and P(−z ≤ Z ≤ z) = 2Φ(z) − 1.',
      hint: 'Use symmetry around 0: P(a ≤ Z ≤ b) = Φ(b) − Φ(a).',
      gen: (a, b) => {
        const z = a / 4;
        return [`For Z ~ N(0, 1), find P(|Z| ≤ ${fmt(z)}).`, 2 * normCDF(z) - 1, `2Φ(${fmt(z)}) − 1 = ${fmt(2 * normCDF(z) - 1)}.`];
      }
    },
    {
      slug: 'p_normal_quantile', name: 'Normal quantiles & percentiles', tier: 3, prereqs: ['p_std_normal_prob'], visual: 'normal',
      rule: 'For X ~ N(μ, σ²), the p-th quantile is μ + σ · Φ⁻¹(p). Note Φ⁻¹(0.95) ≈ 1.645, Φ⁻¹(0.975) ≈ 1.96.',
      hint: 'Compute μ + 1.6449 × σ for the 95th percentile.',
      gen: (a, b) => [`X ~ N(${b * 10}, ${a}²). Find the 95th percentile of X.`, b * 10 + normInv(0.95) * a, `${b * 10} + 1.6449 × ${a} ≈ ${fmt(b * 10 + normInv(0.95) * a)}.`]
    },
    {
      slug: 'p_lognormal', name: 'Lognormal distribution', tier: 4, prereqs: ['p_normal_quantile', 'f2_nat_log'],
      rule: 'If ln X ~ N(μ, σ²), then X is Lognormal with median e^μ and mean e^(μ + σ²/2).',
      hint: 'Compute exp(μ + σ²/2).',
      gen: (a, b) => [`If ln(X) ~ N(0, ${a}/5), find E[X] (note variance σ² = ${a}/5).`, Math.exp(a / 10), `E[X] = exp(0 + (${a}/5)/2) = exp(${a / 10}) ≈ ${fmt(Math.exp(a / 10))}.`]
    },
    {
      slug: 'p_pareto', name: 'Pareto heavy-tailed distribution', tier: 4, prereqs: ['p_cont_ev'],
      rule: 'For X ~ Pareto(xₘ, α) with survival P(X > x) = (xₘ/x)^α (x ≥ xₘ), E[X] = α xₘ / (α − 1) for α > 1.',
      hint: 'Use E[X] = α·xₘ / (α − 1).',
      gen: (a, b) => [`X ~ Pareto with minimum xₘ = ${b} and shape α = ${a}. Find E[X].`, (a * b) / (a - 1), `${a} × ${b} / (${a} − 1) = ${frac(a * b, a - 1)}.`]
    },
    {
      slug: 'p_rv_transform', name: 'Transformations of continuous RVs', tier: 4, prereqs: ['p_unif_cont', 'f3_chain_rule'],
      rule: 'For strictly increasing g, F_Y(y) = F_X(g⁻¹(y)) and f_Y(y) = f_X(g⁻¹(y)) · |d/dy g⁻¹(y)|.',
      hint: 'If U ~ Uniform(0, 1) and Y = U², then P(Y ≤ y) = P(U ≤ √y) = √y.',
      gen: (a, b) => [`Let U ~ Uniform(0, 1) and Y = U². Find P(Y ≤ ${a}/${b}).`, Math.sqrt(a / b), `P(U² ≤ ${a}/${b}) = P(U ≤ √(${a}/${b})) ≈ ${fmt(Math.sqrt(a / b))}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 6: Joint, Marginal & Conditional Distributions
  // --------------------------------------------------------------------------
  addBatch(2, 'Joint & Conditional Distributions', [
    {
      slug: 'p_joint_marg', name: 'Joint & marginal probabilities', tier: 3, prereqs: ['p_total_prob'],
      rule: 'Sum joint probabilities across all values of the other variable to obtain a marginal probability: P(X = x) = Σ_y P(X = x, Y = y).',
      hint: 'Sum the row corresponding to X = 1.',
      gen: (a, b) => [`A joint table has P(1,0) = ${a}/30, P(1,1) = ${b}/30. Find the marginal P(X = 1).`, (a + b) / 30, `P(X = 1) = ${a}/30 + ${b}/30 = ${frac(a + b, 30)}.`]
    },
    {
      slug: 'p_cov_def', name: 'Covariance of two random variables', tier: 3, prereqs: ['p_rv_variance', 'p_joint_marg'],
      rule: 'Cov(X, Y) = E[XY] − E[X]E[Y]. If X and Y are independent, Cov(X, Y) = 0.',
      hint: 'Compute E[XY] − E[X]·E[Y].',
      gen: (a, b) => [`Given E[X] = ${a}, E[Y] = ${b}, and E[XY] = ${a * b + 4}, find Cov(X, Y).`, 4, `Cov(X, Y) = ${a * b + 4} − ${a}×${b} = 4.`]
    },
    {
      slug: 'p_cov_bilinear', name: 'Bilinearity of covariance', tier: 3, prereqs: ['p_cov_def'],
      rule: 'Cov(aX + b, cY + d) = ac · Cov(X, Y), and Cov(X, X) = Var(X).',
      hint: 'Expand Cov(X, aX + bY) = a·Var(X) + b·Cov(X, Y).',
      gen: (a, b) => [`Var(X) = ${b} and Cov(X, Y) = ${a}. Find Cov(X, 2X + 3Y).`, 2 * b + 3 * a, `2·Var(X) + 3·Cov(X, Y) = 2(${b}) + 3(${a}) = ${2 * b + 3 * a}.`]
    },
    {
      slug: 'p_var_sum_indep', name: 'Variance of sum & difference (independent)', tier: 3, prereqs: ['p_var_linear', 'p_cov_def'],
      rule: 'For independent X, Y: Var(X + Y) = Var(X) + Var(Y) AND Var(X − Y) = Var(X) + Var(Y)!',
      hint: 'Variances ADD even when subtracting independent random variables.',
      gen: (a, b) => [`X and Y are independent with Var(X) = ${a} and Var(Y) = ${b}. Find Var(2X − Y).`, 4 * a + b, `2²Var(X) + (−1)²Var(Y) = 4(${a}) + ${b} = ${4 * a + b}.`]
    },
    {
      slug: 'p_var_sum_corr', name: 'Variance of correlated sums', tier: 3, prereqs: ['p_var_sum_indep', 'p_cov_bilinear'],
      rule: 'Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y), and Var(X − Y) = Var(X) + Var(Y) − 2Cov(X, Y).',
      hint: 'Include the +2Cov(X, Y) or −2Cov(X, Y) cross term.',
      gen: (a, b) => [`Var(X) = ${b}, Var(Y) = ${b}, and Cov(X, Y) = ${a}. Find Var(X + Y).`, 2 * b + 2 * a, `${b} + ${b} + 2(${a}) = ${2 * b + 2 * a}.`]
    },
    {
      slug: 'p_portfolio_var', name: 'Two-asset portfolio variance', tier: 4, prereqs: ['p_var_sum_corr'],
      rule: 'For weights w and 1 − w, Var(wX + (1−w)Y) = w²σ_X² + (1−w)²σ_Y² + 2w(1−w)Cov(X, Y).',
      hint: 'Substitute w = 0.5 into the weighted variance formula.',
      gen: (a, b) => [`Two uncorrelated assets have variances ${4 * a} and ${4 * b}. Find the variance of a 50/50 portfolio.`, a + b, `0.5²(${4 * a}) + 0.5²(${4 * b}) = ${a} + ${b} = ${a + b}.`]
    },
    {
      slug: 'p_normal_sum', name: 'Linear combinations of normals', tier: 3, prereqs: ['p_var_sum_indep', 'p_std_normal_prob'], visual: 'normal',
      rule: 'If X ~ N(μ₁, σ₁²) and Y ~ N(μ₂, σ₂²) are independent, X − Y ~ N(μ₁ − μ₂, σ₁² + σ₂²).',
      hint: 'Standardise X − Y using mean μ₁ − μ₂ and SD √(σ₁² + σ₂²).',
      gen: (a, b) => {
        const z = (b - a) / 5;
        return [`Independent X ~ N(${b}, 9) and Y ~ N(${a}, 16). Find P(X > Y).`, normCDF(z), `X − Y ~ N(${b - a}, 25), SD = 5. P(X − Y > 0) = Φ(${fmt(z)}) ≈ ${fmt(normCDF(z))}.`];
      }
    },
    {
      slug: 'p_biv_normal', name: 'Bivariate normal conditional mean', tier: 4, prereqs: ['s_corr', 'p_normal_sum'], visual: 'regression',
      rule: 'For bivariate normal (X, Y), E[Y | X = x] = μ_Y + ρ(σ_Y / σ_X)(x − μ_X).',
      hint: 'Use the regression line formula with ρ, σ_X, σ_Y.',
      gen: (a, b) => [`(X, Y) is bivariate normal with means 0, σ_X = 2, σ_Y = ${b}, ρ = 0.5. Find E[Y | X = ${a}].`, 0.5 * (b / 2) * a, `0 + 0.5 × (${b}/2) × ${a} = ${frac(a * b, 4)}.`]
    },
    {
      slug: 'p_biv_normal_var', name: 'Bivariate normal conditional variance', tier: 4, prereqs: ['p_biv_normal'],
      rule: 'For bivariate normal (X, Y), Var(Y | X = x) = σ_Y²(1 − ρ²), independent of x.',
      hint: 'Multiply σ_Y² by (1 − ρ²).',
      gen: (a, b) => [`In a bivariate normal with σ_Y = ${b} and ρ = ${a}/10, find Var(Y | X = 5).`, b * b * (1 - (a / 10) ** 2), `${b}²(1 − (${a / 10})²) = ${fmt(b * b * (1 - (a / 10) ** 2))}.`]
    },
    {
      slug: 'p_order_stat_max', name: 'Order statistics (maximum of uniforms)', tier: 4, prereqs: ['p_unif_cont', 'p_independent'],
      rule: 'For n i.i.d. Uniform(0, 1) draws, M = max(U₁, …, Uₙ) has CDF F_M(x) = xⁿ and E[M] = n/(n + 1).',
      hint: 'Expected maximum of n Uniform(0, c) variables is c · n/(n + 1).',
      gen: (a, b) => [`Take ${a} independent Uniform(0, ${b}) draws. Find E[max].`, b * a / (a + 1), `${b} × ${a}/(${a} + 1) = ${frac(a * b, a + 1)}.`]
    },
    {
      slug: 'p_order_stat_min', name: 'Order statistics (minimum of uniforms)', tier: 4, prereqs: ['p_order_stat_max'],
      rule: 'For n i.i.d. Uniform(0, c) draws, the k-th smallest order statistic has mean c · k / (n + 1). So E[min] = c / (n + 1).',
      hint: 'Divide the upper bound c by (n + 1).',
      gen: (a, b) => [`Take ${a} independent Uniform(0, ${b}) draws. Find E[min].`, b / (a + 1), `${b} / (${a} + 1) = ${frac(b, a + 1)}.`]
    },
    {
      slug: 'p_adam_law', name: 'Law of iterated expectations (Adam’s law)', tier: 4, prereqs: ['p_total_prob', 'p_ev_linear'],
      rule: 'E[Y] = E[E[Y | X]]. Average the conditional expectation over the distribution of X.',
      hint: 'Compute E[Y | X] as a function of X, then take E[·] of that.',
      gen: (a, b) => [`N ~ Poisson(${a}), and given N, X ~ Binomial(N, 1/${b}). Find E[X].`, a / b, `E[X | N] = N/${b}, so E[X] = E[N]/${b} = ${frac(a, b)}.`]
    },
    {
      slug: 'p_eve_law', name: 'Law of total variance (Eve’s law)', tier: 5, prereqs: ['p_adam_law', 'p_rv_variance'],
      rule: 'Var(Y) = E[Var(Y | X)] + Var(E[Y | X]). Total variance splits into within-group and between-group variance.',
      hint: 'Add the mean of conditional variance and the variance of conditional mean.',
      gen: (a, b) => [`Given X, E[Y | X] = 2X and Var(Y | X) = ${a}. If Var(X) = ${b}, find Var(Y).`, a + 4 * b, `E[Var(Y|X)] = ${a}; Var(E[Y|X]) = Var(2X) = 4(${b}). Total = ${a + 4 * b}.`]
    },
    {
      slug: 'p_wald_identity', name: 'Random sums (Wald’s identity)', tier: 4, prereqs: ['p_adam_law'],
      rule: 'If S = X₁ + … + X_N where N is independent of the i.i.d. Xᵢ, then E[S] = E[N] · E[X₁].',
      hint: 'Multiply expected number of terms by expected value per term.',
      gen: (a, b) => [`A store gets N ~ Poisson(${a}) customers per hour, each spending mean £${b}. Find expected hourly revenue.`, a * b, `E[S] = E[N]·E[X] = ${a} × ${b} = ${a * b}.`]
    },
    {
      slug: 'p_compound_pois', name: 'Compound Poisson variance', tier: 5, prereqs: ['p_wald_identity', 'p_eve_law'],
      rule: 'For S = Σ_{i=1}^N Xᵢ with N ~ Poisson(λ) independent of i.i.d. Xᵢ, Var(S) = λ · E[X²] = λ(Var(X) + E[X]²).',
      hint: 'Compute λ × (Var(X) + E[X]²).',
      gen: (a, b) => [`Claims arrive as Poisson(${a}), each with mean ${b} and variance ${b}. Find Var(total claims).`, a * (b + b * b), `λ·E[X²] = ${a}(${b} + ${b}²) = ${a * (b + b * b)}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 7: MGFs, Inequalities & Limit Theorems
  // --------------------------------------------------------------------------
  addBatch(2, 'Limit Theorems & Inequalities', [
    {
      slug: 'p_mgf_deriv', name: 'Moment generating functions', tier: 4, prereqs: ['f2_deriv_exp_log', 'p_rv_variance'],
      rule: 'M_X(t) = E[e^(tX)]. The k-th raw moment is the k-th derivative at 0: E[X] = M′(0), E[X²] = M″(0).',
      hint: 'For M(t) = exp(at + ½bt²), X ~ N(a, b) so E[X] = a and Var(X) = b.',
      gen: (a, b) => [`A random variable has MGF M(t) = exp(${a}t + ${b}t²). Find Var(X).`, 2 * b, `Matches Normal MGF exp(μt + ½σ²t²), so ½σ² = ${b} ⇒ Var(X) = ${2 * b}.`]
    },
    {
      slug: 'p_mgf_sum', name: 'MGF of sums of independent RVs', tier: 4, prereqs: ['p_mgf_deriv'],
      rule: 'For independent X, Y: M_{X+Y}(t) = M_X(t) · M_Y(t). For Binomial(n, p), M(t) = (1 − p + peᵗ)ⁿ.',
      hint: 'Identify n and p from (1 − p + peᵗ)ⁿ and compute E[X] = np.',
      gen: (a, b) => [`X has MGF M(t) = (0.7 + 0.3eᵗ)^${b * 2}. Find E[X].`, 0.3 * 2 * b, `X ~ Binomial(${2 * b}, 0.3), so E[X] = ${2 * b} × 0.3 = ${fmt(0.6 * b)}.`]
    },
    {
      slug: 'p_markov_ineq', name: 'Markov’s inequality', tier: 3, prereqs: ['p_expected_val'],
      rule: 'For any non-negative RV X ≥ 0 and k > 0, P(X ≥ k) ≤ E[X] / k.',
      hint: 'Divide E[X] by the threshold k.',
      gen: (a, b) => [`A non-negative waiting time has mean ${a} minutes. Use Markov’s inequality to bound P(X ≥ ${b}).`, a / b, `P(X ≥ ${b}) ≤ ${a}/${b} = ${frac(a, b)}.`]
    },
    {
      slug: 'p_chebyshev', name: 'Chebyshev’s inequality', tier: 3, prereqs: ['p_markov_ineq', 'p_rv_variance'],
      rule: 'For any RV with finite mean μ and variance σ², P(|X − μ| ≥ kσ) ≤ 1/k², or P(|X − μ| ≥ c) ≤ σ²/c².',
      hint: 'Divide Var(X) by c².',
      gen: (a, b) => [`X has mean 50 and variance ${a * a}. Use Chebyshev’s inequality to upper-bound P(|X − 50| ≥ ${b}).`, (a * a) / (b * b), `σ² / c² = ${a * a} / ${b * b} = ${frac(a * a, b * b)}.`]
    },
    {
      slug: 'p_chebyshev_lower', name: 'Chebyshev lower bound (within k SDs)', tier: 3, prereqs: ['p_chebyshev'],
      rule: 'At least 1 − 1/k² of any distribution lies within k standard deviations of the mean.',
      hint: 'Compute 1 − 1/k².',
      gen: (a, b) => [`By Chebyshev’s inequality, at least what fraction of ANY distribution lies within ${a} standard deviations of its mean?`, 1 - 1 / (a * a), `1 − 1/${a}² = ${frac(a * a - 1, a * a)}.`]
    },
    {
      slug: 'p_jensen', name: 'Jensen’s inequality', tier: 4, prereqs: ['p_lotus', 'f2_second_deriv'],
      rule: 'If φ is convex (φ″ ≥ 0), then E[φ(X)] ≥ φ(E[X]). For φ(x) = x², E[X²] ≥ (E[X])²; for φ(x) = 1/x (x > 0), E[1/X] ≥ 1/E[X].',
      hint: 'The Jensen lower bound on E[X²] is (E[X])².',
      gen: (a, b) => [`X > 0 has E[X] = ${a}. What is the tightest lower bound on E[1/X] given by Jensen’s inequality?`, 1 / a, `Since φ(x) = 1/x is convex on (0, ∞), E[1/X] ≥ 1/E[X] = 1/${a}.`]
    },
    {
      slug: 'p_hoeffding', name: 'Hoeffding’s concentration bound', tier: 5, prereqs: ['p_chebyshev'],
      rule: 'For the average X̄ of n i.i.d. variables bounded in [0, 1], P(X̄ − μ ≥ ε) ≤ exp(−2nε²).',
      hint: 'Evaluate exp(−2 n ε²).',
      gen: (a, b) => [`n = ${b * 10} i.i.d. Bernoulli variables are averaged. Use Hoeffding’s bound to upper-bound P(X̄ − p ≥ 0.1).`, Math.exp(-2 * (b * 10) * 0.01), `exp(−2 × ${b * 10} × 0.01) = exp(−${fmt(0.2 * b)}) ≈ ${fmt(Math.exp(-0.2 * b))}.`]
    },
    {
      slug: 'p_lln_var', name: 'Law of Large Numbers & sample variance decay', tier: 3, prereqs: ['p_chebyshev', 'p_var_sum_indep'], visual: 'clt',
      rule: 'The sample mean X̄ₙ has variance σ²/n → 0 as n → ∞, guaranteeing convergence in probability to μ.',
      hint: 'Solve σ² / (n ε²) ≤ δ for n.',
      gen: (a, b) => [`Each i.i.d. observation has σ² = ${a}. Using Chebyshev, how large must n be to guarantee P(|X̄ₙ − μ| ≥ 1) ≤ 1/${b}?`, a * b, `Var(X̄ₙ) = ${a}/n ≤ 1/${b} ⇒ n ≥ ${a * b}.`]
    },
    {
      slug: 'p_clt_mean', name: 'Central Limit Theorem (sample mean)', tier: 4, prereqs: ['p_lln_var', 'p_std_normal_prob'], visual: 'clt',
      rule: 'For large n, X̄ₙ ≈ N(μ, σ²/n). Standardise using Z = (X̄ − μ) / (σ/√n).',
      hint: 'Compute z = (x − μ) / (σ / √n) and find 1 − Φ(z).',
      gen: (a, b) => {
        const se = a / b, z = 1 / se;
        return [`Sample n = ${b * b} from a population with μ = 100, σ = ${a}. Use CLT to approximate P(X̄ > 101).`, 1 - normCDF(z), `SE = ${a}/${b} = ${fmt(se)}, z = 1/${fmt(se)} = ${fmt(z)}. P(Z > z) ≈ ${fmt(1 - normCDF(z))}.`];
      }
    },
    {
      slug: 'p_clt_sum', name: 'Central Limit Theorem (sample sum)', tier: 4, prereqs: ['p_clt_mean'], visual: 'clt',
      rule: 'For Sₙ = X₁ + … + Xₙ, E[Sₙ] = nμ and SD(Sₙ) = σ√n, so Sₙ ≈ N(nμ, nσ²).',
      hint: 'SD of the sum is σ × √n.',
      gen: (a, b) => [`Sum n = ${b * b} independent draws with μ = 10, σ = ${a}. Find SD(Sₙ).`, a * b, `σ√n = ${a} × ${b} = ${a * b}.`]
    },
    {
      slug: 'p_clt_binom', name: 'Normal approximation to Binomial', tier: 4, prereqs: ['p_clt_sum', 'p_binom_ev_var'], visual: 'binomial',
      rule: 'For Binomial(n, p) with large n, X ≈ N(np, np(1−p)). With continuity correction, P(X ≥ k) ≈ P(Z ≥ (k − 0.5 − np)/√(np(1−p))).',
      hint: 'Use μ = np, σ = √(np(1−p)), and apply −0.5 continuity correction.',
      gen: (a, b) => {
        const n = 100, p = 0.5, k = 50 + a;
        const z = (k - 0.5 - 50) / 5;
        return [`Toss 100 fair coins. Use normal approximation WITH continuity correction to estimate P(X ≥ ${k}).`, 1 - normCDF(z), `μ = 50, σ = 5, z = (${k} − 0.5 − 50)/5 = ${fmt(z)}. P ≈ ${fmt(1 - normCDF(z))}.`];
      }
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 8: Stochastic Processes & Markov Chains
  // --------------------------------------------------------------------------
  addBatch(2, 'Stochastic Processes & Markov Chains', [
    {
      slug: 'p_markov_2step', name: 'Two-step Markov transitions', tier: 3, prereqs: ['p_total_prob', 'f3_mat_mul'], visual: 'markov',
      rule: 'Two-step transition probabilities come from squaring the transition matrix: P²_{ij} = Σ_k P_{ik} P_{kj}.',
      hint: 'P(0 → 0 in 2 steps) = P₀₀² + P₀₁ P₁₀.',
      gen: (a, b) => {
        const p = a / 10, q = b / 20;
        const p2 = (1 - p) ** 2 + p * q;
        return [`A 2-state Markov chain leaves state 0 with prob ${a}/10 and leaves state 1 with prob ${b}/20. Starting in 0, find P(in state 0 after 2 steps).`, p2, `(1−${p})² + (${p})(${q}) = ${fmt(p2)}.`];
      }
    },
    {
      slug: 'p_markov_stat', name: 'Stationary distribution (2-state chain)', tier: 4, prereqs: ['p_markov_2step'], visual: 'markov',
      rule: 'If P(0 → 1) = p and P(1 → 0) = q, the stationary distribution satisfies π₀ p = π₁ q, giving π₀ = q / (p + q) and π₁ = p / (p + q).',
      hint: 'Use π₀ = q / (p + q).',
      gen: (a, b) => [`In a 2-state chain, P(0 → 1) = ${a}/20 and P(1 → 0) = ${b}/20. Find the long-run probability π₀ of state 0.`, b / (a + b), `π₀ = q / (p + q) = ${b} / (${a} + ${b}) = ${frac(b, a + b)}.`]
    },
    {
      slug: 'p_markov_return', name: 'Expected return time in Markov chains', tier: 4, prereqs: ['p_markov_stat'], visual: 'markov',
      rule: 'In an irreducible positive-recurrent Markov chain, the expected return time to state i is 1 / πᵢ.',
      hint: 'Take the reciprocal of the stationary probability π₀.',
      gen: (a, b) => [`A Markov chain has stationary probability π₀ = ${a}/${b}. Find the expected number of steps to return to state 0.`, b / a, `E[T₀] = 1 / π₀ = ${frac(b, a)}.`]
    },
    {
      slug: 'p_random_walk', name: 'Simple random walk variance', tier: 3, prereqs: ['p_var_sum_indep'], visual: 'markov',
      rule: 'A symmetric random walk Sₙ = Σ Xᵢ with steps ±1 has E[Sₙ] = 0 and Var(Sₙ) = n, so typical distance scales as √n.',
      hint: 'For biased step +1 (prob p) and −1 (prob 1−p), E[X] = 2p − 1.',
      gen: (a, b) => [`A random walk takes ${b * 10} steps, moving +1 with prob ${a}/10 and −1 otherwise. Find E[position].`, b * 10 * (2 * a / 10 - 1), `Each step has mean 2(${a / 10}) − 1 = ${fmt(2 * a / 10 - 1)}. Multiply by ${b * 10}: ${fmt(b * (2 * a - 10))}.`]
    },
    {
      slug: 'p_gambler_fair', name: 'Gambler’s ruin (fair game)', tier: 4, prereqs: ['p_random_walk'], visual: 'markov',
      rule: 'In a fair ±1 game starting at wealth k with target N (ruin at 0), P(reach N) = k/N and E[duration] = k(N − k).',
      hint: 'Probability of winning is simply k / N.',
      gen: (a, b) => [`In a fair £1 coin-flip game, you start with £${a} and play until reaching £${b} or £0. Find the expected number of flips.`, a * (b - a), `E[duration] = k(N − k) = ${a} × (${b} − ${a}) = ${a * (b - a)}.`]
    },
    {
      slug: 'p_poisson_merge', name: 'Merging independent Poisson processes', tier: 3, prereqs: ['p_poisson_sum'], visual: 'poisson',
      rule: 'Merging independent Poisson processes of rates λ₁ and λ₂ produces a Poisson process of rate λ₁ + λ₂.',
      hint: 'Sum the two rates; expected time to next arrival is 1/(λ₁ + λ₂).',
      gen: (a, b) => [`Emails arrive at ${a}/hr and chats at ${b}/hr (independent Poisson). Find the expected minutes until the next message.`, 60 / (a + b), `Combined rate = ${a + b}/hr, so E[wait] = 60/(${a + b}) = ${frac(60, a + b)} min.`]
    },
    {
      slug: 'p_poisson_split', name: 'Thinning (splitting) a Poisson process', tier: 4, prereqs: ['p_poisson_merge'], visual: 'poisson',
      rule: 'If each arrival in a Poisson(λ) process is independently kept with probability p, kept arrivals form a Poisson(pλ) process.',
      hint: 'The thinned rate is λ · p.',
      gen: (a, b) => [`Website visits are Poisson(${b * 10}/hr), and ${a}% make a purchase independently. Find the expected purchases per hour.`, b * a / 10, `Thinned rate = ${b * 10} × ${a / 100} = ${fmt(b * a / 10)}.`]
    },
    {
      slug: 'p_little_law', name: 'Little’s law in queuing', tier: 3, prereqs: ['p_poisson_merge'],
      rule: 'In any stable queue, average customers in the system L equals arrival rate λ times average wait W: L = λW.',
      hint: 'Multiply arrival rate λ by average time W (matching units!).',
      gen: (a, b) => [`Customers arrive at ${b} per hour and spend an average of ${a * 5} minutes in the shop. Find the average number of customers in the shop.`, b * (a * 5) / 60, `W = ${a * 5}/60 hr. L = λW = ${b} × ${a * 5}/60 = ${frac(a * b, 12)}.`]
    },
    {
      slug: 'p_mm1_queue', name: 'M/M/1 queue steady-state length', tier: 5, prereqs: ['p_little_law', 'p_exp_ev_var'],
      rule: 'For an M/M/1 queue with arrival rate λ < service rate μ, utilisation ρ = λ/μ and average customers in system L = ρ / (1 − ρ) = λ / (μ − λ).',
      hint: 'Compute λ / (μ − λ).',
      gen: (a, b) => [`An M/M/1 server has arrival rate λ = ${a}/min and service rate μ = ${b}/min. Find average jobs in system L.`, a / (b - a), `L = λ/(μ − λ) = ${a}/(${b} − ${a}) = ${frac(a, b - a)}.`]
    },
    {
      slug: 'p_branching', name: 'Branching process expected size', tier: 4, prereqs: ['p_adam_law'],
      rule: 'In a Galton–Watson branching process starting with Z₀ = 1 and mean offspring μ per individual, E[Zₙ] = μⁿ.',
      hint: 'Raise the mean offspring count to the generation number.',
      gen: (a, b) => [`Each cell splits into an average of ${a}/2 cells per generation. Starting from ${b} cells, find E[cells after 3 generations].`, b * ((a / 2) ** 3), `${b} × (${a}/2)³ = ${fmt(b * (a / 2) ** 3)}.`]
    }
  ]);

  // --------------------------------------------------------------------------
  // UNIT 9: Information Theory & Decision Theory
  // --------------------------------------------------------------------------
  addBatch(2, 'Information Theory & Decisions', [
    {
      slug: 'p_surprisal', name: 'Self-information (surprisal)', tier: 3, prereqs: ['f2_logs', 'p_basic'],
      rule: 'The information content of an event with probability p is I(p) = −log₂(p) bits.',
      hint: 'Compute −log₂(p) = log₂(1/p).',
      gen: (a, b) => [`An event has probability 1/${2 ** a}. How many bits of information (surprisal) does observing it convey?`, a, `−log₂(2^(−${a})) = ${a} bits.`]
    },
    {
      slug: 'p_entropy_unif', name: 'Shannon entropy (uniform)', tier: 3, prereqs: ['p_surprisal'],
      rule: 'Shannon entropy is H(X) = −Σ pᵢ log₂(pᵢ). For n equally likely outcomes, H(X) = log₂(n) bits.',
      hint: 'Evaluate log₂(n) = ln(n) / ln(2).',
      gen: (a, b) => [`Find the Shannon entropy (in bits) of a fair ${b}-sided die.`, Math.log2(b), `H = log₂(${b}) ≈ ${fmt(Math.log2(b))} bits.`]
    },
    {
      slug: 'p_entropy_bin', name: 'Binary Shannon entropy', tier: 4, prereqs: ['p_entropy_unif'],
      rule: 'For Bernoulli(p), H(p) = −p log₂(p) − (1 − p) log₂(1 − p), maximised at p = 0.5 (1 bit).',
      hint: 'Evaluate −p log₂(p) − (1−p) log₂(1−p).',
      gen: (a, b) => {
        const p = a / b, h = -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
        return [`Find the binary entropy H(p) in bits when p = ${a}/${b}.`, h, `−(${a}/${b})log₂(${a}/${b}) − (${b - a}/${b})log₂(${b - a}/${b}) ≈ ${fmt(h)} bits.`];
      }
    },
    {
      slug: 'p_kl_div', name: 'Kullback–Leibler divergence', tier: 5, prereqs: ['p_entropy_bin'],
      rule: 'D_KL(P ‖ Q) = Σ P(x) log₂[P(x) / Q(x)] ≥ 0 measures extra bits needed when coding P with distribution Q.',
      hint: 'Compute p log₂(p/q) + (1−p) log₂((1−p)/(1−q)).',
      gen: (a, b) => {
        const p = 0.5, q = a / (a + b);
        const kl = p * Math.log2(p / q) + (1 - p) * Math.log2((1 - p) / (1 - q));
        return [`P = Bernoulli(1/2) and Q = Bernoulli(${a}/${a + b}). Find D_KL(P ‖ Q) in bits.`, kl, `0.5 log₂(0.5/${fmt(q)}) + 0.5 log₂(0.5/${fmt(1 - q)}) ≈ ${fmt(kl)} bits.`];
      }
    },
    {
      slug: 'p_cross_entropy', name: 'Cross-entropy loss', tier: 4, prereqs: ['p_entropy_bin'],
      rule: 'Cross-entropy H(P, Q) = −Σ P(x) ln Q(x) (in nats) equals H(P) + D_KL(P ‖ Q). For a true label y = 1 and predicted prob q, loss is −ln(q).',
      hint: 'Compute −ln(predicted probability of true class).',
      gen: (a, b) => [`A classifier predicts probability ${a}/${b} for the true class. Find the binary cross-entropy loss (in nats).`, -Math.log(a / b), `−ln(${a}/${b}) = ln(${b}/${a}) ≈ ${fmt(-Math.log(a / b))}.`]
    },
    {
      slug: 'p_kelly', name: 'Kelly criterion optimal bet', tier: 4, prereqs: ['p_expected_val', 'f3_optimisation'],
      rule: 'For an even-money bet (win +1, lose −1) with win probability p > 0.5, the optimal Kelly fraction of bankroll to wager is f* = 2p − 1.',
      hint: 'For general net odds b-to-1, f* = (bp − q)/b = p − (1−p)/b.',
      gen: (a, b) => {
        const p = (b + a) / (2 * b + a);
        return [`You have an even-money bet with win probability ${b + a}/${2 * b + a}. Find the optimal Kelly fraction f*.`, 2 * p - 1, `f* = 2p − 1 = ${frac(a, 2 * b + a)}.`];
      }
    },
    {
      slug: 'p_fair_price', name: 'Expected utility & risk premium', tier: 3, prereqs: ['p_expected_val'],
      rule: 'For a fair game, entry fee equals expected payout. Expected net profit = E[payout] − cost.',
      hint: 'Subtract the ticket price from the expected payout.',
      gen: (a, b) => [`A raffle ticket costs £${a} and pays £${b * 10} with probability 1/10 (else £0). Find expected net profit.`, b - a, `E[payout] = £${b}, minus £${a} cost = £${b - a}.`]
    }
  ]);
})();

// Expanded Foundations II (Track 0) and Foundations III (Track 1) lessons
(() => {
  const { gcd, frac, fmt, nCr, fact } = M;

  // ==========================================================================
  // TRACK 0: FOUNDATIONS II (+48 lessons)
  // ==========================================================================

  addBatch(0, 'Algebra & Polynomials', [
    {
      slug: 'f2_discriminant', name: 'Quadratic discriminant', tier: 1, prereqs: ['f2_quadratics'], visual: 'quadratic',
      rule: 'For ax² + bx + c = 0, the discriminant is Δ = b² − 4ac. It determines the number and type of roots.',
      hint: 'Compute b² − 4ac carefully paying attention to signs.',
      gen: (a, b) => [`Find the discriminant Δ of ${a}x² + ${b}x + 2 = 0.`, b * b - 8 * a, `Δ = ${b}² − 4(${a})(2) = ${b * b} − ${8 * a} = ${b * b - 8 * a}.`]
    },
    {
      slug: 'f2_vertex', name: 'Parabola vertex', tier: 1, prereqs: ['f2_quadratics'], visual: 'quadratic',
      rule: 'The vertex of y = ax² + bx + c occurs at x = −b / (2a).',
      hint: 'Complete the square or use x = −b / (2a).',
      gen: (a, b) => [`Find the minimum value of y = x² − ${2 * a}x + ${b * 2}.`, 2 * b - a * a, `Vertex at x = ${a}: y = ${a}² − ${2 * a}(${a}) + ${2 * b} = ${2 * b - a * a}.`]
    },
    {
      slug: 'f2_vieta_sum', name: 'Vieta’s sum and product of roots', tier: 2, prereqs: ['f2_quadratics'],
      rule: 'For ax² + bx + c = 0 with roots r₁, r₂: r₁ + r₂ = −b/a and r₁r₂ = c/a. Also r₁² + r₂² = (r₁ + r₂)² − 2r₁r₂.',
      hint: 'Use r₁² + r₂² = (r₁ + r₂)² − 2r₁r₂.',
      gen: (a, b) => [`If r₁ and r₂ are roots of x² − ${b}x + ${a} = 0, find r₁² + r₂².`, b * b - 2 * a, `r₁ + r₂ = ${b} and r₁r₂ = ${a}, so r₁² + r₂² = ${b}² − 2(${a}) = ${b * b - 2 * a}.`]
    },
    {
      slug: 'f2_rational_eq', name: 'Rational equations', tier: 1, prereqs: ['f2_quadratics'],
      rule: 'Clear denominators by multiplying both sides by the common denominator, then solve for x.',
      hint: 'Multiply through by x to form a linear equation.',
      gen: (a, b) => [`Solve ${a}/x + 1 = ${b}/x for x.`, b - a, `Multiply by x: ${a} + x = ${b}, so x = ${b - a}.`]
    },
    {
      slug: 'f2_factor_thm', name: 'Factor theorem', tier: 2, prereqs: ['f2_poly_rem'],
      rule: 'x − r is a factor of polynomial p(x) if and only if p(r) = 0.',
      hint: 'Set p(r) = 0 and solve for the unknown coefficient k.',
      gen: (a, b) => [`If (x − ${a}) is a factor of p(x) = x² + ${b}x + k, find k.`, -(a * a + a * b), `p(${a}) = ${a}² + ${b}(${a}) + k = 0 ⇒ k = −${a * a + a * b}.`]
    },
    {
      slug: 'f2_complex_mul', name: 'Multiplying complex numbers', tier: 2, prereqs: ['f2_complex'],
      rule: 'Multiply binomials and simplify using i² = −1: (a + bi)(c + di) = (ac − bd) + (ad + bc)i.',
      hint: 'Real part is ac − bd.',
      gen: (a, b) => [`Find the real part of (${a} + ${b}i)(2 + 3i).`, 2 * a - 3 * b, `Real part = ${a}(2) − ${b}(3) = ${2 * a - 3 * b}.`]
    },
    {
      slug: 'f2_complex_div', name: 'Complex division & conjugates', tier: 2, prereqs: ['f2_complex_mul'],
      rule: 'To divide by z = c + di, multiply numerator and denominator by the conjugate c − di so the denominator becomes c² + d².',
      hint: 'Real part of 1/(a + bi) is a / (a² + b²).',
      gen: (a, b) => [`Find the real part of 1 / (${a} + ${b}i).`, a / (a * a + b * b), `Multiply by (${a} − ${b}i)/(${a} − ${b}i): real part = ${a}/(${a * a + b * b}).`]
    },
    {
      slug: 'f2_binomial_exp', name: 'Binomial theorem coefficients', tier: 2, prereqs: ['f2_poly_rem'],
      rule: 'In (x + c)ⁿ, the coefficient of xⁿ⁻ᵏ is C(n, k) · cᵏ.',
      hint: 'Use C(n, 2) = n(n − 1)/2 multiplied by c².',
      gen: (a, b) => [`Find the coefficient of x^${b - 2} in (x + ${a})^${b}.`, nCr(b, 2) * a * a, `C(${b}, 2) × ${a}² = ${nCr(b, 2)} × ${a * a} = ${nCr(b, 2) * a * a}.`]
    }
  ]);

  addBatch(0, 'Functions & Logarithms', [
    {
      slug: 'f2_inverse_fn', name: 'Inverse functions', tier: 1, prereqs: ['f2_composition'],
      rule: 'To find f⁻¹(y), set y = f(x) and solve for x in terms of y.',
      hint: 'Solve ax + b = y for x.',
      gen: (a, b) => [`If f(x) = ${a}x − ${b}, find f⁻¹(${a + b}).`, (a + 2 * b) / a, `${a}x − ${b} = ${a + b} ⇒ ${a}x = ${a + 2 * b} ⇒ x = ${frac(a + 2 * b, a)}.`]
    },
    {
      slug: 'f2_domain_range', name: 'Function transformations', tier: 1, prereqs: ['f2_composition'],
      rule: 'Replacing x with x − h shifts right by h; multiplying f by k stretches vertically by k.',
      hint: 'Evaluate g(x) = k·f(x − h) + c.',
      gen: (a, b) => [`Let f(x) = x² and g(x) = ${a}f(x − 1) + ${b}. Find g(4).`, 9 * a + b, `f(4 − 1) = f(3) = 9, so g(4) = ${a}(9) + ${b} = ${9 * a + b}.`]
    },
    {
      slug: 'f2_exp_growth', name: 'Exponential growth & decay', tier: 2, prereqs: ['f2_logs'],
      rule: 'A quantity doubling every T units grows as N(t) = N₀ · 2^(t/T).',
      hint: 'Count how many doubling periods fit into time t.',
      gen: (a, b) => [`A culture starts at ${b * 10} cells and doubles every ${a} hours. How many cells after ${3 * a} hours?`, b * 80, `3 doubling periods: ${b * 10} × 2³ = ${b * 80}.`]
    },
    {
      slug: 'f2_log_laws', name: 'Laws of logarithms', tier: 2, prereqs: ['f2_logs'],
      rule: 'log(xy) = log x + log y, log(x/y) = log x − log y, and log(xᵏ) = k log x.',
      hint: 'Combine logarithms into a single base-2 logarithm.',
      gen: (a, b) => [`Evaluate log₂(${2 ** a}) + log₂(${2 ** (b - a)}) − log₂(4).`, b - 2, `${a} + ${b - a} − 2 = ${b - 2}.`]
    },
    {
      slug: 'f2_change_base', name: 'Change of base formula', tier: 2, prereqs: ['f2_log_laws'],
      rule: 'log_b(x) = ln(x) / ln(b). Also log_{a^k}(a^m) = m / k.',
      hint: 'Rewrite both base and argument as powers of the same number.',
      gen: (a, b) => [`Evaluate log_${2 ** a}(${2 ** b}).`, b / a, `Since (${2 ** a})^(${b}/${a}) = 2^${b} = ${2 ** b}, the logarithm is ${frac(b, a)}.`]
    },
    {
      slug: 'f2_nat_log', name: 'Natural logarithm & e', tier: 2, prereqs: ['f2_log_laws'],
      rule: 'ln(eˣ) = x and e^(ln x) = x for x > 0.',
      hint: 'Simplify e^(a ln b) = bᵃ.',
      gen: (a, b) => [`Evaluate e^(2 ln ${a}) + ln(e^${b}).`, a * a + b, `e^(2 ln ${a}) = ${a}² = ${a * a}, and ln(e^${b}) = ${b}. Sum = ${a * a + b}.`]
    },
    {
      slug: 'f2_half_life', name: 'Half-life calculations', tier: 3, prereqs: ['f2_nat_log', 'f2_exp_growth'],
      rule: 'Remaining mass after t units with half-life H is M₀ · (1/2)^(t/H) = M₀ · e^(−t ln 2 / H).',
      hint: 'Divide t by the half-life to find the number of halvings.',
      gen: (a, b) => [`A ${b * 16} g sample has half-life ${a} days. How many grams remain after ${2 * a} days?`, b * 4, `2 half-lives: ${b * 16} × (1/2)² = ${b * 4} g.`]
    },
    {
      slug: 'f2_piecewise', name: 'Piecewise functions', tier: 1, prereqs: ['f2_composition'],
      rule: 'Check which domain interval the input falls into, then apply only that branch’s formula.',
      hint: 'Compare x against the threshold to choose the matching branch.',
      gen: (a, b) => [`Let f(x) = ${a}x + 1 for x < ${b}, and f(x) = x² − ${a} for x ≥ ${b}. Find f(${b}) + f(0).`, b * b - a + 1, `f(${b}) = ${b}² − ${a} = ${b * b - a}, f(0) = 1. Sum = ${b * b - a + 1}.`]
    }
  ]);

  addBatch(0, 'Trigonometry & Vectors', [
    {
      slug: 'f2_pythag_trig', name: 'Pythagorean trig identity', tier: 2, prereqs: ['f2_trig'], visual: 'trig',
      rule: 'For any angle θ, sin²θ + cos²θ = 1. For acute θ, cos θ = √(1 − sin²θ).',
      hint: 'Use cos θ = √(1 − sin²θ).',
      gen: (a, b) => [`For acute θ with sin θ = ${a}/${b}, find cos²θ.`, 1 - (a * a) / (b * b), `cos²θ = 1 − (${a}/${b})² = ${b * b - a * a}/${b * b}.`]
    },
    {
      slug: 'f2_radians', name: 'Radians and arc length', tier: 2, prereqs: ['f2_trig'], visual: 'trig',
      rule: 'Arc length s = rθ and sector area A = ½r²θ when θ is in radians.',
      hint: 'Multiply radius r by angle θ in radians.',
      gen: (a, b) => [`A circle of radius ${b} has a sector with central angle ${a}/${b} radians. Find the sector area.`, 0.5 * a * b, `A = ½ × ${b}² × (${a}/${b}) = ${fmt(0.5 * a * b)}.`]
    },
    {
      slug: 'f2_law_cosines', name: 'Law of cosines', tier: 3, prereqs: ['f2_pythag_trig'], visual: 'trig',
      rule: 'In any triangle, c² = a² + b² − 2ab cos C. For C = 60°, cos 60° = 1/2.',
      hint: 'Substitute cos 60° = 0.5 into c² = a² + b² − 2ab cos C.',
      gen: (a, b) => [`A triangle has sides ${a} and ${b} with included angle 60°. Find the square of the third side c².`, a * a + b * b - a * b, `c² = ${a}² + ${b}² − 2(${a})(${b})(1/2) = ${a * a + b * b - a * b}.`]
    },
    {
      slug: 'f2_double_angle', name: 'Double-angle identities', tier: 3, prereqs: ['f2_pythag_trig'],
      rule: 'sin(2θ) = 2 sin θ cos θ and cos(2θ) = 1 − 2 sin²θ = 2 cos²θ − 1.',
      hint: 'Use cos(2θ) = 1 − 2 sin²θ.',
      gen: (a, b) => [`If sin θ = ${a}/${b}, find cos(2θ).`, 1 - 2 * (a * a) / (b * b), `cos(2θ) = 1 − 2(${a}/${b})² = ${b * b - 2 * a * a}/${b * b}.`]
    },
    {
      slug: 'f2_vec_mag', name: 'Vector magnitude & unit vectors', tier: 2, prereqs: ['f2_vectors'],
      rule: 'The magnitude of v = (x, y) is ‖v‖ = √(x² + y²).',
      hint: 'Compute √(x² + y² + z²).',
      gen: (a, b) => [`Find ‖v‖² for the 3D vector v = (${a}, ${b}, 2).`, a * a + b * b + 4, `${a}² + ${b}² + 2² = ${a * a + b * b + 4}.`]
    },
    {
      slug: 'f2_vec_proj', name: 'Vector projection', tier: 3, prereqs: ['f2_vectors', 'f2_vec_mag'],
      rule: 'The scalar projection of u onto v is (u · v) / ‖v‖. The vector projection scales v by (u · v) / ‖v‖².',
      hint: 'Compute (u · v) / (v · v).',
      gen: (a, b) => [`Let u = (${b}, ${a}) and v = (3, 4). Find the scalar projection of u onto v.`, (3 * b + 4 * a) / 5, `u · v = ${3 * b + 4 * a}, ‖v‖ = 5, so projection = ${frac(3 * b + 4 * a, 5)}.`]
    },
    {
      slug: 'f2_cross_prod', name: '3D cross product', tier: 3, prereqs: ['f2_vectors'],
      rule: 'For u = (u₁, u₂, 0) and v = (v₁, v₂, 0), the z-component of u × v is u₁v₂ − u₂v₁.',
      hint: 'z-component of (u₁, u₂, 0) × (v₁, v₂, 0) is u₁v₂ − u₂v₁.',
      gen: (a, b) => [`Find the z-component of (${a}, 3, 0) × (2, ${b}, 0).`, a * b - 6, `${a}(${b}) − 3(2) = ${a * b - 6}.`]
    },
    {
      slug: 'f2_vec_angle', name: 'Angle between vectors', tier: 3, prereqs: ['f2_vec_mag'],
      rule: 'cos θ = (u · v) / (‖u‖ ‖v‖). Vectors are orthogonal when u · v = 0.',
      hint: 'Set u · v = 0 to solve for the orthogonal component.',
      gen: (a, b) => [`Find k so that (${a}, ${b}) is perpendicular to (${b}, k).`, -a, `${a}(${b}) + ${b}k = 0 ⇒ k = −${a}.`]
    }
  ]);

  addBatch(0, 'Introductory Calculus', [
    {
      slug: 'f2_lim_inf', name: 'Limits at infinity', tier: 3, prereqs: ['f2_limits'],
      rule: 'For rational functions of equal degree as x → ∞, divide the leading coefficients.',
      hint: 'Divide numerator and denominator by the highest power of x.',
      gen: (a, b) => [`Find lim_{x→∞} (${a}x² + ${b}x + 1) / (${b}x² − x + 5).`, a / b, `Ratio of leading coefficients is ${frac(a, b)}.`]
    },
    {
      slug: 'f2_continuity', name: 'Continuity at a point', tier: 3, prereqs: ['f2_limits', 'f2_piecewise'],
      rule: 'A piecewise function is continuous at x = c when the left-hand limit, right-hand limit, and f(c) are equal.',
      hint: 'Set the left and right branch expressions equal at the split point.',
      gen: (a, b) => [`Find k making f(x) = ${a}x + k (x < 2) and f(x) = x² + ${b} (x ≥ 2) continuous at x = 2.`, 4 + b - 2 * a, `${a}(2) + k = 2² + ${b} ⇒ k = ${4 + b - 2 * a}.`]
    },
    {
      slug: 'f2_deriv_sum', name: 'Sum & polynomial derivatives', tier: 3, prereqs: ['f2_power_rule'], visual: 'derivative',
      rule: 'Differentiation is linear: (af + bg)′ = af′ + bg′.',
      hint: 'Differentiate each term using the power rule.',
      gen: (a, b) => [`If f(x) = x³ − ${a}x² + ${b}x − 4, find f′(2).`, 12 - 4 * a + b, `f′(x) = 3x² − ${2 * a}x + ${b}. At x = 2: 12 − ${4 * a} + ${b} = ${12 - 4 * a + b}.`]
    },
    {
      slug: 'f2_tangent_line', name: 'Equations of tangent lines', tier: 3, prereqs: ['f2_deriv_sum'], visual: 'derivative',
      rule: 'The tangent line to y = f(x) at x = c is y = f(c) + f′(c)(x − c). Its y-intercept is f(c) − c·f′(c).',
      hint: 'Compute f(c) and f′(c), then substitute x = 0 into the tangent line.',
      gen: (a, b) => [`Find the y-intercept of the tangent line to y = ${a}x² + ${b} at x = 2.`, b - 4 * a, `f(2) = ${4 * a + b}, f′(2) = ${4 * a}. Line: y = ${4 * a}(x − 2) + ${4 * a + b}, y-intercept = ${b - 4 * a}.`]
    },
    {
      slug: 'f2_product_rule', name: 'The product rule', tier: 3, prereqs: ['f2_power_rule'],
      rule: 'The derivative of u(x)v(x) is u′v + uv′.',
      hint: 'Apply (uv)′ = u′v + uv′ at x = 1.',
      gen: (a, b) => [`If f(x) = (x + ${a})(x² + ${b}), find f′(1).`, (1 + b) + (1 + a) * 2, `f′(x) = 1·(x² + ${b}) + (x + ${a})(2x). At x = 1: ${1 + b} + ${2 * (1 + a)} = ${1 + b + 2 * (1 + a)}.`]
    },
    {
      slug: 'f2_quotient_rule', name: 'The quotient rule', tier: 3, prereqs: ['f2_product_rule'],
      rule: 'For f(x) = u(x)/v(x), f′(x) = (u′v − uv′) / v².',
      hint: 'Low d-high minus high d-low, over low squared.',
      gen: (a, b) => [`If f(x) = (${a}x) / (x + ${b}), find f′(0).`, a / b, `f′(x) = ${a * b} / (x + ${b})². At x = 0 this is ${a * b}/${b * b} = ${frac(a, b)}.`]
    },
    {
      slug: 'f2_deriv_exp_log', name: 'Derivatives of eˣ and ln x', tier: 3, prereqs: ['f2_power_rule', 'f2_nat_log'],
      rule: 'd/dx(eˣ) = eˣ and d/dx(ln x) = 1/x for x > 0.',
      hint: 'Combine d/dx[a ln x + bx] = a/x + b.',
      gen: (a, b) => [`If f(x) = ${b} ln(x) + ${a}x, find f′(${a}).`, b / a + a, `f′(x) = ${b}/x + ${a}. At x = ${a}: ${b}/${a} + ${a} = ${frac(b + a * a, a)}.`]
    },
    {
      slug: 'f2_second_deriv', name: 'Second derivatives & concavity', tier: 3, prereqs: ['f2_deriv_sum'],
      rule: 'The second derivative f″(x) measures concavity: positive means concave up, negative means concave down.',
      hint: 'Differentiate twice.',
      gen: (a, b) => [`If f(x) = ${a}x³ − ${b}x² + 5x, find f″(1).`, 6 * a - 2 * b, `f′(x) = ${3 * a}x² − ${2 * b}x + 5, f″(x) = ${6 * a}x − ${2 * b}. At 1: ${6 * a - 2 * b}.`]
    },
    {
      slug: 'f2_riemann_sum', name: 'Riemann sums', tier: 3, prereqs: ['f2_antideriv'], visual: 'integral',
      rule: 'A right Riemann sum approximates ∫ₐᵇ f(x) dx using rectangles of width Δx = (b − a)/n with heights at right endpoints.',
      hint: 'Sum f(xᵢ)·Δx for the right endpoints x₁ = 1, x₂ = 2.',
      gen: (a, b) => [`Use n = 2 right rectangles on [0, 2] to approximate ∫₀² (${a}x + ${b}) dx.`, (a * 1 + b) + (a * 2 + b), `Δx = 1. Heights at x = 1, 2 are ${a + b} and ${2 * a + b}. Sum = ${3 * a + 2 * b}.`]
    },
    {
      slug: 'f2_avg_value', name: 'Average value of a function', tier: 3, prereqs: ['f2_antideriv'], visual: 'integral',
      rule: 'The average value of f on [a, b] is (1/(b − a)) ∫ₐᵇ f(x) dx.',
      hint: 'Compute the definite integral and divide by the interval length.',
      gen: (a, b) => [`Find the average value of f(x) = 3x² + ${a} on [0, ${b}].`, b * b + a, `(1/${b}) [x³ + ${a}x]₀^${b} = (${b ** 3} + ${a * b})/${b} = ${b * b + a}.`]
    },
    {
      slug: 'f2_kinematics', name: 'Velocity & acceleration', tier: 3, prereqs: ['f2_second_deriv'],
      rule: 'Velocity is v(t) = s′(t) and acceleration is a(t) = v′(t) = s″(t).',
      hint: 'Differentiate position s(t) once for velocity.',
      gen: (a, b) => [`A particle has position s(t) = ${a}t² + ${b}t. Find its velocity at t = 3.`, 6 * a + b, `v(t) = ${2 * a}t + ${b}, so v(3) = ${6 * a + b}.`]
    },
    {
      slug: 'f2_lhopital', name: 'L’Hôpital’s rule', tier: 4, prereqs: ['f2_limits', 'f2_deriv_exp_log'],
      rule: 'For 0/0 or ∞/∞ indeterminate forms, lim f(x)/g(x) = lim f′(x)/g′(x) when the latter exists.',
      hint: 'Differentiate numerator and denominator separately, then substitute x = 0.',
      gen: (a, b) => [`Evaluate lim_{x→0} (e^(${a}x) − 1) / (${b}x).`, a / b, `By L’Hôpital: lim (${a}e^(${a}x)) / ${b} = ${frac(a, b)}.`]
    }
  ]);

  // ==========================================================================
  // TRACK 1: FOUNDATIONS III (+48 lessons)
  // ==========================================================================

  addBatch(1, 'Sequences & Series', [
    {
      slug: 'f3_arith_seq', name: 'Arithmetic series sums', tier: 1, prereqs: ['f3_abs_ineq'],
      rule: 'The sum of the first n terms of an arithmetic progression is Sₙ = n(a₁ + aₙ)/2.',
      hint: 'Average the first and last term, then multiply by the number of terms.',
      gen: (a, b) => [`Find the sum of the first ${b} terms starting at ${a} with common difference 2.`, b * (a + (a + 2 * (b - 1))) / 2, `Last term = ${a + 2 * (b - 1)}. S = ${b}(${a} + ${a + 2 * (b - 1)})/2 = ${b * (a + b - 1)}.`]
    },
    {
      slug: 'f3_geom_partial', name: 'Finite geometric sums', tier: 2, prereqs: ['f3_geom_series'], visual: 'series',
      rule: 'The sum of n terms with first term A and ratio r ≠ 1 is A(1 − rⁿ)/(1 − r).',
      hint: 'Use Sₙ = A(rⁿ − 1)/(r − 1) for r > 1.',
      gen: (a, b) => [`Find the sum ${b} + ${b * 2} + ${b * 4} + … for ${a} terms.`, b * (2 ** a - 1), `${b}(2^${a} − 1)/(2 − 1) = ${b * (2 ** a - 1)}.`]
    },
    {
      slug: 'f3_telescoping', name: 'Telescoping series', tier: 3, prereqs: ['f3_geom_series'],
      rule: 'Using partial fractions 1/(k(k+1)) = 1/k − 1/(k+1), intermediate terms cancel leaving 1 − 1/(n+1).',
      hint: 'Write each term as 1/k − 1/(k+1) and cancel.',
      gen: (a, b) => [`Evaluate Σ_{k=${a}}^{${b}} [1/k − 1/(k+1)].`, 1 / a - 1 / (b + 1), `Telescopes to 1/${a} − 1/${b + 1} = ${frac(b + 1 - a, a * (b + 1))}.`]
    },
    {
      slug: 'f3_ratio_test', name: 'Radius of convergence', tier: 4, prereqs: ['f3_geom_series'],
      rule: 'For a power series Σ cₙxⁿ, the radius of convergence is R = lim |cₙ / cₙ₊₁|.',
      hint: 'For Σ (x/r)ⁿ or Σ aⁿxⁿ, find the bound on |x| where |ratio| < 1.',
      gen: (a, b) => [`Find the radius of convergence R of Σ_{n=0}^∞ (${a}/${b})ⁿ xⁿ.`, b / a, `Converges when |(${a}/${b})x| < 1, i.e. |x| < ${frac(b, a)}.`]
    },
    {
      slug: 'f3_taylor_poly', name: 'Taylor approximations', tier: 4, prereqs: ['f2_second_deriv', 'f3_geom_series'],
      rule: 'The quadratic Maclaurin polynomial of f(x) at 0 is f(0) + f′(0)x + ½f″(0)x².',
      hint: 'Use eˣ ≈ 1 + x + x²/2.',
      gen: (a, b) => [`Use the quadratic Maclaurin polynomial of eˣ to approximate e^(${a}/${b * 2}).`, 1 + a / (2 * b) + (a / (2 * b)) ** 2 / 2, `1 + x + x²/2 at x = ${frac(a, 2 * b)} gives ${fmt(1 + a / (2 * b) + (a / (2 * b)) ** 2 / 2)}.`]
    },
    {
      slug: 'f3_p_series', name: 'Harmonic & p-series tails', tier: 3, prereqs: ['f3_geom_series'],
      rule: 'Σ 1/nᵖ converges if and only if p > 1. For example, Σ_{n=1}^∞ 1/n² = π²/6.',
      hint: 'Compute the partial sum of the first few terms.',
      gen: (a, b) => [`Compute the partial sum Σ_{k=1}^3 ${a}/k².`, a * (1 + 1 / 4 + 1 / 9), `${a}(1 + 1/4 + 1/9) = ${a} × 49/36 = ${frac(49 * a, 36)}.`]
    }
  ]);

  addBatch(1, 'Conics, Polar & Parametric', [
    {
      slug: 'f3_param_slope', name: 'Parametric derivatives', tier: 3, prereqs: ['f3_polar', 'f2_power_rule'],
      rule: 'For a parametric curve (x(t), y(t)), the slope dy/dx equals (dy/dt) / (dx/dt).',
      hint: 'Differentiate y(t) and x(t) separately with respect to t, then divide.',
      gen: (a, b) => [`For x(t) = ${a}t² and y(t) = ${b}t³, find dy/dx at t = 2.`, (3 * b * 4) / (2 * a * 2), `dy/dt = ${3 * b}t² = ${12 * b}, dx/dt = ${2 * a}t = ${4 * a}. Ratio = ${frac(3 * b, a)}.`]
    },
    {
      slug: 'f3_ellipse_ecc', name: 'Eccentricity of an ellipse', tier: 3, prereqs: ['f3_ellipses'], visual: 'ellipse',
      rule: 'For semi-major axis b and semi-minor axis a, focal distance c = √(b² − a²) and eccentricity e = c / b.',
      hint: 'Compute e = √(1 − a²/b²).',
      gen: (a, b) => [`Find the squared eccentricity e² of x²/${a * a} + y²/${b * b} = 1.`, 1 - (a * a) / (b * b), `e² = 1 − ${a * a}/${b * b} = ${frac(b * b - a * a, b * b)}.`]
    },
    {
      slug: 'f3_hyperbola', name: 'Hyperbola asymptotes', tier: 3, prereqs: ['f3_ellipses'],
      rule: 'The hyperbola x²/a² − y²/b² = 1 has asymptotes y = ±(b/a)x.',
      hint: 'The positive asymptote slope is b / a.',
      gen: (a, b) => [`Find the positive asymptote slope of x²/${a * a} − y²/${b * b} = 1.`, b / a, `Slope = √${b * b} / √${a * a} = ${frac(b, a)}.`]
    },
    {
      slug: 'f3_polar_area', name: 'Area in polar coordinates', tier: 4, prereqs: ['f3_polar', 'f3_def_integrals'], visual: 'polar',
      rule: 'Area enclosed by r = f(θ) from θ₁ to θ₂ is ½ ∫ r² dθ.',
      hint: 'For constant r = k on [0, θ], area is ½ k² θ.',
      gen: (a, b) => [`Find the area enclosed by r = ${a} for 0 ≤ θ ≤ ${b}/2 radians.`, 0.25 * a * a * b, `A = ½ × ${a}² × (${b}/2) = ${frac(a * a * b, 4)}.`]
    },
    {
      slug: 'f3_am_gm', name: 'AM–GM inequality', tier: 3, prereqs: ['f3_abs_ineq'],
      rule: 'For positive reals x, y, the arithmetic mean is at least the geometric mean: (x + y)/2 ≥ √(xy), with equality when x = y.',
      hint: 'Minimum of ax + b/x for x > 0 is 2√(ab).',
      gen: (a, b) => [`Find the minimum value of ${a * a}x + ${b * b}/x for x > 0.`, 2 * a * b, `By AM–GM, ${a * a}x + ${b * b}/x ≥ 2√(${a * a}·${b * b}) = ${2 * a * b}.`]
    },
    {
      slug: 'f3_cauchy_schwarz', name: 'Cauchy–Schwarz inequality', tier: 4, prereqs: ['f2_vectors', 'f3_am_gm'],
      rule: '(u · v)² ≤ ‖u‖² ‖v‖², bounding the maximum possible dot product of two vectors.',
      hint: 'Maximum of (u·v)² is ‖u‖² ‖v‖².',
      gen: (a, b) => [`If x² + y² = 1, find the maximum value of (${a}x + ${b}y)².`, a * a + b * b, `By Cauchy–Schwarz, (${a}x + ${b}y)² ≤ (${a}² + ${b}²)(x² + y²) = ${a * a + b * b}.`]
    }
  ]);

  addBatch(1, 'Advanced Calculus', [
    {
      slug: 'f3_u_sub', name: 'Integration by substitution', tier: 3, prereqs: ['f3_def_integrals', 'f3_chain_rule'], visual: 'integral',
      rule: 'Substitute u = g(x), du = g′(x) dx, and transform the limits of integration.',
      hint: 'Let u = x² + 1 so du = 2x dx.',
      gen: (a, b) => [`Evaluate ∫₀^${a} 2x(x² + ${b}) dx.`, ((a * a + b) ** 2 - b * b) / 2, `Let u = x² + ${b}: ∫_${b}^${a * a + b} u du = ½(${a * a + b}² − ${b}²) = ${fmt(((a * a + b) ** 2 - b * b) / 2)}.`]
    },
    {
      slug: 'f3_ibp', name: 'Integration by parts', tier: 4, prereqs: ['f3_u_sub', 'f2_product_rule'],
      rule: '∫ u dv = uv − ∫ v du. Useful for integrals like ∫ x eˣ dx = (x − 1)eˣ.',
      hint: 'Use ∫₀ᵃ x eˣ dx = (a − 1)eᵃ + 1.',
      gen: (a, b) => [`Evaluate ∫₀^1 ${a}x e^x + ${b} dx.`, a + b, `∫₀^1 x eˣ dx = [(x−1)eˣ]₀^1 = 0 − (−1) = 1. Total = ${a}(1) + ${b} = ${a + b}.`]
    },
    {
      slug: 'f3_improper_int', name: 'Improper integrals', tier: 4, prereqs: ['f3_def_integrals', 'f2_lim_inf'], visual: 'exponential',
      rule: '∫₀^∞ λe^(−λx) dx = 1, and ∫₁^∞ x^(−p) dx = 1/(p − 1) for p > 1.',
      hint: 'Use ∫₀^∞ c·e^(−kx) dx = c/k.',
      gen: (a, b) => [`Evaluate the improper integral ∫₀^∞ ${b}e^(−${a}x) dx.`, b / a, `[−(${b}/${a})e^(−${a}x)]₀^∞ = 0 − (−${b}/${a}) = ${frac(b, a)}.`]
    },
    {
      slug: 'f3_partial_deriv', name: 'Partial derivatives', tier: 4, prereqs: ['f2_power_rule'],
      rule: 'To find ∂f/∂x, differentiate with respect to x while treating all other variables as constants.',
      hint: 'Treat y as a constant when differentiating with respect to x.',
      gen: (a, b) => [`For f(x, y) = ${a}x²y + ${b}y³, find ∂f/∂x at (2, 3).`, 12 * a, `∂f/∂x = ${2 * a}xy. At (2, 3): ${2 * a}(2)(3) = ${12 * a}.`]
    },
    {
      slug: 'f3_gradient', name: 'Gradient & directional derivative', tier: 4, prereqs: ['f3_partial_deriv', 'f2_vectors'],
      rule: 'The gradient ∇f = (∂f/∂x, ∂f/∂y) points in the direction of steepest ascent; its squared norm is (∂f/∂x)² + (∂f/∂y)².',
      hint: 'Compute both partial derivatives at the point, then sum their squares.',
      gen: (a, b) => [`For f(x, y) = ${a}x + ${b}y², find ‖∇f(1, 1)‖².`, a * a + 4 * b * b, `∇f = (${a}, ${2 * b}y). At (1, 1): ${a}² + (${2 * b})² = ${a * a + 4 * b * b}.`]
    },
    {
      slug: 'f3_double_int', name: 'Double integrals over rectangles', tier: 4, prereqs: ['f3_def_integrals', 'f3_partial_deriv'],
      rule: 'Integrate iteratively: first with respect to the inner variable, then the outer variable (Fubini’s theorem).',
      hint: '∫₀^a ∫₀^b (x + y) dy dx splits into independent pieces.',
      gen: (a, b) => [`Evaluate ∫₀^${a} ∫₀^${b} 2xy dy dx.`, (a * a * b * b) / 2, `Inner: x·[y²]₀^${b} = ${b * b}x. Outer: ${b * b}[x²/2]₀^${a} = ${fmt((a * a * b * b) / 2)}.`]
    },
    {
      slug: 'f3_lagrange', name: 'Constrained optimisation', tier: 5, prereqs: ['f3_optimisation', 'f3_gradient'],
      rule: 'To maximise xy subject to ax + by = C, set the contributions equal: ax = by = C/2.',
      hint: 'By symmetry/Lagrange multipliers, x = C/(2a) and y = C/(2b).',
      gen: (a, b) => [`Maximise xy subject to x + y = ${2 * b} (with x, y > 0). Find the maximum value of xy.`, b * b, `Maximum occurs at x = y = ${b}, giving xy = ${b * b}.`]
    },
    {
      slug: 'f3_implicit_diff', name: 'Implicit differentiation', tier: 4, prereqs: ['f3_chain_rule'],
      rule: 'Differentiate both sides with respect to x, multiplying by dy/dx whenever differentiating y.',
      hint: 'For x² + y² = r², dy/dx = −x/y.',
      gen: (a, b) => [`On the circle x² + y² = ${a * a + b * b}, find the slope dy/dx at (${a}, ${b}).`, -a / b, `2x + 2y(dy/dx) = 0 ⇒ dy/dx = −x/y = −${frac(a, b)}.`]
    }
  ]);

  addBatch(1, 'Differential Equations', [
    {
      slug: 'f3_separable_ode', name: 'Separable differential equations', tier: 4, prereqs: ['f3_ode', 'f3_def_integrals'],
      rule: 'Separate variables as g(y) dy = f(x) dx and integrate both sides.',
      hint: 'For dy/dx = 2xy with y(0) = c, y(x) = c·e^(x²).',
      gen: (a, b) => [`Solve dy/dx = ${a}/y with y(0) = ${b} (y > 0). Find y(2)² .`, b * b + 4 * a, `∫ y dy = ∫ ${a} dx ⇒ ½y² = ${a}x + ½(${b}²). At x = 2: y² = ${b * b + 4 * a}.`]
    },
    {
      slug: 'f3_equilibrium', name: 'Equilibrium solutions & stability', tier: 4, prereqs: ['f3_ode'],
      rule: 'Equilibria occur where dy/dt = 0. An equilibrium y* is stable if f′(y*) < 0.',
      hint: 'Set dy/dt = 0 and solve for y.',
      gen: (a, b) => [`Find the equilibrium value y* of dy/dt = ${b} − ${a}y.`, b / a, `Set ${b} − ${a}y = 0 ⇒ y* = ${frac(b, a)}.`]
    },
    {
      slug: 'f3_logistic', name: 'Logistic growth carrying capacity', tier: 4, prereqs: ['f3_equilibrium'],
      rule: 'In dy/dt = ry(1 − y/K), the population grows fastest at y = K/2 and levels off at carrying capacity K.',
      hint: 'Factor out y to identify K where dy/dt = 0.',
      gen: (a, b) => [`A population follows dy/dt = ${a}y − (1/${b})y². At what population size y is growth fastest?`, a * b / 2, `Carrying capacity K = ${a * b}. Growth is fastest at K/2 = ${fmt(a * b / 2)}.`]
    },
    {
      slug: 'f3_euler_method', name: 'Euler’s numerical method', tier: 4, prereqs: ['f3_ode'],
      rule: 'Approximate solutions step-by-step: y_{n+1} = y_n + h · f(t_n, y_n).',
      hint: 'Apply one step: y₁ = y₀ + h·f(t₀, y₀).',
      gen: (a, b) => [`For y′ = x + y with y(0) = ${b}, use Euler’s method with step h = 1/${a} to find y(1/${a}).`, b + b / a, `y₁ = ${b} + (1/${a})(0 + ${b}) = ${frac(b * (a + 1), a)}.`]
    }
  ]);

  addBatch(1, 'Linear Algebra', [
    {
      slug: 'f3_mat_mul', name: 'Matrix multiplication', tier: 3, prereqs: ['f2_vectors', 'f3_determinants'], visual: 'matrix',
      rule: 'Entry (i, j) of AB is the dot product of row i of A with column j of B.',
      hint: 'Take the dot product of row 1 of A and column 1 of B.',
      gen: (a, b) => [`Let A = [[${a}, 1], [0, 2]] and B = [[3, 0], [${b}, 1]]. Find the top-left entry of AB.`, 3 * a + b, `Row 1 · Col 1 = ${a}(3) + 1(${b}) = ${3 * a + b}.`]
    },
    {
      slug: 'f3_mat_trace', name: 'Matrix trace', tier: 3, prereqs: ['f3_determinants'],
      rule: 'The trace tr(A) is the sum of the main diagonal entries, and equals the sum of the eigenvalues.',
      hint: 'Add the diagonal entries a₁₁ + a₂₂.',
      gen: (a, b) => [`Find the trace of A = [[${a}, ${b}], [−${b}, ${2 * b}]].`, a + 2 * b, `tr(A) = ${a} + ${2 * b} = ${a + 2 * b}.`]
    },
    {
      slug: 'f3_mat_inv', name: 'Inverse of a 2 × 2 matrix', tier: 3, prereqs: ['f3_determinants'], visual: 'matrix',
      rule: 'For A = [[a, b], [c, d]] with det(A) ≠ 0, A⁻¹ = (1/det A) [[d, −b], [−c, a]].',
      hint: 'Top-left entry of A⁻¹ is d / (ad − bc).',
      gen: (a, b) => [`Let A = [[${a}, 1], [1, ${b}]]. Find the top-left entry of A⁻¹.`, b / (a * b - 1), `det(A) = ${a * b - 1}, so (A⁻¹)₁₁ = ${frac(b, a * b - 1)}.`]
    },
    {
      slug: 'f3_eigenvalues', name: 'Eigenvalues of 2 × 2 matrices', tier: 4, prereqs: ['f3_mat_trace', 'f3_determinants', 'f2_quadratics'], visual: 'matrix',
      rule: 'Eigenvalues satisfy λ² − tr(A)λ + det(A) = 0. For triangular matrices, eigenvalues are the diagonal entries.',
      hint: 'Solve det(A − λI) = 0.',
      gen: (a, b) => [`Find the larger eigenvalue of the upper-triangular matrix [[${a}, 7], [0, ${b}]].`, b, `For a triangular matrix the eigenvalues are the diagonal entries ${a} and ${b}. Larger is ${b}.`]
    },
    {
      slug: 'f3_eigenvectors', name: 'Eigenvalue sum & product', tier: 4, prereqs: ['f3_eigenvalues'],
      rule: 'The product of all eigenvalues equals det(A), and their sum equals tr(A).',
      hint: 'Product of eigenvalues = det(A).',
      gen: (a, b) => [`A 2 × 2 matrix has trace ${a + b} and determinant ${a * b}. Find the smaller eigenvalue.`, a, `λ² − ${a + b}λ + ${a * b} = (λ − ${a})(λ − ${b}) = 0. Smaller eigenvalue is ${a}.`]
    },
    {
      slug: 'f3_linear_sys', name: 'Cramer’s rule & 2×2 systems', tier: 3, prereqs: ['f3_determinants'],
      rule: 'Solve linear systems via elimination or Cramer’s rule: x = det(A_x)/det(A).',
      hint: 'Add or subtract the two equations to eliminate y.',
      gen: (a, b) => [`Solve x + y = ${a + b} and x − y = ${b - a}. Find x.`, b, `Add the equations: 2x = ${2 * b}, so x = ${b}.`]
    },
    {
      slug: 'f3_det_area', name: 'Determinants as area scaling', tier: 3, prereqs: ['f3_determinants'], visual: 'matrix',
      rule: 'A linear transformation with matrix A scales 2D areas by |det(A)|.',
      hint: 'Multiply the original area by |det(A)|.',
      gen: (a, b) => [`A region of area 4 is transformed by [[${a}, 0], [2, ${b}]]. Find the new area.`, 4 * a * b, `|det(A)| = ${a * b}. New area = 4 × ${a * b} = ${4 * a * b}.`]
    },
    {
      slug: 'f3_quad_form', name: 'Quadratic forms & positive definiteness', tier: 5, prereqs: ['f3_eigenvalues', 'f3_mat_mul'],
      rule: 'A symmetric matrix A = [[a, b], [b, c]] is positive definite iff a > 0 and det(A) = ac − b² > 0. The quadratic form is xᵀAx.',
      hint: 'Evaluate ax₁² + 2bx₁x₂ + cx₂².',
      gen: (a, b) => [`For A = [[${a}, 1], [1, ${b}]] and x = (1, 2)ᵀ, compute xᵀAx.`, a + 4 + 4 * b, `${a}(1)² + 2(1)(1)(2) + ${b}(2)² = ${a + 4 + 4 * b}.`]
    }
  ]);

  // Additional Foundations II & III bridge lessons (Discrete & Numerical)
  addBatch(1, 'Discrete Maths & Logic', [
    {
      slug: 'f3_modular', name: 'Modular arithmetic', tier: 2, prereqs: ['f2_poly_rem'],
      rule: 'a ≡ b (mod m) means a and b leave the same remainder when divided by m.',
      hint: 'Reduce each factor modulo m before multiplying.',
      gen: (a, b) => [`Find the remainder when ${a * b + a} is divided by ${b}.`, a, `${a * b} is a multiple of ${b}, leaving remainder ${a}.`]
    },
    {
      slug: 'f3_recurrence', name: 'Linear recurrences', tier: 3, prereqs: ['f3_arith_seq'],
      rule: 'Compute terms iteratively from base cases using the recurrence rule.',
      hint: 'Compute x₁, then x₂, then x₃.',
      gen: (a, b) => [`Given x₀ = ${a} and x_{n+1} = 2x_n + ${b}, find x₂.`, 4 * a + 3 * b, `x₁ = ${2 * a + b}, x₂ = 2(${2 * a + b}) + ${b} = ${4 * a + 3 * b}.`]
    },
    {
      slug: 'f3_graph_edges', name: 'Complete graphs & handshaking lemma', tier: 3, prereqs: ['p_combinations'],
      rule: 'In any undirected graph, the sum of vertex degrees equals 2|E|. A complete graph Kₙ has n(n−1)/2 edges.',
      hint: 'Sum of degrees = 2 × number of edges.',
      gen: (a, b) => [`A graph has ${b} vertices, each of degree ${2 * a}. How many edges does it have?`, a * b, `Sum of degrees = ${2 * a * b}. Divide by 2 to get ${a * b} edges.`]
    },
    {
      slug: 'f3_trees', name: 'Trees & Euler’s formula', tier: 3, prereqs: ['f3_graph_edges'],
      rule: 'Every tree on n vertices has exactly n − 1 edges. A connected planar graph satisfies V − E + F = 2.',
      hint: 'For a forest with k connected components on n vertices, E = n − k.',
      gen: (a, b) => [`A forest on ${b * 2} vertices has ${a} connected components. How many edges does it have?`, 2 * b - a, `Each component loses 1 edge: E = V − k = ${2 * b} − ${a} = ${2 * b - a}.`]
    }
  ]);
})();

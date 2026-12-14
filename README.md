# Forma Maths

[Open the app](https://chad555lon.github.io/MATH-APP/)

An independent, offline-first maths learning PWA featuring **390+ interactive lessons** across four tracks (**Foundations II**, **Foundations III**, **Probability**, and **Statistics**), an adaptive prerequisite knowledge graph, a placement diagnostic, interactive graphs & statistical simulations, and automatic cross-device progress synchronisation.

## Key Features

- **Diagnostic Placement Assessment**: Adaptive staircase placement (full 4-track or single-track) that pinpoints your exact knowledge frontier and credits mastered prerequisites automatically.
- **Adaptive Prerequisite Learning**: Directed acyclic prerequisite graph across all 390+ lessons, spaced-repetition scheduling with forgetting-curve prioritization, implicit review credit for mastered prerequisites, and targeted remediation tips when you struggle.
- **390+ Parametric Lessons**: Nearly 300 Probability & Statistics lessons (combinatorics, Bayes, discrete/continuous RVs, joint distributions, limit theorems, Markov chains, information theory, estimation/MLE, confidence intervals, hypothesis testing, ANOVA, regression, classification, Bayesian updating, causal inference, survival analysis, and time series) plus expanded Foundations II & III.
- **Interactive Graphs & Statistical Simulations Lab**: Embedded interactive visualizers inside lessons plus an 8-studio Lab (Function & Calculus Grapher, 8-Distribution Explorer, Central Limit Theorem Simulator, Law of Large Numbers & Monte Carlo π/Monty Hall, Interactive OLS Regression Studio, Hypothesis Testing & Power Visualizer, Bayesian Beta–Binomial Updating Lab, and Markov Chain Simulator).
- **Automatic Cross-Device Synchronisation**: Conflict-free CRDT progress merging via Private GitHub Gist (with one-click device pairing links), custom HTTPS JSON endpoints, instant cross-tab sync, zero-account compact Sync Codes (`FORMA2:...`), and classic JSON Export/Import.
- **Extra Study Tools**: Interactive Prerequisite Knowledge Map, Unit Search & Filtering, 2-Minute Fluency Sprint, Weak Spots Drill, Built-in Scientific Expression Calculator, Formula & Distribution Reference Sheet, 12-Week Activity Heatmap, 7-Day Review Forecast, Milestones, and Light/Dark Botanical themes.

## Development

Serve this directory locally with `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. No build is required. Update the cache version in `sw.js` when changing cached assets. Existing topic IDs `0..38` are preserved in `topics.js` for backward compatibility with existing backups.

Run `node verify.cjs` with Playwright and Microsoft Edge installed for a local browser smoke test.

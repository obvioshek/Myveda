import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "testing-a-hypothesis",
    name: "The logic of a hypothesis test",
    intro: "Deciding whether a sample result is just chance.",
    before: {
      q: "36 packets average 496 g against a claimed 500 g (σ = 12). Is 4 g short enough to reject the claim at 5%?",
      choices: [
        { label: "No, 4 g is small", reveal: "Relative to the standard error of 2 g, it is 2 standard errors away, beyond 1.96." },
        { label: "Yes, Z = −2", reveal: "Right. |Z| = 2 > 1.96, so H₀ is rejected at 5%." },
      ],
    },
    lead: "H₀: no effect; H₁: an effect. α = P(Type I error). Reject H₀ if the statistic is in the critical region or p < α. Type I: reject a true H₀; Type II: keep a false H₀.",
    check: [
      ask("Rejecting a null hypothesis that is actually true is a…", "Type I error", ["Type II error", "Correct decision", "Sampling frame error"], "Its probability is the level of significance α."),
      ask("The probability of correctly rejecting a false null hypothesis is the…", "Power of the test", ["Level of significance", "p-value", "Confidence coefficient"], "Power = 1 − β."),
      ask("At α = 5% two-tailed, a Z value of 1.5 means…", "Do not reject H₀", ["Reject H₀", "Accept H₁", "Commit a Type I error"], "|1.5| < 1.96, so the result is not significant."),
    ],
    lens: [],
    reflect: "In quality control, which error costs a company more: a Type I or a Type II? Does it depend on the product?",
    summary: {
      points: [
        "Steps: hypotheses, α, test, compare, decide.",
        "Type I (α): reject true H₀.",
        "Type II (β): keep false H₀; power = 1 − β.",
        "Fail to reject ≠ accept.",
      ],
      memory: "Innocent until proven guilty.",
    },
  },
  {
    blockId: "parametric-tests",
    name: "Parametric tests: Z, t, F and ANOVA",
    intro: "Tests that assume normal data.",
    before: {
      q: "You compare mean bills in five stores. Should you run ten separate t-tests?",
      choices: [
        { label: "Yes, every pair", reveal: "Many tests inflate the chance of a false alarm. Use one-way ANOVA." },
        { label: "No, use ANOVA", reveal: "Right. ANOVA tests three or more means at once." },
      ],
    },
    lead: "Z: large n or σ known. t: small n, σ unknown; independent or paired. F: ratio of two variances. ANOVA: three or more means, F = between ÷ within.",
    check: [
      ask("Which test compares means of the same subjects before and after training?", "Paired t-test", ["Independent t-test", "F-test", "Chi-square test"], "The measurements are related, so they are compared pair by pair."),
      ask("Which test is used to compare the means of three or more groups?", "ANOVA", ["Z-test", "Paired t-test", "Sign test"], "ANOVA extends the t-test beyond two groups."),
      ask("A small sample (n = 12) with unknown population SD calls for a…", "t-test", ["Z-test", "F-test", "Runs test"], "The t-distribution handles small samples with σ estimated."),
    ],
    lens: [],
    reflect: "Describe a comparison in your organisation that would need a paired test rather than an independent one.",
    summary: {
      points: [
        "Z: large samples; t: small.",
        "Paired vs independent t-test.",
        "F: compares variances.",
        "ANOVA: ≥ 3 means via F.",
      ],
      memory: "Big Z, small t, spread F, many ANOVA.",
    },
  },
  {
    blockId: "non-parametric-tests",
    name: "Non-parametric tests and chi-square",
    intro: "Tests for ranks, counts and non-normal data.",
    before: {
      q: "Customers rank four flavours. Is a t-test suitable for these ranks?",
      choices: [
        { label: "Yes, they are numbers", reveal: "Ranks are ordinal and not normally distributed. Use a non-parametric test." },
        { label: "No, use a rank test", reveal: "Right. Non-parametric tests suit ranks and counts." },
      ],
    },
    lead: "Non-parametric tests work on ranks, signs or counts. Pairs: Mann–Whitney ↔ independent t; Wilcoxon ↔ paired t; Kruskal–Wallis ↔ ANOVA; Friedman ↔ repeated ANOVA. χ² = Σ(O − E)² ÷ E, expected ≥ 5.",
    check: [
      ask("The non-parametric alternative to the independent-samples t-test is the…", "Mann–Whitney U test", ["Wilcoxon signed-rank test", "Friedman test", "F-test"], "Mann–Whitney compares two unrelated groups using ranks."),
      ask("Kruskal–Wallis H test is the non-parametric counterpart of…", "One-way ANOVA", ["Paired t-test", "Pearson correlation", "Z-test"], "It compares three or more independent groups."),
      ask("Which is a condition for applying the chi-square test?", "Expected frequency of at least 5 in each cell", ["Data must be in percentages, not counts", "The population must be normally distributed", "The sample size must be below 10"], "Small expected counts make chi-square unreliable; use Fisher’s exact test instead."),
    ],
    lens: [],
    reflect: "Customer satisfaction is often measured on a 1–5 scale. Would you analyse it with parametric or non-parametric tests? Defend your choice.",
    summary: {
      points: [
        "For ordinal, skewed or small data.",
        "Mann–Whitney, Wilcoxon, Kruskal–Wallis, Friedman, sign, runs.",
        "χ² = Σ(O − E)² ÷ E; expected ≥ 5.",
        "Less power when data are truly normal.",
      ],
      memory: "Ranks and counts: no normality needed.",
    },
  },
];

export default lessons;

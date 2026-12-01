from h import *

z = (496 - 500) / (12 / 36 ** 0.5)
assert z == -2
# chi-square: 200 customers, 4 flavours, expected 50 each
obs = [62, 48, 40, 50]
chi = sum((o - 50) ** 2 / 50 for o in obs)
close(chi, 4.96, 1e-9)

CHAPTER = chapter(
    "hypothesis-testing", "Hypothesis Testing",
    "How a sample is used to test a claim about a population: the steps and the two kinds of error, the parametric tests (Z, t, F and ANOVA), and the non-parametric tests used when their assumptions fail.",
    "inference",
    [
        concept(
            "testing-a-hypothesis", "The logic of a hypothesis test",
            why("A biscuit maker claims its packets weigh 500 g on average. An inspector weighs 36 packets and finds an average of 496 g. Is the maker cheating, or is 4 g just the luck of the sample?"),
            defn("A hypothesis test is a procedure for deciding whether a sample result differs from a stated claim by more than chance alone can reasonably explain.",
                 "A test of hypothesis is a statistical procedure for deciding, on the basis of sample evidence, whether to reject a null hypothesis H₀ (a statement of no difference or no effect, such as μ = 500 g) in favour of an alternative hypothesis H₁. The level of significance α is the probability of rejecting H₀ when it is true (usually 5% or 1%), and H₀ is rejected when the test statistic falls in the critical region or, equivalently, when the p-value is below α."),
            ol([
                "State H₀ and H₁.",
                "Choose α, say 5%.",
                "Choose the test and compute the statistic.",
                "Compare with the critical value (or the p-value with α).",
                "Decide: reject H₀ or fail to reject it, and state what it means.",
            ]),
            b("Worked example.", f"H₀: μ = 500 g. σ = 12 g, n = 36. Z = (496 − 500) ÷ (12 ÷ √36) = −4 ÷ 2 = <b>{z:.0f}</b>. At 5% (two-tailed), the critical values are ±1.96. Since |−2| &gt; 1.96, reject H₀: the shortfall is unlikely to be chance."),
            table("Two kinds of error", ["", "H₀ true", "H₀ false"], [
                ["Reject H₀", "Type I error (α)", "Correct decision (power = 1 − β)"],
                ["Do not reject H₀", "Correct decision", "Type II error (β)"],
            ]),
            mix("Don’t say “accept H₀”.", "Failing to reject H₀ means the evidence is not strong enough, not that H₀ is proven. Absence of evidence is not evidence of absence."),
            b("Where it breaks.", "With a huge sample, tiny, unimportant differences become “significant”. A p-value says nothing about how large or important an effect is."),
            b("For exams.", "Type I = rejecting a true H₀ (false alarm); Type II = not rejecting a false H₀ (missed detection). Lowering α raises β for a given sample size."),
            cue("Assume no effect; reject only if the data make that very unlikely."),
            deeper(
                b("One-tailed or two?", "If the inspector only cares about underweight packets, H₁: μ &lt; 500 is one-tailed, with a critical value of −1.645 at 5%. Choose the tail before seeing the data."),
                b("A decision.", "A drug test can be set at α = 1% or 5%. Which mistake is worse here, approving a useless drug or rejecting a useful one, and which α would you choose?"),
            ),
            lesson=L(
                "Deciding whether a sample result is just chance.",
                ("36 packets average 496 g against a claimed 500 g (σ = 12). Is 4 g short enough to reject the claim at 5%?",
                 ("No, 4 g is small", "Relative to the standard error of 2 g, it is 2 standard errors away, beyond 1.96."),
                 ("Yes, Z = −2", "Right. |Z| = 2 > 1.96, so H₀ is rejected at 5%.")),
                "H₀: no effect; H₁: an effect. α = P(Type I error). Reject H₀ if the statistic is in the critical region or p < α. Type I: reject a true H₀; Type II: keep a false H₀.",
                [
                    ("Rejecting a null hypothesis that is actually true is a…", "Type I error", ["Type II error", "Correct decision", "Sampling frame error"],
                     "Its probability is the level of significance α."),
                    ("The probability of correctly rejecting a false null hypothesis is the…", "Power of the test", ["Level of significance", "p-value", "Confidence coefficient"],
                     "Power = 1 − β."),
                    ("At α = 5% two-tailed, a Z value of 1.5 means…", "Do not reject H₀", ["Reject H₀", "Accept H₁", "Commit a Type I error"],
                     "|1.5| < 1.96, so the result is not significant."),
                ],
                "In quality control, which error costs a company more: a Type I or a Type II? Does it depend on the product?",
                ["Steps: hypotheses, α, test, compare, decide.", "Type I (α): reject true H₀.", "Type II (β): keep false H₀; power = 1 − β.", "Fail to reject ≠ accept."],
                "Innocent until proven guilty.",
            ),
        ),
        concept(
            "parametric-tests", "Parametric tests: Z, t, F and ANOVA",
            why("A retailer wants to compare the average bill in two stores, then in five stores, and check whether one store’s sales vary more than another’s. Each question has its own test."),
            defn("Parametric tests are tests about population parameters, such as means and variances, that assume the data come from a population of known form, usually normal.",
                 "Parametric tests are significance tests of population parameters that assume a specified population distribution, usually normal, and data measured on an interval or ratio scale. The Z-test compares means when σ is known or the sample is large (n ≥ 30); the t-test (Student, W. S. Gosset) compares means when σ is unknown, chiefly in small samples (n &lt; 30); the F-test compares two variances (F = larger variance ÷ smaller variance); and analysis of variance, ANOVA (R. A. Fisher), compares three or more means using F = variance between groups ÷ variance within groups."),
            table("Choosing a parametric test", ["Question", "Test"], [
                ["One mean, large sample or σ known", "Z-test"],
                ["One mean, small sample, σ unknown", "One-sample t-test"],
                ["Two unrelated groups", "Independent (two-sample) t-test"],
                ["Same subjects before and after", "Paired t-test"],
                ["Two variances", "F-test"],
                ["Three or more means, one factor", "One-way ANOVA"],
                ["Two factors at once", "Two-way ANOVA"],
            ]),
            b("Example.", "Ten salespeople are tested before and after a training course. Because the same people are measured twice, a paired t-test is right; an independent t-test would ignore the pairing and lose power."),
            mix("Don’t run many t-tests instead of one ANOVA.", "Comparing five stores two at a time means ten t-tests; at 5% each, the chance of at least one false alarm rises to about 40%. ANOVA tests all five means at once."),
            b("Where it breaks.", "These tests assume normality (or large samples), interval data and, for t and ANOVA, roughly equal variances. Skewed data or ranks call for non-parametric tests."),
            b("For exams.", "Z for large samples, t for small. Paired t for related samples; independent t for unrelated. ANOVA extends the t-test to three or more groups using the F-statistic."),
            cue("Big sample: Z. Small: t. Spreads: F. Many means: ANOVA."),
            deeper(
                b("Degrees of freedom.", "The t-distribution is flatter than the normal for small samples and approaches it as degrees of freedom (n − 1) rise. That is why critical t-values are larger than 1.96 for small n."),
                b("A decision.", "ANOVA shows the five stores’ mean bills differ significantly. What does it not tell you, and what would you do next?"),
            ),
            lesson=L(
                "Tests that assume normal data.",
                ("You compare mean bills in five stores. Should you run ten separate t-tests?",
                 ("Yes, every pair", "Many tests inflate the chance of a false alarm. Use one-way ANOVA."),
                 ("No, use ANOVA", "Right. ANOVA tests three or more means at once.")),
                "Z: large n or σ known. t: small n, σ unknown; independent or paired. F: ratio of two variances. ANOVA: three or more means, F = between ÷ within.",
                [
                    ("Which test compares means of the same subjects before and after training?", "Paired t-test", ["Independent t-test", "F-test", "Chi-square test"],
                     "The measurements are related, so they are compared pair by pair."),
                    ("Which test is used to compare the means of three or more groups?", "ANOVA", ["Z-test", "Paired t-test", "Sign test"],
                     "ANOVA extends the t-test beyond two groups."),
                    ("A small sample (n = 12) with unknown population SD calls for a…", "t-test", ["Z-test", "F-test", "Runs test"],
                     "The t-distribution handles small samples with σ estimated."),
                ],
                "Describe a comparison in your organisation that would need a paired test rather than an independent one.",
                ["Z: large samples; t: small.", "Paired vs independent t-test.", "F: compares variances.", "ANOVA: ≥ 3 means via F."],
                "Big Z, small t, spread F, many ANOVA.",
            ),
        ),
        concept(
            "non-parametric-tests", "Non-parametric tests and chi-square",
            why("Customers rank four flavours of ice cream from favourite to least liked. The data are ranks, not measurements, and are far from normal. A t-test would be wrong; a different family of tests is needed."),
            defn("Non-parametric tests are tests that make few or no assumptions about the shape of the population and work with ranks, signs or counts instead of the measured values themselves.",
                 "Non-parametric (distribution-free) tests are significance tests that do not assume a particular form of population distribution and are used for nominal or ordinal data, markedly skewed distributions or small samples. The chi-square test, χ² = Σ(O − E)² ÷ E, compares observed (O) with expected (E) frequencies to test goodness of fit or the independence of attributes."),
            table("Parametric tests and their non-parametric alternatives", ["Parametric", "Non-parametric alternative", "Situation"], [
                ["Independent t-test", "Mann–Whitney U test", "Two unrelated groups"],
                ["Paired t-test", "Wilcoxon signed-rank test", "Two related samples"],
                ["One-way ANOVA", "Kruskal–Wallis H test", "Three or more unrelated groups"],
                ["Repeated-measures ANOVA", "Friedman test", "Three or more related samples"],
                ["Pearson correlation", "Spearman rank correlation", "Association of ranks"],
                ["One-sample t-test", "Sign test", "Median of one sample"],
            ]),
            b("Chi-square example.", f"200 customers choose among four flavours; if all are equally liked, 50 each are expected. Observed: 62, 48, 40, 50. χ² = (12² + 2² + 10² + 0²) ÷ 50 = {chi:.2f}. With 3 degrees of freedom the 5% critical value is 7.81, so the preference is not significant."),
            p("Chi-square conditions: a random sample, independent observations, data as frequencies (not percentages), and expected frequency of at least 5 in each cell. With smaller expected counts in a 2 × 2 table, use Fisher’s exact test. The runs test checks randomness of a sequence; the Kolmogorov–Smirnov test compares whole distributions."),
            mix("Don’t think non-parametric means assumption-free.", "These tests still need random, independent observations. They just don’t assume a normal distribution."),
            b("Where it breaks.", "When the data really are normal, non-parametric tests have less power: they need bigger samples to detect the same effect."),
            b("For exams.", "Learn the pairs: Mann–Whitney ↔ independent t; Wilcoxon ↔ paired t; Kruskal–Wallis ↔ one-way ANOVA; Friedman ↔ repeated-measures ANOVA. Chi-square needs expected frequency ≥ 5."),
            cue("Ranks and counts: go non-parametric."),
            deeper(
                b("Chi-square for independence.", "A 2 × 3 table of gender against preferred brand tests whether the two are related. Expected count in each cell = row total × column total ÷ grand total; degrees of freedom = (rows − 1)(columns − 1)."),
                b("A decision.", "A 2 × 2 table has an expected count of 3 in one cell. What test would you use, and why not chi-square?"),
            ),
            lesson=L(
                "Tests for ranks, counts and non-normal data.",
                ("Customers rank four flavours. Is a t-test suitable for these ranks?",
                 ("Yes, they are numbers", "Ranks are ordinal and not normally distributed. Use a non-parametric test."),
                 ("No, use a rank test", "Right. Non-parametric tests suit ranks and counts.")),
                "Non-parametric tests work on ranks, signs or counts. Pairs: Mann–Whitney ↔ independent t; Wilcoxon ↔ paired t; Kruskal–Wallis ↔ ANOVA; Friedman ↔ repeated ANOVA. χ² = Σ(O − E)² ÷ E, expected ≥ 5.",
                [
                    ("The non-parametric alternative to the independent-samples t-test is the…", "Mann–Whitney U test", ["Wilcoxon signed-rank test", "Friedman test", "F-test"],
                     "Mann–Whitney compares two unrelated groups using ranks."),
                    ("Kruskal–Wallis H test is the non-parametric counterpart of…", "One-way ANOVA", ["Paired t-test", "Pearson correlation", "Z-test"],
                     "It compares three or more independent groups."),
                    ("Which is a condition for applying the chi-square test?", "Expected frequency of at least 5 in each cell", ["Data must be percentages", "Population must be normal", "Sample size below 10"],
                     "Small expected counts make chi-square unreliable; use Fisher’s exact test instead."),
                ],
                "Customer satisfaction is often measured on a 1–5 scale. Would you analyse it with parametric or non-parametric tests? Defend your choice.",
                ["For ordinal, skewed or small data.", "Mann–Whitney, Wilcoxon, Kruskal–Wallis, Friedman, sign, runs.", "χ² = Σ(O − E)² ÷ E; expected ≥ 5.", "Less power when data are truly normal."],
                "Ranks and counts: no normality needed.",
            ),
        ),
    ],
)

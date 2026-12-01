from h import *

a = [2, 4, 6, 8, 10]
m = sum(a) / 5
assert m == 6
rng = max(a) - min(a)
assert rng == 8
coef_range = (10 - 2) / (10 + 2)
close(coef_range, 0.667, 0.001)
md = sum(abs(x - m) for x in a) / 5
assert md == 2.4
var = sum((x - m) ** 2 for x in a) / 5
assert var == 8
sd = var ** 0.5
close(sd, 2.83, 0.01)
q1, q3 = 20, 40
qd = (q3 - q1) / 2
assert qd == 10
cqd = (q3 - q1) / (q3 + q1)
close(cqd, 0.333, 0.001)
cv_a = 10 / 50 * 100
cv_b = 6 / 40 * 100
assert cv_a == 20 and cv_b == 15

# Combined SD of two groups
n1, m1, s1, n2, m2, s2 = 50, 60, 8, 50, 70, 6
mc = (n1 * m1 + n2 * m2) / (n1 + n2)
assert mc == 65
var_c = (n1 * (s1 ** 2 + (m1 - mc) ** 2) + n2 * (s2 ** 2 + (m2 - mc) ** 2)) / (n1 + n2)
assert var_c == 75
sd_c = var_c ** 0.5
close(sd_c, 8.66, 0.01)

CHAPTER = chapter(
    "measures-of-dispersion", "Measures of Dispersion",
    "How spread out data are around their average: range and quartile deviation, mean deviation, variance and standard deviation, and the coefficient of variation for comparing spreads.",
    "describing",
    [
        concept(
            "range-and-quartile-deviation", "Range and quartile deviation",
            why("Two machines both fill 500 g packets on average. One fills between 498 and 502 g; the other between 470 and 530 g. The average hides the difference that matters most to a quality manager."),
            defn("Dispersion is the extent to which values are spread around their average. The range is the gap between the largest and smallest values, and the quartile deviation is half the spread of the middle 50% of the values.",
                 "The range is the absolute measure of dispersion given by the difference between the largest (L) and smallest (S) values, R = L − S, and its relative form is the coefficient of range, (L − S) ÷ (L + S). The quartile deviation, or semi-interquartile range, is half the interquartile range Q₃ − Q₁, that is QD = (Q₃ − Q₁) ÷ 2, and its relative form is the coefficient of QD, (Q₃ − Q₁) ÷ (Q₃ + Q₁)."),
            b("Range.", f"For 2, 4, 6, 8 and 10, R = 10 − 2 = {rng}; coefficient of range = 8 ÷ 12 = {coef_range:.3f}."),
            b("Quartile deviation.", f"If Q₁ = 20 and Q₃ = 40, IQR = 20, QD = {qd:.0f}, and coefficient of QD = 20 ÷ 60 = {cqd:.3f}. Q₁ is the (n + 1) ÷ 4-th item and Q₃ the 3(n + 1) ÷ 4-th item of the sorted data."),
            p("A <b>percentile range</b>, such as P₉₀ − P₁₀, measures the spread of the central 80% and is used in income and test-score data."),
            mix("Don’t confuse the interquartile range with the quartile deviation.", "IQR is Q₃ − Q₁. QD is half of it. Exams test this one-word difference."),
            b("Where it breaks.", "The range depends on just two values, both possibly freaks. QD ignores the outer half of the data altogether."),
            b("For exams.", "Range: simplest, most affected by extremes. QD: not affected by extremes, best for open-ended distributions. Relative measures (coefficients) have no units."),
            cue("Range: ends. QD: half the middle half."),
            deeper(
                b("Box plots.", "A box plot draws Q₁, the median and Q₃ as a box with whiskers to the extremes. Values beyond 1.5 × IQR from the box are usually flagged as outliers."),
                b("A decision.", "Delivery times have a range of 2 to 90 minutes but an IQR of 25 to 40 minutes. Which figure would you quote to customers, and why?"),
            ),
            lesson=L(
                "Spread measured from the ends, and from the middle half.",
                ("Two machines average 500 g. One ranges 498–502 g, the other 470–530 g. Are they equally good?",
                 ("Yes, same average", "The average hides the spread, which is what quality depends on."),
                 ("No, the first is tighter", "Right. Its range is 4 g against 60 g.")),
                "Range = L − S; coefficient = (L − S) ÷ (L + S). IQR = Q₃ − Q₁; QD = (Q₃ − Q₁) ÷ 2; coefficient of QD = (Q₃ − Q₁) ÷ (Q₃ + Q₁).",
                [
                    ("Which measure of dispersion depends only on the largest and smallest values?", "Range", ["Standard deviation", "Mean deviation", "Quartile deviation"],
                     "Range = L − S, so it ignores everything in between."),
                    ("Q₁ = 30 and Q₃ = 50. The quartile deviation is…", "10", ["20", "40", "0.25"],
                     "(50 − 30) ÷ 2 = 10. 20 is the interquartile range; 0.25 is the coefficient of QD."),
                    ("Largest value 60, smallest 20. The coefficient of range is…", "0.5", ["40", "2", "0.33"],
                     "(60 − 20) ÷ (60 + 20) = 40 ÷ 80 = 0.5."),
                ],
                "Why might a quartile-based measure suit salary data better than the range?",
                ["Range = L − S.", "IQR = Q₃ − Q₁; QD = IQR ÷ 2.", "Coefficients are unit-free.", "QD ignores extremes; range is ruled by them."],
                "Ends for range; middle half for QD.",
            ),
        ),
        concept(
            "mean-deviation-and-standard-deviation", "Mean deviation, variance and standard deviation",
            why("A cricket selector wants to know which batsman scores most consistently. Range and quartiles use only a few scores. She needs a measure built from every innings."),
            defn("Mean deviation is the average distance of the values from their average, ignoring signs; variance is the average of the squared distances from the mean, and standard deviation is the square root of the variance.",
                 "Mean deviation is the arithmetic mean of the absolute deviations of the observations from a central value A (the mean, median or mode): MD = Σ|x − A| ÷ n. Variance is the arithmetic mean of the squared deviations of the observations from their arithmetic mean, σ² = Σ(x − x̄)² ÷ n, and the standard deviation, a term introduced by Karl Pearson, is its positive square root, σ = √[Σ(x − x̄)² ÷ n]."),
            table("Working for 2, 4, 6, 8, 10 (mean 6)", ["x", "x − x̄", "|x − x̄|", "(x − x̄)²"], [
                [str(x), num(x - m, 0), num(abs(x - m), 0), num((x - m) ** 2, 0)] for x in a
            ] + [["<b>Total</b>", "0", "12", "40"]]),
            p(f"MD about the mean = 12 ÷ 5 = <b>{md}</b>. Variance = 40 ÷ 5 = <b>{var:.0f}</b>. Standard deviation = √8 = <b>{sd:.2f}</b>."),
            eq("For a normal distribution, QD : MD : SD ≈ 10 : 12 : 15 (QD ≈ ⅔σ, MD ≈ ⅘σ)"),
            table("Three measures compared", ["Feature", "QD", "MD", "SD"], [
                ["Values used", "Middle 50%", "All", "All"],
                ["Effect of extremes", "None", "Moderate", "Large (squares them)"],
                ["Algebraic use", "Poor", "Poor (ignores signs)", "Good: combined SD, tests, regression"],
            ]),
            table("Formulas for different series", ["Measure", "Individual", "Discrete / continuous"], [["Mean deviation", "Σ|x − A| ÷ N", "Σf|x − A| ÷ Σf (m for mid-points)"], ["Variance", "Σ(x − x̄)² ÷ N", "Σf(x − x̄)² ÷ Σf; by step deviations [Σfd′² ÷ N − (Σfd′ ÷ N)²] × i²"], ["Standard deviation", "√variance", "√variance"]]),
            p(f"<b>Combined SD.</b> Two sections of 50 students score a mean of 60 (SD 8) and 70 (SD 6). The combined mean is 65. Combined variance = [50(8² + 5²) + 50(6² + 5²)] ÷ 100 = {var_c:.0f}, so the combined SD is √{var_c:.0f} = {sd_c:.2f}, larger than either group’s SD because the two means differ."),
            mix("Don’t write QD = ⅔ MD.", "Some notes give that. From QD : MD : SD ≈ 10 : 12 : 15, QD ≈ ⅚ MD and QD ≈ ⅔ SD, while MD ≈ ⅘ SD. These hold only for normal or near-normal data."),
            mix("Don’t compare variances in different units directly.", "Variance is in squared units (rupees²). Standard deviation is back in the original units, which is why it is reported."),
            b("Where it breaks.", "SD gives great weight to extreme values because it squares deviations. For heavily skewed data, QD or MD may describe the typical spread better."),
            b("For exams.", "SD is the most widely used measure; it is unaffected by a change of origin (adding a constant) but affected by a change of scale (multiplying by a constant). MD is least when taken about the median."),
            cue("Square the gaps, average them, take the root."),
            deeper(
                b("Combined SD.", "For two groups, σ₁₂ = √{[n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)] ÷ (n₁ + n₂)}, where d is each group’s mean minus the combined mean. The extra d² terms add the spread between the groups."),
                b("A decision.", "Two suppliers deliver on average in 5 days; one with SD 0.5 days, the other with SD 2 days. Which would you choose for a just-in-time line, and what would you be willing to pay for it?"),
            ),
            lesson=L(
                "Measuring spread from every value.",
                ("Adding ₹1,000 to every salary in a firm: does the standard deviation change?",
                 ("Yes, it rises", "Every value shifts by the same amount, so the gaps from the mean do not change."),
                 ("No, it stays the same", "Right. SD is unaffected by a change of origin.")),
                "MD = Σ|x − A| ÷ n. Variance = Σ(x − x̄)² ÷ n; SD = √variance. QD : MD : SD ≈ 10 : 12 : 15. SD is unaffected by change of origin, affected by change of scale.",
                [
                    ("For the values 1, 3, 5 (mean 3), the variance is…", "8/3 ≈ 2.67", ["2", "1.63", "8"],
                     "(4 + 0 + 4) ÷ 3 = 8/3. 1.63 is the SD; 8 is the sum of squares."),
                    ("If every value is multiplied by 3, the standard deviation is…", "Multiplied by 3", ["Unchanged", "Multiplied by 9", "Increased by 3"],
                     "SD changes with scale. Variance would be multiplied by 9."),
                    ("For a normal distribution with SD 15, the quartile deviation is about…", "10", ["12", "15", "22.5"],
                     "QD ≈ ⅔ × SD = 10. 12 is the mean deviation."),
                ],
                "In your own work or studies, where would knowing the spread matter more than knowing the average?",
                ["MD = Σ|x − A| ÷ n; least about the median.", "Variance = Σ(x − x̄)² ÷ n; SD = √variance.", "QD : MD : SD ≈ 10 : 12 : 15.", "SD: origin-free, scale-dependent."],
                "Square, average, root.",
            ),
        ),
        concept(
            "coefficient-of-variation", "Coefficient of variation",
            why("Batsman A averages 50 runs with an SD of 10. Batsman B averages 40 with an SD of 6. A has the larger spread, but also the larger average. Which is more consistent?"),
            defn("The coefficient of variation is the standard deviation expressed as a percentage of the mean, so that the spread of data with different averages or units can be compared.",
                 "The coefficient of variation is a relative, unit-free measure of dispersion, introduced by Karl Pearson, that expresses the standard deviation as a percentage of the arithmetic mean: CV = (σ ÷ x̄) × 100, meaningful for data with a positive mean. Of two or more series, the one with the lower CV is the more consistent, stable or uniform."),
            table("Who is more consistent?", ["Batsman", "Mean", "SD", "CV"], [
                ["A", "50", "10", f"{cv_a:.0f}%"],
                ["B", "40", "6", f"{cv_b:.0f}%"],
            ]),
            p("B has the lower CV, so B is more consistent, even though A scores more on average. A selector wanting reliability picks B; one wanting the higher expected score picks A."),
            b("Business use.", "Comparing the variability of monthly sales of a ₹10 crore branch and a ₹1 crore branch, the riskiness of two shares with different average returns, or the consistency of two suppliers’ delivery times."),
            mix("Don’t compare SDs of data with different means or units.", "An SD of ₹1,000 is large for daily wages and tiny for house prices. CV puts both on the same footing."),
            b("Where it breaks.", "CV is unstable when the mean is close to zero and meaningless for data that can be negative, such as profit that swings to losses."),
            b("For exams.", "Lower CV = more consistent. CV is a relative measure; SD is an absolute one."),
            cue("Divide the spread by the average to compare fairly."),
            deeper(
                b("In finance.", "The CV of returns is risk per unit of return. A share with 12% mean return and 18% SD has a CV of 1.5; one with 8% and 10% has 1.25, so it gives less risk per unit of return."),
                b("A decision.", "Branch X’s monthly sales average ₹50 lakh with SD ₹10 lakh; branch Y’s average ₹5 lakh with SD ₹2 lakh. Which branch needs closer attention to stabilise sales?"),
            ),
            lesson=L(
                "Comparing spreads of different sizes.",
                ("A averages 50 runs (SD 10); B averages 40 (SD 6). Is A less consistent just because its SD is larger?",
                 ("Yes, larger SD", "SD must be judged against the mean. Compare CVs: 20% for A, 15% for B."),
                 ("Compare relative spread", "Right. B’s CV is lower, so B is more consistent.")),
                "CV = (σ ÷ x̄) × 100. A unit-free, relative measure. Lower CV means more consistency.",
                [
                    ("The coefficient of variation is…", "SD divided by the mean, × 100", ["Mean divided by SD", "Variance divided by the mean", "Range divided by the mean"],
                     "CV = (σ ÷ x̄) × 100."),
                    ("Mean 80, SD 12. The CV is…", "15%", ["6.67%", "12%", "960%"],
                     "12 ÷ 80 × 100 = 15%."),
                    ("Series P has CV 18% and series Q has CV 25%. Which is more consistent?", "P", ["Q", "Both equally", "Cannot say without the means"],
                     "Lower CV means less relative variation."),
                ],
                "Which two things in a business would you compare using CV rather than SD, and why?",
                ["CV = σ ÷ x̄ × 100.", "Unit-free; compares unlike series.", "Lower CV = more consistent.", "Unreliable when the mean is near zero."],
                "Spread over average: lower is steadier.",
            ),
        ),
    ],
)

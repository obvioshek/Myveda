from h import *

sales = [120, 150, 130, 170, 180]
mean = sum(sales) / len(sales)
assert mean == 150
# weighted mean of marks
marks = [(70, 4), (60, 3), (80, 3)]
wm = sum(m * w for m, w in marks) / sum(w for _, w in marks)
assert wm == 70
# median of wages with one outlier
wages = [12, 14, 15, 16, 18, 20, 95]
w_mean = sum(wages) / 7
assert w_mean == 190 / 7
w_median = sorted(wages)[3]
assert w_median == 16
# empirical relation
mode_est = 3 * 45 - 2 * 50
assert mode_est == 35
# GM of growth factors 1.2 and 1.5
gm_growth = (1.2 * 1.5) ** 0.5
close(gm_growth, 1.3416, 0.0001)
# AM, GM, HM of speeds 40 and 60
am, gm, hm = 50, (40 * 60) ** 0.5, 2 / (1 / 40 + 1 / 60)
close(hm, 48)
close(gm, 48.99, 0.01)
close(am * hm, gm ** 2, 1e-6)

# Grouped data: daily sales of a tea stall over 40 days
classes = [(0, 10, 5), (10, 20, 8), (20, 30, 12), (30, 40, 10), (40, 50, 5)]
N = sum(f for *_, f in classes)
assert N == 40
g_mean = sum((lo + hi) / 2 * f for lo, hi, f in classes) / N
assert g_mean == 25.5
# median class: cumulative frequency first reaches N/2 = 20 in 20-30 (cf before it 13)
g_median = 20 + (N / 2 - 13) / 12 * 10
close(g_median, 25.83, 0.01)
# modal class 20-30: f1 = 12, f0 = 8, f2 = 10
g_mode = 20 + (12 - 8) / (2 * 12 - 8 - 10) * 10
close(g_mode, 26.67, 0.01)
close(3 * g_median - 2 * g_mean, 26.5, 0.01)

CHAPTER = chapter(
    "measures-of-central-tendency", "Measures of Central Tendency",
    "One number that stands for a whole set of data: the arithmetic and weighted means, the median and mode, and the geometric and harmonic means for rates and ratios.",
    "describing",
    [
        concept(
            "arithmetic-and-weighted-mean", "Arithmetic mean and weighted mean",
            why("A tea stall owner sold 120, 150, 130, 170 and 180 cups over five days. Her supplier asks, “How many do you sell a day?” She needs one figure that represents all five."),
            defn("The arithmetic mean is the sum of all the values divided by the number of values; a weighted mean is an average in which each value counts in proportion to the weight, or importance, given to it.",
                 "The arithmetic mean is the measure of central tendency obtained by dividing the sum of the observations by their number: x̄ = Σx ÷ n, or x̄ = Σfx ÷ Σf for a frequency distribution. The weighted mean is an arithmetic mean in which each value x is multiplied by a weight w reflecting its relative importance: x̄<sub>w</sub> = Σwx ÷ Σw."),
            b("Arithmetic mean.", f"(120 + 150 + 130 + 170 + 180) ÷ 5 = 750 ÷ 5 = <b>{mean:.0f} cups</b> a day."),
            b("Weighted mean.", f"A course gives 70 marks in a 4-credit paper, 60 in a 3-credit paper and 80 in a 3-credit paper. Weighted mean = (70×4 + 60×3 + 80×3) ÷ 10 = 700 ÷ 10 = <b>{wm:.0f}</b>. The simple mean, 70, happens to match here, but would not if the 60 carried more credits."),
            table("Properties of the arithmetic mean", ["Property", "Meaning"], [
                ["Uses every value", "Each observation affects it"],
                ["Sum of deviations is zero", "Σ(x − x̄) = 0"],
                ["Least sum of squares", "Σ(x − x̄)² is smaller than for any other value"],
                ["Algebraic", "Combined mean of groups can be calculated from group means"],
                ["Sensitive to extremes", "One very large value pulls it up"],
            ]),
            table("Mean for different kinds of series", ["Series", "Formula"], [["Individual", "x̄ = Σx ÷ N"], ["Discrete (with frequencies)", "x̄ = Σfx ÷ Σf"], ["Continuous (classes)", "x̄ = Σfm ÷ Σf, where m is the mid-point; or by step deviations, x̄ = A + (Σfd′ ÷ Σf) × i, with d′ = (m − A) ÷ i"]]),
            table("Mathematical and positional averages", ["Basis", "Mathematical averages", "Positional averages"], [["Examples", "Arithmetic, geometric and harmonic mean", "Median, quartiles, percentiles, mode"], ["How found", "By formula, using every value", "By position in ordered data, or by frequency"], ["Extreme values", "Strongly affected (AM most)", "Little or not affected"], ["Further algebra", "Usable in variance, correlation, regression", "Not usable"], ["Best for", "Symmetric numeric data", "Skewed, ranked or open-ended data"]]),
            mix("Don’t use a simple mean when items differ in importance.", "Averaging prices of rice and saffron without weighting by quantity bought gives a meaningless “average price”. Price indices use weighted means for this reason."),
            b("Where it breaks.", "Extreme values distort it, and it cannot be found for open-ended classes or for qualitative data such as colours or opinions."),
            b("For exams.", "Mean of a frequency table = Σfx ÷ Σf. Combined mean = (n₁x̄₁ + n₂x̄₂) ÷ (n₁ + n₂)."),
            cue("Add them up, divide by how many; weight what matters more."),
            deeper(
                b("Combined mean.", "A class of 30 averages 60 and another of 20 averages 70. The combined mean is (30×60 + 20×70) ÷ 50 = 64, not 65."),
                b("A decision.", "A retailer’s mean bill is ₹850 but most bills are under ₹500. Should the marketing team plan offers around ₹850? What other average would you look at?"),
            ),
            lesson=L(
                "Adding up and dividing, with or without weights.",
                ("Two classes average 60 (30 students) and 70 (20 students). Is the combined average 65?",
                 ("Yes, halfway", "Only if the classes were equal in size. The larger class pulls the average towards 60."),
                 ("No, it is 64", "Right. (30×60 + 20×70) ÷ 50 = 64.")),
                "Mean = Σx ÷ n. Weighted mean = Σwx ÷ Σw. The mean uses every value, deviations from it sum to zero, and it is pulled by extremes.",
                [
                    ("The sum of deviations of values from their arithmetic mean is always…", "Zero", ["One", "The variance", "Positive"],
                     "Positive and negative deviations cancel exactly."),
                    ("Values 4, 8, 6, 10, 12. The mean is…", "8", ["6", "10", "40"],
                     "40 ÷ 5 = 8."),
                    ("Prices ₹20 (5 kg bought) and ₹30 (15 kg bought). The weighted mean price is…", "₹27.50", ["₹25", "₹50", "₹22.50"],
                     "(20×5 + 30×15) ÷ 20 = 550 ÷ 20 = ₹27.50. ₹25 ignores the quantities."),
                ],
                "Where have you seen an average that misled you because one extreme value pulled it?",
                ["Mean = Σx ÷ n; grouped: Σfx ÷ Σf.", "Weighted mean = Σwx ÷ Σw.", "Σ(x − x̄) = 0.", "Distorted by extreme values."],
                "Sum over count; weight what matters.",
            ),
        ),
        concept(
            "median-and-mode", "Median and mode",
            why(f"Seven workers earn ₹12, 14, 15, 16, 18 and 20 thousand a month, and the owner’s relative on the payroll earns ₹95 thousand. The mean wage is about ₹{w_mean:.1f} thousand, more than six of the seven earn. A better “typical” wage is needed."),
            defn("The median is the middle value of data arranged in order of size; the mode is the value that occurs most often.",
                 "The median is the positional average that divides a series arranged in order of magnitude into two equal parts (the 50th percentile); for n ungrouped values it is the value of the (n + 1) ÷ 2-th item. The mode is the value with the highest frequency; for grouped data, Mode = L + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h, where L is the lower limit of the modal class, f₁, f₀ and f₂ are the frequencies of the modal, preceding and following classes, and h is the class width."),
            b("Median.", f"Sorted wages: 12, 14, 15, 16, 18, 20, 95. The 4th value, <b>₹{w_median} thousand</b>, is the median. The outlier does not move it."),
            b("Mode.", "Shoe sizes sold in a day: 7, 8, 8, 9, 8, 10, 7. Size 8 appears most, so the mode is 8. A shop stocks by mode, not by mean."),
            eq("Empirical relation (moderately skewed data): Mode ≈ 3 Median − 2 Mean"),
            p(f"If the mean is 50 and the median 45, the mode is about 3×45 − 2×50 = <b>{mode_est}</b>. In a symmetric distribution mean = median = mode."),
            table("Choosing an average", ["Average", "Best when", "Weakness"], [
                ["Mean", "Data are symmetric, numeric", "Pulled by extremes"],
                ["Median", "Data are skewed (incomes, house prices)", "Ignores the size of other values"],
                ["Mode", "Most common item matters (sizes, brands)", "May not exist or may not be unique"],
            ]),
            p(f"<b>Grouped data.</b> A tea stall’s daily sales over 40 days fall in classes 0–10 (5 days), 10–20 (8), 20–30 (12), 30–40 (10) and 40–50 (5). Mean = Σfm ÷ N = 1,020 ÷ 40 = {g_mean}. Median: N ÷ 2 = 20 falls in the 20–30 class (cumulative frequency before it 13), so Median = L + [(N/2 − cf) ÷ f] × i = 20 + (7 ÷ 12) × 10 = {g_median:.2f}. Mode: the modal class is 20–30, so Mode = L + [(f₁ − f₀) ÷ (2f₁ − f₀ − f₂)] × i = 20 + (4 ÷ 6) × 10 = {g_mode:.2f}. The empirical rule gives 3 × {g_median:.2f} − 2 × {g_mean} = {3 * g_median - 2 * g_mean:.2f}, close to the computed mode."),
            table("Mean, median and mode compared", ["Basis", "Mean", "Median", "Mode"], [["Found by", "All values, by formula", "Position in ordered data", "Highest frequency"], ["Extreme values", "Highly affected", "Not affected", "Not affected"], ["Data type", "Quantitative", "Ordinal or ranked as well", "Nominal or categorical as well"], ["Unique?", "Always", "Always", "Not always; may be several or none"], ["Further algebra", "Yes", "No", "No"], ["Typical use", "Average marks or output", "Median income or age", "Most popular product or size"]]),
            mix("Don’t forget to sort before finding the median.", "The middle of the list as written is not the median unless the list is in order."),
            b("Where it breaks.", "The median and mode cannot be combined across groups algebraically, and the empirical relation holds only for moderately skewed data."),
            b("For exams.", "Median and mode are positional averages, not affected by extreme values. Mode can be found graphically from a histogram; median from an ogive."),
            cue("Sort for the median, count for the mode."),
            deeper(
                b("Skewness from the averages.", "In a right-skewed distribution (a long tail of high incomes), mean &gt; median &gt; mode. In a left-skewed one the order reverses."),
                b("A decision.", "A housing society reports the “average” flat price. Which average would you want them to use, and why?"),
            ),
            lesson=L(
                "The middle value and the most common value.",
                ("Six workers earn ₹12–20 thousand and one earns ₹95 thousand. Is the mean the best ‘typical’ wage?",
                 ("Yes, it uses everyone", "The one high wage pulls the mean above what most earn."),
                 ("No, use the median", "Right. The median, ₹16 thousand, ignores the outlier.")),
                "Median = middle of sorted data, (n + 1) ÷ 2-th item. Mode = most frequent value. Mode ≈ 3 Median − 2 Mean for moderately skewed data.",
                [
                    ("Which average is NOT affected by extreme values?", "Median", ["Arithmetic mean", "Geometric mean", "Weighted mean"],
                     "The median depends only on the middle position."),
                    ("Mean 60, median 56. By the empirical relation, the mode is about…", "48", ["52", "64", "58"],
                     "3×56 − 2×60 = 168 − 120 = 48."),
                    ("For the values 9, 3, 7, 5, 11, the median is…", "7", ["5", "9", "35"],
                     "Sorted: 3, 5, 7, 9, 11. The middle is 7."),
                ],
                "Name a business decision for which the mode is more useful than the mean.",
                ["Median: middle of sorted data.", "Mode: most frequent value.", "Mode ≈ 3 Median − 2 Mean.", "Right skew: mean > median > mode."],
                "Sort for the middle; count for the most.",
            ),
        ),
        concept(
            "geometric-and-harmonic-mean", "Geometric and harmonic mean",
            why("A start-up’s sales grew 20% in one year and 50% the next. A delivery rider goes out at 40 km/h and returns at 60 km/h. In both cases the obvious average, 35% and 50 km/h, is wrong."),
            defn("The geometric mean is the average suited to growth rates and ratios, found by multiplying the values and taking the n-th root; the harmonic mean is the average suited to rates such as speeds over equal distances, found from the reciprocals of the values.",
                 "The geometric mean of n positive values is the n-th root of their product, GM = (x₁ × x₂ × … × xₙ)^(1/n); the harmonic mean is the reciprocal of the arithmetic mean of the reciprocals of the values, HM = n ÷ Σ(1/x). For any set of positive values AM ≥ GM ≥ HM, with equality only when all the values are equal."),
            b("Geometric mean.", f"Growth factors are 1.2 and 1.5. GM = √(1.2 × 1.5) = √1.8 = {gm_growth:.4f}, an average growth of <b>{(gm_growth - 1) * 100:.1f}%</b> a year, not 35%. Two years at 34.2% give exactly the same result as 20% then 50%."),
            b("Harmonic mean.", f"Same distance out and back at 40 and 60 km/h: HM = 2 ÷ (1/40 + 1/60) = <b>{hm:.0f} km/h</b>. The rider spends longer at the slower speed, so the average is below 50."),
            table("AM, GM and HM of 40 and 60", ["Mean", "Value"], [
                ["Arithmetic", f"{am}"],
                ["Geometric", f"{gm:.2f}"],
                ["Harmonic", f"{hm:.0f}"],
            ]),
            eq("AM ≥ GM ≥ HM; for two values, GM² = AM × HM"),
            p(f"Check: 50 × 48 = 2,400 = (√2,400)² = {gm:.2f}²."),
            table("Formulas and uses", ["Mean", "Formula", "Best for", "Weakness"], [["Geometric", "G = (Πx)^(1/N); log G = Σlog x ÷ N (grouped: Σf log x ÷ N)", "Growth rates, index numbers, finance", "No zero or negative values"], ["Harmonic", "H = N ÷ Σ(1/x) (grouped: N ÷ Σ(f/x))", "Speed, time and rate problems", "Very sensitive to small values"], ["Weighted", "Σwx ÷ Σw", "Index numbers, composite scores, grades", "Misleading if weights are wrong"]]),
            mix("Don’t file quartile or percentile deviation under central tendency.", "Some notes list them with the averages. They measure spread, not the centre, and belong with the measures of dispersion in the next chapter."),
            mix("Don’t average percentage growth rates with the arithmetic mean.", "Growth compounds. A 50% fall followed by a 50% rise leaves you at 75% of where you started, though the arithmetic average change is 0%."),
            b("Where it breaks.", "The GM cannot be found if any value is zero or negative. The HM gives heavy weight to small values."),
            b("For exams.", "GM for rates of growth, index numbers and ratios; HM for speeds, prices per unit when equal amounts are spent. AM ≥ GM ≥ HM; AM × HM = GM² for two numbers."),
            cue("Growth: geometric. Speeds: harmonic. Always AM ≥ GM ≥ HM."),
            deeper(
                b("HM and rupee-cost averaging.", "Investing ₹10,000 each month in a fund buys more units when the price is low. The average cost per unit is the harmonic mean of the prices, which is below their arithmetic mean."),
                b("A decision.", "A fund returned +40%, −30% and +20% in three years. Its brochure says “average return 10%”. What figure would you report instead?"),
            ),
            lesson=L(
                "Averages for growth rates and for speeds.",
                ("Sales grew 20% then 50%. Is the average yearly growth 35%?",
                 ("Yes, (20 + 50) ÷ 2", "Growth compounds, so the arithmetic mean overstates it. The geometric mean gives 34.2%."),
                 ("No, a little less", "Right. √(1.2 × 1.5) − 1 = 34.2%.")),
                "GM = nth root of the product: for growth rates and ratios. HM = n ÷ Σ(1/x): for speeds and rates. AM ≥ GM ≥ HM; for two values GM² = AM × HM.",
                [
                    ("Which average is most suitable for averaging speeds over equal distances?", "Harmonic mean", ["Arithmetic mean", "Geometric mean", "Mode"],
                     "Time spent at each speed differs; the HM weights for this."),
                    ("For two positive numbers, AM = 25 and HM = 16. The GM is…", "20", ["20.5", "9", "400"],
                     "GM² = AM × HM = 400, so GM = 20."),
                    ("A car goes 60 km at 30 km/h and returns 60 km at 60 km/h. The average speed is…", "40 km/h", ["45 km/h", "42.4 km/h", "50 km/h"],
                     "HM = 2 ÷ (1/30 + 1/60) = 40 km/h."),
                ],
                "Find a growth claim in an advertisement or report. Is it an arithmetic or a geometric average?",
                ["GM for growth, ratios, index numbers.", "HM for speeds and rates.", "AM ≥ GM ≥ HM.", "Two values: GM² = AM × HM."],
                "Growth is geometric; speed is harmonic.",
            ),
        ),
    ],
)

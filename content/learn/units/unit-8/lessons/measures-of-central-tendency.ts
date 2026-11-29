import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "arithmetic-and-weighted-mean",
    name: "Arithmetic mean and weighted mean",
    intro: "Adding up and dividing, with or without weights.",
    before: {
      q: "Two classes average 60 (30 students) and 70 (20 students). Is the combined average 65?",
      choices: [
        { label: "Yes, halfway", reveal: "Only if the classes were equal in size. The larger class pulls the average towards 60." },
        { label: "No, it is 64", reveal: "Right. (30×60 + 20×70) ÷ 50 = 64." },
      ],
    },
    lead: "Mean = Σx ÷ n. Weighted mean = Σwx ÷ Σw. The mean uses every value, deviations from it sum to zero, and it is pulled by extremes.",
    check: [
      ask("The sum of deviations of values from their arithmetic mean is always…", "Zero", ["One", "The variance", "Positive"], "Positive and negative deviations cancel exactly."),
      ask("Values 4, 8, 6, 10, 12. The mean is…", "8", ["6", "10", "40"], "40 ÷ 5 = 8."),
      ask("Prices ₹20 (5 kg bought) and ₹30 (15 kg bought). The weighted mean price is…", "₹27.50", ["₹25", "₹50", "₹22.50"], "(20×5 + 30×15) ÷ 20 = 550 ÷ 20 = ₹27.50. ₹25 ignores the quantities."),
    ],
    lens: [],
    reflect: "Where have you seen an average that misled you because one extreme value pulled it?",
    summary: {
      points: [
        "Mean = Σx ÷ n; grouped: Σfx ÷ Σf.",
        "Weighted mean = Σwx ÷ Σw.",
        "Σ(x − x̄) = 0.",
        "Distorted by extreme values.",
      ],
      memory: "Sum over count; weight what matters.",
    },
  },
  {
    blockId: "median-and-mode",
    name: "Median and mode",
    intro: "The middle value and the most common value.",
    before: {
      q: "Six workers earn ₹12–20 thousand and one earns ₹95 thousand. Is the mean the best ‘typical’ wage?",
      choices: [
        { label: "Yes, it uses everyone", reveal: "The one high wage pulls the mean above what most earn." },
        { label: "No, use the median", reveal: "Right. The median, ₹16 thousand, ignores the outlier." },
      ],
    },
    lead: "Median = middle of sorted data, (n + 1) ÷ 2-th item. Mode = most frequent value. Mode ≈ 3 Median − 2 Mean for moderately skewed data.",
    check: [
      ask("Which average is NOT affected by extreme values?", "Median", ["Arithmetic mean", "Geometric mean", "Weighted mean"], "The median depends only on the middle position."),
      ask("Mean 60, median 56. By the empirical relation, the mode is about…", "48", ["52", "64", "58"], "3×56 − 2×60 = 168 − 120 = 48."),
      ask("For the values 9, 3, 7, 5, 11, the median is…", "7", ["5", "9", "35"], "Sorted: 3, 5, 7, 9, 11. The middle is 7."),
    ],
    lens: [],
    reflect: "Name a business decision for which the mode is more useful than the mean.",
    summary: {
      points: [
        "Median: middle of sorted data.",
        "Mode: most frequent value.",
        "Mode ≈ 3 Median − 2 Mean.",
        "Right skew: mean > median > mode.",
      ],
      memory: "Sort for the middle; count for the most.",
    },
  },
  {
    blockId: "geometric-and-harmonic-mean",
    name: "Geometric and harmonic mean",
    intro: "Averages for growth rates and for speeds.",
    before: {
      q: "Sales grew 20% then 50%. Is the average yearly growth 35%?",
      choices: [
        { label: "Yes, (20 + 50) ÷ 2", reveal: "Growth compounds, so the arithmetic mean overstates it. The geometric mean gives 34.2%." },
        { label: "No, a little less", reveal: "Right. √(1.2 × 1.5) − 1 = 34.2%." },
      ],
    },
    lead: "GM = nth root of the product: for growth rates and ratios. HM = n ÷ Σ(1/x): for speeds and rates. AM ≥ GM ≥ HM; for two values GM² = AM × HM.",
    check: [
      ask("Which average is most suitable for averaging speeds over equal distances?", "Harmonic mean", ["Arithmetic mean", "Geometric mean", "Mode"], "Time spent at each speed differs; the HM weights for this."),
      ask("For two positive numbers, AM = 25 and HM = 16. The GM is…", "20", ["20.5", "9", "400"], "GM² = AM × HM = 400, so GM = 20."),
      ask("A car goes 60 km at 30 km/h and returns 60 km at 60 km/h. The average speed is…", "40 km/h", ["45 km/h", "42.4 km/h", "50 km/h"], "HM = 2 ÷ (1/30 + 1/60) = 40 km/h."),
    ],
    lens: [],
    reflect: "Find a growth claim in an advertisement or report. Is it an arithmetic or a geometric average?",
    summary: {
      points: [
        "GM for growth, ratios, index numbers.",
        "HM for speeds and rates.",
        "AM ≥ GM ≥ HM.",
        "Two values: GM² = AM × HM.",
      ],
      memory: "Growth is geometric; speed is harmonic.",
    },
  },
];

export default lessons;

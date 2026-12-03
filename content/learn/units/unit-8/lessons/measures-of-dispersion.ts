import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "range-and-quartile-deviation",
    name: "Range and quartile deviation",
    intro: "Spread measured from the ends, and from the middle half.",
    before: {
      q: "Two machines average 500 g. One ranges 498–502 g, the other 470–530 g. Are they equally good?",
      choices: [
        { label: "Yes, same average", reveal: "The average hides the spread, which is what quality depends on." },
        { label: "No, the first is tighter", reveal: "Right. Its range is 4 g against 60 g." },
      ],
    },
    lead: "Range = L − S; coefficient = (L − S) ÷ (L + S). IQR = Q₃ − Q₁; QD = (Q₃ − Q₁) ÷ 2; coefficient of QD = (Q₃ − Q₁) ÷ (Q₃ + Q₁).",
    check: [
      ask("Which measure of dispersion depends only on the largest and smallest values?", "Range", ["Standard deviation", "Mean deviation", "Quartile deviation"], "Range = L − S, so it ignores everything in between."),
      ask("Q₁ = 30 and Q₃ = 50. The quartile deviation is…", "10", ["20", "40", "0.25"], "(50 − 30) ÷ 2 = 10. 20 is the interquartile range; 0.25 is the coefficient of QD."),
      ask("Largest value 60, smallest 20. The coefficient of range is…", "0.5", ["40", "2", "0.33"], "(60 − 20) ÷ (60 + 20) = 40 ÷ 80 = 0.5."),
    ],
    lens: [],
    reflect: "Why might a quartile-based measure suit salary data better than the range?",
    summary: {
      points: [
        "Range = L − S.",
        "IQR = Q₃ − Q₁; QD = IQR ÷ 2.",
        "Coefficients are unit-free.",
        "QD ignores extremes; range is ruled by them.",
      ],
      memory: "Ends for range; middle half for QD.",
    },
  },
  {
    blockId: "mean-deviation-and-standard-deviation",
    name: "Mean deviation, variance and standard deviation",
    intro: "Measuring spread from every value.",
    before: {
      q: "Adding ₹1,000 to every salary in a firm: does the standard deviation change?",
      choices: [
        { label: "Yes, it rises", reveal: "Every value shifts by the same amount, so the gaps from the mean do not change." },
        { label: "No, it stays the same", reveal: "Right. SD is unaffected by a change of origin." },
      ],
    },
    lead: "MD = Σ|x − A| ÷ n. Variance = Σ(x − x̄)² ÷ n; SD = √variance. QD : MD : SD ≈ 10 : 12 : 15. SD is unaffected by change of origin, affected by change of scale.",
    check: [
      ask("For the values 1, 3, 5 (mean 3), the variance is…", "8/3 ≈ 2.67", ["8/4 = 2", "√(8/3) ≈ 1.63", "8 (the sum of squares)"], "(4 + 0 + 4) ÷ 3 = 8/3. 1.63 is the SD; 8 is the sum of squares."),
      ask("If every value is multiplied by 3, the standard deviation is…", "Multiplied by 3", ["Unchanged", "Multiplied by 9", "Increased by 3"], "SD changes with scale. Variance would be multiplied by 9."),
      ask("For a normal distribution with SD 15, the quartile deviation is about…", "10", ["12", "15", "22.5"], "QD ≈ ⅔ × SD = 10. 12 is the mean deviation."),
    ],
    lens: [],
    reflect: "In your own work or studies, where would knowing the spread matter more than knowing the average?",
    summary: {
      points: [
        "MD = Σ|x − A| ÷ n; least about the median.",
        "Variance = Σ(x − x̄)² ÷ n; SD = √variance.",
        "QD : MD : SD ≈ 10 : 12 : 15.",
        "SD: origin-free, scale-dependent.",
      ],
      memory: "Square, average, root.",
    },
  },
  {
    blockId: "coefficient-of-variation",
    name: "Coefficient of variation",
    intro: "Comparing spreads of different sizes.",
    before: {
      q: "A averages 50 runs (SD 10); B averages 40 (SD 6). Is A less consistent just because its SD is larger?",
      choices: [
        { label: "Yes, larger SD", reveal: "SD must be judged against the mean. Compare CVs: 20% for A, 15% for B." },
        { label: "Compare relative spread", reveal: "Right. B’s CV is lower, so B is more consistent." },
      ],
    },
    lead: "CV = (σ ÷ x̄) × 100. A unit-free, relative measure. Lower CV means more consistency.",
    check: [
      ask("The coefficient of variation is…", "SD divided by the mean, × 100", ["Mean divided by SD", "Variance divided by the mean", "Range divided by the mean"], "CV = (σ ÷ x̄) × 100."),
      ask("Mean 80, SD 12. The CV is…", "15%", ["6.67%", "12%", "960%"], "12 ÷ 80 × 100 = 15%."),
      ask("Series P has CV 18% and series Q has CV 25%. Which is more consistent?", "P", ["Q", "Both equally", "Cannot say without the means"], "Lower CV means less relative variation."),
    ],
    lens: [],
    reflect: "Which two things in a business would you compare using CV rather than SD, and why?",
    summary: {
      points: [
        "CV = σ ÷ x̄ × 100.",
        "Unit-free; compares unlike series.",
        "Lower CV = more consistent.",
        "Unreliable when the mean is near zero.",
      ],
      memory: "Spread over average: lower is steadier.",
    },
  },
];

export default lessons;

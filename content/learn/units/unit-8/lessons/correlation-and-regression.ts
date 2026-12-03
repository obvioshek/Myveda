import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "correlation",
    name: "Correlation: Pearson and Spearman",
    intro: "How strongly two things move together.",
    before: {
      q: "Ice-cream sales and drownings are strongly correlated. Does ice cream cause drowning?",
      choices: [
        { label: "Yes, the link is strong", reveal: "Both rise in hot weather. Correlation does not show cause." },
        { label: "No, a third factor drives both", reveal: "Right. Summer heat drives both." },
      ],
    },
    lead: "Pearson’s r = Cov(X, Y) ÷ σₓσᵧ, from −1 to +1. Spearman’s ρ = 1 − 6Σd² ÷ n(n² − 1) for ranks. r is unit-free and unaffected by change of origin and scale. Correlation is not causation.",
    check: [
      ask("The value of Pearson’s correlation coefficient always lies between…", "−1 and +1", ["0 and 1", "−∞ and +∞", "0 and 100"], "r = ±1 is perfect correlation; 0 is none."),
      ask("n = 6 and Σd² = 14. Spearman’s ρ is…", "0.6", ["0.4", "0.86", "0.2"], "1 − (6 × 14) ÷ (6 × 35) = 1 − 84 ÷ 210 = 0.6."),
      ask("Two variables have a perfect U-shaped relationship. Pearson’s r may be…", "Close to zero", ["+1", "−1", "Undefined"], "r measures only straight-line association."),
    ],
    lens: [],
    reflect: "Name two business variables that are correlated but where you suspect a third factor drives both.",
    summary: {
      points: [
        "Pearson: r = Cov ÷ σₓσᵧ; −1 to +1.",
        "Spearman: 1 − 6Σd² ÷ n(n² − 1).",
        "Unit-free; unaffected by origin and scale.",
        "Linear only; not causation.",
      ],
      memory: "Together is not because.",
    },
  },
  {
    blockId: "regression",
    name: "Regression lines and coefficients",
    intro: "An equation that predicts one variable from another.",
    before: {
      q: "bᵧₓ = 0.8 and bₓᵧ = 0.45. Can you find r without the raw data?",
      choices: [
        { label: "No, you need the data", reveal: "r is the geometric mean of the two coefficients: √(0.8 × 0.45) = 0.6." },
        { label: "Yes, r = 0.6", reveal: "Right. r = √(bᵧₓ × bₓᵧ), with their common sign." },
      ],
    },
    lead: "Y − Ȳ = bᵧₓ(X − X̄); X − X̄ = bₓᵧ(Y − Ȳ). r = ±√(bᵧₓbₓᵧ); coefficients share a sign; both cannot exceed 1. Lines meet at the means. R² = r².",
    check: [
      ask("If bᵧₓ = 1.6, which value of bₓᵧ is possible?", "0.4", ["0.8", "1.2", "−0.4"], "Their product must be ≤ 1 and of the same sign: 1.6 × 0.4 = 0.64."),
      ask("The two regression lines intersect at…", "The means (X̄, Ȳ)", ["The origin (0, 0)", "The modes of X and Y", "The point (1, 1)"], "Both lines pass through the point of means."),
      ask("r = 0.7. The share of variation in Y explained by X is…", "49%", ["70%", "84%", "30%"], "R² = 0.7² = 0.49."),
    ],
    lens: [],
    reflect: "When would a regression prediction be misleading even with a high R²?",
    summary: {
      points: [
        "Y on X: predict Y; X on Y: predict X.",
        "r = ±√(bᵧₓ × bₓᵧ); same sign.",
        "Lines meet at (X̄, Ȳ).",
        "R² = r²; SEE measures scatter.",
      ],
      memory: "Y on X to predict Y.",
    },
  },
];

export default lessons;

import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "approaches-to-probability",
    name: "What probability is: three approaches",
    intro: "Ways of putting a number on chance.",
    before: {
      q: "An insurer sees 120 claims in 10,000 policies. Is 0.012 a classical probability?",
      choices: [
        { label: "Yes, it is a ratio", reveal: "Classical probability needs equally likely outcomes known in advance. This one comes from observed data." },
        { label: "No, it is empirical", reveal: "Right. It is a relative-frequency probability." },
      ],
    },
    lead: "Classical: favourable ÷ total equally likely outcomes. Relative frequency: observed proportion over many trials. Subjective: degree of belief. Probabilities lie from 0 to 1.",
    check: [
      ask("Probability based on observed results of repeated trials is…", "Relative frequency (empirical) probability", ["Classical (a priori) probability", "Subjective (personal) probability", "Conditional (dependent) probability"], "It is the proportion of trials in which the event occurred."),
      ask("A bag has 3 red and 5 blue balls. P(red) is…", "3/8", ["3/5", "5/8", "1/3"], "3 favourable out of 8 equally likely outcomes."),
      ask("P(A) = 0.2. The odds in favour of A are…", "1 : 4", ["1 : 5", "4 : 1", "2 : 10"], "0.2 : 0.8 = 1 : 4."),
    ],
    lens: [],
    reflect: "Where in your work do people quote probabilities that are really subjective judgements?",
    summary: {
      points: [
        "Classical: favourable ÷ total.",
        "Relative frequency: observed proportion.",
        "Subjective: belief.",
        "Odds in favour = P(A) : P(not A).",
      ],
      memory: "Count it, observe it, or judge it.",
    },
  },
  {
    blockId: "laws-of-probability-and-bayes",
    name: "Addition, multiplication and Bayes’ theorem",
    intro: "Combining probabilities, and updating them.",
    before: {
      q: "A makes 60% of parts (2% defective), B makes 40% (5% defective). A part is defective. Is it more likely from A?",
      choices: [
        { label: "Yes, A makes more parts", reveal: "B’s higher defect rate outweighs its smaller share. Bayes gives 62.5% for B." },
        { label: "No, from B", reveal: "Right. P(B | defect) = 0.020 ÷ 0.032 = 0.625." },
      ],
    },
    lead: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B). P(A ∩ B) = P(A)P(B | A); for independent events P(A)P(B). Bayes: P(A | D) = P(A)P(D | A) ÷ Σ P(Aᵢ)P(D | Aᵢ).",
    check: [
      ask("P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. P(A ∪ B) is…", "0.7", ["0.9", "0.2", "1.1"], "0.5 + 0.4 − 0.2 = 0.7."),
      ask("Two independent events with P(A) = 0.3 and P(B) = 0.5. P(both) is…", "0.15", ["0.8", "0.2", "0.65"], "Independent: multiply, 0.3 × 0.5 = 0.15."),
      ask("Bayes’ theorem is used to find…", "Revised (posterior) probabilities after new evidence", ["The mean of a distribution", "The probability of mutually exclusive events only", "Odds against an event"], "It turns prior probabilities into posterior ones."),
    ],
    lens: [],
    reflect: "Think of a decision where new evidence should have changed your estimate of a chance. Did it?",
    summary: {
      points: [
        "Addition: P(A) + P(B) − P(A ∩ B).",
        "Multiplication: P(A)P(B | A).",
        "Mutually exclusive ≠ independent.",
        "Bayes: prior → posterior.",
      ],
      memory: "Or adds, and multiplies, evidence updates.",
    },
  },
  {
    blockId: "binomial-poisson-and-normal",
    name: "Binomial, Poisson and normal distributions",
    intro: "Standard shapes for counts and measurements.",
    before: {
      q: "A binomial distribution has mean 40 and SD 6. Can you find n?",
      choices: [
        { label: "No, not enough data", reveal: "Mean np = 40 and variance npq = 36 give q = 0.9, p = 0.1 and n = 400." },
        { label: "Yes, n = 400", reveal: "Right. q = 36 ÷ 40 = 0.9, p = 0.1, n = 40 ÷ 0.1." },
      ],
    },
    lead: "Binomial: mean np, variance npq. Poisson: mean = variance = m; rare events. Normal: symmetric bell curve; Z = (X − μ) ÷ σ; 68–95–99.7 rule.",
    check: [
      ask("In which distribution are the mean and variance equal?", "Poisson", ["Binomial", "Normal", "Uniform"], "For a Poisson distribution, mean = variance = m."),
      ask("A binomial has n = 100 and p = 0.2. Its variance is…", "16", ["20", "4", "80"], "npq = 100 × 0.2 × 0.8 = 16. 20 is the mean; 4 is the SD."),
      ask("μ = 60, σ = 8. The Z-score of 72 is…", "1.5", ["12", "0.67", "9"], "(72 − 60) ÷ 8 = 1.5."),
    ],
    lens: [],
    reflect: "Which of these three distributions best describes something you deal with at work, and why?",
    summary: {
      points: [
        "Binomial: n trials, mean np, var npq.",
        "Poisson: rare events, mean = var = m.",
        "Normal: Z = (X − μ) ÷ σ; 68–95–99.7.",
        "Poisson is binomial’s limit as n → ∞, p → 0.",
      ],
      memory: "Successes, rare events, measurements.",
    },
  },
];

export default lessons;

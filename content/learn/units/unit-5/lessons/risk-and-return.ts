import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "risk-return-trade-off",
    name: "Risk, return and diversification",
    intro: "Measuring risk and reducing it by diversifying.",
    before: {
      q: "Two shares both expect 13.5%. One swings between −6% and 30%. Are they equally risky?",
      choices: [
        { label: "Yes, same expected return", reveal: "Expected return says nothing about spread. The swinging share has a standard deviation near 12.8%." },
        { label: "No, the swinging one is riskier", reveal: "Right. Wider spread of possible returns means more risk." },
      ],
    },
    lead: "Expected return = Σ pR; risk = standard deviation of returns. Higher risk needs a higher expected return. Diversifying across assets that do not move together lowers portfolio risk.",
    check: [
      ask("Which measures the total risk of a share?", "Standard deviation of returns", ["Beta against the market index", "Dividend yield on the share", "Face value of the share"], "Standard deviation measures total spread. Beta measures only market (systematic) risk."),
      ask("Returns of 20% and 0% are equally likely. The expected return is…", "10%", ["20%", "0%", "5%"], "0.5 × 20 + 0.5 × 0 = 10%."),
      ask("Diversification reduces risk most when the assets’ returns are…", "Negatively correlated", ["Perfectly positively correlated", "Identical", "All in one industry"], "When one falls as the other rises, losses offset gains. Perfectly correlated assets give no benefit."),
    ],
    lens: [
      { pairing: 0, adds: "Action taken without weighing possible loss and one's own capacity is reckless.", differs: "The Gītā judges the quality of an action. The risk-return trade-off measures risk, often by standard deviation, and expects a higher return only for bearing more of it, so the link is a reading." },
    ],
    reflect: "Look at your own savings or a family’s. How diversified are they, and what single event could hurt all of them at once?",
    summary: {
      points: [
        "E(R) = Σ pᵢRᵢ.",
        "Standard deviation measures total risk.",
        "Higher risk → higher expected (not guaranteed) return.",
        "Diversification works through low correlation.",
      ],
      memory: "Don’t put all your eggs in one basket.",
    },
  },
  {
    blockId: "systematic-and-unsystematic-risk",
    name: "Systematic and unsystematic risk",
    intro: "The risk you can diversify away and the risk you cannot.",
    before: {
      q: "An investor holds 40 shares across industries. Can a recession still cut the portfolio’s value?",
      choices: [
        { label: "No, she is diversified", reveal: "Diversification removes firm-specific risk only. A recession is market-wide." },
        { label: "Yes, market-wide risk remains", reveal: "Right. Systematic risk cannot be diversified away." },
      ],
    },
    lead: "Total risk = systematic (market-wide, non-diversifiable) + unsystematic (firm-specific, diversifiable). Investors are rewarded only for systematic risk, which beta measures.",
    check: [
      ask("Which is an example of systematic risk?", "A rise in interest rates across the economy", ["A strike at one company’s main plant", "A failed product launch by one firm", "Fraud by one firm’s senior managers"], "Interest-rate changes affect almost all assets; the others hit one firm."),
      ask("A factory fire at one company is…", "Unsystematic risk", ["Systematic risk", "Interest-rate risk", "Market risk"], "It is specific to one firm and can be diversified away."),
      ask("A well-diversified portfolio still carries…", "Systematic risk", ["Unsystematic risk", "No risk at all", "Only business risk"], "Diversification removes specific risk, leaving the market-wide part."),
    ],
    lens: [],
    reflect: "Why should the market not pay you extra for a risk you could have removed for free?",
    summary: {
      points: [
        "Systematic: market-wide, cannot be diversified.",
        "Unsystematic: firm-specific, can be diversified.",
        "Only systematic risk earns a risk premium.",
        "Beta measures systematic risk.",
      ],
      memory: "Firm risk fades with many shares; market risk stays.",
    },
  },
  {
    blockId: "beta-and-capm",
    name: "Beta and the CAPM",
    intro: "Turning market risk into a required return.",
    before: {
      q: "R_f = 7%, R_m = 12%, β = 1.5. Does the share need to return 12%, like the market?",
      choices: [
        { label: "Yes, 12%", reveal: "It is riskier than the market, so it must offer more than 12%." },
        { label: "No, more than 12%", reveal: "Right. 7 + 1.5 × 5 = 14.5%." },
      ],
    },
    lead: "β measures sensitivity to the market. CAPM: E(R) = R_f + β(R_m − R_f). β > 1 is more volatile than the market; β < 1 less.",
    check: [
      ask("A share with a beta of 1.5 is expected to…", "Move about 1.5 times as much as the market", ["Move half as much as the market", "Not move with the market", "Always return 1.5%"], "Beta above 1 means the share amplifies market moves."),
      ask("R_f = 6%, R_m = 11%, β = 1.2. The CAPM return is…", "12%", ["13.2%", "11%", "7.2%"], "6 + 1.2 × (11 − 6) = 12%. 13.2% multiplies beta by the market return instead of the premium."),
      ask("In the CAPM, (R_m − R_f) is called…", "The market risk premium", ["Beta", "The risk-free rate", "Alpha"], "It is the extra return the market pays over the risk-free rate."),
    ],
    lens: [],
    reflect: "Think of an Indian company you know. Would you expect its beta to be above or below 1? What about its business makes you say so?",
    summary: {
      points: [
        "β = 1 moves with market; > 1 more; < 1 less.",
        "CAPM: E(R) = R_f + β(R_m − R_f).",
        "Only systematic risk is priced.",
        "Above the SML: undervalued.",
      ],
      memory: "Seven plus beta times five.",
    },
  },
];

export default lessons;

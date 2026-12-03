import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "dividend-decision-and-types",
    name: "The dividend decision and kinds of dividend",
    intro: "Paying profit out, keeping it, and the forms a dividend takes.",
    before: {
      q: "A firm issues one bonus share for every share held. Are shareholders richer?",
      choices: [
        { label: "Yes, they have twice the shares", reveal: "Each share is now worth about half as much; the firm’s assets did not change." },
        { label: "No, the value is the same", reveal: "Right. A bonus issue splits the same value over more shares." },
      ],
    },
    lead: "The dividend decision splits earnings between payout and retention. Dividends can be cash, stock (bonus), property, special, interim or liquidating.",
    check: [
      ask("A dividend declared and paid between two annual general meetings is…", "An interim dividend", ["A liquidating dividend", "A property dividend", "A stock dividend"], "An interim dividend is paid during the year, before the final dividend."),
      ask("EPS ₹20, DPS ₹8. The retention ratio is…", "60%", ["40%", "8%", "250%"], "Payout = 8 ÷ 20 = 40%; retention = 1 − 0.40 = 60%."),
      ask("A dividend that returns part of the shareholders’ capital is a…", "Liquidating dividend", ["Special dividend", "Cash dividend from profits", "Bonus issue"], "It is paid out of capital, usually on winding up or a capital reduction."),
    ],
    lens: [
      { pairing: 0, adds: "Wealth kept wholly to oneself, when others have a share, is a fault.", differs: "The hymn praises generosity to the needy. A dividend decision weighs payout against earnings retained for growth, so the link is a reading." },
    ],
    reflect: "If you held shares in a young, fast-growing company, would you want it to pay dividends? Why or why not?",
    summary: {
      points: [
        "Payout = DPS ÷ EPS; retention = 1 − payout.",
        "Kinds: cash, stock, property, special, interim, liquidating.",
        "Policy affects wealth, liquidity, signals and financing.",
      ],
      memory: "Paid out today or ploughed back for tomorrow.",
    },
  },
  {
    blockId: "dividend-irrelevance",
    name: "Modigliani–Miller irrelevance theory",
    intro: "Why, in a perfect market, the payout does not matter.",
    before: {
      q: "A ₹100 share pays a ₹10 dividend and falls to ₹90. Is the shareholder richer?",
      choices: [
        { label: "Yes, she got ₹10", reveal: "Her share lost ₹10 of value, so her total wealth is still ₹100." },
        { label: "No, her wealth is the same", reveal: "Right. That is the heart of MM’s irrelevance theory." },
      ],
    },
    lead: "MM (1961): with perfect markets, no taxes or costs and a fixed investment policy, dividend policy does not affect firm value. Investors can make homemade dividends.",
    check: [
      ask("According to MM, the value of a firm depends on…", "Its investment decisions and earning power", ["Its dividend payout ratio each year", "Its bonus issues and share splits", "The number of its shareholders"], "Value comes from what the firm invests in, not how it splits the profit."),
      ask("Which is NOT an assumption of the MM dividend theory?", "Investors prefer dividends to capital gains", ["No taxes on dividends or capital gains", "Perfect capital markets with rational investors", "A fixed investment policy for the firm"], "MM assume investors are indifferent between dividends and capital gains."),
      ask("An investor wants ₹5,000 cash from a firm that pays no dividend. Under MM she can…", "Sell shares worth ₹5,000", ["Demand a special dividend", "Wait for a bonus issue", "Do nothing; she cannot get cash"], "Selling shares creates a homemade dividend, at no cost in a perfect market."),
    ],
    lens: [],
    reflect: "Which of MM’s assumptions is least true in India today, and how would relaxing it change the conclusion?",
    summary: {
      points: [
        "MM (1961): dividends irrelevant in perfect markets.",
        "Assumes no taxes, no costs, fixed investment, rational investors.",
        "Homemade dividends replace the firm’s payout.",
        "Value depends on investment policy.",
      ],
      memory: "Same pie, different slices.",
    },
  },
  {
    blockId: "dividend-relevance-theories",
    name: "Walter, Gordon and the bird in the hand",
    intro: "When the payout does change value.",
    before: {
      q: "A firm can reinvest at 15%; its shareholders could earn 10% elsewhere. Should it pay out all its profit?",
      choices: [
        { label: "Yes, pay it all", reveal: "Under Walter, that gives ₹100 a share, against ₹150 if it retains everything." },
        { label: "No, keep it", reveal: "Right. When r > k, retaining profit raises the share price." },
      ],
    },
    lead: "Walter: P = [D + (r ÷ k)(E − D)] ÷ k. r > k: retain; r < k: pay out; r = k: irrelevant. Gordon: P = E(1 − b) ÷ (k − br). Bird in the hand: certain dividends are valued more.",
    check: [
      ask("Walter’s formula for the market price per share is…", "P = [D + (r ÷ k)(E − D)] ÷ k", ["P = D₁ ÷ (k − g)", "P = [D + (k ÷ r)(E − D)] ÷ k", "P = [D + (r ÷ k)(E + D)] ÷ k"], "The (r ÷ k)(E − D) term values retained earnings at the firm’s return."),
      ask("Under Walter, a firm whose return on investment is below its cost of capital should…", "Pay out all its earnings", ["Retain all its earnings", "Issue bonus shares", "Ignore dividends"], "Retained money would earn less than shareholders can earn elsewhere."),
      ask("E = ₹10, D = ₹4, r = 15%, k = 10%. Walter’s price is…", "₹130", ["₹100", "₹150", "₹40"], "(4 + 1.5 × 6) ÷ 0.10 = 13 ÷ 0.10 = ₹130."),
    ],
    lens: [],
    reflect: "Do you find the bird-in-the-hand argument convincing? What would MM say to an investor who believes it?",
    summary: {
      points: [
        "Walter: r > k retain; r < k pay out; r = k no effect.",
        "Gordon: P = E(1 − b) ÷ (k − br).",
        "Bird in the hand: Gordon and Lintner; risk-averse investors prefer dividends.",
        "MM call it a fallacy.",
      ],
      memory: "Return above cost, retain; below cost, distribute.",
    },
  },
];

export default lessons;

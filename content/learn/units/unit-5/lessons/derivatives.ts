import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "forwards-and-futures",
    name: "Derivatives, forwards and futures",
    intro: "Contracts that fix a future price today.",
    before: {
      q: "A farmer agrees today to sell wheat at ₹25 a kg in three months. If the price then is ₹29, does she gain?",
      choices: [
        { label: "Yes, prices rose", reveal: "She must still sell at ₹25. A hedge gives up the upside in exchange for removing the downside." },
        { label: "No, she still gets ₹25", reveal: "Right. The forward fixed her price either way." },
      ],
    },
    lead: "A derivative’s value depends on an underlying asset. Forwards are customised and OTC; futures are standardised, exchange-traded, margined and marked to market daily. Uses: hedging, speculation, arbitrage.",
    check: [
      ask("Which feature belongs to futures but not forwards?", "Daily mark-to-market settlement", ["Customised terms", "Traded over the counter", "No margin"], "Futures gains and losses are settled every day through the exchange’s clearing house."),
      ask("Profiting from a price difference for the same asset in two markets is…", "Arbitrage", ["Hedging", "Speculation", "Diversification"], "Arbitrage buys cheap in one market and sells dear in another at the same time."),
      ask("A trader buys 200 barrels of oil futures at $70; the price rises to $73. Her gain before costs is…", "$600", ["$300", "$14,600", "$3"], "$3 × 200 = $600."),
    ],
    lens: [
      { pairing: 0, adds: "One controls one's own action, not the outcome the world returns.", differs: "The Gītā teaches detachment from results. A forward or futures contract fixes a price now for a trade later, so the link is only a thematic reading." },
    ],
    reflect: "Who else in India faces a price risk that a forward or futures contract could reduce?",
    summary: {
      points: [
        "Derivative: value from an underlying asset.",
        "Uses: hedging, speculation, arbitrage.",
        "Forward: customised, OTC, settled at maturity.",
        "Futures: standardised, exchange, margin, daily MTM.",
      ],
      memory: "F for Forward is Flexible; F for Futures is Fixed.",
    },
  },
  {
    blockId: "options-and-payoffs",
    name: "Options and their payoffs",
    intro: "The right to buy or sell, and what it costs.",
    before: {
      q: "You buy a call (strike ₹100, premium ₹5). The share ends at ₹90. What is your loss?",
      choices: [
        { label: "₹10, the fall in price", reveal: "You simply don’t exercise. Your loss is limited to the ₹5 premium." },
        { label: "₹5, the premium", reveal: "Right. An option buyer’s maximum loss is the premium." },
      ],
    },
    lead: "Call: right to buy; put: right to sell, at strike K, for a premium. Call profit = max(0, S − K) − premium; put profit = max(0, K − S) − premium. European: at expiry only; American: any time.",
    check: [
      ask("An option that can be exercised at any time up to expiry is…", "An American option", ["A European option", "A forward", "A swap"], "European options can be exercised only on the expiry date."),
      ask("Call strike ₹200, premium ₹8, share at expiry ₹230. The buyer’s profit is…", "₹22", ["₹30", "₹38", "−₹8"], "(230 − 200) − 8 = ₹22."),
      ask("The potential gain of a put buyer is…", "Limited to the strike price minus the premium", ["Unlimited, since the share can rise without limit", "Equal to the premium paid to the writer", "Always zero, as the option is only a hedge"], "The price cannot fall below zero, so the most a put can be worth is K."),
    ],
    lens: [],
    reflect: "Why might a company that owns a lot of a commodity buy put options on it rather than sell futures?",
    summary: {
      points: [
        "Call = right to buy; put = right to sell.",
        "Buyer’s maximum loss = premium.",
        "Call gain unlimited; put gain capped at K − premium.",
        "European: at expiry; American: any time.",
      ],
      memory: "C is for Call and buy; P is for Put and sell.",
    },
  },
  {
    blockId: "swaps-and-option-pricing",
    name: "Swaps and the Black–Scholes model",
    intro: "Exchanging payment streams, and pricing options.",
    before: {
      q: "Two firms swap interest payments on ₹100 crore. Does ₹100 crore change hands?",
      choices: [
        { label: "Yes, the principal", reveal: "In an interest-rate swap the principal is only notional; just the interest difference is paid." },
        { label: "No, only interest", reveal: "Right. Only the net interest difference is exchanged." },
      ],
    },
    lead: "Swaps exchange payment streams: fixed for floating (interest-rate) or one currency for another (currency). Black–Scholes prices European options from S₀, K, r, t and σ.",
    check: [
      ask("Exchanging fixed-rate interest payments for floating-rate payments is…", "An interest-rate swap", ["A currency swap", "A call option", "A futures contract"], "An interest-rate swap trades fixed for floating payments on a notional sum."),
      ask("Which is NOT an input to the Black–Scholes model?", "The dividend payout ratio", ["The share’s volatility", "The option’s strike price", "The time to expiry"], "The inputs are S₀, K, r, t and σ."),
      ask("If volatility rises, the value of a call option…", "Rises", ["Falls", "Is unchanged", "Becomes zero"], "Bigger swings raise the chance of a large gain while the loss stays capped at the premium."),
    ],
    lens: [],
    reflect: "Why do you think the Black–Scholes model is still used daily even though traders know its assumptions are not true?",
    summary: {
      points: [
        "Interest-rate swap: fixed ↔ floating on a notional sum.",
        "Currency swap: payments in two currencies.",
        "Black–Scholes: S₀, K, r, t, σ; for European options.",
        "Higher volatility, higher option value.",
      ],
      memory: "Swap streams; price with S, K, r, t and sigma.",
    },
  },
];

export default lessons;

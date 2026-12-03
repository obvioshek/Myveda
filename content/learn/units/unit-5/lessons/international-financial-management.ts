import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "scope-of-international-finance",
    name: "International financial management",
    intro: "Finance across borders.",
    before: {
      q: "A firm sells only in India and buys only Indian inputs. Can exchange rates still hurt it?",
      choices: [
        { label: "No, it has no foreign trade", reveal: "If the rupee strengthens, imported rivals become cheaper and can take its customers." },
        { label: "Yes, through competitors", reveal: "Right. That is economic exposure." },
      ],
    },
    lead: "IFM applies investment, financing and dividend decisions across currencies and countries, adding currency, political, tax and regulatory risks.",
    check: [
      ask("Which risk is special to international financial management?", "Foreign exchange risk", ["Business risk", "Liquidity risk", "Inflation in the home country"], "Changes in exchange rates affect only firms with cross-currency dealings or competitors."),
      ask("Raising money by issuing shares abroad through depositary receipts is an example of…", "International financing", ["Working capital management", "Domestic dividend policy", "Inventory control"], "ADRs and GDRs let Indian firms raise equity in foreign markets."),
      ask("The main objective of IFM is…", "Maximising shareholder wealth, given foreign risks", ["Maximising foreign sales, whatever the risks", "Avoiding all foreign currency exposure", "Minimising taxes at any cost to the firm"], "The goal is the same as domestic finance, adjusted for extra risks."),
    ],
    lens: [],
    reflect: "Which Indian companies do you think are most exposed to the rupee–dollar rate, and in which direction?",
    summary: {
      points: [
        "IFM: finance across currencies and countries.",
        "Extra risks: currency, political, tax and regulatory.",
        "Functions: exposure, trade finance, foreign funding, foreign investment.",
      ],
      memory: "One goal, many currencies.",
    },
  },
  {
    blockId: "foreign-exchange-market",
    name: "The foreign exchange market and exchange rates",
    intro: "Where currencies trade and how rates are quoted.",
    before: {
      q: "Spot is ₹83/$ and the three-month forward is ₹84/$. Does that mean the market expects the dollar to rise?",
      choices: [
        { label: "Yes, by ₹1", reveal: "Forward rates mainly reflect the interest gap between rupee and dollar, not a forecast." },
        { label: "Not necessarily", reveal: "Right. The ₹1 premium mostly reflects higher rupee interest rates." },
      ],
    },
    lead: "The forex market is OTC and runs round the clock on weekdays. Spot: delivery within two days; forward: rate fixed today for later. Regimes: floating, managed float, fixed.",
    check: [
      ask("A rate agreed today for delivery of currency three months later is the…", "Forward rate", ["Spot rate", "Cross rate", "Floating rate"], "Spot is for immediate delivery; forward fixes the rate now for a future date."),
      ask("Spot ₹80/$, six-month forward ₹82/$. The annualised forward premium on the dollar is…", "5%", ["2.5%", "2%", "10%"], "(82 − 80) ÷ 80 × 12 ÷ 6 = 5%."),
      ask("A bank that has bought more dollars than it has sold is…", "Long in dollars", ["Short in dollars", "Square", "Hedged"], "Overbought is a long position; oversold is a short position."),
    ],
    lens: [
      { pairing: 0, adds: "Trade rests on confidence in the money that carries it.", differs: "Kauṭilya guards the genuineness of coins. The foreign exchange market sets the price of one currency in another, so the link is a reading." },
    ],
    reflect: "India runs a managed float. What are the costs and benefits of the RBI stepping in to smooth the rupee?",
    summary: {
      points: [
        "Forex market: OTC, global, round the clock on weekdays.",
        "Spot: within 2 days; forward: fixed now, later delivery.",
        "Floating, managed float, fixed.",
        "Long = overbought; short = oversold.",
      ],
      memory: "Spot now, forward later, at a price fixed today.",
    },
  },
  {
    blockId: "exchange-rate-exposure-and-hedging",
    name: "Currency exposure and hedging",
    intro: "The ways exchange rates hurt firms, and how to hedge.",
    before: {
      q: "An exporter will receive $1,00,000 in three months. The rupee strengthens. Does she gain?",
      choices: [
        { label: "Yes, the rupee is stronger", reveal: "Each dollar now buys fewer rupees, so she receives less." },
        { label: "No, she loses", reveal: "Right. A stronger rupee cuts an exporter’s rupee receipts." },
      ],
    },
    lead: "Transaction exposure: contracted cash flows. Translation: consolidated accounts. Economic: future cash flows and competitiveness. Hedge with forwards, futures, options, swaps or natural matching.",
    check: [
      ask("A loss on converting a foreign subsidiary’s balance sheet for consolidated accounts is…", "Translation exposure", ["Transaction exposure", "Economic exposure", "Interest-rate exposure"], "It arises from converting accounts, not from cash payments."),
      ask("Which tool protects against a fall in the dollar but keeps the gain if it rises?", "Buying a dollar put option", ["Selling dollars forward", "A currency swap", "Doing nothing"], "An option gives the right but not the duty, at the cost of a premium. A forward removes the upside too."),
      ask("An importer’s payment of $10,000 is due when the rupee moves from ₹82 to ₹84 a dollar. Her extra cost is…", "₹20,000", ["₹2,000", "₹8,40,000", "₹10,000"], "$10,000 × ₹2 = ₹20,000 more."),
    ],
    lens: [],
    reflect: "How could a firm reduce economic exposure without using any financial contract?",
    summary: {
      points: [
        "Transaction, translation, economic exposure.",
        "Forward: certainty; option: protection with upside; swap: long-term.",
        "Natural hedge: match currency of costs and revenue.",
        "Rupee depreciation helps exporters, hurts importers.",
      ],
      memory: "Lock it, insure it, or match it.",
    },
  },
];

export default lessons;

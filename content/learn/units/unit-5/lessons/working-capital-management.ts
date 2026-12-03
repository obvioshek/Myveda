import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "working-capital-and-its-financing",
    name: "Working capital, its kinds and how to finance it",
    intro: "The money tied up in running the business.",
    before: {
      q: "A firm is profitable but cannot pay wages. Can that happen?",
      choices: [
        { label: "No, profit means cash", reveal: "Profit can be locked in stock and unpaid invoices. That is a working capital problem." },
        { label: "Yes, if cash is tied up", reveal: "Right. Profit on paper is not cash in the bank." },
      ],
    },
    lead: "Net working capital = current assets − current liabilities. Permanent needs should be financed long-term and temporary needs short-term (hedging approach). Liquidity and profitability trade off.",
    check: [
      ask("Current assets ₹50 lakh; current liabilities ₹30 lakh. Net working capital is…", "₹20 lakh", ["₹80 lakh", "₹50 lakh", "1.67"], "NWC = 50 − 30 = ₹20 lakh. 1.67 is the current ratio."),
      ask("Financing permanent needs with long-term funds and temporary needs with short-term funds is the…", "Hedging (matching) approach", ["Aggressive approach", "Conservative approach", "Speculative approach"], "It matches the maturity of finance to the life of the need."),
      ask("Stock is held 50 days, buyers pay in 40, suppliers are paid in 25. The cash cycle is…", "65 days", ["115 days", "90 days", "15 days"], "50 + 40 − 25 = 65 days."),
    ],
    lens: [
      { pairing: 0, adds: "Wealth does not stay still; it keeps moving from hand to hand.", differs: "The hymn urges giving because fortune changes hands. Working capital management keeps the operating cycle funded and moving, so the link is a reading." },
    ],
    reflect: "Think of a small shop you know. Where is its working capital tied up, and what could shorten its cash cycle?",
    summary: {
      points: [
        "Gross WC = current assets; net WC = CA − CL.",
        "Permanent vs temporary; regular, seasonal, special.",
        "Conservative, aggressive, hedging approaches.",
        "Liquidity and profitability move in opposite directions.",
      ],
      memory: "Long money for long needs, short money for short needs.",
    },
  },
  {
    blockId: "cash-management",
    name: "Cash management and Baumol’s model",
    intro: "How much cash to keep on hand.",
    before: {
      q: "Holding cash earns nothing; converting securities into cash costs a fee each time. Is the best balance zero?",
      choices: [
        { label: "Yes, hold none", reveal: "Then the firm would pay conversion fees constantly. The optimum balances both costs." },
        { label: "No, somewhere in between", reveal: "Right. Baumol’s C* = √(2TF ÷ i) minimises the total." },
      ],
    },
    lead: "Speed up collections, slow payments fairly, cut float, forecast, invest surplus. Baumol: C* = √(2TF ÷ i); at C*, holding cost = transaction cost.",
    check: [
      ask("Baumol’s model balances the cost of holding cash against…", "The cost of converting securities into cash", ["The cost of bad debts on credit sales", "The cost of stock-outs in inventory", "The cost of equity raised from owners"], "Holding cash loses interest; each conversion has a fixed transaction cost."),
      ask("T = ₹8,00,000, F = ₹100, i = 10%. The optimal cash balance is…", "₹40,000", ["₹4,000", "₹1,60,000", "₹80,000"], "√(2 × 8,00,000 × 100 ÷ 0.10) = √1,60,00,00,000 = ₹40,000."),
      ask("If the interest rate on securities rises, the optimal cash balance…", "Falls", ["Rises", "Stays the same", "Becomes zero"], "Idle cash costs more, so the firm holds less (i is in the denominator)."),
    ],
    lens: [],
    reflect: "UPI and instant transfers have cut the time money spends in transit. How should that change how much cash a firm keeps?",
    summary: {
      points: [
        "Cash management: collect fast, pay on time, cut float, forecast, invest surplus.",
        "Baumol: C* = √(2TF ÷ i).",
        "At C*, holding cost = transaction cost.",
        "Assumes steady, known cash use.",
      ],
      memory: "Two times T times F, over i, then the root.",
    },
  },
  {
    blockId: "inventory-management",
    name: "Inventory management: EOQ, reorder level and ABC",
    intro: "How much stock to order, and when.",
    before: {
      q: "Ordering more at a time means fewer orders. Is the biggest order always cheapest?",
      choices: [
        { label: "Yes, fewer orders", reveal: "Bigger orders raise the cost of holding stock. EOQ balances the two." },
        { label: "No, there is a best size", reveal: "Right. EOQ = √(2AO ÷ C) minimises total cost." },
      ],
    },
    lead: "EOQ = √(2AO ÷ C). Reorder level = lead-time usage + safety stock. ABC: tight control of high-value A items. JIT: stock arrives only when needed.",
    check: [
      ask("In ABC analysis, the tightest control is applied to…", "A items, which have the highest value", ["C items, which are most numerous", "B items", "All items equally"], "A few A items make up most of the stock’s value, so they get the closest watch."),
      ask("Annual demand 4,000 units, ordering cost ₹50, carrying cost ₹4 a unit. EOQ is…", "316 units", ["100 units", "1,000 units", "50,000 units"], "√(2 × 4,000 × 50 ÷ 4) = √1,00,000 ≈ 316."),
      ask("Daily use 30 units, lead time 5 days, safety stock 50. The reorder level is…", "200 units", ["150 units", "50 units", "35 units"], "30 × 5 + 50 = 200. 150 leaves out the safety stock."),
    ],
    lens: [],
    reflect: "Which items in a business you know would be A, B and C items? Would you control them differently?",
    summary: {
      points: [
        "EOQ = √(2AO ÷ C).",
        "Reorder level = lead-time use + safety stock.",
        "ABC: A high value, tight control; C low value, simple control.",
        "JIT: produce or buy only when needed.",
      ],
      memory: "How much: EOQ. When: reorder level. How closely: ABC.",
    },
  },
];

export default lessons;

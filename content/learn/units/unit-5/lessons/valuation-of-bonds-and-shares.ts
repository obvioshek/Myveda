import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "bond-valuation",
    name: "Bond valuation",
    intro: "Pricing a bond from its coupons and face value.",
    before: {
      q: "A 10% bond can be bought when similar new bonds pay 12%. Will it sell at its ₹1,000 face value?",
      choices: [
        { label: "Yes, at ₹1,000", reveal: "Buyers can get 12% elsewhere, so they will pay less for a bond that pays only 10%." },
        { label: "No, below ₹1,000", reveal: "Right. At a 12% yield it is worth ₹951.96." },
      ],
    },
    lead: "Bond value = PV of coupons + PV of face value, at the market yield. Coupon below yield → discount; equal → par; above → premium. Price and yield move in opposite directions.",
    check: [
      ask("A bond whose coupon rate is higher than the market yield trades…", "Above face value", ["Below face value", "At face value", "At zero"], "It pays more than the market requires, so buyers pay a premium for it."),
      ask("Market interest rates rise. The price of an existing fixed-coupon bond…", "Falls", ["Rises", "Stays the same", "Doubles"], "Its fixed coupon is now less attractive than new bonds, so its price must fall to raise its yield."),
      ask("A ₹1,000 bond pays ₹100 a year for 3 years. At a 10% yield its value is…", "₹1,000", ["₹951.96", "₹1,051.54", "₹1,300"], "When the coupon rate equals the yield, the bond is worth exactly its face value."),
    ],
    lens: [],
    reflect: "Why does a 15-year bond lose more value than a 2-year bond when interest rates rise by the same amount?",
    summary: {
      points: [
        "Value = PV of coupons + PV of face value at the market yield.",
        "Coupon < yield: discount; = yield: par; > yield: premium.",
        "Price and yield move in opposite directions.",
      ],
      memory: "Rates up, bond prices down.",
    },
  },
  {
    blockId: "dividend-discount-models",
    name: "Dividend discount models",
    intro: "Valuing a share from the dividends it will pay.",
    before: {
      q: "A share paid ₹3.70 last year; dividends grow 8% and you want 12%. Is the share worth 3.70 ÷ 0.04 = ₹92.50?",
      choices: [
        { label: "Yes, ₹92.50", reveal: "That uses last year’s dividend. The model needs next year’s: 3.70 × 1.08 = ₹3.996." },
        { label: "No, about ₹100", reveal: "Right. 3.996 ÷ 0.04 = ₹99.90." },
      ],
    },
    lead: "P₀ = PV of all future dividends. With constant growth, P₀ = D₁ ÷ (k − g), valid only when k > g. With no growth, P₀ = D ÷ k.",
    check: [
      ask("In the Gordon growth model, the numerator is…", "Next year’s expected dividend", ["Last year’s dividend", "Earnings per share", "The face value"], "P₀ = D₁ ÷ (k − g), where D₁ = D₀ × (1 + g)."),
      ask("A share pays a constant ₹5 dividend for ever and investors want 10%. Its value is…", "₹50", ["₹5.50", "₹0.50", "₹500"], "With no growth it is a perpetuity: 5 ÷ 0.10 = ₹50."),
      ask("D₀ = ₹2, g = 5%, k = 10%. The share’s value is…", "₹42", ["₹40", "₹20", "₹21"], "D₁ = 2 × 1.05 = ₹2.10; 2.10 ÷ 0.05 = ₹42. ₹40 forgets to grow the dividend."),
    ],
    lens: [],
    reflect: "What happens to the Gordon value as the growth rate creeps up towards the required return, and why is that a warning sign?",
    summary: {
      points: [
        "Value = PV of all future dividends.",
        "Gordon: P₀ = D₁ ÷ (k − g), needs k > g.",
        "Use next year’s dividend, D₁ = D₀(1 + g).",
        "No growth: P₀ = D ÷ k.",
      ],
      memory: "D-one over k minus g.",
    },
  },
  {
    blockId: "relative-and-asset-valuation",
    name: "Relative and asset-based valuation",
    intro: "P/E, comparable firms and net asset value.",
    before: {
      q: "EPS is ₹20 and similar firms trade at 15 times earnings. Is ₹300 a reasonable value per share?",
      choices: [
        { label: "Yes, about ₹300", reveal: "Right. Value = EPS × P/E = 20 × 15 = ₹300, if the peers are truly similar." },
        { label: "No, you need the dividend", reveal: "The P/E method uses earnings and a market multiple, not dividends." },
      ],
    },
    lead: "Price = EPS × P/E of similar firms. Comparable company analysis borrows peers’ multiples. NAV = (assets − liabilities) ÷ shares. All are shortcuts to a DCF value.",
    check: [
      ask("Which method best suits a real-estate company with large physical assets?", "Net asset value", ["P/E method", "Gordon growth model", "Payback period"], "Asset-heavy firms are often valued on what they own minus what they owe."),
      ask("EPS is ₹12 and the right P/E is 20. The value per share is…", "₹240", ["₹32", "₹0.60", "₹1.67"], "Value = EPS × P/E = 12 × 20 = ₹240."),
      ask("Assets ₹80 crore, liabilities ₹30 crore, 2 crore shares. NAV per share is…", "₹25", ["₹40", "₹55", "₹15"], "(80 − 30) ÷ 2 = ₹25 a share."),
    ],
    lens: [],
    reflect: "Why might a fast-growing technology firm look expensive on P/E and worthless on NAV, yet still be a good investment?",
    summary: {
      points: [
        "P/E method: value = EPS × P/E.",
        "CCA: apply peers’ multiples such as P/E or EV/EBITDA.",
        "NAV = (assets − liabilities) ÷ shares.",
        "DCF: value = PV of expected cash flows.",
      ],
      memory: "Multiply earnings, or subtract debts from assets.",
    },
  },
];

export default lessons;

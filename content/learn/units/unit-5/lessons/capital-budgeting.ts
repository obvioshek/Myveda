import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "payback-and-arr",
    name: "Payback period and accounting rate of return",
    intro: "The two methods that ignore the time value of money.",
    before: {
      q: "A ₹1 lakh machine returns ₹30,000, ₹40,000 and ₹50,000 in its first three years. Does it pay back in 3 years?",
      choices: [
        { label: "Yes, exactly 3", reveal: "₹70,000 comes back in two years; only ₹30,000 of year 3’s ₹50,000 is needed." },
        { label: "A little sooner", reveal: "Right. 2 + 30,000 ÷ 50,000 = 2.6 years." },
      ],
    },
    lead: "Payback = time to recover the investment from cash inflows. ARR = average profit after depreciation ÷ average investment. Neither discounts future money.",
    check: [
      ask("Which capital budgeting method does NOT consider the time value of money?", "Payback period", ["Net present value", "Internal rate of return", "Profitability index"], "Payback and ARR are the traditional, non-discounting methods."),
      ask("A ₹60,000 project yields ₹15,000 a year. Its payback period is…", "4 years", ["0.25 years", "15 years", "6 years"], "Equal inflows: 60,000 ÷ 15,000 = 4 years."),
      ask("Average profit ₹12,000; investment ₹1,20,000 with no scrap. ARR on average investment is…", "20%", ["10%", "12%", "50%"], "Average investment = 1,20,000 ÷ 2 = ₹60,000; 12,000 ÷ 60,000 = 20%."),
    ],
    lens: [],
    reflect: "Where might a fast payback matter more than the highest total profit?",
    summary: {
      points: [
        "Capital budgeting selects long-term investments.",
        "Payback: time to recover cost; shorter is better.",
        "ARR = average profit ÷ average investment.",
        "Both ignore the time value of money.",
      ],
      memory: "How soon, and how much profit, but not when.",
    },
  },
  {
    blockId: "npv-and-discounted-payback",
    name: "Net present value and discounted payback",
    intro: "What a project adds after paying for its money.",
    before: {
      q: "A ₹1 lakh project returns ₹1,40,000 over 4 years. Is the value it adds ₹40,000?",
      choices: [
        { label: "Yes, ₹40,000", reveal: "That ignores timing. Discounted at 10%, the inflows are worth ₹1,11,557, so NPV is ₹11,557." },
        { label: "Less than ₹40,000", reveal: "Right. Later rupees are worth less today." },
      ],
    },
    lead: "NPV = PV of inflows − investment, at the cost of capital. NPV > 0 accept; < 0 reject. Discounted payback = time for discounted inflows to recover the cost.",
    check: [
      ask("Under NPV, intermediate cash inflows are assumed to be reinvested at…", "The cost of capital", ["The IRR", "The repo rate", "Zero"], "NPV discounts at the cost of capital, so it assumes reinvestment at that rate. IRR assumes reinvestment at the IRR."),
      ask("PV of inflows ₹2,40,000; investment ₹2,00,000. The NPV is…", "₹40,000", ["₹4,40,000", "1.2", "−₹40,000"], "NPV = 2,40,000 − 2,00,000 = ₹40,000. 1.2 is the profitability index."),
      ask("Compared with simple payback, discounted payback for the same project is…", "Longer", ["Shorter", "The same", "Always zero"], "Discounting shrinks each inflow, so it takes longer to recover the cost."),
    ],
    lens: [
      { pairing: 0, adds: "An undertaking is judged by what remains after its losses are set against its gains.", differs: "Valluvar weighs gain and loss in general. NPV discounts each future cash flow before comparing it with the outlay, so the link is a reading." },
    ],
    reflect: "Why might two analysts get different NPVs for the same project, and which input would you check first?",
    summary: {
      points: [
        "NPV = Σ CF ÷ (1 + r)ᵗ − I₀.",
        "Accept if NPV > 0.",
        "NPV assumes reinvestment at the cost of capital.",
        "Discounted payback ≥ simple payback.",
      ],
      memory: "Discount, subtract, keep if positive.",
    },
  },
  {
    blockId: "irr-and-profitability-index",
    name: "IRR and the profitability index",
    intro: "The rate a project earns, and value per rupee.",
    before: {
      q: "A project’s NPV is ₹11,557 at 10% and negative at 16%. Is its IRR above or below 10%?",
      choices: [
        { label: "Above 10%", reveal: "Right. NPV is still positive at 10%, so the zero point lies higher, at about 15.3%." },
        { label: "Below 10%", reveal: "If IRR were below 10%, NPV at 10% would be negative." },
      ],
    },
    lead: "IRR = discount rate where NPV = 0; accept if IRR > cost of capital. PI = PV of inflows ÷ investment; accept if PI > 1. For conflicts between exclusive projects, follow NPV.",
    check: [
      ask("IRR is the discount rate at which…", "NPV equals zero", ["NPV is highest", "Payback equals one year", "PI equals zero"], "At the IRR, the PV of inflows exactly equals the investment."),
      ask("PV of inflows ₹1,50,000; investment ₹1,20,000. The PI is…", "1.25", ["0.80", "₹30,000", "1.50"], "PI = 1,50,000 ÷ 1,20,000 = 1.25; ₹30,000 is the NPV."),
      ask("Which is a known weakness of IRR?", "Unconventional cash flows can give multiple IRRs", ["It ignores the time value of money", "It ignores cash flows after payback", "It uses accounting profit"], "IRR discounts all cash flows, but when signs change more than once there can be several IRRs."),
    ],
    lens: [],
    reflect: "Why do many managers prefer to quote IRR to their boards even though finance theory prefers NPV?",
    summary: {
      points: [
        "IRR: NPV = 0; accept if IRR > cost of capital.",
        "PI = PV inflows ÷ investment; accept if > 1.",
        "IRR assumes reinvestment at IRR.",
        "When rankings conflict, NPV wins.",
      ],
      memory: "IRR is the break-even rate; PI is value per rupee.",
    },
  },
];

export default lessons;

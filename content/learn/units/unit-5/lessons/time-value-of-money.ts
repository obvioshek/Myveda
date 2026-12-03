import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "time-preference-for-money",
    name: "Time preference for money",
    intro: "Why a rupee now beats a rupee later.",
    before: {
      q: "You can have ₹1,00,000 today or ₹1,00,000 in one year. Is there any reason to wait?",
      choices: [
        { label: "No, take it today", reveal: "Right. Money today can earn interest, keeps its buying power and is certain." },
        { label: "It makes no difference", reveal: "The amounts are equal but their value is not: today’s money can be invested, and next year’s may buy less or not arrive." },
      ],
    },
    lead: "People prefer money now because it can be invested, inflation erodes future money, the future is uncertain, and they want to consume now.",
    check: [
      ask("Which is NOT a reason for time preference for money?", "Future money is taxed at a higher rate", ["Investment opportunities for money now", "Inflation eroding purchasing power", "Uncertainty about the future"], "Tax is not one of the four reasons. The four are investment opportunity, inflation, uncertainty and present consumption."),
      ask("A firm worries that a customer may fail before paying next year. Which reason for time preference is this?", "Uncertainty of the future", ["Inflation", "Present consumption", "Investment opportunity"], "The risk that a promised payment never arrives is uncertainty, not a loss of buying power."),
      ask("Prices are rising 6% a year. ₹1,06,000 received in a year buys roughly what amount buys today?", "₹1,00,000", ["₹1,06,000", "₹94,000", "₹1,12,360"], "₹1,06,000 ÷ 1.06 = ₹1,00,000. Inflation cuts what future money can buy."),
    ],
    lens: [
      { pairing: 0, adds: "Everything that exists is subject to time, and so is the value of money.", differs: "The Gītā speaks of Time as the power that ends all things. Time preference for money rests on interest, risk and the chance to invest, so the link is a reading." },
    ],
    reflect: "Which of the four reasons matters most to you personally when you choose between money now and later, and why?",
    summary: {
      points: [
        "Money today is worth more than the same money later.",
        "Four reasons: investment opportunity, inflation, uncertainty, present consumption.",
        "The required rate of return measures how strongly the preference is felt.",
      ],
      memory: "Earn it, keep its value, be sure of it, use it now.",
    },
  },
  {
    blockId: "compounding-and-discounting",
    name: "Compounding and discounting",
    intro: "Moving money forward and back in time.",
    before: {
      q: "₹1,00,000 grows at 8% a year for 5 years. Is the result ₹1,40,000?",
      choices: [
        { label: "Yes, 8% × 5 = 40%", reveal: "That is simple interest. With compounding, interest earns interest, and the sum reaches ₹1,46,933." },
        { label: "No, it is more", reveal: "Right. ₹1,00,000 × (1.08)⁵ = ₹1,46,933." },
      ],
    },
    lead: "FV = PV × (1 + r)ⁿ carries money forward; PV = FV ÷ (1 + r)ⁿ brings it back. An annuity is an equal stream; a perpetuity is one that never ends, worth C ÷ r.",
    check: [
      ask("Converting a future cash flow into today’s value is called…", "Discounting", ["Compounding", "Annuitising", "Capitalising"], "Compounding moves money forward in time; discounting moves it back to today."),
      ask("₹6,000 is received every year for ever and the rate is 8%. The present value is…", "₹75,000", ["₹48,000", "₹6,480", "₹7,50,000"], "PV of a perpetuity = 6,000 ÷ 0.08 = ₹75,000."),
      ask("₹2,00,000 due in 3 years at 10% is worth about how much today?", "₹1,50,263", ["₹1,40,000", "₹2,66,200", "₹1,81,818"], "2,00,000 ÷ 1.331 = ₹1,50,263. ₹2,66,200 is the result of compounding, not discounting."),
    ],
    lens: [],
    reflect: "Think of a loan or saving plan you know. Is it an annuity, a lump sum, or a mix? How would you find its present value?",
    summary: {
      points: [
        "Compounding: FV = PV × (1 + r)ⁿ.",
        "Discounting: PV = FV ÷ (1 + r)ⁿ.",
        "Annuity: equal payments at regular intervals.",
        "Perpetuity: PV = C ÷ r.",
      ],
      memory: "Multiply to go forward, divide to come back.",
    },
  },
  {
    blockId: "types-of-return",
    name: "Kinds of return",
    intro: "Simple, compound, nominal, real, risk-free and the premium for risk.",
    before: {
      q: "A deposit pays 8% and prices rise 6%. Is your buying power growing by 8%?",
      choices: [
        { label: "Yes, by 8%", reveal: "That is the nominal return. Inflation takes most of it away." },
        { label: "By only about 2%", reveal: "Right. The real return is 1.08 ÷ 1.06 − 1 = 1.89%, roughly 8 − 6." },
      ],
    },
    lead: "Return = income + price change, as a % of the sum invested. Nominal includes inflation; real removes it. Expected return = risk-free return + risk premium.",
    check: [
      ask("Return from government treasury bills is usually taken as the…", "Risk-free return", ["Risk premium", "Real return", "Compound return"], "Government securities carry almost no default risk, so they set the risk-free rate."),
      ask("₹1,000 at 10% a year for 3 years, compounded, grows to…", "₹1,331", ["₹1,300", "₹1,310", "₹1,030"], "1,000 × 1.1³ = ₹1,331. ₹1,300 is the simple-interest answer."),
      ask("A share is expected to return 13% and the risk-free rate is 7%. The risk premium is…", "6%", ["13%", "20%", "7%"], "Risk premium = 13% − 7% = 6%, the extra return for bearing the share’s risk."),
    ],
    lens: [],
    reflect: "When a fund advertises a 12% return, what questions would you ask to know which kind of return it means?",
    summary: {
      points: [
        "Simple interest is on principal only; compound on principal plus interest.",
        "Real ≈ nominal − inflation; exactly (1 + n) ÷ (1 + i) − 1.",
        "Expected return = risk-free + risk premium.",
        "Higher expected return is not a guaranteed return.",
      ],
      memory: "Strip inflation for real; add a premium for risk.",
    },
  },
];

export default lessons;

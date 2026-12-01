import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "kinds-of-merger",
    name: "Mergers, acquisitions and their kinds",
    intro: "Combining firms: the main kinds of deal.",
    before: {
      q: "A car maker buys the company that supplies its tyres. Is that a horizontal merger?",
      choices: [
        { label: "Yes, both are in the car business", reveal: "They sit at different stages of one supply chain, so it is vertical." },
        { label: "No, it is vertical", reveal: "Right. A buyer combining with its supplier is a vertical deal." },
      ],
    },
    lead: "Merger: firms combine into one. Acquisition: one buys control of another. Kinds: horizontal (same line), vertical (supply chain), conglomerate (unrelated), reverse (private into listed).",
    check: [
      ask("Two competing telecom firms combining is a…", "Horizontal merger", ["Vertical merger", "Conglomerate merger", "Reverse merger"], "They operate at the same stage of the same industry."),
      ask("A private firm merging into a listed company to gain a listing quickly is a…", "Reverse merger", ["Horizontal merger", "Vertical merger", "Demerger"], "It lets the private firm become listed without an IPO."),
      ask("Which merger mainly aims at diversification across unrelated businesses?", "Conglomerate", ["Horizontal", "Vertical", "Reverse"], "Conglomerate deals join firms with no business link."),
    ],
    lens: [],
    reflect: "Pick a well-known Indian deal. Was it a merger or an acquisition, and which kind?",
    summary: {
      points: [
        "Merger: one combined entity. Acquisition: control bought.",
        "Horizontal, vertical, conglomerate, reverse.",
        "Approval: NCLT, CCI, SEBI.",
      ],
      memory: "Same line, supply chain, unrelated, or backdoor.",
    },
  },
  {
    blockId: "motives-and-process",
    name: "Why firms combine, and the steps of a deal",
    intro: "Synergy, and the five steps of a deal.",
    before: {
      q: "A buyer pays ₹60 crore above a target’s market value. Can the deal still be good for the buyer?",
      choices: [
        { label: "No, it overpaid", reveal: "Not necessarily. If synergy exceeds the ₹60 crore premium, the buyer still gains." },
        { label: "Yes, if synergy is larger", reveal: "Right. With ₹100 crore of synergy, the buyer keeps ₹40 crore." },
      ],
    },
    lead: "Synergy = V(AB) − V(A) − V(B). Buyer’s gain = synergy − premium. Process: strategy → due diligence → valuation and negotiation → agreement and financing → integration.",
    check: [
      ask("Combined value exceeding the sum of the separate firms’ values is called…", "Synergy", ["Goodwill", "Arbitrage", "Leverage"], "Synergy is the extra value from combining."),
      ask("A worth ₹300 crore, B worth ₹100 crore, combined ₹450 crore; A pays ₹130 crore for B. A’s gain is…", "₹20 crore", ["₹50 crore", "₹30 crore", "₹150 crore"], "Synergy ₹50 crore − premium ₹30 crore = ₹20 crore."),
      ask("A detailed check of the target’s finances, legal obligations and risks is…", "Due diligence", ["Integration", "Valuation", "Negotiation"], "Due diligence uncovers hidden debts, pending cases and other risks before signing."),
    ],
    lens: [
      { pairing: 0, adds: "A combination is judged by what each side gains and gives up, and by their relative strength.", differs: "Kauṭilya weighs alliances between kingdoms. A merger is justified mainly by synergy, a combined value greater than the sum of the parts, so the link is a reading." },
    ],
    reflect: "Why do you think post-merger integration, not the deal itself, is where most value is won or lost?",
    summary: {
      points: [
        "Synergy: cost or revenue.",
        "Buyer’s gain = synergy − premium.",
        "Steps: strategy, due diligence, valuation, agreement, integration.",
        "Other motives: expansion, diversification, tax, technology.",
      ],
      memory: "Find, check, price, sign, integrate.",
    },
  },
  {
    blockId: "valuation-and-risks-in-m-and-a",
    name: "Valuing a target, and why deals fail",
    intro: "Putting a value on a target, and the risks after signing.",
    before: {
      q: "Two firms with sound finances merge. Can the deal still fail?",
      choices: [
        { label: "No, the numbers were right", reveal: "Many deals with sound numbers fail on culture and integration." },
        { label: "Yes, through culture and integration", reveal: "Right. Daimler–Chrysler is the classic case." },
      ],
    },
    lead: "Valuation: DCF (PV of cash flows), CCA (peer multiples), asset-based (assets − liabilities). Risks: cultural misfit, overvaluation, regulation, employee resistance, integration.",
    check: [
      ask("Valuing a target using EV/EBITDA multiples of similar firms is…", "Comparable company analysis", ["Discounted cash flow", "Asset-based valuation", "Net present value"], "CCA applies peers’ market multiples to the target."),
      ask("The Daimler–Chrysler merger is often cited as an example of failure due to…", "Cultural clash", ["Regulatory rejection", "A tax dispute", "Lack of financing"], "Differences in management style and culture undermined integration."),
      ask("Assets ₹500 crore, liabilities ₹320 crore. Asset-based value is…", "₹180 crore", ["₹820 crore", "₹500 crore", "₹320 crore"], "Net assets = 500 − 320 = ₹180 crore."),
    ],
    lens: [],
    reflect: "If you led the integration after a merger, what would you do in the first 100 days to keep key people?",
    summary: {
      points: [
        "DCF, comparable companies, asset-based.",
        "Risks: culture, overvaluation, regulation, employees, integration.",
        "Price paid is not value created.",
      ],
      memory: "Pay for value, then manage the people.",
    },
  },
];

export default lessons;

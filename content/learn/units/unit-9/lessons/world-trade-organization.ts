import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "from-gatt-to-wto",
    name: "From GATT to the WTO",
    intro: "How a temporary agreement became a permanent organisation.",
    before: {
      q: "Is the WTO just GATT renamed?",
      choices: [
        { label: "Yes, the same thing", reveal: "The WTO is a permanent institution covering goods, services and IP, with binding dispute settlement." },
        { label: "No, a new institution", reveal: "Right. GATT was a provisional agreement on goods." },
      ],
    },
    lead: "GATT 1947: 23 parties incl. India, goods only. Havana Charter 1948 failed. Uruguay Round 1986–94 → Marrakesh 1994 → WTO 1995, Geneva. Principles: MFN, national treatment, bound tariffs, fair competition.",
    check: [
      ask("The WTO was established by the…", "Marrakesh Agreement of 1994", ["Havana Charter of 1948", "Bretton Woods Agreement of 1944", "Doha Declaration of 2001"], "Marrakesh concluded the Uruguay Round and created the WTO from 1995."),
      ask("Treating imported goods no worse than domestic goods once they have entered is…", "National treatment", ["Most-favoured-nation treatment", "Anti-dumping", "Tariff binding"], "MFN is about equal treatment among foreign partners; national treatment about foreign versus local."),
      ask("Which is TRUE of the WTO?", "Its dispute settlement is faster and more automatic", ["It covers only trade in goods, as GATT did", "Its agreements are mostly plurilateral ones", "It is a provisional agreement, not a body"], "The WTO strengthened dispute settlement and covers services and IP; its agreements bind all members."),
    ],
    lens: [],
    reflect: "Why do you think new WTO negotiating rounds have become so hard to conclude?",
    summary: {
      points: [
        "GATT 1947 → WTO 1995 (Marrakesh 1994).",
        "WTO: permanent, goods + services + IP.",
        "MFN; national treatment.",
        "Stronger dispute settlement.",
      ],
      memory: "A deal became an institution.",
    },
  },
  {
    blockId: "wto-structure-and-agreements",
    name: "Structure and main agreements",
    intro: "Who decides at the WTO, and under which rules.",
    before: {
      q: "Are TRIPS and TRIMs two names for the same agreement?",
      choices: [
        { label: "Yes, both are trade-related", reveal: "TRIPS covers intellectual property; TRIMs covers investment measures." },
        { label: "No, they differ", reveal: "Right. Ideas versus investment." },
      ],
    },
    lead: "Ministerial Conference (≥ every 2 years) → General Council (also DSB, TPRB) → councils for goods, services, TRIPS. Agreements: GATT 1994, GATS, TRIPS, TRIMs, AoA, TFA. AoA boxes: green, blue, amber.",
    check: [
      ask("Farm subsidies that distort trade and must be reduced fall in the…", "Amber box", ["Green box", "Blue box", "Red box"], "Green is allowed freely, blue is production-limited, amber faces cuts."),
      ask("The WTO’s supreme decision-making body is the…", "Ministerial Conference", ["General Council", "Dispute Settlement Body", "Trade Policy Review Body"], "It meets at least once every two years."),
      ask("Local-content requirements on foreign investors are restricted by…", "TRIMs", ["TRIPS", "GATS", "The Green Box"], "TRIMs disciplines investment measures that distort trade in goods."),
    ],
    lens: [
      { pairing: 0, adds: "Without rules, the strong devour the weak.", differs: "Kauṭilya justifies a ruler's power to punish. The WTO is an organisation of member states that negotiate trade rules and settle disputes, so the link is a reading." },
    ],
    reflect: "Should countries be free to subsidise their farmers? Argue one side using the AoA boxes.",
    summary: {
      points: [
        "Ministerial Conference > General Council (DSB, TPRB) > councils.",
        "GATT, GATS, TRIPS, TRIMs, AoA, TFA.",
        "Green, blue, amber boxes.",
        "Doha 2001: TRIPS and public health.",
      ],
      memory: "Goods, services, ideas, investment, farms.",
    },
  },
  {
    blockId: "dumping-and-anti-dumping",
    name: "Dumping and anti-dumping duty",
    intro: "Selling abroad below normal value, and the remedy.",
    before: {
      q: "Are all cheap imports dumping?",
      choices: [
        { label: "Yes, if they undercut local firms", reveal: "Efficient low-cost producers compete fairly. Dumping means selling below normal value." },
        { label: "No, only below normal value", reveal: "Right, and duty also needs proof of injury." },
      ],
    },
    lead: "Dumping: export price below normal value. Anti-dumping duty needs dumping, material injury and a causal link. Kinds: sporadic, predatory, persistent, reverse. India: DGTR investigates.",
    check: [
      ask("Selling below cost abroad to eliminate rivals, then raising prices, is…", "Predatory dumping", ["Sporadic dumping", "Persistent dumping", "Reverse dumping"], "The aim is to drive competitors out."),
      ask("Charging a higher price abroad than in the home market is…", "Reverse dumping", ["Predatory dumping", "Price-specie flow", "Transfer pricing"], "It is the opposite of ordinary dumping."),
      ask("Which is NOT required before imposing an anti-dumping duty?", "Proof that the exporter makes a loss", ["Evidence of dumping", "Material injury to domestic industry", "A causal link between the two"], "The test is price below normal value and injury, not the exporter’s overall profitability."),
    ],
    lens: [],
    reflect: "Who in India gains and who loses from anti-dumping duties on an input such as steel?",
    summary: {
      points: [
        "Dumping: below normal value.",
        "Duty needs dumping + injury + causal link.",
        "Sporadic, predatory, persistent, reverse.",
        "India: DGTR.",
      ],
      memory: "Below normal, injury, link.",
    },
  },
];

export default lessons;

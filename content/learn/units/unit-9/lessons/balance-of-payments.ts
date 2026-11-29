import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "structure-of-the-bop",
    name: "The accounts in the balance of payments",
    intro: "Reading a country’s accounts with the world.",
    before: {
      q: "Can a country run a trade deficit while its forex reserves rise?",
      choices: [
        { label: "No, a deficit drains reserves", reveal: "Services, remittances and capital inflows can more than offset a goods deficit." },
        { label: "Yes, if other inflows cover it", reveal: "Right. The BoP adds up all the accounts." },
      ],
    },
    lead: "Current account: goods, services, income, transfers. Capital account: capital transfers, non-produced assets. Financial account: FDI, FPI, loans, reserves. Autonomous = above the line; accommodating = below.",
    check: [
      ask("Remittances sent home by Indians working abroad are recorded in the…", "Current account", ["Capital account", "Financial account", "Balance of trade"], "They are current transfers."),
      ask("The balance of trade measures…", "Exports minus imports of goods", ["All current transactions", "Capital inflows", "Forex reserve changes"], "It covers merchandise only."),
      ask("Drawing on forex reserves to cover a deficit is a…", "Accommodating transaction", ["Autonomous transaction", "Current transfer", "Merchandise trade"], "It happens because of the BoP gap, not for its own sake."),
    ],
    lens: [],
    reflect: "Why might a country prefer a current account deficit financed by FDI to one financed by short-term loans?",
    summary: {
      points: [
        "BoP: double-entry, flow, always balances on paper.",
        "Current, capital, financial accounts.",
        "BOT = goods only.",
        "Autonomous vs accommodating.",
      ],
      memory: "Trade and income, then ownership, then reserves.",
    },
  },
  {
    blockId: "bop-disequilibrium",
    name: "Disequilibrium and its correction",
    intro: "When the gap persists, and how to close it.",
    before: {
      q: "India’s BoP balanced on paper in 1991. Was it in equilibrium?",
      choices: [
        { label: "Yes, it balanced", reveal: "It balanced only because reserves ran down and emergency loans were taken. Autonomous items were deeply in deficit." },
        { label: "No, it was in deficit", reveal: "Right. Disequilibrium is about autonomous transactions." },
      ],
    },
    lead: "Types: cyclical, structural, short-run, long-run, exchange-rate. Causes: economic, social (demonstration effect), political. Correction: import controls, export promotion, devaluation, exchange controls, capital inflows, IMF support.",
    check: [
      ask("Importing luxury goods to imitate lifestyles in rich countries is the…", "Demonstration effect", ["Leontief paradox", "Infant industry effect", "Price–specie flow"], "It is a social cause of BoP deficits."),
      ask("A BoP deficit caused by a recession abroad that cuts demand for exports is…", "Cyclical disequilibrium", ["Structural disequilibrium", "Exchange-rate disequilibrium", "Long-run equilibrium"], "It follows the trade cycle."),
      ask("Which measure corrects a deficit by raising the price of imports?", "Tariffs", ["Export subsidies", "Lower interest rates", "Revaluation of the currency"], "Tariffs make imports dearer, cutting demand for them."),
    ],
    lens: [],
    reflect: "What are the risks of using import controls to fix a deficit for many years?",
    summary: {
      points: [
        "Disequilibrium = persistent autonomous gap.",
        "Cyclical, structural, short-run, long-run, exchange-rate.",
        "Demonstration effect.",
        "Controls, promotion, devaluation, exchange controls, IMF.",
      ],
      memory: "Find the cause, then pick the cure.",
    },
  },
  {
    blockId: "exchange-rate-regimes",
    name: "Exchange-rate regimes, depreciation and devaluation",
    intro: "How countries set the value of their money.",
    before: {
      q: "The rupee falls from ₹83 to ₹85 a dollar in the market. Is that a devaluation?",
      choices: [
        { label: "Yes, its value fell", reveal: "A market fall in a floating currency is depreciation. Devaluation is a deliberate cut in a pegged rate." },
        { label: "No, depreciation", reveal: "Right. The market moved it, not an official decision." },
      ],
    },
    lead: "Regimes: floating, soft peg, hard peg, merged currency. More stability means less policy independence. Depreciation: market-driven (floating). Devaluation: deliberate (pegged). Impossible trinity.",
    check: [
      ask("A deliberate official reduction in a pegged currency’s value is…", "Devaluation", ["Depreciation", "Revaluation", "Appreciation"], "It is a policy decision under a fixed or pegged regime."),
      ask("Which regime gives a country no independent monetary policy?", "Merged currency", ["Floating rate", "Soft peg", "Managed float"], "Members of a currency union share one central bank’s policy."),
      ask("India’s exchange-rate regime is best described as a…", "Managed float", ["Hard peg", "Currency union", "Gold standard"], "The market sets the rupee, with RBI intervention to curb volatility."),
    ],
    lens: [],
    reflect: "Would India be better off with a fixed rupee? What would it gain and lose?",
    summary: {
      points: [
        "Floating, soft peg, hard peg, merged.",
        "Stability ↔ independence.",
        "Depreciation (market) vs devaluation (policy).",
        "Impossible trinity.",
      ],
      memory: "Market falls depreciate; governments devalue.",
    },
  },
];

export default lessons;

import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "fdi-and-fpi",
    name: "FDI, FPI and the kinds of FDI",
    intro: "Investment with control, and investment without it.",
    before: {
      q: "A foreign fund buys 4% of an Indian listed company for ₹2,000 crore. Is that FDI?",
      choices: [
        { label: "Yes, it is a huge sum", reveal: "Size does not decide it. Below 10% of a listed company is portfolio investment." },
        { label: "No, it is FPI", reveal: "Right. The 10% line, not the amount, separates them." },
      ],
    },
    lead: "FDI: lasting interest and control, ≥ 10% of voting power (OECD). FPI: financial assets, no control, more liquid and volatile. Kinds: horizontal, vertical, conglomerate; greenfield, brownfield; inward, outward.",
    check: [
      ask("Under the OECD benchmark, FDI begins at ownership of…", "10% of voting power", ["5% of voting power", "26% of voting power", "51% of voting power"], "At 10% or more the investor is assumed to have a lasting interest."),
      ask("A carmaker buying its tyre supplier abroad is…", "Vertical FDI", ["Horizontal FDI", "Conglomerate FDI", "Portfolio investment"], "It moves into another stage of its own supply chain."),
      ask("Which is a feature of FPI rather than FDI?", "High liquidity and volatility", ["Management control", "Technology transfer", "Long-term commitment"], "Portfolio holdings can be sold quickly."),
    ],
    lens: [],
    reflect: "Why do governments usually welcome FDI more warmly than FPI?",
    summary: {
      points: [
        "FDI: control, long-term, 10%+.",
        "FPI: no control, liquid, volatile.",
        "Horizontal, vertical, conglomerate.",
        "Greenfield vs brownfield; inward vs outward.",
      ],
      memory: "A say and a stake: FDI.",
    },
  },
  {
    blockId: "motives-and-impact-of-fdi",
    name: "Why firms invest abroad, and who gains",
    intro: "Motives for FDI, and its gains and losses.",
    before: {
      q: "Tata Motors bought Jaguar Land Rover to gain brands and technology. Was that market-seeking FDI?",
      choices: [
        { label: "Yes, to sell more cars", reveal: "Its main aim was strategic assets: brands, design and technology." },
        { label: "No, strategic-asset-seeking", reveal: "Right. It bought capabilities it did not have." },
      ],
    },
    lead: "Dunning’s motives: market-, resource-, efficiency- and strategic-asset-seeking. Host gains capital, technology, jobs; loses some profits and autonomy. Home gains profits and scale; may lose jobs.",
    check: [
      ask("FDI undertaken to secure raw materials is…", "Resource-seeking", ["Market-seeking", "Efficiency-seeking", "Strategic-asset-seeking"], "It aims at natural resources or cheap inputs."),
      ask("Which is a cost of FDI to the host country?", "Repatriation of profits", ["Technology transfer", "New jobs", "Capital inflow"], "Profits sent home are an outflow from the host."),
      ask("Moving assembly to lower-cost locations to gain scale is…", "Efficiency-seeking FDI", ["Market-seeking FDI", "Resource-seeking FDI", "Portfolio investment"], "It rationalises production across countries."),
    ],
    lens: [
      { pairing: 0, adds: "Concessions can draw people and enterprise to where they are needed.", differs: "Kauṭilya settles people on new land within the state. FDI is investment by a foreign firm that gives it lasting control of an enterprise, so the link is a reading." },
    ],
    reflect: "Think of a foreign company in your region. Which motive brought it, and who has gained most?",
    summary: {
      points: [
        "Market, resource, efficiency, strategic asset.",
        "Host: capital, tech, jobs vs repatriation, autonomy.",
        "Home: profits vs job loss.",
      ],
      memory: "Sell, source, save, acquire.",
    },
  },
  {
    blockId: "theories-of-internationalisation",
    name: "Theories of internationalisation",
    intro: "Why firms produce abroad, and how they expand.",
    before: {
      q: "A firm has strong technology and Brazil is an attractive market, but licensing is cheap and safe. Will it invest?",
      choices: [
        { label: "Yes, O and L are present", reveal: "Without an internalisation advantage, licensing wins. OLI needs all three." },
        { label: "Probably not; it may license", reveal: "Right. FDI needs O, L and I together." },
      ],
    },
    lead: "OLI (Dunning): Ownership, Location, Internalisation, all needed. Hymer: market imperfections. Transaction cost: cheapest governance. Uppsala: gradual steps, psychic distance. Network: relationships.",
    check: [
      ask("The eclectic paradigm of FDI was proposed by…", "John Dunning", ["Raymond Vernon", "Michael Porter", "Paul Krugman"], "Dunning combined ownership, location and internalisation advantages."),
      ask("The Uppsala model says firms internationalise…", "Gradually, starting with psychically close markets", ["Immediately through greenfield plants everywhere", "Only through licensing", "Only to the largest markets first"], "It stresses learning from experience and low psychic distance."),
      ask("In OLI, the ‘I’ explains why a firm…", "Keeps operations in-house instead of licensing", ["Chooses a particular country to produce in", "Has a strong brand or technology edge", "Raises its capital in foreign markets"], "Internalisation: controlling activities within the firm."),
    ],
    lens: [],
    reflect: "Trace the international expansion of one Indian firm. Does it fit the Uppsala stages?",
    summary: {
      points: [
        "OLI: ownership, location, internalisation.",
        "Hymer: market imperfections.",
        "Uppsala: gradual, psychic distance.",
        "Transaction cost; network approach.",
      ],
      memory: "Own, locate, internalise.",
    },
  },
];

export default lessons;

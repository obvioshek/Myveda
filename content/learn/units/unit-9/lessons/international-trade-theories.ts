import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "classical-trade-theories",
    name: "Mercantilism, absolute and comparative advantage",
    intro: "Gains from specialising in what you do relatively best.",
    before: {
      q: "Portugal makes both wine and cloth more cheaply than England. Should it trade?",
      choices: [
        { label: "No, it is better at both", reveal: "Ricardo showed both gain if each specialises where its relative advantage is greatest." },
        { label: "Yes, comparative advantage", reveal: "Right. Portugal specialises in wine, England in cloth." },
      ],
    },
    lead: "Mercantilism: maximise exports, hoard gold; trade is zero-sum. Smith: absolute advantage. Ricardo: comparative advantage, based on lower opportunity cost.",
    check: [
      ask("Specialising in goods with the lowest opportunity cost is…", "Comparative advantage", ["Absolute advantage", "Mercantilism", "Factor endowment"], "Ricardo’s principle compares opportunity costs."),
      ask("Which doctrine viewed trade as a zero-sum game aimed at accumulating gold?", "Mercantilism", ["Comparative advantage", "New trade theory", "Product life cycle theory"], "Mercantilists thought one nation’s gain was another’s loss."),
      ask("Country A needs 2 hours for rice and 4 for cloth; B needs 3 and 9. A should specialise in…", "Cloth", ["Rice", "Both", "Neither"], "Cloth costs A 2 units of rice but B 3; A’s comparative advantage is in cloth, though it is better at both."),
    ],
    lens: [
      { pairing: 0, adds: "Trade with other lands was treated as a source of prosperity, to be managed with knowledge.", differs: "Kauṭilya manages trade for one state's gain. Classical theories explain the gains from trade for both partners through absolute and comparative advantage, so the link is a reading." },
    ],
    reflect: "Does India’s trade pattern follow comparative advantage? Pick one export to argue it.",
    summary: {
      points: [
        "Mercantilism: exports good, imports bad, gold is wealth.",
        "Hume: price–specie flow.",
        "Smith: absolute advantage.",
        "Ricardo: comparative advantage.",
      ],
      memory: "Relatively best, not absolutely best.",
    },
  },
  {
    blockId: "factor-endowment-and-product-life-cycle",
    name: "Factor endowments, Leontief and the product life cycle",
    intro: "What a country has, and where products are made as they age.",
    before: {
      q: "The US, rich in capital, was found to export labour-intensive goods. Whose theory did this challenge?",
      choices: [
        { label: "Ricardo’s", reveal: "Ricardo’s model uses only labour productivity. The finding challenged Heckscher–Ohlin." },
        { label: "Heckscher–Ohlin’s", reveal: "Right. That is the Leontief paradox." },
      ],
    },
    lead: "H–O: export goods using abundant factors. Leontief paradox: US exports were labour-intensive. Vernon’s PLC: production shifts to low-cost countries as products standardise. Linder: similar countries trade similar goods.",
    check: [
      ask("Which theory says countries export goods that use their abundant factors intensively?", "Heckscher–Ohlin", ["Product life cycle", "Mercantilism", "Absolute advantage"], "It is the factor endowment theory."),
      ask("The product life cycle theory of trade was put forward by…", "Raymond Vernon", ["Wassily Leontief", "Staffan Linder", "Paul Krugman"], "Vernon described new, maturing and standardised stages."),
      ask("Two-way trade in similar cars between Germany and France is best explained by…", "Country similarity theory", ["Absolute advantage", "Mercantilism", "Heckscher–Ohlin"], "Linder: similar incomes create similar demand, and intra-industry trade."),
    ],
    lens: [],
    reflect: "Think of a product that moved from rich countries to cheaper ones over your lifetime. Does Vernon’s theory fit?",
    summary: {
      points: [
        "H–O: factor endowments.",
        "Leontief paradox: US exports labour-intensive.",
        "Vernon: new → maturing → standardised.",
        "Linder: intra-industry trade.",
      ],
      memory: "Abundance, ageing, similarity.",
    },
  },
  {
    blockId: "modern-trade-theories",
    name: "New trade theory, Porter’s diamond and trade policy",
    intro: "Scale, strategy and clusters in trade.",
    before: {
      q: "Is the Boeing–Airbus duopoly explained by natural endowments?",
      choices: [
        { label: "Yes, factor abundance", reveal: "No country has a natural endowment for aircraft. Scale and first-mover advantage explain it." },
        { label: "No, by scale and early entry", reveal: "Right. That is new trade theory." },
      ],
    },
    lead: "New trade theory (Krugman): scale, first-mover, network effects. Global strategic rivalry: entry barriers. Porter’s diamond: factor conditions, demand conditions, related industries, firm strategy and rivalry, plus government and chance.",
    check: [
      ask("Which is NOT one of the four elements of Porter’s diamond?", "Exchange-rate regime", ["Factor conditions", "Demand conditions", "Related and supporting industries"], "The four are factor conditions, demand conditions, related and supporting industries, and firm strategy, structure and rivalry."),
      ask("New trade theory is associated with…", "Paul Krugman", ["Adam Smith", "Raymond Vernon", "Eli Heckscher"], "Krugman stressed economies of scale and first-mover advantage."),
      ask("Protecting a new domestic industry until it can compete is the…", "Infant industry argument", ["Leontief paradox", "Price–specie flow", "Demonstration effect"], "It justifies temporary protection, not permanent shelter."),
    ],
    lens: [],
    reflect: "Pick an Indian industry cluster. Which corners of Porter’s diamond make it strong?",
    summary: {
      points: [
        "Krugman: scale, first-mover, networks.",
        "Global strategic rivalry: R&D, patents, scale barriers.",
        "Porter: four elements + government + chance.",
        "Infant industry: temporary protection.",
      ],
      memory: "Scale, first move, clusters.",
    },
  },
];

export default lessons;

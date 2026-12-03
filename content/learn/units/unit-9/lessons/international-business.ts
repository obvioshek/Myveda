import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "scope-of-international-business",
    name: "International business and how firms enter markets",
    intro: "What crosses borders, and how firms enter.",
    before: {
      q: "A firm lets a foreign company use its brand for a royalty. Is that foreign direct investment?",
      choices: [
        { label: "Yes, it is abroad", reveal: "No capital is invested and no control is taken. It is licensing." },
        { label: "No, it is licensing", reveal: "Right. Licensing earns fees without owning operations abroad." },
      ],
    },
    lead: "International business = trade (merchandise and services), licensing and franchising, and investment (FDI and FPI). Entry modes rise in control and risk from exporting to greenfield investment.",
    check: [
      ask("Trade in IT services and consulting is called…", "Invisible trade", ["Merchandise trade", "Visible trade", "Portfolio investment"], "Services cannot be seen crossing the border, so they are invisible."),
      ask("Which entry mode gives the most control and needs the most investment?", "Greenfield investment", ["Licensing", "Exporting through agents", "Contract production"], "Building one’s own facility abroad gives full control at the highest cost."),
      ask("A firm has a local manufacturer abroad make goods for it, without investing equity. This is…", "Contract production", ["Joint venture", "Greenfield investment", "Acquisition"], "The firm buys production capacity under contract."),
    ],
    lens: [
      { pairing: 0, adds: "Good ideas can come from any direction, so it pays to stay open to them.", differs: "The verse is a prayer for auspicious thoughts. International business covers trade, investment and operations across borders, so the link is a reading." },
    ],
    reflect: "Pick an Indian firm that operates abroad. Which entry mode did it use first, and which later?",
    summary: {
      points: [
        "Merchandise and service trade.",
        "Licensing and franchising.",
        "FDI (control) and FPI (no control).",
        "Entry ladder: export → license → contract → JV → acquire → greenfield.",
      ],
      memory: "Sell, license, share, own.",
    },
  },
  {
    blockId: "environment-and-kinds-of-firm",
    name: "The international environment and kinds of firm",
    intro: "The conditions abroad, and how firms organise to meet them.",
    before: {
      q: "Coca-Cola sells nearly the same drink everywhere. Is it a multi-domestic firm?",
      choices: [
        { label: "Yes, it is in many countries", reveal: "Multi-domestic firms adapt to each market. Coca-Cola standardises; that is a global strategy." },
        { label: "No, it is global", reveal: "Right. Standard products and central control mark a global firm." },
      ],
    },
    lead: "Environments: political, economic, socio-cultural, technological, competitive. Firms: domestic, international, multinational (adapts locally), global (standardises), transnational (both).",
    check: [
      ask("A firm that combines global efficiency with local responsiveness and shares learning across units is…", "Transnational", ["Domestic", "International", "Global"], "The transnational pursues integration and responsiveness together."),
      ask("Hofstede’s dimensions belong to which environment?", "Socio-cultural", ["Economic", "Political", "Technological"], "They compare national cultures."),
      ask("McDonald’s offering vegetarian burgers in India shows…", "Local adaptation", ["Global standardisation", "Export promotion", "Portfolio investment"], "It adapts the menu to local religious and dietary norms."),
    ],
    lens: [],
    reflect: "Name a brand that adapts heavily to India and one that does not. Why do you think each chose its path?",
    summary: {
      points: [
        "PESTC environments abroad.",
        "International, multinational, global, transnational.",
        "Multinational adapts; global standardises; transnational does both.",
      ],
      memory: "Adapt, standardise, or both.",
    },
  },
  {
    blockId: "drivers-of-globalisation",
    name: "Drivers of globalisation",
    intro: "The forces pulling economies together.",
    before: {
      q: "Did globalisation happen mainly because of trade agreements?",
      choices: [
        { label: "Yes, policy did it", reveal: "Policy mattered, but technology, cost, market and competitive forces did too." },
        { label: "No, several forces together", reveal: "Right. Yip lists market, cost, government and competitive drivers, with technology underneath." },
      ],
    },
    lead: "Drivers: technological, political/government, economic/cost, market, competitive. India’s 1991 reforms are a policy driver. Globalisation can also slow or reverse.",
    check: [
      ask("Container shipping and the internet are examples of which driver?", "Technological", ["Government", "Market", "Competitive"], "They cut the cost of moving goods and information."),
      ask("Regional trade agreements such as ASEAN are…", "Political (government) drivers", ["Cost (scale) drivers", "Competitive (rival) drivers", "Market (customer) drivers"], "They lower trade barriers by policy."),
      ask("Converging consumer tastes and global brands are…", "Market drivers", ["Cost drivers", "Government drivers", "Technological drivers"], "They create common demand across countries."),
    ],
    lens: [],
    reflect: "Which globalisation driver has most affected the industry you know best?",
    summary: {
      points: [
        "Technological, political, economic/cost, market, competitive.",
        "Yip: market, cost, government, competitive.",
        "Can reverse: trade wars, reshoring.",
      ],
      memory: "Connect, open, pull, push.",
    },
  },
];

export default lessons;

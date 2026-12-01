import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "international-monetary-fund",
    name: "The International Monetary Fund",
    intro: "The lender to countries short of foreign exchange.",
    before: {
      q: "Is the SDR a currency people can spend?",
      choices: [
        { label: "Yes, an IMF currency", reveal: "It is a reserve asset held by governments and the IMF, not money in circulation." },
        { label: "No, a reserve asset", reveal: "Right. Its value comes from a basket of five currencies." },
      ],
    },
    lead: "IMF: Bretton Woods 1944, set up 1945, operating 1947, Washington. Quotas set votes and borrowing. SDR (1969): dollar, euro, renminbi, yen, pound. SBA short-term; EFF medium-term; SAPs structural.",
    check: [
      ask("In the IMF, a member’s voting power and borrowing access are decided by its…", "Quota", ["GDP rank", "SDR allocation alone", "Population"], "Quotas set contributions, votes and access."),
      ask("Which currency is NOT in the SDR basket?", "Swiss franc", ["Chinese renminbi", "Japanese yen", "British pound"], "The five are the dollar, euro, renminbi, yen and pound."),
      ask("Medium-term IMF support for persistent BoP problems, tied to structural reform, is the…", "Extended Fund Facility", ["Stand-By Arrangement", "IDA credit", "Generalised System of Preferences"], "The SBA is short-term; the EFF is longer, with deeper reforms."),
    ],
    lens: [
      { pairing: 0, adds: "Support given in time of need builds lasting friendship.", differs: "The hymn praises an individual's generosity. The IMF lends to member countries from pooled resources, under conditions, to correct balance-of-payments problems, so the link is a reading." },
    ],
    reflect: "Were the IMF’s conditions in 1991 good for India in the long run? What is the case on each side?",
    summary: {
      points: [
        "IMF: stability, BoP support.",
        "Quota → votes and borrowing.",
        "SDR 1969; five-currency basket.",
        "SBA, EFF, SAPs; conditionality.",
      ],
      memory: "IMF stabilises.",
    },
  },
  {
    blockId: "world-bank-group",
    name: "The World Bank Group",
    intro: "Five institutions for development.",
    before: {
      q: "Does the IFC lend mainly to governments?",
      choices: [
        { label: "Yes, like the IBRD", reveal: "The IFC finances private enterprises; IBRD and IDA lend to governments." },
        { label: "No, to private firms", reveal: "Right. The IFC is the private-sector arm." },
      ],
    },
    lead: "World Bank Group (1944, Washington): IBRD (loans to middle-income), IDA (concessional, poorest), IFC (private sector), MIGA (political-risk insurance), ICSID (investment disputes). India is not in ICSID.",
    check: [
      ask("Which institution gives concessional loans and grants to the poorest countries?", "IDA", ["IBRD", "IFC", "MIGA"], "IDA is the soft-lending arm."),
      ask("Political-risk insurance for foreign investors is provided by…", "MIGA", ["ICSID", "IMF", "UNCTAD"], "MIGA guarantees against expropriation, war and transfer restrictions."),
      ask("The key distinction between the IMF and the World Bank is that the World Bank focuses on…", "Long-term development finance", ["Short-term BoP support", "Exchange-rate surveillance", "Trade dispute settlement"], "The IMF handles stability and BoP support."),
    ],
    lens: [],
    reflect: "Which World Bank Group institution would matter most to an Indian infrastructure firm investing in Africa?",
    summary: {
      points: [
        "IBRD, IDA, IFC, MIGA, ICSID.",
        "IMF = stability; WB = development.",
        "India not in ICSID.",
      ],
      memory: "Lend, give, back, insure, settle.",
    },
  },
  {
    blockId: "unctad",
    name: "UNCTAD",
    intro: "The UN’s voice on trade and development.",
    before: {
      q: "Can UNCTAD settle trade disputes and enforce rulings like the WTO?",
      choices: [
        { label: "Yes, it is a UN body", reveal: "UNCTAD has no enforcement power; it researches, advises and negotiates." },
        { label: "No, it advocates", reveal: "Right. Enforcement belongs to the WTO." },
      ],
    },
    lead: "UNCTAD: 1964, Geneva, UN body for trade and development. Achievements: GSP, debt-relief advocacy, commodity stabilisation, technology transfer. Structure: Conference, Trade and Development Board, Secretariat. Limited enforcement.",
    check: [
      ask("UNCTAD was founded in…", "1964", ["1944", "1947", "1995"], "It was set up in 1964 in Geneva."),
      ask("The scheme under which developed countries give tariff preferences to developing countries is the…", "Generalised System of Preferences", ["Most-favoured-nation clause", "Special Drawing Right", "Trade Facilitation Agreement"], "GSP was championed by UNCTAD."),
      ask("A key limitation of UNCTAD is its…", "Limited enforcement power", ["Lack of members", "Focus on rich countries only", "Inability to publish research"], "It cannot impose binding rules."),
    ],
    lens: [],
    reflect: "Does a body without enforcement power still matter? Give an example of how UNCTAD shaped policy.",
    summary: {
      points: [
        "UNCTAD 1964, Geneva.",
        "GSP, debt relief, commodities, technology.",
        "Conference, TDB, Secretariat.",
        "No enforcement.",
      ],
      memory: "Stabilise, develop, advocate.",
    },
  },
];

export default lessons;

import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "institutional-finance",
    name: "Institutional finance and how it developed",
    intro: "The organised system that finances small industry.",
    before: {
      q: "Is institutional finance just loans from commercial banks?",
      choices: [
        { label: "Yes, mainly banks", reveal: "Development institutions such as SIDBI and NABARD refinance, guarantee and advise as well." },
        { label: "No, a wider system", reveal: "Right. Banks, NBFCs, funds, insurers and development institutions." },
      ],
    },
    lead: "Institutional finance: organised funding and support for business. Milestones: RBI 1934/35, IFCI 1948, SFC Act 1951, IDBI 1964, RRBs 1975, NABARD and EXIM 1982, SIDBI 1990, NSE 1994.",
    check: [
      ask("The State Financial Corporations Act was passed in…", "1951", ["1934", "1964", "1982"], "It allowed states to set up SFCs."),
      ask("NABARD and EXIM Bank were both established in…", "1982", ["1975", "1990", "1964"], "Both began in 1982."),
      ask("Regional Rural Banks were established in…", "1975", ["1955", "1982", "1994"], "RRBs were set up to serve rural areas."),
    ],
    lens: [
      { pairing: 0, adds: "Productive people can establish themselves when given capital on easy terms.", differs: "Kauṭilya's help is the king's to settlers on new land. Institutional finance for small industries comes from banks and specialised development institutions, so the link is a reading." },
    ],
    reflect: "Why do you think specialised development institutions were needed alongside commercial banks?",
    summary: {
      points: [
        "Banks, NBFCs, funds, insurers, brokers, development institutions.",
        "Milestones from 1934 to 1994.",
        "Priority sector lending to MSEs.",
      ],
      memory: "Banks lend; institutions build.",
    },
  },
  {
    blockId: "key-institutions",
    name: "SIDBI, NABARD, EXIM Bank, NSIC and state institutions",
    intro: "Matching a small firm’s need to the right institution.",
    before: {
      q: "Does the World Bank directly finance small industries in India?",
      choices: [
        { label: "Yes, it funds development", reveal: "It lends to governments for projects, not to individual small firms." },
        { label: "No", reveal: "Right. SIDBI and NSIC support small firms directly." },
      ],
    },
    lead: "SIDBI: MSME finance and refinance. NABARD: rural and agricultural credit. EXIM: export-import finance. NSIC: marketing, technology, procurement. ECGC: export credit insurance. SFCs: fixed assets. SIDCs: infrastructure.",
    check: [
      ask("Which of these are NOT directly financing small-scale industries?", "World Bank and IMF", ["SIDBI and NSIC", "SIDBI and IDBI", "NSIC and SFCs"], "The World Bank and IMF deal with governments, not individual small firms."),
      ask("Export credit insurance against a foreign buyer’s non-payment is provided by…", "ECGC", ["NABARD", "SIDC", "RRBs"], "The Export Credit Guarantee Corporation."),
      ask("Helping MSMEs take part in government procurement is a role of…", "NSIC", ["EXIM Bank", "NABARD", "IMF"], "NSIC supports marketing and tenders."),
    ],
    lens: [],
    reflect: "Which institution in the table would matter most to a small firm in your district, and why?",
    summary: {
      points: [
        "SIDBI, NABARD, EXIM, NSIC, ECGC.",
        "SFCs: fixed assets; SIDCs: infrastructure.",
        "Challenges: weak proposals, cost overruns, the loan gap.",
      ],
      memory: "Funds, farms, exports, markets.",
    },
  },
];

export default lessons;

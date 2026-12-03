import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "mis-and-tps",
    name: "Transaction processing and management information systems",
    intro: "From recorded transactions to management reports.",
    before: {
      q: "A till records each sale. Is that an MIS?",
      choices: [
        { label: "Yes, it is a computer system", reveal: "Recording each sale is transaction processing. An MIS summarises it into reports for managers." },
        { label: "No, a TPS", reveal: "Right. The TPS feeds the MIS." },
      ],
    },
    lead: "TPS records routine transactions. MIS (hardware, software, data, people, procedures, models) turns them into regular reports for planning and control. Data ≠ information.",
    check: [
      ask("Point-of-sale billing and payroll processing are examples of a…", "Transaction processing system", ["Decision support system", "Executive information system", "Expert system"], "They record routine, high-volume transactions."),
      ask("Which is NOT a component of an MIS?", "Competitors’ shareholders", ["Hardware and software", "People who use it", "Procedures and data"], "An MIS is built from hardware, software, data, people and procedures."),
      ask("An MIS report that highlights only branches 20% below target applies…", "Management by exception", ["Line balancing", "Benchmarking", "Data warehousing"], "It draws attention to departures from plan."),
    ],
    lens: [
      { pairing: 0, adds: "Information is useful when it is gathered systematically, checked and sent to the decision-maker.", differs: "Kauṭilya's informants are spies. MIS and transaction processing systems record a firm's routine transactions and turn them into reports for managers, so the link is a reading." },
    ],
    reflect: "Which report would make your own work easier if someone built it for you? What data would it need?",
    summary: {
      points: [
        "TPS: record routine transactions.",
        "MIS: integrated, management-oriented reports.",
        "Components: hardware, software, data, people, procedures.",
        "Evolution: manual → ERP → cloud and AI.",
      ],
      memory: "Record, then report.",
    },
  },
  {
    blockId: "decision-support-systems",
    name: "Decision levels, DSS and EIS",
    intro: "Matching information systems to kinds of decision.",
    before: {
      q: "Does a DSS take decisions for managers?",
      choices: [
        { label: "Yes, it automates them", reveal: "A DSS supports judgement with data and models; managers still decide." },
        { label: "No, it supports them", reveal: "Right. It helps with semi-structured and unstructured decisions." },
      ],
    },
    lead: "Operational → structured (TPS); tactical → semi-structured (MIS, DSS); strategic → unstructured (DSS, EIS). DSS kinds: data-, model-, knowledge-, document-, communication-driven.",
    check: [
      ask("Unstructured decisions are mostly taken at the…", "Strategic level", ["Operational level", "Clerical level", "Transaction level"], "Top managers face novel, long-term, non-routine choices."),
      ask("A DSS built on optimisation and forecasting models is…", "Model-driven", ["Data-driven", "Document-driven", "Communication-driven"], "It relies on quantitative models."),
      ask("A system that gives top management a quick view of key metrics is an…", "Executive information system", ["Transaction processing system", "Operational database", "Expert payroll system"], "EIS summarises key indicators for executives."),
    ],
    lens: [],
    reflect: "Name a semi-structured decision in your work. What would a useful DSS for it show you?",
    summary: {
      points: [
        "Operational/structured; tactical/semi; strategic/unstructured.",
        "TPS records, MIS reports, DSS analyses, EIS overviews.",
        "Five kinds of DSS.",
      ],
      memory: "Record, report, analyse, oversee.",
    },
  },
  {
    blockId: "ai-and-big-data",
    name: "Artificial intelligence and big data",
    intro: "Very large data, and machines that learn from it.",
    before: {
      q: "Is “validity” one of the core Vs of big data?",
      choices: [
        { label: "Yes, one of the Vs", reveal: "The core Vs are volume, velocity, variety and veracity, often with value." },
        { label: "No, not a core V", reveal: "Right. Validity is not part of the standard list." },
      ],
    },
    lead: "Big data: volume, velocity, variety, veracity (and value). AI learns from data to predict, classify and support or automate decisions. Risks: bias, privacy, poor data.",
    check: [
      ask("The V of big data that refers to the speed at which data arrive is…", "Velocity", ["Volume", "Variety", "Veracity"], "Velocity is speed; volume is size."),
      ask("Which of these together define big data?", "Volume, variety, velocity and veracity", ["Volume, validity, velocity and vision", "Value, vendor, variety and volume", "Variety, validity, viability and vision"], "These four are the standard Vs."),
      ask("A model that flags unusual card transactions in real time is an example of…", "AI applied to fraud detection", ["Transaction processing only", "A packing list", "Line balancing"], "It learns normal patterns and flags exceptions."),
    ],
    lens: [
      { pairing: 1, adds: "Tools do not replace the understanding that directs them.", differs: "The Gītā distinguishes the self from the body. AI and big data analytics find patterns in large data sets, and people remain answerable for how they are used, so the link is a reading." },
    ],
    reflect: "Where would you not want an AI system to make decisions without a human check?",
    summary: {
      points: [
        "Vs: volume, velocity, variety, veracity (+ value).",
        "AI: learning, prediction, decision support.",
        "Risks: bias, privacy, data quality.",
      ],
      memory: "Big, fast, varied, uncertain, valuable.",
    },
  },
];

export default lessons;

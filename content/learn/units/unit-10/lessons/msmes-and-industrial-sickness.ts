import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "micro-small-and-medium-enterprises",
    name: "Micro, small and medium enterprises",
    intro: "Defining, valuing and supporting small enterprises.",
    before: {
      q: "Under the 2025 limits, is a unit with ₹2 crore investment and ₹8 crore turnover micro?",
      choices: [
        { label: "No, too big", reveal: "Micro limits are ₹2.5 crore investment and ₹10 crore turnover; it is within both." },
        { label: "Yes, micro", reveal: "Right. It is within both micro limits." },
      ],
    },
    lead: "MSMED Act 2006. Composite test (investment + turnover) since 2020; 2025 limits: micro ₹2.5 cr/₹10 cr, small ₹25 cr/₹100 cr, medium ₹125 cr/₹500 cr. Kinds: manufacturing, ancillary, service. Udyam, ZED, CGTMSE.",
    check: [
      ask("The legal framework for MSMEs in India is the…", "MSMED Act, 2006", ["Companies Act, 1956", "FEMA, 1999", "Factories Act, 1948"], "The Micro, Small and Medium Enterprises Development Act."),
      ask("Small units that supply parts to larger industries are…", "Ancillary industries", ["Service industries", "Cottage industries only", "Drone units"], "They traditionally sell most of their output to parent units."),
      ask("The current MSME registration that replaced Udyog Aadhaar is…", "Udyam Registration", ["IEC (Importer Exporter Code)", "GSTIN (GST registration) only", "ZED (Zero Defect Zero Effect) certification"], "Udyam Registration began in 2020."),
    ],
    lens: [
      { pairing: 0, adds: "Opportunities do not come to those who only wait for them.", differs: "The verse is general advice on effort. MSMEs are defined by limits on investment and turnover and supported through specific schemes, so the link is a reading." },
    ],
    reflect: "Why might a growing small firm hesitate to cross into the next size category?",
    summary: {
      points: [
        "MSMED Act 2006.",
        "Composite criteria; 2025 limits.",
        "Manufacturing, ancillary, service.",
        "Udyam, ZED, CGTMSE, CLCSS.",
      ],
      memory: "Investment and turnover decide the size.",
    },
  },
  {
    blockId: "industrial-sickness",
    name: "Industrial sickness and its remedies",
    intro: "Why small units fall sick, and how they recover or close.",
    before: {
      q: "Under the older RBI criteria, is a unit with net worth eroded by 30% a sick unit?",
      choices: [
        { label: "Yes, it has losses", reveal: "The older criteria required erosion of 50% or more, plus overdue loans and two years of operation." },
        { label: "Not yet", reveal: "Right. The threshold was 50% erosion." },
      ],
    },
    lead: "Historical RBI criteria: ≥ 2 years running, repayment overdue > 1 year, net worth eroded ≥ 50%. Causes: financial, operational, market and planning, management, external. Remedies: detect early, finance, infrastructure, technology, marketing, training, rehabilitate or close. BIFR abolished 2016; IBC.",
    check: [
      ask("Which is one of the older RBI criteria for a sick small unit?", "Net worth eroded by 50% or more by losses", ["Profits falling for one quarter of the year", "Operating for less than one year since start", "Having more than 50 workers on its rolls"], "Erosion of half the net worth was one of three conditions."),
      ask("Diversion of funds and disputes between partners are which cause of sickness?", "Management", ["External", "Market", "Technological"], "They arise inside the firm’s management."),
      ask("The body that handled sick-industry revival until it was abolished in 2016 was…", "BIFR", ["SIDBI", "NABARD", "KVIC"], "The Board for Industrial and Financial Reconstruction."),
    ],
    lens: [
      { pairing: 1, adds: "Recovery begins with taking responsibility oneself.", differs: "The Gītā speaks of a person mastering the self. Industrial sickness is diagnosed from financial warning signs and treated through rehabilitation, so the link is a reading." },
    ],
    reflect: "Which cause of sickness is most within a small owner’s control, and what early warning would you watch?",
    summary: {
      points: [
        "Older RBI criteria: 2 years, 1 year overdue, 50% erosion.",
        "Causes: financial, operational, market, management, external.",
        "Remedies: detect, finance, upgrade, rehabilitate or close.",
        "BIFR → IBC (2016).",
      ],
      memory: "Detect, fund, revive, or exit.",
    },
  },
];

export default lessons;

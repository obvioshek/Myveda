import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "business-plan",
    name: "The business plan",
    intro: "A written roadmap for a venture.",
    before: {
      q: "Should the executive summary be written first?",
      choices: [
        { label: "Yes, it comes first", reveal: "It appears first but is best written last, once the rest of the plan is clear." },
        { label: "No, last", reveal: "Right. It summarises everything that follows." },
      ],
    },
    lead: "A business plan sets out objectives, strategies, activities, timelines and financial projections. Ten parts from executive summary to financial projections. Uses: clarity, milestones, capital estimates, investors.",
    check: [
      ask("The section stating the amount of capital needed and how it will be used is the…", "Funding request", ["Executive summary", "Market analysis", "Company description"], "It specifies the money required and its use."),
      ask("Forecasts of revenue, profit and loss and cash flow appear under…", "Financial projections", ["Sales strategy", "Competitive analysis", "Management and organisation"], "They show the expected financial results."),
      ask("Which is NOT a main purpose of a business plan?", "Guaranteeing that the venture will succeed", ["Attracting investors", "Estimating capital requirements", "Clarifying the business idea"], "A plan reduces uncertainty; it cannot remove it."),
    ],
    lens: [
      { pairing: 0, adds: "A plan states how to begin, with what resources, where and when, and what to do if things go wrong.", differs: "Kauṭilya's counsel guides a ruler's undertakings. A business plan also sets out the market, finances and organisation of a venture for lenders and investors." },
    ],
    reflect: "Write a one-paragraph executive summary for an idea you have had. What did writing it reveal?",
    summary: {
      points: [
        "Plan = objectives + strategies + operations + finances.",
        "Ten components.",
        "A living document.",
      ],
      memory: "What, for whom, how, with what money.",
    },
  },
  {
    blockId: "feasibility-analysis",
    name: "Feasibility analysis: technical and market",
    intro: "Checking viability before investing.",
    before: {
      q: "Is the main aim of a feasibility study to persuade investors to fund the project?",
      choices: [
        { label: "Yes, to win funding", reveal: "Its main aim is an objective test of viability; persuading investors is the business plan’s job." },
        { label: "No, to assess viability", reveal: "Right. It asks whether the project should go ahead at all." },
      ],
    },
    lead: "Feasibility: objective test of viability before investing. Technical: location, layout, machinery, technology, infrastructure, manpower, EIA. Market: outlook, segments, size, demand–supply, share, pricing, competitors, barriers.",
    check: [
      ask("What is the primary objective of a feasibility study?", "To judge a project’s chances before major investment", ["To persuade investors to fund a project", "To record the history of a business", "To outline the technical development process"], "It tests viability objectively."),
      ask("Assessing labour availability, training needs and costs is part of…", "Technical feasibility (manpower planning)", ["Market feasibility (demand analysis)", "The executive summary of the plan", "The funding request to investors"], "Manpower is a technical feasibility parameter."),
      ask("The broad area chosen for a plant, as distinct from the exact plot, is the…", "Location", ["Site", "Layout", "Segment"], "Location is the region; site is the plot."),
    ],
    lens: [],
    reflect: "Which feasibility question would you find hardest to answer honestly about your own idea?",
    summary: {
      points: [
        "Feasibility: viability before investment.",
        "Technical: make and run it.",
        "Market: enough demand.",
        "Feasibility ≠ marketing plan.",
      ],
      memory: "Can we make it, will they buy it.",
    },
  },
];

export default lessons;

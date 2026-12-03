import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "data-warehousing",
    name: "Data warehousing and ETL",
    intro: "Integrated history for analysis.",
    before: {
      q: "Is a data warehouse just the operational database copied each night?",
      choices: [
        { label: "Yes, a copy", reveal: "It integrates and cleans data from many systems and keeps history for analysis." },
        { label: "No, integrated history", reveal: "Right. It is built for analysis, not daily transactions." },
      ],
    },
    lead: "Data warehouse: subject-oriented, integrated, time-variant, non-volatile (Inmon). ETL: extract, transform, load, refresh. Operational DB = current; warehouse = historical.",
    check: [
      ask("The correct order of building a data warehouse is…", "Extract, transform and clean, store, present", ["Present, store, extract, transform", "Transform, extract, present, store", "Store, present, transform, extract"], "Data are pulled out, cleaned, loaded, then reported."),
      ask("A database recording today’s orders, constantly updated, is an…", "Operational database", ["Data warehouse", "Data mart of history", "Knowledge base"], "Warehouses hold historical data for analysis."),
      ask("Which is a limitation of data warehousing?", "High cost and complex integration", ["It breaks down data silos", "It gives cross-department insight", "It acts as corporate memory"], "The others are advantages."),
    ],
    lens: [],
    reflect: "What question about your organisation’s past could you answer if all its data were in one warehouse?",
    summary: {
      points: [
        "Subject-oriented, integrated, time-variant, non-volatile.",
        "ETL: extract, transform, load, refresh.",
        "Operational DB: current; warehouse: history.",
      ],
      memory: "Extract, transform, load.",
    },
  },
  {
    blockId: "data-mining",
    name: "Data mining",
    intro: "Finding hidden patterns in large data.",
    before: {
      q: "Is data mining the same as storing data in a warehouse?",
      choices: [
        { label: "Yes, both handle data", reveal: "The warehouse stores; mining analyses to find patterns." },
        { label: "No, mining discovers patterns", reveal: "Right. Mining digs into what the warehouse holds." },
      ],
    },
    lead: "Data mining finds hidden patterns using statistics and machine learning. Steps: collect, store, prepare, mine, present. Uses: segmentation, credit risk, fraud, sentiment, market baskets.",
    check: [
      ask("Grouping customers with similar buying behaviour is…", "Customer segmentation", ["Sentiment analysis", "ETL", "Line balancing"], "Clustering customers into segments is a core mining task."),
      ask("Judging whether online reviews are positive or negative is…", "Sentiment analysis", ["Credit scoring", "Data warehousing", "Bill of entry"], "It mines text for opinion."),
      ask("Which step comes immediately before mining in the data-mining process?", "Preparing (cleaning) the data", ["Presenting the results to users", "Collecting data from sources", "Refreshing the data warehouse"], "Data are prepared, then algorithms are applied."),
    ],
    lens: [],
    reflect: "What pattern would you most like to find in your organisation’s data, and how would you test it is real?",
    summary: {
      points: [
        "Mining discovers; warehouse stores.",
        "Collect, store, prepare, mine, present.",
        "Segmentation, credit risk, fraud, sentiment.",
      ],
      memory: "Dig for patterns, then test them.",
    },
  },
  {
    blockId: "knowledge-management",
    name: "Knowledge management",
    intro: "Capturing and sharing what an organisation knows.",
    before: {
      q: "A senior nurse’s feel for when a patient is getting worse: is that explicit knowledge?",
      choices: [
        { label: "Yes, it is knowledge", reveal: "It is personal and hard to write down, so it is tacit." },
        { label: "No, tacit", reveal: "Right. Tacit knowledge lives in experience." },
      ],
    },
    lead: "KM: discover, capture, organise, share and apply. Tacit (personal, hard to codify) vs explicit (documented). Nonaka–Takeuchi SECI cycle.",
    check: [
      ask("Knowledge documented in manuals and procedures is…", "Explicit knowledge", ["Tacit knowledge", "Implicit bias", "Sentiment"], "It can be written down and shared easily."),
      ask("Which comes first in the KM process?", "Discovering (identifying) knowledge", ["Sharing and applying knowledge", "Organising (storing) knowledge", "Capturing (recording) knowledge"], "Discover → capture → organise → share and apply."),
      ask("Converting tacit knowledge into a written guide is, in SECI terms,…", "Externalisation", ["Socialisation", "Combination", "Internalisation"], "Tacit to explicit is externalisation."),
    ],
    lens: [
      { pairing: 0, adds: "Stored learning serves a deeper understanding beyond itself.", differs: "The Upaniṣad ranks all learning below knowledge of the imperishable. Knowledge management captures, shares and applies what an organisation knows, so the link is a reading." },
    ],
    reflect: "What tacit knowledge in your team would be lost if one person left tomorrow?",
    summary: {
      points: [
        "Tacit vs explicit.",
        "Discover, capture, organise, share and apply.",
        "SECI: socialisation, externalisation, combination, internalisation.",
      ],
      memory: "Out of heads, into use.",
    },
  },
  {
    blockId: "technological-change",
    name: "Technological change and its management",
    intro: "From invention to everyday use.",
    before: {
      q: "Is creating a new technology the same as innovation?",
      choices: [
        { label: "Yes", reveal: "Creating it is invention. Innovation is applying it commercially." },
        { label: "No, that is invention", reveal: "Right. Invention, then innovation, then diffusion." },
      ],
    },
    lead: "Stages: invention, innovation, diffusion. Eight steps: gaps, select, involve, promote acceptance, incentives, training, pilot, manage expectations. MVP to learn early; manage resistance.",
    check: [
      ask("The stage in which a technology spreads and is widely adopted is…", "Diffusion", ["Invention", "Innovation", "Obsolescence"], "Diffusion is the spread of adoption."),
      ask("A basic version of a product released early to learn from users is an…", "MVP (minimum viable product)", ["ETL (extract, transform, load)", "SDR (special drawing right)", "EIS (executive information system)"], "It tests ideas cheaply before full investment."),
      ask("Which step should come before full roll-out of a new system?", "Pilot testing", ["Continuous improvement", "Abandoning training", "Removing user involvement"], "A pilot catches problems on a small scale."),
    ],
    lens: [
      { pairing: 1, adds: "Change is a journey from the unfamiliar towards what is better understood.", differs: "The prayer seeks spiritual liberation. Technological change alters products and processes and must be managed for its effects on work and people, so the link is a reading." },
    ],
    reflect: "Recall a technology change you lived through at work or college. What made people adopt it, or resist it?",
    summary: {
      points: [
        "Invention → innovation → diffusion.",
        "Eight steps from gaps to managing expectations.",
        "MVP; cross-functional teams; manage resistance.",
      ],
      memory: "Invent, innovate, diffuse, adopt.",
    },
  },
];

export default lessons;

import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "transformation-process",
    name: "Operations and the transformation process",
    intro: "Turning inputs into goods and services.",
    before: {
      q: "A bank branch makes nothing physical. Does it have operations to manage?",
      choices: [
        { label: "No, it is a service", reveal: "Services also transform inputs (staff, systems, customer requests) into outputs (completed transactions)." },
        { label: "Yes, it transforms inputs", reveal: "Right. Every organisation has a transformation process." },
      ],
    },
    lead: "OM manages the transformation of inputs into outputs. Production systems: job, batch, mass, continuous. Productivity = outputs ÷ inputs.",
    check: [
      ask("An oil refinery that runs non-stop on a standard product uses…", "Continuous production", ["Job production", "Batch production", "Project production"], "Very high volume and a non-stop flow mark continuous production."),
      ask("A unit makes 2,000 units with 500 labour hours. Labour productivity is…", "4 units an hour", ["0.25 units an hour", "2,500 units", "1,500 units"], "2,000 ÷ 500 = 4 units an hour."),
      ask("Building a single custom bridge is an example of…", "Job (project) production", ["Mass production", "Batch production", "Continuous production"], "It is a one-off, customised output."),
    ],
    lens: [
      { pairing: 0, adds: "Every action draws on a place, a doer, tools and effort, and on factors beyond control.", differs: "The Gītā analyses action in general. The transformation process converts inputs into goods and services and adds value at each stage, so the link is a reading." },
    ],
    reflect: "Describe the transformation process in an organisation you know: what goes in, what happens, what comes out?",
    summary: {
      points: [
        "Inputs → transformation → outputs, with feedback.",
        "Job, batch, mass, continuous.",
        "Productivity = outputs ÷ inputs.",
        "Services: intangible, perishable, customer present.",
      ],
      memory: "In, transformed, out.",
    },
  },
  {
    blockId: "decision-areas-in-operations",
    name: "Decisions operations managers make",
    intro: "The recurring choices in running operations.",
    before: {
      q: "Is deciding where to build a factory a short-term operational decision?",
      choices: [
        { label: "Yes, it is about operations", reveal: "Location ties up capital for years; it is a long-term decision." },
        { label: "No, it is long-term", reveal: "Right. Location, capacity and process are long-term." },
      ],
    },
    lead: "Five areas: strategic, process, quality, capacity/location/layout, operational. Supported by product design, forecasting and supply chain management.",
    check: [
      ask("Choosing between making a component in-house and buying it is a…", "Process decision", ["Quality decision", "Scheduling decision", "Marketing decision"], "Make-or-buy is part of designing how the product is made."),
      ask("Which is a short-term operational decision?", "Deciding this week’s production schedule", ["Choosing a plant location", "Selecting the production technology", "Setting long-term capacity"], "Scheduling is day-to-day; the others commit the firm for years."),
      ask("Coordinating suppliers, production, warehousing and distribution is…", "Supply chain management", ["Assembly line balancing", "Competitive benchmarking", "Job evaluation and grading"], "SCM manages the flow from suppliers to customers."),
    ],
    lens: [],
    reflect: "Which competitive priority does a business you know lead on: cost, quality, speed or flexibility? How does its operation show it?",
    summary: {
      points: [
        "Strategic, process, quality, capacity/location/layout, operational.",
        "Supported by design, forecasting, SCM.",
        "Priorities: cost, quality, speed, dependability, flexibility.",
      ],
      memory: "Compete, make, check, place, run.",
    },
  },
];

export default lessons;

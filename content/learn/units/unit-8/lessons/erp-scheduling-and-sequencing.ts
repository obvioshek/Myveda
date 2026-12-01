import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "enterprise-resource-planning",
    name: "Enterprise resource planning (ERP)",
    intro: "One system for the whole firm.",
    before: {
      q: "Is ERP mainly a software installation that the IT team can finish alone?",
      choices: [
        { label: "Yes, it is software", reveal: "ERP changes processes across departments; people and data are where projects succeed or fail." },
        { label: "No, it changes how the firm works", reveal: "Right. It integrates processes on one shared database." },
      ],
    },
    lead: "ERP integrates finance, supply chain, manufacturing, sales and HR on one database. It is modular. Implementation: mobilise, scope, configure, migrate data, test, train, go live, support.",
    check: [
      ask("The main advantage of ERP is…", "All departments use the same real-time data", ["It removes the need for accountants", "It replaces all managers’ decisions", "It needs no training"], "A single database removes data silos and conflicting figures."),
      ask("The steady addition of new requirements during a project is called…", "Scope creep", ["Line balancing", "Go-live", "Data migration"], "It is a leading cause of ERP overruns."),
      ask("Moving legacy data into the new system is the step called…", "Data migration", ["User acceptance testing", "Mobilisation", "Post go-live support"], "Data is extracted, cleaned, transformed and loaded into ERP."),
    ],
    lens: [
      { pairing: 0, adds: "Parts that depend on one another are best managed as one whole.", differs: "Kauṭilya's constituents are elements of a state. ERP integrates a firm's functions, such as finance, production and sales, on one shared system, so the link is a reading." },
    ],
    reflect: "Where in an organisation you know do two departments keep different versions of the same data? What does that cost?",
    summary: {
      points: [
        "ERP: integrated, single database, real-time.",
        "Modular: finance, SCM, manufacturing, sales, HR.",
        "Eight implementation steps.",
        "Risks: cost, scope creep, customisation.",
      ],
      memory: "One database, one truth.",
    },
  },
  {
    blockId: "scheduling-and-loading",
    name: "Scheduling and loading",
    intro: "Timing jobs and assigning them to machines.",
    before: {
      q: "A planner assigns jobs to machines without checking their capacity. Which kind of loading is this?",
      choices: [
        { label: "Finite loading", reveal: "Finite loading respects capacity limits." },
        { label: "Infinite loading", reveal: "Right. It ignores capacity and may produce overloads." },
      ],
    },
    lead: "Forward scheduling: start ASAP. Backward: plan from due date. Infinite loading ignores capacity; finite respects it. Loading = which centre; sequencing = which order.",
    check: [
      ask("Scheduling that works back from the due date is…", "Backward scheduling", ["Forward scheduling", "Infinite loading", "Line balancing"], "It plans each operation’s latest start from the due date."),
      ask("Which approach tends to raise work-in-progress inventory?", "Forward scheduling", ["Backward scheduling", "Finite loading", "Just-in-time"], "Jobs start early and wait for later stages or for their due dates."),
      ask("Deciding which of several waiting jobs a machine processes first is…", "Sequencing", ["Loading", "Location", "Forecasting"], "Sequencing orders the queue at a work centre."),
    ],
    lens: [
      { pairing: 1, adds: "A demanding load is managed by giving each period its assigned task.", differs: "Kauṭilya schedules the king's own day. Scheduling and loading assign jobs to work centres and set their timing within capacity, so the link is a reading." },
    ],
    reflect: "In your own week, do you schedule forward or backward from deadlines? What does each cost you?",
    summary: {
      points: [
        "Forward vs backward scheduling.",
        "Infinite vs finite loading.",
        "Loading ≠ sequencing.",
        "Monitor: activities, outputs, outcomes, impact.",
      ],
      memory: "When, where, in what order.",
    },
  },
  {
    blockId: "sequencing-rules",
    name: "Priority rules and Johnson’s rule",
    intro: "Choosing the order of jobs.",
    before: {
      q: "Running jobs in arrival order (FCFS) is fair. Does it also give the shortest average waiting time?",
      choices: [
        { label: "Yes, it is fairest", reveal: "Fair is not fastest. SPT cut average completion time from 15.4 to 13 days here." },
        { label: "No, SPT does", reveal: "Right. Shortest processing time first minimises average completion time." },
      ],
    },
    lead: "FCFS, SPT, EDD, LPT, least slack, critical ratio (time left ÷ work left). Johnson’s rule (two machines): smallest time on M1 → front; on M2 → back; repeat.",
    check: [
      ask("Which rule minimises the average completion (flow) time of jobs on one machine?", "SPT", ["FCFS", "LPT", "EDD"], "Short jobs first means fewer jobs waiting on average."),
      ask("A job is due in 3 days and needs 5 days of work. Its critical ratio is…", "0.6, so it is behind schedule", ["1.67, ahead of schedule", "2, on time", "8, ahead of schedule"], "CR = 3 ÷ 5 = 0.6 < 1."),
      ask("In Johnson’s rule, if a job’s smallest time is on machine 2, it is placed…", "As late as possible", ["As early as possible", "In the middle", "On machine 1 only"], "Short final operations belong at the end of the sequence."),
    ],
    lens: [],
    reflect: "Which priority rule do you use for your own to-do list? What does it make you neglect?",
    summary: {
      points: [
        "SPT: least average flow time.",
        "EDD: least lateness.",
        "CR = time left ÷ work left; < 1 behind.",
        "Johnson: M1 smallest → front; M2 smallest → back.",
      ],
      memory: "Short first is fast; due first is punctual.",
    },
  },
];

export default lessons;

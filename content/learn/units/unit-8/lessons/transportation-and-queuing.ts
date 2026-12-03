import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "transportation-problem",
    name: "The transportation problem",
    intro: "The cheapest way to ship from many sources to many destinations.",
    before: {
      q: "Does the North-West Corner method look at transport costs?",
      choices: [
        { label: "Yes, it minimises cost", reveal: "NWC allocates by position only, starting top-left. It ignores costs." },
        { label: "No, it ignores them", reveal: "Right. That is why LCM and VAM usually start cheaper." },
      ],
    },
    lead: "Balanced: supply = demand (else add a dummy). Initial solutions: NWC (position), LCM (cheapest cell), VAM (penalties). A basic solution has m + n − 1 occupied cells; fewer is degeneracy.",
    check: [
      ask("A transportation problem with 4 sources and 5 destinations needs how many occupied cells in a basic solution?", "8", ["9", "20", "5"], "m + n − 1 = 4 + 5 − 1 = 8."),
      ask("Which method uses penalties to make its allocations?", "Vogel’s Approximation Method", ["North-West Corner Method", "Least Cost (Matrix Minima) Method", "Hungarian assignment method"], "VAM’s penalty is the difference between the two lowest costs in a row or column."),
      ask("Total supply is 500 and total demand 450. To balance the problem you…", "Add a dummy destination needing 50", ["Add a dummy source of 50", "Cut each supply by 10%", "Ignore the extra"], "A dummy destination with zero cost absorbs the extra supply."),
    ],
    lens: [
      { pairing: 0, adds: "Right choice depends on clearly knowing what should and should not be done.", differs: "The Gītā describes moral discernment. The transportation problem is a linear programming method for the least-cost shipping plan, so the link is a reading." },
    ],
    reflect: "Where else, outside freight, could you use the transportation model?",
    summary: {
      points: [
        "Balanced: supply = demand; else a dummy.",
        "NWC, LCM, VAM for a starting solution.",
        "Occupied cells = m + n − 1.",
        "Fewer = degeneracy; add ε.",
      ],
      memory: "Balance, start, count, improve.",
    },
  },
  {
    blockId: "queuing-theory",
    name: "Queuing theory",
    intro: "Why queues form, and how long they get.",
    before: {
      q: "A teller serves 10 an hour and 8 arrive an hour. Is there no queue, since capacity exceeds demand?",
      choices: [
        { label: "Yes, no queue", reveal: "Arrivals are random and bunch up. The average wait here is 24 minutes." },
        { label: "No, queues still form", reveal: "Right. Utilisation of 80% still means waiting." },
      ],
    },
    lead: "ρ = λ ÷ μ < 1 for stability. M/M/1: L = ρ ÷ (1 − ρ), Lq = ρ² ÷ (1 − ρ), W = 1 ÷ (μ − λ), Wq = ρ ÷ (μ − λ). Balking, reneging, jockeying.",
    check: [
      ask("Leaving a queue after waiting for some time, without being served, is…", "Reneging", ["Balking", "Jockeying", "Collusion"], "Balking is not joining at all; jockeying is switching lines."),
      ask("λ = 6 an hour, μ = 8 an hour. The traffic intensity is…", "0.75", ["1.33", "2", "0.25"], "ρ = 6 ÷ 8 = 0.75."),
      ask("λ = 6, μ = 8 (M/M/1). Average time a customer spends in the system is…", "0.5 hour", ["2 hours", "0.125 hour", "0.375 hour"], "W = 1 ÷ (8 − 6) = 0.5 hour. 0.375 hour is the wait in the queue alone."),
    ],
    lens: [],
    reflect: "Where have you balked, reneged or jockeyed recently? What would have kept you in line?",
    summary: {
      points: [
        "ρ = λ ÷ μ < 1.",
        "L = ρ ÷ (1 − ρ); W = 1 ÷ (μ − λ).",
        "Little’s law: L = λW.",
        "Balking, reneging, jockeying.",
      ],
      memory: "Busy near full means waits near forever.",
    },
  },
];

export default lessons;

import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "critical-path-method",
    name: "Networks, the critical path and float",
    intro: "Finding the chain of tasks that cannot slip.",
    before: {
      q: "Is the critical path the path with the most activities?",
      choices: [
        { label: "Yes, most activities", reveal: "It is the longest in time, not in number of activities." },
        { label: "No, the longest in time", reveal: "Right. It sets the minimum project duration." },
      ],
    },
    lead: "Forward pass: ES, EF. Backward pass: LS, LF. Total float = LS − ES. Zero float = critical. Free float: delay without affecting successors’ earliest start.",
    check: [
      ask("Activities on the critical path have a total float of…", "Zero", ["One", "The project duration", "Any positive value"], "Any delay in them delays the whole project."),
      ask("An activity has ES = 5 and LS = 9. Its total float is…", "4 days", ["14 days", "9 days", "5 days"], "Total float = LS − ES = 9 − 5 = 4."),
      ask("Path P–Q takes 12 days and path R–S–T takes 10 days. The project duration is…", "12 days", ["10 days", "22 days", "11 days"], "The longest path sets the duration."),
    ],
    lens: [],
    reflect: "Think of an event or move you planned. Which tasks were on its critical path?",
    summary: {
      points: [
        "Critical path = longest-duration path.",
        "Total float = LS − ES; zero on critical path.",
        "Free float: no effect on successors.",
        "Crashing shortens critical activities at a cost.",
      ],
      memory: "Longest path, zero float.",
    },
  },
  {
    blockId: "pert-time-estimates",
    name: "PERT and three time estimates",
    intro: "Planning when durations are uncertain.",
    before: {
      q: "tₒ = 4, tₘ = 6, tₚ = 14 days. Is the expected time 6 days, the most likely?",
      choices: [
        { label: "Yes, 6 days", reveal: "The long pessimistic tail pulls the expected time up: (4 + 24 + 14) ÷ 6 = 7." },
        { label: "No, 7 days", reveal: "Right. tₑ = (tₒ + 4tₘ + tₚ) ÷ 6 = 7." },
      ],
    },
    lead: "PERT: three time estimates; tₑ = (tₒ + 4tₘ + tₚ) ÷ 6; σ² = [(tₚ − tₒ) ÷ 6]². Beta distribution for activities. CPM: one known time; time–cost trade-off.",
    check: [
      ask("tₒ = 2, tₘ = 5, tₚ = 8. The expected time is…", "5", ["4", "6", "15"], "(2 + 20 + 8) ÷ 6 = 5."),
      ask("tₒ = 3 and tₚ = 15. The standard deviation of the activity time is…", "2", ["4", "12", "3"], "(15 − 3) ÷ 6 = 2."),
      ask("Which technique is better suited to a research project with uncertain durations?", "PERT", ["CPM", "Johnson’s rule", "Least Cost Method"], "PERT handles uncertainty with three estimates."),
    ],
    lens: [],
    reflect: "Next time you estimate how long a task will take, give three estimates. How different is the expected time from your usual single guess?",
    summary: {
      points: [
        "tₑ = (tₒ + 4tₘ + tₚ) ÷ 6.",
        "σ = (tₚ − tₒ) ÷ 6.",
        "PERT: uncertain, event-oriented. CPM: known, activity-oriented, crashing.",
        "Project variance = Σ critical-path variances.",
      ],
      memory: "One, four, one, over six.",
    },
  },
];

export default lessons;

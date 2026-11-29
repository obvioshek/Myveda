import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "danhof-and-cole",
    name: "Danhof’s and Cole’s classifications",
    intro: "Classifying entrepreneurs by response to change and way of deciding.",
    before: {
      q: "A trader adopts digital payments only when customers stop carrying cash. Which Danhof type?",
      choices: [
        { label: "Drone", reveal: "A drone refuses change even at a loss. This trader changes when forced." },
        { label: "Fabian", reveal: "Right. Fabian entrepreneurs change only when compelled." },
      ],
    },
    lead: "Danhof: innovative, adoptive, Fabian, drone. Cole: empirical (experience), rational (systematic), cognitive (expert advice).",
    check: [
      ask("An entrepreneur who refuses to change even when it causes losses is a…", "Drone entrepreneur", ["Fabian entrepreneur", "Adoptive entrepreneur", "Cognitive entrepreneur"], "Drones cling to old methods."),
      ask("Copying and modifying innovations already proven by others is…", "Adoptive entrepreneurship", ["Innovative entrepreneurship", "Drone entrepreneurship", "Empirical entrepreneurship"], "Adoptive (imitative) entrepreneurs follow proven ideas."),
      ask("In Cole’s classification, one who relies on experience and established practice is…", "Empirical", ["Rational", "Cognitive", "Fabian"], "Empirical entrepreneurs go by rule of thumb."),
    ],
    lens: [],
    reflect: "Which Danhof type best describes your own response to new technology?",
    summary: {
      points: [
        "Danhof: innovative, adoptive, Fabian, drone.",
        "Cole: empirical, rational, cognitive.",
        "Don’t mix the two lists.",
      ],
      memory: "How fast you change, how you decide.",
    },
  },
  {
    blockId: "other-types-of-entrepreneurs",
    name: "Personality types and specialised forms",
    intro: "Entrepreneurs by personality and by purpose.",
    before: {
      q: "A husband and wife run the same bakery together. Are they dual entrepreneurs?",
      choices: [
        { label: "Yes, two of them", reveal: "Dual entrepreneurs run separate businesses. Running the same one together makes them copreneurs." },
        { label: "No, copreneurs", reveal: "Right. Copreneurs share one business." },
      ],
    },
    lead: "Forms: commercial (profit first), social (mission first), dual (couple, separate firms), copreneurs (couple, same firm), ultrapreneurs (business plus transformative goals). Personality types include visionary, analyst, juggler, advisor, hero.",
    check: [
      ask("Entrepreneurs who focus on creating social value and welfare are…", "Social entrepreneurs", ["Commercial entrepreneurs", "Drone entrepreneurs", "Dual entrepreneurs"], "Their mission is social; profit serves it."),
      ask("A couple each managing a separate business are…", "Dual entrepreneurs", ["Copreneurs", "Ultrapreneurs", "Intrapreneurs"], "Copreneurs run one business together."),
      ask("The personality type that offers expert guidance, like an angel investor, is the…", "Advisor", ["Fireball", "Juggler", "Artiste"], "Advisors guide others with expertise."),
    ],
    lens: [],
    reflect: "Which personality type fits you, and which would you want in a co-founder?",
    summary: {
      points: [
        "Commercial vs social.",
        "Dual vs copreneurs.",
        "Ultrapreneurs: business + transformation.",
        "Personality types: reflective, not scientific.",
      ],
      memory: "Profit first, mission first, or both.",
    },
  },
];

export default lessons;

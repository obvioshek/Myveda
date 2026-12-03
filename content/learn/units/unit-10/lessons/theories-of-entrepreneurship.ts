import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "economic-theories",
    name: "Economic theories: uncertainty and innovation",
    intro: "The entrepreneur as bearer of uncertainty and innovator.",
    before: {
      q: "Is fire risk the kind of uncertainty Knight said entrepreneurs are rewarded for?",
      choices: [
        { label: "Yes, it is a risk", reveal: "Fire risk can be insured. Knight’s entrepreneur bears uninsurable uncertainty." },
        { label: "No, that is insurable risk", reveal: "Right. Profit rewards bearing true uncertainty." },
      ],
    },
    lead: "Cantillon: buy certain, sell uncertain. Knight: profit rewards non-insurable uncertainty. Schumpeter: innovation through five new combinations; creative destruction.",
    check: [
      ask("The innovation theory of entrepreneurship was given by…", "Joseph Schumpeter", ["David McClelland", "Everett Hagen", "Max Weber"], "Schumpeter saw entrepreneurs as innovators."),
      ask("Opening a new export market is which of Schumpeter’s new combinations?", "A new market", ["A new product", "A new method of production", "A new source of supply"], "Reaching new customers is a new market."),
      ask("Frank Knight linked entrepreneurial profit to…", "Bearing non-insurable uncertainty", ["Owning land and natural resources", "Paying wages to workers", "Receiving government subsidies"], "Insurable risks are costs; uncertainty earns profit."),
    ],
    lens: [],
    reflect: "Think of an Indian start-up. Which of Schumpeter’s new combinations did it carry out?",
    summary: {
      points: [
        "Cantillon: uncertain selling price.",
        "Knight: risk vs uncertainty.",
        "Schumpeter: five new combinations; creative destruction.",
      ],
      memory: "Bear uncertainty, bring the new.",
    },
  },
  {
    blockId: "psychological-and-sociological-theories",
    name: "Psychological and sociological theories",
    intro: "Motives, status and values behind entrepreneurship.",
    before: {
      q: "Under Hagen’s theory, what can lead to the withdrawal of status respect?",
      choices: [
        { label: "Increased recognition from the group", reveal: "That raises respect. Hagen’s trigger is the feeling that a group’s efforts are not valued." },
        { label: "Perception that efforts are not valued by others", reveal: "Right. Lost respect, over generations, can turn into innovation." },
      ],
    },
    lead: "McClelland: need for achievement. Hagen: withdrawal of status respect → frustration → innovation. Weber: Protestant ethic. Cochran: cultural values.",
    check: [
      ask("The need for achievement (n-Ach) theory was given by…", "David McClelland", ["Everett Hagen", "Max Weber", "Joseph Schumpeter"], "McClelland linked achievement motivation to entrepreneurship."),
      ask("Weber linked entrepreneurship to…", "Religious beliefs such as the Protestant ethic", ["The need for achievement, as McClelland said", "Withdrawal of status respect, as Hagen said", "Government subsidies to new industries"], "His work connected religious values with capitalism."),
      ask("Which is one of Hagen’s forms of status withdrawal?", "Denigration of a group’s valued symbols", ["A rise in the group’s income", "Government recognition of the group", "Higher literacy"], "Status withdrawal involves loss of respect, not gains."),
    ],
    lens: [],
    reflect: "Why might migrants and minorities be over-represented among entrepreneurs in many countries?",
    summary: {
      points: [
        "McClelland: n-Ach.",
        "Hagen: status withdrawal (four forms).",
        "Weber: Protestant ethic.",
        "Cochran: cultural values.",
      ],
      memory: "Drive, lost respect, beliefs, culture.",
    },
  },
];

export default lessons;

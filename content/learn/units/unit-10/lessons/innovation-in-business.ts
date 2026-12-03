import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "invention-and-innovation",
    name: "Invention, innovation and the innovation cycle",
    intro: "Turning ideas into value.",
    before: {
      q: "Was the smartphone mainly an invention?",
      choices: [
        { label: "Yes, a new device", reveal: "It combined and applied existing technologies to create new value; that is innovation." },
        { label: "No, an innovation", reveal: "Right. It applied ideas in a valuable new way." },
      ],
    },
    lead: "Invention creates something new; innovation applies ideas to create value. Cycle: idea generation, testing, development, delivery. Firms innovate for advantage, revenue and adaptation.",
    check: [
      ask("Innovation is best described as…", "The practical application of ideas to create value", ["The creation of something entirely new only", "Copying a rival exactly", "Filing a patent"], "Value through application is the core of innovation."),
      ask("The stage where ideas are piloted with prototypes or small tests is…", "Testing and discovery", ["Idea generation", "Delivery and integration", "Development"], "Ideas are validated before full-scale investment."),
      ask("Which is a limitation of innovation?", "Large investment without guaranteed returns", ["New revenue streams from new products", "Larger market share over rivals", "Brand leadership in the market"], "The others are advantages."),
    ],
    lens: [
      { pairing: 0, adds: "What is hardly visible at first may grow into something vast.", differs: "Uddālaka teaches about the unseen essence of things. Innovation turns an invention or idea into a product, process or business that people adopt, so the link is a reading." },
    ],
    reflect: "Name an Indian innovation that applied an old invention in a new way.",
    summary: {
      points: [
        "Invention: create. Innovation: apply for value.",
        "Cycle: generate, test, develop, deliver.",
        "Why: advantage, revenue, adaptation.",
      ],
      memory: "Ideas plus application plus value.",
    },
  },
  {
    blockId: "types-of-innovation",
    name: "Kinds of innovation",
    intro: "Ways of classifying innovation.",
    before: {
      q: "Netflix’s move from DVDs by post to streaming overturned video rental shops. Which kind of innovation?",
      choices: [
        { label: "Incremental", reveal: "It did not just improve rental; it displaced the existing market." },
        { label: "Disruptive", reveal: "Right. It overturned the incumbents’ business." },
      ],
    },
    lead: "By object: product, process, business model, marketing, social, technical, value. By degree: incremental, radical/breakthrough, disruptive. By participation: open vs closed.",
    check: [
      ask("Innovation in text and voice messaging is an example of…", "Technological innovation", ["Radical innovation only", "Ordinary innovation", "Closed innovation only"], "It applies technology to communication."),
      ask("Small, continuous improvements to an existing product are…", "Incremental innovation", ["Radical innovation", "Disruptive innovation", "Breakthrough innovation"], "They change the product a little at a time."),
      ask("Collaborating with outside partners to share knowledge and risk is…", "Open innovation", ["Closed innovation", "Process innovation", "Value innovation"], "Closed innovation keeps R&D inside."),
    ],
    lens: [],
    reflect: "Pick a product you use daily. What kind of innovation made it what it is?",
    summary: {
      points: [
        "Product, process, business model, marketing, social, technical, value.",
        "Incremental, radical, breakthrough, disruptive.",
        "Open vs closed.",
      ],
      memory: "What changes, how much, who joins.",
    },
  },
  {
    blockId: "idea-generation-and-screening",
    name: "Finding, generating and screening ideas",
    intro: "Where business ideas come from, and how to filter them.",
    before: {
      q: "Should a brainstorming session criticise weak ideas as they come up?",
      choices: [
        { label: "Yes, to save time", reveal: "Early criticism stops people offering unusual ideas. Evaluate later." },
        { label: "No, judge later", reveal: "Right. Generate first, screen afterwards." },
      ],
    },
    lead: "Opportunities: observe trends, solve problems, track resources, use feedback, collaborate. Techniques: brainstorming, reverse brainstorming, storyboarding, mind mapping, group sketching, word banks, six thinking hats. Screening: market, product, feasibility, fit, finance, success.",
    check: [
      ask("Listing ways an idea could fail, to identify risks, is…", "Reverse brainstorming", ["Mind mapping ideas", "Storyboarding the idea", "Building word banks"], "It turns the usual question around."),
      ask("The main purpose of idea screening is to…", "Drop weak ideas early to save time and money", ["Generate as many new ideas as possible", "Launch every idea on the market", "Patent all the ideas the firm has"], "Screening comes after generation."),
      ask("Six thinking hats is a technique developed by…", "Edward de Bono", ["Philip Kotler", "Michael Porter", "Peter Drucker"], "It looks at a problem from six perspectives."),
    ],
    lens: [],
    reflect: "Use one technique from the table on a problem you face this week. What new idea did it produce?",
    summary: {
      points: [
        "Find: trends, problems, feedback.",
        "Generate: brainstorming and six other techniques.",
        "Screen: market, product, feasibility, fit, finance, success.",
      ],
      memory: "Notice, generate, screen.",
    },
  },
];

export default lessons;

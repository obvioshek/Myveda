import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "intrapreneur-and-entrepreneur",
    name: "The intrapreneur and the entrepreneur",
    intro: "Acting like an entrepreneur inside a company.",
    before: {
      q: "Does an intrapreneur bear the same financial risk as an entrepreneur?",
      choices: [
        { label: "Yes, the same", reveal: "The intrapreneur uses the company’s money; the risk is mostly to reputation and career." },
        { label: "No, much less", reveal: "Right. The organisation bears most of the financial risk." },
      ],
    },
    lead: "Intrapreneur: an employee who innovates within the firm, using its resources and approvals. Popularised by Gifford and Elizabeth Pinchot. Benefits to employees (autonomy, growth) and the firm (innovation, revenue, engagement).",
    check: [
      ask("The term intrapreneurship was popularised by…", "Gifford Pinchot III and Elizabeth Pinchot", ["Joseph Schumpeter, writing on innovation", "Peter Drucker alone, in his management books", "David McClelland, writing on achievement"], "The Pinchots coined and spread the idea."),
      ask("Which describes an intrapreneur?", "Innovates within an existing company using its resources", ["Starts an independent firm with own capital", "Resists all change", "Works only as an investor"], "The defining feature is innovating inside the organisation."),
      ask("Google’s policy of letting engineers spend part of their time on own projects is known as…", "20% time", ["Kaizen", "Zero Defect Zero Effect", "Six Sigma"], "It is a classic example of encouraging intrapreneurship."),
    ],
    lens: [],
    reflect: "What would your organisation have to change for intrapreneurs to thrive there?",
    summary: {
      points: [
        "Intrapreneur = entrepreneur inside a firm.",
        "Uses company resources; limited financial risk.",
        "Pinchot.",
        "Google’s 20% time; Atlassian.",
      ],
      memory: "Entrepreneurial spirit, corporate resources.",
    },
  },
  {
    blockId: "intrapreneurs-and-the-process",
    name: "Kinds of intrapreneur and the process",
    intro: "Who does what in corporate innovation, and in what order.",
    before: {
      q: "Which intrapreneur type is best at the incubation stage, turning ideas into organised plans?",
      choices: [
        { label: "Creator", reveal: "Creators shine at discovery. Turning ideas into plans is the doer’s strength." },
        { label: "Doer", reveal: "Right. Doers handle incubation." },
      ],
    },
    lead: "Creator (discovery), doer (incubation), implementer (execution). Process: problem identification → idea generation → project development → resource mobilisation → execution → evaluation and scaling.",
    check: [
      ask("The intrapreneur who ensures projects are completed and delivered is the…", "Implementer", ["Creator", "Doer", "Drone"], "Implementers are execution experts."),
      ask("Securing funding, team members and management buy-in is the step called…", "Resource mobilisation", ["Problem identification", "Evaluation and scaling", "Idea generation"], "It comes after project development."),
      ask("A creator’s typical weakness is…", "Struggling with routine and detailed tasks", ["Resisting all new ideas from others", "Lack of imagination in new ventures", "Refusing to communicate with the team"], "Creators prefer generating ideas to managing detail."),
    ],
    lens: [],
    reflect: "Are you more of a creator, doer or implementer? Who would complete your team?",
    summary: {
      points: [
        "Creator, doer, implementer.",
        "Six-step process.",
        "Balanced teams and a sponsor.",
      ],
      memory: "Dream, plan, deliver.",
    },
  },
  {
    blockId: "wolcott-and-lippitz-models",
    name: "Wolcott and Lippitz’s four models",
    intro: "Organising corporate entrepreneurship.",
    before: {
      q: "A company gives a dedicated budget that any team across the firm can apply to. Which model?",
      choices: [
        { label: "Producer", reveal: "A producer has a focused group with its own budget. Open-to-all with dedicated funds is the enabler." },
        { label: "Enabler", reveal: "Right. Diffused ownership with dedicated resources." },
      ],
    },
    lead: "Two variables: ownership (focused vs diffused) and resources (dedicated vs ad hoc). Models: opportunist (diffused, ad hoc), enabler (diffused, dedicated), advocate (focused, ad hoc), producer (focused, dedicated).",
    check: [
      ask("The two variables in Wolcott and Lippitz’s framework are…", "Organisational ownership and resource authority", ["Organisational size and the age of the firm", "Market share and profit margin of the unit", "Technology choice and organisational culture"], "Who owns innovation, and how it is funded."),
      ask("A model with no designated owner or budget, relying on individual champions, is the…", "Opportunist", ["Producer", "Enabler", "Advocate"], "Diffused ownership with ad hoc resources."),
      ask("A dedicated central group with its own budget that builds new businesses is the…", "Producer", ["Opportunist", "Enabler", "Advocate"], "Focused ownership with dedicated resources."),
    ],
    lens: [],
    reflect: "Which model does your organisation (or one you know) follow, and is it the right one?",
    summary: {
      points: [
        "Ownership: focused/centralised vs diffused/distributed.",
        "Resources: dedicated vs ad hoc/dispersed.",
        "Opportunist, enabler, advocate, producer.",
      ],
      memory: "Who owns it, who funds it.",
    },
  },
];

export default lessons;

import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "concept-and-functions",
    name: "The entrepreneur and what entrepreneurs do",
    intro: "Spotting opportunities, organising resources, bearing risk.",
    before: {
      q: "Someone inherits a shop and runs it exactly as before. Is that entrepreneurship?",
      choices: [
        { label: "Yes, he owns a business", reveal: "Ownership alone is not entrepreneurship; it needs innovation or new opportunity and risk." },
        { label: "Not really", reveal: "Right. Entrepreneurship involves new combinations and bearing uncertainty." },
      ],
    },
    lead: "Entrepreneurship turns ideas into ventures: recognise opportunity, organise resources, bear risk. Roles: innovator, organiser, risk bearer, problem solver. Schumpeter: “new combinations”.",
    check: [
      ask("Joseph Schumpeter described the entrepreneur mainly as an…", "Innovator", ["Imitator", "Investor", "Employee"], "He stressed new combinations of products, methods, markets and organisation."),
      ask("Accepting financial and market uncertainty is the entrepreneur’s role as…", "Risk bearer", ["Organiser", "Advisor", "Implementer"], "Bearing uncertainty is central to the entrepreneur’s reward."),
      ask("Muhammad Yunus’s microfinance work is cited as the entrepreneur as…", "Problem solver for social needs", ["Pure risk bearer for profit", "Imitator of proven ideas", "Drone who resists change"], "It addressed a social need through a new model."),
    ],
    lens: [
      { pairing: 0, adds: "Every venture begins with waking to an opportunity and accepting a hard path.", differs: "The Upaniṣad calls the seeker to self-knowledge. An entrepreneur spots an opportunity, bears risk and organises resources to create a business, so the link is a reading." },
    ],
    reflect: "Which role (innovator, organiser, risk bearer, problem solver) do you think you would be strongest at?",
    summary: {
      points: [
        "Entrepreneurship: opportunity, resources, risk.",
        "Roles: innovator, organiser, risk bearer, problem solver.",
        "Schumpeter: new combinations.",
        "Knight: profit for bearing uncertainty.",
      ],
      memory: "Spot, organise, risk.",
    },
  },
  {
    blockId: "traits-and-success-factors",
    name: "Traits, success factors, benefits and risks",
    intro: "What successful entrepreneurs tend to have, and what they risk.",
    before: {
      q: "Is a willingness to take big gambles the key entrepreneurial trait?",
      choices: [
        { label: "Yes, bold bets", reveal: "Success comes from calculated risk: weighing outcomes and limiting losses." },
        { label: "No, calculated risk", reveal: "Right. Risks are weighed, not ignored." },
      ],
    },
    lead: "Success factors: vision, innovation, calculated risk-taking, organisational skills. LMRC traits: mindset, execution, adaptability, relationships, lifestyle. Risks: financial, personal, career, psychological, social image.",
    check: [
      ask("Discipline, hard work, decisiveness and financial literacy fall under which LMRC trait?", "Execution", ["Mindset", "Lifestyle", "Relationships"], "Execution is about getting things done."),
      ask("Stress, burnout and emotional strain are which kind of entrepreneurial risk?", "Psychological risk", ["Financial risk", "Career risk", "Social image risk"], "They affect mental well-being."),
      ask("Which is one of the four essential success factors?", "Vision", ["Inherited wealth", "Avoiding all risk", "Working alone"], "Vision, innovation, calculated risk-taking and organisational skills."),
    ],
    lens: [
      { pairing: 1, adds: "Steadiness and enthusiasm carry a person through both success and failure.", differs: "The Gītā describes a spiritual ideal of the doer. Studies of entrepreneurs list traits such as the need for achievement, risk-taking and innovativeness, so the link is a reading." },
    ],
    reflect: "Which entrepreneurial risk would weigh most on you, and how could you reduce it?",
    summary: {
      points: [
        "Vision, innovation, calculated risk, organising.",
        "LMRC: mindset, execution, adaptability, relationships, lifestyle.",
        "Risks: financial, personal, career, psychological, social.",
      ],
      memory: "See far, try new, risk wisely, organise well.",
    },
  },
  {
    blockId: "entrepreneurship-and-economic-development",
    name: "Entrepreneurship and economic development",
    intro: "Why entrepreneurship matters for a developing economy.",
    before: {
      q: "Does every new small business add equally to growth?",
      choices: [
        { label: "Yes, every firm counts", reveal: "Necessity ventures often stay tiny; innovative, opportunity-driven ones create most jobs and productivity." },
        { label: "No, it varies", reveal: "Right. The kind of entrepreneurship matters." },
      ],
    },
    lead: "Contributions: mobilising capital, generating employment, balanced regional development, reducing concentration of economic power, raising innovation and productivity.",
    check: [
      ask("Spreading industry to backward areas is the contribution called…", "Balanced regional development", ["Capital mobilisation", "Reducing concentration of power", "Innovation"], "It reduces gaps between regions."),
      ask("Broadening ownership through many small firms helps to…", "Reduce concentration of economic power", ["Raise import duties on finished goods", "Lower literacy in rural areas", "Increase inflation in the economy"], "Wealth and control are spread more widely."),
      ask("Pooling household savings into new enterprises is…", "Mobilising capital", ["Diffusion", "Line balancing", "Devaluation"], "Savings become productive investment."),
    ],
    lens: [],
    reflect: "Which of the five contributions does your home district need most?",
    summary: {
      points: [
        "Capital, employment, regional development.",
        "Reducing concentration of power.",
        "Innovation and productivity.",
      ],
      memory: "Capital, jobs, regions, ownership, innovation.",
    },
  },
];

export default lessons;

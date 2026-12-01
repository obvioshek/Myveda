import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "women-entrepreneurship",
    name: "Women entrepreneurs and their barriers",
    intro: "Women in enterprise, and what holds them back.",
    before: {
      q: "Under the old Government of India definition, is 51% ownership by women enough?",
      choices: [
        { label: "Yes, ownership alone", reveal: "The definition also required at least 51% of jobs to go to women, a condition many criticise." },
        { label: "No, 51% employment too", reveal: "Right. Both 51% capital and 51% employment." },
      ],
    },
    lead: "Definition: 51% capital held by women and 51% of jobs to women (contested). Barriers: financial, business, social, personal and educational. India ranked 129th of 146 on the 2024 Global Gender Gap Index.",
    check: [
      ask("Lack of collateral and difficulty getting loans are which kind of barrier for women entrepreneurs?", "Financial", ["Social", "Personal", "Technological"], "They concern access to money."),
      ask("Gender stereotypes and restricted mobility are…", "Social barriers", ["Financial barriers", "Business constraints", "Legal requirements only"], "They come from social attitudes."),
      ask("Falguni Nayar founded…", "Nykaa", ["Biocon", "VLCC", "LimeRoad"], "Biocon was founded by Kiran Mazumdar-Shaw; VLCC by Vandana Luthra."),
    ],
    lens: [
      { pairing: 0, adds: "Women speaking with confidence in public life are part of the oldest record.", differs: "The texts concern a queen's claim and a scholar's debate. Women's entrepreneurship concerns women who start and run enterprises, and the barriers and support they meet, so the link is a reading." },
    ],
    reflect: "Which barrier for women entrepreneurs do you think is hardest to remove, and why?",
    summary: {
      points: [
        "51% capital + 51% employment (contested).",
        "Barriers: financial, business, social, personal.",
        "Gender Gap Index 2024: 129/146.",
      ],
      memory: "Remove the barriers, not just add schemes.",
    },
  },
  {
    blockId: "support-for-women-entrepreneurs",
    name: "Schemes for women entrepreneurs",
    intro: "Credit, training and networks for women entrepreneurs.",
    before: {
      q: "A woman needs a ₹3 lakh loan for her small unit. Which MUDRA tier applies?",
      choices: [
        { label: "Shishu", reveal: "Shishu is up to ₹50,000. ₹3 lakh falls in Kishor." },
        { label: "Kishor", reveal: "Right. Kishor covers ₹50,000 to ₹5 lakh." },
      ],
    },
    lead: "WEP: Iccha, Gyaan, Karma Shakti. MUDRA: Shishu ≤ ₹50,000; Kishor ₹50,000–₹5 lakh; Tarun ₹5–10 lakh (Tarun Plus to ₹20 lakh). TREAD via NGOs; Mahila Udyam Nidhi; Cent Kalyani; Stand-Up India.",
    check: [
      ask("The Women Entrepreneurship Platform’s three pillars are…", "Iccha Shakti, Gyaan Shakti and Karma Shakti", ["Shishu, Kishor and Tarun", "Plan, Do and Act", "Mindset, Execution and Lifestyle"], "Motivation, knowledge and practical support."),
      ask("A MUDRA loan of ₹7 lakh falls in the…", "Tarun category", ["Shishu category", "Kishor category", "Stand-Up category"], "Tarun covers ₹5 lakh to ₹10 lakh."),
      ask("The scheme that routes grants and loans to women through NGOs is…", "TREAD", ["Cent Kalyani", "ZED", "CLCSS"], "Trade Related Entrepreneurship Assistance and Development."),
    ],
    lens: [],
    reflect: "Which support, apart from a loan, would make the most difference to a first-time woman entrepreneur?",
    summary: {
      points: [
        "WEP: three Shaktis.",
        "MUDRA: Shishu, Kishor, Tarun.",
        "TREAD, Mahila Udyam Nidhi, Cent Kalyani, Stand-Up India.",
        "Bharatiya Mahila Bank merged into SBI (2017).",
      ],
      memory: "Credit plus skills plus markets.",
    },
  },
  {
    blockId: "rural-entrepreneurship",
    name: "Rural entrepreneurship",
    intro: "Enterprises that keep incomes in villages.",
    before: {
      q: "Is rural entrepreneurship mainly about growing crops?",
      choices: [
        { label: "Yes, villages farm", reveal: "It is mainly non-farm: processing, crafts, services, small manufacturing." },
        { label: "No, mostly non-farm", reveal: "Right. It diversifies away from crops." },
      ],
    },
    lead: "Rural entrepreneurship uses local resources for jobs and less migration. KVIC categories: mineral, forest, agro and food, chemical, engineering and energy, textiles and services. Forms: individual, group, SHG, co-operative, NGO. Schemes: SFURTI, ASPIRE, PMEGP, CGTMSE.",
    check: [
      ask("Jaggery and pickle making fall under which KVIC category?", "Agro and food-based", ["Mineral-based", "Chemical-based", "Forest-based"], "They process farm produce."),
      ask("A scheme for cluster-based regeneration of traditional industries like khadi and coir is…", "SFURTI", ["ASPIRE", "CGTMSE", "MUDRA"], "Scheme of Fund for Regeneration of Traditional Industries."),
      ask("Which option relates most directly to training for a developmental strategy of rural entrepreneurship?", "Skill enhancement", ["Construction of modern infrastructure", "Credit assistance", "Integrating government efforts"], "Training builds skills; the others are separate supports."),
    ],
    lens: [
      { pairing: 1, adds: "Agriculture sustains all other work.", differs: "Valluvar praises the farmer's work. Rural entrepreneurship starts enterprises in villages, often beyond farming, in crafts, processing and services, so the link is a reading." },
    ],
    reflect: "What rural enterprise could work in a village you know, and what would stop it?",
    summary: {
      points: [
        "Six KVIC categories.",
        "Forms: individual, group, SHG, co-operative, NGO.",
        "Problems: funds, middlemen, rules, skills, infrastructure.",
        "SFURTI, ASPIRE, PMEGP, CGTMSE.",
      ],
      memory: "Local resources, local jobs.",
    },
  },
];

export default lessons;

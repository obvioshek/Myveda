import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "facility-location",
    name: "Facility location",
    intro: "Choosing where to put a facility.",
    before: {
      q: "Site X has lower fixed costs but higher variable costs than site Y. Is X always cheaper?",
      choices: [
        { label: "Yes, lower fixed costs", reveal: "Only at low volumes. Above the break-even volume, Y’s lower variable cost wins." },
        { label: "No, it depends on volume", reveal: "Right. Compare the two cost lines at the expected volume." },
      ],
    },
    lead: "Location is a long-term, strategic decision. Factors: materials, markets, labour, land, infrastructure, policy, environment. Methods: factor rating, load-distance, centre of gravity, break-even.",
    check: [
      ask("Assigning weights to location factors and scoring each site is the…", "Factor rating method", ["Centre of gravity method", "Load-distance method", "Johnson’s rule"], "Weighted scores combine qualitative and quantitative factors."),
      ask("Site P: FC ₹4 lakh, VC ₹40; site Q: FC ₹6 lakh, VC ₹30. Costs are equal at…", "20,000 units", ["10,000 units", "2,00,000 units", "60,000 units"], "(6,00,000 − 4,00,000) ÷ (40 − 30) = 20,000."),
      ask("The broad area chosen for a plant, as distinct from the plot, is the…", "Location", ["Site", "Layout", "Capacity"], "Location is the city or region; site is the specific land."),
    ],
    lens: [],
    reflect: "Which location factor would matter most for a cold-storage warehouse, and why?",
    summary: {
      points: [
        "Factors: materials, market, labour, land, infrastructure, policy.",
        "Factor rating, load-distance, centre of gravity, break-even.",
        "Location ≠ site.",
      ],
      memory: "Weigh it, cost it, then visit it.",
    },
  },
  {
    blockId: "facility-layout",
    name: "Facility layout",
    intro: "Arranging the inside of a facility.",
    before: {
      q: "A car plant arranges machines in the order the car is built. Which layout is this?",
      choices: [
        { label: "Process layout", reveal: "A process layout groups similar machines; this follows the product’s sequence." },
        { label: "Product (line) layout", reveal: "Right. Machines follow the order of operations." },
      ],
    },
    lead: "Process layout: by function, for variety. Product layout: by sequence, for volume. Fixed-position: product stays put. Cellular: cells for part families. Line balancing evens out station times.",
    check: [
      ask("Shipbuilding typically uses a…", "Fixed-position layout", ["Product layout", "Process layout", "Cellular layout"], "The ship is too large to move; workers and equipment come to it."),
      ask("A hospital grouping X-ray, laboratory and surgery in separate departments uses a…", "Process (functional) layout", ["Product layout", "Fixed-position layout", "Line layout"], "Similar functions are grouped together."),
      ask("Distributing tasks evenly across assembly stations to remove bottlenecks is…", "Line balancing", ["Benchmarking", "Sequencing", "Load-distance analysis"], "It makes station times as equal as possible."),
    ],
    lens: [
      { pairing: 0, adds: "Where each function is placed shapes how the whole works.", differs: "Kauṭilya lays out a city for defence and administration. Facility layout arranges machines and departments to smooth the flow of work, so the link is a reading." },
    ],
    reflect: "Sketch the layout of a canteen or shop you know. Which type is it, and where are its bottlenecks?",
    summary: {
      points: [
        "Process: flexible, high handling.",
        "Product: efficient, rigid.",
        "Fixed-position: bulky products.",
        "Cellular: part families; line balancing for lines.",
      ],
      memory: "Function for variety; sequence for volume.",
    },
  },
];

export default lessons;

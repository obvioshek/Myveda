import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "statistical-process-control",
    name: "Quality control and statistical process control",
    intro: "Catching problems while the process runs.",
    before: {
      q: "A sample point falls just inside the control limits. Should the operator adjust the machine?",
      choices: [
        { label: "Yes, it is close to the limit", reveal: "Variation inside the limits is normal chance variation; adjusting adds variation." },
        { label: "No, leave it", reveal: "Right. Act on points outside the limits or on clear patterns." },
      ],
    },
    lead: "SPC plots samples on control charts: CL ± 3σ. Variables: X̄ and R. Attributes: p (proportion defective), np (number defective), c (defects), u (defects per unit). Outside limits = special cause.",
    check: [
      ask("To monitor the number of defects per square metre of cloth (constant area), use a…", "c chart", ["p chart", "X̄ chart", "R chart"], "c charts count defects in a constant unit of output."),
      ask("To monitor the average weight of cereal packets, use an…", "X̄ and R chart (for variables)", ["np chart (number defective)", "c chart (count of defects)", "u chart (defects per unit)"], "Weight is a measured variable."),
      ask("p̄ = 0.1 and n = 100. The UCL of a p chart is…", "0.19", ["0.13", "0.10", "0.30"], "σ = √(0.1 × 0.9 ÷ 100) = 0.03; UCL = 0.1 + 0.09 = 0.19."),
    ],
    lens: [],
    reflect: "Where in a service you use could a simple control chart reveal problems early?",
    summary: {
      points: [
        "Inspection → QC → QA → TQM.",
        "Variables: X̄, R. Attributes: p, np, c, u.",
        "Limits at CL ± 3σ.",
        "Control limits ≠ specification limits.",
      ],
      memory: "Measure X̄ and R; count with p, np, c, u.",
    },
  },
  {
    blockId: "tqm-kaizen-and-benchmarking",
    name: "TQM, Kaizen, 5S and benchmarking",
    intro: "Quality as everyone’s job.",
    before: {
      q: "Is quality mainly the inspection department’s responsibility under TQM?",
      choices: [
        { label: "Yes, they check it", reveal: "TQM makes every employee responsible for quality." },
        { label: "No, everyone’s", reveal: "Right. Total quality means the whole organisation." },
      ],
    },
    lead: "TQM: customer focus, everyone involved, continuous improvement. PDSA: plan, do, study, act. Kaizen: small continuous improvements. 5S: sort, set in order, shine, standardise, sustain. Benchmarking: internal, competitive, functional.",
    check: [
      ask("The PDSA cycle was popularised by…", "W. Edwards Deming", ["Frederick Taylor", "Philip Kotler", "Henri Fayol"], "Deming taught the plan-do-study-act cycle, building on Shewhart."),
      ask("Comparing your hospital’s admission process with a five-star hotel’s check-in is…", "Functional (generic) benchmarking", ["Internal benchmarking", "Competitive benchmarking", "Reverse engineering"], "It compares a function with the best in another industry."),
      ask("In 5S, “Seiton” means…", "Set in order", ["Sort and discard", "Shine and clean", "Standardise"], "Seiri = sort, Seiton = set in order, Seiso = shine."),
    ],
    lens: [
      { pairing: 0, adds: "Lasting improvement comes from long, unbroken and careful practice.", differs: "The texts speak of spiritual practice. TQM and kaizen involve every employee in improving processes, measured against customers' needs and benchmarks, so the link is a reading." },
    ],
    reflect: "Pick one small, recurring irritation at your workplace or college. What would a Kaizen team change this week?",
    summary: {
      points: [
        "TQM: customer, everyone, process, continuous improvement, facts.",
        "PDSA (Deming).",
        "Kaizen: small, continuous, team-based.",
        "5S; benchmarking: internal, competitive, functional.",
      ],
      memory: "Plan, do, study, act, again.",
    },
  },
  {
    blockId: "six-sigma-and-quality-standards",
    name: "Six Sigma, ISO and Indian quality marks",
    intro: "Near-perfect processes, and marks customers can trust.",
    before: {
      q: "Does Six Sigma mean 99.99966% of products are perfect?",
      choices: [
        { label: "No, it means six defects", reveal: "Six Sigma targets 3.4 defects per million opportunities, which is 99.99966%." },
        { label: "Yes, 3.4 per million defects", reveal: "Right. 3.4 DPMO is about 99.99966% defect-free." },
      ],
    },
    lead: "Six Sigma: 3.4 DPMO; DMAIC (improve existing), DMADV (design new). ISO 9001 certifies a management system. ISI and Hallmark (BIS), AGMARK (farm produce), Ecomark, India Organic.",
    check: [
      ask("DMAIC stands for…", "Define, Measure, Analyse, Improve, Control", ["Design, Make, Assess, Inspect, Correct", "Define, Monitor, Act, Inspect, Check", "Develop, Measure, Audit, Improve, Comply"], "DMAIC is the Six Sigma cycle for improving existing processes."),
      ask("Which mark certifies the purity of gold jewellery in India?", "BIS Hallmark", ["AGMARK", "ISI mark", "Ecomark"], "Hallmarking is run by the Bureau of Indian Standards."),
      ask("20 defects in 1,000 units with 4 opportunities each give a DPMO of…", "5,000", ["20,000", "2,000", "80"], "20 ÷ 4,000 × 10,00,000 = 5,000."),
    ],
    lens: [],
    reflect: "Which quality mark do you check before buying something, and how much do you trust it?",
    summary: {
      points: [
        "Six Sigma: 3.4 DPMO (Motorola).",
        "DMAIC: improve; DMADV: design.",
        "ISO 9001: management system, not product.",
        "ISI, Hallmark, AGMARK, Ecomark, India Organic.",
      ],
      memory: "Define, measure, analyse, improve, control.",
    },
  },
];

export default lessons;

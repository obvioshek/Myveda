from h import *

pbar, n = 0.05, 100
sig = (pbar * (1 - pbar) / n) ** 0.5
ucl = pbar + 3 * sig
lcl = max(0, pbar - 3 * sig)
close(sig, 0.0218, 0.0001)
close(ucl, 0.1154, 0.0001)
assert lcl == 0
dpmo = 15 / (500 * 6) * 1_000_000
assert dpmo == 5000

chart = fig(
    560, 200, "A control chart: points plotted around a centre line between upper and lower control limits; one point above the upper limit signals a special cause",
    line(40, 40, 530, 40, RED, 1.5, "6 4") + line(40, 100, 530, 100, INK, 1.5) + line(40, 160, 530, 160, RED, 1.5, "6 4")
    + txt(535, 44, "UCL", 11, 700, RED, "start") + txt(535, 104, "CL", 11, 700, INK, "start") + txt(535, 164, "LCL", 11, 700, RED, "start")
    + f'<polyline points="60,110 100,90 140,120 180,95 220,105 260,80 300,30 340,98 380,115 420,92 460,104 500,96" fill="none" stroke="{INK}" stroke-width="2"/>'
    + "".join(f'<circle cx="{x}" cy="{y}" r="4" fill="{RED if y < 40 else INK}"/>' for x, y in
              [(60, 110), (100, 90), (140, 120), (180, 95), (220, 105), (260, 80), (300, 30), (340, 98), (380, 115), (420, 92), (460, 104), (500, 96)])
    + txt(300, 20, "special cause: investigate", 11, 600, RED)
    + txt(285, 190, "Sample number", 12, 600),
    "Points inside the limits show common-cause variation; a point outside signals a special cause to find and fix.", maxw=560)

CHAPTER = chapter(
    "quality-management", "Quality Management",
    "Making sure products and services meet requirements: from inspection to statistical process control, total quality management, Kaizen and benchmarking, Six Sigma, and quality standards and marks in India.",
    "quality",
    [
        concept(
            "statistical-process-control", "Quality control and statistical process control",
            why("A bottling plant used to inspect every crate at the end of the line and throw out bad ones. By then the waste was already made. It wanted to catch the problem while the machine was drifting, not after."),
            defn("Statistical process control is the use of samples and control charts to detect when a process has moved outside its normal range of variation, so that it can be corrected before many defects are made.",
                 "Quality control (QC) is the checking of output against set standards to detect defects, whereas quality assurance (QA) is the planned design of processes to prevent defects. Statistical process control (SPC), developed by Walter Shewhart, is the use of statistical methods to monitor a process by plotting sample statistics on control charts with a centre line (CL) and upper and lower control limits (UCL, LCL), usually at ±3σ, so that variation from assignable causes can be distinguished from chance variation."),
            table("The evolution of quality management", ["Stage", "Focus"], [
                ["Inspection", "Find and remove defects after production"],
                ["Quality control", "Check samples against standards"],
                ["Quality assurance", "Prevent defects through planned processes"],
                ["Total quality management", "Whole organisation, continuous improvement, customer focus"],
            ]),
            chart,
            table("Which control chart?", ["Chart", "Data", "Plots"], [
                ["X̄ and R", "Variables (measured: weight, length)", "Sample mean and range"],
                ["p chart", "Attributes", "Proportion defective (sample size may vary)"],
                ["np chart", "Attributes", "Number defective (constant sample size)"],
                ["c chart", "Attributes", "Number of defects per unit (constant area)"],
                ["u chart", "Attributes", "Defects per unit (varying area)"],
            ]),
            b("p-chart example.", f"Average fraction defective p̄ = 0.05 in samples of 100. σₚ = √(0.05 × 0.95 ÷ 100) = {sig:.4f}. UCL = 0.05 + 3 × {sig:.4f} = {ucl:.4f}; LCL = 0.05 − 0.0654 is negative, so it is set to 0."),
            p("Quality management has five components: a quality policy, quality planning, quality assurance, quality control and continuous improvement. SPC runs in two phases: process establishment (setting limits and a baseline) and regular production (continuous monitoring). Its benefits: less scrap and rework, higher productivity, consistent quality, process capability matched to product needs, quick decisions, and more reliable products. Other charts: the run chart (trends), I-MR (individual readings with no subgroups), X̄ and S (large subgroups) and EWMA (weights recent data to catch small shifts)."),
            mix("Don’t confuse control limits with specification limits.", "Control limits come from the process’s own variation. Specification limits come from the customer or designer. A process can be in control and still produce out-of-specification items."),
            b("Where it breaks.", "Charts detect change; they do not say what caused it. Sampling too rarely misses short problems; reacting to every point inside the limits makes things worse."),
            b("For exams.", "Variables: X̄, R (and S) charts. Attributes: p, np, c, u. Points outside ±3σ limits signal special (assignable) causes; variation inside them is common (chance) cause."),
            cue("Measure: X̄ and R. Count defectives: p, np. Count defects: c, u."),
            deeper(
                b("Process capability.", "Cp = (USL − LSL) ÷ 6σ compares the specification width with the process spread. Cp above 1.33 is usually taken as capable; below 1, the process will make defects even when in control."),
                b("A decision.", "A chart shows seven points in a row above the centre line, all inside the limits. Is the process in control? What would you check?"),
            ),
            lesson=L(
                "Catching problems while the process runs.",
                ("A sample point falls just inside the control limits. Should the operator adjust the machine?",
                 ("Yes, it is close to the limit", "Variation inside the limits is normal chance variation; adjusting adds variation."),
                 ("No, leave it", "Right. Act on points outside the limits or on clear patterns.")),
                "SPC plots samples on control charts: CL ± 3σ. Variables: X̄ and R. Attributes: p (proportion defective), np (number defective), c (defects), u (defects per unit). Outside limits = special cause.",
                [
                    ("To monitor the number of defects per square metre of cloth (constant area), use a…", "c chart", ["p chart", "X̄ chart", "R chart"],
                     "c charts count defects in a constant unit of output."),
                    ("To monitor the average weight of cereal packets, use an…", "X̄ and R chart", ["np chart", "c chart", "u chart"],
                     "Weight is a measured variable."),
                    ("p̄ = 0.1 and n = 100. The UCL of a p chart is…", "0.19", ["0.13", "0.10", "0.30"],
                     "σ = √(0.1 × 0.9 ÷ 100) = 0.03; UCL = 0.1 + 0.09 = 0.19."),
                ],
                "Where in a service you use could a simple control chart reveal problems early?",
                ["Inspection → QC → QA → TQM.", "Variables: X̄, R. Attributes: p, np, c, u.", "Limits at CL ± 3σ.", "Control limits ≠ specification limits."],
                "Measure X̄ and R; count with p, np, c, u.",
            ),
        ),
        concept(
            "tqm-kaizen-and-benchmarking", "TQM, Kaizen, 5S and benchmarking",
            why("Two banks have the same software and the same rules. In one, staff fix small irritations every week and copy good ideas from rivals; in the other, quality is the inspection department’s job. Five years later, customers notice the difference."),
            defn("Total quality management is an approach in which every member of an organisation shares responsibility for quality at all times; Kaizen is its practice of making small improvements continuously.",
                 "Total quality management (TQM) is an organisation-wide management approach to long-term success through customer satisfaction, in which all employees take part in continuously improving processes, products, services and culture (promoted by W. Edwards Deming, Joseph Juran and others). Kaizen (Japanese: “change for the better”) is continuous, incremental improvement carried out by teams; 5S is a five-step method of workplace organisation (sort, set in order, shine, standardise, sustain); and benchmarking is the systematic comparison of an organisation’s processes and performance with those of recognised leaders in order to adopt better practices."),
            flow(["Plan", "Do", "Study|(Check)", "Act"], "Deming’s PDSA cycle: plan, do, study, act", "Deming’s PDSA (or PDCA) cycle: plan a change, try it, study the result, act on what was learned, and repeat."),
            table("The 5S workplace system", ["Japanese", "English", "Meaning"], [
                ["Seiri", "Sort", "Remove what is not needed"],
                ["Seiton", "Set in order", "A place for everything, in its place"],
                ["Seiso", "Shine", "Clean and inspect"],
                ["Seiketsu", "Standardise", "Make the first three routine"],
                ["Shitsuke", "Sustain", "Make it a habit"],
            ]),
            b("Benchmarking.", "Internal (compare units within the firm), competitive (compare with direct rivals) and functional or generic (compare a function with the best in any industry, as a hospital might study a hotel’s check-in)."),
            p("Benchmarking can also be classed by what is compared: process, financial, performance (quality of products or services), product (sometimes by reverse engineering), strategic, and functional (HR, IT)."),
            mix("Don’t confuse Kaizen with innovation.", "Kaizen is many small, low-cost improvements by the people doing the work. Innovation is a large step change, usually from investment in technology."),
            b("Where it breaks.", "TQM fails as a slogan without leadership commitment, training and measurement. Benchmarking can lead to copying practices that do not fit one’s own context."),
            b("For exams.", "Principles of TQM: customer focus, total employee involvement, process thinking, continuous improvement, fact-based decisions. PDSA is Deming’s; Juran stressed the quality trilogy (planning, control, improvement)."),
            cue("Everyone, every day, a little better."),
            deeper(
                b("Deming’s 14 points.", "Among them: create constancy of purpose, cease dependence on mass inspection, drive out fear, break down barriers between departments, and remove numerical quotas. Japan’s Deming Prize, from 1951, is named after him."),
                b("A decision.", "A plant manager wants to launch TQM with posters and a quality week. What would you insist on first?"),
            ),
            lesson=L(
                "Quality as everyone’s job.",
                ("Is quality mainly the inspection department’s responsibility under TQM?",
                 ("Yes, they check it", "TQM makes every employee responsible for quality."),
                 ("No, everyone’s", "Right. Total quality means the whole organisation.")),
                "TQM: customer focus, everyone involved, continuous improvement. PDSA: plan, do, study, act. Kaizen: small continuous improvements. 5S: sort, set in order, shine, standardise, sustain. Benchmarking: internal, competitive, functional.",
                [
                    ("The PDSA cycle was popularised by…", "W. Edwards Deming", ["Frederick Taylor", "Philip Kotler", "Henri Fayol"],
                     "Deming taught the plan-do-study-act cycle, building on Shewhart."),
                    ("Comparing your hospital’s admission process with a five-star hotel’s check-in is…", "Functional (generic) benchmarking", ["Internal benchmarking", "Competitive benchmarking", "Reverse engineering"],
                     "It compares a function with the best in another industry."),
                    ("In 5S, “Seiton” means…", "Set in order", ["Sort", "Shine", "Sustain"],
                     "Seiri = sort, Seiton = set in order, Seiso = shine."),
                ],
                "Pick one small, recurring irritation at your workplace or college. What would a Kaizen team change this week?",
                ["TQM: customer, everyone, process, continuous improvement, facts.", "PDSA (Deming).", "Kaizen: small, continuous, team-based.", "5S; benchmarking: internal, competitive, functional."],
                "Plan, do, study, act, again.",
            ),
        ),
        concept(
            "six-sigma-and-quality-standards", "Six Sigma, ISO and Indian quality marks",
            why("A credit-card firm makes 10 lakh transactions a day. Even 99% accuracy means 10,000 errors daily. It needs a standard that aims for near-perfect processes, and customers want a mark they can trust."),
            defn("Six Sigma is a data-driven method of reducing process variation so that there are no more than 3.4 defects per million opportunities; ISO standards and Indian quality marks certify that systems or products meet set requirements.",
                 "Six Sigma, developed at Motorola in the 1980s, is a data-driven quality methodology that reduces process variation until the nearest specification limit lies six standard deviations from the process mean, which, allowing for a long-term drift of 1.5σ, corresponds to 3.4 defects per million opportunities (DPMO). Existing processes are improved through DMAIC (define, measure, analyse, improve, control) and new processes are designed through DMADV (define, measure, analyse, design, verify)."),
            b("DPMO.", f"15 defects are found in 500 forms, each with 6 places an error could occur. DPMO = 15 ÷ (500 × 6) × 10,00,000 = <b>{dpmo:,.0f}</b>, far from 3.4."),
            table("Quality standards and marks in India", ["Mark or standard", "For"], [
                ["ISO 9001", "Quality management systems (international)"],
                ["ISO 14001", "Environmental management systems"],
                ["ISI mark (BIS)", "Industrial and consumer products meeting Indian Standards"],
                ["BIS Hallmark", "Purity of gold and silver jewellery"],
                ["AGMARK", "Agricultural produce grading"],
                ["FPO mark", "Processed fruit products (now under FSSAI)"],
                ["Ecomark", "Environment-friendly products"],
                ["India Organic", "Certified organic produce (NPOP)"],
                ["Green dot / brown dot", "Vegetarian / non-vegetarian packaged food"],
            ]),
            p("Six Sigma was introduced by Bill Smith at Motorola in 1986. Other ISO standards often listed: ISO 27001 (information security), ISO 22000 (food safety) and ISO 50001 (energy management), which are certifiable; and ISO 31000 (risk management), ISO 26000 (social responsibility) and ISO 20121 (sustainable events). ISO 31000 and ISO 26000 give guidance and cannot be certified against."),
            mix("Don’t think ISO 9001 certifies a product’s quality.", "It certifies that the firm’s quality management system follows the standard. A product mark such as ISI certifies the product itself."),
            b("Where it breaks.", "Six Sigma can become a costly certification drive (green belts, black belts) without results, and its focus on reducing variation can slow innovation."),
            b("For exams.", "Six Sigma = 3.4 DPMO; DMAIC for existing processes, DMADV for new ones. ISI and Hallmark are BIS marks; AGMARK is for farm produce."),
            cue("DMAIC improves, DMADV designs; 3.4 per million is the target."),
            deeper(
                b("Lean Six Sigma.", "Many firms combine Six Sigma’s attack on variation with lean’s attack on waste (waiting, over-production, extra handling). Each covers gaps in the other."),
                b("A decision.", "A start-up asks whether ISO 9001 certification will help it win government tenders. What would you tell it about the costs and the real benefit?"),
            ),
            lesson=L(
                "Near-perfect processes, and marks customers can trust.",
                ("Does Six Sigma mean 99.99966% of products are perfect?",
                 ("No, it means six defects", "Six Sigma targets 3.4 defects per million opportunities, which is 99.99966%."),
                 ("Yes, 3.4 per million defects", "Right. 3.4 DPMO is about 99.99966% defect-free.")),
                "Six Sigma: 3.4 DPMO; DMAIC (improve existing), DMADV (design new). ISO 9001 certifies a management system. ISI and Hallmark (BIS), AGMARK (farm produce), Ecomark, India Organic.",
                [
                    ("DMAIC stands for…", "Define, Measure, Analyse, Improve, Control", ["Design, Make, Assess, Inspect, Correct", "Define, Monitor, Act, Inspect, Check", "Develop, Measure, Audit, Improve, Comply"],
                     "DMAIC is the Six Sigma cycle for improving existing processes."),
                    ("Which mark certifies the purity of gold jewellery in India?", "BIS Hallmark", ["AGMARK", "ISI mark", "Ecomark"],
                     "Hallmarking is run by the Bureau of Indian Standards."),
                    ("20 defects in 1,000 units with 4 opportunities each give a DPMO of…", "5,000", ["20,000", "2,000", "80"],
                     "20 ÷ 4,000 × 10,00,000 = 5,000."),
                ],
                "Which quality mark do you check before buying something, and how much do you trust it?",
                ["Six Sigma: 3.4 DPMO (Motorola).", "DMAIC: improve; DMADV: design.", "ISO 9001: management system, not product.", "ISI, Hallmark, AGMARK, Ecomark, India Organic."],
                "Define, measure, analyse, improve, control.",
            ),
        ),
    ],
)

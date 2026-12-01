from h import *

# Sequencing rules on one machine
J = [("A", 6, 8), ("B", 2, 6), ("C", 8, 18), ("D", 3, 15), ("E", 9, 23)]


def run(order):
    t = flow = late = 0
    for _, p_, d in order:
        t += p_
        flow += t
        late += max(0, t - d)
    return flow / len(order), late / len(order)


fcfs = run(J)
spt = run(sorted(J, key=lambda x: x[1]))
edd = run(sorted(J, key=lambda x: x[2]))
assert fcfs == (15.4, 2.2) and spt == (13.0, 1.8) and edd == (13.6, 1.2)

# Johnson's rule, two machines
jobs = {"J1": (5, 2), "J2": (1, 6), "J3": (9, 7), "J4": (3, 8), "J5": (10, 4)}
rem = dict(jobs)
front, back = [], []
while rem:
    j = min(rem, key=lambda k: (min(rem[k]), k))
    a, b_ = rem.pop(j)
    if a <= b_:
        front.append(j)
    else:
        back.insert(0, j)
seq = front + back
assert seq == ["J2", "J4", "J3", "J5", "J1"]
t1 = t2 = 0
for j in seq:
    a, b_ = jobs[j]
    t1 += a
    t2 = max(t2, t1) + b_
assert t2 == 30

# The notes' six-job example on machines A and B
jobs6 = {1: (8, 10), 2: (15, 13), 3: (10, 14), 4: (7, 9), 5: (14, 8), 6: (16, 6)}
rem6, f6, b6 = dict(jobs6), [], []
while rem6:
    j = min(rem6, key=lambda k: (min(rem6[k]), k))
    a, b_ = rem6.pop(j)
    (f6.append(j) if a <= b_ else b6.insert(0, j))
seq6 = f6 + b6
assert seq6 == [4, 1, 3, 2, 5, 6]
ta = tb = 0
for j in seq6:
    a, b_ = jobs6[j]
    ta += a
    tb = max(tb, ta) + b_
assert tb == 76

cr = 6 / 4
assert cr == 1.5

CHAPTER = chapter(
    "erp-scheduling-and-sequencing", "ERP, Scheduling and Sequencing",
    "Planning the use of resources across a firm with ERP, then deciding when each job runs and in what order: scheduling, loading, priority rules and Johnson’s rule.",
    "operations",
    [
        concept(
            "enterprise-resource-planning", "Enterprise resource planning (ERP)",
            why("In a mid-sized manufacturer, sales promises a delivery date from one spreadsheet, the store checks stock in another, and accounts raises the invoice from a third. Each has a different figure, and the customer gets a late order and a wrong bill."),
            defn("Enterprise resource planning (ERP) is a single software system, built on one shared database, that links a firm’s finance, purchasing, production, sales and human resources.",
                 "Enterprise resource planning (ERP) is an integrated, modular information system that supports an organisation’s core business processes through a single common database, so that all departments work from the same real-time data. Organisations implement the modules they need, such as finance and accounting, supply chain and procurement, manufacturing, sales and CRM, and human capital management."),
            table("Common ERP modules", ["Module", "What it covers"], [
                ["Finance and accounting", "Ledgers, payables, receivables, reporting"],
                ["Supply chain and procurement", "Purchasing, inventory, warehousing"],
                ["Manufacturing", "Production planning, bills of materials, shop floor"],
                ["Sales and CRM", "Orders, pricing, customer service"],
                ["Human capital", "Payroll, attendance, recruitment"],
            ]),
            flow(["Mobilise|team", "Scope and|plan", "Install and|configure", "Migrate|data", "Test", "Train", "Go|live", "Support"],
                 "Eight steps of an ERP implementation", "Eight steps of an ERP implementation, from forming the team to support after go-live.", w=700, box_h=58),
            table('More ERP modules', ['Module', 'What it does'], [['Procurement', 'Approved-supplier lists, requests for quotation, purchase orders; updates stock on receipt'], ['Manufacturing', 'Grew out of MRP: plans materials, labour and machines; tracks work-in-progress'], ['Inventory', 'Stock by item and location across sites; balances stock-outs against carrying cost'], ['Order management', 'Tracks each order from request to delivery and picks the best fulfilment centre'], ['Warehouse management', 'Directs receiving, storing, picking, packing and shipping'], ['Supply chain', 'Suppliers to customers, including returns (reverse logistics) and supplier analytics'], ['CRM', 'Customer history, leads and segmentation'], ['Professional services automation', 'Projects, resources and billing for service firms'], ['Workforce and HR', 'Attendance, overtime, payroll, leave, performance records'], ['E-commerce and marketing automation', 'Online stores linked to stock; campaigns triggered by customer behaviour']]),
            p("A typical gain from integration: the system alerts purchasing when stock falls, so production is not held up. Common problems: total cost underestimated (licences, hardware, consultants, customisation, training, maintenance), too little training, scope creep, over-reliance on consultants, and, the biggest risk, underestimating the organisational change ERP demands."),
            mix("Don’t treat ERP as just an IT project.", "ERP changes how departments work and share data. Most failures come from processes and people, not software."),
            b("Where it breaks.", "ERP projects are costly and long. Scope creep, the steady addition of requirements, is a common cause of delays and overruns. Heavy customisation makes upgrades hard."),
            b("For exams.", "ERP: integration, single database, real-time data, modular design. MRP (material requirements planning) and MRP II were its forerunners in manufacturing."),
            cue("One database, many departments, the same truth."),
            deeper(
                b("Fit or change?", "Firms either adapt the software to their processes (costly, risky) or adopt the processes built into the software (cheaper, but disruptive). Most successful projects lean towards the second."),
                b("A decision.", "Halfway through an ERP project, the sales head asks for a custom pricing screen. What would you weigh before agreeing?"),
            ),
            lesson=L(
                "One system for the whole firm.",
                ("Is ERP mainly a software installation that the IT team can finish alone?",
                 ("Yes, it is software", "ERP changes processes across departments; people and data are where projects succeed or fail."),
                 ("No, it changes how the firm works", "Right. It integrates processes on one shared database.")),
                "ERP integrates finance, supply chain, manufacturing, sales and HR on one database. It is modular. Implementation: mobilise, scope, configure, migrate data, test, train, go live, support.",
                [
                    ("The main advantage of ERP is…", "All departments use the same real-time data", ["It removes the need for accountants", "It replaces all managers’ decisions", "It needs no training"],
                     "A single database removes data silos and conflicting figures."),
                    ("The steady addition of new requirements during a project is called…", "Scope creep", ["Line balancing", "Go-live", "Data migration"],
                     "It is a leading cause of ERP overruns."),
                    ("Moving legacy data into the new system is the step called…", "Data migration", ["User acceptance testing", "Mobilisation", "Post go-live support"],
                     "Data is extracted, cleaned, transformed and loaded into ERP."),
                ],
                "Where in an organisation you know do two departments keep different versions of the same data? What does that cost?",
                ["ERP: integrated, single database, real-time.", "Modular: finance, SCM, manufacturing, sales, HR.", "Eight implementation steps.", "Risks: cost, scope creep, customisation."],
                "One database, one truth.",
            ),
        ),
        concept(
            "scheduling-and-loading", "Scheduling and loading",
            why("A print shop has ten orders due this week and three presses. Some orders are urgent, some long, some need a particular press. Deciding which job runs when, on which press, is scheduling."),
            defn("Scheduling fixes when each job will start and finish; loading decides which machine or work centre each job is assigned to.",
                 "Scheduling is the short-term timetabling of jobs, people and equipment so that due dates are met and capacity is used efficiently; forward scheduling starts each job as early as possible, while backward scheduling works back from the due date. Loading is the assignment of jobs to work centres: infinite loading assigns work without regard to capacity, while finite loading assigns work only up to each work centre’s capacity."),
            table("Scheduling approaches", ["Approach", "How", "Strength", "Weakness"], [
                ["Forward scheduling", "Start at the earliest possible time", "Shows the earliest finish", "Builds up stock and work-in-progress"],
                ["Backward scheduling", "Plan back from the due date", "Less inventory, suits JIT", "No slack if anything slips"],
                ["Infinite loading", "Load jobs ignoring capacity limits", "Simple; shows where overloads arise", "Plans may be impossible"],
                ["Finite loading", "Load only up to capacity", "Realistic plans", "More complex to compute"],
            ]),
            p("Objectives of scheduling: meet due dates, use machines and people fully, keep work-in-progress and inventory low, and shorten flow time. Principles: break work into suitable task sizes, balance loads across work centres, and keep a consistent order of tasks."),
            p("<b>Objectives and functions.</b> Scheduling aims to use resources fully, cut manufacturing time, keep inventory low, use labour well, meet promised dates and raise output and profit. Its functions are allocating machines and people, sequencing jobs (grouping similar ones to cut set-up time), keeping bottleneck machines busy, reporting machine status, and shop-floor control. Inputs include standard times, the units scheduled (hours, batches), effective capacity after downtime, demand patterns and rush orders, and operations that can overlap."),
            p("<b>Strategies</b>: detailed scheduling plans every job exactly (often impractical); cumulative scheduling looks at total workload over time (risking overloads); cumulative detailed scheduling combines fixed and flexible parts. High-volume operations use fixed routings and line balancing; low-volume operations, with varied routings and shifting bottlenecks, are harder to schedule. The input-output technique tracks work entering and leaving a centre to control work-in-progress when real-time data are scarce."),
            p("<b>Kinds of monitoring</b>: process monitoring (is the work being done as planned?), progress tracking (is it on schedule?), progress validation (are reported figures true, checked by sampling and physical checks?), and performance monitoring (are outcomes meeting targets, against a baseline?)."),
            mix("Don’t confuse loading with sequencing.", "Loading decides which work centre gets a job. Sequencing decides the order in which jobs waiting at one work centre are processed."),
            b("Where it breaks.", "Real shops face breakdowns, rush orders and absent workers, so schedules need frequent revision. Monitoring compares progress with the plan and triggers corrections."),
            b("For exams.", "Forward = from today; backward = from the due date. Infinite loading ignores capacity; finite loading does not."),
            cue("When (schedule), where (load), in what order (sequence)."),
            deeper(
                b("Monitoring.", "Tracking runs at four levels: activities (on time and budget), outputs (what was delivered), outcomes (what changed because of them) and impact (long-term contribution to goals)."),
                b("A decision.", "A JIT customer wants deliveries exactly on the due date, no earlier. Forward or backward scheduling? What risk do you accept?"),
            ),
            lesson=L(
                "Timing jobs and assigning them to machines.",
                ("A planner assigns jobs to machines without checking their capacity. Which kind of loading is this?",
                 ("Finite loading", "Finite loading respects capacity limits."),
                 ("Infinite loading", "Right. It ignores capacity and may produce overloads.")),
                "Forward scheduling: start ASAP. Backward: plan from due date. Infinite loading ignores capacity; finite respects it. Loading = which centre; sequencing = which order.",
                [
                    ("Scheduling that works back from the due date is…", "Backward scheduling", ["Forward scheduling", "Infinite loading", "Line balancing"],
                     "It plans each operation’s latest start from the due date."),
                    ("Which approach tends to raise work-in-progress inventory?", "Forward scheduling", ["Backward scheduling", "Finite loading", "Just-in-time"],
                     "Jobs start early and wait for later stages or for their due dates."),
                    ("Deciding which of several waiting jobs a machine processes first is…", "Sequencing", ["Loading", "Location", "Forecasting"],
                     "Sequencing orders the queue at a work centre."),
                ],
                "In your own week, do you schedule forward or backward from deadlines? What does each cost you?",
                ["Forward vs backward scheduling.", "Infinite vs finite loading.", "Loading ≠ sequencing.", "Monitor: activities, outputs, outcomes, impact."],
                "When, where, in what order.",
            ),
        ),
        concept(
            "sequencing-rules", "Priority rules and Johnson’s rule",
            why("Five print jobs wait for one press. Running them in arrival order is fair, but is it best? A different order could cut average waiting or late jobs. And with two machines in a row, there is a neat rule for the best order."),
            defn("Priority rules decide which waiting job is processed next; Johnson’s rule finds the order of jobs that completes all of them in the least total time when each job passes through the same two machines in the same order.",
                 "Priority (sequencing) rules are decision rules that fix the order in which waiting jobs are processed at a work centre: FCFS (first come, first served), SPT (shortest processing time), EDD (earliest due date), LPT (longest processing time), least slack time (slack = due date − current time − remaining processing time) and critical ratio (CR = time remaining to due date ÷ processing time remaining, lowest first). Johnson’s rule (1954) gives the sequence that minimises the makespan, the total elapsed time to complete all jobs, when n jobs pass through two machines in the same order."),
            table("Five jobs on one press", ["Job", "Processing time (days)", "Due in (days)"], [[j, str(p_), str(d)] for j, p_, d in J]),
            table("How the rules compare", ["Rule", "Order", "Average completion time", "Average lateness"], [
                ["FCFS", "A B C D E", f"{fcfs[0]} days", f"{fcfs[1]} days"],
                ["SPT", "B D A C E", f"{spt[0]} days", f"{spt[1]} days"],
                ["EDD", "B A D C E", f"{edd[0]} days", f"{edd[1]} days"],
            ]),
            p("SPT gives the lowest average completion time; EDD the lowest average lateness here. FCFS is fair but rarely efficient."),
            b("Critical ratio.", f"A job due in 6 days with 4 days of work left has CR = 6 ÷ 4 = {cr}: ahead of schedule. CR &lt; 1 means it is already behind and should go first."),
            b("Johnson’s rule.", "List each job’s time on machine 1 and machine 2. Pick the smallest time left. If it is on machine 1, put the job as early as possible; if on machine 2, as late as possible. Remove the job and repeat."),
            table("Johnson’s rule: times in hours", ["Job", "Machine 1", "Machine 2"], [[j, str(a), str(b_)] for j, (a, b_) in jobs.items()]),
            p(f"Smallest is J2’s 1 on M1 → first. Next J1’s 2 on M2 → last. Then J4’s 3 on M1 → second. Then J5’s 4 on M2 → fourth. J3 fills the middle. Order: <b>{' → '.join(seq)}</b>, finishing all jobs in <b>{t2} hours</b>."),
            p(f"<b>A six-job example.</b> Times on machines A and B: job 1 (8, 10), 2 (15, 13), 3 (10, 14), 4 (7, 9), 5 (14, 8), 6 (16, 6). Job 6’s 6 on B goes last; job 4’s 7 on A goes first; then job 1 (8 on A) second and job 5 (8 on B) fifth; job 3 (10 on A) third; job 2 fills fourth. Order: <b>{', '.join(map(str, seq6))}</b>, finishing in {tb} hours. Two more rules: preferred customer order puts favoured customers first; and for the critical ratio, CR = 1 means on schedule but needing close watch."),
            mix("Don’t put a job with its smallest time on machine 2 at the front.", "Johnson’s rule sends it to the back, so machine 2’s short task ends the schedule instead of keeping machine 2 waiting at the start."),
            b("Where it breaks.", "Johnson’s rule needs all jobs available at the start, the same order of machines for every job, and known times. No single priority rule is best on every measure."),
            b("For exams.", "SPT minimises average flow time; EDD minimises maximum lateness; CR &lt; 1 means behind schedule. Johnson: smallest time on M1 → front; on M2 → back."),
            cue("Shortest first for speed; due date first for punctuality."),
            deeper(
                b("Why SPT works.", "Finishing short jobs first means more jobs leave the system early, so fewer jobs are waiting at any time. The cost is that long jobs may wait a very long time."),
                b("A decision.", "A hospital laboratory uses FCFS for tests. Doctors complain that urgent tests wait. Which rule would you introduce, and for which tests?"),
            ),
            lesson=L(
                "Choosing the order of jobs.",
                ("Running jobs in arrival order (FCFS) is fair. Does it also give the shortest average waiting time?",
                 ("Yes, it is fairest", "Fair is not fastest. SPT cut average completion time from 15.4 to 13 days here."),
                 ("No, SPT does", "Right. Shortest processing time first minimises average completion time.")),
                "FCFS, SPT, EDD, LPT, least slack, critical ratio (time left ÷ work left). Johnson’s rule (two machines): smallest time on M1 → front; on M2 → back; repeat.",
                [
                    ("Which rule minimises the average completion (flow) time of jobs on one machine?", "SPT", ["FCFS", "LPT", "EDD"],
                     "Short jobs first means fewer jobs waiting on average."),
                    ("A job is due in 3 days and needs 5 days of work. Its critical ratio is…", "0.6, so it is behind schedule", ["1.67, ahead of schedule", "2, on time", "8, ahead of schedule"],
                     "CR = 3 ÷ 5 = 0.6 < 1."),
                    ("In Johnson’s rule, if a job’s smallest time is on machine 2, it is placed…", "As late as possible", ["As early as possible", "In the middle", "On machine 1 only"],
                     "Short final operations belong at the end of the sequence."),
                ],
                "Which priority rule do you use for your own to-do list? What does it make you neglect?",
                ["SPT: least average flow time.", "EDD: least lateness.", "CR = time left ÷ work left; < 1 behind.", "Johnson: M1 smallest → front; M2 smallest → back."],
                "Short first is fast; due first is punctual.",
            ),
        ),
    ],
)

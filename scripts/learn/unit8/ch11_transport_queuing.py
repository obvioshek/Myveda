from h import *

S = [("F1", 50), ("F2", 60), ("F3", 40)]
D = [("W1", 30), ("W2", 70), ("W3", 50)]
C = [[4, 6, 8], [5, 8, 7], [6, 4, 5]]
assert sum(s for _, s in S) == sum(d for _, d in D) == 150


def nwc():
    s = [x for _, x in S]
    d = [x for _, x in D]
    i = j = 0
    out = {}
    while i < 3 and j < 3:
        q = min(s[i], d[j])
        out[(i, j)] = q
        s[i] -= q
        d[j] -= q
        if s[i] == 0:
            i += 1
        else:
            j += 1
    return out


def lcm():
    s = [x for _, x in S]
    d = [x for _, x in D]
    out = {}
    for c, a, b_ in sorted((C[a][b_], a, b_) for a in range(3) for b_ in range(3)):
        q = min(s[a], d[b_])
        if q > 0:
            out[(a, b_)] = q
            s[a] -= q
            d[b_] -= q
    return out


A1, A2 = nwc(), lcm()
cost1 = sum(C[a][b_] * q for (a, b_), q in A1.items())
cost2 = sum(C[a][b_] * q for (a, b_), q in A2.items())
assert len([q for q in A1.values() if q]) == 5 and len([q for q in A2.values() if q]) == 5
assert cost1 == 30 * 4 + 20 * 6 + 50 * 8 + 10 * 7 + 40 * 5
assert cost1 == 910


def grid(alloc):
    rows = []
    for i, (sn, sv) in enumerate(S):
        cells = []
        for j in range(3):
            q = alloc.get((i, j))
            cells.append(f"<b>{q}</b> @ ₹{C[i][j]}" if q else f"₹{C[i][j]}")
        rows.append([sn] + cells + [str(sv)])
    rows.append(["Demand"] + [str(dv) for _, dv in D] + ["150"])
    return rows


lam, mu = 8, 10
rho = lam / mu
L_ = rho / (1 - rho)
Lq = rho ** 2 / (1 - rho)
W = 1 / (mu - lam)
Wq = rho / (mu - lam)
close(rho, 0.8)
close(L_, 4)
close(Lq, 3.2)
close(W, 0.5)
close(Wq, 0.4)

CHAPTER = chapter(
    "transportation-and-queuing", "Transportation Problems and Queuing Theory",
    "Two classic operations research tools: finding the cheapest way to ship goods from several sources to several destinations, and understanding waiting lines.",
    "or",
    [
        concept(
            "transportation-problem", "The transportation problem",
            why("A cement company has three plants and three warehouses. Freight costs differ for every plant–warehouse pair. Shipping the wrong way could add lakhs to the monthly bill."),
            defn("The transportation problem is the problem of deciding how much to send from each source to each destination so that all demand is met at the lowest total cost.",
                 "The transportation problem is a special class of linear programming problem that seeks the shipping plan minimising the total cost of moving a product from m sources with given supplies to n destinations with given demands. A non-degenerate basic feasible solution has exactly m + n − 1 occupied cells; an initial solution is found by the North-West Corner method (NWC), the Least Cost Method (LCM) or Vogel’s Approximation Method (VAM), and optimality is then tested, for example by the modified distribution (MODI) method."),
            p("Plants F1, F2 and F3 supply 50, 60 and 40 tonnes; warehouses W1, W2 and W3 need 30, 70 and 50. Supply equals demand (150), so the problem is <b>balanced</b>."),
            table("North-West Corner solution", ["", "W1", "W2", "W3", "Supply"], grid(A1)),
            p(f"Start at the top-left cell and allocate as much as possible, moving right or down as supply or demand runs out. Cost = ₹{cost1}."),
            table("Least Cost Method solution", ["", "W1", "W2", "W3", "Supply"], grid(A2)),
            p(f"Fill the cheapest cells first. Cost = ₹{cost2}, better than NWC because it looks at costs. VAM, which uses penalties (the gap between the two lowest costs in each row and column), usually starts closer still to the optimum."),
            p("Both solutions have 5 occupied cells = m + n − 1 = 3 + 3 − 1, as required."),
            p("<b>The model.</b> With m sources and n destinations, let cᵢⱼ be the cost of shipping a unit from source i to destination j, xᵢⱼ the quantity shipped, aᵢ the supply at source i and bⱼ the demand at destination j. Minimise ΣΣ cᵢⱼxᵢⱼ subject to each source shipping no more than its supply and each destination receiving its demand (the rim conditions). If supply is 1,000 and demand 1,200, a dummy source of 200 units at zero cost balances the problem."),
            mix("Don’t forget to balance the problem first.", "If supply exceeds demand, add a dummy destination with zero costs (and the reverse for excess demand). This is an unbalanced transportation problem."),
            b("Where it breaks.", "Fewer than m + n − 1 occupied cells is <b>degeneracy</b>; a tiny quantity ε is placed in an empty cell to continue. Real freight has fixed charges and capacity limits the simple model ignores."),
            b("For exams.", "NWC ignores costs; LCM uses lowest cost; VAM uses penalties and gives the best start. Occupied cells must equal m + n − 1."),
            cue("Balance it, start it, count m + n − 1, then improve."),
            deeper(
                b("Assignment problem.", "When each source sends to exactly one destination, one unit each (jobs to machines, workers to tasks), the transportation problem becomes the assignment problem, solved by the Hungarian method."),
                b("A decision.", "Warehouse W2’s road is closed for a month, so F3 cannot reach it. How would you show that in the cost table?"),
            ),
            lesson=L(
                "The cheapest way to ship from many sources to many destinations.",
                ("Does the North-West Corner method look at transport costs?",
                 ("Yes, it minimises cost", "NWC allocates by position only, starting top-left. It ignores costs."),
                 ("No, it ignores them", "Right. That is why LCM and VAM usually start cheaper.")),
                "Balanced: supply = demand (else add a dummy). Initial solutions: NWC (position), LCM (cheapest cell), VAM (penalties). A basic solution has m + n − 1 occupied cells; fewer is degeneracy.",
                [
                    ("A transportation problem with 4 sources and 5 destinations needs how many occupied cells in a basic solution?", "8", ["9", "20", "5"],
                     "m + n − 1 = 4 + 5 − 1 = 8."),
                    ("Which method uses penalties to make its allocations?", "Vogel’s Approximation Method", ["North-West Corner", "Least Cost Method", "Hungarian method"],
                     "VAM’s penalty is the difference between the two lowest costs in a row or column."),
                    ("Total supply is 500 and total demand 450. To balance the problem you…", "Add a dummy destination needing 50", ["Add a dummy source of 50", "Cut each supply by 10%", "Ignore the extra"],
                     "A dummy destination with zero cost absorbs the extra supply."),
                ],
                "Where else, outside freight, could you use the transportation model?",
                ["Balanced: supply = demand; else a dummy.", "NWC, LCM, VAM for a starting solution.", "Occupied cells = m + n − 1.", "Fewer = degeneracy; add ε."],
                "Balance, start, count, improve.",
            ),
        ),
        concept(
            "queuing-theory", "Queuing theory",
            why("A bank branch has one teller. Customers arrive about 8 an hour and the teller serves about 10 an hour. The manager is surprised that queues still form. Queuing theory explains why, and how long people wait."),
            defn("Queuing theory is the study of waiting lines, used to balance the cost of providing service against the cost of customers waiting.",
                 "Queuing theory is the mathematical study of waiting lines, in which a system is described by its arrival process (mean rate λ), its queue discipline (FIFO, LIFO, priority) and its service mechanism (mean rate μ, one or more servers). Traffic intensity (utilisation) ρ = λ ÷ μ, and a single-server queue is stable only if ρ &lt; 1; for one server with Poisson arrivals and exponential service times (M/M/1), L = ρ ÷ (1 − ρ), Lq = ρ² ÷ (1 − ρ), W = 1 ÷ (μ − λ) and Wq = ρ ÷ (μ − λ)."),
            table("The bank teller: λ = 8, μ = 10 an hour", ["Measure", "Formula", "Value"], [
                ["Utilisation ρ", "λ ÷ μ", f"{rho:.1f}"],
                ["Average number in system L", "ρ ÷ (1 − ρ)", f"{L_:.0f}"],
                ["Average number in queue Lq", "ρ² ÷ (1 − ρ)", f"{Lq:.1f}"],
                ["Average time in system W", "1 ÷ (μ − λ)", f"{W:.1f} hour (30 min)"],
                ["Average wait in queue Wq", "ρ ÷ (μ − λ)", f"{Wq:.1f} hour (24 min)"],
            ]),
            p("Even with spare capacity on average, random arrivals bunch up, so a teller busy 80% of the time leaves customers waiting 24 minutes on average. At 90% the wait doubles; as ρ nears 1 it grows without limit."),
            table("Customer behaviour in queues", ["Term", "Meaning"], [
                ["Balking", "Seeing a long queue and not joining"],
                ["Reneging", "Joining, then leaving before being served"],
                ["Jockeying", "Switching from one queue to another"],
            ]),
            p("A queuing system has three parts: the arrival process (often Poisson), the service mechanism (number of servers, service-time distribution, servers in series or parallel) and the queue discipline (FIFO, LIFO, priority). It is used in banks, hospitals and call centres to set staffing so that waits stay short without idle servers."),
            mix("Don’t aim for 100% server utilisation.", "With random arrivals, waits explode as utilisation approaches 100%. Some idle time is the price of short queues."),
            b("Where it breaks.", "The neat formulas assume Poisson arrivals, exponential service, an infinite population and patient customers. Real customers balk and renege, and arrival rates change through the day."),
            b("For exams.", "ρ = λ ÷ μ must be below 1. Little’s law: L = λW and Lq = λWq. Know balking, reneging and jockeying."),
            cue("Utilisation near 1 means waits near forever."),
            deeper(
                b("Little’s law.", f"L = λW holds for almost any stable queue. Here 8 × 0.5 = {8 * 0.5:.0f} customers in the system, matching L. It lets you find waiting time from a head count."),
                b("A decision.", "A second teller would cost ₹30,000 a month. How would you weigh that against the waiting customers, some of whom balk to a rival bank?"),
            ),
            lesson=L(
                "Why queues form, and how long they get.",
                ("A teller serves 10 an hour and 8 arrive an hour. Is there no queue, since capacity exceeds demand?",
                 ("Yes, no queue", "Arrivals are random and bunch up. The average wait here is 24 minutes."),
                 ("No, queues still form", "Right. Utilisation of 80% still means waiting.")),
                "ρ = λ ÷ μ < 1 for stability. M/M/1: L = ρ ÷ (1 − ρ), Lq = ρ² ÷ (1 − ρ), W = 1 ÷ (μ − λ), Wq = ρ ÷ (μ − λ). Balking, reneging, jockeying.",
                [
                    ("Leaving a queue after waiting for some time, without being served, is…", "Reneging", ["Balking", "Jockeying", "Collusion"],
                     "Balking is not joining at all; jockeying is switching lines."),
                    ("λ = 6 an hour, μ = 8 an hour. The traffic intensity is…", "0.75", ["1.33", "2", "0.25"],
                     "ρ = 6 ÷ 8 = 0.75."),
                    ("λ = 6, μ = 8 (M/M/1). Average time a customer spends in the system is…", "0.5 hour", ["2 hours", "0.125 hour", "0.375 hour"],
                     "W = 1 ÷ (8 − 6) = 0.5 hour. 0.375 hour is the wait in the queue alone."),
                ],
                "Where have you balked, reneged or jockeyed recently? What would have kept you in line?",
                ["ρ = λ ÷ μ < 1.", "L = ρ ÷ (1 − ρ); W = 1 ÷ (μ − λ).", "Little’s law: L = λW.", "Balking, reneging, jockeying."],
                "Busy near full means waits near forever.",
            ),
        ),
    ],
)

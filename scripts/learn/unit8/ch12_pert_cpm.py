from h import *

# Network: A(3) start, B(4) start, C(4) after A, D(2) after B, E(3) after C and D
acts = {"A": (3, []), "B": (4, []), "C": (4, ["A"]), "D": (2, ["B"]), "E": (3, ["C", "D"])}
ES, EF = {}, {}
for a in "ABCDE":
    d, pre = acts[a]
    ES[a] = max((EF[p_] for p_ in pre), default=0)
    EF[a] = ES[a] + d
T = max(EF.values())
assert T == 10
succ = {a: [b_ for b_ in acts if a in acts[b_][1]] for a in acts}
LS, LF = {}, {}
for a in "EDCBA":
    d, _ = acts[a]
    LF[a] = min((LS[s] for s in succ[a]), default=T)
    LS[a] = LF[a] - d
TF = {a: LS[a] - ES[a] for a in acts}
assert TF == {"A": 0, "B": 1, "C": 0, "D": 1, "E": 0}
FF = {a: min((ES[s] for s in succ[a]), default=T) - EF[a] for a in acts}
assert FF["B"] == 0 and FF["D"] == 1

te = (4 + 4 * 6 + 14) / 6
assert te == 7
var = ((14 - 4) / 6) ** 2
close(var, 2.78, 0.01)

net = fig(
    560, 190, "Project network: A then C, and B then D, both lead to E. The critical path A–C–E takes 10 days",
    "".join(f'<circle cx="{x}" cy="{y}" r="16" fill="{GREY}" stroke="{INK}" stroke-width="2"/>' + txt(x, y + 5, str(n_), 13, 700)
            for n_, (x, y) in enumerate([(40, 95), (200, 45), (200, 145), (370, 95), (520, 95)], 1))
    + arrow(54, 87, 184, 52, RED, 3) + txt(110, 56, "A (3)", 12, 700, RED)
    + arrow(54, 103, 184, 138) + txt(110, 140, "B (4)", 12, 600)
    + arrow(215, 52, 355, 88, RED, 3) + txt(290, 56, "C (4)", 12, 700, RED)
    + arrow(215, 138, 355, 102) + txt(290, 140, "D (2)", 12, 600)
    + arrow(386, 95, 502, 95, RED, 3) + txt(445, 86, "E (3)", 12, 700, RED)
    + txt(280, 182, "Critical path A–C–E = 3 + 4 + 3 = 10 days", 12, 700, RED),
    "Activities are arrows; numbers in brackets are durations in days. The red path has zero float.", maxw=560)

CHAPTER = chapter(
    "pert-and-cpm", "PERT and CPM",
    "Planning projects as networks of activities: finding the critical path and the float in other activities, and estimating durations when they are uncertain.",
    "or",
    [
        concept(
            "critical-path-method", "Networks, the critical path and float",
            why("A firm is opening a new showroom: lease, interiors, staff hiring, stock, launch. Some tasks can run side by side; others must wait. The owner wants to know the earliest opening date and which tasks cannot slip."),
            defn("The critical path is the longest chain of dependent activities in a project network; its length is the shortest time in which the project can be completed.",
                 "The Critical Path Method (CPM), developed at DuPont in the late 1950s, is a network-based project scheduling technique for activities with known (deterministic) durations, in which a forward pass gives the earliest start and finish times (ES, EF) and a backward pass the latest start and finish times (LS, LF). Total float is LS − ES (or LF − EF), and the activities with zero total float form the critical path, the longest path through the network, whose length is the minimum project duration."),
            net,
            table("Forward and backward pass (days)", ["Activity", "Duration", "ES", "EF", "LS", "LF", "Total float"],
                  [[a, str(acts[a][0]), str(ES[a]), str(EF[a]), str(LS[a]), str(LF[a]), str(TF[a])] for a in "ABCDE"]),
            p(f"The project takes <b>{T} days</b>. A, C and E have zero float: any delay in them delays opening. B and D share 1 day of float."),
            table("Kinds of float", ["Float", "Meaning", "Here"], [
                ["Total float", "Delay possible without delaying the project (LS − ES)", "B: 1, D: 1"],
                ["Free float", "Delay possible without delaying any following activity’s earliest start", f"B: {FF['B']}, D: {FF['D']}"],
                ["Independent float", "Delay possible even if predecessors finish late and successors must start early", "Rarely large"],
            ]),
            mix("Don’t think the critical path is the path with the most activities.", "It is the path with the longest total duration, however many activities it has."),
            b("Where it breaks.", "CPM assumes durations are known. Shared resources (one crew for two activities) can create delays the network does not show."),
            b("For exams.", "Critical activities have zero total float. Delaying a critical activity delays the project. Crashing shortens critical activities at extra cost."),
            cue("Longest path, zero float, no slipping."),
            deeper(
                b("Crashing.", "To finish sooner, shorten critical activities that are cheapest to speed up, one day at a time, rechecking the critical path each time; a new path may become critical."),
                b("A decision.", "Interiors (activity C) could be finished a day early for ₹40,000. Hiring (B) could also be sped up for ₹10,000. Which, if either, would bring the opening forward?"),
            ),
            lesson=L(
                "Finding the chain of tasks that cannot slip.",
                ("Is the critical path the path with the most activities?",
                 ("Yes, most activities", "It is the longest in time, not in number of activities."),
                 ("No, the longest in time", "Right. It sets the minimum project duration.")),
                "Forward pass: ES, EF. Backward pass: LS, LF. Total float = LS − ES. Zero float = critical. Free float: delay without affecting successors’ earliest start.",
                [
                    ("Activities on the critical path have a total float of…", "Zero", ["One", "The project duration", "Any positive value"],
                     "Any delay in them delays the whole project."),
                    ("An activity has ES = 5 and LS = 9. Its total float is…", "4 days", ["14 days", "9 days", "5 days"],
                     "Total float = LS − ES = 9 − 5 = 4."),
                    ("Path P–Q takes 12 days and path R–S–T takes 10 days. The project duration is…", "12 days", ["10 days", "22 days", "11 days"],
                     "The longest path sets the duration."),
                ],
                "Think of an event or move you planned. Which tasks were on its critical path?",
                ["Critical path = longest-duration path.", "Total float = LS − ES; zero on critical path.", "Free float: no effect on successors.", "Crashing shortens critical activities at a cost."],
                "Longest path, zero float.",
            ),
        ),
        concept(
            "pert-time-estimates", "PERT and three time estimates",
            why("A software team cannot say exactly how long a new feature will take. It might be 4 days if all goes well, 6 days most likely, or 14 days if things go wrong. A plan needs to work with that uncertainty."),
            defn("PERT is a method of planning and scheduling projects whose activity times are uncertain, using three time estimates for each activity.",
                 "The Programme Evaluation and Review Technique (PERT), developed for the US Navy’s Polaris programme in 1958, is a probabilistic network technique that uses optimistic (tₒ), most likely (tₘ) and pessimistic (tₚ) time estimates for each activity, assuming a beta distribution of activity times. Expected time tₑ = (tₒ + 4tₘ + tₚ) ÷ 6 and variance σ² = [(tₚ − tₒ) ÷ 6]²; project variance is the sum of the variances of the activities on the critical path, and project duration is treated as approximately normally distributed."),
            eq("tₑ = (tₒ + 4tₘ + tₚ) ÷ 6 &nbsp;&nbsp;|&nbsp;&nbsp; σ² = [(tₚ − tₒ) ÷ 6]²"),
            b("Worked example.", f"tₒ = 4, tₘ = 6, tₚ = 14 days. tₑ = (4 + 24 + 14) ÷ 6 = <b>{te:.0f} days</b>; σ² = (10 ÷ 6)² = {var:.2f}. The expected time is above the most likely time because the pessimistic tail is long."),
            table("PERT against CPM", ["", "PERT", "CPM"], [
                ["Activity times", "Uncertain; three estimates", "Known; one estimate"],
                ["Distribution assumed", "Beta for activities; normal for the project", "Deterministic"],
                ["Focus", "Time and the chance of meeting a date", "Time–cost trade-off (crashing)"],
                ["Suited to", "Research, new products, one-off projects", "Construction, repeat projects"],
                ["Orientation", "Event-oriented", "Activity-oriented"],
            ]),
            mix("Don’t use the most likely time as the expected time.", "tₑ weights the most likely time four times, but the optimistic and pessimistic times still pull it. With a long pessimistic tail, tₑ &gt; tₘ."),
            b("Where it breaks.", "PERT assumes activity times are independent and looks only at the critical path; a near-critical path with high variance can turn out longer."),
            b("For exams.", "tₑ = (tₒ + 4tₘ + tₚ) ÷ 6; σ = (tₚ − tₒ) ÷ 6. Probability of finishing by a date uses Z = (target − expected project time) ÷ project σ."),
            cue("One plus four plus one, over six."),
            deeper(
                b("Chance of meeting a deadline.", "If the critical path’s expected time is 40 days with variance 9 (σ = 3), the chance of finishing within 43 days is P(Z ≤ 1) ≈ 84%."),
                b("A decision.", "Two near-critical paths have expected times of 40 and 39 days, but the second has much higher variance. Which would you watch more closely, and why?"),
            ),
            lesson=L(
                "Planning when durations are uncertain.",
                ("tₒ = 4, tₘ = 6, tₚ = 14 days. Is the expected time 6 days, the most likely?",
                 ("Yes, 6 days", "The long pessimistic tail pulls the expected time up: (4 + 24 + 14) ÷ 6 = 7."),
                 ("No, 7 days", "Right. tₑ = (tₒ + 4tₘ + tₚ) ÷ 6 = 7.")),
                "PERT: three time estimates; tₑ = (tₒ + 4tₘ + tₚ) ÷ 6; σ² = [(tₚ − tₒ) ÷ 6]². Beta distribution for activities. CPM: one known time; time–cost trade-off.",
                [
                    ("tₒ = 2, tₘ = 5, tₚ = 8. The expected time is…", "5", ["4", "6", "15"],
                     "(2 + 20 + 8) ÷ 6 = 5."),
                    ("tₒ = 3 and tₚ = 15. The standard deviation of the activity time is…", "2", ["4", "12", "3"],
                     "(15 − 3) ÷ 6 = 2."),
                    ("Which technique is better suited to a research project with uncertain durations?", "PERT", ["CPM", "Johnson’s rule", "Least Cost Method"],
                     "PERT handles uncertainty with three estimates."),
                ],
                "Next time you estimate how long a task will take, give three estimates. How different is the expected time from your usual single guess?",
                ["tₑ = (tₒ + 4tₘ + tₚ) ÷ 6.", "σ = (tₚ − tₒ) ÷ 6.", "PERT: uncertain, event-oriented. CPM: known, activity-oriented, crashing.", "Project variance = Σ critical-path variances."],
                "One, four, one, over six.",
            ),
        ),
    ],
)

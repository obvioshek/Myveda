from h import *

I = 100000
cf = [30000, 40000, 50000, 20000]
dep = I / 4
profits = [c - dep for c in cf]
assert profits == [5000, 15000, 25000, -5000]
avg_profit = sum(profits) / 4
avg_inv = I / 2
arr = avg_profit / avg_inv * 100
assert arr == 20
# payback: 30k + 40k = 70k after 2 years; 30k more of year 3's 50k
payback = 2 + (I - 70000) / 50000
assert payback == 2.6

pv = [c / 1.10 ** (t + 1) for t, c in enumerate(cf)]
npv = sum(pv) - I
close(npv, 11556.59, 0.01)
pi = sum(pv) / I
close(pi, 1.1156, 0.0001)
cum3 = sum(pv[:3])
dpb = 3 + (I - cum3) / pv[3]
close(dpb, 3.15, 0.01)

lo, hi = 0.0, 1.0
for _ in range(200):
    m = (lo + hi) / 2
    v = sum(c / (1 + m) ** (t + 1) for t, c in enumerate(cf)) - I
    lo, hi = (m, hi) if v > 0 else (lo, m)
irr = m * 100
close(irr, 15.32, 0.01)

cum = 0
pv_rows = []
for t, (c, x) in enumerate(zip(cf, pv), 1):
    cum += x
    pv_rows.append([str(t), inr(c), f"{1 / 1.1 ** t:.3f}", inr(x), inr(cum)])

EXAMPLE = p(f"<b>The project used throughout.</b> A machine costs {inr(I)} and lasts 4 years with no scrap value. It brings cash inflows of ₹30,000, ₹40,000, ₹50,000 and ₹20,000. The firm’s cost of capital is 10%.")

CHAPTER = chapter(
    "capital-budgeting", "Capital Budgeting",
    "How firms choose long-term investments: the traditional payback and ARR methods, and the discounting methods (NPV, IRR, profitability index and discounted payback) that respect the time value of money.",
    "investment",
    [
        concept(
            "payback-and-arr", "Payback period and accounting rate of return",
            why("A manufacturer can buy a ₹1 lakh machine. The owner asks two simple questions: how soon will I get my money back, and what profit does it earn on what I put in? The two oldest methods answer exactly these."),
            defn("The payback period is the number of years a project takes to earn back its cost; the accounting rate of return is its average yearly accounting profit as a percentage of the money invested.",
                 "The payback period is the time required for a project’s cumulative net cash inflows to recover its initial investment; the accounting rate of return is the average annual accounting profit after depreciation and tax expressed as a percentage of the average investment (ARR = average annual profit ÷ average investment × 100). Both are non-discounting capital budgeting techniques, as they ignore the time value of money."),
            EXAMPLE,
            b("Payback.", f"After 2 years the machine has returned ₹70,000. The remaining ₹30,000 comes from year 3’s ₹50,000, which takes 30 ÷ 50 = 0.6 of a year. Payback = <b>{payback} years</b>."),
            b("ARR.", f"Depreciation is ₹1,00,000 ÷ 4 = ₹25,000 a year, so yearly profits are ₹5,000, ₹15,000, ₹25,000 and −₹5,000. Average profit = ₹10,000. Average investment = (₹1,00,000 + 0) ÷ 2 = ₹50,000. ARR = 10,000 ÷ 50,000 = <b>{arr:.0f}%</b>."),
            table("Traditional methods compared", ["", "Payback period", "ARR"], [
                ["Measures", "Speed of recovery", "Accounting profitability"],
                ["Based on", "Cash flows", "Accounting profit"],
                ["Decision rule", "Accept if below a cut-off; shorter is better", "Accept if above the required rate"],
                ["Strength", "Simple; shows liquidity and risk of delay", "Simple; uses figures from the accounts"],
                ["Weakness", "Ignores time value and cash after payback", "Ignores time value and the timing of cash"],
            ]),
            mix("Don’t compute ARR on cash flows.", "ARR uses profit after depreciation, not cash inflow. Dividing the average cash inflow of ₹35,000 by ₹50,000 would give a wrong 70%."),
            b("Where it breaks.", "Neither method discounts. A project returning ₹1 lakh in year 1 and one returning it in year 3 can look the same, and payback ignores everything after the cut-off."),
            b("For exams.", "Payback and ARR are the non-discounting methods. Payback = investment ÷ annual inflow when inflows are equal."),
            cue("Payback asks how soon; ARR asks how much profit."),
            deeper(
                b("Why firms still use payback.", "Where cash is tight or technology changes fast, a short payback limits exposure. Many firms use it as a first screen and then apply NPV."),
                b("A decision.", "Project A pays back in 2 years and then stops. Project B pays back in 4 years but earns for 15. Which would payback choose, and is it right?"),
            ),
            lesson=L(
                "The two methods that ignore the time value of money.",
                ("A ₹1 lakh machine returns ₹30,000, ₹40,000 and ₹50,000 in its first three years. Does it pay back in 3 years?",
                 ("Yes, exactly 3", "₹70,000 comes back in two years; only ₹30,000 of year 3’s ₹50,000 is needed."),
                 ("A little sooner", "Right. 2 + 30,000 ÷ 50,000 = 2.6 years.")),
                "Payback = time to recover the investment from cash inflows. ARR = average profit after depreciation ÷ average investment. Neither discounts future money.",
                [
                    ("Which capital budgeting method does NOT consider the time value of money?", "Payback period", ["Net present value", "Internal rate of return", "Profitability index"],
                     "Payback and ARR are the traditional, non-discounting methods."),
                    ("A ₹60,000 project yields ₹15,000 a year. Its payback period is…", "4 years", ["0.25 years", "15 years", "6 years"],
                     "Equal inflows: 60,000 ÷ 15,000 = 4 years."),
                    ("Average profit ₹12,000; investment ₹1,20,000 with no scrap. ARR on average investment is…", "20%", ["10%", "12%", "50%"],
                     "Average investment = 1,20,000 ÷ 2 = ₹60,000; 12,000 ÷ 60,000 = 20%."),
                ],
                "Where might a fast payback matter more than the highest total profit?",
                ["Capital budgeting selects long-term investments.", "Payback: time to recover cost; shorter is better.", "ARR = average profit ÷ average investment.", "Both ignore the time value of money."],
                "How soon, and how much profit, but not when.",
            ),
        ),
        concept(
            "npv-and-discounted-payback", "Net present value and discounted payback",
            why("The machine returns ₹1,40,000 in total on a ₹1,00,000 cost. But ₹20,000 arriving in year 4 is worth less than ₹20,000 today. The firm needs to know what the project adds after allowing for when the money arrives."),
            defn("Net present value is the amount by which the present value of a project’s future cash inflows exceeds its cost; discounted payback is the time a project takes to earn back its cost when each inflow is first converted to its value today.",
                 "Net present value is the sum of the present values of a project’s expected net cash flows, discounted at the cost of capital r, less the initial investment: NPV = Σ CFₜ ÷ (1 + r)ᵗ − I₀; a project is accepted if NPV &gt; 0 and rejected if NPV &lt; 0. The discounted payback period is the time required for a project’s cumulative discounted cash inflows to recover its initial investment."),
            EXAMPLE,
            table("Present values at 10%", ["Year", "Cash inflow", "Factor at 10%", "Present value", "Cumulative PV"], pv_rows),
            eq(f"NPV = {inr(sum(pv))} − {inr(I)} = <b>{inr(npv)}</b>"),
            p(f"The NPV is positive, so the project adds about {inr(npv)} to the owners’ wealth today. Discounted payback: after 3 years {inr(cum3)} is recovered; the remaining {inr(I - cum3)} takes {(I - cum3) / pv[3]:.2f} of year 4’s {inr(pv[3])}. Discounted payback = <b>{dpb:.2f} years</b>, longer than the simple 2.6."),
            mix("Don’t confuse a positive NPV with a profit equal to the inflows.", "NPV is the surplus after recovering the cost and earning the 10% the money could earn elsewhere. A project with zero NPV still earns exactly the cost of capital."),
            b("Where it breaks.", "NPV depends on the discount rate and on cash-flow forecasts, both uncertain. It gives an amount, not a rate, so a large project can show a larger NPV than a more efficient small one."),
            b("For exams.", "NPV is consistent with wealth maximisation and is additive: the NPV of two projects together is the sum of their NPVs. Under NPV, interim cash inflows are assumed to be reinvested at the cost of capital."),
            cue("Discount every inflow, subtract the cost; keep it if positive."),
            deeper(
                b("Why NPV is preferred.", "It uses all cash flows, discounts them at the opportunity cost of capital, and its answer is in rupees of value created. When methods disagree on mutually exclusive projects, NPV is the safer guide."),
                b("A decision.", "At 10% the NPV is ₹11,557. What happens to it if the cost of capital rises to 16%, and what does that tell you about the project’s IRR?"),
            ),
            lesson=L(
                "What a project adds after paying for its money.",
                ("A ₹1 lakh project returns ₹1,40,000 over 4 years. Is the value it adds ₹40,000?",
                 ("Yes, ₹40,000", "That ignores timing. Discounted at 10%, the inflows are worth ₹1,11,557, so NPV is ₹11,557."),
                 ("Less than ₹40,000", "Right. Later rupees are worth less today.")),
                "NPV = PV of inflows − investment, at the cost of capital. NPV > 0 accept; < 0 reject. Discounted payback = time for discounted inflows to recover the cost.",
                [
                    ("Under NPV, intermediate cash inflows are assumed to be reinvested at…", "The cost of capital", ["The IRR", "The repo rate", "Zero"],
                     "NPV discounts at the cost of capital, so it assumes reinvestment at that rate. IRR assumes reinvestment at the IRR."),
                    ("PV of inflows ₹2,40,000; investment ₹2,00,000. The NPV is…", "₹40,000", ["₹4,40,000", "1.2", "−₹40,000"],
                     "NPV = 2,40,000 − 2,00,000 = ₹40,000. 1.2 is the profitability index."),
                    ("Compared with simple payback, discounted payback for the same project is…", "Longer", ["Shorter", "The same", "Always zero"],
                     "Discounting shrinks each inflow, so it takes longer to recover the cost."),
                ],
                "Why might two analysts get different NPVs for the same project, and which input would you check first?",
                ["NPV = Σ CF ÷ (1 + r)ᵗ − I₀.", "Accept if NPV > 0.", "NPV assumes reinvestment at the cost of capital.", "Discounted payback ≥ simple payback."],
                "Discount, subtract, keep if positive.",
            ),
        ),
        concept(
            "irr-and-profitability-index", "IRR and the profitability index",
            why("A board member does not want a rupee figure. She asks, “What rate of return does this machine earn?” Another wants to know how much value each rupee invested creates. IRR and the profitability index answer these."),
            defn("The internal rate of return is the rate of return at which a project just breaks even in today’s money; the profitability index is the present value a project returns for each rupee invested.",
                 "The internal rate of return is the discount rate at which the present value of a project’s cash inflows equals its initial investment, so that NPV = 0; a project is accepted if IRR &gt; cost of capital. The profitability index is the ratio of the present value of cash inflows to the initial investment (PI = PV of inflows ÷ initial investment); a project is accepted if PI &gt; 1."),
            EXAMPLE,
            p(f"<b>IRR.</b> Try rates until the NPV is zero. At 10% NPV is {inr(npv)}; at 16% it turns negative. Solving gives IRR ≈ <b>{irr:.1f}%</b>, above the 10% cost of capital, so accept."),
            p(f"<b>PI.</b> PI = {inr(sum(pv))} ÷ {inr(I)} = <b>{pi:.2f}</b>. Each rupee invested returns ₹{pi:.2f} in present value."),
            table("The six methods side by side", ["Method", "Time value?", "Decision rule", "Measures"], [
                ["Payback", "No", "Shorter than cut-off", "Speed of recovery"],
                ["ARR", "No", "Above required rate", "Accounting profitability"],
                ["NPV", "Yes", "NPV &gt; 0", "Value created in rupees"],
                ["IRR", "Yes", "IRR &gt; cost of capital", "Rate of return"],
                ["PI", "Yes", "PI &gt; 1", "Value per rupee invested"],
                ["Discounted payback", "Yes", "Within cut-off", "Discounted recovery time"],
            ]),
            mix("Don’t trust IRR when cash flows change sign more than once.", "A project with outflows, inflows and then outflows again (say, a mine with clean-up costs) can have two IRRs or none. NPV has no such problem."),
            b("Where it breaks.", "IRR assumes inflows are reinvested at the IRR itself, which is often unrealistic. For mutually exclusive projects of different size or timing, IRR and PI can rank them differently from NPV; follow NPV."),
            b("For exams.", "Merits of IRR: considers all cash flows, considers time value, generally consistent with wealth maximisation. It does not satisfy value additivity and can fail to rank mutually exclusive projects correctly. PI is useful under capital rationing."),
            cue("IRR is where NPV hits zero; PI is NPV’s ratio."),
            deeper(
                b("Modified IRR.", "MIRR fixes the reinvestment problem: compound inflows forward at the cost of capital to a terminal value, then find the rate that links the investment to that value. It gives a single answer."),
                b("A decision.", "Project X: cost ₹1 lakh, NPV ₹20,000, IRR 25%. Project Y: cost ₹10 lakh, NPV ₹90,000, IRR 15%. You can do only one and money is not limited. Which do you choose?"),
            ),
            lesson=L(
                "The rate a project earns, and value per rupee.",
                ("A project’s NPV is ₹11,557 at 10% and negative at 16%. Is its IRR above or below 10%?",
                 ("Above 10%", "Right. NPV is still positive at 10%, so the zero point lies higher, at about 15.3%."),
                 ("Below 10%", "If IRR were below 10%, NPV at 10% would be negative.")),
                "IRR = discount rate where NPV = 0; accept if IRR > cost of capital. PI = PV of inflows ÷ investment; accept if PI > 1. For conflicts between exclusive projects, follow NPV.",
                [
                    ("IRR is the discount rate at which…", "NPV equals zero", ["NPV is highest", "Payback equals one year", "PI equals zero"],
                     "At the IRR, the PV of inflows exactly equals the investment."),
                    ("PV of inflows ₹1,50,000; investment ₹1,20,000. The PI is…", "1.25", ["0.80", "₹30,000", "1.50"],
                     "PI = 1,50,000 ÷ 1,20,000 = 1.25; ₹30,000 is the NPV."),
                    ("Which is a known weakness of IRR?", "Unconventional cash flows can give multiple IRRs", ["It ignores the time value of money", "It ignores cash flows after payback", "It uses accounting profit"],
                     "IRR discounts all cash flows, but when signs change more than once there can be several IRRs."),
                ],
                "Why do many managers prefer to quote IRR to their boards even though finance theory prefers NPV?",
                ["IRR: NPV = 0; accept if IRR > cost of capital.", "PI = PV inflows ÷ investment; accept if > 1.", "IRR assumes reinvestment at IRR.", "When rankings conflict, NPV wins."],
                "IRR is the break-even rate; PI is value per rupee.",
            ),
        ),
    ],
)

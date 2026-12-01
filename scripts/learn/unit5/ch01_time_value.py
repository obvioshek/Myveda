from h import *

# Worked numbers
fv5 = 100000 * 1.08 ** 5
close(fv5, 146932.81, 0.01)
pv3 = 200000 / 1.10 ** 3
close(pv3, 150262.96, 0.01)
ann = sum(10000 / 1.10 ** t for t in (1, 2, 3))
close(ann, 24868.52, 0.01)
perp = 6000 / 0.08
assert perp == 75000
simple = 1000 * (1 + 0.10 * 3)
comp = 1000 * 1.10 ** 3
assert round(simple) == 1300 and round(comp) == 1331
real = (1.08 / 1.06 - 1) * 100
close(real, 1.887, 0.001)

fig_tvm = fig(
    560, 150, "Compounding carries ₹1,00,000 forward to ₹1,46,933 in five years at 8%; discounting brings it back",
    rect(20, 45, 150, 56, fill=GREY, stroke=RED)
    + txt(95, 68, "Today", 13, 700) + txt(95, 88, "₹1,00,000", 13)
    + rect(390, 45, 150, 56, fill=GREY)
    + txt(465, 68, "Year 5", 13, 700) + txt(465, 88, "₹1,46,933", 13)
    + arrow(178, 58, 382, 58, stroke=RED) + txt(280, 48, "compounding × (1.08)⁵", 12, 600, RED)
    + arrow(382, 90, 178, 90) + txt(280, 112, "discounting ÷ (1.08)⁵", 12, 600)
    + txt(280, 140, "same value, seen from two dates", 12, 400, MUTE),
    "Compounding moves money forward in time; discounting brings it back. Both use the same rate.")

CHAPTER = chapter(
    "time-value-of-money", "Time Value of Money",
    "Why a rupee today is worth more than a rupee later, how compounding and discounting move money across time, and the kinds of return investors speak of.",
    "value",
    [
        concept(
            "time-preference-for-money", "Time preference for money",
            why("A customer offers to pay you ₹1,00,000 today or ₹1,00,000 a year from now. Almost everyone takes the money today. The reasons behind that choice are the base of all of finance."),
            defn("Time preference for money is the preference for a sum of money now over the same sum later, because money now can be invested, keeps its buying power, is certain and can be spent at once.",
                 "Time preference for money is the preference of individuals and firms for a given sum of money at present over an equal sum receivable in the future, arising from investment opportunities, inflation, uncertainty of future receipts and the desire for present consumption."),
            p("There are four reasons for the preference."),
            table("Reasons for preferring money today", ["Reason", "What it means", "Example"], [
                ["Investment opportunity", "Money received now can be invested and earn a return", "₹1,00,000 in a 7% fixed deposit becomes ₹1,07,000 in a year"],
                ["Inflation", "Rising prices cut what future money can buy", "At 6% inflation, ₹1,06,000 next year buys what ₹1,00,000 buys today"],
                ["Uncertainty of the future", "A promised payment may never arrive", "The customer may go bankrupt before paying"],
                ["Present consumption", "People need or want to spend now", "Exam fees or a hospital bill cannot wait a year"],
            ]),
            p("The rate that makes a person indifferent between money now and money later is their <b>required rate of return</b>. It is also called the discount rate or the opportunity cost of money."),
            mix("Don’t confuse time preference with time value.", "Time preference is the reason people prefer money now. Time value of money is the method that puts a number on that preference, through compounding and discounting."),
            b("Where it breaks.", "The preference assumes a positive interest rate. When interest rates are close to zero, or a person has no use for the money now, the gap between money today and money later becomes small."),
            b("For exams.", "Expect the four reasons by name: investment opportunity, inflation, uncertainty and present consumption."),
            cue("A rupee today can earn, can buy more, and is certain."),
            deeper(
                b("Why it matters for every decision in this unit.", "Capital budgeting, bond and share valuation and the cost of capital all compare cash at different dates. None of them can add a rupee of year 1 to a rupee of year 5 without first bringing both to one date."),
                b("A decision.", "A supplier offers a 2% discount for paying today instead of in 30 days. Your bank pays 7% a year on deposits. Should you pay early? Work out the yearly rate the discount implies before you answer."),
            ),
            lesson=L(
                "Why a rupee now beats a rupee later.",
                ("You can have ₹1,00,000 today or ₹1,00,000 in one year. Is there any reason to wait?",
                 ("No, take it today", "Right. Money today can earn interest, keeps its buying power and is certain."),
                 ("It makes no difference", "The amounts are equal but their value is not: today’s money can be invested, and next year’s may buy less or not arrive.")),
                "People prefer money now because it can be invested, inflation erodes future money, the future is uncertain, and they want to consume now.",
                [
                    ("Which is NOT a reason for time preference for money?", "Future money is taxed at a higher rate", ["Investment opportunity", "Inflation", "Uncertainty of the future"],
                     "Tax is not one of the four reasons. The four are investment opportunity, inflation, uncertainty and present consumption."),
                    ("A firm worries that a customer may fail before paying next year. Which reason for time preference is this?", "Uncertainty of the future", ["Inflation", "Present consumption", "Investment opportunity"],
                     "The risk that a promised payment never arrives is uncertainty, not a loss of buying power."),
                    ("Prices are rising 6% a year. ₹1,06,000 received in a year buys roughly what amount buys today?", "₹1,00,000", ["₹1,06,000", "₹94,000", "₹1,12,360"],
                     "₹1,06,000 ÷ 1.06 = ₹1,00,000. Inflation cuts what future money can buy."),
                ],
                "Which of the four reasons matters most to you personally when you choose between money now and later, and why?",
                ["Money today is worth more than the same money later.", "Four reasons: investment opportunity, inflation, uncertainty, present consumption.", "The required rate of return measures how strongly the preference is felt."],
                "Earn it, keep its value, be sure of it, use it now.",
            ),
        ),
        concept(
            "compounding-and-discounting", "Compounding and discounting",
            why("A parent wants to know what ₹1,00,000 saved today will grow to by the time a child starts college. A lender wants to know what a payment due in three years is worth now. Both need the same tool, run in opposite directions."),
            defn("Compounding is working out what a sum of money today will grow to in future; discounting is working out what a sum due in future is worth today.",
                 "Compounding is the process of finding the future value of a present sum when interest is earned on both the principal and the interest already accumulated: FV = PV × (1 + r)ⁿ. Discounting is the inverse process of finding the present value of a future sum: PV = FV ÷ (1 + r)ⁿ, where r is the interest rate per period and n the number of periods."),
            fig_tvm,
            b("Compounding.", f"₹1,00,000 invested at 8% a year for 5 years grows to ₹1,00,000 × (1.08)⁵ = {inr(fv5)}. Interest earns interest, so the growth speeds up over time."),
            b("Discounting.", f"₹2,00,000 due in 3 years, at a 10% discount rate, is worth ₹2,00,000 ÷ (1.10)³ = {inr(pv3)} today."),
            eq("FV = PV × (1 + r)ⁿ &nbsp;&nbsp;|&nbsp;&nbsp; PV = FV ÷ (1 + r)ⁿ"),
            b("Annuity.", f"An annuity is an equal payment at regular intervals, such as an EMI or a pension. ₹10,000 at the end of each of 3 years, at 10%, is worth {inr(ann)} today: the sum of 10,000 ÷ 1.1, 10,000 ÷ 1.1² and 10,000 ÷ 1.1³."),
            b("Perpetuity.", f"A perpetuity is an equal payment that continues for ever. Its present value is payment ÷ rate. ₹6,000 a year for ever at 8% is worth ₹6,000 ÷ 0.08 = {inr(perp)}."),
            mix("Don’t mix up the rate and the number of periods.", "If interest is paid monthly, r is the monthly rate and n is the number of months. Using a yearly rate with monthly periods gives a wildly wrong answer."),
            b("Where it breaks.", "The formulas assume one known rate for every period. Real rates change, and the right discount rate for a risky cash flow is itself a judgement."),
            b("For exams.", "Know which direction each process runs: compounding raises a present sum to a future value; discounting lowers a future sum to a present value. Know that the PV of a perpetuity is C ÷ r."),
            cue("Forward: multiply by (1 + r)ⁿ. Back: divide by (1 + r)ⁿ."),
            deeper(
                b("Uses.", "EMIs on a home loan are an annuity solved for the payment. Retirement planning solves for the saving needed today to reach a target corpus. Net present value, in the capital budgeting chapter, discounts every cash flow of a project to today."),
                b("A decision.", "A bank offers 7.5% compounded yearly; another offers 7.3% compounded monthly. Which pays more over a year? Compute (1 + 0.073/12)¹² − 1 before you decide."),
            ),
            lesson=L(
                "Moving money forward and back in time.",
                ("₹1,00,000 grows at 8% a year for 5 years. Is the result ₹1,40,000?",
                 ("Yes, 8% × 5 = 40%", "That is simple interest. With compounding, interest earns interest, and the sum reaches ₹1,46,933."),
                 ("No, it is more", "Right. ₹1,00,000 × (1.08)⁵ = ₹1,46,933.")),
                "FV = PV × (1 + r)ⁿ carries money forward; PV = FV ÷ (1 + r)ⁿ brings it back. An annuity is an equal stream; a perpetuity is one that never ends, worth C ÷ r.",
                [
                    ("Converting a future cash flow into today’s value is called…", "Discounting", ["Compounding", "Annuitising", "Capitalising"],
                     "Compounding moves money forward in time; discounting moves it back to today."),
                    ("₹6,000 is received every year for ever and the rate is 8%. The present value is…", "₹75,000", ["₹48,000", "₹6,480", "₹7,50,000"],
                     "PV of a perpetuity = 6,000 ÷ 0.08 = ₹75,000."),
                    ("₹2,00,000 due in 3 years at 10% is worth about how much today?", "₹1,50,263", ["₹1,40,000", "₹2,66,200", "₹1,81,818"],
                     "2,00,000 ÷ 1.331 = ₹1,50,263. ₹2,66,200 is the result of compounding, not discounting."),
                ],
                "Think of a loan or saving plan you know. Is it an annuity, a lump sum, or a mix? How would you find its present value?",
                ["Compounding: FV = PV × (1 + r)ⁿ.", "Discounting: PV = FV ÷ (1 + r)ⁿ.", "Annuity: equal payments at regular intervals.", "Perpetuity: PV = C ÷ r."],
                "Multiply to go forward, divide to come back.",
            ),
        ),
        concept(
            "types-of-return", "Kinds of return",
            why("A fixed deposit pays 8%, but prices rise 6% a year. A share is expected to return 13% while a government bond pays 7%. To compare these offers you need to know which kind of return each figure is."),
            defn("Return is what an investment earns over a period, from income and any change in its price, shown as a percentage of the amount invested.",
                 "Return is the total gain or loss on an investment over a period, comprising income received (interest or dividend) and the change in the investment’s market value (capital gain or loss), expressed as a percentage of the amount invested at the start of the period. It may be measured as simple or compound and as nominal or real, and the return investors require equals the risk-free return plus a risk premium."),
            table("Kinds of return", ["Kind", "Meaning", "Example"], [
                ["Simple", "Interest only on the original sum", f"₹1,000 at 10% for 3 years grows to {inr(simple)}"],
                ["Compound", "Interest on the sum plus earlier interest", f"₹1,000 at 10% for 3 years grows to {inr(comp)}"],
                ["Nominal", "Return before allowing for inflation", "A fixed deposit at 8%"],
                ["Real", "Return after allowing for inflation", f"8% nominal with 6% inflation is {pct(real, 2)} real"],
                ["Risk-free", "Return on an investment with almost no default risk", "Government treasury bills"],
                ["Risk premium", "Extra return demanded for bearing risk", "Expected 13% on a share − 7% risk-free = 6%"],
            ]),
            eq("Real return = (1 + nominal) ÷ (1 + inflation) − 1 &nbsp;≈&nbsp; nominal − inflation"),
            p(f"With 8% nominal and 6% inflation, the exact real return is 1.08 ÷ 1.06 − 1 = {pct(real, 2)}. The shortcut 8 − 6 = 2% is close when rates are low."),
            mix("Don’t treat expected return as a promised return.", "A higher expected return compensates for higher risk. It does not guarantee a higher actual return; that is exactly what makes the investment risky."),
            b("Where it breaks.", "The subtraction shortcut for real return overstates it when inflation is high. Risk-free assets are free of default risk, not of inflation or interest-rate risk."),
            b("For exams.", "Expected return = risk-free return + risk premium. Higher risk calls for a higher expected return, not a certain one."),
            cue("Real strips out inflation; premium pays for risk."),
            deeper(
                b("Holding-period return.", "Buy a share at ₹200, receive a ₹6 dividend, sell at ₹220. The return is (6 + 20) ÷ 200 = 13%: 3% income and 10% capital gain."),
                b("A decision.", "A tax-free bond pays 6% and a taxable deposit 8%. You pay 30% tax on interest. Which gives the higher return after tax, and how does inflation change the picture?"),
            ),
            lesson=L(
                "Simple, compound, nominal, real, risk-free and the premium for risk.",
                ("A deposit pays 8% and prices rise 6%. Is your buying power growing by 8%?",
                 ("Yes, by 8%", "That is the nominal return. Inflation takes most of it away."),
                 ("By only about 2%", "Right. The real return is 1.08 ÷ 1.06 − 1 = 1.89%, roughly 8 − 6.")),
                "Return = income + price change, as a % of the sum invested. Nominal includes inflation; real removes it. Expected return = risk-free return + risk premium.",
                [
                    ("Return from government treasury bills is usually taken as the…", "Risk-free return", ["Risk premium", "Real return", "Compound return"],
                     "Government securities carry almost no default risk, so they set the risk-free rate."),
                    ("₹1,000 at 10% a year for 3 years, compounded, grows to…", "₹1,331", ["₹1,300", "₹1,310", "₹1,030"],
                     "1,000 × 1.1³ = ₹1,331. ₹1,300 is the simple-interest answer."),
                    ("A share is expected to return 13% and the risk-free rate is 7%. The risk premium is…", "6%", ["13%", "20%", "7%"],
                     "Risk premium = 13% − 7% = 6%, the extra return for bearing the share’s risk."),
                ],
                "When a fund advertises a 12% return, what questions would you ask to know which kind of return it means?",
                ["Simple interest is on principal only; compound on principal plus interest.", "Real ≈ nominal − inflation; exactly (1 + n) ÷ (1 + i) − 1.", "Expected return = risk-free + risk premium.", "Higher expected return is not a guaranteed return."],
                "Strip inflation for real; add a premium for risk.",
            ),
        ),
    ],
)

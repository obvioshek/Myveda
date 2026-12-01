from h import *

# Bond: ₹1,000 face, 10% annual coupon, 3 years, market yield 12%
cf = [100, 100, 1100]
pv_parts = [c / 1.12 ** (t + 1) for t, c in enumerate(cf)]
bond = sum(pv_parts)
close(bond, 951.96, 0.01)
bond_par = sum(c / 1.10 ** (t + 1) for t, c in enumerate(cf))
close(bond_par, 1000, 0.01)
bond_prem = sum(c / 1.08 ** (t + 1) for t, c in enumerate(cf))
close(bond_prem, 1051.54, 0.01)

# Gordon growth: last dividend ₹3.70, growth 8%, required return 12%
d1 = 3.70 * 1.08
close(d1, 3.996, 0.0001)
p0 = d1 / (0.12 - 0.08)
close(p0, 99.90, 0.01)
zero_growth = 5 / 0.10
assert zero_growth == 50

# P/E and NAV
assert 20 * 15 == 300
nav_total = 50_00_00_000 - 20_00_00_000
nav_ps = nav_total / 1_00_00_000
assert nav_ps == 30

CHAPTER = chapter(
    "valuation-of-bonds-and-shares", "Valuation of Bonds and Shares",
    "What a bond or a share is worth: the present value of the cash it will pay, and the shortcuts analysts use when cash flows are hard to forecast.",
    "value",
    [
        concept(
            "bond-valuation", "Bond valuation",
            why("A company bond pays 10% a year on ₹1,000, but new bonds of the same risk now pay 12%. Nobody will pay ₹1,000 for the old bond. The question is what price makes it a fair buy."),
            defn("A bond is worth the present value of the interest payments it will make and the face value it repays at maturity, discounted at the return the market now requires.",
                 "The value of a bond is the present value of its expected coupon payments and its redemption (face) value, discounted at the yield currently required by the market: P = Σ C ÷ (1 + r)ᵗ (t = 1 to n) + F ÷ (1 + r)ⁿ, where C is the coupon per period, F the face value, r the required yield per period and n the number of periods to maturity."),
            b("Worked example.", "A ₹1,000 bond pays a 10% coupon (₹100) each year for 3 years and then repays ₹1,000. The market now requires 12%."),
            table("Value of a 10% bond at a 12% yield", ["Year", "Cash flow", "Discount factor at 12%", "Present value"], [
                ["1", "₹100", "1 ÷ 1.12", f"₹{pv_parts[0]:.2f}"],
                ["2", "₹100", "1 ÷ 1.12²", f"₹{pv_parts[1]:.2f}"],
                ["3", "₹1,100", "1 ÷ 1.12³", f"₹{pv_parts[2]:.2f}"],
                ["<b>Value</b>", "", "", f"<b>₹{bond:.2f}</b>"],
            ]),
            p(f"The bond sells below face value, at a <b>discount</b>, because its coupon is below the market rate. At a 10% yield the same bond is worth exactly ₹1,000 (<b>par</b>); at 8% it is worth ₹{bond_prem:,.2f} (a <b>premium</b>)."),
            table("Coupon, yield and price", ["Bond", "Condition", "Price"], [
                ["Premium bond", "Coupon rate above market yield", "Above face value"],
                ["Par bond", "Coupon rate equal to market yield", "At face value"],
                ["Discount bond", "Coupon rate below market yield", "Below face value"],
            ]),
            mix("Don’t confuse the coupon rate with the yield.", "The coupon rate is fixed when the bond is issued and is paid on face value. The yield is the return the market requires today, and it moves. Price moves opposite to yield."),
            b("Where it breaks.", "The formula assumes the issuer pays in full and on time. For a risky issuer the yield includes a default premium, and the value is only as good as that judgement."),
            b("For exams.", "Market rate up, bond price down; market rate down, bond price up. Longer bonds swing more for the same change in rates."),
            cue("Coupon below yield sells at a discount; above yield, at a premium."),
            deeper(
                b("Interest-rate risk.", "When the RBI raises rates, yields on existing bonds rise and their prices fall. A bank holding long government bonds can show losses even though every coupon is paid."),
                b("A decision.", "You expect interest rates to fall next year. Would you rather hold a 2-year or a 15-year bond today, and why?"),
            ),
            lesson=L(
                "Pricing a bond from its coupons and face value.",
                ("A 10% bond can be bought when similar new bonds pay 12%. Will it sell at its ₹1,000 face value?",
                 ("Yes, at ₹1,000", "Buyers can get 12% elsewhere, so they will pay less for a bond that pays only 10%."),
                 ("No, below ₹1,000", f"Right. At a 12% yield it is worth ₹{bond:.2f}.")),
                "Bond value = PV of coupons + PV of face value, at the market yield. Coupon below yield → discount; equal → par; above → premium. Price and yield move in opposite directions.",
                [
                    ("A bond whose coupon rate is higher than the market yield trades…", "Above face value", ["Below face value", "At face value", "At zero"],
                     "It pays more than the market requires, so buyers pay a premium for it."),
                    ("Market interest rates rise. The price of an existing fixed-coupon bond…", "Falls", ["Rises", "Stays the same", "Doubles"],
                     "Its fixed coupon is now less attractive than new bonds, so its price must fall to raise its yield."),
                    ("A ₹1,000 bond pays ₹100 a year for 3 years. At a 10% yield its value is…", "₹1,000", ["₹951.96", "₹1,051.54", "₹1,300"],
                     "When the coupon rate equals the yield, the bond is worth exactly its face value."),
                ],
                "Why does a 15-year bond lose more value than a 2-year bond when interest rates rise by the same amount?",
                ["Value = PV of coupons + PV of face value at the market yield.", "Coupon < yield: discount; = yield: par; > yield: premium.", "Price and yield move in opposite directions."],
                "Rates up, bond prices down.",
            ),
        ),
        concept(
            "dividend-discount-models", "Dividend discount models",
            why("An investor is offered a share that paid ₹3.70 as dividend last year. Dividends are expected to grow 8% a year and she wants 12%. What is the most she should pay?"),
            defn("The dividend discount model treats a share as worth the present value of all the dividends it is expected to pay in future.",
                 "The dividend discount model values a share as the present value of all expected future dividends, discounted at the investor’s required rate of return k: P₀ = Σ Dₜ ÷ (1 + k)ᵗ. Where dividends are expected to grow at a constant rate g indefinitely, it reduces to the Gordon growth model, P₀ = D₁ ÷ (k − g), which holds only when k &gt; g."),
            eq("P₀ = D₁ ÷ (k − g), &nbsp; where D₁ = D₀ × (1 + g)"),
            b("Worked example.", f"D₀ = ₹3.70 and g = 8%, so D₁ = 3.70 × 1.08 = ₹{d1:.3f}. With k = 12%, P₀ = {d1:.3f} ÷ (0.12 − 0.08) = ₹{p0:.2f}, about ₹100."),
            b("Zero growth.", "If the dividend stays at ₹5 for ever and k = 10%, the share is a perpetuity worth 5 ÷ 0.10 = ₹50."),
            mix("Don’t use last year’s dividend in the numerator.", "The Gordon model needs next year’s dividend, D₁. Using D₀ = ₹3.70 gives ₹92.50 instead of ₹99.90, a common slip in exams."),
            b("Where it breaks.", "It cannot value a firm that pays no dividend, and it explodes when g comes close to k. Constant growth for ever is a strong assumption for most firms."),
            b("For exams.", "Know the condition k &gt; g, the use of D₁, and that the model suits stable, dividend-paying companies such as utilities."),
            cue("Next year’s dividend over (k minus g)."),
            deeper(
                b("Two-stage growth.", "Analysts often assume fast growth for some years, then a steady rate. They value the early dividends one by one and the rest with the Gordon formula at the start of the steady stage, then discount it back."),
                b("A decision.", "A firm pays no dividend but is growing fast. Which model would you use instead, and what would you discount?"),
            ),
            lesson=L(
                "Valuing a share from the dividends it will pay.",
                ("A share paid ₹3.70 last year; dividends grow 8% and you want 12%. Is the share worth 3.70 ÷ 0.04 = ₹92.50?",
                 ("Yes, ₹92.50", "That uses last year’s dividend. The model needs next year’s: 3.70 × 1.08 = ₹3.996."),
                 ("No, about ₹100", "Right. 3.996 ÷ 0.04 = ₹99.90.")),
                "P₀ = PV of all future dividends. With constant growth, P₀ = D₁ ÷ (k − g), valid only when k > g. With no growth, P₀ = D ÷ k.",
                [
                    ("In the Gordon growth model, the numerator is…", "Next year’s expected dividend", ["Last year’s dividend", "Earnings per share", "The face value"],
                     "P₀ = D₁ ÷ (k − g), where D₁ = D₀ × (1 + g)."),
                    ("A share pays a constant ₹5 dividend for ever and investors want 10%. Its value is…", "₹50", ["₹5.50", "₹0.50", "₹500"],
                     "With no growth it is a perpetuity: 5 ÷ 0.10 = ₹50."),
                    ("D₀ = ₹2, g = 5%, k = 10%. The share’s value is…", "₹42", ["₹40", "₹20", "₹21"],
                     "D₁ = 2 × 1.05 = ₹2.10; 2.10 ÷ 0.05 = ₹42. ₹40 forgets to grow the dividend."),
                ],
                "What happens to the Gordon value as the growth rate creeps up towards the required return, and why is that a warning sign?",
                ["Value = PV of all future dividends.", "Gordon: P₀ = D₁ ÷ (k − g), needs k > g.", "Use next year’s dividend, D₁ = D₀(1 + g).", "No growth: P₀ = D ÷ k."],
                "D-one over k minus g.",
            ),
        ),
        concept(
            "relative-and-asset-valuation", "Relative and asset-based valuation",
            why("A start-up pays no dividend and its cash flows are hard to forecast. A property company owns buildings worth far more than its profits suggest. Each needs a different way to put a value on it."),
            defn("Relative valuation prices a firm by comparing it with similar firms; asset-based valuation values it at what it owns less what it owes.",
                 "Relative valuation estimates a firm’s value by applying the valuation multiples of comparable firms to its own financial measures, as in the P/E method (value per share = EPS × appropriate P/E ratio) and comparable company analysis (multiples such as P/E or EV/EBITDA of similar listed firms). Asset-based valuation values equity at total assets less total liabilities, so that under the net asset value method, value per share = (total assets − total liabilities) ÷ number of equity shares."),
            table("Three shortcuts to value", ["Method", "How it works", "Example", "Suits"], [
                ["P/E method", "EPS × P/E ratio of similar firms", "EPS ₹20 × P/E 15 = ₹300 a share", "Profitable firms, growth stocks"],
                ["Comparable company analysis", "Multiples of similar listed firms applied to this firm", "Peers trade at 10 × EBITDA", "M&amp;A pricing, IPOs"],
                ["Net asset value", "(Assets − liabilities) ÷ shares", f"(₹50 crore − ₹20 crore) ÷ 1 crore shares = ₹{nav_ps:.0f}", "Property, investment and asset-heavy firms"],
            ]),
            p("A full discounted cash flow (DCF) valuation sits behind all of these: the value of any asset is the present value of the cash it will produce. Multiples are a short way of borrowing the market’s DCF for similar firms."),
            p("The P/E method needs positive, fairly steady earnings. Many start-ups make losses, so their P/E is meaningless; analysts value them on sales multiples (price ÷ sales) or a DCF of expected cash flows instead."),
            mix("Don’t think a low P/E means a share is cheap.", "A low P/E can mean the market expects profits to fall, or sees high risk. Compare like with like: same industry, growth and risk."),
            b("Where it breaks.", "Multiples carry over any mispricing of the peer group. Book values in NAV may be far from what assets would fetch, and NAV ignores brands, people and growth."),
            b("For exams.", "Share price = EPS × P/E. NAV = total assets − total liabilities. DCF values an asset as the present value of expected future cash flows."),
            cue("Earnings times a multiple, or assets minus debts."),
            deeper(
                b("Choosing a method.", "Use DCF when cash flows can be forecast, multiples when good peers exist, and NAV when the assets themselves are the business or the firm may be wound up."),
                b("A decision.", "Two cement firms have the same EPS. One trades at a P/E of 25 and the other at 12. What would you check before calling the second one a bargain?"),
            ),
            lesson=L(
                "P/E, comparable firms and net asset value.",
                ("EPS is ₹20 and similar firms trade at 15 times earnings. Is ₹300 a reasonable value per share?",
                 ("Yes, about ₹300", "Right. Value = EPS × P/E = 20 × 15 = ₹300, if the peers are truly similar."),
                 ("No, you need the dividend", "The P/E method uses earnings and a market multiple, not dividends.")),
                "Price = EPS × P/E of similar firms. Comparable company analysis borrows peers’ multiples. NAV = (assets − liabilities) ÷ shares. All are shortcuts to a DCF value.",
                [
                    ("Which method best suits a real-estate company with large physical assets?", "Net asset value", ["P/E method", "Gordon growth model", "Payback period"],
                     "Asset-heavy firms are often valued on what they own minus what they owe."),
                    ("EPS is ₹12 and the right P/E is 20. The value per share is…", "₹240", ["₹32", "₹0.60", "₹1.67"],
                     "Value = EPS × P/E = 12 × 20 = ₹240."),
                    ("Assets ₹80 crore, liabilities ₹30 crore, 2 crore shares. NAV per share is…", "₹25", ["₹40", "₹55", "₹15"],
                     "(80 − 30) ÷ 2 = ₹25 a share."),
                ],
                "Why might a fast-growing technology firm look expensive on P/E and worthless on NAV, yet still be a good investment?",
                ["P/E method: value = EPS × P/E.", "CCA: apply peers’ multiples such as P/E or EV/EBITDA.", "NAV = (assets − liabilities) ÷ shares.", "DCF: value = PV of expected cash flows."],
                "Multiply earnings, or subtract debts from assets.",
            ),
        ),
    ],
)

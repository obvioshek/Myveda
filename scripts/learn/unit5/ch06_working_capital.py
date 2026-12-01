from h import *

# Operating cycle
ccc = 60 + 45 - 30
assert ccc == 75

# Baumol: T = ₹25,00,000 a year, F = ₹200 a conversion, i = 10%
T, F, i = 25_00_000, 200, 0.10
cstar = (2 * T * F / i) ** 0.5
assert abs(cstar - 1_00_000) < 1e-6
n_conv = T / cstar
assert n_conv == 25
hold = cstar / 2 * i
trans = n_conv * F
assert hold == 5000 and trans == 5000

# EOQ: annual demand 7,200 units, ordering cost ₹500, carrying cost ₹20 a unit a year
A, O, C = 7200, 500, 20
eoq = (2 * A * O / C) ** 0.5
assert abs(eoq - 600) < 1e-9
orders = A / eoq
assert orders == 12
daily = A / 360
assert daily == 20
rol = daily * 10 + 100
assert rol == 300

saw = fig(
    540, 210, "Baumol's model: cash falls steadily from ₹1,00,000 to zero, then is topped up by selling securities, in a saw-tooth pattern",
    line(60, 170, 510, 170) + line(60, 170, 60, 25)
    + path("M60,40 L160,170 L160,40 L260,170 L260,40 L360,170 L360,40 L460,170", stroke=RED, sw=3)
    + line(60, 105, 480, 105, INK, 1.5, "6 4")
    + txt(54, 44, "₹1,00,000", 11, anchor="end") + txt(54, 109, "₹50,000", 11, anchor="end") + txt(54, 174, "0", 11, anchor="end")
    + txt(500, 100, "average cash", 11, 600, anchor="end")
    + txt(285, 198, "Time (25 top-ups a year)", 12, 600),
    "Cash is drawn down evenly and topped up to C* each time it runs out. Average cash held is C* ÷ 2.", maxw=540)

CHAPTER = chapter(
    "working-capital-management", "Working Capital Management",
    "Managing the money tied up in day-to-day operations: how much working capital to hold, how to finance it, and how to manage cash and stock.",
    "operations",
    [
        concept(
            "working-capital-and-its-financing", "Working capital, its kinds and how to finance it",
            why("A garment exporter has a full order book but cannot pay its workers this month. Its money is stuck in cloth, half-stitched shirts and invoices that buyers will pay in 60 days. Profit on paper does not pay wages."),
            defn("Working capital is the money a business keeps in its day-to-day assets, such as cash, stock and amounts due from customers; net working capital is what remains after deducting its short-term debts.",
                 "Gross working capital is a firm’s total investment in current assets; net working capital is the excess of current assets over current liabilities. Working capital management is the management of current assets, current liabilities and their financing so as to maintain adequate liquidity while earning a satisfactory return."),
            table("Kinds of working capital", ["Kind", "Meaning"], [
                ["Gross", "All current assets: cash, receivables, inventory"],
                ["Net", "Current assets − current liabilities"],
                ["Permanent (regular)", "The minimum level needed all the time"],
                ["Temporary (variable)", "Extra needed for seasonal peaks or special orders"],
                ["Seasonal", "Extra needed in the peak season, such as before Diwali"],
                ["Special", "One-time needs, such as a large unexpected order"],
            ]),
            b("The operating cycle.", f"The exporter holds stock for 60 days, waits 45 days for buyers to pay, and pays its own suppliers after 30 days. Its cash is tied up for 60 + 45 − 30 = <b>{ccc} days</b>. Shortening this cycle frees cash."),
            table("Three ways to finance working capital", ["Approach", "Financing", "Liquidity and risk", "Return"], [
                ["Conservative", "Long-term funds even for some temporary needs", "High liquidity, low risk", "Lower"],
                ["Aggressive", "Short-term funds even for some permanent needs", "Low liquidity, high risk", "Higher"],
                ["Hedging (matching)", "Permanent needs from long-term funds; temporary from short-term", "Balanced", "Balanced"],
            ]),
            mix("Don’t assume more liquidity is always safer and better.", "Cash and stock above need earn little. Liquidity and profitability pull in opposite directions; the goal is an optimum, not a maximum."),
            b("Where it breaks.", "The neat split into permanent and temporary needs is hard to see in practice, and short-term credit can vanish exactly when a firm needs it."),
            b("For exams.", "Net working capital = CA − CL. Hedging approach: match the maturity of finance to the life of the asset. Liquidity and profitability are inversely related."),
            cue("Enough cash to run, not so much it sleeps."),
            deeper(
                b("Signs of trouble.", "Rising receivable days, stock piling up, and suppliers being paid later and later often show strain before losses appear in the profit and loss account."),
                b("A decision.", "A bank offers cheap 90-day credit that can be renewed. Should the exporter use it to buy a new machine? What could go wrong?"),
            ),
            lesson=L(
                "The money tied up in running the business.",
                ("A firm is profitable but cannot pay wages. Can that happen?",
                 ("No, profit means cash", "Profit can be locked in stock and unpaid invoices. That is a working capital problem."),
                 ("Yes, if cash is tied up", "Right. Profit on paper is not cash in the bank.")),
                "Net working capital = current assets − current liabilities. Permanent needs should be financed long-term and temporary needs short-term (hedging approach). Liquidity and profitability trade off.",
                [
                    ("Current assets ₹50 lakh; current liabilities ₹30 lakh. Net working capital is…", "₹20 lakh", ["₹80 lakh", "₹50 lakh", "1.67"],
                     "NWC = 50 − 30 = ₹20 lakh. 1.67 is the current ratio."),
                    ("Financing permanent needs with long-term funds and temporary needs with short-term funds is the…", "Hedging (matching) approach", ["Aggressive approach", "Conservative approach", "Speculative approach"],
                     "It matches the maturity of finance to the life of the need."),
                    ("Stock is held 50 days, buyers pay in 40, suppliers are paid in 25. The cash cycle is…", "65 days", ["115 days", "90 days", "15 days"],
                     "50 + 40 − 25 = 65 days."),
                ],
                "Think of a small shop you know. Where is its working capital tied up, and what could shorten its cash cycle?",
                ["Gross WC = current assets; net WC = CA − CL.", "Permanent vs temporary; regular, seasonal, special.", "Conservative, aggressive, hedging approaches.", "Liquidity and profitability move in opposite directions."],
                "Long money for long needs, short money for short needs.",
            ),
        ),
        concept(
            "cash-management", "Cash management and Baumol’s model",
            why("A company needs ₹25 lakh in cash over the year. Keeping it all in a current account earns nothing. Selling investments every few days to raise cash costs a fee each time. Somewhere between lies the cheapest amount to hold."),
            defn("Cash management is the planning of the timing and amount of cash coming in and going out, so that the firm never runs short and never holds more idle cash than it needs.",
                 "Cash management is the planning and control of cash inflows, outflows and balances so that a firm meets its obligations while holding as little idle cash as possible. Baumol’s model (1952) treats cash as an inventory used at a steady, known rate and sets the optimal cash balance C* = √(2TF ÷ i), which minimises the sum of transaction and holding costs, where T is total cash required in the period, F the fixed cost of each conversion of securities into cash and i the interest rate forgone on cash held."),
            b("Ways to manage cash.", "Speed up collections (discounts for early payment, e-invoicing, UPI); slow down payments within agreed credit; reduce float with electronic transfers and lockbox systems; forecast cash with a cash budget; invest surplus in liquid, safe instruments; pool cash centrally."),
            eq("C* = √(2TF ÷ i)"),
            b("Worked example.", f"T = ₹25,00,000, F = ₹200, i = 10%. C* = √(2 × 25,00,000 × 200 ÷ 0.10) = {inr(cstar)}. The firm tops up {n_conv:.0f} times a year and holds {inr(cstar / 2)} on average."),
            table("Costs at the optimum", ["Cost", "Calculation", "Amount"], [
                ["Holding (interest forgone)", "(C* ÷ 2) × i = 50,000 × 10%", inr(hold)],
                ["Transaction", "(T ÷ C*) × F = 25 × 200", inr(trans)],
                ["<b>Total</b>", "", f"<b>{inr(hold + trans)}</b>"],
            ]),
            saw,
            mix("Don’t think float is always bad.", "Collection float (cheques not yet cleared in your favour) delays your cash. Payment float (your cheques not yet cleared) keeps cash with you longer. Firms try to cut the first and use the second fairly."),
            b("Where it breaks.", "Baumol assumes cash is used at a steady, known rate and every conversion costs the same. Real cash flows are uneven; the Miller–Orr model allows random flows between upper and lower limits."),
            b("For exams.", "At C*, holding cost equals transaction cost. C* rises with T and F and falls as i rises."),
            cue("Holding cost and transaction cost meet at C*."),
            deeper(
                b("Miller–Orr in one line.", "Cash wanders randomly; when it hits the upper limit, buy securities to bring it back to a return point; when it hits the lower limit, sell securities. The spread widens when cash flows are more variable."),
                b("A decision.", "Interest rates double from 5% to 10%. By how much should the optimal cash balance change under Baumol? (Hint: it moves with the square root.)"),
            ),
            lesson=L(
                "How much cash to keep on hand.",
                ("Holding cash earns nothing; converting securities into cash costs a fee each time. Is the best balance zero?",
                 ("Yes, hold none", "Then the firm would pay conversion fees constantly. The optimum balances both costs."),
                 ("No, somewhere in between", "Right. Baumol’s C* = √(2TF ÷ i) minimises the total.")),
                "Speed up collections, slow payments fairly, cut float, forecast, invest surplus. Baumol: C* = √(2TF ÷ i); at C*, holding cost = transaction cost.",
                [
                    ("Baumol’s model balances the cost of holding cash against…", "The cost of converting securities into cash", ["The cost of bad debts", "The cost of stock-outs", "The cost of equity"],
                     "Holding cash loses interest; each conversion has a fixed transaction cost."),
                    ("T = ₹8,00,000, F = ₹100, i = 10%. The optimal cash balance is…", "₹40,000", ["₹4,000", "₹1,60,000", "₹80,000"],
                     "√(2 × 8,00,000 × 100 ÷ 0.10) = √1,60,00,00,000 = ₹40,000."),
                    ("If the interest rate on securities rises, the optimal cash balance…", "Falls", ["Rises", "Stays the same", "Becomes zero"],
                     "Idle cash costs more, so the firm holds less (i is in the denominator)."),
                ],
                "UPI and instant transfers have cut the time money spends in transit. How should that change how much cash a firm keeps?",
                ["Cash management: collect fast, pay on time, cut float, forecast, invest surplus.", "Baumol: C* = √(2TF ÷ i).", "At C*, holding cost = transaction cost.", "Assumes steady, known cash use."],
                "Two times T times F, over i, then the root.",
            ),
        ),
        concept(
            "inventory-management", "Inventory management: EOQ, reorder level and ABC",
            why("A pharmacy that orders too rarely ties up money in shelves of medicine and risks expiry. One that orders too often pays for many deliveries and still runs out when a supplier is late. Inventory control finds the middle path."),
            defn("Inventory management is keeping the right amount of stock at the right time at the lowest total cost of ordering, holding and running short.",
                 "Inventory management is the planning and control of stock levels so as to minimise the combined cost of ordering, carrying and stock-outs. Its main tools are the economic order quantity, EOQ = √(2AO ÷ C), the order size that minimises total ordering and carrying cost under constant, known demand (A annual demand, O cost per order, C carrying cost per unit per year); the reorder level = usage during lead time + safety stock; and ABC analysis, which classifies items by annual consumption value so that control effort matches value."),
            eq("EOQ = √(2AO ÷ C)"),
            b("Worked example.", f"Annual demand 7,200 units; ordering cost ₹500; carrying cost ₹20 a unit a year. EOQ = √(2 × 7,200 × 500 ÷ 20) = <b>{eoq:.0f} units</b>, so the pharmacy orders {orders:.0f} times a year."),
            b("When to order.", f"Daily use is 7,200 ÷ 360 = {daily:.0f} units and delivery takes 10 days. With a safety stock of 100 units, the reorder level is 20 × 10 + 100 = <b>{rol:.0f} units</b>."),
            table("Inventory tools", ["Tool", "What it does"], [
                ["EOQ", "Sets the order size that minimises ordering plus carrying cost"],
                ["Reorder level", "Stock level at which a new order is placed"],
                ["Safety stock", "A buffer against late deliveries or demand spikes"],
                ["ABC analysis", "A items (few, high value) get tight control; B moderate; C (many, low value) simple control"],
                ["Just-in-time (JIT)", "Materials arrive only as needed, cutting stock, carrying cost and waste"],
            ]),
            mix("Don’t confuse safety stock with the reorder level.", "Safety stock is the buffer itself. The reorder level is the trigger point: lead-time usage plus that buffer."),
            b("Where it breaks.", "EOQ assumes steady demand, a fixed lead time and no bulk discounts. JIT depends on reliable suppliers; when supply chains broke in 2020 and 2021, many JIT firms ran short."),
            b("For exams.", "At the EOQ, annual ordering cost equals annual carrying cost. In ABC, A items are roughly 10–20% of items but 70–80% of value."),
            cue("Order EOQ at a time; reorder when stock hits lead-time use plus buffer."),
            deeper(
                b("VED and FSN.", "Hospitals also classify stock as Vital, Essential or Desirable, and many firms track Fast, Slow and Non-moving items. These complement ABC, which ranks only by value."),
                b("A decision.", "A supplier offers 3% off for orders of 2,000 units instead of 600. Carrying cost will rise. How would you decide whether to accept?"),
            ),
            lesson=L(
                "How much stock to order, and when.",
                ("Ordering more at a time means fewer orders. Is the biggest order always cheapest?",
                 ("Yes, fewer orders", "Bigger orders raise the cost of holding stock. EOQ balances the two."),
                 ("No, there is a best size", "Right. EOQ = √(2AO ÷ C) minimises total cost.")),
                "EOQ = √(2AO ÷ C). Reorder level = lead-time usage + safety stock. ABC: tight control of high-value A items. JIT: stock arrives only when needed.",
                [
                    ("In ABC analysis, the tightest control is applied to…", "A items, which have the highest value", ["C items, which are most numerous", "B items", "All items equally"],
                     "A few A items make up most of the stock’s value, so they get the closest watch."),
                    ("Annual demand 4,000 units, ordering cost ₹50, carrying cost ₹4 a unit. EOQ is…", "316 units", ["100 units", "1,000 units", "50,000 units"],
                     "√(2 × 4,000 × 50 ÷ 4) = √1,00,000 ≈ 316."),
                    ("Daily use 30 units, lead time 5 days, safety stock 50. The reorder level is…", "200 units", ["150 units", "50 units", "35 units"],
                     "30 × 5 + 50 = 200. 150 leaves out the safety stock."),
                ],
                "Which items in a business you know would be A, B and C items? Would you control them differently?",
                ["EOQ = √(2AO ÷ C).", "Reorder level = lead-time use + safety stock.", "ABC: A high value, tight control; C low value, simple control.", "JIT: produce or buy only when needed."],
                "How much: EOQ. When: reorder level. How closely: ABC.",
            ),
        ),
    ],
)

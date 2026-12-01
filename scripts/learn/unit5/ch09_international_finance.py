from h import *

spot, fwd = 83.00, 84.00
prem = (fwd - spot) / spot * 12 / 3 * 100
close(prem, 4.82, 0.01)
receipt = 1_00_000 * 83.60
assert round(receipt) == 83_60_000
loss_unhedged = 1_00_000 * (83.60 - 81.50)
assert round(loss_unhedged) == 2_10_000

CHAPTER = chapter(
    "international-financial-management", "International Financial Management",
    "Finance when money crosses borders: the foreign exchange market, how exchange rates are quoted and set, and the currency risks firms face and hedge.",
    "markets",
    [
        concept(
            "scope-of-international-finance", "International financial management",
            why("An Indian pharma company sells medicines in the US, buys chemicals from China and has a plant in Brazil. Its profits now depend on three currencies, two tax systems and politics abroad, as well as its own costs."),
            defn("International financial management is financial management for a firm that earns, spends, borrows or invests in more than one currency or country.",
                 "International financial management is the branch of financial management that applies the investment, financing and dividend decisions to firms operating across national borders, with the added tasks of managing foreign exchange risk, political (country) risk and differences in taxation, regulation and capital markets."),
            table("What is different abroad", ["Feature", "Domestic finance", "International finance"], [
                ["Currency", "One", "Several; exchange rates change"],
                ["Risk", "Business and financial", "Also currency and political risk"],
                ["Markets", "Home capital market", "Access to foreign and offshore markets"],
                ["Rules", "One tax and legal system", "Several, plus treaties and controls"],
            ]),
            p("Its main functions are managing foreign exchange exposure, financing international trade (letters of credit, export credit), raising funds abroad (external commercial borrowings, foreign bonds, ADRs and GDRs), evaluating foreign investments, and managing cash and transfer prices across subsidiaries."),
            mix("Don’t think only exporters and importers face currency risk.", "A firm that sells only in India can lose if a rupee rise lets imported rivals undercut it. That is economic exposure, covered later in this chapter."),
            b("Where it breaks.", "Formulas for parity between currencies hold only roughly and over long periods; in the short run exchange rates are driven by capital flows and expectations."),
            b("For exams.", "The objective is still to maximise shareholders’ wealth, now measured in the home currency after allowing for currency and country risk."),
            cue("Same goals, more currencies, more risks."),
            deeper(
                b("Purchasing power parity.", "If inflation is 6% in India and 2% in the US, PPP suggests the rupee should weaken by about 4% a year against the dollar. It works poorly month to month but explains long trends."),
                b("A decision.", "A subsidiary in a country with capital controls earns good profits it cannot easily send home. Should the parent invest more there?"),
            ),
            lesson=L(
                "Finance across borders.",
                ("A firm sells only in India and buys only Indian inputs. Can exchange rates still hurt it?",
                 ("No, it has no foreign trade", "If the rupee strengthens, imported rivals become cheaper and can take its customers."),
                 ("Yes, through competitors", "Right. That is economic exposure.")),
                "IFM applies investment, financing and dividend decisions across currencies and countries, adding currency, political, tax and regulatory risks.",
                [
                    ("Which risk is special to international financial management?", "Foreign exchange risk", ["Business risk", "Liquidity risk", "Inflation in the home country"],
                     "Changes in exchange rates affect only firms with cross-currency dealings or competitors."),
                    ("Raising money by issuing shares abroad through depositary receipts is an example of…", "International financing", ["Working capital management", "Domestic dividend policy", "Inventory control"],
                     "ADRs and GDRs let Indian firms raise equity in foreign markets."),
                    ("The main objective of IFM is…", "Maximising shareholders’ wealth after currency and country risks", ["Maximising foreign sales", "Avoiding all foreign currency", "Minimising taxes at any cost"],
                     "The goal is the same as domestic finance, adjusted for extra risks."),
                ],
                "Which Indian companies do you think are most exposed to the rupee–dollar rate, and in which direction?",
                ["IFM: finance across currencies and countries.", "Extra risks: currency, political, tax and regulatory.", "Functions: exposure, trade finance, foreign funding, foreign investment."],
                "One goal, many currencies.",
            ),
        ),
        concept(
            "foreign-exchange-market", "The foreign exchange market and exchange rates",
            why("An importer must pay $50,000 in three months. Today one dollar costs ₹83; by then it may cost ₹85 or ₹81. She needs to know where currencies are traded, how rates are quoted, and whether she can fix a rate now."),
            defn("The foreign exchange market is where currencies are bought and sold; the exchange rate is the price of one currency in terms of another.",
                 "The foreign exchange market is the decentralised, over-the-counter market, operating round the clock on weekdays, in which currencies are traded and the exchange rate, the price of one currency in terms of another, is determined. The spot rate is the rate for delivery within two business days; the forward rate is the rate agreed today for delivery on a specified future date."),
            b("Size and shape.", "Trading moves through banks, brokers and electronic platforms in centres such as London, New York, Singapore and Tokyo. The BIS triennial survey put daily turnover at about $9.6 trillion in April 2025, up from $7.5 trillion in 2022. Participants include commercial banks, central banks, companies, investors and brokers."),
            table("Ways of setting exchange rates", ["Regime", "How the rate is set", "Example"], [
                ["Floating", "By supply and demand in the market", "US dollar, euro"],
                ["Managed float", "Market-set, with central bank intervention to curb swings", "Indian rupee"],
                ["Fixed (pegged)", "Held at an official rate by the central bank", "Some Gulf currencies against the dollar"],
            ]),
            b("Forward premium.", f"Spot ₹{spot:.2f}/$ and three-month forward ₹{fwd:.2f}/$. The dollar is at a forward premium of (84 − 83) ÷ 83 × 12 ÷ 3 = {pct(prem, 2)} a year. If the forward rate were below spot, the dollar would be at a discount."),
            b("Positions.", "A dealer who has bought more of a currency than sold is <b>long</b> (overbought) in it; one who has sold more than bought is <b>short</b> (oversold)."),
            mix("Don’t confuse a direct quote with an indirect one.", "₹83 per $1 is a direct quote in India (home currency per unit of foreign). $0.012 per ₹1 is the indirect quote of the same rate."),
            b("Where it breaks.", "Forward rates mainly reflect interest-rate differences between currencies, not a forecast of the future spot rate. A forward premium does not mean the market expects the dollar to rise."),
            b("For exams.", "Spot: settlement within two days. Forward: rate fixed now for later delivery. Instruments: forwards, futures, options and swaps."),
            cue("Spot is now, forward is fixed now for later."),
            deeper(
                b("Interest rate parity.", "If rupee rates are 7% and dollar rates 4%, the forward rupee should be at a discount of about 3% a year. Otherwise investors could borrow in one currency, lend in the other and lock in a riskless profit."),
                b("A decision.", "The importer can buy dollars forward at ₹84 or wait. Her bank’s economist expects ₹82 in three months. What would you advise, and why?"),
            ),
            lesson=L(
                "Where currencies trade and how rates are quoted.",
                ("Spot is ₹83/$ and the three-month forward is ₹84/$. Does that mean the market expects the dollar to rise?",
                 ("Yes, by ₹1", "Forward rates mainly reflect the interest gap between rupee and dollar, not a forecast."),
                 ("Not necessarily", "Right. The ₹1 premium mostly reflects higher rupee interest rates.")),
                "The forex market is OTC and runs round the clock on weekdays. Spot: delivery within two days; forward: rate fixed today for later. Regimes: floating, managed float, fixed.",
                [
                    ("A rate agreed today for delivery of currency three months later is the…", "Forward rate", ["Spot rate", "Cross rate", "Floating rate"],
                     "Spot is for immediate delivery; forward fixes the rate now for a future date."),
                    ("Spot ₹80/$, six-month forward ₹82/$. The annualised forward premium on the dollar is…", "5%", ["2.5%", "2%", "10%"],
                     "(82 − 80) ÷ 80 × 12 ÷ 6 = 5%."),
                    ("A bank that has bought more dollars than it has sold is…", "Long in dollars", ["Short in dollars", "Square", "Hedged"],
                     "Overbought is a long position; oversold is a short position."),
                ],
                "India runs a managed float. What are the costs and benefits of the RBI stepping in to smooth the rupee?",
                ["Forex market: OTC, global, round the clock on weekdays.", "Spot: within 2 days; forward: fixed now, later delivery.", "Floating, managed float, fixed.", "Long = overbought; short = oversold."],
                "Spot now, forward later, at a price fixed today.",
            ),
        ),
        concept(
            "exchange-rate-exposure-and-hedging", "Currency exposure and hedging",
            why("An exporter shipped goods worth $1,00,000 and will be paid in three months. If the rupee strengthens from ₹83.60 to ₹81.50 a dollar, she receives ₹2.1 lakh less, which may be her whole profit on the order."),
            defn("Currency exposure is the extent to which a firm’s cash flows, accounts or value would change when exchange rates move; hedging is action taken to reduce that change.",
                 "Foreign exchange exposure is the sensitivity of a firm’s cash flows, reported accounts or value to changes in exchange rates, classified as transaction exposure (on contracted foreign-currency receipts and payments), translation or accounting exposure (on consolidated accounts when foreign subsidiaries’ figures are converted into the reporting currency) and economic or operating exposure (on the present value of future cash flows and competitive position). Hedging is the use of offsetting positions, such as forwards, futures, options or swaps, to reduce this exposure."),
            table("Three kinds of exposure", ["Exposure", "What it affects", "Example"], [
                ["Transaction", "Cash from contracts already made", "An export bill due in 3 months"],
                ["Translation", "Reported figures in consolidated accounts", "A UK subsidiary’s profits shown in rupees"],
                ["Economic", "Future cash flows and competitiveness", "A strong rupee lets imports undercut a domestic seller"],
            ]),
            b("Hedging the exporter.", f"She sells $1,00,000 forward at ₹83.60. Whatever happens to the spot rate, she receives {inr(receipt)}. Unhedged, at ₹81.50 she would get ₹2,10,000 less."),
            table("Choosing a tool", ["Situation", "Tool"], [
                ["Fixed amount and date; want certainty", "Forward contract"],
                ["Standard sizes; want exchange trading", "Currency futures"],
                ["Want protection but keep the upside", "Currency option (pay a premium)"],
                ["Long-term loan in a foreign currency", "Currency swap"],
                ["Receipts and payments in the same currency", "Natural hedge: match them"],
            ]),
            mix("Don’t confuse depreciation with an exporter’s loss.", "When the rupee depreciates (₹83 → ₹85 a dollar), an Indian exporter receives more rupees and gains; an importer pays more and loses."),
            b("Where it breaks.", "Hedging costs money (premiums, margin, forward points) and removes favourable moves too. Economic exposure is hard to hedge with contracts; it needs operating changes such as local sourcing."),
            b("For exams.", "Match scenario to exposure: a bill due = transaction; consolidation = translation; long-run competitiveness = economic."),
            cue("Contracts, accounts, competitiveness: three exposures."),
            deeper(
                b("Speculating versus hedging.", "Taking a forward position with no underlying receipt or payment is speculation, not hedging. RBI rules require most users of currency derivatives in India to show an underlying exposure."),
                b("A decision.", "An IT firm earns 80% of its revenue in dollars and pays most costs in rupees. Should it hedge all its expected receipts for the next year? What would it give up?"),
            ),
            lesson=L(
                "The ways exchange rates hurt firms, and how to hedge.",
                ("An exporter will receive $1,00,000 in three months. The rupee strengthens. Does she gain?",
                 ("Yes, the rupee is stronger", "Each dollar now buys fewer rupees, so she receives less."),
                 ("No, she loses", "Right. A stronger rupee cuts an exporter’s rupee receipts.")),
                "Transaction exposure: contracted cash flows. Translation: consolidated accounts. Economic: future cash flows and competitiveness. Hedge with forwards, futures, options, swaps or natural matching.",
                [
                    ("A loss on converting a foreign subsidiary’s balance sheet for consolidated accounts is…", "Translation exposure", ["Transaction exposure", "Economic exposure", "Interest-rate exposure"],
                     "It arises from converting accounts, not from cash payments."),
                    ("Which tool protects against a fall in the dollar but keeps the gain if it rises?", "Buying a dollar put option", ["Selling dollars forward", "A currency swap", "Doing nothing"],
                     "An option gives the right but not the duty, at the cost of a premium. A forward removes the upside too."),
                    ("An importer’s payment of $10,000 is due when the rupee moves from ₹82 to ₹84 a dollar. Her extra cost is…", "₹20,000", ["₹2,000", "₹8,40,000", "₹10,000"],
                     "$10,000 × ₹2 = ₹20,000 more."),
                ],
                "How could a firm reduce economic exposure without using any financial contract?",
                ["Transaction, translation, economic exposure.", "Forward: certainty; option: protection with upside; swap: long-term.", "Natural hedge: match currency of costs and revenue.", "Rupee depreciation helps exporters, hurts importers."],
                "Lock it, insure it, or match it.",
            ),
        ),
    ],
)

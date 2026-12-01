from h import *

# A made-up country's BoP, in $ billion
goods_x, goods_m = 440, 700
services = 160
income = -40
transfers = 110
ca = goods_x - goods_m + services + income + transfers
assert ca == -30
fin = 45
reserves_change = ca + fin
assert reserves_change == 15
bot = goods_x - goods_m
assert bot == -260

CHAPTER = chapter(
    "balance-of-payments", "Balance of Payments",
    "The record of a country’s dealings with the rest of the world: its accounts, why it always balances on paper, what a deficit or surplus really means, how disequilibrium is corrected, and the choice of exchange-rate regime.",
    "ib",
    [
        concept(
            "structure-of-the-bop", "The accounts in the balance of payments",
            why("Newspapers say India has a large trade deficit, yet its foreign exchange reserves often rise. Both can be true at once, and the balance of payments shows why."),
            defn("The balance of payments is a country's record of all economic transactions between its residents and the rest of the world over a period, usually a year.",
                 "The balance of payments is a systematic, double-entry statement of all economic transactions between the residents of a country and non-residents during a given period, usually a year, and is therefore a flow concept. In the IMF's standard presentation it comprises the current account, the capital account and the financial account; because every transaction is entered as both a credit and a debit, the accounts always balance in accounting terms, apart from net errors and omissions."),
            table("The main accounts", ["Account", "Records", "Examples"], [
                ["Current account", "Goods, services, primary income and transfers", "Exports, IT services, dividends paid abroad, remittances"],
                ["Capital account", "Capital transfers and non-produced, non-financial assets", "Debt forgiveness, purchase of patents or land rights"],
                ["Financial account", "Cross-border assets and liabilities", "FDI, FPI, loans, changes in forex reserves"],
            ]),
            table("A simple example ($ billion)", ["Item", "Amount"], [
                ["Goods exports", str(goods_x)],
                ["Goods imports", f"−{goods_m}"],
                ["<b>Balance of trade</b>", f"<b>{bot}</b>"],
                ["Net services", f"+{services}"],
                ["Net primary income", str(income)],
                ["Net transfers (remittances)", f"+{transfers}"],
                ["<b>Current account balance</b>", f"<b>{ca}</b>"],
                ["Net capital and financial inflows (FDI, FPI, loans)", f"+{fin}"],
                ["<b>Addition to reserves</b>", f"<b>+{reserves_change}</b>"],
            ]),
            p("A large goods deficit is partly offset by services and remittances, and the remaining current deficit is more than covered by capital inflows, so reserves rise. This is the usual pattern for India."),
            b("Autonomous and accommodating items.", "Autonomous transactions happen for their own sake (trade, private investment): “above the line”. Accommodating transactions happen to finance the gap that autonomous ones leave (reserve changes, IMF loans): “below the line”."),
            mix("Don’t be surprised to see FDI under the “capital account”.", "The RBI’s presentation of India’s BoP keeps foreign investment, loans and reserves in a capital account. Under the IMF’s current format they belong to the financial account, and the capital account holds only capital transfers and non-produced assets. Both describe the same flows."),
            mix("Don’t confuse the balance of trade with the balance of payments.", "The balance of trade covers goods only. The BoP covers goods, services, income, transfers and capital flows."),
            b("Where it breaks.", "Errors and omissions appear because records are incomplete. A BoP that balances on paper can still hide a weak position financed by short-term borrowing."),
            b("For exams.", "BoP always balances in accounting terms; a deficit or surplus refers to autonomous items. Remittances are current transfers; FDI is in the financial account."),
            cue("Current for trade and income; financial for ownership; reserves close the gap."),
            deeper(
                b("Why the BoP must balance.", "Every import is paid for somehow: by exports, by borrowing, by selling assets, or by drawing on reserves. Double entry records both sides, so the total is zero."),
                b("A decision.", "Two countries have the same current account deficit. One finances it with FDI, the other with short-term portfolio money. Which is safer, and why?"),
            ),
            lesson=L(
                "Reading a country’s accounts with the world.",
                ("Can a country run a trade deficit while its forex reserves rise?",
                 ("No, a deficit drains reserves", "Services, remittances and capital inflows can more than offset a goods deficit."),
                 ("Yes, if other inflows cover it", "Right. The BoP adds up all the accounts.")),
                "Current account: goods, services, income, transfers. Capital account: capital transfers, non-produced assets. Financial account: FDI, FPI, loans, reserves. Autonomous = above the line; accommodating = below.",
                [
                    ("Remittances sent home by Indians working abroad are recorded in the…", "Current account", ["Capital account", "Financial account", "Balance of trade"],
                     "They are current transfers."),
                    ("The balance of trade measures…", "Exports minus imports of goods", ["All current transactions", "Capital inflows", "Forex reserve changes"],
                     "It covers merchandise only."),
                    ("Drawing on forex reserves to cover a deficit is a…", "Accommodating transaction", ["Autonomous transaction", "Current transfer", "Merchandise trade"],
                     "It happens because of the BoP gap, not for its own sake."),
                ],
                "Why might a country prefer a current account deficit financed by FDI to one financed by short-term loans?",
                ["BoP: double-entry, flow, always balances on paper.", "Current, capital, financial accounts.", "BOT = goods only.", "Autonomous vs accommodating."],
                "Trade and income, then ownership, then reserves.",
            ),
        ),
        concept(
            "bop-disequilibrium", "Disequilibrium and its correction",
            why("In 1991 India had barely enough foreign exchange to pay for three weeks of imports. Its BoP still “balanced” on paper, yet the country was in crisis. That is what disequilibrium looks like."),
            defn("BoP disequilibrium is a gap between what a country receives from and pays to the rest of the world in its ordinary (autonomous) transactions, which has to be covered by using reserves or borrowing.",
                 "Balance-of-payments disequilibrium is a situation in which a country's autonomous receipts and payments are unequal, so that accommodating transactions, such as the use of reserves or official borrowing, are needed to close the gap; it takes the form of a deficit when autonomous payments exceed autonomous receipts and a surplus when the reverse holds. By cause and duration it is classified as cyclical (trade cycles), structural (long-term shifts in demand, technology or resource supply), short-run, long-run and exchange-rate disequilibrium (an overvalued or undervalued currency)."),
            table("Causes of disequilibrium", ["Kind", "Causes"], [
                ["Economic", "Recession abroad, high inflation at home, heavy imports of machinery for development, crop failure, debt servicing, an overvalued currency"],
                ["Social", "Demonstration effect (copying foreign lifestyles raises imports), changing tastes, population growth"],
                ["Political", "Instability, war, sanctions"],
            ]),
            table("Correcting a deficit", ["Measure", "How it works"], [
                ["Import controls", "Tariffs, quotas and import substitution cut imports"],
                ["Export promotion", "Subsidies, tax breaks and export zones raise exports"],
                ["Devaluation or depreciation", "Makes exports cheaper and imports dearer"],
                ["Exchange controls", "Ration foreign currency for essential uses"],
                ["Capital inflows and IMF support", "Finance the gap while adjustments work"],
                ["Monetary and fiscal restraint", "Cooling demand reduces imports"],
            ]),
            p("Examples: synthetic fibres cutting world demand for Indian jute caused structural disequilibrium; a global recession that cuts export orders is cyclical. With exports of ₹500 lakh and imports of ₹250 lakh a country has a surplus of ₹250 lakh; with exports of ₹150 lakh and imports of ₹250 lakh, a deficit of ₹100 lakh. Other causes of deficit: high domestic inflation, rising production costs, an appreciating currency, debt servicing, population pressure on exportable output, and policies that favour imports."),
            mix("Don’t think a surplus is always healthy.", "A persistent surplus can mean weak domestic demand or an undervalued currency, and it invites trade disputes. Disequilibrium is about persistence, either way."),
            b("Where it breaks.", "Devaluation helps only if export and import volumes respond enough (the Marshall–Lerner condition). In the short run it can worsen the deficit, before improving it: the J-curve."),
            b("For exams.", "Know the types of disequilibrium, the demonstration effect as a social cause, and the main correction measures."),
            cue("Persistent gaps, not one bad year."),
            deeper(
                b("India in 1991.", "India pledged gold to raise emergency funds, borrowed from the IMF, devalued the rupee by about 18% in two steps, and began the reforms that opened the economy."),
                b("A decision.", "A deficit is caused by heavy imports of machinery for new factories. Would you cut those imports? What else could you do?"),
            ),
            lesson=L(
                "When the gap persists, and how to close it.",
                ("India’s BoP balanced on paper in 1991. Was it in equilibrium?",
                 ("Yes, it balanced", "It balanced only because reserves ran down and emergency loans were taken. Autonomous items were deeply in deficit."),
                 ("No, it was in deficit", "Right. Disequilibrium is about autonomous transactions.")),
                "Types: cyclical, structural, short-run, long-run, exchange-rate. Causes: economic, social (demonstration effect), political. Correction: import controls, export promotion, devaluation, exchange controls, capital inflows, IMF support.",
                [
                    ("Importing luxury goods to imitate lifestyles in rich countries is the…", "Demonstration effect", ["Leontief paradox", "Infant industry effect", "Price–specie flow"],
                     "It is a social cause of BoP deficits."),
                    ("A BoP deficit caused by a recession abroad that cuts demand for exports is…", "Cyclical disequilibrium", ["Structural disequilibrium", "Exchange-rate disequilibrium", "Long-run equilibrium"],
                     "It follows the trade cycle."),
                    ("Which measure corrects a deficit by raising the price of imports?", "Tariffs", ["Export subsidies", "Lower interest rates", "Revaluation of the currency"],
                     "Tariffs make imports dearer, cutting demand for them."),
                ],
                "What are the risks of using import controls to fix a deficit for many years?",
                ["Disequilibrium = persistent autonomous gap.", "Cyclical, structural, short-run, long-run, exchange-rate.", "Demonstration effect.", "Controls, promotion, devaluation, exchange controls, IMF."],
                "Find the cause, then pick the cure.",
            ),
        ),
        concept(
            "exchange-rate-regimes", "Exchange-rate regimes, depreciation and devaluation",
            why("The rupee floats but the RBI steps in when it swings. Hong Kong’s dollar is tied tightly to the US dollar. More than twenty European countries share the euro. Each choice trades stability against independence."),
            defn("An exchange-rate regime is the system by which a country determines the value of its currency, ranging from leaving it to the market to sharing a common currency with other countries.",
                 "An exchange-rate regime is the set of arrangements by which a country's monetary authority determines the external value of its currency; regimes range from floating (market-determined) through soft pegs (managed or crawling) and hard pegs (fixed rates and currency boards) to merged currencies (a currency union). Depreciation is a market-driven fall in the value of a floating currency, whereas devaluation is a deliberate official reduction in the value of a fixed or pegged currency."),
            table("From flexibility to stability", ["Regime", "How the rate is set", "Policy independence", "Reserves needed", "Example"], [
                ["Floating", "Supply and demand", "High", "Low", "US dollar"],
                ["Soft peg (managed float)", "Market, with central bank intervention", "Moderate", "Moderate", "Indian rupee"],
                ["Hard peg", "Fixed by the authority", "Low", "High", "Hong Kong dollar"],
                ["Merged currency", "One shared currency", "None", "Not separate", "The euro"],
            ]),
            table("Depreciation against devaluation", ["", "Depreciation", "Devaluation"], [
                ["Regime", "Floating", "Fixed or pegged"],
                ["Cause", "Market forces", "Government or central bank decision"],
                ["Intent", "Unplanned", "Deliberate policy"],
                ["Example", "The pound’s fall after the 2016 Brexit vote", "China’s yuan in August 2015; India in 1991"],
            ]),
            table("Trade-offs between regimes", ["", "Floating", "Soft peg", "Hard peg", "Merged currency"], [["Short-run swings", "High", "Moderate", "Rare", "None"], ["Long-run swings", "Frequent", "Frequent", "Rare", "None"], ["Policy independence", "Strong", "Moderate", "Very limited", "None"], ["Forex reserves needed", "Few", "Moderate", "High", "None of its own"]]),
            mix("Don’t use devaluation for a floating currency.", "A floating currency depreciates; only a pegged one is devalued. The opposite moves are appreciation and revaluation."),
            b("Where it breaks.", "No regime is costless. A country cannot have a fixed exchange rate, free capital movement and independent monetary policy all at once: the impossible trinity."),
            b("For exams.", "Floating: high independence, low reserves. Hard peg: low independence, high reserves. Depreciation is market-driven; devaluation is deliberate."),
            cue("Float for freedom, peg for stability; you cannot have everything."),
            deeper(
                b("India’s path.", "The rupee was pegged to sterling, then to a basket, devalued in 1966 and 1991, made market-determined in 1993, and convertible on the current account in 1994. The RBI intervenes to smooth sharp moves."),
                b("A decision.", "A small country with high inflation and weak institutions is choosing a regime. Would a hard peg help or hurt it?"),
            ),
            lesson=L(
                "How countries set the value of their money.",
                ("The rupee falls from ₹83 to ₹85 a dollar in the market. Is that a devaluation?",
                 ("Yes, its value fell", "A market fall in a floating currency is depreciation. Devaluation is a deliberate cut in a pegged rate."),
                 ("No, depreciation", "Right. The market moved it, not an official decision.")),
                "Regimes: floating, soft peg, hard peg, merged currency. More stability means less policy independence. Depreciation: market-driven (floating). Devaluation: deliberate (pegged). Impossible trinity.",
                [
                    ("A deliberate official reduction in a pegged currency’s value is…", "Devaluation", ["Depreciation", "Revaluation", "Appreciation"],
                     "It is a policy decision under a fixed or pegged regime."),
                    ("Which regime gives a country no independent monetary policy?", "Merged currency", ["Floating rate", "Soft peg", "Managed float"],
                     "Members of a currency union share one central bank’s policy."),
                    ("India’s exchange-rate regime is best described as a…", "Managed float", ["Hard peg", "Currency union", "Gold standard"],
                     "The market sets the rupee, with RBI intervention to curb volatility."),
                ],
                "Would India be better off with a fixed rupee? What would it gain and lose?",
                ["Floating, soft peg, hard peg, merged.", "Stability ↔ independence.", "Depreciation (market) vs devaluation (policy).", "Impossible trinity."],
                "Market falls depreciate; governments devalue.",
            ),
        ),
    ],
)

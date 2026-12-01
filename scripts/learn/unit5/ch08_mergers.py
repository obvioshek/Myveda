from h import *

va, vb, vab = 500, 200, 800
synergy = vab - (va + vb)
assert synergy == 100
price = 260
premium = price - vb
acq_gain = synergy - premium
assert premium == 60 and acq_gain == 40

CHAPTER = chapter(
    "mergers-and-acquisitions", "Mergers and Acquisitions",
    "How and why companies combine, the steps of a deal, how the target is valued, and why so many deals fail to deliver.",
    "markets",
    [
        concept(
            "kinds-of-merger", "Mergers, acquisitions and their kinds",
            why("Vodafone India and Idea Cellular were each losing money in a price war. In 2018 they combined into Vodafone Idea. Elsewhere, Facebook bought WhatsApp outright. Both are “M&amp;A”, but they are different deals."),
            defn("In a merger two or more firms combine into one; in an acquisition one firm buys control of another.",
                 "A merger is the combination of two or more companies into a single entity, either a new company (consolidation) or one of the existing companies (absorption), and is commonly classified as horizontal, vertical, conglomerate or reverse. An acquisition (takeover) is the purchase by one company of a controlling interest in another, which may continue as a separate legal entity."),
            table("Kinds of merger", ["Kind", "Who combines", "Aim", "Example"], [
                ["Horizontal", "Firms at the same stage in the same industry", "Market share, economies of scale", "Vodafone India and Idea Cellular (2018)"],
                ["Vertical", "Firms at different stages of one supply chain", "Control of inputs or outlets, lower cost", "A car maker buying a tyre maker"],
                ["Conglomerate", "Firms in unrelated businesses", "Diversification, spreading risk", "A group spanning steel, IT and hotels"],
                ["Reverse", "A private firm merges into a listed one", "Public listing without an IPO", "Used by some start-ups and shell listings"],
            ]),
            b("Well-known deals.", "Facebook–WhatsApp (2014, about $19 billion), Microsoft–LinkedIn (2016, $26.2 billion), Amazon–Whole Foods (2017, $13.7 billion) and Disney–21st Century Fox (2019, $71 billion) were acquisitions."),
            p("Mind the examples in some notes. PepsiCo’s purchase of Tropicana (1998) was an acquisition, not a merger, and PepsiCo sold most of Tropicana in 2021. Etihad’s 2013 deal with Jet Airways bought a 24% stake and needed FIPB, CCI and SEBI approval; it was never a merger. And a group such as Tata, spread across steel, IT and hotels, is a conglomerate, not an example of a conglomerate merger."),
            mix("Don’t call every acquisition a merger.", "After an acquisition the target often keeps its own name and listing; WhatsApp still runs as WhatsApp. In a merger the separate entities cease to exist."),
            b("Where it breaks.", "The labels blur: many “mergers of equals” are in practice takeovers, and a vertical deal can also reduce competition."),
            b("For exams.", "Horizontal = same line; vertical = supply chain; conglomerate = unrelated; reverse = private into public."),
            cue("Same line, chain, unrelated, or backdoor listing."),
            deeper(
                b("Regulation in India.", "Mergers need approval of the National Company Law Tribunal under the Companies Act, 2013. Large combinations need clearance from the Competition Commission of India, and listed targets are covered by SEBI’s takeover regulations."),
                b("A decision.", "A dairy co-operative wants to buy a packaging firm that supplies it. Which kind of merger is this, and what risk would the competition regulator look at?"),
            ),
            lesson=L(
                "Combining firms: the main kinds of deal.",
                ("A car maker buys the company that supplies its tyres. Is that a horizontal merger?",
                 ("Yes, both are in the car business", "They sit at different stages of one supply chain, so it is vertical."),
                 ("No, it is vertical", "Right. A buyer combining with its supplier is a vertical deal.")),
                "Merger: firms combine into one. Acquisition: one buys control of another. Kinds: horizontal (same line), vertical (supply chain), conglomerate (unrelated), reverse (private into listed).",
                [
                    ("Two competing telecom firms combining is a…", "Horizontal merger", ["Vertical merger", "Conglomerate merger", "Reverse merger"],
                     "They operate at the same stage of the same industry."),
                    ("A private firm merging into a listed company to gain a listing quickly is a…", "Reverse merger", ["Horizontal merger", "Vertical merger", "Demerger"],
                     "It lets the private firm become listed without an IPO."),
                    ("Which merger mainly aims at diversification across unrelated businesses?", "Conglomerate", ["Horizontal", "Vertical", "Reverse"],
                     "Conglomerate deals join firms with no business link."),
                ],
                "Pick a well-known Indian deal. Was it a merger or an acquisition, and which kind?",
                ["Merger: one combined entity. Acquisition: control bought.", "Horizontal, vertical, conglomerate, reverse.", "Approval: NCLT, CCI, SEBI."],
                "Same line, supply chain, unrelated, or backdoor.",
            ),
        ),
        concept(
            "motives-and-process", "Why firms combine, and the steps of a deal",
            why("A buyer pays ₹260 crore for a company the market values at ₹200 crore. That looks like overpaying, unless the two together will be worth more than they are apart."),
            defn("Synergy is the extra value created when two firms combine, so that together they are worth more than the two separately; it is the main reason firms merge.",
                 "Synergy is the amount by which the value of a combined firm exceeds the sum of the values of the firms as separate entities: Synergy = V(AB) − [V(A) + V(B)]. It may arise from cost savings (cost synergy) or higher revenues (revenue synergy); other motives for combination include market expansion, diversification, tax benefits and access to technology and talent."),
            eq("Synergy = Value of combined firm − (Value of A + Value of B)"),
            b("Worked example.", f"Firm A is worth ₹{va} crore and Firm B ₹{vb} crore. Together they would be worth ₹{vab} crore, a synergy of ₹{synergy} crore. If A pays ₹{price} crore for B, B’s shareholders get a premium of ₹{premium} crore and A’s shareholders keep the remaining ₹{acq_gain} crore."),
            flow(["Strategy|and targets", "Due|diligence", "Valuation and|negotiation", "Agreement and|financing", "Post-merger|integration"],
                 "The five steps of an M&A deal", "The five steps of a deal. Integration is the hardest and where most deals fail."),
            ul([
                "<b>Strategy and target identification:</b> set the goal and shortlist targets.",
                "<b>Due diligence:</b> check finances, legal cases, hidden debts and operations.",
                "<b>Valuation and negotiation:</b> estimate value and agree price and terms.",
                "<b>Agreement and financing:</b> sign contracts and pay with cash, shares or loans.",
                "<b>Post-merger integration:</b> combine people, systems and culture.",
            ]),
            p("Technology and talent can be the whole point. Google bought DeepMind in 2014 for its artificial-intelligence researchers, not for its revenue. A profitable buyer may also set a loss-making target’s accumulated losses against its own profits, within the limits of tax law."),
            mix("Don’t treat the whole synergy as the buyer’s gain.", "The buyer gains only synergy minus the premium it pays. Pay a premium larger than the synergy and the buyer’s shareholders lose."),
            b("Where it breaks.", "Synergies are forecast before the deal and are often overestimated; costs of integration are underestimated."),
            b("For exams.", "Know the motives (synergy, expansion, diversification, tax, technology and talent) and the order of the process."),
            cue("Synergy minus premium is what the buyer keeps."),
            deeper(
                b("Why buyers overpay.", "Bidding contests, managers’ wish to run a bigger firm, and over-confidence about synergies push prices up. Studies of large deals find that targets’ shareholders usually gain, while acquirers’ shareholders on average gain little or lose."),
                b("A decision.", "Your team expects ₹100 crore of synergy, two-thirds from cost cuts and one-third from cross-selling. Which part would you trust more when deciding the top price you will pay?"),
            ),
            lesson=L(
                "Synergy, and the five steps of a deal.",
                ("A buyer pays ₹60 crore above a target’s market value. Can the deal still be good for the buyer?",
                 ("No, it overpaid", "Not necessarily. If synergy exceeds the ₹60 crore premium, the buyer still gains."),
                 ("Yes, if synergy is larger", "Right. With ₹100 crore of synergy, the buyer keeps ₹40 crore.")),
                "Synergy = V(AB) − V(A) − V(B). Buyer’s gain = synergy − premium. Process: strategy → due diligence → valuation and negotiation → agreement and financing → integration.",
                [
                    ("Combined value exceeding the sum of the separate firms’ values is called…", "Synergy", ["Goodwill", "Arbitrage", "Leverage"],
                     "Synergy is the extra value from combining."),
                    ("A worth ₹300 crore, B worth ₹100 crore, combined ₹450 crore; A pays ₹130 crore for B. A’s gain is…", "₹20 crore", ["₹50 crore", "₹30 crore", "₹150 crore"],
                     "Synergy ₹50 crore − premium ₹30 crore = ₹20 crore."),
                    ("A detailed check of the target’s finances, legal obligations and risks is…", "Due diligence", ["Integration", "Valuation", "Negotiation"],
                     "Due diligence uncovers hidden debts, pending cases and other risks before signing."),
                ],
                "Why do you think post-merger integration, not the deal itself, is where most value is won or lost?",
                ["Synergy: cost or revenue.", "Buyer’s gain = synergy − premium.", "Steps: strategy, due diligence, valuation, agreement, integration.", "Other motives: expansion, diversification, tax, technology."],
                "Find, check, price, sign, integrate.",
            ),
        ),
        concept(
            "valuation-and-risks-in-m-and-a", "Valuing a target, and why deals fail",
            why("Daimler-Benz and Chrysler merged in 1998 as a “merger of equals”. Within a decade the deal was undone, with much of the value lost. The numbers had looked right; something else went wrong."),
            defn("A target firm is valued by its expected future cash flows, by the prices of similar firms, or by its net assets; deals commonly fail through overpayment, cultural misfit and poor integration.",
                 "Target valuation is the estimation of a target company’s value in a merger or acquisition, commonly by discounted cash flow analysis (present value of expected free cash flows), comparable company analysis (multiples such as P/E or EV/EBITDA of similar listed firms) or asset-based valuation (total assets − total liabilities)."),
            table("Valuation methods in M&A", ["Method", "Basis", "Best for"], [
                ["Discounted cash flow", "PV of expected future cash flows", "Firms with forecastable cash flows"],
                ["Comparable company analysis", "Multiples of similar listed firms", "Quick checks, active sectors"],
                ["Asset-based", "Total assets − total liabilities", "Asset-heavy firms or break-ups"],
            ]),
            table("Risks and challenges", ["Risk", "What goes wrong"], [
                ["Cultural misfit", "Different values and ways of working clash"],
                ["Overvaluation", "The buyer pays more than the target is worth"],
                ["Regulatory issues", "Competition, FDI or sector approvals delay or block the deal"],
                ["Employee resistance", "Uncertainty leads key people to leave"],
                ["Integration risk", "Systems, processes and people do not combine smoothly"],
            ]),
            p("AOL and Time Warner (2000) is the textbook case of overvaluation. Two years after the deal, the combined company wrote off about $99 billion of goodwill. Daimler–Chrysler shows the other main risk, a clash of cultures."),
            mix("Don’t take the deal price as proof of value.", "The price is what was paid in a negotiation, often under competition. The value is what the combined business will actually earn."),
            b("Where it breaks.", "DCF depends on forecasts made by people who want the deal to happen. Multiples can import a market bubble. Asset values ignore the brands and people that are often the reason for buying."),
            b("For exams.", "Three methods: DCF, CCA, asset-based. Risks: culture, overvaluation, regulation, employees, integration. Daimler–Chrysler is the stock example of cultural clash."),
            cue("Value the cash, check the peers, count the assets; then plan the people."),
            deeper(
                b("An Indian lesson.", "Tata Steel’s acquisition of Corus (2007) made it a global player but loaded it with debt just before the 2008 crisis and a long slump in European steel. Timing and leverage matter as much as strategy."),
                b("A decision.", "DCF values a target at ₹900 crore; peers suggest ₹1,200 crore. The seller asks ₹1,100 crore. What would you investigate before deciding?"),
            ),
            lesson=L(
                "Putting a value on a target, and the risks after signing.",
                ("Two firms with sound finances merge. Can the deal still fail?",
                 ("No, the numbers were right", "Many deals with sound numbers fail on culture and integration."),
                 ("Yes, through culture and integration", "Right. Daimler–Chrysler is the classic case.")),
                "Valuation: DCF (PV of cash flows), CCA (peer multiples), asset-based (assets − liabilities). Risks: cultural misfit, overvaluation, regulation, employee resistance, integration.",
                [
                    ("Valuing a target using EV/EBITDA multiples of similar firms is…", "Comparable company analysis", ["Discounted cash flow", "Asset-based valuation", "Net present value"],
                     "CCA applies peers’ market multiples to the target."),
                    ("The Daimler–Chrysler merger is often cited as an example of failure due to…", "Cultural clash", ["Regulatory rejection", "A tax dispute", "Lack of financing"],
                     "Differences in management style and culture undermined integration."),
                    ("Assets ₹500 crore, liabilities ₹320 crore. Asset-based value is…", "₹180 crore", ["₹820 crore", "₹500 crore", "₹320 crore"],
                     "Net assets = 500 − 320 = ₹180 crore."),
                ],
                "If you led the integration after a merger, what would you do in the first 100 days to keep key people?",
                ["DCF, comparable companies, asset-based.", "Risks: culture, overvaluation, regulation, employees, integration.", "Price paid is not value created."],
                "Pay for value, then manage the people.",
            ),
        ),
    ],
)

from h import *

def call_profit(S, K=100, prem=5): return max(0, S - K) - prem
def put_profit(S, K=100, prem=4): return max(0, K - S) - prem

assert call_profit(120) == 15 and call_profit(90) == -5 and call_profit(105) == 0
assert put_profit(80) == 16 and put_profit(110) == -4 and put_profit(96) == 0

# futures: 100 barrels bought at $80, price rises to $85
assert (85 - 80) * 100 == 500

def pts(f, xs, x0, y0, sx, sy):
    return " ".join(f"{x0 + (x - xs[0]) * sx:.0f},{y0 - f(x) * sy:.0f}" for x in xs)

xs = [70, 80, 90, 100, 110, 120, 130]
payoff = fig(
    560, 190, "Profit of a call buyer and a put buyer at expiry. The call loses at most its ₹5 premium and gains as the price rises above ₹100; the put loses at most ₹4 and gains as the price falls below ₹100.",
    line(40, 130, 530, 130, MUTE, 1.5)
    + txt(535, 134, "S", 12, 600, anchor="start")
    + f'<polyline points="{pts(call_profit, xs, 50, 130, 7.5, 3.5)}" fill="none" stroke="{RED}" stroke-width="3"/>'
    + f'<polyline points="{pts(put_profit, xs, 50, 130, 7.5, 3.5)}" fill="none" stroke="{INK}" stroke-width="3" stroke-dasharray="7 4"/>'
    + line(275, 125, 275, 135, INK, 1.5) + txt(275, 172, "K = ₹100", 11)
    + txt(440, 46, "Call buyer", 12, 700, RED, "end") + txt(80, 100, "Put buyer", 12, 700, INK, "start")
    + txt(36, 134, "0", 11, anchor="end"),
    "Profit at expiry for a call (strike ₹100, premium ₹5) and a put (strike ₹100, premium ₹4).", maxw=560)

CHAPTER = chapter(
    "derivatives", "Derivatives",
    "Contracts whose value comes from something else: forwards, futures, options and swaps, what each is used for, and how options are priced.",
    "markets",
    [
        concept(
            "forwards-and-futures", "Derivatives, forwards and futures",
            why("A wheat farmer in Punjab fears the price will fall before harvest. A flour mill fears it will rise. Both would sleep better if they could agree today on the price for wheat delivered in three months."),
            defn("A derivative is a contract whose value depends on the price of something else, such as a share, commodity, currency or interest rate; forwards and futures are agreements to buy or sell such an asset later at a price fixed now.",
                 "A derivative is a financial contract whose value is derived from the value of an underlying asset, rate or index. A forward contract is a customised, over-the-counter agreement to buy or sell an asset on a specified future date at a price fixed today; a futures contract is a standardised, exchange-traded forward contract, backed by margin and settled daily by marking to market through a clearing house."),
            table("Uses of derivatives", ["Use", "What the user does", "Example"], [
                ["Hedging", "Reduces exposure to price or rate changes", "The farmer locks in ₹25 a kg for wheat"],
                ["Speculation", "Takes a position on an expected price move", "A trader buys crude futures expecting a rise"],
                ["Arbitrage", "Profits from a price gap between markets, with little risk", "Buys a share on one exchange and sells it dearer on another"],
            ]),
            b("Forward example.", "The farmer agrees to sell wheat at ₹25 a kg in three months. If the market price falls to ₹21, she still gets ₹25. If it rises to ₹29, she must still sell at ₹25: the hedge removes the downside and the upside."),
            b("Futures example.", "A trader buys 100 barrels of crude oil futures at $80. The price rises to $85, so she gains $5 × 100 = $500, before costs. The gain is credited to her margin account day by day as prices move."),
            table("Forward against futures", ["Feature", "Forward", "Futures"], [
                ["Terms", "Customised", "Standardised (quantity, quality, date)"],
                ["Where traded", "Over the counter", "On a regulated exchange"],
                ["Margin", "Usually none", "Initial and maintenance margin"],
                ["Settlement", "At maturity", "Daily mark-to-market"],
                ["Counterparty risk", "Higher", "Low: the clearing house guarantees"],
            ]),
            mix("Don’t think a hedge is meant to make a profit.", "A hedge fixes an outcome. The farmer who sold forward at ₹25 “loses” if prices rise, but she wanted certainty, not a bet."),
            b("Where it breaks.", "Forwards can fail if the other side defaults. Futures need cash for margin calls, which can strain a hedger even when the hedge is working."),
            b("For exams.", "The four main derivatives are forwards, futures, options and swaps. Futures are standardised, exchange-traded, margined and marked to market daily."),
            cue("Forward: flexible and private. Futures: fixed and on an exchange."),
            deeper(
                b("Indian markets.", "NSE and BSE trade index and stock futures and options; MCX and NCDEX trade commodity futures. SEBI regulates them all."),
                b("A decision.", "An exporter expects $1 lakh in three months. Would a forward with her bank or a currency future on NSE suit her better? Think about the exact amount and date."),
            ),
            lesson=L(
                "Contracts that fix a future price today.",
                ("A farmer agrees today to sell wheat at ₹25 a kg in three months. If the price then is ₹29, does she gain?",
                 ("Yes, prices rose", "She must still sell at ₹25. A hedge gives up the upside in exchange for removing the downside."),
                 ("No, she still gets ₹25", "Right. The forward fixed her price either way.")),
                "A derivative’s value depends on an underlying asset. Forwards are customised and OTC; futures are standardised, exchange-traded, margined and marked to market daily. Uses: hedging, speculation, arbitrage.",
                [
                    ("Which feature belongs to futures but not forwards?", "Daily mark-to-market settlement", ["Customised terms", "Traded over the counter", "No margin"],
                     "Futures gains and losses are settled every day through the exchange’s clearing house."),
                    ("Profiting from a price difference for the same asset in two markets is…", "Arbitrage", ["Hedging", "Speculation", "Diversification"],
                     "Arbitrage buys cheap in one market and sells dear in another at the same time."),
                    ("A trader buys 200 barrels of oil futures at $70; the price rises to $73. Her gain before costs is…", "$600", ["$300", "$14,600", "$3"],
                     "$3 × 200 = $600."),
                ],
                "Who else in India faces a price risk that a forward or futures contract could reduce?",
                ["Derivative: value from an underlying asset.", "Uses: hedging, speculation, arbitrage.", "Forward: customised, OTC, settled at maturity.", "Futures: standardised, exchange, margin, daily MTM."],
                "F for Forward is Flexible; F for Futures is Fixed.",
            ),
        ),
        concept(
            "options-and-payoffs", "Options and their payoffs",
            why("An investor thinks a share now at ₹100 could jump, but cannot afford a big loss if it falls. She wants the right to buy at ₹100 later without being forced to."),
            defn("An option is a contract that gives its buyer the right, but not the duty, to buy or sell an asset at a fixed price within a set time; the seller must honour it if the buyer chooses to use it.",
                 "An option is a derivative contract that gives its holder the right, but not the obligation, to buy (a call) or sell (a put) an underlying asset at a specified strike price (K) on or before a specified expiry date, in return for a premium paid to the writer, who must perform if the option is exercised. A European option can be exercised only at expiry; an American option can be exercised at any time up to expiry."),
            table("Option terms", ["Term", "Meaning"], [
                ["Strike price (K)", "Price agreed in the contract"],
                ["Spot price (S)", "Current market price of the underlying"],
                ["Premium", "Price the buyer pays for the option"],
                ["Intrinsic value", "Value if exercised now: call max(0, S − K); put max(0, K − S)"],
                ["Time value", "Premium − intrinsic value; falls as expiry nears"],
            ]),
            eq("Call buyer’s profit = max(0, S − K) − premium &nbsp;|&nbsp; Put buyer’s profit = max(0, K − S) − premium"),
            b("Worked example.", f"A call with K = ₹100 costs ₹5. At expiry, if S = ₹120 the profit is 20 − 5 = ₹{call_profit(120)}; if S = ₹90 the call lapses and the loss is the ₹5 premium. Break-even is ₹105. A put with K = ₹100 costs ₹4; at S = ₹80 its profit is 20 − 4 = ₹{put_profit(80)}; break-even is ₹96."),
            payoff,
            table("Buyer’s risk and reward", ["Option", "Right", "Maximum loss", "Maximum gain"], [
                ["Call", "To buy", "Premium", "Unlimited"],
                ["Put", "To sell", "Premium", "Limited: K − premium (if the price falls to zero)"],
            ]),
            mix("Don’t confuse the buyer’s risk with the seller’s.", "The option buyer can lose only the premium. The seller (writer) keeps the premium but carries the obligation; a call writer’s loss can be unlimited."),
            b("Where it breaks.", "Most options bought by small traders expire worthless; time value wears away daily. Options are cheap protection only if priced fairly."),
            b("For exams.", "Call = right to buy; put = right to sell. European exercised only at expiry; American any time up to expiry. A put buyer’s gain is limited because a price cannot fall below zero."),
            cue("Call to buy, put to sell; buyer risks only the premium."),
            deeper(
                b("Protective put.", "An investor who owns a share at ₹100 and buys a ₹95 put has insured her holding: her worst loss is ₹5 plus the premium, whatever happens."),
                b("A decision.", "You expect a share to move sharply but don’t know which way. What combination of calls and puts would profit, and what would it cost you if the share stays still?"),
            ),
            lesson=L(
                "The right to buy or sell, and what it costs.",
                ("You buy a call (strike ₹100, premium ₹5). The share ends at ₹90. What is your loss?",
                 ("₹10, the fall in price", "You simply don’t exercise. Your loss is limited to the ₹5 premium."),
                 ("₹5, the premium", "Right. An option buyer’s maximum loss is the premium.")),
                "Call: right to buy; put: right to sell, at strike K, for a premium. Call profit = max(0, S − K) − premium; put profit = max(0, K − S) − premium. European: at expiry only; American: any time.",
                [
                    ("An option that can be exercised at any time up to expiry is…", "An American option", ["A European option", "A forward", "A swap"],
                     "European options can be exercised only on the expiry date."),
                    ("Call strike ₹200, premium ₹8, share at expiry ₹230. The buyer’s profit is…", "₹22", ["₹30", "₹38", "−₹8"],
                     "(230 − 200) − 8 = ₹22."),
                    ("The potential gain of a put buyer is…", "Limited to the strike price minus the premium", ["Unlimited", "Equal to the premium", "Always zero"],
                     "The price cannot fall below zero, so the most a put can be worth is K."),
                ],
                "Why might a company that owns a lot of a commodity buy put options on it rather than sell futures?",
                ["Call = right to buy; put = right to sell.", "Buyer’s maximum loss = premium.", "Call gain unlimited; put gain capped at K − premium.", "European: at expiry; American: any time."],
                "C is for Call and buy; P is for Put and sell.",
            ),
        ),
        concept(
            "swaps-and-option-pricing", "Swaps and the Black–Scholes model",
            why("A company has a loan at a floating rate and fears rates will rise. Another has a fixed-rate loan and expects rates to fall. Each could trade its interest payments with the other. And anyone trading options needs a fair price for them."),
            defn("A swap is an agreement between two parties to exchange streams of payments over a period; the Black–Scholes model is a formula that estimates the fair price of an option.",
                 "A swap is a derivative contract in which two parties exchange streams of cash flows over a period: an interest-rate swap exchanges fixed-rate for floating-rate payments on a notional principal that is not itself exchanged, and a currency swap exchanges principal and interest in one currency for those in another. The Black–Scholes model (1973) gives the theoretical price of a European option on a non-dividend-paying share from the spot price (S₀), strike price (K), risk-free rate (r), time to expiry (t) and volatility (σ), assuming constant volatility and interest rate, lognormally distributed prices and frictionless markets."),
            b("Swap example.", "Firm A pays a floating rate on ₹100 crore and swaps with a bank to pay a fixed 7.5% instead, receiving floating in return. Its floating receipts cancel its floating loan payments, so it now effectively pays a fixed rate. Only the net difference changes hands."),
            table("What drives an option’s price", ["Input", "Effect on a call’s value when it rises"], [
                ["Spot price (S₀)", "Up"],
                ["Strike price (K)", "Down"],
                ["Time to expiry (t)", "Up (for European options on non-dividend shares)"],
                ["Volatility (σ)", "Up"],
                ["Risk-free rate (r)", "Up"],
            ]),
            table("Forward, futures and options compared", ["Feature", "Forward", "Futures", "Option"], [
                ["Nature", "Obligation, customised", "Obligation, standardised", "Right, not obligation, for the buyer"],
                ["Trading", "OTC", "Exchange", "Exchange or OTC"],
                ["Upfront cost", "None", "Margin", "Premium paid by buyer"],
                ["Buyer’s downside", "Potentially large", "Potentially large", "Limited to premium"],
            ]),
            mix("Don’t say the notional principal changes hands in an interest-rate swap.", "Only the interest differences are exchanged. In a currency swap, by contrast, the principal amounts usually are exchanged at the start and end."),
            b("Where it breaks.", "Black–Scholes assumes constant volatility and interest rates, no transaction costs and lognormal prices. Real volatility changes, so traders adjust the model’s inputs to match market prices."),
            b("For exams.", "Match the derivatives: call = right to buy at a fixed price by a date; put = right to sell; futures = standardised exchange-traded agreement; forward = agreement to buy or sell at a future date at a set price."),
            cue("Swap the payments; price the option with five inputs."),
            deeper(
                b("Why volatility raises option value.", "An option’s downside is capped at the premium while the upside grows with bigger moves. More volatility widens the range of outcomes, adding to the gains without adding to the loss."),
                b("A decision.", "Your firm borrowed in dollars but earns in rupees. Would an interest-rate swap or a currency swap address your main risk?"),
            ),
            lesson=L(
                "Exchanging payment streams, and pricing options.",
                ("Two firms swap interest payments on ₹100 crore. Does ₹100 crore change hands?",
                 ("Yes, the principal", "In an interest-rate swap the principal is only notional; just the interest difference is paid."),
                 ("No, only interest", "Right. Only the net interest difference is exchanged.")),
                "Swaps exchange payment streams: fixed for floating (interest-rate) or one currency for another (currency). Black–Scholes prices European options from S₀, K, r, t and σ.",
                [
                    ("Exchanging fixed-rate interest payments for floating-rate payments is…", "An interest-rate swap", ["A currency swap", "A call option", "A futures contract"],
                     "An interest-rate swap trades fixed for floating payments on a notional sum."),
                    ("Which is NOT an input to the Black–Scholes model?", "The company’s dividend payout ratio", ["Volatility", "Strike price", "Time to expiry"],
                     "The inputs are S₀, K, r, t and σ."),
                    ("If volatility rises, the value of a call option…", "Rises", ["Falls", "Is unchanged", "Becomes zero"],
                     "Bigger swings raise the chance of a large gain while the loss stays capped at the premium."),
                ],
                "Why do you think the Black–Scholes model is still used daily even though traders know its assumptions are not true?",
                ["Interest-rate swap: fixed ↔ floating on a notional sum.", "Currency swap: payments in two currencies.", "Black–Scholes: S₀, K, r, t, σ; for European options.", "Higher volatility, higher option value."],
                "Swap streams; price with S, K, r, t and sigma.",
            ),
        ),
    ],
)

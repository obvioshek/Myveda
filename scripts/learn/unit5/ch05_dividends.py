from h import *

# Walter: E = 10, r = 15%, k = 10%
def walter(D, E=10, r=0.15, k=0.10):
    return (D + r / k * (E - D)) / k

close(walter(4), 130)
close(walter(10), 100)
close(walter(0), 150)
# r < k: r = 8%
close(walter(10, r=0.08), 100)
close(walter(0, r=0.08), 80)

# Gordon: E = 10, b = 0.6, r = 15%, k = 12%
g = 0.6 * 0.15
close(g, 0.09)
gordon = 10 * (1 - 0.6) / (0.12 - g)
close(gordon, 133.33, 0.01)

CHAPTER = chapter(
    "dividend-decisions", "Dividend Decisions",
    "How much of its profit a firm should pay out and how much it should keep, the forms dividends take, and the theories that say whether the choice changes the firm’s value.",
    "investment",
    [
        concept(
            "dividend-decision-and-types", "The dividend decision and kinds of dividend",
            why("A company earns ₹100 crore this year. Shareholders want cash, but the firm has new projects to fund. Every rupee paid out is a rupee not reinvested, and the board must choose the split."),
            defn("The dividend decision is the choice of how much of a firm’s profit to pay out to shareholders and how much to keep for reinvestment in the business.",
                 "The dividend decision is the financial decision on the proportion of a firm’s earnings to be distributed to shareholders (payout ratio = dividend per share ÷ earnings per share) and the proportion to be retained for reinvestment (retention ratio = 1 − payout ratio). Dividends may take the form of cash, stock (bonus shares), property, special, interim or liquidating dividends."),
            table("Kinds of dividend", ["Kind", "What it is"], [
                ["Cash dividend", "Paid in cash from distributable profits"],
                ["Stock dividend (bonus shares)", "Extra shares issued instead of cash; no money leaves the firm"],
                ["Property dividend", "Paid in assets other than cash"],
                ["Special dividend", "A one-time payment on top of regular dividends, often after an unusual gain"],
                ["Interim dividend", "Declared and paid during the year, before the final dividend"],
                ["Liquidating dividend", "A return of capital, usually when a firm winds up or reduces capital"],
            ]),
            p("Dividend policy matters for five reasons: it affects shareholder wealth, it must suit investors who want income or growth, it uses cash the firm may need, it sends a signal about management’s confidence, and retained profit is the cheapest source of equity."),
            mix("Don’t treat bonus shares as income.", "A bonus issue gives more shares but the same total value: each share is worth less. It changes the number of shares, not the firm’s assets."),
            b("Where it breaks.", "There is no single best payout. A young firm with good projects may pay nothing; a mature firm with few projects may pay most of its profit."),
            b("For exams.", "Payout ratio = DPS ÷ EPS; retention ratio = 1 − payout. Learn the kinds of dividend, especially interim and liquidating."),
            cue("Pay it out or plough it back."),
            deeper(
                b("Stable dividends.", "Most listed firms smooth dividends: they raise them only when they expect higher earnings to last, and cut them reluctantly. Lintner’s survey of US managers in the 1950s first documented this."),
                b("A decision.", "Profits dropped 30% this year but are expected to recover. Should the firm cut its dividend, keep it, or pay part from reserves? Think about the signal each sends."),
            ),
            lesson=L(
                "Paying profit out, keeping it, and the forms a dividend takes.",
                ("A firm issues one bonus share for every share held. Are shareholders richer?",
                 ("Yes, they have twice the shares", "Each share is now worth about half as much; the firm’s assets did not change."),
                 ("No, the value is the same", "Right. A bonus issue splits the same value over more shares.")),
                "The dividend decision splits earnings between payout and retention. Dividends can be cash, stock (bonus), property, special, interim or liquidating.",
                [
                    ("A dividend declared and paid between two annual general meetings is…", "An interim dividend", ["A liquidating dividend", "A property dividend", "A stock dividend"],
                     "An interim dividend is paid during the year, before the final dividend."),
                    ("EPS ₹20, DPS ₹8. The retention ratio is…", "60%", ["40%", "8%", "250%"],
                     "Payout = 8 ÷ 20 = 40%; retention = 1 − 0.40 = 60%."),
                    ("A dividend that returns part of the shareholders’ capital is a…", "Liquidating dividend", ["Special dividend", "Cash dividend from profits", "Bonus issue"],
                     "It is paid out of capital, usually on winding up or a capital reduction."),
                ],
                "If you held shares in a young, fast-growing company, would you want it to pay dividends? Why or why not?",
                ["Payout = DPS ÷ EPS; retention = 1 − payout.", "Kinds: cash, stock, property, special, interim, liquidating.", "Policy affects wealth, liquidity, signals and financing."],
                "Paid out today or ploughed back for tomorrow.",
            ),
        ),
        concept(
            "dividend-irrelevance", "Modigliani–Miller irrelevance theory",
            why("A shareholder holds a ₹100 share. The firm pays a ₹10 dividend and the share falls to ₹90. Is she any better off than if no dividend had been paid?"),
            defn("In a perfect market, the way a firm splits its profit between dividends and retention does not change its value; only its investment decisions do.",
                 "Modigliani and Miller (1961) showed that, under perfect capital markets, rational investors, no taxes, no transaction or flotation costs, a fixed investment policy and certainty, the value of a firm is determined by its earning power and investment policy, not by its dividend policy."),
            b("The arbitrage argument.", "If the firm pays a dividend and still needs money for its fixed investments, it must issue new shares. The value given out as dividend is exactly offset by the dilution from the new shares, so old shareholders’ wealth is unchanged."),
            b("Homemade dividends.", "An investor who wants cash from a firm that pays none can sell a few shares. One who gets an unwanted dividend can buy more shares. With no costs or taxes, each can build the payout they like, so the firm’s choice does not matter."),
            table("Wealth with and without a dividend", ["", "No dividend", "₹10 dividend"], [
                ["Cash received", "₹0", "₹10"],
                ["Share price after", "₹100", "₹90"],
                ["Total wealth", "₹100", "₹100"],
            ]),
            p("Some notes list “Proposition II: the cost of equity rises with leverage” under MM’s dividend theory. That proposition belongs to their 1958 paper on capital structure. The dividend irrelevance paper is the 1961 one, and it says nothing about leverage."),
            mix("Don’t take “irrelevant” to mean dividends never matter.", "MM say dividends do not matter <i>under their assumptions</i>. Real markets have taxes, issue costs and information gaps, and these give dividends a role."),
            b("Where it breaks.", "Dividends and capital gains are taxed differently; issuing shares has costs; selling shares to make a homemade dividend has brokerage; and dividends carry information about management’s outlook."),
            b("For exams.", "Proposed by Modigliani and Miller (1961). Assumptions: perfect markets, no taxes, no transaction costs, rational investors, fixed investment policy. Conclusion: dividend policy is irrelevant; value depends on investment decisions."),
            cue("Same pie, sliced differently."),
            deeper(
                b("The information content of dividends.", "When firms raise dividends, prices usually rise. MM argue the dividend is only a signal of better future earnings, not a cause of value. Signalling theories build on this."),
                b("A decision.", "A firm with excellent projects is pressed by shareholders to start paying dividends. Under MM, what should it do? What changes once you add a 20% issue cost on new shares?"),
            ),
            lesson=L(
                "Why, in a perfect market, the payout does not matter.",
                ("A ₹100 share pays a ₹10 dividend and falls to ₹90. Is the shareholder richer?",
                 ("Yes, she got ₹10", "Her share lost ₹10 of value, so her total wealth is still ₹100."),
                 ("No, her wealth is the same", "Right. That is the heart of MM’s irrelevance theory.")),
                "MM (1961): with perfect markets, no taxes or costs and a fixed investment policy, dividend policy does not affect firm value. Investors can make homemade dividends.",
                [
                    ("According to MM, the value of a firm depends on…", "Its investment decisions and earning power", ["Its dividend payout ratio", "Its bonus issues", "The number of shareholders"],
                     "Value comes from what the firm invests in, not how it splits the profit."),
                    ("Which is NOT an assumption of the MM dividend theory?", "Investors prefer dividends to capital gains", ["No taxes", "Perfect capital markets", "Fixed investment policy"],
                     "MM assume investors are indifferent between dividends and capital gains."),
                    ("An investor wants ₹5,000 cash from a firm that pays no dividend. Under MM she can…", "Sell shares worth ₹5,000", ["Demand a special dividend", "Wait for a bonus issue", "Do nothing; she cannot get cash"],
                     "Selling shares creates a homemade dividend, at no cost in a perfect market."),
                ],
                "Which of MM’s assumptions is least true in India today, and how would relaxing it change the conclusion?",
                ["MM (1961): dividends irrelevant in perfect markets.", "Assumes no taxes, no costs, fixed investment, rational investors.", "Homemade dividends replace the firm’s payout.", "Value depends on investment policy."],
                "Same pie, different slices.",
            ),
        ),
        concept(
            "dividend-relevance-theories", "Walter, Gordon and the bird in the hand",
            why("Two firms each earn ₹10 a share. One can reinvest at 15%; the other only at 8%. Shareholders could earn 10% elsewhere. Should both firms follow the same dividend policy?"),
            defn("Relevance theories hold that dividend policy does change a firm’s value, because it decides how much is reinvested and at what return, and because investors value certain cash more than uncertain future gains.",
                 "Dividend relevance theories hold that dividend policy affects the value of a firm. Walter’s model, P = [D + (r ÷ k)(E − D)] ÷ k, and Gordon’s model, P = E(1 − b) ÷ (k − br), value a share from earnings per share E, dividend per share D, retention ratio b, the firm’s return on investment r and cost of equity k, so that retention raises value when r &gt; k and lowers it when r &lt; k; the bird-in-the-hand argument (Gordon, Lintner) adds that risk-averse investors value certain current dividends above uncertain future capital gains."),
            eq("Walter: P = [D + (r ÷ k)(E − D)] ÷ k"),
            p("<b>Walter at work.</b> E = ₹10, k = 10%."),
            table("Walter’s model: price at different payouts", ["Firm type", "r", "Pay all (D = ₹10)", "Pay ₹4", "Pay nothing"], [
                ["Growth firm (r &gt; k)", "15%", f"₹{walter(10):.0f}", f"₹{walter(4):.0f}", f"₹{walter(0):.0f}"],
                ["Normal firm (r = k)", "10%", f"₹{walter(10, r=0.10):.0f}", f"₹{walter(4, r=0.10):.0f}", f"₹{walter(0, r=0.10):.0f}"],
                ["Declining firm (r &lt; k)", "8%", f"₹{walter(10, r=0.08):.0f}", f"₹{walter(4, r=0.08):.0f}", f"₹{walter(0, r=0.08):.0f}"],
            ]),
            p("A growth firm should retain everything, a declining firm should pay everything out, and for a normal firm payout makes no difference."),
            p(f"<b>Gordon at work.</b> E = ₹10, retention b = 60%, r = 15%, k = 12%. Growth g = br = 9%, dividend = ₹4, so P = 4 ÷ (0.12 − 0.09) = ₹{gordon:.2f}."),
            mix("Don’t mix up Walter’s and Gordon’s formulas.", "Walter puts r ÷ k on the retained earnings inside the bracket and divides by k. Gordon divides the dividend by (k − br). In exam options, look for (r ÷ k)(E − D) for Walter."),
            b("Where it breaks.", "Walter assumes r and k stay constant and that all financing is from retained earnings. Gordon assumes constant growth for ever and needs k &gt; br. MM reply that the bird in the hand is a fallacy: risk depends on the firm’s investments, not on its payout."),
            b("For exams.", "Walter: r &gt; k retain; r &lt; k pay out; r = k irrelevant. Bird in the hand: Myron Gordon (and Lintner); investors are risk-averse and prefer certain dividends."),
            cue("If the firm earns more than you would, let it keep the money."),
            deeper(
                b("Clientele effect.", "Investors who need income (retirees) buy high-payout shares; those in high tax brackets prefer low payouts. A firm attracts a clientele that suits its policy, and changing policy can upset it."),
                b("A decision.", "A firm’s return on new projects is falling from 18% to 9% while its cost of equity stays 12%. What does Walter’s model say it should do with its payout?"),
            ),
            lesson=L(
                "When the payout does change value.",
                ("A firm can reinvest at 15%; its shareholders could earn 10% elsewhere. Should it pay out all its profit?",
                 ("Yes, pay it all", "Under Walter, that gives ₹100 a share, against ₹150 if it retains everything."),
                 ("No, keep it", "Right. When r > k, retaining profit raises the share price.")),
                "Walter: P = [D + (r ÷ k)(E − D)] ÷ k. r > k: retain; r < k: pay out; r = k: irrelevant. Gordon: P = E(1 − b) ÷ (k − br). Bird in the hand: certain dividends are valued more.",
                [
                    ("Walter’s formula for the market price per share is…", "P = [D + (r ÷ k)(E − D)] ÷ k", ["P = D₁ ÷ (k − g)", "P = E × P/E", "P = (D + E) ÷ k"],
                     "The (r ÷ k)(E − D) term values retained earnings at the firm’s return."),
                    ("Under Walter, a firm whose return on investment is below its cost of capital should…", "Pay out all its earnings", ["Retain all its earnings", "Issue bonus shares", "Ignore dividends"],
                     "Retained money would earn less than shareholders can earn elsewhere."),
                    ("E = ₹10, D = ₹4, r = 15%, k = 10%. Walter’s price is…", "₹130", ["₹100", "₹150", "₹40"],
                     "(4 + 1.5 × 6) ÷ 0.10 = 13 ÷ 0.10 = ₹130."),
                ],
                "Do you find the bird-in-the-hand argument convincing? What would MM say to an investor who believes it?",
                ["Walter: r > k retain; r < k pay out; r = k no effect.", "Gordon: P = E(1 − b) ÷ (k − br).", "Bird in the hand: Gordon and Lintner; risk-averse investors prefer dividends.", "MM call it a fallacy."],
                "Return above cost, retain; below cost, distribute.",
            ),
        ),
    ],
)

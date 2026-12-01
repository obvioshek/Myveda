from h import *

# Expected return and standard deviation of a share across three states
states = [("Boom", 0.25, 30), ("Normal", 0.50, 15), ("Recession", 0.25, -6)]
er = sum(pr * r for _, pr, r in states)
assert er == 13.5
var = sum(pr * (r - er) ** 2 for _, pr, r in states)
assert abs(var - 164.25) < 1e-9
sd = var ** 0.5
close(sd, 12.82, 0.01)

# CAPM
capm = 7 + 1.5 * (12 - 7)
assert capm == 14.5
capm_low = 7 + 0.8 * (12 - 7)
assert capm_low == 11

# Security market line: x = 60 + 170β; y = 170 − 8 × (return − 7)
def _x(beta): return 60 + 170 * beta
def _y(ret): return 170 - 8 * (ret - 7)
assert _y(7 + 1.0 * 5) == 130 and _y(7 + 1.5 * 5) == 110

sml = fig(
    520, 250, "Security market line: required return rises in a straight line with beta, from 7% at beta 0 to 12% at beta 1",
    line(60, 210, 490, 210) + line(60, 210, 60, 20)
    + txt(275, 242, "Beta (β)", 12, 600) + txt(66, 26, "Return", 12, 600, anchor="start")
    + path(f"M{_x(0)},{_y(7)} L{_x(2.4)},{_y(19)}", stroke=RED, sw=3)
    + line(60, _y(12), _x(1), _y(12), MUTE, 1, "4 4") + line(_x(1), _y(12), _x(1), 210, MUTE, 1, "4 4")
    + line(60, _y(14.5), _x(1.5), _y(14.5), MUTE, 1, "4 4") + line(_x(1.5), _y(14.5), _x(1.5), 210, MUTE, 1, "4 4")
    + txt(54, _y(7) + 4, "7%", 11, anchor="end") + txt(54, _y(12) + 4, "12%", 11, anchor="end") + txt(54, _y(14.5) + 4, "14.5%", 11, anchor="end")
    + txt(_x(1), 226, "1.0", 11) + txt(_x(1.5), 226, "1.5", 11) + txt(60, 226, "0", 11)
    + txt(_x(2.4) - 10, _y(19) - 8, "SML", 13, 700, RED),
    "The security market line. Each unit of beta adds the market risk premium (12% − 7% = 5%) to the risk-free 7%.", maxw=520)

CHAPTER = chapter(
    "risk-and-return", "Risk and Return",
    "How risk is measured, which risk diversification removes and which it cannot, and how beta and the CAPM set the return an investor should require.",
    "value",
    [
        concept(
            "risk-return-trade-off", "Risk, return and diversification",
            why("Two shares are both expected to return about 13%. One rarely moves; the other can rise 30% or fall 6% in a year. An investor needs a way to say which is riskier, and what to do about it."),
            defn("Risk is the chance that the actual return will differ from the expected return; standard deviation measures how widely returns spread, and diversification lowers risk by holding assets that do not move together.",
                 "Risk is the variability of an investment’s actual return around its expected return, where expected return E(R) = Σ pᵢRᵢ and total risk is measured by the standard deviation σ = √[Σ pᵢ(Rᵢ − E(R))²]. The risk-return trade-off is the principle that investors will bear additional risk only in exchange for a higher expected return."),
            table("Returns of a share in three states", ["State", "Probability", "Return", "p × R"], [
                [s, f"{pr:.2f}", pct(r, 0), pct(pr * r, 2)] for s, pr, r in states
            ] + [["<b>Expected</b>", "1.00", "", f"<b>{pct(er, 1)}</b>"]]),
            p(f"Variance = 0.25 × (30 − 13.5)² + 0.50 × (15 − 13.5)² + 0.25 × (−6 − 13.5)² = {var:.2f}. Standard deviation = √{var:.2f} = {pct(sd, 2)}."),
            b("Diversification.", "Spreading money across assets whose returns do not move together lowers the risk of the whole portfolio. A loss on one holding is partly offset by gains on others."),
            mix("Don’t read the trade-off as a promise.", "Higher risk raises the expected return. It does not raise the return you will actually get; it raises the chance of a very low one too."),
            b("Where it breaks.", "Standard deviation counts upside surprises as risk, which investors do not mind. Probabilities of states are estimates, and history may not repeat."),
            b("For exams.", "Return = income + capital gain. Standard deviation measures total risk. Diversification reduces risk most when assets are weakly or negatively correlated."),
            cue("Spread measures risk; spreading money reduces it."),
            deeper(
                b("Correlation is what matters.", "Two shares with 20% standard deviation each, held half and half, give a portfolio risk of 20% if perfectly correlated, about 14% if uncorrelated, and 0% if perfectly negatively correlated."),
                b("A decision.", "A client holds only bank shares. Adding an IT company would barely change expected return. Why might it still be worth doing?"),
            ),
            lesson=L(
                "Measuring risk and reducing it by diversifying.",
                ("Two shares both expect 13.5%. One swings between −6% and 30%. Are they equally risky?",
                 ("Yes, same expected return", "Expected return says nothing about spread. The swinging share has a standard deviation near 12.8%."),
                 ("No, the swinging one is riskier", "Right. Wider spread of possible returns means more risk.")),
                "Expected return = Σ pR; risk = standard deviation of returns. Higher risk needs a higher expected return. Diversifying across assets that do not move together lowers portfolio risk.",
                [
                    ("Which measures the total risk of a share?", "Standard deviation of returns", ["Beta", "Dividend yield", "Face value"],
                     "Standard deviation measures total spread. Beta measures only market (systematic) risk."),
                    ("Returns of 20% and 0% are equally likely. The expected return is…", "10%", ["20%", "0%", "5%"],
                     "0.5 × 20 + 0.5 × 0 = 10%."),
                    ("Diversification reduces risk most when the assets’ returns are…", "Negatively correlated", ["Perfectly positively correlated", "Identical", "All in one industry"],
                     "When one falls as the other rises, losses offset gains. Perfectly correlated assets give no benefit."),
                ],
                "Look at your own savings or a family’s. How diversified are they, and what single event could hurt all of them at once?",
                ["E(R) = Σ pᵢRᵢ.", "Standard deviation measures total risk.", "Higher risk → higher expected (not guaranteed) return.", "Diversification works through low correlation."],
                "Don’t put all your eggs in one basket.",
            ),
        ),
        concept(
            "systematic-and-unsystematic-risk", "Systematic and unsystematic risk",
            why("An investor holds forty shares across industries. A strike at one factory barely dents the portfolio. But when the RBI raises interest rates sharply, almost every holding falls together. These are two different kinds of risk."),
            defn("Systematic risk affects the whole market and cannot be removed by diversification; unsystematic risk belongs to one firm or industry and can be.",
                 "Systematic (market, non-diversifiable) risk is the part of an asset’s total risk that arises from economy-wide factors affecting all securities and cannot be eliminated by diversification; unsystematic (specific, diversifiable) risk is the part that arises from factors particular to a company or industry and can be reduced or eliminated by diversification. Total risk = systematic risk + unsystematic risk."),
            table("Kinds of risk", ["Risk", "Type", "Meaning", "Example"], [
                ["Market risk", "Systematic", "Prices of most assets move together", "A recession or a market crash"],
                ["Interest-rate risk", "Systematic", "Rising rates lower bond and share prices", "RBI raises the repo rate"],
                ["Inflation (purchasing-power) risk", "Systematic", "Returns lose buying power", "Inflation rises to 8%"],
                ["Business risk", "Unsystematic", "Poor management or operations hurt one firm", "A factory fire or failed product"],
                ["Credit (default) risk", "Mostly unsystematic", "A borrower fails to pay", "A company misses a bond payment"],
                ["Liquidity risk", "Mostly unsystematic", "An asset cannot be sold quickly without loss", "A thinly traded small-cap share"],
            ]),
            fig(520, 200, "As the number of shares in a portfolio grows, total risk falls towards a floor of systematic risk",
                line(60, 170, 490, 170) + line(60, 170, 60, 20)
                + path("M70,30 C120,110 200,135 480,140", stroke=RED, sw=3)
                + line(60, 145, 490, 145, INK, 1.5, "6 4")
                + txt(275, 192, "Number of shares held", 12, 600)
                + txt(380, 120, "unsystematic risk", 12, 600, RED)
                + txt(380, 162, "systematic risk (remains)", 12, 600)
                + txt(30, 100, "Risk", 12, 600),
                "Adding shares removes unsystematic risk, but the floor of systematic risk remains.", maxw=520),
            mix("Don’t say diversification removes all risk.", "It removes unsystematic risk only. A fully diversified portfolio still carries systematic risk, and that is the risk investors are paid for."),
            b("Where it breaks.", "In a severe crisis correlations rise, so assets that usually move apart fall together and diversification helps less than expected."),
            b("For exams.", "Systematic = market-wide, non-diversifiable, measured by beta. Unsystematic = firm-specific, diversifiable."),
            cue("Diversify away the firm’s risk; the market’s risk stays."),
            deeper(
                b("Why only systematic risk earns a premium.", "Any investor can remove unsystematic risk cheaply by diversifying, so the market does not pay extra for bearing it. Only the risk that cannot be avoided commands a higher expected return."),
                b("A decision.", "An analyst says a pharma share deserves a high required return because a key drug trial may fail. Is that risk systematic or unsystematic, and should it raise the required return?"),
            ),
            lesson=L(
                "The risk you can diversify away and the risk you cannot.",
                ("An investor holds 40 shares across industries. Can a recession still cut the portfolio’s value?",
                 ("No, she is diversified", "Diversification removes firm-specific risk only. A recession is market-wide."),
                 ("Yes, market-wide risk remains", "Right. Systematic risk cannot be diversified away.")),
                "Total risk = systematic (market-wide, non-diversifiable) + unsystematic (firm-specific, diversifiable). Investors are rewarded only for systematic risk, which beta measures.",
                [
                    ("Which is an example of systematic risk?", "A rise in interest rates across the economy", ["A strike at one company", "A failed product launch", "Fraud by one firm’s managers"],
                     "Interest-rate changes affect almost all assets; the others hit one firm."),
                    ("A factory fire at one company is…", "Unsystematic risk", ["Systematic risk", "Interest-rate risk", "Market risk"],
                     "It is specific to one firm and can be diversified away."),
                    ("A well-diversified portfolio still carries…", "Systematic risk", ["Unsystematic risk", "No risk at all", "Only business risk"],
                     "Diversification removes specific risk, leaving the market-wide part."),
                ],
                "Why should the market not pay you extra for a risk you could have removed for free?",
                ["Systematic: market-wide, cannot be diversified.", "Unsystematic: firm-specific, can be diversified.", "Only systematic risk earns a risk premium.", "Beta measures systematic risk."],
                "Firm risk fades with many shares; market risk stays.",
            ),
        ),
        concept(
            "beta-and-capm", "Beta and the CAPM",
            why("A share moves one and a half times as much as the Sensex. Treasury bills pay 7% and the market is expected to return 12%. The investor wants to know the return this share must offer to be worth holding."),
            defn("Beta measures how strongly a share’s return moves with the market’s return; the CAPM uses beta to set the return investors require from that share.",
                 "Beta (β) is a measure of a security’s systematic risk, equal to the covariance of its returns with market returns divided by the variance of market returns: βᵢ = Cov(Rᵢ, Rₘ) ÷ Var(Rₘ). The Capital Asset Pricing Model holds that, in equilibrium, a security’s expected return equals the risk-free rate plus its beta times the market risk premium: E(Rᵢ) = R_f + βᵢ[E(Rₘ) − R_f]."),
            table("Reading beta", ["Beta", "Meaning", "Example"], [
                ["β = 1", "Moves with the market", "A broad index fund"],
                ["β &gt; 1", "More volatile than the market", "β = 1.5: about 15% move when the market moves 10%"],
                ["β &lt; 1", "Less volatile than the market", "Utilities, consumer staples"],
                ["β = 0", "No link to the market", "Treasury bills"],
            ]),
            eq("E(R) = R_f + β × (R_m − R_f)"),
            b("Worked example.", f"R_f = 7%, R_m = 12%, β = 1.5. E(R) = 7 + 1.5 × (12 − 7) = {capm}%. A share with β = 0.8 needs only 7 + 0.8 × 5 = {capm_low:.0f}%."),
            sml,
            mix("Don’t confuse beta with standard deviation.", "Standard deviation measures total risk. Beta measures only the part that moves with the market. A share can be very volatile yet have a low beta if its swings are firm-specific."),
            b("Where it breaks.", "Beta is estimated from past prices and changes over time. The market return and premium are uncertain. Studies find that beta alone explains only part of the differences in returns."),
            b("For exams.", "Know the formula, the market risk premium (R_m − R_f), and that a share plotting above the SML is undervalued (it offers more than it needs to)."),
            cue("Risk-free plus beta times the market premium."),
            deeper(
                b("Uses in this unit.", "The CAPM gives the cost of equity used in the WACC (Unit 4) and the discount rate for project NPVs. A project should be judged at a rate that matches its own beta, not the firm’s average."),
                b("A decision.", "A share is expected to return 13% and its CAPM return is 14.5%. Is it overpriced or underpriced, and what would you expect its price to do?"),
            ),
            lesson=L(
                "Turning market risk into a required return.",
                ("R_f = 7%, R_m = 12%, β = 1.5. Does the share need to return 12%, like the market?",
                 ("Yes, 12%", "It is riskier than the market, so it must offer more than 12%."),
                 ("No, more than 12%", "Right. 7 + 1.5 × 5 = 14.5%.")),
                "β measures sensitivity to the market. CAPM: E(R) = R_f + β(R_m − R_f). β > 1 is more volatile than the market; β < 1 less.",
                [
                    ("A share with a beta of 1.5 is expected to…", "Move about 1.5 times as much as the market", ["Move half as much as the market", "Not move with the market", "Always return 1.5%"],
                     "Beta above 1 means the share amplifies market moves."),
                    ("R_f = 6%, R_m = 11%, β = 1.2. The CAPM return is…", "12%", ["13.2%", "11%", "7.2%"],
                     "6 + 1.2 × (11 − 6) = 12%. 13.2% multiplies beta by the market return instead of the premium."),
                    ("In the CAPM, (R_m − R_f) is called…", "The market risk premium", ["Beta", "The risk-free rate", "Alpha"],
                     "It is the extra return the market pays over the risk-free rate."),
                ],
                "Think of an Indian company you know. Would you expect its beta to be above or below 1? What about its business makes you say so?",
                ["β = 1 moves with market; > 1 more; < 1 less.", "CAPM: E(R) = R_f + β(R_m − R_f).", "Only systematic risk is priced.", "Above the SML: undervalued."],
                "Seven plus beta times five.",
            ),
        ),
    ],
)

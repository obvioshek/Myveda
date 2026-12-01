from h import *

rho = 1 - 6 * 4 / (5 * (25 - 1))
close(rho, 0.8)
byx, bxy = 0.8, 0.45
r = (byx * bxy) ** 0.5
close(r, 0.6)
y_at_25 = 30 + 0.8 * (25 - 20)
assert y_at_25 == 34
r2 = r ** 2
close(r2, 0.36)

# Pearson's r by the short-cut formula
xs = [2, 4, 6, 8, 10]
ys = [5, 9, 10, 15, 16]
n_ = len(xs)
sx, sy = sum(xs), sum(ys)
sxy = sum(a * b for a, b in zip(xs, ys))
sxx = sum(a * a for a in xs)
syy = sum(b * b for b in ys)
assert (sx, sy, sxy, sxx, syy) == (30, 55, 386, 220, 687)
r_ad = (n_ * sxy - sx * sy) / (((n_ * sxx - sx ** 2) * (n_ * syy - sy ** 2)) ** 0.5)
close(r_ad, 0.977, 0.001)

CHAPTER = chapter(
    "correlation-and-regression", "Correlation and Regression",
    "Measuring how strongly two variables move together, and using one to predict the other: Pearson’s and Spearman’s coefficients, regression lines and their coefficients, and how well a line fits.",
    "inference",
    [
        concept(
            "correlation", "Correlation: Pearson and Spearman",
            why("A marketing head notices that months with more advertising spend seem to have higher sales. Before asking for a bigger budget, she wants to know how strong the link is, and whether it is a link at all."),
            defn("Correlation is the degree to which two variables move together in a straight-line pattern, expressed as a number from −1 to +1 whose sign shows the direction.",
                 "Correlation is the degree and direction of linear association between two variables. Karl Pearson’s coefficient r = Cov(X, Y) ÷ (σₓσᵧ), where the covariance Cov(X, Y) = Σ(x − x̄)(y − ȳ) ÷ n shows the direction of co-movement but depends on units, lies between −1 and +1; Spearman’s rank correlation coefficient ρ = 1 − 6Σd² ÷ [n(n² − 1)], where d is the difference between paired ranks, measures the same association for ranked data."),
            table("Reading r", ["Value of r", "Meaning"], [
                ["+1", "Perfect positive linear relation"],
                ["0.7 to 0.99", "Strong positive"],
                ["0", "No linear relation (there may still be a curved one)"],
                ["−1", "Perfect negative linear relation"],
            ]),
            b("Spearman example.", f"Two judges rank 5 contestants. The squared differences in their ranks add up to Σd² = 4. ρ = 1 − (6 × 4) ÷ (5 × 24) = 1 − 0.2 = <b>{rho:.1f}</b>: strong agreement."),
            p("Properties of r: it has no units; it is symmetric (r between X and Y = r between Y and X); it is unaffected by a change of origin or scale (except that multiplying one variable by a negative number flips its sign)."),
            p("<b>Kinds and methods.</b> Correlation may be positive, negative or zero, and linear (a constant rate of change) or non-linear. It can be shown graphically, with a scatter diagram or a correlation table, or measured with Karl Pearson’s coefficient, Spearman’s rank coefficient (with a correction when ranks tie) or the concurrent deviation method."),
            p(f"<b>Pearson by the short-cut formula.</b> r = [NΣXY − ΣXΣY] ÷ √{{[NΣX² − (ΣX)²][NΣY² − (ΣY)²]}}. For ad spend X = 2, 4, 6, 8, 10 and sales Y = 5, 9, 10, 15, 16 (₹ lakh): ΣX = 30, ΣY = 55, ΣXY = 386, ΣX² = 220, ΣY² = 687, so r = (1,930 − 1,650) ÷ √(200 × 410) = {r_ad:.3f}, a strong positive correlation."),
            table('Covariance against correlation', ['Basis', 'Covariance', 'Correlation'], [['Formula', 'Σ(x − x̄)(y − ȳ) ÷ N', 'Cov(X, Y) ÷ σₓσᵧ'], ['Shows', 'Direction only', 'Direction and strength'], ['Range', 'Unbounded', '−1 to +1'], ['Units', 'Product of the two units (cm × kg)', 'None'], ['Change of origin', 'Unaffected', 'Unaffected'], ['Change of scale', 'Affected', 'Unaffected (apart from sign)'], ['Relationship measured', 'Linear', 'Linear']]),
            mix("Don’t read correlation as causation.", "Ice-cream sales and drowning deaths rise together because both rise in summer. A third factor, or chance, can create a correlation with no cause between the two."),
            mix("Don’t assume covariance captures any relationship.", "Covariance and Pearson’s r measure only <i>linear</i> association. A perfect U-shaped relation can give a covariance of zero."),
            b("Where it breaks.", "Outliers can create or hide a correlation. Pearson’s r needs interval data; for ranks or non-normal data use Spearman."),
            b("For exams.", "−1 ≤ r ≤ +1. r is independent of origin and scale. Spearman’s formula: 1 − 6Σd² ÷ n(n² − 1). Correlation shows degree and direction, not cause."),
            cue("Direction and strength of a straight-line link; never cause."),
            deeper(
                b("Probable error.", "Older texts test r with its probable error, PE = 0.6745 × (1 − r²) ÷ √n; r is called significant if it exceeds 6 × PE. Today a t-test on r is usual."),
                b("A decision.", "Across 24 months, r between ad spend and sales is 0.85. What else would you check before concluding that more advertising will raise sales?"),
            ),
            lesson=L(
                "How strongly two things move together.",
                ("Ice-cream sales and drownings are strongly correlated. Does ice cream cause drowning?",
                 ("Yes, the link is strong", "Both rise in hot weather. Correlation does not show cause."),
                 ("No, a third factor drives both", "Right. Summer heat drives both.")),
                "Pearson’s r = Cov(X, Y) ÷ σₓσᵧ, from −1 to +1. Spearman’s ρ = 1 − 6Σd² ÷ n(n² − 1) for ranks. r is unit-free and unaffected by change of origin and scale. Correlation is not causation.",
                [
                    ("The value of Pearson’s correlation coefficient always lies between…", "−1 and +1", ["0 and 1", "−∞ and +∞", "0 and 100"],
                     "r = ±1 is perfect correlation; 0 is none."),
                    ("n = 6 and Σd² = 14. Spearman’s ρ is…", "0.6", ["0.4", "0.86", "0.2"],
                     "1 − (6 × 14) ÷ (6 × 35) = 1 − 84 ÷ 210 = 0.6."),
                    ("Two variables have a perfect U-shaped relationship. Pearson’s r may be…", "Close to zero", ["+1", "−1", "Undefined"],
                     "r measures only straight-line association."),
                ],
                "Name two business variables that are correlated but where you suspect a third factor drives both.",
                ["Pearson: r = Cov ÷ σₓσᵧ; −1 to +1.", "Spearman: 1 − 6Σd² ÷ n(n² − 1).", "Unit-free; unaffected by origin and scale.", "Linear only; not causation."],
                "Together is not because.",
            ),
        ),
        concept(
            "regression", "Regression lines and coefficients",
            why("Knowing that ad spend and sales are correlated is not enough. The finance team asks: if we spend ₹25 lakh next quarter, what sales should we plan for? That needs an equation, not a coefficient."),
            defn("Regression is a method of estimating the average value of one variable from known values of another, using a line fitted to past data.",
                 "Regression is the statistical technique that estimates, usually by the method of least squares, the average relationship between a dependent and an independent variable so that one can be predicted from the other. The regression line of Y on X is Y − Ȳ = bᵧₓ(X − X̄), where bᵧₓ = r(σᵧ ÷ σₓ) is the regression coefficient (slope), and the line of X on Y is X − X̄ = bₓᵧ(Y − Ȳ), where bₓᵧ = r(σₓ ÷ σᵧ); the two lines intersect at (X̄, Ȳ), and r = ±√(bᵧₓ × bₓᵧ), taking the common sign of the two coefficients."),
            b("Worked example.", f"Ad spend X has mean ₹20 lakh and sales Y mean ₹30 crore; bᵧₓ = 0.8 and bₓᵧ = 0.45. Then r = √(0.8 × 0.45) = √0.36 = <b>{r:.1f}</b>. The line of Y on X is Y − 30 = 0.8(X − 20). At X = 25, Y = 30 + 0.8 × 5 = <b>{y_at_25:.0f}</b>."),
            table("Properties of regression coefficients", ["Property", "What it says"], [
                ["Same sign", "bᵧₓ, bₓᵧ and r all have the same sign"],
                ["Geometric mean", "r = ±√(bᵧₓ × bₓᵧ)"],
                ["Not both above 1", "If one exceeds 1, the other must be below 1 (since r² ≤ 1)"],
                ["Origin, not scale", "Unaffected by a change of origin, but affected by a change of scale"],
                ["Not symmetric", "bᵧₓ ≠ bₓᵧ unless σₓ = σᵧ"],
            ]),
            b("Fit.", f"The coefficient of determination R² = r² = {r2:.2f}: 36% of the variation in sales is explained by ad spend. The standard error of estimate (SEE) measures the typical gap between actual values and the line; smaller is better."),
            p("Francis Galton coined “regression” in his studies of heredity in the 1870s and 1880s, noticing that children of very tall parents tend to be less extreme in height. Regression is used for estimating, forecasting and studying how variables behave; for example, predicting sales (dependent) from advertising spend (independent). Simple regression uses one predictor, multiple regression several. Adjusted R² corrects R² for the number of predictors, since adding any variable never lowers plain R². The standard error of a mean is s ÷ √n."),
            mix("Don’t say regression needs normally distributed data to work.", "Some notes say so. The line itself can be fitted to any data; the normality assumption applies to the errors when you test significance or build confidence intervals. What does matter is that the relationship is stable and that you do not predict far outside the data."),
            mix("Don’t use the line of X on Y to predict Y.", "Each line minimises errors in a different variable. To predict sales from spend, use Y on X."),
            b("Where it breaks.", "Predictions outside the range of the data (extrapolation) are unreliable. A line fitted to past data assumes the relation holds in future."),
            b("For exams.", "Correlation measures association; regression measures the average change in Y per unit change in X and allows prediction. Multiple regression uses two or more predictors; non-linear regression fits curves."),
            cue("Correlation says how close; regression says how much and predicts."),
            deeper(
                b("Correlation versus regression.", "Correlation treats both variables alike and has no units; regression has a dependent and an independent variable, and its slope is in units of Y per unit of X."),
                b("A decision.", "R² is 0.36. Would you base next year’s sales budget on this line alone? What else would you add to the model?"),
            ),
            lesson=L(
                "An equation that predicts one variable from another.",
                ("bᵧₓ = 0.8 and bₓᵧ = 0.45. Can you find r without the raw data?",
                 ("No, you need the data", "r is the geometric mean of the two coefficients: √(0.8 × 0.45) = 0.6."),
                 ("Yes, r = 0.6", "Right. r = √(bᵧₓ × bₓᵧ), with their common sign.")),
                "Y − Ȳ = bᵧₓ(X − X̄); X − X̄ = bₓᵧ(Y − Ȳ). r = ±√(bᵧₓbₓᵧ); coefficients share a sign; both cannot exceed 1. Lines meet at the means. R² = r².",
                [
                    ("If bᵧₓ = 1.6, which value of bₓᵧ is possible?", "0.4", ["0.8", "1.2", "−0.4"],
                     "Their product must be ≤ 1 and of the same sign: 1.6 × 0.4 = 0.64."),
                    ("The two regression lines intersect at…", "The means (X̄, Ȳ)", ["The origin", "The modes", "(1, 1)"],
                     "Both lines pass through the point of means."),
                    ("r = 0.7. The share of variation in Y explained by X is…", "49%", ["70%", "84%", "30%"],
                     "R² = 0.7² = 0.49."),
                ],
                "When would a regression prediction be misleading even with a high R²?",
                ["Y on X: predict Y; X on Y: predict X.", "r = ±√(bᵧₓ × bₓᵧ); same sign.", "Lines meet at (X̄, Ȳ).", "R² = r²; SEE measures scatter."],
                "Y on X to predict Y.",
            ),
        ),
    ],
)

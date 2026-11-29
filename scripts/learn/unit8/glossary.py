"""Unit 8 glossary: which chapter each source term belongs to, and corrections."""

CHAPTERS = {
    "measures-of-central-tendency": ["Arithmetic Mean (A.M.)", "Central Tendency", "Empirical Relationship (Mean, Median, Mode)",
                                     "Geometric Mean (G.M.)", "Harmonic Mean (H.M.)", "Median", "Mode", "Weighted Average (W.M.)"],
    "measures-of-dispersion": ["Coefficient of Range", "Coefficient of Variation (C.V.)", "Combined Standard Deviation", "Dispersion", "Interquartile Range (I.Q.R.)", "Mean Deviation (M.D.)", "Percentile Range",
                               "Quartile Deviation (Q.D.)", "Range (R)", "Standard Deviation (S.D.)", "Variance (σ²)"],
    "probability-and-distributions": ["Classical (Mathematical) Probability", "Conditional Probability", "Addition Law of Probability", "Binomial Distribution", "Discrete Random Variable",
                                      "Empirical (Statistical) Probability", "Multiplication Law of Probability", "Normal Distribution",
                                      "Odds in Favor", "Poisson Distribution", "Random Variable", "Relative Frequency Probability"],
    "data-collection-and-sampling": ["Closed-Ended Question", "Cluster Sampling", "Covert Observation", "Existent Universe", "Multistage Sampling", "Case Study Method", "Dichotomous Question", "Finite Population", "Hawthorne Effect",
                                     "Hypothetical Universe", "Infinite Population", "Naturalistic Observation", "Non-Probability Sampling",
                                     "Non-Sampling Error", "Observation Method", "Open-Ended Question", "Ordinal Question", "Overt Observation",
                                     "Parameter", "Participant Observation", "Polytomous Question", "Population", "Primary Data",
                                     "Probability Sampling", "Qualitative Data", "Quantitative Data", "Questionnaire", "Sample",
                                     "Sampling Error", "Sampling Frame", "Secondary Data", "Simple Random Sampling", "Standard Error (SE)",
                                     "Standard Error of Mean (SEM)", "Statistic", "Stratified Random Sampling", "Structured Observation",
                                     "Survey Method", "Systematic Sampling", "Universe", "Unstructured Questionnaire"],
    "hypothesis-testing": ["Chi-Square Test", "Kolmogorov-Smirnov (K-S) Test", "Kruskal-Wallis H Test", "ANOVA (Analysis of Variance)", "F-Test", "Fisher's Exact Test", "Friedman Test", "Independent t-Test",
                           "Mann-Whitney U Test", "Non-Parametric Tests", "One-Way ANOVA", "Paired t-Test", "Parametric Tests",
                           "Runs Test", "Sign Test", "t-Test", "Two-Way ANOVA", "Wilcoxon Signed-Rank Test", "Z-Test"],
    "correlation-and-regression": ["Coefficient of Determination (R²)", "Correlation", "Covariance", "Linear Regression", "Multiple Regression", "Non-Linear Regression", "Regression",
                                   "Regression Coefficient", "Spearman Rank Correlation", "Standard Error of Estimate (SEE)"],
    "operations-management": ["Delivery Management", "Forecasting", "Operations Management (OM)", "Product Design",
                              "Supply Chain Management (SCM)", "Transformation Process"],
    "facility-location-and-layout": ["Centre of Gravity Method", "Clustering Effect", "Combined (Hybrid) Layout", "Break-Even Analysis", "Factor Rating Method", "Fixed Position Layout", "Free Trade Zones (FTZs)",
                                     "Line Balancing", "Load-Distance Method", "Process (Functional) Layout", "Product (Line) Layout",
                                     "Sequence Analysis", "Weighted Factor Rating"],
    "erp-scheduling-and-sequencing": ["Enterprise Resource Planning (ERP)", "Backward Scheduling", "Critical Ratio (CR) Scheduling", "EDD (Earliest Due Date)",
                                      "FCFS (First Come First Served)", "Finite Loading", "Forward Scheduling", "Infinite Loading",
                                      "Johnson's Rule", "Least Slack Time", "LPT (Longest Processing Time)", "Scheduling", "Scope Creep",
                                      "Sequencing", "SPT (Shortest Processing Time)"],
    "quality-management": ["Control Chart", "Benchmarking", "c Chart", "DMAIC", "DMADV", "Kaizen", "np Chart", "p Chart", "Quality Management (QM)",
                           "Six Sigma", "Statistical Process Control (SPC)", "Total Quality Management (TQM)", "u Chart",
                           "Upper/Lower Control Limits (UCL/LCL)", "X-bar and R Chart"],
    "transportation-and-queuing": ["Balking", "Degeneracy (Transportation Problem)", "Jockeying", "Least Cost Method (LCM)",
                                   "Northwest Corner Method (NWC)", "Operations Research (O.R.)", "Reneging", "Traffic Intensity",
                                   "Transportation Problem (TP)", "Unbalanced Transportation Problem", "Vogel's Approximation Method (VAM)"],
    "pert-and-cpm": ["Critical Path", "CPM (Critical Path Method)", "PERT (Program Evaluation & Review Technique)"],
}
_WHERE = {t: s for s, ts in CHAPTERS.items() for t in ts}

DROP = set()
RENAME = {"Kolmogorov-Smirnov (K-S) Test": "Kolmogorov–Smirnov (K-S) Test", "Kruskal-Wallis H Test": "Kruskal–Wallis H Test", "Correlation": "Correlation (statistics)", "Odds in Favor": "Odds in Favour", "Mann-Whitney U Test": "Mann–Whitney U Test"}
_WHERE.update({RENAME[k]: _WHERE[k] for k in RENAME})
ADD = [
    ("5S", "A workplace system from Japan: sort, set in order, shine, standardise and sustain."),
    ("PDSA Cycle", "Deming’s improvement cycle: plan a change, do it on a small scale, study the results, and act on what was learned."),
    ("Little's Law", "In a stable queue, the average number in the system equals the arrival rate times the average time in the system: L = λW."),
    ("Total Float", "How long an activity can be delayed without delaying the whole project: latest start minus earliest start."),
]
_WHERE.update({"Enterprise Resource Planning (ERP) Module": "erp-scheduling-and-sequencing", "5S": "quality-management",
               "PDSA Cycle": "quality-management", "Little's Law": "transportation-and-queuing", "Total Float": "pert-and-cpm"})

FIX = {
    "Classical (Mathematical) Probability": "Probability worked out in advance from equally likely outcomes: favourable outcomes ÷ total possible outcomes, with no experiment needed.",
    "Cluster Sampling": "A probability method that divides the population into natural groups (clusters), randomly selects whole clusters and studies them; suited to large, scattered populations.",
    "Conditional Probability": "The probability of A given that B has occurred: P(A | B) = P(A ∩ B) ÷ P(B).",
    "Covariance": "The average product of two variables’ deviations from their means. Its sign shows whether they move together or oppositely, but it measures only linear association and depends on units.",
    "Centre of Gravity Method": "A location method that finds the weighted average of destinations’ coordinates, weighted by volumes shipped, as a starting point for siting a warehouse.",
    "Addition Law of Probability": "P(A ∪ B) = P(A) + P(B) − P(A ∩ B): the chance of at least one of two events is the sum of their chances minus the chance of both.",
    "Northwest Corner Method (NWC)": "A way to find a first feasible solution to a transportation problem by allocating from the top-left cell, moving right or down as supply or demand runs out. It ignores costs.",
    "Poisson Distribution": "A discrete distribution for the number of rare events in a fixed interval of time or space, with mean = variance = m. It is the limit of the binomial as n grows and p shrinks.",
    "Vogel's Approximation Method (VAM)": "A way to find a first solution to a transportation problem using penalties (the gap between the two lowest costs in each row and column); it usually starts near the optimum.",
    "F-Test": "A test that compares two variances using F = larger variance ÷ smaller variance. ANOVA uses the same F ratio to compare variance between groups with variance within groups.",
    "Multiple Regression": "Regression that predicts a dependent variable from two or more independent variables at once.",
    "Regression": "A statistical method that describes the average relationship between variables and predicts a dependent variable from one or more independent variables. On its own it does not prove cause and effect.",
    "Friedman Test": "A non-parametric test that compares three or more related samples (repeated measures) using ranks; the alternative to repeated-measures ANOVA.",
    "Break-Even Analysis": "In facility location, comparing sites’ fixed and variable costs to find the volume at which one site becomes cheaper than another.",
    "Z-Test": "A parametric test of means or proportions based on the standard normal distribution, used when the sample is large or the population standard deviation is known.",
    "Non-Probability Sampling": "Sampling in which units are chosen by the researcher’s judgement or convenience rather than by chance, so the chance of each unit’s selection is unknown and bias cannot be measured.",
    "Sampling Error": "The difference between a sample statistic and the population parameter that arises because only part of the population is studied. It falls as the sample grows and is zero in a census.",
    "Odds in Favour": "The chance of an event happening compared with the chance of it not happening, P(A) : P(not A). A probability of 1/4 means odds in favour of 1 : 3.",
    "Spearman Rank Correlation": "A rank-based measure of association between two variables: ρ = 1 − 6Σd² ÷ n(n² − 1). It suits ordinal or skewed data.",
    "Kaizen": "A Japanese approach of continuous, small, team-based improvement (“change for the better”), often supported by the 5S system.",
}


def place(term, d):
    return _WHERE.get(term)

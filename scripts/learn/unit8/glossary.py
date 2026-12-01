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
    ("5S", "A Japanese method of workplace organisation in five steps (sort, set in order, shine, standardise and sustain) that keeps work areas orderly, clean and efficient as a basis for quality improvement."),
    ("PDSA Cycle", "A four-stage cycle of continuous improvement, associated with Deming, in which a change is planned, tried on a small scale, studied for its results and then acted on by adopting, adapting or abandoning it."),
    ("Little's Law", "A queuing result stating that, in a stable system, the average number of customers in the system equals the arrival rate multiplied by the average time each spends there: L = λW."),
    ("Total Float", "The length of time by which an activity can be delayed without delaying completion of the whole project, equal to its latest start minus its earliest start (LS − ES)."),
]
_WHERE.update({"Enterprise Resource Planning (ERP) Module": "erp-scheduling-and-sequencing", "5S": "quality-management",
               "PDSA Cycle": "quality-management", "Little's Law": "transportation-and-queuing", "Total Float": "pert-and-cpm"})

FIX = {
    "Classical (Mathematical) Probability": "A probability determined in advance by reasoning, as the number of favourable outcomes divided by the total number of equally likely, mutually exclusive and exhaustive outcomes, with no experiment needed.",
    "Cluster Sampling": "A probability sampling method that divides the population into natural groups (clusters), selects whole clusters at random and studies all or some units in them; suited to large, scattered populations.",
    "Conditional Probability": "The probability that event A occurs given that event B has already occurred: P(A | B) = P(A ∩ B) ÷ P(B), provided P(B) is greater than zero.",
    "Covariance": "The arithmetic mean of the products of two variables’ deviations from their means, whose sign shows the direction of linear co-movement but whose size depends on the units of measurement.",
    "Centre of Gravity Method": "A location method that places a warehouse or distribution centre at the average of the coordinates of the destinations it serves, weighted by the volumes shipped, as a starting point for site selection.",
    "Addition Law of Probability": "A rule of probability stating that the probability of at least one of two events occurring equals the sum of their probabilities minus the probability of both: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
    "Northwest Corner Method (NWC)": "A method for finding an initial feasible solution to a transportation problem by allocating from the top-left cell and moving right or down as supply or demand is exhausted, ignoring costs.",
    "Poisson Distribution": "A discrete probability distribution of the number of rare events in a fixed interval of time or space, with mean equal to variance (m); it is the limit of the binomial as n grows and p shrinks with np fixed.",
    "Vogel's Approximation Method (VAM)": "A method for finding an initial feasible solution to a transportation problem that allocates first where the penalty, the gap between the two lowest costs in a row or column, is largest; it usually starts near the optimum.",
    "F-Test": "A parametric test that compares two population variances using the ratio F = larger sample variance ÷ smaller sample variance; ANOVA uses the same F ratio to compare variance between and within groups.",
    "Multiple Regression": "A form of regression that estimates the average relationship between one dependent variable and two or more independent variables, so that the dependent variable can be predicted from them together.",
    "Regression": "A statistical method that estimates the average relationship between a dependent variable and one or more independent variables in order to predict the former; by itself it does not prove cause and effect.",
    "Friedman Test": "A non-parametric test that compares three or more related samples, such as repeated measures on the same subjects, using ranks within each subject; the alternative to repeated-measures ANOVA.",
    "Break-Even Analysis": "A cost-volume technique that, in facility location, compares the fixed and variable costs of candidate sites to find the output ranges over which each site has the lowest total cost.",
    "Z-Test": "A parametric test of means or proportions based on the standard normal distribution, used when the sample is large or the population standard deviation is known.",
    "Non-Probability Sampling": "Sampling in which units are chosen by the researcher’s judgement or convenience rather than by chance, so the chance of each unit’s selection is unknown and bias cannot be measured.",
    "Sampling Error": "The difference between a sample statistic and the corresponding population parameter that arises because only part of the population is studied; it falls as sample size rises and is absent in a census.",
    "Odds in Favour": "The ratio of the probability that an event occurs to the probability that it does not, P(A) : P(not A); a probability of 1/4 gives odds in favour of 1 : 3.",
    "Spearman Rank Correlation": "A measure of association between two sets of ranks, ρ = 1 − 6Σd² ÷ [n(n² − 1)], where d is the difference between paired ranks; suited to ordinal or skewed data.",
    "Kaizen": "A Japanese approach of continuous, small, team-based improvement (“change for the better”), often supported by the 5S system.",
}


def place(term, d):
    return _WHERE.get(term)

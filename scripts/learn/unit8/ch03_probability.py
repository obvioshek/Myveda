from h import *
import math

from fractions import Fraction as Fr
p_or = Fr(4, 52) + Fr(13, 52) - Fr(1, 52)
assert p_or == Fr(16, 52) == Fr(4, 13)
# Bayes
pa, pb, da, db = 0.6, 0.4, 0.02, 0.05
pd = pa * da + pb * db
close(pd, 0.032, 1e-9)
pad = pa * da / pd
close(pad, 0.375, 1e-9)
# Binomial PYQ: mean 40, SD 6
mean_b, var_b = 40, 36
q = var_b / mean_b
p_ = 1 - q
n = mean_b / p_
close(q, 0.9, 1e-9)
close(n, 400, 1e-6)
# Poisson
p0 = math.exp(-2)
close(p0, 0.1353, 0.0001)
# Normal
z = (650 - 500) / 100
assert z == 1.5

bell = fig(
    560, 200, "A normal curve: about 68% of values lie within one standard deviation of the mean, 95% within two and 99.7% within three",
    path("M30,170 C150,170 190,30 280,30 C370,30 410,170 530,170", stroke=RED, sw=3)
    + line(30, 170, 530, 170)
    + "".join(line(280 + k * 60, 165, 280 + k * 60, 175) + txt(280 + k * 60, 190, lab, 11)
              for k, lab in [(-3, "μ−3σ"), (-2, "μ−2σ"), (-1, "μ−σ"), (0, "μ"), (1, "μ+σ"), (2, "μ+2σ"), (3, "μ+3σ")])
    + line(220, 60, 340, 60, INK, 1.5) + txt(280, 54, "68.3%", 12, 700)
    + line(160, 120, 400, 120, INK, 1.5) + txt(280, 114, "95.4%", 12, 700)
    + line(100, 150, 460, 150, INK, 1.5) + txt(280, 146, "99.7%", 12, 700),
    "The normal curve is symmetric about the mean μ; the total area under it is 1.", maxw=560)

CHAPTER = chapter(
    "probability-and-distributions", "Probability and Probability Distributions",
    "How chance is measured, the rules for combining probabilities including Bayes’ theorem, and the binomial, Poisson and normal distributions.",
    "inference",
    [
        concept(
            "approaches-to-probability", "What probability is: three approaches",
            why("An insurer must price a policy before knowing who will claim. A quiz master knows a fair die gives a six one time in six. A venture capitalist guesses a start-up’s chance of success. All three are talking about probability, but they get their numbers differently."),
            defn("Probability is a number from 0 to 1 that measures how likely an event is to occur, where 0 means the event is impossible and 1 means it is certain.",
                 "Probability is a numerical measure, from 0 to 1, of the likelihood that an event will occur. It is defined by four approaches: classical (a priori), P(A) = number of favourable outcomes ÷ total number of equally likely, mutually exclusive and exhaustive outcomes; relative frequency (empirical), the limit of the proportion of trials in which A occurs as the number of trials becomes very large; subjective, a person’s degree of belief based on judgement and experience; and axiomatic (Kolmogorov), under which 0 ≤ P(A) ≤ 1, P(S) = 1 and the probability of a union of mutually exclusive events is the sum of their probabilities."),
            table("Three approaches", ["Approach", "Based on", "Example"], [
                ["Classical", "Equally likely outcomes, known in advance", "P(six on a fair die) = 1/6"],
                ["Relative frequency", "Observed results of many trials", "120 claims in 10,000 policies: P ≈ 0.012"],
                ["Subjective", "Judgement and experience", "“A 30% chance this product succeeds”"],
            ]),
            b("Odds.", "Odds in favour of A = P(A) : P(not A). If P(A) = 1/4, the odds in favour are 1 : 3 and against are 3 : 1."),
            b("Random variable.", "A random variable gives a number to each outcome. It is discrete if it takes countable values (number of defects) and continuous if it can take any value in a range (weight of a packet)."),
            p("Richard von Mises gave the statistical definition: probability is the limit of the relative frequency f ÷ N as the number of trials N grows without end under identical conditions. Conditional probability, P(A | B) = P(A ∩ B) ÷ P(B), updates a probability once B is known to have happened."),
            mix("Don’t treat odds as probability.", "Odds of 1 : 3 mean a probability of 1/4, not 1/3."),
            b("Where it breaks.", "Classical probability needs equally likely outcomes, which real events rarely have. Relative frequency needs many repeatable trials. Subjective probability varies between people."),
            b("For exams.", "Probability lies between 0 (impossible) and 1 (certain). Relative-frequency probability is also called empirical or statistical probability."),
            cue("Count it, observe it, or judge it."),
            deeper(
                b("Law of large numbers.", "As trials increase, the relative frequency of an event settles towards its true probability. That is why insurers with large books of policies can price accurately."),
                b("A decision.", "A new airline has no claim history. Which approach would its insurer use, and how would it switch over time?"),
            ),
            lesson=L(
                "Ways of putting a number on chance.",
                ("An insurer sees 120 claims in 10,000 policies. Is 0.012 a classical probability?",
                 ("Yes, it is a ratio", "Classical probability needs equally likely outcomes known in advance. This one comes from observed data."),
                 ("No, it is empirical", "Right. It is a relative-frequency probability.")),
                "Classical: favourable ÷ total equally likely outcomes. Relative frequency: observed proportion over many trials. Subjective: degree of belief. Probabilities lie from 0 to 1.",
                [
                    ("Probability based on observed results of repeated trials is…", "Relative frequency (empirical) probability", ["Classical probability", "Subjective probability", "Conditional probability"],
                     "It is the proportion of trials in which the event occurred."),
                    ("A bag has 3 red and 5 blue balls. P(red) is…", "3/8", ["3/5", "5/8", "1/3"],
                     "3 favourable out of 8 equally likely outcomes."),
                    ("P(A) = 0.2. The odds in favour of A are…", "1 : 4", ["1 : 5", "4 : 1", "2 : 10"],
                     "0.2 : 0.8 = 1 : 4."),
                ],
                "Where in your work do people quote probabilities that are really subjective judgements?",
                ["Classical: favourable ÷ total.", "Relative frequency: observed proportion.", "Subjective: belief.", "Odds in favour = P(A) : P(not A)."],
                "Count it, observe it, or judge it.",
            ),
        ),
        concept(
            "laws-of-probability-and-bayes", "Addition, multiplication and Bayes’ theorem",
            why("A factory buys the same part from two suppliers. A defective part turns up on the line. Which supplier most likely made it? Answering needs the rules for combining probabilities."),
            defn("The addition law gives the probability that at least one of two events occurs, the multiplication law gives the probability that both occur, and Bayes’ theorem revises a probability in the light of new evidence.",
                 "The addition law states that P(A ∪ B) = P(A) + P(B) − P(A ∩ B), the last term being zero for mutually exclusive events; the multiplication law states that P(A ∩ B) = P(A) × P(B | A), which reduces to P(A) × P(B) for independent events. Bayes’ theorem gives the revised (posterior) probability of an event Aₖ, one of a set of mutually exclusive and exhaustive events, after evidence D is observed: P(Aₖ | D) = P(Aₖ)P(D | Aₖ) ÷ Σ P(Aᵢ)P(D | Aᵢ)."),
            b("Addition.", "From a pack of 52 cards, P(king or heart) = 4/52 + 13/52 − 1/52 = 16/52 = <b>4/13</b>. The king of hearts is subtracted once because it was counted twice."),
            b("Multiplication.", "Two independent machines each work with probability 0.9. P(both work) = 0.9 × 0.9 = 0.81."),
            b("Bayes.", "Machine A makes 60% of output with 2% defective; B makes 40% with 5% defective."),
            table("Bayes’ theorem for a defective part", ["Machine", "P(machine)", "P(defect | machine)", "P(both)", "P(machine | defect)"], [
                ["A", "0.60", "0.02", "0.012", f"{0.012 / pd:.3f}"],
                ["B", "0.40", "0.05", "0.020", f"{0.020 / pd:.3f}"],
                ["<b>Total</b>", "1.00", "", f"<b>{pd:.3f}</b>", "1.000"],
            ]),
            p("Though A makes more parts, a defective one is more likely (62.5%) to come from B."),
            mix("Don’t confuse mutually exclusive with independent.", "Mutually exclusive events cannot happen together, so P(A ∩ B) = 0. Independent events can happen together; one just does not change the chance of the other."),
            b("Where it breaks.", "Assuming independence where it does not hold (for example, defaults of firms in the same industry during a recession) badly understates joint risks."),
            b("For exams.", "For mutually exclusive events, P(A ∪ B) = P(A) + P(B). Conditional probability P(B | A) = P(A ∩ B) ÷ P(A). Bayes revises prior probabilities into posterior probabilities."),
            cue("Or: add and remove the overlap. And: multiply. After evidence: Bayes."),
            deeper(
                b("Base rates.", "A test is 99% accurate for a disease that 1 in 1,000 people have. A positive result still means only about a 9% chance of having it, because false positives from the 999 healthy people outnumber true positives. Bayes guards against ignoring the base rate."),
                b("A decision.", "Supplier B is cheaper but has the higher defect rate. Using the table, what share of your defects would disappear if you dropped B?"),
            ),
            lesson=L(
                "Combining probabilities, and updating them.",
                ("A makes 60% of parts (2% defective), B makes 40% (5% defective). A part is defective. Is it more likely from A?",
                 ("Yes, A makes more parts", "B’s higher defect rate outweighs its smaller share. Bayes gives 62.5% for B."),
                 ("No, from B", "Right. P(B | defect) = 0.020 ÷ 0.032 = 0.625.")),
                "P(A ∪ B) = P(A) + P(B) − P(A ∩ B). P(A ∩ B) = P(A)P(B | A); for independent events P(A)P(B). Bayes: P(A | D) = P(A)P(D | A) ÷ Σ P(Aᵢ)P(D | Aᵢ).",
                [
                    ("P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. P(A ∪ B) is…", "0.7", ["0.9", "0.2", "1.1"],
                     "0.5 + 0.4 − 0.2 = 0.7."),
                    ("Two independent events with P(A) = 0.3 and P(B) = 0.5. P(both) is…", "0.15", ["0.8", "0.2", "0.65"],
                     "Independent: multiply, 0.3 × 0.5 = 0.15."),
                    ("Bayes’ theorem is used to find…", "Revised (posterior) probabilities after new evidence", ["The mean of a distribution", "The probability of mutually exclusive events only", "Odds against an event"],
                     "It turns prior probabilities into posterior ones."),
                ],
                "Think of a decision where new evidence should have changed your estimate of a chance. Did it?",
                ["Addition: P(A) + P(B) − P(A ∩ B).", "Multiplication: P(A)P(B | A).", "Mutually exclusive ≠ independent.", "Bayes: prior → posterior."],
                "Or adds, and multiplies, evidence updates.",
            ),
        ),
        concept(
            "binomial-poisson-and-normal", "Binomial, Poisson and normal distributions",
            why("A call centre wants to know how often more than five calls arrive in a minute. A quality inspector asks how many of 20 bulbs will be faulty. A packing line wants the share of packets under 490 g. Each question fits a standard distribution."),
            defn("A probability distribution shows the probabilities with which a random variable takes its possible values; the binomial and Poisson distributions count events, while the normal distribution describes measurements that cluster symmetrically around a mean.",
                 "The binomial distribution is the discrete distribution of the number of successes in n independent trials with a constant probability of success p: P(X = x) = ⁿCₓ pˣ qⁿ⁻ˣ, with mean np and variance npq (q = 1 − p); the Poisson distribution is the discrete distribution of the number of occurrences of a rare event in a fixed interval of time or space: P(X = x) = e^(−m) mˣ ÷ x!, with mean = variance = m. The normal distribution is the continuous, symmetric, bell-shaped distribution defined by its mean μ and standard deviation σ, which the transformation Z = (X − μ) ÷ σ converts to the standard normal distribution N(0, 1)."),
            table("Three distributions", ["", "Binomial", "Poisson", "Normal"], [
                ["Type", "Discrete", "Discrete", "Continuous"],
                ["Use", "Fixed n trials, success or failure", "Rare events in a fixed time or space", "Measurements that cluster round a mean"],
                ["Parameters", "n, p", "m (mean)", "μ, σ"],
                ["Mean, variance", "np, npq", "m, m", "μ, σ²"],
                ["Example", "Faulty bulbs in a box of 20", "Calls per minute", "Packet weights"],
            ]),
            b("Binomial from its moments.", f"A binomial has mean 40 and SD 6. Variance npq = 36, so q = 36 ÷ 40 = {q:.1f}, p = {p_:.1f}, and n = 40 ÷ 0.1 = <b>{n:.0f}</b>."),
            b("Poisson.", f"Calls arrive at 2 a minute on average. P(no call in a minute) = e⁻² = {p0:.4f}."),
            b("Normal.", f"Packet weights have μ = 500 g and σ = 100 g. For 650 g, Z = (650 − 500) ÷ 100 = {z}."),
            bell,
            mix("Don’t use the binomial when trials are not independent.", "Drawing without replacement from a small batch changes p each time. The binomial assumes a constant p across independent trials."),
            b("Where it breaks.", "Many business variables (incomes, losses, returns in a crash) have fatter tails than the normal, so extreme events happen more often than the bell curve suggests."),
            b("For exams.", "Binomial: mean &gt; variance. Poisson: mean = variance; it is the limit of the binomial as n → ∞ and p → 0 with np fixed. Normal: mean = median = mode; total area = 1."),
            cue("Count successes: binomial. Count rare events: Poisson. Measure: normal."),
            deeper(
                b("Normal approximation.", "For large n with np and nq both above about 5, a binomial can be approximated by a normal with μ = np and σ = √npq, which simplifies calculations."),
                b("A decision.", "A packing line has μ = 500 g and σ = 5 g. The law forbids packets under 490 g. What share of packets break the law, and what would you change: the mean or the spread?"),
            ),
            lesson=L(
                "Standard shapes for counts and measurements.",
                ("A binomial distribution has mean 40 and SD 6. Can you find n?",
                 ("No, not enough data", "Mean np = 40 and variance npq = 36 give q = 0.9, p = 0.1 and n = 400."),
                 ("Yes, n = 400", "Right. q = 36 ÷ 40 = 0.9, p = 0.1, n = 40 ÷ 0.1.")),
                "Binomial: mean np, variance npq. Poisson: mean = variance = m; rare events. Normal: symmetric bell curve; Z = (X − μ) ÷ σ; 68–95–99.7 rule.",
                [
                    ("In which distribution are the mean and variance equal?", "Poisson", ["Binomial", "Normal", "Uniform"],
                     "For a Poisson distribution, mean = variance = m."),
                    ("A binomial has n = 100 and p = 0.2. Its variance is…", "16", ["20", "4", "80"],
                     "npq = 100 × 0.2 × 0.8 = 16. 20 is the mean; 4 is the SD."),
                    ("μ = 60, σ = 8. The Z-score of 72 is…", "1.5", ["12", "0.67", "9"],
                     "(72 − 60) ÷ 8 = 1.5."),
                ],
                "Which of these three distributions best describes something you deal with at work, and why?",
                ["Binomial: n trials, mean np, var npq.", "Poisson: rare events, mean = var = m.", "Normal: Z = (X − μ) ÷ σ; 68–95–99.7.", "Poisson is binomial’s limit as n → ∞, p → 0."],
                "Successes, rare events, measurements.",
            ),
        ),
    ],
)

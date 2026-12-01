import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "primary-and-secondary-data",
    name: "Primary and secondary data, and how to collect them",
    intro: "Collecting data yourself or using what exists.",
    before: {
      q: "A firm uses census tables to size its market. Is that primary data?",
      choices: [
        { label: "Yes, it is official data", reveal: "It was collected by the government for its own purposes, so for the firm it is secondary." },
        { label: "No, secondary", reveal: "Right. Someone else collected it for another purpose." },
      ],
    },
    lead: "Primary data: first-hand, fits the purpose, costly. Secondary: existing, cheap, may not fit. Collect primary data by observation, interview, questionnaire, survey, case study or experiment.",
    check: [
      ask("A question that allows only “yes” or “no” is…", "Dichotomous", ["Polytomous", "Open-ended", "Ordinal"], "Dichotomous questions have two answer choices."),
      ask("Workers improve output simply because they know they are being observed. This is the…", "Hawthorne effect", ["Halo effect", "Placebo effect", "Pygmalion effect"], "It is named after the Western Electric studies at the Hawthorne Works."),
      ask("Which is a secondary data source for an Indian company?", "RBI’s published statistics", ["A survey of its own customers", "Interviews with its dealers", "Observation in its stores"], "RBI data were collected by someone else for another purpose."),
    ],
    lens: [
      { pairing: 0, adds: "Good answers come from preparation and from clear questions asked one at a time.", differs: "The Upaniṣad records seekers putting questions to a teacher. Primary data is collected first-hand for a purpose, and secondary data is taken from existing sources, so the link is a reading." },
    ],
    reflect: "Recall a survey you were asked to fill in. Was any question leading or asking two things at once?",
    summary: {
      points: [
        "Primary: first-hand; secondary: already collected.",
        "Observation: structured/unstructured, overt/covert, participant.",
        "Question types: dichotomous, polytomous, ordinal, open-ended.",
        "Hawthorne effect: behaviour changes when observed.",
      ],
      memory: "Make it or borrow it, then check it.",
    },
  },
  {
    blockId: "sampling-methods",
    name: "Population, sample and sampling methods",
    intro: "Learning about the whole from a part.",
    before: {
      q: "A survey interviews shoppers at one mall. Is it a random sample of city residents?",
      choices: [
        { label: "Yes, anyone could come", reveal: "Only people who visit that mall had any chance. It is a convenience sample." },
        { label: "No, it is convenience", reveal: "Right. Many residents had no chance of selection." },
      ],
    },
    lead: "Population: the whole; sample: the part. Parameter: population measure; statistic: sample measure. Probability sampling: simple random, systematic, stratified, cluster, multi-stage. Non-probability: convenience, judgement, quota, snowball.",
    check: [
      ask("Dividing a population into homogeneous groups and sampling randomly from each is…", "Stratified sampling", ["Cluster sampling", "Quota sampling", "Systematic sampling"], "Strata are similar inside; every stratum is sampled."),
      ask("A sample of 100 is to be drawn systematically from 2,000 units. The interval is…", "20", ["100", "200", "2,100"], "k = 2,000 ÷ 100 = 20."),
      ask("A measure calculated from the whole population is a…", "Parameter", ["Statistic", "Sample", "Sampling frame"], "Parameters describe populations; statistics describe samples."),
    ],
    lens: [
      { pairing: 1, adds: "Where units share one nature, a small part can reveal the whole.", differs: "Uddālaka makes a philosophical point about the essence of things. Sampling methods choose units at random or by design so that a sample represents a varied population, so the link is a reading." },
    ],
    reflect: "For a study you might do, what would be your sampling frame, and who would it miss?",
    summary: {
      points: [
        "Parameter (population) vs statistic (sample).",
        "Probability: random, systematic, stratified, cluster, multi-stage.",
        "Non-probability: convenience, judgement, quota, snowball.",
        "Strata: all sampled; clusters: some chosen.",
      ],
      memory: "Known chance for all, or the researcher’s choice.",
    },
  },
  {
    blockId: "sampling-and-non-sampling-errors",
    name: "Sampling and non-sampling errors",
    intro: "Errors of chance and errors of method.",
    before: {
      q: "A biased survey method is used on 10,000 people instead of 1,000. Does the bias shrink?",
      choices: [
        { label: "Yes, more data", reveal: "A larger sample reduces chance error only; the bias stays." },
        { label: "No, it stays", reveal: "Right. Bias is a non-sampling error." },
      ],
    },
    lead: "Sampling error: chance difference between statistic and parameter; falls as n grows; zero in a census. Non-sampling error: frame, non-response, measurement, processing; present in censuses too. SEM = σ ÷ √n.",
    check: [
      ask("Which error is present in a complete census as well as in a sample survey?", "Non-sampling error", ["Sampling error", "Standard error of the mean", "Random sampling error only"], "A census has no sampling error but can still have recording and response errors."),
      ask("σ = 20 and n = 100. The standard error of the mean is…", "2", ["0.2", "20", "200"], "20 ÷ √100 = 2."),
      ask("To halve the standard error of the mean, the sample size must be…", "Multiplied by 4", ["Doubled", "Halved", "Multiplied by 2.5"], "SEM falls with √n, so n must rise fourfold."),
    ],
    lens: [],
    reflect: "Which non-sampling error would worry you most in a survey of small-business owners, and how would you reduce it?",
    summary: {
      points: [
        "Sampling error: chance; falls with n; none in census.",
        "Non-sampling: frame, non-response, bias, recording.",
        "SEM = σ ÷ √n.",
        "Bigger samples don’t cure bias.",
      ],
      memory: "Size fixes chance, not mistakes.",
    },
  },
];

export default lessons;

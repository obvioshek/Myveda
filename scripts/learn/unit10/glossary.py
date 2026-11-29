"""Unit 10 glossary: which chapter each source term belongs to, and corrections."""

CHAPTERS = {
    "entrepreneurship-and-the-entrepreneur": ["Adaptability", "Calculated Risk-Taking", "Career Risk", "Entrepreneur", "Entrepreneurship",
                                              "Execution", "Financial Risk", "Innovator", "LMRC Entrepreneurial Traits", "Lifestyle", "Mindset",
                                              "Organizational Skills", "Organizer", "Personal Risk", "Problem Solver", "Psychological Risk",
                                              "Relationships", "Risk Bearer", "Social Image Risk", "Vision"],
    "types-of-entrepreneurs": ["Adoptive Entrepreneur", "Advisor", "Analyst", "Artiste", "Cognitive Entrepreneur", "Commercial Entrepreneurs",
                               "Copreneurs", "Danhof's Classification", "Drone Entrepreneur", "Dual Entrepreneurs", "Empirical Entrepreneur",
                               "Fabian Entrepreneur", "Fireball", "Hard Worker", "Healer", "Hero", "Idealist", "Improver",
                               "Innovative Entrepreneur", "Juggler", "Optimizer", "Rational Entrepreneur", "Social Entrepreneurs", "Superstar",
                               "Sustainer", "Types of Entrepreneurs (Personality-based)", "Ultrapreneurs", "Visionary"],
    "theories-of-entrepreneurship": ["Hagen's Theory of Entrepreneurship", "Schumpeterian View"],
    "intrapreneurship": ["Creator", "Dedicated Funding", "Dispersed Funding", "Doer", "Entrepreneurial Spirit", "Evaluation and Scaling",
                         "Google's 20% Time", "Implementer", "Initiative", "Intrapreneur", "Intrapreneurship", "Intrapreneurship Process",
                         "Organizational Ownership", "Persuasion", "Pioneers of Intrapreneurship", "Problem Identification", "Project Development",
                         "Resilience", "Resource Authority", "Resource Mobilization", "Risk Appetite", "Wolcott and Lippitz Models"],
    "women-and-rural-entrepreneurship": ["Agro and Food-based Industries", "ASPIRE", "Bharatiya Mahila Bank Loan", "Cent Kalyani Scheme",
                                         "CGTMSE", "Chemical-based Industries", "Cooperatives", "Engineering and Energy-based Industries",
                                         "Financial Barriers", "Forest-based Industries", "Group Entrepreneurship", "Individual Entrepreneurship",
                                         "KVIC", "KVIC Categories of Rural Industries", "Mahila Udyam Nidhi", "Mineral-based Industries",
                                         "MUDRA Yojana", "NGOs, VOs and CBOs", "Personal and Educational Constraints", "PMEGP",
                                         "Prominent Women Entrepreneurs in India", "Rural Entrepreneurship", "Self Help Groups (SHGs)", "SFURTI",
                                         "Social Barriers", "Textiles and Services Industries", "TREAD Scheme",
                                         "Women Entrepreneur (Government of India Definition)", "Women Entrepreneurship",
                                         "Women Entrepreneurship Platform (WEP)", "RWED"],
    "innovation-in-business": ["Brainstorming", "Breakthrough Innovation", "Business Innovation Cycle", "Business Model Innovation",
                               "Closed Innovation", "Corporate Innovation", "Disruptive Innovation", "Group Sketching", "Idea Generation",
                               "Idea Screening", "Identifying Business Opportunities", "Incremental Innovation", "Innovation", "Invention",
                               "Marketing Innovation", "Mind Mapping", "Open Innovation", "Process Innovation", "Product Innovation",
                               "Radical Innovation", "Reverse Brainstorming", "Six Thinking Hats", "Social Innovation", "Storyboarding",
                               "Technical Innovation", "Value Innovation", "Word Banks"],
    "business-plan-and-feasibility": ["Barriers and Regulations", "Company Description", "Competitive Analysis", "Competitor Analysis",
                                      "Current Market Analysis", "Demand–Supply Analysis", "Demand–Supply Forecasting",
                                      "Environmental Impact Assessment (EIA)", "Feasibility Analysis", "Feasibility vs Marketing Plan",
                                      "Financial Projections", "Funding Request", "Management and Organization", "Manpower Planning",
                                      "Manufacturing Technology", "Market Analysis", "Market Feasibility", "Market Share Estimation",
                                      "Market Size and Growth", "Marketing Plan", "Plant and Machinery", "Plant Layout", "Pricing and Gross Margin",
                                      "Products and Services", "Sales Strategy", "SWOT Analysis", "Target Market and Segmentation",
                                      "Technical Feasibility", "Business Plan", "Executive Summary", "Location and Site"],
    "msmes-and-industrial-sickness": ["Ancillary Industries", "CLCSS", "Closure / Liquidation", "Grievance Redressal", "Incubation Scheme",
                                      "Industrial Sickness", "Manufacturing Industries", "MSMED Act, 2006", "MSMEs", "NCEUS",
                                      "Quality Management Standards (QMS)", "RBI Criteria for Sickness (Historical)", "Rehabilitation",
                                      "Service Industries", "Udyam Registration", "WASME", "Zero Defect Zero Effect (ZED)", "RSBDC"],
    "institutional-finance-for-small-industries": ["Asset Management Companies (AMCs)", "Brokerage Firms", "Commercial and Cooperative Banks",
                                                   "ECGC", "EXIM Bank", "ICICI", "IDBI", "IFCI", "Institutional Finance", "Insurance Companies", "Mutual Funds",
                                                   "NABARD", "NBFCs", "NSIC", "Regional Rural Banks (RRBs)", "SIDBI",
                                                   "State Financial Corporations (SFCs)", "State Industrial Development Corporations (SIDCs)"],
}
_WHERE = {t: s for s, ts in CHAPTERS.items() for t in ts}

DROP = {"LMROP", "Prominent Women Entrepreneurs in India", "Types of Entrepreneurs (Personality-based)", "Feasibility vs Marketing Plan"}
ADD = [
    ("Need for Achievement (n-Ach)", "David McClelland’s concept: a strong drive to excel and meet challenging goals, which he linked to entrepreneurial behaviour."),
    ("Creative Destruction", "Schumpeter’s term for the way new products and firms replace old ones, driving economic development."),
    ("Stand-Up India", "A 2016 scheme for bank loans of ₹10 lakh to ₹1 crore to women and SC/ST entrepreneurs for new enterprises."),
    ("Opportunist, Enabler, Advocate and Producer", "Wolcott and Lippitz’s four models of corporate entrepreneurship, formed by combining focused or diffused ownership with dedicated or ad hoc resources."),
]
_WHERE.update({"Need for Achievement (n-Ach)": "theories-of-entrepreneurship", "Creative Destruction": "theories-of-entrepreneurship",
               "Stand-Up India": "women-and-rural-entrepreneurship", "Opportunist, Enabler, Advocate and Producer": "intrapreneurship"})
RENAME = {"Danhof's Classification": "Danhof’s Classification", "Hagen's Theory of Entrepreneurship": "Hagen’s Theory of Entrepreneurship",
          "Google's 20% Time": "Google’s 20% Time", "Innovation": "Innovation (in business)", "Invention": "Invention (in business)",
          "Organizer": "Organiser", "Organizational Ownership": "Organisational Ownership", "Organizational Skills": "Organisational Skills",
          "Optimizer": "Optimiser", "Resource Mobilization": "Resource Mobilisation", "Management and Organization": "Management and Organisation",
          "Execution": "Execution (entrepreneurial trait)", "Lifestyle": "Lifestyle (entrepreneurial trait)", "Vision": "Vision (success factor)",
          "Mindset": "Mindset (entrepreneurial trait)", "Adaptability": "Adaptability (entrepreneurial trait)",
          "Brainstorming": "Brainstorming (idea generation)", "SWOT Analysis": "SWOT Analysis (competitor analysis)"}
for k, v in RENAME.items():
    if k in _WHERE:
        _WHERE[v] = _WHERE[k]

FIX = {
    "Bharatiya Mahila Bank Loan": "Business loans for women from the Bharatiya Mahila Bank, set up in 2013 and merged into the State Bank of India in 2017.",
    "MUDRA Yojana": "A 2015 scheme of collateral-free micro-loans: Shishu up to ₹50,000, Kishor ₹50,000–₹5 lakh, Tarun ₹5–10 lakh, and Tarun Plus up to ₹20 lakh for repeat borrowers.",
    "MSMEs": "Micro, small and medium enterprises, classified under the MSMED Act, 2006 by investment and turnover (from 2025: micro up to ₹2.5 crore and ₹10 crore).",
    "RBI Criteria for Sickness (Historical)": "Older criteria for a sick small unit: running for at least two years, a loan overdue for over a year, and net worth eroded by 50% or more.",
    "CLCSS": "Credit Linked Capital Subsidy Scheme, which gave small units a capital subsidy to upgrade their technology.",
    "ICICI": "Industrial Credit and Investment Corporation of India, set up in 1955 to finance private industry; it became ICICI Bank in 2002.",
    "IDBI": "Industrial Development Bank of India, formed in 1964 for industrial term finance and refinance; it later became a commercial bank.",
    "IFCI": "Industrial Finance Corporation of India, set up in 1948, India’s first development finance institution for industry.",
    "Hagen’s Theory of Entrepreneurship": "Everett Hagen’s view that a group that loses status respect, feeling its efforts are not valued, may over generations turn to innovation and entrepreneurship.",
    "Pioneers of Intrapreneurship": "Gifford Pinchot III and Elizabeth Pinchot, who coined and popularised the idea of intrapreneurship.",
    "Wolcott and Lippitz Models": "Four models of corporate entrepreneurship (opportunist, enabler, advocate, producer) based on ownership (focused or diffused) and resources (dedicated or ad hoc).",
    "Women Entrepreneur (Government of India Definition)": "An older definition: an enterprise owned by women with at least 51% of the capital and giving at least 51% of its jobs to women. The employment condition is contested.",
    "Ancillary Industries": "Small units that supply parts or machinery to larger firms, traditionally selling at least half of their output to parent units.",
}


def place(term, d):
    return _WHERE.get(term)

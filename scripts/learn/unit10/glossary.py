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
    ("Need for Achievement (n-Ach)", "A motive, identified by David McClelland, consisting of a strong drive to excel and meet challenging goals, which he linked to entrepreneurial behaviour."),
    ("Creative Destruction", "Schumpeter's term for the process by which innovations displace existing products, methods and firms, destroying old economic structures while creating new ones and so driving development."),
    ("Stand-Up India", "A 2016 scheme facilitating bank loans of ₹10 lakh to ₹1 crore to women and SC/ST entrepreneurs for setting up new enterprises."),
    ("Opportunist, Enabler, Advocate and Producer", "The four models of corporate entrepreneurship identified by Wolcott and Lippitz, formed by combining focused or diffused organisational ownership with dedicated or ad hoc resource authority."),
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
    "Bharatiya Mahila Bank Loan": "Business loans for women offered by the Bharatiya Mahila Bank, a public-sector bank for women set up in 2013 and merged into the State Bank of India in 2017.",
    "MUDRA Yojana": "A 2015 scheme of collateral-free micro-loans in tiers: Shishu up to ₹50,000, Kishor ₹50,000–₹5 lakh, Tarun ₹5–10 lakh, and Tarun Plus up to ₹20 lakh for repeat borrowers.",
    "MSMEs": "Manufacturing and service enterprises classified under the MSMED Act, 2006 as micro, small or medium by investment and turnover (from 2025, micro: up to ₹2.5 crore and ₹10 crore).",
    "RBI Criteria for Sickness (Historical)": "Older criteria for a sick small unit: in production for at least two years, and either a loan overdue for over a year or net worth eroded by 50% or more.",
    "CLCSS": "A government scheme (Credit Linked Capital Subsidy Scheme) that gave small enterprises a capital subsidy on institutional loans taken to upgrade their technology.",
    "ICICI": "A development financial institution (Industrial Credit and Investment Corporation of India) set up in 1955 to finance private industry, which merged into ICICI Bank in 2002.",
    "IDBI": "A development financial institution (Industrial Development Bank of India) formed in 1964 to provide term finance and refinance to industry, later converted into a commercial bank.",
    "IFCI": "India's first development financial institution for industry (Industrial Finance Corporation of India), set up in 1948 to provide medium- and long-term industrial finance.",
    "Hagen’s Theory of Entrepreneurship": "A theory, proposed by Everett Hagen, holding that a social group whose status respect is withdrawn may, over several generations, develop innovative personalities that turn to entrepreneurship.",
    "Pioneers of Intrapreneurship": "The writers Gifford Pinchot III and Elizabeth Pinchot, who introduced the idea of the intrapreneur, or intra-corporate entrepreneur, and popularised it in the management literature.",
    "Wolcott and Lippitz Models": "Four models of corporate entrepreneurship (opportunist, enabler, advocate and producer) defined by focused or diffused ownership and dedicated or ad hoc resource authority.",
    "Women Entrepreneur (Government of India Definition)": "An older official definition of a women's enterprise: one owned and controlled by women holding at least 51% of the capital and giving at least 51% of its employment to women.",
    "Ancillary Industries": "Small industrial units that make parts, components or sub-assemblies for larger parent firms, traditionally supplying at least half of their output to one or more such firms.",
}


def place(term, d):
    return _WHERE.get(term)

"""Unit 9 glossary: which chapter each source term belongs to, and corrections."""

CHAPTERS = {
    "international-business": ["ASEAN", "Contract Production", "Cultural Environment", "Domestic Companies", "Economic Environment",
                               "Global Companies", "Globalization Drivers", "Hofstede's Dimensions", "International Business",
                               "International Companies", "Internationalisation", "Invisible Trade", "Licensing and Franchising",
                               "Merchandise Trade", "Multinational Corporations (MNCs)", "Political Environment", "Privatisation",
                               "Service Trade", "Technological Environment", "Transnational Companies (TNCs)"],
    "international-trade-theories": ["Absolute Advantage", "Comparative Advantage", "Country Similarity Theory", "Economies of Scale",
                                     "Experience Curve", "Factor Conditions", "Firm Strategy, Structure and Rivalry", "First-mover Advantage",
                                     "Global Strategic Rivalry Theory", "Government Intervention in Trade", "Heckscher–Ohlin Model",
                                     "Infant Industry Protection", "Intra-industry Trade", "Leontief Paradox", "Mercantilism", "New Trade Theory",
                                     "Opportunity Cost", "Porter's National Competitive Advantage (Diamond Model)", "Price–Specie Flow Doctrine",
                                     "Product Life Cycle Theory", "Related and Supporting Industries", "Tariff"],
    "balance-of-payments": ["Accommodating Transactions", "Autonomous Transactions", "Balance of Payments (BoP)", "Balance of Trade (BOT)",
                            "BoP Deficit", "BoP Surplus", "Capital Account", "Capital Inflows", "Currency Depreciation", "Current Account",
                            "Cyclical Disequilibrium", "Demonstration Effect", "Depreciation vs Devaluation", "Devaluation",
                            "Disequilibrium (BoP)", "Equilibrium (BoP)", "Exchange Controls", "Exchange Rate Regime",
                            "Exchange-rate Disequilibrium", "Export Promotion", "Financial Account", "Floating Exchange Rate", "Hard Peg",
                            "Import Controls", "Long-run Disequilibrium", "Merged Currency", "Quota (Import)", "Short-run Disequilibrium",
                            "Soft Peg", "Structural Disequilibrium"],
    "foreign-direct-investment": ["Conglomerate FDI", "Eclectic Paradigm (OLI)", "Efficiency-seeking FDI", "Foreign Direct Investment (FDI)",
                                  "Foreign Portfolio Investment (FPI)", "Greenfield Investment", "Horizontal FDI", "Internalisation Advantage",
                                  "Internalisation Theory", "Inward FDI", "Joint Venture", "Location Advantage", "Market Imperfection Theory",
                                  "Market-seeking FDI", "Mergers and Acquisitions", "Network Approach", "OECD 10% Benchmark", "Outward FDI",
                                  "Ownership Advantage", "Resource-seeking FDI", "Strategic-asset-seeking FDI", "Transaction Cost Approach",
                                  "Uppsala Model", "Vertical FDI"],
    "export-import-procedures": ["Bill of Entry", "Bill of Lading", "CIF (Cost, Insurance and Freight)", "Certificate of Origin",
                                 "Commercial Invoice", "Consular Invoice", "Customs Clearance", "Directorate General of Foreign Trade (DGFT)",
                                 "Documents against Payment (D/P)", "Duty Drawback", "Export Incentives", "Export Licence",
                                 "FOB (Free on Board)", "Foreign Trade (Development and Regulation) Act, 1992", "Import Export Code (IEC)",
                                 "Import Licence", "Inspection Certificate", "Insurance Certificate", "Letter of Credit (LC)", "Mate's Receipt",
                                 "Packing List", "Pre-shipment Finance", "Pro Forma Invoice", "Shipping Bill"],
    "world-trade-organization": ["Agreement on Agriculture (AoA)", "Amber Box", "Anti-dumping Duty", "Bali Package (2013)", "Blue Box",
                                 "Dispute Settlement Body (DSB)", "Doha Declaration (2001)", "Domestic Support", "Dumping", "Export Competition",
                                 "GATS", "GATT (1947)", "General Council", "Geographical Indication (GI)", "Green Box", "Havana Charter",
                                 "Marrakesh Agreement", "Ministerial Conference", "Persistent Dumping", "Predatory Dumping", "Reverse Dumping",
                                 "Specialised Councils (WTO)", "Sporadic Dumping", "Trade Facilitation Agreement (TFA)",
                                 "Trade Policy Review Body (TPRB)", "TRIMs", "TRIPS", "Uruguay Round", "World Trade Organization (WTO)"],
    "imf-world-bank-and-unctad": ["Bretton Woods", "Conditionality", "Currency Basket", "Extended Fund Facility (EFF)",
                                  "Generalised System of Preferences (GSP)", "IBRD", "ICSID", "IDA", "IFC", "IMF Quota", "IMFC",
                                  "International Monetary Fund (IMF)", "Multilateral Investment Guarantee Agency (MIGA)", "SBA (Stand-By Arrangement)",
                                  "SDR (Special Drawing Right)", "Structural Adjustment Programmes (SAPs)", "Trade and Development Board",
                                  "UNCTAD", "World Bank Group"],
    "management-information-systems": ["Artificial Intelligence (AI)", "Big Data", "Communication-driven DSS", "Data-driven DSS",
                                       "Decision Support System (DSS)", "Document-driven DSS", "Enterprise Resource Planning (ERP)",
                                       "Executive Information System (EIS)", "Knowledge-driven DSS", "Management Information System (MIS)",
                                       "Management Levels and Decision Types", "Model-driven DSS", "Transaction Processing System (TPS)",
                                       "Vs of Big Data"],
    "data-warehousing-and-knowledge-management": ["Customer Segmentation", "Data Mining", "Data Warehouse", "Diffusion", "ETL Process",
                                                  "Explicit Knowledge", "Innovation", "Invention", "Knowledge Management (KM)",
                                                  "Minimum Viable Product (MVP)", "Operational Database", "Sentiment Analysis", "Tacit Knowledge",
                                                  "Technological Change"],
}
_WHERE = {t: s for s, ts in CHAPTERS.items() for t in ts}

DROP = set()
ADD = [
    ("Most-favoured-nation (MFN) Treatment", "The WTO principle that a trade advantage given to one member must be given to all members."),
    ("National Treatment", "The WTO principle that imported goods, once inside a country, must be treated no worse than locally made goods."),
    ("Impossible Trinity", "A country cannot have a fixed exchange rate, free capital movement and an independent monetary policy all at once."),
    ("Documents against Acceptance (D/A)", "A payment term under which shipping documents are released when the importer accepts a bill of exchange payable at a later date."),
]
_WHERE.update({"Most-favoured-nation (MFN) Treatment": "world-trade-organization", "National Treatment": "world-trade-organization",
               "Impossible Trinity": "balance-of-payments", "Documents against Acceptance (D/A)": "export-import-procedures"})
RENAME = {"Communication- driven DSS": "Communication-driven DSS", "Strategic-asset- seeking FDI": "Strategic-asset-seeking FDI",
          "Hofstede's Dimensions": "Hofstede’s Dimensions", "Mate's Receipt": "Mate’s Receipt",
          "Porter's National Competitive Advantage (Diamond Model)": "Porter’s National Competitive Advantage (Diamond Model)",
          "Mergers and Acquisitions": "Mergers and Acquisitions (as an FDI route)", "Innovation": "Innovation (technological change)",
          "Invention": "Invention (technological change)", "Opportunity Cost": "Opportunity Cost (in trade theory)",
          "Economies of Scale": "Economies of Scale (in trade theory)", "Tariff": "Tariff (import duty)", "Current Account": "Current Account (balance of payments)"}
for k, v in RENAME.items():
    if k in _WHERE:
        _WHERE[v] = _WHERE[k]

FIX = {
    "Porter’s National Competitive Advantage (Diamond Model)": "Michael Porter’s 1990 theory that national competitiveness rests on factor conditions, demand conditions, related and supporting industries, and firm strategy, structure and rivalry.",
    "Vs of Big Data": "The features that define big data: volume, velocity, variety and veracity, with value often added.",
    "Conglomerate FDI": "Investment abroad in a business unrelated to the investor’s existing business at home, usually to diversify.",
    "International Companies": "Firms that extend home-country products and know-how to foreign markets with little adaptation, keeping key decisions at headquarters.",
    "Multinational Corporations (MNCs)": "In Bartlett and Ghoshal’s sense, firms whose fairly independent national subsidiaries adapt products and strategies to each local market (multi-domestic).",
    "Global Companies": "Firms that sell standardised products worldwide with central control, treating the world as one market, as Coca-Cola largely does.",
    "Transnational Companies (TNCs)": "Firms that seek global efficiency and local responsiveness at once, sharing knowledge across a network of units.",
    "Big Data": "Data sets too large, fast-moving or varied for traditional tools, analysed to find patterns and insights.",
    "Management Levels and Decision Types": "Operational managers take structured (routine) decisions, tactical managers semi-structured ones, and strategic managers unstructured ones.",
    "International Monetary Fund (IMF)": "The body planned at Bretton Woods (1944), set up in 1945 and operating from 1947 in Washington, D.C., to promote monetary stability and give temporary BoP support.",
    "World Bank Group": "Five institutions (IBRD, IDA, IFC, MIGA, ICSID), founded from 1944 and based in Washington, D.C., that finance development and poverty reduction.",
    "World Trade Organization (WTO)": "The permanent body, set up in 1995 in Geneva, that sets rules for trade in goods, services and intellectual property and settles disputes between members.",
    "UNCTAD": "The UN Conference on Trade and Development, set up in 1964 in Geneva, which works on trade, investment and development for developing countries.",
    "Artificial Intelligence (AI)": "Software that performs tasks needing human-like intelligence, such as learning, prediction and decision-making.",
    "Foreign Direct Investment (FDI)": "Cross-border investment that gives a lasting interest and significant influence over an enterprise abroad, usually 10% or more of voting power.",
    "Foreign Portfolio Investment (FPI)": "Investment in foreign shares, bonds and funds without management control; more liquid and more volatile than FDI.",
}


def place(term, d):
    return _WHERE.get(term)

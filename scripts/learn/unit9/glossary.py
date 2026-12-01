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
    ("Most-favoured-nation (MFN) Treatment", "The WTO non-discrimination principle requiring that any trade advantage a member grants to one country be extended immediately and unconditionally to all other members."),
    ("National Treatment", "The WTO non-discrimination principle requiring that imported goods, services and intellectual property, once inside a market, be treated no less favourably than their domestic equivalents."),
    ("Impossible Trinity", "The proposition that a country cannot simultaneously maintain a fixed exchange rate, free movement of capital and an independent monetary policy, and must give up at least one."),
    ("Documents against Acceptance (D/A)", "A documentary collection term under which the shipping documents are released to the importer on acceptance of a bill of exchange payable at a future date."),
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
    "Porter’s National Competitive Advantage (Diamond Model)": "Michael Porter's 1990 theory that a nation's competitive advantage in an industry rests on factor conditions, demand conditions, related and supporting industries, and firm strategy, structure and rivalry.",
    "Vs of Big Data": "The characteristics used to define big data: volume, velocity and variety, together with veracity and, often, value.",
    "Conglomerate FDI": "Foreign direct investment in a business unrelated to the investor's existing activities at home, usually undertaken to diversify risk or enter new industries.",
    "International Companies": "Firms that exploit home-country products and know-how in foreign markets with little local adaptation, keeping key decisions and innovation at headquarters.",
    "Multinational Corporations (MNCs)": "In Bartlett and Ghoshal's sense, firms whose largely independent national subsidiaries adapt products and strategies to each local market, giving priority to local responsiveness (a multi-domestic strategy).",
    "Global Companies": "Firms that treat the world as a single market, selling largely standardised products worldwide under centralised control in order to maximise global efficiency.",
    "Transnational Companies (TNCs)": "Firms that pursue global efficiency, local responsiveness and worldwide learning at the same time, through an integrated network of interdependent units that share knowledge.",
    "Big Data": "Data sets so large, fast-moving or varied that conventional database tools cannot capture, store and analyse them, so specialised methods are used to extract patterns and insights.",
    "Management Levels and Decision Types": "The classification linking management levels to decision types: operational managers make structured decisions, tactical managers semi-structured ones and strategic managers unstructured ones.",
    "International Monetary Fund (IMF)": "An intergovernmental institution, conceived at Bretton Woods in 1944 and based in Washington, D.C., that promotes international monetary co-operation and lends to members with balance-of-payments difficulties.",
    "World Bank Group": "A family of five international institutions (IBRD, IDA, IFC, MIGA and ICSID), based in Washington, D.C., that provide finance, guarantees, insurance and advice for development and poverty reduction.",
    "World Trade Organization (WTO)": "The permanent intergovernmental organisation, established in 1995 and based in Geneva, that administers multilateral trade rules on goods, services and intellectual property and settles disputes between members.",
    "UNCTAD": "The United Nations Conference on Trade and Development, a permanent UN intergovernmental body established in 1964 and based in Geneva, that works on trade, investment and development for developing countries.",
    "Artificial Intelligence (AI)": "The branch of computing concerned with systems that perform tasks normally requiring human intelligence, such as learning from data, recognising patterns, making predictions and supporting or automating decisions.",
    "Foreign Direct Investment (FDI)": "Cross-border investment by which an investor acquires a lasting interest in, and significant influence over the management of, an enterprise abroad, conventionally 10% or more of voting power.",
    "Foreign Portfolio Investment (FPI)": "Cross-border investment in foreign shares, bonds and fund units that confers no management control; it is more liquid and more volatile than FDI.",
}


def place(term, d):
    return _WHERE.get(term)

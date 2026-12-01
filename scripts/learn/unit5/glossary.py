"""Unit 5 glossary: which chapter each source term belongs to, and corrections.

glossary-source.json holds the glossary as extracted from the unit's PDF.
"""

CHAPTERS = {
    "time-value-of-money": ["Time Preference for Money (TPM)", "Time Value of Money (TVM)", "Investment Opportunity", "Inflation",
                            "Uncertainty of the Future", "Personal Consumption", "Return", "Simple Return", "Compound Return",
                            "Nominal Return", "Real Return", "Risk-Free Return", "Risk Premium"],
    "valuation-of-bonds-and-shares": ["Bond Valuation", "Premium Bond", "Discount Bond", "Dividend Discount Model (DDM)",
                                      "Price-Earnings (P/E) Ratio Method", "Net Asset Value (NAV) Method", "Comparable Company Analysis (CCA)",
                                      "Discounted Cash Flow (DCF)"],
    "risk-and-return": ["Beta (β)", "Capital Asset Pricing Model (CAPM)", "Diversification", "Risk-Return Trade-Off",
                        "Standard Deviation", "Systematic Risk", "Credit Risk", "Liquidity Risk"],
    "capital-budgeting": ["Accounting Rate of Return (ARR)", "Capital Budgeting Techniques", "Discounted Payback Period",
                          "Internal Rate of Return (IRR)", "Net Present Value (NPV)", "Payback Period (PBP)", "Profitability Index (PI)"],
    "dividend-decisions": ["Bird-in-the-Hand Theory", "Dividend Decisions", "Interim Dividend", "Liquidating Dividend",
                           "Modigliani & Miller (M-M) Irrelevance Theory"],
    "working-capital-management": ["ABC Analysis", "Baumol's Model of Cash Management", "Economic Order Quantity (EOQ)", "Float Management",
                                   "Gross Working Capital", "Just-In-Time (JIT)", "Net Working Capital", "Permanent (Regular) Working Capital",
                                   "Reorder Level", "Safety Stock", "Temporary Working Capital", "Working Capital"],
    "derivatives": ["American Option", "Arbitrage", "Black-Scholes Pricing Model", "Call Option", "Derivatives", "European Option",
                    "Futures Contract", "Hedging", "Options", "Put Option", "Speculating", "Swaps"],
    "mergers-and-acquisitions": ["Asset-Based Valuation", "Cultural Misfit", "Due Diligence", "Employee Resistance", "Horizontal Merger",
                                 "Mergers and Acquisitions (M&A)", "Overvaluation", "Post-Merger Integration", "Regulatory Issues",
                                 "Reverse Merger", "Synergy", "Vertical Merger"],
    "international-financial-management": ["Economic Exposure", "Fixed Rate (Exchange Rate)", "Floating Rate (Exchange Rate)",
                                           "Foreign Exchange (Forex) Market", "Forward Rate", "International Financial Management (IFM)",
                                           "Spot Rate", "Transaction Exposure", "Translation Exposure"],
}
_WHERE = {t: s for s, ts in CHAPTERS.items() for t in ts}

DROP = set()
ADD = []
RENAME = {"Inflation": "Inflation (as a reason for time preference)", "Black-Scholes Pricing Model": "Black–Scholes Pricing Model"}
_WHERE.update({RENAME[k]: _WHERE[k] for k in RENAME})

FIX = {
    "Employee Resistance": "A post-merger risk in which uncertainty about jobs and changes in roles cause unrest and low morale among staff, often leading key employees to leave.",
    "Net Asset Value (NAV) Method": "A share valuation method that divides net assets (total assets less total liabilities) by the number of equity shares, suited to property, investment and other asset-heavy firms.",
    "Price-Earnings (P/E) Ratio Method": "A share valuation method that prices a share as its earnings per share multiplied by a suitable P/E ratio, usually taken from similar firms.",
    "Black–Scholes Pricing Model": "A model (1973) that gives the theoretical price of a European option on a non-dividend-paying share from the share price, strike price, risk-free rate, time to expiry and volatility.",
    "Floating Rate (Exchange Rate)": "An exchange rate determined by supply and demand in the foreign exchange market; under a managed float, as in India, the central bank intervenes to curb sharp swings.",
    "Bird-in-the-Hand Theory": "A dividend relevance theory, associated with Myron Gordon and John Lintner, holding that risk-averse investors value certain current dividends above uncertain future capital gains, so a higher payout raises share value.",
    "Credit Risk": "The risk that a borrower or bond issuer will fail to pay interest or repay principal in full and on time, causing a loss to the lender or investor.",
    "Inflation (as a reason for time preference)": "A reason for time preference for money: a rise in the general price level reduces the purchasing power of a fixed sum, so future money buys less than the same sum today.",
}


def place(term, d):
    return _WHERE.get(term)

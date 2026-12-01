from h import *

# Ricardo's numbers: labour hours for one unit
port = {"wine": 80, "cloth": 90}
eng = {"wine": 120, "cloth": 100}
oc_port_wine = port["wine"] / port["cloth"]
oc_eng_wine = eng["wine"] / eng["cloth"]
close(oc_port_wine, 0.889, 0.001)
close(oc_eng_wine, 1.2)
assert oc_port_wine < oc_eng_wine
# Cars and trucks: output from the same resources
a_cars, a_trucks, b_cars, b_trucks = 30, 6, 35, 21
assert a_cars / a_trucks == 5 and abs(b_cars / b_trucks - 5 / 3) < 1e-9
assert b_cars > a_cars and b_trucks > a_trucks

CHAPTER = chapter(
    "international-trade-theories", "Theories of International Trade",
    "Why countries trade and what they trade: from mercantilism and comparative advantage to factor endowments, the product life cycle, new trade theory and Porter’s diamond.",
    "ib",
    [
        concept(
            "classical-trade-theories", "Mercantilism, absolute and comparative advantage",
            why("Portugal can make both wine and cloth with less labour than England. Should Portugal trade with England at all? David Ricardo’s surprising answer still shapes trade policy two centuries later."),
            defn("Mercantilism treated trade as a means of piling up gold and silver through an export surplus, whereas the classical theories hold that countries gain by specialising in the goods they produce relatively most efficiently and trading for the rest.",
                 "Mercantilism (16th to 18th centuries) is the doctrine that national wealth consists of gold and silver, so a nation should maximise exports and minimise imports to secure a trade surplus. In the classical theories, Adam Smith's absolute advantage (1776) holds that a country should specialise in goods it can produce with fewer resources than other countries, and David Ricardo's comparative advantage (1817) holds that both countries gain when each specialises in the good with the lower opportunity cost, even if one country has an absolute advantage in both goods."),
            table("Ricardo’s example: hours of labour for one unit", ["", "Wine", "Cloth", "Cost of wine in cloth"], [
                ["Portugal", "80", "90", f"{oc_port_wine:.2f}"],
                ["England", "120", "100", f"{oc_eng_wine:.2f}"],
            ]),
            p("Portugal is better at both (absolute advantage in both), but its edge is greater in wine. Wine costs Portugal 0.89 units of cloth and England 1.2. So Portugal specialises in wine and England in cloth, and both can consume more than if each made both goods."),
            p("David Hume’s <b>price–specie flow</b> argument undermined mercantilism: a trade surplus brings in gold, raising prices at home until exports fall and the surplus disappears."),
            p("<b>Two textbook examples.</b> Absolute advantage: Ghana needs 10 units of resources for a tonne of cocoa and 20 for a tonne of rice; South Korea needs 40 and 10. Ghana should grow cocoa and Korea rice, and both gain. Comparative advantage: with the same resources, country A makes 30 cars or 6 trucks and country B 35 cars or 21 trucks. B is better at both, but a truck costs B only 1.67 cars against A’s 5, so B makes trucks and A makes cars."),
            p("Mercantilist tools included tariffs, subsidies and laws such as England’s Navigation Act of 1651, with colonies serving as sources of raw materials and markets for finished goods. Besides treating trade as zero-sum, it ignored productivity, skills and technology as sources of wealth."),
            mix("Don’t confuse absolute with comparative advantage.", "Absolute advantage compares how many resources each country uses. Comparative advantage compares opportunity costs. Trade can benefit both sides even when one country is better at everything."),
            b("Where it breaks.", "The models assume two countries, two goods, labour as the only cost, full employment and no transport costs. Real specialisation can create losers within each country."),
            b("For exams.", "Mercantilism: trade as a zero-sum game. Smith: absolute advantage. Ricardo: comparative advantage, based on opportunity cost."),
            cue("Do what you do relatively best, and trade for the rest."),
            deeper(
                b("Neo-mercantilism.", "Policies that chase trade surpluses through subsidies and undervalued currencies are sometimes called neo-mercantilist. They can provoke retaliation."),
                b("A decision.", "A country is less efficient than its neighbours at everything. Can it still gain from trade? Explain using opportunity cost."),
            ),
            lesson=L(
                "Gains from specialising in what you do relatively best.",
                ("Portugal makes both wine and cloth more cheaply than England. Should it trade?",
                 ("No, it is better at both", "Ricardo showed both gain if each specialises where its relative advantage is greatest."),
                 ("Yes, comparative advantage", "Right. Portugal specialises in wine, England in cloth.")),
                "Mercantilism: maximise exports, hoard gold; trade is zero-sum. Smith: absolute advantage. Ricardo: comparative advantage, based on lower opportunity cost.",
                [
                    ("Specialising in goods with the lowest opportunity cost is…", "Comparative advantage", ["Absolute advantage", "Mercantilism", "Factor endowment"],
                     "Ricardo’s principle compares opportunity costs."),
                    ("Which doctrine viewed trade as a zero-sum game aimed at accumulating gold?", "Mercantilism", ["Comparative advantage", "New trade theory", "Product life cycle theory"],
                     "Mercantilists thought one nation’s gain was another’s loss."),
                    ("Country A needs 2 hours for rice and 4 for cloth; B needs 3 and 9. A should specialise in…", "Cloth", ["Rice", "Both", "Neither"],
                     "Cloth costs A 2 units of rice but B 3; A’s comparative advantage is in cloth, though it is better at both."),
                ],
                "Does India’s trade pattern follow comparative advantage? Pick one export to argue it.",
                ["Mercantilism: exports good, imports bad, gold is wealth.", "Hume: price–specie flow.", "Smith: absolute advantage.", "Ricardo: comparative advantage."],
                "Relatively best, not absolutely best.",
            ),
        ),
        concept(
            "factor-endowment-and-product-life-cycle", "Factor endowments, Leontief and the product life cycle",
            why("India exports labour-intensive garments and imports capital-intensive aircraft. Bangladesh does the same. Germany does the opposite. Is it simply what each country has plenty of?"),
            defn("These theories explain trade by the factors of production a country has in relative abundance, by the way a product's place of manufacture shifts as the product matures, and by similarities in demand between countries.",
                 "The Heckscher–Ohlin theory holds that a country exports goods that use its relatively abundant factors of production intensively and imports goods that use its relatively scarce factors intensively; the Leontief paradox (1953) is the finding that the capital-abundant United States exported relatively labour-intensive goods, contrary to this prediction. Vernon's product life cycle theory (1966) holds that production moves from the innovating country to lower-cost countries as a product matures and becomes standardised, and Linder's country similarity theory (1961) holds that countries with similar per capita incomes trade similar manufactured goods with one another."),
            table("Four theories at a glance", ["Theory", "Explains trade by", "Example"], [
                ["Heckscher–Ohlin", "Relative abundance of labour, capital or land", "Labour-rich India exports garments"],
                ["Leontief paradox", "A test of H–O that failed for the US", "US exports were less capital-intensive than its imports"],
                ["Product life cycle (Vernon)", "Stage of the product: new, maturing, standardised", "Televisions: invented in the US, later made in Asia"],
                ["Country similarity (Linder)", "Similar incomes and tastes", "Germany and France trading cars (intra-industry trade)"],
            ]),
            p("Further examples: personal computers were pioneered in the US in the 1970s and are now made mostly in Asia and Mexico (Vernon); Japan exports Toyotas to Germany and imports Mercedes cars (Linder). H–O rests on a 2×2×2 model (two countries, two factors, two goods) with identical technology and perfect competition. The product life cycle fits developed-country innovators best, and Linder’s theory fits branded, differentiated goods."),
            mix("Don’t read the Leontief paradox as proof that H–O is wrong.", "Later work explained much of it: US labour was highly skilled (rich in human capital), and land and natural resources mattered too."),
            b("Where it breaks.", "H–O cannot explain why similar countries trade so much in similar goods; that needed Linder and new trade theory. Global supply chains blur the product life cycle."),
            b("For exams.", "H–O = factor endowment theory. Leontief tested it with US data. Vernon’s stages: new, maturing, standardised. Linder explains intra-industry trade."),
            cue("Export what you have plenty of; production moves as products age."),
            deeper(
                b("Stolper–Samuelson.", "An extension of H–O: trade raises the real return to a country’s abundant factor and lowers it for the scarce one. It helps explain why some groups oppose trade."),
                b("A decision.", "A new medical device is invented in India. Using Vernon, where would you expect it to be made in 15 years, and why?"),
            ),
            lesson=L(
                "What a country has, and where products are made as they age.",
                ("The US, rich in capital, was found to export labour-intensive goods. Whose theory did this challenge?",
                 ("Ricardo’s", "Ricardo’s model uses only labour productivity. The finding challenged Heckscher–Ohlin."),
                 ("Heckscher–Ohlin’s", "Right. That is the Leontief paradox.")),
                "H–O: export goods using abundant factors. Leontief paradox: US exports were labour-intensive. Vernon’s PLC: production shifts to low-cost countries as products standardise. Linder: similar countries trade similar goods.",
                [
                    ("Which theory says countries export goods that use their abundant factors intensively?", "Heckscher–Ohlin", ["Product life cycle", "Mercantilism", "Absolute advantage"],
                     "It is the factor endowment theory."),
                    ("The product life cycle theory of trade was put forward by…", "Raymond Vernon", ["Wassily Leontief", "Staffan Linder", "Paul Krugman"],
                     "Vernon described new, maturing and standardised stages."),
                    ("Two-way trade in similar cars between Germany and France is best explained by…", "Country similarity theory", ["Absolute advantage", "Mercantilism", "Heckscher–Ohlin"],
                     "Linder: similar incomes create similar demand, and intra-industry trade."),
                ],
                "Think of a product that moved from rich countries to cheaper ones over your lifetime. Does Vernon’s theory fit?",
                ["H–O: factor endowments.", "Leontief paradox: US exports labour-intensive.", "Vernon: new → maturing → standardised.", "Linder: intra-industry trade."],
                "Abundance, ageing, similarity.",
            ),
        ),
        concept(
            "modern-trade-theories", "New trade theory, Porter’s diamond and trade policy",
            why("Two aircraft makers, Boeing and Airbus, dominate the world. No country has a natural endowment for aircraft. Scale, early entry and government support explain more than factor abundance."),
            defn("Modern trade theories explain trade by economies of scale and early entry, by the strategies of rival global firms, and by the home-country conditions that make some industries internationally competitive.",
                 "New trade theory, associated with Paul Krugman, holds that where economies of scale are large relative to world demand, first-mover advantages allow a few firms, and the countries in which they are based, to dominate world production of a product; global strategic rivalry theory (Krugman and Lancaster) holds that firms compete globally by building entry barriers such as intellectual property, R&amp;D, economies of scale and the experience curve. Porter's diamond (1990) holds that a nation's competitive advantage in an industry rests on factor conditions, demand conditions, related and supporting industries, and firm strategy, structure and rivalry, with government and chance as external influences."),
            table("Porter’s diamond", ["Element", "Meaning", "Example"], [
                ["Factor conditions", "Skilled labour, infrastructure, specialised inputs", "Bengaluru’s engineering talent"],
                ["Demand conditions", "Sophisticated, demanding home buyers", "Japanese consumers and electronics"],
                ["Related and supporting industries", "Strong suppliers and linked industries nearby", "Tiruppur’s knitwear cluster"],
                ["Firm strategy, structure and rivalry", "Intense domestic competition", "Rivalry among Indian IT firms"],
                ["Government and chance", "Policy and unforeseen events that shape the four", "The Y2K demand surge for Indian IT"],
            ]),
            b("Government intervention.", "Governments use tariffs, quotas, subsidies and local-content rules to protect jobs, strategic industries and <b>infant industries</b> (new industries shielded until they can compete). The risks are retaliation, higher prices for consumers and protected firms that never grow up."),
            table("Trade theories compared", ["Theory", "Core idea", "Example", "Main limitation"], [["Mercantilism", "Exports good, imports bad", "Colonial trade", "Zero-sum view"], ["Absolute advantage", "Specialise where most efficient", "Ghana cocoa, Korea rice", "Ignores comparative advantage"], ["Comparative advantage", "Specialise by opportunity cost", "Cars and trucks", "Labour only; too simple"], ["Heckscher–Ohlin", "Factor endowments", "Indian textiles, US aircraft", "Leontief paradox"], ["Product life cycle", "Production moves as products mature", "PCs, smartphones", "Not every product follows it"], ["Country similarity", "Similar countries trade more", "Japan–Germany cars", "Mainly branded goods"], ["Global strategic rivalry", "Firms build entry barriers", "Boeing (R&amp;D, patents), Coca-Cola (trade secrets)", "Ignores social costs"], ["New trade theory", "Scale, first move, networks", "Nokia in early mobiles; Tesla in electric cars", "Favours monopolies; poor countries lack scale"], ["Porter’s diamond", "Innovation, rivalry, demand, clusters", "US software, German car clusters", "Underplays foreign demand"], ["Government intervention", "Protect jobs and infant industries", "Tariffs, incentives for FDI", "Trade wars, inefficiency, higher prices"]]),
            mix("Don’t say Porter’s diamond explains trade by natural resources.", "Porter stresses created advantages (skills, rivalry, clusters, demanding customers) more than inherited ones."),
            b("Where it breaks.", "New trade theory can justify picking winners, which governments often do badly. The diamond describes successful clusters better than it predicts new ones."),
            b("For exams.", "Krugman: economies of scale, first-mover advantage, network effects. Porter (1990): four elements plus government and chance. Infant industry argument: temporary protection."),
            cue("Scale, first move and clusters beat endowments."),
            deeper(
                b("Strategic trade policy.", "If only one or two firms can profit in a market, a subsidy that helps the home firm move first can shift profits from abroad. The Boeing–Airbus subsidy disputes at the WTO lasted decades."),
                b("A decision.", "India wants a semiconductor industry. Using the diamond, which elements are strong, which weak, and what would you do first?"),
            ),
            lesson=L(
                "Scale, strategy and clusters in trade.",
                ("Is the Boeing–Airbus duopoly explained by natural endowments?",
                 ("Yes, factor abundance", "No country has a natural endowment for aircraft. Scale and first-mover advantage explain it."),
                 ("No, by scale and early entry", "Right. That is new trade theory.")),
                "New trade theory (Krugman): scale, first-mover, network effects. Global strategic rivalry: entry barriers. Porter’s diamond: factor conditions, demand conditions, related industries, firm strategy and rivalry, plus government and chance.",
                [
                    ("Which is NOT one of the four elements of Porter’s diamond?", "Exchange-rate regime", ["Factor conditions", "Demand conditions", "Related and supporting industries"],
                     "The four are factor conditions, demand conditions, related and supporting industries, and firm strategy, structure and rivalry."),
                    ("New trade theory is associated with…", "Paul Krugman", ["Adam Smith", "Raymond Vernon", "Eli Heckscher"],
                     "Krugman stressed economies of scale and first-mover advantage."),
                    ("Protecting a new domestic industry until it can compete is the…", "Infant industry argument", ["Leontief paradox", "Price–specie flow", "Demonstration effect"],
                     "It justifies temporary protection, not permanent shelter."),
                ],
                "Pick an Indian industry cluster. Which corners of Porter’s diamond make it strong?",
                ["Krugman: scale, first-mover, networks.", "Global strategic rivalry: R&D, patents, scale barriers.", "Porter: four elements + government + chance.", "Infant industry: temporary protection."],
                "Scale, first move, clusters.",
            ),
        ),
    ],
)

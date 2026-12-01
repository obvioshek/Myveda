from h import *

factors = [("Labour availability", 0.30, 80, 60), ("Nearness to market", 0.25, 70, 90), ("Land cost", 0.20, 60, 80), ("Infrastructure", 0.25, 85, 70)]
assert abs(sum(w for _, w, _, _ in factors) - 1) < 1e-9
sa = sum(w * a for _, w, a, _ in factors)
sb = sum(w * b for _, w, _, b in factors)
close(sa, 74.75)
close(sb, 74.0)
# break-even location
be = (5_00_000 - 3_00_000) / (50 - 30)
assert be == 10_000
# centre of gravity
pts = [((20, 40), 300), ((60, 80), 200), ((80, 20), 500)]
W = sum(w for _, w in pts)
cx = sum(x * w for (x, _), w in pts) / W
cy = sum(y * w for (_, y), w in pts) / W
close(cx, 58)
close(cy, 38)

CHAPTER = chapter(
    "facility-location-and-layout", "Facility Location and Layout",
    "Where to put a plant or outlet and how to arrange what is inside it: location factors and methods, and the main kinds of layout.",
    "operations",
    [
        concept(
            "facility-location", "Facility location",
            why("A biscuit maker wants a new plant to serve western India. Pune has skilled labour; a town in Gujarat has cheaper land and a tax holiday; a site near Nashik is closer to wheat supplies. The choice will shape its costs for decades."),
            defn("Facility location is the long-term decision about where to place a plant, warehouse, office or outlet.",
                 "Facility location is the strategic, long-term decision on the geographic site of a plant, warehouse or service outlet, which fixes much of a firm’s cost structure, service level and access to markets, materials and labour. Methods for evaluating sites include factor rating, the load-distance method, the centre of gravity method and locational break-even analysis."),
            p("Factors: nearness to raw materials and to customers, labour availability and skills, land and building costs, infrastructure (power, water, roads, ports), government policy and incentives (such as special economic zones and free trade zones), clustering with similar firms, and environmental rules and community acceptance."),
            table("Factor rating for two sites", ["Factor", "Weight", "Site A score", "Site B score"],
                  [[f, f"{w:.2f}", str(a), str(b)] for f, w, a, b in factors]
                  + [["<b>Weighted total</b>", "1.00", f"<b>{sa:.2f}</b>", f"<b>{sb:.2f}</b>"]]),
            p("Site A wins narrowly. A close result tells the manager to look harder at the factors that cannot be scored."),
            b("Locational break-even.", f"Site X has fixed costs of ₹3,00,000 and variable cost ₹50 a unit; site Y ₹5,00,000 and ₹30. Costs are equal at (5,00,000 − 3,00,000) ÷ (50 − 30) = <b>{be:,.0f} units</b>. Below that volume X is cheaper; above it, Y."),
            b("Centre of gravity.", f"Markets at (20, 40), (60, 80) and (80, 20) need 300, 200 and 500 tonnes. The weighted average location is x = {cx:.0f}, y = {cy:.0f}: a starting point for the search for a warehouse site."),
            p("A location must also suit the machinery (space to install, maintain and upgrade it) and give good links to suppliers, distributors and retailers. In the load-distance method, distance may be straight-line (Euclidean) or rectilinear (city-block, along a street grid). Break-even analysis also checks the volume at which a site’s total costs equal revenue."),
            mix("Don’t confuse location with site.", "Location is the broad area (a city or region); the site is the particular plot of land within it."),
            b("Where it breaks.", "Weights in factor rating are subjective, and the centre of gravity ignores roads and terrain. The methods narrow the choice; they do not make it."),
            b("For exams.", "Factor rating (qualitative and quantitative factors, weighted); load-distance (minimise Σ load × distance); centre of gravity; break-even (compares cost lines of sites)."),
            cue("Weigh the factors, then check the costs."),
            deeper(
                b("Free trade zones and SEZs.", "These zones offer duty-free import of inputs and tax relief to export-oriented units, and fewer procedures. They attract firms whose costs are dominated by imported inputs and exports."),
                b("A decision.", "Expected volume is 8,000 units in year 1, rising to 15,000 by year 3. Using the break-even above, which site would you choose?"),
            ),
            lesson=L(
                "Choosing where to put a facility.",
                ("Site X has lower fixed costs but higher variable costs than site Y. Is X always cheaper?",
                 ("Yes, lower fixed costs", "Only at low volumes. Above the break-even volume, Y’s lower variable cost wins."),
                 ("No, it depends on volume", "Right. Compare the two cost lines at the expected volume.")),
                "Location is a long-term, strategic decision. Factors: materials, markets, labour, land, infrastructure, policy, environment. Methods: factor rating, load-distance, centre of gravity, break-even.",
                [
                    ("Assigning weights to location factors and scoring each site is the…", "Factor rating method", ["Centre of gravity method", "Load-distance method", "Johnson’s rule"],
                     "Weighted scores combine qualitative and quantitative factors."),
                    ("Site P: FC ₹4 lakh, VC ₹40; site Q: FC ₹6 lakh, VC ₹30. Costs are equal at…", "20,000 units", ["10,000 units", "2,00,000 units", "60,000 units"],
                     "(6,00,000 − 4,00,000) ÷ (40 − 30) = 20,000."),
                    ("The broad area chosen for a plant, as distinct from the plot, is the…", "Location", ["Site", "Layout", "Capacity"],
                     "Location is the city or region; site is the specific land."),
                ],
                "Which location factor would matter most for a cold-storage warehouse, and why?",
                ["Factors: materials, market, labour, land, infrastructure, policy.", "Factor rating, load-distance, centre of gravity, break-even.", "Location ≠ site."],
                "Weigh it, cost it, then visit it.",
            ),
        ),
        concept(
            "facility-layout", "Facility layout",
            why("In a small engineering workshop, a part travels 400 metres between machines before it is finished. Rearranging the same machines could cut that to 60 metres, along with the waiting, handling and damage."),
            defn("Facility layout is the arrangement of machines, workstations and storage within a facility so that work flows smoothly and safely.",
                 "Facility layout is the physical arrangement of departments, equipment, workstations and storage space within a facility, designed to achieve an efficient flow of materials, people and information. Its main types are the process (functional), product (line), fixed-position and cellular (group technology) layouts, and combined (hybrid) layouts mix features of these."),
            table("Kinds of layout", ["Layout", "Arrangement", "Suits", "Example"], [
                ["Process (functional)", "Similar machines grouped together", "Low volume, high variety", "Hospital departments, machine shops"],
                ["Product (line)", "Machines in the sequence of operations", "High volume, standard products", "Car assembly line"],
                ["Fixed-position", "The product stays; workers and equipment come to it", "Large or immovable products", "Shipbuilding, construction"],
                ["Cellular (group technology)", "Cells of different machines for families of similar parts", "Medium volume and variety", "Precision component makers"],
            ]),
            b("Line balancing.", "In a product layout, work is split across stations so each takes about the same time. If one station takes 6 minutes and the rest 4, the whole line runs at 6 minutes a unit and the others sit idle; regrouping tasks removes the bottleneck."),
            p("Good layouts use space well, keep handling short, are safe, avoid bottlenecks and allow for growth. Planners use scaled templates or 2D and 3D models to test arrangements."),
            p("<b>Objectives of a good layout</b>: use space well with little needless movement, keep work safe and comfortable, avoid bottlenecks, allow easy extension, and maximise capacity by smoothing the flow of materials and people. <b>Factors</b>: fit with strategy and growth plans, enough space now and later, safety, and consistency with policies such as lean or sustainability. Plant layout is the overall arrangement of a factory, often starting with the building itself; a combined (hybrid) layout mixes product and process layouts for several products that share some steps."),
            mix("Don’t pick a product layout for a varied, low-volume mix.", "A line is efficient only when products are standard and volumes high. For varied jobs it becomes rigid and idle."),
            b("Where it breaks.", "Product layouts stop entirely if one machine breaks down; process layouts carry more work-in-progress and longer flow times."),
            b("For exams.", "Process layout = flexibility; product layout = efficiency and low handling cost; fixed position = bulky products; cellular = a mix of both."),
            cue("Group by function for variety; line up by sequence for volume."),
            deeper(
                b("Service layouts.", "Supermarkets place staples at the back so shoppers pass other goods; banks separate quick transactions from advisory desks. Layout shapes customer behaviour as well as cost."),
                b("A decision.", "A clinic is moving from walk-in general practice to day surgery with a fixed sequence of steps. Should its layout change, and how?"),
            ),
            lesson=L(
                "Arranging the inside of a facility.",
                ("A car plant arranges machines in the order the car is built. Which layout is this?",
                 ("Process layout", "A process layout groups similar machines; this follows the product’s sequence."),
                 ("Product (line) layout", "Right. Machines follow the order of operations.")),
                "Process layout: by function, for variety. Product layout: by sequence, for volume. Fixed-position: product stays put. Cellular: cells for part families. Line balancing evens out station times.",
                [
                    ("Shipbuilding typically uses a…", "Fixed-position layout", ["Product layout", "Process layout", "Cellular layout"],
                     "The ship is too large to move; workers and equipment come to it."),
                    ("A hospital grouping X-ray, laboratory and surgery in separate departments uses a…", "Process (functional) layout", ["Product layout", "Fixed-position layout", "Line layout"],
                     "Similar functions are grouped together."),
                    ("Distributing tasks evenly across assembly stations to remove bottlenecks is…", "Line balancing", ["Benchmarking", "Sequencing", "Load-distance analysis"],
                     "It makes station times as equal as possible."),
                ],
                "Sketch the layout of a canteen or shop you know. Which type is it, and where are its bottlenecks?",
                ["Process: flexible, high handling.", "Product: efficient, rigid.", "Fixed-position: bulky products.", "Cellular: part families; line balancing for lines."],
                "Function for variety; sequence for volume.",
            ),
        ),
    ],
)

from h import *

prod = 4800 / 3200
assert prod == 1.5

CHAPTER = chapter(
    "operations-management", "Operations Management",
    "How organisations turn inputs into goods and services: the transformation process, kinds of production system, and the main decisions operations managers make.",
    "operations",
    [
        concept(
            "transformation-process", "Operations and the transformation process",
            why("A hospital, a car plant and a bank branch look nothing alike. Yet each takes in people, materials and information, does something to them, and sends out something more valuable. Managing that conversion is operations management."),
            defn("Operations management runs the process that turns inputs into the goods and services customers want, efficiently and to the right quality.",
                 "Operations management is the design, operation and improvement of the systems that create and deliver an organisation’s products and services. It manages the transformation of inputs (materials, labour, capital, information, technology) into outputs, with feedback for control."),
            flow(["Inputs|men, materials, money", "Transformation|value is added", "Outputs|goods, services"],
                 "The transformation process: inputs are transformed into outputs, with feedback for control",
                 "Every operation converts inputs to outputs; feedback from customers and measurement controls the process."),
            table("Kinds of production system", ["System", "Volume and variety", "Example"], [
                ["Job (project) production", "One-off, highly customised", "A bridge, a wedding, custom furniture"],
                ["Batch production", "Moderate volume, several products in lots", "Bakery, pharmaceutical batches"],
                ["Mass (line) production", "High volume, standard products", "Two-wheeler assembly line"],
                ["Continuous (process) production", "Very high volume, non-stop flow", "Oil refinery, cement, sugar"],
            ]),
            b("Productivity.", f"Productivity = outputs ÷ inputs. A tailoring unit producing 4,800 shirts with 3,200 labour hours has labour productivity of {prod} shirts an hour."),
            mix("Don’t confuse productivity with production.", "Production is how much is made; productivity is how much is made per unit of input. Output can rise while productivity falls if inputs rise faster."),
            b("Where it breaks.", "Services differ from goods: they are intangible, produced and consumed together, cannot be stored, and the customer is often part of the process. Factory methods need adapting."),
            b("For exams.", "Objectives of OM: right quality, right quantity, right time, right cost (plus flexibility). OM is judged above all by customer satisfaction with cost efficiency."),
            cue("Inputs in, value added, outputs out."),
            deeper(
                b("The product–process matrix.", "Hayes and Wheelwright matched product volume to process type: low-volume, high-variety products suit job shops; high-volume standard products suit lines and continuous flow. Firms off the diagonal often struggle."),
                b("A decision.", "A furniture maker that has done custom orders wants to sell a standard sofa range online. What changes in its production system would it need?"),
            ),
            lesson=L(
                "Turning inputs into goods and services.",
                ("A bank branch makes nothing physical. Does it have operations to manage?",
                 ("No, it is a service", "Services also transform inputs (staff, systems, customer requests) into outputs (completed transactions)."),
                 ("Yes, it transforms inputs", "Right. Every organisation has a transformation process.")),
                "OM manages the transformation of inputs into outputs. Production systems: job, batch, mass, continuous. Productivity = outputs ÷ inputs.",
                [
                    ("An oil refinery that runs non-stop on a standard product uses…", "Continuous production", ["Job production", "Batch production", "Project production"],
                     "Very high volume and a non-stop flow mark continuous production."),
                    ("A unit makes 2,000 units with 500 labour hours. Labour productivity is…", "4 units an hour", ["0.25 units an hour", "2,500 units", "1,500 units"],
                     "2,000 ÷ 500 = 4 units an hour."),
                    ("Building a single custom bridge is an example of…", "Job (project) production", ["Mass production", "Batch production", "Continuous production"],
                     "It is a one-off, customised output."),
                ],
                "Describe the transformation process in an organisation you know: what goes in, what happens, what comes out?",
                ["Inputs → transformation → outputs, with feedback.", "Job, batch, mass, continuous.", "Productivity = outputs ÷ inputs.", "Services: intangible, perishable, customer present."],
                "In, transformed, out.",
            ),
        ),
        concept(
            "decision-areas-in-operations", "Decisions operations managers make",
            why("A new electric-scooter maker must decide whether to compete on price or on design, whether to make batteries or buy them, where to build, how big, and how to keep quality high. These choices fall into a few recurring areas."),
            defn("Operations decisions range from long-term choices about how to compete to day-to-day choices about schedules and stock.",
                 "Operations decisions are commonly grouped into five areas: strategic (how operations support competitive priorities), process (how the product is made, make or buy, automation), quality (standards, control and improvement), capacity, location and layout, and operational (scheduling, inventory, supply chain and workforce)."),
            table("Five decision areas", ["Area", "Typical questions", "Time horizon"], [
                ["Strategic", "Compete on cost, quality, speed or flexibility?", "Long"],
                ["Process", "What technology? Make or buy? How much automation?", "Long"],
                ["Quality", "What standards? How to control and improve?", "Long to medium"],
                ["Capacity, location, layout", "How much capacity, where, arranged how?", "Long to medium"],
                ["Operational", "What to make this week, how much stock, which supplier?", "Short"],
            ]),
            p("Supporting activities include <b>product design</b> (what customers need, at a cost that can be made), <b>forecasting</b> of demand, and <b>supply chain management</b>, which coordinates suppliers, production, warehouses and distribution."),
            mix("Don’t treat cost as the only competitive priority.", "Firms also compete on quality, speed of delivery, dependability and flexibility. Trying to lead on all at once usually leads on none."),
            b("Where it breaks.", "Decisions interact: a cheap location can raise logistics costs; a highly automated process can make the firm less flexible."),
            b("For exams.", "Long-term (strategic) decisions: product, process, location, layout, capacity. Short-term (operational) decisions: scheduling, inventory control, maintenance."),
            cue("Compete, make, check, place, run."),
            deeper(
                b("Trade-offs.", "Skinner’s idea of the focused factory: a plant that tries to be cheapest and most flexible at once does neither well. Focus each operation on the priority its market values most."),
                b("A decision.", "The scooter maker can buy batteries from an established supplier or build its own plant. What would make you choose to make rather than buy?"),
            ),
            lesson=L(
                "The recurring choices in running operations.",
                ("Is deciding where to build a factory a short-term operational decision?",
                 ("Yes, it is about operations", "Location ties up capital for years; it is a long-term decision."),
                 ("No, it is long-term", "Right. Location, capacity and process are long-term.")),
                "Five areas: strategic, process, quality, capacity/location/layout, operational. Supported by product design, forecasting and supply chain management.",
                [
                    ("Choosing between making a component in-house and buying it is a…", "Process decision", ["Quality decision", "Scheduling decision", "Marketing decision"],
                     "Make-or-buy is part of designing how the product is made."),
                    ("Which is a short-term operational decision?", "Deciding this week’s production schedule", ["Choosing a plant location", "Selecting the production technology", "Setting long-term capacity"],
                     "Scheduling is day-to-day; the others commit the firm for years."),
                    ("Coordinating suppliers, production, warehousing and distribution is…", "Supply chain management", ["Line balancing", "Benchmarking", "Job evaluation"],
                     "SCM manages the flow from suppliers to customers."),
                ],
                "Which competitive priority does a business you know lead on: cost, quality, speed or flexibility? How does its operation show it?",
                ["Strategic, process, quality, capacity/location/layout, operational.", "Supported by design, forecasting, SCM.", "Priorities: cost, quality, speed, dependability, flexibility."],
                "Compete, make, check, place, run.",
            ),
        ),
    ],
)

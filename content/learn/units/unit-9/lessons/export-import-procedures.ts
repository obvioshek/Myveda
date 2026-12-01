import { ask, type Lesson } from "@/content/learn/lesson-kit";

const lessons: Lesson[] = [
  {
    blockId: "framework-and-export-procedure",
    name: "The legal framework and the export procedure",
    intro: "Getting goods legally out of India and getting paid.",
    before: {
      q: "Can an Indian firm export most goods without an Importer Exporter Code?",
      choices: [
        { label: "Yes, just ship them", reveal: "An IEC from the DGFT is needed for most export and import transactions." },
        { label: "No, it needs an IEC", reveal: "Right. The IEC is the first registration step." },
      ],
    },
    lead: "FT(D&R) Act 1992 is the law; DGFT implements policy and issues the IEC. Steps: research, register, contract, finance and produce, customs and ship, documents and payment. FOB: buyer pays freight; CIF: seller pays freight and insurance.",
    check: [
      ask("Which body implements India’s Foreign Trade Policy and issues the IEC?", "DGFT", ["RBI", "SEBI", "WTO"], "The Directorate General of Foreign Trade."),
      ask("Under FOB, the seller’s responsibility ends when…", "Goods are loaded on board the vessel", ["Goods reach the buyer’s warehouse", "The buyer pays", "The contract is signed"], "Freight and insurance beyond that point are the buyer’s."),
      ask("A refund of duties paid on inputs used in exported goods is…", "Duty drawback", ["Anti-dumping duty", "Tariff", "Quota"], "It removes the tax burden from exports."),
    ],
    lens: [],
    reflect: "Which step in exporting would be hardest for a first-time small exporter, and what help would you give?",
    summary: {
      points: [
        "FT(D&R) Act 1992; DGFT; IEC.",
        "Research → register → contract → finance → customs → payment.",
        "FOB vs CIF.",
        "Duty drawback.",
      ],
      memory: "Code, contract, clear, ship, collect.",
    },
  },
  {
    blockId: "import-procedure",
    name: "The import procedure",
    intro: "Bringing goods into India.",
    before: {
      q: "Which document does an importer file with customs to clear goods: a shipping bill or a bill of entry?",
      choices: [
        { label: "Shipping bill", reveal: "That is the export customs document." },
        { label: "Bill of entry", reveal: "Right. The bill of entry declares imports and duties." },
      ],
    },
    lead: "Import steps: enquiry, licence (if restricted), forex, order, LC, shipment advice, document retirement, customs with a bill of entry. Payment terms: advance, LC, D/P, D/A, open account.",
    check: [
      ask("A bank’s undertaking to pay the exporter when stipulated documents are presented is a…", "Letter of credit", ["Bill of lading", "Mate’s receipt", "Packing list"], "The LC substitutes the bank’s promise for the buyer’s."),
      ask("Under D/P terms, the importer gets the shipping documents…", "Only after paying", ["Before shipment", "After accepting a bill for later payment", "Without any condition"], "Documents against payment."),
      ask("Which payment term is riskiest for the exporter?", "Open account", ["Advance payment", "Letter of credit", "Documents against payment"], "Goods go first and payment depends on the buyer’s trust."),
    ],
    lens: [],
    reflect: "If you were a first-time importer, which payment term would you propose to a supplier you had never dealt with?",
    summary: {
      points: [
        "Bill of entry: import customs.",
        "LC: bank’s undertaking.",
        "D/P vs D/A.",
        "Advance safest, open account riskiest for exporter.",
      ],
      memory: "Ask, permit, pay, ship, collect, clear.",
    },
  },
  {
    blockId: "export-import-documents",
    name: "The essential documents",
    intro: "The papers that move goods and money.",
    before: {
      q: "Is the mate’s receipt the document the buyer uses to claim the goods?",
      choices: [
        { label: "Yes", reveal: "The mate’s receipt is exchanged for the bill of lading, which is the document of title." },
        { label: "No, the bill of lading", reveal: "Right. The bill of lading gives title to the goods." },
      ],
    },
    lead: "Commercial invoice, packing list, shipping bill, mate’s receipt, bill of lading, certificate of origin, consular invoice, inspection and insurance certificates; bill of entry for imports.",
    check: [
      ask("The document that identifies the country where goods were produced is the…", "Certificate of origin", ["Consular invoice", "Packing list", "Mate’s receipt"], "It is needed for tariff preferences under trade agreements."),
      ask("Evidence of shipment that also serves as a document of title is the…", "Bill of lading", ["Shipping bill", "Pro forma invoice", "Inspection certificate"], "Issued by the carrier, it lets the holder claim the goods."),
      ask("A preliminary invoice sent before shipment as a quotation is the…", "Pro forma invoice", ["Commercial invoice", "Consular invoice", "Bill of entry"], "It states price and terms before the order is final."),
    ],
    lens: [
      { pairing: 0, adds: "Goods crossing a boundary have long been declared, assessed and permitted.", differs: "Kauṭilya taxes goods at a city gate. Export-import documents follow international practice and serve banks, insurers and customs, so the link is a reading." },
    ],
    reflect: "Which document error would you most fear as an exporter, and how would you prevent it?",
    summary: {
      points: [
        "Invoices: pro forma, commercial, consular.",
        "Mate’s receipt → bill of lading.",
        "Certificate of origin; inspection; insurance.",
        "Shipping bill (export) vs bill of entry (import).",
      ],
      memory: "Describe, pack, declare, load, prove.",
    },
  },
];

export default lessons;

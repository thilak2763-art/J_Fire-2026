/* J FIRE DESK, version 9. Saving, Google Drive, login and mails. Until version 8 this stood in index.html. Created by Trexark, www.trexark.com */
/* ==========================================================
   PART 1. STARTER LISTS
   The first tool list, job steps and item names
   ========================================================== */
window.JF_SEED = {
  "tools/t01": {
    budget: null,
    order: 1,
    pricing: "Existing",
    priority: "Must",
    stage: "Attract",
    status: "In use",
    tool: "Website (jfiresafetysystem.com)",
    what: "Live showcase with product pages, FAQs and a contact button. Hosted on Vercel from GitHub."
  },
  "tools/t02": {
    budget: null,
    order: 2,
    pricing: "Free",
    priority: "Must",
    stage: "Attract",
    status: "In use",
    tool: "Google Business Profile",
    what: "Shows the business on Google Maps with reviews and calls. Add the business description, products and photos."
  },
  "tools/t03": {
    budget: null,
    order: 3,
    pricing: "Free",
    priority: "Must",
    stage: "Attract",
    status: "To set up",
    tool: "Google Search Console",
    what: "Shows which searches bring visitors. Submit sitemap.xml and request indexing of key pages."
  },
  "tools/t04": {
    budget: null,
    order: 4,
    pricing: "Free",
    priority: "Should",
    stage: "Attract",
    status: "To set up",
    tool: "Google Analytics 4",
    what: "Counts website visits and clicks on the call, WhatsApp and quote buttons."
  },
  "tools/t05": {
    budget: null,
    order: 5,
    pricing: "Existing",
    priority: "Should",
    stage: "Attract",
    status: "In use",
    tool: "Rampify",
    what: "Scans the site for SEO issues and tracks search and AI visibility."
  },
  "tools/t06": {
    budget: null,
    order: 6,
    pricing: "Freemium",
    priority: "Should",
    stage: "Attract",
    status: "In use",
    tool: "Justdial and IndiaMART",
    what: "Local and B2B enquiry listings. Keep name, address and phone identical to the website."
  },
  "tools/t07": {
    budget: null,
    order: 7,
    pricing: "Free",
    priority: "Should",
    stage: "Attract",
    status: "Planned",
    tool: "Meta Business Suite",
    what: "Plan and schedule Instagram and Facebook posts and reels. Run lead ads later."
  },
  "tools/t08": {
    budget: null,
    order: 8,
    pricing: "Freemium",
    priority: "Should",
    stage: "Attract",
    status: "In use",
    tool: "Canva",
    what: "Posters, reel covers, brochures and the quotation letterhead in one brand style."
  },
  "tools/t09": {
    budget: null,
    order: 9,
    pricing: "Free",
    priority: "Must",
    stage: "Capture",
    status: "To set up",
    tool: "WhatsApp Business",
    what: "Product catalog, quick replies, lead labels and broadcast lists for service reminders."
  },
  "tools/t10": {
    budget: null,
    order: 10,
    pricing: "Free",
    priority: "Must",
    stage: "Capture",
    status: "In use",
    tool: "Website contact form (Code.gs)",
    what: "Sends website enquiries into a Google Sheet. Test it end to end after every site update."
  },
  "tools/t11": {
    budget: null,
    order: 11,
    pricing: "Free",
    priority: "Must",
    stage: "Capture",
    status: "In use",
    tool: "Leads (this app)",
    what: "One place for every enquiry with source, stage, quote value and follow-up date."
  },
  "tools/t12": {
    budget: null,
    order: 12,
    pricing: "Freemium",
    priority: "Later",
    stage: "Capture",
    status: "Planned",
    tool: "Zoho CRM",
    what: "Upgrade from this app at about 50 active leads or when you add a sales team."
  },
  "tools/t13": {
    budget: null,
    order: 13,
    pricing: "Free",
    priority: "Must",
    stage: "Capture",
    status: "To set up",
    tool: "Google Calendar",
    what: "Site surveys, follow-up calls and service visits, with reminders."
  },
  "tools/t14": {
    budget: null,
    order: 14,
    pricing: "Free",
    priority: "Must",
    stage: "Sell",
    status: "To set up",
    tool: "Google Forms",
    what: "Site survey form: building type, floors, area, hazards, existing equipment and photos."
  },
  "tools/t15": {
    budget: null,
    order: 15,
    pricing: "Free",
    priority: "Must",
    stage: "Sell",
    status: "In use",
    tool: "Quotes (this app)",
    what: "Itemised quote with GST and advance. Copy as text to send on WhatsApp."
  },
  "tools/t16": {
    budget: null,
    order: 16,
    pricing: "Freemium",
    priority: "Later",
    stage: "Sell",
    status: "Optional",
    tool: "Zoho Sign or DocuSign",
    what: "E-sign work orders so every approval is on record."
  },
  "tools/t17": {
    budget: null,
    order: 17,
    pricing: "Freemium",
    priority: "Must",
    stage: "Deliver",
    status: "To set up",
    tool: "Google Drive",
    what: "One folder per client: quote, order, drawings, test reports and handover pack."
  },
  "tools/t18": {
    budget: null,
    order: 18,
    pricing: "Paid",
    priority: "Should",
    stage: "Deliver",
    status: "Optional",
    tool: "AutoCAD or a free CAD tool",
    what: "Detector layouts, hydrant ring and sprinkler plans for client approval."
  },
  "tools/t19": {
    budget: null,
    order: 19,
    pricing: "Freemium",
    priority: "Should",
    stage: "Deliver",
    status: "Planned",
    tool: "Trello",
    what: "A board per project: survey, procurement, installation, testing and handover."
  },
  "tools/t20": {
    budget: null,
    order: 20,
    pricing: "Free",
    priority: "Must",
    stage: "Deliver",
    status: "To set up",
    tool: "Test report templates (Docs)",
    what: "Record pressure test, flow test and alarm test results, with signatures."
  },
  "tools/t21": {
    budget: null,
    order: 21,
    pricing: "Paid",
    priority: "Must",
    stage: "Bill",
    status: "To set up",
    tool: "Zoho Books or TallyPrime",
    what: "GST invoices, payment tracking and purchase bills. Pick one and check its current plans."
  },
  "tools/t22": {
    budget: null,
    order: 22,
    pricing: "Per transaction",
    priority: "Should",
    stage: "Bill",
    status: "Planned",
    tool: "Razorpay or UPI QR",
    what: "Collect advances and balances with payment links and QR codes."
  },
  "tools/t23": {
    budget: null,
    order: 23,
    pricing: "Paid",
    priority: "Must",
    stage: "Bill",
    status: "Planned",
    tool: "ClearTax or your CA",
    what: "GST returns and tax filing."
  },
  "tools/t24": {
    budget: null,
    order: 24,
    pricing: "Free",
    priority: "Must",
    stage: "Retain",
    status: "In use",
    tool: "AMC (this app)",
    what: "Next-due dates for refills, alarm checks and yearly tests, with overdue flags."
  },
  "tools/t25": {
    budget: null,
    order: 25,
    pricing: "Free",
    priority: "Must",
    stage: "Retain",
    status: "To set up",
    tool: "Google review link",
    what: "Send after handover so happy clients post reviews. This helps map ranking and AI answers."
  },
  "tools/t26": {
    budget: null,
    order: 26,
    pricing: "Paid",
    priority: "Should",
    stage: "Admin",
    status: "Planned",
    tool: "Google Workspace",
    what: "Business email (name@jfiresafetysystem.com) instead of Gmail, plus shared Drive and Meet."
  },
  "tools/t27": {
    budget: null,
    order: 27,
    pricing: "Existing",
    priority: "Must",
    stage: "Admin",
    status: "In use",
    tool: "GitHub and Vercel",
    what: "Site source and hosting. Keep the Media folder and js/config.js in the repo."
  },
  "steps/s01": {
    n: 1,
    output: "Lead logged with its source",
    owner: "Sales",
    stage: "Enquiry",
    target: "Reply within 1 hour in working hours",
    tools: "WhatsApp Business, Leads",
    what: "Lead arrives from the website, Google Business Profile, Justdial, IndiaMART or WhatsApp. Log it the same day."
  },
  "steps/s02": {
    n: 2,
    output: "Requirement and site address noted",
    owner: "Sales",
    stage: "Qualify",
    target: "Same day",
    tools: "Phone, Google Forms",
    what: "Call to learn building type, size, existing equipment, Fire NOC need and timeline."
  },
  "steps/s03": {
    n: 3,
    output: "Survey form and photos",
    owner: "Technical",
    stage: "Site survey",
    target: "Within 3 days",
    tools: "Google Forms, Drive, Calendar",
    what: "Visit, measure and photograph exits, hazards and existing equipment."
  },
  "steps/s04": {
    n: 4,
    output: "Drawings and BOQ",
    owner: "Technical",
    stage: "Design and BOQ",
    target: "3 to 5 days",
    tools: "CAD tool, Sheets",
    what: "Choose the systems and prepare layouts and a bill of quantities."
  },
  "steps/s05": {
    n: 5,
    output: "Quote sent on WhatsApp and email",
    owner: "Sales",
    stage: "Quotation",
    target: "Within 2 days of the survey",
    tools: "Quotes, Canva",
    what: "Itemised quote with GST, validity and advance terms."
  },
  "steps/s06": {
    n: 6,
    output: "Signed order and receipt",
    owner: "Sales",
    stage: "Order and advance",
    target: "On acceptance",
    tools: "E-sign, Razorpay or UPI",
    what: "Client confirms, signs the work order and pays the advance."
  },
  "steps/s07": {
    n: 7,
    output: "Purchase orders and stock list",
    owner: "Operations",
    stage: "Procurement",
    target: "1 to 2 weeks",
    tools: "Sheets, Zoho Books or Tally",
    what: "Order equipment and materials against the BOQ. Check every item on arrival."
  },
  "steps/s08": {
    n: 8,
    output: "Progress photos",
    owner: "Site team",
    stage: "Installation",
    target: "As planned",
    tools: "Trello, Drive",
    what: "Fit equipment, piping, cabling, signage and labels. Photograph progress daily."
  },
  "steps/s09": {
    n: 9,
    output: "Signed test records",
    owner: "Technical",
    stage: "Testing and commissioning",
    target: "Before handover",
    tools: "Test report templates",
    what: "Hydraulic pressure test, flow test and alarm functional test, with every result recorded."
  },
  "steps/s10": {
    n: 10,
    output: "Handover pack and NOC support",
    owner: "Technical",
    stage: "Handover and compliance",
    target: "At completion",
    tools: "Drive, Docs",
    what: "Hand over drawings and test records, train staff and support the Tamil Nadu Fire NOC application."
  },
  "steps/s11": {
    n: 11,
    output: "Tax invoice and payment receipt",
    owner: "Accounts",
    stage: "Invoice and balance",
    target: "Within 3 days of handover",
    tools: "Zoho Books or Tally, Razorpay",
    what: "Raise the GST invoice and collect the balance."
  },
  "steps/s12": {
    n: 12,
    output: "Service visit report",
    owner: "Service",
    stage: "AMC and refills",
    target: "14 days before each due date",
    tools: "AMC, WhatsApp broadcast",
    what: "Add each item to AMC. Remind the client before service is due."
  },
  "steps/s13": {
    n: 13,
    output: "Review posted",
    owner: "Sales",
    stage: "Review and referral",
    target: "1 week after handover",
    tools: "Google review link, WhatsApp",
    what: "Send the Google review link and ask for referrals."
  },
  "items/s01": {
    name: "ABC Fire Extinguisher, Cap. 6 kg (New)",
    kind: "Equipment",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s02": {
    name: "ABC Fire Extinguisher, trolley mounted, 25 kg",
    kind: "Equipment",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s03": {
    name: "ABC Fire Extinguisher, trolley mounted, 50 kg",
    kind: "Equipment",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s04": {
    name: "CO2 Fire Extinguisher",
    kind: "Equipment",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s05": {
    name: "Foam Fire Extinguisher",
    kind: "Equipment",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s06": {
    name: "Water Fire Extinguisher",
    kind: "Equipment",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s07": {
    name: "Fire Alarm Panel, conventional",
    kind: "Equipment",
    hsn: "",
    unit: "Set",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s08": {
    name: "Fire Alarm Panel, addressable",
    kind: "Equipment",
    hsn: "",
    unit: "Set",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s09": { name: "Smoke Detector", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s10": { name: "Heat Detector", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s11": {
    name: "Manual Call Point",
    kind: "Equipment",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s12": { name: "Sounder", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s13": { name: "Sprinkler Head", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s14": { name: "Landing Valve", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s15": { name: "Hose Reel", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s16": { name: "Hose Pipe", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s17": {
    name: "Branch Pipe and Nozzle",
    kind: "Equipment",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s18": { name: "Hose Box", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s19": {
    name: "Electric Fire Pump Set",
    kind: "Equipment",
    hsn: "",
    unit: "Set",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s20": {
    name: "Diesel Fire Pump Set",
    kind: "Equipment",
    hsn: "",
    unit: "Set",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s21": { name: "Exit Sign", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s22": {
    name: "Assembly Point Sign",
    kind: "Equipment",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s23": {
    name: "Rechargeable Emergency Light",
    kind: "Equipment",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s24": { name: "Safety Helmet", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s25": { name: "Safety Gloves", kind: "Equipment", hsn: "", unit: "Pair", rate: null, gst: 18, starter: true },
  "items/s26": { name: "Safety Shoes", kind: "Equipment", hsn: "", unit: "Pair", rate: null, gst: 18, starter: true },
  "items/s27": { name: "Fire Blanket", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s28": { name: "Sand Bucket", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s29": { name: "First Aid Kit", kind: "Equipment", hsn: "", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/s30": {
    name: "Fire Extinguisher Refilling",
    kind: "Service",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s31": {
    name: "Fire Extinguisher Yearly Inspection",
    kind: "Service",
    hsn: "",
    unit: "Nos",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s32": {
    name: "Safety Annual Maintenance Charge",
    kind: "Service",
    hsn: "",
    unit: "Job",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s33": {
    name: "Fire Alarm Installation and Testing",
    kind: "Service",
    hsn: "",
    unit: "Job",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s34": {
    name: "Sprinkler System Installation",
    kind: "Service",
    hsn: "",
    unit: "Job",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s35": {
    name: "Hydrant System Installation",
    kind: "Service",
    hsn: "",
    unit: "Job",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s36": {
    name: "Hydraulic Pressure Test",
    kind: "Service",
    hsn: "",
    unit: "Job",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s37": { name: "Fire Safety Audit", kind: "Service", hsn: "", unit: "Job", rate: null, gst: 18, starter: true },
  "items/s38": {
    name: "TN Fire NOC Support",
    kind: "Service",
    hsn: "",
    unit: "Job",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/s39": { name: "Zebra Marking", kind: "Service", hsn: "", unit: "Job", rate: null, gst: 18, starter: true },
  /* from quotations 172, 173, 174, 184, invoice 42 and the hydrant list. No prices here: this file can be read by everyone. Prices are kept in Google Drive. */
  "items/j01": { name: "ABC 2 KG FIRE EXTINGUISHER (REFILL)", kind: "Service", hsn: "38130000", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j02": { name: "ABC 6 KG FIRE EXTINGUISHER (REFILL)", kind: "Service", hsn: "38130000", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j03": { name: "ABC 9 KG FIRE EXTINGUISHER (REFILL)", kind: "Service", hsn: "38130000", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j04": { name: "CO2 2 KG FIRE EXTINGUISHER (REFILL)", kind: "Service", hsn: "38130000", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j05": { name: "CO2 4.5 KG FIRE EXTINGUISHER (REFILL)", kind: "Service", hsn: "38130000", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j06": { name: "DCP 20 KG FIRE EXTINGUISHER (REFILL)", kind: "Service", hsn: "38130000", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j07": { name: "ABC 6 KG FIRE EXTINGUISHER (NEW)", kind: "Equipment", hsn: "84241000", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j08": { name: "ZEBRA MARKING BOARD", kind: "Equipment", hsn: "83100090", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j09": { name: "Face Shield 9*11", kind: "Equipment", hsn: "65061010", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j10": { name: "Welding Hand Shield", kind: "Equipment", hsn: "6506", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j11": { name: "Safety Belt Full Body Ferreterro", kind: "Equipment", hsn: "63072090", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j12": { name: "Safety Belt Full Body Karam", kind: "Equipment", hsn: "63072090", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j13": { name: "Goggles Hallmark EP007", kind: "Equipment", hsn: "90049090", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j14": { name: "Goggles Splash 1621 3M", kind: "Equipment", hsn: "90049090", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j15": { name: "Face Mask N95 8210", kind: "Equipment", hsn: "6307", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j16": { name: "Face Mask Venus V-800 Double Side", kind: "Equipment", hsn: "90200000", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j17": { name: "Gum Boot Without Metal", kind: "Equipment", hsn: "64011090", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j18": { name: "Gum Boot With Metal", kind: "Equipment", hsn: "64011010", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j19": { name: "Gum Boot LC S 9", kind: "Equipment", hsn: "64011090", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j20": { name: "Safety Helmet LC Yellow", kind: "Equipment", hsn: "65061010", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j21": { name: "Safety Helmet Karam Yellow", kind: "Equipment", hsn: "65061010", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j22": { name: "Gloves Mallcom RED Leather 14\" F4", kind: "Equipment", hsn: "42032910", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j23": { name: "Face Mask Venus V-90", kind: "Equipment", hsn: "63079090", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j24": { name: "Ear Plug Honeywell", kind: "Equipment", hsn: "39269099", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j25": { name: "Shoulder Pad", kind: "Equipment", hsn: "95069930", unit: "Nos", rate: null, gst: 18, starter: true },
  "items/j41": {
    name: "Kirloskar 7.5 kW / 10 HP two stage monoblock pump",
    spec: "Kirloskar make 7.5 kW / 10 HP, 2880 RPM, 415 V, 3 phase two stage monoblock pump\nTotal head : 70 metres\nDischarge : 180 LPM",
    kind: "Equipment",
    hsn: "",
    unit: "No",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/j42": {
    name: "Kirloskar DB 80-26XE pump with 55 kW / 75 HP motor",
    spec: "Kirloskar make DB 80-26XE (bronze impeller) horizontal end suction pump, coupled with Kirloskar make 55 kW / 75 HP, 2880 RPM, 415 V, 3 phase IE2 foot mounted motor, along with base frame and coupling guard\nTotal head : 70 metres\nDischarge : 2850 LPM (100 x 80 mm)",
    kind: "Equipment",
    hsn: "",
    unit: "No",
    rate: null,
    gst: 18,
    starter: true
  },
  "items/j43": {
    name: "Kirloskar pump with 4R1040T 92 HP oil engine",
    spec: "Kirloskar make (bronze impeller) back pull-out design, horizontal end suction, top discharge fire pump, coupled with Kirloskar make 4R1040T, 92 HP, 2000 RPM water cooled (radiator) oil engine, along with base frame and coupling",
    kind: "Equipment",
    hsn: "",
    unit: "No",
    rate: null,
    gst: 18,
    starter: true
  }
};

/* ==========================================================
   PART 2. SAVING, GOOGLE DRIVE AND LOGIN
   What is kept on the device and in Drive, and who may log in
   ========================================================== */
/* J Fire Desk data layer. Works offline on this device and keeps everything in Google Drive:
   all records in one data file, and in a shared folder a PDF copy of every document, one Excel file with all records, and your old files. */
(function () {
  "use strict";
  var C = Object.assign({}, window.JF_CONFIG),
    BASE = window.JF_DEFAULTS || {};
  /* config.js wins. Where it is blank or missing, the settings at the top of index.html are used, so the login cannot go missing. */
  ["CLIENT_ID", "OWNER_EMAIL", "HOST"].forEach(function (k) {
    C[k] = String(C[k] || "").trim() || BASE[k] || "";
  });
  /* ---- guest login, for checking the app ----
   It opens made-up sample records in a storage of its own. It cannot read the company's records and never talks to Google Drive.
   To take it out, make GUEST_LOGIN near the top of this file empty. */
  var GKEY = String(C.GUEST_LOGIN == null ? BASE.GUEST_LOGIN || "" : C.GUEST_LOGIN),
    GUEST = false;
  try {
    GUEST = !!GKEY && sessionStorage.getItem("jfguest") === "1";
  } catch (e) {}
  if (GUEST) C.CLIENT_ID = "";
  var P = GUEST ? "jfguest." : "jfdesk.",
    FILE = C.FILE_NAME || "JFire-Desk-Data.json",
    FOLDER = C.PDF_FOLDER || "J Fire Desk PDFs",
    OLD = "Old files",
    BOOK = "J Fire Desk Records.xlsx";
  var DIR = "application/vnd.google-apps.folder",
    XLS = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  var DSCOPE = "https://www.googleapis.com/auth/drive",
    SCOPE = DSCOPE + " openid email";
  var API = "https://www.googleapis.com/drive/v3/files",
    UP = "https://www.googleapis.com/upload/drive/v3/files";
  /* for sending mails from the app: one more permission of Google, asked for only when somebody wants to send the first mail */
  var MSCOPE = "https://www.googleapis.com/auth/gmail.send",
    MAILTO = "https://gmail.googleapis.com/upload/gmail/v1/users/me/messages/send?uploadType=media",
    MAILJSON = "https://gmail.googleapis.com/gmail/v1/users/me/messages/send";
  var store = { docs: {} },
    dirty = {},
    fresh = {},
    moved = {},
    subs = [],
    cbs = [],
    memOnly = false;
  var tok = null,
    tokExp = 0,
    scopes = "",
    tc = null,
    tcFor = "",
    done = null,
    gsi = 0,
    why = "",
    needDrive = false;
  var busy = false,
    again = false,
    pushT = 0,
    seen = "",
    synced = false,
    prob = "",
    noFile = false,
    shared = false,
    lost = 0,
    verified = false,
    mem = {};

  /* ---- storage on this device ---- */
  function ls(k, v) {
    try {
      if (v === undefined) {
        var r = localStorage.getItem(P + k);
        return r === null && k in mem ? mem[k] : r;
      }
      delete mem[k];
      if (v === null) localStorage.removeItem(P + k);
      else localStorage.setItem(P + k, v);
      return true;
    } catch (e) {
      if (v === undefined) return k in mem ? mem[k] : null;
      if (v !== null && ["data", "base", "pk"].indexOf(k) < 0) mem[k] = v;
      return false;
    }
  }
  if (ls("t", "1") === false) memOnly = true;
  else ls("t", null);
  var email = ls("email") || "",
    fileId = ls("fid") || "";
  function clone(o) {
    return JSON.parse(JSON.stringify(o));
  }
  function count(o) {
    return Object.keys(o).length;
  }
  function merge(from) {
    var chg = false;
    for (var k in from) {
      var a = store.docs[k],
        b = from[k];
      if (!b || typeof b.u !== "number") continue;
      if (!a || b.u > a.u) {
        if (a && a.h && !b.h) b.h = a.h; /* saved by version 8 on another phone */
        store.docs[k] = b;
        fresh[k] = 1;
        moved[k.split("/")[0]] = 1;
        chg = true;
      }
    }
    return chg;
  }
  function stored(k) {
    try {
      return JSON.parse(ls(k) || "null");
    } catch (e) {
      return null;
    }
  }
  /* Everything stands in "data". After packing, "data" holds only what changed since then, and the rest stands in "base". */
  function save() {
    if (memOnly) return true;
    var j = stored("data"),
      o = store;
    if (j && j.docs) merge(j.docs);
    ls("dirty", JSON.stringify(Object.keys(dirty)));
    if (typeof base0 !== "undefined" && base0) ls("base0", JSON.stringify(base0));
    if (ls("pk") !== null) {
      o = { docs: {} };
      if (j && j.docs) for (var k in j.docs) o.docs[k] = store.docs[k];
      for (var f in fresh) if (store.docs[f]) o.docs[f] = store.docs[f];
    }
    var t = JSON.stringify(o),
      over = t.length - unsent;
    if (over > 2 * PACKAT && pack()) return true;
    if (!ls("data", t)) return pack();
    if (over > PACKAT) packLater();
    return true;
  }

  /* ---- packing ----
   A phone gives a web app room for about two and a half million letters. When the records pass PACKAT letters they are packed, to about a fifth or less.
   Nothing changes in Google Drive: the file there stays plain text. */
  var PACKAT = 6e5,
    packT = 0,
    unsent = 0;
  function packLater() {
    clearTimeout(packT);
    packT = setTimeout(pack, 2500);
  }
  function pack() {
    clearTimeout(packT);
    if (memOnly) return false;
    var j = stored("data");
    if (j && j.docs) merge(j.docs);
    var all = JSON.stringify(store),
      z = squeeze(all),
      few = { docs: {} },
      had = ls("data"),
      was = ls("pk") !== null;
    if (stretch(z) !== all) return false;
    /* what is not in Google Drive yet also stays as plain text */
    Object.keys(dirty).forEach(function (k) {
      if (store.docs[k]) few.docs[k] = store.docs[k];
    });
    few = JSON.stringify(few);
    if (few.length > PACKAT) few = '{"docs":{}}';
    if (!ls("base", z)) {
      /* no room next to the old block: make room first */ ls("data", few);
      if (!ls("base", z)) {
        ls("data", had);
        return false;
      }
    }
    if (!ls("pk", String(Date.now())) && !was) {
      ls("base", null);
      return ls("data", all);
    }
    ls("data", few);
    fresh = {};
    unsent = few.length;
    return true;
  }
  /* A run of letters that stood there before is replaced by "so many letters, from so far back". Then 15 bits go into each letter. */
  function squeeze(s) {
    var a = new TextEncoder().encode(s),
      n = a.length,
      o = new Uint8Array(n + (n >>> 7) + 64),
      p = 0,
      i = 0,
      from = 0,
      T = new Int32Array(65536);
    function more(x) {
      while (x >= 255) {
        o[p++] = 255;
        x -= 255;
      }
      o[p++] = x;
    }
    function put(l, m, back) {
      o[p++] = ((l < 15 ? l : 15) << 4) | (m < 15 ? m : 15);
      if (l >= 15) more(l - 15);
      if (l < 32) for (var k = from; k < from + l; k++) o[p++] = a[k];
      else {
        o.set(a.subarray(from, from + l), p);
        p += l;
      }
      if (back) {
        o[p++] = back & 255;
        o[p++] = back >>> 8;
        if (m >= 15) more(m - 15);
      }
    }
    while (i + 4 <= n) {
      var h = Math.imul(a[i] | (a[i + 1] << 8) | (a[i + 2] << 16) | (a[i + 3] << 24), 2654435761) >>> 16,
        c = T[h] - 1;
      T[h] = i + 1;
      if (
        c >= 0 &&
        i - c < 65536 &&
        a[c] === a[i] &&
        a[c + 1] === a[i + 1] &&
        a[c + 2] === a[i + 2] &&
        a[c + 3] === a[i + 3]
      ) {
        var m = 4;
        while (i + m < n && a[c + m] === a[i + m]) m++;
        put(i - from, m - 4, i - c);
        i += m;
        from = i;
      } else i++;
    }
    put(n - from, 0, 0);
    var out = ["1|" + n + "|" + p + "|" + proof(a) + "|"],
      buf = [],
      acc = 0,
      bits = 0;
    for (var q = 0; q < p; q++) {
      acc = (acc << 8) | o[q];
      bits += 8;
      if (bits >= 15) {
        bits -= 15;
        buf.push((acc >>> bits) + 32);
        acc &= (1 << bits) - 1;
        if (buf.length >= 8192) {
          out.push(String.fromCharCode.apply(null, buf));
          buf = [];
        }
      }
    }
    if (bits) buf.push((acc << (15 - bits)) + 32);
    out.push(String.fromCharCode.apply(null, buf));
    return out.join("");
  }
  /* a number that comes out differently when one letter is wrong */
  function proof(a) {
    var x = 1,
      y = 0;
    for (var i = 0; i < a.length;) {
      for (var e = Math.min(i + 3800, a.length); i < e; i++) {
        x += a[i];
        y += x;
      }
      x %= 65521;
      y %= 65521;
    }
    return (y * 65536 + x).toString(36);
  }
  function stretch(z) {
    var m = /^1\|(\d+)\|(\d+)\|(\w+)\|/.exec(String(z || "").slice(0, 60));
    if (!m) return null;
    var n = +m[1],
      e = +m[2],
      a = new Uint8Array(e),
      o = new Uint8Array(n),
      k = 0,
      acc = 0,
      bits = 0,
      p = 0,
      q = 0,
      t,
      l,
      x,
      c;
    for (var i = m[0].length; i < z.length && k < e; i++) {
      acc = (acc << 15) | (z.charCodeAt(i) - 32);
      bits += 15;
      while (bits >= 8 && k < e) {
        bits -= 8;
        a[k++] = (acc >>> bits) & 255;
      }
      acc &= (1 << bits) - 1;
    }
    if (k < e) return null;
    while (p < e) {
      t = a[p++];
      l = t >>> 4;
      if (l === 15)
        do {
          x = a[p++];
          l += x;
        } while (x === 255);
      if (l < 32) while (l--) o[q++] = a[p++];
      else {
        o.set(a.subarray(p, p + l), q);
        p += l;
        q += l;
      }
      if (p >= e) break;
      c = q - (a[p] | (a[p + 1] << 8));
      p += 2;
      l = (t & 15) + 4;
      if (l === 19)
        do {
          x = a[p++];
          l += x;
        } while (x === 255);
      if (c < 0 || q + l > n) return null;
      while (l--) o[q++] = o[c++];
    }
    return q === n && proof(o) === m[3] ? new TextDecoder().decode(o) : null;
  }
  function seed() {
    var s = window.JF_SEED || {},
      n = 0;
    Object.keys(s).forEach(function (k) {
      if (!store.docs[k]) {
        store.docs[k] = { d: s[k], u: 0, x: false };
        n++;
      }
    });
    return n;
  }
  function load() {
    var j = stored("data"),
      b = null,
      old = ls("pk") !== null;
    if (old)
      try {
        b = JSON.parse(stretch(ls("base")));
      } catch (e) {}
    if (b && b.docs) {
      store = b;
      if (j && j.docs) merge(j.docs);
    } else {
      if (j && j.docs) store = j;
      if (old) {
        /* the packed block cannot be read: go on with the rest, Google Drive brings back everything */ ls("pk", null);
        ls("base", null);
        ls("data", JSON.stringify(store));
      }
    }
    (stored("dirty") || []).forEach(function (k) {
      if (store.docs[k]) dirty[k] = 1;
    });
    if (seed()) save();
    if (String(ls("data") || "").length > PACKAT) packLater();
  }
  /* another tab of the app on this device saved something, logged in or logged out */
  window.addEventListener("storage", function (e) {
    if (e.key === P + "signed" && e.oldValue && !e.newValue) {
      location.reload();
      return;
    }
    if (e.key === P + "login") {
      paint();
      return;
    }
    if (e.key === P + "tok" && e.newValue) {
      adopt();
      return;
    }
    if (e.key !== P + "data" || !e.newValue) return;
    try {
      var j = JSON.parse(e.newValue);
      if (j && j.docs && merge(j.docs)) emit();
    } catch (x) {}
  });
  function newId() {
    var a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
      s = "",
      r = crypto.getRandomValues(new Uint8Array(20));
    for (var i = 0; i < 20; i++) s += a[r[i] % a.length];
    return s;
  }

  /* ---- the small database the app talks to ---- */
  function colDocs(name) {
    var out = [],
      pre = name + "/";
    Object.keys(store.docs).forEach(function (k) {
      var e = store.docs[k];
      if (e.x || k.indexOf(pre) !== 0) return;
      var id = k.slice(pre.length);
      if (id.indexOf("/") >= 0) return;
      out.push({
        id: id,
        data: function () {
          return clone(e.d);
        }
      });
    });
    return out;
  }
  /* only the lists in which something changed are read again */
  function emit() {
    var m = moved;
    moved = {};
    subs.slice().forEach(function (s) {
      if (m[s.name])
        try {
          s.run();
        } catch (e) {
          if (window.console) console.error(e);
        }
    });
  }
  /* ===== NEW IN VERSION 9: who changed what =====
     Next to every record stands h, its last changes, newest first: t when, b who (mail address), a what was done
     (add, change, delete, both), f what changed, in plain words. b on the record itself is who saved it last.
     Version 8 reads such records too. The words come from the app, see setNotes. */
  var KEEPH = 14,
    guard = null,
    notes = null;
  function me() {
    return GUEST ? "guest" : email || "";
  }
  function noLog(p) {
    return /^(meta|versions|people)\//.test(p) || (GUEST && !ls("made2"));
  }
  function trimH(h) {
    if (h.length <= KEEPH) return h;
    var first = h[h.length - 1];
    h = h.slice(0, KEEPH - 1);
    return first.a === "add" ? h.concat(first) : h;
  }
  function history1(p, was, d, x) {
    var h = (was && was.h) || [];
    if (noLog(p)) return h;
    var on = was && !was.x,
      a = x ? "delete" : on ? "change" : "add",
      l = null;
    try {
      if (notes) l = notes(p, on ? was.d : null, x ? null : d);
    } catch (e) {
      if (window.console) console.error(e);
    }
    /* saved again without a change: nothing to write down */
    if (a === "change" && l && !l.length) return h;
    return trimH([{ t: Date.now(), b: me(), a: a, f: l || [] }].concat(h));
  }
  /* several records in one go: all are saved on this device, or none */
  function putMany(list) {
    /* version 1.10: what may not be written is taken out here, or everything is refused */
    if (guard)
      try {
        list = guard(list);
        if (!list.length) return Promise.resolve();
      } catch (e) {
        return Promise.reject(e);
      }
    var old = {};
    list.forEach(function (o) {
      var p = o.path,
        was = store.docs[p],
        d = o.x ? {} : clone(o.d),
        h = history1(p, was, d, !!o.x);
      if (!(p in old)) old[p] = was;
      /* how the record stood in Drive before it was changed here: needed when two people change it at once */
      if (!dirty[p] && !GUEST) base0[p] = { d: was && !was.x ? clone(was.d) : {}, u: was ? was.u : 0, t: Date.now() };
      store.docs[p] = { d: d, u: Math.max(Date.now(), was ? was.u + 1 : 0), x: !!o.x };
      if (GUEST && o.h) h = o.h;
      if (h.length) store.docs[p].h = h;
      if (me()) store.docs[p].b = GUEST && o.h ? h[0].b : me();
      dirty[p] = fresh[p] = moved[p.split("/")[0]] = 1;
    });
    if (!save()) {
      Object.keys(old).forEach(function (p) {
        if (old[p]) store.docs[p] = old[p];
        else delete store.docs[p];
      });
      var e = new Error("full");
      e.code = "quota_exceeded";
      return Promise.reject(e);
    }
    emit();
    paint();
    clearTimeout(pushT);
    pushT = setTimeout(syncNow, 900);
    return Promise.resolve();
  }
  function put(path, d, x) {
    return putMany([{ path: path, d: d, x: x }]);
  }
  function sub(name, run) {
    var s = { name: name, run: run };
    subs.push(s);
    setTimeout(s.run, 0);
    return function () {
      subs = subs.filter(function (x) {
        return x !== s;
      });
    };
  }
  function docRef(path, id) {
    return {
      id: id,
      set: function (d) {
        return put(path, d, false);
      },
      update: function (d) {
        var e = store.docs[path],
          base = e && !e.x ? clone(e.d) : {};
        Object.keys(d).forEach(function (k) {
          base[k] = d[k];
        });
        return put(path, base, false);
      },
      delete: function () {
        return put(path, {}, true);
      },
      onSnapshot: function (cb) {
        return sub(path.split("/")[0], function () {
          var e = store.docs[path];
          cb({
            exists: !!(e && !e.x),
            data: function () {
              return e && !e.x ? clone(e.d) : undefined;
            }
          });
        });
      }
    };
  }
  var db = {
    collection: function (name) {
      return {
        doc: function (id) {
          id = id || newId();
          return docRef(name + "/" + id, id);
        },
        onSnapshot: function (cb) {
          return sub(name, function () {
            cb({ docs: colDocs(name) });
          });
        }
      };
    },
    doc: function (path) {
      var p = path.split("/");
      return docRef(path, p[p.length - 1]);
    },
    batch: putMany
  };

  /* ---- login ----
   The app opens only after a Google login by someone who can open the company file. Without a Google login ID it stays locked.
   A login is remembered on this device for LOGIN_HOURS after the last connection, so it also works offline.
   To change the time, add a line such as LOGIN_HOURS:24 to config.js. Without that line it is 12 hours. */
  var HOURS = num(C.LOGIN_HOURS) || 12;
  function logged() {
    var l = stored("login"),
      t = Date.now();
    return !!(C.CLIENT_ID && l && l.e && l.e === email && l.x > t && l.x <= t + HOURS * 36e5 + 6e4);
  }
  function remember() {
    var l = stored("login"),
      x = Date.now() + HOURS * 36e5;
    if (!l || l.e !== email || l.x < x - 3e5 || l.x > x) ls("login", JSON.stringify({ e: email, x: x }));
  }

  /* ---- status shown in the app ---- */
  function live() {
    return !!tok && Date.now() < tokExp;
  }
  function plain(e) {
    var m = /^([^@]+)@(gmail\.com|googlemail\.com)$/.exec(
      String(e || "")
        .trim()
        .toLowerCase()
    );
    return m
      ? m[1].split("+")[0].split(".").join("") + "@gmail.com"
      : String(e || "")
          .trim()
          .toLowerCase();
  }
  function isOwner() {
    return !!(C.OWNER_EMAIL && email && plain(email) === plain(C.OWNER_EMAIL));
  }
  function state() {
    if (GUEST)
      return {
        kind: "guest",
        text: "Guest",
        guest: true,
        login: true,
        problem: "",
        email: "Guest",
        ownerEmail: "",
        waiting: 0,
        pdfWaiting: 0,
        folder: "",
        why: "",
        gsi: 0
      };
    var n = count(dirty),
      s,
      L = logged(),
      sg = !!ls("signed");
    if (!C.CLIENT_ID) s = ["unset", "Login not set up"];
    else if (!L && !(sg && live())) s = ["out", "Not logged in"];
    else if (navigator.onLine === false) s = ["away", "Offline"];
    else if (!live()) s = ["away", "Reconnect Drive"];
    else if (noFile) s = ["bad", "No shared file"];
    else if (prob) s = ["bad", L ? "Not saved to Drive" : "Login not finished"];
    else if (!L) s = ["busy", "Checking login"];
    else if (!synced) s = ["busy", "Connecting"];
    else if (n) s = ["busy", "Saving"];
    else s = ["ok", "Saved in Drive"];
    return {
      kind: s[0],
      text: s[1],
      problem: prob,
      login: L,
      guestOn: !!GKEY,
      host: C.HOST,
      wrongHost:
        !!C.HOST && location.hostname !== C.HOST && !/^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname),
      drive: live(),
      email: email,
      owner: isOwner(),
      ownerEmail: C.OWNER_EMAIL || "",
      noFile: noFile,
      waiting: n,
      pdfWaiting: q.length,
      gsi: gsi,
      why: why,
      project: (/^\d+/.exec(C.CLIENT_ID) || [""])[0],
      folder: folderOf(),
      offline: navigator.onLine === false
    };
  }
  function paint() {
    cbs.slice().forEach(function (f) {
      try {
        f();
      } catch (e) {
        if (window.console) console.error(e);
      }
    });
  }

  /* ---- Google window ----
   The Google script is loaded ahead of time, so the tap itself opens the Google window (phones block it otherwise). */
  function loadGsi() {
    if (window.google && google.accounts && google.accounts.oauth2) {
      gsi = 1;
      return;
    }
    gsi = 0;
    var s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.onload = function () {
      gsi = window.google && google.accounts && google.accounts.oauth2 ? 1 : -1;
      paint();
    };
    s.onerror = function () {
      gsi = -1;
      s.remove();
      paint();
    };
    document.head.appendChild(s);
  }
  function finish(ok) {
    var f = done;
    done = null;
    paint();
    if (f) f(ok);
  }
  async function onToken(r) {
    if (!r || r.error) {
      why = (r && r.error) || "failed";
      finish(false);
      return;
    }
    if (
      String(r.scope || DSCOPE)
        .split(" ")
        .indexOf(DSCOPE) < 0
    ) {
      needDrive = true;
      why = "nodrive";
      finish(false);
      return;
    }
    needDrive = false;
    why = "";
    verified = false;
    tok = r.access_token;
    tokExp = Date.now() + (num(r.expires_in) || 3600) * 1000 - 90000;
    scopes = String(r.scope || "");
    ls("tok", JSON.stringify({ t: tok, x: tokExp, s: scopes }));
    ls("mail", mayMail() ? "1" : null);
    try {
      await whoAmI();
    } catch (e) {}
    ls("signed", "1");
    ls("pick", null);
    prob = "";
    noFile = false;
    seen = "";
    synced = false;
    shared = false;
    finish(true);
    syncNow();
  }
  async function whoAmI() {
    var u = await (
      await timed("https://www.googleapis.com/oauth2/v3/userinfo", { headers: { Authorization: "Bearer " + tok } })
    ).json();
    if (u && u.email) {
      if (u.email !== email) {
        if (email) {
          fileId = "";
          ls("fid", null);
        }
        email = u.email;
        ls("email", email);
      }
      verified = true;
    }
  }
  function num(v) {
    var n = parseFloat(v);
    return isFinite(n) ? n : 0;
  }
  /* what is asked for: Drive, and sending mails as well once somebody has allowed it on this device */
  function wanted(mail) {
    return SCOPE + (mail || ls("mail") === "1" ? " " + MSCOPE : "");
  }
  function mayMail() {
    return live() && (" " + scopes + " ").indexOf(" " + MSCOPE + " ") >= 0;
  }
  /* call straight from a tap. True when mails can be sent from now on. */
  function allowMail() {
    return ask(false, true).then(function (ok) {
      return ok && mayMail();
    });
  }
  /* call straight from a tap. other: choose a different Google account */
  function connect(other) {
    return ask(other, false);
  }
  /* Google can also open in the app itself. That needs one setting in Google Cloud, so it is used by itself only after it has worked once on this device. */
  function byRedirect() {
    return homeApp() && ls("redir") === "1";
  }
  /* a login that was made on the page desk-login.html in Chrome, or in another tab. The installed app and Chrome share this storage. */
  function adopt() {
    var t = stored("tok");
    if (!C.CLIENT_ID || !t || !t.t || t.t === tok || t.x < Date.now() + 30000) return false;
    var e = ls("email") || "";
    if (e !== email) fileId = ls("fid") || "";
    email = e;
    tok = t.t;
    tokExp = t.x;
    scopes = String(t.s || "");
    why = "";
    prob = "";
    needDrive = false;
    noFile = false;
    verified = !!e;
    seen = "";
    synced = false;
    shared = false;
    paint();
    syncNow();
    return true;
  }
  /* the login page for Chrome stands outside the folder of the app, so the phone opens it in the browser */
  function chromePage(mail) {
    return location.origin + "/desk-login.html" + (mail ? "?mail=1" : "");
  }
  function ask(other, mail) {
    return new Promise(function (res) {
      if (byRedirect() && navigator.onLine !== false) {
        if (other) ls("pick", "1");
        connectByRedirect(mail === true);
        return;
      }
      if (gsi !== 1) {
        why = gsi === -1 ? "nogoogle" : "wait";
        if (gsi === -1) loadGsi();
        paint();
        res(false);
        return;
      }
      var sc = wanted(mail);
      try {
        if (!tc || tcFor !== sc) {
          tcFor = sc;
          tc = google.accounts.oauth2.initTokenClient({
            client_id: C.CLIENT_ID,
            scope: sc,
            callback: onToken,
            error_callback: function (e) {
              why = (e && e.type) || "failed";
              /* the installed app: the Google window could not hand the login back */
              if (why === "popup_closed" && homeApp()) why = "popup_home";
              finish(false);
            }
          });
        }
        if (done) done(false);
        done = res;
        var pick = other || ls("pick");
        tc.requestAccessToken({
          prompt: needDrive ? "consent" : pick ? "select_account" : "",
          login_hint: pick ? undefined : email || undefined
        });
      } catch (e) {
        done = null;
        why = "failed";
        paint();
        res(false);
      }
    });
  }
  /* second way in, for iPhone home-screen apps where the Google window does not return (needs the redirect address in Google Cloud) */
  function redirectUri() {
    return location.origin + "/desk";
  }
  function connectByRedirect(mail) {
    var s = newId();
    ls("rst", s);
    ls("rstm", mail === true ? "1" : null);
    location.href =
      "https://accounts.google.com/o/oauth2/v2/auth?" +
      new URLSearchParams(
        Object.assign(
          {
            client_id: C.CLIENT_ID,
            redirect_uri: redirectUri(),
            response_type: "token",
            scope: wanted(mail === true),
            include_granted_scopes: "true",
            state: s
          },
          ls("pick")
            ? { prompt: "select_account" }
            : needDrive
              ? { prompt: "consent" }
              : email
                ? { login_hint: email }
                : {}
        )
      ).toString();
  }
  function takeRedirect() {
    var m = location.hash.slice(1);
    if (m.indexOf("state=") < 0) {
      /* the person came back from Google without an answer: Google refused, most often because the address is not entered in Google Cloud */
      if (ls("rst")) {
        ls("rst", null);
        ls("redir", null);
        why = "noreturn";
      }
      return;
    }
    var p = new URLSearchParams(m),
      s = ls("rst");
    ls("rst", null);
    if (s && p.get("state") === s) ls("redir", "1");
    if (!s || p.get("state") !== s) return;
    history.replaceState(null, "", location.pathname + location.search);
    if (p.get("access_token"))
      onToken({ access_token: p.get("access_token"), expires_in: p.get("expires_in"), scope: p.get("scope") });
    else {
      why = p.get("error") || "failed";
      ls("pick", null);
    }
  }
  function whyText() {
    return (
      {
        popup_failed_to_open: "The Google window was blocked. Allow pop-ups for this site, then tap again.",
        popup_closed: "The Google window closed before the login came back. Tap again and finish it in the Google window.",
        popup_home:
          "The Google window closed without handing the login back to the installed app. Use the second button: it logs you in through Chrome.",
        noreturn:
          "Google did not send you back to the app. If Google showed Error 400, the setting for logging in inside the app is missing. Log in through Chrome for now.",
        access_denied: "Google did not allow access. Tap again, and on the Google page tap Continue.",
        nodrive: "Google Drive was not ticked. Tap again and tick the Google Drive box, so your data can be saved.",
        nogoogle: "Could not reach Google. Check your internet, then tap again.",
        wait: "Google is still loading. Tap again in a moment."
      }[why] || (why ? "The login did not finish. Tap to try again." : "")
    );
  }

  /* ---- talking to Drive ---- */
  async function timed(url, opt, ms) {
    var a = window.AbortController ? new AbortController() : null,
      t =
        a &&
        setTimeout(function () {
          a.abort();
        }, ms || 45000);
    try {
      return await fetch(url, Object.assign({}, opt, a ? { signal: a.signal } : {}));
    } finally {
      clearTimeout(t);
    }
  }
  async function api(url, opt, ms) {
    opt = opt || {};
    opt.headers = Object.assign({ Authorization: "Bearer " + tok }, opt.headers || {});
    var r = await timed(url, opt, ms);
    if (r.status === 401) {
      tok = null;
      ls("tok", null);
      throw new Error("auth");
    }
    if (!r.ok) {
      var t = "";
      try {
        t = await r.text();
      } catch (e) {}
      var e = new Error("drive " + r.status);
      e.status = r.status;
      e.body = t;
      throw e;
    }
    return r;
  }
  function explain(e) {
    var b = String(e.body || "");
    if (/accessNotConfigured|SERVICE_DISABLED|has not been used in project/i.test(b))
      return "The Google Drive API is switched off. The owner must turn it on in Google Cloud, then try again.";
    if (/insufficientPermissions|SCOPE_INSUFFICIENT|insufficient authentication scopes/i.test(b)) {
      needDrive = true;
      return "Google Drive access was not allowed. Log in again and tick the Google Drive box.";
    }
    if (/storageQuotaExceeded/i.test(b)) return "Your Google Drive is full. Free some space, then try again.";
    if (e.message === "badfile")
      return (
        "The company file in Drive cannot be read, so nothing was changed. Restore an older version of " +
        FILE +
        " in Google Drive."
      );
    if (e.message === "binned")
      return "The company file is in the Google Drive bin. Restore " + FILE + ", then try again.";
    if (e.status === 403)
      return "You can open the company file but not change it. Ask the owner to give you edit access.";
    return "Could not reach Google Drive. Trying again shortly.";
  }
  function part(meta, type, body) {
    var b = "jfb" + newId();
    return {
      type: "multipart/related; boundary=" + b,
      body: new Blob([
        "--" +
          b +
          "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" +
          JSON.stringify(meta) +
          "\r\n--" +
          b +
          "\r\nContent-Type: " +
          type +
          "\r\n\r\n",
        body,
        "\r\n--" + b + "--"
      ])
    };
  }
  /* files in Drive that match, page after page */
  async function list(qs, fields, order) {
    var out = [],
      next = "";
    do {
      var p = new URLSearchParams({
        q: qs,
        orderBy: order || "createdTime",
        fields: "nextPageToken,files(" + fields + ")",
        pageSize: "200"
      });
      if (next) p.set("pageToken", next);
      var r = await (await api(API + "?" + p)).json();
      out = out.concat(r.files || []);
      next = r.nextPageToken || "";
    } while (next && out.length < 4000);
    return out;
  }
  async function find(qs, ofOwner) {
    var l = await list(qs, "id,owners(emailAddress)");
    if (ofOwner && C.OWNER_EMAIL)
      l = l.filter(function (f) {
        return (f.owners || []).some(function (o) {
          return plain(o.emailAddress) === plain(C.OWNER_EMAIL);
        });
      });
    return l.map(function (f) {
      return f.id;
    });
  }
  async function ensureFile() {
    if (fileId) return;
    /* only the file that belongs to the owner counts, so nobody gets in with a file of their own */
    var f = await find("name='" + FILE + "' and trashed=false", true);
    if (f.length) {
      fileId = f[0];
      ls("fid", fileId);
      noFile = false;
      return;
    }
    if (!isOwner()) {
      noFile = true;
      ls("login", null);
      throw new Error("nofile");
    }
    var p = part({ name: FILE, mimeType: "application/json" }, "application/json", JSON.stringify(store));
    fileId = (
      await (
        await api(UP + "?uploadType=multipart&fields=id", {
          method: "POST",
          headers: { "Content-Type": p.type },
          body: p.body
        })
      ).json()
    ).id;
    ls("fid", fileId);
    noFile = false;
    seen = "";
  }
  /* version 1.13: this login may open the company file, but not change it */
  var onlySee = false;
  async function md5() {
    var m = await (await api(API + "/" + fileId + "?fields=md5Checksum,trashed,description,appProperties,capabilities(canEdit)")).json();
    if (m.trashed) throw new Error("binned");
    onlySee = !!m.capabilities && m.capabilities.canEdit === false;
    readMails(m.description);
    readOn(m.appProperties);
    return m.md5Checksum || "";
  }
  /* ===== NEW IN VERSION 9: who is online =====
     Everybody who has the app open writes a small mark on the data file once a minute: the time, the page and the mail address.
     The mark is a property of the file, not part of the records, so it never gets in the way of saving. The app looks at it every 25 seconds.
     Online means: a mark that is less than two and a half minutes old. */
  var marks = {},
    myPage = "home",
    beatAt = 0,
    LIVE = 15e4;
  function markKey(e) {
    var a = 5381;
    for (var i = 0; i < e.length; i++) a = ((a * 33) ^ e.charCodeAt(i)) >>> 0;
    return "on_" + a.toString(36);
  }
  function readOn(p) {
    var was = JSON.stringify(peopleOn().map(function (x) { return x.e + x.on + x.p; })),
      now = Date.now();
    for (var k in p || {}) {
      if (k.indexOf("on_") !== 0) continue;
      var v = String(p[k]).split("|"),
        t = parseInt(v[0], 36) * 1000 || 0,
        m = marks[k];
      /* clocks of phones differ: a mark that has just changed is new, whatever time it says */
      marks[k] = { e: v[2] || "", p: v[1] || "", t: t, off: v[3] === "0", raw: p[k], at: m ? (m.raw === p[k] ? m.at : now) : t > now - LIVE ? Math.min(t, now) : 0 };
    }
    if (JSON.stringify(peopleOn().map(function (x) { return x.e + x.on + x.p; })) !== was) paint();
  }
  /* everybody who ever had version 9 open. on: is online now, t: seen last, p: the page */
  function peopleOn() {
    if (GUEST) return (window.JF_GUEST_ON || []).slice();
    var now = Date.now(),
      mine = markKey(email),
      out = Object.keys(marks).filter(function (k) {
        return marks[k].e && k !== mine;
      }).map(function (k) {
        var m = marks[k];
        return { e: m.e, p: m.p, t: m.t, on: !m.off && now - m.at < LIVE };
      });
    if (email) out.push({ e: email, p: myPage, t: now, on: true, me: true, here: live() && synced });
    return out.sort(function (a, b) {
      return (b.on ? 1 : 0) - (a.on ? 1 : 0) || b.t - a.t;
    });
  }
  async function beat(off) {
    if (GUEST || !live() || !synced || !fileId || !email) return;
    if (!off && (document.hidden || Date.now() - beatAt < 55000)) return;
    beatAt = off ? 0 : Date.now();
    var o = {},
      old = Date.now() - 30 * 864e5;
    o[markKey(email)] = [Math.round(Date.now() / 1000).toString(36), myPage.slice(0, 12), email.slice(0, 84)].join("|") + (off ? "|0" : "");
    for (var k in marks) if (marks[k].t < old && k !== markKey(email)) o[k] = null;
    try {
      await fetch(API + "/" + fileId + "?fields=id", {
        method: "PATCH",
        keepalive: true,
        headers: { Authorization: "Bearer " + tok, "Content-Type": "application/json" },
        body: JSON.stringify({ appProperties: o })
      });
    } catch (e) {}
  }

  /* ===== A COPY BEFORE A NEW VERSION: a copy of the data file as it was before =====
     Made once, before version 1.10 writes for the first time. It stands in the shared folder. Without it nothing is written to the file. */
  async function firstCopy() {
    if (ls("copy110") === fileId) return;
    if (!(await list("trashed=false and appProperties has { key='jfKey' and value='before110' }", "id")).length) {
      var meta = {
        name: "Copy from before version 1.10, " + new Date().toISOString().slice(0, 10) + ".json",
        appProperties: { jfKey: "before110" }
      };
      if (folderOf()) meta.parents = [folderOf()];
      try {
        await api(API + "/" + fileId + "/copy?fields=id", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(meta)
        });
      } catch (e) {
        if (!e.status || e.message === "auth") throw e;
        /* this person may not copy the file: the same text is saved as a new one */
        var t = await (await api(API + "/" + fileId + "?alt=media")).text(),
          p = part(Object.assign({ mimeType: "application/json" }, meta), "application/json", t);
        await api(UP + "?uploadType=multipart&fields=id", { method: "POST", headers: { "Content-Type": p.type }, body: p.body });
      }
    }
    ls("copy110", fileId);
  }

  /* The code that sends the mails writes a short note into the description of the data file: that it is on, and what it sent last. */
  var mailNote = { on: false };
  function readMails(t) {
    var n = { on: false },
      m = /J Fire Desk mails (\{.*\})/.exec(String(t || ""));
    if (m)
      try {
        n = JSON.parse(m[1]);
      } catch (e) {}
    if (JSON.stringify(n) !== JSON.stringify(mailNote)) {
      mailNote = n;
      paint();
    }
  }
  /* ===== NEW IN VERSION 9: two people changed the same record at the same time =====
     Both changes stay. Box by box: what only one of them changed is taken from that person. Where both changed the same box,
     the later one counts, and the other value is written down in the history of the record, so it can be put back. */
  var base0 = stored("base0") || {};
  function same(a, b) {
    return a === b || JSON.stringify(a) === JSON.stringify(b);
  }
  /* does record a already contain what was done in b? */
  function knows(a, b) {
    var y = b.h && b.h[0];
    return !!y && (a.h || []).some(function (x) {
      return x.t === y.t && x.b === y.b;
    });
  }
  function joinH(a, b) {
    var on = {};
    return (a.h || [])
      .concat(b.h || [])
      .filter(function (x) {
        var k = x.t + "|" + x.b + "|" + x.a;
        return on[k] ? false : (on[k] = 1);
      })
      .sort(function (x, y) {
        return y.t - x.t;
      });
  }
  function join(p, b0, a, b) {
    var late = a.u >= b.u ? a : b,
      other = late === a ? b : a,
      h = joinH(a, b),
      lost = {},
      out;
    if (a.x || b.x) {
      /* one deleted it while the other changed it: the change is kept */
      var live1 = a.x ? b : a;
      if (a.x && b.x) return Object.assign({}, late, { h: trimH(h) });
      out = clone(live1.d);
      h.unshift({ t: Date.now(), b: (a.x ? a : b).b || "", a: "both", f: ["Deleted here while it was being changed. The change was kept."] });
    } else {
      out = {};
      var o = b0.d || {},
        L = late.d,
        O = other.d,
        keys = {};
      Object.keys(L).concat(Object.keys(O)).forEach(function (k) {
        keys[k] = 1;
      });
      Object.keys(keys).forEach(function (k) {
        var v = L[k];
        if (same(L[k], O[k])) v = L[k];
        else if (same(L[k], o[k])) v = O[k];
        else if (same(O[k], o[k])) v = L[k];
        else {
          /* lists that only grew, such as payments: both ends are kept */
          var z = Array.isArray(o[k]) ? o[k] : [],
            n = z.length,
            grew = Array.isArray(L[k]) && Array.isArray(O[k]) && same(L[k].slice(0, n), z) && same(O[k].slice(0, n), z) && k !== "items" && k !== "lines";
          if (grew) v = L[k].concat(O[k].slice(n));
          else if (!/^(ver|made|created)$/.test(k)) lost[k] = O[k] === undefined ? null : O[k];
        }
        if (v !== undefined) out[k] = clone(v);
      });
      if (Object.keys(lost).length) {
        var w = [];
        try {
          var x1 = clone(out);
          Object.keys(lost).forEach(function (k) {
            x1[k] = lost[k];
          });
          if (notes) w = notes(p, out, x1);
        } catch (e) {}
        h.unshift({ t: Date.now(), b: other.b || "", a: "both", f: w, o: lost });
      }
    }
    return { d: out, u: Math.max(a.u, b.u) + 1, x: false, h: trimH(h), b: late.b || "" };
  }
  function meet(docs) {
    var joined = false;
    for (var k in docs) {
      var a = store.docs[k],
        b = docs[k];
      if (!a || !b || typeof b.u !== "number") continue;
      if (a.u === b.u) {
        /* the same record, or two people in the very same thousandth of a second */
        if ((a.b || "") === (b.b || "") || (!!a.x === !!b.x && same(a.d, b.d))) continue;
        if (!base0[k]) {
          store.docs[k] = clone(b);
          joined = moved[k.split("/")[0]] = 1;
          continue;
        }
      }
      if (!base0[k]) continue;
      if (b.u === base0[k].u || knows(a, b) || knows(b, a)) continue;
      store.docs[k] = join(k, base0[k], a, b);
      joined = true;
      dirty[k] = fresh[k] = moved[k.split("/")[0]] = 1;
      base0[k] = { d: b.x ? {} : clone(b.d), u: b.u, t: Date.now() };
    }
    var old = Date.now() - 9e5;
    for (var q0 in base0) if (!dirty[q0] && base0[q0].t < old) delete base0[q0];
    return joined;
  }
  async function pull(sum) {
    var t = await (await api(API + "/" + fileId + "?alt=media")).text(),
      r = { docs: {} };
    if (t.trim()) {
      try {
        r = JSON.parse(t);
      } catch (e) {
        throw new Error("badfile");
      }
      if (!r || typeof r.docs !== "object") throw new Error("badfile");
    }
    var joined = meet(r.docs);
    for (var k in store.docs) {
      var a = store.docs[k],
        b = r.docs[k];
      if (!b || a.u > b.u) dirty[k] = 1;
      else delete dirty[k];
    }
    if (merge(r.docs) || joined) {
      save();
      emit();
    } else save();
    seen = sum;
  }
  async function syncNow() {
    if (!C.CLIENT_ID || !ls("signed")) return;
    if (!live()) {
      paint();
      return;
    }
    if (busy) {
      again = true;
      return;
    }
    busy = true;
    try {
      if (!email) await whoAmI();
      await ensureFile();
      for (var go = 0; go < 4; go++) {
        var sum = await md5();
        if (!seen || sum !== seen) await pull(sum);
        if (!count(dirty)) break;
        /* someone else may have saved in the meantime: look once more just before writing */
        await firstCopy();
        if ((await md5()) !== seen) continue;
        var sent = {};
        Object.keys(dirty).forEach(function (k) {
          sent[k] = store.docs[k] ? store.docs[k].u : 0;
        });
        var r = await (
          await api(UP + "/" + fileId + "?uploadType=media&fields=md5Checksum", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(store)
          })
        ).json();
        seen = r.md5Checksum || "";
        wrote = true;
        Object.keys(sent).forEach(function (k) {
          if (store.docs[k] && store.docs[k].u === sent[k]) delete dirty[k];
        });
        save();
        break;
      }
      /* the company file opened, so this person is on the team */
      synced = true;
      prob = "";
      noFile = false;
      lost = 0;
      remember();
      beat();
    } catch (e) {
      var m = String((e && e.message) || e);
      if (m === "auth" || m === "nofile") {
      } else if (e && e.status === 404 && lost < 2) {
        lost++;
        fileId = "";
        ls("fid", null);
        seen = "";
        again = true;
      } else {
        prob = navigator.onLine === false ? "" : explain(e);
        /* Google has confirmed that this is the owner, so a Drive problem must not lock the owner out */
        if (verified && isOwner()) remember();
      }
    } finally {
      busy = false;
      paint();
      if (again) {
        again = false;
        setTimeout(syncNow, 700);
      } else if (live() && synced && !prob) {
        shareFolder()
          .then(flushPdf, function () {})
          .then(bookLater);
      }
    }
  }

  /* ---- PDF copies in Drive ---- */
  var q = stored("pdfq") || [],
    maker = null,
    pdfBusy = false;
  function folderOf() {
    var m = store.docs["meta/drive"];
    return (m && !m.x && m.d && m.d.pdfFolder) || "";
  }
  function queuePdf(key) {
    if (!C.CLIENT_ID) return;
    if (q.indexOf(key) < 0) q.push(key);
    ls("pdfq", JSON.stringify(q));
    paint();
    setTimeout(flushPdf, 2500);
  }
  async function perms(id) {
    return (
      (await (await api(API + "/" + id + "/permissions?fields=permissions(id,emailAddress,role)")).json())
        .permissions || []
    );
  }
  async function give(id, e) {
    await api(API + "/" + id + "/permissions?sendNotificationEmail=false", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "writer", type: "user", emailAddress: e })
    });
  }
  /* the owner keeps one PDF folder, shared with the same people as the data file */
  async function shareFolder() {
    if (shared || !isOwner() || !live()) return;
    shared = true;
    try {
      var id = folderOf();
      if (id) {
        var m = null;
        try {
          m = await (await api(API + "/" + id + "?fields=id,trashed")).json();
        } catch (e) {
          if (e.status !== 404) throw e;
        }
        if (!m || m.trashed) id = "";
      }
      if (!id) {
        var f = await find("name='" + FOLDER + "' and mimeType='" + DIR + "' and trashed=false and 'me' in owners");
        id = f.length
          ? f[0]
          : (
              await (
                await api(API + "?fields=id", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ name: FOLDER, mimeType: DIR })
                })
              ).json()
            ).id;
        await put("meta/drive", { pdfFolder: id }, false);
      }
      await oldFolder(true);
      var a = await perms(fileId),
        b = await perms(id);
      for (var i = 0; i < a.length; i++) {
        var p = a[i];
        if (p.role === "owner" || !p.emailAddress) continue;
        if (
          !b.some(function (x) {
            return x.id === p.id || String(x.emailAddress || "").toLowerCase() === p.emailAddress.toLowerCase();
          })
        )
          await give(id, p.emailAddress);
      }
    } catch (e) {
      shared = false;
      throw e;
    }
  }
  /* one folder for each kind of document, inside the shared folder: Quotations, Invoices, E-way challans and so on.
     A folder is made when the first document of its kind is saved. */
  var dirOk = {};
  async function dirId(name) {
    var top = folderOf(),
      m = store.docs["meta/drive"],
      id = (m && !m.x && m.d && m.d.dirs && m.d.dirs[name]) || "",
      x = null;
    if (!name) return top;
    if (dirOk[name]) return dirOk[name];
    if (id) {
      try {
        x = await (await api(API + "/" + id + "?fields=id,trashed")).json();
      } catch (e) {
        if (e.status !== 404) throw e;
      }
      if (!x || x.trashed) id = "";
    }
    if (!id) {
      id =
        (
          await find(
            "name='" + name.replace(/'/g, "\\'") + "' and mimeType='" + DIR + "' and '" + top + "' in parents and trashed=false"
          )
        )[0] ||
        (
          await (
            await api(API + "?fields=id", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ name: name, mimeType: DIR, parents: [top] })
            })
          ).json()
        ).id;
      var d = clone(store.docs["meta/drive"].d);
      d.dirs = Object.assign({}, d.dirs);
      d.dirs[name] = id;
      await put("meta/drive", d, false);
    }
    dirOk[name] = id;
    return id;
  }
  function copies(key, fields) {
    return list("trashed=false and appProperties has { key='jfKey' and value='" + key + "' }", fields);
  }
  async function putPdf(dir, key, name, blob, type) {
    var folder = await dirId(dir),
      f = (await copies(key, "id,parents"))[0],
      meta = { name: name, mimeType: type || "application/pdf" },
      url = UP,
      m = "POST",
      move = "";
    if (f) {
      url += "/" + f.id;
      m = "PATCH";
      /* a copy from an earlier version stands next to the folders: it moves into its own one */
      if (f.parents && f.parents.indexOf(folder) < 0)
        move = "&addParents=" + folder + "&removeParents=" + f.parents.join(",");
    } else {
      meta.parents = [folder];
      meta.appProperties = { jfKey: key };
    }
    var p = part(meta, type || "application/pdf", blob),
      go = function (x) {
        return api(url + "?uploadType=multipart&fields=id" + x, {
          method: m,
          headers: { "Content-Type": p.type },
          body: p.body
        });
      };
    try {
      return (await (await go(move)).json()).id;
    } catch (e) {
      /* a team member may not move a file of somebody else: then it is only renewed where it is */
      if (!move || e.status !== 403) throw e;
      return (await (await go("")).json()).id;
    }
  }
  /* the record was deleted in the app: keep the PDF, but mark it so nobody sends it by mistake */
  async function retire(key) {
    var f = (await copies(key, "id,name"))[0];
    if (!f) return;
    var n = f.name || "";
    if (n.indexOf("DELETED ") !== 0)
      await api(API + "/" + f.id + "?fields=id", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "DELETED " + n })
      });
  }
  async function flushPdf() {
    if (pdfBusy || !q.length || !maker || !live() || !synced) return;
    var folder = folderOf();
    if (!folder) return;
    pdfBusy = true;
    var key = "";
    try {
      while (q.length && live()) {
        key = q.shift();
        var p = null;
        try {
          p = maker(key);
        } catch (e) {
          if (window.console) console.error(e);
        }
        if (p) await putPdf(p.dir || "", key, p.name, p.blob);
        else if (store.docs[key] && store.docs[key].x) await retire(key);
        ls("pdfq", JSON.stringify(q));
        key = "";
        paint();
      }
    } catch (e) {
      if (key && q.indexOf(key) < 0) q.unshift(key);
      ls("pdfq", JSON.stringify(q));
    } finally {
      pdfBusy = false;
      paint();
    }
  }

  /* ---- old files ----
   The folder "Old files" sits inside the shared folder, so the whole team can open it. Files put there in Google Drive show in the app too. */
  var FF = "id,name,mimeType,size,modifiedTime,webViewLink,owners(displayName,emailAddress)";
  function oldId() {
    var m = store.docs["meta/drive"];
    return (m && !m.x && m.d && m.d.oldFolder) || "";
  }
  var oldBusy = null; /* asked for twice at the same moment: make it only once */
  function oldFolder(make) {
    if (!oldBusy) {
      oldBusy = seekOld(make);
      var free = function () {
        oldBusy = null;
      };
      oldBusy.then(free, free);
    }
    return oldBusy;
  }
  async function seekOld(make) {
    var top = folderOf(),
      id = oldId(),
      m = null;
    if (!top) return "";
    if (id) {
      try {
        m = await (await api(API + "/" + id + "?fields=id,trashed")).json();
      } catch (e) {
        if (e.status !== 404) throw e;
      }
      if (m && !m.trashed) return id;
    }
    id =
      (await find("name='" + OLD + "' and mimeType='" + DIR + "' and '" + top + "' in parents and trashed=false"))[0] ||
      "";
    if (!id && make)
      id = (
        await (
          await api(API + "?fields=id", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: OLD, mimeType: DIR, parents: [top] })
          })
        ).json()
      ).id;
    if (id) await put("meta/drive", Object.assign({}, store.docs["meta/drive"].d, { oldFolder: id }), false);
    return id;
  }
  /* what is inside a folder: folders first, then the newest */
  async function openFolder(id) {
    id = id || (await oldFolder(true));
    return {
      id: id,
      files: id ? await list("'" + id + "' in parents and trashed=false", FF, "folder,modifiedTime desc") : []
    };
  }
  async function addFile(folder, f) {
    var type = f.type || "application/octet-stream",
      meta = { name: f.name, parents: [folder] },
      J = "application/json; charset=UTF-8",
      long = 6e5;
    if (f.type) meta.mimeType = f.type;
    if (f.lastModified) meta.modifiedTime = new Date(f.lastModified).toISOString();
    /* big files go in two steps: Drive gives an address first, then the file is sent there */
    if (f.size > 45e5) {
      var r = await api(UP + "?uploadType=resumable&fields=" + FF, {
          method: "POST",
          headers: { "Content-Type": J, "X-Upload-Content-Type": type, "X-Upload-Content-Length": String(f.size) },
          body: JSON.stringify(meta)
        }),
        to = r.headers.get("Location");
      if (to) {
        r = await timed(to, { method: "PUT", headers: { "Content-Type": type }, body: f }, long);
        if (!r.ok) {
          var e = new Error("drive " + r.status);
          e.status = r.status;
          e.body = await r.text();
          throw e;
        }
        return r.json();
      }
    }
    var p = part(meta, type, f);
    return (
      await api(
        UP + "?uploadType=multipart&fields=" + FF,
        { method: "POST", headers: { "Content-Type": p.type }, body: p.body },
        long
      )
    ).json();
  }
  /* the PDF copy of one document, or null when it is not in Drive yet */
  async function copyOf(key) {
    return folderOf() ? (await copies(key, FF))[0] || null : null;
  }
  /* opens in the Google account that is used in the app, also when the browser knows several */
  function driveLink(u) {
    return u ? u + (u.indexOf("?") < 0 ? "?" : "&") + "authuser=" + encodeURIComponent(email) : "";
  }

  /* ---- one Excel file with all records ----
   Made again after something was saved. The file remembers which state of the records it shows (jfSum), so only one device does the work. */
  var bookMaker = null,
    book = { at: "", link: "", sum: "", busy: false },
    bookT = 0,
    bookFor = "",
    bookBad = 0,
    wrote = false;
  function bookLater() {
    if (!bookMaker || !seen || bookFor === seen || bookBad > 3) return;
    bookFor = seen;
    clearTimeout(bookT);
    bookT = setTimeout(putBook, wrote ? 12000 : 60000);
    wrote = false;
  }
  async function putBook() {
    var top = folderOf(),
      sum = seen;
    if (book.busy || !bookMaker || !top || !sum || book.sum === sum) return;
    if (!live() || !synced || count(dirty)) {
      bookFor = "";
      return;
    }
    book.busy = true;
    paint();
    try {
      var Q = "'" + top + "' in parents and trashed=false and appProperties has { key='jfKey' and value='records' }",
        F = FF + ",appProperties",
        f = (await list(Q, F))[0];
      if (!f && !isOwner()) return;
      if (!f || !f.appProperties || f.appProperties.jfSum !== sum) {
        var meta = { name: BOOK, mimeType: XLS, appProperties: { jfKey: "records", jfSum: sum } };
        if (!f) meta.parents = [top];
        var p = part(meta, XLS, await bookMaker()),
          made = !f;
        f = await (
          await api(
            UP + (f ? "/" + f.id : "") + "?uploadType=multipart&fields=" + F,
            { method: f ? "PATCH" : "POST", headers: { "Content-Type": p.type }, body: p.body },
            12e4
          )
        ).json();
        /* two devices made the first one at the same moment: keep only the older file */
        if (made) {
          var all = await list(Q, "id");
          if (all.length > 1 && all[0].id !== f.id) {
            await api(API + "/" + f.id, { method: "DELETE" });
            f = (await list(Q, F))[0];
          }
        }
      }
      book.sum = sum;
      book.at = f.modifiedTime || new Date().toISOString();
      book.link = f.webViewLink || "";
      bookBad = 0;
    } catch (e) {
      bookFor = "";
      bookBad++;
    } finally {
      book.busy = false;
      paint();
      if (seen !== sum) {
        bookFor = "";
        bookLater();
      }
    }
  }

  /* ---- sending a mail ----
   It goes out through Gmail, from the account that is logged in, and stands in the Sent folder there like any other mail. */
  function toB64(a) {
    var s = "";
    for (var i = 0; i < a.length; i += 8190) s += String.fromCharCode.apply(null, a.subarray(i, i + 8190));
    return btoa(s);
  }
  function utf8(t) {
    return new TextEncoder().encode(t);
  }
  /* a line of the mail head: other letters than plain English ones are packed, as the mail rules ask */
  function headText(t) {
    t = String(t || "")
      .replace(/[\r\n\t]+/g, " ")
      .trim();
    if (/^[\x20-\x7e]*$/.test(t)) return t;
    var out = [],
      cur = "";
    Array.from(t).forEach(function (c) {
      if (utf8(cur + c).length > 42) {
        out.push(cur);
        cur = "";
      }
      cur += c;
    });
    if (cur) out.push(cur);
    return out
      .map(function (x) {
        return "=?UTF-8?B?" + toB64(utf8(x)) + "?=";
      })
      .join("\r\n ");
  }
  /* long rows of letters are cut after 76, also as the mail rules ask */
  function rowsOf(t) {
    return (t.match(/.{1,76}/g) || [""]).join("\r\n") + "\r\n";
  }
  /* a file, packed piece by piece, so that a big one does not fill the memory of a phone */
  async function packed(blob) {
    var out = [],
      step = 57 * 4096;
    for (var i = 0; i < blob.size; i += step)
      out.push(rowsOf(toB64(new Uint8Array(await blob.slice(i, i + step).arrayBuffer()))));
    return out;
  }
  async function mailText(m) {
    var b = "jfm" + newId(),
      name = headText(m.fromName).replace(/["\\]/g, ""),
      line = function (k, l) {
        return l && l.length
          ? k +
              ": " +
              l
                .map(function (x) {
                  return String(x).replace(/[\r\n]+/g, "");
                })
                .join(",\r\n ") +
              "\r\n"
          : "";
      };
    var out = [
      "From: " +
        (name ? (/^=\?/.test(name) ? name : '"' + name + '"') + " " : "") +
        "<" +
        email +
        ">\r\n" +
        line("To", m.to) +
        line("Cc", m.cc) +
        line("Reply-To", m.replyTo ? [m.replyTo] : []) +
        "Subject: " +
        headText(m.subject) +
        '\r\nMIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary="' +
        b +
        '"\r\n\r\n--' +
        b +
        "\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n",
      rowsOf(toB64(utf8(String(m.text || "").replace(/\r?\n/g, "\r\n"))))
    ];
    /* a file name with other letters, such as Tamil, is packed in the two ways that mail programs know */
    for (var i = 0; i < (m.files || []).length; i++) {
      var f = m.files[i],
        n = String(f.name)
          .replace(/[\r\n"\\]+/g, " ")
          .trim(),
        easy = /^[\x20-\x7e]*$/.test(n);
      out.push(
        "--" +
          b +
          "\r\nContent-Type: " +
          (f.blob.type || "application/octet-stream") +
          ';\r\n name="' +
          headText(n) +
          '"\r\nContent-Disposition: attachment;\r\n ' +
          (easy
            ? 'filename="' + n + '"'
            : "filename*=UTF-8''" +
              encodeURIComponent(n).replace(/['()*]/g, function (c) {
                return "%" + c.charCodeAt(0).toString(16).toUpperCase();
              })) +
          "\r\nContent-Transfer-Encoding: base64\r\n\r\n"
      );
      out = out.concat(await packed(f.blob));
    }
    out.push("--" + b + "--\r\n");
    return new Blob(out, { type: "message/rfc822" });
  }
  function b64url(a) {
    return toB64(a).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function jsonSend(bytes, ms) {
    return api(
      MAILJSON,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ raw: b64url(bytes) }) },
      ms
    );
  }
  /* Google does not let the browser read the answer of the big-mail address when something is wrong.
     This asks the normal address with an empty mail without any receiver: nothing goes out, but the real reason comes back. */
  async function why2() {
    try {
      await jsonSend(utf8("Subject: check\r\n\r\ncheck\r\n"), 30000);
    } catch (e) {
      if (e && e.status && e.status !== 400) return e;
      if (e && e.message === "auth") return e;
    }
    return null;
  }
  async function sendMail(m) {
    if (!mayMail()) throw new Error("nomail");
    var mail = await mailText(m),
      r;
    /* up to about 3.4 MB the normal address takes it, and its errors can be read */
    if (mail.size <= 3.4e6) r = await jsonSend(new Uint8Array(await mail.arrayBuffer()), 6e5);
    else
      try {
        r = await api(MAILTO, { method: "POST", headers: { "Content-Type": "message/rfc822" }, body: mail }, 6e5);
      } catch (e) {
        if (e && (e.status || e.message === "auth")) throw e;
        var w = navigator.onLine === false ? null : await why2();
        throw w || e;
      }
    return r.json();
  }
  /* what went wrong, in plain words. code: api when Gmail is not switched on for this app yet, allow when the permission is missing */
  function mailError(e) {
    var b = String((e && e.body) || ""),
      st = e && e.status,
      m = String((e && e.message) || "");
    if (
      m === "nomail" ||
      m === "auth" ||
      (st === 403 && /insufficientPermissions|SCOPE_INSUFFICIENT|insufficient authentication scopes/i.test(b))
    )
      return {
        code: "allow",
        text: "Google has not allowed this app to send mails yet, or the login ran out. Tap Allow, and tick the box for sending email."
      };
    if (/accessNotConfigured|SERVICE_DISABLED|has not been used in project/i.test(b))
      return {
        code: "api",
        text: "Gmail is not switched on for this app yet. The owner does this once in Google Cloud."
      };
    if (st === 400 && /recipient|To header|address/i.test(b))
      return { code: "to", text: "Google did not accept the address. Check it and send again." };
    if (st === 413 || /too large|exceeds the maximum/i.test(b))
      return { code: "big", text: "The mail is too big for Gmail. Take out a file, or send a smaller one." };
    if (st === 429 || /rateLimitExceeded|quotaExceeded|dailyLimitExceeded|userRateLimit/i.test(b))
      return {
        code: "limit",
        text: "Gmail has stopped sending for now, because many mails went out. Try again later."
      };
    if (st) {
      var said = "";
      try {
        said = (JSON.parse(b).error || {}).message || "";
      } catch (x) {}
      said = String(said || b || "")
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 180);
      return {
        code: "google",
        text: "Gmail did not send the mail (error " + st + ")" + (said ? ": " + said : ".")
      };
    }
    if (navigator.onLine === false) return { code: "net", text: "You are offline. The mail was not sent." };
    if (e && e.name === "AbortError")
      return { code: "net", text: "Gmail took too long to answer, so the mail was not sent. Try again, or send fewer files." };
    return {
      code: "net",
      text:
        "The mail was not sent: this device could not reach Gmail" +
        (m && !/^drive /.test(m) ? " (" + m.slice(0, 80) + ")" : "") +
        ". Try again in a moment."
    };
  }

  /* ---- the check of login and mail ----
   Goes through everything that has to work, one after the other. Nothing is sent and nothing is changed.
   Each line: what is looked at, ok / bad / skip, and what to do. */
  async function check(tell) {
    var out = [],
      say = function (id, s, text) {
        var o = { id: id, s: s, text: text };
        out.push(o);
        if (tell) tell(out.slice());
        return s === "ok";
      },
      left = function (l) {
        l.forEach(function (x) {
          say(x, "skip", "Not looked at yet. Fix the line above first.");
        });
        return out;
      };
    if (navigator.onLine === false) {
      say("net", "bad", "This device is offline. Connect to the internet, then check again.");
      return left(["login", "drive", "file", "allow", "gmail"]);
    }
    say("net", "ok", "Connected.");
    if (!live()) {
      say("login", "bad", "Google is not connected at the moment. Tap Connect Google, then check again.");
      return left(["drive", "file", "allow", "gmail"]);
    }
    say(
      "login",
      "ok",
      "Logged in as " + email + ". Google keeps this open until " +
        new Date(tokExp).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) +
        ", then it asks for one tap."
    );
    try {
      await api(API + "?pageSize=1&fields=files(id)", {}, 20000);
      say("drive", "ok", "Google Drive answers.");
    } catch (e) {
      say("drive", "bad", explain(e));
      return left(["file", "allow", "gmail"]);
    }
    try {
      await ensureFile();
      var m = await (await api(API + "/" + fileId + "?fields=trashed,capabilities(canEdit)", {}, 20000)).json();
      if (m.trashed) say("file", "bad", explain(new Error("binned")));
      else if (m.capabilities && m.capabilities.canEdit === false)
        say("file", "bad", "You can open the company file but not change it. The owner gives you edit access under Team.");
      else say("file", "ok", "The company file opens and can be changed.");
    } catch (e) {
      say(
        "file",
        "bad",
        e && e.message === "nofile"
          ? "The company file is not shared with " + email + ". The owner adds this address under Team."
          : explain(e)
      );
    }
    if (!mayMail()) {
      say("allow", "bad", "Google has not allowed this app to send mails for " + email + " yet. Tap Allow mails.");
      return left(["gmail"]);
    }
    say("allow", "ok", "Sending mails is allowed for " + email + ".");
    /* a mail without any receiver: Gmail refuses it, and the way it refuses tells whether Gmail is switched on */
    try {
      await jsonSend(utf8("Subject: check\r\n\r\ncheck\r\n"), 30000);
      say("gmail", "ok", "Gmail is switched on for this app.");
    } catch (e) {
      if (e && e.status === 400) say("gmail", "ok", "Gmail is switched on for this app.");
      else say("gmail", "bad", mailError(e).text);
    }
    return out;
  }

  /* ---- guest login ---- */
  function wipe(pre) {
    try {
      Object.keys(localStorage).forEach(function (k) {
        if (k.indexOf(pre) === 0) localStorage.removeItem(k);
      });
    } catch (e) {}
  }
  async function guestIn(user, pass) {
    if (!GKEY) return false;
    var b = new Uint8Array(
        await crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode("J Fire Desk|" + String(user).trim().toLowerCase() + "|" + String(pass).trim())
        )
      ),
      x = "";
    b.forEach(function (n) {
      x += (n < 16 ? "0" : "") + n.toString(16);
    });
    if (x !== GKEY) return false;
    wipe("jfguest.");
    sessionStorage.setItem("jfguest", "1");
    location.reload();
    return true;
  }
  function guestOut() {
    wipe("jfguest.");
    try {
      sessionStorage.removeItem("jfguest");
    } catch (e) {}
    history.replaceState(null, "", location.pathname + location.search);
    location.reload();
  }

  /* ---- keep things moving ---- */
  setInterval(function () {
    if (document.hidden) return;
    if (live()) syncNow();
    else paint();
  }, 25000);
  window.addEventListener("pagehide", function () {
    beat(true);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) beat(true);
    if (!document.hidden && !adopt()) {
      if (live()) syncNow();
      else paint();
    }
  });
  window.addEventListener("online", function () {
    if (gsi === -1) loadGsi();
    paint();
    syncNow();
  });
  window.addEventListener("offline", paint);

  /* the app opened from its own icon, on iPhone or Android */
  function homeApp() {
    return (
      navigator.standalone === true ||
      !!(
        window.matchMedia &&
        (matchMedia("(display-mode: standalone)").matches ||
          matchMedia("(display-mode: fullscreen)").matches ||
          matchMedia("(display-mode: minimal-ui)").matches)
      )
    );
  }

  /* ---- used by the app ---- */
  window.JF_SYNC = {
    state: state,
    connect: connect,
    connectByRedirect: connectByRedirect,
    allowMail: allowMail,
    mayMail: mayMail,
    sendMail: sendMail,
    mailError: mailError,
    /* small choices of this device, such as list or cards, and the mail somebody is writing */
    pref: function (k, v) {
      return v === undefined ? ls(k === "draft" ? k : "p." + k) || "" : ls(k === "draft" ? k : "p." + k, v);
    },
    redirectUri: redirectUri,
    chromePage: chromePage,
    check: check,
    homeApp: homeApp,
    whyText: whyText,
    syncNow: syncNow,
    onChange: function (f) {
      cbs.push(f);
    },
    /* The records leave this device too. What is not in Drive yet stays, locked, and is sent after the next login. */
    logOut: function () {
      if (GUEST) {
        guestOut();
        return;
      }
      beat(true);
      if (!count(dirty) && !q.length)
        ["data", "base", "pk", "dirty", "base0"].forEach(function (k) {
          ls(k, null);
        });
      ["login", "email", "fid", "tok", "rst", "rstm", "mail", "draft"].forEach(function (k) {
        ls(k, null);
      });
      ls("pick", "1");
      tok = null;
      ls("signed", null);
      history.replaceState(null, "", location.pathname + location.search);
      location.reload();
    },
    people: async function () {
      await ensureFile();
      return perms(fileId);
    },
    addPerson: async function (e) {
      await ensureFile();
      await give(fileId, e);
      var f = folderOf();
      if (f) await give(f, e);
    },
    removePerson: async function (id) {
      await ensureFile();
      await api(API + "/" + fileId + "/permissions/" + id, { method: "DELETE" });
      var f = folderOf();
      if (f)
        try {
          await api(API + "/" + f + "/permissions/" + id, { method: "DELETE" });
        } catch (e) {}
    },
    setPdfMaker: function (f) {
      maker = f;
    },
    queuePdf: queuePdf,
    db: db,
    openFolder: openFolder,
    addFile: addFile,
    /* version 1.10, for the full backup: is this file still there, and a new folder */
    hasFile: async function (id) {
      try {
        var f = await (await api(API + "/" + id + "?fields=id,trashed")).json();
        return !!f.id && !f.trashed;
      } catch (e) {
        if (e && e.status === 404) return false;
        throw e;
      }
    },
    newFolder: async function (parent, name) {
      return (await api(API + "?fields=id,name", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name, mimeType: DIR, parents: [parent] }) })).json();
    },
    /* version 1.10: a photo, in the folder Photos. Gives back its number in Drive */
    putPhoto: async function (key, name, blob) {
      if (!live() || !folderOf()) throw new Error("offline");
      return putPdf("Photos", key, name, blob, blob.type || "image/jpeg");
    },
    copyOf: copyOf,
    driveLink: driveLink,
    getFile: async function (id) {
      return (await api(API + "/" + id + "?alt=media", {}, 6e5)).blob();
    },
    /* a Google Doc, Sheet or Slides file as a PDF, to look at it */
    getPdf: async function (id) {
      return (await api(API + "/" + id + "/export?mimeType=application/pdf", {}, 6e5)).blob();
    },
    explain: explain,
    mails: function () {
      return Object.assign({}, mailNote);
    },
    /* all records as they are now, for the full backup. Deleted ones and the addresses of the Drive folders are left out. */
    /* version 9 */
    setGuard: function (f) {
      guard = f;
    },
    setNotes: function (f) {
      notes = f;
    },
    me: me,
    guest: GUEST,
    /* the sample records are in: from here on the guest's own changes are written down */
    noteFrom: function () {
      if (GUEST) ls("made2", "1");
    },
    online: peopleOn,
    page: function (p) {
      myPage = p;
    },
    onlySee: function () {
      return onlySee;
    },
    /* who saved a record last and what was changed before */
    past: function (path) {
      var e = store.docs[path];
      return e ? { b: e.b || "", u: e.u, x: e.x, h: (e.h || []).slice() } : null;
    },
    /* the last changes of all records, newest first */
    changes: function (max) {
      var out = [];
      Object.keys(store.docs).forEach(function (k) {
        (store.docs[k].h || []).forEach(function (x) {
          out.push(Object.assign({ path: k, gone: store.docs[k].x }, x));
        });
      });
      return out.sort(function (a, b) {
        return b.t - a.t;
      }).slice(0, max || 400);
    },
    records: function () {
      var o = {};
      Object.keys(store.docs)
        .sort()
        .forEach(function (k) {
          var e = store.docs[k];
          if (!e.x && k.indexOf("meta/") !== 0) o[k] = clone(e.d);
        });
      return o;
    },
    oldFolderId: oldId,
    setBookMaker: function (f) {
      bookMaker = f;
    },
    book: function () {
      return Object.assign({ name: BOOK, now: !!seen && book.sum === seen }, book);
    },
    bookNow: putBook,
    dataFile: FILE,
    folderName: FOLDER,
    guestIn: guestIn,
    firstTime: function () {
      if (!GUEST || ls("made")) return false;
      ls("made", "1");
      return true;
    },
    /* once per device for the owner: documents made before PDF copies existed */
    backfill: function (keys) {
      if (!isOwner() || !live() || !synced || ls("pdfall")) return;
      ls("pdfall", "1");
      keys.forEach(function (k) {
        if (q.indexOf(k) < 0) q.push(k);
      });
      ls("pdfq", JSON.stringify(q));
      flushPdf();
    },
    save: async function (o) {
      var blob = o.data,
        name = o.filename,
        f = null;
      try {
        f = new File([blob], name, { type: blob.type || "application/pdf" });
      } catch (e) {}
      /* Android can share a PDF or a photo, but not an Excel file. That one is saved in Downloads. */
      if (
        f &&
        (/iPhone|iPad/i.test(navigator.userAgent) ||
          (/Android/i.test(navigator.userAgent) && /pdf$|^image\//.test(f.type))) &&
        navigator.canShare &&
        navigator.canShare({ files: [f] })
      ) {
        try {
          await navigator.share({ files: [f], title: name });
          return;
        } catch (e) {
          if (e && e.name === "AbortError") {
            var er = new Error("declined");
            er.code = "declined";
            throw er;
          }
        }
      }
      var u = URL.createObjectURL(blob),
        a = document.createElement("a");
      a.href = u;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () {
        URL.revokeObjectURL(u);
      }, 30000);
    }
  };

  load();
  ["local", "sum", "has"].forEach(function (k) {
    ls(k, null);
  }); /* left over from version 2 */
  var t0 = stored("tok");
  if (t0 && t0.x > Date.now() + 30000) {
    tok = t0.t;
    tokExp = t0.x;
    scopes = String(t0.s || "");
  }
  takeRedirect();
  if (C.CLIENT_ID) loadGsi();
  document.addEventListener("DOMContentLoaded", function () {
    if (live()) syncNow();
    paint();
  });
})();

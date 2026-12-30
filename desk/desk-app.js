/* J FIRE DESK, version 9. The app itself. The list of its parts stands at the top of index.html. Until version 8 this stood in index.html. Created by Trexark, www.trexark.com */
(function () {
  "use strict";
  if (!window.JF_SYNC || !window.jspdf) {
    document.getElementById("login").textContent =
      "The app did not load fully. Check your internet and reload this page.";
    var sp = document.getElementById("splash");
    if (sp) sp.remove();
    return;
  }
  var LOGO = window.JF_LOGO;
  /* Icons: Lucide (ISC License, copyright Lucide Contributors) */
  /* ==========================================================
   PART 5. FIXED LISTS, TAX SUMS AND PDF PAGES
   Company defaults, GST maths, quotation, invoice, credit note, warranty and MOU PDFs
   ========================================================== */
  /* ===== constants ===== */
  var RED = [200, 16, 46],
    DARK = [34, 34, 34],
    GREY = [242, 242, 242],
    LINEC = [205, 205, 205],
    INK = [20, 20, 20],
    MUT = [102, 102, 102],
    PINK = [240, 160, 170];
  var STAGES = ["New", "Contacted", "Site survey", "Quoted", "Negotiation", "Won", "Lost"];
  var SOURCES = [
    "Google",
    "Justdial",
    "IndiaMART",
    "Referral",
    "Walk-in",
    "Instagram",
    "Website form",
    "WhatsApp",
    "Claude",
    "Other"
  ];
  var REQS = [
    "Fire extinguishers",
    "Fire alarm",
    "Sprinkler",
    "Hydrant",
    "Fire NOC support",
    "AMC",
    "Complete fire safety",
    "Other"
  ];
  var EQUIP = ["Extinguishers", "Fire alarm", "Sprinkler", "Hydrant", "Other"];
  var TSTAGES = ["Attract", "Capture", "Sell", "Deliver", "Bill", "Retain", "Admin"];
  var TSTATUS = ["In use", "To set up", "Planned", "Optional"];
  var DOCTYPES = ["TAX INVOICE", "QUOTATION", "PROFORMA INVOICE", "BILL OF SUPPLY"];
  var COPIES = ["(Original Copy)", "(Duplicate Copy)", "(Triplicate Copy)", "(Office Copy)"];
  var TERMS = ["CREDIT BILL", "CASH", "ADVANCE", "ON DELIVERY", "UPI / BANK TRANSFER"];
  var MODES = ["UPI", "Bank transfer", "Cash", "Cheque", "Card", "Other"];
  var CATS = [
    "Salary and wages",
    "Travel and fuel",
    "Transport and delivery",
    "Rent",
    "Electricity, phone, internet",
    "Tools and repairs",
    "Office and printing",
    "Advertising",
    "Commission",
    "Bank charges",
    "Taxes and fees",
    "Food and tea",
    "Other"
  ];
  var WHYBACK = ["Goods returned", "Invoice cancelled", "Price reduced or discount", "Goods short or damaged", "Other"];
  var DCKINDS = ["Supply", "Returnable", "Sample or demo", "For repair or refilling"];
  var DCCOPIES = ["ORIGINAL FOR CONSIGNEE", "DUPLICATE FOR TRANSPORTER", "TRIPLICATE FOR CONSIGNER"];
  var VKINDS = [
    "AMC service",
    "Yearly inspection",
    "Installation",
    "Refilling",
    "Repair",
    "Complaint",
    "Site survey",
    "Other"
  ];
  var UNITS = ["Nos", "No.", "Set", "Job", "Mtr", "Kg", "Ltr", "Lot", "Month", "Year"];
  var SERIES = {
    "TAX INVOICE": "JF/1",
    QUOTATION: "QT/1",
    "PROFORMA INVOICE": "PF/1",
    "BILL OF SUPPLY": "BS/1",
    "CREDIT NOTE": "CN/1",
    "DELIVERY CHALLAN": "DC/1",
    "E-WAY CHALLAN": "EC/1",
    "SERVICE REPORT": "SR/1"
  };
  var DOCNAME = {
    "TAX INVOICE": "Tax invoice",
    QUOTATION: "Quotation",
    "PROFORMA INVOICE": "Proforma invoice",
    "BILL OF SUPPLY": "Bill of supply",
    "CREDIT NOTE": "Credit note"
  };
  var GSTRATES = [0, 5, 18, 40];
  var STATES = {
    1: "Jammu & Kashmir",
    2: "Himachal Pradesh",
    3: "Punjab",
    4: "Chandigarh",
    5: "Uttarakhand",
    6: "Haryana",
    7: "Delhi",
    8: "Rajasthan",
    9: "Uttar Pradesh",
    10: "Bihar",
    11: "Sikkim",
    12: "Arunachal Pradesh",
    13: "Nagaland",
    14: "Manipur",
    15: "Mizoram",
    16: "Tripura",
    17: "Meghalaya",
    18: "Assam",
    19: "West Bengal",
    20: "Jharkhand",
    21: "Odisha",
    22: "Chhattisgarh",
    23: "Madhya Pradesh",
    24: "Gujarat",
    26: "Dadra & Nagar Haveli and Daman & Diu",
    27: "Maharashtra",
    29: "Karnataka",
    30: "Goa",
    31: "Lakshadweep",
    32: "Kerala",
    33: "Tamil Nadu",
    34: "Puducherry",
    35: "Andaman & Nicobar Islands",
    36: "Telangana",
    37: "Andhra Pradesh",
    38: "Ladakh",
    97: "Other Territory"
  };
  var DEF = {
    name: "J FIRE AGENCY",
    tagline: "Fire Safety Systems | Sales | Installation | Service",
    address: "No. 124/2, Thennampalayam Road, Annur, Coimbatore - 641 653",
    phone: "82482 11734, 99651 59494",
    email: "jfireagency@gmail.com",
    web: "www.jfiresafetysystem.com",
    gstin: "33CGWPC1952K1Z4",
    /* PAN and bank details are never written here: this file can be read by everyone. They stand on the Settings page and are kept in Google Drive. */
    pan: "",
    bank: "",
    acct: "",
    ifsc: "",
    branch: "",
    place: "Coimbatore",
    declaration:
      "We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.",
    warrantyFooter:
      "Please retain this certificate along with the tax invoice. It must be produced for any warranty claim.",
    terms:
      "Coverage. This warranty covers manufacturing defects in the extinguisher body, valve, pressure gauge and hose for the warranty period shown above, counted from the date of installation.\nRemedy. After inspection by {name}, a defective unit or part will be repaired or replaced free of charge. Our liability is limited to repair or replacement of the product.\nNot covered. Misuse, physical damage, tampering, repair or refilling by anyone other than {name}, accident, fire, flood or other natural calamity, theft, and damage caused by wrong mounting or storage.\nDischarge & refilling. Refilling after use, and recharge on expiry of the service period, are chargeable.\nVoid conditions. The warranty is void if the seal or safety pin is broken (other than in use), or if the serial / batch label is removed or altered.\nCare. Keep the extinguisher at its installed location, clearly visible, accessible and protected from weather. Check that the pressure gauge is in the green zone every month.\nInspection. Annual inspection and servicing is recommended as per IS 2190 and the manufacturer's guidelines.\nClaims. To claim, contact {name} by phone or email and produce this certificate with the tax invoice. Warranty is not transferable without our written consent.\nJurisdiction. All disputes are subject to the jurisdiction of Coimbatore courts only."
  };
  var WINTRO =
    "{name} hereby warrants that the fire extinguishers listed below, supplied and installed at the above premises, are free from manufacturing defects in material and workmanship, subject to the terms and conditions stated on this certificate.";

  var MOU_FIELDS = [
    ["day", "Day (date of signing)"],
    ["month", "Month"],
    ["year", "Year"],
    ["place", "Place"],
    ["meetingDate", "Meeting held on"],
    ["p1Name", "First party name"],
    ["p1Address", "First party office"],
    ["p1Rep", "First party signatory"],
    ["p2Name", "Second party company"],
    ["p2Address", "Second party office"],
    ["p2Rep", "Second party signatory and designation"],
    ["commission", "Commission %"],
    ["commissionWords", "Commission in words"],
    ["gstBasis", "Commission on invoice value"],
    ["payDays", "Pay commission within (days)"],
    ["validMonths", "Lead valid for (months)"],
    ["confYears", "Confidentiality (years after end)"],
    ["termYears", "Term (years)"],
    ["noticeDays", "Termination notice (days)"]
  ];
  var MOU_DEFAULT = {
    day: "",
    month: "",
    year: "2026",
    place: "Coimbatore",
    meetingDate: "",
    p1Name: "J FIRE AGENCY",
    p1Address: "Thennampalayam Road, Annur, Coimbatore",
    p1Rep: "",
    p2Name: "",
    p2Address: "",
    p2Rep: "",
    commission: "10",
    commissionWords: "ten percent",
    gstBasis: "excluding",
    payDays: "",
    validMonths: "",
    confYears: "",
    termYears: "",
    noticeDays: ""
  };
  var MOU_SECTIONS = [
    [
      "",
      "This Memorandum of Understanding (\u201CMOU\u201D) is made on this {day} day of {month}, {year} at {place}, Tamil Nadu, India."
    ],
    [
      "BETWEEN",
      "{p1Name}, having its office at {p1Address}, represented by its Proprietor/Authorised Signatory {p1Rep} (hereinafter called the \u201CFirst Party\u201D, which expression shall include its successors and permitted assigns);"
    ],
    [
      "AND",
      "{p2Name}, a company engaged in the manufacturing of swimming pools for apartments and commercial spaces, having its office at {p2Address}, represented by {p2Rep} (hereinafter called the \u201CSecond Party\u201D, which expression shall include its successors and permitted assigns).\n\nThe First Party and the Second Party are together referred to as the \u201CParties\u201D and individually as a \u201CParty\u201D."
    ],
    [
      "1. Background",
      "1.1 The First Party is engaged in the supply, installation, refilling and servicing of fire safety equipment and systems.\n1.2 The Second Party manufactures swimming pools for apartments and commercial spaces and, through its business, interacts with builders, developers, apartment owners and commercial clients.\n1.3 Following a meeting held on {meetingDate}, the Second Party has offered to market the First Party\u2019s products and services and to bring orders to the First Party, in return for a commission on the resulting business. The Parties wish to record the terms of this arrangement in this MOU."
    ],
    [
      "2. Purpose",
      "The purpose of this MOU is to set out the terms under which the Second Party will promote the First Party\u2019s fire safety products and services and refer customers to it, and the commission payable by the First Party for confirmed orders."
    ],
    [
      "3. Scope of Work",
      "3.1 The Second Party shall, on a non-exclusive basis, introduce and promote the fire safety products and services of {p1Name} to its clients and contacts.\n3.2 Such products and services include fire extinguishers, refilling, fire safety installations, zebra marking boards, annual maintenance and other related items offered by the First Party from time to time.\n3.3 The Second Party shall share lead details (customer name, contact person, phone number, requirement and location) with the First Party in writing, by email or WhatsApp.\n3.4 The First Party shall independently prepare quotations, finalise prices, execute the work and raise invoices directly to the customer."
    ],
    [
      "4. Commission",
      "4.1 The First Party shall pay the Second Party a commission of {commission}% ({commissionWords}) of the overall invoice value for every order that originates from a lead referred by the Second Party and is confirmed by the customer.\n4.2 The commission shall be calculated on the invoice value {gstBasis} GST.\n4.3 Commission is payable only on orders for which the First Party has received payment from the customer. Where payment is received in instalments, commission shall be paid proportionately.\n4.4 The commission shall be paid within {payDays} days of receipt of the full/part payment from the customer, by bank transfer or cheque, along with a statement of the calculation.\n4.5 Where an invoice is cancelled, or a credit note is issued or payment is refunded, the commission on that amount shall be adjusted accordingly.\n4.6 Applicable taxes, including TDS, shall be deducted from the commission as per law, and the Second Party shall raise a proper invoice for its commission where required."
    ],
    [
      "5. Lead Registration",
      "5.1 A lead shall be treated as referred by the Second Party only if it has been shared with the First Party in writing before the First Party has independently contacted that customer.\n5.2 Customers who already deal with the First Party, or who approach the First Party directly, are not covered by this MOU.\n5.3 A referred lead shall remain eligible for commission for {validMonths} months from the date of referral."
    ],
    [
      "6. Responsibilities of the First Party",
      "- Provide quotations, supply and installation of products and services in a timely and professional manner.\n- Maintain quality standards and issue warranty certificates as applicable.\n- Raise invoices and collect payment directly from the customer.\n- Maintain accurate records of referred orders and share them on request."
    ],
    [
      "7. Responsibilities of the Second Party",
      "- Promote the First Party\u2019s services honestly and professionally.\n- Not make any commitment on price, warranty or delivery on behalf of the First Party without written approval.\n- Not collect any money from customers on behalf of the First Party unless authorised in writing.\n- Protect the reputation of the First Party."
    ],
    [
      "8. Relationship of the Parties",
      "8.1 This MOU creates a referral and marketing arrangement only. It does not create a partnership, joint venture, agency, employment or franchise.\n8.2 Neither Party has authority to bind the other in any contract with a third party."
    ],
    [
      "9. Confidentiality",
      "Both Parties shall keep confidential all business information, pricing, customer details and terms shared under this MOU, and shall not disclose them to any third party without prior written consent, during the term of this MOU and for {confYears} years after it ends."
    ],
    [
      "10. Non-Circumvention",
      "The Second Party shall not divert referred customers to a competitor of the First Party for the same requirement, and the First Party shall not avoid paying commission on a referred customer by dealing with that customer through another route."
    ],
    [
      "11. Term and Termination",
      "11.1 This MOU is effective from the date of signing and shall remain valid for {termYears} year(s), renewable by mutual written consent.\n11.2 Either Party may terminate this MOU by giving {noticeDays} days\u2019 written notice.\n11.3 Termination shall not affect commission due on orders confirmed before the date of termination."
    ],
    [
      "12. Limitation of Liability",
      "The First Party alone is responsible for the quality, installation and warranty of its products and services. The Second Party shall not be liable for any defect, delay or dispute in the supply or performance of the First Party\u2019s work."
    ],
    [
      "13. Dispute Resolution and Jurisdiction",
      "13.1 The Parties shall first try to settle any dispute amicably through discussion.\n13.2 If unresolved within 30 days, the dispute shall be referred to arbitration under the Arbitration and Conciliation Act, 1996, with a sole arbitrator appointed by mutual consent, the seat being Coimbatore.\n13.3 This MOU is governed by the laws of India, and the courts at Coimbatore, Tamil Nadu shall have exclusive jurisdiction."
    ],
    [
      "14. General",
      "14.1 This MOU is the entire understanding between the Parties on this subject and replaces all earlier discussions.\n14.2 Any change must be in writing and signed by both Parties.\n14.3 Neither Party may assign its rights or duties under this MOU without the other\u2019s written consent.\n14.4 This MOU is made in two originals, one for each Party, on stamp paper of the value required under the Tamil Nadu Stamp Act."
    ],
    ["Signatures", "IN WITNESS WHEREOF the Parties have signed this MOU on the date first written above."]
  ];

  var $ = function (s, r) {
    return (r || document).querySelector(s);
  };
  function h(tag, attrs) {
    var e = document.createElement(tag),
      val = null,
      kids = Array.prototype.slice.call(arguments, 2);
    for (var k in attrs || {}) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else if (k === "value") val = v;
      else e.setAttribute(k, v === true ? "" : v);
    }
    (function add(l) {
      l.forEach(function (c) {
        if (c == null || c === false) return;
        if (Array.isArray(c)) return add(c);
        e.append(c.nodeType ? c : document.createTextNode(String(c)));
      });
    })(kids);
    if (val != null) e.value = val;
    return e;
  }
  function now() {
    return new Date();
  }
  function dmy(s) {
    if (!s) return "";
    var p = s.split("-");
    return p[2] + "." + p[1] + "." + p[0];
  }
  function fmtDate(s) {
    if (!s) return "";
    var d = typeof s === "string" ? parse(s) : s;
    return isNaN(d)
      ? ""
      : d.getDate() +
          " " +
          MON[d.getMonth()] +
          (d.getFullYear() !== today().getFullYear() ? " " + d.getFullYear() : "");
  }
  var inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  function money(n) {
    return inr.format(Math.round(n || 0) || 0);
  }
  function trim0(n, d) {
    return String(Number(n.toFixed(d)));
  }
  function short(n) {
    var a = Math.abs(n || 0);
    return (
      "\u20B9" +
      (a < 1000
        ? String(Math.round(n || 0))
        : a < 1e5
          ? trim0(n / 1e3, 1) + "K"
          : a < 1e7
            ? trim0(n / 1e5, 2) + "L"
            : trim0(n / 1e7, 2) + "Cr")
    );
  }
  function fitMoney(n) {
    return Math.abs(n) < 1e7 ? money(n) : short(n);
  }
  function m2(n) {
    return Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function rel(d) {
    return d < 0
      ? -d + (d === -1 ? " day late" : " days late")
      : d === 0
        ? "today"
        : d === 1
          ? "tomorrow"
          : "in " + d + " days";
  }
  function biz() {
    var b = Object.assign({}, DEF, S.settings || {});
    b.terms = String(b.terms || "")
      .split("{name}")
      .join(tcase(b.name));
    return b;
  }
  /* ===== numbers, terms, signature and seal =====
     settings/docs. What stands here is used until something is saved on the Settings page. The terms are those of the printed quotations.
     {name} becomes the name of the business, {days} the days a quotation is valid, {place} the city of the courts. */
  var QTERMS = [
    "Validity : This quotation is valid for {days} days from the date of issue. Prices and specifications are subject to revision after the validity period.",
    "Prices : All prices are in Indian Rupees (Rs.). GST is charged extra as applicable and shown separately above.",
    "Payment : 100% payment against delivery / completion of work, by cheque, bank transfer or UPI in favour of {name}, unless otherwise agreed in writing.",
    "Order : Work will begin on receipt of a written order (purchase order, e-mail or WhatsApp confirmation) with the GSTIN and billing details.",
    "Delivery : New units and refilling will be completed within 3 to 5 working days of order confirmation, subject to stock and site access.",
    "Refilling : Cylinders found damaged, corroded or due for hydro / pressure testing as per standards will be informed in advance; testing or replacement is charged extra.",
    "Warranty : A warranty certificate is issued after installation. Warranty covers manufacturing defects only and does not cover misuse, physical damage, tampering or discharge of the unit.",
    "Ownership : Goods supplied remain the property of {name} until full payment is received.",
    "Taxes : Any change in GST or other government levies at the time of billing will be applicable at actuals.",
    "Jurisdiction : All disputes are subject to the jurisdiction of {place} courts only. E. & O. E."
  ];
  /* on an invoice only those that still matter after the delivery */
  var ITERMS = [2, 6, 7, 9].map(function (n) {
    return QTERMS[n];
  });
  function docSet() {
    var o = Object.assign(
      {
        lastInv: "JF/42",
        lastQuote: "184",
        ref: "JFA/{no}/{year}",
        days: 30,
        subject: "QUOTATION FOR SUPPLY OF NEW FIRE EXTINGUISHERS AND REFILLING",
        qTerms: QTERMS.join("\n"),
        iTerms: ITERMS.join("\n"),
        esign: false,
        seal: false
      },
      S.docs || {}
    );
    return o;
  }
  /* the usual terms for a kind of document, ready to print */
  function usualTerms(type, days) {
    var s = docSet(),
      b = biz();
    return String((type === "QUOTATION" ? s.qTerms : s.iTerms) || "")
      .split("{name}")
      .join(b.name)
      .split("{days}")
      .join(String(days || s.days))
      .split("{place}")
      .join(b.place || "Coimbatore");
  }
  function refFor(no, date) {
    var m = /(\d+)\s*$/.exec(String(no || ""));
    return no
      ? String(docSet().ref || "")
          .split("{no}")
          .join(m ? m[1] : no)
          .split("{year}")
          .join(String(date || iso(today())).slice(0, 4))
      : "";
  }
  function wintro() {
    return WINTRO.split("{name}").join(tcase(biz().name));
  }
  function toast(msg, err) {
    var t = $("#toast");
    t.textContent = msg;
    t.className = "toast" + (err ? " err" : "");
    t.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(
      function () {
        t.hidden = true;
      },
      Math.max(2800, msg.length * 62)
    );
  }
  async function write(fn, ok) {
    try {
      await fn();
      if (ok) toast(ok);
      return true;
    } catch (e) {
      toast(
        e && e.code === "quota_exceeded"
          ? "This device is out of storage. Free some space, then save again."
          : "Could not save. Try again.",
        true
      );
      return false;
    }
  }
  function newId(c) {
    return db.collection(c).doc().id;
  }
  function nextNo(list, key, def) {
    var best = null;
    list.forEach(function (x) {
      var m = /^(.*?)(\d+)$/.exec(x[key] || "");
      if (m) {
        var n = +m[2];
        if (!best || n > best.n) best = { p: m[1], n: n, w: m[2].length };
      }
    });
    return best ? best.p + String(best.n + 1).padStart(best.w, "0") : def;
  }
  function nextCert() {
    var mx = 0;
    S.warranties.forEach(function (w) {
      var m = /^(\d+)\//.exec(w.certNo || "");
      if (m && +m[1] > mx) mx = +m[1];
    });
    return (mx || 0) + 1 + "/" + today().getFullYear();
  }
  function addYearsMinusDay(s, y) {
    if (!s || !y) return "";
    var d = parse(s);
    d = new Date(d.getFullYear() + Math.round(y), d.getMonth(), d.getDate() - 1);
    return iso(d);
  }
  function addYear(s, y) {
    if (!s) return "";
    var d = parse(s);
    return iso(new Date(d.getFullYear() + y, d.getMonth(), d.getDate()));
  }

  /* ===== amounts in words (Indian style) ===== */
  var ONES = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen"
    ],
    TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  function w99(n) {
    return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
  }
  function rupeeWords(a) {
    var rs = Math.floor(a + 1e-9),
      ps = Math.round((a - rs) * 100);
    if (ps === 100) {
      rs++;
      ps = 0;
    }
    var p = [],
      cr = Math.floor(rs / 1e7),
      lk = Math.floor((rs % 1e7) / 1e5),
      th = Math.floor((rs % 1e5) / 1e3),
      hu = Math.floor((rs % 1e3) / 100),
      rest = rs % 100;
    if (cr) p.push((cr < 100 ? w99(cr) : String(cr)) + " Crore");
    if (lk) p.push(w99(lk) + " Lakh");
    if (th) p.push(w99(th) + " Thousand");
    if (hu) p.push(ONES[hu] + " Hundred");
    var s = rs === 0 ? "Zero" : p.join(" ");
    if (rest) s += (rs > 100 ? " and " : s ? " " : "") + w99(rest);
    return "Rupees " + s + (ps ? " and " + w99(ps) + " Paise" : "") + " only";
  }

  /* ===== state names from a GSTIN ===== */
  function stateOf(g) {
    var c = parseInt((g || "").slice(0, 2), 10);
    return STATES[c] ? STATES[c] + " (" + String(c).padStart(2, "0") + ")" : "";
  }

  /* ===== PDF toolkit ===== */
  var PW = 210,
    MX = 15.2,
    CW = 179.6,
    BOT = 283;
  function T(s) {
    return String(s == null ? "" : s)
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\u2022/g, "-")
      .replace(/\u2026/g, "...")
      .replace(/\u20B9/g, "Rs.")
      .replace(/\u00D7/g, "x")
      .replace(/[^\x00-\xFF]/g, "?");
  }
  function lh(size) {
    return size * 0.3528 * 1.28;
  }
  function fnt(d, o) {
    d.setFont("helvetica", o.bold ? (o.italic ? "bolditalic" : "bold") : o.italic ? "italic" : "normal");
    d.setFontSize(o.size || 9);
    d.setTextColor.apply(d, o.color || INK);
  }
  function txt(d, s, x, y, o) {
    o = o || {};
    fnt(d, o);
    var op = {};
    if (o.align) op.align = o.align;
    if (o.cs) op.charSpace = o.cs;
    d.text(T(s), x, y, op);
  }
  function spaced(d, s, cx, y, o) {
    fnt(d, o);
    var t = T(s),
      w = d.getTextWidth(t) + o.cs * (t.length - 1);
    d.text(t, cx - w / 2, y, { charSpace: o.cs });
  }
  function wrap(d, s, w, o) {
    fnt(d, o);
    return d.splitTextToSize(T(s) || " ", w);
  }
  function frame(d) {
    d.setDrawColor.apply(d, RED);
    d.setLineWidth(0.6);
    d.rect(5, 5, 200, 287);
  }
  function rect(d, x, y, w, hh, fill, line) {
    if (fill) {
      d.setFillColor.apply(d, fill);
    }
    if (line) {
      d.setDrawColor.apply(d, line);
      d.setLineWidth(0.2);
    }
    d.rect(x, y, w, hh, fill && line ? "FD" : fill ? "F" : "S");
  }
  function newPdf() {
    var d = new window.jspdf.jsPDF({ unit: "mm", format: "a4", compress: true });
    frame(d);
    return { d: d, y: 15 };
  }
  /* starts a new page when the rest of this one is too short. A letter brings its own head and margins: page, top, bot */
  function need(c, hh) {
    if (c.y + hh > (c.bot || BOT)) {
      c.d.addPage();
      if (c.page) c.page();
      else frame(c.d);
      c.y = c.top || 15;
      return true;
    }
    return false;
  }
  /* logo, name, address and the red line */
  function headTop(d, b) {
    /* the logo keeps its own black ground, so its gold and light letters can be read on white paper */
    var x = 71,
      room = MX + CW - x,
      fit = function (t, size, o) {
        fnt(d, Object.assign({ size: size }, o));
        return Math.min(size, (size * room) / (d.getTextWidth(T(t)) + (o && o.cs ? o.cs * String(t).length : 0) || 1));
      };
    d.addImage(LOGO, "JPEG", MX, 14, 52, 27.4, "jflogo", "FAST");
    txt(d, b.name, x, 20.6, { size: fit(b.name, 22, { bold: true, cs: 0.5 }), bold: true, color: RED, cs: 0.5 });
    txt(d, b.tagline, x, 25.7, { size: fit(b.tagline, 9.5, { bold: true }), bold: true });
    txt(d, b.address, x, 30, { size: fit(b.address, 9) });
    var l3 = "Ph: " + b.phone + "   |   Email: " + b.email;
    txt(d, l3, x, 34.2, { size: fit(l3, 9) });
    txt(d, "Web: " + b.web + "   |   ", x, 38.4, { size: 9 });
    var w = d.getTextWidth(T("Web: " + b.web + "   |   "));
    txt(d, "GSTIN: " + b.gstin, x + w, 38.4, { size: 9, bold: true });
    rect(d, MX, 43.2, CW, 0.8, RED);
  }
  /* the same, with the title of the document in a dark band */
  function letterhead(c, b, title, sub) {
    var d = c.d;
    headTop(d, b);
    rect(d, MX, 45.4, CW, 15.6, DARK);
    rect(d, MX, 45.4, CW, 0.9, RED);
    rect(d, MX, 60.3, CW, 0.9, RED);
    spaced(d, title, PW / 2, sub ? 54 : 55.7, { size: 18, bold: true, color: [255, 255, 255], cs: 1.5 });
    if (sub) spaced(d, sub, PW / 2, 58.4, { size: 8, color: PINK, cs: 0.9 });
    c.y = 67;
  }
  function secHead(c, s) {
    need(c, 12);
    txt(c.d, s, MX, c.y + 3.5, { size: 10.5, bold: true, color: RED, cs: 0.5 });
    rect(c.d, MX, c.y + 5, CW, 0.35, RED);
    c.y += 7.5;
  }
  function labelCell(d, x, y, w, hh, s, o) {
    rect(d, x, y, w, hh, GREY, LINEC);
    var ls = wrap(d, s, w - 4, { size: 8.2, bold: true, color: MUT });
    var ty = y + (hh - ls.length * lh(8.2)) / 2 + lh(8.2) * 0.78;
    ls.forEach(function (l, i) {
      txt(d, l, x + 2, ty + i * lh(8.2), { size: 8.2, bold: true, color: MUT });
    });
  }
  function valCell(d, x, y, w, hh, s, o) {
    o = o || {};
    rect(d, x, y, w, hh, null, LINEC);
    var sz = o.size || 9.5,
      ls = wrap(d, s, w - 4, { size: sz, bold: o.bold });
    var ty = y + (hh - ls.length * lh(sz)) / 2 + lh(sz) * 0.78;
    ls.forEach(function (l, i) {
      txt(d, l, x + 2, ty + i * lh(sz), { size: sz, bold: o.bold });
    });
  }
  /* generic table: cols=[{w,a:'l|c|r'}], head=[..], rows=[[..]]. An amount (r) stays on one line and gets smaller when the column is too narrow. */
  function table(c, cols, head, rows, o) {
    o = o || {};
    var d = c.d,
      size = o.size || 8.5,
      hs = o.headSize || 8,
      pad = 1.5,
      mh = o.minH || 6;
    /* o.group: [[from, to, text], ...] puts one more heading over some columns, such as Supply rate over Rate and Amount */
    function groupHead() {
      var h1 = 6,
        h2 = 6.4,
        x = MX,
        white = [255, 255, 255],
        at = cols.map(function (col) {
          x += col.w;
          return x - col.w;
        }),
        cell = function (t, cx, cy, w, hh) {
          rect(d, cx, cy, w, hh, RED, white);
          var l = wrap(d, t, w - 2, { size: hs, bold: true });
          l.forEach(function (y, k) {
            txt(d, y, cx + w / 2, cy + (hh - l.length * lh(hs)) / 2 + lh(hs) * 0.78 + k * lh(hs), {
              size: hs,
              bold: true,
              color: white,
              align: "center"
            });
          });
        };
      need(c, h1 + h2 + mh);
      cols.forEach(function (col, i) {
        var g = o.group.filter(function (y) {
          return i >= y[0] && i <= y[1];
        })[0];
        if (!g) cell(head[i], at[i], c.y, col.w, h1 + h2);
        else {
          if (g[0] === i) cell(g[2], at[i], c.y, at[g[1]] + cols[g[1]].w - at[i], h1);
          cell(head[i], at[i], c.y + h1, col.w, h2);
        }
      });
      c.y += h1 + h2;
    }
    function drawHead() {
      if (o.group) {
        groupHead();
        return;
      }
      var ls = head.map(function (t, i) {
          return wrap(d, t, cols[i].w - 2 * pad, { size: hs, bold: true });
        }),
        hh =
          Math.max.apply(
            null,
            ls.map(function (l) {
              return l.length;
            })
          ) *
            lh(hs) +
          2 * pad +
          0.6;
      need(c, hh + mh);
      var x = MX;
      cols.forEach(function (col, i) {
        rect(d, x, c.y, col.w, hh, RED, [255, 255, 255]);
        var ty = c.y + (hh - ls[i].length * lh(hs)) / 2 + lh(hs) * 0.78;
        ls[i].forEach(function (l, k) {
          var tx = x + col.w / 2;
          txt(d, l, tx, ty + k * lh(hs), { size: hs, bold: true, color: [255, 255, 255], align: "center" });
        });
        x += col.w;
      });
      c.y += hh;
    }
    drawHead();
    rows.forEach(function (r) {
      /* a heading between the lines */
      if (r.sec) {
        var sl = wrap(d, r.sec, CW - 6, { size: size + 0.5, bold: true }),
          sh = sl.length * lh(size + 0.5) + 2 * pad;
        if (c.y + sh + mh > BOT) {
          d.addPage();
          frame(d);
          c.y = 15;
          drawHead();
        }
        rect(d, MX, c.y, CW, sh, GREY, LINEC);
        sl.forEach(function (l, k) {
          txt(d, l, MX + 3, c.y + pad + lh(size + 0.5) * 0.78 + k * lh(size + 0.5), { size: size + 0.5, bold: true });
        });
        c.y += sh;
        return;
      }
      var bold = r.bold,
        cells = r.cells || r;
      var ls = cells.map(function (t, i) {
          return cols[i].a === "r" ? [T(t)] : wrap(d, t, cols[i].w - 2 * pad, { size: size, bold: bold });
        }),
        rh = Math.max(
          mh,
          Math.max.apply(
            null,
            ls.map(function (l) {
              return l.length;
            })
          ) *
            lh(size) +
            2 * pad
        );
      if (c.y + rh > BOT) {
        d.addPage();
        frame(d);
        c.y = 15;
        drawHead();
      }
      var x = MX;
      cols.forEach(function (col, i) {
        rect(d, x, c.y, col.w, rh, bold ? GREY : null, LINEC);
        var a = col.a || "l",
          mid = o.middle && a !== "l" ? Math.max(0, (rh - 2 * pad - ls[i].length * lh(size)) / 2) : 0;
        ls[i].forEach(function (l, k) {
          var ty = c.y + pad + mid + lh(size) * 0.78 + k * lh(size);
          var tx = a === "r" ? x + col.w - pad : a === "c" ? x + col.w / 2 : x + pad,
            fs = size;
          if (a === "r") {
            fnt(d, { size: size, bold: bold });
            fs = size * Math.min(1, (col.w - 2 * pad) / (d.getTextWidth(l) || 1));
          }
          txt(d, l, tx, ty, { size: fs, bold: bold, align: a === "r" ? "right" : a === "c" ? "center" : undefined });
        });
        x += col.w;
      });
      c.y += rh;
    });
  }
  function sampleMark(d) {
    d.saveGraphicsState();
    d.setGState(new d.GState({ opacity: 0.13 }));
    fnt(d, { size: 110, bold: true, color: [90, 90, 90] });
    d.text("SAMPLE", 48, 232, { angle: 52 });
    d.restoreGraphicsState();
  }
  /* the width of a word as it is printed. The library's own measure moves some letters closer together, printing does not */
  function wordW(d, t) {
    return (d.getStringUnitWidth(t, { doKerning: false }) * d.getFontSize()) / d.internal.scaleFactor;
  }
  /* paragraph with optional bold lead, returns nothing; advances c.y */
  function para(c, s, o) {
    o = o || {};
    var d = c.d,
      size = o.size || 9.3,
      x = o.x == null ? MX : o.x,
      w = o.w || CW,
      lead = o.lead || "";
    var words = [];
    if (lead)
      lead.split(/\s+/).forEach(function (t) {
        if (t) words.push({ t: t, b: true });
      });
    T(s)
      .split(/\s+/)
      .forEach(function (t) {
        if (t) words.push({ t: t, b: !!o.bold });
      });
    var lines = [],
      cur = [],
      cw = 0;
    words.forEach(function (wd) {
      fnt(d, { size: size, bold: wd.b });
      var tw = wordW(d, wd.t),
        sp = wordW(d, " ");
      if (cur.length && cw + sp + tw > w) {
        lines.push(cur);
        cur = [];
        cw = 0;
      }
      cw += (cur.length ? sp : 0) + tw;
      cur.push(wd);
    });
    if (cur.length) lines.push(cur);
    lines.forEach(function (l) {
      need(c, lh(size));
      var cx = x;
      l.forEach(function (wd) {
        txt(d, wd.t, cx, c.y + lh(size) * 0.78, { size: size, bold: wd.b, color: o.color });
        fnt(d, { size: size, bold: wd.b });
        cx += wordW(d, wd.t) + wordW(d, " ");
      });
      c.y += lh(size);
    });
  }
  function footers(c, note) {
    var d = c.d,
      n = d.getNumberOfPages(),
      guest = window.JF_SYNC.state().guest;
    if (guest) note = "Sample for checking. Not a real document.";
    for (var i = 1; i <= n; i++) {
      d.setPage(i);
      if (guest) sampleMark(d);
      d.setDrawColor.apply(d, RED);
      d.setLineWidth(0.3);
      d.line(MX, 285.2, MX + CW, 285.2);
      if (note) txt(d, note, PW / 2, 288.6, { size: 8, italic: true, color: MUT, align: "center" });
      if (n > 1) txt(d, "Page " + i + " of " + n, MX + CW, 288.6, { size: 8, color: MUT, align: "right" });
    }
  }
  function safeName(s) {
    return String(s)
      .replace(/[^A-Za-z0-9 ._-]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }
  async function savePdf(c, name, key) {
    try {
      if (key && window.JF_SYNC) window.JF_SYNC.queuePdf(key);
      await dl.save({ filename: safeName(name) + ".pdf", data: c.d.output("blob") });
      toast("PDF ready");
    } catch (e) {
      if (e && e.code === "declined") return;
      toast("Could not create the PDF. Try again.", true);
    }
  }

  /* the signature and the seal, above the line "Authorised Signatory". r: the document, right: the right end of the line, y: the line.
     They are printed only on documents where somebody ticked them. */
  function hasSign(r) {
    var g = S.sign || {};
    return !!((r.esign && g.sig) || (r.seal && g.seal));
  }
  function putSign(d, r, right, y, w) {
    var g = S.sign || {},
      add = function (pic, ratio, cx, bottom, maxW, maxH, name) {
        var ww = Math.min(maxW, maxH * ratio),
          hh = ww / ratio;
        d.addImage(pic, "PNG", cx - ww / 2, bottom - hh, ww, hh, name, "FAST");
      };
    w = w || 70;
    if (r.seal && g.seal) add(g.seal, num(g.sealR) || 1, right - (r.esign && g.sig ? 15 : w / 2), y + 1.2, 25, 25, "jfseal");
    if (r.esign && g.sig) add(g.sig, num(g.sigR) || 2.5, right - w / 2 - (r.seal && g.seal ? 6 : 0), y + 1, 44, 17, "jfsign");
  }
  /* the terms, numbered. "Payment : 100% ..." gets its first word in bold. */
  function termLines(t) {
    return String(t || "")
      .split("\n")
      .map(function (l) {
        return l.trim().replace(/^\d{1,2}[.)]\s+/, "");
      })
      .filter(Boolean);
  }
  function putTerms(c, t, title) {
    var L = termLines(t);
    if (!L.length) return;
    need(c, 20);
    secHead(c, title || "TERMS & CONDITIONS");
    L.forEach(function (l, i) {
      var m = /^([^:]{2,32}?)\s*:\s+(.*)$/.exec(l);
      need(c, 5);
      txt(c.d, i + 1 + ".", MX + 1, c.y + lh(8.4) * 0.78, { size: 8.4, bold: true });
      para(c, m ? m[2] : l, { lead: m ? m[1] + " :" : "", x: MX + 7.5, w: CW - 8, size: 8.4 });
      c.y += 0.5;
    });
    c.y += 2.5;
  }

  /* ===== PDF: invoice, quotation, bill and credit note ===== */
  function pdfInvoice(inv) {
    var b = biz(),
      k = calcInv(inv, b),
      c = newPdf(),
      d = c.d;
    letterhead(c, b, inv.docType || "TAX INVOICE", inv.docType === "QUOTATION" ? "" : inv.copy || "");
    var isQ = inv.docType === "QUOTATION",
      isC = inv.docType === "CREDIT NOTE",
      W = inv.paper || null /* a paper of one of the new tools */,
      noTax = (inv.docType === "BILL OF SUPPLY" || isC || W) && !k.tax,
      nm = W ? W.nm : isQ ? "Quotation" : isC ? "Credit Note" : inv.docType === "BILL OF SUPPLY" ? "Bill" : "Invoice",
      ag = isC ? creditBill(inv) : null;
    var lw = 100,
      rw = CW - lw,
      rows = [
        [W ? "Number" : nm + " No", inv.no],
        [W ? "Date" : nm + " Date", dmy(inv.date)]
      ];
    if (W) rows = rows.concat(W.facts);
    else if (isQ) {
      if (inv.ref && inv.ref !== inv.no) rows.push(["Ref No", inv.ref]);
      if (num(inv.ver) > 1) rows.push(["Version", String(inv.ver)]);
      if (inv.validTill) rows.push(["Valid until", dmy(inv.validTill)]);
      if (inv.po) rows.push(["Your reference", inv.po]);
      if (inv.terms) rows.push(["Payment Terms", inv.terms]);
    } else if (isC) rows.push(["Against Invoice", ag.no], ["Invoice Date", dmy(ag.date)], ["Reason", inv.reason]);
    else
      rows = rows.concat(quoteRow(inv), [
        ["Customer PO No.", inv.po],
        ["PO Date", dmy(inv.poDate)],
        ["Dispatched Through", inv.dispatched],
        ["Payment Terms", inv.terms]
      ]).filter(function (x, i) {
        return i < 2 || x[1];
      });
    rows.push(["Tax applied", noTax ? "Not applicable" : k.intra ? "CGST + SGST" : "IGST"]);
    var rh = 6.2,
      boxH = rows.length * rh;
    /* customer box: measured first, so both sides end on the same line */
    var cl = [],
      add = function (t, o) {
        wrap(d, t, lw - 4, o).forEach(function (l) {
          if (l.trim()) cl.push([l, o]);
        });
      };
    add(inv.custName || "", { size: 10, bold: true });
    add(inv.custAddress || "", { size: 8.8 });
    if (inv.custGstin) add("GSTIN : " + inv.custGstin, { size: 8.8, bold: true });
    var pos = stateOf(inv.custGstin) || stateOf(b.gstin);
    if (pos) add("Place of Supply : " + pos, { size: 8.8 });
    if (inv.custPhone) add("Phone : " + inv.custPhone, { size: 8.8 });
    var H = Math.max(
        boxH,
        cl.reduce(function (t, l) {
          return t + lh(l[1].size);
        }, 0) + 9
      ),
      yy = c.y + 7.5;
    rh = H / rows.length;
    rect(d, MX, c.y, lw, 6, GREY, LINEC);
    txt(d, W ? W.to : isQ ? "QUOTATION FOR" : isC ? "CREDIT TO (CUSTOMER)" : "BILL TO (CUSTOMER)", MX + 2, c.y + 4.2, {
      size: 8.2,
      bold: true,
      color: MUT
    });
    rect(d, MX, c.y + 6, lw, H - 6, null, LINEC);
    cl.forEach(function (l) {
      txt(d, l[0], MX + 2, yy + lh(l[1].size) * 0.78, l[1]);
      yy += lh(l[1].size);
    });
    rows.forEach(function (r, i) {
      var ry = c.y + i * rh;
      labelCell(d, MX + lw, ry, 38, rh, r[0].toUpperCase());
      valCell(d, MX + lw + 38, ry, rw - 38, rh, r[1] || "", { bold: true, size: 9 });
    });
    c.y += H + 4;
    if (inv.subject) {
      para(c, inv.subject, { lead: "Sub :", bold: true, size: 9.5 });
      c.y += 2.5;
    }
    var two = inv.layout === "supply",
      nr = 0;
    if (inv.heading) {
      need(c, 24);
      var hl = wrap(d, inv.heading, CW - 10, { size: 12.5, bold: true });
      hl.forEach(function (l) {
        txt(d, l, PW / 2, c.y + 4.5, { size: 12.5, bold: true, align: "center" });
        var hw = d.getTextWidth(T(l));
        d.setDrawColor.apply(d, INK);
        d.setLineWidth(0.3);
        d.line(PW / 2 - hw / 2, c.y + 5.6, PW / 2 + hw / 2, c.y + 5.6);
        c.y += 6.6;
      });
      c.y += 2;
    }
    var cols = two
      ? [
          { w: 10, a: "c" },
          { w: 63.6 },
          { w: 11, a: "c" },
          { w: 12, a: "c" },
          { w: 20, a: "r" },
          { w: 22, a: "r" },
          { w: 19, a: "r" },
          { w: 22, a: "r" }
        ]
      : [
          { w: 11, a: "c" },
          { w: 68 },
          { w: 19, a: "c" },
          { w: 13, a: "r" },
          { w: 13, a: "c" },
          { w: 21, a: "r" },
          { w: 13, a: "r" },
          { w: 21.6, a: "r" }
        ];
    var its = [],
      blank = function (n) {
        return num(n) ? m2(n) : "";
      };
    (inv.items || []).forEach(function (i, n) {
      if (i.sec) {
        if ((i.desc || "").trim()) its.push({ sec: i.desc.trim() });
        return;
      }
      if (!(i.desc || "").trim() && !num(i.rate) && !num(i.erate)) return;
      nr++;
      if (two) {
        its.push([
          String(nr),
          (i.desc || "") + (i.hsn ? "\nHSN / SAC : " + i.hsn : "") + (k.rates.length > 1 ? "\nGST : " + num(i.gst) + "%" : ""),
          String(num(i.qty) || ""),
          i.unit || "",
          blank(i.rate),
          blank(r2(num(i.qty) * num(i.rate))),
          blank(i.erate),
          blank(r2(num(i.qty) * num(i.erate)))
        ]);
        return;
      }
      its.push([
        String(nr),
        i.desc || "",
        i.hsn || "",
        String(num(i.qty) || ""),
        i.unit || "",
        m2(num(i.rate)),
        num(i.gst) + "%",
        m2(k.lines[n])
      ]);
    });
    table(
      c,
      cols,
      two
        ? ["S.No", "Description", "Qty", "Unit", "U. Rate (Rs.)", "Amount (Rs.)", "U. Rate (Rs.)", "Amount (Rs.)"]
        : ["S.No", "Description of Goods / Services", "HSN / SAC", "Qty", "Unit", "Rate (Rs.)", "GST %", "Amount (Rs.)"],
      its,
      two
        ? {
            minH: 8,
            middle: true,
            group: [
              [4, 5, "Supply Rate"],
              [6, 7, "Erection Rate"]
            ]
          }
        : { minH: 7 }
    );
    c.y += 3;
    need(c, 60);
    var wl = wrap(d, rupeeWords(k.grand), 96, { size: 9, bold: true }),
      ah = 7 + (wl.length + 1) * lh(9) + 3;
    var tr = [[noTax ? "TOTAL" : "TOTAL (Taxable Value)", k.taxable]];
    if (two) {
      var sp = splitSum(inv.items);
      if (sp[1]) tr.unshift(["Supply", sp[0]], ["Erection", sp[1]]);
    }
    if (noTax) {
    } else if (k.intra) {
      tr.push(["Add : CGST", k.cgst]);
      tr.push(["Add : SGST", k.sgst]);
    } else tr.push(["Add : IGST", k.igst]);
    tr.push(["Round off", k.round]);
    var th = tr.length * 6.2 + 8.5,
      top = c.y,
      bh = Math.max(ah, th);
    rect(d, MX, top, 100, 6, GREY, LINEC);
    txt(
      d,
      W ? "AMOUNT (IN WORDS)" : isQ ? "QUOTED AMOUNT (IN WORDS)" : isC ? "AMOUNT CREDITED (IN WORDS)" : "AMOUNT CHARGEABLE (IN WORDS)",
      MX + 2,
      top + 4.2,
      { size: 8.2, bold: true, color: MUT }
    );
    rect(d, MX, top + 6, 100, bh - 6, null, LINEC);
    var wy = top + 7;
    wl.forEach(function (l) {
      txt(d, l, MX + 2, wy + lh(9) * 0.78, { size: 9, bold: true });
      wy += lh(9);
    });
    txt(d, "E & O.E", MX + 98, top + bh - 2.4, { size: 9, bold: true, align: "right" });
    tr.forEach(function (r, i) {
      var ry = top + i * 6.2;
      valCell(d, MX + 100, ry, 50, 6.2, r[0], { size: 9 });
      valCell(d, MX + 150, ry, CW - 150, 6.2, m2(r[1]), { size: 9, bold: true });
      var yy2 = ry;
      d.setDrawColor.apply(d, LINEC);
    });
    var gy = top + tr.length * 6.2;
    rect(d, MX + 100, gy, CW - 100, 8.5, RED, null);
    txt(d, isC ? "TOTAL CREDIT (Rs.)" : "GRAND TOTAL (Rs.)", MX + 102, gy + 5.6, {
      size: 9.5,
      bold: true,
      color: [255, 255, 255]
    });
    txt(d, m2(k.grand), MX + CW - 2, gy + 5.6, { size: 11, bold: true, color: [255, 255, 255], align: "right" });
    c.y = top + bh + 4;
    need(c, 30);
    if (!noTax) {
      var tc = [
        { w: 42, a: "r" },
        { w: 25, a: "c" },
        { w: 36, a: "r" },
        { w: 36, a: "r" },
        { w: 40.6, a: "r" }
      ];
      var trs = k.rates.map(function (r) {
        return [m2(r.taxable), r.rate + "%", m2(r.cgst), m2(r.sgst), m2(r.igst)];
      });
      trs.push({ bold: true, cells: [m2(k.taxable), "Total", m2(k.cgst), m2(k.sgst), m2(k.igst)] });
      table(c, tc, ["Taxable Value", "GST Rate", "CGST (Rs.)", "SGST (Rs.)", "IGST (Rs.)"], trs, {
        size: 8.5,
        minH: 6
      });
      c.y += 2;
      para(c, (isC ? "Tax credited" : "Tax Amount") + " (in words) : (" + rupeeWords(k.tax) + ")", {
        size: 8.8,
        bold: true
      });
      c.y += 3;
    }
    if (inv.notes) {
      need(c, 18);
      secHead(c, isQ ? "TERMS AND NOTES" : "NOTES");
      String(inv.notes)
        .split("\n")
        .forEach(function (l) {
          if (l.trim()) para(c, l.trim(), { size: 9 });
          else c.y += 1.5;
        });
      c.y += 3;
    }
    putTerms(c, inv.tc);
    var own = W && W.noBank /* a paper for a supplier: our bank account and declaration have no place on it */,
      dt = wrap(
        d,
        own
          ? inv.docType === "DEBIT NOTE"
            ? "Please send us your credit note for this amount, with our number " + (inv.no || "") + " on it."
            : "Please write our number " + (inv.no || "") + " on your bill and on the delivery paper. Send the goods and the bill to: " + b.name + ", " + b.address
          : W
            ? String(b.declaration || "").replace(/\binvoice\b/gi, W.nm.toLowerCase())
            : declare(inv.docType, b),
        own ? CW - 4 : 88,
        { size: 8.5 }
      ),
      dh = Math.max(26, dt.length * lh(8.5) + 4);
    need(c, dh + 6 + 28);
    var top2 = c.y,
      bl = isC
        ? creditSum(inv).map(function (x) {
            return [x[0], m2(x[1])];
          })
        : [
            ["Bank Name", b.bank],
            ["A/C No.", b.acct],
            ["IFSC Code", b.ifsc],
            ["Branch", b.branch]
          ];
    if (own) {
      dh = dt.length * lh(8.5) + 4;
      bl = [];
    }
    rect(d, MX, top2, own ? CW : 92, 6, GREY, LINEC);
    txt(d, own ? "PLEASE NOTE" : "DECLARATION", MX + 2, top2 + 4.2, { size: 8.2, bold: true, color: MUT });
    rect(d, MX, top2 + 6, own ? CW : 92, dh, null, LINEC);
    var dy = top2 + 7;
    dt.forEach(function (l) {
      txt(d, l, MX + 2, dy + lh(8.5) * 0.78, { size: 8.5 });
      dy += lh(8.5);
    });
    if (!own) rect(d, MX + 92, top2, CW - 92, 6, GREY, LINEC);
    if (!own)
      txt(d, isC ? "INVOICE " + (ag.no || "") + " (Rs.)" : "COMPANY'S BANK DETAILS", MX + 94, top2 + 4.2, {
      size: 8.2,
      bold: true,
      color: MUT
    });
    var bw = isC ? 42 : 28;
    bl.forEach(function (r, i) {
      var ry = top2 + 6 + (i * dh) / 4;
      labelCell(d, MX + 92, ry, bw, dh / 4, r[0].toUpperCase());
      valCell(d, MX + 92 + bw, ry, CW - 92 - bw, dh / 4, r[1], { bold: true, size: 9 });
    });
    c.y = top2 + dh + 10;
    var sy = hasSign(inv) ? 27 : 17;
    need(c, sy + 11);
    txt(d, (own ? "Supplier" : "Customer") + "'s seal & signature", MX + 2, c.y + sy + 5, { size: 9, bold: true });
    d.setDrawColor(0, 0, 0);
    d.setLineWidth(0.3);
    d.line(MX, c.y + sy, MX + 70, c.y + sy);
    txt(d, "For " + b.name, MX + CW - 2, c.y + 4, { size: 9.5, bold: true, align: "right" });
    putSign(d, inv, MX + CW, c.y + sy);
    d.line(MX + CW - 70, c.y + sy, MX + CW, c.y + sy);
    txt(d, "Authorised Signatory", MX + CW - 2, c.y + sy + 5, { size: 9, bold: true, align: "right" });
    footers(c, "This is a computer generated " + String(inv.docType || "document").toLowerCase() + ".");
    return c;
  }

  /* what supply and erection come to, each by itself */
  function splitSum(items) {
    var a = 0,
      b = 0;
    (items || []).forEach(function (i) {
      if (i.sec) return;
      a = r2(a + r2(num(i.qty) * num(i.rate)));
      b = r2(b + r2(num(i.qty) * num(i.erate)));
    });
    return [a, b];
  }
  /* the lines for papers that know only one price: headings are left out, supply and erection become one price */
  function flatLines(items) {
    return (items || [])
      .filter(function (i) {
        return !i.sec;
      })
      .map(function (i) {
        if (!num(i.erate)) return i;
        var x = Object.assign({}, i, { rate: r2(num(i.rate) + num(i.erate)) });
        delete x.erate;
        return x;
      });
  }
  /* the declaration speaks of an invoice. On other papers that word is changed. */
  function declare(type, b) {
    var w = { QUOTATION: "quotation", "BILL OF SUPPLY": "bill", "CREDIT NOTE": "credit note" }[type];
    return w ? String(b.declaration || "").replace(/\binvoice\b/gi, w) : b.declaration;
  }
  /* the four lines at the bottom of a credit note: what the invoice was and what it is now */
  function creditSum(c) {
    var a = creditBill(c),
      full = a.i ? grandOf(a.i) : 0,
      mine = calcInv(c, biz()).grand,
      before = a.i
        ? creditsOf(a.i.id)
            .filter(function (x) {
              return (
                x.id !== c.id && (x.date || "") + "|" + (x.created || "") < (c.date || "") + "|" + (c.created || "")
              );
            })
            .reduce(function (s, x) {
              return r2(s + grandOf(x));
            }, 0)
        : 0;
    return [
      ["Invoice amount", full],
      ["Earlier credit", before],
      ["This credit", mine],
      ["Invoice now", r2(full - before - mine)]
    ];
  }

  /* ===== PDF: warranty certificate ===== */
  function pdfWarranty(w) {
    var b = biz(),
      c = newPdf(),
      d = c.d;
    letterhead(c, b, "WARRANTY CERTIFICATE", w.title || "FIRE EXTINGUISHER SUPPLY & INSTALLATION");
    var cw = [26, 34.2, 26.2, 33.5, 28.3, 31.4],
      vals = [
        ["CERTIFICATE NO.", w.certNo],
        ["DATE OF ISSUE", dmy(w.issueDate)],
        ["INVOICE NO.", w.invoiceNo]
      ],
      x = MX;
    vals.forEach(function (v, i) {
      labelCell(d, x, c.y, cw[i * 2], 8.8, v[0]);
      valCell(d, x + cw[i * 2], c.y, cw[i * 2 + 1], 8.8, v[1] || "", { bold: true, size: 10.5 });
      x += cw[i * 2] + cw[i * 2 + 1];
    });
    c.y += 8.8 + 3.5;
    secHead(c, "THIS IS TO CERTIFY THAT");
    [
      ["CUSTOMER NAME", w.custName],
      ["ADDRESS", w.custAddress],
      ["SITE OF INSTALLATION", w.site],
      ["CONTACT PERSON / PHONE", w.contact]
    ].forEach(function (r) {
      var ls = wrap(d, r[1] || "", CW - 44.6, { size: 9.5, bold: true }),
        hh = Math.max(6.8, ls.length * lh(9.5) + 2.4);
      labelCell(d, MX, c.y, 40.6, hh, r[0]);
      valCell(d, MX + 40.6, c.y, CW - 40.6, hh, r[1] || "", { bold: true, size: 9.5 });
      c.y += hh;
    });
    c.y += 2.5;
    para(c, w.intro || wintro(), { size: 9.4 });
    c.y += 2.5;
    var cols = [
        { w: 11, a: "c" },
        { w: 42, a: "l" },
        { w: 11, a: "c" },
        { w: 34, a: "c" },
        { w: 21, a: "c" },
        { w: 37.6, a: "c" },
        { w: 23, a: "c" }
      ],
      rows = (w.items || [])
        .filter(function (i) {
          return (i.desc || "").trim();
        })
        .map(function (i, n) {
          return [
            String(n + 1),
            i.desc,
            (i.qty || "") + (i.unit ? " " + i.unit : ""),
            i.serial || "",
            i.years ? i.years + (num(i.years) === 1 ? " Year" : " Years") : "",
            (dmy(i.from) || "") + (i.to ? "\nto\n" + dmy(i.to) : ""),
            i.remarks || ""
          ];
        });
    table(
      c,
      cols,
      ["S.NO", "PRODUCT DESCRIPTION", "QTY", "SERIAL / BATCH NO.", "WARRANTY", "WARRANTY VALID FROM - TO", "REMARKS"],
      rows,
      { size: 8.8, minH: 12 }
    );
    c.y += 4;
    need(c, 16);
    var tw = [59.8, 59.8, 60],
      tv = [
        ["DATE OF INSTALLATION", dmy(w.installDate)],
        ["NEXT INSPECTION DUE", dmy(w.nextInspection)],
        ["SERVICE / WARRANTY HELPLINE", w.helpline || b.phone]
      ];
    x = MX;
    tv.forEach(function (v, i) {
      rect(d, x, c.y, tw[i], 12.5, GREY, LINEC);
      txt(d, v[0], x + 2, c.y + 4.6, { size: 8.2, bold: true, color: MUT });
      txt(d, v[1] || "", x + 2, c.y + 9.8, { size: 10.2, bold: true });
      x += tw[i];
    });
    c.y += 15.5;
    secHead(c, "TERMS & CONDITIONS");
    String(b.terms || "")
      .split("\n")
      .filter(function (l) {
        return l.trim();
      })
      .forEach(function (l, i) {
        var m = /^(.*?\.)\s(.*)$/.exec(l.trim()),
          lead = m ? m[1] : "",
          rest = m ? m[2] : l;
        need(c, 9);
        var y0 = c.y;
        txt(d, String(i + 1) + ".", MX + 1, y0 + lh(8.6) * 0.78, { size: 8.6, bold: true });
        para(c, rest, { lead: lead, x: MX + 8.5, w: CW - 9, size: 8.6 });
        c.y += 0.6;
      });
    c.y += 4;
    need(c, hasSign(w) ? 35 : 32);
    if (hasSign(w)) c.y += 3;
    var s = c.y;
    putSign(d, w, MX + CW - 2, s + 25, 60);
    txt(d, "Received in good condition", MX + 10, s + 5, { size: 9.3, bold: true });
    txt(d, "Place :  " + (w.place || b.place), PW / 2 - 8, s + 11, { size: 9.5, bold: true });
    txt(d, "Date  :  " + dmy(w.issueDate), PW / 2 - 8, s + 17, { size: 9.5, bold: true });
    d.setDrawColor(0, 0, 0);
    d.setLineWidth(0.3);
    d.line(MX + 2, s + 25, MX + 60, s + 25);
    d.line(MX + CW - 62, s + 25, MX + CW - 2, s + 25);
    txt(d, "Customer Signature & Seal", MX + 10, s + 30, { size: 9.3, bold: true });
    txt(d, "For " + b.name, MX + CW - 58, s + (hasSign(w) ? -3 : 5), { size: 9.3, bold: true });
    txt(d, "Authorised Signatory", MX + CW - 58, s + 30, { size: 9.3, bold: true });
    footers(c, b.warrantyFooter);
    return c;
  }

  /* ===== PDF: MOU ===== */
  function mouFill(t, f) {
    return String(t || "").replace(/\{(\w+)\}/g, function (_, k) {
      var v = (f && f[k] != null ? String(f[k]) : "").trim();
      return v || "__________";
    });
  }
  function pdfMou(m) {
    var b = biz(),
      c = newPdf(),
      d = c.d,
      f = m.fields || {};
    letterhead(c, b, "MEMORANDUM OF UNDERSTANDING", (m.subtitle || "").toUpperCase());
    (m.sections || []).forEach(function (s, idx) {
      var body = mouFill(s.t, f),
        head = (s.h || "").trim();
      if (head) {
        need(c, 14);
        c.y += 1.5;
        txt(d, mouFill(head, f), MX, c.y + lh(10.5) * 0.78, { size: 10.5, bold: true, color: RED });
        c.y += lh(10.5) + 1;
      }
      body.split("\n").forEach(function (l) {
        if (!l.trim()) {
          c.y += 1.6;
          return;
        }
        var bl = /^\s*[-\u2022]\s+/.test(l);
        if (bl) {
          need(c, lh(9.5));
          d.setFillColor.apply(d, INK);
          d.circle(MX + 3, c.y + lh(9.5) * 0.5, 0.45, "F");
          para(c, l.replace(/^\s*[-\u2022]\s+/, ""), { x: MX + 6, w: CW - 6, size: 9.5 });
        } else para(c, l, { size: 9.5 });
        c.y += 0.7;
      });
      c.y += 1.2;
    });
    need(c, 60);
    c.y += 3;
    var cw = CW / 2,
      y0 = c.y;
    [
      ["For " + (f.p1Name || "First Party") + " (First Party)", f.p1Rep],
      ["For " + (f.p2Name || "Second Party") + " (Second Party)", f.p2Rep]
    ].forEach(function (p, i) {
      var x = MX + i * cw;
      rect(d, x, y0, cw, 8, GREY, LINEC);
      txt(d, wrap(d, p[0], cw - 4, { size: 8.8, bold: true })[0], x + 2, y0 + 5.2, { size: 8.8, bold: true });
      rect(d, x, y0 + 8, cw, 40, null, LINEC);
      ["Signature:", "Name:", "Designation:", "Date:"].forEach(function (l, k) {
        var ly = y0 + 8 + k * 10 + 8;
        txt(d, l, x + 2, ly, { size: 8.8, bold: true, color: MUT });
        d.setDrawColor.apply(d, LINEC);
        d.setLineWidth(0.2);
        d.line(x + 26, ly + 0.6, x + cw - 3, ly + 0.6);
      });
      if (p[1]) txt(d, p[1], x + 27, y0 + 8 + 10 + 7.4, { size: 8.8 });
    });
    c.y = y0 + 52;
    need(c, 34);
    secHead(c, "WITNESSES");
    for (var i = 1; i <= 2; i++) {
      var ry = c.y;
      rect(d, MX, ry, CW, 9, null, LINEC);
      txt(d, i + ".  Name:", MX + 2, ry + 5.8, { size: 8.8, bold: true, color: MUT });
      txt(d, "Signature:", MX + 62, ry + 5.8, { size: 8.8, bold: true, color: MUT });
      txt(d, "Address:", MX + 112, ry + 5.8, { size: 8.8, bold: true, color: MUT });
      c.y += 9;
    }
    footers(c, "MOU - " + (f.p2Name || "Second Party") + " - " + (f.p1Name || ""));
    return c;
  }

  /* ===== PDF: GST summary + register ===== */
  function gstData(month) {
    var b = biz(),
      inv = S.invoices
        .filter(function (i) {
          return i.docType === "TAX INVOICE" && (i.date || "").slice(0, 7) === month;
        })
        .sort(function (a, c) {
          return (a.date || "").localeCompare(c.date || "");
        }),
      reg = [],
      B2B = { n: 0, t: 0, c: 0, s: 0, i: 0, v: 0 },
      B2C = { n: 0, t: 0, c: 0, s: 0, i: 0, v: 0 },
      byRate = {};
    inv.forEach(function (i) {
      var k = calcInv(i, b),
        bucket = (i.custGstin || "").trim() ? B2B : B2C;
      bucket.n++;
      k.rates.forEach(function (r) {
        var v = r2(r.taxable + r.cgst + r.sgst + r.igst);
        reg.push({
          date: i.date,
          no: i.no,
          cust: i.custName,
          g: (i.custGstin || "").trim(),
          rate: r.rate,
          t: r.taxable,
          c: r.cgst,
          s: r.sgst,
          i: r.igst,
          v: v
        });
        bucket.t = r2(bucket.t + r.taxable);
        bucket.c = r2(bucket.c + r.cgst);
        bucket.s = r2(bucket.s + r.sgst);
        bucket.i = r2(bucket.i + r.igst);
        bucket.v = r2(bucket.v + v);
        var x = byRate[r.rate] || (byRate[r.rate] = { rate: r.rate, t: 0, c: 0, s: 0, i: 0, v: 0 });
        x.t = r2(x.t + r.taxable);
        x.c = r2(x.c + r.cgst);
        x.s = r2(x.s + r.sgst);
        x.i = r2(x.i + r.igst);
        x.v = r2(x.v + v);
      });
    });
    /* credit notes of the month are taken off. The ones for a bill of supply carry no GST. */
    var CN = { n: 0, t: 0, c: 0, s: 0, i: 0, v: 0 },
      cn = [];
    S.creditnotes
      .filter(function (x) {
        return (x.date || "").slice(0, 7) === month && x.invoiceType !== "BILL OF SUPPLY";
      })
      .sort(function (a, c) {
        return (a.date || "").localeCompare(c.date || "");
      })
      .forEach(function (x) {
        var k = calcInv(x, b);
        CN.n++;
        k.rates.forEach(function (r) {
          var v = r2(r.taxable + r.cgst + r.sgst + r.igst);
          cn.push({
            date: x.date,
            no: x.no,
            inv: creditBill(x).no,
            cust: x.custName,
            g: (x.custGstin || "").trim(),
            rate: r.rate,
            t: r.taxable,
            c: r.cgst,
            s: r.sgst,
            i: r.igst,
            v: v
          });
          CN.t = r2(CN.t + r.taxable);
          CN.c = r2(CN.c + r.cgst);
          CN.s = r2(CN.s + r.sgst);
          CN.i = r2(CN.i + r.igst);
          CN.v = r2(CN.v + v);
          var y = byRate[r.rate] || (byRate[r.rate] = { rate: r.rate, t: 0, c: 0, s: 0, i: 0, v: 0 });
          y.t = r2(y.t - r.taxable);
          y.c = r2(y.c - r.cgst);
          y.s = r2(y.s - r.sgst);
          y.i = r2(y.i - r.igst);
          y.v = r2(y.v - v);
        });
      });
    var tot = {
      n: B2B.n + B2C.n,
      t: r2(B2B.t + B2C.t - CN.t),
      c: r2(B2B.c + B2C.c - CN.c),
      s: r2(B2B.s + B2C.s - CN.s),
      i: r2(B2B.i + B2C.i - CN.i),
      v: r2(B2B.v + B2C.v - CN.v)
    };
    return {
      reg: reg,
      cn: cn,
      CN: CN,
      less: CN.n ? [{ n: "", t: -CN.t, c: -CN.c, s: -CN.s, i: -CN.i }] : [],
      B2B: B2B,
      B2C: B2C,
      tot: tot,
      rates: Object.keys(byRate)
        .map(Number)
        .sort(function (a, c) {
          return a - c;
        })
        .map(function (r) {
          return byRate[r];
        })
    };
  }
  function pdfGst(month, itc) {
    var b = biz(),
      g = gstData(month),
      c = newPdf(),
      y = +month.slice(0, 4),
      mo = +month.slice(5, 7),
      last = new Date(y, mo, 0).getDate();
    letterhead(
      c,
      b,
      "GST SUMMARY",
      "PERIOD 01." + month.slice(5, 7) + "." + y + " TO " + last + "." + month.slice(5, 7) + "." + y
    );
    secHead(c, "OUTWARD SUPPLIES");
    var cols = [
      { w: 54 },
      { w: 18, a: "r" },
      { w: 29, a: "r" },
      { w: 26, a: "r" },
      { w: 26, a: "r" },
      { w: 26.6, a: "r" }
    ];
    function rw(n, o) {
      return [n, String(o.n), m2(o.t), m2(o.c), m2(o.s), m2(o.i)];
    }
    table(
      c,
      cols,
      ["Section", "Invoices", "Taxable value", "CGST", "SGST", "IGST"],
      [rw("B2B (registered customers)", g.B2B), rw("B2C (unregistered customers)", g.B2C)].concat(
        g.less.map(function (o) {
          return rw("Less: credit notes (" + g.CN.n + ")", o);
        }),
        [{ bold: true, cells: rw("TOTAL OUTWARD SUPPLIES", g.tot) }]
      ),
      { minH: 6.5 }
    );
    c.y += 4;
    secHead(c, "RATE-WISE");
    table(
      c,
      [{ w: 30 }, { w: 42, a: "r" }, { w: 35, a: "r" }, { w: 35, a: "r" }, { w: 37.6, a: "r" }],
      ["GST rate", "Taxable value", "CGST", "SGST", "IGST"],
      g.rates.map(function (r) {
        return [r.rate + "%", m2(r.t), m2(r.c), m2(r.s), m2(r.i)];
      }),
      { minH: 6.5 }
    );
    c.y += 4;
    secHead(c, "TAX PAYABLE");
    itc = itc || {};
    var rows = [
        ["Output tax (from sales)", g.tot.c, g.tot.s, g.tot.i],
        ["Less: Input tax credit (GSTR-2B)", num(itc.cgst), num(itc.sgst), num(itc.igst)]
      ],
      net = [r2(g.tot.c - num(itc.cgst)), r2(g.tot.s - num(itc.sgst)), r2(g.tot.i - num(itc.igst))];
    table(
      c,
      [{ w: 80 }, { w: 33, a: "r" }, { w: 33, a: "r" }, { w: 33.6, a: "r" }],
      ["", "CGST", "SGST", "IGST"],
      rows
        .map(function (r) {
          return [r[0], m2(r[1]), m2(r[2]), m2(r[3])];
        })
        .concat([{ bold: true, cells: ["Net tax to pay (simple difference)", m2(net[0]), m2(net[1]), m2(net[2])] }]),
      { minH: 6.5 }
    );
    c.y += 2;
    para(
      c,
      "Net figures are a simple difference. IGST credit can be set off against CGST and SGST in a fixed order. Confirm with your CA before paying.",
      { size: 8.3, color: MUT }
    );
    c.d.addPage();
    frame(c.d);
    c.y = 15;
    secHead(c, "SALES REGISTER - " + month.slice(5, 7) + "." + y);
    table(
      c,
      [
        { w: 19 },
        { w: 20 },
        { w: 42 },
        { w: 12, a: "r" },
        { w: 23, a: "r" },
        { w: 19, a: "r" },
        { w: 19, a: "r" },
        { w: 19, a: "r" },
        { w: 6.6 }
      ]
        .slice(0, 8)
        .map(function (x, i) {
          return x;
        }),
      ["Date", "Invoice", "Customer", "GST", "Taxable", "CGST", "SGST", "IGST"],
      g.reg.map(function (r) {
        return [dmy(r.date), r.no || "", r.cust || "", r.rate + "%", m2(r.t), m2(r.c), m2(r.s), m2(r.i)];
      }),
      { size: 7.8, minH: 5.5 }
    );
    if (g.cn.length) {
      c.y += 6;
      need(c, 30);
      secHead(c, "CREDIT NOTES - " + month.slice(5, 7) + "." + y);
      table(
        c,
        [
          { w: 19 },
          { w: 20 },
          { w: 20 },
          { w: 39.6 },
          { w: 12, a: "r" },
          { w: 21, a: "r" },
          { w: 16, a: "r" },
          { w: 16, a: "r" },
          { w: 16, a: "r" }
        ],
        ["Date", "Credit note", "Invoice", "Customer", "GST", "Taxable", "CGST", "SGST", "IGST"],
        g.cn.map(function (r) {
          return [dmy(r.date), r.no || "", r.inv || "", r.cust || "", r.rate + "%", m2(r.t), m2(r.c), m2(r.s), m2(r.i)];
        }),
        { size: 7.8, minH: 5.5 }
      );
    }
    footers(c, "Calculation aid, not tax advice. Check returns with your CA.");
    return c;
  }
  /* GST paid on the purchases of a month, as entered in the app */
  function buyTax(month) {
    return S.purchases
      .filter(function (p) {
        return (p.date || "").slice(0, 7) === month;
      })
      .reduce(
        function (t, p) {
          var k = sums(p);
          return { n: t.n + 1, cgst: r2(t.cgst + k.cgst), sgst: r2(t.sgst + k.sgst), igst: r2(t.igst + k.igst) };
        },
        { n: 0, cgst: 0, sgst: 0, igst: 0 }
      );
  }

  /* ==========================================================
   PART 6. EXCEL FILES
   Makes the Excel files, and the Excel version of a quotation or invoice
   ========================================================== */
  /* ===== Excel files: a real .xlsx, made on this device without any other program =====
   A sheet: {name, cols:[widths], rows:[[cell, ...]], merge:["A1:C1"], high:{row:height}, freeze:rows that stay on top, filter:"A4:H20", wide:true for landscape, logo:true}
   A cell: text, a number, or {v:value, f:formula, s:look}. The looks are the names in XLOOK. */
  var XTYPE = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  var XFONT = [
    '<sz val="10"/><color rgb="FF141414"/>',
    '<b/><sz val="10"/><color rgb="FF141414"/>',
    '<b/><sz val="10"/><color rgb="FFFFFFFF"/>',
    '<b/><sz val="20"/><color rgb="FFC8102E"/>',
    '<b/><sz val="14"/><color rgb="FF141414"/>',
    '<sz val="9"/><color rgb="FF666666"/>',
    '<b/><sz val="15"/><color rgb="FFFFFFFF"/>',
    '<b/><sz val="12"/><color rgb="FFFFFFFF"/>',
    '<b/><sz val="10"/><color rgb="FFC8102E"/>',
    '<b/><sz val="9"/><color rgb="FF666666"/>',
    '<b/><u/><sz val="13"/><color rgb="FF141414"/>'
  ];
  var XFILL = ["", "", "FFF2F2F2", "FF222222", "FFC8102E"];
  /* amounts are written the Indian way: 12,34,567.00 */
  var XNF = {
    n: "[>=10000000]##\\,##\\,##\\,##0.00;[>=100000]##\\,##\\,##0.00;##,##0.00",
    d: "dd\\.mm\\.yyyy",
    p: 'General"%"'
  };
  /* look: [font, fill, border, number format, across, up and down, wrap, indent] */
  var XLOOK = {
    "": [0, 0, 0, "", "", "", 0],
    b: [1, 0, 0, "", "", "", 0],
    right: [1, 0, 0, "", "right", "", 0],
    small: [5, 0, 0, "", "", "", 0],
    smallc: [5, 0, 0, "", "center", "", 0],
    wrap: [0, 0, 0, "", "", "top", 1],
    title: [4, 0, 0, "", "", "center", 0],
    co: [3, 0, 0, "", "", "center", 0, 5],
    cob: [1, 0, 0, "", "", "center", 0, 5],
    cot: [0, 0, 0, "", "", "center", 0, 5],
    band: [6, 3, 0, "", "center", "center", 0],
    sec: [8, 0, 0, "", "", "", 0],
    heading: [10, 0, 0, "", "center", "center", 1],
    head: [2, 3, 1, "", "center", "center", 1],
    red: [2, 4, 1, "", "center", "center", 1],
    lab: [9, 2, 1, "", "", "center", 1],
    t: [0, 0, 1, "", "", "top", 1],
    tb: [1, 0, 1, "", "", "center", 1],
    c: [0, 0, 1, "", "center", "top", 1],
    vb: [1, 0, 1, "", "", "center", 1],
    db: [1, 0, 1, "d", "left", "center", 0],
    words: [1, 0, 1, "", "", "center", 1],
    n: [0, 0, 1, "n", "right", "top", 0],
    nb: [1, 0, 1, "n", "right", "center", 0],
    q: [0, 0, 1, "", "right", "top", 0],
    d: [0, 0, 1, "d", "center", "top", 0],
    p: [0, 0, 1, "p", "center", "top", 0],
    tot: [1, 2, 1, "", "", "center", 0],
    totn: [1, 2, 1, "n", "right", "center", 0],
    totq: [1, 2, 1, "", "right", "center", 0],
    grand: [7, 4, 1, "", "", "center", 0],
    grandn: [7, 4, 1, "n", "right", "center", 0]
  };
  var XIX = {};
  Object.keys(XLOOK).forEach(function (k, i) {
    XIX[k] = i;
  });
  function xesc(s) {
    return String(s)
      .slice(0, 32000)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function xcol(n) {
    var s = "";
    n++;
    while (n) {
      n--;
      s = String.fromCharCode(65 + (n % 26)) + s;
      n = Math.floor(n / 26);
    }
    return s;
  }
  /* a date as Excel counts it: days since 30 December 1899 */
  function xdate(s) {
    var p = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || "");
    return p ? Math.round((Date.UTC(+p[1], +p[2] - 1, +p[3]) - Date.UTC(1899, 11, 30)) / 864e5) : "";
  }
  /* how high a merged box must be for its text: Excel does not work that out by itself */
  function xhigh(s, chars) {
    return (
      String(s || "")
        .split("\n")
        .reduce(function (a, l) {
          return a + Math.max(1, Math.ceil(l.length / chars));
        }, 0) *
        13.5 +
      4
    );
  }
  /* fills a sheet box by box: row, first column, text, look, last column, last row */
  function xgrid(name, cols) {
    var g = { name: name, cols: cols, rows: [], merge: [], high: {} };
    g.put = function (r, c, v, s, c2, r2) {
      c2 = c2 == null ? c : c2;
      r2 = r2 || r;
      for (var y = r; y <= r2; y++) {
        var row = g.rows[y - 1] || (g.rows[y - 1] = []);
        for (var x = c; x <= c2; x++) row[x] = { v: "", s: s };
      }
      g.rows[r - 1][c] = v && typeof v === "object" ? { v: v.v, f: v.f, s: s } : { v: v, s: s };
      if (c2 > c || r2 > r) g.merge.push(xcol(c) + r + ":" + xcol(c2) + r2);
      return xcol(c) + r;
    };
    return g;
  }
  function xsheetXml(sh, strings, last) {
    var W =
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>',
      out = [];
    for (var r = 0; r < sh.rows.length; r++) {
      var row = sh.rows[r];
      if (!row) continue;
      var c = "",
        ht = sh.high && sh.high[r + 1];
      for (var i = 0; i < row.length; i++) {
        var x = row[i];
        if (x == null) continue;
        var o = typeof x === "object" ? x : { v: x },
          v = o.v,
          a = '<c r="' + xcol(i) + (r + 1) + '" s="' + XIX[o.s || ""] + '"';
        if (o.f)
          c +=
            a +
            (typeof v === "string" ? ' t="str"' : "") +
            "><f>" +
            xesc(o.f) +
            "</f><v>" +
            xesc(v == null ? "" : v) +
            "</v></c>";
        else if (typeof v === "number" && isFinite(v)) c += a + "><v>" + v + "</v></c>";
        else if (v == null || v === "") c += a + "/>";
        else c += a + ' t="s"><v>' + strings(String(v)) + "</v></c>";
      }
      out.push('<row r="' + (r + 1) + '"' + (ht ? ' ht="' + ht + '" customHeight="1"' : "") + ">" + c + "</row>");
    }
    return (
      W +
      '<sheetViews><sheetView showGridLines="' +
      (sh.freeze ? 1 : 0) +
      '" workbookViewId="0"' +
      (last ? ' tabSelected="1"' : "") +
      ">" +
      (sh.freeze
        ? '<pane ySplit="' +
          sh.freeze +
          '" topLeftCell="A' +
          (sh.freeze + 1) +
          '" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft"/>'
        : "") +
      '</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>' +
      sh.cols
        .map(function (w, i) {
          return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>';
        })
        .join("") +
      "</cols><sheetData>" +
      out.join("") +
      "</sheetData>" +
      (sh.filter ? '<autoFilter ref="' + sh.filter + '"/>' : "") +
      (sh.merge && sh.merge.length
        ? '<mergeCells count="' +
          sh.merge.length +
          '">' +
          sh.merge
            .map(function (m) {
              return '<mergeCell ref="' + m + '"/>';
            })
            .join("") +
          "</mergeCells>"
        : "") +
      '<printOptions horizontalCentered="1"/><pageMargins left="0.4" right="0.4" top="0.45" bottom="0.55" header="0.2" footer="0.25"/><pageSetup paperSize="9" orientation="' +
      (sh.wide ? "landscape" : "portrait") +
      '" fitToWidth="1" fitToHeight="0"/><headerFooter><oddFooter>&amp;C&amp;8Page &amp;P of &amp;N</oddFooter></headerFooter>' +
      (sh.logo ? '<drawing r:id="rId1"/>' : "") +
      "</worksheet>"
    );
  }
  function xstyles() {
    var keys = Object.keys(XLOOK),
      nf = Object.keys(XNF),
      side = function (n) {
        return "<" + n + ' style="thin"><color rgb="FFBFBFBF"/></' + n + ">";
      };
    return (
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="' +
      nf.length +
      '">' +
      nf
        .map(function (k, i) {
          return '<numFmt numFmtId="' + (164 + i) + '" formatCode="' + xesc(XNF[k]) + '"/>';
        })
        .join("") +
      '</numFmts><fonts count="' +
      XFONT.length +
      '">' +
      XFONT.map(function (f) {
        return "<font>" + f + '<name val="Arial"/><family val="2"/></font>';
      }).join("") +
      '</fonts><fills count="' +
      XFILL.length +
      '"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
      XFILL.slice(2)
        .map(function (c) {
          return (
            '<fill><patternFill patternType="solid"><fgColor rgb="' +
            c +
            '"/><bgColor indexed="64"/></patternFill></fill>'
          );
        })
        .join("") +
      '</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border>' +
      ["left", "right", "top", "bottom"].map(side).join("") +
      '<diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="' +
      keys.length +
      '">' +
      keys
        .map(function (k) {
          var l = XLOOK[k],
            al =
              (l[4] ? ' horizontal="' + l[4] + '"' : l[7] ? ' horizontal="left"' : "") +
              (l[5] ? ' vertical="' + l[5] + '"' : "") +
              (l[6] ? ' wrapText="1"' : "") +
              (l[3] === "n" ? ' shrinkToFit="1"' : "") +
              (l[7] ? ' indent="' + l[7] + '"' : "");
          return (
            '<xf numFmtId="' +
            (l[3] ? 164 + nf.indexOf(l[3]) : 0) +
            '" fontId="' +
            l[0] +
            '" fillId="' +
            l[1] +
            '" borderId="' +
            l[2] +
            '" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"' +
            (al ? "><alignment" + al + "/></xf>" : "/>")
          );
        })
        .join("") +
      '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'
    );
  }

  /* the parts of an Excel file are packed as a zip */
  var CRC = null;
  function crc32(b) {
    var i, k, c;
    if (!CRC) {
      CRC = new Uint32Array(256);
      for (i = 0; i < 256; i++) {
        c = i;
        for (k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        CRC[i] = c >>> 0;
      }
    }
    c = 0xffffffff;
    for (i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  async function squeeze(b) {
    if (b.length < 400 || !window.CompressionStream) return null;
    try {
      var z = new Uint8Array(
        await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer()
      );
      return z.length < b.length ? z : null;
    } catch (e) {
      return null;
    }
  }
  async function zip(files, type) {
    var parts = [],
      dir = [],
      off = 0,
      n = new Date(),
      tm = (n.getHours() << 11) | (n.getMinutes() << 5) | (n.getSeconds() >> 1),
      dt = ((n.getFullYear() - 1980) << 9) | ((n.getMonth() + 1) << 5) | n.getDate(),
      enc = new TextEncoder();
    for (var i = 0; i < files.length; i++) {
      var name = enc.encode(files[i][0]),
        raw = typeof files[i][1] === "string" ? enc.encode(files[i][1]) : files[i][1],
        z = await squeeze(raw),
        body = z || raw,
        crc = crc32(raw);
      var head = function (sig, extra) {
        var v = new DataView(new ArrayBuffer(extra ? 46 : 30)),
          p = extra ? 2 : 0;
        v.setUint32(0, sig, true);
        if (extra) v.setUint16(4, 20, true);
        v.setUint16(4 + p, 20, true);
        v.setUint16(6 + p, 0x800, true);
        v.setUint16(8 + p, z ? 8 : 0, true);
        v.setUint16(10 + p, tm, true);
        v.setUint16(12 + p, dt, true);
        v.setUint32(14 + p, crc, true);
        v.setUint32(18 + p, body.length, true);
        v.setUint32(22 + p, raw.length, true);
        v.setUint16(26 + p, name.length, true);
        if (extra) v.setUint32(42, off, true);
        return v;
      };
      parts.push(head(0x04034b50), name, body);
      dir.push(head(0x02014b50, true), name);
      off += 30 + name.length + body.length;
    }
    var size = 0;
    dir.forEach(function (d) {
      size += d.byteLength;
    });
    var e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true);
    e.setUint16(8, files.length, true);
    e.setUint16(10, files.length, true);
    e.setUint32(12, size, true);
    e.setUint32(16, off, true);
    return new Blob(parts.concat(dir, [e]), { type: type });
  }

  /* sheets in, Excel file out */
  async function xlsx(sheets) {
    var seen = {},
      list = [],
      strings = function (s) {
        if (!(s in seen)) {
          seen[s] = list.length;
          list.push(s);
        }
        return seen[s];
      },
      X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',
      REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      PK = "http://schemas.openxmlformats.org/package/2006/";
    var bodies = sheets.map(function (s, i) {
        return xsheetXml(s, strings, i === 0);
      }),
      logo = sheets.some(function (s) {
        return s.logo;
      }),
      names = sheets.map(function (s) {
        return s.name.replace(/[\[\]:*?\/\\]/g, "-").slice(0, 31);
      }),
      q = function (i) {
        return "'" + names[i].replace(/'/g, "''") + "'!";
      },
      abs = function (r) {
        return r.replace(/([A-Z]+)(\d+)/g, "$$$1$$$2");
      };
    var defs = sheets
      .map(function (s, i) {
        return (
          (s.filter
            ? '<definedName name="_xlnm._FilterDatabase" localSheetId="' +
              i +
              '" hidden="1">' +
              xesc(q(i) + abs(s.filter)) +
              "</definedName>"
            : "") +
          (s.freeze
            ? '<definedName name="_xlnm.Print_Titles" localSheetId="' +
              i +
              '">' +
              xesc(q(i) + "$" + s.freeze + ":$" + s.freeze) +
              "</definedName>"
            : "")
        );
      })
      .join("");
    var f = [
      [
        "[Content_Types].xml",
        X +
          '<Types xmlns="' +
          PK +
          'content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
          (logo
            ? '<Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>'
            : "") +
          '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
          sheets
            .map(function (s, i) {
              return (
                '<Override PartName="/xl/worksheets/sheet' +
                (i + 1) +
                '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
              );
            })
            .join("") +
          '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>'
      ],
      [
        "_rels/.rels",
        X +
          '<Relationships xmlns="' +
          PK +
          'relationships"><Relationship Id="rId1" Type="' +
          REL +
          '/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="' +
          PK +
          'relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>'
      ],
      [
        "docProps/core.xml",
        X +
          '<cp:coreProperties xmlns:cp="' +
          PK +
          'metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:creator>J Fire Desk</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">' +
          new Date().toISOString().slice(0, 19) +
          "Z</dcterms:created></cp:coreProperties>"
      ],
      [
        "xl/workbook.xml",
        X +
          '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="' +
          REL +
          '"><bookViews><workbookView activeTab="0"/></bookViews><sheets>' +
          names
            .map(function (n, i) {
              return '<sheet name="' + xesc(n) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>';
            })
            .join("") +
          "</sheets>" +
          (defs ? "<definedNames>" + defs + "</definedNames>" : "") +
          "</workbook>"
      ],
      [
        "xl/_rels/workbook.xml.rels",
        X +
          '<Relationships xmlns="' +
          PK +
          'relationships">' +
          sheets
            .map(function (s, i) {
              return (
                '<Relationship Id="rId' +
                (i + 1) +
                '" Type="' +
                REL +
                '/worksheet" Target="worksheets/sheet' +
                (i + 1) +
                '.xml"/>'
              );
            })
            .join("") +
          '<Relationship Id="rId' +
          (sheets.length + 1) +
          '" Type="' +
          REL +
          '/styles" Target="styles.xml"/><Relationship Id="rId' +
          (sheets.length + 2) +
          '" Type="' +
          REL +
          '/sharedStrings" Target="sharedStrings.xml"/></Relationships>'
      ],
      ["xl/styles.xml", xstyles()]
    ];
    bodies.forEach(function (b, i) {
      f.push(["xl/worksheets/sheet" + (i + 1) + ".xml", b]);
      if (sheets[i].logo)
        f.push([
          "xl/worksheets/_rels/sheet" + (i + 1) + ".xml.rels",
          X +
            '<Relationships xmlns="' +
            PK +
            'relationships"><Relationship Id="rId1" Type="' +
            REL +
            '/drawing" Target="../drawings/drawing1.xml"/></Relationships>'
        ]);
    });
    f.push([
      "xl/sharedStrings.xml",
      X +
        '<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" uniqueCount="' +
        list.length +
        '">' +
        list
          .map(function (s) {
            return '<si><t xml:space="preserve">' + xesc(s) + "</t></si>";
          })
          .join("") +
        "</sst>"
    ]);
    if (logo) {
      var A = "http://schemas.openxmlformats.org/drawingml/2006/",
        sz = 'cx="1500000" cy="790000"';
      f.push(
        [
          "xl/drawings/drawing1.xml",
          X +
            '<xdr:wsDr xmlns:xdr="' +
            A +
            'spreadsheetDrawing" xmlns:a="' +
            A +
            'main"><xdr:oneCellAnchor><xdr:from><xdr:col>0</xdr:col><xdr:colOff>60000</xdr:colOff><xdr:row>0</xdr:row><xdr:rowOff>70000</xdr:rowOff></xdr:from><xdr:ext ' +
            sz +
            '/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="2" name="Logo" descr="J Fire logo"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr><xdr:blipFill><a:blip xmlns:r="' +
            REL +
            '" r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill><xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext ' +
            sz +
            '/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor></xdr:wsDr>'
        ],
        [
          "xl/drawings/_rels/drawing1.xml.rels",
          X +
            '<Relationships xmlns="' +
            PK +
            'relationships"><Relationship Id="rId1" Type="' +
            REL +
            '/image" Target="../media/image1.jpeg"/></Relationships>'
        ],
        [
          "xl/media/image1.jpeg",
          Uint8Array.from(atob(LOGO.split(",")[1]), function (c) {
            return c.charCodeAt(0);
          })
        ]
      );
    }
    return zip(f, XTYPE);
  }
  async function saveXlsx(sheets, name) {
    try {
      await dl.save({ filename: safeName(name) + ".xlsx", data: await xlsx(sheets) });
      toast("Excel file ready");
    } catch (e) {
      if (e && e.code === "declined") return;
      toast("Could not create the Excel file. Try again.", true);
    }
  }

  /* ===== Excel: quotation, invoice, bill or credit note, laid out like the PDF =====
   Amounts, tax and totals are formulas, so a price changed in Excel changes the total too. */
  function xlsInvoice(inv) {
    var b = biz(),
      k = calcInv(inv, b),
      guest = window.JF_SYNC.state().guest,
      isQ = inv.docType === "QUOTATION",
      isC = inv.docType === "CREDIT NOTE",
      ag = isC ? creditBill(inv) : null,
      two = inv.layout === "supply",
      W = inv.paper || null /* a paper of one of the new tools */,
      noTax = (inv.docType === "BILL OF SUPPLY" || isC || W) && !k.tax,
      nm = W ? W.nm : isQ ? "Quotation" : isC ? "Credit Note" : inv.docType === "BILL OF SUPPLY" ? "Bill" : "Invoice";
    var g = xgrid((nm + " " + (inv.no || "")).trim(), two ? [6, 46, 13, 13, 14, 16, 14, 17] : [6, 44, 13, 12, 12, 14, 12, 17]),
      r;
    g.logo = true;
    g.put(1, 2, b.name, "co", 7);
    g.high[1] = 30;
    g.put(2, 2, b.tagline, "cob", 7);
    g.put(3, 2, b.address, "cot", 7);
    g.put(4, 2, "Ph: " + b.phone + "   |   Email: " + b.email, "cot", 7);
    g.put(5, 2, "Web: " + b.web + "   |   GSTIN: " + b.gstin, "cob", 7);
    g.put(7, 0, (guest ? "SAMPLE " : "") + (inv.docType || "TAX INVOICE"), "band", 7);
    g.high[7] = 27;
    g.put(8, 0, isQ ? "" : inv.copy || "", "smallc", 7);
    /* customer on the left, number and dates on the right */
    var R = [
      [W ? "Number" : nm + " No", inv.no || "", "vb"],
      [W ? "Date" : nm + " Date", xdate(inv.date), "db"]
    ].concat(
      W
        ? W.facts.map(function (x) {
            return [x[0], x[1], "vb"];
          })
        : isQ
        ? []
        : quoteRow(inv).map(function (x) {
            return [x[0], x[1], "vb"];
          })
    );
    if (isC)
      R.push(
        ["Against Invoice", ag.no, "vb"],
        ["Invoice Date", xdate(ag.date), "db"],
        ["Reason", inv.reason || "", "vb"]
      );
    else if (isQ) {
      if (inv.ref && inv.ref !== inv.no) R.push(["Ref No", inv.ref, "vb"]);
      if (num(inv.ver) > 1) R.push(["Version", num(inv.ver), "vb"]);
      if (inv.validTill) R.push(["Valid until", xdate(inv.validTill), "db"]);
      if (inv.po) R.push(["Your reference", inv.po, "vb"]);
      if (inv.terms) R.push(["Payment Terms", inv.terms, "vb"]);
    } else if (!W)
      R.push(
        ["Customer PO No.", inv.po || "", "vb"],
        ["PO Date", xdate(inv.poDate), "db"],
        ["Dispatched Through", inv.dispatched || "", "vb"],
        ["Payment Terms", inv.terms || "", "vb"]
      );
    R.push(["Tax applied", noTax ? "Not applicable" : k.intra ? "CGST + SGST" : "IGST", "vb"]);
    while (R.length < 6) R.push(["", "", "vb"]);
    var pos = stateOf(inv.custGstin) || stateOf(b.gstin),
      left = [
        inv.custAddress,
        inv.custGstin ? "GSTIN : " + inv.custGstin : "",
        pos ? "Place of Supply : " + pos : "",
        inv.custPhone ? "Phone : " + inv.custPhone : ""
      ]
        .filter(Boolean)
        .join("\n"),
      n = R.length;
    g.put(9, 0, W ? W.to : isQ ? "QUOTATION FOR" : isC ? "CREDIT TO (CUSTOMER)" : "BILL TO (CUSTOMER)", "lab", 4);
    g.put(10, 0, inv.custName || "", "vb", 4);
    g.put(11, 0, left, "t", 4, 8 + n);
    R.forEach(function (x, i) {
      g.put(9 + i, 5, x[0].toUpperCase(), "lab", 6);
      g.put(9 + i, 7, x[1], x[2]);
      g.high[9 + i] = Math.max(18, i > 1 ? xhigh(left, 82) / (n - 2) : 0, i > 0 ? xhigh(x[1], 16) : 0);
    });
    /* items */
    r = 10 + n;
    [inv.subject ? "Sub : " + inv.subject : "", inv.heading || ""].forEach(function (t, i) {
      if (!t) return;
      g.put(r, 0, t, i ? "heading" : "sec", 7);
      if (i) g.high[r] = Math.max(24, xhigh(t, 90));
      r++;
    });
    var mix = two && k.rates.length > 1;
    if (two) {
      /* supply and erection, like on the paper: both rates with their own amount */
      ["S.No", "Description", "Qty", "Unit"].forEach(function (t, i) {
        g.put(r, i, t, "red", i, r + 1);
      });
      g.put(r, 4, "Supply Rate", "red", 5);
      g.put(r, 6, "Erection Rate", "red", 7);
      g.high[r] = 18;
      r++;
      ["U. Rate (Rs.)", "Amount (Rs.)", "U. Rate (Rs.)", "Amount (Rs.)"].forEach(function (t, i) {
        g.put(r, i + 4, t, "red");
      });
    } else
    [
      "S.No",
      "Description of Goods / Services",
      "HSN / SAC",
      "Qty",
      "Unit",
      "Rate (Rs.)",
      "GST %",
      "Amount (Rs.)"
    ].forEach(function (t, i) {
      g.put(r, i, t, "red");
    });
    g.high[r] = 21;
    var a = r + 1,
      at = {} /* the lines of each GST rate, for the sums at the bottom */,
      cnt = 0;
    (inv.items || []).forEach(function (i, x) {
      if (i.sec) {
        if (!(i.desc || "").trim()) return;
        r++;
        g.put(r, 0, i.desc.trim(), "lab", 7);
        g.high[r] = 18;
        return;
      }
      if (!(i.desc || "").trim() && !num(i.rate) && !num(i.erate)) return;
      r++;
      cnt++;
      g.put(r, 0, cnt, "c");
      if (two) {
        var dt = (i.desc || "") + (i.hsn ? "\nHSN / SAC : " + i.hsn : "") + (mix ? "\nGST : " + num(i.gst) + "%" : ""),
          part = function (rate, x) {
            return { f: "IF(" + x + r + '="","",ROUND(C' + r + "*" + x + r + ",2))", v: num(rate) ? r2(num(i.qty) * num(rate)) : "" };
          };
        g.put(r, 1, dt, "t");
        g.put(r, 2, num(i.qty) || "", "q");
        g.put(r, 3, i.unit || "", "c");
        g.put(r, 4, num(i.rate) || "", "n");
        g.put(r, 5, part(i.rate, "E"), "n");
        g.put(r, 6, num(i.erate) || "", "n");
        g.put(r, 7, part(i.erate, "G"), "n");
        g.high[r] = Math.max(16, xhigh(dt, 48));
        (at[num(i.gst)] = at[num(i.gst)] || []).push("F" + r + ",H" + r);
        return;
      }
      g.put(r, 1, i.desc || "", "t");
      g.put(r, 2, i.hsn || "", "c");
      g.put(r, 3, num(i.qty) || "", "q");
      g.put(r, 4, i.unit || "", "c");
      g.put(r, 5, num(i.rate), "n");
      g.put(r, 6, num(i.gst), "p");
      g.high[r] = Math.max(16, xhigh(i.desc || "", 44));
      g.put(
        r,
        7,
        { f: "ROUND(D" + r + "*F" + r + ",2)", v: k.lines[x] },
        "n"
      );
    });
    if (!cnt) {
      r++;
      for (var e = 0; e < 8; e++) g.put(r, e, "", "t");
    }
    var z = r,
      s0 = r + 2,
      T = [[noTax ? "TOTAL" : "TOTAL (Taxable Value)"]];
    if (!noTax) T = T.concat(k.intra ? [["Add : CGST"], ["Add : SGST"]] : [["Add : IGST"]]);
    T.push(["Round off"], [isC ? "TOTAL CREDIT (Rs.)" : "GRAND TOTAL (Rs.)"]);
    var both = "SUM(H" + a + ":H" + z + ")";
    if (two) {
      var parts = splitSum(inv.items);
      both = "SUM(F" + a + ":F" + z + ")+" + both;
      if (parts[1]) {
        [["Supply", "F"], ["Erection", "H"]].forEach(function (x, i) {
          g.put(s0 + i, 5, x[0], "tb", 6);
          g.put(s0 + i, 7, { f: "SUM(" + x[1] + a + ":" + x[1] + z + ")", v: parts[i] }, "nb");
        });
        s0 += 2;
      }
    }
    var end = s0 + T.length - 1,
      tx = end + 2,
      te = tx + k.rates.length + 1,
      sum = "SUM(H" + s0 + ":H" + (end - 2) + ")";
    T[0].push({ f: both, v: k.taxable });
    if (!noTax) {
      if (k.intra) {
        T[1].push({ f: "D" + te, v: k.cgst });
        T[2].push({ f: "E" + te, v: k.sgst });
      } else T[1].push({ f: "F" + te, v: k.igst });
    }
    T[T.length - 2].push({ f: "ROUND(H" + end + "-" + sum + ",2)", v: k.round });
    T[T.length - 1].push({ f: "ROUND(" + sum + ",0)", v: k.grand });
    T.forEach(function (x, i) {
      var last = i === T.length - 1;
      g.put(s0 + i, 5, x[0], last ? "grand" : "tb", 6);
      g.put(s0 + i, 7, x[1], last ? "grandn" : "nb");
      g.high[s0 + i] = last ? 23 : 17;
    });
    /* the words belong to this total. If a price is changed in Excel, the box says so instead of showing the old words. */
    var words = function (cell, v) {
      return {
        f: "IF(ROUND(" + cell + ",2)=" + v + ',"' + rupeeWords(v) + '","Amount changed. Write it in words again.")',
        v: rupeeWords(v)
      };
    };
    g.put(
      s0,
      0,
      isQ ? "QUOTED AMOUNT (IN WORDS)" : isC ? "AMOUNT CREDITED (IN WORDS)" : "AMOUNT CHARGEABLE (IN WORDS)",
      "lab",
      4
    );
    g.put(s0 + 1, 0, words("H" + end, k.grand), "words", 4, end - 1);
    g.put(end, 0, "E & O.E", "right", 4);
    r = end;
    if (!noTax) {
      ["GST rate", "Taxable value", "CGST (Rs.)", "SGST (Rs.)", "IGST (Rs.)"].forEach(function (t, i) {
        g.put(tx, i + 1, t, "red");
      });
      k.rates.forEach(function (x, i) {
        var y = tx + 1 + i,
          C = function (on, div) {
            return on ? { f: "ROUND(C" + y + "*B" + y + "/" + div + ",2)", v: div === 200 ? x.cgst : x.igst } : 0;
          };
        g.put(y, 1, x.rate, "p");
        /* supply and erection: the GST rate has no column there, so the lines of each rate are named one by one */
        g.put(
          y,
          2,
          two
            ? {
                  f: (at[x.rate] || ["H" + a])
                    .reduce(function (out, c, n) {
                      if (n % 80) out[out.length - 1] += "," + c;
                      else out.push(c);
                      return out;
                    }, [])
                    .map(function (c) {
                      return "SUM(" + c + ")";
                    })
                    .join("+"),
                  v: x.taxable
                }
            : { f: "SUMIF(G" + a + ":G" + z + ",B" + y + ",H" + a + ":H" + z + ")", v: x.taxable },
          "n"
        );
        g.put(y, 3, C(k.intra, 200), "n");
        g.put(y, 4, C(k.intra, 200), "n");
        g.put(y, 5, C(!k.intra, 100), "n");
      });
      g.put(te, 1, "Total", "tot");
      [
        ["C", k.taxable],
        ["D", k.cgst],
        ["E", k.sgst],
        ["F", k.igst]
      ].forEach(function (x, i) {
        g.put(
          te,
          i + 2,
          k.rates.length ? { f: "SUM(" + x[0] + (tx + 1) + ":" + x[0] + (te - 1) + ")", v: x[1] } : 0,
          "totn"
        );
      });
      g.put(te + 1, 0, "Tax amount (in words):", "b", 1);
      g.put(te + 1, 2, words("SUM(D" + te + ":F" + te + ")", k.tax), "wrap", 7);
      g.high[te + 1] = Math.max(15, xhigh(rupeeWords(k.tax), 80));
      r = te + 1;
    }
    if (inv.notes) {
      r += 2;
      g.put(r, 0, "NOTES", "sec", 7);
      r++;
      g.put(r, 0, inv.notes, "wrap", 7);
      g.high[r] = xhigh(inv.notes, 125);
    }
    var tl = termLines(inv.tc);
    if (tl.length) {
      r += 2;
      g.put(r, 0, "TERMS AND CONDITIONS", "sec", 7);
      tl.forEach(function (t, i) {
        r++;
        g.put(r, 0, i + 1 + ". " + t, "wrap", 7);
        g.high[r] = xhigh(t, 120);
      });
    }
    r += 2;
    if (W && W.noBank) {
      g.put(r, 5, "For " + b.name, "right", 7);
      g.high[r + 1] = 34;
      g.put(r + 2, 5, "Authorised Signatory", "right", 7);
      return [g];
    }
    g.put(r, 0, "DECLARATION", "lab", 3);
    g.put(r, 4, isC ? "INVOICE " + (ag.no || "") + " (Rs.)" : "COMPANY'S BANK DETAILS", "lab", 7);
    var dec = String(declare(inv.docType, b) || "");
    g.put(r + 1, 0, dec, "t", 3, r + 4);
    (isC
      ? creditSum(inv)
      : [
          ["Bank Name", b.bank],
          ["A/C No.", b.acct],
          ["IFSC Code", b.ifsc],
          ["Branch", b.branch]
        ]
    ).forEach(function (x, i) {
      g.put(r + 1 + i, 4, x[0].toUpperCase(), "lab", 5);
      g.put(r + 1 + i, 6, isC ? x[1] : x[1] || "", isC ? "nb" : "vb", 7);
      g.high[r + 1 + i] = Math.max(17, xhigh(dec, 70) / 4);
    });
    r += 6;
    g.put(r, 5, "For " + b.name, "right", 7);
    g.high[r + 1] = 34;
    g.put(r + 2, 0, "Customer's seal & signature", "b", 2);
    g.put(r + 2, 5, "Authorised Signatory", "right", 7);
    g.put(
      r + 4,
      0,
      guest
        ? "Sample for checking. Not a real document."
        : "This is a computer generated " + String(inv.docType || "document").toLowerCase() + ".",
      "smallc",
      7
    );
    return [g];
  }

  /* ==========================================================
   PART 7. TOTALS
   GST, payments, profit, stock and what falls due. The mails use the same sums
   ========================================================== */
  /* These sums are used in two places, word for word the same: in this app, and in the code that sends the mails.
   So the app and the mails always show the same numbers. They read the records from S. */

  /* ===== dates and numbers ===== */
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    MONL = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
    ];
  function iso(d) {
    return (
      d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0")
    );
  }
  function parse(s) {
    var p = s.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function today() {
    var d = now();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  function diffDays(a, b) {
    return Math.round((a - b) / 864e5);
  }
  function addDays(d, n) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  }
  function addMonths(d, n) {
    var r = new Date(d.getFullYear(), d.getMonth() + n, d.getDate());
    if (r.getDate() !== d.getDate()) r.setDate(0);
    return r;
  }
  function num(v) {
    var n = parseFloat(v);
    return isFinite(n) ? n : 0;
  }
  /* rounds to paise. Exactly half a paisa goes up, as in Excel. The tiny part added makes up for the way computers store fractions. */
  function r2(n) {
    return ((n < 0 ? -1 : 1) * Math.round(Math.abs(n) * 100 + 1e-5)) / 100 || 0;
  }
  /* the amount of one line: supply and, where it is charged separately, erection. A line that is only a heading has none. */
  function lineAmt(i) {
    return i.sec ? 0 : r2(r2(num(i.qty) * num(i.rate)) + r2(num(i.qty) * num(i.erate)));
  }
  /* one record of a list. Long lists get an index the first time. */
  var BYID = new WeakMap();
  function byId(list, id) {
    if (list.length > 60) {
      var m = BYID.get(list);
      if (!m) {
        m = new Map();
        list.forEach(function (x) {
          if (!m.has(x.id)) m.set(x.id, x);
        });
        BYID.set(list, m);
      }
      return m.get(id) || null;
    }
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function thisMonth() {
    return iso(today()).slice(0, 7);
  }
  function addM(m, k) {
    var y = +m.slice(0, 4),
      n = +m.slice(5, 7) - 1 + k;
    y += Math.floor(n / 12);
    n = ((n % 12) + 12) % 12;
    return y + "-" + String(n + 1).padStart(2, "0");
  }
  function monL(m) {
    return MONL[+m.slice(5, 7) - 1] + " " + m.slice(0, 4);
  }
  function monS(m) {
    return MON[+m.slice(5, 7) - 1] + " " + m.slice(0, 4);
  }
  function monthSpan(a, b) {
    var out = [],
      m = a,
      n = 0;
    while (m <= b && n < 1200) {
      out.push(m);
      m = addM(m, 1);
      n++;
    }
    return out;
  }
  /* Indian financial year, April to March */
  function fyOf(m) {
    var y = +m.slice(0, 4),
      k = +m.slice(5, 7);
    return k >= 4 ? y : y - 1;
  }
  function fyName(y) {
    return y + "-" + String((y + 1) % 100).padStart(2, "0");
  }

  /* ===== GST ===== */
  function isIntra(inv, b) {
    if (inv.gstMode === "Intra-State") return true;
    if (inv.gstMode === "Inter-State") return false;
    var g = (inv.custGstin || "").trim();
    if (!g) return true;
    return g.slice(0, 2) === (b.gstin || "").slice(0, 2);
  }
  function calcInv(inv, b) {
    var intra = isIntra(inv, b),
      by = {},
      lines = [];
    (inv.items || []).forEach(function (i) {
      var amt = lineAmt(i);
      lines.push(amt);
      if (i.sec || (!(i.desc || "").trim() && !amt)) return;
      var k = String(num(i.gst));
      by[k] = r2((by[k] || 0) + amt);
    });
    var rates = Object.keys(by)
      .map(Number)
      .sort(function (a, b) {
        return a - b;
      })
      .map(function (r) {
        var tx = by[String(r)];
        return {
          rate: r,
          taxable: tx,
          cgst: intra ? r2((tx * r) / 200) : 0,
          sgst: intra ? r2((tx * r) / 200) : 0,
          igst: intra ? 0 : r2((tx * r) / 100)
        };
      });
    var t = { lines: lines, intra: intra, rates: rates, taxable: 0, cgst: 0, sgst: 0, igst: 0 };
    rates.forEach(function (x) {
      t.taxable = r2(t.taxable + x.taxable);
      t.cgst = r2(t.cgst + x.cgst);
      t.sgst = r2(t.sgst + x.sgst);
      t.igst = r2(t.igst + x.igst);
    });
    var exact = t.taxable + t.cgst + t.sgst + t.igst;
    t.grand = Math.round(r2(exact));
    t.round = r2(t.grand - exact);
    t.tax = r2(t.cgst + t.sgst + t.igst);
    return t;
  }

  /* ===== worked out once, and again after something was saved ===== */
  var GC = new WeakMap(),
    IX = {};
  function resetMoney() {
    GC = new WeakMap();
    IX = {};
  }
  function once(name, make) {
    return IX[name] || (IX[name] = make());
  }
  /* tax and total of a quotation, invoice, credit note or purchase */
  function sums(i) {
    var k = GC.get(i);
    if (!k) {
      k = calcInv(
        i.supplier === undefined ? i : { items: i.items, gstMode: i.gstMode, custGstin: i.gstin },
        once("biz", biz)
      );
      GC.set(i, k);
    }
    return k;
  }
  function grandOf(i) {
    return sums(i).grand;
  }
  function isBill(i) {
    return i.docType === "TAX INVOICE" || i.docType === "BILL OF SUPPLY" || !i.docType;
  }

  /* ===== money received ===== */
  function paidMap() {
    return once("paid", function () {
      var m = {};
      S.receipts.forEach(function (r) {
        if (r.invoiceId) m[r.invoiceId] = r2((m[r.invoiceId] || 0) + num(r.amount));
      });
      return m;
    });
  }
  function creditMap() {
    return once("credit", function () {
      var m = {};
      S.creditnotes.forEach(function (c) {
        if (c.invoiceId) m[c.invoiceId] = r2((m[c.invoiceId] || 0) + grandOf(c));
      });
      return m;
    });
  }
  /* s: status, g: to pay after credit notes, paid: money in, left: still to come, cn: credit notes, full: the invoice itself,
   over: paid more than needed, old: marked paid earlier but no payment entry */
  function payInfo(i) {
    var full = grandOf(i),
      cn = creditMap()[i.id] || 0,
      g = r2(full - cn),
      p = paidMap()[i.id] || 0,
      left = r2(g - p),
      o = function (s, x) {
        return Object.assign({ s: s, paid: p, left: 0, g: g, cn: cn, full: full, over: 0 }, x);
      };
    if (cn && p <= 0.5 && g <= 0.5) return o("Cancelled");
    if (cn && left < -0.5) return o("Refund due", { over: -left });
    if (i.settled) return o("Paid");
    if (p > 0) return left <= 0.5 ? o("Paid", { over: left < -0.5 ? -left : 0 }) : o("Part paid", { left: left });
    if (i.status === "Paid") return o("Paid", { paid: g, old: true });
    if (i.status === "Part paid") return o("Part paid", { left: g, old: true });
    return o("Unpaid", { left: g });
  }
  function pendingBills() {
    return S.invoices
      .filter(isBill)
      .map(function (i) {
        return { i: i, p: payInfo(i), age: diffDays(today(), parse(i.date || iso(today()))) };
      })
      .filter(function (x) {
        return x.p.left > 0.5;
      })
      .sort(function (a, b) {
        return b.age - a.age;
      });
  }
  /* money received and billed, month by month. A credit note lowers what was billed in its own month. */
  function flow() {
    return once("flow", function () {
      var by = {},
        total = 0,
        n = 0,
        first = "",
        td = iso(today());
      S.receipts.forEach(function (r) {
        var a = num(r.amount);
        if (!r.date || !a || r.date > td) return;
        var m = r.date.slice(0, 7),
          x = by[m] || (by[m] = { amt: 0, n: 0, old: 0 });
        x.amt = r2(x.amt + a);
        if (r.kind === "month") x.old = r2(x.old + a);
        else x.n++;
        total = r2(total + a);
        n++;
        if (!first || r.date < first) first = r.date;
      });
      var billed = {},
        bf = "",
        bill = function (i, sign) {
          var m = i.date.slice(0, 7);
          billed[m] = r2((billed[m] || 0) + sign * grandOf(i));
          if (!bf || m < bf) bf = m;
        };
      S.invoices.forEach(function (i) {
        if (isBill(i) && i.date) bill(i, 1);
      });
      S.creditnotes.forEach(function (c) {
        if (c.date) bill(c, -1);
      });
      return {
        by: by,
        total: total,
        n: n,
        first: first,
        firstM: first.slice(0, 7),
        billed: billed,
        billedFrom: bf,
        get: function (m) {
          return by[m] ? by[m].amt : 0;
        },
        fy: function (y) {
          var s = 0;
          for (var k in by) if (fyOf(k) === y) s = r2(s + by[k].amt);
          return s;
        }
      };
    });
  }

  /* ===== quotations that wait for an answer ===== */
  function usedQuotes() {
    return once("used", function () {
      var m = {};
      S.invoices.forEach(function (i) {
        if (i.fromQuote) m[i.fromQuote.id] = 1;
      });
      return m;
    });
  }
  /* a quotation is accepted once a sales order or an invoice is made from it */
  function orderOf(q) {
    return S.work.filter(function (w) {
      return w.tool === "orders" && w.from && w.from.id === q.id;
    })[0];
  }
  function makeOrder(q) {
    K.T9.form(
      "orders",
      null,
      {
        custName: q.custName,
        custAddress: q.custAddress,
        custGstin: q.custGstin,
        custPhone: q.custPhone,
        custEmail: q.custEmail,
        lines: clone(q.items || []),
        heading: q.heading || ""
      },
      { from: { c: "invoices", id: q.id, t: "Quotation " + (q.no || "") } }
    );
  }
  function quoteOpen(q) {
    return q.docType === "QUOTATION" && !q.closed && !usedQuotes()[q.id];
  }
  function openQuotes() {
    var t = iso(today());
    return S.invoices
      .filter(quoteOpen)
      .map(function (q) {
        return {
          i: q,
          g: grandOf(q),
          age: diffDays(today(), parse(q.date || t)),
          over: !!q.validTill && q.validTill < t
        };
      })
      .sort(function (a, b) {
        return a.age - b.age;
      });
  }

  /* ===== purchases and expenses ===== */
  function purInfo(p) {
    var g = grandOf(p),
      paid = (p.pays || []).reduce(function (s, x) {
        return r2(s + num(x.amount));
      }, 0),
      left = p.settled ? 0 : Math.max(0, r2(g - paid));
    if (left <= 0.5) left = 0;
    return { g: g, paid: paid, left: left, s: left ? (paid > 0 ? "Part paid" : "To pay") : "Paid" };
  }
  function toPay() {
    return S.purchases
      .map(function (p) {
        return { p: p, i: purInfo(p), age: diffDays(today(), parse(p.date || iso(today()))) };
      })
      .filter(function (x) {
        return x.i.left > 0;
      })
      .sort(function (a, b) {
        return b.age - a.age;
      });
  }

  /* ===== profit, month by month =====
   Sales minus purchases minus expenses. Sales and purchases are taken without GST. What was bought counts as spent in the month it was bought.
   It starts in the month of the first purchase or expense. Before that nobody knows what was spent, so no profit is shown. */
  function profitData() {
    return once("profit", function () {
      var by = {},
        from = "",
        first = "",
        get = function (d) {
          var m = d.slice(0, 7);
          if (!first || m < first) first = m;
          return by[m] || (by[m] = { m: m, sales: 0, credit: 0, buy: 0, spend: 0, n: 0, cats: {} });
        };
      S.invoices.forEach(function (i) {
        if (!isBill(i) || !i.date) return;
        var x = get(i.date);
        x.sales = r2(x.sales + sums(i).taxable);
        x.n++;
      });
      S.creditnotes.forEach(function (c) {
        if (!c.date) return;
        var x = get(c.date);
        x.credit = r2(x.credit + sums(c).taxable);
      });
      S.purchases.forEach(function (p) {
        if (!p.date) return;
        var x = get(p.date);
        x.buy = r2(x.buy + sums(p).taxable);
        if (!from || x.m < from) from = x.m;
      });
      S.expenses.forEach(function (e) {
        if (!e.date || !num(e.amount)) return;
        var x = get(e.date),
          c = e.cat || "Other";
        x.spend = r2(x.spend + num(e.amount));
        x.cats[c] = r2((x.cats[c] || 0) + num(e.amount));
        if (!from || x.m < from) from = x.m;
      });
      var none = { sales: 0, credit: 0, buy: 0, spend: 0, n: 0, cats: {} },
        month = function (m) {
          var x = Object.assign({}, none, by[m], { m: m });
          x.known = !!from && m >= from;
          x.profit = x.known ? r2(x.sales - x.credit - x.buy - x.spend) : null;
          return x;
        };
      return {
        from: from,
        first: first,
        month: month,
        span: function (a, b) {
          var t = Object.assign({}, none, { cats: {}, profit: from ? 0 : null, known: false });
          monthSpan(a, b).forEach(function (m) {
            var x = month(m);
            if (!x.known) return;
            t.known = true;
            ["sales", "credit", "buy", "spend", "profit"].forEach(function (k) {
              t[k] = r2(t[k] + x[k]);
            });
            for (var c in x.cats) t.cats[c] = r2((t.cats[c] || 0) + x.cats[c]);
          });
          return t;
        }
      };
    });
  }

  /* ===== stock =====
   In stock = the last count, plus what came in after it, minus what went out after it.
   In: purchases, goods that came back with a credit note, and what is added by hand.
   Out: invoices and bills, delivery challans, spares used on a visit, and what is taken out by hand.
   An invoice and its challans are one delivery, so they count only once. */
  function itemIndex() {
    return once("items", function () {
      var id = {},
        name = {};
      S.items.forEach(function (i) {
        id[i.id] = i;
        name[
          String(i.name || "")
            .trim()
            .toLowerCase()
        ] = i;
      });
      return {
        of: function (l) {
          if (l.sec) return null;
          return (
            id[l.itemId] ||
            name[
              String(l.desc || "")
                .trim()
                .split("\n")[0]
                .trim()
                .toLowerCase()
            ] ||
            null
          );
        }
      };
    });
  }
  function forStock(i) {
    return !!i && (i.kind || "Equipment") !== "Service";
  }
  /* the invoice of a challan: linked by hand, or made from the same quotation */
  function challanBill(c) {
    if (c.invoiceId) return byId(S.invoices, c.invoiceId);
    if (!c.quoteId) return null;
    return (
      once("firstBill", function () {
        var m = {};
        S.invoices
          .slice()
          .sort(function (a, b) {
            return (a.date || "").localeCompare(b.date || "");
          })
          .forEach(function (i) {
            if (isBill(i) && i.fromQuote && !m[i.fromQuote.id]) m[i.fromQuote.id] = i;
          });
        return m;
      })[c.quoteId] || null
    );
  }
  function stockData() {
    return once("stock", function () {
      var M = {},
        ix = itemIndex(),
        sent = {};
      function add(l, d, at, q, kind, text, ref) {
        var i = ix.of(l);
        if (!forStock(i) || (!q && kind !== "count")) return;
        (M[i.id] = M[i.id] || []).push({ d: d || "", at: at || "", q: q, k: kind, t: text, ref: ref || null });
      }
      S.stockmoves.forEach(function (x) {
        add(
          { itemId: x.itemId, desc: x.name },
          x.date,
          x.created,
          (x.kind === "less" ? -1 : 1) * num(x.qty),
          x.kind,
          x.kind === "count" ? "Counted" : x.why || (x.kind === "less" ? "Taken out" : "Added"),
          ["stockmoves", x.id]
        );
      });
      S.purchases.forEach(function (p) {
        (p.items || []).forEach(function (l) {
          add(l, p.date, p.created, num(l.qty), "buy", "Bought from " + (p.supplier || "supplier"), [
            "purchases",
            p.id
          ]);
        });
      });
      S.challans.forEach(function (c) {
        var b = challanBill(c),
          s = b ? sent[b.id] || (sent[b.id] = {}) : null;
        (c.items || []).forEach(function (l) {
          var i = ix.of(l),
            q = num(l.qty);
          if (i && s && !c.returned) s[i.id] = r2((s[i.id] || 0) + q);
          add(l, c.date, c.created, -q, "out", "Challan " + (c.no || "") + ", " + (c.custName || ""), [
            "challans",
            c.id
          ]);
          if (c.returned)
            add(l, c.returned, c.backAt || "~", q, "back", "Came back, challan " + (c.no || ""), ["challans", c.id]);
        });
      });
      S.invoices.forEach(function (b) {
        if (!isBill(b)) return;
        var want = {},
          s = sent[b.id] || {};
        (b.items || []).forEach(function (l) {
          var i = ix.of(l);
          if (i) want[i.id] = r2((want[i.id] || 0) + num(l.qty));
        });
        Object.keys(want).forEach(function (id) {
          add(
            { itemId: id },
            b.date,
            b.made,
            -Math.max(0, r2(want[id] - (s[id] || 0))),
            "out",
            (b.docType === "BILL OF SUPPLY" ? "Bill " : "Invoice ") + (b.no || "") + ", " + (b.custName || ""),
            ["invoices", b.id]
          );
        });
      });
      S.creditnotes.forEach(function (c) {
        if (c.back)
          (c.items || []).forEach(function (l) {
            add(l, c.date, c.created, num(l.qty), "back", "Came back, credit note " + (c.no || ""), [
              "creditnotes",
              c.id
            ]);
          });
      });
      S.visits.forEach(function (v) {
        if (v.status === "Done")
          (v.items || []).forEach(function (l) {
            add(l, v.date, v.created, -num(l.qty), "out", "Used on visit " + (v.no || "") + ", " + (v.custName || ""), [
              "visits",
              v.id
            ]);
          });
      });
      /* the price paid last, for the value of the stock */
      var cost = {};
      S.purchases
        .slice()
        .sort(function (a, b) {
          return (a.date || "").localeCompare(b.date || "");
        })
        .forEach(function (p) {
          (p.items || []).forEach(function (l) {
            var i = ix.of(l);
            if (i && num(l.rate) > 0) cost[i.id] = num(l.rate);
          });
        });
      var out = {},
        list = [];
      S.items.forEach(function (i) {
        if (!forStock(i)) return;
        var set = byId(S.stock, i.id) || {},
          mv = (M[i.id] || []).sort(function (a, b) {
            return a.d.localeCompare(b.d) || a.at.localeCompare(b.at);
          }),
          from = -1,
          start = "";
        /* start at the last count. Without a count: at the first purchase, or the first time something was added. */
        mv.forEach(function (m, n) {
          if (m.k === "count") {
            from = n;
            start = m.d;
          }
        });
        if (from < 0)
          from = mv.findIndex(function (m) {
            return m.k === "buy" || m.k === "add";
          });
        var q = 0;
        mv.forEach(function (m, n) {
          m.on = from >= 0 && n >= from;
          if (m.on) q = m.k === "count" ? m.q : r2(q + m.q);
          m.bal = m.on ? q : null;
        });
        var x = {
          i: i,
          id: i.id,
          known: from >= 0,
          qty: from >= 0 ? q : null,
          counted: start,
          moves: mv,
          min: set.min == null || set.min === "" ? null : num(set.min),
          lastCost: cost[i.id] || 0,
          cost: num(set.cost) || cost[i.id] || 0
        };
        x.s = !x.known
          ? "Not counted"
          : x.qty < 0
            ? "Count again"
            : x.min != null && x.qty <= x.min
              ? x.qty > 0
                ? "Low"
                : "Out of stock"
              : x.qty === 0
                ? "None left"
                : "OK";
        x.low = x.known && (x.qty < 0 || (x.min != null && x.qty <= x.min));
        x.value = x.known && x.qty > 0 ? r2(x.qty * x.cost) : 0;
        out[i.id] = x;
        list.push(x);
      });
      return {
        of: out,
        list: list,
        value: list.reduce(function (s, x) {
          return r2(s + x.value);
        }, 0),
        known: list.filter(function (x) {
          return x.known;
        }),
        low: list
          .filter(function (x) {
            return x.low;
          })
          .sort(function (a, b) {
            return a.qty - b.qty;
          }),
        noCost: list.filter(function (x) {
          return x.known && x.qty > 0 && !x.cost;
        })
      };
    });
  }

  /* ===== a ready text for the customer ===== */
  function tcase(n) {
    return String(n || "")
      .toLowerCase()
      .split(/\s+/)
      .map(function (w) {
        return w.length === 1 ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(" ");
  }
  function dayText(s) {
    var d = parse(s);
    return d.getDate() + " " + MON[d.getMonth()] + " " + d.getFullYear();
  }
  /* the first mobile number in a text, the way WhatsApp wants it */
  function waNumber(s) {
    var m = /(^|\D)(?:\+?91[\s-]*|0)?([6-9]\d{4})[\s-]?(\d{5})(?!\d)/.exec(String(s || ""));
    return m ? "91" + m[2] + m[3] : "";
  }
  /* asks for the payment of an invoice, or about a quotation */
  function askText(i) {
    var b = once("biz", biz),
      quote = i.docType === "QUOTATION",
      p = quote ? null : payInfo(i),
      when = i.date ? " dated " + dayText(i.date) : "",
      what =
        i.docType === "PROFORMA INVOICE" ? "Proforma invoice " : i.docType === "BILL OF SUPPLY" ? "Bill " : "Invoice ";
    return (
      "Dear " +
      (i.custName || "Customer") +
      ",\n" +
      (quote
        ? "We sent you our quotation " +
          (i.no || "") +
          when +
          " for " +
          money(grandOf(i)) +
          ". May we go ahead? If you have a question, please tell us."
        : "This is a friendly reminder. " +
          what +
          (i.no || "") +
          when +
          " is for " +
          money(p.g) +
          ". " +
          (p.paid ? "We received " + money(p.paid) + ", thank you. " : "") +
          "The balance is " +
          money(p.left) +
          ". Please arrange the payment.") +
      "\n\nThank you\n" +
      tcase(b.name) +
      (b.phone ? "\n" + b.phone : "")
    );
  }

  /* ===== everything that falls due ===== */
  function leadStatus(l) {
    if (l.stage === "Won") return ["Won", "ok", null];
    if (l.stage === "Lost") return ["Closed", "", null];
    if (!l.followup) return ["Set a date", "info", null];
    var d = diffDays(parse(l.followup), today());
    return d < 0 ? ["Overdue", "bad", d] : d <= 2 ? ["Due soon", "warn", d] : ["On track", "ok", d];
  }
  function isOpen(l) {
    return l.stage !== "Won" && l.stage !== "Lost";
  }
  function amcInfo(a) {
    if (!a.last || !a.every) return { next: null, days: null, label: "Set dates", cls: "info" };
    var next = addMonths(parse(a.last), a.every),
      d = diffDays(next, today());
    return {
      next: next,
      days: d,
      label: d < 0 ? "Overdue" : d <= 14 ? "Due soon" : "OK",
      cls: d < 0 ? "bad" : d <= 14 ? "warn" : "ok"
    };
  }
  /* what is chosen on the Settings page: the day of the weekly review (0 is Sunday), and how many days before the end of a warranty to remind */
  function mailSet() {
    var m = S.mails || {};
    return { day: m.day == null || m.day === "" ? 1 : num(m.day), before: num(m.before) || 30 };
  }
  /* when each warranty ends. A certificate with several end dates gives one line for each date. */
  function warrantyEnds() {
    var out = [];
    S.warranties.forEach(function (w) {
      var by = {},
        ok = (byId(S.reminders, w.id) || {}).done || "";
      (w.items || []).forEach(function (i) {
        if (i.to && (i.desc || "").trim()) (by[i.to] = by[i.to] || []).push(i);
      });
      Object.keys(by).forEach(function (to) {
        out.push({ w: w, to: to, d: diffDays(parse(to), today()), items: by[to], done: !!ok && ok >= to });
      });
    });
    return out.sort(function (a, b) {
      return a.to.localeCompare(b.to);
    });
  }
  /* a reminder saved on an invoice or a quotation. due: the day that has come, next: the day that is still to come.
   It is over when the invoice is paid, or when the quotation has an invoice or was not taken. */
  function remindInfo(r) {
    var i = byId(S.invoices, r.id);
    if (!i || !r.date) return null;
    var quote = i.docType === "QUOTATION",
      p = quote ? null : payInfo(i),
      ev = num(r.every),
      t = iso(today()),
      due = "",
      next = r.date,
      n = 0,
      at = function (k) {
        return iso(ev === 30 ? addMonths(parse(r.date), k) : addDays(parse(r.date), k * ev));
      };
    if (r.date <= t) {
      due = r.date;
      next = "";
      if (ev) {
        while (n < 2000 && at(n + 1) <= t) n++;
        due = at(n);
        next = at(n + 1);
      }
    }
    return {
      r: r,
      i: i,
      quote: quote,
      open: quote ? quoteOpen(i) : p.left > 0.5 && !(i.docType === "PROFORMA INVOICE" && usedQuotes()[i.id]),
      left: quote ? grandOf(i) : p.left,
      p: p,
      due: due,
      next: next,
      age: diffDays(today(), parse(i.date || t))
    };
  }
  function reminders() {
    return S.reminders
      .map(function (r) {
        return r.date ? remindInfo(r) : null;
      })
      .filter(function (x) {
        return x && x.open;
      })
      .sort(function (a, b) {
        return (a.due || a.next).localeCompare(b.due || b.next);
      });
  }
  /* kind of record, its id, days (below zero is late), name, what it is, colour */
  function dueList() {
    var out = [],
      put = function (k, id, d, t, sub, c) {
        out.push({ k: k, id: id, d: d, t: t, sub: sub, c: c });
      };
    reminders().forEach(function (x) {
      if (x.due)
        put(
          "reminders",
          x.i.id,
          diffDays(parse(x.due), today()),
          x.i.custName || "Customer",
          "Reminder, " +
            (x.i.no || "") +
            ", " +
            money(x.left) +
            (x.quote ? " quoted" : " pending") +
            (x.r.note ? ". " + x.r.note : ""),
          "warn"
        );
    });
    S.leads.forEach(function (l) {
      var s = leadStatus(l);
      if (s[0] === "Overdue" || s[0] === "Due soon")
        put(
          "leads",
          l.id,
          s[2],
          l.name || l.company || "Unnamed lead",
          "Lead" + (l.company && l.name ? ", " + l.company : ""),
          s[1]
        );
    });
    S.visits.forEach(function (v) {
      if (v.status === "Done" || !v.date) return;
      var d = diffDays(parse(v.date), today());
      if (d <= 2)
        put(
          "visits",
          v.id,
          d,
          v.custName || "Customer",
          "Visit, " + [v.kind, v.tech].filter(Boolean).join(", "),
          d < 0 ? "bad" : "warn"
        );
    });
    S.amc.forEach(function (a) {
      var i = amcInfo(a);
      if (i.label === "Overdue" || i.label === "Due soon")
        put(
          "amc",
          a.id,
          i.days,
          a.client || "Unnamed client",
          "AMC service, " + (a.equipment || "").toLowerCase(),
          i.cls
        );
    });
    S.warranties.forEach(function (w) {
      if (!w.nextInspection) return;
      var d = diffDays(parse(w.nextInspection), today());
      if (d <= 14 && d > -60)
        put(
          "warranties",
          w.id,
          d,
          w.custName || "Customer",
          "Yearly inspection, certificate " + (w.certNo || ""),
          d < 0 ? "bad" : "warn"
        );
    });
    warrantyEnds().forEach(function (x) {
      if (!x.done && x.d <= mailSet().before && x.d >= -15)
        put(
          "ends",
          x.w.id,
          x.d,
          x.w.custName || "Customer",
          (x.d < 0 ? "Warranty ended " : "Warranty ends ") + fmtDate(x.to) + ", certificate " + (x.w.certNo || ""),
          x.d < 0 ? "bad" : "warn"
        );
    });
    return out.sort(function (a, b) {
      return a.d - b.d;
    });
  }

  /* ==========================================================
   PART 8. RECORDS
   The lists of records, document numbers, what needs attention
   ========================================================== */
  /* ===== state ===== */
  var COLS = [
    "leads",
    "amc",
    "tools",
    "steps",
    "customers",
    "invoices",
    "warranties",
    "mous",
    "itc",
    "items",
    "receipts",
    "creditnotes",
    "challans",
    "purchases",
    "expenses",
    "visits",
    "stockmoves",
    "stock",
    "reminders",
    "letters",
    "sent",
    "versions",
    "eways",
    /* version 9. work: the records of all new tools, people: the names of the team */
    "work",
    "people"
  ];
  /* settings: company details, mails: the automatic mails, texts: ready texts for mails, head: the letterhead,
     docs: numbers and terms, sign: signature and seal */
  var S = { settings: {}, mails: {}, texts: {}, head: {}, docs: {}, sign: {}, desk: {}, desk9: {} };
  COLS.forEach(function (n) {
    S[n] = [];
  });
  var db = null,
    dl = null,
    canWrite = true,
    ready = {},
    VS = {
      leadFilter: "Open",
      leadQ: "",
      toolsMode: "tools",
      billTab: "docs",
      billFilter: "All",
      gstMonth: "",
      custQ: "",
      itemQ: "",
      itemKind: "All",
      priceEdit: false,
      cashTab: "months",
      cashQ: "",
      range: "12",
      month: "",
      spendTab: "buy",
      buyFilter: "All",
      stockFilter: "All",
      visitFilter: "All"
    };
  function clone(o) {
    return JSON.parse(JSON.stringify(o));
  }
  function who() {
    var y = window.JF_SYNC;
    return y ? y.state().email || "" : "";
  }
  function stamp() {
    return new Date().toISOString();
  }
  /* the record without its id, the way it is saved */
  function bare(o, x) {
    var r = Object.assign({}, o, x);
    delete r.id;
    return r;
  }

  /* ===== document numbers ===== */
  var SHELF = { "CREDIT NOTE": "creditnotes", "DELIVERY CHALLAN": "challans", "E-WAY CHALLAN": "eways", "SERVICE REPORT": "visits" };
  function sameKind(type) {
    return SHELF[type]
      ? S[SHELF[type]]
      : S.invoices.filter(function (i) {
          return (i.docType || "TAX INVOICE") === type;
        });
  }
  /* the next number: one more than the highest in the app, or than the last one used before the app (Settings, Numbers and terms) */
  function nextFor(type) {
    var s = docSet(),
      last = type === "TAX INVOICE" ? s.lastInv : type === "QUOTATION" ? s.lastQuote : "";
    return nextNo(sameKind(type).concat(last ? [{ no: String(last) }] : []), "no", SERIES[type] || "JF/1");
  }
  function sameNo(type, no, exceptId) {
    var n = String(no || "")
      .trim()
      .toLowerCase();
    return sameKind(type).some(function (i) {
      return (
        i.id !== exceptId &&
        String(i.no || "")
          .trim()
          .toLowerCase() === n
      );
    });
  }

  /* ===== payments, credit notes and challans of one invoice ===== */
  var PAYLOOK = {
    Paid: "ok",
    "Part paid": "warn",
    "Refund due": "warn",
    Cancelled: "",
    Unpaid: "bad",
    "To pay": "bad"
  };
  function payPill(i) {
    var s = payInfo(i).s;
    return pill(s, PAYLOOK[s]);
  }
  /* document numbers in the right order: JF/9 comes before JF/10 */
  var RULER = new Intl.Collator("en", { numeric: true });
  function noUp(a, b) {
    return RULER.compare(String(a == null ? "" : a), String(b == null ? "" : b));
  }
  function dateUp(a, b) {
    return (a.date || "").localeCompare(b.date || "");
  }
  function receiptsOf(id) {
    return S.receipts
      .filter(function (r) {
        return r.invoiceId === id;
      })
      .sort(dateUp);
  }
  function creditsOf(id) {
    return S.creditnotes
      .filter(function (c) {
        return c.invoiceId === id;
      })
      .sort(dateUp);
  }
  function challansOf(i) {
    return S.challans
      .filter(function (c) {
        if (i.docType === "QUOTATION") return c.quoteId === i.id;
        var b = challanBill(c);
        return !!b && b.id === i.id;
      })
      .sort(dateUp);
  }
  function oldPaid() {
    return S.invoices.filter(function (i) {
      return isBill(i) && payInfo(i).old && payInfo(i).s === "Paid" && grandOf(i) > 0;
    });
  }
  /* one line about the money: Received 20,000 of 29,500. Balance 9,500. */
  function balanceText(p) {
    return p.over
      ? "Received " + money(p.paid) + ", " + money(p.over) + " to pay back"
      : p.left > 0.5 && (p.paid || p.cn)
        ? "Received " +
          money(p.paid) +
          " of " +
          money(p.g) +
          (p.cn ? " (after credit note)" : "") +
          ". Balance " +
          money(p.left)
        : p.cn
          ? "Credit note " + money(p.cn)
          : "";
  }

  function longDate(s) {
    return parse(s).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }
  function collected(from, to) {
    var g = 0,
      c = 0;
    S.invoices.forEach(function (i) {
      if (!isBill(i) || !i.date) return;
      var m = i.date.slice(0, 7);
      if ((from && m < from) || (to && m > to)) return;
      var p = payInfo(i);
      g += p.g;
      c += p.g - p.left;
    });
    return g > 0 ? { pct: Math.round((c / g) * 100), got: c, of: g } : null;
  }

  /* ===== what needs attention: the list comes from the shared sums, here each line gets its icon and what a tap opens ===== */
  var DUE = {
    reminders: [
      "alarm-clock",
      "invoices",
      function (r) {
        remindSheet(r);
      }
    ],
    leads: [
      "phone-incoming",
      "leads",
      function (r) {
        leadSheet(r);
      }
    ],
    amc: [
      "calendar-clock",
      "amc",
      function (r) {
        amcSheet(r);
      }
    ],
    warranties: [
      "shield-check",
      "warranties",
      function (r) {
        warrantySheet(r);
      }
    ],
    ends: [
      "shield-alert",
      "warranties",
      function (r) {
        endSheet(r);
      }
    ],
    visits: [
      "hard-hat",
      "visits",
      function (r) {
        visitSheet(r);
      }
    ]
  };
  function followUps() {
    return dueList().map(function (x) {
      var D = DUE[x.k];
      return Object.assign(x, {
        icon: D[0],
        go: function () {
          var r = byId(S[D[1]], x.id);
          if (r) D[2](r);
        }
      });
    });
  }

  /* ==========================================================
   PART 9. BUTTONS, BOXES AND PAGES THAT SLIDE UP
   Small building blocks used everywhere
   ========================================================== */
  /* ===== UI helpers ===== */
  var ICON = {
    "file-pen-line":
      "<path d='M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z'/><path d='M14.487 7.858A1 1 0 0 1 14 7V2'/><path d='M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516'/><path d='M8 18h1'/>",
    "file-clock":
      "<path d='M14 2v5a1 1 0 0 0 1 1h5'/><path d='M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4.512'/><path d='M7 15.5v1.7l1 .625'/><circle cx='7' cy='17' r='5'/>",
    "receipt-indian-rupee":
      "<path d='M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z'/><path d='M8 11h8'/><path d='M8 7h8'/><path d='M9 7a4 4 0 0 1 0 8H8l3 2'/>",
    "calculator":
      "<rect width='16' height='20' x='4' y='2' rx='2'/><line x1='8' x2='16' y1='6' y2='6'/><line x1='16' x2='16' y1='14' y2='18'/><path d='M16 10h.01'/><path d='M12 10h.01'/><path d='M8 10h.01'/><path d='M12 14h.01'/><path d='M8 14h.01'/><path d='M12 18h.01'/><path d='M8 18h.01'/>",
    "hand-coins":
      "<path d='M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17'/><path d='m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9'/><path d='m2 16 6 6'/><circle cx='16' cy='9' r='2.9'/><circle cx='6' cy='5' r='3'/>",
    "badge-indian-rupee":
      "<path d='M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76'/><path d='M8 8h8'/><path d='M8 12h8'/><path d='m13 17-5-1h1a4 4 0 0 0 0-8'/>",
    "piggy-bank":
      "<path d='M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z'/><path d='M16 10h.01'/><path d='M2 8v1a2 2 0 0 0 2 2h1'/>",
    "package-check":
      "<path d='M12 22V12'/><path d='m16 17 2 2 4-4'/><path d='M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753'/><path d='M3.29 7 12 12l8.71-5'/><path d='m7.5 4.27 8.997 5.148'/>",
    "repeat":
      "<path d='m17 2 4 4-4 4'/><path d='M3 11v-1a4 4 0 0 1 4-4h14'/><path d='m7 22-4-4 4-4'/><path d='M21 13v1a4 4 0 0 1-4 4H3'/>",
    "megaphone":
      "<path d='M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z'/><path d='M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14'/><path d='M8 6v8'/>",
    "badge-percent":
      "<path d='M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76'/><path d='m15 9-6 6'/><path d='M9 9h.01'/><path d='M15 15h.01'/>",
    "factory":
      "<path d='M12 16h.01'/><path d='M16 16h.01'/><path d='M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z'/><path d='M8 16h.01'/>",
    "message-circle-question-mark":
      "<path d='M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719'/><path d='M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5'/><path d='M12 17h.01'/>",
    "clipboard-list":
      "<rect width='8' height='4' x='8' y='2' rx='1' ry='1'/><path d='M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2'/><path d='M12 11h4'/><path d='M12 16h4'/><path d='M8 11h.01'/><path d='M8 16h.01'/>",
    "shopping-bag":
      "<path d='M16 10a4 4 0 0 1-8 0'/><path d='M3.103 6.034h17.794'/><path d='M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z'/>",
    "banknote-arrow-up":
      "<path d='M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5'/><path d='M18 12h.01'/><path d='M19 22v-6'/><path d='m22 19-3-3-3 3'/><path d='M6 12h.01'/><circle cx='12' cy='12' r='2'/>",
    "package-x":
      "<path d='M12 22V12'/><path d='m16.5 14.5 5 5'/><path d='m16.5 19.5 5-5'/><path d='M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074'/><path d='M3.29 7 12 12l8.71-5'/><path d='m7.5 4.27 8.997 5.148'/>",
    "tags":
      "<path d='M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z'/><path d='M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193'/><circle cx='10.5' cy='6.5' r='.5' fill='currentColor'/>",
    "warehouse":
      "<path d='M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11'/><path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z'/><path d='M6 13h12'/><path d='M6 17h12'/>",
    "arrow-left-right":
      "<path d='M8 3 4 7l4 4'/><path d='M4 7h16'/><path d='m16 21 4-4-4-4'/><path d='M20 17H4'/>",
    "barcode":
      "<path d='M3 5v14'/><path d='M8 5v14'/><path d='M12 5v14'/><path d='M17 5v14'/><path d='M21 5v14'/>",
    "network":
      "<rect x='16' y='16' width='6' height='6' rx='1'/><rect x='2' y='16' width='6' height='6' rx='1'/><rect x='9' y='2' width='6' height='6' rx='1'/><path d='M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3'/><path d='M12 12V8'/>",
    "hammer":
      "<path d='m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9'/><path d='m18 15 4-4'/><path d='m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5'/>",
    "badge-check":
      "<path d='M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76'/><path d='m16 9-5.5 5.5L8 12'/>",
    "banknote-arrow-down":
      "<path d='M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5'/><path d='m16 19 3 3 3-3'/><path d='M18 12h.01'/><path d='M19 16v6'/><path d='M6 12h.01'/><circle cx='12' cy='12' r='2'/>",
    "chart-line":
      "<path d='M3 3v16a2 2 0 0 0 2 2h16'/><path d='m19 9-5 5-4-4-3 3'/>",
    "pen-line":
      "<path d='M13 21h8'/><path d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z'/>",
    "drill":
      "<path d='M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z'/><path d='M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8'/><path d='M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3'/><path d='M18 6h4'/><path d='m5 10-2 8'/><path d='m7 18 2-8'/>",
    "percent":
      "<line x1='19' x2='5' y1='5' y2='19'/><circle cx='6.5' cy='6.5' r='2.5'/><circle cx='17.5' cy='17.5' r='2.5'/>",
    "chart-pie":
      "<path d='M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z'/><path d='M21.21 15.89A10 10 0 1 1 8 2.83'/>",
    "calendar-range":
      "<rect x='3' y='3' width='18' height='18' rx='2'/><path d='M16 2v3'/><path d='M3 9h18'/><path d='M8 2v3'/><path d='M17 13h-6'/><path d='M13 17H7'/><path d='M7 13h.01'/><path d='M17 17h.01'/>",
    "book-open":
      "<path d='M12 5v16'/><path d='M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z'/>",
    "notebook-pen":
      "<path d='M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4'/><path d='M2 6h4'/><path d='M2 10h4'/><path d='M2 14h4'/><path d='M2 18h4'/><path d='M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z'/>",
    "scale":
      "<path d='M12 3v18'/><path d='m19 8 3 8a5 5 0 0 1-6 0zV7'/><path d='M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1'/><path d='m5 8 3 8a5 5 0 0 1-6 0zV7'/><path d='M7 21h10'/>",
    "search-check":
      "<path d='m8 11 2 2 4-4'/><circle cx='11' cy='11' r='8'/><path d='m21 21-4.3-4.3'/>",
    "id-card":
      "<path d='M13 19a4 4 0 0 0-8 0'/><path d='M16 10h2'/><path d='M16 14h2'/><circle cx='9' cy='12' r='3'/><rect x='2' y='5' width='20' height='14' rx='2'/>",
    "user-check":
      "<path d='m16 11 2 2 4-4'/><path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/>",
    "tree-palm":
      "<path d='M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4'/><path d='M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3'/><path d='M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35'/><path d='M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14'/>",
    "star":
      "<path d='M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z'/>",
    "folder-kanban":
      "<path d='M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2'/><path d='M8 10v4'/><path d='M12 10v2'/><path d='M16 10v6'/>",
    "list-checks":
      "<path d='M13 5h8'/><path d='M13 12h8'/><path d='M13 19h8'/><path d='m3 17 2 2 4-4'/><path d='m3 7 2 2 4-4'/>",
    "timer":
      "<line x1='10' x2='14' y1='2' y2='2'/><line x1='12' x2='15' y1='14' y2='11'/><circle cx='12' cy='14' r='8'/>",
    "calendar-days":
      "<path d='M8 2v3'/><path d='M16 2v3'/><rect x='3' y='3' width='18' height='18' rx='2'/><path d='M3 9h18'/><path d='M8 13h.01'/><path d='M12 13h.01'/><path d='M16 13h.01'/><path d='M8 17h.01'/><path d='M12 17h.01'/><path d='M16 17h.01'/>",
    "bell-ring":
      "<path d='M10.268 21a2 2 0 0 0 3.464 0'/><path d='M22 8c0-2.3-.8-4.3-2-6'/><path d='M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326'/><path d='M4 2C2.8 3.7 2 5.7 2 8'/>",
    "headset":
      "<path d='M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z'/><path d='M21 16v2a4 4 0 0 1-4 4h-5'/>",
    "calendar-check":
      "<path d='M8 2v3'/><path d='M16 2v3'/><rect x='3' y='3' width='18' height='18' rx='2'/><path d='M3 9h18'/><path d='m9 15 2 2 4-4'/>",
    "car":
      "<path d='M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2'/><circle cx='7' cy='17' r='2'/><path d='M9 17h6'/><circle cx='17' cy='17' r='2'/>",
    "pin":
      "<path d='M12 17v5'/><path d='M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z'/>",
    "workflow":
      "<rect width='8' height='8' x='3' y='3' rx='2'/><path d='M7 11v4a2 2 0 0 0 2 2h4'/><rect width='8' height='8' x='13' y='13' rx='2'/>",
    "building-2":
      "<path d='M10 12h4'/><path d='M10 8h4'/><path d='M14 21v-3a2 2 0 0 0-4 0v3'/><path d='M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2'/><path d='M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16'/>",
    "chart-column":
      "<path d='M3 3v16a2 2 0 0 0 2 2h16'/><path d='M18 17V9'/><path d='M13 17V5'/><path d='M8 17v-3'/>",
    "users-round":
      "<path d='M14 21a6 6 0 0 0-12 0'/><path d='M22 17a6 6 0 0 0-6-6 4 4 0 1 0-3.2-6.4'/><circle cx='8' cy='11' r='4'/>",
    "git-branch":
      "<path d='M15 6a9 9 0 0 0-9 9V3'/><circle cx='18' cy='6' r='3'/><circle cx='6' cy='18' r='3'/>",
    "share-2":
      "<circle cx='18' cy='5' r='3'/><circle cx='6' cy='12' r='3'/><circle cx='18' cy='19' r='3'/><line x1='8.59' x2='15.42' y1='13.51' y2='17.49'/><line x1='15.41' x2='8.59' y1='6.51' y2='10.49'/>",
    "list-todo":
      "<path d='M13 5h8'/><path d='M13 12h8'/><path d='M13 19h8'/><path d='m3 17 2 2 4-4'/><rect x='3' y='4' width='6' height='6' rx='1'/>",
    "circle-question-mark":
      "<circle cx='12' cy='12' r='10'/><path d='M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5'/><path d='M12 17h.01'/>",
    "bug":
      "<path d='M12 20v-9'/><path d='M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z'/><path d='M14.12 3.88 16 2'/><path d='M21 21a4 4 0 0 0-3.81-4'/><path d='M21 5a4 4 0 0 1-3.55 3.97'/><path d='M22 13h-4'/><path d='M3 21a4 4 0 0 1 3.81-4'/><path d='M3 5a4 4 0 0 0 3.55 3.97'/><path d='M6 13H2'/><path d='m8 2 1.88 1.88'/><path d='M9 7.13V6a3 3 0 1 1 6 0v1.13'/>",
    "life-buoy":
      "<circle cx='12' cy='12' r='10'/><path d='m4.93 4.93 4.24 4.24'/><path d='m14.83 9.17 4.24-4.24'/><path d='m14.83 14.83 4.24 4.24'/><path d='m9.17 14.83-4.24 4.24'/><circle cx='12' cy='12' r='4'/>",
    "palette":
      "<path d='M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z'/><circle cx='13.5' cy='6.5' r='.5' fill='currentColor'/><circle cx='17.5' cy='10.5' r='.5' fill='currentColor'/><circle cx='6.5' cy='12.5' r='.5' fill='currentColor'/><circle cx='8.5' cy='7.5' r='.5' fill='currentColor'/>",
    "wifi-off":
      "<path d='M12 20h.01'/><path d='M8.5 16.429a5 5 0 0 1 7 0'/><path d='M5 12.859a10 10 0 0 1 5.17-2.69'/><path d='M19 12.859a10 10 0 0 0-2.007-1.523'/><path d='M2 8.82a15 15 0 0 1 4.177-2.643'/><path d='M22 8.82a15 15 0 0 0-11.288-3.764'/><path d='m2 2 20 20'/>",
    "user":
      "<path d='M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'/><circle cx='12' cy='7' r='4'/>",
    "file-down":
      "<path d='M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z'/><path d='M14 2v5a1 1 0 0 0 1 1h5'/><path d='M12 18v-6'/><path d='m9 15 3 3 3-3'/>",
    "replace":
      "<path d='M14 4a1 1 0 0 1 1-1'/><path d='M15 10a1 1 0 0 1-1-1'/><path d='M21 4a1 1 0 0 0-1-1'/><path d='M21 9a1 1 0 0 1-1 1'/><path d='m3 7 3 3 3-3'/><path d='M6 10V5a2 2 0 0 1 2-2h2'/><rect x='3' y='14' width='7' height='7' rx='1'/>",
    "contact":
      "<path d='M16 2v2'/><path d='M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2'/><path d='M8 2v2'/><circle cx='12' cy='10' r='3'/><rect x='3' y='3' width='18' height='18' rx='2'/>",
    "send":
      "<path d='M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z'/><path d='M20.7 3.3 9.34 14.66'/>",
    "maximize-2":
      "<path d='M15 3h6v6'/><path d='m21 3-7 7'/><path d='m3 21 7-7'/><path d='M9 21H3v-6'/>",
    "funnel":
      "<path d='M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z'/>",
    "folder-clock":
      "<path d='M17 15.5v1.7l1 .625'/><path d='M8.512 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.516'/><circle cx='17' cy='17' r='5'/>",
    "sliders-horizontal":
      "<path d='M10 5H3'/><path d='M12 19H3'/><path d='M14 3v4'/><path d='M16 17v4'/><path d='M21 12h-9'/><path d='M21 19h-5'/><path d='M21 5h-7'/><path d='M8 10v4'/><path d='M8 12H3'/>",
    "type":
      "<path d='M12 4v16'/><path d='M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2'/><path d='M9 20h6'/>",
    "square-pen":
      "<path d='M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7'/><path d='M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z'/>",
    "building": "<rect x='5' y='3' width='14' height='18' rx='2'/><path d='M9 7h2'/><path d='M13 7h2'/><path d='M9 11h2'/><path d='M13 11h2'/><path d='M10 21v-5h4v5'/>",
    "list": "<path d='M8 6h13'/><path d='M8 12h13'/><path d='M8 18h13'/><path d='M3 6h.01'/><path d='M3 12h.01'/><path d='M3 18h.01'/>",
    "moon": "<path d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'/>",
    "sun": "<circle cx='12' cy='12' r='4'/><path d='M12 2v2'/><path d='M12 20v2'/><path d='m4.93 4.93 1.41 1.41'/><path d='m17.66 17.66 1.41 1.41'/><path d='M2 12h2'/><path d='M20 12h2'/><path d='m6.34 17.66-1.41 1.41'/><path d='m19.07 4.93-1.41 1.41'/>",
    "minus": "<path d='M5 12h14'/>",
    "camera": "<path d='M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z'/><circle cx='12' cy='13' r='3'/>",
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    house:
      '<path d="M3 10.500 12 3l9 7.500V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>',
    pen:
      '<path d="M3 20c2.500 0 3.500-1.500 5-5s3-9 5-9 1 6-1 9 1 3 3 0 2 3 3 3 2-1 3-1"/>',
    heading: '<path d="M6 4v16"/><path d="M18 4v16"/><path d="M6 12h12"/>',
    "alarm-clock":
      '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M6.38 18.7 4 21"/><path d="M17.64 18.67 20 21"/>',
    archive:
      '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    "archive-restore":
      '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',
    "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    banknote:
      '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    boxes:
      '<path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"/><path d="m7 16.5-4.74-2.85"/><path d="m7 16.5 5-3"/><path d="M7 16.5v5.17"/><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"/><path d="m17 16.5-5-3"/><path d="m17 16.5 4.74-2.85"/><path d="M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"/><path d="M12 8 7.26 5.15"/><path d="m12 8 4.74-2.85"/><path d="M12 13.5V8"/>',
    calendar:
      '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    "calendar-clock":
      '<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><path d="M17.5 17.5 16 16.3V14"/><circle cx="16" cy="16" r="6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "chevron-up": '<path d="m18 15-6-6-6 6"/>',
    "circle-alert":
      '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    "clipboard-check":
      '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    "cloud-off":
      '<path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193"/><path d="M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07"/>',
    cog: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M12 2v2"/><path d="M12 22v-2"/><path d="m17 20.66-1-1.73"/><path d="M11 10.27 7 3.34"/><path d="m20.66 17-1.73-1"/><path d="m3.34 7 1.73 1"/><path d="M14 12h8"/><path d="M2 12h2"/><path d="m20.66 7-1.73 1"/><path d="m3.34 17 1.73-1"/><path d="m17 3.34-1 1.73"/><path d="m11 13.73-4 6.93"/>',
    coins:
      '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    download:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    ellipsis: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    "ellipsis-vertical": '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>',
    "external-link":
      '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    "file-minus":
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/>',
    "file-spreadsheet":
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>',
    "file-text":
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    folder:
      '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    "folder-open":
      '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
    handshake:
      '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
    "hard-hat":
      '<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/>',
    history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    image:
      '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    "indian-rupee":
      '<path d="M6 3h12"/><path d="M6 8h12"/><path d="m6 13 8.5 8"/><path d="M6 13h3"/><path d="M9 13c6.667 0 6.667-10 0-10"/>',
    landmark:
      '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    layers:
      '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    "layout-dashboard":
      '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    "layout-grid":
      '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    "log-in":
      '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/>',
    "log-out":
      '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    "monitor-down":
      '<path d="M12 13V7"/><path d="m15 10-3 3-3-3"/><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M12 17v4"/><path d="M8 21h8"/>',
    package:
      '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
    "package-plus":
      '<path d="M16 16h6"/><path d="M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/>',
    paperclip:
      '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    pencil:
      '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    "phone-incoming":
      '<polyline points="16 2 16 8 22 8"/><line x1="22" x2="16" y1="2" y2="8"/><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    printer:
      '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    "receipt-text":
      '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M14 8H8"/><path d="M16 12H8"/><path d="M13 16H8"/>',
    "refresh-cw":
      '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    "rotate-ccw": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    "scroll-text":
      '<path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    settings:
      '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    share:
      '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/>',
    "shield-alert":
      '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    "shield-check":
      '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    "shopping-cart":
      '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    sparkles:
      '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    "square-plus": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="M12 8v8"/>',
    stamp:
      '<path d="M5 22h14"/><path d="M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z"/><path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-3-3c-1.66 0-3 1-3 3s1 2 1 3.5V13"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    "trash-2":
      '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    "trending-up": '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    truck:
      '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    "undo-2": '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
    upload:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    "user-plus":
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
    users:
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    wallet:
      '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    wrench:
      '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    whatsapp:
      '<path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.200 14.800l-.4-.2-3 .8.8-2.900-.2-.4A8 8 0 0 1 12 4zm-3 3.500c-.3 0-.7.1-1 .5-.4.500-1 1.300-1 2.600 0 1.400 1 2.700 1.200 2.900.2.200 2 3.200 5 4.300 2.500.9 3 .7 3.500.7.600-.1 1.800-.8 2-1.500.3-.7.3-1.300.2-1.500-.1-.1-.3-.2-.7-.4l-1.700-.8c-.3-.1-.5-.1-.7.2l-.8 1c-.1.200-.3.200-.6.100-.9-.4-1.700-.9-2.400-1.600-.6-.6-1.100-1.300-1.400-1.900-.1-.3 0-.4.200-.6l.5-.6.300-.5c.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.5-.6-.5H9z"/>'
  };
  function ic(n, c) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("class", "ic" + (c ? " " + c : ""));
    s.innerHTML = ICON[n] || "";
    return s;
  }
  function fld(l, el, note) {
    return h("label", { class: "fld" }, h("span", null, l), el, note ? h("small", null, note) : null);
  }
  function opts(list, sel) {
    return list.map(function (o) {
      var v = Array.isArray(o) ? o[0] : o,
        t = Array.isArray(o) ? o[1] : o;
      return h("option", { value: v, selected: String(v) === String(sel) }, t);
    });
  }
  function sel(list, v, id, label) {
    return h("select", { id: id, value: v == null ? "" : v, "aria-label": label }, opts(list, v));
  }
  function inp(id, type, v, ex) {
    return h("input", Object.assign({ id: id, type: type, value: v == null ? "" : v }, ex || {}));
  }
  function area(id, v, rows) {
    return h("textarea", { id: id, rows: rows || 3, value: v || "" });
  }
  function pill(t, c) {
    return h("span", { class: "pill " + (c || "") }, t);
  }
  function btn(label, icon, fn, cls) {
    var b = h(
      "button",
      {
        class: "btn " + (cls || ""),
        type: "button",
        onclick: function (e) {
          var r = fn(e);
          if (r && r.then) {
            b.disabled = true;
            var done = function () {
              b.disabled = false;
            };
            r.then(done, done);
          }
        }
      },
      icon ? ic(icon) : null,
      label
    );
    return b;
  }
  function actBtn(label, fn, cls) {
    return btn(label, null, fn, cls);
  }
  function iconBtn(icon, label, fn, cls) {
    return h(
      "button",
      { class: "ib " + (cls || ""), type: "button", "aria-label": label, title: label, onclick: fn },
      ic(icon)
    );
  }
  function delBtn(go, label) {
    var t0 = label || "Delete",
      b = h("button", { class: "btn danger", type: "button" }, t0),
      t;
    b.addEventListener("click", function () {
      if (b.dataset.arm) {
        clearTimeout(t);
        go();
        return;
      }
      b.dataset.arm = "1";
      b.textContent = "Tap again to " + t0.toLowerCase();
      t = setTimeout(function () {
        delete b.dataset.arm;
        b.textContent = t0;
      }, 3500);
    });
    return b;
  }
  function emptyMsg(k, load, txt) {
    return h("div", { class: "empty" }, ready[k] ? txt : "Loading");
  }
  function autoGrow(t) {
    t.style.height = "auto";
    t.style.height = Math.max(t.scrollHeight + 2, 46) + "px";
  }
  function bar() {
    return h("div", { class: "bar" }, Array.prototype.slice.call(arguments));
  }
  function secHd(t, right) {
    return h("div", { class: "sechd" }, h("h2", null, t), right || null);
  }
  /* a tray with choices. On a phone it can be wider than the screen, so the chosen one is moved into sight. */
  function inSight(el) {
    setTimeout(function () {
      var on = el.querySelector('[aria-pressed="true"]');
      if (on && el.scrollWidth > el.clientWidth) el.scrollLeft = on.offsetLeft - (el.clientWidth - on.offsetWidth) / 2;
    }, 0);
    return el;
  }
  function seg(list, cur, go, label) {
    return inSight(
      h(
        "div",
        { class: "seg", role: "group", "aria-label": label || "View" },
        list.map(function (x) {
          return h(
            "button",
            {
              type: "button",
              "aria-pressed": String(cur === x[0]),
              onclick: function () {
                go(x[0]);
              }
            },
            x[1]
          );
        })
      )
    );
  }
  function chipRow(list, cur, go) {
    return inSight(
      h(
        "div",
        { class: "chips" },
        list.map(function (x) {
          return h(
            "button",
            {
              class: "chip",
              type: "button",
              "aria-pressed": String(cur === x),
              onclick: function () {
                go(x);
              }
            },
            x
          );
        })
      )
    );
  }
  /* the pages of a long list: arrow, numbers, arrow. n rows, per page, the page that is open, and what to do with a tap */
  function pager(n, per, page, go) {
    var last = Math.ceil(n / per);
    if (last < 2) return null;
    page = Math.min(Math.max(1, page || 1), last);
    var out = [],
      was = 0,
      step = function (icon, label, to) {
        var b = h(
          "button",
          {
            class: "go",
            type: "button",
            "aria-label": label,
            onclick: function () {
              go(to);
            }
          },
          ic(icon)
        );
        b.disabled = to < 1 || to > last;
        return b;
      };
    /* on a phone: arrow, where you are, arrow. A swipe does the same */
    if (K.small9())
      return h(
        "nav",
        { class: "pager", "aria-label": "Pages of this list" },
        step("chevron-left", "Page before", page - 1),
        h(
          "span",
          null,
          per > 1 ? (page - 1) * per + 1 + " to " + Math.min(n, page * per) + " of " + n : "Page " + page + " of " + last,
          last < 9
            ? h(
                "i",
                null,
                Array.apply(null, Array(last)).map(function (x, i) {
                  return h("u", { class: i + 1 === page ? "on" : "" });
                })
              )
            : null
        ),
        step("chevron-right", "Next page", page + 1)
      );
    var one = function (x) {
        return h(
          "button",
          {
            type: "button",
            "aria-label": "Page " + x + " of " + last,
            "aria-current": x === page ? "page" : null,
            onclick: function () {
              go(x);
            }
          },
          String(x)
        );
      };
    [1, 2, 3, page - 1, page, page + 1, last - 2, last - 1, last]
      .filter(function (x) {
        return (
          x >= 1 &&
          x <= last &&
          (x === 1 || x === last || Math.abs(x - page) < 2 || (x < 4 && page < 3) || (x > last - 3 && page > last - 2))
        );
      })
      .filter(function (x, i, a) {
        return a.indexOf(x) === i;
      })
      .sort(function (a, b) {
        return a - b;
      })
      .forEach(function (x) {
        if (x - was === 2) out.push(one(x - 1));
        else if (x - was > 2) out.push(h("i", { "aria-hidden": "true" }, "\u2026"));
        out.push(one(x));
        was = x;
      });
    return h(
      "nav",
      { class: "pager", "aria-label": "Pages of this list" },
      step("chevron-left", "Page before", page - 1),
      out,
      step("chevron-right", "Next page", page + 1)
    );
  }
  /* cuts a long list into pages. key: where the open page is kept, what: a text that changes when the search or filter changes (then it starts at page 1 again) */
  function paged(rows, key, per, what, redraw, top) {
    var small = K.small9();
    per = Math.min(small ? 8 : per, (VS.per && VS.per[key]) || per);
    VS.lastPaged = { name: current, key: key, redraw: redraw };
    var P = VS.pages || (VS.pages = {}),
      x = P[key];
    if (!x || x.w !== what) x = P[key] = { w: what, n: 1 };
    var last = Math.max(1, Math.ceil(rows.length / per));
    if (x.n > last) x.n = last;
    var go = pager(rows.length, per, x.n, function (n) {
      x.n = n;
      redraw();
      if (top && !K.small9()) top.scrollIntoView({ block: "start" });
    });
    return {
      rows: rows.slice((x.n - 1) * per, x.n * per),
      bar: small ? h("div", { class: "pg9mark" }, go) : go
    };
  }
  /* list or cards. The choice stays on this device. */
  function viewOf(k, def) {
    return window.JF_SYNC.pref("view." + k) || def || "cards";
  }
  function viewSwitch(k, def, redraw) {
    var v = viewOf(k, def),
      b = function (x, icon, t) {
        return h(
          "button",
          {
            type: "button",
            "aria-pressed": String(v === x),
            "aria-label": t,
            title: t,
            onclick: function () {
              window.JF_SYNC.pref("view." + k, x);
              redraw();
            }
          },
          ic(icon)
        );
      };
    return h(
      "div",
      { class: "views", role: "group", "aria-label": "Show as" },
      b("list", "menu", "As a list"),
      b("cards", "layout-grid", "As cards")
    );
  }
  /* puts a list of parts into an element. Empty ones are left out. */
  function fill(el) {
    el.replaceChildren.apply(el, [].concat.apply([], Array.prototype.slice.call(arguments, 1)).filter(Boolean));
    return el;
  }
  /* a dark band with a few big numbers: title, number, small line below */
  function strip(list) {
    return h(
      "section",
      { class: "box dark strip" },
      list.map(function (x) {
        return h("div", null, h("span", null, x[0]), h("b", null, x[1]), h("small", null, x[2]));
      })
    );
  }
  /* a thin line that fills up: how much is paid */
  function prog(part) {
    return h("i", { class: "prog", style: "--w:" + Math.max(0, Math.min(100, Math.round(part * 100))) + "%" });
  }
  /* one line in a list: icon, name, small text, what stands at the right, what a tap does */
  function lineBtn(icon, t, sub, right, go) {
    return h(
      "li",
      null,
      h(
        "button",
        { type: "button", onclick: go },
        ic(icon),
        h("span", { class: "grow" }, h("b", null, t), sub ? h("small", null, sub) : null),
        right || null,
        ic("chevron-right")
      )
    );
  }
  /* a list cut into months, newest first: rows need a date */
  function byMonth(rows, line, total) {
    var out = [],
      m = null,
      ul;
    /* on a phone the tiles stand beside each other, whatever the month is. The date stands on each */
    if (K.small9()) return rows.length ? [h("ul", { class: "flist" }, rows.map(line))] : [];
    rows.forEach(function (r) {
      var k = (r.date || "").slice(0, 7);
      if (k !== m) {
        m = k;
        ul = h("ul", { class: "flist" });
        out.push(
          h(
            "section",
            { class: "box" },
            h(
              "div",
              { class: "boxhd" },
              h("h2", null, m ? monL(m) : "No date"),
              total ? h("b", { class: "num" }, total(m)) : null
            ),
            ul
          )
        );
      }
      ul.append(line(r));
    });
    return out;
  }
  /* opens a second page on top of a form. When it closes, the form behind it is drawn again. */
  function over(sheet, then) {
    if (sheet)
      sheet.onclose = function () {
        setTimeout(then, 30);
      };
    return sheet;
  }
  /* a search box: a short list follows every letter, a long one waits for a short pause in the typing */
  function typed(set, show) {
    var t = 0,
      slow = false,
      run = function () {
        var a = performance.now();
        show();
        slow = performance.now() - a > 60;
      };
    return function (e) {
      set(e.target.value);
      clearTimeout(t);
      if (slow) t = setTimeout(run, 180);
      else run();
    };
  }
  function custList(id) {
    return h(
      "datalist",
      { id: id },
      everyCustomer().map(function (c) {
        return h("option", { value: c.name || "" });
      })
    );
  }

  /* ===== sheets: they stack, survive the phone's back button, and warn before throwing away typing ===== */
  var stack = [],
    skipPop = 0,
    afterPop = [];
  function openSheet(title, content, o) {
    o = o === true ? { wide: true } : o || {};
    var s;
    $("#toast").hidden = true;
    if (o.swap && stack.length) {
      s = stack[stack.length - 1];
    } else {
      s = {};
      s.from = document.activeElement;
      s.el = h(
        "div",
        { class: "sheet" },
        (s.panel = h("div", { role: "dialog", "aria-modal": "true", tabindex: "-1" }))
      );
      s.el.addEventListener("mousedown", function (e) {
        s.down = e.target === s.el;
      });
      s.el.addEventListener("click", function (e) {
        if (e.target === s.el && s.down) tryClose();
      });
      document.body.append(s.el);
      stack.push(s);
      history.pushState({ s: stack.length }, "");
    }
    s.dirty = false;
    s.arm = false;
    s.panel.className = "panel" + (o.wide ? " wide" : "") + (o.cls ? " " + o.cls : "");
    s.panel.setAttribute("aria-label", title);
    s.body = h("div", { class: "body" }, content, o.rec ? K.byLine(o.rec, true) : null);
    if (o.guard !== false)
      ["input", "change"].forEach(function (n) {
        s.body.addEventListener(n, function (e) {
          if (!e.target.closest || !e.target.closest("[data-free]")) s.dirty = true;
        });
      });
    var seen = K.viewOf ? K.viewOf(s, o, title) : null;
    s.panel.replaceChildren(
      h(
        "header",
        null,
        h("h3", null, title),
        seen ? K.viewBtn(seen, "small top9") : null,
        h(
          "button",
          {
            class: "ib",
            type: "button",
            "aria-label": "Close",
            onclick: function () {
              tryClose();
            }
          },
          ic("x")
        )
      ),
      s.body,
      o.foot ? h("footer", null, seen && !s.panel.look9 && !K.hasView(o.foot) ? K.viewBtn(seen) : null, o.foot) : ""
    );
    if (!o.cls) swipeClose(s);
    document.documentElement.classList.add("lock");
    $("#frame").inert = true;
    $("#tabs").inert = true;
    stack.forEach(function (x) {
      x.el.inert = x !== s;
    });
    s.panel.focus({ preventScroll: true });
    return s;
  }
  function top1() {
    return stack[stack.length - 1];
  }
  function markDirty() {
    var s = top1();
    if (s) s.dirty = true;
  }
  /* a closed page slides away. From that moment it is only a picture: nothing in it can be pressed or found. */
  function leave(el) {
    if (calm() || !LOGIN) {
      el.remove();
      return;
    }
    el.className = "gone";
    el.inert = true;
    el.setAttribute("aria-hidden", "true");
    el.querySelectorAll("[id]").forEach(function (x) {
      x.removeAttribute("id");
    });
    setTimeout(function () {
      el.remove();
    }, 270);
  }
  function dropSheet() {
    var s = stack.pop();
    if (!s) return;
    leave(s.el);
    var t = top1();
    if (t) t.el.inert = false;
    else {
      document.documentElement.classList.remove("lock");
      $("#frame").inert = false;
      $("#tabs").inert = false;
      refreshCur();
    }
    if (s.from && s.from.isConnected && s.from.focus) s.from.focus({ preventScroll: true });
    if (s.onclose) s.onclose();
  }
  function closeSheet(then) {
    if (!stack.length) {
      if (then) then();
      return;
    }
    dropSheet();
    skipPop++;
    afterPop.push(typeof then === "function" ? then : null);
    history.back();
  }
  function mayClose(s) {
    if (!s.dirty || s.arm) return true;
    s.arm = true;
    toast("Not saved yet. Close again to discard your changes.", true);
    setTimeout(function () {
      s.arm = false;
    }, 4500);
    return false;
  }
  function tryClose() {
    var s = top1();
    if (s && mayClose(s)) closeSheet();
  }
  window.addEventListener("popstate", function () {
    if (skipPop) {
      skipPop--;
      var f = afterPop.shift();
      if (f) f();
      return;
    }
    var s = top1();
    if (!s) return;
    if (!LOGIN) {
      history.pushState({ s: stack.length }, "");
      return;
    }
    if (!mayClose(s)) {
      history.pushState({ s: stack.length }, "");
      return;
    }
    dropSheet();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && stack.length && LOGIN) {
      e.preventDefault();
      tryClose();
    }
  });
  /* leave an open sheet and go to a page. going: tells going forward from going back */
  var going = "";
  function nav(name) {
    if (!stack.length) {
      if (current === name) {
        window.scrollTo(0, 0);
        return;
      }
      going = name;
      location.hash = name;
      return;
    }
    while (stack.length) dropSheet();
    if (current === name) return;
    history.replaceState(null, "", location.pathname + location.search + "#" + name);
    show(name);
  }

  /* ==========================================================
   PART 10. LOGIN
   The login on the home page, guest login, locking, log out, and the counts on the home page
   ========================================================== */
  /* ===== login =====
   Until someone on the team has logged in, the home page shows only the login.
   Nothing else is put on the page, so nothing can be opened, read or changed. */
  var LOGIN = false,
    loginKey = "",
    mounted = false;

  /* what the login page says right now, and the buttons that help */
  /* the other ways in for the installed app. mail: with the permission to send mails */
  function appLogin(mail, dark) {
    var Y = window.JF_SYNC;
    return h(
      "div",
      { class: "stack" },
      h(
        "a",
        { class: "btn" + (dark ? " line big" : ""), id: "jfChrome", href: Y.chromePage(mail), target: "_blank", rel: "noopener" },
        ic("external-link"),
        mail ? "Allow through Chrome" : "Log in through Chrome"
      ),
      h(
        "p",
        { class: "sub" },
        "Use this when the Google window closes and nothing happens. Chrome opens, you choose your account there, and then you come back to this app."
      ),
      h(
        "button",
        {
          class: "link",
          type: "button",
          onclick: function () {
            Y.connectByRedirect(mail);
          }
        },
        "Open Google inside the app"
      ),
      Y.whyText() && /Error 400/.test(Y.whyText())
        ? h("p", { class: "sub" }, "For that button the owner adds this address once in Google Cloud, Clients, Authorised redirect URIs: " + Y.redirectUri())
        : null
    );
  }
  function loginParts() {
    var Y = window.JF_SYNC,
      s = Y.state(),
      msg = "",
      acts = [],
      alt = null;
    var go = function (t, off) {
      var b = btn(
        t,
        off ? null : "log-in",
        function () {
          connectNow();
        },
        "light big"
      );
      b.id = "jfIn";
      b.disabled = !!off;
      return b;
    };
    if (s.kind === "unset") msg = "Login is not set up. The Google login ID is missing at the top of index.html.";
    else if (s.wrongHost) {
      msg = "Google login works only at " + s.host + "/desk.";
      acts = [h("a", { class: "btn light big", href: "https://" + s.host + "/desk" }, "Open that address")];
    } else if (s.kind === "busy") acts = [go("Opening your records", true)];
    else if (s.kind === "bad" && s.noFile) {
      msg = noFileText(s);
      acts = [
        btn(
          "Try again",
          "refresh-cw",
          function () {
            return Y.syncNow();
          },
          "light big"
        ),
        btn(
          "Use another account",
          null,
          function () {
            connectNow(true);
          },
          "line"
        )
      ];
    } else if (s.kind === "bad") {
      msg = s.problem;
      acts = [
        /Log in again/.test(msg)
          ? go("Log in with Google")
          : btn(
              "Try again",
              "refresh-cw",
              function () {
                return Y.syncNow();
              },
              "light big"
            )
      ];
    } else if (s.offline) {
      msg = "You are offline. Connect to the internet to log in.";
      acts = [go("Log in with Google", true)];
    } else if (s.gsi === 0) acts = [go("Loading Google", true)];
    else {
      msg = Y.whyText();
      acts = [go("Log in with Google")];
    }
    /* the installed app: the Google window often cannot hand the login back to it, so Chrome does it */
    if (s.kind === "out" && Y.homeApp() && !s.offline) alt = appLogin(false, true);
    return [
      msg ? h("p", { class: "lockmsg", id: "jfMsg", role: "status" }, msg) : null,
      h("div", { class: "actions" }, acts),
      alt
    ];
  }

  /* installing works before the login too. Where the browser cannot do it by itself, the steps open here. */
  var instBox = null;
  function loginInstall() {
    if (instBox) return instBox;
    var open = false;
    instBox = h("div", { class: "instbox" });
    function draw() {
      var b = btn(
        "Install the app",
        PHONE ? "smartphone" : "monitor-down",
        function () {
          if (askInstall()) return;
          open = !open;
          draw();
        },
        "line wide"
      );
      b.id = "jfInstall";
      b.setAttribute("aria-expanded", String(open));
      instBox.replaceChildren(b, open ? installSteps() : "");
    }
    draw();
    return instBox;
  }

  /* guest login: only for checking. It is made once, so what was typed stays while the page redraws. */
  var guestBox = null;
  function guestLogin() {
    if (guestBox) return guestBox;
    var u = inp("g-user", "text", "", { autocomplete: "off", autocapitalize: "none", spellcheck: "false" }),
      p = inp("g-pass", "password", "", { autocomplete: "off" }),
      msg = h("p", { class: "lockmsg", role: "status", hidden: true }),
      open = false,
      box = h("div", { class: "gbox" });
    async function go(e) {
      if (e) e.preventDefault();
      var ok = false;
      msg.hidden = true;
      try {
        ok = await window.JF_SYNC.guestIn(u.value, p.value);
      } catch (x) {}
      if (ok) return;
      msg.textContent = "User name or password is not right. Check both and try again.";
      msg.hidden = false;
      p.value = "";
      p.focus();
    }
    function draw() {
      box.replaceChildren(
        open
          ? h(
              "form",
              { class: "stack", onsubmit: go, autocomplete: "off" },
              h(
                "p",
                { class: "sub" },
                "Guest login, for checking the app. It shows sample records, not your company data."
              ),
              fld("User name", u),
              fld("Password", p),
              msg,
              h("button", { class: "btn line big", type: "submit", id: "jfGuestIn" }, "Open as guest")
            )
          : h(
              "button",
              {
                class: "link",
                type: "button",
                id: "jfGuest",
                onclick: function () {
                  open = true;
                  draw();
                  u.focus();
                }
              },
              "Guest login"
            )
      );
    }
    draw();
    guestBox = box;
    return box;
  }

  function drawLogin() {
    var s = window.JF_SYNC.state(),
      had = document.activeElement && document.activeElement.id === "jfIn",
      was = document.activeElement,
      note = stack.length
        ? "The form you were filling in is still there. Log in to go on."
        : s.waiting
          ? (s.waiting === 1
              ? "1 new entry on this device is safe. It goes"
              : s.waiting + " new entries on this device are safe. They go") + " to Google Drive after you log in."
          : "";
    $("#login").replaceChildren(
      h(
        "div",
        { class: "lpage" },
        h("img", { src: LOGO, alt: "J Fire Safety System", width: "280", height: "147" }),
        h("h1", null, "J Fire Desk"),
        h(
          "section",
          { class: "box dark", "aria-label": "Log in" },
          h("div", { class: "boxhd" }, h("h2", null, "Log in"), h("span", { class: "lockic" }, ic("lock"))),
          h("p", { class: "sub" }, "Quotations, invoices, stock, visits and the cash dashboard open after login."),
          note ? h("p", { class: "sub" }, note) : null,
          loginParts(),
          s.guestOn ? guestLogin() : null
        ),
        h("p", { class: "tiny" }, "Your company records open only for people added by the owner."),
        installed() ? null : loginInstall(),
        h("p", { class: "tiny made" }, "J Fire Desk, " + window.JF_VERSION, h("br"), madeBy())
      )
    );
    var b = $("#jfIn");
    if (had && b && !b.disabled) b.focus();
    else if (guestBox && was && guestBox.contains(was)) was.focus();
  }

  function openApp() {
    if (!mounted) {
      mounted = true;
      mount();
      pullDown();
    }
    document.body.classList.remove("locked");
    $("#login").replaceChildren();
    if (stack.length) document.documentElement.classList.add("lock");
    paintDrive();
    show(location.hash.slice(1) || "home");
    doShortcut();
  }
  /* the login ran out, or someone logged out in another tab. A form with typing in it waits behind the login. */
  function lockApp() {
    if (
      !stack.some(function (x) {
        return x.dirty;
      })
    )
      while (stack.length) dropSheet();
    document.body.classList.add("locked");
    document.documentElement.classList.remove("lock");
    $("#main").replaceChildren();
    $("#toast").hidden = true;
    document.title = "J Fire Desk";
    badge(0);
    window.scrollTo(0, 0);
  }

  /* runs whenever the login, the internet or Google Drive changes */
  function checkLogin() {
    var s = window.JF_SYNC.state(),
      was = LOGIN,
      first = !loginKey,
      k = [s.login, s.kind, s.noFile, s.problem, s.why, s.gsi, s.offline, s.waiting].join("|");
    LOGIN = s.login;
    if (k === loginKey) return;
    loginKey = k;
    if (LOGIN && !was) {
      openApp();
      if (!first) toast("Logged in as " + s.email);
    } else if (!LOGIN) {
      if (was) lockApp();
      drawLogin();
    }
  }

  function logoutText(s) {
    var left = s.waiting + s.pdfWaiting;
    return s.guest
      ? "After Log out the sample records are cleared and the login page comes back."
      : left
        ? (left === 1 ? "1 entry is" : left + " entries are") +
          " not in Google Drive yet. After Log out the records stay on this device, locked, and are sent after the next login."
        : "Everything is saved in Google Drive. After Log out the records are removed from this device. They come back after the next login.";
  }
  function logoutSheet() {
    var Y = window.JF_SYNC;
    openSheet("Log out", h("p", { class: "note" }, logoutText(Y.state())), {
      guard: false,
      foot: btn(
        "Log out",
        "log-out",
        function () {
          Y.logOut();
        },
        "primary grow"
      )
    });
  }

  /* ===== how many of everything ===== */
  function countList() {
    var m = thisMonth(),
      on = function (l, k) {
        return l.filter(function (x) {
          return String(x[k] || "").slice(0, 7) === m;
        }).length;
      },
      mon = function (n) {
        return n ? n + " this month" : "";
      };
    var bills = S.invoices.filter(isBill),
      quotes = S.invoices.filter(function (i) {
        return i.docType === "QUOTATION";
      }),
      pend = pendingBills(),
      late = pend.filter(function (x) {
        return x.age > 30;
      }).length,
      leads = S.leads.filter(isOpen),
      over = leads.filter(function (l) {
        return leadStatus(l)[0] === "Overdue";
      }).length;
    var due = S.amc.filter(function (a) {
        var c = amcInfo(a).cls;
        return c === "bad" || c === "warn";
      }).length,
      bill = function (f) {
        return function () {
          VS.billTab = "docs";
          VS.billFilter = f;
          nav("billing");
        };
      },
      go = function (v) {
        return function () {
          nav(v);
        };
      },
      D = stockData(),
      topay = toPay().length,
      plan = S.visits.filter(function (v) {
        return v.status !== "Done";
      }).length,
      ends = warrantyEnds().filter(function (x) {
        return !x.done && x.d >= 0 && x.d <= mailSet().before;
      }).length;
    return [
      ["file-text", "Quotations", quotes.length, mon(on(quotes, "date")), bill("Quotations")],
      ["receipt-text", "Invoices", bills.length, mon(on(bills, "date")), bill("Invoices")],
      ["circle-alert", "Unpaid", pend.length, late ? late + " over 30 days" : "", bill("Unpaid")],
      ["users", "Customers", everyCustomer().length, "", go("customers")],
      ["phone-incoming", "Open leads", leads.length, over ? over + " overdue" : "", go("leads")],
      ["calendar-clock", "AMC", S.amc.length, due ? due + " due" : "", go("amc")],
      [
        "shield-check",
        "Warranty",
        S.warranties.length,
        ends ? ends + " ending soon" : mon(on(S.warranties, "issueDate")),
        go("warranty")
      ],
      [
        "hard-hat",
        "Visits",
        S.visits.filter(function (v) {
          return v.status === "Done";
        }).length,
        plan ? plan + " planned" : "",
        go("visits")
      ],
      ["package", "Items", S.items.length, D.known.length ? D.known.length + " counted" : "", go("items")],
      [
        "boxes",
        "Low stock",
        D.low.length,
        "",
        function () {
          VS.stockFilter = "Low";
          nav("stock");
        }
      ],
      [
        "shopping-cart",
        "Purchases",
        S.purchases.length,
        topay ? topay + " to pay" : "",
        function () {
          VS.spendTab = "buy";
          VS.buyFilter = topay ? "To pay" : "All";
          nav("purchases");
        }
      ],
      ["handshake", "MOU", S.mous.length, "", go("mou")]
    ];
  }
  function countBox() {
    return h(
      "section",
      { class: "c-count", "aria-label": "Counts" },
      countList().map(function (c) {
        return h(
          "button",
          { class: "ct", type: "button", onclick: c[4] },
          ic(c[0]),
          h("b", null, String(c[2])),
          h("span", null, c[1]),
          c[3] ? h("small", null, c[3]) : null
        );
      })
    );
  }

  /* ==========================================================
   PART 11. APP FEEL
   Start screen, installing, Account page, swiping, pulling down, icon shortcuts, new version notice
   ========================================================== */
  /* ===== app feel =====
   The start screen, installing, the Account page, going back, pulling down, shortcuts on the app icon and the notice about a new version. */
  var MAKER = window.JF_CREATOR || { name: "", url: "" };
  function madeBy() {
    return MAKER.name
      ? h(
          "span",
          { class: "by" },
          "Created by ",
          MAKER.url
            ? h("a", { href: MAKER.url, target: "_blank", rel: "noopener" }, MAKER.name)
            : h("b", null, MAKER.name)
        )
      : null;
  }
  function calm() {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* the start screen stays for about a second when the app is opened, and not at all when a page is only loaded again */
  function endSplash() {
    var s = $("#splash");
    if (!s || s.dataset.end) return;
    s.dataset.end = "1";
    var seen = false;
    try {
      seen = sessionStorage.getItem("jfsplash") === "1";
      sessionStorage.setItem("jfsplash", "1");
    } catch (e) {}
    var wait = 0;
    setTimeout(function () {
      if (calm() || seen) {
        s.remove();
        return;
      }
      s.classList.add("go");
      setTimeout(function () {
        s.remove();
      }, 280);
    }, wait);
  }

  /* ---- installing: its own icon and full screen, without an app store ---- */
  var IOS =
      /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    PHONE = IOS || /Android/i.test(navigator.userAgent);
  function installed() {
    return navigator.standalone === true || !!(window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  }
  /* Chrome and Edge can install with one tap. The others show the steps. True: the browser asks by itself. */
  function askInstall() {
    var e = window.JF_INSTALL;
    if (!e) return false;
    window.JF_INSTALL = null;
    e.prompt();
    if (e.userChoice)
      e.userChoice.then(function (c) {
        if (c && c.outcome === "accepted" && LOGIN) toast("J Fire Desk is being installed");
      });
    return true;
  }
  function installSteps() {
    var st = IOS
      ? [
          ["share", "Tap the Share button of the browser"],
          ["square-plus", "Choose Add to Home Screen"],
          ["smartphone", "Tap Add. Then open J Fire Desk from its icon"]
        ]
      : PHONE
        ? [
            ["ellipsis-vertical", "Open the menu of the browser"],
            ["square-plus", "Choose Install app, or Add to Home screen"],
            ["smartphone", "Then open J Fire Desk from its icon"]
          ]
        : [
            ["monitor-down", "In Chrome or Edge, click the install icon at the right end of the address bar"],
            ["ellipsis-vertical", "Or open the browser menu and choose Install J Fire Desk"]
          ];
    return h(
      "ol",
      { class: "steps" },
      st.map(function (x, n) {
        return h("li", null, h("span", { class: "n" }, String(n + 1)), ic(x[0]), h("span", null, x[1]));
      })
    );
  }
  function installSheet() {
    if (!askInstall())
      openSheet(
        "Install the app",
        h(
          "div",
          { class: "stack" },
          h("p", { class: "note" }, "J Fire Desk gets its own icon and opens in full screen."),
          installSteps()
        ),
        { guard: false }
      );
  }
  function keepOff(v) {
    try {
      if (v) localStorage.setItem("jfdesk.noinst", "1");
      return localStorage.getItem("jfdesk.noinst") === "1";
    } catch (e) {
      return false;
    }
  }
  /* one line on the home page until the app is installed or the line is closed */
  function installBar() {
    if (installed() || keepOff() || window.JF_SYNC.state().guest || !(window.JF_INSTALL || PHONE)) return null;
    return h(
      "div",
      { class: "note-bar inst" },
      ic(PHONE ? "smartphone" : "monitor-down"),
      h(
        "span",
        null,
        PHONE
          ? "Put J Fire Desk on this phone, with its own icon."
          : "Put J Fire Desk on this computer, with its own window."
      ),
      btn("Install", null, installSheet, "small dark"),
      iconBtn("x", "Not now", function (e) {
        keepOff(true);
        e.target.closest(".inst").remove();
      })
    );
  }
  window.addEventListener("jfinstall", function () {
    if (LOGIN) {
      if (current === "home" && !stack.length) refreshCur();
    } else {
      loginKey = "";
      checkLogin();
    }
  });
  window.addEventListener("appinstalled", function () {
    window.JF_INSTALL = null;
    keepOff(true);
    if (LOGIN) refreshCur();
  });

  /* ---- account ---- */
  function initial() {
    var s = window.JF_SYNC.state();
    return s.guest
      ? "G"
      : (
          String(s.email || "")
            .trim()
            .charAt(0) || "J"
        ).toUpperCase();
  }
  function accountSheet() {
    var Y = window.JF_SYNC,
      s = Y.state(),
      row = function (icon, t, sub, fn) {
        return h(
          "button",
          { type: "button", onclick: fn },
          ic(icon),
          h("span", null, h("b", null, t), h("small", null, sub)),
          ic("chevron-right")
        );
      };
    openSheet(
      "Account",
      h(
        "div",
        { class: "stack" },
        h(
          "div",
          { class: "me" },
          h("span", { class: "ava" }, initial()),
          h(
            "span",
            { class: "grow" },
            h("b", null, s.guest ? "Guest" : s.email),
            h("small", null, s.guest ? "Sample records for checking the app" : s.owner ? "Owner" : "Team member")
          )
        ),
        K.nameBox(),
        h(
          "div",
          { class: "choice" },
          s.guest
            ? null
            : row(
                s.kind === "ok" || s.kind === "busy" ? "cloud" : "cloud-off",
                s.text,
                "Where your data is saved",
                function () {
                  nav("files");
                }
              ),
          row("settings", "Settings", "Company, numbers and terms, signature, login and mails", function () {
            nav("settings");
          }),
          installed()
            ? null
            : row(
                PHONE ? "smartphone" : "monitor-down",
                "Install the app",
                "Its own icon and full screen",
                installSheet
              )
        ),
        h("p", { class: "note" }, logoutText(s)),
        h("p", { class: "about" }, "J Fire Desk, " + window.JF_VERSION, h("br"), madeBy())
      ),
      {
        guard: false,
        foot: btn(
          "Log out",
          "log-out",
          function () {
            Y.logOut();
          },
          "primary grow"
        )
      }
    );
  }

  /* ---- pages closing by hand: pull the top of an open page down ---- */
  function swipeClose(s) {
    var hd = s.panel.querySelector("header"),
      y0 = 0,
      d = 0,
      t0 = 0,
      on = false;
    hd.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches.length > 1 || e.target.closest("button")) return;
        on = true;
        d = 0;
        y0 = e.touches[0].clientY;
        t0 = Date.now();
        s.panel.style.transition = "none";
      },
      { passive: true }
    );
    hd.addEventListener(
      "touchmove",
      function (e) {
        if (!on) return;
        d = Math.max(0, e.touches[0].clientY - y0);
        s.panel.style.transform = d ? "translateY(" + d + "px)" : "";
      },
      { passive: true }
    );
    var end = function () {
      if (!on) return;
      on = false;
      s.panel.style.transition = "";
      if ((d > 110 || (d > 45 && d / Math.max(1, Date.now() - t0) > 0.6)) && top1() === s && mayClose(s)) closeSheet();
      else s.panel.style.transform = "";
    };
    hd.addEventListener("touchend", end);
    hd.addEventListener("touchcancel", end);
  }

  /* ---- pull the page down to look for new entries from the team ---- */
  function pullDown() {
    var el = h("div", { class: "ptr", "aria-hidden": "true" }, ic("refresh-cw")),
      y0 = 0,
      x0 = 0,
      d = 0,
      on = false,
      busy = false;
    document.body.append(el);
    function lay(p) {
      el.style.opacity = p ? Math.min(1, p / 60) : "";
      el.style.transform = p
        ? "translate(-50%," + Math.min(p * 0.5, 64) + "px) rotate(" + Math.round(p * 2.2) + "deg)"
        : "";
    }
    document.addEventListener(
      "touchstart",
      function (e) {
        on =
          LOGIN &&
          !busy &&
          !stack.length &&
          window.scrollY <= 0 &&
          e.touches.length === 1 &&
          !e.target.closest(".tabs,.chips,.seg,.table-wrap,.plot,input,textarea,select");
        if (on) {
          y0 = e.touches[0].clientY;
          x0 = e.touches[0].clientX;
          d = 0;
        }
      },
      { passive: true }
    );
    document.addEventListener(
      "touchmove",
      function (e) {
        if (!on) return;
        var y = e.touches[0].clientY - y0,
          x = Math.abs(e.touches[0].clientX - x0);
        if (y < 0 || window.scrollY > 0 || (d < 12 && x > y)) {
          on = false;
          lay(0);
          return;
        }
        d = y;
        if (d > 12) lay(d);
      },
      { passive: true }
    );
    var end = async function () {
      if (!on) return;
      on = false;
      if (d < 115) {
        lay(0);
        return;
      }
      busy = true;
      el.classList.add("spin");
      el.style.transform = "";
      el.style.opacity = "";
      var Y = window.JF_SYNC,
        s = Y.state(),
        t = Date.now();
      if (s.drive)
        try {
          await Y.syncNow();
        } catch (e) {}
      setTimeout(
        function () {
          busy = false;
          el.classList.remove("spin");
          lay(0);
          s = Y.state();
          toast(
            s.guest
              ? "Sample records. There is nothing to update."
              : s.offline
                ? "You are offline. Your entries are safe on this device."
                : !s.drive
                  ? "Tap Reconnect to get the latest entries."
                  : s.kind === "bad"
                    ? s.problem || "Could not update. Try again."
                    : "Up to date"
          );
        },
        Math.max(0, 650 - (Date.now() - t))
      );
    };
    document.addEventListener("touchend", end);
    document.addEventListener("touchcancel", end);
  }

  /* ---- shortcuts: press the app icon long, then choose. The address then ends with ?do=quotation ---- */
  var DO = {
      quotation: function () {
        invoiceSheet(null, { type: "QUOTATION" });
      },
      invoice: function () {
        invoiceSheet(null);
      },
      payment: function () {
        paySheet();
      },
      files: function () {
        nav("files");
      }
    },
    todo = new URLSearchParams(location.search).get("do");
  function doShortcut() {
    if (!todo) return;
    var f = DO[todo];
    todo = "";
    history.replaceState(history.state, "", location.pathname + location.hash);
    if (f && !stack.length) setTimeout(f, 60);
  }
  /* on a computer: / or Ctrl K opens the search */
  document.addEventListener("keydown", function (e) {
    if (!LOGIN || stack.length || e.altKey) return;
    var a = document.activeElement,
      typing = a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName);
    if (
      (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey) ||
      ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")
    ) {
      e.preventDefault();
      searchSheet();
    }
  });

  /* ---- a new version was uploaded while the app is open ---- */
  var ubar = h("div", { class: "note-bar", hidden: true, role: "status" }),
    lastLook = 0,
    MYV = +(/\d+/.exec(window.JF_VERSION || "") || [0])[0];
  async function lookVersion() {
    if (document.hidden || navigator.onLine === false || Date.now() - lastLook < 6e5) return;
    lastLook = Date.now();
    try {
      var r = await fetch("index.html", { headers: { Range: "bytes=0-500" }, cache: "no-store" }),
        v = r.ok ? +(/Version (\d+)/.exec(await r.text()) || [0, 0])[1] : 0;
      if (!(v > MYV)) return;
      var once = "jfnew" + v,
        tried = sessionStorage.getItem(once);
      sessionStorage.setItem(once, "1");
      /* on the login page nothing can get lost, so it is loaded at once */
      if (!LOGIN && !tried && !document.querySelector(".gbox form")) {
        location.reload();
        return;
      }
      ubar.replaceChildren(
        ic("refresh-cw"),
        h("span", null, "A new version of J Fire Desk is ready."),
        btn(
          "Update",
          null,
          function () {
            location.reload();
          },
          "small dark"
        )
      );
      ubar.hidden = false;
    } catch (e) {}
  }
  document.addEventListener("visibilitychange", lookVersion);
  setInterval(lookVersion, 18e5);
  setTimeout(lookVersion, 8000);

  /* ---- the small number on the app icon: what needs attention ---- */
  var badgeN = -1;
  function badge(n) {
    if (n === badgeN || !navigator.setAppBadge) return;
    badgeN = n;
    try {
      (n && !window.JF_SYNC.state().guest ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(function () {});
    } catch (e) {}
  }

  /* ==========================================================
   PART 12. HOME PAGE
   Cash dashboard, chart, rings, profit, stock, visits, recent documents
   ========================================================== */
  /* ===== chart: money received and billed, by month ===== */
  var SVGNS = "http://www.w3.org/2000/svg";
  function sv(t, a) {
    var e = document.createElementNS(SVGNS, t);
    for (var k in a) e.setAttribute(k, a[k]);
    return e;
  }
  function niceStep(v) {
    if (v <= 0) return 1000;
    var p = Math.pow(10, Math.floor(Math.log10(v))),
      m = v / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
  }
  /* smooth line that never rises above or dips below the real values */
  function smooth(pts) {
    var n = pts.length,
      i;
    if (n < 2) return n ? "M" + pts[0][0] + " " + pts[0][1] : "";
    var dx = [],
      m = [],
      t = [];
    for (i = 0; i < n - 1; i++) {
      dx[i] = pts[i + 1][0] - pts[i][0];
      m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i];
    }
    t[0] = m[0];
    t[n - 1] = m[n - 2];
    for (i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (2 * m[i - 1] * m[i]) / (m[i - 1] + m[i]);
    var d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (i = 0; i < n - 1; i++)
      d +=
        "C" +
        (pts[i][0] + dx[i] / 3).toFixed(1) +
        " " +
        (pts[i][1] + (t[i] * dx[i]) / 3).toFixed(1) +
        " " +
        (pts[i + 1][0] - dx[i] / 3).toFixed(1) +
        " " +
        (pts[i + 1][1] - (t[i + 1] * dx[i]) / 3).toFixed(1) +
        " " +
        pts[i + 1][0].toFixed(1) +
        " " +
        pts[i + 1][1].toFixed(1);
    return d;
  }
  function monthChart(onPick) {
    var box = h("div", {
        class: "plot",
        tabindex: "0",
        role: "group",
        "aria-label": "Money received each month. Use the left and right arrow keys to pick a month."
      }),
      st = null;
    function draw(F, months, pick, hover) {
      st = { F: F, months: months, pick: pick };
      var W = Math.max(260, box.clientWidth || 320),
        H = W < 420 ? 214 : 236,
        L = 44,
        R = 16,
        TP = 34,
        B = 34,
        n = months.length,
        now = thisMonth();
      var rec = months.map(function (m) {
          return F.firstM && m >= F.firstM ? F.get(m) : null;
        }),
        bil = months.map(function (m) {
          return F.billedFrom && m >= F.billedFrom ? Math.max(0, F.billed[m] || 0) : null;
        });
      var mx = Math.max.apply(
          null,
          [0].concat(rec, bil).map(function (v) {
            return v || 0;
          })
        ),
        step = niceStep((mx || 4000) / 3.2),
        top = Math.max(step * Math.ceil((mx || 1) / step), step * 2);
      var x = function (i) {
          return n === 1 ? (L + W - R) / 2 : L + 8 + ((W - R - L - 16) * i) / (n - 1);
        },
        y = function (v) {
          return TP + (H - TP - B) * (1 - v / top);
        };
      var s = sv("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, role: "presentation" });
      for (var v = 0; v <= top + 1; v += step) {
        s.append(sv("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), class: v ? "grid" : "axis" }));
        if (!mx) continue;
        var tx = sv("text", { x: L - 8, y: y(v) + 3.5, class: "yt" });
        tx.textContent = short(v);
        s.append(tx);
      }
      var show = hover == null ? pick : hover;
      var si = months.indexOf(show);
      if (si >= 0 && mx) s.append(sv("line", { x1: x(si), x2: x(si), y1: TP - 6, y2: H - B, class: "cross" }));
      function line(vals, cls, fill) {
        var p = [];
        vals.forEach(function (v, i) {
          if (v != null) p.push([x(i), y(v)]);
        });
        if (!p.length) return;
        var d = smooth(p);
        if (fill && p.length > 1) {
          s.append(
            sv("path", {
              d: d + "L" + p[p.length - 1][0] + " " + y(0) + "L" + p[0][0] + " " + y(0) + "Z",
              class: "wash"
            })
          );
        }
        if (p.length > 1) s.append(sv("path", { d: d, class: cls }));
        else s.append(sv("circle", { cx: p[0][0], cy: p[0][1], r: 4, class: cls + "-dot" }));
      }
      line(bil, "ln2", false);
      line(rec, "ln1", true);
      var long = n > 13,
        pw = long ? 50 : 32,
        every = Math.max(1, Math.ceil(n / Math.max(1, Math.floor((W - L - R) / (long ? 54 : 30)))));
      months.forEach(function (m, i) {
        var on = i === si,
          lab = MON[+m.slice(5, 7) - 1] + (long ? " " + m.slice(2, 4) : "");
        if (!on && ((n - 1 - i) % every || (si >= 0 && every > 1 && Math.abs(i - si) < every && i !== si))) return;
        var cxm = long ? Math.min(W - pw / 2, Math.max(pw / 2, x(i))) : x(i);
        if (on) s.append(sv("rect", { x: cxm - pw / 2, y: H - B + 7, width: pw, height: 20, rx: 10, class: "mon-on" }));
        var t = sv("text", { x: cxm, y: H - B + 20.5, class: "xt" + (on ? " on" : "") });
        t.textContent = lab;
        s.append(t);
      });
      if (si >= 0) {
        [
          [bil[si], "ln2-dot"],
          [rec[si], "ln1-dot"]
        ].forEach(function (p) {
          if (p[0] != null) s.append(sv("circle", { cx: x(si), cy: y(p[0]), r: 4.5, class: p[1] }));
        });
        if (rec[si] != null) {
          var lab = short(rec[si]),
            tw = lab.length * 7 + 18,
            cx = Math.min(W - R - tw / 2, Math.max(L + tw / 2, x(si))),
            ty = Math.max(4, y(rec[si]) - 36);
          s.append(sv("rect", { x: cx - tw / 2, y: ty, width: tw, height: 22, rx: 7, class: "tip" }));
          var tt = sv("text", { x: cx, y: ty + 15, class: "tipt" });
          tt.textContent = lab;
          s.append(tt);
        }
      }
      box.replaceChildren(s);
      box._x = x;
      box._n = n;
      box._W = W;
    }
    function at(e) {
      var r = box.getBoundingClientRect(),
        px = (e.clientX - r.left) * (box._W / r.width),
        best = 0,
        bd = 1e9;
      for (var i = 0; i < box._n; i++) {
        var d = Math.abs(box._x(i) - px);
        if (d < bd) {
          bd = d;
          best = i;
        }
      }
      return st.months[best];
    }
    box.addEventListener("pointermove", function (e) {
      if (!st || e.pointerType !== "mouse") return;
      var m = at(e);
      if (m !== box._h) {
        box._h = m;
        draw(st.F, st.months, st.pick, m);
        onPick(m, true);
      }
    });
    box.addEventListener("pointerleave", function () {
      if (!st || !box._h) return;
      box._h = null;
      draw(st.F, st.months, st.pick);
      onPick(st.pick, true);
    });
    box.addEventListener("click", function (e) {
      if (!st) return;
      box._h = null;
      onPick(at(e));
    });
    box.addEventListener("keydown", function (e) {
      if (!st || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      e.preventDefault();
      var i = st.months.indexOf(st.pick) + (e.key === "ArrowLeft" ? -1 : 1);
      if (i >= 0 && i < st.months.length) onPick(st.months[i]);
    });
    if (window.ResizeObserver)
      new ResizeObserver(function () {
        if (st && Math.abs((box._W || 0) - box.clientWidth) > 1 && box.clientWidth) draw(st.F, st.months, st.pick);
      }).observe(box);
    return { el: box, draw: draw };
  }
  function rings(list) {
    var s = sv("svg", {
      viewBox: "0 0 140 140",
      class: "rings",
      role: "img",
      "aria-label": list
        .map(function (x) {
          return x.t + " " + (x.v ? x.v.pct + "%" : "no invoices");
        })
        .join(", ")
    });
    list.forEach(function (x, i) {
      var r = 60 - i * 12,
        c = 2 * Math.PI * r;
      s.append(sv("circle", { cx: 70, cy: 70, r: r, class: "rt" }));
      if (x.v && x.v.pct > 0) {
        var f = Math.min(1, x.v.pct / 100);
        s.append(
          sv("circle", {
            cx: 70,
            cy: 70,
            r: r,
            class: "rv r" + i,
            "stroke-dasharray": (c * f).toFixed(2) + " " + c.toFixed(2),
            transform: "rotate(-90 70 70)"
          })
        );
      }
    });
    return s;
  }

  /* the small boxes have room for 9,99,999. From ten lakh on, the short form: 12.5L */
  function tileMoney(n) {
    return Math.abs(n) >= 1e6 ? short(n) : money(n);
  }

  /* ===== Home ===== */
  function homeView() {
    var root = h("div", { class: "dash" }),
      read = h("div", { class: "readout", "aria-live": "polite" }),
      F,
      months;
    var chart = monthChart(function (m, hover) {
      if (!hover) {
        VS.month = m;
        chart.draw(F, months, m);
      }
      say(m);
    });
    function say(m) {
      if (!F || !m) {
        return;
      }
      var r = F.by[m],
        b = F.billed[m];
      if (!F.n) {
        read.replaceChildren(h("span", null, "Your monthly line starts with the first payment you add."));
        return;
      }
      read.replaceChildren(
        h("b", null, monL(m)),
        h("span", null, F.firstM && m < F.firstM ? "No data added yet" : "Received " + money(r ? r.amt : 0)),
        b ? h("span", null, "Billed " + money(b)) : ""
      );
    }
    function refresh() {
      F = flow();
      var now = thisMonth(),
        last = addM(now, -1),
        fy = fyOf(now),
        pend = pendingBills(),
        due = pend.reduce(function (s, x) {
          return s + x.p.left;
        }, 0),
        op = oldPaid(),
        fol = followUps(),
        low = stockData().low;
      var start =
        VS.range === "all"
          ? [F.firstM, F.billedFrom].filter(Boolean).sort()[0] || addM(now, -5)
          : addM(now, 1 - +VS.range);
      if (start > addM(now, -5)) start = addM(now, -5);
      months = monthSpan(start, now);
      if (months.indexOf(VS.month) < 0) VS.month = now;
      var tile = function (icon, v, l, go, cls) {
        return h(
          "button",
          { class: "tile " + (cls || ""), type: "button", onclick: go },
          ic(icon),
          h("b", null, v),
          h("span", null, l)
        );
      };
      /* overall */
      var total = h(
        "section",
        { class: "box dark c-total", "aria-label": "Cash inflow" },
        h(
          "div",
          { class: "boxhd" },
          h("h2", null, "Cash inflow"),
          iconBtn("arrow-up-right", "Open cash inflow", function () {
            nav("cash");
          })
        ),
        h(
          "div",
          { class: "hero" },
          h("b", null, fitMoney(F.total)),
          h("span", null, F.n ? "overall, since " + longDate(F.first) : "overall. Add your first payment to begin.")
        ),
        F.n
          ? h("div", { class: "hero2" }, h("span", null, "This financial year"), h("b", null, fitMoney(F.fy(fy))))
          : h(
              "div",
              { class: "actions" },
              btn(
                "Add payment",
                "plus",
                function () {
                  paySheet();
                },
                "light"
              ),
              btn("Older months", "history", olderSheet, "line")
            ),
        h(
          "div",
          { class: "tiles" },
          tile(
            "calendar",
            tileMoney(F.get(now)),
            "This month",
            function () {
              monthSheet(now);
            },
            "mid"
          ),
          tile("history", tileMoney(F.get(last)), "Last month", function () {
            monthSheet(last);
          }),
          tile("circle-alert", tileMoney(due), "To collect", function () {
            VS.billTab = "docs";
            VS.billFilter = "Unpaid";
            nav("billing");
          })
        )
      );
      /* chart */
      var ch = h(
        "section",
        { class: "box glass c-chart", "aria-label": "Monthly cash inflow" },
        h(
          "div",
          { class: "boxhd" },
          h("h2", null, "Month by month"),
          seg(
            [
              ["6", "6M"],
              ["12", "12M"],
              ["all", "All"]
            ],
            VS.range,
            function (v) {
              VS.range = v;
              refresh();
            },
            "Months shown"
          )
        ),
        h("div", { class: "legend" }, h("span", { class: "k1" }, "Received"), h("span", { class: "k2" }, "Billed")),
        chart.el,
        read
      );
      /* collected */
      var rg = [
          { t: "This month", v: collected(now, now) },
          { t: "This year", v: collected(fy + "-04", now) },
          { t: "Overall", v: collected("", now) }
        ],
        all = rg[2].v;
      var ring = h(
        "section",
        { class: "box c-ring", "aria-label": "Invoices collected" },
        h("div", { class: "boxhd" }, h("h2", null, "Collected")),
        h(
          "p",
          { class: "sub" },
          all
            ? "Share of invoiced money that has come in"
            : "Shows how much of your invoices is paid, once you save the first one"
        ),
        h(
          "div",
          { class: "ringrow" },
          h(
            "ul",
            { class: "ringkey" },
            rg.map(function (x, i) {
              return h(
                "li",
                { class: "r" + i },
                h("span", null, x.t),
                h("b", { "aria-label": x.v ? null : "no invoices" }, x.v ? x.v.pct + "%" : "\u2013")
              );
            })
          ),
          h(
            "div",
            { class: "ringbox" },
            rings(rg),
            h("div", { class: "ringmid" }, h("b", null, all ? all.pct + "%" : "0%"), h("span", null, "overall"))
          )
        ),
        btn("Share the report", "share", reportSheet, "line wide")
      );
      /* months list */
      var lm = [];
      for (var i = 0; i < 6; i++) {
        var m = addM(now, -i);
        if (!F.firstM || m < F.firstM) break;
        lm.push(m);
      }
      var mx = Math.max.apply(null, [1].concat(lm.map(F.get)));
      var ml = h(
        "section",
        { class: "box c-months", "aria-label": "Monthly totals" },
        h(
          "div",
          { class: "boxhd" },
          h("h2", null, "Monthly totals"),
          iconBtn("arrow-up-right", "See all months", function () {
            VS.cashTab = "months";
            nav("cash");
          })
        ),
        lm.length
          ? h(
              "ul",
              { class: "mlist" },
              lm.map(function (m) {
                return h(
                  "li",
                  null,
                  h(
                    "button",
                    {
                      type: "button",
                      onclick: function () {
                        monthSheet(m);
                      }
                    },
                    h("span", null, monL(m)),
                    h("b", { class: "num" }, money(F.get(m))),
                    h("i", { style: "--w:" + Math.max(F.get(m) > 0 ? 2 : 0, Math.round((F.get(m) / mx) * 100)) + "%" })
                  )
                );
              })
            )
          : h(
              "p",
              { class: "sub" },
              "Each month’s total shows here. You can add older months too, back to the day you started."
            ),
        btn("Add older months", "history", olderSheet, "line wide")
      );
      /* pending */
      var pc = pend.slice(0, 2).map(function (x) {
        return h(
          "div",
          { class: "box pend" },
          h(
            "button",
            {
              type: "button",
              class: "pendgo",
              onclick: function () {
                invoiceSheet(x.i);
              }
            },
            ic("receipt-text"),
            h("b", null, x.i.custName || "Customer"),
            h("span", { class: "amt" }, money(x.p.left)),
            h(
              "span",
              { class: "sub" },
              (x.i.no || "") +
                " · " +
                (x.age > 0 ? x.age + (x.age === 1 ? " day" : " days") + " since invoice" : "today")
            )
          ),
          h(
            "button",
            {
              class: "corner",
              type: "button",
              "aria-label": "Add payment from " + (x.i.custName || "customer"),
              title: "Add payment",
              onclick: function () {
                paySheet(null, x.i);
              }
            },
            ic("indian-rupee")
          )
        );
      });
      var pn = h(
        "section",
        { class: "c-pend", "aria-label": "Payment pending" },
        secHd(
          "Payment pending (" + pend.length + ")",
          pend.length > 2
            ? h(
                "button",
                {
                  class: "more",
                  type: "button",
                  onclick: function () {
                    VS.billTab = "docs";
                    VS.billFilter = "Unpaid";
                    nav("billing");
                  }
                },
                "See all",
                ic("chevron-right")
              )
            : null
        ),
        h(
          "div",
          { class: "pends" },
          pc.length
            ? pc
            : h(
                "div",
                { class: "box pend none" },
                ic("circle-check"),
                h("span", { class: "sub" }, "No invoice is waiting for payment.")
              ),
          h(
            "button",
            {
              class: "dash-add",
              type: "button",
              onclick: function () {
                paySheet();
              }
            },
            ic("plus"),
            "Add payment"
          )
        )
      );
      /* follow-ups */
      var fo = fol.length
        ? h(
            "section",
            { class: "box c-follow", "aria-label": "Follow-ups" },
            h(
              "div",
              { class: "boxhd" },
              h("h2", null, "Follow-ups (" + fol.length + ")"),
              fol.length > 4 ? iconBtn("arrow-up-right", "See all follow-ups", bellSheet) : null
            ),
            h("ul", { class: "flist" }, fol.slice(0, 4).map(followRow))
          )
        : null;
      /* profit, stock and visits */
      var P = profitData(),
        pm = P.month(now),
        D = stockData(),
        plan = S.visits
          .filter(function (v) {
            return v.status !== "Done";
          })
          .sort(dateUp),
        done = S.visits
          .filter(function (v) {
            return v.status === "Done";
          })
          .sort(byDate);
      var pr = h(
        "section",
        { class: "box c-third", "aria-label": "Profit this month" },
        h(
          "div",
          { class: "boxhd" },
          h("h2", null, "Profit this month"),
          iconBtn("arrow-up-right", "Open profit", function () {
            nav("profit");
          })
        ),
        P.from
          ? [
              h("b", { class: "big" + (pm.profit < 0 ? " minus" : "") }, fitSigned(pm.profit)),
              h(
                "ul",
                { class: "kv" },
                [
                  ["Sales", pm.sales - pm.credit],
                  ["Purchases", pm.buy],
                  ["Expenses", pm.spend]
                ].map(function (x) {
                  return h("li", null, h("span", null, x[0]), h("b", { class: "num" }, money(x[1])));
                })
              )
            ]
          : h("p", { class: "sub" }, "Add what you buy and spend. The profit shows by itself."),
        h(
          "div",
          { class: "actions" },
          btn(
            "Purchase",
            "plus",
            function () {
              purchaseSheet(null);
            },
            "small"
          ),
          btn(
            "Expense",
            "plus",
            function () {
              expenseSheet(null);
            },
            "small"
          )
        )
      );
      var st = h(
        "section",
        { class: "box c-third", "aria-label": "Stock" },
        h(
          "div",
          { class: "boxhd" },
          h("h2", null, low.length ? "Stock is low (" + low.length + ")" : "Stock"),
          iconBtn("arrow-up-right", "Open stock", function () {
            VS.stockFilter = low.length ? "Low" : "All";
            nav("stock");
          })
        ),
        low.length
          ? h(
              "ul",
              { class: "kv" },
              low.slice(0, 4).map(function (x) {
                return h(
                  "li",
                  null,
                  h(
                    "button",
                    {
                      class: "link",
                      type: "button",
                      onclick: function () {
                        stockSheet(x.i);
                      }
                    },
                    x.i.name
                  ),
                  h("b", { class: "num" + (x.qty <= 0 ? " minus" : "") }, qtyT(x.qty))
                );
              })
            )
          : h(
              "p",
              { class: "sub" },
              D.known.length
                ? "Nothing is low. " +
                    D.known.filter(function (x) {
                      return x.qty > 0;
                    }).length +
                    " items in stock, worth " +
                    money(D.value) +
                    "."
                : "Count your store once. Then the app keeps the numbers."
            ),
        h(
          "div",
          { class: "actions" },
          btn(
            "Count stock",
            "clipboard-check",
            function () {
              countSheet();
            },
            "small"
          )
        )
      );
      var vi = h(
        "section",
        { class: "box c-third", "aria-label": "Visits" },
        h(
          "div",
          { class: "boxhd" },
          h("h2", null, plan.length ? "Next visits (" + plan.length + ")" : "Visits"),
          iconBtn("arrow-up-right", "Open visits", function () {
            VS.visitFilter = "All";
            nav("visits");
          })
        ),
        plan.length || done.length
          ? h(
              "ul",
              { class: "kv" },
              (plan.length ? plan : done).slice(0, 3).map(function (v) {
                return h(
                  "li",
                  null,
                  h(
                    "button",
                    {
                      class: "link",
                      type: "button",
                      onclick: function () {
                        visitSheet(v);
                      }
                    },
                    v.custName || "Customer"
                  ),
                  h("span", { class: "sub" }, plan.length ? rel(diffDays(parse(v.date), today())) : fmtDate(v.date))
                );
              })
            )
          : h("p", { class: "sub" }, "Plan a visit, or write down what the technician did."),
        h(
          "div",
          { class: "actions" },
          btn(
            "Add visit",
            "plus",
            function () {
              visitSheet(null);
            },
            "small"
          )
        )
      );
      /* recent documents */
      var docs = S.invoices
        .map(function (d) {
          return { d: d.date || "", no: d.no, k: "i", r: d };
        })
        .concat(
          S.warranties.map(function (d) {
            return { d: d.issueDate || "", no: d.certNo, k: "w", r: d };
          }),
          S.mous.map(function (d) {
            return { d: d.updated || "", no: "", k: "m", r: d };
          })
        )
        .sort(function (a, b) {
          return b.d.localeCompare(a.d) || noUp(b.no || "", a.no || "");
        })
        .slice(0, 3);
      var dc = h(
        "section",
        { class: "c-docs" + (fo ? "" : " full"), "aria-label": "Recent documents" },
        secHd(
          "Recent documents",
          docs.length
            ? h(
                "button",
                {
                  class: "more",
                  type: "button",
                  onclick: function () {
                    VS.billTab = "docs";
                    VS.billFilter = "All";
                    nav("billing");
                  }
                },
                "See all",
                ic("chevron-right")
              )
            : null
        ),
        h(
          "div",
          { class: "docs" },
          docs.map(docCard),
          docs.length < 3
            ? h(
                "button",
                {
                  class: "dash-add",
                  type: "button",
                  onclick: function () {
                    invoiceSheet(null, { type: "QUOTATION" });
                  }
                },
                ic("plus"),
                "New quotation"
              )
            : null
        )
      );
      root.replaceChildren.apply(
        root,
        [
          installBar(),
          op.length
            ? h(
                "div",
                { class: "note-bar" },
                ic("circle-alert"),
                h(
                  "span",
                  null,
                  op.length +
                    (op.length === 1 ? " invoice was" : " invoices were") +
                    " marked paid without a payment date, so the money is not in your cash inflow yet."
                ),
                btn("Add dates", null, oldPaidSheet, "small")
              )
            : null,
          total,
          ch,
          ring,
          ml,
          pn,
          fo,
          dc,
          pr,
          st,
          vi,
          countBox()
        ].filter(Boolean)
      );
      chart.draw(F, months, VS.month);
      say(VS.month);
    }
    return {
      title: function () {
        return "Hi, " + tcase(biz().name) + "!";
      },
      sub: function () {
        return today().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      },
      el: root,
      refresh: refresh
    };
  }
  function docCard(x) {
    var r = x.r;
    if (x.k === "i") {
      var bill = isBill(r),
        p = bill ? payInfo(r) : null,
        pct = p && p.g ? Math.round(((p.g - p.left) / p.g) * 100) : 0;
      return h(
        "button",
        {
          class: "box dark doc",
          type: "button",
          onclick: function () {
            invoiceSheet(r);
          }
        },
        h("span", { class: "dt" }, h("b", null, r.custName || "Customer"), bill ? miniRing(pct) : null),
        h("span", { class: "ds" }, DOCNAME[r.docType || "TAX INVOICE"] + " " + (r.no || "")),
        h("span", { class: "da" }, money(grandOf(r))),
        h(
          "span",
          { class: "ds" },
          bill
            ? p.s
            : madeFrom(r).length
              ? "Invoice " +
                madeFrom(r)
                  .map(function (b) {
                    return b.no;
                  })
                  .join(", ")
              : fmtDate(r.date)
        )
      );
    }
    if (x.k === "w")
      return h(
        "button",
        {
          class: "box dark doc",
          type: "button",
          onclick: function () {
            warrantySheet(r);
          }
        },
        h("span", { class: "dt" }, h("b", null, r.custName || "Customer"), ic("shield-check")),
        h("span", { class: "ds" }, "Warranty certificate " + (r.certNo || "")),
        h("span", { class: "ds" }, "Issued " + fmtDate(r.issueDate))
      );
    return h(
      "button",
      {
        class: "box dark doc",
        type: "button",
        onclick: function () {
          mouSheet(r);
        }
      },
      h("span", { class: "dt" }, h("b", null, (r.fields && r.fields.p2Name) || r.title || "MOU"), ic("handshake")),
      h("span", { class: "ds" }, "MOU, " + (r.status || "Draft").toLowerCase()),
      h("span", { class: "ds" }, "Updated " + fmtDate(r.updated))
    );
  }
  function miniRing(p) {
    var s = sv("svg", { viewBox: "0 0 36 36", class: "mini", role: "img", "aria-label": p + "% collected" }),
      c = 2 * Math.PI * 15;
    s.append(sv("circle", { cx: 18, cy: 18, r: 15, class: "rt" }));
    if (p > 0)
      s.append(
        sv("circle", {
          cx: 18,
          cy: 18,
          r: 15,
          class: "rv",
          "stroke-dasharray": (c * Math.min(1, p / 100)).toFixed(1) + " " + c.toFixed(1),
          transform: "rotate(-90 18 18)"
        })
      );
    var t = sv("text", { x: 18, y: 21 });
    t.textContent = p + "%";
    s.append(t);
    return s;
  }
  function followRow(x) {
    return h(
      "li",
      null,
      h(
        "button",
        { type: "button", onclick: x.go },
        ic(x.icon),
        h("span", { class: "grow" }, h("b", null, x.t), h("small", null, x.sub)),
        pill(rel(x.d), x.c)
      )
    );
  }
  function bellSheet() {
    var f = followUps(),
      p = pendingBills(),
      low = stockData().low,
      later = reminders().filter(function (x) {
        return x.next;
      }),
      pay = toPay();
    openSheet(
      "Needs attention",
      h(
        "div",
        { class: "stack" },
        f.length ? [h("h4", null, "To do"), h("ul", { class: "flist" }, f.map(followRow))] : null,
        low.length ? [h("h4", null, "Stock is low"), h("ul", { class: "flist" }, low.map(stockRow))] : null,
        p.length
          ? [
              h(
                "h4",
                null,
                "Payment pending, " +
                  money(
                    p.reduce(function (s, x) {
                      return s + x.p.left;
                    }, 0)
                  )
              ),
              h(
                "ul",
                { class: "flist" },
                p.map(function (x) {
                  return h(
                    "li",
                    null,
                    h(
                      "button",
                      {
                        type: "button",
                        onclick: function () {
                          docMore(x.i);
                        }
                      },
                      ic("receipt-text"),
                      h(
                        "span",
                        { class: "grow" },
                        h("b", null, x.i.custName || "Customer"),
                        h("small", null, (x.i.no || "") + ", " + x.age + " days since invoice")
                      ),
                      h("b", { class: "num" }, money(x.p.left))
                    )
                  );
                })
              )
            ]
          : null,
        pay.length
          ? [
              h(
                "h4",
                null,
                "To pay suppliers, " +
                  money(
                    pay.reduce(function (s, x) {
                      return s + x.i.left;
                    }, 0)
                  )
              ),
              h(
                "ul",
                { class: "flist" },
                pay.map(function (x) {
                  return lineBtn(
                    "shopping-cart",
                    x.p.supplier || "Supplier",
                    supplierLine(x.p),
                    h("b", { class: "num" }, money(x.i.left)),
                    function () {
                      purchaseSheet(x.p);
                    }
                  );
                })
              )
            ]
          : null,
        later.length
          ? [
              h("h4", null, "Reminders to come"),
              h(
                "ul",
                { class: "flist" },
                later.map(function (x) {
                  return lineBtn(
                    "alarm-clock",
                    x.i.custName || "Customer",
                    [x.i.no, money(x.left) + (x.quote ? " quoted" : " pending"), x.r.note].filter(Boolean).join(" · "),
                    h("span", { class: "sub" }, fmtDate(x.next)),
                    function () {
                      remindSheet(x.i);
                    }
                  );
                })
              )
            ]
          : null,
        !f.length && !p.length && !low.length && !later.length && !pay.length
          ? h("div", { class: "empty" }, "Nothing needs attention right now.")
          : null
      ),
      { guard: false }
    );
  }

  /* ==========================================================
   PART 13. CASH INFLOW
   Payments, older months, cash report PDF
   ========================================================== */
  /* ===== Cash inflow: money received ===== */
  function receiptName(r) {
    return r.kind === "month"
      ? "Month total (older data)"
      : r.kind === "refund"
        ? "Paid back" + (r.from ? " to " + r.from : "")
        : r.from || "Payment";
  }
  function receiptSub(r) {
    return r.kind === "month"
      ? "Added for the whole month"
      : [fmtDate(r.date), r.mode, r.invoiceNo ? "for " + r.invoiceNo : "", r.note, K.byWho("receipts/" + r.id)].filter(Boolean).join(" · ");
  }
  function openReceipt(r) {
    if (r.kind === "month") olderSheet(fyOf(r.date.slice(0, 7)));
    else if (num(r.amount) < 0) refundSheet(r);
    else paySheet(r);
  }
  function receiptRow(r) {
    return h(
      "li",
      null,
      h(
        "button",
        {
          type: "button",
          onclick: function () {
            openReceipt(r);
          }
        },
        ic(
          r.kind === "month"
            ? "history"
            : num(r.amount) < 0
              ? "undo-2"
              : r.mode === "Cash"
                ? "banknote"
                : r.mode === "UPI"
                  ? "smartphone"
                  : "landmark"
        ),
        h("span", { class: "grow" }, h("b", null, receiptName(r)), h("small", null, receiptSub(r))),
        h("b", { class: "num" }, money(r.amount))
      )
    );
  }
  function byDate(a, b) {
    return (b.date || "").localeCompare(a.date || "") || String(b.created || "").localeCompare(String(a.created || ""));
  }
  function cashView() {
    var root = h("div", { class: "stack" }),
      body = h("div", { class: "stack" }),
      head = h("div", { class: "stack" }),
      list = h("div", { class: "stack" });
    var q = h("input", {
      class: "search",
      type: "search",
      id: "cashSearch",
      placeholder: "Search by name, invoice or note",
      "aria-label": "Search payments",
      oninput: typed(
        function (v) {
          VS.cashQ = v;
        },
        function () {
          pays();
        }
      )
    });
    function pays() {
      var s = VS.cashQ.trim().toLowerCase(),
        rows = S.receipts
          .filter(function (r) {
            return (
              !s || [receiptName(r), r.invoiceNo, r.note, r.mode, r.amount].join(" ").toLowerCase().indexOf(s) >= 0
            );
          })
          .sort(byDate);
      if (!rows.length) {
        list.replaceChildren(
          emptyMsg(
            "receipts",
            0,
            S.receipts.length
              ? "No payment matches this search."
              : "No payments yet. Tap Add payment when money comes in."
          )
        );
        return;
      }
      var out = [],
        m = "",
        ul = null,
        p = paged(rows, "cash", 40, s, pays, list);
      p.rows.forEach(function (r) {
        var k = (r.date || "").slice(0, 7);
        if (K.small9()) {
          if (!ul) out.push((ul = h("ul", { class: "flist" })));
        } else if (k !== m) {
          m = k;
          ul = h("ul", { class: "flist" });
          out.push(
            h(
              "section",
              { class: "box" },
              h(
                "div",
                { class: "boxhd" },
                h("h2", null, m ? monL(m) : "No date"),
                s ? null : h("b", { class: "num" }, money(flow().get(m)))
              ),
              ul
            )
          );
        }
        ul.append(receiptRow(r));
      });
      fill(list, out, p.bar);
    }
    function draw() {
      var F = flow(),
        now = thisMonth(),
        fy = fyOf(now),
        op = oldPaid();
      head.replaceChildren(
        h(
          "section",
          { class: "box dark strip" },
          [
            ["Overall", F.total, F.n ? "since " + longDate(F.first) : "no payments yet"],
            ["This financial year", F.fy(fy), fyName(fy)],
            ["This month", F.get(now), monL(now)]
          ].map(function (x) {
            return h("div", null, h("span", null, x[0]), h("b", null, fitMoney(x[1])), h("small", null, x[2]));
          })
        ),
        bar(
          btn(
            "Add payment",
            "plus",
            function () {
              paySheet();
            },
            "primary"
          ),
          btn("Add older months", "history", function () {
            olderSheet();
          }),
          btn("Import a list", "upload", importPayments),
          btn("Report", "share", reportSheet)
        ),
        op.length
          ? h(
              "div",
              { class: "note-bar" },
              ic("circle-alert"),
              h(
                "span",
                null,
                op.length + (op.length === 1 ? " invoice is" : " invoices are") + " marked paid without a payment date."
              ),
              btn("Add dates", null, oldPaidSheet, "small")
            )
          : "",
        seg(
          [
            ["months", "Month by month"],
            ["pays", "All payments"]
          ],
          VS.cashTab,
          function (v) {
            VS.cashTab = v;
            draw();
          },
          "Cash inflow view"
        )
      );
      if (VS.cashTab === "pays") {
        body.replaceChildren(q, list);
        pays();
        return;
      }
      var from = [F.firstM, F.billedFrom].filter(Boolean).sort()[0];
      if (!from) {
        body.replaceChildren(
          h(
            "div",
            { class: "empty" },
            "Each month’s total will be listed here. Add a payment, or add older months to bring in past data."
          )
        );
        return;
      }
      var years = {};
      monthSpan(from, now)
        .reverse()
        .forEach(function (m) {
          var y = fyOf(m);
          (years[y] = years[y] || []).push(m);
        });
      body.replaceChildren.apply(
        body,
        Object.keys(years)
          .map(Number)
          .sort(function (a, b) {
            return b - a;
          })
          .map(function (y) {
            return h(
              "section",
              { class: "box" },
              h(
                "div",
                { class: "boxhd" },
                h("h2", null, "April " + y + " to March " + (y + 1)),
                h("b", { class: "num" }, money(F.fy(y)))
              ),
              h(
                "div",
                { class: "table-wrap" },
                h(
                  "table",
                  { class: "click" },
                  h(
                    "thead",
                    null,
                    h(
                      "tr",
                      null,
                      h("th", null, "Month"),
                      h("th", { class: "r" }, "Received"),
                      h("th", { class: "r" }, "Billed"),
                      h("th", { class: "r lg" }, "Payments")
                    )
                  ),
                  h(
                    "tbody",
                    null,
                    years[y].map(function (m) {
                      var r = F.by[m];
                      return h(
                        "tr",
                        {
                          onclick: function () {
                            monthSheet(m);
                          }
                        },
                        h(
                          "td",
                          null,
                          h("button", { class: "link", type: "button", "aria-label": "Open " + monL(m) }, monL(m))
                        ),
                        h("td", { class: "r num" }, h("b", null, r ? money(r.amt) : "0")),
                        h("td", { class: "r num" }, F.billed[m] ? money(F.billed[m]) : "0"),
                        h("td", { class: "r num lg" }, r && r.n ? String(r.n) : r && r.old ? "Month total" : "0")
                      );
                    })
                  )
                )
              )
            );
          })
      );
    }
    root.append(head, body);
    return {
      title: function () {
        return "Cash inflow";
      },
      sub: function () {
        return "Money received, month by month";
      },
      el: root,
      refresh: draw
    };
  }
  function monthSheet(m) {
    var F = flow(),
      r = F.by[m],
      rows = S.receipts
        .filter(function (x) {
          return (x.date || "").slice(0, 7) === m;
        })
        .sort(byDate);
    openSheet(
      monL(m),
      h(
        "div",
        { class: "stack" },
        h(
          "div",
          { class: "totals" },
          h("div", { class: "big" }, h("span", null, "Received"), h("span", { class: "num" }, money(r ? r.amt : 0))),
          h("div", null, h("span", null, "Billed in this month"), h("span", { class: "num" }, money(F.billed[m] || 0)))
        ),
        rows.length
          ? h("ul", { class: "flist" }, rows.map(receiptRow))
          : h("div", { class: "empty" }, "No payments in this month.")
      ),
      {
        guard: false,
        foot: [
          btn(
            "Add payment",
            "plus",
            function () {
              paySheet(null, null, m);
            },
            "primary grow"
          ),
          btn("Add month total", null, function () {
            olderSheet(fyOf(m));
          })
        ]
      }
    );
  }

  /* one payment. rec: edit this one, inv: money for this invoice */
  function paySheet(rec, inv, month) {
    var isNew = !rec,
      d = rec || {},
      now = iso(today()),
      old = rec && rec.invoiceId ? byId(S.invoices, rec.invoiceId) : null,
      cur = inv || old || null;
    var dt = d.date || (month && month !== thisMonth() ? month + "-01" : now);
    function leftOf(i) {
      var p = payInfo(i),
        mine = rec && rec.invoiceId === i.id ? num(rec.amount) : 0;
      return i.settled || p.old ? Math.max(0, r2(p.g - (paidMap()[i.id] || 0) + mine)) : r2(p.left + mine);
    }
    var f = {
      amt: inp("p-amt", "number", isNew ? (cur ? leftOf(cur) : "") : d.amount, {
        inputmode: "decimal",
        min: "0",
        step: "any",
        class: "huge",
        placeholder: "0"
      }),
      date: inp("p-date", "date", dt, { max: now }),
      mode: sel(MODES, d.mode || "UPI", "p-mode"),
      from: inp("p-from", "text", d.from || (cur ? cur.custName : ""), { list: "p-cust", autocomplete: "off" }),
      note: inp("p-note", "text", d.note, { placeholder: "Optional, for example cheque number" }),
      /* what the customer kept back and paid to the tax office for J Fire. It is no money in the bank, but it closes the bill */
      tds: inp("p-tds", "number", num(d.tds) || "", { inputmode: "decimal", min: "0", step: "any", placeholder: "0" })
    };
    var choices = pendingBills()
      .map(function (x) {
        return x.i;
      })
      .concat(
        S.invoices.filter(function (i) {
          return i.docType === "PROFORMA INVOICE" && leftOf(i) > 0.5;
        })
      );
    if (cur && choices.indexOf(cur) < 0) choices.unshift(cur);
    f.inv = h(
      "select",
      { id: "p-inv" },
      h("option", { value: "" }, "Not linked to an invoice"),
      choices.map(function (i) {
        return h(
          "option",
          { value: i.id, selected: cur && i.id === cur.id },
          (i.no || "") + " · " + (i.custName || "Customer") + " · " + money(leftOf(i)) + " due"
        );
      })
    );
    f.inv.value = cur ? cur.id : "";
    var full = h("input", { type: "checkbox", id: "p-full" }),
      fullRow = h(
        "label",
        { class: "check" },
        full,
        h("span", null, "Nothing more is due on this invoice (the rest is TDS or discount)")
      );
    full.checked = !!(cur && cur.settled);
    function upd() {
      fullRow.hidden = !cur || num(f.amt.value) >= leftOf(cur) - 0.5 || !num(f.amt.value);
      if (!fullRow.hidden && num(f.tds.value) > 0) full.checked = num(f.amt.value) + num(f.tds.value) >= leftOf(cur) - 1;
    }
    f.tds.addEventListener("input", upd);
    f.inv.addEventListener("change", function () {
      cur = byId(S.invoices, f.inv.value);
      if (cur) {
        f.from.value = cur.custName || "";
        f.amt.value = leftOf(cur);
      }
      upd();
    });
    f.amt.addEventListener("input", upd);
    upd();
    async function save() {
      var a = r2(num(f.amt.value));
      if (a <= 0) {
        toast("Enter the amount received", true);
        f.amt.focus();
        return;
      }
      if (!f.date.value) {
        toast("Pick the date the money came in", true);
        return;
      }
      if (f.date.value > now) {
        toast("The date is in the future. Pick today or an earlier date.", true);
        return;
      }
      var o = {
          date: f.date.value,
          amount: a,
          from: f.from.value.trim(),
          mode: f.mode.value,
          note: f.note.value.trim(),
          invoiceId: cur ? cur.id : null,
          invoiceNo: cur ? cur.no || "" : "",
          by: d.by || who(),
          created: d.created || new Date().toISOString()
        },
        id = isNew ? newId("receipts") : rec.id,
        done = !fullRow.hidden && full.checked;
      if (num(f.tds.value) > 0) o.tds = r2(num(f.tds.value));
      if (d.from9) o.from9 = d.from9;
      var ops = [{ path: "receipts/" + id, d: o }];
      if (cur && !!cur.settled !== done) {
        var iv = Object.assign({}, cur, { settled: done });
        delete iv.id;
        ops.push({ path: "invoices/" + cur.id, d: iv });
      }
      var ok = await write(function () {
        return db.batch(ops);
      }, "Payment saved");
      if (ok) closeSheet();
    }
    return openSheet(
      isNew ? "Add payment" : "Edit payment",
      h(
        "div",
        { class: "stack" },
        custList("p-cust"),
        fld("Amount received (₹)", f.amt),
        h("div", { class: "grid2" }, fld("Date received", f.date), fld("How it was paid", f.mode)),
        fld("For invoice", f.inv),
        fld("Tax cut by the customer, TDS (₹)", f.tds),
        fullRow,
        fld("Received from", f.from),
        fld("Note", f.note),
        d.by ? h("p", { class: "note" }, "Added by " + d.by) : null
      ),
      {
        rec: rec && rec.id && !isNew ? "receipts/" + rec.id : null, foot: [
          btn("Save payment", null, save, "primary grow"),
          !isNew
            ? delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("receipts").doc(rec.id).delete();
                }, "Payment deleted");
                if (ok) closeSheet();
              })
            : null
        ]
      }
    );
  }

  /* totals for older months, one amount a month */
  function olderSheet(y0) {
    var now = thisMonth(),
      fy = typeof y0 === "number" ? y0 : fyOf(now),
      vals = {},
      was = {};
    S.receipts.forEach(function (r) {
      if (r.kind === "month") {
        was[r.date.slice(0, 7)] = num(r.amount);
        vals[r.date.slice(0, 7)] = String(num(r.amount));
      }
    });
    var years = [];
    for (var y = fyOf(now); y >= fyOf(now) - 20; y--) years.push([String(y), "April " + y + " to March " + (y + 1)]);
    var ys = sel(years, String(fy), "o-year"),
      grid = h("div", { class: "ogrid" }),
      tot = h("div", { class: "totals" }),
      F = flow();
    function sum() {
      var s = 0,
        k = fy + "-04";
      monthSpan(k, fy + 1 + "-03").forEach(function (m) {
        s += num(vals[m]);
      });
      tot.replaceChildren(
        h("div", { class: "big" }, h("span", null, "Older months in this year"), h("span", { class: "num" }, money(s)))
      );
    }
    function draw() {
      grid.replaceChildren.apply(
        grid,
        monthSpan(fy + "-04", fy + 1 + "-03")
          .filter(function (m) {
            return m <= now;
          })
          .map(function (m) {
            var r = F.by[m],
              sep = r ? r2(r.amt - r.old) : 0,
              i = h("input", {
                type: "number",
                inputmode: "decimal",
                min: "0",
                step: "any",
                id: "o-" + m,
                placeholder: "0",
                value: vals[m] || ""
              });
            i.addEventListener("input", function () {
              vals[m] = i.value;
              sum();
            });
            return fld(monL(m), i, sep ? money(sep) + " already added as single payments" : "");
          })
      );
      sum();
    }
    ys.addEventListener("change", function (e) {
      e.stopPropagation();
      fy = +ys.value;
      draw();
    });
    draw();
    async function save() {
      var ch = Object.keys(vals).filter(function (m) {
        return r2(num(vals[m])) !== (was[m] || 0);
      });
      if (!ch.length) {
        closeSheet();
        return;
      }
      var ok = await write(
        function () {
          return db.batch(
            ch.map(function (m) {
              var a = r2(num(vals[m]));
              return a > 0
                ? {
                    path: "receipts/m-" + m,
                    d: {
                      kind: "month",
                      date: m + "-01",
                      amount: a,
                      from: "",
                      mode: "",
                      note: "",
                      invoiceId: null,
                      by: who(),
                      created: new Date().toISOString()
                    }
                  }
                : { path: "receipts/m-" + m, x: true };
            })
          );
        },
        ch.length + (ch.length === 1 ? " month saved" : " months saved")
      );
      if (ok) closeSheet();
    }
    openSheet(
      "Add older months",
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "note" },
          "Enter the total money received in each month. If you also added single payments for a month, enter only the rest here so nothing is counted twice."
        ),
        h("div", { "data-free": "1" }, fld("Year", ys)),
        grid,
        tot,
        h("p", { class: "note" }, "Have the details in Excel? Use Import a list on the Cash inflow page instead.")
      ),
      { foot: [btn("Save months", null, save, "primary grow")] }
    );
  }

  /* invoices marked paid before payment dates were tracked */
  function oldPaidSheet() {
    var rows = oldPaid().map(function (i) {
      return { i: i, on: true, date: i.date || iso(today()), amt: grandOf(i) };
    });
    if (!rows.length) return;
    openSheet(
      "Add payment dates",
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "note" },
          "Set the date each payment came in. The invoice date is filled in to start with, so change it where the money came later."
        ),
        rows.map(function (r, n) {
          var c = h("input", { type: "checkbox", id: "op-" + n }),
            d = inp("opd-" + n, "date", r.date, { max: iso(today()) }),
            a = inp("opa-" + n, "number", r.amt, { inputmode: "decimal", step: "any" });
          c.checked = true;
          c.addEventListener("change", function () {
            r.on = c.checked;
          });
          d.addEventListener("input", function () {
            r.date = d.value;
          });
          a.addEventListener("input", function () {
            r.amt = a.value;
          });
          return h(
            "div",
            { class: "irow" },
            h(
              "label",
              { class: "check" },
              c,
              h("span", null, h("b", null, r.i.custName || "Customer"), " " + (r.i.no || ""))
            ),
            h("div", { class: "grid2" }, fld("Date received", d), fld("Amount (₹)", a))
          );
        })
      ),
      {
        foot: [
          btn(
            "Save payments",
            null,
            async function () {
              var go = rows.filter(function (r) {
                return r.on && num(r.amt) > 0 && r.date;
              });
              if (
                go.some(function (r) {
                  return r.date > iso(today());
                })
              ) {
                toast("One date is in the future. Pick today or an earlier date.", true);
                return;
              }
              var ok = await write(
                function () {
                  return db.batch(
                    go.map(function (g) {
                      return {
                        path: "receipts/inv-" + g.i.id,
                        d: {
                          date: g.date,
                          amount: r2(num(g.amt)),
                          from: g.i.custName || "",
                          mode: "Other",
                          note: "",
                          invoiceId: g.i.id,
                          invoiceNo: g.i.no || "",
                          by: who(),
                          created: new Date().toISOString()
                        }
                      };
                    })
                  );
                },
                go.length + (go.length === 1 ? " payment saved" : " payments saved")
              );
              if (ok) closeSheet();
            },
            "primary grow"
          )
        ]
      }
    );
  }

  /* ===== PDF: cash inflow report ===== */
  function inPeriod(from, to) {
    return S.receipts
      .filter(function (r) {
        return r.date && num(r.amount) && r.date >= from && r.date <= to;
      })
      .sort(function (a, b) {
        return a.date.localeCompare(b.date);
      });
  }
  function pdfInflow(from, to) {
    var b = biz(),
      c = newPdf(),
      rs = inPeriod(from, to),
      tot = 0,
      n = 0,
      modes = {},
      by = {},
      bills = S.invoices.filter(function (i) {
        return isBill(i) && i.date >= from && i.date <= to;
      }),
      bl = {},
      bt = 0;
    rs.forEach(function (r) {
      var a = num(r.amount),
        m = r.date.slice(0, 7),
        k = r.kind === "month" ? "Month totals (older data)" : r.mode || "Other";
      tot = r2(tot + a);
      if (r.kind !== "month") n++;
      var x = by[m] || (by[m] = { a: 0, n: 0 });
      x.a = r2(x.a + a);
      if (r.kind !== "month") x.n++;
      var y = modes[k] || (modes[k] = { a: 0, n: 0 });
      y.a = r2(y.a + a);
      if (r.kind !== "month") y.n++;
    });
    var add = function (x, sign) {
      var g = sign * grandOf(x),
        m = x.date.slice(0, 7);
      bt = r2(bt + g);
      bl[m] = r2((bl[m] || 0) + g);
    };
    bills.forEach(function (i) {
      add(i, 1);
    });
    S.creditnotes.forEach(function (x) {
      if (x.date >= from && x.date <= to) add(x, -1);
    }); /* a credit note lowers what was billed */
    letterhead(c, b, "CASH INFLOW REPORT", "PERIOD " + dmy(from) + " TO " + dmy(to));
    var due = pendingBills().reduce(function (s, x) {
      return s + x.p.left;
    }, 0);
    secHead(c, "SUMMARY");
    table(
      c,
      [
        { w: 44.9, a: "r" },
        { w: 44.9, a: "r" },
        { w: 44.9, a: "r" },
        { w: 44.9, a: "r" }
      ],
      ["Money received", "Single payments", "Billed in this period", "Still to collect today"],
      [{ bold: true, cells: ["Rs. " + m2(tot), String(n), "Rs. " + m2(bt), "Rs. " + m2(due)] }],
      { size: 10, minH: 9 }
    );
    var ms = Object.keys(by).concat(Object.keys(bl)).sort(),
      span = ms.length ? monthSpan(ms[0], ms[ms.length - 1]) : [];
    c.y += 4;
    secHead(c, "MONTH BY MONTH");
    table(
      c,
      [{ w: 64 }, { w: 29, a: "r" }, { w: 43, a: "r" }, { w: 43.6, a: "r" }],
      ["Month", "Payments", "Billed (Rs.)", "Received (Rs.)"],
      (span.length
        ? span.map(function (m) {
            return [
              monL(m),
              by[m] ? (by[m].n ? String(by[m].n) : "Month total") : "0",
              m2(bl[m] || 0),
              m2(by[m] ? by[m].a : 0)
            ];
          })
        : [["No payments in this period", "", "", ""]]
      ).concat([{ bold: true, cells: ["TOTAL", String(n), m2(bt), m2(tot)] }]),
      { minH: 6.2 }
    );
    var mk = Object.keys(modes).sort(function (a, z) {
      return modes[z].a - modes[a].a;
    });
    if (mk.length) {
      c.y += 4;
      need(c, 20 + Math.min(mk.length, 4) * 6.4);
      secHead(c, "HOW IT WAS PAID");
      table(
        c,
        [{ w: 74 }, { w: 29, a: "r" }, { w: 43, a: "r" }, { w: 33.6, a: "r" }],
        ["Method", "Payments", "Received (Rs.)", "Share"],
        mk.map(function (k) {
          return [k, String(modes[k].n), m2(modes[k].a), tot ? ((modes[k].a / tot) * 100).toFixed(1) + "%" : ""];
        }),
        { minH: 6.2 }
      );
    }
    if (rs.length) {
      c.y += 4;
      need(c, 40);
      secHead(c, "PAYMENTS");
      table(
        c,
        [{ w: 22 }, { w: 66 }, { w: 26 }, { w: 30 }, { w: 35.6, a: "r" }],
        ["Date", "Received from", "Against", "Method", "Amount (Rs.)"],
        rs
          .map(function (r) {
            return r.kind === "month"
              ? [monS(r.date.slice(0, 7)), "Month total (older data)", "", "", m2(r.amount)]
              : [
                  dmy(r.date),
                  (r.from || "") + (r.note ? " (" + r.note + ")" : ""),
                  r.invoiceNo || "",
                  r.mode || "",
                  m2(r.amount)
                ];
          })
          .concat([{ bold: true, cells: ["TOTAL", "", "", "", m2(tot)] }]),
        { size: 8.3, minH: 6 }
      );
    }
    footers(c, "Money received as entered in J Fire Desk.");
    return c;
  }
  function reportSheet() {
    var F = flow(),
      t = iso(today());
    var P = periods().concat([
        ["Overall", [F.first, F.billedFrom ? F.billedFrom + "-01" : ""].filter(Boolean).sort()[0] || t, t]
      ]),
      cur = "This year";
    var a = inp("r-from", "date", P[2][1], { max: t }),
      b = inp("r-to", "date", P[2][2], { max: t }),
      chips = h("div"),
      tot = h("div", { class: "totals" });
    function draw() {
      chips.replaceChildren(
        chipRow(
          P.map(function (p) {
            return p[0];
          }),
          cur,
          function (v) {
            cur = v;
            var p = P.filter(function (x) {
              return x[0] === v;
            })[0];
            a.value = p[1];
            b.value = p[2];
            draw();
          }
        )
      );
      var rs = a.value && b.value ? inPeriod(a.value, b.value) : [];
      tot.replaceChildren(
        h(
          "div",
          { class: "big" },
          h("span", null, "Received in this period"),
          h(
            "span",
            { class: "num" },
            money(
              rs.reduce(function (s, r) {
                return s + num(r.amount);
              }, 0)
            )
          )
        )
      );
    }
    function bad() {
      var x = !a.value || !b.value || a.value > b.value;
      if (x) toast("Check the dates. The first date must be before the second.", true);
      return x;
    }
    [a, b].forEach(function (x) {
      x.addEventListener("input", function () {
        cur = "";
        draw();
      });
    });
    draw();
    openSheet(
      "Cash inflow report",
      h("div", { class: "stack" }, chips, h("div", { class: "grid2" }, fld("From", a), fld("To", b)), tot),
      {
        guard: false,
        foot: [
          btn(
            "Share",
            "share",
            function () {
              if (bad()) return;
              var from = a.value,
                to = b.value;
              shareSheet9({
                title: "the cash inflow",
                name: "Cash inflow " + dmy(from) + " to " + dmy(to),
                key: "report/inflow/" + from + "/" + to,
                pdf: function () {
                  return pdfInflow(from, to);
                },
                xls: function () {
                  return xlsInflow(from, to);
                }
              });
            },
            "primary grow"
          )
        ]
      }
    );
  }

  /* ==========================================================
   PART 14. PURCHASES, EXPENSES AND PROFIT
   Supplier bills and their payments, what is spent, profit of each month
   ========================================================== */
  /* ===== Purchases and expenses: money that goes out ===== */
  function supplierLine(p) {
    return ["Bill " + (p.no || "without number"), fmtDate(p.date)].join(" · ");
  }
  function monthSum(list, m, val) {
    return list.reduce(function (s, x) {
      return (x.date || "").slice(0, 7) === m ? r2(s + val(x)) : s;
    }, 0);
  }
  function spendView() {
    var root = h("div", { class: "stack" }),
      head = h("div", { class: "stack" }),
      body = h("div", { class: "stack" }),
      chips = h("div"),
      list = h("div", { class: "stack" }),
      elist = h("div", { class: "stack" });
    var q = h("input", {
        class: "search",
        type: "search",
        id: "buySearch",
        placeholder: "Search supplier or bill number",
        "aria-label": "Search purchases",
        oninput: typed(
          function (v) {
            VS.buyQ = v;
          },
          function () {
            buys();
          }
        )
      }),
      eq = h("input", {
        class: "search",
        type: "search",
        id: "spendSearch",
        placeholder: "Search what for, name or note",
        "aria-label": "Search expenses",
        oninput: typed(
          function (v) {
            VS.spendQ = v;
          },
          function () {
            costs();
          }
        )
      });
    function buys() {
      var s = String(VS.buyQ || "")
          .trim()
          .toLowerCase(),
        f = VS.buyFilter;
      chips.replaceChildren(
        chipRow(["All", "To pay"], f, function (v) {
          VS.buyFilter = v;
          buys();
        })
      );
      var r = S.purchases
          .filter(function (p) {
            return (
              (f === "All" || purInfo(p).left > 0) &&
              (!s || [p.supplier, p.no, p.gstin, whatItems(p.items)].join(" ").toLowerCase().indexOf(s) >= 0)
            );
          })
          .sort(byDate),
        P = paged(r, "buys", 24, f + "|" + s, buys, list);
      fill(
        list,
        r.length
          ? h(
              "div",
              { class: "cards" },
              P.rows.map(function (p) {
                var i = purInfo(p);
                return h(
                  "article",
                  { class: "box dcard" },
                  K.byLine("purchases/" + p.id),
                  h(
                    "button",
                    {
                      type: "button",
                      class: "dgo",
                      onclick: function () {
                        purchaseSheet(p);
                      }
                    },
                    h(
                      "span",
                      { class: "row" },
                      h("b", null, p.supplier || "Supplier"),
                      h("b", { class: "num" }, money(i.g))
                    ),
                    h("span", { class: "row" }, h("span", { class: "sub" }, supplierLine(p)), pill(i.s, PAYLOOK[i.s])),
                    h("span", { class: "sub" }, whatItems(p.items)),
                    i.left && i.paid
                      ? [
                          h(
                            "span",
                            { class: "sub" },
                            "Paid " + money(i.paid) + " of " + money(i.g) + ". Balance " + money(i.left)
                          ),
                          prog(i.paid / i.g)
                        ]
                      : null
                  ),
                  i.left
                    ? h(
                        "div",
                        { class: "actions" },
                        btn(
                          "Pay " + money(i.left),
                          "indian-rupee",
                          function () {
                            supplierPay(p);
                          },
                          "small"
                        )
                      )
                    : null
                );
              })
            )
          : emptyMsg(
              "purchases",
              0,
              S.purchases.length
                ? f === "To pay"
                  ? "No supplier is waiting for money."
                  : "No purchase matches."
                : "No purchases yet. Tap Add purchase when a supplier’s bill comes in."
            ),
        P.bar
      );
    }
    function costs() {
      var s = String(VS.spendQ || "")
          .trim()
          .toLowerCase(),
        r = S.expenses
          .filter(function (e) {
            return !s || [e.cat, e.to, e.note, e.mode, e.amount].join(" ").toLowerCase().indexOf(s) >= 0;
          })
          .sort(byDate),
        P = paged(r, "spend", 40, s, costs, elist);
      if (!r.length) {
        elist.replaceChildren(
          emptyMsg(
            "expenses",
            0,
            S.expenses.length
              ? "No expense matches."
              : "No expenses yet. Add what you pay for: salary, petrol, rent, tools and so on."
          )
        );
        return;
      }
      var out = byMonth(
        P.rows,
        function (e) {
          return lineBtn(
            "coins",
            e.to || e.cat || "Expense",
            [e.to ? e.cat : "", fmtDate(e.date), e.mode, e.note, K.byWho("expenses/" + e.id)].filter(Boolean).join(" · "),
            h("b", { class: "num" }, money(e.amount)),
            function () {
              expenseSheet(e);
            }
          );
        },
        s
          ? null
          : function (m) {
              return money(
                monthSum(S.expenses, m, function (e) {
                  return num(e.amount);
                })
              );
            }
      );
      fill(elist, out, P.bar);
    }
    function draw() {
      if (eq.value !== String(VS.spendQ || "")) eq.value = VS.spendQ || "";
      var m = thisMonth(),
        due = toPay(),
        nb = S.purchases.filter(function (p) {
          return (p.date || "").slice(0, 7) === m;
        }).length,
        buy = VS.spendTab === "buy";
      head.replaceChildren(
        strip([
          [
            "Purchases this month",
            fitMoney(monthSum(S.purchases, m, grandOf)),
            nb + (nb === 1 ? " bill" : " bills") + ", with GST"
          ],
          [
            "Expenses this month",
            fitMoney(
              monthSum(S.expenses, m, function (e) {
                return num(e.amount);
              })
            ),
            monL(m)
          ],
          [
            "To pay suppliers",
            fitMoney(
              due.reduce(function (s, x) {
                return s + x.i.left;
              }, 0)
            ),
            due.length + (due.length === 1 ? " bill" : " bills")
          ]
        ]),
        bar(
          btn(
            "Add purchase",
            "plus",
            function () {
              purchaseSheet(null);
            },
            buy ? "primary" : ""
          ),
          btn(
            "Add expense",
            "plus",
            function () {
              expenseSheet(null);
            },
            buy ? "" : "primary"
          ),
          btn("See profit", "trending-up", function () {
            nav("profit");
          }),
          takeBtn(buy ? "purchases" : "expenses")
        ),
        seg(
          [
            ["buy", "Purchases"],
            ["spend", "Expenses"]
          ],
          VS.spendTab,
          function (v) {
            VS.spendTab = v;
            draw();
          },
          "Purchases or expenses"
        )
      );
      if (buy) {
        if (list.parentNode !== body) body.replaceChildren(q, chips, list);
        buys();
      } else {
        if (elist.parentNode !== body) body.replaceChildren(eq, elist);
        costs();
      }
    }
    root.append(head, body);
    return {
      title: function () {
        return VS.spendTab === "buy" ? "Purchases" : "Expenses";
      },
      sub: function () {
        return "What you buy and what you spend";
      },
      el: root,
      refresh: draw
    };
  }

  /* a first guess for a new name on a bill: equipment, spare, or nothing for the stock */
  function guessKind(n) {
    return /transport|freight|courier|packing|labou?r|service|charge/i.test(n)
      ? ""
      : /valve|gauge|hose|horn|pin|powder|gas\b|foam|washer|bracket|stand|label|nozzle|spare|cable|wire|battery/i.test(
            n
          )
        ? "Spare"
        : /extinguisher|panel|detector|hydrant|pump|sprinkler|alarm|hooter|sounder|sign|light|reel/i.test(n)
          ? "Equipment"
          : "Spare";
  }
  /* one supplier's bill */
  function purchaseSheet(p0, o) {
    o = o || {};
    var isNew = !p0 || !!o.copy,
      b = biz(),
      d = p0
        ? clone(p0)
        : { no: "", date: iso(today()), supplier: "", gstin: "", phone: "", gstMode: "Auto", items: [] };
    if (o.copy && !o.read) {
      d.no = "";
      d.date = iso(today());
    }
    var items = (d.items || []).map(function (i) {
        return Object.assign({}, i);
      }),
      totals = h("div", { class: "totals" }),
      payBox = h("div", { class: "stack" }),
      gnote = h("p", { class: "note" }),
      kinds = new WeakMap();
    var f = {
      sup: inp("b-sup", "text", d.supplier, { list: "b-sups", autocomplete: "off" }),
      no: inp("b-no", "text", d.no),
      date: inp("b-date", "date", d.date, { max: iso(today()) }),
      gstin: inp("b-gstin", "text", d.gstin, { autocapitalize: "characters" }),
      phone: inp("b-phone", "text", d.phone),
      mode: sel(["Auto", "Intra-State", "Inter-State"], d.gstMode || "Auto", "b-mode"),
      notes: area("b-notes", d.notes, 2),
      kept: K.keepBox(isNew && o.copy && !o.read ? [] : d.files, markDirty),
      got: inp("b-got", "number", "", { inputmode: "decimal", min: "0", step: "any", placeholder: "0" }),
      gotDate: inp("b-gotd", "date", iso(today()), { max: iso(today()) }),
      gotMode: sel(MODES, "Bank transfer", "b-gotm")
    };
    /* suppliers from earlier bills: choosing one fills in the GSTIN and phone */
    var known = {};
    S.purchases
      .slice()
      .sort(byDate)
      .forEach(function (p) {
        var k = custKey(p.supplier);
        if (k && !known[k]) known[k] = p;
      });
    f.sup.addEventListener("change", function () {
      var p = known[custKey(f.sup.value)];
      if (!p) return;
      if (!f.gstin.value) f.gstin.value = p.gstin || "";
      if (!f.phone.value) f.phone.value = p.phone || "";
      sum();
    });
    function cur() {
      return {
        supplier: f.sup.value.trim(),
        gstin: f.gstin.value.trim().toUpperCase(),
        gstMode: f.mode.value,
        items: items
      };
    }
    function sum() {
      var c = cur(),
        k = calcInv({ items: c.items, gstMode: c.gstMode, custGstin: c.gstin }, b),
        r = [["Without GST", k.taxable]].concat(
          k.intra
            ? [
                ["CGST", k.cgst],
                ["SGST", k.sgst]
              ]
            : [["IGST", k.igst]],
          [["Round off", k.round]]
        );
      totals.replaceChildren.apply(
        totals,
        r
          .map(function (x) {
            return h("div", null, h("span", null, x[0]), h("span", { class: "num" }, m2(x[1])));
          })
          .concat([
            h("div", { class: "big" }, h("span", null, "Bill total"), h("span", { class: "num" }, "₹ " + m2(k.grand)))
          ])
      );
      var g = c.gstin;
      gnote.textContent = !g
        ? "Without a GSTIN the bill counts as one from Tamil Nadu."
        : g.length !== 15
          ? "A GSTIN has 15 characters. Check it on the bill."
          : stateOf(g)
            ? "State: " + stateOf(g)
            : "Unknown state code in GSTIN.";
    }
    [f.gstin, f.mode].forEach(function (e) {
      e.addEventListener("input", sum);
      e.addEventListener("change", sum);
    });
    /* an item that is not in the list yet can go into it at once, so that the stock is counted */
    function goesTo(it) {
      if (!(it.desc || "").trim() || itemIndex().of(it)) return null;
      var s = kinds.get(it);
      if (!s) {
        s = sel(
          [
            ["Equipment", "New item: add to my stock as equipment"],
            ["Spare", "New item: add to my stock as a spare"],
            ["", "Not for the stock"]
          ],
          "",
          "",
          "Where it goes"
        );
        s.addEventListener("change", function () {
          it.newKind = s.value;
          it.chosen = true;
        });
        kinds.set(it, s);
      }
      if (!it.chosen) s.value = it.newKind = guessKind(it.desc);
      return s;
    }
    var ed = lineEditor({
      pre: "b",
      items: function () {
        return items;
      },
      priced: true,
      goods: true,
      rateName: "Purchase price (₹)",
      what: "What did you buy?",
      hint: function (it) {
        return [inStock(it)];
      },
      extra: goesTo,
      changed: sum,
      empty: "Nothing on this bill yet. Pick from your item list, or add a blank line."
    });
    function drawPay() {
      if (isNew) {
        payBox.replaceChildren(
          h("h4", null, "Paid already"),
          h(
            "div",
            { class: "grid3" },
            fld("Amount (₹)", f.got),
            fld("Date paid", f.gotDate),
            fld("How it was paid", f.gotMode)
          ),
          h("p", { class: "note" }, "Leave it at 0 if the bill is not paid yet. You can add payments later.")
        );
        return;
      }
      var now = byId(S.purchases, p0.id) || p0,
        i = purInfo(now);
      payBox.replaceChildren(
        h("h4", null, "Payments to the supplier"),
        (now.pays || []).length
          ? h(
              "ul",
              { class: "flist" },
              now.pays.map(function (x, n) {
                return lineBtn(
                  "indian-rupee",
                  money(x.amount),
                  [fmtDate(x.date), x.mode, x.note].filter(Boolean).join(" · "),
                  null,
                  function () {
                    over(supplierPay(now, n), drawPay);
                  }
                );
              })
            )
          : h("p", { class: "note" }, "Nothing paid yet."),
        h(
          "div",
          { class: "actions" },
          btn(
            i.left ? "Add payment (" + money(i.left) + " to pay)" : "Add payment",
            "plus",
            function () {
              over(supplierPay(now), drawPay);
            },
            "small"
          ),
          i.left ? null : pill("Paid", "ok")
        )
      );
    }
    async function save() {
      var c = cur(),
        lines = cleanLines(items),
        no = f.no.value.trim();
      if (!c.supplier) {
        toast("Type the supplier’s name", true);
        f.sup.focus();
        return;
      }
      if (!lines.length) {
        toast("Add what you bought", true);
        return;
      }
      if (!f.date.value || f.date.value > iso(today())) {
        toast("Pick the date of the bill, today or earlier", true);
        return;
      }
      if (
        no &&
        S.purchases.some(function (p) {
          return (
            (isNew || p.id !== p0.id) &&
            custKey(p.supplier) === custKey(c.supplier) &&
            custKey(p.no) === custKey(no) &&
            fyOf((p.date || "").slice(0, 7)) === fyOf(f.date.value.slice(0, 7))
          );
        }) &&
        save.twice !== no
      ) {
        save.twice = no;
        toast("Bill " + no + " of this supplier is already saved. Save again to keep both.", true);
        return;
      }
      var got = isNew ? r2(num(f.got.value)) : 0;
      if (got > 0 && (!f.gotDate.value || f.gotDate.value > iso(today()))) {
        toast("Check the date of the payment", true);
        return;
      }
      var ops = [],
        made = 0,
        use = items.filter(function (i) {
          return (i.desc || "").trim() || num(i.rate);
        });
      use.forEach(function (it, n) {
        var li = itemIndex().of(it);
        if (li) lines[n].itemId = li.id;
        else if (it.newKind && (it.desc || "").trim()) {
          var same = ops.filter(function (x) {
              return x.d.name && custKey(x.d.name) === custKey(it.desc);
            })[0],
            id = same ? same.path.split("/")[1] : newId("items");
          if (!same) {
            ops.push(
              itemOp(id, {
                name: it.desc,
                kind: it.newKind,
                unit: it.unit || "Nos",
                hsn: it.hsn,
                rate: null,
                gst: num(it.gst)
              })
            );
            made++;
          }
          lines[n].itemId = id;
        }
      });
      var old = isNew ? { pays: [], by: who(), created: stamp() } : bare(byId(S.purchases, p0.id) || p0),
        rec = Object.assign(old, c, {
          items: lines,
          no: no,
          date: f.date.value,
          phone: f.phone.value.trim(),
          notes: f.notes.value.trim(),
          files: f.kept.list()
        });
      if (got > 0)
        rec.pays = [{ date: f.gotDate.value, amount: got, mode: f.gotMode.value, note: "", by: who(), at: stamp() }];
      var pid = isNew ? newId("purchases") : p0.id;
      ops.push({ path: "purchases/" + pid, d: rec });
      var ok = await write(
        function () {
          return db.batch(ops);
        },
        "Purchase saved" + (made ? ", " + made + (made === 1 ? " new item" : " new items") + " in your list" : "")
      );
      if (ok) {
        if (o.saved) o.saved(pid);
        VS.spendTab = "buy";
        closeSheet();
      }
    }
    sum();
    drawPay();
    return openSheet(
      isNew ? "Add purchase" : "Purchase from " + (d.supplier || "supplier"),
      h(
        "div",
        { class: "stack" },
        h(
          "datalist",
          { id: "b-sups" },
          Object.keys(known).map(function (k) {
            return h("option", { value: known[k].supplier });
          })
        ),
        h(
          "div",
          { class: "grid2 one" },
          fld("Supplier", f.sup),
          h("div", { class: "grid2" }, fld("Bill number", f.no), fld("Bill date", f.date)),
          h("div", { class: "grid2" }, fld("Supplier’s GSTIN", f.gstin), fld("Phone", f.phone))
        ),
        gnote,
        h("h4", null, "What you bought"),
        ed.el,
        h(
          "div",
          { class: "actions" },
          btn(
            "Pick from my list",
            "package",
            function () {
              pickItems(
                items.map(function (i) {
                  return i.itemId;
                }),
                false,
                function (l) {
                  items = items
                    .filter(function (i) {
                      return (i.desc || "").trim() || num(i.rate);
                    })
                    .concat(l);
                  markDirty();
                  ed.draw();
                  sum();
                },
                { mode: "buy" }
              );
            },
            "dark"
          ),
          btn("Blank line", "plus", function () {
            items.push(blankItem(18));
            markDirty();
            ed.draw();
            ed.focus();
          })
        ),
        totals,
        payBox,
        h(
          "details",
          { class: "more-box", open: !!d.notes },
          h("summary", null, "GST type and note"),
          h("div", { class: "stack" }, fld("GST type", f.mode), fld("Note", f.notes), f.kept.el)
        ),
        h("p", { class: "note" }, "Equipment and spares on this bill are added to your stock on the bill date."),
        isNew
          ? null
          : h(
              "div",
              { class: "actions" },
              btn("Make a copy", "copy", function () {
                closeSheet(function () {
                  purchaseSheet(byId(S.purchases, p0.id) || p0, { copy: true });
                });
              }),
              delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("purchases").doc(p0.id).delete();
                }, "Purchase deleted. Its goods are out of the stock again.");
                if (ok) closeSheet();
              })
            )
      ),
      { wide: true, rec: p0 && p0.id && !isNew ? "purchases/" + p0.id : null, foot: [btn("Save purchase", null, save, "primary grow")] }
    );
  }

  /* one payment to a supplier. n: change this one */
  function supplierPay(p0, n) {
    var p = byId(S.purchases, p0.id) || p0,
      x = n == null ? null : p.pays[n],
      i = purInfo(p),
      left = r2(i.left + (x ? num(x.amount) : 0)),
      f = {
        amt: inp("sp-amt", "number", x ? x.amount : left || "", {
          inputmode: "decimal",
          min: "0",
          step: "any",
          class: "huge",
          placeholder: "0"
        }),
        date: inp("sp-date", "date", x ? x.date : iso(today()), { max: iso(today()) }),
        mode: sel(
          MODES.concat("TDS cut", x && MODES.concat("TDS cut").indexOf(x.mode) < 0 ? [x.mode] : []),
          x ? x.mode : "Bank transfer",
          "sp-mode"
        ),
        note: inp("sp-note", "text", x ? x.note : "", { placeholder: "Optional, for example cheque number" })
      };
    var full = h("input", { type: "checkbox", id: "sp-full" }),
      fullRow = h(
        "label",
        { class: "check" },
        full,
        h("span", null, "Nothing more is to pay on this bill (the rest is a discount)")
      );
    full.checked = !!p.settled;
    function upd() {
      fullRow.hidden = !num(f.amt.value) || num(f.amt.value) >= left - 0.5;
    }
    f.amt.addEventListener("input", upd);
    upd();
    function put(pays, settled, msg) {
      return write(function () {
        return db
          .collection("purchases")
          .doc(p.id)
          .set(bare(p, { pays: pays, settled: settled }));
      }, msg);
    }
    async function save() {
      var a = r2(num(f.amt.value));
      if (a <= 0) {
        toast("Type the amount paid", true);
        f.amt.focus();
        return;
      }
      if (!f.date.value || f.date.value > iso(today())) {
        toast("Pick today or an earlier date", true);
        return;
      }
      var y = {
          date: f.date.value,
          amount: a,
          mode: f.mode.value,
          note: f.note.value.trim(),
          by: (x && x.by) || who(),
          at: (x && x.at) || stamp()
        },
        l = (p.pays || []).slice();
      if (x) l[n] = y;
      else l.push(y);
      l.sort(dateUp);
      if (await put(l, !fullRow.hidden && full.checked, "Payment saved")) closeSheet();
    }
    return openSheet(
      x ? "Change payment" : "Pay " + (p.supplier || "supplier"),
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "note" },
          supplierLine(p) + ", total " + money(i.g) + (left ? ", " + money(left) + " to pay" : "")
        ),
        fld("Amount paid (₹)", f.amt),
        h("div", { class: "grid2" }, fld("Date paid", f.date), fld("How it was paid", f.mode)),
        fullRow,
        fld("Note", f.note)
      ),
      {
        foot: [
          btn("Save payment", null, save, "primary grow"),
          x
            ? delBtn(async function () {
                if (
                  await put(
                    p.pays.filter(function (_, k) {
                      return k !== n;
                    }),
                    false,
                    "Payment deleted"
                  )
                )
                  closeSheet();
              })
            : null
        ]
      }
    );
  }

  /* one expense */
  function expenseSheet(e0, copy) {
    var isNew = !e0 || copy,
      d = e0 || { cat: VS.lastCat || CATS[0], mode: "UPI" },
      own = d.cat && CATS.indexOf(d.cat) < 0 ? [d.cat] : [],
      names = {};
    S.expenses.forEach(function (e) {
      if (e.to) names[custKey(e.to)] = e.to;
    });
    var f = {
      amt: inp("e-amt", "number", d.amount, {
        inputmode: "decimal",
        min: "0",
        step: "any",
        class: "huge",
        placeholder: "0"
      }),
      date: inp("e-date", "date", isNew ? iso(today()) : d.date, { max: iso(today()) }),
      cat: sel(CATS.concat(own), d.cat, "e-cat"),
      mode: sel(MODES, d.mode || "UPI", "e-mode"),
      to: inp("e-to", "text", d.to, { list: "e-names", autocomplete: "off", placeholder: "Person or shop" }),
      note: inp("e-note", "text", d.note, { placeholder: "Optional" }),
      kept: K.keepBox(copy ? [] : d.files, markDirty)
    };
    async function save() {
      var a = r2(num(f.amt.value));
      if (a <= 0) {
        toast("Type the amount", true);
        f.amt.focus();
        return;
      }
      if (!f.date.value || f.date.value > iso(today())) {
        toast("Pick today or an earlier date", true);
        return;
      }
      var ok = await write(function () {
        return db
          .collection("expenses")
          .doc(isNew ? newId("expenses") : e0.id)
          .set({
            date: f.date.value,
            amount: a,
            cat: f.cat.value,
            to: f.to.value.trim(),
            mode: f.mode.value,
            note: f.note.value.trim(),
            files: f.kept.list(),
            by: (!isNew && d.by) || who(),
            created: (!isNew && d.created) || stamp()
          });
      }, "Expense saved");
      if (ok) {
        VS.lastCat = f.cat.value;
        VS.spendTab = "spend";
        closeSheet();
      }
    }
    return openSheet(
      isNew ? "Add expense" : "Edit expense",
      h(
        "div",
        { class: "stack" },
        h(
          "datalist",
          { id: "e-names" },
          Object.keys(names).map(function (k) {
            return h("option", { value: names[k] });
          })
        ),
        fld("Amount paid (₹)", f.amt),
        fld("What for", f.cat),
        h("div", { class: "grid2" }, fld("Date", f.date), fld("How it was paid", f.mode)),
        fld("Paid to", f.to),
        fld("Note", f.note),
        f.kept.el,
        h(
          "p",
          { class: "note" },
          "Goods you buy to sell or to use on jobs belong under Purchases, so that they come into the stock."
        ),
        !isNew && d.by ? h("p", { class: "note" }, "Added by " + d.by) : null
      ),
      {
        rec: e0 && e0.id && !isNew ? "expenses/" + e0.id : null, foot: [
          btn("Save expense", null, save, "primary grow"),
          isNew
            ? null
            : btn("Copy", null, function () {
                closeSheet(function () {
                  expenseSheet(e0, true);
                });
              }),
          isNew
            ? null
            : delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("expenses").doc(e0.id).delete();
                }, "Expense deleted");
                if (ok) closeSheet();
              })
        ]
      }
    );
  }

  /* ===== Profit ===== */
  function signed(n) {
    return n == null ? "\u2013" : n < 0 ? "\u2212" + money(-n) : money(n);
  }
  function fitSigned(n) {
    return n == null ? "\u2013" : n < 0 ? "\u2212" + fitMoney(-n) : fitMoney(n);
  }
  function profitHow() {
    return "Profit is sales minus purchases minus expenses. Sales and purchases are counted without GST, and credit notes are taken off the sales. Goods count as spent in the month you buy them, also when they are still in your store.";
  }
  function profitView() {
    var root = h("div", { class: "stack" });
    function draw() {
      var P = profitData(),
        now = thisMonth(),
        fy = fyOf(now),
        m = P.month(now),
        y = P.span(fy + "-04", now),
        D = stockData();
      if (!P.from) {
        root.replaceChildren(
          h(
            "section",
            { class: "box" },
            h("div", { class: "boxhd" }, h("h2", null, "See your profit here")),
            h(
              "p",
              { class: "sub" },
              "Your sales are here already. Add what you buy and what you spend, and the profit of each month shows by itself."
            ),
            h(
              "div",
              { class: "actions" },
              btn(
                "Add purchase",
                "plus",
                function () {
                  purchaseSheet(null);
                },
                "primary"
              ),
              btn("Add expense", "plus", function () {
                expenseSheet(null);
              })
            )
          ),
          h("p", { class: "note" }, profitHow())
        );
        return;
      }
      var all = P.span(P.from, now),
        years = {};
      monthSpan(P.from, now)
        .reverse()
        .forEach(function (k) {
          var a = fyOf(k);
          (years[a] = years[a] || []).push(k);
        });
      root.replaceChildren.apply(
        root,
        [
          strip([
            ["This month", fitSigned(m.profit), monL(now)],
            [
              "This financial year",
              fitSigned(y.profit),
              fyName(fy) + (P.from > fy + "-04" ? ", since " + monL(P.from) : "")
            ],
            ["Overall", fitSigned(all.profit), "since " + monL(P.from)]
          ]),
          bar(
            btn(
              "Add purchase",
              "plus",
              function () {
                purchaseSheet(null);
              },
              "primary"
            ),
            btn("Add expense", "plus", function () {
              expenseSheet(null);
            }),
            takeBtn("profit")
          )
        ].concat(
          Object.keys(years)
            .map(Number)
            .sort(function (a, b) {
              return b - a;
            })
            .map(function (a) {
              var t = P.span(a + "-04", a + 1 + "-03" > now ? now : a + 1 + "-03");
              return h(
                "section",
                { class: "box" },
                h(
                  "div",
                  { class: "boxhd" },
                  h("h2", null, "April " + a + " to March " + (a + 1)),
                  h("b", { class: "num" }, signed(t.profit))
                ),
                h(
                  "div",
                  { class: "table-wrap" },
                  h(
                    "table",
                    { class: "click" },
                    h(
                      "thead",
                      null,
                      h(
                        "tr",
                        null,
                        h("th", null, "Month"),
                        h("th", { class: "r" }, "Sales"),
                        h("th", { class: "r lg" }, "Purchases"),
                        h("th", { class: "r lg" }, "Expenses"),
                        h("th", { class: "r sm" }, "Spent"),
                        h("th", { class: "r" }, "Profit")
                      )
                    ),
                    h(
                      "tbody",
                      null,
                      years[a].map(function (k) {
                        var x = P.month(k);
                        return h(
                          "tr",
                          {
                            onclick: function () {
                              profitMonth(k);
                            }
                          },
                          h(
                            "td",
                            null,
                            h("button", { class: "link", type: "button", "aria-label": "Open " + monL(k) }, monS(k))
                          ),
                          h("td", { class: "r num" }, money(x.sales - x.credit)),
                          h("td", { class: "r num lg" }, money(x.buy)),
                          h("td", { class: "r num lg" }, money(x.spend)),
                          h("td", { class: "r num sm" }, money(x.buy + x.spend)),
                          h("td", { class: "r num" }, h("b", { class: x.profit < 0 ? "minus" : "" }, signed(x.profit)))
                        );
                      })
                    )
                  )
                )
              );
            }),
          [
            h(
              "section",
              { class: "box" },
              h("div", { class: "boxhd" }, h("h2", null, "How it is worked out")),
              h("p", { class: "sub" }, profitHow()),
              D.known.length
                ? h(
                    "p",
                    { class: "sub" },
                    "Goods in your store now are worth " +
                      money(D.value) +
                      " at purchase price." +
                      (D.noCost.length
                        ? " " +
                          D.noCost.length +
                          (D.noCost.length === 1 ? " item has" : " items have") +
                          " no purchase price yet and " +
                          (D.noCost.length === 1 ? "is" : "are") +
                          " not in this amount."
                        : "")
                  )
                : null,
              h(
                "p",
                { class: "sub" },
                "This is for your own overview. For the tax return your CA works it out in detail."
              ),
              P.first < P.from
                ? h(
                    "p",
                    { class: "sub" },
                    "There are sales from before " +
                      monL(P.from) +
                      ", but no purchases or expenses. Add the older ones to see the profit of those months too."
                  )
                : null
            )
          ]
        )
      );
    }
    return {
      title: function () {
        return "Profit";
      },
      sub: function () {
        return "Sales minus purchases and expenses";
      },
      el: root,
      refresh: draw
    };
  }
  function profitMonth(k) {
    var x = profitData().month(k),
      line = function (t, v, big) {
        return h("div", big ? { class: "big" } : null, h("span", null, t), h("span", { class: "num" }, v));
      },
      cats = Object.keys(x.cats).sort(function (a, b) {
        return x.cats[b] - x.cats[a];
      });
    openSheet(
      monL(k),
      h(
        "div",
        { class: "stack" },
        h(
          "div",
          { class: "totals" },
          line("Sales, " + x.n + (x.n === 1 ? " invoice" : " invoices"), money(x.sales)),
          x.credit ? line("Credit notes", "\u2212" + money(x.credit)) : null,
          line("Purchases", "\u2212" + money(x.buy)),
          line("Expenses", "\u2212" + money(x.spend)),
          line("Profit", signed(x.profit), true)
        ),
        cats.length
          ? [
              h("h4", null, "Expenses"),
              h(
                "ul",
                { class: "mlist" },
                cats.map(function (c) {
                  return h(
                    "li",
                    null,
                    h(
                      "button",
                      {
                        type: "button",
                        onclick: function () {
                          VS.spendTab = "spend";
                          VS.spendQ = c;
                          nav("purchases");
                        }
                      },
                      h("span", null, c),
                      h("b", { class: "num" }, money(x.cats[c])),
                      h("i", { style: "--w:" + Math.max(2, Math.round((x.cats[c] / x.spend) * 100)) + "%" })
                    )
                  );
                })
              )
            ]
          : null,
        h("p", { class: "note" }, "All amounts without GST, except expenses, which are counted as paid.")
      ),
      {
        guard: false,
        foot: [
          btn(
            "Add expense",
            "plus",
            function () {
              expenseSheet(null);
            },
            "grow"
          ),
          btn(
            "Add purchase",
            "plus",
            function () {
              purchaseSheet(null);
            },
            "primary grow"
          )
        ]
      }
    );
  }

  /* ==========================================================
   PART 15. ITEMS
   Price list, picking items, the lines of a document, bringing in a list from Excel
   ========================================================== */
  /* ===== Items: equipment and services with today's price ===== */
  var KINDS = ["Equipment", "Spare", "Service"];
  function gstOpts(v) {
    var l = GSTRATES.indexOf(num(v)) < 0 ? GSTRATES.concat([num(v)]) : GSTRATES;
    return l.map(function (r) {
      return [String(r), r + "% GST"];
    });
  }
  var NAMES = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
  function byName(a, b) {
    return NAMES.compare(a.name || "", b.name || "");
  }
  function hasPrice(i) {
    return i.rate != null && i.rate !== "" && num(i.rate) > 0;
  }
  function kindIcon(i) {
    return { Service: "wrench", Spare: "cog" }[i.kind] || "package";
  }
  function itemSub(i) {
    return [i.unit || "", num(i.gst) + "% GST", i.hsn ? "HSN/SAC " + i.hsn : "", inStock({ itemId: i.id })]
      .filter(Boolean)
      .join(" · ");
  }
  /* what is printed for an item: its name and, under it, its technical text */
  function itemText(i) {
    return i.name + (i.spec ? "\n" + i.spec : "");
  }
  function findItem(name) {
    var n = String(name || "")
      .trim()
      .split("\n")[0]
      .trim()
      .toLowerCase();
    return n
      ? S.items.filter(function (i) {
          return (
            String(i.name || "")
              .trim()
              .toLowerCase() === n
          );
        })[0] || null
      : null;
  }
  function filterItems(q, kind) {
    q = q.trim().toLowerCase();
    return S.items
      .filter(function (i) {
        return (
          (kind === "All" || (i.kind || "Equipment") === kind) &&
          (!q || [i.name, i.spec, i.hsn].join(" ").toLowerCase().indexOf(q) >= 0)
        );
      })
      .sort(byName);
  }
  /* used inside Billing */
  function itemsPanel() {
    var edits = {},
      list = h("div", { class: "stack" }),
      top = h("div"),
      chips = h("div"),
      save = h("div", { class: "savebar", hidden: true });
    var q = h("input", {
      class: "search",
      type: "search",
      id: "itemSearch",
      placeholder: "Search items",
      "aria-label": "Search items",
      value: VS.itemQ,
      oninput: typed(
        function (v) {
          VS.itemQ = v;
        },
        function () {
          draw();
        }
      )
    });
    function n() {
      return Object.keys(edits).length;
    }
    function paintSave() {
      save.hidden = !VS.priceEdit;
      save.replaceChildren(
        h("span", null, n() ? n() + (n() === 1 ? " price changed" : " prices changed") : "Type the new prices"),
        btn("Cancel", null, function () {
          edits = {};
          VS.priceEdit = false;
          draw();
        }),
        btn(
          "Save prices",
          null,
          async function () {
            var ids = Object.keys(edits);
            var ok =
              !ids.length ||
              (await write(function () {
                return db.batch(
                  ids
                    .map(function (id) {
                      var it = byId(S.items, id);
                      return (
                        it && itemOp(id, Object.assign({}, it, { rate: edits[id] === "" ? null : num(edits[id]) }))
                      );
                    })
                    .filter(Boolean)
                );
              }, "Prices saved"));
            if (ok) {
              edits = {};
              VS.priceEdit = false;
              draw();
            }
          },
          "primary"
        )
      );
    }
    function draw() {
      top.replaceChildren(
        bar(
          btn(
            "Add item",
            "plus",
            function () {
              itemSheet(null);
            },
            "primary"
          ),
          VS.priceEdit
            ? null
            : btn("Change prices", "indian-rupee", function () {
                VS.priceEdit = true;
                draw();
              }),
          btn("Prices from old files", "tag", pricesFromOld),
          btn("Upload a list", "upload", function () {
            K.uploadItems();
          }),
          btn("Paste a list", "clipboard-check", importItems),
          VS.priceEdit ? null : takeBtn("items")
        )
      );
      chips.replaceChildren(
        chipRow(["All"].concat(KINDS), VS.itemKind, function (v) {
          VS.itemKind = v;
          draw();
        })
      );
      var rows = filterItems(VS.itemQ, VS.itemKind),
        no = S.items.filter(function (i) {
          return !hasPrice(i);
        }).length,
        p = K.small9() ? paged(rows, "items" + (VS.priceEdit ? "e" : ""), 8, VS.itemKind + "|" + VS.itemQ, draw, list) : null;
      if (p) rows = p.rows;
      list.replaceChildren.apply(
        list,
        !rows.length
          ? [
              emptyMsg(
                "items",
                0,
                S.items.length
                  ? "No item matches."
                  : "No items yet. Add your equipment and services once, then pick them on every quotation and invoice."
              )
            ]
          : [
              no
                ? h(
                    "p",
                    { class: "note" },
                    no +
                      " of " +
                      S.items.length +
                      " items have no price yet. You can still pick them and type the price on the quotation."
                  )
                : "",
              h(
                "ul",
                { class: "flist box" },
                rows.map(function (i) {
                  if (VS.priceEdit) {
                    var f = h("input", {
                      type: "number",
                      inputmode: "decimal",
                      min: "0",
                      step: "any",
                      class: "price-in",
                      id: "pr-" + i.id,
                      "aria-label": "Price of " + i.name,
                      placeholder: "₹",
                      value: edits[i.id] !== undefined ? edits[i.id] : i.rate == null ? "" : i.rate
                    });
                    f.addEventListener("input", function () {
                      if ((f.value === "" ? null : num(f.value)) === (i.rate == null ? null : num(i.rate)))
                        delete edits[i.id];
                      else edits[i.id] = f.value;
                      paintSave();
                    });
                    return h(
                      "li",
                      null,
                      h(
                        "label",
                        { class: "rowlab", for: "pr-" + i.id },
                        h("span", { class: "grow" }, h("b", null, i.name), h("small", null, itemSub(i))),
                        f
                      )
                    );
                  }
                  return h(
                    "li",
                    null,
                    h(
                      "button",
                      {
                        type: "button",
                        onclick: function () {
                          itemSheet(i);
                        }
                      },
                      ic(kindIcon(i)),
                      h("span", { class: "grow" }, h("b", null, i.name), h("small", null, [itemSub(i), K.byWho("items/" + i.id)].filter(Boolean).join(" · "))),
                      hasPrice(i)
                        ? h("b", { class: "num" }, "₹" + m2(i.rate).replace(/\.00$/, ""))
                        : h("span", { class: "sub" }, "No price")
                    )
                  );
                })
              ),
              p ? p.bar : ""
            ]
      );
      paintSave();
    }
    return {
      el: h("div", { class: "stack" }, top, q, chips, list, save),
      refresh: function () {
        if (VS.priceEdit && n()) return;
        draw();
      }
    };
  }
  function itemOp(id, o) {
    var r = {
      name: String(o.name || "").trim(),
      kind: o.kind || "Equipment",
      hsn: String(o.hsn || "").trim(),
      unit: String(o.unit || "").trim(),
      rate: o.rate == null || o.rate === "" ? null : num(o.rate),
      gst: num(o.gst),
      updated: iso(today())
    };
    if (String(o.spec || "").trim()) r.spec = String(o.spec).trim();
    if (num(o.erate)) r.erate = num(o.erate);
    return { path: "items/" + id, d: r };
  }
  function saveItem(id, o) {
    return db.batch([itemOp(id, o)]);
  }
  function itemSheet(i) {
    var isNew = !i,
      d = i || { kind: "Equipment", unit: "Nos", gst: 18 };
    var f = {
      name: inp("it-name", "text", d.name),
      kind: sel(KINDS, d.kind || "Equipment", "it-kind"),
      rate: inp("it-rate", "number", d.rate, {
        inputmode: "decimal",
        min: "0",
        step: "any",
        placeholder: "Leave blank to type it each time"
      }),
      spec: area("it-spec", d.spec, 3),
      erate: inp("it-erate", "number", d.erate, { inputmode: "decimal", min: "0", step: "any", placeholder: "None" }),
      unit: inp("it-unit", "text", d.unit, { list: "it-units" }),
      hsn: inp("it-hsn", "text", d.hsn, { inputmode: "numeric" }),
      gst: sel(gstOpts(d.gst), String(num(d.gst)), "it-gst")
    };
    async function save() {
      var n = f.name.value.trim();
      if (!n) {
        toast("Type the item name", true);
        f.name.focus();
        return;
      }
      var same = findItem(n);
      if (same && (!i || same.id !== i.id)) {
        toast("This name is already in your list", true);
        return;
      }
      var ok = await write(function () {
        return saveItem(isNew ? newId("items") : i.id, {
          name: n,
          kind: f.kind.value,
          hsn: f.hsn.value,
          unit: f.unit.value,
          rate: f.rate.value,
          spec: f.spec.value,
          erate: f.erate.value,
          gst: f.gst.value
        });
      }, "Item saved");
      if (ok) closeSheet();
    }
    return openSheet(
      isNew ? "Add item" : "Edit item",
      h(
        "div",
        { class: "stack" },
        h("datalist", { id: "it-units" }, opts(UNITS)),
        fld("Name, as it should print on the quotation", f.name),
        fld("Technical text under the name (optional)", f.spec),
        h(
          "div",
          { class: "grid3" },
          fld("Type", f.kind),
          fld("Price (₹, before GST)", f.rate),
          fld("Erection price (₹, optional)", f.erate)
        ),
        h("div", { class: "grid3" }, fld("Unit", f.unit), fld("HSN / SAC", f.hsn), fld("GST", f.gst)),
        isNew
          ? null
          : h(
              "p",
              { class: "note" },
              "Changing the price here does not change quotations or invoices you already saved."
            ),
        !isNew && forStock(i)
          ? h(
              "div",
              { class: "actions" },
              btn(
                inStock({ itemId: i.id }) || "Stock not counted yet",
                "boxes",
                function () {
                  if (top1().dirty) {
                    toast("Save your changes first", true);
                    return;
                  }
                  stockSheet(i);
                },
                "small"
              )
            )
          : null
      ),
      {
        rec: i && i.id && !isNew ? "items/" + i.id : null, foot: [
          btn("Save item", null, save, "primary grow"),
          isNew
            ? null
            : delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("items").doc(i.id).delete();
                }, "Item deleted");
                if (ok) closeSheet();
              })
        ]
      }
    );
  }

  /* pick items from the list, with quantity and price.
   o.mode: "sell" for quotations and invoices, "buy" for purchases (the price paid last), "count" where only the quantity matters */
  function pickItems(have, noGst, onAdd, o) {
    o = o || {};
    var mode = o.mode || "sell",
      priced = mode !== "count",
      pick = {},
      order = [],
      q = "",
      kind = "All",
      mine = function (i) {
        return mode === "sell" || forStock(i);
      };
    var kinds = ["All"].concat(
        KINDS.filter(function (k) {
          return mode === "sell" || k !== "Service";
        })
      ),
      first = function (i) {
        if (mode === "buy") {
          var x = stockOf(i);
          return x && x.cost ? String(x.cost) : "";
        }
        return i.rate == null ? "" : String(i.rate);
      };
    var box = h("ul", { class: "flist pick" }),
      chips = h("div"),
      sumEl = h("span", { class: "num" }),
      addB = btn("Add", "plus", go, "primary"),
      keep = h("input", { type: "checkbox", id: "pk-keep" });
    var s = h("input", {
      class: "search",
      type: "search",
      id: "pickSearch",
      placeholder: mode === "sell" ? "Search equipment or service" : "Search equipment or spares",
      "aria-label": "Search items",
      oninput: typed(
        function (v) {
          q = v;
        },
        function () {
          draw();
        }
      )
    });
    function sum() {
      var t = 0;
      order.forEach(function (id) {
        t += r2(num(pick[id].qty) * num(pick[id].rate));
      });
      sumEl.textContent = order.length
        ? order.length +
          (order.length === 1 ? " item" : " items") +
          (priced ? ", " + money(t) + (noGst ? "" : " + GST") : "")
        : "Nothing picked yet";
      addB.disabled = !order.length;
      if (order.length) markDirty();
    }
    function draw() {
      chips.replaceChildren(
        chipRow(kinds, kind, function (v) {
          kind = v;
          draw();
        })
      );
      var rows = filterItems(q, kind).filter(mine);
      box.replaceChildren.apply(
        box,
        rows.length
          ? rows.map(function (i) {
              var p = pick[i.id],
                li = h("li", { class: p ? "on" : "" }),
                c = h("input", { type: "checkbox", id: "pk-" + i.id, "aria-label": "Pick " + i.name });
              c.checked = !!p;
              c.addEventListener("change", function () {
                if (c.checked) {
                  pick[i.id] = { qty: "1", rate: first(i) };
                  order.push(i.id);
                } else {
                  delete pick[i.id];
                  order.splice(order.indexOf(i.id), 1);
                }
                paint();
                sum();
              });
              function paint() {
                var p = pick[i.id];
                li.className = p ? "on" : "";
                var row = h(
                  "label",
                  { class: "check", for: "pk-" + i.id },
                  c,
                  h(
                    "span",
                    { class: "grow" },
                    h("b", null, i.name),
                    h(
                      "small",
                      null,
                      (mode === "sell" ? itemSub(i) : [i.unit, inStock({ itemId: i.id })].filter(Boolean).join(" · ")) +
                        (have.indexOf(i.id) >= 0 ? " · already added" : "")
                    )
                  ),
                  p || mode !== "sell"
                    ? null
                    : h("span", { class: "sub num" }, hasPrice(i) ? money(i.rate) : "No price")
                );
                if (!p) {
                  li.replaceChildren(row);
                  return;
                }
                var qi = h("input", {
                    type: "number",
                    inputmode: "decimal",
                    min: "0",
                    step: "any",
                    id: "pq-" + i.id,
                    value: p.qty
                  }),
                  ri = h("input", {
                    type: "number",
                    inputmode: "decimal",
                    min: "0",
                    step: "any",
                    id: "pp-" + i.id,
                    value: p.rate,
                    placeholder: "0"
                  }),
                  amt = h("b", { class: "num" });
                function a() {
                  amt.textContent = money(num(p.qty) * num(p.rate));
                  sum();
                }
                qi.addEventListener("input", function () {
                  p.qty = qi.value;
                  a();
                });
                ri.addEventListener("input", function () {
                  p.rate = ri.value;
                  a();
                });
                amt.textContent = money(num(p.qty) * num(p.rate));
                li.replaceChildren(
                  row,
                  h(
                    "div",
                    { class: "pickrow" },
                    fld("Quantity" + (i.unit ? " (" + i.unit + ")" : ""), qi),
                    priced ? fld(mode === "buy" ? "Purchase price (₹)" : "Price each (₹)", ri) : null,
                    priced ? h("span", { class: "fld" }, h("span", null, "Amount"), amt) : null
                  )
                );
              }
              paint();
              return li;
            })
          : [
              h(
                "li",
                { class: "empty" },
                S.items.length ? "No item matches. Close this and add it as a blank line." : "Your item list is empty."
              )
            ]
      );
    }
    async function go() {
      var out = order.map(function (id) {
        var i = byId(S.items, id),
          p = pick[id];
        return {
          itemId: id,
          desc: mode === "sell" ? itemText(i) : i.name,
          erate: mode === "sell" ? i.erate || "" : "",
          hsn: i.hsn || "",
          qty: p.qty,
          unit: i.unit || "",
          rate: p.rate,
          gst: noGst ? 0 : num(i.gst)
        };
      });
      if (keep.checked) {
        var ch = order.filter(function (id) {
          return pick[id].rate !== "" && num(pick[id].rate) !== num(byId(S.items, id).rate);
        });
        if (ch.length)
          await write(
            function () {
              return db.batch(
                ch.map(function (id) {
                  return itemOp(id, Object.assign({}, byId(S.items, id), { rate: num(pick[id].rate) }));
                })
              );
            },
            ch.length + (ch.length === 1 ? " price saved to your list" : " prices saved to your list")
          );
      }
      closeSheet(function () {
        onAdd(out);
      });
    }
    draw();
    sum();
    openSheet("Pick items", h("div", { class: "stack" }, s, chips, box), {
      wide: true,
      foot: [
        mode === "sell"
          ? h("label", { class: "check full" }, keep, h("span", null, "Also save these prices to my item list"))
          : null,
        h("div", { class: "footsum" }, sumEl),
        addB
      ]
    });
  }

  /* a box with a list behind an arrow. One can choose from the list or go on typing.
     o.rows(all, text): [[title, small text, value], ...], o.pick(value), o.name, o.type: true opens the list while typing */
  var DROP = null;
  function shutDrop() {
    if (!DROP) return;
    DROP.list.remove();
    DROP.but.setAttribute("aria-expanded", "false");
    DROP.wrap.classList.remove("open");
    DROP = null;
  }
  document.addEventListener("pointerdown", function (e) {
    if (DROP && !DROP.wrap.contains(e.target)) shutDrop();
  });
  function combo(el, o) {
    var but = h(
        "button",
        {
          type: "button",
          class: "drop",
          "aria-label": o.name,
          title: o.name,
          "aria-expanded": "false",
          onclick: function (e) {
            e.preventDefault();
            if (DROP && DROP.but === but) shutDrop();
            else show(true);
          }
        },
        ic("chevron-down")
      ),
      wrap = h("div", { class: "combo" }, el, but);
    function show(all) {
      var rows = o.rows(all, String(el.value || "").trim());
      shutDrop();
      if (!rows.length) return;
      var list = h(
        "div",
        { class: "droplist", role: "listbox", "aria-label": o.name, "data-free": "1" },
        rows.map(function (r) {
          return h(
            "button",
            {
              type: "button",
              role: "option",
              onclick: function (e) {
                e.preventDefault();
                shutDrop();
                markDirty();
                o.pick(r[2]);
              }
            },
            h("b", null, r[0]),
            r[1] ? h("small", null, r[1]) : null
          );
        })
      );
      wrap.append(list);
      wrap.classList.add("open");
      but.setAttribute("aria-expanded", "true");
      DROP = { wrap: wrap, but: but, list: list };
      var a = list.getBoundingClientRect(),
        host = wrap.closest(".body");
      if (host && a.bottom > host.getBoundingClientRect().bottom) list.scrollIntoView({ block: "nearest" });
    }
    if (o.type)
      el.addEventListener("input", function () {
        if (String(el.value || "").trim().length > 1 && el.value.indexOf("\n") < 0) show(false);
        else shutDrop();
      });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && DROP) {
        e.stopPropagation();
        shutDrop();
      } else if (e.key === "ArrowDown" && DROP) {
        var b = DROP.list.querySelector("button");
        if (b) {
          e.preventDefault();
          b.focus();
        }
      }
    });
    return wrap;
  }
  /* the quantities offered, and the units: the usual ones first, then those of the item list */
  var QTYS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 75, 100];
  function unitList() {
    var l = UNITS.slice();
    S.items.forEach(function (i) {
      if (i.unit && l.indexOf(i.unit) < 0) l.push(i.unit);
    });
    return l;
  }

  /* the lines of a document. Used by quotations, invoices, credit notes, challans, purchases and visits.
   o.items: the lines, o.pre: how the boxes are named, o.priced: with price, GST and HSN, o.hint: small text next to the amount,
   o.extra: one more box in a line, o.changed: runs after every change, o.empty: text when there is no line.
   o.sections: every line stands under a section heading, which shows its own sum and has a button for the next item. o.price(item): a price only for this customer. o.ask(n): true when the reading of line n was not sure */
  var TITLES = [
      "AUTOMATIC FIRE HYDRANT SYSTEM",
      "FIRE SPRINKLER SYSTEM",
      "FIRE ALARM AND DETECTION SYSTEM",
      "FIRE EXTINGUISHERS",
      "FIRE HYDRANT AND SPRINKLER SYSTEM",
      "SERVICE AND MAINTENANCE"
    ],
    SECTIONS = [
      "FIRE PUMP ROOM, EXTERNAL & INTERNAL FIRE HYDRANT ACCESSORIES",
      "FIRE PUMP ROOM",
      "EXTERNAL FIRE HYDRANT SYSTEM",
      "INTERNAL FIRE HYDRANT SYSTEM",
      "SPRINKLER SYSTEM",
      "FIRE ALARM SYSTEM",
      "FIRE EXTINGUISHERS",
      "INSTALLATION, TESTING AND COMMISSIONING"
    ];
  /* the headings used last, then the usual ones */
  function headTips(sec) {
    var out = [];
    S.invoices
      .slice()
      .sort(byDate)
      .slice(0, 40)
      .forEach(function (i) {
        if (i.layout !== "supply") return;
        (sec
          ? (i.items || [])
              .filter(function (x) {
                return x.sec;
              })
              .map(function (x) {
                return x.desc;
              })
          : [i.heading]
        ).forEach(function (x) {
          if (x && out.length < 4 && out.indexOf(x) < 0) out.push(x);
        });
      });
    return out
      .concat(sec ? SECTIONS : TITLES)
      .filter(function (x, n, l) {
        return l.indexOf(x) === n;
      })
      .slice(0, 8);
  }
  function tipRow(l, go) {
    return h(
      "div",
      { class: "sug9" },
      l.map(function (x) {
        return h(
          "button",
          {
            type: "button",
            onclick: function () {
              markDirty();
              go(x);
            }
          },
          x
        );
      })
    );
  }
  function lineEditor(o) {
    var box = h("div", { class: "stack" }),
      pre = o.pre || "i";
    /* one place up, and out */
    function moves(n, items) {
      return h(
        "span",
        { class: "moves" },
        n
          ? iconBtn("arrow-up", "Move up", function () {
              items.splice(n - 1, 0, items.splice(n, 1)[0]);
              markDirty();
              draw();
              o.changed();
            })
          : null,
        iconBtn(
          "trash-2",
          "Remove line " + (n + 1),
          function () {
            items.splice(n, 1);
            markDirty();
            draw();
            o.changed();
          },
          "red"
        )
      );
    }
    function row(it, n, items) {
      /* a heading between the lines */
      if (it.sec) {
        var hd = h("textarea", {
          rows: 1,
          class: "hd",
          id: pre + "d-" + n,
          value: it.desc || "",
          placeholder: "Section heading",
          "aria-label": "Section heading " + (n + 1)
        });
        var sumT = h("b", { class: "num" }),
          tips = h("div"),
          end = n + 1;
        while (end < items.length && !items[end].sec) end++;
        it.show9 = function () {
          var s = 0;
          for (var x = n + 1; x < end; x++) s = r2(s + (items[x] ? lineAmt(o.two && o.two() ? items[x] : Object.assign({}, items[x], { erate: 0 })) : 0));
          sumT.textContent = o.priced === false ? "" : "₹ " + m2(s);
        };
        var tip = function () {
          tips.replaceChildren(
            o.sections && !(it.desc || "").trim()
              ? tipRow(headTips(true), function (x) {
                  it.desc = hd.value = x;
                  tip();
                  o.changed();
                })
              : ""
          );
        };
        hd.addEventListener("input", function () {
          it.desc = hd.value.replace(/\n/g, " ");
          autoGrow(hd);
          tip();
          o.changed();
        });
        setTimeout(function () {
          autoGrow(hd);
        }, 0);
        tip();
        it.show9();
        return h(
          "div",
          { class: "irow secrow" },
          h("div", { class: "secline" }, hd, moves(n, items)),
          tips,
          o.sections
            ? h(
                "div",
                { class: "secsum" },
                h(
                  "button",
                  {
                    type: "button",
                    onclick: function () {
                      items.splice(end, 0, blankItem(o.noGst && o.noGst() ? 0 : 18));
                      markDirty();
                      draw();
                      o.changed();
                      var e = $("#" + pre + "d-" + end);
                      if (e) e.focus();
                    }
                  },
                  ic("plus"),
                  "Item in this section"
                ),
                sumT
              )
            : null
        );
      }
      var amt = h("b", { class: "num" }),
        ref = h("small", { class: "sub" }),
        more = h("div", { hidden: true }),
        priced = typeof o.priced === "function" ? o.priced() : o.priced,
        two = !!(o.two && o.two());
      function show() {
        amt.textContent = "₹ " + m2(lineAmt(two ? it : Object.assign({}, it, { erate: 0 })));
        ref.textContent = (o.hint ? o.hint(it) : []).filter(Boolean).join(" · ");
        if (o.sections)
          items.forEach(function (x) {
            if (x.sec && x.show9) x.show9();
          });
        if (o.extra) {
          var x = o.extra(it, show);
          more.hidden = !x;
          if (x !== more.firstChild) more.replaceChildren(x || "");
        }
      }
      function bind(el, k) {
        el.addEventListener("input", function () {
          it[k] = el.value;
          show();
          o.changed();
        });
        return el;
      }
      var gs = sel(gstOpts(it.gst), String(num(it.gst)), pre + "g-" + n, "GST rate");
      gs.addEventListener("change", function () {
        it.gst = num(gs.value);
        o.changed();
      });
      var ds = bind(
        h("textarea", {
          id: pre + "d-" + n,
          rows: 1,
          placeholder: o.what || "Description of goods or service",
          "aria-label": "Description " + (n + 1),
          value: it.desc || ""
        }),
        "desc"
      );
      ds.addEventListener("input", function () {
        autoGrow(ds);
      });
      setTimeout(function () {
        autoGrow(ds);
      }, 0);
      var qin = bind(inp(pre + "q-" + n, "number", it.qty, { inputmode: "decimal", min: "0", step: "any" }), "qty"),
        uin = bind(inp(pre + "u-" + n, "text", it.unit), "unit"),
        put = function (el, k) {
          return function (v) {
            el.value = v;
            it[k] = v;
            show();
            o.changed();
          };
        },
        qty = fld(
          "Quantity",
          combo(qin, {
            name: "Choose the quantity",
            rows: function () {
              return QTYS.map(function (x) {
                return [String(x), "", String(x)];
              });
            },
            pick: put(qin, "qty")
          })
        ),
        unit = fld(
          "Unit",
          combo(uin, {
            name: "Choose the unit",
            rows: function () {
              return unitList().map(function (x) {
                return [x, "", x];
              });
            },
            pick: put(uin, "unit")
          })
        ),
        del = moves(n, items);
      var el = h(
        "div",
        { class: "irow" + (o.ask && o.ask(n) ? " ask9" : "") },
        combo(ds, {
          name: "Choose from the item list",
          type: true,
          rows: function (all, q) {
            var l = filterItems(all ? "" : q, "All").filter(function (i) {
              return priced ? !o.goods || forStock(i) : forStock(i);
            });
            return (all ? l : l.slice(0, 8)).map(function (i) {
              return [
                i.name,
                [i.unit, i.hsn ? "HSN/SAC " + i.hsn : "", priced && !o.goods && hasPrice(i) ? money(i.rate) : ""]
                  .filter(Boolean)
                  .join(" · "),
                i.id
              ];
            });
          },
          pick: function (id) {
            var i = byId(S.items, id);
            it.itemId = id;
            it.desc = o.two ? itemText(i) : i.name;
            if (i.unit) it.unit = i.unit;
            if (i.hsn) it.hsn = i.hsn;
            if (!num(it.qty)) it.qty = 1;
            if (priced && !o.goods) {
              it.rate = i.rate == null ? "" : i.rate;
              var own = o.price ? o.price(i) : null;
              if (own != null) it.rate = own;
              if (o.two) it.erate = i.erate || "";
              if (!(o.noGst && o.noGst())) it.gst = num(i.gst);
            }
            draw();
            o.changed();
          }
        }),
        priced
          ? h(
              "div",
              { class: "i5" + (two ? " i6" : "") },
              qty,
              unit,
              fld(
                two ? "Supply rate (₹)" : o.rateName || "Price each (₹)",
                bind(inp(pre + "r-" + n, "number", it.rate, { inputmode: "decimal", min: "0", step: "any" }), "rate")
              ),
              two
                ? fld(
                    "Erection rate (₹)",
                    bind(
                      inp(pre + "e-" + n, "number", it.erate, { inputmode: "decimal", min: "0", step: "any" }),
                      "erate"
                    )
                  )
                : null,
              fld("GST", gs),
              fld("HSN / SAC", bind(inp(pre + "h-" + n, "text", it.hsn), "hsn"))
            )
          : h("div", { class: "grid2" }, qty, unit),
        more,
        h("div", { class: "amt" }, priced ? h("span", null, "Amount ", amt, " ", ref) : h("span", null, ref), del)
      );
      show();
      return el;
    }
    function draw() {
      var items = o.items();
      box.replaceChildren.apply(
        box,
        items.length
          ? items.map(function (it, n) {
              return row(it, n, items);
            })
          : [h("div", { class: "empty" }, o.empty || "No items yet. Pick them from your list, or add a blank line.")]
      );
    }
    draw();
    return {
      el: box,
      draw: draw,
      focus: function () {
        var e = $("#" + pre + "d-" + (o.items().length - 1));
        if (e) e.focus();
      }
    };
  }
  /* the lines as they are saved: empty ones are left out */
  function cleanLines(items, priced, two) {
    return items
      .filter(function (i) {
        return (i.desc || "").trim() || (!i.sec && num(i.rate));
      })
      .map(function (i) {
        if (i.sec) return { sec: true, desc: i.desc.trim() };
        var r = {
          desc: (i.desc || "").trim(),
          hsn: (i.hsn || "").trim(),
          qty: num(i.qty),
          unit: (i.unit || "").trim(),
          rate: num(i.rate),
          gst: num(i.gst)
        };
        if (two && num(i.erate)) r.erate = num(i.erate);
        if (priced === false) {
          delete r.rate;
          delete r.gst;
        }
        if (i.itemId) r.itemId = i.itemId;
        return r;
      });
  }

  /* ===== reading an old PDF =====
   The text of a PDF comes in small pieces with their place on the page. Pieces on one height make a row, pieces close to each other make a cell. */
  var PDFJS = null;
  function pdfReader() {
    if (!PDFJS)
      PDFJS = import("./pdfjs/pdf.min.mjs").then(
        function (m) {
          m.GlobalWorkerOptions.workerSrc = new URL("./pdfjs/pdf.worker.min.mjs", document.baseURI).href;
          return m;
        },
        function (e) {
          PDFJS = null;
          throw e;
        }
      );
    return PDFJS;
  }
  async function pdfRows(blob) {
    var lib = await pdfReader(),
      doc = await lib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false }).promise,
      out = [];
    for (var p = 1; p <= Math.min(doc.numPages, 12); p++) {
      var t = await (await doc.getPage(p)).getTextContent(),
        rows = [];
      t.items.forEach(function (i) {
        if (!String(i.str || "").trim()) return;
        /* text that stands on its side or at an angle is a mark over the page, not a line of it */
        if (Math.abs(i.transform[1]) > 0.5) return;
        var y = i.transform[5],
          s = Math.abs(i.transform[3]) || 8,
          r = rows.filter(function (q) {
            return Math.abs(q.y - y) < Math.min(q.s, s) * 0.42;
          })[0];
        if (!r) rows.push((r = { y: y, s: s, c: [] }));
        r.c.push({ x: i.transform[4], e: i.transform[4] + i.width, t: i.str, s: s });
      });
      rows.sort(function (a, b) {
        return b.y - a.y;
      });
      rows.forEach(function (r) {
        r.c.sort(function (a, b) {
          return a.x - b.x;
        });
        var cells = [];
        r.c.forEach(function (q) {
          var l = cells[cells.length - 1],
            gap = l ? q.x - l.e : 0;
          if (l && gap < q.s * 0.95) {
            l.t += (gap > q.s * 0.16 && !/\s$/.test(l.t) && !/^\s/.test(q.t) ? " " : "") + q.t;
            l.e = Math.max(l.e, q.e);
          } else cells.push({ x: q.x, e: q.e, t: q.t });
        });
        cells.forEach(function (q) {
          q.t = q.t.replace(/\s+/g, " ").trim();
        });
        out.push({ p: p, y: r.y, c: cells.filter(function (q) { return q.t; }) });
      });
    }
    doc.destroy();
    return out;
  }
  /* an Excel file as rows with a place, so one reader understands both */
  async function sheetRowsOf(blob) {
    var all = await readBook(await blob.arrayBuffer(), false),
      best = all.reduce(function (a, x) {
        return x.rows.length > (a ? a.rows.length : 0) ? x : a;
      }, null);
    if (!best) return [];
    var n = best.rows.reduce(function (m, r) {
      return Math.max(m, r.length);
    }, 1);
    var out = [];
    best.rows.forEach(function (r, y) {
      /* a box can hold several lines: each becomes a row of its own */
      var k = r.reduce(function (m, v) {
        return Math.max(m, String(v).trim().split("\n").length);
      }, 1);
      for (var j = 0; j < k; j++)
        out.push({
          p: 1,
          y: 100000 - y * 12 - (12 * j) / (k + 1),
          c: r
            .map(function (v, x) {
              var l = String(v).trim().split("\n");
              return { x: 40 + (520 * x) / n, e: 40 + (520 * (x + 0.8)) / n, t: (l[j] || "").trim(), v: l.length > 1 ? undefined : v };
            })
            .filter(function (q) {
              return q.t;
            })
        });
    });
    return out;
  }
  function anyDate(q) {
    if (!q) return "";
    if (typeof q.v === "number") return toDate(q.v);
    var t = String(q.t || q).replace(/\s*([.\/-])\s*/g, "$1").trim();
    return toDate(t) || "";
  }
  /* the wide letters of a title: "Q U O T A T I O N" */
  function tight(t) {
    return /^(\S )+\S$/.test(t) ? t.replace(/ /g, "") : t;
  }
  /* what stands on an old quotation or invoice. It fills the form; the person checks it there.
     back: rec (the form), total (as printed), doubt (what could not be read) */
  function readPaper(rows) {
    var L = rows
        .map(function (r) {
          return Object.assign({}, r, {
            c: r.c.map(function (q) {
              return Object.assign({}, q, { t: tight(q.t) });
            })
          });
        })
        .filter(function (r) {
          return r.c.length;
        }),
      line = function (r) {
        return r.c
          .map(function (q) {
            return q.t;
          })
          .join(" ");
      },
      all = L.map(line).join("\n"),
      isNum = function (t) {
        return /^\(?-?(rs\.?|₹)?\s*[\d,]*\d(\.\d+)?\)?$/i.test(t);
      },
      val = function (t) {
        return num(String(t).replace(/rs\.?|₹|[,\s]/gi, ""));
      },
      /* a label and what belongs to it: behind the colon, or in the next box of the row */
      find = function (re, any) {
        for (var i = 0; i < L.length; i++)
          for (var k = 0; k < L[i].c.length; k++) {
            var q = L[i].c[k],
              m = re.exec(q.t);
            if (!m) continue;
            var rest = q.t.slice(m[0].length).replace(/^\s*[:.]\s*/, "").trim();
            if (rest) return { t: rest };
            var n = L[i].c[k + 1];
            if (n && any) return n;
            if (n && !/:\s*$/.test(n.t) && !/^(date|valid|invoice|quot|payment|dispatched|customer)/i.test(n.t)) return n;
            return null;
          }
        return null;
      },
      text = function (re, any) {
        var q = find(re, any);
        return q ? String(q.t).trim() : "";
      },
      rec = { items: [] },
      doubt = [],
      /* version 9: a photo or a scan was read letter by letter. ask: what was not sure, for the marks in the form */
      ocr = !!rows.ocr,
      ask = [],
      sure = function (k, q, least) {
        if (ocr && q && q.k !== undefined && q.k < (least || 62)) ask.push(k);
        return q;
      },
      UNIT = /^(nos?|no\.|sets?|mtrs?|mts?|rmt|m|kgs?|jobs?|lots?|ltrs?|pcs|each|pairs?|ls|rolls?|box|sq\.?\s?m|sqft|points?|units?|lumpsum)\.?$/i;
    var head = L.slice(0, 30).map(line).join("\n");
    rec.docType = /proforma/i.test(head)
      ? "PROFORMA INVOICE"
      : /bill of supply/i.test(head)
        ? "BILL OF SUPPLY"
        : /tax invoice/i.test(head)
          ? "TAX INVOICE"
          : /quotation|quote/i.test(head)
            ? "QUOTATION"
            : /invoice/i.test(head)
              ? "TAX INVOICE"
              : "";
    var isQ = rec.docType === "QUOTATION";
    var noAt = find(/^(quote|quotation|proforma invoice|proforma|tax invoice|invoice|bill|challan|credit note)\s*(no|number)\b\.?\s*:?/i) || find(/^(quote|quotation|invoice)\s*:\s*/i);
    rec.no = noAt ? String(noAt.t).trim() : "";
    sure("no", noAt, 80);
    if (ocr && isQ) {
      /* the number stands on the paper twice: also inside the reference */
      var rf = /JFA\/(\d{1,4})\/(20\d\d)/i.exec(all) || /JFA[^\dA-Z]?[I1l|]?(\d{1,4})[\/1lI|](20\d\d)/i.exec(all);
      if (rf && rf[1] !== rec.no) {
        rec.no = rf[1];
        if (ask.indexOf("no") < 0) ask.push("no");
      }
    }
    if (ocr && /^JF[^\d\/]?\s?\d+$/i.test(rec.no) && !isQ) {
      /* the stroke of JF/42 looks like the letter I in a photo */
      rec.no = "JF/" + /\d+$/.exec(rec.no)[0];
      if (ask.indexOf("no") < 0) ask.push("no");
    }
    if (ocr && !/^\d+$/.test(rec.no)) {
      /* T109 and TI09 look the same in a photo, and no other place on the paper settles it. A second, larger reading has to agree too */
      if (/[A-Z][01258]|[01258][A-Z]|[ILOSBZQ]\d|\d[ILOSBZQ]/i.test(rec.no) && ask.indexOf("no") < 0) ask.push("no");
    }
    if (ocr && rec.no && rows.no2 && ask.indexOf("no") < 0 && rows.no2.toUpperCase().replace(/[^A-Z0-9]/g, "").indexOf(rec.no.toUpperCase().replace(/[^A-Z0-9]/g, "")) < 0) ask.push("no");
    rec.date = anyDate(sure("date", find(/^((quote|quotation|proforma|invoice|bill)\s*)?date\b\s*:?/i), 75));
    if (isQ) {
      rec.ref = text(/^ref(erence)?\.?\s*(no|number)?\b\.?\s*:?/i);
      var days = num(text(/^valid(ity)?\s*\(?days\)?\s*:?/i)),
        until = anyDate(find(/^valid\s*(until|till|upto|up to)\s*:?/i));
      if (until) rec.validTill = until;
      else if (rec.date) rec.validTill = iso(addDays(parse(rec.date), days || 30));
      rec.subject = text(/^sub(ject)?\s*:/i, true);
      if (ocr && rec.ref) rec.ref = rec.ref.replace(/^JFA[^\d]{0,2}(?=\d)/i, "JFA/");
      if (ocr && /^\d+$/.test(rec.no) && rec.ref && rec.ref.indexOf(rec.no) >= 0 && /\d{4}$/.test(rec.ref)) rec.ref = rec.ref.slice(0, rec.ref.indexOf(rec.no)).replace(/[^a-z]+$/i, "") + "/" + rec.no + "/" + rec.ref.slice(-4);
    } else {
      rec.po = text(/^(customer\s*)?p\.?o\.?\s*(no|number)\b\.?\s*:?/i);
      rec.poDate = anyDate(find(/^po date\s*:?/i)) || null;
      rec.dispatched = text(/^dispatched through\s*:?/i);
    }
    rec.terms = text(/^payment terms\s*:?/i);
    /* the customer: the box that starts with Quotation to, Bill to and so on. Only the left half of the page. */
    var h0 = -1,
      i,
      box = /^((quotation|quote|invoice|proforma)\s*(to|for)|bill(ed)?\s*to|buyer|customer details|to)\b/i;
    for (i = 0; i < L.length && h0 < 0; i++)
      if (box.test(L[i].c[0].t) && L[i].c[0].x < 200 && !/^to\s*:?\s*\S+.*\d{2}\.\d{2}\.\d{4}/i.test(L[i].c[0].t)) h0 = i;
    if (h0 >= 0) {
      var name = "",
        adr = [],
        mid = 315;
      for (i = h0; i < Math.min(L.length, h0 + 14); i++) {
        var row = line(L[i]);
        if (i > h0 && (/^sub(ject)?\s*:/i.test(row) || /^s\.?\s*(l\.?)?\s*no\b/i.test(row) || /description/i.test(row))) break;
        var left = L[i].c
          .filter(function (q) {
            return q.x < mid;
          })
          .map(function (q) {
            return q.t;
          })
          .filter(function (t) {
            return !/^(to|m\/s|address|name)\s*:?$/i.test(t);
          })
          .join(" ")
          .trim();
        if (i === h0) {
          left = left.replace(box, "").replace(/^\s*(\(customer\))?\s*:?\s*/i, "");
          if (/^(m\/s\.?)?$/i.test(left)) continue;
        }
        left = left.replace(/^to\s*:\s*/i, "");
        if (!left) continue;
        var g = /^(customer\s*)?gst\s*(in|no)?\b\.?\s*(no\.?)?\s*:?\s*([0-9]{2}[A-Z0-9]{13})?/i.exec(left);
        if (g) {
          if (g[4]) rec.custGstin = g[4].toUpperCase();
          continue;
        }
        if (/^place of supply/i.test(left)) continue;
        var ph = /^(ph|phone|mobile|mob|cell|contact)\b\.?\s*(no\.?)?\s*:?\s*(.*)$/i.exec(left);
        if (ph) {
          rec.custPhone = ph[3];
          continue;
        }
        if (!name) {
          name = left;
          L[i].c.forEach(function (q) {
            if (q.x < mid && ask.indexOf("custName") < 0) sure("custName", q, 55);
          });
        } else adr.push(left);
      }
      rec.custName = name.replace(/[\s,.;]+$/, "").replace(ocr ? /^M[\/Il1|]?[Ss5]\b\.?\s*/ : /$^/, "M/S. ");
      rec.custAddress = adr.join("\n");
    }
    if (!rec.custGstin) {
      var own = String(biz().gstin || "").toUpperCase(),
        gs = (L.slice(Math.max(0, h0)).map(line).join("\n").match(/\b\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]\b/g) || []).filter(function (x) {
          return x !== own && x.slice(2, 12) !== own.slice(2, 12);
        });
      if (gs.length === 1) rec.custGstin = gs[0];
    }
    if (ocr && rec.custGstin && !K.gstOk(rec.custGstin)) ask.push("custGstin");
    /* who made this paper: a bill of a supplier is no sale */
    K.whose9(L.map(line), h0, rec);
    /* the table: from its heading to the first total */
    var t0 = -1;
    for (i = 0; i < L.length && t0 < 0; i++)
      if (/\bdescription\b|\bparticulars\b/i.test(line(L[i])) && /\bq(ty|uantity)\b/i.test(line(L[i]))) t0 = i;
    if (t0 < 0 && ocr) for (i = 0; i < L.length && t0 < 0; i++) if (/descri|particul/i.test(line(L[i])) && (L[i].c.length > 3 || /q[tfl]?y|quant|rate|amount/i.test(line(L[i])))) t0 = i;
    var rate = num((/gst rate[^\d\n]*([\d.]+)\s*%/i.exec(all) || [])[1]) || 0,
      cg = /cgst\s*@?\s*([\d.]+)\s*%/i.exec(all),
      ig = /igst\s*@?\s*([\d.]+)\s*%/i.exec(all);
    if (!rate && cg) rate = num(cg[1]) * 2;
    if (!rate && ig) rate = num(ig[1]);
    rec.gstMode = /inter-?state/i.test(all) && !/intra-?state/i.test(all) ? "Inter-State" : "Auto";
    if (t0 >= 0) {
      var two = /supply rate/i.test(L.slice(Math.max(0, t0 - 2), t0 + 3).map(line).join(" ")),
        ex = two
          ? (function () {
              var x = 1e9;
              L.slice(Math.max(0, t0 - 2), t0 + 3).forEach(function (r) {
                r.c.forEach(function (q) {
                  if (/erection/i.test(q.t)) x = q.x - 30;
                });
              });
              return x;
            })()
          : 1e9,
        body = [],
        stop =
          /^(gst type|gst rate|gsttype|total(\s*(amount|\(|:|[\d,.])|$)|sub\s*total|grand total|amount in words|amount chargeable|quoted amount|taxable value|terms\s*&|declaration|supply\s+[\d,.]+$|sample for checking|page \d)/i;
      for (i = t0 + 1; i < L.length; i++) {
        var tx = line(L[i]);
        if (ocr && L[i].p === L[t0].p && L[t0].y - L[i].y < 7) continue; /* bits of the heading itself */
        if (/^(u\.?\s*rate|supply rate|rate \(rs|amount \(rs|\(rs|rate$)/i.test(tx) || (/description/i.test(tx) && /qty/i.test(tx))) continue;
        if (stop.test(tx) || (/(^|\s)(total amount|total \(taxable|grand total|gst type)/i.test(tx))) {
          if (/^(sample for checking|page \d)/i.test(tx)) continue;
          break;
        }
        body.push(L[i]);
      }
      /* the lines of the table, when the paper was a picture */
      var RU = (rows.rules || []).map(function (q) {
        return q.y + (10 - q.p) * 100000;
      }).sort(function (a, z) {
        return z - a;
      });
      var qx = 1e9;
      L[t0].c.forEach(function (q) {
        if (/^q[tfl]?y|quant/i.test(q.t)) qx = Math.min(qx, q.x);
      });
      /* rows with a quantity and amounts are items. Rows with text only belong to the item above or below, whichever is closer together. */
      var its = [],
        loose = [];
      body.forEach(function (r) {
        var c = r.c.slice(),
          o = { r: r, y: r.y + (10 - r.p) * 100000, d: "", low: 100 },
          nums = [];
        if (ocr) {
          c = c.map(function (q) {
            if (q.x < qx - 9) return q;
            var t = q.t.replace(/[|\[\]{}_~]/g, "").trim();
            /* one stroke in the column of the quantity is a one */
            if (/^[pilIjtT!'7]$/.test(t) && q.x < qx + 45 && q.k < 85) {
              o.guess = t !== "7";
              return Object.assign({}, q, { t: t === "7" ? "7" : "1" });
            }
            if (!isNum(t) && /\d/.test(t) && !UNIT.test(t)) {
              var z = t.replace(/[oOQD]/g, "0").replace(/[lI|!]/g, "1").replace(/S/g, "5").replace(/B/g, "8").replace(/^[^\d(-]+/, "").replace(/(\d)[.](\d{3}[.,]\d\d)$/, "$1,$2").replace(/^(\d{1,3})[.,\s]+(\d{3})[.,\s]+(\d\d)$/, "$1,$2.$3").replace(/^(\d+)\s(\d\d)$/, "$1.$2").replace(/(\d)[,](\d\d)$/, "$1.$2");
              if (isNum(z)) return Object.assign({}, q, { t: z });
            }
            if (/^\d{1,3}[.]\d{3}$/.test(t)) return Object.assign({}, q, { t: t.replace(".", ",") }); /* 2.100 is two thousand one hundred */
            if (/^[-—–=_.:;]+$/.test(t)) return Object.assign({}, q, { t: "-" });
            return Object.assign({}, q, { t: t });
          }).filter(function (q) {
            return q.t;
          });
          c.forEach(function (q) {
            if (q.x < qx - 9 && q.k !== undefined && /[a-z]{3}/i.test(q.t)) o.low = Math.min(o.low, q.k);
          });
        }
        while (c.length > 1 && (isNum(c[c.length - 1].t) || /^\d+(\.\d+)?\s*%$/.test(c[c.length - 1].t) || c[c.length - 1].t === "-"))
          nums.unshift(c.pop());
        /* the unit stands between quantity and price */
        var unit = null,
          q = null,
          bare0 = false;
        /* a list of work without prices: quantity and unit, and nothing behind them */
        if (c.length > 1 && !nums.some(function (n) { return isNum(n.t); }) && UNIT.test(c[c.length - 1].t) && isNum(c[c.length - 2].t) && c[c.length - 1].x > 180) {
          unit = c.pop();
          q = c.pop();
          nums = [{ t: "0", x: 1e9 }];
          bare0 = true;
        } else if (!nums.length && c.length > 1 && /^\d+(\.\d+)?\s*(nos?|sets?|mtrs?|kgs?|jobs?|lots?)\.?$/i.test(c[c.length - 1].t) && c[c.length - 1].x > 180) {
          var sp0 = /^([\d.]+)\s*(.*)$/.exec(c.pop().t);
          q = { t: sp0[1] };
          unit = { t: sp0[2] };
          nums = [{ t: "0", x: 1e9 }];
          bare0 = true;
        } else
        if (nums.length && c.length > 1 && /^[a-z.\/ ]{1,9}$/i.test(c[c.length - 1].t) && c[c.length - 1].x > 180) {
          unit = c.pop();
          if (c.length > 1 && isNum(c[c.length - 1].t)) q = c.pop();
        } else if (nums.length && c.length > 1 && /^\d+(\.\d+)?\s+[a-z.]{1,7}$/i.test(c[c.length - 1].t) && c[c.length - 1].x > 180) {
          var sp = c.pop().t.split(/\s+/);
          q = { t: sp[0] };
          unit = { t: sp[1] };
        } else if (nums.length > 2) q = nums.shift();
        if (!q || !nums.length) {
          /* a serial number at the start of the text: here the next item begins */
          var first = r.c.length > 1 && /^\d{1,3}\s?[.):]{0,2}$/.test(r.c[0].t),
            cs = first ? r.c.slice(1) : r.c,
            tl = cs
              .map(function (n) {
                return n.t;
              })
              .join(" ");
          if (ocr && !/[a-z0-9]{2}/i.test(tl)) return;
          loose.push({ y: o.y, x: cs[0].x, t: tl, first: first, low: o.low, sec: !first && r.c.length === 1 && !/^\d/.test(r.c[0].t), cap: tl.length > 5 && tl === tl.toUpperCase() });
          return;
        }
        var pct = nums.filter(function (n) {
            return /%$/.test(n.t);
          })[0],
          m = nums.filter(function (n) {
            return !/%$/.test(n.t);
          }),
          hsn = c.length > 1 && /^\d{4,8}$/.test(c[c.length - 1].t) ? c.pop().t : "";
        if (c.length && /^\d{1,3}[.)]?$/.test(c[0].t)) c.shift();
        if (!pct && !two && m.length > 2 && (num(m[1].t) <= 28 || num(m[1].t) === 40)) pct = m.splice(1, 1)[0];
        o.d = c
          .map(function (n) {
            return n.t;
          })
          .join(" ")
          .replace(/^\d{1,3}[.)]\s+/, "");
        o.x = c.length ? c[0].x : 1e9;
        o.i = { desc: "", hsn: hsn, qty: val(q.t), unit: unit ? unit.t : "", rate: 0, gst: pct ? num(pct.t) : -1 };
        if (o.i.gst > 0 && o.i.gst < 1) o.i.gst = r2(o.i.gst * 100);
        if (two) {
          var s = m.filter(function (n) {
              return n.x < ex;
            }),
            e = m.filter(function (n) {
              return n.x >= ex;
            });
          o.i.rate = s.length ? val(s[0].t) : 0;
          if (e.length && val(e[0].t)) o.i.erate = val(e[0].t);
          o.amt = (s[1] ? val(s[1].t) : 0) + (e[1] ? val(e[1].t) : 0);
        } else {
          o.i.rate = val(m[0].t);
          o.amt = m[1] ? val(m[1].t) : null;
          if (m.length === 1 && o.i.qty) o.amt = null;
          if (ocr && o.amt && Math.abs(o.amt - lineAmt(o.i)) > 1) {
            /* price, quantity and amount belong together. One wrong digit shows, and the other two say what it was */
            var A = o.amt,
              R = o.i.rate,
              Qn = o.i.qty,
              near = function (a, z) {
                return Math.abs(a - z) <= 1;
              },
              qq = R ? A / R : 0;
            o.fix = true;
            if (near(Qn * R / 100, A)) o.i.rate = r2(R / 100);
            else if (near(Qn * R, A / 100)) o.amt = r2(A / 100);
            else if (qq >= 1 && qq < 10000 && Math.abs(qq - Math.round(qq)) < 0.002) o.i.qty = Math.round(qq);
            else if (Qn) o.i.rate = r2(A / Qn);
          }
        }
        if (bare0) o.amt = null;
        its.push(o);
      });
      /* a heading stands further left than the descriptions */
      var dx = Math.min.apply(
          null,
          loose
            .filter(function (l) {
              return !l.sec;
            })
            .map(function (l) {
              return l.x;
            })
            .concat(
              its
                .map(function (o) {
                  return o.x;
                })
                .filter(function (x) {
                  return x < 1e8;
                }),
              [1e9]
            )
        ),
        txt = its.reduce(function (a, o, k) {
          if (o.d) a.push({ y: o.y, t: o.d, k: k, low: o.low });
          return a;
        }, []);
      if (dx > 1e8)
        dx = loose
          .map(function (l) {
            return l.x;
          })
          .sort(function (a, b) {
            return b - a;
          })[0];
      /* is there text of an item right above and right below, closer than a normal row? then it is no heading */
      function between(y) {
        return loose.some(function (z) {
          return !z.cap && Math.abs(z.y - y) < 13;
        });
      }
      loose.forEach(function (l) {
        if (l.sec && (l.x < dx - 8 || (ocr && l.cap && l.x < dx + 60 && l.t.length > 7 && !between(l.y)))) txt.push({ y: l.y, t: l.t, sec: true });
        else txt.push({ y: l.y, t: l.t, first: l.first, low: l.low });
      });
      txt.sort(function (a, b) {
        return b.y - a.y;
      });
      var out = [];
      its.forEach(function (o, k) {
        o.l = [];
      });
      for (var z = 0; z <= its.length; z++) {
        /* the text between item z-1 and item z */
        var up = its[z - 1],
          dn = its[z],
          seg = txt.filter(function (t) {
            return !t.sec && t.k === undefined && (!up || t.y < up.y) && (!dn || t.y > dn.y);
          });
        if (!seg.length) continue;
        var ys = seg.map(function (t) {
            return t.y;
          }),
          a0 = up && up.d ? up.y : null,
          b0 = dn && dn.d ? dn.y : null,
          gap = [],
          at = seg.length;
        var cut = up && dn ? RU.filter(function (y) { return y < up.y - 2 && y > dn.y + 2; }) : [],
          st = seg
            .map(function (t) {
              return !!t.first;
            })
            .indexOf(true);
        if (!up) at = 0;
        else if (cut.length)
          at = seg.filter(function (t) {
            return t.y > cut[0];
          }).length;
        else if (dn && st >= 0) at = st;
        else if (dn) {
          for (var g1 = 1; g1 < seg.length; g1++) gap.push(ys[g1 - 1] - ys[g1]);
          var big = Math.max.apply(null, gap.concat([0])),
            sm = Math.min.apply(null, gap.concat([1e9]));
          if (gap.length && big > sm * 1.3) at = gap.indexOf(big) + 1;
          else if (a0 !== null && b0 !== null) at = a0 - ys[0] <= ys[ys.length - 1] - b0 + 1 ? seg.length : 0;
          else if (!dn.d && !up.d) at = Math.ceil(seg.length / 2);
          else if (!dn.d) at = 0;
        }
        seg.forEach(function (t, n) {
          (n < at ? up || dn : dn || up).l.push(t);
        });
      }
      its.forEach(function (o) {
        if (o.d) o.l.push({ y: o.y, t: o.d, low: o.low });
        o.l.sort(function (a, b) {
          return b.y - a.y;
        });
        var ls = o.l
          .map(function (t) {
            return t.t;
          })
          .filter(function (t) {
            var hs = /^HSN\s*(\/\s*SAC)?\s*:\s*(\d{4,8})$/i.exec(t);
            if (hs) o.i.hsn = hs[2];
            return !hs;
          });
        o.i.desc = ls.join("\n");
        o.top = o.l.length ? o.l[0].y : o.y;
        if (o.i.gst < 0) o.i.gst = /bill of supply/i.test(rec.docType) ? 0 : rate || 18;
        var bad = o.amt !== null && Math.abs(o.amt - lineAmt(o.i)) > 1;
        if (bad) doubt.push("Check the quantity and price of " + (ls[0] || "one item") + ".");
        var low = o.l.reduce(function (n, t) {
          return Math.min(n, t.low === undefined ? 100 : t.low);
        }, 100);
        out.push({ y: o.top, i: o.i, ask: bad || (ocr && (low < 40 || o.fix || (o.guess && !o.amt) || !ls.length)) });
      });
      txt.forEach(function (t) {
        if (t.sec) out.push({ y: t.y, i: { sec: true, desc: t.t } });
      });
      out.sort(function (a, b) {
        return b.y - a.y;
      });
      rec.items = out.map(function (o) {
        return o.i;
      });
      if (two) rec.layout = "supply";
      var above = 0;
      /* right above the table: the title of the work in the middle, and the first section under it */
      var hx = t0 - 1,
        tops = [];
      if (L[hx] && /supply\s*rate/i.test(line(L[hx]))) hx--;
      while (hx >= 0 && tops.length < 2 && L[hx].c.length === 1 && /[a-z]{3}/i.test(L[hx].c[0].t) && !/:/.test(L[hx].c[0].t) && !/^(gstin|page|quotation$|tax invoice|proforma)/i.test(L[hx].c[0].t)) tops.unshift(L[hx--].c[0]);
      if (tops.length === 2 && !(tops[1].x < tops[0].x - 5 || two)) tops.shift();
      if (tops.length === 2) {
        rec.heading = tops[0].t;
        rec.items.unshift({ sec: true, desc: tops[1].t });
        above = 1;
      } else if (tops.length && tops[0].x > 120) rec.heading = tops[0].t;
      else if (tops.length && two) {
        rec.items.unshift({ sec: true, desc: tops[0].t });
        above = 1;
      }
      out.forEach(function (o, n) {
        if (o.ask) ask.push("i" + (n + above));
      });
    }
    rec.items.forEach(function (i) {
      var li = i.sec ? null : findItem(i.desc) || sameItem(i.desc);
      if (li) i.itemId = li.id;
    });
    /* the terms */
    var T0 = -1;
    for (i = 0; i < L.length && T0 < 0; i++) if (/^(terms\s*&\s*conditions|terms\s*and\s*conditions|terms&conditions)/i.test(line(L[i]).replace(/ (?=\S( |$))/g, ""))) T0 = i;
    if (T0 >= 0) {
      var tc = [];
      for (i = T0 + 1; i < L.length; i++) {
        var w = line(L[i]);
        if (/^(declaration|company'?s bank|for j\s*fire|bank details|authori[sz]ed|sample for checking|page \d)/i.test(w)) break;
        var m1 = /^\d{1,2}[.)]?\s+(.*)$/.exec(w);
        if (m1) tc.push(m1[1]);
        else if (tc.length) tc[tc.length - 1] += " " + w;
      }
      rec.tc = tc.join("\n");
    } else rec.tc = "";
    var gt = /grand total.*/i.exec(all),
      gn = gt ? gt[0].replace(/\([^)]{0,4}\)/g, " ").match(/[\d,]+(?:\.\d+)?/g) || [] : [],
      total = gn.length ? val(gn[gn.length - 1]) : 0;
    if (!rec.docType) doubt.push("It does not say whether it is a quotation or an invoice.");
    if (!rec.no) doubt.push("The number was not found.");
    if (!rec.date) doubt.push("The date was not found.");
    if (!rec.custName) doubt.push("The customer was not found.");
    if (!rec.items.length) doubt.push("No items were found.");
    if (total && rec.items.length) {
      var mine = calcInv(rec, biz()).grand;
      if (Math.abs(mine - total) > 1)
        ask.push("total"),
          doubt.push("The file says " + m2(total) + " in total, the form comes to " + m2(mine) + ". Compare the items.");
    }
    ["no", "date", "custName"].forEach(function (k) {
      if (!rec[k] && ask.indexOf(k) < 0) ask.push(k);
    });
    return {
      rec: rec,
      total: total,
      doubt: doubt,
      ask: ask.filter(function (k, n) {
        return ask.indexOf(k) === n;
      })
    };
  }
  /* the same goods under a slightly different name: "ABC 6KG FIRE EXTINGUISHER (REFILL)" and "ABC 6 KG Fire Extinguisher Refill" */
  function goodsKey(t) {
    return String(t || "")
      .split("\n")[0]
      .toUpperCase()
      .replace(/(\d)\s*(KGS?|LTRS?|LITRES?|MM|MTRS?|HP|KW)\b/g, "$1$2")
      .replace(/KGS\b/g, "KG")
      .replace(/REFILLING/g, "REFILL")
      .replace(/[^A-Z0-9.*]+/g, " ")
      .replace(/\bCAP\b|\bTYPE\b|\bNEW\b|\bWITH\b|\bTHE\b|\bOF\b/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .sort()
      .join(" ");
  }
  function sameItem(t) {
    var k = goodsKey(t);
    return k
      ? S.items.filter(function (i) {
          return goodsKey(i.name) === k;
        })[0] || null
      : null;
  }
  /* one file: what kind it is, and what stands in it */
  async function readOld(file, name) {
    var k = fileKind({ name: name || file.name, mimeType: file.type })[1],
      rows = [];
    if (k === "PDF") {
      rows = await pdfRows(file);
      /* a scan has pictures and hardly any text */
      if (rows.length < 8) rows = await K.picRows(file, "PDF");
    } else if (k === "Excel" && /\.xlsx$/i.test(name || file.name)) rows = await sheetRowsOf(file);
    else if (k === "Photo") rows = await K.picRows(file, "Photo");
    else return { kind: k, rec: null, doubt: [], ask: [] };
    if (!rows.length) return { kind: k, rec: null, doubt: [], scan: k === "PDF" };
    return Object.assign({ kind: k }, readPaper(rows));
  }

  /* ===== an old quotation, invoice or price list: read, saved, and kept. The work is in desk-read.js ===== */
  function uploadOld(o) {
    return K.uploadOld(o);
  }
  function oldFilesNew() {
    OLDF.list = null;
  }

  /* ===== prices from old quotations and invoices =====
     Reads the files, takes the newest price of each item, shows where the prices differ, and saves only what is ticked. */
  function pricesFromOld() {
    var Y = window.JF_SYNC,
      s = Y.state(),
      spot = h("div", { class: "stack" }),
      p = h("input", {
        type: "file",
        multiple: true,
        class: "hide",
        accept: ".pdf,.xlsx,image/*,application/pdf",
        "aria-label": "Choose old quotations or invoices"
      }),
      rows = [],
      saveB = btn("Save these prices", null, save, "primary grow");
    saveB.disabled = true;
    p.addEventListener("change", function () {
      var l = Array.prototype.slice.call(p.files);
      p.value = "";
      if (l.length)
        run(
          l.map(function (f) {
            return {
              name: f.name,
              get: function () {
                return f;
              }
            };
          })
        );
    });
    async function fromDrive() {
      spot.replaceChildren(h("p", { class: "note" }, "Opening Old files."));
      try {
        var r = await Y.openFolder("");
        run(
          r.files
            .filter(function (f) {
              return /\.(pdf|xlsx)$/i.test(f.name || "");
            })
            .slice(0, 60)
            .map(function (f) {
              return {
                name: f.name,
                get: function () {
                  return Y.getFile(f.id);
                }
              };
            })
        );
      } catch (e) {
        spot.replaceChildren(h("p", { class: "note warn" }, Y.explain(e)));
      }
    }
    async function run(files) {
      var seen = {},
        skip = [];
      saveB.disabled = true;
      for (var n = 0; n < files.length; n++) {
        spot.replaceChildren(h("p", { class: "note" }, "Reading " + (n + 1) + " of " + files.length + ": " + files[n].name));
        try {
          var g = await readOld(await files[n].get(), files[n].name);
          if (!g.rec || !g.rec.items.length) {
            skip.push(files[n].name);
            continue;
          }
          g.rec.items.forEach(function (i) {
            if (i.sec || !num(i.rate) || !i.desc) return;
            var k = goodsKey(i.desc);
            (seen[k] = seen[k] || []).push({ i: i, d: g.rec.date || "", no: g.rec.no || files[n].name });
          });
        } catch (e) {
          skip.push(files[n].name);
        }
      }
      rows = Object.keys(seen)
        .map(function (k) {
          var l = seen[k].sort(function (a, b) {
              return String(b.d).localeCompare(String(a.d));
            }),
            li = findItem(l[0].i.desc) || sameItem(l[0].i.desc),
            other = [];
          l.slice(1).forEach(function (x) {
            if (
              num(x.i.rate) !== num(l[0].i.rate) &&
              !other.some(function (y) {
                return num(y.i.rate) === num(x.i.rate);
              })
            )
              other.push(x);
          });
          return { top: l[0], li: li, other: other, on: !li || num(li.rate) !== num(l[0].i.rate) };
        })
        .sort(function (a, b) {
          return NAMES.compare(a.top.i.desc, b.top.i.desc);
        });
      draw(skip);
    }
    function draw(skip) {
      var n = rows.filter(function (r) {
        return r.on;
      }).length;
      saveB.disabled = !n;
      fill(
        spot,
        rows.length
          ? h(
              "p",
              { class: "note" },
              rows.length + " items found. Where the prices differ, the newest one is taken. Untick what you do not want."
            )
          : h("p", { class: "note warn" }, "No prices were found in these files."),
        h(
          "ul",
          { class: "flist" },
          rows.map(function (r, k) {
            var c = h("input", { type: "checkbox", id: "po-" + k }),
              f = h("input", {
                type: "number",
                inputmode: "decimal",
                min: "0",
                step: "any",
                class: "price-in",
                "aria-label": "Price of " + r.top.i.desc,
                value: r.top.i.rate
              });
            c.checked = r.on;
            c.addEventListener("change", function () {
              r.on = c.checked;
              saveB.disabled = !rows.some(function (x) {
                return x.on;
              });
              markDirty();
            });
            f.addEventListener("input", function () {
              r.top.i.rate = num(f.value);
              markDirty();
            });
            return h(
              "li",
              { class: "plain" },
              c,
              h(
                "label",
                { class: "grow", for: "po-" + k },
                h("b", null, r.li ? r.li.name : r.top.i.desc.split("\n")[0]),
                h(
                  "small",
                  null,
                  "From " +
                    r.top.no +
                    (r.top.d ? ", " + fmtDate(r.top.d) : "") +
                    (r.li ? (hasPrice(r.li) ? ". In your list now: " + money(r.li.rate) : ". In your list without a price") : ". New in your list")
                ),
                r.other.length
                  ? h(
                      "small",
                      { class: "bad" },
                      "Also " +
                        r.other
                          .map(function (x) {
                            return money(x.i.rate) + " on " + x.no + (x.d ? " (" + fmtDate(x.d) + ")" : "");
                          })
                          .join(", ")
                    )
                  : null
              ),
              f
            );
          })
        ),
        skip.length ? h("p", { class: "note" }, "Not read: " + skip.join(", ") + ".") : null
      );
    }
    async function save() {
      var l = rows.filter(function (r) {
        return r.on && num(r.top.i.rate) > 0;
      });
      if (!l.length) {
        toast("Nothing is ticked", true);
        return;
      }
      var ok = await write(
        function () {
          return db.batch(
            l.map(function (r) {
              var i = r.top.i;
              return r.li
                ? itemOp(
                    r.li.id,
                    Object.assign({}, r.li, { rate: num(i.rate), hsn: r.li.hsn || i.hsn, unit: r.li.unit || i.unit })
                  )
                : itemOp(newId("items"), {
                    name: i.desc.split("\n")[0],
                    spec: i.desc.split("\n").slice(1).join("\n"),
                    kind: /refill|service|erection|installation|testing/i.test(i.desc) ? "Service" : "Equipment",
                    hsn: i.hsn,
                    unit: i.unit,
                    rate: num(i.rate),
                    gst: num(i.gst)
                  });
            })
          );
        },
        l.length + (l.length === 1 ? " price saved" : " prices saved")
      );
      if (ok) closeSheet();
    }
    openSheet(
      "Prices from old files",
      h(
        "div",
        { class: "stack" },
        h("p", { class: "note" }, "Reads your old quotations and invoices (PDF or Excel) and puts the newest price of each item in your list. You see everything before it is saved."),
        h(
          "div",
          { class: "actions" },
          !s.guest && s.drive ? btn("Read Old files in Google Drive", "folder-open", fromDrive, "dark") : null,
          btn("Choose files", "upload", function () { p.click(); }),
          p
        ),
        spot
      ),
      { wide: true, foot: [saveB] }
    );
  }

  /* ===== import a list from Excel, CSV or pasted text ===== */
  async function unzip(buf) {
    var v = new DataView(buf),
      n = buf.byteLength,
      e = n - 22;
    while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error("notzip");
    var cnt = v.getUint16(e + 10, true),
      p = v.getUint32(e + 16, true),
      files = {},
      td = new TextDecoder();
    for (var i = 0; i < cnt; i++) {
      if (v.getUint32(p, true) !== 0x02014b50) break;
      var m = v.getUint16(p + 10, true),
        cs = v.getUint32(p + 20, true),
        nl = v.getUint16(p + 28, true),
        xl = v.getUint16(p + 30, true),
        cl = v.getUint16(p + 32, true),
        off = v.getUint32(p + 42, true),
        name = td.decode(new Uint8Array(buf, p + 46, nl));
      files[name.replace(/^\//, "")] = { m: m, cs: cs, off: off };
      p += 46 + nl + xl + cl;
    }
    return {
      has: function (n) {
        return !!files[n];
      },
      text: async function (n) {
        var f = files[n];
        if (!f) return "";
        var s = f.off + 30 + v.getUint16(f.off + 26, true) + v.getUint16(f.off + 28, true),
          b = new Uint8Array(buf, s, f.cs);
        if (f.m === 0) return td.decode(b);
        if (f.m !== 8 || !window.DecompressionStream) throw new Error("nozip");
        return await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
      }
    };
  }
  /* all visible sheets of an Excel file: name and rows. first: stop at the first one with more than one row */
  async function readBook(buf, first) {
    var z = await unzip(buf),
      P = new DOMParser(),
      X = async function (n) {
        return P.parseFromString(await z.text(n), "application/xml");
      },
      T = function (e, n) {
        return Array.prototype.slice.call(e.getElementsByTagNameNS("*", n));
      };
    if (!z.has("xl/workbook.xml")) throw new Error("notxlsx");
    var wb = await X("xl/workbook.xml"),
      rel = await X("xl/_rels/workbook.xml.rels"),
      map = {},
      ss = [];
    T(rel, "Relationship").forEach(function (r) {
      map[r.getAttribute("Id")] = r.getAttribute("Target");
    });
    if (z.has("xl/sharedStrings.xml"))
      ss = T(await X("xl/sharedStrings.xml"), "si").map(function (si) {
        return T(si, "t")
          .filter(function (t) {
            return t.parentNode.localName !== "rPh";
          })
          .map(function (t) {
            return t.textContent;
          })
          .join("");
      });
    var all = [],
      sheets = T(wb, "sheet");
    for (var i = 0; i < sheets.length; i++) {
      if ((sheets[i].getAttribute("state") || "visible") !== "visible") continue;
      var id =
          sheets[i].getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id") ||
          sheets[i].getAttribute("r:id"),
        t = map[id];
      if (!t) continue;
      t = t.charAt(0) === "/" ? t.slice(1) : "xl/" + t.replace(/^\.\//, "");
      if (!z.has(t)) continue;
      var rows = T(await X(t), "row")
        .map(function (r) {
          var out = [],
            k = 0;
          T(r, "c").forEach(function (c) {
            var ref = (c.getAttribute("r") || "").replace(/\d+/g, ""),
              col = k;
            if (ref) {
              col = 0;
              for (var q = 0; q < ref.length; q++) col = col * 26 + ref.charCodeAt(q) - 64;
              col--;
            }
            k = col + 1;
            var ty = c.getAttribute("t"),
              vv = T(c, "v")[0],
              val = "";
            if (ty === "s") val = ss[+(vv ? vv.textContent : -1)] || "";
            else if (ty === "inlineStr")
              val = T(c, "t")
                .map(function (t) {
                  return t.textContent;
                })
                .join("");
            else if (vv)
              val =
                ty === "str" || ty === "e"
                  ? vv.textContent
                  : ty === "b"
                    ? vv.textContent === "1"
                      ? "Yes"
                      : "No"
                    : Number(vv.textContent);
            out[col] = val;
          });
          for (var q = 0; q < out.length; q++) if (out[q] === undefined) out[q] = "";
          return out;
        })
        .filter(function (r) {
          return r.some(function (x) {
            return String(x).trim() !== "";
          });
        });
      all.push({ name: sheets[i].getAttribute("name") || "", rows: rows });
      if (first && rows.length > 1) break;
    }
    return all;
  }
  /* the first sheet that has more than one row */
  async function readXlsx(buf) {
    return (await readBook(buf, true)).reduce(function (best, x) {
      return x.rows.length > best.length ? x.rows : best;
    }, []);
  }
  function readText(t) {
    t = String(t)
      .replace(/^\uFEFF/, "")
      .replace(/\r\n?/g, "\n");
    var lines = t.split("\n").filter(function (l) {
      return l.trim();
    });
    if (!lines.length) return [];
    /* a separator counts only when most lines use it, the same number of times; commas inside 1,450 do not count */
    var d =
      ["\t", ";", "|", ","].filter(function (ch) {
        var n = lines.slice(0, 30).map(function (l) {
            return (
              (ch === "," ? l.replace(/"[^"]*"/g, "").replace(/(\d),(?=\d{2,3}(\D|$))/g, "$1") : l).split(ch).length - 1
            );
          }),
          m = {},
          top = 0;
        n.forEach(function (k) {
          if (k) {
            m[k] = (m[k] || 0) + 1;
            top = Math.max(top, m[k]);
          }
        });
        var have = n.filter(Boolean).length;
        return ch === "\t" ? have >= n.length / 2 : have >= n.length * 0.8 && top >= n.length * 0.6;
      })[0] || "";
    if (!d)
      return lines.map(function (l) {
        l = l.replace(/^\s*(\d+[.)]|[-*•])\s+/, "");
        var m =
          /^(.*?)\s*(?:[-–:=]|₹|\brs\.?|\binr\b)[\s₹:.=-]*(?:rs\.?\s*)?([\d,]+(?:\.\d+)?)\s*(?:\/-|\/=)?\s*$/i.exec(
            l
          ) || /^(.*\D)\s+([\d,]{3,}(?:\.\d+)?)\s*(?:\/-)?\s*$/.exec(l);
        return m && m[1].trim() ? [m[1].trim(), m[2]] : [l.trim(), ""];
      });
    var rows = [],
      row = [],
      cur = "",
      qt = false;
    for (var i = 0; i < t.length; i++) {
      var x = t[i];
      if (qt) {
        if (x === '"') {
          if (t[i + 1] === '"') {
            cur += '"';
            i++;
          } else qt = false;
        } else cur += x;
      } else if (x === '"' && cur === "") qt = true;
      else if (x === d) {
        row.push(cur.trim());
        cur = "";
      } else if (x === "\n") {
        row.push(cur.trim());
        rows.push(row);
        row = [];
        cur = "";
      } else cur += x;
    }
    row.push(cur.trim());
    rows.push(row);
    return rows.filter(function (r) {
      return r.some(function (c) {
        return c !== "";
      });
    });
  }
  function toNum(v) {
    if (typeof v === "number") return v;
    var s = String(v == null ? "" : v)
      .replace(/[₹,\s]/g, "")
      .replace(/^(rs\.?|inr)/i, "")
      .replace(/\/[-=]$/, "")
      .replace(/%$/, "");
    return s !== "" && isFinite(s) ? Number(s) : NaN;
  }
  function toDate(v) {
    var ok = function (y, m, d) {
      if (y < 100) y += 2000;
      var t = new Date(y, m - 1, d);
      return y > 1990 && y < 2100 && t.getMonth() === m - 1 && t.getDate() === d ? iso(t) : "";
    };
    if (typeof v === "number") return v > 30000 && v < 80000 ? iso(new Date(1899, 11, 30 + Math.floor(v))) : "";
    var s = String(v || "").trim(),
      m;
    if ((m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/.exec(s))) return ok(+m[1], +m[2], +m[3]);
    if ((m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})$/.exec(s))) return ok(+m[3], +m[2], +m[1]);
    var k = function (x) {
      return MON.indexOf(x.slice(0, 1).toUpperCase() + x.slice(1, 3).toLowerCase()) + 1;
    };
    if ((m = /^(\d{1,2})[\s-]*([A-Za-z]{3,9})[\s,.-]*(\d{2,4})$/.exec(s)) && k(m[2])) return ok(+m[3], k(m[2]), +m[1]);
    if ((m = /^([A-Za-z]{3,9})[\s,.'-]*(\d{2,4})$/.exec(s)) && k(m[1])) return ok(+m[2], k(m[1]), 1);
    if ((m = /^(\d{1,2})[-\/](\d{4})$/.exec(s))) return ok(+m[2], +m[1], 1);
    return "";
  }
  /* cfg: title, help, sample, fields[{k,t,re,need,num,date}], make(row)->record or null, save(records), extra */
  function importSheet(cfg) {
    var rows = [],
      head = true,
      map = {},
      out = h("div", { class: "stack" }),
      ta = h("textarea", { id: "im-text", rows: 5, placeholder: cfg.sample, "aria-label": "Paste your list" }),
      file = h("input", {
        type: "file",
        id: "im-file",
        accept: ".xlsx,.csv,.tsv,.txt,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        class: "hide"
      }),
      go = btn("Import", null, run, "primary grow"),
      recs = [];
    go.disabled = true;
    function take(r) {
      rows = r;
      map = {};
      if (!rows.length) {
        out.replaceChildren(h("div", { class: "empty" }, "No rows found."));
        go.disabled = true;
        return;
      }
      var W = Math.max.apply(
          null,
          rows.map(function (x) {
            return x.length;
          })
        ),
        hi = -1,
        hs = 0;
      rows.slice(0, 15).forEach(function (r, i) {
        var s = 0;
        cfg.fields.forEach(function (f) {
          if (
            r.some(function (c) {
              return typeof c === "string" && c.length < 40 && f.re.test(c);
            })
          )
            s++;
        });
        if (
          s > hs &&
          r.every(function (c) {
            return typeof c !== "number" && isNaN(toNum(c));
          })
        ) {
          hs = s;
          hi = i;
        }
      });
      head = hs > 0;
      if (head) rows = rows.slice(hi);
      var H = head ? rows[0] : [],
        used = {};
      if (head)
        cfg.fields.forEach(function (f) {
          for (var c = 0; c < W; c++)
            if (!used[c] && typeof H[c] === "string" && f.re.test(H[c])) {
              map[f.k] = c;
              used[c] = 1;
              break;
            }
        });
      var body = head ? rows.slice(1) : rows,
        part = function (c, t) {
          var n = body.filter(function (r) {
            return r[c] !== undefined && r[c] !== "";
          });
          return (
            n.length >= body.length * 0.5 &&
            n.filter(function (r) {
              return t(r[c]);
            }).length >=
              n.length * 0.7
          );
        };
      cfg.fields.forEach(function (f) {
        if (map[f.k] !== undefined || (!f.need && head) || (!f.need && !f.guess)) return;
        var order = [];
        for (var c = 0; c < W; c++) order.push(c);
        if (f.num) order.reverse();
        for (var j = 0; j < order.length; j++) {
          var c = order[j];
          if (used[c]) continue;
          if (
            f.date
              ? part(c, function (v) {
                  return !!toDate(v);
                })
              : f.num
                ? part(c, function (v) {
                    return !isNaN(toNum(v));
                  })
                : part(c, function (v) {
                    return typeof v === "string" && isNaN(toNum(v)) && !toDate(v);
                  })
          ) {
            map[f.k] = c;
            used[c] = 1;
            break;
          }
        }
      });
      show(W, H);
    }
    function show(W, H) {
      var body = head ? rows.slice(1) : rows,
        cols = [["", "Not in my list"]];
      for (var c = 0; c < W; c++) {
        var ex = body
          .map(function (r) {
            return r[c];
          })
          .filter(function (v) {
            return v !== undefined && v !== "";
          })[0];
        cols.push([
          String(c),
          head && H[c]
            ? String(H[c])
            : "Column " + (c + 1) + (ex !== undefined ? " (" + String(ex).slice(0, 18) + ")" : "")
        ]);
      }
      var pv = h("div", { class: "stack" });
      function calc() {
        var get = function (r, k) {
            return map[k] === undefined || map[k] === "" ? undefined : r[map[k]];
          },
          bad = 0;
        recs = [];
        if (cfg.begin) cfg.begin();
        body.forEach(function (r) {
          var o = {};
          cfg.fields.forEach(function (f) {
            o[f.k] = get(r, f.k);
          });
          var x = cfg.make(o);
          if (x) recs.push(x);
          else bad++;
        });
        go.disabled = !recs.length;
        go.textContent = recs.length
          ? "Import " + recs.length + " " + (recs.length === 1 ? cfg.one : cfg.many)
          : "Import";
        pv.replaceChildren(
          h(
            "p",
            { class: "note" },
            recs.length + " ready to import" + (bad ? ", " + bad + " skipped because " + cfg.why : "") + "."
          ),
          recs.length
            ? h(
                "div",
                { class: "table-wrap" },
                h(
                  "table",
                  null,
                  h(
                    "thead",
                    null,
                    h(
                      "tr",
                      null,
                      cfg.cols.map(function (c) {
                        return h("th", { class: c[2] ? "r" : "" }, c[0]);
                      })
                    )
                  ),
                  h(
                    "tbody",
                    null,
                    recs.slice(0, 8).map(function (x) {
                      return h(
                        "tr",
                        null,
                        cfg.cols.map(function (c) {
                          return h("td", { class: c[2] ? "r num" : "" }, c[1](x));
                        })
                      );
                    })
                  )
                )
              )
            : "",
          recs.length > 8 ? h("p", { class: "note" }, "and " + (recs.length - 8) + " more") : ""
        );
      }
      out.replaceChildren(
        h("h4", null, "Check the columns"),
        h(
          "div",
          { class: "grid2" },
          cfg.fields.map(function (f) {
            var s = sel(cols, map[f.k] === undefined ? "" : String(map[f.k]), "im-" + f.k);
            s.addEventListener("change", function () {
              map[f.k] = s.value === "" ? undefined : +s.value;
              calc();
            });
            return fld(f.t + (f.need ? "" : " (optional)"), s);
          })
        ),
        pv,
        cfg.extra || ""
      );
      calc();
    }
    file.addEventListener("change", async function () {
      var f = file.files[0];
      if (!f) return;
      try {
        var x = /\.(xlsx|xlsm)$/i.test(f.name)
          ? await readXlsx(await f.arrayBuffer())
          : /\.xls$/i.test(f.name)
            ? null
            : readText(await f.text());
        if (!x) throw new Error("xls");
        ta.value = "";
        take(x);
      } catch (e) {
        go.disabled = true;
        out.replaceChildren(
          h(
            "div",
            { class: "empty" },
            /nozip/.test(e.message)
              ? "This phone cannot open Excel files here. Copy the rows from Excel and paste them above instead."
              : "Could not read this file. Save it as .xlsx or .csv and try again, or copy the rows and paste them above."
          )
        );
      }
      file.value = "";
    });
    var t0;
    ta.addEventListener("input", function () {
      clearTimeout(t0);
      t0 = setTimeout(function () {
        take(readText(ta.value));
      }, 250);
    });
    async function run() {
      go.disabled = true;
      var msg = await cfg.save(recs);
      if (msg) {
        toast(msg);
        closeSheet();
      } else go.disabled = false;
    }
    openSheet(
      cfg.title,
      h(
        "div",
        { class: "stack" },
        h("p", { class: "note" }, cfg.help),
        h(
          "div",
          { class: "actions" },
          btn("Choose Excel or CSV file", "upload", function () {
            file.click();
          }),
          file
        ),
        fld("Or paste the rows here", ta),
        out
      ),
      { wide: true, foot: [go] }
    );
  }
  function importItems() {
    var kill = h("input", { type: "checkbox", id: "im-kill" }),
      st = S.items.filter(function (i) {
        return i.starter && !hasPrice(i);
      });
    kill.checked = true;
    var seen = {};
    importSheet({
      title: "Import items",
      one: "item",
      many: "items",
      why: "they have no name",
      sample: "ABC extinguisher 6 kg - 1450\nRefilling 6 kg - 450",
      help: "Use your own Excel sheet, or paste rows from Excel, Google Sheets or WhatsApp. Items already in your list are updated, new ones are added.",
      fields: [
        { k: "name", t: "Item name", re: /item|name|descr|particular|product|equipment|material|service/i, need: true },
        { k: "rate", t: "Price", re: /price|rate|amount|cost|mrp|₹|\brs\b/i, num: true, guess: true },
        { k: "unit", t: "Unit", re: /^\s*(unit|uom|units)\b/i },
        { k: "hsn", t: "HSN / SAC", re: /hsn|sac/i },
        { k: "gst", t: "GST %", re: /gst|tax/i },
        { k: "kind", t: "Type", re: /type|category|kind/i }
      ],
      cols: [
        [
          "Item",
          function (x) {
            return x.name;
          }
        ],
        [
          "Unit",
          function (x) {
            return x.unit || "";
          }
        ],
        [
          "GST",
          function (x) {
            return x.gst == null ? "" : x.gst + "%";
          },
          1
        ],
        [
          "Price",
          function (x) {
            return x.rate == null ? "" : m2(x.rate);
          },
          1
        ]
      ],
      begin: function () {
        seen = {};
      },
      make: function (o) {
        var n = String(o.name == null ? "" : o.name).trim();
        if (!n || !isNaN(toNum(n)) || seen[n.toLowerCase()]) return null;
        seen[n.toLowerCase()] = 1;
        var r = toNum(o.rate),
          g = toNum(o.gst);
        if (!isNaN(g) && g > 0 && g < 1) g = r2(g * 100);
        return {
          name: n,
          rate: isNaN(r) ? null : r2(r),
          unit: o.unit == null ? null : String(o.unit).trim(),
          hsn: o.hsn == null ? null : String(o.hsn).trim(),
          gst: isNaN(g) || g > 100 ? null : g,
          kind:
            o.kind == null
              ? null
              : /serv|labou?r|install|refill|amc|mainten/i.test(String(o.kind))
                ? "Service"
                : /spare|part|valve|gauge/i.test(String(o.kind))
                  ? "Spare"
                  : "Equipment"
        };
      },
      extra: st.length
        ? h(
            "label",
            { class: "check" },
            kill,
            h("span", null, "Remove the " + st.length + " starter items that have no price")
          )
        : null,
      save: async function (recs) {
        var add = 0,
          up = 0,
          names = {};
        recs.forEach(function (r) {
          names[r.name.toLowerCase()] = 1;
        });
        var ok = await write(function () {
          var ops = recs.map(function (r) {
            var old = findItem(r.name),
              b = old || {
                kind: /refill|install|service|servic|inspect|maintenance|amc|audit|testing|noc/i.test(r.name)
                  ? "Service"
                  : "Equipment",
                unit: "Nos",
                hsn: "",
                gst: 18,
                rate: null
              };
            if (old) up++;
            else add++;
            return itemOp(old ? old.id : newId("items"), {
              name: old ? old.name : r.name,
              kind: r.kind || b.kind,
              unit: r.unit || b.unit,
              hsn: r.hsn || b.hsn,
              gst: r.gst == null ? b.gst : r.gst,
              rate: r.rate == null ? b.rate : r.rate
            });
          });
          if (kill.checked)
            st.forEach(function (x) {
              if (!names[String(x.name).toLowerCase()]) ops.push({ path: "items/" + x.id, x: true });
            });
          return db.batch(ops);
        });
        return ok ? add + " added, " + up + " updated" : "";
      }
    });
  }
  function hash(s) {
    var a = 5381,
      b = 52711;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      a = ((a * 33) ^ c) >>> 0;
      b = ((b * 31) ^ c) >>> 0;
    }
    return a.toString(36) + b.toString(36);
  }
  function importPayments() {
    var cnt = {},
      have = {},
      t = iso(today()),
      same = function (d, a, from, note) {
        return [
          d,
          r2(num(a)),
          String(from || "")
            .trim()
            .toLowerCase(),
          String(note || "")
            .trim()
            .toLowerCase()
        ].join("|");
      };
    importSheet({
      title: "Import payments",
      one: "payment",
      many: "payments",
      why: "they are already in the app, the date or amount is missing, or the date is in the future",
      sample: "12/04/2025\t25000\tABC Mills\tUPI\nMay 2025\t140000",
      help: "Bring in older payments from Excel, or paste the rows. Each row needs a date (or month) and an amount. Payments that are already in the app are not added twice.",
      fields: [
        { k: "date", t: "Date", re: /date|month|day/i, need: true, date: true },
        { k: "amt", t: "Amount", re: /amount|received|credit|paid|total|value|₹|\brs\b/i, need: true, num: true },
        { k: "from", t: "Received from", re: /from|customer|name|party|client|particular/i, guess: true },
        { k: "mode", t: "How it was paid", re: /mode|method|type|paid by|via/i },
        { k: "note", t: "Note", re: /note|remark|ref|invoice|descr|narration/i }
      ],
      cols: [
        [
          "Date",
          function (x) {
            return dmy(x.date);
          }
        ],
        [
          "From",
          function (x) {
            return x.from;
          }
        ],
        [
          "How",
          function (x) {
            return x.mode;
          }
        ],
        [
          "Amount",
          function (x) {
            return m2(x.amount);
          },
          1
        ]
      ],
      /* what is already in the app is skipped, also when the list was downloaded from here */
      begin: function () {
        cnt = {};
        have = {};
        S.receipts.forEach(function (r) {
          var k = same(r.date, r.amount, r.kind === "month" ? receiptName(r) : r.from, r.note);
          have[k] = (have[k] || 0) + 1;
        });
      },
      make: function (o) {
        var d = toDate(o.date),
          a = toNum(o.amt);
        if (!d || d > t || isNaN(a) || a <= 0) return null;
        var m = String(o.mode || "").toLowerCase(),
          r = {
            date: d,
            amount: r2(a),
            from: String(o.from == null ? "" : o.from).trim(),
            mode: /upi|g[\s-]*pay|google\s*pay|phone\s*pe|paytm|bhim/.test(m)
              ? "UPI"
              : /cash/.test(m)
                ? "Cash"
                : /ch(e|q)/.test(m)
                  ? "Cheque"
                  : /card/.test(m)
                    ? "Card"
                    : /bank|neft|rtgs|imps|transfer/.test(m)
                      ? "Bank transfer"
                      : "Other",
            note: String(o.note == null ? "" : o.note).trim(),
            invoiceId: null,
            invoiceNo: ""
          },
          k = [r.date, r.amount, r.from, r.note].join("|"),
          h0 = same(r.date, r.amount, r.from, r.note);
        cnt[k] = (cnt[k] || 0) + 1;
        if (have[h0]) {
          have[h0]--;
          return null;
        }
        r._id = "i-" + hash(k + "|" + cnt[k]);
        return r;
      },
      save: async function (recs) {
        var ok = await write(function () {
          return db.batch(
            recs.map(function (x) {
              var r = Object.assign({}, x),
                id = r._id;
              delete r._id;
              r.by = who();
              r.created = new Date().toISOString();
              return { path: "receipts/" + id, d: r };
            })
          );
        });
        return ok ? recs.length + (recs.length === 1 ? " payment imported" : " payments imported") : "";
      }
    });
  }

  /* ==========================================================
   PART 16. STOCK
   Counting, adding and taking out, warnings, history
   ========================================================== */
  /* ===== Stock: how many extinguishers and spares are in the store =====
   The numbers are worked out in the part TOTALS (stockData). Here they are shown, counted and corrected. */
  function qtyT(q) {
    return trim0(num(q), 2);
  }
  function stockOf(i) {
    return i ? stockData().of[i.id] || null : null;
  }
  /* small text for a line in a form or list: 12 in stock */
  function inStock(l) {
    var i = itemIndex().of(l),
      x = forStock(i) ? stockOf(i) : null;
    return x && x.known ? qtyT(x.qty) + " in stock" : "";
  }
  /* the same, but a warning when more is sold than there is */
  function stockHint(l, selling) {
    var i = itemIndex().of(l),
      x = forStock(i) ? stockOf(i) : null;
    if (!x || !x.known) return "";
    return selling && num(l.qty) > x.qty ? "Only " + qtyT(Math.max(0, x.qty)) + " in stock" : qtyT(x.qty) + " in stock";
  }
  var STOCKLOOK = { Low: "warn", "None left": "warn", "Out of stock": "bad", "Count again": "bad" };
  function stockRow(x) {
    return h(
      "li",
      null,
      h(
        "button",
        {
          type: "button",
          onclick: function () {
            stockSheet(x.i);
          }
        },
        ic(kindIcon(x.i)),
        h(
          "span",
          { class: "grow" },
          h("b", null, x.i.name),
          h(
            "small",
            null,
            [
              x.i.kind || "Equipment",
              x.min != null ? "warn at " + qtyT(x.min) : "",
              x.counted ? "counted " + fmtDate(x.counted) : ""
            ]
              .filter(Boolean)
              .join(" · ")
          ),
          STOCKLOOK[x.s] ? h("span", { class: "pills" }, pill(x.s, STOCKLOOK[x.s])) : null
        ),
        x.known
          ? h("b", { class: "num" }, qtyT(x.qty) + (x.i.unit ? " " + x.i.unit : ""))
          : h("span", { class: "sub" }, "Not counted")
      )
    );
  }

  function stockView() {
    var root = h("div", { class: "stack" }),
      head = h("div", { class: "stack" }),
      chips = h("div"),
      list = h("div", { class: "stack" });
    var q = h("input", {
      class: "search",
      type: "search",
      id: "stockSearch",
      placeholder: "Search item",
      "aria-label": "Search stock",
      oninput: typed(
        function (v) {
          VS.stockQ = v;
        },
        function () {
          rows();
        }
      )
    });
    function rows() {
      var f = VS.stockFilter,
        s = String(VS.stockQ || "")
          .trim()
          .toLowerCase(),
        L = stockData()
          .list.filter(function (x) {
            return (
              (f === "All" ||
                (f === "Low"
                  ? x.low || x.s === "None left" || x.s === "Count again"
                  : f === "Spares"
                    ? x.i.kind === "Spare"
                    : x.i.kind !== "Spare")) &&
              (!s || [x.i.name, x.i.hsn].join(" ").toLowerCase().indexOf(s) >= 0)
            );
          })
          .sort(function (a, b) {
            return byName(a.i, b.i);
          }),
        yes = L.filter(function (x) {
          return x.known;
        }),
        no = L.filter(function (x) {
          return !x.known;
        });
      chips.replaceChildren(
        chipRow(["All", "Low", "Equipment", "Spares"], f, function (v) {
          VS.stockFilter = v;
          rows();
        })
      );
      if (!L.length) {
        list.replaceChildren(
          emptyMsg(
            "items",
            0,
            f === "Low"
              ? "Nothing is low."
              : f === "Spares" && !s
                ? "No spares in your list yet. Tap Add spares."
                : S.items.length
                  ? "No item matches."
                  : "No items yet. Add your equipment on the Items page first."
          )
        );
        return;
      }
      if (K.small9()) {
        var p = paged(yes.concat(no), "stock", 8, f + "|" + s, rows, list);
        fill(list, h("ul", { class: "flist box" }, p.rows.map(stockRow)), p.bar);
        return;
      }
      list.replaceChildren.apply(
        list,
        [
          yes.length ? h("ul", { class: "flist box" }, yes.map(stockRow)) : null,
          no.length ? h("h4", { class: "mon" }, "Not counted yet (" + no.length + ")") : null,
          no.length ? h("ul", { class: "flist box" }, no.map(stockRow)) : null
        ].filter(Boolean)
      );
    }
    function draw() {
      var D = stockData(),
        has = D.known.filter(function (x) {
          return x.qty > 0;
        }).length;
      head.replaceChildren(
        strip([
          [
            "In stock",
            has + (has === 1 ? " item" : " items"),
            D.list.length - D.known.length ? D.list.length - D.known.length + " not counted yet" : "all counted"
          ],
          ["Low", String(D.low.length), D.low.length ? "time to buy" : "nothing to buy now"],
          [
            "Worth",
            fitMoney(D.value),
            D.noCost.length ? D.noCost.length + " without a purchase price" : "at purchase price, before GST"
          ]
        ]),
        bar(
          btn(
            "Count stock",
            "clipboard-check",
            function () {
              countSheet();
            },
            "primary"
          ),
          btn("Add or take out", "package-plus", function () {
            moveSheet();
          }),
          btn("Add spares", "cog", sparesSheet),
          takeBtn("stock")
        ),
        D.known.length
          ? ""
          : h(
              "p",
              { class: "note" },
              "Count your store once. From then on the app adds what you buy and takes off what you invoice, send with a challan or use on a visit."
            )
      );
      rows();
    }
    root.append(head, q, chips, list);
    return {
      title: function () {
        return "Stock";
      },
      sub: function () {
        return "Extinguishers and spares in your store";
      },
      el: root,
      refresh: draw
    };
  }

  /* type how many there are. What is left blank keeps its number. only: count just this item */
  function countSheet(only) {
    var vals = {},
      q = "",
      list = h("ul", { class: "flist" }),
      sum = h("span", { class: "num" }),
      go = btn("Save count", null, save, "primary");
    var s = h("input", {
      class: "search",
      type: "search",
      id: "countSearch",
      "data-free": "1",
      placeholder: "Search item",
      "aria-label": "Search items",
      oninput: typed(
        function (v) {
          q = v.trim().toLowerCase();
        },
        function () {
          draw();
        }
      )
    });
    function n() {
      return Object.keys(vals).filter(function (k) {
        return vals[k] !== "";
      }).length;
    }
    function foot() {
      sum.textContent = n() ? n() + (n() === 1 ? " item counted" : " items counted") : "Nothing typed yet";
      go.disabled = !n();
    }
    function draw() {
      var L = stockData()
        .list.filter(function (x) {
          return only ? x.id === only.id : !q || x.i.name.toLowerCase().indexOf(q) >= 0;
        })
        .sort(function (a, b) {
          return byName(a.i, b.i);
        });
      list.replaceChildren.apply(
        list,
        L.length
          ? L.map(function (x) {
              var f = h("input", {
                type: "number",
                inputmode: "decimal",
                min: "0",
                step: "any",
                class: "price-in",
                id: "ct-" + x.id,
                "aria-label": "How many " + x.i.name,
                placeholder: x.known ? qtyT(x.qty) : "0",
                value: vals[x.id] || ""
              });
              f.addEventListener("input", function () {
                vals[x.id] = f.value;
                foot();
              });
              return h(
                "li",
                null,
                h(
                  "label",
                  { class: "rowlab", for: "ct-" + x.id },
                  h(
                    "span",
                    { class: "grow" },
                    h("b", null, x.i.name),
                    h(
                      "small",
                      null,
                      x.known
                        ? "The app says " + qtyT(x.qty) + (x.i.unit ? " " + x.i.unit : "")
                        : "Not counted yet" + (x.i.unit ? ", " + x.i.unit : "")
                    )
                  ),
                  f
                )
              );
            })
          : [h("li", { class: "empty" }, "No item matches.")]
      );
      foot();
    }
    async function save() {
      var at = stamp(),
        ids = Object.keys(vals).filter(function (k) {
          return vals[k] !== "";
        });
      if (
        ids.some(function (k) {
          return num(vals[k]) < 0;
        })
      ) {
        toast("A count cannot be below zero", true);
        return;
      }
      var ok = await write(
        function () {
          return db.batch(
            ids.map(function (id) {
              var i = byId(S.items, id) || {};
              return {
                path: "stockmoves/" + newId("stockmoves"),
                d: {
                  itemId: id,
                  name: i.name || "",
                  kind: "count",
                  qty: num(vals[id]),
                  date: iso(today()),
                  why: "",
                  by: who(),
                  created: at
                }
              };
            })
          );
        },
        ids.length + (ids.length === 1 ? " item counted" : " items counted")
      );
      if (ok) closeSheet();
    }
    draw();
    return openSheet(
      only ? "Count " + only.name : "Count stock",
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "note" },
          "Type how many are in your store now." + (only ? "" : " Leave an item blank to keep its number.")
        ),
        only ? null : s,
        list,
        only
          ? null
          : h(
              "div",
              { class: "actions" },
              btn(
                "Item is missing? Add it",
                "plus",
                function () {
                  over(itemSheet(null), draw);
                },
                "small"
              )
            )
      ),
      { wide: !only, foot: [h("div", { class: "footsum" }, sum), go] }
    );
  }

  /* add something without a bill, or take something out without an invoice */
  var WHYLESS = ["Used by us", "Damaged", "Lost", "Sent back to the supplier", "Given as a sample", "Other"],
    WHYADD = ["Bought without a bill", "Found", "Came back from a customer", "Other"];
  function moveSheet(item, rec) {
    var isNew = !rec,
      d = rec || { kind: "less", qty: "", date: iso(today()) },
      dir = d.kind === "add" ? "add" : "less",
      L = stockData()
        .list.slice()
        .sort(function (a, b) {
          return byName(a.i, b.i);
        }),
      head = h("div"),
      why = h("select", { id: "mv-why" }),
      hint = h("p", { class: "note" });
    var f = {
      item: h(
        "select",
        { id: "mv-item" },
        h("option", { value: "" }, "Choose the item"),
        L.map(function (x) {
          return h("option", { value: x.id }, x.i.name);
        })
      ),
      qty: inp("mv-qty", "number", d.qty, {
        inputmode: "decimal",
        min: "0",
        step: "any",
        class: "huge",
        placeholder: "0"
      }),
      date: inp("mv-date", "date", d.date, { max: iso(today()) }),
      note: inp("mv-note", "text", d.note, { placeholder: "Optional" })
    };
    f.item.value = item ? item.id : d.itemId || "";
    function draw() {
      head.replaceChildren(
        seg(
          [
            ["less", "Take out"],
            ["add", "Add"]
          ],
          dir,
          function (v) {
            dir = v;
            markDirty();
            draw();
          },
          "Add or take out"
        )
      );
      var W = dir === "add" ? WHYADD : WHYLESS;
      why.replaceChildren.apply(why, opts(W, W.indexOf(d.why) >= 0 ? d.why : W[0]));
      tell();
    }
    function tell() {
      var i = byId(S.items, f.item.value),
        x = stockOf(i);
      hint.textContent = !i
        ? ""
        : x && x.known
          ? "In stock now: " +
            qtyT(x.qty) +
            (i.unit ? " " + i.unit : "") +
            (isNew && num(f.qty.value)
              ? ". After this: " + qtyT(r2(x.qty + (dir === "add" ? 1 : -1) * num(f.qty.value)))
              : "")
          : dir === "less"
            ? "This item is not counted yet. Count it first."
            : "This item is not counted yet.";
    }
    f.item.addEventListener("change", tell);
    f.qty.addEventListener("input", tell);
    draw();
    async function save() {
      var i = byId(S.items, f.item.value),
        n = num(f.qty.value),
        x = stockOf(i);
      if (!i) {
        toast("Choose the item", true);
        return;
      }
      if (n <= 0) {
        toast("Type how many", true);
        f.qty.focus();
        return;
      }
      if (!f.date.value || f.date.value > iso(today())) {
        toast("Pick today or an earlier date", true);
        return;
      }
      if (isNew && dir === "less" && !(x && x.known)) {
        toast("Count this item first, then take out", true);
        return;
      }
      var ok = await write(function () {
        return db
          .collection("stockmoves")
          .doc(isNew ? newId("stockmoves") : rec.id)
          .set({
            itemId: i.id,
            name: i.name,
            kind: dir,
            qty: n,
            date: f.date.value,
            why: why.value + (f.note.value.trim() ? ", " + f.note.value.trim() : ""),
            by: d.by || who(),
            created: d.created || stamp()
          });
      }, "Stock changed");
      if (ok) closeSheet();
    }
    return openSheet(
      isNew ? "Add or take out" : "Change this entry",
      h(
        "div",
        { class: "stack" },
        head,
        fld("Item", f.item),
        fld("How many", f.qty),
        hint,
        h("div", { class: "grid2" }, fld("Why", why), fld("Date", f.date)),
        fld("Note", f.note),
        h(
          "p",
          { class: "note" },
          "For goods that come with a supplier’s bill, use Purchases. They are added to the stock by themselves."
        )
      ),
      {
        foot: [
          btn("Save", null, save, "primary grow"),
          isNew
            ? null
            : delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("stockmoves").doc(rec.id).delete();
                }, "Entry deleted");
                if (ok) closeSheet();
              })
        ]
      }
    );
  }

  /* opens the record a stock line comes from */
  function openRef(ref) {
    var r = ref && byId(S[ref[0]], ref[1]);
    if (!r) return null;
    return {
      invoices: function () {
        return invoiceSheet(r);
      },
      purchases: function () {
        return purchaseSheet(r);
      },
      challans: function () {
        return challanSheet(r);
      },
      creditnotes: function () {
        return creditSheet(r);
      },
      visits: function () {
        return visitSheet(r);
      },
      stockmoves: function () {
        return r.kind === "count" ? countLine(r) : moveSheet(null, r);
      }
    }[ref[0]]();
  }
  /* one count: when, how many, and taking it back */
  function countLine(r) {
    return openSheet(
      "Count of " + fmtDate(r.date),
      h(
        "div",
        { class: "stack" },
        h(
          "div",
          { class: "totals" },
          h("div", { class: "big" }, h("span", null, "Counted"), h("span", { class: "num" }, qtyT(r.qty)))
        ),
        h(
          "p",
          { class: "note" },
          (r.by ? "Counted by " + r.by + ". " : "") +
            "If the number was wrong, count the item again. Deleting this count brings back the number from before it."
        )
      ),
      {
        guard: false,
        foot: [
          delBtn(async function () {
            var ok = await write(function () {
              return db.collection("stockmoves").doc(r.id).delete();
            }, "Count deleted");
            if (ok) closeSheet();
          }, "Delete this count")
        ]
      }
    );
  }

  /* one item: how many, when to warn, what it costs, and everything that went in and out */
  function stockSheet(i) {
    var x0 = stockOf(i),
      set = byId(S.stock, i.id) || {},
      top = h("div", { class: "stack" }),
      f = {
        min: inp("sk-min", "number", set.min, {
          inputmode: "decimal",
          min: "0",
          step: "any",
          placeholder: "No warning"
        }),
        cost: inp("sk-cost", "number", set.cost, {
          inputmode: "decimal",
          min: "0",
          step: "any",
          placeholder: x0 && x0.lastCost ? m2(x0.lastCost) + ", paid last" : "Not known"
        })
      };
    function draw() {
      var x = stockOf(byId(S.items, i.id) || i);
      if (!x) return;
      var mv = x.moves.slice().reverse(),
        n = 60;
      fill(
        top,
        h(
          "div",
          { class: "totals" },
          h(
            "div",
            { class: "big" },
            h("span", null, "In stock"),
            h("span", { class: "num" }, x.known ? qtyT(x.qty) + (i.unit ? " " + i.unit : "") : "Not counted yet")
          ),
          x.known && x.cost
            ? h(
                "div",
                null,
                h("span", null, "Worth, at " + m2(x.cost) + " each"),
                h("span", { class: "num" }, money(x.value))
              )
            : null,
          x.counted ? h("div", null, h("span", null, "Last count"), h("span", null, fmtDate(x.counted))) : null
        ),
        h(
          "div",
          { class: "actions" },
          btn(
            x.known ? "Count again" : "Count",
            "clipboard-check",
            function () {
              over(countSheet(i), draw);
            },
            x.known ? "" : "dark"
          ),
          btn("Add or take out", "package-plus", function () {
            over(moveSheet(i), draw);
          })
        ),
        mv.length ? h("h4", null, "In and out") : null,
        mv.length
          ? h(
              "ul",
              { class: "flist" },
              mv.slice(0, n).map(function (m) {
                return h(
                  "li",
                  { class: m.on ? "" : "old" },
                  h(
                    "button",
                    {
                      type: "button",
                      onclick: function () {
                        over(openRef(m.ref), draw);
                      }
                    },
                    h(
                      "span",
                      { class: "grow" },
                      h("b", null, m.t),
                      h(
                        "small",
                        null,
                        fmtDate(m.d) +
                          (m.on
                            ? m.k === "count"
                              ? ""
                              : ", then " + qtyT(m.bal) + " in stock"
                            : ", before the first count")
                      )
                    ),
                    h(
                      "b",
                      { class: "num" },
                      m.k === "count" ? "= " + qtyT(m.q) : (m.q > 0 ? "+" : "\u2212") + qtyT(Math.abs(m.q))
                    ),
                    ic("chevron-right")
                  )
                );
              })
            )
          : h("p", { class: "note" }, "Nothing came in or went out yet."),
        mv.length > n
          ? h("p", { class: "note" }, "Only the last " + n + " are listed. The Excel list Stock in and out has all.")
          : null
      );
    }
    async function save() {
      var ok = await write(function () {
        return db
          .collection("stock")
          .doc(i.id)
          .set({
            min: f.min.value === "" ? null : num(f.min.value),
            cost: f.cost.value === "" ? null : num(f.cost.value)
          });
      }, "Saved");
      if (ok) closeSheet();
    }
    draw();
    return openSheet(
      i.name,
      h(
        "div",
        { class: "stack" },
        h(
          "div",
          { class: "grid2" },
          fld("Warn me when this many are left", f.min),
          fld("Purchase price each (₹, before GST)", f.cost)
        ),
        top
      ),
      {
        foot: [
          btn("Save", null, save, "primary grow"),
          btn("Edit item", null, function () {
            if (top1().dirty) {
              toast("Save your changes first", true);
              return;
            }
            itemSheet(byId(S.items, i.id) || i);
          })
        ]
      }
    );
  }

  /* spares that most fire safety shops keep. Only the ticked ones go into the item list. */
  var SPARES = [
    "Extinguisher valve",
    "Pressure gauge",
    "Discharge hose with nozzle",
    "CO2 horn with hose",
    "Safety pin with chain",
    "ABC dry powder",
    "CO2 gas",
    "Foam solution (AFFF)",
    "Wall bracket",
    "Extinguisher stand",
    "O-ring and washer set",
    "Instruction label"
  ];
  function sparesSheet() {
    var on = {},
      L = SPARES.filter(function (n) {
        return !findItem(n);
      }),
      own = area("sp-own", "", 3),
      go = btn("Add to my list", null, save, "primary grow");
    async function save() {
      var names = L.filter(function (n) {
        return on[n];
      })
        .concat(own.value.split("\n"))
        .map(function (s) {
          return s.trim();
        })
        .filter(function (n, k, a) {
          return (
            n &&
            !findItem(n) &&
            a
              .map(function (x) {
                return x.toLowerCase();
              })
              .indexOf(n.toLowerCase()) === k
          );
        });
      if (!names.length) {
        toast("Tick a spare or type its name", true);
        return;
      }
      var ok = await write(
        function () {
          return db.batch(
            names.map(function (n) {
              return itemOp(newId("items"), {
                name: n,
                kind: "Spare",
                unit: /powder/i.test(n) ? "Kg" : /solution/i.test(n) ? "Ltr" : "Nos",
                hsn: "",
                rate: null,
                gst: 18
              });
            })
          );
        },
        names.length + (names.length === 1 ? " spare added" : " spares added")
      );
      if (ok) {
        VS.stockFilter = "Spares";
        closeSheet();
      }
    }
    return openSheet(
      "Add spares",
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "note" },
          "Tick the spares you keep. You can change the names and prices later on the Items page."
        ),
        h(
          "div",
          { class: "ticks" },
          L.map(function (n, k) {
            var c = h("input", { type: "checkbox", id: "sp-" + k });
            c.addEventListener("change", function () {
              on[n] = c.checked;
            });
            return h("label", { class: "check", for: "sp-" + k }, c, h("span", null, n));
          })
        ),
        fld("Others, one in each line", own)
      ),
      { foot: [go] }
    );
  }

  /* ==========================================================
   PART 17. CUSTOMERS AND BILLING
   What each customer owes, statement of account, quotations, invoices and bills, and the links between them
   ========================================================== */
  /* ===== what each customer owes ===== */
  function custKey(n) {
    return String(n || "")
      .trim()
      .toLowerCase();
  }
  /* the balance of every customer: what is open on the invoices, less money that is not linked to an invoice */
  function dues() {
    return once("dues", function () {
      var m = {},
        doc = {};
      S.invoices.forEach(function (i) {
        doc[i.id] = i;
        if (!isBill(i)) return;
        var k = custKey(i.custName),
          p = payInfo(i);
        m[k] = r2((m[k] || 0) + p.left - p.over);
      });
      S.receipts.forEach(function (r) {
        if (r.kind === "month") return;
        var i = r.invoiceId ? doc[r.invoiceId] : null;
        if (i && isBill(i)) return;
        var k = custKey(i ? i.custName : r.from);
        if (k) m[k] = r2((m[k] || 0) - num(r.amount));
      });
      return m;
    });
  }
  /* everyone in the saved list, and everyone whose name was only typed on an invoice, or on a quotation that has an advance */
  function everyCustomer() {
    return once("everyCustomer", function () {
      var has = {},
        out = S.customers.slice(),
        doc = {},
        add = function (i) {
          var k = custKey(i.custName);
          if (!k || has[k]) return;
          has[k] = 1;
          out.push({
            name: String(i.custName).trim(),
            address: i.custAddress || "",
            gstin: i.custGstin || "",
            phone: i.custPhone || "",
            typed: true
          });
        };
      out.forEach(function (c) {
        has[custKey(c.name)] = 1;
      });
      S.invoices.filter(isBill).sort(byDate).forEach(add);
      S.invoices.forEach(function (i) {
        doc[i.id] = i;
      });
      S.receipts.forEach(function (r) {
        var i = r.kind !== "month" && doc[r.invoiceId];
        if (i && dues()[custKey(i.custName)] < -0.5) add(i);
      });
      return out.sort(byName);
    });
  }
  /* all lines of one customer: add is what he has to pay, less is what came in or was credited */
  function accountOf(name) {
    var k = custKey(name),
      L = [],
      mine = {},
      put = function (date, t, add, less, n) {
        L.push({ date: date || "", t: t, add: r2(add), less: r2(less), n: n || 0 });
      };
    S.invoices.forEach(function (i) {
      if (!isBill(i) || custKey(i.custName) !== k) return;
      mine[i.id] = i;
      put(i.date, DOCNAME[i.docType || "TAX INVOICE"] + " " + (i.no || ""), grandOf(i), 0);
    });
    S.creditnotes.forEach(function (c) {
      if (mine[c.invoiceId])
        put(c.date, "Credit note " + (c.no || "") + " for " + (mine[c.invoiceId].no || ""), 0, grandOf(c), 1);
    });
    S.receipts.forEach(function (r) {
      if (r.kind === "month" || !num(r.amount)) return;
      var i = r.invoiceId ? mine[r.invoiceId] || byId(S.invoices, r.invoiceId) : null;
      if (i ? custKey(i.custName) !== k : custKey(r.from) !== k) return;
      var a = num(r.amount),
        how = [r.mode, i ? "for " + (i.no || "") : "", r.note].filter(Boolean).join(", ");
      if (a > 0) put(r.date, "Received" + (how ? ", " + how : ""), 0, a, 2);
      else put(r.date, "Paid back" + (how ? ", " + how : ""), -a, 0, 3);
    });
    /* on the same day: invoice, credit note, money in, money back, discount. Invoices marked paid without a payment, and the rest that was TDS or a discount */
    Object.keys(mine).forEach(function (id) {
      var i = mine[id],
        p = payInfo(i),
        last = receiptsOf(id).pop();
      if (p.old && p.g - p.left > 0)
        put(i.date, "Marked " + p.s.toLowerCase() + ", " + (i.no || ""), 0, p.g - p.left, 2);
      else if (i.settled && r2(p.g - p.paid) > 0)
        put(last ? last.date : i.date, "TDS or discount, " + (i.no || ""), 0, p.g - p.paid, 4);
    });
    L.sort(function (a, b) {
      return a.date.localeCompare(b.date) || a.n - b.n;
    });
    var bal = 0;
    L.forEach(function (x) {
      bal = r2(bal + x.add - x.less);
      x.bal = bal;
    });
    return { lines: L, bal: bal };
  }
  /* the lines of a period, with what was open before it */
  function accountPart(name, from, to) {
    var A = accountOf(name),
      before = A.lines.filter(function (x) {
        return from && x.date < from;
      }),
      rows = A.lines.filter(function (x) {
        return (!from || x.date >= from) && (!to || x.date <= to);
      }),
      open = before.length ? before[before.length - 1].bal : 0,
      bal = open;
    rows = rows.map(function (x) {
      bal = r2(bal + x.add - x.less);
      return Object.assign({}, x, { bal: bal });
    });
    return {
      rows: rows,
      open: open,
      bal: bal,
      add: rows.reduce(function (s, x) {
        return r2(s + x.add);
      }, 0),
      less: rows.reduce(function (s, x) {
        return r2(s + x.less);
      }, 0),
      from: from,
      to: to || iso(today())
    };
  }
  function dueText(n) {
    return n > 0.5 ? money(n) + " to collect" : n < -0.5 ? money(-n) + " in advance" : "";
  }

  /* ===== Customers ===== */
  function customersView() {
    var list = h("div", { class: "stack" }),
      root = h("div", { class: "stack" });
    var q = h("input", {
      class: "search",
      type: "search",
      id: "custSearch",
      placeholder: "Search customers",
      "aria-label": "Search customers",
      oninput: typed(
        function (v) {
          VS.custQ = v;
        },
        function () {
          draw();
        }
      )
    });
    function draw() {
      var due = dues(),
        s = VS.custQ.trim().toLowerCase(),
        rows = everyCustomer().filter(function (c) {
          return !s || [c.name, c.gstin, c.phone, c.email, c.address].join(" ").toLowerCase().indexOf(s) >= 0;
        }),
        p = paged(rows, "custs", 40, s, draw, list);
      fill(
        list,
        rows.length
          ? h(
              "ul",
              { class: "flist box" },
              p.rows.map(function (c) {
                return h(
                  "li",
                  null,
                  h(
                    "button",
                    {
                      type: "button",
                      onclick: function () {
                        customerSheet(c);
                      }
                    },
                    ic("users"),
                    h(
                      "span",
                      { class: "grow" },
                      h("b", null, c.name || "Unnamed"),
                      h(
                        "small",
                        null,
                        [c.gstin ? "GSTIN " + c.gstin : "No GSTIN", c.phone, c.typed ? "not in your saved list" : "", c.id ? K.byWho("customers/" + c.id) : ""]
                          .filter(Boolean)
                          .join(" · ")
                      )
                    ),
                    Math.abs(due[custKey(c.name)] || 0) > 0.5
                      ? h(
                          "b",
                          { class: "num" },
                          due[custKey(c.name)] > 0
                            ? money(due[custKey(c.name)])
                            : h("small", null, dueText(due[custKey(c.name)]))
                        )
                      : null,
                    ic("chevron-right")
                  )
                );
              })
            )
          : emptyMsg(
              "customers",
              0,
              everyCustomer().length
                ? "No customer matches."
                : "No customers yet. Add each customer once and pick them on quotations, invoices and certificates."
            ),
        p.bar
      );
    }
    root.append(
      bar(
        btn(
          "Add customer",
          "plus",
          function () {
            customerSheet(null);
          },
          "primary"
        ),
        takeBtn("customers")
      ),
      q,
      list
    );
    return {
      title: function () {
        return "Customers";
      },
      sub: function () {
        return "With what each one still has to pay";
      },
      el: root,
      refresh: draw
    };
  }
  function customerSheet(c) {
    var isNew = !c || !c.id,
      known = !!c && !!custKey(c.name),
      d = c || {};
    var f = {
        name: inp("c-name", "text", d.name),
        address: area("c-addr", d.address, 3),
        gstin: inp("c-gstin", "text", d.gstin, { autocapitalize: "characters" }),
        phone: inp("c-phone", "text", d.phone),
        email: inp("c-email", "text", d.email, { inputmode: "email", autocapitalize: "none", spellcheck: "false" })
      },
      note = h("p", { class: "note" });
    function chk() {
      var g = f.gstin.value.trim().toUpperCase();
      note.textContent = !g
        ? "Leave the GSTIN blank for an unregistered customer (B2C)."
        : g.length !== 15
          ? "A GSTIN has 15 characters. Check it on the GST portal."
          : stateOf(g)
            ? "State: " + stateOf(g)
            : "Unknown state code in GSTIN.";
    }
    f.gstin.addEventListener("input", chk);
    chk();
    var docs = !known
      ? []
      : S.invoices
          .filter(function (i) {
            return custKey(i.custName) === custKey(c.name);
          })
          .sort(function (a, b) {
            return (b.date || "").localeCompare(a.date || "");
          });
    async function save() {
      if (!f.name.value.trim()) {
        toast("Add the customer name", true);
        return;
      }
      var id = isNew ? newId("customers") : c.id;
      var ok = await write(function () {
        return db
          .collection("customers")
          .doc(id)
          .set({
            name: f.name.value.trim(),
            address: f.address.value.trim(),
            gstin: f.gstin.value.trim().toUpperCase(),
            phone: f.phone.value.trim(),
            email: f.email.value.trim()
          });
      }, "Customer saved");
      if (ok) closeSheet();
    }
    var bal = known ? dues()[custKey(c.name)] || 0 : 0,
      any = known && (docs.some(isBill) || Math.abs(bal) > 0.5);
    return openSheet(
      !c ? "New customer" : isNew ? "Customer" : "Edit customer",
      h(
        "div",
        { class: "stack" },
        c && isNew
          ? h(
              "p",
              { class: "note" },
              "This name was typed on a document. Save it once, then you can pick it on the next one."
            )
          : null,
        any
          ? h(
              "div",
              { class: "totals" },
              h(
                "div",
                { class: "big" },
                h("span", null, bal < -0.5 ? "Paid in advance" : "To collect"),
                h("span", { class: "num" }, money(Math.abs(bal)))
              )
            )
          : null,
        any
          ? h(
              "div",
              { class: "actions" },
              btn(
                "Statement of account",
                "file-text",
                function () {
                  statementSheet(c.name);
                },
                "small"
              ),
              mailsIn([d.email, d.phone].join(" ")).length
                ? btn(
                    "Mail",
                    "mail",
                    function () {
                      mailSheet({
                        to: mailsIn([d.email, d.phone].join(" "))[0],
                        cust: c.name,
                        text: "Dear " + c.name + ",\n\n" + signOff()
                      });
                    },
                    "small"
                  )
                : null
            )
          : null,
        fld("Customer name", f.name),
        fld("Address", f.address),
        h("div", { class: "grid2 one" }, fld("Phone", f.phone), fld("Email", f.email)),
        fld("GSTIN", f.gstin),
        note,
        docs.length
          ? [
              h("h4", null, "Documents"),
              h(
                "ul",
                { class: "flist" },
                docs.slice(0, 12).map(function (i) {
                  return h(
                    "li",
                    null,
                    h(
                      "button",
                      {
                        type: "button",
                        onclick: function () {
                          invoiceSheet(i);
                        }
                      },
                      h(
                        "span",
                        { class: "grow" },
                        h("b", null, DOCNAME[i.docType || "TAX INVOICE"] + " " + (i.no || "")),
                        h("small", null, fmtDate(i.date))
                      ),
                      isBill(i) ? payPill(i) : null,
                      h("b", { class: "num" }, money(grandOf(i)))
                    )
                  );
                })
              )
            ]
          : null
      ),
      {
        rec: c && c.id && !isNew ? "customers/" + c.id : null, foot: [
          btn("Save", null, save, "primary grow"),
          isNew
            ? null
            : delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("customers").doc(c.id).delete();
                }, "Customer deleted");
                if (ok) closeSheet();
              })
        ]
      }
    );
  }
  /* ===== statement of account: everything between you and one customer, as PDF or Excel ===== */
  function statementSheet(name) {
    var P = [["All dates", "", ""]].concat(periods()),
      cur = "All dates",
      a = inp("st-from", "date", "", { max: iso(today()) }),
      z = inp("st-to", "date", "", { max: iso(today()) }),
      chips = h("div"),
      out = h("div", { class: "stack" }),
      c = S.customers.filter(function (x) {
        return custKey(x.name) === custKey(name);
      })[0] || { name: name },
      file = "Statement " + name + " " + dmy(iso(today()));
    function part() {
      return accountPart(name, a.value, z.value);
    }
    function bad() {
      var x = a.value && z.value && a.value > z.value;
      if (x) toast("Check the dates. The first date must be before the second.", true);
      return x;
    }
    function draw() {
      chips.replaceChildren(
        chipRow(
          P.map(function (p) {
            return p[0];
          }),
          cur,
          function (v) {
            cur = v;
            var p = P.filter(function (x) {
              return x[0] === v;
            })[0];
            a.value = p[1];
            z.value = p[2];
            draw();
          }
        )
      );
      var A = part(),
        rows = A.rows.map(function (x) {
          return [fmtDate(x.date), x.t, signed(r2(x.add - x.less)), signed(x.bal)];
        });
      if (A.open) rows.unshift(["", "Balance before", "", signed(A.open)]);
      out.replaceChildren(
        h(
          "div",
          { class: "totals" },
          h(
            "div",
            { class: "big" },
            h("span", null, A.bal < 0 ? "In advance" : "Balance"),
            h("span", { class: "num" }, money(Math.abs(A.bal)))
          )
        ),
        rows.length
          ? h("div", { class: "wrap2" }, tbl(["Date", "What", "Amount", "Balance"], rows, [2, 3]))
          : h("div", { class: "empty" }, "Nothing in this period.")
      );
    }
    [a, z].forEach(function (x) {
      x.addEventListener("input", function () {
        cur = "";
        draw();
      });
    });
    draw();
    return openSheet(
      "Statement: " + name,
      h("div", { class: "stack" }, chips, h("div", { class: "grid2" }, fld("From", a), fld("To", z)), out),
      {
        guard: false,
        wide: true,
        foot: [
          btn(
            "Share",
            "share",
            function () {
              if (bad()) return;
              shareSheet9({
                title: "the statement",
                name: file,
                dir: "Statements",
                pdf: function () {
                  return pdfStatement(c, part());
                },
                xls: function () {
                  return xlsStatement(c, part());
                },
                mail: function () {
                  mailSheet({
                    title: "Statement by mail",
                    to: mailsIn([c.email, c.phone].join(" "))[0] || "",
                    cust: name,
                    subject: "Statement of account from " + tcase(biz().name),
                    text: say(),
                    files: [
                      blobAtt(asPdf().name, async function () {
                        return asPdf().blob;
                      })
                    ]
                  });
                },
                wa: function () {
                  waSheet({ title: "Statement on WhatsApp", phone: c.phone, text: say(), file: asPdf });
                }
              });
            },
            "primary grow"
          )
        ]
      }
    );
    function asPdf() {
      return { name: safeName(file) + ".pdf", blob: pdfStatement(c, part()).d.output("blob") };
    }
    function say() {
      var A = part();
      return (
        "Dear " +
        name +
        ",\n\nPlease find attached your statement of account up to " +
        dayText(A.to) +
        "." +
        (A.bal > 0.5
          ? " The balance is " + money(A.bal) + "."
          : A.bal < -0.5
            ? " You have " + money(-A.bal) + " in advance with us."
            : " Everything is paid, thank you.") +
        signOff()
      );
    }
  }
  function pdfStatement(c, A) {
    var b = biz(),
      p = newPdf(),
      d = p.d;
    letterhead(
      p,
      b,
      "STATEMENT OF ACCOUNT",
      A.from ? "PERIOD: " + dmy(A.from) + " TO " + dmy(A.to) : "UP TO " + dmy(A.to)
    );
    [
      ["CUSTOMER", c.name],
      ["ADDRESS", c.address],
      ["GSTIN", c.gstin]
    ].forEach(function (r) {
      if (!r[1]) return;
      var ls = wrap(d, r[1], CW - 44.6, { size: 9.5, bold: true }),
        hh = Math.max(6.8, ls.length * lh(9.5) + 2.4);
      labelCell(d, MX, p.y, 40.6, hh, r[0]);
      valCell(d, MX + 40.6, p.y, CW - 40.6, hh, r[1], { bold: true, size: 9.5 });
      p.y += hh;
    });
    p.y += 5;
    var rows = A.rows.map(function (x) {
      return [dmy(x.date), x.t, x.add ? m2(x.add) : "", x.less ? m2(x.less) : "", m2(x.bal)];
    });
    if (A.open) rows.unshift(["", "Balance before " + dmy(A.from), "", "", m2(A.open)]);
    if (!rows.length) rows = [["", "No entries in this period", "", "", ""]];
    table(
      p,
      [{ w: 21, a: "c" }, { w: 74.6 }, { w: 28, a: "r" }, { w: 28, a: "r" }, { w: 28, a: "r" }],
      ["Date", "Particulars", "Invoiced (Rs.)", "Received (Rs.)", "Balance (Rs.)"],
      rows.concat([{ bold: true, cells: ["", "TOTAL", m2(A.add), m2(A.less), m2(A.bal)] }]),
      { size: 8.6, minH: 6.4 }
    );
    p.y += 5;
    need(p, 44);
    rect(d, MX, p.y, CW, 10, A.bal > 0.5 ? RED : DARK, null);
    txt(d, A.bal < -0.5 ? "PAID IN ADVANCE" : "BALANCE TO PAY", MX + 3, p.y + 6.6, {
      size: 10.5,
      bold: true,
      color: [255, 255, 255]
    });
    txt(d, "Rs. " + m2(Math.abs(A.bal)), MX + CW - 3, p.y + 6.6, {
      size: 12,
      bold: true,
      color: [255, 255, 255],
      align: "right"
    });
    p.y += 14;
    if (A.bal > 0.5) {
      para(p, rupeeWords(A.bal), { size: 9.3, bold: true });
      p.y += 4;
      [
        ["BANK", b.bank + (b.branch ? ", " + b.branch : "")],
        ["ACCOUNT NO.", b.acct],
        ["IFSC CODE", b.ifsc]
      ].forEach(function (r) {
        labelCell(d, MX, p.y, 40.6, 7, r[0]);
        valCell(d, MX + 40.6, p.y, CW - 40.6, 7, r[1] || "", { bold: true, size: 9.5 });
        p.y += 7;
      });
    }
    footers(p, "Statement made with J Fire Desk on " + dmy(iso(today())) + ".");
    return p;
  }
  function xlsStatement(c, A) {
    var b = biz(),
      g = xgrid("Statement", [13, 50, 17, 17, 17]),
      r = 7;
    g.put(1, 0, (window.JF_SYNC.state().guest ? "SAMPLE, " : "") + "Statement of account", "title", 4);
    g.high[1] = 26;
    g.put(2, 0, b.name + "   |   " + (A.from ? dmy(A.from) + " to " + dmy(A.to) : "up to " + dmy(A.to)), "small", 4);
    g.put(4, 0, "Customer", "lab");
    g.put(4, 1, c.name || "", "vb", 4);
    g.put(5, 0, "GSTIN", "lab");
    g.put(5, 1, c.gstin || "", "vb", 4);
    ["Date", "Particulars", "Invoiced", "Received", "Balance"].forEach(function (t, i) {
      g.put(r, i, t, "head");
    });
    g.high[r] = 22;
    r++;
    g.put(r, 0, "", "d");
    g.put(r, 1, "Balance before", "t");
    g.put(r, 2, "", "n");
    g.put(r, 3, "", "n");
    g.put(r, 4, A.open, "n");
    var a = r + 1;
    A.rows.forEach(function (x) {
      r++;
      g.put(r, 0, xdate(x.date), "d");
      g.put(r, 1, x.t, "t");
      g.put(r, 2, x.add || "", "n");
      g.put(r, 3, x.less || "", "n");
      g.put(r, 4, { f: "ROUND(E" + (r - 1) + "+C" + r + "-D" + r + ",2)", v: x.bal }, "n");
    });
    var z = r;
    r++;
    g.put(r, 0, "", "tot");
    g.put(r, 1, "Total", "tot");
    g.put(r, 2, A.rows.length ? { f: "SUM(C" + a + ":C" + z + ")", v: A.add } : 0, "totn");
    g.put(r, 3, A.rows.length ? { f: "SUM(D" + a + ":D" + z + ")", v: A.less } : 0, "totn");
    g.put(r, 4, { f: "E" + z, v: A.bal }, "totn");
    return [g];
  }
  function custPicker(onPick) {
    var s = h(
      "select",
      { id: "custPick", "aria-label": "Choose a saved customer", hidden: !S.customers.length },
      h("option", { value: "" }, "Choose a saved customer"),
      S.customers
        .slice()
        .sort(byName)
        .map(function (c) {
          return h("option", { value: c.id }, c.name);
        })
    );
    s.addEventListener("change", function () {
      var c = byId(S.customers, s.value);
      if (c) onPick(c);
    });
    return s;
  }

  /* ===== links between quotations and invoices =====
   An invoice remembers its quotation (fromQuote). The other way round is worked out from that, so one quotation can have several invoices.
   madeInto on the quotation is written only for version 3 of this app. */
  function srcOf(i) {
    return i && i.fromQuote ? byId(S.invoices, i.fromQuote.id) : null;
  }
  function srcNo(i) {
    var q = srcOf(i);
    return q ? q.no || "" : i && i.fromQuote ? i.fromQuote.no || "" : "";
  }
  function madeFrom(q) {
    return S.invoices
      .filter(function (i) {
        return i.fromQuote && i.fromQuote.id === q.id && i.id !== q.id;
      })
      .sort(function (a, b) {
        return (a.date || "").localeCompare(b.date || "") || noUp(a.no || "", b.no || "");
      });
  }
  /* the quotation number for the invoice PDF and Excel, where that is switched on */
  function quoteRow(i) {
    var q = srcOf(i),
      no = srcNo(i);
    return i.quoteOnPdf && no
      ? [
          [
            (q ? q.docType : i.fromQuote.type) === "PROFORMA INVOICE" ? "Proforma No" : "Quotation No",
            no + (q && q.date ? " (" + dmy(q.date) + ")" : "")
          ]
        ]
      : [];
  }
  function madeOp(q, made) {
    var x = Object.assign({}, q),
      l = made[made.length - 1];
    delete x.id;
    delete x.madeInto;
    if (l) x.madeInto = { id: l.id, no: l.no || "", type: l.docType };
    return { path: "invoices/" + q.id, d: x };
  }
  /* link this invoice to a quotation, or take the link off (q empty). Amounts, items and the PDF stay as they are.
   The quotation number is printed only when its box is ticked, so an invoice that was already sent does not change by itself. */
  function linkOps(inv, q) {
    var x = Object.assign({}, inv),
      old = srcOf(inv),
      not = function (b) {
        return b.id !== inv.id;
      },
      ops;
    delete x.id;
    delete x.fromQuote;
    if (q) {
      x.fromQuote = { id: q.id, no: q.no || "", type: q.docType };
    } else delete x.quoteOnPdf;
    ops = [{ path: "invoices/" + inv.id, d: x }];
    if (old && (!q || old.id !== q.id)) ops.push(madeOp(old, madeFrom(old).filter(not)));
    if (q) ops.push(madeOp(q, madeFrom(q).filter(not).concat([inv])));
    return ops;
  }
  /* choose a document from a list. The same customer comes first. */
  function pickDoc(title, help, list, cust, onPick) {
    var out = h("div"),
      key = String(cust || "")
        .trim()
        .toLowerCase(),
      mine = function (i) {
        return (
          !!key &&
          String(i.custName || "")
            .trim()
            .toLowerCase() === key
        );
      },
      q = h("input", {
        class: "search",
        type: "search",
        id: "lkSearch",
        placeholder: "Search customer or number",
        "aria-label": "Search documents"
      });
    list = list.slice().sort(function (a, b) {
      return mine(a) !== mine(b)
        ? mine(a)
          ? -1
          : 1
        : (b.date || "").localeCompare(a.date || "") || noUp(b.no || "", a.no || "");
    });
    function run() {
      var s = q.value.trim().toLowerCase(),
        r = list.filter(function (i) {
          return !s || [i.custName, i.no, i.custPhone].join(" ").toLowerCase().indexOf(s) >= 0;
        });
      out.replaceChildren(
        r.length
          ? h(
              "ul",
              { class: "flist" },
              r.slice(0, 60).map(function (i) {
                return h(
                  "li",
                  null,
                  h(
                    "button",
                    {
                      type: "button",
                      onclick: function () {
                        closeSheet(function () {
                          onPick(i);
                        });
                      }
                    },
                    ic(i.docType === "QUOTATION" ? "file-text" : "receipt-text"),
                    h(
                      "span",
                      { class: "grow" },
                      h("b", null, (i.no || "") + ", " + (i.custName || "Customer")),
                      h(
                        "small",
                        null,
                        [
                          DOCNAME[i.docType || "TAX INVOICE"],
                          fmtDate(i.date),
                          mine(i) ? "same customer" : "",
                          madeFrom(i).length
                            ? "has " +
                              madeFrom(i)
                                .map(function (b) {
                                  return b.no;
                                })
                                .join(", ")
                            : ""
                        ]
                          .filter(Boolean)
                          .join(" · ")
                      )
                    ),
                    h("b", { class: "num" }, money(grandOf(i)))
                  )
                );
              })
            )
          : h("div", { class: "empty" }, list.length ? "No document matches." : "There is nothing to link yet.")
      );
    }
    q.addEventListener(
      "input",
      typed(function () {}, run)
    );
    run();
    openSheet(title, h("div", { class: "stack" }, h("p", { class: "note" }, help), q, out), { guard: false });
  }

  /* ===== versions =====
   Each time a saved quotation, invoice or bill is changed in its form, the paper as it stood before is kept in "versions":
   of (which document), n (version number), date (the date on the paper), at and by (when and who changed it), rec (the whole paper).
   The document itself is always the newest version. */
  var FACE = [
    "docType", "no", "ref", "date", "validTill", "subject", "heading", "layout", "copy", "po", "poDate", "dispatched", "terms", "gstMode",
    "custName", "custAddress", "custGstin", "custPhone", "custEmail", "notes", "tc", "esign", "seal", "items"
  ];
  function face(r) {
    var o = {};
    FACE.forEach(function (k) {
      if (k === "items")
        o.items = (r.items || []).map(function (i) {
          return [i.sec ? 1 : 0, i.desc || "", i.hsn || "", num(i.qty), i.unit || "", num(i.rate), num(i.erate), num(i.gst)];
        });
      else if (r[k]) o[k] = r[k];
    });
    return JSON.stringify(o);
  }
  function versionsOf(id) {
    return S.versions
      .filter(function (v) {
        return v.of === id;
      })
      .sort(function (a, b) {
        return num(b.n) - num(a.n);
      });
  }
  function versionName(v) {
    return pdfName(v.rec) + " version " + v.n + (v.date ? " dated " + dmy(v.date) : "");
  }
  function versionRec(v) {
    return Object.assign({}, v.rec, { ver: v.n, id: v.of });
  }
  function versionSub(v) {
    return [
      "Dated " + fmtDate(v.date),
      money(grandOf(v.rec)),
      v.at ? "changed on " + fmtDate(String(v.at).slice(0, 10)) : ""
    ]
      .filter(Boolean)
      .join(" · ");
  }
  function versionSheet(v) {
    var now = byId(S.invoices, v.of),
      r = versionRec(v);
    return openSheet(
      DOCNAME[r.docType || "TAX INVOICE"] + " " + (r.no || "") + ", version " + v.n,
      h(
        "div",
        { class: "stack" },
        h("p", { class: "sub" }, [r.custName, versionSub(v)].filter(Boolean).join(" · ")),
        h(
          "ul",
          { class: "flist" },
          (r.items || []).map(function (i) {
            return i.sec
              ? h("li", { class: "plain" }, h("b", null, i.desc))
              : h(
                  "li",
                  { class: "plain" },
                  h(
                    "span",
                    { class: "grow" },
                    h("b", null, String(i.desc || "").split("\n")[0]),
                    h("small", null, [num(i.qty), i.unit, "at " + money(num(i.rate) + num(i.erate))].join(" "))
                  ),
                  h("b", { class: "num" }, money(lineAmt(i)))
                );
          })
        ),
        h(
          "div",
          { class: "actions" },
          btn("Share", "share", function () {
            shareSheet9({
              title: "version " + v.n,
              name: versionName(v),
              dir: "Older versions",
              key: "versions/" + v.id,
              pdf: function () {
                return pdfInvoice(r);
              },
              xls: function () {
                return xlsInvoice(r);
              }
            });
          }),
          now
            ? btn(
                "Edit from this version",
                "pencil",
                function () {
                  closeSheet(function () {
                    if (stack.length) invoiceSheet(now, { from: v, swap: true });
                    else invoiceSheet(now, { from: v });
                  });
                },
                "dark"
              )
            : null
        ),
        h("p", { class: "note" }, "This older version stays as it is. When you edit from it, the result is saved as the newest version.")
      ),
      { guard: false }
    );
  }
  function versionRows(id) {
    return h(
      "ul",
      { class: "flist" },
      versionsOf(id).map(function (v) {
        return lineBtn("history", "Version " + v.n, versionSub(v), null, function () {
          if (top1() && top1().dirty) {
            toast("Save your changes first", true);
            return;
          }
          versionSheet(v);
        });
      })
    );
  }
  function versionsSheet(i) {
    return openSheet(
      "Older versions of " + (i.no || "this document"),
      h(
        "div",
        { class: "stack" },
        h("p", { class: "note" }, "The newest is version " + (num(i.ver) || 1) + ", dated " + fmtDate(i.date) + "."),
        versionRows(i.id)
      ),
      { guard: false }
    );
  }

  /* ===== Billing: quotations, invoices, bills, items, GST ===== */
  function pdfName(i) {
    return i.docType + " " + (i.no || "") + " " + (i.custName || "");
  }
  /* one card for a quotation, invoice or bill */
  function billCard(i, twice) {
    var bill = isBill(i),
      quote = i.docType === "QUOTATION",
      p = bill ? payInfo(i) : null,
      src = srcOf(i),
      made = madeFrom(i),
      papers = bill || quote ? creditsOf(i.id).concat(challansOf(i)) : [],
      rm = remindText(i),
      bal = p ? balanceText(p) : "",
      state = twice ? pill("Number used twice", "bad") : null;
    var link = function (x, open, word) {
      var b = btn(x.no || "Linked", "link", open, "small");
      b.setAttribute("aria-label", "Open linked " + word + " " + (x.no || ""));
      return b;
    };
    return h(
      "article",
      { class: "box dcard" },
      K.byLine("invoices/" + i.id),
      h(
        "button",
        {
          type: "button",
          class: "dgo",
          onclick: function () {
            invoiceSheet(i);
          }
        },
        h(
          "span",
          { class: "row" },
          h("b", null, i.custName || "Customer"),
          h("b", { class: "num" }, money(grandOf(i)))
        ),
        h(
          "span",
          { class: "row" },
          h(
            "span",
            { class: "sub" },
            DOCNAME[i.docType || "TAX INVOICE"] +
              " " +
              (i.no || "") +
              " · " +
              fmtDate(i.date) +
              (num(i.ver) > 1 ? " · version " + i.ver : "")
          ),
          h(
            "span",
            { class: "pills" },
            state,
            bill
              ? payPill(i)
              : made.length
                ? pill(quote ? "Accepted" : "Invoiced", "ok")
                : quote && orderOf(i)
                  ? pill("Accepted", "ok")
                : quote && i.closed
                  ? pill("Not taken", "")
                  : quote && i.validTill && i.validTill < iso(today())
                    ? pill("Expired", "warn")
                    : quote
                      ? pill("Sent", "warn")
                      : null
          )
        ),
        bal ? h("span", { class: "sub" }, bal) : null,
        p && p.s === "Part paid" && p.g ? prog((p.g - p.left) / p.g) : null,
        rm ? h("span", { class: "sub icol" }, ic("alarm-clock"), rm) : null
      ),
      h(
        "div",
        { class: "actions" },
        btn(
          "Edit",
          "pencil",
          function () {
            invoiceSheet(i);
          },
          "small"
        ),
        sendBtns("invoices", i),
        bill
          ? btn(
              "E-way",
              "scroll-text",
              function () {
                ewaySheet(null, i);
              },
              "small"
            )
          : null,
        bill && p.left > 0.5
          ? btn(
              "Add payment",
              "indian-rupee",
              function () {
                paySheet(null, i);
              },
              "small"
            )
          : null,
        quote && !made.length && !i.closed && !orderOf(i)
          ? btn(
              "Make order",
              "clipboard-check",
              function () {
                makeOrder(i);
              },
              "small dark"
            )
          : null,
        !bill && !made.length && !i.closed
          ? btn(
              "Make invoice",
              "arrow-right",
              function () {
                convertSheet(i);
              },
              quote && !orderOf(i) ? "small" : "small dark"
            )
          : null,
        (src ? [src] : [])
          .concat(made)
          .slice(0, 3)
          .map(function (x) {
            return link(
              x,
              function () {
                invoiceSheet(x);
              },
              DOCNAME[x.docType || "TAX INVOICE"].toLowerCase()
            );
          }),
        papers.slice(0, 3).map(function (x) {
          return x.docType === "CREDIT NOTE"
            ? link(
                x,
                function () {
                  creditSheet(x);
                },
                "credit note"
              )
            : link(
                x,
                function () {
                  challanSheet(x);
                },
                "delivery challan"
              );
        }),
        iconBtn(
          "ellipsis",
          "More for " + (i.no || "this document"),
          function () {
            docMore(i);
          },
          "soft"
        )
      )
    );
  }
  function creditCard(c) {
    var x = creditBill(c);
    return h(
      "article",
      { class: "box dcard" },
      K.byLine("creditnotes/" + c.id),
      h(
        "button",
        {
          type: "button",
          class: "dgo",
          onclick: function () {
            creditSheet(c);
          }
        },
        h(
          "span",
          { class: "row" },
          h("b", null, c.custName || "Customer"),
          h("b", { class: "num" }, "\u2212" + money(grandOf(c)))
        ),
        h(
          "span",
          { class: "row" },
          h("span", { class: "sub" }, "Credit note " + (c.no || "") + " · " + fmtDate(c.date)),
          pill("For " + (x.no || "an invoice"), "")
        ),
        h("span", { class: "sub" }, c.reason + (c.back ? ", back in the stock" : ""))
      ),
      h(
        "div",
        { class: "actions" },
        sendBtns("creditnotes", c),
        x.i
          ? btn(
              x.no || "Invoice",
              "link",
              function () {
                invoiceSheet(x.i);
              },
              "small"
            )
          : null
      )
    );
  }
  function challanCard(c) {
    var st = challanState(c),
      b = challanBill(c),
      supply = !c.kind || c.kind === "Supply";
    return h(
      "article",
      { class: "box dcard" },
      K.byLine("challans/" + c.id),
      h(
        "button",
        {
          type: "button",
          class: "dgo",
          onclick: function () {
            challanSheet(c);
          }
        },
        h("span", { class: "row" }, h("b", null, c.custName || "Customer"), pill(st[0], st[1])),
        h(
          "span",
          { class: "sub" },
          "Challan " + (c.no || "") + " · " + fmtDate(c.date) + (supply ? "" : " · " + c.kind.toLowerCase())
        ),
        h("span", { class: "sub" }, whatItems(c.items))
      ),
      h(
        "div",
        { class: "actions" },
        sendBtns("challans", c),
        b
          ? btn(
              b.no || "Invoice",
              "link",
              function () {
                invoiceSheet(b);
              },
              "small"
            )
          : supply
            ? btn(
                "Make invoice",
                "arrow-right",
                function () {
                  billChallan(c);
                },
                "small dark"
              )
            : c.returned
              ? null
              : btn(
                  "Goods are back",
                  "undo-2",
                  function () {
                    return write(function () {
                      return db.batch([
                        {
                          path: "challans/" + c.id,
                          d: bare(byId(S.challans, c.id) || c, { returned: iso(today()), backAt: stamp() })
                        }
                      ]);
                    }, "Added to your stock again");
                  },
                  "small"
                )
      )
    );
  }
  /* only: "Quotations" or "Invoices" for a page that shows nothing else. Without it: everything about billing. */
  function billingView(only) {
    var V = only ? { billTab: "docs", billFilter: only, billQ: "", part: "All" } : VS,
      pageKey = only ? "bills" + only : "bills",
      root = h("div", { class: "stack" }),
      head = h("div"),
      body = h("div", { class: "stack" }),
      items = itemsPanel(),
      acts = h("div"),
      list = h("div", { class: "stack" }),
      chips = h("div"),
      look = h("div");
    var q = h("input", {
      class: "search",
      type: "search",
      id: only ? "billSearch" + only : "billSearch",
      placeholder: "Search customer or number",
      "aria-label": "Search documents",
      oninput: typed(
        function (v) {
          V.billQ = v;
        },
        function () {
          rows();
        }
      )
    });
    function rows() {
      var f = V.billFilter,
        s = String(V.billQ || "")
          .trim()
          .toLowerCase(),
        cnt = {},
        key = function (i) {
          return (
            (i.docType || "") +
            "|" +
            String(i.no || "")
              .trim()
              .toLowerCase()
          );
        },
        hit = function (x, word) {
          return !s || [x.custName, x.no, word, x.custPhone].join(" ").toLowerCase().indexOf(s) >= 0;
        };
      S.invoices.forEach(function (i) {
        cnt[key(i)] = (cnt[key(i)] || 0) + 1;
      });
      acts.replaceChildren(
        f === "Credit notes"
          ? bar(btn("New credit note", "plus", newCredit, "primary"))
          : f === "Challans"
            ? bar(
                btn(
                  "New challan",
                  "plus",
                  function () {
                    challanSheet(null);
                  },
                  "primary"
                )
              )
            : f === "E-way challans"
              ? bar(btn("New e-way challan", "plus", newEway, "primary"))
            : only === "Proforma invoices"
            ? bar(
                btn(
                  "New proforma",
                  "plus",
                  function () {
                    invoiceSheet(null, { type: "PROFORMA INVOICE" });
                  },
                  "primary"
                ),
                btn("Upload an old one", "upload", function () {
                  uploadOld();
                })
              )
              : bar(
                  only === "Invoices"
                    ? null
                    : btn(
                        "New quotation",
                        "plus",
                        function () {
                          invoiceSheet(null, { type: "QUOTATION" });
                        },
                        "primary"
                      ),
                  only === "Quotations"
                    ? null
                    : btn(
                        "New invoice",
                        "plus",
                        function () {
                          invoiceSheet(null);
                        },
                        only ? "primary" : "dark"
                      ),
                  btn("Upload an old one", "upload", function () {
                    uploadOld();
                  })
                )
      );
      chips.replaceChildren(
        only && only !== "Quotations" && only !== "Invoices"
          ? ""
          : only
          ? chipRow(only === "Quotations" ? ["All", "Sent", "Accepted"] : ["All", "Unpaid", "Paid"], V.part, function (v) {
              V.part = v;
              rows();
            })
          : chipRow(
              ["All", "Quotations", "Invoices", "Unpaid", "Paid", "Credit notes", "Challans", "E-way challans"],
              f,
              function (v) {
                V.billFilter = v;
                rows();
              }
            )
      );
      var r =
        f === "Credit notes" || f === "Challans" || f === "E-way challans"
          ? []
          : S.invoices
              .filter(function (i) {
                if (f === "Unpaid" && !(isBill(i) && payInfo(i).left > 0.5)) return false;
                if (f === "Paid" && !(isBill(i) && payInfo(i).s === "Paid" && grandOf(i) > 0)) return false;
                if (f === "Quotations" && i.docType !== "QUOTATION") return false;
                if (f === "Proforma invoices" && i.docType !== "PROFORMA INVOICE") return false;
                if (f === "Invoices" && !isBill(i) && !(only && i.docType === "PROFORMA INVOICE")) return false;
                if (only && V.part === "Sent" && (!quoteOpen(i) || orderOf(i))) return false;
                if (only && V.part === "Accepted" && !madeFrom(i).length && !orderOf(i)) return false;
                if (only && V.part === "Unpaid" && !(isBill(i) && payInfo(i).left > 0.5)) return false;
                if (only && V.part === "Paid" && !(isBill(i) && payInfo(i).s === "Paid" && grandOf(i) > 0)) return false;
                return hit(i, i.docType);
              })
              .map(function (i) {
                return {
                  r: i,
                  make: function () {
                    return billCard(i, cnt[key(i)] > 1);
                  },
                  line: function () {
                    var bill = isBill(i);
                    return lineBtn(
                      i.docType === "QUOTATION" ? "file-text" : "receipt-text",
                      i.custName || "Customer",
                      [
                        DOCNAME[i.docType || "TAX INVOICE"] + " " + (i.no || ""),
                        fmtDate(i.date),
                        bill ? balanceText(payInfo(i)) : madeFrom(i).length ? "invoiced" : ""
                      ]
                        .filter(Boolean)
                        .join(" · "),
                      h(
                        "span",
                        { class: "lineend" },
                        h("b", { class: "num" }, money(grandOf(i))),
                        bill ? payPill(i) : null
                      ),
                      function () {
                        invoiceSheet(i);
                      }
                    );
                  }
                };
              });
      if (f === "All" || f === "Credit notes")
        S.creditnotes.forEach(function (c) {
          if (hit(c, "credit note " + creditBill(c).no))
            r.push({
              r: c,
              make: function () {
                return creditCard(c);
              },
              line: function () {
                return lineBtn(
                  "file-minus",
                  c.custName || "Customer",
                  "Credit note " +
                    (c.no || "") +
                    " · " +
                    fmtDate(c.date) +
                    " · for " +
                    (creditBill(c).no || "an invoice"),
                  h("b", { class: "num" }, "\u2212" + money(grandOf(c))),
                  function () {
                    creditSheet(c);
                  }
                );
              }
            });
        });
      if (f === "All" || f === "Challans")
        S.challans.forEach(function (c) {
          if (hit(c, "challan " + (c.invoiceNo || "")))
            r.push({
              r: c,
              make: function () {
                return challanCard(c);
              },
              line: function () {
                var st = challanState(c);
                return lineBtn(
                  "truck",
                  c.custName || "Customer",
                  "Challan " + (c.no || "") + " · " + fmtDate(c.date) + " · " + whatItems(c.items),
                  pill(st[0], st[1]),
                  function () {
                    challanSheet(c);
                  }
                );
              }
            });
        });
      if (f === "All" || f === "E-way challans")
        S.eways.forEach(function (c) {
          if (hit(c, "e-way challan " + (c.docNo || "") + " " + (c.ewb || "")))
            r.push({
              r: c,
              make: function () {
                return ewayCard(c);
              },
              line: function () {
                var st = ewayPill(c);
                return lineBtn(
                  "scroll-text",
                  c.custName || "Customer",
                  "E-way challan " + (c.no || "") + " · " + fmtDate(c.date) + " · for " + (c.docNo || ""),
                  pill(st[0], st[1]),
                  function () {
                    ewaySheet(c);
                  }
                );
              }
            });
        });
      r.sort(function (a, c) {
        return (c.r.date || "").localeCompare(a.r.date || "") || noUp(c.r.no || "", a.r.no || "");
      });
      var p = paged(r, pageKey, 24, f + "|" + (V.part || "") + "|" + s, rows, list);
      look.replaceChildren(viewSwitch("bills", "cards", rows));
      fill(
        list,
        r.length
          ? viewOf("bills", "cards") === "cards"
            ? h(
                "div",
                { class: "cards" },
                p.rows.map(function (x) {
                  return x.make();
                })
              )
            : h(
                "ul",
                { class: "flist box" },
                p.rows.map(function (x) {
                  return x.line();
                })
              )
          : emptyMsg(
              "invoices",
              0,
              s || f === "Unpaid" || f === "Paid"
                ? "No document matches."
                : f === "Credit notes"
                  ? "No credit notes. You need one when goods come back, or when an invoice that is already sent was too high."
                  : f === "Challans"
                    ? "No challans yet. A challan goes with the goods and is signed by the customer."
                    : f === "E-way challans"
                      ? "No e-way challans yet. Each one is made from an invoice."
                    : S.invoices.length
                      ? "No document matches."
                      : "No documents yet. Tap New quotation to make the first one."
            ),
        p.bar
      );
    }
    function draw() {
      if (q.value !== String(V.billQ || "")) q.value = V.billQ || "";
      if (!only) head.replaceChildren(
        seg(
          [
            ["docs", "Documents"],
            ["items", "Items"],
            ["gst", "GST summary"]
          ],
          V.billTab,
          function (v) {
            V.billTab = v;
            draw();
          },
          "Billing view"
        )
      );
      if (V.billTab === "gst") {
        gstDraw(body);
        return;
      }
      if (V.billTab === "items") {
        if (body.firstChild !== items.el) body.replaceChildren(items.el);
        items.refresh();
        return;
      }
      if (list.parentNode !== body)
        body.replaceChildren(
          acts,
          h(
            "div",
            { class: "bar" },
            q,
            look,
            iconBtn("share", "Share a list", function () {
              takeOut(
                { Quotations: "quotations", "Credit notes": "creditnotes", Challans: "challans" }[V.billFilter] ||
                  "invoices"
              );
            })
          ),
          chips,
          list
        );
      rows();
    }
    if (only) root.append(body);
    else root.append(head, body);
    return {
      title: function () {
        if (only) return only;
        return V.billTab === "items" ? "Items" : "Billing";
      },
      sub: function () {
        if (only) return (
            {
              Quotations: "New, sent and saved quotations",
              "Proforma invoices": "The bill to show before the real one",
              "Credit notes": "Takes back all of an invoice, or a part",
              Challans: "The paper that travels with the goods",
              "E-way challans": "Transport details of an invoice. The number comes from the government site"
            }[only] || "Tax invoices, bills and proforma invoices"
          );
        return V.billTab === "items"
          ? "Equipment and services you quote, with prices"
          : V.billTab === "gst"
            ? "Tax totals for each month"
            : "Quotations, invoices, credit notes and challans";
      },
      el: root,
      refresh: draw
    };
  }
  function convertSheet(q, swap) {
    openSheet(
      "Make an invoice from " + (q.no || "this quotation"),
      h(
        "div",
        { class: "choice" },
        [
          ["TAX INVOICE", "Tax invoice", "With GST, as quoted"],
          ["BILL OF SUPPLY", "Bill of supply", "No GST is added"],
          ["PROFORMA INVOICE", "Proforma invoice", "To ask for an advance"]
        ]
          .filter(function (x) {
            return x[0] !== q.docType;
          })
          .map(function (x) {
            return h(
              "button",
              {
                type: "button",
                onclick: function () {
                  invoiceSheet(q, { to: x[0], swap: true });
                }
              },
              ic("receipt-text"),
              h("span", null, h("b", null, x[1]), h("small", null, x[2])),
              ic("chevron-right")
            );
          })
      ),
      { guard: false, swap: swap }
    );
  }
  function blankItem(g) {
    return { desc: "", hsn: "", qty: "", unit: "", rate: "", gst: g == null ? 18 : g };
  }
  function invoiceSheet(inv0, o) {
    o = o || {};
    var isNew = !inv0 || !!o.copy || !!o.to,
      b = biz(),
      src = inv0 || {};
    var d = inv0
      ? clone(inv0)
      : Object.assign(
          {
            docType: o.type || "TAX INVOICE",
            copy: COPIES[0],
            date: iso(today()),
            terms: o.type === "QUOTATION" ? "" : "CREDIT BILL",
            gstMode: "Auto",
            status: "Unpaid",
            items: []
          },
          o.start
        ),
      ds = docSet();
    /* start again from an older version: its text and prices, on the same document */
    if (o.from && inv0) {
      FACE.forEach(function (k) {
        if (o.from.rec[k] === undefined) delete d[k];
        else d[k] = clone(o.from.rec[k]);
      });
      d.no = inv0.no;
    }
    if (!d.docType) d.docType = "TAX INVOICE";
    if (isNew && inv0) {
      ["id", "settled", "madeInto", "fromQuote", "quoteOnPdf", "no", "made", "closed", "ver", "ref", "file"].forEach(function (k) {
        delete d[k];
      });
      d.status = "Unpaid";
      d.date = iso(today());
    }
    if (o.to) {
      d.docType = o.to;
      d.fromQuote = { id: src.id, no: src.no || "", type: src.docType };
      d.notes = "";
      d.po = "";
      d.poDate = null;
      delete d.validTill;
      delete d.subject;
      d.tc = usualTerms(o.to);
      if (!d.terms) d.terms = o.to === "PROFORMA INVOICE" ? "ADVANCE" : "CREDIT BILL";
      if (!d.copy) d.copy = COPIES[0];
      if (o.to === "BILL OF SUPPLY")
        d.items.forEach(function (i) {
          i.gst = 0;
        });
    }
    var autoNo = isNew && !d.no,
      validDays = function (a, b) {
        var n = a && b ? Math.round((parse(b) - parse(a)) / 864e5) : 0;
        return n > 0 ? n : ds.days;
      };
    if (!d.no) d.no = nextFor(d.docType);
    if (isNew && !d.seen) {
      /* a new paper starts with the usual terms, subject, signature and seal */
      if (d.docType === "QUOTATION") {
        if (!d.validTill) d.validTill = iso(addDays(parse(d.date), num(ds.days) || 30));
        if (!d.ref) d.ref = refFor(d.no, d.date);
        if (d.subject === undefined) d.subject = ds.subject;
      }
      if (d.tc === undefined) d.tc = usualTerms(d.docType, validDays(d.date, d.validTill));
    }
    var autoRef = isNew && !d.seen,
      autoValid = isNew && !d.seen,
      lastTc = d.tc || "";
    var items = (d.items || []).map(function (i) {
      return Object.assign({}, i);
    });
    var f = {
      type: sel(
        DOCTYPES.map(function (t) {
          return [t, DOCNAME[t]];
        }),
        d.docType,
        "i-type"
      ),
      copy: sel(COPIES, d.copy || COPIES[0], "i-copy"),
      no: inp("i-no", "text", d.no),
      date: inp("i-date", "date", d.date),
      valid: inp("i-valid", "date", d.validTill),
      po: inp("i-po", "text", d.po),
      poDate: inp("i-pod", "date", d.poDate),
      disp: inp("i-disp", "text", d.dispatched),
      terms: sel([["", "Not stated"]].concat(TERMS), d.terms || "", "i-terms"),
      mode: sel(["Auto", "Intra-State", "Inter-State"], d.gstMode || "Auto", "i-mode"),
      name: inp("i-cname", "text", d.custName),
      addr: area("i-caddr", d.custAddress, 2),
      gstin: inp("i-cgstin", "text", d.custGstin, { autocapitalize: "characters" }),
      phone: inp("i-cphone", "text", d.custPhone),
      email: inp("i-cemail", "text", d.custEmail, { inputmode: "email", autocapitalize: "none", spellcheck: "false" }),
      notes: area("i-notes", d.notes, 2),
      ref: inp("i-ref", "text", d.ref),
      subject: area("i-subject", d.subject, 3),
      heading: inp("i-heading", "text", d.heading, { placeholder: "Such as Fire hydrant system" }),
      tc: area("i-tc", d.tc, 9),
      got: inp("i-got", "number", "", { inputmode: "decimal", min: "0", step: "any", placeholder: "0" }),
      gotDate: inp("i-gotd", "date", iso(today()), { max: iso(today()) }),
      gotMode: sel(MODES, "UPI", "i-gotm")
    };
    /* new quotations and invoices always have a title, sections, and both rates. Papers from before version 9 and papers read from a file keep their own form */
    var must = isNew && !d.seen,
      ask = d.ask || [];
    if (must && !items.length) items.push({ sec: true, desc: "" }, blankItem(d.docType === "BILL OF SUPPLY" ? 0 : 18));
    else if (must && items.length && !items[0].sec) items.unshift({ sec: true, desc: "" });
    if (!isNew && d.layout === "supply" && d.heading && items[0] && items[0].sec) must = true;
    var tick = signTicks(d, isNew && !d.seen, "i"),
      two = must || d.layout === "supply",
      layBox = h("div"),
      verBox = h("div", { class: "stack" }),
      fRef = fld("Reference no.", f.ref),
      fSub = fld("Subject", f.subject),
      headTip = h("div"),
      fHead = h("div", { class: "stack" }, fld(must ? "Title of the work" : "Title of the work (optional)", f.heading), headTip);
    function drawHead() {
      headTip.replaceChildren(
        f.heading.value.trim()
          ? ""
          : tipRow(headTips(false), function (x) {
              f.heading.value = x;
              drawHead();
            })
      );
    }
    f.heading.addEventListener("input", drawHead);
    drawHead();
    var ed = null,
      moreBox = h("div", { class: "stack" }),
      totals = h("div", { class: "totals" }),
      words = h("p", { class: "note" }),
      warn = h("p", { class: "note warn" }),
      payBox = h("div", { class: "stack" }),
      linkBox = h("div", { class: "stack" }),
      showQ = h("input", { type: "checkbox", id: "i-showq" }),
      fV = fld("Valid until", f.valid),
      fC = fld("Copy", f.copy),
      fPo = fld("Customer PO no.", f.po),
      poLab = fPo.querySelector("span"),
      fPd = fld("PO date", f.poDate),
      fDi = fld("Dispatched through", f.disp),
      noLab = null;
    var t = function () {
        return f.type.value;
      },
      isQ = function () {
        return t() === "QUOTATION";
      },
      supply = function () {
        return t() === "BILL OF SUPPLY";
      };
    function cur() {
      return {
        docType: t(),
        gstMode: f.mode.value,
        custGstin: f.gstin.value,
        items: two
          ? items
          : items.map(function (i) {
              return i.erate ? Object.assign({}, i, { erate: 0 }) : i;
            })
      };
    }
    /* the item table: one price, or supply and erection beside each other */
    function drawLay() {
      if (must) {
        layBox.replaceChildren(h("p", { class: "note" }, "Each item has a supply rate and an erection rate. Leave a rate empty when it does not apply."));
        return;
      }
      layBox.replaceChildren(
        seg(
          [
            ["one", "One price"],
            ["supply", "Supply and erection"]
          ],
          two ? "supply" : "one",
          function (v) {
            two = v === "supply";
            markDirty();
            drawLay();
            ed.draw();
            drawTotals();
            if (
              !two &&
              items.some(function (i) {
                return num(i.erate);
              })
            )
              toast("The erection rates are left out now. Switch back to use them again.");
          },
          "Layout of the items"
        )
      );
    }
    function drawVer() {
      var l = isNew ? [] : versionsOf(inv0.id);
      if (!l.length) {
        verBox.replaceChildren();
        return;
      }
      verBox.replaceChildren(h("h4", null, "Older versions"), versionRows(inv0.id));
    }
    /* what the app filled in by itself follows the date, the number and the kind of paper, until somebody types there */
    function follow() {
      if (!isNew) return;
      var date = f.date.value || iso(today());
      if (isQ()) {
        if (autoValid) f.valid.value = iso(addDays(parse(date), num(ds.days) || 30));
        if (autoRef) f.ref.value = refFor(f.no.value.trim(), date);
        if (!f.subject.value) f.subject.value = ds.subject;
      }
      if (f.tc.value === lastTc && !d.seen) {
        lastTc = usualTerms(t(), isQ() ? validDays(date, f.valid.value) : 0);
        f.tc.value = lastTc;
      }
    }
    function drawTotals() {
      var k = calcInv(cur(), b),
        r = [[supply() && !k.tax ? "Total" : "Taxable value", k.taxable]];
      if (!(supply() && !k.tax)) {
        if (k.intra) r.push(["CGST", k.cgst], ["SGST", k.sgst]);
        else r.push(["IGST", k.igst]);
      }
      r.push(["Round off", k.round]);
      totals.replaceChildren.apply(
        totals,
        r
          .map(function (r) {
            return h("div", null, h("span", null, r[0]), h("span", { class: "num" }, m2(r[1])));
          })
          .concat([
            h("div", { class: "big" }, h("span", null, "Grand total"), h("span", { class: "num" }, "₹ " + m2(k.grand)))
          ])
      );
      words.textContent =
        rupeeWords(k.grand) + (stateOf(f.gstin.value) ? " · Supply to " + stateOf(f.gstin.value) : "");
      warn.hidden = !(supply() && k.tax);
      warn.textContent = "A bill of supply must not charge GST. Set GST to 0% on every item, or choose Tax invoice.";
    }
    /* next to each amount: the price in the list when it differs, and how many are in stock */
    ed = lineEditor({
      pre: "i",
      items: function () {
        return items;
      },
      priced: true,
      two: function () {
        return two;
      },
      sections: true,
      price: function (i) {
        return K.T9.special(f.name.value, i.id);
      },
      ask: function (n) {
        return ask.indexOf("i" + n) >= 0;
      },
      noGst: supply,
      hint: function (it) {
        var li = it.itemId ? byId(S.items, it.itemId) : null;
        return [
          li && hasPrice(li) && num(li.rate) !== num(it.rate) ? "List price " + money(li.rate) : "",
          stockHint(it, isNew && isBill({ docType: t() }))
        ];
      },
      changed: drawTotals
    });
    async function toList() {
      var rows = items.filter(function (i) {
          return !i.sec && (i.desc || "").trim();
        }),
        ops = [],
        add = 0,
        up = 0;
      rows.forEach(function (i) {
        var li = (i.itemId && byId(S.items, i.itemId)) || findItem(i.desc),
          r = num(i.rate);
        if (li) {
          var n = Object.assign({}, li, {
            rate: r > 0 ? r : li.rate,
            hsn: (i.hsn || "").trim() || li.hsn,
            unit: (i.unit || "").trim() || li.unit,
            erate: two && num(i.erate) ? num(i.erate) : li.erate,
            gst: supply() ? li.gst : num(i.gst)
          });
          if (num(n.erate) !== num(li.erate) || num(n.rate) !== num(li.rate) || n.hsn !== li.hsn || n.unit !== li.unit || num(n.gst) !== num(li.gst)) {
            ops.push(itemOp(li.id, n));
            up++;
          }
          i.itemId = li.id;
        } else {
          var id = newId("items");
          ops.push(
            itemOp(id, {
              name: i.desc.trim().split("\n")[0],
              spec: i.desc.trim().split("\n").slice(1).join("\n"),
              erate: two ? i.erate : "",
              kind: "Equipment",
              hsn: i.hsn,
              unit: i.unit,
              rate: r > 0 ? r : null,
              gst: supply() ? 18 : num(i.gst)
            })
          );
          i.itemId = id;
          add++;
        }
      });
      if (!ops.length) {
        toast(rows.length ? "Your list already has these prices" : "Add an item first");
        return;
      }
      var ok = await write(
        function () {
          return db.batch(ops);
        },
        [add ? add + " added to your list" : "", up ? up + " updated in your list" : ""].filter(Boolean).join(", ")
      );
      if (ok) ed.draw();
    }
    function drawPay() {
      if (isQ()) {
        payBox.replaceChildren();
        return;
      }
      var adv =
        isNew && o.to && src.docType === "PROFORMA INVOICE" && isBill(cur())
          ? receiptsOf(src.id).reduce(function (a, x) {
              return a + num(x.amount);
            }, 0)
          : 0;
      if (isNew) {
        payBox.replaceChildren(
          h("h4", null, t() === "PROFORMA INVOICE" ? "Advance already received" : "Payment already received"),
          h(
            "div",
            { class: "grid3" },
            fld("Amount (₹)", f.got),
            fld("Date received", f.gotDate),
            fld("How it was paid", f.gotMode)
          ),
          h(
            "p",
            { class: "note" },
            adv
              ? money(adv) + " already received on " + src.no + " moves to this invoice. Add only new money here."
              : "Leave it at 0 if the money has not come yet. You can add payments later."
          )
        );
        return;
      }
      var now = byId(S.invoices, inv0.id) || inv0,
        rs = receiptsOf(inv0.id),
        p = payInfo(now);
      fill(
        payBox,
        h("h4", null, "Payments"),
        rs.length
          ? h(
              "ul",
              { class: "flist" },
              rs.map(function (r) {
                return lineBtn(
                  num(r.amount) < 0 ? "undo-2" : "indian-rupee",
                  num(r.amount) < 0 ? "Paid back " + money(-num(r.amount)) : money(r.amount),
                  [fmtDate(r.date), r.mode, r.note].filter(Boolean).join(" · "),
                  null,
                  function () {
                    over(num(r.amount) < 0 ? refundSheet(r) : paySheet(r), drawPay);
                  }
                );
              })
            )
          : h(
              "p",
              { class: "note" },
              p.old ? "Marked " + p.s.toLowerCase() + " earlier, without a payment date." : "No payment added yet."
            ),
        balanceText(p) ? h("p", { class: "note" }, balanceText(p) + ".") : null,
        p.s === "Part paid" && p.g ? prog((p.g - p.left) / p.g) : null,
        h(
          "div",
          { class: "actions" },
          btn(
            p.left > 0.5 ? "Add payment (" + money(p.left) + " due)" : "Add payment",
            "plus",
            function () {
              over(paySheet(null, now), drawPay);
            },
            "small"
          ),
          p.over
            ? btn(
                "Pay back " + money(p.over),
                "undo-2",
                function () {
                  over(refundSheet(null, now), drawPay);
                },
                "small"
              )
            : null,
          p.s !== "Unpaid" && p.s !== "Part paid" && !p.old ? pill(p.s, PAYLOOK[p.s]) : null
        )
      );
    }
    /* credit notes, challans, reminder and message. They open on top of this form. */
    function drawMore() {
      if (isNew) {
        moreBox.replaceChildren();
        return;
      }
      var now = byId(S.invoices, inv0.id) || inv0,
        bill = isBill(now),
        quote = now.docType === "QUOTATION",
        cs = creditsOf(now.id),
        ds = bill || quote ? challansOf(now) : [],
        open = quote ? quoteOpen(now) : payInfo(now).left > 0.5,
        rm = remindText(now),
        go = function (fn) {
          return function () {
            if (top1().dirty) {
              toast("Save your changes first", true);
              return;
            }
            over(fn(byId(S.invoices, inv0.id) || now), function () {
              drawPay();
              drawMore();
            });
          };
        };
      moreBox.replaceChildren.apply(
        moreBox,
        [
          cs.length || ds.length ? h("h4", null, "Credit notes and challans") : null,
          cs.length || ds.length
            ? h(
                "ul",
                { class: "flist" },
                cs
                  .map(function (c) {
                    return lineBtn(
                      "file-minus",
                      "Credit note " + (c.no || ""),
                      [c.reason, fmtDate(c.date)].join(" · "),
                      h("b", { class: "num" }, "\u2212" + money(grandOf(c))),
                      go(function () {
                        return creditSheet(c);
                      })
                    );
                  })
                  .concat(
                    ds.map(function (c) {
                      return lineBtn(
                        "truck",
                        "Challan " + (c.no || ""),
                        [whatItems(c.items), fmtDate(c.date)].filter(Boolean).join(" · "),
                        null,
                        go(function () {
                          return challanSheet(c);
                        })
                      );
                    })
                  )
              )
            : null,
          h("h4", null, "More"),
          rm ? h("p", { class: "note" }, "Reminder: " + rm.charAt(0).toLowerCase() + rm.slice(1) + ".") : null,
          h(
            "div",
            { class: "actions" },
            open ? btn(rm ? "Change reminder" : "Remind me", "alarm-clock", go(remindSheet), "small") : null,
            open ? btn("Message", "message-circle", go(msgSheet), "small") : null,
            bill || quote
              ? btn(
                  "Delivery challan",
                  "truck",
                  go(function (i) {
                    return challanSheet(null, { from: i });
                  }),
                  "small"
                )
              : null,
            bill
              ? btn(
                  "E-way challan",
                  "scroll-text",
                  go(function (i) {
                    return ewaySheet(null, i);
                  }),
                  "small"
                )
              : null,
            bill && payInfo(now).g > 0.5
              ? btn(
                  "Credit note",
                  "file-minus",
                  go(function (i) {
                    return creditSheet(null, i);
                  }),
                  "small"
                )
              : null,
            quote && !madeFrom(now).length
              ? btn(
                  now.closed ? "Open again" : "Not taken",
                  now.closed ? "rotate-ccw" : "ban",
                  function () {
                    if (top1().dirty) {
                      toast("Save your changes first", true);
                      return;
                    }
                    return closeQuote(now, !now.closed).then(drawMore);
                  },
                  "small"
                )
              : null
          )
        ].filter(Boolean)
      );
    }
    /* links to a quotation or to invoices. They are saved at once and do not touch items or amounts. */
    function openDoc(x) {
      if (top1().dirty) {
        toast("Save your changes first", true);
        return;
      }
      invoiceSheet(x, { swap: true });
    }
    function relink(inv, q) {
      return write(
        function () {
          return db.batch(linkOps(inv, q));
        },
        q
          ? (inv.no || "Invoice") + " and " + (q.no || "quotation") + " are linked"
          : "Link removed. Nothing else changed."
      ).then(function (ok) {
        if (ok) {
          if (inv.quoteOnPdf) window.JF_SYNC.queuePdf("invoices/" + inv.id);
          drawLinks();
        }
      });
    }
    function linkRow(x, off) {
      return h(
        "li",
        { class: "two" },
        h(
          "button",
          {
            type: "button",
            onclick: function () {
              openDoc(x);
            }
          },
          ic(x.docType === "QUOTATION" ? "file-text" : "receipt-text"),
          h(
            "span",
            { class: "grow" },
            h("b", null, DOCNAME[x.docType || "TAX INVOICE"] + " " + (x.no || "")),
            h("small", null, [x.custName, fmtDate(x.date), money(grandOf(x))].filter(Boolean).join(" · "))
          ),
          ic("chevron-right")
        ),
        btn("Unlink", null, off, "small")
      );
    }
    function drawLinks() {
      var out = [];
      if (isNew) {
        if (
          !isQ() &&
          !inv0 &&
          S.invoices.some(function (i) {
            return i.docType === "QUOTATION";
          })
        )
          out.push(
            h(
              "div",
              null,
              btn("Start from a quotation", "link", function () {
                if (top1().dirty && !drawLinks.sure) {
                  drawLinks.sure = true;
                  toast("This replaces what you typed here. Tap again to go on.", true);
                  return;
                }
                pickDoc(
                  "Choose the quotation",
                  "Its customer, items and prices are copied, and the two stay linked.",
                  S.invoices.filter(function (i) {
                    return i.docType === "QUOTATION";
                  }),
                  f.name.value,
                  function (q) {
                    invoiceSheet(q, { to: t(), swap: true });
                  }
                );
              })
            )
          );
        linkBox.replaceChildren.apply(linkBox, out);
        return;
      }
      var now = byId(S.invoices, inv0.id) || inv0,
        kind = now.docType || "TAX INVOICE",
        word = kind === "QUOTATION" ? "quotation" : "proforma";
      if (kind !== "QUOTATION") {
        var q = srcOf(now);
        out.push(h("h4", null, "Quotation"));
        if (now.fromQuote) {
          showQ.checked = !!now.quoteOnPdf;
          out.push(
            q
              ? h(
                  "ul",
                  { class: "flist" },
                  linkRow(q, function () {
                    return relink(now, null);
                  })
                )
              : h(
                  "div",
                  { class: "actions" },
                  h("span", { class: "sub" }, (srcNo(now) || "The quotation") + " is no longer in the app."),
                  btn(
                    "Unlink",
                    null,
                    function () {
                      return relink(now, null);
                    },
                    "small"
                  )
                ),
            h(
              "label",
              { class: "check", "data-free": "1" },
              showQ,
              h("span", null, "Print " + srcNo(now) + " on this document")
            )
          );
        } else
          out.push(
            h(
              "div",
              null,
              btn("Link a quotation", "link", function () {
                pickDoc(
                  "Link a quotation",
                  "Choose the quotation this belongs to. Items and amounts do not change.",
                  S.invoices.filter(function (i) {
                    return (
                      i.id !== now.id &&
                      (i.docType === "QUOTATION" || (isBill(now) && i.docType === "PROFORMA INVOICE"))
                    );
                  }),
                  now.custName,
                  function (q) {
                    relink(byId(S.invoices, now.id), q);
                  }
                );
              })
            )
          );
      }
      if (!isBill(now)) {
        var L = madeFrom(now),
          B = L.filter(isBill).reduce(function (s, i) {
            return s + grandOf(i);
          }, 0),
          G = grandOf(now);
        out.push(h("h4", null, "Invoices for this " + word));
        if (L.length)
          out.push(
            h(
              "ul",
              { class: "flist" },
              L.map(function (i) {
                return linkRow(i, function () {
                  return relink(byId(S.invoices, i.id), null);
                });
              })
            ),
            h(
              "p",
              { class: "note" },
              (kind === "QUOTATION" ? "Quoted " : "Asked ") +
                money(G) +
                ", invoiced " +
                money(B) +
                (G - B > 1 ? ". " + money(G - B) + " is not invoiced yet." : ".")
            )
          );
        out.push(
          h(
            "div",
            { class: "actions" },
            btn(
              L.length ? "Make another invoice" : "Make invoice",
              "arrow-right",
              function () {
                if (top1().dirty) {
                  toast("Save your changes first", true);
                  return;
                }
                convertSheet(byId(S.invoices, now.id) || now, true);
              },
              L.length ? "" : "dark"
            ),
            btn("Link an invoice", "link", function () {
              pickDoc(
                "Link an invoice",
                "Choose the invoice that belongs to this " +
                  word +
                  ". Items and amounts do not change. Invoices that are already linked are not listed.",
                S.invoices.filter(function (i) {
                  return (
                    i.id !== now.id &&
                    !i.fromQuote &&
                    (isBill(i) || (kind === "QUOTATION" && i.docType === "PROFORMA INVOICE"))
                  );
                }),
                now.custName,
                function (i) {
                  relink(i, byId(S.invoices, now.id));
                }
              );
            })
          )
        );
      }
      linkBox.replaceChildren.apply(linkBox, out);
    }
    showQ.checked = true;
    showQ.addEventListener("change", function () {
      if (isNew) return;
      var x = Object.assign({}, byId(S.invoices, inv0.id) || inv0, { quoteOnPdf: showQ.checked });
      delete x.id;
      write(
        function () {
          return db.collection("invoices").doc(inv0.id).set(x);
        },
        showQ.checked ? "The number will be printed" : "The number will not be printed"
      ).then(function (ok) {
        if (ok) window.JF_SYNC.queuePdf("invoices/" + inv0.id);
      });
    });
    function layout() {
      drawMore();
      drawVer();
      fRef.hidden = !isQ();
      fSub.hidden = !isQ();
      fV.hidden = !isQ();
      fC.hidden = isQ();
      fPd.hidden = isQ();
      fDi.hidden = isQ();
      poLab.textContent = isQ() ? "Customer reference" : "Customer PO no.";
      drawPay();
      drawLinks();
      drawTotals();
    }
    [f.mode, f.gstin].forEach(function (e) {
      e.addEventListener("input", drawTotals);
      e.addEventListener("change", drawTotals);
    });
    f.no.addEventListener("input", function () {
      autoNo = false;
      follow();
    });
    f.ref.addEventListener("input", function () {
      autoRef = false;
    });
    f.valid.addEventListener("input", function () {
      autoValid = false;
      follow();
    });
    f.date.addEventListener("change", follow);
    f.type.addEventListener("change", function () {
      if (autoNo) f.no.value = nextFor(t());
      follow();
      if (isNew && !inv0) {
        if (isQ() && f.terms.value === "CREDIT BILL") f.terms.value = "";
        else if (!isQ() && !f.terms.value) f.terms.value = "CREDIT BILL";
      }
      if (supply() && isNew) {
        items.forEach(function (i) {
          i.gst = 0;
        });
        ed.draw();
      }
      layout();
    });
    function snap() {
      return {
        docType: t(),
        copy: f.copy.value,
        no: f.no.value.trim(),
        date: f.date.value || iso(today()),
        validTill: isQ() ? f.valid.value || null : null,
        po: f.po.value.trim(),
        poDate: f.poDate.value || null,
        dispatched: f.disp.value.trim(),
        terms: f.terms.value,
        gstMode: f.mode.value,
        custName: f.name.value.trim(),
        custAddress: f.addr.value.trim(),
        custGstin: f.gstin.value.trim().toUpperCase(),
        custPhone: f.phone.value.trim(),
        custEmail: f.email.value.trim(),
        notes: f.notes.value.trim(),
        ref: isQ() ? f.ref.value.trim() : "",
        subject: isQ() ? f.subject.value.replace(/\s+/g, " ").trim() : "",
        heading: f.heading.value.trim(),
        layout: two ? "supply" : "",
        tc: f.tc.value.trim(),
        esign: tick.get().esign,
        seal: tick.get().seal,
        items: items
          .filter(function (i) {
            return (i.desc || "").trim() || (!i.sec && (num(i.rate) || num(i.erate)));
          })
          .map(function (i) {
            if (i.sec) return { sec: true, desc: i.desc.trim() };
            var r = {
              desc: (i.desc || "").trim(),
              hsn: (i.hsn || "").trim(),
              qty: num(i.qty),
              unit: (i.unit || "").trim(),
              rate: num(i.rate),
              gst: num(i.gst)
            };
            if (two && num(i.erate)) r.erate = num(i.erate);
            if (i.itemId) r.itemId = i.itemId;
            return r;
          })
      };
    }
    var armed = "";
    async function save(look) {
      var s = snap();
      if (!look && (!s.no)) {
        toast("Add the document number", true);
        return null;
      }
      if (!look && (!s.custName)) {
        toast("Add the customer name", true);
        f.name.focus();
        return null;
      }
      if (!look && (
        !s.items.some(function (i) {
          return !i.sec;
        })
      )) {
        toast("Add at least one item", true);
        return null;
      }
      if (!look && (must && !s.heading)) {
        toast("Add the title of the work, such as Automatic fire hydrant system", true);
        f.heading.focus();
        return null;
      }
      if (!look && (must)) {
        var hole = items.some(function (i, n) {
          return (
            (i.sec && !(i.desc || "").trim() && items[n + 1] && !items[n + 1].sec && ((items[n + 1].desc || "").trim() || num(items[n + 1].rate))) ||
            (!n && !i.sec)
          );
        });
        if (hole) {
          toast("Give each section a heading. Tap one of the suggestions, or type your own.", true);
          return null;
        }
      }
      /* somebody else may have used this number a moment ago: look in Google Drive first, two seconds at the most */
      if (!look && (isNew && window.JF_SYNC.state().drive && !window.JF_SYNC.guest))
        await Promise.race([
          window.JF_SYNC.syncNow(),
          new Promise(function (ok) {
            setTimeout(ok, 2000);
          })
        ]);
      if (!look && (sameNo(s.docType, s.no, isNew ? null : inv0.id))) {
        var nx = nextFor(s.docType);
        toast(s.no + " is already used. Changed to " + nx + ", check it and save again.", true);
        f.no.value = nx;
        follow();
        return null;
      }
      var gap = s.items.filter(function (i) {
        return !i.sec && ((!i.rate && !i.erate) || !i.qty);
      }).length;
      if (!look && (gap && armed !== String(gap))) {
        armed = String(gap);
        toast(
          gap +
            (gap === 1 ? " item has" : " items have") +
            " no price or quantity. Fill it in, or save again to keep it at zero.",
          true
        );
        return null;
      }
      var got = isNew && !isQ() ? r2(num(f.got.value)) : 0;
      if (!look && (got > 0 && (!f.gotDate.value || f.gotDate.value > iso(today())))) {
        toast("Check the date the payment came in", true);
        return null;
      }
      var id = isNew ? newId("invoices") : inv0.id,
        base = isNew ? { status: "Unpaid", made: stamp() } : Object.assign({}, byId(S.invoices, id) || inv0),
        rec = Object.assign(base, s);
      delete rec.id;
      delete rec.ask; /* somebody looked at it */
      delete rec.seen;
      if (isNew && d.fromQuote) {
        rec.fromQuote = d.fromQuote;
        rec.quoteOnPdf = showQ.checked;
      }
      if (isNew && d.file) rec.file = d.file;
      if (look) return Object.assign(isNew ? {} : { id: id }, rec);
      var ops = [{ path: "invoices/" + id, d: rec }],
        was = isNew ? null : byId(S.invoices, id) || inv0,
        oldVer = "";
      /* the paper as it stood before is kept as a version of its own */
      if (was && face(was) !== face(rec)) {
        var n = num(was.ver) || 1;
        versionsOf(id).forEach(function (v) {
          n = Math.max(n, num(v.n) + 1);
        });
        oldVer = id + "-" + n;
        rec.ver = n + 1;
        ops.push({
          path: "versions/" + oldVer,
          d: { of: id, n: n, no: was.no || "", date: was.date || "", at: stamp(), by: who(), rec: bare(was) }
        });
      }
      if (isNew && d.fromQuote) {
        var qd = byId(S.invoices, d.fromQuote.id);
        if (qd) {
          var q2 = Object.assign({}, qd, { madeInto: { id: id, no: s.no, type: s.docType } });
          delete q2.id;
          ops.push({ path: "invoices/" + qd.id, d: q2 });
        }
      }
      /* advance taken on a proforma moves to the invoice made from it; a new number is carried to its payments */
      (isNew
        ? o.to && src.docType === "PROFORMA INVOICE" && isBill(s)
          ? receiptsOf(src.id)
          : []
        : inv0.no !== s.no
          ? receiptsOf(id)
          : []
      ).forEach(function (x) {
        var y = Object.assign({}, x, { invoiceId: id, invoiceNo: s.no });
        delete y.id;
        ops.push({ path: "receipts/" + x.id, d: y });
      });
      /* the goods of the quotation already left with a challan: link it, so the stock goes down only once */
      if (isNew && d.fromQuote && isBill(s))
        S.challans.forEach(function (c) {
          if (c.quoteId === d.fromQuote.id && !c.invoiceId)
            ops.push({ path: "challans/" + c.id, d: bare(c, { invoiceId: id, invoiceNo: s.no }) });
        });
      if (isNew && o.after)
        o.after(id, s).forEach(function (x) {
          if (
            !ops.some(function (y) {
              return y.path === x.path;
            })
          )
            ops.push(x);
        });
      /* a new number is carried to its credit notes and challans as well */
      if (!isNew && inv0.no !== s.no) {
        creditsOf(id).forEach(function (c) {
          ops.push({ path: "creditnotes/" + c.id, d: bare(c, { invoiceNo: s.no }) });
        });
        S.challans.forEach(function (c) {
          if (c.invoiceId === id) ops.push({ path: "challans/" + c.id, d: bare(c, { invoiceNo: s.no }) });
          else if (c.quoteId === id) ops.push({ path: "challans/" + c.id, d: bare(c, { quoteNo: s.no }) });
        });
      }
      if (got > 0)
        ops.push({
          path: "receipts/" + newId("receipts"),
          d: {
            date: f.gotDate.value,
            amount: got,
            from: s.custName,
            mode: f.gotMode.value,
            note: "",
            invoiceId: id,
            invoiceNo: s.no,
            by: who(),
            created: new Date().toISOString()
          }
        });
      var ok = await write(
        function () {
          return db.batch(ops);
        },
        DOCNAME[s.docType] + " " + s.no + " saved" + (oldVer ? " as version " + rec.ver : "")
      );
      if (!ok) return null;
      if (oldVer) window.JF_SYNC.queuePdf("versions/" + oldVer);
      if (o.saved) o.saved(id);
      if (isNew) {
        VS.billTab = "docs";
        VS.billFilter = "All";
        VS.billQ = "";
      }
      window.JF_SYNC.queuePdf("invoices/" + id);
      /* the quotation got another number or date: invoices that print it get a new PDF too */
      if (!isNew && (inv0.no !== s.no || inv0.date !== s.date)) {
        madeFrom(inv0).forEach(function (b) {
          if (b.quoteOnPdf) window.JF_SYNC.queuePdf("invoices/" + b.id);
        });
        creditsOf(id).forEach(function (c) {
          window.JF_SYNC.queuePdf("creditnotes/" + c.id);
        });
      }
      return Object.assign({ id: id }, rec);
    }
    var cp = custPicker(function (c) {
      f.name.value = c.name || "";
      f.addr.value = c.address || "";
      f.gstin.value = c.gstin || "";
      f.phone.value = c.phone || "";
      f.email.value = c.email || "";
      drawTotals();
    });
    var saveCust = btn(
      "Save to customers",
      "user-plus",
      async function () {
        var s = snap();
        if (!s.custName) {
          toast("Add the customer name first", true);
          return;
        }
        if (
          S.customers.some(function (c) {
            return (c.name || "").toLowerCase() === s.custName.toLowerCase();
          })
        ) {
          toast("Already in your customers");
          return;
        }
        await write(function () {
          return db
            .collection("customers")
            .doc(newId("customers"))
            .set({
              name: s.custName,
              address: s.custAddress,
              gstin: s.custGstin,
              phone: s.custPhone,
              email: s.custEmail
            });
        }, "Added to customers");
      },
      "small"
    );
    var more = h(
      "details",
      { class: "more-box" },
      h("summary", null, "Order details and notes"),
      h(
        "div",
        { class: "stack" },
        h("div", { class: "grid3" }, fPo, fPd, fDi, fld("Payment terms", f.terms), fld("GST type", f.mode), fC),
        fld("Notes printed on the PDF", f.notes)
      )
    );
    if (d.notes || d.po) more.open = true;
    var tcBox = h(
      "details",
      { class: "more-box" },
      h("summary", null, "Terms and conditions"),
      h(
        "div",
        { class: "stack" },
        fld("One on each line. Leave it empty to print none.", f.tc),
        h(
          "div",
          { class: "actions" },
          btn(
            "Put in my usual terms",
            "rotate-ccw",
            function () {
              lastTc = usualTerms(t(), isQ() ? validDays(f.date.value, f.valid.value) : 0);
              f.tc.value = lastTc;
              markDirty();
            },
            "small"
          )
        )
      )
    );
    drawLay();
    var marks = { custName: f.name, custAddress: f.addr, custGstin: f.gstin, custPhone: f.phone, no: f.no, date: f.date, heading: f.heading };
    var body = h(
      "div",
      { class: "stack" },
      ask.length
        ? K.askBox(d, ask)
        : d.file && !isNew
          ? h(
              "div",
              { class: "actions" },
              btn(
                "See the old paper",
                "eye",
                function () {
                  return K.seePaper(typeof d.file === "string" ? { name: d.file } : d.file);
                },
                "small"
              ),
              btn(
                "Download it as it came",
                "download",
                function () {
                  return K.getPaper(typeof d.file === "string" ? { name: d.file } : d.file);
                },
                "small"
              )
            )
          : null,
      o.told ? h("p", { class: "note" }, o.told) : null,
      o.see || null,
      o.to
        ? [
            h(
              "p",
              { class: "note" },
              "Linked to " +
                DOCNAME[src.docType].toLowerCase() +
                " " +
                (src.no || "") +
                ". Items, quantities and prices are copied, and you can still change them."
            ),
            h(
              "label",
              { class: "check" },
              showQ,
              h("span", null, "Print " + (src.no || "its number") + " on this document")
            )
          ]
        : isNew
          ? linkBox
          : null,
      o.from
        ? h(
            "p",
            { class: "note" },
            (o.from.n ? "Filled from version " + o.from.n + ". " : "") + "Saving makes it the newest version."
          )
        : null,
      h("div", { class: "grid3" }, fld("Document", f.type), fld("Number", f.no), fld("Date", f.date), fV, fRef),
      fSub,
      h("h4", null, "Customer"),
      cp,
      h(
        "div",
        { class: "grid2 one" },
        fld("Customer name", f.name),
        fld("Phone", f.phone),
        fld("Address", f.addr),
        h("div", { class: "stack" }, fld("Customer GSTIN", f.gstin), fld("Email", f.email))
      ),
      h("div", null, saveCust),
      h("h4", null, "Items"),
      layBox,
      fHead,
      ed.el,
      h(
        "div",
        { class: "actions" },
        btn(
          "Pick from my list",
          "package",
          function () {
            pickItems(
              items.map(function (i) {
                return i.itemId;
              }),
              supply(),
              function (l) {
                items = items
                  .filter(function (i) {
                    return i.sec || (i.desc || "").trim() || num(i.rate);
                  })
                  .concat(l);
                markDirty();
                ed.draw();
                drawTotals();
              }
            );
          },
          "dark"
        ),
        btn("Blank line", "plus", function () {
          items.push(blankItem(supply() ? 0 : 18));
          markDirty();
          ed.draw();
          ed.focus();
        }),
        btn("Section heading", "heading", function () {
          items.push({ sec: true, desc: "" });
          markDirty();
          ed.draw();
          ed.focus();
        }),
        btn("Save these prices to my list", "tag", toList, "small")
      ),
      warn,
      totals,
      words,
      tcBox,
      tick.el,
      payBox,
      isNew ? null : linkBox,
      verBox,
      moreBox,
      more,
      isNew
        ? null
        : h(
            "div",
            { class: "actions" },
            btn("Make a copy", "copy", function () {
              invoiceSheet(byId(S.invoices, inv0.id) || inv0, { copy: true, swap: true });
            }),
            delBtn(async function () {
              if (creditsOf(inv0.id).length) {
                toast("This invoice has a credit note. Delete the credit note first.", true);
                return;
              }
              var n = receiptsOf(inv0.id).length,
                ops = [{ path: "invoices/" + inv0.id, x: true }].concat(
                  versionsOf(inv0.id).map(function (v) {
                    return { path: "versions/" + v.id, x: true };
                  })
                ),
                q0 = srcOf(byId(S.invoices, inv0.id));
              if (byId(S.reminders, inv0.id)) ops.push({ path: "reminders/" + inv0.id, x: true });
              S.challans.forEach(function (c) {
                if (c.invoiceId === inv0.id)
                  ops.push({ path: "challans/" + c.id, d: bare(c, { invoiceId: null, invoiceNo: "" }) });
              });
              if (q0)
                ops.push(
                  madeOp(
                    q0,
                    madeFrom(q0).filter(function (b) {
                      return b.id !== inv0.id;
                    })
                  )
                );
              var ok = await write(
                function () {
                  return db.batch(ops);
                },
                n ? "Deleted. Its payments stay in your cash inflow." : "Deleted"
              );
              if (ok) {
                window.JF_SYNC.queuePdf("invoices/" + inv0.id);
                closeSheet();
              }
            })
          )
    );
    layout();
    var made = openSheet(
      isNew ? "New " + DOCNAME[d.docType].toLowerCase() : DOCNAME[d.docType] + " " + (d.no || ""),
      body,
      { wide: true, swap: o.swap, foot: [saveBtn("invoices", save)], rec: isNew ? null : "invoices/" + inv0.id }
    );
    ask.forEach(function (k) {
      var l = marks[k] && marks[k].closest(".fld");
      if (l) l.classList.add("ask9");
    });
    if (o.to || o.copy || o.start || o.from) markDirty();
    return made;
  }

  /* ==========================================================
   PART 18. CREDIT NOTES AND DELIVERY CHALLANS
   The forms, PDF and Excel, and money paid back
   ========================================================== */
  /* ===== signature and seal =====
   settings/sign: sig and seal as pictures with a see-through ground, sigR and sealR: width divided by height, line1 to line3: the words of the drawn seal.
   They are pictures of the signature and the seal. They are not a digital signature certificate. */
  function signTicks(d, isNew, pre) {
    var ds = docSet(),
      a = h("input", { type: "checkbox", id: pre + "-esign" }),
      b = h("input", { type: "checkbox", id: pre + "-seal" }),
      el = h("div", { class: "stack" });
    a.checked = d.esign === undefined ? isNew && !!ds.esign : !!d.esign;
    b.checked = d.seal === undefined ? isNew && !!ds.seal : !!d.seal;
    function draw() {
      var g = S.sign || {};
      el.replaceChildren(
        h("h4", null, "Signature and seal"),
        h(
          "div",
          { class: "actions" },
          g.sig ? h("label", { class: "check" }, a, h("span", null, "Print the signature")) : null,
          g.seal ? h("label", { class: "check" }, b, h("span", null, "Print the seal")) : null,
          g.sig && g.seal
            ? null
            : btn(
                g.sig ? "Add the seal" : g.seal ? "Add the signature" : "Add signature and seal",
                g.sig ? "stamp" : "pen",
                function () {
                  over(signSheet(), function () {
                    var n = S.sign || {};
                    if (n.sig && !g.sig) a.checked = true;
                    if (n.seal && !g.seal) b.checked = true;
                    if (n.sig !== g.sig || n.seal !== g.seal) markDirty();
                    draw();
                  });
                },
                "small"
              )
        )
      );
    }
    draw();
    return {
      el: el,
      get: function () {
        var g = S.sign || {};
        return { esign: a.checked && !!g.sig, seal: b.checked && !!g.seal };
      }
    };
  }
  /* cut the empty edges off a drawing */
  function trimPic(cv, pad) {
    var x = cv.getContext("2d"),
      w = cv.width,
      hh = cv.height,
      p = x.getImageData(0, 0, w, hh).data,
      a = w,
      b = hh,
      c = -1,
      e = -1;
    for (var j = 0; j < hh; j++)
      for (var i = 0; i < w; i++)
        if (p[(j * w + i) * 4 + 3] > 24) {
          if (i < a) a = i;
          if (i > c) c = i;
          if (j < b) b = j;
          if (j > e) e = j;
        }
    if (c < 0) return null;
    a = Math.max(0, a - pad);
    b = Math.max(0, b - pad);
    c = Math.min(w - 1, c + pad);
    e = Math.min(hh - 1, e + pad);
    var o = document.createElement("canvas");
    o.width = c - a + 1;
    o.height = e - b + 1;
    o.getContext("2d").drawImage(cv, -a, -b);
    return o;
  }
  /* smaller, as a PNG text */
  function picText(cv, maxW, maxH) {
    var k = Math.min(1, maxW / cv.width, maxH / cv.height),
      o = document.createElement("canvas");
    o.width = Math.max(1, Math.round(cv.width * k));
    o.height = Math.max(1, Math.round(cv.height * k));
    var x = o.getContext("2d");
    x.imageSmoothingQuality = "high";
    x.drawImage(cv, 0, 0, o.width, o.height);
    /* fewer shades make the picture much smaller, and nobody sees it */
    var im = x.getImageData(0, 0, o.width, o.height),
      p = im.data;
    for (var i = 0; i < p.length; i++) p[i] = Math.round(p[i] / 51) * 51;
    x.putImageData(im, 0, 0);
    return { t: o.toDataURL("image/png"), r: o.width / o.height };
  }
  function loadPic(file) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(file),
        i = new Image();
      i.onload = function () {
        var k = Math.min(1, 1400 / Math.max(i.naturalWidth, i.naturalHeight)),
          c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(i.naturalWidth * k));
        c.height = Math.max(1, Math.round(i.naturalHeight * k));
        c.getContext("2d", { willReadFrequently: true }).drawImage(i, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u);
        ok(c);
      };
      i.onerror = function () {
        URL.revokeObjectURL(u);
        no(new Error("picture"));
      };
      i.src = u;
    });
  }
  /* a photo or scan on paper: the paper is taken out, the ink stays. The paper may be grey or unevenly lit, so it is measured in small squares. */
  function inkOnly(cv) {
    var x = cv.getContext("2d", { willReadFrequently: true }),
      w = cv.width,
      hh = cv.height,
      im = x.getImageData(0, 0, w, hh),
      p = im.data,
      s = Math.max(12, Math.round(Math.max(w, hh) / 24)),
      cols = Math.ceil(w / s),
      rows = Math.ceil(hh / s),
      paper = [],
      i,
      j;
    for (j = 0; j < rows; j++)
      for (i = 0; i < cols; i++) {
        var l = [];
        for (var y = j * s; y < Math.min(hh, (j + 1) * s); y += 2)
          for (var z = i * s; z < Math.min(w, (i + 1) * s); z += 2) {
            var q = (y * w + z) * 4;
            l.push(p[q + 3] < 40 ? 255 : Math.min(p[q], p[q + 1], p[q + 2]));
          }
        l.sort(function (a, b) {
          return a - b;
        });
        paper.push(l[Math.floor(l.length * 0.85)] || 255);
      }
    var all = paper.slice().sort(function (a, b) {
        return a - b;
      }),
      mid = all[Math.floor(all.length * 0.6)];
    for (j = 0; j < hh; j++)
      for (i = 0; i < w; i++) {
        var k = (j * w + i) * 4,
          bg = Math.max(paper[Math.floor(j / s) * cols + Math.floor(i / s)], mid * 0.75),
          m = Math.min(p[k], p[k + 1], p[k + 2]),
          a = Math.max(0, Math.min(1, (bg * 0.88 - m) / (bg * 0.34)));
        p[k + 3] = Math.round(p[k + 3] * a);
      }
    x.putImageData(im, 0, 0);
    return cv;
  }
  /* a round seal in red: the words around the ring, an extinguisher with the first letter in the middle */
  function drawSeal(top, low, letter) {
    var c = document.createElement("canvas"),
      n = 640,
      x,
      m = n / 2;
    c.width = c.height = n;
    x = c.getContext("2d");
    x.strokeStyle = x.fillStyle = "#c8141b";
    [
      [306, 9],
      [288, 4],
      [190, 4],
      [178, 3]
    ].forEach(function (r) {
      x.lineWidth = r[1];
      x.beginPath();
      x.arc(m, m, r[0], 0, Math.PI * 2);
      x.stroke();
    });
    x.textAlign = "center";
    x.textBaseline = "middle";
    function ring(t, size, up, most) {
      t = String(t || "").toUpperCase();
      if (!t) return 0;
      var R = 239,
        w,
        l = t.split(""),
        gap = 5;
      do {
        x.font = "700 " + size + "px Georgia, 'Times New Roman', serif";
        w = l.map(function (y) {
          return (x.measureText(y).width + gap) / R;
        });
        var sum = w.reduce(function (a, b) {
          return a + b;
        }, 0);
        size -= 2;
      } while (sum > most && size > 16);
      var a = -sum / 2;
      l.forEach(function (y, i) {
        var at = a + w[i] / 2;
        x.save();
        x.translate(m, m);
        x.rotate(up ? at : -at);
        x.translate(0, up ? -R : R);
        x.fillText(y, 0, 0);
        x.restore();
        a += w[i];
      });
      return sum;
    }
    var u = ring(top, 66, true, 3.7),
      lw = ring(low, 58, false, 2.1);
    /* a star in each gap */
    [1, -1].forEach(function (s) {
      var at = (u / 2 + Math.PI - lw / 2) / 2;
      x.save();
      x.translate(m, m);
      x.rotate(s * at);
      x.translate(0, -239);
      x.beginPath();
      for (var i = 0; i < 10; i++) {
        var r = i % 2 ? 7 : 17,
          g = (Math.PI * i) / 5;
        x.lineTo(Math.sin(g) * r, -Math.cos(g) * r);
      }
      x.closePath();
      x.fill();
      x.restore();
    });
    /* the extinguisher */
    function box(a, b, w, q, r) {
      x.beginPath();
      x.moveTo(a + r, b);
      x.arcTo(a + w, b, a + w, b + q, r);
      x.arcTo(a + w, b + q, a, b + q, r);
      x.arcTo(a, b + q, a, b, r);
      x.arcTo(a, b, a + w, b, r);
      x.closePath();
      x.fill();
    }
    box(272, 246, 96, 212, 26);
    box(303, 214, 34, 40, 4);
    box(262, 196, 100, 16, 5);
    box(292, 212, 62, 10, 3);
    x.lineWidth = 12;
    x.lineCap = "round";
    x.beginPath();
    x.moveTo(336, 230);
    x.bezierCurveTo(420, 214, 418, 280, 408, 344);
    x.stroke();
    box(396, 340, 24, 44, 6);
    x.fillStyle = "#fff";
    x.beginPath();
    x.arc(320, 356, 36, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = "#c8141b";
    x.font = "700 56px Georgia, 'Times New Roman', serif";
    x.fillText(String(letter || "").slice(0, 2).toUpperCase(), 320, 360);
    return c;
  }
  function sealWords() {
    var b = biz(),
      pin = /(\d{3})\s?(\d{3})(?!\d)/.exec(b.address || "");
    return {
      line1: b.name,
      line2: pin ? (/coimbatore/i.test(b.address) ? "CBE-" : "") + pin[1] + " " + pin[2] : b.place,
      line3: String(b.name || "").trim().charAt(0)
    };
  }
  function signSheet() {
    var g = Object.assign({}, sealWords(), S.sign || {}),
      drawn = false,
      sig = g.sig ? { t: g.sig, r: num(g.sigR) || 2.5 } : null,
      seal = g.seal ? { t: g.seal, r: num(g.sealR) || 1 } : null,
      pad = h("canvas", { class: "signpad", width: 900, height: 330, "aria-label": "Write the signature here" }),
      x = pad.getContext("2d"),
      now1 = h("div", { class: "signnow" }),
      now2 = h("div", { class: "signnow" }),
      f = {
        a: inp("sg-1", "text", g.line1),
        b: inp("sg-2", "text", g.line2),
        c: inp("sg-3", "text", g.line3, { maxlength: 2 })
      },
      last = null;
    x.lineCap = x.lineJoin = "round";
    x.strokeStyle = x.fillStyle = "#14146e";
    function at(e) {
      var r = pad.getBoundingClientRect();
      return [((e.clientX - r.left) * pad.width) / r.width, ((e.clientY - r.top) * pad.height) / r.height];
    }
    pad.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      try {
        pad.setPointerCapture(e.pointerId);
      } catch (z) {}
      last = at(e);
      x.beginPath();
      x.arc(last[0], last[1], 3.2, 0, Math.PI * 2);
      x.fill();
      drawn = true;
      markDirty();
    });
    pad.addEventListener("pointermove", function (e) {
      if (!last) return;
      (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).concat(e).forEach(function (y) {
        var p = at(y);
        x.lineWidth = 6.4;
        x.beginPath();
        x.moveTo(last[0], last[1]);
        x.lineTo(p[0], p[1]);
        x.stroke();
        last = p;
      });
    });
    ["pointerup", "pointercancel"].forEach(function (n) {
      pad.addEventListener(n, function () {
        last = null;
      });
    });
    function clear() {
      x.clearRect(0, 0, pad.width, pad.height);
      drawn = false;
    }
    function show() {
      now1.replaceChildren(
        sig ? h("img", { src: sig.t, alt: "The signature as it is printed" }) : h("span", { class: "sub" }, "No signature yet")
      );
      now2.replaceChildren(
        seal ? h("img", { src: seal.t, alt: "The seal as it is printed" }) : h("span", { class: "sub" }, "No seal yet")
      );
      [out1, out2].forEach(function (b, i) {
        b.hidden = !(i ? seal : sig);
      });
    }
    function from(set) {
      var p = h("input", { type: "file", accept: "image/*", class: "hide" });
      p.addEventListener("change", async function () {
        if (!p.files[0]) return;
        try {
          var c = trimPic(inkOnly(await loadPic(p.files[0])), 6);
          if (!c) {
            toast("No ink was found on this picture. Take it in good light on white paper.", true);
            return;
          }
          set(c);
          markDirty();
          show();
        } catch (e) {
          toast("This picture could not be opened. Try a JPG or PNG.", true);
        }
        p.value = "";
      });
      return p;
    }
    var pick1 = from(function (c) {
        sig = picText(c, 720, 300);
      }),
      pick2 = from(function (c) {
        seal = picText(c, 420, 420);
      }),
      out1 = btn(
        "Take it out",
        "trash-2",
        function () {
          sig = null;
          markDirty();
          show();
        },
        "small"
      ),
      out2 = btn(
        "Take it out",
        "trash-2",
        function () {
          seal = null;
          markDirty();
          show();
        },
        "small"
      );
    function use() {
      var c = drawn ? trimPic(pad, 6) : null;
      if (!c) {
        toast("Write the signature in the box first", true);
        return;
      }
      sig = picText(c, 720, 300);
      clear();
      show();
    }
    show();
    return openSheet(
      "Signature and seal",
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "note" },
          "They are printed only on the papers where you tick them. They are pictures of your signature and seal, not a digital signature certificate. Everybody who can open this app can print them."
        ),
        h("h4", null, "Signature"),
        now1,
        pad,
        h(
          "div",
          { class: "actions" },
          btn("Use what I wrote", "check", use, "dark small"),
          btn("Clear", null, clear, "small"),
          btn(
            "Use a photo of it",
            "image",
            function () {
              pick1.click();
            },
            "small"
          ),
          out1,
          pick1
        ),
        h("h4", null, "Seal"),
        now2,
        h("div", { class: "grid3" }, fld("Upper words", f.a), fld("Lower words", f.b), fld("Letter in the middle", f.c)),
        h(
          "div",
          { class: "actions" },
          btn(
            "Make the seal",
            "stamp",
            function () {
              seal = picText(drawSeal(f.a.value.trim(), f.b.value.trim(), f.c.value.trim()), 420, 420);
              markDirty();
              show();
            },
            "dark small"
          ),
          btn(
            "Use a photo of my seal",
            "image",
            function () {
              pick2.click();
            },
            "small"
          ),
          out2,
          pick2
        )
      ),
      {
        wide: true,
        foot: [
          btn(
            "Save",
            null,
            async function () {
              if (drawn) use();
              var r = { line1: f.a.value.trim(), line2: f.b.value.trim(), line3: f.c.value.trim(), by: who(), at: stamp() };
              if (sig) {
                r.sig = sig.t;
                r.sigR = Math.round(sig.r * 1000) / 1000;
              }
              if (seal) {
                r.seal = seal.t;
                r.sealR = Math.round(seal.r * 1000) / 1000;
              }
              if (
                await write(function () {
                  return db.doc("settings/sign").set(r);
                }, "Signature and seal saved")
              )
                closeSheet();
            },
            "primary grow"
          )
        ]
      }
    );
  }

  /* ===== E-way challans: made from an invoice =====
   The app fills in everything the invoice knows. The official e-way bill number, the IRN, the acknowledgement and the QR code come only from the
   government site. They are typed in or added as a picture, never made up. Without the number the paper says that it is not valid as an e-way bill. */
  var EMODES = ["1 - Road", "2 - Rail", "3 - Air", "4 - Ship"],
    ETRANS = ["Regular", "Bill To - Ship To", "Bill From - Dispatch From", "Combination of 2 and 3"],
    ESUPPLY = ["Outward - Supply", "Outward - Job work", "Outward - For own use", "Outward - Others"];
  function ewaysOf(i) {
    return S.eways.filter(function (e) {
      return e.invoiceId === i.id;
    });
  }
  function ewayName(e) {
    return "E-way challan " + (e.no || "") + " " + (e.custName || "");
  }
  function ewayNo(e) {
    return String(e.ewb || "").replace(/(\d{4})(?=\d)/g, "$1 ");
  }
  function when(t) {
    if (!t) return "";
    var p = String(t).split("T"),
      q = (p[1] || "").split(":"),
      hr = +q[0];
    return dmy(p[0]) + (p[1] ? " " + (hr % 12 || 12) + ":" + q[1] + (hr < 12 ? " AM" : " PM") : "");
  }
  /* what the invoice knows: parties, goods and amounts. Services do not travel, they stand under "Other amount". */
  function ewayFrom(i) {
    var b = biz(),
      goods = goodsOf(i.items),
      k = calcInv(Object.assign({}, i, { items: goods }), b),
      g = grandOf(i);
    return {
      invoiceId: i.id,
      docType: i.docType || "TAX INVOICE",
      docNo: i.no || "",
      docDate: i.date || "",
      fromName: b.name,
      fromGstin: b.gstin,
      fromState: stateOf(b.gstin) || "",
      custName: i.custName || "",
      custGstin: i.custGstin || "",
      custPhone: i.custPhone || "",
      custEmail: i.custEmail || "",
      toState: stateOf(i.custGstin) || "",
      items: goods.map(function (l) {
        return {
          hsn: l.hsn || "",
          desc: l.desc || "",
          qty: num(l.qty),
          unit: l.unit || "",
          amt: r2(num(l.qty) * num(l.rate)),
          gst: num(l.gst)
        };
      }),
      intra: !!k.intra,
      taxable: k.taxable,
      cgst: k.intra ? k.cgst : 0,
      sgst: k.intra ? k.sgst : 0,
      igst: k.intra ? 0 : k.igst,
      total: g,
      other: r2(g - k.taxable - k.tax)
    };
  }
  function ewayPill(e) {
    if (!e.ewb) return ["No official number yet", "warn"];
    if (e.till && e.till < iso(today()) + "T00:00") return ["Validity over", "bad"];
    return ["E-way bill " + ewayNo(e), "ok"];
  }
  function ewayCard(e) {
    var st = ewayPill(e),
      inv = byId(S.invoices, e.invoiceId);
    return h(
      "article",
      { class: "box dcard" },
      K.byLine("eways/" + e.id),
      h(
        "button",
        {
          type: "button",
          class: "dgo",
          onclick: function () {
            ewaySheet(e);
          }
        },
        h("span", { class: "row" }, h("b", null, e.custName || "Customer"), h("b", { class: "num" }, money(e.total))),
        h(
          "span",
          { class: "row" },
          h("span", { class: "sub" }, "E-way challan " + (e.no || "") + " · " + fmtDate(e.date)),
          pill(st[0], st[1])
        ),
        h("span", { class: "sub" }, [e.vehicle ? "Vehicle " + e.vehicle : "", whatItems(e.items)].filter(Boolean).join(" · "))
      ),
      h(
        "div",
        { class: "actions" },
        btn(
          "Edit",
          "pencil",
          function () {
            ewaySheet(e);
          },
          "small"
        ),
        sendBtns("eways", e),
        inv
          ? btn(
              inv.no || "Invoice",
              "link",
              function () {
                invoiceSheet(inv);
              },
              "small"
            )
          : null
      )
    );
  }
  /* choose the invoice first, or open the challan that is there already */
  function newEway() {
    var l = S.invoices.filter(isBill);
    if (!l.length) {
      toast("Make the invoice first. The e-way challan is filled from it.", true);
      return;
    }
    pickDoc("Choose the invoice", "The e-way challan is filled from it.", l, "", function (i) {
      setTimeout(function () {
        ewaySheet(null, i);
      }, 60);
    });
  }
  function ewaySheet(e0, inv) {
    var isNew = !e0,
      b = biz();
    if (isNew && inv && ewaysOf(inv).length) {
      e0 = ewaysOf(inv)[0];
      isNew = false;
    }
    var d = e0
        ? clone(e0)
        : Object.assign(
            {
              no: nextFor("E-WAY CHALLAN"),
              date: iso(today()),
              mode: EMODES[0],
              supply: ESUPPLY[0],
              trans: ETRANS[0],
              fromAddr: b.address,
              toAddr: inv.custAddress || "",
              vehFrom: b.place || ""
            },
            ewayFrom(inv)
          ),
      I = byId(S.invoices, d.invoiceId) || inv || null,
      last = S.eways
        .slice()
        .sort(function (p, q) {
          return String(q.date).localeCompare(String(p.date));
        })
        .filter(function (y) {
          return y.vehicle;
        })[0],
      f = {
        no: inp("e-no", "text", d.no),
        date: inp("e-date", "date", d.date),
        ewb: inp("e-ewb", "text", d.ewb ? ewayNo(d) : "", { inputmode: "numeric", placeholder: "12 digits, from the official site" }),
        gen: inp("e-gen", "datetime-local", d.gen),
        till: inp("e-till", "datetime-local", d.till),
        irn: inp("e-irn", "text", d.irn, { autocapitalize: "none", spellcheck: "false", placeholder: "Only with an e-invoice" }),
        ack: inp("e-ack", "text", d.ack, { inputmode: "numeric" }),
        ackDate: inp("e-ackd", "date", d.ackDate),
        mode: sel(EMODES, d.mode, "e-mode"),
        km: inp("e-km", "number", d.km, { inputmode: "numeric", min: "0", step: "1" }),
        supply: sel(ESUPPLY, d.supply, "e-supply"),
        trans: sel(ETRANS, d.trans, "e-trans"),
        fromAddr: area("e-from", d.fromAddr, 2),
        name: inp("e-name", "text", d.custName),
        gstin: inp("e-gstin", "text", d.custGstin, { autocapitalize: "characters", placeholder: "URP when not registered" }),
        toState: inp("e-state", "text", d.toState),
        toAddr: area("e-to", d.toAddr, 2),
        tid: inp("e-tid", "text", d.tid, { autocapitalize: "characters" }),
        tname: inp("e-tname", "text", d.tname),
        tdoc: inp("e-tdoc", "text", d.tdoc),
        tdate: inp("e-tdate", "date", d.tdate),
        veh: inp("e-veh", "text", d.vehicle || (isNew && last ? last.vehicle : ""), { autocapitalize: "characters" }),
        vfrom: inp("e-vfrom", "text", d.vehFrom),
        cewb: inp("e-cewb", "text", d.cewb, { inputmode: "numeric" })
      },
      qr = d.qr || "",
      qrBox = h("div", { class: "signnow" }),
      state = h("p", { class: "note" }),
      sumBox = h("div", { class: "stack" }),
      tick = signTicks(d, isNew, "e"),
      pick = h("input", { type: "file", accept: "image/*", class: "hide" });
    function digits() {
      return f.ewb.value.replace(/\D/g, "");
    }
    function tell() {
      var n = digits();
      state.className = "note" + (n.length === 12 ? "" : " warn");
      state.textContent =
        n.length === 12
          ? "The paper carries the official number " + ewayNo({ ewb: n }) + "."
          : "Until the official number is typed in, the paper is marked: not valid as an e-way bill. The number comes from the government site ewaybillgst.gov.in.";
    }
    f.ewb.addEventListener("input", tell);
    pick.addEventListener("change", async function () {
      if (!pick.files[0]) return;
      try {
        qr = picText(await loadPic(pick.files[0]), 360, 360).t;
        markDirty();
        drawQr();
      } catch (x) {
        toast("This picture could not be opened. Try a JPG or PNG.", true);
      }
      pick.value = "";
    });
    function drawQr() {
      qrBox.replaceChildren(
        qr ? h("img", { src: qr, alt: "The official QR code" }) : h("span", { class: "sub" }, "No QR code. Add the picture from the official e-way bill."),
        h(
          "span",
          { class: "actions" },
          btn(
            qr ? "Another picture" : "Add the QR picture",
            "image",
            function () {
              pick.click();
            },
            "small"
          ),
          qr
            ? btn(
                "Take it out",
                "trash-2",
                function () {
                  qr = "";
                  markDirty();
                  drawQr();
                },
                "small"
              )
            : null
        )
      );
    }
    function drawSums() {
      var fresh = I ? ewayFrom(I) : null,
        same =
          !fresh ||
          (fresh.total === d.total &&
            fresh.docNo === d.docNo &&
            fresh.docDate === d.docDate &&
            JSON.stringify(fresh.items) === JSON.stringify(d.items));
      fill(
        sumBox,
        h(
          "ul",
          { class: "flist" },
          d.items.map(function (i) {
            return h(
              "li",
              { class: "plain" },
              h(
                "span",
                { class: "grow" },
                h("b", null, String(i.desc).split("\n")[0]),
                h("small", null, [i.hsn ? "HSN " + i.hsn : "No HSN code", num(i.qty) + " " + i.unit, i.gst + "% GST"].join(" · "))
              ),
              h("b", { class: "num" }, money(i.amt))
            );
          })
        ),
        d.items.length ? null : h("p", { class: "note warn" }, "This invoice has no goods. Services need no e-way challan."),
        h(
          "div",
          { class: "totals" },
          [["Taxable amount", d.taxable]]
            .concat(
              d.intra
                ? [
                    ["CGST", d.cgst],
                    ["SGST", d.sgst]
                  ]
                : [["IGST", d.igst]],
              Math.abs(d.other) > 0.004 ? [["Other amount", d.other]] : []
            )
            .map(function (r) {
              return h("div", null, h("span", null, r[0]), h("span", { class: "num" }, m2(r[1])));
            }),
          h("div", { class: "big" }, h("span", null, "Total invoice amount"), h("span", { class: "num" }, "₹ " + m2(d.total)))
        ),
        same
          ? null
          : h(
              "div",
              { class: "actions" },
              h("span", { class: "note warn" }, "The invoice was changed after this challan was made."),
              btn(
                "Take over the new invoice",
                "refresh-cw",
                function () {
                  Object.assign(d, fresh);
                  f.name.value = d.custName;
                  f.gstin.value = d.custGstin;
                  f.toState.value = d.toState;
                  markDirty();
                  drawSums();
                },
                "small"
              )
            )
      );
    }
    async function save(look) {
      var no = f.no.value.trim(),
        n = digits();
      if (!look && (!no)) {
        toast("Add the challan number", true);
        return null;
      }
      if (!look && (n && n.length !== 12)) {
        toast("The official e-way bill number has 12 digits. This one has " + n.length + ".", true);
        f.ewb.focus();
        return null;
      }
      if (!look && (sameNo("E-WAY CHALLAN", no, isNew ? null : e0.id))) {
        var nx = nextFor("E-WAY CHALLAN");
        toast(no + " is already used. Changed to " + nx + ", check it and save again.", true);
        f.no.value = nx;
        return null;
      }
      var id = isNew ? newId("eways") : e0.id,
        rec = Object.assign(isNew ? { made: stamp(), by: who() } : bare(byId(S.eways, id) || e0), d, {
          no: no,
          date: f.date.value || iso(today()),
          ewb: n,
          gen: f.gen.value,
          till: f.till.value,
          irn: f.irn.value.trim(),
          ack: f.ack.value.trim(),
          ackDate: f.ackDate.value || "",
          mode: f.mode.value,
          km: num(f.km.value),
          supply: f.supply.value,
          trans: f.trans.value,
          fromAddr: f.fromAddr.value.trim(),
          custName: f.name.value.trim(),
          custGstin: f.gstin.value.trim().toUpperCase(),
          toState: f.toState.value.trim(),
          toAddr: f.toAddr.value.trim(),
          tid: f.tid.value.trim().toUpperCase(),
          tname: f.tname.value.trim(),
          tdoc: f.tdoc.value.trim(),
          tdate: f.tdate.value || "",
          vehicle: f.veh.value.trim().toUpperCase(),
          vehFrom: f.vfrom.value.trim(),
          cewb: f.cewb.value.trim(),
          qr: qr,
          esign: tick.get().esign,
          seal: tick.get().seal
        });
      if (look) return Object.assign(isNew ? {} : { id: id }, rec);
      delete rec.id;
      if (
        !(await write(
          function () {
            return db.batch([{ path: "eways/" + id, d: rec }]);
          },
          "E-way challan " + no + " saved"
        ))
      )
        return null;
      window.JF_SYNC.queuePdf("eways/" + id);
      return Object.assign({ id: id }, rec);
    }
    tell();
    drawQr();
    drawSums();
    var out = openSheet(
      isNew ? "New e-way challan" : "E-way challan " + (d.no || ""),
      h(
        "div",
        { class: "stack" },
        h("p", { class: "note" }, "For " + (DOCNAME[d.docType] || "Tax invoice").toLowerCase() + " " + d.docNo + " of " + dmy(d.docDate) + ". Goods and amounts come from it."),
        h("div", { class: "grid2" }, fld("Challan number", f.no), fld("Date", f.date)),
        h("h4", null, "Official e-way bill"),
        state,
        h("div", { class: "grid3" }, fld("E-way bill number", f.ewb), fld("Generated on", f.gen), fld("Valid until", f.till)),
        h("div", { class: "grid3" }, fld("IRN", f.irn), fld("Ack. number", f.ack), fld("Ack. date", f.ackDate)),
        qrBox,
        pick,
        h("h4", null, "Transport"),
        h("div", { class: "grid3" }, fld("Mode", f.mode), fld("Distance (km)", f.km), fld("Vehicle number", f.veh)),
        h("div", { class: "grid3" }, fld("Vehicle starts from", f.vfrom), fld("Supply type", f.supply), fld("Transaction type", f.trans)),
        h("h4", null, "Addresses"),
        h(
          "div",
          { class: "grid2 one" },
          fld("Dispatch from", f.fromAddr),
          fld("Ship to", f.toAddr),
          fld("Customer", f.name),
          h("div", { class: "grid2" }, fld("GSTIN", f.gstin), fld("State", f.toState))
        ),
        h("h4", null, "Goods"),
        sumBox,
        h(
          "details",
          { class: "more-box" },
          h("summary", null, "Transporter"),
          h(
            "div",
            { class: "grid3" },
            fld("Transporter ID", f.tid),
            fld("Name", f.tname),
            fld("Transport doc. no.", f.tdoc),
            fld("Date", f.tdate),
            fld("CEWB no.", f.cewb)
          )
        ),
        tick.el,
        isNew
          ? null
          : h(
              "div",
              { class: "actions" },
              delBtn(async function () {
                if (
                  await write(function () {
                    return db.collection("eways").doc(e0.id).delete();
                  }, "E-way challan deleted")
                ) {
                  window.JF_SYNC.queuePdf("eways/" + e0.id);
                  closeSheet();
                }
              })
            )
      ),
      { wide: true, rec: e0 && e0.id && !isNew ? "eways/" + e0.id : null, foot: [saveBtn("eways", save)] }
    );
    if (isNew) markDirty();
    return out;
  }
  /* ===== PDF: e-way challan ===== */
  function pdfEway(e) {
    var b = biz(),
      c = newPdf(),
      d = c.d,
      ok = String(e.ewb || "").length === 12,
      col = CW / 3;
    letterhead(c, b, "E-WAY CHALLAN", "FOR THE GOODS OF " + (DOCNAME[e.docType] || "TAX INVOICE").toUpperCase() + " " + e.docNo);
    if (!ok) {
      rect(d, MX, c.y, CW, 11, [253, 236, 236], RED);
      txt(d, "NOT VALID AS AN E-WAY BILL", PW / 2, c.y + 4.8, { size: 10.5, bold: true, color: RED, align: "center" });
      txt(d, "The official e-way bill number has not been entered yet.", PW / 2, c.y + 9, { size: 8.4, align: "center" });
      c.y += 14;
    }
    /* pairs of name and value, n beside each other */
    function pairs(list, x, w, lab) {
      var y = c.y;
      list.forEach(function (p) {
        txt(d, p[0], x, y + 3.6, { size: 8.6, color: MUT });
        txt(d, ":", x + lab - 2, y + 3.6, { size: 8.6, color: MUT });
        var l = wrap(d, p[1] || "", w - lab - 1, { size: 9, bold: true });
        l.forEach(function (t, k) {
          txt(d, t, x + lab, y + 3.6 + k * lh(9), { size: 9, bold: true });
        });
        y += Math.max(5.2, l.length * lh(9) + 1.2);
      });
      return y;
    }
    var top = c.y,
      qw = e.qr ? 31 : 0,
      y1 = pairs(
        [
          ["Document No.", (DOCNAME[e.docType] || "Tax invoice") + " - " + e.docNo],
          ["Document date", dmy(e.docDate)],
          ["Challan No.", e.no],
          ["IRN", e.irn],
          ["Ack No.", e.ack],
          ["Ack date", dmy(e.ackDate)]
        ],
        MX + 1,
        CW - qw - 4,
        28
      );
    if (e.qr) {
      d.addImage(e.qr, /^data:image\/jpe?g/.test(e.qr) ? "JPEG" : "PNG", MX + CW - 30, top, 30, 30, undefined, "FAST");
      y1 = Math.max(y1, top + 31);
    }
    c.y = y1 + 2;
    secHead(c, "1. E-WAY BILL DETAILS");
    var s = c.y,
      a1 = pairs(
        [
          ["e-Way Bill No.", ok ? ewayNo(e) : "Not entered"],
          ["Generated by", e.fromGstin],
          ["Supply type", e.supply]
        ],
        MX + 1,
        col,
        25
      ),
      a2 = pairs(
        [
          ["Mode", e.mode],
          ["Approx. distance", num(e.km) ? num(e.km) + " km" : ""],
          ["Transaction", e.trans]
        ],
        MX + 1 + col,
        col,
        26
      ),
      a3 = pairs(
        [
          ["Generated on", when(e.gen)],
          ["Valid until", when(e.till)]
        ],
        MX + 1 + 2 * col,
        col,
        22
      );
    c.y = Math.max(s, a1, a2, a3) + 2;
    secHead(c, "2. ADDRESS DETAILS");
    var hw = CW / 2,
      side = function (x, t1, name, gst, state, t2, adr) {
        var y = c.y,
          put = function (t, o) {
            wrap(d, t || "", hw - 6, o).forEach(function (l) {
              txt(d, l, x + 2, y + lh(o.size) * 0.9, o);
              y += lh(o.size);
            });
          };
        put(t1, { size: 8.4, bold: true, color: RED });
        put(name, { size: 10, bold: true });
        put("GSTIN : " + (gst || "URP"), { size: 8.8 });
        put(state, { size: 8.8 });
        y += 1.6;
        put(t2, { size: 8.4, bold: true, color: RED });
        put(adr, { size: 8.8 });
        return y;
      },
      z = Math.max(
        side(MX, "From", e.fromName, e.fromGstin, e.fromState, "Dispatch from", e.fromAddr),
        side(MX + hw, "To", e.custName, e.custGstin, e.toState, "Ship to", e.toAddr)
      );
    rect(d, MX, c.y - 1, hw, z - c.y + 3, null, LINEC);
    rect(d, MX + hw, c.y - 1, hw, z - c.y + 3, null, LINEC);
    c.y = z + 5;
    secHead(c, "3. GOODS DETAILS");
    table(
      c,
      [{ w: 11, a: "c" }, { w: 24, a: "c" }, { w: 75.6 }, { w: 24, a: "r" }, { w: 27, a: "r" }, { w: 18, a: "c" }],
      ["S.No", "HSN Code", "Product name and description", "Quantity", "Taxable amt (Rs.)", e.intra ? "Tax rate (C+S)" : "Tax rate (I)"],
      (e.items || []).map(function (i, n) {
        return [
          String(n + 1),
          i.hsn || "",
          i.desc,
          num(i.qty) + " " + (i.unit || ""),
          m2(i.amt),
          e.intra ? trim0(num(i.gst) / 2, 2) + "+" + trim0(num(i.gst) / 2, 2) : String(num(i.gst))
        ];
      }),
      { minH: 7 }
    );
    c.y += 3;
    need(c, 22);
    var S1 = [["Total taxable amt", e.taxable]].concat(
        e.intra
          ? [
              ["CGST amt", e.cgst],
              ["SGST amt", e.sgst]
            ]
          : [["IGST amt", e.igst]],
        [["Other amt", e.other]]
      ),
      cw = CW / S1.length;
    S1.forEach(function (r, n) {
      labelCell(d, MX + n * cw, c.y, cw, 6, r[0].toUpperCase());
      valCell(d, MX + n * cw, c.y + 6, cw, 7, (r[1] < 0 ? "(-) " : "") + m2(Math.abs(r[1])), { size: 9.5, bold: true });
    });
    c.y += 13;
    rect(d, MX, c.y, CW, 8.4, RED, null);
    txt(d, "TOTAL INVOICE AMOUNT (Rs.)", MX + 2, c.y + 5.7, { size: 9.4, bold: true, color: [255, 255, 255] });
    txt(d, m2(e.total), MX + CW - 2, c.y + 5.7, { size: 11, bold: true, color: [255, 255, 255], align: "right" });
    c.y += 12;
    need(c, 20);
    secHead(c, "4. TRANSPORTATION DETAILS");
    s = c.y;
    a1 = pairs(
      [
        ["Transporter ID", e.tid],
        ["Name", e.tname]
      ],
      MX + 1,
      CW * 0.6,
      26
    );
    a2 = pairs(
      [
        ["Doc No.", e.tdoc],
        ["Date", dmy(e.tdate)]
      ],
      MX + 1 + CW * 0.6,
      CW * 0.4,
      18
    );
    c.y = Math.max(s, a1, a2) + 2;
    need(c, 16);
    secHead(c, "5. VEHICLE DETAILS");
    s = c.y;
    a1 = pairs([["Vehicle No.", e.vehicle]], MX + 1, col, 22);
    a2 = pairs([["From", e.vehFrom]], MX + 1 + col, col, 14);
    a3 = pairs([["CEWB No.", e.cewb]], MX + 1 + 2 * col, col, 20);
    c.y = Math.max(s, a1, a2, a3) + 3;
    var sy = hasSign(e) ? 26 : 17;
    need(c, sy + 9);
    txt(d, "For " + b.name, MX + CW - 2, c.y + 4, { size: 9.5, bold: true, align: "right" });
    putSign(d, e, MX + CW, c.y + sy);
    d.setDrawColor(0, 0, 0);
    d.setLineWidth(0.3);
    d.line(MX + CW - 70, c.y + sy, MX + CW, c.y + sy);
    txt(d, "Authorised Signatory", MX + CW - 2, c.y + sy + 5, { size: 9, bold: true, align: "right" });
    c.y += sy + 7;
    footers(
      c,
      ok
        ? "Made from the invoice and the official e-way bill. The record on the government site decides."
        : "Not valid as an e-way bill. The official number has not been entered."
    );
    return c;
  }

  /* ===== Credit notes: they lower an invoice that is already sent ===== */
  function creditName(c) {
    return "CREDIT NOTE " + (c.no || "") + " " + (c.custName || "");
  }
  /* number and date of the invoice as they are now */
  function creditBill(c) {
    var i = byId(S.invoices, c.invoiceId);
    return { i: i, no: i ? i.no : c.invoiceNo || "", date: i ? i.date : c.invoiceDate || "" };
  }
  function newCredit() {
    pickDoc(
      "Credit note for which invoice?",
      "Its customer and items are copied. You then set what is credited.",
      S.invoices.filter(function (i) {
        return isBill(i) && payInfo(i).g > 0.5;
      }),
      "",
      function (i) {
        creditSheet(null, i);
      }
    );
  }
  /* what is left of the lines of a document after other papers were made for it.
   Challans are compared by item. Credit notes also by price, because the same item can stand on an invoice at two prices. */
  function restOf(lines, papers, byPrice) {
    var used = {},
      key = function (l) {
        return (l.itemId || custKey(l.desc)) + (byPrice ? "|" + num(l.rate) : "");
      };
    papers.forEach(function (p) {
      (p.items || []).forEach(function (l) {
        used[key(l)] = r2((used[key(l)] || 0) + num(l.qty));
      });
    });
    return (lines || [])
      .map(function (l) {
        var k = key(l),
          q = num(l.qty),
          t = Math.min(q, used[k] || 0);
        if (t > 0) used[k] = r2(used[k] - t);
        return Object.assign({}, l, { qty: r2(q - t), of: q });
      })
      .filter(function (l) {
        return l.qty > 0;
      });
  }

  function creditSheet(c0, inv) {
    var isNew = !c0,
      b = biz(),
      I = inv || byId(S.invoices, c0.invoiceId),
      others = I
        ? creditsOf(I.id).filter(function (c) {
            return isNew || c.id !== c0.id;
          })
        : [],
      full = I ? grandOf(I) : 0,
      most = r2(
        full -
          others.reduce(function (s, c) {
            return s + grandOf(c);
          }, 0)
      );
    var d = c0
      ? clone(c0)
      : {
          no: nextFor("CREDIT NOTE"),
          date: iso(today()),
          reason: WHYBACK[0],
          back: true,
          gstMode: I.gstMode || "Auto",
          custName: I.custName,
          custAddress: I.custAddress,
          custGstin: I.custGstin,
          custPhone: I.custPhone,
          notes: "",
          items: restOf(flatLines(I.items), others, true)
        };
    var items = (d.items || []).map(function (i) {
        return Object.assign({}, i);
      }),
      touched = !isNew,
      paidBack = null,
      totals = h("div", { class: "totals" }),
      after = h("p", { class: "note" }),
      late = h("p", { class: "note warn", hidden: true }),
      back = h("input", { type: "checkbox", id: "n-back" });
    back.checked = !!d.back;
    var f = {
      no: inp("n-no", "text", d.no),
      date: inp("n-date", "date", d.date, { max: iso(today()) }),
      why: sel(WHYBACK.concat(WHYBACK.indexOf(d.reason) < 0 ? [d.reason] : []), d.reason, "n-why"),
      notes: area("n-notes", d.notes, 2)
    };
    function cur() {
      return { docType: "CREDIT NOTE", gstMode: d.gstMode, custGstin: d.custGstin, items: items };
    }
    function sum() {
      var k = calcInv(cur(), b),
        noTax = !k.tax,
        r = [[noTax ? "Total" : "Taxable value", k.taxable]].concat(
          noTax
            ? []
            : k.intra
              ? [
                  ["CGST", k.cgst],
                  ["SGST", k.sgst]
                ]
              : [["IGST", k.igst]],
          [["Round off", k.round]]
        );
      totals.replaceChildren.apply(
        totals,
        r
          .map(function (x) {
            return h("div", null, h("span", null, x[0]), h("span", { class: "num" }, m2(x[1])));
          })
          .concat([
            h("div", { class: "big" }, h("span", null, "Credit"), h("span", { class: "num" }, "₹ " + m2(k.grand)))
          ])
      );
      after.textContent = I
        ? k.grand > most + 0.5
          ? "This is more than the invoice. At most " + money(most) + " can be credited."
          : "Invoice " +
            I.no +
            ": " +
            money(full) +
            (others.length ? ", less earlier credit notes " + money(full - most) : "") +
            ". After this credit note: " +
            money(most - k.grand) +
            "."
        : "";
      after.classList.toggle("warn", k.grand > most + 0.5);
      var y = I && I.date ? fyOf(I.date.slice(0, 7)) : 0,
        end = y + 1 + "-11-30";
      late.hidden = !y || f.date.value <= end;
      late.textContent = late.hidden
        ? ""
        : "This invoice is from " +
          fyName(y) +
          ". Its credit notes count for GST only up to " +
          longDate(end) +
          ". Ask your CA before you use this one to lower the tax.";
    }
    var tick = signTicks(d, isNew, "n");
    var ed = lineEditor({
      pre: "n",
      items: function () {
        return items;
      },
      priced: true,
      hint: function (it) {
        return [it.of ? "of " + qtyT(it.of) + " on the invoice" : ""];
      },
      changed: function () {
        touched = true;
        sum();
      }
    });
    /* a lower price: one line with an amount instead of the goods */
    f.why.addEventListener("change", function () {
      var price = f.why.value === WHYBACK[2],
        goods = f.why.value === WHYBACK[0] || f.why.value === WHYBACK[1];
      back.checked = goods;
      if (touched || !I) return;
      var g =
        flatLines(I.items).slice().sort(function (a, b) {
          return num(b.qty) * num(b.rate) - num(a.qty) * num(a.rate);
        })[0] || {};
      items = price
        ? [{ desc: "Price reduction on invoice " + (I.no || ""), hsn: "", qty: 1, unit: "", rate: "", gst: num(g.gst) }]
        : restOf(flatLines(I.items), others, true);
      ed.draw();
      sum();
    });
    f.date.addEventListener("input", sum);
    async function save(look) {
      var lines = cleanLines(items),
        no = f.no.value.trim(),
        k = calcInv(cur(), b);
      if (!look && (!no)) {
        toast("Add the credit note number", true);
        return null;
      }
      if (!look && (!lines.length || k.grand <= 0)) {
        toast("Add what is credited, with quantity and price", true);
        return null;
      }
      if (!look && (sameNo("CREDIT NOTE", no, isNew ? null : c0.id))) {
        var nx = nextFor("CREDIT NOTE");
        toast(no + " is already used. Changed to " + nx + ", check it and save again.", true);
        f.no.value = nx;
        return null;
      }
      if (!look && (!f.date.value || f.date.value > iso(today()) || (I && I.date && f.date.value < I.date))) {
        toast("The date must be between the invoice date and today", true);
        return null;
      }
      if (!look && (I && k.grand > most + 0.5)) {
        toast("More than the invoice. At most " + money(most) + " can be credited.", true);
        return null;
      }
      var id = isNew ? newId("creditnotes") : c0.id,
        x = creditBill(isNew ? { invoiceId: I.id } : c0),
        rec = Object.assign(isNew ? { by: who(), created: stamp() } : bare(byId(S.creditnotes, id) || c0), {
          docType: "CREDIT NOTE",
          no: no,
          date: f.date.value,
          invoiceId: I ? I.id : d.invoiceId || null,
          invoiceNo: x.no,
          invoiceDate: x.date,
          invoiceType: I ? I.docType || "TAX INVOICE" : d.invoiceType || "",
          reason: f.why.value,
          back: back.checked,
          gstMode: d.gstMode || "Auto",
          custName: d.custName || "",
          custAddress: d.custAddress || "",
          custGstin: d.custGstin || "",
          custPhone: d.custPhone || "",
          notes: f.notes.value.trim(),
          esign: tick.get().esign,
          seal: tick.get().seal,
          items: lines
        });
      if (look) return Object.assign(isNew ? {} : { id: id }, rec);
      var ok = await write(
        function () {
          return db.collection("creditnotes").doc(id).set(rec);
        },
        "Credit note " + no + " saved"
      );
      if (!ok) return null;
      window.JF_SYNC.queuePdf("creditnotes/" + id);
      if (I) {
        var p = payInfo(I);
        if (p.over) paidBack = I;
      }
      return Object.assign({ id: id }, rec);
    }
    /* the customer paid more than the invoice now comes to: ask about paying it back */
    function ask() {
      if (paidBack) refundSheet(null, byId(S.invoices, paidBack.id) || paidBack);
    }
    sum();
    var s = openSheet(
      isNew ? "New credit note" : "Credit note " + (d.no || ""),
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "note" },
          I
            ? "For " +
                DOCNAME[I.docType || "TAX INVOICE"].toLowerCase() +
                " " +
                (I.no || "") +
                " of " +
                (I.custName || "the customer") +
                ", " +
                longDate(I.date || iso(today()))
            : "The invoice " + (d.invoiceNo || "") + " is no longer in the app."
        ),
        h("div", { class: "grid3" }, fld("Number", f.no), fld("Date", f.date), fld("Reason", f.why)),
        late,
        h("h4", null, "What is credited"),
        ed.el,
        h(
          "div",
          { class: "actions" },
          btn("Blank line", "plus", function () {
            items.push(blankItem(items[0] ? items[0].gst : 18));
            touched = true;
            markDirty();
            ed.draw();
            sum();
            ed.focus();
          })
        ),
        h("label", { class: "check" }, back, h("span", null, "The goods came back into my stock")),
        totals,
        after,
        fld("Note printed on the PDF", f.notes),
        tick.el,
        isNew
          ? null
          : h(
              "div",
              { class: "actions" },
              I
                ? btn("Open invoice " + (I.no || ""), "receipt-text", function () {
                    if (top1().dirty) {
                      toast("Save your changes first", true);
                      return;
                    }
                    over(invoiceSheet(byId(S.invoices, I.id) || I), function () {});
                  })
                : null,
              delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("creditnotes").doc(c0.id).delete();
                }, "Credit note deleted. The invoice is back to what it was.");
                if (ok) {
                  window.JF_SYNC.queuePdf("creditnotes/" + c0.id);
                  closeSheet();
                }
              })
            )
      ),
      { wide: true, rec: c0 && c0.id && !isNew ? "creditnotes/" + c0.id : null, foot: [saveBtn("creditnotes", save, ask)] }
    );
    if (isNew) markDirty();
    return s;
  }

  /* money paid back to a customer. It is kept with the payments, as an amount below zero. */
  function refundSheet(r0, inv) {
    var isNew = !r0,
      I = inv || (r0 && byId(S.invoices, r0.invoiceId)),
      p = I ? payInfo(I) : null,
      d = r0 || {},
      f = {
        amt: inp("rf-amt", "number", isNew ? (p && p.over) || "" : -num(d.amount), {
          inputmode: "decimal",
          min: "0",
          step: "any",
          class: "huge",
          placeholder: "0"
        }),
        date: inp("rf-date", "date", d.date || iso(today()), { max: iso(today()) }),
        mode: sel(MODES, d.mode || "Bank transfer", "rf-mode"),
        note: inp("rf-note", "text", d.note, { placeholder: "Optional" })
      };
    async function save() {
      var a = r2(num(f.amt.value));
      if (a <= 0) {
        toast("Type the amount you paid back", true);
        f.amt.focus();
        return;
      }
      if (!f.date.value || f.date.value > iso(today())) {
        toast("Pick today or an earlier date", true);
        return;
      }
      var ok = await write(function () {
        return db
          .collection("receipts")
          .doc(isNew ? newId("receipts") : r0.id)
          .set({
            kind: "refund",
            date: f.date.value,
            amount: -a,
            from: I ? I.custName || "" : d.from || "",
            mode: f.mode.value,
            note: f.note.value.trim(),
            invoiceId: I ? I.id : d.invoiceId || null,
            invoiceNo: I ? I.no || "" : d.invoiceNo || "",
            by: d.by || who(),
            created: d.created || stamp()
          });
      }, "Saved. It is taken off your cash inflow.");
      if (ok) closeSheet();
    }
    return openSheet(
      isNew ? "Pay back to the customer" : "Money paid back",
      h(
        "div",
        { class: "stack" },
        isNew && p && p.over
          ? h(
              "p",
              { class: "note" },
              (I.custName || "The customer") +
                " has paid " +
                money(p.over) +
                " more than invoice " +
                (I.no || "") +
                " now comes to. Save it here when you pay it back. If you keep it for the next invoice, just close this."
            )
          : null,
        fld("Amount paid back (₹)", f.amt),
        h("div", { class: "grid2" }, fld("Date", f.date), fld("How it was paid", f.mode)),
        fld("Note", f.note)
      ),
      {
        rec: r0 && r0.id && !isNew ? "receipts/" + r0.id : null, foot: [
          btn("Save", null, save, "primary grow"),
          isNew
            ? null
            : delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("receipts").doc(r0.id).delete();
                }, "Entry deleted");
                if (ok) closeSheet();
              })
        ]
      }
    );
  }

  /* ===== Delivery challans: the goods on their way, to be signed by the customer ===== */
  function challanName(c) {
    return "DELIVERY CHALLAN " + (c.no || "") + " " + (c.custName || "");
  }
  function challanSums(c) {
    return calcInv({ items: c.items, gstMode: c.gstMode, custGstin: c.custGstin }, biz());
  }
  function challanState(c) {
    return c.kind && c.kind !== "Supply"
      ? c.returned
        ? ["Came back " + fmtDate(c.returned), "ok"]
        : ["With the customer", "warn"]
      : challanBill(c)
        ? ["Invoiced", "ok"]
        : ["No invoice yet", "warn"];
  }
  /* only goods travel with a challan, no services */
  function goodsOf(lines) {
    return (lines || [])
      .filter(function (l) {
        var i = l.sec ? null : itemIndex().of(l);
        return !l.sec && (!i || forStock(i));
      })
      .map(function (l) {
        if (l.erate === undefined) return l;
        var x = Object.assign({}, l);
        delete x.erate;
        return x;
      });
  }
  function challanSheet(c0, o) {
    o = o || {};
    var isNew = !c0,
      b = biz(),
      from = o.from || null,
      fromBill = from && isBill(from),
      d = c0
        ? clone(c0)
        : {
            no: nextFor("DELIVERY CHALLAN"),
            date: iso(today()),
            kind: "Supply",
            copies: 3,
            priced: !fromBill,
            gstMode: "Auto",
            items: []
          };
    if (o.start) Object.assign(d, o.start);
    if (from) {
      var left = restOf(goodsOf(from.items), challansOf(from));
      Object.assign(d, {
        custName: from.custName,
        custAddress: from.custAddress,
        custGstin: from.custGstin,
        custPhone: from.custPhone,
        po: from.po || "",
        gstMode: from.gstMode || "Auto",
        items: left
      });
      if (fromBill) {
        d.invoiceId = from.id;
        d.invoiceNo = from.no;
      } else if (from.docType === "QUOTATION") {
        d.quoteId = from.id;
        d.quoteNo = from.no;
      }
    }
    var items = (d.items || []).map(function (i) {
        return Object.assign({ rate: "", gst: 18 }, i);
      }),
      totals = h("div", { class: "stack" }),
      link = h("div", { class: "stack" }),
      backF = null,
      priced = h("input", { type: "checkbox", id: "d-priced" });
    priced.checked = !!d.priced;
    var f = {
      no: inp("d-no", "text", d.no),
      date: inp("d-date", "date", d.date),
      kind: sel(DCKINDS, d.kind || "Supply", "d-kind"),
      name: inp("d-cname", "text", d.custName),
      phone: inp("d-cphone", "text", d.custPhone),
      addr: area("d-caddr", d.custAddress, 2),
      gstin: inp("d-cgstin", "text", d.custGstin, { autocapitalize: "characters" }),
      site: area("d-site", d.site, 2),
      veh: inp("d-veh", "text", d.vehicle, { autocapitalize: "characters" }),
      carry: inp("d-carry", "text", d.carrier, { placeholder: "Name or transport company" }),
      po: inp("d-po", "text", d.po),
      notes: area("d-notes", d.notes, 2),
      copies: sel(
        [
          ["3", "Three: customer, transporter, office"],
          ["1", "One, for the customer"]
        ],
        String(d.copies || 3),
        "d-copies"
      ),
      ret: inp("d-ret", "date", d.returned, { max: iso(today()) })
    };
    var tick = signTicks(d, isNew, "d");
    var ed = lineEditor({
      pre: "d",
      items: function () {
        return items;
      },
      priced: function () {
        return priced.checked;
      },
      what: "What is sent",
      hint: function (it) {
        return [
          it.of ? "of " + qtyT(it.of) + " on " + (from ? from.no : "the invoice") : "",
          isNew && !d.invoiceId ? stockHint(it, true) : inStock(it)
        ];
      },
      changed: sum
    });
    function sum() {
      if (!priced.checked) {
        totals.replaceChildren();
        return;
      }
      var k = calcInv({ items: items, gstMode: d.gstMode, custGstin: f.gstin.value }, b),
        r = [["Value of the goods", k.taxable]].concat(
          !k.tax
            ? []
            : k.intra
              ? [
                  ["CGST", k.cgst],
                  ["SGST", k.sgst]
                ]
              : [["IGST", k.igst]],
          [["Round off", k.round]]
        );
      totals.replaceChildren(
        h(
          "div",
          { class: "totals" },
          r.map(function (x) {
            return h("div", null, h("span", null, x[0]), h("span", { class: "num" }, m2(x[1])));
          }),
          h("div", { class: "big" }, h("span", null, "Total"), h("span", { class: "num" }, "₹ " + m2(k.grand)))
        ),
        k.grand > 50000
          ? h(
              "p",
              { class: "note" },
              "Goods worth more than ₹50,000 usually need an e-way bill as well. Ask your CA if you are not sure."
            )
          : ""
      );
    }
    function drawLink() {
      var i = d.invoiceId ? byId(S.invoices, d.invoiceId) : null,
        q = !i && d.quoteId ? byId(S.invoices, d.quoteId) : null,
        x = i || q;
      link.replaceChildren(
        x
          ? h(
              "ul",
              { class: "flist" },
              h(
                "li",
                { class: "two" },
                h(
                  "button",
                  {
                    type: "button",
                    onclick: function () {
                      if (top1().dirty) {
                        toast("Save your changes first", true);
                        return;
                      }
                      invoiceSheet(x);
                    }
                  },
                  ic(i ? "receipt-text" : "file-text"),
                  h(
                    "span",
                    { class: "grow" },
                    h("b", null, DOCNAME[x.docType || "TAX INVOICE"] + " " + (x.no || "")),
                    h("small", null, [x.custName, fmtDate(x.date)].filter(Boolean).join(" · "))
                  ),
                  ic("chevron-right")
                ),
                btn(
                  "Unlink",
                  null,
                  function () {
                    d.invoiceId = null;
                    d.invoiceNo = "";
                    d.quoteId = null;
                    d.quoteNo = "";
                    markDirty();
                    drawLink();
                  },
                  "small"
                )
              )
            )
          : h(
              "div",
              { class: "actions" },
              btn(
                "Link an invoice or quotation",
                "link",
                function () {
                  pickDoc(
                    "Link this challan",
                    "The invoice and its challans are one delivery, so the stock goes down only once.",
                    S.invoices.filter(function (i) {
                      return isBill(i) || i.docType === "QUOTATION";
                    }),
                    f.name.value,
                    function (i) {
                      if (isBill(i)) {
                        d.invoiceId = i.id;
                        d.invoiceNo = i.no;
                      } else {
                        d.quoteId = i.id;
                        d.quoteNo = i.no;
                      }
                      markDirty();
                      drawLink();
                    }
                  );
                },
                "small"
              )
            )
      );
    }
    function lay() {
      var s = f.kind.value === "Supply";
      backF.hidden = s || isNew;
      link.hidden = !s;
    }
    priced.addEventListener("change", function () {
      ed.draw();
      sum();
    });
    f.kind.addEventListener("change", lay);
    f.gstin.addEventListener("input", sum);
    async function save(look) {
      var show = priced.checked,
        lines = cleanLines(
          items.filter(function (i) {
            return show || (i.desc || "").trim();
          })
        ),
        no = f.no.value.trim();
      if (!look && (!no)) {
        toast("Add the challan number", true);
        return null;
      }
      if (!look && (!f.name.value.trim())) {
        toast("Add the customer name", true);
        f.name.focus();
        return null;
      }
      if (!look && (
        !lines.length ||
        lines.some(function (l) {
          return !l.qty;
        })
      )) {
        toast(lines.length ? "Add the quantity of each item" : "Add what is sent", true);
        return null;
      }
      if (!look && (sameNo("DELIVERY CHALLAN", no, isNew ? null : c0.id))) {
        var nx = nextFor("DELIVERY CHALLAN");
        toast(no + " is already used. Changed to " + nx + ", check it and save again.", true);
        f.no.value = nx;
        return null;
      }
      var id = isNew ? newId("challans") : c0.id,
        supply = f.kind.value === "Supply",
        ret = supply ? null : f.ret.value || null,
        rec = Object.assign(isNew ? { by: who(), created: stamp() } : bare(byId(S.challans, id) || c0), {
          no: no,
          date: f.date.value || iso(today()),
          kind: f.kind.value,
          copies: num(f.copies.value),
          priced: show,
          gstMode: d.gstMode || "Auto",
          custName: f.name.value.trim(),
          custPhone: f.phone.value.trim(),
          custAddress: f.addr.value.trim(),
          custGstin: f.gstin.value.trim().toUpperCase(),
          site: f.site.value.trim(),
          vehicle: f.veh.value.trim().toUpperCase(),
          carrier: f.carry.value.trim(),
          po: f.po.value.trim(),
          notes: f.notes.value.trim(),
          esign: tick.get().esign,
          seal: tick.get().seal,
          items: lines,
          returned: ret,
          invoiceId: supply ? d.invoiceId || null : null,
          invoiceNo: supply ? d.invoiceNo || "" : "",
          quoteId: supply ? d.quoteId || null : null,
          quoteNo: supply ? d.quoteNo || "" : ""
        });
      if (look) return Object.assign(isNew ? {} : { id: id }, rec);
      rec.backAt = ret ? (c0 && c0.returned === ret && c0.backAt) || stamp() : null;
      var ok = await write(
        function () {
          return db.collection("challans").doc(id).set(rec);
        },
        "Challan " + no + " saved"
      );
      if (!ok) return null;
      window.JF_SYNC.queuePdf("challans/" + id);
      if (o.saved) o.saved(id);
      return Object.assign({ id: id }, rec);
    }
    var cp = custPicker(function (c) {
      f.name.value = c.name || "";
      f.addr.value = c.address || "";
      f.gstin.value = c.gstin || "";
      f.phone.value = c.phone || "";
      sum();
    });
    backF = fld("Goods came back on", f.ret, "They are added to your stock again on this day.");
    lay();
    drawLink();
    sum();
    var s = openSheet(
      isNew ? "New delivery challan" : "Delivery challan " + (d.no || ""),
      h(
        "div",
        { class: "stack" },
        from && !d.items.length
          ? h(
              "p",
              { class: "note" },
              "Everything on " + (from.no || "this document") + " is on a challan already. Add what you send now."
            )
          : null,
        h("div", { class: "grid3" }, fld("Number", f.no), fld("Date", f.date), fld("Sent for", f.kind)),
        backF,
        link,
        h("h4", null, "Customer"),
        from ? null : cp,
        h(
          "div",
          { class: "grid2 one" },
          fld("Customer name", f.name),
          fld("Phone", f.phone),
          fld("Address", f.addr),
          fld("Deliver to (only if it is another address)", f.site),
          fld("Customer GSTIN", f.gstin),
          fld("Customer PO no.", f.po)
        ),
        h("h4", null, "Goods"),
        ed.el,
        h(
          "div",
          { class: "actions" },
          btn(
            "Pick from my list",
            "package",
            function () {
              pickItems(
                items.map(function (i) {
                  return i.itemId;
                }),
                false,
                function (l) {
                  items = items
                    .filter(function (i) {
                      return (i.desc || "").trim();
                    })
                    .concat(l);
                  markDirty();
                  ed.draw();
                  sum();
                },
                { mode: "count" }
              );
            },
            "dark"
          ),
          btn("Blank line", "plus", function () {
            items.push(blankItem(18));
            markDirty();
            ed.draw();
            ed.focus();
          })
        ),
        h(
          "label",
          { class: "check" },
          priced,
          h("span", null, "Print prices and GST. GST rules ask for them when no invoice travels with the goods.")
        ),
        totals,
        h("div", { class: "grid2" }, fld("Vehicle number", f.veh), fld("Taken by", f.carry)),
        h("div", { class: "grid2 one" }, fld("Copies in the PDF", f.copies), fld("Note printed on the PDF", f.notes)),
        tick.el,
        isNew
          ? null
          : h(
              "div",
              { class: "actions" },
              f.kind.value === "Supply" && !challanBill(d)
                ? btn(
                    "Make invoice",
                    "arrow-right",
                    function () {
                      if (top1().dirty) {
                        toast("Save your changes first", true);
                        return;
                      }
                      billChallan(byId(S.challans, c0.id) || c0, true);
                    },
                    "dark"
                  )
                : null,
              delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("challans").doc(c0.id).delete();
                }, "Challan deleted");
                if (ok) {
                  window.JF_SYNC.queuePdf("challans/" + c0.id);
                  closeSheet();
                }
              })
            )
      ),
      { wide: true, rec: c0 && c0.id && !isNew ? "challans/" + c0.id : null, foot: [saveBtn("challans", save)] }
    );
    if (isNew && from) markDirty();
    return s;
  }
  /* an invoice for goods that were sent with a challan */
  function billChallan(c, swap) {
    var q = c.quoteId ? byId(S.invoices, c.quoteId) : null,
      price = function (l) {
        var i = itemIndex().of(l),
          ql =
            q &&
            (q.items || []).filter(function (x) {
              return custKey(x.desc) === custKey(l.desc);
            })[0];
        return num(l.rate) || (ql ? num(ql.rate) : i && hasPrice(i) ? num(i.rate) : "");
      };
    return invoiceSheet(null, {
      swap: swap,
      start: Object.assign(
        {
          custName: c.custName,
          custAddress: c.custAddress,
          custGstin: c.custGstin,
          custPhone: c.custPhone,
          po: c.po,
          gstMode: c.gstMode || "Auto",
          items: (c.items || []).map(function (l) {
            return Object.assign({}, l, { rate: price(l) });
          })
        },
        q ? { fromQuote: { id: q.id, no: q.no || "", type: q.docType } } : {}
      ),
      told: "For the goods of challan " + (c.no || "") + ". The two are linked, so the stock goes down only once.",
      after: function (id, rec) {
        return isBill(rec)
          ? [{ path: "challans/" + c.id, d: bare(byId(S.challans, c.id) || c, { invoiceId: id, invoiceNo: rec.no }) }]
          : [];
      }
    });
  }

  /* ===== PDF: delivery challan ===== */
  function pdfChallan(ch) {
    var b = biz(),
      k = challanSums(ch),
      c = newPdf(),
      d = c.d,
      show = ch.priced && k.taxable > 0,
      copies = num(ch.copies) === 1 ? [DCCOPIES[0]] : DCCOPIES,
      bill = challanBill(ch);
    copies.forEach(function (copy, n) {
      if (n) {
        d.addPage();
        frame(d);
        c.y = 15;
      }
      letterhead(c, b, "DELIVERY CHALLAN", copy);
      var lw = 100,
        rw = CW - lw,
        rows = [
          ["Challan No", ch.no],
          ["Challan Date", dmy(ch.date)],
          ["Sent for", ch.kind || "Supply"]
        ];
      if (bill || ch.invoiceNo) rows.push(["Invoice No", bill ? bill.no : ch.invoiceNo]);
      else if (ch.quoteNo) rows.push(["Quotation No", ch.quoteNo]);
      rows.push(["Customer PO No.", ch.po], ["Vehicle No", ch.vehicle], ["Taken By", ch.carrier]);
      var cl = [],
        add = function (t, o) {
          wrap(d, t, lw - 4, o).forEach(function (l) {
            if (l.trim()) cl.push([l, o]);
          });
        };
      add(ch.custName || "", { size: 10, bold: true });
      add(ch.custAddress || "", { size: 8.8 });
      if (ch.site) add("Deliver to : " + ch.site, { size: 8.8, bold: true });
      if (ch.custGstin) add("GSTIN : " + ch.custGstin, { size: 8.8, bold: true });
      var pos = stateOf(ch.custGstin) || stateOf(b.gstin);
      if (pos) add("Place of Supply : " + pos, { size: 8.8 });
      if (ch.custPhone) add("Phone : " + ch.custPhone, { size: 8.8 });
      var H = Math.max(
          rows.length * 6.2,
          cl.reduce(function (t, l) {
            return t + lh(l[1].size);
          }, 0) + 9
        ),
        yy = c.y + 7.5,
        rh = H / rows.length;
      rect(d, MX, c.y, lw, 6, GREY, LINEC);
      txt(d, "DELIVER TO (CONSIGNEE)", MX + 2, c.y + 4.2, { size: 8.2, bold: true, color: MUT });
      rect(d, MX, c.y + 6, lw, H - 6, null, LINEC);
      cl.forEach(function (l) {
        txt(d, l[0], MX + 2, yy + lh(l[1].size) * 0.78, l[1]);
        yy += lh(l[1].size);
      });
      rows.forEach(function (r, i) {
        var ry = c.y + i * rh;
        labelCell(d, MX + lw, ry, 38, rh, r[0].toUpperCase());
        valCell(d, MX + lw + 38, ry, rw - 38, rh, r[1] || "", { bold: true, size: 9 });
      });
      c.y += H + 4;
      var L = (ch.items || []).filter(function (i) {
        return (i.desc || "").trim();
      });
      if (show) {
        table(
          c,
          [
            { w: 11, a: "c" },
            { w: 68 },
            { w: 19, a: "c" },
            { w: 13, a: "r" },
            { w: 13, a: "c" },
            { w: 21, a: "r" },
            { w: 13, a: "r" },
            { w: 21.6, a: "r" }
          ],
          ["S.No", "Description of Goods", "HSN", "Qty", "Unit", "Rate (Rs.)", "GST %", "Value (Rs.)"],
          L.map(function (i, n) {
            return [
              String(n + 1),
              i.desc,
              i.hsn || "",
              String(num(i.qty) || ""),
              i.unit || "",
              m2(num(i.rate)),
              num(i.gst) + "%",
              m2(r2(num(i.qty) * num(i.rate)))
            ];
          }),
          { minH: 7 }
        );
        var tr = [["Value of goods", k.taxable]].concat(
          !k.tax
            ? []
            : k.intra
              ? [
                  ["CGST", k.cgst],
                  ["SGST", k.sgst]
                ]
              : [["IGST", k.igst]],
          [["Round off", k.round]]
        );
        need(c, tr.length * 6.2 + 10);
        tr.forEach(function (r) {
          valCell(d, MX + 100, c.y, 50, 6.2, r[0], { size: 9 });
          valCell(d, MX + 150, c.y, CW - 150, 6.2, m2(r[1]), { size: 9, bold: true });
          c.y += 6.2;
        });
        rect(d, MX + 100, c.y, CW - 100, 8, RED, null);
        txt(d, "TOTAL VALUE (Rs.)", MX + 102, c.y + 5.4, { size: 9.2, bold: true, color: [255, 255, 255] });
        txt(d, m2(k.grand), MX + CW - 2, c.y + 5.4, { size: 10.5, bold: true, color: [255, 255, 255], align: "right" });
        c.y += 8;
      } else
        table(
          c,
          [{ w: 13, a: "c" }, { w: 101.6 }, { w: 25, a: "c" }, { w: 20, a: "r" }, { w: 20, a: "c" }],
          ["S.No", "Description of Goods", "HSN", "Qty", "Unit"],
          L.map(function (i, n) {
            return [String(n + 1), i.desc, i.hsn || "", String(num(i.qty) || ""), i.unit || ""];
          }),
          { minH: 7 }
        );
      c.y += 4;
      if (ch.notes) {
        need(c, 16);
        secHead(c, "NOTES");
        String(ch.notes)
          .split("\n")
          .forEach(function (l) {
            if (l.trim()) para(c, l.trim(), { size: 9 });
          });
        c.y += 3;
      }
      need(c, 46);
      var y = c.y;
      putSign(d, ch, MX + CW, y + 34, 66);
      rect(d, MX, y, 98, 6, GREY, LINEC);
      txt(d, "RECEIVED IN GOOD CONDITION", MX + 2, y + 4.2, { size: 8.2, bold: true, color: MUT });
      rect(d, MX, y + 6, 98, 34, null, LINEC);
      ["Name :", "Date and time :", "Signature & seal :"].forEach(function (t, i) {
        txt(d, t, MX + 3, y + 13.5 + i * 10, { size: 9 });
      });
      d.setDrawColor(0, 0, 0);
      d.setLineWidth(0.2);
      [0, 1, 2].forEach(function (i) {
        d.line(MX + 33, y + 14 + i * 10, MX + 94, y + 14 + i * 10);
      });
      txt(d, "For " + b.name, MX + CW - 2, y + 8, { size: 9.5, bold: true, align: "right" });
      d.line(MX + CW - 66, y + 34, MX + CW, y + 34);
      txt(d, "Authorised Signatory", MX + CW - 2, y + 39, { size: 9, bold: true, align: "right" });
      c.y = y + 42;
    });
    footers(c, "Delivery challan. This is not a tax invoice.");
    return c;
  }

  /* ===== Excel: delivery challan ===== */
  function xlsChallan(ch) {
    var b = biz(),
      k = challanSums(ch),
      show = ch.priced && k.taxable > 0,
      guest = window.JF_SYNC.state().guest,
      g = xgrid(("Challan " + (ch.no || "")).trim(), [6, 44, 13, 12, 12, 14, 12, 17]),
      r,
      bill = challanBill(ch);
    g.logo = true;
    g.put(1, 2, b.name, "co", 7);
    g.high[1] = 30;
    g.put(2, 2, b.tagline, "cob", 7);
    g.put(3, 2, b.address, "cot", 7);
    g.put(4, 2, "Ph: " + b.phone + "   |   Email: " + b.email, "cot", 7);
    g.put(5, 2, "Web: " + b.web + "   |   GSTIN: " + b.gstin, "cob", 7);
    g.put(7, 0, (guest ? "SAMPLE " : "") + "DELIVERY CHALLAN", "band", 7);
    g.high[7] = 27;
    var R = [
        ["Challan No", ch.no || "", "vb"],
        ["Challan Date", xdate(ch.date), "db"],
        ["Sent for", ch.kind || "Supply", "vb"],
        [
          bill || ch.invoiceNo || !ch.quoteNo ? "Invoice No" : "Quotation No",
          bill ? bill.no : ch.invoiceNo || ch.quoteNo || "",
          "vb"
        ],
        ["Customer PO No.", ch.po || "", "vb"],
        ["Vehicle No", ch.vehicle || "", "vb"],
        ["Taken By", ch.carrier || "", "vb"]
      ],
      n = R.length,
      pos = stateOf(ch.custGstin) || stateOf(b.gstin),
      left = [
        ch.custAddress,
        ch.site ? "Deliver to : " + ch.site : "",
        ch.custGstin ? "GSTIN : " + ch.custGstin : "",
        pos ? "Place of Supply : " + pos : "",
        ch.custPhone ? "Phone : " + ch.custPhone : ""
      ]
        .filter(Boolean)
        .join("\n");
    g.put(9, 0, "DELIVER TO (CONSIGNEE)", "lab", 4);
    g.put(10, 0, ch.custName || "", "vb", 4);
    g.put(11, 0, left, "t", 4, 8 + n);
    R.forEach(function (x, i) {
      g.put(9 + i, 5, x[0].toUpperCase(), "lab", 6);
      g.put(9 + i, 7, x[1], x[2]);
      g.high[9 + i] = Math.max(18, i > 1 ? xhigh(left, 82) / (n - 2) : 0);
    });
    r = 10 + n;
    (show
      ? ["S.No", "Description of Goods", "HSN", "Qty", "Unit", "Rate (Rs.)", "GST %", "Value (Rs.)"]
      : ["S.No", "Description of Goods", "HSN", "Qty", "Unit"]
    ).forEach(function (t, i) {
      g.put(r, i, t, "red");
    });
    if (!show) g.put(r, 5, "", "red", 7);
    g.high[r] = 21;
    var a = r + 1;
    (ch.items || [])
      .filter(function (i) {
        return (i.desc || "").trim();
      })
      .forEach(function (i, x) {
        r++;
        g.put(r, 0, x + 1, "c");
        g.put(r, 1, i.desc, "t");
        g.put(r, 2, i.hsn || "", "c");
        g.put(r, 3, num(i.qty) || "", "q");
        g.put(r, 4, i.unit || "", "c");
        if (show) {
          g.put(r, 5, num(i.rate), "n");
          g.put(r, 6, num(i.gst), "p");
          g.put(r, 7, { f: "ROUND(D" + r + "*F" + r + ",2)", v: r2(num(i.qty) * num(i.rate)) }, "n");
        } else g.put(r, 5, "", "t", 7);
      });
    if (show) {
      var z = r,
        s0 = r + 2,
        T = [["Value of goods", { f: "SUM(H" + a + ":H" + z + ")", v: k.taxable }]].concat(
          !k.tax
            ? []
            : k.intra
              ? [
                  ["CGST", k.cgst],
                  ["SGST", k.sgst]
                ]
              : [["IGST", k.igst]],
          [["Round off", k.round]]
        );
      T.forEach(function (x, i) {
        g.put(s0 + i, 5, x[0], "tb", 6);
        g.put(s0 + i, 7, x[1], "nb");
      });
      r = s0 + T.length;
      g.put(r, 5, "TOTAL VALUE (Rs.)", "grand", 6);
      g.put(r, 7, { f: "SUM(H" + s0 + ":H" + (r - 1) + ")", v: k.grand }, "grandn");
      g.high[r] = 23;
    }
    if (ch.notes) {
      r += 2;
      g.put(r, 0, "NOTES", "sec", 7);
      r++;
      g.put(r, 0, ch.notes, "wrap", 7);
      g.high[r] = xhigh(ch.notes, 125);
    }
    r += 2;
    g.put(r, 0, "RECEIVED IN GOOD CONDITION", "lab", 3);
    ["Name", "Date and time", "Signature & seal"].forEach(function (t, i) {
      g.put(r + 1 + i, 0, t + " :", "t", 1);
      g.put(r + 1 + i, 2, "", "t", 3);
      g.high[r + 1 + i] = 22;
    });
    g.put(r, 5, "For " + b.name, "right", 7);
    g.put(r + 3, 5, "Authorised Signatory", "right", 7);
    g.put(
      r + 5,
      0,
      guest ? "Sample for checking. Not a real document." : "Delivery challan. This is not a tax invoice.",
      "smallc",
      7
    );
    return [g];
  }

  /* ==========================================================
   PART 19. SAVE AND SEND
   The Save button with its menu, saving on this phone or computer, sending by mail and WhatsApp
   ========================================================== */
  /* ===== papers: every kind of document, with its name, its PDF and its Excel file =====
   The Save button, sending, the Mail page, the Files page and the copies in Google Drive all look here. */
  var PAPER = {
    invoices: {
      name: pdfName,
      pdf: pdfInvoice,
      xls: xlsInvoice,
      label: function (r) {
        return DOCNAME[r.docType || "TAX INVOICE"] + " " + (r.no || "");
      },
      dir: function (r) {
        return (
          {
            QUOTATION: "Quotations",
            "PROFORMA INVOICE": "Proforma invoices",
            "BILL OF SUPPLY": "Bills of supply"
          }[r.docType] || "Invoices"
        );
      }
    },
    versions: {
      name: versionName,
      pdf: function (v) {
        return pdfInvoice(versionRec(v));
      },
      label: function (v) {
        return DOCNAME[v.rec.docType || "TAX INVOICE"] + " " + (v.no || "") + " version " + v.n;
      },
      dir: function () {
        return "Older versions";
      }
    },
    eways: {
      name: ewayName,
      pdf: pdfEway,
      label: function (r) {
        return "E-way challan " + (r.no || "");
      },
      dir: function () {
        return "E-way challans";
      }
    },
    creditnotes: {
      name: creditName,
      pdf: pdfInvoice,
      xls: xlsInvoice,
      label: function (r) {
        return "Credit note " + (r.no || "");
      },
      dir: function () {
        return "Credit notes";
      }
    },
    challans: {
      name: challanName,
      pdf: pdfChallan,
      xls: xlsChallan,
      label: function (r) {
        return "Delivery challan " + (r.no || "");
      },
      dir: function () {
        return "Challans";
      }
    },
    warranties: {
      name: wName,
      pdf: pdfWarranty,
      label: function (r) {
        return "Warranty certificate " + (r.certNo || "");
      },
      dir: function () {
        return "Warranty";
      }
    },
    visits: {
      name: visitName,
      pdf: pdfVisit,
      label: function (r) {
        return "Service report " + (r.no || "");
      },
      dir: function () {
        return "Visits";
      }
    },
    letters: {
      name: letterName,
      pdf: pdfLetter,
      label: function (r) {
        return "Letter " + (r.no || "");
      },
      dir: function () {
        return "Letters";
      }
    },
    mous: {
      name: mouName,
      pdf: pdfMou,
      label: function () {
        return "MOU";
      },
      dir: function () {
        return "MOU";
      }
    },
    /* the papers of the new tools: orders, payslips, inspection reports and more. desk-tools.js gives them the shape of an invoice */
    work: {
      name: function (r) {
        return (K.T9.by[r.tool].one + " " + (r.no || "") + " " + (K.T9.who(r) || "")).trim();
      },
      pdf: function (r) {
        return K.pdfWork(K.T9.paperOf(r));
      },
      xls: function (r) {
        return K.T9.paperOf(r).items.length ? xlsInvoice(K.T9.paperOf(r)) : [K.T9.sheetOf(r)];
      },
      label: function (r) {
        return K.T9.by[r.tool].one + " " + (r.no || "");
      },
      dir: function (r) {
        return K.T9.by[r.tool].name;
      }
    }
  };
  /* the PDF of one document as a file, with the folder it belongs in */
  function pdfOf(kind, r) {
    return {
      name: safeName(PAPER[kind].name(r)) + ".pdf",
      blob: PAPER[kind].pdf(r).d.output("blob"),
      dir: PAPER[kind].dir(r)
    };
  }

  /* ===== who it goes to ===== */
  function mailsIn(t) {
    var seen = {};
    return (String(t || "").match(/[^\s<>,;:()"'\[\]]+@[^\s<>,;:()"'\[\]]+\.[A-Za-z]{2,}/g) || [])
      .map(function (x) {
        return x.toLowerCase();
      })
      .filter(function (x) {
        return seen[x] ? false : (seen[x] = 1);
      });
  }
  /* name, phone and mail address of the customer of a document. What stands on the document comes first, then the saved customer. */
  function custOf(kind, r) {
    var n = String((kind === "mous" ? (r.fields || {}).p2Name : kind === "letters" ? r.to : kind === "work" ? K.T9.who(r) : r.custName) || "").trim(),
      k = custKey(n),
      c =
        (k &&
          S.customers.filter(function (x) {
            return custKey(x.name) === k;
          })[0]) ||
        null,
      ph = [r.custPhone, r.phone, r.contact, c && c.phone].filter(Boolean);
    return {
      name: n,
      saved: c,
      phone: ph.filter(waNumber)[0] || ph[0] || "",
      mail: mailsIn([r.custEmail, r.email, c && c.email, r.custPhone, r.contact, c && c.phone].join(" "))[0] || ""
    };
  }

  /* ===== the text that goes with a document, for a mail or for WhatsApp ===== */
  function signOff(web) {
    var b = biz();
    return "\n\nThank you\n" + tcase(b.name) + (b.phone ? "\n" + b.phone : "") + (web && b.web ? "\n" + b.web : "");
  }
  function docText(kind, r) {
    var w = custOf(kind, r),
      on = function (d) {
        return d ? " dated " + dayText(d) : "";
      },
      t = "",
      at = "Please find attached ";
    if (kind === "invoices") {
      var g = money(grandOf(r)),
        q = r.docType === "QUOTATION",
        p = q ? null : payInfo(r);
      t = q
        ? at +
          "our quotation " +
          (r.no || "") +
          on(r.date) +
          " for " +
          g +
          "." +
          (r.validTill ? " It is valid until " + dayText(r.validTill) + "." : "") +
          "\n\nMay we go ahead? If you have a question, please tell us."
        : r.docType === "PROFORMA INVOICE"
          ? at +
            "our proforma invoice " +
            (r.no || "") +
            on(r.date) +
            " for " +
            g +
            ". Please arrange the payment, so that we can go ahead."
          : at +
            "our " +
            (r.docType === "BILL OF SUPPLY" ? "bill " : "invoice ") +
            (r.no || "") +
            on(r.date) +
            " for " +
            g +
            "." +
            (p.left > 0.5
              ? (p.paid ? " We received " + money(p.paid) + ", thank you. The balance is " + money(p.left) + "." : "") +
                "\n\nOur bank details for the payment are on it."
              : p.s === "Paid"
                ? " It is paid, thank you."
                : "");
    } else if (kind === "creditnotes")
      t =
        at +
        "our credit note " +
        (r.no || "") +
        on(r.date) +
        " for " +
        money(grandOf(r)) +
        (creditBill(r).no ? ", for invoice " + creditBill(r).no : "") +
        ".";
    else if (kind === "challans")
      t =
        at +
        "the delivery challan " +
        (r.no || "") +
        on(r.date) +
        " for the goods we sent: " +
        whatItems(r.items) +
        ".";
    else if (kind === "eways")
      t =
        at +
        "the e-way challan " +
        (r.no || "") +
        " for invoice " +
        (r.docNo || "") +
        on(r.docDate) +
        (r.ewb ? ". The e-way bill number is " + ewayNo(r) : "") +
        ".";
    else if (kind === "warranties")
      t =
        at +
        "the warranty certificate no. " +
        (r.certNo || "") +
        " for the fire safety equipment we supplied. Please keep it together with the invoice.";
    else if (kind === "visits")
      t =
        at +
        "the service report " +
        (r.no || "") +
        " of our visit on " +
        (r.date ? dayText(r.date) : "") +
        "." +
        (r.next ? " The next visit is planned for " + dayText(r.next) + "." : "");
    else if (kind === "mous")
      t = at + "the Memorandum of Understanding. Please go through it and tell us if anything should change.";
    else if (kind === "work") t = at + PAPER.work.label(r).toLowerCase().replace(/^(\w)/, "our $1") + on(r.date) + ".";
    else if (kind === "letters") t = at + "our letter" + on(r.date) + (r.subject ? " about: " + r.subject : "") + ".";
    return "Dear " + (w.name || "Customer") + ",\n\n" + t + signOff();
  }
  function docSubject(kind, r) {
    return PAPER[kind].label(r).trim() + " from " + tcase(biz().name);
  }

  /* ===== one button, with more ways behind its arrow. rows: icon, title, small text, what a tap does ===== */
  function splitBtn(label, go, rows, name) {
    var open = false,
      main = btn(
        label,
        null,
        function () {
          shut();
          return go();
        },
        "primary main"
      ),
      menu = h("div", { class: "choice menu", hidden: true, role: "group", "aria-label": name }),
      arrow = h(
        "button",
        {
          class: "btn primary arrow",
          type: "button",
          "aria-label": name,
          title: name,
          "aria-expanded": "false",
          onclick: function () {
            if (open) shut();
            else show();
          }
        },
        ic("chevron-up")
      ),
      box = h("div", { class: "split grow" }, main, arrow, menu);
    function shut() {
      if (!open) return;
      open = false;
      menu.hidden = true;
      box.classList.remove("open");
      arrow.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", away, true);
      document.removeEventListener("keydown", esc, true);
    }
    function show() {
      open = true;
      fill(
        menu,
        rows.filter(Boolean).map(function (r) {
          return h(
            "button",
            {
              type: "button",
              onclick: function () {
                shut();
                var x = r[3]();
                if (x && x.then) {
                  main.disabled = arrow.disabled = true;
                  var done = function () {
                    main.disabled = arrow.disabled = false;
                  };
                  x.then(done, done);
                }
              }
            },
            ic(r[0]),
            h(
              "span",
              null,
              h("b", null, r[1]),
              r[2] ? h("small", null, typeof r[2] === "function" ? r[2]() : r[2]) : null
            )
          );
        })
      );
      menu.hidden = false;
      box.classList.add("open");
      arrow.setAttribute("aria-expanded", "true");
      document.addEventListener("pointerdown", away, true);
      document.addEventListener("keydown", esc, true);
    }
    function away(e) {
      if (!box.contains(e.target)) shut();
    }
    function esc(e) {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      e.preventDefault();
      shut();
      arrow.focus();
    }
    return box;
  }

  /* the foot of every document: one Save button and one Share button.
   save gives back the saved record, or nothing when something is missing. then runs after the form is closed. Share saves first, so the paper that goes out is the one that is kept. */
  function saveBtn(kind, save, then) {
    var share = btn("Share", "share", function () {
        return run(true);
      }),
      keep = btn(
        "Save",
        "check",
        function () {
          return run(false);
        },
        "primary"
      );
    async function run(send) {
      share.disabled = keep.disabled = true;
      var r = null;
      try {
        r = await save();
      } finally {
        share.disabled = keep.disabled = false;
      }
      if (!r) return;
      closeSheet(
        send
          ? function () {
              if (then) then();
              shareSheet(kind, byId(S[kind], r.id) || r);
            }
          : then
      );
    }
    /* View shows the paper as it stands in the form. Nothing is saved and nothing is checked. */
    async function look() {
      var r = await save(true);
      if (!r) return null;
      return Object.assign(paperOut(kind, r), {
        share: function () {
          run(true);
        }
      });
    }
    var box = h("div", { class: "saveshare" }, K.viewBtn(look), share, keep);
    box.look9 = look;
    return box;
  }

  /* ===== on this phone or computer =====
   Chrome and Edge on a computer keep the files in a folder that is chosen once. Other browsers put them in Downloads. An iPhone asks where to keep them. */
  var HERE = IOS && !/iPhone|iPod/i.test(navigator.userAgent) ? "this iPad" : PHONE ? "this phone" : "this computer",
    LOCAL = { on: !PHONE && !!window.showDirectoryPicker && !!window.indexedDB, dir: null };
  /* the browser remembers the folder in a small store of its own */
  function kv(run) {
    return new Promise(function (ok, no) {
      var q = indexedDB.open("jfdesk", 1);
      q.onupgradeneeded = function () {
        q.result.createObjectStore("kv");
      };
      q.onerror = function () {
        no(q.error);
      };
      q.onsuccess = function () {
        var d = q.result,
          t = d.transaction("kv", "readwrite"),
          x = run(t.objectStore("kv"));
        t.oncomplete = function () {
          d.close();
          ok(x.result);
        };
        t.onabort = function () {
          d.close();
          no(t.error);
        };
      };
    });
  }
  if (LOCAL.on)
    kv(function (s) {
      return s.get("dir");
    }).then(
      function (d) {
        LOCAL.dir = d || null;
      },
      function () {}
    );
  function hereText(both) {
    var w = both ? "PDF and Excel" : "PDF";
    return LOCAL.on && !window.JF_SYNC.state().guest
      ? LOCAL.dir
        ? w + ", in your folder " + LOCAL.dir.name
        : w + ", in a folder you choose once"
      : IOS
        ? w + ". You choose where"
        : w + ", in Downloads";
  }
  async function pickFolder() {
    var d = await window.showDirectoryPicker({ id: "jfdesk", mode: "readwrite", startIn: "documents" });
    LOCAL.dir = d;
    kv(function (s) {
      return s.put(d, "dir");
    }).catch(function () {});
    return d;
  }
  function toDownloads(f) {
    var u = URL.createObjectURL(f.blob),
      a = h("a", { href: u, download: f.name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(function () {
      URL.revokeObjectURL(u);
    }, 60000);
  }
  function asFiles(l) {
    return l.map(function (f) {
      return new File([f.blob], f.name, { type: f.blob.type || "application/octet-stream" });
    });
  }
  function canShare(l) {
    try {
      return !!(navigator.canShare && navigator.canShare({ files: asFiles(l) }));
    } catch (e) {
      return false;
    }
  }
  /* files: name and blob. sub: the folder inside the chosen folder */
  async function keepHere(files, sub) {
    if (LOCAL.on && !window.JF_SYNC.state().guest)
      for (var go = 0; go < 2; go++) {
        try {
          var d = LOCAL.dir;
          if (!d) d = await pickFolder();
          else if (
            (await d.queryPermission({ mode: "readwrite" })) !== "granted" &&
            (await d.requestPermission({ mode: "readwrite" })) !== "granted"
          )
            break;
          var to = await d.getDirectoryHandle(sub, { create: true });
          for (var i = 0; i < files.length; i++) {
            var w = await (await to.getFileHandle(files[i].name, { create: true })).createWritable();
            await w.write(files[i].blob);
            await w.close();
          }
          toast("Saved in your folder " + d.name + ", " + sub);
          return true;
        } catch (e) {
          if (e && e.name === "AbortError") {
            toast("No folder was chosen, so there is no file on " + HERE + ".", true);
            return false;
          }
          if (e && e.name === "NotFoundError" && !go) {
            LOCAL.dir = null;
            continue;
          } /* the folder was moved or deleted: ask for it again */
          if (e && /NoModificationAllowed|InvalidState/.test(e.name)) {
            toast("The old file is open in another program. Close it there, then save again.", true);
            return false;
          }
          break;
        }
      }
    if (IOS && canShare(files)) {
      try {
        await navigator.share({ files: asFiles(files) });
        toast("Done");
      } catch (e) {
        if (!(e && e.name === "AbortError")) toast("Could not hand over the files. Try again.", true);
      }
      return true;
    }
    files.forEach(toDownloads);
    toast("Saved in Downloads");
    return true;
  }
  async function saveHere(kind, r) {
    var P = PAPER[kind],
      files = [pdfOf(kind, r)];
    if (P.xls) files.push({ name: safeName(P.name(r)) + ".xlsx", blob: await xlsx(P.xls(r)) });
    return keepHere(files, P.dir(r));
  }

  /* ===== WhatsApp =====
   o: title, text, phone, file (gives the PDF), mail (opens the mail instead). A phone hands the PDF over to WhatsApp. On a computer the chat opens and the PDF is in Downloads. */
  function phoneText(t) {
    var n = waNumber(t);
    return n ? n.slice(2, 7) + " " + n.slice(7) : String(t || "").trim();
  }
  function waSheet(o) {
    var ta = area("wa-text", o.text, 8),
      no = inp("wa-no", "tel", waNumber(o.phone) ? phoneText(o.phone) : "", {
        placeholder: "98765 43210",
        autocomplete: "off"
      }),
      share = PHONE && o.file && canShare([{ name: "x.pdf", blob: new Blob(["x"], { type: "application/pdf" }) }]),
      note = h("p", { class: "note" }),
      a = h(
        "a",
        {
          class: "btn grow" + (share ? "" : " primary"),
          id: "waGo",
          target: "_blank",
          rel: "noopener",
          onclick: function () {
            if (o.file && !PHONE) {
              toDownloads(o.file());
              toast("The PDF is in Downloads. Drag it into the chat.");
            }
          }
        },
        ic("whatsapp"),
        share ? "Text only" : "Open WhatsApp"
      );
    function set() {
      var n = waNumber(no.value);
      a.href = "https://wa.me/" + n + "?text=" + encodeURIComponent(ta.value);
      note.textContent =
        (share ? "Send the PDF: choose WhatsApp, then the chat. Text only: " : "") +
        (n
          ? (share ? "opens" : "It opens") + " the chat with +91 " + phoneText(n) + ". You send it yourself."
          : (share ? "" : "There is no mobile number here. ") +
            (share ? "you choose the chat." : "WhatsApp lets you choose the chat."));
    }
    [ta, no].forEach(function (x) {
      x.addEventListener("input", set);
    });
    set();
    async function give() {
      var f = asFiles([o.file()]);
      try {
        await navigator.share({ files: f, text: ta.value });
        closeSheet();
      } catch (e) {
        if (!(e && e.name === "AbortError")) toast("Could not hand over the PDF. Try Text only.", true);
      }
    }
    return openSheet(
      o.title,
      h("div", { class: "stack" }, fld("WhatsApp number", no), fld("Change the text if you like", ta), note),
      {
        guard: false,
        foot: [
          btn("Copy", "copy", function () {
            return copyText(ta.value, ta);
          }),
          o.mail
            ? btn("Mail", "mail", function () {
                closeSheet(o.mail);
              })
            : null,
          a,
          share ? btn("Send the PDF", "whatsapp", give, "primary grow") : null
        ]
      }
    );
  }
  function waDoc(kind, r) {
    var w = custOf(kind, r);
    return waSheet({
      title: PAPER[kind].label(r).trim() + " on WhatsApp",
      text: docText(kind, r),
      phone: w.phone,
      file: function () {
        return pdfOf(kind, r);
      },
      mail: function () {
        mailDoc(kind, r);
      }
    });
  }

  /* ===== the same two buttons on every card: mail and WhatsApp ===== */
  /* one button on every paper: PDF, Excel, a file on this device, mail, WhatsApp */
  function sendBtns(kind, r) {
    var v = K.viewBtn(function () {
        return Object.assign(paperOut(kind, byId(S[kind] || [], r.id) || r), {
          share: function () {
            shareSheet(kind, r);
          }
        });
      }, "small"),
      b = btn(
      "Share",
      "share",
      function () {
        shareSheet(kind, r);
      },
      "small"
    );
    b.setAttribute("aria-label", "Share " + PAPER[kind].label(r).trim());
    v.setAttribute("aria-label", "View " + PAPER[kind].label(r).trim());
    return [v, b];
  }
  function sendRows(kind, r, go) {
    return choiceRow(
      "share",
      "Share",
      PAPER[kind].xls ? "PDF, Excel, download, mail or WhatsApp" : "PDF, download, mail or WhatsApp",
      go(function () {
        shareSheet(kind, r);
      })
    );
  }
  /* what a paper needs to be looked at or shared */
  function paperOut(kind, e) {
    var P = PAPER[kind];
    return {
      title: P.label(e).trim(),
      name: P.name(e),
      dir: P.dir(e),
      pdf: function () {
        return P.pdf(e);
      },
      xls: P.xls
        ? function () {
            return P.xls(e);
          }
        : null
    };
  }
  /* the paper on the screen, with Change and Share under it */
  function viewDoc(kind, r, edit) {
    return K.viewPaper(
      Object.assign(paperOut(kind, r), {
        edit: edit,
        share: function () {
          shareSheet(kind, r);
        }
      })
    );
  }
  function shareSheet(kind, r) {
    var P = PAPER[kind],
      e = byId(S[kind] || [], r.id) || r;
    return shareSheet9({
      title: P.label(e).trim(),
      name: P.name(e),
      dir: P.dir(e),
      key: e.id ? kind + "/" + e.id : "",
      old: e.file ? (typeof e.file === "string" ? { name: e.file } : e.file) : null,
      pdf: function () {
        return P.pdf(e);
      },
      xls: P.xls
        ? function () {
            return P.xls(e);
          }
        : null,
      mail: function () {
        mailDoc(kind, e);
      },
      wa: function () {
        waDoc(kind, e);
      }
    });
  }
  /* o: title, name (of the file), dir (the folder), pdf and xls make the paper, key: also keep a copy in Google Drive, mail, wa */
  function shareSheet9(o) {
    var pdf = function () {
        return { name: safeName(o.name) + ".pdf", blob: o.pdf().d.output("blob") };
      },
      xls = async function () {
        return { name: safeName(o.name) + ".xlsx", blob: await xlsx(o.xls()) };
      },
      /* a phone opens its own list of apps. A computer saves the file, ready to attach */
      hand = async function (f, word) {
        if (o.key) window.JF_SYNC.queuePdf(o.key);
        if (PHONE && canShare([f])) {
          try {
            await navigator.share({ files: asFiles([f]), title: o.name });
            return;
          } catch (e) {
            if (e && e.name === "AbortError") return;
          }
        }
        await dl.save({ filename: f.name, data: f.blob });
        toast(word + " ready");
      },
      run = function (fn) {
        return async function () {
          tiles.querySelectorAll("button").forEach(function (b) {
            b.disabled = true;
          });
          try {
            await fn();
          } catch (e) {
            if (!(e && e.code === "declined")) toast("Could not make the file. Try again.", true);
          }
          tiles.querySelectorAll("button").forEach(function (b) {
            b.disabled = false;
          });
        };
      },
      tile = function (icon, t, sub, fn) {
        return h("button", { type: "button", onclick: run(fn) }, ic(icon), h("span", null, t), h("small", null, sub));
      },
      over = function (fn) {
        return function () {
          closeSheet(fn);
        };
      },
      tiles = h(
        "div",
        { class: "share9" },
        o.pdf
          ? h(
              "button",
              {
                type: "button",
                class: "see9",
                onclick: function () {
                  K.viewPaper(o);
                }
              },
              ic("eye"),
              h("span", null, "View"),
              h("small", null, "See it first")
            )
          : null,
        o.pdf
          ? tile("file-text", "PDF", "To send or print", async function () {
              await hand(pdf(), "PDF");
            })
          : null,
        o.xls
          ? tile("file-spreadsheet", "Excel", "To check or change", async function () {
              await hand(await xls(), "Excel file");
            })
          : null,
        o.old
          ? tile("folder-open", "The old paper", "As it came", function () {
              return K.getPaper(o.old);
            })
          : null,
        tile(PHONE ? "smartphone" : "monitor-down", "Download", "On " + HERE, async function () {
          var l = o.pdf ? [pdf()] : [];
          if (o.xls) l.push(await xls());
          await keepHere(l, o.dir || "Reports");
        })
      );
    return openSheet(
      "Share " + o.title,
      h(
        "div",
        { class: "stack" },
        tiles,
        o.mail || o.wa
          ? h(
              "div",
              { class: "choice" },
              o.mail ? choiceRow("mail", "Mail", "With the PDF attached", over(o.mail)) : null,
              o.wa ? choiceRow("whatsapp", "WhatsApp", PHONE ? "With the PDF" : "Opens the chat with a ready text", over(o.wa)) : null
            )
          : null
      ),
      { guard: false }
    );
  }

  /* ==========================================================
   PART 20. REMINDERS AND MESSAGES
   Saved reminders, payment reminders, warranties that end
   ========================================================== */
  /* ===== Reminders: saved on an unpaid invoice or an open quotation =====
   On the day they show in the app under Needs attention. With the mails switched on, a mail comes as well. */
  var EVERY = [
    ["0", "Only once"],
    ["3", "Every 3 days"],
    ["7", "Every week"],
    ["15", "Every 15 days"],
    ["30", "Every month"]
  ];
  function everyText(n) {
    return (EVERY.filter(function (e) {
      return +e[0] === num(n);
    })[0] || EVERY[0])[1].toLowerCase();
  }
  function remindText(i) {
    var r = byId(S.reminders, i.id),
      x = r && r.date ? remindInfo(r) : null;
    return x && x.open
      ? (x.due && !x.next ? "Was for " + fmtDate(x.due) : "Set for " + fmtDate(x.next || x.due)) +
          (num(r.every) ? ", " + everyText(r.every) : "")
      : "";
  }
  /* the mail goes to the owner. Tell when the mails are not switched on yet. */
  function mailHint() {
    var Y = window.JF_SYNC,
      s = Y.state(),
      m = Y.mails();
    return s.guest
      ? "In the real app a mail also goes to the company’s Google email on that day."
      : m.on
        ? "It shows in the app under Needs attention, and a mail goes to " + s.ownerEmail + "."
        : "It shows in the app under Needs attention. For a mail as well, switch on the mails on the Settings page.";
  }
  function remindSheet(i0) {
    var i = byId(S.invoices, i0.id) || i0,
      quote = i.docType === "QUOTATION",
      r = byId(S.reminders, i.id),
      d = r && r.date ? r : { every: quote ? "0" : "7", note: "" },
      t = today(),
      g = quote ? grandOf(i) : payInfo(i).left,
      chips = h("div"),
      soon = [
        ["Tomorrow", 1],
        ["3 days", 3],
        ["1 week", 7],
        ["15 days", 15],
        ["1 month", 30]
      ],
      day = function (n) {
        return iso(n === 30 ? addMonths(t, 1) : addDays(t, n));
      };
    var x = r && r.date ? remindInfo(r) : null,
      first = x ? x.next || x.due : day(quote ? 3 : 7),
      f = {
        date: inp("rm-date", "date", first),
        every: sel(EVERY, String(num(d.every)), "rm-every"),
        note: inp("rm-note", "text", d.note, { placeholder: "For example: call Mr Ravi" })
      };
    function draw() {
      var cur = soon.filter(function (s) {
        return day(s[1]) === f.date.value;
      })[0];
      chips.replaceChildren(
        chipRow(
          soon.map(function (s) {
            return s[0];
          }),
          cur ? cur[0] : "",
          function (v) {
            f.date.value = day(
              soon.filter(function (s) {
                return s[0] === v;
              })[0][1]
            );
            markDirty();
            draw();
          }
        )
      );
    }
    f.date.addEventListener("input", draw);
    draw();
    async function save() {
      if (!f.date.value || f.date.value < iso(t)) {
        toast("Pick today or a later day", true);
        return;
      }
      var ok = await write(
        function () {
          return db
            .collection("reminders")
            .doc(i.id)
            .set({
              kind: "invoices",
              no: i.no || "",
              name: i.custName || "",
              date: f.date.value,
              every: num(f.every.value),
              note: f.note.value.trim(),
              by: who(),
              created: stamp()
            });
        },
        "Reminder saved for " + fmtDate(f.date.value)
      );
      if (ok) closeSheet();
    }
    return openSheet(
      "Remind me",
      h(
        "div",
        { class: "stack" },
        h(
          "div",
          { class: "totals" },
          h(
            "div",
            { class: "big" },
            h("span", null, quote ? "Quoted" : "Pending"),
            h("span", { class: "num" }, money(g))
          ),
          h(
            "div",
            null,
            h("span", null, i.custName || "Customer"),
            h("span", null, (i.no || "") + ", " + fmtDate(i.date))
          )
        ),
        h("h4", null, "When?"),
        chips,
        h("div", { class: "grid2" }, fld("Date", f.date), fld("Repeat", f.every)),
        fld("Note", f.note),
        h(
          "p",
          { class: "note" },
          (quote
            ? "It stops by itself when you make the invoice or mark the quotation as not taken. "
            : "It stops by itself when the invoice is paid. ") + mailHint()
        )
      ),
      {
        foot: [
          btn("Save reminder", null, save, "primary grow"),
          btn("Message", null, function () {
            msgSheet(i);
          }),
          r && r.date
            ? delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("reminders").doc(i.id).delete();
                }, "Reminder removed");
                if (ok) closeSheet();
              }, "Remove")
            : null
        ]
      }
    );
  }

  /* ===== a ready text for the customer: payment reminder, or a question about a quotation ===== */
  function msgSheet(i0) {
    var i = byId(S.invoices, i0.id) || i0,
      w = custOf("invoices", i),
      t = i.docType === "QUOTATION" ? "Message about the quotation" : "Payment reminder";
    return waSheet({
      title: t,
      text: askText(i),
      phone: w.phone,
      file: function () {
        return pdfOf("invoices", i);
      },
      mail: function () {
        mailSheet({
          title: t + " by mail",
          to: w.mail,
          cust: w.name,
          subject:
            (i.docType === "QUOTATION" ? "Our quotation " : "Payment reminder: ") +
            (i.docType === "QUOTATION" ? i.no || "" : PAPER.invoices.label(i)),
          text: askText(i),
          files: [docAtt("invoices", i)]
        });
      }
    });
  }
  function textSheet(title, text, phone, mail) {
    return waSheet({ title: title, text: text, phone: phone, mail: mail });
  }
  async function copyText(t, el, otherwise) {
    try {
      await navigator.clipboard.writeText(t);
      toast("Copied");
    } catch (e) {
      if (otherwise) otherwise();
      else if (el) {
        el.focus();
        el.select();
        var ok = false;
        try {
          ok = document.execCommand("copy");
        } catch (x) {}
        toast(ok ? "Copied" : "Press and hold the text, then choose Copy", !ok);
      }
    }
  }

  /* ===== a warranty that ends ===== */
  function endSheet(w0) {
    var w = byId(S.warranties, w0.id) || w0,
      L = warrantyEnds().filter(function (x) {
        return x.w.id === w.id && x.d >= -15 && x.d <= mailSet().before;
      }),
      x =
        L[0] ||
        warrantyEnds().filter(function (x) {
          return x.w.id === w.id;
        })[0];
    if (!x) return warrantySheet(w);
    var row = choiceRow,
      nm = tcase(biz().name),
      what = x.items
        .map(function (i) {
          return (num(i.qty) ? num(i.qty) + " x " : "") + i.desc;
        })
        .join(", ");
    return openSheet(
      x.d < 0 ? "Warranty ended " + fmtDate(x.to) : "Warranty ends " + fmtDate(x.to),
      h(
        "div",
        { class: "stack" },
        h("p", { class: "sub" }, [w.custName, "certificate " + (w.certNo || ""), what].filter(Boolean).join(" · ")),
        h(
          "div",
          { class: "choice" },
          row("message-circle", "Message the customer", "Offer a service or an AMC", function () {
            textSheet(
              "Message about the warranty",
              "Dear " +
                (w.custName || "Customer") +
                ",\nThe warranty of your fire safety equipment (" +
                what +
                ") " +
                (x.d < 0 ? "ended" : "ends") +
                " on " +
                longDate(x.to) +
                ". We can check and service it, and keep it ready with a yearly maintenance (AMC). Shall we visit you?\n\nThank you\n" +
                nm +
                "\n" +
                biz().phone,
              custOf("warranties", w).phone
            );
          }),
          row("file-text", "Make a quotation", "For this customer", function () {
            closeSheet(function () {
              invoiceSheet(null, {
                type: "QUOTATION",
                start: {
                  docType: "QUOTATION",
                  custName: w.custName,
                  custAddress: w.custAddress,
                  custPhone: w.contact || ""
                }
              });
            });
          }),
          row("shield-check", "Open the certificate", w.certNo ? "No. " + w.certNo : "", function () {
            closeSheet(function () {
              warrantySheet(w);
            });
          }),
          x.done
            ? null
            : row("circle-check", "Done", "Do not remind about this end date again", async function () {
                var ok = await write(function () {
                  return db
                    .collection("reminders")
                    .doc(w.id)
                    .set({
                      kind: "warranties",
                      done: L.length ? L[L.length - 1].to : x.to,
                      by: who(),
                      created: stamp()
                    });
                }, "Done. It will not show again.");
                if (ok) closeSheet();
              })
        )
      ),
      { guard: false }
    );
  }
  function choiceRow(icon, t, sub, fn) {
    return h(
      "button",
      { type: "button", onclick: fn },
      ic(icon),
      h("span", null, h("b", null, t), sub ? h("small", null, sub) : null),
      ic("chevron-right")
    );
  }

  /* ===== everything one can do with a quotation or invoice ===== */
  function docMore(i0) {
    var i = byId(S.invoices, i0.id) || i0,
      kind = i.docType || "TAX INVOICE",
      bill = isBill(i),
      quote = kind === "QUOTATION",
      p = quote ? null : payInfo(i),
      open = quote ? quoteOpen(i) : p.left > 0.5,
      go = function (fn) {
        return function () {
          closeSheet(fn);
        };
      },
      rm = remindText(i);
    return openSheet(
      DOCNAME[kind] + " " + (i.no || ""),
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "sub" },
          [
            i.custName || "Customer",
            money(grandOf(i)),
            bill ? balanceText(p) || p.s : quote && i.closed ? "not taken" : ""
          ]
            .filter(Boolean)
            .join(" · ")
        ),
        h(
          "div",
          { class: "choice" },
          !bill && !madeFrom(i).length
            ? choiceRow(
                "arrow-right",
                "Make invoice",
                "Copies the customer, items and prices",
                go(function () {
                  convertSheet(i);
                })
              )
            : null,
          !quote && open
            ? choiceRow(
                "indian-rupee",
                "Add payment",
                money(p.left) + " still to come",
                go(function () {
                  paySheet(null, i);
                })
              )
            : null,
          p && p.over
            ? choiceRow(
                "undo-2",
                "Pay back " + money(p.over),
                "The customer paid more than the invoice now comes to",
                go(function () {
                  refundSheet(null, i);
                })
              )
            : null,
          open
            ? choiceRow(
                "alarm-clock",
                "Remind me",
                rm || "On a day you choose, until it is " + (quote ? "answered" : "paid"),
                go(function () {
                  remindSheet(i);
                })
              )
            : null,
          sendRows("invoices", i, go),
          open
            ? choiceRow(
                "message-circle",
                quote ? "Ask about it" : "Payment reminder",
                "A ready text for WhatsApp or mail",
                go(function () {
                  msgSheet(i);
                })
              )
            : null,
          bill || quote
            ? choiceRow(
                "truck",
                "Delivery challan",
                "A list of the goods, to be signed",
                go(function () {
                  challanSheet(null, { from: i });
                })
              )
            : null,
          bill
            ? choiceRow(
                "scroll-text",
                "E-way challan",
                ewaysOf(i).length ? "Open " + (ewaysOf(i)[0].no || "it") : "Filled from this invoice",
                go(function () {
                  ewaySheet(null, i);
                })
              )
            : null,
          bill && p.g > 0.5
            ? choiceRow(
                "file-minus",
                "Credit note",
                "For returned goods or a lower price",
                go(function () {
                  creditSheet(null, i);
                })
              )
            : null,
          bill && custKey(i.custName)
            ? choiceRow(
                "users",
                "Statement of account",
                "All invoices and payments of " + i.custName.trim(),
                go(function () {
                  statementSheet(i.custName.trim());
                })
              )
            : null,
          quote && !madeFrom(i).length
            ? choiceRow(
                i.closed ? "rotate-ccw" : "ban",
                i.closed ? "Open it again" : "Not taken",
                i.closed
                  ? "The customer is interested after all"
                  : "The customer said no. It leaves the open quotations.",
                async function () {
                  if (await closeQuote(i, !i.closed)) closeSheet();
                }
              )
            : null,
          versionsOf(i.id).length
            ? choiceRow(
                "history",
                "Older versions",
                "This is version " + (num(i.ver) || 1),
                go(function () {
                  versionsSheet(i);
                })
              )
            : null,
          choiceRow(
            "pencil",
            "Edit",
            "The paper as it is now is kept as an older version",
            go(function () {
              invoiceSheet(i);
            })
          )
        )
      ),
      { guard: false }
    );
  }
  function closeQuote(i, yes) {
    return write(
      function () {
        return db.batch([{ path: "invoices/" + i.id, d: bare(byId(S.invoices, i.id) || i, { closed: yes }) }]);
      },
      yes ? "Marked as not taken" : "The quotation is open again"
    );
  }

  /* ==========================================================
   PART 21. MAIL PAGE
   Writing a mail with files attached, ready texts, the list of mails that went out
   ========================================================== */
  /* ===== files that go with a mail =====
   Each one knows its name and how to make or fetch itself. key: the document in the app, so that the mail can be sent again later. */
  function docAtt(kind, r, x) {
    var P = PAPER[kind];
    return {
      name: safeName(P.name(r)) + (x ? ".xlsx" : ".pdf"),
      key: kind + "/" + r.id + (x ? "/xlsx" : ""),
      icon: x ? "file-spreadsheet" : "file-text",
      make: async function () {
        return x ? await xlsx(P.xls(r)) : P.pdf(r).d.output("blob");
      }
    };
  }
  function keyAtt(key) {
    var p = String(key).split("/"),
      r = PAPER[p[0]] && byId(S[p[0]], p[1]);
    return r && (p[2] !== "xlsx" || PAPER[p[0]].xls) ? docAtt(p[0], r, p[2] === "xlsx") : null;
  }
  function blobAtt(name, make, icon) {
    return { name: name, key: "", icon: icon || "file-text", make: make };
  }
  function fileAtt(f) {
    return {
      name: f.name,
      key: "",
      blob: f,
      icon: fileKind({ name: f.name, mimeType: f.type })[0],
      make: async function () {
        return f;
      }
    };
  }
  function driveAtt(f) {
    return {
      name: f.name,
      key: "",
      icon: fileKind(f)[0],
      make: async function () {
        var b = await window.JF_SYNC.getFile(f.id);
        return b.type || !f.mimeType ? b : new Blob([b], { type: f.mimeType });
      }
    };
  }
  /* Gmail takes mails up to 25 MB. On the way a file grows by a third, so 18 MB of files is the most. */
  var MAXMAIL = 18 * 1048576;

  /* ===== ready texts for mails =====
   They come from settings/texts: brought in with the leads from Claude, or written here. Without them, these four are offered. */
  function mailTexts() {
    var l = S.texts && S.texts.list;
    if (l && l.length) return l;
    var b = biz(),
      nm = tcase(b.name),
      me = nm + ", a fire safety company in " + (b.place || "Coimbatore"),
      end = "\n\nRegards,\n" + nm + "\n" + b.phone + "\n" + b.web,
      no = '\n\nIf this is not useful, reply "No" and we will not write again.',
      work =
        "\n\n- Supply, refilling and yearly inspection of fire extinguishers\n- Fire alarm systems, from design to installation\n- Sprinklers, hydrants and hoses\n- Safety audits and pressure testing\n- Fire NOC support";
    return [
      {
        t: "First mail to a lead",
        s: "Fire safety for [project]",
        b:
          "Dear [company] team,\n\n[opening] We would like to quote for the fire safety part.\n\nWe are " +
          me +
          ". Our work covers:" +
          work +
          "\n\nCould you tell us who handles fire safety for this project? We can visit the site and send a quotation." +
          end +
          no
      },
      {
        t: "One follow-up without an answer",
        s: "Following up: fire safety for [project]",
        b:
          "Dear [company] team,\n\nWe wrote to you on [first date] about fire safety for [project]. If someone else handles this, could you pass this mail on, or share the number?\n\nThis is our last mail unless we hear from you." +
          end
      },
      {
        t: "Thank you for the enquiry",
        s: "Your fire safety enquiry",
        b:
          "Dear [company] team,\n\nThank you for your enquiry. Please tell us the address of the building, what is in place now and what you need. We can visit the site and then send a quotation." +
          end
      },
      {
        t: "Yearly service is due",
        s: "Yearly service of your fire safety equipment",
        b:
          "Dear [company] team,\n\nYour fire safety equipment is due for its yearly check. Shall we visit you? Please tell us a day that suits you." +
          end
      }
    ];
  }
  /* how the mail begins, by the stage of the building */
  function openingOf(l) {
    var named = l.project && !/^building project$/i.test(l.project),
      p = named ? l.project : "your building project",
      at = l.place && !/contractor in|architect in/i.test(l.place) ? " in " + l.place : "";
    return (
      {
        "Under construction": "We read that " + p + at + " is under construction.",
        Started: "We read that work on " + p + at + " has started.",
        Approved: "We read that " + p + at + " is approved.",
        Registered: "We saw " + p + at + " in the TNRERA register.",
        Tendered: "We saw the tender for " + p + at + ".",
        "Contract won": "We read that you won the contract for " + p + at + ".",
        Planned: "We read about your plans for " + p + at + "."
      }[l.build] ||
      (named ? "We are writing about " + p + at + "." : "We are writing to you about your building work" + at + ".")
    );
  }
  /* puts the lead into the words in square brackets. Without a lead the brackets stay, to be filled in by hand. */
  function fillText(t, l) {
    if (!l) return String(t || "");
    var first = sentTo(l).slice(-1)[0],
      p =
        l.project && !/^building project$/i.test(l.project)
          ? l.project
          : l.project
            ? "your building project"
            : "your projects";
    return String(t || "")
      .split("[company] team")
      .join(l.company ? l.company + " team" : l.name || "Sir or Madam")
      .split("[company]")
      .join(l.company || l.name || "")
      .split("[project]")
      .join(p)
      .split("[opening]")
      .join(openingOf(l))
      .split("[first date]")
      .join(first ? dayText(first.at.slice(0, 10)) : "[first date]");
  }
  /* the mails that already went to a lead, newest first */
  function sentTo(l) {
    return S.sent
      .filter(function (m) {
        return m.lead === l.id;
      })
      .sort(function (a, b) {
        return String(b.at).localeCompare(String(a.at));
      });
  }
  function whenSent(m) {
    return fmtDate(iso(new Date(m.at)));
  }

  /* ===== addresses the app knows, offered while typing ===== */
  function knownMails() {
    var seen = {},
      out = [],
      put = function (m, n) {
        mailsIn(m).forEach(function (x) {
          if (!seen[x]) {
            seen[x] = 1;
            out.push([x, n || ""]);
          }
        });
      };
    S.customers.forEach(function (c) {
      put([c.email, c.phone].join(" "), c.name);
    });
    S.leads.forEach(function (l) {
      put(l.email, l.company || l.name);
    });
    S.letters.forEach(function (l) {
      put(l.email, l.to);
    });
    S.invoices.forEach(function (i) {
      put([i.custEmail, i.custPhone].join(" "), i.custName);
    });
    S.sent.forEach(function (m) {
      put(m.to, "");
    });
    return out.slice(0, 600);
  }
  /* splits what is typed into addresses. bad: the parts that are none */
  function addresses(t) {
    var good = [],
      bad = [];
    String(t || "")
      .split(/[,;\n]+/)
      .forEach(function (x) {
        x = x.trim();
        if (!x) return;
        var m = /^(?:.*<)?\s*([^\s<>@"]+@[^\s<>@".]+(?:\.[^\s<>@".]+)*\.[A-Za-z]{2,})\s*>?$/.exec(x);
        if (m) {
          if (good.indexOf(m[1]) < 0) good.push(m[1]);
        } else bad.push(x);
      });
    return { good: good, bad: bad };
  }

  /* ===== writing a mail =====
   o: to, cc, subject, text, files, lead (its id), cust (name of a customer), page (it stands on the Mail page and keeps a draft), done (runs after sending) */
  function mailForm(o) {
    o = o || {};
    var Y = window.JF_SYNC,
      guest = Y.state().guest,
      draft = null,
      busy = false,
      atts = (o.files || []).filter(Boolean),
      fail = "",
      undo = null,
      ready = mailTexts(),
      lead = (o.lead && byId(S.leads, o.lead)) || null;
    if (o.page)
      try {
        draft = JSON.parse(Y.pref("draft") || "null");
      } catch (e) {}
    var d = draft || o;
    var f = {
        to: inp("ml-to", "text", d.to, {
          list: "ml-known",
          inputmode: "email",
          autocapitalize: "none",
          autocomplete: "off",
          spellcheck: "false",
          placeholder: "name@company.com"
        }),
        cc: inp("ml-cc", "text", d.cc, {
          list: "ml-known",
          inputmode: "email",
          autocapitalize: "none",
          autocomplete: "off",
          spellcheck: "false"
        }),
        sub: inp("ml-sub", "text", d.subject),
        text: area("ml-text", d.text, 11)
      },
      known = h("datalist", { id: "ml-known" }),
      ccRow = fld("Copy to (Cc)", f.cc),
      ccBtn = h(
        "button",
        {
          class: "link",
          type: "button",
          onclick: function () {
            ccRow.hidden = false;
            ccBtn.hidden = true;
            f.cc.focus();
          }
        },
        "Add Cc"
      ),
      box = h("div", { class: "stack" }),
      list = h("ul", { class: "atts" }),
      setup = h("div", { class: "stack" }),
      note = h("p", { class: "note" }),
      pick = h("input", { type: "file", multiple: true, class: "hide", id: "ml-file", "aria-label": "Choose files" }),
      back = h(
        "button",
        {
          class: "link",
          type: "button",
          hidden: true,
          onclick: function () {
            f.sub.value = undo[0];
            f.text.value = undo[1];
            undo = null;
            back.hidden = true;
            keep();
          }
        },
        "Bring back what was there before"
      ),
      texts = sel(
        [["", "Choose a ready text"]].concat(
          ready.map(function (t, n) {
            return [String(n), t.t];
          })
        ),
        "",
        "ml-ready"
      ),
      keepMail = h("input", { type: "checkbox", id: "ml-keep" }),
      keepRow = h("label", { class: "check", hidden: true, "data-free": "1" }, keepMail, h("span"));
    ccRow.hidden = !d.cc;
    ccBtn.hidden = !!d.cc;
    keepMail.checked = true;
    fill(
      known,
      knownMails().map(function (x) {
        return h("option", { value: x[0] }, x[1]);
      })
    );
    function keep() {
      if (o.page)
        Y.pref(
          "draft",
          f.to.value || f.cc.value || f.sub.value || f.text.value
            ? JSON.stringify({ to: f.to.value, cc: f.cc.value, subject: f.sub.value, text: f.text.value })
            : null
        );
      say();
    }
    [f.to, f.cc, f.sub, f.text].forEach(function (x) {
      x.addEventListener("input", keep);
    });
    texts.addEventListener("change", function () {
      var t = ready[+texts.value];
      if (texts.value === "" || !t) return;
      if (f.text.value.trim() || f.sub.value.trim()) {
        undo = [f.sub.value, f.text.value];
        back.hidden = false;
      }
      f.sub.value = fillText(t.s, lead);
      f.text.value = fillText(t.b, lead);
      keep();
    });
    /* the customer is saved without a mail address: offer to keep the one typed here */
    function custFor() {
      var k = custKey(o.cust),
        c =
          k &&
          !lead &&
          S.customers.filter(function (x) {
            return custKey(x.name) === k;
          })[0];
      return c && !mailsIn([c.email, c.phone].join(" ")).length ? c : null;
    }
    function say() {
      var a = addresses(f.to.value),
        c = custFor();
      keepRow.hidden = !(c && a.good.length === 1);
      if (c) keepRow.lastChild.textContent = "Save this address for " + c.name;
      note.textContent = guest
        ? "This is the guest login, so no mail goes out."
        : "It goes out from " +
          Y.state().email +
          " as " +
          fromName() +
          ", and stands in the Sent folder of Gmail." +
          (replyTo() ? " Answers go to " + replyTo() + "." : "");
    }
    function fromName() {
      return /J Fire Safety System/i.test(f.text.value) ? "J Fire Safety System" : tcase(biz().name);
    }
    function replyTo() {
      var s = Y.state();
      return !s.owner && s.ownerEmail ? s.ownerEmail : "";
    }
    /* ---- files ---- */
    function drawAtts() {
      fill(
        list,
        atts.map(function (a) {
          return h(
            "li",
            null,
            ic(a.icon),
            h(
              "span",
              { class: "grow" },
              h("b", null, a.name),
              h(
                "small",
                null,
                a.bad
                  ? "Could not be fetched. Take it out, or try again."
                  : a.blob
                    ? fileSize(a.blob.size) || "Empty file"
                    : "Getting it ready"
              )
            ),
            iconBtn("x", "Take out " + a.name, function () {
              atts.splice(atts.indexOf(a), 1);
              drawAtts();
            })
          );
        })
      );
      list.hidden = !atts.length;
      atts.forEach(function (a) {
        if (a.blob || a.busy || a.bad) return;
        a.busy = true;
        setTimeout(function () {
          a.make().then(
            function (b) {
              a.blob = b;
              a.busy = false;
              drawAtts();
            },
            function () {
              a.bad = true;
              a.busy = false;
              drawAtts();
            }
          );
        }, 30);
      });
    }
    function add(l) {
      l = l.filter(Boolean);
      if (!l.length) return;
      atts = atts.concat(l);
      if (!o.page) markDirty();
      drawAtts();
      if (l[0].key && !f.sub.value.trim() && !f.text.value.trim()) {
        var p = l[0].key.split("/"),
          r = byId(S[p[0]], p[1]),
          w = custOf(p[0], r);
        f.sub.value = docSubject(p[0], r);
        f.text.value = docText(p[0], r);
        if (!f.to.value.trim()) f.to.value = w.mail;
        o.cust = o.cust || w.name;
        keep();
      }
      if (size() > MAXMAIL) toast("Together the files are bigger than 18 MB. Gmail does not take that much.", true);
    }
    function size() {
      return atts.reduce(function (s, a) {
        return s + (a.blob ? a.blob.size : 0);
      }, 0);
    }
    pick.addEventListener("change", function () {
      var l = Array.prototype.slice.call(pick.files);
      pick.value = "";
      add(l.map(fileAtt));
    });
    /* ---- what Google needs once ---- */
    function drawSetup() {
      var s = Y.state(),
        worked = S.sent.some(function (m) {
          return m.how === "sent";
        }),
        ok = Y.mayMail();
      setup.hidden = guest || (ok && fail !== "api");
      if (setup.hidden) {
        setup.replaceChildren();
        return;
      }
      var li = function (n, done, t, x) {
        return h(
          "li",
          null,
          done ? h("span", { class: "n" }, ic("check")) : h("span", { class: "n" }, String(n)),
          h("span", { class: "grow" }, t, x && !done ? h("div", { class: "actions" }, x) : null)
        );
      };
      fill(
        setup,
        h(
          "section",
          { class: "box setup" },
          h("h4", null, "Before the first mail"),
          h(
            "ol",
            { class: "steps" },
            li(
              1,
              worked && fail !== "api",
              s.owner
                ? "Switch on Gmail for this app. Google Cloud opens: check that the company account is chosen, then click Enable. This is needed only once."
                : "The owner switches on Gmail for this app, once: " +
                    s.ownerEmail +
                    " opens this page and follows this step.",
              s.owner
                ? h(
                    "a",
                    {
                      class: "btn small",
                      id: "goGmail",
                      href:
                        "https://console.cloud.google.com/apis/library/gmail.googleapis.com?project=" +
                        s.project +
                        "&authuser=" +
                        encodeURIComponent(s.ownerEmail),
                      target: "_blank",
                      rel: "noopener"
                    },
                    ic("external-link"),
                    "Open Google Cloud"
                  )
                : null
            ),
            li(
              2,
              ok,
              "Tap Allow, choose your account, and tick the box for sending email.",
              s.drive
                ? btn("Allow", "mail", allow, "small dark")
                : btn(
                    "Reconnect Google",
                    "cloud",
                    function () {
                      connectNow();
                    },
                    "small dark"
                  )
            )
          ),
          Y.homeApp() && !ok
            ? h(
                "div",
                {
                  onclick: function () {
                    keep();
                  }
                },
                appLogin(true)
              )
            : null,
          h("p", { class: "note" }, "You can also send this mail right now without these steps:"),
          h(
            "div",
            { class: "actions" },
            btn(PHONE ? "Send with my mail app" : "Send from Gmail in the browser", "external-link", elsewhere, "small")
          )
        )
      );
    }
    async function allow() {
      if (Y.homeApp()) keep();
      var ok = await Y.allowMail();
      if (ok) toast("Allowed. You can send mails now.");
      else toast(Y.whyText() || "Google did not allow it. Tap Allow again and tick the box for sending email.", true);
      drawSetup();
      return ok;
    }
    /* ---- checking and sending ---- */
    function check() {
      var to = addresses(f.to.value),
        cc = addresses(f.cc.value),
        bad = to.bad.concat(cc.bad),
        open = /\[(company|project|opening|first date)\]/i.exec(f.sub.value + " " + f.text.value);
      if (!to.good.length || bad.length) {
        toast(bad.length ? "This is not a mail address: " + bad[0] : "Type the mail address", true);
        (to.good.length && !to.bad.length ? f.cc : f.to).focus();
        return null;
      }
      if (!f.sub.value.trim()) {
        toast("Add a subject", true);
        f.sub.focus();
        return null;
      }
      if (!f.text.value.trim()) {
        toast("Write the mail first", true);
        f.text.focus();
        return null;
      }
      if (open) {
        toast("Fill in " + open[0] + " first", true);
        (f.text.value.indexOf(open[0]) >= 0 ? f.text : f.sub).focus();
        return null;
      }
      if (
        atts.some(function (a) {
          return a.bad;
        })
      ) {
        toast("One file could not be fetched. Take it out first.", true);
        return null;
      }
      return { to: to.good, cc: cc.good };
    }
    /* remembers the mail. A lead that got its first mail counts as contacted, and comes back in six days when nobody answers. */
    function remember(a, how, gid) {
      var ops = [
          {
            path: "sent/" + newId("sent"),
            d: {
              at: stamp(),
              to: a.to.join(", "),
              cc: a.cc.join(", "),
              subject: f.sub.value.trim(),
              text: f.text.value.trim().slice(0, 5000),
              files: atts.map(function (x) {
                return x.name;
              }),
              keys: atts
                .map(function (x) {
                  return x.key;
                })
                .filter(Boolean),
              lead: lead ? lead.id : "",
              cust: o.cust || (lead ? lead.company || lead.name : "") || "",
              by: who(),
              how: how,
              gid: gid || ""
            }
          }
        ],
        c = custFor(),
        l = lead && byId(S.leads, lead.id);
      if (l && isOpen(l)) {
        var n = bare(l, {});
        if (!l.stage || l.stage === "New") n.stage = "Contacted";
        if (!l.followup || l.followup <= iso(today())) n.followup = iso(addDays(today(), 6));
        if (!mailsIn(l.email).length) n.email = a.to[0];
        ops.push({ path: "leads/" + l.id, d: n });
      }
      if (c && !keepRow.hidden && keepMail.checked)
        ops.push({ path: "customers/" + c.id, d: bare(c, { email: a.to[0] }) });
      return write(function () {
        return db.batch(ops);
      });
    }
    function clear() {
      f.to.value = f.cc.value = f.sub.value = f.text.value = "";
      texts.value = "";
      atts = [];
      o.cust = "";
      undo = null;
      back.hidden = true;
      ccRow.hidden = true;
      ccBtn.hidden = false;
      keep();
      drawAtts();
    }
    function finished() {
      if (o.page) clear();
      else {
        var s = top1();
        if (s) s.dirty = false;
        closeSheet();
      }
      if (o.done) o.done();
    }
    async function send() {
      if (busy) return;
      var a = check();
      if (!a) return;
      if (guest) {
        toast("This is the guest login, so no mail is sent. After the Google login it goes out from your account.");
        return;
      }
      var s = Y.state();
      if (!s.drive) {
        toast(s.offline ? "You are offline. The mail stays here until you send it." : "Connect Google first", true);
        if (!s.offline) connectNow();
        return;
      }
      if (!Y.mayMail() && !(await allow())) return;
      busy = true;
      label("Sending");
      try {
        for (var i = 0; i < atts.length; i++) if (!atts[i].blob) atts[i].blob = await atts[i].make();
        if (size() > MAXMAIL) throw Object.assign(new Error("big"), { status: 413 });
        var r = await Y.sendMail({
          to: a.to,
          cc: a.cc,
          subject: f.sub.value.trim(),
          text: f.text.value.trim(),
          fromName: fromName(),
          replyTo: replyTo(),
          files: atts.map(function (x) {
            return { name: x.name, blob: x.blob };
          })
        });
        fail = "";
        try {
          await remember(a, "sent", r && r.id);
        } catch (x) {
          if (window.console) console.error(x);
        }
        toast("Mail sent to " + a.to.join(", "));
        busy = false;
        label("Send");
        finished();
      } catch (e) {
        busy = false;
        label("Send");
        var x = Y.mailError(e);
        fail = x.code;
        toast(x.text, true);
        if (x.code === "allow" || x.code === "api") {
          drawSetup();
          if (setup.firstChild) setup.scrollIntoView({ block: "center" });
        } else if (x.code === "to") f.to.focus();
      }
    }
    function label(t) {
      var b = foot.querySelector(".main");
      b.lastChild.textContent = t;
      foot.querySelectorAll(".btn").forEach(function (x) {
        x.disabled = t !== "Send";
      });
    }
    /* the other way: Gmail or the mail app opens with everything typed in, and the person sends it there */
    async function elsewhere() {
      var a = check();
      if (!a) return;
      var q = function (o) {
          return Object.keys(o)
            .filter(function (k) {
              return o[k];
            })
            .map(function (k) {
              return k + "=" + encodeURIComponent(o[k]);
            })
            .join("&");
        },
        sub = f.sub.value.trim(),
        txt = f.text.value.trim();
      if (
        atts.some(function (x) {
          return !x.blob;
        })
      ) {
        toast("The files are not ready yet. Try again in a moment.", true);
        return;
      }
      var fl = atts.map(function (x) {
        return { name: x.name, blob: x.blob };
      });
      if (PHONE && fl.length && canShare(fl)) {
        try {
          await navigator.share({ files: asFiles(fl), title: sub, text: txt });
        } catch (e) {
          if (!(e && e.name === "AbortError")) toast("Could not hand over the files. Try again.", true);
          return;
        }
      } else {
        var u = PHONE
          ? "mailto:" +
            a.to.map(encodeURIComponent).join(",") +
            "?" +
            q({ cc: a.cc.join(","), subject: sub, body: txt.replace(/\n/g, "\r\n") })
          : "https://mail.google.com/mail/?view=cm&fs=1&" +
            q({ authuser: guest ? "" : Y.state().email, to: a.to.join(","), cc: a.cc.join(","), su: sub, body: txt });
        if (PHONE) location.href = u;
        else window.open(u, "_blank", "noopener");
        fl.forEach(toDownloads);
        if (fl.length) toast("The files are in Downloads. Drag them into the mail.");
      }
      if (!guest) await remember(a, "open");
      finished();
    }
    var foot = splitBtn(
      "Send",
      send,
      [
        [
          PHONE ? "smartphone" : "external-link",
          PHONE ? "Open in the mail app" : "Open in Gmail",
          PHONE ? "You choose the app and send it there" : "The text is typed in, the files go to Downloads",
          elsewhere
        ],
        [
          "copy",
          "Copy the text",
          "To paste it somewhere else",
          function () {
            return copyText(f.text.value, f.text);
          }
        ],
        [
          "pencil",
          "Change the ready texts",
          "For all mails to come",
          function () {
            over(textsSheet(), function () {
              ready = mailTexts();
              texts.replaceChildren.apply(
                texts,
                opts(
                  [["", "Choose a ready text"]].concat(
                    ready.map(function (t, n) {
                      return [String(n), t.t];
                    })
                  ),
                  ""
                )
              );
            });
          }
        ],
        o.page ? ["trash-2", "Empty this form", "Takes out everything typed here", clear] : null
      ],
      "More ways to send"
    );
    fill(
      box,
      known,
      o.told ? h("p", { class: "note warn" }, o.told) : null,
      setup,
      fld("To", f.to),
      h("div", null, ccBtn),
      ccRow,
      keepRow,
      h("div", { class: "grid2 one" }, fld("Subject", f.sub), fld("Ready text", texts)),
      back,
      fld("Mail", f.text),
      h("h4", null, "Files"),
      list,
      h(
        "div",
        { class: "actions" },
        btn(
          "Document",
          "paperclip",
          function () {
            pickPaper(add);
          },
          "small"
        ),
        btn(
          PHONE ? "File or photo" : "File",
          "upload",
          function () {
            pick.click();
          },
          "small"
        ),
        guest
          ? null
          : btn(
              "Google Drive",
              "folder-open",
              function () {
                if (!Y.state().drive) {
                  toast("Connect Google Drive first", true);
                  return;
                }
                pickDrive(add);
              },
              "small"
            ),
        pick
      ),
      note
    );
    drawAtts();
    drawSetup();
    say();
    return {
      el: box,
      foot: foot,
      refresh: function () {
        if (!busy) {
          drawSetup();
          say();
        }
      }
    };
  }
  /* the same form as a page on top of what is open */
  function mailSheet(o) {
    o = o || {};
    var m = mailForm(o);
    return openSheet(o.title || "New mail", m.el, { wide: true, foot: m.foot });
  }
  function mailDoc(kind, r) {
    var w = custOf(kind, r);
    return mailSheet({
      title: PAPER[kind].label(r).trim() + " by mail",
      to: w.mail,
      subject: docSubject(kind, r),
      text: docText(kind, r),
      cust: w.name,
      files: [docAtt(kind, r)]
    });
  }

  /* ===== choosing a document from the app ===== */
  function pickPaper(done) {
    var x = false,
      head = h("div"),
      out = h("div"),
      q = h("input", {
        class: "search",
        type: "search",
        id: "mp-search",
        placeholder: "Search customer or number",
        "aria-label": "Search documents"
      }),
      all = madeHere();
    function draw() {
      head.replaceChildren(
        seg(
          [
            [false, "PDF"],
            [true, "Excel"]
          ],
          x,
          function (v) {
            x = v;
            draw();
          },
          "Kind of file"
        )
      );
      var s = q.value.trim().toLowerCase(),
        r = all.filter(function (d) {
          return (!x || d.xls) && (!s || [d.cust, d.no, d.name].join(" ").toLowerCase().indexOf(s) >= 0);
        });
      out.replaceChildren(
        r.length
          ? h(
              "ul",
              { class: "flist" },
              r.slice(0, 60).map(function (d) {
                return lineBtn(
                  d.icon,
                  d.cust,
                  d.name + (d.d ? " · " + fmtDate(d.d) : ""),
                  d.sub ? h("b", { class: "num" }, d.sub) : null,
                  function () {
                    closeSheet(function () {
                      done([keyAtt(d.key + (x ? "/xlsx" : ""))]);
                    });
                  }
                );
              })
            )
          : h("div", { class: "empty" }, all.length ? "No document matches." : "No documents yet.")
      );
    }
    q.addEventListener(
      "input",
      typed(function () {}, draw)
    );
    draw();
    openSheet("Attach a document", h("div", { class: "stack" }, head, q, out), { guard: false });
  }
  /* choosing a file from the shared Google Drive folder: the PDF copies, the old files and everything else in there */
  function pickDrive(done) {
    var Y = window.JF_SYNC,
      path = [{ id: Y.state().folder, name: Y.folderName }],
      files = null,
      err = "",
      q = h("input", {
        class: "search",
        type: "search",
        id: "md-search",
        placeholder: "Search file name",
        "aria-label": "Search files"
      }),
      out = h("div", { class: "stack" }),
      crumb = h("div");
    async function load() {
      var at = path[path.length - 1].id;
      files = null;
      err = "";
      q.value = "";
      draw();
      try {
        var r = await Y.openFolder(at);
        if (path[path.length - 1].id !== at) return;
        files = r.files;
      } catch (e) {
        err = Y.explain(e);
      }
      draw();
    }
    function draw() {
      crumb.replaceChildren(
        path.length > 1
          ? h(
              "div",
              { class: "crumb" },
              btn(
                "Back",
                "arrow-left",
                function () {
                  path.pop();
                  load();
                },
                "small"
              ),
              h(
                "b",
                null,
                path
                  .map(function (p) {
                    return p.name;
                  })
                  .join(" / ")
              )
            )
          : ""
      );
      var s = q.value.trim().toLowerCase(),
        r = (files || []).filter(function (f) {
          return !s || f.name.toLowerCase().indexOf(s) >= 0;
        });
      out.replaceChildren(
        err
          ? h("div", { class: "empty" }, err)
          : !files
            ? h("div", { class: "empty" }, "Opening the folder.")
            : r.length
              ? h(
                  "ul",
                  { class: "flist" },
                  r.slice(0, 300).map(function (f) {
                    var k = fileKind(f),
                      dir = k[0] === "folder";
                    return lineBtn(
                      k[0],
                      f.name,
                      [k[1], fileSize(f.size), whenText(f.modifiedTime)].filter(Boolean).join(" · "),
                      null,
                      function () {
                        if (dir) {
                          path.push({ id: f.id, name: f.name });
                          load();
                        } else if (/^application\/vnd\.google-apps\./.test(f.mimeType || ""))
                          toast("Google documents cannot be attached. Save it as a PDF in Drive first.", true);
                        else
                          closeSheet(function () {
                            done([driveAtt(f)]);
                          });
                      }
                    );
                  })
                )
              : h("div", { class: "empty" }, files.length ? "No file matches." : "This folder is empty.")
      );
    }
    q.addEventListener(
      "input",
      typed(function () {}, draw)
    );
    openSheet("Attach from Google Drive", h("div", { class: "stack" }, crumb, q, out), { guard: false });
    load();
  }

  /* ===== the ready texts: change them, add one, take one out ===== */
  function textsSheet() {
    var l = clone(mailTexts()),
      box = h("div", { class: "stack" });
    function draw() {
      fill(
        box,
        l.map(function (x, n) {
          var t = inp("tx-t" + n, "text", x.t, {
              placeholder: "For example: first mail to a builder",
              "aria-label": "Used for"
            }),
            s = inp("tx-s" + n, "text", x.s, { placeholder: "Subject", "aria-label": "Subject" }),
            b = area("tx-b" + n, x.b, 7);
          b.setAttribute("aria-label", "Text");
          t.classList.add("hd");
          [
            [t, "t"],
            [s, "s"],
            [b, "b"]
          ].forEach(function (p) {
            p[0].addEventListener("input", function () {
              x[p[1]] = p[0].value;
            });
          });
          return h(
            "div",
            { class: "irow" },
            t,
            s,
            b,
            h(
              "div",
              { class: "actions" },
              btn(
                "Take out",
                "trash-2",
                function () {
                  l.splice(n, 1);
                  markDirty();
                  draw();
                },
                "small danger"
              )
            )
          );
        })
      );
    }
    async function save() {
      var r = l
        .map(function (x) {
          return { t: x.t.trim(), s: x.s.trim(), b: x.b.trim() };
        })
        .filter(function (x) {
          return x.t && x.b;
        });
      var ok = await write(
        function () {
          return r.length
            ? db.doc("settings/texts").set({ list: r, by: who(), at: stamp() })
            : db.doc("settings/texts").delete();
        },
        r.length ? "Ready texts saved" : "The first texts are back"
      );
      if (ok) closeSheet();
    }
    draw();
    return openSheet(
      "Ready texts",
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "note" },
          "These words are filled in from the lead: [company], [project], [opening] (a sentence about the stage of the building) and [first date] (the day of your first mail)."
        ),
        box,
        h(
          "div",
          null,
          btn("Add a text", "plus", function () {
            l.push({ t: "", s: "", b: "" });
            markDirty();
            draw();
          })
        )
      ),
      { wide: true, foot: [btn("Save texts", null, save, "primary grow")] }
    );
  }

  /* ===== a mail that went out ===== */
  function sentPill(m) {
    return m.how === "sent" ? pill("Sent", "ok") : pill("Opened in mail app", "warn");
  }
  function sentSheet(m0) {
    var m = byId(S.sent, m0.id) || m0,
      l = m.lead && byId(S.leads, m.lead),
      again = function (x) {
        return function () {
          closeSheet(function () {
            mailSheet(Object.assign({ lead: l ? l.id : "", cust: m.cust }, x));
          });
        };
      };
    return openSheet(
      m.subject || "Mail",
      h(
        "div",
        { class: "stack" },
        h("div", { class: "pills" }, sentPill(m), l ? pill("Lead: " + (l.company || l.name), "") : null),
        h(
          "ul",
          { class: "kept" },
          [
            ["To", m.to],
            ["Cc", m.cc],
            [
              "When",
              longDate(iso(new Date(m.at))) +
                ", " +
                new Date(m.at).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })
            ],
            ["From", m.by]
          ]
            .filter(function (x) {
              return x[1];
            })
            .map(function (x) {
              return h("li", null, h("b", null, x[0]), h("span", null, x[1]));
            })
        ),
        h("div", { class: "mailtext" }, m.text || ""),
        (m.files || []).length
          ? [
              h("h4", null, "Files"),
              h(
                "ul",
                { class: "flist" },
                m.files.map(function (n) {
                  var a = (m.keys || []).map(keyAtt).filter(function (a) {
                    return a && a.name === n;
                  })[0];
                  return a
                    ? lineBtn(a.icon, n, "Open the PDF or the form", null, function () {
                        var x = madeHere().filter(function (d) {
                          return a.key.indexOf(d.key) === 0;
                        })[0];
                        if (x) docFile(x);
                      })
                    : h(
                        "li",
                        null,
                        h("div", { class: "rowlab" }, ic("file"), h("span", { class: "grow" }, h("b", null, n)))
                      );
                })
              )
            ]
          : null
      ),
      {
        guard: false,
        foot: [
          btn(
            "Send again",
            "mail",
            again({
              title: "Send again",
              to: m.to,
              cc: m.cc,
              subject: m.subject,
              text: m.text,
              files: (m.keys || []).map(keyAtt)
            }),
            "grow"
          ),
          btn(
            "Follow up",
            "message-circle",
            again({
              title: "Follow up",
              to: m.to,
              cc: m.cc,
              subject: (/^(re|following up):/i.test(m.subject || "") ? "" : "Following up: ") + (m.subject || ""),
              text: l
                ? fillText(
                    (
                      mailTexts().filter(function (t) {
                        return /follow/i.test(t.t);
                      })[0] || { b: "" }
                    ).b,
                    l
                  )
                : "Dear " +
                  (m.cust || "Sir or Madam") +
                  ",\n\nWe wrote to you on " +
                  dayText(iso(new Date(m.at))) +
                  " about: " +
                  (m.subject || "") +
                  ". Did you have time to look at it?" +
                  signOff()
            }),
            "primary grow"
          ),
          delBtn(async function () {
            var ok = await write(function () {
              return db.collection("sent").doc(m.id).delete();
            }, "Taken out of this list. The mail itself stays in Gmail.");
            if (ok) closeSheet();
          }, "Remove")
        ]
      }
    );
  }

  /* ===== Mail page ===== */
  function mailView() {
    var root = h("div", { class: "stack" }),
      head = h("div", { class: "bar" }),
      body = h("div", { class: "stack" }),
      list = h("div", { class: "stack" }),
      write1 = null;
    var q = h("input", {
      class: "search",
      type: "search",
      id: "mailSearch",
      placeholder: "Search address, subject or text",
      "aria-label": "Search mails",
      oninput: typed(
        function (v) {
          VS.mailQ = v;
        },
        function () {
          rows();
        }
      )
    });
    function rows() {
      var s = String(VS.mailQ || "")
          .trim()
          .toLowerCase(),
        r = S.sent
          .filter(function (m) {
            return (
              !s ||
              [m.to, m.cc, m.subject, m.text, m.cust, (m.files || []).join(" ")].join(" ").toLowerCase().indexOf(s) >= 0
            );
          })
          .sort(function (a, b) {
            return String(b.at).localeCompare(String(a.at));
          }),
        p = paged(r, "sent", 25, s, rows, list);
      if (!r.length) {
        list.replaceChildren(
          emptyMsg(
            "sent",
            0,
            S.sent.length ? "No mail matches." : "No mails yet. What you send from the app is listed here."
          )
        );
        return;
      }
      fill(
        list,
        h(
          "ul",
          { class: "flist box" },
          p.rows.map(function (m) {
            var n = (m.files || []).length;
            return lineBtn(
              "mail",
              m.subject || "Mail",
              [m.cust, m.to, fmtDate(iso(new Date(m.at))), n ? n + (n === 1 ? " file" : " files") : ""]
                .filter(Boolean)
                .join(" · "),
              m.how === "sent" ? null : sentPill(m),
              function () {
                sentSheet(m);
              }
            );
          })
        ),
        p.bar
      );
    }
    function draw() {
      if (q.value !== String(VS.mailQ || "")) q.value = VS.mailQ || "";
      var tab = VS.mailTab || "new";
      head.replaceChildren(
        seg(
          [
            ["new", "Write a mail"],
            ["sent", "Sent" + (S.sent.length ? " (" + S.sent.length + ")" : "")]
          ],
          tab,
          function (v) {
            VS.mailTab = v;
            draw();
          },
          "Mail"
        )
      );
      if (tab === "new") {
        if (!write1) {
          write1 = mailForm({
            page: true,
            done: function () {
              VS.mailTab = "sent";
              draw();
            }
          });
          write1.box = h("section", { class: "box compose" }, write1.el, h("div", { class: "footrow" }, write1.foot));
        }
        if (body.firstChild !== write1.box) body.replaceChildren(write1.box);
        write1.refresh();
      } else {
        if (body.firstChild !== q) body.replaceChildren(q, list);
        rows();
      }
    }
    root.append(head, body);
    window.JF_SYNC.onChange(function () {
      if (LOGIN && current === "mail" && write1 && (VS.mailTab || "new") === "new") write1.refresh();
    });
    return {
      title: function () {
        return "Mail";
      },
      sub: function () {
        return "Write to customers, with documents or files attached";
      },
      el: root,
      refresh: draw
    };
  }

  /* ==========================================================
   PART 22. GST, WARRANTY, MOU AND AMC
   The other records
   ========================================================== */
  /* ===== GST summary ===== */
  function tbl(head, rows, rcols) {
    return h(
      "div",
      { class: "table-wrap" },
      h(
        "table",
        null,
        h(
          "thead",
          null,
          h(
            "tr",
            null,
            head.map(function (x, i) {
              return h("th", { class: rcols.indexOf(i) >= 0 ? "r" : "" }, x);
            })
          )
        ),
        h(
          "tbody",
          null,
          rows.map(function (r) {
            return h(
              "tr",
              { class: r.tot ? "tot" : "" },
              (r.c || r).map(function (x, i) {
                return h("td", { class: rcols.indexOf(i) >= 0 ? "r num" : "" }, x);
              })
            );
          })
        )
      )
    );
  }
  function gstDraw(box) {
    var m = VS.gstMonth || thisMonth();
    VS.gstMonth = m;
    var g = gstData(m),
      itc = byId(S.itc, m) || {};
    if (box.contains(document.activeElement) && /^itc-/.test(document.activeElement.id || "")) return;
    var mi = h("input", {
      class: "search",
      type: "month",
      id: "gstMonth",
      "aria-label": "Month",
      value: m,
      onchange: function (e) {
        VS.gstMonth = e.target.value || m;
        gstDraw(box);
      }
    });
    var sec = function (n, o) {
      return [n, String(o.n), m2(o.t), m2(o.c), m2(o.s), m2(o.i)];
    };
    var itcIn = function (k, lab) {
      return fld(
        lab + " credit (₹)",
        h("input", {
          type: "number",
          inputmode: "decimal",
          step: "any",
          id: "itc-" + k,
          value: itc[k] == null ? "" : itc[k],
          onchange: function (e) {
            var o = Object.assign({}, byId(S.itc, m) || {});
            delete o.id;
            o[k] = e.target.value === "" ? null : num(e.target.value);
            e.target.blur();
            write(function () {
              return db.collection("itc").doc(m).set(o);
            }, "Saved");
          }
        })
      );
    };
    var net = [r2(g.tot.c - num(itc.cgst)), r2(g.tot.s - num(itc.sgst)), r2(g.tot.i - num(itc.igst))],
      bt = buyTax(m),
      same = ["cgst", "sgst", "igst"].every(function (k) {
        return num(itc[k]) === bt[k];
      });
    box.replaceChildren(
      bar(
        mi,
          btn(
            "Share",
            "share",
            function () {
              shareSheet9({
                title: "the GST summary",
                name: "GST summary " + m,
                key: "report/gst/" + m,
                pdf: function () {
                  return pdfGst(m, byId(S.itc, m) || {});
                },
                xls: function () {
                  return xlsGst(m, byId(S.itc, m) || {});
                }
              });
            },
            "primary"
          )
      ),
      h(
        "section",
        { class: "box" },
        h("div", { class: "boxhd" }, h("h2", null, "Sales")),
        tbl(
          ["Section", "Invoices", "Taxable", "CGST", "SGST", "IGST"],
          [sec("B2B (registered)", g.B2B), sec("B2C (unregistered)", g.B2C)].concat(
            g.less.map(function (o) {
              return sec("Less: credit notes (" + g.CN.n + ")", o);
            }),
            [{ tot: 1, c: sec("Total", g.tot) }]
          ),
          [1, 2, 3, 4, 5]
        )
      ),
      h(
        "section",
        { class: "box" },
        h("div", { class: "boxhd" }, h("h2", null, "By GST rate")),
        g.rates.length
          ? tbl(
              ["GST rate", "Taxable", "CGST", "SGST", "IGST"],
              g.rates.map(function (r) {
                return [r.rate + "%", m2(r.t), m2(r.c), m2(r.s), m2(r.i)];
              }),
              [1, 2, 3, 4]
            )
          : h("p", { class: "sub" }, "No tax invoices in this month.")
      ),
      h(
        "section",
        { class: "box" },
        h("div", { class: "boxhd" }, h("h2", null, "Tax to pay")),
        h("p", { class: "sub" }, "Input tax credit from GSTR-2B"),
        h("div", { class: "grid3" }, itcIn("cgst", "CGST"), itcIn("sgst", "SGST"), itcIn("igst", "IGST")),
        bt.n
          ? h(
              "div",
              { class: "note-bar soft" },
              ic("shopping-cart"),
              h(
                "span",
                null,
                "On your " +
                  bt.n +
                  (bt.n === 1 ? " purchase" : " purchases") +
                  " of this month: CGST " +
                  m2(bt.cgst) +
                  ", SGST " +
                  m2(bt.sgst) +
                  (bt.igst ? ", IGST " + m2(bt.igst) : "") +
                  ". Compare it with GSTR-2B."
              ),
              same
                ? null
                : btn(
                    "Fill in",
                    null,
                    function () {
                      return write(function () {
                        return db
                          .collection("itc")
                          .doc(m)
                          .set(bare(byId(S.itc, m) || {}, { cgst: bt.cgst, sgst: bt.sgst, igst: bt.igst }));
                      }, "Filled in from your purchases");
                    },
                    "small"
                  )
            )
          : null,
        tbl(
          ["", "CGST", "SGST", "IGST"],
          [
            ["Output tax", m2(g.tot.c), m2(g.tot.s), m2(g.tot.i)],
            { tot: 1, c: ["Net tax to pay", m2(net[0]), m2(net[1]), m2(net[2])] }
          ],
          [1, 2, 3]
        ),
        h(
          "p",
          { class: "note" },
          "Only tax invoices and their credit notes are counted. The net figure is a simple difference. IGST credit can be set off against CGST and SGST in a fixed order, so confirm with your CA before paying."
        )
      )
    );
  }

  /* ===== Warranty ===== */
  function warrantyView() {
    var list = h("div", { class: "cards" }),
      root = h(
        "div",
        { class: "stack" },
        bar(
          btn(
            "New certificate",
            "plus",
            function () {
              warrantySheet(null);
            },
            "primary"
          ),
          takeBtn("warranties")
        ),
        list
      );
    function draw() {
      var ends = {};
      warrantyEnds().forEach(function (x) {
        if (x.d >= -30 && ends[x.w.id] === undefined) ends[x.w.id] = x;
      });
      var rows = S.warranties.slice().sort(function (a, b) {
        return (b.issueDate || "").localeCompare(a.issueDate || "");
      });
      list.replaceChildren.apply(
        list,
        rows.length
          ? rows.map(function (w) {
              var due = w.nextInspection ? diffDays(parse(w.nextInspection), today()) : null;
              return h(
                "article",
                { class: "box dcard" },
                K.byLine("warranties/" + w.id),
                h(
                  "button",
                  {
                    type: "button",
                    class: "dgo",
                    onclick: function () {
                      warrantySheet(w);
                    }
                  },
                  h(
                    "span",
                    { class: "row" },
                    h("b", null, w.custName || "Customer"),
                    h("b", { class: "num" }, "No. " + (w.certNo || ""))
                  ),
                  h(
                    "span",
                    { class: "sub" },
                    (w.items || [])
                      .map(function (i) {
                        return (i.qty || "") + " × " + (i.desc || "");
                      })
                      .join(", ")
                  ),
                  h(
                    "span",
                    { class: "pills" },
                    pill("Issued " + fmtDate(w.issueDate), ""),
                    due != null ? pill("Inspection " + rel(due), due < 0 ? "bad" : due <= 30 ? "warn" : "ok") : null,
                    ends[w.id] && ends[w.id].d <= mailSet().before
                      ? pill(
                          "Warranty " + (ends[w.id].d < 0 ? "ended " : "ends ") + fmtDate(ends[w.id].to),
                          ends[w.id].d < 0 ? "bad" : "warn"
                        )
                      : null
                  )
                ),
                h(
                  "div",
                  { class: "actions" },
                  sendBtns("warranties", w),
                  btn(
                    "Add visit",
                    "hard-hat",
                    function () {
                      visitSheet(null, { from: "warranties/" + w.id });
                    },
                    "small"
                  ),
                  ends[w.id] && ends[w.id].d <= mailSet().before && !ends[w.id].done
                    ? btn(
                        "Warranty ends",
                        "shield-alert",
                        function () {
                          endSheet(w);
                        },
                        "small dark"
                      )
                    : null
                )
              );
            })
          : [
              emptyMsg(
                "warranties",
                0,
                "No certificates yet. Tap New certificate to issue one for equipment you supplied."
              )
            ]
      );
    }
    return {
      title: function () {
        return "Warranty";
      },
      sub: function () {
        return "Certificates for supplied equipment";
      },
      el: root,
      refresh: draw
    };
  }
  function wName(w) {
    return "Warranty Certificate " + (w.certNo || "") + " " + (w.custName || "");
  }
  function warrantySheet(w0, asCopy) {
    var isNew = !w0 || asCopy,
      b = biz();
    var d = w0
      ? clone(w0)
      : {
          certNo: nextCert(),
          issueDate: iso(today()),
          title: "FIRE EXTINGUISHER SUPPLY & INSTALLATION",
          intro: wintro(),
          helpline: b.phone,
          place: b.place,
          items: [
            {
              desc: "",
              qty: "",
              unit: "No.",
              serial: "",
              years: 2,
              from: iso(today()),
              to: addYearsMinusDay(iso(today()), 2),
              remarks: "Good condition"
            }
          ]
        };
    if (asCopy) {
      d.certNo = nextCert();
      d.issueDate = iso(today());
    }
    if (!d.installDate) d.installDate = d.issueDate;
    if (!d.nextInspection) d.nextInspection = addYear(d.installDate, 1);
    var items = (d.items || []).map(function (i) {
      return Object.assign({}, i);
    });
    var f = {
      no: inp("w-no", "text", d.certNo),
      issue: inp("w-issue", "date", d.issueDate),
      inv: inp("w-inv", "text", d.invoiceNo, { list: "invList", autocomplete: "off" }),
      title: inp("w-title", "text", d.title),
      name: inp("w-cname", "text", d.custName),
      addr: area("w-caddr", d.custAddress, 2),
      site: inp("w-site", "text", d.site),
      contact: inp("w-contact", "text", d.contact),
      intro: area("w-intro", d.intro || wintro(), 3),
      install: inp("w-install", "date", d.installDate),
      next: inp("w-next", "date", d.nextInspection),
      help: inp("w-help", "text", d.helpline),
      place: inp("w-place", "text", d.place || b.place)
    };
    var dlist = h(
        "datalist",
        { id: "invList" },
        S.invoices
          .filter(function (i) {
            return i.docType === "TAX INVOICE";
          })
          .map(function (i) {
            return h("option", { value: i.no }, i.custName || "");
          })
      ),
      plist = h(
        "datalist",
        { id: "w-items" },
        S.items
          .filter(function (i) {
            return (i.kind || "Equipment") === "Equipment";
          })
          .sort(byName)
          .map(function (i) {
            return h("option", { value: i.name });
          })
      );
    var itemsBox = h("div", { class: "stack" });
    function drawItems() {
      itemsBox.replaceChildren.apply(
        itemsBox,
        items.map(function (it, idx) {
          var inputs = {};
          function bind(el, k, after) {
            el.addEventListener("input", function () {
              it[k] = el.value;
              if (after) after();
            });
            return el;
          }
          function recalc() {
            if (it.from && num(it.years)) {
              it.to = addYearsMinusDay(it.from, num(it.years));
              inputs.to.value = it.to;
            }
          }
          inputs.to = bind(
            h("input", { id: "wt-" + idx, type: "date", "aria-label": "Valid to", value: it.to || "" }),
            "to"
          );
          return h(
            "div",
            { class: "irow" },
            bind(
              h("input", {
                id: "wd-" + idx,
                type: "text",
                list: "w-items",
                placeholder: "Product description, for example ABC Fire Extinguisher, Cap. 6 kg (New)",
                "aria-label": "Product description",
                value: it.desc || ""
              }),
              "desc"
            ),
            h(
              "div",
              { class: "grid3" },
              fld(
                "Quantity",
                bind(
                  h("input", {
                    id: "wq-" + idx,
                    type: "number",
                    inputmode: "decimal",
                    value: it.qty == null ? "" : it.qty
                  }),
                  "qty"
                )
              ),
              fld("Unit", bind(h("input", { id: "wu-" + idx, type: "text", value: it.unit || "" }), "unit")),
              fld(
                "Warranty (years)",
                bind(
                  h("input", {
                    id: "wy-" + idx,
                    type: "number",
                    inputmode: "decimal",
                    value: it.years == null ? "" : it.years
                  }),
                  "years",
                  recalc
                )
              )
            ),
            fld(
              "Serial / batch numbers",
              bind(h("textarea", { id: "ws-" + idx, rows: 2, value: it.serial || "" }), "serial")
            ),
            h(
              "div",
              { class: "grid3" },
              fld(
                "Valid from",
                bind(h("input", { id: "wf-" + idx, type: "date", value: it.from || "" }), "from", recalc)
              ),
              fld("Valid to", inputs.to),
              fld("Remarks", bind(h("input", { id: "wr-" + idx, type: "text", value: it.remarks || "" }), "remarks"))
            ),
            h(
              "div",
              { class: "actions" },
              btn(
                "Remove product",
                "trash-2",
                function () {
                  items.splice(idx, 1);
                  markDirty();
                  drawItems();
                },
                "small danger"
              )
            )
          );
        })
      );
    }
    f.install.addEventListener("change", function () {
      f.next.value = addYear(f.install.value, 1);
    });
    /* choosing one of your invoices fills in the customer when those boxes are still empty */
    f.inv.addEventListener("change", function () {
      var i = S.invoices.filter(function (x) {
        return x.docType === "TAX INVOICE" && x.no === f.inv.value.trim();
      })[0];
      if (!i || f.name.value.trim()) return;
      f.name.value = i.custName || "";
      f.addr.value = f.addr.value || i.custAddress || "";
      f.contact.value = f.contact.value || i.custPhone || "";
    });
    var cp = custPicker(function (c) {
      f.name.value = c.name || "";
      f.addr.value = c.address || "";
      f.site.value = f.site.value || (c.address || "").split(",").slice(-2).join(",").trim();
      f.contact.value = c.phone || f.contact.value;
    });
    var tick = signTicks(d, isNew, "w");
    function snap() {
      return {
        certNo: f.no.value.trim(),
        issueDate: f.issue.value || iso(today()),
        invoiceNo: f.inv.value.trim(),
        title: f.title.value.trim(),
        custName: f.name.value.trim(),
        custAddress: f.addr.value.trim(),
        site: f.site.value.trim(),
        contact: f.contact.value.trim(),
        intro: f.intro.value.trim(),
        installDate: f.install.value || null,
        nextInspection: f.next.value || null,
        helpline: f.help.value.trim(),
        place: f.place.value.trim(),
        esign: tick.get().esign,
        seal: tick.get().seal,
        items: items
          .filter(function (i) {
            return (i.desc || "").trim();
          })
          .map(function (i) {
            return {
              desc: i.desc.trim(),
              qty: num(i.qty),
              unit: (i.unit || "").trim(),
              serial: (i.serial || "").trim(),
              years: num(i.years),
              from: i.from || null,
              to: i.to || null,
              remarks: (i.remarks || "").trim()
            };
          })
      };
    }
    async function save(look) {
      var s = snap();
      if (look) return isNew ? s : Object.assign({ id: w0.id }, s);
      if (!s.certNo || !s.custName) {
        toast("Add the certificate number and customer name", true);
        return null;
      }
      var id = isNew ? newId("warranties") : w0.id;
      var ok = await write(function () {
        return db.collection("warranties").doc(id).set(s);
      }, "Certificate saved");
      if (!ok) return null;
      window.JF_SYNC.queuePdf("warranties/" + id);
      return Object.assign({ id: id }, s);
    }
    var body = h(
      "div",
      { class: "stack" },
      dlist,
      plist,
      h(
        "div",
        { class: "grid3" },
        fld("Certificate no.", f.no),
        fld("Date of issue", f.issue),
        fld("Invoice no.", f.inv)
      ),
      fld("Certificate subtitle", f.title),
      h("h4", null, "Customer"),
      cp,
      h(
        "div",
        { class: "grid2 one" },
        fld("Customer name", f.name),
        fld("Contact person and phone", f.contact),
        fld("Address", f.addr),
        fld("Site of installation", f.site)
      ),
      fld("Warranty statement", f.intro),
      h("h4", null, "Products"),
      itemsBox,
      h(
        "div",
        null,
        btn("Add product", "plus", function () {
          items.push({
            desc: "",
            qty: "",
            unit: "No.",
            serial: "",
            years: 2,
            from: f.install.value || iso(today()),
            to: addYearsMinusDay(f.install.value || iso(today()), 2),
            remarks: "Good condition"
          });
          markDirty();
          drawItems();
        })
      ),
      h(
        "div",
        { class: "grid2" },
        fld("Date of installation", f.install),
        fld("Next inspection due", f.next),
        fld("Helpline", f.help),
        fld("Place", f.place)
      ),
      tick.el,
      h("p", { class: "note" }, "The terms and conditions come from the Settings page and can be edited there."),
      isNew
        ? null
        : h(
            "div",
            { class: "actions" },
            btn("Make a copy", "copy", function () {
              closeSheet(function () {
                warrantySheet(w0, true);
              });
            }),
            delBtn(async function () {
              var ok = await write(function () {
                return db.collection("warranties").doc(w0.id).delete();
              }, "Deleted");
              if (ok) {
                window.JF_SYNC.queuePdf("warranties/" + w0.id);
                closeSheet();
              }
            })
          )
    );
    drawItems();
    return openSheet(isNew ? "New warranty certificate" : "Warranty certificate " + (d.certNo || ""), body, {
      wide: true,
      rec: w0 && w0.id && !isNew ? "warranties/" + w0.id : null, foot: [saveBtn("warranties", save)]
    });
  }

  /* ===== MOU ===== */
  function mouName(m) {
    return "MOU " + ((m.fields && m.fields.p2Name) || "");
  }
  function mouView() {
    var list = h("div", { class: "cards" }),
      root = h(
        "div",
        { class: "stack" },
        bar(
          btn(
            "New MOU from template",
            "plus",
            function () {
              mouSheet(null);
            },
            "primary"
          ),
          takeBtn("mous")
        ),
        list
      );
    function draw() {
      var rows = S.mous.slice().sort(function (a, b) {
        return (b.updated || "").localeCompare(a.updated || "");
      });
      list.replaceChildren.apply(
        list,
        rows.length
          ? rows.map(function (m) {
              var f = m.fields || {};
              return h(
                "article",
                { class: "box dcard" },
                K.byLine("mous/" + m.id),
                h(
                  "button",
                  {
                    type: "button",
                    class: "dgo",
                    onclick: function () {
                      mouSheet(m);
                    }
                  },
                  h(
                    "span",
                    { class: "row" },
                    h("b", null, m.title || "MOU"),
                    pill(m.status || "Draft", m.status === "Signed" ? "ok" : m.status === "Sent" ? "warn" : "")
                  ),
                  h(
                    "span",
                    { class: "sub" },
                    (f.p2Name || "Second party not set") +
                      " · " +
                      (f.commission || "?") +
                      "% commission · " +
                      (m.sections || []).length +
                      " sections"
                  )
                ),
                h(
                  "div",
                  { class: "actions" },
                  sendBtns("mous", m)
                )
              );
            })
          : [emptyMsg("mous", 0, "No MOUs yet. Tap New MOU from template to start, then edit any clause.")]
      );
    }
    return {
      title: function () {
        return "MOU";
      },
      sub: function () {
        return "Agreements with editable clauses";
      },
      el: root,
      refresh: draw
    };
  }
  function mouSheet(m0) {
    var isNew = !m0;
    var d = m0
      ? clone(m0)
      : {
          title: "MOU - Marketing & Referral Commission",
          subtitle: "Marketing & Referral Commission Agreement",
          status: "Draft",
          fields: Object.assign({}, MOU_DEFAULT, { p1Name: biz().name }),
          sections: MOU_SECTIONS.map(function (s) {
            return { h: s[0], t: s[1] };
          })
        };
    var fields = Object.assign({}, MOU_DEFAULT, d.fields || {}),
      secs = d.sections.map(function (s) {
        return { h: s.h, t: s.t };
      });
    var f = {
      title: inp("m-title", "text", d.title),
      sub: inp("m-sub", "text", d.subtitle),
      status: sel(["Draft", "Sent", "Signed"], d.status || "Draft", "m-status")
    };
    var fbox = h(
      "div",
      { class: "grid3 mouf" },
      MOU_FIELDS.map(function (p) {
        var el =
          p[0] === "gstBasis"
            ? sel(["excluding", "including"], fields.gstBasis, "mf-gstBasis")
            : h("input", { id: "mf-" + p[0], type: "text", value: fields[p[0]] || "" });
        el.addEventListener("input", function () {
          fields[p[0]] = el.value;
        });
        el.addEventListener("change", function () {
          fields[p[0]] = el.value;
        });
        var w = fld(p[1], el);
        if (/^p[12]/.test(p[0])) w.classList.add("full");
        return w;
      })
    );
    var sbox = h("div", { class: "stack" });
    function move(i, k) {
      secs.splice(i + k, 0, secs.splice(i, 1)[0]);
      markDirty();
      drawSecs();
    }
    function drawSecs() {
      sbox.replaceChildren.apply(
        sbox,
        secs.map(function (s, idx) {
          var hd = h("input", {
              class: "hd",
              id: "mh-" + idx,
              type: "text",
              placeholder: "Heading (leave blank for none)",
              "aria-label": "Heading",
              value: s.h || ""
            }),
            tx = h("textarea", { id: "mt-" + idx, "aria-label": "Clause text", value: s.t || "" });
          hd.addEventListener("input", function () {
            s.h = hd.value;
          });
          tx.addEventListener("input", function () {
            s.t = tx.value;
            autoGrow(tx);
          });
          setTimeout(function () {
            autoGrow(tx);
          }, 0);
          return h(
            "div",
            { class: "irow" },
            hd,
            tx,
            h(
              "div",
              { class: "actions" },
              idx > 0
                ? btn(
                    "Move up",
                    null,
                    function () {
                      move(idx, -1);
                    },
                    "small"
                  )
                : null,
              idx < secs.length - 1
                ? btn(
                    "Move down",
                    null,
                    function () {
                      move(idx, 1);
                    },
                    "small"
                  )
                : null,
              btn(
                "Remove",
                null,
                function () {
                  secs.splice(idx, 1);
                  markDirty();
                  drawSecs();
                },
                "small danger"
              )
            )
          );
        })
      );
    }
    function snap() {
      return {
        title: f.title.value.trim() || "MOU",
        subtitle: f.sub.value.trim(),
        status: f.status.value,
        fields: fields,
        sections: secs.map(function (s) {
          return { h: s.h, t: s.t };
        }),
        updated: iso(today())
      };
    }
    async function save(look) {
      if (look) return isNew ? snap() : Object.assign({ id: m0.id }, snap());
      var id = isNew ? newId("mous") : m0.id,
        s = snap(),
        ok = await write(function () {
          return db.collection("mous").doc(id).set(s);
        }, "MOU saved");
      if (!ok) return null;
      window.JF_SYNC.queuePdf("mous/" + id);
      return Object.assign({ id: id }, s);
    }
    var body = h(
      "div",
      { class: "stack" },
      h(
        "div",
        { class: "grid3 one" },
        fld("Document name", f.title),
        fld("Subtitle on PDF", f.sub),
        fld("Status", f.status)
      ),
      h("h4", null, "Fill in the details"),
      h(
        "p",
        { class: "note" },
        "These fill the {curly brace} blanks in the clauses below. Empty ones print as a blank line you can write on."
      ),
      fbox,
      h("h4", null, "Clauses (edit any text)"),
      sbox,
      h(
        "div",
        { class: "actions" },
        btn("Add clause", "plus", function () {
          secs.splice(Math.max(0, secs.length - 1), 0, { h: "", t: "" });
          markDirty();
          drawSecs();
        }),
        isNew
          ? null
          : delBtn(async function () {
              var ok = await write(function () {
                return db.collection("mous").doc(m0.id).delete();
              }, "MOU deleted");
              if (ok) {
                window.JF_SYNC.queuePdf("mous/" + m0.id);
                closeSheet();
              }
            }, "Delete MOU")
      )
    );
    drawSecs();
    openSheet(isNew ? "New MOU" : "Edit MOU", body, { wide: true, rec: m0 && m0.id && !isNew ? "mous/" + m0.id : null, foot: [saveBtn("mous", save)] });
  }

  /* ===== AMC ===== */
  function amcView() {
    var list = h("div", { class: "cards" }),
      root = h(
        "div",
        { class: "stack" },
        bar(
          btn(
            "Add AMC",
            "plus",
            function () {
              amcSheet(null);
            },
            "primary"
          ),
          takeBtn("amc")
        ),
        list
      );
    function draw() {
      var rows = S.amc
        .map(function (a) {
          return { a: a, i: amcInfo(a) };
        })
        .sort(function (x, y) {
          return (x.i.days == null ? 9e6 : x.i.days) - (y.i.days == null ? 9e6 : y.i.days);
        });
      list.replaceChildren.apply(
        list,
        rows.length
          ? rows.map(function (x) {
              var a = x.a,
                i = x.i;
              return h(
                "article",
                { class: "box dcard" },
                K.byLine("amc/" + a.id),
                h(
                  "button",
                  {
                    type: "button",
                    class: "dgo",
                    onclick: function () {
                      amcSheet(a);
                    }
                  },
                  h("span", { class: "row" }, h("b", null, a.client || "Unnamed client"), pill(i.label, i.cls)),
                  h(
                    "span",
                    { class: "sub" },
                    [a.equipment && a.equipment + (a.qty ? " × " + a.qty : ""), a.site].filter(Boolean).join(" · ")
                  ),
                  h(
                    "span",
                    { class: "sub" },
                    i.next ? "Next service " + fmtDate(i.next) + ", " + rel(i.days) : "Add the last service date"
                  )
                ),
                h(
                  "div",
                  { class: "actions" },
                  i.next
                    ? btn(
                        "Serviced today",
                        "check",
                        function () {
                          write(function () {
                            return db
                              .collection("amc")
                              .doc(a.id)
                              .update({ last: iso(today()) });
                          }, "Marked serviced today");
                        },
                        "small"
                      )
                    : null,
                  btn(
                    "Add visit",
                    "hard-hat",
                    function () {
                      visitSheet(null, { from: "amc/" + a.id });
                    },
                    "small"
                  )
                )
              );
            })
          : [
              emptyMsg(
                "amc",
                0,
                "No AMC yet. Add each system you service, with its last service date and how often it is due."
              )
            ]
      );
    }
    return {
      title: function () {
        return "AMC";
      },
      sub: function () {
        return "Annual maintenance due dates";
      },
      el: root,
      refresh: draw
    };
  }
  function amcSheet(a) {
    var isNew = !a,
      d = a || { equipment: "Extinguishers", every: 12, qty: 1 };
    var f = {
        client: inp("a-client", "text", d.client, { list: "a-cust", autocomplete: "off" }),
        site: inp("a-site", "text", d.site),
        equip: sel(EQUIP, d.equipment, "a-equip"),
        qty: inp("a-qty", "number", d.qty, { inputmode: "numeric", min: "0" }),
        last: inp("a-last", "date", d.last),
        every: inp("a-every", "number", d.every, { inputmode: "numeric", min: "1" }),
        phone: inp("a-phone", "tel", d.phone),
        notes: area("a-notes", d.notes, 3)
      },
      nn = h("p", { class: "note" });
    function upd() {
      var i = amcInfo({ last: f.last.value, every: num(f.every.value) });
      nn.textContent = i.next ? "Next service due " + fmtDate(i.next) + " (" + rel(i.days) + ")" : "";
    }
    f.last.addEventListener("input", upd);
    f.every.addEventListener("input", upd);
    upd();
    async function save() {
      if (!f.client.value.trim()) {
        toast("Add the client name", true);
        return;
      }
      var id = isNew ? newId("amc") : a.id;
      var ok = await write(function () {
        return db
          .collection("amc")
          .doc(id)
          .set({
            client: f.client.value.trim(),
            site: f.site.value.trim(),
            equipment: f.equip.value,
            qty: f.qty.value === "" ? null : num(f.qty.value),
            last: f.last.value || null,
            every: f.every.value === "" ? null : num(f.every.value),
            phone: f.phone.value.trim(),
            notes: f.notes.value.trim()
          });
      }, "AMC saved");
      if (ok) closeSheet();
    }
    return openSheet(
      isNew ? "New AMC" : "Edit AMC",
      h(
        "div",
        { class: "stack" },
        custList("a-cust"),
        h(
          "div",
          { class: "grid2" },
          fld("Client", f.client),
          fld("Site or address", f.site),
          fld("Equipment", f.equip),
          fld("Quantity", f.qty),
          fld("Last service", f.last),
          fld("Service every (months)", f.every)
        ),
        nn,
        fld("Contact phone", f.phone),
        fld("Notes", f.notes)
      ),
      {
        rec: a && a.id && !isNew ? "amc/" + a.id : null, foot: [
          btn("Save", null, save, "primary grow"),
          isNew
            ? null
            : delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("amc").doc(a.id).delete();
                }, "Deleted");
                if (ok) closeSheet();
              })
        ]
      }
    );
  }

  /* ==========================================================
   PART 23. LEADS
   Enquiries and building projects, mail and call for each one, bringing in the leads from Claude
   ========================================================== */
  /* ===== Leads =====
   Enquiries typed in here, and the leads collected in Claude, brought in with one file. Each one can be mailed, called and followed up. */
  var BUILDS = ["Planned", "Registered", "Approved", "Tendered", "Contract won", "Started", "Under construction"],
    MAYMAIL = [
      ["", "May be mailed"],
      ["auto", "In the automatic mailer"],
      ["no", "Do not mail"]
    ];
  function leadName(l) {
    return l.company || l.name || "Unnamed lead";
  }
  /* phone numbers in a text, ready for a call. Landlines keep their area code. */
  function phonesIn(t) {
    var out = [];
    String(t || "")
      .split(/\s*(?:\/|,|;|\bor\b|WhatsApp)\s*/i)
      .forEach(function (x) {
        var d = x.replace(/\(.*?\)/g, "").replace(/[^\d+]/g, ""),
          w = waNumber(x);
        if (w) out.push(["+" + w, x.replace(/\(.*?\)/g, "").trim()]);
        else if (/^0\d{9,10}$/.test(d)) out.push(["+91" + d.slice(1), x.replace(/\(.*?\)/g, "").trim()]);
      });
    return out;
  }
  function mailMark(l) {
    var s = sentTo(l);
    if (s.length) return pill((s[0].how === "sent" ? "Mailed " : "Opened in mail app ") + whenSent(s[0]), "ok");
    return l.mail === "no" ? pill("Do not mail", "bad") : l.mail === "auto" ? pill("In the mailer", "warn") : null;
  }
  /* which of the ready texts fits: the kind of building decides, and a follow-up when a mail went out already */
  function leadText(l) {
    var T = mailTexts(),
      of = function (re) {
        return T.filter(function (t) {
          return re.test(t.t);
        })[0];
      },
      k = String(l.kind || "").toLowerCase();
    return (
      (sentTo(l).length ? of(/follow/i) : null) ||
      (/contractor|architect|engineer/.test(k)
        ? of(/contractor|architect/i)
        : /factory|hospital|school|college|hotel|resort|warehouse|industry/.test(k)
          ? of(/factor|hospital|school|hotel/i)
          : of(/builder|developer/i)) ||
      T[0]
    );
  }
  function mailLead(l0) {
    var l = byId(S.leads, l0.id) || l0,
      to = mailsIn(l.email)[0] || "",
      t = leadText(l),
      n = sentTo(l).length;
    if (l.mail === "no" || l.stage === "Lost") {
      toast(
        l.mail === "no"
          ? "This lead asked for no mails. Change it in the lead first."
          : "This lead is closed. Open it again first.",
        true
      );
      return;
    }
    return mailSheet({
      title: "Mail to " + leadName(l),
      lead: l.id,
      cust: leadName(l),
      to: to,
      subject: fillText(t.s, l),
      text: fillText(t.b, l),
      told: !to
        ? "There is no mail address for this lead yet. Type one, and it is saved with the lead."
        : l.mail === "auto" && !n
          ? "This lead is in your automatic mailer in Claude, so it may already have a mail from you. Send this one only if you want to write as well."
          : n > 1
            ? "This lead has " + n + " mails from you already."
            : ""
    });
  }
  function waLead(l) {
    var b = biz(),
      nm = /J Fire Safety System/i.test(leadText(l).b) ? "J Fire Safety System" : tcase(b.name);
    return waSheet({
      title: "WhatsApp to " + leadName(l),
      phone: l.phone,
      text:
        "Dear " +
        (l.company ? l.company + " team" : l.name || "Sir or Madam") +
        ",\n\n" +
        (l.project || l.build ? openingOf(l) + " " : "") +
        "We are " +
        nm +
        ", a fire safety company in " +
        (b.place || "Coimbatore") +
        ". May we send you a quotation for the fire safety part?\n\n" +
        (b.web || ""),
      mail: function () {
        mailLead(l);
      }
    });
  }
  function callSheet(l) {
    var p = phonesIn(l.phone);
    if (!p.length) {
      toast("There is no phone number for this lead", true);
      return;
    }
    openSheet(
      "Call " + leadName(l),
      h(
        "div",
        { class: "stack" },
        l.src === "claude"
          ? h(
              "p",
              { class: "note" },
              "TRAI does not allow promotional calls from an ordinary 10-digit number. Mail first, and call those who answer or ask for a call."
            )
          : null,
        h(
          "div",
          { class: "choice" },
          p.map(function (x) {
            return h(
              "a",
              { href: "tel:" + x[0] },
              ic("phone"),
              h("span", null, h("b", null, x[1]), h("small", null, "Tap to call")),
              ic("chevron-right")
            );
          })
        )
      ),
      { guard: false }
    );
  }
  /* one lead as a card */
  function leadCard(l) {
    var st = leadStatus(l),
      to = mailsIn(l.email)[0],
      open = isOpen(l);
    return h(
      "article",
      { class: "box dcard" },
      K.byLine("leads/" + l.id),
      h(
        "button",
        {
          type: "button",
          class: "dgo",
          onclick: function () {
            leadSheet(l);
          }
        },
        h(
          "span",
          { class: "row" },
          h("b", null, leadName(l)),
          l.value ? h("b", { class: "num" }, money(l.value)) : null
        ),
        l.project || (l.company && l.name)
          ? h("span", { class: "sub" }, [l.company ? l.name : "", l.project].filter(Boolean).join(" · "))
          : null,
        [l.place, l.kind || (l.project ? "" : l.requirement)].some(Boolean)
          ? h(
              "span",
              { class: "sub" },
              [l.place, l.kind || (l.project ? "" : l.requirement)].filter(Boolean).join(" · ")
            )
          : null,
        h(
          "span",
          { class: "pills" },
          pill(l.stage || "New", l.stage === "Won" ? "ok" : ""),
          l.build ? pill(l.build, "") : null,
          open && l.followup ? pill("Follow up " + fmtDate(l.followup), st[1]) : null,
          mailMark(l)
        )
      ),
      h(
        "div",
        { class: "actions" },
        open && l.mail !== "no"
          ? btn(
              to ? (sentTo(l).length ? "Mail again" : "Mail") : "Add mail",
              "mail",
              function () {
                return mailLead(l);
              },
              "small" + (to && !sentTo(l).length ? " dark" : "")
            )
          : null,
        phonesIn(l.phone).length
          ? iconBtn(
              "phone",
              "Call " + leadName(l),
              function () {
                callSheet(l);
              },
              "soft"
            )
          : null,
        waNumber(l.phone)
          ? iconBtn(
              "whatsapp",
              "WhatsApp to " + leadName(l),
              function () {
                waLead(l);
              },
              "soft"
            )
          : null
      )
    );
  }
  function leadLine(l) {
    var st = leadStatus(l);
    return h(
      "li",
      null,
      h(
        "button",
        {
          type: "button",
          onclick: function () {
            leadSheet(l);
          }
        },
        ic("phone-incoming"),
        h(
          "span",
          { class: "grow" },
          h("b", null, leadName(l)),
          h(
            "small",
            null,
            [l.company ? l.name : "", l.project, l.place, l.project ? "" : l.requirement, l.phone]
              .filter(Boolean)
              .join(" · ")
          ),
          h(
            "span",
            { class: "pills" },
            pill(l.stage || "New", ""),
            isOpen(l) && l.followup ? pill(st[0], st[1]) : null,
            mailMark(l)
          )
        ),
        l.value ? h("b", { class: "num" }, money(l.value)) : null
      )
    );
  }
  function leadsView() {
    var list = h("div", { class: "stack" }),
      chips = h("div"),
      look = h("div"),
      q = h("input", {
        class: "search",
        type: "search",
        id: "leadSearch",
        placeholder: "Search name, project, place or phone",
        "aria-label": "Search leads",
        oninput: typed(
          function (v) {
            VS.leadQ = v;
          },
          function () {
            draw();
          }
        )
      });
    var root = h(
      "div",
      { class: "stack" },
      bar(
        btn(
          "Add lead",
          "plus",
          function () {
            leadSheet(null);
          },
          "primary"
        ),
        btn("Leads from Claude", "sparkles", importLeads),
        takeBtn("leads")
      ),
      h("div", { class: "bar" }, q, look),
      chips,
      list
    );
    function draw() {
      var f = VS.leadFilter,
        wait = function (l) {
          return isOpen(l) && l.mail !== "no" && mailsIn(l.email).length && !sentTo(l).length;
        };
      chips.replaceChildren(
        chipRow(
          ["Open", "Overdue"].concat(
            S.leads.some(function (l) {
              return l.src === "claude";
            })
              ? ["To mail", "No address", "From Claude"]
              : [],
            ["Won", "All"]
          ),
          f,
          function (v) {
            VS.leadFilter = v;
            draw();
          }
        )
      );
      look.replaceChildren(viewSwitch("leads", "cards", draw));
      var s = VS.leadQ.trim().toLowerCase(),
        rows = S.leads
          .filter(function (l) {
            if (f === "Open" && !isOpen(l)) return false;
            if (f === "Won" && l.stage !== "Won") return false;
            if (f === "Overdue" && leadStatus(l)[0] !== "Overdue") return false;
            if (f === "To mail" && !wait(l)) return false;
            if (f === "No address" && (!isOpen(l) || mailsIn(l.email).length)) return false;
            if (f === "From Claude" && l.src !== "claude") return false;
            return (
              !s ||
              [l.name, l.company, l.phone, l.requirement, l.project, l.place, l.kind, l.email, l.build]
                .join(" ")
                .toLowerCase()
                .indexOf(s) >= 0
            );
          })
          .sort(function (a, b) {
            var ao = isOpen(a),
              bo = isOpen(b);
            if (ao !== bo) return ao ? -1 : 1;
            if (ao)
              return (
                (a.followup || "9999").localeCompare(b.followup || "9999") ||
                (a.src === "claude" ? 1 : 0) - (b.src === "claude" ? 1 : 0) ||
                (a.sort || 0) - (b.sort || 0)
              );
            return (b.created || "").localeCompare(a.created || "");
          });
      if (!rows.length) {
        list.replaceChildren(
          emptyMsg(
            "leads",
            0,
            S.leads.length
              ? "No lead matches this filter."
              : "No leads yet. Tap Add lead to log the first enquiry, or bring in your leads from Claude."
          )
        );
        return;
      }
      var p = paged(rows, "leads", 24, f + "|" + s, draw, list);
      fill(
        list,
        viewOf("leads", "cards") === "cards"
          ? h("div", { class: "cards" }, p.rows.map(leadCard))
          : h("ul", { class: "flist box" }, p.rows.map(leadLine)),
        p.bar
      );
    }
    return {
      title: function () {
        return "Leads";
      },
      sub: function () {
        return "Enquiries, building projects and follow-ups";
      },
      el: root,
      refresh: draw
    };
  }
  function leadSheet(l) {
    var isNew = !l,
      d = l || { stage: "New", source: "Google", requirement: "Fire extinguishers" },
      plus = function (list, v) {
        return v && list.indexOf(v) < 0 ? list.concat([v]) : list;
      };
    var f = {
      name: inp("l-name", "text", d.name),
      company: inp("l-company", "text", d.company),
      phone: inp("l-phone", "tel", d.phone),
      email: inp("l-email", "text", d.email, { inputmode: "email", autocapitalize: "none", spellcheck: "false" }),
      source: sel(plus(SOURCES, d.source), d.source, "l-source"),
      req: sel(plus(REQS, d.requirement), d.requirement, "l-req"),
      stage: sel(STAGES, d.stage, "l-stage"),
      value: inp("l-value", "number", d.value, { inputmode: "decimal", min: "0", step: "any" }),
      follow: inp("l-follow", "date", d.followup),
      notes: area("l-notes", d.notes, 3),
      project: inp("l-project", "text", d.project),
      place: inp("l-place", "text", d.place),
      build: sel([["", "Not known"]].concat(plus(BUILDS, d.build)), d.build || "", "l-build"),
      kind: inp("l-kind", "text", d.kind, { placeholder: "Apartments, factory, school" }),
      mail: sel(MAYMAIL, d.mail || "", "l-mail")
    };
    async function save() {
      if (!f.name.value.trim() && !f.company.value.trim()) {
        toast("Add a name or company", true);
        return null;
      }
      var id = isNew ? newId("leads") : l.id,
        bad = addresses(f.email.value).bad;
      if (bad.length) {
        toast("This is not a mail address: " + bad[0], true);
        f.email.focus();
        return null;
      }
      var rec = Object.assign(isNew ? { by: who() } : bare(byId(S.leads, id) || l), {
        name: f.name.value.trim(),
        company: f.company.value.trim(),
        phone: f.phone.value.trim(),
        email: f.email.value.trim(),
        source: f.source.value,
        requirement: f.req.value,
        stage: f.stage.value,
        value: f.value.value === "" ? null : num(f.value.value),
        followup: f.follow.value || null,
        notes: f.notes.value.trim(),
        project: f.project.value.trim(),
        place: f.place.value.trim(),
        build: f.build.value,
        kind: f.kind.value.trim(),
        mail: f.mail.value,
        created: d.created || iso(today())
      });
      var ok = await write(function () {
        return db.collection("leads").doc(id).set(rec);
      }, "Lead saved");
      return ok ? Object.assign({ id: id }, rec) : null;
    }
    var go = function (fn) {
        return function () {
          if (top1().dirty) {
            toast("Save your changes first", true);
            return;
          }
          var x = byId(S.leads, l.id) || l;
          return fn(x);
        };
      },
      sent = isNew ? [] : sentTo(l),
      proj = h(
        "details",
        { class: "more-box" },
        h("summary", null, "Building project"),
        h(
          "div",
          { class: "stack" },
          h(
            "div",
            { class: "grid2 one" },
            fld("Project", f.project),
            fld("Place", f.place),
            fld("Stage of the building", f.build),
            fld("Kind of building", f.kind)
          )
        )
      );
    proj.open = !!(d.project || d.place || d.build);
    return openSheet(
      isNew ? "New lead" : leadName(l),
      h(
        "div",
        { class: "stack" },
        isNew
          ? null
          : h(
              "div",
              { class: "actions" },
              isOpen(l) && l.mail !== "no" ? btn("Mail", "mail", go(mailLead), "small dark") : null,
              phonesIn(l.phone).length ? btn("Call", "phone", go(callSheet), "small") : null,
              waNumber(l.phone) ? btn("WhatsApp", "whatsapp", go(waLead), "small") : null,
              btn(
                "Quotation",
                "file-text",
                go(function (x) {
                  closeSheet(function () {
                    invoiceSheet(null, {
                      type: "QUOTATION",
                      start: {
                        docType: "QUOTATION",
                        custName: x.company || x.name,
                        custPhone: x.phone || "",
                        custEmail: mailsIn(x.email)[0] || "",
                        custAddress: x.place || ""
                      }
                    });
                  });
                }),
                "small"
              )
            ),
        h(
          "div",
          { class: "grid2 one" },
          fld("Name", f.name),
          fld("Company", f.company),
          fld("Phone", f.phone),
          fld("Email", f.email)
        ),
        h(
          "div",
          { class: "grid2" },
          fld("Quote value (₹)", f.value),
          fld("Source", f.source),
          fld("Requirement", f.req),
          fld("Stage", f.stage),
          fld("Next follow-up", f.follow),
          fld("Mails", f.mail)
        ),
        proj,
        fld("Notes", f.notes),
        sent.length
          ? [
              h("h4", null, "Mails"),
              h(
                "ul",
                { class: "flist" },
                sent.map(function (m) {
                  return lineBtn(
                    "mail",
                    m.subject || "Mail",
                    whenSent(m) + (m.by ? " · " + m.by : ""),
                    m.how === "sent" ? null : sentPill(m),
                    function () {
                      sentSheet(m);
                    }
                  );
                })
              )
            ]
          : null
      ),
      {
        wide: true,
        rec: l && l.id && !isNew ? "leads/" + l.id : null, foot: [
          btn(
            "Save",
            null,
            async function () {
              if (await save()) closeSheet();
            },
            "primary grow"
          ),
          isNew
            ? null
            : delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("leads").doc(l.id).delete();
                }, "Lead deleted");
                if (ok) closeSheet();
              })
        ]
      }
    );
  }

  /* ===== leads from Claude =====
   Reads the Excel file downloaded from the lead sheet in Claude, a CSV file, or rows that are pasted. The headings tell what each tab is.
   Bringing in a newer file later updates the leads that are here already: what was entered in the app stays. */
  var LEADTABS = [
    ["leads", "Private projects", true],
    ["builders", "Builders", true],
    ["projects", "Public and government projects", false],
    ["contacts", "Contractors and engineers", false],
    ["factories", "Announced factories", false]
  ];
  function headOf(row) {
    return row.map(function (c) {
      return String(c == null ? "" : c)
        .trim()
        .toLowerCase();
    });
  }
  function tabKind(H) {
    var has = function (x) {
      return H.indexOf(x) >= 0;
    };
    return has("used for") && has("mail")
      ? "texts"
      : has("contractor or engineer")
        ? "projects"
        : has("role") && has("name")
          ? "contacts"
          : has("announced") && has("company")
            ? "factories"
            : has("company") && has("website") && !has("project")
              ? "builders"
              : has("company") || (has("name") && (has("phone") || has("email")))
                ? "leads"
                : "";
  }
  var CALLS = {
      "not called": "New",
      "call back later": "Contacted",
      "wants quotation": "Contacted",
      "site visit fixed": "Site survey",
      "said no": "Lost"
    },
    MAILS = { "in the mailer": "auto", "do not mail": "no" };
  /* one row of the sheet as a lead */
  function rowLead(kind, g) {
    var note = [],
      add = function (l, v) {
        v = String(v || "").trim();
        if (v) note.push(l ? l + ": " + v : v);
      },
      r = {
        src: "claude",
        source: "Claude",
        requirement: "Complete fire safety",
        name: "",
        company: "",
        project: "",
        place: "",
        phone: g("phone"),
        email: mailsIn(g("email")).join(", "),
        build: "",
        kind: "",
        mail: MAILS[g("mail").toLowerCase()] || "",
        stage: CALLS[g("call status").toLowerCase()] || "New",
        followup: toDate(g("follow-up date", 1)) || null,
        value: null
      };
    if (kind === "projects") {
      var who1 = g("contractor or engineer"),
        none = /^contractor not|^not /i.test(who1);
      r.company = none ? g("owner") : who1.split(/\s*[,(;]/)[0];
      r.project = g("project");
      r.place = g("district");
      r.kind = none ? g("type") : "Contractor";
      var st = g("stage").toLowerCase();
      r.build = /construction/.test(st)
        ? "Under construction"
        : /award/.test(st)
          ? "Contract won"
          : /foundation/.test(st)
            ? "Started"
            : /bid/.test(st)
              ? "Tendered"
              : "";
      if (!none && who1 !== r.company) add("", who1);
      add("Work", g("work"));
      add("Value in crore", g("value (₹ crore)"));
      add("Latest", g("latest update"));
      add("Owner", none ? "" : g("owner"));
      add("Address", g("address"));
    } else if (kind === "contacts") {
      r.company = g("name");
      r.kind = g("role");
      r.place = g("based in");
      add("Linked work", g("linked work"));
      add("Address", g("address"));
    } else if (kind === "factories") {
      r.company = g("company");
      r.project = g("project");
      r.place = g("district");
      r.kind = "Factory";
      r.build = "Planned";
      add("Investment in crore", g("investment (₹ crore)"));
      add("Announced", g("announced"));
    } else {
      r.company = g("company");
      r.name = g("name");
      r.project = g("project");
      r.place = g("place") || (kind === "builders" ? "Coimbatore" : "");
      r.build =
        BUILDS.filter(function (b) {
          return b.toLowerCase() === g("stage").toLowerCase();
        })[0] || "";
      r.kind = g("kind") || (kind === "builders" ? "Builder" : "");
      add("Size", g("size"));
      add("Timing", g("timing"));
      add("Website", g("website"));
      add("", g("call notes"));
    }
    add("", g("note"));
    add("", g("notes"));
    r.notes = note.join("\n");
    return r.company || r.name ? r : null;
  }
  function leadKey(l) {
    return [custKey(l.company || l.name), custKey(l.project)].join("|");
  }
  /* what is in the file: the kinds of leads, and the mail texts */
  function readLeads(sheets) {
    var out = { texts: [], tabs: {} };
    sheets.forEach(function (sh) {
      var at = -1,
        H = [],
        kind = "";
      for (var i = 0; i < Math.min(6, sh.rows.length) && !kind; i++) {
        H = headOf(sh.rows[i]);
        kind = tabKind(H);
        at = i;
      }
      if (!kind) return;
      sh.rows.slice(at + 1).forEach(function (row) {
        var g = function (k, raw) {
          var c = H.indexOf(k),
            v = c < 0 ? "" : row[c];
          return raw ? v : String(v == null ? "" : v).trim();
        };
        if (kind === "texts") {
          if (g("used for") && g("mail"))
            out.texts.push({ t: g("used for"), s: g("subject"), b: g("mail").replace(/\r\n?/g, "\n") });
          return;
        }
        var l = rowLead(kind, g);
        if (l) (out.tabs[kind] = out.tabs[kind] || []).push(l);
      });
    });
    return out;
  }
  function importLeads() {
    var out = h("div", { class: "stack" }),
      ta = h("textarea", {
        id: "cl-text",
        rows: 4,
        placeholder: "Company\tProject\tPlace\tPhone\tEmail",
        "aria-label": "Paste rows"
      }),
      file = h("input", {
        type: "file",
        id: "cl-file",
        class: "hide",
        accept: ".xlsx,.csv,.tsv,.txt,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "aria-label": "Choose the file with the leads"
      }),
      got = null,
      on = {},
      withTexts = h("input", { type: "checkbox", id: "cl-texts" }),
      go = btn("Bring them in", null, run, "primary grow");
    go.disabled = true;
    withTexts.checked = true;
    /* new ones are added. Leads that are here already get only what is still empty, and the newest stage of the building. */
    function plan() {
      var have = {},
        byCo = {},
        ops = [],
        add = 0,
        up = 0,
        n = S.leads.length;
      S.leads.forEach(function (l) {
        have[leadKey(l)] = l;
        byCo[custKey(l.company || l.name)] = l;
      });
      LEADTABS.forEach(function (T) {
        if (!on[T[0]]) return;
        (got.tabs[T[0]] || []).forEach(function (r) {
          var k = leadKey(r),
            c = custKey(r.company || r.name),
            co = byCo[c],
            old =
              have[k] || (co && (!r.project || !co.project || T[0] === "contacts" || T[0] === "projects") ? co : null);
          if (!old) {
            var id = "c-" + hash(k),
              rec = Object.assign({}, r, { created: iso(today()), by: who(), sort: ++n });
            ops.push({ path: "leads/" + id, d: rec });
            have[k] = byCo[c] = Object.assign({ id: id, fresh: 1 }, rec);
            add++;
            return;
          }
          if (old.fresh) return;
          var x = bare(old, {}),
            ch = false;
          ["phone", "email", "project", "place", "kind", "name", "notes", "followup"].forEach(function (p) {
            if (!x[p] && r[p]) {
              x[p] = r[p];
              ch = true;
            }
          });
          if (r.build && x.build !== r.build) {
            x.build = r.build;
            ch = true;
          }
          if (r.mail === "no" && x.mail !== "no") {
            x.mail = "no";
            ch = true;
          }
          if (x.stage === "New" && r.stage !== "New") {
            x.stage = r.stage;
            ch = true;
          }
          if (!x.src) {
            x.src = "claude";
            ch = true;
          }
          if (ch) {
            ops.push({ path: "leads/" + old.id, d: x });
            have[k] = byCo[c] = Object.assign({ id: old.id, fresh: 1 }, x);
            up++;
          }
        });
      });
      return { ops: ops, add: add, up: up };
    }
    function show() {
      if (!got) {
        out.replaceChildren();
        go.disabled = true;
        return;
      }
      var any = LEADTABS.filter(function (T) {
        return (got.tabs[T[0]] || []).length;
      });
      if (!any.length && !got.texts.length) {
        out.replaceChildren(
          h(
            "div",
            { class: "empty" },
            "No leads found. The first row needs headings such as Company, Project, Phone and Email."
          )
        );
        go.disabled = true;
        return;
      }
      var tell = h("p", { class: "note", role: "status" }),
        paint = function () {
          var P = plan();
          tell.textContent =
            P.add +
            (P.add === 1 ? " new lead" : " new leads") +
            (P.up ? ", " + P.up + " already here and updated" : "") +
            ".";
          go.disabled = !P.ops.length && !(got.texts.length && withTexts.checked);
          go.textContent = P.add ? "Bring in " + P.add + (P.add === 1 ? " lead" : " leads") : "Bring them in";
        };
      fill(
        out,
        h("h4", null, "What to bring in"),
        h(
          "div",
          { class: "ticks" },
          any.map(function (T) {
            var c = h("input", { type: "checkbox", id: "cl-" + T[0] });
            c.checked = !!on[T[0]];
            c.addEventListener("change", function () {
              on[T[0]] = c.checked;
              paint();
            });
            var l = got.tabs[T[0]],
              m = l.filter(function (x) {
                return x.email;
              }).length;
            return h(
              "label",
              { class: "check", for: "cl-" + T[0] },
              c,
              h("span", null, T[1] + " (" + l.length + (m ? ", " + m + " with a mail address" : "") + ")")
            );
          }),
          got.texts.length
            ? h(
                "label",
                { class: "check", for: "cl-texts" },
                withTexts,
                h("span", null, "The " + got.texts.length + " mail texts, as ready texts")
              )
            : null
        ),
        tell
      );
      withTexts.onchange = paint;
      paint();
    }
    function take(sheets) {
      got = readLeads(sheets);
      on = {};
      LEADTABS.forEach(function (T) {
        on[T[0]] = T[2];
      });
      if (
        !LEADTABS.some(function (T) {
          return T[2] && (got.tabs[T[0]] || []).length;
        })
      )
        LEADTABS.forEach(function (T) {
          on[T[0]] = true;
        });
      show();
    }
    file.addEventListener("change", async function () {
      var x = file.files[0];
      file.value = "";
      if (!x) return;
      ta.value = "";
      try {
        take(
          /\.(xlsx|xlsm)$/i.test(x.name)
            ? await readBook(await x.arrayBuffer())
            : [{ name: x.name, rows: readText(await x.text()) }]
        );
      } catch (e) {
        got = null;
        go.disabled = true;
        out.replaceChildren(
          h(
            "div",
            { class: "empty" },
            /nozip/.test(e && e.message)
              ? "This phone cannot open Excel files here. Use a computer once, or paste the rows."
              : "This file could not be read. Download the sheet from Claude again as an Excel file."
          )
        );
      }
    });
    var t0;
    ta.addEventListener("input", function () {
      clearTimeout(t0);
      t0 = setTimeout(function () {
        if (ta.value.trim()) take([{ name: "", rows: readText(ta.value) }]);
        else {
          got = null;
          show();
        }
      }, 250);
    });
    async function run() {
      var P = plan(),
        ops = P.ops.slice();
      if (got.texts.length && withTexts.checked)
        ops.push({ path: "settings/texts", d: { list: got.texts, by: who(), at: stamp() } });
      if (!ops.length) return;
      go.disabled = true;
      var ok = await write(
        function () {
          return db.batch(ops);
        },
        (P.add ? P.add + (P.add === 1 ? " lead" : " leads") + " added" : "Updated") +
          (P.up ? ", " + P.up + " updated" : "")
      );
      if (ok) {
        VS.leadFilter = "From Claude";
        closeSheet(function () {
          nav("leads");
        });
      } else go.disabled = false;
    }
    openSheet(
      "Leads from Claude",
      h(
        "div",
        { class: "stack" },
        h(
          "ol",
          { class: "steps" },
          h(
            "li",
            null,
            h("span", { class: "n" }, "1"),
            h(
              "span",
              { class: "grow" },
              "In Claude, open your lead sheet and download it as an Excel file. Or use the file with leads that Claude sent you."
            )
          ),
          h(
            "li",
            null,
            h("span", { class: "n" }, "2"),
            h("span", { class: "grow" }, "Choose that file here. Then every lead has a Mail button.")
          )
        ),
        h(
          "div",
          { class: "actions" },
          btn(
            "Choose the file",
            "upload",
            function () {
              file.click();
            },
            "dark"
          ),
          file
        ),
        h(
          "details",
          { class: "more-box" },
          h("summary", null, "Or paste rows"),
          h(
            "div",
            { class: "stack" },
            h("p", { class: "note" }, "Copy the rows in Claude or Excel, with the headings, and paste them here."),
            ta
          )
        ),
        out
      ),
      { foot: [go] }
    );
  }

  /* ==========================================================
   PART 24. TECHNICIAN VISITS
   Planned and done visits, and the service report PDF
   ========================================================== */
  /* ===== Technician visits: planned and done, with spares used and a report to sign ===== */
  function visitName(v) {
    return "SERVICE REPORT " + (v.no || "") + " " + (v.custName || "");
  }
  function visitPill(v) {
    if (v.status === "Done") return pill("Done", "ok");
    var d = v.date ? diffDays(parse(v.date), today()) : 0;
    return pill(d < 0 ? "Late" : d === 0 ? "Today" : "Planned", d < 0 ? "bad" : d <= 1 ? "warn" : "");
  }
  /* what a visit is for: an AMC or a warranty certificate */
  function visitFor(key) {
    var p = String(key || "").split("/"),
      r = p[1] && byId(S[p[0]] || [], p[1]);
    return r
      ? {
          k: p[0],
          r: r,
          name: p[0] === "amc" ? r.client : r.custName,
          site: r.site || r.custAddress || "",
          phone: p[0] === "amc" ? r.phone : r.contact
        }
      : null;
  }
  function visitsView() {
    var root = h("div", { class: "stack" }),
      head = h("div", { class: "stack" }),
      chips = h("div"),
      list = h("div", { class: "stack" });
    var q = h("input", {
      class: "search",
      type: "search",
      id: "visitSearch",
      placeholder: "Search customer, technician or work",
      "aria-label": "Search visits",
      oninput: typed(
        function (v) {
          VS.visitQ = v;
        },
        function () {
          rows();
        }
      )
    });
    function rows() {
      var f = VS.visitFilter,
        s = String(VS.visitQ || "")
          .trim()
          .toLowerCase();
      chips.replaceChildren(
        chipRow(["All", "Planned", "Done"], f, function (v) {
          VS.visitFilter = v;
          rows();
        })
      );
      var r = S.visits
          .filter(function (v) {
            return (
              (f === "All" || (f === "Done") === (v.status === "Done")) &&
              (!s ||
                [v.custName, v.no, v.tech, v.site, v.work, v.found, v.kind].join(" ").toLowerCase().indexOf(s) >= 0)
            );
          })
          .sort(function (a, b) {
            var x = a.status === "Done",
              y = b.status === "Done";
            return x !== y ? (x ? 1 : -1) : x ? byDate(a, b) : dateUp(a, b);
          }),
        p = paged(r, "visits", 24, f + "|" + s, rows, list);
      fill(
        list,
        r.length
          ? h(
              "div",
              { class: "cards" },
              p.rows.map(function (v) {
                return h(
                  "article",
                  { class: "box dcard" },
                  K.byLine("visits/" + v.id),
                  h(
                    "button",
                    {
                      type: "button",
                      class: "dgo",
                      onclick: function () {
                        visitSheet(v);
                      }
                    },
                    h("span", { class: "row" }, h("b", null, v.custName || "Customer"), visitPill(v)),
                    h(
                      "span",
                      { class: "sub" },
                      [v.kind, fmtDate(v.date) + (v.time ? ", " + v.time : ""), v.tech].filter(Boolean).join(" · ")
                    ),
                    v.site ? h("span", { class: "sub" }, v.site) : null,
                    v.work ? h("span", { class: "sub clip" }, v.work) : null,
                    (v.items || []).length ? h("span", { class: "sub" }, "Used: " + whatItems(v.items)) : null
                  ),
                  h(
                    "div",
                    { class: "actions" },
                    v.status === "Done"
                      ? [
                          sendBtns("visits", v)
                        ]
                      : btn(
                          "Write the report",
                          "check",
                          function () {
                            visitSheet(v, { done: true });
                          },
                          "small dark"
                        ),
                    waNumber(v.phone)
                      ? h("a", { class: "btn small", href: "tel:+" + waNumber(v.phone) }, ic("phone"), "Call")
                      : null
                  )
                );
              })
            )
          : emptyMsg(
              "visits",
              0,
              S.visits.length
                ? "No visit matches."
                : "No visits yet. Plan the next one, or write down what was done today."
            ),
        p.bar
      );
    }
    function draw() {
      head.replaceChildren(
        bar(
          btn(
            "Add visit",
            "plus",
            function () {
              visitSheet(null);
            },
            "primary"
          ),
          takeBtn("visits")
        )
      );
      rows();
    }
    root.append(head, q, chips, list);
    return {
      title: function () {
        return "Visits";
      },
      sub: function () {
        return "What the technician did, and where he goes next";
      },
      el: root,
      refresh: draw
    };
  }

  /* o.done: open the report of a planned visit, o.from: "amc/..." or "warranties/..." for a new one */
  function visitSheet(v0, o) {
    o = o || {};
    var isNew = !v0,
      src = o.from ? visitFor(o.from) : null,
      d = v0
        ? clone(v0)
        : {
            no: nextFor("SERVICE REPORT"),
            date: iso(today()),
            status: "Done",
            kind: src ? (src.k === "amc" ? "AMC service" : "Yearly inspection") : VKINDS[0],
            tech: lastTech(),
            forKey: o.from || "",
            custName: src ? src.name : "",
            site: src ? src.site : "",
            phone: src ? src.phone : "",
            items: []
          };
    if (o.start) Object.assign(d, o.start);
    if (o.done) {
      d.status = "Done";
      if (d.date > iso(today())) d.date = iso(today());
    }
    var items = (d.items || []).map(function (i) {
        return Object.assign({}, i);
      }),
      state = d.status === "Done" ? "Done" : "Planned",
      head = h("div"),
      doneBox = h("div", { class: "stack" }),
      mark = h("input", { type: "checkbox", id: "v-mark" }),
      markT = h("span"),
      markRow = h("label", { class: "check" }, mark, markT),
      names = {};
    mark.checked = true;
    S.visits.forEach(function (v) {
      if (v.tech) names[custKey(v.tech)] = v.tech;
    });
    var due = S.amc
      .map(function (a) {
        return [
          "amc/" + a.id,
          "AMC: " + (a.client || "Unnamed") + (a.equipment ? ", " + a.equipment.toLowerCase() : "")
        ];
      })
      .concat(
        S.warranties.map(function (w) {
          return ["warranties/" + w.id, "Certificate " + (w.certNo || "") + ": " + (w.custName || "")];
        })
      )
      .sort(function (a, b) {
        return a[1].localeCompare(b[1]);
      });
    var f = {
      no: inp("v-no", "text", d.no),
      date: inp("v-date", "date", d.date),
      time: inp("v-time", "time", d.time),
      kind: sel(VKINDS.concat(VKINDS.indexOf(d.kind) < 0 ? [d.kind] : []), d.kind, "v-kind"),
      tech: inp("v-tech", "text", d.tech, { list: "v-techs", autocomplete: "off" }),
      key: h("select", { id: "v-for" }, h("option", { value: "" }, "No AMC or certificate"), opts(due, d.forKey || "")),
      name: inp("v-name", "text", d.custName),
      phone: inp("v-phone", "text", d.phone),
      site: area("v-site", d.site, 2),
      found: area("v-found", d.found, 2),
      work: area("v-work", d.work, 3),
      met: inp("v-met", "text", d.met, { placeholder: "Who was there from the customer" }),
      next: inp("v-next", "date", d.next),
      notes: area("v-notes", d.notes, 2)
    };
    f.key.value = visitFor(d.forKey) ? d.forKey : "";
    var ed = lineEditor({
      pre: "v",
      items: function () {
        return items;
      },
      priced: false,
      what: "Spare or material used",
      hint: function (it) {
        return [(state === "Done" && d.status !== "Done") || isNew ? stockHint(it, true) : inStock(it)];
      },
      changed: function () {},
      empty: "No spares used."
    });
    /* the service date of the AMC, or the next inspection of the certificate, follows from the report */
    function tellMark() {
      var s = visitFor(f.key.value),
        t = f.date.value || iso(today());
      markRow.hidden = !s || state !== "Done";
      if (!s) return;
      markT.textContent =
        s.k === "amc"
          ? "This was the service of this AMC" +
            (num(s.r.every) ? ". The next one is due " + longDate(iso(addMonths(parse(t), num(s.r.every)))) : "")
          : "This was the yearly inspection. The next one is due " + longDate(addYear(t, 1));
    }
    function lay() {
      head.replaceChildren(
        seg(
          [
            ["Planned", "Planned"],
            ["Done", "Done"]
          ],
          state,
          function (v) {
            state = v;
            markDirty();
            lay();
          },
          "Planned or done"
        )
      );
      doneBox.hidden = state !== "Done";
      foot();
      tellMark();
    }
    f.key.addEventListener("change", function () {
      var s = visitFor(f.key.value);
      if (s) {
        if (!f.name.value.trim() || isNew) {
          f.name.value = s.name || "";
          f.site.value = s.site || "";
          f.phone.value = s.phone || "";
        }
        if (isNew) f.kind.value = s.k === "amc" ? "AMC service" : "Yearly inspection";
      }
      tellMark();
    });
    f.date.addEventListener("input", tellMark);
    async function save(look) {
      var no = f.no.value.trim(),
        lines =
          state === "Done"
            ? cleanLines(
                items.filter(function (i) {
                  return (i.desc || "").trim();
                }),
                false
              )
            : [],
        s = visitFor(f.key.value);
      if (!look && (!f.name.value.trim())) {
        toast("Add the customer name", true);
        f.name.focus();
        return null;
      }
      if (!look && (!f.date.value)) {
        toast("Pick the date", true);
        return null;
      }
      if (!look && (state === "Done" && f.date.value > iso(today()))) {
        toast("A visit that is done cannot be in the future. Choose Planned, or another date.", true);
        return null;
      }
      if (!look && (state === "Done" && !f.work.value.trim())) {
        toast("Write what was done", true);
        f.work.focus();
        return null;
      }
      if (!look && (
        lines.some(function (l) {
          return !l.qty;
        })
      )) {
        toast("Add the quantity of each spare", true);
        return null;
      }
      if (!look && (!no || sameNo("SERVICE REPORT", no, isNew ? null : v0.id))) {
        var nx = nextFor("SERVICE REPORT");
        toast(
          (no ? no + " is already used" : "The number was empty") + ". Changed to " + nx + ", check it and save again.",
          true
        );
        f.no.value = nx;
        return null;
      }
      var id = isNew ? newId("visits") : v0.id,
        rec = Object.assign(isNew ? { by: who(), created: stamp() } : bare(byId(S.visits, id) || v0), {
          no: no,
          date: f.date.value,
          time: f.time.value,
          status: state,
          kind: f.kind.value,
          tech: f.tech.value.trim(),
          forKey: s ? f.key.value : "",
          custName: f.name.value.trim(),
          phone: f.phone.value.trim(),
          site: f.site.value.trim(),
          found: state === "Done" ? f.found.value.trim() : d.found || "",
          work: state === "Done" ? f.work.value.trim() : d.work || "",
          met: state === "Done" ? f.met.value.trim() : d.met || "",
          next: state === "Done" ? f.next.value || null : null,
          notes: f.notes.value.trim(),
          items: lines
        }),
        ops = [{ path: "visits/" + id, d: rec }],
        more = "";
      if (look) return Object.assign(isNew ? {} : { id: id }, rec);
      if (state === "Done" && (isNew || (byId(S.visits, id) || v0).status !== "Done"))
        rec.created = stamp(); /* the spares leave the stock now */
      if (
        s &&
        !markRow.hidden &&
        mark.checked &&
        (isNew || (byId(S.visits, v0.id) || v0).status !== "Done" || v0.date !== rec.date)
      ) {
        if (s.k === "amc") {
          if (!s.r.last || s.r.last < rec.date) ops.push({ path: "amc/" + s.r.id, d: bare(s.r, { last: rec.date }) });
        } else ops.push({ path: "warranties/" + s.r.id, d: bare(s.r, { nextInspection: addYear(rec.date, 1) }) });
      }
      /* a next date on the report plans that visit at once */
      if (
        rec.next &&
        rec.next !== d.next &&
        !S.visits.some(function (v) {
          return v.status !== "Done" && custKey(v.custName) === custKey(rec.custName) && v.date === rec.next;
        })
      ) {
        ops.push({
          path: "visits/" + newId("visits"),
          d: {
            no: nextNo([{ no: no }].concat(S.visits), "no", SERIES["SERVICE REPORT"]),
            date: rec.next,
            time: "",
            status: "Planned",
            kind: rec.kind,
            tech: rec.tech,
            forKey: rec.forKey,
            custName: rec.custName,
            phone: rec.phone,
            site: rec.site,
            found: "",
            work: "",
            met: "",
            next: null,
            notes: "",
            items: [],
            by: who(),
            created: stamp()
          }
        });
        more = ". The next visit is planned for " + fmtDate(rec.next);
      }
      var ok = await write(function () {
        return db.batch(ops);
      }, "Visit saved" + more);
      if (ok && o.saved) o.saved(id);
      if (!ok) return null;
      if (state === "Done") window.JF_SYNC.queuePdf("visits/" + id);
      return Object.assign({ id: id }, rec);
    }
    var fb = h("div", { class: "footrow" });
    function foot() {
      fb.replaceChildren(
        state === "Done"
          ? saveBtn("visits", save)
          : btn(
              "Save",
              null,
              async function () {
                if (await save()) closeSheet();
              },
              "primary grow"
            )
      );
    }
    doneBox.append(
      h("h4", null, "Report"),
      fld("What was found", f.found),
      fld("What was done", f.work),
      h("h4", null, "Spares used"),
      ed.el,
      h(
        "div",
        { class: "actions" },
        btn(
          "Pick from my list",
          "cog",
          function () {
            pickItems(
              items.map(function (i) {
                return i.itemId;
              }),
              true,
              function (l) {
                items = items
                  .filter(function (i) {
                    return (i.desc || "").trim();
                  })
                  .concat(l);
                markDirty();
                ed.draw();
              },
              { mode: "count" }
            );
          },
          "dark"
        ),
        btn("Blank line", "plus", function () {
          items.push(blankItem(0));
          markDirty();
          ed.draw();
          ed.focus();
        })
      ),
      h("div", { class: "grid2" }, fld("Customer’s person", f.met), fld("Next visit", f.next))
    );
    lay();
    return openSheet(
      isNew ? "Add visit" : "Visit " + (d.no || ""),
      h(
        "div",
        { class: "stack" },
        h(
          "datalist",
          { id: "v-techs" },
          Object.keys(names).map(function (k) {
            return h("option", { value: names[k] });
          })
        ),
        head,
        h(
          "div",
          { class: "grid2" },
          fld("Date", f.date),
          fld("Time", f.time),
          fld("Technician", f.tech),
          fld("Kind of visit", f.kind)
        ),
        h("h4", null, "Customer"),
        fld("For", f.key),
        custPicker(function (c) {
          f.name.value = c.name || "";
          f.site.value = c.address || "";
          f.phone.value = c.phone || "";
        }),
        h(
          "div",
          { class: "grid2 one" },
          fld("Customer name", f.name),
          fld("Phone", f.phone),
          fld("Site", f.site),
          fld("Report number", f.no)
        ),
        doneBox,
        markRow,
        fld("Note for us (not printed)", f.notes),
        isNew
          ? null
          : h(
              "div",
              { class: "actions" },
              delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("visits").doc(v0.id).delete();
                }, "Visit deleted");
                if (ok) {
                  window.JF_SYNC.queuePdf("visits/" + v0.id);
                  closeSheet();
                }
              })
            )
      ),
      { wide: true, rec: v0 && v0.id && !isNew ? "visits/" + v0.id : null, foot: fb }
    );
  }
  function lastTech() {
    var v = S.visits
      .filter(function (v) {
        return v.tech;
      })
      .sort(byDate)[0];
    return v ? v.tech : "";
  }

  /* ===== PDF: service report ===== */
  function pdfVisit(v) {
    var b = biz(),
      c = newPdf(),
      d = c.d,
      s = visitFor(v.forKey),
      half = CW / 2,
      cell = function (x, w, l, t) {
        labelCell(d, x, c.y, 34, 8, l);
        valCell(d, x + 34, c.y, w - 34, 8, t || "", { bold: true, size: 9.5 });
      };
    letterhead(c, b, "SERVICE REPORT", (v.kind || "").toUpperCase());
    [
      ["REPORT NO.", v.no, "DATE", dmy(v.date) + (v.time ? ", " + v.time : "")],
      [
        "TECHNICIAN",
        v.tech,
        s ? (s.k === "amc" ? "UNDER AMC" : "CERTIFICATE") : "KIND OF VISIT",
        s ? (s.k === "amc" ? s.r.equipment : s.r.certNo) : v.kind
      ]
    ].forEach(function (r) {
      cell(MX, half, r[0], r[1]);
      cell(MX + half, half, r[2], r[3]);
      c.y += 8;
    });
    c.y += 4;
    [
      ["CUSTOMER", v.custName],
      ["SITE", v.site],
      ["PHONE", v.phone],
      ["CUSTOMER'S PERSON", v.met]
    ].forEach(function (r) {
      if (!r[1] && r[0] !== "CUSTOMER") return;
      var ls = wrap(d, r[1] || "", CW - 44.6, { size: 9.5, bold: true }),
        hh = Math.max(6.8, ls.length * lh(9.5) + 2.4);
      need(c, hh);
      labelCell(d, MX, c.y, 40.6, hh, r[0]);
      valCell(d, MX + 40.6, c.y, CW - 40.6, hh, r[1] || "", { bold: true, size: 9.5 });
      c.y += hh;
    });
    c.y += 5;
    [
      ["WHAT WAS FOUND", v.found],
      ["WORK DONE", v.work]
    ].forEach(function (r) {
      if (!r[1] && r[0] !== "WORK DONE") return;
      need(c, 20);
      secHead(c, r[0]);
      String(r[1] || "")
        .split("\n")
        .forEach(function (l) {
          if (l.trim()) para(c, l.trim(), { size: 9.6 });
          else c.y += 1.5;
        });
      c.y += 4;
    });
    var L = (v.items || []).filter(function (i) {
      return (i.desc || "").trim();
    });
    if (L.length) {
      need(c, 24);
      secHead(c, "SPARES AND MATERIAL USED");
      table(
        c,
        [{ w: 13, a: "c" }, { w: 126.6 }, { w: 20, a: "r" }, { w: 20, a: "c" }],
        ["S.No", "Description", "Qty", "Unit"],
        L.map(function (i, n) {
          return [String(n + 1), i.desc, String(num(i.qty) || ""), i.unit || ""];
        }),
        { minH: 6.5 }
      );
      c.y += 5;
    }
    if (v.next) {
      need(c, 12);
      labelCell(d, MX, c.y, 40.6, 8, "NEXT VISIT");
      valCell(d, MX + 40.6, c.y, CW - 40.6, 8, dmy(v.next), { bold: true, size: 9.5 });
      c.y += 12;
    }
    need(c, 40);
    var y = c.y + 2;
    txt(d, "Please check the work before you sign.", MX, y + 3, { size: 8.8, color: MUT });
    d.setDrawColor(0, 0, 0);
    d.setLineWidth(0.3);
    d.line(MX, y + 27, MX + 66, y + 27);
    d.line(MX + CW - 66, y + 27, MX + CW, y + 27);
    txt(d, "Customer's signature and seal", MX, y + 32, { size: 9, bold: true });
    txt(d, "For " + b.name, MX + CW, y + 12, { size: 9.5, bold: true, align: "right" });
    txt(d, "Technician" + (v.tech ? ": " + v.tech : ""), MX + CW, y + 32, { size: 9, bold: true, align: "right" });
    footers(c, "Service report made with J Fire Desk.");
    return c;
  }

  /* ==========================================================
   PART 25. LISTS AS PDF OR EXCEL
   The columns of each list, the file with all records, GST and cash inflow in Excel
   ========================================================== */
  /* ===== lists as PDF or Excel =====
   Every list has its columns here, one line for each column:
   heading, kind, width on the PDF in mm (0 means only in Excel), width in Excel, what to show, and 1 to add it up at the end.
   Kinds: t text, d date, n amount, q quantity, p percent.
   few: the list is left out while it is empty. view: it shows records that another list has already, so they are not counted twice. */
  function docLine(i) {
    return { i: i, k: calcInv(i, biz()), p: payInfo(i), day: i.date || "" };
  }
  function docLines(test) {
    return function () {
      return S.invoices.filter(test).map(docLine);
    };
  }
  function whatItems(l) {
    return (l || [])
      .filter(function (i) {
        return !i.sec && (i.desc || "").trim();
      })
      .map(function (i) {
        return (num(i.qty) ? num(i.qty) + " x " : "") + String(i.desc).split("\n")[0];
      })
      .join(", ");
  }
  function taxOf(x) {
    return r2(x.k.cgst + x.k.sgst + x.k.igst);
  }
  var DOCCOLS = [
    [
      "Date",
      "d",
      18,
      12,
      function (x) {
        return x.i.date;
      }
    ],
    [
      "Number",
      "t",
      20,
      13,
      function (x) {
        return x.i.no;
      }
    ],
    [
      "Customer",
      "t",
      42.6,
      34,
      function (x) {
        return x.i.custName;
      }
    ],
    [
      "Phone",
      "t",
      0,
      16,
      function (x) {
        return x.i.custPhone;
      }
    ],
    [
      "GSTIN",
      "t",
      0,
      19,
      function (x) {
        return x.i.custGstin;
      }
    ]
  ];
  /* widths on the PDF for taxable value, GST and total. CGST, SGST and IGST are separate only in Excel. */
  function moneyCols(tax, gst, tot) {
    return [
      [
        "Taxable value",
        "n",
        tax,
        16,
        function (x) {
          return x.k.taxable;
        },
        1
      ],
      [
        "CGST",
        "n",
        0,
        13,
        function (x) {
          return x.k.cgst;
        },
        1
      ],
      [
        "SGST",
        "n",
        0,
        13,
        function (x) {
          return x.k.sgst;
        },
        1
      ],
      [
        "IGST",
        "n",
        0,
        13,
        function (x) {
          return x.k.igst;
        },
        1
      ],
      ["GST", "n", gst, 13, taxOf, 1],
      [
        "Grand total",
        "n",
        tot,
        16,
        function (x) {
          return x.k.grand;
        },
        1
      ]
    ];
  }
  var LISTS = {
    quotations: {
      t: "Quotations",
      rows: docLines(function (i) {
        return i.docType === "QUOTATION";
      }),
      cols: DOCCOLS.concat(moneyCols(23, 19, 23), [
        [
          "Valid until",
          "d",
          0,
          12,
          function (x) {
            return x.i.validTill;
          }
        ],
        [
          "Invoice made",
          "t",
          34,
          18,
          function (x) {
            return madeFrom(x.i)
              .map(function (b) {
                return b.no;
              })
              .join(", ");
          }
        ],
        [
          "Items",
          "t",
          0,
          60,
          function (x) {
            return whatItems(x.i.items);
          }
        ]
      ])
    },
    invoices: {
      t: "Invoices",
      sub: "Tax invoices and bills of supply",
      rows: docLines(isBill),
      cols: DOCCOLS.concat(moneyCols(21.5, 17, 21.5), [
        [
          "Received",
          "n",
          21,
          16,
          function (x) {
            return r2(x.p.g - x.p.left);
          },
          1
        ],
        [
          "Balance",
          "n",
          18,
          16,
          function (x) {
            return x.p.left;
          },
          1
        ],
        [
          "Credit notes",
          "n",
          0,
          14,
          function (x) {
            return x.p.cn;
          },
          1
        ],
        [
          "Status",
          "t",
          0,
          12,
          function (x) {
            return x.p.s;
          }
        ],
        [
          "Quotation",
          "t",
          0,
          14,
          function (x) {
            return srcNo(x.i);
          }
        ],
        [
          "Type",
          "t",
          0,
          18,
          function (x) {
            return DOCNAME[x.i.docType || "TAX INVOICE"];
          }
        ],
        [
          "Customer PO no.",
          "t",
          0,
          18,
          function (x) {
            return x.i.po;
          }
        ],
        [
          "Items",
          "t",
          0,
          60,
          function (x) {
            return whatItems(x.i.items);
          }
        ]
      ])
    },
    proformas: {
      t: "Proforma invoices",
      few: true,
      rows: docLines(function (i) {
        return i.docType === "PROFORMA INVOICE";
      }),
      cols: DOCCOLS.concat(moneyCols(23, 19, 23), [
        [
          "Quotation",
          "t",
          17,
          14,
          function (x) {
            return srcNo(x.i);
          }
        ],
        [
          "Invoice made",
          "t",
          17,
          18,
          function (x) {
            return madeFrom(x.i)
              .map(function (b) {
                return b.no;
              })
              .join(", ");
          }
        ]
      ])
    },
    creditnotes: {
      t: "Credit notes",
      few: true,
      rows: function () {
        return S.creditnotes.map(function (c) {
          return { i: c, k: sums(c), day: c.date || "" };
        });
      },
      cols: DOCCOLS.concat(
        [
          [
            "For invoice",
            "t",
            20,
            14,
            function (x) {
              return creditBill(x.i).no;
            }
          ],
          [
            "Reason",
            "t",
            22,
            24,
            function (x) {
              return x.i.reason;
            }
          ]
        ],
        moneyCols(21, 15, 21),
        [
          [
            "Back in stock",
            "t",
            0,
            12,
            function (x) {
              return x.i.back ? "Yes" : "No";
            }
          ],
          [
            "Items",
            "t",
            0,
            60,
            function (x) {
              return whatItems(x.i.items);
            }
          ]
        ]
      )
    },
    challans: {
      t: "Delivery challans",
      few: true,
      rows: function () {
        return S.challans.map(function (c) {
          return { i: c, day: c.date || "" };
        });
      },
      cols: DOCCOLS.concat([
        [
          "Invoice",
          "t",
          22,
          14,
          function (x) {
            var b = challanBill(x.i);
            return b ? b.no : "";
          }
        ],
        [
          "Sent for",
          "t",
          22,
          18,
          function (x) {
            return x.i.kind || "Supply";
          }
        ],
        [
          "Goods",
          "t",
          55,
          60,
          function (x) {
            return whatItems(x.i.items);
          }
        ],
        [
          "Came back on",
          "d",
          0,
          13,
          function (x) {
            return x.i.returned;
          }
        ],
        [
          "Vehicle",
          "t",
          0,
          16,
          function (x) {
            return x.i.vehicle;
          }
        ],
        [
          "Taken by",
          "t",
          0,
          20,
          function (x) {
            return x.i.carrier;
          }
        ],
        [
          "Deliver to",
          "t",
          0,
          36,
          function (x) {
            return x.i.site;
          }
        ]
      ])
    },
    payments: {
      t: "Payments received",
      rows: function () {
        return S.receipts
          .filter(function (r) {
            return r.date && num(r.amount);
          })
          .map(function (r) {
            return { r: r, day: r.date };
          });
      },
      cols: [
        [
          "Date",
          "d",
          20,
          12,
          function (x) {
            return x.r.date;
          }
        ],
        [
          "Received from",
          "t",
          52.6,
          34,
          function (x) {
            return receiptName(x.r);
          }
        ],
        [
          "For invoice",
          "t",
          24,
          14,
          function (x) {
            return x.r.invoiceNo;
          }
        ],
        [
          "How it was paid",
          "t",
          27,
          16,
          function (x) {
            return x.r.mode;
          }
        ],
        [
          "Note",
          "t",
          30,
          34,
          function (x) {
            return x.r.note;
          }
        ],
        [
          "Amount",
          "n",
          26,
          16,
          function (x) {
            return num(x.r.amount);
          },
          1
        ],
        [
          "Added by",
          "t",
          0,
          30,
          function (x) {
            return x.r.by;
          }
        ]
      ]
    },
    months: {
      t: "Month by month",
      view: true,
      rows: function () {
        var F = flow(),
          a = [F.firstM, F.billedFrom].filter(Boolean).sort()[0];
        return a
          ? monthSpan(a, thisMonth()).map(function (m) {
              return { m: m, F: F, day: m + "-01" };
            })
          : [];
      },
      cols: [
        [
          "Month",
          "t",
          60,
          20,
          function (x) {
            return monL(x.m);
          }
        ],
        [
          "Received",
          "n",
          45,
          18,
          function (x) {
            return x.F.get(x.m);
          },
          1
        ],
        [
          "Billed",
          "n",
          44.6,
          18,
          function (x) {
            return x.F.billed[x.m] || 0;
          },
          1
        ],
        [
          "Payments",
          "q",
          30,
          12,
          function (x) {
            return x.F.by[x.m] ? x.F.by[x.m].n : 0;
          },
          1
        ]
      ]
    },
    purchases: {
      t: "Purchases",
      few: true,
      rows: function () {
        return S.purchases.map(function (p) {
          return { i: p, k: sums(p), u: purInfo(p), day: p.date || "" };
        });
      },
      cols: [
        [
          "Date",
          "d",
          18,
          12,
          function (x) {
            return x.i.date;
          }
        ],
        [
          "Bill no.",
          "t",
          22,
          14,
          function (x) {
            return x.i.no;
          }
        ],
        [
          "Supplier",
          "t",
          44.6,
          34,
          function (x) {
            return x.i.supplier;
          }
        ],
        [
          "GSTIN",
          "t",
          0,
          19,
          function (x) {
            return x.i.gstin;
          }
        ]
      ].concat(moneyCols(22, 17, 21), [
        [
          "Paid",
          "n",
          18,
          16,
          function (x) {
            return r2(x.u.g - x.u.left);
          },
          1
        ],
        [
          "To pay",
          "n",
          17,
          16,
          function (x) {
            return x.u.left;
          },
          1
        ],
        [
          "Status",
          "t",
          0,
          12,
          function (x) {
            return x.u.s;
          }
        ],
        [
          "Items",
          "t",
          0,
          60,
          function (x) {
            return whatItems(x.i.items);
          }
        ]
      ])
    },
    expenses: {
      t: "Expenses",
      few: true,
      rows: function () {
        return S.expenses.map(function (e) {
          return { e: e, day: e.date || "" };
        });
      },
      cols: [
        [
          "Date",
          "d",
          20,
          12,
          function (x) {
            return x.e.date;
          }
        ],
        [
          "What for",
          "t",
          40,
          28,
          function (x) {
            return x.e.cat;
          }
        ],
        [
          "Paid to",
          "t",
          40,
          28,
          function (x) {
            return x.e.to;
          }
        ],
        [
          "How it was paid",
          "t",
          25,
          16,
          function (x) {
            return x.e.mode;
          }
        ],
        [
          "Note",
          "t",
          30.6,
          36,
          function (x) {
            return x.e.note;
          }
        ],
        [
          "Amount",
          "n",
          24,
          15,
          function (x) {
            return num(x.e.amount);
          },
          1
        ],
        [
          "Added by",
          "t",
          0,
          30,
          function (x) {
            return x.e.by;
          }
        ]
      ]
    },
    profit: {
      t: "Profit",
      sub: "Without GST",
      few: true,
      view: true,
      rows: function () {
        var P = profitData();
        return P.from
          ? monthSpan(P.from, thisMonth()).map(function (m) {
              return { p: P.month(m), day: m + "-01" };
            })
          : [];
      },
      cols: [
        [
          "Month",
          "t",
          37,
          18,
          function (x) {
            return monL(x.p.m);
          }
        ],
        [
          "Sales",
          "n",
          29,
          16,
          function (x) {
            return x.p.sales;
          },
          1
        ],
        [
          "Credit notes",
          "n",
          26,
          14,
          function (x) {
            return x.p.credit;
          },
          1
        ],
        [
          "Purchases",
          "n",
          29,
          16,
          function (x) {
            return x.p.buy;
          },
          1
        ],
        [
          "Expenses",
          "n",
          28,
          16,
          function (x) {
            return x.p.spend;
          },
          1
        ],
        [
          "Profit",
          "n",
          30.6,
          16,
          function (x) {
            return x.p.profit;
          },
          1
        ]
      ]
    },
    customers: {
      t: "Customers",
      rows: function () {
        return everyCustomer().map(function (c) {
          return { c: c };
        });
      },
      cols: [
        [
          "Customer",
          "t",
          48,
          34,
          function (x) {
            return x.c.name;
          }
        ],
        [
          "Phone",
          "t",
          28,
          20,
          function (x) {
            return x.c.phone;
          }
        ],
        [
          "Email",
          "t",
          0,
          28,
          function (x) {
            return x.c.email;
          }
        ],
        [
          "GSTIN",
          "t",
          35,
          20,
          function (x) {
            return x.c.gstin;
          }
        ],
        [
          "Address",
          "t",
          46.6,
          60,
          function (x) {
            return x.c.address;
          }
        ],
        [
          "Balance",
          "n",
          22,
          16,
          function (x) {
            return dues()[custKey(x.c.name)] || 0;
          },
          1
        ]
      ]
    },
    /* the headings of this list are the ones Import a list looks for, so a changed copy can be brought back in */
    items: {
      t: "Items and prices",
      rows: function () {
        return S.items
          .slice()
          .sort(byName)
          .map(function (i) {
            return { i: i };
          });
      },
      cols: [
        [
          "Item name",
          "t",
          74.6,
          48,
          function (x) {
            return x.i.name;
          }
        ],
        [
          "Type",
          "t",
          22,
          13,
          function (x) {
            return x.i.kind || "Equipment";
          }
        ],
        [
          "Unit",
          "t",
          15,
          9,
          function (x) {
            return x.i.unit;
          }
        ],
        [
          "HSN / SAC",
          "t",
          22,
          13,
          function (x) {
            return x.i.hsn;
          }
        ],
        [
          "GST %",
          "p",
          16,
          9,
          function (x) {
            return num(x.i.gst);
          }
        ],
        [
          "Price",
          "n",
          30,
          15,
          function (x) {
            return hasPrice(x.i) ? num(x.i.rate) : "";
          }
        ],
        [
          "Price changed on",
          "d",
          0,
          16,
          function (x) {
            return x.i.updated;
          }
        ]
      ]
    },
    stock: {
      t: "Stock",
      few: true,
      view: true,
      rows: function () {
        return stockData()
          .list.slice()
          .sort(function (a, b) {
            return byName(a.i, b.i);
          })
          .filter(function (x) {
            return x.known;
          })
          .map(function (x) {
            return { x: x };
          });
      },
      cols: [
        [
          "Item",
          "t",
          69,
          46,
          function (x) {
            return x.x.i.name;
          }
        ],
        [
          "Type",
          "t",
          21,
          13,
          function (x) {
            return x.x.i.kind || "Equipment";
          }
        ],
        [
          "In stock",
          "q",
          17,
          11,
          function (x) {
            return x.x.qty;
          }
        ],
        [
          "Unit",
          "t",
          13,
          9,
          function (x) {
            return x.x.i.unit;
          }
        ],
        [
          "Warn at",
          "q",
          16,
          10,
          function (x) {
            return x.x.min == null ? "" : x.x.min;
          }
        ],
        [
          "Purchase price",
          "n",
          21.6,
          15,
          function (x) {
            return x.x.cost || "";
          }
        ],
        [
          "Worth",
          "n",
          22,
          16,
          function (x) {
            return x.x.value;
          },
          1
        ],
        [
          "Status",
          "t",
          0,
          14,
          function (x) {
            return x.x.s;
          }
        ],
        [
          "Counted on",
          "d",
          0,
          13,
          function (x) {
            return x.x.counted;
          }
        ]
      ]
    },
    moves: {
      t: "Stock in and out",
      few: true,
      view: true,
      rows: function () {
        return [].concat.apply(
          [],
          stockData().list.map(function (x) {
            return x.moves
              .filter(function (m) {
                return m.on;
              })
              .map(function (m) {
                return { x: x, m: m, day: m.d };
              });
          })
        );
      },
      cols: [
        [
          "Date",
          "d",
          19,
          12,
          function (x) {
            return x.m.d;
          }
        ],
        [
          "Item",
          "t",
          55,
          46,
          function (x) {
            return x.x.i.name;
          }
        ],
        [
          "What",
          "t",
          57.6,
          46,
          function (x) {
            return x.m.t;
          }
        ],
        [
          "In",
          "q",
          16,
          9,
          function (x) {
            return x.m.k !== "count" && x.m.q > 0 ? x.m.q : "";
          }
        ],
        [
          "Out",
          "q",
          16,
          9,
          function (x) {
            return x.m.k !== "count" && x.m.q < 0 ? -x.m.q : "";
          }
        ],
        [
          "In stock then",
          "q",
          16,
          11,
          function (x) {
            return x.m.bal;
          }
        ]
      ]
    },
    lines: {
      t: "Items sold and quoted",
      excel: true,
      view: true,
      rows: function () {
        var o = [];
        S.invoices.forEach(function (i) {
          (i.items || []).forEach(function (l) {
            o.push({ i: i, l: l, day: i.date || "" });
          });
        });
        return o;
      },
      cols: [
        [
          "Date",
          "d",
          0,
          12,
          function (x) {
            return x.i.date;
          }
        ],
        [
          "Document",
          "t",
          0,
          18,
          function (x) {
            return DOCNAME[x.i.docType || "TAX INVOICE"];
          }
        ],
        [
          "Number",
          "t",
          0,
          13,
          function (x) {
            return x.i.no;
          }
        ],
        [
          "Customer",
          "t",
          0,
          34,
          function (x) {
            return x.i.custName;
          }
        ],
        [
          "Item",
          "t",
          0,
          48,
          function (x) {
            return x.l.desc;
          }
        ],
        [
          "HSN / SAC",
          "t",
          0,
          12,
          function (x) {
            return x.l.hsn;
          }
        ],
        [
          "Qty",
          "q",
          0,
          9,
          function (x) {
            return num(x.l.qty);
          }
        ],
        [
          "Unit",
          "t",
          0,
          9,
          function (x) {
            return x.l.unit;
          }
        ],
        [
          "Price each",
          "n",
          0,
          14,
          function (x) {
            return num(x.l.rate);
          }
        ],
        [
          "GST %",
          "p",
          0,
          9,
          function (x) {
            return num(x.l.gst);
          }
        ],
        [
          "Amount",
          "n",
          0,
          16,
          function (x) {
            return r2(num(x.l.qty) * num(x.l.rate));
          }
        ]
      ]
    },
    leads: {
      t: "Leads",
      rows: function () {
        return S.leads.map(function (l) {
          return { l: l, day: l.created || "" };
        });
      },
      cols: [
        [
          "Added on",
          "d",
          0,
          12,
          function (x) {
            return x.l.created;
          }
        ],
        [
          "Name",
          "t",
          30,
          24,
          function (x) {
            return x.l.name;
          }
        ],
        [
          "Company",
          "t",
          33,
          28,
          function (x) {
            return x.l.company;
          }
        ],
        [
          "Phone",
          "t",
          25,
          18,
          function (x) {
            return x.l.phone;
          }
        ],
        [
          "Requirement",
          "t",
          28,
          22,
          function (x) {
            return x.l.requirement;
          }
        ],
        [
          "Stage",
          "t",
          21,
          14,
          function (x) {
            return x.l.stage;
          }
        ],
        [
          "Next follow-up",
          "d",
          20,
          14,
          function (x) {
            return x.l.followup;
          }
        ],
        [
          "Quote value",
          "n",
          22.6,
          16,
          function (x) {
            return x.l.value == null ? "" : num(x.l.value);
          },
          1
        ],
        [
          "Email",
          "t",
          0,
          28,
          function (x) {
            return x.l.email;
          }
        ],
        [
          "Project",
          "t",
          0,
          34,
          function (x) {
            return x.l.project;
          }
        ],
        [
          "Place",
          "t",
          0,
          28,
          function (x) {
            return x.l.place;
          }
        ],
        [
          "Stage of the building",
          "t",
          0,
          18,
          function (x) {
            return x.l.build;
          }
        ],
        [
          "Kind of building",
          "t",
          0,
          16,
          function (x) {
            return x.l.kind;
          }
        ],
        [
          "Mailed on",
          "d",
          0,
          13,
          function (x) {
            var m = sentTo(x.l)[0];
            return m ? iso(new Date(m.at)) : "";
          }
        ],
        [
          "Source",
          "t",
          0,
          14,
          function (x) {
            return x.l.source;
          }
        ],
        [
          "Notes",
          "t",
          0,
          50,
          function (x) {
            return x.l.notes;
          }
        ]
      ]
    },
    letters: {
      t: "Letters",
      few: true,
      rows: function () {
        return S.letters.map(function (l) {
          return { l: l, day: l.date || "" };
        });
      },
      cols: [
        [
          "Date",
          "d",
          20,
          12,
          function (x) {
            return x.l.date;
          }
        ],
        [
          "Number",
          "t",
          20,
          12,
          function (x) {
            return x.l.no;
          }
        ],
        [
          "To",
          "t",
          56,
          34,
          function (x) {
            return x.l.to;
          }
        ],
        [
          "Subject",
          "t",
          83.6,
          50,
          function (x) {
            return x.l.subject;
          }
        ],
        [
          "Address",
          "t",
          0,
          40,
          function (x) {
            return x.l.address;
          }
        ],
        [
          "Email",
          "t",
          0,
          28,
          function (x) {
            return x.l.email;
          }
        ]
      ]
    },
    sent: {
      t: "Mails sent",
      few: true,
      rows: function () {
        return S.sent.map(function (m) {
          return { m: m, day: m.at ? iso(new Date(m.at)) : "" };
        });
      },
      cols: [
        [
          "Date",
          "d",
          20,
          12,
          function (x) {
            return x.day;
          }
        ],
        [
          "To",
          "t",
          54,
          34,
          function (x) {
            return x.m.to;
          }
        ],
        [
          "Subject",
          "t",
          62,
          46,
          function (x) {
            return x.m.subject;
          }
        ],
        [
          "Files",
          "t",
          43.6,
          40,
          function (x) {
            return (x.m.files || []).join(", ");
          }
        ],
        [
          "Customer or lead",
          "t",
          0,
          28,
          function (x) {
            return x.m.cust;
          }
        ],
        [
          "Sent by",
          "t",
          0,
          28,
          function (x) {
            return x.m.by;
          }
        ],
        [
          "How",
          "t",
          0,
          18,
          function (x) {
            return x.m.how === "sent" ? "From the app" : "Opened in mail app";
          }
        ]
      ]
    },
    amc: {
      t: "AMC",
      rows: function () {
        return S.amc
          .slice()
          .sort(function (a, b) {
            return (a.client || "").localeCompare(b.client || "");
          })
          .map(function (a) {
            return { a: a, n: amcInfo(a) };
          });
      },
      cols: [
        [
          "Client",
          "t",
          42,
          32,
          function (x) {
            return x.a.client;
          }
        ],
        [
          "Site",
          "t",
          42.6,
          36,
          function (x) {
            return x.a.site;
          }
        ],
        [
          "Equipment",
          "t",
          26,
          18,
          function (x) {
            return x.a.equipment;
          }
        ],
        [
          "Qty",
          "q",
          12,
          8,
          function (x) {
            return x.a.qty == null ? "" : num(x.a.qty);
          }
        ],
        [
          "Last service",
          "d",
          20,
          13,
          function (x) {
            return x.a.last;
          }
        ],
        [
          "Every (months)",
          "q",
          17,
          11,
          function (x) {
            return x.a.every == null ? "" : num(x.a.every);
          }
        ],
        [
          "Next service",
          "d",
          20,
          13,
          function (x) {
            return x.n.next ? iso(x.n.next) : "";
          }
        ],
        [
          "Phone",
          "t",
          0,
          18,
          function (x) {
            return x.a.phone;
          }
        ],
        [
          "Notes",
          "t",
          0,
          50,
          function (x) {
            return x.a.notes;
          }
        ]
      ]
    },
    visits: {
      t: "Technician visits",
      few: true,
      rows: function () {
        return S.visits.map(function (v) {
          return { v: v, day: v.date || "" };
        });
      },
      cols: [
        [
          "Date",
          "d",
          18,
          12,
          function (x) {
            return x.v.date;
          }
        ],
        [
          "Report no.",
          "t",
          17,
          12,
          function (x) {
            return x.v.no;
          }
        ],
        [
          "Customer",
          "t",
          38,
          32,
          function (x) {
            return x.v.custName;
          }
        ],
        [
          "Kind",
          "t",
          25,
          18,
          function (x) {
            return x.v.kind;
          }
        ],
        [
          "Technician",
          "t",
          24,
          20,
          function (x) {
            return x.v.tech;
          }
        ],
        [
          "Work done",
          "t",
          40.6,
          50,
          function (x) {
            return x.v.work;
          }
        ],
        [
          "Status",
          "t",
          17,
          11,
          function (x) {
            return x.v.status;
          }
        ],
        [
          "Found",
          "t",
          0,
          40,
          function (x) {
            return x.v.found;
          }
        ],
        [
          "Spares used",
          "t",
          0,
          40,
          function (x) {
            return whatItems(x.v.items);
          }
        ],
        [
          "Site",
          "t",
          0,
          34,
          function (x) {
            return x.v.site;
          }
        ],
        [
          "Phone",
          "t",
          0,
          18,
          function (x) {
            return x.v.phone;
          }
        ],
        [
          "Next visit",
          "d",
          0,
          12,
          function (x) {
            return x.v.next;
          }
        ]
      ]
    },
    warranties: {
      t: "Warranty certificates",
      rows: function () {
        return S.warranties.map(function (w) {
          return { w: w, day: w.issueDate || "" };
        });
      },
      cols: [
        [
          "Certificate no.",
          "t",
          24,
          15,
          function (x) {
            return x.w.certNo;
          }
        ],
        [
          "Issued on",
          "d",
          20,
          12,
          function (x) {
            return x.w.issueDate;
          }
        ],
        [
          "Customer",
          "t",
          45,
          34,
          function (x) {
            return x.w.custName;
          }
        ],
        [
          "Invoice",
          "t",
          20,
          13,
          function (x) {
            return x.w.invoiceNo;
          }
        ],
        [
          "Products",
          "t",
          50.6,
          60,
          function (x) {
            return whatItems(x.w.items);
          }
        ],
        [
          "Installed on",
          "d",
          0,
          13,
          function (x) {
            return x.w.installDate;
          }
        ],
        [
          "Next inspection",
          "d",
          20,
          14,
          function (x) {
            return x.w.nextInspection;
          }
        ],
        [
          "Site",
          "t",
          0,
          30,
          function (x) {
            return x.w.site;
          }
        ],
        [
          "Contact",
          "t",
          0,
          26,
          function (x) {
            return x.w.contact;
          }
        ]
      ]
    },
    mous: {
      t: "MOU",
      rows: function () {
        return S.mous.map(function (m) {
          return { m: m, f: m.fields || {}, day: m.updated || "" };
        });
      },
      cols: [
        [
          "Document",
          "t",
          62,
          38,
          function (x) {
            return x.m.title;
          }
        ],
        [
          "Second party",
          "t",
          52.6,
          34,
          function (x) {
            return x.f.p2Name;
          }
        ],
        [
          "Commission %",
          "t",
          24,
          14,
          function (x) {
            return x.f.commission;
          }
        ],
        [
          "Status",
          "t",
          18,
          12,
          function (x) {
            return x.m.status || "Draft";
          }
        ],
        [
          "Last changed",
          "d",
          23,
          13,
          function (x) {
            return x.m.updated;
          }
        ]
      ]
    }
  };
  function listRows(key, from, to) {
    var l = LISTS[key],
      r = l.rows();
    if (from || to)
      r = r.filter(function (x) {
        return x.day === undefined || (x.day && (!from || x.day >= from) && (!to || x.day <= to));
      });
    if (r.length && r[0].day !== undefined && key !== "months")
      r.sort(function (a, b) {
        return a.day.localeCompare(b.day) || noUp(a.i ? a.i.no : "", b.i ? b.i.no : "");
      });
    return r;
  }
  function hasDates(key) {
    return key === "all" || ["customers", "items", "amc", "stock"].indexOf(key) < 0;
  }
  function spanText(from, to) {
    return from || to ? (from ? dmy(from) : "start") + " to " + dmy(to || iso(today())) : "all dates";
  }

  /* one list as an Excel sheet: title, headings that stay on top, filter arrows, totals that follow the filter */
  function listSheetX(key, from, to, name) {
    var l = LISTS[key],
      rows = listRows(key, from, to),
      C = l.cols,
      sh = {
        name: name || l.t,
        cols: C.map(function (c) {
          return c[3];
        }),
        rows: [],
        high: { 1: 24 },
        freeze: 4,
        wide: true
      },
      n = C.length,
      end = 4 + rows.length;
    sh.rows[0] = [{ v: l.t, s: "title" }];
    sh.rows[1] = [
      {
        v: [
          biz().name,
          hasDates(key) ? spanText(from, to) : "",
          rows.length + (rows.length === 1 ? " row" : " rows"),
          "made on " + dmy(iso(today()))
        ]
          .filter(Boolean)
          .join("   |   "),
        s: "small"
      }
    ];
    sh.rows[3] = C.map(function (c) {
      return { v: c[0], s: "head" };
    });
    sh.high[4] = 30;
    rows.forEach(function (x) {
      sh.rows.push(
        C.map(function (c) {
          var v = c[4](x);
          if (c[1] === "d") v = xdate(v);
          else if (c[1] === "t") v = v == null ? "" : String(v);
          return { v: v == null ? "" : v, s: c[1] === "t" ? "t" : c[1] };
        })
      );
    });
    if (rows.length) sh.filter = "A4:" + xcol(n - 1) + end;
    if (
      rows.length &&
      C.some(function (c) {
        return c[5];
      })
    )
      sh.rows.push(
        C.map(function (c, i) {
          if (!c[5]) return { v: i ? "" : "Total", s: "tot" };
          var a = xcol(i);
          return {
            f: "SUBTOTAL(109," + a + "5:" + a + end + ")",
            v: r2(
              rows.reduce(function (s, x) {
                return s + num(c[4](x));
              }, 0)
            ),
            s: c[1] === "q" ? "totq" : "totn"
          };
        })
      );
    if (!rows.length) sh.rows.push([{ v: "Nothing here yet", s: "small" }]);
    return sh;
  }

  /* everything in one Excel file. This is the file kept in Google Drive. */
  function allRecords(from, to) {
    var keys = Object.keys(LISTS).filter(function (k) {
        return !LISTS[k].few || listRows(k, from, to).length;
      }),
      now = new Date(),
      b = biz(),
      F = flow(),
      due = pendingBills().reduce(function (s, x) {
        return s + x.p.left;
      }, 0);
    var g = xgrid("Summary", [34, 14, 20, 60]),
      r = 6,
      bill = listRows("invoices", from, to);
    g.put(1, 0, (window.JF_SYNC.state().guest ? "SAMPLE RECORDS, " : "") + b.name, "title", 3);
    g.high[1] = 26;
    g.put(
      2,
      0,
      "All records from J Fire Desk, " +
        spanText(from, to) +
        ". Made on " +
        dmy(iso(now)) +
        " at " +
        now.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) +
        ".",
      "small",
      3
    );
    g.put(
      3,
      0,
      "This is a copy to read, print or give to your auditor. Changes typed here do not go back to the app.",
      "small",
      3
    );
    ["List", "Rows", "Total (Rs.)", "What it holds"].forEach(function (t, i) {
      g.put(5, i, t, "head");
    });
    keys.forEach(function (k) {
      var l = LISTS[k],
        rows = listRows(k, from, to),
        c = l.cols.filter(function (c) {
          return (
            c[0] ===
            ({
              payments: "Amount",
              expenses: "Amount",
              months: "Received",
              leads: "Quote value",
              profit: "Profit",
              stock: "Worth",
              customers: "Balance"
            }[k] || "Grand total")
          );
        })[0];
      g.put(r, 0, l.t, "tb");
      g.put(r, 1, rows.length, "q");
      g.put(
        r,
        2,
        c && rows.length
          ? r2(
              rows.reduce(function (s, x) {
                return s + num(c[4](x));
              }, 0)
            )
          : "",
        "n"
      );
      g.put(
        r,
        3,
        {
          quotations: "Each quotation, with the invoice made from it",
          invoices: "Tax invoices and bills, with what is received and what is due",
          proformas: "Proforma invoices",
          creditnotes: "What was credited, and for which invoice",
          challans: "Goods sent, with the invoice they belong to",
          payments: "Money received, with the date and how it was paid",
          months: "Money received and billed in each month",
          purchases: "Suppliers’ bills, what is paid and what is to pay",
          expenses: "What was spent, and for what",
          profit: "Sales minus purchases minus expenses, without GST",
          customers: "Names, phones, GSTIN, addresses and what is to collect",
          items: "Your price list",
          stock: "What is in the store now, at purchase price",
          moves: "Everything that went into and out of the store",
          visits: "What the technicians did, and planned visits",
          lines: "Every line of every quotation and invoice",
          leads: "Enquiries and follow-ups",
          letters: "Letters on the letterhead",
          sent: "Mails that went out from the app",
          amc: "Service dates",
          warranties: "Warranty certificates",
          mous: "Agreements"
        }[k] || "",
        "t"
      );
      r++;
    });
    r++;
    g.put(r, 0, "Money received, all dates", "tb", 1);
    g.put(r, 2, F.total, "nb");
    g.put(r + 1, 0, "Still to collect today", "tb", 1);
    g.put(r + 1, 2, r2(due), "nb");
    var sup = toPay().reduce(function (s, x) {
      return s + x.i.left;
    }, 0);
    if (sup) {
      g.put(r + 2, 0, "Still to pay suppliers today", "tb", 1);
      g.put(r + 2, 2, r2(sup), "nb");
    }
    return [g].concat(
      keys.map(function (k) {
        return listSheetX(k, from, to);
      })
    ).concat(K.T9.sheets());
  }

  /* the same lists as a PDF */
  function pdfList(keys, from, to) {
    var c = newPdf(),
      b = biz(),
      many = keys.length > 1;
    keys = keys.filter(function (k) {
      return !LISTS[k].excel && (!many || listRows(k, from, to).length);
    });
    letterhead(
      c,
      b,
      many ? "RECORDS" : LISTS[keys[0]].t.toUpperCase(),
      many || hasDates(keys[0]) ? "PERIOD: " + spanText(from, to).toUpperCase() : "AS ON " + dmy(iso(today()))
    );
    if (!keys.length) para(c, "No records in this period.", { size: 9.5 });
    keys.forEach(function (k, n) {
      var l = LISTS[k],
        rows = listRows(k, from, to),
        C = l.cols.filter(function (x) {
          return x[2];
        });
      if (n) {
        c.y += 6;
        need(c, 40);
      }
      if (many) secHead(c, l.t.toUpperCase() + " (" + rows.length + ")");
      var cell = function (x, kind) {
        return kind === "d"
          ? dmy(x)
          : kind === "n"
            ? x === "" || x == null
              ? ""
              : m2(x)
            : kind === "p"
              ? num(x) + "%"
              : x == null
                ? ""
                : String(x);
      };
      var body = rows.map(function (x) {
        return C.map(function (c) {
          return cell(c[4](x), c[1]);
        });
      });
      if (!rows.length)
        body = [
          C.map(function (c, i) {
            return i === (C.length > 2 ? 2 : 0) ? "Nothing here yet" : "";
          })
        ];
      else if (
        C.some(function (c) {
          return c[5];
        })
      )
        body.push({
          bold: true,
          cells: C.map(function (c, i) {
            return c[5]
              ? cell(
                  r2(
                    rows.reduce(function (s, x) {
                      return s + num(c[4](x));
                    }, 0)
                  ),
                  c[1]
                )
              : i
                ? ""
                : "TOTAL";
          })
        });
      table(
        c,
        C.map(function (c) {
          return { w: c[2], a: c[1] === "n" || c[1] === "q" ? "r" : c[1] === "d" || c[1] === "p" ? "c" : "l" };
        }),
        C.map(function (c) {
          return c[0] + (c[1] === "n" ? " (Rs.)" : "");
        }),
        body,
        { size: 7.8, headSize: 7.6, minH: 5.8 }
      );
    });
    footers(c, "Made from J Fire Desk on " + dmy(iso(today())) + ".");
    return c;
  }

  /* the periods offered for reports and lists */
  function periods() {
    var now = thisMonth(),
      fy = fyOf(now),
      t = iso(today()),
      end = function (m) {
        return iso(new Date(+m.slice(0, 4), +m.slice(5, 7), 0));
      };
    return [
      ["This month", now + "-01", t],
      ["Last month", addM(now, -1) + "-01", end(addM(now, -1))],
      ["This year", fy + "-04-01", t],
      ["Last year", fy - 1 + "-04-01", fy + "-03-31"]
    ];
  }
  /* choose a list and a period, then PDF or Excel */
  function takeOut(kind) {
    var P = [["All dates", "", ""]].concat(periods()),
      cur = "All dates",
      what = sel(
        [["all", "All records"]].concat(
          Object.keys(LISTS)
            .filter(function (k) {
              return !LISTS[k].few || k === kind || listRows(k).length;
            })
            .map(function (k) {
              return [k, LISTS[k].t];
            })
        ),
        kind || "all",
        "ls-what"
      ),
      a = inp("ls-from", "date", ""),
      z = inp("ls-to", "date", ""),
      chips = h("div"),
      note = h("p", { class: "note" }),
      when = h("div", { class: "stack" }, chips, h("div", { class: "grid2" }, fld("From", a), fld("To", z))),
      xB;
    function draw() {
      var k = what.value;
      when.hidden = !hasDates(k);
      chips.replaceChildren(
        chipRow(
          P.map(function (p) {
            return p[0];
          }),
          cur,
          function (v) {
            cur = v;
            var p = P.filter(function (x) {
              return x[0] === v;
            })[0];
            a.value = p[1];
            z.value = p[2];
            draw();
          }
        )
      );
      var n =
        k === "all"
          ? Object.keys(LISTS)
              .filter(function (x) {
                return !LISTS[x].view;
              })
              .reduce(function (s, x) {
                return s + rowsOf(x).length;
              }, 0)
          : rowsOf(k).length;
      note.textContent =
        hasDates(k) && a.value && z.value && a.value > z.value
          ? "Check the dates. The first date must be before the second."
          : (n === 0
              ? hasDates(k) && (a.value || z.value)
                ? "Nothing in this period."
                : "Nothing here yet."
              : n +
                (n === 1 ? " row" : " rows") +
                (k === "all" ? " in all lists. Excel gives one sheet for each list." : ".")) +
            (k !== "all" && LISTS[k].excel ? " This list is for Excel only." : "");
      xB.disabled = !n;
    }
    function rowsOf(k) {
      var d = hasDates(k) && !when.hidden;
      return listRows(k, d ? a.value : "", d ? z.value : "");
    }
    function get(fn) {
      return function () {
        var k = what.value,
          f = hasDates(k) ? a.value : "",
          t = hasDates(k) ? z.value : "",
          nm =
            (k === "all" ? "J Fire Desk records" : LISTS[k].t) +
            (f || t ? " " + spanText(f, t) : " " + dmy(iso(today())));
        return fn(k, f, t, nm);
      };
    }
    xB = btn(
      "Share",
      "share",
      get(function (k, f, t, nm) {
        shareSheet9({
          title: k === "all" ? "all records" : LISTS[k].t.toLowerCase(),
          name: nm,
          pdf:
            k !== "all" && LISTS[k].excel
              ? null
              : function () {
                  return pdfList(k === "all" ? Object.keys(LISTS) : [k], f, t);
                },
          xls: function () {
            return k === "all" ? allRecords(f, t) : [listSheetX(k, f, t)];
          }
        });
      }),
      "primary grow"
    );
    [a, z].forEach(function (x) {
      x.addEventListener("input", function () {
        cur = "";
        draw();
      });
    });
    what.addEventListener("change", draw);
    draw();
    openSheet("Share a list", h("div", { class: "stack" }, fld("Which list", what), when, note), {
      guard: false,
      foot: [xB]
    });
  }
  function takeBtn(kind) {
    return btn("Share", "share", function () {
      takeOut(kind);
    });
  }

  /* GST summary and cash inflow in Excel */
  function xlsGst(month, itc) {
    var g0 = gstData(month),
      y = +month.slice(0, 4),
      mo = month.slice(5, 7),
      last = new Date(y, +mo, 0).getDate(),
      b = biz(),
      t = xgrid("GST summary", [44, 12, 17, 15, 15, 15]),
      r = 4;
    itc = itc || {};
    t.put(1, 0, "Monthly GST summary", "title", 5);
    t.high[1] = 24;
    t.put(
      2,
      0,
      b.name + "   |   GSTIN " + b.gstin + "   |   Period 01." + mo + "." + y + " to " + last + "." + mo + "." + y,
      "small",
      5
    );
    var rows = function (head, list, tot) {
      head.forEach(function (x, i) {
        t.put(r, i, x, "head");
      });
      r++;
      var a = r;
      list.forEach(function (l) {
        l.forEach(function (v, i) {
          t.put(r, i, v, i === 0 ? "t" : i === 1 && head[1] === "Invoices" ? "q" : "n");
        });
        r++;
      });
      if (tot) {
        tot.forEach(function (v, i) {
          t.put(
            r,
            i,
            typeof v === "number" && list.length
              ? { f: "SUM(" + xcol(i) + a + ":" + xcol(i) + (r - 1) + ")", v: v }
              : v,
            i === 0 ? "tot" : i === 1 && head[1] === "Invoices" ? "totq" : "totn"
          );
        });
        r++;
      }
      r++;
    };
    var line = function (n, o) {
      return [n, o.n, o.t, o.c, o.s, o.i];
    };
    rows(
      ["Section", "Invoices", "Taxable value", "CGST", "SGST", "IGST"],
      [line("B2B (registered customers)", g0.B2B), line("B2C (unregistered customers)", g0.B2C)].concat(
        g0.less.map(function (o) {
          return ["Less: credit notes (" + g0.CN.n + ")", "", o.t, o.c, o.s, o.i];
        })
      ),
      line("Total outward supplies", g0.tot)
    );
    if (g0.rates.length)
      rows(
        ["GST rate", "", "Taxable value", "CGST", "SGST", "IGST"],
        g0.rates.map(function (x) {
          return [x.rate + "%", "", x.t, x.c, x.s, x.i];
        }),
        ["Total", "", g0.tot.t, g0.tot.c, g0.tot.s, g0.tot.i]
      );
    ["Tax to pay", "", "", "CGST", "SGST", "IGST"].forEach(function (x, i) {
      t.put(r, i, x, "head");
    });
    [
      ["Output tax (from sales)", g0.tot.c, g0.tot.s, g0.tot.i],
      ["Less: input tax credit (GSTR-2B)", num(itc.cgst), num(itc.sgst), num(itc.igst)]
    ].forEach(function (x, k) {
      t.put(r + 1 + k, 0, x[0], "t", 2);
      [1, 2, 3].forEach(function (i) {
        t.put(r + 1 + k, i + 2, x[i], "n");
      });
    });
    t.put(r + 3, 0, "Net tax to pay (simple difference)", "tot", 2);
    ["cgst", "sgst", "igst"].forEach(function (k, i) {
      var c = xcol(i + 3),
        o = [g0.tot.c, g0.tot.s, g0.tot.i][i];
      t.put(r + 3, i + 3, { f: c + (r + 1) + "-" + c + (r + 2), v: r2(o - num(itc[k])) }, "totn");
    });
    t.put(
      r + 5,
      0,
      "Calculation aid, not tax advice. IGST credit can be set off against CGST and SGST in a fixed order. Confirm with your CA before paying.",
      "wrap",
      5
    );
    t.high[r + 5] = 30;
    /* the same columns as your own sales register */
    var H = [
        "Date",
        "Invoice No",
        "Customer",
        "Customer GSTIN",
        "State code",
        "Type",
        "Taxable value",
        "GST %",
        "CGST",
        "SGST",
        "IGST",
        "Invoice value"
      ],
      K = ["d", "c", "t", "t", "c", "c", "n", "p", "n", "n", "n", "n"];
    var s = {
      name: "Register",
      cols: [12, 13, 34, 20, 9, 8, 17, 8, 14, 14, 14, 17],
      rows: [
        [{ v: "Sales register (for GSTR-1 and GSTR-3B)", s: "title" }],
        [{ v: b.name + "   |   " + monL(month) + "   |   one row for each invoice and GST rate", s: "small" }],
        null,
        H.map(function (x) {
          return { v: x, s: "head" };
        })
      ],
      high: { 1: 24, 4: 30 },
      freeze: 4,
      wide: true
    };
    g0.reg.forEach(function (x) {
      var gs = x.g;
      s.rows.push(
        [
          xdate(x.date),
          x.no || "",
          x.cust || "",
          gs,
          (gs || b.gstin || "").slice(0, 2),
          gs ? "B2B" : "B2C",
          x.t,
          x.rate,
          x.c,
          x.s,
          x.i,
          x.v
        ].map(function (v, i) {
          return { v: v, s: K[i] };
        })
      );
    });
    if (g0.reg.length) {
      var end = 4 + g0.reg.length;
      s.filter = "A4:L" + end;
      s.rows.push(
        H.map(function (x, i) {
          var c = xcol(i);
          return [6, 8, 9, 10, 11].indexOf(i) < 0
            ? { v: i ? "" : "Total", s: "tot" }
            : {
                f: "SUBTOTAL(109," + c + "5:" + c + end + ")",
                v: [g0.tot.t, 0, g0.tot.c, g0.tot.s, g0.tot.i, g0.tot.v][i - 6],
                s: "totn"
              };
        })
      );
    } else s.rows.push([{ v: "No tax invoices in this month", s: "small" }]);
    if (!g0.cn.length) return [t, s];
    /* credit notes stand on a sheet of their own, as GSTR-1 asks for them separately */
    var N = [
        "Date",
        "Credit note",
        "Invoice",
        "Customer",
        "Customer GSTIN",
        "Taxable value",
        "GST %",
        "CGST",
        "SGST",
        "IGST",
        "Total"
      ],
      Q = ["d", "c", "c", "t", "t", "n", "p", "n", "n", "n", "n"],
      e = 4 + g0.cn.length,
      u = {
        name: "Credit notes",
        cols: [12, 13, 13, 34, 20, 17, 8, 14, 14, 14, 17],
        rows: [
          [{ v: "Credit notes", s: "title" }],
          [{ v: b.name + "   |   " + monL(month) + "   |   taken off the sales of this month", s: "small" }],
          null,
          N.map(function (x) {
            return { v: x, s: "head" };
          })
        ],
        high: { 1: 24, 4: 30 },
        freeze: 4,
        wide: true,
        filter: "A4:K" + e
      };
    g0.cn.forEach(function (x) {
      u.rows.push(
        [xdate(x.date), x.no || "", x.inv || "", x.cust || "", x.g, x.t, x.rate, x.c, x.s, x.i, x.v].map(
          function (v, i) {
            return { v: v, s: Q[i] };
          }
        )
      );
    });
    u.rows.push(
      N.map(function (x, i) {
        var c = xcol(i),
          k = { 5: "t", 7: "c", 8: "s", 9: "i", 10: "v" }[i];
        return k
          ? { f: "SUBTOTAL(109," + c + "5:" + c + e + ")", v: g0.CN[k], s: "totn" }
          : { v: i ? "" : "Total", s: "tot" };
      })
    );
    return [t, s, u];
  }
  function xlsInflow(from, to) {
    return [
      listSheetX("payments", from, to),
      listSheetX("months", from.slice(0, 7) + "-01", to),
      listSheetX("invoices", from, to, "Billed in this period")
    ].concat(listRows("creditnotes", from, to).length ? [listSheetX("creditnotes", from, to)] : []);
  }

  /* ==========================================================
   PART 26. LETTERHEAD
   Letters on the company letterhead, ready texts, your own letterhead picture
   ========================================================== */
  /* ===== Letters on the company letterhead =====
   The head comes from the Settings page, the same as on every other document. Or choose your own letterhead picture, or leave the space blank for paper that is printed already. */
  var LETTERS = [
    ["A blank letter", "", ""],
    [
      "Covering letter for a quotation",
      "Quotation for fire safety work",
      "Thank you for your enquiry. We are pleased to enclose our quotation for the fire safety equipment and services you asked for.\n\nOur team will supply, install and test everything, and explain its use to your staff. If you would like a change in the quantities, please tell us and we will send a new quotation.\n\nWe look forward to your order."
    ],
    [
      "Payment reminder",
      "Payment due",
      "This is a friendly reminder that the payment for our invoice is still open. We request you to arrange it at the earliest.\n\nIf you have paid in the meantime, please ignore this letter and share the payment details with us."
    ],
    [
      "Work completed",
      "Completion of fire safety work",
      "We are glad to inform you that the fire safety work at your premises is complete. The equipment was installed and tested, and its use was explained to your staff.\n\nPlease check the work and confirm it by signing the copy of this letter. For any help, call us at the numbers above."
    ],
    [
      "Yearly service is due",
      "Yearly service of your fire safety equipment",
      "Your fire safety equipment is due for its yearly check. Regular service keeps it ready for use.\n\nPlease tell us a day and time that suit you. Our technician will check every unit, refill or replace what is needed after your approval, and give you a service report."
    ],
    [
      "Authorisation letter",
      "Authorisation",
      "We hereby authorise the person named below to visit your premises on our behalf for inspection, service and collection of documents.\n\nName:\nPhone:\n\nPlease extend your co-operation."
    ]
  ];
  /* head: own details, a picture, or blank. top and bottom: the free space in mm for a picture or printed paper */
  function headSet() {
    return Object.assign({ kind: "own", top: 50, bottom: 25 }, S.head || {});
  }
  function letterName(l) {
    return "LETTER " + (l.no || "") + " " + (l.to || "");
  }
  /* the first page and every further page get the same head */
  function letterPage(blank) {
    var b = biz(),
      H = headSet(),
      d = new window.jspdf.jsPDF({ unit: "mm", format: "a4", compress: true }),
      c = { d: d, y: 15 },
      pic = H.kind === "picture" && H.img;
    if (H.kind === "own" || (H.kind === "picture" && !pic)) {
      c.page = function () {
        frame(d);
      };
      c.top = 15;
      frame(d);
      headTop(d, b);
      c.y = 52;
      c.line = true;
    } else {
      c.page = function () {
        if (pic) d.addImage(H.img, "JPEG", 0, 0, 210, 297, "letterhead", "FAST");
      };
      c.top = Math.max(10, num(H.top));
      c.bot = 297 - Math.max(10, num(H.bottom));
      c.page();
      c.y = c.top;
    }
    if (!blank) return c;
    letterEnd(c);
    return c;
  }
  function letterEnd(c) {
    var d = c.d,
      n = d.getNumberOfPages(),
      guest = window.JF_SYNC.state().guest;
    for (var i = 1; i <= n; i++) {
      d.setPage(i);
      if (guest) sampleMark(d);
      if (c.line) {
        d.setDrawColor.apply(d, RED);
        d.setLineWidth(0.3);
        d.line(MX, 285.2, MX + CW, 285.2);
      }
      if (n > 1)
        txt(d, "Page " + i + " of " + n, MX + CW, c.line ? 288.6 : Math.min(292, (c.bot || BOT) + 6), {
          size: 8,
          color: MUT,
          align: "right"
        });
    }
  }
  function pdfLetter(l) {
    var b = biz(),
      c = letterPage(),
      d = c.d,
      S1 = 10.5,
      gap = 2.6,
      row = function (t, o) {
        para(c, t, Object.assign({ size: S1 }, o));
      };
    txt(d, l.no ? "Ref: " + l.no : "", MX, c.y + 4, { size: S1, bold: true });
    txt(d, "Date: " + dmy(l.date), MX + CW, c.y + 4, { size: S1, bold: true, align: "right" });
    c.y += 12;
    row("To");
    if (l.to) row(l.to, { bold: true });
    String(l.address || "")
      .split("\n")
      .forEach(function (x) {
        if (x.trim()) row(x.trim(), { w: 100 });
      });
    c.y += 5;
    if (l.subject) {
      row(l.subject, { lead: "Subject:", bold: true });
      c.y += 4;
    }
    row(l.greet || "Dear Sir or Madam,");
    c.y += gap;
    String(l.body || "")
      .split("\n")
      .forEach(function (x) {
        if (!x.trim()) {
          c.y += gap;
          return;
        }
        var bl = /^\s*[-\u2022]\s+/.test(x),
          no = /^\s*(\d+[.)])\s+(.*)$/.exec(x);
        if (bl || no) {
          need(c, lh(S1));
          if (bl) {
            d.setFillColor.apply(d, INK);
            d.circle(MX + 3, c.y + lh(S1) * 0.5, 0.5, "F");
          } else txt(d, no[1], MX + 1, c.y + lh(S1) * 0.78, { size: S1 });
          para(c, bl ? x.replace(/^\s*[-\u2022]\s+/, "") : no[2], { x: MX + 7, w: CW - 7, size: S1 });
        } else row(x);
        c.y += 0.8;
      });
    need(c, hasSign(l) ? 52 : 44);
    c.y += 6;
    row("Yours faithfully,");
    c.y += 1;
    row("For " + b.name, { bold: true });
    c.y += hasSign(l) ? 25 : 19;
    putSign(d, l, MX + 66, c.y - 2, 66);
    row(l.sign || "Authorised Signatory", { bold: true });
    if (l.sign && l.role) row(l.role);
    if (l.sign && !l.role) row("Authorised Signatory");
    if (l.encl) {
      c.y += 5;
      row(l.encl, { lead: "Enclosed:" });
    }
    letterEnd(c);
    return c;
  }
  /* ---- the letterhead itself ---- */
  function blankHead() {
    return savePdf(letterPage(true), "Letterhead " + tcase(biz().name));
  }
  /* a picture is made small enough to travel with the records: A4 at 150 dots per inch */
  async function headPicture(file) {
    var u = URL.createObjectURL(file);
    try {
      var im = await new Promise(function (ok, no) {
          var i = new Image();
          i.onload = function () {
            ok(i);
          };
          i.onerror = no;
          i.src = u;
        }),
        q = 0.86,
        t = "",
        W = 1240,
        cv = h("canvas", { width: W, height: 1754 }),
        g = cv.getContext("2d");
      g.fillStyle = "#fff";
      g.fillRect(0, 0, W, 1754);
      var k = Math.min(W / im.naturalWidth, 1754 / im.naturalHeight),
        w = im.naturalWidth * k,
        x = im.naturalHeight * k;
      /* a page that is nearly A4 fills it, a strip stands at the top */ if (x > 1500 && w > 1080) {
        w = W;
        x = 1754;
      }
      g.drawImage(im, (W - w) / 2, 0, w, x);
      do {
        t = cv.toDataURL("image/jpeg", q);
        q -= 0.12;
      } while (t.length > 26e4 && q > 0.3);
      return t.length > 42e4 ? "" : t;
    } finally {
      URL.revokeObjectURL(u);
    }
  }
  function headSheet() {
    var H = clone(headSet()),
      box = h("div", { class: "stack" }),
      pick = h("input", {
        type: "file",
        accept: "image/png,image/jpeg,image/webp",
        class: "hide",
        id: "lh-file",
        "aria-label": "Choose the picture"
      }),
      top = inp("lh-top", "number", H.top, { min: "10", max: "120", step: "1", inputmode: "numeric" }),
      bot = inp("lh-bottom", "number", H.bottom, { min: "10", max: "90", step: "1", inputmode: "numeric" });
    function draw() {
      var own = H.kind === "own",
        pic = H.kind === "picture";
      fill(
        box,
        seg(
          [
            ["own", "Company head"],
            ["picture", "Own picture"],
            ["blank", "Printed paper"]
          ],
          H.kind,
          function (v) {
            H.kind = v;
            markDirty();
            draw();
          },
          "Letterhead"
        ),
        h(
          "p",
          { class: "note" },
          own
            ? "Logo, name, address, phones and GSTIN from the Settings page, the same as on every document."
            : pic
              ? "Your own letterhead as a picture of the whole page. PNG or JPG, best in A4."
              : "For paper that has the letterhead on it already. The top and the bottom stay free."
        ),
        pic
          ? h(
              "div",
              { class: "actions" },
              btn(
                H.img ? "Choose another picture" : "Choose the picture",
                "image",
                function () {
                  pick.click();
                },
                "small dark"
              ),
              pick
            )
          : null,
        pic && H.img ? h("img", { class: "sheetpic", src: H.img, alt: "Your letterhead" }) : null,
        own
          ? null
          : h(
              "div",
              { class: "grid2" },
              fld("Free space at the top (mm)", top),
              fld("Free space at the bottom (mm)", bot)
            )
      );
    }
    pick.addEventListener("change", async function () {
      var f = pick.files[0];
      pick.value = "";
      if (!f) return;
      var t = "";
      try {
        t = await headPicture(f);
      } catch (e) {}
      if (!t) {
        toast("This picture cannot be used. Take a PNG or JPG file.", true);
        return;
      }
      H.img = t;
      markDirty();
      draw();
    });
    async function save() {
      if (H.kind === "picture" && !H.img) {
        toast("Choose the picture first", true);
        return;
      }
      var o = {
        kind: H.kind,
        top: Math.min(120, Math.max(10, num(top.value) || 50)),
        bottom: Math.min(90, Math.max(10, num(bot.value) || 25))
      };
      if (H.img) o.img = H.img;
      var ok = await write(function () {
        return db.doc("settings/letterhead").set(o);
      }, "Letterhead saved");
      if (ok) closeSheet();
    }
    draw();
    return openSheet("Letterhead", box, { foot: [btn("Save", null, save, "primary grow")] });
  }

  /* ---- the page ---- */
  function letterCard(l) {
    return h(
      "article",
      { class: "box dcard" },
      K.byLine("letters/" + l.id),
      h(
        "button",
        {
          type: "button",
          class: "dgo",
          onclick: function () {
            letterSheet(l);
          }
        },
        h("span", { class: "row" }, h("b", null, l.to || "Letter"), h("b", { class: "num" }, l.no || "")),
        h("span", { class: "sub clip" }, l.subject || String(l.body || "").slice(0, 120)),
        h("span", { class: "sub" }, fmtDate(l.date))
      ),
      h(
        "div",
        { class: "actions" },
        sendBtns("letters", l)
      )
    );
  }
  function lettersView() {
    var list = h("div", { class: "stack" }),
      look = h("div"),
      H = h("div"),
      q = h("input", {
        class: "search",
        type: "search",
        id: "letterSearch",
        placeholder: "Search name, subject or number",
        "aria-label": "Search letters",
        oninput: typed(
          function (v) {
            VS.letterQ = v;
          },
          function () {
            draw();
          }
        )
      });
    function draw() {
      var s = String(VS.letterQ || "")
          .trim()
          .toLowerCase(),
        h0 = headSet(),
        rows = S.letters
          .filter(function (l) {
            return !s || [l.to, l.no, l.subject, l.body, l.address].join(" ").toLowerCase().indexOf(s) >= 0;
          })
          .sort(byDate),
        p = paged(rows, "letters", 24, s, draw, list);
      look.replaceChildren(viewSwitch("letters", "cards", draw));
      H.replaceChildren(
        h(
          "div",
          { class: "note-bar plain" },
          ic("stamp"),
          h(
            "span",
            null,
            "Letterhead: " +
              (h0.kind === "own"
                ? "company head from the Settings page"
                : h0.kind === "picture"
                  ? "your own picture"
                  : "blank space for printed paper")
          ),
          btn("Change", null, headSheet, "small")
        )
      );
      fill(
        list,
        rows.length
          ? viewOf("letters", "cards") === "cards"
            ? h("div", { class: "cards" }, p.rows.map(letterCard))
            : h(
                "ul",
                { class: "flist box" },
                p.rows.map(function (l) {
                  return lineBtn(
                    "scroll-text",
                    l.to || "Letter",
                    [l.no, l.subject, fmtDate(l.date)].filter(Boolean).join(" · "),
                    null,
                    function () {
                      letterSheet(l);
                    }
                  );
                })
              )
          : emptyMsg(
              "letters",
              0,
              S.letters.length
                ? "No letter matches."
                : "No letters yet. Tap New letter, choose a ready text, and it is printed on your letterhead."
            ),
        p.bar
      );
    }
    return {
      title: function () {
        return "Letterhead";
      },
      sub: function () {
        return "Letters on the company letterhead";
      },
      el: h(
        "div",
        { class: "stack" },
        bar(
          btn(
            "New letter",
            "plus",
            function () {
              letterSheet(null);
            },
            "primary"
          ),
          btn("Blank letterhead", "printer", blankHead)
        ),
        H,
        h("div", { class: "bar" }, q, look),
        list
      ),
      refresh: draw
    };
  }
  function letterSheet(l0, o) {
    o = o || {};
    var isNew = !l0 || !!o.copy,
      last = S.letters.slice().sort(byDate)[0] || {},
      d = l0
        ? clone(l0)
        : Object.assign(
            {
              no: nextNo(S.letters, "no", "LT/1"),
              date: iso(today()),
              greet: "Dear Sir or Madam,",
              sign: last.sign || "",
              role: last.role || ""
            },
            o.start
          );
    if (o.copy) {
      d.no = nextNo(S.letters, "no", "LT/1");
      d.date = iso(today());
    }
    var f = {
        no: inp("lt-no", "text", d.no),
        date: inp("lt-date", "date", d.date),
        to: inp("lt-to", "text", d.to, { list: "lt-custs", autocomplete: "off" }),
        addr: area("lt-addr", d.address, 3),
        phone: inp("lt-phone", "text", d.phone),
        email: inp("lt-email", "text", d.email, { inputmode: "email", autocapitalize: "none", spellcheck: "false" }),
        sub: inp("lt-sub", "text", d.subject),
        greet: inp("lt-greet", "text", d.greet),
        body: area("lt-body", d.body, 11),
        sign: inp("lt-sign", "text", d.sign, { placeholder: "Name under the signature" }),
        role: inp("lt-role", "text", d.role, { placeholder: "For example: Proprietor" }),
        encl: inp("lt-encl", "text", d.encl, { placeholder: "For example: quotation QT/4" })
      },
      ready = sel(
        [["", "Choose a ready text"]].concat(
          LETTERS.map(function (x, n) {
            return [String(n), x[0]];
          })
        ),
        "",
        "lt-ready"
      ),
      tick = signTicks(d, isNew, "lt"),
      undo = null,
      back = h(
        "button",
        {
          class: "link",
          type: "button",
          hidden: true,
          onclick: function () {
            f.sub.value = undo[0];
            f.body.value = undo[1];
            back.hidden = true;
            autoGrow(f.body);
          }
        },
        "Bring back what was there before"
      );
    function take(c) {
      f.to.value = c.name || c.company || f.to.value;
      f.addr.value = c.address || c.place || f.addr.value;
      f.phone.value = c.phone || f.phone.value;
      f.email.value = mailsIn([c.email, c.phone].join(" "))[0] || f.email.value;
    }
    f.to.addEventListener("change", function () {
      var k = custKey(f.to.value),
        c = S.customers.filter(function (x) {
          return custKey(x.name) === k;
        })[0];
      if (c && !f.addr.value.trim()) take(c);
    });
    ready.addEventListener("change", function () {
      var t = LETTERS[+ready.value];
      if (ready.value === "" || !t) return;
      if (f.body.value.trim()) {
        undo = [f.sub.value, f.body.value];
        back.hidden = false;
      }
      f.sub.value = t[1];
      f.body.value = t[2];
      autoGrow(f.body);
    });
    f.body.addEventListener("input", function () {
      autoGrow(f.body);
    });
    setTimeout(function () {
      autoGrow(f.body);
    }, 0);
    async function save(look) {
      var no = f.no.value.trim();
      if (!look && (!f.to.value.trim())) {
        toast("Write who the letter goes to", true);
        f.to.focus();
        return null;
      }
      if (!look && (!f.body.value.trim())) {
        toast("Write the letter first", true);
        f.body.focus();
        return null;
      }
      if (!look && (
        no &&
        S.letters.some(function (x) {
          return (isNew || x.id !== l0.id) && custKey(x.no) === custKey(no);
        })
      )) {
        var nx = nextNo(S.letters, "no", "LT/1");
        toast(no + " is already used. Changed to " + nx + ", check it and save again.", true);
        f.no.value = nx;
        return null;
      }
      var id = isNew ? newId("letters") : l0.id,
        rec = Object.assign(isNew ? { by: who(), created: stamp() } : bare(byId(S.letters, id) || l0), {
          no: no,
          date: f.date.value || iso(today()),
          to: f.to.value.trim(),
          address: f.addr.value.trim(),
          phone: f.phone.value.trim(),
          email: f.email.value.trim(),
          subject: f.sub.value.trim(),
          greet: f.greet.value.trim(),
          body: f.body.value.replace(/\s+$/, ""),
          sign: f.sign.value.trim(),
          role: f.role.value.trim(),
          encl: f.encl.value.trim(),
          esign: tick.get().esign,
          seal: tick.get().seal
        });
      if (look) return Object.assign(isNew ? {} : { id: id }, rec);
      var ok = await write(
        function () {
          return db.collection("letters").doc(id).set(rec);
        },
        "Letter " + (no || "") + " saved"
      );
      if (!ok) return null;
      window.JF_SYNC.queuePdf("letters/" + id);
      return Object.assign({ id: id }, rec);
    }
    var s = openSheet(
      isNew ? "New letter" : "Letter " + (d.no || ""),
      h(
        "div",
        { class: "stack" },
        custList("lt-custs"),
        h("div", { class: "grid2" }, fld("Number", f.no), fld("Date", f.date)),
        h("h4", null, "To"),
        custPicker(take),
        h(
          "div",
          { class: "grid2 one" },
          fld("Name", f.to),
          fld("Phone", f.phone),
          fld("Address", f.addr),
          fld("Email", f.email)
        ),
        h("h4", null, "Letter"),
        h("div", { class: "grid2 one" }, fld("Ready text", ready), fld("Subject", f.sub)),
        back,
        fld("Greeting", f.greet),
        fld("Text", f.body, "An empty line starts a new paragraph. A line that starts with - becomes a point."),
        h("div", { class: "grid2 one" }, fld("Signed by", f.sign), fld("Position", f.role)),
        tick.el,
        fld("Enclosed", f.encl),
        isNew
          ? null
          : h(
              "div",
              { class: "actions" },
              btn("Make a copy", "copy", function () {
                closeSheet(function () {
                  letterSheet(byId(S.letters, l0.id) || l0, { copy: true });
                });
              }),
              delBtn(async function () {
                var ok = await write(function () {
                  return db.collection("letters").doc(l0.id).delete();
                }, "Letter deleted");
                if (ok) {
                  window.JF_SYNC.queuePdf("letters/" + l0.id);
                  closeSheet();
                }
              })
            )
      ),
      { wide: true, rec: l0 && l0.id && !isNew ? "letters/" + l0.id : null, foot: [saveBtn("letters", save)] }
    );
    if (o.copy || o.start) markDirty();
    return s;
  }

  /* ==========================================================
   PART 27. FILES PAGE
   Where the data is saved, documents made in the app, old files in Google Drive
   ========================================================== */
  /* ===== Files: documents made here and your old files, linked to Google Drive ===== */
  var OLDF = { path: [], list: null, at: 0, busy: false, err: "", up: [], sending: false };
  /* what kind of file it is: icon and word */
  function fileKind(f) {
    var m = String(f.mimeType || ""),
      e = (/\.([a-z0-9]+)$/i.exec(f.name || "") || ["", ""])[1].toLowerCase(),
      is = function (re, x) {
        return re.test(m) || (x.indexOf(e) >= 0 && !!e);
      };
    return /folder$/.test(m)
      ? ["folder", "Folder"]
      : is(/pdf$/, ["pdf"])
        ? ["file-text", "PDF"]
        : is(/spreadsheet|excel|csv/, ["xls", "xlsx", "csv", "ods"])
          ? ["file-spreadsheet", "Excel"]
          : is(/^image\//, ["jpg", "jpeg", "png", "heic", "webp"])
            ? ["image", "Photo"]
            : is(/word|google-apps\.document|opendocument\.text/, ["doc", "docx", "odt"])
              ? ["file-text", "Word"]
              : is(/^video\//, ["mp4", "mov"])
                ? ["file", "Video"]
                : ["file", e ? e.toUpperCase() : "File"];
  }
  function fileSize(n) {
    n = num(n);
    return !n ? "" : n < 1048576 ? Math.max(1, Math.round(n / 1024)) + " KB" : (n / 1048576).toFixed(1) + " MB";
  }
  function whenText(s) {
    var d = new Date(s);
    if (isNaN(d)) return "";
    return (
      fmtDate(iso(d)) +
      (diffDays(today(), parse(iso(d))) === 0
        ? ", " + d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })
        : "")
    );
  }
  function outLink(icon, t, sub, url) {
    return h(
      "a",
      { href: url, target: "_blank", rel: "noopener" },
      ic(icon),
      h("span", null, h("b", null, t), h("small", null, sub)),
      ic("external-link")
    );
  }

  /* everything made in the app, newest first */
  function madeHere() {
    return S.invoices
      .map(function (i) {
        return {
          key: "invoices/" + i.id,
          d: i.date || "",
          no: i.no,
          cust: i.custName || "Customer",
          kind: PAPER.invoices.dir(i),
          name: DOCNAME[i.docType || "TAX INVOICE"] + " " + (i.no || ""),
          sub: money(grandOf(i)),
          icon: i.docType === "QUOTATION" ? "file-text" : "receipt-text",
          r: i,
          pdf: function () {
            return savePdf(pdfInvoice(i), pdfName(i), "invoices/" + i.id);
          },
          xls: function () {
            return saveXlsx(xlsInvoice(i), pdfName(i));
          },
          open: function () {
            invoiceSheet(i);
          }
        };
      })
      .concat(
        S.warranties.map(function (w) {
          return {
            key: "warranties/" + w.id,
            d: w.issueDate || "",
            no: w.certNo,
            cust: w.custName || "Customer",
            kind: "Warranty",
            name: "Warranty certificate " + (w.certNo || ""),
            sub: "",
            icon: "shield-check",
            pdf: function () {
              return savePdf(pdfWarranty(w), wName(w), "warranties/" + w.id);
            },
            open: function () {
              warrantySheet(w);
            }
          };
        }),
        S.creditnotes.map(function (c) {
          return {
            key: "creditnotes/" + c.id,
            d: c.date || "",
            no: c.no,
            cust: c.custName || "Customer",
            kind: "Credit notes",
            name: "Credit note " + (c.no || ""),
            sub: "\u2212" + money(grandOf(c)),
            icon: "file-minus",
            pdf: function () {
              return savePdf(pdfInvoice(c), creditName(c), "creditnotes/" + c.id);
            },
            xls: function () {
              return saveXlsx(xlsInvoice(c), creditName(c));
            },
            open: function () {
              creditSheet(c);
            }
          };
        }),
        S.challans.map(function (c) {
          return {
            key: "challans/" + c.id,
            d: c.date || "",
            no: c.no,
            cust: c.custName || "Customer",
            kind: "Challans",
            name: "Delivery challan " + (c.no || ""),
            sub: "",
            icon: "truck",
            pdf: function () {
              return savePdf(pdfChallan(c), challanName(c), "challans/" + c.id);
            },
            xls: function () {
              return saveXlsx(xlsChallan(c), challanName(c));
            },
            open: function () {
              challanSheet(c);
            }
          };
        }),
        S.versions.map(function (v) {
          return {
            key: "versions/" + v.id,
            d: v.date || "",
            no: v.no,
            cust: v.rec.custName || "Customer",
            kind: "Older versions",
            name: PAPER.versions.label(v),
            sub: money(grandOf(v.rec)),
            icon: "history",
            pdf: function () {
              return savePdf(pdfInvoice(versionRec(v)), versionName(v), "versions/" + v.id);
            },
            open: function () {
              versionSheet(v);
            }
          };
        }),
        S.eways.map(function (c) {
          return {
            key: "eways/" + c.id,
            d: c.date || "",
            no: c.no,
            cust: c.custName || "Customer",
            kind: "E-way challans",
            name: "E-way challan " + (c.no || ""),
            sub: "for " + (c.docNo || ""),
            icon: "scroll-text",
            pdf: function () {
              return savePdf(pdfEway(c), ewayName(c), "eways/" + c.id);
            },
            open: function () {
              ewaySheet(c);
            }
          };
        }),
        S.visits
          .filter(function (v) {
            return v.status === "Done";
          })
          .map(function (v) {
            return {
              key: "visits/" + v.id,
              d: v.date || "",
              no: v.no,
              cust: v.custName || "Customer",
              kind: "Visits",
              name: "Service report " + (v.no || ""),
              sub: "",
              icon: "hard-hat",
              pdf: function () {
                return savePdf(pdfVisit(v), visitName(v), "visits/" + v.id);
              },
              open: function () {
                visitSheet(v);
              }
            };
          }),
        S.letters.map(function (l) {
          return {
            key: "letters/" + l.id,
            d: l.date || "",
            no: l.no,
            cust: l.to || "Letter",
            kind: "Letters",
            name: "Letter " + (l.no || ""),
            sub: "",
            icon: "scroll-text",
            pdf: function () {
              return savePdf(pdfLetter(l), letterName(l), "letters/" + l.id);
            },
            open: function () {
              letterSheet(l);
            }
          };
        }),
        S.mous.map(function (m) {
          return {
            key: "mous/" + m.id,
            d: m.updated || "",
            no: "",
            cust: (m.fields && m.fields.p2Name) || "Second party not set",
            kind: "MOU",
            name: m.title || "MOU",
            sub: m.status || "Draft",
            icon: "handshake",
            pdf: function () {
              return savePdf(pdfMou(m), mouName(m), "mous/" + m.id);
            },
            open: function () {
              mouSheet(m);
            }
          };
        })
      )
      .sort(function (a, b) {
        return b.d.localeCompare(a.d) || noUp(b.no || "", a.no || "");
      });
  }
  /* one document: PDF, Excel, its copy in Drive, or the form */
  function docFile(x) {
    var Y = window.JF_SYNC,
      s = Y.state(),
      K = x.key.split("/"),
      R = byId(S[K[0]], K[1]),
      spot = h("div", { class: "choice" }),
      go = function (icon, t, sub, fn) {
        return h(
          "button",
          { type: "button", onclick: fn },
          ic(icon),
          h("span", null, h("b", null, t), h("small", null, sub)),
          ic("chevron-right")
        );
      },
      note = function (t, b) {
        spot.replaceChildren(
          h("div", { class: "rowlab" }, ic("cloud-off"), h("span", { class: "grow sub" }, t), b || null)
        );
      };
    var sh = openSheet(
      x.name,
      h(
        "div",
        { class: "stack" },
        h("p", { class: "sub" }, [x.cust, x.d ? longDate(x.d) : "", x.sub].filter(Boolean).join(" · ")),
        h(
          "div",
          { class: "choice" },
          R
            ? choiceRow("eye", "View", "See the paper on the screen", function () {
                closeSheet(function () {
                  viewDoc(K[0], R, x.open);
                });
              })
            : null,
          R
            ? sendRows(K[0], R, function (fn) {
                return function () {
                  closeSheet(fn);
                };
              })
            : null
        ),
        spot,
        h(
          "div",
          { class: "choice" },
          go("arrow-right", "Open the form", "See or change what is in it", function () {
            closeSheet(x.open);
          })
        )
      ),
      { guard: false }
    );
    if (s.guest) note("In the real app the copy in Google Drive opens from here.");
    else if (!s.drive) note("Connect Google Drive to open the copy that is kept there.");
    else {
      note("Looking for the copy in Google Drive.");
      look(0);
    }
    /* after Save it now it looks again a few times, until the copy is there */
    function look(again) {
      Y.copyOf(x.key).then(
        function (f) {
          if (!sh.el.isConnected) return;
          if (f)
            spot.replaceChildren(
              outLink(
                "folder-open",
                "Open in Google Drive",
                "Copy saved " + whenText(f.modifiedTime),
                Y.driveLink(f.webViewLink)
              )
            );
          else if (again)
            setTimeout(function () {
              look(again - 1);
            }, 3000);
          else
            note(
              "The copy is not in Google Drive yet.",
              btn(
                "Save it now",
                null,
                function () {
                  Y.queuePdf(x.key);
                  note("Saving the copy to Google Drive.");
                  setTimeout(function () {
                    look(5);
                  }, 3500);
                },
                "small"
              )
            );
        },
        function () {
          note("Could not reach Google Drive. Try again in a moment.");
        }
      );
    }
  }

  /* one old file */
  function oldFile(f) {
    var Y = window.JF_SYNC,
      k = fileKind(f),
      own = f.owners && f.owners[0],
      google = /^application\/vnd\.google-apps\./.test(f.mimeType || ""),
      phone = /iPhone|iPad|Android/i.test(navigator.userAgent),
      blob = null;
    var t = h("b", null, "Get the file"),
      u = h("small", null, phone ? "To share or save on this phone" : "To save on this computer"),
      gb = h("button", { type: "button", onclick: get }, ic("download"), h("span", null, t, u), ic("chevron-right"));
    /* phones share a file only straight after a tap, so there is a second tap when it has arrived */
    async function get() {
      if (blob) {
        try {
          await Y.save({ filename: f.name, data: blob });
          toast("File ready");
        } catch (e) {}
        return;
      }
      gb.disabled = true;
      t.textContent = "Getting the file";
      try {
        blob = await Y.getFile(f.id);
        if (f.mimeType && !blob.type) blob = new Blob([blob], { type: f.mimeType });
        t.textContent = phone ? "Ready. Tap to share or save" : "Get the file again";
        if (!phone) await Y.save({ filename: f.name, data: blob });
      } catch (e) {
        t.textContent = "Get the file";
        toast("Could not get the file. Open it in Google Drive instead.", true);
      }
      gb.disabled = false;
    }
    openSheet(
      f.name,
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "sub" },
          [
            k[1],
            fileSize(f.size),
            whenText(f.modifiedTime),
            own && (own.displayName || own.emailAddress) ? "added by " + (own.displayName || own.emailAddress) : ""
          ]
            .filter(Boolean)
            .join(" · ")
        ),
        h(
          "div",
          { class: "choice" },
          /PDF|Excel|Photo/.test(k[1]) && !google
            ? h(
                "button",
                {
                  type: "button",
                  onclick: async function (e) {
                    var b = e.currentTarget;
                    b.disabled = true;
                    toast("Getting " + f.name);
                    try {
                      var x = await Y.getFile(f.id);
                      if (f.mimeType && !x.type) x = new Blob([x], { type: f.mimeType });
                      closeSheet(function () {
                        uploadOld({ drive: { name: f.name, blob: x, id: f.id } });
                      });
                    } catch (z) {
                      toast("Could not get the file. Try again.", true);
                    }
                    b.disabled = false;
                  }
                },
                ic("pencil"),
                h("span", null, h("b", null, "Edit and save in the app"), h("small", null, "Opens a filled form for a quotation or invoice")),
                ic("chevron-right")
              )
            : null,
          outLink("folder-open", "Open in Google Drive", "See, rename or delete it there", Y.driveLink(f.webViewLink)),
          google ? null : gb
        )
      ),
      { guard: false }
    );
  }

  function filesView() {
    var Y = window.JF_SYNC,
      root = h("div", { class: "stack" }),
      where = h("section", { class: "box", "aria-label": "Where your data is saved" }),
      head = h("div"),
      docs = h("div", { class: "stack" }),
      old = h("div", { class: "stack" }),
      chips = h("div"),
      list = h("div", { class: "stack" }),
      ups = h("div", { class: "stack" }),
      wkey = "",
      more = h("ul", { class: "kept" }),
      look = h("div"),
      moreBox = h("details", { class: "fold" }, h("summary", null, "What is kept there"), more),
      yr = h("select", { "aria-label": "Year", id: "fileYear" });
    var q = h("input", {
        class: "search",
        type: "search",
        id: "fileSearch",
        placeholder: "Search customer or number",
        "aria-label": "Search documents",
        oninput: typed(
          function (v) {
            VS.fileQ = v;
          },
          function () {
            drawDocs();
          }
        )
      });
    var type9 = typed(
      function (v) {
        VS.oldQ = v;
      },
      function () {
        drawList();
      }
    );
    var fbox = K.folderBox({
      keep: function (x) {
        return K.look9(x);
      },
      typed: function (v) {
        type9({ target: { value: v } });
      }
    });
    yr.addEventListener("change", function () {
      VS.fileYear = yr.value;
      drawDocs();
    });
    var pick = h("input", { type: "file", id: "oldPick", multiple: true, class: "hide", "aria-label": "Choose files" });
    pick.addEventListener("change", function () {
      var l = Array.prototype.slice.call(pick.files);
      pick.value = "";
      if (!l.length) return;
      openSheet(
        l.length === 1 ? l[0].name : l.length + " files",
        h(
          "div",
          { class: "choice" },
          choiceRow("pencil", "Edit and save in the app", "For old quotations and invoices. The form opens filled in, and you save it when it is right.", function () {
            closeSheet(function () {
              uploadOld({ files: l });
            });
          }),
          choiceRow("folder", "Only keep the files", "They go to Old files in Google Drive as they are", function () {
            closeSheet(function () {
              addAll(l);
            });
          })
        ),
        { guard: false }
      );
    });

    /* ---- where the data is ---- */
    function drawWhere() {
      var s = Y.state(),
        b = Y.book(),
        k = [
          s.kind,
          s.folder,
          s.waiting,
          s.pdfWaiting,
          b.at,
          b.busy,
          b.now,
          b.link,
          LOCAL.dir ? LOCAL.dir.name : ""
        ].join("|");
      if (k === wkey) return;
      wkey = k;
      if (s.guest) {
        where.replaceChildren(
          h("div", { class: "boxhd" }, h("h2", null, "Where your data is saved"), pill("Sample", "warn")),
          h(
            "p",
            { class: "sub" },
            "After the Google login, this box opens your Google Drive folder with a PDF copy of every document, one Excel file with all records, and your old files. In the guest login nothing goes to Google Drive."
          ),
          h("div", { class: "actions" }, btn("Full backup", "archive", backupSheet, "small"))
        );
        return;
      }
      var out = function (id, icon, t, url) {
          return h(
            "a",
            { class: "btn small", id: id, href: Y.driveLink(url), target: "_blank", rel: "noopener" },
            ic(icon),
            t
          );
        },
        line = function (t, x) {
          return h("li", null, h("b", null, t), h("span", null, x));
        };
      more.replaceChildren(
        line("Records", Y.dataFile + ". The app reads everything from this file. Do not rename or delete it."),
        line(
          "PDF copies",
          "One for each paper, in the folder " +
            Y.folderName +
            ". Each kind has its own folder there: Quotations, Invoices, Challans, E-way challans, Credit notes, Warranty, Letters, Older versions and so on."
        ),
        line(
          "Excel",
          b.name +
            ", all records in one file" +
            (b.busy ? ", being updated now" : b.at ? ", updated " + whenText(b.at) : "") +
            "."
        ),
        line("Old files", "The folder Old files, inside the folder " + Y.folderName + "."),
        line(
          "Backups",
          "A copy of all records every week, in the folder Backups, once the mails are switched on (Settings page). A full backup in one file: tap Full backup."
        ),
        line(
          "This device",
          "A copy for working without internet. What you enter goes to Google Drive as soon as it is connected."
        ),
        LOCAL.on
          ? h(
              "li",
              null,
              h("b", null, "Your folder"),
              h(
                "span",
                null,
                LOCAL.dir
                  ? "Save to this computer puts the files into your folder " + LOCAL.dir.name + ". "
                  : "Save to this computer asks once for a folder. ",
                h(
                  "button",
                  {
                    class: "link",
                    type: "button",
                    onclick: function () {
                      pickFolder().then(
                        function (d) {
                          toast("Files go to " + d.name + " from now on");
                          wkey = "";
                          drawWhere();
                        },
                        function () {}
                      );
                    }
                  },
                  LOCAL.dir ? "Choose another" : "Choose it now"
                )
              )
            )
          : ""
      );
      fill(
        where,
        h(
          "div",
          { class: "boxhd" },
          h("h2", null, "Where your data is saved"),
          pill(s.text, s.kind === "ok" ? "ok" : s.kind === "busy" ? "" : "warn")
        ),
        h(
          "p",
          { class: "sub" },
          "In the Google Drive of " +
            s.ownerEmail +
            (s.waiting ? ". Waiting to be saved: " + s.waiting : "") +
            (s.pdfWaiting ? ". PDF copies on the way: " + s.pdfWaiting : "")
        ),
        s.folder ? null : h("p", { class: "sub" }, "The folder is made the first time the owner logs in."),
        h(
          "div",
          { class: "actions" },
          s.folder
            ? out("goFolder", "folder-open", "Open folder", "https://drive.google.com/drive/folders/" + s.folder)
            : null,
          s.folder && b.link ? out("goBook", "file-spreadsheet", "Open Excel file", b.link) : null,
          btn("Full backup", "archive", backupSheet, "small")
        ),
        moreBox
      );
    }

    /* ---- documents made in the app ---- */
    function drawDocs() {
      var all = madeHere(),
        f = VS.fileKind || "All",
        s = String(VS.fileQ || "")
          .trim()
          .toLowerCase(),
        ys = [];
      all.forEach(function (x) {
        var y = x.d ? String(fyOf(x.d.slice(0, 7))) : "";
        if (y && ys.indexOf(y) < 0) ys.push(y);
      });
      ys.sort().reverse();
      if (ys.indexOf(VS.fileYear) < 0) VS.fileYear = "";
      yr.replaceChildren.apply(
        yr,
        opts(
          [["", "All years"]].concat(
            ys.map(function (y) {
              return [y, fyName(+y)];
            })
          ),
          VS.fileYear
        )
      );
      yr.hidden = ys.length < 2;
      look.replaceChildren(viewSwitch("files", "list", drawDocs));
      chips.replaceChildren(
        chipRow(
          ["All"].concat(
            [
              "Quotations",
              "Invoices",
              "Proforma invoices",
              "Bills of supply",
              "Challans",
              "E-way challans",
              "Credit notes",
              "Warranty",
              "Visits",
              "Letters",
              "MOU",
              "Older versions"
            ].filter(function (k) {
              return (
                k === f ||
                k === "Quotations" ||
                k === "Invoices" ||
                all.some(function (x) {
                  return x.kind === k;
                })
              );
            })
          ),
          f,
          function (v) {
            VS.fileKind = v;
            drawDocs();
          }
        )
      );
      var r = all.filter(function (x) {
          return (
            (f === "All" || x.kind === f) &&
            (!VS.fileYear || (x.d && String(fyOf(x.d.slice(0, 7))) === VS.fileYear)) &&
            (!s || [x.cust, x.no, x.name].join(" ").toLowerCase().indexOf(s) >= 0)
          );
        }),
        p = paged(r, "files", 40, f + "|" + s + "|" + VS.fileYear, drawDocs, list),
        cards = viewOf("files", "list") === "cards",
        out = [],
        m = null,
        ul;
      p.rows.forEach(function (x) {
        var k = x.d.slice(0, 7);
        if (K.small9() ? !ul : k !== m) {
          m = k;
          ul = h(cards ? "div" : "ul", { class: cards ? "cards" : "flist box" });
          out.push(K.small9() ? "" : h("h4", { class: "mon" }, k ? monL(k) : "No date"), ul);
        }
        ul.append(
          cards
            ? h(
                "article",
                { class: "box dcard" },
                h(
                  "button",
                  {
                    type: "button",
                    class: "dgo",
                    onclick: function () {
                      docFile(x);
                    }
                  },
                  h("span", { class: "row" }, h("b", null, x.cust), x.sub ? h("b", { class: "num" }, x.sub) : null),
                  h("span", { class: "sub" }, x.name + (x.d ? " · " + fmtDate(x.d) : ""))
                ),
                h(
                  "div",
                  { class: "actions" },
                  sendBtns(x.key.split("/")[0], byId(S[x.key.split("/")[0]], x.key.split("/")[1]))
                )
              )
            : h(
                "li",
                null,
                h(
                  "button",
                  {
                    type: "button",
                    onclick: function () {
                      docFile(x);
                    }
                  },
                  ic(x.icon),
                  h(
                    "span",
                    { class: "grow" },
                    h("b", null, x.cust),
                    h("small", null, x.name + (x.d ? " · " + fmtDate(x.d) : ""))
                  ),
                  x.sub ? h("b", { class: "num" }, x.sub) : null,
                  ic("chevron-right")
                )
              )
        );
      });
      if (!r.length)
        out = [
          emptyMsg(
            "invoices",
            0,
            all.length ? "No document matches." : "Quotations, invoices and certificates you save are listed here."
          )
        ];
      fill(list, out, p.bar);
    }

    /* ---- old files in Drive ---- */
    function here() {
      return OLDF.path.length ? OLDF.path[OLDF.path.length - 1] : { id: "", name: "Old files" };
    }
    async function load(force) {
      var s = Y.state();
      if (s.guest || !s.drive || !s.folder || OLDF.busy || (!force && OLDF.list && Date.now() - OLDF.at < 60000))
        return;
      OLDF.busy = true;
      OLDF.err = "";
      drawList();
      var at = here().id;
      try {
        var r = await Y.openFolder(at);
        if (here().id === at) {
          OLDF.list = r.files;
          OLDF.folder = r.id;
          OLDF.at = Date.now();
        }
      } catch (e) {
        OLDF.err = e && e.status === 404 ? "This folder is no longer in Google Drive." : Y.explain(e);
      }
      OLDF.busy = false;
      if (here().id !== at) load(true);
      else drawList();
    }
    function enter(f) {
      OLDF.path.push({ id: f.id, name: f.name });
      OLDF.list = null;
      goto("old");
      load(true);
    }
    /* back to a folder of Old files that stands n deep. 0 is Old files itself */
    function upTo(n) {
      OLDF.path.length = n;
      OLDF.list = null;
      goto("old");
      load(true);
    }
    function goto(x) {
      VS.fold = x;
      VS.oldQ = fbox.search.value = "";
      drawOld();
    }
    /* a paper that was made in the app, as a file */
    function paperItem(x) {
      var k = x.key.split("/")[0],
        r = byId(S[k], x.key.split("/")[1]);
      return {
        id: x.key,
        name: safeName(PAPER[k].name(r)) + ".pdf",
        type: PAPER[k].label(r).replace(r.no || " ", "").replace(/ version \d+$/, "").trim() || "Paper",
        mark: "pdf",
        at: x.d,
        sub: x.sub,
        who: x.cust,
        by: K.nameOf((Y.past(x.key) || {}).b),
        open: function () {
          viewDoc(k, r, x.open);
        },
        small: function (el) {
          fill(el, K.drawPdf(PAPER[k].pdf(r).d.output("arraybuffer"), true).el);
        }
      };
    }
    function papers() {
      return madeHere().concat(
        S.work
          .filter(function (w) {
            return K.T9.by[w.tool] && K.T9.by[w.tool].doc;
          })
          .map(function (w) {
            var t9 = K.T9.by[w.tool],
              am = K.T9.amount(t9, w);
            return {
              key: "work/" + w.id,
              d: w.date || String(w.created || "").slice(0, 10),
              no: w.no,
              cust: K.T9.who(w) || "",
              kind: t9.name,
              name: t9.one + " " + (w.no || ""),
              sub: am == null ? "" : money(am),
              open: function () {
                K.T9.form(w.tool, w);
              }
            };
          })
      );
    }
    /* a file in Google Drive */
    function driveItem(f) {
      var k = fileKind(f),
        dir = k[0] === "folder",
        own = f.owners && f.owners[0],
        m = { Folder: "folder", PDF: "pdf", Excel: "excel", Photo: "photo", Word: "word" }[k[1]] || "file";
      return {
        id: f.id,
        name: f.name,
        dir: dir,
        size: f.size,
        at: f.modifiedTime,
        type: k[1],
        mark: m,
        by: own ? own.displayName || own.emailAddress : "",
        photo:
          m === "photo"
            ? function () {
                return K.fileBlob(f);
              }
            : null,
        open: function () {
          if (dir) enter(f);
          else
            K.viewFile(f, function () {
              oldFile(f);
            });
        },
        small: function (el) {
          K.showFile(f, el, true);
        }
      };
    }
    function drawList() {
      var s = Y.state(),
        at = VS.fold || "",
        t = String(VS.oldQ || "")
          .trim()
          .toLowerCase(),
        now = { crumbs: [{ t: "Files", go: function () { goto(""); } }], items: [], tools: [], say: "" },
        hit = function (x) {
          return !t || [x.name, x.who, x.sub].join(" ").toLowerCase().indexOf(t) >= 0;
        };
      if (at === "old") {
        var l = s.guest ? guestFiles(here().id) : OLDF.list;
        [{ name: "Old files" }].concat(OLDF.path).forEach(function (x, i) {
          now.crumbs.push({
            t: x.name,
            go: function () {
              upTo(i);
            }
          });
        });
        now.tools = [
          btn("Add old files", "upload", function () {
            if (!s.guest && !Y.state().drive) {
              toast("Connect Google Drive first", true);
              return;
            }
            pick.click();
          }, "primary"),
          pick,
          s.guest || !Y.oldFolderId()
            ? null
            : h(
                "a",
                {
                  class: "btn",
                  id: "oldLink",
                  href: Y.driveLink("https://drive.google.com/drive/folders/" + (here().id || Y.oldFolderId())),
                  target: "_blank",
                  rel: "noopener"
                },
                ic("folder-open"),
                "Open in Drive"
              ),
          s.guest
            ? null
            : iconBtn("refresh-cw", "Look again", function () {
                load(true);
              })
        ];
        if (OLDF.err) {
          now.say = OLDF.err;
          now.tools.push(
            btn("Try again", "refresh-cw", function () {
              load(true);
            })
          );
        } else if (!l) now.say = !s.drive ? "Connect Google Drive to see your old files." : "Opening the folder.";
        else now.items = l.map(driveItem).filter(hit);
        now.empty =
          "No old files here yet. Add old quotations, bills, Excel files or photos. Files you put in the folder Old files in Google Drive show here too.";
      } else {
        var all = papers(),
          by = {};
        all.forEach(function (x) {
          (by[x.kind] = by[x.kind] || []).push(x);
        });
        if (at && !by[at]) at = VS.fold = "";
        if (at) now.crumbs.push({ t: at, go: drawList });
        if (at || t)
          now.items = (at ? by[at] : all).map(paperItem).filter(hit);
        else
          now.items = [
            { id: "old", name: "Old files", dir: true, first: true, type: "Folder", mark: "folder", sub: "", open: function () { goto("old"); load(); } }
          ].concat(
            Object.keys(by).map(function (k) {
              return {
                id: k,
                name: k,
                dir: true,
                type: "Folder",
                mark: "folder",
                sub: by[k].length + (by[k].length === 1 ? " file" : " files"),
                at: by[k].reduce(function (m, x) {
                  return x.d > m ? x.d : m;
                }, ""),
                open: function () {
                  goto(k);
                }
              };
            })
          );
      }
      fbox.draw(now);
    }
    function drawUps() {
      ups.hidden = !OLDF.up.length;
      var n = OLDF.up.filter(function (u) {
        return u.s !== "wait" && u.s !== "go";
      }).length;
      ups.replaceChildren(
        OLDF.up.length
          ? h(
              "section",
              { class: "box" },
              h(
                "div",
                { class: "boxhd" },
                h("h2", null, OLDF.sending ? "Adding files, " + n + " of " + OLDF.up.length + " done" : "Files added"),
                OLDF.sending
                  ? null
                  : btn(
                      "Close",
                      null,
                      function () {
                        OLDF.up = [];
                        drawUps();
                      },
                      "small"
                    )
              ),
              OLDF.sending ? h("p", { class: "sub" }, "Keep this page open until all are done.") : "",
              h(
                "ul",
                { class: "flist" },
                OLDF.up.map(function (u) {
                  return h(
                    "li",
                    null,
                    h(
                      "div",
                      { class: "rowlab" },
                      ic(u.s === "ok" || u.s === "had" ? "circle-check" : u.s === "bad" ? "circle-alert" : "upload"),
                      h(
                        "span",
                        { class: "grow" },
                        h("b", null, u.f.name),
                        h(
                          "small",
                          null,
                          u.s === "ok"
                            ? "In Google Drive"
                            : u.s === "had"
                              ? "Already there, not added again"
                              : u.s === "bad"
                                ? u.e
                                : u.s === "go"
                                  ? "Adding now"
                                  : "Waiting"
                        )
                      ),
                      u.s === "bad" && !OLDF.sending
                        ? btn(
                            "Try again",
                            null,
                            function () {
                              u.s = "wait";
                              send();
                            },
                            "small"
                          )
                        : null
                    )
                  );
                })
              )
            )
          : ""
      );
    }
    function addAll(files) {
      if (!files.length) return;
      if (window.JF_SYNC.guest) {
        K.guestAdd9(files, here().id);
        toast(files.length === 1 ? "File added. It stays until this page is closed." : files.length + " files added. They stay until this page is closed.");
        drawList();
        return;
      }
      OLDF.up = OLDF.up
        .filter(function (u) {
          return u.s !== "ok" && u.s !== "had";
        })
        .concat(
          files.map(function (f) {
            return { f: f, s: f.size > 1e8 ? "bad" : "wait", e: "Bigger than 100 MB. Add it in Google Drive itself." };
          })
        );
      drawUps();
      send();
    }
    /* one file after the other, into the folder that is open now */
    async function send() {
      if (OLDF.sending) return;
      OLDF.sending = true;
      drawUps();
      var to = here().id || (OLDF.list ? OLDF.folder : ""),
        there = (OLDF.list || []).slice();
      try {
        if (!to) {
          var r = await Y.openFolder(here().id);
          to = r.id;
          there = r.files;
        }
      } catch (e) {
        to = "";
      }
      for (var i = 0; i < OLDF.up.length; i++) {
        var u = OLDF.up[i];
        if (u.s !== "wait") continue;
        if (
          there.some(function (x) {
            return x.name === u.f.name && num(x.size) === u.f.size;
          })
        ) {
          u.s = "had";
          drawUps();
          continue;
        }
        u.s = "go";
        drawUps();
        try {
          if (!to) throw new Error("nofolder");
          var got = await Y.addFile(to, u.f);
          there.push(got);
          u.s = "ok";
        } catch (e) {
          u.s = "bad";
          u.e =
            (e && e.message === "auth") || !Y.state().drive
              ? "Google Drive was not connected. Tap Reconnect, then try again."
              : e && e.message === "nofolder"
                ? "The folder could not be opened."
                : Y.explain(e);
        }
        drawUps();
      }
      OLDF.sending = false;
      drawUps();
      load(true);
    }
    function drawOld() {
      if (!old.childNodes.length) old.append(ups, fbox.el);
      drawUps();
      drawList();
    }

    function draw() {
      drawWhere();
      if (q.value !== String(VS.fileQ || "")) q.value = VS.fileQ || "";
      var tab = VS.fileTab || "old";
      head.replaceChildren(
        seg(
          [
            ["old", "Folders"],
            ["docs", "All papers by date"]
          ],
          tab,
          function (v) {
            VS.fileTab = v;
            draw();
          },
          "Files"
        )
      );
      if (tab === "old") {
        if (head.nextSibling !== old) root.replaceChildren(head, old, where);
        if (!old.childNodes.length || old.dataset.k !== okey()) {
          old.dataset.k = okey();
          drawOld();
        } else drawList();
        if (VS.fold === "old") load();
      } else {
        if (!docs.childNodes.length)
          docs.append(
            h(
              "div",
              { class: "bar" },
              q,
              yr,
              look,
              iconBtn("share", "Share a list", function () {
                takeOut("all");
              })
            ),
            chips,
            list
          );
        if (head.nextSibling !== docs) root.replaceChildren(head, docs, where);
        drawDocs();
      }
      if (Y.state().drive) Y.bookNow();
    }
    function okey() {
      var s = Y.state();
      return [s.guest, s.drive, Y.oldFolderId(), OLDF.path.length].join("|");
    }
    Y.onChange(function () {
      if (current !== "files" || !LOGIN) return;
      drawWhere();
      if ((VS.fileTab || "old") === "old" && old.dataset.k !== okey()) {
        old.dataset.k = okey();
        drawOld();
        if (VS.fold === "old") load();
      }
    });
    return {
      title: function () {
        return "Files";
      },
      sub: function () {
        return "Old and new documents, kept in Google Drive";
      },
      el: root,
      refresh: draw
    };
  }

  /* ==========================================================
   PART 28. FULL BACKUP
   Everything in one file, and bringing it back
   ========================================================== */
  /* ===== Full backup: everything in one file, and bringing it back ===== */
  var DATAFILE = "J-Fire-Desk-data.json",
    KINDNAME = {
      invoices: "Quotations and invoices",
      receipts: "Payments",
      creditnotes: "Credit notes",
      challans: "Challans",
      eways: "E-way challans",
      versions: "Older versions",
      purchases: "Purchases",
      expenses: "Expenses",
      customers: "Customers",
      items: "Items",
      stockmoves: "Stock counts and changes",
      stock: "Stock settings",
      visits: "Visits",
      amc: "AMC",
      warranties: "Warranty certificates",
      leads: "Leads",
      reminders: "Reminders",
      itc: "GST credit",
      tools: "Tools",
      steps: "Job steps",
      settings: "Business details, letterhead and texts",
      letters: "Letters",
      sent: "Mails sent",
      mous: "MOU"
    };
  /* every document that has a PDF */
  function pdfKeys() {
    return [].concat.apply(
      [],
      ["invoices", "creditnotes", "challans", "eways", "warranties", "visits", "letters", "mous", "versions"].map(function (c) {
        return S[c]
          .filter(function (r) {
            return c !== "visits" || r.status === "Done";
          })
          .map(function (r) {
            return c + "/" + r.id;
          });
      })
    );
  }
  function pdfFolder(key) {
    var p = key.split("/"),
      P = PAPER[p[0]];
    return P ? P.dir(byId(S[p[0]], p[1]) || {}) : "Other";
  }
  function backupText(rec) {
    var s = window.JF_SYNC.state();
    return JSON.stringify(
      {
        app: "J Fire Desk",
        kind: "backup",
        version: window.JF_VERSION,
        made: stamp(),
        by: s.guest ? "Guest" : s.email,
        guest: !!s.guest,
        count: Object.keys(rec).length,
        records: rec
      },
      null,
      1
    );
  }
  async function bytes(blob) {
    return new Uint8Array(await blob.arrayBuffer());
  }
  /* one zip file: the records, the Excel file, how to use it, and the PDFs if wanted */
  async function makeBackup(pdfs, tell) {
    var rec = window.JF_SYNC.records(),
      files = [
        [
          "READ ME.txt",
          "J FIRE DESK, FULL BACKUP\r\nMade on " +
            dmy(iso(now())) +
            " with " +
            window.JF_VERSION +
            "\r\n\r\n" +
            DATAFILE +
            "\r\n  All records. Do not change this file. To bring it back: open the app, Files, Full backup, Bring back a backup, and choose this whole zip file.\r\n\r\nJ Fire Desk Records.xlsx\r\n  The same records to read in Excel, one sheet for each list.\r\n" +
            (pdfs ? "\r\nPDF\r\n  A PDF of every document.\r\n" : "") +
            "\r\nThe files under Old files are not in here. They are in your Google Drive.\r\n"
        ],
        [DATAFILE, backupText(rec)],
        ["J Fire Desk Records.xlsx", await bytes(await xlsx(allRecords()))]
      ];
    if (pdfs) {
      var keys = pdfKeys(),
        seen = {};
      for (var i = 0; i < keys.length; i++) {
        if (i % 5 === 0) {
          tell("Making the PDFs, " + i + " of " + keys.length);
          await new Promise(function (r) {
            setTimeout(r, 0);
          });
        }
        var p = null;
        try {
          p = makePdf(keys[i]);
        } catch (e) {}
        if (!p) continue;
        var n = "PDF/" + pdfFolder(keys[i]) + "/" + p.name;
        if (seen[n]) n = n.replace(/\.pdf$/, " (" + ++seen[n] + ").pdf");
        else seen[n] = 1;
        files.push([n, await bytes(p.blob)]);
      }
    }
    tell("Packing the file");
    await new Promise(function (r) {
      setTimeout(r, 20);
    });
    return zip(files, "application/zip");
  }

  function backupSheet() {
    var Y = window.JF_SYNC,
      s = Y.state(),
      m = Y.mails(),
      n = Object.keys(Y.records()).length,
      docs = pdfKeys().length,
      ready = null,
      busy = false,
      say = h("p", { class: "note", role: "status" }),
      pdf = h("input", { type: "checkbox", id: "bk-pdf" }),
      go = btn(
        "Make the backup",
        "archive",
        function () {
          return ready ? give() : make();
        },
        "primary grow"
      ),
      label = go.lastChild,
      file = h("input", {
        type: "file",
        id: "bk-file",
        accept: ".zip,.json,application/zip,application/json",
        class: "hide",
        "aria-label": "Choose a backup file"
      });
    async function give() {
      try {
        await dl.save({ filename: "J Fire Desk backup " + dmy(iso(today())) + ".zip", data: ready });
        toast("Backup ready");
        say.textContent = "Saved. Keep the file on your computer or a pen drive.";
      } catch (e) {
        if (!(e && e.code === "declined")) toast("Could not save the file. Try again.", true);
      }
    }
    async function make() {
      if (busy) return;
      busy = true;
      pdf.disabled = true;
      try {
        ready = await makeBackup(pdf.checked, function (t) {
          say.textContent = t + ".";
        });
        /* a phone hands over a file only straight after a tap, so there is a second tap when the file is made */
        if (PHONE) {
          label.textContent = "Save the backup file";
          say.textContent = "Ready, " + fileSize(ready.size) + ". Tap the button to save or share it.";
        } else await give();
      } catch (e) {
        say.textContent = "";
        toast("Could not make the backup. Try again.", true);
      }
      busy = false;
      pdf.disabled = false;
    }
    pdf.addEventListener("change", function () {
      ready = null;
      label.textContent = "Make the backup";
      say.textContent =
        pdf.checked && docs > 150 ? "With " + docs + " PDFs this can take a few minutes. Keep the app open." : "";
    });
    file.addEventListener("change", async function () {
      var x = file.files[0];
      file.value = "";
      if (!x) return;
      var b = await readBackup(x);
      if (typeof b === "string") toast(b, true);
      else restoreSheet(b);
    });
    openSheet(
      "Full backup",
      h(
        "div",
        { class: "stack" },
        h(
          "p",
          { class: "note" },
          "One file with everything: all " +
            n +
            " records, and the Excel file with all lists. With it you can bring everything back, also on another Google account."
        ),
        docs
          ? h("label", { class: "check" }, pdf, h("span", null, "Also put in a PDF of every document (" + docs + ")"))
          : null,
        say,
        s.guest
          ? null
          : h(
              "p",
              { class: "note" },
              m.on && m.dir
                ? [
                    "Every week a copy of all records is also kept in your Google Drive. ",
                    h(
                      "a",
                      {
                        href: Y.driveLink("https://drive.google.com/drive/folders/" + m.dir),
                        target: "_blank",
                        rel: "noopener"
                      },
                      "Open the folder Backups"
                    )
                  ]
                : "With the mails switched on, a copy of all records is also kept in your Google Drive every week."
            ),
        s.owner || s.guest
          ? [
              h("h4", null, "Bring back a backup"),
              h("p", { class: "note" }, "Choose a backup file. You see what is in it before anything changes."),
              h(
                "div",
                { class: "actions" },
                btn("Choose the file", "archive-restore", function () {
                  file.click();
                }),
                file
              )
            ]
          : h("p", { class: "note" }, "Only the owner can bring back a backup.")
      ),
      { guard: false, foot: go }
    );
  }

  /* reads a backup zip, its data file, or a copy of the data file from Google Drive. Gives a text when something is wrong. */
  async function readBackup(f) {
    var j;
    try {
      var t =
        /\.zip$/i.test(f.name) || f.type === "application/zip"
          ? await (await unzip(await f.arrayBuffer())).text(DATAFILE)
          : await f.text();
      j = JSON.parse(t);
    } catch (e) {
      return /nozip/.test(e && e.message)
        ? "This phone cannot open zip files here. Use a computer for this."
        : "This is not a J Fire Desk backup, or the file is damaged. Nothing was changed.";
    }
    var b = null;
    if (j && j.app === "J Fire Desk" && j.records && typeof j.records === "object")
      b = { made: j.made, by: j.by, guest: !!j.guest, rec: j.records };
    else if (j && j.docs && typeof j.docs === "object") {
      var r = {},
        u = 0;
      Object.keys(j.docs).forEach(function (k) {
        var e = j.docs[k];
        if (e && !e.x && e.d) {
          r[k] = e.d;
          if (e.u > u) u = e.u;
        }
      });
      b = { made: u ? new Date(u).toISOString() : "", by: "", guest: false, rec: r };
    }
    if (!b) return "This is not a J Fire Desk backup. Nothing was changed.";
    var known = Object.keys(b.rec).filter(function (k) {
        var p = k.split("/");
        return p.length === 2 && p[1] && KINDNAME[p[0]] && b.rec[k] && typeof b.rec[k] === "object";
      }),
      ok = {};
    known.forEach(function (k) {
      ok[k] = b.rec[k];
    });
    b.rec = ok;
    if (!known.length) return "There are no records in this file. Nothing was changed.";
    var g = window.JF_SYNC.state().guest;
    if (b.guest && !g)
      return "This backup holds sample records from the guest login. It cannot go into the company data.";
    if (g && !b.guest) return "This is a backup of the company. Log in with Google to use it.";
    return b;
  }
  /* the same record, whatever the order of its fields */
  function same(a, b) {
    var s = function (x) {
      return x && typeof x === "object"
        ? Array.isArray(x)
          ? x.map(s)
          : Object.keys(x)
              .sort()
              .reduce(function (o, k) {
                o[k] = s(x[k]);
                return o;
              }, {})
        : x;
    };
    return JSON.stringify(s(a)) === JSON.stringify(s(b));
  }
  function restoreSheet(b) {
    var Y = window.JF_SYNC,
      st = Y.state(),
      now = Y.records(),
      miss = [],
      diff = [],
      more = [],
      cnt = {};
    Object.keys(b.rec).forEach(function (k) {
      var c = k.split("/")[0];
      (cnt[c] = cnt[c] || [0, 0])[0]++;
      if (!(k in now)) miss.push(k);
      else if (!same(now[k], b.rec[k])) diff.push(k);
    });
    Object.keys(now).forEach(function (k) {
      var c = k.split("/")[0];
      (cnt[c] = cnt[c] || [0, 0])[1]++;
      if (!(k in b.rec)) more.push(k);
    });
    var n = function (k, t) {
        return k + " " + t + (k === 1 ? "" : "s");
      },
      say = h("p", { class: "note", role: "status" }),
      when = b.made
        ? longDate(iso(new Date(b.made))) +
          ", " +
          new Date(b.made).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })
        : "date not known";
    async function put(paths, gone, msg) {
      var ok = await write(function () {
        return db.batch(
          paths
            .map(function (k) {
              return { path: k, d: b.rec[k] };
            })
            .concat(
              gone.map(function (k) {
                return { path: k, x: true };
              })
            )
        );
      }, msg);
      if (ok) {
        paths.forEach(function (k) {
          if (/^(invoices|creditnotes|challans|warranties|visits|letters|mous)\//.test(k)) Y.queuePdf(k);
        });
        nav("home");
      }
    }
    async function all() {
      /* first keep the records as they are now, in Google Drive */
      if (!st.guest) {
        say.textContent = "Keeping a copy of today’s records in Google Drive first.";
        try {
          var dir = (await Y.openFolder()).id;
          if (!dir) throw new Error("nofolder");
          await Y.addFile(
            dir,
            new File(
              [backupText(now)],
              "Records before going back, " +
                iso(today()) +
                " " +
                new Date().toTimeString().slice(0, 5).replace(":", "-") +
                ".json",
              { type: "application/json" }
            )
          );
        } catch (e) {
          say.textContent = "";
          toast(
            "The copy could not be saved in Google Drive, so nothing was changed. Connect Google Drive and try again.",
            true
          );
          return;
        }
      }
      await put(miss.concat(diff), more, "Everything is back as it was on " + when);
    }
    openSheet(
      "Bring back a backup",
      h(
        "div",
        { class: "stack" },
        h("p", { class: "note" }, "Backup of " + when + (b.by ? ", made by " + b.by : "") + "."),
        tbl(
          ["", "In the backup", "Now"],
          Object.keys(KINDNAME)
            .filter(function (k) {
              return cnt[k];
            })
            .map(function (k) {
              return [KINDNAME[k], String(cnt[k][0]), String(cnt[k][1])];
            }),
          [1, 2]
        ),
        h(
          "p",
          { class: "note" },
          n(miss.length, "record") +
            " from the backup " +
            (miss.length === 1 ? "is" : "are") +
            " not in the app now. " +
            n(diff.length, "record") +
            " " +
            (diff.length === 1 ? "is" : "are") +
            " different. " +
            n(more.length, "record") +
            " in the app " +
            (more.length === 1 ? "is" : "are") +
            " not in the backup."
        ),
        h(
          "div",
          { class: "choice" },
          miss.length
            ? choiceRow(
                "plus",
                "Add what is missing",
                "Brings back " + n(miss.length, "record") + ", also ones you deleted since then. Nothing else changes.",
                function () {
                  return put(miss, [], n(miss.length, "record") + " brought back");
                }
              )
            : null
        ),
        miss.length || diff.length || more.length
          ? [
              h("h4", null, "Or go back completely"),
              h(
                "p",
                { class: "note" },
                "Every record becomes as it was in the backup. " +
                  (more.length
                    ? n(more.length, "record") + " that came later " + (more.length === 1 ? "goes" : "go") + " away. "
                    : "") +
                  (st.guest
                    ? ""
                    : st.drive
                      ? "A copy of today’s records is kept in the Drive folder Old files first."
                      : "For this, connect Google Drive first, so that a copy of today’s records can be kept.")
              ),
              say,
              st.guest || st.drive ? h("div", { class: "actions" }, delBtn(all, "Go back completely")) : null
            ]
          : h("p", { class: "note" }, "The app and the backup are the same. There is nothing to bring back.")
      ),
      { guard: false, wide: true }
    );
  }

  /* ==========================================================
   PART 29. TOOLS AND BUSINESS PAGE
   Company details, Google Drive, team
   ========================================================== */
  /* ===== Tools ===== */
  function toolsView() {
    var box = h("div", { class: "stack" }),
      head = h("div"),
      root = h("div", { class: "stack" }, head, box);
    function draw() {
      if (box.contains(document.activeElement) && document.activeElement.tagName === "INPUT") return;
      head.replaceChildren(
        seg(
          [
            ["tools", "Tool stack"],
            ["flow", "Job workflow"]
          ],
          VS.toolsMode,
          function (v) {
            VS.toolsMode = v;
            draw();
          },
          "Tools view"
        )
      );
      if (VS.toolsMode === "flow") {
        var steps = S.steps.slice().sort(function (a, b) {
          return num(a.n) - num(b.n);
        });
        box.replaceChildren.apply(
          box,
          steps.length
            ? steps.map(function (s) {
                return h(
                  "section",
                  { class: "box step" },
                  h("div", { class: "n" }, String(s.n)),
                  h(
                    "div",
                    null,
                    h("b", null, s.stage),
                    h("p", { class: "sub" }, s.what),
                    h(
                      "dl",
                      null,
                      [
                        ["Tools", s.tools],
                        ["Output", s.output],
                        ["Target", s.target],
                        ["Owner", s.owner]
                      ].map(function (x) {
                        return h("div", null, h("dt", null, x[0]), h("dd", null, x[1]));
                      })
                    )
                  )
                );
              })
            : [emptyMsg("steps", 0, "The workflow has not loaded yet.")]
        );
        return;
      }
      var tools = S.tools.slice().sort(function (a, b) {
          return num(a.order) - num(b.order);
        }),
        counts = TSTATUS.map(function (s) {
          return (
            s +
            " " +
            tools.filter(function (t) {
              return t.status === s;
            }).length
          );
        }).join(" · "),
        budget = tools.reduce(function (s, t) {
          return s + num(t.budget);
        }, 0);
      if (!tools.length) {
        box.replaceChildren(emptyMsg("tools", 0, "The tool list has not loaded yet."));
        return;
      }
      var out = [
        h(
          "section",
          { class: "box" },
          h("b", null, tools.length + " tools"),
          h("p", { class: "sub" }, counts),
          h("p", { class: "sub" }, "Monthly budget entered: " + money(budget))
        )
      ];
      TSTAGES.forEach(function (st) {
        var g = tools.filter(function (t) {
          return t.stage === st;
        });
        if (!g.length) return;
        out.push(secHd(st));
        out.push(
          h(
            "div",
            { class: "cards" },
            g.map(function (t) {
              var s = h(
                "select",
                {
                  "aria-label": "Status of " + t.tool,
                  value: t.status || "To set up",
                  onchange: function (e) {
                    write(function () {
                      return db.collection("tools").doc(t.id).update({ status: e.target.value });
                    }, "Status updated");
                  }
                },
                opts(TSTATUS, t.status)
              );
              var bi = h("input", {
                type: "number",
                inputmode: "decimal",
                placeholder: "₹ per month",
                "aria-label": "Monthly budget for " + t.tool,
                value: t.budget == null ? "" : t.budget,
                onchange: function (e) {
                  var v = e.target.value;
                  e.target.blur();
                  write(function () {
                    return db
                      .collection("tools")
                      .doc(t.id)
                      .update({ budget: v === "" ? null : num(v) });
                  }, "Budget saved");
                }
              });
              return h(
                "article",
                { class: "box dcard" },
                h(
                  "span",
                  { class: "row" },
                  h("b", null, t.tool),
                  h(
                    "span",
                    { class: "pills" },
                    pill(t.priority, t.priority === "Must" ? "bad" : t.priority === "Should" ? "warn" : ""),
                    pill(t.pricing, "")
                  )
                ),
                h("p", { class: "sub" }, t.what),
                h("div", { class: "grid2" }, s, bi)
              );
            })
          )
        );
      });
      box.replaceChildren.apply(box, out);
    }
    return {
      title: function () {
        return "Tools";
      },
      sub: function () {
        return "Software you use and the job workflow";
      },
      el: root,
      refresh: draw
    };
  }

  /* ===== Business ===== */
  function settingsView() {
    var root = h("div", { class: "stack" }),
      form = h("div", { class: "stack" }),
      touched = false;
    form.addEventListener("input", function () {
      touched = true;
    });
    function draw() {
      if (touched) return;
      var b = biz(),
        nm = tcase(b.name),
        f = {};
      var box = function (t, F) {
        return h(
          "section",
          { class: "box" },
          h("div", { class: "boxhd" }, h("h2", null, t)),
          h(
            "div",
            { class: "grid2 one" },
            F.map(function (p) {
              f[p[0]] = h("input", { id: "s-" + p[0], type: "text", value: b[p[0]] || "" });
              return fld(p[1], f[p[0]]);
            })
          )
        );
      };
      var decl = area("s-decl", b.declaration, 3),
        foot = area("s-foot", b.warrantyFooter, 2),
        terms = area("s-terms", b.terms, 10);
      form.replaceChildren(
        box("Company details on every PDF", [
          ["name", "Business name"],
          ["tagline", "Tagline"],
          ["address", "Address"],
          ["phone", "Phone numbers"],
          ["email", "Email"],
          ["web", "Website"],
          ["gstin", "GSTIN"],
          ["pan", "PAN"],
          ["place", "Place (for certificates)"]
        ]),
        box("Bank details on invoices", [
          ["bank", "Bank name"],
          ["acct", "Account number"],
          ["ifsc", "IFSC code"],
          ["branch", "Branch"]
        ]),
        h(
          "section",
          { class: "box" },
          h("div", { class: "boxhd" }, h("h2", null, "Wording on PDFs")),
          fld("Invoice declaration", decl),
          fld("Warranty footer line", foot),
          fld("Warranty terms (one per line, start each with a short title ending in a full stop)", terms)
        ),
        h(
          "div",
          { class: "actions keep9" },
          btn(
            "Save business details",
            null,
            async function () {
              var o = {};
              Object.keys(f).forEach(function (k) {
                o[k] = f[k].value.trim();
              });
              o.declaration = decl.value.trim();
              o.warrantyFooter = foot.value.trim();
              o.terms = terms.value.trim().split(nm).join("{name}");
              var ok = await write(function () {
                return db.doc("settings/business").set(o);
              }, "Business details saved");
              if (ok) {
                touched = false;
                draw();
              }
            },
            "primary"
          )
        )
      );
    }
    var team = drivePanel(),
      mails = mailPanel(),
      test = checkPanel(),
      docs = docsPanel(),
      sign = signPanel(),
      tabs = h("div"),
      page = h("div", { class: "stack" }),
      T = [
        ["Company", [form]],
        ["Numbers and terms", [docs.el]],
        ["Signature and seal", [sign.el]],
        ["Login and team", [test.el, team.el]],
        ["Mails", [mails.el]]
      ],
      at = "";
    function open(name) {
      VS.setTab = name;
      tabs.replaceChildren(
        chipRow(
          T.map(function (x) {
            return x[0];
          }),
          name,
          open
        )
      );
      if (at !== name) {
        at = name;
        var part = T.filter(function (x) {
          return x[0] === name;
        })[0];
        if (typeof part[1] === "function") part[1] = part[1]();
        page.replaceChildren.apply(page, part[1]);
      }
    }
    var size = h("section", { class: "box" }),
      drawSize = function () {
        var now = document.documentElement.getAttribute("data-fs") || "";
        fill(
          size,
          h("div", { class: "boxhd" }, h("h2", null, "Size of the letters")),
          h("p", { class: "note" }, "For the whole desk, on this device. Papers and PDFs keep their own size."),
          h(
            "div",
            { class: "sizes9" },
            [
              ["s", "Small", 15],
              ["", "Normal", 18],
              ["l", "Large", 22],
              ["xl", "Very large", 27]
            ].map(function (x) {
              return h(
                "button",
                {
                  type: "button",
                  "aria-pressed": String(now === x[0]),
                  onclick: function () {
                    if (x[0]) document.documentElement.setAttribute("data-fs", x[0]);
                    else document.documentElement.removeAttribute("data-fs");
                    try {
                      localStorage.setItem("jffont", x[0]);
                    } catch (e) {}
                    drawSize();
                    window.dispatchEvent(new Event("resize"));
                  }
                },
                h("b", { style: "font-size:" + x[2] + "px" }, "Aa"),
                x[1]
              );
            })
          )
        );
      };
    T.unshift(["Look and size", function () {
      return [K.lookPanel(), size];
    }]);
    T.splice(1, 0, ["Home", function () {
      return [h("section", { class: "box" }, h("div", { class: "boxhd" }, h("h2", null, "Widgets on Home")), h("p", { class: "note" }, "For the phone. On Home you can also press a widget and hold it."), K.homeWidgets())];
    }]);
    T.push(["Guide and help", function () {
      return [K.helpPanel()];
    }]);
    root.append(tabs, page, h("p", { class: "note about" }, "J Fire Desk, " + window.JF_VERSION, h("br"), madeBy()));
    return {
      title: function () {
        return "Settings";
      },
      sub: function () {
        return "Look, company, login, guide and help";
      },
      el: root,
      refresh: function () {
        open(VS.setTab || T[0][0]);
        drawSize();
        draw();
        docs.draw();
        sign.draw();
        team.draw();
        mails.draw();
      }
    };
  }
  /* the numbers, the usual terms, and what new papers start with */
  function docsPanel() {
    var el = h("div", { class: "stack" }),
      touched = false;
    el.addEventListener("input", function () {
      touched = true;
    });
    function draw() {
      if (touched) return;
      var s = docSet(),
        f = {
          lastInv: inp("dc-inv", "text", s.lastInv),
          lastQuote: inp("dc-quote", "text", s.lastQuote),
          ref: inp("dc-ref", "text", s.ref),
          days: inp("dc-days", "number", s.days, { inputmode: "numeric", min: "1", step: "1" }),
          subject: area("dc-subject", s.subject, 2),
          qTerms: area("dc-q", s.qTerms, 14),
          iTerms: area("dc-i", s.iTerms, 7)
        },
        tick = [h("input", { type: "checkbox", id: "dc-sign" }), h("input", { type: "checkbox", id: "dc-seal" })],
        next = h("p", { class: "note" });
      tick[0].checked = !!s.esign;
      tick[1].checked = !!s.seal;
      function tell() {
        var a = nextNo(sameKind("TAX INVOICE").concat([{ no: f.lastInv.value.trim() }]), "no", SERIES["TAX INVOICE"]),
          b = nextNo(sameKind("QUOTATION").concat([{ no: f.lastQuote.value.trim() }]), "no", SERIES.QUOTATION);
        next.textContent = "The next invoice gets " + a + ", the next quotation " + b + ".";
      }
      f.lastInv.addEventListener("input", tell);
      f.lastQuote.addEventListener("input", tell);
      tell();
      el.replaceChildren(
        h(
          "section",
          { class: "box" },
          h("div", { class: "boxhd" }, h("h2", null, "Numbers")),
          h(
            "div",
            { class: "grid2 one" },
            fld("Last invoice number used before this app", f.lastInv),
            fld("Last quotation number used before this app", f.lastQuote)
          ),
          next,
          fld("Reference number on quotations ({no} and {year} are filled in)", f.ref)
        ),
        h(
          "section",
          { class: "box" },
          h("div", { class: "boxhd" }, h("h2", null, "New quotations")),
          h("div", { class: "grid2 one" }, fld("Valid for (days)", f.days), fld("Usual subject", f.subject)),
          fld("Terms and conditions, one on each line. {name}, {days} and {place} are filled in.", f.qTerms)
        ),
        h(
          "section",
          { class: "box" },
          h("div", { class: "boxhd" }, h("h2", null, "New invoices")),
          fld("Terms and conditions, one on each line", f.iTerms)
        ),
        h(
          "section",
          { class: "box" },
          h("div", { class: "boxhd" }, h("h2", null, "On every new paper")),
          h("label", { class: "check" }, tick[0], h("span", null, "Print the signature")),
          h("label", { class: "check" }, tick[1], h("span", null, "Print the seal")),
          h("p", { class: "note" }, "You can still change it on each paper.")
        ),
        h(
          "div",
          { class: "actions" },
          btn(
            "Save numbers and terms",
            null,
            async function () {
              var o = {
                lastInv: f.lastInv.value.trim(),
                lastQuote: f.lastQuote.value.trim(),
                ref: f.ref.value.trim(),
                days: Math.max(1, Math.round(num(f.days.value)) || 30),
                subject: f.subject.value.replace(/\s+/g, " ").trim(),
                qTerms: f.qTerms.value.trim(),
                iTerms: f.iTerms.value.trim(),
                esign: tick[0].checked,
                seal: tick[1].checked
              };
              if (
                await write(function () {
                  return db.doc("settings/docs").set(o);
                }, "Numbers and terms saved")
              ) {
                touched = false;
                draw();
              }
            },
            "primary"
          )
        )
      );
    }
    return { el: el, draw: draw };
  }
  function signPanel() {
    var el = h("section", { class: "box" });
    function draw() {
      var g = S.sign || {};
      el.replaceChildren(
        h("div", { class: "boxhd" }, h("h2", null, "Signature and seal")),
        h(
          "p",
          { class: "sub" },
          g.sig || g.seal
            ? "Each paper has its own ticks for them."
            : "Write your signature with a finger, or use a photo. The seal is made from your business name, or from a photo of your own."
        ),
        h(
          "div",
          { class: "signnow" },
          g.sig ? h("img", { src: g.sig, alt: "The signature" }) : null,
          g.seal ? h("img", { src: g.seal, alt: "The seal" }) : null
        ),
        h(
          "div",
          { class: "actions" },
          btn(g.sig || g.seal ? "Change them" : "Add signature and seal", "pen", signSheet, "primary")
        )
      );
    }
    return { el: el, draw: draw };
  }
  /* looks through login, Drive and mail one after the other, and says what to do */
  function checkPanel() {
    var Y = window.JF_SYNC,
      NAME = {
        net: "Internet",
        login: "Google login",
        drive: "Google Drive",
        file: "Company file",
        allow: "Permission to send mails",
        gmail: "Gmail"
      },
      list = h("ul", { class: "checks" }),
      el = h(
        "section",
        { class: "box" },
        h("div", { class: "boxhd" }, h("h2", null, "Check login and mail")),
        h("p", { class: "sub" }, "Looks at every step that a login and a mail need. No mail is sent and nothing is changed."),
        list,
        h("div", { class: "actions" }, btn("Check now", "refresh-cw", run, "primary"))
      );
    function help(x) {
      var s = Y.state();
      if (x.s !== "bad") return null;
      if (x.id === "login")
        return [
          btn("Connect Google", "cloud", function () { connectNow(); }, "small dark"),
          Y.homeApp()
            ? h("a", { class: "btn small", href: Y.chromePage(), target: "_blank", rel: "noopener" }, ic("external-link"), "Through Chrome")
            : null
        ];
      if (x.id === "allow")
        return [
          btn(
            "Allow mails",
            "mail",
            function () {
              return Y.allowMail().then(function (ok) {
                if (ok) return run();
                toast(Y.whyText() || "Google did not allow it. Tap again and tick the box for sending email.", true);
              });
            },
            "small dark"
          ),
          Y.homeApp()
            ? h("a", { class: "btn small", href: Y.chromePage(true), target: "_blank", rel: "noopener" }, ic("external-link"), "Through Chrome")
            : null
        ];
      if (x.id === "gmail" && s.owner)
        return h(
          "a",
          {
            class: "btn small",
            href:
              "https://console.cloud.google.com/apis/library/gmail.googleapis.com?project=" +
              s.project +
              "&authuser=" +
              encodeURIComponent(s.ownerEmail),
            target: "_blank",
            rel: "noopener"
          },
          ic("external-link"),
          "Switch on Gmail in Google Cloud"
        );
      return null;
    }
    function show(l) {
      list.replaceChildren.apply(
        list,
        l.map(function (x) {
          var e = help(x);
          return h(
            "li",
            null,
            ic(x.s === "ok" ? "circle-check" : x.s === "bad" ? "circle-alert" : "ellipsis", x.s),
            h("div", { class: "grow" }, h("b", null, NAME[x.id]), h("div", null, x.text), e ? h("div", { class: "actions" }, e) : null)
          );
        })
      );
    }
    function run() {
      if (Y.state().guest) {
        toast("The guest login has no Google account to check", true);
        return;
      }
      list.replaceChildren();
      return Y.check(show).then(show);
    }
    return { el: el };
  }
  /* the login page shows its own messages, so the small pop-up line is only for people already logged in */
  function connectNow(other) {
    var Y = window.JF_SYNC;
    Y.connect(other === true).then(function (ok) {
      if (!LOGIN) return;
      if (ok) toast("Connected to Google Drive");
      else if (Y.whyText()) toast(Y.whyText(), true);
    });
  }
  function drivePanel() {
    var Y = window.JF_SYNC,
      el = h("section", { class: "box", "aria-label": "Google Drive" }),
      busy = false,
      key = "",
      people = null,
      asked = 0;
    var ti = h("input", {
      id: "team-email",
      type: "email",
      inputmode: "email",
      autocapitalize: "none",
      placeholder: "name@gmail.com"
    });
    function draw(force) {
      var st = Y.state(),
        k = [st.kind, st.waiting, st.pdfWaiting, st.email, st.folder, st.problem, people ? people.length : -1].join(
          "|"
        );
      if (!force && (k === key || busy || (el.contains(document.activeElement) && document.activeElement === ti)))
        return;
      key = k;
      if (st.guest) {
        el.replaceChildren(
          h("div", { class: "boxhd" }, h("h2", null, "Google Drive"), pill("Guest", "warn")),
          h(
            "p",
            { class: "sub" },
            "After the Google login, the owner adds the team here and sees whether everything is saved. The guest login has no Google Drive."
          ),
          h("div", { class: "actions" }, btn("Log out", "log-out", logoutSheet))
        );
        return;
      }
      var line =
        st.kind === "ok"
          ? "Everything is saved in Google Drive."
          : st.kind === "busy"
            ? "Saving to Google Drive."
            : st.kind === "bad"
              ? st.noFile
                ? noFileText(st)
                : st.problem
              : st.offline
                ? "You are offline. New entries are kept on this device and go to Drive when you are back online."
                : "Google Drive needs one tap to reconnect. New entries are kept on this device until then.";
      var out = [
        h(
          "div",
          { class: "boxhd" },
          h("h2", null, "Google Drive"),
          pill(st.text, st.kind === "ok" ? "ok" : st.kind === "busy" ? "" : "warn")
        ),
        h(
          "p",
          { class: "sub" },
          line +
            (st.waiting && st.kind !== "ok" ? " Waiting: " + st.waiting + "." : "") +
            (st.pdfWaiting ? " PDF copies waiting: " + st.pdfWaiting + "." : "")
        )
      ];
      out.push(h("p", { class: "sub" }, "Logged in as " + st.email + (st.owner ? " (owner)" : "")));
      out.push(
        h(
          "div",
          { class: "actions" },
          !st.drive && !st.offline
            ? btn(
                "Reconnect Google Drive",
                "cloud",
                function () {
                  connectNow();
                },
                "primary"
              )
            : null,
          st.drive && st.kind === "bad"
            ? btn(
                "Try again",
                "refresh-cw",
                function () {
                  Y.syncNow();
                },
                "primary"
              )
            : null,
          st.folder
            ? h(
                "a",
                {
                  class: "btn",
                  href: "https://drive.google.com/drive/folders/" + st.folder,
                  target: "_blank",
                  rel: "noopener"
                },
                ic("folder-open"),
                "Open the Drive folder"
              )
            : null,
          btn("Log out", "log-out", logoutSheet)
        )
      );
      if (st.drive && !st.noFile) {
        out.push(
          h("h4", null, "Team"),
          h("p", { class: "sub" }, "Everyone here can log in, see everything and change the company data.")
        );
        if (people)
          out.push(
            h(
              "ul",
              { class: "flist" },
              people.map(function (p) {
                return h(
                  "li",
                  null,
                  h(
                    "div",
                    { class: "rowlab" },
                    ic("users"),
                    h(
                      "span",
                      { class: "grow" },
                      h("b", null, p.emailAddress || "Someone"),
                      h(
                        "small",
                        null,
                        p.role === "owner" ? "Owner" : p.role === "writer" ? "Can edit" : "Can view only"
                      )
                    ),
                    p.role === "owner" || !st.owner
                      ? null
                      : delBtn(async function () {
                          busy = true;
                          try {
                            await Y.removePerson(p.id);
                            toast("Removed " + (p.emailAddress || ""));
                          } catch (e) {
                            toast("Could not remove. Try again.", true);
                          }
                          busy = false;
                          load();
                        }, "Remove")
                  )
                );
              })
            )
          );
        if (st.owner)
          out.push(
            fld("Add a person (their Google email)", ti),
            h(
              "div",
              { class: "actions" },
              btn("Add person", "user-plus", async function () {
                var e = ti.value.trim();
                if (!/^\S+@\S+\.\S+$/.test(e)) {
                  toast("Type their full Google email", true);
                  return;
                }
                busy = true;
                try {
                  await Y.addPerson(e);
                  toast("Added " + e);
                  ti.value = "";
                } catch (x) {
                  toast("Could not add. Check the email and try again.", true);
                }
                busy = false;
                load();
              })
            )
          );
        if (!people && Date.now() - asked > 15000) load();
      }
      el.replaceChildren.apply(el, out);
    }
    async function load() {
      asked = Date.now();
      try {
        people = await Y.people();
      } catch (e) {}
      draw(true);
    }
    Y.onChange(function () {
      if (current === "settings") draw();
    });
    return { el: el, draw: draw };
  }
  function noFileText(st) {
    return (
      "The owner has not shared the company file with you yet. Ask " +
      (st.ownerEmail || "the owner") +
      " to open Settings, Login and team, then add " +
      (st.email || "your email") +
      " under Team."
    );
  }

  /* ==========================================================
   PART 30. AUTOMATIC MAILS
   Switching the weekly review and the reminders on. The code itself stands at the end of this file
   ========================================================== */
  /* ===== Mails: the weekly review and the reminders =====
   A page like this one cannot send a mail when it is closed. So a small program does it, inside the Google account of the company.
   Its code stands at the end of this file. It is copied from here once, into script.google.com. */
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function mailCode() {
    return $("#mailcode").textContent.replace(/^\s+/, "");
  }
  function mailPanel() {
    var Y = window.JF_SYNC,
      el = h("section", { class: "box", id: "mailBox", "aria-label": "Mails" }),
      open = false,
      key = "";
    async function set(o) {
      await write(function () {
        return db.doc("settings/mails").set(Object.assign({}, S.mails, o));
      }, "Saved");
    }
    function steps(s) {
      var li = function (n, t, x) {
        return h(
          "li",
          null,
          h("span", { class: "n" }, String(n)),
          h("span", { class: "grow" }, t, x ? h("div", { class: "actions" }, x) : null)
        );
      };
      return h(
        "ol",
        { class: "steps" },
        li(1, "Best on a computer. Open this page there."),
        li(2, "Copy the code.", [
          btn(
            "Copy the code",
            "copy",
            function () {
              return copyText(mailCode(), null, codeSheet);
            },
            "small dark"
          ),
          btn("Show it", null, codeSheet, "small")
        ]),
        li(
          3,
          "Open Google Apps Script and click New project. The picture at the top right must be the one of " +
            s.ownerEmail +
            ".",
          [
            h(
              "a",
              {
                class: "btn small",
                id: "goScript",
                href: "https://script.google.com/home?authuser=" + encodeURIComponent(s.ownerEmail),
                target: "_blank",
                rel: "noopener"
              },
              ic("external-link"),
              "Open Apps Script"
            )
          ]
        ),
        li(4, "Delete what stands in the white area, paste the code, and click the disk to save it."),
        li(5, "Next to Run, choose start. Then click Run."),
        li(
          6,
          "Google asks for permission. Choose the company account, tick all boxes and allow. If Google says the app is not verified, click Advanced, then Go to the project. It is your own project."
        ),
        li(7, "The first review comes by mail at once, and this box shows On.")
      );
    }
    function draw(force) {
      var s = Y.state(),
        m = Y.mails(),
        set0 = mailSet(),
        k = [s.guest, s.owner, s.ownerEmail, JSON.stringify(m), set0.day, set0.before, open].join("|");
      if (
        !force &&
        (k === key || (el.contains(document.activeElement) && /^(INPUT|SELECT)$/.test(document.activeElement.tagName)))
      )
        return;
      key = k;
      var newer = m.on && num(m.v) < num((/MAIL_VERSION = (\d+)/.exec(mailCode()) || [])[1]),
        day = sel(
          DAYS.map(function (d, n) {
            return [String(n), d];
          }),
          String(set0.day),
          "ml-day"
        ),
        before = sel(
          [
            ["15", "15 days before"],
            ["30", "30 days before"],
            ["45", "45 days before"],
            ["60", "60 days before"]
          ],
          String(set0.before),
          "ml-before"
        );
      day.addEventListener("change", function () {
        set({ day: num(day.value) });
        day.blur();
      });
      before.addEventListener("change", function () {
        set({ before: num(before.value) });
        before.blur();
      });
      el.replaceChildren.apply(
        el,
        [
          h(
            "div",
            { class: "boxhd" },
            h("h2", null, "Automatic mails"),
            pill(s.guest ? "Sample" : m.on ? "On" : "Not switched on", s.guest ? "warn" : m.on ? "ok" : "warn")
          ),
          h(
            "p",
            { class: "sub" },
            "Once a week a review of everything goes to " +
              (s.ownerEmail || "the company’s Google email") +
              ". On other mornings a mail comes only when something is due: saved reminders with the amount pending, invoices unpaid for 30, 60 or 90 days, and warranties that end soon."
          ),
          m.on && m.last
            ? h("p", { class: "sub" }, "Last mail: " + fmtDate(m.last) + (m.what ? ", " + m.what : "") + ".")
            : null,
          h("div", { class: "grid2" }, fld("Weekly review on", day), fld("Warranty reminder", before)),
          newer
            ? h(
                "p",
                { class: "note warn" },
                "There is a newer code for the mails. Copy it and paste it over the old one, then run start again."
              )
            : null,
          s.guest
            ? h("p", { class: "note" }, "After the Google login the owner switches the mails on here.")
            : s.owner
              ? m.on && !newer
                ? h(
                    "p",
                    { class: "note" },
                    "To stop the mails: open the project in Google Apps Script, choose stop next to Run, and click Run."
                  )
                : null
              : h("p", { class: "note" }, "The owner switches the mails on here."),
          !s.guest && s.owner && (!m.on || newer)
            ? h(
                "div",
                { class: "actions" },
                btn(
                  open ? "Hide the steps" : "Switch on the mails",
                  "mail",
                  function () {
                    open = !open;
                    draw(true);
                  },
                  open ? "" : "primary"
                )
              )
            : null,
          open && s.owner && !s.guest ? steps(s) : null
        ].filter(Boolean)
      );
    }
    Y.onChange(function () {
      if (current === "settings" && LOGIN) draw();
    });
    return { el: el, draw: draw };
  }
  function codeSheet() {
    var ta = h("textarea", {
      id: "ml-code",
      rows: 14,
      readonly: true,
      class: "code",
      spellcheck: "false",
      value: mailCode()
    });
    openSheet(
      "Code for the mails",
      h(
        "div",
        { class: "stack" },
        h("p", { class: "note" }, "Copy all of it and paste it into the project in Google Apps Script."),
        ta
      ),
      {
        guard: false,
        wide: true,
        foot: [
          btn(
            "Copy the code",
            "copy",
            function () {
              return copyText(ta.value, ta);
            },
            "primary grow"
          )
        ]
      }
    );
  }

  /* ==========================================================
   PART 31. GUEST LOGIN: SAMPLE RECORDS
   Made-up records for checking the app. Can be taken out later
   ========================================================== */
  /* ===== guest login: sample records =====
   All names, numbers and amounts here are made up. They are only for checking the app.
   To take the guest login out, make GUEST_LOGIN near the top of this file empty. */
  /* desk-sample.js makes the sample files, so they can be opened too */
  function guestFiles(folder) {
    return K.guestFiles9(folder);
  }
  function guestRecords() {
    var t = today(),
      now = thisMonth(),
      ops = [],
      put = function (p, d) {
        ops.push({ path: p, d: d });
      },
      ago = function (n) {
        return iso(new Date(t.getFullYear(), t.getMonth(), t.getDate() - n));
      };
    /* a day in an earlier month (back: how many months ago). In this month never later than today. */
    var on = function (back, day) {
      var s = addM(now, -back) + "-" + String(day).padStart(2, "0");
      return s > iso(t) ? iso(t) : s;
    };
    put(
      "settings/business",
      Object.assign({}, DEF, {
        bank: "Sample Bank",
        acct: "0000 0000 0000",
        ifsc: "SAMP0000000",
        branch: "Sample branch",
        gstin: "33AAAAA0000A1Z5",
        pan: "AAAAA0000A"
      })
    );
    /* the sample numbers go on by themselves, they do not follow the real ones */
    put("settings/docs", { lastInv: "", lastQuote: "", ref: "SAMPLE/{no}/{year}" });
    var C = {
      mill: [
        "Sample Textile Mills",
        "12, Sample Street, Avinashi Road, Coimbatore",
        "33AAAAA1111A1Z5",
        "00000 00001",
        "mills@example.com"
      ],
      flat: ["Demo Heights Apartments", "Demo Nagar, Coimbatore", "", "00000 00002", ""],
      school: [
        "Example Matric School",
        "Example Road, Annur, Coimbatore",
        "33AAAAA2222A1Z5",
        "00000 00003",
        "office@example.org"
      ],
      food: ["Trial Foods", "Trial Estate, Palakkad, Kerala", "32AAAAA3333A1Z5", "00000 00004", "accounts@example.com"]
    };
    Object.keys(C).forEach(function (k) {
      put("customers/g-" + k, { name: C[k][0], address: C[k][1], gstin: C[k][2], phone: C[k][3], email: C[k][4] });
    });
    /* items with a sample price */
    var I = {
      abc: ["s01", "ABC Fire Extinguisher, Cap. 6 kg (New)", "Equipment", "Nos", 1500],
      co2: ["s04", "CO2 Fire Extinguisher", "Equipment", "Nos", 4200],
      panel: ["s07", "Fire Alarm Panel, conventional", "Equipment", "Set", 12500],
      smoke: ["s09", "Smoke Detector", "Equipment", "Nos", 900],
      refill: ["s30", "Fire Extinguisher Refilling", "Service", "Nos", 450],
      amc: ["s32", "Safety Annual Maintenance Charge", "Service", "Job", 25000],
      fit: ["s33", "Fire Alarm Installation and Testing", "Service", "Job", 8000],
      valve: ["g-valve", "Extinguisher valve", "Spare", "Nos", 320],
      gauge: ["g-gauge", "Pressure gauge", "Spare", "Nos", 90],
      hose: ["g-hose", "Discharge hose with nozzle", "Spare", "Nos", 180],
      powder: ["g-powder", "ABC dry powder", "Spare", "Kg", 75]
    };
    Object.keys(I).forEach(function (k) {
      var x = I[k];
      put("items/" + x[0], { name: x[1], kind: x[2], hsn: "", unit: x[3], rate: x[4], gst: 18, updated: ago(20) });
    });
    /* quotations and invoices: id, kind, number, date, customer, items, quotation it came from */
    var D = [
        [
          "q1",
          "QUOTATION",
          "QT/1",
          on(5, 4),
          "mill",
          [
            ["abc", 20],
            ["co2", 4]
          ]
        ],
        [
          "q2",
          "QUOTATION",
          "QT/2",
          on(3, 8),
          "school",
          [
            ["panel", 2],
            ["smoke", 24],
            ["fit", 1]
          ]
        ],
        [
          "q3",
          "QUOTATION",
          "QT/3",
          on(1, 12),
          "flat",
          [
            ["abc", 12],
            ["refill", 18]
          ]
        ],
        [
          "q4",
          "QUOTATION",
          "QT/4",
          ago(3),
          "food",
          [
            ["co2", 6],
            ["abc", 10]
          ]
        ],
        [
          "i1",
          "TAX INVOICE",
          "JF/1",
          on(5, 11),
          "mill",
          [
            ["abc", 20],
            ["co2", 4]
          ],
          "q1"
        ],
        [
          "i2",
          "TAX INVOICE",
          "JF/2",
          on(4, 16),
          "flat",
          [
            ["refill", 60],
            ["abc", 8]
          ]
        ],
        [
          "i3",
          "TAX INVOICE",
          "JF/3",
          on(3, 18),
          "school",
          [
            ["panel", 2],
            ["smoke", 12]
          ],
          "q2"
        ],
        ["i4", "TAX INVOICE", "JF/4", on(2, 9), "mill", [["amc", 1]]],
        [
          "i5",
          "TAX INVOICE",
          "JF/5",
          on(2, 24),
          "school",
          [
            ["smoke", 12],
            ["fit", 1]
          ],
          "q2"
        ],
        [
          "i6",
          "TAX INVOICE",
          "JF/6",
          on(1, 20),
          "food",
          [
            ["abc", 25],
            ["co2", 5]
          ]
        ],
        [
          "i7",
          "TAX INVOICE",
          "JF/7",
          ago(6),
          "mill",
          [
            ["refill", 40],
            ["abc", 6]
          ]
        ],
        ["b1", "BILL OF SUPPLY", "BS/1", on(4, 22), "flat", [["refill", 6]]]
      ],
      by = {},
      no = {};
    D.forEach(function (d) {
      var c = C[d[4]],
        free = d[1] === "BILL OF SUPPLY",
        r = {
          docType: d[1],
          no: d[2],
          date: d[3],
          copy: COPIES[0],
          terms: d[1] === "QUOTATION" ? "" : "CREDIT BILL",
          gstMode: "Auto",
          status: "Unpaid",
          custName: c[0],
          custAddress: c[1],
          custGstin: c[2],
          custPhone: c[3],
          notes: d[1] === "QUOTATION" ? "Price is valid for 30 days.\nDelivery within 7 days of the order." : "",
          po: "",
          items: d[5].map(function (l) {
            var x = I[l[0]];
            return { itemId: x[0], desc: x[1], hsn: "", qty: l[1], unit: x[3], rate: x[4], gst: free ? 0 : 18 };
          })
        };
      if (d[6]) {
        r.fromQuote = { id: "g-" + d[6], no: no[d[6]], type: "QUOTATION" };
        r.quoteOnPdf = true;
      }
      no[d[0]] = d[2];
      by[d[0]] = r;
      put("invoices/g-" + d[0], r);
    });
    /* payments: invoice, date, share of the total, how */
    [
      ["i1", on(5, 26), 1, "Bank transfer"],
      ["i2", on(4, 20), 1, "UPI"],
      ["b1", on(4, 22), 1, "Cash"],
      ["i3", on(3, 27), 1, "Cheque"],
      ["i4", on(2, 20), 1, "Bank transfer"],
      ["i5", on(2, 28), 1, "UPI"],
      ["i6", on(1, 28), 0.7, "Bank transfer"],
      ["i7", ago(1), 0.5, "UPI"]
    ].forEach(function (p, n) {
      var i = by[p[0]],
        g = calcInv(i, { gstin: "33AAAAA0000A1Z5" }).grand;
      put("receipts/g-" + n, {
        date: p[1],
        amount: Math.round(g * p[2]),
        from: i.custName,
        mode: p[3],
        note: "",
        invoiceId: "g-" + p[0],
        invoiceNo: i.no,
        by: "Guest",
        created: p[1]
      });
    });
    [42000, 38500, 47000, 46500, 55000, 58500].forEach(function (a, k) {
      var m = addM(now, -11 + k);
      put("receipts/m-" + m, {
        kind: "month",
        date: m + "-01",
        amount: a,
        from: "",
        mode: "",
        note: "",
        invoiceId: null,
        by: "Guest",
        created: m + "-01"
      });
    });
    var prod = function (x, n, from) {
      return {
        desc: I[x][1],
        qty: n,
        unit: "Nos",
        serial: "SAMPLE 001 to " + String(n).padStart(3, "0"),
        years: 2,
        from: from,
        to: addYearsMinusDay(from, 2),
        remarks: "Good condition"
      };
    };
    [
      ["1/" + t.getFullYear(), on(5, 12), "mill", "abc", 20, "JF/1"],
      ["2/" + t.getFullYear(), on(3, 19), "school", "smoke", 12, "JF/3"]
    ].forEach(function (w, n) {
      var c = C[w[2]];
      put("warranties/g-" + n, {
        certNo: w[0],
        issueDate: w[1],
        invoiceNo: w[5],
        title: "FIRE EXTINGUISHER SUPPLY & INSTALLATION",
        custName: c[0],
        custAddress: c[1],
        site: "Annur",
        contact: c[3],
        intro: WINTRO.split("{name}").join(tcase(DEF.name)),
        installDate: w[1],
        nextInspection: n ? ago(-10) : addYear(w[1], 1),
        helpline: DEF.phone,
        place: DEF.place,
        items: [prod(w[3], w[4], w[1])]
      });
    });
    put("amc/g-1", {
      client: C.mill[0],
      site: "Avinashi Road",
      equipment: "Extinguishers",
      qty: 20,
      last: ago(372),
      every: 12,
      phone: C.mill[3],
      notes: ""
    });
    put("amc/g-2", {
      client: C.school[0],
      site: "Annur",
      equipment: "Fire alarm",
      qty: 1,
      last: ago(80),
      every: 3,
      phone: C.school[3],
      notes: ""
    });
    put("amc/g-3", {
      client: C.flat[0],
      site: "Demo Nagar",
      equipment: "Hydrant",
      qty: 1,
      last: ago(60),
      every: 6,
      phone: C.flat[3],
      notes: ""
    });
    [
      [
        "Sample Ravi",
        "Sample Hospital",
        "Fire NOC support",
        "Quoted",
        85000,
        -2,
        "Referral",
        {
          email: "projects@example.com",
          project: "New hospital wing",
          place: "Avinashi Road, Coimbatore",
          build: "Under construction",
          kind: "Hospital"
        }
      ],
      [
        "Sample Priya",
        "Demo Mall",
        "Sprinkler",
        "Site survey",
        240000,
        1,
        "Google",
        {
          email: "site@example.org",
          project: "Demo Mall, second floor",
          place: "Gandhipuram, Coimbatore",
          build: "Started",
          kind: "Mall"
        }
      ],
      ["Sample Kumar", "", "Fire extinguishers", "New", 18000, 6, "Justdial"],
      ["Sample Anitha", "Example Hotel", "AMC", "Won", 60000, 0, "WhatsApp"]
    ].forEach(function (l, n) {
      put("leads/g-" + n, {
        name: l[0],
        company: l[1],
        phone: "00000 0001" + n,
        source: l[6],
        requirement: l[2],
        stage: l[3],
        value: l[4],
        followup: l[3] === "Won" ? null : ago(-l[5]),
        notes: "",
        created: ago(12 + n * 9),
        email: "",
        project: "",
        place: "",
        build: "",
        kind: "",
        mail: ""
      });
      if (l[7]) Object.assign(ops[ops.length - 1].d, l[7]);
    });
    /* a warranty that ends in 18 days */
    var end = iso(addDays(t, 18)),
      from = iso(addDays(addMonths(addDays(t, 18), -24), 1));
    put("warranties/g-2", {
      certNo: "9/" + from.slice(0, 4),
      issueDate: from,
      invoiceNo: "",
      title: "FIRE EXTINGUISHER SUPPLY & INSTALLATION",
      custName: C.flat[0],
      custAddress: C.flat[1],
      site: "Demo Nagar",
      contact: C.flat[3],
      intro: WINTRO.split("{name}").join(tcase(DEF.name)),
      installDate: from,
      nextInspection: null,
      helpline: DEF.phone,
      place: DEF.place,
      items: [Object.assign(prod("co2", 4, from), { to: end })]
    });
    /* stock: counted once, with a level to warn at. Then purchases, invoices, a challan and visits change it. */
    var line = function (k, q, r) {
        var x = I[k];
        return { itemId: x[0], desc: x[1], hsn: "", qty: q, unit: x[3], rate: r == null ? x[4] : r, gst: 18 };
      },
      counted = on(3, 1);
    [
      ["abc", 46, 12],
      ["co2", 12, 4],
      ["panel", 4, 1],
      ["smoke", 60, 15],
      ["valve", 18, 6],
      ["gauge", 9, 8],
      ["hose", 10, 3],
      ["powder", 40, 10]
    ].forEach(function (x) {
      var i = I[x[0]];
      put("stockmoves/g-" + x[0], {
        itemId: i[0],
        name: i[1],
        kind: "count",
        qty: x[1],
        date: counted,
        why: "",
        by: "Guest",
        created: counted + "T04:00:00Z"
      });
      put("stock/" + i[0], { min: x[2], cost: null });
    });
    /* purchases: number, date, supplier, items with purchase price, share paid */
    [
      [
        "P-118",
        on(3, 6),
        0,
        [
          ["abc", 20, 960],
          ["valve", 20, 190]
        ],
        1
      ],
      [
        "P-163",
        on(1, 5),
        0,
        [
          ["co2", 6, 2900],
          ["smoke", 20, 520]
        ],
        1
      ],
      [
        "881",
        ago(9),
        1,
        [
          ["abc", 10, 980],
          ["hose", 10, 110],
          ["powder", 20, 48]
        ],
        0.5
      ]
    ].forEach(function (p, n) {
      var s = [
          ["Sample Fire Products, Chennai", "33AAAAA4444A1Z5"],
          ["Demo Safety Traders, Kochi", "32AAAAA5555A1Z5"]
        ][p[2]],
        r = {
          supplier: s[0],
          gstin: s[1],
          phone: "00000 0002" + n,
          gstMode: "Auto",
          no: p[0],
          date: p[1],
          items: p[3].map(function (l) {
            return line(l[0], l[1], l[2]);
          }),
          notes: "",
          by: "Guest",
          created: p[1] + "T05:00:00Z"
        };
      r.pays = [
        {
          date: p[1],
          amount: Math.round(
            calcInv({ items: r.items, gstMode: "Auto", custGstin: r.gstin }, { gstin: "33AAAAA0000A1Z5" }).grand * p[4]
          ),
          mode: "Bank transfer",
          note: "",
          by: "Guest",
          at: p[1]
        }
      ];
      put("purchases/g-" + n, r);
    });
    [3, 2, 1, 0].forEach(function (k) {
      [
        ["Salary and wages", 7000, "Sample technician", 2],
        ["Travel and fuel", 1850 + k * 120, "Petrol", 8],
        ["Rent", 3000, "Sample owner", 3]
      ].forEach(function (e, n) {
        put("expenses/g-" + k + n, {
          date: on(k, e[3]),
          amount: e[1],
          cat: e[0],
          to: e[2],
          mode: n === 1 ? "UPI" : "Bank transfer",
          note: "",
          by: "Guest",
          created: on(k, e[3])
        });
      });
    });
    /* one CO2 extinguisher came back */
    var c6 = by.i6;
    put("creditnotes/g-1", {
      docType: "CREDIT NOTE",
      no: "CN/1",
      date: on(1, 26),
      invoiceId: "g-i6",
      invoiceNo: c6.no,
      invoiceDate: c6.date,
      invoiceType: "TAX INVOICE",
      reason: WHYBACK[0],
      back: true,
      gstMode: "Auto",
      custName: c6.custName,
      custAddress: c6.custAddress,
      custGstin: c6.custGstin,
      custPhone: c6.custPhone,
      notes: "",
      items: [line("co2", 1)],
      by: "Guest",
      created: on(1, 26) + "T06:00:00Z"
    });
    /* one challan for an invoice, and one for goods that come back */
    var c7 = by.i7;
    put("challans/g-1", {
      no: "DC/1",
      date: c7.date,
      kind: "Supply",
      copies: 3,
      priced: false,
      gstMode: "Auto",
      custName: c7.custName,
      custPhone: c7.custPhone,
      custAddress: c7.custAddress,
      custGstin: c7.custGstin,
      site: "",
      vehicle: "TN 00 AA 0000",
      carrier: "Sample driver",
      po: "",
      notes: "",
      items: [line("abc", 6)],
      returned: null,
      backAt: null,
      invoiceId: "g-i7",
      invoiceNo: c7.no,
      quoteId: null,
      quoteNo: "",
      by: "Guest",
      created: c7.date + "T05:30:00Z"
    });
    put("challans/g-2", {
      no: "DC/2",
      date: ago(4),
      kind: "Sample or demo",
      copies: 1,
      priced: false,
      gstMode: "Auto",
      custName: C.food[0],
      custPhone: C.food[3],
      custAddress: C.food[1],
      custGstin: C.food[2],
      site: "",
      vehicle: "",
      carrier: "",
      po: "",
      notes: "",
      items: [line("co2", 1)],
      returned: null,
      backAt: null,
      invoiceId: null,
      invoiceNo: "",
      quoteId: null,
      quoteNo: "",
      by: "Guest",
      created: ago(4) + "T05:30:00Z"
    });
    /* visits: two done, one planned */
    [
      [
        "SR/1",
        on(2, 14),
        "Done",
        "AMC service",
        "mill",
        "Checked all 20 extinguishers. Two gauges were weak.",
        "Changed two pressure gauges, cleaned and sealed all units.",
        [["gauge", 2]],
        "amc/g-1"
      ],
      [
        "SR/2",
        ago(5),
        "Done",
        "Repair",
        "school",
        "One valve leaked.",
        "Changed the valve and refilled one 6 kg unit.",
        [
          ["valve", 1],
          ["powder", 6]
        ],
        ""
      ],
      ["SR/3", ago(-1), "Planned", "AMC service", "school", "", "", [], "amc/g-2"]
    ].forEach(function (v, n) {
      var c = C[v[4]];
      put("visits/g-" + n, {
        no: v[0],
        date: v[1],
        time: n === 2 ? "10:30" : "",
        status: v[2],
        kind: v[3],
        tech: "Sample Suresh",
        forKey: v[8],
        custName: c[0],
        phone: c[3],
        site: c[1],
        found: v[5],
        work: v[6],
        met: "",
        next: null,
        notes: "",
        items: v[7].map(function (l) {
          var x = line(l[0], l[1]);
          delete x.rate;
          delete x.gst;
          return x;
        }),
        by: "Guest",
        created: v[1] + "T07:00:00Z"
      });
    });
    put("reminders/g-i6", {
      kind: "invoices",
      no: c6.no,
      name: c6.custName,
      date: ago(0),
      every: 7,
      note: "Call the accounts department",
      by: "Guest",
      created: ago(2)
    });
    put("reminders/g-q4", {
      kind: "invoices",
      no: "QT/4",
      name: C.food[0],
      date: ago(-3),
      every: 0,
      note: "",
      by: "Guest",
      created: ago(1)
    });
    /* a letter on the letterhead, and two mails that went out */
    put("letters/g-1", {
      no: "LT/1",
      date: on(2, 15),
      to: C.school[0],
      address: C.school[1],
      phone: C.school[3],
      email: C.school[4],
      subject: "Completion of fire safety work",
      greet: "Dear Sir or Madam,",
      body: LETTERS[3][2],
      sign: "Sample Owner",
      role: "Proprietor",
      encl: "",
      by: "Guest",
      created: on(2, 15) + "T06:00:00Z"
    });
    put("sent/g-1", {
      at: ago(2) + "T05:30:00Z",
      to: "projects@example.com",
      cc: "",
      subject: "Fire safety for New hospital wing",
      text:
        "Dear Sample Hospital team,\n\nWe read that New hospital wing in Avinashi Road, Coimbatore is under construction. We would like to quote for the fire safety part.\n\nThank you\n" +
        tcase(DEF.name),
      files: [],
      keys: [],
      lead: "g-0",
      cust: "Sample Hospital",
      by: "Guest",
      how: "sent",
      gid: ""
    });
    put("sent/g-2", {
      at: ago(3) + "T09:10:00Z",
      to: C.food[4],
      cc: "",
      subject: "Quotation QT/4 from " + tcase(DEF.name),
      text: "Dear " + C.food[0] + ",\n\nPlease find attached our quotation QT/4.\n\nThank you\n" + tcase(DEF.name),
      files: [safeName("QUOTATION QT/4 " + C.food[0]) + ".pdf"],
      keys: ["invoices/g-q4"],
      lead: "",
      cust: C.food[0],
      by: "Guest",
      how: "sent",
      gid: ""
    });
    put("mous/g-1", {
      title: "MOU - Marketing & Referral Commission",
      subtitle: "Marketing & Referral Commission Agreement",
      status: "Draft",
      fields: Object.assign({}, MOU_DEFAULT, {
        p2Name: "Sample Pools Company",
        p2Address: "Sample Road, Coimbatore",
        year: String(t.getFullYear())
      }),
      sections: MOU_SECTIONS.map(function (s) {
        return { h: s[0], t: s[1] };
      }),
      updated: ago(15)
    });
    return ops;
  }

  /* ==========================================================
   PART 32. MENU, SEARCH AND START
   Side menu, tab bar, top buttons, search
   ========================================================== */
  /* ===== shell: menu, top bar, search, create =====
   Everything stands behind one button in the corner. MOU is the last one everywhere. */
  var NAV = [
    [
      "",
      [
        ["home", "Home", "house"],
        ["quotes", "Quotations", "file-text"],
        ["bills", "Invoices", "receipt-text"],
        ["billing", "Billing", "layers"],
        ["mail", "Mail", "mail"]
      ]
    ],
    [
      "All tools",
      [
        ["items", "Items", "package"],
        ["stock", "Stock", "boxes"],
        ["customers", "Customers", "users"],
        ["files", "Files", "folder-open"],
        ["cash", "Cash inflow", "wallet"],
        ["purchases", "Purchases", "shopping-cart"],
        ["profit", "Profit", "trending-up"],
        ["leads", "Leads", "phone-incoming"],
        ["amc", "AMC", "calendar-clock"],
        ["visits", "Visits", "hard-hat"],
        ["warranty", "Warranty", "shield-check"],
        ["letters", "Letterhead", "scroll-text"],
        ["tools", "Software and workflow", "wrench"],
        ["mou", "MOU", "handshake"]
      ]
    ],
    ["", [["settings", "Settings", "settings"]]]
  ];
  var CREATE = [
    [
      "Quotation",
      "file-text",
      function () {
        invoiceSheet(null, { type: "QUOTATION", swap: true });
      }
    ],
    [
      "Invoice",
      "receipt-text",
      function () {
        invoiceSheet(null, { swap: true });
      }
    ],
    [
      "Payment",
      "indian-rupee",
      function () {
        closeSheet(function () {
          paySheet();
        });
      }
    ],
    [
      "Purchase",
      "shopping-cart",
      function () {
        closeSheet(function () {
          purchaseSheet(null);
        });
      }
    ],
    [
      "Expense",
      "coins",
      function () {
        closeSheet(function () {
          expenseSheet(null);
        });
      }
    ],
    [
      "E-way challan",
      "scroll-text",
      function () {
        closeSheet(newEway);
      }
    ],
    [
      "Challan",
      "truck",
      function () {
        closeSheet(function () {
          challanSheet(null);
        });
      }
    ],
    [
      "Credit note",
      "file-minus",
      function () {
        closeSheet(newCredit);
      }
    ],
    [
      "Visit",
      "hard-hat",
      function () {
        closeSheet(function () {
          visitSheet(null);
        });
      }
    ],
    [
      "Item",
      "package",
      function () {
        closeSheet(function () {
          itemSheet(null);
        });
      }
    ],
    [
      "Warranty",
      "shield-check",
      function () {
        closeSheet(function () {
          warrantySheet(null);
        });
      }
    ],
    [
      "Customer",
      "users",
      function () {
        closeSheet(function () {
          customerSheet(null);
        });
      }
    ],
    [
      "Lead",
      "phone-incoming",
      function () {
        closeSheet(function () {
          leadSheet(null);
        });
      }
    ],
    [
      "Mail",
      "mail",
      function () {
        closeSheet(function () {
          mailSheet();
        });
      }
    ],
    [
      "Letter",
      "scroll-text",
      function () {
        closeSheet(function () {
          letterSheet(null);
        });
      }
    ],
    [
      "MOU",
      "handshake",
      function () {
        closeSheet(function () {
          mouSheet(null);
        });
      }
    ]
  ];
  function createMenu() {
    openSheet(
      "Create",
      h(
        "div",
        { class: "make" },
        CREATE.map(function (c) {
          return h("button", { type: "button", onclick: c[2] }, ic(c[1]), c[0]);
        })
      ),
      { guard: false }
    );
  }
  function mainMenu() {
    openSheet(
      "Menu",
      [
        h("img", { class: "menulogo", src: LOGO, alt: "J Fire Safety System", width: "290", height: "153" }),
        h(
          "nav",
          { "aria-label": "Pages" },
          NAV.map(function (g) {
            return h(
              "div",
              { class: "ng" },
              g[0] ? h("p", null, g[0]) : null,
              g[1].map(function (n) {
                return h(
                  "button",
                  {
                    class: "nav",
                    type: "button",
                    "aria-current": n[0] === current ? "page" : null,
                    onclick: function () {
                      if (n[0] === current) closeSheet();
                      else nav(n[0]);
                    }
                  },
                  ic(n[2]),
                  n[1]
                );
              })
            );
          })
        )
      ],
      { guard: false, cls: "drawer" }
    );
  }
  function searchSheet() {
    var out = h("div", { class: "stack" }),
      q = h("input", {
        class: "search",
        type: "search",
        id: "allSearch",
        placeholder: "Customer, number, item, supplier or technician",
        "aria-label": "Search everything"
      });
    function run() {
      var s = q.value.trim().toLowerCase();
      if (s.length < 2) {
        out.replaceChildren(h("p", { class: "note" }, "Type at least two letters or numbers."));
        return;
      }
      var has = function () {
          return Array.prototype.slice.call(arguments).join(" ").toLowerCase().indexOf(s) >= 0;
        },
        G = [
          [
            "Documents",
            S.invoices
              .filter(function (i) {
                return has(i.custName, i.no, i.custPhone, i.docType);
              })
              .sort(function (a, b) {
                return (b.date || "").localeCompare(a.date || "");
              })
              .map(function (i) {
                return [
                  "receipt-text",
                  i.custName || "Customer",
                  DOCNAME[i.docType || "TAX INVOICE"] + " " + (i.no || "") + ", " + fmtDate(i.date),
                  money(grandOf(i)),
                  function () {
                    invoiceSheet(i);
                  }
                ];
              })
          ],
          [
            "Credit notes and challans",
            S.creditnotes
              .filter(function (c) {
                return has(c.custName, c.no, creditBill(c).no, c.reason);
              })
              .sort(byDate)
              .map(function (c) {
                return [
                  "file-minus",
                  c.custName || "Customer",
                  "Credit note " + (c.no || "") + ", " + fmtDate(c.date),
                  "\u2212" + money(grandOf(c)),
                  function () {
                    creditSheet(c);
                  }
                ];
              })
              .concat(
                S.challans
                  .filter(function (c) {
                    return has(c.custName, c.no, c.invoiceNo, c.vehicle, whatItems(c.items));
                  })
                  .sort(byDate)
                  .map(function (c) {
                    return [
                      "truck",
                      c.custName || "Customer",
                      "Challan " + (c.no || "") + ", " + fmtDate(c.date),
                      "",
                      function () {
                        challanSheet(c);
                      }
                    ];
                  })
              )
          ],
          [
            "Payments",
            S.receipts
              .filter(function (r) {
                return r.kind !== "month" && has(r.from, r.invoiceNo, r.note, r.amount);
              })
              .sort(byDate)
              .map(function (r) {
                return [
                  "indian-rupee",
                  receiptName(r),
                  receiptSub(r),
                  money(r.amount),
                  function () {
                    openReceipt(r);
                  }
                ];
              })
          ],
          [
            "Purchases and expenses",
            S.purchases
              .filter(function (p) {
                return has(p.supplier, p.no, p.gstin, whatItems(p.items));
              })
              .sort(byDate)
              .map(function (p) {
                return [
                  "shopping-cart",
                  p.supplier || "Supplier",
                  supplierLine(p),
                  money(grandOf(p)),
                  function () {
                    purchaseSheet(p);
                  }
                ];
              })
              .concat(
                S.expenses
                  .filter(function (e) {
                    return has(e.to, e.cat, e.note, e.amount);
                  })
                  .sort(byDate)
                  .map(function (e) {
                    return [
                      "coins",
                      e.to || e.cat,
                      [e.cat, fmtDate(e.date)].join(", "),
                      money(e.amount),
                      function () {
                        expenseSheet(e);
                      }
                    ];
                  })
              )
          ],
          [
            "Customers",
            everyCustomer()
              .filter(function (c) {
                return has(c.name, c.gstin, c.phone, c.email, c.address);
              })
              .map(function (c) {
                return [
                  "users",
                  c.name,
                  c.phone || c.gstin || "",
                  "",
                  function () {
                    customerSheet(c);
                  }
                ];
              })
          ],
          [
            "Items",
            S.items
              .filter(function (i) {
                return has(i.name, i.hsn);
              })
              .map(function (i) {
                return [
                  "package",
                  i.name,
                  itemSub(i),
                  hasPrice(i) ? money(i.rate) : "",
                  function () {
                    itemSheet(i);
                  }
                ];
              })
          ],
          [
            "Warranty certificates",
            S.warranties
              .filter(function (w) {
                return has(
                  w.custName,
                  w.certNo,
                  w.invoiceNo,
                  (w.items || [])
                    .map(function (i) {
                      return i.serial + " " + i.desc;
                    })
                    .join(" ")
                );
              })
              .map(function (w) {
                return [
                  "shield-check",
                  w.custName || "Customer",
                  "No. " + (w.certNo || "") + ", issued " + fmtDate(w.issueDate),
                  "",
                  function () {
                    warrantySheet(w);
                  }
                ];
              })
          ],
          [
            "Visits",
            S.visits
              .filter(function (v) {
                return has(v.custName, v.no, v.tech, v.site, v.work, v.found);
              })
              .sort(byDate)
              .map(function (v) {
                return [
                  "hard-hat",
                  v.custName || "Customer",
                  [v.no, v.kind, fmtDate(v.date), v.tech].filter(Boolean).join(", "),
                  "",
                  function () {
                    visitSheet(v);
                  }
                ];
              })
          ],
          [
            "Leads and AMC",
            S.leads
              .filter(function (l) {
                return has(l.name, l.company, l.phone, l.email, l.project, l.place);
              })
              .map(function (l) {
                return [
                  "phone-incoming",
                  leadName(l),
                  [l.stage, l.project].filter(Boolean).join(", "),
                  "",
                  function () {
                    leadSheet(l);
                  }
                ];
              })
              .concat(
                S.amc
                  .filter(function (a) {
                    return has(a.client, a.site, a.phone);
                  })
                  .map(function (a) {
                    return [
                      "calendar-clock",
                      a.client,
                      "AMC, " + (a.equipment || ""),
                      "",
                      function () {
                        amcSheet(a);
                      }
                    ];
                  })
              )
          ],
          [
            "Letters and mails",
            S.letters
              .filter(function (l) {
                return has(l.to, l.no, l.subject, l.body);
              })
              .sort(byDate)
              .map(function (l) {
                return [
                  "scroll-text",
                  l.to || "Letter",
                  "Letter " + (l.no || "") + ", " + fmtDate(l.date) + (l.subject ? ", " + l.subject : ""),
                  "",
                  function () {
                    letterSheet(l);
                  }
                ];
              })
              .concat(
                S.sent
                  .filter(function (m) {
                    return has(m.to, m.subject, m.cust);
                  })
                  .sort(function (a, b) {
                    return String(b.at).localeCompare(String(a.at));
                  })
                  .map(function (m) {
                    return [
                      "mail",
                      m.subject || "Mail",
                      [m.to, whenSent(m)].join(", "),
                      "",
                      function () {
                        sentSheet(m);
                      }
                    ];
                  })
              )
          ],
          [
            "MOU",
            S.mous
              .filter(function (m) {
                return has(m.title, m.fields && m.fields.p2Name);
              })
              .map(function (m) {
                return [
                  "handshake",
                  (m.fields && m.fields.p2Name) || m.title || "MOU",
                  (m.title || "MOU") + ", " + (m.status || "Draft").toLowerCase(),
                  "",
                  function () {
                    mouSheet(m);
                  }
                ];
              })
          ]
        ].filter(function (g) {
          return g[1].length;
        });
      out.replaceChildren.apply(
        out,
        G.length
          ? [].concat.apply(
              [],
              G.map(function (g) {
                return [
                  h("h4", null, g[0] + " (" + g[1].length + ")"),
                  h(
                    "ul",
                    { class: "flist" },
                    g[1].slice(0, 8).map(function (r) {
                      return h(
                        "li",
                        null,
                        h(
                          "button",
                          { type: "button", onclick: r[4] },
                          ic(r[0]),
                          h("span", { class: "grow" }, h("b", null, r[1]), h("small", null, r[2])),
                          r[3] ? h("b", { class: "num" }, r[3]) : null
                        )
                      );
                    })
                  )
                ];
              })
            )
          : [h("div", { class: "empty" }, "Nothing found.")]
      );
    }
    q.addEventListener(
      "input",
      typed(function () {}, run)
    );
    run();
    openSheet("Search", h("div", { class: "stack" }, q, out), { guard: false, wide: true });
    q.focus();
  }

  /* the numbers of version 8's home page, one tap away from the new one */
  function titled(v, t, s) {
    return Object.assign({}, v, {
      title: function () {
        return t;
      },
      sub: function () {
        return s;
      }
    });
  }
  /* the same page with one part of it chosen: payments, expenses, GST */
  function chosen(v, t, s, set) {
    return Object.assign(titled(v, t, s), {
      refresh: function () {
        set();
        v.refresh();
      }
    });
  }
  var views = {
      overview: titled(homeView(), "More numbers", "Cash inflow, month by month, and what is open"),
      billing: billingView(),
      quotes: billingView("Quotations"),
      bills: billingView("Invoices"),
      items: null,
      stock: stockView(),
      cash: cashView(),
      purchases: spendView(),
      profit: profitView(),
      visits: visitsView(),
      files: null,
      warranty: warrantyView(),
      mou: mouView(),
      leads: leadsView(),
      mail: mailView(),
      letters: lettersView(),
      amc: amcView(),
      customers: customersView(),
      tools: toolsView(),
      settings: settingsView()
    },
    current = "home";
  (function () {
    var p = itemsPanel();
    views.items = {
      title: function () {
        return "Items";
      },
      sub: function () {
        return "Equipment and services you quote, with prices";
      },
      el: p.el,
      refresh: p.refresh
    };
  })();
  Object.assign(views, {
    receipts: chosen(cashView(), "Payments received", "Money that came in, newest first", function () {
      VS.cashTab = "pays";
    }),
    expenses: chosen(spendView(), "Expenses", "Rent, fuel, wages, everything you spend", function () {
      VS.spendTab = "spend";
    }),
    proforma: billingView("Proforma invoices"),
    credits: billingView("Credit notes"),
    challans: billingView("Challans"),
    eway: billingView("E-way challans"),
    gst: (function () {
      var el = h("div", { class: "stack" });
      return {
        title: function () {
          return "GST";
        },
        sub: function () {
          return "What you charged, what you paid, what to set aside";
        },
        el: el,
        refresh: function () {
          gstDraw(el);
        }
      };
    })()
  });
  /* a page is made when it is opened for the first time */
  function viewOf9(name) {
    if (views[name]) return views[name];
    if (K.pages9[name]) return (views[name] = K.pages9[name]());
    var t = K.T9.by[name];
    return t && t.f ? (views[name] = K.T9.view(t)) : null;
  }
  var h1 = h("h1"),
    hs = h("p"),
    h1m = h("h1"),
    hsm = h("p"),
    cloud = h("button", { class: "cloud", type: "button", id: "sync" }),
    bell = h(
      "button",
      { class: "ib", type: "button", "aria-label": "Needs attention", title: "Needs attention", onclick: bellSheet },
      ic("bell")
    ),
    dbar = h("div", { class: "dbar", hidden: true, role: "status" }),
    ava = h("span", { class: "ava" }),
    acct = h(
      "button",
      {
        class: "acct",
        type: "button",
        "aria-label": "Account and log out",
        title: "Account and log out",
        onclick: accountSheet
      },
      ava,
      h("span", { class: "lab" }, "Account")
    );
  acct.id = "acct";
  /* on the phone: a back arrow on every page that is not in the bar below, and the page name once you scroll */
  var backB = iconBtn("arrow-left", "Back", function () {
    if (trail.length) history.back();
    else nav("home");
  });
  var tlogo = h(
      "button",
      {
        class: "tlogo",
        type: "button",
        "aria-label": "Home",
        onclick: function () {
          nav("home");
        }
      },
      h("img", { src: window.JF_MARK, alt: "", width: "33", height: "38" })
    ),
    tback = h(
      "button",
      {
        class: "ib tback",
        type: "button",
        "aria-label": "Back",
        onclick: function () {
          if (trail.length) history.back();
          else nav("home");
        }
      },
      ic("chevron-left")
    ),
    tnow = h("b", { class: "tnow" });
  window.addEventListener(
    "scroll",
    function () {
      var c = $("#topbar").classList;
      c.toggle("under", window.scrollY > 4);
      c.toggle("scrolled", window.scrollY > 46);
    },
    { passive: true }
  );
  function mount() {
    K.mountTop(
      h(
        "div",
        { class: "ttl" },
        backB,
        h("img", { src: window.JF_MARK, alt: "", width: "33", height: "38", class: "mark9" }),
        h("div", null, h1, hs)
      ),
      cloud,
      bell,
      acct
    );
    K.mountDock();
    K.watchFold();
  }
  function heads() {
    var v = views[current],
      t = v.title(),
      s = v.sub();
    h1.textContent = h1m.textContent = t;
    hs.textContent = hsm.textContent = s;
    document.title = current === "home" ? "J Fire Desk" : t + " - J Fire Desk";
    var n =
      followUps().length +
      pendingBills().filter(function (x) {
        return x.age > 30;
      }).length +
      (stockData().low.length ? 1 : 0);
    bell.classList.toggle("dot", n > 0);
    bell.setAttribute("aria-label", n ? "Needs attention, " + n : "Needs attention");
    badge(n);
  }
  /* back: the page opens where you left it */
  var trail = [],
    SC = {};
  function show(name, back) {
    if (!viewOf9(name)) name = "home";
    K.shut9();
    var was = mounted && $("#main").childElementCount ? current : "";
    if (was && name !== current) {
      SC[current] = window.scrollY;
      if (back) trail.pop();
      else trail.push(current);
    }
    backB.hidden = name === "home";
    current = name;
    window.JF_SYNC.page(name);
    K.use9(K.toolOf(name));
    K.paintDock();
    $("#main").replaceChildren(h("div", { class: "mttl" }, h1m, hsm), ubar, dbar, views[name].el);
    refreshCur();
    window.scrollTo(0, (back && SC[name]) || 0);
  }
  function refreshCur() {
    if (!LOGIN) return;
    heads();
    views[current].refresh();
    K.paintDock();
  }
  var rq = 0;
  function refreshSoon() {
    if (rq) return;
    rq = setTimeout(function () {
      rq = 0;
      refreshCur();
    }, 16);
  }
  window.addEventListener("hashchange", function () {
    if (!LOGIN) return;
    var n = location.hash.slice(1) || "home",
      back = going !== n;
    going = "";
    if (n !== current)
      K.move9(n, back, function () {
        show(n, back);
      });
  });

  /* is the data safely in Drive? */
  function paintDrive() {
    var Y = window.JF_SYNC,
      s = Y.state();
    cloud.className = "cloud " + s.kind;
    cloud.replaceChildren(
      ic(s.guest ? "eye" : s.kind === "ok" || s.kind === "busy" ? "cloud" : "cloud-off"),
      h("span", null, s.text)
    );
    cloud.setAttribute("aria-label", s.text);
    cloud.title = s.text;
    ava.textContent = (K.nameOf(s.guest ? "guest" : s.email) || initial()).charAt(0).toUpperCase();
    acct.lastChild.textContent = K.nameOf(s.guest ? "guest" : s.email) || "Account";
    ava.classList.toggle("ok", s.kind === "ok");
    cloud.onclick = function () {
      if (s.kind === "away" && !s.offline) connectNow();
      else nav("settings");
    };
    var t = "",
      b = null;
    if (s.guest) {
      t = "Guest login with sample records. Nothing here goes to Google Drive.";
      b = btn(
        "Log out",
        "log-out",
        function () {
          logoutSheet();
        },
        "small"
      );
    } else if (s.kind === "away") {
      t = s.offline
        ? "You are offline. New entries are kept on this device and go to Drive when you are back online."
        : "Google Drive needs one tap to reconnect." +
          (s.waiting
            ? " " + s.waiting + (s.waiting === 1 ? " entry is" : " entries are") + " waiting to be saved."
            : " Until then, new entries stay on this device.");
      b = s.offline
        ? null
        : btn(
            "Reconnect",
            "cloud",
            function () {
              connectNow();
            },
            "small dark"
          );
    } else if (s.kind === "bad") {
      t = s.noFile ? noFileText(s) : s.problem;
      b = /Log in again/.test(t)
        ? btn(
            "Log in",
            "log-in",
            function () {
              connectNow();
            },
            "small dark"
          )
        : btn(
            "Try again",
            "refresh-cw",
            function () {
              Y.syncNow();
            },
            "small"
          );
    }
    var alt =
      b && s.kind === "away" && Y.homeApp() && !s.offline
        ? h("a", { class: "link", href: Y.chromePage(), target: "_blank", rel: "noopener" }, "Or through Chrome")
        : null;
    dbar.hidden = !t;
    dbar.classList.toggle("sample", !!s.guest);
    dbar.replaceChildren(ic(s.guest ? "eye" : "cloud-off"), h("span", null, t, alt ? " " : null, alt), b || "");
  }

  /* PDF copies for Google Drive */
  function makePdf(key) {
    var p = key.split("/"),
      r = PAPER[p[0]] && byId(S[p[0]], p[1]);
    if (r) return pdfOf(p[0], r);
    if (p[1] === "inflow")
      return {
        dir: "Reports",
        name: safeName("Cash inflow " + dmy(p[2]) + " to " + dmy(p[3])) + ".pdf",
        blob: pdfInflow(p[2], p[3]).d.output("blob")
      };
    if (p[1] === "gst")
      return { dir: "Reports", name: "GST summary " + p[2] + ".pdf", blob: pdfGst(p[2], byId(S.itc, p[2]) || {}).d.output("blob") };
    return null;
  }
  function start() {
    var Y = window.JF_SYNC;
    if (!Y || !window.jspdf) {
      $("#login").replaceChildren(
        h("div", { class: "empty" }, "The app did not load fully. Check your internet and reload this page.")
      );
      endSplash();
      return;
    }
    db = Y.db;
    dl = { save: Y.save };
    Y.setPdfMaker(makePdf);
    Y.setBookMaker(function () {
      return xlsx(allRecords());
    });
    COLS.forEach(function (n) {
      db.collection(n).onSnapshot(function (snap) {
        S[n] = snap.docs.map(function (x) {
          var o = x.data();
          o.id = x.id;
          return o;
        });
        ready[n] = true;
        resetMoney();
        refreshSoon();
      });
    });
    [
      ["mails", "mails"],
      ["texts", "texts"],
      ["letterhead", "head"],
      ["docs", "docs"],
      ["sign", "sign"],
      ["desk", "desk"],
      ["desk9", "desk9"]
    ].forEach(function (x) {
      db.doc("settings/" + x[0]).onSnapshot(function (snap) {
        S[x[1]] = snap.exists ? snap.data() : {};
        refreshSoon();
      });
    });
    db.doc("settings/business").onSnapshot(function (snap) {
      S.settings = snap.exists ? snap.data() : {};
      ready.settings = true;
      resetMoney();
      refreshSoon();
    });
    if (Y.firstTime()) {
      var first = guestRecords();
      db.batch(first);
      db.batch(K.sample9(first));
      Y.noteFrom();
    }
    Y.onChange(function () {
      checkLogin();
      if (!LOGIN) return;
      paintDrive();
      K.paintOn();
      var s = Y.state();
      if (s.kind === "ok" && s.owner && s.folder && ready.reminders) Y.backfill(pdfKeys());
    });
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    checkLogin();
    endSplash();
  }
  /* ===== NEW IN VERSION 9: the parts in files of their own =====
     desk-tools.js, desk-pages.js, desk-people.js, desk-shell.js, desk-read.js. Each gets K: what they use of this file. */
  var K = {
    $: $,
    CATS: CATS,
    COPIES: COPIES,
    CW: CW,
    DOCNAME: DOCNAME,
    MODES: MODES,
    MX: MX,
    PAPER: PAPER,
    PHONE: PHONE,
    S: S,
    VS: VS,
    addDays: addDays,
    addM: addM,
    addMonths: addMonths,
    amcSheet: amcSheet,
    area: area,
    backupSheet: backupSheet,
    bar: bar,
    bare: bare,
    biz: biz,
    blankItem: blankItem,
    btn: btn,
    byDate: byDate,
    byId: byId,
    byName: byName,
    calcInv: calcInv,
    challanSheet: challanSheet,
    chipRow: chipRow,
    cleanLines: cleanLines,
    clone: clone,
    closeSheet: closeSheet,
    combo: combo,
    countSheet: countSheet,
    creditSheet: creditSheet,
    current: function () {
      return current;
    },
    custKey: custKey,
    custList: custList,
    customerSheet: customerSheet,
    get db() {
      return db;
    },
    delBtn: delBtn,
    diffDays: diffDays,
    get dl() {
      return dl;
    },
    dmy: dmy,
    docMore: docMore,
    everyCustomer: everyCustomer,
    ewaySheet: ewaySheet,
    expenseSheet: expenseSheet,
    fileKind: fileKind,
    fill: fill,
    filterItems: filterItems,
    findItem: findItem,
    flatLines: flatLines,
    fld: fld,
    flow: flow,
    fmtDate: fmtDate,
    followUps: followUps,
    footers: footers,
    forStock: forStock,
    fyOf: fyOf,
    goodsKey: goodsKey,
    grandOf: grandOf,
    h: h,
    hasPrice: hasPrice,
    hasSign: hasSign,
    ic: ic,
    iconBtn: iconBtn,
    importItems: importItems,
    importLeads: importLeads,
    importPayments: importPayments,
    inp: inp,
    invoiceSheet: invoiceSheet,
    isBill: isBill,
    isOpen: isOpen,
    iso: iso,
    itemIndex: itemIndex,
    itemOp: itemOp,
    itemSheet: itemSheet,
    labelCell: labelCell,
    leadSheet: leadSheet,
    letterSheet: letterSheet,
    letterhead: letterhead,
    lh: lh,
    lineAmt: lineAmt,
    lineBtn: lineBtn,
    lineEditor: lineEditor,
    longDate: longDate,
    m2: m2,
    madeFrom: madeFrom,
    mailSheet: mailSheet,
    markDirty: markDirty,
    monL: monL,
    monS: monS,
    money: money,
    mouSheet: mouSheet,
    msgSheet: msgSheet,
    nav: nav,
    need: need,
    newCredit: newCredit,
    newEway: newEway,
    newId: newId,
    newPdf: newPdf,
    nextFor: nextFor,
    nextNo: nextNo,
    now: now,
    num: num,
    oldFilesNew: oldFilesNew,
    once: once,
    openSheet: openSheet,
    over: over,
    paged: paged,
    pager: pager,
    paperOut: paperOut,
    para: para,
    parse: parse,
    payInfo: payInfo,
    paySheet: paySheet,
    pdfInvoice: pdfInvoice,
    pdfReader: pdfReader,
    pdfRows: pdfRows,
    pendingBills: pendingBills,
    pickItems: pickItems,
    pill: pill,
    profitData: profitData,
    prog: prog,
    purInfo: purInfo,
    purchaseSheet: purchaseSheet,
    putSign: putSign,
    qtyT: qtyT,
    r2: r2,
    readBook: readBook,
    readOld: readOld,
    readPaper: readPaper,
    readText: readText,
    receiptsOf: receiptsOf,
    refresh: refreshCur,
    refundSheet: refundSheet,
    rel: rel,
    remindSheet: remindSheet,
    reportSheet: reportSheet,
    rupeeWords: rupeeWords,
    sameItem: sameItem,
    saveBtn: saveBtn,
    searchSheet: searchSheet,
    secHead: secHead,
    seg: seg,
    sel: sel,
    sendBtns: sendBtns,
    sentSheet: sentSheet,
    shareSheet: shareSheet,
    shareSheet9: shareSheet9,
    sheetRowsOf: sheetRowsOf,
    short: short,
    stamp: stamp,
    stockData: stockData,
    stockOf: stockOf,
    stockSheet: stockSheet,
    strip: strip,
    sums: sums,
    supplierPay: supplierPay,
    table: table,
    takeBtn: takeBtn,
    textsSheet: textsSheet,
    thisMonth: thisMonth,
    toPay: toPay,
    toast: toast,
    today: today,
    top1: top1,
    txt: txt,
    typed: typed,
    unzip: unzip,
    usualTerms: usualTerms,
    valCell: valCell,
    views: views,
    visitSheet: visitSheet,
    warrantySheet: warrantySheet,
    whatItems: whatItems,
    who: who,
    wrap: wrap,
    write: write,
    xdate: xdate,
    xgrid: xgrid,
    xhigh: xhigh,
    xlsInvoice: xlsInvoice,
    xlsx: xlsx,
    pages9: {}
  };
  (window.JF_PARTS || []).forEach(function (p) {
    p(K);
  });
  views.home = K.homeView9();
  views.files = filesView();
  start();
})();

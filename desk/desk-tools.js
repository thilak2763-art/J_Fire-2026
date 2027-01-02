/* ==========================================================
   DESK TOOLS, new in version 9
   Every tool that version 8 did not have, and the list of all tools.

   A tool of version 8 has a view: the page that shows it, and add: what New does.
   A new tool has
     f         the boxes of its form: [key, label, kind, {need, o, d, h}]
                 need: has to be filled in, o: the choices, d: what stands there first, h: a short hint
                 kinds: text area num money date time pick yesno customer supplier person item place ref lines parts rows
     stages    the steps a record goes through, or stage() when the app works the step out
     to        what it can be turned into, with one tap
     acts      what else can be done with it, run does it
     doc       the title of its paper, mark the letters of its number
     more      records that are saved together with it, such as a stock move
   All new records stand in one list of the data file, called work. Each one says which tool it belongs to.
   Money is in rupees, as everywhere in J Fire Desk.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, fld = K.fld, inp = K.inp, area = K.area, sel = K.sel, pill = K.pill,
    num = K.num, r2 = K.r2, money = K.money, iso = K.iso, parse = K.parse, fmtDate = K.fmtDate, toast = K.toast,
    T = (K.T9 = { list: [], groups: [], by: {} });

  /* ---------- 1. SMALL HELPERS ---------- */
  var day = function () { return iso(K.today()); };
  var plus = function (n) { return iso(K.addDays(K.today(), n)); };
  var W = (T.rows = function (id) {
    return K.once("w:" + id, function () { return S.work.filter(function (r) { return r.tool === id; }); });
  });
  var get = (T.get = function (id, rid) { return K.byId(W(id), rid); });
  var until = function (d) { return d ? K.diffDays(parse(d), K.today()) : 9999; };
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many || one + "s"); }
  T.plural = plural;
  T.day = day; T.plus = plus; T.until = until;
  var person = (T.person = function (id) { var p = get("staff", id); return p ? p.name : ""; });
  var place = function (id) { var p = id && get("places", id); return p ? p.name : "Main store"; };
  var itemName = function (r) { var i = K.byId(S.items, r.itemId); return i ? i.name : r.itemName || ""; };
  T.who = function (r) { return r.custName || r.supplier || (r.person ? person(r.person) : "") || ""; };
  T.title = function (t, r) { return (t.title && t.title(r)) || T.who(r) || r.name || r.no || t.one; };
  T.amount = function (t, r) {
    if (t.amount) return t.amount(r);
    return r.lines ? K.sums(paperOf(r)).grand : num(r.amount) || null;
  };
  T.stage = function (t, r) { return t.stage ? t.stage(r) : r.stage || ""; };
  T.sub = function (t, r) { return [r.no, r.date ? fmtDate(r.date) : "", t.sub ? t.sub(r) : ""].filter(Boolean).join(", "); };
  var LOOK = {
    ok: /^(Paid|Done|Approved|Accepted|Received|Delivered|Cleared|Passed|Solved|Active|Joined|Invoiced|Billed|Ready|In use|Returned|Signed|Won)$/,
    warn: /^(Waiting|Open|Sent|New|Packed|On the way|Planned|In progress|Due soon|Part paid|Deposited|Interview|Booked|Out|Running|To do|On hold|Quoted|Talking)$/,
    bad: /^(Late|Failed|Refused|Expired|Bounced)$/
  };
  T.pill = function (s) { return s ? pill(s, LOOK.ok.test(s) ? "ok" : LOOK.warn.test(s) ? "warn" : LOOK.bad.test(s) ? "bad" : "") : null; };
  var MODES = ["Bank transfer", "UPI", "Cash", "Cheque", "Card"];
  /* a record of a tool in the shape of a paper of version 8, so that sums, PDF and Excel are the same */
  function paperOf(r) {
    var t = T.by[r.tool], P = { docType: t.doc || t.one.toUpperCase(), no: r.no, date: r.date, items: r.lines || r.parts || [], layout: r.layout || "", rates: r.rates || "", heading: r.heading || "", notes: r.note || "", tc: "", gstMode: "Auto", esign: r.esign, seal: r.seal };
    if (r.supplier !== undefined) Object.assign(P, { custName: r.supplier, custAddress: r.address, custGstin: r.gstin, custPhone: r.phone });
    else Object.assign(P, { custName: r.custName, custAddress: r.custAddress, custGstin: r.custGstin, custPhone: r.custPhone });
    P.paper = { nm: t.short || t.one, to: r.supplier !== undefined ? "TO (SUPPLIER)" : r.person ? "FOR" : "TO (CUSTOMER)", facts: (t.facts ? t.facts(r) : []).filter(function (x) { return x[1]; }), noBank: r.supplier !== undefined, unpriced: !r.lines, words: t.words ? t.words(r).filter(Boolean) : null, table: t.table ? t.table(r) : null, both: t.both };
    if (r.person && !P.custName) { var e = get("staff", r.person) || {}; P.custName = e.name || ""; P.custAddress = [e.work, e.team].filter(Boolean).join(", "); }
    return P;
  }
  T.paperOf = paperOf;

  /* ---------- 2. SAVING ---------- */
  /* rec: with or without an id. ops: other records that belong to it */
  T.save = async function (rec, ops, msg) {
    var id = rec.id || K.newId("work"), t = T.by[rec.tool], d = K.bare(rec);
    if (!d.created) d.created = K.stamp();
    var ok = await K.write(function () { return K.db.batch([{ path: "work/" + id, d: d }].concat(ops || [])); }, msg || t.one + (rec.no ? " " + rec.no : "") + " saved");
    if (ok && t.doc) window.JF_SYNC.queuePdf("work/" + id);
    return ok ? Object.assign({ id: id }, d) : null;
  };
  T.next = function (t) { return K.nextNo(W(t.id), "no", (t.mark || "N") + "/1"); };
  /* a link from one record to another, kept on the new one. c: the list it stands in */
  function linkOf(t, r) { return { c: "work", id: r.id, t: (t.one + " " + (r.no || "")).trim() }; }
  /* everything that was made from this record */
  T.made = function (id) {
    var out = [];
    S.work.forEach(function (r) { if (r.from && r.from.id === id) out.push([T.by[r.tool].icon, T.by[r.tool].one + " " + (r.no || ""), T.stage(T.by[r.tool], r), function () { T.open(r); }]); });
    ["invoices", "challans", "purchases", "visits", "expenses", "receipts", "warranties", "amc"].forEach(function (c) {
      S[c].forEach(function (r) { if (r.from9 && r.from9.id === id) out.push(["file-text", K.label9(c, r), "", function () { K.openRec(c + "/" + r.id); }]); });
    });
    return out;
  };
  /* opens a form of version 8, already filled in. When it is saved, both are linked and the step of the first one changes. */
  function hand(t, r, stage) {
    return function (c, id) {
      var ops = [], n = K.byId(S[c], id);
      if (n) ops.push({ path: c + "/" + id, d: K.bare(n, { from9: linkOf(t, r) }) });
      var now = K.byId(S.work, r.id);
      if (now && stage && now.stage !== stage) ops.push({ path: "work/" + r.id, d: K.bare(now, { stage: stage }) });
      if (ops.length) K.db.batch(ops);
    };
  }
  var cust = function (r) { return { custName: r.custName || "", custAddress: r.custAddress || "", custGstin: r.custGstin || "", custPhone: r.custPhone || "", custEmail: r.custEmail || "" }; };
  T.start = {
    invoices: function (t, r, stage, x, then) {
      K.invoiceSheet(null, { start: Object.assign(cust(r), { docType: (x && x.type) || "TAX INVOICE", items: K.clone(r.lines || (x && x.lines) || []), rates: r.rates || undefined, heading: r.heading || "", po: r.ref || "" }), saved: function (id) { hand(t, r, stage)("invoices", id); if (then) then(id); } });
    },
    quotes: function (t, r, stage) { T.start.invoices(t, r, stage, { type: "QUOTATION" }); },
    proforma: function (t, r, stage) { T.start.invoices(t, r, stage, { type: "PROFORMA INVOICE" }); },
    challans: function (t, r, stage) { K.challanSheet(null, { start: Object.assign(cust(r), { items: K.clone(K.flatLines(r.lines || r.parts || [])) }), saved: function (id) { hand(t, r, stage)("challans", id); } }); },
    purchases: function (t, r, stage) { K.purchaseSheet({ supplier: r.supplier, gstin: r.gstin || "", phone: r.phone || "", gstMode: "Auto", items: K.clone(r.lines || r.parts || []) }, { copy: true, saved: function (id) { hand(t, r, stage)("purchases", id); } }); },
    visits: function (t, r, stage) { K.visitSheet(null, { start: { custName: r.custName || "", phone: r.custPhone || "", site: r.custAddress || "", status: "Planned", date: plus(1), work: r.need || r.name || r.what || "" }, saved: function (id) { hand(t, r, stage)("visits", id); } }); },
    warranty: function (t, r, stage) { K.warrantySheet(null); }
  };

  /* ---------- 3. THE LIST OF ALL TOOLS ---------- */
  function group(title, icon, list) {
    T.groups.push({ title: title, icon: icon, ids: list.map(function (t) { return t.id; }) });
    list.forEach(function (t) { t.group = title; T.list.push(t); T.by[t.id] = t; });
  }
  var CUSTOMER = ["custName", "Customer", "customer", { need: 1 }], SUPPLIER = ["supplier", "Supplier", "supplier", { need: 1 }],
    PERSON = ["person", "Person", "person", { need: 1 }], DATE = ["date", "Date", "date", { d: 0 }], NOTE = ["note", "Note", "area"],
    LINES = ["lines", "Items", "lines", { need: 1 }], PROJECT = ["project", "Project", "ref", { o: "projects" }];
  var add = function (type) { return function () { K.invoiceSheet(null, { type: type }); }; };
  /* money that leaves the bank for a tool is written down as an expense of version 8, so Profit and the books know it */
  function spend(r, t, cat, amount, to, note) {
    return { path: "expenses/" + K.newId("expenses"), d: { date: day(), amount: r2(amount), cat: cat, to: to, mode: "Bank transfer", note: note, by: K.who(), created: K.stamp(), from9: linkOf(t, r) } };
  }

  group("Sales", "trending-up", [
    { id: "leads", name: "Enquiries", one: "Enquiry", icon: "phone-incoming", hint: "Everyone who asked, and who to call back", view: "leads", add: function () { K.leadSheet(null); }, n: function () { return S.leads.filter(K.isOpen).length; } },
    { id: "quotes", name: "Quotations", one: "Quotation", icon: "file-pen-line", hint: "Offers you sent. One tap makes the invoice", view: "quotes", add: add("QUOTATION") },
    {
      id: "orders", name: "Sales orders", one: "Sales order", short: "Order", icon: "clipboard-check", mark: "SO", doc: "SALES ORDER", hint: "Work that is agreed and has to go out",
      f: [CUSTOMER, DATE, ["due", "Deliver by", "date", { d: 7 }], ["ref", "Customer's order number", "text"], PROJECT, LINES, NOTE], two: true,
      stages: ["Open", "Packed", "Delivered", "Invoiced", "Cancelled"],
      sub: function (r) { return "deliver by " + fmtDate(r.due); },
      to: { challans: ["Delivery challan", "Delivered"], invoices: ["Make the invoice", "Invoiced"] },
      facts: function (r) { return [["Deliver by", K.dmy(r.due)], ["Your order", r.ref]]; }
    },
    { id: "proforma", name: "Proforma invoices", one: "Proforma invoice", icon: "file-clock", hint: "The bill to show before the real one", view: "proforma", add: add("PROFORMA INVOICE") },
    { id: "bills", name: "Invoices", one: "Invoice", icon: "receipt-indian-rupee", hint: "GST invoices and bills of supply", view: "bills", add: add("TAX INVOICE") },
    { id: "counter", name: "Counter sale", one: "Counter sale", icon: "calculator", hint: "Tap the items, take the money, done", page: true },
    { id: "receipts", name: "Payments received", one: "Payment", icon: "hand-coins", hint: "Money that came in, and tax the customer cut", view: "receipts", add: function () { K.paySheet(); } },
    { id: "collect", name: "Money to collect", one: "Reminder", icon: "badge-indian-rupee", hint: "Who has not paid, how late, and the words to send", page: true, n: function () { return K.pendingBills().length; } },
    { id: "advances", name: "Advances", one: "Advance", icon: "piggy-bank", hint: "Money before the bill. It moves to the invoice you make", page: true },
    { id: "credits", name: "Credit notes", one: "Credit note", icon: "undo-2", hint: "Takes back all of an invoice, or a part", view: "credits", add: function () { K.newCredit(); } },
    { id: "challans", name: "Delivery challans", one: "Delivery challan", icon: "package-check", hint: "The paper that travels with the goods", view: "challans", add: function () { K.challanSheet(null); } },
    { id: "eway", name: "E-way challans", one: "E-way challan", icon: "truck", hint: "Transport details. The number itself comes from the government site", view: "eway", add: function () { K.newEway(); } },
    {
      id: "repeats", name: "Repeat invoices", one: "Repeat invoice", icon: "repeat", hint: "Rent, contracts and monthly supply, billed on the day",
      f: [CUSTOMER, ["every", "Every", "pick", { o: ["1 month", "3 months", "6 months", "12 months"] }], ["next", "Next bill on", "date", { d: 0, need: 1 }], LINES, NOTE], two: true,
      stages: ["Active", "On hold", "Ended"],
      sub: function (r) { return "every " + String(r.every).replace(/^1 /, "") + ", next on " + fmtDate(r.next); },
      acts: function (r) { return r.stage === "Active" ? [["bill", "Make this bill now", "receipt-text"]] : []; },
      run: { bill: function (r, t) {
        T.start.invoices(t, r, "", null, function () { var n = get("repeats", r.id); if (n) T.save(Object.assign({}, n, { next: iso(K.addMonths(parse(n.next), parseInt(n.every, 10))) }), [], "Next bill on " + fmtDate(iso(K.addMonths(parse(n.next), parseInt(n.every, 10))))); });
      } }
    },
    {
      id: "online", name: "Online orders", one: "Online order", short: "Order", icon: "smartphone", mark: "WEB", hint: "Orders from the website, WhatsApp or a marketplace. You type them in",
      f: [CUSTOMER, DATE, ["channel", "Came through", "pick", { o: ["Own website", "WhatsApp", "IndiaMART", "Instagram", "Amazon", "Flipkart", "Other"] }], ["ref", "Order number there", "text"], ["track", "Courier and tracking number", "text"], LINES],
      stages: ["New", "Packed", "On the way", "Delivered", "Returned"],
      sub: function (r) { return r.channel; },
      to: { invoices: ["Make the invoice", "Packed"], challans: ["Delivery challan", "On the way"] }
    },
    { id: "customers", name: "Customers", one: "Customer", icon: "users", hint: "Everyone you sell to, with their account", view: "customers", add: function () { K.customerSheet(null); } },
    {
      id: "prices", name: "Special prices", one: "Special price", icon: "tag", hint: "A price only for one customer. It fills in by itself on new papers",
      f: [CUSTOMER, ["itemId", "Item", "item", { need: 1 }], ["amount", "Their price, before GST", "money", { need: 1 }], ["until", "Until", "date"]],
      sub: function (r) { return itemName(r) + (r.until ? ", until " + fmtDate(r.until) : ""); }
    },
    {
      id: "campaigns", name: "Marketing", one: "Campaign", icon: "megaphone", hint: "What you ran, what it cost and what came back",
      f: [["name", "Name", "text", { need: 1 }], ["channel", "Where", "pick", { o: ["WhatsApp", "Mail", "Instagram", "Google ads", "Newspaper", "Exhibition", "Calls"] }], DATE, ["until", "Until", "date"], ["amount", "Budget", "money"], ["spent", "Spent so far", "money"], ["leads", "Enquiries that came", "num"], NOTE],
      stages: ["Planned", "Running", "Done"], title: function (r) { return r.name; },
      sub: function (r) { return r.channel + (num(r.leads) ? ", " + plural(num(r.leads), "enquiry", "enquiries") : ""); }
    },
    {
      id: "commission", name: "Commission", one: "Commission", icon: "badge-percent", hint: "What a seller or partner earns on a bill",
      f: [["name", "Who earns it", "text", { need: 1 }], ["bill", "On invoice", "bill", { need: 1 }], ["rate", "Percent", "num", { d: 2, need: 1 }], DATE], fixed: true, stages: ["Waiting", "Paid"],
      title: function (r) { return r.name; },
      ready: function (r) { var i = K.byId(S.invoices, r.bill); r.billNo = i ? i.no : r.billNo || ""; r.amount = i ? r2(K.netOf(i) * num(r.rate) / 100) : num(r.amount); },
      sub: function (r) { return num(r.rate) + "% of " + (r.billNo || "an invoice"); },
      acts: function (r) { return r.stage === "Paid" ? [] : [["pay", "Paid from the bank", "banknote"]]; },
      run: { pay: function (r, t) { return T.save(Object.assign({}, r, { stage: "Paid" }), [spend(r, t, "Commission", r.amount, r.name, "Commission on " + r.billNo)], "Commission written down as paid"); } }
    }
  ]);

  group("Buying", "shopping-cart", [
    {
      id: "suppliers", name: "Suppliers", one: "Supplier", icon: "factory", hint: "Everyone you buy from, with what is still to pay", page: false,
      f: [["name", "Name", "text", { need: 1 }], ["phone", "Phone", "text"], ["wa", "WhatsApp, if it is another number", "text"], ["email", "Email", "text"], ["address", "Address", "area"], ["gstin", "GST number", "text"], ["small", "Registered small business", "yesno", { h: "Pay them within 45 days" }], NOTE],
      title: function (r) { return r.name; }, sub: function (r) { return [r.phone, r.small === "Yes" ? "small business" : "", T.owed(r.name) ? "to pay" : ""].filter(Boolean).join(", "); },
      amount: function (r) { return T.owed(r.name) || null; },
      extra: function () { return T.typedSuppliers(); },
      to: { rfq: ["Ask for a price", ""], po: ["Purchase order", ""], purchases: ["Enter a bill", ""] },
      give: function (r) { return { supplier: r.name, gstin: r.gstin, phone: r.phone, address: r.address, email: r.email }; }
    },
    {
      id: "rfq", name: "Price requests", one: "Price request", short: "Request", icon: "message-circle-question-mark", mark: "RQ", doc: "REQUEST FOR PRICES", hint: "Ask suppliers, note their answers, order from the best",
      f: [SUPPLIER, DATE, ["due", "Answer by", "date", { d: 5 }], ["parts", "What you need", "parts", { need: 1 }], ["offer", "Their price for all of it", "money"], NOTE],
      stages: ["Sent", "Received", "Accepted", "Refused"], amount: function (r) { return num(r.offer) || null; },
      sub: function (r) { return K.whatItems(r.parts); }, to: { po: ["Make the order", "Accepted"] },
      facts: function (r) { return [["Answer by", K.dmy(r.due)]]; }
    },
    {
      id: "po", name: "Purchase orders", one: "Purchase order", short: "Order", icon: "clipboard-list", mark: "PO", doc: "PURCHASE ORDER", hint: "What you ordered and what has still to come",
      f: [SUPPLIER, DATE, ["due", "Needed by", "date", { d: 7 }], ["lines", "Items", "lines", { need: 1, buy: 1 }], NOTE], stages: ["Waiting", "Approved", "Received", "Cancelled"],
      sub: function (r) { return "needed by " + fmtDate(r.due); }, to: { purchases: ["Goods came: enter the bill", "Received"] },
      facts: function (r) { return [["Needed by", K.dmy(r.due)]]; }
    },
    { id: "purchases", name: "Purchase bills", one: "Purchase", icon: "shopping-bag", hint: "Bills for goods. Stock and GST credit go up by themselves", view: "purchases", add: function () { K.purchaseSheet(null); }, n: function () { return K.toPay().length; } },
    { id: "paid", name: "Payments made", one: "Payment to a supplier", icon: "banknote-arrow-up", hint: "What went out to suppliers, and what is open", page: true },
    {
      id: "returns", name: "Returns to suppliers", one: "Return", icon: "package-x", mark: "DN", doc: "DEBIT NOTE", hint: "Goods you sent back, taken off the bill and out of the stock",
      f: [["purchase", "Which bill", "purchase", { need: 1 }], DATE, ["lines", "What goes back", "lines", { need: 1, buy: 1 }], ["why", "Why", "text"]], noEdit: true,
      sub: function (r) { return "from bill " + (r.billNo || "") + (r.why ? ", " + r.why : ""); },
      facts: function (r) { return [["Against your bill", r.billNo], ["Why", r.why]]; },
      ready: function (r) { var p = K.byId(S.purchases, r.purchase); if (p) Object.assign(r, { supplier: p.supplier, gstin: p.gstin || "", phone: p.phone || "", address: p.address || "", billNo: p.no || "" }); },
      check: function (r) { var p = K.byId(S.purchases, r.purchase); if (!p) return "Choose the bill"; var g = K.sums(paperOf(r)).grand; if (g > K.purInfo(p).left + 1) return "This is more than what is open on the bill (" + money(K.purInfo(p).left) + "). Ask the supplier for the money, and write it down when it comes."; },
      more: function (r, id) {
        var p = K.byId(S.purchases, r.purchase), g = K.sums(paperOf(r)).grand;
        return [{ path: "purchases/" + p.id, d: K.bare(p, { pays: (p.pays || []).concat({ date: r.date, amount: g, mode: "Goods returned", note: r.no, by: K.who(), at: K.stamp(), ret: id, taxable: K.sums(paperOf(r)).taxable }) }) }]
          .concat(r.lines.filter(function (l) { return !l.sec && K.forStock(K.itemIndex().of(l)); }).map(function (l) { var i = K.itemIndex().of(l); return { path: "stockmoves/" + K.newId("stockmoves"), d: { itemId: i.id, name: i.name, kind: "less", qty: num(l.qty), date: r.date, why: "Sent back to " + p.supplier + ", " + r.no, by: K.who(), created: K.stamp(), from9: { c: "work", id: id, t: "Return " + r.no } } }; }));
      },
      undo: function (r) {
        var p = K.byId(S.purchases, r.purchase), ops = [];
        if (p) ops.push({ path: "purchases/" + p.id, d: K.bare(p, { pays: (p.pays || []).filter(function (x) { return x.ret !== r.id; }) }) });
        S.stockmoves.forEach(function (m) { if (m.from9 && m.from9.id === r.id) ops.push({ path: "stockmoves/" + m.id, x: true }); });
        return ops;
      }
    }
  ]);

  /* stock in other places: what was moved there, less what was moved away. The main store has the rest. */
  T.at = function (itemId, pl) {
    return W("transfers").reduce(function (n, r) { return r.itemId !== itemId ? n : r2(n + (r.toPlace === pl ? num(r.qty) : 0) - (r.fromPlace === pl ? num(r.qty) : 0)); }, 0);
  };
  function mainStock(i) { var x = K.stockOf(i); return x && x.known ? r2(x.qty - W("places").reduce(function (n, p) { return n + T.at(i.id, p.id); }, 0)) : null; }
  group("Stock and making", "boxes", [
    { id: "items", name: "Items and prices", one: "Item", icon: "tags", hint: "Equipment, spares and services with their prices", view: "items", add: function () { K.itemSheet(null); } },
    { id: "stock", name: "Stock and counting", one: "Count", icon: "boxes", hint: "What is on the shelf, and counting it", view: "stock", add: function () { K.countSheet(); }, n: function () { return K.stockData().low.length; } },
    {
      id: "places", name: "Stores and godowns", one: "Place", icon: "warehouse", hint: "Where stock stands besides the main store",
      f: [["name", "Name", "text", { need: 1 }], ["kind", "Kind", "pick", { o: ["Godown", "Shop", "Vehicle", "At a customer", "Work site"] }], ["address", "Address", "area"], ["person", "Who looks after it", "person"]],
      title: function (r) { return r.name; },
      sub: function (r) { var l = S.items.map(function (i) { return [T.at(i.id, r.id), i.name]; }).filter(function (x) { return x[0]; }); return r.kind + ", " + (l.length ? l.slice(0, 4).map(function (x) { return x[0] + " x " + x[1]; }).join(", ") : "empty"); }
    },
    {
      id: "transfers", name: "Stock moved", one: "Stock move", icon: "arrow-left-right", mark: "TR", doc: "STOCK TRANSFER NOTE", hint: "From one place to another",
      f: [["itemId", "Item", "item", { need: 1, goods: 1 }], ["qty", "How many", "num", { need: 1 }], ["fromPlace", "From", "place"], ["toPlace", "To", "place"], DATE, NOTE], noEdit: true,
      title: function (r) { return num(r.qty) + " x " + itemName(r); }, sub: function (r) { return place(r.fromPlace) + " to " + place(r.toPlace); },
      check: function (r) {
        if ((r.fromPlace || "") === (r.toPlace || "")) return "Choose two different places";
        var i = K.byId(S.items, r.itemId), have = r.fromPlace ? T.at(r.itemId, r.fromPlace) : mainStock(i);
        if (have != null && num(r.qty) > have) return "Only " + have + " in " + place(r.fromPlace);
      },
      facts: function (r) { return [["From", place(r.fromPlace)], ["To", place(r.toPlace)]]; },
      table: function (r) { return [["Item", "Quantity"], [[itemName(r), String(num(r.qty))]]]; }
    },
    {
      id: "batches", name: "Batches and serial numbers", one: "Batch", icon: "barcode", hint: "Expiry dates and serial numbers, such as cylinder numbers",
      f: [["itemId", "Item", "item", { need: 1, goods: 1 }], ["name", "Batch or serial number", "text", { need: 1 }], ["qty", "How many", "num"], ["made", "Made on", "date"], ["until", "Use or test before", "date"], ["where", "Where it is", "text"]],
      title: function (r) { return itemName(r); }, stage: function (r) { var n = until(r.until); return n < 0 ? "Expired" : n <= 60 ? "Due soon" : "In use"; }, filters: ["In use", "Due soon", "Expired"],
      sub: function (r) { return r.name + (num(r.qty) ? ", " + num(r.qty) + " left" : "") + (r.until ? ", until " + fmtDate(r.until) : ""); }
    },
    {
      id: "boms", name: "Parts lists", one: "Parts list", icon: "network", hint: "What goes into one product you put together",
      f: [["itemId", "Product you make", "item", { need: 1, goods: 1 }], ["makes", "This list makes how many", "num", { d: 1, need: 1 }], ["parts", "Parts", "parts", { need: 1 }], ["work", "Making cost (wages, power)", "money"]],
      title: function (r) { return itemName(r); }, sub: function (r) { return K.whatItems(r.parts); },
      amount: function (r) { return r2((r.parts || []).reduce(function (n, l) { var i = K.itemIndex().of(l), x = i && K.stockOf(i); return n + num(l.qty) * (x ? x.cost : 0); }, num(r.work))) || null; },
      to: { production: ["Make some", ""] }, give: function (r) { return { bom: r.id }; }
    },
    {
      id: "production", name: "Production", one: "Production order", short: "Order", icon: "hammer", mark: "MO", doc: "PRODUCTION ORDER", hint: "Parts go out of the stock, the finished product comes in",
      f: [["bom", "Product", "ref", { o: "boms", need: 1 }], ["qty", "How many", "num", { d: 1, need: 1 }], DATE, ["due", "Ready by", "date", { d: 5 }], ["person", "Who makes it", "person"], NOTE],
      stages: ["Planned", "Done"], fixed: true,
      title: function (r) { var b = get("boms", r.bom); return num(r.qty) + " x " + (b ? itemName(b) : "product"); },
      sub: function (r) { return r.stage === "Done" ? "made on " + fmtDate(r.done) : "ready by " + fmtDate(r.due); },
      acts: function (r) { return r.stage === "Done" ? [] : [["make", "It is made", "check"]]; },
      run: { make: function (r, t) {
        var b = get("boms", r.bom); if (!b) { toast("The parts list was deleted", true); return; }
        var part = num(r.qty) / (num(b.makes) || 1), ops = [], out = K.byId(S.items, b.itemId),
          mv = function (i, q, kind, why) { return { path: "stockmoves/" + K.newId("stockmoves"), d: { itemId: i.id, name: i.name, kind: kind, qty: r2(q), date: day(), why: why, by: K.who(), created: K.stamp(), from9: linkOf(t, r) } }; };
        b.parts.forEach(function (l) { var i = K.itemIndex().of(l); if (K.forStock(i)) ops.push(mv(i, num(l.qty) * part, "less", "Used for " + (r.no || "production"))); });
        if (out) ops.push(mv(out, num(r.qty), "add", "Made, " + (r.no || "production")));
        return T.save(Object.assign({}, r, { stage: "Done", done: day() }), ops, "Parts taken out, product added to the stock");
      } },
      to: { quality: ["Quality check", ""] }, give: function (r) { return { what: T.title(T.by.production, r) + ", " + r.no }; },
      undo: function (r) { return S.stockmoves.filter(function (m) { return m.from9 && m.from9.id === r.id; }).map(function (m) { return { path: "stockmoves/" + m.id, x: true }; }); },
      facts: function (r) { return [["Ready by", K.dmy(r.due)], ["Who makes it", person(r.person)]]; },
      table: function (r) { var b = get("boms", r.bom) || { parts: [], makes: 1 }; return [["Part for " + T.title(T.by.production, r), "Quantity"], b.parts.map(function (l) { return [l.desc, String(+((num(l.qty) * num(r.qty)) / (num(b.makes) || 1)).toFixed(3)) + (l.unit ? " " + l.unit : "")]; })]; }
    },
    {
      id: "quality", name: "Quality checks", one: "Quality check", short: "Report", icon: "badge-check", mark: "QC", doc: "INSPECTION REPORT", hint: "Goods that came in, and work before it is handed over",
      f: [["what", "What was checked", "text", { need: 1 }], ["points", "Points checked", "area", { h: "One on each line" }], ["bad", "How many failed", "num"], ["person", "Checked by", "person"], DATE, NOTE],
      stages: ["Waiting", "Passed", "Failed"], title: function (r) { return r.what; },
      facts: function (r) { return [["Result", r.stage], ["Failed", num(r.bad) ? String(num(r.bad)) : ""], ["Checked by", person(r.person)]]; },
      words: function (r) { return [r.what].concat(String(r.points || "").split("\n"), r.note || []); }
    }
  ]);

  group("Money", "indian-rupee", [
    { id: "cash", name: "Cash inflow", one: "Payment", icon: "banknote-arrow-down", hint: "Money received, month by month", view: "cash", add: function () { K.paySheet(); } },
    { id: "profit", name: "Profit", one: "Profit", icon: "chart-line", hint: "Sales less purchases and expenses", view: "profit" },
    { id: "expenses", name: "Expenses", one: "Expense", icon: "wallet", hint: "Rent, fuel, wages, everything you spend", view: "expenses", add: function () { K.expenseSheet(null); } },
    {
      id: "moves", name: "Cash and bank moves", one: "Money move", icon: "refresh-cw", hint: "Cash to bank, money the owner put in or took out",
      f: [["kind", "What happened", "pick", { o: ["Cash put into the bank", "Cash taken from the bank", "Owner put money in the bank", "Owner put in cash", "Owner took money from the bank", "Owner took cash", "Money in the bank at the start", "Cash at the start"] }], ["amount", "Amount", "money", { need: 1 }], DATE, NOTE],
      title: function (r) { return r.kind; }, sub: function (r) { return r.note || ""; }
    },
    { id: "bank", name: "Account checks", one: "Account check", icon: "landmark", hint: "Bank file, cash count, customers and suppliers: ours, theirs, difference", page: true },
    {
      id: "cheques", name: "Cheques", one: "Cheque", icon: "pen-line", hint: "Cheques you hold and cheques you gave",
      f: [["kind", "Kind", "pick", { o: ["Received", "Given"] }], ["name", "From or to", "text", { need: 1 }], ["number", "Cheque number", "text", { need: 1 }], ["amount", "Amount", "money", { need: 1 }], ["date", "Date on the cheque", "date", { d: 0 }], NOTE],
      stages: ["Waiting", "Deposited", "Cleared", "Bounced"], title: function (r) { return r.name; }, sub: function (r) { return r.kind + ", number " + r.number; }, tip: "This list is a reminder. Write the money down under Payments when the cheque is cleared."
    },
    {
      id: "assets", name: "Equipment and assets", one: "Asset", icon: "drill", hint: "Machines, computers, vehicles and their value now",
      f: [["name", "What it is", "text", { need: 1 }], ["cost", "What it cost", "money", { need: 1 }], ["rate", "Loses value a year, in percent", "num", { d: 15 }], ["date", "Bought on", "date", { d: 0 }], ["mode", "Paid by", "pick", { o: MODES.concat("We had it before") }], ["where", "Where it stands", "text"], ["person", "Who uses it", "person"], ["service", "Next maintenance on", "date"], ["every", "Maintenance every (months)", "num", { d: 6 }], NOTE],
      title: function (r) { return r.name; }, amount: function (r) { return T.worth(r); }, sub: function (r) { return "cost " + money(r.cost) + (r.where ? ", " + r.where : ""); },
      acts: function (r) { return r.service ? [["care", "Maintenance done", "wrench"]] : []; },
      run: { care: function (r) { var n = iso(K.addMonths(K.today(), num(r.every) || 6)); return T.save(Object.assign({}, r, { service: n }), [], "Next maintenance on " + fmtDate(n)); } }
    },
    {
      id: "loans", name: "Loans", one: "Loan", icon: "percent", hint: "What is left and the next instalment",
      f: [["name", "Bank or person", "text", { need: 1 }], ["amount", "Loan amount", "money", { need: 1 }], ["rate", "Interest a year, in percent", "num", { d: 12 }], ["months", "Months", "num", { d: 24, need: 1 }], ["date", "Taken on", "date", { d: 0 }]],
      title: function (r) { return r.name; }, amount: function (r) { return T.loan(r).left; },
      sub: function (r) { var x = T.loan(r); return x.left ? money(x.emi) + " on " + fmtDate(x.next) + ", " + x.done + " of " + num(r.months) + " paid" : "all paid"; },
      stage: function (r) { var x = T.loan(r); return !x.left ? "Paid" : until(x.next) < 0 ? "Late" : "Active"; }, filters: ["Active", "Late", "Paid"],
      acts: function (r) { return T.loan(r).left ? [["emi", "Paid one instalment", "banknote"]] : []; },
      run: { emi: function (r) { var x = T.loan(r); return T.save(Object.assign({}, r, { paid: (r.paid || []).concat({ date: day(), amount: x.pay, interest: x.interest }) }), [], "Instalment " + (x.done + 1) + " written down"); } }
    },
    { id: "budgets", name: "Budgets", one: "Budget", icon: "chart-pie", hint: "What you planned to spend and what you spent", page: true },
    { id: "vouchers", name: "Quick entry", one: "Entry", icon: "zap", hint: "Receipt, payment, contra and journal, one after the other", page: true },
    { id: "cashplan", name: "Cash plan", one: "Cash plan", icon: "calendar-range", hint: "Money coming in and going out in the next weeks", page: true }
  ]);
  /* the value of an asset today: it loses the same percentage of what is left, month by month */
  T.worth = function (r, on) {
    var m = Math.max(0, Math.floor(K.diffDays(on ? parse(on) : K.today(), parse(r.date || day())) / 30.44));
    return r2(num(r.cost) * Math.pow(1 - Math.min(100, num(r.rate)) / 100, m / 12));
  };
  T.loan = function (r) {
    var i = num(r.rate) / 1200, n = Math.max(1, num(r.months)), emi = Math.round(i ? (num(r.amount) * i) / (1 - Math.pow(1 + i, -n)) : num(r.amount) / n), left = num(r.amount), done = (r.paid || []).length;
    (r.paid || []).forEach(function (p) { left = r2(left - (num(p.amount) - num(p.interest))); });
    if (left < 1) left = 0;
    var interest = r2(left * i);
    return { emi: emi, left: left, done: done, interest: interest, pay: r2(Math.min(emi, left + interest)), next: iso(K.addMonths(parse(r.date || day()), done + 1)) };
  };

  group("Books and tax", "scroll-text", [
    { id: "books", name: "Account books", one: "Books", icon: "book-open", hint: "Day book, ledgers, trial balance, profit and loss, balance sheet", page: true },
    {
      id: "journal", name: "Journal entries", one: "Journal entry", icon: "notebook-pen", mark: "JV", hint: "For your accountant: any entry with two equal sides",
      f: [["name", "What it is for", "text", { need: 1 }], ["rows", "Accounts", "rows", { need: 1 }], DATE], title: function (r) { return r.name; },
      sub: function (r) { return (r.rows || []).map(function (x) { return x.acc; }).join(", "); }, amount: function (r) { return (r.rows || []).reduce(function (n, x) { return r2(n + num(x.dr)); }, 0); },
      check: function (r) { var a = 0, b = 0; (r.rows || []).forEach(function (x) { a = r2(a + num(x.dr)); b = r2(b + num(x.cr)); }); if (!a || a !== b) return "Both sides must be the same. Debit " + money(a) + ", credit " + money(b); }
    },
    { id: "gst", name: "GST", one: "GST", icon: "scale", hint: "What you charged, what you paid, what to set aside", view: "gst" },
    { id: "tally", name: "Tally", one: "File", icon: "file-code", hint: "Files that go to TallyPrime, and records that come from it", page: true },
    { id: "tds", name: "TDS", one: "TDS", icon: "shield-check", hint: "Tax customers cut from you, and tax you cut", page: true },
    { id: "check", name: "Accountant's check", one: "Check", icon: "search-check", hint: "Checks on the books and the numbers, done again each time", page: true }
  ]);

  group("People", "users", [
    {
      id: "staff", name: "Staff", one: "Person", icon: "id-card", hint: "Everyone who works here, their pay and papers",
      f: [["name", "Name", "text", { need: 1 }], ["work", "Work", "text", { need: 1 }], ["team", "Team", "pick", { o: ["Field", "Office", "Sales", "Workshop", "Accounts"] }], ["phone", "Phone", "text"], ["wa", "WhatsApp, if it is another number", "text"], ["date", "Joined on", "date", { d: 0 }], ["basic", "Basic pay a month", "money"], ["extra", "Allowances a month", "money"], ["pf", "Provident fund", "yesno"], ["esi", "Employees' State Insurance", "yesno", { h: "Only for pay up to ₹21,000 a month" }], ["cut", "Other cuts a month", "money", { h: "Professional tax or income tax. Ask your accountant" }]],
      stages: ["Active", "Left"], title: function (r) { return r.name; }, sub: function (r) { return r.work + ", " + r.team; }, amount: function (r) { return num(r.basic) + num(r.extra) || null; },
      to: { tasks: ["Give a task", ""], leave: ["Leave", ""] }, give: function (r) { return { person: r.id }; }
    },
    { id: "attendance", name: "Attendance", one: "Attendance", icon: "user-check", hint: "Tap who is here. Days away come off the salary", page: true },
    {
      id: "leave", name: "Leave", one: "Leave request", icon: "tree-palm", hint: "Requests and who is away",
      f: [PERSON, ["fromDay", "From", "date", { d: 1, need: 1 }], ["until", "Until", "date", { d: 1, need: 1 }], ["kind", "Kind", "pick", { o: ["Casual", "Sick", "Earned", "Without pay"] }], ["note", "Why", "text"]],
      stages: ["Waiting", "Approved", "Refused"], sub: function (r) { return r.kind + ", " + plural(K.diffDays(parse(r.until), parse(r.fromDay)) + 1, "day") + " from " + fmtDate(r.fromDay); },
      check: function (r) { if (r.until < r.fromDay) return "The last day is before the first one"; }
    },
    { id: "payroll", name: "Salary", one: "Payslip", icon: "banknote", mark: "PS", doc: "PAYSLIP", hint: "Pay, PF and ESI worked out from attendance, with payslips", noNew: true, f: [], noEdit: true,
      amount: function (r) { return r.net; }, stage: function (r) { return r.paidOn ? "Paid" : "Waiting"; }, filters: ["Waiting", "Paid"],
      sub: function (r) { return K.monL(r.month) + (num(r.away) ? ", " + r.away + " days away" : ""); },
      heads: [["Work out the salary of a month", "indian-rupee", function () { T.payMonth(); }]],
      acts: function (r) { return r.paidOn ? [] : [["pay", "Paid from the bank", "banknote"]]; },
      run: { pay: function (r, t) { return T.save(Object.assign({}, r, { paidOn: day() }), [spend(r, t, "Salary and wages", r.net, person(r.person), "Salary " + K.monL(r.month))], "Salary written down as paid"); } },
      facts: function (r) { return [["Month", K.monL(r.month)], ["Days in the month", String(r.days)], ["Days away", String(r.away || 0)]]; },
      table: function (r) { return [["Pay and cuts", "Amount (Rs.)"], [["Basic pay", r.basic], ["Allowances", r.extra], ["Less for days away", -r.off], ["Provident fund, your part", -r.pf], ["State insurance, your part", -r.esi], ["Other cuts", -r.cut], ["Paid to you", r.net]].filter(function (x) { return x[1]; }).map(function (x) { return [x[0], K.m2(x[1])]; })]; },
      words: function (r) { return [K.rupeeWords(Math.round(r.net))].concat(r.pfCo + r.esiCo ? "The company also has to pay " + money(r.pfCo + r.esiCo) + " to PF and ESI for you." : []); } },
    {
      id: "claims", name: "Expense claims", one: "Claim", icon: "receipt-text", hint: "What staff paid from their own pocket",
      f: [PERSON, ["cat", "Kind", "pick", { o: K.CATS.filter(function (c) { return !/^(Salary|Rent|Bank|Commission|Taxes)/.test(c); }) }], ["amount", "Amount", "money", { need: 1 }], ["text", "What for", "text", { need: 1 }], DATE],
      stages: ["Waiting", "Approved", "Paid", "Refused"], fixed: true, sub: function (r) { return r.text; },
      acts: function (r) { return r.stage === "Waiting" ? [["ok", "Approve", "check"], ["no", "Refuse", "x"]] : r.stage === "Approved" ? [["pay", "Paid back", "banknote"]] : []; },
      run: {
        ok: function (r) { return T.save(Object.assign({}, r, { stage: "Approved" }), [], "Approved"); },
        no: function (r) { return T.save(Object.assign({}, r, { stage: "Refused" }), [], "Refused"); },
        pay: function (r, t) { return T.save(Object.assign({}, r, { stage: "Paid" }), [spend(r, t, r.cat, r.amount, person(r.person), r.text)], "Written down as paid back"); }
      }
    },
    {
      id: "shifts", name: "Shifts", one: "Shift", icon: "calendar-clock", hint: "Who works when and where",
      f: [PERSON, ["date", "Day", "date", { d: 1, need: 1 }], ["shift", "Shift", "pick", { o: ["Day, 9 to 6", "Morning, 6 to 2", "Evening, 2 to 10", "Night, 10 to 6"] }], ["where", "Where", "text"]], sub: function (r) { return r.shift + (r.where ? ", " + r.where : ""); }
    },
    {
      id: "hiring", name: "Hiring", one: "Applicant", icon: "user-plus", hint: "Who applied and how far they are",
      f: [["name", "Name", "text", { need: 1 }], ["work", "For which work", "text", { need: 1 }], ["phone", "Phone", "text"], ["asks", "Pay they ask for", "money"], ["meet", "Interview on", "date"], NOTE],
      stages: ["New", "Interview", "Accepted", "Joined", "Refused"], title: function (r) { return r.name; }, sub: function (r) { return r.work + (r.meet ? ", interview " + fmtDate(r.meet) : ""); }, amount: function (r) { return num(r.asks) || null; },
      to: { staff: ["Add to staff", "Joined"] }, give: function (r) { return { name: r.name, work: r.work, phone: r.phone, basic: r.asks }; }
    },
    {
      id: "reviews", name: "Reviews and goals", one: "Review", icon: "star", hint: "Goals for each person and how it went",
      f: [PERSON, ["period", "For", "pick", { o: ["This quarter", "This half year", "This year"] }], ["goals", "Goals", "area", { need: 1, h: "One on each line" }], ["how", "How it went", "area"], ["score", "Score", "pick", { o: ["Not scored yet", "1, needs help", "2, fair", "3, good", "4, very good", "5, excellent"] }], DATE],
      stages: ["Open", "Done"], sub: function (r) { return r.period + ", " + String(r.score).toLowerCase(); }
    }
  ]);

  group("Work and service", "wrench", [
    {
      id: "projects", name: "Projects", one: "Project", icon: "folder-kanban", mark: "PR", hint: "Jobs that run for weeks, with their own profit",
      f: [["name", "Name", "text", { need: 1 }], CUSTOMER, DATE, ["due", "Finish by", "date", { d: 60 }], ["amount", "Agreed value", "money"], ["person", "Who leads it", "person"], NOTE],
      stages: ["Planned", "In progress", "On hold", "Done"], title: function (r) { return r.name; }, sub: function (r) { return r.custName + ", finish by " + fmtDate(r.due); },
      to: { tasks: ["Add a task", ""], timesheets: ["Add hours", ""], orders: ["Sales order", ""], invoices: ["Make an invoice", ""] }, give: function (r) { return Object.assign(cust(r), { project: r.id }); },
      see: function (r) {
        var bill = 0, hours = 0, mine = {};
        W("orders").forEach(function (o) { if (o.project === r.id) mine[o.id] = 1; });
        S.invoices.forEach(function (i) { if (K.isBill(i) && i.from9 && (i.from9.id === r.id || mine[i.from9.id])) bill = r2(bill + K.netOf(i)); });
        W("timesheets").forEach(function (x) { if (x.project === r.id) hours = r2(hours + num(x.hours)); });
        return [["Billed from here, less returns, before GST", money(bill)], ["Agreed value", money(r.amount)], ["Hours worked", String(hours)]];
      }
    },
    {
      id: "tasks", name: "Tasks", one: "Task", icon: "list-checks", hint: "Who does what by when",
      f: [["name", "Task", "text", { need: 1 }], ["person", "Who", "person"], ["due", "By", "date", { d: 1 }], PROJECT, ["custName", "Customer", "customer"], ["weight", "How pressing", "pick", { o: ["Normal", "Urgent", "Can wait"] }], NOTE],
      stages: ["To do", "In progress", "Done"], title: function (r) { return r.name; }, sub: function (r) { return [person(r.person), r.due && "by " + fmtDate(r.due), r.weight === "Urgent" ? "urgent" : ""].filter(Boolean).join(", "); },
      n: function () { return W("tasks").filter(function (r) { return r.stage !== "Done"; }).length; }
    },
    {
      id: "timesheets", name: "Hours worked", one: "Hours", icon: "timer", hint: "Hours on a project, ready to bill",
      f: [PERSON, ["project", "Project", "ref", { o: "projects", need: 1 }], DATE, ["hours", "Hours", "num", { need: 1 }], ["rate", "Bill at, for an hour", "money"], ["what", "What was done", "text"]], stages: ["Open", "Billed"], fixed: true,
      amount: function (r) { return r2(num(r.hours) * num(r.rate)) || null; }, sub: function (r) { var p = get("projects", r.project); return num(r.hours) + " h on " + (p ? p.name : "a project"); },
      acts: function (r) { return r.stage === "Open" && num(r.rate) ? [["bill", "Bill the open hours of this project", "receipt-text"]] : []; },
      run: { bill: function (r, t) {
        var p = get("projects", r.project) || {}, l = W("timesheets").filter(function (x) { return x.project === r.project && x.stage === "Open" && num(x.rate); });
        T.start.invoices(t, Object.assign({}, r, cust(p), { lines: l.map(function (x) { return { desc: (x.what || "Work") + ", " + person(x.person) + ", " + fmtDate(x.date), unit: "Hour", qty: num(x.hours), rate: num(x.rate), gst: 18 }; }), heading: p.name || "" }), "Billed", null, function () { K.db.batch(l.map(function (x) { return { path: "work/" + x.id, d: K.bare(K.byId(S.work, x.id), { stage: "Billed" }) }; })); });
      } }
    },
    { id: "calendar", name: "Work calendar", one: "Calendar", icon: "calendar-days", hint: "What was done each day, in colours, and what comes up", page: true },
    { id: "visits", name: "Visits and jobs", one: "Visit", icon: "hard-hat", hint: "Site visits with a report the customer can sign", view: "visits", add: function () { K.visitSheet(null); } },
    { id: "amc", name: "Service contracts (AMC)", one: "AMC", icon: "wrench", hint: "Yearly contracts, their visits and renewals", view: "amc", add: function () { K.amcSheet(null); } },
    {
      id: "units", name: "Unit cards", one: "Unit", tip: "Usual times in the Indian standard IS 2190. Powder: refill 36 months, water and foam 24, CO2 and clean agent 60. Pressure test 36, for CO2 60. End of life after 10 years, CO2 after 15.", icon: "qr-code", hint: "One card for each extinguisher, lift, AC or machine, with its history",
      f: [["name", "What it is", "text", { need: 1, h: "For example: ABC powder, 6 kg" }], ["kind", "Kind", "pick", { o: ["Fire extinguisher", "Hose reel or hydrant", "Alarm or detector", "Pump", "Lift", "AC unit", "Machine", "Vehicle", "Other"] }], ["custName", "Customer", "customer", { need: 1 }], ["number", "Number on the unit", "text"], ["place", "Where it stands", "text"], ["date", "Installed on", "date"], ["refilled", "Last refill or service", "date"], ["refillM", "Every (months)", "num", { d: 12 }], ["tested", "Last pressure test", "date"], ["testM", "Test every (months)", "num", { d: 36, h: "As your standard asks for this kind" }], ["made", "Made in (year)", "num"], ["end", "End of life", "date"], ["out", "Taken out of use", "yesno"], NOTE]
    },
    { id: "servicedue", name: "Service due", one: "Service due", icon: "bell-ring", hint: "Contracts, warranties, refills and maintenance that come up", page: true },
    {
      id: "helpdesk", name: "Help desk", one: "Request", icon: "headset", mark: "HD", hint: "Complaints and questions until they are solved",
      f: [CUSTOMER, ["name", "Problem", "text", { need: 1 }], ["kind", "Kind", "pick", { o: ["Not working", "False alarm", "Wrong item", "Late delivery", "Bill question", "Other"] }], ["weight", "How pressing", "pick", { o: ["Normal", "Urgent", "Can wait"] }], ["person", "Who answers", "person"], ["due", "Solve by", "date", { d: 2 }], ["answer", "What was done", "area"]],
      stages: ["New", "In progress", "Solved"], title: function (r) { return r.name; }, sub: function (r) { return r.custName + (r.stage === "Solved" ? "" : ", solve by " + fmtDate(r.due)); }, to: { visits: ["Plan a visit", "In progress"] },
      n: function () { return W("helpdesk").filter(function (r) { return r.stage !== "Solved"; }).length; }
    },
    { id: "warranty", name: "Warranty", one: "Warranty certificate", icon: "shield-alert", hint: "Certificates, and until when they run", view: "warranty", add: function () { K.warrantySheet(null); } },
    {
      id: "bookings", name: "Bookings and rentals", one: "Booking", icon: "calendar-check", mark: "BK", doc: "BOOKING CONFIRMATION", hint: "Pumps, tools or vehicles you lend, training days",
      f: [CUSTOMER, ["what", "What is booked", "text", { need: 1 }], ["date", "From", "date", { d: 1, need: 1 }], ["until", "Until", "date", { d: 1 }], ["time", "Time", "time"], ["amount", "Price, before GST", "money"], ["deposit", "Deposit held", "money"], NOTE], stages: ["Booked", "Out", "Returned", "Cancelled"],
      title: function (r) { return r.what; }, sub: function (r) { return r.custName + (r.until && r.until !== r.date ? ", until " + fmtDate(r.until) : ""); },
      acts: function (r) { return num(r.amount) && !T.made(r.id).length ? [["bill", "Make the invoice", "receipt-text"]] : []; },
      run: { bill: function (r, t) { T.start.invoices(t, r, "", { lines: [{ desc: r.what + ", " + fmtDate(r.date) + (r.until ? " to " + fmtDate(r.until) : ""), unit: "Job", qty: 1, rate: num(r.amount), gst: 18 }] }); } },
      facts: function (r) { return [["What", r.what], ["Until", K.dmy(r.until)], ["Time", r.time], ["Price", num(r.amount) ? "Rs. " + K.m2(r.amount) + " + GST" : ""], ["Deposit", num(r.deposit) ? "Rs. " + K.m2(r.deposit) : ""]]; }, words: function (r) { return [r.note || "Please keep this paper with you."]; }
    },
    {
      id: "vehicles", name: "Vehicles", one: "Vehicle", icon: "car", hint: "Insurance, permit and service dates",
      f: [["name", "Vehicle", "text", { need: 1 }], ["number", "Number", "text", { need: 1 }], ["person", "Driver", "person"], ["insurance", "Insurance until", "date"], ["fitness", "Permit or fitness until", "date"], ["service", "Next service on", "date"], ["km", "Kilometres now", "num"], NOTE],
      stage: function (r) { var n = Math.min.apply(0, [r.insurance, r.fitness, r.service].filter(Boolean).map(until).concat([999])); return n < 0 ? "Late" : n <= 30 ? "Due soon" : "Ready"; }, filters: ["Ready", "Due soon", "Late"],
      title: function (r) { return r.name; }, sub: function (r) { return r.number + (r.insurance ? ", insurance until " + fmtDate(r.insurance) : ""); }
    }
  ]);

  group("Office", "folder-open", [
    { id: "mail", name: "Mail", one: "Mail", icon: "mail", hint: "Send mails with your papers attached", view: "mail", add: function () { K.mailSheet(); } },
    { id: "letters", name: "Letters", one: "Letter", icon: "scroll-text", hint: "Any letter on your own letterhead", view: "letters", add: function () { K.letterSheet(null); } },
    { id: "mou", name: "Agreements (MOU)", one: "MOU", icon: "handshake", hint: "Partner papers with their terms", view: "mou", add: function () { K.mouSheet(null); } },
    { id: "files", name: "Files", one: "File", icon: "folder-open", hint: "Folders with every paper, and your old files", view: "files" },
    { id: "approvals", name: "Approvals", one: "Request", icon: "stamp", hint: "Everything that waits for a yes",
      f: [["name", "What needs a yes", "text", { need: 1 }], ["person", "Asked by", "person"], ["amount", "Amount", "money"], ["note", "Why", "area"], DATE], stages: ["Waiting", "Approved", "Refused"], title: function (r) { return r.name; }, sub: function (r) { return r.person ? "asked by " + person(r.person) : ""; },
      top: function () { return T.waitBox(); }, n: function () { return T.waiting().length + K.apCount(); } },
    { id: "notices", name: "Notices", one: "Notice", icon: "pin", hint: "News for the whole team, shown on Home", f: [["name", "Heading", "text", { need: 1 }], ["text", "Notice", "area", { need: 1 }], ["until", "Show until", "date", { d: 7 }], ["link", "Web address (optional)", "text"], DATE], title: function (r) { return r.name; }, sub: function (r) { return r.text; }, admin: true },
    { id: "texts", name: "Message texts", one: "Message text", icon: "message-circle", hint: "Ready words for WhatsApp and mail", go: function () { K.textsSheet(); } },
    { id: "billing", name: "All documents", one: "Document", icon: "layers", hint: "Quotations, invoices, credit notes and challans in one list", view: "billing" },
    { id: "tools", name: "Software and workflow", one: "Step", icon: "workflow", hint: "The programs you use and how a job runs", view: "tools" }
  ]);

  group("Company", "building", [
    { id: "about", name: "About the company", one: "About", icon: "building-2", hint: "Who you are, and links to all your pages", page: true },
    { id: "reports", name: "Reports", one: "Report", icon: "chart-column", hint: "Sales by month, customer and item, and who is late", page: true },
    { id: "team", name: "Team, who is online", one: "Team", icon: "users-round", hint: "Who has the app open, and who may open it", page: true },
    { id: "history", name: "History", one: "History", icon: "history", hint: "Every change with the name of who made it", page: true },
    { id: "settings", name: "Settings", one: "Settings", icon: "settings", hint: "Company details, numbers, terms, signature, letterhead, login", view: "settings" },
    { id: "branches", name: "Branches", one: "Branch", icon: "git-branch", hint: "Each branch with its own address and GST number", f: [["name", "Name", "text", { need: 1 }], ["address", "Address", "area", { need: 1 }], ["gstin", "GST number", "text"], ["phone", "Phone", "text"], ["person", "Who leads it", "person"]], title: function (r) { return r.name; }, sub: function (r) { return r.address; } },
    { id: "import", name: "Bring in a list", one: "Import", icon: "upload", hint: "Items, leads and payments from Excel, old papers from PDF or photo", page: true },
    { id: "backup", name: "Backup", one: "Backup", icon: "download", hint: "Keep a copy of everything, or bring one back", go: function () { K.backupSheet(); } },
    { id: "choose", name: "Choose your tools", one: "Choice", icon: "layout-grid", hint: "Show the tools you use, hide the rest", page: true },
    { id: "works", name: "What works", one: "What works", icon: "circle-alert", hint: "What is real here, and what still needs something", page: true }
  ]);

  /* the four parts of the bar at the bottom */
  T.PARTS = { Sales: ["Sales"], Buying: ["Buying"], Stock: ["Stock and making"], Money: ["Money", "Books and tax"] };
  T.ids = function (part) { return [].concat.apply([], T.groups.filter(function (g) { return T.PARTS[part].indexOf(g.title) >= 0; }).map(function (g) { return g.ids; })); };
  T.hidden = function () { return (S.desk && S.desk.hidden) || []; };
  T.shown = function (ids) { var x = T.hidden(); return ids.filter(function (i) { return x.indexOf(i) < 0; }); };

  /* ---------- 4. SUPPLIERS: saved ones, and those whose name was only typed on a bill ---------- */
  T.allSuppliers = function () {
    return K.once("allSuppliers", function () {
      var on = {}, out = W("suppliers").map(function (s) { on[K.custKey(s.name)] = 1; return s; });
      S.purchases.slice().sort(K.byDate).forEach(function (p) { var k = K.custKey(p.supplier); if (k && !on[k]) { on[k] = 1; out.push({ tool: "suppliers", name: p.supplier.trim(), phone: p.phone || "", gstin: p.gstin || "", address: "", typed: true }); } });
      return out.sort(K.byName);
    });
  };
  T.typedSuppliers = function () { return T.allSuppliers().filter(function (s) { return s.typed; }); };
  T.owed = function (name) { var k = K.custKey(name); return S.purchases.reduce(function (n, p) { return K.custKey(p.supplier) === k ? r2(n + K.purInfo(p).left) : n; }, 0); };
  /* a price that is only for this customer */
  T.special = function (name, itemId) {
    var k = K.custKey(name), t = day(), l = W("prices").filter(function (p) { return p.itemId === itemId && K.custKey(p.custName) === k && (!p.until || p.until >= t); });
    return l.length ? num(l[l.length - 1].amount) : null;
  };

  /* ---------- 5. THE FORM OF ANY NEW TOOL ---------- */
  var seq = 0;
  T.form = function (id, r0, preset, o) {
    o = o || {};
    var t = T.by[id], isNew = !r0 || !r0.id, d = Object.assign({ tool: id }, r0 ? K.clone(r0) : {}, preset || {}), get1 = [], body = [], pre = "w" + ++seq, big = false, totals = null, after = [];
    if (isNew) {
      t.f.forEach(function (x) { var k = x[0], q = x[3] || {}; if (d[k] === undefined) d[k] = x[2] === "date" ? (q.d === undefined ? "" : plus(q.d)) : q.d !== undefined ? q.d : x[2] === "pick" ? (Array.isArray(q.o[0]) ? q.o[0][0] : q.o[0]) : x[2] === "yesno" ? "No" : ""; });
      if (t.stages && !d.stage) d.stage = t.stages[0];
      if (t.mark && !d.no) d.no = T.next(t);
    }
    if (t.mark) { var no = inp(pre + "-no", "text", d.no); body.push(fld("Number", no)); get1.push(function (r) { r.no = no.value.trim(); if (!r.no) return ["Type the number", no]; if (W(id).some(function (x) { return x.id !== r.id && K.custKey(x.no) === K.custKey(r.no); })) { no.value = T.next(t); return [r.no + " is already used. Changed to " + no.value + ", save again.", no]; } }); }
    t.f.forEach(function (x) {
      var k = x[0], kind = x[2], q = x[3] || {}, el, fid = pre + "-" + k, must = function (v) { return q.need && !v ? ["Fill in: " + x[1], el] : null; };
      if (kind === "text" || kind === "date" || kind === "time" || kind === "num" || kind === "money") {
        el = inp(fid, kind === "num" || kind === "money" ? "number" : kind, d[k], kind === "num" || kind === "money" ? { inputmode: "decimal", step: "any", min: "0" } : null);
        get1.push(function (r) { r[k] = kind === "num" || kind === "money" ? (el.value === "" ? "" : num(el.value)) : el.value.trim(); return must(kind === "money" ? num(r[k]) > 0 : r[k] !== ""); });
        body.push(fld(x[1] + (kind === "money" ? " (₹)" : ""), el, q.h));
      } else if (kind === "area") { el = area(fid, d[k], 3); get1.push(function (r) { r[k] = el.value.trim(); return must(r[k]); }); body.push(h("div", { class: "full9" }, fld(x[1], el, q.h))); }
      else if (kind === "pick" || kind === "yesno") { el = kind === "yesno" || !/^(units\.kind|helpdesk\.kind|online\.channel|campaigns\.channel|places\.kind|staff\.team|shifts\.shift)$/.test(id + "." + k) ? sel(kind === "yesno" ? ["No", "Yes"] : q.o, d[k], fid) : K.ownSel(q.o, d[k], fid, x[1], id + "." + k); get1.push(function (r) { r[k] = el.value; }); body.push(fld(x[1], el, q.h)); }
      else if (kind === "person") {
        el = sel([["", W("staff").length ? "Nobody chosen" : "Add people under Staff first"]].concat(W("staff").filter(function (p) { return p.stage !== "Left" || p.id === d[k]; }).map(function (p) { return [p.id, p.name]; })), d[k] || "", fid);
        get1.push(function (r) { r[k] = el.value; return must(r[k]); }); body.push(fld(x[1], el, q.h));
      } else if (kind === "place") { el = sel([["", "Main store"]].concat(W("places").map(function (p) { return [p.id, p.name]; })), d[k] || "", fid); get1.push(function (r) { r[k] = el.value; }); body.push(fld(x[1], el)); }
      else if (kind === "ref") {
        var rt = T.by[q.o]; el = sel([["", W(q.o).length ? "None" : "None yet. Add one under " + rt.name]].concat(W(q.o).map(function (p) { return [p.id, T.title(rt, p) + (p.no ? ", " + p.no : "")]; })), d[k] || "", fid);
        get1.push(function (r) { r[k] = el.value; return must(r[k]); }); body.push(fld(x[1], el));
      } else if (kind === "bill" || kind === "purchase") {
        var list = kind === "bill" ? S.invoices.filter(K.isBill) : S.purchases;
        el = sel([["", "Choose"]].concat(list.slice().sort(K.byDate).map(function (p) { return [p.id, (p.no || "No number") + " · " + (p.custName || p.supplier || "") + " · " + money(K.grandOf(p))]; })), d[k] || "", fid);
        get1.push(function (r) { r[k] = el.value; return must(r[k]); }); body.push(fld(x[1], el));
        if (kind === "purchase") el.addEventListener("change", function () { var p = K.byId(S.purchases, el.value); d.lines = p ? K.clone(p.items) : []; after.forEach(function (f) { f(); }); });
      } else if (kind === "item") {
        var pickd = d[k]; el = inp(fid, "text", itemName({ itemId: d[k], itemName: d.itemName }), { autocomplete: "off" });
        var show = function (all, s) { return K.filterItems(all ? "" : s, "All").filter(function (i) { return !q.goods || K.forStock(i); }).slice(0, all ? 200 : 8).map(function (i) { return [i.name, [i.unit, K.hasPrice(i) ? money(i.rate) : ""].filter(Boolean).join(" · "), i.id]; }); };
        el.addEventListener("input", function () { pickd = ""; });
        body.push(h("div", { class: "full9" }, fld(x[1], K.combo(el, { name: "Choose from the item list", type: true, rows: show, pick: function (v) { pickd = v; el.value = K.byId(S.items, v).name; } }), q.h)));
        get1.push(function (r) { var i = K.byId(S.items, pickd) || K.findItem(el.value); r[k] = i ? i.id : ""; r.itemName = i ? i.name : ""; return q.need && !i ? ["Choose the item from the list", el] : null; });
      } else if (kind === "customer" || kind === "supplier") {
        var sup = kind === "supplier", all = sup ? T.allSuppliers() : K.everyCustomer(), info = h("small"), D = sup ? ["address", "gstin", "phone", "email"] : ["custAddress", "custGstin", "custPhone", "custEmail"];
        el = inp(fid, "text", d[k], { autocomplete: "off" });
        var tell = function () { info.textContent = [d[D[0]], d[D[1]] ? "GSTIN " + d[D[1]] : "", d[D[2]]].filter(Boolean).join(" · "); },
          choose = function (c) { d[D[0]] = c.address || ""; d[D[1]] = c.gstin || ""; d[D[2]] = c.phone || ""; d[D[3]] = c.email || ""; tell(); after.forEach(function (f) { f(); }); };
        var find = function () { var s = K.custKey(el.value), c = all.filter(function (y) { return K.custKey(y.name) === s; })[0]; if (c) choose(c); else if (d.known !== s) { D.forEach(function (y) { d[y] = ""; }); tell(); } d.known = s; };
        d.known = K.custKey(d[k]);
        el.addEventListener("change", find); tell();
        body.push(h("div", { class: "full9" }, fld(x[1], K.combo(el, { name: "Choose a saved " + kind, type: true, rows: function (every, s) { s = K.custKey(s); return all.filter(function (c) { return every || K.custKey(c.name).indexOf(s) >= 0; }).slice(0, every ? 200 : 8).map(function (c) { return [c.name, [c.phone, c.gstin].filter(Boolean).join(" · "), c.name]; }); }, pick: function (v) { el.value = v; find(); } })), info));
        get1.push(function (r) { find(); r[k] = el.value.trim(); D.forEach(function (y) { r[y] = d[y] || ""; }); return must(r[k]); });
      } else if (kind === "lines" || kind === "parts") {
        big = true;
        var priced = kind === "lines", items = K.clone(d[k] || []), two = !!t.two, way = two ? (isNew ? K.wayNew({ items: items, rates: d.rates }) : K.wayOf({ items: items, rates: d.rates })) : "one"; d[k] = items;
        totals = priced ? h("div", { class: "totals" }) : null;
        var sum = function () { if (!totals) return; var k1 = K.calcInv(paperOf(Object.assign({}, d, { lines: items })), K.biz()); totals.replaceChildren.apply(totals, [["Without GST", k1.taxable]].concat(k1.intra ? [["CGST", k1.cgst], ["SGST", k1.sgst]] : [["IGST", k1.igst]]).map(function (y) { return h("div", null, h("span", null, y[0]), h("span", { class: "num" }, K.m2(y[1]))); }).concat(h("div", { class: "big" }, h("span", null, "Total"), h("span", { class: "num" }, "₹ " + K.m2(k1.grand))))); };
        var ed = K.lineEditor({ pre: pre + k, items: function () { return items; }, priced: priced, two: two ? function () { return way === "both"; } : null, way: two ? function () { return way; } : null, sections: two && K.partOn("heads"), goods: q.buy, rateName: q.buy ? "Purchase price (₹)" : null, changed: sum });
        if (!items.length) { items.push(K.blankItem(18)); ed.draw(); }
        after.push(function () { items = d[k] || items; ed.draw(); sum(); });
        var wayBox = h("div"), drawWay = function () { if (two) wayBox.replaceChildren(K.waySeg({ way: function () { return way; }, set: function (v) { way = v; }, items: function () { return items; }, after: function () { drawWay(); ed.draw(); sum(); } })); }; drawWay();
        body.push(h("div", { class: "full9 stack" }, h("h4", null, x[1]), wayBox, ed.el, h("div", { class: "actions" }, btn("Pick from my list", "package", function () { K.pickItems([], false, function (l) { items = items.filter(function (i) { return i.sec || (i.desc || "").trim(); }).concat(two ? K.asWay(l, way) : l); d[k] = items; K.markDirty(); ed.draw(); sum(); }, { mode: priced ? (q.buy ? "buy" : "sell") : "count" }); }, "dark"), btn("Blank line", "plus", function () { items.push(K.blankItem(18)); K.markDirty(); ed.draw(); ed.focus(); }), two ? btn("Section heading", "heading", function () { items.push({ sec: true, desc: "" }); K.markDirty(); ed.draw(); ed.focus(); }) : null), totals));
        sum();
        get1.push(function (r) { r[k] = K.cleanLines(items, priced, two); if (two) { r.rates = way; r.layout = way === "both" ? "supply" : ""; } return q.need && !r[k].some(function (l) { return !l.sec; }) ? ["Add at least one item"] : null; });
      } else if (kind === "rows") {
        big = true;
        var rows = K.clone(d.rows && d.rows.length ? d.rows : [{ acc: "", dr: "", cr: "" }, { acc: "", dr: "", cr: "" }]), rb = h("div", { class: "stack" });
        var drawR = function () { rb.replaceChildren.apply(rb, rows.map(function (y, n) { var a = sel([["", "Account"]].concat(T.ACCOUNTS), y.acc, pre + "a" + n, "Account " + (n + 1)), dr = inp(pre + "d" + n, "number", y.dr, { step: "any", min: "0", inputmode: "decimal" }), cr = inp(pre + "c" + n, "number", y.cr, { step: "any", min: "0", inputmode: "decimal" }); a.addEventListener("change", function () { y.acc = a.value; }); dr.addEventListener("input", function () { y.dr = num(dr.value); }); cr.addEventListener("input", function () { y.cr = num(cr.value); }); return h("div", { class: "irow" }, a, h("div", { class: "grid2" }, fld("Debit (₹)", dr), fld("Credit (₹)", cr))); })); };
        drawR(); body.push(h("div", { class: "full9 stack" }, h("h4", null, x[1]), rb, btn("One more line", "plus", function () { rows.push({ acc: "", dr: "", cr: "" }); drawR(); }, "small")));
        get1.push(function (r) { r.rows = rows.filter(function (y) { return y.acc && (num(y.dr) || num(y.cr)); }).map(function (y) { return { acc: y.acc, dr: num(y.dr), cr: num(y.cr) }; }); return r.rows.length < 2 ? ["Fill in at least two lines"] : null; });
      }
    });
    async function save(look) {
      var r = Object.assign({}, d), bad = null;
      delete r.known;
      if (look) { get1.forEach(function (f) { f(r); }); if (t.ready) t.ready(r); return r; }
      get1.some(function (f) { bad = f(r); return bad; });
      if (bad) { toast(bad[0], true); if (bad[1] && bad[1].focus) bad[1].focus(); return null; }
      if (t.ready) t.ready(r);
      var no1 = t.check && t.check(r);
      if (no1) { toast(no1, true); return null; }
      if (isNew) { r.id = K.newId("work"); if (o.from) r.from = o.from; }
      var out = await T.save(r, (isNew && t.more ? t.more(r, r.id) : []).concat(o.ops ? o.ops(r) : []));
      if (out && o.saved) o.saved(out);
      return out;
    }
    var foot = t.doc ? K.saveBtn("work", save) : btn("Save", null, async function () { if (await save()) K.closeSheet(); }, "primary grow");
    return K.openSheet((isNew ? "New " + t.one.toLowerCase() : "Change " + t.one.toLowerCase()), h("div", { class: "stack" }, o.top || null, t.tip ? h("p", { class: "note" }, t.tip) : null, h("div", { class: "form9" }, body)), { wide: big, foot: [foot], own: "work", tool: t.id, rec: isNew ? null : "work/" + d.id });
  };

  /* ---------- 6. ONE RECORD ---------- */
  T.open = function (r) {
    var t = T.by[r.tool], s = null, id = r.id;
    function now() { return K.byId(S.work, id) || r; }
    async function step(x) { var y = now(); if (y.stage !== x && (await T.save(Object.assign({}, y, { stage: x }), [], t.one + ": " + x.toLowerCase()))) again(); }
    function again() { if (K.top1() === s) fillIt(); }
    var box = h("div", { class: "stack" });
    function go(target, x) {
      var y = now(), give = Object.assign(t.give ? t.give(y) : Object.assign({}, y.custName !== undefined ? cust(y) : {}, y.supplier !== undefined ? { supplier: y.supplier, gstin: y.gstin, phone: y.phone, address: y.address, email: y.email } : {}, y.project ? { project: y.project } : {}, y.person ? { person: y.person } : {}, y.lines ? { lines: y.lines } : {}, y.parts ? { parts: y.parts, lines: y.parts.map(function (l) { return Object.assign({ rate: "", gst: 18 }, l); }) } : {}));
      K.closeSheet(function () {
        if (T.start[target] && !T.by[target].f) return T.start[target](t, t.id === "suppliers" ? Object.assign({ id: y.id }, give) : y, x[1]);
        var link = y.id ? linkOf(t, y) : null;
        T.form(target, null, give, { from: link, ops: function () { return x[1] && y.id ? [{ path: "work/" + y.id, d: K.bare(now(), { stage: x[1] }) }] : []; } });
      });
    }
    function fillIt() {
      var y = now(), am = T.amount(t, y), made = y.id ? T.made(y.id) : [], acts = (t.acts ? t.acts(y) : []), to = t.to || {};
      var facts = t.f.filter(function (x) { return !/^(lines|parts|rows)$/.test(x[2]) && y[x[0]] !== "" && y[x[0]] != null; }).map(function (x) {
        var v = y[x[0]], k = x[2], q = x[3] || {};
        v = k === "date" ? fmtDate(v) : k === "money" ? money(v) : k === "person" ? person(v) : k === "place" ? place(v) : k === "item" ? itemName(y) : k === "ref" ? (get(q.o, v) ? T.title(T.by[q.o], get(q.o, v)) : "") : k === "bill" ? y.billNo : k === "purchase" ? [y.supplier, y.billNo].filter(Boolean).join(", ") : String(v);
        return v ? [x[1], v] : null;
      }).filter(Boolean);
      if (t.see) facts = facts.concat(t.see(y));
      var tb = t.table && t.id !== "production" && t.id !== "transfers" ? t.table(y) : null, lines = y.lines || y.parts;
      K.fill(box,
        am != null ? h("div", { class: "totals" }, h("div", { class: "big" }, h("span", null, t.id === "suppliers" ? "Still to pay" : "Amount"), h("span", { class: "num" }, money(am)))) : null,
        t.stages && !t.fixed ? K.seg(t.stages.map(function (x) { return [x, x]; }), y.stage, step, "Step") : T.stage(t, y) ? h("div", null, T.pill(T.stage(t, y))) : null,
        facts.length ? h("dl", { class: "facts9" }, facts.map(function (x) { return [h("dt", null, x[0]), h("dd", null, x[1])]; })) : null,
        lines ? h("div", { class: "table-wrap" }, h("table", { class: "t9" }, h("thead", null, h("tr", null, h("th", null, "Item"), h("th", { class: "num" }, "Quantity"), y.lines ? h("th", { class: "num" }, "Amount") : null)), h("tbody", null, lines.map(function (l) { return l.sec ? h("tr", null, h("td", { colspan: "3" }, h("b", null, l.desc))) : h("tr", null, h("td", null, l.desc), h("td", { class: "num" }, num(l.qty) + (l.unit ? " " + l.unit : "")), y.lines ? h("td", { class: "num" }, K.m2(K.lineAmt(l))) : null); })))) : null,
        y.rows ? h("div", { class: "table-wrap" }, h("table", { class: "t9" }, h("tbody", null, y.rows.map(function (x) { return h("tr", null, h("td", null, x.acc), h("td", { class: "num" }, num(x.dr) ? K.m2(x.dr) : ""), h("td", { class: "num" }, num(x.cr) ? K.m2(x.cr) : "")); })))) : null,
        tb ? h("div", { class: "table-wrap" }, h("table", { class: "t9" }, h("tbody", null, tb[1].map(function (x) { return h("tr", null, h("td", null, x[0]), h("td", { class: "num" }, x[1])); })))) : null,
        acts.length || Object.keys(to).length ? h("div", { class: "actions" }, acts.map(function (a, n) { return btn(a[1], a[2], async function () { var y1 = now(), res = t.run[a[0]](y1, t); if (res && res.then) { await res; again(); } }, n ? "small" : "dark small"); }), Object.keys(to).map(function (k) { return btn(to[k][0], (T.by[k === "invoices" ? "bills" : k] || {}).icon || "arrow-right", function () { go(k, to[k]); }, "small"); })) : null,
        y.from ? h("button", { class: "by9", type: "button", onclick: function () { K.openRec(y.from.c + "/" + y.from.id); } }, ic("link"), "Made from " + y.from.t) : null,
        t.below && y.id ? t.below(y) : null,
        made.length ? [h("h4", null, "Made from this"), h("ul", { class: "flist" }, made.map(function (m) { return K.lineBtn(m[0], m[1], m[2], null, m[3]); }))] : null);
    }
    fillIt();
    var foot = [];
    if (y0().typed) foot.push(btn("Save this supplier", "check", function () { K.closeSheet(function () { T.form("suppliers", null, { name: r.name, phone: r.phone, gstin: r.gstin }); }); }, "primary grow"));
    else {
      if (!t.noEdit) foot.push(btn("Change", "pencil", function () { K.closeSheet(function () { T.form(t.id, now()); }); }, t.doc ? "grow" : "primary grow"));
      if (t.doc) foot.push(btn("Share", "share", function () { K.shareSheet("work", now()); }, "primary grow"));
      foot.push(K.delBtn(async function () { var ok = await K.write(function () { return K.db.batch([{ path: "work/" + id, x: true }].concat(t.undo ? t.undo(now()) : [])); }, t.one + " deleted"); if (ok) K.closeSheet(); }, "Delete"));
    }
    function y0() { return r; }
    s = K.openSheet((t.one + " " + (r.no || "")).trim() + (r.no ? "" : ": " + T.title(t, r)), h("div", { class: "stack" }, r.no ? h("h2", null, T.title(t, r)) : null, box), { guard: false, wide: !!(r.lines || r.parts), foot: foot, rec: r.id ? "work/" + r.id : null, view: t.doc ? function () { return K.paperOut("work", now()); } : null });
    return s;
  };

  /* ---------- 7. THE LIST OF ANY NEW TOOL ---------- */
  T.view = function (t) {
    var root = h("div", { class: "stack" }), top = h("div", { class: "stack" }), chips = h("div"), list = h("div", { class: "stack" }), f = "All", s = "",
      q = h("input", { class: "search", type: "search", id: "find-" + t.id, placeholder: "Search " + t.name.toLowerCase(), "aria-label": "Search " + t.name.toLowerCase(), oninput: K.typed(function (v) { s = v; }, rows) });
    function rows() {
      var all = W(t.id).concat(t.extra ? t.extra() : []), F = (t.stages || t.filters || []).filter(function (x) { return all.some(function (r) { return T.stage(t, r) === x; }); }), w = s.trim().toLowerCase();
      if (F.indexOf(f) < 0) f = "All";
      K.fill(chips, F.length > 1 ? K.chipRow(["All"].concat(F), f, function (v) { f = v; rows(); }) : null);
      var r = all.filter(function (x) { return (f === "All" || T.stage(t, x) === f) && (!w || K.hits(x, w, [T.title(t, x), T.sub(t, x), T.who(x)].join(" "))); })
        .sort(function (a, b) { return String(b.date || b.due || "").localeCompare(String(a.date || a.due || "")) || String(b.created || "").localeCompare(String(a.created || "")); }), p;
      r = K.order("w-" + t.id, r, function (x) { return { d: x.date || x.created, n: x.no, w: T.title(t, x), a: T.amount(t, x), u: x.due }; }, "dnwa" + (t.f.some(function (x) { return x[0] === "due"; }) ? "u" : ""), rows, q);
      p = K.paged(r, "w-" + t.id, 24, f + "|" + w, rows, list);
      q.hidden = all.length < 3; q.sort10.hidden = q.hidden;
      K.fill(list, r.length ? h("div", { class: "cards" }, p.rows.map(function (x) {
        var am = T.amount(t, x), acts = t.acts ? t.acts(x) : [];
        return h("div", { class: "box rec9" }, h("button", { type: "button", onclick: function () { T.open(x); } }, h("b", null, T.title(t, x)), am != null ? h("b", { class: "num" }, money(am)) : h("span"), h("small", null, T.sub(t, x)), T.pill(T.stage(t, x)) || h("span")),
          acts.length || t.doc ? h("div", { class: "actions" }, acts.slice(0, 1).map(function (a) { return btn(a[1], a[2], function () { return t.run[a[0]](x, t); }, "dark small"); }), t.doc ? K.sendBtns("work", x) : null) : null,
          x.id ? K.byLine("work/" + x.id) : null);
      })) : h("div", { class: "empty" }, all.length ? "Nothing matches." : t.noNew ? "Nothing here yet." : "Nothing here yet. Tap New " + t.one.toLowerCase() + " to add the first one."), p.bar);
    }
    function draw() {
      K.fill(top, K.bar(t.noNew ? null : btn("New " + t.one.toLowerCase(), "plus", function () { T.form(t.id); }, "primary"), (t.heads || []).map(function (x) { return btn(x[0], x[1], x[2], t.noNew ? "primary" : ""); }), W(t.id).length ? K.iconBtn("share", "Share this list", function () { T.download(t); }) : null), t.top ? t.top() : null);
      rows();
    }
    root.append(top, q, chips, list);
    return { title: function () { return t.name; }, sub: function () { return t.hint; }, el: root, refresh: draw };
  };
  /* the list of a tool as a table, for Excel. The Excel file with all records in Drive has a sheet for each tool too. */
  T.sheet = function (t) {
    var F = t.f.filter(function (x) { return !/^(rows)$/.test(x[2]); }), g = K.xgrid(t.name.slice(0, 31), [12, 12].concat(F.map(function (x) { return /area|lines|parts/.test(x[2]) ? 44 : 20; }), [16, 26])), H = ["Number", "Step"].concat(F.map(function (x) { return x[1]; }), ["Amount", "Saved last by"]);
    H.forEach(function (x, i) { g.put(1, i, x, "red"); });
    W(t.id).forEach(function (r, n) {
      var p = window.JF_SYNC.past("work/" + r.id), v = [r.no || "", T.stage(t, r)].concat(F.map(function (x) { var y = r[x[0]], k = x[2]; return y == null ? "" : k === "date" ? (y ? K.xdate(y) : "") : k === "person" ? person(y) : k === "place" ? place(y) : k === "item" ? itemName(r) : k === "lines" || k === "parts" ? y.filter(function (l) { return !l.sec; }).map(function (l) { return num(l.qty) + " x " + l.desc; }).join("\n") : k === "ref" ? (get(x[3].o, y) ? T.title(T.by[x[3].o], get(x[3].o, y)) : "") : k === "bill" || k === "purchase" ? r.billNo || "" : y; }), [T.amount(t, r) == null ? "" : T.amount(t, r), p && p.b ? K.nameOf(p.b) : ""]);
      v.forEach(function (x, i) { var k = i >= 2 && F[i - 2] ? F[i - 2][2] : ""; g.put(n + 2, i, x, typeof x === "number" ? (k === "date" ? "d" : "n") : "t"); });
    });
    g.freeze = 1;
    return g;
  };
  T.download = function (t) {
    function pdf() {
      var c = K.newPdf(), A = W(t.id), am = A.some(function (r) { return T.amount(t, r) != null; });
      K.letterhead(c, K.biz(), t.name.toUpperCase(), "AS ON " + K.dmy(K.iso(K.today())));
      K.table(c, [{ w: 24 }, { w: am ? 82 : 116 }, { w: 39.6 }].concat(am ? [{ w: 34, a: "r" }] : []), ["Number", t.one, "Step"].concat(am ? ["Amount (Rs.)"] : []), A.map(function (r) {
        var a = T.amount(t, r);
        return [r.no || "", T.title(t, r) + "\n" + (T.sub(t, r) || ""), T.stage(t, r) || ""].concat(am ? [a == null ? "" : K.m2(a)] : []);
      }), {});
      K.footers(c, "Made from J Fire Desk on " + K.dmy(K.iso(K.today())) + "."); return c;
    }
    K.shareSheet9({ title: t.name, name: t.name + " " + K.dmy(K.iso(K.today())), dir: "Reports", pdf: pdf, xls: function () { return [T.sheet(t)]; } });
  };
  /* one sheet for each new tool that has records, for the Excel file with everything */
  T.sheets = function () { return T.list.filter(function (t) { return t.f && W(t.id).length; }).map(T.sheet); };

  /* ---------- 8. WHAT COMES UP, WHAT WAITS FOR A YES ---------- */
  T.waiting = function () {
    return [["approvals", "Request"], ["leave", "Leave"], ["claims", "Claim"], ["po", "Purchase order"]].reduce(function (out, x) { return out.concat(W(x[0]).filter(function (r) { return r.stage === "Waiting"; }).map(function (r) { return { t: T.by[x[0]], r: r, kind: x[1] }; })); }, []);
  };
  T.waitBox = function () {
    var l = T.waiting().filter(function (x) { return x.t.id !== "approvals"; });
    return h("div", { class: "stack" }, K.apTop(), !l.length ? null : h("section", { class: "box" }, h("h2", { class: "head9" }, ic("stamp"), "From other tools"), h("ul", { class: "flist" }, l.map(function (x) { return K.lineBtn(x.t.icon, T.title(x.t, x.r), x.kind + ", " + T.sub(x.t, x.r), null, function () { T.open(x.r); }); }))));
  };
  /* dates of the new tools. kind: in money comes, out money goes, care maintenance, work something to do */
  T.dates = function () {
    return K.once("dates9", function () {
      var out = [], put = function (kind, d, text, r) { if (d) out.push({ kind: kind, date: d, text: text, r: r, go: function () { T.open(r); } }); };
      out = out.concat(K.unitDates(), K.saleDates());
      W("orders").forEach(function (r) { if (/Open|Packed/.test(r.stage)) put("work", r.due, "Deliver to " + r.custName, r); });
      W("repeats").forEach(function (r) { if (r.stage === "Active") put("in", r.next, "Bill " + r.custName, r); });
      W("rfq").forEach(function (r) { if (r.stage === "Sent") put("work", r.due, "Prices from " + r.supplier, r); });
      W("po").forEach(function (r) { if (/Waiting|Approved/.test(r.stage)) put("work", r.due, "Goods from " + r.supplier, r); });
      W("production").forEach(function (r) { if (r.stage === "Planned") put("work", r.due, "Make " + T.title(T.by.production, r), r); });
      W("batches").forEach(function (r) { put("care", r.until, "Test or replace " + T.title(T.by.batches, r) + " " + r.name, r); });
      W("assets").forEach(function (r) { put("care", r.service, "Maintenance: " + r.name, r); });
      W("vehicles").forEach(function (r) { put("care", r.insurance, "Insurance ends: " + r.name, r); put("care", r.fitness, "Permit ends: " + r.name, r); put("care", r.service, "Service: " + r.name, r); });
      W("loans").forEach(function (r) { var x = T.loan(r); if (x.left) put("out", x.next, "Instalment to " + r.name, r); });
      W("cheques").forEach(function (r) { if (r.stage === "Waiting") put(r.kind === "Received" ? "in" : "out", r.date, "Cheque, " + r.name, r); });
      W("tasks").forEach(function (r) { if (r.stage !== "Done") put("work", r.due, "Task: " + r.name, r); });
      W("projects").forEach(function (r) { if (r.stage !== "Done") put("work", r.due, "Finish " + r.name, r); });
      W("helpdesk").forEach(function (r) { if (r.stage !== "Solved") put("work", r.due, "Solve: " + r.name, r); });
      W("bookings").forEach(function (r) { if (/Booked|Out/.test(r.stage)) put("work", r.stage === "Out" ? r.until || r.date : r.date, (r.stage === "Out" ? "Comes back: " : "Booked: ") + r.what, r); });
      W("hiring").forEach(function (r) { if (/New|Interview/.test(r.stage)) put("work", r.meet, "Interview: " + r.name, r); });
      W("leave").forEach(function (r) { if (r.stage === "Approved" && until(r.until) >= 0) put("work", r.fromDay, person(r.person) + " is away", r); });
      return out.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    });
  };

  /* ---------- 9. SALARY ---------- */
  T.away = function (id, month) {
    var rec = W("attendance").filter(function (r) { return r.month === month; })[0], n = 0;
    if (rec) Object.keys(rec.days || {}).forEach(function (d) { var x = rec.days[d][id]; n += x === "Away" ? 1 : x === "Half" ? 0.5 : 0; });
    return n;
  };
  T.payMonth = function () {
    var m = inp("pay-month", "month", K.thisMonth()), out = h("div", { class: "stack" });
    function calc(p) {
      var month = m.value, days = new Date(+month.slice(0, 4), +month.slice(5, 7), 0).getDate(), away = T.away(p.id, month), basic = num(p.basic), extra = num(p.extra), part = 1 - away / days,
        off = Math.round((basic + extra) * (1 - part)), pf = p.pf === "Yes" ? Math.round(Math.min(15000, basic * part) * 0.12) : 0, gross = basic + extra - off, esi = p.esi === "Yes" && basic + extra <= 21000 ? Math.ceil(gross * 0.0075) : 0;
      return { month: month, days: days, away: away, basic: basic, extra: extra, off: off, pf: pf, esi: esi, cut: num(p.cut), pfCo: pf ? Math.round(Math.min(15000, basic * part) * 0.13) : 0, esiCo: esi ? Math.ceil(gross * 0.0325) : 0, net: r2(gross - pf - esi - num(p.cut)) };
    }
    function todo() { return W("staff").filter(function (p) { return p.stage !== "Left" && num(p.basic) && (p.date || "") <= m.value + "-31" && !W("payroll").some(function (x) { return x.person === p.id && x.month === m.value; }); }); }
    function draw() {
      var l = m.value ? todo() : [];
      K.fill(out, l.length ? h("ul", { class: "flist" }, l.map(function (p) { var c = calc(p); return h("li", null, h("div", { class: "rowlab" }, h("span", { class: "grow" }, h("b", null, p.name), h("small", null, (c.away ? c.away + " days away, " : "") + (c.pf ? "PF " + money(c.pf) + ", " : "") + (c.esi ? "ESI " + money(c.esi) : ""))), h("b", { class: "num" }, money(c.net)))); })) : h("p", { class: "note" }, W("staff").length ? "Payslips for this month are made, or nobody has a basic pay yet." : "Add people under Staff first."),
        h("p", { class: "note" }, "PF 12% of basic pay up to ₹15,000 and ESI 0.75%, worked out from the attendance. Let your accountant check the first month."));
    }
    m.addEventListener("change", draw); draw();
    K.openSheet("Work out salaries", h("div", { class: "stack" }, fld("Month", m), out), { guard: false, foot: [btn("Make the payslips", "check", async function () {
      var l = todo(), n = null; if (!l.length) { toast("There is nothing to work out", true); return; }
      var ok = await K.write(function () { return K.db.batch(l.map(function (p) { n = n ? n.replace(/\d+$/, function (x) { return +x + 1; }) : T.next(T.by.payroll); return { path: "work/" + K.newId("work"), d: Object.assign({ tool: "payroll", no: n, date: day(), person: p.id, created: K.stamp() }, calc(p)) }; })); }, plural(l.length, "payslip") + " made");
      if (ok) K.closeSheet();
    }, "primary grow")] });
  };
});

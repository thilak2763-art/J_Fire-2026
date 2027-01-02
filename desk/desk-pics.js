/* ==========================================================
   COLOUR PICTURES, new in version 1.16
   Every tool, category and item has one small isometric picture. They are drawn in iso.js, so nothing is loaded from elsewhere.
   This file says which picture belongs to what, and makes the rows that use them.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).unshift(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, PIC = {
    leads: "call", quotes: "quote", orders: "checklist", proforma: "proforma", bills: "invoice", counter: "counter", receipts: "coins", collect: "clock", advances: "safe", credits: "credit", challans: "challan", eway: "eway", repeats: "renew", online: "globe", customers: "people", prices: "tag", campaigns: "megaphone", commission: "coins",
    suppliers: "factory", rfq: "chat", po: "paper", purchases: "purchase", paid: "cash", returns: "undo", items: "boxes", stock: "shelf", places: "warehouse", transfers: "truck", batches: "barcode", boms: "checklist", production: "factory", quality: "certificate",
    cash: "cash", profit: "bars", expenses: "wallet", moves: "coins", bank: "bank", cheques: "pay", assets: "hammer", loans: "bank", budgets: "pie", vouchers: "calc", cashplan: "calendar", books: "books", journal: "note", gst: "tax", tally: "books", tds: "certificate", check: "audit",
    staff: "staff", attendance: "calendar", leave: "house", payroll: "cash", claims: "receipt", shifts: "clock", hiring: "lead", reviews: "star", projects: "project", tasks: "tasks", timesheets: "clock", calendar: "calendar", visits: "helmet", amc: "agreement", units: "extinguisher", servicedue: "bell", helpdesk: "headset", warranty: "certificate", bookings: "calendar", vehicles: "truck",
    mail: "mail", letters: "letter", mou: "handshake", files: "folder", approvals: "audit", notices: "megaphone", texts: "chat", billing: "cabinet", tools: "list", about: "building", reports: "report", team: "key", history: "clock", settings: "gear", branches: "store", "import": "install", backup: "backup", choose: "apps", works: "headset", today: "clock", help: "headset", guide: "book", overview: "bars",
    "p-pay": "coins", "p-service": "wrench", "p-cust": "people", "p-sales": "handshake", "p-buying": "cart", "p-stock": "shelf", "p-money": "cash", "p-work": "wrench", "p-people": "people", "p-office": "folder", "p-company": "building",
    "g-ext": "extinguisher", "g-refill": "refill", "g-alarm": "detector", "g-hydrant": "hydrant", "g-sprinkler": "sprinkler", "g-pump": "pump", "g-gas": "gascyl", "g-ppe": "helmet", "g-sign": "emlight", "g-audit": "audit", "g-none": "box", "g-az": "list",
    "c-look": "palette", "c-ai": "trex", "c-pages": "folder", "c-firm": "building", "c-papers": "paper", "c-things": "tag", "c-money": "cash", "c-team": "people", "c-mail": "mail", "c-help": "headset", more: "apps"
  };
  K.picName = function (id) { return PIC[id] || (window.ISO.has(id) ? id : ""); };
  K.hasPic = function (id) { return !!K.picName(id); };
  /* a picture by the name of a tool, a category ("g-ext"), a part ("p-sales") or of the picture itself */
  K.pic = function (id) { var s = h("span", { class: "px16", "aria-hidden": "true" }); s.innerHTML = window.ISO.svg(K.picName(id) || "other"); return s; };
  K.itemPic = function (i) { if (/refill/i.test(i.name || "") && !/hose|valve|gauge/i.test(i.name)) return "refill"; var p = window.ISO.item(i.name, ""); return p && p !== "box" && p !== "other" ? p : PIC["g-" + K.groupOf(i)[0]] || "box"; };
  var WHO = [[/hospital|clinic|medical|pharma/, "firstaid"], [/school|college|academy|vidya/, "books"], [/apartment|heights|builder|housing|promoter|residen/, "building"], [/textile|garment|silk|fashion|cloth|knit|spinn/, "shirt"], [/store|mart|bazaar|shop|traders|agenc/, "store"], [/hotel|mess|cafe|restaurant|food|bakery/, "meal"], [/works|industr|factory|engineer|mill/, "factory"]];
  K.partyPic = function (name) { var n = String(name || "").toLowerCase(), r = WHO.filter(function (x) { return x[0].test(n); })[0]; return r ? r[1] : "person"; };
  /* the picture of one row of a list */
  K.recPic = function (view, name) { var id = K.toolOf ? K.toolOf(view) : view; return /^(customers|suppliers)$/.test(id) ? K.partyPic(name) : K.hasPic(id) ? id : "paper"; };
  /* one row: a picture, a name with a line below, how many, and the button of its chart.
     o { pic, name, sub, n, bad, go, chart } */
  K.row16 = function (o) {
    return h("div", { class: "rw16" }, h("button", { type: "button", class: "go16", "aria-label": o.name + (o.n != null ? ", " + o.n : ""), onclick: o.go }, h("i", { class: "pc16" }, K.pic(o.pic), o.bad ? h("u", null, o.bad > 99 ? "99+" : o.bad) : null), h("span", null, h("b", null, o.name), o.sub ? typeof o.sub === "string" ? h("small", null, o.sub) : o.sub : null), o.n != null ? h("em", null, o.n) : null),
      o.chart ? h("button", { type: "button", class: "ch16", "aria-label": "Chart of " + o.name, title: "Chart", onclick: function () { K.chart16(o.chart); } }, ic("chart-column")) : null);
  };
});

/* ==========================================================
   DESK PAGES, new in version 9
   The pages behind the new tools that are more than a list.

   PARTS
   1  The account books, worked out from the records
   2  Money: books, bank matching, budgets, cash plan, TDS, the accountant's check
   3  Sales: counter sale, money to collect, advances, payments made
   4  People and service: attendance, service due
   5  Company: reports, about, bring in a list, choose your tools, what works
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, fld = K.fld, inp = K.inp, sel = K.sel, pill = K.pill, num = K.num, r2 = K.r2, money = K.money, m2 = K.m2, iso = K.iso, parse = K.parse, fmtDate = K.fmtDate, toast = K.toast, T = K.T9, W = T.rows, plural = T.plural, fill = K.fill, day = T.day;
  var P = (K.pages9 = {});
  function page(id, draw) {
    P[id] = function () { var t = T.by[id], root = h("div", { class: "stack" }); return { title: function () { return t.name; }, sub: function () { return t.hint; }, el: root, refresh: function () { draw(root); } }; };
  }
  var card = (K.card9 = function (title, icon, kids, cls) { return h("section", { class: "box " + (cls || "") }, title ? h("h2", { class: "head9" }, icon ? ic(icon) : null, h("span", null, title)) : null, kids); });
  function tbl(head, rows, o) {
    o = o || {}; var R = o.right || [];
    return h("div", { class: "table-wrap" }, h("table", { class: "t9" }, h("thead", null, h("tr", null, head.map(function (x, i) { return h("th", { class: R.indexOf(i) >= 0 ? "num" : "" }, x); }))), h("tbody", null, rows.map(function (r) { return h("tr", { class: r.tot ? "tot" : "", onclick: r.go || null, style: r.go ? "cursor:pointer" : null }, (r.c || r).map(function (x, i) { return h("td", { class: R.indexOf(i) >= 0 ? "num" : "" }, x); })); }))));
  }
  K.tbl9 = tbl;
  function bars(list) { var top = Math.max.apply(0, list.map(function (x) { return Math.abs(x[1]); }).concat(1)); return h("div", { class: "bars9" }, list.map(function (x) { return h("div", null, h("span", null, x[0]), h("b", { class: "num" }, money(x[1])), h("i", { class: x[1] < 0 ? "out" : "", style: "width:" + Math.max(0.5, Math.abs(x[1]) / top * 100).toFixed(1) + "%" })); })); }
  K.bars9 = bars;
  function rowsBox(list, none) { return list.length ? h("ul", { class: "flist" }, list) : h("p", { class: "note" }, none); }

  /* ---------- 1. THE ACCOUNT BOOKS ----------
     Nothing here is typed twice: every entry is worked out from an invoice, a payment, a purchase and so on.
     Goods that are bought count as spent when they are bought, the same as on the Profit page. The stock on the shelf is not valued here. */
  var TYPE = { "Bank": "own", "Cash": "own", "Customers": "own", "GST paid on purchases": "own", "TDS cut by customers": "own", "Equipment and assets": "own", "Goods in the store": "own", "Advances and deposits given": "own", "Other amounts to pay": "owe", "Suppliers": "owe", "GST charged": "owe", "TDS cut from suppliers": "owe", "PF, ESI and other cuts to pay": "owe", "Loans": "owe", "Money put in by the owner": "owner", "Taken out by the owner": "owner", "Older sales, before these books": "owner", "Sales": "in", "Discount received": "in", "Other income": "in", "Goods bought": "out", "Change of stock": "out", "Discount and rest not paid": "out", "Round off": "out", "Loss of value (depreciation)": "out", "Interest": "out", "PF and ESI, company part": "out" };
  T.ACCOUNTS = Object.keys(TYPE).concat(K.CATS.map(function (c) { return c; }));
  function type(a) { return TYPE[a] || "out"; }
  function purse(mode) { return /cash/i.test(mode || "") ? "Cash" : "Bank"; }
  T.entries = function () {
    return K.once("entries9", function () {
      var out = [], put = function (date, what, who, go, rows) {
        rows = rows.filter(function (x) { return x[1] || x[2]; });
        if (date && rows.length) out.push({ date: date, what: what, who: who || "", go: go, rows: rows.map(function (x) { return [x[0], r2(x[1] || 0), r2(x[2] || 0)]; }) });
      };
      S.invoices.forEach(function (i) {
        if (!K.isBill(i)) return;
        var k = K.sums(i), go = "invoices/" + i.id, p = K.payInfo(i);
        put(i.date, "Invoice " + (i.no || ""), i.custName, go, [["Customers", k.grand], ["Sales", 0, k.taxable], ["GST charged", 0, k.tax], ["Round off", k.round < 0 ? -k.round : 0, k.round > 0 ? k.round : 0]]);
        var last = K.receiptsOf(i.id).pop(), date = last ? last.date : i.date;
        if (p.old && p.g - p.left > 0) put(i.date, "Marked paid, " + (i.no || ""), i.custName, go, [["Bank", p.g - p.left], ["Customers", 0, p.g - p.left]]);
        else if (i.settled) {
          var tds = K.receiptsOf(i.id).reduce(function (n, r) { return r2(n + num(r.tds)); }, 0), rest = r2(p.g - p.paid);
          if (rest > 0.004) put(date, "TDS or discount, " + (i.no || ""), i.custName, go, [["TDS cut by customers", Math.min(tds, rest)], ["Discount and rest not paid", r2(rest - Math.min(tds, rest))], ["Customers", 0, rest]]);
        }
      });
      S.creditnotes.forEach(function (c) { var k = K.sums(c); put(c.date, "Credit note " + (c.no || ""), c.custName, "creditnotes/" + c.id, [["Sales", k.taxable], ["GST charged", k.tax], ["Round off", k.round > 0 ? k.round : 0, k.round < 0 ? -k.round : 0], ["Customers", 0, k.grand]]); });
      S.receipts.forEach(function (r) {
        var a = num(r.amount), old = r.kind === "month";
        if (a > 0) put(r.date, old ? "Received, whole month" : "Received", r.from, "receipts/" + r.id, [[purse(r.mode), a], [old ? "Older sales, before these books" : "Customers", 0, a]]);
        else if (a < 0) put(r.date, "Paid back", r.from, "receipts/" + r.id, [["Customers", -a], [purse(r.mode), 0, -a]]);
      });
      S.purchases.forEach(function (p) {
        var k = K.sums(p), go = "purchases/" + p.id, i = K.purInfo(p);
        put(p.date, "Purchase " + (p.no || ""), p.supplier, go, [["Goods bought", k.taxable], ["GST paid on purchases", k.tax], ["Round off", k.round > 0 ? k.round : 0, k.round < 0 ? -k.round : 0], ["Suppliers", 0, k.grand]]);
        (p.pays || []).forEach(function (x) {
          var a = num(x.amount), tx = num(x.taxable);
          if (x.mode === "Goods returned") put(x.date, "Goods sent back, " + (x.note || ""), p.supplier, go, [["Suppliers", a], ["Goods bought", 0, tx], ["GST paid on purchases", 0, r2(a - tx)]]);
          else if (x.mode === "TDS cut") put(x.date, "TDS cut, " + (p.no || ""), p.supplier, go, [["Suppliers", a], ["TDS cut from suppliers", 0, a]]);
          else put(x.date, "Paid for " + (p.no || "a bill"), p.supplier, go, [["Suppliers", a], [purse(x.mode), 0, a]]);
        });
        var rest = r2(i.g - i.paid); if (p.settled && rest > 0.004) put(((p.pays || []).slice(-1)[0] || p).date, "Discount on " + (p.no || "a bill"), p.supplier, go, [["Suppliers", rest], ["Discount received", 0, rest]]);
      });
      var pay = {};
      W("payroll").forEach(function (r) { pay[r.id] = r; });
      S.expenses.forEach(function (e) {
        var a = num(e.amount), slip = e.from9 && pay[e.from9.id];
        if (a) put(e.date, e.cat || "Expense", e.to, "expenses/" + e.id, slip && r2(slip.net) === r2(a) ? [["Salary and wages", r2(slip.net + slip.pf + slip.esi + num(slip.cut))], ["PF and ESI, company part", r2(num(slip.pfCo) + num(slip.esiCo))], ["PF, ESI and other cuts to pay", 0, r2(slip.pf + slip.esi + num(slip.cut) + num(slip.pfCo) + num(slip.esiCo))], [purse(e.mode), 0, a]] : [[e.cat || "Other", a], [purse(e.mode), 0, a]]);
      });
      var MOVE = { "Cash put into the bank": ["Bank", "Cash"], "Cash taken from the bank": ["Cash", "Bank"], "Owner put money in the bank": ["Bank", "Money put in by the owner"], "Owner put in cash": ["Cash", "Money put in by the owner"], "Owner took money from the bank": ["Taken out by the owner", "Bank"], "Owner took cash": ["Taken out by the owner", "Cash"], "Money in the bank at the start": ["Bank", "Money put in by the owner"], "Cash at the start": ["Cash", "Money put in by the owner"] };
      W("moves").forEach(function (r) { var m = MOVE[r.kind]; if (m) put(r.date, r.kind, r.note, "work/" + r.id, [[m[0], num(r.amount)], [m[1], 0, num(r.amount)]]); });
      W("assets").forEach(function (r) {
        put(r.date, r.mode === "We had it before" ? "Asset we had before" : "Asset bought", r.name, "work/" + r.id, [["Equipment and assets", num(r.cost)], [r.mode === "We had it before" ? "Money put in by the owner" : purse(r.mode), 0, num(r.cost)]]);
        /* the loss of value, once for each financial year that is over, and up to today for this one */
        var y = K.fyOf(r.date.slice(0, 7)), was = num(r.cost), now = day();
        for (; y <= K.fyOf(now.slice(0, 7)); y++) { var end = y + 1 + "-03-31"; if (end > now) end = now; var w = T.worth(r, end); put(end, "Loss of value", r.name, "work/" + r.id, [["Loss of value (depreciation)", r2(was - w)], ["Equipment and assets", 0, r2(was - w)]]); was = w; }
      });
      W("loans").forEach(function (r) {
        put(r.date, "Loan taken", r.name, "work/" + r.id, [["Bank", num(r.amount)], ["Loans", 0, num(r.amount)]]);
        (r.paid || []).forEach(function (x) { put(x.date, "Instalment", r.name, "work/" + r.id, [["Loans", r2(num(x.amount) - num(x.interest))], ["Interest", num(x.interest)], ["Bank", 0, num(x.amount)]]); });
      });
      W("journal").forEach(function (r) { put(r.date, r.name, r.who || r.no, "work/" + r.id, (r.rows || []).map(function (x) { return [x.acc, num(x.dr), num(x.cr)]; })); });
      K.stockEntries(put);
      return out.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    });
  };
  /* what stands on each account: debit less credit */
  T.balance = function (from, to) {
    var b = {};
    T.entries().forEach(function (e) { if ((!from || e.date >= from) && (!to || e.date <= to)) e.rows.forEach(function (x) { b[x[0]] = r2((b[x[0]] || 0) + x[1] - x[2]); }); });
    return b;
  };
  T.purse = function () { var b = T.balance("", day()); return { bank: b.Bank || 0, cash: b.Cash || 0 }; };

  /* ---------- 2. MONEY ---------- */
  var BK = { tab: "pl", year: null, acc: "Bank" };
  page("books", function (root) {
    var now = K.fyOf(K.thisMonth()); if (BK.year == null) BK.year = now;
    var all = T.entries(), first = all.length ? K.fyOf(all[0].date.slice(0, 7)) : now, ys = [];
    for (var y = now; y >= first && ys.length < 12; y--) ys.push([String(y), "April " + y + " to March " + (y + 1)]);
    var from = BK.year + "-04-01", to = BK.year + 1 + "-03-31", ysel = sel(ys, String(BK.year), "bk-year", "Financial year");
    ysel.addEventListener("change", function () { BK.year = +ysel.value; draw(); });
    var b = T.balance(from, to), end = T.balance("", to), part = function (src, t, sign) { return Object.keys(src).filter(function (a) { return type(a) === t && Math.abs(src[a]) > 0.004; }).map(function (a) { return [a, r2(src[a] * sign)]; }).sort(function (x, z) { return z[1] - x[1]; }); },
      sum = function (l) { return l.reduce(function (n, x) { return r2(n + x[1]); }, 0); }, inn = part(b, "in", -1), out = part(b, "out", 1), profit = r2(sum(inn) - sum(out)), led = function (a) { return function () { BK.tab = "ledger"; BK.acc = a; draw(); }; };
    function lines(l, foot) { return l.map(function (x) { return { c: [x[0], m2(x[1])], go: led(x[0]) }; }).concat(foot ? [{ tot: 1, c: foot }] : []); }
    var body;
    if (BK.tab === "pl") body = h("div", { class: "cols9" }, card("Income", "trending-up", tbl(["Account", "Rs."], lines(inn, ["Total", m2(sum(inn))]), { right: [1] })), card("Costs", "coins", tbl(["Account", "Rs."], lines(out, ["Total", m2(sum(out))]), { right: [1] })), card(profit >= 0 ? "Profit " + money(profit) : "Loss " + money(-profit), "indian-rupee", h("p", { class: "note" }, K.costHow() === "sold" ? "Goods count as a cost when they leave the store. The value of the store is worked out at the average price paid." : "Goods bought count as spent in the month of the bill. The stock on the shelf is not counted here, so your accountant adds it at the end of the year. Settings, Money can change that.")));
    else if (BK.tab === "bs") {
      var e2 = Object.assign({}, end), own = part(e2, "own", 1), owe = part(e2, "owe", -1), ow = part(e2, "owner", -1), pr = r2(sum(part(e2, "in", -1)) - sum(part(e2, "out", 1))), L = owe.concat(ow, [["Profit so far", pr]]);
      body = h("div", { class: "cols9" }, card("What the company has", "landmark", tbl(["Account", "Rs."], lines(own, ["Total", m2(sum(own))]), { right: [1] })), card("What it owes, and the owner's part", "handshake", tbl(["Account", "Rs."], lines(L, ["Total", m2(sum(L))]), { right: [1] })), card("", "", h("p", { class: "note" }, sum(own) === sum(L) ? "Both sides are the same, as they should be." : "The two sides differ by " + m2(sum(own) - sum(L)) + ". Look at the accountant's check.")));
    } else if (BK.tab === "trial") { body = card("Trial balance on " + fmtDate(to > day() ? day() : to), "scroll-text", tbl(["Account", "Debit", "Credit"], K.trialRows(end, led), { right: [1, 2] })); }
    else if (BK.tab === "day") { var d = all.filter(function (e) { return e.date >= from && e.date <= to; }).reverse(), pg = K.paged(d, "bkday", 40, BK.year, draw, root); body = card("Day book", "calendar", [d.length ? tbl(["Date", "What", "Account", "Debit", "Credit"], [].concat.apply([], pg.rows.map(function (e) { return e.rows.map(function (x, n) { return { c: [n ? "" : fmtDate(e.date), n ? "" : [e.what, e.who].filter(Boolean).join(", "), x[0], x[1] ? m2(x[1]) : "", x[2] ? m2(x[2]) : ""], go: function () { K.openRec(e.go); } }; }); })), { right: [3, 4] }) : h("p", { class: "note" }, "No entry in this year."), pg.bar]); }
    else {
      var acc = sel(Object.keys(end).concat(BK.acc in end ? [] : [BK.acc]).sort(), BK.acc, "bk-acc", "Account"), open = T.balance("", K.iso(K.addDays(parse(from), -1)))[BK.acc] || 0, bal = open;
      acc.addEventListener("change", function () { BK.acc = acc.value; draw(); });
      var rr = []; all.forEach(function (e) { if (e.date < from || e.date > to) return; e.rows.forEach(function (x) { if (x[0] !== BK.acc) return; bal = r2(bal + x[1] - x[2]); rr.push({ c: [fmtDate(e.date), [e.what, e.who].filter(Boolean).join(", "), x[1] ? m2(x[1]) : "", x[2] ? m2(x[2]) : "", m2(bal)], go: function () { K.openRec(e.go); } }); }); });
      body = card(BK.acc, "scroll-text", [fld("Account", acc), tbl(["Date", "What", "Debit", "Credit", "Balance"], [["", "Before", "", "", m2(open)]].concat(rr, [{ tot: 1, c: ["", "Now", "", "", m2(bal)] }]), { right: [2, 3, 4] })]);
    }
    function draw() { P_books(root); }
    fill(root, h("div", { class: "bar" }, K.seg([["pl", "Profit and loss"], ["bs", "Balance sheet"], ["trial", "Trial balance"], ["day", "Day book"], ["ledger", "Ledger"]], BK.tab, function (v) { BK.tab = v; draw(); }, "Which book")), h("div", { class: "bar" }, ysel, btn(K.closedTo() ? "Closed to " + K.monL(K.closedTo()) : "Close a month", "lock", function () { K.closeSheet9(draw); }), btn("Quick entry", "zap", function () { K.nav("vouchers"); }), btn("Share", "share", function () { shareBooks(from, to); }, "")), body);
  });
  var P_books = function (root) { root.__draw(root); };
  (function () { var make = P.books; P.books = function () { var v = make(), r = v.refresh; v.el.__draw = function () { r(); }; return v; }; })();
  function shareBooks(from, to) {
    var name = "Account books " + K.dmy(from) + " to " + K.dmy(to), all = T.entries().filter(function (e) { return e.date >= from && e.date <= to; }), end = T.balance("", to), yr = T.balance(from, to);
    function sheets() {
      var a = K.xgrid("Trial balance", [40, 18, 18, 18]), b = K.xgrid("Day book", [14, 46, 34, 16, 16]);
      ["Account", "Debit", "Credit", "This year"].forEach(function (x, i) { a.put(1, i, x, "red"); });
      Object.keys(end).sort().forEach(function (k, n) { a.put(n + 2, 0, k, "t"); a.put(n + 2, 1, end[k] > 0 ? end[k] : 0, "n"); a.put(n + 2, 2, end[k] < 0 ? -end[k] : 0, "n"); a.put(n + 2, 3, yr[k] || 0, "n"); });
      ["Date", "What", "Account", "Debit", "Credit"].forEach(function (x, i) { b.put(1, i, x, "red"); });
      var r = 1; all.forEach(function (e) { e.rows.forEach(function (x) { r++; b.put(r, 0, K.xdate(e.date), "d"); b.put(r, 1, [e.what, e.who].filter(Boolean).join(", "), "t"); b.put(r, 2, x[0], "t"); b.put(r, 3, x[1], "n"); b.put(r, 4, x[2], "n"); }); });
      a.freeze = b.freeze = 1; return [a, b];
    }
    function pdf() {
      var c = K.newPdf(), part = function (t, sign) { return Object.keys(yr).filter(function (k) { return type(k) === t && Math.abs(yr[k]) > 0.004; }).map(function (k) { return [k, m2(yr[k] * sign)]; }); };
      K.letterhead(c, K.biz(), "ACCOUNT BOOKS", K.dmy(from) + " to " + K.dmy(to)); K.secHead(c, "PROFIT AND LOSS");
      K.table(c, [{ w: 130 }, { w: 49.6, a: "r" }], ["Account", "Rs."], part("in", -1).concat(part("out", 1).map(function (x) { return [x[0], "-" + x[1]]; })), {}); c.y += 5; K.secHead(c, "TRIAL BALANCE");
      K.table(c, [{ w: 99.6 }, { w: 40, a: "r" }, { w: 40, a: "r" }], ["Account", "Debit", "Credit"], Object.keys(end).sort().map(function (k) { return [k, end[k] > 0 ? m2(end[k]) : "", end[k] < 0 ? m2(-end[k]) : ""]; }), {}); K.footers(c, "Worked out from the records of J Fire Desk."); return c;
    }
    K.shareSheet9({ title: name, pdf: pdf, xls: sheets, name: name, dir: "Reports" });
  }


  page("budgets", function (root) {
    var b = (S.desk9 && S.desk9.budgets) || {}, m = K.thisMonth(), spent = {};
    S.expenses.forEach(function (e) { if ((e.date || "").slice(0, 7) === m) spent[e.cat || "Other"] = r2((spent[e.cat || "Other"] || 0) + num(e.amount)); });
    fill(root, card("Spending in " + K.monL(m), "layout-dashboard", [K.CATS.map(function (c) {
      var i = inp("bg-" + c, "number", b[c] || "", { inputmode: "decimal", min: "0", placeholder: "0", class: "price-in", "aria-label": "Budget for " + c }), n = num(b[c]), s = spent[c] || 0;
      i.addEventListener("change", function () { var x = Object.assign({}, b); if (num(i.value)) x[c] = num(i.value); else delete x[c]; K.write(function () { return K.db.doc("settings/desk9").set(Object.assign({}, S.desk9, { budgets: x })); }, "Budget saved"); });
      return h("div", { class: "readbox" }, h("div", { class: "row" }, h("span", null, h("b", null, c), h("small", null, h("br"), n ? money(s) + " of " + money(n) + (s > n ? ", " + money(s - n) + " too much" : "") : s ? money(s) + " spent, no budget" : "Nothing spent")), i), n ? K.prog(s / n) : null);
    }), h("p", { class: "note" }, "Type what you plan to spend in a month. The same numbers count for every month until you change them.")]));
  });

  page("cashplan", function (root) {
    var p = T.purse(), bal = r2(p.bank + p.cash), end = T.plus(56), list = [], add = function (d, a, t, go) { if (d < day()) d = day(); if (a && d <= end) list.push({ d: d, a: a, t: t, go: go }); };
    K.pendingBills().forEach(function (x) { add(iso(K.addDays(parse(x.i.date), 30)), x.p.left, "Invoice " + x.i.no + ", " + x.i.custName, function () { K.invoiceSheet(x.i); }); });
    K.toPay().forEach(function (x) { add(iso(K.addDays(parse(x.p.date), 30)), -x.i.left, "Bill of " + x.p.supplier, function () { K.purchaseSheet(x.p); }); });
    W("loans").forEach(function (r) { var x = T.loan(r); if (x.left) { add(x.next, -x.pay, "Instalment to " + r.name, function () { T.open(r); }); var n2 = iso(K.addMonths(parse(x.next), 1)); if (x.left > x.pay) add(n2, -x.emi, "Instalment to " + r.name, function () { T.open(r); }); } });
    W("repeats").forEach(function (r) { if (r.stage === "Active") add(iso(K.addDays(parse(r.next), 30)), T.amount(T.by.repeats, r), "Repeat bill, " + r.custName, function () { T.open(r); }); });
    var pay = W("staff").reduce(function (n, r) { return r.stage === "Left" ? n : n + num(r.basic) + num(r.extra); }, 0), e1 = K.today(); [1, 2].forEach(function (n) { add(iso(new Date(e1.getFullYear(), e1.getMonth() + n, 0)), -pay, "Salaries", function () { K.nav("payroll"); }); });
    list.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    var weeks = [], run = bal; for (var i = 0; i < 8; i++) { var a = T.plus(i * 7), z = T.plus(i * 7 + 6), inn = 0, out = 0; list.forEach(function (x) { if (x.d >= a && x.d <= z) x.a > 0 ? (inn += x.a) : (out -= x.a); }); run = r2(run + inn - out); weeks.push([fmtDate(a).replace(/ \d{4}$/, "").replace(/ /g, "\u00a0"), m2(inn), m2(out), m2(run)]); }
    var min = Math.min.apply(0, weeks.map(function (w) { return parseFloat(w[3].replace(/,/g, "")); }));
    fill(root, K.strip([["Bank and cash now", money(bal), "As in the books"], ["Lowest in 8 weeks", money(min), min < 0 ? "Collect some money first" : "Enough for what is planned"], ["After 8 weeks", money(run), "When everybody pays"]]),
      W("moves").some(function (r) { return /start/.test(r.kind); }) ? null : h("div", { class: "warnbox" }, ic("circle-alert"), h("span", null, "The books don't know yet how much was in the bank at the start. Write it under Cash and bank moves, then these numbers are right.")),
      card("Week by week", "calendar-clock", tbl(["Week from", "Comes in", "Goes out", "Then you have"], weeks, { right: [1, 2, 3] })), card("What it is made of", "list", rowsBox(list.map(function (x) { return K.lineBtn(x.a > 0 ? "banknote" : "coins", x.t, fmtDate(x.d), h("b", { class: "num" + (x.a < 0 ? " minus" : "") }, money(x.a)), x.go); }), "Nothing is planned.")), h("p", { class: "note" }, "Unpaid invoices and bills are expected 30 days after their date, late ones today."));
  });

  page("tds", function (root) {
    var a = S.receipts.filter(function (r) { return num(r.tds); }).sort(K.byDate), b = [];
    S.purchases.forEach(function (p) { (p.pays || []).forEach(function (x) { if (x.mode === "TDS cut") b.push({ p: p, x: x }); }); });
    var s = function (l, f) { return l.reduce(function (n, x) { return r2(n + f(x)); }, 0); };
    fill(root, K.strip([["Customers cut", money(s(a, function (r) { return num(r.tds); })), "Compare it with Form 26AS"], ["You cut", money(s(b, function (r) { return num(r.x.amount); })), "To pay to the government"]]),
      h("div", { class: "cols9" }, card("Cut by customers", "shield-check", rowsBox(a.map(function (r) { return K.lineBtn("receipt-text", r.from || "Customer", [r.invoiceNo, fmtDate(r.date)].filter(Boolean).join(", "), h("b", { class: "num" }, money(r.tds)), function () { K.paySheet(r); }); }), "None yet. When a customer cuts tax, type it in the payment under Tax cut by the customer.")), card("Cut from suppliers", "handshake", rowsBox(b.map(function (x) { return K.lineBtn("package-plus", x.p.supplier, [x.p.no, fmtDate(x.x.date)].filter(Boolean).join(", "), h("b", { class: "num" }, money(x.x.amount)), function () { K.purchaseSheet(x.p); }); }), "None yet. When you pay a supplier, choose TDS cut as the way it was paid for the tax part."))), h("p", { class: "note" }, "This list helps your accountant. The return itself is filed on the government site."));
  });

  /* checks of the books and the numbers */
  T.checks = function () {
    var out = [], put = function (ok, t, s, go) { out.push({ ok: ok, t: t, s: s, go: go }); }, twice = function (l, k) { var on = {}, bad = {}; l.forEach(function (x) { var y = K.custKey(k(x)); if (!y) return; if (on[y]) bad[k(x)] = 1; on[y] = 1; }); return Object.keys(bad); };
    var E = T.entries(), bad = E.filter(function (e) { return Math.abs(e.rows.reduce(function (n, x) { return r2(n + x[1] - x[2]); }, 0)) > 0.009; }); put(!bad.length, "Every entry has two equal sides", bad.length ? bad.map(function (e) { return e.what; }).slice(0, 4).join(", ") : plural(E.length, "entry", "entries") + " looked at");
    [["TAX INVOICE", "invoice"], ["QUOTATION", "quotation"], ["PROFORMA INVOICE", "proforma invoice"]].forEach(function (x) { var d = twice(S.invoices.filter(function (i) { return (i.docType || "TAX INVOICE") === x[0]; }), function (i) { return i.no; }); put(!d.length, "No " + x[1] + " number is used twice", d.length ? "Twice: " + d.join(", ") + ". Change one of them." : "", d.length ? function () { K.nav(x[0] === "QUOTATION" ? "quotes" : "bills"); } : null); });
    var nums = S.invoices.filter(function (i) { return (i.docType || "TAX INVOICE") === "TAX INVOICE"; }).map(function (i) { return /^(.*?)(\d+)$/.exec(i.no || ""); }).filter(Boolean).map(function (m) { return +m[2]; }).sort(function (a, b) { return a - b; }), gaps = []; nums.forEach(function (n, i) { if (i && n - nums[i - 1] > 1 && n - nums[i - 1] < 40) gaps.push(n - nums[i - 1] === 2 ? n - 1 : nums[i - 1] + 1 + " to " + (n - 1)); }); put(!gaps.length, "Invoice numbers run without a gap", gaps.length ? "Missing: " + gaps.slice(0, 6).join(", ") : "");
    var g = S.invoices.filter(function (i) { return i.custGstin && !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(i.custGstin); }); put(!g.length, "GST numbers have the right form", g.length ? g.slice(0, 5).map(function (i) { return i.custName; }).join(", ") : "", g.length ? function () { K.invoiceSheet(g[0]); } : null);
    var hs = S.invoices.filter(function (i) { return K.isBill(i) && (i.items || []).some(function (l) { return !l.sec && !l.hsn; }); }); put(!hs.length, "Every line on an invoice has an HSN or SAC code", hs.length ? plural(hs.length, "invoice") + " without: " + hs.slice(0, 5).map(function (i) { return i.no; }).join(", ") : "", hs.length ? function () { K.invoiceSheet(hs[0]); } : null);
    var fut = S.receipts.concat(S.expenses, S.purchases).filter(function (r) { return r.date > day(); }); put(!fut.length, "No payment, bill or expense has a date to come", fut.length ? plural(fut.length, "record") : "");
    var np = S.purchases.filter(function (p) { return !p.no; }); put(!np.length, "Purchase bills have their number", np.length ? np.slice(0, 4).map(function (p) { return p.supplier; }).join(", ") : "", np.length ? function () { K.purchaseSheet(np[0]); } : null);
    var b = T.purse(); put(b.cash > -1, "There is never less than no cash", b.cash > -1 ? "" : "Cash stands at " + money(b.cash) + ". Some cash that came in is not written down."); put(b.bank > -1, "The bank is not below zero", b.bank > -1 ? "" : "The bank stands at " + money(b.bank) + ". Add what was in it at the start, under Cash and bank moves.", b.bank > -1 ? null : function () { K.nav("moves"); });
    var st = K.stockData().list.filter(function (x) { return x.known && x.qty < 0; }); put(!st.length, "No item is below zero in the stock", st.length ? st.slice(0, 4).map(function (x) { return x.i.name; }).join(", ") : "", st.length ? function () { K.nav("stock"); } : null);
    var un = S.invoices.filter(function (i) { return i.ask && i.ask.length; }); put(!un.length, "Old papers that were read have been looked at", un.length ? plural(un.length, "paper") + " with a mark to check: " + un.slice(0, 5).map(function (i) { return i.no; }).join(", ") : "", un.length ? function () { K.invoiceSheet(un[0]); } : null);
    return out;
  };
  page("check", function (root) {
    var l = T.checks(), bad = l.filter(function (x) { return !x.ok; });
    fill(root, card(bad.length ? plural(bad.length, "thing") + " to look at" : "Everything is in order", bad.length ? "circle-alert" : "circle-check", h("ul", { class: "checks9" }, bad.concat(l.filter(function (x) { return x.ok; })).map(function (x) { return h("li", { class: x.ok ? "" : "no" }, ic(x.ok ? "circle-check" : "circle-alert"), h("div", null, h("b", null, x.t), x.s ? h("small", null, x.s) : null, x.go ? h("div", null, btn("Look", "arrow-right", x.go, "small")) : null)); }))));
  });

  /* ---------- 3. SALES ---------- */
  var CART = {}, CW = { cust: "", mode: "Cash", q: "" };
  page("counter", function (root) {
    var ids = Object.keys(CART), L = ids.map(function (id) { var i = K.byId(S.items, id); return i ? { itemId: id, desc: i.name, hsn: i.hsn || "", unit: i.unit || "Nos", qty: CART[id], rate: num(i.rate), gst: num(i.gst) } : null; }).filter(Boolean), k = K.calcInv({ items: L }, K.biz()), again = function () { K.views.counter.refresh(); };
    var q = h("input", { class: "search", type: "search", value: CW.q, id: "ctr-q", placeholder: "Search an item", "aria-label": "Search an item" }), grid = h("div", { class: "pos9" });
    function tiles() { var l = K.filterItems(CW.q, "All").filter(K.hasPrice); fill(grid, l.slice(0, 60).map(function (i) { return h("button", { type: "button", onclick: function () { CART[i.id] = (CART[i.id] || 0) + 1; again(); } }, h("span", null, i.name), h("small", null, money(i.rate) + " + GST"), CART[i.id] ? h("span", { class: "n" }, CART[i.id]) : null); })); if (!l.length) grid.replaceChildren(h("p", { class: "note" }, "Only items with a price show here. Add prices under Items.")); }
    q.addEventListener("input", function () { CW.q = q.value; tiles(); }); tiles();
    var who = inp("ctr-who", "text", CW.cust, { list: "ctr-c", placeholder: "Walk-in customer" }), mode = sel(K.MODES.slice(0, 5), CW.mode, "ctr-mode"); who.addEventListener("input", function () { CW.cust = who.value; }); mode.addEventListener("change", function () { CW.mode = mode.value; });
    fill(root, h("div", { class: "cols9" }, h("div", { class: "stack" }, q, grid), card("The bill", "shopping-cart", [K.custList("ctr-c"), L.length ? h("ul", { class: "flist" }, L.map(function (l) { return h("li", null, h("div", { class: "rowlab" }, h("span", { class: "grow" }, h("b", null, l.desc), h("small", null, l.qty + " x " + money(l.rate))), h("span", { class: "step9" }, K.iconBtn("minus", "One less", function () { if (--CART[l.itemId] < 1) delete CART[l.itemId]; again(); }, "soft"), h("b", null, l.qty), K.iconBtn("plus", "One more", function () { CART[l.itemId]++; again(); }, "soft")))); })) : h("p", { class: "note" }, "Tap an item to put it on the bill."),
      h("div", { class: "totals" }, h("div", null, h("span", null, "Without GST"), h("span", { class: "num" }, m2(k.taxable))), h("div", null, h("span", null, "GST"), h("span", { class: "num" }, m2(k.tax))), h("div", { class: "big" }, h("span", null, "To pay"), h("span", { class: "num" }, money(k.grand)))), h("div", { class: "grid2" }, fld("Customer", who), fld("Paid by", mode)),
      h("div", { class: "actions" }, btn("Take the money", "check", async function () {
        if (!L.length) { toast("Tap an item first", true); return; }
        var id = K.newId("invoices"), no = K.nextFor("TAX INVOICE"), c = K.everyCustomer().filter(function (x) { return K.custKey(x.name) === K.custKey(CW.cust); })[0] || {}, inv = { docType: "TAX INVOICE", copy: "(Original Copy)", no: no, date: day(), terms: "CASH", gstMode: "Auto", status: "Unpaid", custName: CW.cust.trim() || "Cash customer", custAddress: c.address || "", custGstin: c.gstin || "", custPhone: c.phone || "", custEmail: c.email || "", items: [{ sec: true, desc: "COUNTER SALE" }].concat(L), layout: "supply", heading: "SALE OF FIRE SAFETY EQUIPMENT", tc: K.usualTerms("TAX INVOICE"), made: K.stamp(), counter: true }, g = K.calcInv(inv, K.biz()).grand;
        var ok = await K.write(function () { return K.db.batch([{ path: "invoices/" + id, d: inv }, { path: "receipts/" + K.newId("receipts"), d: { date: day(), amount: g, from: inv.custName, mode: CW.mode, note: "Counter sale", invoiceId: id, invoiceNo: no, by: K.who(), created: K.stamp() } }]); }, "Bill " + no + " saved, " + money(g) + " received");
        if (ok) { window.JF_SYNC.queuePdf("invoices/" + id); CART = {}; CW.cust = ""; again(); K.shareSheet("invoices", K.byId(S.invoices, id) || Object.assign({ id: id }, inv)); }
      }, "primary"), L.length ? btn("Empty it", "x", function () { CART = {}; again(); }) : null)])));
  });

  page("collect", function (root) {
    var l = K.pendingBills(), late = l.filter(function (x) { return x.age > 30; }), sum = function (a) { return a.reduce(function (n, x) { return r2(n + x.p.left); }, 0); }, by = {};
    var out = h("div", { class: "stack" }), q = K.finder("collect", "customer or invoice", cards);
    function cards() {
      by = {}; l.filter(function (x) { return K.hits(x.i, K.found("collect")); }).forEach(function (x) { var k = K.custKey(x.i.custName); (by[k] = by[k] || { name: x.i.custName || "Customer", l: [], n: 0, age: 0 }).l.push(x); by[k].n = r2(by[k].n + x.p.left); by[k].age = Math.max(by[k].age, x.age); });
      var ks = Object.keys(by).sort(function (a, b) { return by[b].n - by[a].n; }); ks = K.order("collect", ks, function (k) { return { d: K.iso(K.addDays(K.today(), -by[k].age)), w: by[k].name, a: by[k].n }; }, "dwa", cards, q, "Highest amount first");
      fill(out, ks.length ? h("div", { class: "cards" }, ks.map(function (k) { var c = by[k]; return h("div", { class: "box" }, h("div", { class: "row" }, h("b", null, c.name), h("b", { class: "num" }, money(c.n))), h("ul", { class: "flist" }, c.l.map(function (x) { return K.lineBtn("receipt-text", (x.i.no || "Invoice") + ", " + money(x.p.left), plural(x.age, "day") + " since " + fmtDate(x.i.date), x.age > 30 ? pill("Late", "bad") : null, function () { K.invoiceSheet(x.i); }); })), h("div", { class: "actions" }, btn("Remind", "message-circle", function () { K.msgSheet(c.l[0].i); }, "dark small"), btn("Money came", "banknote", function () { K.paySheet(null, c.l[0].i); }, "small"))); })) : h("div", { class: "empty" }, l.length ? "Nothing matches." : "Everything is paid."));
    }
    fill(root, K.strip([["Open", money(sum(l)), plural(l.length, "invoice")], ["Over 30 days", money(sum(late)), plural(late.length, "invoice")], ["Over 90 days", money(sum(l.filter(function (x) { return x.age > 90; }))), "Call these first"]]), l.length > 2 ? q : null, out); cards();
  });

  page("advances", function (root) {
    var doc = {}; S.invoices.forEach(function (i) { doc[i.id] = i; });
    var l = S.receipts.filter(function (r) { var i = r.invoiceId && doc[r.invoiceId]; return r.kind !== "month" && num(r.amount) > 0 && (!r.invoiceId || (i && !K.isBill(i))); }).sort(K.byDate);
    fill(root, K.bar(btn("New advance", "plus", function () { K.paySheet(); }, "primary")), K.strip([["Held for customers", money(l.reduce(function (n, r) { return r2(n + num(r.amount)); }, 0)), "Not on an invoice yet"]]), card("Money before the bill", "wallet", rowsBox(l.map(function (r) { return K.lineBtn("wallet", r.from || "Customer", [fmtDate(r.date), r.mode, r.invoiceNo ? "on " + r.invoiceNo : "not linked"].join(", "), h("b", { class: "num" }, money(r.amount)), function () { K.paySheet(r); }); }), "No advance is open.")), h("p", { class: "note" }, "An advance on a proforma moves to the invoice you make from it. One that is not linked: open it and choose the invoice."));
  });

  page("paid", function (root) {
    var l = []; S.purchases.forEach(function (p) { (p.pays || []).forEach(function (x, n) { l.push({ p: p, x: x, n: n, date: x.date }); }); }); l.sort(K.byDate);
    var all = l, q = K.finder("paid", "supplier, bill or cheque number", draw), out = h("div", { class: "cols9" }), o = K.toPay(); fill(root, all.length > 2 ? q : null, out); draw();
    function draw() {
    var s = K.found("paid"); l = K.order("paid", all.filter(function (r) { return K.hits(r.p, s); }), function (r) { return { d: r.date, n: r.p.no, w: r.p.supplier, a: r.x.amount }; }, "dnwa", draw, q);
    var pg = K.paged(l, "paid9", 40, s, draw, root);
    fill(out, card("Still to pay", "alarm-clock", rowsBox(o.map(function (x) { return K.lineBtn("package-plus", x.p.supplier, [x.p.no, plural(x.age, "day") + " old"].filter(Boolean).join(", "), h("b", { class: "num" }, money(x.i.left)), function () { K.supplierPay(x.p); }); }), "Nothing is open.")), card("Paid", "banknote", [rowsBox(pg.rows.map(function (r) { return K.lineBtn("banknote", r.p.supplier, [fmtDate(r.x.date), r.x.mode, r.x.note || (r.p.no ? "bill " + r.p.no : "")].filter(Boolean).join(", "), h("b", { class: "num" }, money(r.x.amount)), function () { K.supplierPay(r.p, r.n); }); }), "No payment to a supplier yet."), pg.bar]));
    }
  });

  /* ---------- 4. PEOPLE AND SERVICE ---------- */
  var AT = { d: "" };
  page("attendance", function (root) {
    if (!AT.d) AT.d = day();
    var m = AT.d.slice(0, 7), rec = W("attendance").filter(function (r) { return r.month === m; })[0], days = (rec && rec.days) || {}, on = days[AT.d] || {}, ppl = W("staff").filter(function (p) { return p.stage !== "Left"; }), d = inp("at-day", "date", AT.d, { max: day() }), again = function () { K.views.attendance.refresh(); };
    d.addEventListener("change", function () { if (d.value) { AT.d = d.value; again(); } });
    function set(p, v) { var n = K.clone(days); n[AT.d] = Object.assign({}, n[AT.d]); if (v) n[AT.d][p.id] = v; return K.write(function () { return K.db.batch([{ path: "work/" + (rec ? rec.id : "attendance-" + m), d: Object.assign({ tool: "attendance", month: m, created: K.stamp() }, rec ? K.bare(rec) : {}, { days: n }) }]); }); }
    fill(root, h("div", { class: "bar" }, d, btn("Everybody is here", "check", function () { var n = K.clone(days); n[AT.d] = {}; ppl.forEach(function (p) { n[AT.d][p.id] = "Here"; }); return K.write(function () { return K.db.batch([{ path: "work/" + (rec ? rec.id : "attendance-" + m), d: Object.assign({ tool: "attendance", month: m, created: K.stamp() }, rec ? K.bare(rec) : {}, { days: n }) }]); }, "Written down for " + fmtDate(AT.d)); })),
      card(fmtDate(AT.d) + (AT.d === day() ? ", today" : ""), "calendar-clock", ppl.length ? h("ul", { class: "att9" }, ppl.map(function (p) { var off = W("leave").some(function (l) { return l.person === p.id && l.stage === "Approved" && l.fromDay <= AT.d && l.until >= AT.d; }); return h("li", null, h("span", null, h("b", null, p.name), h("small", null, h("br"), (off ? "on leave, " : "") + T.away(p.id, m) + " days away in " + K.monL(m))), K.seg([["Here", "Here"], ["Half", "Half day"], ["Away", "Away"]], on[p.id] || "", function (v) { set(p, v); }, "Attendance of " + p.name)); })) : [h("p", { class: "note" }, "Add the people who work here first."), h("div", null, btn("Add a person", "user-plus", function () { T.form("staff"); }, "primary"))]));
  });

  K.careList = function () {
    var out = T.dates().filter(function (x) { return x.kind === "care"; });
    S.amc.forEach(function (a) { if (a.nextService) out.push({ kind: "care", date: a.nextService, text: "AMC service at " + (a.client || "customer"), go: function () { K.amcSheet(a); } }); });
    S.warranties.forEach(function (w) { if (w.nextInspection) out.push({ kind: "care", date: w.nextInspection, text: "Yearly inspection at " + (w.custName || "customer"), go: function () { K.warrantySheet(w); } }); });
    S.amc.forEach(function (a) { if (a.renew) out.push({ kind: "care", date: a.renew, text: "AMC renewal of " + (a.client || "customer"), go: function () { K.amcSheet(a); } }); });
    S.amc.forEach(function (a) { if (a.renew) out.push({ kind: "care", date: a.renew, text: "AMC renewal of " + (a.client || "customer"), go: function () { K.amcSheet(a); } }); });
    return out.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  };
  page("servicedue", function (root) {
    var l = K.careList(), t = day(), z = T.plus(30), g = [["Late", l.filter(function (x) { return x.date < t; })], ["In the next 30 days", l.filter(function (x) { return x.date >= t && x.date <= z; })], ["Later", l.filter(function (x) { return x.date > z; }).slice(0, 40)]];
    fill(root, h("div", { class: "cols9" }, g.map(function (x) { return card(x[0] + " (" + x[1].length + ")", x[0] === "Late" ? "circle-alert" : "bell", rowsBox(x[1].map(function (y) { return K.lineBtn("wrench", y.text, fmtDate(y.date), pill(K.rel(T.until(y.date)), T.until(y.date) < 0 ? "bad" : T.until(y.date) < 8 ? "warn" : ""), y.go); }), "Nothing here.")); })), K.bar(btn("Plan a visit", "hard-hat", function () { K.visitSheet(null); }, "primary")));
  });

  /* ---------- 5. COMPANY ---------- */
  page("reports", function (root) {
    var F = K.flow(), months = [], m = K.thisMonth(), y = K.fyOf(m) + "-04-01", by = {}, it = {}; for (var i = 5; i >= 0; i--) months.push(K.addM(m, -i));
    /* what was sold this year, less what came back with a credit note. The same name in other letters counts as one */
    function sum(o, name, v) { var n = String(name || "").trim().replace(/\s+/g, " "), k = n.toLowerCase(), x = o[k] || (o[k] = { n: n, v: 0 }); x.v = r2(x.v + v); }
    function sold(v, who, sign) { sum(by, who || "Customer", sign * K.sums(v).taxable); (v.items || []).forEach(function (l) { if (!l.sec && K.lineAmt(l)) sum(it, String(l.desc || "Item").split("\n")[0], sign * K.lineAmt(l)); }); }
    S.invoices.forEach(function (v) { if (K.isBill(v) && (v.date || "") >= y) sold(v, v.custName, 1); });
    S.creditnotes.forEach(function (c) { if ((c.date || "") < y) return; var i = K.creditBill(c).i; sold(c, i ? i.custName : c.custName, -1); });
    var top = function (o) { return Object.keys(o).map(function (k) { return [o[k].n, o[k].v]; }).filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 8); }, q = S.invoices.filter(function (v) { return v.docType === "QUOTATION" && v.date >= y; }), won = q.filter(function (v) { return K.madeFrom(v).length; }), age = [["Up to 30 days", 0, 30], ["31 to 60 days", 31, 60], ["61 to 90 days", 61, 90], ["Over 90 days", 91, 99999]].map(function (a) { return [a[0], K.pendingBills().reduce(function (n, x) { return x.age >= a[1] && x.age <= a[2] ? r2(n + x.p.left) : n; }, 0)]; });
    fill(root, K.bar(K.takeBtn("invoices"), btn("Cash inflow report", "file-text", function () { K.reportSheet(); })), h("div", { class: "cols9" }, card("Billed, last six months", "trending-up", bars(months.map(function (x) { return [K.monL(x), F.billed[x] || 0]; }))), card("Received, last six months", "banknote", bars(months.map(function (x) { return [K.monL(x), F.get(x)]; }))), card("Best customers this year, less returns", "users", top(by).length ? bars(top(by)) : h("p", { class: "note" }, "No invoice this year yet.")), card("Best items this year, less returns", "package", top(it).length ? bars(top(it)) : h("p", { class: "note" }, "No invoice this year yet.")), card("Money still open, by age", "alarm-clock", bars(age)), card("Quotations this year", "file-text", [h("dl", { class: "facts9" }, h("dt", null, "Sent"), h("dd", null, q.length), h("dt", null, "Became an invoice"), h("dd", null, won.length + (q.length ? ", " + Math.round(won.length / q.length * 100) + "%" : ""))), q.length ? K.prog(won.length / q.length) : null])));
  });

  page("about", function (root) {
    var b = K.biz(), d = Object.assign({ about: "", links: [] }, S.desk9 && S.desk9.about ? S.desk9.about : {}), admin = K.isAdmin();
    var L = [["Website", /^https?:/.test(b.web) ? b.web : "https://" + b.web]].concat((d.links || []).map(function (x) { return [x.t, x.u]; }));
    function edit() {
      var a = K.area("ab-text", d.about, 5), l = K.area("ab-links", (d.links || []).map(function (x) { return x.t + " " + x.u; }).join("\n"), 5);
      K.openSheet("About the company", h("div", { class: "stack" }, fld("What the company does", a), fld("Links to your pages", l, "One on each line: the name, a space, then the address. For example: Instagram https://instagram.com/yourpage")), { foot: [btn("Save", null, async function () {
        var links = l.value.split("\n").map(function (x) { var m = /^(.*?)\s+(https:\/\/\S+)$/.exec(x.trim()); return m ? { t: m[1], u: m[2] } : null; }).filter(Boolean);
        if (links.length < l.value.split("\n").filter(function (x) { return x.trim(); }).length) { toast("Each line needs a name and an address that starts with https://", true); return; }
        if (await K.write(function () { return K.db.doc("settings/desk9").set(Object.assign({}, S.desk9, { about: { about: a.value.trim(), links: links } })); }, "Saved")) K.closeSheet();
      }, "primary grow")] });
    }
    fill(root, h("div", { class: "cols9" }, card("", "", [h("img", { class: "menulogo", src: window.JF_LOGO, alt: b.name, width: "290", height: "153", style: "max-width:290px" }), h("h2", null, b.name), h("p", { class: "sub" }, b.tagline), d.about ? h("p", { style: "white-space:pre-line" }, d.about) : null, h("dl", { class: "facts9" }, h("dt", null, "Address"), h("dd", null, b.address), h("dt", null, "Phone"), h("dd", null, b.phone), h("dt", null, "Email"), h("dd", null, b.email), h("dt", null, "GSTIN"), h("dd", null, b.gstin)), admin ? h("div", { class: "actions" }, btn("Change this page", "pencil", edit, "small"), btn("Company details", "settings", function () { K.nav("settings"); }, "small")) : h("p", { class: "note" }, "Only an admin can change this page.")]), card("Our pages", "link", h("ul", { class: "flist" }, L.map(function (x) { return h("li", null, h("a", { class: "rowlab", href: x[1], target: "_blank", rel: "noopener noreferrer", style: "text-decoration:none" }, ic("external-link"), h("span", { class: "grow" }, h("b", null, x[0]), h("small", null, x[1].replace(/^https?:\/\//, ""))), ic("chevron-right"))); })))));
  });

  page("import", function (root) {
    var row = function (icon, t, s, fn) { return K.lineBtn(icon, t, s, null, fn); };
    fill(root, h("div", { class: "cols9" }, card("Old papers", "file-text", h("ul", { class: "flist" }, row("upload", "Quotations and invoices", "PDF, photo, Excel or Word. You choose what each one becomes", function () { K.uploadOld(); }), row("package", "A price list or item list", "PDF, photo or Excel", function () { K.uploadItems(); }))), card("Lists from Excel", "file-spreadsheet", h("ul", { class: "flist" }, row("package", "Items", "Name, unit, price, GST and HSN", K.importItems), row("phone-incoming", "Leads", "From IndiaMART or your own list", K.importLeads), row("wallet", "Payments", "Money received in earlier months", K.importPayments)))));
  });

  page("choose", function (root) {
    var x = T.hidden(), admin = K.isAdmin();
    fill(root, h("p", { class: "note" }, admin ? "Untick a tool to hide it for the whole team. Its records stay, and you can show it again any time." : "Only an admin can change this."), admin ? K.bar(btn("Choose by my kind of business", "building", function () { K.openSettings("Your business"); })) : null, T.groups.map(function (g) {
      return card(g.title, g.icon, h("div", { class: "toolrow9" }, g.ids.map(function (id) { var t = T.by[id], c = h("input", { type: "checkbox", disabled: !admin || id === "choose" }); c.checked = x.indexOf(id) < 0; c.addEventListener("change", function () { var n = T.hidden().filter(function (i) { return i !== id; }); if (!c.checked) n.push(id); K.write(function () { return K.db.doc("settings/desk").set(Object.assign({}, S.desk, { hidden: n })); }); }); return h("label", null, h("span", { class: "sq" }, ic(t.icon)), h("span", null, h("b", null, t.name), h("small", null, t.hint)), c); })));
    }));
  });

  page("works", function (root) {
    var g = window.JF_SYNC.state().guest, row = function (ok, t, s) { return h("li", { class: ok ? "" : "no" }, ic(ok ? "circle-check" : "circle-alert"), h("div", null, h("b", null, t), h("small", null, s))); };
    fill(root, h("div", { class: "cols9" }, card("Works now", "circle-check", h("ul", { class: "checks9" }, [
      ["All tools in the menu", "Each one saves its records in the same Google Drive file, for the whole team"], ["Who is online, and the name on every change", "Needs Google Drive to be connected. The mark is renewed once a minute"], ["Reading old papers", "PDF, photo and Excel, on this device. Nothing is sent to another company"], ["Share", "PDF, Excel, download, mail through your Gmail, WhatsApp with a ready text"], ["View and folders", "Every paper shows on the screen first. Old PDFs, photos, .xlsx, CSV, Word and text files open here. Old .xls files and videos open in Google Drive"], ["Account books, TDS list, GST file", "Worked out from your records, for your accountant. The GST file is Excel"], ["UPI code on invoices", "Any UPI app can scan it. The money goes to the UPI ID in Settings"], ["Tally files", "Made to be imported in TallyPrime, and read from it. Try them first in a copy of your company"], ["Bank files", "Excel and CSV from your bank. PDF statements are not read"], ["Bar codes", "With the camera, or a USB scanner that types like a keyboard"], ["Languages", "English, Tamil, Hindi, Telugu and Kannada for the names on the screen. Longer explanations are in English"]].map(function (x) { return row(true, x[0], x[1]); }))),
      card("Not done by this app", "circle-alert", h("ul", { class: "checks9" }, [
        ["E-way bill and e-invoice numbers", "They come from the government site. You type the number in here"], ["GST and TDS returns", "Your accountant files them. The numbers are ready here"], ["Seeing by itself that a payment came", "You write down what came in, or bring in the file of your bank. The app does not touch the bank"], ["WhatsApp by itself", "The chat opens with the text, you press send"], ["Orders from the website or a marketplace", "You type them in under Online orders"], ["Handwriting", "Printed papers are read. Handwritten ones have to be typed"], ["News", "The headlines on Home were saved on one day. An admin can put notices there"]].map(function (x) { return row(false, x[0], x[1]); })))), g ? h("p", { class: "note" }, "This is the guest login. It has made-up records and never talks to Google.") : null);
  });
});

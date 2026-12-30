/* ==========================================================
   DESK HOME, new in version 9
   Home fits on one screen. On a computer it follows the dashboard picture: a line of time, a white, a red and a black box.
   On a phone the same numbers stand in fewer boxes, and as many tasks show as there is room for.

   PARTS
   1  What comes up: every date the desk watches
   2  Today: the quick tasks, made from the records that are due
   3  News and notices
   4  The boxes of Home
   5  Home itself, and how it is made to fit
   6  The page Today
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, num = K.num, r2 = K.r2, money = K.money, iso = K.iso, parse = K.parse, fmtDate = K.fmtDate, T = K.T9, W = T.rows, Y = window.JF_SYNC, day = T.day, plural = T.plural;

  /* ---------- 1. WHAT COMES UP ---------- */
  K.coming = function () {
    return K.once("coming9", function () {
      var out = T.dates().concat(K.careList().filter(function (x) { return T.dates().indexOf(x) < 0; })), t = day();
      K.followUps().forEach(function (x) { if (x.k !== "amc" && x.k !== "warranties") out.push({ kind: "work", date: iso(K.addDays(K.today(), x.d)), text: x.t + ", " + x.sub, go: x.go }); });
      K.pendingBills().forEach(function (x) { out.push({ kind: "in", date: iso(K.addDays(parse(x.i.date || t), 30)), text: (x.i.custName || "Customer") + ", " + money(x.p.left), go: function () { K.docMore(x.i); } }); });
      K.toPay().forEach(function (x) { out.push({ kind: "out", date: iso(K.addDays(parse(x.p.date || t), 30)), text: "Pay " + (x.p.supplier || "supplier") + ", " + money(x.i.left), go: function () { K.purchaseSheet(x.p); } }); });
      return out.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    });
  };

  /* ---------- 2. TODAY ----------
     High: late, or due today. Medium: due in the next two days, or somebody waits for a yes. Low: can be done today, but does not have to be.
     A tick on a saved task sets the task to Done. A tick on anything else takes it off the list for today, and the record stays as it is. */
  var TELL = { reminders: "Ask for the payment: ", leads: "Call ", visits: "Visit ", amc: "AMC service at ", warranties: "Yearly inspection at ", ends: "Warranty ends: " }, tickT = 0;
  function ticks() {
    var t = day(), a = {}, b = K.myself().ticks || {}; try { a = JSON.parse(Y.pref("ticks9") || "{}"); } catch (e) {}
    return a.d === t ? a.k || {} : b.d === t ? b.k || {} : {};
  }
  function keepTicks(k) {
    var x = { d: day(), k: k }; Y.pref("ticks9", JSON.stringify(x)); clearTimeout(tickT);
    if (!Y.guest) tickT = setTimeout(function () { K.saveMe({ ticks: x }).catch(function () {}); }, 5000);
  }
  function short(key) { var a = 5381, s = String(key); for (var i = 0; i < s.length; i++) a = ((a * 33) ^ s.charCodeAt(i)) >>> 0; return a.toString(36); }
  K.tasks9 = function () {
    var out = [], seen = {}, on = ticks(), put = function (key, d, text, go, o) {
      if (seen[key]) return; seen[key] = 1; o = o || {};
      out.push({ key: short(key), d: d, lvl: o.lvl || (d <= 0 ? "High" : d <= 2 ? "Medium" : "Low"), text: text, when: d === null ? o.when || "" : K.rel(d), late: d !== null && d < 0, go: go, rec: o.rec });
    }, bills = {};
    K.followUps().forEach(function (x) { if (x.d > 7) return; if (x.k === "reminders") bills[x.id] = 1; put(x.k + "/" + x.id, x.d, (x.k === "reminders" && / quoted/.test(x.sub) ? "Ask about the quotation: " : TELL[x.k] || "") + x.t, x.go); });
    T.dates().forEach(function (x) { var n = T.until(x.date); if (n > 7 || (x.kind !== "work" && n > 2)) return; put("d/" + x.text + x.date, n, x.text.replace(/^Task: /, ""), x.go, { rec: x.r && x.r.tool === "tasks" ? x.r : null }); });
    W("tasks").forEach(function (r) { if (r.stage === "Done" && on[short("done/" + r.id)]) put("done/" + r.id, r.due ? T.until(r.due) : 0, r.name, function () { T.open(r); }, { rec: r }); });
    T.checks().forEach(function (c) { if (!c.ok && /twice/.test(c.t)) put("c/" + c.t, null, c.t.replace(/^No /, "A "), c.go, { lvl: "High" }); });
    K.toPay().forEach(function (x) { var n = T.until(iso(K.addDays(parse(x.p.date || day()), 30))); if (n <= 0) put("p/" + x.p.id, n, "Pay " + (x.p.supplier || "the supplier") + " " + money(x.i.left), function () { K.purchaseSheet(x.p); }); });
    K.pendingBills().forEach(function (x) { if (x.age > 30 && !bills[x.i.id]) put("b/" + x.i.id, 30 - x.age, "Collect " + money(x.p.left) + " from " + (x.i.custName || "the customer"), function () { K.docMore(x.i); }, { lvl: x.age > 60 ? "High" : "Medium" }); });
    T.waiting().forEach(function (x) { put("w/" + x.r.id, null, "Say yes or no: " + T.title(x.t, x.r), function () { T.open(x.r); }, { lvl: "Medium", when: x.kind }); });
    S.invoices.forEach(function (i) { if (i.ask && i.ask.length) put("q/" + i.id, null, "Check " + K.label9("invoices", i) + ", read from an old paper", function () { K.invoiceSheet(i); }, { lvl: "Low" }); });
    K.stockData().low.forEach(function (x) { put("s/" + x.i.id, null, "Order more " + x.i.name, function () { K.nav("stock"); }, { lvl: "Low", when: K.qtyT(x.qty) + " left" }); });
    notices().forEach(function (n) { put("n/" + n.id, null, "Read: " + n.name, function () { T.open(n); }, { lvl: "Medium", when: "Notice" }); });
    var RANK = { High: 0, Medium: 1, Low: 2 };
    out.forEach(function (x) { x.on = !!on[x.key]; });
    return out.sort(function (a, b) { return a.on - b.on || RANK[a.lvl] - RANK[b.lvl] || (a.d === null ? 0 : a.d) - (b.d === null ? 0 : b.d); });
  };
  async function tick(x, on) {
    var k = Object.assign({}, ticks());
    if (x.rec) {
      var y = K.byId(S.work, x.rec.id) || x.rec;
      if (on) k[short("done/" + y.id)] = 1; else delete k[short("done/" + y.id)];
      keepTicks(k);
      if (!(await T.save(Object.assign({}, y, { stage: on ? "Done" : "To do" }), [], on ? "Task done" : "Task is open again"))) K.refresh();
      return;
    }
    if (on) k[x.key] = 1; else delete k[x.key];
    keepTicks(k); if (on) K.toast("Ticked for today. The record itself stays as it is."); K.refresh();
  }
  function row(x) {
    var c = h("input", { type: "checkbox", "aria-label": "Done: " + x.text }); c.checked = x.on; c.addEventListener("change", function () { tick(x, c.checked); });
    return h("li", { class: "task9" + (x.on ? " on" : "") }, h("label", null, c), h("button", { type: "button", onclick: x.go }, h("em", { class: "l" + x.lvl }, x.lvl), h("b", null, x.text), h("small", { class: x.late && !x.on ? "minus" : "" }, x.when)));
  }

  /* ---------- 3. NEWS AND NOTICES ----------
     Real headlines, read at their source and saved on one day. They go away by themselves when they get old. Notices of the team stand before them. */
  var NEWS = { saved: "2026-12-30", days: 45, list: [
    ["Building rules", "The new national building standard, NBCS 2026, binds only where a state or city takes it into its own rules", "ANPC", "2026-12-05", "https://anpcpmc.com/nbcs-2026-state-adoption-status/"],
    ["E-way bills", "From 1 January, e-way bill numbers grow from 12 to 14 digits", "Kashmir Despatch", "2026-12-19", "https://kashmirdespatch.com/gst-from-1-january-2027-what-changes-for-businesses/"],
    ["Hospitals", "New Health Ministry guidelines ask hospitals for regular fire drills and audits", "Outlook India", "2026-05-05", "https://www.outlookindia.com/healthcare-spotlight/hospitals-told-to-step-up-fire-safety-as-govt-unveils-revised-2026-guidelines"]
  ] }, newsAt = 0;
  function notices() { var t = day(); return W("notices").filter(function (n) { return !n.until || n.until >= t; }).sort(K.byDate); }
  function news() {
    var l = notices().slice(0, 3).map(function (n) { return { t: n.name, h: n.name, s: n.text, d: n.date, note: n, u: /^https:\/\//.test(n.link || "") ? n.link : "" }; });
    if (K.diffDays(K.today(), parse(NEWS.saved)) <= NEWS.days) l = l.concat(NEWS.list.slice(0, 3 - Math.min(2, l.length)).map(function (x) { return { t: x[0], h: x[1], s: x[2], d: x[3], u: x[4] }; }));
    if (!l.length) return null;
    var box = h("section", { class: "news9", "aria-label": "News and notices" });
    function draw() {
      var x = l[newsAt % l.length], n = newsAt % l.length;
      box.replaceChildren(h("div", { class: "n-top" }, h("span", { class: "n-pic" }, ic(x.note ? "bell" : "scroll-text")), h("div", null, h("h2", null, x.h), x.u && !x.note ? h("a", { href: x.u, target: "_blank", rel: "noopener noreferrer" }, x.s + ", " + fmtDate(x.d)) : h("small", null, x.s)), x.u ? h("a", { class: "n-read", href: x.u, target: "_blank", rel: "noopener noreferrer", "aria-label": "Read this at " + x.s }, "Read", ic("arrow-up-right")) : h("button", { class: "n-read", type: "button", onclick: function () { T.open(x.note); } }, "Open")),
        l.length > 1 ? h("div", { class: "n-steps" }, l.map(function (y, i) { return h("button", { type: "button", "aria-pressed": String(i === n), class: i <= n ? "on" : "", onclick: function () { newsAt = i; draw(); } }, h("i"), h("b", null, y.t), h("span", null, y.note ? "Notice" : fmtDate(y.d))); })) : "",
        h("div", { class: "n-foot" }, h("span", null, l.some(function (y) { return !y.note; }) ? "Headlines saved on " + fmtDate(NEWS.saved) : ""), K.isAdmin() ? h("button", { type: "button", onclick: function () { T.form("notices"); } }, "Add a notice") : h("span")));
    }
    draw(); return box;
  }

  /* ---------- 4. THE BOXES OF HOME ---------- */
  function numbers() {
    var ym = K.thisMonth(), F = K.flow(), pr = K.profitData().month(ym), p = T.purse(), open = K.pendingBills(), all = 0, late = 0, billed = 0, left = 0, ms = [];
    open.forEach(function (x) { all = r2(all + x.p.left); if (x.age > 30) late = r2(late + x.p.left); });
    S.invoices.forEach(function (i) { if (K.isBill(i) && (i.date || "").slice(0, 7) === ym) { var y = K.payInfo(i); billed = r2(billed + y.g); left = r2(left + y.left); } });
    for (var i = -5; i <= 0; i++) { var m = K.addM(ym, i), d = K.profitData().month(m); ms.push({ m: K.monS(m).split(" ")[0], sale: Math.max(0, r2(d.sales - d.credit)), got: Math.max(0, F.get(m)) }); }
    return { ym: ym, sale: pr.sales - pr.credit, months: ms, open: open, all: all, late: late, billed: billed, paid: r2(billed - left), got: F.get(ym), profit: pr.known ? money(pr.profit) : "Not known", balance: W("moves").some(function (r) { return /start/.test(r.kind); }) ? p.bank + p.cash : null };
  }
  function head(title, icon, go, label) { return h("header", null, h("h2", null, title), go ? h("button", { type: "button", "aria-label": label || "Open " + title, title: label || "Open", onclick: go }, ic(icon || "arrow-up-right")) : null); }
  var NS = "http://www.w3.org/2000/svg";
  function svg(box, html, cls) { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", box); s.setAttribute("aria-hidden", "true"); if (cls) s.setAttribute("class", cls); s.innerHTML = html; return s; }
  /* a soft line through the last six months */
  function wave(v) {
    var top = Math.max.apply(0, v.concat([1])), x = function (i) { return 6 + i * 188 / (v.length - 1); }, y = function (n) { return 54 - n / top * 46; }, d = "M" + x(0) + " " + y(v[0]);
    for (var i = 1; i < v.length; i++) { var a = (x(i - 1) + x(i)) / 2; d += "C" + a + " " + y(v[i - 1]) + " " + a + " " + y(v[i]) + " " + x(i) + " " + y(v[i]); }
    var s = svg("0 0 200 60", '<path class="base" d="M0 58H200"/><path class="fill" d="' + d + "V58H6Z" + '"/><path class="line" d="' + d + '"/>', "wave9"); s.setAttribute("preserveAspectRatio", "none"); return s;
  }
  function ring(p, month) { var c = 2 * Math.PI * 42; return h("div", { class: "ring9", title: "Paid part of the bills of " + month }, svg("0 0 100 100", '<circle cx="50" cy="50" r="42"/><circle class="on" cx="50" cy="50" r="42" stroke-dasharray="' + (c * p).toFixed(1) + " " + c.toFixed(1) + '" transform="rotate(-90 50 50)"/>'), h("span", null, h("b", null, Math.round(p * 100) + "%"), "paid")); }
  function bars(ms, k) { var top = Math.max.apply(0, ms.map(function (m) { return m[k]; }).concat([1])); return h("div", { class: "sticks9" }, ms.map(function (m) { return h("div", { title: m.m + ", " + money(m[k]) }, h("i", { style: "height:" + Math.max(3, m[k] / top * 100).toFixed(1) + "%" }), h("small", null, m.m)); })); }
  /* the red box: the money that still has to come in. The ring shows how much of this month's bills is paid. It keeps its red in dark mode too. */
  function redBox(N) {
    var p = N.billed ? N.paid / N.billed : 1, f = function (v, name, go) { return h("button", { type: "button", onclick: function () { K.nav(go); } }, h("small", null, name), h("b", null, v)); }, go = function () { K.nav("collect"); };
    return h("section", { class: "red9", "aria-label": "Money to collect" }, h("header", null, h("h2", null, "To collect"), h("button", { type: "button", "aria-label": "Open Money to collect", title: "Money to collect", onclick: go }, ic("arrow-up-right"))),
      h("div", { class: "r-main" }, h("div", null, h("div", { class: "r-big" }, money(N.all)), h("small", null, N.open.length ? "from " + plural(N.open.length, "bill") : "everything is paid")), N.billed ? ring(p, K.monL(N.ym).split(" ")[0]) : null),
      h("div", { class: "r-foot" }, h("small", null, N.late ? money(N.late) + " is late" : "Nothing is late")),
      h("div", { class: "r-three" }, f(money(N.sale), "Sales, " + K.monS(N.ym).split(" ")[0], "overview"), f(money(N.got), "Received", "cash"), f(N.profit, "Profit", "profit")));
  }
  function trendBox(N) {
    var a = N.months[4].sale, b = N.months[5].sale, c = a ? Math.round((b - a) / a * 100) : null, li = function (name, v, go) { return h("button", { type: "button", onclick: function () { K.nav(go); } }, h("i"), h("span", null, name), h("b", null, v)); };
    return h("section", { class: "c9 trend9" }, head("Sales in " + K.monL(N.ym).split(" ")[0], "layout-dashboard", function () { K.nav("overview"); }, "More numbers"),
      h("div", { class: "t-big" }, money(N.sale)), h("small", null, c === null ? "before GST" : c === 0 ? "the same as " + N.months[4].m : Math.abs(c) + "% " + (c > 0 ? "more" : "less") + " than " + N.months[4].m + " so far"), wave(N.months.map(function (m) { return m.sale; })), h("div", { class: "t-m" }, N.months.map(function (m) { return h("small", null, m.m); })),
      h("div", { class: "t-rows" }, li("Received", money(N.got), "cash"), li("Profit", N.profit, "profit"), N.balance === null ? null : li("Balance", money(N.balance), "books")));
  }
  /* the papers that were changed last, by name */
  function lastBox() {
    var seen = {}, l = Y.changes(60).filter(function (x) { if (seen[x.path] || x.a === "delete" || x.gone || /^(people|settings)/.test(x.path)) return false; seen[x.path] = 1; var c = x.path.split("/"); return !!K.byId(S[c[0]] || [], c[1]); }).slice(0, 5), have = l.map(function (x) { return x.path; });
    var items = l.map(function (x) { var c = x.path.split("/"), r = K.byId(S[c[0]], c[1]); return { t: K.label9(c[0], r), s: K.nameOf(x.b) + ", " + K.when9(x.t), c: c[0], go: function () { K.openRec(x.path); } }; });
    S.invoices.slice().sort(K.byDate).forEach(function (r) { if (items.length < 5 && have.indexOf("invoices/" + r.id) < 0) items.push({ t: K.label9("invoices", r), s: r.custName || "", c: "invoices", go: function () { K.invoiceSheet(r); } }); });
    return h("section", { class: "c9 last9" }, h("header", null, h("button", { class: "f-go", type: "button", "aria-label": "Open the files", title: "Files", onclick: function () { K.nav("files"); } }, ic("folder-open")), h("h2", null, "Changed last"), h("button", { type: "button", "aria-label": "Open the history", title: "History", onclick: function () { K.nav("history"); } }, ic("history"))),
      h("ul", null, items.map(function (x) { return h("li", null, h("button", { type: "button", onclick: x.go }, h("i", { class: x.c === "invoices" ? "" : "o" }, ic(x.c === "items" ? "package" : x.c === "customers" ? "users" : "file-text")), h("span", null, h("b", null, x.t), h("small", null, x.s)))); })));
  }
  /* the wide black box: money that is still open, service that is due, and what came in by month */
  function darkBox(N) {
    var care = K.careList(), t = day(), soon = care.filter(function (x) { return x.date <= T.plus(30); }), late = soon.filter(function (x) { return x.date < t; }).length, next = care.filter(function (x) { return x.date >= t; })[0] || care[0], names = [];
    N.open.forEach(function (x) { var n = x.i.custName || "Customer"; if (names.indexOf(n) < 0) names.push(n); });
    var part = function (title, sub, faces, label, p, right, foot, go) { return h("button", { class: "d-part", type: "button", onclick: go }, h("b", null, title), h("small", null, sub), h("span", { class: "faces9" }, faces.slice(0, 3).map(function (n) { return h("i", null, n.charAt(0).toUpperCase()); }), faces.length > 3 ? h("i", { class: "more" }, "+" + (faces.length - 3)) : null), h("span", { class: "d-p" }, h("small", null, label), h("small", null, right), h("i", null, h("b", { style: "width:" + (p * 100).toFixed(0) + "%" }))), h("span", { class: "d-foot" }, foot)); };
    return h("section", { class: "dark9", "aria-label": "Money and service" },
      part("Who still has to pay", names.length ? names.join(", ") : "Nobody, everything is paid", names, "Not late yet", N.all ? (N.all - N.late) / N.all : 1, N.all ? Math.round((N.all - N.late) / N.all * 100) + "%" : "100%", [ic("file-text"), plural(N.open.length, "bill"), ic("alarm-clock"), N.late ? money(N.late) + " late" : "none late"], function () { K.nav("collect"); }),
      part("Service due", next ? next.text + ", " + fmtDate(next.date) : "Nothing is planned", soon.map(function (x) { return x.text.replace(/^.*?(at|:) /, ""); }), "On time", soon.length ? (soon.length - late) / soon.length : 1, soon.length ? Math.round((soon.length - late) / soon.length * 100) + "%" : "100%", [ic("wrench"), soon.length + " in 30 days", ic("alarm-clock"), late ? late + " late" : "none late"], function () { K.nav("servicedue"); }),
      h("button", { class: "d-bars", type: "button", onclick: function () { K.nav("cash"); } }, h("b", null, "Received by month"), bars(N.months, "got")));
  }
  /* the line of time: what was made, and what comes, by day, week or month of the year */
  var TV = { by: Y.pref("time9") || "week", at: 0 }, ROWS = [["quote", "Quotations"], ["invoice", "Invoices"], ["bill", "Billing"], ["work", "Other work"], ["due", "Coming up"]];
  function timeBox(again) {
    var t = day(), cols = [], from, title, i, d;
    if (TV.by === "week") { from = K.addDays(parse(t), -((parse(t).getDay() + 6) % 7) + 7 * TV.at); for (i = 0; i < 7; i++) { d = iso(K.addDays(from, i)); cols.push({ a: d, b: d, t: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i] + " " + +d.slice(8) }); } title = fmtDate(cols[0].a) + " to " + fmtDate(cols[6].a); }
    else if (TV.by === "month") { from = iso(K.addMonths(parse(t.slice(0, 7) + "-01"), TV.at)); var end = iso(K.addDays(K.addMonths(parse(from), 1), -1)), last = +end.slice(8); for (i = 1; i <= last; i += 7) { var e = Math.min(last, i + 6), p2 = function (n) { return from.slice(0, 8) + ("0" + n).slice(-2); }; cols.push({ a: p2(i), b: p2(e), t: i + " to " + e }); } title = K.monL(from.slice(0, 7)); }
    else { var y = +t.slice(0, 4) + TV.at; for (i = 1; i <= 12; i++) { d = y + "-" + ("0" + i).slice(-2); cols.push({ a: d + "-01", b: d + "-31", t: K.monS(d).split(" ")[0] }); } title = String(y); }
    var n = cols.length, all = K.events9(), step = function (x) { return function () { TV.at += x; again(); }; };
    var rows = ROWS.map(function (r) {
      var cell = cols.map(function (c) { return all.filter(function (e) { return e.kind === r[0] && e.date >= c.a && e.date <= c.b; }); });
      return h("div", { class: "z-row" }, h("span", null, r[1]), h("div", null, cell.map(function (l, i) {
        if (!l.length) return null;
        var w = 1; if (TV.by === "week") while (w < 2 && i + w < n && !cell[i + w].length) w++; if (i === n - 1 && !cell[i - 1].length && TV.by === "week") { w = 2; i = n - 2; }
        var who = []; l.forEach(function (e) { var x = (e.title || e.what).charAt(0).toUpperCase(); if (who.indexOf(x) < 0) who.push(x); });
        return h("button", { type: "button", class: r[0], style: "left:" + (i / n * 100).toFixed(2) + "%;width:" + (w / n * 100).toFixed(2) + "%", title: l.length === 1 ? l[0].what + ", " + l[0].title : r[1] + ", " + l.length, onclick: function () { if (l.length === 1) l[0].go(); else K.openDay9(l[0].date, TV.by === "week" ? "week" : "month"); } }, h("b", null, l.length === 1 ? l[0].title || l[0].what : TV.by === "year" ? l.length : l.length + (l.length > 1 && w > 1 ? " entries" : "")), TV.by === "week" ? who.slice(0, w > 1 ? 2 : 1).map(function (x) { return h("i", null, x); }) : null);
      })));
    }), now = cols.findIndex(function (c) { return t >= c.a && t <= c.b; });
    return h("section", { class: "time9", "aria-label": "Work by date" }, h("header", null, h("button", { class: "z-date", type: "button", onclick: function () { K.openDay9(t); } }, ic("calendar"), title), h("button", { class: "z-step", type: "button", "aria-label": "Earlier", onclick: step(-1) }, ic("chevron-left")), h("button", { class: "z-step", type: "button", "aria-label": "Later", onclick: step(1) }, ic("chevron-right")), h("div", { class: "z-by" }, [["week", "Week"], ["month", "Month"], ["year", "Year"]].map(function (v) { return h("button", { type: "button", "aria-pressed": String(TV.by === v[0]), onclick: function () { TV.by = v[0]; TV.at = 0; Y.pref("time9", v[0]); again(); } }, v[1]); }))),
      h("div", { class: "z-body", style: "--n:" + n }, now >= 0 ? h("div", { class: "z-now" }, h("i", { style: "left:" + ((now + 0.5) / n * 100).toFixed(2) + "%" })) : null, rows, h("div", { class: "z-row z-foot" }, h("span"), h("div", null, cols.map(function (c, i) { return h("small", { class: i === now ? "now" : "" }, c.t); })))));
  }
  /* the two small boxes of the phone. Which two, each person chooses with the three dots */
  var TW = "MTWTFSS".split("");
  function two(n) { return ("0" + n).slice(-2); }
  function mon(d) { return (parse(d).getDay() + 6) % 7; }
  function dates(list, none, all) { if (!list.length) return h("p", { class: "w-none" }, none); return [h("ul", { class: "w-list" }, list.slice(0, 3).map(function (x) { var n = T.until(x.date); return h("li", null, h("button", { type: "button", onclick: x.go }, h("b", { class: n < 0 ? "late" : "" }, K.rel(n)), h("span", null, x.text))); })), list.length > 3 && all ? h("button", { class: "w-all", type: "button", onclick: function () { K.nav(all); } }, "See all " + list.length) : null]; }
  var KIND = [["calendar", "Calendar", "calendar"], ["clock", "Clock", "alarm-clock"], ["due", "Due dates", "banknote"], ["care", "Service due", "wrench"]], clockT = 0;
  function clock() {
    var t = K.now(), hh = t.getHours(), mm = t.getMinutes(), NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), g = ""; s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 12; i++) g += '<path d="M50 ' + (i % 3 ? 7 : 6) + "v" + (i % 3 ? 4 : 8) + '" transform="rotate(' + i * 30 + ' 50 50)"/>';
    s.innerHTML = '<circle cx="50" cy="50" r="48"/>' + g + '<path class="hand" d="M50 53V27" transform="rotate(' + (hh * 30 + mm / 2) + ' 50 50)"/><path class="hand thin" d="M50 55V15" transform="rotate(' + mm * 6 + ' 50 50)"/><circle class="pin" cx="50" cy="50" r="3.4"/>';
    var box = h("div", { class: "w-clock" }, s, h("div", null, h("b", null, (hh % 12 || 12) + ":" + two(mm), h("small", null, hh < 12 ? "AM" : "PM")), h("span", null, ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][t.getDay()] + ", " + fmtDate(iso(t)))));
    clearTimeout(clockT); clockT = setTimeout(function () { if (box.isConnected && !document.hidden) box.replaceWith(clock()); }, (60 - t.getSeconds()) * 1000 + 50);
    return box;
  }
  var BODY = {
    calendar: function () {
      var t = day(), ym = t.slice(0, 7), first = ym + "-01", n = new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate(), has = {}, cell = function (d) { return h("i", { class: d === t ? "now" : has[d] ? "has" : "" }, +d.slice(8)); }, names = function () { return TW.map(function (x) { return h("u", null, x); }); }, m = [], w = [], i;
      K.events9().forEach(function (e) { has[e.date] = 1; });
      for (i = 0; i < mon(first); i++) m.push(h("i")); for (i = 1; i <= n; i++) m.push(cell(ym + "-" + two(i))); for (i = 0; i < 7; i++) w.push(cell(iso(K.addDays(parse(t), i - mon(t)))));
      return h("div", { class: "w-pair" }, h("button", { class: "w-cal", type: "button", "aria-label": "Open the calendar", onclick: function () { K.nav("calendar"); } }, h("b", null, K.monL(ym)), h("span", { class: "w-days w-month" }, names(), m), h("span", { class: "w-days w-week" }, names(), w)), h("div", { class: "w-next" }, dates(K.coming().filter(function (x) { return x.date >= t; }), "Nothing comes up.")));
    },
    clock: clock, due: function () { return dates(K.coming().filter(function (x) { return x.kind === "in" || x.kind === "out"; }), "No payment is due.", "collect"); }, care: function () { return dates(K.careList(), "No service is due. Dates come from AMC, warranties, equipment and vehicles.", "servicedue"); }
  };
  function widgets() {
    var w = K.myself().widgets || JSON.parse(Y.pref("wid9") || "null") || ["calendar", "care"];
    return h("div", { class: "wids" }, [0, 1].map(function (n) {
      var k = KIND.filter(function (x) { return x[0] === w[n]; })[0] || KIND[n];
      return h("section", { class: "wid" + (/due|care/.test(k[0]) ? " w-three" : "") }, h("header", null, h("h2", null, ic(k[2]), h("span", null, k[1])), h("button", { type: "button", "aria-label": "Change this widget, now " + k[1], onclick: function () {
        K.openSheet("Choose a widget", h("div", { class: "make" }, KIND.map(function (x) { return h("button", { type: "button", "aria-pressed": String(x[0] === k[0]), onclick: function () { var v = w.slice(); v[n] = x[0]; Y.pref("wid9", JSON.stringify(v)); K.saveMe({ widgets: v }); K.closeSheet(function () { K.refresh(); }); } }, ic(x[2]), x[1]); })), { guard: false });
      } }, ic("ellipsis"))), BODY[k[0]]());
    }));
  }
  /* the tools this person uses most: the first four, then the next four */
  function often() {
    var l = K.often9(8), mk = function (title, ids) { return h("section", { class: "c9 use9" }, h("h2", null, title), h("div", null, ids.map(function (id) { var t = T.by[id]; return h("button", { type: "button", onclick: function () { K.openTool(id); } }, h("i", null, ic(t.icon)), h("span", null, t.name)); }))); };
    return h("div", { class: "uses9", id: "often9" }, mk("Used most", l.slice(0, 4)), mk("Also used often", l.slice(4, 8)));
  }
  function todayBox() {
    var l = K.tasks9(), left = l.filter(function (x) { return !x.on; }).length;
    return h("section", { class: "c9 today9", id: "today9" }, h("header", null, h("h2", null, "Quick tasks today", left ? h("em", null, left) : null), h("button", { class: "all9", type: "button", onclick: function () { K.nav("today"); } }, "See all", ic("arrow-up-right"))), l.length ? h("ul", null, l.slice(0, 7).map(row)) : h("p", { class: "note" }, "Nothing waits today."));
  }

  /* ---------- 5. HOME ---------- */
  K.homeView9 = function () {
    var root = h("div", { class: "home9" }), wide = matchMedia("(min-width: 1000px)"), t = 0;
    function draw() {
      if (wide.matches) {
        var N = numbers(), time = timeBox(function re() { var n = timeBox(re); time.replaceWith(n); time = n; });
        K.fill(root, todayBox(), time, trendBox(N), redBox(N), lastBox(), often(), darkBox(N));
      } else { var M = numbers(); K.fill(root, todayBox(), redBox(M), trendBox(M), widgets(), often()); }
      fit();
    }
    /* as many tasks as there is room for. When even two are too many, the smaller boxes lose a line */
    function fit() {
      if (!root.isConnected) return;
      var list = root.querySelectorAll(".today9 li"), top = root.getBoundingClientRect().top + scrollY, n, c, wn = innerWidth < 1500 ? 3 : 4;
      root.className = "home9 fits"; root.style.setProperty("--top9", Math.round(top) + "px");
      var over = function () { return root.scrollHeight > root.clientHeight + 1 || Array.prototype.some.call(root.children, function (x) { return x.scrollHeight > x.clientHeight + 2 && getComputedStyle(x).display !== "none"; }); }, show = function (n) { list.forEach(function (x, i) { x.hidden = i >= n; }); };
      for (c = 0; c < 4; c++) {
        if (c) root.classList.add("cut" + c);
        for (n = wide.matches ? wn : Math.min(7, list.length); n >= (wide.matches ? wn : c ? 2 : 3); n--) { show(n); if (!over()) return; }
      }
      root.classList.remove("fits");
    }
    var again = function () { clearTimeout(t); t = setTimeout(function () { if (root.isConnected) fit(); }, 60); };
    addEventListener("resize", again); wide.addEventListener("change", function () { if (root.isConnected) draw(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
    return { title: function () { return "Welcome, " + K.nameOf(Y.state().guest ? "guest" : Y.state().email); }, sub: function () { return K.longDate(day()) + (Y.guest ? ", guest login with sample records" : ""); }, el: root, refresh: draw };
  };

  /* ---------- 6. THE PAGE TODAY ---------- */
  K.pages9.today = function () {
    var root = h("div", { class: "stack" });
    return { title: function () { return "Today"; }, sub: function () { return K.longDate(day()); }, el: root, refresh: function () {
      var l = K.tasks9(), g = function (t, x, s) { return x.length ? h("section", { class: "c9 today9" }, h("header", null, h("h2", null, t, h("em", null, x.length)), s ? h("small", null, s) : null), h("ul", null, x.slice(0, 12).map(row)), x.length > 12 ? h("small", { class: "sub" }, x.length - 12 + " more come up when these are done.") : null) : null; }, open = l.filter(function (x) { return !x.on; });
      K.fill(root, h("div", { class: "cols9" }, h("div", { class: "stack" }, g("High", open.filter(function (x) { return x.lvl === "High"; }), "late or due today"), g("Medium", open.filter(function (x) { return x.lvl === "Medium"; }), "in the next two days"), open.length ? null : h("p", { class: "note" }, "Nothing waits today.")), h("div", { class: "stack" }, g("Low", open.filter(function (x) { return x.lvl === "Low"; }), "when there is time"), g("Ticked today", l.filter(function (x) { return x.on; })), news())), K.bar(btn("New task", "plus", function () { T.form("tasks"); }, "primary"), btn("Calendar", "calendar", function () { K.nav("calendar"); })));
    } };
  };
});

/* ==========================================================
   DESK, SAFER BOOKS, new in version 1.10

   PARTS
   1  The value of the goods in the store, day by day, at the average price paid
   2  Closed months: what is closed can not be changed any more
   3  More checks for the accountant
   4  Groups of accounts, as an accountant knows them
   5  Quick entry: Receipt, Payment, Contra, Journal, Sales and Purchase, with the keys Tally users know
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, fld = K.fld, inp = K.inp, sel = K.sel, num = K.num, r2 = K.r2, money = K.money, m2 = K.m2, iso = K.iso, fmtDate = K.fmtDate, toast = K.toast, fill = K.fill, T = K.T9, W = T.rows, Y = window.JF_SYNC;
  function day() { return iso(K.today()); }
  function conf() { return S.desk9 || {}; }

  /* ---------- 1. GOODS IN THE STORE ---------- */
  /* sold: goods count as a cost when they leave the store. bought: when the bill comes, as before */
  K.costHow = function () { return (conf().money || {}).cost === "sold" ? "sold" : "bought"; };
  /* for each month: how the value of the store changed (chg), what of it was there before the books began (had) */
  K.stockWorth = function () {
    return K.once("worth10", function () {
      var by = {}, now = 0, noCost = [], rate = {};
      S.purchases.forEach(function (p) { (p.items || []).forEach(function (l) { var i = K.itemIndex().of(l), q = num(l.qty); if (!i || !q || !num(l.rate)) return; var k = p.id + "/" + i.id, x = rate[k] || (rate[k] = { q: 0, v: 0 }); x.q += q; x.v += q * num(l.rate); }); });
      function put(d, v, had) { var m = String(d || "").slice(0, 7); if (!m) return; var x = by[m] || (by[m] = { chg: 0, had: 0 }); x.chg = r2(x.chg + v); if (had) x.had = r2(x.had + v); }
      K.stockData().list.forEach(function (x) {
        var q = 0, on = false, cost = 0, val = 0, L = x.moves.slice().sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : (a.k === "buy" ? 0 : 1) - (b.k === "buy" ? 0 : 1) || (a.at < b.at ? -1 : a.at > b.at ? 1 : 0); }), guess = x.cost || 0;
        L.forEach(function (m) {
          if (!on && !(m.k === "count" || m.k === "buy" || m.k === "add")) return; var was = val, had = false;
          if (m.k === "buy") { var r = rate[m.ref[1] + "/" + x.id], c = r ? r.v / r.q : cost || guess; cost = q > 0 ? (q * cost + m.q * c) / (q + m.q) : c; q = r2(q + m.q); }
          else if (m.k === "count") { had = !on; q = m.q; if (!cost) cost = guess; } else { if (m.k === "add") had = true; if (!cost) cost = guess; q = r2(q + m.q); }
          on = true; val = q > 0 ? r2(q * cost) : 0; if (val !== was) put(m.d, r2(val - was), had);
        });
        now = r2(now + val); if (on && q > 0 && !cost) noCost.push(x.i);
      });
      return { by: by, now: now, noCost: noCost };
    });
  };
  /* entries for the books, one at the end of each month */
  K.stockEntries = function (put) {
    if (K.costHow() !== "sold") return; var w = K.stockWorth(), t = day(); Object.keys(w.by).sort().forEach(function (m) { var x = w.by[m], d = iso(new Date(+m.slice(0, 4), +m.slice(5), 0)), c = r2(x.chg - x.had); if (d > t) d = t; put(d, "Goods in the store, " + K.monL(m), "", "settings/stock", [["Goods in the store", x.chg > 0 ? x.chg : 0, x.chg < 0 ? -x.chg : 0], ["Change of stock", c < 0 ? -c : 0, c > 0 ? c : 0], ["Money put in by the owner", x.had < 0 ? -x.had : 0, x.had > 0 ? x.had : 0]]); });
  };
  K.costBox = function (admin, keep) {
    var w = K.stockWorth(), n = K.costHow(); return h("section", { class: "box", "data-k": "profit" }, h("div", { class: "boxhd" }, h("h2", null, "When goods count as a cost")), h("p", { class: "note" }, "When they are bought: simple, but a month with a big purchase looks low. When they are sold: closer to the real profit. It needs the purchase bills and a counted store, because the value of what is still in the store is worked out from them."),
      admin ? K.seg([["bought", "When they are bought"], ["sold", "When they are sold"]], n, function (v) { keep({ cost: v }, v === "sold" ? "Profit now counts only the goods that left the store" : "Goods count when they are bought"); }, "When goods count as a cost") : h("p", null, n === "sold" ? "When they are sold" : "When they are bought"),
      h("p", { class: "note" }, "In the store now: " + money(w.now) + " at the average price paid." + (w.noCost.length ? " " + T.plural(w.noCost.length, "item") + " in the store has no purchase price yet, such as " + w.noCost.slice(0, 2).map(function (i) { return i.name; }).join(" and ") + "." : "")));
  };

  /* ---------- 2. CLOSED MONTHS ---------- */
  function end(m) { return iso(new Date(+m.slice(0, 4), +m.slice(5), 0)); }
  K.closedTo = function () { return conf().closed || ""; };
  /* what counts in the books of one record, up to the closed day. Notes, links and marks may still change */
  function facts(c, r, z) {
    if (!r) return ""; var d = r.date || "", in9 = d && d <= z;
    function lines(l) { return (l || []).filter(function (x) { return !x.sec; }).map(function (x) { return [x.desc, num(x.qty), num(x.rate), num(x.erate), num(x.gst)]; }); }
    if (c === "invoices") return in9 && K.isBill(r) ? JSON.stringify([r.no, d, r.custName, r.custGstin || "", r.gstMode || "", lines(r.items)]) : "";
    if (c === "creditnotes") return in9 ? JSON.stringify([r.no, d, r.custName, lines(r.items)]) : "";
    if (c === "receipts" || c === "expenses") return in9 ? JSON.stringify([d, num(r.amount), num(r.tds), r.mode || "", r.from || r.to || "", r.cat || ""]) : "";
    if (c === "purchases") return (in9 ? JSON.stringify([r.no, d, r.supplier, lines(r.items)]) : "") + JSON.stringify((r.pays || []).filter(function (x) { return x.date && x.date <= z; }).map(function (x) { return [x.date, num(x.amount), x.mode]; })).replace(/^\[\]$/, "");
    if (c === "stockmoves") return in9 ? JSON.stringify([d, r.itemId, r.kind, num(r.qty)]) : "";
    if (c === "work" && /^(moves|journal|assets|loans)$/.test(r.tool)) return (in9 ? JSON.stringify([d, r.kind || "", num(r.amount), num(r.cost), num(r.rate), (r.rows || []).map(function (x) { return [x.acc, num(x.dr), num(x.cr)]; })]) : "") + JSON.stringify((r.paid || []).filter(function (x) { return x.date && x.date <= z; })).replace(/^\[\]$/, "");
    return "";
  }
  K.guards.push(function (ops) {
    var m = K.closedTo(); if (!m) return ops; var z = end(m), hit = ops.filter(function (o) { var c = o.path.split("/")[0]; if (!/^(invoices|creditnotes|receipts|expenses|purchases|stockmoves|work)$/.test(c)) return false; var old = K.byId(S[c] || [], o.path.split("/")[1]); return facts(c, old, z) !== facts(c, o.x ? null : o.d, z); })[0];
    if (!hit) return ops; toast(K.monL(m) + " and the months before are closed. Use a date after " + fmtDate(z) + ", or let an admin open them in Account books.", true); var e = new Error("closed"); e.code = "told"; throw e;
  });
  function snap(m) { var b = T.balance("", end(m)), o = {}; Object.keys(b).sort().forEach(function (k) { if (Math.abs(b[k]) > 0.004) o[k] = b[k]; }); return o; }
  T.by.closing = { id: "closing", name: "Closed months", one: "Closed month", icon: "lock", hint: "", f: [["name", "Month", "text"]], title: function (r) { return r.name; }, group: "Money", noEdit: true };
  K.closeSheet9 = function (again) {
    var admin = K.isAdmin(), now = K.thisMonth(), m = K.closedTo(), opts = []; for (var i = 1; i <= 24; i++) { var x = K.addM(now, -i); if (m && x <= m) break; opts.push([x, K.monL(x)]); }
    var pick = sel(opts, opts[0] && opts[0][0], "cl-m", "Close up to"), bad = T.checks().filter(function (c) { return !c.ok; }), L = W("closing").slice().sort(function (a, b) { return a.month < b.month ? 1 : -1; });
    async function set(v, msg, op) { var ok = await K.write(function () { return K.db.batch([{ path: "settings/desk9", d: Object.assign({}, S.desk9, { closed: v }) }].concat(op || [])); }, msg); if (ok) { K.closeSheet(); if (again) setTimeout(again, 80); } }
    K.openSheet("Closed months", h("div", { class: "stack" }, h("p", { class: "note" }, "Close a month once its GST return is filed. After that nobody can add, change or delete an invoice, payment, bill or expense with a date in it. Corrections go into the next month, for example with a credit note."),
      h("p", null, h("b", null, m ? "Closed up to " + K.monL(m) : "No month is closed yet")),
      admin && opts.length ? fld("Close up to the end of", pick) : null, bad.length && admin && opts.length ? h("p", { class: "note warn" }, T.plural(bad.length, "point") + " in the accountant's check " + (bad.length === 1 ? "is" : "are") + " not in order yet. Look at " + (bad.length === 1 ? "it" : "them") + " first.") : null,
      L.length ? h("ul", { class: "flist" }, L.slice(0, 12).map(function (r) { return h("li", { class: "plain" }, ic(r.open ? "undo-2" : "lock"), h("span", { class: "grow" }, h("b", null, r.name), h("small", null, (r.open ? "Opened again by " + K.nameOf(r.open) : "Closed by " + K.nameOf(r.by)) + ", " + K.when9(r.open ? r.openAt : r.created)))); })) : null,
      m && admin ? h("details", { class: "more-box" }, h("summary", null, "Open the last closed month again"), h("div", { class: "stack" }, h("p", { class: "note" }, "Only for a mistake that can not be corrected later. It is written down who opened it."), h("div", { class: "actions" }, btn("Open " + K.monL(m), "undo-2", function () { var r = L.filter(function (y) { return y.month === m && !y.open; })[0]; return set(r && r.before ? r.before : "", K.monL(m) + " is open again", r ? [{ path: "work/" + r.id, d: K.bare(r, { open: Y.me(), openAt: K.stamp() }) }] : []); }, "small red")))) : null, admin ? null : h("p", { class: "note" }, "Only an admin can close a month.")
    ), { guard: false, foot: admin && opts.length ? [btn("Close it", "lock", function () { var v = pick.value; return set(v, K.monL(v) + " is closed", [{ path: "work/" + K.newId("work"), d: { tool: "closing", month: v, name: K.monL(v), before: m, bal: snap(v), by: Y.me(), created: K.stamp(), date: day() } }]); }, "primary grow")] : null });
  };

  /* ---------- 3. MORE CHECKS ---------- */
  var first9 = T.checks;
  T.checks = function () {
    var out = first9(), put = function (ok, t, s, go) { out.push({ ok: ok, t: t, s: s, go: go }); }, b = T.balance("", "");
    var due = K.pendingBills().reduce(function (n, x) { return r2(n + x.p.left); }, 0), adv = 0; S.receipts.forEach(function (r) { var i = r.invoiceId && K.byId(S.invoices, r.invoiceId); if (r.kind !== "month" && (!i || !K.isBill(i))) adv = r2(adv + num(r.amount)); });
    var over = S.invoices.reduce(function (n, i) { return K.isBill(i) ? r2(n + num(K.payInfo(i).over)) : n; }, 0), cr = 0; S.creditnotes.forEach(function (c) { if (!c.invoiceId || !K.byId(S.invoices, c.invoiceId)) cr = r2(cr + K.sums(c).grand); }); var jr = W("journal").reduce(function (n, r) { return (r.rows || []).reduce(function (k, x) { return x.acc === "Customers" ? r2(k + num(x.dr) - num(x.cr)) : k; }, n); }, 0), want = r2(due - adv - over - cr + jr), diff = r2((b.Customers || 0) - want);
    put(Math.abs(diff) <= 1, "What customers owe is the same in the books and on the invoices", Math.abs(diff) <= 1 ? money(due) + " open" + (adv ? ", " + money(adv) + " held as advance" : "") : "The books say " + money(b.Customers || 0) + ", the invoices " + money(want) + ".", Math.abs(diff) <= 1 ? null : function () { K.nav("bank"); });
    var ow = K.toPay().reduce(function (n, x) { return r2(n + x.i.left); }, 0), js = W("journal").reduce(function (n, r) { return (r.rows || []).reduce(function (k, x) { return x.acc === "Suppliers" ? r2(k + num(x.cr) - num(x.dr)) : k; }, n); }, 0), pre = S.purchases.reduce(function (n, p) { var i = K.purInfo(p); return i.paid > i.g ? r2(n + i.paid - i.g) : n; }, 0), sd = r2(-(b.Suppliers || 0) - ow - js + pre);
    put(Math.abs(sd) <= 1, "What you owe suppliers is the same in the books and on the bills", Math.abs(sd) <= 1 ? money(ow) + " open" : "The books say " + money(-(b.Suppliers || 0)) + ", the bills " + money(ow) + ".", Math.abs(sd) <= 1 ? null : function () { K.nav("bank"); });
    var m = K.closedTo(); if (m) { var r = W("closing").filter(function (x) { return x.month === m && !x.open; }).pop(), n9 = snap(m), old = (r && r.bal) || {}, ch = Object.keys(Object.assign({}, n9, old)).filter(function (k) { return Math.abs((n9[k] || 0) - (old[k] || 0)) > 0.009; }); put(!r || !ch.length, "Nothing has changed in the closed months", !ch.length ? "Closed up to " + K.monL(m) : ch.slice(0, 4).map(function (k) { return k + " was " + m2(Math.abs(old[k] || 0)) + ", is " + m2(Math.abs(n9[k] || 0)); }).join("; ")); }
    var w = K.stockWorth(); if (K.costHow() === "sold") put(!w.noCost.length, "Every item in the store has a purchase price", w.noCost.length ? w.noCost.slice(0, 4).map(function (i) { return i.name; }).join(", ") : "", w.noCost.length ? function () { K.nav("stock"); } : null);
    return out;
  };

  /* ---------- 4. GROUPS ---------- */
  var GROUP = { "Bank": "Bank accounts", "Cash": "Cash in hand", "Customers": "Sundry debtors", "Goods in the store": "Stock in hand", "GST paid on purchases": "Duties and taxes", "TDS cut by customers": "Loans and advances (asset)", "Equipment and assets": "Fixed assets", "Suppliers": "Sundry creditors", "GST charged": "Duties and taxes", "TDS cut from suppliers": "Duties and taxes", "PF, ESI and other cuts to pay": "Provisions", "Loans": "Loans (liability)", "Advances and deposits given": "Loans and advances (asset)", "Other amounts to pay": "Provisions", "Money put in by the owner": "Capital account", "Taken out by the owner": "Capital account", "Older sales, before these books": "Capital account", "Sales": "Sales accounts", "Discount received": "Indirect incomes", "Other income": "Indirect incomes", "Goods bought": "Purchase accounts", "Change of stock": "Direct expenses" };
  K.accGroup = function (a) { return GROUP[a] || "Indirect expenses"; };
  var ORDER = ["Capital account", "Loans (liability)", "Sundry creditors", "Duties and taxes", "Provisions", "Fixed assets", "Stock in hand", "Sundry debtors", "Loans and advances (asset)", "Cash in hand", "Bank accounts", "Sales accounts", "Purchase accounts", "Direct expenses", "Indirect incomes", "Indirect expenses"];
  /* the trial balance with a sum for each group. go(account) opens its ledger */
  K.trialRows = function (e, go) {
    var g = {}, out = [], dr = 0, cr = 0; Object.keys(e).filter(function (a) { return Math.abs(e[a]) > 0.004; }).sort().forEach(function (a) { (g[K.accGroup(a)] = g[K.accGroup(a)] || []).push(a); });
    ORDER.forEach(function (n) { if (!g[n]) return; var s = g[n].reduce(function (k, a) { return r2(k + e[a]); }, 0); if (s > 0) dr = r2(dr + s); else cr = r2(cr - s); out.push({ tot: 1, c: [n, s > 0 ? m2(s) : "", s < 0 ? m2(-s) : ""] }); g[n].forEach(function (a) { out.push({ c: ["\u2003" + a, e[a] > 0 ? m2(e[a]) : "", e[a] < 0 ? m2(-e[a]) : ""], go: go(a) }); }); });
    out.push({ tot: 1, c: ["Total", m2(dr), m2(cr)] }); return out;
  };

  /* ---------- 5. QUICK ENTRY ---------- */
  var KINDS = [["receipt", "Receipt", "F6"], ["payment", "Payment", "F5"], ["contra", "Contra", "F4"], ["journal", "Journal", "F7"], ["sales", "Sales", "F8"], ["purchase", "Purchase", "F9"]], V = { k: "receipt", date: "", done: [] };
  var CONTRA = ["Cash put into the bank", "Cash taken from the bank", "Owner put money in the bank", "Owner put in cash", "Owner took money from the bank", "Owner took cash"];
  K.pages9.vouchers = function () {
    var root = h("div", { class: "stack" }), top = h("div"), box = h("section", { class: "box" }), list = h("div"), save = null;
    function choose(v) { if (v === "sales") return K.invoiceSheet(null); if (v === "purchase") return K.purchaseSheet(null); if (v === "journal") return T.form("journal"); V.k = v; draw(); }
    function opt(l) { return l.map(function (x) { return h("option", { value: x }); }); }
    function names(l) { var o = {}; l.forEach(function (n) { if (n) o[K.custKey(n)] = n; }); return Object.keys(o).map(function (k) { return o[k]; }).sort(); }
    function draw() {
      fill(top, K.seg(KINDS.map(function (x) { return [x[0], x[1] + (K.PHONE || K.small9() ? "" : "  " + x[2])]; }), V.k, choose, "Kind of entry"));
      var date = inp("vq-date", "date", V.date || day()), amt = inp("vq-amt", "number", "", { min: "0", step: "any", inputmode: "decimal", placeholder: "0" }), note = inp("vq-note", "text", "", { placeholder: "Optional" }), mode = sel(K.MODES, "Bank transfer", "vq-mode"), F = [], say = h("p", { class: "note" }), refB = V.k === "contra" ? null : K.refBox("vq", mode, {}, V.k === "payment"); date.addEventListener("change", function () { V.date = date.value; });
      function a9() { var a = r2(num(amt.value)); if (a <= 0) { toast("Type the amount", true); amt.focus(); return 0; } if (!date.value) { toast("Pick the date", true); date.focus(); return 0; } return a; }
      function done(t, a) { V.done.unshift({ t: t, a: a, d: date.value }); V.done = V.done.slice(0, 12); draw(); setTimeout(function () { var e = box.querySelector("input:not([type=date])"); if (e) e.focus(); }, 60); }
      if (V.k === "receipt") {
        var dl = h("datalist", { id: "vq-c" }, opt(names(K.everyCustomer().map(function (c) { return c.name; })))), who = inp("vq-who", "text", "", { list: "vq-c", autocomplete: "off" }), bill = sel([["", "Not for one invoice"]], "", "vq-bill");
        var bills = function () { var k = K.custKey(who.value), l = K.pendingBills().filter(function (x) { return k && K.custKey(x.i.custName) === k; }); bill.replaceChildren.apply(bill, [h("option", { value: "" }, l.length ? "Not for one invoice" : "No open invoice")].concat(l.map(function (x) { return h("option", { value: x.i.id }, (x.i.no || "Invoice") + ", " + money(x.p.left) + " open"); }))); if (l.length) { bill.value = l[l.length - 1].i.id; if (!amt.value) amt.value = l[l.length - 1].p.left; } };
        who.addEventListener("change", bills); bill.addEventListener("change", function () { var x = K.pendingBills().filter(function (y) { return y.i.id === bill.value; })[0]; if (x) amt.value = x.p.left; }); F = [dl, fld("Received from", who), fld("For", bill)];
        save = async function () { var a = a9(), i = bill.value && K.byId(S.invoices, bill.value); if (!a) return; if (!who.value.trim()) { toast("Who paid?", true); who.focus(); return; } if (date.value > day()) { toast("The date of a payment can not be in the future", true); return; } if (await K.write(function () { return K.db.collection("receipts").doc(K.newId("receipts")).set(Object.assign({ date: date.value, amount: a, from: who.value.trim(), mode: mode.value, note: note.value.trim(), invoiceId: i ? i.id : null, invoiceNo: i ? i.no : "", by: K.who(), created: K.stamp() }, refB.get())); }, "Receipt saved")) done("Received from " + who.value.trim(), a); };
      } else if (V.k === "payment") {
        var sup = names(S.purchases.map(function (p) { return p.supplier; }).concat(W("suppliers").map(function (s) { return s.name; }))), dl2 = h("datalist", { id: "vq-s" }, opt(sup.concat(names(S.expenses.map(function (e) { return e.to; }))))), to = inp("vq-to", "text", "", { list: "vq-s", autocomplete: "off" }), what = sel(K.CATS.map(function (c) { return ["c:" + c, c]; }), "c:" + K.CATS[0], "vq-what");
        var open = function () { var k = K.custKey(to.value), l = K.toPay().filter(function (x) { return k && K.custKey(x.p.supplier) === k; }), was = what.value; what.replaceChildren.apply(what, l.map(function (x) { return h("option", { value: "b:" + x.p.id }, "Bill " + (x.p.no || "") + ", " + money(x.i.left) + " open"); }).concat(K.CATS.map(function (c) { return h("option", { value: "c:" + c }, c); }))); if (l.length) { what.value = "b:" + l[l.length - 1].p.id; if (!amt.value) amt.value = l[l.length - 1].i.left; } else { what.value = was; if (!what.value) what.selectedIndex = 0; } };
        to.addEventListener("change", open); F = [dl2, fld("Paid to", to), fld("For", what)];
        save = async function () { var a = a9(); if (!a) return; if (date.value > day()) { toast("The date of a payment can not be in the future", true); return; } var v = what.value, ok; if (v.slice(0, 2) === "b:") { var p = K.byId(S.purchases, v.slice(2)); if (K.apStop("purchases", p)) return; ok = await K.write(function () { return K.db.batch([{ path: "purchases/" + p.id, d: K.bare(p, { pays: (p.pays || []).concat(Object.assign({ date: date.value, amount: a, mode: mode.value, note: note.value.trim(), by: K.who(), at: K.stamp() }, refB.get())) }) }]); }, "Payment saved"); } else ok = await K.write(function () { return K.db.batch([{ path: "expenses/" + K.newId("expenses"), d: Object.assign({ date: date.value, amount: a, cat: v.slice(2), to: to.value.trim(), mode: mode.value, note: note.value.trim(), by: K.who(), created: K.stamp() }, refB.get()) }]); }, "Payment saved"); if (ok) done((to.value.trim() ? "Paid to " + to.value.trim() : "Paid") + (v.slice(0, 2) === "c:" ? ", " + v.slice(2) : ""), a); };
      } else {
        var kind = sel(CONTRA, CONTRA[0], "vq-kind"); F = [fld("What moved", kind)]; save = async function () { var a = a9(); if (!a) return; if (await K.write(function () { return K.db.batch([{ path: "work/" + K.newId("work"), d: { tool: "moves", kind: kind.value, amount: a, date: date.value, note: note.value.trim(), by: Y.me(), created: K.stamp() } }]); }, "Contra saved")) done(kind.value, a); };
      }
      var p9 = T.purse(); say.textContent = "In the books now: cash " + money(p9.cash) + ", bank " + money(p9.bank) + ".";
      fill(box, h("div", { class: "form9 vq10" }, fld("Date", date), F, fld("Amount (₹)", amt), V.k === "contra" ? null : fld("How it was paid", mode)), refB ? refB.el : null, fld("Note", note), say, h("div", { class: "actions" }, btn("Save and next", "check", function () { return save(); }, "primary"), h("span", { class: "sub lg9" }, "Enter goes to the next box and saves at the end")));
      box.onkeydown = function (e) { if (e.key !== "Enter" || e.target.tagName === "BUTTON" || e.target.tagName === "TEXTAREA") return; e.preventDefault(); var l = [].slice.call(box.querySelectorAll("input,select")).filter(function (x) { return x.offsetParent; }), n = l.indexOf(e.target); if (n < l.length - 1) l[n + 1].focus(); else { e.target.blur(); save(); } };
      fill(list, V.done.length ? K.card9("Written just now", "list", h("ul", { class: "flist" }, V.done.map(function (x) { return h("li", { class: "plain" }, ic("check"), h("span", { class: "grow" }, h("b", null, x.t), h("small", null, fmtDate(x.d))), h("b", { class: "num" }, money(x.a))); }))) : null);
    }
    document.addEventListener("keydown", function (e) { if (!root.isConnected || !root.offsetParent || document.querySelector(".sheet") || e.ctrlKey || e.altKey || e.metaKey) return; var x = KINDS.filter(function (y) { return y[2] === e.key; })[0]; if (x) { e.preventDefault(); choose(x[0]); } });
    root.append(top, box, list); return { title: function () { return "Quick entry"; }, sub: function () { return "Receipt, payment, contra and journal, one after the other"; }, el: root, refresh: draw };
  };
});

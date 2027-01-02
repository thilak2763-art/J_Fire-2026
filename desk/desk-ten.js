/* ==========================================================
   DESK, NEW IN VERSION 1.10
   Money and lists. Nothing here needs a service of another company.

   PARTS
   1  Small helpers, and what Settings, Money keeps
   2  How it was paid: cheque number, transaction number, bank
   3  A new payment: several ways at once, for one invoice or more
   4  The receipt for a payment
   5  A QR code, made here
   6  The UPI code on an invoice
   7  Sorting a list
   8  Searching in everything that stands in a record
   9  WhatsApp: the button on a paper, a second number, and bills that come in
   10 Settings, Money
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, S = K.S, num = K.num, r2 = K.r2, money = K.money, m2 = K.m2, iso = K.iso, btn = K.btn, fld = K.fld, inp = K.inp, sel = K.sel, toast = K.toast, Y = window.JF_SYNC;
  var day = function () { return iso(K.today()); };

  /* ---------- 1. SMALL HELPERS ---------- */
  K.money10 = function () { return (S.desk9 && S.desk9.money) || {}; };
  function keep(x, msg) { return K.write(function () { return K.db.doc("settings/desk9").set(Object.assign({}, S.desk9, { money: Object.assign({}, K.money10(), x) })); }, msg); }
  /* what an invoice brought without GST, less what was credited on it */
  K.netOf = function (i) { return S.creditnotes.reduce(function (n, c) { return c.invoiceId === i.id ? r2(n - K.sums(c).taxable) : n; }, K.sums(i).taxable); };

  /* ---------- 2. HOW IT WAS PAID ----------
     key, what it is called when money comes in, when it goes out, kind */
  var REF = {
    Cheque: [["chqNo", "Cheque number", "Cheque number", "digits"], ["chqDate", "Date on the cheque", "Date on the cheque", "date"], ["payBank", "Bank of the cheque", "Bank of the cheque", "text"]],
    UPI: [["txn", "Transaction ID", "Transaction ID", "text"], ["upiFrom", "UPI ID of the sender", "UPI ID it went to", "upi"]],
    "Bank transfer": [["txn", "Transaction number (UTR)", "Transaction number (UTR)", "text"], ["payBank", "Bank of the sender", "Bank it went to", "text"], ["acct4", "Last 4 digits of the account", "Last 4 digits of the account", "four"]],
    Card: [["txn", "Approval number", "Approval number", "text"], ["acct4", "Last 4 digits of the card", "Last 4 digits of the card", "four"]]
  };
  K.REFS = ["chqNo", "chqDate", "payBank", "txn", "upiFrom", "acct4"];
  /* the boxes under "How it was paid". They change with the choice. out: the money goes out */
  K.refBox = function (pre, mode, d, out) {
    d = d || {}; var el = h("div", { class: "grid2 ref10" }), F = {}, was = {};
    K.REFS.forEach(function (k) { if (d[k]) was[k] = d[k]; });
    function draw() {
      Object.keys(F).forEach(function (k) { was[k] = F[k].value; }); F = {};
      var l = REF[mode.value] || []; el.hidden = !l.length;
      K.fill(el, l.map(function (x) {
        var t = x[3], i = inp(pre + "-" + x[0], t === "date" ? "date" : "text", was[x[0]] || "", Object.assign({ autocomplete: "off" }, t === "digits" || t === "four" ? { inputmode: "numeric" } : {}, t === "four" ? { maxlength: "4", placeholder: "1234" } : {}, t === "upi" ? { inputmode: "email", autocapitalize: "none", spellcheck: "false", placeholder: "name@bank" } : {}, t === "text" ? { autocapitalize: "characters" } : {}));
        /* the whole number of an account or a card is never kept */
        if (t === "four") i.addEventListener("input", function () { i.value = i.value.replace(/\D/g, "").slice(-4); });
        F[x[0]] = i; return fld(x[out ? 2 : 1], i);
      }));
    }
    mode.addEventListener("change", draw); draw();
    return { el: el, get: function () { var o = {}; Object.keys(F).forEach(function (k) { var v = F[k].value.trim(); if (v) o[k] = v; }); return o; } };
  };
  /* the same in words, for lists, statements and receipts */
  K.refText = function (r) {
    return [r.chqNo ? "cheque no. " + r.chqNo : "", r.chqDate ? "dated " + K.dmy(r.chqDate) : "", r.txn ? (r.mode === "UPI" ? "UPI no. " : r.mode === "Card" ? "approval " : "UTR ") + r.txn : "", r.upiFrom ? (num(r.amount) < 0 ? "to " : "from ") + r.upiFrom : "", r.payBank || "", r.acct4 ? "account ending " + r.acct4 : ""].filter(Boolean).join(", ");
  };
  K.refWords = function (r) { return K.REFS.map(function (k) { return r[k] || ""; }).join(" "); };
  /* the other parts of a payment that was made in several ways or for several invoices */
  K.partsOf = function (r) { return r.group ? S.receipts.filter(function (x) { return x.group === r.group; }) : [r]; };

  /* ---------- 3. A NEW PAYMENT ---------- */
  /* start: what the bank already told, when it is opened from a line of the bank file */
  K.payNew = function (inv, month, start) {
    var now = day(), bills = inv ? [inv] : [], ways = [start ? Object.assign({ mode: start.mode, amt: start.amt }, start.ref) : { mode: "UPI", amt: "" }], typed = !!start, warned = "";
    function left(i) { var p = K.payInfo(i); return i.settled || p.old ? 0 : p.left; }
    function due() { return bills.reduce(function (n, i) { return r2(n + left(i)); }, 0); }
    function sum() { return ways.reduce(function (n, w) { return r2(n + num(w.amt)); }, 0); }
    if (inv) ways[0].amt = due() || "";
    var f = { date: inp("p-date", "date", start ? start.date : month && month !== K.thisMonth() ? month + "-01" : now, { max: now }), from: inp("p-from", "text", inv ? inv.custName : "", { list: "p-cust", autocomplete: "off" }), note: inp("p-note", "text", "", { placeholder: "Optional" }), tds: inp("p-tds", "number", "", { inputmode: "decimal", min: "0", step: "any", placeholder: "0" }) },
      full = h("input", { type: "checkbox", id: "p-full" }), fullRow = h("label", { class: "check" }, full, h("span", null, "Nothing more is due (the rest is TDS or discount)")), wayBox = h("div", { class: "stack" }), billBox = h("div", { class: "stack" }), say = h("p", { class: "note", role: "status" }), tdsRow = fld("Tax cut by the customer, TDS (₹)", f.tds);
    /* everything that is still open, and proforma invoices for an advance */
    function open() { return K.pendingBills().map(function (x) { return x.i; }).concat(S.invoices.filter(function (i) { return i.docType === "PROFORMA INVOICE" && left(i) > 0.5; })); }
    function text(i) { return (i.no || "") + " · " + (i.custName || "Customer") + " · " + money(left(i)) + " due"; }
    function first() { if (!typed && ways.length === 1) { ways[0].amt = due() || ""; if (ways[0].el) ways[0].el.value = ways[0].amt; } }
    function drawBills() {
      var all = open(), s = h("select", { id: "p-inv" }, h("option", { value: "" }, "Not linked to an invoice"), all.concat(bills[0] && all.indexOf(bills[0]) < 0 ? [bills[0]] : []).map(function (i) { return h("option", { value: i.id }, text(i)); }));
      s.value = bills[0] ? bills[0].id : "";
      s.addEventListener("change", function () { var i = K.byId(S.invoices, s.value); bills = i ? [i] : []; if (i) f.from.value = i.custName || ""; first(); drawBills(); tell(); });
      var more = bills.length ? all.filter(function (i) { return bills.indexOf(i) < 0 && K.custKey(i.custName) === K.custKey(bills[0].custName); }) : [];
      K.fill(billBox, fld("For invoice", s),
        bills.length > 1 ? h("ul", { class: "flist" }, bills.slice(1).map(function (i) { return h("li", { class: "inv10" }, h("span", { class: "rowlab" }, ic("receipt-text"), h("span", { class: "grow" }, h("b", null, i.no || "Invoice"), h("small", null, K.fmtDate(i.date) + ", " + money(left(i)) + " due"))), K.iconBtn("x", "Take out " + (i.no || "this invoice"), function () { bills = bills.filter(function (x) { return x !== i; }); first(); drawBills(); tell(); })); })) : null,
        more.length ? h("div", { class: "actions" }, more.slice(0, 3).map(function (i) { return btn("Also " + (i.no || "invoice") + ", " + money(left(i)), "plus", function () { bills.push(i); K.markDirty(); first(); drawBills(); tell(); }, "small"); }), more.length > 1 ? btn("All " + (more.length + bills.length) + " open", "check", function () { bills = bills.concat(more); K.markDirty(); first(); drawBills(); tell(); }, "small") : null) : null);
    }
    function drawWays() {
      K.fill(wayBox, ways.map(function (w, n) {
        var a = inp("p-amt" + (n || ""), "number", w.amt, { inputmode: "decimal", min: "0", step: "any", placeholder: "0", class: ways.length === 1 ? "huge" : "" }), m = sel(K.MODES, w.mode, "p-mode" + (n || ""));
        w.el = a; if (w.box) Object.assign(w, w.box.get());
        w.box = K.refBox("p" + n, m, w);
        a.addEventListener("input", function () { w.amt = a.value; typed = true; tell(); }); m.addEventListener("change", function () { w.mode = m.value; });
        return h("div", { class: "way10 stack" + (ways.length > 1 ? " many10" : "") }, h("div", { class: "grid2" }, fld(ways.length > 1 ? "Part " + (n + 1) + " (₹)" : "Amount received (₹)", a), fld("How it was paid", m)), w.box.el, ways.length > 1 ? h("div", { class: "actions" }, btn("Take this part out", "x", function () { ways.splice(n, 1); K.markDirty(); drawWays(); tell(); }, "small")) : null);
      }), h("div", { class: "actions" }, btn("Paid in one more way", "plus", function () {
        var rest = r2(due() - sum()); if (ways.length === 1 && rest <= 0 && !typed) { ways[0].amt = ""; rest = 0; }
        var has = ways.map(function (w) { return w.mode; }); ways.push({ mode: ["Cash", "UPI", "Cheque", "Bank transfer"].filter(function (x) { return has.indexOf(x) < 0; })[0] || "Cash", amt: rest > 0 ? rest : "" });
        typed = true; K.markDirty(); drawWays(); tell(); var e = ways[ways[0].amt ? ways.length - 1 : 0].el; if (e) e.focus();
      }, "small")));
    }
    /* the sum of all parts beside what is open */
    function tell() {
      var s = sum(), d = due(), t = num(f.tds.value), rest = r2(d - s - t);
      tdsRow.hidden = bills.length !== 1; fullRow.hidden = bills.length !== 1 || !s || rest <= 0.5 && !t;
      if (t > 0 && bills.length === 1) full.checked = r2(d - s - t) <= 1;
      say.className = "note" + (bills.length && s && rest < -0.5 ? " warn" : "");
      say.textContent = !bills.length ? (ways.length > 1 ? "Together " + money(s) + "." : "Money that is not linked stays with the customer as an advance.") :
        "Open: " + money(d) + ". " + (ways.length > 1 ? "All parts together: " + money(s) + ". " : "") + (!s ? "" : Math.abs(rest) <= 0.5 ? "That is exactly what is open." : rest > 0 ? money(rest) + " stays open." : money(-rest) + " is more than what is open. It is kept as an advance of this customer.");
    }
    f.tds.addEventListener("input", tell);
    async function save() {
      var parts = ways.map(function (w) { return Object.assign({ mode: w.mode, left: r2(num(w.amt)) }, { ref: w.box.get() }); }).filter(function (w) { return w.left > 0; }), s = sum(), d = due(), t = bills.length === 1 ? r2(num(f.tds.value)) : 0;
      if (!parts.length) { toast("Enter the amount received", true); ways[0].el.focus(); return; }
      if (!f.date.value) { toast("Pick the date the money came in", true); return; }
      if (f.date.value > now) { toast("The date is in the future. Pick today or an earlier date.", true); return; }
      if (bills.length && s > d + 0.5 && warned !== String(s)) { warned = String(s); toast(money(r2(s - d)) + " is more than what is open. Check it, or save again to keep it as an advance.", true); return; }
      /* each part goes to the invoices one after the other, the oldest first */
      var L = bills.slice().sort(K.dateUp), open1 = L.map(left), out = [], g = "", put = function (i, w, a) { out.push({ i: i, w: w, a: a }); };
      parts.forEach(function (w) { L.forEach(function (i, n) { if (w.left <= 0 || open1[n] <= 0) return; var a = Math.min(w.left, open1[n]); open1[n] = r2(open1[n] - a); w.left = r2(w.left - a); put(i, w, a); }); });
      parts.forEach(function (w) { if (w.left <= 0.004) return; var last = out.filter(function (x) { return x.w === w; }).pop(); if (L.length && w.left <= 0.5 && last) last.a = r2(last.a + w.left); else put(null, w, w.left); });
      if (out.length > 1) g = K.newId("receipts");
      var ops = out.map(function (x, n) { var o = Object.assign({ date: f.date.value, amount: x.a, from: f.from.value.trim(), mode: x.w.mode, note: f.note.value.trim(), invoiceId: x.i ? x.i.id : null, invoiceNo: x.i ? x.i.no || "" : "", by: K.who(), created: K.stamp() }, x.w.ref); if (g) o.group = g; if (t > 0 && !n) o.tds = t; return { path: "receipts/" + K.newId("receipts"), d: o }; });
      if (bills.length === 1 && !fullRow.hidden && full.checked) ops.push({ path: "invoices/" + bills[0].id, d: K.bare(K.byId(S.invoices, bills[0].id) || bills[0], { settled: true }) });
      if (await K.write(function () { return K.db.batch(ops); }, "Payment saved" + (out.length > 1 ? " in " + out.length + " parts" : ""))) K.closeSheet();
    }
    drawBills(); drawWays(); tell();
    return K.openSheet("Add payment", h("div", { class: "stack" }, K.custList("p-cust"), billBox, wayBox, say, fld("Date received", f.date), tdsRow, fullRow, fld("Received from", f.from), fld("Note", f.note)), { foot: [btn("Save payment", null, save, "primary grow")] });
  };

  /* ---------- 4. THE RECEIPT ---------- */
  K.receiptPaper = function (r) {
    var L = K.partsOf(r).slice().sort(K.dateUp), all = L.reduce(function (n, x) { return r2(n + num(x.amount)); }, 0), tds = L.reduce(function (n, x) { return r2(n + num(x.tds)); }, 0), c = K.newPdf(), d = c.d, b = K.biz(), MX = K.MX, CW = K.CW, bills = [];
    L.forEach(function (x) { var i = x.invoiceId && K.byId(S.invoices, x.invoiceId); if (i && bills.indexOf(i) < 0) bills.push(i); });
    var who = (bills[0] && bills[0].custName) || r.from || "Customer";
    K.letterhead(c, b, "PAYMENT RECEIPT", K.dmy(r.date));
    [["RECEIVED FROM", who], ["DATE", K.dmy(r.date)], ["AMOUNT", "Rs. " + m2(all)], ["IN WORDS", K.rupeeWords(all)]].forEach(function (x) { var l = K.wrap(d, x[1], CW - 46, { size: 9.5, bold: true }), H = Math.max(7.4, l.length * 4.4 + 3); K.labelCell(d, MX, c.y, 42, H, x[0]); K.rect(d, MX + 42, c.y, CW - 42, H, null, K.LINEC); l.forEach(function (t, n) { K.txt(d, t, MX + 44, c.y + 4.9 + n * 4.4, { size: 9.5, bold: true }); }); c.y += H; });
    c.y += 5;
    K.table(c, [{ w: 44 }, { w: 100 }, { w: CW - 144, a: "r" }], ["For", "How it was paid", "Amount (Rs.)"], L.map(function (x) { return [x.invoiceNo ? "Invoice " + x.invoiceNo : "Advance", x.mode + (K.refText(x) ? "\n" + K.refText(x) : ""), m2(x.amount)]; }).concat(L.length > 1 ? [{ bold: true, cells: ["", "Total", m2(all)] }] : []), {});
    c.y += 5;
    if (tds) K.para(c, "Tax deducted by the customer (TDS): Rs. " + m2(tds), { size: 9.3 });
    bills.forEach(function (i) { var p = K.payInfo(i); K.para(c, (i.no || "Invoice") + " of " + K.dmy(i.date) + ", Rs. " + m2(K.grandOf(i)) + ": " + (p.left > 0.5 ? "Rs. " + m2(p.left) + " is still open." : "fully paid."), { size: 9.3, bold: true }); });
    if (L.some(function (x) { return x.mode === "Cheque"; })) K.para(c, "A cheque counts as paid when the bank has credited it.", { size: 8.8 });
    K.need(c, 34); c.y += 6; K.txt(d, "For " + b.name, MX + CW - 2, c.y + 4, { size: 9.5, bold: true, align: "right" }); d.setDrawColor(0, 0, 0); d.setLineWidth(0.3); d.line(MX + CW - 70, c.y + 21, MX + CW, c.y + 21); K.txt(d, "Authorised Signatory", MX + CW - 2, c.y + 26, { size: 9, bold: true, align: "right" }); c.y += 28;
    K.footers(c, "This is a computer generated receipt."); return c;
  };
  K.receiptShare = function (r) {
    var i = r.invoiceId && K.byId(S.invoices, r.invoiceId), who = (i && i.custName) || r.from || "Customer", all = K.partsOf(r).reduce(function (n, x) { return r2(n + num(x.amount)); }, 0), name = "RECEIPT " + K.dmy(r.date) + " " + who, pdf = function () { return K.inSize("Payment receipts", function () { return K.receiptPaper(r); }, function (w) { return K.receiptRoll(r, w); }); }, w = i ? K.custOf("invoices", i) : K.custOf("invoices", { custName: who }), text = "Dear " + who + ",\nWe have received " + money(all) + " on " + K.dayText(r.date) + (r.mode ? " by " + r.mode + (K.refText(r) ? ", " + K.refText(r) : "") : "") + "." + K.signOff(), file = function () { return { name: K.safeName(name) + ".pdf", blob: pdf().d.output("blob") }; };
    return K.shareSheet9({ title: "the receipt", name: name, dir: "Receipts", pdf: pdf, wa: function () { K.waSheet({ title: "Receipt on WhatsApp", text: text, phone: w.wa || w.phone, file: file }); } });
  };

  /* ---------- 5. A QR CODE, MADE HERE ----------
     Byte mode, error correction M, versions 1 to 20. Gives back rows of true and false. */
  var ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26], BLK = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16], EXP = [], LOG = [];
  (function () { for (var i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; } for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255]; })();
  function raw(v) { var n = (16 * v + 128) * v + 64; if (v > 1) { var a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v > 6) n -= 36; } return n >> 3; }
  function rest(data, n) { var g = [1], i, j; for (i = 0; i < n; i++) { g.push(0); for (j = g.length - 1; j > 0; j--) g[j] = g[j - 1] ^ (g[j] ? EXP[LOG[g[j]] + i] : 0); g[0] = g[0] ? EXP[LOG[g[0]] + i] : 0; } /* g[0] is the lowest power */
    var r = data.concat(new Array(n).fill(0)); for (i = 0; i < data.length; i++) { var f = r[i]; if (f) for (j = 0; j <= n; j++) if (g[n - j]) r[i + j] ^= EXP[LOG[g[n - j]] + LOG[f]]; } return r.slice(data.length); }
  K.qr = function (text) {
    var b = Array.from(new TextEncoder().encode(text)), v = 1, cap; for (; v <= 20; v++) { cap = raw(v) - ECC[v] * BLK[v]; if (b.length + (v < 10 ? 2 : 3) <= cap) break; } if (v > 20) return null;
    var bits = [], put = function (x, n) { for (var i = n - 1; i >= 0; i--) bits.push((x >> i) & 1); }; put(4, 4); put(b.length, v < 10 ? 8 : 16); b.forEach(function (x) { put(x, 8); }); put(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    var D = []; for (var i = 0; i < bits.length; i += 8) D.push(parseInt(bits.slice(i, i + 8).join(""), 2)); for (var p = 236; D.length < cap; p ^= 236 ^ 17) D.push(p);
    var nb = BLK[v], short = nb - raw(v) % nb, len = Math.floor(raw(v) / nb) - ECC[v], A = [], E = [], at = 0, j, out = []; for (i = 0; i < nb; i++) { var part = D.slice(at, at + len + (i < short ? 0 : 1)); at += part.length; A.push(part); E.push(rest(part, ECC[v])); }
    for (j = 0; j <= len; j++) A.forEach(function (a) { if (j < a.length) out.push(a[j]); }); for (j = 0; j < ECC[v]; j++) E.forEach(function (e) { out.push(e[j]); });
    var N = 17 + 4 * v, M = [], F = []; for (i = 0; i < N; i++) { M.push(new Array(N).fill(false)); F.push(new Array(N).fill(false)); }
    var set = function (x, y, on) { if (x < 0 || y < 0 || x >= N || y >= N) return; M[y][x] = !!on; F[y][x] = true; };
    for (i = 0; i < N; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [N - 4, 3], [3, N - 4]].forEach(function (c) { for (var y = -4; y <= 4; y++) for (var x = -4; x <= 4; x++) { var d = Math.max(Math.abs(x), Math.abs(y)); set(c[0] + x, c[1] + y, d !== 2 && d !== 4); } });
    var pos = []; if (v > 1) { var na = Math.floor(v / 7) + 2, st = Math.ceil((N - 13) / (2 * na - 2)) * 2; for (i = 0, p = N - 7; i < na - 1; i++, p -= st) pos.unshift(p); pos.unshift(6); }
    pos.forEach(function (x, a) { pos.forEach(function (y, c) { if ((!a && !c) || (!a && c === pos.length - 1) || (a === pos.length - 1 && !c)) return; for (var q = -2; q <= 2; q++) for (var w = -2; w <= 2; w++) set(x + w, y + q, Math.max(Math.abs(q), Math.abs(w)) !== 1); }); });
    if (v > 6) { var rem = v; for (i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 7973); var vb = (v << 12) | rem; for (i = 0; i < 18; i++) { var q1 = N - 11 + i % 3, q2 = Math.floor(i / 3); set(q1, q2, (vb >> i) & 1); set(q2, q1, (vb >> i) & 1); } }
    function format(mask) { var d = mask /* level M is 00 */, r1 = d; for (var i = 0; i < 10; i++) r1 = (r1 << 1) ^ ((r1 >>> 9) * 1335); var f = ((d << 10) | r1) ^ 21522, g = function (i) { return (f >> i) & 1; }; for (i = 0; i < 6; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (i = 9; i < 15; i++) set(14 - i, 8, g(i)); for (i = 0; i < 8; i++) set(N - 1 - i, 8, g(i)); for (i = 8; i < 15; i++) set(8, N - 15 + i, g(i)); set(8, N - 8, 1); }
    format(0); var k = 0; for (var r = N - 1; r >= 1; r -= 2) { if (r === 6) r = 5; for (var t = 0; t < N; t++) for (j = 0; j < 2; j++) { var x1 = r - j, up = ((r + 1) & 2) === 0, y1 = up ? N - 1 - t : t; if (!F[y1][x1] && k < out.length * 8) { M[y1][x1] = !!((out[k >> 3] >> (7 - (k & 7))) & 1); k++; } } }
    var RULE = [function (x, y) { return (x + y) % 2; }, function (x, y) { return y % 2; }, function (x) { return x % 3; }, function (x, y) { return (x + y) % 3; }, function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2; }, function (x, y) { return x * y % 2 + x * y % 3; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2; }];
    function flip(n) { for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) if (!F[y][x] && !RULE[n](x, y)) M[y][x] = !M[y][x]; }
    function ugly() { var s = 0, dark = 0, x, y, run, c, a; for (a = 0; a < 2; a++) for (y = 0; y < N; y++) { run = 0; c = null; for (x = 0; x < N; x++) { var z = a ? M[x][y] : M[y][x]; if (!a && z) dark++; if (z === c) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else { run = 1; c = z; } if (!a && x && y && M[y][x] === M[y - 1][x] && z === M[y][x - 1] && z === M[y - 1][x - 1]) s += 3; } } return s + Math.floor(Math.abs(dark * 20 - N * N * 10) / (N * N)) * 10; }
    var best = 0, low = 1e9; for (i = 0; i < 8; i++) { flip(i); format(i); var u = ugly(); if (u < low) { low = u; best = i; } flip(i); } flip(best); format(best); return M;
  };
  /* on a PDF. Dark squares beside each other are one bar, so the file stays small */
  K.qrPdf = function (d, text, x, y, size) { var M = K.qr(text); if (!M) return false; var s = size / M.length; d.setFillColor(0, 0, 0); M.forEach(function (r, i) { for (var a = 0; a < r.length; a++) if (r[a]) { var b = a; while (r[b + 1]) b++; d.rect(x + a * s, y + i * s, (b - a + 1) * s, s + 0.01, "F"); a = b; } }); return true; };
  /* on the screen, always black on white so that a phone can read it */
  K.qrSvg = function (text) { var M = K.qr(text); if (!M) return null; var p = ""; M.forEach(function (r, y) { r.forEach(function (on, x) { if (on) p += "M" + (x + 4) + " " + (y + 4) + "h1v1h-1z"; }); }); var N = M.length + 8, s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 " + N + " " + N); s.setAttribute("class", "qr10"); s.setAttribute("role", "img"); s.setAttribute("aria-label", "UPI code to scan"); s.innerHTML = '<path fill="#fff" d="M0 0h' + N + "v" + N + 'H0z"/><path fill="#000" shape-rendering="crispEdges" d="' + p + '"/>'; return s; };

  /* ---------- 6. THE UPI CODE ---------- */
  var UPI = /^[a-z0-9][a-z0-9.\-_]{1,80}@[a-z][a-z0-9.\-]{1,40}$/i;
  K.upiOk = function (t) { return UPI.test(String(t || "").trim()); };
  K.upiLink = function (amount, note) { var m = K.money10(), e = encodeURIComponent; return "upi://pay?pa=" + e(m.upi).replace(/%40/g, "@") + "&pn=" + e(m.upiName || K.tcase(K.biz().name)) + (amount ? "&am=" + num(amount).toFixed(2) : "") + "&cu=INR" + (note ? "&tn=" + e(String(note).slice(0, 60)) : ""); };
  /* what the code of this invoice holds. Nothing on a paid or cancelled one, and nothing while there is no UPI ID */
  K.upiFor = function (i) {
    if (!K.upiOk(K.money10().upi) || !(K.isBill(i) || i.docType === "PROFORMA INVOICE") || i.paper) return null;
    var saved = i.id && K.byId(S.invoices, i.id), left = saved ? K.payInfo(Object.assign({}, i)).left : K.calcInv(i, K.biz()).grand; if (i.settled || i.closed || left <= 0.5) return null;
    return { left: left, id: K.money10().upi, link: K.upiLink(left, (K.isBill(i) ? "Invoice " : "Proforma ") + (i.no || "")) };
  };
  K.upiSheet = function (i) {
    var u = K.upiFor(i); if (!u) { toast(K.upiOk(K.money10().upi) ? "Nothing is open on this invoice" : "Add your UPI ID first, in Settings, Money, UPI code", true); return; }
    return K.openSheet("Pay by UPI", h("div", { class: "stack upi10" }, K.qrSvg(u.link), h("b", { class: "big" }, money(u.left)), h("p", { class: "note" }, "For " + (i.no || "the invoice") + ". The customer scans it with any UPI app. The money goes to " + u.id + "."), h("p", { class: "note" }, "The app cannot see the payment. When it has come, press The money came.")), { guard: false, foot: [btn("The money came", "check", function () { K.closeSheet(function () { K.paySheet(null, K.byId(S.invoices, i.id) || i); }); }, "primary grow")] });
  };
  /* shown in the form of an invoice until there is a UPI ID, or somebody says there is none */
  K.upiAsk = function () {
    var m = K.money10(); if (K.upiOk(m.upi) || m.noUpi) return null;
    if (!K.isAdmin()) return h("p", { class: "note" }, "No UPI code is printed yet. An admin can add the UPI ID in Settings, Money, UPI code.");
    var i = inp("ask-upi", "text", "", { inputmode: "email", autocapitalize: "none", spellcheck: "false", placeholder: "name@bank" }), box = h("div", { class: "way10 many10 stack ask10" }, h("b", null, "Print a UPI code on your invoices?"), h("span", null, "Type the UPI ID that the money should go to. The code then carries the amount and the invoice number."), i,
      h("div", { class: "actions" }, btn("Use this UPI ID", "check", async function () { if (!K.upiOk(i.value)) { toast("A UPI ID looks like name@bank", true); i.focus(); return; } if (await keep({ upi: i.value.trim() }, "UPI ID saved")) box.replaceWith(h("p", { class: "note" }, "The code goes on every open invoice from now on.")); }, "small dark"), btn("We have none", null, async function () { if (await keep({ noUpi: true }, "Fine. You can add one in Settings, Money")) box.remove(); }, "small")));
    /* this box is not a part of the invoice: typing here does not mark the form as changed */
    ["input", "change"].forEach(function (e) { box.addEventListener(e, function (x) { x.stopPropagation(); }); }); return box;
  };

  /* ---------- 7. SORTING ----------
     get gives for a row: d date, n number, w name, a amount, u due date. The choice stays on this device */
  var UP = new Intl.Collator("en", { numeric: true, sensitivity: "base" }), WAYS = { d: [["new", "Newest first"], ["old", "Oldest first"]], n: [["no", "Number"]], w: [["name", "Name, A to Z"]], a: [["most", "Highest amount first"], ["least", "Lowest amount first"]], u: [["due", "Due date"]] };
  K.sortNow = function (key) { return Y.pref("sort." + key) || ""; };
  /* first: what the list does by itself. q: the search box, the button stands beside it */
  K.order = function (key, rows, get, kinds, redraw, q, first) {
    var L = [["", first || "Newest first"]]; kinds.split("").forEach(function (k) { WAYS[k].forEach(function (x) { if (x[1] !== L[0][1]) L.push(x); }); });
    var now = K.sortNow(key); if (!L.some(function (x) { return x[0] === now; })) now = "";
    if (q) {
      var b = q.sort10; if (!b) { b = q.sort10 = h("button", { type: "button", class: "btn sort10" }); b.addEventListener("click", function () { b.go(); }); }
      b.go = function () { K.openSheet("Sort by", h("div", { class: "pick9" }, L.map(function (x) { return h("button", { type: "button", "aria-pressed": String(x[0] === now), onclick: function () { K.closeSheet(function () { Y.pref("sort." + key, x[0]); K.VS.pages = {}; redraw(); }); } }, h("span", null, x[1]), x[0] === now ? ic("check") : null); })), { guard: false }); };
      b.hidden = rows.length < 2 && !now; b.setAttribute("aria-label", "Sort: " + L.filter(function (x) { return x[0] === now; })[0][1]); b.title = "Sort";
      K.fill(b, ic("arrow-up-down"), h("span", null, L.filter(function (x) { return x[0] === now; })[0][1]));
      beside(q, b); if (!b.isConnected) Promise.resolve().then(function () { beside(q, b); });
    }
    if (!now) return rows;
    var X = rows.map(function (r, i) { return { r: r, i: i, g: get(r) }; }), s = function (v) { return String(v || ""); }, blank = function (a, b) { return !a && b ? 1 : a && !b ? -1 : 0; };
    X.sort(function (a, b) {
      var A = a.g, B = b.g, c = now === "new" ? s(B.d).localeCompare(s(A.d)) : now === "old" ? blank(A.d, B.d) || s(A.d).localeCompare(s(B.d)) : now === "no" ? blank(A.n, B.n) || UP.compare(s(B.n), s(A.n)) : now === "name" ? blank(A.w, B.w) || UP.compare(s(A.w), s(B.w)) : now === "most" ? num(B.a) - num(A.a) : now === "least" ? num(A.a) - num(B.a) : blank(A.u, B.u) || s(A.u).localeCompare(s(B.u));
      return c || a.i - b.i;
    });
    return X.map(function (x) { return x.r; });
  };
  function beside(q, b) {
    var p = q.parentElement; if (!p) return;
    if (p.matches(".bar")) { if (q.nextSibling !== b) q.after(b); return; }
    var on = document.activeElement === q, w = h("div", { class: "bar q10" }); q.replaceWith(w); w.append(q, b); if (on) q.focus();
  }
  /* the list is in the order of its dates, so months can stand over it */
  K.byDay = function (key) { return ["", "new", "old"].indexOf(K.sortNow(key)) >= 0; };

  /* ---------- 8. SEARCHING ----------
     all words of a record, in small letters. Worked out once for each record */
  var WORDS = new WeakMap(), ITEMS = null;
  function lines(l) { return (l || []).map(function (i) { var x = i.itemId && K.byId(S.items, i.itemId); return [i.desc, i.hsn, i.serial, x ? x.barcode : "", x ? x.code : ""].join(" "); }).join(" "); }
  K.wordsOf = function (r) {
    if (ITEMS !== S.items) { ITEMS = S.items; WORDS = new WeakMap(); }
    var w = WORDS.get(r); if (w) return w;
    w = [r.no, r.ref, r.po, r.docType, r.custName, r.custGstin, r.custPhone, r.custAddress, r.custEmail, r.heading, r.subject, r.notes, r.supplier, r.gstin, r.phone, r.wa, r.email, r.address, r.name, r.from, r.to, r.cat, r.note, r.mode, r.amount, r.invoiceNo, r.docNo, r.ewb, r.vehicle, r.reason, r.barcode, r.code, r.hsn, r.billNo, r.place, r.project, (r.own17 || []).join(" "), K.refWords(r), lines(r.items), lines(r.lines), lines(r.parts), (r.pays || []).map(function (p) { return p.note + " " + K.refWords(p); }).join(" ")].join(" ").toLowerCase();
    WORDS.set(r, w); return w;
  };
  /* every word that was typed has to stand somewhere. A phone or bill number is found with or without its spaces */
  K.hits = function (r, s, more) {
    s = String(s || "").trim().toLowerCase(); if (!s) return true;
    var w = K.wordsOf(r) + " " + String(more || "").toLowerCase(); if (w.indexOf(s) >= 0) return true;
    if (/^[\d\s+\-]{6,}$/.test(s)) return w.replace(/[\s\-+]/g, "").indexOf(s.replace(/[\s\-+]/g, "")) >= 0;
    return s.split(/\s+/).every(function (x) { return w.indexOf(x) >= 0; });
  };
  /* the search box for a page that had none */
  K.finder = function (id, what, redraw) { var q = h("input", { class: "search", type: "search", id: "f10-" + id, placeholder: "Search " + what, "aria-label": "Search " + what, oninput: K.typed(function (v) { K.VS["f10" + id] = v; }, function () { redraw(); }) }); q.value = K.VS["f10" + id] || ""; return q; };
  /* puts it over a list that has none yet */
  K.putFinder = function (id, what, list, redraw) { var q = K.finder(id, what, redraw); list.before(q); return q; };
  K.found = function (id) { return String(K.VS["f10" + id] || "").trim().toLowerCase(); };

  /* ---------- 9. WHATSAPP ---------- */
  K.waBtn = function (kind, r) { return K.iconBtn("whatsapp", "Send on WhatsApp", function () { K.waDoc(kind, K.byId(S[kind] || [], r.id) || r); }, "soft wa10"); };
  /* a row of a list with the WhatsApp button at its end */
  K.withWa = function (li, kind, r) { li.classList.add("wa10row"); li.append(K.waBtn(kind, r)); return li; };
  /* the second number: a customer, a supplier or a person of the staff can have a number that is only for WhatsApp */
  K.waOf = function (kind, r, saved) {
    if (saved && saved.wa) return saved.wa;
    var W = K.T9 ? K.T9.rows : function () { return []; }, k = K.custKey(r.supplier);
    if (r.supplier) { var s = W("suppliers").filter(function (x) { return K.custKey(x.name) === k; })[0]; if (s && s.wa) return s.wa; }
    if (r.person) { var p = K.byId(W("staff"), r.person); if (p) return p.wa || p.phone || ""; }
    return r.wa || "";
  };
  /* an empty or broken PDF never leaves the app */
  K.pdfFull = async function (f) { if (!f || !f.blob || f.blob.size < 900) return false; var t = new TextDecoder("latin1").decode(await f.blob.slice(0, 5).arrayBuffer()), e = new TextDecoder("latin1").decode(await f.blob.slice(-32).arrayBuffer()); return t === "%PDF-" && e.indexOf("%%EOF") >= 0; };

  /* a bill that somebody sent: chosen here, or handed over by WhatsApp on an Android phone */
  K.addReceived = function () {
    var p = h("input", { type: "file", accept: ".pdf,.xlsx,image/*,application/pdf", multiple: true, hidden: true });
    p.addEventListener("change", function () { var l = [].slice.call(p.files); p.remove(); if (l.length) K.uploadOld({ files: l, bill: true }); }); document.body.append(p); p.click();
  };
  var IN = "jf-in";
  K.takeShared = async function () {
    if (!("caches" in window)) return; var box, keys, files = [];
    try { if (!(await caches.has(IN))) return; box = await caches.open(IN); keys = await box.keys(); for (var i = 0; i < keys.length; i++) { var a = await box.match(keys[i]), b = await a.blob(), n = decodeURIComponent(a.headers.get("x-name") || "file"); files.push(new File([b], n, { type: b.type })); } } catch (e) { return; }
    if (!files.length) return; var gone = function () { caches.delete(IN); }, go = function (f) { return function () { K.closeSheet(function () { gone(); f(); }); }; };
    K.openSheet(files.length > 1 ? files.length + " files came in" : "A file came in", h("div", { class: "stack" }, h("ul", { class: "flist" }, files.map(function (f) { return h("li", null, h("span", { class: "rowlab" }, ic(/^image/.test(f.type) ? "image" : "file-text"), h("span", { class: "grow" }, h("b", null, f.name), h("small", null, Math.max(1, Math.round(f.size / 1024)) + " KB")))); })), h("p", { class: "note" }, "What is it? Nothing is saved before you have looked at it."), h("div", { class: "choice" },
      K.choiceRow("shopping-bag", "A bill we have to pay", "It is read and becomes a purchase", go(function () { K.uploadOld({ files: files, bill: true }); })),
      K.choiceRow("file-text", "Make a paper from it", "A quotation, invoice, bill or another. You choose", go(function () { K.uploadOld({ files: files }); })),
      K.choiceRow("folder-open", "Something else", "Kept in Files as it is", go(async function () { for (var i = 0; i < files.length; i++) { var x = await K.keepFile(files[i], files[i].name); if (x.miss) { toast(x.miss, true); return; } } toast(files.length > 1 ? "The files are in Files" : "The file is in Files"); })),
      K.choiceRow("trash-2", "Do not keep it", "", go(function () {})))), { guard: false });
  };

  /* ---------- 10. SETTINGS, MONEY ---------- */
  K.moneyPanel = function () {
    var el = h("div", { class: "stack" }), touched = false;
    function draw() {
      if (touched) return; var m = K.money10(), admin = K.isAdmin(), show = K.profitShow(), id = inp("mn-upi", "text", m.upi || "", { inputmode: "email", autocapitalize: "none", spellcheck: "false", placeholder: "name@bank", disabled: !admin }), nm = inp("mn-name", "text", m.upiName || K.tcase(K.biz().name), { disabled: !admin }), pic = h("div", { class: "upi10" });
      function look() { pic.replaceChildren(); if (K.upiOk(m.upi)) pic.append(K.qrSvg(K.upiLink(1, "Test"))); }
      [id, nm].forEach(function (x) { x.addEventListener("input", function () { touched = true; }); }); look();
      K.fill(el, h("section", { class: "box", "data-k": "upi" }, h("div", { class: "boxhd" }, h("h2", null, "UPI code on invoices")), h("p", { class: "note" }, "Every open invoice prints a code with the payee, the amount that is still open and the invoice number. A paid or cancelled invoice prints none."), h("div", { class: "grid2 one" }, fld("UPI ID", id), fld("Name of the payee", nm)), admin ? h("div", { class: "actions" }, btn("Save UPI ID", null, async function () { var t = id.value.trim(); if (t && !K.upiOk(t)) { toast("A UPI ID looks like name@bank", true); id.focus(); return; } touched = false; if (await keep({ upi: t, upiName: nm.value.trim(), noUpi: !t }, t ? "UPI ID saved" : "No code is printed now")) draw(); else touched = true; }, "primary")) : h("p", { class: "note" }, "Only an admin can change this."), K.upiOk(m.upi) ? h("div", { class: "try10" }, pic, h("p", { class: "note" }, "Try it once: scan this code. Your UPI app has to show the right name, and an amount of ₹1. You do not have to pay it.")) : null),
        h("section", { class: "box", "data-k": "profit" }, h("div", { class: "boxhd" }, h("h2", null, "Which profit is shown")), h("p", { class: "note" }, "Net profit is what is left after the goods and all expenses. Gross profit is before the expenses. Returns are always taken off first."), K.seg([["both", "Both"], ["net", "Net profit"], ["gross", "Gross profit"]], show, function (v) { keep({ profit: v }, "Saved").then(function (ok) { if (ok) draw(); }); }, "Which profit is shown")), K.costBox(admin, function (x, m) { keep(x, m).then(function (ok) { if (ok) draw(); }); }), K.ewayBox(admin));
    }
    return { el: el, refresh: draw };
  };
});

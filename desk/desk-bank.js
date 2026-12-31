/* ==========================================================
   DESK, BANK AND ACCOUNT CHECKS, new in version 1.10
   Three checks on one page, each with our balance, theirs, the difference and the entries behind it.

   PARTS
   1  The records this page keeps
   2  What the books say about the bank
   3  Bringing in the file of the bank
   4  Which line belongs to which entry
   5  Tab Bank
   6  Tab Cash: count the notes
   7  Tab Customers and suppliers
   8  The page
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, fld = K.fld, inp = K.inp, sel = K.sel, pill = K.pill, num = K.num, r2 = K.r2, money = K.money, m2 = K.m2, fmtDate = K.fmtDate, toast = K.toast, T = K.T9, W = T.rows, plural = T.plural, fill = K.fill, day = T.day, card = K.card9;
  var B = { tab: "bank", show: "Open", who: "", bk: false };
  function signed(n) { return n < 0 ? "\u2212" + money(-n) : money(n); }

  /* ---------- 1. THE RECORDS ----------
     statements: one for each file that came from the bank, with its lines: d date, t text, r number, a amount (minus: money went out), b balance, m the entries it belongs to, x left out
     checks: one for each count or agreement: kind cash or party */
  T.by.statements = { id: "statements", name: "Bank files", one: "Bank file", icon: "landmark", hint: "", f: [["name", "File", "text"], ["note", "Note", "text"]], title: function (r) { return r.name; }, group: "Money", noEdit: true };
  T.by.checks = { id: "checks", name: "Account checks", one: "Account check", icon: "clipboard-check", hint: "", f: [["name", "Checked", "text"], ["ours", "Our balance", "money"], ["theirs", "Counted, or on their paper", "money"], ["date", "On", "date"], ["note", "Note", "text"]], title: function (r) { return r.name; }, group: "Money", noEdit: true };

  /* ---------- 2. THE BOOKS ----------
     every entry that touches the bank. The parts of one payment that came with one cheque or transfer are one entry here, because the bank shows them as one line */
  function books() {
    return K.once("bank10", function () {
      var out = [], by = {};
      T.entries().forEach(function (e) {
        e.rows.forEach(function (x) {
          if (x[0] !== "Bank") return;
          var a = r2(x[1] - x[2]), p = e.go.split("/"), r = K.byId(S[p[0]] || [], p[1]) || {}, k = [e.date, e.go.replace("/", "_"), Math.round(100 * a)].join("|"), y = null;
          if (p[0] === "purchases") y = (r.pays || []).filter(function (q) { return q.date === e.date && num(q.amount) === -a; })[0];
          var ref = (y || r).txn || (y || r).chqNo || "", g = p[0] === "receipts" && r.group ? r.group + "|" + r.mode + "|" + ref : "", old = g && by[g];
          if (old) { old.a = r2(old.a + a); old.ks.push(k); if (r.invoiceNo) old.what += ", " + r.invoiceNo; return; }
          var o = { d: e.date, a: a, ks: [k], what: e.what + (p[0] === "receipts" && r.invoiceNo ? " for " + r.invoiceNo : ""), who: e.who, go: e.go, ref: ref, late: (y || r).mode === "Cheque" ? 60 : 6 };
          if (g) by[g] = o; out.push(o);
        });
      });
      return out;
    });
  }
  function ticks() { return (S.desk9 && S.desk9.bank) || {}; }
  function files() { return W("statements").slice().sort(function (a, b) { return String(b.until).localeCompare(String(a.until)); }); }
  /* every line of all files, newest first, with the entries it belongs to as they are now */
  function lines() {
    var has = {}; books().forEach(function (o) { o.ks.forEach(function (k) { has[k] = o; }); });
    var out = []; files().forEach(function (f) { f.rows.forEach(function (l, i) { var ks = (l.m || []).filter(function (k) { return has[k]; }); out.push({ f: f, i: i, l: l, on: ks.length ? has[ks[0]] : null, n: out.length }); }); });
    return out.sort(function (a, b) { return a.l.d < b.l.d ? 1 : a.l.d > b.l.d ? -1 : b.i - a.i; });
  }

  /* ---------- 3. THE FILE OF THE BANK ---------- */
  function lineKey(l) { return [l.d, Math.round(100 * l.a), String(l.r || "").trim().toLowerCase(), String(l.t || "").replace(/\s+/g, " ").trim().toLowerCase(), l.b == null ? "" : Math.round(100 * l.b)].join("|"); }
  function money1(v) { if (v == null || v === "") return NaN; if (typeof v === "number") return v; var s = String(v).trim(), cr = /cr\.?\s*$/i.test(s), dr = /dr\.?\s*$/i.test(s) || /^\(.*\)$/.test(s), n = K.toNum(s.replace(/\(|\)|\s*[cd]r\.?\s*$/gi, "")); return isNaN(n) ? NaN : dr ? -Math.abs(n) : cr ? Math.abs(n) : n; }
  function upload() {
    var name = inp("bk-name", "text", (files()[0] || {}).name || "", { placeholder: "Such as Current account" }), had = {}, twice = 0, count = {};
    files().forEach(function (f) { f.rows.forEach(function (l) { var k = lineKey(l); had[k] = (had[k] || 0) + 1; }); });
    K.importSheet({
      title: "Bring in a bank file", one: "line", many: "lines", why: "they have no date or no amount, or they came in before", memo: "bank",
      sample: "Date\tNarration\tRef No\tWithdrawal\tDeposit\tBalance",
      help: "Download the statement as Excel or CSV from your bank's website, then choose the file here. It is read on this device. The columns are remembered for the next file.",
      fields: [
        { k: "date", t: "Date", re: /^\W*(txn|tran|transaction|posting|book)?\W*(date|dt)\b/i, need: true, date: true },
        { k: "text", t: "Text of the bank", re: /narration|description|particular|remark|detail/i, need: true },
        { k: "ref", t: "Cheque or transaction number", re: /ref|chq|cheque|utr|instrument/i },
        { k: "way", t: "In or out (CR or DR)", re: /^\W*(cr\W*\/?\W*dr|dr\W*\/?\W*cr|(debit|credit)\W*\/\W*(debit|credit)|(txn|transaction)?\W*type|indicator)/i }, 
        { k: "out", t: "Money out", re: /withdraw|debit|paid out|^\W*dr\b/i, num: true }, { k: "in", t: "Money in", re: /deposit|credit|paid in|^\W*cr\b/i, num: true },
        { k: "amt", t: "Amount, when there is one column for both", re: /^\W*(txn|transaction)?\W*amount/i, num: true }, { k: "bal", t: "Balance", re: /balance/i, num: true }
      ],
      cols: [["Date", function (x) { return K.dmy(x.d); }], ["Text", function (x) { return x.t.slice(0, 46); }], ["Out", function (x) { return x.a < 0 ? m2(-x.a) : ""; }, 1], ["In", function (x) { return x.a > 0 ? m2(x.a) : ""; }, 1]],
      begin: function () { count = {}; twice = 0; },
      make: function (o) {
        var d = K.toDate(typeof o.date === "string" ? o.date.replace(/\s+\d{1,2}:\d\d.*$/, "") : o.date), out = Math.abs(money1(o.out)) || 0, inn = Math.abs(money1(o.in)) || 0, one = money1(o.amt), a = inn - out;
        if (!a && !isNaN(one)) a = /^\W*d/i.test(String(o.way || "")) ? -Math.abs(one) : /^\W*c/i.test(String(o.way || "")) ? Math.abs(one) : one;
        if (!d || !a || d > day()) return null;
        var l = { d: d, t: String(o.text == null ? "" : o.text).replace(/\s+/g, " ").trim().slice(0, 160), r: String(o.ref == null ? "" : o.ref).trim().replace(/^0+$/, "").slice(0, 40), a: r2(a) }, b = money1(o.bal); if (!isNaN(b)) l.b = r2(b);
        /* the same line never comes in twice. Two equal lines inside one file are two payments */
        var k = lineKey(l); count[k] = (count[k] || 0) + 1; if (count[k] <= (had[k] || 0)) { twice++; return null; } return l;
      },
      extra: fld("Name of the account", name, "Give each bank account its own name"),
      save: async function (L) {
        /* many banks put the newest line on top */
        if (L.length > 1 && L[0].d > L[L.length - 1].d) L.reverse();
        var ds = L.map(function (l) { return l.d; }).sort(), rec = { tool: "statements", name: name.value.trim() || "Bank", from: ds[0], until: ds[ds.length - 1], date: day(), rows: L, by: K.who(), created: K.stamp() };
        var ok = await K.write(function () { return K.db.batch([{ path: "work/" + K.newId("work"), d: rec }]); });
        if (!ok) return ""; B.show = "Open"; setTimeout(sure, 350);
        return plural(L.length, "line") + " came in" + (twice ? ", " + twice + " were here already" : "");
      }
    });
  }

  /* ---------- 4. WHICH LINE BELONGS TO WHICH ENTRY ---------- */
  function free() { var used = {}; lines().forEach(function (x) { if (x.on) x.on.ks.forEach(function (k) { used[k] = 1; }); }); return books().filter(function (o) { return !o.ks.some(function (k) { return used[k]; }); }); }
  function bare(t) { return String(t || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
  /* 100: the transaction or cheque number is the same. Below: same amount, and how near the date and the name are */
  function score(l, o) {
    if (Math.abs(l.a - o.a) > 0.005) return 0; var gap = K.diffDays(K.parse(l.d), K.parse(o.d)), t = bare(l.t + " " + l.r), ref = bare(o.ref).replace(/^0+/, "");
    if (ref.length > 4 && t.indexOf(ref) >= 0) return 100; if (gap < -3 || gap > o.late) return 0;
    var name = String(o.who || "").toLowerCase().split(/[^a-z0-9]+/).some(function (w) { return w.length > 3 && t.indexOf(w) >= 0; }); return Math.max(10, 60 - Math.abs(gap) * 5) + (name ? 30 : 0);
  }
  function guesses(l, F) { return F.map(function (o) { return { o: o, s: score(l, o) }; }).filter(function (x) { return x.s; }).sort(function (a, b) { return b.s - a.s; }); }
  /* writes the links down: on the line, and as a tick on the entry */
  function link(L, msg) {
    var by = {}, t = Object.assign({}, ticks());
    L.forEach(function (x) { var f = by[x.f.id] || (by[x.f.id] = K.clone(K.byId(S.work, x.f.id))), l = f.rows[x.i]; (l.m || []).forEach(function (k) { delete t[k]; }); if (x.ks) { l.m = x.ks; delete l.x; x.ks.forEach(function (k) { t[k] = 1; }); } else delete l.m; if (x.skip !== undefined) { if (x.skip) l.x = 1; else delete l.x; } });
    var ops = Object.keys(by).map(function (id) { return { path: "work/" + id, d: K.bare(by[id]) }; }); ops.push({ path: "settings/desk9", d: Object.assign({}, S.desk9, { bank: t }) });
    return K.write(function () { return K.db.batch(ops); }, msg);
  }
  /* what is beyond doubt is linked at once: the number is the same, or there is one entry only with this amount, day and name */
  function sure(quiet) {
    var F = free(), out = []; lines().forEach(function (x) { if (x.on || x.l.x) return; var g = guesses(x.l, F); if (g.length && (g[0].s === 100 || g[0].s >= 85) && (!g[1] || g[1].s < g[0].s)) { out.push({ f: x.f, i: x.i, ks: g[0].o.ks }); F = F.filter(function (o) { return o !== g[0].o; }); } });
    if (out.length) return link(out, plural(out.length, "line") + " found in the books"); if (quiet === true) toast("Nothing more is beyond doubt. The rest needs a look.");
  }
  K.bankSure = sure;
  /* one line of the bank */
  function open(x0) {
    var id = x0.f.id, i = x0.i, box = h("div", { class: "stack" }), sheet, find = function () { return lines().filter(function (x) { return x.f.id === id && x.i === i; })[0]; };
    function after(s) { if (!s) return; K.over(s, function () { var x = find(); if (x && !x.on) { var g = guesses(x.l, free()).filter(function (y) { return y.s >= 50; }); if (g.length === 1 || (g[0] && g[1] && g[0].s > g[1].s)) return link([{ f: x.f, i: i, ks: g[0].o.ks }], "Linked").then(draw); } draw(); }); }
    function draw() {
      var x = find(); if (!x) return; var l = x.l, inn = l.a > 0, F = free(), g = guesses(l, F).slice(0, 4), start = { amt: Math.abs(l.a), date: l.d, mode: /upi/i.test(l.t) ? "UPI" : /chq|cheque|clg/i.test(l.t) ? "Cheque" : "Bank transfer", ref: {}, note: "" };
      if (l.r) start.ref[start.mode === "Cheque" ? "chqNo" : "txn"] = l.r;
      fill(box, h("div", { class: "totals" }, h("div", { class: "big" }, h("span", null, inn ? "Money came in" : "Money went out"), h("span", { class: "num" }, "₹ " + m2(Math.abs(l.a)))), h("div", null, h("span", null, "On"), h("span", null, fmtDate(l.d))), l.b != null ? h("div", null, h("span", null, "Balance after it"), h("span", { class: "num" }, m2(l.b))) : null), h("p", null, l.t || "No text"), l.r ? h("p", { class: "note" }, "Number: " + l.r) : null,
        x.on ? [h("h4", null, "In the books as"), h("ul", { class: "flist" }, K.lineBtn("check", x.on.what, [x.on.who, fmtDate(x.on.d)].filter(Boolean).join(", "), h("b", { class: "num" }, signed(x.on.a)), function () { K.openRec(x.on.go); })), h("div", { class: "actions" }, btn("It is not this one", "x", function () { return link([{ f: x.f, i: i }], "Taken apart").then(draw); }, "small"))] :
        l.x ? [h("p", { class: "note" }, "Left out: it is not compared with the books."), h("div", { class: "actions" }, btn("Bring it back", "undo-2", function () { return link([{ f: x.f, i: i, skip: false }]).then(draw); }, "small"))] :
        [g.length ? [h("h4", null, g[0].s === 100 ? "The number is the same" : "It could be"), h("ul", { class: "flist" }, g.map(function (y) { return K.lineBtn("link", y.o.what, [y.o.who, fmtDate(y.o.d), y.o.ref].filter(Boolean).join(", "), h("b", { class: "num" }, signed(y.o.a)), function () { return link([{ f: x.f, i: i, ks: y.o.ks }], "Linked").then(function () { K.closeSheet(); }); }); }))] : h("p", { class: "note" }, "No entry in the books has this amount near this day."),
          h("h4", null, "Write it down now"), h("div", { class: "choice" }, (inn ? [["hand-coins", "A customer paid", "Opens a payment with this amount", function () { after(K.payNew(null, null, start)); }], ["refresh-cw", "Cash put into the bank, or the owner's money", "", function () { after(T.form("moves", null, { kind: "Cash put into the bank", amount: start.amt, date: l.d, note: l.t.slice(0, 60) })); }]]
            : [["package-plus", "A supplier was paid", K.toPay().length ? "Choose the bill" : "No bill is open", function () { pickBill(start, after); }], ["coins", "An expense", /charge|gst|fee|sms|amc/i.test(l.t) ? "Such as bank charges" : "", function () { after(K.expenseSheet(Object.assign({ cat: "Other", mode: start.mode, amount: start.amt, day10: l.d, to: /charge|fee|sms/i.test(l.t) ? "Bank" : "", note: l.t.slice(0, 80) }, start.ref), true)); }], ["refresh-cw", "Cash taken out, or the owner's money", "", function () { after(T.form("moves", null, { kind: "Cash taken from the bank", amount: start.amt, date: l.d, note: l.t.slice(0, 60) })); }]]).map(function (y) { return K.choiceRow(y[0], y[1], y[2], y[3]); })),
          h("div", { class: "actions" }, F.length ? btn("Look through all open entries", "search", function () { pickEntry(x, F, draw); }, "small") : null, btn("Leave it out", "ban", function () { return link([{ f: x.f, i: i, skip: true }], "Left out").then(function () { K.closeSheet(); }); }, "small"))]);
    }
    draw(); sheet = K.openSheet("Line of the bank", box, { guard: false }); return sheet;
  }
  function pickBill(start, then) {
    var o = K.toPay(); if (!o.length) { toast("No supplier's bill is open. Add the purchase first.", true); return; }
    K.openSheet("Which bill was paid?", h("ul", { class: "flist" }, o.slice().sort(function (a, b) { return Math.abs(a.i.left - start.amt) - Math.abs(b.i.left - start.amt); }).slice(0, 30).map(function (x) { return K.lineBtn("shopping-cart", x.p.supplier || "Supplier", "Bill " + (x.p.no || "") + ", " + fmtDate(x.p.date), h("b", { class: "num" }, money(x.i.left)), function () { K.closeSheet(function () { then(K.supplierPay(x.p, null, start)); }); }); })), { guard: false });
  }
  function pickEntry(x, F, then) {
    var out = h("div"), q = h("input", { type: "search", class: "search", placeholder: "Name, number or amount", "aria-label": "Search entries" }), sign = x.l.a > 0;
    function run() { var w = q.value.trim().toLowerCase(), l = F.filter(function (o) { return (o.a > 0) === sign && (!w || [o.what, o.who, o.ref, o.a, fmtDate(o.d)].join(" ").toLowerCase().indexOf(w) >= 0); }).sort(function (a, b) { return Math.abs(a.a - x.l.a) - Math.abs(b.a - x.l.a); }).slice(0, 30); fill(out, l.length ? h("ul", { class: "flist" }, l.map(function (o) { return K.lineBtn("link", o.what, [o.who, fmtDate(o.d)].filter(Boolean).join(", "), h("b", { class: "num" }, signed(o.a)), function () { if (Math.abs(o.a - x.l.a) > 0.005) { toast("The amounts are not the same: " + money(Math.abs(o.a)) + " in the books, " + money(Math.abs(x.l.a)) + " at the bank. Correct the entry first.", true); return; } return link([{ f: x.f, i: x.i, ks: o.ks }], "Linked").then(function () { K.closeSheet(function () { then(); }); }); }); })) : h("p", { class: "note" }, "Nothing matches.")); }
    q.addEventListener("input", run); run(); K.openSheet("Which entry is it?", h("div", { class: "stack" }, q, out), { guard: false });
  }

  /* ---------- 5. TAB BANK ---------- */
  function bankTab(box, redraw) {
    var L = lines(), F = files(), bk = books(), balB = T.purse().bank, last = F[0], theirs = null; if (last) { var b = last.rows.filter(function (l) { return l.b != null; }); if (b.length) theirs = b[b.length - 1].b; }
    /* our balance on the day of the last line, so that both sides speak of the same day */
    var ours = last ? T.balance("", last.until).Bank || 0 : balB, todo = L.filter(function (x) { return !x.on && !x.l.x; }), used = {}; L.forEach(function (x) { if (x.on) x.on.ks.forEach(function (k) { used[k] = 1; }); });
    var t = ticks(), miss = bk.filter(function (o) { return !o.ks.some(function (k) { return used[k] || t[k]; }); }).reverse(), diff = theirs == null ? null : r2(theirs - ours);
    var q = K.finder("bank10", "text, number or amount", rows), chips = h("div"), list = h("div", { class: "stack" });
    function rows() {
      var w = K.found("bank10"), hit = function (t) { return !w || t.toLowerCase().indexOf(w) >= 0; }, V = [["Open", todo], ["Found", L.filter(function (x) { return x.on; })], ["Not at the bank", miss], ["Left out", L.filter(function (x) { return x.l.x && !x.on; })]].filter(function (x) { return x[1].length || x[0] === "Open" || x[0] === "Not at the bank"; }); if (!V.some(function (x) { return x[0] === B.show; })) B.show = "Open";
      fill(chips, K.chipRow(V.map(function (x) { return x[0]; }), B.show, function (v) { B.show = v; rows(); }));
      var now = V.filter(function (x) { return x[0] === B.show; })[0][1], G = B.show === "Not at the bank", l = now.filter(function (x) { return G ? hit([x.what, x.who, x.ref, x.a].join(" ")) : hit([x.l.t, x.l.r, x.l.a, x.on ? x.on.who : ""].join(" ")); });
      l = K.order("bank10" + (G ? "b" : ""), l, function (x) { return G ? { d: x.d, a: Math.abs(x.a), w: x.who } : { d: x.l.d, a: Math.abs(x.l.a), w: x.l.t }; }, "dwa", rows, q); var pg = K.paged(l, "bank10", 40, B.show + w, rows, list), free1 = G ? null : free();
      fill(list, l.length ? h("ul", { class: "flist box" }, pg.rows.map(function (x) {
        if (G) { var c = h("input", { type: "checkbox", "aria-label": "On the statement" }); c.addEventListener("change", function () { var n = Object.assign({}, ticks()); x.ks.forEach(function (k) { if (c.checked) n[k] = 1; else delete n[k]; }); K.db.doc("settings/desk9").set(Object.assign({}, S.desk9, { bank: n })); }); return h("li", null, h("label", { class: "rowlab" }, c, h("span", { class: "grow" }, h("b", null, x.what), h("small", null, [fmtDate(x.d), x.who, x.ref].filter(Boolean).join(", "))), h("b", { class: "num" + (x.a < 0 ? " minus" : "") }, signed(x.a)))); }
        var g = x.on || x.l.x ? [] : guesses(x.l, free1);
        return K.lineBtn(x.l.a > 0 ? "banknote-arrow-down" : "banknote-arrow-up", x.on ? x.on.what + (x.on.who ? ", " + x.on.who : "") : x.l.t || "No text", [fmtDate(x.l.d), x.on ? x.l.t.slice(0, 50) : x.l.r, F.length > 1 ? x.f.name : ""].filter(Boolean).join(" · "), h("span", { class: "lineend" }, h("b", { class: "num" + (x.l.a < 0 ? " minus" : "") }, signed(x.l.a)), x.on ? pill("Found", "ok") : x.l.x ? pill("Left out", "") : g.length ? pill("Looks known", "warn") : pill("New", "bad")), function () { open(x); });
      })) : h("div", { class: "empty" }, B.show === "Open" ? (F.length ? "Every line of the bank is in the books." : "Bring in the first file of your bank. Until then you can tick the entries by hand under Not at the bank.") : G ? "Every entry of the books was found at the bank." : "Nothing here."), pg.bar);
    }
    fill(box, K.strip([["Our balance", signed(ours), last ? "on " + fmtDate(last.until) : "today"], ["At the bank", theirs == null ? "Not known" : signed(theirs), last ? last.name + ", " + fmtDate(last.until) : "bring in a file"], ["Difference", diff == null ? "Not known" : signed(diff), diff === null ? "" : diff ? todo.length + " new, " + miss.length + " not at the bank" : "agreed up to " + fmtDate(last.until)]]),
      K.bar(btn("Bring in a bank file", "upload", upload, "primary"), todo.length ? btn("Find the sure ones", "check", function () { return sure(true); }) : null, F.length ? btn("Files", "folder-open", fileList) : null), L.length + miss.length > 3 ? q : null, chips, list); rows();
  }
  function fileList() {
    K.openSheet("Bank files", h("ul", { class: "flist" }, files().map(function (f) { var on = f.rows.filter(function (l) { return l.m; }).length; return h("li", { class: "inv10" }, h("span", { class: "rowlab" }, ic("landmark"), h("span", { class: "grow" }, h("b", null, f.name), h("small", null, fmtDate(f.from) + " to " + fmtDate(f.until) + ", " + plural(f.rows.length, "line") + ", " + on + " found, by " + (f.by || "")))), K.delBtn(async function () { var t = Object.assign({}, ticks()); f.rows.forEach(function (l) { (l.m || []).forEach(function (k) { delete t[k]; }); }); if (await K.write(function () { return K.db.batch([{ path: "work/" + f.id, x: true }, { path: "settings/desk9", d: Object.assign({}, S.desk9, { bank: t }) }]); }, "File taken out. The books are as they were.")) K.closeSheet(); }, "Delete")); })), { guard: false });
  }

  /* ---------- 6. TAB CASH ---------- */
  var NOTES = [500, 200, 100, 50, 20, 10, 1];
  function cashTab(box) {
    var ours = T.purse().cash, L = W("checks").filter(function (r) { return r.kind === "cash"; }).sort(K.byDate), good = L.filter(function (r) { return Math.abs(num(r.theirs) - num(r.ours)) < 0.5; })[0], E = T.entries().filter(function (e) { return e.rows.some(function (x) { return x[0] === "Cash"; }); }).slice(-12).reverse();
    fill(box, K.strip([["Cash in the books", signed(ours), "today"], ["Counted last", L[0] ? signed(num(L[0].theirs)) : "Never", L[0] ? fmtDate(L[0].date) + ", by " + (L[0].by || "") : "count it once a week"], ["Agreed up to", good ? fmtDate(good.date) : "Not yet", L[0] && L[0] !== good ? "Last time " + signed(r2(num(L[0].theirs) - num(L[0].ours))) + " apart" : ""]]), K.bar(btn("Count the cash", "calculator", count, "primary")),
      h("div", { class: "cols9" }, card("Counts", "clipboard-check", L.length ? h("ul", { class: "flist" }, L.slice(0, 20).map(function (r) { var d = r2(num(r.theirs) - num(r.ours)); return h("li", null, h("span", { class: "rowlab" }, h("span", { class: "grow" }, h("b", null, fmtDate(r.date) + ", " + money(r.theirs)), h("small", null, ["by " + (r.by || ""), r.note].filter(Boolean).join(", "))), d ? pill(signed(d) + " apart", "bad") : pill("Agreed", "ok"))); })) : h("p", { class: "note" }, "No count yet.")),
        card("The last cash entries", "banknote", E.length ? h("ul", { class: "flist" }, E.map(function (e) { var a = e.rows.reduce(function (n, x) { return x[0] === "Cash" ? r2(n + x[1] - x[2]) : n; }, 0); return K.lineBtn("banknote", e.what, [fmtDate(e.date), e.who].filter(Boolean).join(", "), h("b", { class: "num" + (a < 0 ? " minus" : "") }, signed(a)), function () { K.openRec(e.go); }); })) : h("p", { class: "note" }, "No cash entry yet."))));
  }
  function count() {
    var ours = T.purse().cash, I = {}, tot = h("div", { class: "totals" }), note = inp("cc-note", "text", "", { placeholder: "Optional, for example why it is short" });
    function sum() { var t = NOTES.reduce(function (n, x) { return r2(n + x * num(I[x].value)); }, 0), d = r2(t - ours); fill(tot, h("div", null, h("span", null, "In the books"), h("span", { class: "num" }, m2(ours))), h("div", { class: "big" }, h("span", null, "Counted"), h("span", { class: "num" }, "₹ " + m2(t))), h("div", null, h("span", null, Math.abs(d) < 0.5 ? "Both are the same" : d > 0 ? "More than in the books" : "Less than in the books"), h("span", { class: "num" }, m2(Math.abs(d))))); return t; }
    var grid = h("div", { class: "grid3" }, NOTES.map(function (n) { I[n] = inp("cc-" + n, "number", "", { inputmode: "decimal", min: "0", step: n === 1 ? "any" : "1", placeholder: "0" }); I[n].addEventListener("input", sum); return fld(n === 1 ? "Coins together (₹)" : "₹" + n + " notes", I[n]); })); sum();
    K.openSheet("Count the cash", h("div", { class: "stack" }, grid, tot, fld("Note", note)), { foot: [btn("Save the count", null, async function () { var t = sum(); if (await K.write(function () { return K.db.batch([{ path: "work/" + K.newId("work"), d: { tool: "checks", kind: "cash", name: "Cash", date: day(), ours: r2(ours), theirs: t, notes: NOTES.map(function (n) { return [n, num(I[n].value)]; }).filter(function (x) { return x[1]; }), note: note.value.trim(), by: K.who(), created: K.stamp() } }]); }, Math.abs(t - ours) < 0.5 ? "The cash agrees with the books" : "Saved. The cash and the books are " + money(Math.abs(r2(t - ours))) + " apart")) K.closeSheet(); }, "primary grow")] });
  }

  /* ---------- 7. TAB CUSTOMERS AND SUPPLIERS ---------- */
  /* all lines of a supplier: add is what we owe more, less is what we paid or sent back */
  function supplierLines(name) {
    var k = K.custKey(name), L = []; S.purchases.forEach(function (p) { if (K.custKey(p.supplier) !== k) return; var i = K.purInfo(p); L.push({ date: p.date || "", t: "Bill " + (p.no || "without number"), add: i.g, less: 0, go: "purchases/" + p.id }); (p.pays || []).forEach(function (x) { L.push({ date: x.date || p.date || "", t: (x.mode === "Goods returned" ? "Goods sent back" : "Paid, " + x.mode) + (K.refText(x) ? ", " + K.refText(x) : "") + (p.no ? ", bill " + p.no : ""), add: 0, less: num(x.amount), go: "purchases/" + p.id }); }); var rest = r2(i.g - i.paid); if (p.settled && rest > 0.004) L.push({ date: ((p.pays || []).slice(-1)[0] || p).date, t: "Discount, bill " + (p.no || ""), add: 0, less: rest, go: "purchases/" + p.id }); });
    L.sort(function (a, b) { return a.date.localeCompare(b.date); }); var b = 0; L.forEach(function (x) { b = r2(b + x.add - x.less); x.bal = b; }); return { lines: L, bal: b };
  }
  function parties() {
    var out = [], due = K.dues(), seen = {}, last = {}; W("checks").forEach(function (r) { if (r.kind !== "party") return; var k = r.side + "|" + K.custKey(r.name); if (!last[k] || last[k].date < r.date || (last[k].date === r.date && last[k].created < r.created)) last[k] = r; });
    K.everyCustomer().forEach(function (c) { var k = K.custKey(c.name); if (due[k] !== undefined) out.push({ side: "in", name: c.name, bal: due[k], last: last["in|" + k] }); });
    S.purchases.forEach(function (p) { var k = K.custKey(p.supplier); if (!k || seen[k]) return; seen[k] = 1; out.push({ side: "out", name: p.supplier, bal: T.owed(p.supplier), last: last["out|" + k] }); }); return out;
  }
  function partyTab(box) {
    var P = parties(), q = K.finder("party10", "customer or supplier", rows), list = h("div", { class: "stack" }), late = K.iso(K.addDays(K.today(), -90)), old = P.filter(function (p) { return Math.abs(p.bal) > 0.5 && (!p.last || p.last.date < late); }).length;
    function rows() {
      var w = K.found("party10"), l = P.filter(function (p) { return !w || p.name.toLowerCase().indexOf(w) >= 0; }).sort(function (a, b) { return Math.abs(b.bal) - Math.abs(a.bal); });
      l = K.order("party10", l, function (p) { return { w: p.name, a: Math.abs(p.bal), d: p.last ? p.last.date : "" }; }, "wa", rows, q, "Highest balance first"); var pg = K.paged(l, "party10", 40, w, rows, list);
      fill(list, l.length ? h("ul", { class: "flist box" }, pg.rows.map(function (p) { var d = p.last ? r2(num(p.last.theirs) - num(p.last.ours)) : 0; return K.lineBtn(p.side === "in" ? "users" : "factory", p.name, (p.side === "in" ? "Customer" : "Supplier") + (p.last ? ", checked on " + fmtDate(p.last.date) : ", never checked"), h("span", { class: "lineend" }, h("b", { class: "num" }, signed(p.bal)), !p.last ? null : Math.abs(d) < 0.5 ? pill("Agreed", "ok") : pill(money(Math.abs(d)) + " apart", "bad")), function () { party(p); }); })) : h("div", { class: "empty" }, "Nobody matches."), pg.bar);
    }
    var sumOf = function (s) { return P.reduce(function (n, p) { return p.side === s && p.bal > 0 ? r2(n + p.bal) : n; }, 0); };
    fill(box, K.strip([["Customers owe us", money(sumOf("in")), "open invoices"], ["We owe suppliers", money(sumOf("out")), "open bills"], ["To check", String(old), "not agreed in the last 90 days"]]), P.length > 2 ? q : null, list); rows();
  }
  function party(p) {
    var A = p.side === "in" ? K.accountOf(p.name) : supplierLines(p.name), date = inp("pt-date", "date", day(), { max: day() }), th = inp("pt-their", "number", "", { inputmode: "decimal", step: "any", placeholder: "0" }), note = inp("pt-note", "text", "", { placeholder: "Optional" }), tot = h("div", { class: "totals" }), rows = h("div", { class: "table-wrap" });
    function at() { var l = A.lines.filter(function (x) { return x.date <= (date.value || day()); }); return { l: l, b: l.length ? l[l.length - 1].bal : 0 }; }
    function draw() { var x = at(), d = r2(num(th.value) - x.b); fill(tot, h("div", null, h("span", null, "Our balance on this day"), h("span", { class: "num" }, m2(x.b))), h("div", null, h("span", null, "On their paper"), h("span", { class: "num" }, th.value === "" ? "Not typed yet" : m2(num(th.value)))), h("div", { class: "big" }, h("span", null, "Difference"), h("span", { class: "num" }, th.value === "" ? "\u2013" : m2(d))));
      /* the entries that explain it: one line with exactly this amount stands out */
      fill(rows, h("table", { class: "t9" }, h("thead", null, h("tr", null, h("th", null, "Date"), h("th", null, "Entry"), h("th", { class: "num" }, "Amount"), h("th", { class: "num" }, "Balance"))), h("tbody", null, x.l.slice(-40).reverse().map(function (y) { var a = r2(y.add - y.less), same = th.value !== "" && d && Math.abs(Math.abs(a) - Math.abs(d)) < 0.5; return h("tr", { class: same ? "tot" : "" }, h("td", null, K.dmy(y.date)), h("td", null, y.t + (same ? " (this is exactly the difference)" : "")), h("td", { class: "num" }, a < 0 ? "\u2212" + m2(-a) : m2(a)), h("td", { class: "num" }, m2(y.bal))); })))); }
    [date, th].forEach(function (x) { x.addEventListener("input", draw); }); draw();
    K.openSheet(p.name, h("div", { class: "stack" }, p.last ? h("p", { class: "note" }, "Last check on " + fmtDate(p.last.date) + " by " + (p.last.by || "") + ": ours " + money(p.last.ours) + ", theirs " + money(p.last.theirs) + (p.last.note ? ". " + p.last.note : "") + ".") : null, h("div", { class: "grid2" }, fld("Balance on", date), fld(p.side === "in" ? "Balance on the customer's paper (₹)" : "Balance on the supplier's paper (₹)", th)), tot, fld("Note", note), h("h4", null, "The entries behind it"), rows), { wide: true, foot: [p.side === "in" ? btn("Our statement", "file-text", function () { K.statementSheet(p.name); }, "grow") : null, btn("Save this check", null, async function () { if (th.value === "") { toast("Type the balance that stands on their paper", true); th.focus(); return; } var b = at().b, d = r2(num(th.value) - b); if (await K.write(function () { return K.db.batch([{ path: "work/" + K.newId("work"), d: { tool: "checks", kind: "party", side: p.side, name: p.name, date: date.value || day(), ours: b, theirs: r2(num(th.value)), note: note.value.trim(), by: K.who(), created: K.stamp() } }]); }, Math.abs(d) < 0.5 ? "Agreed up to " + fmtDate(date.value) : "Saved with a difference of " + money(Math.abs(d)))) K.closeSheet(); }, "primary grow")] });
  }

  /* ---------- 8. THE PAGE ---------- */
  K.pages9.bank = function () {
    var root = h("div", { class: "stack" }), top = h("div"), box = h("div", { class: "stack" });
    function draw() {
      fill(top, K.seg([["bank", "Bank"], ["cash", "Cash"], ["party", "Customers and suppliers"]], B.tab, function (v) { B.tab = v; draw(); }, "Which check"));
      if (B.tab === "cash") cashTab(box); else if (B.tab === "party") partyTab(box); else bankTab(box, draw);
    }
    root.append(top, box);
    return { title: function () { return "Account checks"; }, sub: function () { return "Bank, cash, customers and suppliers"; }, el: root, refresh: draw };
  };
});

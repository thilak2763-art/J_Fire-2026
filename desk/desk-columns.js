/* ==========================================================
   DESK, COLUMNS AND SECTIONS OF THE PAPERS, new in version 1.12

   PARTS
   1  The rates of a paper: one rate, a supply rate, an erection rate, or both beside each other
   2  The plan of a paper: which columns and sections it prints, and what they are called
   3  The tabs in Settings, Papers, Design of papers

   The choice stands in the design of the company (settings/desk9, design): rates, names2, cols and parts.
   A paper keeps its own choice of rates (rates), so another setting later never changes what an old paper says.
   An erection amount that stands in a paper is always printed, whatever is chosen.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, btn = K.btn, fld = K.fld, inp = K.inp, num = K.num, toast = K.toast, ic = K.ic;

  /* ---------- 1. THE RATES ---------- */
  var WAYS = [["one", "One rate"], ["s", "Supply"], ["e", "Erection"], ["both", "Both"]];
  function norm(v) { return WAYS.some(function (x) { return x[0] === v; }) ? v : ""; }
  function hasErate(L) { return (L || []).some(function (i) { return i && !i.sec && num(i.erate); }); }
  /* what a paper shows. Papers from before 1.12 carry no choice: they show both only when there is an erection amount */
  K.wayOf = function (r) { if (hasErate(r.items || r.lines)) return "both"; return norm(r.rates) || "one"; };
  /* what a new paper starts with */
  K.wayNew = function (r) { if (hasErate(r && (r.items || r.lines))) return "both"; return norm(r && r.rates) || norm(K.designNow().rates) || "one"; };
  function plus(a, b) { return Math.round((num(a) + num(b)) * 1e6) / 1e6; }
  /* the price of the list for a paper of that kind */
  K.listRate = function (li, way) { return way === "e" ? num(li.erate) || num(li.rate) : way === "one" ? plus(li.rate, li.erate) : num(li.rate); };
  /* lines that come fresh from the list */
  K.asWay = function (L, way) { L.forEach(function (i) { if (i.sec || way === "both" || !num(i.erate)) return; if (way === "e") i.rate = num(i.erate); else if (way === "one") { i.split9 = [num(i.rate), num(i.erate)]; i.rate = plus(i.rate, i.erate); } i.erate = ""; }); return L; };
  /* one rate on the paper: an erection amount is added to it, never left out. Gives the number of lines */
  K.foldRates = function (L, way) { var n = 0; if (way !== "both") (L || []).forEach(function (i) { if (i.sec || !num(i.erate)) return; i.split9 = [num(i.rate), num(i.erate)]; i.rate = plus(i.rate, i.erate); i.erate = ""; n++; }); return n; };
  K.splitNow = function (i) { var s = i.split9; return s && num(s[1]) && plus(s[0], s[1]) === num(i.rate) ? s : null; };
  K.turnRates = function (L, from, to) {
    if (from === to) return 0; if (to !== "both") return K.foldRates(L, to);
    L.forEach(function (i) { if (i.sec) return; var s = K.splitNow(i); if (s) { i.rate = s[0]; i.erate = s[1]; } else if (from === "e" && num(i.rate)) { i.erate = i.rate; i.rate = ""; } delete i.split9; }); return 0;
  };
  /* the four buttons above the items of a form. o: way(), set(way), items(), after() */
  K.waySeg = function (o) {
    return fld("Rates on this paper", K.seg(WAYS, o.way(), function (v) { var n = K.turnRates(o.items(), o.way(), v); o.set(v); K.markDirty(); o.after(); if (n) toast("Supply and erection are added into one rate. The total stays the same."); }, "Rates on this paper"));
  };

  /* ---------- 2. THE PLAN ---------- */
  function names2() { var n = K.designNow().names2 || {}; return [n.s || "Supply Rate", n.e || "Erection Rate"]; }
  K.rateNames = names2;
  K.rateLabel = function (way) { return way === "e" ? names2()[1] : way === "s" || way === "both" ? names2()[0] : col("rate").n || "Rate"; };
  function col(k) { return (K.designNow().cols || {})[k] || {}; }
  K.ownCols = function () { return (K.designNow().cols || {}).own || []; };
  /* papers for which the law says what has to stand on them */
  function law(r) { return !r.paper && /^(TAX INVOICE|BILL OF SUPPLY|CREDIT NOTE)$/.test(r.docType || "TAX INVOICE"); }
  function m2(n) { return num(n) ? K.m2(num(n)) : ""; }
  /* the columns from left to right. rates: the GST rates in the paper. room: how many columns there may be beside the text (Excel), or nothing */
  K.paperCols = function (inv, k, room) {
    var way = K.wayOf(inv), need = law(inv), out = [], under = [], both = way === "both", n2 = names2(), cg = col("gst"), chs = col("hsn"), own = K.ownCols().filter(function (o) { return o.n; });
    var no = col("no").off ? null : { k: "no", h: col("no").n || "S.No", w: 10, a: "c" }, desc = { k: "desc", h: col("desc").n || (both ? "Description" : "Description of Goods / Services"), w: 0 },
      hs = { k: "hsn", h: chs.n || "HSN / SAC", w: 19, a: "c" }, gs = { k: "gst", h: "GST %", w: 13, a: "c" },
      qty = col("qty").off && !need ? null : { k: "qty", h: col("qty").n || "Qty", w: both ? 11 : 14, a: "c" }, unit = col("unit").off && !need ? null : { k: "unit", h: col("unit").n || "Unit", w: both ? 12 : 14, a: "c" },
      amt = col("amt").n || "Amount";
    var R = both ? [{ k: "rate", h: "U. Rate (Rs.)", w: 20, a: "r", g: 0 }, { k: "sum", h: amt + " (Rs.)", w: 22, a: "r", g: 0 }, { k: "erate", h: "U. Rate (Rs.)", w: 19, a: "r", g: 1 }, { k: "esum", h: amt + " (Rs.)", w: 22, a: "r", g: 1 }]
      : [{ k: "rate", h: K.rateLabel(way) + " (Rs.)", w: 26, a: "r" }, { k: "sum", h: amt + " (Rs.)", w: 30, a: "r" }];
    var tax = k.rates.some(function (r) { return r.rate; }), mixed = k.rates.length > 1, opt = [];
    own.forEach(function (o) { var x = { k: "own", id: o.k, h: o.n, w: 22 }; if (o.at === "under") under.push(x); else opt.push(x); });
    if (chs.at === "col") opt.push(hs); else if (chs.at !== "off" || need) under.push(hs);
    if (cg.at === "col" && tax) opt.push(gs); else if (mixed) under.push(gs);
    /* what does not fit beside the text goes under it, the last one first */
    var fix = [no, qty, unit].filter(Boolean).concat(R), wide = function () { return 179.6 - fix.concat(opt).reduce(function (n, x) { return n + x.w; }, 0); };
    if (!both && wide() < 60) { fix.concat(opt).forEach(function (x) { x.w = { qty: 11, unit: 12, rate: 21, sum: 24, own: 18 }[x.k] || x.w; }); }
    while (opt.length && (room ? fix.length + opt.length + 1 > room : wide() < 46)) { var y = opt.pop(); if (y.k !== "gst" || mixed) under.push(y); }
    under.sort(function (x, y) { return "own hsn gst".indexOf(x.k) - "own hsn gst".indexOf(y.k); });
    desc.w = wide(); out = [no, desc].concat(opt.filter(function (x) { return x !== gs; }), [qty, unit], opt.filter(function (x) { return x === gs; }), R).filter(Boolean);
    function cell(x, i, nr) {
      if (x.k === "no") return String(nr); if (x.k === "hsn") return i.hsn || ""; if (x.k === "gst") return num(i.gst) + "%"; if (x.k === "own") return String((i.own || {})[x.id] || ""); if (x.k === "qty") return String(num(i.qty) || ""); if (x.k === "unit") return i.unit || "";
      if (x.k === "rate") return m2(i.rate); if (x.k === "erate") return m2(i.erate); if (x.k === "sum") return m2(K.r2(num(i.qty) * num(i.rate))); if (x.k === "esum") return m2(K.r2(num(i.qty) * num(i.erate)));
      return (i.desc || "") + under.map(function (u) { var v = cell(u, i); return v ? "\n" + (u.k === "gst" ? "GST" : u.h) + " : " + v : ""; }).join("");
    }
    var at = out.findIndex(function (x) { return x.g === 0; });
    return { way: way, both: both, cols: out, cell: cell, group: both ? [[at, at + 1, n2[0]], [at + 2, at + 3, n2[1]]] : null, names: n2 };
  };
  /* the sections. Every one is printed until it is switched off in the design */
  var PARTS = [["title", "Title of the work", ""], ["heads", "Headings between the items", ""], ["subject", "Subject of a quotation", ""], ["words", "Amount in words", "AMOUNT (IN WORDS)"], ["tax", "GST table", "", 1], ["notes", "Notes", "NOTES"], ["terms", "Terms and conditions", "TERMS & CONDITIONS"], ["decl", "Declaration", "DECLARATION"], ["bank", "Bank details", "COMPANY'S BANK DETAILS"], ["csign", "Customer's signature", "Customer's seal & signature"]];
  K.partOn = function (k, inv) { var p = (K.designNow().parts || {})[k] || {}; return !p.off || (k === "tax" && law(inv || {})); };
  K.partName = function (k, usual) { return ((K.designNow().parts || {})[k] || {}).n || usual; };
  K.ownParts = function (inv) { var q = inv.docType === "QUOTATION"; return ((K.designNow().parts || {}).own || []).filter(function (o) { return o.n && String(o.t || "").trim() && (!o.on || o.on === "all" || (o.on === "q") === q); }); };
  /* the boxes of the own columns in a form */
  K.ownFields = function (it, n, pre, tell) { return K.ownCols().filter(function (o) { return o.n; }).map(function (o, x) { var e = inp(pre + "x" + x + "-" + n, "text", (it.own || {})[o.k] || "", { maxlength: "120" }); e.addEventListener("input", function () { it.own = it.own || {}; it.own[o.k] = e.value; tell(); }); return fld(o.n, e); }); };
  K.ownKept = function (i) { var o = {}, n = 0; Object.keys(i.own || {}).forEach(function (k) { var v = String(i.own[k] || "").trim(); if (v) { o[k] = v; n++; } }); return n ? o : null; };

  /* ---------- 3. THE TABS IN SETTINGS ---------- */
  function key(p) { return p + Date.now().toString(36); }
  function put(g, box, k, o) { var a = Object.assign({}, g[box]); a[k] = Object.assign({}, a[k], o); ["n", "at"].forEach(function (x) { if (!a[k][x]) delete a[k][x]; }); if (!a[k].off) delete a[k].off; if (!Object.keys(a[k]).length) delete a[k]; var r = {}; r[box] = a; return r; }
  function tick(id, on, lock, name, go) { var c = h("input", { type: "checkbox", id: id, "aria-label": "Print " + name }); c.checked = on; c.disabled = !!lock; c.addEventListener("change", function () { go(c.checked); }); return h("label", { class: "tick12" }, c); }
  function name(id, v, usual, label, go) { var e = inp(id, "text", v, { maxlength: "40", placeholder: usual, "aria-label": "Name of " + label }); e.addEventListener("input", function () { go(e.value.replace(/\s+/g, " ").trim()); }); return e; }
  function row(a, b, note, more) { return h("div", { class: "row12" }, a, h("div", { class: "mid12" }, b, more || null, note ? h("p", { class: "note" }, note) : null)); }
  var LAWNOTE = "A tax invoice and a bill of supply print it always.";

  /* g: the design as it is typed now. set(o, again): takes a change, again draws the tab once more */
  K.colsTab = function (g, set) {
    var C = g.cols || {}, own = C.own || [], N = g.names2 || {}, way = norm(g.rates) || "one", c = function (k) { return C[k] || {}; };
    function setOwn(i, o, again) { var l = own.map(function (x, y) { return y === i ? (o ? Object.assign({}, x, o) : null) : x; }).filter(Boolean); own = l; C = Object.assign({}, g.cols, { own: l }); set({ cols: C }, again); }
    function put2(k, o, again) { var r = put(g, "cols", k, o); C = r.cols; set(r, again); }
    function rname(k, usual) { return name("dz-r" + k, N[k] || "", usual, usual, function (v) { N = Object.assign({}, N); if (v) N[k] = v; else delete N[k]; set({ names2: N }); }); }
    function simple(k, usual, lock, note) { return row(tick("dz-c-" + k, !c(k).off, lock, usual, function (v) { put2(k, { off: !v }, true); }), name("dz-n-" + k, c(k).n || "", usual, usual, function (v) { put2(k, { n: v }); }), note); }
    return [
      h("h4", null, "Rates of a new paper"), K.seg(WAYS, way, function (v) { set({ rates: v }, true); }, "Rates of a new paper"),
      h("p", { class: "note" }, "Every form has the same four buttons, for the one paper that needs something else. A paper with an erection amount always shows it."),
      way === "s" || way === "both" ? fld("Name of the supply rate", rname("s", "Supply Rate")) : null, way === "e" || way === "both" ? fld("Name of the erection rate", rname("e", "Erection Rate")) : null,
      h("h4", null, "Columns of the item table"), h("p", { class: "note" }, "Take the tick away to hide a column. Type in the box to give it another name."),
      simple("no", "S.No"), simple("desc", "Description", 1),
      own.map(function (o, i) { return row(h("button", { type: "button", class: "out12", "aria-label": "Remove the column " + (o.n || ""), onclick: function () { setOwn(i, null, true); } }, ic("trash-2")), name("dz-own" + i, o.n || "", "Such as Make or Size", "your column", function (v) { setOwn(i, { n: v }); }), "Your own column. Each item in a form gets a box for it.", K.seg([["", "Own column"], ["under", "Under the text"]], o.at || "", function (v) { setOwn(i, { at: v }, true); }, "Place of your column")); }),
      own.length < 2 ? h("div", { class: "actions" }, btn("Add a column", "plus", function () { own = own.concat({ k: key("x"), n: "" }); set({ cols: Object.assign({}, g.cols, { own: own }) }, true); }, "small")) : null,
      row(tick("dz-c-hsn", c("hsn").at !== "off", 0, "HSN / SAC", function (v) { put2("hsn", { at: v ? "" : "off" }, true); }), name("dz-n-hsn", c("hsn").n || "", "HSN / SAC", "HSN / SAC", function (v) { put2("hsn", { n: v }); }), c("hsn").at === "off" ? LAWNOTE : "", c("hsn").at === "off" ? null : K.seg([["", "Under the text"], ["col", "Own column"]], c("hsn").at || "", function (v) { put2("hsn", { at: v }, true); }, "Place of HSN / SAC")),
      way === "both" && (c("hsn").at === "col" || c("gst").at === "col" || own.some(function (o) { return o.at !== "under"; })) ? h("p", { class: "note" }, "With both rates there is little room. What does not fit beside the text is printed under it.") : null,
      simple("qty", "Qty", 0, c("qty").off ? LAWNOTE : ""), simple("unit", "Unit", 0, c("unit").off ? LAWNOTE : ""),
      row(tick("dz-c-gst", true, 1, "GST %"), h("b", { class: "fix12" }, "GST %"), "", K.seg([["", "When rates differ"], ["col", "Own column"]], c("gst").at || "", function (v) { put2("gst", { at: v }, true); }, "Place of GST %")),
      way === "one" ? simple("rate", "Rate", 1) : null, simple("amt", "Amount", 1)
    ];
  };
  K.partsTab = function (g, set) {
    var P = g.parts || {}, own = P.own || [];
    function put2(k, o, again) { var r = put(g, "parts", k, o); P = r.parts; set(r, again); }
    function setOwn(i, o, again) { own = own.map(function (x, y) { return y === i ? (o ? Object.assign({}, x, o) : null) : x; }).filter(Boolean); set({ parts: Object.assign({}, g.parts, { own: own }) }, again); }
    return [
      h("h4", null, "Sections of a paper"), h("p", { class: "note" }, "Take the tick away to hide a section. Type in the box to give it another name."),
      PARTS.map(function (p) { var v = P[p[0]] || {}; return row(tick("dz-p-" + p[0], !v.off, 0, p[1], function (on) { put2(p[0], { off: !on }, true); }), p[2] ? [h("small", { class: "of12" }, p[1]), name("dz-m-" + p[0], v.n || "", p[2], p[1], function (t) { put2(p[0], { n: t }); })] : h("b", { class: "fix12" }, p[1]), p[3] && v.off ? LAWNOTE : ""); }),
      h("p", { class: "note" }, "Your company, the customer, the total and your signature stand on every paper."),
      h("h4", null, "Your own sections"),
      own.map(function (o, i) { var t = h("textarea", { id: "dz-t" + i, rows: 3, placeholder: "The text. One line for each point.", "aria-label": "Text of your section", value: o.t || "" }); t.addEventListener("input", function () { setOwn(i, { t: t.value }); }); return row(h("button", { type: "button", class: "out12", "aria-label": "Remove the section " + (o.n || ""), onclick: function () { setOwn(i, null, true); } }, ic("trash-2")), name("dz-s" + i, o.n || "", "Such as Scope of work", "your section", function (v) { setOwn(i, { n: v }); }), "", [t, K.seg([["all", "All"], ["q", "Quotations"], ["i", "Invoices"]], o.on || "all", function (v) { setOwn(i, { on: v }, true); }, "Papers with this section")]); }),
      own.length < 3 ? h("div", { class: "actions" }, btn("Add a section", "plus", function () { own = own.concat({ k: key("s"), n: "", t: "", on: "all" }); set({ parts: Object.assign({}, g.parts, { own: own }) }, true); }, "small")) : null
    ];
  };
});

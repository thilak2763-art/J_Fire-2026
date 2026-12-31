/* ==========================================================
   DESK, PAPER SIZES, new in version 1.10
   Each kind of paper has its own size: A4, A5, Letter, a roll of 58 or 80 mm, or an own width and height.
   A page is the same layout made smaller or larger as a whole. A roll is a layout of its own, one narrow strip as long as it has to be.

   PARTS
   1  The sizes
   2  The strip for a roll printer
   3  Settings, Papers, Paper sizes
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, btn = K.btn, fld = K.fld, inp = K.inp, sel = K.sel, num = K.num, r2 = K.r2, m2 = K.m2, toast = K.toast;

  /* ---------- 1. THE SIZES ---------- */
  var FIX = { A4: [210, 297], A5: [148, 210], Letter: [215.9, 279.4], A6: [105, 148] }, KINDS = ["Quotations", "Tax invoices", "Bills of supply", "Counter sale bills", "Proforma invoices", "Credit notes", "Delivery challans", "E-way challans", "Payment receipts", "Warranty certificates", "Service reports", "Letters", "MOU", "Other papers"],
    ROLL = { "Quotations": 1, "Tax invoices": 1, "Bills of supply": 1, "Counter sale bills": 1, "Proforma invoices": 1, "Credit notes": 1, "Delivery challans": 1, "Payment receipts": 1 };
  function read(v) {
    v = String(v || "A4"); if (v === "58" || v === "80") return { w: +v, roll: true }; if (FIX[v]) return { w: FIX[v][0], h: FIX[v][1] };
    var m = /^(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)$/.exec(v); return m ? { w: +m[1], h: +m[2] } : { w: 210, h: 297 };
  }
  function kept() { return (S.desk9 && S.desk9.sizes) || {}; }
  K.sizeOf = function (kind) { var g = read(kept()[kind]); return g.w === 210 && g.h === 297 ? null : g; };

  /* ---------- 2. THE STRIP ----------
     It is written twice: once to find out how long it is, once on a page of that length */
  function strip(w, write) {
    var pad = w < 70 ? 3 : 4, len = 2000;
    function run(d) {
      var y = 5, size = w < 70 ? 7.4 : 8.6, W = w - 2 * pad;
      function font(s, b) { d.setFont("helvetica", b ? "bold" : "normal"); d.setFontSize(s); d.setTextColor(0, 0, 0); }
      var P = {
        w: w, W: W, d: d, small: w < 70,
        line: function (t, o) { o = o || {}; t = K.both(t); var s = (o.size || 1) * size; font(s, o.bold); d.splitTextToSize(K.T(t) || " ", W).forEach(function (l) { d.text(l, o.center ? w / 2 : pad, y + s * 0.3, { align: o.center ? "center" : "left" }); y += s * 0.42; }); y += o.gap || 0; },
        /* a text on the left and an amount on the right. The amount is never cut */
        pair: function (a, b, o) { o = o || {}; var s = (o.size || 1) * size; font(s, o.bold); var bw = d.getTextWidth(K.T(b)) + 2, L = d.splitTextToSize(K.T(a) || " ", Math.max(12, W - bw)); d.text(K.T(b), w - pad, y + s * 0.3, { align: "right" }); L.forEach(function (l) { d.text(l, pad, y + s * 0.3); y += s * 0.42; }); y += o.gap || 0; },
        rule: function () { d.setDrawColor(0, 0, 0); d.setLineWidth(0.2); d.setLineDashPattern([0.8, 0.8], 0); d.line(pad, y + 0.6, w - pad, y + 0.6); d.setLineDashPattern([], 0); y += 2.6; },
        qr: function (t) { var q = Math.min(W, 34); if (K.qrPdf(d, t, (w - q) / 2, y + 1, q)) y += q + 3.5; }, gap: function (n) { y += n; }, logo: function () { var lw = Math.min(W * 0.7, 40), lh = lw * 27.4 / 52; K.paperLogo(d, (w - lw) / 2, y, lw, lh, "center"); y += lh + 2; }
      };
      write(P); return y + 6;
    }
    len = run(new window.jspdf.jsPDF({ unit: "mm", format: [w, 2000] })); var d = new window.jspdf.jsPDF({ unit: "mm", format: [w, Math.max(len, w + 1)], compress: true }); run(d); return { d: d, y: len };
  }
  function head(P, title, sub) {
    var b = K.biz(); if (Y().guest) P.line("SAMPLE, NOT A REAL DOCUMENT", { bold: true, center: true, gap: 1 });
    P.logo(); P.line(b.name, { bold: true, center: true, size: 1.35 }); P.line(b.address, { center: true, size: 0.9 }); P.line("Ph: " + b.phone, { center: true, size: 0.9 }); if (b.gstin) P.line("GSTIN: " + b.gstin, { center: true, bold: true, size: 0.95 }); P.rule(); P.line(title, { bold: true, center: true, size: 1.15 }); (sub || []).forEach(function (x) { if (x[1]) P.pair(x[0], x[1]); }); P.rule();
  }
  function Y() { return window.JF_SYNC.state(); }
  function billRoll(i, w) {
    var k = K.calcInv(i, K.biz()), T = { QUOTATION: "QUOTATION", "CREDIT NOTE": "CREDIT NOTE", "BILL OF SUPPLY": "BILL OF SUPPLY", "PROFORMA INVOICE": "PROFORMA INVOICE", "DELIVERY CHALLAN": "DELIVERY CHALLAN" }[i.docType] || "TAX INVOICE", priced = i.docType !== "DELIVERY CHALLAN" || i.priced, p = i.id && K.isBill(i) ? K.payInfo(i) : null, u = K.upiFor(i);
    return strip(w, function (P) {
      head(P, T, [["No", i.no], ["Date", K.dmy(i.date)], ["Pay by", i.payBy ? K.dmy(i.payBy) : ""]]); P.line(i.custName || "Customer", { bold: true }); if (i.custGstin) P.line("GSTIN: " + i.custGstin, { size: 0.92 }); if (i.custPhone) P.line("Ph: " + i.custPhone, { size: 0.92 }); P.rule(); var n = 0;
      (i.items || []).forEach(function (l) { if (l.sec) { if (String(l.desc || "").trim()) P.line(l.desc, { bold: true, size: 0.95 }); return; } n++; var rate = num(l.rate) + num(l.erate), text = n + ". " + String(l.desc || "").split("\n")[0], q = num(l.qty) + " " + (l.unit || "Nos"); P.line(text); if (priced) P.pair("   " + q + " x " + m2(rate) + (num(l.gst) ? ", GST " + num(l.gst) + "%" : ""), m2(K.lineAmt(l)), { gap: 0.6 }); else P.line("   " + q, { bold: true, gap: 0.6 }); });
      P.rule(); if (priced) { if (k.tax || k.round) P.pair("Without GST", m2(k.taxable)); if (k.tax) { if (k.intra) { P.pair("CGST", m2(k.cgst)); P.pair("SGST", m2(k.sgst)); } else P.pair("IGST", m2(k.igst)); } if (k.round) P.pair("Round off", m2(k.round)); P.pair("TOTAL Rs.", m2(k.grand), { bold: true, size: 1.35 }); P.line(K.rupeeWords(k.grand), { size: 0.9 }); }
      if (p && p.paid > 0) { K.receiptsOf(i.id).forEach(function (r) { P.pair("Paid, " + r.mode + " " + K.dmy(r.date), m2(r.amount)); }); P.pair(p.left > 0.5 ? "Still open" : "Paid in full", p.left > 0.5 ? m2(p.left) : "", { bold: true }); }
      if (u) { P.rule(); P.line("Scan to pay Rs. " + m2(u.left), { bold: true, center: true }); P.qr(u.link); P.line(u.id, { center: true, size: 0.85 }); }
      if (i.docType === "DELIVERY CHALLAN") { P.gap(12); P.line("Received by, date and signature", { size: 0.9 }); }
      P.rule(); P.line("Thank you", { center: true });
    });
  }
  /* the strip of a paper, or nothing when this kind has none */
  K.rollOf = function (kind, r) { if (kind === "versions") return null; if (kind === "invoices" || kind === "creditnotes") return function (w) { return billRoll(kind === "creditnotes" ? Object.assign({ docType: "CREDIT NOTE" }, r) : r, w); }; if (kind === "challans") return function (w) { return billRoll(Object.assign({}, r, { docType: "DELIVERY CHALLAN" }), w); }; return null; };
  K.receiptRoll = function (r, w) {
    var L = K.partsOf(r), all = L.reduce(function (n, x) { return r2(n + num(x.amount)); }, 0), i = r.invoiceId && K.byId(S.invoices, r.invoiceId);
    return strip(w, function (P) { head(P, "PAYMENT RECEIPT", [["Date", K.dmy(r.date)]]); P.line("Received from", { size: 0.9 }); P.line((i && i.custName) || r.from || "Customer", { bold: true, gap: 1 }); L.forEach(function (x) { P.pair(x.mode + (x.invoiceNo ? ", " + x.invoiceNo : ""), m2(x.amount)); if (K.refText(x)) P.line("   " + K.refText(x), { size: 0.88 }); }); P.rule(); P.pair("TOTAL Rs.", m2(all), { bold: true, size: 1.35 }); P.line(K.rupeeWords(all), { size: 0.9 }); P.rule(); P.line("Thank you", { center: true }); });
  };

  /* ---------- 3. SETTINGS ---------- */
  K.sizePanel = function () {
    var now = Object.assign({}, kept()), box = h("div", { class: "sizes10" }), admin = K.isAdmin();
    function sample(kind) {
      var by = { "Quotations": ["invoices", function (i) { return i.docType === "QUOTATION"; }], "Tax invoices": ["invoices", function (i) { return i.docType === "TAX INVOICE" && !i.counter; }], "Bills of supply": ["invoices", function (i) { return i.docType === "BILL OF SUPPLY"; }], "Counter sale bills": ["invoices", function (i) { return i.counter; }], "Proforma invoices": ["invoices", function (i) { return i.docType === "PROFORMA INVOICE"; }], "Credit notes": ["creditnotes"], "Delivery challans": ["challans"], "E-way challans": ["eways"], "Warranty certificates": ["warranties"], "Service reports": ["visits"], "Letters": ["letters"], "MOU": ["mous"], "Other papers": ["work", function (r) { var t = K.T9.by[r.tool]; return t && t.doc; }] }[kind];
      if (kind === "Payment receipts") { var r = S.receipts.filter(function (x) { return x.kind !== "month" && num(x.amount) > 0; }).sort(K.byDate)[0]; return r ? function () { K.receiptShare(r); } : null; }
      if (!by) return null; var x = S[by[0]].filter(by[1] || function () { return true; }).sort(K.byDate)[0]; return x ? function () { K.viewDoc(by[0], x); } : null;
    }
    function row(kind) {
      var v = String(now[kind] || "A4"), own = !FIX[v] && v !== "58" && v !== "80", g = read(v), s = sel([["A4", "A4"], ["A5", "A5"], ["Letter", "Letter"], ["A6", "A6"]].concat(ROLL[kind] ? [["80", "Roll, 80 mm"], ["58", "Roll, 58 mm"]] : [], [["own", "Own size"]]), own ? "own" : v, "sz-" + kind, "Size of " + kind), W = inp("sz-w-" + kind, "number", own ? g.w : "", { min: "80", max: "420", step: "any", inputmode: "decimal", placeholder: "Width", "aria-label": "Width in mm" }), H = inp("sz-h-" + kind, "number", own ? g.h : "", { min: "60", max: "600", step: "any", inputmode: "decimal", placeholder: "Height", "aria-label": "Height in mm" }), wh = h("span", { class: "wh10", hidden: !own }, W, "×", H, "mm"), go = sample(kind);
      s.disabled = W.disabled = H.disabled = !admin;
      async function keep(x) { if (x === "A4") delete now[kind]; else now[kind] = x; await K.write(function () { return K.db.doc("settings/desk9").set(Object.assign({}, S.desk9, { sizes: now })); }, kind + ": " + (x === "80" || x === "58" ? "roll, " + x + " mm" : x.replace("x", " × ") + (/x/.test(x) ? " mm" : ""))); }
      function mine() { var a = num(W.value), b = num(H.value); if (!a || !b) return; if (a < 80 || a > 420 || b < 60 || b > 600) { toast("The width can be 80 to 420 mm, the height 60 to 600 mm. For a narrower paper take a roll.", true); return; } keep(a + "x" + b); }
      s.addEventListener("change", function () { wh.hidden = s.value !== "own"; if (s.value === "own") { if (!W.value) { W.value = 210; H.value = 297; } W.focus(); } else keep(s.value); }); [W, H].forEach(function (x) { x.addEventListener("change", mine); });
      return h("div", { class: "row10" }, h("b", null, kind), s, wh, go ? btn("See it", "eye", go, "small") : h("span"));
    }
    K.fill(box, KINDS.map(row));
    return h("section", { class: "box" }, h("div", { class: "boxhd" }, h("h2", null, "Size of each paper")), h("p", { class: "note" }, "For the PDF, the print and what the customer gets. A long paper goes on to the next page: the heading of the table is repeated, no line is cut and the totals stay together. In the print window choose the same size of paper."), admin ? null : h("p", { class: "note" }, "Only an admin can change this."), box);
  };
});

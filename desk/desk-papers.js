/* ==========================================================
   DESK PAPERS, new in version 9
   The PDF of the new tools that are not a priced list: price requests, transfer notes, production orders, inspection reports, payslips, bookings.
   A paper with prices (sales order, purchase order, debit note) is drawn by pdfInvoice in index.html, so its sums are the same everywhere.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var num = K.num;
  K.pdfWork = function (P) {
    var W = P.paper, b = K.biz();
    if (P.items.length && !W.unpriced) return K.pdfInvoice(P);
    var c = K.newPdf(), d = c.d, CW = K.CW, MX = K.MX, who = [];
    K.letterhead(c, b, P.docType, "");
    [["NUMBER", P.no, "DATE", K.dmy(P.date)]].forEach(function (r) {
      [[0, r[0], r[1]], [1, r[2], r[3]]].forEach(function (x) { var X = MX + x[0] * CW / 2; K.labelCell(d, X, c.y, 34, 8, x[1]); K.valCell(d, X + 34, c.y, CW / 2 - 34, 8, x[2] || "", { bold: true, size: 9.5 }); });
      c.y += 8;
    });
    c.y += 4;
    if (P.custName) who.push([W.to.replace(/^TO /, "").replace(/[()]/g, "") || "FOR", P.custName]);
    if (P.custAddress) who.push(["ADDRESS", P.custAddress]);
    if (P.custPhone) who.push(["PHONE", P.custPhone]);
    who.concat(W.facts.map(function (x) { return [String(x[0]).toUpperCase(), x[1]]; })).forEach(function (r) {
      var ls = K.wrap(d, String(r[1]), CW - 44.6, { size: 9.5, bold: true }), hh = Math.max(6.8, ls.length * K.lh(9.5) + 2.4);
      K.need(c, hh); K.labelCell(d, MX, c.y, 40.6, hh, r[0]); K.valCell(d, MX + 40.6, c.y, CW - 40.6, hh, String(r[1]), { bold: true, size: 9.5 }); c.y += hh;
    });
    c.y += 5;
    if (P.heading) { K.secHead(c, P.heading.toUpperCase()); }
    if (P.items.length) {
      var n = 0;
      K.table(c, [{ w: 13, a: "c" }, { w: 101.6 }, { w: 25, a: "c" }, { w: 20, a: "r" }, { w: 20, a: "c" }], ["S.No", "Description", "HSN / SAC", "Qty", "Unit"], P.items.filter(function (i) { return (i.desc || "").trim(); }).map(function (i) { return i.sec ? { sec: i.desc.trim() } : [String(++n), i.desc, i.hsn || "", String(num(i.qty) || ""), i.unit || ""]; }), { minH: 6.5 });
      c.y += 5;
    }
    if (W.table && W.table[1].length) {
      K.table(c, [{ w: 129.6 }, { w: 50, a: "r" }], W.table[0], W.table[1].map(function (x, i) { var last = /^Paid to you$/.test(x[0]); return last ? { bold: true, cells: x } : x; }), { minH: 6.8 });
      c.y += 5;
    }
    (W.words || [P.notes]).filter(Boolean).forEach(function (l) { K.para(c, l, { size: 9.6 }); c.y += 1.5; });
    K.need(c, 42);
    var sy = c.y + (K.hasSign(P) ? 27 : 20);
    d.setDrawColor(0, 0, 0); d.setLineWidth(0.3); d.line(MX + CW - 70, sy, MX + CW, sy);
    if (W.both) { d.line(MX, sy, MX + 66, sy); K.txt(d, W.both, MX, sy + 5, { size: 9, bold: true }); }
    K.putSign(d, P, MX + CW, sy);
    K.txt(d, "For " + b.name, MX + CW, c.y + 4, { size: 9.5, bold: true, align: "right" });
    K.txt(d, "Authorised Signatory", MX + CW, sy + 5, { size: 9, bold: true, align: "right" });
    c.y = sy + 8;
    K.footers(c, "Made with J Fire Desk.");
    return c;
  };
  /* the same as a small Excel sheet */
  K.T9.sheetOf = function (r) {
    var P = K.T9.paperOf(r), g = K.xgrid(K.T9.by[r.tool].one, [28, 60]), n = 3, put = function (a, b) { g.put(n, 0, a, "lab"); g.put(n, 1, b, "t"); g.high[n] = K.xhigh(String(b), 60); n++; };
    g.put(1, 0, P.docType, "title", 1); g.high[1] = 26;
    put("Number", P.no || ""); put("Date", K.dmy(P.date)); if (P.custName) put("For", P.custName);
    P.paper.facts.forEach(function (x) { put(x[0], x[1]); });
    if (P.paper.table) { n++; P.paper.table[0].forEach(function (x, i) { g.put(n, i, x, "red"); }); n++; P.paper.table[1].forEach(function (x) { put(x[0], x[1]); }); }
    (P.paper.words || [P.notes]).filter(Boolean).forEach(function (x) { g.put(n, 0, x, "wrap", 1); g.high[n] = K.xhigh(x, 88); n++; });
    return g;
  };
});

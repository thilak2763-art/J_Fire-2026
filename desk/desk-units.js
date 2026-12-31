/* ==========================================================
   DESK, UNITS, new in version 1.10
   One list of units for every page, with the code the GST papers ask for behind each one. A company can add its own.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, btn = K.btn, fld = K.fld, inp = K.inp, sel = K.sel, toast = K.toast, fill = K.fill;
  /* name on the paper, GST code, in words */
  var LIST = [["Nos", "NOS", "Numbers"], ["Pcs", "PCS", "Pieces"], ["Set", "SET", "Sets"], ["Pair", "PRS", "Pairs"], ["Box", "BOX", "Box"], ["Pack", "PAC", "Packs"], ["Ctn", "CTN", "Cartons"], ["Roll", "ROL", "Rolls"], ["Mtr", "MTR", "Metres"], ["Cm", "CMS", "Centimetres"], ["Km", "KME", "Kilometres"], ["Sqm", "SQM", "Square metres"], ["Sqft", "SQF", "Square feet"], ["Cum", "CBM", "Cubic metres"], ["Kg", "KGS", "Kilograms"], ["Gm", "GMS", "Grams"], ["Quintal", "QTL", "Quintals"], ["Ton", "TON", "Tonnes"], ["Ltr", "LTR", "Litres"], ["Ml", "MLT", "Millilitres"], ["Bag", "BAG", "Bags"], ["Bottle", "BTL", "Bottles"], ["Bundle", "BDL", "Bundles"], ["Can", "CAN", "Cans"], ["Drum", "DRM", "Drums"], ["Dozen", "DOZ", "Dozens"], ["Tube", "TUB", "Tubes"], ["Lot", "OTH", "Lot"], ["Job", "OTH", "Job"], ["Hour", "OTH", "Hours"], ["Day", "OTH", "Days"], ["Month", "OTH", "Months"], ["Year", "OTH", "Years"]],
    MORE = [["BAL", "Bale"], ["BKL", "Buckles"], ["BOU", "Billion of units"], ["BUN", "Bunches"], ["CCM", "Cubic centimetres"], ["GGK", "Great gross"], ["GRS", "Gross"], ["GYD", "Gross yards"], ["KLR", "Kilolitres"], ["MTS", "Metric ton"], ["SQY", "Square yards"], ["TBS", "Tablets"], ["TGM", "Ten gross"], ["THD", "Thousands"], ["UGS", "US gallons"], ["UNT", "Units"], ["YDS", "Yards"], ["OTH", "Others"]],
    SAME = { no: "NOS", number: "NOS", numbers: "NOS", each: "NOS", ea: "NOS", piece: "PCS", pc: "PCS", mt: "MTR", meter: "MTR", metre: "MTR", m: "MTR", rmt: "MTR", kilogram: "KGS", kgs: "KGS", litre: "LTR", liter: "LTR", lt: "LTR", l: "LTR", feet: "OTH", sft: "SQF", unit: "UNT", ls: "OTH", lumpsum: "OTH", visit: "OTH", service: "OTH" };
  function own() { return (S.desk9 && S.desk9.units) || []; }
  function key(t) { return String(t || "").toLowerCase().replace(/[^a-z]/g, ""); }
  K.unitNames = function () { var l = LIST.map(function (x) { return x[0]; }), f = K.firstUnits(), seen = {}; l = f.concat(l.filter(function (x) { return f.indexOf(x) < 0; })); l.forEach(function (x) { seen[key(x)] = 1; }); own().forEach(function (x) { if (!seen[key(x.n)]) { seen[key(x.n)] = 1; l.push(x.n); } }); S.items.forEach(function (i) { var k = key(i.unit); if (k && !seen[k]) { seen[k] = 1; l.push(i.unit); } }); return l; };
  /* the code of the government list. Words that nobody knows become OTH, others */
  K.uqc = function (t) { var k = key(t); if (!k) return "OTH"; var o = own().filter(function (x) { return key(x.n) === k; })[0]; if (o) return o.c; var x = LIST.filter(function (y) { return key(y[0]) === k || key(y[2]) === k || key(y[0]) + "s" === k || key(y[1]) === k; })[0]; if (x) return x[1]; if (SAME[k]) return SAME[k]; x = MORE.filter(function (y) { return key(y[0]) === k; })[0]; return x ? x[0] : "OTH"; };
  /* the GSTR-1 list has no litre: litres are told there in kilolitres */
  K.uqcReturn = function (t, q) { var c = K.uqc(t); return c === "LTR" ? { c: "KLR", q: Math.round(K.num(q)) / 1000 } : { c: c, q: K.r2(K.num(q)) }; };
  K.unitIn = function (id, v) { var d = document.getElementById("units10") || h("datalist", { id: "units10" }); if (!d.isConnected) document.body.append(d); fill(d, K.unitNames().map(function (n) { return h("option", { value: n }); })); return inp(id, "text", v, { list: "units10", autocomplete: "off" }); };
  K.unitPanel = function () {
    var el = h("section", { class: "box" });
    function draw() {
      var admin = K.isAdmin(), l = own(), n = inp("un-n", "text", "", { placeholder: "For example: Point", maxlength: "12" }), codes = LIST.map(function (x) { return [x[1], x[2]]; }).concat(MORE), seen = {}; codes = codes.filter(function (x) { return x[0] !== "OTH" && !seen[x[0]] && (seen[x[0]] = 1); }).sort(function (a, b) { return a[1] < b[1] ? -1 : 1; }).map(function (x) { return [x[0], x[1] + " (" + x[0] + ")"]; }); var c = sel([["OTH", "Others (OTH)"]].concat(codes), "OTH", "un-c");
      function keep(x, m) { return K.write(function () { return K.db.doc("settings/desk9").set(Object.assign({}, S.desk9, { units: x })); }, m).then(function (ok) { if (ok) draw(); }); }
      fill(el, h("div", { class: "boxhd" }, h("h2", null, "Units")), h("p", { class: "note" }, "These are offered everywhere. The code in brackets goes to the GST files."), h("div", { class: "units9" }, LIST.map(function (x) { return h("span", null, x[0], h("small", null, x[1])); }), l.map(function (x, i) { return h("span", { class: "own" }, x.n, h("small", null, x.c), admin ? K.iconBtn("x", "Take out " + x.n, function () { keep(l.filter(function (y, k) { return k !== i; }), x.n + " taken out"); }) : null); })),
        admin ? h("div", { class: "grid2" }, fld("A unit of your own", n), fld("GST code", c)) : null, admin ? h("div", { class: "actions" }, btn("Add the unit", "plus", function () { var t = n.value.trim(); if (!t) { n.focus(); return; } if (K.unitNames().some(function (y) { return key(y) === key(t); }) && K.uqc(t) === c.value) { toast(t + " is in the list already", true); return; } keep(l.filter(function (y) { return key(y.n) !== key(t); }).concat({ n: t, c: c.value }), t + " is in the list now"); }, "small")) : null);
    }
    draw(); return el;
  };
});

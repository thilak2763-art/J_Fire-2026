/* ==========================================================
   DESK, WHO MAY DO WHAT, new in version 1.10

   PARTS
   1  E-way details: filled from the invoice and from the last time, and a warning when one is missing
   2  Approval of papers: made, checked, approved. A paper that is not approved prints DRAFT and can not be sent
   3  The item list: admins change it, everybody else asks for an item
   4  The page Approvals
   5  Settings, Team and approvals, Approvals

   Nothing here decides who may open the company file. That is still the sharing in Google Drive.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, fld = K.fld, inp = K.inp, sel = K.sel, area = K.area, num = K.num, money = K.money, r2 = K.r2, fmtDate = K.fmtDate, toast = K.toast, fill = K.fill, pill = K.pill, Y = window.JF_SYNC, T = K.T9;
  function conf() { return S.desk9 || {}; }
  function keep(x, msg) { return K.write(function () { return K.db.doc("settings/desk9").set(Object.assign({}, S.desk9, x)); }, msg); }

  /* ---------- 1. E-WAY DETAILS ---------- */
  function pinOf(t) { var m = String(t || "").match(/\b[1-9]\d{2}\s?\d{3}\b/g); return m ? m[m.length - 1].replace(/\s/, "") : ""; }
  K.pinOf = pinOf;
  /* what was typed for this customer the last time, and the transporter that was used last */
  K.ewayLast = function (i) {
    var all = S.eways.slice().sort(K.byDate), g = String(i.custGstin || "").toUpperCase(), k = K.custKey(i.custName || ""), same = all.filter(function (e) { return (g && String(e.custGstin || "").toUpperCase() === g) || (k && K.custKey(e.custName || "") === k); })[0], tr = (same && (same.tid || same.tname) && same) || all.filter(function (e) { return e.tid || e.tname; })[0], from = all.filter(function (e) { return e.fromPin; })[0], b = K.biz(), out = { fromPin: (from && from.fromPin) || pinOf(b.address), toPin: pinOf(i.custAddress) || (same && same.toPin) || "", from: [] };
    if (same) { ["km", "mode", "supply", "trans"].forEach(function (x) { if (same[x]) out[x] = same[x]; }); if (!i.custAddress && same.toAddr) out.toAddr = same.toAddr; if (same.vehicle) out.vehicle = same.vehicle; out.from.push("the challan of " + fmtDate(same.date) + " for this customer"); }
    if (tr) { out.tid = tr.tid || ""; out.tname = tr.tname || ""; if (tr !== same) out.from.push("the transporter used last"); }
    return out;
  };
  /* the limits. Within Tamil Nadu it is one lakh, between states fifty thousand. An admin can change both */
  K.ewayLimit = function (intra) { var l = conf().eway || {}; return intra ? num(l["in"]) || (/^33/.test(K.biz().gstin || "") ? 100000 : 50000) : num(l.out) || 50000; };
  /* the value of the goods with their GST, and whether an e-way bill has to go with them */
  K.ewayNeed = function (i) {
    if (!K.isBill(i) || i.counter) return null;
    var g = K.goodsOf(i.items).filter(function (l) { return num(l.gst) > 0; }), k = K.calcInv(Object.assign({}, i, { items: g }), K.biz()), v = r2(k.taxable + k.tax), lim = K.ewayLimit(k.intra);
    if (v <= lim) return null;
    return { value: v, limit: lim, has: i.id ? K.ewaysOf(i).filter(function (e) { return K.ewbOk(e.ewb); })[0] : null };
  };
  K.ewayMissing = function () { return K.once("eway10", function () { var from = K.iso(K.addDays(K.today(), -15)); return S.invoices.filter(function (i) { if ((i.date || "") < from) return false; var n = K.ewayNeed(i); return n && !n.has; }).sort(K.byDate); }); };
  K.ewayBox = function (admin) {
    var a = inp("ew-in", "number", K.ewayLimit(true), { min: "0", step: "1000", inputmode: "numeric", disabled: !admin }), b = inp("ew-out", "number", K.ewayLimit(false), { min: "0", step: "1000", inputmode: "numeric", disabled: !admin });
    return h("section", { class: "box", "data-k": "eway" }, h("div", { class: "boxhd" }, h("h2", null, "When an e-way bill is needed")), h("p", { class: "note" }, "An invoice with goods above this value, GST included, gets a warning until the official number is written down. The limits can change, ask your accountant once a year."), h("div", { class: "grid2 one" }, fld("Within the state (₹)", a), fld("To another state (₹)", b)), admin ? h("div", { class: "actions" }, btn("Save the limits", null, function () { return keep({ eway: { "in": num(a.value), out: num(b.value) } }, "Saved"); }, "primary")) : null);
  };

  /* ---------- 2. APPROVAL ---------- */
  function rules() { return conf().ap || {}; }
  function low(e) { return String(e || "").toLowerCase(); }
  function boss(e) { var s = Y.state(); return e === "guest" || (s.ownerEmail && low(e) === low(s.ownerEmail)) || (S.desk && S.desk.admins || []).indexOf(low(e)) >= 0 || (s.owner && low(e) === low(s.email)); }
  function may(what, e) { if (e === undefined) { if (K.isAdmin()) return true; e = Y.me(); if (K.asUser) return false; } return !!boss(e) || (rules()[what] || []).indexOf(low(e)) >= 0; }
  function mark(kind, r) { var t = kind === "purchases" ? JSON.stringify([r.supplier, r.no, r.date, (r.items || []).map(function (l) { return [l.desc, num(l.qty), num(l.rate), num(l.gst)]; })]) : K.face(r), a = 5381; for (var i = 0; i < t.length; i++) a = ((a * 33) ^ t.charCodeAt(i)) >>> 0; return a.toString(36); }
  function total(kind, r) { return kind === "purchases" ? K.purInfo(r).g : K.grandOf(r); }
  /* nothing: this paper needs no approval. Else s: made, checked, back or ok. A paper that was changed after its approval starts again */
  K.apState = function (kind, r) {
    var c = rules(); if (!c.on || !r || (kind !== "invoices" && kind !== "purchases") || r.counter || r.docType === "CREDIT NOTE") return null;
    var k = kind === "purchases" ? "purchases" : r.docType === "QUOTATION" ? "quotes" : "invoices"; if (c.kinds && c.kinds[k] === false) return null;
    if (r.id && String(r.made || r.created || r.date || "") < String(c.since || "") && !(r.ap && r.ap.at > c.since)) return null; if (num(c.from) && total(kind, r) < num(c.from)) return null;
    var a = r.ap && r.ap.fp === mark(kind, r) ? r.ap : {}, s = "made"; if (a.ok && may("ok", a.ok.by)) s = "ok"; else if (a.back) s = "back"; else if (a.ck && may("ck", a.ck.by)) s = "checked"; else if (c.two === false) s = "checked";
    return { s: s, a: a, two: c.two !== false };
  };
  K.isDraft = function (kind, r) { var x = K.apState(kind, r); return !!(x && x.s !== "ok"); };
  var WORDS = { made: ["To check", "warn"], checked: ["To approve", "warn"], back: ["Sent back", "bad"], ok: ["Approved", "ok"] };
  K.apPill = function (kind, r) { var x = K.apState(kind, r); return x && x.s !== "ok" ? pill(WORDS[x.s][0], WORDS[x.s][1]) : null; };
  function label(kind, r) { return kind === "purchases" ? "Bill " + (r.no || "") + " from " + (r.supplier || "supplier") : K.DOCNAME[r.docType || "TAX INVOICE"] + " " + (r.no || ""); }
  function byMe(a) { return a && low(a.by) === low(Y.me()); }
  async function step(kind, r, what, note) {
    r = K.byId(S[kind], r.id) || r; var fp = mark(kind, r), a = r.ap && r.ap.fp === fp ? Object.assign({}, r.ap) : { fp: fp }, me = { by: Y.me(), at: K.stamp() };
    if (what === "back") { a = { fp: fp, back: Object.assign(me, { note: note || "" }) }; } else { delete a.back; a[what] = me; if (what === "ok" && !a.ck) a.ck = me; }
    a.at = K.stamp(); var ok = await K.write(function () { return K.db.batch([{ path: kind + "/" + r.id, d: K.bare(r, { ap: a }) }]); }, label(kind, r) + (what === "ok" ? " approved" : what === "ck" ? " checked" : " sent back"));
    if (ok && kind === "invoices") Y.queuePdf("invoices/" + r.id); return ok;
  }
  /* the three steps of one paper. then: what goes on after the approval, such as sharing */
  K.apSheet = function (kind, r0, then) {
    var r = K.byId(S[kind], r0.id) || r0, x = K.apState(kind, r) || { s: "ok", a: {} }, a = x.a, c = rules(), own = c.other && low(r.by || (r.ap && r.ap.mk)) === low(Y.me()), ck = may("ck") || may("ok"), ok = may("ok") && !own, why = area("ap-why", "", 2);
    function row(t, d, icon, on) { return h("li", { class: "plain" }, ic(on ? "circle-check" : icon), h("span", { class: "grow" }, h("b", null, t), h("small", null, d))); }
    function who9(m, no) { return m ? K.nameOf(m.by) + ", " + K.when9(m.at) : no; }
    var made = Y.past(kind + "/" + r.id), L = [row("Made", (r.by || (made && made.b) ? K.nameOf(r.by || made.b) + ", " : "") + fmtDate(r.date), "circle-check", true)];
    if (x.two !== false) L.push(row("Checked", who9(a.ck, "Not yet"), "alarm-clock", !!a.ck)); L.push(row("Approved", who9(a.ok, "Not yet"), "alarm-clock", !!a.ok));
    var foot = []; function go(what, note) { return async function () { if (!(await step(kind, r, what, note ? why.value.trim() : ""))) return; var n = K.apState(kind, K.byId(S[kind], r.id) || r); K.closeSheet(what === "ok" && then && (!n || n.s === "ok") ? then : null); }; }
    if (x.s !== "ok") { if (x.s === "made" && ck && !ok) foot.push(btn("I checked it", "check", go("ck"), "primary grow")); if (ok) foot.push(btn(then ? "Approve and go on" : "Approve", "check", go("ok"), "primary grow")); }
    return K.openSheet(label(kind, r), h("div", { class: "stack" },
      h("p", { class: "sub" }, [r.custName || r.supplier, money(total(kind, r))].filter(Boolean).join(" · ")),
      x.s === "back" ? h("p", { class: "note warn" }, "Sent back by " + K.nameOf(a.back.by) + (a.back.note ? ": " + a.back.note : "") + ". Correct it and save, then it can be checked again.") : null,
      h("ul", { class: "flist" }, L),
      x.s !== "ok" ? h("p", { class: "note" }, (kind === "purchases" ? "It can be paid once it is approved." : "Until it is approved it prints DRAFT and can not be sent.") + (!ck && !ok ? " You can not approve it yourself. It shows in Approvals for the ones who can." : own && may("ok") ? " Somebody else has to approve it, because you made it." : "")) : null,
      kind === "invoices" ? h("div", { class: "actions" }, K.viewBtn(function () { return K.paperOut("invoices", K.byId(S.invoices, r.id) || r); }, "small"), btn("Open it", "pencil", function () { K.closeSheet(function () { K.invoiceSheet(r); }); }, "small")) : h("div", { class: "actions" }, btn("Open it", "pencil", function () { K.closeSheet(function () { K.purchaseSheet(r); }); }, "small")),
      x.s !== "ok" && x.s !== "back" && (ck || ok) ? h("details", { class: "more-box" }, h("summary", null, "Something is wrong"), h("div", { class: "stack" }, fld("What has to be corrected", why), h("div", { class: "actions" }, btn("Send it back", "undo-2", go("back", true), "small")))) : null
    ), { guard: false, foot: foot.length ? foot : null });
  };
  /* true: this paper has to wait. The three steps are shown instead */
  K.apStop = function (kind, r, then) { var e = K.byId(S[kind] || [], r.id) || r; if (!e.id || !K.isDraft(kind, e)) return false; K.apSheet(kind, e, then); return true; };
  /* on top of the open paper */
  K.apBar = function (kind, r) { if (!r || !r.id) return null; var x = K.apState(kind, r); if (!x) return null; return h("button", { type: "button", class: "ap10 " + x.s, "data-free": "1", onclick: function () { if (K.top1().dirty) { toast("Save your changes first", true); return; } K.closeSheet(function () { K.apSheet(kind, r); }); } }, ic(x.s === "ok" ? "circle-check" : x.s === "back" ? "undo-2" : "alarm-clock"), h("span", { class: "grow" }, h("b", null, WORDS[x.s][0]), x.s === "ok" ? h("small", null, "by " + K.nameOf(x.a.ok.by) + ". A change starts it again.") : x.s === "back" ? h("small", null, x.a.back.note || "Something has to be corrected") : null), ic("chevron-right")); };
  K.apWaiting = function () {
    return K.once("ap10", function () { if (!rules().on) return []; var out = []; ["invoices", "purchases"].forEach(function (k) { S[k].forEach(function (r) { var x = K.apState(k, r); if (x && x.s !== "ok") out.push({ kind: k, r: r, s: x.s, date: r.date }); }); }); return out.sort(K.byDate); });
  };
  /* what this person has to do about them */
  K.apMine = function () { return K.apWaiting().filter(function (x) { return x.s === "back" ? !may("ok") || byMe(x.r) : x.s === "checked" ? may("ok") : may("ck") || may("ok"); }); };
  K.draftMark = function (c) {
    var d = c.d, n = d.getNumberOfPages(); for (var i = 1; i <= n; i++) { d.setPage(i); var W = d.internal.pageSize.getWidth(), H = d.internal.pageSize.getHeight(); if (W < 85) continue; d.saveGraphicsState(); d.setGState(new d.GState({ opacity: 0.2 })); d.setFont("helvetica", "bold"); d.setFontSize(120); d.setTextColor(200, 16, 46); d.text("DRAFT", W / 2, H / 2, { angle: 35, align: "center" }); d.restoreGraphicsState(); d.setFont("helvetica", "bold"); d.setFontSize(9); d.setTextColor(200, 16, 46); d.text("DRAFT, NOT APPROVED", W / 2, 10.5, { align: "center" }); }
    return c;
  };

  /* ---------- 3. THE ITEM LIST ---------- */
  /* change and delete: the owner and the admins. Add: everybody who can save, unless an admin switched it off (version 1.13) */
  K.mayItems = function () { return !!conf().openItems || K.isAdmin(); };
  K.mayAdd = function () { return !(Y.onlySee && Y.onlySee()) && (K.mayItems() || conf().addItems !== false); };
  /* what this person added since the app was opened can still be corrected or taken back */
  var fresh = {};
  K.mayThis = function (i) { return K.mayItems() || !!(i && fresh[i.id]); };
  K.adding = function (ops) { ops.forEach(function (o) { o.add = true; }); return ops; };
  T.by.itemask = { id: "itemask", name: "Items asked for", one: "Item asked for", icon: "package-plus", hint: "", f: [["name", "Name", "text"], ["unit", "Unit", "text"], ["hsn", "HSN / SAC", "text"], ["rate", "Price", "money"], ["note", "Note", "text"]], title: function (r) { return r.name; }, group: "Stock", noEdit: true };
  function asks() { return T.rows("itemask").slice().sort(function (a, b) { return a.created < b.created ? 1 : -1; }); }
  K.itemAsks = function () { return asks().filter(function (r) { return r.stage === "Asked"; }); };
  function askOp(d, id) { return { path: "work/" + (id || K.newId("work")), d: Object.assign({ tool: "itemask", stage: "Asked", by: Y.me(), created: K.stamp(), date: K.iso(K.today()) }, d) }; }
  /* the last gate: whatever a page wants to write into the item list becomes a request when this person may not change it */
  K.guards = [];
  Y.setGuard(function (ops) { return K.restoring ? ops : K.guards.reduce(function (l, f) { return f(l); }, ops); });
  K.guards.push(function (ops) {
    if (K.mayItems() || !ops.some(function (o) { return /^items\//.test(o.path); })) return ops;
    var told = 0, out = []; ops.forEach(function (o) {
      if (!/^items\//.test(o.path)) { out.push(o); return; } var id = o.path.split("/")[1];
      if (o.add && K.mayAdd() && (fresh[id] || (!o.x && !K.byId(S.items, id)))) { fresh[id] = 1; out.push(o); return; }
      if (o.x || K.byId(S.items, id)) { told = told || 1; return; }
      if (K.itemAsks().some(function (r) { return K.custKey(r.name) === K.custKey(o.d.name); })) return; told = 2; out.push(askOp({ name: o.d.name, unit: o.d.unit, hsn: o.d.hsn, gst: o.d.gst, rate: o.d.rate, kind: o.d.kind, spec: o.d.spec || "", itemId: id }));
    });
    if (told) setTimeout(function () { toast(told === 2 ? "New items were sent to the admin to approve" : "The item list stays as it is. Only an admin can change it.", told === 1); }, 700);
    return out;
  });
  K.askItem = function (d) {
    d = d || {}; var f = { name: inp("ia-name", "text", d.name || ""), unit: K.unitIn ? K.unitIn("ia-unit", d.unit || "Nos") : inp("ia-unit", "text", d.unit || "Nos"), hsn: inp("ia-hsn", "text", d.hsn || "", { inputmode: "numeric" }), rate: inp("ia-rate", "number", d.rate || "", { min: "0", step: "any", inputmode: "decimal", placeholder: "If you know it" }), note: area("ia-note", d.note || "", 2) };
    return K.openSheet("Ask for an item", h("div", { class: "stack" }, h("p", { class: "note" }, "An admin looks at it and adds it to the list. Until then you can type the name on the paper by hand."), fld("Name of the item", f.name), h("div", { class: "grid3" }, fld("Unit", f.unit), fld("HSN / SAC", f.hsn), fld("Price (₹)", f.rate)), fld("What is it for", f.note)), { foot: [btn("Send the request", "send", async function () {
      var n = f.name.value.trim(); if (!n) { toast("Type the name of the item", true); f.name.focus(); return; } if (K.findItem(n)) { toast("This item is already in the list", true); return; } if (K.itemAsks().some(function (r) { return K.custKey(r.name) === K.custKey(n); })) { toast("Somebody has already asked for this item", true); return; }
      if (await K.write(function () { return K.db.batch([askOp({ name: n, unit: f.unit.value.trim(), hsn: f.hsn.value.trim(), rate: f.rate.value === "" ? null : num(f.rate.value), note: f.note.value.trim(), code: d.code || "" })]); }, "The admin sees your request")) K.closeSheet();
    }, "primary grow")] });
  };
  /* an item, for somebody who may only look */
  K.itemLook = function (i) {
    var L = [["Price", K.hasPrice(i) ? "₹" + K.m2(i.rate) + " per " + (i.unit || "piece") : "Typed on each paper"], ["Unit", i.unit], ["HSN / SAC", i.hsn], ["GST", num(i.gst) + "%"], ["Barcode", i.code]].concat(K.itemMoreText(i), [ ["In the store", K.forStock(i) ? K.inStock({ itemId: i.id }) || "Not counted yet" : ""]]).filter(function (x) { return x[1]; });
    return K.openSheet(i.name, h("div", { class: "stack" }, i.spec ? h("p", { class: "sub" }, i.spec) : null, h("div", { class: "totals" }, L.map(function (x) { return h("div", null, h("span", null, x[0]), h("span", null, x[1])); })), K.photoBox ? K.photoBox("items/" + i.id) : null, h("p", { class: "note" }, "Only an admin can change the item list.")), { guard: false, foot: [btn("Something is wrong", "message-circle", function () { K.closeSheet(function () { wrong(i); }); }, "grow")] });
  };
  function wrong(i) { var t = area("iw", "", 3); K.openSheet("Tell the admin", h("div", { class: "stack" }, h("p", { class: "sub" }, i.name), fld("What has to be changed", t)), { foot: [btn("Send", "send", async function () { if (!t.value.trim()) { t.focus(); return; } if (await K.write(function () { return K.db.batch([askOp({ name: i.name, unit: i.unit, itemId: i.id, change: true, note: t.value.trim() })]); }, "The admin sees it")) K.closeSheet(); }, "primary grow")] }); }
  K.askOpen = askSheet;
  function askSheet(r) {
    var why = inp("iq-why", "text", "", { placeholder: "For example: we have it under another name" }), i = r.itemId && K.byId(S.items, r.itemId), adm = K.isAdmin() || K.mayItems();
    function done(stage, x) { return K.write(function () { return K.db.batch([{ path: "work/" + r.id, d: K.bare(r, Object.assign({ stage: stage, doneBy: Y.me(), doneAt: K.stamp() }, x)) }]); }, stage === "Added" ? "Done, " + K.nameOf(r.by) + " sees it" : "Answered"); }
    K.openSheet(r.change ? "Change asked for" : "Item asked for", h("div", { class: "stack" }, h("h3", null, r.name), h("p", { class: "sub" }, [r.unit, r.hsn ? "HSN " + r.hsn : "", r.rate ? money(r.rate) : ""].filter(Boolean).join(" · ")), r.note ? h("p", null, r.note) : null, h("p", { class: "note" }, "Asked by " + K.nameOf(r.by) + ", " + K.when9(r.created) + (r.stage !== "Asked" ? ". " + r.stage + " by " + K.nameOf(r.doneBy) + (r.why ? ": " + r.why : "") : "")), adm && r.stage === "Asked" ? h("details", { class: "more-box" }, h("summary", null, "Do not add it"), h("div", { class: "stack" }, fld("Reason", why), h("div", { class: "actions" }, btn("Answer with this", null, async function () { if (await done("Not added", { why: why.value.trim() })) K.closeSheet(); }, "small")))) : null), { guard: false, foot: adm && r.stage === "Asked" ? [btn(r.change ? "Open the item" : "Add it to the list", r.change ? "pencil" : "plus", function () { K.closeSheet(function () { if (r.change) { K.itemSheet(i || null, { saved: function () { return done("Added"); } }); } else K.itemSheet(null, { from: r, id: r.itemId, saved: function (id) { return done("Added", { itemId: id }); } }); }); }, "primary grow")] : null });
  }

  /* ---------- 4. THE PAGE ---------- */
  var V = { tab: "" };
  K.apCount = function () { return K.apMine().length + (K.mayItems() ? K.itemAsks().length : 0); };
  /* on top of the page Approvals: what waits here, and the way in */
  K.apTop = function () {
    var A = K.apWaiting(), I = K.itemAsks(); return h("section", { class: "box" }, h("h2", { class: "head9" }, ic("clipboard-check"), "Papers and items"), h("ul", { class: "flist" }, K.lineBtn("receipt-text", "Quotations, invoices and bills", rules().on ? (A.length ? "To check, to approve or sent back" : "Every paper is approved") : "Papers go out without an approval now", A.length ? pill(String(A.length), "warn") : null, function () { V.tab = "papers"; K.nav("papersok"); }), K.lineBtn("package-plus", "Items the team asked for", I.length ? "Not answered yet" : "Nothing is open", I.length ? pill(String(I.length), "warn") : null, function () { V.tab = "items"; K.nav("papersok"); })));
  };
  K.pages9.papersok = function () {
    var root = h("div", { class: "stack" }), top = h("div"), box = h("div", { class: "stack" });
    function draw() {
      var A = K.apWaiting(), I = asks(), open = K.itemAsks(); if (!V.tab) V.tab = A.length || !open.length ? "papers" : "items";
      fill(top, K.seg([["papers", "Papers" + (A.length ? " (" + A.length + ")" : "")], ["items", "Items asked for" + (open.length ? " (" + open.length + ")" : "")]], V.tab, function (v) { V.tab = v; draw(); }, "Which approvals"));
      if (V.tab === "items") {
        var mine = K.mayItems() ? I : I.filter(function (r) { return low(r.by) === low(Y.me()); });
        fill(box, K.mayAdd() ? null : K.bar(btn("Ask for an item", "plus", function () { K.askItem(); }, "primary")), mine.length ? h("ul", { class: "flist box" }, mine.slice(0, 80).map(function (r) { return K.lineBtn(r.change ? "pencil" : "package-plus", r.name, [K.nameOf(r.by), K.when9(r.created), r.note].filter(Boolean).join(" · "), pill(r.stage, r.stage === "Asked" ? "warn" : r.stage === "Added" ? "ok" : ""), function () { askSheet(r); }); })) : h("div", { class: "empty" }, "Nobody has asked for an item."));
        return;
      }
      if (!rules().on) { fill(box, h("div", { class: "empty" }, h("p", null, "Papers go out without an approval now."), K.isAdmin() ? h("div", null, btn("Set it up", "settings", function () { K.openSettings("Approvals"); }, "primary")) : null)); return; }
      var g = [["To check", A.filter(function (x) { return x.s === "made"; })], ["To approve", A.filter(function (x) { return x.s === "checked"; })], ["Sent back", A.filter(function (x) { return x.s === "back"; })]].filter(function (x) { return x[1].length; });
      fill(box, g.length ? h("div", { class: "cols9" }, g.map(function (x) { return K.card9(x[0], x[0] === "Sent back" ? "undo-2" : "clipboard-check", h("ul", { class: "flist" }, x[1].map(function (y) { return K.lineBtn(y.kind === "purchases" ? "shopping-cart" : y.r.docType === "QUOTATION" ? "file-text" : "receipt-text", y.r.custName || y.r.supplier || "Paper", label(y.kind, y.r) + ", " + fmtDate(y.r.date), h("b", { class: "num" }, money(total(y.kind, y.r))), function () { K.apSheet(y.kind, y.r); }); }))); })) : h("div", { class: "empty" }, "Every paper is approved."));
    }
    root.append(top, box); return { title: function () { return "Papers and items"; }, sub: function () { return "What waits for a yes"; }, el: root, refresh: draw };
  };

  /* ---------- 5. SETTINGS ---------- */
  K.apPanel = function () {
    var el = h("div", { class: "stack" });
    function draw() {
      var c = Object.assign({ kinds: {} }, rules()), admin = K.isAdmin(), g = Y.state().guest, ppl = S.people.filter(function (p) { return p.email && !boss(p.email); });
      function put(x, m) { var n = Object.assign({}, c, x); if (n.on && !c.on) n.since = K.stamp(); return keep({ ap: n }, m || "Saved").then(function (ok) { if (ok) draw(); }); }
      function tick(t, on, fn, sub) { var i = h("input", { type: "checkbox", disabled: !admin }); i.checked = !!on; i.addEventListener("change", function () { fn(i.checked); }); return h("label", { class: "check" }, i, h("span", null, t, sub ? h("small", { class: "sub", style: "display:block" }, sub) : null)); }
      var from = inp("ap-from", "number", c.from || "", { min: "0", step: "any", inputmode: "decimal", placeholder: "0, for every amount", disabled: !admin }); from.addEventListener("change", function () { put({ from: num(from.value) }); });
      function list(what) { return ppl.length ? h("div", { class: "stack" }, ppl.map(function (p) { var e = low(p.email), l = rules()[what] || []; return tick(K.nameOf(p.email), l.indexOf(e) >= 0, function (on) { var x = {}; x[what] = l.filter(function (y) { return y !== e; }).concat(on ? [e] : []); put(x); }, p.email); })) : h("p", { class: "note" }, "Only the owner and the admins so far. Other people show here once they have opened the app."); }
      fill(el, g ? h("section", { class: "box", "data-k": "guest" }, h("div", { class: "boxhd" }, h("h2", null, "Only in the guest login")), h("p", { class: "note" }, "See how the app looks for a person who is not an admin."), K.seg([["a", "As an admin"], ["u", "As a user"]], K.asUser ? "u" : "a", function (v) { K.asUser = v === "u"; toast(v === "u" ? "You now see it as a user. Come back here to change it." : "You are an admin again"); Object.keys(K.views).forEach(function (n) { if (K.views[n].stale9 !== undefined) K.views[n].stale9 = 1; }); draw(); }, "See it as")) : null,
        h("section", { class: "box", "data-k": "ap" }, h("div", { class: "boxhd" }, h("h2", null, "Approval of papers")), h("p", { class: "note" }, "Made, checked, approved. A paper that is not approved prints DRAFT and can not be shared, mailed or sent by WhatsApp. A bill you got can not be paid. Papers from before you switch it on stay as they are."), tick("Papers need an approval", c.on, function (v) { put({ on: v }, v ? "New papers now need an approval" : "Papers go out without an approval"); }),
          c.on ? h("div", { class: "stack" }, tick("Quotations", c.kinds.quotes !== false, function (v) { put({ kinds: Object.assign({}, c.kinds, { quotes: v }) }); }), tick("Invoices", c.kinds.invoices !== false, function (v) { put({ kinds: Object.assign({}, c.kinds, { invoices: v }) }); }, "Counter sale bills go out at once"), tick("Bills from suppliers", c.kinds.purchases !== false, function (v) { put({ kinds: Object.assign({}, c.kinds, { purchases: v }) }); }), tick("Two steps: first checked, then approved", c.two !== false, function (v) { put({ two: v }); }), tick("Nobody approves what they made themselves", c.other, function (v) { put({ other: v }); }, "Only for a company with two or more people who can approve"), h("div", { class: "grid2 one" }, fld("From this amount on (₹)", from))) : null),
        c.on && c.two !== false ? h("section", { class: "box", "data-k": "ap" }, h("div", { class: "boxhd" }, h("h2", null, "Who can check")), h("p", { class: "note" }, "The owner and the admins always can."), list("ck")) : null,
        c.on ? h("section", { class: "box", "data-k": "ap" }, h("div", { class: "boxhd" }, h("h2", null, "Who can approve")), h("p", { class: "note" }, "The owner and the admins always can."), list("ok")) : null,
        h("section", { class: "box", "data-k": "items" }, h("div", { class: "boxhd" }, h("h2", null, "The item list")), h("p", { class: "note" }, "Everybody on the team can add new items, by hand or from a picture or PDF. Only the owner and the admins change or delete items and prices that are in the list."), tick("Let everybody add new items", conf().addItems !== false, function (v) { keep({ addItems: v }, "Saved").then(draw); }, "Without this they can only ask for an item"), tick("Let everybody change the item list", conf().openItems, function (v) { keep({ openItems: v }, "Saved").then(draw); })),
        admin ? null : h("p", { class: "note" }, "Only an admin can change this."));
    }
    return { el: el, refresh: draw };
  };
});

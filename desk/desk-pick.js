/* ==========================================================
   SELECTING SEVERAL, AND PRODUCTS FIVE IN A ROW, new in version 1.17
   Press and hold one row or tile, then tap the others. On a computer: the Select button, or Ctrl and a click. kit.js draws the bars and keeps the choice.

   PARTS
   1  The short name of a product, and its tile
   2  What can be selected
   3  Share, move, edit price
   4  Delete, with one press to take it back
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, S = K.S, T = K.T9, Y = window.JF_SYNC, VS = K.VS, num = K.num, btn = K.btn, Kit = window.Kit, plural = T.plural;
  K.pickOn = function (path, el) { el.dataset.pick = path; return el; };

  /* ---------- 1. SHORT NAMES AND TILES ---------- */
  var KEEP = /^(ABC|BC|CO2|DCP|AFFF|ISI|MS|GI|CI|SS|GM|NOC|AMC|PVC|PPE|LED|RCC|UL|FM|HP|MCP|N95|IS|IND|FRP|RRL|HDPE|DC|AC|XLPE|[A-Z]?\d+[A-Z]?)$/, UNIT = { kg: "kg", kgs: "kg", ltr: "litre", ltrs: "litre", lit: "litre", mtr: "m", mtrs: "m", mm: "mm", m: "m" };
  K.short17 = function (name) {
    var t = String(name || ""), refill = /\(\s*refill(ing)?\s*\)/i.test(t), loud = t.replace(/[^a-z]/g, "").length < t.replace(/[^A-Za-z]/g, "").length * 0.3;
    var s = t.replace(/\(\s*(new|refill(ing)?)\s*\)/ig, " ").replace(/\bfire extinguishers?\b/ig, " ").replace(/\bcap(acity)?\.?(?=\s|$)/ig, " ").replace(/\b(type|make)\b\.?/ig, " ").replace(/(\d)\s*(kgs?|ltrs?|mtrs?|lit|mm|m)\b/ig, function (_, n, u) { return n + " " + (UNIT[u.toLowerCase()] || u); }).replace(/\s*,\s*/g, " ").replace(/\(\s*\)/g, " ").replace(/\s+/g, " ").trim();
    if (loud) s = s.split(" ").map(function (w) { return KEEP.test(w.replace(/[()\/.-]/g, "")) ? w : w.toLowerCase(); }).join(" ");
    if (!s) s = t; s = s.charAt(0).toUpperCase() + s.slice(1); return refill && !/refill/i.test(s) ? s + " refill" : s;
  };
  /* five beside each other on a phone. item(row), line(row): the small line, or [line, warn or bad], go(row). null: another look was chosen */
  K.tiles17 = function (page, rows, item, line, go) {
    if (K.look17(page) !== "five") return null;     return h("ul", { class: "ig17" }, rows.map(function (r) {
      var i = item(r), n = K.short17(i.name), l = line(r), bad = Array.isArray(l) ? l[1] : "", t = Array.isArray(l) ? l[0] : l, li = h("li", { "data-item": i.id, "data-pick": "items/" + i.id });
      li.append(h("button", { type: "button", title: i.name, "aria-label": i.name + (t ? ", " + t : ""), onclick: function () { go(r); } }, K.rowPic(li, i.name), h("span", { class: "nm", translate: "no" }, n), h("small", { class: bad || null }, t || "No price"))); return li;
    }));
  };
  K.lookBtn17 = function (page, redraw) {
    if (K.small9()) return null; var on = K.look17(page) === "five";
    return btn(on ? "Show as a list" : "Show as tiles", on ? "list" : "grid-3x3", function () { Y.pref("look17." + page, on ? "list" : "five"); redraw(); });
  };
  /* Items on a phone: the page starts with the categories. Its other buttons stand behind the three at the top */
  var ADD = ["Add item", "Ask for an item", "Upload a file", "Paste a list", "Scan"];
  K.act17.items = function () {
    var main = K.$("#main"), all = function () { return Array.prototype.filter.call(main.querySelectorAll(".bar .btn"), function (b) { return ADD.indexOf(K.english(b).trim()) >= 0; }); };
    if (VS.priceEdit) return [];
    return [["search", "Search", function () { var on = document.body.classList.toggle("q17"), q = K.$("#itemSearch"); if (on) q.focus(); else if (q.value) { q.value = ""; q.dispatchEvent(new Event("input", { bubbles: true })); } }],
      ["sliders-horizontal", "Sort, filter and more", function () { K.more17("Sort, filter and more", ADD, K.isAdmin() ? [["shapes", "Change the categories", function () { K.goSetting("cats"); }]] : []); }],
      ["plus", "Add items", function () { K.openSheet("Add items", h("div", { class: "pick9" }, all().map(function (b) { var i = b.querySelector(".ic"); return h("button", { type: "button", "aria-pressed": "false", onclick: function () { K.closeSheet(function () { b.click(); }); } }, i ? i.cloneNode(true) : null, h("span", null, K.english(b).trim())); })), { guard: false }); }, "red"]];
  };
  addEventListener("hashchange", function () { document.body.classList.remove("q17"); });

  /* ---------- 2. WHAT CAN BE SELECTED ---------- */
  /* cards say with a hidden mark which record they show. The card itself gets it, so that it can be pressed */
  var raf = 0;
  function marks() {
    raf = 0; document.querySelectorAll("#main [data-path]").forEach(function (m) { var c = m.closest(".dcard, .rec9, li, .box"); if (c && !c.dataset.pick && !c.parentElement.closest("[data-pick]")) c.dataset.pick = m.dataset.path; });
    var any = !!document.querySelector("#main [data-pick]"); document.body.classList.toggle("can17", any);
    /* a computer has no long press, so the page gets a Select button beside its others */
    var bar = any && !K.small9() && document.querySelector("#main .bar"); if (bar && !bar.querySelector(".sl17")) { var b = btn("Select", "list-checks", function () { Kit.pickStart(); }, "sl17"); b.title = "Select several, to share or delete them together"; bar.append(b); }
  }
  new MutationObserver(function () { raf = raf || requestAnimationFrame(marks); }).observe(K.$("#main"), { childList: true, subtree: true });
  function rec(p) { var c = p.split("/"); return K.byId(S[c[0]] || [], c[1]); }
  function look() { return !!(Y.onlySee && Y.onlySee()); }
  Kit.pickWith({ in: "#main", acts: function (ids) {
    var items = ids.length ? ids.every(function (p) { return /^items\//.test(p); }) : /^(items|stock)$/.test(K.current()), a = [["Share", "share-2", share]];
    if (look()) return a; if (items) a.push(["Move", "folder-input", move], ["Edit price", "tag", price]);
    /* only an admin deletes several at once */
    return K.isAdmin() ? a.concat([["Delete", "trash-2", remove, true]]) : a;
  } });

  /* ---------- 3. SHARE, MOVE, EDIT PRICE ---------- */
  function amount(c, r) { return c === "items" ? (K.hasPrice(r) ? num(r.rate) : null) : /^(invoices|purchases|creditnotes)$/.test(c) ? K.grandOf(r) : /^(receipts|expenses)$/.test(c) ? num(r.amount) : c === "work" && T.by[r.tool] ? T.amount(T.by[r.tool], r) : null; }
  function name(c, r) { return c === "items" ? r.name : c === "customers" ? r.name : K.label9(c, r); }
  function who(c, r) { return c === "items" ? r.unit || "" : c === "customers" ? [r.phone, r.gstin].filter(Boolean).join(", ") : [r.custName || r.client || r.supplier || r.to || r.from || "", r.date ? K.fmtDate(r.date) : ""].filter(Boolean).join(", "); }
  function listOf(ids) {
    var l = ids.map(function (p) { return [p.split("/")[0], rec(p)]; }).filter(function (x) { return x[1]; }), c = l[0] && l[0][0], money = l.some(function (x) { return amount(x[0], x[1]) != null; });
    return { title: plural(l.length, c === "items" ? "item" : c === "customers" ? "customer" : "record"), sub: K.biz().name || "", head: ["Name", c === "items" ? "Unit" : "Details"].concat(money ? [c === "items" ? "Price" : "Amount"] : []), rows: l.map(function (x) { var a = amount(x[0], x[1]); return [name(x[0], x[1]), who(x[0], x[1])].concat(money ? [a == null ? "" : K.money(a)] : []); }) };
  }
  var PAPER = /^(invoices|creditnotes|challans|warranties|visits|letters|mous)\//;
  function share(ids) {
    var papers = ids.filter(function (p) { return PAPER.test(p) && rec(p); }), list = function () { Kit.share(listOf(ids)); }; if (papers.length !== ids.length || ids.length > 20) return list();
    var make = function () { return papers.map(function (p) { return K.makePdf(p); }); }, row = function (icon, t, s, f) { return K.lineBtn(icon, t, s, null, function () { K.closeSheet(function () { Promise.resolve().then(f).catch(function (e) { if (!(e && (e.code === "declined" || e.name === "AbortError"))) K.toast("Could not make the files. Try again.", true); }); }); }); }, n = papers.length;
    K.openSheet("Share " + plural(n, "paper"), h("ul", { class: "flist" }, row("mail", "Mail", n > 1 ? "One mail with " + n + " PDFs" : "With the PDF", function () {
      var one = papers.map(rec), to = one.every(function (r) { return r.custEmail && r.custEmail === one[0].custEmail; }) ? one[0].custEmail : "";
      K.mailSheet({ title: "Send by mail", to: to, subject: papers.map(function (p) { return name(p.split("/")[0], rec(p)); }).join(", ").slice(0, 150), text: "Hello,\n\nPlease find the papers attached.\n\nRegards,\n" + (K.biz().name || ""), files: papers.map(function (p) { return K.blobAtt(K.makePdf(p).name, async function () { return K.makePdf(p).blob; }); }) });
    }), row("save", "Save", n > 1 ? n + " PDFs on this device" : "The PDF on this device", async function () { await K.keepHere(make(), "Papers"); }), row("list", "A list of them", "Names, dates and amounts", list)), { guard: false });
  }
  function mayAll(ids) { var l = ids.map(rec).filter(Boolean); if (l.every(K.mayThis)) return l; K.toast("Only an admin can change these items", true); return null; }
  /* an item with something changed, as the last gate wants it */
  function change(i, x) { return K.adding([K.itemOp(i.id, Object.assign({}, i, x))])[0]; }
  async function put(ops, said, back) { if (!(await K.write(function () { return K.db.batch(ops); }))) return false; Kit.pickEnd(); Kit.undo(said, async function () { K.restoring = true; await K.write(function () { return K.db.batch(back); }, "Everything is as before"); K.restoring = false; }); return true; }
  function asBefore(ops) { var R = Y.records(); return ops.map(function (o) { return R[o.path] ? { path: o.path, d: R[o.path] } : { path: o.path, x: true }; }); }
  function move(ids) {
    var l = mayAll(ids); if (!l) return; K.liveGroups(); var at = "", box = h("div", { class: "stack" });
    function go(c, s) { return function () { var ops = l.map(function (i) { var o = change(i, { cat: c[0], sub: s[0] }); o.d.c17 = 1; return o; }); put(ops, plural(l.length, "item") + " moved to " + c[1] + ", " + s[1], asBefore(ops)).then(function (ok) { if (ok) K.closeSheet(); }); }; }
    function draw() {
      var g = K.itemGroups.filter(function (x) { return x[0] !== "none"; }), c = g.filter(function (x) { return x[0] === at; })[0];
      K.fill(box, h("div", { class: "ct17" }, g.map(function (x) { return h("button", { type: "button", "aria-pressed": String(x[0] === at), onclick: function () { at = x[0]; draw(); } }, K.pic(K.catPic(x)), h("span", null, x[1])); })), c ? h("div", { class: "pick9" }, c[3].map(function (s) { return h("button", { type: "button", "aria-pressed": "false", onclick: go(c, s) }, h("span", null, s[1]), ic("arrow-right")); })) : h("p", { class: "note" }, "Choose a category, then its part."));
    }
    draw(); K.openSheet("Move " + plural(l.length, "item"), box, { guard: false });
  }
  function price(ids) {
    var l = mayAll(ids); if (!l) return; if (!K.mayItems()) return K.toast("Only an admin can change prices", true);
    var F = l.map(function (i) { return h("input", { type: "number", inputmode: "decimal", min: "0", step: "any", class: "price-in", id: "pp-" + i.id, "aria-label": "Price of " + i.name, value: i.rate == null ? "" : i.rate }); }), by = h("input", { type: "number", inputmode: "decimal", step: "any", id: "pp-by", placeholder: "10" });
    K.openSheet("Edit price", h("div", { class: "stack" }, h("div", { class: "by17" }, K.fld("Change all by percent", by), btn("Use it", null, function () { var p = num(by.value); if (!p) { by.focus(); return; } F.forEach(function (f, n) { if (K.hasPrice(l[n])) f.value = Math.max(0, Math.round(num(l[n].rate) * (100 + p)) / 100); }); K.markDirty(); })), h("p", { class: "note" }, "10 makes them dearer, and a minus in front makes them cheaper."),
      h("ul", { class: "flist" }, l.map(function (i, n) { return h("li", null, h("label", { class: "rowlab", for: "pp-" + i.id }, h("span", { class: "grow" }, h("b", null, i.name), h("small", null, i.unit || "")), F[n])); }))), { foot: [btn("Save prices", "check", async function () {
      var ops = l.map(function (i, n) { var v = F[n].value === "" ? null : num(F[n].value); return v === (i.rate == null ? null : num(i.rate)) ? null : change(i, { rate: v }); }).filter(Boolean); if (!ops.length) return K.closeSheet();
      if (await put(ops, plural(ops.length, "price") + " changed", asBefore(ops))) K.closeSheet();
    }, "primary grow")] });
  }

  /* ---------- 4. DELETE ----------
     Every kind keeps the rules it has in its own form. What can't go stays, and is named */
  function opsOf(p) {
    var c = p.split("/")[0], r = rec(p); if (!r) return { no: "" };
    if (c === "items") return K.mayThis(r) ? { ops: K.adding([{ path: p, x: true }]) } : { no: "only an admin can delete " + r.name };
    if (c === "invoices") return K.creditsOf(r.id).length ? { no: name(c, r) + " has a credit note" } : { ops: K.billDelOps(r), pdf: p };
    if (c === "work") { var t = T.by[r.tool]; return t && t.noEdit && t.id !== "itemask" ? { no: t.name + " can't be deleted here" } : { ops: [{ path: p, x: true }].concat(t && t.undo ? t.undo(r) : []) }; }
    return { ops: [{ path: p, x: true }], pdf: PAPER.test(p) ? p : "" };
  }
  function remove(ids) {
    if (!K.isAdmin()) return K.toast("Only an admin can delete several at once", true);
    var X = ids.map(opsOf), ok = X.filter(function (x) { return x.ops; }), no = X.filter(function (x) { return x.no; }).map(function (x) { return x.no; }), items = ids.every(function (p) { return /^items\//.test(p); }), what = plural(ok.length, items ? "item" : "record");
    if (!ok.length) return K.toast(no[0] ? no[0].charAt(0).toUpperCase() + no[0].slice(1) + "." : "There is nothing to delete", true);
    var names = ids.filter(function (p, n) { return X[n].ops; }).map(function (p) { return name(p.split("/")[0], rec(p)); }), pays = ids.reduce(function (n, p) { return n + (/^invoices\//.test(p) ? K.receiptsOf(p.split("/")[1]).length : 0); }, 0);
    K.openSheet("Delete " + what + "?", h("div", { class: "stack" }, h("p", null, names.slice(0, 5).join(", ") + (names.length > 5 ? " and " + (names.length - 5) + " more" : "") + "."), pays ? h("p", { class: "note" }, "Their payments stay in Payments received.") : null, no.length ? h("p", { class: "note" }, "Not deleted: " + no.slice(0, 4).join(", ") + ".") : null, h("p", { class: "note" }, "You can take it back for a few seconds with Undo.")), { guard: false, foot: [btn("Keep them", null, function () { K.closeSheet(); }, "grow"), btn("Delete " + ok.length, "trash-2", async function () {
      /* two invoices can touch the same paper, so a later change of it stands on the earlier one */
      var seen = {}, ops = []; ok.forEach(function (x) { x.ops.forEach(function (o) { if (seen[o.path]) { if (o.x) { ops[ops.indexOf(seen[o.path])] = seen[o.path] = o; } return; } seen[o.path] = o; ops.push(o); }); });
      ops.forEach(function (o) { var m = o.d && o.d.madeInto; if (m && seen["invoices/" + m.id] && seen["invoices/" + m.id].x) delete o.d.madeInto; });
      var back = asBefore(ops), pdf = ok.map(function (x) { return x.pdf; }).filter(Boolean);
      if (!(await K.write(function () { return K.db.batch(ops); }))) return; pdf.forEach(Y.queuePdf); Kit.pickEnd(); K.closeSheet();
      Kit.undo(what + " deleted", async function () { K.restoring = true; var y = await K.write(function () { return K.db.batch(back); }, what + " back again"); K.restoring = false; if (y) pdf.forEach(Y.queuePdf); });
    }, "del17 grow")] });
  }
});

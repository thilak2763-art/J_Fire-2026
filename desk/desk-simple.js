/* ==========================================================
   THE SIMPLER DESK, new in version 1.17
   Home holds four tiles, All tools shows thirty tools in six groups of five, and the other tools are hidden with their records safe.

   PARTS
   1  The six groups, and the tools that are hidden
   2  A grid with five in a row, and the line that says what a tool has now
   3  Home with four tiles
   4  Choosing the tools on Home, and the tools the company sees
   5  The buttons at the top of a page on a phone
   6  More pages, from Settings
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, S = K.S, T = K.T9, W = T.rows, Y = window.JF_SYNC, VS = K.VS, num = K.num, day = T.day, plural = T.plural, btn = K.btn, small = function () { return K.small9(); };

  /* ---------- 1. GROUPS AND HIDDEN TOOLS ---------- */
  var GROUPS = K.groups17.map(function (g) { return [g[0], g[1], g[2], g[3].split(" ")]; }),
    PLACED = ["about", "history", "branches", "import", "backup", "choose", "works"], MORE = K.SUBS15.more.map(function (g) { return [g[0], g[1].split(" ")]; }), EXTRA = [].concat.apply([], MORE.map(function (g) { return g[1]; }));
  K.extra17 = EXTRA; K.placed17 = PLACED;
  /* a tool with records of its own is never hidden by the new list. Somebody can still hide it by hand */
  var OWN = { warranty: "warranties", mou: "mous" };
  function holds(id) { var t = T.by[id]; return !!(t && (W(id).length || (OWN[id] && S[OWN[id]].length) || (id === "approvals" && t.n && t.n() > 0))); }
  var before = T.hidden;
  T.hidden = function () {
    return K.once("hidden17", function () {
      var d = S.desk || {}; if (d.v17) return d.hidden || [];
      return before().filter(function (id) { return EXTRA.indexOf(id) >= 0 || (d.hidden && d.hidden.indexOf(id) >= 0); }).concat(EXTRA).filter(function (id, n, l) { return l.indexOf(id) === n && T.by[id] && (Y.guest || !holds(id) || !!(d.hidden && d.hidden.indexOf(id) >= 0)); });
    });
  };
  function saveHidden(l) { return K.write(function () { return K.db.doc("settings/desk").set(Object.assign({}, S.desk, { hidden: l, v17: 1 })); }); }
  K.saveHidden17 = saveHidden;
  /* tools that stand in none of the six groups and are not hidden */
  K.others17 = function () { return T.shown(T.list.map(function (t) { return t.id; })).filter(function (id) { return PLACED.indexOf(id) < 0 && !GROUPS.some(function (g) { return g[3].indexOf(id) >= 0; }); }); };

  /* ---------- 2. FIVE IN A ROW ---------- */
  var SHORT = { proforma: "Proforma", receipts: "Received", collect: "To collect", units: "Unit cards", stock: "Stock count", purchases: "Purchase bills", po: "Purchase orders", challans: "Challans", eway: "E-way", amc: "AMC", servicedue: "Service due", leads: "Enquiries", gst: "GST", visits: "Visits", reports: "Reports", items: "Items" };
  K.brief17 = function (id) { return SHORT[id] || K.brief9(id); };
  /* o { go(id), on(id): a number, true or nothing, off(id): shown pale, many: the count in red } */
  K.grid17 = function (ids, o) {
    return h("div", { class: "g17" }, ids.map(function (id) {
      var t = T.by[id], on = o.on ? o.on(id) : null, n = o.many && t.n ? t.n() : 0;
      return h("button", { type: "button", class: (on ? "on17" : "") + (o.off && o.off(id) ? " off17" : ""), "aria-pressed": o.on ? String(!!on) : null, "aria-label": K.brief17(id) + (n ? ", " + n + " waiting" : typeof on === "number" ? ", place " + on : ""), title: t.hint, onclick: function () { o.go(id); } },
        h("i", null, K.pic(id), n ? h("em", null, n > 99 ? "99+" : n) : null, o.on ? h("u", { class: on ? "yes" : "" }, on ? (typeof on === "number" ? on : ic("check")) : null) : null), h("span", null, K.brief17(id)));
    }));
  };
  K.sec17 = function (title, n, el, chart) { return h("section", { class: "sc17" }, title ? h("h3", null, h("span", null, title), n != null ? h("small", null, n) : null, chart ? h("button", { type: "button", "aria-label": "Chart of " + title, title: "Chart", onclick: function () { K.chart16(chart); } }, ic("chart-column")) : null) : null, el); };
  function month(l) { var m = day().slice(0, 7); return l.filter(function (r) { return String(r.date || "").slice(0, 7) === m; }).length; }
  function week(l) { var a = T.plus(-6), b = day(); return l.filter(function (r) { return r.date >= a && r.date <= b; }).length; }
  function q(type) { return S.invoices.filter(function (i) { return i.docType === type; }); }
  function of(n, one, many) { return [String(n), n === 1 ? one : many || one]; }
  /* what stands under the name of a tile: a number and its words */
  var NOW = {
    quotes: function () { var n = q("QUOTATION").filter(function (i) { return (i.status || "Sent") === "Sent"; }).length; return n ? of(n, "waits for an answer", "wait for an answer") : of(q("QUOTATION").length, "saved"); },
    bills: function () { return of(week(S.invoices.filter(K.isBill)), "this week"); }, proforma: function () { return of(q("PROFORMA INVOICE").length, "saved"); },
    counter: function () { return of(S.invoices.filter(function (i) { return i.counter && i.date === day(); }).length, "sale today", "sales today"); }, leads: function () { return of(S.leads.filter(K.isOpen).length, "open"); },
    receipts: function () { var n = K.pendingBills().length; return n ? of(n, "to collect") : of(month(S.receipts), "this month"); }, collect: function () { return of(K.pendingBills().length, "not paid yet"); }, expenses: function () { return of(month(S.expenses), "this month"); }, credits: function () { return of(S.creditnotes.length, "saved"); },
    amc: function () { return of(S.amc.length, "contract", "contracts"); }, servicedue: function () { return of(K.careList().filter(function (x) { return x.date <= T.plus(30); }).length, "in 30 days"); }, units: function () { return of(W("units").length, "card", "cards"); }, visits: function () { return of(S.visits.filter(function (v) { return v.status !== "Done" && v.date >= day(); }).length, "planned"); }, calendar: function () { return of(K.events9().filter(function (e) { return e.date === day(); }).length, "today"); },
    items: function () { return of(S.items.filter(K.hasPrice).length, "with a price", "with prices"); }, stock: function () { return of(K.stockData().low.length, "low"); }, purchases: function () { return of(month(S.purchases), "this month"); },
    customers: function () { return of(K.everyCustomer().length, "saved"); }, suppliers: function () { return of(T.allSuppliers().length, "saved"); }, challans: function () { return of(S.challans.length, "saved"); }, eway: function () { return of(S.eways.length, "saved"); }, letters: function () { return of(S.letters.length, "saved"); }, tasks: function () { return of(K.tasks9().filter(function (x) { return !x.on; }).length, "to do"); }
  };
  var WORDS = { gst: "What to set aside", files: "Papers and folders", reports: "Sales and money", team: "People and login", settings: "Company and look" };
  function now(id) {
    var t = T.by[id], x = null; try { x = NOW[id] ? NOW[id]() : t.f && W(id).length ? of(W(id).length, "saved") : null; } catch (e) { console.error(e); }
    return x ? h("small", null, h("b", null, x[0]), " ", h("span", null, x[1])) : h("small", null, h("span", null, WORDS[id] || t.one));
  }

  /* ---------- 3. HOME WITH FOUR TILES ---------- */
  var FIRST = ["quotes", "bills", "receipts", "items"];
  function kept(k) { var m = K.myself()[k]; if (m != null && !Y.guest) return m; try { var p = JSON.parse(Y.pref(k) || "null"); return p != null ? p : m; } catch (e) { return m; } }
  function keep(k, v) { Y.pref(k, JSON.stringify(v)); if (!Y.guest) { var o = {}; o[k] = v; K.saveMe(o).catch(function () {}); } }
  K.home17 = function () { var l = kept("t17"); l = (Array.isArray(l) ? l : FIRST).filter(function (id) { return T.by[id]; }); return T.shown(l); };
  /* the Home with boxes of the versions before is one press away in Settings */
  K.boxHome17 = function () { return kept("home17") === "boxes"; };
  K.setHome17 = function (v) { keep("home17", v); K.refresh(); };
  /* how wide each tile is, in twentieths: a wide one and a small one, then two alike, and again. One that is left over takes the whole row */
  function wide(n, all) { var p = [12, 8, 10, 10]; return n === all - 1 && all % 2 ? 20 : p[n % 4]; }
  function label(id) { return { receipts: "Payments", stock: "Stock", visits: "Visits", counter: "Counter sale" }[id] || (K.brief17(id)); }
  var oldHome = K.homeView9;
  K.homeView9 = function () {
    var box = null, root = h("div", { class: "h17" }), el = h("div", null, root), last = null;
    function four() {
      var ids = K.home17(), me = K.nameOf(Y.state().guest ? "guest" : Y.state().email) || K.biz().name || "", n = +((/\d+/.exec(K.$(".bell9").getAttribute("aria-label") || "") || [0])[0]);
      var tiles = ids.map(function (id, i) { return h("button", { type: "button", class: "t17" + (i ? "" : " red17"), style: "--w17:" + wide(i, ids.length), onclick: function () { K.openTool(id); } }, h("span", { class: "nm17" }, label(id)), now(id), K.pic(id), h("i", null, ic("arrow-right"))); });
      K.fill(root, h("div", { class: "hd17" }, h("button", { type: "button", class: "av17", "aria-label": "Account and menu", onclick: function () { K.me9(function () { var a = K.$("#acct"); a.dataset.go = "1"; a.click(); delete a.dataset.go; }); } }, h("img", { src: window.JF_MARK, alt: "", width: "33", height: "38" })), h("div", null, h("small", null, "Welcome back"), h("b", { translate: "no" }, me)), h("button", { type: "button", "aria-label": "Search", onclick: K.searchSheet }, ic("search")), h("button", { type: "button", "aria-label": n ? "Needs attention, " + n : "Needs attention", onclick: function () { K.$(".bell9").click(); } }, ic("bell"), n ? h("em", null, n > 99 ? "99+" : n) : null)),
        tiles.length ? h("div", { class: "ts17 n" + Math.min(tiles.length, 9) }, tiles) : h("p", { class: "note no17" }, "Your Home is empty. Choose the tools you want here."),
        h("button", { type: "button", class: "pick17", onclick: function () { K.nav("home-tiles"); } }, ic("plus"), h("span", null, "Choose tools for Home")));
    }
    return { title: function () { return "Home"; }, sub: function () { return K.longDate(day()) + (Y.guest ? ", sample records" : ""); }, el: el, refresh: function () {
      var b = K.boxHome17(); if (b && !box) box = oldHome(); if (b !== last) { last = b; K.fill(el, b ? box.el : root); }
      document.body.classList.toggle("four17", !b); if (b) return box.refresh(); K.boxes.clear(); four();
    } };
  };
  var oldWidgets = K.homeWidgets;
  K.homeWidgets = function () {
    var b = K.boxHome17(), go = function (v) { return function () { if (v !== b) { K.setHome17(v ? "boxes" : ""); K.$("#w17").replaceWith(K.homeWidgets()); } }; };
    return h("div", { class: "stack", id: "w17" }, h("div", { class: "seg", role: "group", "aria-label": "Kind of Home" }, h("button", { type: "button", "aria-pressed": String(!b), onclick: go(false) }, "Tiles"), h("button", { type: "button", "aria-pressed": String(b), onclick: go(true) }, "Boxes")),
      b ? oldWidgets() : h("div", { class: "stack" }, h("p", { class: "note" }, "On your Home: " + (K.home17().map(label).join(", ") || "nothing yet") + "."), h("div", null, btn("Choose tools for Home", "plus", function () { K.nav("home-tiles"); }, "small"))));
  };
  /* Create, the search and the edit button of the old Home */
  var oldEdit = K.editHome; K.editHome = function () { if (K.boxHome17()) oldEdit(); else K.nav("home-tiles"); };

  /* ---------- 4. CHOOSING ---------- */
  K.pages9["home-tiles"] = function () {
    var root = h("div", { class: "pg17" }), on = null;
    function done() { keep("t17", on); on = null; K.nav("home"); }
    function draw() {
      if (!on) on = K.home17().slice();
      var g = function (ids) { return K.grid17(T.shown(ids), { on: function (id) { return on.indexOf(id) + 1; }, go: function (id) { var n = on.indexOf(id); if (n >= 0) on.splice(n, 1); else if (on.length > 11) return K.toast("Twelve tiles are the most", true); else on.push(id); draw(); } }); }, o = K.others17();
      K.fill(root, h("div", { class: "top17" }, h("p", { class: "note" }, "Tap a tool to put it on Home. The number is its place."), h("button", { type: "button", class: "btn primary", onclick: done }, ic("check"), "Done")), GROUPS.map(function (x) { return K.sec17(x[1], null, g(x[3])); }), o.length ? K.sec17("Others", null, g(o)) : null);
    }
    K.act17["home-tiles"] = function () { return [["check", "Done", done, "red"]]; };
    return { title: function () { return "Tools on Home"; }, sub: function () { return on ? plural(on.length, "tile") : ""; }, el: root, refresh: draw };
  };
  /* which tools the whole company sees */
  K.pages9.choose = function () {
    var root = h("div", { class: "pg17" });
    function draw() {
      var x = T.hidden(), admin = K.isAdmin(), g = function (ids) { return K.grid17(ids.filter(function (id) { return T.by[id]; }), { on: function (id) { return x.indexOf(id) < 0; }, off: function (id) { return x.indexOf(id) >= 0; }, go: function (id) {
        if (!admin) return K.toast("Only an admin can change this", true); if (id === "settings") return K.toast("Settings always shows", true);
        var l = x.indexOf(id) >= 0 ? x.filter(function (i) { return i !== id; }) : x.concat(id); saveHidden(l).then(function (ok) { if (ok) draw(); });
      } }); };
      K.fill(root, h("p", { class: "note" }, admin ? "A tick means that the whole team sees the tool. A hidden tool keeps its records, and you can show it again any time." : "Only an admin can change this."),
        admin ? K.bar(btn("Show the usual 30", "refresh-cw", function () { saveHidden(EXTRA.filter(function (id) { return !holds(id) || Y.guest; })).then(draw); }), btn("Show every tool", "layout-grid", function () { saveHidden([]).then(draw); })) : null,
        GROUPS.map(function (c) { return K.sec17(c[1], null, g(c[3])); }), h("h2", { class: "mo17" }, "More tools"), MORE.map(function (c) { return K.sec17(c[0], null, g(c[1])); }));
    }
    return { title: function () { return "Choose tools"; }, sub: function () { return T.list.filter(function (t) { return PLACED.indexOf(t.id) < 0; }).length - T.hidden().filter(function (id) { return PLACED.indexOf(id) < 0; }).length + " tools show"; }, el: root, refresh: draw };
  };

  /* ---------- 5. THE BUTTONS AT THE TOP OF A PAGE ON A PHONE ----------
     K.act17[page] gives up to four: [sign, name, what it does, red] */
  K.act17 = {};
  K.acts17 = function () {
    var box = K.$("#act17"); if (!box) return; var at = K.current() || "home", l = small() && K.act17[at] ? K.act17[at]() : [];
    document.body.classList.toggle("has17", !!l.length); var k = at + l.map(function (x) { return x.slice(0, 2).join(); }).join("|") + document.documentElement.lang; if (box.dataset.k === k) return; box.dataset.k = k;
    K.fill(box, l.map(function (x, i) { var t = x[3] === "red" && x[0] === "check"; return h("button", { type: "button", class: (x[3] || "") + (t ? " tx17" : ""), "aria-label": t ? null : x[1], title: x[1], onclick: function () { var f = K.act17[at]()[i]; f[2](); } }, t ? h("span", null, x[1]) : ic(x[0])); }));
  };
  /* the other buttons of a list page, which stand in rows on other pages, in one window */
  K.more17 = function (title, not, extra) {
    var l = [], seen = {}; document.querySelectorAll("#main .chs16 > button, #main .vb10 button").forEach(function (b) { var t = (b.getAttribute("aria-label") || K.english(b) || "").trim(); if (!t || seen[t] || (not || []).indexOf(t) >= 0 || b.getAttribute("aria-pressed") === "true") return; seen[t] = 1; l.push([b.closest(".lk10") ? "Show as: " + t.toLowerCase() : t, b]); });
    K.openSheet(title, h("div", { class: "pick9" }, (extra || []).map(function (x) { return h("button", { type: "button", "aria-pressed": "false", onclick: function () { K.closeSheet(x[2]); } }, ic(x[0]), h("span", null, x[1])); }), l.map(function (x) { var i = x[1].querySelector(".ic"); return h("button", { type: "button", "aria-pressed": "false", onclick: function () { K.closeSheet(function () { x[1].click(); }); } }, i ? i.cloneNode(true) : null, h("span", null, x[0])); })), { guard: false });
  };

  /* ---------- 6. MORE PAGES, FROM SETTINGS ---------- */
  K.morePages17 = function () {
    var I = { about: ["Company page", "Name, address and papers of the company"], history: ["History", "Who changed what, and when"], branches: ["Branches", "Other places the company works from"], "import": ["Bring in a list", "Items, leads or payments from Excel or an old file"], backup: ["Backup", "A copy of everything, and bringing one back"], choose: ["Choose tools", "Show a tool or hide it"], works: ["What works", "What this desk does, and what it does not"] };
    return h("section", { class: "box" }, h("div", { class: "boxhd" }, h("h2", null, "More pages")), h("ul", { class: "flist" }, PLACED.filter(function (id) { return T.by[id]; }).map(function (id) { return K.lineBtn(T.by[id].icon, I[id][0], I[id][1], null, function () { K.openTool(id); }); })));
  };
});

/* ==========================================================
   DESK SHELL, new in version 9
   What stands round every page. Home has a file of its own, desk-home.js.

   PARTS
   1  How often each person uses a tool
   2  Top bar: Create, clock, search, bell, who is online, dark mode, account, round menu
   3  The bar at the bottom (on a computer the menu on the left), and the pages of icons it opens
   4  How a page comes in: zoom and side push
   5  Create
   6  The work calendar
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, num = K.num, r2 = K.r2, money = K.money, iso = K.iso, parse = K.parse, fmtDate = K.fmtDate, T = K.T9, W = T.rows, Y = window.JF_SYNC, day = T.day, $ = K.$, plural = T.plural;

  /* ---------- 1. FREQUENTLY USED TOOLS ----------
     Every time somebody opens a tool, or makes something new with it, it gets one point. Points get old: after a month a point counts half.
     They are counted for each person, on this device at once and with the records of the person a little later, so another phone shows the same tools. */
  var FIRST = ["quotes", "bills", "receipts", "items", "customers", "expenses", "purchases", "visits"], SKIP = { choose: 1, works: 1, about: 1, settings: 1, team: 1 }, pushed = 0, MONTH = 30 * 864e5;
  function aged(x, now) { return x ? x[0] * Math.pow(0.5, (now - x[1]) / MONTH) : 0; }
  function points() {
    var now = Date.now(), a = (K.myself().used) || {}, b = {}, out = {};
    try { b = JSON.parse(Y.pref("used9") || "{}"); } catch (e) {}
    Object.keys(a).concat(Object.keys(b)).forEach(function (id) { if (T.by[id]) out[id] = [Math.round((aged(a[id], now) + aged(b[id], now)) * 1000) / 1000, now]; });
    return out;
  }
  K.use9 = function (id) {
    if (!T.by[id] || SKIP[id]) return;
    var now = Date.now(), b = {}; try { b = JSON.parse(Y.pref("used9") || "{}"); } catch (e) {}
    b[id] = [aged(b[id], now) + 1, now]; Y.pref("used9", JSON.stringify(b));
    if (now - pushed > 6e5) { pushed = now; setTimeout(keep, 4000); }
  };
  function keep() { if (Y.guest) return; var p = points(); Y.pref("used9", "{}"); K.saveMe({ used: p }).catch(function () {}); }
  K.used9 = function (id) { return !!points()[id]; };
  K.often9 = function (n) {
    var p = points(), l = Object.keys(p).sort(function (a, b) { return p[b][0] - p[a][0]; });
    return T.shown(l.concat(FIRST.filter(function (x) { return l.indexOf(x) < 0; }))).slice(0, n);
  };

  /* ---------- 2. TOP BAR ---------- */
  K.look9mode = function (m) { setMode(m === "dark"); K.refresh(); };
  K.openTool = function (id) { var t = T.by[id]; shut(); if (t.go) { K.use9(id); return t.go(); } K.nav(t.view || id); };
  /* the tool a page belongs to */
  var here = (K.toolOf = function (v) { return T.by[v] ? v : (T.list.filter(function (t) { return t.view === v; })[0] || { id: v }).id; });
  function dark() { return document.documentElement.getAttribute("data-mode") === "dark"; }
  function setMode(on) { K.setLook9(on ? "dark" : ""); }
  var MENU = [["home", "Home", "house"], ["today", "Today", "clipboard-check"], ["about", "About", "building"], ["calendar", "Calendar", "calendar"], ["reports", "Reports", "layout-dashboard"], ["team", "Team", "users"], ["history", "History", "history"], ["files", "Files", "folder-open"], ["choose", "Tools", "layout-grid"], ["settings", "Settings", "settings"], ["help", "Help", "circle-question-mark"]];
  var menuEl, catcher, clockEl, clockT = 0, who;
  function clock() {
    if (!clockEl) return;
    var t = K.now(), m = t.getMinutes();
    clockEl.replaceChildren(ic("alarm-clock"), h("b", null, (t.getHours() % 12 || 12) + ":" + (m < 10 ? "0" : "") + m + (t.getHours() < 12 ? " AM" : " PM")));
    clearTimeout(clockT); clockT = setTimeout(clock, (60 - t.getSeconds()) * 1000 + 50);
  }
  K.mountTop = function (ttl, cloud, bell, acct) {
    var knob = h("span"), mode = h("button", { class: "mode", type: "button", role: "switch", "aria-label": "Dark mode", title: "Dark mode", onclick: function () { setMode(!dark()); paint(); } }, knob);
    function paint() { knob.replaceChildren(ic(dark() ? "moon" : "sun")); mode.setAttribute("aria-checked", String(dark())); }
    paint(); addEventListener("jflook", paint);
    menuEl = h("nav", { id: "menu9", hidden: true, "aria-label": "Pages" });
    clockEl = h("button", { class: "clock9", type: "button", "aria-label": "Calendar", title: "Calendar", onclick: function () { K.nav("calendar"); } }); clock();
    bell.classList.add("bell9"); who = acct;
    var account = acct.onclick; acct.addEventListener("click", function (e) { if (!K.small9() || acct.dataset.go) return; e.stopImmediatePropagation(); K.me9(function () { acct.dataset.go = "1"; acct.click(); delete acct.dataset.go; }); }, true);
    var mb = h("button", { type: "button", id: "menuBtn", "aria-label": "Menu", title: "Menu", "aria-expanded": "false", onclick: function () { menu(menuEl.hidden); } }, ic("menu"));
    $("#topbar").replaceChildren(ttl, h("button", { type: "button", class: "make9", id: "make9", onclick: K.createMenu }, h("i", null, ic("plus")), "Create"), h("div", { class: "tacts" }, K.topTile(cloud, bell), clockEl, h("button", { type: "button", class: "find9", "aria-label": "Search", title: "Search", onclick: K.searchSheet }, h("i", null, ic("search")), h("span", null, "Type to search")), cloud, bell, K.onButton(), mode, acct, h("div", { class: "corner9" }, mb, menuEl)));
    K.paintOn();
  };
  function menu(open) {
    menuEl.hidden = !open;
    var b = $("#menuBtn"); b.setAttribute("aria-expanded", String(open)); b.replaceChildren(ic(open ? "x" : "menu")); b.setAttribute("aria-label", open ? "Close the menu" : "Menu");
    if (open) { var now = here(K.current()); menuEl.replaceChildren.apply(menuEl, MENU.map(function (m) { return h("button", { type: "button", "aria-current": m[0] === now ? "page" : null, onclick: function () { shut(); K.nav(m[0]); } }, ic(m[2]), m[1]); })); }
    veil(open);
  }
  function veil(on) { if (catcher) { catcher.remove(); catcher = null; } if (on) { catcher = h("div", { id: "catch9", onclick: shut }); document.body.append(catcher); } }
  function shut() { if (menuEl && !menuEl.hidden) menu(false); veil(false); }
  K.shut9 = shut;
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menuEl && !menuEl.hidden) shut(); });

  /* ---------- 3. THE BAR AT THE BOTTOM, WHICH IS THE MENU ON THE LEFT OF A COMPUTER ----------
     A button opens a full page of icons. On a phone All tools stands first and Home in the middle, in the colour of the background. Money stands on the page All tools there. Create stands on the right of the bar. */
  var DOCK = [["all", "All tools", "layout-grid"], ["sales", "Sales", "trending-up"], ["home", "Home", "house"], ["buying", "Buying", "shopping-cart"], ["stock", "Stock", "boxes"], ["money", "Money", "indian-rupee"]],
    SIDE = [["calendar", "Calendar", "calendar"], ["files", "Files", "folder-open"], ["reports", "Reports", "layout-dashboard"], ["settings", "Settings", "settings"]], KEYS = "123456789abcdefghijklmnopqrstuvwxyz";
  /* the pages of icons. The last four stand on the page All tools */
  var PART = { sales: ["Sales", "trending-up", T.ids("Sales")], buying: ["Buying", "shopping-cart", T.ids("Buying")], stock: ["Stock", "boxes", T.ids("Stock")], money: ["Money", "indian-rupee", T.ids("Money")] };
  [["work", "Work and service"], ["people", "People"], ["office", "Office"], ["company", "Company"]].forEach(function (x) { var g = T.groups.filter(function (y) { return y.title === x[1]; })[0]; PART[x[0]] = [g.title, g.icon, g.ids]; });
  K.mountDock = function () {
    var b = function (d, more) { return h("button", { type: "button", id: "dock-" + d[0], class: more || d[0] === "money" ? "x9" : null, onclick: function () { K.nav(d[0] === "all" && K.small9() && K.current() === "in-all" ? "home" : PART[d[0]] || d[0] === "all" ? "in-" + d[0] : d[0]); } }, ic(d[2]), h("span", null, d[1])); };
    $("#tabs").replaceChildren(h("button", { class: "s-logo", type: "button", "aria-label": "Home", onclick: function () { K.nav("home"); } }, h("img", { src: window.JF_MARK, alt: "", width: "33", height: "38" }), h("b", null, "J Fire Desk")), h("div", { class: "bar9" }, DOCK.map(function (d) { return b(d); }), SIDE.map(function (d) { return b(d, true); })), h("button", { class: "new13", type: "button", id: "new13", onclick: K.createMenu }, h("i", null, ic("plus")), h("span", null, "Create")), h("button", { class: "s-who", type: "button", id: "s-who", "aria-label": "Account", onclick: function () { who.click(); } }));
    paintDock();
  };
  function partOf(id) { return PART[id.slice(3)] || id === "in-all" ? id.slice(3) : Object.keys(PART).filter(function (p) { return PART[p][2].indexOf(id) >= 0; })[0] || ""; }
  function paintDock() {
    var now = K.current(), id = here(now), p = id === "home" || SIDE.some(function (d) { return d[0] === id; }) ? id : partOf(id);
    DOCK.concat(SIDE).forEach(function (d) { var b = $("#dock-" + d[0]); if (!b) return; if (d[0] === p || (d[0] === "all" && (K.small9() ? /^(work|people|office|company|money)$/ : /^(work|people|office|company)$/).test(p))) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    document.body.dataset.at = now;
    if (!$("#s-who")) return;
    var n = K.nameOf(Y.state().guest ? "guest" : Y.state().email) || "Account"; $("#s-who").replaceChildren(h("span", { class: "ava" }, n.charAt(0).toUpperCase()), h("b", null, n));
  }
  K.paintDock = paintDock;

  /* the pages of icons: three or four beside each other on a phone, so many rows that the page is filled */
  function tile(name, icon, go, n, key, ink) { return h("button", { class: "tile9", type: "button", onclick: go, "data-key": key || null }, h("i", { class: K.hasPic(icon) ? "p16" : ink || null }, K.hasPic(icon) ? K.pic(icon) : ic(icon), n ? h("em", null, n > 99 ? "99+" : n) : null), h("span", null, name), key ? h("kbd", null, key) : null); }
  function toolTile(id, n) { var t = T.by[id]; return tile(K.small9() ? K.brief9(id) : t.name, id, function () { K.openTool(id); }, t.n && t.n(), KEYS[n], K.INK9[id]); }
  var HEADS = [["Sales and buying", ["sales", "buying"]], ["Stock and work", ["stock", "work"]], ["Money and team", ["money", "people"]], ["Office and company", ["office", "company"]]];
  function grid(list) { var n = list.length; return h("div", { class: "tiles8" + (n > 12 ? " many" : ""), style: "--n:" + (n > 12 ? 6 : n > 8 ? 5 : 4) }, list); }
  K.grid9 = grid; K.tile9 = tile;
  Object.keys(PART).forEach(function (p) {
    K.pages9["in-" + p] = function () { var root = h("div", { class: "icons9" }); return { title: function () { return PART[p][0]; }, sub: function () { return plural(T.shown(PART[p][2]).length, "tool"); }, el: root, refresh: function () {
      var n = 0; root.className = "icons9 subs15"; K.fill(root, K.subsOf(p, T.shown(PART[p][2])).map(function (s) { return h("section", null, h("h3", null, s[0], h("small", null, s[1].length)), h("div", { class: "tl15" }, K.byUse9("p-" + p, s[1]).map(function (id) { return toolTile(id, n++); }))); }));
    } }; };
  });
  /* All tools: the five that are always in colour, then every group with the four tools this person uses most. The group's name opens all of them */
  var FIVE = [["bills", "Invoice"], ["quotes", "Quotation"], ["counter", "Billing"], ["eway", "E-way"], ["receipts", "Payment"]], BRIEF = { items: "Items, prices", stock: "Stock count", places: "Stores", batches: "Batches", collect: "To collect", moves: "Cash and bank", assets: "Equipment", calendar: "Calendar", visits: "Visits", amc: "AMC service", team: "Team", about: "About us", tools: "Workflow", "import": "Bring in a list", choose: "Choose tools", returns: "Returns", online: "Online orders", mou: "Agreements", bookings: "Bookings", check: "Books check", billing: "All papers" };
  K.brief9 = function (id) { return BRIEF[id] || T.by[id].name; };
  K.pages9["in-all"] = K.pages9.all = function () {
    var root = h("div", { class: "icons9 all99" }), out = h("div", { class: "icons9" }), at = 0, q = h("input", { type: "search", class: "search", id: "all-q", placeholder: "Find a tool", "aria-label": "Find a tool", value: "" });
    function draw() {
      var s = q.value.trim().toLowerCase(), small = K.small9();
      if (s) { var l = T.shown(T.list.map(function (t) { return t.id; })).filter(function (id) { var t = T.by[id]; return (t.name + " " + t.one + " " + t.hint).toLowerCase().indexOf(s) >= 0; }); return K.fill(out, l.length ? grid(l.slice(0, small ? 16 : 24).map(function (id) { return toolTile(id); })) : h("p", { class: "note" }, "No tool has this name.")); }
      var all = Object.keys(PART).filter(function (p) { return T.shown(PART[p][2]).length; }), five = T.shown(FIVE.map(function (x) { return x[0]; })), per = small ? 4 : 8, five2 = {};
      FIVE.forEach(function (x) { five2[x[0]] = x[1]; }); at = Math.min(at, Math.ceil(all.length / per) - 1);
      K.fill(out, h("div", { class: "five9" }, K.byUse9("five", five).map(function (id) { return h("button", { type: "button", class: K.INK9[id], onclick: function () { K.openTool(id); } }, ic(T.by[id].icon), h("span", null, five2[id])); })),
        small ? HEADS.map(function (H) {
          var l = H[1].filter(function (p) { return all.indexOf(p) >= 0; }); if (!l.length) return null;
          return h("section", { class: "hs16" }, h("h3", { class: "hl16" }, h("span", null, H[0])), h("div", { class: "rws16" }, l.map(function (p) {
            var ids = T.shown(PART[p][2]), n = ids.reduce(function (x, id) { var t = T.by[id]; return x + (t.n ? t.n() : 0); }, 0);
            return K.row16({ pic: "p-" + p, name: PART[p][0].replace(/ and .*/, ""), sub: K.names15(K.subsOf(p, ids).map(function (s) { return s[0]; })), n: ids.length, bad: n, chart: "p-" + p, go: function () { K.nav("in-" + p); } });
          })));
        }) : h("div", { class: "map15" }, all.map(function (p) {
          var ids = T.shown(PART[p][2]);
          return h("section", null, h("div", { class: "h16" }, h("button", { type: "button", class: "p15", onclick: function () { K.nav("in-" + p); } }, h("i", { class: "p16" }, K.pic("p-" + p)), h("b", null, PART[p][0].replace(/ and .*/, "")), h("small", null, ids.length + " tools")), h("button", { type: "button", class: "ch16", "aria-label": "Chart of " + PART[p][0], title: "Chart", onclick: function () { K.chart16("p-" + p); } }, ic("chart-column"))), K.subsOf(p, ids).map(function (s) {
            var l = K.byUse9("p-" + p, s[1]), n = l.reduce(function (x, id) { var t = T.by[id]; return x + (t.n ? t.n() : 0); }, 0);
            return h("button", { type: "button", onclick: function () { K.nav("in-" + p); } }, h("span", null, h("b", null, s[0]), K.names15(l.map(K.brief9))), n ? h("em", null, n > 99 ? "99+" : n) : h("small", null, l.length));
          }));
        })));
    }
    q.addEventListener("input", draw); root.append(q, out);
    return { title: function () { return "All tools"; }, sub: function () { return T.shown(T.list.map(function (t) { return t.id; })).length + " tools in 8 categories"; }, el: root, refresh: draw };
  };
  document.addEventListener("keydown", function (e) {
    if (!/^in-/.test(K.current()) || document.documentElement.classList.contains("lock") || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !/^[a-z0-9]$/.test(e.key)) return;
    var a = document.querySelector('.tile9[data-key="' + e.key + '"]'); if (a) { e.preventDefault(); a.click(); }
  });

  /* ---------- 4. HOW A PAGE COMES IN ----------
     Home zooms in. Every other page is pushed in from the side on which its button stands: Sales and Buying from the left, everything else from the right.
     Going back pushes the other way. The browser takes a picture of the old and the new page and moves those two, for a third of a second. Nothing moves where the device asks for less movement. */
  function sideOf(v) { return /^(sales|buying)$/.test(partOf(here(v))) ? -1 : 1; }
  var moving = null;
  K.move9 = function (to, back, draw) {
    if (!/^(help|guide|settings)$/.test(K.current())) K.lastPage9 = K.current();
    var from = K.current(), root = document.documentElement, still = !document.startViewTransition || document.hidden || to === from || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (moving) moving.skipTransition();
    if (still) return draw();
    root.dataset.move = to === "home" ? "zoom" : (back ? -sideOf(from) : sideOf(to)) < 0 ? "left" : "right";
    var m = (moving = document.startViewTransition(draw)), end = function () { if (moving === m) { moving = null; delete root.dataset.move; } };
    m.ready.catch(function () {}); m.finished.then(end, end);
  };


  /* ---------- 5. CREATE ---------- */
  var FIRST9 = ["quotes", "bills", "receipts", "counter", "purchases", "expenses", "proforma", "challans", "eway", "credits", "visits", "items", "customers", "leads", "warranty", "letters", "mail"];
  var MAKE16 = [["Sales and invoices", "quotes bills proforma counter challans credits"], ["Buying and money", "purchases expenses eway receipts"], ["Customers and work", "customers leads visits warranty"], ["Items and letters", "items letters mail"]];
  function canMake(id) { var t = T.by[id]; return t.add || (t.f && !t.noNew) || id === "counter"; }
  function makeTile(id) { var t = T.by[id]; return tile(t.one, id, function () { K.use9(id); K.newOf(id); }, 0, "", K.INK9[id]); }
  K.createMenu = function () { shut(); K.nav("create"); };
  K.pages9.create = function () { var root = h("div", { class: "icons9" }); return { title: function () { return "Create"; }, sub: function () { return "Pick what you want to make"; }, el: root, refresh: function () { K.fill(root, MAKE16.map(function (g, i) { var l = T.shown(g[1].split(" ").filter(canMake)).map(makeTile); return l.length || i === MAKE16.length - 1 ? h("section", { class: "hs16" }, h("h3", { class: "hl16" }, h("span", null, g[0])), h("div", { class: "mk16" }, i === MAKE16.length - 1 ? l.concat(tile("Everything else", "more", function () { K.nav("create-more"); })) : l)) : null; })); } }; };
  K.pages9["create-more"] = function () { var root = h("div", { class: "icons9" }); return { title: function () { return "Create, everything else"; }, sub: function () { return "Pick what you want to make"; }, el: root, refresh: function () { K.fill(root, grid(T.shown(T.list.map(function (t) { return t.id; }).filter(function (id) { return FIRST9.indexOf(id) < 0 && canMake(id); })).map(makeTile))); } }; };
  K.newOf = function (id) { var t = T.by[id]; if (id === "counter") return K.nav("counter"); if (t.add) return t.add(); return T.form(id); };

  /* ---------- 6. THE WORK CALENDAR ----------
     Invoices are blue, quotations red, billing (counter sales and money received) green, other work grey, what comes up has only a line. */
  var TW = "MTWTFSS".split("");
  function two(n) { return ("0" + n).slice(-2); }
  function mon(d) { return (parse(d).getDay() + 6) % 7; }
  var COL = [["invoice", "Invoices"], ["quote", "Quotations"], ["bill", "Billing"], ["work", "Other work"], ["due", "Coming up"]], CV = { view: "", day: "", off: {} };
  function events() {
    return K.once("events9", function () {
      var out = [], t = day(), put = function (kind, date, title, what, amount, go) { if (date) out.push({ kind: kind, date: date.slice(0, 10), title: title || "", what: what, amount: amount || 0, go: go }); };
      S.invoices.forEach(function (i) { var q = i.docType === "QUOTATION"; put(q ? "quote" : i.counter ? "bill" : "invoice", i.date, i.custName, i.counter ? "Counter sale " + i.no : K.label9("invoices", i), K.grandOf(i), function () { K.invoiceSheet(i); }); });
      S.receipts.forEach(function (r) { if (r.kind !== "month" && r.note !== "Counter sale") put("bill", r.date, r.from, num(r.amount) < 0 ? "Paid back" : "Payment" + (r.invoiceNo ? " for " + r.invoiceNo : ""), num(r.amount), function () { K.openRec("receipts/" + r.id); }); });
      [["creditnotes", "Credit note"], ["challans", "Challan"], ["purchases", "Purchase"], ["letters", "Letter"], ["eways", "E-way challan"]].forEach(function (x) { S[x[0]].forEach(function (r) { put("work", r.date, r.custName || r.supplier || r.to, x[1] + " " + (r.no || ""), 0, function () { K.openRec(x[0] + "/" + r.id); }); }); });
      S.expenses.forEach(function (r) { put("work", r.date, r.to || r.cat, "Expense, " + r.cat, num(r.amount), function () { K.expenseSheet(r); }); });
      S.visits.forEach(function (r) { put(r.date > t ? "due" : "work", r.date, r.custName, "Visit, " + (r.kind || ""), 0, function () { K.visitSheet(r); }); });
      S.work.forEach(function (r) { var x = T.by[r.tool]; if (x && x.f && r.date && r.date <= t && !/^(suppliers|staff|places|branches|prices|boms|batches|payroll|notices|vehicles)$/.test(r.tool)) put("work", r.date, T.title(x, r), x.one + (r.no ? " " + r.no : ""), T.amount(x, r), function () { T.open(r); }); });
      K.coming().forEach(function (x) { if (x.date >= t) put("due", x.date, x.text.split(", ")[0], x.kind === "in" ? "Money comes in" : x.kind === "out" ? "Money goes out" : x.kind === "care" ? "Service" : "To do", 0, x.go); });
      return out;
    });
  }
  K.events9 = events; K.KIND9 = COL;
  K.openDay9 = function (d, v) { CV.day = d; CV.view = v || "month"; K.nav("calendar"); };
  K.pages9.calendar = function () {
    var t9 = T.by.calendar, root = h("div", { class: "stack" });
    function bar(e) { return h("button", { type: "button", class: "fbar " + e.kind, title: e.what + ", " + e.title, onclick: e.go }, h("span", null, h("b", null, e.title || e.what), h("small", null, e.what)), e.amount ? h("em", null, K.short(e.amount)) : null); }
    /* on a phone the day comes up from below, so nobody has to look for it on the next page */
    function peekDay(d, l) {
      if (!(K.small9 && K.small9()) || !l.length) return;
      K.openSheet(fmtDate(d) + (d === day() ? ", today" : ""), h("ul", { class: "flist dots9" }, l.map(function (e) { return h("li", { class: e.kind }, h("button", { type: "button", onclick: function () { K.closeSheet(e.go); } }, h("span", { class: "grow" }, h("b", null, e.title || e.what), h("small", null, e.what)), e.amount ? h("b", { class: "num" }, money(e.amount)) : null)); })), { guard: false });
    }
    function draw() {
      var t = day(); if (!CV.day) CV.day = t; if (!CV.view) CV.view = innerWidth < 760 ? "month" : "week";
      var from = K.addDays(parse(CV.day), -mon(CV.day)), all = events().filter(function (e) { return !CV.off[e.kind]; }), by = {}, ym = CV.day.slice(0, 7), pick = function (d) { return function () { CV.day = d; draw(); }; };
      all.forEach(function (e) { (by[e.date] = by[e.date] || []).push(e); });
      var go = function (n) { return function () { CV.day = CV.view === "week" ? iso(K.addDays(parse(CV.day), 7 * n)) : iso(K.addMonths(parse(ym + "-01"), n)); draw(); }; }, days = [0, 1, 2, 3, 4, 5, 6].map(function (n) { return iso(K.addDays(from, n)); }), body;
      if (CV.view === "week") {
        var at = days.indexOf(t), nw = K.now();
        body = h("div", { class: "fscroll" }, h("div", { class: "fweek" }, h("div", { class: "fheads" }, days.map(function (d, i) { return h("button", { type: "button", "aria-pressed": String(d === CV.day), class: d === t ? "today" : "", onclick: pick(d) }, h("small", null, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]), fmtDate(d)); })), h("div", { class: "fcols" }, at >= 0 ? h("div", { class: "nowline", style: "left:" + ((at + (nw.getHours() + nw.getMinutes() / 60) / 24) / 7 * 100).toFixed(2) + "%" }, h("span", null, "Now")) : null, days.map(function (d) { var l = by[d] || []; return h("div", null, l.slice(0, 8).map(bar), l.length > 8 ? h("button", { class: "fmore", type: "button", onclick: pick(d) }, l.length - 8 + " more") : null); }))));
      } else {
        var n = new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate(), cells = TW.map(function (x) { return h("u", null, x); }); for (var i = 0; i < mon(ym + "-01"); i++) cells.push(h("span"));
        for (var j = 1; j <= n; j++) (function (d) { var l = by[d] || [], k = {}; l.forEach(function (e) { k[e.kind] = 1; }); cells.push(h("button", { type: "button", class: d === t ? "now" : "", "aria-pressed": String(d === CV.day), "aria-label": fmtDate(d) + ", " + plural(l.length, "entry", "entries"), onclick: function () { pick(d)(); peekDay(d, l); } }, +d.slice(8), COL.filter(function (c) { return k[c[0]]; }).map(function (c) { return h("i", { class: c[0] }); }))); })(ym + "-" + two(j));
        body = h("div", { class: "fmon" }, cells);
      }
      var mine = by[CV.day] || [], steps = Y.changes(3000).filter(function (x) { return iso(new Date(x.t)) === CV.day; });
      K.fill(root, h("section", { class: "flow9" }, h("header", null, h("h2", null, CV.view === "week" ? fmtDate(days[0]) + " to " + fmtDate(days[6]) : K.monL(ym)), h("div", { class: "fnav" }, h("button", { type: "button", "aria-label": "Earlier", onclick: go(-1) }, ic("arrow-left")), h("button", { type: "button", onclick: pick(t) }, "Today"), h("button", { type: "button", "aria-label": "Later", onclick: go(1) }, ic("arrow-right"))), h("div", { class: "fnav" }, [["week", "Week"], ["month", "Month"]].map(function (v) { return h("button", { type: "button", "aria-pressed": String(CV.view === v[0]), onclick: function () { CV.view = v[0]; draw(); } }, v[1]); }))), h("div", { class: "fkeys" }, COL.map(function (c) { return h("button", { type: "button", class: c[0], "aria-pressed": String(!CV.off[c[0]]), onclick: function () { CV.off[c[0]] = !CV.off[c[0]]; draw(); } }, h("i"), c[1]); })), body),
        h("div", { class: "cols9" }, K.card9(fmtDate(CV.day) + (CV.day === t ? ", today" : ""), "calendar", mine.length ? h("ul", { class: "flist dots9" }, mine.map(function (e) { return h("li", { class: e.kind }, h("button", { type: "button", onclick: e.go }, h("span", { class: "grow" }, h("b", null, e.title || e.what), h("small", null, e.what)), e.amount ? h("b", { class: "num" }, money(e.amount)) : null)); })) : h("p", { class: "note" }, "Nothing on this day.")), K.card9("Who did what", "history", steps.length ? h("ul", { class: "flist" }, steps.slice(0, 12).map(function (x) { var c = x.path.split("/"); return h("li", null, h("button", { type: "button", onclick: function () { K.openRec(x.path); } }, h("span", { class: "grow" }, h("b", null, x.a === "delete" && x.f && x.f[0] ? x.f[0] + ", deleted" : K.label9(c[0], K.byId(S[c[0]] || [], c[1]) || {})), h("small", null, K.nameOf(x.b) + ", " + K.when9(x.t))))); })) : h("p", { class: "note" }, CV.day > t ? "This day has not come yet." : "No change was written down on this day."))));
    }
    return { title: function () { return t9.name; }, sub: function () { return t9.hint; }, el: root, refresh: draw };
  };
});

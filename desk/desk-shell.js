/* ==========================================================
   DESK SHELL, new in version 9
   What stands round every page, and the home page.

   PARTS
   1  How often each person uses a tool
   2  Top bar: Create, search, bell, who is online, dark mode, account, round menu
   3  The bar at the bottom, and what rises from it
   4  Create
   5  Home: the dashboard, news, two widgets, the two widgets with the most used tools, the lists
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
  K.often9 = function (n) {
    var p = points(), l = Object.keys(p).sort(function (a, b) { return p[b][0] - p[a][0]; });
    return T.shown(l.concat(FIRST.filter(function (x) { return l.indexOf(x) < 0; }))).slice(0, n);
  };

  /* ---------- 2. TOP BAR ---------- */
  K.openTool = function (id) { var t = T.by[id]; shut(); if (t.go) { K.use9(id); return t.go(); } K.nav(t.view || id); };
  /* the tool a page belongs to */
  var here = (K.toolOf = function (v) { return T.by[v] ? v : (T.list.filter(function (t) { return t.view === v; })[0] || { id: v }).id; });
  function dark() { return document.documentElement.getAttribute("data-mode") === "dark"; }
  function setMode(on) { if (on) document.documentElement.setAttribute("data-mode", "dark"); else document.documentElement.removeAttribute("data-mode"); try { localStorage.setItem("jfmode", on ? "dark" : ""); } catch (e) {} }
  var MENU = [["home", "Home", "house"], ["about", "About", "building"], ["calendar", "Calendar", "calendar"], ["reports", "Reports", "layout-dashboard"], ["team", "Team", "users"], ["history", "History", "history"], ["files", "Files", "folder-open"], ["choose", "Tools", "layout-grid"], ["settings", "Settings", "settings"]];
  var menuEl, catcher, popEl, popPart = "";
  K.mountTop = function (ttl, cloud, bell, acct) {
    var knob = h("span"), mode = h("button", { class: "mode", type: "button", role: "switch", "aria-label": "Dark mode", title: "Dark mode", onclick: function () { setMode(!dark()); paint(); } }, knob);
    function paint() { knob.replaceChildren(ic(dark() ? "moon" : "sun")); mode.setAttribute("aria-checked", String(dark())); }
    paint();
    menuEl = h("nav", { id: "menu9", hidden: true, "aria-label": "Pages" });
    var mb = h("button", { type: "button", id: "menuBtn", "aria-label": "Menu", title: "Menu", "aria-expanded": "false", onclick: function () { menu(menuEl.hidden); } }, ic("menu"));
    $("#topbar").replaceChildren(btn("Create", "plus", K.createMenu, "primary create"), ttl, h("div", { class: "tacts" }, cloud, K.iconBtn("search", "Search", K.searchSheet), bell, K.onButton(), mode, acct, h("div", { class: "corner9" }, mb, menuEl)));
    K.paintOn();
  };
  function menu(open) {
    pop("");
    menuEl.hidden = !open;
    var b = $("#menuBtn"); b.setAttribute("aria-expanded", String(open)); b.replaceChildren(ic(open ? "x" : "menu")); b.setAttribute("aria-label", open ? "Close the menu" : "Menu");
    if (open) { var now = here(K.current()); menuEl.replaceChildren.apply(menuEl, MENU.map(function (m) { return h("button", { type: "button", "aria-current": m[0] === now ? "page" : null, onclick: function () { shut(); K.nav(m[0]); } }, ic(m[2]), m[1]); })); }
    veil(open);
  }
  function veil(on) { if (catcher) { catcher.remove(); catcher = null; } if (on) { catcher = h("div", { id: "catch9", onclick: shut }); document.body.append(catcher); } }
  function shut() { if (menuEl && !menuEl.hidden) menu(false); if (popPart) pop(""); veil(false); }
  K.shut9 = shut;

  /* ---------- 3. THE BAR AT THE BOTTOM ---------- */
  var DOCK = [["Sales", "trending-up"], ["Buying", "shopping-cart"], ["Home", "house"], ["Stock", "boxes"], ["Money", "indian-rupee"], ["All", "layout-grid"]], KEYS = "123456789abcdefghijklmnopqrstuvwxyz";
  K.mountDock = function () {
    $("#tabs").replaceChildren.apply($("#tabs"), DOCK.map(function (d) { return h("button", { type: "button", id: "dock-" + d[0], class: d[0] === "All" ? "apart" : "", "aria-expanded": d[0] === "Home" ? null : "false", onclick: function () { if (d[0] === "Home") { shut(); K.nav("home"); } else pop(popPart === d[0] ? "" : d[0]); } }, ic(d[1]), h("span", null, d[0] === "All" ? "All tools" : d[0])); }));
    paintDock();
  };
  function partOf(id) { return id === "home" ? "Home" : ["Sales", "Buying", "Stock", "Money"].filter(function (p) { return T.ids(p).indexOf(id) >= 0; })[0] || ""; }
  function paintDock() { var p = partOf(here(K.current())); DOCK.forEach(function (d) { var b = $("#dock-" + d[0]); if (!b) return; if (d[0] === p) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); }); }
  K.paintDock = paintDock;
  function link(id, key) { var t = T.by[id], n = t.n && t.n(); return h("button", { type: "button", "data-key": key || null, "aria-current": here(K.current()) === id ? "page" : null, onclick: function () { K.openTool(id); } }, ic(t.icon), h("span", null, t.name), key ? h("kbd", null, key) : null); }
  function pop(part) {
    if (popEl) { popEl.remove(); popEl = null; }
    DOCK.forEach(function (d) { var b = $("#dock-" + d[0]); if (b && d[0] !== "Home") b.setAttribute("aria-expanded", String(d[0] === part)); });
    popPart = part;
    if (!part) { veil(false); return; }
    if (menuEl && !menuEl.hidden) menu(false);
    popPart = part;
    var inn, b = $("#dock-" + part);
    if (part === "All") {
      var q = h("input", { type: "search", id: "pop-q", placeholder: "Find a tool", "aria-label": "Find a tool" }), list = h("div"), draw = function () {
        var s = q.value.trim().toLowerCase();
        list.replaceChildren.apply(list, s ? T.shown(T.list.map(function (t) { return t.id; })).filter(function (id) { var t = T.by[id]; return (t.name + " " + t.one + " " + t.hint).toLowerCase().indexOf(s) >= 0; }).map(function (id) { return link(id); }) : T.groups.map(function (g) { var ids = T.shown(g.ids); return ids.length ? h("details", { open: ids.indexOf(here(K.current())) >= 0 }, h("summary", null, ic(g.icon), h("span", null, g.title), h("small", null, ids.length)), h("div", null, ids.map(function (id) { return link(id); }))) : null; }).filter(Boolean));
      };
      q.addEventListener("input", draw); draw(); inn = h("div", null, q, list);
    } else { var ids = T.shown(T.ids(part)), two = ids.length > 8; inn = h("div", null, h("div", { class: two ? "two" : "" }, ids.map(function (id, n) { return link(id, KEYS[n]); }))); }
    popEl = h("div", { id: "pop9", class: part === "All" ? "all" : inn.querySelector(".two") ? "big" : "", role: "group", "aria-label": part === "All" ? "All tools" : part }, inn);
    veil(true); document.body.append(popEl);
    var dock = $("#tabs").getBoundingClientRect(), r = b.getBoundingClientRect(), w = popEl.offsetWidth, mid = r.left + r.width / 2, left = Math.max(10, Math.min(innerWidth - w - 10, mid - w / 2));
    popEl.style.left = left + "px"; popEl.style.bottom = innerHeight - dock.top + 14 + "px"; popEl.style.maxHeight = dock.top - 28 + "px"; popEl.style.setProperty("--at", Math.max(22, Math.min(w - 22, mid - left)) + "px");
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) { var f = popEl.querySelector("input, button"); if (f) f.focus({ preventScroll: true }); }
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && (popPart || (menuEl && !menuEl.hidden))) { shut(); return; }
    if (popPart && popPart !== "All" && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && /^[a-z0-9]$/.test(e.key)) { var a = popEl.querySelector('[data-key="' + e.key + '"]'); if (a) { e.preventDefault(); a.click(); } }
  });
  window.addEventListener("resize", function () { if (popPart) shut(); });
  /* the list of all tools as a page of its own */
  K.pages9.all = function () { var root = h("div", { class: "stack" }); return { title: function () { return "All tools"; }, sub: function () { return T.list.length + " tools in " + T.groups.length + " groups"; }, el: root, refresh: function () { K.fill(root, T.groups.map(function (g) { return K.card9(g.title, g.icon, h("div", { class: "toolrow9" }, T.shown(g.ids).map(toolRow))); })); } }; };
  function toolRow(id) { var t = T.by[id]; return h("button", { type: "button", onclick: function () { K.openTool(id); } }, h("span", { class: "sq" }, ic(t.icon)), h("span", null, h("b", null, t.name), h("small", null, t.hint)), h("span")); }

  /* ---------- 4. CREATE ---------- */
  K.createMenu = function () {
    shut();
    var b = document.querySelector(".btn.create"); if (b) b.setAttribute("aria-expanded", "true");
    var first = ["quotes", "bills", "receipts", "counter", "purchases", "expenses", "proforma", "challans", "eway", "credits", "visits", "items", "customers", "leads", "warranty", "letters", "mail"], can = function (id) { var t = T.by[id]; return t.add || (t.f && !t.noNew) || id === "counter"; },
      rest = T.list.map(function (t) { return t.id; }).filter(function (id) { return first.indexOf(id) < 0 && can(id); }), tile = function (id) { var t = T.by[id]; return h("button", { type: "button", onclick: function () { K.use9(id); K.closeSheet(function () { K.newOf(id); }); } }, ic(t.icon), t.one); };
    var s = K.openSheet("Create", h("div", { class: "stack" }, h("div", { class: "make" }, T.shown(first).map(tile)), h("details", { class: "more-box" }, h("summary", null, "Everything else"), h("div", { class: "make", style: "padding-bottom:14px" }, T.shown(rest).map(tile)))), { guard: false, wide: true });
    s.onclose = function () { if (b) b.setAttribute("aria-expanded", "false"); };
  };
  K.newOf = function (id) { var t = T.by[id]; if (id === "counter") return K.nav("counter"); if (t.add) return t.add(); return T.form(id); };

  /* ---------- 5. HOME ---------- */
  /* real headlines, read at their source and saved on one day. They go away by themselves when they get old. Notices of the team stand before them. */
  var NEWS = { saved: "2026-12-30", days: 45, list: [
    ["Building rules", "The new national building standard, NBCS 2026, binds only where a state or city takes it into its own rules", "ANPC", "2026-12-05", "https://anpcpmc.com/nbcs-2026-state-adoption-status/"],
    ["E-way bills", "From 1 January, e-way bill numbers grow from 12 to 14 digits", "Kashmir Despatch", "2026-12-19", "https://kashmirdespatch.com/gst-from-1-january-2027-what-changes-for-businesses/"],
    ["Hospitals", "New Health Ministry guidelines ask hospitals for regular fire drills and audits", "Outlook India", "2026-05-05", "https://www.outlookindia.com/healthcare-spotlight/hospitals-told-to-step-up-fire-safety-as-govt-unveils-revised-2026-guidelines"]
  ] }, newsAt = 0, TW = "MTWTFSS".split("");
  function news() {
    var t = day(), l = W("notices").filter(function (n) { return !n.until || n.until >= t; }).sort(K.byDate).slice(0, 3).map(function (n) { return { t: n.name, h: n.name, s: n.text, d: n.date, note: n, u: /^https:\/\//.test(n.link || "") ? n.link : "" }; });
    if (K.diffDays(K.today(), parse(NEWS.saved)) <= NEWS.days) l = l.concat(NEWS.list.slice(0, 3 - Math.min(2, l.length)).map(function (x) { return { t: x[0], h: x[1], s: x[2], d: x[3], u: x[4] }; }));
    if (!l.length) return null;
    var box = h("section", { class: "news9", "aria-label": "News and notices" });
    function draw() {
      var x = l[newsAt % l.length], n = newsAt % l.length;
      box.replaceChildren(h("div", { class: "n-top" }, h("span", { class: "n-pic" }, ic(x.note ? "bell" : "scroll-text")), h("div", null, h("h2", null, x.h), x.u && !x.note ? h("a", { href: x.u, target: "_blank", rel: "noopener noreferrer" }, x.s + ", " + fmtDate(x.d)) : h("small", null, x.s)), x.u ? h("a", { class: "n-read", href: x.u, target: "_blank", rel: "noopener noreferrer", "aria-label": "Read this at " + x.s }, "Read", ic("arrow-up-right")) : h("button", { class: "n-read", type: "button", onclick: function () { T.open(x.note); } }, "Open")),
        l.length > 1 ? h("div", { class: "n-steps" }, l.map(function (y, i) { return h("button", { type: "button", "aria-pressed": String(i === n), class: i <= n ? "on" : "", onclick: function () { newsAt = i; draw(); } }, h("i"), h("b", null, y.t), h("span", null, y.note ? "Notice" : fmtDate(y.d))); })) : "",
        h("div", { class: "n-foot" }, h("span", null, l.some(function (y) { return !y.note; }) ? "Headlines saved on " + fmtDate(NEWS.saved) : ""), K.isAdmin() ? h("button", { type: "button", onclick: function () { T.form("notices"); } }, "Add a notice") : h("span")));
    }
    draw(); return box;
  }
  /* everything with a date: what the desk watches, the follow-ups, the new tools */
  K.coming = function () {
    return K.once("coming9", function () {
      var out = T.dates().concat(K.careList().filter(function (x) { return T.dates().indexOf(x) < 0; })), t = day();
      K.followUps().forEach(function (x) { if (x.k !== "amc" && x.k !== "warranties") out.push({ kind: "work", date: iso(K.addDays(K.today(), x.d)), text: x.t + ", " + x.sub, go: x.go }); });
      K.pendingBills().forEach(function (x) { out.push({ kind: "in", date: iso(K.addDays(parse(x.i.date || t), 30)), text: (x.i.custName || "Customer") + ", " + money(x.p.left), go: function () { K.docMore(x.i); } }); });
      K.toPay().forEach(function (x) { out.push({ kind: "out", date: iso(K.addDays(parse(x.p.date || t), 30)), text: "Pay " + (x.p.supplier || "supplier") + ", " + money(x.i.left), go: function () { K.purchaseSheet(x.p); } }); });
      return out.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    });
  };
  function two(n) { return ("0" + n).slice(-2); }
  function mon(d) { return (parse(d).getDay() + 6) % 7; }
  function dates(list, none, all) { if (!list.length) return h("p", { class: "w-none" }, none); return [h("ul", { class: "w-list" }, list.slice(0, 3).map(function (x) { var n = T.until(x.date); return h("li", null, h("button", { type: "button", onclick: x.go }, h("b", { class: n < 0 ? "late" : "" }, K.rel(n)), h("span", null, x.text))); })), list.length > 3 && all ? h("button", { class: "w-all", type: "button", onclick: function () { K.nav(all); } }, "See all " + list.length) : null]; }
  var KIND = [["calendar", "Calendar", "calendar"], ["clock", "Clock", "alarm-clock"], ["due", "Due dates", "banknote"], ["care", "Service due", "wrench"]], clockT = 0;
  function clock() {
    var t = K.now(), hh = t.getHours(), mm = t.getMinutes(), NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), g = ""; s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 12; i++) g += '<path d="M50 ' + (i % 3 ? 7 : 6) + "v" + (i % 3 ? 4 : 8) + '" transform="rotate(' + i * 30 + ' 50 50)"/>';
    s.innerHTML = '<circle cx="50" cy="50" r="48"/>' + g + '<path class="hand" d="M50 53V27" transform="rotate(' + (hh * 30 + mm / 2) + ' 50 50)"/><path class="hand thin" d="M50 55V15" transform="rotate(' + mm * 6 + ' 50 50)"/><circle class="pin" cx="50" cy="50" r="3.4"/>';
    var box = h("div", { class: "w-clock" }, s, h("div", null, h("b", null, (hh % 12 || 12) + ":" + two(mm), h("small", null, hh < 12 ? "AM" : "PM")), h("span", null, ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][t.getDay()] + ", " + fmtDate(iso(t)))));
    clearTimeout(clockT); clockT = setTimeout(function () { if (box.isConnected && !document.hidden) box.replaceWith(clock()); }, (60 - t.getSeconds()) * 1000 + 50);
    return box;
  }
  var BODY = {
    calendar: function () {
      var t = day(), ym = t.slice(0, 7), first = ym + "-01", n = new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate(), has = {}, cell = function (d) { return h("i", { class: d === t ? "now" : has[d] ? "has" : "" }, +d.slice(8)); }, names = function () { return TW.map(function (x) { return h("u", null, x); }); }, m = [], w = [], i;
      events().forEach(function (e) { has[e.date] = 1; });
      for (i = 0; i < mon(first); i++) m.push(h("i")); for (i = 1; i <= n; i++) m.push(cell(ym + "-" + two(i))); for (i = 0; i < 7; i++) w.push(cell(iso(K.addDays(parse(t), i - mon(t)))));
      return h("div", { class: "w-pair" }, h("button", { class: "w-cal", type: "button", "aria-label": "Open the calendar", onclick: function () { K.nav("calendar"); } }, h("b", null, K.monL(ym)), h("span", { class: "w-days w-month" }, names(), m), h("span", { class: "w-days w-week" }, names(), w)), h("div", { class: "w-next" }, dates(K.coming().filter(function (x) { return x.date >= t; }), "Nothing comes up.")));
    },
    clock: clock, due: function () { return dates(K.coming().filter(function (x) { return x.kind === "in" || x.kind === "out"; }), "No payment is due.", "collect"); }, care: function () { return dates(K.careList(), "No service is due. Dates come from AMC, warranties, equipment and vehicles.", "servicedue"); }
  };
  function widgets() {
    var w = K.myself().widgets || JSON.parse(Y.pref("wid9") || "null") || ["calendar", "care"];
    return h("div", { class: "wids" }, [0, 1].map(function (n) {
      var k = KIND.filter(function (x) { return x[0] === w[n]; })[0] || KIND[n];
      return h("section", { class: "wid" + (/due|care/.test(k[0]) ? " w-three" : "") }, h("header", null, h("h2", null, ic(k[2]), h("span", null, k[1])), h("button", { type: "button", "aria-label": "Change this widget, now " + k[1], onclick: function () {
        K.openSheet("Choose a widget", h("div", { class: "make" }, KIND.map(function (x) { return h("button", { type: "button", "aria-pressed": String(x[0] === k[0]), onclick: function () { var v = w.slice(); v[n] = x[0]; Y.pref("wid9", JSON.stringify(v)); K.saveMe({ widgets: v }); K.closeSheet(function () { K.refresh(); }); } }, ic(x[2]), x[1]); })), { guard: false });
      } }, ic("ellipsis"))), BODY[k[0]]());
    }));
  }
  /* two more widgets, right below: the tools this person uses most. The first four, then the next four. */
  function often() {
    var l = K.often9(8), mk = function (title, icon, ids) { return h("section", { class: "wid t" }, h("header", null, h("h2", null, ic(icon), h("span", null, title))), h("div", { class: "w-tools" }, ids.map(function (id) { var t = T.by[id]; return h("button", { type: "button", onclick: function () { K.openTool(id); } }, ic(t.icon), t.name); }))); };
    return h("div", { class: "wids", id: "often9" }, mk("Used most", "sparkles", l.slice(0, 4)), mk("Also used often", "layout-grid", l.slice(4, 8)));
  }
  K.homeView9 = function () {
    var root = h("div", { class: "home9" });
    function draw() {
      var ym = K.thisMonth(), F = K.flow(), pr = K.profitData().month(ym), p = T.purse(), open = K.pendingBills(), all = 0, late = 0, billed = 0, left = 0, t = day();
      open.forEach(function (x) { all = r2(all + x.p.left); if (x.age > 30) late = r2(late + x.p.left); });
      S.invoices.forEach(function (i) { if (K.isBill(i) && (i.date || "").slice(0, 7) === ym) { var y = K.payInfo(i); billed = r2(billed + y.g); left = r2(left + y.left); } });
      var months = [-2, -1, 0].map(function (n) { var m = K.addM(ym, n); return [K.monS(m), K.profitData().month(m).sales]; }), tile = function (v, icon, name, go) { return h("button", { type: "button", onclick: function () { K.nav(go); } }, h("b", null, v), h("span", null, ic(icon), name)); };
      var todo = K.coming().filter(function (x) { return x.kind === "work" && x.date <= T.plus(3); }).slice(0, 6), wait = T.waiting(), low = K.stockData().low, un = S.invoices.filter(function (i) { return i.ask && i.ask.length; }), bad = T.checks().filter(function (c) { return !c.ok && /twice/.test(c.t); });
      K.fill(root,
        h("section", { class: "dash9" }, h("div", null, h("p", null, ic("trending-up"), "Sales in " + K.monS(ym) + ", before GST"), h("div", { class: "big9" }, money(pr.sales - pr.credit)), h("div", { class: "quick9" }, T.shown(["bills", "quotes", "receipts", "expenses", "counter", "purchases"]).slice(0, 4).map(function (id) { return h("button", { type: "button", onclick: function () { K.use9(id); K.newOf(id); } }, ic(T.by[id].icon), h("span", null, T.by[id].one)); })),
          billed ? h("div", { class: "meter9" }, h("span", null, money(billed - left) + " paid"), h("span", null, "of " + money(billed) + " billed in " + K.monS(ym)), h("i", null, h("b", { style: "width:" + ((billed - left) / billed * 100).toFixed(1) + "%" }))) : null,
          h("div", { class: "tiles9" }, tile(money(F.get(ym)), "banknote", "Received", "cash"), tile(pr.known ? money(pr.profit) : "Not known", "coins", "Profit", "profit"), W("moves").some(function (r) { return /start/.test(r.kind); }) ? tile(money(p.bank + p.cash), "landmark", "Balance", "books") : tile(money(all), "alarm-clock", "To collect", "collect"))),
          h("div", { class: "months9" }, h("p", null, ic("layers"), "Last three months"), K.bars9(months))),
        news(), widgets(), often(),
        h("div", { class: "board9" },
          h("div", null, h("div", { class: "o1" }, K.card9("Money to collect", "alarm-clock", [h("p", { class: "note" }, all ? money(all) + " is open" + (late ? ", " + money(late) + " of it for more than 30 days." : ".") : "Everything is paid."), open.length ? h("ul", { class: "flist" }, open.slice(0, 4).map(function (x) { return h("li", null, h("button", { type: "button", onclick: function () { K.docMore(x.i); } }, h("span", { class: "grow" }, h("b", null, x.i.custName || "Customer"), h("small", null, x.i.no)), h("span", { class: "lineend" }, h("b", { class: "num" }, money(x.p.left)), h("small", { class: x.age > 30 ? "minus" : "" }, plural(x.age, "day"))))); })) : null, open.length > 4 ? h("div", null, btn("See all " + open.length, "alarm-clock", function () { K.nav("collect"); }, "small")) : null])),
            h("div", { class: "o4" }, K.card9("Changed last", "history", (function () { var l = Y.changes(5); return l.length ? h("ul", { class: "flist" }, l.map(function (x) { var c = x.path.split("/"), n = x.a === "delete" && x.f && x.f[0] ? x.f[0] : K.label9(c[0], K.byId(S[c[0]] || [], c[1]) || {}); return h("li", null, h("button", { type: "button", onclick: function () { K.openRec(x.path); } }, h("span", { class: "grow" }, h("b", null, n), h("small", null, K.nameOf(x.b) + ", " + K.when9(x.t) + (x.a === "delete" ? ", deleted" : x.a === "add" ? ", new" : ""))))); })) : h("p", { class: "note" }, "From now on every change shows here with a name."); })())),
            h("div", { class: "o5" }, btn("More numbers", "layout-dashboard", function () { K.nav("overview"); }, "small"))),
          h("div", null, h("div", { class: "o2" }, K.card9("Do next", "clipboard-check", (function () {
            var l = bad.map(function (c) { return K.lineBtn("circle-alert", c.t.replace(/^No /, "A ").replace(" is used twice", " is used twice"), c.s, null, c.go); }).concat(un.slice(0, 3).map(function (i) { return K.lineBtn("eye", "Check " + K.label9("invoices", i), "Read from an old paper, " + plural(i.ask.length, "mark"), null, function () { K.invoiceSheet(i); }); }), todo.map(function (x) { return h("li", null, h("button", { type: "button", onclick: x.go }, h("span", { class: "grow" }, h("b", null, x.text.split(", ")[0]), x.text.indexOf(", ") > 0 ? h("small", null, x.text.split(", ").slice(1).join(", ")) : null), K.pill(K.rel(T.until(x.date)), T.until(x.date) < 0 ? "bad" : "warn"))); }));
            if (wait.length) l.push(K.lineBtn("stamp", plural(wait.length, "request waits", "requests wait") + " for your yes", wait.slice(0, 2).map(function (w) { return w.kind + ": " + T.title(w.t, w.r); }).join(", "), null, function () { K.nav("approvals"); }));
            if (low.length) l.push(K.lineBtn("boxes", "Order more " + low[0].i.name, K.qtyT(low[0].qty) + " left" + (low.length > 1 ? ", and " + plural(low.length - 1, "more item") : ""), null, function () { K.nav("stock"); }));
            return l.length ? h("ul", { class: "flist" }, l) : h("p", { class: "note" }, "Nothing waits today.");
          })())),
            h("div", { class: "only-small9 o3" }, K.card9("Sales, last three months", "trending-up", K.bars9(months))))));
    }
    return { title: function () { return K.tcase(K.biz().name); }, sub: function () { return K.longDate(day()) + (Y.guest ? ", guest login with sample records" : ""); }, el: root, refresh: draw };
  };

  /* ---------- 6. THE WORK CALENDAR ----------
     Invoices are blue, quotations red, billing (counter sales and money received) green, other work grey, what comes up has only a line. */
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
  K.pages9.calendar = function () {
    var t9 = T.by.calendar, root = h("div", { class: "stack" });
    function bar(e) { return h("button", { type: "button", class: "fbar " + e.kind, title: e.what + ", " + e.title, onclick: e.go }, h("span", null, h("b", null, e.title || e.what), h("small", null, e.what)), e.amount ? h("em", null, K.short(e.amount)) : null); }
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
        for (var j = 1; j <= n; j++) (function (d) { var l = by[d] || [], k = {}; l.forEach(function (e) { k[e.kind] = 1; }); cells.push(h("button", { type: "button", class: d === t ? "now" : "", "aria-pressed": String(d === CV.day), "aria-label": fmtDate(d) + ", " + plural(l.length, "entry", "entries"), onclick: pick(d) }, +d.slice(8), COL.filter(function (c) { return k[c[0]]; }).map(function (c) { return h("i", { class: c[0] }); }))); })(ym + "-" + two(j));
        body = h("div", { class: "fmon" }, cells);
      }
      var mine = by[CV.day] || [], steps = Y.changes(3000).filter(function (x) { return iso(new Date(x.t)) === CV.day; });
      K.fill(root, h("section", { class: "flow9" }, h("header", null, h("h2", null, CV.view === "week" ? fmtDate(days[0]) + " to " + fmtDate(days[6]) : K.monL(ym)), h("div", { class: "fnav" }, h("button", { type: "button", "aria-label": "Earlier", onclick: go(-1) }, ic("arrow-left")), h("button", { type: "button", onclick: pick(t) }, "Today"), h("button", { type: "button", "aria-label": "Later", onclick: go(1) }, ic("arrow-right"))), h("div", { class: "fnav" }, [["week", "Week"], ["month", "Month"]].map(function (v) { return h("button", { type: "button", "aria-pressed": String(CV.view === v[0]), onclick: function () { CV.view = v[0]; draw(); } }, v[1]); }))), h("div", { class: "fkeys" }, COL.map(function (c) { return h("button", { type: "button", class: c[0], "aria-pressed": String(!CV.off[c[0]]), onclick: function () { CV.off[c[0]] = !CV.off[c[0]]; draw(); } }, h("i"), c[1]); })), body),
        h("div", { class: "cols9" }, K.card9(fmtDate(CV.day) + (CV.day === t ? ", today" : ""), "calendar", mine.length ? h("ul", { class: "flist dots9" }, mine.map(function (e) { return h("li", { class: e.kind }, h("button", { type: "button", onclick: e.go }, h("span", { class: "grow" }, h("b", null, e.title || e.what), h("small", null, e.what)), e.amount ? h("b", { class: "num" }, money(e.amount)) : null)); })) : h("p", { class: "note" }, "Nothing on this day.")), K.card9("Who did what", "history", steps.length ? h("ul", { class: "flist" }, steps.slice(0, 12).map(function (x) { var c = x.path.split("/"); return h("li", null, h("button", { type: "button", onclick: function () { K.openRec(x.path); } }, h("span", { class: "grow" }, h("b", null, x.a === "delete" && x.f && x.f[0] ? x.f[0] + ", deleted" : K.label9(c[0], K.byId(S[c[0]] || [], c[1]) || {})), h("small", null, K.nameOf(x.b) + ", " + K.when9(x.t))))); })) : h("p", { class: "note" }, CV.day > t ? "This day has not come yet." : "No change was written down on this day."))));
    }
    return { title: function () { return t9.name; }, sub: function () { return t9.hint; }, el: root, refresh: draw };
  };
});

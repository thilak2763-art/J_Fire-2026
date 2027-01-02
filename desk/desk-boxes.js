/* ==========================================================
   THE BOXES OF HOME, new in version 1.11
   Everybody can change their own Home: add a box, take one out, pull it to another place, and give it another shape.
   A phone and a computer keep an arrangement of their own, because they start with different ones.

   An arrangement is a list of names, such as ["collect", "months:l"]. The letter behind the name is the shape. Without a letter the box has its usual shape. Pulling the corner of a box gives it any other size: that stands behind the shape, such as "months:w@2x6".
   As long as a Home looks like the first one, it stays on one screen. Otherwise the boxes stand in a grid, and the page scrolls down.

   PARTS
   1  Drawings: line, pairs of columns, ring
   2  News that comes in by itself
   3  The boxes
   4  The joke
   5  What each person chose
   6  Drawing Home
   7  Changing Home: buttons, pulling, the list of boxes
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var P = K.home11, WID = P.WID, MORE = P.MORE, S = K.S, h = K.h, ic = K.ic, num = K.num, r2 = K.r2, money = K.money, iso = K.iso, parse = K.parse, fmtDate = K.fmtDate, T = K.T9, W = T.rows, Y = window.JF_SYNC, day = T.day, plural = T.plural, X = {};
  function nav(v) { return function () { K.nav(v); }; }
  function some(v) { return money(v).length > 10 ? K.short(v) : money(v); }
  function ago(n) { return iso(K.addDays(K.today(), -n)); }

  /* ---------- 1. DRAWINGS ---------- */
  var NS = "http://www.w3.org/2000/svg", TONES = ["#338ced", "#e76624", "#00a888", "#d28e05", "#8b8b94"];
  function svg(html, cls, stretch) { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("aria-hidden", "true"); if (cls) s.setAttribute("class", cls); if (stretch) s.setAttribute("preserveAspectRatio", "none"); s.innerHTML = html; return s; }
  function none(t) { return h("p", { class: "no11" }, t); }
  /* one line, a dot at its end. p: [{ name, n }] */
  function line(p, empty) {
    var v = p.map(function (q) { return q.n; }), top = Math.max.apply(0, v.concat([0])), low = Math.min.apply(0, v.concat([0])), span = top - low || 1; if (!top && !low) return none(empty);
    var y = function (n) { return 6 + (1 - (n - low) / span) * 88; }, d = p.map(function (q, i) { return (i ? "L" : "M") + (i / (p.length - 1) * 100).toFixed(2) + " " + y(q.n).toFixed(2); }).join("");
    return h("div", { class: "li11" }, h("div", { class: "pl11" }, svg('<path class="ar" d="' + d + "V" + y(low).toFixed(2) + 'H0Z"/><path class="ze" d="M0 ' + y(Math.max(low, 0)).toFixed(2) + 'H100"/><path class="st" d="' + d + '"/>', "", true), h("i", { style: "top:" + y(p[p.length - 1].n).toFixed(1) + "%" }), h("div", null, p.map(function (q) { return h("u", { title: q.name + ": " + some(q.n) }); }))), h("div", { class: "en11" }, h("span", null, p[0].name), h("span", null, p[p.length - 1].name)));
  }
  /* columns. two: a light and a red one for each month */
  function cols(p, empty, two) {
    var top = Math.max.apply(0, p.map(function (q) { return Math.max(q.a, q.b || 0); }).concat([0])); if (!top) return none(empty);
    var bar = function (n, c) { return h("i", { class: c || null, style: "height:" + Math.max(0, n / top * 100).toFixed(1) + "%" }); };
    return h("div", { class: "co11" }, two ? h("div", { class: "ke11" }, h("span", null, h("i"), two[0]), h("span", null, h("i", { class: "b" }), two[1])) : null, h("div", { class: "cs11" }, p.map(function (q, i) { return h("div", { title: q.name + ": " + (two ? two[0] + " " + some(q.a) + ", " + two[1] + " " + some(q.b) : some(q.a)) }, two ? null : h("b", null, q.a ? K.short(q.a) : ""), h("p", null, bar(q.a, two ? null : i === p.length - 1 ? "b one" : "one"), two ? bar(q.b, "b") : null), h("span", null, q.name)); })));
  }
  function arcs(l) {
    var round = 2 * Math.PI * 40, at = 0, all = l.reduce(function (n, p) { return n + p.n; }, 0) || 1, many = l.filter(function (p) { return p.n > 0; }).length;
    return l.map(function (p, i) { var len = p.n / all * round, o = p.n > 0 ? '<circle cx="50" cy="50" r="40" stroke="' + (p.c || TONES[Math.min(i, 4)]) + '" stroke-dasharray="' + Math.max(0.6, len - (many > 1 ? 3 : 0)).toFixed(2) + " " + round.toFixed(2) + '" stroke-dashoffset="' + (-at).toFixed(2) + '"/>' : ""; at += len; return o; }).join("");
  }
  /* a ring in parts, with their names. l: [{ name, n, v, c }] */
  function parts(l, big, sub, empty) {
    if (!l.some(function (p) { return p.n > 0; })) return none(empty);
    return h("div", { class: "pa11" }, h("div", { class: "ri11" }, svg(arcs(l)), h("p", null, h("b", null, big), h("span", null, sub))), h("ul", null, l.map(function (p, i) { return h("li", null, h("i", { style: "background:" + (p.c || TONES[Math.min(i, 4)]) }), h("span", null, p.name), h("b", null, p.v == null ? String(p.n) : p.v)); })));
  }
  function ring(part, big, sub) { var c = 2 * Math.PI * 40, p = Math.max(0, Math.min(1, part)); return h("div", { class: "on11" }, h("div", { class: "ri11" }, svg('<circle class="re" cx="50" cy="50" r="40"/><circle class="fu" cx="50" cy="50" r="40" stroke-linecap="round" stroke-dasharray="' + (p * c).toFixed(1) + " " + c.toFixed(1) + '"/>'), h("p", null, h("b", null, big))), h("span", null, sub)); }

  /* ---------- 2. NEWS THAT COMES IN BY ITSELF ----------
     The page asks its own website, /api/news. That part reads the headlines of Indian newspapers from the GDELT Project, once an hour for everybody. Nothing typed here goes out. GDELT asks to be named with a link, so the box does that.
     Without that part, or without a signal, the saved headlines show, with their day. Nothing is asked before somebody puts a news box on Home. */
  var HOUR = 36e5, live = null, asking = false, off = 0, SAVED = {
    general: [["Shreyas Iyer will lead India in three one-day matches against Zimbabwe from 3 January", "Deccan Herald", "2026-12-23", "https://deccanherald.com/sports/cricket/india-vs-zimbabweshreyas-iyer-named-captain-for-three-match-odi-series-4264637"], ["Skyroot became the first private Indian company to reach orbit from Indian soil this year", "Local Samosa", "2026-12-07", "https://www.localsamosa.com/year-round-up-2026/india-scientific-feats-in-2026-12865165"], ["The Darjeeling Himalayan Railway planned its Ghum winter festival for 28 November to 6 December", "The Travel and Tourism Times", "2026-11-03", "https://thetravelandtourismtimes.com/railway-darjeeling-himalayan-railway-dhr-announces-ghum-winter-festival-2026-a-celebration-of-heritage-culture-and-innovation/"]],
    fire: P.news.list.filter(function (x) { return x[0] !== "E-way bills"; }).map(function (x) { return x.slice(1); }).concat([["West Bengal's fire service widened its safety audits from malls to hospitals", "Medical Buyer", "2026-10-05", "https://medicalbuyer.co.in/wb-expands-fire-safety-audit-drive-to-hospitals/"]])
  };
  function clean(l) { return (Array.isArray(l) ? l : []).filter(function (x) { return x && typeof x.title === "string" && /^https:\/\/[^\s"'<>]+$/.test(x.url) && Date.now() - Date.parse(x.seen) < 48 * HOUR; }).slice(0, 10).map(function (x) { return { t: x.title.slice(0, 180), s: String(x.from || "").slice(0, 60), u: x.url, w: K.when9(Date.parse(x.seen)) }; }); }
  function ask() {
    if (asking || Date.now() < off || navigator.onLine === false || !/^https:$/.test(location.protocol)) return;
    asking = true; off = Date.now() + HOUR;
    fetch("/api/news").then(function (r) { if (!r.ok || !/json/.test(r.headers.get("content-type") || "")) throw 0; return r.json(); }).then(function (j) { live = j.fields || {}; if (K.current() === "home" && !editing && !document.querySelector(".panel") && !/TEXTAREA/.test((document.activeElement || {}).tagName)) K.refresh(); }).catch(function () { off = Date.now() + HOUR / 4; }).then(function () { asking = false; });
  }
  function headlines(f) { ask(); var l = live ? clean(live[f]) : []; return { live: l.length > 0, l: l.concat(l.length < 4 && K.diffDays(K.today(), parse(P.news.saved)) <= P.news.days ? SAVED[f].map(function (x) { return { t: x[0], s: x[1], u: x[3], w: fmtDate(x[2]) }; }) : []) }; }

  /* ---------- 3. THE BOXES ---------- */
  var B = {}, order = [];
  /* id, name, icon, group, shapes (the usual one first), draw(numbers, shape, big), o: { big: other shapes on a computer, only: "p" or "w", tool: hidden with this tool } */
  function add(id, name, icon, group, shapes, draw, o) { B[id] = Object.assign({ name: name, icon: icon, group: group, p: shapes, w: shapes, draw: draw }, o || {}); if (B[id].big) B[id].w = B[id].big; order.push(id); }
  function head(id, all) { return h("header", null, h("h2", null, ic(B[id].icon), h("span", null, B[id].name)), all ? h("em", null, all) : null); }
  function chart(id, go, el, all) { return h("section", { class: "w9 gl9 ch11" }, h("button", { class: "go11", type: "button", "aria-label": B[id].name, onclick: go }), head(id, all), el); }
  function figure(id, go, big, sub, bad) { return h("section", { class: "w9 gl9 fi11" }, h("button", { class: "go11", type: "button", "aria-label": B[id].name, onclick: go }), head(id), h("strong", { class: bad ? "r" : null }, big), h("small", null, sub)); }
  /* l: [{ t, v, s, bad, go, u }] as many as there is room for */
  function rows(id, l, o) { return h("section", { class: "w9 gl9 ro11" + (o.two ? " two" : "") }, h("header", null, h("h2", null, ic(B[id].icon), h("span", null, B[id].name)), o.all ? o.href ? h("a", { href: o.href, target: "_blank", rel: "noopener noreferrer" }, o.all) : o.go ? h("button", { type: "button", onclick: o.go }, o.all) : h("em", null, o.all) : null), l.length ? h("ul", null, l.map(function (x) { var k = [h("b", null, x.t), x.v ? h("strong", { class: x.bad ? "r" : null }, x.v) : null, x.s ? h("small", { class: x.late ? "late9" : null }, x.s) : null]; return h("li", null, x.u ? h("a", { href: x.u, target: "_blank", rel: "noopener noreferrer" }, k) : h("button", { type: "button", onclick: x.go || o.go }, k)); })) : none(o.none)); }

  add("collect", WID.collect[0], "alarm-clock", "Money", "s", function (N, s) { return s === "t" ? P.red(N) : WID.collect[3](N); }, { big: "ts" });
  add("todo", "Tasks for today", "list-checks", "Work", "stw", function (N, s, big, z) { return WID.todo[3](N, z ? Math.max(1, Math.floor((z[1] * 44 - 18) / (z[0] > 1 ? 51 : 59))) : s === "s" ? 2 : s === "w" ? 3 : 5); });
  /* the company logo on the left. On the right one tile: welcome, the time and the weather (two tiles until version 1.13) */
  add("hello", "Logo, welcome, time and weather", "building", "More", "r", function () {
    var own = K.hasOwnLogo(), c = clockSet(), mine = c.logo === "own" && own, me = K.nameOf(Y.state().guest ? "guest" : Y.state().email) || "", w = c.wx === false ? null : K.sky.now(c.place), sp = function (cls, x) { return h("span", { class: cls }, x); },
      el = h("div", { class: "hi13" },
      h("button", { type: "button", class: "lg13" + (mine ? " own" : ""), "aria-label": K.biz().name || "Company", onclick: function () { helloSheet(); } }, h("img", { src: mine ? own.logo : window.JF_LOGO, alt: "" })),
      h("button", { type: "button", class: "one14", title: "Change the clock and the weather", onclick: function () { helloSheet(); } },
        h("span", { class: "in14" }, h("span", { class: "we14" }, h("small", null, "Welcome"), h("b", { translate: "no" }, me || K.biz().name)), h("span", { class: "ck14", "data-ck": "1" }),
          w ? h("span", { class: "sk14", title: w.word + ", " + w.place + (w.sample ? ", a sample" : "") }, ic(w.icon), h("b", null, w.t + "\u00b0"), h("small", null, w.sample ? "Sample" : w.word)) : sp("sk14 no", null),
          w && w.next.length ? h("span", { class: "nx14" }, w.next.map(function (n) { return h("span", { title: n.word }, h("small", null, n.h), ic(n.icon), h("b", null, n.t + "\u00b0")); })) : null)));
    ticks(el.querySelector("[data-ck]")); return el;
  }, { big: "sr" });
  addEventListener("jfsky", function () { if (K.current() === "home" && !editing && !document.querySelector(".panel") && !/TEXTAREA/.test((document.activeElement || {}).tagName)) K.refresh(); });
  function clockSet() { return Object.assign({ h24: false, sec: false, date: true, face: "n", logo: "", place: "", wx: true }, mine().clock || {}); }
  function hand(deg, len, cls) { var a = deg * Math.PI / 180; return '<path class="' + cls + '" d="M50 50L' + (50 + len * Math.sin(a)).toFixed(1) + " " + (50 - len * Math.cos(a)).toFixed(1) + '"/>'; }
  function ticks(el) {
    var c = clockSet(), t = K.now(), x = t.getHours(), m = t.getMinutes(), s = t.getSeconds(), two = function (n) { return ("0" + n).slice(-2); }, key = [x, m, c.sec ? s : "", K.iso(t), JSON.stringify(c)].join(); if (el.dataset.k === key) return; el.dataset.k = key;
    K.fill(el, c.face === "h" ? svg('<circle cx="50" cy="50" r="46"/>' + hand((x % 12 + m / 60) * 30, 25, "hh") + hand(m * 6, 37, "mh") + (c.sec ? hand(s * 6, 40, "sh") : "") + '<circle class="pin" cx="50" cy="50" r="4"/>', "fc13") : h("b", null, (c.h24 ? two(x) : x % 12 || 12) + ":" + two(m) + (c.sec ? ":" + two(s) : ""), c.h24 ? null : h("em", null, x < 12 ? "AM" : "PM")),
      c.date ? h("small", null, t.toLocaleDateString("en-IN", { weekday: "short" }), h("br"), t.toLocaleDateString("en-IN", { day: "numeric", month: "short" })) : null);
  }
  K.helloSheet = function () { helloSheet(); };
  function helloSheet() {
    if (editing) return; var box = h("div", { class: "set14" }), own = K.hasOwnLogo();
    function set(o) { put({ clock: Object.assign(clockSet(), o) }); draw(); K.refresh(); }
    function draw() {
      var c = clockSet(), e = h("div", { class: "ck14 gl9 big13", "data-ck": "1" }), yes = [["1", "Show"], [" ", "Hide"]], w = c.wx === false ? null : K.sky.now(c.place), pl = h("select", { id: "sky-place", "aria-label": "Place" }, K.sky.list().map(function (p) { return h("option", { value: p[0] }, p[1]); })); pl.value = c.place || K.sky.home(); pl.addEventListener("change", function () { set({ place: pl.value }); }); ticks(e);
      K.fill(box, e, K.fld("Face", K.seg([["n", "Numbers"], ["h", "Hands"]], c.face, function (v) { set({ face: v }); }, "Face")), c.face === "n" ? K.fld("Hours", K.seg([["12", "12 hours"], ["24", "24 hours"]], c.h24 ? "24" : "12", function (v) { set({ h24: v === "24" }); }, "Hours")) : null, K.fld("Seconds", K.seg(yes, c.sec ? "1" : " ", function (v) { set({ sec: v === "1" }); }, "Seconds")), K.fld("Day and date", K.seg(yes, c.date ? "1" : " ", function (v) { set({ date: v === "1" }); }, "Day and date")), h("h4", null, "Weather"), K.fld("On Home", K.seg(yes, c.wx === false ? " " : "1", function (v) { set({ wx: v === "1" }); }, "Weather on Home")), c.wx === false ? null : K.fld("Place", pl),
        c.wx === false ? null : w ? h("div", { class: "now14" }, ic(w.icon), h("strong", null, w.t + "\u00b0"), h("div", null, h("b", null, w.word), h("small", null, "High " + w.hi + "\u00b0, low " + w.lo + "\u00b0" + (w.hum ? ", humidity " + w.hum + "%" : "") + (w.wind !== null ? ", wind " + w.wind + " km/h" : "")))) : h("p", { class: "note" }, "The weather comes when there is a signal."),
        c.wx === false ? null : h("p", { class: "note" }, w && w.sample ? "This is a sample. The real desk shows the weather of the place. " : "", "Weather: ", h("a", { href: "https://www.met.no/en", target: "_blank", rel: "noopener noreferrer" }, "MET Norway"), ", under ", h("a", { href: "https://creativecommons.org/licenses/by/4.0/", target: "_blank", rel: "noopener noreferrer" }, "CC BY 4.0"), ", with rounded numbers. Only the name of the place is sent."),
        own ? h("h4", null, "Logo") : null, own ? K.fld("Logo", K.seg([["", "J Fire logo"], ["own", "Logo of your papers"]], c.logo, function (v) { set({ logo: v }); }, "Logo")) : null, h("p", { class: "note" }, "Only your own Home changes."));
    }
    addEventListener("jfsky", function re() { if (box.isConnected) draw(); else removeEventListener("jfsky", re); }); draw(); K.openSheet("Clock, weather and logo", box, { guard: false, foot: [K.btn("Done", "check", function () { K.closeSheet(); }, "primary grow")] });
  }
  setInterval(function () { if (!document.hidden) document.querySelectorAll("[data-ck]").forEach(ticks); }, 1000);
  add("money", WID.money[0], "banknote", "Money", "r", WID.money[3]);
  /* since 1.18: the tools this person chose, as tiles with a picture and what waits in them (desk-simple.js) */
  add("four", "Main tools", "layout-grid", "Work", "w", function () { return K.tiles18(); }, { big: "r" });
  /* the heading above the charts. What stands below it is the dashboard */
  add("dash", "Dashboard", "chart-column", "More", "r", function () { return h("section", { class: "dh18" }, h("h2", null, "Dashboard"), h("button", { type: "button", onclick: function () { edit(true, true); } }, ic("pencil"), h("span", null, "Edit"))); });
  add("joke", "Joke of the minute", "laugh", "More", "r", function () { return X.joke(); });
  add("calendar", "Calendar", "calendar-days", "Time", "wl", function (N, s, big) { return big ? WID.calendar[3](N) : P.agenda(); }, { big: "l" });
  add("tools", "Tools", "layout-grid", "More", "w", function (N, s, big) { return big ? P.often() : P.eight(); });
  /* the boxes a computer starts with */
  add("strip", "Quick tasks", "clipboard-check", "Work", "r", P.today, { only: "w" });
  add("time", "Work by date", "calendar", "Time", "l", P.time, { only: "w" });
  add("sales", "Sales this month", "trending-up", "Sales", "t", P.trend, { only: "w" });
  add("last", "Changed last", "history", "Work", "t", P.last, { only: "w" });
  add("dark", "Money and service", "badge-indian-rupee", "Money", "l", P.dark, { only: "w" });
  /* to choose from */
  add("trend", "Sales, last 12 weeks", "chart-line", "Sales", "wlt", function () {
    var by = [], i, put = function (r, s) { var n = K.diffDays(K.today(), parse(r.date)); if (n >= 0 && n < 84) by[11 - Math.floor(n / 7)] += s * K.sums(r).taxable; };
    for (i = 0; i < 12; i++) by.push(0); S.invoices.forEach(function (r) { if (K.isBill(r) && r.date) put(r, 1); }); S.creditnotes.forEach(function (r) { if (r.date) put(r, -1); });
    return chart("trend", nav("overview"), line(by.map(function (n, i) { return { name: i === 11 ? "This week" : fmtDate(ago((11 - i) * 7 + 6)).replace(/ \d{4}$/, ""), n: r2(n) }; }), "Nothing is sold yet."), some(r2(by[11])));
  }, { tool: "bills" });
  add("months", MORE.months[0], "chart-column", "Sales", "wsl", function () { var l = []; for (var i = 5; i >= 0; i--) { var m = K.addM(K.thisMonth(), -i); l.push({ name: K.monS(m).split(" ")[0], a: Math.max(0, K.profitData().month(m).net) }); } return chart("months", nav("overview"), cols(l, "Nothing is sold yet.")); }, { tool: "bills" });
  add("best", MORE.best[0], "trophy", "Sales", "wtl", function () { return rows("best", MORE.best[4]().map(function (x) { return { t: x[0], v: some(x[1]) }; }), { go: nav("reports"), all: "3 months", none: MORE.best[3] }); });
  add("clients", "Best customers", "users", "Sales", "wtl", function () {
    var o = {}, from = ago(89), put = function (r, s) { if ((r.date || "") >= from) o[r.custName || "Customer"] = r2((o[r.custName || "Customer"] || 0) + s * K.sums(r).taxable); };
    S.invoices.forEach(function (r) { if (K.isBill(r)) put(r, 1); }); S.creditnotes.forEach(function (r) { put(r, -1); });
    return rows("clients", Object.keys(o).filter(function (n) { return o[n] > 0; }).sort(function (a, b) { return o[b] - o[a]; }).slice(0, 8).map(function (n) { return { t: n, v: some(o[n]) }; }), { go: nav("customers"), all: "90 days", none: "Nothing is sold yet." });
  }, { tool: "customers" });
  add("quoted", "Quotations", "file-pen-line", "Sales", "wtl", function () {
    var from = ago(89), t = day(), g = [0, 0, 0]; S.invoices.forEach(function (q) { if (q.docType === "QUOTATION" && (q.date || "") >= from) g[q.madeInto ? 0 : q.validTill && q.validTill < t ? 2 : 1]++; });
    return chart("quoted", nav("quotes"), parts([{ name: "Became a bill", n: g[0], c: "#00a888" }, { name: "Waiting", n: g[1], c: "#338ced" }, { name: "Out of date", n: g[2], c: "#e76624" }], String(g[0] + g[1] + g[2]), "90 days", "No quotation in 90 days."));
  }, { tool: "quotes" });
  add("inout", "Money in and out", "arrow-left-right", "Money", "wl", function () {
    var l = [], F = K.flow(), out = {}; S.purchases.forEach(function (p) { (p.pays || []).forEach(function (x) { if (x.mode !== "Goods returned" && x.mode !== "TDS cut" && x.date) { var m = x.date.slice(0, 7); out[m] = r2((out[m] || 0) + num(x.amount)); } }); }); S.expenses.forEach(function (e) { if (e.date) { var m = e.date.slice(0, 7); out[m] = r2((out[m] || 0) + num(e.amount)); } });
    for (var i = 5; i >= 0; i--) { var m = K.addM(K.thisMonth(), -i); l.push({ name: K.monS(m).split(" ")[0], a: Math.max(0, F.get(m)), b: out[m] || 0 }); }
    return chart("inout", nav("cash"), cols(l, "No money has moved yet.", ["In", "Out"]), "6 months");
  });
  add("spend", "Where money goes", "chart-pie", "Money", "wlt", function () {
    var from = ago(89), by = {}, all = 0; S.expenses.forEach(function (e) { if ((e.date || "") >= from && e.date <= day()) { by[e.cat || "Other"] = r2((by[e.cat || "Other"] || 0) + num(e.amount)); all = r2(all + num(e.amount)); } });
    var l = Object.keys(by).sort(function (a, b) { return by[b] - by[a]; }), rest = 0; l.slice(4).forEach(function (k) { rest = r2(rest + by[k]); });
    l = l.slice(0, 4).map(function (k) { return { name: k, n: by[k], v: some(by[k]) }; }); if (rest) l.push({ name: "The rest", n: rest, v: some(rest) });
    return chart("spend", nav("expenses"), parts(l, K.short(all), "90 days", "No expense in 90 days."));
  }, { tool: "expenses" });
  add("netprofit", MORE.netprofit[0], "chart-line", "Money", "sr", function () { var a = K.profitData().month(K.thisMonth()), b = K.profitData().month(K.addM(K.thisMonth(), -1)); return figure("netprofit", nav("profit"), a.known ? some(a.profit) : "Not known", a.known ? "This month. Last month " + (b.known ? some(b.profit) : "not known") : MORE.netprofit[3], a.known && a.profit < 0); });
  add("ages", MORE.ages[0], "badge-indian-rupee", "Money", "wtl", function () { return rows("ages", MORE.ages[4]().map(function (x) { return { t: x[0], v: some(x[1]), bad: x[2] }; }), { go: nav("collect"), all: some(r2(K.pendingBills().reduce(function (n, x) { return n + x.p.left; }, 0))), none: MORE.ages[3] }); });
  add("list", "Money to collect", "banknote", "Money", "wlt", function () { return rows("list", K.pendingBills().slice().sort(function (a, b) { return b.age - a.age; }).slice(0, 12).map(function (x) { return { t: x.i.custName || "Customer", v: some(x.p.left), s: x.age > 30 ? plural(x.age - 30, "day") + " late" : fmtDate(x.i.date).replace(/ \d{4}$/, ""), late: x.age > 30, go: function () { K.docMore(x.i); } }; }), { go: nav("collect"), all: "See all", none: "Everything is paid." }); });
  add("payout", MORE.payout[0], "hand-coins", "Money", "swt", function (N, s) { if (s !== "s") return rows("payout", K.toPay().map(function (x) { return { t: x.p.supplier || "Supplier", v: some(x.i.left), s: x.age > 30 ? "older than 30 days" : "", late: x.age > 30, go: function () { K.purchaseSheet(x.p); } }; }), { go: nav("paid"), none: MORE.payout[3] }); var l = K.toPay(), n = 0; l.forEach(function (x) { n = r2(n + x.i.left); }); return figure("payout", nav("paid"), some(n), l.length ? plural(l.length, "bill") + " open" : "Every bill is paid"); });
  add("due", WID.due[0], "calendar-check", "Money", "sw", function (N, s) { return s === "s" ? WID.due[3](N) : dates("due", K.coming().filter(function (x) { return x.kind === "in" || x.kind === "out"; }), "No payment is due.", "collect"); });
  function dates(id, l, no, go) { return rows(id, l.slice(0, 8).map(function (x) { var n = T.until(x.date); return { t: x.text, s: K.rel(n), late: n < 0, go: x.go }; }), { go: nav(go), none: no }); }
  add("care", WID.care[0], "wrench", "Work", "swt", function (N, s) { return s === "s" ? WID.care[3](N) : dates("care", K.careList(), "No service is due.", "servicedue"); });
  add("waits", MORE.waits[0], "stamp", "Work", "swt", function () { return rows("waits", MORE.waits[4]().map(function (x) { return { t: x[0], s: x[1] }; }), { go: nav("approvals"), none: MORE.waits[3] }); });
  add("event", "Planned for today", "calendar-check", "Work", "wst", function () { var t = day(); return rows("event", K.events9().filter(function (e) { return e.date === t && /work|due/.test(e.kind); }).slice(0, 8).map(function (e) { return { t: e.title || e.what, s: e.title ? e.what : "", go: e.go }; }), { go: nav("calendar"), none: "Nothing is planned." }); });
  add("who", "Who is online", "users", "Work", "sw", function () { return rows("who", K.online().map(function (x) { return { t: K.nameOf(x.e) + (x.me ? " (you)" : ""), s: x.on ? "Online" : K.when9(x.t) }; }), { go: nav("team"), none: "Nobody else is online." }); });
  add("lowstock", MORE.lowstock[0], "boxes", "Stock", "swt", function () { return rows("lowstock", K.stockData().low.map(function (x) { return { t: x.i.name, s: K.qtyT(x.qty) + " left", late: true }; }), { go: nav("stock"), none: MORE.lowstock[3] }); }, { tool: "stock" });
  add("shelf", "Stock by state", "chart-pie", "Stock", "wt", function () { var g = [0, 0, 0, 0], d = K.stockData(); d.list.forEach(function (x) { g[!x.known ? 3 : x.qty <= 0 ? 2 : x.low ? 1 : 0]++; }); return chart("shelf", nav("stock"), parts([{ name: "In stock", n: g[0], c: "#00a888" }, { name: "Low", n: g[1], c: "#d28e05" }, { name: "None left", n: g[2], c: "#ec4647" }, { name: "Not counted", n: g[3], c: "#8b8b94" }], String(d.list.length), d.list.length === 1 ? "item" : "items", "Nothing is counted yet.")); }, { tool: "stock" });
  add("stockval", MORE.stockval[0], "warehouse", "Stock", "sr", function () { var l = MORE.stockval[4](); return figure("stockval", nav("stock"), l.length ? some(l[0][1]) : "Not known", l.length ? l[1][1] + " kinds of goods" : MORE.stockval[3]); }, { tool: "stock" });
  add("clock", WID.clock[0], "alarm-clock", "Time", "sw", WID.clock[3]);
  add("now", "Time and date", "alarm-clock", "Time", "rsw", function () { return h("section", { class: "w9 gl9 no-t11", "data-now": "1" }, now()); });
  function now() { var t = K.now(), x = t.getHours(); return [h("b", null, (x % 12 || 12) + ":" + ("0" + t.getMinutes()).slice(-2), h("small", null, x < 12 ? "AM" : "PM")), h("span", null, t.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }))]; }
  add("month", "Small month", "calendar-days", "Time", "s", function () { var t = day(), ym = t.slice(0, 7), first = (parse(ym + "-01").getDay() + 6) % 7, last = new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate(), l = []; for (var i = 1 - first; i <= last; i++) l.push(h("i", { class: i === +t.slice(8) ? "now" : null }, i > 0 ? i : "")); return h("section", { class: "w9 gl9 mo11" }, h("button", { class: "go11", type: "button", "aria-label": "Calendar", onclick: nav("calendar") }), h("b", null, K.monL(ym)), h("div", { style: "--w:" + Math.ceil((last + first) / 7) }, "MTWTFSS".split("").map(function (x) { return h("u", null, x); }), l)); });
  add("year", "Financial year", "hourglass", "Time", "sw", function () { var y = K.today().getFullYear() - (K.today().getMonth() < 3 ? 1 : 0), a = new Date(y, 3, 1), z = new Date(y + 1, 2, 31), all = K.diffDays(z, a) + 1, gone = K.diffDays(K.today(), a) + 1; return chart("year", nav("reports"), ring(gone / all, String(all - gone), "days left, to 31 March")); });
  function paper(id, f, note) { var n = headlines(f), l = note.concat(n.l.slice(0, 7).map(function (x) { return { t: x.t, s: x.s + ", " + x.w, u: x.u }; })); return rows(id, l, { two: true, href: n.live ? "https://www.gdeltproject.org/" : null, all: n.live ? "From GDELT" : n.l.length ? "Saved " + fmtDate(P.news.saved).replace(/ \d{4}$/, "") : "", none: "No news now." }); }
  add("news", "Fire safety news", "scroll-text", "News", "wlt", function () { return paper("news", "fire", P.notices().slice(0, 2).map(function (n) { return { t: n.name, s: "Notice of the team", go: function () { T.open(n); } }; })); });
  add("world", "General news", "globe", "News", "wlt", function () { return paper("world", "general", []); });
  add("memo", "My note", "notebook-pen", "More", "swt", function () { var a = h("textarea", { id: "memo11", maxlength: "400", placeholder: "Write something to remember", "aria-label": "My note" }); a.value = memo(); a.addEventListener("input", function () { keepMemo(a.value); }); return h("section", { class: "w9 gl9 me11" }, head("memo"), a); });
  add("quick", "Quick buttons", "plus", "More", "r", function () { var l = T.shown(["quotes", "bills", "receipts", "expenses"]), n = { quotes: "Quotation", bills: "Invoice", receipts: "Payment", expenses: "Expense" }; return h("section", { class: "w9 gl9 qu11", "aria-label": "Quick buttons" }, l.map(function (id) { return h("button", { type: "button", onclick: function () { T.by[id].add(); } }, ic("plus"), h("span", null, n[id])); })); });

  /* ---------- 4. THE JOKE ---------- */
  var bag = [], said = "";
  /* every joke once, in a mixed order, before one comes again */
  function joke() { var J = window.JF_JOKES; if (!bag.length) { bag = J.slice(); for (var i = bag.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[k]; bag[k] = t; } if (bag[0] === said) bag.push(bag.shift()); } return (said = bag.shift()); }
  function tell() { document.querySelectorAll(".jo11").forEach(function (b) { b.classList.remove("ha"); void b.offsetWidth; b.lastChild.textContent = said; b.classList.add("ha"); }); }
  X.joke = function () { return h("button", { type: "button", class: "gl9 jo11", title: "Another one", onclick: function () { if (this.closest(".edit11")) return; joke(); tell(); } }, h("i", null, ic("laugh")), h("span", { lang: "en" }, said || joke())); };
  /* once a minute, only while the page is in sight */
  setInterval(function () { if (!document.hidden && document.querySelector(".jo11")) { joke(); tell(); } }, 60000);
  setInterval(function () { var e = document.querySelector("[data-now]"); if (e && !document.hidden) { var n = now(); if (e.firstChild.textContent !== n[0].textContent) { e.firstChild.replaceWith(n[0]); e.children[1].replaceWith(n[1]); } } }, 5000);

  /* ---------- 5. WHAT EACH PERSON CHOSE ---------- */
  var START = { p: ["hello", "four", "collect", "todo", "money", "joke", "calendar", "tools"], w: ["hello", "four", "strip", "time", "sales", "collect", "last", "tools", "dark", "joke"] }, DASH = ["dash", "quoted:t@1x6", "netprofit:s@1x3", "payout:s@1x3", "inout:w@2x6", "spend:w@2x5", "clients:w@2x5", "care:s@1x4", "lowstock:s@1x4", "trend:w@4x4"], wait = null, timer = 0;
  function mine() { if (wait) return wait; var b = K.myself().boxes; if (!b) try { b = JSON.parse(Y.pref("boxes11") || "null"); } catch (e) {} return b || {}; }
  /* a Home that was changed before this version keeps its widgets, and gets the joke once */
  function before(k) { var o = P.old(), l = k === "p" ? o[0] : o[1]; if (!l || !l.length) return null; l = l.filter(function (x) { return B[x]; }); if (k === "w") return START.w.concat(l.filter(function (x) { return START.w.indexOf(x) < 0; })); l = l.filter(function (x) { return x !== "tools"; }); var at = l.indexOf("money") + 1; l.splice(at || Math.min(2, l.length), 0, "joke"); l.push("tools"); return l.join() === START.p.join() ? null : l; }
  function name(e) { return String(e).split(":")[0]; }
  function can(k, id) { var b = B[id]; return !!b && (!b.only || b.only === k) && (!b.tool || T.shown([b.tool]).length > 0); }
  /* since version 1.14 a box can have any size. Behind the shape stands how many columns wide and rows high it is, such as "sales:w@2x6" */
  function span(e) { var m = /@(\d+)x(\d+)$/.exec(String(e)); return m ? [+m[1], +m[2]] : null; }
  function wide(k) { return k === "w" ? 4 : 2; }
  function least(k, id) { var b = B[id]; return id === "dash" ? wide(k) : id === "hello" || /[st]/.test(b[k]) ? 1 : k === "w" && /^(strip|dark|tools)$/.test(id) ? 3 : 2; }
  function low(k, id) { return id === "dash" ? 1 : id === "sales" ? 6 : id === "dark" ? 4 : id === "tools" && k === "p" ? 4 : /^(money|quick|joke|strip|now)$/.test(id) ? 2 : id === "calendar" || id === "time" ? 5 : id === "tools" ? 3 : /[r]/.test(B[id].p) && id !== "hello" ? 2 : 3; }
  /* the shape whose inside suits a size */
  function fitShape(k, id, w, n) { var s = B[id][k], want = w === 1 ? (n < 5 ? "strwl" : "tslwr") : n < 3 ? "rswtl" : n < 7 ? "wlrst" : "lwtsr"; return want.split("").filter(function (x) { return s.indexOf(x) >= 0; })[0]; }
  function sized(k, id, w, n) { w = Math.max(least(k, id), Math.min(wide(k), w)); n = Math.max(low(k, id), Math.min(14, n)); return id + ":" + fitShape(k, id, w, n) + "@" + w + "x" + n; }
  function shape(k, e) { var p = String(e).replace(/@.*/, "").split(":"), s = B[p[0]][k]; return p[1] && s.indexOf(p[1]) >= 0 ? p[1] : s.charAt(0); }
  /* a Home that was changed before version 1.13 gets the logo box once, on top. After that it stays as the person leaves it */
  function first13(k, l) { return l && String(mine().hi || "").indexOf(k) < 0 && l.map(name).indexOf("hello") < 0 ? ["hello"].concat(l) : l; }
  /* a Home that was changed before version 1.18 gets the four tiles once, below the logo */
  function dashed(l) { var n = l.map(name); return !l.length || n.indexOf("dash") >= 0 ? l : l.concat(DASH.filter(function (e) { return n.indexOf(name(e)) < 0; })); }
  function first18(k, l) { if (!l || String(mine().f4 || "").indexOf(k) >= 0) return l; l = l.slice(); if (l.map(name).indexOf("four") < 0) l.splice(l.map(name).indexOf("hello") + 1, 0, k === "w" ? "four:r@4x2" : "four"); return dashed(l); }
  function list(k) { return (first18(k, first13(k, mine()[k] || before(k))) || dashed(START[k])).filter(function (e) { return can(k, name(e)); }); }
  function put(d) { var was = String(mine().hi || ""), f4 = String(mine().f4 || ""); ["p", "w"].forEach(function (k) { if (d[k] && was.indexOf(k) < 0) was += k; if (d[k] && f4.indexOf(k) < 0) f4 += k; }); wait = Object.assign({}, mine(), d); if (was) wait.hi = was; if (f4) wait.f4 = f4; Y.pref("boxes11", JSON.stringify(wait)); clearTimeout(timer); if (Y.guest) return; timer = setTimeout(function () { var w = wait; K.saveMe({ boxes: w }).then(function () { if (wait === w) wait = null; }).catch(function () {}); }, 4000); }
  function keep(k, l) { var d = {}; d[k] = l; put(d); K.refresh(); }
  function memo() { return mine().memo || ""; }
  function keepMemo(t) { put({ memo: t }); }
  K.addWidgets = function (l) { ["p", "w"].forEach(function (k) { var o = list(k), n = l.filter(function (x) { return can(k, x) && o.map(name).indexOf(x) < 0; }), at = k === "p" && o[o.length - 1] === "tools" ? o.length - 1 : o.length, d = {}; if (n.length) { o = o.slice(); o.splice.apply(o, [at, 0].concat(n)); d[k] = o; put(d); } }); K.refresh(); };

  /* ---------- 6. DRAWING HOME ---------- */
  var editing = false, undo = null, lead = null, tail = null, slot = h("div", { id: "slot11" }), bar = null, K2 = function () { return matchMedia("(min-width: 1000px)").matches ? "w" : "p"; };
  function pencil(small) { return h("button", { type: "button", class: "pe11" + (small ? " sm" : ""), "aria-label": "Edit Home", title: "Edit Home", onclick: function () { edit(true); } }, ic("pencil"), h("span", null, small ? "Edit" : "Edit Home")); }
  function usual(k, l) {
    var n = l.map(name); if (l.some(function (e) { return span(e) || shape(k, e) !== B[name(e)][k].charAt(0); })) return false;
    var plain = function (x) { return x !== "joke" && x !== "hello" && x !== "four"; }; if (k === "w") return n.filter(plain).join() === START.w.filter(plain).join();
    /* on a phone: two halves beside each other, a strip, the calendar, the tools at the end, and no more than fit */
    var half = n.filter(function (x) { return B[x].p.charAt(0) === "s"; }).length;
    return n[n.length - 1] === "tools" && n.every(function (x) { return WID[x] || x === "joke" || x === "tools" || x === "hello" || x === "four"; }) && half < 5 && n.length < 10 && half % 2 === 0;
  }
  function make(k, e, N) { var id = name(e), el = B[id].draw(N, shape(k, e), k === "w", span(e)); if (id === "joke") el = h("div", { class: "jb11" }, el); el.dataset.b = id; return el; }
  function menu(k, n) { return function (el) { el.hold11 = menu(k, n); P.hold(el, function () { choices(k, n); }); return el; }; }
  /* the box says Welcome already, so the page is simply called Home */
  K.helloOn = function () { var k = K2(); return list(k).map(name).indexOf("hello") >= 0; };
  K.boxes = { draw: function (root, more, big) {
    var k = big ? "w" : "p", l = list(k), N = P.numbers(), head = big && innerWidth >= 1240, out = [], half = null, jokeIn = l.map(name).indexOf("joke") >= 0;
    if (!slot.isConnected) { var t = document.querySelector("#topbar .ttl"); if (t) t.append(slot); }
    root.className = "home9"; K.fill(more); K.fill(slot, big ? [head && jokeIn && !editing ? X.joke() : null, editing ? null : pencil(innerWidth < 1500)] : null);
    document.body.classList.toggle("joke11", head && jokeIn && !editing); document.body.classList.toggle("edits11", editing); document.body.classList.toggle("hello13", l.map(name).indexOf("hello") >= 0);
    if (lead) { lead.remove(); lead = null; } if (tail) { tail.remove(); tail = null; }
    /* the first Home keeps its shape and fills the screen. The dashboard follows below it */
    var cut = l.map(name).indexOf("dash"), rest = cut < 0 ? [] : l.slice(cut), first = null;
    if (!editing && usual(k, cut < 0 ? l : l.slice(0, cut))) {
      if (rest.length) { tail = h("div", { class: "home9 grid11 dash18" }); K.fill(tail, rest.map(function (e, n) { return cell(e, n + cut); })); root.after(tail); l = l.slice(0, cut); }
      /* on a computer the main tools stand in one row above the page, which fills the rest of the screen */
      if (big) { l.forEach(function (e, n) { var el = name(e) === "joke" ? null : menu(k, n)(make(k, e, N)); if (name(e) === "four") root.before(lead = el); else if (el) out.push(el); }); K.fill(root, out); if (jokeIn && !head) K.fill(more, h("div", { class: "jb11 un11" }, X.joke())); return; }
      l.forEach(function (e, n) { var id = name(e), el = menu(k, n)(make(k, e, N)); if (id === "joke") el.append(pencil(true)); if (B[id].p.charAt(0) === "s") { if (half) { half.append(el); half = null; } else out.push((half = h("div", { class: "pair9" }, el))); } else out.push(el); });
      if (!jokeIn) out.splice(-1, 0, h("div", { class: "ed0" }, pencil(false))); K.fill(root, out); return;
    }
    root.classList.add("grid11"); if (editing) root.classList.add("edit11");
    l.forEach(function (e, n) { if (name(e) === "joke" && head && !editing) return; out.push(cell(e, n)); });
    function cell(e, n) { var id = name(e), el = make(k, e, N); el.classList.add("b11", "z-" + shape(k, e)); el.dataset.n = n; var z = span(e); if (z) { el.style.gridColumn = "span " + Math.min(z[0], wide(k)); el.style.gridRow = "span " + z[1]; } if (editing) over(k, el, n, e); else { menu(k, n)(el); if (id === "joke" && !big && !first) { first = el; el.append(pencil(true)); } } return el; }
    if (!out.length) out.push(h("section", { class: "w9 gl9 b11 z-w em11" }, h("b", null, "Your Home is empty"), h("small", null, "Press Add a box")));
    if (!big && !first && !editing) out.push(h("div", { class: "ed0 b11" }, pencil(false)));
    K.fill(root, out);
    if (editing) drawBar(k); else if (bar) { bar.remove(); bar = null; }
  } };
  addEventListener("resize", function () { clearTimeout(X.rs); X.rs = setTimeout(function () { if (K.current() === "home" && X.wide !== (innerWidth >= 1240) + "" + (innerWidth >= 1500)) { X.wide = (innerWidth >= 1240) + "" + (innerWidth >= 1500); K.refresh(); } }, 150); });

  /* ---------- 7. CHANGING HOME ---------- */
  var SHAPES = { s: "Small", t: "Tall", r: "Strip", w: "Wide", l: "Large" };
  function edit(on, low) { editing = on; undo = null; if (!on && bar) { bar.remove(); bar = null; } if (K.current() !== "home") K.nav("home"); K.refresh(); if (on) { var d = low && document.querySelector('.edit11 [data-b="dash"]'); if (d) scrollTo(0, d.getBoundingClientRect().top + scrollY - 90); else scrollTo(0, 0); } }
  K.editHome = function () { edit(true); };
  addEventListener("hashchange", function () { if (editing && K.current() !== "home") { editing = false; if (bar) { bar.remove(); bar = null; } document.body.classList.remove("edits11"); } });
  function drawBar(k) {
    var b = h("div", { class: "bar11", role: "group", "aria-label": "Edit Home" }, h("button", { type: "button", onclick: function () { gallery(k); } }, "Add a box"), undo ? h("button", { type: "button", onclick: function () { var l = undo; undo = null; keep(k, l); } }, "Undo") : h("button", { type: "button", onclick: function () { undo = list(k); keep(k, dashed(START[k])); K.toast("Home is as at the start. Undo brings yours back."); } }, "As at the start"), h("button", { type: "button", class: "ok", onclick: function () { edit(false); } }, "Done"));
    if (bar) bar.replaceWith(b); else document.body.append(b); bar = b;
  }
  function sh(s) { return h("i", { class: "sh11 " + s, "aria-hidden": "true" }); }
  function change(k, step) { var l = list(k).slice(); undo = null; keep(k, step(l) || l); }
  function see(n) { var e = document.querySelector('.grid11 [data-n="' + n + '"]'); if (e) e.scrollIntoView({ block: "nearest" }); }
  /* what stands over a box while Home is changed */
  function over(k, el, n, e) {
    var id = name(e), nm = B[id].name; el.setAttribute("aria-label", nm);
    Array.prototype.forEach.call(el.querySelectorAll("button, a, input, textarea"), function (x) { x.tabIndex = -1; });
    el.append(h("div", { class: "ed11" }, h("button", { type: "button", class: "off", "aria-label": "Take out " + nm, title: "Take out", onclick: function () { change(k, function (l) { l.splice(n, 1); }); } }, ic("x")), h("button", { type: "button", class: "gr11", "data-g": n, title: "Pull to move", "aria-label": "Move " + nm + ". Use the arrow keys, or pull it" }, ic("move")), h("b", null, nm),
      h("button", { type: "button", class: "rz14", "data-z": n, title: "Pull to resize", "aria-label": "Size of " + nm + ". Use the arrow keys, or pull the corner" }, ic("move-diagonal-2"))));
  }
  function gallery(k) {
    var have = list(k).map(name), at = function (id) { return function () { K.closeSheet(function () { if (!editing) editing = true; change(k, function (l) { var i = k === "p" && l[l.length - 1] === "tools" ? l.length - 1 : l.length; l.splice(i, 0, id); X.at = i; }); see(X.at); }); }; };
    K.openSheet("Add a box", h("div", { class: "stack" }, ["Money", "Sales", "Stock", "Work", "Time", "News", "More"].map(function (g) { var l = order.filter(function (id) { return B[id].group === g && can(k, id) && have.indexOf(id) < 0; }); return l.length ? h("div", { class: "ga11" }, h("h4", null, g), h("div", null, l.map(function (id) { return h("button", { type: "button", onclick: at(id) }, ic(B[id].icon), h("span", null, B[id].name)); }))) : null; })), { guard: false });
  }
  /* press and hold a box */
  function choices(k, n) {
    var l = list(k), e = l[n], id = name(e), s = B[id][k].split(""), then = function (f) { return function () { K.closeSheet(function () { change(k, f); }); }; }, one = function (icon, t, f) { return h("button", { type: "button", onclick: f }, ic(icon), h("span", null, t)); };
    K.openSheet(B[id].name, h("div", { class: "stack" }, s.length > 1 ? h("div", { class: "fc10 sp11" }, s.map(function (z) { return h("button", { type: "button", "aria-pressed": String(z === shape(k, e)), onclick: then(function (l) { l[n] = id + ":" + z; }) }, sh(z), SHAPES[z]); })) : null, h("div", { class: "pick9" }, n ? one("arrow-up", "Move up", then(function (l) { l.splice(n - 1, 0, l.splice(n, 1)[0]); })) : null, n < l.length - 1 ? one("arrow-down", "Move down", then(function (l) { l.splice(n + 1, 0, l.splice(n, 1)[0]); })) : null, one("trash-2", "Take it out", then(function (l) { l.splice(n, 1); })), id === "four" ? one("layout-grid", "Choose your main tools", function () { K.closeSheet(function () { K.nav("home-tiles"); }); }) : null, one("pencil", "Edit all of Home", function () { K.closeSheet(function () { edit(true); }); }))), { guard: false });
  }
  K.homeWidgets = function () { var k = K2(); return h("div", { class: "stack" }, h("p", { class: "note" }, "On your Home: " + list(k).map(function (e) { return B[name(e)].name; }).join(", ") + ". A phone and a computer keep an arrangement of their own."), h("div", null, K.btn("Edit Home", "pencil", function () { edit(true); }, "small"))); };
  K.widgetNames = function (l) { return l.map(function (x) { return B[x].name; }).join(", "); };

  /* pulling a box to another place, with a finger or the mouse */
  var pull = null, roll = 0;
  function boxes() { return Array.prototype.slice.call(document.querySelectorAll(".edit11 > .b11")); }
  document.addEventListener("pointerdown", function (e) {
    var g = !e.button && e.target.closest && e.target.closest(".gr11"); if (!g) return;
    var w = g.closest(".b11"), r = w.getBoundingClientRect(); e.preventDefault(); g.focus({ preventScroll: true });
    pull = { w: w, id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, x: e.clientX, y: e.clientY, first: boxes().map(function (b) { return b.dataset.n; }).join() }; g.setPointerCapture(e.pointerId); w.classList.add("up11");
  });
  function place() { if (!pull) return; var w = pull.w, r; w.style.transform = ""; r = w.getBoundingClientRect(); w.style.transform = "translate(" + (pull.x - pull.dx - r.left) + "px," + (pull.y - pull.dy - r.top) + "px) scale(1.03)"; }
  function pass() {
    var hit = boxes().filter(function (b) { if (b === pull.w) return false; var r = b.getBoundingClientRect(); return pull.x > r.left && pull.x < r.right && pull.y > r.top && pull.y < r.bottom; })[0];
    if (!hit || hit === pull.last) { if (!hit) pull.last = null; return; }
    var l = boxes(), was = l.map(function (b) { return [b, b.getBoundingClientRect()]; }); pull.last = hit;
    if (l.indexOf(pull.w) < l.indexOf(hit)) hit.after(pull.w); else hit.before(pull.w);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) was.forEach(function (x) { if (x[0] === pull.w) return; var r = x[0].getBoundingClientRect(), dx = x[1].left - r.left, dy = x[1].top - r.top; if (dx || dy) x[0].animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 180, easing: "ease-out" }); });
  }
  document.addEventListener("pointermove", function (e) {
    if (!pull || e.pointerId !== pull.id) return; pull.x = e.clientX; pull.y = e.clientY; pass(); place();
    var v = e.clientY < 70 ? -9 : e.clientY > innerHeight - 110 ? 9 : 0; clearInterval(roll); if (v) roll = setInterval(function () { if (!pull) return clearInterval(roll); scrollBy(0, v); pass(); place(); }, 16);
  });
  ["pointerup", "pointercancel"].forEach(function (n) { document.addEventListener(n, function () { clearInterval(roll); if (!pull) return; var l = boxes().map(function (b) { return +b.dataset.n; }), same = l.join() === pull.first; pull.w.classList.remove("up11"); pull.w.style.transform = ""; pull = null; if (!same) change(K2(), function (o) { return l.map(function (i) { return o[i]; }); }); }); });
  /* pulling the corner of a box makes it larger or smaller, one column or one row at a time */
  var rz = null;
  function cells(el) { var g = getComputedStyle(el.parentElement), gap = parseFloat(g.rowGap) || 0, col = parseFloat(g.gridTemplateColumns), row = parseFloat(g.gridAutoRows), r = el.getBoundingClientRect(); return { cw: col + (parseFloat(g.columnGap) || 0), rh: row + gap, w: Math.round((r.width + gap) / (col + (parseFloat(g.columnGap) || 0))), n: Math.round((r.height + gap) / (row + gap)) }; }
  document.addEventListener("pointerdown", function (e) {
    var g = !e.button && e.target.closest && e.target.closest(".rz14"); if (!g) return; e.preventDefault(); g.focus({ preventScroll: true });
    var el = g.closest(".b11"), c = cells(el), k = K2(), n = +g.dataset.z; rz = { el: el, c: c, id: e.pointerId, x: e.clientX, y: e.clientY + scrollY, k: k, n: n, box: name(list(k)[n]), w: c.w, h: c.n }; g.setPointerCapture(e.pointerId); el.classList.add("rs14");
  });
  document.addEventListener("pointermove", function (e) {
    if (!rz || e.pointerId !== rz.id) return; var p = sized(rz.k, rz.box, Math.round(rz.c.w + (e.clientX - rz.x) / rz.c.cw), Math.round(rz.c.n + (e.clientY + scrollY - rz.y) / rz.c.rh)), z = span(p);
    if (z[0] === rz.w && z[1] === rz.h) return; rz.w = z[0]; rz.h = z[1]; rz.el.style.gridColumn = "span " + z[0]; rz.el.style.gridRow = "span " + z[1];
  });
  ["pointerup", "pointercancel"].forEach(function (x) { document.addEventListener(x, function () { if (!rz) return; var q = rz; rz = null; q.el.classList.remove("rs14"); if (q.w === q.c.w && q.h === q.c.n) return; change(q.k, function (l) { l[q.n] = sized(q.k, q.box, q.w, q.h); }); see(q.n); }); });
  document.addEventListener("keydown", function (e) {
    var g = e.target.closest && e.target.closest(".rz14"), d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!g || !d || !editing) return; e.preventDefault();
    var c = cells(g.closest(".b11")), n = +g.dataset.z, k = K2(); change(k, function (l) { l[n] = sized(k, name(l[n]), c.w + d[0], c.n + d[1]); }); see(n); var b = document.querySelector('.rz14[data-z="' + n + '"]'); if (b) b.focus();
  });
  document.addEventListener("keydown", function (e) {
    if (editing && e.key === "Escape" && !document.querySelector(".panel")) return edit(false);
    var g = e.target.closest && e.target.closest(".gr11"), d = /^Arrow(Up|Left)$/.test(e.key) ? -1 : /^Arrow(Down|Right)$/.test(e.key) ? 1 : 0; if (!g || !d) return; e.preventDefault(); var n = +g.dataset.g; if (n + d < 0 || n + d >= boxes().length) return;
    change(K2(), function (l) { l.splice(n + d, 0, l.splice(n, 1)[0]); }); see(n + d); var b = document.querySelector('.gr11[data-g="' + (n + d) + '"]'); if (b) b.focus();
  });
});

/* ==========================================================
   THE NEW PHONE DESIGN, version 1.16
   Lists in rows that scroll, charts of everything, one window to view and share, the AI assistant, and the top and bottom of a phone.
   Charts, sharing, installing and the AI come from kit.js, which all Trexark apps share. No record changes here: this file only reads them.

   PARTS
   1  Chips above a list
   2  Charts
   3  View and share
   4  The assistant
   5  Top of Home, and the line at the bottom
   6  What kit.js has to know
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, S = K.S, T = K.T9, W = T.rows, Y = window.JF_SYNC, VS = K.VS, num = K.num, r2 = K.r2, day = T.day, plural = T.plural, Kit = window.Kit, $ = K.$;
  function real(id) { return K.toolOf ? K.toolOf(id) : id; }

  /* ---------- 1. CHIPS ABOVE A LIST ----------
     px: the choices such as All, Sent, Accepted. rest: every other button of the page. They press the button itself, which stands hidden */
  K.chips16 = function (root, name, px, rest) {
    var b = function (icon, t, go, cls) { return h("button", { type: "button", class: cls || null, onclick: go }, icon ? typeof icon === "string" ? ic(icon) : icon : null, h("span", null, t)); }, share = rest.filter(function (x) { return /^share/i.test(x[0]); })[0];
    var l = px.map(function (x) { return b(null, [x[0], ic("chevron-down")], x[1], "on"); });
    if (K.charts16()[K.chartKey16(name)] && T.by[real(name)]) l.push(b("chart-column", "Chart", function () { K.chart16("t-" + real(name)); }));
    if (!share && Array.prototype.some.call(root.querySelectorAll(".h9"), function (x) { return /^share/i.test(x.textContent.trim()); })) { /* the page has its own Share button on top */ }
    else if (share || root.querySelector(".cards, ul.flist, table, .rws16, .bars, dl")) l.push(b("share-2", "View and share", share ? share[1] : function () { Kit.share(K.scan16(root, name)); }));
    rest.forEach(function (x) { if (x !== share) l.push(b(x[2], x[0].replace(/\n/g, " "), x[1])); });
    return l.length ? h("div", { class: "chs16 mine9", role: "group", "aria-label": "What you can do here" }, l) : null;
  };

  /* ---------- 2. CHARTS ---------- */
  function paper(r) { return r2(K.grandOf(r)); }
  function mk(l, f) { return l.filter(function (r) { return r.date; }).map(function (r) { return { d: r.date, a: f ? f(r) : 1 }; }); }
  function bills() { return S.invoices.filter(K.isBill); }
  function sold(test, count) { /* what was billed of some items, without GST */
    var by = {}, name = {}, out = []; S.items.forEach(function (i) { by[i.id] = i; name[K.custKey(i.name)] = i; });
    bills().forEach(function (b) { var amt = K.sums(b).lines || []; (b.items || []).forEach(function (l, n) { if (l.sec) return; var t = String(l.desc || "").split("\n")[0], i = by[l.itemId] || name[K.custKey(t)] || { name: t }; if (b.date && test(i)) out.push({ d: b.date, a: count ? num(l.qty) : num(amt[n]) }); }); });
    return out;
  }
  function moneyIn() { return S.receipts.filter(function (r) { return r.kind !== "month" && r.date; }).map(function (r) { return { d: r.date, a: num(r.amount) }; }); }
  function moneyOut() { var l = S.expenses.filter(function (r) { return r.date; }).map(function (r) { return { d: r.date, b: num(r.amount) }; }); W("paid").forEach(function (r) { if (r.date) l.push({ d: r.date, b: num(r.amount) }); }); W("payroll").forEach(function (r) { var a = T.amount(T.by.payroll, r); if (r.date && a) l.push({ d: r.date, b: num(a) }); }); return l; }
  var LISTS = { visits: "visits", letters: "letters", challans: "challans", credits: "creditnotes", eway: "eways", warranty: "warranties" };
  K.charts16 = function () {
    var o = {}, k = VS.chart16 || "", m, put = function (id, need, x) { if (!need || T.shown([need]).length) o[id] = x; };
    /* the chart somebody came for stands first */
    if ((m = /^t-(\w+)$/.exec(k)) && T.by[m[1]]) { var t = one(m[1]); if (t) o[k] = t; }
    if ((m = /^g-(\w+)$/.exec(k))) { var g = K.itemGroups.filter(function (x) { return x[0] === m[1]; })[0], id = m[1]; if (g) o[k] = { n: g[1], i: K.picName(k), money: 1, unit: "sold, before GST", rows: function () { return sold(function (i) { return K.groupOf(i)[0] === id; }); } }; }
    put("money", "cash", { n: "Money in and out", i: "coins", pair: 1, money: 1, a: "In", b: "Out", rows: function () { return moneyIn().concat(moneyOut()); } });
    put("profit", "profit", { n: "Sales less costs", i: "bars", pair: 1, money: 1, a: "Sales", b: "Costs", rows: function () { return mk(bills(), function (r) { return K.sums(r).taxable; }).concat(mk(S.creditnotes, function (r) { return -K.sums(r).taxable; }), S.purchases.filter(function (r) { return r.date; }).map(function (r) { return { d: r.date, b: K.sums(r).taxable }; }), S.expenses.filter(function (r) { return r.date; }).map(function (r) { return { d: r.date, b: num(r.amount) }; })); } });
    put("sales", "bills", { n: "Sales", i: "invoice", money: 1, unit: "billed, with GST", rows: function () { return mk(bills(), paper); } });
    put("quotes", "quotes", { n: "Quotations", i: "quote", money: 1, unit: "quoted", rows: function () { return mk(S.invoices.filter(function (i) { return i.docType === "QUOTATION"; }), paper); } });
    put("received", "receipts", { n: "Received", i: "cash", money: 1, unit: "received", rows: moneyIn });
    put("buying", "purchases", { n: "Purchase bills", i: "purchase", money: 1, unit: "bought", rows: function () { return mk(S.purchases, paper); } });
    put("spend", "expenses", { n: "Expenses", i: "wallet", money: 1, unit: "spent", rows: function () { return mk(S.expenses, function (r) { return num(r.amount); }); } });
    put("items", "items", { n: "Items sold", i: "boxes", money: 1, unit: "sold, before GST", rows: function () { return sold(function () { return true; }); } });
    put("visits", "visits", { n: "Visits", i: "helmet", unit: "visits", rows: function () { return mk(S.visits); } });
    put("work", "tasks", { n: "Work done", i: "tasks", unit: "entries", rows: function () { return K.events9().filter(function (e) { return e.kind !== "due"; }).map(function (e) { return { d: e.date, a: 1 }; }); } });
    put("staff", "payroll", { n: "Pay", i: "staff", money: 1, unit: "paid to staff", rows: function () { return mk(W("payroll"), function (r) { return num(T.amount(T.by.payroll, r)); }); } });
    put("papers", "letters", { n: "Papers", i: "letter", unit: "letters and agreements", rows: function () { return mk(S.letters).concat(mk(W("mou"))); } });
    put("changes", "history", { n: "Changes saved", i: "clock", unit: "changes", rows: function () { return Y.changes(3000).map(function (x) { return { d: K.iso(new Date(x.t)), a: 1 }; }); } });
    return o;
  };
  var TO = { bills: "sales", quotes: "quotes", receipts: "received", purchases: "buying", expenses: "spend", items: "items", stock: "items", visits: "visits", customers: "sales", suppliers: "buying", collect: "received", counter: "sales", cash: "money", profit: "profit", books: "money", bank: "money", moves: "money", gst: "sales", reports: "profit", overview: "profit", history: "changes", payroll: "staff", staff: "staff", paid: "buying", calendar: "work", today: "work", letters: "papers", billing: "sales" },
    PARTS = { sales: "sales", buying: "buying", stock: "items", money: "money", work: "work", people: "staff", office: "papers", company: "changes" };
  function one(id) {
    if (TO[id]) return null; var t = T.by[id], l = LISTS[id] ? S[LISTS[id]] || [] : t.f ? W(id) : []; if (!l.length) return null;
    var sum = l.some(function (r) { return t.f ? num(T.amount(t, r)) : id === "credits"; });
    return { n: t.name, i: K.picName(id) || "bars", money: sum ? 1 : 0, unit: sum ? "" : t.name.toLowerCase(), rows: function () { return l.filter(function (r) { return r.date || r.created; }).map(function (r) { return { d: r.date || r.created, a: !sum ? 1 : t.f ? num(T.amount(t, r)) : paper(r) }; }); } };
  }
  K.chartKey16 = function (k) { var m = /^p-(\w+)$/.exec(k); if (m) return PARTS[m[1]]; var id = k.replace(/^t-/, ""); return /^g-/.test(k) ? k : TO[id] || (T.by[id] ? "t-" + id : k); };
  K.chart16 = function (k) { k = K.chartKey16(k) || "money"; VS.chart16 = k; if (!K.charts16()[k]) k = VS.chart16 = "money"; if (K.current() === "charts") K.refresh(); else K.nav("charts"); };
  K.pages9.charts = function () {
    var root = h("div", { class: "chart16" }), seen = "";
    return { title: function () { return "Charts"; }, sub: function () { return "By day, week, month or year"; }, el: root, refresh: function () { var k = VS.chart16 || Kit.chartKey() || "money"; if (!K.charts16()[k]) k = "money"; root.innerHTML = Kit.chart(k); seen = k; } };
  };

  /* ---------- 3. VIEW AND SHARE ----------
     a page as rows of words, read from what stands on it. Long lists are read whole where the page knows them */
  K.scan16 = function (root, name) {
    var t = T.by[real(name)], tab = root.querySelector("table"), clean = function (e) { return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }, V = K.views[name], title = t ? t.name : V ? V.title() : "List", s = { title: title, sub: K.biz().name || "", head: [], rows: [] }, each = function (q, f) { Array.prototype.forEach.call(root.querySelectorAll(q), f); };
    if (root.querySelector(".rw16")) { s.head = ["Category", "What is in it", "How many"]; each(".rw16", function (x) { s.rows.push([clean(x.querySelector("b")), clean(x.querySelector("small")), clean(x.querySelector("em"))]); }); }
    else if (root.querySelector(".m9, .rec9, .dcard, ul.flist > li > button")) { s.head = ["Name", "Details", "State", "Amount"]; each(".m9, .rec9:not(.m9), .dcard:not(.m9), ul.flist > li:not(.m9)", function (x) { var b = x.querySelector(".nm") || x.querySelector("b:not(.num)"); if (b) s.rows.push([clean(b), clean(x.querySelector(".sb small") || x.querySelector("small, .sub")), clean(x.querySelector(".pill")), clean(x.querySelector(".am, .num"))]); }); }
    else if (tab) { s.head = Array.prototype.map.call(tab.querySelectorAll("thead th"), clean); each("table tbody tr", function (r) { s.rows.push(Array.prototype.map.call(r.children, clean)); }); }
    else each("dl > div, .kv > *, .bars > div", function (x) { var k = x.children; if (k.length > 1) s.rows.push([clean(k[0]), clean(k[1])]); });
    var w = Math.max.apply(0, [s.head.length].concat(s.rows.map(function (r) { return r.length; }))), i, drop = []; for (i = 0; i < w; i++) if (!s.rows.some(function (r) { return r[i]; })) drop.push(i);
    var cut = function (r) { return r.filter(function (_, n) { return drop.indexOf(n) < 0; }); }; s.head = s.head.length ? cut(s.head) : null; s.rows = s.rows.map(cut); s.sub += (s.sub ? ", " : "") + s.rows.length + " in this list"; return s;
  };

  /* ---------- 4. THE ASSISTANT ---------- */
  function open1(id) { return !!T.by[id] && T.shown([id]).length > 0; }
  function unpaid() { return K.once("unpaid16", function () { return bills().map(function (i) { var p = K.payInfo(i); return { i: i, left: p.left, late: p.left > 0 && i.date ? Math.max(0, K.diffDays(K.today(), K.parse(i.date)) - 30) : 0 }; }).filter(function (x) { return x.left > 0; }).sort(function (a, b) { return b.late - a.late; }); }); }
  function low() { var of = K.stockData().of; return S.items.filter(function (i) { var x = of[i.id]; return x && x.known && x.low; }); }
  function some(l, f) { return l.slice(0, 4).map(f).join(", ") + (l.length > 4 ? " and " + (l.length - 4) + " more" : ""); }
  function waits() { return K.tasks9().filter(function (x) { return !x.on; }); }
  var ASK = { home: ["Who has to pay?", "What needs me today?", "Which stock is low?"], items: ["Which stock is low?", "How do I add items from a PDF?"], stock: ["Which stock is low?"], bills: ["Who has to pay?", "How do I send an invoice?"], quotes: ["Which quotations wait?", "How do I turn it into an invoice?"], amc: ["Which service is due?"], visits: ["Which service is due?"] };
  var help = {
    about: function () {
      var at = K.current() || "home", id = real(at), t = T.by[id], lines, go = [], title = t ? t.name : at === "home" ? "Home" : /^in-|^all$/.test(at) ? "All tools" : at === "create" || at === "create-more" ? "Create" : at === "charts" ? "Charts" : "This page";
      if (at === "home") { var n = waits().length, l = unpaid().filter(function (x) { return x.late; }).length; lines = [n ? plural(n, "thing waits", "things wait") + " for you today." + (l ? " " + plural(l, "bill is", "bills are") + " late." : "") : "Nothing waits for you today."]; go = ["collect", "servicedue", "calendar"]; }
      else if (at === "charts") lines = ["Press a bar to see its numbers.", "Day, week, month and year show the same records in other steps."];
      else if (/^create/.test(at)) lines = ["Press what you want to make. The form opens at once."];
      else if (/^in-|^all$/.test(at)) lines = ["Tools, sorted by what they do. Press one to open it."];
      else if (t) lines = [t.hint.replace(/\.?$/, ".")]; else lines = ["Ask about this page, or where a tool is."];
      return { title: title, lines: lines, go: go.filter(open1), ask: ASK[id] || ["What needs me today?", "Who has to pay?"] };
    },
    pages: function () { return T.shown(T.list.map(function (t) { return t.id; })).map(function (id) { return [id, T.by[id].name, K.picName(id) || "apps"]; }); },
    facts: function () {
      var l = unpaid().filter(function (x) { return x.late; }), f = [(K.biz().name || "J Fire") + ", fire and safety", "Today is " + K.fmtDate(day())], st = function (name, list, of) { var n = {}; list.forEach(function (r) { var s = of(r); if (s) n[s] = (n[s] || 0) + 1; }); if (Object.keys(n).length) f.push(name + ": " + Object.keys(n).map(function (k) { return n[k] + " " + k.toLowerCase(); }).join(", ")); };
      /* an AI gets numbers of things only. No name of a customer leaves the desk: questions about them are answered by the desk itself, above */
      f.push(l.length ? "Late bills: " + l.length + ", the oldest " + l[0].late + " days" : "No bill is late"); f.push("Waiting today: " + plural(waits().length, "thing"));
      f.push("Low stock: " + (some(low(), function (i) { return i.name; }) || "none")); f.push("Service due: " + K.careList().length);
      st("Quotations", S.invoices.filter(function (i) { return i.docType === "QUOTATION"; }), function (i) { return i.status || "Sent"; }); ["orders", "leads", "tasks", "projects", "helpdesk"].forEach(function (id) { if (open1(id)) st(T.by[id].name, W(id), function (r) { return T.stage(T.by[id], r); }); });
      f.push(S.items.length + " items, " + K.everyCustomer().length + " customers"); return f;
    },
    answer: function (q) {
      var t = q.toLowerCase(), l, m, go = function (x) { return x.filter(open1); };
      if ((m = /^(?:please )?(?:add|make|create|assign|set|give)(?: me)?(?: a| the)? ?(?:new )?task(?: to| for|:)? ?(.*)$/i.exec(q)) && open1("tasks") && !(Y.onlySee && Y.onlySee())) { var d = /tomorrow/i.test(m[1]) ? T.plus(1) : day(), n = m[1].replace(/\b(today|tomorrow)\b/ig, "").trim(); setTimeout(function () { K.closeSheet(function () { T.form("tasks", null, { name: n.charAt(0).toUpperCase() + n.slice(1), due: d }); }); }, 700); return { t: "I open the task, filled in. Look at it and press Save.", go: [] }; }
      if (/(who|whom).*(pay|owe|due)|unpaid|collect|owes|overdue/.test(t)) { l = unpaid(); return { t: l.length ? plural(l.length, "bill is", "bills are") + " open: " + some(l, function (x) { return (x.i.custName || "Customer") + " " + K.money(x.left) + (x.late ? ", " + x.late + " days late" : ""); }) + "." : "Everything is paid.", go: go(["collect", "receipts"]) }; }
      if (/low stock|stock is low|out of stock|buy soon|reorder/.test(t)) { l = low(); return { t: l.length ? "Low: " + some(l, function (i) { return i.name; }) + "." : "No counted item is low.", go: go(["stock", "po"]) }; }
      if (/service.*due|due.*service|maintenance|amc/.test(t)) { l = K.careList(); return { t: l.length ? some(l, function (x) { return x.text + ", " + K.rel(T.until(x.date)); }) + "." : "No service is due.", go: go(["servicedue", "amc", "visits"]) }; }
      if (/quotation.*wait|wait.*quotation/.test(t)) { l = S.invoices.filter(function (i) { return i.docType === "QUOTATION" && (i.status || "Sent") === "Sent"; }); return { t: l.length ? "Waiting for an answer: " + some(l, function (i) { return i.custName || "a customer"; }) + "." : "No quotation waits.", go: go(["quotes"]) }; }
      if (/(sold|sales?|billed|earn).*(today|week|month)|today.*(sold|sales?)/.test(t)) { var from = /month/.test(t) ? day().slice(0, 8) + "01" : /week/.test(t) ? T.plus(-6) : day(), v = 0, k = 0; bills().forEach(function (i) { if (i.date >= from && i.date <= day()) { v += K.grandOf(i); k++; } }); return { t: plural(k, "bill") + ", " + K.money(v) + " " + (/month/.test(t) ? "this month" : /week/.test(t) ? "in the last 7 days" : "today") + ".", go: go(["reports", "bills"]) }; }
      if (/needs? me|today|to ?do|waits?\b.*me|what now/.test(t)) { l = waits(); return { t: l.length ? some(l, function (x) { return x.text; }) + "." : "Nothing waits for you today.", go: go(["tasks", "calendar"]) }; }
      if (/turn.*invoice|quotation.*invoice/.test(t)) return { t: "Open the quotation and press Make invoice. Everything is filled in from it.", go: go(["quotes"]) };
      if (/send.*(invoice|bill|quotation)/.test(t)) return { t: "Open it and press Share. Mail and WhatsApp open with the words, and you press send there.", go: go(["bills", "quotes"]) };
      if (/(pdf|picture|photo|image|excel).*item|item.*(pdf|picture|photo|image|excel)/.test(t)) return { t: "On Items press Upload a file. The app reads the names and prices, and you check them before they are added.", go: go(["items"]) };
      return null;
    },
    open: function (id) { K.openTool(id); }
  };

  /* ---------- 5. TOP OF HOME, AND THE LINE AT THE BOTTOM ---------- */
  K.head16 = function () {
    var d = K.parse(day()); return h("div", { class: "h016" }, h("div", null, h("h1", null, "Home"), h("p", null, d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) + (Y.guest ? ", sample records" : ""))),
      h("button", { type: "button", "aria-label": "Search everything", onclick: K.searchSheet }, ic("search")), h("button", { type: "button", onclick: K.editHome }, ic("pencil"), h("span", null, "Edit")));
  };
  var strip = h("div", { id: "strip16" }), TONE = { quotes: "c-red", bills: "c-blue", counter: "c-green", eway: "c-orange", receipts: "c-violet" }, SHORT = { quotes: "Quotation", bills: "Invoice", counter: "Billing", eway: "E-way", receipts: "Payment", visits: "Visit", mail: "Mail", expenses: "Expense", files: "Files", customers: "Customers", items: "Items", collect: "Reminder" }, was = "";
  $("#tabs").after(strip);
  K.strip16 = function () {
    var at = K.current() || "home", small = K.small9(), key, who = $("#s-who");
    /* on a phone above the bar, on a computer in the menu on the left */
    if (innerWidth < 1000 || !who) { if (strip.parentNode !== document.body) $("#tabs").after(strip); } else if (strip.nextElementSibling !== who) who.before(strip);
    if (at === "home" && innerWidth < 1000) {
      var l = T.shown(Object.keys(SHORT)); key = "h" + l.join() + Kit.aiName() + document.documentElement.lang; if (key === was) return; was = key;
      K.fill(strip, h("div", { class: "rt16" }, h("button", { type: "button", "data-khelp": "" }, h("i", { class: "px" }, K.pic("robot")), h("span", { translate: "no" }, Kit.aiName())), l.map(function (id) { return h("button", { type: "button", onclick: function () { K.openTool(id); } }, h("i", { class: TONE[id] || null }, ic(T.by[id].icon)), h("span", null, SHORT[id])); }))); return;
    }
    was = ""; strip.innerHTML = Kit.line();
  };

  /* after every change of page, of width and of language */
  new MutationObserver(function () { K.strip16(); }).observe(document.body, { attributes: true, attributeFilter: ["data-at", "class"] });
  new MutationObserver(function () { K.strip16(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  var wide0 = innerWidth < 1000; addEventListener("resize", function () { if ((innerWidth < 1000) !== wide0) { wide0 = innerWidth < 1000; was = ""; K.strip16(); } });

  /* ---------- 6. WHAT KIT.JS HAS TO KNOW ---------- */
  var sample = null, get = function () { try { return JSON.parse(localStorage.getItem("jfai") || "{}") || {}; } catch (e) { return {}; } };
  if (window.claude && window.claude.use) window.claude.use("sample").then(function (s) { sample = s; }).catch(function () {});
  Kit.init({
    id: "jf", name: "J Fire Desk", logo: window.JF_LOGO, icon: function (n) { return ic(n).outerHTML; }, toast: function (t) { K.toast(t); }, saveFile: function (n, b) { return Y.save({ filename: n, data: b }); },
    sheet: function (t, html, foot) { var box = h("div", { class: "kin16" }); box.innerHTML = html + (foot ? '<div class="kfoot">' + foot + "</div>" : ""); if (document.documentElement.classList.contains("lock") && document.querySelector(".kin16")) K.closeSheet(function () { K.openSheet(t, box, { guard: false }); }); else K.openSheet(t, box, { guard: false }); return box; },
    close: function () { K.closeSheet(); }, charts: function () { return K.charts16(); }, preview: function () { return !!window.claude; }, help: help,
    ai: { start: "Jarvis", page: "", get: get, set: function (o) { try { localStorage.setItem("jfai", JSON.stringify(Object.assign(get(), o))); } catch (e) {} }, changed: function () { was = ""; K.strip16(); },
      get claude() { return sample ? function (x) { return sample.json(x.system + "\n\nAnswer with one JSON object and nothing else, in the form of this JSON Schema. Use \"\" for what does not apply.\n" + JSON.stringify(x.schema) + "\n\n" + x.input, { modelTier: "default", cache: false }); } : null; },
      claudeNote: "Uses your own Claude plan, here in this private preview", get relay() { return !window.claude && /^https?:$/.test(location.protocol) ? "/api/ai" : ""; } }
  });
  K.aiPanel16 = function () { var s = h("section", { class: "box" }); s.innerHTML = Kit.settings(); return s; };
  K.installPanel16 = function () { return h("section", { class: "box" }, h("div", { class: "boxhd" }, h("h2", null, "Install on this phone")), h("p", { class: "note" }, "The desk gets its own icon and opens without the lines of the browser."), h("div", { class: "actions" }, h("button", { type: "button", class: "btn primary", "data-kinstall": "" }, ic("download"), "Install"))); };
});

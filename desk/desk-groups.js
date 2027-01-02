/* ==========================================================
   CATEGORIES AND SUB CATEGORIES, new in version 1.15
   Items and tools stand in categories, and each category in sub categories.

   An item keeps its own category (cat, sub) once somebody saved it. Until then the app works it out from the name, so no record has to be changed.

   PARTS
   1  The categories of the items
   2  Which category an item belongs to
   3  The Items page in groups
   4  Category and sub category in the form of an item
   5  The sub categories of the tools
   6  Going into a category and back, also with the Back button of a phone
   7  The Settings page in groups
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, S = K.S, VS = K.VS;

  /* ---------- 1. THE CATEGORIES OF THE ITEMS ---------- */
  var G = [
    ["ext", "Fire extinguishers", "fire-extinguisher", [["abc", "ABC powder"], ["co2", "CO2"], ["other", "DCP, foam and water"], ["care", "Refilling and testing"], ["parts", "Parts and powder"]]],
    ["alarm", "Fire alarm", "siren", [["panel", "Panels"], ["detect", "Detectors and sounders"], ["fit", "Installation"]]],
    ["hydrant", "Hydrant and sprinkler", "droplets", [["hose", "Hose and valves"], ["sprinkler", "Sprinklers"], ["fit", "Installation"]]],
    ["pump", "Fire pumps", "gauge", [["electric", "Electric"], ["diesel", "Diesel"]]],
    ["ppe", "Safety wear", "hard-hat", [["head", "Helmets and shields"], ["eyes", "Goggles and ear plugs"], ["mask", "Masks"], ["glove", "Gloves"], ["foot", "Shoes and gum boots"], ["height", "Belts for heights"]]],
    ["sign", "Signs and emergency", "signpost", [["sign", "Signs and marking"], ["first", "Emergency items"]]],
    ["audit", "Audit and contracts", "clipboard-check", [["audit", "Audit and NOC"], ["amc", "Yearly maintenance"]]],
    ["none", "Not grouped yet", "shapes", [["none", "Choose a category for these"]]]
  ], BY = {};
  G.forEach(function (g) { BY[g[0]] = g; });

  /* ---------- 2. WHICH CATEGORY AN ITEM BELONGS TO ----------
     The first line that fits the name counts, so what is worn stands before what is fought with */
  var RULES = [
    [/helmet|face shield|hand shield|visor/, "ppe", "head"], [/goggle|ear ?plug|ear ?muff|spectacle/, "ppe", "eyes"], [/mask|respirator/, "ppe", "mask"], [/glove/, "ppe", "glove"], [/gum ?boot|shoe/, "ppe", "foot"],
    [/safety belt|harness|lanyard|shoulder pad/, "ppe", "height"],
    [/first aid|blanket|emergency light|sand bucket/, "sign", "first"], [/\bsign\b|signage|zebra|marking|sticker/, "sign", "sign"],
    [/\bnoc\b|audit/, "audit", "audit"], [/annual maintenance|\bamc\b|yearly maintenance/, "audit", "amc"],
    [/(alarm|detector).*(install|testing)/, "alarm", "fit"], [/alarm panel|\bpanel\b/, "alarm", "panel"], [/detector|call point|sounder|hooter|siren/, "alarm", "detect"],
    [/(hydrant|sprinkler).*install/, "hydrant", "fit"], [/sprinkler/, "hydrant", "sprinkler"],
    [/diesel.*pump|pump.*(diesel|engine)/, "pump", "diesel"], [/pump/, "pump", "electric"],
    [/discharge hose|pressure gauge|extinguisher valve|dry powder|safety pin/, "ext", "parts"],
    [/hydrant|\bhose\b|landing valve|branch pipe|nozzle/, "hydrant", "hose"],
    [/extinguisher (refilling|yearly)|hydraulic pressure test/, "ext", "care"], [/\bco2\b/, "ext", "co2"], [/\babc\b/, "ext", "abc"], [/extinguisher|\bdcp\b/, "ext", "other"]
  ];
  K.groupGuess = function (name) { var n = String(name || "").toLowerCase(), r = RULES.filter(function (x) { return x[0].test(n); })[0]; return r ? [r[1], r[2]] : ["none", "none"]; };
  K.groupOf = function (i) { return i.cat && BY[i.cat] ? [i.cat, i.sub || ""] : K.groupGuess(i.name); };
  K.itemGroups = G;
  function subOf(i, g) { var s = K.groupOf(i)[1]; return g[3].some(function (x) { return x[0] === s; }) ? s : g[3][0][0]; }
  /* new or refill, seen on the row */
  K.tagOf = function (i) { var n = String(i.name || "").toLowerCase(); return K.groupOf(i)[0] !== "ext" ? "" : /refill\)|\brefill\b/.test(n) ? "Refill" : (i.kind || "Equipment") === "Equipment" ? "New" : ""; };

  /* ---------- 3. THE ITEMS PAGE IN GROUPS ---------- */
  /* names beside each other, each a word of its own for the other languages */
  function names(l) { return h("small", null, l.map(function (x, i) { return [i ? ", " : null, h("span", null, x)]; })); }
  K.names15 = names;
  function count(n) { return n + (n === 1 ? " item" : " items"); }
  /* rows: the items that fit, in their order. list(rows): how the page draws them. null: the page shows its plain list */
  K.groupItems = function (rows, list, redraw, searching) {
    var at = VS.cat15 || "", small = K.small9(); if (at === "az" || searching) return null;
    var to = function (id) { return function () { K.go15("items", id); }; }, has = {}; rows.forEach(function (i) { var c = K.groupOf(i)[0]; (has[c] = has[c] || []).push(i); });
    var shown = G.filter(function (g) { return has[g[0]]; });
    if (small && !at) return h("div", { class: "rws16" }, shown.map(function (g) {
      return K.row16({ pic: "g-" + g[0], name: g[1], n: has[g[0]].length, chart: "g-" + g[0], go: to(g[0]), sub: names(g[3].filter(function (s) { return has[g[0]].some(function (i) { return subOf(i, g) === s[0]; }); }).map(function (s) { return s[1]; })) });
    }).concat(K.row16({ pic: "g-az", name: "All items", n: rows.length, chart: "items", go: to("az"), sub: "One list, A to Z" })));
    if (!shown.length) return null;
    var g = shown.filter(function (x) { return x[0] === at; })[0] || shown[0], mine = has[g[0]], subs = g[3].map(function (s) { return [s[0], s[1], mine.filter(function (i) { return subOf(i, g) === s[0]; })]; }).filter(function (s) { return s[2].length; });
    var jump = function (id) { return function () { var e = document.getElementById("sub15-" + id); if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY - (small ? 62 : 90), behavior: "smooth" }); }; };
    var body = subs.map(function (s) { return h("section", { class: "sub15" }, h("h3", { id: "sub15-" + s[0] }, s[1], h("small", null, s[2].length)), list(s[2])); });
    if (small) return h("div", { class: "in15" }, h("div", { class: "hd15" }, h("button", { type: "button", "aria-label": "All categories", onclick: to("") }, ic("arrow-left")), h("i", { class: "p16" }, K.pic("g-" + g[0])), h("b", null, g[1]), h("small", null, count(mine.length))),
      subs.length > 1 ? h("div", { class: "jump15" }, subs.map(function (s) { return h("button", { type: "button", onclick: jump(s[0]) }, s[1], h("small", null, s[2].length)); })) : null, body);
    return h("div", { class: "wide15" }, h("nav", { class: "tree15 box", "aria-label": "Categories" }, shown.map(function (x) {
      var on = x === g; return h("div", null, h("button", { type: "button", "aria-current": on ? "true" : null, onclick: to(x[0]) }, K.pic("g-" + x[0]), h("span", null, x[1]), h("small", null, has[x[0]].length)), on ? subs.map(function (s) { return h("button", { type: "button", class: "s15", onclick: jump(s[0]) }, h("span", null, s[1]), h("small", null, s[2].length)); }) : null);
    }), h("button", { type: "button", onclick: to("az") }, K.pic("g-az"), h("span", null, "All items, A to Z"), h("small", null, rows.length))), h("div", { class: "in15" }, h("div", { class: "hd15" }, h("i", { class: "p16" }, K.pic("g-" + g[0])), h("b", null, g[1]), h("small", null, count(mine.length))), body));
  };
  /* from the plain list back to the groups */
  K.groupBack = function (redraw) { return VS.cat15 === "az" ? h("div", { class: "hd15" }, h("button", { type: "button", "aria-label": "All categories", onclick: function () { K.go15("items", ""); } }, ic("arrow-left")), h("i", { class: "p16" }, K.pic("g-az")), h("b", null, "All items, A to Z")) : ""; };

  /* ---------- 4. CATEGORY AND SUB CATEGORY IN THE FORM OF AN ITEM ----------
     The app suggests both while the name is typed. A choice of the person stays */
  K.groupPick = function (d, name) {
    var hand = !!d.cat, at = K.groupOf(d), c = h("select", { id: "it-cat" }), s = h("select", { id: "it-sub" }), note = h("p", { class: "note say15" });
    function opts(el, l, v) { el.replaceChildren.apply(el, l.map(function (x) { return h("option", { value: x[0], selected: x[0] === v ? "" : null }, x[1]); })); el.value = v; }
    function draw() { opts(c, G, at[0]); var g = BY[at[0]]; if (!g[3].some(function (x) { return x[0] === at[1]; })) at[1] = g[3][0][0]; opts(s, g[3], at[1]); note.replaceChildren(ic(hand ? "check" : "zap"), h("span", null, hand ? "Chosen by you" : at[0] === "none" ? "Type the name, and the app suggests both" : "Suggested from the name. Change it if it is wrong")); }
    c.addEventListener("change", function () { hand = true; at = [c.value, ""]; draw(); }); s.addEventListener("change", function () { hand = true; at = [c.value, s.value]; draw(); });
    name.addEventListener("input", function () { if (!hand) { at = K.groupGuess(name.value); draw(); } });
    draw();
    return { el: h("div", { class: "pick15" }, h("div", { class: "grid2" }, K.fld("Category", c), K.fld("Sub category", s)), note), get: function () { return at[0] === "none" ? {} : { cat: at[0], sub: at[1] }; } };
  };

  /* ---------- 5. THE SUB CATEGORIES OF THE TOOLS ---------- */
  K.SUBS15 = {
    sales: [["Customers", "leads customers prices campaigns"], ["Quotations and orders", "quotes orders online proforma"], ["Invoices", "bills counter repeats credits"], ["Payments", "receipts collect advances commission"], ["Delivery", "challans eway"]],
    buying: [["Suppliers and orders", "suppliers rfq po"], ["Bills and payments", "purchases paid returns"]],
    stock: [["Items", "items stock batches"], ["Stores", "places transfers"], ["Making", "boms production quality"]],
    money: [["Cash and bank", "cash moves bank cheques cashplan vouchers"], ["Profit and spending", "profit expenses budgets loans assets"], ["Books and tax", "books journal gst tds tally check"]],
    work: [["Projects", "projects tasks timesheets calendar"], ["Service", "visits amc servicedue units warranty helpdesk"], ["Vehicles and rentals", "vehicles bookings"]],
    people: [["Staff and attendance", "staff attendance leave shifts"], ["Pay", "payroll claims"], ["Hiring", "hiring reviews"]],
    office: [["Mail and letters", "mail letters mou texts"], ["Papers", "files billing"], ["Team work", "approvals notices tools"]],
    company: [["Company", "about branches reports"], ["Team", "team history"], ["Set up", "settings choose import backup works"]]
  };
  /* the tools of a part in their sub categories: [[name, ids]]. What stands nowhere comes last */
  K.subsOf = function (part, ids) {
    var left = ids.slice(), out = (K.SUBS15[part] || []).map(function (s) { var l = s[1].split(" ").filter(function (id) { var n = left.indexOf(id); if (n < 0) return false; left.splice(n, 1); return true; }); return [s[0], l]; }).filter(function (s) { return s[1].length; });
    if (left.length) out.push(["More", left]); return out;
  };

  /* ---------- 6. GOING INTO A CATEGORY AND BACK ----------
     On a phone an open category is a step of its own, so Back leads to the categories and not away from the page */
  var KEY = { items: "cat15", settings: "setTab" }, want = "";
  function lock() { return document.documentElement.classList.contains("lock"); }
  function kept(page) { var s = history.state; return s && s.c15 && s.c15[0] === page ? s.c15[1] : ""; }
  K.in15 = function () { return !!(KEY[K.current()] && kept(K.current())); };
  K.go15 = function (page, id) {
    if (K.small9()) {
      if (!id && kept(page)) return history.back();
      if (id) history[kept(page) ? "replaceState" : "pushState"]({ c15: [page, id] }, "");
    }
    VS[KEY[page]] = id; K.refresh(); if (K.small9()) scrollTo(0, 0);
  };
  /* a page opens: at its categories, or where it was left */
  K.land15 = function (page) { if (!KEY[page]) return; VS[KEY[page]] = want || kept(page); if (want && K.small9()) history.replaceState({ c15: [page, want] }, ""); want = ""; };
  addEventListener("popstate", function () {
    var p = K.current(); if (lock() || !KEY[p] || (location.hash.slice(1) || "home") !== p || !K.small9()) return;
    var id = kept(p); if ((VS[KEY[p]] || "") === id) return; VS[KEY[p]] = id; K.refresh(); scrollTo(0, 0);
  });

  /* ---------- 7. THE SETTINGS PAGE IN GROUPS ----------
     category, name, sign, its settings: [id, name, words to find it by] */
  var C = [
    ["look", "Look and Home", "palette", [["colours", "Colours and background", "look dark light glass liquid theme colour"], ["letters", "Size of the letters", "font text bigger smaller"], ["lang", "Language", "tamil hindi telugu kannada english second language on papers"], ["home", "Boxes on Home", "widgets tiles edit"], ["clock", "Clock, weather and logo", "time place temperature"], ["install", "Install on this phone", "app icon home screen download mobile"]]],
    ["ai", "AI assistant", "zap", [["ai", "Name, and which AI answers", "jarvis claude groq gemini openrouter key robot assistant name"]]],
    ["firm", "Company", "building", [["details", "Company details", "name address phone email website gstin pan tagline"], ["bank", "Bank details", "account ifsc branch"], ["kind", "Your business", "kind questions"]]],
    ["papers", "Papers", "file-text", [["design", "Design of papers", "letterhead logo colour columns sections rate shapes"], ["sizes", "Paper sizes", "a4 a5 roll letter"], ["numbers", "Numbers", "next invoice quotation number reference"], ["terms", "Usual terms", "terms conditions subject valid days"], ["wording", "Declaration and warranty", "wording footer"], ["sign", "Signature and seal", "stamp print"]]],
    ["things", "Items and tools", "tags", [["list", "Who changes items", "item list add prices rights"], ["units", "Units", "nos kg metre gst code"], ["tools", "Tools you see", "hide show choose menu"], ["sample", "Sample items", "try example"]]],
    ["money", "Money", "indian-rupee", [["upi", "UPI code", "qr payment payee"], ["profit", "Profit", "net gross cost goods"], ["eway", "E-way bill limit", "eway transport"]]],
    ["team", "Team and approvals", "users", [["login", "Login and team", "google drive people add person check"], ["approve", "Approvals", "check approve draft"], ["guest", "Guest login", "see as user admin"]]],
    ["mail", "Mail and backup", "mail", [["mails", "Automatic mails", "weekly review warranty reminder"], ["texts", "Message texts", "whatsapp words reminder"], ["backup", "Backup", "copy save restore"]]],
    ["help", "Guide and help", "circle-question-mark", [["guide", "Guide, questions, contact", "help bug contact first steps"]]]
  ];
  K.settingCats = C;
  /* names these places had before version 1.15 */
  var OLD = { "Look and size": "colours", Home: "home", Company: "details", "Your business": "kind", "Numbers and terms": "numbers", "Design of papers": "design", "Paper sizes": "sizes", "Signature and seal": "sign", Money: "upi", Approvals: "approve", "Login and team": "login", Mails: "mails", "Guide and help": "guide" };
  function mayOpen(id) { return id === "guest" ? window.JF_SYNC.state().guest : id === "sample" ? K.isAdmin() : true; }
  function subsNow(c) { return c[3].filter(function (s) { return mayOpen(s[0]); }); }
  function catOf(id) { return C.filter(function (c) { return c[3].some(function (s) { return s[0] === id; }); })[0]; }
  /* opens one setting from anywhere */
  K.goSetting = function (id) { id = OLD[id] || id; if (!catOf(id)) id = ""; if (K.current() === "settings" && !lock()) return K.go15("settings", id); want = id; K.nav("settings"); if (K.current() === "settings" && want) { want = ""; K.go15("settings", id); } };
  K.findSetting = function (s) { var w = s.trim().toLowerCase().split(/\s+/), out = []; C.forEach(function (c) { subsNow(c).forEach(function (x) { var t = (c[1] + " " + x[1] + " " + x[2]).toLowerCase(); if (w.every(function (y) { return t.indexOf(y) >= 0; })) out.push([x[0], x[1], c[1], c[2]]); }); }); return out; };
  /* a panel of which only some boxes show. The others stay as they are, so Save never loses what stands in them */
  K.only15 = function (keys, el) { return h("div", { class: "only15", "data-only": keys }, el); };
  K.settingsFrame = function (page, open) {
    var root = h("div", { class: "set15" }), q = h("input", { type: "search", class: "search", id: "set-q", placeholder: "Find a setting", "aria-label": "Find a setting" }), hits = h("div", { class: "hits15", hidden: true }), nav = h("div"), body = h("div", { class: "in15" }), key = "";
    var to = function (id) { return function () { q.value = ""; K.go15("settings", id); }; };
    function find() { var l = q.value.trim() ? K.findSetting(q.value) : []; hits.hidden = !q.value.trim(); K.fill(hits, l.length ? l.slice(0, 8).map(function (x) { return h("button", { type: "button", onclick: to(x[0]) }, ic(x[3]), h("span", null, h("b", null, x[1]), h("small", null, x[2]))); }) : h("p", { class: "note" }, "No setting has this name.")); nav.hidden = body.hidden = !hits.hidden && K.small9(); }
    q.addEventListener("input", find); root.append(h("div", { class: "find15" }, q, hits), nav, body);
    return { el: root, refresh: function () {
      var small = K.small9(), id = VS.setTab || ""; if (OLD[id]) id = OLD[id]; if (id && (!catOf(id) || !mayOpen(id))) id = ""; if (!id && !small) id = "colours";
      var k = [id, small, K.isAdmin(), document.documentElement.lang].join(); find(); if (k === key) return; key = k;
      root.classList.toggle("wide15", !small); root.classList.toggle("at15", !!id); var c = id && catOf(id);
      if (small) K.fill(nav, id ? h("div", { class: "in15" }, h("div", { class: "hd15" }, h("button", { type: "button", "aria-label": "All categories", onclick: to("") }, ic("arrow-left")), h("i", { class: "p16" }, K.pic("c-" + c[0])), h("b", null, c[1])),
        subsNow(c).length > 1 ? h("div", { class: "jump15" }, subsNow(c).map(function (s) { return h("button", { type: "button", "aria-pressed": String(s[0] === id), onclick: to(s[0]) }, s[1]); })) : null)
        : h("div", { class: "rws16" }, C.map(function (c) { var l = subsNow(c); return K.row16({ pic: "c-" + c[0], name: c[1], n: l.length, go: to(l[0][0]), sub: names(l.map(function (s) { return s[1]; })) }); })));
      else K.fill(nav, h("nav", { class: "tree15 box", "aria-label": "Categories" }, C.map(function (x) { var on = x === c, l = subsNow(x); return h("div", null, h("button", { type: "button", "aria-expanded": String(on), class: on ? "on" : "", onclick: to(l[0][0]) }, K.pic("c-" + x[0]), h("span", null, x[1]), h("small", null, l.length)), on && l.length > 1 ? l.map(function (s) { return h("button", { type: "button", class: "s15", "aria-current": s[0] === id ? "true" : null, onclick: to(s[0]) }, h("span", null, s[1])); }) : null); })));
      open(id);
      if (small) K.fill(body, id ? page : null); else K.fill(body, h("div", { class: "hd15" }, h("i", { class: "p16" }, K.pic("c-" + c[0])), h("b", null, c[3].filter(function (s) { return s[0] === id; })[0][1]), h("small", null, c[1])), page);
    } };
  };
});

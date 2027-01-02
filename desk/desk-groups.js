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
  /* since 1.17: ten categories with one short name each, as dealers and the fire codes sort these goods. A company can add, rename and take out categories and their parts */
  var BASE = [
    ["ext", "Extinguishers", "fire-extinguisher", [["abc", "ABC powder"], ["co2", "CO2"], ["other", "Water and foam"], ["clean", "Clean agent"], ["trolley", "Trolley"], ["auto", "Automatic"]]],
    ["refill", "Refilling", "refresh-cw", [["refill", "Refills"], ["test", "Pressure test"], ["powder", "Powder and gas"], ["parts", "Spare parts"]]],
    ["alarm", "Fire alarm", "siren", [["panel", "Panels"], ["detect", "Detectors"], ["call", "Call points"], ["sound", "Sounders"], ["fit", "Cables and fitting"]]],
    ["hydrant", "Hydrant", "droplets", [["valve", "Valves"], ["hose", "Hoses"], ["reel", "Hose reels"], ["branch", "Branch pipes"], ["box", "Hose boxes"], ["fit", "Pipes and fitting"]]],
    ["sprinkler", "Sprinkler", "droplet", [["head", "Sprinkler heads"], ["valve", "Valves"], ["fit", "Pipes and fitting"]]],
    ["pump", "Pumps", "gauge", [["electric", "Electric"], ["diesel", "Diesel"], ["jockey", "Jockey"], ["panel", "Pump panels"]]],
    ["gas", "Suppression", "flame", [["gas", "Gas systems"], ["kitchen", "Kitchen systems"], ["mist", "Water mist"], ["foam", "Foam systems"]]],
    ["ppe", "Safety wear", "hard-hat", [["head", "Head"], ["eyes", "Face and eyes"], ["ears", "Ears"], ["mask", "Breathing"], ["glove", "Hands"], ["foot", "Feet"], ["height", "Falls and body"]]],
    ["sign", "Emergency", "signpost", [["exit", "Exit signs"], ["sign", "Safety signs"], ["floor", "Floor marking"], ["light", "Emergency lights"], ["first", "First aid"], ["blanket", "Blankets and buckets"]]],
    ["audit", "Services", "clipboard-check", [["fit", "Installation"], ["amc", "Yearly maintenance"], ["audit", "Fire audit"], ["noc", "NOC papers"], ["train", "Training"]]],
    ["none", "Not grouped yet", "shapes", [["none", "Choose a category for these"]]]
  ], G = [], BY = {}, last = null;
  /* what the company changed: names { id or id/part: name }, off [ids], add [[id, name, [[part, name]]]], parts { id: [[part, name]] } */
  function own() { return (S.desk9 && S.desk9.cats17) || {}; }
  function live() {
    var o = own(), k = JSON.stringify(o); if (k === last) return G; last = k; var N = o.names || {}, off = o.off || [], parts = o.parts || {};
    var all = BASE.slice(0, -1).concat((o.add || []).map(function (c) { return [c[0], c[1], "shapes", c[2].length ? c[2] : [["all", "All"]], true]; }), BASE.slice(-1));
    G.length = 0; Object.keys(BY).forEach(function (x) { delete BY[x]; });
    all.forEach(function (c) { if (off.indexOf(c[0]) >= 0) return; var g = [c[0], N[c[0]] || c[1], c[2], c[3].concat(parts[c[0]] || []).filter(function (p) { return off.indexOf(c[0] + "/" + p[0]) < 0; }).map(function (p) { return [p[0], N[c[0] + "/" + p[0]] || p[1]]; }), !!c[4]]; if (!g[3].length) g[3] = [["all", "All"]]; G.push(g); BY[g[0]] = g; });
    return G;
  }
  live();

  /* ---------- 2. WHICH CATEGORY AN ITEM BELONGS TO ----------
     The first line that fits the name counts, so what is worn stands before what is fought with */
  var RULES = [
    [/helmet/, "ppe", "head"], [/face shield|hand shield|visor|goggle|spectacle/, "ppe", "eyes"], [/ear ?plug|ear ?muff/, "ppe", "ears"], [/mask|respirator/, "ppe", "mask"], [/glove/, "ppe", "glove"], [/gum ?boot|shoe/, "ppe", "foot"],
    [/safety belt|harness|lanyard|shoulder pad|jacket|apron|coverall/, "ppe", "height"],
    [/first aid/, "sign", "first"], [/fire blanket|blanket|bucket/, "sign", "blanket"], [/emergency (light|lamp)/, "sign", "light"], [/exit/, "sign", "exit"], [/zebra|floor mark|marking/, "sign", "floor"], [/\bsign\b|signage|sticker|photo ?lum/, "sign", "sign"],
    [/\bnoc\b/, "audit", "noc"], [/audit|inspection/, "audit", "audit"], [/training|drill|demo/, "audit", "train"], [/annual maintenance|\bamc\b|yearly maintenance|extinguisher yearly/, "audit", "amc"],
    [/(alarm|detector|hydrant|sprinkler|extinguisher|system).*install|installation/, "audit", "fit"],
    [/alarm panel|fire panel|repeater/, "alarm", "panel"], [/call point|break glass|\bmcp\b/, "alarm", "call"], [/sounder|hooter|siren|strobe/, "alarm", "sound"], [/detector|beam/, "alarm", "detect"], [/alarm.*(cable|test)|fire cable/, "alarm", "fit"],
    [/gas (flood|suppress|release)|fm ?-?200|novec|suppression/, "gas", "gas"], [/kitchen (hood|system)|wet chemical system/, "gas", "kitchen"], [/water mist/, "gas", "mist"], [/foam (system|maker|concentrate|monitor)/, "gas", "foam"],
    [/sprinkler.*valve|alarm valve/, "sprinkler", "valve"], [/sprinkler/, "sprinkler", "head"],
    [/jockey/, "pump", "jockey"], [/pump.*panel|panel.*pump/, "pump", "panel"], [/diesel.*pump|pump.*(diesel|engine)/, "pump", "diesel"], [/pump/, "pump", "electric"], [/\bpanel\b/, "alarm", "panel"],
    [/hydraulic|pressure test/, "refill", "test"], [/discharge hose|pressure gauge|extinguisher valve|safety pin|squeeze/, "refill", "parts"], [/dry powder|refill charge|nitrogen|co2 gas/, "refill", "powder"], [/refill/, "refill", "refill"],
    [/hose ?reel/, "hydrant", "reel"], [/hose ?box/, "hydrant", "box"], [/branch pipe|nozzle|monitor/, "hydrant", "branch"], [/landing valve|hydrant valve|butterfly|gate valve|non return/, "hydrant", "valve"], [/\bhose\b|coupling/, "hydrant", "hose"], [/hydrant|\bms pipe|\bgi pipe/, "hydrant", "fit"],
    [/modular|ceiling mount|automatic/, "ext", "auto"], [/trolley|wheeled|\b(20|25|45|50|75) ?kg\b/, "ext", "trolley"], [/clean agent|hcfc|fe ?36/, "ext", "clean"], [/foam|water/, "ext", "other"], [/\bco2\b/, "ext", "co2"], [/\babc\b|\bdcp\b|powder/, "ext", "abc"], [/extinguisher/, "ext", "abc"]
  ];
  /* what was saved before version 1.17 stood in seven categories. No record is changed: the old place is read as the new one */
  var OLD17 = { "hydrant/sprinkler": ["sprinkler", "head"], "hydrant/fit": ["audit", "fit"], "alarm/fit": ["audit", "fit"], "sign/first": 1, "sign/sign": 1, "ext/care": 1, "ext/parts": 1, "ext/other": 1, "ext/abc": 1, "ext/co2": 1, "alarm/detect": 1, "hydrant/hose": 1, "ppe/eyes": 1, "ppe/head": 1, "audit/audit": 1, "pump/electric": 1 };
  K.groupGuess = function (name) { live(); var n = String(name || "").toLowerCase(), r = RULES.filter(function (x) { return x[0].test(n) && BY[x[1]]; })[0]; return r ? [r[1], r[2]] : ["none", "none"]; };
  K.groupOf = function (i) {
    live(); if (!i.cat || !BY[i.cat]) return K.groupGuess(i.name);
    var o = !i.c17 && OLD17[i.cat + "/" + (i.sub || "")]; if (o && o !== 1) return o; if (o) { var g = K.groupGuess(i.name); if (g[0] !== "none" && (g[0] === i.cat || (i.cat === "ext" && g[0] === "refill"))) return g; if (i.cat === "ext" && i.sub === "care") return ["refill", "refill"]; if (i.cat === "ext" && i.sub === "parts") return ["refill", "parts"]; }
    return [i.cat, i.sub || ""];
  };
  K.itemGroups = G; K.liveGroups = live; K.baseGroups = BASE;
  /* the picture of a category: its own, or one that fits the name somebody gave it */
  K.catPic = function (g) { return K.hasPic("g-" + g[0]) ? "g-" + g[0] : window.ISO.item(g[1], "boxes"); };
  function subOf(i, g) { var s = K.groupOf(i)[1]; return g[3].some(function (x) { return x[0] === s; }) ? s : g[3][0][0]; }
  K.subOf17 = subOf;
  /* new or refill, seen on the row */
  K.tagOf = function (i) { var n = String(i.name || "").toLowerCase(); var g = K.groupOf(i)[0]; return g !== "ext" && g !== "refill" ? "" : /refill/.test(n) ? "Refill" : g === "ext" && (i.kind || "Equipment") === "Equipment" ? "New" : ""; };

  /* ---------- 3. THE ITEMS PAGE IN GROUPS ---------- */
  /* names beside each other, each a word of its own for the other languages */
  function names(l) { return h("small", null, l.map(function (x, i) { return [i ? ", " : null, h("span", null, x)]; })); }
  K.names15 = names;
  function count(n) { return n + (n === 1 ? " item" : " items"); }
  /* rows: the items that fit, in their order. list(rows): how the page draws them. null: the page shows its plain list */
  K.groupItems = function (rows, list, redraw, searching) {
    live(); var at = VS.cat15 || "", small = K.small9(); if (at === "az" || searching) return null;
    var to = function (id) { return function () { K.go15("items", id); }; }, has = {}; rows.forEach(function (i) { var c = K.groupOf(i)[0]; (has[c] = has[c] || []).push(i); });
    var shown = G.filter(function (g) { return has[g[0]]; });
    /* since 1.17 a phone shows the categories five in a row, and under them every item, five in a row */
    if (small) return phone(rows, list, at, has, to);
    if (!shown.length) return null;
    var g = shown.filter(function (x) { return x[0] === at; })[0] || shown[0], mine = has[g[0]], subs = g[3].map(function (s) { return [s[0], s[1], mine.filter(function (i) { return subOf(i, g) === s[0]; })]; }).filter(function (s) { return s[2].length; });
    var jump = function (id) { return function () { var e = document.getElementById("sub15-" + id); if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY - (small ? 62 : 90), behavior: "smooth" }); }; };
    var body = subs.map(function (s) { return h("section", { class: "sub15" }, h("h3", { id: "sub15-" + s[0] }, s[1], h("small", null, s[2].length)), list(s[2])); });
    return h("div", { class: "wide15" }, h("nav", { class: "tree15 box", "aria-label": "Categories" }, shown.map(function (x) {
      var on = x === g; return h("div", null, h("button", { type: "button", "aria-current": on ? "true" : null, onclick: to(x[0]) }, K.pic("g-" + x[0]), h("span", null, x[1]), h("small", null, has[x[0]].length)), on ? subs.map(function (s) { return h("button", { type: "button", class: "s15", onclick: jump(s[0]) }, h("span", null, s[1]), h("small", null, s[2].length)); }) : null);
    }), h("button", { type: "button", onclick: to("az") }, K.pic("g-az"), h("span", null, "All items, A to Z"), h("small", null, rows.length))), h("div", { class: "in15" }, h("div", { class: "hd15" }, h("i", { class: "p16" }, K.pic("g-" + g[0])), h("b", null, g[1]), h("small", null, count(mine.length))), body));
  };
  function phone(rows, list, at, has, to) {
    var shown = G.filter(function (g) { return g[0] !== "none" || has.none; }), one = shown.filter(function (g) { return g[0] === at; })[0], sec = function (id, t, l) { return h("section", { class: "sub15" }, h("h3", { id: "sub15-" + id }, t, h("small", null, l.length)), list(l)); };
    return h("div", { class: "in15 in17" }, h("div", { class: "ct17", role: "group", "aria-label": "Categories" }, shown.map(function (g) { return h("button", { type: "button", "aria-pressed": String(g === one), class: has[g[0]] ? null : "no", onclick: to(g === one ? "" : g[0]) }, K.pic(K.catPic(g)), h("span", null, g[1])); })),
      one ? (has[one[0]] ? one[3].map(function (s) { var l = has[one[0]].filter(function (i) { return subOf(i, one) === s[0]; }); return l.length ? sec(s[0], s[1], l) : null; }) : h("p", { class: "note" }, "No item stands here yet.")) : shown.filter(function (g) { return has[g[0]]; }).map(function (g) { return sec(g[0], g[1], has[g[0]]); }));
  }
  /* from the plain list back to the groups */
  K.groupBack = function (redraw) { return VS.cat15 === "az" ? h("div", { class: "hd15" }, h("button", { type: "button", "aria-label": "All categories", onclick: function () { K.go15("items", ""); } }, ic("arrow-left")), h("i", { class: "p16" }, K.pic("g-az")), h("b", null, "All items, A to Z")) : ""; };

  /* ---------- 4. CATEGORY AND SUB CATEGORY IN THE FORM OF AN ITEM ----------
     The app suggests both while the name is typed. A choice of the person stays */
  K.groupPick = function (d, name) {
    var hand = !!d.cat, at = K.groupOf(d), c = h("select", { id: "it-cat" }), s = h("select", { id: "it-sub" }), note = h("p", { class: "note say15" });
    function opts(el, l, v) { el.replaceChildren.apply(el, l.map(function (x) { return h("option", { value: x[0], selected: x[0] === v ? "" : null }, x[1]); })); el.value = v; }
    function draw() { live(); opts(c, G, at[0]); var g = BY[at[0]]; if (!g[3].some(function (x) { return x[0] === at[1]; })) at[1] = g[3][0][0]; opts(s, g[3], at[1]); note.replaceChildren(ic(hand ? "check" : "zap"), h("span", null, hand ? "Chosen by you" : at[0] === "none" ? "Type the name, and the app suggests both" : "Suggested from the name. Change it if it is wrong")); }
    c.addEventListener("change", function () { hand = true; at = [c.value, ""]; draw(); }); s.addEventListener("change", function () { hand = true; at = [c.value, s.value]; draw(); });
    name.addEventListener("input", function () { if (!hand) { at = K.groupGuess(name.value); draw(); } });
    draw();
    return { el: h("div", { class: "pick15" }, h("div", { class: "grid2" }, K.fld("Category", c), K.fld("Sub category", s)), note), get: function () { return at[0] === "none" ? {} : { cat: at[0], sub: at[1], c17: 1 }; } };
  };

  /* ---------- 5. THE SUB CATEGORIES OF THE TOOLS ---------- */
  /* since 1.17 the tools stand in six groups of five, so they need no sub categories. What a company shows besides stands in the group Others */
  K.SUBS15 = { more: [["Sales", "orders advances repeats online prices campaigns commission"], ["Buying and stock", "rfq paid returns places transfers batches boms production quality"], ["Money and books", "cash profit moves bank cheques assets loans budgets vouchers cashplan books journal tally tds check"], ["People", "attendance leave payroll claims shifts hiring reviews"], ["Work", "projects timesheets helpdesk warranty bookings vehicles"], ["Office", "mail mou approvals notices texts billing tools"]] };
  /* the tools of a part in their sub categories: [[name, ids]]. What stands nowhere comes last */
  K.subsOf = function (part, ids) {
    var left = ids.slice(), out = (K.SUBS15[part] || []).map(function (s) { var l = s[1].split(" ").filter(function (id) { var n = left.indexOf(id); if (n < 0) return false; left.splice(n, 1); return true; }); return [s[0], l]; }).filter(function (s) { return s[1].length; });
    if (left.length) out.push([part === "more" ? "More" : "", left]); return out;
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
    ["look", "Look and Home", "palette", [["colours", "Colours and background", "look dark light glass liquid theme colour"], ["letters", "Size of the letters", "font text bigger smaller"], ["lang", "Language", "tamil hindi telugu kannada english second language on papers"], ["home", "Home", "widgets tiles edit four boxes"], ["clock", "Clock, weather and logo", "time place temperature"], ["install", "Install on this phone", "app icon home screen download mobile"]]],
    ["ai", "AI assistant", "zap", [["ai", "Name, and which AI answers", "jarvis claude groq gemini openrouter key robot assistant name"]]],
    ["firm", "Company", "building", [["details", "Company details", "name address phone email website gstin pan tagline"], ["bank", "Bank details", "account ifsc branch"], ["kind", "Your business", "kind questions"]]],
    ["papers", "Papers", "file-text", [["design", "Design of papers", "letterhead logo colour columns sections rate shapes"], ["sizes", "Paper sizes", "a4 a5 roll letter"], ["numbers", "Numbers", "next invoice quotation number reference"], ["terms", "Usual terms", "terms conditions subject valid days"], ["wording", "Declaration and warranty", "wording footer"], ["sign", "Signature and seal", "stamp print"]]],
    ["things", "Items and tools", "tags", [["cats", "Item categories", "category group part rename add remove"], ["own", "Your own details and choices", "add field choice option list custom"], ["list", "Who changes items", "item list add prices rights"], ["units", "Units", "nos kg metre gst code"], ["tools", "Tools you see", "hide show choose menu"], ["sample", "Sample items", "try example"]]],
    ["money", "Money", "indian-rupee", [["upi", "UPI code", "qr payment payee"], ["profit", "Profit", "net gross cost goods"], ["eway", "E-way bill limit", "eway transport"]]],
    ["team", "Team and approvals", "users", [["login", "Login and team", "google drive people add person check"], ["approve", "Approvals", "check approve draft"], ["guest", "Guest login", "see as user admin"]]],
    ["mail", "Mail and backup", "mail", [["mails", "Automatic mails", "weekly review warranty reminder"], ["texts", "Message texts", "whatsapp words reminder"], ["backup", "Backup", "copy save restore"]]],
    ["pages", "More pages", "layers", [["pages", "Backup, history, branches and lists", "about history branches import bring list choose works what"]]],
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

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
  function count(n) { return n + (n === 1 ? " item" : " items"); }
  /* rows: the items that fit, in their order. list(rows): how the page draws them. null: the page shows its plain list */
  K.groupItems = function (rows, list, redraw, searching) {
    var at = VS.cat15 || "", small = K.small9(); if (at === "az" || searching) return null;
    var to = function (id) { return function () { VS.cat15 = id; redraw(); if (small) scrollTo(0, 0); }; }, has = {}; rows.forEach(function (i) { var c = K.groupOf(i)[0]; (has[c] = has[c] || []).push(i); });
    var shown = G.filter(function (g) { return has[g[0]]; });
    if (small && !at) return h("div", { class: "cats15" }, shown.map(function (g) {
      return h("button", { type: "button", onclick: to(g[0]) }, h("i", null, ic(g[2])), h("em", null, has[g[0]].length), h("b", null, g[1]), h("small", null, g[3].filter(function (s) { return has[g[0]].some(function (i) { return subOf(i, g) === s[0]; }); }).map(function (s) { return s[1]; }).join(", ")));
    }).concat(h("button", { type: "button", onclick: to("az") }, h("i", null, ic("list")), h("em", null, rows.length), h("b", null, "All items"), h("small", null, "One list, A to Z"))));
    if (!shown.length) return null;
    var g = shown.filter(function (x) { return x[0] === at; })[0] || shown[0], mine = has[g[0]], subs = g[3].map(function (s) { return [s[0], s[1], mine.filter(function (i) { return subOf(i, g) === s[0]; })]; }).filter(function (s) { return s[2].length; });
    var jump = function (id) { return function () { var e = document.getElementById("sub15-" + id); if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY - (small ? 62 : 90), behavior: "smooth" }); }; };
    var body = subs.map(function (s) { return h("section", { class: "sub15" }, h("h3", { id: "sub15-" + s[0] }, s[1], h("small", null, s[2].length)), list(s[2])); });
    if (small) return h("div", { class: "in15" }, h("div", { class: "hd15" }, h("button", { type: "button", "aria-label": "All categories", onclick: to("") }, ic("arrow-left")), h("i", null, ic(g[2])), h("b", null, g[1]), h("small", null, count(mine.length))),
      subs.length > 1 ? h("div", { class: "jump15" }, subs.map(function (s) { return h("button", { type: "button", onclick: jump(s[0]) }, s[1], h("small", null, s[2].length)); })) : null, body);
    return h("div", { class: "wide15" }, h("nav", { class: "tree15 box", "aria-label": "Categories" }, shown.map(function (x) {
      var on = x === g; return h("div", null, h("button", { type: "button", "aria-current": on ? "true" : null, onclick: to(x[0]) }, ic(x[2]), h("span", null, x[1]), h("small", null, has[x[0]].length)), on ? subs.map(function (s) { return h("button", { type: "button", class: "s15", onclick: jump(s[0]) }, h("span", null, s[1]), h("small", null, s[2].length)); }) : null);
    }), h("button", { type: "button", onclick: to("az") }, ic("list"), h("span", null, "All items, A to Z"), h("small", null, rows.length))), h("div", { class: "in15" }, h("div", { class: "hd15" }, h("i", null, ic(g[2])), h("b", null, g[1]), h("small", null, count(mine.length))), body));
  };
  /* from the plain list back to the groups */
  K.groupBack = function (redraw) { return VS.cat15 === "az" ? h("div", { class: "hd15" }, h("button", { type: "button", "aria-label": "All categories", onclick: function () { VS.cat15 = ""; redraw(); } }, ic("arrow-left")), h("i", null, ic("list")), h("b", null, "All items, A to Z")) : ""; };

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
});

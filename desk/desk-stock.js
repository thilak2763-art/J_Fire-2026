/* ==========================================================
   STOCK PAGES ON A PHONE, new in version 1.10
   These lists are long, so they scroll down. All other lists keep their pages of one screen.
   Each person chooses how the records look (list, small boxes, cards), how big they are, and on Items and Stock the order and what is shown.
   A computer keeps its own lists.

   PARTS
   1  Which pages, and how they look
   2  Order and filter of Items and Stock
   3  The bar above the records
   4  More rows while you scroll
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, btn = K.btn, S = K.S, VS = K.VS, T = K.T9, Y = window.JF_SYNC, num = K.num, r2 = K.r2, STEP = 60;

  /* ---------- 1. WHICH PAGES, AND HOW THEY LOOK ---------- */
  /* since 1.16 every page of a phone scrolls. The pages of stock have more ways to sort and filter */
  K.scrolls = function () { return K.small9(); };
  K.stocky = function (name) { return K.small9() && T.ids("Stock").indexOf(K.toolOf ? K.toolOf(name) : name) >= 0; };
  var LOOKS = [["five", "grid-3x3", "Five in a row"], ["list", "list", "List"], ["box", "layout-grid", "Small boxes"], ["card", "square", "Cards"]], SIZES = [["s", "Small"], ["m", "Medium"], ["l", "Large"]];
  function pick(k, all, first) { var v = Y.pref(k); return all.some(function (x) { return x[0] === v; }) ? v : first; }
  /* since 1.17 items and stock start with five in a row. That look is made by K.tiles17, the others from the rows */
  function five(name) { return name === "items" || name === "stock"; }
  function looks(name) { return LOOKS.filter(function (x) { return x[0] !== "five" || five(name); }); }
  function look(name) { return pick("look17." + name, looks(name), five(name) ? "five" : "list"); }
  K.look17 = look;
  function size(name) { return pick("size10." + name, SIZES, "m"); }

  /* ---------- 2. ORDER AND FILTER ---------- */
  var UP = new Intl.Collator("en", { numeric: true, sensitivity: "base" }), WAYS = [["", "Name, A to Z"], ["za", "Name, Z to A"], ["dear", "Highest price first"], ["cheap", "Lowest price first"], ["most", "Most in stock first"], ["least", "Least in stock first"], ["worth", "Highest stock value first"], ["sold", "Most sold first"], ["new", "Added last first"], ["chg", "Changed last first"], ["kind", "Kind"], ["unit", "Unit"], ["gst", "GST rate"], ["hsn", "HSN / SAC code"]];
  function soldOf() {
    var o = {}, by = {}; S.items.forEach(function (i) { by[String(i.name || "").trim().toLowerCase()] = i.id; });
    S.invoices.forEach(function (b) { if (K.isBill(b)) (b.items || []).forEach(function (l) { var id = l.itemId || by[String(l.desc || "").split("\n")[0].trim().toLowerCase()]; if (id) o[id] = (o[id] || 0) + num(l.qty); }); });
    return o;
  }
  /* what can be chosen: title, key, the choices, and what an item has */
  function groups(all, item) {
    var of = K.stockData().of, sold = null, uniq = function (f) { var l = []; all.forEach(function (r) { var v = f(item(r)); if (v && l.indexOf(v) < 0) l.push(v); }); return l.sort(UP.compare); };
    return [
      ["Kind", "kind", uniq(function (i) { return i.kind || "Equipment"; }), function (i) { return [i.kind || "Equipment"]; }],
      ["Stock", "state", ["In stock", "Low", "None left", "Not counted"], function (i) { var x = of[i.id]; return !x ? [] : !x.known ? ["Not counted"] : [x.qty > 0 ? "In stock" : "None left", x.low ? "Low" : ""]; }],
      ["Price", "price", ["With a price", "No price"], function (i) { return [K.hasPrice(i) ? "With a price" : "No price"]; }],
      ["Sold", "sold", ["Sold before", "Never sold"], function (i) { sold = sold || soldOf(); return [sold[i.id] ? "Sold before" : "Never sold"]; }],
      ["Unit", "unit", uniq(function (i) { return i.unit || ""; }), function (i) { return [i.unit || ""]; }],
      ["GST", "gst", uniq(function (i) { return num(i.gst) + "%"; }), function (i) { return [num(i.gst) + "%"]; }],
      ["Photo", "photo", ["With a photo", "No photo"], function (i) { return [K.photosOf("items/" + i.id).length ? "With a photo" : "No photo"]; }]
    ].filter(function (g) { return g[2].length > 1; });
  }
  function chosen(F) { return Object.keys(F).reduce(function (n, k) { return n + F[k].length; }, 0); }
  function sift(all, item, F, G) { return all.filter(function (r) { var i = item(r); return G.every(function (g) { var w = F[g[1]]; return !w || !w.length || g[3](i).some(function (v) { return w.indexOf(v) >= 0; }); }); }); }
  /* all: the rows that fit the search. item gives the item of a row */
  K.stockWay = function (name, all, item, redraw, q) {
    if (q.sort10) q.sort10.hidden = true;
    var F = (VS.sf10 = VS.sf10 || {})[name] || (VS.sf10[name] = {}), was = name === "stock" ? VS.stockFilter : VS.itemKind;
    /* another page asked for the low ones or for one kind */
    if (was && was !== "All") { F = VS.sf10[name] = was === "Low" ? { state: ["Low", "None left"] } : { kind: [was === "Spares" ? "Spare" : was] }; if (name === "stock") VS.stockFilter = "All"; else VS.itemKind = "All"; }
    var G = groups(all, item), way = Y.pref("way10." + name), of = K.stockData().of; if (!WAYS.some(function (w) { return w[0] === way; })) way = "";
    var rows = sift(all, item, F, G), sold = way === "sold" ? soldOf() : null, big = function (f) { return function (a, b) { var x = f(a), y = f(b); return (x == null) - (y == null) || y - x; }; }, qty = function (i) { var x = of[i.id]; return x && x.known ? x.qty : null; }, price = function (i) { return K.hasPrice(i) ? num(i.rate) : null; }, past = function (i) { var p = Y.past("items/" + i.id); return p ? p.u : 0; }, text = function (f) { return function (a, b) { var x = f(a), y = f(b); return !x - !y || UP.compare(x, y); }; };
    var C = { za: function (a, b) { return UP.compare(b.name || "", a.name || ""); }, dear: big(price), cheap: big(function (i) { var p = price(i); return p == null ? null : -p; }), most: big(qty), least: big(function (i) { var p = qty(i); return p == null ? null : -p; }), worth: big(function (i) { var x = of[i.id]; return x && x.value ? x.value : null; }), sold: big(function (i) { return sold[i.id] || null; }), new: function (a, b) { return String(b.created || "").localeCompare(String(a.created || "")); }, chg: big(past), kind: text(function (i) { return i.kind || "Equipment"; }), unit: text(function (i) { return i.unit || ""; }), gst: function (a, b) { return num(a.gst) - num(b.gst); }, hsn: text(function (i) { return i.hsn || ""; }) }[way];
    rows.sort(function (a, b) { a = item(a); b = item(b); return (C ? C(a, b) : 0) || UP.compare(a.name || "", b.name || ""); });
    (VS.sw10 = VS.sw10 || {})[name] = { all: all, item: item, G: G, n: rows.length, way: way, redraw: redraw };
    return rows;
  };
  K.stockKey = function (name) { return JSON.stringify([(VS.sf10 || {})[name], Y.pref("way10." + name)]); };
  function sortSheet(name, W) {
    K.openSheet("Sort by", h("div", { class: "pick9" }, WAYS.map(function (x) { return h("button", { type: "button", "aria-pressed": String(x[0] === W.way), onclick: function () { K.closeSheet(function () { Y.pref("way10." + name, x[0]); W.redraw(); scrollTo(0, 0); }); } }, h("span", null, x[1]), x[0] === W.way ? ic("check") : null); })), { guard: false });
  }
  function filterSheet(name, W) {
    var F = K.clone(VS.sf10[name] || {}), box = h("div", { class: "stack filt10" }), show = btn("", null, function () { K.closeSheet(function () { VS.sf10[name] = F; W.redraw(); scrollTo(0, 0); }); }, "primary grow");
    function draw() {
      K.fill(box, W.G.map(function (g) { var w = F[g[1]] || []; return h("section", null, h("h4", null, g[0]), h("div", { class: "fc10" }, g[2].map(function (v) { var on = w.indexOf(v) >= 0; return h("button", { type: "button", "aria-pressed": String(on), onclick: function () { F[g[1]] = on ? w.filter(function (x) { return x !== v; }) : w.concat(v); draw(); } }, v); }))); }));
      var n = sift(W.all, W.item, F, W.G).length; show.replaceChildren("Show " + n + (n === 1 ? " item" : " items"));
    }
    draw(); K.openSheet("Show only", box, { guard: false, foot: [btn("Clear", null, function () { F = {}; draw(); }), show] });
  }

  /* ---------- 3. THE BAR ABOVE THE RECORDS ---------- */
  /* srt: the Sort button of a list that has its own ways */
  K.stockBar = function (root, name, srt) {
    var W = VS.sw10 && VS.sw10[name], v = look(name), z = size(name), n = W ? chosen(VS.sf10[name] || {}) : 0, paint = function () { K.refresh(); };
    if (VS.priceEdit && name === "items") return;
    if (!root.querySelector("ul.flist > li, .ig17 > li, .cards > *") && !n) return;
    var b = function (icon, t, go, cls, badge) { return h("button", { type: "button", class: cls || "", "aria-label": badge ? t + ", " + badge + " chosen" : null, onclick: go }, ic(icon), h("span", null, t), badge ? h("em", null, badge) : null); };
    root.append(h("div", { class: "vb10 mine9", role: "group", "aria-label": "How the list looks" },
      W ? b("arrow-up-down", "Sort", function () { sortSheet(name, W); }, W.way ? "on" : "") : srt ? b("arrow-up-down", "Sort", function () { srt.click(); }) : null,
      W ? b("sliders-horizontal", "Filter", function () { filterSheet(name, W); }, n ? "on" : "", n) : null,
      b("a-large-small", "Size", function () { K.openSheet("Size", h("div", { class: "pick9" }, SIZES.map(function (x) { return h("button", { type: "button", "aria-pressed": String(x[0] === z), onclick: function () { K.closeSheet(function () { Y.pref("size10." + name, x[0]); paint(); }); } }, h("span", null, x[1]), x[0] === z ? ic("check") : null); })), { guard: false }); }),
      h("div", { class: "lk10", role: "group", "aria-label": "Show as" }, looks(name).map(function (x) { return h("button", { type: "button", "aria-label": x[2], title: x[2], "aria-pressed": String(x[0] === v), onclick: function () { Y.pref("look17." + name, x[0]); paint(); } }, ic(x[1])); }))));
    if (W) root.append(h("p", { class: "vc10 mine9" }, h("span", null, W.n + (W.n === 1 ? " item, " : " items, ") + WAYS.filter(function (x) { return x[0] === W.way; })[0][1].toLowerCase().replace("a to z", "A to Z").replace("z to a", "Z to A").replace("gst", "GST").replace("hsn / sac", "HSN / SAC")), n ? h("button", { type: "button", onclick: function () { VS.sf10[name] = {}; W.redraw(); } }, "Show all") : null));
  };
  K.stockLook = function (root, name, lists) { root.classList.add("sc10"); lists.forEach(function (x) { x.dataset.look = look(name); x.dataset.size = size(name); }); };
  /* a small picture in front: the first photo of the item, or the sign of its kind */
  K.rowPic = function (li, name) {
    var id = li.dataset.item, it = id && K.byId(S.items, id), box = h("i", { class: "pi10" }, K.pic(it ? K.itemPic(it) : K.recPic(K.current(), name))), p = id && K.photosOf("items/" + id)[0]; if (!p) return box;
    K.photoUrl(p).then(function (u) { if (u) box.replaceChildren(h("img", { src: u, alt: "" })); }, function () {}); return box;
  };

  /* ---------- 4. MORE ROWS WHILE YOU SCROLL ---------- */
  var eye = null, top = h("button", { type: "button", class: "up10", hidden: true, "aria-label": "Back to the top", onclick: function () { scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); } }, ic("arrow-up")); document.body.append(top);
  addEventListener("scroll", function () { top.hidden = !(scrollY > innerHeight && K.scrolls(K.current())); }, { passive: true });
  K.longList = function (rows, key, what, redraw) {
    var M = VS.more10 || (VS.more10 = {}), x = M[key]; if (!x || x.w !== what) x = M[key] = { w: what, n: STEP };
    var n = VS.priceEdit ? rows.length : x.n, end = h("p", { class: "more11" }, "Showing " + Math.min(n, rows.length) + " of " + rows.length); if (eye) { eye.disconnect(); eye = null; }
    if (rows.length > n) { eye = new IntersectionObserver(function (l) { if (!l.some(function (e) { return e.isIntersecting; })) return; eye.disconnect(); var y = scrollY; x.n += STEP; redraw(); scrollTo(0, y); }, { rootMargin: "600px" }); setTimeout(function () { if (eye && end.isConnected) eye.observe(end); }, 0); }
    return { rows: rows.slice(0, n), bar: h("div", { class: "pg9mark" }, rows.length > n ? end : null) };
  };
});

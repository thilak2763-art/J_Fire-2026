/* ==========================================================
   ADD YOUR OWN, new in version 1.17
   Every record takes details, notes, photos and files of your own. Every list of choices takes a choice of your own. The categories of items are yours to add, rename and take out.

   PARTS
   1  Own details on any record
   2  Own choices in a list
   3  The page with all own choices, in Settings
   4  The page with the categories of items, in Settings
   5  A quotation from what a visit found
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, S = K.S, T = K.T9, Y = window.JF_SYNC, btn = K.btn, fld = K.fld, inp = K.inp, clone = K.clone;
  function d9() { return S.desk9 || {}; }
  function keep9(o, msg) { return K.write(function () { return K.db.doc("settings/desk9").set(Object.assign({}, S.desk9, o)); }, msg); }
  function look() { return !!(Y.onlySee && Y.onlySee()); }

  /* ---------- 1. OWN DETAILS ----------
     They stand in the record as own17: [[name, text]]. The forms of the app do not know them, so the last gate puts them back whenever a form saves the record */
  var WAIT = [];
  K.guards.push(function (ops) {
    ops.forEach(function (o) {
      if (o.x || !o.d || o.own17) return; var p = o.path.split("/"), now = K.byId(S[p[0]] || [], p[1]);
      if (now) { if (now.own17) o.d.own17 = now.own17; else delete o.d.own17; return; }
      delete o.d.own17; var w = WAIT.filter(function (x) { return x.el.isConnected && x.coll === p[0] && x.list.length && (p[0] !== "work" || !x.tool || o.d.tool === x.tool); }).pop();
      if (w) o.d.own17 = clone(w.list);
    });
    return ops;
  });
  function known(coll) { var n = {}; (S[coll] || []).forEach(function (r) { (r.own17 || []).forEach(function (x) { n[x[0]] = 1; }); }); return Object.keys(n).sort(); }
  /* path: the record. coll: for a new one, which kind it will be */
  K.ownBox17 = function (path, coll, content, tool) {
    coll = coll || path.split("/")[0]; if (!S[coll] || /^(settings|people|sent)$/.test(coll)) return null;
    var el = h("section", { class: "own17", "data-free": path ? "1" : null }), wait = { el: el, coll: coll, list: [], tool: tool }, photos = null, open = -2; if (!path) WAIT = WAIT.filter(function (x) { return x.el.isConnected; }).concat(wait);
    function rec() { return path ? K.byId(S[coll], path.split("/")[1]) : null; }
    function list() { return path ? (rec() || {}).own17 || [] : wait.list; }
    async function put(l) { if (!path) { wait.list = l; K.markDirty(); open = -2; return draw(); } var r = rec(); if (!r) return; var d = K.bare(r); if (l.length) d.own17 = l; else delete d.own17; if (await K.write(function () { return K.db.batch([{ path: path, d: d, own17: 1 }]); }, "Saved")) { open = -2; draw(); } }
    function form(n) {
      var x = list()[n] || ["", ""], a = inp("own-n", "text", x[0], { list: "own-l", placeholder: "For example: Brand", maxlength: "40", autocomplete: "off" }), b = h("textarea", { id: "own-v", rows: "2", maxlength: "600" }); b.value = x[1];
      return h("div", { class: "of17" }, h("datalist", { id: "own-l" }, known(coll).concat(["Note"]).map(function (k) { return h("option", { value: k }); })), fld("Name of the detail", a), fld("What it is", b), h("div", { class: "actions" }, btn(n >= 0 ? "Save" : "Add", "check", function () { var l = clone(list()), k = a.value.trim(), v = b.value.trim(); if (!k || !v) { (k ? b : a).focus(); return; } if (n >= 0) l[n] = [k, v]; else l.push([k, v]); put(l); }, "small dark"), btn("Cancel", null, function () { open = -2; draw(); }, "small"), n >= 0 ? btn("Take out", "trash-2", function () { var l = clone(list()); l.splice(n, 1); put(l); }, "small") : null));
    }
    function draw() {
      var l = list(), may = !look(), has = content && content.querySelector && content.querySelector(".photos10");
      K.fill(el, l.length ? h("h4", null, "Your own details") : null, l.length ? h("ul", { class: "ol17" }, l.map(function (x, i) { return h("li", null, open === i ? form(i) : h("button", { type: "button", disabled: !may, onclick: function () { open = i; draw(); } }, h("small", { translate: "no" }, x[0]), h("span", { translate: "no" }, x[1]), may ? ic("pencil") : null)); })) : null,
        may ? open === -1 ? form(-1) : h("div", { class: "actions" }, btn("Add your own detail", "plus", function () { open = -1; draw(); var i = el.querySelector("#own-n"); if (i) i.focus(); }, "small"), path && !has && !photos && K.photosOf ? btn(K.photosOf(path).length ? "Photos and files, " + K.photosOf(path).length : "Add a photo or PDF", "image", function () { photos = K.photoBox(path, { title: "Photos and files", files: true }); draw(); }, "small") : null) : null, photos);
    }
    draw(); return el;
  };

  /* ---------- 2. OWN CHOICES ----------
     key: the list they belong to. A record keeps its choice when somebody takes it out of the list later */
  var NAMES = { mode: "How money was paid", terms: "Payment terms", equip: "Equipment of a contract", cover: "What a contract covers", vkind: "Kinds of visit", source: "Where an enquiry came from", req: "What was asked for", why: "Reasons for a credit note" };
  K.choices17 = function (key) { return (d9().picks17 || {})[key] || []; };
  K.ownSel = function (list, v, id, label, key) {
    var val = function (x) { return Array.isArray(x) ? x[0] : x; }, had = list.map(val), s, was;
    function all() { var l = list.concat(K.choices17(key).filter(function (x) { return had.indexOf(x) < 0; })); if (v && l.map(val).indexOf(v) < 0) l = l.concat([v]); return l; }
    s = K.sel(all().concat(look() ? [] : [["+own", "Add your own"]]), v, id, label); was = s.value;
    s.addEventListener("change", function (e) {
      if (s.value !== "+own") { was = s.value; return; } e.stopImmediatePropagation(); s.value = was;
      var i = inp("own-c", "text", "", { maxlength: "60" });
      K.openSheet("Add your own choice", h("div", { class: "stack" }, fld(label || NAMES[key] || "Choice", i), h("p", { class: "note" }, "It stands in this list for everybody from now on. Settings has a page to change or take out such choices.")), { guard: false, foot: [btn("Add", "check", async function () {
        var t = i.value.trim(); if (!t) { i.focus(); return; } var p = Object.assign({}, d9().picks17), l = (p[key] || []).slice(); if (had.concat(l).map(function (x) { return String(x).toLowerCase(); }).indexOf(t.toLowerCase()) < 0) { l.push(t); p[key] = l; if (!(await keep9({ picks17: p }))) return; }
        s.insertBefore(h("option", { value: t }, t), s.lastChild); K.closeSheet(function () { s.value = was = t; s.dispatchEvent(new Event("change", { bubbles: true })); });
      }, "primary grow")] });
    }, true);
    return s;
  };
  function keyName(k) { var m = /^(\w+)\.(\w+)$/.exec(k), t = m && T.by[m[1]], f = t && t.f && t.f.filter(function (x) { return x[0] === m[2]; })[0]; return NAMES[k] || (f ? t.name + ", " + f[1].toLowerCase() : k); }

  /* ---------- 3. ALL OWN CHOICES ---------- */
  K.ownPanel17 = function () {
    var root = h("section", { class: "box" });
    function draw() {
      var p = d9().picks17 || {}, ks = Object.keys(p).filter(function (k) { return p[k].length; });
      K.fill(root, h("div", { class: "boxhd" }, h("h2", null, "Your own details and choices")), h("p", { class: "note" }, "Open any record and press Add your own detail: a name and what it is, a note, a photo or a PDF. In a list of choices, the last line adds a choice of your own."),
        ks.length ? ks.map(function (k) { return h("div", null, h("h4", null, keyName(k)), h("ul", { class: "flist" }, p[k].map(function (c, n) { return h("li", null, h("div", { class: "rowlab" }, h("span", { class: "grow" }, h("b", { translate: "no" }, c)), K.iconBtn("x", "Take out " + c, async function () { var l = p[k].slice(); l.splice(n, 1); var o = Object.assign({}, p); o[k] = l; if (await keep9({ picks17: o }, "Taken out. Records keep what they have")) draw(); }))); }))); }) : h("p", { class: "note" }, "You have not added a choice yet."));
    }
    draw(); return root;
  };

  /* ---------- 4. THE CATEGORIES OF ITEMS ---------- */
  K.catPanel17 = function () {
    var root = h("section", { class: "box cp17" }), at = "", adding = "";
    function own() { return clone(d9().cats17 || {}); }
    function save(o, msg) { return keep9({ cats17: o }, msg).then(function (ok) { if (ok) { K.liveGroups(); adding = ""; draw(); } return ok; }); }
    function id() { return "u" + Math.random().toString(36).slice(2, 8); }
    function used(c, s) { return S.items.filter(function (i) { var g = K.groupOf(i); return g[0] === c && (!s || K.subOf17(i, K.itemGroups.filter(function (x) { return x[0] === c; })[0]) === s); }).length; }
    function nameRow(key, name, n, drop) { var i = inp("cn-" + key.replace("/", "-"), "text", name, { maxlength: "30", "aria-label": "Name of " + name }); i.addEventListener("change", function () { var t = i.value.trim(); if (!t) { i.value = name; return; } var o = own(); o.names = o.names || {}; o.names[key] = t; save(o, "Renamed"); }); return h("div", { class: "cr17" }, i, h("small", null, T.plural(n, "item")), drop ? K.iconBtn("trash-2", "Take out " + name, drop) : null); }
    function add(what, f) { var i = inp("cn-new", "text", "", { maxlength: "30", placeholder: what, "aria-label": what }); var go = function () { if (i.value.trim()) f(i.value.trim()); else i.focus(); }; i.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); }); return h("div", { class: "cr17" }, i, btn("Add", "plus", go, "small dark")); }
    function out(key, name, n) { return function () { if (n) return K.toast(name + " still holds " + T.plural(n, "item") + ". Move them first: press and hold them on Items.", true); var o = own(); o.add = (o.add || []).filter(function (c) { return c[0] !== key; }); if (key.indexOf("/") > 0 || !/^u/.test(key)) o.off = (o.off || []).concat(key); save(o, name + " taken out"); if (at === key) at = ""; }; }
    function draw() {
      K.liveGroups(); var g = K.itemGroups.filter(function (x) { return x[0] !== "none"; }), admin = K.isAdmin(), c = g.filter(function (x) { return x[0] === at; })[0], off = own().off || [];
      K.fill(root, h("div", { class: "boxhd" }, h("h2", null, c ? c[1] : "Item categories")), c ? null : h("p", { class: "note" }, admin ? "Press a category to change its name or its parts." : "Only an admin can change these."),
        c ? h("div", { class: "stack" }, h("div", null, btn("All categories", "arrow-left", function () { at = ""; draw(); }, "small")), h("h4", null, "Name"), nameRow(c[0], c[1], used(c[0]), out(c[0], c[1], used(c[0]))), h("h4", null, "Parts"), c[3].map(function (s) { return nameRow(c[0] + "/" + s[0], s[1], used(c[0], s[0]), c[3].length > 1 ? out(c[0] + "/" + s[0], s[1], used(c[0], s[0])) : null); }), add("New part", function (t) { var o = own(); o.parts = o.parts || {}; o.parts[c[0]] = (o.parts[c[0]] || []).concat([[id(), t]]); save(o, t + " added"); }))
          : h("div", { class: "stack" }, h("div", { class: "ct17" }, g.map(function (x) { return h("button", { type: "button", disabled: !admin, onclick: function () { at = x[0]; draw(); } }, K.pic(K.catPic(x)), h("span", null, x[1])); })), admin ? [h("h4", null, "Add a category"), add("New category", function (t) { var o = own(), k = id(); o.add = (o.add || []).concat([[k, t, [["all", "All"]]]]); save(o, t + " added").then(function (ok) { if (ok) { at = k; draw(); } }); }), off.length ? h("div", null, btn("Bring back what was taken out", "undo-2", function () { var o = own(); o.off = []; save(o, "All categories are back"); }, "small")) : null] : null));
    }
    draw(); return root;
  };

  /* ---------- 5. A QUOTATION FROM A VISIT ---------- */
  K.GRAVE17 = ["No fault", "Small", "Needs repair", "Dangerous, act now"];
  K.faulty17 = function (v) { return v.status === "Done" && !!v.found && v.grave !== "No fault" && (!!v.grave || (v.items || []).length > 0); };
  K.quoteOfVisit17 = function (v) {
    var c = K.everyCustomer().filter(function (x) { return K.custKey(x.name) === K.custKey(v.custName); })[0] || {};
    K.invoiceSheet(null, { start: { docType: "QUOTATION", custName: v.custName || "", custAddress: v.site || c.address || "", custPhone: v.phone || c.phone || "", custGstin: c.gstin || "", custEmail: c.email || "", subject: "QUOTATION FOR REPAIR AFTER THE SITE VISIT OF " + K.fmtDate(v.date).toUpperCase(), heading: "REPAIR AFTER VISIT " + (v.no || ""), po: "", items: [{ desc: v.found.split("\n")[0].slice(0, 140), qty: 1, unit: "Job", rate: "", gst: 18, hsn: "" }], notes: "From the site visit of " + K.fmtDate(v.date) + (v.grave ? ". How serious: " + v.grave.toLowerCase() : "") } });
  };
});

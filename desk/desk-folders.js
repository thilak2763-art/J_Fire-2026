/* ==========================================================
   DESK FOLDERS, new in version 9
   Files and folders on the screen the way a computer shows them: extra large, large, medium and small icons, list, details, tiles, content,
   and a pane at the side with the details or a preview.

   This file stands on its own. Another app can use it when its kit K has: h, btn, iconBtn, fill, num.
   K.folderBox(o) gives { el, draw(now) }
     o.keep()      gives the look a person chose before, o.keep(look) keeps it
     o.typed(text) is called while somebody types in the search box
     now.crumbs    [{ t: name, go: function }], the last one is the folder that is open
     now.items     [{ id, name, dir, size, at, who, sub, type, mark, photo(), open(), small(el) }]
                   mark: folder, pdf, word, excel, photo or file. photo() gives the picture as a file, small(el) draws the preview
     now.tools     buttons that stand first, now.say: a line in place of the items, now.empty: what an empty folder says
   The parts of the page stay the same in every look, only their places change (look9.css, .fb9), so changing the look is instant.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, btn = K.btn, num = K.num;

  /* ---------- 1. PICTURES ---------- */
  function draw(box, inner, cls) { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", box); s.setAttribute("aria-hidden", "true"); if (cls) s.setAttribute("class", cls); s.innerHTML = inner; return s; }
  var PAGE = '<path d="M12 3h29l13 13v43a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z" fill="#fff" stroke="#b9bdc4" stroke-width="1.2"/><path d="M41 3v10a3 3 0 0 0 3 3h10z" fill="#dfe3e8" stroke="#b9bdc4" stroke-width="1.2"/>',
    LINES = '<path d="M16 24h24M16 30h30M16 36h18" stroke="#c9ced6" stroke-width="2" stroke-linecap="round"/>';
  function band(color, word) { return PAGE + LINES + '<rect x="5" y="41" width="46" height="15" rx="2.5" fill="' + color + '"/><text x="28" y="52.4" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="700" fill="#fff">' + word + "</text>"; }
  function badge(color, word) { return PAGE + LINES + '<rect x="3" y="33" width="25" height="25" rx="4" fill="' + color + '"/><text x="15.5" y="51" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="700" fill="#fff">' + word + "</text>"; }
  var MARK = {
    folder: '<path d="M4 15a4 4 0 0 1 4-4h15a4 4 0 0 1 2.9 1.2L30 17h26a4 4 0 0 1 4 4v29a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#e9952f"/><path d="M4 25a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v25a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#ffc861"/>',
    pdf: band("#d92d20", "PDF"), word: badge("#1d5fd1", "W"), excel: badge("#127a43", "X"),
    photo: PAGE + '<rect x="14" y="22" width="35" height="27" rx="3" fill="#d6e8fb"/><circle cx="23" cy="30" r="3.4" fill="#f5b638"/><path d="M14 45l10-9 7 6 8-9 10 10v3a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill="#3f86c9"/>',
    file: PAGE + LINES
  };
  function mark(x) {
    var e = (/\.([a-z0-9]{1,4})$/i.exec(x.name || "") || ["", ""])[1].toUpperCase();
    return draw("0 0 64 64", x.mark === "file" && e ? band("#5d6572", e) : MARK[x.mark] || MARK.file, "mk9");
  }
  /* the small signs of the menu */
  var LINE = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  function sign(d) { return draw("0 0 24 24", "<g " + LINE + ">" + d + "</g>", "ic"); }
  var LOOKS = [
    ["xl", "Extra large icons", '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M9 21h6"/>'], ["lg", "Large icons", '<rect x="5" y="6" width="14" height="11" rx="2"/><path d="M9 20h6"/>'],
    ["md", "Medium icons", '<rect x="7" y="7" width="10" height="8" rx="2"/><path d="M9 18h6"/>'], ["sm", "Small icons", '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>'],
    ["list", "List", '<path d="M4 6h6M4 10h6M4 14h6M4 18h6M14 6h6M14 10h6M14 14h6M14 18h6"/>'], ["details", "Details", '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>'],
    ["tiles", "Tiles", '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><path d="M14 7h6M14 17h6"/>'], ["content", "Content", '<rect x="4" y="4" width="5" height="6" rx="1.5"/><rect x="4" y="14" width="5" height="6" rx="1.5"/><path d="M13 5h7M13 9h4M13 15h7M13 19h4"/>']
  ], PANES = [["info", "Details pane", '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M14 5v14M17 9h1.500M17 12h1.500"/>'], ["look", "Preview pane", '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M14 5v14"/>']],
    SORTS = [["name", "Name"], ["at", "Date"], ["type", "Type"], ["size", "Size"]];
  var SORT = '<path d="M7 4v16M4 7l3-3 3 3M17 20V4M14 17l3 3 3-3"/>', UP = '<path d="M12 20V5M6 11l6-6 6 6"/>';

  function size(n) { n = num(n); return !n ? "" : n < 1048576 ? Math.max(1, Math.round(n / 1024)) + " KB" : (n / 1048576).toFixed(1) + " MB"; }
  function when(x) { var s = String(x.at || ""); if (!s) return ""; return K.fmtDate(s.length > 10 ? K.iso(new Date(s)) : s); }

  /* ---------- 2. THE FOLDER ---------- */
  K.folderBox = function (o) {
    var st = Object.assign({ v: "lg", p: "", s: "name", d: false }, o.keep() || {}), now = { items: [], crumbs: [] }, chosen = null, most = 200;
    var q = h("input", { class: "search", type: "search", id: "foldSearch", placeholder: "Search", "aria-label": "Search in this folder", oninput: function () { most = 200; o.typed(q.value); } }),
      tools = h("div", { class: "bar" }), path = h("nav", { class: "path9", "aria-label": "Folder" }), menuV = drop("View", LOOKS[0][2], looks), menuS = drop("Sort", SORT, sorts),
      head = h("div", { class: "cols", "aria-hidden": "true" }, h("span"), h("span", null, "Name"), h("span", null, "Date"), h("span", null, "Type"), h("span", { class: "r" }, "Size")),
      list = h("div", { class: "items", role: "list" }), pane = h("aside", { class: "pane9", "aria-label": "About this file" }), box = h("div", { class: "fb9" }, h("div", { class: "main" }, head, list), pane), many = h("div"),
      el = h("div", { class: "stack fold9" }, tools, path, h("div", { class: "fbar9" }, q, menuS.el, menuV.el), box, many);
    function keep() { o.keep(st); }

    /* a button with a small menu */
    function drop(word, d, rows) {
      var m = h("div", { class: "menu9f", role: "menu", hidden: true }), b = h("button", { type: "button", class: "btn small", "aria-haspopup": "menu", "aria-expanded": "false", onclick: function () { m.hidden ? show() : shut(); } }, sign(d), h("span", null, word), sign('<path d="M7 10l5 5 5-5"/>')), w = h("div", { class: "drop9" }, b, m);
      function show() {
        K.fill(m, rows().map(function (r) {
          return r ? h("button", { type: "button", role: "menuitemradio", "aria-checked": String(!!r[2]), onclick: function () { shut(); r[3](); } }, h("i", { class: r[2] ? "on" : "" }), r[1] ? sign(r[1]) : null, h("span", null, r[0])) : h("hr");
        }));
        m.hidden = false; b.setAttribute("aria-expanded", "true"); m.classList.remove("left"); if (m.getBoundingClientRect().left < 8) m.classList.add("left");
        document.addEventListener("pointerdown", away, true); document.addEventListener("keydown", key, true); m.querySelector("button").focus({ preventScroll: true });
      }
      function shut() { m.hidden = true; b.setAttribute("aria-expanded", "false"); document.removeEventListener("pointerdown", away, true); document.removeEventListener("keydown", key, true); }
      function away(e) { if (!w.contains(e.target)) shut(); }
      function key(e) {
        if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); shut(); b.focus(); return; }
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault(); var l = [].slice.call(m.querySelectorAll("button")), i = l.indexOf(document.activeElement); l[(i + (e.key === "ArrowDown" ? 1 : l.length - 1)) % l.length].focus();
      }
      return { el: w, sign: function (x) { b.firstChild.replaceWith(sign(x)); } };
    }
    function looks() {
      return LOOKS.map(function (x) { return [x[1], x[2], st.v === x[0], function () { st.v = x[0]; keep(); look(); }]; })
        .concat(window.innerWidth >= 900 ? [null] : [], window.innerWidth >= 900 ? PANES.map(function (x) { return [x[1], x[2], st.p === x[0], function () { st.p = st.p === x[0] ? "" : x[0]; keep(); look(); }]; }) : []);
    }
    function sorts() {
      return SORTS.map(function (x) { return [x[1], "", st.s === x[0], function () { if (st.s !== x[0]) { st.s = x[0]; st.d = x[0] === "at" || x[0] === "size"; } keep(); items(); }]; })
        .concat([null, ["A to Z, oldest or smallest first", "", !st.d, function () { st.d = false; keep(); items(); }], ["Z to A, newest or largest first", "", st.d, function () { st.d = true; keep(); items(); }]]);
    }
    function paneOn() { return st.p && window.innerWidth >= 900; }
    function look() {
      box.className = "fb9 v-" + st.v + (st.p ? " with" : ""); menuV.sign(LOOKS.filter(function (x) { return x[0] === st.v; })[0][2]);
      side(); photos();
    }

    /* folders stand first, whatever the order is */
    function sorted() {
      var k = st.s, s = st.d ? -1 : 1;
      return now.items.slice().sort(function (a, b) {
        if (!!a.dir !== !!b.dir) return a.dir ? -1 : 1;
        if (a.dir && a.first !== b.first) return a.first ? -1 : 1;
        var x = k === "size" ? num(a.size) - num(b.size) : k === "at" ? String(a.at || "").localeCompare(String(b.at || "")) : k === "type" ? String(a.type).localeCompare(String(b.type)) : 0;
        return (x || String(a.name).localeCompare(String(b.name), undefined, { numeric: true, sensitivity: "base" }) * (k === "name" ? 1 : s)) * s;
      });
    }
    function items() {
      var l = sorted(); if (chosen && !l.some(function (x) { return x.id === chosen.id; })) chosen = null;
      K.fill(list, l.slice(0, most).map(function (x) {
        var b = h("button", { type: "button", class: "fi9", title: x.name, "aria-label": x.name + ", " + x.type, onclick: function () { if (paneOn() && !x.dir && (!chosen || chosen.id !== x.id)) pick(x, b); else x.open(); } },
          h("span", { class: "pic" }, mark(x)), h("span", { class: "nm" }, x.name), h("span", { class: "dt" }, when(x)), h("span", { class: "ty" }, x.type), h("span", { class: "sz" }, x.dir ? x.sub || "" : size(x.size) || x.sub || ""));
        b.item = x; if (chosen && chosen.id === x.id) b.classList.add("on");
        return h("div", { role: "listitem" }, b);
      }));
      if (now.say || !l.length) K.fill(list, h("div", { class: "empty" }, now.say || (q.value.trim() ? "No file matches." : now.empty || "This folder is empty.")));
      list.classList.toggle("none", !!(now.say || !l.length));
      K.fill(many, l.length > most && !now.say ? btn("Show more, " + (l.length - most) + " left", "chevron-down", function () { most += 400; items(); }, "wide") : null);
      side(); photos();
    }
    function pick(x, b) { chosen = x; list.querySelectorAll(".fi9.on").forEach(function (e) { e.classList.remove("on"); }); b.classList.add("on"); side(); }

    /* ---------- 3. THE PANE AT THE SIDE ---------- */
    function side() {
      if (!paneOn()) { K.fill(pane, null); return; }
      if (!chosen) { K.fill(pane, h("div", { class: "empty" }, "Tap a file to see " + (st.p === "look" ? "a preview" : "its details") + " here.")); return; }
      var x = chosen, spot = h("div", { class: "spot" });
      K.fill(pane, spot, h("b", { class: "nm" }, x.name),
        st.p === "info" ? h("dl", null, [["Type", x.type], ["Size", size(x.size)], ["Date", when(x)], ["For", x.who || ""], ["Amount", x.sub || ""], ["Added by", x.by || ""]].map(function (r) { return r[1] ? [h("dt", null, r[0]), h("dd", null, r[1])] : null; })) : null,
        btn("View", "eye", x.open, "dark small"));
      if (st.p === "look" && x.small) x.small(spot); else K.fill(spot, mark(x));
    }

    /* ---------- 4. PHOTOS IN PLACE OF THEIR ICON ----------
       Fetched one after the other, only for the big looks and only when they come into sight. */
    var seen = {}, line = [], busy = false, eye = "IntersectionObserver" in window ? new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { eye.unobserve(e.target); line.push(e.target); next(); } }); }, { rootMargin: "120px" }) : null;
    function photos() {
      if (!eye) return; eye.disconnect(); line = [];
      if (!/^(xl|lg|tiles|content)$/.test(st.v)) return;
      list.querySelectorAll(".fi9").forEach(function (b) { var x = b.item; if (!x.photo || b.querySelector("img")) return; if (seen[x.id]) put(b, seen[x.id]); else if (num(x.size) < 8e6) eye.observe(b); });
    }
    function put(b, u) { b.querySelector(".pic").replaceChildren(h("img", { src: u, alt: "" })); }
    async function next() {
      if (busy) return; busy = true;
      while (line.length) {
        var b = line.shift(), x = b.item; if (!b.isConnected) continue;
        try { seen[x.id] = seen[x.id] || (await little(await x.photo())); if (b.isConnected) put(b, seen[x.id]); } catch (e) {}
      }
      busy = false;
    }
    /* a small copy, so many photos do not fill the memory */
    async function little(blob) {
      var m = await createImageBitmap(blob), k = Math.min(1, 320 / Math.max(m.width, m.height)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(m.width * k)); c.height = Math.max(1, Math.round(m.height * k));
      c.getContext("2d").drawImage(m, 0, 0, c.width, c.height); if (m.close) m.close(); return c.toDataURL("image/jpeg", 0.8);
    }

    window.addEventListener("resize", function () { if (el.isConnected) side(); });
    look();
    return {
      el: el, search: q,
      draw: function (n) {
        var same = now.crumbs.length === n.crumbs.length && now.crumbs.every(function (x, i) { return x.t === n.crumbs[i].t; }); now = n;
        if (!same) { chosen = null; most = 200; }
        K.fill(tools, n.tools); tools.hidden = !(n.tools || []).filter(Boolean).length;
        var l = n.crumbs, last = l.length - 1;
        K.fill(path, last > 0 ? h("button", { type: "button", class: "ib", "aria-label": "Up one folder", title: "Up one folder", onclick: l[last - 1].go }, sign(UP)) : null, l.map(function (x, i) { return [i ? h("span", { "aria-hidden": "true" }, "›") : null, i === last ? h("b", null, x.t) : h("button", { type: "button", onclick: x.go }, x.t)]; }).flat());
        items();
      }
    };
  };
});

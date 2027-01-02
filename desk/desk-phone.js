/* ==========================================================
   DESK ON A PHONE, new in version 9
   On a phone every page stands inside one screen, two tiles beside each other. Forms stay as they are.

   How: after a page is drawn, this file looks at what stands on it and lays it out again.
     Row 1   the New button and the search
     Row 2   up to four small tiles: upload, share, old papers, and a red one for All, Sent, Accepted and so on
     Rows 3 to 6   the records, eight on a page, two beside each other. The arrows or a swipe bring the next eight
   Every button keeps doing what it did. What does not fit on a tile opens when the tile is pressed.
   desk-twoscreens.js calls this, and cuts everything else into pages of one screen.

   PARTS
   1  Is this a phone
   2  The rows on top
   3  A record as a tile
   4  How many tiles fit
   5  The menu behind the round button with your letter
   6  A swipe to the next page
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, S = K.S, Y = window.JF_SYNC, T = K.T9, mq = matchMedia("(max-width: 599px)");

  /* ---------- 1. IS THIS A PHONE ---------- */
  K.small9 = function () { return mq.matches; };
  mq.addEventListener("change", function () { K.VS.per = {}; if (K.current()) K.refresh(); });

  /* ---------- 2. THE ROWS ON TOP ---------- */
  var INSIDE = ".box:not(.strip), .c9, .cards, ul, table, .dcard, .panel, .fb9, .pager, .empty, .drop9, details";
  function free(x, root) { var p = x.parentElement.closest(INSIDE); return !p || !root.contains(p); }
  function each(root, sel) { return Array.prototype.filter.call(root.querySelectorAll(sel), function (x) { return free(x, root); }); }
  function textOf(b) { return K.english(b).trim() || b.getAttribute("aria-label") || ""; }
  var WORD = { "Add received bill": "Received bill", "Upload a paper": "Upload\na paper", "Share a list": "Share this list", Share: "Share this list", "Prices from old files": "Old prices", "Leads from Claude": "Find leads", "Add older months": "Older months", "Import a list": "Import a list", "Cash inflow report": "Cash report" };
  function choose(title, rows) { K.openSheet(title, h("div", { class: "pick9" }, rows.map(function (r) { return h("button", { type: "button", "aria-pressed": r[2] ? "true" : "false", onclick: function () { K.closeSheet(r[1]); } }, r[3] || null, h("span", null, r[0]), r[2] ? ic("check") : null); })), { guard: false }); }
  /* a row of choices becomes one tile that names the choice, and opens the others */
  function proxy(row, red) {
    var l = Array.prototype.slice.call(row.querySelectorAll("button")), on = l.filter(function (b) { return b.getAttribute("aria-pressed") === "true"; })[0] || l[0], rest = l.filter(function (b) { return b !== on; }).slice(0, 2).map(textOf);
    return h("button", { type: "button", class: "h9 tt9" + (red ? " r9" : ""), "aria-label": textOf(on) + ". Choose another", onclick: function () { choose("Show", l.map(function (b) { return [textOf(b), function () { b.click(); }, b === on]; })); } }, h("b", null, h("span", null, textOf(on)), ic("chevron-down")), h("small", null, rest.join("\n")));
  }
  /* the papers that were read from old files, by page */
  var OLD = { quotes: ["Old quotations", function (i) { return i.docType === "QUOTATION"; }], bills: ["Old invoices", function (i) { return K.isBill(i); }] };
  function oldTile(name) {
    var o = OLD[name]; if (!o) return null;
    var l = S.invoices.filter(function (i) { return i.file && o[1](i); }).sort(K.byDate);
    return h("button", { type: "button", class: "h9 tt9", onclick: function () {
      K.openSheet(o[0], h("div", { class: "stack" }, l.length ? h("ul", { class: "flist" }, l.slice(0, 60).map(function (i) { return K.lineBtn("folder-open", i.custName || "Customer", (i.no || "") + ", " + K.fmtDate(i.date) + ", " + (i.file.name || ""), h("b", { class: "num" }, K.money(K.grandOf(i))), function () { K.over(K.invoiceSheet(i), function () {}); }); })) : h("p", { class: "note" }, "Nothing here yet. Upload an old paper. It is read, saved in the list, and the file itself is kept as it is.")), { guard: false, foot: [K.btn("Upload old ones", "upload", function () { K.closeSheet(function () { K.uploadOld(); }); }, "grow"), K.btn("All old files", "folder-open", function () { K.nav("files"); }, "primary grow")] });
    } }, ic("folder-open"), h("span", null, o[0]), l.length ? h("em", null, l.length > 99 ? "99+" : l.length) : null);
  }
  function headOf(root, name) {
    root.querySelectorAll(".mine9").forEach(function (x) { x.remove(); });
    root.querySelectorAll(".h9, .off9").forEach(function (x) { x.classList.remove("h9", "tt9", "n9", "q9", "off9", "l9", "b9"); });
    root.querySelectorAll(".pc9").forEach(function (x) { x.classList.remove("pc9"); });
    root.classList.add("pg9");
    var open = function (el) { for (var p = el.parentElement; p && p !== root; p = p.parentElement) p.classList.add("pc9"); },
      vis = function (b) { return !b.hidden && !b.closest("[hidden]"); },
      sorts = each(root, ".sort10").filter(vis), btns = each(root, ".bar > .btn, .bar .ib, .bar > a.btn").filter(function (b) { return vis(b) && !b.matches(".sort10"); }), qs = each(root, "input.search").filter(vis), segs = each(root, ".seg").filter(vis), chips = each(root, ".chips").filter(vis), lists = each(root, ".cards, ul.flist"), picks = each(root, ".bar > select, .bar > input:not(.search), .bar > label, .stack > input[type=month], .stack > input[type=date]").filter(vis);
    each(root, ".views, .seg, .chips").forEach(open); each(root, ".views").forEach(function (x) { x.classList.add("off9"); });
    each(root, ".strip").forEach(function (x) { x.classList.add("h9", "s9"); open(x); });
    lists.forEach(open); each(root, ".pager, .empty").forEach(open);
    var first = btns.filter(function (b) { return b.matches(".primary"); })[0], q = qs[0], line = [], tiles = [];
    if (first) { first.classList.add("h9", "n9"); open(first); line.push(first); }
    if (q) { q.classList.add("h9", "q9"); open(q); line.push(q); if (q.placeholder.length > 7) { q.title = q.placeholder; q.placeholder = "Search"; } }
    picks.forEach(function (x) { x.classList.add("h9", "l9"); open(x); });
    var srt = q && sorts[0], own = K.stocky(name) && srt; if (K.stocky(name)) { sorts.forEach(function (x) { x.classList.add("off9"); }); srt = null; } if (srt) { srt.classList.add("h9", "q9"); open(srt); }
    line.forEach(function (x) { x.style.setProperty("--w9", line.length > 1 ? (srt ? 5 : 6) : srt ? 10 : 12); }); if (srt) srt.style.setProperty("--w9", 2);
    btns.forEach(function (b) { if (b === first) return; var t = textOf(b); b.classList.add("h9", "tt9"); b.dataset.t = WORD[t] || t; open(b); tiles.push(b); });
    var ch = segs.map(function (s) { s.classList.add("off9"); return [s, false]; }).concat(chips.map(function (s) { s.classList.add("off9"); return s.querySelector("button") ? [s, true] : null; }).filter(Boolean)), at = root;
    if (ch.length === 1) ch[0][1] = true;
    var px = ch.map(function (c) { return proxy(c[0], c[1]); }), old = oldTile(name), room = 4 - px.length - (old ? 1 : 0), late = null;
    if (tiles.length > room) {
      var rest = tiles.slice(room - 1); tiles = tiles.slice(0, room - 1);
      rest.forEach(function (b) { b.classList.remove("h9", "tt9"); b.classList.add("off9"); });
      late = h("button", { type: "button", class: "h9 tt9", onclick: function () { choose("More", rest.map(function (b) { var i = b.querySelector(".ic"); return [b.dataset.t || textOf(b), function () { b.click(); }, false, i ? i.cloneNode(true) : null]; })); } }, ic("ellipsis"), h("span", null, "More"));
    }
    /* since 1.16 every button but the first stands in one line that is moved with a finger. The buttons themselves stay, hidden, and are pressed from there */
    if (K.chips16) {
      btns.forEach(function (b) { if (b !== first) { b.classList.remove("h9", "tt9"); b.classList.add("off9"); } });
      var chip = K.chips16(root, name, ch.map(function (c) { var l = Array.prototype.slice.call(c[0].querySelectorAll("button")), on = l.filter(function (b) { return b.getAttribute("aria-pressed") === "true"; })[0] || l[0]; return [textOf(on), function () { choose("Show", l.map(function (b) { return [textOf(b), function () { b.click(); }, b === on]; })); }]; }),
        btns.filter(function (b) { return b !== first; }).map(function (b) { var i = b.querySelector(".ic"); return [WORD[textOf(b)] || textOf(b), function () { b.click(); }, i ? i.cloneNode(true) : null]; }).concat(old ? [[OLD[name][0], function () { old.click(); }, "folder-open"]] : []));
      if (chip) root.append(chip); if (K.stocky(name)) K.stockBar(root, name, own); return;
    }
    var mine = [late, old].concat(px).filter(Boolean), all = tiles.concat(mine);
    mine.forEach(function (x) { x.classList.add("mine9"); at.append(x); });
    /* one tile alone stands beside the New button when there is no search */
    if (all.length === 1 && line.length === 1) { line[0].style.setProperty("--w9", 8); all[0].classList.add("l9", "b9"); all[0].style.setProperty("--w9", 4); }
    else all.forEach(function (x) { x.classList.toggle("l9", all.length < 3); x.style.setProperty("--w9", 12 / all.length); });
    if (K.scrolls(name)) K.stockBar(root, name, own);
  }

  /* ---------- 3. A RECORD AS A TILE ---------- */
  var PAPER = /^(Tax invoice|Quotation|Bill of supply|Proforma invoice|Proforma|Credit note|E-way challan|Challan|Invoice)\s+(?=\S*\d)/i, SKIP = /^(edit|view|see|share|more|open|change|call)\b/i, SHORT = { "Add payment": "Payment", "Goods are back": "Goods back", "Make invoice": "Make invoice", "Maintenance done": "Done", "Serviced today": "Serviced", "Bill the open hours of this project": "Bill hours", "Write the report": "Write report" };
  function mini(el) {
    if (el.dataset.m9) return; el.dataset.m9 = "1";
    var pk = el.querySelector("[data-path]"); if (pk) el.dataset.pick = pk.dataset.path;
    var li = el.matches("li"), go = li ? el.querySelector(":scope > button") : el.querySelector(".dgo") || el.querySelector(":scope > button:not(.by9)"), from = go || el, num = from.querySelector(".num"), name = Array.prototype.filter.call(from.querySelectorAll("b"), function (b) { return b !== num && !b.closest(".pill"); })[0];
    if (!name || el.querySelector("input, select, textarea, .seg, table")) { el.classList.add("wide9"); return; }
    var pill = from.querySelector(".pill") || el.querySelector(".pill"), subs = Array.prototype.map.call(from.querySelectorAll(".sub, small"), function (x) { return x.closest(".pill") || x.contains(name) ? "" : x.textContent.trim(); }).filter(Boolean), by = el.querySelector(".by9"), who = by ? (/ by (.+?),/.exec(by.textContent) || [])[1] || "" : "";
    var acts = Array.prototype.filter.call(el.querySelectorAll(".actions .btn, .actions .ib"), function (b) { return !b.disabled; }), share = acts.filter(function (b) { return /^share/i.test(textOf(b)); })[0], wa = acts.filter(function (b) { return b.matches(".wa10"); })[0],
      main = acts.filter(function (b) { return b.matches(".dark, .primary"); })[0] || acts.filter(function (b) { return b !== share && b !== wa && !SKIP.test(textOf(b)) && /payment|paid|invoice|order|done|back|mail|remind|visit|came/i.test(textOf(b)); })[0] || acts.filter(function (b) { return /^view/i.test(textOf(b)); })[0];
    var sub = (subs[0] || "").replace(PAPER, "").replace(/ · /g, ", "), amount = num ? num.textContent.trim() : "", inIt = document.createElement("div");
    inIt.className = el.className + " full9"; if (li) inIt.className = "box full9"; Array.prototype.slice.call(el.childNodes).forEach(function (x) { inIt.append(x); });
    var open = acts.length || !go || go.disabled ? function () { peek(name.textContent, inIt); } : function () { go.click(); }, by1 = function (b, t, icon) { return h("button", { type: "button", "aria-label": t + ", " + name.textContent, onclick: function () { b.click(); } }, icon ? ic(icon) : h("span", null, t)); };
    el.className = "m9" + (acts.length ? "" : " few9") + (amount ? "" : " noa9");
    var pic = K.rowPic(el, name.textContent);
    el.append.apply(el, [pic, h("button", { type: "button", class: "tap9", "aria-label": [name.textContent, amount, sub, pill && pill.textContent].filter(Boolean).join(", "), onclick: open }), h("b", { class: "nm" }, name.textContent),
      amount || pill ? h("span", { class: "ln" }, amount ? h("b", { class: "am" + (num.matches(".none10") ? " none10" : "") }, amount) : null, pill ? pill.cloneNode(true) : null) : null, h("span", { class: "sb" }, h("small", null, sub), who ? h("small", { class: "wh" }, who.replace(/^Sample /, "")) : null),
      /* since 1.16 a row has one round button. It opens what can be done with the record */
      main || share ? h("span", { class: "bt" }, h("button", { type: "button", "aria-label": "More for " + name.textContent, onclick: function () { choose(name.textContent, [["Open", open, false, ic("eye")]].concat([main && !/^view/i.test(textOf(main)) ? [SHORT[textOf(main)] || textOf(main), function () { main.click(); }, false, ic("circle-check")] : null, wa ? ["Send on WhatsApp", function () { wa.click(); }, false, ic("whatsapp")] : null, share ? ["View and share", function () { share.click(); }, false, ic("share-2")] : null].filter(Boolean))); } }, ic("ellipsis"))) : null].filter(Boolean));
  }
  /* the whole record with every button, from below. A button closes this first, then does its work */
  function peek(title, box) {
    var s = K.openSheet(title, box, { guard: false, cls: "" });
    var gone = false;
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button, a"); if (!b || b.tagName === "A" || gone || (b.closest(".menu9f"))) return;
      e.stopPropagation(); e.preventDefault(); gone = true; K.closeSheet(function () { b.click(); });
    }, true);
  }
  var LONG = { items: 1, stock: 1, customers: 1, amc: 1 };
  function tilesOf(root) {
    var L = each(root, ".cards, ul.flist").filter(function (x) { return x.matches(".cards") || x.parentElement.querySelector(":scope > .pg9mark") || (LONG[K.current()] && x.querySelector("li > button")); });
    L.forEach(function (x) { x.classList.add("tl9"); x.classList.remove("box"); Array.prototype.forEach.call(x.children, function (c) { if (c.matches(".dcard, .rec9, li, .box")) mini(c); }); });
    return L;
  }

  /* ---------- 4. HOW MANY TILES FIT ---------- */
  function edge(x) { return x.getBoundingClientRect().top + scrollY; }
  K.floor9 = function () { var d = K.$(".bar9"), H = document.documentElement.clientHeight; return d ? Math.min(H, H - (innerHeight - d.getBoundingClientRect().top)) - 8 : H - 76; };
  K.phonePass = function (root, name) {
    root.classList.remove("sc10"); headOf(root, name); var L = tilesOf(root); if (!L.length) return false;
    if (K.scrolls(name)) { K.stockLook(root, name, L); return false; }
    var fs = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--fs")) || 1, least = Math.round((L[0].querySelector(".bt") ? 86 : 66) * fs), floor = K.floor9() - 44, room = floor - edge(L[0]) + 8, rows = Math.max(1, Math.min(4, Math.floor(room / (least + 8)))), P = K.VS.lastPaged;
    root.style.setProperty("--th", Math.min(Math.round(128 * fs), Math.floor(room / rows) - 8) + "px");
    if (P && P.name === name && root.querySelector(".pg9mark")) {
      K.VS.per = K.VS.per || {}; var per = Math.max(2, rows * 2); if ((K.VS.per[P.key] || 8) !== per && !P.again) { K.VS.per[P.key] = per; P.again = true; P.redraw(); return true; }
    }
    return false;
  };
  K.phoneOff = function (root) { root.classList.remove("pg9"); root.querySelectorAll(".mine9").forEach(function (x) { x.remove(); }); };

  /* ---------- 5. THE MENU BEHIND THE ROUND BUTTON ---------- */
  K.me9 = function (account) {
    var dark = document.documentElement.getAttribute("data-mode") === "dark", on = Y.online().filter(function (x) { return x.on; }).length, go = function (f) { return function () { K.closeSheet(f); }; }, to = function (n) { return go(function () { K.nav(n); }); };
    var row = function (icon, t, s, f) { return h("button", { type: "button", onclick: f }, h("i", null, ic(icon)), h("span", null, h("b", null, t), h("small", null, s))); }, st = Y.state();
    K.openSheet(st.guest ? "Guest" : K.nameOf(st.email) || "Account", h("div", { class: "me9" },
      row("plus", "Create", "Any paper or record", to("create")), row("clipboard-check", "Today", "What waits today", to("today")), row("calendar-days", "Calendar", "Work by date", to("calendar")), row("chart-column", "Reports", "Sales and money", to("reports")),
      row("users", on + " online", "Who is here now", go(function () { K.$("#online9").click(); })), row("history", "History", "Who changed what", to("history")), row(dark ? "sun" : "moon", dark ? "Light look" : "Dark look", "Change the look", go(function () { K.look9mode(dark ? "" : "dark"); })), row("settings", "Settings", "Company, look, Home", to("settings")),
      row("circle-question-mark", "Help", "Guide and questions", to("help")), row("user", "Account", st.guest ? "Guest login" : st.text, go(account))), { guard: false });
  };

  /* ---------- 6. A SWIPE TO THE NEXT PAGE ---------- */
  var x0 = 0, y0 = 0, ok = false;
  addEventListener("touchstart", function (e) { var t = e.touches[0]; ok = e.touches.length === 1 && K.small9() && !!e.target.closest("#main") && !e.target.closest(".table-wrap, input, .fscroll, .sheet, .path9"); x0 = t.clientX; y0 = t.clientY; }, { passive: true });
  addEventListener("touchend", function (e) {
    if (!ok) return; ok = false; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; if (Math.abs(dx) < 60 || Math.abs(dy) > 40 || x0 < 24 || x0 > innerWidth - 24) return;
    var b = document.querySelector('#main .pager [aria-label="' + (dx < 0 ? "Next page" : "Page before") + '"]'); if (b && !b.disabled) b.click();
  }, { passive: true });
});

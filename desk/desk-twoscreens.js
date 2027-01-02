/* ==========================================================
   ONE SCREEN OR TWO, new in version 9
   On a phone no page is longer than one screen, on a computer none is longer than two. A longer one is cut into pages, with the arrows of every long list below it.

   How: after a page is drawn, its rows and boxes are measured. Those that end below the second screen are hidden and come on the next page.
   Nothing is taken out of the page, so a total, a search or a Save button works on everything, also on what is hidden.
   A list that already has pages of its own only gets shorter ones.
   Left alone: Home, the pages of icons, and the forms, which slide up over the page.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, THIN = ".pc9, .fb9, .fb9 > .main, .fb9 .items, .table-wrap, table, tbody, dl, .bars, .kv", LISTS = "ul, .stack, .cols9, .cards, .board9, .toolrow9, .home9, .grid2, .loop9", at = {}, sig = {}, bar = h("div", { class: "fold9" }), busy = false, main = null;
  function units(el, out) {
    Array.prototype.forEach.call(el.children, function (x) {
      if (x === bar || x.matches(".off9") || (!x.dataset.cut && !x.offsetParent && !x.matches(".pc9"))) return;
      if (K.small9() && x.childElementCount && (x.matches(THIN) || (x.matches("section, .box, .c9, .stack > div, article") && !x.matches(".h9, .m9, .c-chart, .c-ring") && x.offsetHeight > innerHeight * 0.4))) return units(x, out);
      if ((x.matches(LISTS) || (x.matches("section, .box, .c9") && !x.matches(".c-ring") && x.querySelector("ul, .toolrow9, .loop9"))) && !x.closest(".gone9") && x.childElementCount) units(x, out); else out.push(x);
    });
    return out;
  }
  function skip(n) { return n === "home" || /^(in-|create$|all$)/.test(n) || (K.small9() && /^(settings|mail|help|guide|vouchers|design|tally)$/.test(n)) || (!K.small9() && /^(create-more|calendar|files|guide|help)$/.test(n)); }
  function fold() {
    if (busy || !main) return;
    var name = K.current(), v = K.views[name], root = v && v.el; if (!root || !root.isConnected) return;
    busy = true;
    root.querySelectorAll("[data-cut]").forEach(function (x) { x.hidden = false; delete x.dataset.cut; }); bar.remove();
    var small = K.small9();
    if (small && !skip(name)) { busy = false; var redrawn = K.phonePass(root, name); if (redrawn) return; busy = true; } else if (!small) { K.phoneOff(root); K.widePics(root, name); }
    if (!skip(name) && !root.querySelector(".design10, .wide15") && !root.matches(".wide15")) {
      if (small) { /* since 1.16 a phone scrolls, so nothing is cut */ if (!K.scrolls(name) && one(root, name)) return; } else {
      var two = document.documentElement.clientHeight * 2, pad = parseFloat(getComputedStyle(K.$("#frame")).paddingBottom) + (innerWidth >= 1000 ? 17 : 0);
      if (document.documentElement.scrollHeight > two + 4) {
        var l = units(root, []).map(function (x) { var r = x.getBoundingClientRect(); return { el: x, a: r.top + scrollY, b: r.bottom + scrollY }; }).filter(function (x) { return x.b > x.a; });
        var own = root.querySelector(".pager"), P = K.VS.lastPaged;
        if (own && P && P.name === name && !P.done) {
          /* the list has its own pages: as many rows as fit */
          var rows = l.filter(function (x) { return x.el.matches("li, .dcard, .cards > *, tr"); }), fit = rows.filter(function (x) { return x.b < two - pad - 70; }).length;
          if (rows.length && fit < rows.length) { K.VS.per = K.VS.per || {}; K.VS.per[P.key] = Math.max(4, fit); P.done = true; busy = false; P.redraw(); return; }
        }
        var list = l.findIndex(function (x) { return x.el.matches("li") || x.el.parentNode.matches(".cards, .toolrow9, .loop9"); }), from = list > 0 && l[list].a < document.documentElement.clientHeight * 0.9 ? l[list].a : l.length ? l[0].a : 0, room = two - pad - 66 - from, page = 0, start = from, s = Array.prototype.map.call(root.querySelectorAll("input[type=search], [aria-pressed=true]"), function (x) { return x.value || x.textContent; }).join("|");
        l.sort(function (a, b) { return a.a - b.a; }).forEach(function (x) { if (x.a < from - 1 || x.el.matches(".keep9")) { x.p = -1; return; } if (x.b - start > room && x.a > start + 1) { page++; start = x.a; } x.p = page; });
        if (page) {
          if (sig[name] !== s) { sig[name] = s; at[name] = 0; }
          var now = (at[name] = Math.min(at[name] || 0, page));
          l.forEach(function (x) { if (x.p >= 0 && x.p !== now) { x.el.hidden = true; x.el.dataset.cut = "1"; } });
          /* a box with nothing left to show goes too */
          root.querySelectorAll("section, .box, .c9, ul, .stack, .cards").forEach(function (x) { if (!x.hidden && x.querySelector("[data-cut]") && !l.some(function (u) { return !u.el.hidden && x.contains(u.el) && !u.el.matches("h2, h3, h4, header, .boxhd"); })) { x.hidden = true; x.dataset.cut = "1"; } });
          bar.replaceChildren(K.pager(page + 1, 1, now + 1, function (n) { at[name] = n - 1; fold(); scrollTo(0, n > 1 && from > document.documentElement.clientHeight * 0.6 ? from - 80 : 0); })); root.after(bar);
        }
      }
      }
    }
    seen.takeRecords(); busy = false;
  }
  /* a phone: what stands on top stays, the rest comes one screen at a time. A heading stays with its rows, also on the next page */
  function one(root, name) {
    var y = function (v) { return v + scrollY; }, floor = K.floor9(), own = root.querySelector(".pager"), l = units(root, []).map(function (x) { var r = x.getBoundingClientRect(); return { el: x, a: y(r.top), b: y(r.bottom) }; }).filter(function (x) { return x.b > x.a && !x.el.matches(".pager, .pg9mark"); }).sort(function (a, b) { return a.a - b.a; });
    if (!l.length) return;
    var P = K.VS.lastPaged, mark = root.querySelector(".pg9mark");
    if (mark && P && P.name === name && !root.querySelector(".m9")) {
      /* a list with pages of its own, which is not made of tiles: as many rows as fit */
      var rows = l.filter(function (x) { return x.el.matches("li, tr"); }), fit = rows.filter(function (x) { return x.b < floor - 44; }).length;
      if (rows.length && fit < rows.length) { K.VS.per = K.VS.per || {}; K.VS.per[P.key] = Math.max(2, fit); busy = false; P.redraw(); return true; }
    }
    if (own && !bar.contains(own)) return;
    if (l[l.length - 1].b <= floor) return;
    var top = l.filter(function (x) { return x.el.matches(".h9"); }).reduce(function (n, x) { return Math.max(n, x.b); }, 0), HEAD = "h2, h3, h4, header, .boxhd, thead", body = l.filter(function (x) { return !x.el.matches(".h9"); }), start = top || (body[0] ? body[0].a : 0), at0 = start, room = floor - 46 - start, page = 0, extra = 0;
    body.forEach(function (x) {
      if (x.b - at0 + extra > room && x.a > at0 + 1) { page++; at0 = x.a; var s = x.el.closest("section, .box, .c9"); extra = s && x.el.parentNode !== root && !x.el.matches(HEAD) && s.querySelector(HEAD) ? 46 : 0; }
      x.p = page;
    });
    /* a heading that would stand alone at the end goes with its rows */
    body.forEach(function (x, i) { if (x.el.matches(HEAD) && body[i + 1] && body[i + 1].p > x.p) x.p = body[i + 1].p; });
    if (!page) return;
    var s = Array.prototype.map.call(root.querySelectorAll("input[type=search], [aria-pressed=true]"), function (x) { return x.value || x.textContent; }).join("|");
    if (sig[name] !== s) { sig[name] = s; at[name] = 0; }
    var now = (at[name] = Math.min(at[name] || 0, page)), shown = body.filter(function (x) { return x.p === now; });
    var need = function (x) { if (!x.el.matches(HEAD) || x.p > now) return false; var s = x.el.matches("thead") ? x.el.parentNode : x.el.closest("section, .box, .c9"); return !!s && s !== root && shown.some(function (u) { return u !== x && s.contains(u.el); }); };
    body.forEach(function (x) { if (x.p !== now && !need(x)) { x.el.hidden = true; x.el.dataset.cut = "1"; } });
    root.querySelectorAll("section, .box, .c9, ul, .stack, .cards, .cols9, .table-wrap, dl, article").forEach(function (x) { if (!x.hidden && x.querySelector("[data-cut]") && !body.some(function (u) { return !u.el.hidden && x.contains(u.el); })) { x.hidden = true; x.dataset.cut = "1"; } });
    bar.replaceChildren(K.pager(page + 1, 1, now + 1, function (n) { at[name] = n - 1; fold(); scrollTo(0, 0); })); root.after(bar);
  }
  /* a computer: the colour picture in front of each record */
  K.widePics = function (root, name) {
    var bar = root.querySelector(".bar"), k = K.chartKey16 && K.chartKey16(name), b = function (icon, t, go) { return h("button", { type: "button", class: "btn w16", onclick: go }, K.ic(icon), t); };
    if (bar && !root.querySelector(".w16") && (K.T9.by[K.toolOf ? K.toolOf(name) : name])) {
      if (k && K.charts16()[k]) bar.append(b("chart-column", "Chart", function () { K.chart16(k); }));
      if (!root.querySelector(':scope [aria-label="Share a list"], :scope [aria-label="Share"]') && !Array.prototype.some.call(bar.querySelectorAll('button'), function (x) { return /^share/i.test(x.textContent.trim()); }) && root.querySelector(".cards, ul.flist, table, .rws16, .bars, dl")) bar.append(b("share-2", "View and share", function () { window.Kit.share(K.scan16(root, name)); }));
    }
    root.querySelectorAll(".cards > .rec9, .cards > .dcard").forEach(function (x) { if (x.dataset.px) return; x.dataset.px = "1"; var b = x.querySelector("b:not(.num)"); x.classList.add("wp16"); x.prepend(h("i", { class: "pc16" }, K.pic(K.recPic(name, b ? b.textContent : "")))); });
    root.querySelectorAll("li[data-item] > button > .ic:first-child").forEach(function (x) { var i = K.byId(K.S.items, x.closest("li").dataset.item); if (i) x.replaceWith(h("i", { class: "pc16" }, K.pic(K.itemPic(i)))); });
  };
  var seen = new MutationObserver(function (l) { if (!busy && l.some(function (x) { return x.target !== main || x.addedNodes.length; })) fold(); }), t = 0;
  addEventListener("resize", function () { clearTimeout(t); t = setTimeout(function () { K.VS.per = {}; fold(); }, 120); });
  K.watchFold = function () { main = K.$("#main"); seen.observe(main, { childList: true, subtree: true }); };
});

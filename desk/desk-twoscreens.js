/* ==========================================================
   TWO SCREENS, new in version 9
   No page is longer than two screens. A longer one is cut into pages, with the arrows and numbers of every long list below it.

   How: after a page is drawn, its rows and boxes are measured. Those that end below the second screen are hidden and come on the next page.
   Nothing is taken out of the page, so a total, a search or a Save button works on everything, also on what is hidden.
   A list that already has pages of its own only gets shorter ones.
   Left alone: Home, the pages of icons, and the forms, which slide up over the page.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, LISTS = "ul, .stack, .cols9, .cards, .board9, .toolrow9, .home9, .grid2, .loop9", at = {}, sig = {}, bar = h("div", { class: "fold9" }), busy = false, main = null;
  function units(el, out) {
    Array.prototype.forEach.call(el.children, function (x) {
      if (x.classList.contains("fold9") || (!x.dataset.cut && !x.offsetParent)) return;
      if ((x.matches(LISTS) || (x.matches("section, .box, .c9") && x.querySelector("ul, .toolrow9, .loop9"))) && !x.closest(".gone9") && x.childElementCount) units(x, out); else out.push(x);
    });
    return out;
  }
  function skip(n) { return n === "home" || /^(in-|create|all$|calendar$|files$)/.test(n); }
  function fold() {
    if (busy || !main) return;
    var name = K.current(), v = K.views[name], root = v && v.el; if (!root || !root.isConnected) return;
    busy = true;
    root.querySelectorAll("[data-cut]").forEach(function (x) { x.hidden = false; delete x.dataset.cut; }); bar.remove();
    if (!skip(name)) {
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
    seen.takeRecords(); busy = false;
  }
  var seen = new MutationObserver(function (l) { if (!busy && l.some(function (x) { return x.target !== main || x.addedNodes.length; })) fold(); }), t = 0;
  addEventListener("resize", function () { clearTimeout(t); t = setTimeout(function () { K.VS.per = {}; fold(); }, 120); });
  K.watchFold = function () { main = K.$("#main"); seen.observe(main, { childList: true, subtree: true }); };
});

/* ==========================================================
   DESK VIEW, new in version 9
   Shows a paper or a file on the screen, before anything is shared or saved.

   This file stands on its own. Another app can use it when its kit K has:
   h, ic, btn, iconBtn, openSheet, closeSheet, toast, pdfReader (gives the pdf.js library), and for the other parts the ones named there.

   PARTS
   1  viewBtn: the View button. viewOf: which paper belongs to an open form, so the button can stand at its top and its bottom
   2  viewPaper: a paper of the app, drawn from the very PDF that Share gives
   3  A paper for records that have none of their own, such as an item or a customer
   4  viewFile: an old file. PDF, photo, Excel, CSV, Word, text, and the files of Google itself
   5  drawPdf: the pages of a PDF, sharp at every size, drawn only when they come into sight
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, btn = K.btn, num = K.num, Y = window.JF_SYNC;

  /* ---------- 1. THE BUTTON ---------- */
  /* look gives the paper, or nothing when there is none. It may take a moment. */
  K.viewBtn = function (look, cls) {
    var b = btn("View", "eye", async function () {
      b.disabled = true;
      try { var o = await look(); if (o) K.viewPaper(o); } catch (e) { K.toast("Could not show it now. Try again.", true); }
      b.disabled = false;
    }, (cls || "") + " view9");
    return b;
  };
  K.hasView = function (foot) { return [].concat(foot || []).some(function (x) { return x && x.nodeType && (x.look9 || (x.querySelector && x.querySelector(".view9"))); }); };
  /* s: the open page, o: how it was opened. A form with a paper of its own knows it, everything else gets the plain paper of part 3. */
  K.viewOf = function (s, o, title) {
    if (o.view) return o.view;
    if (!("rec" in o)) return null;
    return function () {
      var box = s.panel.querySelector("footer .saveshare");
      return box && box.look9 ? box.look9() : plain(s.body, title);
    };
  };

  /* ---------- 2. A PAPER OF THE APP ---------- */
  /* o: title, name, pdf() as for Share. share: what the Share button does. edit: opens the form */
  K.viewPaper = function (o) {
    var c = o.pdf(), bytes = c.d.output("arraybuffer"), v = K.drawPdf(bytes), foot = [];
    if (o.edit) foot.push(btn("Change", "pencil", function () { K.closeSheet(o.edit); }, "grow"));
    foot.push(btn("Share", "share", function () { K.closeSheet(o.share || function () { K.shareSheet9(o); }); }, "primary grow"));
    return K.openSheet(o.title, v.el, { guard: false, wide: true, cls: "paper9", foot: foot });
  };

  /* ---------- 3. A PLAIN PAPER FROM WHAT STANDS ON THE PAGE ---------- */
  function shown(e) { return !!e.getClientRects().length || !!e.closest("details:not([open])"); }
  function said(e) {
    if (e.type === "checkbox") return e.checked ? "Yes" : "";
    if (e.tagName === "SELECT") return e.value === "" ? "" : ((e.selectedOptions[0] || {}).textContent || "").trim();
    var v = String(e.value || "").trim();
    return /^\d{4}-\d\d-\d\d$/.test(v) ? K.dmy(v) : v;
  }
  function field(e) { return !/^(file|search|hidden|password|button|submit|radio)$/.test(e.type) && !e.closest("[data-free]"); }
  function labelOf(e) { var l = e.closest("label"), s = l && l.querySelector("span"); return ((s && s.textContent) || e.getAttribute("aria-label") || e.placeholder || "").replace(/\s*\(₹\)/, " (Rs.)").replace(/₹/g, "Rs.").trim(); }
  function clean(s) { return String(s).replace(/₹\s*/g, "Rs. ").replace(/\u00a0/g, " ").trim(); }
  function plain(body, title) {
    var parts = [], rows = [], cur = null;
    function flush() { if (rows.length) parts.push({ k: "facts", r: rows }); rows = []; if (cur) parts.push(cur); cur = null; }
    body.querySelectorAll("h2, h4, input, select, textarea, dl.facts9, table, .totals").forEach(function (e) {
      if (!shown(e) || e.closest(".by9, .hist9, .views")) return;
      var row = e.closest(".irow");
      if (/^H/.test(e.tagName)) { flush(); parts.push({ k: "head", t: clean(e.textContent) }); return; }
      if (e.tagName === "DL") { if (cur) flush(); var d = e.querySelectorAll("dt"); d.forEach(function (x) { rows.push([clean(x.textContent), clean(x.nextElementSibling.textContent)]); }); return; }
      if (e.className === "totals") { if (cur) flush(); e.childNodes.forEach(function (x) { var s = x.children; if (s && s.length > 1) rows.push({ bold: true, cells: [clean(s[0].textContent), clean(s[1].textContent)] }); }); return; }
      if (e.tagName === "TABLE") {
        flush(); var tr = [].slice.call(e.rows), hd = e.tHead ? tr.shift() : null, cell = function (r) { return [].slice.call(r.cells).map(function (c) { return clean(c.innerText); }); };
        if (tr.length) parts.push({ k: "table", h: hd ? cell(hd) : null, r: tr.map(cell) }); return;
      }
      if (!field(e)) return;
      var v = clean(said(e)), l = labelOf(e);
      if (row) {
        if (rows.length) flush();
        if (!cur) cur = { k: "table", h: [], r: [], last: null };
        if (cur.last !== row) { cur.last = row; cur.r.push([]); }
        l = l.replace(/\s*\d+$/, ""); if (/^Description/.test(l)) l = "Description";
        var n = cur.h.indexOf(l); if (n < 0) n = cur.h.push(l) - 1; cur.r[cur.r.length - 1][n] = v; return;
      }
      if (cur) flush();
      if (v) rows.push([l, v]);
    });
    flush();
    parts = parts.filter(function (p, n) { return p.k !== "head" || (parts[n + 1] && parts[n + 1].k !== "head"); });
    /* "Edit item" becomes Item. "Vehicle: Service van" becomes Vehicle, with the name under it. */
    var m = /^(.*?)(?:: | from )(.*)$/.exec(title.replace(/^(Edit|New|Change) /, "")), word = m ? m[1] : title.replace(/^(Edit|New|Change) /, ""), rest = m ? m[2] : "";
    word = word.charAt(0).toUpperCase() + word.slice(1); if (word.length > 34) { rest = word; word = "Record"; }
    if (rest && !parts.some(function (p) { return p.k === "facts" && p.r.some(function (x) { return x[1] === rest; }); })) parts.unshift({ k: "facts", r: [["Name", rest]] });
    title = word + (rest ? ", " + rest : "");
    return {
      title: title, name: title + " " + K.dmy(K.iso(K.today())), dir: "Reports",
      pdf: function () {
        var c = K.newPdf(), W = 179.6;
        K.letterhead(c, K.biz(), word.toUpperCase(), "AS ON " + K.dmy(K.iso(K.today())));
        if (!parts.length) K.table(c, [{ w: W }], ["Nothing is filled in yet"], [[""]], {});
        parts.forEach(function (p) {
          if (p.k === "head") { c.y += 3; K.secHead(c, p.t.toUpperCase()); }
          else if (p.k === "facts") { K.table(c, [{ w: 58 }, { w: W - 58 }], ["", "Details"], p.r, {}); c.y += 3; }
          else {
            var keep = []; for (var i = 0; i < Math.max.apply(0, p.r.map(function (r) { return r.length; })); i++) if (p.r.some(function (r) { return r[i]; })) keep.push(i);
            keep = keep.slice(0, 7);
            var wide = keep.map(function (i) { return Math.min(46, Math.max(7, ((p.h && p.h[i]) || "").length, Math.max.apply(0, p.r.map(function (r) { return String(r[i] || "").length; })))); }), all = wide.reduce(function (a, b) { return a + b; }, 0);
            if (keep.length) K.table(c, keep.map(function (i, n) { return { w: (wide[n] / all) * W, a: p.r.every(function (r) { return !r[i] || /^(Rs\. )?-?[\d,. ]+$/.test(r[i]); }) ? "r" : "l" }; }), keep.map(function (i) { return (p.h && p.h[i]) || ""; }), p.r.map(function (r) { return keep.map(function (i) { return r[i] || ""; }); }), {});
            c.y += 3;
          }
        });
        K.footers(c, "Made from J Fire Desk on " + K.dmy(K.iso(K.today())) + ".");
        return c;
      }
    };
  }

  /* ---------- 4. AN OLD FILE ---------- */
  var GOT = {}, ORDER = [];
  /* the file itself. The last few stay in memory, so the pane and the page do not fetch it twice. */
  K.fileBlob = async function (f) {
    if (f.blob) return typeof f.blob === "function" ? f.blob() : f.blob;
    if (GOT[f.id]) return GOT[f.id];
    var google = /^application\/vnd\.google-apps\./.test(f.mimeType || ""), b = google ? await Y.getPdf(f.id) : await Y.getFile(f.id);
    if (!b.type && f.mimeType && !google) b = new Blob([b], { type: f.mimeType });
    GOT[f.id] = b; ORDER.push(f.id); if (ORDER.length > 8) delete GOT[ORDER.shift()];
    return b;
  };
  function endOf(f) { return (/\.([a-z0-9]+)$/i.exec(f.name || "") || ["", ""])[1].toLowerCase(); }
  function grid(rows) {
    var n = Math.min(40, Math.max.apply(0, [0].concat(rows.map(function (r) { return r.length; }))));
    return h("div", { class: "table-wrap" }, h("table", { class: "t9 sheet9" }, h("tbody", null, rows.slice(0, 500).map(function (r) {
      var c = []; for (var i = 0; i < n; i++) { var v = r[i]; c.push(h("td", { class: typeof v === "number" ? "num" : null }, v == null ? "" : typeof v === "number" ? String(Math.round(v * 100) / 100) : String(v))); }
      return h("tr", null, c);
    }))), rows.length > 500 ? h("p", { class: "note" }, "The first 500 rows are shown.") : null);
  }
  async function word(buf) {
    var z = await K.unzip(buf); if (!z.has("word/document.xml")) return null;
    var x = new DOMParser().parseFromString(await z.text("word/document.xml"), "application/xml"), body = x.getElementsByTagNameNS("*", "body")[0], out = [];
    function text(p) { return [].slice.call(p.getElementsByTagNameNS("*", "*")).map(function (e) { return e.localName === "t" ? e.textContent : e.localName === "tab" && e.parentNode.localName === "r" ? "\t" : e.localName === "br" ? "\n" : ""; }).join(""); }
    [].slice.call(body.childNodes).forEach(function (e) {
      if (e.localName === "p") { var s = text(e); if (s.trim()) out.push(h("p", null, s)); }
      else if (e.localName === "tbl") out.push(grid([].slice.call(e.getElementsByTagNameNS("*", "tr")).map(function (r) { return [].slice.call(r.childNodes).filter(function (c) { return c.localName === "tc"; }).map(text); })));
    });
    return out;
  }
  /* puts the file into el. small: only the first page, for the pane */
  K.showFile = async function (f, el, small) {
    var e = endOf(f), m = f.mimeType || "", google = /^application\/vnd\.google-apps\./.test(m), say = function (t) { K.fill(el, h("div", { class: "empty" }, t)); };
    if (num(f.size) > 4e7) return say("This file is large. Open it in Google Drive.");
    if (!google && /^(video|audio)\//.test(m)) return say("A video or sound opens in Google Drive.");
    say("Opening the file");
    var b;
    try { b = await K.fileBlob(f); } catch (x) { return say(navigator.onLine === false ? "You are offline. This file is only in Google Drive." : "Could not get the file. Try again, or open it in Google Drive."); }
    try {
      if (google || /pdf$/.test(m) || e === "pdf") { var v = K.drawPdf(await b.arrayBuffer(), small); K.fill(el, v.el); return; }
      if (/^image\//.test(m) || /^(jpe?g|png|webp|gif|heic)$/.test(e)) {
        var u = URL.createObjectURL(b), i = h("img", { src: u, alt: f.name, onload: function () { setTimeout(function () { URL.revokeObjectURL(u); }, 500); }, onerror: function () { say("This kind of photo can't be shown here. Open it in Google Drive."); } });
        K.fill(el, h("div", { class: "readpic" }, i)); return;
      }
      if (/^(xlsx|csv|xlsm)$/.test(e) || /spreadsheetml|csv/.test(m)) {
        var l = e === "csv" || /csv/.test(m) ? [{ name: "", rows: K.readText(await b.text()) }] : await K.readBook(await b.arrayBuffer());
        l = l.filter(function (x) { return x.rows.length; });
        K.fill(el, l.length ? l.slice(0, small ? 1 : 12).map(function (x) { return h("section", { class: "stack" }, l.length > 1 && x.name ? h("h4", null, x.name) : null, grid(small ? x.rows.slice(0, 24) : x.rows)); }) : h("div", { class: "empty" }, "This sheet is empty.")); return;
      }
      if (e === "docx" || /wordprocessingml/.test(m)) {
        var w = await word(await b.arrayBuffer());
        if (w) { K.fill(el, h("div", { class: "word9" }, small ? w.slice(0, 16) : w), h("p", { class: "note" }, "Only the words and tables of a Word file are shown here.")); return; }
      }
      if (/^text\//.test(m) || e === "txt") { K.fill(el, h("pre", { class: "word9" }, (await b.text()).slice(0, small ? 1500 : 2e5))); return; }
    } catch (x) { return say("This file could not be opened here. It may be damaged or locked. Try Google Drive."); }
    say("This kind of file can't be shown here. Open it in Google Drive.");
  };
  K.viewFile = function (f, more) {
    var el = h("div", { class: "stack" });
    var s = K.openSheet(f.name, el, { guard: false, wide: true, cls: "paper9", foot: [
      more ? btn("More", "ellipsis", function () { K.closeSheet(more); }, "grow") : null,
      btn("Share", "share", async function (ev) {
        var b = ev.currentTarget; b.disabled = true;
        try { var x = await K.fileBlob(f), g = /^application\/vnd\.google-apps\./.test(f.mimeType || ""); await Y.save({ filename: f.name + (g ? ".pdf" : ""), data: x }); K.toast("File ready"); }
        catch (e) { if (!(e && e.code === "declined")) K.toast("Could not get the file. Open it in Google Drive instead.", true); }
        b.disabled = false;
      }, "primary grow")
    ] });
    K.showFile(f, el);
    return s;
  };

  /* ---------- 5. THE PAGES OF A PDF ---------- */
  /* bytes: the PDF. small: only its first page, without the buttons */
  K.drawPdf = function (bytes, small) {
    var zoom = 1, doc = null, pages = [], box = h("div", { class: "pages9" }), pc = h("span", { "aria-live": "polite" }, "100%"), count = h("span", { class: "sub" }),
      bar = small ? null : h("div", { class: "zoom9" }, count, h("span", { class: "grow" }), K.iconBtn("minus", "Smaller", function () { size(zoom / 1.25); }), pc, K.iconBtn("plus", "Larger", function () { size(zoom * 1.25); }), btn("Fit", null, function () { size(1); }, "small")),
      el = h("div", { class: "see9box" + (small ? " tiny" : "") }, bar, box), watch = null, wide = 0;
    K.fill(box, h("div", { class: "empty" }, "Opening the paper"));
    function size(z) {
      zoom = Math.min(4, Math.max(0.5, z)); if (Math.abs(zoom - 1) < 0.04) zoom = 1; pc.textContent = Math.round(zoom * 100) + "%";
      var mid = box.scrollHeight ? (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth : 0.5; lay(); box.scrollLeft = mid * box.scrollWidth - box.clientWidth / 2;
    }
    function lay() {
      if (!pages.length || !box.clientWidth) return;
      wide = box.clientWidth; var w = Math.min(wide - 2, 900) * zoom;
      pages.forEach(function (p) { p.el.style.width = Math.round(w) + "px"; p.el.style.aspectRatio = p.r; p.done = 0; watch.unobserve(p.el); watch.observe(p.el); });
    }
    async function paint(p) {
      var w = Math.round(p.el.clientWidth * Math.min(2.5, window.devicePixelRatio || 1)); if (!w || p.done === w || p.busy) return;
      w = Math.min(w, 3200); p.busy = true;
      try {
        var g = p.g || (p.g = await doc.getPage(p.n)), v = g.getViewport({ scale: 1 }), c = document.createElement("canvas"), V = g.getViewport({ scale: w / v.width });
        c.width = Math.round(V.width); c.height = Math.round(V.height); c.setAttribute("role", "img"); c.setAttribute("aria-label", "Page " + p.n);
        await g.render({ canvas: c, viewport: V }).promise; p.el.replaceChildren(c); p.done = w;
      } catch (e) {}
      p.busy = false;
    }
    (async function () {
      try {
        var lib = await K.pdfReader();
        doc = await lib.getDocument({ data: new Uint8Array(bytes.slice(0)), isEvalSupported: false, standardFontDataUrl: new URL("./pdfjs/fonts/", document.baseURI).href }).promise;
        var n = small ? 1 : Math.min(doc.numPages, 200), g1 = await doc.getPage(1), v1 = g1.getViewport({ scale: 1 });
        for (var i = 1; i <= n; i++) pages.push({ n: i, r: String(v1.width / v1.height), el: h("div", { class: "page9" }), g: i === 1 ? g1 : null });
        watch = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) paint(pages[[].indexOf.call(box.children, x.target)]); }); }, { rootMargin: "600px 0px" });
        K.fill(box, pages.map(function (p) { return p.el; })); count.textContent = n + (n === 1 ? " page" : " pages");
        lay();
        new ResizeObserver(function () { if (box.clientWidth && Math.abs(box.clientWidth - wide) > 2) lay(); }).observe(box);
      } catch (e) { el.classList.add("bad"); K.fill(box, h("div", { class: "empty" }, e && e.name === "PasswordException" ? "This PDF is locked with a password. Open it in Google Drive." : "Could not show this PDF.")); }
    })();
    return { el: el };
  };
});

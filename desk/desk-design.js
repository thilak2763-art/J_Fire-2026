/* ==========================================================
   DESK, COMPANY DESIGN AND FULL BACKUP, new in version 1.10

   PARTS
   1  The letters of the papers: with the rupee sign, and Tamil, Hindi, Telugu and Kannada drawn as pictures, because a PDF can not join those letters by itself
   2  The design of the papers: logo, colour, head, letters and last line. A sample paper shows every change at once
   3  The full backup with the old files and photos inside
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, fld = K.fld, inp = K.inp, num = K.num, toast = K.toast, fill = K.fill, Y = window.JF_SYNC;

  /* ---------- 1. LETTERS ---------- */
  var INDIC = /[\u0900-\u0d7f]/, FACE = '"JF Tamil","JF Hindi","JF Telugu","JF Kannada",Arial,Helvetica,sans-serif', SCALE = 6, cv = null, seen = {}, count = 0;
  K.INDIC = INDIC;
  function pen() { if (!cv) cv = document.createElement("canvas").getContext("2d"); return cv; }
  function look(style) { return (/italic/.test(style) ? "italic " : "") + (/bold/.test(style) ? "700 " : "400 "); }
  /* width in mm of a text in letters of that size, in points */
  function wide(t, size, style) { var c = pen(); c.font = look(style) + "100px " + FACE; return c.measureText(t).width / 100 * size * 0.3528; }
  function picture(t, size, style, color) {
    var k = [t, size, style, color].join("|"); if (seen[k]) return seen[k]; var px = size * SCALE, c = pen(); c.font = look(style) + px + "px " + FACE; var w = Math.ceil(c.measureText(t).width) + 4, hh = Math.ceil(px * 1.7), e = document.createElement("canvas"); e.width = w; e.height = hh; var x = e.getContext("2d"); x.font = c.font; x.fillStyle = color || "#141414"; x.textBaseline = "alphabetic"; x.fillText(t, 2, px * 1.15);
    if (++count > 600) { seen = {}; count = 0; } return (seen[k] = { u: e.toDataURL("image/png"), w: w / px * size * 0.3528, h: hh / px * size * 0.3528, up: 1.15 * size * 0.3528, pad: 2 / px * size * 0.3528, id: "ind" + k });
  }
  if (window.jspdf) window.jspdf.jsPDF.API.events.push(["initialized", function () {
    var d = this, F = window.JF_TTF, sf = d.setFont, tx = d.text, gw = d.getTextWidth, sp = d.splitTextToSize; if (!F) return;
    Object.keys(F).forEach(function (s) { d.addFileToVFS("Arimo-" + s + ".ttf", F[s]); d.addFont("Arimo-" + s + ".ttf", "Arimo", s); });
    d.setFont = function (n, s, w) { return sf.call(d, n === "helvetica" ? (design().font === "serif" ? "times" : "Arimo") : n, s, w); };
    /* the classic letters of a PDF have no rupee sign */
    var plainRs = function (t) { return d.getFont().fontName === "times" ? (Array.isArray(t) ? t.map(plainRs) : String(t).replace(/\u20b9 ?/g, "Rs. ").replace(/Rs\. \)/g, "Rs.)")) : t; };
    d.getTextWidth = function (t) { t = plainRs(t); return INDIC.test(t) ? wide(t, d.getFontSize(), d.getFont().fontStyle) : gw.call(d, t); };
    d.splitTextToSize = function (t, w, o) {
      t = plainRs(t); if (!INDIC.test(String(t))) return sp.call(d, t, w, o); var out = []; [].concat(t).join("\n").split("\n").forEach(function (l) { var cur = ""; l.split(/\s+/).forEach(function (x) { var y = cur ? cur + " " + x : x; if (cur && d.getTextWidth(y) > w) { out.push(cur); cur = x; } else cur = y; }); out.push(cur); }); return out;
    };
    d.text = function (t, x, y, o) {
      t = plainRs(t); var l = [].concat(t); if (!l.some(function (s) { return INDIC.test(s); })) return tx.call(d, t, x, y, o); var size = d.getFontSize(), st = d.getFont().fontStyle, col = d.getTextColor();
      l.forEach(function (s, i) { if (!INDIC.test(s)) { if (s) tx.call(d, s, x, y + i * size * 0.4057, o); return; } var p = picture(s, size, st, col), a = (o && o.align) || "left", w = p.w - 2 * p.pad; d.addImage(p.u, "PNG", (a === "right" ? x - w : a === "center" ? x - w / 2 : x) - p.pad, y + i * size * 0.4057 - p.up, p.w, p.h, p.id, "FAST"); }); return d;
    };
  }]);

  /* ---------- 2. THE DESIGN ---------- */
  var DEF = { color: "#c8102e", band: "dark", head: "left", font: "sans", foot: "", logo: "", ratio: 0, line: true, rates: "one" }, trial = null;
  function design() { return Object.assign({}, DEF, trial || (S.desk9 && S.desk9.design) || {}); }
  K.designNow = design;
  function rgb(c) { var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [200, 16, 46]; }
  /* called when a paper starts: puts the colours of the company into the fixed colours of the papers */
  K.dress = function () { var g = design(), c = rgb(g.color), P = K.PAPERCOLOR; c.forEach(function (v, i) { P.main[i] = v; P.dark[i] = g.band === "color" ? v : [34, 34, 34][i]; P.sub[i] = Math.round(255 - (255 - v) * 0.28); }); return g; };
  /* the logo in a box of w by hh, in its own proportions. Gives back how wide it became */
  K.paperLogo = function (d, x, y, w, hh, side) { var g = design(), r = g.logo ? g.ratio || 1 : 52 / 27.4, a = Math.min(w, hh * r), b = a / r, px = side === "right" ? x + w - a : side === "center" ? x + (w - a) / 2 : x; d.addImage(g.logo || window.JF_LOGO, "JPEG", px, y + (hh - b) / 2, a, b, g.logo ? "own" + g.logo.length + g.logo.slice(-12) : "jflogo", "FAST"); return a; };
  K.hasOwnLogo = function () { var g = design(); return g.logo ? g : null; };
  K.footLine = function () { return design().foot; };
  /* a picture as JPG on white, 700 points wide at most, so that it travels with the records */
  async function logoOf(file) { var im = null; try { im = await createImageBitmap(file); } catch (e) { im = await K.loadPic(file); } var k = Math.min(1, 700 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k)); var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); return { logo: c.toDataURL("image/jpeg", 0.88), ratio: Math.round(c.width / c.height * 1000) / 1000 }; }
  /* a made-up paper, so that no real name is needed to see the design */
  function sample(kind) {
    var L = [{ desc: "First sample item, 6 kg", hsn: "8424", qty: 4, unit: "Nos", rate: 1500, gst: 18 }, { desc: "Sample service at the site", hsn: "9987", qty: 1, unit: "Job", rate: 800, gst: 18 }], own = K.ans10().state, g0 = design();
    if (g0.rates === "both") { L[0].erate = 150; L[1].erate = 200; } (g0.cols && g0.cols.own || []).forEach(function (o, i) { L.forEach(function (l, x) { l.own = l.own || {}; l.own[o.k] = ["Sample", "Size " + (x + 1)][i]; }); }); if (kind === "BILL OF SUPPLY") L.forEach(function (l) { l.gst = 0; });
    return { id: "design-sample", rates: g0.rates, tc: "Payment : Within 30 days.\nWarranty : As told by the maker.", notes: "A sample note.", docType: kind, copy: kind === "TAX INVOICE" ? "(Original Copy)" : "", no: kind === "TAX INVOICE" ? "INV/12" : kind === "QUOTATION" ? "QT/7" : "BS/3", date: K.iso(K.today()), terms: "30 DAYS", gstMode: "Intra-State", status: "Unpaid", custName: "Sample Customer", custAddress: "12, Sample Street, Coimbatore", custGstin: own + "AAAAA0000A1Z5", custPhone: "00000 00000", subject: kind === "QUOTATION" ? "A sample quotation" : "", heading: "Title of the work", items: [{ sec: true, desc: "First heading" }].concat(L) };
  }
  /* the made-up paper in a design that is only tried */
  K.samplePdf = function (g, kind) { var was = trial; trial = g; try { return K.PAPER.invoices.pdf(sample(kind || "TAX INVOICE")).d.output("arraybuffer"); } finally { trial = was; } };
  var COLORS = ["#c8102e", "#8c1515", "#d2571b", "#0f6b4f", "#1d4ed8", "#12325c", "#6d28d9", "#222222"];
  K.designPanel = function () {
    var el = h("div", { class: "design10" }), form = h("section", { class: "box" }), view = h("section", { class: "box see10" }), paper = h("div", { class: "paper10" }), g = design(), kind = "TAX INVOICE", tab = K.designTab || "look", t = 0, run = 0, admin = K.isAdmin();
    async function show() { var me = ++run, bytes; trial = g; try { bytes = K.PAPER.invoices.pdf(sample(kind)).d.output("arraybuffer"); } finally { trial = null; } var v = K.drawPdf(bytes); if (me !== run) return; v.el.classList.add("one10"); if (paper.firstChild) { v.el.style.position = "absolute"; v.el.style.inset = "0 0 auto 0"; v.el.style.opacity = "0"; } paper.append(v.el); var n = 0, w = setInterval(function () { var c = v.el.querySelector("canvas"); if (++n > 60 || (c && c.width > 1 && c.dataset.done !== "0" && n > 3)) { clearInterval(w); v.el.style.position = v.el.style.inset = v.el.style.opacity = ""; while (paper.firstChild && paper.firstChild !== v.el) paper.firstChild.remove(); } }, 50); }
    function later() { clearTimeout(t); t = setTimeout(show, 220); }
    function set(o, again) { Object.assign(g, o); later(); if (again) draw(); }
    var OWN = { look: ["color", "band", "head", "font", "foot", "logo", "ratio", "line", "deco"], cols: ["rates", "names2", "cols"], parts: ["parts"] };
    function first() { OWN[tab].forEach(function (k) { if (DEF[k] === undefined) delete g[k]; else g[k] = DEF[k]; }); draw(); later(); }
    function draw() {
      var tabs = h("div", { class: "tabs12" }, K.seg([["look", "Look"], ["cols", "Columns"], ["parts", "Sections"]], tab, function (v) { tab = v; draw(); }, "Part of the design")), only = admin ? null : h("p", { class: "note" }, "Only an admin can save a design. You can try one."),
        foot2 = admin ? h("div", { class: "actions keep9" }, btn("Save the design", "check", async function () { var o = Object.assign({}, g); await K.write(function () { return K.db.doc("settings/desk9").set(Object.assign({}, S.desk9, { design: o })); }, "All papers have the new design"); }, "primary"), btn(tab === "look" ? "Back to the first design" : tab === "cols" ? "Back to the usual columns" : "Back to the usual sections", "undo-2", first)) : null;
      el.classList.toggle("whole12", tab === "parts");
      if (tab !== "look") { fill(form, h("div", { class: "boxhd" }, h("h2", null, "Design of your papers")), tabs, only, h("div", { class: "set12" }, tab === "cols" ? K.colsTab(g, set) : K.partsTab(g, set)), foot2); return; }
      var pick = h("input", { type: "file", accept: "image/*", class: "hide", id: "dz-logo", "aria-label": "Choose the logo" }), col = h("input", { type: "color", id: "dz-col", value: g.color, "aria-label": "Own colour" }), foot = inp("dz-foot", "text", g.foot, { maxlength: "110", placeholder: "For example: Thank you for your business" });
      pick.addEventListener("change", async function () { var f = pick.files[0]; if (!f) return; try { set(await logoOf(f), true); } catch (e) { toast("This picture can not be used. Take a PNG or JPG file.", true); } }); col.addEventListener("input", function () { set({ color: col.value }); }); col.addEventListener("change", function () { draw(); }); foot.addEventListener("input", function () { set({ foot: foot.value }); });
      var own2 = h("input", { type: "color", id: "dz-col2", value: (g.deco && g.deco.c2) || "#222222", "aria-label": "Second colour" }), deco = function (o) { return { deco: Object.assign({ k: "none", c2: "#222222", top: 7, bot: 4 }, g.deco, o) }; }; own2.addEventListener("input", function () { set(deco({ c2: own2.value })); });
      fill(form, h("div", { class: "boxhd" }, h("h2", null, "Design of your papers")), tabs, only,
        K.letterheadBox(function () { return g; }, function (d) { set(d, true); view.scrollIntoView({ block: "nearest" }); }),
        h("div", { class: "logo10" }, h("img", { src: g.logo || window.JF_LOGO, alt: "The logo on the papers" }), h("div", { class: "actions" }, btn("Choose a logo", "image", function () { pick.click(); }, "small"), g.logo ? btn("Back to the first logo", "undo-2", function () { set({ logo: "", ratio: 0 }, true); }, "small") : null, pick)),
        h("div", { class: "fld" }, h("span", null, "Colour"), h("div", { class: "cols10" }, COLORS.map(function (c) { return h("button", { type: "button", style: "background:" + c, "aria-label": "Colour " + c, "aria-pressed": String(g.color === c), onclick: function () { set({ color: c }, true); } }, g.color === c ? ic("check") : null); }), h("label", { class: "own10" }, col, "Own"))),
        fld("Head of the paper", K.seg([["left", "Logo left"], ["right", "Logo right"], ["center", "In the middle"]], g.head, function (v) { set({ head: v }, true); }, "Head of the paper")), fld("Title band", K.seg([["dark", "Black"], ["color", "In your colour"], ["light", "White"]], g.band, function (v) { set({ band: v }, true); }, "Title band")), fld("Shapes", K.seg(K.DECOS, (g.deco && g.deco.k) || "none", function (v) { set(deco({ k: v }), true); }, "Shapes")), g.deco && g.deco.k !== "none" ? h("label", { class: "own10 fld" }, own2, "Second colour") : null, fld("Letters", K.seg([["sans", "Plain"], ["serif", "Classic"]], g.font, function (v) { set({ font: v }, true); }, "Letters")),
        h("label", { class: "check" }, (function () { var c = h("input", { type: "checkbox", id: "dz-line" }); c.checked = g.line !== false; c.addEventListener("change", function () { set({ line: c.checked }); }); return c; })(), h("span", null, "A line around the page")), fld("Last line on every page", foot),
        foot2);
    }
    fill(view, h("div", { class: "boxhd" }, h("h2", null, "How it looks"), K.seg([["TAX INVOICE", "Invoice"], ["QUOTATION", "Quotation"], ["BILL OF SUPPLY", "Bill"]], kind, function (v) { kind = v; later(); }, "Sample paper")), h("p", { class: "note" }, "A made-up paper. Papers you made before get the new design too, when you open or share them again."), paper);
    draw(); show(); el.append(form, view); return el;
  };

  /* ---------- 3. THE FULL BACKUP WITH THE FILES ---------- */
  var LIST = "files.json", DIR = "application/vnd.google-apps.folder", MAX = 900e6;
  function clean(s) { return String(s || "file").replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "-").slice(0, 120); }
  function ext(p) { return /\.\w{2,4}$/.test(p.name || "") ? "" : ".jpg"; }
  /* everything under Old files, and all photos. tell(text): what is going on. Gives the entries of the zip */
  K.backupFiles = async function (tell) {
    var out = [], list = [], left = [], size = 0, used = {};
    async function put(path, o, get) {
      var p = path, n = 1; while (used[p.toLowerCase()]) p = path.replace(/(\.\w+)?$/, " (" + ++n + ")$1"); used[p.toLowerCase()] = 1; if (size > MAX) { left.push(o.name + ", the backup got too large"); return; }
      try { var b = await get(); if (!b) throw new Error("none"); var u = new Uint8Array(await b.arrayBuffer()); size += u.length; out.push([p, u]); list.push(Object.assign({ path: p, size: u.length, type: b.type || "" }, o)); tell("Getting the files, " + list.length + " so far, " + K.fileSize(size)); } catch (e) { left.push(o.name); }
    }
    async function walk(id, path, deep) { var d = await Y.openFolder(id); for (var i = 0; i < d.files.length; i++) { var f = d.files[i]; if (f.mimeType === DIR) { if (deep < 5) await walk(f.id, path + "/" + clean(f.name), deep + 1); continue; } var g = /^application\/vnd\.google-apps\./.test(f.mimeType || ""); await put(path + "/" + clean(f.name) + (g ? ".pdf" : ""), { id: f.id, name: f.name + (g ? ".pdf" : ""), dir: path.replace(/^Old files\/?/, "") }, (function (x) { return function () { return K.fileBlob(x); }; })(f)); } }
    if (!Y.guest && Y.state().drive) try { await walk("", "Old files", 0); } catch (e) { left.push("Old files, because Google Drive did not answer"); }
    var ph = K.T9.rows("photo"); for (var i = 0; i < ph.length; i++) await put("Photos/" + clean((ph[i].name || ph[i].id) + ext(ph[i])), { id: ph[i].file || "", photo: ph[i].id, name: ph[i].name || ph[i].id }, (function (p) { return function () { return K.photoBlob(p); }; })(ph[i]));
    out.push([LIST, JSON.stringify({ app: "J Fire Desk files", files: list, missing: left })]); return { files: out, n: list.length, size: size, left: left };
  };
  /* reads the list in a backup */
  K.backupList = async function (z) { if (!z.has(LIST)) return []; try { var j = JSON.parse(await z.text(LIST)); return (j.files || []).filter(function (f) { return f && typeof f.path === "string" && z.has(f.path); }); } catch (e) { return []; } };
  /* puts the files back that are not there any more, and tells the records where they are now */
  K.filesBack = async function (z, list, tell) {
    var map = {}, back = 0, bad = 0, dirs = {}, known = null;
    for (var i = 0; i < list.length; i++) {
      var f = list[i]; tell("Files, " + (i + 1) + " of " + list.length); try {
        if (f.photo) { var p = K.byId(S.work, f.photo); if (!p) continue; if (p.file && !Y.guest && (await Y.hasFile(p.file))) continue; var pic = new Blob([await z.bytes(f.path)], { type: f.type || "image/jpeg" }); if (p.file) await K.db.batch([{ path: "work/" + p.id, d: K.bare(p, { file: "" }) }]); await K.photoKeep(f.photo, pic); back++; continue; }
        if (Y.guest) continue; if (f.id && (await Y.hasFile(f.id))) continue; if (!dirs[f.dir || ""]) { var at = await Y.openFolder(""), id = at.id, parts = (f.dir || "").split("/").filter(Boolean); for (var k = 0; k < parts.length; k++) { var sub = (await Y.openFolder(id)).files.filter(function (x) { return x.mimeType === DIR && x.name === parts[k]; })[0]; id = sub ? sub.id : (await Y.newFolder(id, parts[k])).id; } dirs[f.dir || ""] = { id: id, files: (await Y.openFolder(id)).files }; }
        var to = dirs[f.dir || ""], twin = to.files.filter(function (x) { return x.name === f.name && num(x.size) === f.size; })[0], made = twin || (await Y.addFile(to.id, new File([await z.bytes(f.path)], f.name, { type: f.type || "" }))); if (f.id && made.id !== f.id) map[f.id] = made.id; if (!twin) back++;
      } catch (e) { bad++; }
    }
    /* the records that point to an old place get the new one */
    var ids = Object.keys(map); if (ids.length) { var R = Y.records(), ops = []; Object.keys(R).forEach(function (path) { var t = JSON.stringify(R[path]), was = t; ids.forEach(function (x) { if (t.indexOf(x) >= 0) t = t.split('"' + x + '"').join('"' + map[x] + '"'); }); if (t !== was) ops.push({ path: path, d: JSON.parse(t) }); }); K.restoring = true; try { for (var q = 0; q < ops.length; q += 150) await K.db.batch(ops.slice(q, q + 150)); } finally { K.restoring = false; } }
    return { back: back, bad: bad };
  };
});

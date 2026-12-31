/* ==========================================================
   DESK, CODES, new in version 1.10
   Reading barcodes and QR codes with the camera, a photo or a USB scanner, and printing labels

   PARTS
   1  Whose code is it: an item, a batch or a unit
   2  The camera page
   3  A USB scanner, which types very fast and ends with Enter
   4  Scanning into a bill, a purchase, a challan, a visit or a count
   5  Making codes and printing labels

   Chrome on Android reads codes by itself. For iPhones and other browsers the reader zxing.min.js (Apache licence 2.0) is loaded when the camera page opens.
   Everything is read on this device, no picture leaves it.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, fld = K.fld, inp = K.inp, sel = K.sel, num = K.num, toast = K.toast, fill = K.fill, T = K.T9;

  /* ---------- 1. WHOSE CODE IS IT ---------- */
  function norm(t) { return String(t || "").trim().replace(/^0+(?=\d{8,})/, "").toUpperCase(); }
  K.itemByCode = function (t) { var c = norm(t); if (!c) return null; var i = S.items.filter(function (x) { return x.code && norm(x.code) === c; })[0]; if (i) return i; var b = T.rows("batches").filter(function (x) { return norm(x.name) === c; })[0]; return b ? K.byId(S.items, b.itemId) : null; };
  K.unitOf = function (t) { var m = /#u-([A-Za-z0-9_-]+)$/.exec(String(t).trim()), c = norm(t); if (m) return T.get("units", m[1]) || null; var l = T.rows("units").filter(function (u) { return u.number && norm(u.number) === c; }); return l.length === 1 ? l[0] : null; };

  /* ---------- 2. THE CAMERA PAGE ---------- */
  var FORMATS = ["ean_13", "ean_8", "upc_a", "upc_e", "code_128", "code_39", "itf", "qr_code"], own = null, lib = null;
  async function reader() {
    if (own === null) { own = false; try { if (window.BarcodeDetector) { var f = await window.BarcodeDetector.getSupportedFormats(); if (f.indexOf("ean_13") >= 0 && f.indexOf("code_128") >= 0 && f.indexOf("qr_code") >= 0) own = new window.BarcodeDetector({ formats: FORMATS.filter(function (x) { return f.indexOf(x) >= 0; }) }); } } catch (e) {} }
    if (own) return own; if (!lib) lib = new Promise(function (ok, no) { if (window.ZXing) return ok(window.ZXing); var s = document.createElement("script"); s.src = "zxing.min.js?v=" + (window.JF_BUILD || 1); s.onload = function () { ok(window.ZXing); }; s.onerror = function () { lib = null; no(new Error("reader")); }; document.head.append(s); }); await lib; return null;
  }
  /* reads one picture. hard: also turned by a quarter and with more patience, for a photo */
  async function readFrom(src, w, hh, hard) {
    var r = await reader(); if (r) { try { var l = await r.detect(src); return l.length ? l[0].rawValue : ""; } catch (e) { if (!hard) return ""; } if (!window.ZXing) { own = false; await reader(); } }
    var Z = window.ZXing; if (!Z) return ""; var k = Math.min(1, (hard ? 1500 : 900) / Math.max(w, hh)), H = new Map(), R = new Z.MultiFormatReader(), F = Z.BarcodeFormat; H.set(Z.DecodeHintType.POSSIBLE_FORMATS, [F.EAN_13, F.EAN_8, F.UPC_A, F.UPC_E, F.CODE_128, F.CODE_39, F.ITF, F.QR_CODE]); H.set(Z.DecodeHintType.TRY_HARDER, true);
    for (var turn = 0; turn < (hard ? 2 : 1); turn++) {
      var c = document.createElement("canvas"), a = Math.round(w * k), b = Math.round(hh * k); c.width = turn ? b : a; c.height = turn ? a : b; var x = c.getContext("2d", { willReadFrequently: true }); if (turn) { x.translate(b, 0); x.rotate(Math.PI / 2); } x.drawImage(src, 0, 0, a, b);
      var p = x.getImageData(0, 0, c.width, c.height).data, g = new Uint8ClampedArray(c.width * c.height); for (var i = 0, j = 0; j < g.length; i += 4, j++) g[j] = (p[i] * 77 + p[i + 1] * 151 + p[i + 2] * 28) >> 8;
      try { return R.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.RGBLuminanceSource(g, c.width, c.height))), H).getText(); } catch (e) {}
      if (hard) try { return R.decode(new Z.BinaryBitmap(new Z.GlobalHistogramBinarizer(new Z.RGBLuminanceSource(g, c.width, c.height))), H).getText(); } catch (e) {}
    }
    return "";
  }
  K.readCode = async function (file) { var im = await createImageBitmap(file); return readFrom(im, im.width, im.height, true); };
  var ear = null; function beep(good) { try { ear = ear || new (window.AudioContext || window.webkitAudioContext)(); var o = ear.createOscillator(), g = ear.createGain(); o.frequency.value = good ? 1320 : 300; g.gain.value = 0.08; o.connect(g); g.connect(ear.destination); o.start(); o.stop(ear.currentTime + (good ? 0.09 : 0.25)); } catch (e) {} if (navigator.vibrate) try { navigator.vibrate(good ? 60 : [60, 60, 60]); } catch (e) {} }
  /* o.on(text): what the page does with a code. Gives back { ok: words }, { bad: words, more: buttons } or { end: true } to close */
  var live9 = null;
  K.scan = function (o) {
    if (live9) live9.close(); var v = h("video", { playsinline: true, muted: true, autoplay: true }), say = h("p", { class: "say10", role: "status" }, "Hold the code inside the frame"), more = h("div", { class: "actions" }), done = h("ul", { class: "flist" }), typeIn = inp("sc-text", "text", "", { placeholder: "Type the code, or use a USB scanner", autocomplete: "off", autocapitalize: "characters", enterkeyhint: "go" }), stream = null, run = true, last = "", lastT = 0, n = {}, cam = h("div", { class: "cam10" }, v, h("i")), torch = null;
    var el = h("div", { class: "scan10", role: "dialog", "aria-modal": "true", "aria-label": o.title || "Scan a code" }, h("div", { class: "head10" }, h("b", null, o.title || "Scan a code"), h("span", { class: "tor10" }), K.iconBtn("x", "Close", close)), cam, say, more, h("div", { class: "in10" }, typeIn, btn("Go", null, function () { if (typeIn.value.trim()) { got(typeIn.value.trim()); typeIn.value = ""; } }, "primary")), h("div", { class: "actions" }, btn("Photo of the code", "camera", function () { var p = h("input", { type: "file", accept: "image/*", class: "hide", "aria-label": "Photo of the code" }); if (K.PHONE) p.setAttribute("capture", "environment"); p.addEventListener("change", async function () { var f = p.files[0]; p.remove(); if (!f) return; tell("Reading the photo", ""); var t = ""; try { t = await K.readCode(f); } catch (e) {} if (t) got(t); else tell("No code was found in this photo. Go closer and keep it straight.", "bad"); }); document.body.append(p); p.click(); }, "small")), done);
    function tell(t, c) { say.textContent = t; say.className = "say10 " + (c || ""); fill(more); }
    function close() { if (!run) return; run = false; live9 = null; if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); document.removeEventListener("keydown", esc, true); window.removeEventListener("popstate", close); el.remove(); if (o.closed) o.closed(); }
    function esc(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } }
    async function got(t) {
      var r = await o.on(t); if (!run) return; r = r || {}; if (r.end) { beep(true); close(); return; }
      if (r.ok) { beep(true); n[r.ok] = (n[r.ok] || 0) + 1; tell(r.ok, "ok"); fill(done, Object.keys(n).reverse().slice(0, 30).map(function (k) { return h("li", { class: "plain" }, ic("check"), h("span", { class: "grow" }, h("b", null, k)), n[k] > 1 ? h("b", { class: "num" }, "× " + n[k]) : null); })); } else { beep(false); tell(r.bad || "This code is not known", "bad"); fill(more, r.more || null); }
    }
    typeIn.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (typeIn.value.trim()) { got(typeIn.value.trim()); typeIn.value = ""; } } });
    document.addEventListener("keydown", esc, true); window.addEventListener("popstate", close); document.body.append(el); live9 = { close: close, got: got };
    (async function () {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("none"); reader().catch(function () {}); stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } } }); if (!run) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
        v.srcObject = stream; await v.play().catch(function () {}); var tr = stream.getVideoTracks()[0], cap = tr.getCapabilities ? tr.getCapabilities() : {}; if (cap.torch) { torch = K.iconBtn("zap", "Light", function () { torch.on9 = !torch.on9; tr.applyConstraints({ advanced: [{ torch: torch.on9 }] }).catch(function () {}); }); el.querySelector(".tor10").append(torch); }
        await reader(); while (run) { if (v.readyState >= 2 && v.videoWidth && !document.hidden) { var t = ""; try { t = await readFrom(v, v.videoWidth, v.videoHeight, false); } catch (e) {} if (t && run && (t !== last || Date.now() - lastT > 1900)) { last = t; lastT = Date.now(); await got(t); } else if (t === last) lastT = Math.max(lastT, Date.now() - 1100); } await new Promise(function (ok) { setTimeout(ok, own ? 90 : 160); }); }
      } catch (e) { if (!run) return; cam.hidden = true; tell(e && e.name === "NotAllowedError" ? "The camera is blocked for this page. Allow it in the browser, take a photo of the code or type it." : e && e.message === "reader" ? "The reader could not be loaded. Go online once, or type the code." : "No camera here. Take a photo of the code, type it or use a USB scanner.", ""); if (!K.PHONE) typeIn.focus(); }
    })();
    return live9;
  };

  /* ---------- 3. A USB SCANNER ----------
     It types like a keyboard, only much faster. What it typed into a field is taken out again */
  var buf = "", t0 = 0, field = null, before = "";
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return; var t = performance.now();
    if (e.key === "Enter") { var c = buf, f = field, was = before; buf = ""; if (c.length < 5 || t - t0 > 120) return; e.preventDefault(); e.stopImmediatePropagation(); if (f && f.isConnected && f.id !== "sc-text") { f.value = was; f.dispatchEvent(new Event("input", { bubbles: true })); } else if (f && f.id === "sc-text") f.value = ""; if (live9) live9.got(c); else usb(c); return; }
    if (e.key.length !== 1) return; if (!buf || t - t0 > 45) { buf = ""; field = /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || "") ? document.activeElement : null; before = field ? field.value : ""; } buf += e.key; t0 = t;
  }, true);
  /* the open form that takes codes, the newest one first */
  var takers = []; K.takeCodes = function (el, fn) { takers.push({ el: el, fn: fn }); return el; };
  async function usb(c) {
    takers = takers.filter(function (x) { return x.el.isConnected || !x.seen; }); takers.forEach(function (x) { if (x.el.isConnected) x.seen = 1; }); var x = takers.filter(function (y) { return y.el.isConnected && y.el.offsetParent; }).pop(), r = x ? await x.fn(c) : anyCode(c); if (r && r.ok) { beep(true); toast(r.ok); } else if (r && r.bad) { beep(false); toast(r.bad, true); }
  }

  /* ---------- 4. SCANNING INTO A FORM ---------- */
  function lineOf(i, mode, noGst) { var st = mode === "buy" && K.stockOf(i); return { itemId: i.id, desc: mode === "sell" ? K.itemText(i) : i.name, erate: mode === "sell" ? i.erate || "" : "", hsn: i.hsn || "", qty: 1, unit: i.unit || "", rate: mode === "buy" ? (st && st.cost ? st.cost : "") : mode === "count" ? "" : i.rate == null ? "" : i.rate, gst: noGst ? 0 : num(i.gst) }; }
  /* what to do about a code that is not in the list yet. use(item): goes on with it */
  function unknown(c, use) {
    var may = K.mayItems(); return { bad: "Not in the item list yet: " + c, more: [btn("I have this item", "search", function () { linkCode(c, use); }, "small"), btn(may ? "Add a new item" : "Ask for this item", "plus", function () { if (live9) live9.close(); if (may) K.itemSheet(null, { from: { code: c }, saved: function (id) { setTimeout(function () { var i = K.byId(S.items, id); if (i) use(i); }, 60); } }); else K.askItem({ code: c, note: "Barcode " + c }); }, "small")] };
  }
  function linkCode(c, use) {
    if (live9) live9.close(); var q = h("input", { class: "search", type: "search", id: "lc-q", placeholder: "Search the item", "aria-label": "Search the item" }), L = h("ul", { class: "flist" }), may = K.mayItems();
    function draw() { fill(L, K.filterItems(q.value, "All").slice(0, 40).map(function (i) { return K.lineBtn("package", i.name, [i.unit, i.code ? "code " + i.code : ""].filter(Boolean).join(" · "), null, async function () { if (may && (!i.code || c)) { if (!(await K.write(function () { return K.db.batch([K.itemOp(i.id, Object.assign({}, i, { code: c }))]); }, "The code belongs to " + i.name + " now"))) return; } K.closeSheet(function () { use(K.byId(S.items, i.id) || i); }); }); })); }
    q.addEventListener("input", draw); draw(); K.openSheet("Which item is it", h("div", { class: "stack" }, h("p", { class: "note" }, "Code " + c + (may ? ". It is kept with the item you choose, so it is known the next time." : ". Only an admin can keep the code with the item.")), q, L), { guard: false });
  }
  /* o: items() the lines now, add(list) puts new lines in, draw() shows them again, mode, noGst() */
  K.scanBtn = function (o) {
    function take(i) { var have = o.items().filter(function (l) { return !l.sec && l.itemId === i.id; })[0]; if (have) { have.qty = K.r2(num(have.qty) + 1); K.markDirty(); o.draw(); } else o.add([lineOf(i, o.mode, o.noGst && o.noGst())]); return { ok: i.name }; }
    function on(c) { var i = K.itemByCode(c); return i ? take(i) : unknown(c, function (x) { take(x); toast(x.name + " is added"); }); }
    var b = btn("Scan", "scan-barcode", function () { K.scan({ title: o.title || "Scan the items", on: on }); }); return K.takeCodes(b, on);
  };
  /* one code into one field, for the form of an item */
  K.codeField = function (id, v) {
    var i = inp(id, "text", v || "", { autocomplete: "off", placeholder: "Scan it, type it or make one" }); function put(c) { var x = K.itemByCode(c); i.value = c; i.dispatchEvent(new Event("input", { bubbles: true })); return x ? { bad: "Careful, " + x.name + " has this code already" } : { ok: c, end: true }; }
    var b = K.takeCodes(btn("Scan", "scan-barcode", function () { K.scan({ title: "Scan the code of the item", on: put }); }, "small"), put);
    return { input: i, el: h("div", { class: "stack" }, fld("Barcode or item code", i), h("div", { class: "actions" }, b, btn("Make one", "barcode", function () { i.value = K.newCode(); K.markDirty(); }, "small"))) };
  };
  K.newCode = function (k) { var n = 10000; S.items.forEach(function (x) { var m = /^JF(\d{5,})$/.exec(x.code || ""); if (m) n = Math.max(n, +m[1]); }); return "JF" + (n + 1 + (k || 0)); };
  function anyCode(c) { var u = K.unitOf(c), i = !u && K.itemByCode(c); if (u) { T.open(u); return { end: true }; } if (i) { if (K.mayItems()) K.itemSheet(i); else K.itemLook(i); return { end: true }; } return Object.assign(unknown(c, function (x) { K.itemSheet(x); }), {}); }
  /* scan anything: an item or a unit opens */
  K.scanAny = function () { K.scan({ title: "Scan a code", on: function (c) { var u = K.unitOf(c), i = !u && K.itemByCode(c); if (u || i) { setTimeout(function () { if (u) T.open(u); else if (K.mayItems()) K.itemSheet(i); else K.itemLook(i); }, 80); return { end: true }; } return unknown(c, function (x) { K.itemSheet(x); }); } }); };

  /* ---------- 5. CODES AND LABELS ---------- */
  /* the bars of a code 128: widths of bar, gap, bar and so on */
  var P = "212222222122222221121223121322131222122213122312132212221213221312231212112232122132122231113222123122123221223211221132221231213212223112312131311222321122321221312212322112322211212123212321232121111323131123131321112313132113132311211313231113231311112133112331132131113123113321133121313121211331231131213113213311213131311123311321331121312113312311332111314111221411431111111224111422121124121421141122141221112214112412122114122411142112142211241211221114413111241112134111111242121142121241114212124112124211411212421112421211212141214121412121111143111341131141114113114311411113411311113141114131311141411131211412211214211232".match(/.{6}/g);
  K.code128 = function (t) {
    t = String(t).replace(/[^\x20-\x7e]/g, ""); if (!t) return null; var v = [], i = 0, digits = /^\d+$/.test(t) && t.length >= 4;
    if (digits) { v.push(105); for (; i + 1 < t.length; i += 2) v.push(+t.substr(i, 2)); if (i < t.length) { v.push(100); v.push(t.charCodeAt(i) - 32); } } else { v.push(104); for (; i < t.length; i++) v.push(t.charCodeAt(i) - 32); }
    var s = v[0]; for (var k = 1; k < v.length; k++) s += v[k] * k; v.push(s % 103); return v.map(function (x) { return P[x]; }).join("") + "2331112";
  };
  function bars(d, t, x, y, w, hh) { var p = K.code128(t); if (!p) return; var n = 0, i; for (i = 0; i < p.length; i++) n += +p[i]; var s = Math.min(w / (n + 20), 0.5), a = x + (w - n * s) / 2; d.setFillColor(0, 0, 0); for (i = 0; i < p.length; i++) { if (i % 2 === 0) d.rect(a, y, p[i] * s, hh, "F"); a += p[i] * s; } }
  var LSIZE = [["a4-24", "A4 sheet, 24 labels (70 × 37 mm)"], ["a4-14", "A4 sheet, 14 labels (99 × 38 mm)"], ["a4-65", "A4 sheet, 65 labels (38 × 21 mm)"], ["50x25", "Label roll, 50 × 25 mm"], ["100x50", "Label roll, 100 × 50 mm"], ["40x40", "Label roll, 40 × 40 mm"]];
  function grid(k) { return { "a4-24": { W: 210, H: 297, w: 70, h: 37, c: 3, r: 8, x: 0, y: 0.5 }, "a4-14": { W: 210, H: 297, w: 99.1, h: 38.1, c: 2, r: 7, x: 4.7, y: 15.1, gx: 2.5 }, "a4-65": { W: 210, H: 297, w: 38.1, h: 21.2, c: 5, r: 13, x: 4.7, y: 10.7, gx: 2.5 } }[k] || (function (m) { return { W: +m[1], H: +m[2], w: +m[1], h: +m[2], c: 1, r: 1, x: 0, y: 0 }; })(/^(\d+)x(\d+)$/.exec(k)); }
  /* L: { qr, code, t, s, p } one for each label */
  K.labelPdf = function (L, size, skip) {
    var g = grid(size), d = new window.jspdf.jsPDF({ unit: "mm", format: [g.W, g.H], orientation: g.W > g.H ? "landscape" : "portrait", compress: true }), per = g.c * g.r; skip = g.c === 1 ? 0 : num(skip) % per;
    function put(t, x, y, w, s, b, lines, mid) { if (!t) return y; d.setFont("helvetica", b ? "bold" : "normal"); d.setFontSize(s); d.setTextColor(0, 0, 0); d.splitTextToSize(K.T(t), w).slice(0, lines).forEach(function (l) { d.text(l, mid ? x + w / 2 : x, y + s * 0.3, mid ? { align: "center" } : {}); y += s * 0.4; }); return y; }
    L.forEach(function (l, i) {
      var n = i + skip; if (n && n % per === 0) d.addPage(); n = n % per; var x = g.x + (n % g.c) * (g.w + (g.gx || 0)), y = g.y + Math.floor(n / g.c) * g.h, m = Math.min(3, g.h * 0.08), w = g.w - 2 * m, big = g.h >= 34;
      if (l.qr) { var q = Math.min(g.h - 2 * m, g.w * 0.45), tall = g.w <= g.h; if (tall) { q = Math.min(w, g.h - 2 * m - 9); K.qrPdf(d, l.qr, x + (g.w - q) / 2, y + m, q); put(l.t, x + m, y + m + q + 1, w, 8, true, 1, true); put(l.s, x + m, y + m + q + 4.6, w, 6, false, 1, true); } else { K.qrPdf(d, l.qr, x + m, y + (g.h - q) / 2, q); var z = put(l.t, x + 2 * m + q, y + m + 1, w - q - m, big ? 13 : 8.5, true, 1), e = big ? 8.4 : 6; z = put(l.s, x + 2 * m + q, z + 0.6, w - q - m, e, false, 2); z = put(l.p, x + 2 * m + q, z + 0.4, w - q - m, e, false, 2); if (g.h > 24) put(l.f, x + 2 * m + q, y + g.h - m - 5.4, w - q - m, big ? 7.2 : 5.4, true, 2); } }
      else { var z2 = put(l.t, x + m, y + m, w, big ? 9.4 : 7, true, big ? 2 : 1, true); var bh = Math.max(6, y + g.h - m - (big ? 9 : 6.6) - z2 - 1); bars(d, l.code, x + m, z2 + 1, w, bh); d.setFont("helvetica", "normal"); d.setFontSize(big ? 8 : 6.2); d.text(String(l.code), x + g.w / 2, z2 + 1 + bh + (big ? 3.2 : 2.5), { align: "center" }); if (l.p) put(l.p, x + m, z2 + 1 + bh + (big ? 4 : 2.9), w, big ? 9.4 : 7, true, 1, true); }
    });
    return { d: d };
  };
  /* choose what gets a label. kind: items or units, only: the ones that are ticked at once */
  K.labelSheet = function (kind, only) {
    var unit = kind === "units", all = (unit ? T.rows("units").filter(function (u) { return u.out !== "Yes"; }) : S.items.filter(K.forStock)).slice().sort(function (a, b) { return String(a.custName || "").localeCompare(String(b.custName || "")) || String(a.number || a.name).localeCompare(String(b.number || b.name), "en", { numeric: true }); }), on = {}, q = h("input", { class: "search", type: "search", id: "lb-q", placeholder: unit ? "Search a customer, a number or a place" : "Search an item", "aria-label": "Search" }), L = h("ul", { class: "flist pick" }), size = sel(LSIZE, window.JF_SYNC.pref("label10") || "a4-24", "lb-size"), skip = inp("lb-skip", "number", "0", { min: "0", max: "64", inputmode: "numeric" }), price = h("input", { type: "checkbox" }), sum = h("span", { class: "num" }), skipF = fld("Labels already used on the sheet", skip); (only || []).forEach(function (id) { on[id] = 1; });
    function n() { return Object.keys(on).reduce(function (a, k) { return a + num(on[k]); }, 0); }
    function shown() { var s = q.value.trim().toLowerCase(); return all.filter(function (x) { return (!s || [x.name, x.number, x.custName, x.place, x.code].join(" ").toLowerCase().indexOf(s) >= 0) && (!only || on[x.id] || s); }); }
    function draw() { var R = shown(); fill(L, R.slice(0, 80).map(function (x) { var i = inp("lb-" + x.id, "number", on[x.id] || "", { min: "0", max: "500", inputmode: "numeric", class: "price-in", placeholder: "0", "aria-label": "Labels for " + (x.number || x.name) }); i.addEventListener("input", function () { if (num(i.value) > 0) on[x.id] = Math.min(500, Math.round(num(i.value))); else delete on[x.id]; tell(); }); return h("li", null, h("label", { class: "rowlab", for: "lb-" + x.id }, h("span", { class: "grow" }, h("b", null, unit ? T.title(T.by.units, x) : x.name), h("small", null, unit ? [x.custName, x.place].filter(Boolean).join(", ") : x.code || "Gets a code of our own")), i)); }), R.length > 80 ? h("li", { class: "empty" }, "Search to see the rest of " + R.length) : R.length ? null : h("li", { class: "empty" }, unit ? "No unit yet." : "Nothing matches.")); tell(); }
    function tell() { sum.textContent = n() ? T.plural(n(), "label") : "Nothing chosen yet"; skipF.hidden = !/^a4/.test(size.value); }
    size.addEventListener("change", function () { window.JF_SYNC.pref("label10", size.value); tell(); }); q.addEventListener("input", draw); draw();
    async function out() {
      if (!n()) { toast("Choose what gets a label", true); return null; } var out = [], no = Object.keys(on).map(function (id) { return K.byId(unit ? S.work : S.items, id); }).filter(Boolean);
      if (!unit) { var bare = no.filter(function (i) { return !i.code; }); if (bare.length) { if (!K.mayItems()) { toast("Only an admin can give an item its code. " + bare[0].name + " has none yet.", true); return null; } var ops = bare.map(function (i, k) { return K.itemOp(i.id, Object.assign({}, i, { code: K.newCode(k) })); }); if (!(await K.write(function () { return K.db.batch(ops); }, T.plural(ops.length, "item") + " got a code"))) return null; no = no.map(function (i) { return K.byId(S.items, i.id); }); } }
      no.forEach(function (x) { for (var k = 0; k < on[x.id]; k++) out.push(unit ? { qr: K.unitCode(x), t: x.number || x.name, s: x.number ? x.name : "", p: [x.custName, x.place].filter(Boolean).join(", "), f: K.tcase(K.biz().name) + ", " + String(K.biz().phone || "").split(/[,/]/)[0].trim() } : { code: x.code, t: x.name, p: price.checked && K.hasPrice(x) ? "Rs. " + K.m2(x.rate).replace(/\.00$/, "") : "" }); }); return out;
    }
    K.openSheet(unit ? "Print codes for units" : "Print barcode labels", h("div", { class: "stack" }, h("div", { class: "grid2 one" }, fld("Paper", size), skipF), unit ? null : h("label", { class: "check" }, price, h("span", null, "Print the price, before GST")), all.length > 5 ? q : null, unit && all.length > 1 ? h("div", { class: "actions" }, btn("One for each of these", "check", function () { shown().forEach(function (x) { on[x.id] = on[x.id] || 1; }); draw(); }, "small"), btn("None", "x", function () { on = {}; draw(); }, "small")) : null, L), { guard: false, wide: true, foot: [h("div", { class: "footsum" }, sum), btn("Make the labels", "printer", async function () { var l = await out(); if (!l) return; var sz = size.value, sk = skip.value; K.closeSheet(function () { K.shareSheet9({ title: T.plural(l.length, "label"), name: (unit ? "Unit codes " : "Labels ") + K.dmy(K.iso(K.today())), dir: "Labels", pdf: function () { return K.labelPdf(l, sz, sk); } }); }); }, "primary")] });
  };
});

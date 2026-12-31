/* ==========================================================
   DESK READ, new in version 9
   Reads old quotations, invoices and price lists, also from a photo or a scan, and saves what it read.
   Everything happens on this phone or computer. No paper goes to a reading service.

   PARTS
   1  The picture is made ready: straight, flat, without shadows and without the lines of the table
   2  The letters are read (Tesseract, in the folder ocr)
   3  Words become rows with a place, the same shape the text of a PDF has. readPaper in index.html takes it from there
   4  What was not sure is marked
   5  Upload: read, saved, the file itself kept in Old files
   6  Items and prices from any file
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, num = K.num, money = K.money, Y = window.JF_SYNC;

  /* ---------- 1. THE PICTURE ---------- */
  function canvas(w, hh) { var c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(hh)); return c; }
  function grayOf(c) { var d = c.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data, g = new Uint8Array(c.width * c.height); for (var i = 0, j = 0; j < g.length; i += 4, j++) g[j] = (d[i] * 77 + d[i + 1] * 151 + d[i + 2] * 28) >> 8; return { w: c.width, h: c.height, g: g }; }
  function toCanvas(G) { var c = canvas(G.w, G.h), x = c.getContext("2d"), im = x.createImageData(G.w, G.h), d = im.data; for (var i = 0, j = 0; j < G.g.length; i += 4, j++) { d[i] = d[i + 1] = d[i + 2] = G.g[j]; d[i + 3] = 255; } x.putImageData(im, 0, 0); return c; }
  function fit(src, w) { var k = w / src.width, c = canvas(w, src.height * k), x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(src, 0, 0, c.width, c.height); return c; }
  function turn(src, deg) {
    if (!deg) return src;
    var r = deg * Math.PI / 180, q = Math.abs(deg) === 90 || Math.abs(deg) === 270, c = q ? canvas(src.height, src.width) : canvas(src.width, src.height), x = c.getContext("2d");
    x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.translate(c.width / 2, c.height / 2); x.rotate(r); x.imageSmoothingQuality = "high"; x.drawImage(src, -src.width / 2, -src.height / 2); return c;
  }
  /* the mean of a square around every point, quickly */
  function boxMean(G, r) {
    var w = G.w, hh = G.h, I = new Float64Array((w + 1) * (hh + 1)), out = new Uint8Array(w * hh), x, y;
    for (y = 0; y < hh; y++) { var s = 0; for (x = 0; x < w; x++) { s += G.g[y * w + x]; I[(y + 1) * (w + 1) + x + 1] = I[y * (w + 1) + x + 1] + s; } }
    for (y = 0; y < hh; y++) for (x = 0; x < w; x++) { var a = Math.max(0, x - r), b = Math.min(w, x + r + 1), c = Math.max(0, y - r), d = Math.min(hh, y + r + 1); out[y * w + x] = (I[d * (w + 1) + b] - I[c * (w + 1) + b] - I[d * (w + 1) + a] + I[c * (w + 1) + a]) / ((b - a) * (d - c)); }
    return out;
  }
  /* the sheet of paper in a photo: its four corners, or null when the paper fills the picture */
  function corners(src) {
    var s = fit(src, 360), G = grayOf(s), w = G.w, hh = G.h, n = w * hh, m = boxMean(G, 2), hist = new Array(256).fill(0), i;
    for (i = 0; i < n; i++) hist[m[i]]++;
    var sum = 0, sb = 0, wb = 0, best = 0, th = 128; for (i = 0; i < 256; i++) sum += i * hist[i];
    for (i = 0; i < 256; i++) { wb += hist[i]; if (!wb || wb === n) continue; sb += i * hist[i]; var mb = sb / wb, mf = (sum - sb) / (n - wb), v = wb * (n - wb) * (mb - mf) * (mb - mf); if (v > best) { best = v; th = i; } }
    var seen = new Uint8Array(n), st = new Int32Array(n), top = null;
    for (var k = 0; k < n; k++) {
      if (seen[k] || m[k] <= th) continue;
      var p = 0, q = 0, c = { n: 0, a: [1e9], b: [-1e9], c: [1e9], d: [-1e9] }; st[q++] = k; seen[k] = 1;
      while (p < q) { var z = st[p++], x = z % w, y = (z / w) | 0, u = x + y, t = x - y; c.n++; if (u < c.a[0]) c.a = [u, x, y]; if (u > c.b[0]) c.b = [u, x, y]; if (t < c.c[0]) c.c = [t, x, y]; if (t > c.d[0]) c.d = [t, x, y]; if (x && !seen[z - 1] && m[z - 1] > th) { seen[z - 1] = 1; st[q++] = z - 1; } if (x < w - 1 && !seen[z + 1] && m[z + 1] > th) { seen[z + 1] = 1; st[q++] = z + 1; } if (y && !seen[z - w] && m[z - w] > th) { seen[z - w] = 1; st[q++] = z - w; } if (y < hh - 1 && !seen[z + w] && m[z + w] > th) { seen[z + w] = 1; st[q++] = z + w; } }
      if (!top || c.n > top.n) top = c;
    }
    if (!top) return null;
    var P = [[top.a[1], top.a[2]], [top.d[1], top.d[2]], [top.b[1], top.b[2]], [top.c[1], top.c[2]]], area = 0;
    for (i = 0; i < 4; i++) { var A = P[i], B = P[(i + 1) % 4]; area += A[0] * B[1] - B[0] * A[1]; }
    area = Math.abs(area / 2);
    if (area < n * 0.2 || top.n < area * 0.6) return null;
    var off = Math.max(P[0][0], P[0][1], w - P[1][0], P[1][1], w - P[2][0], hh - P[2][1], P[3][0], hh - P[3][1]);
    if (off < w * 0.02) return null;
    var f = src.width / w; return P.map(function (z) { return [z[0] * f, z[1] * f]; });
  }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  /* pulls the four corners to a flat sheet */
  function flat(src, P, W) {
    var w0 = (dist(P[0], P[1]) + dist(P[3], P[2])) / 2, h0 = (dist(P[0], P[3]) + dist(P[1], P[2])) / 2, H = Math.round(W * h0 / w0), M = [], i, j;
    [[0, 0], [W, 0], [W, H], [0, H]].forEach(function (q, n) { var x = q[0], y = q[1], X = P[n][0], Yy = P[n][1]; M.push([x, y, 1, 0, 0, 0, -x * X, -y * X, X], [0, 0, 0, x, y, 1, -x * Yy, -y * Yy, Yy]); });
    for (i = 0; i < 8; i++) { var p = i; for (j = i + 1; j < 8; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; var t = M[i]; M[i] = M[p]; M[p] = t; for (j = 0; j < 8; j++) if (j !== i) { var f = M[j][i] / M[i][i]; for (var k = i; k < 9; k++) M[j][k] -= f * M[i][k]; } }
    var a = M.map(function (r, n) { return r[8] / r[n]; }), G = grayOf(src), o = new Uint8Array(W * H);
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) { var d = a[6] * x + a[7] * y + 1, sx = (a[0] * x + a[1] * y + a[2]) / d, sy = (a[3] * x + a[4] * y + a[5]) / d, ix = sx | 0, iy = sy | 0; if (ix < 0 || iy < 0 || ix >= G.w - 1 || iy >= G.h - 1) { o[y * W + x] = 255; continue; } var fx = sx - ix, fy = sy - iy, z = iy * G.w + ix; o[y * W + x] = (G.g[z] * (1 - fx) + G.g[z + 1] * fx) * (1 - fy) + (G.g[z + G.w] * (1 - fx) + G.g[z + G.w + 1] * fx) * fy; }
    return { w: W, h: H, g: o };
  }
  /* how much the picture leans, in degrees. Rows of text make sharp steps when they are level */
  function lean(G) {
    var s = Math.max(1, Math.round(G.w / 900)), w = (G.w / s) | 0, hh = (G.h / s) | 0, pts = [], m = boxMean(G, 12 * s), x, y;
    for (y = 2; y < hh - 2; y++) for (x = 2; x < w - 2; x++) { var i = y * s * G.w + x * s; if (G.g[i] < m[i] - 22) pts.push(x, y); }
    var score = function (deg) { var t = Math.tan(deg * Math.PI / 180), b = new Float32Array(hh + w), n = 0, k; for (k = 0; k < pts.length; k += 2) b[Math.round(pts[k + 1] - pts[k] * t + w / 2)]++; for (k = 1; k < b.length; k++) { var d = b[k] - b[k - 1]; n += d * d; } return n; };
    var best = 0, bs = 0, d; for (d = -7; d <= 7; d += 0.5) { var v = score(d); if (v > bs) { bs = v; best = d; } }
    var c = best; for (d = c - 0.4; d <= c + 0.41; d += 0.1) { var v2 = score(d); if (v2 > bs) { bs = v2; best = d; } }
    return Math.abs(best) < 0.15 ? 0 : best;
  }
  /* how bright the paper itself is at every point: the bright part of each small square, and of the squares round it */
  function paper(G) {
    var s = Math.max(8, Math.round(G.w / 70)), a = Math.ceil(G.w / s), b = Math.ceil(G.h / s), P = new Uint8Array(a * b), Q = new Uint8Array(a * b), x, y, i, j;
    for (y = 0; y < b; y++) for (x = 0; x < a; x++) { var H = new Uint16Array(256), n = 0; for (j = y * s; j < Math.min(G.h, y * s + s); j += 2) for (i = x * s; i < Math.min(G.w, x * s + s); i += 2) { H[G.g[j * G.w + i]]++; n++; } var k = 255, c = 0; while (k > 0 && (c += H[k]) < n * 0.15) k--; P[y * a + x] = k; }
    for (y = 0; y < b; y++) for (x = 0; x < a; x++) { var m = 0; for (j = Math.max(0, y - 1); j <= Math.min(b - 1, y + 1); j++) for (i = Math.max(0, x - 1); i <= Math.min(a - 1, x + 1); i++) m = Math.max(m, P[j * a + i]); Q[y * a + x] = m; }
    var out = { w: G.w, h: G.h, g: new Uint8Array(G.w * G.h) }; for (y = 0; y < G.h; y++) for (x = 0; x < G.w; x++) out.g[y * G.w + x] = Q[((y / s) | 0) * a + ((x / s) | 0)];
    return boxMean(out, s);
  }
  /* even light, dark bands turned round, lines of the table taken out. rules: the long level lines, up: the long upright ones */
  function clean(G) {
    var w = G.w, hh = G.h, n = w * hh, g = G.g, x, y, i, near = boxMean(G, Math.round(w / 120)), far = paper(G), bigDark = far.reduce(function (a, q) { return a + (q < 110 ? 1 : 0); }, 0) > n * 0.5 /* a picture of a dark screen: its lines are darker still */, o = new Uint8Array(n);
    if (bigDark) far = boxMean(G, Math.round(w / 40));
    for (i = 0; i < n; i++) { var bg = far[i], v; if (near[i] < bg * 0.62 && near[i] < 135) v = (255 - g[i]) * 250 / (255 - near[i] * 0.88); else if (bigDark) v = (255 - g[i]) * 250 / (255 - bg * 0.88); else v = (g[i] / Math.max(60, bg) - 0.12) * 280; o[i] = v < 0 ? 0 : v > 255 ? 255 : v; }
    var B = new Uint8Array(n); for (i = 0; i < n; i++) B[i] = bigDark ? (g[i] < near[i] - 12 ? 1 : 0) : o[i] < 188 ? 1 : 0;
    /* the top of a word in bold letters is also a long dark row. Under it stand strokes, under a line there is nothing */
    function aLine(a, b, y) { var u = 0, d = 0, y0 = y - 6, y1 = y + 6; for (var q = a; q < b; q += 2) { if (y0 >= 0 && B[y0 * w + q]) u++; if (y1 < hh && B[y1 * w + q]) d++; } var m = Math.max(u, d) * 2 / (b - a); return m < 0.28 || m > 0.85; }
    var rules = [], up = [], kill = new Uint8Array(n), L = Math.round(w / 22), LW = Math.round(w / 13), gap = 2, row = new Int32Array(hh), col = new Int32Array(w);
    for (y = 0; y < hh; y++) { var s0 = -1, miss = 0; for (x = 0; x <= w; x++) { var on = x < w && (B[y * w + x] || (y && B[(y - 1) * w + x]) || (y < hh - 1 && B[(y + 1) * w + x])); if (on) { if (s0 < 0) s0 = x; miss = 0; } else if (s0 >= 0 && (++miss > gap || x === w)) { if (x - miss - s0 > LW && aLine(s0, x - miss, y)) { row[y] += x - miss - s0; for (i = s0; i <= x - miss; i++) kill[y * w + i] |= 1; } s0 = -1; miss = 0; } } }
    for (x = 0; x < w; x++) { var s1 = -1, mi = 0; for (y = 0; y <= hh; y++) { var on1 = y < hh && (B[y * w + x] || (x && B[y * w + x - 1]) || (x < w - 1 && B[y * w + x + 1])); if (on1) { if (s1 < 0) s1 = y; mi = 0; } else if (s1 >= 0 && (++mi > gap || y === hh)) { if (y - mi - s1 > L) { col[x] += y - mi - s1; for (i = s1; i <= y - mi; i++) kill[i * w + x] |= 2; } s1 = -1; mi = 0; } } }
    /* only thin ones are lines */
    var thin = Math.max(4, Math.round(w / 260));
    if (!bigDark) for (x = 0; x < w; x++) for (y = 0; y < hh; y++) if (kill[y * w + x] & 1) { var e = y; while (e < hh && kill[e * w + x] & 1) e++; if (e - y <= thin + 3) for (i = Math.max(0, y - 1); i < Math.min(hh, e + 1); i++) o[i * w + x] = 255; y = e; }
    if (!bigDark) for (y = 0; y < hh; y++) for (x = 0; x < w; x++) if (kill[y * w + x] & 2) { var e1 = x; while (e1 < w && kill[y * w + e1] & 2) e1++; if (e1 - x <= thin + 3) for (i = Math.max(0, x - 1); i < Math.min(w, e1 + 1); i++) o[y * w + i] = 255; x = e1; }
    for (y = 0; y < hh; y++) if (row[y] > w * 0.3) { var y2 = y; while (y2 < hh && row[y2] > w * 0.3) y2++; if (y2 - y < thin * 3) rules.push((y + y2) / 2); y = y2; }
    for (x = 0; x < w; x++) if (col[x] > hh * 0.08) { var x2 = x; while (x2 < w && col[x2] > hh * 0.08) x2++; if (x2 - x < thin * 3) up.push((x + x2) / 2); x = x2; }
    /* is an upright line really there at this height */
    var inTable = function (u, y) { var x0 = Math.max(0, Math.round(u) - 3), x1 = Math.min(w - 1, Math.round(u) + 3), y0 = Math.max(0, Math.min(hh - 1, Math.round(y))); for (var q = x0; q <= x1; q++) if (kill[y0 * w + q] & 2) return true; return false; };
    return { w: w, h: hh, g: o, rules: rules, up: up, inTable: inTable };
  }
  async function ready(src) {
    var W = 2100, P = corners(src), G, a;
    if (P) G = flat(src, P, W); else G = grayOf(fit(src, W));
    a = lean(G); if (a) G = grayOf(turn(toCanvas(G), -a));
    return Object.assign(clean(G), { lean: a, cut: !!P });
  }

  /* ---------- 2. THE LETTERS ---------- */
  var worker = null;
  function lib() { return window.Tesseract ? Promise.resolve() : new Promise(function (ok, no) { var s = document.createElement("script"); s.src = "ocr/tesseract.min.js"; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("offline")); }; document.head.append(s); }); }
  function simd() { try { return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])); } catch (e) { return false; } }
  var say = null;
  async function reader() {
    if (worker) return worker;
    await lib();
    var u = function (f) { return new URL("ocr/" + f, document.baseURI).href; };
    worker = await window.Tesseract.createWorker("eng", 1, { workerPath: u("worker.min.js"), corePath: u(simd() ? "tesseract-core-simd-lstm.wasm.js" : "tesseract-core-lstm.wasm.js"), langPath: new URL("ocr", document.baseURI).href, workerBlobURL: false, logger: function (m) { if (say && m.status === "recognizing text") say(m.progress); } });
    return worker;
  }
  K.ocrStop = function () { if (worker) { worker.terminate(); worker = null; } };
  async function words(G, psm) {
    var w = await reader(); await w.setParameters({ tessedit_pageseg_mode: String(psm || 6), preserve_interword_spaces: "1", user_defined_dpi: "230" });
    var r = await w.recognize(toCanvas(G), {}, { blocks: true, text: false }), out = [];
    (r.data.blocks || []).forEach(function (b) { b.paragraphs.forEach(function (p) { p.lines.forEach(function (l) { l.words.forEach(function (q) { if (q.text.trim()) out.push({ t: q.text.trim(), c: q.confidence, x: q.bbox.x0, e: q.bbox.x1, y: q.bbox.y0, b: q.bbox.y1 }); }); }); }); });
    return out;
  }
  K.ocr9 = { ready: ready, words: words, toCanvas: toCanvas, fit: fit };

  /* ---------- 3. ROWS WITH A PLACE ----------
     The page is counted as 595 wide, like the points of a PDF, so one reader understands both. */
  /* letters and digits have their place in a GST number, so O and 0, I and 1 can be told apart */
  var DIG = { O: "0", Q: "0", D: "0", I: "1", L: "1", "!": "1", "|": "1", "]": "1", "[": "1", Z: "2", S: "5", B: "8", G: "6", A: "4", T: "7" }, LET = { 0: "O", 1: "I", 2: "Z", 5: "S", 8: "B", 6: "G", 4: "A", 7: "T" };
  function gstFix(t) {
    var s = t.toUpperCase().replace(/[^A-Z0-9!|\]\[]/g, ""); if (s.length !== 15 || !/\d/.test(s) || !/[A-Z]{3}/.test(s)) return t;
    var o = ""; for (var i = 0; i < 15; i++) { var c = s[i], d = i < 2 || (i > 6 && i < 11), l = (i > 1 && i < 7) || i === 11; o += i === 13 ? "Z" : d ? DIG[c] || c : l ? LET[c] || c : c; }
    return /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(o) ? o : t;
  }
  /* a part of the page once more, larger */
  async function closer(G, y0, y1) {
    var c = toCanvas(G), H = y1 - y0, k = 1.7, z = canvas(G.w * k, H * k), x = z.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, y0, G.w, H, 0, 0, z.width, z.height);
    return (await words(grayOf(z))).map(function (q) { return Object.assign(q, { x: q.x / k, e: q.e / k, y: q.y / k + y0, b: q.b / k + y0 }); });
  }
  function rowsOf(G, W, p) {
    var f = 595 / G.w, up = G.up, out = [], hs = W.filter(function (q) { return q.c > 55 && q.t.length > 2 && /[a-z0-9]{2}/i.test(q.t); }).map(function (q) { return q.b - q.y; }).sort(function (a, b) { return a - b; }), mid = hs[hs.length >> 1] || 24;
    W.filter(function (q) { return /[a-z0-9]/i.test(q.t) || /^[-&/+:,.()@]+$/.test(q.t); }).filter(function (q) { return q.b - q.y < mid * 3.2 && !(q.c < 22 && q.t.length < 4 && !/[A-Z0-9]{2}/.test(q.t)); }).map(function (q) { var t = q.t.replace(/^[|\[\]{}_~“”"']+(?=\w)|[|\[\]{}_~]+$/g, "").replace(/©/g, ":").replace(/—|–/g, "-").replace(/^[CG][O0]2\b/, "CO2"); return Object.assign({}, q, { t: gstFix(t), m: (q.y + q.b) / 2 }); }).filter(function (q) { return q.t; }).sort(function (a, b) { return a.m - b.m; }).forEach(function (q) {
      var r = null, best = mid * 0.55; out.forEach(function (z) { var d = Math.abs(z.m - q.m); if (d < best) { best = d; r = z; } });
      if (!r) out.push(r = { m: q.m, n: 0, w: [] }); r.w.push(q); r.m = (r.m * r.n + q.m) / ++r.n;
    });
    return out.sort(function (a, b) { return a.m - b.m; }).map(function (r) {
      var cells = []; r.w.sort(function (a, b) { return a.x - b.x; }).forEach(function (q) {
        var l = cells[cells.length - 1], gap = l ? q.x - l.e0 : 0, wall = l && up.some(function (u) { return u > l.e0 - 6 && u < q.x + 6 && G.inTable(u, r.m); });
        if (l && !wall && gap < mid * 1.15) { l.t += " " + q.t; l.e0 = Math.max(l.e0, q.e); l.k = Math.min(l.k, q.c); } else cells.push({ x0: q.x, e0: q.e, t: q.t, k: q.c });
      });
      return { p: p, y: (G.h - r.m) * f, c: cells.map(function (q) { return { x: q.x0 * f, e: q.e0 * f, t: q.t.replace(/\s+/g, " ").replace(/^:\s*(?=\S)/, "").trim(), k: q.k }; }).filter(function (q) { return q.t; }) };
    }).filter(function (r) { return r.c.length; });
  }
  async function pageRows(cv, p, all) {
    var G = await ready(cv), W = await words(G);
    /* the photo was taken with the phone turned: hardly a word makes sense */
    var good = function (w) { return w.reduce(function (n, q) { return n + (q.c > 70 && /[a-z]{3}/i.test(q.t) ? 1 : 0); }, 0); };
    if (good(W) < 12) { var best = good(W), keep = null; for (var a = 0; a < 3; a++) { var G2 = await ready(turn(cv, [90, 270, 180][a])), W2 = await words(G2), n = good(W2); if (n > best * 1.6 + 4) { best = n; keep = [G2, W2]; if (n > 25) break; } } if (keep) { G = keep[0]; W = keep[1]; } }
    /* number, date and customer stand small at the top. When the date did not come out, that part is read again, larger */
    if (p === 1 && !W.some(function (q) { return q.y < G.h * 0.45 && q.c > 60 && /\d{1,2}[.\/-]\d{1,2}[.\/-]\d{2,4}/.test(q.t); }) && W.length > 60) {
      var y0 = Math.round(G.h * 0.08), y1 = Math.round(G.h * 0.34), Z = await closer(G, y0, y1), inside = function (q) { return (q.y + q.b) / 2 > y0 && (q.y + q.b) / 2 < y1; }, mean = function (l) { return l.reduce(function (n, q) { return n + q.c; }, 0) / (l.length || 1); }, was = W.filter(inside);
      if (mean(Z) > mean(was) - 3) W = W.filter(function (q) { return !inside(q); }).concat(Z);
    }
    var f = 595 / G.w; rowsOf(G, W, p).forEach(function (r) { all.push(r); });
    /* the number of the paper is read a second time, larger. Two readings that differ get a mark */
    if (p === 1 && !all.no2) {
      var NO = /(quot\w*|proforma|invoice|bill)\s*(no|number)\b/i, nr = all.filter(function (r) { return r.p === 1 && r.c.some(function (q) { return NO.test(q.t); }); })[0];
      if (nr) { var ym = G.h - nr.y / f, zs = await closer(G, Math.max(0, Math.round(ym - G.w * 0.022)), Math.min(G.h, Math.round(ym + G.w * 0.022))), ln = zs.sort(function (a, b) { return a.x - b.x; }).map(function (q) { return q.t; }).join(" "), hit = NO.exec(ln); if (hit) all.no2 = ln.slice(hit.index + hit[0].length); }
    }
    G.rules.forEach(function (y) { all.rules.push({ p: p, y: (G.h - y) * f }); });
  }
  /* a photo, or the pages of a scanned PDF */
  K.picRows = async function (blob, kind) {
    var all = []; all.rules = []; all.ocr = true;
    if (kind === "Photo") { var im = await createImageBitmap(blob, { imageOrientation: "from-image" }), k = Math.min(1, 3600 / Math.max(im.width, im.height)), c = canvas(im.width * k, im.height * k), x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); im.close(); await pageRows(c, 1, all); }
    else {
      var doc = await (await K.pdfReader()).getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false }).promise;
      for (var p = 1; p <= Math.min(doc.numPages, 8); p++) { var pg = await doc.getPage(p), v0 = pg.getViewport({ scale: 1 }), v = pg.getViewport({ scale: 2100 / v0.width }), cv = canvas(v.width, v.height), cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height); await pg.render({ canvasContext: cx, viewport: v }).promise; await pageRows(cv, p, all); }
      doc.destroy();
    }
    return all;
  };

  /* ---------- 4. WHAT WAS NOT SURE ---------- */
  /* who made the paper: "" when it is our own, "us" when it was made out to us, "else" when we stand nowhere on it */
  function bare9(t) { return String(t || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
  function apart(a, b) { var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j; for (i = 1; i <= a.length; i++) { var q = [i]; for (j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[b.length]; }
  K.whose9 = function (rows, h0, rec) {
    var b = K.biz(), GS = /\b\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]\b/g, us = [{ n: bare9(b.name), s: (function () { var w = String(b.name || "").split(/\s+/), a = ""; while (w.length > 1 && a.length < 5) a += bare9(w.shift()); return a.length > 4 ? a : ""; })() /* J Fire Agency and J Fire Safety System start the same */, g: b.gstin, p: b.phone }].concat(Y.guest ? [{ n: "SAMPLEKITEWORKS", g: "33TSTXK0000A1ZL" }] : []) /* the made-up company of the test papers counts as ours in the guest login */;
    var isUs = function (name) { var x = bare9(String(name || "").replace(/^\s*(M\s*\/?\s*S\b|TO\b)[.:,\s]*/i, "")); return x.length > 4 && us.some(function (u) { return u.n && ((u.s && x.indexOf(u.s) === 0) || x.indexOf(u.n) === 0 || (x.length > 5 && u.n.indexOf(x) === 0) || apart(x.slice(0, u.n.length), u.n) <= Math.max(1, Math.floor(u.n.length / 7))); }); };
    var ours = function (g) { return us.some(function (u) { return u.g && bare9(g).slice(2, 12) === bare9(u.g).slice(2, 12); }); };
    var head = rows.slice(0, h0 < 0 ? 12 : h0), all = rows.join("\n"), title = head.map(function (t) { return t.trim(); }).filter(function (t) { return /[A-Za-z]{3}/.test(t) && !/^\W*(tax invoice|proforma|quotation|invoice|bill of supply|original|duplicate|sample|page|gst|phone|date|e-?mail)/i.test(t); })[0] || "", g = (head.join("\n").match(GS) || []).filter(function (x) { return !ours(x); })[0] || "";
    rec.maker = { name: title.replace(/\s+(SAMPLE|ORIGINAL.*|DUPLICATE.*|TAX INVOICE|INVOICE|QUOTATION)$/i, "").trim(), gstin: g };
    if (isUs(rec.custName) || (rec.custGstin && ours(rec.custGstin))) return (rec.whose = "us");
    var A = bare9(all), on = us.some(function (u) { return (u.n && A.indexOf(u.n.slice(0, 9)) >= 0) || (u.p && bare9(u.p).length > 9 && A.indexOf(bare9(u.p).slice(-10)) >= 0); }) || (all.match(GS) || []).some(ours) || rows.some(function (t) { return isUs(t) || /\bJ\s*\.?\s*F[I1l]RE\b|\bJFA?\//i.test(t); });
    return (rec.whose = on ? "" : "else");
  };
  var B36 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  /* the last sign of a GST number is worked out from the others, so a wrong letter shows */
  K.gstOk = function (g) { g = String(g || "").toUpperCase(); if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(g)) return false; var s = 0; for (var i = 0; i < 14; i++) { var v = B36.indexOf(g[i]) * (i % 2 ? 2 : 1); s += (v / 36 | 0) + v % 36; } return B36[(36 - s % 36) % 36] === g[14]; };
  var MARK = { no: "the number", date: "the date", custName: "the customer", custGstin: "the GST number", total: "the total", heading: "the title" };
  K.askText = function (d) { var n = 0, l = []; (d.ask || []).forEach(function (k) { if (MARK[k]) l.push(MARK[k]); else n++; }); if (n) l.push(T1(n, "item")); return l.join(", ").replace(/, ([^,]*)$/, " and $1"); };
  function T1(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  K.askBox = function (d) {
    var t = K.askText(d);
    return h("div", { class: "warnbox" }, ic("eye"), h("div", null, h("b", null, "Please check " + t), h("p", null, "This was read from " + ((d.file && d.file.name) || "an old paper") + ". The marked places were hard to read. Saving takes the marks away."), d.file ? h("div", { class: "actions" }, btn("See the paper", "eye", function () { return K.seePaper(d.file); }, "small")) : null));
  };
  /* the paper as it was uploaded */
  var held = {};
  /* the paper as it came, byte for byte: from this device when it was just added, else from Old files in Google Drive */
  async function came(f) {
    var b = held[f.id || f.name];
    try { if (!b && f.id && !Y.guest) { K.toast("Getting " + f.name); b = held[f.id] = await Y.getFile(f.id); } } catch (e) { K.toast("Could not get it now. It is in Old files in Google Drive.", true); return null; }
    if (!b) K.toast("The paper is only kept until the guest login ends");
    return b || null;
  }
  var EXT = { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };
  K.seePaper = async function (f) {
    var b = await came(f); if (!b) return;
    /* only photos and PDFs open here, by what the name says. Everything else is saved, because a page or a drawing from outside could hold a program */
    var type = EXT[(/\.([a-z0-9]+)$/i.exec(f.name) || ["", ""])[1].toLowerCase()] || (/^(application\/pdf|image\/(jpeg|png|webp|gif))$/.test(b.type) ? b.type : "");
    if (!type) return K.getPaper(f);
    var u = URL.createObjectURL(new Blob([b], { type: type }));
    if (/^image\//.test(type)) K.openSheet(f.name, h("div", { class: "readpic" }, h("img", { src: u, alt: f.name })), { guard: false, wide: true, foot: [btn("Download", "download", function () { return K.getPaper(f); }, "primary grow")] });
    else window.open(u, "_blank", "noopener");
  };
  /* saves it on this device under its own name and in its own format */
  K.getPaper = async function (f) { var b = await came(f); if (!b) return; try { await K.dl.save({ filename: f.name, data: b }); K.toast(f.name + " saved, as it came"); } catch (e) { if (!(e && e.code === "declined")) K.toast("Could not save it. Try again.", true); } };
  /* the bill itself, kept with a purchase or an expense: any kind of file, unchanged. changed: tells the form that there is something to save */
  K.keepBox = function (list, changed) {
    var l = (list || []).slice(), box = h("section", { class: "keep99" });
    function draw() {
      K.fill(box, h("div", { class: "boxhd" }, h("h4", null, "The bill itself"), btn("Keep the bill", "upload", function () { choose("", "Choose the bill", add); }, "small")),
        l.length ? h("ul", { class: "flist" }, l.map(function (f, i) { return h("li", null, h("div", { class: "rowlab" }, ic("file"), h("span", { class: "grow" }, h("b", null, f.name)), K.iconBtn("eye", "See " + f.name, function () { K.seePaper(f); }), K.iconBtn("download", "Download " + f.name, function () { K.getPaper(f); }), K.iconBtn("x", "Take " + f.name + " off this record", function () { l.splice(i, 1); changed(); draw(); }))); })) : h("p", { class: "note" }, "PDF, photo, Excel, Word or any other file. It is kept in Old files as it is."));
    }
    async function add(files) { for (var i = 0; i < files.length; i++) { K.toast("Keeping " + files[i].name); var f = await keepFile(files[i], files[i].name); if (f.miss) K.toast(f.miss, true); else { l.push(f.id ? { id: f.id, name: f.name } : { name: f.name }); changed(); K.toast(f.name + " is kept"); } } draw(); }
    draw(); return { el: box, list: function () { return l; } };
  };

  /* ---------- 5. UPLOAD ---------- */
  function choose(accept, label, then) {
    var p = h("input", { type: "file", multiple: true, class: "hide", accept: accept || null, "aria-label": label });
    p.addEventListener("change", function () { var l = [].slice.call(p.files); p.remove(); if (l.length) then(l); }); document.body.append(p); p.click();
  }
  var TYPES = ".pdf,.xlsx,.csv,.txt,.docx,image/*,application/pdf";
  /* the file itself, kept in Old files in Google Drive. Gives back what the record remembers of it */
  async function keepFile(file, name, drive) {
    var f = { name: name }; held[name] = file;
    if (drive) { f.id = drive; held[drive] = file; return f; }
    if (Y.guest) return f;
    if (!Y.state().drive) { f.miss = "Google Drive is not connected, so the paper itself is not kept yet."; return f; }
    try { var d = await Y.openFolder(""), was = d.files.filter(function (x) { return x.name === name && num(x.size) === file.size; })[0] || (await Y.addFile(d.id, file)); f.id = was.id; held[f.id] = file; K.oldFilesNew(); }
    catch (e) { f.miss = "The paper itself could not be kept. " + Y.explain(e); }
    return f;
  }
  K.keepFile = keepFile;
  function line(i) { if (i.sec) return { sec: true, desc: String(i.desc).trim() }; var r = { desc: String(i.desc || "").trim(), hsn: i.hsn || "", qty: num(i.qty), unit: i.unit || "", rate: num(i.rate), gst: num(i.gst) }; if (num(i.erate)) r.erate = num(i.erate); if (i.itemId) r.itemId = i.itemId; return r; }
  function same(a, b) { return String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase(); }
  /* one file after the other. Each row says what became of it */
  K.uploadOld = function (o) {
    o = o || {};
    if (o.files) return run(o.files.map(function (f) { return { f: f, n: f.name, bill: !!o.bill }; }));
    if (o.drive) return run([{ f: o.drive.blob, n: o.drive.name, id: o.drive.id || "-" }]);
    choose(TYPES, "Choose the papers", function (l) { run(l.map(function (f) { return { f: f, n: f.name }; })); });
  };
  async function run(L) {
    var list = h("ul", { class: "flist read9" }), foot = h("p", { class: "note" }, "The reading is done on this " + (K.PHONE ? "phone" : "computer") + ", no paper goes to another service. Keep this window open until all are done."), all = h("div"), stop = false;
    var sh = K.openSheet(L.length > 1 ? "Reading " + L.length + " papers" : "Reading the paper", h("div", { class: "stack" }, all, list, foot), { guard: false, wide: true });
    sh.onclose = function () { stop = true; };
    function tell() {
      var ok = L.filter(function (x) { return x.s === "ok"; }).length, open = L.filter(function (x) { return x.s === "pick" && !x.list; });
      K.fill(all, open.length > 1 ? h("div", { class: "actions" }, btn("Save all " + open.length + " as the old papers they are", "check", async function () { for (var i = 0; i < open.length; i++) { open[i].s = "go"; draw(open[i]); await asIs(open[i]); draw(open[i]); } }, "small")) : null);
      if (L.some(function (x) { return x.s === "pick"; })) { foot.textContent = "Choose what each paper becomes. Nothing is made before you have looked at it and pressed Save. " + CANREAD; return; }
      foot.textContent = ok ? K.T9.plural(ok, "paper") + " saved. The papers themselves are in Old files" + (Y.guest ? " in the real app." : " in Google Drive.") : "Nothing was made. " + CANREAD;
    }
    L.forEach(function (x) { x.el = h("li"); x.s = "wait"; list.append(x.el); draw(x); });
    for (var n = 0; n < L.length && !stop; n++) { L[n].s = "go"; draw(L[n]); try { await one(L[n]); } catch (e) { L[n].s = "bad"; L[n].t = /offline|import|fetch|network/i.test(String(e && e.message)) ? "The reader needs the internet the first time. Connect, then try again." : /password/i.test(String((e && e.name) || "")) ? "This PDF is locked with a password. Open it, save it without the password, then upload that one." : whyNot(L[n].n, "Photo") || "This file could not be read. It may be damaged. Nothing was made from it."; if (window.JF_DEBUG) console.log(e); } draw(L[n]); }
    say = null; if (L.length > 3) K.ocrStop();
    (sh.el.querySelector("header h3, header h2, h3") || {}).textContent = K.T9.plural(L.length, "paper") + " read"; tell(); L.forEach(function (x) { x.tell = tell; });
  }
  function draw(x) {
    var r = x.id2 ? K.byId(S.invoices, x.id2) || x.rec : x.rec, T = { wait: ["Waiting", ""], go: ["Reading", "warn"], ok: ["Saved", "ok"], ask: ["Needs you", "warn"], had: ["Already here", ""], bad: ["Not read", "bad"], pick: ["Read", "ok"], kept: ["File kept", ""] }[x.s], G = K.T9.plural, acts = [], ask = x.s === "ok" && !x.bought && r && r.ask && r.ask.length ? r.ask : null;
    if (x.s === "ok" && !x.bought) {
      acts.push(btn(ask ? "Check it" : "Open", ask ? "eye" : "pencil", function () { K.over(K.invoiceSheet(K.byId(S.invoices, x.id2)), function () { draw(x); }); }, ask ? "dark small" : "small"));
      if (K.isBill(r) && K.payInfo(r).left > 0.5) acts.push(btn("It is paid", "check", async function () { if (await K.write(function () { return K.db.doc("invoices/" + x.id2).set(K.bare(K.byId(S.invoices, x.id2), { status: "Paid" })); }, "Marked as paid")) draw(x); }, "small"));
      var more = (r.items || []).filter(function (i) { return !i.sec && !i.itemId && num(i.rate) && !K.sameItem(i.desc); });
      if (more.length) acts.push(btn("Add " + G(more.length, "new item") + " to the list", "package", async function () { var ops = [], its = r.items.map(function (i) { if (more.indexOf(i) < 0) return i; var id = K.newId("items"), ls = i.desc.split("\n"); ops.push(K.itemOp(id, { name: ls[0], spec: ls.slice(1).join("\n"), kind: kindOf(i.desc), hsn: i.hsn, unit: i.unit, rate: num(i.rate), erate: i.erate, gst: num(i.gst) })); return Object.assign({}, i, { itemId: id }); }); K.adding(ops); ops.push({ path: "invoices/" + x.id2, d: K.bare(r, { items: its }) }); if (await K.write(function () { return K.db.batch(ops); }, G(more.length, "item") + " added")) draw(x); }, "small"));
    }
    if (x.bought) { acts = [btn("Open", "pencil", function () { K.over(K.purchaseSheet(K.byId(S.purchases, x.bought)), function () {}); }, "small")]; }
    if (x.s === "ask" && x.from) {
      if (x.buy) acts.push(btn("Save as a purchase", "shopping-bag", function () { K.over(buyForm(x), function () { draw(x); }); }, "dark small"));
      acts.push(btn(x.buy ? "It is our own sale" : "It is our own", "check", async function () { x.mine = true; x.from = null; x.s = "go"; x.t = ""; draw(x); await store(x); draw(x); }, "small"));
    } else if (x.s === "ask") acts.push(btn(x.had ? "Compare and save" : "Fill in the rest", "pencil", function () { K.over(form(x), function () { draw(x); }); }, "dark small"));
    if (x.s === "ok" && x.made) acts = [btn("Open", "pencil", function () { x.made(); }, "small")];
    if (x.s === "pick") acts = kinds(x);
    if (x.s === "bad") acts.push(x.file ? null : btn("Keep the file", "folder", async function () { x.file = await keepFile(x.f, x.n, x.id); x.s = "kept"; x.t = ""; draw(x); }, "small"));
    if (x.s === "had") acts.push(btn("Open", "pencil", function () { K.over(K.invoiceSheet(x.had), function () {}); }, "small"));
    if (/ok|ask|had|bad|pick|kept/.test(x.s)) acts.push(btn("See the paper", "eye", function () { return K.seePaper(x.file || { name: x.n }); }, "small"));
    var why = ask ? "Please check " + K.askText(r) + "." : x.t || "";
    K.fill(x.el, h("div", { class: "rowlab" }, ic(/\.(xlsx|csv)$/i.test(x.n) ? "file-spreadsheet" : /\.(pdf|docx?|txt)$/i.test(x.n) ? "file-text" : "image"), h("span", { class: "grow" }, h("b", null, x.bought || (x.buy && x.from && x.from.name) ? "Bill " + (r.no || "without a number") + ", " + ((x.bought && (K.byId(S.purchases, x.bought) || {}).supplier) || (x.from || {}).name || "") : r && r.no ? (x.name2 || K.DOCNAME[r.docType] + " " + r.no) + ", " + (r.custName || r.supplier || "customer not found") : x.n), h("small", null, r && r.items && !x.made ? [r.date ? K.fmtDate(r.date) : "", G(r.items.filter(function (i) { return !i.sec; }).length, "item"), money(K.grandOf(r))].filter(Boolean).join(" · ") : x.s === "go" ? "One moment" : "")), K.pill(x.s === "ok" && ask ? "Saved, check it" : T[0], x.s === "ok" && ask ? "warn" : T[1])), x.s === "go" ? (x.bar = h("i", { class: "prog", style: "--w:4%" })) : null, x.s === "pick" ? h("p", { class: "what12" }, h("b", null, "What should it become?")) : null, why ? h("p", { class: "note" }, why) : null, x.file && x.file.miss ? h("p", { class: "note warn" }, x.file.miss) : null, x.s === "pick" ? h("div", { class: "actions kinds12" }, acts.splice(0, KINDS.length)) : null, acts.length ? h("div", { class: "actions" }, acts) : null); if (x.tell) x.tell();
  }
  function kindOf(d) { return /refill|service|erection|installation|testing|commission|amc|mainten/i.test(d) ? "Service" : /valve|gauge|spare|hose|nozzle/i.test(d) ? "Spare" : "Equipment"; }
  K.kindOf9 = kindOf;
  /* files that need another format first */
  function whyNot(n, kind) { return /\.(doc|odt|rtf)$/i.test(n) ? "This kind of Word file can not be read. Open it, save it as docx or PDF, then upload that one." : /\.(xls|ods)$/i.test(n) ? "This kind of Excel file can not be read. Open it, save it as xlsx, then upload that one." : /\.hei[cf]$/i.test(n) ? "This phone or computer can not open HEIC photos. Save it as JPG, then upload that one." : !/PDF|Excel|Photo|Word/.test(kind || "") && !/\.(txt|csv|tsv|pdf|jpe?g|png|webp)$/i.test(n) ? "This kind of file can not be read. It can be kept as it is." : ""; }
  async function one(x) {
    say = function (p) { if (x.bar) x.bar.style.setProperty("--w", Math.max(4, Math.round(p * 100)) + "%"); };
    var got = await K.readOld(x.f, x.n), r = got.rec;
    say = null; x.got = got; x.file = await keepFile(x.f, x.n, x.id);
    /* no paper, but a list of goods with prices, such as a message or a price list */
    if ((!r || !(r.items || []).length) && got.rows && !x.bill) { var pl = K.listItems(got.rows); if (pl.length > 1 && pl.length >= got.rows.length * 0.5) { r = got.rec = Object.assign({}, r, { docType: "", custName: "", items: pl.map(function (i) { return { desc: i.name + (i.spec ? "\n" + i.spec : ""), hsn: i.hsn || "", qty: 1, unit: i.unit || "Nos", rate: num(i.rate), gst: i.gst == null || i.gst > 100 ? 18 : i.gst }; }) }); got.ask = ["custName"]; got.total = 0; x.list = true; } }
    if (!r || !(r.items || []).length) { x.s = "bad"; x.t = got.kind === "Photo" || got.scan ? "No list of items was found on it. Take the photo from straight above, in good light, with the whole page in it." : whyNot(x.n, got.kind) || "No list of items was found on it."; if (r && (r.no || r.custName)) { x.rec = tidy(Object.assign({}, r, { items: [] })); x.s = "pick"; x.t += " What was found is filled in, and you type the rest."; } if (x.bill) { x.rec = tidy(Object.assign({ items: [] }, r, { items: (r && r.items) || [] })); x.from = (r && r.maker) || {}; x.buy = true; x.s = "ask"; x.t += " You can type it in. The paper stays with it."; } return; }
    if (/^(customer|buyer|bill|invoice|quotation|proforma|paper|gst(in)?|phone|date|sl?\.?\s*no|number|address|to)\b[\s:.-]*(no\.?|number|date|name|to)?[\s:.-]*$/i.test(r.custName || "")) { r.custName = ""; got.ask = (got.ask || []).concat("custName"); }
    x.rec = tidy(r); r = x.rec;
    if (x.bill && !x.mine) { /* chosen as a bill to pay */ x.s = "ask"; x.buy = true; x.from = got.rec.maker || {}; if (got.rec.whose !== "us" && !x.from.name && r.custName) x.from = { name: r.custName, gstin: r.custGstin }; x.t = "It is read. Compare it with the paper, then save it. Nothing is saved yet."; return; }
    x.s = "pick";
  }
  /* saved as the old paper it is, with its own number and date, as before version 1.12 */
  async function asIs(x) {
    var got = x.got, r = x.rec;
    if (!r.items.length) { x.s = "ask"; x.t = "The items were not found. Fill them in."; return; }
    var W9 = got.rec.whose, M9 = got.rec.maker || {}, sale = r.docType !== "QUOTATION";
    if (W9 && !x.mine) {
      x.s = "ask"; x.buy = sale; x.from = M9;
      x.t = W9 === "us" ? (M9.name || "Somebody else") + " made this " + (sale ? "bill" : "quotation") + " out to you" + (sale ? ". It is something you bought, so it is not saved as a sale." : ", so it is not one of your own quotations.") : "Your company stands nowhere on this paper" + (M9.name ? ". It seems to come from " + M9.name : "") + ". It is not saved yet.";
      return;
    }
    await store(x);
  }
  var CANREAD = "It reads PDF, Excel (xlsx), Word (docx), CSV and text files, and clear photos or scans of printed papers. It can not read handwriting, blurred or dark photos, and files with a password.";
  K.canRead = CANREAD;
  /* ----- one paper becomes another. Only what it says is taken: the customer, the items, the prices and the terms. The look, the number and the date are new ----- */
  var KINDS = [["QUOTATION", "Quotation", "file-pen-line"], ["PROFORMA INVOICE", "Proforma", "file-clock"], ["TAX INVOICE", "Tax invoice", "receipt-indian-rupee"], ["BILL OF SUPPLY", "Bill of supply", "receipt-text"], ["challan", "Delivery challan", "package-check"], ["orders", "Sales order", "clipboard-check"], ["purchase", "Purchase bill", "shopping-bag"], ["po", "Purchase order", "clipboard-list"]];
  function kinds(x) {
    var us = x.got.rec.whose === "us", l = KINDS.slice(); if (us) l.sort(function (a, b) { return (b[0] === "purchase") - (a[0] === "purchase"); });
    return l.map(function (k) { return btn(k[1], k[2], function () { K.over(become(x, k[0]), function () { draw(x); }); }, us && k[0] === "purchase" ? "dark small" : "small"); }).concat(x.list ? [] :
      btn("Keep it as the old paper", "archive", async function () { x.s = "go"; x.t = ""; draw(x); await asIs(x); draw(x); }, "small"), btn("Only keep the file", "folder", function () { x.s = "kept"; x.t = x.file && x.file.miss ? "" : "Nothing was made from it. The file is in Old files" + (Y.guest ? " in the real app." : "."); draw(x); }, "small"));
  }
  K.oldName = function (o) { return ["the " + (o.type ? K.DOCNAME[o.type] || "paper" : "paper").toLowerCase(), o.no, o.date ? "of " + K.fmtDate(o.date) : ""].filter(Boolean).join(" "); };
  /* the box above the form: where it comes from, what to check, and the old total beside the new one */
  function oldBox(x, to, notes) {
    var r = x.rec, got = x.got, ask = got.ask || [], marks = ask.map(function (k) { var i = /^i(\d+)$/.exec(k); return i ? "the line " + String((r.items[+i[1]] || {}).desc || "").split("\n")[0].slice(0, 40) : k === "no" || k === "date" ? "" : MARK[k] || ""; }).filter(Boolean), total = num(got.total), sum = h("p", { class: "note" });
    if (!r.custName && marks.indexOf(MARK.custName) < 0 && !/purchase|po/.test(to)) marks.push(MARK.custName);
    var el = h("div", { class: "warnbox old12" }, ic(marks.length ? "eye" : "file-text"), h("div", null, h("b", null, marks.length ? "Please check " + marks.slice(0, 5).join(", ").replace(/, ([^,]*)$/, " and $1") + (marks.length > 5 ? ", and " + (marks.length - 5) + " more" : "") : "Read from " + x.n),
      h("p", null, "Taken from " + K.oldName(x.is) + (to === "purchase" ? ": the supplier, the items and the prices. A purchase keeps the number and the date of the bill." : to === "po" ? ": the supplier, the items and the prices. This paper gets its own number and today's date." : ": the customer, the items" + (r.tc && !got.rec.whose ? ", the prices and the terms" : " and the prices") + ". This paper gets its own number and today's date.") + " Nothing is saved before you press Save."), notes.map(function (t) { return h("p", null, t); }), sum, h("div", { class: "actions" }, btn("See the paper", "eye", function () { return K.seePaper(x.file || { name: x.n }); }, "small"))));
    function live(rec, k) {
      var g = k.grand, d = Math.round((g - total) * 100) / 100, was = r.items.some(function (i) { return num(i.gst); });
      sum.className = "note" + (total && Math.abs(d) > 1 ? " warn" : "");
      sum.textContent = !total ? "No total was found on the old paper. This one comes to " + money(g) + "." : Math.abs(d) <= 1 ? "The total is the same as on the old paper, " + money(total) + "." : "The old paper says " + money(total) + ". This one comes to " + money(g) + ", " + money(Math.abs(d)) + (d < 0 ? " less." : " more.") + (was && !k.tax ? " It has no GST." : !was && k.tax ? " GST is added." : " Compare the items.");
    }
    return { el: el, live: live, is: x.is };
  }
  function become(x, to) {
    var r = x.rec, W = x.got.rec.whose, M = x.got.rec.maker || {}, notes = [], ask = (x.got.ask || []).slice(), items = K.clone(r.items), buys = to === "purchase" || to === "po", cust = { custName: r.custName, custAddress: r.custAddress, custGstin: r.custGstin, custPhone: r.custPhone };
    x.is = { type: x.got.rec.docType || "", no: r.no, date: r.date, name: x.n };
    if (x.list) notes.push("This is a list without quantities. 1 is filled in for each item.");
    /* a paper that somebody else made: they are no customer, and their terms are not ours */
    if (W === "us" && !buys) { cust = { custName: "", custAddress: "", custGstin: "", custPhone: "" }; r = Object.assign({}, r, { custName: "" }); notes.push((M.name || "Somebody else") + " made this paper out to you. Type your customer, and check the prices before you sell at them."); }
    else if (W === "else" && !buys) notes.push("Your company does not stand on this paper. Check the customer.");
    var tc = W ? "" : r.tc; if (r.tc && W && !buys) notes.push("Your usual terms are used, not the ones on that paper.");
    /* GST: a bill of supply has none, a tax invoice needs one */
    if (to === "BILL OF SUPPLY") items.forEach(function (i) { if (!i.sec) i.gst = 0; });
    else if (items.length && !items.some(function (i) { return num(i.gst); }) && !K.noGst() && !buys) { items.forEach(function (i) { if (i.sec) return; var li = i.itemId ? K.byId(S.items, i.itemId) : K.findItem(i.desc) || K.sameItem(i.desc); i.gst = li && num(li.gst) ? num(li.gst) : 18; }); notes.push("The old paper has no GST. 18% is filled in where your list has nothing else, please check."); }
    var box, done = function (name, open) { return function (id) { x.s = "ok"; x.t = ""; x.name2 = name(id); x.made = function () { open(id); }; }; };
    x.rec = Object.assign({}, x.rec); var y = Object.assign({}, x, { rec: r });
    function sums() { return K.calcInv({ items: items, gstMode: r.gstMode, custGstin: r.custGstin }, K.biz()); }
    if (buys) {
      var sup = W ? { name: M.name || r.custName, gstin: M.name ? M.gstin : r.custGstin } : { name: "", gstin: "" }; if (!sup.name) notes.push("Type the supplier.");
      box = oldBox(y, to, notes); box.live(null, sums());
      if (to === "purchase") { x.from = sup; var f = buyForm(x, box.el); x.s = "pick"; return f; }
      return K.T9.form("po", null, { supplier: sup.name, gstin: sup.gstin || "", lines: K.flatLines(items) }, { top: box.el, saved: function (o) { x.rec.custName = o.supplier; done(function () { return "Purchase order " + o.no; }, function () { K.T9.form("po", K.byId(S.work, o.id)); })(o.id); } });
    }
    if (to === "challan") { box = oldBox(y, to, notes); box.live(null, sums()); return K.challanSheet(null, { start: Object.assign({}, cust, { items: K.flatLines(items) }), top: box.el, saved: done(function (id) { return "Delivery challan " + ((K.byId(S.challans, id) || {}).no || ""); }, function (id) { K.challanSheet(K.byId(S.challans, id)); }) }); }
    if (to === "orders") { box = oldBox(y, to, notes); box.live(null, sums()); return K.T9.form("orders", null, Object.assign({}, cust, { lines: items, ref: r.po || "" }), { top: box.el, saved: function (o) { done(function () { return "Sales order " + o.no; }, function () { K.T9.form("orders", K.byId(S.work, o.id)); })(o.id); } }); }
    /* the marks count the lines, so a heading that comes first moves them by one */
    box = oldBox(y, to, notes);
    if (K.partOn("heads") && items.length && !items[0].sec) { items.unshift({ sec: true, desc: r.heading || "" }); ask = ask.map(function (k) { var i = /^i(\d+)$/.exec(k); return i ? "i" + (+i[1] + 1) : k; }); }
    var d = Object.assign({ docType: to, copy: K.COPIES[0], terms: r.terms || (to === "QUOTATION" ? "" : to === "PROFORMA INVOICE" ? "ADVANCE" : "CREDIT BILL"), gstMode: r.gstMode || "Auto", status: "Unpaid", heading: r.heading, custEmail: r.custEmail, items: items, file: clean9(x.file), ask: ask.filter(function (k) { return !/^(no|date|total)$/.test(k); }) }, cust);
    if (to === "QUOTATION" && r.subject) d.subject = r.subject; if (tc) { d.tc = tc; box.tc = true; } if (to !== "QUOTATION" && x.got.rec.po) d.po = r.po;
    Object.keys(d).forEach(function (k) { if (d[k] === "" || d[k] == null) delete d[k]; });
    return K.invoiceSheet(null, { type: to, start: d, old: box, saved: function (id) { x.s = "ok"; x.t = ""; x.id2 = id; } });
  }
  /* Word: each line and each row of a table, with a place like on a page */
  K.wordRows = async function (blob) {
    var z = await K.unzip(await blob.arrayBuffer()); if (!z.has("word/document.xml")) return [];
    var D = new DOMParser().parseFromString(await z.text("word/document.xml"), "application/xml"), NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main", out = [], y = 1e5, body = D.getElementsByTagNameNS(NS, "body")[0]; if (!body) return [];
    function kids(e, n) { return [].filter.call(e.childNodes, function (c) { return c.localName === n; }); }
    function text(e) { var t = ""; (function go(n) { [].forEach.call(n.childNodes, function (c) { if (c.localName === "t") t += c.textContent; else if (c.localName === "tab") t += "\t"; else if (c.localName === "br" || c.localName === "cr") t += "\n"; else if (c.localName !== "tbl" && c.localName !== "instrText") go(c); }); })(e); return t; }
    function put(cells) { var c = cells.filter(function (q) { return q.t; }); if (c.length) out.push({ p: 1, y: y -= 12, c: c }); }
    function line(t, x0, x1) { t.split("\n").forEach(function (l) { var a = l.split("\t").map(function (q) { return q.trim(); }).filter(Boolean), w = (x1 - x0) / (a.length || 1); put(a.map(function (q, i) { return { x: x0 + i * w, e: x0 + (i + 0.8) * w, t: q }; })); }); }
    (function walk(e) {
      [].forEach.call(e.childNodes, function (n) {
        if (n.localName === "p") return line(text(n), 40, 560); if (n.localName === "sdt") return kids(n, "sdtContent").forEach(walk); if (n.localName !== "tbl") return;
        var rows = kids(n, "tr"), grid = kids(n, "tblGrid").concat([]).reduce(function (l, g) { return l.concat(kids(g, "gridCol").map(function (c) { return num(c.getAttributeNS(NS, "w")) || 1; })); }, []), most = rows.reduce(function (m, tr) { return Math.max(m, kids(tr, "tc").length); }, 1); if (grid.length < most) { grid = []; for (var i = 0; i < most; i++) grid.push(1); }
        var all = grid.reduce(function (a, b) { return a + b; }, 0), at = function (i) { return 40 + 520 * grid.slice(0, i).reduce(function (a, b) { return a + b; }, 0) / all; };
        rows.forEach(function (tr) {
          var g = 0, cells = kids(tr, "tc").map(function (tc) { var pr = kids(tc, "tcPr")[0], sp = pr && kids(pr, "gridSpan")[0], w = sp ? num(sp.getAttributeNS(NS, "val")) || 1 : 1, c = { x: at(g), e: at(g + w) - 3, l: kids(tc, "p").map(text).join("\n").split("\n").map(function (q) { return q.replace(/\s+/g, " ").trim(); }).filter(Boolean), inner: kids(tc, "tbl") }; g += w; return c; });
          if (cells.some(function (c) { return c.inner.length; })) { kids(tr, "tc").forEach(walk); return; }
          var k = cells.reduce(function (m, c) { return Math.max(m, c.l.length); }, 0); for (var j = 0; j < k; j++) put(cells.map(function (c) { return { x: c.x, e: c.e, t: c.l[j] || "" }; }));
        });
      });
    })(body);
    return out;
  };
  /* a text file or a CSV list */
  K.textRows = function (t) { return K.readText(t).map(function (r, y) { return { p: 1, y: 1e5 - y * 12, c: r.map(function (v, x) { return { x: 40 + 520 * x / r.length, e: 40 + 520 * (x + 0.8) / r.length, t: String(v).trim() }; }).filter(function (q) { return q.t; }) }; }).filter(function (r) { return r.c.length; }); };
  /* a bill of a supplier: the purchase form, filled in, with the paper in it */
  function buyForm(x, top) {
    var r = x.rec, m = x.from || {}, f = clean9(x.file);
    return K.purchaseSheet({ no: r.no, date: r.date || K.iso(K.today()), supplier: m.name || "", gstin: m.gstin || "", phone: "", gstMode: "Auto", items: r.items.filter(function (i) { return !i.sec; }).map(function (i) { return { desc: i.desc, hsn: i.hsn, unit: i.unit, qty: i.qty, rate: num(i.rate) + num(i.erate), gst: num(i.gst) }; }), files: f.id ? [f] : [] }, { copy: true, read: true, top: top, saved: function (id) { x.bought = id; x.s = "ok"; x.t = "Saved with your purchases."; } });
  }
  async function store(x) {
    var got = x.got, r = x.rec;
    x.had = r.no ? S.invoices.filter(function (i) { return (i.docType || "TAX INVOICE") === r.docType && same(i.no, r.no); })[0] : null;
    if (x.had) {
      if (Math.abs(K.grandOf(x.had) - K.grandOf(r)) < 1.5) { x.s = "had"; x.t = "This paper is in the app already, with the same total. Nothing was changed."; if (!x.had.file && x.file.id) await K.db.doc("invoices/" + x.had.id).set(K.bare(x.had, { file: clean9(x.file) })); return; }
      x.s = "ask"; x.t = r.no + " is in the app already with " + money(K.grandOf(x.had)) + ". This paper comes to " + money(K.grandOf(r)) + ". Saving it makes a new version, and the old one stays."; return;
    }
    var miss = []; if (!got.rec.docType) miss.push("what kind of paper it is"); if (!r.no) miss.push("the number"); if (!r.date) miss.push("the date"); if (!r.custName) miss.push("the customer");
    if (miss.length) { x.s = "ask"; x.t = "The items were read. Not found: " + miss.join(", ") + "."; return; }
    var id = K.newId("invoices"), d = Object.assign({}, r, { file: clean9(x.file), ask: got.ask && got.ask.length ? got.ask : null, made: r.date + "T06:30:00.000Z", status: "Unpaid", settled: false, read: K.stamp() });
    if (!d.ask) delete d.ask;
    if (await K.write(function () { return K.db.doc("invoices/" + id).set(d); }, K.DOCNAME[d.docType] + " " + d.no + " saved")) { x.s = "ok"; x.id2 = id; Y.queuePdf("invoices/" + id); }
    else { x.s = "ask"; x.t = "It could not be saved. Open it and save it by hand."; }
  }
  function clean9(f) { return f.id ? { id: f.id, name: f.name } : { name: f.name }; }
  function tidy(r) {
    var q = (r.docType || "QUOTATION") === "QUOTATION", d = { docType: r.docType || "QUOTATION", copy: K.COPIES[0], no: r.no || "", date: r.date || "", validTill: q ? r.validTill || null : null, po: r.po || "", poDate: r.poDate || null, dispatched: r.dispatched || "", terms: r.terms || "", gstMode: r.gstMode || "Auto", custName: r.custName || "", custAddress: r.custAddress || "", custGstin: r.custGstin || "", custPhone: r.custPhone || "", custEmail: "", notes: "", ref: q ? r.ref || "" : "", subject: q ? r.subject || "" : "", heading: r.heading || "", layout: r.layout || "", tc: r.tc || "", esign: false, seal: false, items: r.items.map(line) };
    var c = K.custKey(d.custName) && S.customers.filter(function (x) { return K.custKey(x.name) === K.custKey(d.custName); })[0]; if (c) { if (!d.custGstin) d.custGstin = c.gstin || ""; if (!d.custPhone) d.custPhone = c.phone || ""; d.custEmail = c.email || ""; }
    return d;
  }
  /* the form, filled in, for what the reader could not finish */
  function form(x) {
    var r = x.rec, d = Object.assign({}, r, { file: clean9(x.file), ask: x.got.ask }), opt = { saved: function (id) { x.id2 = id; x.s = "ok"; x.t = ""; }, told: x.t };
    if (x.had) return K.invoiceSheet(x.had, Object.assign(opt, { from: { n: "", rec: Object.assign({}, K.bare(x.had), r) } }));
    /* a list with sections and no number is a new quotation: it gets the next number and today's date */
    if (r.no || r.date) d.seen = true;
    Object.keys(d).forEach(function (k) { if (d[k] === "" || d[k] === null) delete d[k]; });
    return K.invoiceSheet(null, Object.assign(opt, { type: r.docType, start: d }));
  }

  /* ---------- 6. ITEMS AND PRICES ---------- */
  var HEAD = { name: /item|name|descr|particular|product|equipment|material/i, rate: /^(?!.*(amount|amt|total)).*(price|r[ae]te|mrp|cost)/i, unit: /^\W*(unit|uom)/i, hsn: /hsn|sac/i, gst: /gst|tax\b/i, qty: /^q(ty|uan)/i, amt: /amount|amt|total/i };
  function isN(t) { return /^\(?(rs\.?|₹|%)?\s*[\d,]*\d(\.\d+)?\s*(\/-|\/=)?\)?$/i.test(t); }
  function val(t) { return num(String(t).replace(/rs\.?|₹|\/[-=]|[,\s()%]/gi, "")); }
  /* the lines of a price list: a name and a price, with unit, HSN and GST when they stand there */
  K.listItems = function (rows) {
    var out = [], cols = null, tail = null, wait = "" /* a name that stands a little higher than its price */;
    rows.forEach(function (r) {
      var c = r.c, hits = {}; c.forEach(function (q) { if (/\d{3}/.test(q.t)) return; Object.keys(HEAD).some(function (k) { if (!hits[k] && HEAD[k].test(q.t) && q.t.length < 34) { hits[k] = q; return true; } }); });
      if (hits.name && (hits.rate || hits.unit || hits.hsn)) { cols = hits; tail = null; return; }
      var nums = c.filter(function (q) { return isN(q.t); }), txt = c.filter(function (q) { return !isN(q.t) && /[a-z]{2}/i.test(q.t); }), mid = function (q) { return (q.x + (q.e || q.x)) / 2; };
      if ((!txt.length && !(wait && nums.length)) || (txt.length && /^(total|grand|sub total|page|terms|note|date|gst(in)?\b.*:|ph|phone|email|website)/i.test(txt[0].t)) || txt.some(function (q) { return /\bdate\s*:/i.test(q.t); })) { tail = null; wait = ""; return; }
      var i = { name: "", unit: "", hsn: "", rate: null, gst: null, k: 100 }, used = [];
      if (cols) Object.keys(cols).forEach(function (k) { if (k === "name") return; var h0 = cols[k], b = null, bd = 60; c.forEach(function (q) { if (used.indexOf(q) >= 0) return; var d = Math.abs(mid(q) - mid(h0)); if (k !== "unit" && !isN(q.t) && !/\d/.test(q.t)) return; if (k === "unit" && isN(q.t)) return; Object.keys(cols).forEach(function (z) { if (z !== k && Math.abs(mid(q) - mid(cols[z])) < d) d = 1e9; }); if (d < bd) { bd = d; b = q; } }); if (b) { used.push(b); if (k === "rate") i.rate = val(b.t); else if (k === "gst") i.gst = val(b.t); else if (k === "hsn") i.hsn = String(b.t).replace(/\D/g, ""); else if (k === "unit") i.unit = b.t; if (b.k !== undefined && k === "rate") i.k = Math.min(i.k, b.k); } });
      else { nums = nums.filter(function (q, n) { return !(q === c[0] && /^\d{1,3}\.?$/.test(q.t)); }); nums.forEach(function (q) { if (/%/.test(q.t)) i.gst = val(q.t); else if (/^\d{4}(\d\d)?(\d\d)?$/.test(q.t.trim()) && !i.hsn && nums.length > 1 && q !== nums[nums.length - 1]) i.hsn = q.t.trim(); else i.rate = val(q.t); }); txt.slice(1).forEach(function (q) { if (/^(nos?|sets?|mtrs?|m|kgs?|jobs?|ltrs?|pcs|pairs?|each)\.?$/i.test(q.t)) { i.unit = q.t; used.push(q); } }); }
      /* the head of the price column could not be read: the last number on the line that is nothing else */
      if (cols && !cols.rate && !cols.amt) { var z9 = nums.filter(function (q) { return used.indexOf(q) < 0 && q.x > cols.name.x + 40 && !/%/.test(q.t) && !/^\d{4}(\d\d)?(\d\d)?$/.test(q.t.trim()); }).pop(); if (z9 && val(z9.t)) { i.rate = val(z9.t); used.push(z9); i.k = Math.min(i.k, 45); } }
      i.name = txt.filter(function (q) { return used.indexOf(q) < 0 && (!cols || !cols.rate || q.x < cols.rate.x - 4); }).map(function (q) { if (q.k !== undefined) i.k = Math.min(i.k, q.k); return q.t; }).join(" ").replace(/^\d{1,3}\s*[.):]*\s+(?=[A-Z])/i, "").replace(/\s*[-:.=]+\s*$/, "").trim();
      var m = /^(.*?[a-z)].*?)\s*[-:=.]+\s*(?:rs\.?|₹)?\s*([\d,]+(?:\.\d+)?)\s*(?:\/-)?$/i.exec(i.name); if (i.rate === null && m) { i.name = m[1]; i.rate = val(m[2]); }
      if (i.name && (i.rate === null || !i.rate)) { if (tail && !nums.length) tail.spec = (tail.spec ? tail.spec + "\n" : "") + i.name; wait = i.name; return; }
      if (i.name.length < 3 && wait && i.rate) { i.name = wait; if (tail && tail.spec) tail.spec = tail.spec.split("\n").slice(0, -1).join("\n"); }
      wait = ""; if (i.name.length < 3 || !i.rate) return;
      out.push(i); tail = i;
    });
    return out;
  };
  /* a list without any price: the lines that look like a name. Nobody can be sure about them, so they are shown without a tick */
  var NOT = /gst|phone|mobile|\bph\b|e-?mail|www\.|@|address|\bdate\b|^(to|from|dear|sir|madam)\b|subject|total|amount|terms|thank|regards|\bpage\b|\bbank\b|ifsc|invoice|quotation|price list|stock list|item list|list of|\bpvt\b|private limited|\bltd\b|\bagency\b|signat|\b\d{6}\b|\b\d{3} \d{3}\b/i;
  function plainItems(rows) {
    var col = null, out = []; rows.some(function (r) {
      var hd = r.c.filter(function (q) { return q.t.length < 34 && /^\W*(item|name|descr|particular|product|equipment|material)/i.test(q.t); })[0]; if (hd && r.c.length > 1) { col = r.c; out = []; return false; } if (hd && !out.length) return false;
      if (col && /^(total|terms|note)\b/i.test(r.c[0].t)) return true; /* one cell alone in a table is a heading */ if (col && r.c.length < 2) return false;
      var i = { name: "", unit: "", hsn: "", rate: null, gst: null, k: 100 }, left = []; r.c.forEach(function (q) { if (q.k !== undefined) i.k = Math.min(i.k, q.k); if (/^\d{4}(\d\d)?(\d\d)?$/.test(q.t.trim())) i.hsn = q.t.trim(); else if (/^\W*\d+(\.\d+)?\s*%$/.test(q.t)) return; else if (/^(\d+\s*)?(nos?|sets?|mtrs?|kgs?|ltrs?|pcs|pairs?|each|box(es)?|bags?|rolls?|packs?|pkts?|sq\.?\s?(m|ft)|jobs?|lots?|units?)\.?$/i.test(q.t)) i.unit = q.t.replace(/[\d.\s]/g, ""); else if (!isN(q.t)) left.push(q.t); });
      i.name = left.join(" ").replace(/^\W*\d{1,3}\s*[.):]*\s+(?=\S)/, "").replace(/^[-•*·\s]+/, "").replace(/[\s:.=-]+$/, "").trim();
      if (i.k > 45 && i.name.length > 3 && i.name.length < 90 && /[a-z]{3}/i.test(i.name) && !NOT.test(i.name)) out.push(i); return false;
    }); return out.slice(0, 150);
  }
  K.uploadItems = function (files) { if (files) return runItems(files); choose("image/*,.pdf,.xlsx,.docx,.csv,.txt,application/pdf", "Choose a picture, PDF or list with items", runItems); };
  /* version 1.13: everything is shown first. Nothing goes into the list before Add is pressed, and a price that is there changes only with a tick of an admin */
  async function runItems(files) {
    var box = h("div", { class: "stack" }), foot = h("div", { class: "ft13" }), note = h("p", { class: "note" }, "Reading " + files[0].name), bar = h("i", { class: "prog", style: "--w:4%" }); box.append(note, bar);
    K.openSheet("Items from a file", box, { wide: true, foot: [foot] });
    say = function (p) { bar.style.setProperty("--w", Math.max(4, Math.round(p * 100)) + "%"); };
    var got = [], bad = [], kept = [], G = K.T9.plural;
    for (var n = 0; n < files.length; n++) {
      var f = files[n], why = ""; note.textContent = "Reading " + f.name;
      try {
        var rows, k = K.fileKind({ name: f.name, mimeType: f.type })[1];
        if (/\.hei[cf]$/i.test(f.name)) { rows = []; why = whyNot(f.name, k); } else if (k === "PDF") { rows = await K.pdfRows(f); if (rows.length < 4) rows = await K.picRows(f, "PDF"); } else if (k === "Photo") rows = await K.picRows(f, "Photo"); else if (/\.(csv|tsv|txt)$/i.test(f.name)) rows = K.textRows(await f.text()); else if (/\.docx$/i.test(f.name)) rows = await K.wordRows(f); else if (/\.xlsx$/i.test(f.name)) rows = await K.sheetRowsOf(f); else { rows = []; why = whyNot(f.name, k); }
        var p = null; try { p = K.readPaper(rows); } catch (e) {}
        var l = p && p.rec.items.some(function (i) { return !i.sec && num(i.rate) && num(i.qty); }) ? p.rec.items.filter(function (i) { return !i.sec && num(i.rate); }).map(function (i) { var ls = i.desc.split("\n"); return { name: ls[0], spec: ls.slice(1).join("\n"), unit: i.unit, hsn: i.hsn, rate: num(i.rate), erate: i.erate, gst: i.gst, k: p.ask.indexOf("i" + p.rec.items.indexOf(i)) >= 0 ? 0 : 100 }; }) : K.listItems(rows);
        var has = l.map(function (i) { return K.goodsKey(i.name).split(" "); }), paper = has.length && p && l[0].k !== undefined && p.rec.items.some(function (i) { return !i.sec && num(i.rate) && num(i.qty); });
        /* in a list some lines may have no price: they are shown too */
        if (!paper) l = l.concat(plainItems(rows).filter(function (i) { var w = K.goodsKey(i.name).split(" "); return !has.length || ((i.unit || i.hsn) && !has.some(function (x) { return x.every(function (y) { return w.indexOf(y) >= 0; }) || w.every(function (y) { return x.indexOf(y) >= 0; }); })); }).map(function (i) { i.bare = true; return i; }));
        if (l.length) { got = got.concat(l); kept.push(f); } else bad.push(f.name + (why ? ": " + why : ""));
      } catch (e) { bad.push(f.name + (/password/i.test(String((e && e.name) || "")) ? ": this PDF is locked with a password" : /offline|import|fetch|network/i.test(String(e && e.message)) ? ": the reader needs the internet the first time" : "")); }
    }
    say = null; bar.remove(); if (!box.isConnected) return;
    var seen = {}; got = got.filter(function (i) { var k = K.goodsKey(i.name); return seen[k] ? false : (seen[k] = 1); });
    if (!got.length) { K.fill(box, h("p", null, "No items were found. Nothing was changed."), bad.map(function (b) { return h("p", { class: "note" }, b); }), h("p", { class: "note" }, "It reads PDF, Excel (xlsx), Word (docx), CSV and text files, and clear photos of printed lists. It can not read handwriting, or blurred and dark photos.")); K.fill(foot, btn("Choose another file", "upload", function () { K.closeSheet(function () { K.uploadItems(); }); }, "grow"), btn("Type the item", "plus", function () { K.closeSheet(function () { K.itemSheet(null); }); }, "primary grow")); return; }
    var may = K.mayItems(), fresh = [], diff = [], old = [];
    got.forEach(function (i) { var o = K.findItem(i.name) || K.sameItem(i.name); i.o = o; if (!o) { i.on = !i.bare; fresh.push(i); } else if (num(i.rate) && num(i.rate) !== num(o.rate)) { i.on = may && !K.hasPrice(o); diff.push(i); } else old.push(i); });
    function price(o) { return K.hasPrice(o) ? "₹" + K.m2(o.rate).replace(/\.00$/, "") : "no price"; }
    function tick(i, t) { var c = h("input", { type: "checkbox", "aria-label": t }); c.checked = !!i.on; c.addEventListener("change", function () { i.on = c.checked; K.markDirty(); go(); }); return (i.tick = c); }
    function field(label, v, o, put) { var e = h("input", Object.assign({ type: "text", value: v == null ? "" : String(v), "aria-label": label }, o)); e.addEventListener("input", function () { put(e.value.trim()); K.markDirty(); go(); }); return e; }
    function rowOf(i) {
      var more = h("div", { class: "mr13", hidden: true }, [["Unit", "unit", {}], ["HSN / SAC", "hsn", { inputmode: "numeric" }], ["GST %", "gst", { inputmode: "decimal" }]].map(function (x) { return h("label", null, h("span", null, x[0]), field(x[0] + " of " + i.name, i[x[1]], x[2], function (v) { i[x[1]] = v; })); })), info = h("button", { type: "button", class: "in13", "aria-expanded": "false", onclick: function () { more.hidden = !more.hidden; info.setAttribute("aria-expanded", String(!more.hidden)); } }, h("span", null, [i.unit, i.hsn ? "HSN " + i.hsn : "", num(i.gst) + "% GST"].filter(Boolean).join(", ")), ic("chevron-down"));
      return h("li", null, tick(i, "Add " + i.name), field("Name", i.name, { class: "nm13" }, function (v) { i.name = v; }), field("Price of " + i.name, i.rate, { class: "pr13", inputmode: "decimal", placeholder: "Price" }, function (v) { i.rate = v === "" ? null : num(v.replace(/,/g, "")); }), h("div", { class: "un13" }, info, i.k < 50 ? K.pill("Check it", "warn") : null), more);
    }
    function all(l) { return l.length > 1 ? btn(l.every(function (i) { return i.on; }) ? "Take every tick away" : "Tick all", null, function () { var on = !l.every(function (i) { return i.on; }); l.forEach(function (i) { i.on = on; i.tick.checked = on; }); this.textContent = on ? "Take every tick away" : "Tick all"; go(); }, "small") : null; }
    fresh.forEach(function (i) { i.unit = i.unit || "Nos"; if (i.gst == null || i.gst > 100) i.gst = 18; });
    function part(t, sub, l, rows) { return l.length ? h("section", { class: "box pt13" }, h("div", { class: "boxhd" }, h("h4", null, t)), sub ? h("p", { class: "note" }, sub) : null, rows) : null; }
    K.fill(box,
      bad.length ? h("p", { class: "note" }, "Not read: " + bad.join(". ")) : null,
      part(G(fresh.length, "new item"), fresh.every(function (i) { return i.bare; }) ? "No prices were found. Tick the lines that are items. You can type a price now or later." : "Correct what was read wrong. Only the ticked ones are added.", fresh, [all(fresh), h("ul", { class: "ls13" }, fresh.map(rowOf))]),
      part(G(diff.length, "item") + " with another price", may ? "These are in your list already. Tick a price to take the new one. A bill of a supplier shows what you pay, not what you charge." : "These are in the list already and stay as they are. An admin can change the price.", diff, [may ? all(diff) : null, h("ul", { class: "ls13 pl13" }, diff.map(function (i) { return h("li", null, may ? tick(i, "New price of " + i.o.name) : null, h("span", { class: "grow" }, h("b", null, i.o.name), h("small", null, "Now " + price(i.o) + ", in the file ₹" + K.m2(i.rate).replace(/\.00$/, "")))); }))]),
      old.length ? h("details", { class: "more-box" }, h("summary", null, G(old.length, "item") + " in your list already"), h("p", { class: "note" }, old.map(function (i) { return i.o.name; }).join(", "))) : null);
    function count(l) { return l.filter(function (i) { return i.on; }).length; }
    function go() { var a = count(fresh), c = count(diff); K.fill(foot, btn(a && c ? "Add " + a + ", change " + G(c, "price") : c ? "Change " + G(c, "price") : a ? "Add " + G(a, "item") : "Nothing is ticked", "check", save, "primary grow")); foot.lastChild.disabled = !a && !c; }
    var saving = false;
    async function save() {
      if (saving) return; var add = fresh.filter(function (i) { return i.on; }), chg = diff.filter(function (i) { return i.on; }), keys = {}, wrong = "";
      add.forEach(function (i) { var k = i.name.toLowerCase(); if (!i.name) wrong = wrong || "A ticked item has no name"; else if (keys[k]) wrong = wrong || i.name + " is ticked twice"; else if (K.findItem(i.name)) wrong = wrong || i.name + " is in your list already"; else if (num(i.rate) < 0) wrong = wrong || "The price of " + i.name + " is below zero"; keys[k] = 1; });
      if (wrong) { toast9(wrong); return; }
      saving = true; var back = [], ops = K.adding(add.map(function (i) { var id = K.newId("items"); back.push({ path: "items/" + id, x: true }); return K.itemOp(id, { name: i.name, spec: i.spec || "", kind: kindOf(i.name), hsn: i.hsn, unit: i.unit || "Nos", rate: i.rate, erate: i.erate || "", gst: num(i.gst) }); })).concat(chg.map(function (i) { back.push({ path: "items/" + i.o.id, d: K.bare(i.o) }); return K.itemOp(i.o.id, Object.assign({}, i.o, { rate: i.rate, hsn: i.o.hsn || i.hsn, erate: num(i.erate) || i.o.erate })); }));
      var ok = await K.write(function () { return K.db.batch(ops); }, [add.length ? G(add.length, "item") + " added" : "", chg.length ? G(chg.length, "price") + " changed" : ""].filter(Boolean).join(", ")); saving = false; if (!ok) return;
      K.top1().dirty = false; kept.forEach(function (f) { keepFile(f, f.name); });
      K.fill(box, h("p", null, [add.length ? G(add.length, "item") + " added to your list" : "", chg.length ? G(chg.length, "price") + " changed" : ""].filter(Boolean).join(", ") + "."), h("ul", { class: "flist" }, add.concat(chg).map(function (i) { return h("li", null, h("div", { class: "rowlab" }, h("span", { class: "grow" }, h("b", null, i.o ? i.o.name : i.name)), h("b", { class: "num" }, num(i.rate) ? "₹" + K.m2(i.rate).replace(/\.00$/, "") : "No price"))); })));
      K.fill(foot, btn("Put it back as it was", "undo-2", async function () { if (await K.write(function () { return K.db.batch(K.adding(back)); }, "Everything is as before")) K.closeSheet(); }, "grow"), btn("Done", "check", function () { K.closeSheet(); }, "primary grow")); box.closest(".sheet").scrollTop = 0;
    }
    go();
  }
  function toast9(t) { K.toast(t, true); }
});

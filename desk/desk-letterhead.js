/* ==========================================================
   A DESIGN FROM A LETTERHEAD, new in version 1.14. It stands in Settings, Papers, Design of papers, Look.
   Somebody uploads a letterhead or any paper of theirs. This file looks only at how it is made: its colours, the coloured shapes at its edges, where the logo stands, the line around the page and the kind of letters.
   From that it makes three designs. The words, numbers, names and bank details on the paper are not read and not kept, and the file itself is not saved anywhere. All of it happens on this device.

   A design has, beside what it had before,  deco: { k, c2, top, bot }
     k     none, strip (bands on top and at the bottom), corner (two corners), curve (a wave on top), side (a band on the left)
     c2    the second colour     top, bot   how high the shapes are, in millimetres

   PARTS   1  Drawing the shapes on a paper    2  Looking at a picture    3  PDF and Word    4  Three designs    5  The page
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, btn = K.btn, fill = K.fill, KINDS = [["none", "None"], ["strip", "Bands"], ["curve", "Wave"], ["corner", "Corners"], ["side", "Side"]];
  K.DECOS = KINDS;
  function rgb(c, or) { var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c || ""); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : or; }
  function hex(a) { return "#" + a.map(function (x) { return ("0" + Math.max(0, Math.min(255, Math.round(x))).toString(16)).slice(-2); }).join(""); }
  function lum(a) { a = a.map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function onWhite(a) { return 1.05 / (lum(a) + 0.05); }
  function clamp(n, a, b) { n = +n; return n >= a ? Math.min(n, b) : a; }

  /* ---------- 1. THE SHAPES ----------
     They stand behind everything else and only where a paper has no words: the first 10 mm, the last 6 mm and the left edge. */
  K.deco = function (d, PH) {
    var g = K.designNow(), o = g.deco; if (!o || !o.k || o.k === "none") return;
    var a = rgb(g.color, [200, 16, 46]), b = rgb(o.c2, [34, 34, 34]), t = clamp(o.top, 3, g.head === "center" ? 5.5 : 10), u = clamp(o.bot, 2, 5.5), ink = function (c) { d.setFillColor.apply(d, c); }, box = function (x, y, w, hh) { d.rect(x, y, w, hh, "F"); }, shape = function (x, y, l) { d.lines(l, x, y, [1, 1], "F", true); };
    if (o.k === "strip") { ink(b); box(0, t, 210, 1.1); ink(a); box(0, 0, 210, t); ink(b); box(0, PH - u - 0.9, 210, 0.9); ink(a); box(0, PH - u, 210, u); }
    else if (o.k === "side") { ink(a); box(0, 0, 6.2, PH); ink(b); box(6.2, 0, 1.3, PH); }
    else if (o.k === "corner") {
      t = Math.max(t, 8); ink(b); shape(210, 0, [[-74, 0], [t * 1.6, t * 0.62], [74 - t * 1.6, 0]]); ink(a); shape(210, 0, [[-58, 0], [t * 2.2, t], [58 - t * 2.2, 0]]);
      ink(b); shape(0, PH, [[70, 0], [-u * 2, -u * 0.62], [-70 + u * 2, 0]]); ink(a); shape(0, PH, [[52, 0], [-u * 2.6, -u], [-52 + u * 2.6, 0]]);
    } else if (o.k === "curve") {
      ink(b); shape(0, 0, [[210, 0], [0, t * 0.62], [-60, t * 0.75, -130, -t * 0.55, -210, t * 0.42]]); ink(a); shape(0, 0, [[210, 0], [0, t * 0.4], [-70, t * 0.8, -120, -t * 0.65, -210, t * 0.38]]);
      ink(b); shape(0, PH, [[210, 0], [0, -u], [-70, -u * 0.5, -140, u * 0.7, -210, u * 0.35]]); ink(a); shape(0, PH, [[210, 0], [0, -u * 0.72], [-70, -u * 0.5, -140, u * 0.7, -210, u * 0.3]]);
    }
  };

  /* ---------- 2. LOOKING AT A PICTURE ----------
     c: a canvas with the first page. Gives { colours, deco, head, line, deep, dark } */
  /* a photo of a paper that lies on a table: the four corners have about one colour and it is not that of the paper. The table is cut off first */
  function offTable(c) {
    var W = 120, H = Math.max(30, Math.round(c.height / c.width * W)), e = document.createElement("canvas"); e.width = W; e.height = H; var x = e.getContext("2d", { willReadFrequently: true }); x.drawImage(c, 0, 0, W, H); var p = x.getImageData(0, 0, W, H).data, px = function (x, y) { var i = (y * W + x) * 4; return [p[i], p[i + 1], p[i + 2]]; }, gap = function (a, b) { return Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2) + Math.pow(a[2] - b[2], 2)); };
    var k = [px(1, 1), px(W - 2, 1), px(1, H - 2), px(W - 2, H - 2)], i; if (k.some(function (a) { return gap(a, k[0]) > 85 || a[0] + a[1] + a[2] > 640; })) return c;
    var bg = function (x, y) { var u = x / W, v = y / H; return [0, 1, 2].map(function (j) { return (k[0][j] * (1 - u) + k[1][j] * u) * (1 - v) + (k[2][j] * (1 - u) + k[3][j] * u) * v; }); }, off = function (x, y) { return gap(px(x, y), bg(x, y)) > 38; }, share = function (n, f) { var s = 0; for (i = 0; i < n; i++) if (f(i)) s++; return s / n; };
    /* a band on top and at the bottom has equal corners too, but no table stands beside it */ if (share(H, function (y) { return !off(1, y); }) < 0.6 || share(H, function (y) { return !off(W - 2, y); }) < 0.6) return c;
    var a = 0, b = H - 1, l = 0, r = W - 1; while (a < H * 0.3 && share(W, function (x) { return off(x, a); }) < 0.72) a++; while (b > H * 0.7 && share(W, function (x) { return off(x, b); }) < 0.72) b--; while (l < W * 0.3 && share(H, function (y) { return off(l, y); }) < 0.72) l++; while (r > W * 0.7 && share(H, function (y) { return off(r, y); }) < 0.72) r--;
    if (a + l + (H - 1 - b) + (W - 1 - r) < 3 || a >= H * 0.29 || l >= W * 0.29) return c; var q = c.width / W, o = document.createElement("canvas"); o.width = Math.round((r - l + 1) * q); o.height = Math.round((b - a + 1) * q); var y = o.getContext("2d", { willReadFrequently: true }); y.drawImage(c, l * q, a * q, o.width, o.height, 0, 0, o.width, o.height);
    /* what is left of the table along the edges becomes white */
    var im = y.getImageData(0, 0, o.width, o.height), z = im.data, w = o.width, hh = o.height, mw = w * 0.07, mh = hh * 0.07; for (var v = 0; v < hh; v++) for (var u = 0; u < w; u++) { if (u > mw && u < w - mw && v > mh && v < hh - mh) { u = Math.floor(w - mw); continue; } var s = (v * w + u) * 4; if (gap([z[s], z[s + 1], z[s + 2]], bg(l + u / q, a + v / q)) < 40) z[s] = z[s + 1] = z[s + 2] = 255; } y.putImageData(im, 0, 0); return o;
  }
  function study(c0, photo) {
    var c = offTable(c0);
    var W = 210, H = Math.max(60, Math.min(420, Math.round(c.height / c.width * W))), e = document.createElement("canvas"); e.width = W; e.height = H; var x = e.getContext("2d", { willReadFrequently: true }); x.fillStyle = "#fff"; x.fillRect(0, 0, W, H); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, W, H);
    var p = x.getImageData(0, 0, W, H).data, n = W * H, i, y, q, bins = {}, paper = [255, 255, 255], best = 0;
    /* the paper itself: the light tone that comes most often. A photo is seldom quite white */
    for (i = 0; i < n; i++) { var r = p[i * 4], g = p[i * 4 + 1], b = p[i * 4 + 2]; if (r + g + b < 420) continue; var k = (r >> 4) + "," + (g >> 4) + "," + (b >> 4), o = bins[k] || (bins[k] = [0, 0, 0, 0]); o[0]++; o[1] += r; o[2] += g; o[3] += b; if (o[0] > best) { best = o[0]; paper = [o[1] / o[0], o[2] / o[0], o[3] / o[0]]; } }
    var on = new Uint8Array(n), at = function (x, y) { return on[y * W + x]; };
    for (i = 0; i < n; i++) { var dr = p[i * 4] - paper[0], dg = p[i * 4 + 1] - paper[1], db = p[i * 4 + 2] - paper[2]; 
      if (dr > -8 && dg > -8 && db > -8) continue; /* lighter than the paper is only light */
      if (!photo) { on[i] = dr * dr + dg * dg + db * db > 2300 ? 1 : 0; continue; }
      /* on a photo a shadow makes the paper darker, but not coloured. So a tone counts when it has a colour of its own, or is much darker */
      var pl = paper[0] + paper[1] + paper[2], ql = p[i * 4] + p[i * 4 + 1] + p[i * 4 + 2], z0 = pl / (ql || 1), e0 = p[i * 4] * z0 - paper[0], e1 = p[i * 4 + 1] * z0 - paper[1], e2 = p[i * 4 + 2] * z0 - paper[2]; on[i] = ql < pl * 0.58 || (ql < pl * 0.97 && e0 * e0 + e1 * e1 + e2 * e2 > 2300) ? 1 : 0; }
    /* how deep a colour reaches in from each edge. A narrow white margin before it, as printers leave it, does not count */
    function depth(len, wide, get) { var out = []; for (var a = 0; a < len; a++) { var s = 0, m = 0; while (s < 6 && !get(a, s)) s++; if (s < 6) { m = s; var miss = 0; while (m < wide && miss < 3) { if (get(a, m)) miss = 0; else miss++; m++; } m -= miss; } out.push(m - (s < 6 ? s : 0)); } return out; }
    function sort(l) { return l.slice().sort(function (a, b) { return a - b; }); } function part(l, f) { return l.filter(f).length / l.length; } function mid(l) { return sort(l)[Math.floor(l.length / 2)]; }
    var top = depth(W, Math.round(H * 0.3), function (a, s) { return at(a, s); }), bot = depth(W, Math.round(H * 0.2), function (a, s) { return at(a, H - 1 - s); }), left = depth(H, 40, function (a, s) { return at(s, a); }).slice(Math.round(H * 0.3), Math.round(H * 0.8)), right = depth(H, 40, function (a, s) { return at(W - 1 - s, a); }).slice(Math.round(H * 0.3), Math.round(H * 0.8));
    /* a photo taken a little askew: the slope is taken out before the depths are compared. Bands are as deep on the left as on the right, and over much of the width */
    function level(l) { var n = l.length, m = (n - 1) / 2, a = l.reduce(function (s, v) { return s + v; }, 0) / n, up = 0, un = 0; l.forEach(function (v, i) { up += (i - m) * (v - a); un += (i - m) * (i - m); }); var k = up / un; return Math.abs(k) < 0.03 ? l.map(function (v, i) { return v - k * (i - m); }) : l; }
    function band(l0) { var l = level(l0), n = l.length, a = mid(l.slice(0, 10)), b = mid(l.slice(n - 10)), t = Math.max(1.6, Math.max(a, b) * 0.2); return Math.min(a, b) >= 2.6 && Math.abs(a - b) <= t && part(l, function (v) { return Math.abs(v - (a + b) / 2) <= t; }) > 0.42 ? (a + b) / 2 : 0; }
    function kind(l) { var bd = band(l); if (bd) return ["strip", bd]; var full = part(l, function (v) { return v > 1; }), some = l.filter(function (v) { return v > 2; }), s = sort(some), lo = s[Math.floor(s.length * 0.08)] || 0, hi = s[Math.floor(s.length * 0.92)] || 0; return full > 0.9 ? hi - lo > Math.max(4, hi * 0.28) ? ["curve", hi] : hi < 3 ? ["", 0] : ["strip", mid(l)] : some.length > W * 0.1 && hi > 3 ? ["corner", hi] : ["", 0]; }
    var kt = kind(top), kb = kind(bot), side = part(left, function (v) { return v > 2; }) > 0.9 && mid(left) < 36 ? mid(left) : part(right, function (v) { return v > 2; }) > 0.9 && mid(right) < 36 ? mid(right) : 0;
    /* a thin line right around the page */
    var row = function (y) { var s = 0; for (var x = 0; x < W; x++) s += at(x, y); return s / W; }, colm = function (x) { var s = 0; for (var y = 0; y < H; y++) s += at(x, y); return s / H; }, hit = function (f, a, b, dir) { for (var z = a; z !== b; z += dir) if (f(z) > 0.74) return true; return false; };
    var line = !(kt[0] && kt[1] > 3.4) && !(side > 3) && hit(row, 0, 22, 1) && hit(row, H - 1, H - 23, -1) && hit(colm, 0, 22, 1) && hit(colm, W - 1, W - 23, -1);
    if (line) kt = kb = ["", 0];
    /* the logo: the tallest piece in the head that is no line and no single letter */
    var y0 = Math.round((kt[0] === "strip" && kt[1] < H * 0.09 ? kt[1] : line ? 14 : 0)) + 1, y1 = Math.round(H * 0.24), seen = new Uint8Array(n), tall = null, mass = 0, cx = 0;
    if (kt[0] === "strip" && kt[1] >= H * 0.09) { /* a deep head in colour: what stands on it is lighter or darker than the band */ y1 = Math.min(kt[1] - 1, y1); var bi = (Math.round(kt[1] / 2) * W + 2) * 4, bc = [p[bi], p[bi + 1], p[bi + 2]]; for (y = 1; y < y1; y++) for (q = 0; q < W; q++) { i = (y * W + q) * 4; on[y * W + q] = Math.abs(p[i] - bc[0]) + Math.abs(p[i + 1] - bc[1]) + Math.abs(p[i + 2] - bc[2]) > 90 ? 1 : 0; } y0 = 1; }
    else for (q = 0; q < W; q++) for (y = 0; y < Math.min(H, top[q] + 7) && top[q] > 2; y++) on[y * W + q] = 0;
    if (side) for (y = 0; y < y1; y++) for (q = 0; q < side + 6; q++) on[y * W + q] = on[y * W + W - 1 - q] = 0;
    if (line) for (y = 0; y < y1; y++) for (q = 0; q < 16; q++) on[y * W + q] = on[y * W + W - 1 - q] = 0;
    /* everything in the head stands around the middle */
    var rows = 0, even = 0; for (y = y0; y < Math.min(y1, H * 0.15); y++) { var f = -1, z9 = -1; for (q = 6; q < W - 6; q++) if (on[y * W + q]) { if (f < 0) f = q; z9 = q; } if (f >= 0 && z9 - f > 8 && z9 - f < W * 0.86) { rows++; if (Math.abs((f + z9) / 2 / W - 0.5) < 0.045) even++; } }
    for (y = y0; y < y1; y++) for (q = 6; q < W - 6; q++) {
      var s0 = y * W + q; if (!on[s0]) continue; mass++; cx += q; if (seen[s0]) continue; var st = [s0], a = { x0: q, x1: q, y0: y, y1: y, n: 0 }; seen[s0] = 1;
      while (st.length) { var z = st.pop(), zx = z % W, zy = (z / W) | 0; a.n++; if (zx < a.x0) a.x0 = zx; if (zx > a.x1) a.x1 = zx; if (zy < a.y0) a.y0 = zy; if (zy > a.y1) a.y1 = zy; for (var dy = -1; dy <= 1; dy++) for (var dx = -2; dx <= 2; dx++) { var nx = zx + dx, ny = zy + dy, t = ny * W + nx; if (nx > 4 && nx < W - 5 && ny >= y0 && ny < y1 && on[t] && !seen[t]) { seen[t] = 1; st.push(t); } } }
      var aw = a.x1 - a.x0 + 1, ah = a.y1 - a.y0 + 1; if (ah > 11 && aw < W * 0.6 && aw / ah < 4.5 && (!tall || a.n * ah > tall.n * (tall.y1 - tall.y0 + 1))) tall = a;
    }
    var m = tall ? (tall.x0 + tall.x1) / 2 / W : mass ? cx / mass / W : 0.3, head = rows > 5 && even > rows * 0.7 ? "center" : tall ? (m < 0.37 ? "left" : m > 0.63 ? "right" : "center") : Math.abs(m - 0.5) < 0.07 ? "center" : "left";
    /* the colours: of the head, the foot and the edges, by hue */
    var hue = {}, dark = 0, inked = 0, sum = 0; for (y = 0; y < H; y++) for (q = 0; q < W; q++) {
      if (y > H * 0.28 && y < H * 0.85 && !(side && (q < side || q > W - side))) continue; i = (y * W + q) * 4; var R = p[i], G = p[i + 1], B = p[i + 2], mx = Math.max(R, G, B), mn = Math.min(R, G, B), ch = mx - mn; if (Math.abs(R - paper[0]) + Math.abs(G - paper[1]) + Math.abs(B - paper[2]) < 80) continue; inked++;
      if (ch < 42 || ch / (mx || 1) < 0.24) { if (mx < 90) dark++; continue; } var hh = mx === R ? ((G - B) / ch + 6) % 6 : mx === G ? (B - R) / ch + 2 : (R - G) / ch + 4, key = Math.round(hh * 3) % 18, l = hue[key] || (hue[key] = { k: key, n: 0, c: [0, 0, 0] }), wt = ch / 255; l.n += wt; sum += wt; l.c[0] += R * wt; l.c[1] += G * wt; l.c[2] += B * wt;
    }
    var L = Object.keys(hue).map(function (k) { return hue[k]; }).sort(function (a, b) { return b.n - a.n; }), far = function (a, b) { var d = Math.abs(a.k - b.k); return Math.min(d, 18 - d); }, c1 = L[0], c2 = c1 && L.filter(function (l) { return far(l, c1) > 1 && l.n > c1.n * 0.12; })[0], av = function (l) { return l.c.map(function (v) { return v / l.n; }); };
    var one = c1 && sum > n * 0.0009 ? av(c1) : null, two = one && c2 ? av(c2) : null, k9 = kt[0] || (side ? "side" : kb[0]) || "none"; if (side && kt[0] !== "strip" && kt[0] !== "curve") k9 = "side";
    return { colours: [one, two], dark: dark > inked * 0.2, deco: k9, top: kt[1] || kb[1] || 0, bot: kb[1] || 0, deep: kt[0] === "strip" && kt[1] > H * 0.09, head: head, line: line, serif: null };
  }

  /* ---------- 3. PDF AND WORD ---------- */
  async function canvasOf(file) { var im = null; try { im = await createImageBitmap(file, { imageOrientation: "from-image" }); } catch (e) { im = await K.loadPic(file); } var k = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k)); var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); return c; }
  async function pdfOf(file) {
    var doc = await (await K.pdfReader()).getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false, standardFontDataUrl: new URL("./pdfjs/fonts/", document.baseURI).href }).promise, g = await doc.getPage(1), v = g.getViewport({ scale: 1 }), V = g.getViewport({ scale: 700 / v.width }), c = document.createElement("canvas"); c.width = Math.round(V.width); c.height = Math.round(V.height);
    await g.render({ canvas: c, viewport: V }).promise; var out = study(c), f = {}, t = await g.getTextContent(); t.items.forEach(function (i) { var s = (t.styles[i.fontName] || {}).fontFamily || ""; f[s] = (f[s] || 0) + String(i.str || "").length; }); var l = Object.keys(f).sort(function (a, b) { return f[b] - f[a]; })[0]; if (l) out.serif = /^serif|times|georgia|garamond|roman/i.test(l); return out;
  }
  /* a Word file is not drawn here. Its head and foot say which colours, pictures and sides they use */
  async function wordOf(file) {
    var z = await K.unzip(await file.arrayBuffer()); if (!z.has("word/document.xml")) throw new Error("none"); var names = ["document"], i; for (i = 1; i < 7; i++) names.push("header" + i, "footer" + i);
    var xml = "", head = "", pics = []; for (i = 0; i < names.length; i++) { var p = "word/" + names[i] + ".xml"; if (!z.has(p)) continue; var t = await z.text(p); if (/^header/.test(names[i])) head += t; xml += names[i] === "document" ? t.slice(0, 6e4) : t + t; var r = "word/_rels/" + names[i] + ".xml.rels"; if (z.has(r)) ((await z.text(r)).match(/media\/[^"]+\.(png|jpe?g)/gi) || []).forEach(function (m) { if (pics.indexOf(m) < 0) pics.push(m); }); }
    var by = {}, m, re = /(?:w:color w:val|w:fill|srgbClr val|w:color)="([0-9A-Fa-f]{6})"/g; while ((m = re.exec(xml))) { var c = rgb("#" + m[1]), s = Math.max.apply(0, c) - Math.min.apply(0, c); if (s > 42) by[m[1].toLowerCase()] = (by[m[1].toLowerCase()] || 0) + 1; }
    var L = Object.keys(by).sort(function (a, b) { return by[b] - by[a]; }).map(function (x) { return rgb("#" + x); }), pic = null; for (i = 0; i < pics.length && !pic; i++) if (z.has("word/" + pics[i])) { try { pic = study(await canvasOf(new Blob([await z.bytes("word/" + pics[i])]))); } catch (e) {} }
    var top = head || xml.slice(0, 12000), side = (/<w:jc w:val="(center|right|end)"/.exec(top) || [])[1]; if (pic && pic.colours[0]) L = L.concat(pic.colours.filter(Boolean));
    return { colours: [L[0] || null, L[1] || null], dark: false, deco: /<w:shd [^>]*w:fill="(?!auto|FFFFFF)[0-9A-Fa-f]{6}"/.test(top) ? "strip" : "none", top: 7, bot: 4, deep: false, head: side === "center" ? "center" : side ? "right" : "left", line: /<w:pgBorders/.test(xml), serif: /w:ascii="(Times|Georgia|Garamond|Cambria|Book Antiqua)/i.test(xml) };
  }
  K.studyPaper = async function (file) {
    var n = file.name || "", t = file.type || "";
    if (/\.pdf$/i.test(n) || t === "application/pdf") return pdfOf(file); if (/\.docx$/i.test(n) || /wordprocessingml/.test(t)) return wordOf(file);
    if (/\.(hei[cf]|doc|odt|rtf|xlsx?|csv|txt)$/i.test(n) || (t && !/^image\//.test(t))) throw new Error("kind"); return study(await canvasOf(file), /jpe?g$/i.test(t || n));
  };

  /* ---------- 4. THREE DESIGNS ---------- */
  K.threeDesigns = function (f) {
    var a = f.colours[0], b = f.colours[1], plain = !a;
    /* the name of the company is printed in the first colour, so it must be dark enough on white. A light one becomes the second colour */
    if (a && b && onWhite(a) < 2.6 && onWhite(b) > onWhite(a)) { var s = a; a = b; b = s; } if (a) { var i = 0; while (onWhite(a) < 3.4 && i++ < 30) a = a.map(function (x) { return x * 0.94; }); } else a = [34, 34, 34];
    b = b || (plain ? [150, 150, 154] : f.dark ? [34, 34, 34] : a.map(function (x) { return x + (255 - x) * 0.55; }));
    var c = hex(a), c2 = hex(b), font = f.serif === null ? undefined : f.serif ? "serif" : "sans", mk = function (name, why, o) { var d = Object.assign({ color: c, head: f.head }, o); if (font) d.font = font; return { name: name, why: why, d: d }; }, sz = function (k, t, u) { return { k: k, c2: c2, top: Math.round(t * 10) / 10, bot: Math.round(u * 10) / 10 }; };
    var t = Math.max(3.5, Math.min(10, f.top || 6)), u = Math.max(2.5, Math.min(5.5, f.bot || 3.5)), near = f.deco === "none" ? { k: "none", c2: c2, top: 6, bot: 3.5 } : sz(f.deco, t, u);
    return [mk("Closest to yours", "Its colours, shapes and sides", { band: f.deep ? "color" : f.dark ? "dark" : "light", line: !!f.line, deco: near }), mk("Quiet", "Your colour, much white", { band: "light", line: false, deco: { k: f.deco === "side" ? "none" : "side", c2: c2, top: 6, bot: 3.5 } }), mk("Strong", "Your colours, large", { band: "color", line: false, deco: sz(f.deco === "curve" ? "strip" : "curve", 10, 5.5) })];
  };

  /* ---------- 5. THE PAGE ---------- */
  function tell(f) { var k = { strip: "bands at the edges", corner: "shapes in the corners", curve: "a wave", side: "a band at the side", none: "no shapes" }[f.deco]; return [f.colours[0] ? null : "no colour", k, "logo " + { left: "on the left", right: "on the right", center: "in the middle" }[f.head], f.line ? "a line around the page" : null, f.serif === null ? null : f.serif ? "classic letters" : "plain letters"].filter(Boolean).join(", "); }
  var last = null;
  /* set(design): puts one of the three into the form. now(): the design as it stands */
  K.letterheadBox = function (now, set) {
    var el = h("div", { class: "lh14" }), pick = h("input", { type: "file", class: "hide", id: "lh-file", accept: "image/*,.pdf,.docx,application/pdf", "aria-label": "Choose a letterhead" }), out = h("div", { class: "lh3" }), run = 0;
    async function pic(x, holder) { try { var bytes = K.samplePdf(Object.assign({}, now(), x.d)), doc = await (await K.pdfReader()).getDocument({ data: new Uint8Array(bytes), isEvalSupported: false }).promise, g = await doc.getPage(1), v = g.getViewport({ scale: 1 }), V = g.getViewport({ scale: 520 / v.width }), c = document.createElement("canvas"); c.width = Math.round(V.width); c.height = Math.round(V.height); await g.render({ canvas: c, viewport: V }).promise; holder.replaceChildren(c); } catch (e) { holder.textContent = "No picture"; } }
    function show() {
      if (!last) return fill(out); var f = last.f, me = ++run;
      fill(out, h("p", { class: "note lh-t" }, h("b", null, "Found: "), f.colours.filter(Boolean).map(function (c) { return h("i", { class: "dot14", style: "background:" + hex(c) }); }), tell(f) + "."), h("div", { class: "lh-c" }, last.l.map(function (x, n) { var hold = h("i", null, "\u2026"), b = h("button", { type: "button", "aria-pressed": String(last.on === n), onclick: function () { last.on = n; set(Object.assign({}, x.d)); out.querySelectorAll(".lh-c button").forEach(function (y, i) { y.setAttribute("aria-pressed", String(i === n)); }); } }, hold, h("b", null, n + 1 + ". ", h("span", null, x.name)), h("small", null, x.why)); setTimeout(function () { if (me === run) pic(x, hold); }, 30 + n * 60); return b; })), h("p", { class: "note" }, "Pick one. You can still change everything below. It counts for your papers when you press Save the design."));
    }
    pick.addEventListener("change", async function () {
      var f = pick.files[0]; pick.value = ""; if (!f) return; fill(out, h("p", { class: "note" }, "Looking at the design"));
      try { var r = await K.studyPaper(f); last = { f: r, l: K.threeDesigns(r), on: -1 }; show(); } catch (e) { last = null; fill(out, h("p", { class: "note bad14" }, e && e.message === "kind" ? "This kind of file can not be read. Take a PDF, a Word file (docx) or a picture (JPG or PNG)." : "This file could not be opened. Take a PDF, a Word file (docx) or a clear picture.")); }
    });
    fill(el, h("h4", null, "Your own letterhead"), h("p", { class: "note" }, "Upload a letterhead, or any paper you like. Only its design is taken: colours, shapes, sides and letters. Its words and numbers are not read, and the file is not saved."), h("div", { class: "actions" }, btn("Upload a letterhead", "upload", function () { pick.click(); }, "small primary"), pick), out);
    show(); return el;
  };
});

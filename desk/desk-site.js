/* ==========================================================
   DESK, ON THE SITE, new in version 1.10
   Photos of items, the store and visits, the customer's signature, and one card for each extinguisher or machine

   PARTS
   1  Where the photos are kept: on this device first, then in the folder Photos in Google Drive
   2  The box with photos in a form
   3  The signature on the screen
   4  One card for each extinguisher or machine
   5  What the visit form and the service report take from here

   A photo is made smaller before it is saved. Without a signal it waits on the device and goes to Drive later.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, fld = K.fld, inp = K.inp, sel = K.sel, area = K.area, num = K.num, fmtDate = K.fmtDate, toast = K.toast, fill = K.fill, pill = K.pill, Y = window.JF_SYNC, T = K.T9;
  function today() { return K.iso(K.today()); }

  /* ---------- 1. KEEPING THE PHOTOS ---------- */
  T.by.photo = { id: "photo", name: "Photos", one: "Photo", icon: "camera", hint: "", f: [["name", "File", "text"], ["text", "What it shows", "text"]], title: function (r) { return r.text || r.name; }, group: "Service", noEdit: true };
  var mem = {}, urls = {}, pics = {}, tried = {}, store = null;
  /* a small store of the browser itself. The guest login keeps photos only as long as the page is open */
  function box() {
    if (Y.guest || !window.indexedDB) return Promise.reject(new Error("no store"));
    return store || (store = new Promise(function (ok, no) { var q = indexedDB.open("jfphotos", 1); q.onupgradeneeded = function () { q.result.createObjectStore("p"); }; q.onsuccess = function () { ok(q.result); }; q.onerror = function () { store = null; no(q.error); }; }));
  }
  function deal(mode, run) { return box().then(function (d) { return new Promise(function (ok, no) { var r = run(d.transaction("p", mode).objectStore("p")); r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; }); }); }
  async function blobOf(p) {
    if (mem[p.id]) return mem[p.id]; var b = null; try { b = await deal("readonly", function (s) { return s.get(p.id); }); } catch (e) {}
    if (!b && p.file && Y.state().drive) { b = await Y.getFile(p.file); deal("readwrite", function (s) { return s.put(b, p.id); }).catch(function () {}); }
    if (b) mem[p.id] = b; return b || null;
  }
  K.photoBlob = blobOf; K.photoUrl = urlOf;
  K.photoKeep = async function (id, b) { mem[id] = b; delete urls[id]; delete pics[id]; try { await deal("readwrite", function (s) { return s.put(b, id); }); } catch (e) {} setTimeout(flush, 500); };
  async function urlOf(p) { if (urls[p.id]) return urls[p.id]; var b = await blobOf(p); return b ? (urls[p.id] = URL.createObjectURL(b)) : ""; }
  /* a picture of at most 1400 points on its longer side, as JPG */
  async function small(file) {
    var im = null; try { im = await createImageBitmap(file, { imageOrientation: "from-image" }); } catch (e) { im = await K.loadPic(file); }
    var k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
    return new Promise(function (ok, no) { c.toBlob(function (b) { if (b) ok(b); else no(new Error("no picture")); }, "image/jpeg", 0.74); });
  }
  K.photosOf = function (path) { return T.rows("photo").filter(function (p) { return p.of === path; }).sort(function (a, b) { return a.created < b.created ? -1 : 1; }); };
  /* what waits on this device goes to Drive as soon as there is a signal */
  var busy = false;
  async function flush() {
    if (busy || Y.guest || !Y.state().drive) return; busy = true;
    try {
      var L = T.rows("photo").filter(function (p) { return !p.file; });
      for (var i = 0; i < L.length; i++) { var p = L[i], b = await blobOf(p); if (!b) continue; var id = await Y.putPhoto("photo/" + p.id, p.name, b), now = K.byId(S.work, p.id); if (id && now) await K.db.batch([{ path: "work/" + p.id, d: K.bare(now, { file: id }) }]); }
    } catch (e) {} finally { busy = false; }
  }
  setInterval(flush, 45000); window.addEventListener("online", function () { setTimeout(flush, 4000); });
  /* for the PDF: the pictures have to be in the memory before the paper is made. True when they are, else then() follows */
  K.photosReady = function (path, then) {
    var L = K.photosOf(path).filter(function (p) { return !pics[p.id] && !tried[p.id]; }); if (!L.length) return true;
    toast("Getting the photos"); Promise.all(L.map(async function (p) { tried[p.id] = 1; setTimeout(function () { delete tried[p.id]; }, 60000); try { var b = await blobOf(p); if (b) pics[p.id] = await picOf(b); } catch (e) {} })).then(function () { if (then) then(); }); return false;
  };
  /* a PDF becomes one picture for each page, ten at the most */
  async function pages(l) {
    var out = []; for (var i = 0; i < l.length; i++) { if (!/pdf$/i.test(l[i].type || l[i].name)) { out.push(l[i]); continue; }
      try { var lib = await K.pdfReader(), doc = await lib.getDocument({ data: new Uint8Array(await l[i].arrayBuffer()), isEvalSupported: false, standardFontDataUrl: new URL("./pdfjs/fonts/", document.baseURI).href }).promise; if (doc.numPages > 10) toast("The first 10 of " + doc.numPages + " pages are kept");
        for (var n = 1; n <= Math.min(10, doc.numPages); n++) { var g = await doc.getPage(n), v = g.getViewport({ scale: 1 }), V = g.getViewport({ scale: 1400 / v.width }), c = h("canvas"); c.width = Math.round(V.width); c.height = Math.round(V.height); await g.render({ canvas: c, viewport: V }).promise; out.push(new File([await new Promise(function (ok) { c.toBlob(ok, "image/jpeg", 0.88); })], l[i].name + " " + n + ".jpg", { type: "image/jpeg" })); }
      } catch (e) { toast("This PDF could not be opened", true); } } return out;
  }
  function picOf(b) { return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { var i = new Image(); i.onload = function () { ok({ t: r.result, r: i.width / i.height }); }; i.onerror = no; i.src = r.result; }; r.onerror = no; r.readAsDataURL(b); }); }
  function mine(p) { return String(p.by).toLowerCase() === String(Y.me()).toLowerCase(); }

  /* ---------- 2. THE BOX WITH PHOTOS ----------
     path: the record they belong to, such as items/abc. o.when: with Before and After. o.hold: a new record that is not saved yet, the photos wait until keep(id) */
  K.photos = function (path, o) {
    o = o || {}; var held = [], el = h("section", { class: "photos10" }), late = 0;
    function rows() { return held.length || !path ? held : K.photosOf(path); }
    async function add(files, when) {
      for (var i = 0; i < files.length; i++) {
        try {
          var b = await small(files[i]), id = K.newId("work"), n = (o.name ? o.name() : "Photo") + (when ? " " + when.toLowerCase() : "") + " " + K.dmy(today()) + " " + id.slice(0, 4) + ".jpg", p = { tool: "photo", of: path || "", when: when || "", text: "", name: K.safeName(n.replace(/\.jpg$/, "")) + ".jpg", by: Y.me(), created: K.stamp(), kb: Math.round(b.size / 1024) };
          mem[id] = b; pics[id] = await picOf(b); try { await deal("readwrite", function (s) { return s.put(b, id); }); } catch (e) { if (!Y.guest && !Y.state().drive) toast("This device can not keep photos. Stay online until they are saved.", true); }
          if (!path) { held.push(Object.assign({ id: id }, p)); K.markDirty(); } else if (!(await K.write(function () { return K.db.batch([{ path: "work/" + id, d: p }]); }))) return;
        } catch (e) { toast("This picture could not be opened. Try a JPG or PNG.", true); }
      }
      draw(); setTimeout(flush, 600);
    }
    function pick(when, cam) { var p = h("input", { type: "file", accept: o.files && !cam ? "image/*,application/pdf" : "image/*", class: "hide", multiple: !cam, "aria-label": "Choose photos" }); if (cam) p.setAttribute("capture", "environment"); p.addEventListener("change", async function () { var l = [].slice.call(p.files); p.remove(); if (o.files) l = await pages(l); if (l.length) add(l, when); }); document.body.append(p); p.click(); }
    function save(p, x) { Object.assign(p, x); if (path) return K.write(function () { return K.db.batch([{ path: "work/" + p.id, d: K.bare(K.byId(S.work, p.id) || p, x) }]); }); }
    function card(p) {
      var im = h("img", { alt: p.text || "Photo", loading: "lazy" }), t = inp("ph-" + p.id, "text", p.text || "", { placeholder: "What it shows", "aria-label": "What the photo shows", "data-free": path ? "1" : null, maxlength: "120" }), b = h("button", { type: "button", class: "ph10", "aria-label": "Open the photo", "data-free": "1", onclick: function () { see(p); } }, im);
      urlOf(p).then(function (u) { if (u) im.src = u; else b.replaceChildren(ic("image"), h("small", null, p.file ? "Shows when you are online" : "Still on the phone of " + K.nameOf(p.by))); }, function () { b.replaceChildren(ic("image"), h("small", null, "Not loaded")); });
      t.disabled = !(mine(p) || K.isAdmin()); t.addEventListener("change", function () { save(p, { text: t.value.trim() }); });
      return h("figure", null, b, h("figcaption", null, t, h("small", null, K.nameOf(p.by) + ", " + K.when9(p.created) + (!p.file && !Y.guest && path ? ", waits for a signal" : ""))));
    }
    function see(p) {
      var im = h("img", { alt: p.text || "Photo" }); urlOf(p).then(function (u) { im.src = u; });
      K.over(K.openSheet(p.text || "Photo", h("div", { class: "stack" }, h("div", { class: "readpic" }, im), h("p", { class: "note" }, "Added by " + K.nameOf(p.by) + ", " + K.when9(p.created) + "."), o.when && (mine(p) || K.isAdmin()) ? K.seg([["Before", "Before"], ["After", "After"], ["", "Neither"]], p.when || "", function (v) { save(p, { when: v }); draw(); }, "When it was taken") : null), { guard: false, wide: true, foot: [btn("Download", "download", async function () { var b = await blobOf(p); if (b) K.dl.save({ filename: p.name, data: b }); }, "grow"),
        K.isAdmin() || !path ? K.delBtn(async function () { if (!path) { held.splice(held.indexOf(p), 1); K.closeSheet(); return; } if (await K.write(function () { return K.db.batch([{ path: "work/" + p.id, x: true }]); }, "Photo removed")) K.closeSheet(); }, "Remove") : null] }), draw);
    }
    function adder(when, label) { return h("div", { class: "actions" }, K.PHONE ? btn(label, "camera", function () { pick(when, true); }, "small") : null, btn(K.PHONE ? "From the phone" : label, "image", function () { pick(when, false); }, "small")); }
    function draw() {
      var L = rows(), g = o.when ? [["Before", "Before"], ["After", "After"], ["", "Other photos"]].filter(function (x) { return x[0] || L.some(function (p) { return !p.when; }); }) : [[null, ""]];
      fill(el, h("h4", null, o.title || "Photos"), h("div", { class: o.when ? "two10" : "" }, g.map(function (x) { var l = L.filter(function (p) { return x[0] === null || (p.when || "") === x[0]; }); return h("div", { class: "stack" }, x[1] ? h("b", null, x[1]) : null, l.length ? h("div", { class: "grid10" }, l.map(card)) : null, x[0] === "" ? null : adder(x[0] || "", x[0] ? "Add " + x[0].toLowerCase() : "Add a photo")); })), K.isAdmin() || !path ? null : h("p", { class: "note" }, "Everybody can add photos. Only an admin removes them."));
    }
    draw();
    return { el: el, draw: draw, list: rows, ops: function (to) { return held.map(function (p) { return { path: "work/" + p.id, d: K.bare(p, { of: to }) }; }); }, done: function (to) { held = []; path = to; setTimeout(flush, 600); } };
  };
  K.photoBox = function (path, o) { return K.photos(path, o).el; };
  /* photos of the store, and of the counts with their day */
  K.storePhotos = function () {
    var days = {}; T.rows("photo").forEach(function (p) { var m = /^count\/(.+)$/.exec(p.of); if (m) days[m[1]] = 1; });
    K.openSheet("Photos of the store", h("div", { class: "stack" }, K.photoBox("place/store", { title: "The store", name: function () { return "Store"; } }), Object.keys(days).sort().reverse().slice(0, 12).map(function (d) { return K.photoBox("count/" + d, { title: "Count of " + fmtDate(d), name: function () { return "Stock count"; } }); })), { guard: false, wide: true });
  };

  /* ---------- 3. THE SIGNATURE ---------- */
  /* a page to sign on with a finger, a pen or the mouse. then(picture, ratio) */
  function pad(name, then) {
    var c = h("canvas", { class: "pad10", "aria-label": "Sign here" }), x = null, on = false, last = null, any = 0, box = [1e9, 1e9, 0, 0];
    function size() { var r = c.getBoundingClientRect(), k = Math.min(3, Math.max(2, window.devicePixelRatio || 1)); c.width = Math.round(r.width * k); c.height = Math.round(r.height * k); x = c.getContext("2d"); x.lineCap = x.lineJoin = "round"; x.strokeStyle = x.fillStyle = "#12235a"; x.k = k; any = 0; box = [1e9, 1e9, 0, 0]; }
    function at(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * x.k, (e.clientY - r.top) * x.k, e.pressure || 0.5]; }
    function mark(p) { box = [Math.min(box[0], p[0]), Math.min(box[1], p[1]), Math.max(box[2], p[0]), Math.max(box[3], p[1])]; }
    c.addEventListener("pointerdown", function (e) { e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (y) {} on = true; last = at(e); mark(last); x.beginPath(); x.arc(last[0], last[1], 1.3 * x.k, 0, 7); x.fill(); });
    c.addEventListener("pointermove", function (e) { if (!on) return; (e.getCoalescedEvents ? e.getCoalescedEvents().concat(e) : [e]).forEach(function (q) { var p = at(q), d = Math.hypot(p[0] - last[0], p[1] - last[1]); if (d < 1) return; x.lineWidth = (1.7 + 1.3 * p[2]) * x.k; x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(p[0], p[1]); x.stroke(); any += d; last = p; mark(p); }); });
    ["pointerup", "pointercancel"].forEach(function (n) { c.addEventListener(n, function () { on = false; }); }); c.addEventListener("touchmove", function (e) { e.preventDefault(); }, { passive: false });
    K.openSheet("Signature of " + name, h("div", { class: "stack" }, h("p", { class: "note" }, "Please sign with a finger inside the box."), h("div", { class: "padbox10" }, c, h("i"))), { guard: false, wide: true, foot: [btn("Start again", "rotate-ccw", function () { size(); }, "grow"), btn("Done", "check", function () {
      if (any < 40 * x.k) { toast("Please sign first", true); return; } var g = 8 * x.k, a = Math.max(0, box[0] - g), b = Math.max(0, box[1] - g), w = Math.min(c.width, box[2] + g) - a, q = Math.min(c.height, box[3] + g) - b, o = document.createElement("canvas"), s = Math.min(1, 460 / w, 200 / q); o.width = Math.round(w * s); o.height = Math.round(q * s); o.getContext("2d").drawImage(c, a, b, w, q, 0, 0, o.width, o.height); var p = o.toDataURL("image/png"); K.closeSheet(); then(p, w / q);
    }, "primary grow")] });
    setTimeout(size, 60); setTimeout(function () { if (!any) size(); }, 420);
  }
  /* what the customer has signed: when one of these changes, the signature no longer fits */
  function signMark(v) { var t = JSON.stringify([v.custName || "", v.date || "", v.kind || "", v.found || "", v.work || "", (v.items || []).map(function (i) { return [i.desc, num(i.qty)]; }), (v.units || []).map(function (u) { return [u.id, u.r]; })]), a = 5381; for (var i = 0; i < t.length; i++) a = ((a * 33) ^ t.charCodeAt(i)) >>> 0; return a.toString(36); }
  K.signOf = function (v) { return v.sign10 && v.sign10.pic && v.sign10.fp === signMark(v) ? v.sign10 : null; };
  K.signWords = function (g) { var d = new Date(g.at); return "Signed by " + g.name + ", " + K.dmy(K.iso(d)) + " " + d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }).toUpperCase(); };

  /* ---------- 4. ONE CARD FOR EACH EXTINGUISHER OR MACHINE ---------- */
  var KINDS = ["Fire extinguisher", "Hose reel or hydrant", "Alarm or detector", "Pump", "Lift", "AC unit", "Machine", "Vehicle", "Other"];
  function U() { return T.rows("units"); }
  function visitsOf(u) { return S.visits.filter(function (v) { return v.status === "Done" && (v.units || []).some(function (x) { return x.id === u.id; }); }).sort(K.byDate); }
  /* the last day something was done to it, on the card itself or on a visit */
  function lastDay(u, what) { var d = (what === "Refilled" ? u.refilled : u.tested) || ""; (u.log || []).forEach(function (l) { if (l.what === what && l.date > d) d = l.date; }); visitsOf(u).forEach(function (v) { if (v.date > d && v.units.some(function (x) { return x.id === u.id && (x.r === what || (what === "Tested" && x.r === "Refilled and tested") || (what === "Refilled" && x.r === "Refilled and tested")); })) d = v.date; }); return d; }
  function next(u, what) { var m = num(what === "Refilled" ? u.refillM : u.testM), d = lastDay(u, what) || u.date; return m && d ? K.iso(K.addMonths(K.parse(d), m)) : ""; }
  function soon(u) { if (u.out === "Yes") return ""; return [next(u, "Refilled"), next(u, "Tested"), u.end || ""].filter(Boolean).sort()[0] || ""; }
  K.unitNext = next;
  function addLog(u, what) { return T.save(Object.assign({}, u, { log: (u.log || []).concat({ date: today(), what: what, by: Y.me() }) }), [], (u.number || u.name) + ": " + what.toLowerCase() + " today"); }
  K.unitCode = function (u) { return "https://" + String(K.biz().web || "").replace(/^https?:\/\//, "").replace(/\/+$/, "") + "/desk#u-" + u.id; };
  T.by.units && Object.assign(T.by.units, {
    title: function (r) { return (r.number ? r.number + ", " : "") + r.name; },
    sub: function (r) { return [r.custName, r.place, soon(r) ? "next " + fmtDate(soon(r)) : ""].filter(Boolean).join(", "); },
    stage: function (r) { if (r.out === "Yes") return "Taken out"; var d = soon(r), n = d ? T.until(d) : 999; return n < 0 ? "Late" : n <= 30 ? "Due soon" : "In order"; }, filters: ["Late", "Due soon", "In order", "Taken out"],
    check: function (r) { return r.number && U().some(function (x) { return x.id !== r.id && K.custKey(x.number) === K.custKey(r.number) && K.custKey(x.custName) === K.custKey(r.custName); }) ? "This customer already has a unit with the number " + r.number : ""; },
    acts: function (r) { return r.out === "Yes" ? [] : [["refill", "Refilled today", "refresh-cw"], ["test", "Tested today", "shield-check"]]; }, run: { refill: function (r) { return addLog(r, "Refilled"); }, test: function (r) { return addLog(r, "Tested"); } },
    heads: [["Add several", "copy", function () { several(); }], ["Print codes", "printer", function () { K.labelSheet("units"); }], ["Scan", "scan-barcode", function () { K.scanAny(); }]],
    see: function (r) { return [["Next refill", next(r, "Refilled")], ["Next test", next(r, "Tested")], ["End of life", r.end || ""]].filter(function (x) { return x[1]; }).map(function (x) { return [x[0], fmtDate(x[1])]; }); },
    below: function (r) {
      var L = visitsOf(r).map(function (v) { var x = v.units.filter(function (y) { return y.id === r.id; })[0]; return { d: v.date, t: x.r + (x.n ? ", " + x.n : ""), s: "Visit " + (v.no || "") + (v.tech ? ", " + v.tech : ""), go: function () { K.visitSheet(v); } }; }).concat((r.log || []).map(function (l) { return { d: l.date, t: l.what, s: K.nameOf(l.by) }; }));
      if (r.refilled) L.push({ d: r.refilled, t: "Refilled", s: "Written on the card" }); if (r.tested) L.push({ d: r.tested, t: "Tested", s: "Written on the card" }); if (r.date) L.push({ d: r.date, t: "Installed", s: "" }); L.sort(function (a, b) { return a.d < b.d ? 1 : -1; });
      return [h("h4", null, "History"), L.length ? h("ul", { class: "flist" }, L.slice(0, 40).map(function (x) { return x.go ? K.lineBtn("hard-hat", x.t, fmtDate(x.d) + ", " + x.s, null, x.go) : h("li", { class: "plain" }, ic("history"), h("span", { class: "grow" }, h("b", null, x.t), h("small", null, [fmtDate(x.d), x.s].filter(Boolean).join(", ")))); })) : h("p", { class: "note" }, "Nothing is written down yet."), K.photoBox("work/" + r.id, { name: function () { return r.number || r.name; } }), h("h4", null, "The code on the unit"), h("div", { class: "try10" }, h("div", { class: "upi10" }, K.qrSvg(K.unitCode(r))), h("div", { class: "stack" }, h("p", { class: "note" }, "Scan it with a phone and this card opens, after the login."), h("div", null, btn("Print the label", "printer", function () { K.labelSheet("units", [r.id]); }, "small"))))];
    }
  });
  /* twenty extinguishers at one place in one go */
  function several() {
    var f = { name: inp("um-name", "text", "", { placeholder: "For example: ABC powder, 6 kg" }), kind: sel(KINDS, KINDS[0], "um-kind"), cust: inp("um-cust", "text", "", { autocomplete: "off" }), place: inp("um-place", "text", "", { placeholder: "For example: Ground floor" }), n: inp("um-n", "number", "10", { min: "1", max: "300", inputmode: "numeric" }), first: inp("um-first", "text", "FE-001"), date: inp("um-date", "date", ""), refilled: inp("um-ref", "date", today()), rm: inp("um-rm", "number", "12", { min: "0", inputmode: "numeric" }), tested: inp("um-test", "date", ""), tm: inp("um-tm", "number", "36", { min: "0", inputmode: "numeric" }) }, C = null;
    var who = K.combo(f.cust, { name: "Choose a saved customer", type: true, rows: function (all, s) { s = K.custKey(s); return K.everyCustomer().filter(function (c) { return all || K.custKey(c.name).indexOf(s) >= 0; }).slice(0, all ? 200 : 8).map(function (c) { return [c.name, c.phone || "", c.name]; }); }, pick: function (v) { f.cust.value = v; C = K.everyCustomer().filter(function (c) { return c.name === v; })[0]; } });
    K.openSheet("Add several units", h("div", { class: "stack" }, h("p", { class: "note" }, "They get the same details and numbers that go on from the first one. Change single ones afterwards."), fld("What they are", f.name), h("div", { class: "grid2" }, fld("Kind", f.kind), fld("How many", f.n)), fld("Customer", who), h("div", { class: "grid2" }, fld("Where they stand", f.place), fld("First number", f.first)), h("div", { class: "grid2" }, fld("Last refill", f.refilled), fld("Refill every (months)", f.rm), fld("Last pressure test", f.tested), fld("Test every (months)", f.tm))), { foot: [btn("Add them", "plus", async function () {
      var n = Math.round(num(f.n.value)), m = /^(.*?)(\d+)$/.exec(f.first.value.trim()), ops = [], cu = f.cust.value.trim(); if (!f.name.value.trim()) { toast("Type what they are", true); f.name.focus(); return; } if (!cu) { toast("Add the customer", true); f.cust.focus(); return; } if (n < 1 || n > 300) { toast("Between 1 and 300 at a time", true); return; } if (!m) { toast("The first number has to end with a figure, such as FE-001", true); f.first.focus(); return; }
      var used = {}; U().forEach(function (u) { if (K.custKey(u.custName) === K.custKey(cu)) used[K.custKey(u.number)] = 1; }); for (var i = 0, no = +m[2]; i < n; no++) { var t = m[1] + String(no).padStart(m[2].length, "0"); if (used[K.custKey(t)]) continue; i++; ops.push({ path: "work/" + K.newId("work"), d: { tool: "units", name: f.name.value.trim(), kind: f.kind.value, number: t, custName: cu, custPhone: (C && C.phone) || "", custAddress: (C && C.address) || "", custGstin: (C && C.gstin) || "", custEmail: (C && C.email) || "", place: f.place.value.trim(), date: "", refilled: f.refilled.value, refillM: num(f.rm.value), tested: f.tested.value, testM: num(f.tm.value), out: "No", note: "", created: K.stamp(), by: Y.me() } }); }
      if (await K.write(function () { return K.db.batch(ops); }, n + " units added")) K.closeSheet();
    }, "primary grow")] });
  }
  /* refills and tests that come up: one line for each customer and day */
  K.unitDates = function () {
    var g = {}; U().forEach(function (u) { if (u.out === "Yes") return; [["Refilled", "Refill"], ["Tested", "Pressure test of"], ["End", "End of life of"]].forEach(function (w) { var d = w[0] === "End" ? u.end : next(u, w[0]); if (!d) return; var k = d + w[0] + K.custKey(u.custName); (g[k] = g[k] || { date: d, w: w[1], c: u.custName, n: 0, u: u }).n++; }); });
    return Object.keys(g).map(function (k) { var x = g[k]; return { kind: "care", date: x.date, text: x.w + " " + (x.n > 1 ? x.n + " units" : x.u.number || x.u.name) + " at " + (x.c || "customer"), r: x.u, go: function () { if (x.n === 1) T.open(x.u); else K.visitSheet(null, { start: { status: "Planned", date: x.date < today() ? today() : x.date, custName: x.c, site: x.u.custAddress || "", phone: x.u.custPhone || "", kind: K.VKINDS.filter(function (y) { return /refill/i.test(y); })[0] || K.VKINDS[0] } }); } }; });
  };
  /* the code on a unit was opened from outside, by the camera of a phone */
  var want = "";
  function fromLink() { var m = /^#u-([A-Za-z0-9_-]+)$/.exec(location.hash); if (!m) return; want = m[1]; try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} var n = 0, t = setInterval(function () { if (++n > 1200) return clearInterval(t); if (document.body.classList.contains("locked") || !S.work.length) return; var u = K.byId(S.work, want); if (!u && n < 40) return; clearInterval(t); if (u && u.tool === "units") { K.nav("units"); setTimeout(function () { T.open(u); }, 350); } else toast("This code belongs to a unit that is not in this app", true); }, 500); }
  fromLink(); window.addEventListener("hashchange", function (e) { if (/^#u-/.test(location.hash)) { e.stopImmediatePropagation(); fromLink(); } }, true);

  /* ---------- 5. THE VISIT ---------- */
  var RES = ["In order", "Refilled", "Tested", "Refilled and tested", "Repaired", "Replaced", "Not in order"];
  /* now(): the values of the form as they stand */
  K.visitExtras = function (d, isNew, now) {
    var ph = K.photos(isNew ? "" : "visits/" + d.id, { when: true, name: function () { return now().custName || "Visit"; } }), units = K.clone(d.units || []), g = d.sign10 && K.signOf(d) ? d.sign10 : null, ubox = h("div", { class: "stack" }), sbox = h("div", { class: "stack" });
    function here() { var c = K.custKey(now().custName); return U().filter(function (u) { return u.out !== "Yes" && (units.some(function (x) { return x.id === u.id; }) || (c && K.custKey(u.custName) === c)); }); }
    function addUnit(u) { if (!units.some(function (x) { return x.id === u.id; })) units.push({ id: u.id, r: "In order", n: "" }); K.markDirty(); drawU(); }
    function drawU() {
      var L = here(); fill(ubox, h("h4", null, "Units checked"), units.length ? h("ul", { class: "flist units10" }, units.map(function (x, i) { var u = K.byId(S.work, x.id), s = sel(RES, x.r, "vu-r" + i, "Result"), n = inp("vu-n" + i, "text", x.n || "", { placeholder: "Note", "aria-label": "Note" }); s.addEventListener("change", function () { x.r = s.value; }); n.addEventListener("input", function () { x.n = n.value; }); return h("li", { class: "plain" }, h("span", { class: "grow" }, h("b", null, u ? T.title(T.by.units, u) : "Unit"), h("small", null, (u && u.place) || "")), s, n, K.iconBtn("x", "Take it off", function () { units.splice(i, 1); K.markDirty(); drawU(); })); })) : h("p", { class: "note" }, L.length ? "This customer has " + T.plural(L.length, "unit") + ". Scan the code on each one, or add them here." : "No unit of this customer is on a card yet. Cards are made under Unit cards."),
        h("div", { class: "actions" }, L.length ? btn("Scan", "scan-barcode", function () { K.scan({ title: "Scan the units", on: function (t) { var u = K.unitOf(t); if (!u) return { bad: "This is not the code of a unit" }; addUnit(u); return { ok: T.title(T.by.units, u) }; } }); }, "small") : null, L.length > units.length ? btn("Choose", "list-checks", choose, "small") : null, L.length > units.length ? btn("All " + L.length, "check", function () { L.forEach(function (u) { if (!units.some(function (x) { return x.id === u.id; })) units.push({ id: u.id, r: "In order", n: "" }); }); K.markDirty(); drawU(); }, "small") : null));
    }
    function choose() { var L = here(), on = {}; units.forEach(function (x) { on[x.id] = 1; }); K.openSheet("Units at this customer", h("ul", { class: "flist pick" }, L.map(function (u) { var c = h("input", { type: "checkbox" }); c.checked = !!on[u.id]; c.addEventListener("change", function () { on[u.id] = c.checked; }); return h("li", null, h("label", { class: "check" }, c, h("span", { class: "grow" }, h("b", null, T.title(T.by.units, u)), h("small", null, u.place || "")))); })), { guard: false, foot: [btn("Take these", "check", function () { units = units.filter(function (x) { return on[x.id]; }); L.forEach(function (u) { if (on[u.id] && !units.some(function (x) { return x.id === u.id; })) units.push({ id: u.id, r: "In order", n: "" }); }); K.markDirty(); K.closeSheet(drawU); }, "primary grow")] }); }
    function cur() { return Object.assign({}, now(), { units: units }); }
    function drawS() {
      var ok = g && g.fp === signMark(cur()); fill(sbox, h("h4", null, "Signature of the customer"), g ? h("div", { class: "signed10" + (ok ? "" : " off") }, h("img", { src: g.pic, alt: "Signature" }), h("small", null, ok ? K.signWords(g) : "The report was changed after " + g.name + " signed. It needs a new signature.")) : h("p", { class: "note" }, "Fill in the report first. The customer then signs on this screen, and it is printed on the report."),
        h("div", { class: "actions" }, btn(g ? "Sign again" : "Sign here", "signature", function () {
          var v = now(); if (!v.custName || !v.work) { toast("Write the customer and what was done first", true); return; } var who = v.met || "";
          function go(n) { pad(n, function (p, r) { g = { pic: p, r: Math.round(r * 100) / 100, name: n, at: K.stamp(), by: Y.me(), fp: signMark(cur()) }; K.markDirty(); drawS(); }); }
          if (who) go(who); else { var i = inp("sg-name", "text", ""); K.openSheet("Who signs", h("div", { class: "stack" }, fld("Name of the person", i)), { guard: false, foot: [btn("Go on", "arrow-right", function () { var n = i.value.trim(); if (!n) { i.focus(); return; } K.closeSheet(function () { go(n); }); }, "primary grow")] }); }
        }, "small"), g ? btn("Take it off", "trash-2", function () { g = null; K.markDirty(); drawS(); }, "small") : null));
    }
    drawU(); drawS(); var el = h("div", { class: "stack" }, ubox, ph.el, sbox);
    return { el: el, again: function () { drawU(); drawS(); }, put: function (rec) { rec.units = units.filter(function (x) { return x.id; }); if (g && g.fp === signMark(rec)) rec.sign10 = g; else { if (g) setTimeout(function () { toast("The report was changed after the signature. Ask for a new one.", true); }, 900); delete rec.sign10; } return rec; }, ops: ph.ops, done: ph.done, list: ph.list };
  };
  /* on the service report. c: the paper */
  K.visitPaper = function (c, v) {
    var d = c.d, MX = K.MX, CW = K.CW, un = (v.units || []).map(function (x) { return [x, K.byId(S.work, x.id)]; }).filter(function (x) { return x[1]; });
    if (un.length) { K.need(c, 24); K.secHead(c, "UNITS CHECKED"); K.table(c, [{ w: 30 }, { w: 56 }, { w: 40 }, { w: 53.6 }], ["Number", "What it is", "Where", "Result"], un.map(function (x) { return [x[1].number || "", x[1].name, x[1].place || "", x[0].r + (x[0].n ? ", " + x[0].n : "")]; }), { minH: 6.2 }); c.y += 5; }
    var L = v.photos10 || (v.id ? K.photosOf("visits/" + v.id) : []); if (!L.length) return;
    var a = L.filter(function (p) { return p.when === "Before"; }), b = L.filter(function (p) { return p.when === "After"; }), o = L.filter(function (p) { return !p.when; }), rows = []; if (a.length || b.length) for (var i = 0; i < Math.max(a.length, b.length); i++) rows.push([a[i], b[i]]); for (var j = 0; j < o.length; j += 2) rows.push([o[j], o[j + 1]]);
    var W = (CW - 6) / 2, H = 58; rows.forEach(function (r, n) {
      if (!n) { K.need(c, H + 24); K.secHead(c, "PHOTOS"); } else K.need(c, H + 12);
      r.forEach(function (p, k) { if (!p) return; var x = MX + k * (W + 6), q = pics[p.id]; K.rect(d, x, c.y, W, H, [246, 246, 247], [205, 205, 210]); if (q) { var w = Math.min(W - 2, (H - 2) * q.r), hh = w / q.r; d.addImage(q.t, "JPEG", x + (W - w) / 2, c.y + (H - hh) / 2, w, hh, "ph" + p.id, "FAST"); } else K.txt(d, "This photo is not on this device", x + W / 2, c.y + H / 2, { size: 8, align: "center" }); K.wrap(d, (p.when ? p.when + ": " : "") + (p.text || (p.when ? "" : "Photo")), W, { size: 8.4, bold: true }).slice(0, 2).forEach(function (t, z) { K.txt(d, t.replace(/: $/, ""), x, c.y + H + 4 + z * 3.8, { size: 8.4, bold: !z }); }); });
      c.y += H + 12;
    });
  };
});

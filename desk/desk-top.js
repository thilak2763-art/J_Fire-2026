/* ==========================================================
   THE SMALL TILE ON TOP OF A PHONE, new in version 1.10
   Day or night, saved in Drive, the network with its speed, and what needs attention, all in one tile. The search stands beside it.
   The speed is really measured, with one small picture of this website. No website can read the signal bars of a phone, so the bars here show how good the connection measures.

   PARTS
   1  Measuring the network
   2  The tile
   3  The page of the network
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, Y = window.JF_SYNC, conn = navigator.connection || null, net = { at: 0, mbps: null, ping: null, busy: false, bad: false }, tile = null;

  /* ---------- 1. MEASURING ---------- */
  var FILE = "icon-v9-512.png";
  async function measure() {
    if (net.busy) return; net.busy = true; net.bad = false; paint();
    try {
      if (navigator.onLine === false) throw new Error("offline");
      var url = new URL(FILE + "?speed=" + Date.now(), document.baseURI).href, stop = new AbortController(), t = setTimeout(function () { stop.abort(); }, 20000), a = performance.now(), r = await fetch(url, { cache: "no-store", signal: stop.signal }), b = performance.now(), size = (await r.arrayBuffer()).byteLength, c = performance.now(); clearTimeout(t);
      if (!r.ok || !size) throw new Error("no answer");
      var e = performance.getEntriesByName(url).pop(), exact = e && e.responseStart > 0 && e.requestStart > 0;
      net.ping = Math.round(exact ? e.responseStart - e.requestStart : b - a); net.mbps = size * 8 / 1000 / Math.max(1, exact ? e.responseEnd - e.responseStart : c - b); net.at = Date.now();
      performance.clearResourceTimings();
    } catch (x) { net.bad = true; net.mbps = net.ping = null; }
    net.busy = false; paint();
  }
  function about() { var s = speed(true); return /^more/.test(s) ? s.charAt(0).toUpperCase() + s.slice(1) : "About " + s; }
  function off() { return navigator.onLine === false || net.bad; }
  function speed(long) { var m = net.mbps; return m == null ? "" : m >= 50 ? (long ? "more than 50 Mbps" : "50+") : (m >= 10 ? String(Math.round(m)) : String(Math.round(m * 10) / 10)) + (long ? " Mbps" : ""); }
  function bars() { var m = net.mbps, p = net.ping; return off() ? 0 : m == null ? -1 : m >= 8 && p < 250 ? 4 : m >= 3 && p < 500 ? 3 : m >= 1 && p < 1000 ? 2 : 1; }
  function words() { return { "-1": "Not measured yet", 0: "No connection", 1: "Weak", 2: "Fair", 3: "Good", 4: "Very good" }[bars()]; }
  /* a new measure when the app opens, when the network changes, and every ten minutes while somebody looks at it */
  function due() { if (K.small9() && document.visibilityState === "visible" && !(conn && conn.saveData) && !document.body.classList.contains("locked") && Date.now() - net.at > 6e5) measure(); }
  var wait = 0; function soon() { net.at = 0; paint(); clearTimeout(wait); wait = setTimeout(due, 1500); }
  addEventListener("online", soon); addEventListener("offline", function () { net.mbps = net.ping = null; net.at = 0; paint(); }); if (conn && conn.addEventListener) conn.addEventListener("change", soon);
  setTimeout(due, 3000); setInterval(due, 60000); document.addEventListener("visibilitychange", due);

  /* ---------- 2. THE TILE ---------- */
  function sig() { var n = bars(); return h("i", { class: "sig10 s" + Math.max(0, n) + (net.busy ? " run" : ""), "aria-hidden": "true" }, h("u"), h("u"), h("u"), h("u")); }
  var CLOUD = { ok: ["cloud-check", "Synced"], busy: ["refresh-cw", "Saving"], away: ["cloud-off", "Not connected"], bad: ["cloud-alert", "Not saved"], out: ["cloud-off", "Not logged in"], unset: ["cloud-off", "Login not set up"], guest: ["cloud-check", "Guest login, sample records"] };
  K.topTile = function (cloud, bell) { tile = h("div", { class: "tile10", role: "group", "aria-label": "Look, sync, network and notices" }); tile.cloud = cloud; tile.bell = bell; new MutationObserver(paint).observe(bell, { attributes: true, attributeFilter: ["class", "aria-label"] }); addEventListener("jflook", paint); Y.onChange(paint); paint(); return tile; };
  function paint() {
    if (!tile) return;
    var dark = document.documentElement.getAttribute("data-mode") === "dark", s = Y.state(), c = CLOUD[s.kind] || CLOUD.away, n = (/\d+/.exec(tile.bell.getAttribute("aria-label") || "") || [""])[0], b = function (id, label, go, kids) { return h("button", { type: "button", id: id, "aria-label": label, title: label, onclick: go }, kids); };
    var key = [dark, s.kind, s.text, n, bars(), speed(), net.busy].join("|"); if (tile.dataset.k === key) return; tile.dataset.k = key;
    K.fill(tile, b("t-look", dark ? "Dark look. Change to light" : "Light look. Change to dark", function () { K.look9mode(dark ? "" : "dark"); }, ic(dark ? "moon" : "sun")),
      b("t-sync", (s.kind === "guest" ? c[1] : s.kind === "ok" ? "Synced, saved in Drive" : s.text || c[1]), function () { var y = Y.state(); if (y.kind === "away" && !y.offline) tile.cloud.click(); else K.openSettings("Login and team"); }, h("i", { class: "cl10 " + s.kind }, ic(c[0]))),
      b("t-net", "Network: " + words() + (net.mbps == null ? "" : ", " + speed(true)), sheet, [sig(), h("small", null, off() ? "Off" : net.mbps == null ? "..." : speed(), net.mbps == null || off() ? null : h("span", null, "Mbps"))]),
      b("t-bell", tile.bell.getAttribute("aria-label") || "Needs attention", function () { tile.bell.click(); }, [ic("bell"), n ? h("em", null, +n > 99 ? "99+" : n) : null]));
  }

  /* ---------- 3. THE PAGE OF THE NETWORK ---------- */
  function sheet() {
    var box = h("div", { class: "stack" }), again = K.btn("Measure again", "refresh-cw", async function () { again.disabled = true; var w = measure(); draw(); await w; again.disabled = false; draw(); }, "primary grow");
    function draw() {
      var type = conn && conn.type && !/unknown|none/.test(conn.type) ? { wifi: "Wi-Fi", cellular: "Mobile data", ethernet: "Cable" }[conn.type] || conn.type : "", like = conn && conn.effectiveType ? "Like " + conn.effectiveType.replace("slow-", "slow ").toUpperCase().replace("SLOW", "slow") : "";
      var t = net.at ? new Date(net.at) : null, row = function (a, b) { return [h("dt", null, a), h("dd", null, b)]; };
      K.fill(box, h("div", { class: "net10" }, sig(), h("div", null, h("b", null, net.busy ? "Measuring" : words()), h("small", null, net.mbps == null ? (off() ? "New entries wait on this phone until you are online" : "Press Measure again") : about()))),
        h("dl", { class: "facts9" }, row("Download speed", net.mbps == null ? "Not measured" : about()), row("Answer time", net.ping == null ? "Not measured" : net.ping + " ms"), row("Kind of network", [type, like].filter(Boolean).join(", ") || "This phone does not tell"), t ? row("Measured at", (t.getHours() % 12 || 12) + ":" + String(t.getMinutes()).padStart(2, "0") + (t.getHours() < 12 ? " AM" : " PM")) : null),
        h("p", { class: "note" }, "Measured with one small file (about 140 KB). The bars show how good this measure is. The signal bars of the phone itself can not be read by a web app."));
    }
    draw(); K.openSheet("Network", box, { guard: false, foot: [again] }); if (!net.at && !net.busy) again.click();
  }
});

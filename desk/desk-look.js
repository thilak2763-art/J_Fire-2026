/* ==========================================================
   DESK LOOK, new in version 9, with liquid glass and one colour for every look since version 1.14
   Three looks: light, dark, and full colour. The colour, any one, tints the background of all three. The letters turn white or black by themselves, so they can always be read.
   Liquid glass can be switched off: then the background is one plain tone.
   window.JF_LOOK in desk-first.js sets the look before anything is drawn. This file is the choice in Settings.
   The choice stays on this device.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, COLOURS = [["#5a6572", "Silver"], ["#b3121a", "Fire red"], ["#4a0913", "Wine"], ["#d2571b", "Orange"], ["#c79a1b", "Gold"], ["#1f7a45", "Green"], ["#0f6e70", "Teal"], ["#1c62c4", "Blue"], ["#10233f", "Navy"], ["#6d3fd1", "Violet"], ["#b02a6b", "Pink"], ["#5b3a22", "Coffee"]];
  function get(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function now() { var r = document.documentElement, m = get("jfmode"); return { m: m === "own" ? m : r.getAttribute("data-mode") || "", c: get("jfback") || "#5a6572", s: r.hasAttribute("data-std"), g: r.hasAttribute("data-glass") }; }
  /* kind: "std" black and cream, "glass" liquid glass, "flat" one plain tone. Nothing: stays as it is */
  K.setLook9 = function (mode, colour, kind) {
    try { localStorage.setItem("jfmode", mode || ""); if (colour) localStorage.setItem("jfback", colour); if (kind) { localStorage.setItem("jfstd", kind === "std" ? "1" : "0"); if (kind !== "std") localStorage.setItem("jfglass", kind === "glass" ? "1" : "0"); } } catch (e) {}
    window.JF_LOOK(); dispatchEvent(new Event("jflook"));
  };
  K.lookPanel = function () {
    var box = h("section", { class: "box look99", "aria-label": "Look" });
    function draw() {
      var n = now(), card = function (m, t, back, tile, ink) {
        return h("button", { type: "button", "aria-pressed": String(n.m === m), onclick: function () { K.setLook9(m, n.s && m !== "own" ? "" : n.c, m === "own" && n.s ? "flat" : ""); draw(); } },
          h("i", { style: "background:" + back + ";color:" + ink }, h("u", { style: "background:" + tile }), h("u", { style: "background:" + n.c }), h("u", { style: "background:" + tile })), h("span", null, t, n.m === m ? ic("check") : null));
      }, mixed = function (w, p) { return "color-mix(in srgb, " + n.c + " " + p + "%, " + w + ")"; }, pick = h("input", { type: "color", value: n.c, "aria-label": "Any background colour" });
      var wait = 0; pick.addEventListener("input", function () { clearTimeout(wait); wait = setTimeout(function () { K.setLook9(n.m, pick.value, n.s ? "glass" : ""); }, 60); }); pick.addEventListener("change", draw);
      K.fill(box, h("div", { class: "boxhd" }, h("h2", null, "Look")),
        h("div", { class: "looks9" }, card("", "Light", n.s ? "#f6eedd" : n.g ? "linear-gradient(150deg," + mixed("#fff", 14) + "," + mixed("#fff", 46) + ")" : "#dfdfe2", "#fff", "#111"), card("dark", "Dark", n.s ? "#0a0a0c" : n.g ? "linear-gradient(150deg," + mixed("#000", 14) + "," + mixed("#000", 46) + ")" : "#0b0b0c", "#3a3a3f", "#fff"), card("own", "Full colour", n.c, "rgba(255,255,255,.55)", "#fff")),
        h("h4", null, "Background colour"), h("div", { class: "dots99" }, COLOURS.map(function (c) { return h("button", { type: "button", style: "background:" + c[0], title: c[1], "aria-label": c[1], "aria-pressed": String(!n.s && c[0] === n.c), onclick: function () { K.setLook9(n.m, c[0], n.g || n.m !== "own" ? "glass" : "flat"); draw(); } }); }), h("label", { class: "any9" }, pick, h("span", null, "Any colour"))),
        K.fld("Background", K.seg([["std", "Black and cream"], ["glass", "Liquid glass"], ["flat", "Plain"]], n.s ? "std" : n.g ? "glass" : "flat", function (v) { K.setLook9(v === "std" && n.m === "own" ? "" : n.m, v === "std" ? "" : n.c, v); draw(); }, "Background")),
        h("p", { class: "note" }, "The look stays on this device. PDFs and prints keep their own colours."));
    }
    addEventListener("jflook", function () { if (box.isConnected && !box.contains(document.activeElement)) draw(); });
    draw(); return box;
  };
});

/* ==========================================================
   DESK LOOK, new in version 9
   Three looks: dark, light, and any background colour. The first two are plain. With an own colour the letters turn white or black by themselves, so they can always be read.
   The first lines of index.html set the look before anything is drawn (window.JF_LOOK), so no page flashes. This file is the choice in Settings.
   The choice stays on this device.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, COLOURS = [["#4a0913", "Wine"], ["#7a1016", "Fire red"], ["#10233f", "Navy"], ["#0f3b3a", "Teal"], ["#173a24", "Forest"], ["#2f1d4d", "Plum"], ["#3b2a1e", "Coffee"], ["#2b3138", "Slate"], ["#cfe3f5", "Sky"], ["#d3ecd9", "Mint"], ["#f3dcdc", "Blush"], ["#f1e7d3", "Sand"]];
  function now() { var m = "", c = ""; try { m = localStorage.getItem("jfmode") || ""; c = localStorage.getItem("jfback") || ""; } catch (e) {} return { m: m, c: c || "#10233f" }; }
  K.setLook9 = function (mode, colour) {
    try { localStorage.setItem("jfmode", mode || ""); if (colour) localStorage.setItem("jfback", colour); } catch (e) {}
    window.JF_LOOK(); dispatchEvent(new Event("jflook"));
  };
  K.lookPanel = function () {
    var box = h("section", { class: "box look99", "aria-label": "Look" });
    function draw() {
      var n = now(), card = function (m, t, back, tile, ink) {
        return h("button", { type: "button", "aria-pressed": String(n.m === m), onclick: function () { K.setLook9(m, m === "own" ? n.c : ""); draw(); } },
          h("i", { style: "background:" + back + ";color:" + ink }, h("u", { style: "background:" + tile }), h("u", { style: "background:#7f0d14" }), h("u", { style: "background:" + tile })), h("span", null, t, n.m === m ? ic("check") : null));
      }, pick = h("input", { type: "color", value: n.c, "aria-label": "Any background colour" });
      pick.addEventListener("input", function () { K.setLook9("own", pick.value); }); pick.addEventListener("change", draw);
      K.fill(box, h("div", { class: "boxhd" }, h("h2", null, "Look")),
        h("div", { class: "looks9" }, card("dark", "Dark", "#0b0b0c", "#2a2a2e", "#fff"), card("", "Light", "#dfdfe2", "#fff", "#111"), card("own", "Own colour", n.c, "rgba(255,255,255,.8)", "#fff")),
        n.m === "own" ? h("div", { class: "dots99" }, COLOURS.map(function (c) { return h("button", { type: "button", style: "background:" + c[0], title: c[1], "aria-label": c[1], "aria-pressed": String(c[0] === n.c), onclick: function () { K.setLook9("own", c[0]); draw(); } }); }), h("label", { class: "any9" }, pick, h("span", null, "Any colour"))) : null,
        h("p", { class: "note" }, "The look stays on this device. PDFs and prints keep their own colours."));
    }
    addEventListener("jflook", function () { if (box.isConnected && !box.contains(document.activeElement)) draw(); });
    draw(); return box;
  };
});

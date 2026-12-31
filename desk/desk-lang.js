/* ==========================================================
   DESK, LANGUAGES, new in version 1.10
   Each person picks the language of the screen. The words stand in desk-words.js. What people typed (names, items, notes) is never changed, and neither is what is saved.
   Papers keep English, and an admin can put a second language beside it.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, sel = K.sel, fld = K.fld, Y = window.JF_SYNC, LANG = [["en", "English"], ["ta", "தமிழ்"], ["hi", "हिन्दी"], ["te", "తెలుగు"], ["kn", "ಕನ್ನಡ"]], IN = { ta: "Tamil", hi: "Hindi", te: "Telugu", kn: "Kannada" }, now = "en", W = null, paper = {};
  function table(text, l) { var i = LANG.findIndex(function (x) { return x[0] === l; }), o = Object.create(null); if (i > 0) text.trim().split("\n").forEach(function (r) { var p = r.split("|"); if (p[i]) o[p[0]] = p[i]; }); return o; }
  /* where this browser keeps nothing, the name of the tab holds the choice until it is closed */
  function kept() { var v = ""; try { v = localStorage.getItem("jflang") || ""; } catch (e) { } return v || (/^jflang-(\w\w)$/.exec(window.name || "") || ["", ""])[1]; }
  function keep(l) { try { localStorage.setItem("jflang", l); if (localStorage.getItem("jflang") === l) return true; } catch (e) { } try { window.name = "jflang-" + l; return true; } catch (e) { return false; } }
  K.lang = function () { return now; };
  /* the word in the language of the screen, or the same text. Numbers and amounts inside are kept */
  function word(s) {
    var t = s.trim(), r = W[t]; if (r) return s.replace(t, function () { return r; }); if (!/[A-Za-z]{2}/.test(t) || t.length > 90) return s;
    var n = [], k = t.replace(/[\u2212-]?₹?\s?\d[\d,]*(?:\.\d+)?[LCK]?/g, function (x) { n.push(x); return "{n}"; }); if (n.length && (r = W[k])) return r.replace(/\{n\}/g, function () { return n.shift(); });
    /* two parts beside each other, such as Thursday, or a word with a colon */
    var m = /^(.+?)(:|,)$/.exec(t); if (m && W[m[1]]) return W[m[1]] + m[2]; m = /^Welcome, (.+)$/.exec(t); if (m) return W.Welcome + ", " + m[1]; m = /^([A-Z][a-z][A-Za-z -]*) ([A-Z]{1,5}\/?\d[\w\/-]*)$/.exec(t); if (m && W[m[1]]) return W[m[1]] + " " + m[2]; m = /^(New|Search|Add) (.+)$/.exec(t); if (m) { var c = m[2].charAt(0).toUpperCase() + m[2].slice(1), b = W[m[2]] || W[c]; if (b) return m[1] === "Search" ? b + " " + W.Search : { ta: "புதிய", hi: "नया", te: "కొత్త", kn: "ಹೊಸ" }[now] + " " + b; } return s;
  }
  function start(l) { now = IN[l] ? l : "en"; W = now === "en" ? null : table(window.JF_WORDS, now); K.translate(W ? word : null); document.documentElement.lang = now; }
  start(kept());
  /* the choice of a person comes with them to a new device */
  K.setLang = function (l, again) { if (l === now && l === (kept() || "en")) return; var can = keep(l), go = function () { if (again !== false && can) location.reload(); }; if (!Y.guest) K.saveMe({ lang: l }).then(go, go); else { K.myself().lang = l; setTimeout(go, 300); } };
  K.langCheck = function () { var l = K.myself().lang; if (!l || kept()) return; if (keep(l) && l !== now) location.reload(); };
  K.langName = function (a) { var n = function (l) { return (LANG.filter(function (x) { return x[0] === l; })[0] || LANG[0])[1]; }; return "Screen " + n(now) + ", papers English" + (a.paperLang && IN[a.paperLang] ? " and " + n(a.paperLang) : ""); };
  function paperSel(v, id) { return sel([["", "English only"]].concat(LANG.slice(1).map(function (x) { return [x[0], "English and " + x[1]]; })), v || "", id); }
  K.langAsk = function (d) { if (!d.lang || d.lang === "en") d.lang = now; var a = K.seg(LANG, d.lang, function (v) { d.lang = v; }, "Language of the screen"), b = paperSel(d.paperLang, "q-plang"); b.addEventListener("change", function () { d.paperLang = b.value; }); return [fld("Your screen", a), fld("Papers", b), h("p", { class: "note" }, "Everybody picks their own screen language under Settings, Look and Home, Language.")]; };
  K.langPanel = function () {
    var admin = K.isAdmin(), b = paperSel(K.ans10().paperLang, "lg-paper"), a = K.seg(LANG, now, function (v) { K.setLang(v, true); }, "Language"); b.addEventListener("change", function () { var v = b.value; ready(v); K.write(function () { return K.db.doc("settings/desk9").set(Object.assign({}, S.desk9, { biz10: Object.assign({}, S.desk9.biz10 || {}, { paperLang: v }) })); }, v ? "Papers now have a second language" : "Papers are in English"); });
    return h("section", { class: "box", id: "lang10" }, h("div", { class: "boxhd" }, h("h2", null, "Language"), now === "en" ? null : h("span", { class: "sub", lang: "en" }, document.createTextNode("Language"))), h("p", { class: "note" }, "For your screen. What you type stays as you type it. Longer explanations are still in English."), a, admin ? fld("Second language on papers", b, "English always stays on the paper") : null);
  };
  /* ---------- papers ---------- */
  K.second = function (s) { var l = K.ans10().paperLang; if (!IN[l]) return ""; var o = paper[l] || (paper[l] = table(window.JF_PAPERWORDS, l)); return o[String(s).replace(/\u20b9/g, "Rs.").trim()] || ""; };
  K.both = function (s, mid) { var t = K.second(s); return t ? s + (mid || " / ") + t : s; };
  /* the letters have to be here before a paper is drawn */
  function ready(l) { if (IN[l] && document.fonts) ["400", "700"].forEach(function (w) { document.fonts.load(w + " 20px \"JF " + IN[l] + "\"", { ta: "அ", hi: "अ", te: "అ", kn: "ಅ" }[l]).catch(function () {}); }); }
  K.paperLetters = function () { ready(K.ans10().paperLang); };
  [1500, 6000].forEach(function (n) { setTimeout(function () { if (document.body.classList.contains("locked")) return; K.paperLetters(); K.langCheck(); }, n); });
});

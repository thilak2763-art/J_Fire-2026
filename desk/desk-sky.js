/* ==========================================================
   THE WEATHER ON HOME, new in version 1.14
   The page asks its own website, /api/weather, once in half an hour and only while Home is open. Only the name of the chosen place goes out, never who asks or where the phone is.
   The numbers come from MET Norway, which asks to be named with a link: the sheet of the box does that.
   The guest login shows made-up weather, marked as a sample, when the website gives none.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var Y = window.JF_SYNC, PL = window.JF_PLACES, HALF = 18e5, got = {}, asking = {}, wait = {}, SAMPLE = { now: { t: 28, sym: "partlycloudy_day", hum: 58, wind: 9 }, day: { hi: 31, lo: 21 }, next: [["1 PM", 30, "clearsky_day"], ["4 PM", 31, "fair_day"], ["7 PM", 27, "partlycloudy_night"], ["10 PM", 24, "clearsky_night"]].map(function (x) { return { h: x[0], t: x[1], sym: x[2] }; }), sample: true };
  /* the words of the weather service, in the words and pictures of the desk */
  function word(s) {
    var night = /_night$/.test(s), a = String(s || "").replace(/_.*$/, "");
    return /thunder/.test(a) ? ["Thunder", "cloud-lightning"] : /snow|sleet/.test(a) ? ["Snow", "cloud-snow"] : /^fog/.test(a) ? ["Fog", "cloud-fog"] : /showers/.test(a) ? ["Showers", night ? "cloud-rain" : "cloud-sun-rain"] : /^light.*rain|drizzle/.test(a) ? ["Light rain", "cloud-rain"] : /^heavy/.test(a) ? ["Heavy rain", "cloud-rain"] : /rain/.test(a) ? ["Rain", "cloud-rain"] :
      a === "cloudy" ? ["Cloudy", "cloud"] : a === "partlycloudy" ? ["Partly cloudy", night ? "cloud-moon" : "cloud-sun"] : a === "fair" ? ["Mostly clear", night ? "moon" : "sun"] : a === "clearsky" ? ["Clear", night ? "moon" : "sun"] : ["", "cloud"];
  }
  function by(id) { return PL.filter(function (p) { return p[0] === id; })[0]; }
  /* until somebody picks a place: the town in the address of the company, the last one in it that is in the list */
  function home() { var a = String(K.biz().address || "").toLowerCase(), l = PL.filter(function (p) { return a.indexOf(p[1].toLowerCase()) >= 0; }).sort(function (x, y) { return a.indexOf(x[1].toLowerCase()) - a.indexOf(y[1].toLowerCase()); }); return (l.pop() || by("coimbatore"))[0]; }
  function saved(id) { if (got[id]) return got[id]; try { var j = JSON.parse(Y.pref("sky14") || "null"); if (j && j.place === id) return (got[id] = j); } catch (e) {} return null; }
  function ask(id) {
    if (asking[id] || Date.now() < (wait[id] || 0) || navigator.onLine === false || !/^https?:$/.test(location.protocol)) return;
    asking[id] = true; wait[id] = Date.now() + HALF;
    fetch("/api/weather?place=" + encodeURIComponent(id)).then(function (r) { if (!r.ok || !/json/.test(r.headers.get("content-type") || "")) throw 0; return r.json(); }).then(function (j) { if (!j || !j.now || typeof j.now.t !== "number") throw 0; j.place = id; j.got = Date.now(); got[id] = j; Y.pref("sky14", JSON.stringify(j)); K.sky.bad = false; dispatchEvent(new Event("jfsky")); }).catch(function () { wait[id] = Date.now() + HALF / 3; K.sky.bad = true; }).then(function () { asking[id] = false; });
  }
  K.sky = { bad: false, home: home, word: word,
    list: function () { return PL.slice().sort(function (a, b) { return a[1] < b[1] ? -1 : 1; }); }, name: function (id) { return (by(id) || by(home()))[1]; },
    /* what is known now. Older than three hours counts as nothing, because weather gets old */
    now: function (id) {
      id = by(id) ? id : home(); ask(id); var j = saved(id), old = !j || Date.now() - (j.got || 0) > 108e5; if (old) { if (!Y.state().guest) return null; j = SAMPLE; }
      var w = word(j.now.sym); return { t: j.now.t, word: w[0], icon: w[1], hi: j.day.hi, lo: j.day.lo, hum: j.now.hum, wind: j.now.wind, sample: !!j.sample, place: by(id)[1], next: (j.next || []).filter(function (n) { return n.h || Date.parse(n.at) > Date.now(); }).slice(0, 4).map(function (n) { var x = new Date(Date.parse(n.at)).getHours(); return { h: n.h || (x % 12 || 12) + (x < 12 ? " AM" : " PM"), t: n.t, icon: word(n.sym)[1], word: word(n.sym)[0] }; }) };
    } };
});

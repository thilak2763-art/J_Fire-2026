/* ==========================================================
   DESK PEOPLE, new in version 9
   Who is online, whose name stands on a change, and what was changed.

   The saving itself (index.html, part 2) writes next to every record who changed it and when. This file gives the words:
   notes(path, before, after) says in plain words what is different, such as "Price of Fire hose: ₹900, was ₹850".
   Names: everybody types their own name once under Account. Until then the first part of the mail address stands there.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var S = K.S, h = K.h, ic = K.ic, btn = K.btn, num = K.num, money = K.money, fmtDate = K.fmtDate, Y = window.JF_SYNC, T = K.T9;

  /* ---------- 1. NAMES ---------- */
  function pid(e) { var a = 5381, s = String(e || "").toLowerCase(); for (var i = 0; i < s.length; i++) a = ((a * 33) ^ s.charCodeAt(i)) >>> 0; return "p" + a.toString(36); }
  var mine = (K.myself = function () { return K.byId(S.people, pid(Y.me())) || {}; });
  K.peopleId = pid;
  K.saveMe = function (d) { var m = K.bare(mine()); return K.db.collection("people").doc(pid(Y.me())).set(Object.assign({ email: Y.me() }, m, d)); };
  /* how this person likes to see files: on this device at once, on their other devices a little later */
  var lookT = 0;
  K.look9 = function (x) {
    if (!x) { try { return JSON.parse(Y.pref("folder9") || "null") || mine().folder || null; } catch (e) { return null; } }
    Y.pref("folder9", JSON.stringify(x)); clearTimeout(lookT);
    if (!Y.guest) lookT = setTimeout(function () { K.saveMe({ folder: Object.assign({}, x) }).catch(function () {}); }, 5000);
  };
  K.nameOf = function (e) {
    if (!e) return "";
    var p = K.byId(S.people, pid(e));
    if (p && p.name) return p.name;
    if (e === "guest") return "Guest";
    var n = String(e).split("@")[0].replace(/[._]+/g, " ").replace(/\d+$/, "").trim() || e;
    return n.charAt(0).toUpperCase() + n.slice(1);
  };
  K.isAdmin = function () { var s = Y.state(); if (s.guest && K.asUser) return false; return !!(s.guest || s.owner || (S.desk && S.desk.admins || []).indexOf(String(s.email).toLowerCase()) >= 0); };
  function face(e, on) { return h("span", { class: "ava" + (on ? " on" : "") }, K.nameOf(e).charAt(0).toUpperCase() || "?"); }
  function when(t) {
    var d = new Date(t), n = K.now(), min = Math.round((n - d) / 6e4), time = d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
    if (min < 1) return "just now";
    if (min < 60) return min + " min ago";
    var a = K.iso(d), b = K.iso(n);
    return a === b ? "today, " + time : a === K.iso(K.addDays(K.today(), -1)) ? "yesterday, " + time : fmtDate(d) + ", " + time;
  }
  K.when9 = when;

  /* ---------- 2. WHAT IS DIFFERENT, IN PLAIN WORDS ---------- */
  var ONE = { invoices: "Invoice", customers: "Customer", items: "Item", receipts: "Payment", creditnotes: "Credit note", challans: "Challan", purchases: "Purchase", expenses: "Expense", visits: "Visit", stockmoves: "Stock change", stock: "Stock setting", reminders: "Reminder", letters: "Letter", sent: "Mail", eways: "E-way challan", warranties: "Warranty", mous: "MOU", amc: "AMC", leads: "Enquiry", tools: "Software", steps: "Workflow step", itc: "GST credit", work: "Record", settings: "Settings" };
  K.label9 = function (c, r) {
    r = r || {};
    if (c === "invoices") return K.DOCNAME[r.docType || "TAX INVOICE"] + " " + (r.no || "");
    if (c === "work") { var t = T.by[r.tool]; return t ? t.one + (r.no ? " " + r.no : " " + (T.title(t, r) || "")) : "Record"; }
    if (c === "settings") return "Settings";
    var n = r.no || r.certNo || r.name || r.title || r.client || r.custName || r.supplier || r.from || r.subject || r.cat || "";
    return (ONE[c] || "Record") + (n ? " " + n : "");
  };
  var WORD = { custName: "Customer", custAddress: "Address", custGstin: "Customer GSTIN", custPhone: "Phone", custEmail: "Email", no: "Number", date: "Date", validTill: "Valid until", docType: "Kind of paper", po: "Customer PO", poDate: "PO date", dispatched: "Dispatched through", terms: "Payment terms", gstMode: "GST type", notes: "Notes", note: "Note", ref: "Reference", subject: "Subject", heading: "Title", layout: "", rates: "Rates", own: "", fromPaper: "", tc: "Terms and conditions", esign: "Signature", seal: "Seal", rate: "Price", erate: "Erection rate", hsn: "HSN / SAC", unit: "Unit", gst: "GST", name: "Name", spec: "Description", kind: "Kind", amount: "Amount", mode: "How it was paid", from: "From", invoiceNo: "Invoice", settled: "Nothing more to pay", status: "Status", stage: "Step", closed: "Closed", pays: "Payments", supplier: "Supplier", address: "Address", phone: "Phone", email: "Email", gstin: "GSTIN", cat: "What for", to: "Paid to", qty: "Quantity", min: "Lowest stock", due: "Due", person: "Person", madeInto: "", updated: "", ver: "", made: "", created: "", by: "", from9: "", known: "", fromQuote: "", id: "", itemId: "", invoiceId: "", tool: "", ask: "", days: "Attendance", tds: "Tax cut by the customer", file: "Original file" };
  function show(k, v) {
    if (v === null || v === undefined || v === "") return "empty";
    if (v === true) return "yes"; if (v === false) return "no";
    if (typeof v === "object") return "";
    if (/^\d{4}-\d\d-\d\d$/.test(v)) return fmtDate(v);
    if (/^(rate|erate|amount|cost|offer|budget|spent|basic|extra|tds)$/.test(k)) return money(v);
    if (k === "gst") return num(v) + "%"; if (k === "rates") return { one: "one rate", s: "supply only", e: "erection only", both: "supply and erection" }[v] || v;
    if (k === "person") return T.person(v) || "nobody";
    var s = String(v).replace(/\s+/g, " "); return s.length > 46 ? s.slice(0, 44) + "…" : s;
  }
  function lineName(l) { var s = String(l.desc || "").split("\n")[0]; return s.length > 40 ? s.slice(0, 38) + "…" : s || "a line"; }
  function linesDiff(a, b) {
    var out = [], used = {}, A = (a || []).filter(Boolean), B = (b || []).filter(Boolean), key = function (l) { return (l.sec ? "#" : "") + (l.itemId || String(l.desc || "").split("\n")[0].trim().toLowerCase()); };
    B.forEach(function (l, i) {
      var n = A.findIndex(function (x, j) { return !used[j] && key(x) === key(l); });
      if (n < 0 && A[i] && !used[i] && !B.some(function (y) { return key(y) === key(A[i]); })) n = i;
      if (n < 0) { out.push((l.sec ? "New section " : "New item ") + lineName(l) + (l.sec ? "" : ", " + num(l.qty) + (l.unit ? " " + l.unit : "") + (l.rate !== undefined ? " at " + money(l.rate) : ""))); return; }
      used[n] = 1; var x = A[n], c = [];
      if (x.desc !== l.desc) c.push(lineName(x) !== lineName(l) ? "name was " + lineName(x) : "description changed");
      [["qty", "quantity"], ["rate", "price"], ["erate", "erection rate"], ["gst", "GST"], ["unit", "unit"], ["hsn", "HSN"]].forEach(function (k) { if (String(x[k[0]] == null || x[k[0]] === "" ? 0 : x[k[0]]) !== String(l[k[0]] == null || l[k[0]] === "" ? 0 : l[k[0]])) c.push(k[1] + " " + (k[0] === "qty" ? num(l.qty) : show(k[0], l[k[0]])) + ", was " + (k[0] === "qty" ? num(x.qty) : show(k[0], x[k[0]]))); });
      if (c.length) out.push(lineName(l) + ": " + c.join(", "));
    });
    A.forEach(function (x, j) { if (!used[j]) out.push((x.sec ? "Section " : "") + lineName(x) + " taken out"); });
    return out;
  }
  K.notes9 = function (path, a, b) {
    var c = path.split("/")[0], out = [];
    if (!a) return [K.label9(c, b)];
    if (!b) return [K.label9(c, a)];
    if (path === "settings/desk9") { delete a.bank; b = Object.assign({}, b); delete b.bank; }
    Object.keys(Object.assign({}, a, b)).forEach(function (k) {
      if (JSON.stringify(a[k]) === JSON.stringify(b[k])) return;
      if ((a[k] == null || a[k] === "") && (b[k] == null || b[k] === "" || b[k] === false)) return;
      if (WORD[k] === "") return;
      if (k === "items" || k === "lines" || k === "parts") { out = out.concat(linesDiff(a[k], b[k])); return; }
      if (k === "pays") { var n = (b.pays || []).length - (a.pays || []).length; out.push(n > 0 ? "Payment added: " + money((b.pays[b.pays.length - 1] || {}).amount) : n < 0 ? "Payment taken out" : "Payment changed"); return; }
      var w = WORD[k] || k.charAt(0).toUpperCase() + k.slice(1), x = show(k, a[k]), y = show(k, b[k]);
      if (c === "items" && k === "rate") w = "Price";
      out.push(!x || !y || /^(tc|notes|spec|custAddress|address)$/.test(k) ? w + " changed" : w + ": " + y + (x === "empty" ? "" : ", was " + x));
    });
    return out.slice(0, 9);
  };

  /* ---------- 3. ON A RECORD: SAVED LAST BY ---------- */
  K.byLine = function (path, foot) {
    var p = Y.past(path);
    /* the mark says which record this is, so that it can be selected */
    if (!p || !p.b) return foot ? null : h("i", { hidden: true, "data-path": path });
    var x = p.h[0], t = x ? x.t : p.u;
    return h("button", { class: "by9" + (foot ? " foot" : ""), type: "button", "data-path": foot ? null : path, "data-free": "1", onclick: function (e) { e.stopPropagation(); K.pastSheet(path); } }, ic("history"), (x && x.a === "add" && p.h.length === 1 ? "Added by " : "Changed by ") + K.nameOf(p.b) + ", " + when(t));
  };
  /* short, for a line in a list */
  K.byWho = function (path) { var p = Y.past(path); return p && p.b ? "by " + K.nameOf(p.b) : ""; };
  var DID = { add: "added this", change: "changed this", delete: "deleted this", both: "had another value at the same time" };
  function histRow(x, path) {
    var c = path && path.split("/")[0];
    return h("li", null, face(x.b), h("div", null, h("b", null, K.nameOf(x.b)), " " + (DID[x.a] || "changed this"), h("small", { class: "sub" }, " · " + when(x.t)),
      (x.f || []).length && !(x.a === "add" && !path) ? h("ul", null, x.f.map(function (y) { return h("li", null, y); })) : null,
      x.a === "both" && x.o && path && (c !== "items" || K.mayItems()) ? h("div", { class: "actions" }, btn("Put this value back", "rotate-ccw", function () { var r = K.byId(S[c] || [], path.split("/")[1]); if (!r) return; return K.write(function () { return K.db.doc(path).set(K.bare(r, x.o)); }, "Put back").then(function (ok) { if (ok) K.closeSheet(); }); }, "small")) : null));
  }
  K.pastSheet = function (path) {
    var p = Y.past(path), c = path.split("/")[0], r = K.byId(S[c] || [], path.split("/")[1]);
    K.openSheet("Changes: " + K.label9(c, r || {}), h("div", { class: "stack" }, p && p.h.length ? h("ul", { class: "hist9" }, p.h.map(function (x) { return histRow(x, path); })) : h("p", { class: "note" }, "No change is written down yet. Names are kept from version 9 on.")), { guard: false });
  };

  /* ---------- 4. OPEN A RECORD FROM ANYWHERE ---------- */
  K.openRec = function (path) {
    var c = path.split("/")[0], id = path.split("/")[1], r = K.byId(S[c] || [], id);
    if (c === "settings") return K.nav("settings");
    if (!r) { K.toast("This record was deleted"); return; }
    var F = { invoices: K.invoiceSheet, customers: K.customerSheet, items: K.itemSheet, receipts: function (x) { return num(x.amount) < 0 ? K.refundSheet(x) : K.paySheet(x); }, creditnotes: K.creditSheet, challans: K.challanSheet, purchases: K.purchaseSheet, expenses: K.expenseSheet, visits: K.visitSheet, letters: K.letterSheet, sent: K.sentSheet, eways: K.ewaySheet, warranties: K.warrantySheet, mous: K.mouSheet, amc: K.amcSheet, leads: K.leadSheet, work: T.open, stockmoves: function (x) { var i = K.byId(S.items, x.itemId); if (i) K.stockSheet(i); else K.nav("stock"); }, stock: function () { var i = K.byId(S.items, id); if (i) K.stockSheet(i); }, reminders: function () { var i = K.byId(S.invoices, id); if (i) K.remindSheet(i); }, tools: function () { K.nav("tools"); }, steps: function () { K.nav("tools"); }, itc: function () { K.nav("gst"); } };
    if (F[c]) F[c](r);
  };

  /* ---------- 5. WHO IS ONLINE ---------- */
  var on = (K.online = function () { return Y.online(); });
  function pageName(p) { var t = T.by[p]; return p === "home" ? "Home" : t ? t.name : T.list.filter(function (x) { return x.view === p; }).map(function (x) { return x.name; })[0] || ""; }
  K.onButton = function () { return h("button", { class: "on9", type: "button", id: "online9", "aria-label": "Who is online", title: "Who is online", onclick: onSheet }); };
  K.paintOn = function () {
    var b = K.$("#online9"); if (!b) return;
    var n = on().filter(function (x) { return x.on; }).length;
    b.replaceChildren(ic("users"), h("i"), h("span", null, n + " online"));
    b.setAttribute("aria-label", n + (n === 1 ? " person" : " people") + " online");
    if (teamRoot && teamRoot.isConnected) drawTeam(teamRoot);
  };
  function whoRow(x) { return h("li", { class: "who9" }, face(x.e, x.on), h("div", null, h("b", null, K.nameOf(x.e) + (x.me ? " (you)" : "")), h("small", null, x.on ? (x.me && !x.here && !Y.state().guest ? "Not connected to Google Drive" : pageName(x.p) ? "Online, on " + pageName(x.p) : "Online") : "Seen " + when(x.t))), K.pill(x.on ? "Online" : "Away", x.on ? "ok" : "")); }
  function onList() { var l = on(); return h("ul", null, l.map(whoRow)); }
  function onSheet() {
    K.openSheet("Who is online", h("div", { class: "stack" }, onList(), h("p", { class: "note" }, "Renewed once a minute, for everybody who has version 9 open and is connected to Google Drive.")), { guard: false, foot: [btn("All changes", "history", function () { K.nav("history"); }, "grow"), btn("Team", "users", function () { K.nav("team"); }, "primary grow")] });
  }
  /* what the account page shows on top: the name that stands on every change */
  K.nameBox = function () {
    var i = K.inp("me-name", "text", mine().name || "", { placeholder: K.nameOf(Y.me()), autocomplete: "name" });
    return h("div", { class: "stack" }, K.fld("Your name, as it stands on your changes", i), h("div", null, btn("Save my name", "check", function () { return K.write(function () { return K.saveMe({ name: i.value.trim() }); }, i.value.trim() ? "Your changes now show " + i.value.trim() : "Name taken out"); }, "small")));
  };

  /* ---------- 6. THE TEAM PAGE AND THE HISTORY PAGE ---------- */
  var teamRoot = null;
  function drawTeam(root) {
    var s = Y.state(), admins = (S.desk && S.desk.admins) || [], ppl = S.people.filter(function (p) { return p.email; });
    K.fill(root, h("div", { class: "cols9" },
      K.card9("Who is online", "users", onList()),
      K.card9("Your name", "user-plus", K.nameBox()),
      K.card9("Admins", "lock", [h("p", { class: "note" }, "Admins can change the About page, the notices, the choice of tools and who else is an admin. " + (s.ownerEmail ? "The owner always is one." : "")), ppl.length ? h("ul", { class: "flist" }, ppl.map(function (p) {
        var c = h("input", { type: "checkbox", disabled: !(s.owner || s.guest), "aria-label": "Admin: " + K.nameOf(p.email) }), e = String(p.email).toLowerCase(); c.checked = admins.indexOf(e) >= 0;
        c.addEventListener("change", function () { K.write(function () { return K.db.doc("settings/desk").set(Object.assign({}, S.desk, { admins: admins.filter(function (x) { return x !== e; }).concat(c.checked ? [e] : []) })); }, "Saved"); });
        return h("li", null, h("label", { class: "rowlab" }, c, h("span", { class: "grow" }, h("b", null, K.nameOf(p.email)), h("small", null, p.email === "guest" ? "Guest" : p.email))));
      })) : h("p", { class: "note" }, "People show here once they have opened version 9.")]),
      K.card9("Who may open the app", "log-in", [h("p", { class: "note" }, "Everybody the company file in Google Drive is shared with. The owner adds and removes them."), h("div", null, btn("Open the team settings", "settings", function () { K.nav("settings"); }, "small"))])));
  }
  K.pages9.team = function () { var t = T.by.team, r = (teamRoot = h("div", { class: "stack" })); return { title: function () { return t.name; }, sub: function () { return t.hint; }, el: r, refresh: function () { drawTeam(r); } }; };
  var HF = { who: "All", q: "" };
  K.pages9.history = function () {
    var t = T.by.history, root = h("div", { class: "stack" }), list = h("div", { class: "stack" }), chips = h("div"), q = h("input", { class: "search", type: "search", id: "hist-q", placeholder: "Search a number, a name or an item", "aria-label": "Search the changes", oninput: K.typed(function (v) { HF.q = v; }, draw) });
    function draw() {
      var all = Y.changes(3000), names = []; all.forEach(function (x) { var n = K.nameOf(x.b); if (n && names.indexOf(n) < 0) names.push(n); });
      K.fill(chips, names.length > 1 ? K.chipRow(["All"].concat(names), HF.who, function (v) { HF.who = v; draw(); }) : null);
      var w = HF.q.trim().toLowerCase(), l = all.filter(function (x) { if (HF.who !== "All" && K.nameOf(x.b) !== HF.who) return false; var c = x.path.split("/"); x.name = K.label9(c[0], K.byId(S[c[0]] || [], c[1]) || {}); if (x.gone && x.f && x.f[0] && x.a === "delete") x.name = x.f[0]; return !w || [x.name, (x.f || []).join(" "), K.nameOf(x.b)].join(" ").toLowerCase().indexOf(w) >= 0; }), p = K.paged(l, "hist9", 30, HF.who + w, draw, list), last = "", out = [];
      p.rows.forEach(function (x) {
        var d = K.iso(new Date(x.t)); if (d !== last) { last = d; out.push(h("section", { class: "box" }, h("h2", null, K.longDate(d)), h("ul", { class: "hist9" }))); }
        out[out.length - 1].lastChild.append(h("li", null, face(x.b), h("div", null, h("button", { class: "link", type: "button", style: "padding:0;text-align:left;color:inherit", onclick: function () { K.openRec(x.path); } }, x.name), h("br"), h("small", null, K.nameOf(x.b) + " " + (DID[x.a] || "changed it") + ", " + new Date(x.t).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })), x.a !== "add" && x.a !== "delete" && (x.f || []).length ? h("ul", null, x.f.slice(0, 4).map(function (y) { return h("li", null, y); })) : null)));
      });
      K.fill(list, out.length ? out : h("div", { class: "empty" }, all.length ? "Nothing matches." : "No change is written down yet. Names are kept from version 9 on."), p.bar);
    }
    root.append(q, chips, list);
    return { title: function () { return t.name; }, sub: function () { return t.hint; }, el: root, refresh: draw };
  };
  Y.setNotes(K.notes9);
});

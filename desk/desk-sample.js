/* ==========================================================
   SAMPLE RECORDS of the guest login, new in version 9
   Only the guest login uses this file. The real desk never puts a record from here into J Fire's data.
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var T = K.T9, plus = T.plus;
  K.sample9 = function (old) {
    var ops = [], stamp = function (d, hh, mm) { var x = K.parse(d); x.setHours(hh || 10, mm || 0); return x.getTime(); },
      R = "ravi@example.com", M = "meena@example.com", Kt = "karthik@example.com", G = "guest", iso0 = function (t) { return new Date(t).toISOString(); };
    /* h: who did it and when, newest first */
    function put(path, d, h) { ops.push({ path: path, d: d, h: h || null }); }
    function by(d, mail, hh, mm) { return { t: stamp(d, hh, mm), b: mail, a: "add", f: [] }; }
    function ch(d, mail, f, hh, mm) { return { t: stamp(d, hh, mm), b: mail, a: "change", f: f }; }
    function work(id, tool, d, h) { h = h || [by(d.date || plus(-5), M, 11)]; put("work/g-" + id, Object.assign({ tool: tool, created: iso0(h[h.length - 1].t) }, d), h); }
    [[G, "Guest"], [R, "Sample Ravi"], [M, "Sample Meena"], [Kt, "Sample Karthik"]].forEach(function (p) { if (p[0] !== G) put("people/" + K.peopleId(p[0]), { email: p[0], name: p[1] }); });
    var C = { mill: ["Sample Textile Mills", "12, Sample Street, Avinashi Road, Coimbatore", "33AAAAA1111A1Z5", "00000 00001"], school: ["Example Matric School", "Example Road, Annur, Coimbatore", "33AAAAA2222A1Z5", "00000 00003"], flat: ["Demo Heights Apartments", "Demo Nagar, Coimbatore", "", "00000 00002"], food: ["Trial Foods", "Trial Estate, Palakkad, Kerala", "32AAAAA3333A1Z5", "00000 00004"] },
      cust = function (k) { return { custName: C[k][0], custAddress: C[k][1], custGstin: C[k][2], custPhone: C[k][3] }; };
    /* a quotation and an invoice in the new form: title, sections, supply and erection rate */
    var sys = [
      { sec: true, desc: "FIRE PUMP ROOM, EXTERNAL & INTERNAL FIRE HYDRANT ACCESSORIES" },
      { desc: "Electrical main hydrant pump\nHorizontal end suction pump, 2280 LPM at 70 m head\nwith 50 HP motor, base frame and coupling", hsn: "8413", qty: 1, unit: "No", rate: 185000, erate: 14000, gst: 18 },
      { desc: "Jockey pump\n180 LPM at 70 m head with 7.5 HP motor", hsn: "8413", qty: 1, unit: "No", rate: 42000, erate: 4500, gst: 18 },
      { desc: "Butterfly valve, 150 mm, PN 16", hsn: "8481", qty: 6, unit: "Nos", rate: 5200, erate: 600, gst: 18 },
      { sec: true, desc: "INTERNAL FIRE HYDRANT SYSTEM" },
      { desc: "MS pipe, 100 mm, heavy class\nwith fittings, supports and painting", hsn: "7306", qty: 120, unit: "Mtr", rate: 980, erate: 260, gst: 18 },
      { desc: "Single headed hydrant valve, 63 mm, gun metal", hsn: "8481", qty: 8, unit: "Nos", rate: 3400, erate: 350, gst: 18 },
      { sec: true, desc: "INSTALLATION, TESTING AND COMMISSIONING" },
      { desc: "Pressure test, commissioning and handing over", hsn: "9954", qty: 1, unit: "Job", rate: 0, erate: 25000, gst: 18 }
    ];
    put("invoices/g-q5", Object.assign({ docType: "QUOTATION", no: "QT/5", date: plus(-2), terms: "50% ADVANCE", gstMode: "Auto", status: "Unpaid", validTill: plus(28), subject: "Quotation for the automatic fire hydrant system at your mill", heading: "AUTOMATIC FIRE HYDRANT SYSTEM", layout: "supply", items: sys, notes: "", tc: "" }, cust("mill")), [ch(plus(-1), R, ["items", "total"], 16, 20), by(plus(-2), M, 11, 5)]);
    put("invoices/g-i8", Object.assign({ docType: "TAX INVOICE", copy: "(Original Copy)", no: "JF/8", date: plus(-1), terms: "CREDIT BILL", gstMode: "Auto", status: "Unpaid", heading: "FIRE EXTINGUISHERS", layout: "supply", items: [{ sec: true, desc: "GROUND FLOOR" }, { itemId: "s01", desc: "ABC Fire Extinguisher, Cap. 6 kg (New)", hsn: "8424", qty: 6, unit: "Nos", rate: 1500, erate: 80, gst: 18 }, { sec: true, desc: "FIRST FLOOR" }, { itemId: "s04", desc: "CO2 Fire Extinguisher", hsn: "8424", qty: 2, unit: "Nos", rate: 4200, erate: 120, gst: 18 }], notes: "", tc: "" }, cust("flat")), [by(plus(-1), Kt, 15, 40)]);
    /* staff and the rest */
    [["ravi", "Sample Ravi", "Technician", "Field", 24000, 2000, "Yes"], ["meena", "Sample Meena", "Accounts", "Accounts", 22000, 1500, "Yes"], ["karthik", "Sample Karthik", "Sales", "Sales", 26000, 3000, "Yes"]].forEach(function (s) { work("st-" + s[0], "staff", { name: s[1], work: s[2], team: s[3], phone: "00000 00000", date: plus(-400), basic: s[4], extra: s[5], pf: s[6], esi: "No", cut: 0, stage: "Active" }, [by(plus(-90), G)]); });
    work("sup1", "suppliers", { name: "Sample Pump House", phone: "00000 00011", email: "pumps@example.com", address: "Sample Road, Coimbatore", gstin: "33AAAAA4444A1Z5", small: "Yes" });
    work("pl1", "places", { name: "Workshop store", kind: "Godown", address: "Sample Street", person: "g-st-ravi" });
    work("pl2", "places", { name: "Service van", kind: "Vehicle", person: "g-st-ravi" });
    work("pr1", "projects", Object.assign({ name: "Hydrant system, Sample Textile Mills", date: plus(-10), due: plus(45), amount: 540000, person: "g-st-ravi", stage: "In progress" }, cust("mill")), [ch(plus(-3), R, ["step"], 9, 30), by(plus(-10), Kt, 12)]);
    work("or1", "orders", Object.assign({ no: "SO/1", date: plus(-4), due: plus(6), ref: "PO 118", project: "g-pr1", lines: [{ sec: true, desc: "FIRE EXTINGUISHERS" }, { itemId: "s01", desc: "ABC Fire Extinguisher, Cap. 6 kg (New)", qty: 10, unit: "Nos", rate: 1500, gst: 18 }], layout: "supply", stage: "Packed" }, cust("mill")), [ch(plus(-1), R, ["step"], 17, 10), by(plus(-4), Kt, 10, 25)]);
    work("po1", "po", { no: "PO/1", supplier: "Sample Pump House", phone: "00000 00011", address: "Sample Road, Coimbatore", gstin: "33AAAAA4444A1Z5", date: plus(-2), due: plus(5), lines: [{ desc: "Hydrant pump, 50 HP", qty: 1, unit: "No", rate: 142000, gst: 18, hsn: "8413" }], stage: "Waiting" }, [by(plus(-2), R, 12, 15)]);
    work("rq1", "rfq", { no: "RQ/1", supplier: "Sample Pump House", date: plus(-6), due: plus(-1), parts: [{ desc: "Butterfly valve, 150 mm", qty: 6, unit: "Nos" }], offer: 24600, stage: "Received" }, [ch(plus(-1), M, ["their price", "step"], 13), by(plus(-6), R)]);
    [["Send the pump data sheet to the mill", "karthik", 1, "Urgent", "To do", "g-pr1"], ["Check the pipe route on site", "ravi", 2, "Normal", "In progress", "g-pr1"], ["File the GST papers of the month", "meena", 9, "Normal", "To do", ""]].forEach(function (x, n) { work("tk" + n, "tasks", { name: x[0], person: "g-st-" + x[1], due: plus(x[2]), weight: x[3], stage: x[4], project: x[5], custName: x[5] ? C.mill[0] : "" }, [by(plus(-2), n ? R : M, 9 + n, 12)]); });
    work("hd1", "helpdesk", Object.assign({ name: "Panel shows a fault in zone 2", kind: "Not working", weight: "Urgent", person: "g-st-ravi", due: plus(1), stage: "In progress" }, cust("school")), [ch(plus(-1), R, ["step"], 18, 5), by(plus(-1), M, 11, 45)]);
    work("lv1", "leave", { person: "g-st-karthik", fromDay: plus(4), until: plus(5), kind: "Casual", note: "Family function", stage: "Waiting" }, [by(plus(-1), Kt, 9, 20)]);
    work("cl1", "claims", { person: "g-st-ravi", cat: "Travel and fuel", amount: 640, text: "Fuel to Palakkad and back", date: plus(-2), stage: "Approved" }, [ch(plus(-1), G, ["step"], 12), by(plus(-2), R, 19)]);
    work("ve1", "vehicles", { name: "Service van", number: "TN 00 AA 0000", person: "g-st-ravi", insurance: plus(38), fitness: plus(210), service: plus(12), km: 48200 });
    work("as1", "assets", { name: "Refilling machine", cost: 85000, rate: 15, date: plus(-500), mode: "We had it before", where: "Workshop", service: plus(20), every: 6 });
    work("ts1", "timesheets", { person: "g-st-ravi", project: "g-pr1", date: plus(-3), hours: 6, rate: 450, what: "Pipe route and supports", stage: "Open" });
    work("sp1", "prices", { custName: C.mill[0], itemId: "s01", itemName: "ABC Fire Extinguisher, Cap. 6 kg (New)", amount: 1420, until: plus(120) });
    work("nt1", "notices", { name: "Office closed on 1 January", text: "Field team works as planned", date: plus(-1), until: plus(3), link: "" }, [by(plus(-1), G, 9)]);
    /* who changed the records of version 8 */
    [["items/s01", M, "price", -6], ["items/s30", Kt, "price", -9], ["customers/g-mill", M, "phone", -14], ["invoices/g-i7", R, "", -6], ["receipts/g-7", M, "", -1]].forEach(function (x) { ops.push({ path: x[0], d: old.filter(function (o) { return o.path === x[0]; })[0].d, h: [x[2] ? ch(plus(x[3]), x[1], [x[2]], 14, 30) : by(plus(x[3]), x[1], 14, 30)] }); });
    window.JF_GUEST_ON = [{ e: R, p: "visits", t: Date.now() - 40000, on: true }, { e: M, p: "receipts", t: Date.now() - 65000, on: true }, { e: Kt, p: "quotes", t: Date.now() - 95 * 6e4, on: false }];
    /* a made-up UPI ID, so that the code on an invoice can be seen. No bank knows it */
    ops.push({ path: "settings/desk9", d: { money: { upi: "sample@notreal", upiName: "Sample Fire Company" } } });
    return ops;
  };

  /* sample old files. They are made when somebody opens them, from sample papers with made-up names. */
  var F9 = null, XL = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  function old9(type, no, date, who, title, lines) {
    var r = { docType: type, no: no, date: date, custName: who, custAddress: "Sample Street, Coimbatore", layout: "simple", heading: title, items: lines.map(function (l) { return l.length === 1 ? { sec: true, desc: l[0] } : { desc: l[0], qty: l[1], unit: l[2], rate: l[3], gst: 18 }; }) };
    return function () { return K.pdfInvoice(r).d.output("blob"); };
  }
  function photo9(sky, wall, word) {
    return function () {
      var c = document.createElement("canvas"), g = c.getContext("2d"); c.width = 1280; c.height = 960;
      g.fillStyle = sky; g.fillRect(0, 0, 1280, 960); g.fillStyle = wall; g.fillRect(0, 210, 1280, 560); g.fillStyle = "#8b8f95"; g.fillRect(0, 770, 1280, 190);
      g.fillStyle = "#c4161c"; [220, 620, 1010].forEach(function (x) { g.beginPath(); g.roundRect(x, 400, 110, 300, 46); g.fill(); g.fillRect(x + 38, 350, 34, 60); });
      g.fillStyle = "#1c1d20"; [220, 620, 1010].forEach(function (x) { g.fillRect(x + 18, 336, 74, 20); g.fillRect(x + 104, 360, 12, 150); });
      g.fillStyle = "#fff"; [220, 620, 1010].forEach(function (x) { g.fillRect(x + 14, 520, 82, 84); });
      g.fillStyle = "#c4161c"; g.fillRect(0, 250, 1280, 26); g.fillStyle = "#fff"; g.font = "700 46px Arial"; g.fillText(word, 40, 920);
      return new Promise(function (ok) { c.toBlob(ok, "image/jpeg", 0.85); });
    };
  }
  K.guestFiles9 = function (folder) {
    if (!F9) {
      var d = function (n) { return new Date(Date.now() - n * 864e5).toISOString(); }, day = function (n) { return K.iso(new Date(Date.now() - n * 864e5)); }, dir = "application/vnd.google-apps.folder", pdf = "application/pdf";
      F9 = [
        { id: "of1", name: "Sample bills 2024-25", mimeType: dir, modifiedTime: d(300) }, { id: "of2", name: "Sample site photos", mimeType: dir, modifiedTime: d(120) },
        { id: "o1", name: "Sample old quotation.pdf", mimeType: pdf, size: 184320, modifiedTime: d(210), blob: old9("QUOTATION", "SQ/118", day(210), "Sample Textile Mills", "Fire hydrant system", [["Pump room"], ["Fire hydrant pump, 45 m head", 1, "No.", 48500], ["Butterfly valve, 100 mm", 4, "Nos", 2150], ["Ground floor"], ["Hose reel drum, 30 m", 3, "Nos", 4600]]) },
        { id: "o2", name: "Sample price list.xlsx", mimeType: XL, size: 9200, modifiedTime: d(260), blob: function () { var g = K.xgrid("Prices", [40, 12, 14]); ["Item", "Unit", "Price"].forEach(function (x, i) { g.put(1, i, x, "red"); }); [["ABC extinguisher 6 kg", "Nos", 1450], ["CO2 extinguisher 4.5 kg", "Nos", 4100], ["Hose box, single door", "Nos", 1850], ["Smoke detector", "Nos", 880]].forEach(function (r, n) { r.forEach(function (x, i) { g.put(n + 2, i, x, typeof x === "number" ? "n" : "t"); }); }); return K.xlsx([g]); } },
        { id: "o3", name: "Sample site photo.jpg", mimeType: "image/jpeg", size: 241172, modifiedTime: d(330), blob: photo9("#cfe0ee", "#ece4d6", "Sample photo") },
        { id: "o4", name: "Sample visit notes.txt", mimeType: "text/plain", size: 210, modifiedTime: d(95), blob: function () { return new Blob(["Sample visit notes\n\nGround floor: two extinguishers need a refill.\nPump room: pressure is right, 7 kg.\nNext visit: after three months."], { type: "text/plain" }); } },
        { id: "o5", in: "of1", name: "Sample bill 031.pdf", mimeType: pdf, size: 171200, modifiedTime: d(420), blob: old9("TAX INVOICE", "SB/31", day(420), "Trial Foods", "Refilling", [["Refilling"], ["ABC powder refill, 6 kg", 12, "Nos", 420]]) },
        { id: "o6", in: "of1", name: "Sample bill 032.pdf", mimeType: pdf, size: 172500, modifiedTime: d(405), blob: old9("TAX INVOICE", "SB/32", day(405), "Demo Mall", "Fire alarm system", [["First floor"], ["Smoke detector with base", 24, "Nos", 900], ["Hooter", 4, "Nos", 1150]]) },
        { id: "o7", in: "of1", name: "Sample bill 033.pdf", mimeType: pdf, size: 169800, modifiedTime: d(380), blob: old9("TAX INVOICE", "SB/33", day(380), "Example Matric School", "Extinguishers", [["Ground floor"], ["ABC extinguisher, 6 kg", 8, "Nos", 1500]]) },
        { id: "o8", in: "of2", name: "Sample pump room.jpg", mimeType: "image/jpeg", size: 238000, modifiedTime: d(121), blob: photo9("#dfe5ea", "#cdd5dd", "Pump room, sample") },
        { id: "o9", in: "of2", name: "Sample corridor.jpg", mimeType: "image/jpeg", size: 236500, modifiedTime: d(120), blob: photo9("#e9ecee", "#f3efe7", "Corridor, sample") }
      ];
      F9.forEach(function (f) { f.owners = [{ displayName: "Sample Meena" }]; });
    }
    return F9.filter(function (f) { return (f.in || "") === (folder || ""); });
  };
  /* the guest can try it with files of their own. They stay in the memory of this page only. */
  K.guestAdd9 = function (files, folder) {
    K.guestFiles9();
    files.forEach(function (f, n) { F9.push({ id: "g" + Date.now() + n, in: folder || "", name: f.name, mimeType: f.type, size: f.size, modifiedTime: new Date(f.lastModified || Date.now()).toISOString(), blob: f, owners: [{ displayName: "Guest" }] }); });
  };
});

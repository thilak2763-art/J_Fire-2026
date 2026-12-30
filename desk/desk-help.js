/* ==========================================================
   DESK HELP, new in version 9
   The user guide with pictures, the questions and answers, Report a bug, and Contact us.
   Both mails open in the person's own mail app, and the person sends them. Nothing goes out by itself.
   The pictures are in the folder guide. They show sample records only. The answers and the guide are plain lists below, so they are easy to change.

   PARTS
   1  The guide
   2  Questions and answers
   3  Report a bug, contact us
   4  The pages
   ========================================================== */
(window.JF_PARTS = window.JF_PARTS || []).push(function (K) {
  "use strict";
  var h = K.h, ic = K.ic, btn = K.btn, MAIL = "trexark27@gmail.com", APP = "J Fire Desk";

  /* ---------- 1. THE GUIDE ----------
     icon, title, one line, then the steps: [picture, title, text]. The picture is guide/<name>.webp */
  var GUIDE = [
    ["house", "Home", "What waits today, in one look", [
      ["home", "One screen for the whole day", "On top: the money still to collect and the two tasks that matter most. Below: this month's money, the calendar, and eight tools with their names. Press anything to open it."],
      ["widget", "Change a widget", "On a phone, press a widget and hold it. You can change it, move it to the top or take it out. Settings, then Home, shows all widgets in a list."],
      ["alltools", "Find any tool", "The round button at the bottom right opens all tools. The ones you use most stand first. You can also type a name."],
      ["menu", "The menu", "On a phone, press the round button with your letter. Create, calendar, who is online, history, settings and help are there."]
    ]],
    ["file-pen-line", "Quotations", "Make one, send it, turn it into work", [
      ["quotes", "The list", "Eight quotations stand on a page. The arrows, or a swipe, bring the next ones. The red button shows only the sent or the accepted ones. Press a tile to see every button for it."],
      ["quote", "Fill in a quotation", "Press New quotation. Choose the customer, the title and the section headings. Each line has a supply rate and an erection rate. Items come from your list, with their price."],
      ["view", "See it before it goes out", "View stands at the top and at the bottom of every form. It shows the paper as the customer gets it, also before you save."],
      ["share", "Save and share", "Save keeps it. Share saves it first, then gives you PDF, Excel, a download, mail or WhatsApp."],
      ["accepted", "When the customer says yes", "Press Make order on the tile, or Make invoice. The quotation then reads Accepted, and nothing has to be typed again."]
    ]],
    ["receipt-indian-rupee", "Invoices and payments", "Bill the work and collect the money", [
      ["bills", "The list", "Unpaid, part paid and paid ones have their own colour. Late ones are red. Add payment stands on every open invoice."],
      ["payment", "Write down a payment", "Type the amount and how it came. Tax that the customer cut has its own box. The invoice changes to part paid or paid by itself."],
      ["collect", "Remind a customer", "To collect shows who has not paid and how late it is. Remind opens a ready message for WhatsApp or mail. You read it and send it."]
    ]],
    ["upload", "Old papers", "Bring in what you made before the app", [
      ["old", "Upload a PDF, a photo or an Excel file", "Press Upload an old one on the page Quotations or Invoices. The number, date, customer, items and prices are read on your own phone or computer, and saved."],
      ["check", "Check what was hard to read", "What was not clear is marked: compare it with the paper and correct it. A bill that a supplier made out to you goes to your purchases, not to your sales."],
      ["files", "The file itself is kept as it is", "The PDF, photo or Excel file goes to Old files in your Google Drive, unchanged. Files shows it, and you can download it in its own format again."]
    ]],
    ["boxes", "Items and stock", "Prices, spares and what is on the shelf", [
      ["items", "Items and prices", "Every item has a supply rate, an erection rate, GST and HSN. Change prices lets you type them one after the other."],
      ["stock", "Stock", "Purchases add, invoices and challans take away. Count stock puts the number right. An item that runs low shows on Home."]
    ]],
    ["calendar-days", "Work and service", "Visits, AMC, tasks and dates", [
      ["today", "Today", "All tasks of the day, with the late ones first. A tick takes a task off the list."],
      ["calendar", "Calendar", "Invoices are blue, quotations red, billing green. Press a day to see what was done and what comes."],
      ["amc", "AMC and visits", "Each contract shows its next service. Add visit writes the report, with a signature if you want one."]
    ]],
    ["users", "Team", "Who is here, and who changed what", [
      ["team", "Who is online", "Everybody who has the app open is shown with the page they are on."],
      ["history", "Every change has a name", "Each record shows who changed it last. History has all changes, and what stood there before."]
    ]],
    ["palette", "Look and size", "Make it yours", [
      ["look", "Dark, light or your own colour", "Settings, then Look and size. The letters turn white or black by themselves, so you can always read them."],
      ["size", "Bigger letters", "Four sizes for the whole app. Papers and PDFs keep their own size."]
    ]]
  ];

  /* ---------- 2. QUESTIONS AND ANSWERS ---------- */
  var ASK = [
    ["Start", [
      ["How do I log in?", "Press Continue with Google and choose the Google account that was added to the team. The first time, Google asks you to allow Drive. Tick all boxes, or the app cannot save."],
      ["How do I put the app on my phone?", "On Android, open the desk in Chrome and press Install app, or the three dots and Add to Home screen. On an iPhone, open it in Safari, press Share, then Add to Home Screen."],
      ["The icon on my phone is still the old one", "Android changes it by itself within a few days. To see it at once, take the app off the home screen and add it again. Your records stay, because they are in Google Drive."],
      ["Can I use it on a computer too?", "Yes, with the same login. A computer shows more on one page. All devices show the same records."],
      ["Who can add a new person?", "The owner of the Google Drive: Settings, then Login and team. Type the person's Gmail address there."]
    ]],
    ["Papers", [
      ["Can I see a paper before I send it?", "Yes. Press View at the top or the bottom of the form. It also works before you save."],
      ["How do I change a quotation that was already sent?", "Open it, change it and save. The older version is kept, and the paper gets the next version number."],
      ["Where do the numbers come from?", "Each kind of paper counts by itself. Settings, then Numbers and terms, is where you say which number was the last one before this app."],
      ["How do I put a price for supply and for erection?", "Each line of a quotation or invoice has two rate boxes. Leave one empty if you do not need it."],
      ["Can the customer get an Excel file?", "Yes. Press Share, then Excel. The sums in it are real formulas."],
      ["A paper shows twice with the same number", "The tile says Number used twice. Open one of them and give it the next free number."]
    ]],
    ["Old papers and files", [
      ["Which files can the app read?", "PDF, photos (JPG, PNG) and Excel. Take a photo from straight above, in good light, with the whole page in it."],
      ["Is the old file changed?", "No. It is kept in Google Drive exactly as it came. The app only writes down what it read, next to it."],
      ["Are my papers sent to another company to be read?", "No. The reading is done on your own phone or computer."],
      ["Can I keep a supplier's bill too?", "Yes. Open the purchase or the expense, and press Keep the bill. Any kind of file can be kept."],
      ["Where is a file that I uploaded?", "Files, then Old files. There are eight ways to look at a folder, and a search."]
    ]],
    ["Money", [
      ["Why does Profit say Not known?", "Some items that you sold have no purchase price yet. Type it in the item, and the profit is worked out."],
      ["Why does Balance say Not set?", "The app does not know what was in the bank at the start. Write it once: Money, Cash and bank, kind Start."],
      ["Is my GST return filed by the app?", "No. The app gives the numbers for your accountant. The filing is done on the government site."],
      ["Does it make the real e-way bill number?", "No. It prepares the details. The number comes from the government's e-way bill site."]
    ]],
    ["Saving and safety", [
      ["Where are my records?", "In one file in the Google Drive of the owner, with a PDF of every paper and an Excel file with all records. Trexark has no copy."],
      ["What happens without internet?", "You can go on working. New entries wait on the device and go to Drive when the internet is back. Do not clear the browser before that."],
      ["Somebody deleted something by mistake", "Open History to see who and when. A full backup can be put back under Company, Backup. Older versions of the file are also in Google Drive."],
      ["How do I make a backup?", "All tools, Company, Backup. It saves one file with all records. Once a month is a good habit."],
      ["I lost my phone", "Open your Google account on another device, choose Security, then Your devices, and sign that phone out. Tell the owner, so they can take the person off the team for a while."],
      ["How do I log out?", "Press the round button with your letter, then Account, then Log out. Do this on every shared computer."]
    ]],
    ["Look", [
      ["How do I change the colours?", "Settings, then Look and size. Choose dark, light or any background colour."],
      ["The letters are too small", "Settings, then Look and size. There are four sizes."],
      ["Can I change what is on Home?", "On a phone, press a widget and hold it. Or open Settings, then Home."],
      ["A tool is missing", "Somebody may have hidden it for the team. All tools, Company, Choose tools shows it again."]
    ]]
  ];

  /* ---------- 3. REPORT A BUG, CONTACT US ----------
     The mail holds the version, the page and the kind of device. No name of a customer and no amount goes in by itself. */
  var bad = "";
  addEventListener("error", function (e) { if (e.message) bad = String(e.message).replace(/["'`].*?["'`]/g, "...").slice(0, 120) + " (" + String(e.filename || "").split("/").pop() + ":" + (e.lineno || 0) + ")"; });
  addEventListener("unhandledrejection", function (e) { var r = e.reason; bad = String((r && r.name) || "Error") + " in the background"; });
  function device() { var u = navigator.userAgent, os = /Android [\d.]+/.exec(u) || /iPhone OS [\d_]+/.exec(u) || /Windows NT [\d.]+/.exec(u) || /Mac OS X [\d_]+/.exec(u) || /Linux/.exec(u) || ["Unknown"], b = /Edg\/[\d]+/.exec(u) || /OPR\/[\d]+/.exec(u) || /SamsungBrowser\/[\d]+/.exec(u) || /Firefox\/[\d]+/.exec(u) || /Chrome\/[\d]+/.exec(u) || /Version\/[\d]+/.exec(u) || [""]; return (os[0].replace(/_/g, ".") + ", " + b[0].replace("/", " ")).replace(/, $/, ""); }
  function write(kind) {
    var bug = kind === "bug", page = K.current(), t = K.T9.by[K.toolOf(page)], what = h("textarea", { id: "hp-what", rows: "4", placeholder: bug ? "What did you do, and what happened?" : "How can we help?" }), facts = [APP + ", " + (window.JF_VERSION || "").replace(/, .*/, ""), "Page: " + (/^(help|settings|guide)$/.test(page) ? K.lastPage9 || page : t ? t.name : page), device(), "Screen: " + innerWidth + " x " + innerHeight + ", " + (navigator.onLine ? "online" : "offline")].concat(bad ? ["Last message: " + bad] : []);
    function text() { return what.value.trim() + "\n\n" + (bug ? "---\n" + facts.join("\n") : ""); }
    function subject() { return APP + (bug ? ": something does not work" : ": question"); }
    function ready() { if (what.value.trim()) return true; K.toast("Write a line first", true); what.focus(); return false; }
    K.openSheet(bug ? "Report a bug" : "Contact us", h("div", { class: "stack" }, K.fld(bug ? "What went wrong?" : "Your message", what),
      bug ? h("div", { class: "facts99" }, h("b", null, "These lines go with it, so we can find the cause"), h("p", null, facts.map(function (x) { return [x, h("br")]; })), h("small", null, "No customer and no amount is in it. You can still change the mail before you send it.")) : null,
      h("p", { class: "note" }, "It goes to " + MAIL + ". Your mail app opens, and you press Send there.")), { guard: false, foot: [
      btn("Copy", "copy", async function () { if (!ready()) return; try { await navigator.clipboard.writeText("To: " + MAIL + "\n" + subject() + "\n\n" + text()); K.toast("Copied. Paste it into a mail to " + MAIL); } catch (e) { K.toast("Copying is not allowed here", true); } }),
      K.PHONE ? null : btn("Gmail", "mail", function () { if (ready()) window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(MAIL) + "&su=" + encodeURIComponent(subject()) + "&body=" + encodeURIComponent(text()), "_blank", "noopener"); }, "grow"),
      btn("Open my mail app", "send", function () { if (ready()) location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(subject()) + "&body=" + encodeURIComponent(text()); }, "primary grow")] });
    setTimeout(function () { what.focus(); }, 60);
  }

  /* ---------- 4. THE PAGES ---------- */
  function row(icon, t, s, go) { return h("button", { type: "button", onclick: go }, h("i", null, ic(icon)), h("span", null, h("b", null, t), h("small", null, s))); }
  K.helpPanel = function () {
    return h("div", { class: "me9 help9" }, row("book-open", "User guide", "With pictures of every main page", function () { K.nav("guide"); }), row("circle-question-mark", "Questions", "Answers to what people ask most", function () { K.nav("help"); }),
      row("bug", "Report a bug", "Something does not work", function () { write("bug"); }), row("send", "Contact us", MAIL, function () { write("ask"); }));
  };
  K.pages9.help = function () {
    var root = h("div", { class: "stack" }), out = h("div", { class: "asks9 stack" }), q = h("input", { type: "search", class: "search", id: "help-q", placeholder: "Search the answers", "aria-label": "Search the answers" });
    function draw() {
      var w = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), hit = function (x) { var s = (x[0] + " " + x[1]).toLowerCase(); return w.every(function (y) { return s.indexOf(y) >= 0; }); }, n = 0;
      K.fill(out, ASK.map(function (g) { var l = g[1].filter(hit); n += l.length; return l.length ? h("section", { class: "box ask9" }, h("h2", null, g[0]), l.map(function (x) { return h("details", w.length ? { open: true } : null, h("summary", null, x[0], ic("chevron-down")), h("p", null, x[1])); })) : null; }), n ? null : h("p", { class: "note" }, "No answer has these words. Contact us, and we answer by mail."));
    }
    q.addEventListener("input", draw); root.append(K.helpPanel(), q, out);
    return { title: function () { return "Help"; }, sub: function () { return "Guide, questions, bug report, contact"; }, el: root, refresh: function () { if (!out.childElementCount) draw(); } };
  };
  function big(src, t) { K.openSheet(t, h("img", { class: "gbig9", src: src, alt: t }), { guard: false, wide: true }); }
  K.pages9.guide = function () {
    var root = h("div", { class: "stack" }), at = 0;
    function draw() {
      var g = GUIDE[at], go = function (n) { return function () { at = n; draw(); scrollTo(0, 0); }; };
      K.fill(root, h("div", { class: "gtabs9", role: "group", "aria-label": "Parts of the guide" }, GUIDE.map(function (x, i) { return h("button", { type: "button", "aria-pressed": String(i === at), onclick: go(i) }, ic(x[0]), h("span", null, x[1])); })),
        h("section", { class: "gpart9" }, h("header", null, h("h2", null, g[1]), h("p", null, g[2])), h("ol", null, g[3].map(function (s, i) { var src = "guide/" + s[0] + ".webp"; return h("li", null, h("button", { type: "button", "aria-label": "Show the picture larger: " + s[1], onclick: function () { big(src, s[1]); } }, h("img", { src: src, alt: s[1], width: "360", height: "694", loading: i > 1 ? "lazy" : "eager", decoding: "async" })), h("div", null, h("em", null, i + 1), h("h3", null, s[1]), h("p", null, s[2]))); }))),
        h("div", { class: "bar" }, at ? btn(GUIDE[at - 1][1], "arrow-left", go(at - 1)) : null, at < GUIDE.length - 1 ? btn("Next: " + GUIDE[at + 1][1], "arrow-right", go(at + 1), "primary") : btn("Questions and answers", "circle-question-mark", function () { K.nav("help"); }, "primary")));
      var on = root.querySelector('.gtabs9 [aria-pressed="true"]'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 60;
    }
    return { title: function () { return "User guide"; }, sub: function () { return "The pictures show sample records"; }, el: root, refresh: function () { if (!root.childElementCount) draw(); } };
  };
  K.guideShots9 = function () { return [].concat.apply([], GUIDE.map(function (g) { return g[3].map(function (s) { return s[0]; }); })); };
});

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
      ["home", "Home", "On top stand the logo, the time and the weather. Below them are your main tools, what is to collect, the tasks of today, the calendar and the small tools. Further down is the dashboard with charts. Press the round letter on top for your account, History and Help."],
      ["widget", "Choose your main tools", "Press and hold one of the tiles on Home, or open Settings, Look and Home, Home. Then press Choose your main tools. Tap a tool to put its tile on Home, and tap it again to take it off. The number is its place. Press Done to keep it."],
      ["create", "Make something new", "On a phone, press the round red button beside the bar at the bottom. On a computer, Create stands on top. Choose a quotation, an invoice, a payment, an item and more. Each has its own picture."],
      ["select", "Select several at once", "Press and hold one row or tile, then tap the others. At the bottom stand Share and Delete, and for items also Move and Edit price. Only an admin sees Delete. It asks first, and Undo brings everything back for a few seconds. On a computer press Select, or hold Ctrl and click."],
      ["boxes", "Change Home and the dashboard", "Press Edit. Pull a box by the sign with four arrows, or pull its corner to change the size. The cross takes it out, and Add a box brings charts, stock, service, notes and more. As at the start brings the first Home back. Your Home changes for you only."],
      ["top", "The small tile on top", "Day or night, saved in Drive, and what needs attention. Press one to change it or to see more."],
      ["alltools", "Find any tool", "All tools shows 30 tools in six groups, five in a row. The glass on top finds one by its name. The button beside it opens Choose tools, where an admin shows or hides a tool for the team. A hidden tool keeps its records. The bars beside a group open its chart."],
      ["chart", "Charts of everything", "Press Chart above a list, or the button with the bars beside a category. Choose day, week, month or year. Press a bar to see its numbers. Money in and out, sales less costs, items sold, visits and more stand in the line on top."],
      ["ai", "Your assistant", "Press the green dinosaur in the bar at the bottom, on any page. It says what the page is for. Ask who has to pay, what is low or where a tool is. It answers that by itself, without any AI. For other questions choose a free AI under Settings, AI assistant, and type its key there yourself. You can also change its name. Amounts, phone numbers and mail addresses are taken out before an AI is asked."],
      ["menu", "The menu", "On a phone, press the round button with your letter. Create, calendar, who is online, history, settings and help are there."]
    ]],
    ["building", "Your company", "Fit the app to your business", [
      ["kinds", "What kind of business", "Settings, then Company, then Your business. Ten short questions choose the item details, the units, the headings and the tools. You can change an answer at any time."],
      ["design", "Your own paper", "Settings, then Papers, then Design of papers. Under Look you upload a letterhead and pick one of three designs made from it, or choose the logo, colours, shapes and letters yourself. Under Columns and Sections you hide, rename or add what a paper prints. The sample changes while you choose."],
      ["paper", "Paper sizes", "Settings, then Papers, then Paper sizes. A4, A5, letter, a till roll or your own size for each kind of paper. A long bill goes on to a second page with its headings again."],
      ["lang", "Your language", "Settings, then Look and Home, then Language. The screen can be in English, Tamil, Hindi, Telugu or Kannada. A paper can carry a second language under the English."]
    ]],
    ["file-pen-line", "Quotations", "Make one, send it, turn it into work", [
      ["quotes", "The list", "Each quotation is one row, and the page moves with your finger. The line of buttons above it moves sideways: All, Chart, View and share, and the other buttons of the page. Press a row to see everything for it, or its round button for the quick steps."],
      ["quote", "Fill in a quotation", "Press New quotation. Choose the customer, the title and the section headings. Each line has one rate. When a job needs it, press Supply, Erection or Both above the items. Items come from your list, with their price."],
      ["view", "See it before it goes out", "View stands at the top and at the bottom of every form. It shows the paper as the customer gets it, also before you save."],
      ["share", "Save and share", "Save keeps it. View and share gives you the same six ways everywhere: view, save, print, mail, WhatsApp and download. Mail and WhatsApp open with the words ready, and you press send there."],
      ["accepted", "When the customer says yes", "Press the round button of the row, then Order, or open the quotation and press Make invoice. The quotation then reads Accepted, and nothing has to be typed again."]
    ]],
    ["receipt-indian-rupee", "Invoices and payments", "Bill the work and collect the money", [
      ["bills", "The list", "Unpaid, part paid and paid ones have their own colour. Press the round button of a row for Pay. The button with the arrows sorts by date, amount or name, and the search also looks inside the bills."],
      ["payment", "Write down a payment", "Type the amount and how it came. When a part came by UPI and a part in cash, press Paid in one more way. Each part keeps its transaction ID, cheque number or bank."],
      ["upi", "A UPI code on the invoice", "Settings, then Money, then UPI code: write your UPI ID once. Each open invoice then prints a code with the amount still to pay. The customer scans it with any UPI app."],
      ["collect", "Remind a customer", "To collect shows who has not paid and how late it is. Remind opens a ready message for WhatsApp or mail. You read it and send it."]
    ]],
    ["upload", "Old papers", "Bring in what you made before the app", [
      ["old", "Upload a paper and choose what it becomes", "Press Upload a paper on the page Quotations or Invoices, for a PDF, a photo, an Excel or a Word file. Then choose: quotation, proforma, tax invoice, bill of supply, challan, order or purchase. Only the content is taken. The new paper gets its own number and today's date, and it is saved when you press Save. Keep it as the old paper saves it with its own number and date."],
      ["check", "Check what was hard to read", "What was not clear is marked: compare it with the paper and correct it. A bill that a supplier made out to you goes to your purchases, not to your sales."],
      ["files", "The file itself is kept as it is", "The PDF, photo or Excel file goes to Old files in your Google Drive, unchanged. Files shows it, and you can download it in its own format again."]
    ]],
    ["boxes", "Items and stock", "Prices, spares and what is on the shelf", [
      ["items", "Items by category", "Ten categories stand on top, such as Extinguishers, Refilling and Fire alarm. Press one to see only its items, and press it again for all. The app suggests the category from the name when you add an item. Settings, then Items and tools, then Item categories is where you add, rename or take out a category or a part."],
      ["own", "Add your own", "Open any record and press Add your own detail: a name and what it is, a note, a photo or a PDF. In many lists of choices the last line is Add your own. Such a choice then stands there for everybody."],
      ["stock", "Stock", "Purchases add, invoices and challans take away. Count stock puts the number right. An item that runs low shows on Home."],
      ["list", "Long lists, your way", "Items and stock start with five in a row. The button with the sliders on Items holds sort, filter, share, change prices, and the looks list, small boxes and cards. Each page remembers your choice."],
      ["photos", "Photos", "Items, stock, godowns, visits and projects can keep photos. They are made small first, and go to Google Drive."],
      ["additems", "Add items from a picture or PDF", "On the page Items press the red plus, then Upload a file, and choose a photo, PDF, Excel, Word or CSV list. Look through what was read, correct it, and press Add. Nothing is saved before that. Prices that are in your list change only when an admin ticks them."],
      ["asks", "Who may change items", "Everybody on the team can add items. Only an admin changes or deletes what is in the list. An admin can switch adding off under Settings, Items and tools, Who changes items. Then the others press Ask for an item, and an admin says yes or no."],
      ["label", "Bar codes and labels", "Scan with the phone's camera, or with a scanner on the computer. Labels prints a sheet with the codes of your items."]
    ]],
    ["landmark", "Bank, books, GST and Tally", "For you and your accountant", [
      ["bank", "Check your bank account", "Account checks reads the file your bank gives you. Lines it knows are ticked by themselves. For the others, say once what they were."],
      ["quick", "Quick entry", "All kinds of vouchers on one page, with the keys F4 to F9 on a computer. After Save the next one is ready."],
      ["close", "Close a month", "Account books, then Close a month. Nobody can change its bills after that, unless an admin opens it again."],
      ["gst", "GST file of the month", "GST gives an Excel file with the sheets your accountant needs for the return, and shows what to check first."],
      ["tally", "To Tally and from Tally", "Tally makes two files to import in TallyPrime. It also reads a file that Tally gives you, and skips what is already here."]
    ]],
    ["calendar-days", "Work and service", "Visits, AMC, tasks and dates", [
      ["today", "Today", "All tasks of the day, with the late ones first. A tick takes a task off the list."],
      ["calendar", "Calendar", "Invoices are blue, quotations red, billing green. Press a day to see what was done and what comes."],
      ["amc", "AMC and visits", "Each contract shows its next service, what it covers, if spare parts are included, and its renewal date. Add visit writes the report: what was found, how serious it is, the work done, photos and the signature. Press Quotation on a visit with a fault, and the quotation opens filled in."],
      ["units", "A card for each extinguisher", "Its number, place, next refill, next pressure test and end of life, and a code to stick on it. Scan the code on the next visit to open the card."]
    ]],
    ["users", "Team", "Who is here, and who changed what", [
      ["team", "Who is online", "Everybody who has the app open is shown with the page they are on."],
      ["history", "Every change has a name", "Each record shows who changed it last. History has all changes, and what stood there before."],
      ["approve", "Approval before a paper goes out", "It is off until an admin switches it on in Settings, Team and approvals, Approvals. A paper without a yes prints DRAFT and cannot be sent."]
    ]],
    ["palette", "Look and settings", "Make it yours", [
      ["setcats", "Every setting has its place", "Settings shows its categories as tiles. More pages holds History, Backup, Branches, Bring in a list and the company page. Open one and press the setting you want, or type a word under Find a setting."],
      ["look", "Dark, light or any colour", "Settings, then Look and Home, then Colours and background. The desk starts dark, with soft glass curves behind every page. Pick Light, Dark or Full colour, and any background colour. Black and cream, and Plain, are there too. The letters turn white or black by themselves, so you can always read them."],
      ["size", "Bigger letters", "Four sizes for the whole app. Papers and PDFs keep their own size."]
    ]]
  ];

  /* ---------- 2. QUESTIONS AND ANSWERS ---------- */
  var ASK = [
    ["Start", [
      ["How do I log in?", "Press Continue with Google and choose the Google account that was added to the team. The first time, Google asks you to allow Drive. Tick all boxes, or the app cannot save."],
      ["How do I put the app on my phone?", "Settings, then Look and Home, then Install on this phone. On Android one press does it. On an iPhone, open the desk in Safari, press Share, then Add to Home Screen."],
      ["The icon on my phone is still the old one", "Android changes it by itself within a few days. To see it at once, take the app off the home screen and add it again. Your records stay, because they are in Google Drive."],
      ["Can I use it on a computer too?", "Yes, with the same login. A computer shows more on one page. All devices show the same records."],
      ["Who can add a new person?", "The owner of the Google Drive: Settings, then Team and approvals, then Login and team. Type the person's Gmail address there."]
    ]],
    ["Papers", [
      ["Who may approve a bill?", "Settings, then Team and approvals, then Approvals. The owner and the admins always can. Choose there who else may check or approve, and which papers need it."],
      ["Why can I not change an item?", "Everybody can add a new item, but only an admin changes one that is in the list. Open the item and press Something is wrong, and an admin sees it."],
      ["Can a paper show my own language?", "Yes. Settings, then Look and Home, then Language: choose the second language. The English words stay, and yours stand beside them."],
      ["Can I see a paper before I send it?", "Yes. Press View at the top or the bottom of the form. It also works before you save."],
      ["How do I change a quotation that was already sent?", "Open it, change it and save. The older version is kept, and the paper gets the next version number."],
      ["Where do the numbers come from?", "Each kind of paper counts by itself. Settings, then Papers, then Numbers, is where you say which number was the last one before this app."],
      ["How do I put a price for supply and for erection?", "Above the items of a form stand four buttons: One rate, Supply, Erection and Both. New papers start with one rate. Settings, then Papers, then Design of papers, then Columns, is where you choose another start. A paper with an erection amount always shows it."],
      ["Can I change the columns and sections of a paper?", "Yes. Settings, then Papers, then Design of papers. Take the tick away to hide one, type to rename it, or add your own. A tax invoice keeps what the law asks for: HSN, quantity, unit and the GST table."],
      ["Can the customer get an Excel file?", "Yes. Press View and share, then Download. The sums in it are real formulas."],
      ["A paper shows twice with the same number", "The tile says Number used twice. Open one of them and give it the next free number."]
    ]],
    ["Old papers and files", [
      ["Which files can the app read?", "PDF, Excel (xlsx), Word (docx), CSV, text, and photos or scans of printed papers (JPG, PNG). It can not read handwriting, blurred or dark photos, and files with a password. Take a photo from straight above, in good light, with the whole page in it."],
      ["Can an old invoice become a quotation?", "Yes, any paper can become any other. Upload it and choose. The form shows what was hard to read, and the old total beside the new one."],
      ["Is the old file changed?", "No. It is kept in Google Drive exactly as it came. The app only writes down what it read, next to it."],
      ["Are my papers sent to another company to be read?", "No. The reading is done on your own phone or computer."],
      ["Can I keep a supplier's bill too?", "Yes. Open the purchase or the expense, and press Keep the bill. Any kind of file can be kept."],
      ["Where is a file that I uploaded?", "Files, then Old files. There are eight ways to look at a folder, and a search."]
    ]],
    ["Money", [
      ["Why does Profit say Not known?", "No purchase and no expense is written down yet. Without them the app would show too much, so it shows nothing. Add your purchase bills and expenses, and the profit is worked out."],
      ["What is gross profit and net profit?", "Gross profit is your sales without returns, minus the goods. Net profit takes off salaries, rent and all other expenses too. That is what stays with you."],
      ["Are returned goods taken off my sales?", "Yes. A credit note lowers the sales, the GST and the profit of its own month."],
      ["A customer paid in two ways", "Open Pay on the invoice and press Paid in one more way. Write each part by itself, for example UPI and cash."],
      ["Can the app bring in my bank's file?", "Yes. The tool is called Account checks. If you do not see it, show it under Choose tools, then press Bring in a bank file. Excel and CSV work. A PDF from the bank does not."],
      ["Can the app work with Tally?", "Yes, with files. The tool is called Tally, and Choose tools shows it if it is hidden. It makes the files to import, and reads the ones you export from Tally. Try it first in a copy of your company."],
      ["What is Close a month for?", "It locks the bills and entries up to that month, so that the numbers you gave your accountant stay the same. An admin can open it again."],
      ["Why does Balance say Not set?", "The app does not know what was in the bank at the start. Write it once in the tool Cash and bank, kind Start. Choose tools shows it if it is hidden."],
      ["Is my GST return filed by the app?", "No. The app gives an Excel file with the numbers for your accountant. The filing is done on the government site."],
      ["Does it make the real e-way bill number?", "No. It prepares the details. The number comes from the government's e-way bill site."],
      ["How many digits has an e-way bill number?", "12. From 1 January 2027 new ones may have 14. The app takes both, and refuses any other length, so a typing mistake shows at once."]
    ]],
    ["Assistant", [
      ["Is the AI free?", "The app's own answers are free and need nothing. Groq, Gemini and OpenRouter have free keys with a limit for each day. You make the key on their site and type it in Settings, AI assistant. It stays on your device only."],
      ["What does the AI get to read?", "Your question, the name of the page, and how many things wait, are late or run low. No customer names, amounts, phone numbers or mail addresses are added, so leave them out of your question too. Each service has its own rules: Groq does not keep questions by default, Google may read free questions, and OpenRouter passes them to changing companies."],
      ["Can it change or send something?", "No. It answers and opens pages. A task it makes opens filled in, and you press Save."]
    ]],
    ["Saving and safety", [
      ["Where are my records?", "In one file in the Google Drive of the owner, with a PDF of every paper and an Excel file with all records. Trexark has no copy."],
      ["What happens without internet?", "You can go on working. New entries wait on the device and go to Drive when the internet is back. Do not clear the browser before that."],
      ["Somebody deleted something by mistake", "Right after deleting, press Undo at the bottom. Later, open History to see who and when. A full backup can be put back under Settings, More pages, Backup. Older versions of the file are also in Google Drive."],
      ["How do I make a backup?", "Settings, More pages, Backup. It saves one file with all records. The full one also holds the photos and old files. Once a month is a good habit."],
      ["Do reminders go out by themselves?", "No. The app makes the message ready for WhatsApp or mail on the day you chose, and you press send."],
      ["I lost my phone", "Open your Google account on another device, choose Security, then Your devices, and sign that phone out. Tell the owner, so they can take the person off the team for a while."],
      ["How do I log out?", "Press the round button with your letter, then Account, then Log out. Do this on every shared computer."]
    ]],
    ["Look", [
      ["What do the bars and the number on top show?", "How good the connection is and its speed, measured with one small file when you open the app and every ten minutes. The signal bars of the phone itself cannot be read by a web app. Press them to measure again."],
      ["The stock list is too long", "Five stand in a row, and Filter shows only what you need. On Items, Filter stands behind the button with the sliders."],
      ["How do I change the colours?", "Settings, then Look and Home, then Colours and background. The start is dark with liquid glass. Any background colour works, in light, dark or full colour, and Black and cream is there too."],
      ["Where is Money on my phone?", "Press All tools in the bar. Payments has received money, what is still to collect, expenses, credit notes and GST."],
      ["What is taken from my letterhead?", "Only the design: colours, shapes, the side of the logo and the kind of letters. The words, numbers and bank details on it are not read, and the file is not saved. It works with PDF, Word (docx) and pictures."],
      ["The weather is not there", "It needs a signal, and it goes away when it is older than three hours. Press the tile and look at the place."],
      ["The letters are too small", "Settings, then Look and Home, then Size of the letters. There are four sizes."],
      ["Can I change what is on Home?", "Yes. Press Choose tools for Home under the tiles. Everybody has their own Home."],
      ["Where is the Home with charts and boxes?", "Settings, then Look and Home, then Home: choose Boxes. Your boxes are as you left them."],
      ["Where do the headlines come from?", "Two boxes show news: Fire safety news and General news. New headlines are found in Indian newspapers by the GDELT Project, once an hour. When there is none on fire safety, or no signal, saved ones show with their day."],
      ["Can I take the joke away?", "The Home with tiles has none. On the Home with boxes press Edit, then the cross on Joke of the minute."],
      ["A tool is missing", "It may be hidden. Press All tools, then the button with the sliders, and tap the tool to show it again. Its records were never gone."]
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
  /* the first three things a new person does. It opens by itself once, when a new company has no bill yet */
  K.firstSteps = function () {
    var S = K.S, own = function (r) { return r && !r.gone; }, bill = S.invoices.filter(function (i) { return own(i) && i.docType !== "QUOTATION"; });
    var seen = false; try { seen = !!localStorage.getItem("jfowes"); } catch (e) { }
    var steps = [
      ["Make a bill", "Choose the customer, add an item and its price, and press Save.", "New invoice", bill.length > 0, function () { K.invoiceSheet(null, { type: "TAX INVOICE" }); }],
      ["Take a payment", "Write down what the customer paid, and how it came.", "Add a payment", S.receipts.some(own), function () { K.paySheet(); }],
      ["See who owes you", "The money that is still open, with the late ones first.", "Open the list", !!seen, function () { try { localStorage.setItem("jfowes", "1"); } catch (e) { } K.nav("collect"); }]
    ], next = steps.map(function (x) { return x[3]; }).indexOf(false);
    K.openSheet("First steps", h("div", { class: "stack" }, h("p", { class: "note" }, "Three things, about a minute each. Everything else can wait."),
      h("ol", { class: "first10" }, steps.map(function (x, i) { return h("li", { class: x[3] ? "ok" : "" }, h("em", null, x[3] ? ic("check") : String(i + 1)), h("div", null, h("b", null, x[0]), h("p", null, x[1]), btn(x[2], null, function () { K.closeSheet(); setTimeout(x[4], 260); }, i === next ? "primary small" : "small"))); })),
      K.isAdmin() && !K.ans10().done ? h("button", { type: "button", class: "ask9 first11", onclick: function () { K.closeSheet(); setTimeout(function () { K.setup10(); }, 260); } }, ic("building"), h("span", null, h("b", null, "Tell the app what you do"), h("small", null, "Ten questions about your business. You can do them later"))) : null), { guard: false, foot: [btn("Later", null, K.closeSheet)] });
  };
  K.firstOpen = function () {
    if (location.search.indexOf("nofirst") >= 0) return; try { if (localStorage.getItem("jffirst")) return; } catch (e) { return; }
    setTimeout(function () { var y = window.JF_SYNC.state(); if (y.guest || y.kind !== "ok" || K.S.invoices.length || document.querySelector(".panel") || K.current() !== "home") return; try { localStorage.setItem("jffirst", "1"); } catch (e) { return; } K.firstSteps(); }, 2500);
  };
  function row(icon, t, s, go) { return h("button", { type: "button", onclick: go }, h("i", null, ic(icon)), h("span", null, h("b", null, t), h("small", null, s))); }
  K.helpPanel = function () {
    return h("div", { class: "me9 help9" }, row("rocket", "First steps", "Make a bill, take a payment, see who owes you", K.firstSteps), row("book-open", "User guide", "With pictures of every main page", function () { K.nav("guide"); }), row("circle-question-mark", "Questions", "Answers to what people ask most", function () { K.nav("help"); }),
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

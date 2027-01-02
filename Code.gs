/* ==========================================================
   J FIRE SAFETY SYSTEM · CONTACT FORM -> GOOGLE SHEET
   Paste this whole file into Apps Script (see README.txt)
   ========================================================== */
const SHEET_NAME = 'Enquiries';   // tab name inside your Google Sheet (created automatically)
const HEADS = ['Date and time', 'Name', 'Phone', 'Email (optional)', 'Needs', 'Building', 'City', 'Message', 'Page'];

function doPost(e) {
  try {
    const p = e.parameter || {};
    if (p.website) return reply({ ok: true });            // spam trap: real people leave this empty
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADS);
      sh.getRange(1, 1, 1, HEADS.length).setFontWeight('bold');
    }
    if (sh.getLastColumn() < HEADS.length) sh.getRange(1, 1, 1, HEADS.length).setValues([HEADS]).setFontWeight('bold');   // adds the new columns to an older sheet
    sh.appendRow([new Date(), clean(p.name), clean(p.phone), clean(p.email), clean(p.need), clean(p.building), clean(p.place), clean(p.message, 400), clean(p.page)]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function doGet() { return reply({ ok: true, message: 'Contact form is running' }); }

// Trim, shorten, and stop spreadsheet formulas such as =HYPERLINK() from being injected
function clean(v, most) {
  const s = String(v || '').trim().slice(0, most || 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

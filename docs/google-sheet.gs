/* Saves the website forms to a private Google Sheet.
   1. Create a Google Sheet in the Foundation's account. Open Extensions > Apps Script and paste this file.
   2. In Apps Script open Project Settings > Script Properties. Add a property named SECRET.
      Its value is any long random text (30 or more characters).
   3. Choose Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
   4. In the project's .env.local file set:
        GOOGLE_SCRIPT_URL     the web app address, ending in /exec
        GOOGLE_SCRIPT_SECRET  the same text as SECRET
   5. Restart the site, send a test and check the sheet. Keep the sheet private: it holds personal details. */
const FIELDS = {
  Members: ['name', 'mobile', 'email', 'role', 'state', 'district', 'water_body', 'note', 'consent'],
  Pledges: ['name', 'mobile', 'email', 'amount', 'purpose', 'donor_type', 'consent'],
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    const cols = FIELDS[d.form];
    if (!secret || d.secret !== secret || !cols) return reply(false);
    lock.waitLock(20000);
    const book = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = book.getSheetByName(d.form);
    if (!sheet) {
      sheet = book.insertSheet(d.form);
      sheet.appendRow(['received'].concat(cols));
    }
    // The leading apostrophe stores entries as text, so nobody can submit a formula.
    sheet.appendRow([new Date()].concat(cols.map((c) => (d[c] ? "'" + String(d[c]).slice(0, 1000) : ''))));
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

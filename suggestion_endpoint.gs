// Vibe Finder — suggestion box endpoint.
// Paste into Extensions -> Apps Script of your suggestions Google Sheet,
// then Deploy -> New deployment -> Web app (Execute as: Me, Access: Anyone).
// The public form POSTs here (mode:'no-cors'), and this appends a row.

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var d = {};
    try { d = JSON.parse(e.postData.contents); } catch (_) { d = e.parameter || {}; }
    sheet.appendRow([
      new Date(),
      d.place   || '',   // Spot name
      d.city    || '',
      d.country || '',
      d.type    || '',
      d.note    || '',   // Why
      d.link    || '',
      d.contact || '',
      d.page    || ''     // which map it was suggested from
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Lets you open the /exec URL in a browser to confirm it's live.
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, msg: 'Vibe Finder suggestion endpoint is live.' }))
    .setMimeType(ContentService.MimeType.JSON);
}

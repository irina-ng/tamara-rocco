// Paste this into Extensions > Apps Script on your Google Sheet, then
// deploy it as a Web App (see README instructions in chat / project notes).
// Every RSVP submission becomes one row in the active sheet.

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var p = e.parameter;

    sheet.appendRow([
      new Date(),
      p['First Name'] || '',
      p['Last Name'] || '',
      p['Contact Info'] || '',
      p['attending'] || '',
      p['Additional Guests'] || '',
      p['Dietary Restrictions'] || '',
      p['Accommodation'] || '',
      p['Message'] || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput('RSVP endpoint is live.');
}

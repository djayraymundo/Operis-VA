/**
 * Google Apps Script Web App to receive form submission JSON and email it.
 * Deploy as: "Deploy > New deployment" > select "Web app" and set
 * - Execute as: Me
 * - Who has access: Anyone (or Anyone with link)
 *
 * After deployment, copy the Web App URL and paste it into the front-end
 * as the GAS_WEB_APP_URL.
 */

function doPost(e) {
  try {
    var contentType = e.postData.type;
    var payload;
    if (contentType === 'application/json') {
      payload = JSON.parse(e.postData.contents);
    } else {
      // form-encoded
      payload = e.parameter;
    }

    // Build email body
    var body = [];
    body.push('New booking form submission');
    body.push('');
    for (var key in payload) {
      if (!Object.prototype.hasOwnProperty.call(payload, key)) continue;
      var value = payload[key];
      if (Array.isArray && Array.isArray(value)) {
        value = value.join(', ');
      }
      body.push(key + ': ' + value);
    }

    var recipient = 'djay.raymundo@gmail.com';
    var subject = 'Operis VA - New Booking Form Submission';
    MailApp.sendEmail(recipient, subject, body.join('\n'));

    return ContentService.createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

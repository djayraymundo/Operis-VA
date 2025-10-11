Deploying the Google Apps Script and wiring it to the front-end

1) Open Google Apps Script
   - Go to https://script.google.com
   - Create a new project and paste the contents of `google-apps-script-send-email.gs` into `Code.gs`.

2) Set up permissions and deploy
   - Deploy > New deployment > select "Web app"
   - Execute as: Me
   - Who has access: Anyone (or Anyone with link)
   - Click Deploy and authorize the script to send email via your account (MailApp).
   - Copy the Web App URL.

3) Configure the front-end
   - Open `components/BookingForm.tsx`
   - Replace `<REPLACE_WITH_YOUR_GAS_WEB_APP_URL>` with the Web App URL you copied.

4) Test
   - Start the dev server: `npm run dev`
   - Open the site and submit the booking form. The script will send an email to `djay.raymundo@gmail.com` using the script owner's account.

Notes
- The email will be sent by the Google account that deploys the Apps Script.
- For production use, consider adding validation and spam protection (reCAPTCHA), and secure the Web App (restrict access to your domain or require an API key).
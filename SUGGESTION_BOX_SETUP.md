# Suggestion box → Google Sheet (5-minute setup)

The public site has a "Suggest a spot" form. Submissions land in a Google Sheet
you own, so you can review them and we add the good ones to the map. No server,
no cost, no secrets in the public code.

## Steps

1. **Make a Google Sheet.** New blank sheet, name it e.g. "Vibe Finder suggestions".
   In row 1 put these headers (tab can stay "Sheet1"):

   `Timestamp | Spot name | City | Country | Type | Why | Link | Contact | From page`

2. **Open the script editor.** In the sheet: **Extensions → Apps Script**.

3. **Paste the code.** Delete whatever's there, paste the contents of
   `suggestion_endpoint.gs` (in this folder). Save (disk icon).

4. **Deploy as a web app.** Top-right **Deploy → New deployment** →
   gear icon → **Web app**. Set:
   - Description: anything
   - **Execute as: Me**
   - **Who has access: Anyone**
   Click **Deploy**, authorize when prompted (it's your own script), and
   **copy the Web app URL** (ends in `/exec`).

5. **Send me that URL.** I paste it into the site's form and suggestions start
   flowing into your sheet. Until then the form shows a friendly "coming soon".

## How you review

Open the sheet anytime — each suggestion is a row. Tell me which to add
("add rows 3, 7, 12") and I geocode + add them to the map like any other spot.

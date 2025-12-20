# Google Apps Script Setup Guide

To connect your Assessment Form to Google Sheets, follow these steps:

## 1. Create a Google Sheet
1. Go to [Google Sheets](https://sheets.google.com).
2. Create a new spreadsheet named `AyurAI Assessments`.
3. Rename the first sheet (tab) to `Assessments`.
4. Add the following headers to the first row:
   - `Timestamp`
   - `Name`
   - `Email`
   - `Age`
   - `Gender`
   - `Frame`
   - `Skin`
   - `Digestion`
   - `Sleep`

## 2. Create the Script
1. In your Google Sheet, go to **Extensions** > **Apps Script**.
2. Delete any code in `Code.gs` and paste the following:

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheetByName('Assessments');

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var nextRow = sheet.getLastRow() + 1;

    var data = JSON.parse(e.postData.contents);
    var newRow = [new Date()]; // Start with timestamp

    // Map data to headers matching the JSON keys
    // Keys: name, email, age, gender, frame, skin, digestion, sleep
    // Adjust indices based on your actual header columns
    newRow.push(data.name);
    newRow.push(data.email);
    newRow.push(data.age);
    newRow.push(data.gender);
    newRow.push(data.frame);
    newRow.push(data.skin);
    newRow.push(data.digestion);
    newRow.push(data.sleep);


    sheet.getRange(nextRow, 1, 1, newRow.length).setValues([newRow]);

    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success', 'row': nextRow }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  catch (e) {
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'error': e }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  finally {
    lock.releaseLock();
  }
}
```

## 3. Deploy the Script
1. Click **Deploy** > **New deployment**.
2. Select type: **Web app**.
3. Description: `AyurAI API`.
4. Execute as: **Me**.
5. Who has access: **Anyone** (This is crucial for the public form to work).
6. Click **Deploy**.
7. Copy the **Web App URL**.

## 4. Configure the Application
1. In your project root (`ayur-ai-wellness`), create a file named `.env.local`.
2. Add the variable:
   ```bash
   NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
3. Restart your development server (`npm run dev`).

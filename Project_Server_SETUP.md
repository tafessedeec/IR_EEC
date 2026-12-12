# Project server set-up (supervisor, about 15 minutes, free Google account)

What it does: it keeps every Excel file the enumerators submit in your Google Drive, keeps one live project summary, checks each enumerator's access code, and lets you withdraw a code at any time.

## 1. Create the server
1. Sign in to the Google account that should own the data and open https://script.google.com. Choose **New project**.
2. Delete the sample code and paste the whole of `Project_Server_Code.gs`. Save.
3. In the function list choose **setup** and press **Run**. Accept the permission requests (Drive, Sheets, external requests).
4. Setup creates in your Drive: the main folder **IR and HC Field Data** (with subfolders **HC** and **IR**), a sheet **HE_EEC Enumerator Access** and a sheet **HE_EEC Project Summary**. It also schedules a daily export of the summary to Excel.

## 2. Give access codes to enumerators
Open **HE_EEC Enumerator Access**. Each row is: Code, Name, Active.
- Use one row per enumerator with a long random code and the enumerator's full name. Tick or type `TRUE` in Active.
- To withdraw someone, set Active to `FALSE`. Their app locks the next time the phone is online.
- Keep this sheet private. It is not part of the exported summary.

## 3. Publish the server
1. In Apps Script choose **Deploy > New deployment > Web app**.
2. Execute as: **Me**. Who has access: **Anyone**. Press Deploy and copy the web app URL (it ends with `/exec`).
3. In each GitHub repository (HC and IR), open `config.js`, paste the URL into `serverUrl`, set `countryCode`, `regionCodes` and `projectCode`, and commit.

## 4. Test
Open the app link on a phone, enter an access code, fill a site and tap **Submit to project server**. Within a minute you should see the Excel in **IR and HC Field Data / HC or IR / (enumerator name)** and a new row in **HE_EEC Project Summary**.

## Where the data goes
- Every submitted site Excel: Drive folder `IR and HC Field Data/HC` or `IR and HC Field Data/IR`, then one subfolder per enumerator. A site sent again keeps both versions.
- Summary: sheet **HE_EEC Project Summary** (tabs **HC** and **IR**, one row per profile and enumerator, latest version) and the file **Project_Summary_latest.xlsx** in the folder, refreshed daily and at most every 10 minutes after a submission.
- Full master Excel with formulas and graphs: download the site files from Drive, open the app, use **Supervisor: combine submitted Excel files**, then **Download Master Excel**.

## Limits
- A web page can always be copied by someone who has the link, so the protection is the server: a copy without a valid code cannot submit, and your enumerators' codes can be withdrawn. Do not post the link publicly.
- Google limits apply to free accounts, which is plenty for a field project of this size.

## If you already ran an earlier version
Run `setup` again after pasting the new code. It creates the new main folder **IR and HC Field Data**. Move any earlier submitted files into its **HC** or **IR** subfolder by hand. The earlier folder and the two spreadsheets stay in use, so the codes you issued still work.

# Kostiakov Infiltration Rate (IR): Enumerator Data Portal

Chrome blocks GPS when the app is opened as a file on the phone, so it must be opened from an **https://** link.

## Put the app online (GitHub Pages, free)
1. Unzip the package.
2. Sign in at github.com and create a new **public** repository, for example `ir-app`. Keep it separate from the HC app: both use the names `index.html` and `sw.js`, so one would overwrite the other.
3. Choose **Add file → Upload files**, upload `index.html`, `sw.js` and `README.md`, then commit.
4. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. After a few minutes, open `https://YOUR-USERNAME.github.io/ir-app/` in Chrome and tap **Allow** for location.

## Before going to the field
- Open the link once on each phone with internet. Then turn on airplane mode and reopen it to confirm it works offline.
- Test the GPS outdoors, and test that the stopwatch beeps and vibrates. Keep the screen on during a test.
- Export any saved sites from the file version first. They will not appear in the online version.
- The app's code will be public. Sites saved in the app stay on the phone unless you send them.

## GPS
- GPS starts automatically when the app opens with no coordinates, or when you start a new site. Tap **📍 GPS** to retry.
- The browser must ask once, and the enumerator must tap **Allow**. No website can skip this.
- If GPS is blocked, a yellow box in the app shows the steps for that phone.
- Open the link in Chrome (Android) or Safari (iPhone), not inside another app such as Telegram or Facebook.
- Turn on **Precise location** for the browser. Without it the position can be off by kilometres.
- To update a published app, upload the new `index.html` over the old one, wait a few minutes, then reopen the link with internet.
- If altitude stays empty, the phone did not supply it. Enter it manually.

## Readings
- Times (min): 0, 2, 4, 6, 8, 10, 15, 20, 25, 30, 35, 45, 55, 65, 75, 85, 100, 115, 130, 145, 160, 180.
- Enter the water level (cm) in the inner ring at each time. If you read depth below a fixed reference, change **What do you read?** first.
- If you top up the water, enter the reading first, then the new level in **Refilled to** on the same row.
- Do all three replications. Each has its own stopwatch.

## Results
- Kostiakov: I = a·tⁿ (I = cumulative infiltration in mm, t in minutes).
- Basic infiltration rate: taken at tb = 600(1 − n) minutes, shown in mm/h and cm/h.
- Site value: geometric mean of the replications.

## Combining files from several enumerators (supervisor)
1. Collect the Excel files the enumerators send. A site file, or an all-sites file from one enumerator, both work. Files from different enumerators and from the same enumerator's different sites can be mixed.
2. Open the app, tap **Saved sites**, and under **Supervisor: combine submitted Excel files** select all the received files.
3. Tap **Download Master Excel**. It lists every site with its enumerator.
- Files made by older app versions can't be read. A site sent twice by the same enumerator keeps only the latest save.
- Keep the app's Excel files as sent: the hidden `_data` sheet is what makes merging work.

## Project access, profile ID and submission to the supervisor's server
- **config.js** holds the project settings: the server address (`serverUrl`), country code, region code(s) and project code. Edit this file on GitHub, not `index.html`.
- **Profile ID** is built as `COUNTRY-REGION-PROJECT_` plus the 4-digit number the enumerator types, for example `ET-AA-HC_0001`.
- **Access code:** when `serverUrl` is set, the app stays locked until the enumerator enters a code from the supervisor. The enumerator name then comes from the code and cannot be edited. The supervisor can withdraw a code, and the app locks the next time the phone is online. Offline work continues for `graceDays` days.
- **Submit to project server** sends the site Excel and a summary row to the supervisor's Google Drive and Sheet. If the phone is offline, the submission waits and is sent when it reconnects. See `Project_Server_SETUP.md` for the one-time server set-up.

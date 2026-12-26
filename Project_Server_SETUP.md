# Project server v2: set-up for the supervisor (about 30 minutes)

The server runs free in your Google account. It receives every enumerator's submission, keeps separate HC and IR summaries, builds the reports, tracks enumerators live and shares the data with the right people.

## 1. Create the server and keep everything in one folder
Everything the system makes lives in **one main folder** in your Google Drive. This is the layout:

```
IR and HC Field Data/                      (the main folder)
  IR and HC Enumerator Access              (codes, Roles and Access types)
  IR and HC Live Monitor                   (live positions)
  Command Area/ and Command_Area.geojson   (boundary files you add in the monitor)
  Project server                           (the Apps Script project, see step 2)
  HC/
    HC Project Summary                     (Summary, SoilGrids, Climate, Dashboard)
    Project_Summary_latest.xlsx, HC_Field_Report (Doc) and HC_Field_Report_latest.pdf, Command_Area_Map_latest.png
    <one folder per enumerator>/           (submitted site Excel files)
  IR/                                      (the same for IR)
```

1. **Make the folder yourself (recommended).** In Drive create a folder, for example inside your department's shared folder or a shared drive, and open it. Copy the long text after `/folders/` in the address bar: this is its ID.
2. **Create the script inside that folder.** In the folder choose **New, More, Google Apps Script**. This puts the code file in the same folder. Rename it Project server.
3. Paste the whole of `Project_Server_Code.gs` over the sample code. Near the top, between the quotes of `MAIN_FOLDER_ID`, paste the folder ID. Save. (If you leave it empty, the server creates `IR and HC Field Data` in My Drive; `PARENT_FOLDER_ID` can name the folder in which that is created.)
4. Choose the function **setup** and press **Run**. Accept the permissions (Drive, Sheets, Docs and external requests): press Advanced, Go to the project, Allow.
5. Setup creates the sub folders and spreadsheets inside the main folder and then runs **consolidate**, which moves into it any project file or folder found elsewhere in your Drive, including those of earlier versions (the old `HE_EEC Field Data` folder's enumerator folders go to HC and IR). If you find an old empty folder or a duplicate afterwards, delete it by hand. You can run **consolidate** again at any time.
6. The server remembers the folder by its ID, so you can rename the folder or move it to another place in Drive later. Check **View, Logs** after running setup: it prints the folder address.
7. If an earlier version of the server was running, open the new **IR and HC Enumerator Access**, add your enumerators again, then continue below.

## 2. Codes for enumerators and supervisors
Open **IR and HC Enumerator Access**, tab **Enumerators**. Columns: Code, Name, Active, Role.
- Role **Enumerator** for field staff. Role **Supervisor** for people who may open the live monitor. Use long random codes and `TRUE` in Active.
- Set Active to `FALSE` to withdraw a code. The app locks the next time that phone is online.

## 3. Who can see the data (tabs Access types and Roles)
Both tabs are in **IR and HC Enumerator Access** and are created by `setup`.

**Tab Access types** lists every role with its access right type (blue = view and download, yellow = comment and feedback):

| Role | Access right type |
|---|---|
| Irrigation Senior Soil Survey and Land Suitability Expert | View and download only |
| Senior Irrigation Agronomy Expert | View and download only |
| Senior Livestock and Fishery Expert | View and download only |
| Others (view and download) | View and download only |
| Project Manager | Comment and feedback |
| Division Manager | Comment and feedback |
| Directorate Director | Comment and feedback |
| Water and Energy Consultancy and Design Director | Comment and feedback |
| Consultancy and Design Business Unit Director | Comment and feedback |
| CEO | Comment and feedback |
| Client or others upon request | Comment and feedback |

You can rename a role or add one in this tab: type the role, then the access right type exactly as `View and download only` or `Comment and feedback`.

**Tab Roles** has the columns Email, Name, Role (pick from the list), Access right type (filled in automatically from the Access types tab) and Access applied. One starter row per role is already there: type the e-mail and name beside the role, or add more rows. Then run the function **applyAccess** (it also runs every morning). The last column confirms what was applied.
- **View and download only**: can open, copy and download the data and reports, cannot modify.
- **Comment and feedback**: can open the data and reports and give feedback and comments, cannot modify.
- Everyone needs a Google account for the e-mail you enter. Only you (the owner) can edit. To withdraw access remove the person from the sheet and from the folder's Share window.

## 4. Publish the server
**Deploy, New deployment, Web app**: Execute as **Me**, Who has access **Anyone**. Copy the URL (ends with `/exec`). When you change the code later use **Deploy, Manage deployments, Edit, New version** so the URL stays the same.

## 5. Connect the apps and the monitor
Paste the URL into `serverUrl` in `config.js` of the HC app, the IR app and the Monitor. Commit each file on GitHub.

## 6. What the server produces
In each of **IR and HC Field Data / HC** and **/ IR**:
- every enumerator's submitted site Excel (one folder per enumerator),
- the summary spreadsheet with the tabs Summary, SoilGrids (with a Remarks column), Climate and Dashboard,
- **Project_Summary_latest.xlsx** (refreshed within about 10 minutes of a submission),
- **Field Report** (Google Doc) and **Field_Report_latest.pdf**,
- **Command_Area_Map_latest.png** when the supervisor saved a map from the monitor.

The Summary and Dashboard formulas (geometric means, CV, counts, mean, minimum, maximum) and the charts read the Summary tab, so they update when rows are added. Type reviewer remarks in the Remarks columns; they are kept when a site is submitted again and appear in the report.

## 7. Live monitor
Host the Monitor package on GitHub Pages like the apps and open it with a Supervisor code. The map shows each enumerator's last position, battery, current profile and sites submitted today, and refreshes every 30 seconds. Enumerators appear only while their app is open on the phone; a phone that is locked or closed cannot report. Tell enumerators this before the work starts: the lock screen of the app states it.

## 8. Climate, weather and agro-ecological zones
After a submission the server asks Open-Meteo (ERA5 reanalysis) for 1991-2020 monthly normals, the last 12 months and the current weather at the profile's coordinates. It reports mean annual temperature and rainfall, ET0, the aridity index, a growing-period indicator, the traditional zone (Hurni 1986), the MoA thermal zone (AACM 1987) with a growing-period class, and soil temperature and moisture regime proxies next to the SoilGrids WRB group. WRB 2022 itself does not define climate zones. **Open-Meteo's free service is for non-commercial use**: for commercial use take a paid plan or change the source.

## 9. Google Maps for the live monitor (optional but recommended)
The monitor uses Google Maps when a key is in its `config.js`, and OpenStreetMap when the key is empty or fails.
1. In https://console.cloud.google.com create a project and **enable billing** (Google requires a billing account for Maps).
2. Enable **Maps JavaScript API** (the live map) and **Maps Static API** (the map picture for the reports).
3. Create an API key. Restrict it: **HTTP referrers** = your monitor address (for example `https://YOUR-USERNAME.github.io/Field_Monitor/*`) and **API restrictions** = the two APIs above.
4. Paste the key into `googleMapsKey` in the monitor's `config.js` and commit. Set a budget alert in Google Cloud so costs cannot surprise you; check Google's current free allowance and prices.
5. Enumerators' current points and the submitted profiles then appear on Google Maps, with satellite view. Each enumerator row also links to the exact point in Google Maps.

## 10. Downloads and time stamps
- When the server address is set, **enumerators cannot download** Excel, CSV or master files from the app: those buttons are hidden and any download is blocked. They can only Save and **Submit to project server**. Supervisors (Role = Supervisor) keep the download buttons.
- **Time started** is set when the first reading is typed or the stopwatch is started; **Time ended** follows the last reading. Both are read-only, are sent to the server and appear in the Summary tab with the duration in minutes.
- Data stay stored on the phone until they are submitted. A technically skilled user could still read the browser's storage, so keep the lock, the codes and the consent forms together.

## 11. Replicate names, zones, command area upload, automatic map and slender bars
- **Replicate enumerators:** just below the replicate tabs the apps have three boxes for the names of the data enumerators who took Rep 1, Rep 2 and Rep 3. The names go to the summary sheets (columns Rep 1/2/3 enumerator), the site Excel and the report.
- **Agro-ecological zones (Ethiopian guidelines, autoselected from GPS):** the apps have a **Traditional AEZ** list (Bereha, Kolla, Weyna Dega, Dega, Wurch, Kur) and a **MoA agro-ecological zone** list with the 18 major zones of the Ministry of Agriculture (2000): seven moisture regimes (arid to per-humid, from the length of growing period) combined with three temperature belts (hot to warm, tepid to cool, cold to very cold). After the GPS fix the app fills both: the traditional zone from the altitude, and the MoA zone from the server, which reads the 1991-2020 climate at the coordinates (new server action `aez`, cached for 6 hours). Offline, only the traditional zone is filled. The belt follows the elevation (tepid to cool is about 1600 to 3200 m) and the moisture regime follows an estimate of the growing period, so the result is a suggestion: the enumerator can change it. The choices are stored as "(field)" columns; the Climate tab keeps the zones calculated from the coordinates.
- **Region code drop-down:** the Profile ID's region part is a labelled drop-down with the codes and region names (AA Addis Ababa, AF Afar, AM Amhara, BE Benishangul-Gumuz, CE Central Ethiopia, DD Dire Dawa, GA Gambela, HA Harari, OR Oromia, SI Sidama, SO Somali, SE South Ethiopia, SW South West Ethiopia, TI Tigray). `regionCodes` in `config.js` limits the list; the last choice is remembered on the phone.
- **Submission only to the server, no downloads for enumerators:** when the server address is set, the only way to submit is **Submit to project server** (the WhatsApp, e-mail and Send buttons are removed for everyone). Enumerators see only the buttons they need for field work (save, new site, GPS, stopwatch, replicate tabs, soil and land cover, submit); every download, print and share is blocked. Only Supervisor codes keep the Download Excel and CSV buttons. The phone shows how many sites are waiting to be sent and how many were submitted.
- **Command area upload:** a Supervisor code shows the card **Command area boundary (supervisor only)** at the bottom of both apps, and the monitor has the same button. Formats: KML, KMZ, GeoJSON, Shapefile zip, CSV and GLB.
- **Automatic Google map:** every maintenance run (within about 10 minutes of new data) the server draws one Google map with the command area boundary, the HC points (teal, H) and the IR points (orange, I) and saves it as `Command_Area_Map_latest.png` in the main folder and in the HC and IR folders; the reports include it with a legend. To switch it on, create a **second** API key in Google Cloud that is restricted to the **Maps Static API only** and has no web-address restriction (the server has no web address), then add it in Apps Script under **Project settings, Script properties** as `MAPS_KEY` (or type it into `MAPS_KEY` at the top of the code). Keep this key secret. The monitor's own **Download map** button still makes a map that also shows the enumerators.
- **IR graphs:** the site Excel now shows CI and IR together for the site mean and for every replicate in the Summary sheet and the ChartData sheet (and in the Graphs sheet) as pictures next to the native charts; HC shows its graph as a picture in the Porchet and VanBeers sheets.
- **Slender bars:** the Dashboard bar charts use thin bars (12% group width) and the bar charts inside the Excel files use wide gaps between bars.

## Limits
- Google quotas apply to a free account but are far above this project's needs.
- Reports are regenerated when new data arrive, within about 10 minutes.
- The code was tested against a simulated Google environment, not the live services. Run one test submission and check the folders before the field work.

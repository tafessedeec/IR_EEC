// Set by the supervisor. Leave serverUrl empty only for testing: the app is then NOT protected.
window.PROJECT_CONFIG = {
  serverUrl: '',            // paste the Apps Script web app URL (ends with /exec)
  projectName: 'HE_EEC',
  organisation: 'HE_EEC',
  countryCode: 'ET',
  regionCodes: ['AA'],      // one code, or several such as ['AA','OR','AM'] to show a region list
  projectCode: 'PRJ',
  graceDays: 14             // days an enumerator can work offline before the code is checked again
};

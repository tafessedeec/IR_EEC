// Set by the supervisor. Leave serverUrl empty only for testing: the app is then NOT protected.
window.PROJECT_CONFIG = {
  licenseUrl: '',           // provider's licence server /exec address
  licenseId: '',            // this client's ID from the licence sheet
  serverUrl: '',            // paste the Apps Script web app URL (ends with /exec)
  projectName: 'HE_EEC',
  organisation: 'HE_EEC',
  countryCode: 'ET',
  regionCodes: ['AA','AF','AM','BE','CE','DD','GA','HA','OR','SI','SO','SE','SW','TI'],   // shown as a drop-down with the region names
  projectCode: 'PRJ',
  graceDays: 14             // days an enumerator can work offline before the code is checked again
};

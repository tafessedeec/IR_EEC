// Set by the supervisor. Leave serverUrl empty only for testing: the app is then NOT protected.
window.PROJECT_CONFIG = {
  serverUrl: 'https://script.google.com/macros/s/AKfycby6tKN1ut7_P0P31sVT1W-PzQxetQqQK9blkQ4jmSKVcnwOnewbJzyGTd4_e9rsyooF/exec',            // paste the Apps Script web app URL (ends with /exec)
  projectName: 'HC_RV-3A',
  organisation: 'EEC',
  countryCode: 'ET',
  regionCodes: ['AA','AF','AM','BE','CE','DD','GA','HA','OR','SI','SO','SE','SW','TI'],   // shown as a drop-down with the region names
  projectCode: 'RV-3A',
  graceDays: 28             // days an enumerator can work offline before the code is checked again
};

// Set by the supervisor. Leave serverUrl empty only for testing: the app is then NOT protected.
window.PROJECT_CONFIG = {
  serverUrl: 'https://script.google.com/macros/s/AKfycbzI9vNINl5A65dHnyzih89bFm0s6SxbboW553uXdoIOUX8mLoUySg8wrmZIsn_jJs5m/exec',            // paste the Apps Script web app URL (ends with /exec)
  projectName: 'RV-3A',
  organisation: 'EEC',
  countryCode: 'ET',
  regionCodes: ['AA','AF','AM','BE','CE','DD','GA','HA','OR','SI','SO','SE','SW','TI'],      // Codes to show a region list
  projectCode: 'RV-3A',
  graceDays: 28             // days an enumerator can work offline before the code is checked again
};

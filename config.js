// Set by the supervisor. Leave serverUrl empty only for testing: the app is then NOT protected.
window.PROJECT_CONFIG = {
  serverUrl: 'https://script.google.com/macros/s/AKfycbwT14dUGUp7on9WzA6A7I5QL8hYtDni2Q7rbMamX9r9WDl9I4M7-5nQf-Bp8uS5DhBv/exec',            // paste the Apps Script web app URL (ends with /exec)
  projectName: 'HC_RV-3A',
  organisation: 'EEC',
  countryCode: 'ET',
  regionCodes: ['AA','AF','AM','BE','CE','DD','GA','HA','OR','SI','SO','SE','SW','TI'],   // shown as a drop-down with the region names
  projectCode: 'RV-3A',
  graceDays: 28             // days an enumerator can work offline before the code is checked again
};

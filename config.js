// Set by the supervisor. Leave serverUrl empty only for testing: the app is then NOT protected.
window.PROJECT_CONFIG = {
  licenseUrl: 'https://script.google.com/macros/s/AKfycbxQYxlJMq2bXoFrxNo7vWqbcPuY8dgBS0aXxPTclTKh8bGUVAFTHqG3cQ9lRULytYr_/exec',           // provider's licence server /exec address
  licenseId: 'EEC_2026',            // this client's ID from the licence sheet
  serverUrl: 'https://script.google.com/macros/s/AKfycbya4VtASuei5qTOvQVyt92zr-St8QvqdnyluypleWLhHLrzm7ZwcVQxa2jXfKzl3AdqZA/exec',            // paste the Apps Script web app URL (ends with /exec)
  projectName: 'RV-3A_EEC',
  organisation: 'EEC',
  countryCode: 'ET',
  regionCodes: ['AA','AF','AM','BE','CE','DD','GA','HA','OR','SI','SO','SE','SW','TI'],   // shown as a drop-down with the region names
  projectCode: 'RV-3A',
  graceDays: 14             // days an enumerator can work offline before the code is checked again
};

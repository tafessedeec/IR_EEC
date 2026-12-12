// Set by the supervisor. Leave serverUrl empty only for testing: the app is then NOT protected.
window.PROJECT_CONFIG = {
  serverUrl: 'https://script.google.com/macros/s/AKfycbyWbysSj5V0Y9prQCxSbOKmOMD8lIuFvYamOhNAslaMxYumY4QH4oF9unmS4BQK3s9b/exec',            // paste the Apps Script web app URL (ends with /exec)
  projectName: 'IR_RV-3A',
  organisation: 'EEC',
  countryCode: 'ET',
  regionCodes: ['AA','AF','AM','BE','CE','DD','GA','HA','OR','SE','SI','SO','SW','TI'],      // one code, or several such as ['AA','OR','AM'] to show a region list
  projectCode: 'RV-3A',
  graceDays: 28             // days an enumerator can work offline before the code is checked again
};

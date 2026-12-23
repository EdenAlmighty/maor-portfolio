---
title: Aero Taxi booking
description: 'Manual testing of a new Aero Taxi option in the Urban Routes web app: DevTools response overrides, 3 test cases and 3 Jira bug reports.'
summary: A new ride option, tested from its written requirements before release.
order: 6
kind: bootcamp
types: [manual]
start: 2024-04
end: 2024-04
role: QA tester (TripleTen project)
partOf: urban-routes
tools: [Chrome DevTools, Jira, Google Sheets]
result: 3 test cases, all failed, and 3 Jira bug reports
notes:
  - 'Added the new option to the test environment by overriding the server response in Chrome DevTools.'
  - 'Wrote test cases for the travel time, the cost, and both shown together after two addresses are entered.'
  - 'Found that choosing Aero Taxi turned the whole screen blue and showed no time or cost, so all three cases failed.'
  - Filed a Jira bug for each case, with the environment, steps, and expected and actual results.
evidence:
  - label: Test cases and results (Google Sheets)
    href: https://docs.google.com/spreadsheets/d/1Wm8Xa4aysi8NKvxcyHRvtKNk8tmoqIt5uOA30TLzSXQ/edit
  - label: 3 bug reports (Google Drive)
    href: https://drive.google.com/drive/folders/1FLCUOQOdm41j5-JnusubKrqJ8y50dIzF
---

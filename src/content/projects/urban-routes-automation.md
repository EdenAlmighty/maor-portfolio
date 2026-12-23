---
title: Urban Routes test automation
description: 'An end-to-end test suite for a taxi-ordering web app in WebdriverIO and Mocha: 11 tests, a page object and a GitHub Actions workflow.'
summary: The taxi order, from the two addresses to the driver details, tested in code.
order: 5
kind: bootcamp
types: [automation]
start: 2024-08
end: 2024-08
role: QA tester (TripleTen project)
partOf: urban-routes
tools: [WebdriverIO, Mocha, JavaScript, Node.js, GitHub Actions]
result: 11 end-to-end tests that follow a taxi order
notes:
  - 'Automated the order step by step: addresses, taxi plan, phone number, payment card, message to the driver, and extras.'
  - Checked that the car search and the driver details appear after ordering.
  - Read the phone confirmation code from the intercepted server response, so the test needs no real phone.
  - Kept the shared selectors and actions in a page object, with a helper for test data.
  - Set up to run the linter and the suite in GitHub Actions on every push to main.
evidence:
  - label: WebdriverIO suite and CI workflow (GitHub)
    href: https://github.com/Maor87/hm08-qa-us
---

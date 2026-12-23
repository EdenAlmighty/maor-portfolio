---
title: Urban Grocers test automation
description: 'Automated API tests for a grocery back end in Jest and Node.js: one test each for GET, POST, PUT and DELETE requests, with a CI workflow.'
summary: The Urban Grocers API checks, moved from Postman into code.
order: 8
kind: bootcamp
types: [automation, api]
start: 2024-07
end: 2024-07
role: QA tester (TripleTen project)
partOf: urban-grocers-api
tools: [Jest, Node.js, JavaScript, GitHub Actions]
result: 4 Jest API tests, one for each HTTP method
notes:
  - 'GET: asked for the list of warehouses and checked the status and that the list is not empty.'
  - 'POST: checked the delivery cost for a set of products and a delivery time.'
  - 'PUT: created an order, then changed its products and quantities.'
  - 'DELETE: removed a product kit.'
  - Set up to run the linter and the tests in GitHub Actions on every push to main.
evidence:
  - label: Jest API tests and CI workflow (GitHub)
    href: https://github.com/Maor87/hm07-qa-us
---

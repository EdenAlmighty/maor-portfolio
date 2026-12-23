# Maor Matthew Shaer: content map

Everything the portfolio can say, where each fact comes from, and what still needs Maor's answer.
Gathered 2026-11-20 from four sources: the CV (`sources/Maor_QA_Engineer_CV.pdf`), the Notion
portfolio, GitHub `Maor87`, and the Google Drive folders the Notion pages link to. LinkedIn shows a
sign-up wall to logged-out visitors, so nothing here was taken from it.

Rule for the build: the site states only what one of these sources backs up. Anything marked
**Ask** becomes a `TODO(content)` marker until Maor answers.

## 1. Identity (goes into `src/lib/site.ts`)

| Field | Value | Source | Note |
| --- | --- | --- | --- |
| Name | Maor Matthew Shaer | CV, GitHub | Same spelling everywhere |
| Title | QA Engineer | CV, GitHub | The Notion page says "QA Manual Tester". The site uses **QA Engineer** |
| Location | Tel Aviv, Israel | GitHub, Notion | The CV says only "Israel" |
| Email | maorshaer87@gmail.com | CV, Notion, GitHub | Shown on the site and used in `mailto:` |
| Phone | +972 50-217-2419 | CV, Notion | **Ask:** show it on the site? It stays in the CV PDF either way |
| GitHub | https://github.com/Maor87 | given | |
| LinkedIn | https://www.linkedin.com/in/maor-matthew-shaer1987/ | given | |
| Upwork | https://www.upwork.com/freelancers/~01dc124d1b94745850 | Eden, 2026-12-23 | Opens without a login (checked 2026-12-23). Home, About and footer; not on the CV |
| Notion portfolio | thoracic-echinodon-ed7.notion.site/… | given | The new site replaces it. After launch, update the links in the CV, GitHub bio and README |
| Discord | maor_matthew_shaer | GitHub README | Leave it off the site |
| Education | QA Engineering Certificate, TripleTen Israel, Mar–Aug 2024 | CV | |
| Photo | Maor, in an office | Eden, 2026-12-21 | About page only, as `public/images/maor-matthew-shaer-*.webp` |
| Front-end background | 13 HTML/CSS/JS repos, 2023 (Vercel) | GitHub | Supports "I understand how the code I test is built". Mention in one line on About; no project cards |

## 2. Positioning, in Maor's own words

- CV summary: manual testing done to recognized methodologies, with JIRA, Postman, DevTools and
  Android Studio. Eye for detail. Caregiving taught clear communication and a user-centred approach.
- GitHub bio: "a graduate of the TripleTen Israel boot camp. Always motivated to continue learning."
- The work itself tells the real story: Maor started with manual testing in the bootcamp, moved to
  automation (WebdriverIO, then Playwright), and finished with a freelance project that covered
  every layer (manual, automated, API, performance, accessibility). The home page should lead with
  that path, not with a list of tools.

**Ask:** which jobs Maor is applying for: manual QA, automation, or both? Junior or mid-level? In
Israel, remote, or both? The hero line depends on the answers.

## 3. Skills, each linked to proof

Each skill on the site links to a project that shows it. A skill with no project behind it is
listed without a link.

| Skill | Shown in |
| --- | --- |
| Playwright (JavaScript), Page Object Model | Weather App, First-Rate, Learn Playwright |
| Data-driven testing | First-Rate (50-row data file in Drive), Katalon |
| Visual / screenshot comparison | Weather App (4 baseline snapshots in the repo) |
| WebdriverIO + Mocha end-to-end | Urban Routes automation (hm08) |
| API testing: Postman, Bruno, Jest, Playwright API | Urban Grocers (hm07), Star Wars API, Scooter, First-Rate, Learn Playwright |
| SOAP / XML requests | Urban Grocers (CV) |
| Performance: JMeter, BlazeMeter | First-Rate (JMeter report PDF), Pet Store |
| Accessibility (keyboard order, alt text) | First-Rate (bug #1 on GitHub: empty `alt` on the logo) |
| Mobile: Android Studio emulator (Pixel 5), network conditions | Lunch app, Scooter courier app |
| SQL / PostgreSQL, log analysis on a remote server | Taxi database project, Scooter API project |
| Test design: boundary values, equivalence classes, positive/negative | Urban Grocers, Scooter, Urban Routes |
| Test documentation: test plan, requirements, test cases, summary report | First-Rate, Weather App, every bootcamp project |
| Bug reports in Jira and GitHub Issues | 7 public issues in Weather App, 2 in First-Rate, Jira reports in Drive folders |
| CI: GitHub Actions | hm07, hm08 and First-Rate each have a workflow |
| Low-code automation: Katalon Studio (Groovy, CLI runs) | Katalon practice project |
| Git, GitHub, Git Bash, VS Code, DevTools | all |

## 4. Projects

### Tier 1: full case-study pages

**Krunchy recipe app** (added 2026-12-15) — freelance, Nov–Dec 2026, in progress
- Source: Maor's project folder "Krunchy Mobile App - QA_Project" (Eden's Downloads zip, 2026-12-15) and
  GitHub `Maor87/Krunchy-Mobile-App` (public, created 2026-11-25).
- App: Krunchy, an Android-only recipe app built by Eden Gilady (getkrunchy.com). Version tested: 1.4.0.
- Work: test plan (signed by Eden), requirements document, 40 test cases with BVA and EVP data (TC-1 to
  TC-37 and Exploratory Testing 1 to 3), six end-to-end journeys, summary test report (draft).
  Devices: Samsung Galaxy A54, Android Studio emulator (x86_64, Android 16), HP laptop.
- Results (test-case sheet, read 2026-12-23), 40 in total:
  - 8 passed: TC-4, 10, 11, 16, 28, 29, 30 and Exploratory 1 (retest).
  - 4 failed in full or in part, each with an issue: TC-27 (Airplane mode), TC-31 (collection
    settings), Exploratory 2 and 3.
  - 23 blocked in full or in part by the emulator: TC-1 (its phone part passed), 2, 3, 5 to 9, 12 to
    15, 17 to 26, 37.
  - 5 not run: TC-32 to 36 (Bruno and JMeter).
- Blocker: the Play Store build closes on startup on the emulator with
  `couldn't find DSO to load: libreactnative.so`; the build has only arm64 files.
- Maestro (repo folder `maestro/`, added 2026-12-23): 8 regression tests for TC-31, run on the Galaxy
  A54 on 2026-12-23. 7 passed (01 to 06, 08), 1 failed (07, issue #5). The commit was written with
  Claude Code, so the site says Maor "ran" the tests, not that he wrote them.
- Bugs, all on GitHub (state read 2026-12-23):
  - #1 long pasted recipe hides the Import button. Fixed 2026-12-13, retested as PASS, closed.
  - #2 Airplane mode shows only some recipes (TC-27). Open. Eden, 2026-12-16: reading offline is on
    purpose, loading only some recipes was a bug and is fixed. Not retested in the sheet.
  - #3 "Paste a link" shows no input (Exploratory 2). Open. Eden, 2026-12-16: fixed. Not retested.
  - #4 keyboard covers the notes box (Exploratory 3). Open. Eden, 2026-12-16: should be fixed. Not
    retested.
  - #5 collection settings show "Leave collection" to the owner (TC-31). Open, reported 2026-12-23.
- Proof: GitHub repo and issues; Google Sheets test cases (1QCQ8V…), Google Docs test plan
  (1jMcwT…) and requirements (1K4ZpW…), all public. The summary report is not linked publicly.
- Planned, not run: Bruno API including an access check, JMeter load (50, 100 to 200 users), stress
  and spike tests, on a test server rather than the live app.

**First-Rate Moving & Storage** — freelance, May–June 2026
- Correction (Eden, 2026-12-20): First-Rate hired Maor for this work, so the CV and the case
  study page name the company (never with the word "client").
- Earlier note (Eden, 2026-11-20), now corrected: a self-directed freelance project. Maor tested the moving-quote
  web app on firstratemove.com, a New Jersey moving company's live site. The site never says "client"
  and does not name the company.
- Work: test plan, requirements and test-case documents (Drive). Manual UI and exploratory
  testing, a keyboard and accessibility audit, mobile viewports. Playwright with a page object
  (`pages/QuotePage.js`): a quote-form happy path, required-field validation, and a link check
  across 4 site pages. Data-driven runs with 50 scenarios. JMeter load test with 50 concurrent
  users. Bruno API checks.
- Proof: GitHub `Maor87/First-Rate` (2 spec files, a CI workflow, 2 issues). Drive folder: test plan,
  requirements, test documentation, `50 rows for Quote Form….csv`, `50_Iterations_QuoteForm.mp4`,
  `JMeter First Rate Performance Testing Report.pdf`.
- Strong story: GitHub issue #2 records that automated runs against production were blocked by the
  site's Cloudflare bot protection, and explains why. That is a real-world finding worth telling.
- **Ask:**
  - The company did not hire Maor. Did he have its OK to run the JMeter load test and the
    automated runs against its live site? If not, the case study should say how the load was kept
    gentle, or leave the load test out.
  - The CV says the 50 scenarios come from "external JSON data". The file in Drive is a CSV, and
    the data-driven script isn't in the GitHub repo. Push that script to the repo, and make the
    CV wording match the file.
  - The CI workflow's last two runs were cancelled. Either make it pass or explain it on the page
    (the bot protection is a fair reason).

**Weather App: Playwright automation** — freelance, May–June 2025
- App built by Eden Gilady; Maor was the automation tester. "My first independent automation project."
- Work: 32 Playwright tests in a page-object structure (8 page objects), desktop and mobile layouts,
  4 visual snapshots, Playwright Inspector, a test-case sheet and a test summary report.
- Proof: GitHub repo; **7 public bug reports** (wrong time zone, latitude and longitude for New
  York; an invalid city that returns weather; a missing error message; a button that doesn't
  render); the Google Sheet with test cases.
- The app is still online (`weather-app-6iqa.onrender.com`), but the free host takes ~50 s to
  wake up. Show screenshots on the page and link to the app with a note about the wait.
- **Ask Eden:** you were the developer. A two-sentence quote from you about working with Maor would
  be the site's only testimonial, and a real one. Should I add it? You write it.

**Urban Routes: end-to-end automation** — TripleTen, Aug 2024
- WebdriverIO + Mocha, page object (`page.js`) and helpers, the taxi-ordering flow end to end.
- Proof: `Maor87/hm08-qa-us`, CI green (last run Mar 2026). Two open Dependabot/Snyk PRs.
- Merge with the manual Urban Routes work (UI check against the designs, payment form, Jira bugs) and the Aero
  Taxi feature tests into one page: the same app, tested manually first and then automated.

**Urban Grocers: API testing** — TripleTen, Jul 2024
- Postman collection built from the Swagger docs, then automated in Jest: GET, POST, PUT and DELETE
  handlers. Boundary values, equivalence classes, SOAP and XML requests.
- Proof: `Maor87/hm07-qa-us` (4 test files, CI workflow); checklist and bug-report folders in Drive.

**Listed on their own since 2026-12-23.** Maor's Notion page counts 8 TripleTen projects; the site had
merged three of them into the two case studies above. Maor and Eden asked for all 8, so these are
cards too (`partOf` in the project file), each saying which case study also covers it. The CV
still lists the case study only.

| Notion name | On the site | Source |
| --- | --- | --- |
| Aero Taxi booking feature | Aero Taxi booking | Sheet 1Wm8Xa…: 3 test cases, 3 failed (screen turns blue). Jira ATBF-1 to 3, created 16 Apr 2024 |
| Taxi Routes Test Automation | Urban Routes test automation | `Maor87/hm08-qa-us`: 11 tests in `createAnOrder.e2e.js`. Aug 2024 |
| Grocers Store Test Automation | Urban Grocers test automation | `Maor87/hm07-qa-us`: 4 tests, one per method. Jul 2024 |

GitHub shows no workflow runs for hm08 to a visitor on 2026-12-23 (the last one known was in Mar
2026), so the site says the suite is set up in GitHub Actions, not that it passes.

### Tier 2: project cards (a short summary and links, no page of their own)

| Project | Type | Date | Link | Note |
| --- | --- | --- | --- | --- |
| Urban Scooter: web, mobile and API | Manual, mobile, API, PostgreSQL | Aug 2024 | Drive sheet + bug folder | Widest manual project. Could be promoted to Tier 1 |
| Urban Lunch mobile app | Mobile (Pixel 5 emulator) | Jun 2024 | Drive sheet + bug folder | |
| Taxi database: SQL and logs | SQL, Linux log analysis | Jun 2024 | Google Doc | Not on the CV; worth adding |
| Star Wars API (SWAPI) | Postman API | Feb 2025 | **Drive folder is private** | **Ask:** share the folder publicly or export it as a PDF |
| Pet Store load test | JMeter, BlazeMeter | Feb 2025 | Drive folder | Practice project; say so |
| Katalon Studio | Low-code automation | Apr 2025 | GitHub + Drive | Practice project |
| Learn Playwright | Playwright course (Udemy) | May 2025 | GitHub | Course work; say so |

Practice and course projects are labelled honestly. To a hiring manager, labels read as
self-awareness; a course project dressed up as client work reads as a red flag.

## 5. Work history (About page)

| Role | Where | When | How the site uses it |
| --- | --- | --- | --- |
| Elderly care provider | Nathan, Tel Aviv | Jan 2020 – Dec 2024 | One line: patience, clear communication, noticing small changes. The CV bullets about personal care stay off the site |
| Base security | IDF, Galil base, Ramat HaSharon | Oct 2012 – Apr 2013 | One line |
| Office mail service | American Union, New York City | Oct 2008 – May 2009 | One line: lived and worked in the US. Fluent English? **Ask** |

**Ask:** what languages Maor speaks, and at what level. Recruiters in Israel look for this.

## 6. Fix before the site points at these sources

Recruiters will click through from the site, and a QA candidate's own pages get read closely:

- Typos in public places: "independant" (two repo descriptions), "Augest", "Febuary",
  "Groccers", "Requirments" (Notion), "uesed", "a overview" (Weather README).
- The CV says "Uber Routes Web App". The TripleTen app is **Urban Routes**, and Uber is a real
  company. Rename it on the CV.
- The CV says "Taxi Routes" for the same Urban Routes app. Use one name.
- The CV says the First-Rate data was "external JSON data"; the file is a CSV (see above).
- The CV's dates show First-Rate as May–June 2026, but the repo was created in February 2026.
  Check which dates are right.

- The Notion page for the Pet Store load test links to `petstore.octoperf.com/actions/Catalog.action`,
  which now returns 404. The site links to the demo shop's home page instead (found by
  `npm run check:evidence`, 2026-11-20).

## 7. Site map (draft; becomes PLAN.md's sitemap)

| URL | Page | Search intent |
| --- | --- | --- |
| `/` | Home: who Maor is, what roles he wants, 3 featured projects, skills with proof, CV download | "Maor Shaer QA" |
| `/projects` | All projects, filterable by testing type | "QA engineer portfolio Playwright" |
| `/projects/first-rate` | Case study | |
| `/projects/weather-app` | Case study | |
| `/projects/urban-routes` | Case study (manual and automated) | |
| `/projects/urban-grocers-api` | Case study | |
| `/about` | Career path, background, languages, what Maor is looking for | |
| `/cv` | The CV as HTML (indexable) + PDF download | "Maor Matthew Shaer CV" |
| `/how-this-site-is-tested` | This site's own Playwright, axe and Lighthouse checks, with live CI results | Proof on its own |
| `/accessibility`, `/privacy` | Short statements | |

Every page ends with the same two actions: **Download CV** (`/go/cv`, counted) and **Email Maor**
(`/go/email`, counted).

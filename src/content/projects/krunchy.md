---
title: Krunchy recipe app
description: 'Manual QA of an Android recipe app on a Samsung Galaxy A54: test plan, requirements, 38 test cases, a bug fixed and an emulator blocker traced.'
summary: A full test plan for a live Android app, run on a real phone. Testing is still in progress.
order: 1
featured: true
kind: freelance
types: [manual, mobile]
start: 2026-11
end: 2026-12
role: QA tester, working with the app's developer, Eden Gilady
tools: [Samsung Galaxy A54, Android Studio emulator, GitHub Issues, Google Docs and Sheets]
result: 38 test cases, 1 bug found and fixed, 1 build blocker traced
cv:
  - 'Wrote the test plan, the requirements and 38 test cases (boundary values, equivalence classes) for 6 features.'
  - 'Found by exploring that a long pasted recipe hides the Import button, then retested the fix on a Galaxy A54.'
  - 'Traced why the build will not start on the Android emulator, and documented the 23 test cases it blocks.'
notes:
  - Wrote the test plan, the requirements document and 38 test cases, with boundary values and equivalence classes for the inputs.
  - 'Covered six features: sign up and sign in, adding recipes, cooking from a recipe, finding and organizing, sharing, and settings.'
  - Wrote six end-to-end journeys, from a new user saving a recipe from an Instagram link to a friend opening a shared recipe on a second phone.
  - 'Tested on a real Samsung Galaxy A54: Continue with Google, and scanning printed, handwritten and multi-page cookbook recipes, up to the four-page limit.'
  - Explored the app without a script and found that a long pasted recipe hides the Import button. The developer fixed it, and I retested it.
  - Recorded why the build will not start on the Android Studio emulator, and which 23 test cases that blocks.
  - "Planned next: Maestro regression tests, Bruno API checks that include access to other users' recipes, and JMeter load, stress and spike tests on a test server, not the live app."
findings:
  - id: '1'
    title: After pasting a long recipe, the Import button is off the screen and cannot be tapped (fixed)
    href: https://github.com/Maor87/Krunchy-Mobile-App/issues/1
    test: TC-38
evidence:
  - label: Project overview, scope and test strategy (GitHub)
    href: https://github.com/Maor87/Krunchy-Mobile-App
  - label: Bug report with a screenshot (GitHub issues)
    href: https://github.com/Maor87/Krunchy-Mobile-App/issues
  - label: 38 test cases with results (Google Sheets)
    href: https://docs.google.com/spreadsheets/d/1QCQ8VvhhZkKJS40qkmeoyHVRCaF2IdJymA4Nzy6TgyE/edit
  - label: Test plan (Google Docs)
    href: https://docs.google.com/document/d/1jMcwTKq8y9SfujKy7gNXJg3vimxTVnI4Cs4QZdb2Ttg/edit
  - label: Requirements document (Google Docs)
    href: https://docs.google.com/document/d/1K4ZpW-wDxWo00ysuCBxkPH02gsleZb972b8v03GPUeo/edit
  - label: The app's website
    href: https://getkrunchy.com
---

[Eden Gilady](https://edengilady.com) built [Krunchy](https://getkrunchy.com), an Android app
that turns recipes from Instagram, TikTok, Facebook, recipe websites and cookbook photos into
one clean recipe. I am its tester. I wrote the plan and the requirements, and Eden signed the
plan off.

The plan put most of the testing on the Android Studio emulator, because it is fast and covers
many screen sizes and Android versions. The Play Store build would not start there. It closed
with `couldn't find DSO to load: libreactnative.so`, because the build contains only arm64 files
and the emulator is x86_64. So I did not mark those tests as failed. I marked 23 of them as
blocked, wrote down the cause and what would unblock them (an x86_64 build), and moved what I
could to the real phone.

Testing is still going. So far 4 test cases have passed on the phone, 1 bug was found and
fixed, and 12 cases, including the API and load tests, have not run yet.

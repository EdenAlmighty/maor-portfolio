---
title: Krunchy recipe app
description: 'QA of a live Android recipe app on a Samsung Galaxy A54: a test plan, 40 test cases, 8 Maestro regression tests and 5 bug reports.'
summary: A full test plan for a live Android app, run on a real phone. Testing is still in progress.
order: 1
featured: true
kind: freelance
types: [manual, mobile, automation]
start: 2026-11
end: 2026-12
role: QA tester, working with the app's developer, Eden Gilady
tools: [Samsung Galaxy A54, Android Studio emulator, Maestro, GitHub Issues, Google Docs and Sheets]
result: 40 test cases, 8 Maestro regression tests and 5 bug reports
cv:
  - 'Wrote the test plan, the requirements and 40 test cases (boundary values, equivalence classes) for 6 features.'
  - 'Reported 5 bugs in GitHub Issues with steps, severity and evidence, and retested the first fix on a Galaxy A54.'
  - 'Ran 8 Maestro regression tests on the phone, and traced why the build will not start on the Android emulator.'
notes:
  - Wrote the test plan, the requirements document and 40 test cases, with boundary values and equivalence classes for the inputs.
  - 'Covered six features: sign up and sign in, adding recipes, cooking from a recipe, finding and organizing, sharing, and settings.'
  - Wrote six end-to-end journeys, from a new user saving a recipe from an Instagram link to a friend opening a shared recipe on a second phone.
  - 'Tested on a real Samsung Galaxy A54: Continue with Google, sharing posts from Instagram, TikTok and Facebook, step timers, and scanning printed and handwritten recipes up to the four-page limit.'
  - 'Checked large text, dark mode and right-to-left Hebrew on the phone, and that the user stays signed in and keeps every recipe after a restart and an update.'
  - Explored the app without a script and found three bugs. The developer fixed the first, a hidden Import button, and I retested it.
  - 'Ran eight Maestro regression tests on the phone: search, views and filters, opening a recipe, the tabs, empty input, collections, and adding a recipe from text. Seven passed, and the collection settings test found a bug.'
  - Recorded why the build will not start on the Android Studio emulator, and which 23 test cases that blocks.
  - "Planned next: Bruno API checks that include access to other users' recipes, and JMeter load, stress and spike tests on a test server, not the live app."
findings:
  - id: '1'
    title: After pasting a long recipe, the Import button is off the screen and cannot be tapped (fixed and retested)
    href: https://github.com/Maor87/Krunchy-Mobile-App/issues/1
    test: Exploratory 1
  - id: '2'
    title: In Airplane mode, only some saved recipes still show their ingredients and steps (developer reports a fix, not retested yet)
    href: https://github.com/Maor87/Krunchy-Mobile-App/issues/2
    test: TC-27
  - id: '3'
    title: '"Paste a link" shows no box for the link and ends in an error (developer reports a fix, not retested yet)'
    href: https://github.com/Maor87/Krunchy-Mobile-App/issues/3
    test: Exploratory 2
  - id: '4'
    title: The keyboard covers the notes box while typing (developer reports a fix, not retested yet)
    href: https://github.com/Maor87/Krunchy-Mobile-App/issues/4
    test: Exploratory 3
  - id: '5'
    title: The settings of your own collection can open as if someone else owned it, so you cannot rename, share or delete it (open)
    href: https://github.com/Maor87/Krunchy-Mobile-App/issues/5
    test: TC-31
evidence:
  - label: Project overview, scope and test strategy (GitHub)
    href: https://github.com/Maor87/Krunchy-Mobile-App
  - label: 5 bug reports with screenshots or video (GitHub issues)
    href: https://github.com/Maor87/Krunchy-Mobile-App/issues
  - label: Maestro regression tests and the latest run (GitHub)
    href: https://github.com/Maor87/Krunchy-Mobile-App/tree/main/maestro
  - label: 40 test cases with results (Google Sheets)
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

On 23 December 2026 I ran eight Maestro regression tests on the phone, and seven passed. The
eighth opened the settings of a collection I had just created, and the app treated it as someone
else's: it offered only "Leave collection". The owner could not rename, share or delete it. It
happened three times in a row, so I reported it. That bug is still open.

Testing is still going. Of the 40 test cases, 8 have passed, 4 failed in full or in part and have
a bug report, 23 wait for a build that runs on the emulator, and 5, the API and load tests, have
not run yet.

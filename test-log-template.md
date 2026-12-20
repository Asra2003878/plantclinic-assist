# Test log (fill in only what you really observed)

Do not copy expected results into the "Observed" column. If a test was not done, write "not done".
For tests with people (T8 to T10): at least 5 participants, voluntary, with consent, no names or locations recorded.

| ID  | Test | Tester (role only) | Date | How it was done (phone, browser) | Observed result | Pass / fail | Issue noted |
|-----|------|--------------------|------|----------------------------------|-----------------|-------------|-------------|
| T1  | Select each crop | | | | | | |
| T2  | Choose a photograph from the phone | | | | | | |
| T3  | Leave a question unanswered ("See result" stays disabled) | | | | | | |
| T4  | Try all 12 crop and symptom combinations | | | | | | |
| T5  | "I’m not sure" or unmatched symptom gives "No clear match" | | | | | | |
| T6  | Answer "Yes" to fast spread, "Act today" appears | | | | | | |
| T7  | Switch to Tamil and Sinhala on each screen | | | | | | |
| T8  | A person completes the full flow with no help | | | | | | |
| T9  | Person says what they would do next (mentions instructor or clinic) | | | | | | |
| T10 | Person explains each safety icon (at least 5 of 6) | | | | | | |
| T11 | Reload the page, history shows, "Clear history" empties it | | | | | | |
| T12 | Open the link once with data on, then switch on aeroplane mode and reopen: the app still works and shows "Ready to use without internet" | | | | | | |
| T13 | Phone Back button goes back one step and does not leave the app | | | | | | |
| T14 | "Print or save as PDF" produces a readable summary | | | | | | |
| T15 | "Take a photo" opens the camera and "Choose from gallery" opens the photos (on a real phone) | | | | | | |

## Participant ratings (T8 to T10)
| Participant (P1, P2 ...) | Role | Ease of use (1-5) | Clearness of result (1-5) | Comments (their own words) |
|--------------------------|------|-------------------|----------------------------|-----------------------------|
| | | | | |

## Problems found and changes made
| Problem found (from which test) | Change made | How you checked the fix |
|---------------------------------|-------------|--------------------------|
| | | |

Automated checks: run `npm test` (rules, translations, history, file list) and, if Playwright is installed, `node tests/e2e.playwright.js` (clicks through the app in a browser, including offline use). Note the results and the date here.
These checks cover T1, T3 to T7, T11 and T12 in a desktop browser only. Repeat them by hand on a real phone, and T8 to T10 need real people.

# Learn with Jiyu

Short online practice and printable worksheets for Metro Vancouver families, from kindergarten through Grade 7. Jiyu is an original illustrated character. There are no third-party fonts, runtime dependencies or API keys.

## Start

Open `index.html` with the adjacent files intact or serve the folder with any static host. For a clean production directory, run `node build.mjs` and serve **dist/**. The build copies only the allowlisted runtime assets; it does not register a domain, enable a payment processor or deploy anything. JavaScript is required.

- Choose a grade in the header and select a subject to see every available practice unit for it. Pick a unit closest to recent classwork, then choose the question type and difficulty. Grade 3 is an editable starting point, not a recommendation. The complete worksheet appears before printing or starting online practice. Illustrated practice is the starting format: use diagrams, tables or other visual clues. You can also choose the original answer-selection or check-a-proposed-answer formats. All formats have Guided, Standard and Challenge within the same grade.
- Use **Settings** to choose Jiyu’s character: beaver (default), sloth, or polar bear.
- **Solve online** gives six questions, one at a time. Choose an answer, check it, and read an explanation. At the end, review the whole round, retry just the missed items, or try another set.
- Switch between English, Korean, Japanese and Simplified Chinese without losing an answer. English words and sentences being studied remain in English.
- **BC learning goals** shows the provincial source for the selected grade and subject. Links open related worksheets. Discussion and hands-on activities are listed separately; the province does not prescribe a classroom calendar in this guide.
- **Print / PDF** uses the device’s print dialog. Use Letter paper, one-sided, and disable browser headers and footers. The student sheet has the grade, subject, a learning goal and worked example, name and date lines, numbered items and room for work. Illustrated sets group questions by activity and may include paper-only drawings or explanations; the online quiz scores only objective answers. The separate answer key is optional. In a non-English interface, the worksheet can be printed in English with explanations in the selected language. From results, printing always uses the original six-question sheet, not a score or a retry subset.
- **Open a worksheet** accepts the code printed at the bottom, e.g. `J1-G5-FRACTIONS-23` or `J2-G5-FRACTIONS-TC-01`. Illustrated sets use J3 codes such as `J3-G5-FRACTIONS-S-01`. The code identifies only a version, skill, practice options and set (1–9999). Older J1 codes still open their original standard multiple-choice worksheet. It restores questions, not previous answers. New sets can revisit familiar items.
- Older Grade 5 codes such as `FN1-F-01`, `FN1-M-01` and `FN1-A-01` open the original English/Korean worksheet tool in `fn1.html`, including its targeted retry pairs. It has a separate generator and is intentionally not a four-language online quiz.

## Scope and privacy

See [CONTENT.md](CONTENT.md) for curriculum coverage and links to the BC curriculum. This is a selection of practice skills, not an official school service, a full course or a prediction of what a particular classroom is learning. Sets are generated locally from deterministic templates and original item banks, not by a live AI service.

BC public schools share [provincial learning standards](https://www.curriculum.gov.bc.ca/curriculum/overview) but teachers can sequence topics differently. The optional district selection in the banner lasts only on this page and does not affect the provincial worksheet content.

No student account, typed school name, photo, ad, analytics SDK, or payment is needed. Responses live only in the page’s memory. Refreshing clears them. Only the optional character choice is saved in this browser; it works for the current visit even if storage is blocked. The choice does not appear on printed worksheets. The name and date lines on the printout are handwritten space, not website inputs. Like any web host, a deployment platform may keep its own request logs; hosting privacy and publication decisions are separate from the app.

## Maintenance

Use a current Node.js release; no package install is required.

```sh
node --check app.js
node --check strings.js
node check-content.cjs
node check-scope.cjs
node check-variants.cjs
node check-visuals.cjs
node check-visual-math.cjs
node check-visual-ela.cjs
node check-legacy.cjs
node build.mjs
```

Serve the **source folder** over a local HTTP origin and open `browser-checks.html` to run the responsive and print-height checks. They use real browser layout and the app’s print stylesheet, but cannot guarantee physical printer output. The checks are not copied into the production build.

Before release, also test a touch screen and a keyboard: change grade and topic, answer incorrectly, change language before continuing, finish, retry the misses, cancel and confirm an exit, and reopen both a J1 and an FN1 code. Check Letter print preview with the key on and off. Keep old worksheet IDs and answer order stable. Version any incompatible generator separately.

# Learn with Jiyu

Short online practice and printable worksheets for Metro Vancouver families, from kindergarten through Grade 7. Jiyu is an original illustrated beaver. There are no third-party fonts, runtime dependencies or API keys.

## Start

Open `index.html` with the adjacent files intact or serve the folder with any static host. For a clean production directory, run `node build.mjs` and serve **dist/**. The build copies only the eight runtime assets; it does not register a domain, enable a payment processor or deploy anything. JavaScript is required.

- Choose a grade, then match a skill to a recent homework example. Grade 3 is an editable starting point, not a recommendation.
- **Start practice** gives six questions, one at a time. Choose an answer, check it, and read an explanation. At the end, review the whole round, retry just the missed items, or try another set.
- Switch between English, Korean, Japanese and Simplified Chinese without losing an answer. English words and sentences being studied remain in English.
- **Print / PDF** uses the device’s print dialog. Use Letter paper, one-sided, and disable browser headers and footers. The separate answer key is optional. In a non-English interface, the worksheet can be printed in English with explanations in the selected language. From results, printing always uses the original six-question sheet, not a score or a retry subset.
- **Open a worksheet** accepts the code printed at the bottom, e.g. `J1-G5-FRACTIONS-23`. The code identifies only a version, skill and set (1–9999). It restores questions, not previous answers. New sets can revisit familiar items.
- Older Grade 5 codes such as `FN1-F-01`, `FN1-M-01` and `FN1-A-01` open the original English/Korean worksheet tool in `fn1.html`, including its targeted retry pairs. It has a separate generator and is intentionally not a four-language online quiz.

## Scope and privacy

See [CONTENT.md](CONTENT.md) for all 25 topics and links to the BC curriculum. This is a selection of practice skills, not an official school service, a full course or a prediction of what a particular classroom is learning. Sets are generated locally from deterministic templates and original item banks, not by a live AI service.

The optional **School district** choice above the grades on the home page links to the [provincial school directory](https://studentsuccess.gov.bc.ca/schools/in-school-district/041). Leave **All Metro Vancouver** selected to skip it. Your choice lasts only on this page and does not change or appear on the worksheet. Official directory and curriculum links leave the site only when selected. District IDs follow the [BC school districts map](https://www2.gov.bc.ca/assets/gov/data/geographic/land-use/administrative-boundaries/school-district-boundaries/map_-_wall_-_school_districts.pdf) and [francophone board directory](https://studentsuccess.gov.bc.ca/schools/in-school-district/093).

No student account, typed school name, photo, ad, analytics SDK, local-storage record or payment is needed. Responses live only in the page’s memory. Refreshing clears them. Like any web host, a deployment platform may keep its own request logs; hosting privacy and publication decisions are separate from the app.

## Maintenance

Use a current Node.js release; no package install is required.

```sh
node --check app.js
node --check strings.js
node check-content.cjs
node check-legacy.cjs
node build.mjs
```

Serve the **source folder** over a local HTTP origin and open `browser-checks.html` to run the responsive and print-height checks. They use real browser layout and the app’s print stylesheet, but cannot guarantee physical printer output. The checks are not copied into the production build.

Before release, also test a touch screen and a keyboard: change grade and topic, answer incorrectly, change language before continuing, finish, retry the misses, cancel and confirm an exit, and reopen both a J1 and an FN1 code. Check Letter print preview with the key on and off. Keep old worksheet IDs and answer order stable. Version any incompatible generator separately.

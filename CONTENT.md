# Learn with Jiyu: guided practice

This is a selection of original exercises for families in Metro Vancouver, not an official BC publication, a school feed, a diagnostic test or a complete curriculum. Grade labels refer to provincial learning standards. They do **not** indicate what a particular class has studied this week. A family should pick a topic that looks familiar from school.

## Scope and primary sources

The links go to the grade-level learning standards and elaborations published by the Province of British Columbia. The activities, sentences, answer keys and translations are original; the site does not reproduce provincial worksheets or speak for a school.

| Grade | Mathematics | English Language Arts |
| --- | --- | --- |
| K | [Counting within 10 and repeating shape patterns](https://curriculum.gov.bc.ca/curriculum/mathematics/k/core) | [Print awareness: match letter cases](https://curriculum.gov.bc.ca/curriculum/english-language-arts/k/core) |
| 1 | [Addition and subtraction within 20](https://curriculum.gov.bc.ca/curriculum/mathematics/1/core) | [Phonological awareness: rhyme](https://curriculum.gov.bc.ca/curriculum/english-language-arts/1/core) |
| 2 | [Two-digit arithmetic and growing sequences](https://curriculum.gov.bc.ca/curriculum/mathematics/2/core) | [Periods and question marks](https://curriculum.gov.bc.ca/curriculum/english-language-arts/2/core) |
| 3 | [Three-digit arithmetic and equal groups](https://curriculum.gov.bc.ca/curriculum/mathematics/3/core) | [Apostrophes in contractions](https://curriculum.gov.bc.ca/curriculum/english-language-arts/3/core) |
| 4 | [Multiplication and division with a single-digit factor or divisor](https://curriculum.gov.bc.ca/curriculum/mathematics/4/core) | [Simple present subject–verb agreement](https://curriculum.gov.bc.ca/curriculum/english-language-arts/4/core) |
| 5 | [Multi-digit products, fraction equivalence and rectangle measurements](https://curriculum.gov.bc.ca/curriculum/mathematics/5/core) | [Literal descriptions, similes and metaphors](https://curriculum.gov.bc.ca/curriculum/english-language-arts/5/core) |
| 6 | [Mixed numbers and improper fractions, percentages, discounts and one-step equations](https://curriculum.gov.bc.ca/curriculum/mathematics/6/core) | [Meaning from context clues](https://curriculum.gov.bc.ca/curriculum/english-language-arts/6/core) |
| 7 | [Integer addition and two-step equations](https://curriculum.gov.bc.ca/curriculum/mathematics/7/core) | [Transitions connecting ideas](https://curriculum.gov.bc.ca/curriculum/english-language-arts/7/core) |

## Coverage and limits

BC’s [Required Areas of Learning order](https://www2.gov.bc.ca/assets/gov/education/administration/legislation-policy/legislation/schoollaw/e/m295_95.pdf) and [curriculum overview](https://curriculum.gov.bc.ca/curriculum/overview) are the common starting point for public English-language programs. Grade-level Content and competencies are not a district calendar. The English map is for English Language Arts, not Français langue première or French Immersion language arts.

The grade table above names representative skills, not every topic. `curriculum-math.js` paraphrases the 117 K–7 mathematics Content headings in their grade-level order (11, 11, 12, 14, 18, 19, 19, 13). `curriculum-ela.js` maps English Language Arts. Exercises sample one part of a goal; they do not test mastery of the full heading, all elaborations or every curricular competency. The separate competency summaries are not test scores. Oral interaction, physical models, collaborative tasks and learning with local communities require experience and human guidance beyond a worksheet. Select BC learning goals to see the source, related practice and any remaining gaps. Run `node check-scope.cjs` for the exact live links and counts.

For example, Grade 6 mixed numbers and improper fractions use several representations: shaded strips, a point on a number line, drawing prompts, conversions and written reasoning. They support the specific Grade 6 Content heading; comparing and ordering, local contexts and the wider fraction unit are not certified by a six-item set.

## Mathematics: what each link covers

The 121 mathematics topics by grade are 11, 12, 13, 14, 19, 19, 19 and 14. They connect to 117 distinct provincial Content headings, not 121 provincial units. For example, Grade 1 addition and subtraction have separate pages under one heading, while Grade 5 rectangles links to both area and its relationship to perimeter. These are independently authored practice skills, not an official teaching sequence.

- K–3: pair the early change activities with moving real counters and oral descriptions. The solid-shape pictures support reasoning; children still need to build, sort and handle models.
- Grades 4–7: use the question as a starting point, not full evaluation of an entire strand. Examples include finding a term from a sequence, following one vertex as a triangle slides, using a supplied angle measure, comparing recorded coin outcomes, and reading a graph. These do not replace writing and graphing a general rule, rotating and reflecting a shape, using a protractor, conducting an experiment or collecting and graphing real data.
- Run `node check-primary-math.cjs` and `node check-intermediate.cjs` as well as the shared content, variant, scope and visual checks. The intermediate checker independently calculates keys from the givens, tests proposed answers in every language and inspects generated SVG markup. Browser layout, physical print and classroom review are separate checks.

## English Language Arts: worksheet and guided practice

The 42 selectable English Language Arts topics by grade are 4, 4, 5, 5, 6, 4, 7 and 7. The English map links 77 family-facing learning groups to online and printable exercises and separately lists 52 guided activities and 40 competency summaries. These are Jiyu's groupings of provincial learning standards, not official chapter counts. Guided activities include reading aloud, planning and revising together, and discussing texts and local stories in appropriate contexts. Online questions do not score those activities. English passages and word examples remain in English while controls, guidance and feedback are available in all four languages.

Run the reader and visual checks after altering a passage, answer choice or scope link. The links describe focused practice, not mastery of a whole standard.

## Content contract

- `content.js` runs locally without API requests. `window.JIYU_CONTENT` lists the playable topics. The **BC learning goals** disclosure links each covered Content row to its actual exercises. The count of worksheets is not a count of BC standards; a skill can connect to multiple goals, or a goal can have multiple skills. Each includes grade (0 = K), subject, source, a short example and a first set of six questions.
- `window.JIYU_GENERATE(topicId, setNumber)` produces one reproducible six-question set, with three options per question and a zero-based answer. The default set is 1. Changing languages preserves the option order. A new set is a different **practice mix**, not a guarantee of all-new questions. Authored English items recur over time; sets 1 and 2 are disjoint within each English topic.
- Languages: English, Korean, Japanese and Simplified Chinese. English sentences and words being learned remain in English. Directions and feedback are localized. Some math prompts and worked examples use language-independent notation. Adults can read the early-reader prompts aloud.
- The K–7 content generator is independent of the previous FN1 worksheet format.
- Run `node check-content.cjs` after content edits. It validates the structure, four-language entries, deterministic behaviour, URL mapping, answer keys and choice uniqueness across sample sets. It is not a substitute for classroom review or a professional translation audit. No child or school data is used by these checks.

## Illustrated worksheets

J3 adds a visual version for each available skill, with pictures, fraction strips, number models, tables or reading clues as appropriate. Text alternatives describe the visual information without stating the answer. The worksheet, answer key and online practice use the same generated model. Open drawings or explanations are for paper; the online quiz scores only the objective part. J1 and J2 still recover their original text versions.

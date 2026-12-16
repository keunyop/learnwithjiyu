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
| 6 | [Percentages, discounts and one-step equations](https://curriculum.gov.bc.ca/curriculum/mathematics/6/core) | [Meaning from context clues](https://curriculum.gov.bc.ca/curriculum/english-language-arts/6/core) |
| 7 | [Integer addition and two-step equations](https://curriculum.gov.bc.ca/curriculum/mathematics/7/core) | [Transitions connecting ideas](https://curriculum.gov.bc.ca/curriculum/english-language-arts/7/core) |

## Content contract

- `content.js` runs locally without API requests. `window.JIYU_CONTENT` lists 25 topics, 17 in mathematics and eight in English Language Arts. Each includes grade (0 = K), subject, source, a short example and a first set of six questions.
- `window.JIYU_GENERATE(topicId, setNumber)` produces one reproducible six-question set, with three options per question and a zero-based answer. The default set is 1. Changing languages preserves the option order. A new set is a different **practice mix**, not a guarantee of all-new questions. Authored English items recur over time; sets 1 and 2 are disjoint within each English topic.
- Languages: English, Korean, Japanese and Simplified Chinese. English sentences and words being learned remain in English. Directions and feedback are localized. Some math prompts and worked examples use language-independent notation. Adults can read the early-reader prompts aloud.
- The K–7 content generator is independent of the previous FN1 worksheet format.
- Run `node check-content.cjs` after content edits. It validates the structure, four-language entries, deterministic behaviour, URL mapping, answer keys and choice uniqueness across sample sets. It is not a substitute for classroom review or a professional translation audit. No child or school data is used by these checks.

## Illustrated worksheets

J3 adds a visual version for each available skill, with pictures, fraction strips, number models, tables or reading clues as appropriate. Text alternatives describe the visual information without stating the answer. The worksheet, answer key and online practice use the same generated model. Open drawings or explanations are for paper; the online quiz scores only the objective part. J1 and J2 still recover their original text versions.

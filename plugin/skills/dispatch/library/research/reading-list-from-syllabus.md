# Reading list from a syllabus

How to turn a course syllabus into a list of recent peer-reviewed readings per section, with summaries pitched to the audience and discussion questions tied to the learning outcomes.

Keywords: reading list, supplementary reading, syllabus, course readings, course outline, curriculum, learning outcomes, discussion questions, bloom's taxonomy, revised bloom, audience level, undergraduate, graduate, paper summary, applied domain, recent research, 읽기 자료, 강의 계획서, 참고 문헌 목록, 수업 자료, 학습 목표, 토론 질문, 블룸 분류, 논문 요약

## What this produces

For an instructor or student with a syllabus, a document of recent peer-reviewed papers grouped by course section. Each paper has a linked title, authors, venue and year, a short summary at the right level for the class, and one discussion question tied to a course learning outcome. For teaching someone directly over several sessions, see [teaching-a-topic.md](teaching-a-topic.md) instead.

## Integrity rules

Every title, author, venue, year and link comes from this session's searches. Papers from memory are labeled as such and left out. Confirm each search response before moving on. Track queries sent, papers received and papers cited. A section with one good paper and a note about thin results beats a section padded with invented entries. The full rules are in [literature-review.md](literature-review.md).

## Intake

One question at a time.

1. The syllabus. A file (PDF, Word, text), pasted text, or a photo of a printed page. Each needs a different reader, so ask which. Do not start without it.
2. The audience. Introductory undergraduate, advanced undergraduate, master's or early PhD, doctoral, professional or continuing education, or mixed.
3. The year range. Last year, last two years (the default), or last five years. A short range keeps the list fresh. A five-year range picks up recent work that has already become standard.

Headless defaults. Read the syllabus from whatever was provided. If the audience is not stated, infer it from the course number and description, and use the lowest level present when mixed. Use two years. State the choices in the report.

## Step 1. Parse the syllabus

Read it with the right tool. PDF text extraction, a Word parser, plain reading, or reading the image. The `pdf` card covers hard PDFs. Pull out the course title, instructor and term, the topic list (lecture titles or the week-by-week plan), and the learning outcomes. If no outcomes are written, infer three to five from the description and mark them as inferred everywhere they appear.

## Step 2. Group topics and confirm

Cluster the topics into 6 to 12 sections. Merge closely related topics. Give a cross-cutting topic its own section.

Show the proposed sections with their topic counts and offer five choices. Looks good. Merge two sections. Split one. Add a section for a topic. Remove a section. Grouping decides how the searches are spent, so this is the last cheap point to fix it. In a live session, wait for a choice. Headless default. Proceed with the proposed grouping and state it.

## Step 3. Search each section with the applied domain

Run one or two searches per section, one after another, each limited to the chosen year range.

The key move is to search the topic together with the course's applied domain, not the topic alone. "Enzyme kinetics" returns theory and reviews. "Enzyme kinetics food processing applications" returns the same field from the angle a food science class needs, which students can connect to.

| Topic alone | Topic with applied domain |
|---|---|
| thermodynamics | thermodynamics renewable energy systems |
| fluid mechanics | fluid mechanics biomedical device design |
| PID control | PID control HVAC building automation |
| drug interactions | drug interactions pediatric oncology |
| social determinants | social determinants rural health disparities |
| neural networks | neural networks medical imaging diagnosis |
| query optimization | query optimization warehouse analytics |
| Nash equilibrium | Nash equilibrium auction design |
| loss aversion | loss aversion retirement savings |
| entanglement | entanglement quantum computing applications |
| plate tectonics | plate tectonics earthquake hazard |

Where the applied domain comes from. The course title ("Food Science 301"), the department (engineering), the description ("applied to X"), and outcomes that name practical work.

Rules.
- One applied domain per query. Stacking several over-constrains it. A section that spans two domains gets two queries.
- The domain alone is too broad. "Food processing" matches thousands of papers across every subfield. Topic plus domain is the target.
- If a topic-plus-domain query returns fewer than three papers, run one fallback with the topic alone.
- Skip the applied domain for pure theory courses, where forcing one gives awkward queries and misses the real literature, and for broad survey courses where it narrows too much. For a course with no natural domain, such as research methods, search the topic plus "review" or "introduction".
- The applied domain changes the query, not the count, so it costs nothing extra.

## Step 4. Choose the papers

Pick one to three papers per section, 15 to 25 in total. In order of priority.

1. Relevance. The paper directly addresses the section topic.
2. Reviews and meta-analyses, which synthesize the area for students.
3. Citation count, for established work.
4. A link to the course's applied domain.

## Step 5. Write summaries for this audience

Two or three sentences per paper in plain language, pitched to the audience.

| Audience | Assume | Summary style |
|---|---|---|
| Introductory undergraduate | No specialist vocabulary or methods | Define every technical term and connect to everyday experience |
| Advanced undergraduate | Core vocabulary and common methods | Name the design and sample, explain field-specific terms briefly |
| Master's or early PhD | Technical fluency and common research methods | Compact, with design details and effect sizes |
| Doctoral | Technical and methodological fluency | Very compact, method specifics, mechanism and uncertainty |
| Professional | Field terms | Lead with what it changes in practice |
| Mixed | The lowest level present | As for that level |

The same paper, four ways (figures are illustrative, not from a real study).

- Introductory. "This randomized study compared what happens to fat molecules in the blood when people eat different diets, such as Mediterranean, Nordic or vegetarian, and looked at how those changes might affect heart disease risk."
- Advanced undergraduate. "A 12-week randomized trial (n = 240) tracked blood lipid profiles across three diets. Heart and metabolic markers improved most on the Mediterranean diet."
- Graduate. "Parallel-arm RCT (n = 240, 12 weeks) comparing Mediterranean, Nordic and vegetarian diets. The Mediterranean arm showed the largest fall in LDL particle count, plausibly driven by the ratio of unsaturated to saturated fat."
- Professional. "A 12-week trial favors the Mediterranean diet on LDL particle measures. For counseling patients at cardiovascular risk, stress foods rich in unsaturated fat, not just low fat."

Mistakes. One summary for every audience. Jargon to sound academic in an introductory class, which students cannot paraphrase. A graduate summary that explains basics, which reads as patronizing.

## Step 6. Write one discussion question per paper

Use the revised Bloom's taxonomy (Anderson and Krathwohl, 2001), which orders thinking from remember and understand up through apply, analyze, evaluate and create.

| Level | Verbs | Question pattern |
|---|---|---|
| Remember | identify, list, recall | What is X? |
| Understand | explain, summarize, classify | Why does X happen? |
| Apply | use, apply, demonstrate | How could this method be applied to Y? |
| Analyze | compare, contrast, examine | Why do X and Y give different results? |
| Evaluate | judge, critique, defend | Do the methods justify this conclusion? |
| Create | design, propose, construct | Design a study that tests the limits of X |

Levels by audience.

| Audience | Aim for | Avoid |
|---|---|---|
| Introductory undergraduate | Understand and simple apply | Pure recall |
| Advanced undergraduate | Apply and simple analyze | Heavy evaluate or create |
| Master's | Apply, analyze, evaluate | Recall, which insults the class |
| Doctoral | Analyze, evaluate, create | Anything below apply |

Rules.
- Never ask a recall question such as "What did the authors find?" or "Summarize the paper". It serves no audience.
- Tie each question to a named learning outcome. "Outcome 3 asks you to design enzymatic processes. How would the kinetics in this paper shape a process for cheese ripening?" If the outcomes were inferred, mark the question as tied to an inferred outcome.
- Aim at the edge of what the class can do, not below it and not far above it.
- Mix levels in an advanced course. Not every reading should demand a new study design.
- Check every question before handing over. Flag recall-only questions and any pitched below or above the audience, and rewrite them with a verb from the right level.

Example pair for an introductory class. The weak one asks "What did the authors find?". The better one asks "If you wanted to lower your heart disease risk through diet, what does this study suggest you change?"

## Step 7. Build the document

Structure.
- Title page with course name, subtitle, date and year range.
- A short introduction on how the list was built.
- The course learning outcomes, in a box, with inferred ones marked.
- One part per section, papers numbered, each with the linked title, authors, venue and year in italics, the summary and the discussion question.
- A footer or final note with the generation date and the audit. Queries sent, papers received, papers cited, and per section the query, returned and selected counts with status.

Keep the content separate from the layout. Gather everything into one structured record first (course title, subtitle, date, year range, intro, outcomes, then sections with their papers, then the audit), and then build the file from it. Layout code is mechanical and reusable, while the summaries and questions need judgment each run, so mixing them makes both harder to change. Use real list styles and full links. The Word build and checks are in the `document` card.

Close with a chat line giving the path, sections, papers cited out of received, and any thin sections.

## Error handling

| Situation | What to do |
|---|---|
| A section returns nothing | Note "limited results, consider adding readings by hand" |
| Three failures in a row | Stop and hand over what was collected |
| Unsupported syllabus format | List the formats you can read and ask for a conversion |
| No learning outcomes | Infer three to five and mark them inferred |
| The document fails to build | Save the structured record so nothing is lost |

## Common mistakes

- Searching topics without the applied domain.
- Padding thin sections.
- Recall questions.
- Summaries pitched at the wrong level.
- Skipping the grouping check.
- Shortened links.

## Related

- [teaching-a-topic.md](teaching-a-topic.md) - teaching; tutoring someone over several sessions instead of a static list.
- [literature-review.md](literature-review.md) - academic search; the shared integrity rules and databases.
- [summarizing-sources.md](summarizing-sources.md) - paper summary; summarizing a paper in more depth.
- [citations.md](citations.md) - bibliography; formatting the entries in a citation style.
- [../plain-writing/sentences-and-words.md](../plain-writing/sentences-and-words.md) - plain language; writing summaries an introductory class can follow.

---
name: dispatch
description: Working rules for code, documents and writing, kept in one place. Use it when the request is real work. Code changes, bugs, tests, reviews, commits and PRs, UI, plans, experiments, slides and PPT, spreadsheets and Excel, Word documents and reports, PDF, emails and updates, SEO, marketing copy, research, meeting notes and data analysis. Skip it for a one line answer or a single small edit.
---

# dispatch

Many skills, kept in one place. Use only the ones this request needs.

## 1. Pick

Match the request against the table, by the role the person is in and the keywords in what they asked. Take one to three cards. One is normal.

| Card | Role | Pick it for |
| --- | --- | --- |
| brainstorm | planner | a new idea, a vague request, unclear scope |
| write-plan | planner, developer | breaking work into steps, a roadmap |
| split-work | planner, developer | several independent parts, subagents |
| lean-code | developer | writing or changing code, a refactor |
| test-first | developer | tests, TDD, new logic |
| root-cause | developer | a bug, an error, a crash, a failing test |
| code-review | reviewer, developer | a diff, a PR, review feedback |
| verify-work | reviewer, developer | proving it works before saying done |
| ui-quality | designer, developer | a page, a screen, a component, accessibility |
| ship-it | developer | a commit, a push, a PR, a release |
| experiment-loop | developer, analyst | making a number better, performance |
| retro | developer, planner | lessons, repeated corrections, writing a skill |
| handoff | developer, planner | saving state, low context, resuming |
| slides | presenter, designer | PPT, a deck, a presentation, a pitch |
| spreadsheet | analyst | Excel, CSV, formulas, a budget, a tracker |
| document | writer | Word, a report, a proposal, a manual |
| pdf | writer, analyst | reading, making, filling or merging a PDF |
| work-writing | writer, presenter | an email, an update, a notice, minutes |
| plain-writing | writer | any text a person will read, AI tells in a draft |
| marketing-copy | marketer, writer | a landing page, an ad, a social post, a headline |
| seo | marketer, writer | search ranking, a site audit, keywords, meta tags, AI search |
| research | analyst, writer | finding sources, a summary of a paper or an article |
| meeting-notes | writer, planner | an agenda, minutes, action items from a transcript |
| data-analysis | analyst | a question about data, cleaning, a metric, a chart |

## 2. Work

- The core rules of every card are at the end of this file. For most requests they are all you need, so start working.
- Open `library/<card>.md` only for the detail. Building a deck, a workbook, a Word file or a PDF needs it. So does a card whose core rules leave you unsure.
- Do not open the cards you did not pick.
- Parts that do not depend on each other can run at the same time. The `split-work` card says how.
- Before you say it is done, prove it. The `verify-work` rules say what counts.

## Core rules

### brainstorm

- No code until what and why are settled and the user said yes to a short design note.
- Read the code and the docs first. Never ask for a fact you can find yourself.
- Ask one question at a time, only the ones that would change the design, each with your own guess attached.
- Offer two or three approaches with the tradeoff of each and your pick.

### write-plan

- A plan is good when a fresh agent with no memory of this chat could carry it out.
- One plan, one deliverable, with success stated as something you can run.
- Cut thin vertical slices. Each task works alone and ends with a check.
- Every requirement maps to a task, and nothing is in the plan that nobody asked for.

### split-work

- Two parts are independent when neither needs the result of the other and they do not edit the same files.
- Run independent parts at the same time. Parts that share a cause, a file or a decision stay together.
- Brief each subagent with the goal, the context, the limits and the shape of the return.
- A subagent saying it is done is a claim. Read the diff and run the tests yourself.
- Answer the user in one piece, outcome first.

### lean-code

- Touch only what the task needs. Every changed line traces back to the request.
- Take the first option that fully works. Skip it, reuse what the codebase has, use the platform, use an installed dependency, and only then write new code.
- No abstraction, option or error handling for a case that does not exist yet.
- Never cut validation at trust boundaries, security, accessibility, or anything the user asked for.
- Finish the job. Update the callers, tests and fixtures the change breaks.

### test-first

- Write one failing test for one behavior and watch it fail for the reason you expect.
- Write the least code that makes it pass, then tidy with the tests green.
- For a bug, the test that reproduces it comes first.
- Test behavior through the public interface. Mock only what you do not own.

### root-cause

- No fix until one mechanism explains everything you see.
- Read the whole error and check what changed recently.
- Make the bug happen on demand with one fast command.
- Test one hypothesis at a time, and undo the change when it is wrong.
- Fix the cause once, at the layer that owns it, and keep the repro as a test.

### code-review

- Read the diff, then the callers and tests around it, against the spec it implements.
- Look in this order. Bugs, risk, scale, scope, missing tests, code to delete.
- One line per finding with `path:line`, the severity, what goes wrong and the fix.
- No findings is a valid result. Leave style to the linter.
- When you receive a review, check each point against the code before acting.

### verify-work

- Evidence before claims. If you did not run it in this session, you do not know it.
- Before saying done, name the check, run it now, read the whole output, and say what it shows.
- Should, probably and seems mean you have not verified.
- Report exactly. Pass, fail, could not run, or blocked.
- Say what you did not verify, and why.

### ui-quality

- Name the subject, the audience and the one job of the screen before building.
- Use the design system and components the project already has.
- Decide colors, type and layout on purpose. If the plan would fit any product, it is a default.
- Every screen handles loading, empty, error and long content, at narrow and wide widths.
- Keyboard, contrast and labels are part of done. Open it in a browser before you report.

### ship-it

- Work on a branch, bring in the latest base and run the full checks before anything lands.
- One logical change per commit, in the convention of the repo.
- A PR says what changed, why and how it was tested. Keep it small.
- Update the docs and the changelog the change made wrong.
- Stop and ask before anything that cannot be undone.

### experiment-loop

- Fix four things first. One metric command, the files you may edit, a guardrail that stays green, a budget per run.
- Run the untouched baseline twice. The gap between the runs is the noise band.
- One change per run. Commit, measure, log a row.
- Keep a change only when it beats the best by more than the noise with the guardrail green. Otherwise revert.
- Never edit the metric or the guardrail in the middle of a run.

### retro

- A lesson that is not written where the next session reads it is lost.
- List the corrections the user gave, the wrong assumptions and the time sinks.
- Fix each at the strongest level that fits. A check, then a tool, then a skill, then a line in the instruction file.
- One lesson, one line, saying what to do and when.
- Show the user the proposed changes before writing to shared files.

### handoff

- Write a note of about thirty lines before context runs out.
- Goal, done, decisions, state, the next three steps and open questions.
- Point at files and commits by path. Do not copy them in.
- Mark each claim as checked or assumed.
- On resume, check the note against the repo and run the tests before touching anything.

### slides

- Ask what the deck is for and how it will be used. A decision, an update or a pitch. Presented live or read alone.
- One message per slide. The title is that message as a full sentence, not a topic label.
- Put the conclusion up front, then the sections that back it, then what you want from the audience.
- Every slide carries one visual that informs. A chart, a diagram, a number, a picture. No walls of bullets.
- Read the saved file back before you hand it over. Slide count, every title, the words on each slide.

### spreadsheet

- Follow the spec to the letter. The tab names, headers and formulas the user named stay exactly as given.
- Calculate with formulas, never pasted results. Change an input and the sheet must update.
- Keep inputs, calculations and results apart, and put every assumption in its own labeled cell.
- Zero formula errors. Read every formula back and check its ranges before you hand it over.
- Editing an existing file? Its conventions beat every rule here. Work on a copy.

### document

- Ask who reads it, what they should do after, and whether a template or a house format exists. A template wins over everything here.
- Put the conclusion or the ask in the first paragraph.
- Build the structure with real heading styles, real lists and real tables, never with bold text and typed spaces.
- Editing an existing file? Keep its styles, numbering and layout. Change only what was asked, on a copy.
- Read the saved file back before you hand it over. Headings, lists, tables, names, dates and amounts.

### pdf

- Find out which kind of PDF it is first. Real text, a scan, or a form. Each needs a different tool.
- To make a PDF, write the content as HTML, Markdown or a document and convert it. Draw one by hand in code only when nothing else fits.
- Never trust extracted text for layout. Render the pages to images and look.
- Work on a copy and keep the original.

### work-writing

- Decide the one thing the reader should know or do before writing a word.
- Put that in the first line and in the subject. A reader who stops there still gets it.
- One message, one ask, with an owner and a date.
- Write for the reader who was not in the room. No inside shorthand without a link or a line of context.
- Match the language, the level of formality and the house format of the people it goes to.

### plain-writing

- Answer first, then the reason, then the next step.
- One idea per sentence. Active voice, a concrete subject, a plain verb, the short word.
- Numbers, names and dates in place of adjectives.
- Cut openers, closers, hedges and any line that repeats the one above.
- Remove AI tells. Forced contrasts, lists of three by habit, dashes everywhere, inflated words.
- Keep code, commands, paths and numbers exact.

### marketing-copy

- Know four things before writing. Who reads it, what they want, the one action to take, and the proof you have.
- Use the words of the customer. Reviews, support tickets and sales calls beat invented phrases.
- One message per piece. The headline says the benefit and the button says what happens next.
- Be specific. A number, a name or a result beats best, easy and powerful.
- Claims need proof. Never invent testimonials, numbers or urgency.

### seo

- Fix in this order. Can it be crawled and indexed, is it fast and usable, does the page answer the search, do others point to it.
- One page, one search intent. Look at what already ranks for the query before writing.
- Write for the person searching. Answer in the first lines, then add the detail.
- Check the rendered page, not only the source. Scripts change titles, links and structured data.
- Report findings by impact, with the fix for each. Never promise a ranking.

### research

- Pin the question first. What decision it feeds, how deep to go, and by when.
- Go to primary sources. Official docs, the paper, the dataset, the filing. A post about a source is a pointer, not a source.
- Every claim carries its source. No citation, no claim.
- Keep what the sources say apart from what you conclude.
- Say how sure you are and what you could not find.

### meeting-notes

- A meeting needs a purpose stated as an outcome. Decide X, agree on Y. Without one, suggest a message instead.
- Notes record decisions, action items and open questions. Not who said what.
- Every action has one owner and a date.
- Send the notes the same day, short enough to read in a minute.
- Write only what was said. Mark anything unclear instead of guessing.

### data-analysis

- Start from the question and the decision it feeds. Agree on what the metric means before computing it.
- Look at the data before analyzing it. Rows, columns, types, missing values, duplicates, date range.
- Never change the raw data. Work on a copy and keep the steps repeatable.
- Check the result before sharing. Totals against a known number, a few rows by hand.
- Lead with the answer, then the evidence, then the limits.

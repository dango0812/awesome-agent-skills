---
name: dispatch
description: Start here for any real task. Keeps many skill cards in one place and reads only the few that fit the request, picked by the role the person is in and the keywords they used. The work starts fast and uses few tokens. Use at the start of every request that is more than a one line answer. Code changes, bugs, tests, reviews, commits and PRs, UI, plans, experiments, slides and PPT, spreadsheets and Excel, Word documents and reports, PDF, emails, updates, SEO, marketing copy, research, meeting notes, data analysis and any other writing.
---

# dispatch

Many skills, kept in one place. Read only the cards this request needs.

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

## 2. Read

- Open `library/<card>.md` for each card you picked, in one step.
- Read the main card whole. For a supporting card the Core section is enough. It is the first twelve lines.
- Do not open the other cards. The table already told you what they are for.

## 3. Work

- Do the work the cards describe, in the order they give.
- Parts that do not depend on each other can run at the same time. The `split-work` card says how.
- Before you say it is done, prove it. The `verify-work` card says what counts.

A one line answer or a one file edit needs none of this. Just do it.

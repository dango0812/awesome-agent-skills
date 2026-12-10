# work-writing

Emails, replies, updates, notices, FAQs and proposals that a busy reader can act on after one read.

## Core

- Decide the one thing the reader should know or do before writing a word.
- Put that in the subject and the first line. A reader who stops there still gets it.
- One message, one ask, with one owner and a date.
- Write for the reader who was not in the room. Give the context they lack and cut what they already have.
- Every name, number, date, amount and link matches the source exactly.
- Match the language, the formality and the house format of the people it goes to.

## Topics

The full working detail for each kind of message lives in the folder `work-writing/`. Start at `work-writing/index.md`, which lists every topic with its keywords, then open only the file that matches the job.

- `work-writing/status-updates.md` for a weekly team update, a leadership status report, a standup or a weekly wrap, and for choosing the state color.
- `work-writing/stakeholder-updates.md` when the same progress must go to executives, a board, engineers, partner teams or customers, or when you must word a risk or an ask.
- `work-writing/briefings-and-digests.md` for a daily briefing, a Monday brief or a weekly prep digest of external calls.
- `work-writing/roadmap-communication.md` for a roadmap view or change, prioritization, release notes, a changelog or a feature announcement.
- `work-writing/change-announcements.md` for a reorg, tool rollout, policy or benefit change, leadership change, acquisition or layoff announcement.
- `work-writing/newsletters-and-faqs.md` for a company newsletter, an FAQ from employee questions, or an internal message with no set format.
- `work-writing/chat-messages.md` whenever the text goes into a chat tool.
- `work-writing/incident-and-escalations.md` for incident updates, an outage note, a postmortem document or an escalation brief.
- `work-writing/customer-replies.md` for a one-to-one reply to a customer.
- `work-writing/payment-reminders.md` for overdue invoice reminders.
- `work-writing/knowledge-base-articles.md` for help center and knowledge base articles.
- `work-writing/inbox-triage.md` for processing an inbox and drafting replies in bulk.
- `work-writing/proposals-and-quotes.md` for a quote, estimate, bid or statement of work built from discovery notes.
- `work-writing/rfp-and-grant-responses.md` for a formal RFP, tender or grant, from go or no-go to post-award duties.
- `work-writing/contracts-sow-nda.md` for a first draft of a service agreement, retainer, partnership agreement, NDA or data processing addendum.
- `work-writing/decision-docs-and-coauthoring.md` for a decision doc, design doc, RFC or strategy brief written with the person who holds the context, and the fresh-reader test.
- `work-writing/technical-docs-planning.md` when asked to write or plan docs for a feature, module or project, to choose between tutorial, how-to, reference and explanation, or to decide where docs live.
- `work-writing/technical-docs-templates.md` for drafting reference, API reference, explanation, how-to and tutorial pages and checking them before commit.
- `work-writing/readme-writing.md` for writing a README or auditing and polishing an existing one.
- `work-writing/onboarding-and-architecture-docs.md` for an onboarding guide, an architecture overview or a guided code tour.
- `work-writing/runbooks-and-sops.md` for an operational runbook or a standard operating procedure with owners and exceptions.

## When to use

- Use it for an email or a reply, a request, a status or leadership update, an announcement, an incident summary, an FAQ, an internal newsletter, a short memo, a proposal or decision doc, and customer emails such as a notice, a renewal reminder or a short sequence. Also a change announcement package, a daily or weekly brief, a roadmap update or release notes, an escalation brief, a knowledge base article, payment reminders, inbox triage, a quote or statement of work, an RFP or grant response, and a first-draft contract or NDA. Technical documentation too, a README, tutorials, how-to guides, reference pages, an onboarding or architecture guide, and runbooks or standard operating procedures.
- Not for page, ad or social copy, which is `marketing-copy`. Not for agendas and minutes, which are `meeting-notes`. Not for a styled Word file, which is `document`. Sentence-level polish is `plain-writing`, and every draft here goes through it at the end.

## Procedure

1. Name the type and the reader. Who gets it, what they already know, what they will do after reading, and how they read it (a phone between meetings, a skim of the first two lines, a careful read before a decision). If several readers need different things, plan separate messages or clearly labeled parts.
2. Read every source in full. The thread, the doc, the numbers, the earlier update. Build a fact sheet in your working notes with each name, number, amount, date, time zone, link, attachment, owner and deadline, copied exactly. Mark what is missing.
3. Handle gaps. In a live session, ask for a missing fact only when guessing it would be costly. When nobody can answer, put a visible placeholder in the draft, such as [missing: approval date], never an invented value, and list each placeholder in the notes to the requester.
4. Write the point in one sentence. If it takes two unrelated sentences, it is two messages. If you cannot write it at all, the message is not ready and the notes should say what is undecided.
5. Pick the shape from the list below and draft lead first. The subject carries the ask or the news. The first line repeats it in a full sentence. Then the reason, then the next step with owner and date.
6. Cut. Delete the first paragraph and see if the message still works. Remove background the reader wrote or already agreed to. Remove any line that restates the one above. One topic per message.
7. Check the draft against the fact sheet, item by item. Then run the `plain-writing` pass.
8. Test it as the reader. For a short message, read it as the busiest recipient and ask whether the ask is clear in ten seconds. For a doc others will decide on, list five to ten questions a reader would ask, then answer each from the draft alone. A fresh subagent given only the draft and the questions is the best tester. Fix every gap it finds and test again until it answers correctly.
9. Hand over the draft ready to send, and keep notes to the requester apart and brief. They hold your assumptions, the placeholders, and anything you could not confirm.

## Shapes

- Request. Subject names the ask and the date, for example "Approve Q3 vendor budget by Friday 14 March". First line, what you need. Two or three lines of why. Then what happens next. Ask questions that take yes or one word to answer.
- Reply. Decision or answer first. Keep only the reasoning that would change whether the reader agrees, usually one fact they lack and the link they need. Do not rebuild context the other person wrote.
- Status update. One state line (on track, at risk, or blocked). Then three parts of one to three sentences each. Progress covers the period since the last update and favors things shipped and milestones hit. Plans cover the coming period and only the top priorities. Problems covers what slows the team, each with what is needed and from whom. Use numbers against the plan or last period. The bigger the team, the coarser the items. Keep the same order every time. It should read in under a minute.
- Leadership update. The decision needed or the risk first, then the evidence in two or three lines, then the options and your pick.
- Announcement or notice. Who is affected, what changes, from when, what they must do and by when, and where questions go. The action and the deadline sit near the top on their own line. Skip history unless it changes what people do.
- Incident summary. What happened, the impact (who, how many, how long), the current status, the cause marked as confirmed or suspected, what is being done, and when the next update comes.
- FAQ. Each question in one sentence, each answer in one or two. Base answers on official sources and link them. Say plainly when an answer is not settled, and flag questions that need a leader to answer.
- Internal newsletter. Only items that matter to most readers, grouped by area, one or two sentences each with a link. Leave out items already sent and team-level detail that belongs in a status update.
- Proposal or decision doc. The decision wanted and its cost first. The problem in the reader's terms with one number that shows its size. Two or three options including doing nothing, each with its tradeoff. Your recommendation. Risks and what would change your mind. The first step and its date. Draft the section with the most unknowns first, usually the proposal itself, and write the summary last.
- Customer email. One job and one primary action per email. A subject of about 40 to 60 characters that still works if it is the only line read, and preview text that extends it instead of repeating it. Length by job, about 50 to 125 words for a transactional note, 150 to 300 for a how-to. Merge fields need a fallback, such as "there" when the first name is empty.
- Email sequence. State the trigger, the goal, the number of emails, the gap between them, and the exit condition, then one block per email with timing, subject, preview, body and action. A price change gets a first notice 30 to 60 days ahead, a reminder about 14 days out, and a final notice about 7 days out, with the exact new price, the date and the options. A failed payment sequence assumes an accident, gives one link to update the card, and says what happens and when if nothing changes.

## Cases to cover

- Every number, amount, date, weekday, time and time zone matches the fact sheet. A date and its weekday agree. A deadline carries a time zone when readers span zones.
- The ask, its owner and its date are present. "Soon" and "ASAP" become a real date or a placeholder.
- Names are spelled as the person spells them, and roles and team names are current.
- Acronyms, project code names and earlier decisions the reader may not know get a short gloss or a link.
- Bad news goes first with its impact and the response. It never hides in the middle.
- Uncertain facts are marked as estimates or unconfirmed, with who will confirm them.
- Sensitive matter (personnel, legal, security, pricing not yet public) is flagged for review and kept out of wide channels.
- Mixed audiences get separate messages or labeled parts, never one message that half fits everyone.
- A reply to a long forwarded chain states the point without quoting the chain.
- A recurring update keeps last time's structure and compares against last time's numbers.
- Links resolve and point to the right version. Attachments named in the text are attached.
- Customer emails handle empty merge fields and empty data. A usage report with nothing in it is worse than no email.
- The draft is in the language of the thread, at the formality the recipients use.
- Nobody is available to answer. Placeholders stay visible and the notes list them.

## Red flags

- "I will set the scene first." Lead with the ask and put the scene after it.
- "They will know what I mean." Gloss the term or add the link.
- "While I am at it, one more topic." Send a second message.
- "The number is close enough." Copy it from the source.
- "I will guess the date for now." Put a placeholder and list it in the notes.
- Opening with a pleasantry such as hoping the email finds them well, or "just checking in". Open with the reason you are writing.
- Closing with "feel free to reach out". Ask for one specific action, or end.
- A subject such as "Update" or "Quick question". Rewrite it to carry the ask or the news.
- A fake "Re:" or a manufactured deadline. Remove it.
- Retelling what the reader wrote to you. Answer it.
- Your notes to the requester mixed into the draft. Move them out.

## Check

- The subject and first line alone give the point and the ask.
- Every item on the fact sheet appears correctly, and nothing in the draft is missing from the fact sheet.
- Every ask has one owner and a date, or a visible placeholder.
- The reader test passes. A cold reader answers the predicted questions correctly from the draft alone.
- The cut test passes. No paragraph can go without losing something the reader needs.
- The `plain-writing` pass is done.
- Links open, attachments are present, merge fields have fallbacks.
- The draft is ready to send as it is, and the notes to the requester are short and separate.

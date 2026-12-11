# Email strategy and copy

The rules behind every marketing and lifecycle email, covering what to ask first, core principles, length and timing, subject lines and preview text, body structure and tone, generated-copy tells, buttons, personalization, segmentation, testing, metrics with the caveat on opens, sending setup and the output format.

Keywords: email marketing, lifecycle email, email copy, subject line, preview text, email cadence, personalization, segmentation, email testing, open rate, click rate, unsubscribe rate, sender setup, 이메일 마케팅, 라이프사이클 이메일, 제목줄, 프리뷰 텍스트, 발송 주기, 개인화, 세분화, 오픈율

Sequences are in [lifecycle-email-sequences.md](lifecycle-email-sequences.md), the full catalog of lifecycle emails in [lifecycle-email-types.md](lifecycle-email-types.md), and cold outreach (people who never opted in) in [outbound-cold-email.md](outbound-cold-email.md).

## First understand

Read the product marketing context doc, including any record of angles, offers and formats already tested, and do not re-propose those as new; apply active lessons unless told otherwise. Then ask: the sequence type (welcome, nurture, re-engagement, post-purchase, event, educational, sales, launch, upgrade, win-back); who the audience is, what triggered entry, what they already know and their relationship with you; the primary conversion goal plus relationship and segmentation goals and what success means; what other emails they receive; current performance. Apply brand voice if it is set, otherwise use a clear, conversational professional tone and say so.

Headless default: when details are missing, choose the sequence type from the trigger, use the templates in [lifecycle-email-sequences.md](lifecycle-email-sequences.md), write complete drafts, and list assumptions (audience, goal, exit event) at the top.

Raise these unprompted: low trial-to-paid conversion (ask whether a trial-ending sequence exists before suggesting pricing changes); healthy opens with weak clicks (look at body and button specificity before subject lines); "we should do email marketing" (pin down the sequence type first); a launch coming (align email with in-app messages and the landing page); a list going cold (re-engagement with progressive offers before buying more traffic).

## Principles

1. One email, one job, one main call to action.
2. Value before the ask; earn the right to sell.
3. Relevance over volume; fewer, better, segmented emails.
4. A clear path forward; every email moves the reader somewhere useful.

## Length and timing

Sequence length: welcome 3 to 7 emails, nurture 5 to 10, onboarding 5 to 10, re-engagement 3 to 5, depending on sales cycle, product complexity and relationship stage.

Spacing: welcome at once, early emails one to two days apart, nurture two to four days apart, long-term weekly or every two weeks. Avoid weekends for business audiences and test them for consumers; send in the recipient's local time. Timing can adapt to engagement, for example sooner after a click.

## Subject lines and preview text

Clear beats clever and specific beats vague; lead with a benefit or honest curiosity. One source suggests 40 to 60 characters, another under 50 for mobile; both are rules of thumb, so check how your audience's clients truncate. Emoji are polarizing, so test them. Patterns: a question ("still struggling with x?"), how-to ("how to get y in z days"), a number ("3 ways to y"), direct ("name, your report is ready"), a story tease ("the mistake I made with x"). Give two or three options per email for testing.

Preview text extends the subject without repeating it and completes the thought or adds intrigue. Sources range from about 40 to 140 characters; what shows depends on the client.

The subject must hold up as the only line read. No fake "Re:" or "Fwd:", no "you won't believe", no fire-emoji "big news".

## Body

Structure: a hook in the first line, context on why it matters to them, the useful content, the call to action, and a human sign-off. Short paragraphs of one to three sentences, white space, bullets for scanning, sparing bold, mobile first. Conversational, first and second person, active voice, friendly within the brand; read it aloud to check it sounds like a person.

Length: 50 to 125 words for transactional, 150 to 300 for educational, 300 to 500 for story-driven. Long only if it earns it.

Avoid generated-copy tells that teach readers to skip you: contrast reveals ("it's not x, it's y"; state y with its reason), negation lists ("no x, no y, no z"; a single "no card required" is fine), trailing pile-ons after a finished claim, self-answered questions and colon reveals ("the result? 3x faster"), stock phrases ("say goodbye to", "unlock the power of", "take it to the next level", "here's the thing"), stock openers ("I hope this finds you well", "just checking in", "great news!"; open with the reason for writing) and filler sign-offs ("feel free to reach out with any questions"; ask for one action or stop). Keep dashes out of subject and preview lines. The full list is in [copy-ai-tells.md](copy-ai-tells.md).

Buttons for the primary action, text links for secondary ones, one primary action per email, button text as action plus outcome ([copy-headlines-and-ctas.md](copy-headlines-and-ctas.md)).

## Personalization and segmentation

Merge fields: first name with a fallback ("there"), company for business audiences, relevant data like plan or usage. Dynamic content by segment, behavior or stage. Triggered emails (a feature used, a milestone hit, inactivity) are more relevant than purely time-based ones.

Segment by behavior (clickers versus non-clickers, active versus inactive), stage (trial versus paid, new versus long-term, engaged versus at risk) and profile (industry, role, use case, company size). Avoid segmenting or branching on opens alone for the reason below.

## Testing and metrics

Test subject lines first (largest effect), then send time, length, button placement and wording, personalization depth and sequence timing. One variable at a time, enough sample for significance, and write down what you learned ([../data-analysis/ab-test-design.md](../data-analysis/ab-test-design.md)).

Metrics: click rate (one source's benchmark 2 to 5 percent), unsubscribe rate (keep under about 0.5 percent), conversion on the sequence goal, revenue per email, time to conversion and drop-off by email. Open rates have been inflated since 2021 by mail privacy features that preload images, so treat opens as a trend within one list, never against a benchmark, and do not judge a rollout on opens. Benchmarks by sequence type are in [lifecycle-email-sequences.md](lifecycle-email-sequences.md). Review weekly for the first month, then monthly.

## Sending setup

Send marketing and lifecycle email from an authenticated domain through a proper sending platform, keep suppression and unsubscribe lists, and keep bulk sending on a separate subdomain from personal mail where possible. Deliverability detail is in [outbound-deliverability.md](outbound-deliverability.md).

A source checked on 6 December 2026 reports that a major webmail provider ends third-party "send as" for personal accounts in January 2027 (unverified, recheck before acting); hosted business mailboxes and platforms sending through their own authenticated domain are unaffected. If a sequence depends on that feature, move to the mail provider's own interface or a tool connected directly through its supported mail protocols, or migrate the domain to a hosted business mailbox. Before switching all sends, test from and reply-to addresses, replies, authentication alignment, bounces and a small end-to-end run; carry over suppression lists and automation state so nobody is re-enrolled or double-sent; and classify bounces from provider evidence rather than inferring an outage from one rejection.

Without a connected tool, deliver copy-ready drafts plus a setup checklist: create the automation, set the entry trigger, add each email with its delay, configure branches and exits, and set up tracking for the chosen metrics ([tracking-conversion-setup.md](tracking-conversion-setup.md)).

## Output

Sequence overview: name, trigger, goal, number of emails, timing, exit conditions; for five or more emails start with a table of number, subject, purpose, timing, main action and condition. For each email: name and purpose in one sentence, send timing, subject options, preview text, full body, button text and destination, segment or condition notes. Then a flow diagram with branches and exits, branching and suppression notes, two or three test ideas with how to judge them, and the metrics plan. Flag any conflict with other sequences the audience receives.

A quick quality pass before handing off (restoring one source's analyzer as a method): check pacing against the spacing above, that subject lines vary in pattern, that each email has one consistent main action, and that every email has an exit or suppression rule. Fix any failure before delivering.

## Related

- [lifecycle-email-sequences.md](lifecycle-email-sequences.md), email sequence, ready-made sequence templates.
- [lifecycle-email-types.md](lifecycle-email-types.md), lifecycle email, the catalog and audit checklist.
- [copy-ai-tells.md](copy-ai-tells.md), email copy, the full tells list.
- [outbound-cold-email.md](outbound-cold-email.md), cold email, outreach to people who did not opt in.
- [../data-analysis/campaign-metrics-and-benchmarks.md](../data-analysis/campaign-metrics-and-benchmarks.md), email benchmarks, cross-channel metrics.

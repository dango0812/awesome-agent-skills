# Entity dossier

How to research one specific company, person, nonprofit or public body for a decision, by testing a stated hypothesis with evidence that could disprove it, and how to turn findings into meeting hooks.

Keywords: dossier, due diligence, background check, company research, person research, meeting prep, investment diligence, acquisition diligence, hypothesis testing, disconfirming evidence, confirmation bias, source tier, red flags, conversation hooks, sec filings, 10-k, form 990, 실사, 기업 실사, 인물 조사, 미팅 준비, 가설 검증, 반증, 확증 편향, 레드 플래그

## When to open this

- "Prep me for a meeting with X", "due diligence on Y", "is this founder what they claim".
- A decision depends on what is true about one named entity.

Prospect research for sales outreach is in [account-research.md](account-research.md). A wider investigation with many hypotheses is in [rigorous-investigation.md](rigorous-investigation.md). Rating sources is in [source-evaluation.md](source-evaluation.md). If the dossier must be a styled Word file, the layout belongs to `document`.

## The anchor is a hypothesis

A dossier that confirms what the reader already thinks is worthless for a decision. New information lives in the evidence that could prove the belief wrong. So the work starts from a stated hypothesis and spends a fixed share of the search on trying to refute it. Without one it becomes an encyclopedia entry.

Good: "I am pitching this company Tuesday. I think they are moving their AI spend onto their own platform. Test that, and give me three openers tied to what you find." Not useful: "Tell me about this company."

## Intake

Settle these one at a time in a live session. In a headless run, take what the request gives, fill gaps with the defaults, and list your reading in the report.

1. Identity. The exact name plus a second identifier: a website or company registry entry for an organization; employer, role and city or a profile link for a person. Refuse to proceed on an ambiguous name. Two firms called "Atlas" or forty people with the same name will merge into nonsense.
2. Type. Person, company, nonprofit, government body, or other with a one-line description. The type decides the sources.
3. Purpose. Sales meeting or partnership pitch, investment diligence, acquisition diligence, journalism, job interview prep, competitive intelligence, personal vetting (a hire, a business partner), or other. The purpose sets the angle, the depth and how sensitive to be.
4. Hypothesis. Required. What does the reader already believe, and what should be confirmed or disproved? If they have none, push back once: commit to a guess that can be updated. If still none, use the fallback "what is the most surprising thing that would change someone's view of this entity", and say in the report that the fallback was used.
5. Depth. A brief of about 10 searches that skips the network and reputation passes, or a full dossier. Default is the full dossier for diligence and the brief for a sales meeting.
6. Sensitivities, only for journalism and personal vetting. Topics to exclude, such as health, family or politics.

Do not reopen intake once searching starts.

A hypothesis vague enough that anything supports it ("this person is competent") cannot be tested. Push for the specific claim: competent at running a team of 50? At raising the next round?

## Pin down the entity

- Person: a profile link, or employer, role and city.
- Company: the web domain, or the legal name and where it is incorporated.
- Nonprofit: the tax registration number, or the legal name and state.
- Government body: the official site.

If it is still ambiguous, stop and ask again.

## Sources by entity type

Tier every source. Primary means official records and the entity's own statements. Secondary means mainstream news and trade press. Tertiary means blogs, forums and social posts.

| Type | Primary | Secondary | Tertiary |
| --- | --- | --- | --- |
| Person | Own profile pages and personal site, court records (journalism and vetting only), academic publications | News, public code profile for technical people, conference talks, podcasts, books and articles they wrote | Social posts, forum mentions, anonymous reviews of them as a manager, personal blog |
| Company | Official site (about, leadership, news, careers, pricing), securities filings for listed companies, court and regulator records, patents | Startup and funding databases, news, trade press, investor letters, analyst reports | Employer review sites, technical forums, company social page, code activity for tech firms |
| Nonprofit | Annual tax filings (in the US, Form 990, free through public explorers), official site and impact reports, state charity registry | News, charity rating sites, board members' profiles | Social posts, donor forums |
| Government body | Official site, official register of rules and notices, audit office and inspector general reports, legislative testimony | News, think tank reports | Forums, opinion pieces |

Priority by purpose.

| Purpose | Start with |
| --- | --- |
| Sales pitch | Official site, recent news, leadership, product launches, the person's recent public statements |
| Investment in a founder or company | Filings, funding records, news, patents, the founder's profile, code and court records |
| Acquisition | Filings, court records, patent portfolio, employee reviews for culture |
| Competitive intelligence | Filings, product launches, hiring patterns, patents |
| Interview prep | The person's profile, public talks, writing, code |
| Journalism | Court records, filings, regulator actions, and named sources |
| Nonprofit donor or board check | Tax filings, impact reports, board, financial trends |

For US-listed companies, the securities regulator's free filing system is always primary. The annual report (10-K) has audited financials, the quarterly report (10-Q) updates them, and current reports (8-K) announce material events such as a CEO change or an acquisition. A going-concern note in an annual report is a serious red flag. The system's data API asks automated clients to send a User-Agent header with contact details, so set one when you query it, and keep it generic if you are not allowed to share the user's details.

For US nonprofit tax filings, useful signals are the program share of total expenses (beware that a very low overhead figure can mean misclassified costs), executive pay (Schedule J), the share of independent board members, and related-party transactions (Schedule L).

When a source is blocked or down, retry once, then fall back (news search for a blocked profile page, news and registries for a missing funding database) and record the gap. Never fill a gap from memory. Anything you know only from background knowledge is labeled as background to verify and is not counted as a finding. Data from a paid tool is labeled with the tool's name.

## Search for and against

Classify every search before you run it as supporting (it would confirm the hypothesis if results came back favorable) or disconfirming (it would refute it). Spend at least 30 percent of searches on disconfirming queries, and check the ratio after every few searches and at the end. Without that floor, searches drift to about one in ten against. A 50 percent split sounds balanced but tends to over-correct, since most hypotheses are partly true.

Build a disconfirming query for each supporting one. It must look for evidence that would refute the claim, not a softer version of the same query.

| Hypothesis | Supporting query | Disconfirming query |
| --- | --- | --- |
| Moving AI spend onto their own platform | "<company> own platform adoption" | "<company> third-party model partnerships", "<company> vendor diversification" |
| The CEO is out of their depth | "<CEO> strategy failures" | "<CEO> traction wins" |
| The nonprofit's overhead is suspicious | "<nonprofit> overhead complaints" | "<nonprofit> program spending" |
| This person is technical enough for the role | "<person> skills gaps" | "<person> technical accomplishments" |

Ways to flip a query: the opposite word (consolidating, diversifying), counter-examples (failures, wins), negation (claims, false claims), comparison (best, weaknesses against alternatives), a time shift (now, five years ago), the other stakeholders (investors say, critics say).

## Verdict

Weigh by evidence quality, not by count.

| Verdict | When |
| --- | --- |
| Supported | Supporting evidence clearly outweighs the other side, roughly two to one or more, and both sides were well sourced |
| Partly supported | More support than not, but real disconfirming evidence exists |
| Disproved | Disconfirming evidence outweighs support |
| Inconclusive | Roughly balanced, or too little evidence either way |

One primary disconfirming source (a filing, a court record) outweighs five tertiary supporting posts. Ten supporting results and none against usually means the disconfirming searches were never really done. Do them. The summary must not say "supported" while the body shows strong evidence against.

## The rest of the passes

- Activity timeline. The last 12 months by default (longer for founding facts), newest first: news, funding and financial events, hires and departures, launches, legal events, strategy changes. Each entry linked and tiered.
- Network. For companies, investors, named customers and partners. For people, co-founders, advisors, employers and board seats. For nonprofits, funders and board. Five to ten entries, ranked by relevance to the hypothesis.
- Reputation. News sentiment over the last 12 months, employer review ratings with a few representative reviews, peer mentions. Reputation data is noisy, so tier it and say so. If there is little signal, write "limited public signal" rather than guess.
- Red flags. Litigation, regulator actions, unusual departures of key people within the last 90 days, financial warnings, sustained negative coverage. State them plainly with their tier, never sensationalize.

## Conversation hooks

Three to five hooks, each tied to a specific finding. Three strong ones beat five padded ones.

Each hook has the finding (dated, linked, tiered), a suggested line the reader can adapt, and a link to the purpose or the hypothesis. Hooks inherit their finding's tier: a primary source can be led with confidently, a secondary one with the source named, a tertiary one only cautiously.

| Generic, useless | Tied to a finding |
| --- | --- |
| "Ask about their roadmap." | "They announced the acquisition of X two weeks ago (trade press). Try: 'I saw the X news. How does that change your plans for Y?'" |
| "Ask about hiring." | "Their head of engineering left three weeks ago and a director role was posted last Friday (their careers page). Try: 'I noticed the leadership change. What is the engineering focus now?'" |
| "Talk about pricing." | "Their pricing page added a usage tier last week (official site). Try: 'Was the new usage tier driven by customers or by competitors?'" |

Fails: generic, unsourced, speculative ("they might be considering"), older than six months without saying so, built on an excluded sensitive topic, or networking small talk ("we went to the same school").

Hook style by purpose. Sales: their recent moves, showing homework. Investment: contradictions, raised as questions, not accusations. Acquisition: fit and leadership stability. Journalism: getting specific findings on the record. Interview prep: knowledge of their actual work. Competitive intelligence: turn hooks into internal briefing notes. Personal vetting: usually no hooks.

## Dossier structure

1. Summary. Who they are, why they matter, the verdict on the hypothesis, three things to know.
2. Identity facts. Founded or born, location, size or stage, role, key affiliations, each sourced.
3. Hypothesis test. The hypothesis word for word, three to five supporting points, three to five disconfirming points, each cited, and two or three sentences on how the weight falls.
4. Twelve-month timeline.
5. Network.
6. Reputation, with its caveat.
7. Red flags, tiered.
8. Conversation hooks.
9. Sources and audit. Every source with its tier. A search table with number, query, supporting or disconfirming, results returned, results cited. Counts of queries sent, sources received and sources cited, broken down by tier. Failed searches. Any paid tool used.

Save it with the entity and the date in the file name. In the chat reply, give the path, the verdict, the audit counts and the tier breakdown. Topics excluded at the reader's request are left out of the document and mentioned only in the chat reply, so the reader knows the exclusion was honored.

## When things go wrong

| Problem | Do this |
| --- | --- |
| The name is ambiguous | Stop and ask for a second identifier |
| No hypothesis after one push | Use the surprise fallback and note it |
| No public footprint | Say so, suggest a different name or an early-stage entity. Never invent |
| A source is blocked | Note it, fall back, suggest the reader verify by hand |
| Sparse reputation data | Write "limited public signal" |
| A sensitive topic surfaces that was excluded | Leave it out and say so in chat |
| Three tool failures in a row | Stop, tell the reader, hand over what you have |

## Related

- [account-research.md](account-research.md) - company research; lighter prospect research for outreach.
- [rigorous-investigation.md](rigorous-investigation.md) - hypothesis testing; deeper investigations with an adversarial pass.
- [source-evaluation.md](source-evaluation.md) - source tier; rating what the searches return.
- [search-strategy.md](search-strategy.md) - query; building and flipping search queries.
- [competitive-analysis.md](competitive-analysis.md) - competitive intelligence; when the subject is a competitor.
- [research-ethics-and-privacy.md](research-ethics-and-privacy.md) - personal data; limits when researching a private person.
- [../meeting-notes/briefings-and-call-prep.md](../meeting-notes/briefings-and-call-prep.md) - meeting prep; turning the dossier into a call brief.

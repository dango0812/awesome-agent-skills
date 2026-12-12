# Sentences and words

The sentence pass and the word pass that turn a correct draft into one a reader gets in one read.

Keywords: plain language, plain english, readability, sentence length, active voice, word choice, filler words, weasel words, jargon, acronyms, simplified technical english, ste, asd-ste100, concise, wordy, formatting choices, lists vs prose, 쉬운 글, 쉬운 말, 간결한 문장, 문장 길이, 능동태, 불필요한 말, 군더더기 빼기, 약어, 쉽게 쓰기

## The sentence pass

Run it on every draft after the structure is right.

1. One idea per sentence. A sentence doing two jobs gets split, or you pick one job.
2. Length. Most sentences under about 20 words. None over about 30 without a reason, such as a list inside the sentence the reader can follow. Simplified Technical English (ASD-STE100), the controlled language used for aircraft manuals, caps procedural sentences at 20 words and descriptive sentences at 25. Treat those as a firm ceiling for instructions and a good target elsewhere.
3. Active voice where it shows who acts. "The script deletes the cache" beats "the cache is deleted". Keep passive when the actor is unknown or irrelevant.
4. A concrete subject and a plain verb. "We decided" beats "a decision was reached".
5. Imperative for steps. "Run the tests." Not "you will want to run the tests".
6. Address the reader as "you" in instructions and docs. Use "we" only for things your team does, never to mean the reader.
7. Present tense, unless you describe something that happens later.
8. Each pronoun has one obvious referent. If "it" could mean two things, name the thing.
9. One name for each thing. Never rotate synonyms to avoid repetition (the tool, the utility, the solution). A reader assumes a new word means a new thing.
10. Positive form. "Keep the file" over "do not delete the file" when both say the same. Never a double negative ("not uncommon").
11. Requirements use "must". "Should" means optional to many readers. "May" means allowed.
12. Each sentence parses on one read. If you had to read it twice, the reader will too. Rewrite it.
13. Rhetorical questions go. State the answer.
14. Paragraphs of two to four sentences, one idea each. A one-sentence paragraph is fine when it carries a new fact.
15. A paragraph opens with its point, not with a recap of the paragraph before ("As we saw above").
16. Contractions are fine in most prose. Follow the house style or the writer's sample.

## The word pass

### Plain words

| Instead of | Write |
|---|---|
| utilize, leverage | use |
| facilitate | help, let |
| approximately | about |
| commence, initiate | start |
| terminate | end, stop |
| therefore, consequently | so |
| in order to | to |
| prior to | before |
| subsequent to | after |
| at this point in time | now |
| due to the fact that, the reason is because | because |
| in the event that | if |
| a large number of | many (or the number) |
| has the ability to | can |
| is able to | can |
| make a decision | decide |
| perform an analysis of | analyze |
| provide assistance | help |
| with regard to, in terms of | about, for |
| ensure | make sure, check (or say what is checked) |
| implement a solution for | fix |

### Words to cut or replace

- Filler. just, really, very, basically, actually, simply, essentially, literally, quite, rather, totally.
- Promises the reader may not feel. easy, simple, quick, straightforward, obviously, of course. Say what the reader does and how long it takes instead ("two commands, about a minute").
- Weasel words. "Many users", "significantly faster", "often", "some experts". Replace with the figure and its source, or cut.
- Vague quantifiers. "Several", "a number of", "various", "a lot". Give the number when you have it.
- Filler verbs that hide the action. "Perform a migration" becomes "migrate". "Provide support for" becomes "support". "Make use of" becomes "use".
- Datasheet voice. "Provides", "is configurable", "offers the ability to". Say what the reader does. "You can set the timeout" or "Set the timeout with `--timeout`".
- Machines doing human things. A server does not "think", a function does not "want", a test does not "complain". Say what it does (returns, fails, logs).
- Stock framing that would fit any page. "In today's fast-paced world", "in the modern era", "when it comes to". Start with the subject of this page.

### Terms, acronyms and jargon

- Spell out an acronym on first use, then use the short form. Skip this for terms every reader surely knows (API, URL, PDF, CEO), and for a team that uses the acronym daily.
- Never invent abbreviations to save space (cfg, impl, fn, msg in prose). They cost the reader more than they save.
- A term with no plain synonym stays. Add a short gloss or a link on first use if the reader may lack it.
- Define a term where it first appears and link to its fuller explanation.
- Keep the exact spelling and casing a project or glossary uses for its terms.

### Numbers, units, dates

- Numbers, names and dates beat adjectives. "Cut load time from 3.2 s to 1.1 s" beats "dramatically faster".
- Keep every number exact, with its unit, period and base. Never round a number you were given unless asked.
- A space between a number and its unit (64 KB, 200 ms, 30 s) is the SI rule. Some house styles drop it for seconds (30s). Follow the house style when there is one.
- Use the uppercase symbol for data sizes (KB, MB, GB). Use KiB, MiB and GiB only when the distinction between powers of 2 and 10 matters and the reader knows it.
- Write dates so they cannot be misread across regions. "3 April 2026" or the ISO form 2026-04-03, not 03/04/26.

## Format choices

Choose the form by what the content is, not by habit.

| Content | Form |
|---|---|
| An argument, a reason, a tradeoff | Prose. Lists break the links between claims. |
| Parallel items a reader scans | A list. If the items are not truly parallel, prose is better. |
| Steps in order | A numbered list, one action per step. |
| The same fields repeated three or more times | A table. |
| A tip, a warning, an aside that would derail the main line | A callout block, only if it truly derails. Otherwise keep it inline. |
| The exact wording matters | A quote. Paraphrase when only the idea matters. |
| Anything multi-line, runnable or illustrative | A code block with a language tag. One identifier goes in inline code. |
| A term that looks wrong in a normal font (a file name, a flag) | Inline code. |

Lists.
- Introduce a list with a full sentence.
- Keep items grammatically parallel. All start with a verb, or all are noun phrases.
- End items with periods only when they are full sentences, and be consistent inside one list.

Headings.
- Sentence case.
- A heading names what the section holds, so a reader can predict the section from the heading alone.
- The first sentence under a heading does not repeat it.

Emphasis.
- Bold only for a UI element the reader must find, or one critical fact. Never for general emphasis. Put the point first instead.

Links.
- Link text names the destination ("the install guide"), never "here", "this link" or a bare URL in prose.

## Check

- Read every sentence over 25 words and split it or justify it.
- Search for the filler and weasel words above.
- Every acronym is spelled out on first use or surely known.
- Every number has its unit and matches the source.
- Each list is parallel. Each table earns its rows.

## Related

- [rewrite-workflow.md](rewrite-workflow.md). sentence pass. Where this pass sits in the full edit.
- [tells-rhythm-inflation-format.md](tells-rhythm-inflation-format.md). passive voice, bold, headings. The pattern view of the same problems.
- [docs-style-review.md](docs-style-review.md). headings, lists, units. The full house-style checklist for docs pages.
- [terse-and-compressed.md](terse-and-compressed.md). concise. Going shorter than plain when the reader wants it.
- [multilingual-editing.md](multilingual-editing.md). 쉬운 글. Plain-language rules for readers who are not native speakers and for Korean text.
- [../retro/skill-body-patterns.md](../retro/skill-body-patterns.md). concise, terminology. One term per thing and imperative voice in instruction files.

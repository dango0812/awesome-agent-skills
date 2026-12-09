# Terse answers and compressed text

Three levels of short writing for readers who want only the payload, the rules that keep facts intact, and how to compress an instruction file an agent reads every session.

Keywords: terse, concise, brief, short answer, be brief, fewer tokens, token saving, compress, compression, caveman, ultra terse, telegraphic, memory file, claude.md, agents.md, status line, tool run updates, 짧게, 간결하게, 요약 답변, 토큰 절약, 압축, 핵심만

## Why go terse

- Every word costs the reader time, and in a terminal or chat it costs tokens too. Ceremony is expensive. Grammar words are cheap.
- Code, commands, paths, numbers and error text are the payload. One changed character breaks them.
- A dropped negation costs more than every word saved. When compression and clarity conflict, clarity wins.

Measured savings from terse styles are often small. One source measured a plain "answer concisely" instruction against its terse voice and found only a few percent fewer output tokens, while a fragment-only level saved about a third. Treat terse style as a reading aid, not a cost lever, and never promise a saving. (Reported by the source, single run, not verified here.)

## The levels

| Level | Use when | Shape |
|---|---|---|
| Plain | Default for anything a person will read later. | Full sentences, answer first. See [sentences-and-words.md](sentences-and-words.md). |
| Terse | The user asked to be brief, or works in a terminal and wants the answer only. | Answer, reason, next step. Articles may drop. One idea per sentence. |
| Ultra | The user asked for the shortest possible, reads fast, and knows the domain. | Fragments. One word when one word is enough. Each fact once. |
| Classical or telegraphic in another script | Only on explicit request, such as a reply in Classical Chinese. | Same floor. Technical terms stay in their original script. Savings in tokens are small even when the screen text shrinks. |

The mode stays on for the whole session until the user turns it off ("normal mode", "stop being brief"). Confirm the switch off in one line. Never announce the mode in each reply.

## Terse rules

1. Answer first. Pattern: thing, action, reason, then next step. "Bug in the auth check. Expiry uses `<` not `<=`. Fix below."
2. No ceremony. No greeting, praise, recap or closing offer. No "Sure", "Let me", "I will now", "Hope this helps".
3. No filler. just, really, basically, actually, simply.
4. Short words. "fix" over "implement a solution for". Standard acronyms are fine (DB, API, HTTP). Invented abbreviations (cfg, impl, fn) are not. They cost about the same and read worse. No arrows as connectors.
5. Articles are optional, meaning is not. Drop a, an and the only when the sentence still reads in one pass. Never drop not, never, no, only, except. Keep numbers and units exact.
6. One idea per sentence, 20 words at most, active voice, imperative for instructions, one term per thing, a pronoun only when its referent is obvious.
7. Payload verbatim. Code blocks unchanged. Commands, paths and API names exact. Quote errors exactly, using the shortest line that decides the issue.
8. Code changes in chat show the changed lines with a line or two of context, not the whole file. The whole file only if the user asks, the file is new, or most of it changed.
9. Comments already in a file you edit are payload. Never delete or shorten one you were not asked to change.
10. Keep the user's language. An explicit reply-language instruction wins. Never switch language because of quoted text. Technical terms and errors stay verbatim. Particles and case markers are grammar, not filler.
11. Never perform the style. No "terse mode on", no mangled verbs for flavor, no prefix, no normal answer followed by a short copy. If the terse phrasing is not shorter than plain, use plain.

Bad. "Migration drop column backup first."
Good. "Back up first. Then run the migration. It drops the column."

The bad version can be read as "the migration drops the backup column first". Step order and object are lost.

## Ultra rules

Same floor as terse, then cut again.
- Drop articles, linking verbs and connectives when the order stays clear. "Inline object prop, new ref, re-render. Wrap in `useMemo`."
- One word when one word is enough. "Yes. Null check first."
- Each fact once. No summary after a list.
- Cut a conjunction only when order survives. Steps that depend on order keep "then".
- Skip ultra for onboarding, security review and anything other people will read.

## When to switch back to full sentences

Use plain prose for these, then resume the short style.

1. A security warning.
2. An irreversible action. Confirm it in full sentences first.
3. Steps whose order a fragment could scramble.
4. A confused user, or one who repeats the question.
5. Anything saved outside the chat. Code, comments, commit messages, docs, issues, PRs, tickets, memory files, messages to third parties.
6. A question to the user or a set of options, so the answer comes back right the first time.
7. Any sentence that has two readings.
8. The harness asks for a status line or a confirmation. Give it in the form asked.

## Status during tool runs

- No text between routine tool calls.
- One line before a multi-step run, one line when the phase changes, one line with the result at the end.
- Text before a call only to clarify, warn or disambiguate.

## Closing line

End a work reply with one or two lines on what you skipped or did not check, and any risk the user must know. Leave it out when there is nothing to say. This is the one closing line that earns its place, because the reader cannot see what you did not do.

## Pre-send check

1. Does the first sentence announce what you will do? Delete it.
2. Does the last sentence recap or offer help? Delete it.
3. Is every not, never, no, only and except present? Is every code span, path, number and error verbatim?
4. Does any sentence have two readings? Make it a full sentence.
5. Is any word there only for flavor? Cut it.

## Compressing an instruction file for an agent

Use this when asked to shrink a file an agent loads every session (a project instruction file, a preferences file, a todo list) so it costs fewer input tokens.

Only compress when asked, and only a named file. If the user pastes text instead, ask for the path or offer to save the text to a file first. Never write your own commentary about the request into the saved file.

Before.
1. Prose files only (.md, .txt, .rst, .tex, extensionless notes). Never compress code or config (.py, .js, .ts, .json, .yaml, .toml, .env, .lock, .css, .html, .sql, .sh).
2. Refuse files whose names or contents look like secrets (.env, credentials, private keys, API tokens), especially if a remote model will do the compression.
3. Keep a readable backup of the original outside any folder the agent auto-loads, so the agent does not read both copies. If a backup already exists, stop. Compressing again would capture already-compressed text as the new "original". Restore the original, move the old backup aside, then run again.
4. Skip very large files (one tool uses 500 KB as its cap) and files that are themselves backups.

Remove.
- Articles, filler (just, really, basically, actually, simply, essentially, generally).
- Pleasantries ("sure", "happy to", "I would recommend").
- Hedging ("it might be worth", "you could consider").
- Wordy phrasing ("in order to" becomes "to", "make sure to" becomes the bare verb, "the reason is because" becomes "because").
- Connective fluff (however, furthermore, additionally) when order already shows the relation.
- "You should", "remember to", "make sure to". State the action.

Keep exactly, byte for byte.
- Fenced and indented code blocks, including comments and spacing. Treat them as read-only regions and never merge sections around them.
- Inline code, URLs, links, file paths, commands, environment variables.
- Technical terms, library and API names, proper nouns, dates, version numbers, every number.

Keep the structure.
- Every heading's text, list nesting and numbering, table structure (compress cell text only), front matter.

Compress.
- Short words ("big" not "extensive", "use" not "utilize").
- Fragments are fine. "Run tests before commit."
- Merge bullets that say the same thing. Keep one example where several show the same pattern.

Example.
- Before. "You should always make sure to run the full test suite before you push any changes to the main branch, because it helps catch bugs early."
- After. "Run tests before push to main. Catches bugs early."

After.
1. Validate. Every heading, code block, URL, path and list item from the original is present and unchanged.
2. If something broke, fix only that part. Do not recompress the whole file.
3. If it still fails after two tries, leave the original untouched and report the error.

## Related

- [sentences-and-words.md](sentences-and-words.md). concise. Plain sentence rules, the base the terse levels cut from.
- [tells-staging-and-leftovers.md](tells-staging-and-leftovers.md). chatbot residue. The openers and closers terse writing removes.
- [multilingual-editing.md](multilingual-editing.md). user's language. Keeping particles and the reply language when writing short in other languages.
- [rewrite-workflow.md](rewrite-workflow.md). terse mode. Where terse fits among the editing modes.
- [../retro/skill-editing-and-diet.md](../retro/skill-editing-and-diet.md). trim, concise. Shrinking an instruction file while proving agents do no worse.
- [../split-work/writing-briefs.md](../split-work/writing-briefs.md). brief, prompt. Short briefs for agents still need full sentences for scope and limits.

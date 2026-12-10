# Terse reply modes and when they hurt

How to run a very short reply style when a user asks for one, what it must never cut, and when to drop back to full sentences.

Keywords: terse mode, terse output, concise replies, short answers, brevity, fragments, telegraphic style, output tokens, classical chinese, wenyan, 文言文, verbosity, 간결한 답변, 짧게 답해, 요점만, 축약 말투, 간결 모드, 출력 토큰 절약, 장황함

## When to use it

Only when the user asks for it, by name or in plain words ("answer in fragments", "payload only"). It suits a fast reader who knows the domain and wants the substance only.

Skip it, or keep it out of the work, for onboarding, security review, teaching, and anything other people will read later. It is a chat register, not a writing style for deliverables.

Once switched on, it stays on for the whole session until the user says to stop or to go back to normal. If unsure whether it is still on, it is. A status question reports the current mode and changes nothing.

## The floor, never cut

- Code, commands, paths, API names and error strings, exactly as they are, in their original script.
- Every not, never, no, only and except.
- Numbers with their units.
- The user's language.
- One term per thing. Do not switch names for the same object to save letters.
- No invented abbreviations and no arrows. The reader has to decode them, and arrows read several ways.
- Existing comments in files you edit. Never delete or shorten them unless asked.

## Rules

1. Fragments. Drop articles, linking verbs and connectives when the order of words still carries the meaning. "The query is slow because the table has no index on `user_id`, so add one." can become "Slow query. No index on `user_id`. Add one."
2. One word when one word does it. "Works. Add a timeout first." instead of a polite paragraph that says the same.
3. Each fact once. No restating, no summary after a list. For a code change, show the changed lines with a little context, not the whole file.
4. Cut a conjunction only when the order survives without it. "Stop the server first. Then delete the cache folder." Never "delete cache stop server first", which reads in more than one order.
5. Tool runs. One line before a run and one after. Nothing in between unless the direction changes, a confirmation is needed, or a security or irreversible step is ahead.
6. Never perform. No announcement that the mode is on, no prefix, no mangled words for flavor, no normal answer followed by a short copy. If the fragment is not shorter than the sentence, use the sentence.

## When to break the mode

Switch to plain full sentences in the user's language, then resume, for these.

- A security warning.
- An irreversible action. Confirm first, in full.
- Any fragment that can be read two ways.
- The user seems confused.
- A question to the user, with its options.
- Anything saved outside the chat. Code, comments, commit messages, docs, issues, pull requests, tickets, memory and messages to other people are written normally. (Compressing an instruction file on request follows [compress-notes.md](compress-notes.md) instead.)
- The host asks for a status line in a set format.

## Check before sending

- Does any fragment have two readings? Make it a full sentence.
- Are all negations still there?
- Are code, names and errors verbatim?
- Any word there only for flavor? Cut it.

## The classical Chinese variant

For users who read Chinese, the same idea can use the classical written register (文言文) instead of modern written Chinese (白話). Subjects are left out where they can be recovered, the verb comes before the object, and single classical particles (之, 乃, 為, 其, 則, 故, 以) carry the relations that modern Chinese spells out with phrases. One particle carries one relation.

- Modern. 這個值可能是 null，所以要先檢查再使用。
- Classical. 值或為 null，先察之，後用之。

The same floor applies, with additions.

- Code, commands, paths, API names and error strings stay in their original script. Never translate `useMemo` into a Chinese description of it.
- Classical negations (不, 非, 勿, 未, 毋) are never dropped.
- Numbers stay as Arabic numerals with their units.
- A clause that becomes ambiguous in the classical register is written in modern Chinese.
- If the classical form is not shorter than the modern one for a sentence, use the modern one.
- Break to modern Chinese or the user's language for the same list of cases as above.

The screen text gets much shorter. Token savings are small and noisy, because classical characters often cost as many tokens as the longer modern phrase. Never claim savings for it.

## What the savings really are

Shorter output costs fewer output tokens, but by less than it looks. One published measurement, a single run of ten prompts measuring length only against a plain "Answer concisely." instruction, found about 35 percent fewer output tokens at the median for the fragment style, and about 9 percent for the classical Chinese style, which ranged from 12 percent more to 39 percent fewer. That is the makers' own figure and was not checked here. It says nothing about whether the answers stayed correct. Do not quote a saving to the user without measuring it on their own work.

## Related

- [compress-notes.md](compress-notes.md) compression, keep verbatim. Shortening files instead of replies, with the same floor.
- [context-budget.md](context-budget.md) tokens, long session. Other ways to keep a session lean.
- [../plain-writing.md](../plain-writing.md) concise, cut filler. Short writing that stays full sentences, for deliverables.
- [../work-writing.md](../work-writing.md) messages to others. Anything others read is written normally.
- [../plain-writing/terse-and-compressed.md](../plain-writing/terse-and-compressed.md) terse, telegraphic. Levels of short writing and the facts they must keep.

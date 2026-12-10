# Editing in Korean and other languages

How to apply the plain-writing rules and the tell catalog to text that is not in English, and how to write English that non-native readers get in one read.

Keywords: korean writing, non-english, multilingual, translation, translationese, global english, non-native readers, localization, honorifics, register, language of reply, 한국어 글쓰기, 번역투, 외국어 투, 높임법, 존댓말, 문체 통일, 띄어쓰기, ai 말투 한국어, 자연스러운 한국어, 영어 번역, 다국어

## Ground rules for every language

1. Reply in the user's language unless they ask for another. An explicit instruction about the reply language wins. Never switch because the text quotes another language.
2. The tells are structural, so they appear in every language. Look for the equivalent construction, not the English words.
3. Grammar carriers stay. Particles, case markers, honorific endings and measure words are grammar, not filler. Cutting them to save space breaks the sentence.
4. Code, commands, paths, identifiers, error messages and product names stay in their original script, untranslated.
5. Numbers stay exact. Do not convert units, currency or number systems unless asked. If you do convert, keep the original beside it.
6. Quotes stay in their original language. Add a translation after them when the reader may not read it, and say it is your translation.
7. Keep one register through the whole text.

## Korean

### Register

Pick one ending style for the reader and keep it.

| Style | Use for |
|---|---|
| 합쇼체 (-습니다, -ㅂ니다) | Formal documents, notices, reports, external email. |
| 해요체 (-어요, -아요) | Friendly guides, product UI help, chat with customers. |
| 해라체 or plain style (-다) | Articles, essays, internal notes, README files. |

Mixing them in one text is the most common slip. Headless default. Match the source or the thread. With no source, use 합쇼체 for anything sent outside the team and plain style for internal docs, and say which you chose.

### Korean tells and translationese

| Pattern | Example of the tell | Plainer |
|---|---|---|
| Staged contrast | 단순한 도구가 아니라 새로운 협업 방식입니다. | 두 사람이 같은 문서를 동시에 고칠 수 있습니다. |
| Inflated importance | ~은 매우 중요한 역할을 합니다. ~은 필수적입니다. | Say what it does and what breaks without it. |
| Overused adjectives | 다양한, 효과적인, 혁신적인, 획기적인, 핵심적인, 원활한 | Name the actual items, numbers or result. |
| Chatbot residue | 좋은 질문입니다. 도움이 되셨길 바랍니다. 궁금한 점이 있으면 언제든지 물어보세요. | Delete. Keep the content. |
| Self-answered question | 그렇다면 해결책은 무엇일까요? 바로 캐시입니다. | 캐시로 해결합니다. |
| Summary closer | 결론적으로, 요약하자면, 이처럼 | Cut the closer if it only repeats. |
| Double passive | 되어지다, 보여지다, 불려지다 | 되다, 보이다, 불리다 |
| Agent by 에 의해 | 이 파일은 스크립트에 의해 생성됩니다. | 스크립트가 이 파일을 만듭니다. |
| Heavy postpositions | ~에 있어서, ~에 대해, ~를 통해, ~함에 있어 | Use a direct verb or a plain particle. "회의를 통해 결정했다" becomes "회의에서 정했다". |
| Overuse of -적 | 효율적, 체계적, 전략적 in every sentence | Say how. "체계적으로 관리" becomes "주마다 목록을 갱신". |
| English "have" as 가지다 | 회의를 가졌다. 관심을 가지다. | 회의를 했다. 관심이 있다. |
| Pronouns from English | 그것은, 그는, 그녀는 in every sentence | Korean often drops a subject the reader can recover. Drop it, or repeat the noun. |
| Plural 들 everywhere | 사용자들이 파일들을 | 사용자가 파일을 (when plurality is obvious) |
| Progressive by habit | 제공하고 있습니다, 지원하고 있습니다 | 제공합니다, 지원합니다 |
| Nominal endings by habit | ~하는 것이 가능합니다. ~할 수 있는 것입니다. | ~할 수 있습니다. |

Act on the strong ones (staged contrast, chatbot residue, self-answered questions) on one sighting. Act on the rest when they cluster, as with the weak English tells.

### Korean sentence rules

- One idea per sentence. Korean sentences grow long through chained connective endings (-고, -며, -는데, -지만). Split at the connective when a sentence holds two claims.
- Put the subject and the verb close together. Long modifiers before a noun make the reader hold too much. Move them into their own sentence.
- Spacing (띄어쓰기) follows the standard rules. Fix it in a full edit. In a point edit, leave it unless asked.
- Loanwords follow the standard transcription rules, and the project's own spelling of its terms wins.
- Numbers. Keep the source's form. Large figures may use 만 and 억 (1만 2천 원, 3억 원). Do not mix forms in one table.
- Dates as 2026년 4월 3일 or the ISO form, never an ambiguous 03/04.

## Other languages

- Chinese has the same staged contrast (不是 X，而是 Y) and the same summary closers (总之, 综上所述). Classical Chinese can be used as a very compressed register only on request. It shrinks the text on screen much more than it saves tokens. Technical terms stay in their original script.
- Japanese has the staged contrast (X ではなく Y) and inflated closers. Keep one politeness level (です and ます, or plain form) through the text.
- For any language you know less well, apply only the structural checks (contrast, closers, residue, repetition, threes) and leave word-level style alone. Say so in the report.

## English for non-native readers

When readers include non-native speakers, or the text may be machine translated, write global English.

- Short sentences, one idea each.
- Common words over idioms and phrasal verbs. "Start" over "kick off", "cancel" over "call off", "check" over "run it by".
- No cultural references, sports metaphors or puns.
- One term per thing, always the same.
- Keep "that" in clauses where it helps parsing ("the file that you saved").
- Avoid ambiguous pronouns and long noun stacks ("user account password reset email template").
- Dates in an unambiguous form. Times with a time zone.
- Spell out acronyms on first use.

## Translating text

- Translate meaning, not word order. Then run the target language's tell check on the result.
- Keep facts, numbers, names, negations and conditions exactly. Run the fact check in [rewrite-workflow.md](rewrite-workflow.md) across the two versions.
- Leave code, identifiers, error messages and UI labels in their original form unless the product has an official translated label. Use the official one when it exists.
- Flag any term with no settled translation and give the original in parentheses on first use.

## Related

- [tells-staging-and-leftovers.md](tells-staging-and-leftovers.md). ai 말투, staged contrast. The full catalog the Korean table maps from.
- [tells-rhythm-inflation-format.md](tells-rhythm-inflation-format.md). 번역투, passive voice. The weaker English patterns with Korean equivalents here.
- [sentences-and-words.md](sentences-and-words.md). 쉬운 글, plain language. The sentence rules these build on.
- [terse-and-compressed.md](terse-and-compressed.md). user's language. Writing short without dropping grammar carriers.
- [rewrite-workflow.md](rewrite-workflow.md). 윤문. The edit loop and fact check.

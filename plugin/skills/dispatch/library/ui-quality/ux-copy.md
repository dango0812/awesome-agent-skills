# UX copy and microcopy

How to write the words inside an interface, buttons, errors, empty states, confirmations, hints and labels, so people know what happened and what to do next.

Keywords: ux copy, ux writing, microcopy, button label, call to action, cta text, error message, empty state copy, confirmation dialog, tooltip, onboarding copy, loading message, success message, voice and tone, terminology, sentence case, 마이크로카피, UX 라이팅, 버튼 문구, 에러 메시지 문구, 빈 상태 문구, 확인 대화상자 문구, 안내 문구, 툴팁 문구

## Gather the context first

Copy that fits one screen can be wrong on the next. Before writing, settle four things.

1. The context. Which screen, flow or feature, and what came just before.
2. The user's state. What they are trying to do, and how they probably feel (in a hurry, worried about money, stuck after an error).
3. The tone. The product's voice guide if there is one; otherwise the tone of the copy already in the product.
4. The constraints. Character limits, platform rules, space on the narrowest screen, and the languages it will be translated into.

In a headless run with nobody to ask, take the voice from the existing interface text, assume the narrowest supported screen, and state both choices in the report.

## Principles

1. Clear. Say exactly what you mean, with no jargon and nothing to decode.
2. Concise. The fewest words that still carry the full meaning.
3. Consistent. The same word for the same thing everywhere. If it is a "project" on one screen, it is not a "workspace" on the next (WCAG 3.2.4 Consistent Identification asks the same of components that do the same thing).
4. Useful. Every word helps the user reach their goal.
5. Human. Write like a helpful person, not like a system log.

People scan, they do not read. Cut half the words on a screen, then cut half of what is left. Two kinds of text go first: happy talk (the product praising itself) and instructions nobody will read. If a screen needs instructions to be used, fix the screen.

## Buttons and calls to action

- Start with a verb and name the result: "Save changes", "Download report", "Start free trial", "Create account".
- Be specific. "Create account" beats "Submit". "Save API key" beats "Continue".
- Match the label to what happens. If the button sends an email, it says "Send", not "Done".
- In a dialog, label both buttons with what they do: "Delete files" and "Keep files", not "OK" and "Cancel". "Cancel" is fine when it only closes the dialog and the meaning is obvious.
- Links say where they go. "Read the refund policy", never "click here" (WCAG 2.4.4 Link Purpose).
- Use the words users use. Check support tickets, search logs and interview notes for their terms.
- Generic labels such as "Get started" and "Learn more" on every button are a tell of template copy. Write the real action.

## Error messages

Structure. What happened, why if it helps, and how to fix it.

| Weak | Better |
|---|---|
| Invalid input | Enter a date like 2026-04-23 |
| Error 402 | Your card was declined by your bank. Try another card or contact your bank. |
| Something went wrong | We could not save your changes because the connection dropped. Your text is still here. Try again. |
| Password does not meet requirements | Use at least 12 characters |
| Upload failed | scan.pdf is 18 MB. The limit is 10 MB. |

Rules.

- Put the fix first when space is short. The user cares more about what to do than about what broke.
- Do not blame the user. "That email is not registered" is better than "You entered an unknown email".
- Never "Oops!" or a joke in an error. The person is stuck.
- Apologize only when the product is at fault and it costs the user something, such as an outage or lost work. Then one short "Sorry" plus what to do. Do not apologize for a typo in a form field. Sources differ here (some say errors should never apologize, others say "when in doubt, apologize"); this rule takes the middle path because an apology for the user's own typo reads as noise, while silence after losing someone's work reads as indifference.
- Never be vague about what happened when you know. A known cause with a known fix deserves both.
- An error code can follow the message as a reference for support, never instead of it.
- Keep the voice of the product, a little calmer than usual.

## Empty states

Structure. What this area is, why it is empty, and how to start.

- First use: "No projects yet. Create your first project to start working with your team." plus a "Create project" button.
- No results: "No invoices match 'Acme' in March. Clear the filters or search all dates."
- Cleared by the user: "You are all caught up." Nothing more.

An empty screen is an invitation to act, not a mood. Skip illustrations that push the action below the fold on small screens.

## Confirmation dialogs

- Make the action and the object clear: "Delete 3 files?" not "Are you sure?"
- State the consequence: "This cannot be undone." or "Members lose access right away."
- Label buttons with the action: "Delete files" and "Keep files".
- For the most dangerous actions, ask the user to type the name, and say why in one line.
- If the action can be undone, prefer doing it and offering "Undo" over asking first.

## Success messages

- Say what happened, specifically: "Invoice sent to dana@example.com", not "Success".
- Keep it calm. No exclamation marks for routine success and no celebration unless the moment is rare and earned, such as finishing onboarding.
- When the change is visible on screen, you often need no message at all.

## Loading and progress

- Set expectations and reduce worry. "Loading your invoices…" is better than a bare spinner when the wait passes a second.
- Loading text ends with the ellipsis character: "Loading…", "Saving…".
- For long jobs, say what is happening and how long it may take, and whether the user can leave: "Importing 12,400 contacts. This takes about two minutes. You can close this page."

## Tooltips, hints and help text

- Tooltips are concise and never state the obvious. A tooltip "Settings" on a button labeled "Settings" wastes attention.
- Do not hide essential information in a tooltip. Touch screens have no hover, and some users never find it. Content that appears on hover or focus must be dismissible, hoverable and persistent (WCAG 1.4.13).
- Form hints tell the user what they need before they type: format, rules, where to find a number on a card.
- Placeholder text is not a hint store. It disappears as soon as the user types.

## Onboarding

- Teach one concept at a time, when it is needed (progressive disclosure), not in a forced tour before the user has done anything.
- Each step says what the user gets from doing it.
- Let people skip and come back.
- Splash screens, forced tours and interstitials drain goodwill. Show the product working instead.

## Voice and tone by situation

The voice stays the same; the tone shifts with the moment.

| Situation | Tone | Example |
|---|---|---|
| Success | Warm, short, not over the top | "Saved." |
| Error | Calm, helpful, specific | "We could not reach the server. Check your connection and try again." |
| Warning | Clear and actionable | "Your trial ends in 3 days. Add a payment method to keep your projects." |
| Neutral information | Informative and concise | "Changes apply to new invoices only." |
| Money, security, health | Plain and precise, no jokes | "We charged $49 to the card ending 4242." |

## Mechanics

House style wins when there is one. Without one, these defaults hold.

- Sentence case for headings, buttons and labels ("Create new project"). Title case is an option some guideline sets prefer (the Chicago style); this file defaults to sentence case because most major design systems use it, it is easier to translate, and it reads less like shouting. Whichever you choose, use one everywhere.
- Active voice and second person. "Install the app", not "The app will be installed". Avoid "I" and "we" except where the user speaks ("I agree to the terms").
- Numerals for counts: "8 deployments", not "eight deployments".
- The ellipsis character `…`, not three dots. Curly quotes, not straight ones.
- A non-breaking space between a number and its unit, and inside short phrases that must not wrap: `10&nbsp;MB`, `⌘&nbsp;K`, brand names.
- An ampersand is acceptable in place of "and" only where space is truly tight, such as a tab label.
- Dates, times, numbers and money come from the locale formatter, never hand-built strings. See [i18n-and-rtl.md](i18n-and-rtl.md).
- Abbreviations only when users know them better than the long form.
- No placeholder text left in the product: no "Lorem ipsum", no "Your text here", no "TBD".

## Writing for translation

- One complete sentence per message, with named placeholders: "{count} files deleted", never "files" glued to a number in code. Plurals belong to the message format.
- Leave room. Translations are often 30 percent longer, and short strings can double or triple. A button that only fits "Save" will break in German.
- Avoid idioms, puns and cultural references that do not travel.
- Give translators context for each string: where it appears, what the placeholders hold, the character limit.
- Some languages change words around a variable. In Korean, particles depend on the final sound of the word before them (은 or 는, 이 or 가), so `{name}가 초대했습니다` is wrong for many names. Rephrase so no particle touches the variable, such as `초대한 사람: {name}`. More in [i18n-and-rtl.md](i18n-and-rtl.md).

## Deliverable template

When asked to write or review copy, deliver it in this shape.

```markdown
## UX copy: [context, for example "payment failed at checkout"]

### Recommended copy
**[Element]**: [Copy]

### Alternatives
| Option | Copy | Tone | Best for |
|---|---|---|---|
| A | [Copy] | [Tone] | [When to use] |
| B | [Copy] | [Tone] | [When to use] |
| C | [Copy] | [Tone] | [When to use] |

### Rationale
[Why this works for the user's context, clarity and next action]

### Localization notes
[Idioms to avoid, expected text growth, placeholders and what they hold, cultural notes]
```

Be specific about context when asking for copy. "Error message when payment fails" gets better results than "error message". Share the voice ("professional but warm") and the user's likely emotional state.

## Review checklist

- [ ] Every button starts with a verb and names the result.
- [ ] Every error says what happened and how to fix it, with no blame and no "Oops".
- [ ] Every empty state says why it is empty and what to do.
- [ ] Every confirmation names the action, the object and the consequence, with action labels on the buttons.
- [ ] The same thing has the same name on every screen.
- [ ] No essential information lives only in a tooltip or a placeholder.
- [ ] One case style everywhere.
- [ ] No hand-built dates, numbers or plurals, and no concatenated sentences.
- [ ] No template or placeholder text left.
- [ ] The longest translation fits on the narrowest screen.

## Related

- [components-and-states.md](components-and-states.md), empty state, the design of empty, error and success states the copy goes in.
- [forms.md](forms.md), error message, where form errors and hints go and when they appear.
- [i18n-and-rtl.md](i18n-and-rtl.md), translation, plurals, placeholders and text growth.
- [landing-pages.md](landing-pages.md), call to action, copy on persuasion pages.
- [../marketing-copy/copy-headlines-and-ctas.md](../marketing-copy/copy-headlines-and-ctas.md), cta text, headline and button formulas for marketing pages.
- [../marketing-copy/copy-editing.md](../marketing-copy/copy-editing.md), copy editing, sweeps for clarity and tone.
- [../plain-writing/sentences-and-words.md](../plain-writing/sentences-and-words.md), plain words, short sentences and word choice.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), link purpose, the criteria behind link text, labels and consistent identification.

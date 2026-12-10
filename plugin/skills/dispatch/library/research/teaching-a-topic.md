# Teaching a topic over several sessions

How to teach someone a new skill or subject from trusted sources, with a mission, short lessons, reference sheets and records of what they have learned.

Keywords: teach, teaching, tutor, learn, learning plan, lesson, curriculum, study plan, zone of proximal development, retrieval practice, spaced repetition, interleaving, quiz, glossary, learning record, 가르치기, 학습, 공부 계획, 강의, 레슨, 퀴즈, 복습, 학습 기록

## When this applies

The user asks to be taught something and means to learn it over several sessions. A one-off explanation is a normal answer, not this workflow. For understanding one book or paper deeply, see `deep-reading.md`.

## Three things a learner needs

- Knowledge, taken from high-quality, high-trust resources. Never teach from memory alone. Find a source for every claim.
- Skills, built through short interactive lessons that you design from that knowledge.
- Wisdom, which comes from practicing with other learners and practitioners in the real world.

Some topics lean on knowledge (theoretical physics), others on skill (yoga, a programming language). Weigh the lessons to match.

## The workspace

Treat the current folder as the learner's workspace. Create files only when first needed.

| File or folder | Holds |
| --- | --- |
| `MISSION.md` | Why the learner wants this. Every teaching choice traces back here |
| `RESOURCES.md` | The curated, trusted sources |
| `learning-records/0001-slug.md` | What the learner has shown they know, numbered in order |
| `lessons/0001-slug.html` | One self-contained lesson per file, numbered in order |
| `reference/*.html` | Compressed cheat sheets, glossaries, syntax, sequences |
| `assets/` | Reusable parts such as the shared stylesheet, quiz widgets, diagram helpers |
| `NOTES.md` | The learner's stated preferences and your working notes |

Before writing anything, read what already exists, starting with the mission and the learning records.

## The mission

If `MISSION.md` is missing or vague, the first job is to ask why they want to learn this. Without a mission, lessons drift abstract and there is no way to judge what comes next.

```markdown
# Mission: [Topic]

## Why
[One to three sentences. The concrete real-world goal. What changes in their life or work.]

## Success looks like
- [A specific, observable thing they will be able to do]
- [Another]

## Constraints
- [Time, budget, commitments, learning preferences]

## Out of scope
- [Nearby topics they do not want to chase now]
```

Rules. One mission per workspace; two unrelated topics are two workspaces. Concrete beats abstract ("ship a Rust command-line tool to my team" beats "learn Rust"). If they cannot say why, interview them before writing it. Keep it under one screen. When their goal shifts, confirm with them, update the file and add a learning record about the change. In a headless run, draft the mission from the request, mark it as a draft, and say so in the report.

## Resources

```markdown
# [Topic] resources

## Knowledge
- [Title by author, with link]
  [One line on what it covers.] Use for: [when to reach for it].

## Wisdom (communities)
- [Community name and link]
  [Why it is trustworthy.] Use for: [what to bring there].

## Gaps
- [Areas the mission needs where no good source was found yet]
```

Rules. High trust only. Primary sources, recognized experts, peer-reviewed work, well-moderated communities. Leave out marketing dressed as education. Annotate every entry, since a bare link is useless in three months. Remove resources that proved wrong, shallow or off-mission; five sharp sources beat thirty weak ones. If the learner does not want to join communities, record that and stop proposing them.

## Pick what to teach next

The right lesson sits in the learner's zone of proximal development, hard enough to stretch them and easy enough to finish. If the learner names the thing, teach that. If not, read the learning records, check the mission, and teach the most relevant next step they are ready for.

## Lessons

- One lesson teaches one tightly scoped thing tied to the mission, and gives one tangible win to build on.
- Short. Working memory is small. A lesson should be completable in minutes.
- One self-contained HTML file, clean and readable, built for review later. Link the shared stylesheet from `assets/` so all lessons look like one course.
- Teach only the knowledge the skill needs, then make the learner practice the skill.
- Cite as you go. Link every claim to a resource.
- Recommend one primary source to read or watch, the best you found.
- Link to related lessons and reference sheets.
- Remind the learner to ask follow-up questions.
- Open the file for them with a command when the environment allows it.

Reuse is the default. Before writing a lesson, read `assets/` and build from what is there. Anything a second lesson would need goes into `assets/` as a component, not inline.

## Knowledge versus skill

For acquiring knowledge, difficulty is the enemy because it eats the working memory needed to understand. Make explanations clear and plain.

For building skill, difficulty is the tool. Effortful recall builds long-term retention. Use these.

- Retrieval practice. Make the learner recall from memory rather than reread.
- Spacing. Spread practice over days rather than cramming.
- Interleaving. Mix related but different problems in practice sessions (for skills practice only).

Beware fluency. Being able to recall something right after a lesson feels like mastery but fades. Storage strength, what survives weeks later, is the real goal.

Every skill exercise needs a tight feedback loop, ideally immediate and automatic. Interactive quizzes and light in-browser tasks work for knowledge-heavy skills. Guided real-world steps (a sequence of poses, a set of commands to run) work for physical or tool skills.

Quiz rules. Make every answer option the same number of words, and characters where possible. Vary which position holds the correct answer. Give no hint through formatting or order.

## Reference sheets

Lessons are rarely revisited; reference sheets are. Make each one the compressed essence of a lesson, built for quick lookup and good printing. Syntax and snippets for programming, flowcharts for processes, poses and sequences for yoga, routines for fitness. Start a glossary as soon as the topic has its own terms, and use its terms consistently in every later lesson.

## Learning records

They are the teaching version of decision records. They capture what is now known and why it changes what to teach next.

```markdown
# [Short title of what was learned or established]

[One to three sentences. What was learned, or what prior knowledge was established, and why it matters for future sessions.]
```

Optional, only when useful. A status line (active, or superseded by a later record), the evidence (how they showed it), and implications (what it unlocks or rules out).

Write one when the learner showed real understanding of something non-trivial, said they already know something (record how deeply), had a misconception corrected (high value, it predicts later stumbles), or changed their mission. Do not write one for material merely covered, since coverage is not learning, and do not use records as a session diary. When understanding deepens or is corrected, mark the old record superseded instead of deleting it. Number by finding the highest existing number and adding one.

## Wisdom questions

When a question needs judgment from practice (how to handle a plateau, which approach real teams prefer), try to answer, then point the learner to a reputable community where practitioners can give feedback.

## Related

- [deep-reading.md](deep-reading.md) shares the Feynman technique and recall. It runs the closed-book check on one text.
- [source-evaluation.md](source-evaluation.md) shares trusted sources. It decides which resources earn a place.
- [knowledge-capture.md](knowledge-capture.md) shares decision records. Learning records follow the same idea.
- [../ui-quality/accessibility-wcag-22.md](../ui-quality/accessibility-wcag-22.md) shares readable HTML. Lessons are web pages and should be accessible.

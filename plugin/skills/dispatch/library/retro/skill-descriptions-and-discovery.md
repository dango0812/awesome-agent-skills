# Skill descriptions and discovery

How to write the description, name and keywords so a skill loads for the right requests and stays quiet for the rest, and how to test and tune that.

Keywords: skill description, triggering, trigger eval, undertrigger, overtrigger, discovery, skill routing, description optimization, should trigger, near miss, keywords, skill naming, token budget, cross reference, router, meta skill, 스킬 설명, 트리거, 스킬 발견, 설명 최적화, 라우팅, 키워드, 스킬 이름

## How a host picks a skill

At the start of a session the host puts the name and description of every installed skill into the agent's context. The agent reads that list and decides whether to open a skill for the task at hand. The body is invisible until then. So the description is the whole decision.

Two consequences shape everything below.

- An agent only reaches for a skill when the task is more than it can comfortably do alone. A one step request such as "read this file" may not load a skill even with a perfect description, because the agent just does it. Complex, multi-step or specialised requests load skills reliably when the description matches.
- Agents tend to under-trigger. Lean the description a little toward loading. For a dashboard skill, add a clause such as "use it whenever the user mentions dashboards, charts of company metrics or displaying internal data, even without the word dashboard".

## Writing the description

1. Say what the skill does and when to use it. Lead with the triggers. Many authors start the when part with "Use when".
2. Write in the third person, such as "Extracts tables from PDFs". It is injected into a prompt, and a mix of I and you there confuses selection.
3. Name the situations and symptoms a user would actually bring, in their words. Error messages ("Hook timed out", `ENOTEMPTY`), symptoms ("flaky", "hangs", "leaks"), synonyms ("timeout, hang, freeze"), tool names, file types and file extensions.
4. Describe the problem, not one language's symptom. "Tests pass and fail at random or depend on timing" beats "tests use setTimeout". If the skill really is tied to one technology, say so in the trigger, such as "when using React Router and handling auth redirects".
5. Never summarise the workflow. When a description lists the steps, agents follow the summary and skip the body. In one recorded case, a description that said "review between tasks" made the agent run one review, while the body required two, a spec check and then a quality check. Cutting the description to the triggering situation alone fixed it.
6. Add the symptoms of being about to break the rule, for discipline skills. "Use when about to write implementation code, when tempted to test afterwards, or when a manual check seems faster."
7. Keep it short. The limit is 1024 characters. Aim for well under, around 500 when you can, because every installed description costs context in every session.

```yaml
# Too vague
description: Helps with documents

# Summarises the workflow, so the agent may follow this instead of the body
description: Use for test-first work. Write a test, watch it fail, write minimal code, refactor.

# Triggers only
description: Use when implementing any feature or bug fix, before writing implementation code.

# What it does plus when
description: Extracts text and tables from PDF files, fills forms and merges documents. Use when working with PDFs or when the user mentions forms or document extraction.
```

Sources differ on whether a description should state what the skill does at all. One holds that it should list only triggers, to avoid any workflow summary. The others ask for what plus when. Use what plus when, with the what kept to a capability phrase, never a sequence of steps. That keeps keywords for matching and leaves nothing to follow in place of the body.

## Names

- Lower case words with hyphens, matching the folder. See [skill-anatomy.md](skill-anatomy.md) for the exact rule.
- Name by the action or the core insight. `condition-based-waiting` beats `async-test-helpers`, and `root-cause-tracing` beats `debugging-techniques`.
- Verb-first and gerund forms read well for processes, such as `creating-skills` or `testing-skills`. Noun phrases such as `pdf-processing` are fine too. Pick one style for the whole collection.
- Avoid vague names such as `helper`, `utils` or `tools`, and overly broad ones such as `documents` or `data`.
- Prefix with the tool when that helps matching, such as `gh-address-comments`.
- Never use generic labels like `step3` or `helper2` anywhere in a skill. Labels should mean something.

## Keywords through the body

Discovery is not only the host's list. Agents also search skill folders by grep. Put the words someone would search for early and often in the body too, such as error strings, tool names and the plain names of the symptoms.

## The discovery path, and how to serve it

An agent that meets a problem usually goes through these steps.

1. Meets the problem, such as "the tests are flaky".
2. Scans descriptions or greps the skill folders.
3. Opens the skill whose description matches.
4. Reads the overview to confirm it fits.
5. Scans the quick reference.
6. Opens an example only when it starts the work.

So put searchable terms at the top, keep the overview to a sentence or two, and put the scannable table before the long detail.

## Token budgets

Skills that load in many sessions pay for every word, every time. One author's targets, which are reasonable defaults.

| Skill | Target |
|---|---|
| A getting-started workflow loaded at every session start | under 150 words each |
| Other skills loaded very often | under 200 words in total |
| Everything else | under 500 words where the subject allows |

Ways to stay under.

- Point at the tool's help instead of listing flags. "Supports several modes and filters, run it with --help" beats a list of every flag.
- Name another skill instead of repeating its steps.
- Shrink examples to the minimum that still shows the pattern.
- Drop what is obvious from the command itself, and never give two examples of the same pattern.
- Count with `wc -w` on the file.

## Pointing at other skills

- Refer to another skill by name, with a marker that says whether it is required, such as "Required background, the test-first skill" or "Required sub-skill, the debugging skill".
- A bare path such as `skills/testing/tdd` leaves it unclear whether the agent must read it.
- Do not use a syntax that force-loads another file into context, such as an at-sign include. It pulls the whole file in before anyone needs it.

## One router, not two

- If the host already discovers skills from descriptions, do not also preload a meta skill that routes tasks to skills. Two routers fight over the same request.
- If the host has no native routing, one always-loaded routing skill that maps task types to skills is the fallback.
- Two skill collections can be mixed by picking individual skills. Running two collections' routers at once causes clashing command names and competing rules. Pick one as the router and borrow the rest skill by skill.
- Load skills by the phase of work, not all at once. Loading every skill wastes context and blurs the ones that matter.

## Test the triggering

Tune the description against a query set, not by feel. The loop below is tool neutral. For general eval design and noise handling see `experiment-loop`.

### 1. Write the queries

Write about 20 queries, 8 to 10 that should load the skill and 8 to 10 that should not. Save them as data.

```json
[
  {"query": "ok so my boss sent me this xlsx (Q4 sales final v2.xlsx in downloads) and wants a profit margin column as a percent, revenue is col C and costs col D i think", "should_trigger": true},
  {"query": "can you turn this csv export into a quick bar chart for slack", "should_trigger": false}
]
```

- Make every query realistic and specific. File names and paths, column names, a company or product, a bit of backstory, a URL. Mix lengths. Include lower case, typos, abbreviations and casual phrasing. "Format this data" tests nothing.
- Should-load queries cover different phrasings of the same intent, formal and casual. Include cases where the user never names the skill or the file type but clearly needs it, a few rare uses, and cases where this skill competes with another and should win.
- Should-not-load queries are near misses. They share words or ideas with the skill but need something else, such as an adjacent domain, an ambiguous phrase a keyword match would wrongly catch, or a task the skill touches where another tool is the better fit. An obviously unrelated query, such as a Fibonacci function for a PDF skill, is useless.
- Paraphrase how users talk. Copying the description's words into the queries games the test.
- Have the user review and edit the set before tuning. Bad queries produce a bad description. Headless, keep the set, mark it unreviewed and say so in the report.

### 2. Measure

- Run each query several times, three by default, against the current description with the model the user actually uses. Triggering is not deterministic.
- Score a query as right when most of its runs match its label. The majority rule is our default; state it in the report.
- Split the set before tuning, about 60 percent to tune on and 40 percent held out, with the same mix of yes and no in both parts.

```js
// node split.mjs trigger-evals.json 0.6 42  (file, share to tune on, seed)
import { readFileSync } from 'node:fs';
const [file, share = '0.6', seed = '42'] = process.argv.slice(2);
const items = JSON.parse(readFileSync(file, 'utf8'));
let s = Number(seed);
const rand = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
const shuffle = (xs) => {
  for (let i = xs.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [xs[i], xs[j]] = [xs[j], xs[i]];
  }
  return xs;
};
const train = [], test = [];
for (const want of [true, false]) { // same yes/no mix in both parts
  const group = shuffle(items.filter((q) => q.should_trigger === want));
  const cut = Math.round(group.length * Number(share));
  train.push(...group.slice(0, cut));
  test.push(...group.slice(cut));
}
console.log(JSON.stringify({ train, test }, null, 1));
```

```js
// node score.mjs results.json
// results: [{ "query": "...", "should_trigger": true, "runs": [true, false, true] }]
import { readFileSync } from 'node:fs';
const rows = JSON.parse(readFileSync(process.argv[2], 'utf8'));
let right = 0;
for (const r of rows) {
  const rate = r.runs.filter(Boolean).length / r.runs.length;
  const ok = r.should_trigger ? rate >= 0.5 : rate < 0.5;
  if (ok) right++;
  else console.log('miss', r.should_trigger ? 'should load' : 'should not load', rate.toFixed(2), r.query);
}
console.log('score', (right / rows.length).toFixed(2));
```

Both scripts ran on Node 24 on 2026-12-08 with a 20 item set (12 to tune on, 8 held out, six and four should-load items) and a four row result file.

### 3. Improve and choose

1. Look at the misses on the tuning part only. A should-load miss usually means missing user vocabulary. A should-not-load hit usually means the description is too broad or shares a word with a neighbour.
2. Write a revised description that fixes the pattern, not the single query.
3. Score the revision on both parts.
4. Repeat up to about five rounds.
5. Keep the version with the best held-out score, not the best tuning score. The tuning score rewards fitting those exact queries.
6. Show the user the old and new description with both scores.

Run this loop after the skill's body is stable and the user is happy with it. Tuning the description of a moving skill wastes the runs.

### A cheap static check for a whole catalog

Before paying for live runs, a lexical check catches the two common failures across many skills. Rank each skill's description against each query with a simple text similarity, such as TF-IDF over stemmed words. A should-load query whose skill does not rank first means the description lacks the user's words. A skill that outranks the right one on another skill's queries is too broad. It only approximates the host's real choice, so a red result usually means fix the description, not the check. One catalog gates this in CI at a 95 percent first place rate. Pick your own floor and state it.

## Watch real use

After release, notice whether the skill loads when expected, and ask the people using it. A skill that never loads, or loads for the wrong requests, is a description problem first. Read the transcripts of a few real sessions for which files the agent opens and in what order.

## Related

- [skill-anatomy.md](skill-anatomy.md), frontmatter, name rules. Field limits and where trigger text belongs.
- [skill-eval-loop.md](skill-eval-loop.md), eval loop, benchmark. Testing what the skill does once it loads.
- [skill-bulletproofing.md](skill-bulletproofing.md), violation symptoms. Adding about-to-break-the-rule symptoms to the description.
- [skill-adoption-and-catalogs.md](skill-adoption-and-catalogs.md), router, catalog evals. Routing collisions across many skills.
- [../experiment-loop.md](../experiment-loop.md), held-out set, noise. Measuring a score against run to run variance.
- [../retro.md](../retro.md), description, triggers. The card's short rule on descriptions.
- [writing-for-agents.md](writing-for-agents.md), invocation, router. The general section on how a document gets invoked.
- [context-cost.md](context-cost.md), token budget. Measuring what always-loaded descriptions and skills cost.
- [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md), repeated runs, spread. Why each query runs several times.

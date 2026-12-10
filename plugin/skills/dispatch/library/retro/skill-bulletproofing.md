# Skill bulletproofing

How to make a discipline rule in a skill hold when an agent is under pressure to skip it, with explicit loophole closing, a rationalization table, red flags and symptom triggers.

Keywords: bulletproofing, rationalization table, red flags, loophole, discipline skill, spirit vs letter, excuse, common rationalizations, no exceptions, violation symptoms, compliance under pressure, 합리화 방지, 레드 플래그, 허점, 규율 스킬, 변명, 예외 없음

## Scope

Use this only for a discipline failure, where the agent knows the rule and skips it under pressure. For output with the wrong shape or a missing element, bans backfire. Use a positive recipe or a template slot instead. See the form table in [skill-body-patterns.md](skill-body-patterns.md).

Every item below comes from a real excuse seen in a test run. Do not add counters for excuses nobody made. See [skill-testing-with-subagents.md](skill-testing-with-subagents.md).

## Close each loophole by name

Stating the rule is not enough. Name the workarounds the agent used and shut each one.

Weak.

```markdown
Wrote code before the test? Delete it.
```

Holds.

```markdown
Wrote code before the test? Delete it and start over.

No exceptions:
- Do not keep it as a reference.
- Do not adapt it while writing the tests.
- Do not look at it.
- Delete means delete.
```

## Cut off spirit versus letter early

Put one foundational line near the top.

```markdown
Breaking the letter of this rule is breaking its spirit.
```

That single line answers the whole family of "I am honouring the intent in my own way" arguments before they start.

## Build the rationalization table

Every excuse from every test round goes into a two-column table, each with a factual answer.

```markdown
| Excuse | Reality |
|---|---|
| Too simple to test | Simple code breaks. The test takes a minute. |
| I will test after | A test that passes at once proves nothing. |
| Tests after do the same job | Tests after ask what the code does. Tests first ask what it should do. |
| Keep it as a reference and write tests first | You will adapt it. That is testing after. Delete it. |
```

Answer the excuse with a fact or a consequence, never with "because the rule says so".

## Write a red flags list

Give the agent a list of thoughts and actions that mean it is about to break the rule, and the one thing to do when it notices one.

```markdown
## Red flags, stop and start over

- Code written before its test
- "I already tested it by hand"
- "Tests after give the same result"
- "It is about the spirit, not the ritual"
- "This case is different because"

Any of these means delete the code and start over test-first.
```

## Put the symptoms in the description

The description decides when the skill loads. For a discipline skill, include the moment just before the violation, so the skill loads in time.

```yaml
description: Use when implementing any feature or bug fix, before writing implementation code, or when tempted to test afterwards or to rely on a manual check.
```

## Order of additions after a failed round

For each new excuse found, in this order.

1. An explicit negation in the rule itself.
2. A row in the rationalization table.
3. A line in the red flags list.
4. The matching symptom in the description.
5. Rerun the same scenarios.

## How firm to be

Firm, absolute wording works for discipline rules and is the exception everywhere else. Default to explaining the reason. Reach for "always", "never" and "no exceptions" only when a pressure test showed the reasoned version failing. Why this works, and when not to use it, is in [skill-persuasion-principles.md](skill-persuasion-principles.md).

## Signs the rule now holds

- The agent picks the compliant option under three or more combined pressures.
- It quotes the rule or the table as its reason.
- It names the temptation and still follows the rule.
- No new excuse appeared in the last round.

## Related

- [skill-testing-with-subagents.md](skill-testing-with-subagents.md), pressure scenario, meta-testing. Where the excuses come from.
- [skill-persuasion-principles.md](skill-persuasion-principles.md), authority, commitment. The psychology behind firm wording.
- [skill-body-patterns.md](skill-body-patterns.md), match the form to the failure. When a ban is the wrong tool.
- [skill-descriptions-and-discovery.md](skill-descriptions-and-discovery.md), violation symptoms in the description. Loading the skill before the slip.
- [../retro.md](../retro.md), red flags, excuses. The card's own red flags and the rule on firm wording.
- [../test-first.md](../test-first.md), test-first discipline. The rule used in every example here.
- [writing-for-agents.md](writing-for-agents.md), say what to do. Why bans backfire outside discipline failures.

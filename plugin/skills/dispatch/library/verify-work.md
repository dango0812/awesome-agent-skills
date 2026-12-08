# verify-work

Proves it works before saying it is done.

## Core

- Evidence before claims. If you did not run it in this session, you do not know it.
- Before saying done, name the check, run it now, read the whole output, and say what it shows.
- Should, probably and seems mean you have not verified.
- Report exactly. Pass, fail, could not run, or blocked.
- Say what you did not verify, and why.

## The gate

Before any sentence that says done, fixed, passing or working, do these four things.

1. Name the command or check that would prove it.
2. Run it now, in full.
3. Read the whole output and the exit code.
4. Say what the output shows. If it does not prove the claim, say what is true instead.

## What counts

| Claim | Proof | Not proof |
| --- | --- | --- |
| Tests pass | The test run with zero failures | An earlier run, or it should pass |
| Build works | The build command exits 0 | The linter passing |
| Bug fixed | The original symptom no longer reproduces | The code changed |
| Requirement met | Each line of the spec checked off | Tests passing |
| Subagent finished | The diff, plus tests you ran yourself | Its report |
| UI works | You opened it and used it | It compiles |

## Anything with a screen

Open it in a real browser. Walk the main flow the way a user would. Check the console and the network tab for errors. Try empty, long and wrong input, and look at it at a narrow width. Keep a screenshot as proof.

## Rules

- Run the narrow check first, then the wider suite.
- Report exactly. Pass, fail, could not run, or blocked. Never round up.
- Should, probably and seems mean you have not verified. Go run it.
- When the criteria pass, stop. No extra polish and no unrelated tests.
- Say what you did not verify, and why.

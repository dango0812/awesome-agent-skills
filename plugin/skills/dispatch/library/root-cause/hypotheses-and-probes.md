# Hypotheses, predictions and probes

How to turn evidence into a short ranked list of falsifiable hypotheses, test them one at a time with the cheapest probe, and use a debugger or a scratch script instead of guessing.

Keywords: hypothesis, hypotheses, prediction, falsifiable, scientific method, probe, experiment, one change at a time, debugger, breakpoint, pdb, node inspect, inspect-brk, repl, post mortem, rank hypotheses, 가설, 가설 검증, 디버거, 중단점, 브레이크포인트, 원인 추정, 한 번에 하나씩

## Before any hypothesis

You need a loop that goes red on the bug (`feedback-loops.md`) and two written lists, observed and assumed. A hypothesis built only on assumptions is a guess with extra steps.

## Write three to five, ranked

Write several before testing any. One hypothesis alone anchors you on the first plausible story, and every later observation gets bent to fit it.

Each one must be falsifiable. State it in this form.

> If X is the cause, then changing Y will make the bug go away, and changing Z will make it worse.

If you cannot state a prediction, the hypothesis is a hunch. Sharpen it or drop it.

Rank by two things. How much evidence points at it, and how cheap it is to test. A likely hypothesis that takes an hour to test may go after a less likely one that takes ten seconds to rule out. Cheap falsification is worth a lot.

An example list for "the invoice total is sometimes off by a cent".

| # | Hypothesis | Prediction | Probe cost |
|---|---|---|---|
| 1 | Floating point sums of prices | Summing in integer cents makes the error vanish. Totals with many lines are wrong more often | Low |
| 2 | Rounding per line versus on the total | Rounding only the total changes which invoices are off | Low |
| 3 | Tax rate read from a stale cache | Clearing the cache fixes it. Invoices right after a rate change are the wrong ones | Medium |
| 4 | Two requests update the same invoice | Serializing writes fixes it. Errors cluster at busy times | High |

In an interactive session, show the ranked list to the person before testing. They often know something that reorders it at once ("we changed the tax cache yesterday") or have already ruled one out. Do not block on it. In a headless run, go on with your ranking and record it in the report.

## Probe one thing at a time

- Each probe tests one prediction and changes one variable.
- Make the smallest change that can confirm or refute it.
- A probe proved you wrong? Undo it before the next one. Never stack a second change on top of a failed first one, or you will not know what the result means.
- After each probe, write down the result in one line. Confirmed, refuted, or inconclusive, and why.
- If it worked, go to the fix. If not, form a new hypothesis from what you learned. Do not add more fixes on top.

## Choosing the probe

From most to least preferred.

1. A debugger or a `REPL`. One breakpoint shows every local value at the moment that matters, which beats ten logs.
2. Targeted logs at the boundaries that tell the hypotheses apart. Tagged so cleanup is one search. See `logging-and-probes.md`.
3. Never log everything and search through it.

For slowness, logs mislead. Measure a baseline first with a timer, a profiler or a query plan, then bisect. See `performance.md`.

## Debuggers that work for an agent

Interactive debuggers need someone typing. An agent can still use them in three ways.

Post mortem in Python, with the commands piped in. This was run with Python 3.12.

```bash
printf 'p row\nq\n' | python -m pdb -c continue crash.py
```

`-c continue` runs to the crash, pdb stops in the frame that raised, and the piped commands print the locals. In code, `breakpoint()` stops at that line. `python -X dev` turns on extra runtime checks and warnings, and `python -W error` turns warnings into exceptions so their trace shows where they come from. Both were run here.

Node.

```bash
node --inspect-brk app.js      # waits for a debugger, prints the ws:// address. Open chrome://inspect or attach an editor
node inspect app.js            # the built-in terminal debugger, commands cont, next, step, exec expr
```

The first line was run with Node 24 and printed its listening address. The terminal debugger is interactive, and piping commands into it was not reliable in the lab, so treat scripted use of it as not verified. A `debugger;` statement in the code stops there when a debugger is attached.

A scratch script is often the most practical probe. Import the module directly, call the suspect function with the captured input, and print what comes back. Delete it afterwards.

```bash
node --input-type=module -e "import { total } from './src/cart.mjs'; console.log(total([{ price: 2, qty: 3 }, { price: 5 }]))"
python -c "from app.cart import total; print(total([{'price': 2, 'qty': 3}, {'price': 5}]))"
```

## Reading what came back

- A probe that confirms a prediction raises confidence. It does not prove the hypothesis on its own if another hypothesis predicts the same result. Pick probes where the hypotheses disagree.
- A probe that refutes a prediction is strong evidence. Take it seriously even when the hypothesis felt right.
- An inconclusive probe usually means it measured the wrong thing. Make the check sharper rather than repeating it.
- When the evidence fits no hypothesis on the list, the list is wrong. Go back to observation, not to a fifth guess.

## Done

You leave this phase when one mechanism explains every symptom you saw, including the odd ones. A cause that explains the main symptom but not a side detail is not finished. Either the detail has a second cause or the mechanism is not the real one.

Then write that mechanism as a causal chain from the trigger to the symptom, with a file and line or a reproduced observation on each link, and only fix once no link is a guess. See `causal-chain-gate.md`.

## When you do not understand

Say "I do not understand X" in the notes or the report. Do not pretend. Research it (documentation, the library source, the issue tracker of the dependency) or ask. A guess presented as an explanation is the costliest kind of error, because the next person builds on it.

## Common mistakes

- Testing the favorite hypothesis first because it feels right, not because it is cheap or likely.
- Changing two things in one probe.
- Leaving a refuted probe in place and adding the next on top.
- Writing "it might be" in the report without the prediction that would settle it.
- Proposing a list of fixes before tracing any data.
- Adapting a known pattern differently from how its reference does it, without reading the reference.

## Related

- [debugging-process.md](debugging-process.md): debugging, where hypotheses sit in the method.
- [logging-and-probes.md](logging-and-probes.md): probe, tagged logs and boundary logging.
- [tracing-backward.md](tracing-backward.md): root cause, following a bad value to its origin.
- [when-stuck.md](when-stuck.md): hypothesis, what to do when every hypothesis fails.
- [causal-chain-gate.md](causal-chain-gate.md): prediction, the chain a confirmed hypothesis must become before the fix.
- [../research/rigorous-investigation.md](../research/rigorous-investigation.md): hypothesis testing, the same discipline for research questions.
- [../experiment-loop/running-the-loop.md](../experiment-loop/running-the-loop.md): one change at a time, the matching rule for experiments.

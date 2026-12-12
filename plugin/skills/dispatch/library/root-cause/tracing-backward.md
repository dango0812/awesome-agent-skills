# Tracing a bad value back to where it was born

How to follow a wrong value from the place it blows up, up the call chain, to the line that first produced it, and fix it there instead of where the error appears.

Keywords: trace backward, backtrace, call stack, call chain, data flow, origin of bad value, where does this come from, undefined value, null value, empty string, symptom versus cause, fix at source, stack trace capture, 역추적, 호출 스택, 데이터 흐름, 원인 추적, 값의 출처, 근본 원인 찾기, 증상과 원인

## Why trace backward

Bugs often show up deep in the call stack. A command runs in the wrong folder, a file lands in the wrong place, a database opens with the wrong path, a property of `undefined` is read. The instinct is to patch where the error appears. That treats the symptom. The value was wrong long before, and every other path that carries it is still broken.

The rule. Trace back through the callers until you find the original trigger, fix it there, then add guards on the way (`defense-in-depth.md`).

## When to use it

- The error happens deep in execution, not at the entry point.
- The stack trace shows a long call chain.
- It is unclear where the invalid data came from.
- You need to find which test or which code path triggers the problem.

## The steps

1. Observe the symptom exactly. For example, `git init` ran inside the project's own source folder during the test run, leaving a stray `.git` there.
2. Find the immediate cause. What line directly did this? Here, a call that runs `git init` with a `cwd` option set to a project directory.
3. Ask what called it, and with what value. Walk up one frame at a time. The worktree manager was called by the session setup, which was called by the project factory, which was called by a test.
4. Keep asking about the value at each level. Here the directory was an empty string. An empty path resolves to the current directory in many places (`path.resolve('')` in Node and `os.path.abspath('')` in Python both return the current directory, checked here), and when tests run from the repo, the current directory is the source tree.
5. Find where the value was born. The test read `context.tempDir` at the top level of the file, before the `beforeEach` hook that sets it had run, so it got the initial empty string.
6. Fix at the origin. Make the temp directory a getter that throws if read before setup. Then add guards at the layers in between.

One frame at a time is the discipline. Do not jump from the symptom to a favorite suspect.

## Platform behavior can mislead

The same empty value can fail differently on different machines. On this Windows machine with Node 24, spawning a process with `cwd: ''` or a folder that does not exist throws `ENOENT` and names the executable, so it looks like the program is missing when the real cause is the folder. In other setups an empty value is treated as not given and the process quietly runs in the current folder, which is how the stray `.git` above happened (that path was not reproduced here). Either way, read the error's fields (`syscall`, `path`, `code`) and check every input of the call, not only the one the message names.

## When you cannot trace by reading

Add instrumentation right before the dangerous operation. Capture the inputs, the current directory, the relevant environment and the full stack.

```ts
async function gitInit(directory: string) {
  console.error('[DEBUG-7f3a] git init', {
    directory,
    cwd: process.cwd(),
    nodeEnv: process.env.NODE_ENV,
    stack: new Error().stack,   // the full call chain at this moment
  });
  await execFileAsync('git', ['init'], { cwd: directory });
}
```

Use `console.error` in tests, since the app logger may be silenced. Run and filter.

```bash
npm test 2>&1 | grep "DEBUG-7f3a"
```

Read the captured stacks for test file names, the line that triggered the call, and the pattern (same test every time, same parameter every time).

In Python, `traceback.print_stack()` prints the current call chain to stderr, and `traceback.format_stack()` returns it as text.

## Finding which test causes it

When something appears during a test run (a stray file, a changed global, a leftover row) but you do not know which test does it, run the candidate tests one by one, or in halves, and check for the artifact after each. The scripts are in `bisecting.md`.

## Tracing in data, not only in code

The same backward walk works across systems.

- A wrong number in a report. Which query produced the cell? Which table fed the query? Which job wrote that table, from which source, on which day?
- A wrong value on a page. Which component rendered it? Which prop? Which fetch? Which `API` response field? Which database column?
- A wrong config at runtime. Which file or variable set it? Which layer overrode it? In what order are the sources merged?

At each hop, compare the value you see with the value you expect, and move to the previous hop only when the current one received a wrong value. The hop that receives a right value and emits a wrong one is the cause.

## Dead ends

Sometimes the trail goes cold. The value comes from an outside system you cannot inspect, a dropped log, or a library you cannot change. Then fix at the deepest point you can reach, add a guard that rejects the bad value with a clear message, add logging that will capture more next time, and say in the report exactly where the trail stopped and why.

Never stop at the symptom just because it is the first place you can change. If you can trace one level up, do it.

## A worked trace in summary

| Level | What you see | Question |
|---|---|---|
| Symptom | `.git` created in the source folder | What ran `git init` here? |
| 1 | `git init` with `cwd` empty | Who passed an empty directory? |
| 2 | Worktree manager called with an empty project folder | Who called it? |
| 3 | Session setup passed an empty string | Where did the string come from? |
| 4 | A test read `context.tempDir` before `beforeEach` ran | Why was it empty? |
| Origin | The setup helper returns an empty initial value | Fix here. Make reading it before setup throw |

Then four guards were added. The project factory validates the folder, the workspace manager refuses an empty value, git init refuses to run outside the temp folder during tests, and a stack trace is logged before git init. See `defense-in-depth.md` for why each one is needed.

## Related

- [defense-in-depth.md](defense-in-depth.md): fix at source, the guards to add after the trace.
- [causal-chain-gate.md](causal-chain-gate.md): call chain, writing the trace as a chain with evidence on each link.
- [same-bug-elsewhere.md](same-bug-elsewhere.md): origin of bad value, searching for other places that produce it the same way.
- [logging-and-probes.md](logging-and-probes.md): stack trace, tagged logs before the dangerous call.
- [bisecting.md](bisecting.md): polluter, finding which test leaves the artifact.
- [wrong-output.md](wrong-output.md): data flow, tracing a wrong result with no error.
- [crashes-and-errors.md](crashes-and-errors.md): undefined value, reading the trace that starts the walk.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md): empty string, the edge values that cause these bugs.

---
name: root-cause
description: Find the cause of a bug before changing any code. Use for a failing test, an error, a crash, flaky or slow behavior, or a fix that did not work. Builds a fast repro, tests one hypothesis at a time and fixes the cause instead of the symptom.
---

# root-cause

Guessing at fixes feels fast and is slow. No fix until one mechanism explains everything you see.

## 1. Read what is there

- Read the whole error and the whole stack trace. The answer is often in it.
- Check what changed. Recent commits, dependencies, config, the environment.
- Keep what you observed apart from what you assume.

## 2. Build a loop that goes red

Make the bug happen on demand with one command. Try these in order.

1. A failing test.
2. A curl or CLI call with a fixed input.
3. A headless browser script.
4. A replay of a captured request.
5. A small harness around the code path.
6. A bisect between a good commit and a bad one.

The loop has to show the exact symptom the user reported, give the same verdict on every run, and take seconds. For a flaky bug, loop until it fails often enough to work against.

## 3. Narrow

- Shrink the input and the code path while the loop stays red.
- Trace the bad value backward, from where it shows up to where it first goes wrong.
- Compare with a case that works and list every difference.

## 4. One hypothesis at a time

- Write it down. X causes Y because Z.
- Pick the cheapest test that could prove it wrong, and change one thing.
- Wrong? Undo the change and form a new hypothesis. Do not stack fixes.
- Three failed fixes mean your model of the system is wrong. Stop and question the design, or ask.

## 5. Fix

- Fix at the layer that owns the wrong behavior, once, for every caller.
- Keep the red loop as a regression test. See `test-first`.
- Run the loop and the tests around it, then report the cause and the proof. See `verify-work`.

If you cannot build a loop, say so and list what you would need. Logs, access, a way to reproduce.

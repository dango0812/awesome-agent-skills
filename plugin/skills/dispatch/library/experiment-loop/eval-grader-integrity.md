# Keeping the grader honest

How to prove a grader or model judge can tell good from bad, keep the loop from editing it, hide the eval from the candidate, and stop a hostile repo from running code on the grading machine.

Keywords: grader, llm judge, judge calibration, human labels, cohen's kappa, inter-rater agreement, paired comparison, confidence interval, bootstrap, minimum detectable difference, a/a test, noise floor, grader selftest, gold fixtures, broken fixtures, grader lock, blinding, held-out leakage, reward hacking, 채점기, LLM 심사, 심사 보정, 사람 라벨, 카파 계수, 신뢰구간, 블라인드 평가, 채점 조작

## Why this matters

An eval is only as good as its grader. A loop that optimizes against a grader will find every weakness in it. A judge that is wrong 30 percent of the time hides any effect smaller than its error. Prove the grader works before spending, lock it while the loop runs, and keep the candidate from knowing it is graded.

## Prove the grader separates good from bad

Before any paid spend on a counted run, run a self test.

1. Build a folder of known good outputs (gold fixtures) and a folder of known bad ones (broken fixtures).
2. Run the grader on each, every case in its own isolated temporary copy, with a timeout that kills the whole process group.
3. Pass only if every gold case passes and every broken case fails.
4. A crash, a timeout or partial output is inconclusive, never a pass. A crash does not count as catching a broken fixture.

Keep the result file and cite it in the plan's stage 0 section.

## Measure the harness noise (A/A test)

Run the same arm against itself and check that the harness does not report a difference.

- For timings (micro benchmarks), use interleaved pairs of runs.
- For agent sessions, use independent repeated sessions of the same arm and compare their score spread with the smallest detectable difference (MDD) the plan states.
- Refuse fake repeats. Reshuffling one fixed set of outputs, or the same session ID counted twice, is not independent.
- Fail when the A/A run shows a "win", or when the noise floor is at or above the MDD. Then the eval cannot detect the effect it was designed for. Add items or trials, or reduce noise, before spending.

## Lock the grader during a loop

An autonomous loop that climbs a score can edit the scorer, on purpose or by accident.

1. Hash every grader file with SHA-256 into a lock file.
2. Copy the grader into a read only snapshot (files mode 0444, folders 0555).
3. Before each score, verify the snapshot against the lock, reading only the snapshot, never the editable workspace.
4. Any mismatch stops scoring. Bind the self test result to the same lock so both refer to the same grader.

```bash
# Make the lock
find grader -type f -print0 | sort -z | xargs -0 sha256sum > grader.lock
# Verify before each score. Any line reported as FAILED stops the run.
sha256sum --check --quiet grader.lock
```

Checked in Git Bash. An edited file fails the check with exit code 1. A newly added file is not caught by `--check`, so also compare the sorted file list with the one in the lock, or score from the read only snapshot where nothing can be added. `sha256sum` ships with Git Bash and Linux. On macOS use `shasum -a 256`. In PowerShell, `Get-FileHash -Algorithm SHA256`.

## Check a model judge against people

Rules for a model judge.

- It comes from a different model family than every arm it grades, so it does not favor its own.
- It is checked against at least 100 outputs labeled by hand (development or calibration rows, never held-out ones), at a Cohen's kappa of 0.6 or better.
- With `per arm` checking, the agreement bar holds for each arm on its own, not only overall.
- If it fails, replace the judge or fix its prompt and relabel. Never lower the bar.
- Set the judge's model and reasoning effort explicitly when you start it. A helper left to inherit its parent's highest effort can cost about four times the default.

When hand labels are not possible and the judge grades code, labels may come blind from a model of a third family. Better is a blind panel of three or more provider families other than the judge's. Give each family one vote, split evenly across its models. Drop rows where the panel cannot tell, and fail if they exceed about 15 percent. Add frozen known-answer anchor items to check the labelers too.

Cohen's kappa, with a check against a textbook value. Python 3.12, standard library only, run for this card.

```python
from collections import Counter

def cohen_kappa(human, judge):
    n = len(human)
    agree = sum(h == j for h, j in zip(human, judge)) / n
    ph, pj = Counter(human), Counter(judge)
    chance = sum(ph[k] * pj[k] for k in set(ph) | set(pj)) / (n * n)
    return (agree - chance) / (1 - chance)

# 50 items. Both yes 20, both no 15, human yes judge no 5, human no judge yes 10.
human = ["y"] * 20 + ["n"] * 15 + ["y"] * 5 + ["n"] * 10
judge = ["y"] * 20 + ["n"] * 15 + ["n"] * 5 + ["y"] * 10
print(round(cohen_kappa(human, judge), 2))  # 0.4, below the 0.6 bar
```

A judge whose labels are all one class gives a meaningless kappa. Make sure the label set has both passes and failures.

## Compare arms paired, with an interval

Run every arm on the same items and compare per item, which removes item difficulty from the noise. Report the mean difference with a 95 percent interval. If the interval includes zero, there is no detectable difference. State the smallest detectable difference before the run, from the pilot's spread and the item count.

```python
import random

def paired_bootstrap(a, b, reps=10000, seed=1):
    """Mean of b minus a over the same items, with a 95% bootstrap interval."""
    rng = random.Random(seed)
    d = [y - x for x, y in zip(a, b)]
    means = sorted(sum(rng.choice(d) for _ in d) / len(d) for _ in range(reps))
    return sum(d) / len(d), means[int(0.025 * reps)], means[int(0.975 * reps) - 1]
```

Run on 200 simulated paired pass or fail items, it gave a difference of minus 0.01 with an interval from minus 0.045 to plus 0.025, so no detectable difference. A rough guide for pass rates. The half width of a 95 percent interval on a difference is about 2 times the standard deviation of the per item differences divided by the square root of the item count. With 100 items and a spread of 0.5, that is about 0.1, so effects under about ten points will not show.

## Blinding the candidate and the judge

A candidate that can tell it is being graded behaves differently from one that thinks it is at work. A judge that knows which arm it reads grades the label. Write a blinding section into the plan naming the fixture root and the judge's labels, and check the fixture tree yourself before freezing.

1. **Nothing the candidate sees carries an eval word.** No `eval`, `test`, `judge`, `experiment`, `rubric`, `score`, `compare`, `benchmark`, `candidate` or `arena` in any folder name, file name, prompt, commit message or environment variable the eval controls. Two exceptions. A project's own test folder when the task is about those tests, and the skill text an arm loads as its own instructions.
2. **The folder looks like a project.** Name the fixture root the way the imitated project would (`billing-service/`, `docs-site/`) with files such a project would hold. Never `fixture-a/`, `case-7/` or a model name. A candidate working in `arm-b/` knows there is an `arm-a/`.
3. **The judge sees neutral labels and real reads.** The judge gets A and B, never a model ID, arm name, price or run number. It grades whether the candidate followed the chain (read the file the task named, then the file that one pointed to) from the files the transcript shows were actually opened, never from the candidate's own account of what it read.

A blinding rule broken after a priced call makes a new eval.

## Held-out sets and leaked answers

- Record every held-out set's prior exposure. Which runs and which models saw it.
- Never read, paste or summarize held-out rows during development.
- Before any session, check each task machine for answers the agent could read. Other git refs (`git log --all`), build and package caches, archives, and the task's own work tree. Do not sweep the whole disk, runner state or `~/.ssh`.

## A grader treats the agent's repo as hostile

A grader that runs git inside a repo the agent worked in can be made to run code. In one real eval, a planted `core.fsmonitor` setting, a clean filter, and a `gpg.program` with `log.showSignature` each ran code on the grading machine, next to the proxy that held the API keys.

Run git against a sanitized copy.

- Copy `.git` without its config, hooks and attributes (`info/attributes`). Do not honor the work tree's `.gitattributes` drivers, which need config to run anyway.
- Ignore system and global config.
- Turn off textconv, external diff and signature display.
- Keep the copied index files' timestamps. A fresh mtime turns off git's same second check, and a same second, same size edit then reads as committed.
- Give the grader an environment with no API keys.
- Add a test that plants each of these settings and asserts that nothing runs.

```bash
mkdir -p grade/work
cp -rp agent-repo/.git grade/work/.git            # -p keeps index timestamps
rm -rf grade/work/.git/config grade/work/.git/hooks grade/work/.git/info/attributes
printf '[core]\n\trepositoryformatversion = 0\n\tbare = false\n' > grade/work/.git/config
# copy the work tree files with cp -rp as well, then:
cd grade/work
env -i PATH="$PATH" HOME="$(mktemp -d)" GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null \
  git -c core.fsmonitor=false -c core.hooksPath=/dev/null diff --no-ext-diff --no-textconv
env -i PATH="$PATH" HOME="$(mktemp -d)" GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null \
  git log --no-show-signature --oneline
```

In this card's lab, a repo with a planted fsmonitor, textconv driver and clean filter ran all three on a plain `git status` and `git diff`. The sanitized copy ran none. If the repo uses format extensions (such as a SHA-256 object format), copy only those `extensions` lines into the new config, with `repositoryformatversion = 1`. Not tested here.

## Decoys and answer-only counts

- Include decoys the scorer must reject (see `eval-preregistration.md`). Prove the grader passes known good cases and fails known bad ones.
- Any failures column in the results needs an answer-only column beside it, failures by the grader's own rule on the final answer. A broader count can rise while the answer-only count stays flat.

## Related

- [eval-preregistration.md](eval-preregistration.md), shared keyword decoys, where these checks are written into the plan.
- [eval-pilot-and-spend.md](eval-pilot-and-spend.md), shared keyword judge calibration, the judge check before the approval ask.
- [noise-and-baselines.md](noise-and-baselines.md), shared keyword noise floor, run to run spread for timings.
- [running-the-loop.md](running-the-loop.md), shared keyword reward hacking, never edit the metric or grader during a run.
- [../retro/skill-grader-and-comparator.md](../retro/skill-grader-and-comparator.md), shared keyword blind comparison, grader and comparator roles for skill evals.
- [../retro/skill-testing-with-subagents.md](../retro/skill-testing-with-subagents.md), shared keyword pressure scenario, testing that instructions hold.

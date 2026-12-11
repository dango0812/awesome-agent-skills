# Maintainability and simplification

How to review a diff for code that should not exist, copies that must change together, helpers the repo already has, stale comments, repo conventions, and what to fix on the spot versus ask about.

Keywords: maintainability, simplification, dead code, unused import, duplication, reuse existing helper, shared helper, over-engineering, speculative abstraction, single implementation interface, hand-rolled stdlib, magic number, stale comment, module boundary, repo conventions, changelog version mismatch, ci workflow review, fix first, 유지보수성, 단순화, 죽은 코드, 중복 코드, 재사용, 과잉 설계, 매직 넘버, 오래된 주석, 코드 정리

## Two pulls that can both apply

Completeness pushes coverage up. Tests, edge cases, error paths. Simplification pushes unrequested structure down. Abstractions with one implementation, a hand-rolled copy of the standard library, flexibility nobody uses. One diff can earn findings from both. Never propose deleting a test, an error path, an edge-case branch, input validation, a security measure or accessibility work in the name of simplicity. Complete coverage, minimal code.

## Procedure

1. Read the full diff first. Something that looks dead in one hunk may be used in another.
2. Run the dead code and stale text checks on every changed file.
3. For each new helper, utility or dependency, search the repo for an existing one that does the job.
4. For each repeated block, decide whether it is a defect today or only an extraction idea.
5. On a diff over about 100 lines, run the simplification hunt.
6. On every diff, run the repo conventions check. On CI, script and release changes, run the pipeline checks.
7. Sort what you found into fix now and ask.

## Dead code and unused things

- Variables assigned and never read in the changed files.
- Functions or methods defined and never called. Search the whole repo, including untracked files, before you call it dead.

  ```
  git grep -n --untracked -w -e 'formatInvoice'
  ```

  `git grep` exits 1 when nothing matches. A grep cannot see dynamic dispatch, reflection, string-built names or calls from another repo, so check for those before you report.
- Imports no longer used after the change.
- Commented-out blocks. Remove them, since git keeps history, or add a line saying why they stay.
- Options, flags and config keys nobody sets, and branches that handle them.
- Production code whose only callers are tests. See [test-review.md](test-review.md).

## Magic numbers and string coupling

- Bare numbers in logic, such as thresholds, limits and retry counts. Give them a name, so the meaning is in the code and one change updates every use.
- An error message string used as a filter or condition somewhere else. Changing the wording then breaks the logic. Use an error code or type.
- Hard-coded URLs, ports or host names that belong in config.
- The same literal repeated across files.

Hard-coded values in tests, fixtures, examples and docs are fine. Tests should hard-code their expectations.

## Stale comments and text

- A comment that describes the old behavior after this diff changed the code.
- A `TODO` or `FIXME` that refers to work this diff finished.
- A docstring whose parameter list no longer matches the signature.
- A text diagram in a comment that no longer matches the flow.
- A user-facing string, such as an error, a toast or a label, whose guarding condition changed in this diff while the text did not.
- A changelog entry that describes the change wrongly, such as "changed from X to Y" when X never existed.
- A version in the PR title that differs from the version file or the changelog.

## Copies that must change together

Repeated lines alone are not a finding. A finding needs a concrete defect.

- Two copies that already give different results where they should agree.
- One copy that handles an error or edge the other misses.
- Copies that break the same contract in different ways.

Report the defect with its evidence like any other bug. An extraction that would merely be nicer goes through the shared code check below as advice, not as a defect.

## Reuse an existing helper before adding one

Run this on every diff, however small. Look at the changed code and its unchanged callers. Do not go hunting through history for candidates.

### When a shared helper is worth proposing

1. Prove the callers. You need at least one location changed in this diff and at least two real, first-party source locations that need the same behavior, each named by function and line. Code added in this diff counts. Imagined future callers do not, except in a plan review, where you must label them as assumptions. Similar names or formatting do not prove the behavior is the same.
2. Leave out generated and third-party copies. Trace a generated copy back to the template or generator that produced it, and count that instead.
3. Reuse before extracting. Look at the project's libraries and helpers first. Compare behavior, inputs, outputs, error handling, side effects, security needs, dependencies and runtime boundaries. Keep the differences callers need. Do not bridge two languages or two isolated deployments without a real shared contract. An existing dependency is a valid reuse target.
4. Keep the helper small. Name where it lives, its contract, the callers that move to it, and the smallest order to adopt it. Avoid a helper with many options, and avoid tying unrelated parts together. Point to existing tests or proven use, say which tests cover the shared contract and the callers, and describe what breaks if the helper breaks.
5. Account for the whole change. Name the blocks removed and what replaces them. Estimate lines removed, added and saved for the code alone, then again including tests and wiring. Saved is removed minus added. Count moved code on both sides, leave out generated and vendor lines, give a range when unsure, and do not count the same removal twice across two proposals. Say when tests and wiring may make the total grow.
6. Rank. Prefer reliability gains and net savings, then low risk to adopt and test. Prefer proven code with several callers. Use recent activity only to break ties. Reject look-alikes whose contracts differ, and any extraction whose benefit does not pay for the abstraction.

Zero proposals is a valid result. A compatible existing helper beats a new one. Report each proposal as advice, with the changed anchor, the proven callers, the smallest helper and its location, the differences kept, the tests that guard it, and the risk of a shared failure.

When the hub card asks you to name the existing helper, give its path.

### Reusing an earlier decision to skip a proposal

If an earlier review of the same branch looked at this proposal and the owner chose to skip it, you may carry the skip forward only when nothing it rested on has changed. Check that every supporting caller and the helper target are byte for byte the same as when the skip was decided.

```
git diff --quiet <reviewed-commit> -- src/caller-a.ts src/caller-b.ts src/shared.ts
```

Exit 0 means the tracked files match. It does not see untracked files, so check those by hand. On any change, any error or any doubt, review the proposal fresh. A skip never hides a real defect. Defects get normal handling whatever was decided about extraction.

## Module boundaries

- Reaching into another module's internals, such as methods private by convention.
- Database queries straight from controllers or views where the project routes them through a service or model.
- Tight coupling between parts that the project connects through an interface.

Report only boundaries the project actually draws. Use its folder structure, docs and existing code as the rule.

## The simplification hunt

Run it on diffs over about 100 changed lines. It looks only for structure nobody asked for. Coverage gaps are not its job.

Use exactly one of five labels per finding.

| Label | Meaning | Replacement |
| --- | --- | --- |
| delete | dead code, unused flexibility, a speculative feature | nothing |
| stdlib | a hand-rolled version of something the standard library ships | name the function |
| native | a dependency or code doing what the platform already does | name the feature |
| speculative | an interface with one implementation, config nobody sets, a layer with one caller | inline it until a second case exists |
| shrink | the same logic in fewer lines | show the shorter form, only when it saves 5 lines or more |

What to hunt.

- Dependencies the platform already covers. A date picker library where `<input type="date">` does the job. JavaScript where CSS does it. App code that a database constraint does better.
- An interface with one implementation, a factory with one product, a wrapper that only passes calls through.
- A file that exports one thing for no reason, dead flags and config.
- A manual loop a built-in expresses in one line, when it saves 5 lines or more.

Write each finding in one line. Location, what to cut, what replaces it, lines saved.

```
lib/email.ts:12. stdlib. 27-line validator class. A check for "@" covers it, and the
  confirmation mail is the real validation. Replace with one includes check. Saves 26.
app/dates.ts:4. native. moment imported for one format call. Use Intl.DateTimeFormat.
  Saves 3 and one dependency.
repo.py:88. speculative. AbstractRepository with one implementation. Inline it until a
  second exists. Saves 41.
sync.ts:52. delete. Retry wrapper around a local call that cannot fail transiently.
  Nothing replaces it. Saves 19.
```

Not "this class might be more complex than needed, have you considered whether all these rules are needed?" That asks the author to do the review.

Simplification findings are advice. They never block a merge, never count against quality, and are never applied without the owner agreeing. Sum the lines saved at the end of the list.

For the method of simplifying code yourself, see [../lean-code/simplification.md](../lean-code/simplification.md).

## Repo conventions and platform fit

Run on every diff, including docs, CI and script changes. A finding here must name a concrete consequence. A style preference alone is not one.

- New files use the languages, tools and naming the repo already uses for the same job. A `.bat` script in a repo whose scripts are bash plus a Makefile is a finding, since the CI runners or the other contributors may not run it.
- Scripts run on the platforms the CI runners and the docs target.
- New tooling does not repeat an existing tool, such as a second task runner, linter or install script beside the one the repo has.

## Diffs that are not application code

Classify the diff from its paths before you run the checks.

- Docs only. Every path is Markdown or plain text under docs, or a README or changelog, and none is a prompt, template or skill file.
- CI and infrastructure. CI config such as `.github/` workflows, GitLab CI, CircleCI, Jenkins or Buildkite, Dockerfiles, compose files, Terraform, Kubernetes or Helm.
- Scripts and tooling. Shell, batch and PowerShell files, a Makefile, lint and format config.
- Application. Everything else, including code in other languages under bin, scripts or tools, package manifests and lockfiles, prompt templates and skill files, and any path you cannot place. When in doubt, application.
- Mixed. Paths of more than one type.

On application and mixed diffs, run every check. On docs, CI or script diffs, always run gate integrity, shell injection, completeness, the pipeline checks below and repo conventions, and list every other category whose subject is absent in one line as not applicable for this type. Not applicable never counts as passed.

### Pipeline and release checks

- Workflow changes. Tool versions match what the project needs, artifact names and paths are right, secrets come from the secret store such as `${{ secrets.NAME }}` and are never hard-coded.
- A new artifact type, such as a CLI binary, a library or a package, has a publish or release workflow that targets the right platforms.
- Cross-platform builds. The CI matrix covers every target OS and architecture, or the docs say which are untested.
- Version tags use one format, such as `v1.2.3` or `1.2.3`, across the version file, git tags and publish scripts.
- Publishing is safe to rerun. A second run of the release job should not fail, for example by deleting the old release before creating it again.
- Scripts CI relies on use strict mode, such as `set -euo pipefail` in bash, quote their variables, and use commands that exist on the runners' OS.
- Third-party actions are pinned to a release tag or a commit SHA, never a branch such as `@main`, and tools install at a pinned version.

Do not flag missing release workflows for a web service that already deploys automatically, or for an internal tool nobody outside the team uses. Test-only CI changes are exempt too, apart from the script and pinning checks.

## Fix now or ask

When the review may change code, sort each finding.

Fix without asking, when the fix is mechanical and a senior engineer would apply it without discussion.

- Dead code and variables assigned but never read.
- A missing eager load for a query in a loop.
- Stale comments that contradict the code.
- Magic numbers turned into named constants.
- Missing validation of model output before it is stored.
- Version or path mismatches.
- Inline styles and quadratic lookups in views.

Ask, when reasonable engineers could disagree.

- Security, such as auth, XSS and injection.
- Races.
- Design decisions.
- Fixes larger than about 20 lines.
- Enum completeness, since the right handling of a new value is a product choice.
- Removing functionality.
- Anything that changes what users see or do.
- Weakened gates, always, with the choice of reverting or keeping left to the owner.

Must fix findings lean toward asking because they carry more risk. Lower findings lean toward fixing. Simplification advice is never applied without agreement. In a headless run, apply the fix-now items, list the ask items with a recommended fix, and say so in the report.

When fixes loop through several review rounds, keep two stop rules. If a round's fixes grew the diff beyond what the request needs, cut that growth first. Reaching the round limit approves nothing, so a standing must fix is reported, not waved through. Severity, verdict and report shape are in [severity-and-reporting.md](severity-and-reporting.md).

## Do not flag

- "X is redundant with Y" when the redundancy is harmless and helps reading.
- Consistency-only changes, such as wrapping a value in a guard to match how another constant is guarded.
- Harmless no-ops, such as removing an item that is never in the list.
- "Function too long" for an exhaustive switch, a config object, a test table or generated code. Length is not complexity.
- A shortcut the author marked with a comment naming its limit and when to revisit it, as long as the limit is real and still holds. A marker that points at a decision record which does not exist is itself a finding.
- Anything a linter or formatter enforces.
- Vendor, generated and third-party code.

## Related

- [correctness-and-edge-cases.md](correctness-and-edge-cases.md) shares "completeness". Conditional side effects and functions with a twin.
- [test-review.md](test-review.md) shares "dead code". Test-only exports and production code only tests call.
- [severity-and-reporting.md](severity-and-reporting.md) shares "fix first". Severity, verdict and the report format.
- [review-procedure.md](review-procedure.md) shares "pr type". How a review is scoped and run end to end.
- [../lean-code/simplification.md](../lean-code/simplification.md) shares "simplification". Writing less code from the start.
- [../lean-code/module-design.md](../lean-code/module-design.md) shares "module boundary". Where code should live.
- [../ship-it/release-versioning-changelog.md](../ship-it/release-versioning-changelog.md) shares "changelog". Version and changelog rules at release.
- [../ship-it/ci-pipelines.md](../ship-it/ci-pipelines.md) shares "ci workflow". Building and pinning the pipeline.

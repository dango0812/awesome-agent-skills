# Dependency and supply chain security

How to audit dependencies, triage advisories, gate install scripts, and review new packages and lockfile changes so a third-party package cannot become the way in.

Keywords: supply chain, dependency audit, npm audit, pip-audit, pnpm audit, yarn audit, vulnerable dependency, advisory, cve, lockfile, install scripts, postinstall, ignore-scripts, typosquatting, malicious package, registry signatures, provenance, sbom, dependency review, 공급망 보안, 의존성 감사, 취약한 패키지, 락파일, 설치 스크립트, 타이포스쿼팅, 악성 패키지

This is A03:2025 in the `OWASP` Top 10 and LLM03 in the LLM list. Advisory audits catch known bad versions. They do not catch a package that turned malicious yesterday, a typosquat, or an install script that runs on your machine before any audit does. So the work has four parts. Find the install boundary, gate scripts, audit, and review what changes.

## 1. Find the install boundary and the manager

1. Find the root that owns the lockfile. If a parent `package.json` lists this package under `workspaces`, the parent is the boundary. A nested project counts as independent only when it sits outside the parent workspace, and independent projects may use different managers.
2. At that boundary, check that three signals agree. The `packageManager` field (when present), the lockfile, and the install command in CI.
3. Stop and report if they disagree, or if two managers' lockfiles sit side by side (for example `package-lock.json` and `pnpm-lock.yaml`). Do not pick one silently, since the wrong one rewrites the dependency tree.
4. Pin the manager version, through `packageManager` or the CI setup step.

| Lockfile | Frozen install for CI | Known-advisory audit |
|---|---|---|
| `package-lock.json` or `npm-shrinkwrap.json` | `npm ci` | `npm audit` |
| `pnpm-lock.yaml` | `pnpm install --frozen-lockfile` | `pnpm audit` |
| `yarn.lock`, Yarn 2 or later | `yarn install --immutable` | `yarn npm audit -A -R` |
| `yarn.lock`, Yarn 1 | `yarn install --frozen-lockfile` | `yarn audit` |
| `requirements.txt`, `poetry.lock`, `uv.lock` | the tool's locked install | `pip-audit` |
| `go.sum` | `go mod download` then build | `govulncheck ./...` |
| `Cargo.lock` | `cargo build --locked` | `cargo audit` |
| `Gemfile.lock` | `bundle install` with frozen config | `bundle audit` |

The npm, pnpm 10 and Yarn 1 rows and `pip-audit` were run here. The Yarn 2+, Go, Rust and Ruby rows were not run here. For any manager or version not listed, read its own docs. Never borrow another manager's flags.

## 2. Gate install scripts before they run

Lifecycle scripts (`preinstall`, `install`, `postinstall`, native builds) run arbitrary code at install time. A normal install on a client whose defaults you have not checked is how you find out the hard way.

1. Bootstrap with dependency scripts off, or with a documented deny-by-default policy that fails closed.
2. Read the exact script source of each package that wants one, at the exact version.
3. Record the narrowest allow decision in the manager's native config at the install boundary, and commit it.
4. Run a clean frozen install with that policy and check that the packages that need a build still work.
5. Never approve all scripts at once.

Package manager defaults change quickly. The table is a snapshot. Check the pinned client's current docs before relying on a row.

| Manager | Native policy |
|---|---|
| npm, any version | `npm ci --ignore-scripts`, or `ignore-scripts=true` in the project `.npmrc` to block project-wide. Run here on npm 11.6. |
| npm 11.18 and later | per-package script approval with `strict-allow-scripts=true` and `npm install-scripts`. Not run here, since npm 11.6 has no `install-scripts` command. Check your version with `npm help install-scripts`. |
| pnpm 10 | `pnpm approve-builds` records allowed builds; set `strictDepBuilds: true`, since its v10 default is off. `--ignore-scripts` works for bootstrap. Run here on pnpm 10.28 for `--ignore-scripts` and `approve-builds` help only. |
| pnpm 11 | reported to fail on unreviewed builds by default (`strictDepBuilds` on). Not run here. |
| Yarn 2 to 4 | `enableScripts: false` in `.yarnrc.yml`, then `dependenciesMeta.<package>.built: true` for each reviewed exception. Not run here. |
| Yarn 1 | `yarn install --ignore-scripts`. Run here on Yarn 1.22. |

## 3. Audit and triage

Run the native audit against the committed lockfile before every release, and in CI.

```bash
npm audit                          # all advisories
npm audit --omit=dev               # runtime dependencies only
npm audit --audit-level=high       # exit code 1 only for high or critical
npm audit signatures               # verify registry signatures and attestations
pip-audit -r requirements.txt      # exit code 1 when any advisory is found
```

All five were run when this was written. `npm audit signatures` reported verified registry signatures and attestations for the lab packages. `pip-audit` listed advisories for an old `requests` pin and exited 1. In pnpm 10.28, `pnpm audit signatures` is not a signature check. It ran an ordinary audit. Treat a missing signature as a reason to look closer, not as proof of compromise.

Triage each advisory.

```
Critical or high
  Reachable in runtime, build, test or deploy paths?
    yes  fix now (upgrade, patch or replace)
    no, confirmed unused on all of those paths  fix soon, not a blocker
  Fix available?
    yes  upgrade to the patched version
    no   look for a workaround, consider replacing, or accept with a review date
Moderate
  reachable in production  fix in the next release
  dev only                 fix when convenient, track it
Low
  fix during regular dependency updates
```

Questions that decide reachability.

- Is the vulnerable function called on any path your code uses? Search for the import and the function name.
- Is the package a runtime dependency or only a dev tool?
- Does the deploy context make it exploitable at all? A server-side bug in a package only bundled into a static client is not reachable on the server.

Rules for remediation.

- Never run forced fixes (`npm audit fix --force` or the equivalent) automatically. They can cross the version ranges you declared and ship a breaking major. Preview, read the changelog, upgrade one package at a time and run the tests.
- Every deferral gets a written reason and a review date.
- One package per change, so a break points at its cause. The review of a version bump is in [review-procedure.md](review-procedure.md).

## 4. Review new packages and lockfile changes

Audits match known advisories only. Review these together in any diff that adds a dependency or changes a lockfile or script policy.

- Need. Does the standard library or an existing dependency already do this? A package for a few lines is risk with little gain.
- Name. Check for typosquats against the package you meant, such as `crossenv` instead of `cross-env`, and scope confusion between a public and a private package name.
- Ownership and maintenance. Who publishes it, how many maintainers, recent releases, open security issues, a recent change of owner.
- Release age. A version published hours ago has had no time for anyone to notice a problem. Some teams wait a few days before taking a new release.
- Provenance. Signed releases or build attestations where the registry supports them.
- Install scripts. Does the new package or any new indirect package declare one?
- The indirect graph. Read the lockfile diff. One direct addition can pull in dozens of packages, and an unchanged manifest with a changed lockfile still changes what runs.
- License, if the project has a policy.

## 5. Keep it in CI

- [ ] Exactly one authoritative lockfile per install root is committed, and CI installs from it frozen, never rewriting it.
- [ ] CI blocks unreviewed dependency scripts.
- [ ] The audit runs on every change to the manifest or lockfile, and before release, and fails on unmitigated reachable critical or high advisories.
- [ ] Forced remediation never runs unattended.
- [ ] Third-party CI actions are pinned to a full commit SHA rather than a moving tag, and tokens given to CI jobs have the least rights that work. More in [../ship-it/ci-pipelines.md](../ship-it/ci-pipelines.md).
- [ ] Build artifacts are produced in CI, not on a laptop, and signed or attested where the ecosystem supports it. A software bill of materials (SBOM) is produced if the project needs one.

## Models, datasets and plugins

A model file, a dataset, a prompt pack or an agent plugin is a dependency too.

- Pull models from trusted sources and pin them by version or hash.
- Prefer weight formats that cannot run code on load (such as safetensors) over formats that unpickle arbitrary objects.
- Vet fine-tuning and retrieval data the way you vet code that runs in production.
- Read an agent plugin or tool server's permissions before enabling it, and give it the narrowest scope.

## Red flags

- A second lockfile from a different manager appears in the diff.
- `npm install` instead of `npm ci` in CI, or a CI step that commits a rewritten lockfile.
- `audit fix --force` in a script or a CI job.
- A new package with a postinstall script and a name one letter away from a popular one.
- A lockfile diff far larger than the manifest change explains.
- An advisory marked ignored with no reason or date.

## Related

- [security-review.md](security-review.md) shares "security audit". The overall review method.
- [security-checklist.md](security-checklist.md) shares "dependencies". The short dependency checklist among all classes.
- [review-procedure.md](review-procedure.md) shares "dependency bump". Reviewing a version bump diff.
- [threat-modeling.md](threat-modeling.md) shares "supply chain". Build and CI as part of the threat model.
- [../ship-it/ci-pipelines.md](../ship-it/ci-pipelines.md) shares "ci". Where audits and frozen installs run.
- [../ship-it/pre-commit-hooks.md](../ship-it/pre-commit-hooks.md) shares "hooks". Local checks before commit.

# Deploy setup

How to find out where and how a project deploys, which commands report deploy status and health, how to validate that picture with a read-only dry run before the first merge, and the general method for preview and production deploys on any platform.

Keywords: deploy setup, configure deploy, deploy target, deploy platform, hosting, health check, health endpoint, deploy status, production url, staging, preview deploy, environment variables, secrets, build settings, port binding, first deploy, dry run, 배포 설정, 배포 환경, 헬스 체크, 상태 확인, 환경 변수, 프리뷰 배포, 스테이징, 운영 주소, 배포 플랫폼

## When to open this

- Before the first landing in a project, or when the deploy configuration or deploy workflows changed. [land-and-deploy.md](land-and-deploy.md) sends you here.
- Someone asks to set up or explain deploys, add a health check, or deploy a preview.
- A deploy fails to build or start and you need the usual causes.

Not for watching production after a deploy, which is [canary-and-rollback.md](canary-and-rollback.md). Not for writing the CI pipeline, which is [ci-pipelines.md](ci-pipelines.md).

## What to learn about every project

| Fact | Why it matters |
|---|---|
| Platform and app or service name | which status command and which logs to read |
| Project type, a web app, an API, a CLI or a library | a library or CLI may never deploy |
| Production URL | where to check health. The user's word wins over any guess |
| Deploy trigger | automatic on push to a branch, a workflow, a command someone runs, or by hand |
| Deploy status command | how to see whether a given revision is live |
| Health check | a URL or a command that says the service works |
| Staging or preview | where a change can be seen before production, and whether production waits for it |
| Merge method | squash, merge commit or rebase, from what the repository allows |
| Hooks | commands to run before the merge, and after the merge before checking |

## 1. Look for what is already written

Check the project's own notes first. Search AGENTS.md, CLAUDE.md, the README and any docs folder for a deploy section, for example with `grep -n -A 20 -i "deploy" AGENTS.md CLAUDE.md README.md`. If a section exists, show it, and ask whether to keep it, edit one field, or redo it. In a headless run, keep it and only report what looks stale.

## 2. Detect the platform

Markers in the repository are hints, not a decision.

```bash
[ -f fly.toml ] && echo "PLATFORM fly"
[ -f render.yaml ] && echo "PLATFORM render"
{ [ -f vercel.json ] || [ -d .vercel ]; } && echo "PLATFORM vercel"
[ -f netlify.toml ] && echo "PLATFORM netlify"
[ -f Procfile ] && echo "PLATFORM heroku"
{ [ -f railway.json ] || [ -f railway.toml ]; } && echo "PLATFORM railway"
ls wrangler.toml wrangler.json wrangler.jsonc 2>/dev/null | sed 's/^/PLATFORM cloudflare /'
[ -f Dockerfile ] && echo "CONTAINER Dockerfile"
for f in .github/workflows/*.yml .github/workflows/*.yaml; do
  [ -f "$f" ] || continue
  grep -qiE "deploy|release|production" "$f" && echo "DEPLOY_WORKFLOW $f"
  grep -qi "staging" "$f" && echo "STAGING_WORKFLOW $f"
done
[ -f package.json ] && grep -q '"bin"' package.json && echo "TYPE cli"
ls ./*.gemspec >/dev/null 2>&1 && echo "TYPE library"
```

A word match in a workflow is only a candidate. Open each one and read its `on:` triggers, its branch filters, its `environment:` and any required approval before you call it the deploy. When several platforms show up, ask which one serves production. In a headless run, prefer the one a deploy workflow actually calls and say so. Confirm the project type, using the markers as the default.

A project deployed only from a CLI may have no marker at all. Linking a project with the platform's CLI usually creates a local folder, such as `.vercel/`, so a later run detects it.

## 3. What to look for on each platform

These are the commands to read status and health, not to deploy. Each platform's CLI changes over time. Take flags from its `--help`, and treat the table as a guide to what to look for. The commands were not run here (not verified here).

| Platform | Marker | Read status with | Production URL | Notes |
|---|---|---|---|---|
| Fly.io | `fly.toml`, app name on its `app` line | `fly status --app <app>`, `fly releases --app <app>` | often `https://<app>.fly.dev`, but custom domains are common, so confirm | look for started machines and a release tied to the merge SHA |
| Render | `render.yaml` | the service's deploy list in its dashboard or API | often `https://<service>.onrender.com`, confirm | deploys on push to the connected branch. Check only whether `RENDER_API_KEY` is set, never print it |
| Vercel | `vercel.json` or `.vercel/` | `vercel inspect <deployment-url>`, `vercel ls` in a linked folder | from the project settings, confirm | previews for branches, production for the production branch, only when the project is connected to the Git repository |
| Netlify | `netlify.toml` | `netlify status`, the deploy list in the dashboard | ask, never infer from the repository name | deploys on push when Git-connected |
| Heroku | `Procfile` | `heroku releases --app <app> -n 1` | ask | the marker does not name the app, so ask |
| Railway | `railway.json` or `railway.toml` | the dashboard | ask | the marker does not name the service, so ask |
| Cloudflare Workers | `wrangler.toml`, `wrangler.json` or `wrangler.jsonc` | `wrangler deployments list`, `wrangler versions list` | the route or `workers.dev` name in the config | environments come from `--env`. `wrangler whoami` checks sign-in |
| GitHub Actions only | a deploy workflow | `gh run list --workflow <file> --limit 1 --json headSha,status,conclusion` | ask | read the workflow to find the target |
| Kubernetes | manifests or a Helm chart | `kubectl rollout status deployment/<name>` | the ingress host, confirm | the image tag or a label shows the revision |

Commands that detect state can have side effects. In an unlinked folder, some platform commands prompt, or with a yes flag link the folder to a project as a side effect. Use the safe sign-in check first, such as `vercel whoami`, `netlify status` or `wrangler whoami`, and read local link files before running anything that might create one.

## 4. Ask what detection cannot tell

Ask only for what is still missing. Defaults apply in a headless run.

1. How do deploys start? Automatically on push to the default branch, a workflow, a script or CLI command, by hand, nothing deployed yet, or never (a library or CLI). Default, what the deploy workflow shows, or unknown.
2. What is the production URL? Default, none, and checks are skipped with that reason.
3. How can you tell a deploy succeeded? An HTTP health URL, a status command, the workflow status, or only that the page loads. Default, the workflow status if there is one, plus the URL.
4. Any command to run before the merge, such as a build, or after the merge before checking? Default, none.
5. Merge method. Offer only what `gh repo view --json squashMergeAllowed,mergeCommitAllowed,rebaseMergeAllowed` reports as allowed. Default, squash when allowed.

If nothing is deployed yet, stop and write nothing. There is no URL and no trigger to record. Bringing the first production deploy up is its own task with the platform's own tools, and this setup is for checking deploys once one exists. If the project never deploys, record the platform, URL, trigger, status and health as none, and keep the project type.

## 5. Record it

Show the full proposed configuration and get a yes before writing. Write it where the project keeps agent notes, usually AGENTS.md or CLAUDE.md, replacing an existing deploy section or adding one at the end. If the request did not ask for files to change, put the block in the report instead. Never write a secret into it.

```markdown
## Deploy configuration
- Platform: fly
- Production URL: https://example.com
- Deploy workflow: .github/workflows/deploy.yml, on push to main
- Deploy status command: fly status --app example
- Merge method: squash
- Project type: web app
- Post-deploy health check: https://example.com/health

### Deploy hooks
- Pre-merge: none
- Deploy trigger: automatic on push to main
- Deploy status: fly status --app example
- Health check: https://example.com/health
```

Find the default branch for the trigger line with `gh repo view --json defaultBranchRef -q .defaultBranchRef.name`. The hooks block repeats the status and health values on purpose, so a reader of either list finds them. Running setup again replaces the section cleanly.

## 6. Check that the configuration works

```bash
curl -s -o /dev/null -w "%{http_code} %{time_total}s\n" --max-time 15 "$HEALTH_URL" || echo UNREACHABLE
out=$($STATUS_CMD 2>&1); rc=$?; printf '%s\n' "$out" | head -5; [ "$rc" -eq 0 ] || echo "STATUS_FAILED exit $rc"
```

`curl -f` turns an HTTP error into exit code 22, and an unreachable host gives exit code 7 with status `000`. Report failures, but do not block on them. A health URL can be down for a moment, behind a VPN, or simply wrong, and the configuration is still useful. If the platform CLI is missing, fall back to the URL, and say that a URL shows reachability, not which revision is live.

## 7. The first-run dry run

Before the first landing in a project, and again whenever the deploy configuration or deploy workflows change, validate the picture with read-only steps. Nothing merges or deploys in a dry run.

1. Detect as in step 2, and read any recorded configuration. Recorded values win over detection.
2. Test each read-only command. `gh auth status`, the platform status command, and the production URL with `curl`.
3. Look for staging in three places. The recorded configuration, workflow files that mention staging, and preview links in `gh pr checks <pr> --json name,state,bucket,link` whose names mention a platform or "preview". A check's details link is not always the preview itself.
4. Preview the readiness checks from [merge-readiness-gate.md](merge-readiness-gate.md) without running the tests, and say in plain words what will be checked before the merge.
5. Show the result and ask whether it matches how the project really deploys.

```
Deploy setup validation
Platform: fly (from fly.toml)     App: example     Production URL: https://example.com
gh auth status: pass
fly status: pass | not installed | fail
curl production URL: 200 | unreachable
Deploy workflow: .github/workflows/deploy.yml | none found
Staging URL: none found     Staging workflow: none found     Preview deploys: detected | not detected
What the landing will do:
1. Wait for every check on the PR head
2. Readiness checks, then an explicit yes
3. Merge with squash (merge queue: not detected)
4. Wait for deploy.yml on the merge commit
5. Check https://example.com/health and the home page
```

Validation failures are warnings, not blockers, except for a failed `gh auth status`, which stops landing. Explain each in plain words. A staging URL found here does not mean production waits for staging.

When the user confirms, remember a fingerprint of what you validated, so the next run can tell whether it changed. A hash of the recorded deploy section plus the deploy workflow files is enough.

```bash
{ sed -n '/^## Deploy configuration/,/^## [^#]/p' AGENTS.md CLAUDE.md 2>/dev/null; cat .github/workflows/*deploy* 2>/dev/null; } | sha256sum | cut -d' ' -f1
```

Keep the fingerprint in the report or in the deploy section itself. Even when it matches, refresh the facts about what the merge triggers before each merge, since the fingerprint proves nothing about a deploy succeeding.

## General deploy method

These rules hold on any platform. Platform setup beyond them, such as creating a site, linking an account or writing a platform blueprint, belongs to the platform's own docs.

### Preview first

- Deploy a preview unless the request names production. A preview gets its own URL and touches no users.
- Production only on an explicit ask. On a Git-connected platform, pushing or merging to the production branch is a production deploy, so treat it the same.
- Ask before you push to trigger a deploy. Stage files by name, never with `git add .`. See [commits-and-messages.md](commits-and-messages.md).
- Build locally first with the project's own build command, and confirm the output folder exists, before you upload anything.
- Return the deploy URL and its build status. Then check it, as [canary-and-rollback.md](canary-and-rollback.md) describes. Some platform guides say to hand over the link without checking it. We check, since a link nobody opened is an unverified claim. Preview URLs are often behind the platform's login, so a 401 or a sign-in page there is protection, not a failure.
- When a deploy command can return before the build finishes, for example with a no-wait flag, follow it with the platform's inspect or status command and report the final state.
- Give a deploy a message that names the change when the platform allows it.

### Build settings

- Use non-interactive, lockfile-exact installs, such as `npm ci`, `pnpm install --frozen-lockfile`, `yarn install --frozen-lockfile`, `bun install --frozen-lockfile`, `pip install -r requirements.txt` or `uv sync`. An interactive prompt hangs a build until it times out.
- Pick the package manager from the lockfile. `package-lock.json` means npm, `pnpm-lock.yaml` pnpm, `yarn.lock` Yarn, `bun.lockb` or `bun.lock` Bun, `uv.lock` uv, `poetry.lock` Poetry, `Pipfile.lock` pipenv.
- Take the runtime version from the project, such as `engines` in `package.json`, `.nvmrc`, `.python-version` or `requires-python`, and pin it on the platform.
- Know the build command and the publish folder. Common pairs are Vite with `dist`, Create React App with `build`, Next.js with `.next`, Astro with `dist`, SvelteKit with `build`.
- A single-page app needs a rewrite of unknown paths to `index.html`, or client routes return 404 on reload.
- In a monorepo, set the base directory of the deployed package, and use the platform's build filters so unrelated changes do not rebuild it.
- Use per-context settings where the platform has them, one build for production, one for previews, one for branch deploys, rather than branching inside one script.

### Running the server

- A web service must listen on the port the platform gives in `PORT`, on all interfaces, `0.0.0.0`, not `localhost`. Listening on localhost is the most common reason a container starts but never passes its health check.
- Run database migrations as a separate release or pre-deploy step, not inside the build. A build may run where the database is not reachable, and a migration must be safe for the old code still serving. See [../code-review/data-and-migrations.md](../code-review/data-and-migrations.md).

### Environment variables and secrets

- Keep a list of every variable the app reads, with fake values, in `.env.example`. Declare each one in the platform for every environment that needs it, production, preview and development. Values often differ between them.
- Never commit secrets. Set them in the platform's dashboard or CLI, or let the platform generate random ones where it can.
- Pass a token through the environment, never as a command-line flag, since flags show up in shell history and process lists. Feed a secret value to a CLI on standard input from a file or a prompt, not as an argument.
- Check that a secret is set by testing for it. Never print it, not even a prefix. To find a token, look for the variable name in the environment and in `.env` files without echoing the value.
- A secret the agent captures goes to a file only the owner can read, mode 600, or to the user's secret store, and stays out of version control and out of chat and logs. Confirm a new credential with one read-only API call, since a dashboard field can hold a masked placeholder.

### Health endpoint

Add a cheap endpoint that answers 200 when the service can serve, and report the build revision so a deploy check can prove which code is live.

```js
import { createServer } from 'node:http';

const version = process.env.GIT_SHA || 'unknown'; // set at build time
createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok', version }));
  }
  // ... the app
}).listen(Number(process.env.PORT) || 3000, '0.0.0.0');
```

Many platforms expose the commit at build or run time under their own variable name. Check the platform docs for the name. Keep the endpoint free of secrets and of slow dependency checks, or a database blip takes every instance out of rotation. Point the platform's health check path at it, since many default to `/`.

### When a deploy fails

Sort the failure first, then fix the first error only and redeploy. Repeated deploys with no change waste time.

| Class | Signs | First checks |
|---|---|---|
| Build | errors in the build log | the build command, missing dependencies in the manifest, build-time variables |
| Startup | the process exits at once or cannot bind | the start command and working folder, `0.0.0.0:$PORT`, runtime variables |
| Runtime or health | live but the health check fails or returns 5xx | the health path, the port the app really listens on, database reachability and migrations |

| Log signature | Likely cause |
|---|---|
| `KeyError`, `is not defined`, missing environment variable | a variable not set in this environment |
| `EADDRINUSE` | port binding |
| `Cannot find module`, `ModuleNotFoundError` | a dependency missing from the manifest |
| `ECONNREFUSED` | the database or another service is not reachable |
| health check timeout | no listener on the expected port, or a slow health endpoint |
| exit code 137, out of memory | memory limit. Reduce use or raise the limit |
| `Command failed`, build failed | a bad build command or dependency |

Reading logs is the start. The full method is in `root-cause`, starting at [../root-cause/environment-and-build.md](../root-cause/environment-and-build.md).

### Network limits

If a deploy fails with timeouts, DNS errors or reset connections inside a sandbox, the sandbox may block outbound calls. Ask the user for network access for the deploy command only, not for the read-only checks.

## Common mistakes

- Calling a workflow the deploy because its file name says deploy, without reading its triggers.
- Guessing a production URL from a repository name.
- Running a platform command that silently links or creates a project while "just checking".
- Echoing a token to see whether it is set.
- Binding to localhost in a container.
- Running migrations in the build step.

## Related

- [land-and-deploy.md](land-and-deploy.md) shares "deploy status". The landing flow that uses this setup.
- [merge-readiness-gate.md](merge-readiness-gate.md) shares "dry run". The checks previewed on the first run.
- [canary-and-rollback.md](canary-and-rollback.md) shares "health check". Checking a deploy after it goes out.
- [ci-pipelines.md](ci-pipelines.md) shares "environment variables". Secrets and environments in the pipeline.
- [observability.md](observability.md) shares "health endpoint". What else the service should report.
- [../code-review/data-and-migrations.md](../code-review/data-and-migrations.md) shares "migrations". Deploy order with schema changes.
- [../root-cause/environment-and-build.md](../root-cause/environment-and-build.md) shares "build". Debugging a build or start failure.
- [destructive-command-guardrails.md](destructive-command-guardrails.md) shares "production deploy". Why production needs a yes.

# Engineering retro data from git history

How to fix the time window, pick the right branch, pull the raw history and compute every metric a period retro reports.

Keywords: engineering retrospective, weekly retro, period review, what did we ship, git log, commit history, metrics, logical sloc, lines of code, test ratio, work sessions, commit types, hotspots, churn, shipping streak, time window, since, until, base branch, merged prs, reverts, 회고, 주간 회고, 엔지니어링 회고, 커밋 기록, 지표, 깃 로그, 코드 라인 수

Use this for a review of a stretch of work, such as "what did we ship this week" or a weekly retro. A session retro, which looks at one conversation, starts in `session-harvest.md` instead. How to read the numbers is in `git-retro-analysis.md`, and how to write them up is in `retro-report.md`.

## 1. Fix the window

1. Read the requested window. Accept a number with a unit, such as `24h`, `7d`, `14d`, `30d` or `2w`. A week unit is seven days each, so `2w` is 14 days. Also accept `compare` with an optional window (see `retro-history-compare.md`) and `global` with an optional window (see `retro-global.md`). The default is seven days.
2. When the request does not match any of those, show the accepted forms in three lines and stop. In a headless run, use seven days and say so in the report.
3. Take today from the date the session gives you, such as the date in the system context. The machine clock can be hours off in containers. If you cannot tell what today is, ask. In a headless run, use the machine date, say it was not confirmed, and rely on the freshness guard in step 2 below to catch a wrong date.
4. Align day and week windows to local midnight. Compute an absolute start date and pass it with an explicit time. For a seven day window on 2026-03-18 the start is 2026-03-11, written `--since="2026-03-11T00:00:00"`. Without the time part, git keeps the current time of day, so `--since=2026-03-11` run at 11pm starts at 11pm on that day. Verified with `git rev-parse --since=...` on git 2.55, where the two forms differ by the current time of day.
5. Hour windows do not align. Use `--since="24 hours ago"`.
6. Report every time in the reader's local time zone and never set `TZ` to force one. Know which git formats do what. `%ai` and `--date=format:` print each commit in the zone it was recorded in. `%at` (a Unix timestamp you convert yourself) and `--date=format-local:` print in the reader's zone. Verified by running the same log with and without `TZ=UTC`.
7. Both `--since` and `--until` include the boundary second. Verified on a commit whose timestamp equals the bound. So when two windows sit side by side, end the earlier one one second before the later one starts, or the boundary commit counts twice.
8. Reuse the same today for every file name and label in the run. Do not read the clock again halfway through.

## 2. Pick the ref and check it is fresh

1. Find the base branch.
   - On GitHub, try `gh pr view --json baseRefName -q .baseRefName`, then `gh repo view --json defaultBranchRef -q .defaultBranchRef.name`.
   - On GitLab, try `glab mr view -F json` and read `target_branch`, then `glab repo view -F json` and read `default_branch`.
   - Otherwise use git alone. `git symbolic-ref refs/remotes/origin/HEAD` and strip `refs/remotes/origin/`. If that fails, check `git rev-parse --verify origin/main`, then `origin/master`. If all fail, use `main`.
   - Tell the platform from `git remote get-url origin`. A URL with `github.com` is GitHub, one with `gitlab` is GitLab. Otherwise a working `gh auth status` or `glab auth status` covers self-hosted servers. With neither, use git alone.
   - Print the base branch you picked.
2. Refresh it with `git fetch origin <base> --quiet`. Remember whether the fetch worked. With no remote it fails harmlessly.
3. Analyze `origin/<base>`, not the local branch, which may be behind. When the remote branch is missing, use the local one and name the ref you analyzed in the report.
4. Run the freshness guard. Look up the newest commit on the analyzed ref with `git log -1 <ref> --format=%ad --date=format-local:%Y-%m-%d`.
   - If there is no remote, HEAD is detached, or the fetch failed, carry on but write "offline run, window not checked for freshness" into the report.
   - If the fetch worked and the newest commit is older than today minus the window length, stop. Either today is wrong in this session or the remote branch is far behind. Say both possibilities, ask the user to confirm the date or fetch by hand, and rerun.
   - Otherwise note that the newest commit falls inside the window and go on.
5. If the window has no commits, say so and suggest a longer window.

## 3. Pull the raw history

Take the current user from `git config user.name` and `git config user.email`. That person is "you" in the report. Every other author is a teammate. These commands are independent, so run them together.

```bash
REF=origin/main            # the analyzed ref from step 2
SINCE="2026-03-11T00:00:00"

# commits with hash, author, email, local-zone time, subject, and a change summary
git log $REF --since="$SINCE" --format="%H|%aN|%ae|%ai|%s" --shortstat

# per-file added and deleted lines per commit, for test share and per-author totals
git log $REF --since="$SINCE" --format="COMMIT:%H|%aN" --numstat

# timestamps for sessions, the hour histogram and streaks
git log $REF --since="$SINCE" --format="%at|%aN|%s" | sort -n

# the most changed files
git log $REF --since="$SINCE" --format="" --name-only | grep -v '^$' | sort | uniq -c | sort -rn | head -10

# pull and merge request numbers named in subjects (#123 on GitHub, !123 on GitLab)
git log $REF --since="$SINCE" --format="%s" | grep -oE '[#!][0-9]+' | sort -u

# files per author
git log $REF --since="$SINCE" --format="AUTHOR:%aN" --name-only

# commits per author, merges left out
git shortlog $REF --since="$SINCE" -sn --no-merges

# test files in the repo, and test files changed in the window
git ls-files | grep -cE '(\.test\.|\.spec\.|_test\.|_spec\.)'
git log $REF --since="$SINCE" --format="" --name-only | grep -E '\.(test|spec)\.' | sort -u | wc -l
```

Always pass a ref to `git shortlog`. Without one it reads commits from standard input when that is not a terminal, which in an agent shell means it prints nothing.

## 4. The metrics

Write "unavailable" with the reason for anything you could not compute. Never write zero for missing data and never invent a value.

| Metric | How to get it | Notes |
|---|---|---|
| Commits | Commits on the analyzed ref in the window | Name the ref in the label, it is not always `main` |
| Merge commits | `git log --merges` in the window | Treat each merge as a pull request boundary |
| Contributors | Distinct authors | Map duplicate names of one person with a `.mailmap` file |
| Insertions, deletions, net | Sum of `--numstat` | Raw lines are context, never impact |
| Logical lines added | Added lines that are not blank and not comment-only | The main code volume number. See the script below |
| Test lines and test share | Added lines in test paths divided by all added lines | Test paths are `test/`, `tests/`, `spec/`, `__tests__/` and names with `.test.`, `.spec.`, `_test.` or `_spec.` |
| Weighted commits | Each commit counts once per file it touched, capped at 20 | Keeps one giant commit from looking like twenty small ones |
| Active days | Distinct local dates with a commit | |
| Sessions | A gap over 45 minutes between commits starts a new session | Deep is 50 minutes or more, medium 20 to 50, micro under 20. A single-commit session lasts zero minutes and is micro |
| Active minutes, average session, lines per session hour | From the sessions | Round lines per hour to the nearest 50 |
| Commit type mix and fix share | Conventional commit prefix, such as `feat`, `fix`, `refactor`, `test`, `chore`, `docs` | Subjects with no prefix count as other |
| Size buckets | Added plus deleted lines per commit | Small under 100, medium 100 to 500, large 500 to 1500, extra large 1500 and up |
| Hour histogram and peak hour | Local hour of each commit | Only hours with commits |
| Focus score | Share of file changes inside the single busiest top-level folder | One older variant counted commits instead of file changes. File changes is kept here because one commit that touches many folders would otherwise count fully for one of them |
| Biggest commit | Highest added plus deleted lines | The candidate for ship of the week |
| Hotspots | Ten most changed files | |
| Per-author rollup | Commits, insertions, deletions, test share, top three folders, type mix, peak hour, biggest commit | |
| Co-authors | `git log --format='%(trailers:key=Co-authored-by,valueonly,separator=%x3B)'` | The key match ignores case. Credit human co-authors beside the main author. Count commits with an AI co-author, such as `noreply@anthropic.com`, as AI-assisted commits, never as a team member |
| Weekly buckets | Seven-day buckets back from the newest commit, newest first | Only for windows of 14 days or more |
| Pull requests referenced | Numbers from subjects | These are mentions, not verified merges |
| Pull requests merged | From the hosting service, see below | |
| Features shipped | From the changelog and merged titles, see below | |
| Test health | Test files in the repo, test files changed in the window, commits that add a regression test | Counts files, not test cases |
| Version range | First and last value of the version file in the window, when the repo tracks one | `git log -p -- VERSION` or the version field of `package.json` |
| Team and personal streak | Consecutive days with a commit, over the full history | See the streak rule below |
| Reverts and follow-ups | See "Changes worth a second look" below | |

### Merged pull requests

On GitHub run `gh pr list --state merged --base <base> --search "merged:>=<start-date>" --limit 1000 --json number,title,mergedAt`, then keep only entries whose `mergedAt` falls inside the window, upper bound included when comparing two windows. If the result hits the limit, page through the API or mark the count partial. On GitLab use `glab mr list --merged --target-branch <base>` and filter by merge date. With no hosting data, show the referenced numbers under the label "pull requests referenced" and store the merged count as null. These commands were not run here because neither CLI is installed on the test machine. Check the flags with `--help` before relying on them.

### Features shipped

1. Read what the changelog gained in the window with `git log <ref> --since="<since>" -p -- CHANGELOG.md`, adding `--until` for a prior window.
2. Combine the new user-visible capabilities with the titles of verified merged pull requests.
3. Merge entries that describe the same capability. Leave out fixes, chores and anything later reverted.
4. Keep a short list of feature names, each with its commit or pull request, next to the count. With neither source, write unavailable.

Lead the report with features shipped, then commits and logical lines. Raw line counts come last as context.

### Streak rule

Count consecutive local days with at least one commit, over the full history, anchored at the newest commit date rather than at today. Then compare the anchor with today. If the anchor is today or yesterday, the streak is live. If it is older, the streak is broken, so report zero and name the last day anything shipped. A personal streak is the same count over `git log --author="<name>"`.

### Changes worth a second look

Keep two signals apart and never merge them into a defect rate.

1. Explicit reverts. Commits whose body says `This reverts commit <hash>`, which is what `git revert` writes. Find them with `git log <ref> -E --grep='^This reverts commit [0-9a-f]{7,40}'` and confirm the reverted hash is on the analyzed ref with `git merge-base --is-ancestor <hash> <ref>`. Verified on a scratch repo.
2. Follow-ups within 48 hours. Production commits (test files left out) whose files another commit touched again within 48 hours. Judge only settled commits, those older than 48 hours before the start of today, because a recent commit has not had its chance to be followed up. Report them as clues worth a glance. Planned multi-step work and shared registries land here too.
3. When the history or the 48 hour span is incomplete, write unavailable with the reason, never zero.
4. Never estimate token use or cost from git history.

## 5. Scripts

These ran on Node 24 with git 2.55 on Windows against a real repository. Adjust the test path pattern to the repo.

Most metrics in one pass:

```js
// node metrics.mjs <ref> <since YYYY-MM-DD> [until YYYY-MM-DD]
import { execFileSync } from 'node:child_process';
const [ref = 'HEAD', since, until] = process.argv.slice(2);
const args = ['log', ref, '--no-merges', `--since=${since}T00:00:00`, '--format=@@%H|%aN|%at|%s', '--numstat'];
if (until) args.push(`--until=${until}T23:59:59`);
const out = execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28 });
const isTest = (p) => /(^|\/)(tests?|spec|__tests__)\//.test(p) || /(\.|_)(test|spec)\.[^/]+$/.test(p);
const commits = [];
for (const block of out.split('@@').slice(1)) {
  const [head, ...rest] = block.trim().split('\n');
  const [hash, author, at, ...s] = head.split('|');
  const c = { hash, author, at: +at * 1000, subject: s.join('|'), ins: 0, del: 0, tins: 0, files: [] };
  for (const line of rest) {
    const m = line.match(/^(\d+|-)\t(\d+|-)\t(.+)$/);
    if (!m) continue;
    const a = m[1] === '-' ? 0 : +m[1], d = m[2] === '-' ? 0 : +m[2];
    c.ins += a; c.del += d; c.files.push(m[3]);
    if (isTest(m[3])) c.tins += a;
  }
  commits.push(c);
}
const sum = (f) => commits.reduce((n, c) => n + f(c), 0);
const count = (keys) => keys.reduce((m, k) => (m[k] = (m[k] || 0) + 1, m), {});
const ins = sum((c) => c.ins), tins = sum((c) => c.tins);
const type = (s) => (s.match(/^(\w+)(\(.+?\))?!?:/) || [, 'other'])[1];
const size = (n) => n < 100 ? 'small' : n < 500 ? 'medium' : n < 1500 ? 'large' : 'xl';
const day = (t) => new Date(t).toLocaleDateString('sv-SE'); // local YYYY-MM-DD
const sessions = []; // per author, a gap over 45 minutes starts a new session
for (const a of new Set(commits.map((c) => c.author))) {
  const ts = commits.filter((c) => c.author === a).map((c) => c.at).sort((x, y) => x - y);
  let start = ts[0], last = ts[0];
  for (const t of ts.slice(1)) {
    if (t - last > 45 * 60e3) { sessions.push((last - start) / 60e3); start = t; }
    last = t;
  }
  if (ts.length) sessions.push((last - start) / 60e3);
}
const files = commits.flatMap((c) => c.files);
const top = Object.entries(count(files.map((f) => f.split('/')[0]))).sort((a, b) => b[1] - a[1])[0];
console.log({
  commits: commits.length, contributors: count(commits.map((c) => c.author)),
  insertions: ins, deletions: sum((c) => c.del), testShare: ins ? +(tins / ins).toFixed(2) : null,
  types: count(commits.map((c) => type(c.subject))), sizes: count(commits.map((c) => size(c.ins + c.del))),
  hours: count(commits.map((c) => new Date(c.at).getHours())),
  activeDays: new Set(commits.map((c) => day(c.at))).size,
  sessions: sessions.length, deep: sessions.filter((m) => m >= 50).length,
  medium: sessions.filter((m) => m >= 20 && m < 50).length, micro: sessions.filter((m) => m < 20).length,
  focus: top && { folder: top[0], pct: Math.round((100 * top[1]) / files.length) },
  hotspots: Object.entries(count(files)).sort((a, b) => b[1] - a[1]).slice(0, 10),
  biggest: commits.map((c) => [c.ins + c.del, c.hash.slice(0, 7), c.subject]).sort((a, b) => b[0] - a[0])[0],
});
```

Sessions are counted per author here, since two people committing in the same hour are not one session. For a solo repo it makes no difference.

Logical lines added. The comment pattern covers common line comment styles only, so treat the number as close, not exact.

```js
// node sloc.mjs <ref> <since YYYY-MM-DD>
import { execFileSync } from 'node:child_process';
const [ref, since] = process.argv.slice(2);
const diff = execFileSync('git', ['log', ref, '--no-merges', `--since=${since}T00:00:00`,
  '--format=', '-p', '--unified=0'], { encoding: 'utf8', maxBuffer: 1 << 30 });
const comment = /^\s*(\/\/|#|\/\*|\*|--|<!--|;)/;
let logical = 0;
for (const line of diff.split('\n')) {
  if (!line.startsWith('+') || line.startsWith('+++')) continue;
  const body = line.slice(1);
  if (body.trim() && !comment.test(body)) logical++;
}
console.log('logical lines added', logical);
```

Streak anchored at the newest commit:

```js
// node streak.mjs <ref> [author]
import { execFileSync } from 'node:child_process';
const [ref, author] = process.argv.slice(2);
const args = ['log', ref, '--format=%at'];
if (author) args.push(`--author=${author}`);
const day = (t) => new Date(t).toLocaleDateString('sv-SE');
const days = new Set(execFileSync('git', args, { encoding: 'utf8' }).trim().split('\n')
  .filter(Boolean).map((s) => day(+s * 1000)));
const anchor = [...days].sort().pop();
let n = 0;
for (let d = new Date(anchor + 'T12:00:00'); days.has(day(d)); d.setDate(d.getDate() - 1)) n++;
console.log({ anchor, streak: n }); // live only if anchor is today or yesterday
```

Follow-ups within 48 hours:

```js
// node followups.mjs <ref> <since YYYY-MM-DD> <today YYYY-MM-DD>
import { execFileSync } from 'node:child_process';
const [ref, since, today] = process.argv.slice(2);
const out = execFileSync('git', ['log', ref, '--no-merges', `--since=${since}T00:00:00`,
  '--format=@@%h|%at', '--name-only'], { encoding: 'utf8', maxBuffer: 1 << 28 });
const isTest = (p) => /(^|\/)(tests?|spec|__tests__)\//.test(p) || /(\.|_)(test|spec)\.[^/]+$/.test(p);
const commits = out.split('@@').slice(1).map((b) => {
  const [head, ...files] = b.trim().split('\n');
  const [hash, at] = head.split('|');
  return { hash, at: +at * 1000, files: files.filter((f) => f && !isTest(f)) };
}).sort((a, b) => a.at - b.at);
const H48 = 48 * 3600e3, cutoff = new Date(today + 'T00:00:00').getTime() - H48;
let settled = 0, touched = 0; const byFile = {};
for (const c of commits) {
  if (!c.files.length || c.at > cutoff) continue; // too recent to judge
  settled++;
  const later = commits.filter((d) => d.at > c.at && d.at - c.at <= H48);
  const hit = c.files.filter((f) => later.some((d) => d.files.includes(f)));
  if (hit.length) { touched++; for (const f of hit) byFile[f] = (byFile[f] || 0) + 1; }
}
console.log(`${touched}/${settled} settled commits touched again within 48h (clues only)`);
console.log(Object.entries(byFile).sort((a, b) => b[1] - a[1]).slice(0, 5));
```

## Related

- [git-retro-analysis.md](git-retro-analysis.md), shares engineering retrospective and hotspots. Reads the numbers this file computes.
- [retro-report.md](retro-report.md), shares weekly retro. Turns the numbers into the written report.
- [retro-history-compare.md](retro-history-compare.md), shares time window. Saves the numbers and compares windows.
- [retro-global.md](retro-global.md), shares git log and shipping streak. Runs the same pull across many repos.
- [../data-analysis.md](../data-analysis.md), shares metrics. General rules for counting and reporting data honestly.
- [../data-analysis/descriptive-stats-and-trends.md](../data-analysis/descriptive-stats-and-trends.md), shares metrics and trends. Describing a metric without misleading.

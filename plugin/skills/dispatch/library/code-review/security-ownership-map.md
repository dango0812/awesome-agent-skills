# Security ownership map

How to find from git history who really maintains the security-sensitive code, where the bus factor is one, which sensitive files nobody has touched in a long time, and how that compares with `CODEOWNERS`.

Keywords: security ownership, code ownership, bus factor, truck factor, orphaned code, stale code, hidden owner, codeowners, maintainers, git history, git log, git shortlog, co-change, change coupling, jaccard, sensitive code, hotspots, 코드 소유권, 버스 팩터, 방치된 코드, 유지보수자, 깃 히스토리, 보안 민감 코드, 동시 변경, 코드오너

Use it when someone asks who owns the auth or crypto code, whether sensitive code is orphaned, whether `CODEOWNERS` matches reality, or as part of a security audit or threat model. It is not for an ordinary list of maintainers. The method uses plain `git log` and `awk` in Git Bash or any Unix-like shell, plus one short Python script for clusters. Every command here was run on a real repository and on small synthetic inputs while this file was written.

## What it answers

- Which sensitive files have a bus factor of one, meaning one person did most of the work and nobody else knows it.
- Which sensitive files are orphaned, meaning a low bus factor and no change in a long time, or a main author who has left.
- Who holds an outsized share of a sensitive area, such as one person behind most of the auth code. Those are the hidden owners.
- Which files move together, which shows where a change to one sensitive file should trigger a look at another.
- Whether `CODEOWNERS` names the people who actually maintain each sensitive path.

## Step 1. Set the scope and the rules

Defaults, to state in the report:

- Window. The last 12 months (`--since="12 months ago"`). Widen it for a slow project, narrow it with `--since` and `--until` when the log is huge.
- Identity. The author, not the committer, keyed by lower-case email. Use `%cE` and `%cI` instead for committer attribution, for example when patches arrive through maintainers.
- Merge commits excluded (`--no-merges`). They repeat changes already counted.
- Bots excluded. Drop authors matching `bot|dependabot|renovate|github-actions`.
- A touch is one commit that changed the file. One commit touching ten files gives ten file touches but counts once per file.

Identity merging matters. The same person often commits under several names or emails. `%aE` and `%aN` apply the repo's `.mailmap`, so add a `.mailmap` entry rather than merging by hand. Check one with `git check-mailmap "Name <email>"`. Check the raw identities first.

```bash
git shortlog -sne --no-merges HEAD
```

Sensitivity rules. Decide which paths count as sensitive. A default path pattern that catches the usual suspects:

```bash
git ls-files | grep -iE '(^|/)(auth|authn|authz|login|session|crypto|secrets?|keys?|tokens?|oauth|saml|jwt|permissions?|rbac|acl|passwords?|billing|payments?)([._/-]|$)|\.(pem|key|p12|pfx|jks)$'
```

The separator group at the end stops `keys` from matching `keywords.ts` or `auth` from matching `author.ts`. Read the list it prints. Expect a few false hits, such as a doc page with `session` in its name, and add project-specific paths the pattern misses, such as the middleware folder or the module that checks permissions. When the rules get long, keep them as a small table of pattern, tag and weight, such as `**/auth/**,auth,1.0`, and give weights below 1 to paths that are only partly sensitive.

## Step 2. Touches per person per file

```bash
git log --since="12 months ago" --no-merges --format='@%aE' --name-only -- . \
  | awk '/^@/{a=tolower(substr($0,2));next} NF{t[$0" "a]++} END{for(k in t)print t[k], k}' \
  | sort -k2,2 -k1,1nr
```

Each line is touches, file, author. Add `':(exclude)vendor/**'` style pathspecs after `-- .` to drop vendored or generated code. File names with spaces break the space-separated output, so check for them with `git ls-files | grep ' '` first.

### Recency weighting

Old work fades from memory. To weight recent touches more, give each touch a weight of one half raised to its age divided by a half-life, 180 days by default.

```bash
git log --no-merges --format='@%aE %at' --name-only -- . \
  | awk -v NOW="$(date +%s)" -v HALF=180 '
      /^@/ { split(substr($0,2),h," "); a=tolower(h[1]); age=(NOW-h[2])/86400; w=exp(log(0.5)*age/HALF); next }
      NF   { s[$0" "a]+=w }
      END  { for (k in s) printf "%.2f %s\n", s[k], k }' \
  | sort -nr
```

Use the weighted numbers when the question is who could fix this today, and the raw counts when the question is who wrote it.

## Step 3. Bus factor, last touch and top owner for sensitive files

Bus factor here means the smallest number of people whose touches add up to more than half of a file's touches in the window. A file where one person made most commits has a bus factor of one. This is one common definition. Others use a different share or weight by lines changed. Say which one you used.

Save this as `filestats.awk` outside the plugin, for example in a scratch folder.

```awk
# Input: git log --no-merges --format='@%aE %aI' --name-only (newest first).
# Output per sensitive file: tag, bus factor, touches, last touch, top author and share.
function tagof(path,   f) {
  f = tolower(path)
  if (f ~ /(^|\/)(auth|authn|authz|login|session|oauth|saml|jwt|password)s?([._\/-]|$)/) return "auth"
  if (f ~ /(^|\/)(crypto|keys?|secrets?|certs?)([._\/-]|$)|\.(pem|key|p12|pfx|jks)$/) return "crypto"
  if (f ~ /(^|\/)(billing|payments?|checkout)([._\/-]|$)/) return "payments"
  return ""
}
/^@/ { split(substr($0, 2), h, " "); a = tolower(h[1]); d = h[2]; next }
NF {
  t = tagof($0); if (t == "") next
  tag[$0] = t; n[$0]++; c[$0 SUBSEP a]++
  if (!($0 in last)) last[$0] = d
}
END {
  for (k in c) { split(k, p, SUBSEP); list[p[1]] = list[p[1]] " " c[k] SUBSEP p[2] }
  for (f in n) {
    m = split(substr(list[f], 2), e, " ")
    for (i = 1; i <= m; i++) { split(e[i], q, SUBSEP); v[i] = q[1] + 0; who[i] = q[2] }
    for (i = 2; i <= m; i++) { x = v[i]; y = who[i]; j = i - 1
      while (j > 0 && v[j] < x) { v[j + 1] = v[j]; who[j + 1] = who[j]; j-- }
      v[j + 1] = x; who[j + 1] = y }
    s = 0; bf = 0
    for (i = 1; i <= m; i++) { s += v[i]; bf++; if (s * 2 > n[f]) break }
    printf "%s bf=%d touches=%d last=%s top=%s share=%d%% %s\n", tag[f], bf, n[f], substr(last[f], 1, 10), who[1], 100 * v[1] / n[f], f
  }
}
```

Run it over the whole history, so the last-touch date is real even for files untouched in the window.

```bash
git log --no-merges --format='@%aE %aI' --name-only -- . | awk -f filestats.awk | sort
```

Edit the patterns in `tagof` to match your sensitivity rules. To also get bus factor inside the window, run it again with `--since`.

## Step 4. Orphaned sensitive code

A sensitive file is orphaned when its bus factor is one or two and either it has not changed in a long time (default, no touch in 12 months) or its top author has stopped committing (default, no commit anywhere in the repo for 6 months).

Find when each person last committed anywhere:

```bash
git log --no-merges --format='%aE %aI' | awk '!seen[tolower($1)]++ {print tolower($1), substr($2,1,10)}'
```

Join that with the `top=` column of Step 3 by eye or with a short script. Orphaned sensitive code goes first in the report, since a vulnerability there has nobody who can judge a fix quickly.

## Step 5. Hidden owners

For each sensitive tag, compute each person's share of all touches under that tag. Someone holding a large share, 50 percent or more by default, of an area such as auth is a hidden owner if `CODEOWNERS` or the team docs do not name them.

```bash
git log --since="12 months ago" --no-merges --format='@%aE' --name-only -- . \
  | awk '
      /^@/ { a = tolower(substr($0, 2)); next }
      NF {
        f = tolower($0)
        if (f ~ /(^|\/)(auth|authn|authz|login|session|oauth|saml|jwt|password)s?([._\/-]|$)/) t = "auth"
        else if (f ~ /(^|\/)(crypto|keys?|secrets?|certs?)([._\/-]|$)|\.(pem|key|p12|pfx|jks)$/) t = "crypto"
        else next
        total[t]++; by[t SUBSEP a]++
      }
      END { for (k in by) { split(k, p, SUBSEP); printf "%s %s %d%% (%d of %d)\n", p[1], p[2], 100*by[k]/total[p[1]], by[k], total[p[1]] } }' \
  | sort -k1,1 -k3,3nr
```

To rank people by how much sensitive code they touch overall, sum the same counts per person instead of per tag.

## Step 6. Files that change together

Two files that keep changing in the same commits are coupled, whatever the folder layout says. The Jaccard score of two files is the number of commits that touched both divided by the number that touched either. Very large commits (renames, formatting sweeps, dependency bumps) link everything to everything, so skip commits touching more than 30 files by default. Skip glue files too, such as lockfiles, `.github/` and editor config, so clusters reflect code that moves together.

Save as `cochange.awk`.

```awk
# Input: git log --format='@%H' --name-only. Skips commits touching more than MAX files.
function flush(   i, j) {
  if (k > 0 && k <= MAX) {
    for (i = 1; i <= k; i++) { c[f[i]]++; for (j = i + 1; j <= k; j++) pair[(f[i] < f[j]) ? f[i] SUBSEP f[j] : f[j] SUBSEP f[i]]++ }
  }
  k = 0
}
/^@/ { flush(); next }
NF   { f[++k] = $0 }
END  { flush(); for (p in pair) { split(p, q, SUBSEP); u = c[q[1]] + c[q[2]] - pair[p]; printf "%.3f %d %s %s\n", pair[p] / u, pair[p], q[1], q[2] } }
```

```bash
git log --since="12 months ago" --no-merges --format='@%H' --name-only -- . \
    ':(exclude)package-lock.json' ':(exclude)pnpm-lock.yaml' ':(exclude)yarn.lock' ':(exclude).github/**' \
  | awk -v MAX=30 -f cochange.awk | awk '$2 >= 3' | sort -nr > cochange.txt
grep 'src/auth/session.ts' cochange.txt | head -20
```

Output columns are Jaccard, shared commits, file A, file B. Requiring at least 3 shared commits drops pairs that met once by chance. A Jaccard of 0.05 or more is a weak hint and 0.3 or more a strong link. Use the neighbors of a sensitive file to find code that a security fix should also check, and to spot ownership drift, where a sensitive file's closest neighbors are maintained by different people than the file itself.

### Clusters

To group files into clusters, link every pair above a threshold and take connected components. Save as `clusters.py` and run `python clusters.py cochange.txt 0.3 3`.

```python
import sys
path, threshold, minimum = sys.argv[1], float(sys.argv[2]), int(sys.argv[3])
parent = {}
def find(x):
    parent.setdefault(x, x)
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
for line in open(path, encoding="utf-8"):
    j, shared, a, b = line.split(maxsplit=3)
    if float(j) >= threshold and int(shared) >= minimum:
        parent[find(a)] = find(b.strip())
groups = {}
for f in list(parent):
    groups.setdefault(find(f), []).append(f)
for i, files in enumerate(sorted(groups.values(), key=len, reverse=True), 1):
    print(f"cluster {i} ({len(files)} files): " + ", ".join(sorted(files)))
```

Connected components are crude. A popular file can chain unrelated groups together, so raise the threshold if one cluster swallows everything. For finer clusters, a modularity-based community detection such as the one in the `networkx` library does better (not run here). The maintainers of a cluster are the top authors across its files, found by running Step 2 limited to those paths.

### Maintainers over time

Who maintained an area month by month shows hand-offs and drift.

```bash
git log --no-merges --since=2025-01-01 --format='%ad %aE' --date=format:%Y-%m -- src/auth/ \
  | sort | uniq -c | sort -k2,2 -k1,1nr
```

For quarters, print `%aI` and bucket the month into a quarter, for example with `awk '{print substr($2,1,4) "-Q" int((substr($2,6,2)+2)/3)}'`. Use a minimum share, such as 10 percent of the period's touches, to list only steady maintainers.

## Step 7. Time zones

Each commit's author date carries the author's UTC offset. The most common offset per person hints at where they work, which matters when a sensitive area's owners all sit in one time zone and an incident starts at their night.

```bash
git log --no-merges --format='%aE %ad' --date=format:%z | awk '{print tolower($1), $2}' | sort | uniq -c | sort -k2,2 -k1,1nr
```

Offsets follow the committer's machine clock, so treat them as a hint.

## Step 8. Compare with `CODEOWNERS`

1. Find the file. GitHub reads `.github/CODEOWNERS`, then `CODEOWNERS` at the root, then `docs/CODEOWNERS`. GitLab has its own locations and syntax, so check its docs.
2. For each sensitive path, find the rule that applies. In GitHub's format the last matching line wins.
3. Compare the named owners with the top authors and hidden owners from Steps 3 and 5. Owners are listed as handles or teams while git gives emails, so map them by hand or from the team's directory.
4. Report the drift. Sensitive paths with no rule, rules naming people who have not touched the area in the window, and active hidden owners who are not named.

## Step 9. Report

Write the findings in this shape, adding fields as needed. Never include anything beyond names, emails and paths already in the history.

```json
{
  "scope": { "repo": "name", "window": "12 months", "identity": "author", "bus_factor_rule": "people covering more than half of touches" },
  "orphaned_sensitive_code": [
    { "path": "crypto/tls/handshake.rs", "tag": "crypto", "last_touch": "2023-03-12", "bus_factor": 1, "top_author_last_seen": "2023-04-01" }
  ],
  "bus_factor_hotspots": [
    { "path": "src/auth/session.ts", "tag": "auth", "bus_factor": 1, "touches": 41, "top_share": "88%" }
  ],
  "hidden_owners": [
    { "person": "alice@example.com", "controls": "63% of auth touches", "in_codeowners": false }
  ],
  "codeowners_drift": [
    { "path": "src/payments/", "rule_owners": ["@payments-team"], "active_authors": ["bob@example.com"] }
  ],
  "coupled_sensitive_files": [
    { "path": "src/auth/session.ts", "neighbors": ["src/middleware/csrf.ts (0.42)"] }
  ]
}
```

`bus_factor_hotspots` lists sensitive files with a low bus factor. `orphaned_sensitive_code` is the stale subset of those. Follow it with a few lines of plain advice. Pair a second reviewer on each bus-factor-one sensitive path, add missing `CODEOWNERS` rules, and schedule a review of orphaned code before it is changed next.

To explore the graph visually, the per-file, per-person and per-pair tables export cleanly as CSV for a graph database or a graph tool such as Gephi, with people and files as nodes and touches and co-changes as weighted edges.

## Cautions

- Commit counts measure activity, not understanding. A reviewer who approved every auth change may know it best and never appear as an author.
- Squash merges credit one author for a whole branch. Co-authored-by trailers are not counted by `%aE`. Mention both if the project uses them.
- Renames split a file's history. `git log --follow` works for one file at a time only.
- Ownership data names people. Share it with the people who asked, and frame it as risk in the code, not as blame.

## Related

- [security-review.md](security-review.md) shares "security audit". Ownership as one input to an audit.
- [threat-modeling.md](threat-modeling.md) shares "sensitive code". The risky paths to check ownership of.
- [independent-reviewers.md](independent-reviewers.md) shares "reviewer". Who should review a change to sensitive code.
- [review-procedure.md](review-procedure.md) shares "git history". Reading history during a review.
- [../root-cause/bisecting.md](../root-cause/bisecting.md) shares "git log". Other ways to mine history.

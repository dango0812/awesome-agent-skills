# Guardrails for destructive commands

Which commands can destroy work or reach other people, how to handle them by hand, and how to install hooks that warn, ask or block before an agent runs them.

Keywords: destructive command, safety mode, be careful, guardrails, force push, reset --hard, git clean, rm -rf, drop table, freeze edits, edit boundary, pretooluse hook, permission deny, block dangerous git, 위험한 명령, 파괴적 명령, 강제 푸시, 삭제 방지, 안전 모드, 편집 범위 제한, 가드레일

## When to open this

- Before you run anything on the lists below.
- Someone asks for safety mode, to be careful, to block risky git commands, or to keep edits inside one folder.
- You are setting up an agent to run unattended and want hard limits.

## The rule

A command that cannot be undone, or that reaches other people or costs money, needs a clear yes first. Name the exact command, list what it will destroy or touch, offer the safer route, and wait. In a headless run, do not run it. Report it as the remaining step for a person.

## What counts as destructive

Check each command in a chain on its own, including the parts after `&&`, `;`, `|`, `sudo`, `xargs`, and inside `bash -c`, `sh -c`, `pwsh -c` or `cmd /c`.

### Ask first

| Family | Examples |
|---|---|
| Recursive delete of anything but scratch | `rm -rf /var/data`, `rm -r src` |
| Deletes outside the working folder | `rm -f ~/notes.txt`, `find . -delete`, `find -exec rm`, `rsync --delete`, `shred`, `unlink` |
| Force push or remote branch delete | `git push -f`, `git push origin +main`, `git push --force-with-lease`, `git push origin --delete feat`, `git push origin :feat` |
| Discarding local work | `git reset --hard`, `git checkout -f`, `git checkout -- <paths>`, `git restore <paths>`, `git clean -f` when there is work to lose, `git stash drop`, `git stash clear`, `git branch -D`, `git worktree remove --force` |
| History rewrites | `git rebase` of pushed commits, `git filter-branch`, `git filter-repo`, BFG, `git reflog expire --expire=now`, `git gc --prune=now` |
| Database | `DROP TABLE`, `DROP DATABASE`, `TRUNCATE`, `DELETE FROM` with no `WHERE`, `prisma migrate reset`, `dropdb`, `FLUSHALL`, `FLUSHDB` |
| Cloud and clusters | `terraform destroy`, `terraform apply` that destroys, `aws ... delete`, `gcloud ... delete`, `az ... delete` (not dry runs), `kubectl delete`, `helm uninstall` |
| Containers | `docker rm -f`, `docker system prune`, `docker volume rm` |
| Reaching people or money | a production deploy, publishing a package, sending email or messages, paid API calls at volume |

### Never run, even with a yes in the same breath

Treat these as hard stops. Explain why and let the person run them themselves if they really mean it.

- A recursive delete of `/`, `~`, a system folder, or a personal folder such as `~/.ssh`.
- A force push to `main`, `master` or the default branch. A lease-protected push to your own feature branch is not in this tier.
- Wiping a disk, such as `dd of=/dev/sda`, `mkfs`, `Format-Volume`, `Clear-Disk`.

### Windows shells

PowerShell and cmd have their own spellings of the same families. Matching ignores case, and PowerShell accepts parameter prefixes, so `-r` and `-fo` mean `-Recurse` and `-Force`.

| Family | Examples |
|---|---|
| Recursive or forced delete | `Remove-Item -Recurse -Force`, and its aliases `rm`, `ri`, `del`, `erase`, `rd`, `rmdir` with `-Recurse` or `-Force`, as in `gci \| ri -r -fo` |
| cmd deletes | `rd /s /q C:\proj`, `rmdir /s`, `del /s`, `erase /s` |
| Disk and content | `Format-Volume`, `Clear-Disk`, `Clear-Content`, `[IO.Directory]::Delete`, `[IO.File]::Delete` |
| Code you cannot inspect | `-EncodedCommand`, `Invoke-Expression` (`iex`), `irm <url> \| iex`, `Start-Process` of a shell, `& $cmd` built at runtime |

A command built at runtime cannot be checked by reading it. Treat it as destructive unless you can see what it runs.

### Scratch is safe

A recursive delete does not need a yes when every target is scratch.

- Temp folders, such as `/tmp/`, `/var/tmp/`, `$env:TEMP`, or a path made by `mktemp`.
- Caches, such as `~/.cache`, `~/.npm`, `~/.cargo/registry`.
- Build output and installs, such as `node_modules`, `dist`, `build`, `.next`, `.venv`, `target`, `__pycache__`.

A path containing `..` is never scratch, since it can climb out. A relative path counts as scratch only when you know the current folder is scratch.

## Safer routes to offer

| Instead of | Offer |
|---|---|
| `git reset --hard` | `git stash`, or a new branch at the current commit first, then reset |
| amending or rebasing pushed commits | a new commit, or `git revert` |
| `git push --force` | `git push --force-with-lease` on your own branch only, after a fetch |
| `git clean -fdx` | `git clean -ndx` first, which lists what would go |
| `rm -rf <dir>` | move it to a dated backup folder, or delete only named build output |
| `DELETE FROM t` | a `SELECT COUNT(*)` with the same `WHERE` first, inside a transaction you can roll back |
| `terraform destroy` | `terraform plan -destroy` first, and target one resource |
| a production deploy | a preview or staging deploy, then a flag-guarded release. See [land-and-deploy.md](land-and-deploy.md) |

## Guardrails an agent can install

Claude Code runs `PreToolUse` hooks before each tool call. A hook reads the call as JSON on standard input. It can let the call through, block it, or ask the person. The behavior below follows the Claude Code hooks documentation. The scripts were run here with sample input, not inside a live session.

- Exit code 0 with no output lets the call run.
- Exit code 2 blocks the call, and the text on standard error is shown to the agent as the reason.
- Exit code 0 with JSON on standard output can decide more precisely. The decision must sit under `hookSpecificOutput`. A top-level `permissionDecision` is ignored.
  ```json
  {"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "deny", "permissionDecisionReason": "Edits are limited to src/"}}
  ```
  `permissionDecision` takes `allow`, `deny` or `ask`. Use `ask` to warn and let the person choose, and `deny` for the hard stops.

Ask the person where to install, the project (`.claude/settings.json`, shared with the team) or every project (`~/.claude/settings.json`). In a headless run, default to the project and say so. Merge into an existing `hooks.PreToolUse` array. Never overwrite other settings.

### Blocking risky git commands

A Node hook runs the same on Windows, macOS and Linux, so it avoids depending on Git Bash.

```js
// .claude/hooks/block-dangerous-git.mjs
let raw = '';
for await (const chunk of process.stdin) raw += chunk;
let command = '';
try { command = JSON.parse(raw).tool_input?.command ?? ''; }
catch { console.error('Blocked: the hook could not read the tool call.'); process.exit(2); }

const rules = [
  [/\bgit\s+push\b.*(\s-f\b|--force\b|\s\+\S)/, 'force push'],
  [/\bgit\s+reset\s+--hard\b/, 'hard reset'],
  [/\bgit\s+clean\s+-\w*f/, 'git clean -f'],
  [/\bgit\s+branch\s+-D\b/, 'branch -D'],
  [/\bgit\s+(checkout|restore)\s+(--\s+)?\.(\s|$)/, 'discarding all changes'],
  [/\bgit\s+push\b[^\n]*\s--delete\b|\bgit\s+push\s+\S+\s+:\S/, 'remote branch delete'],
];
for (const [re, what] of rules) {
  if (re.test(command)) {
    console.error(`Blocked (${what}): ask the user to run this command themselves.`);
    process.exit(2);
  }
}
process.exit(0);
```

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          { "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR/.claude/hooks/block-dangerous-git.mjs\"" }
        ]
      }
    ]
  }
}
```

This version lets a plain `git push` through and blocks the force variants. When the agent should never push at all, add `[/\bgit\s+push\b/, 'push']` to the rules. Ask the person which they want, and default to blocking every push for an unattended agent that was not asked to push. Test the hook before trusting it.

```bash
echo '{"tool_input":{"command":"git push -f origin feat"}}' | node .claude/hooks/block-dangerous-git.mjs; echo $?
```

It should print the blocked message and exit with 2. A safe command such as `git status` should exit with 0. The hook above fails closed. Input it cannot parse is blocked.

On Windows, add a second matcher for the `PowerShell` tool if the agent uses it, with rules for the PowerShell spellings in the table above.

### Keeping edits inside one folder

A freeze limits file edits to one folder for the session. It is useful when debugging, so a fix in `src/payments/` cannot spill into unrelated code.

```js
// .claude/hooks/freeze-boundary.mjs, for the Edit, Write and NotebookEdit tools
import { resolve, sep } from 'node:path';
const BOUNDARY = resolve(process.env.FREEZE_DIR ?? 'src') + sep;
let raw = '';
for await (const chunk of process.stdin) raw += chunk;
const deny = (reason) => {
  console.log(JSON.stringify({ hookSpecificOutput: {
    hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } }));
  process.exit(0);
};
let input;
try { input = JSON.parse(raw).tool_input ?? {}; } catch { deny('Hook could not read the tool call.'); }
const target = input.file_path ?? input.notebook_path;
if (!target) process.exit(0);
const full = resolve(target);
if (!(full + sep).startsWith(BOUNDARY)) deny(`Edits are limited to ${BOUNDARY}`);
process.exit(0);
```

How a good boundary check behaves.

- It compares with a trailing separator, so `src` does not match `src-old`. Checked here.
- It resolves `..` and relative paths before comparing, so `src/../b.ts` is caught. Checked here. A stricter version also resolves symlinks with `fs.realpathSync` and compares case-insensitively on Windows.
- It fails closed. A payload it cannot parse is denied. A tool call with no file path, such as a search, is allowed.
- It names the boundary and how to lift it in the deny reason.
- To lift the freeze, remove the hook entry or clear the boundary setting. Ending the session does not clear a boundary stored in a file.

A freeze stops accidental edits through the edit tools only. A shell command such as `sed -i` or `Set-Content` can still write anywhere. It is a guard against mistakes, not a security boundary.

### Full safety mode

Safety mode combines both. The destructive command hook on the shell tools, and the edit boundary on the edit tools. Ask which folder to limit edits to. In a headless run, use the folder the task names and say so.

### Hard limits through permission rules

Hooks match strings, so a command assembled at runtime can slip past them. For a hard stop, add deny rules to the permission settings, which the harness parses itself. For example, in `.claude/settings.json`.

```json
{
  "permissions": {
    "deny": ["Bash(git push --force *)", "Bash(git reset --hard *)", "PowerShell(Remove-Item *)"]
  }
}
```

The exact rule syntax depends on the Claude Code version. Check its permissions documentation before relying on a pattern (not verified here). You can add project-specific warn rules the same way the hook does, but config should only add rules. It should never be able to switch off the baseline list.

## Common mistakes

- Running a destructive command because it seemed implied. Commit, push and deploy only when asked.
- Checking only the first command of a chain.
- Treating `--force-with-lease` as harmless on a shared branch. It still rewrites what others pulled.
- Assuming a relative delete is safe without knowing the current folder.
- Believing an edit boundary stops the shell. It does not.
- Installing a guard hook and never testing that it blocks.

## Related

- [branching-and-worktrees.md](branching-and-worktrees.md) shares "branch -D". Cleaning up branches and worktrees safely.
- [commits-and-messages.md](commits-and-messages.md) shares "reset". Revert and new commits instead of rewriting history.
- [pre-commit-hooks.md](pre-commit-hooks.md) shares "hooks". Git hooks, which run at commit time rather than before a tool call.
- [land-and-deploy.md](land-and-deploy.md) shares "deploy". The gated path to production.
- [../code-review/data-and-migrations.md](../code-review/data-and-migrations.md) shares "drop table". Reviewing migrations that destroy data.
- [../split-work/worktree-isolation.md](../split-work/worktree-isolation.md) shares "worktree". Isolating parallel agents so one cannot wreck another's work.

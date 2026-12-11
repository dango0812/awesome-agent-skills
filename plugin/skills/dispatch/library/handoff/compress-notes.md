# Compress an instruction or notes file

How to shorten a prose file that loads into every session, such as an instruction file, a preferences file or a todo list, without losing any fact, rule or reason.

Keywords: compress, compression, shorten instructions, CLAUDE.md, AGENTS.md, memory file, notes file, todo list, token savings, input tokens, keep verbatim, nocompress, backup original, structure check, 압축, 지침 파일 줄이기, 메모 파일, 토큰 절감, 원본 백업, 그대로 유지, 요약, 문서 축약

## When it pays

An instruction file loads at the start of every session. A file of 1,000 tokens costs 1,000 input tokens each time, or 100,000 over a hundred sessions. Shortening it saves that on every run. A one-off document read once rarely repays the risk.

Compressing trades readability for size, and every pass risks dropping a reason or a limit. Keep a readable original that people edit, and treat the short version as a build product.

## Which files

- Only prose files. Markdown, plain text, reStructuredText, LaTeX and Typst files, and prose files with no extension.
- Never code or config. Source files, JSON, YAML, TOML, env files, lock files, CSS, HTML, XML, SQL, shell scripts.
- In a mixed file, compress only the prose. If you are not sure whether something is code, leave it.
- Skip a file whose first line says it was generated. The generator will overwrite your edit.
- Skip a saved original (for example `*.original.md`) and any file that is already compressed.
- Work only on a file the user named by path. If they paste text instead, ask for the file or offer to save the text to a file first. Never write your own commentary about the request into the output. A line such as "the user pasted text, not a path" saved into an instruction file is exactly the failure to avoid.
- Very large files are a warning sign. Split them or ask first. (One tool rejects files over 500 KB before sending anything.)

## Keep exactly

- Fenced code blocks and indented code. Do not remove comments, change spacing, reorder lines, shorten commands or simplify anything inside them. Treat them as read-only, compress only the text around them, and do not merge sections across them.
- Inline code in backticks.
- URLs and links.
- File paths, commands, environment variables.
- Technical terms, library and API names, proper nouns.
- Dates, versions and every number with its unit.
- Every not, never, only and except.
- Headings, with their exact text. Compress the body below them.
- Bullet nesting, list numbering and table structure. Table cell text may be shortened, the rows and columns stay.
- Front matter at the top of the file.
- Regions the author marked to keep as written. A marker pair on their own lines, such as `<!-- nocompress -->` and `<!-- /nocompress -->`, is a common convention. Keep everything between them byte for byte. If the closing marker is missing, stop before touching the file. Note that a marked region still gets read by whatever does the compressing, so it is no place for secrets.
- HTML comments that start a line.

## Cut

- Filler words. Just, really, basically, actually, simply, essentially, generally.
- Pleasantries. Sure, certainly, of course, happy to, I would recommend.
- Hedges. It might be worth, you could consider, it would be good to.
- Wordy phrases. "In order to" becomes "to". "Make sure to" and "remember to" become the bare verb. "The reason is because" becomes "because".
- Connective padding such as however, furthermore, additionally, when the order of sentences already carries the link.
- Articles, where the sentence stays clear without them.
- "You should" before an action. State the action.

## Shorten

- Short words for long ones. "Big" for "extensive", "fix" for "implement a solution for", "use" for "utilize".
- Fragments are fine. "Run tests before commit" for "You should always run the tests before committing".
- Merge bullets that say the same thing in different words.
- Keep one example where several show the same pattern.

## Watch the reasons

Compression drops "why" first. A rule without its reason gets misapplied at the edges, because the reader cannot tell when the rule stops applying. Check every because, so that and unless by hand after each pass.

## Example

Checked when this was written. Token counts use the o200k_base encoding of tiktoken 0.14.

```markdown
## Testing

You should always make sure to run the full test suite with `npm test` before you push
any changes to the main branch. This is really important because it helps us catch
regressions early, and it basically prevents broken builds from reaching the staging
server at https://staging.example.com.

## Style

In order to keep the code consistent, it would be good to use named exports everywhere.
However, the files under `src/legacy/` still use default exports, and you should not
change them unless the task specifically asks for it, because the old build script in
`scripts/build-legacy.sh` depends on them.
```

```markdown
## Testing

Run `npm test` before every push to main. Catches regressions early, keeps broken builds
off staging at https://staging.example.com.

## Style

Use named exports. Exception: `src/legacy/` keeps default exports; change only if task
asks, because `scripts/build-legacy.sh` depends on them.
```

The whole sample file (with a code block left untouched) went from 145 to 86 tokens, about 41 percent less. Both reasons survived. One published set of five fixtures saved 22 to 49 percent per file, 33 percent overall, which is the range to expect on prose-heavy files. Files that are mostly code save little. Measure your own file before and after instead of claiming a number.

## Procedure

1. Confirm the file is prose, named by path, not generated, not already compressed, and free of secrets. See [compress-security.md](compress-security.md).
2. Save the original first, outside any folder the agent loads on its own. A copy next to the live file gets loaded too and doubles the cost. A per-user data folder works, keyed by the file's full parent path so two projects' files with the same name never share a backup.
3. If a backup already exists, stop. Compressing again would capture the short text as the new original. To change the file later, restore the original, move the old backup aside (do not delete it), edit the original, then compress again.
4. If more than one session might compress the same file, take a lock on it first and wait or stop when someone holds it.
5. Compress with the rules above.
6. Check structure mechanically (below).
7. If a check fails, fix only the broken spots. Do not compress the whole file again. Check again. After two fix attempts, keep the original untouched and report what failed.
8. Check meaning. A fresh reader with no other context answers the same questions from both versions. What are the decisions, the numbers, the limits, and the reason for each rule? Any answer that differs is a defect. Fix that spot.
9. Write the short version to the original path only after both checks pass.
10. Report the path, the backup's path, the size before and after, and anything you left as written and why.

## Structure check

A small script compares the original and the short version. It fails when a heading, a code block, an inline code span, a URL, a number or a table row changed, and prints the bullet counts so you can confirm any drop came from merged duplicates. Checked when this was written with Node 24. It is a structure check only. It does not prove that the meaning survived.

```js
// node check-compressed.mjs original.md compressed.md
import { readFileSync } from 'node:fs';
const [a, b] = process.argv.slice(2).map((p) => readFileSync(p, 'utf8').replace(/\r/g, ''));
const fence = /^```[\s\S]*?^```$/gm;
const set = (arr) => [...new Set(arr ?? [])].sort();
const parts = (t) => {
  const prose = t.replace(fence, '');
  return {
    headings: t.match(/^#{1,6} .*$/gm) ?? [],
    fences: t.match(fence) ?? [],
    inline: set(prose.match(/`[^`\n]+`/g)),
    urls: set(t.match(/https?:\/\/[^\s)>\]]+/g)),
    numbers: set(prose.replace(/`[^`\n]+`/g, '').match(/\b\d[\d.,:%]*\b/g)),
    tableRows: (t.match(/^\|.*\|$/gm) ?? []).length,
  };
};
const x = parts(a), y = parts(b);
let bad = 0;
for (const k of Object.keys(x)) {
  if (JSON.stringify(x[k]) !== JSON.stringify(y[k])) {
    bad++;
    console.log('changed ' + k + ': ' + JSON.stringify(x[k]) + ' vs ' + JSON.stringify(y[k]));
  }
}
const bullets = (t) => (t.match(/^\s*([-*+]|\d+\.) /gm) ?? []).length;
console.log('bullets ' + bullets(a) + ' then ' + bullets(b) + ' (a drop is fine only where duplicates were merged)');
console.log(bad ? bad + ' check(s) failed' : 'structure kept');
process.exitCode = bad ? 1 : 0;
```

In a test, changing `npm test` to `npm t` in the short version made it fail with "changed inline" and exit code 1.

## Common mistakes

- Passing the structure check and calling it done. Meaning is a separate check.
- Leaving the backup next to the live file, where it loads every session.
- Compressing the compressed file again after an edit.
- Turning a negation into a positive by dropping "not".
- Inventing abbreviations or arrows to save space. The reader has to decode them, and arrows are ambiguous.

## Related

- [compress-security.md](compress-security.md) secrets, data leaves the machine. Safety checks before sending a file to be compressed.
- [terse-registers.md](terse-registers.md) terse output. The same cuts applied to replies instead of files.
- [context-loading.md](context-loading.md) rules file, CLAUDE.md. What a good instruction file holds.
- [save-note.md](save-note.md) notes. A handoff note is short by design, so it rarely needs compressing.
- [../retro.md](../retro.md) instruction file, prune. Pruning stale lines beats compressing them.
- [../plain-writing.md](../plain-writing.md) concise writing. Cutting filler while keeping every fact.
- [../plain-writing/terse-and-compressed.md](../plain-writing/terse-and-compressed.md) compress, memory file. The writing side of compressing an instruction file.
- [../retro/skill-editing-and-diet.md](../retro/skill-editing-and-diet.md) trim, bloat. Slimming a skill while proving agents do no worse.

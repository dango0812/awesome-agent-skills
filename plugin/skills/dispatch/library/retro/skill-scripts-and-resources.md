# Skill scripts and resources

When to bundle scripts, reference files and assets with a skill, and how to write them so an agent can run them safely and cheaply.

Keywords: skill scripts, bundled script, utility script, references folder, assets folder, helper script, validator, error handling, magic numbers, dependencies, MCP tool names, execute vs read, stdout JSON, cleanup trap, forward slashes, 스킬 스크립트, 번들 리소스, 참고 문서, 에셋, 검증 스크립트, 의존성

## Which folder for what

| Folder | Holds | Loaded into context? | Add it when |
|---|---|---|---|
| `scripts/` | code the agent runs, such as Python, Bash or JavaScript | no, only the output is | the same code gets rewritten on each use, or a step must give the same result every time |
| `references/` | docs the agent reads, such as schemas, API docs, policies, detailed guides | yes, when a step points there | the agent keeps rediscovering the same facts |
| `assets/` | files used in the output, such as templates, boilerplate projects, fonts, icons, sample documents | no, they are copied or edited | the output needs the same starting files each time |

## Find the resources from real examples

Take three or four concrete requests the skill should handle and, for each, imagine doing it from scratch.

- Rotating a PDF means writing the same rotation code each time. Bundle `scripts/rotate_pdf.py`.
- Building a small web app means the same boilerplate each time. Bundle `assets/app-template/`.
- Answering questions on a data warehouse means looking up the table schemas each time. Bundle `references/schema.md`.

Also read the transcripts of test runs. If every run wrote its own `build_chart.py` or `create_docx.py`, that is a strong sign the skill should ship that script once and tell the agent to use it. See [skill-eval-loop.md](skill-eval-loop.md).

Some resources need the user, such as brand assets, a house template or internal docs. Ask for them early. Headless, list what is missing in the report and leave a clear placeholder.

## Why ship a script at all

Even when the agent could write the code, a tested script is better.

- More reliable than code generated fresh each time.
- Cheaper, because the code never enters the context, only its output.
- Faster, with no generation step.
- Consistent across uses.

Prefer a script for any check that has one right answer, such as `validate_form.py`, instead of asking the agent to write validation code.

## Say whether to run it or read it

Make the intent explicit for each script.

- Run it, which is the usual case. "Run `analyze_form.py` to extract the fields."
- Read it, for complex logic the agent must understand or adapt. "See `analyze_form.py` for the extraction algorithm."

The agent may still read a script to patch it for an odd environment. That is fine.

Invoke bundled scripts through their interpreter in the instructions, such as `python scripts/tool.py`, `bash scripts/tool.sh` or `node scripts/tool.js`. Some packagers drop the executable bit, and a bare `scripts/tool.sh` then fails with a permission error.

Document each script in the skill with its command and its output shape.

````markdown
## Scripts

analyze_form.py lists the form fields.

```bash
python scripts/analyze_form.py input.pdf > fields.json
```

Output:

```json
{ "customer_name": {"type": "text", "x": 100, "y": 200} }
```

validate_boxes.py checks for overlapping boxes and prints OK or the conflicts.
````

## Solve, do not punt

A script should handle the errors it can foresee instead of crashing and leaving the agent to guess.

```python
def read_config(path):
    """Return the config text, or an empty config if the file is missing."""
    try:
        with open(path, encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        # A first run has no config yet; start empty instead of failing.
        print(f"{path} not found, using an empty config")
        return ""
    except PermissionError:
        print(f"cannot read {path}, using an empty config")
        return ""
```

Compare with `return open(path).read()`, which fails on the first missing file and hands the problem to the agent.

## Justify every constant

A number with no reason is a guess the agent cannot check. Write the reason beside it.

```python
# Most requests finish within 30 seconds; slow links need the margin.
REQUEST_TIMEOUT = 30
# Most transient failures clear by the second retry.
MAX_RETRIES = 3
```

`TIMEOUT = 47` with no comment teaches nothing. If you do not know the right value, the agent will not either.

## Make error messages do the work

A checker the agent will act on should say exactly what is wrong and what is valid. "Field signature_date not found. Available fields: customer_name, order_total, signature_date_signed" lets the agent fix it in one step. "Invalid input" does not.

The same applies to tools you own. Before adding prose to a skill to explain how a tool behaves, ask whether a clearer error, a better flag or a test in the tool would fix it for every caller. See [skill-editing-and-diet.md](skill-editing-and-diet.md).

## Output conventions for shell helpers

One catalog's conventions for Bash helpers, sensible as defaults.

- A `#!/bin/bash` first line and `set -e`, so a failing step stops the script.
- Status messages to stderr, such as `echo "checking" >&2`.
- Machine readable results, usually JSON, to stdout, so the agent can parse them.
- A `trap` that removes temporary files on exit.
- Paths given relative to the repository or the skill root.

```bash
#!/bin/bash
set -e
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
echo "counting files" >&2
count=$(find "${1:-.}" -type f | wc -l)
printf '{"files": %d}\n' "$count"
```

The snippet above ran in Git Bash on Windows on 2026-12-08 and printed a JSON object with the file count.

## Dependencies

- Never assume a package is installed. Name it and how to install it, such as "Install with `pip install pypdf`", then show its use.
- Know where the skill will run. Some hosts let code install packages from npm and PyPI. Others run with no network and no installs at all. Check the host's documentation and list what the skill needs in the instructions or in the `compatibility` field.
- Test every script by running it before you ship the skill. With many similar scripts, test a representative sample.

## Tool names from servers

If the skill uses tools from a Model Context Protocol server, give the fully qualified name, server and tool together, in the form the host uses, for example `BigQuery:bigquery_schema`. A bare tool name can fail to resolve when several servers are connected.

## Let the agent look

When an input can be rendered as an image, such as a form page or a chart, a step that converts it to images lets the agent read layout and field positions visually. Ship the conversion script, since the agent should not have to write it.

## References and assets in practice

- A large reference costs nothing until it is read, so bundle complete docs, full schemas and long example sets there rather than trimming them into the body.
- Give each reference a name that says what is inside, and a contents list when it passes about 100 lines.
- Templates in `assets/` are copied or modified, never pasted into the context.
- Delete any placeholder files left from a scaffold that the skill does not need.

## Test the file paths

Run the skill on real requests and watch which files the agent opens. If it cannot find a reference, the pointer in the body is too weak. If it reads the same reference every time, that content probably belongs in the body. If it never opens a bundled file, the file is either unneeded or badly signposted.

## Related

- [skill-anatomy.md](skill-anatomy.md), folder layout. The overall shape of a skill.
- [skill-body-patterns.md](skill-body-patterns.md), feedback loop, plan validate execute. The workflows these scripts serve.
- [skill-eval-loop.md](skill-eval-loop.md), transcripts, repeated helper. Spotting scripts every run rewrote.
- [skill-editing-and-diet.md](skill-editing-and-diet.md), fix it below the skill. Improving the tool instead of the prose.
- [../lean-code.md](../lean-code.md), small scripts. Keeping helper code minimal.
- [../verify-work.md](../verify-work.md), run it, evidence. Proving a script works before shipping.
- [fix-levels.md](fix-levels.md), tool change. Fixing a tool or its errors before adding prose.

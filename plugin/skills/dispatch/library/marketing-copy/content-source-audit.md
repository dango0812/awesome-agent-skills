# Source audit before publishing

Check a finished draft link by link, so every claim placed next to a citation is actually supported by that source, with a quoted verdict per claim and a fix list the author can apply directly.

Keywords: source audit, fact check, citation check, verify links, claim verification, supported partial contradicted, not found, unreachable, pre-publish review, sourced claims, 출처 검증, 팩트체크, 인용 확인, 발행 전 검수, 근거 확인, 링크 검증

## Scope

Only this one job. Typos, style, structure and tone belong to [copy-editing.md](copy-editing.md), and mixing them in hides the failure that matters most, a claim the source never made. Researching from scratch belongs to `research` ([../research/source-evaluation.md](../research/source-evaluation.md)).

Ask only what the draft cannot answer. The draft, the publishing target (blog, newsletter, docs, long social post, which sets how strict to be), and the scope (every link, or only links the author flags). If links cannot be opened from this environment, say so first and plan to mark them unreachable. Headless, run a full audit.

## Modes

- Full audit (default). Extract, fetch, compare, report.
- Risk first. Only links carrying checkable facts (versions, prices, licenses, platform support, feature lists), with the skipped ones listed.
- Single link. One verdict and its quote, no report.

## Steps

1. Extract every link with its link text and its paragraph. List the checkable claims per paragraph and mark subjective ones as opinion. Read one paragraph up when context is thin, but never pin the whole article on one link.
2. Fetch every source. Never decide from a search snippet or memory, since projects and pages change. For a code repository, read the raw README, and for licenses, platforms or anything the README omits, the relevant file or repository metadata. For a web page, use a reader and then a plain fetch. Retry once with another tool, and on failure mark it unreachable with the status code or timeout. Never give a verdict on an unreachable source.
3. Compare claim by claim. Every verdict needs a quoted passage.

| Verdict | Meaning |
|---|---|
| Supported | The source explicitly backs every key part |
| Partial | It backs only part, or the wording is too vague to confirm |
| Contradicted | It explicitly says something incompatible |
| Not found | The fact is absent. Absence is not denial |
| Unreachable | Fetch failed after a retry |
| Opinion | Subjective, not audited |

4. Write the report and give a summary table in the reply.

### Borderline cases

- One claim, several links. Use the strongest source's verdict and name the weaker links in the fix list.
- A claim that combines facts. Backed for one part only is partial, not supported.
- A fact that moved (prices, versions, licenses). Quote the page as fetched with the date, never compare with memory.
- A source that summarizes another. Fetch the original for specific claims, a summary is partial evidence at best.
- Vendor marketing as a source. It proves what the vendor says, not what is true. Say which the draft needs.

Watch for numeric claims beside a link, a README cited for a license or platform claim, two links in one paragraph supporting different claims, a comparison table citing one source for several vendors, and a quote that cannot be found in its source.

## Worked verdicts (fictional tool)

- "The tool is MIT licensed." The repository license file says MIT. Supported, quote the line.
- "Runs on Windows, macOS and Linux." The source lists Windows and macOS. Partial, name only the listed platforms.
- "Requires Python 3.12 or newer." The source says 3.10 or newer. Contradicted, quote both.
- "Supports 40 languages." No language section exists. Not found, replace with a sourced number or drop it. This is the most common defect, not wrong, simply unsourced.
- The link returns 403 twice. Unreachable, report the status, no judgment.
- "The fastest tool in its class." Opinion, skipped and noted as unsourced.

## Report

```markdown
# Source audit: [draft title]
## Summary
N links, M claims: supported a, partial b, contradicted c, not found d, unreachable e, opinion f
| # | Claim | Source | Verdict | Evidence |
## Details
### 1. [claim]
- Draft: "[sentence]"
- Source: [url] (fetched [date])
- Evidence: "[quoted passage]"
- Verdict: [verdict]
- Action: keep, soften to "[new wording]", replace the source, or drop the claim
## Fix list
1. [one line per change]
## Not audited
- [opinion claims, unreachable sources]
```

Quality bar. Every supported and contradicted verdict has a quote, the smallest passage that proves it. Every not found names what was searched for. Every unreachable names the failure. Opinion claims are listed as skipped, never silently removed. One verdict per claim. Time-sensitive facts carry the fetch date. Never invent a quote. The fix list can be applied without rereading the audit, and the audit never edits the draft itself.

## Related

- [content-production.md](content-production.md), pre-publish gates, where the audit fits before publishing.
- [competitors-comparison-pages.md](competitors-comparison-pages.md), comparison table, claims about competitors that need sources.
- [../verify-work.md](../verify-work.md), verify work, checking a finished deliverable more broadly.

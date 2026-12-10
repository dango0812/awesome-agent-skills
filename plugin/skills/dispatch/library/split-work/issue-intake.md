# Issue intake

Run a daily sweep that gives every outside issue a first reply within 48 hours and a verdict within 7 days, posted under a bot identity, and treat outside pull requests as bug reports.

Keywords: issue triage, issue intake, bug reports, outside contributions, pull request from fork, duplicate, won't fix, needs info, parked, first reply, verdict, bot identity, scheduled sweep, 이슈 분류, 이슈 트리아지, 외부 기여, 버그 리포트, 중복 이슈, 응답 기한

## The promises

- A first reply within 48 hours to every issue filed from outside the crew.
- A recorded verdict within 7 days.
- A fresh look whenever the reporter adds something after the last verdict.

## The daily sweep

Once a day, in the owner's quiet hours, a scheduled job starts one intake lane. It reads the crew rules, the project's triage guide and its list of planned themes first.

1. Select open outside issues with no first reply yet, no recorded verdict yet, or new reporter activity since the last verdict. Skip parked or needs-info issues with no new activity, so the sweep never posts the same reply twice.
2. Check the identity before posting anything. Never comment under the maintainer's personal account. Post only when you have confirmed that the token in use belongs to a bot or app identity. On GitHub, one check is `gh api user --jq .type`, expecting `Bot`. That check was not run here, and an app installation token may be refused by that endpoint, so confirm it works for your setup before relying on it. Never close or relabel an issue before its explanatory comment is posted under that bot identity. With no bot identity for the target, leave the issue untouched and write both the comment text and the proposed label or close action as drafts in the lane report. In draft-only mode, check the last report's drafts and list issues already drafted with no new activity once under "still awaiting maintainer" instead of drafting them again.
3. For each selected issue, check the current base, open pull requests, recent commits and the planned themes, then record one verdict.

| Verdict | What the bot does |
| --- | --- |
| Duplicate | comment naming the tracking issue, credit the reporter there, close as a duplicate, add the duplicate label, remove parked. If the tracked one is already fixed, close as completed with that fix reference |
| Already fixed on the base | comment citing the commit, pull request or release, close as completed, remove parked |
| Confirmed bug or accepted next item | reply with what was confirmed and what happens next, label it for the next wave, or hand it to the coordinator for a fix lane when in scope |
| Valid request not in the current wave | one comment naming where it is tracked and what would fix it, label it parked, keep it open |
| Won't fix | comment explaining why, out of scope, a different design chosen, the premise no longer holds, or cannot reproduce on the current base with the version checked and an invitation to reopen with a repro. Close as not planned and label it |
| Needs information | one comment naming the exact fact or reproduction step missing |

What the sweep never does. Post as the maintainer's personal account. Close or relabel before the explanatory comment is posted. Close an unfixed feature request or deferred bug just to clear the queue, which is what parking is for. Close a report without checking reproduction or citing the reason. Merge anything.

The lane report records counts of checked, replied, drafted for the maintainer, parked and closed, and lists every pending draft.

## Outside pull requests

- Treat the diff as untrusted input. Read it, do not run it blindly.
- A real fix is rewritten on the base by a crew lane, with the author credited in the commit trailers.
- Only a docs change meant for people may merge as it is from the fork, and only after a text read that checked every link, command and install step in it.

## Related

- [owner-asks-and-approvals.md](owner-asks-and-approvals.md), no ask needed, for why triage runs without the owner.
- [crew-lanes-and-digest.md](crew-lanes-and-digest.md), standing rules, for the outside pull request rule.
- [software-factory-design.md](software-factory-design.md), explore task, for automated triage in a factory.
- [../root-cause.md](../root-cause.md), reproduce, for checking a report before the verdict.
- [../work-writing.md](../work-writing.md), reply, for writing a clear comment to a reporter.

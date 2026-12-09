# Sharing a live resource between agents

Let another agent use something live on this machine, such as a browser session, without letting it break other agents' work, overreach its scope or leak a secret.

Keywords: shared browser, pair agent, remote agent, resource sharing, access token, setup key, scope, least privilege, revoke, tunnel, prompt injection, rate limit, one-way door, credentials, 브라우저 공유, 원격 에이전트, 접근 권한, 토큰, 최소 권한, 권한 회수, 프롬프트 인젝션

## The practice

When two agents share one live resource, a browser, a database, a dev server, apply the same rules as for parallel writers. Each gets its own slice, the narrowest access that does the job, and a way to take it back.

1. Ask which agent and where it runs. Same machine or another one decides how access is handed over.
2. Same machine. Write the access details straight into that agent's own config location. No copy and paste, no network exposure.
3. Another machine. Hand over a one-time setup key that expires within minutes and can be used once. The other agent trades it for a session token with a fixed lifetime, such as a day. A leaked setup key is dead before anyone can abuse it.
4. Give each agent its own slice. In a browser, each agent creates and drives its own tab and cannot touch tabs it did not create. An agent that hits "not your tab" should open its own.
5. Grant the least scope. Read only, or read and write without script execution, cookies or storage, for an agent that will read untrusted web pages. A trusted agent can still be prompt-injected by a page it reads, and a narrow scope caps the damage. Browser-wide control such as stop, restart or disconnect goes only to agents you fully trust.
6. Exposure beyond this machine is off by default. A tunnel from the internet to a local resource is opened only after the owner opts in once per machine, and even then only through an allowlist of commands and a scoped token. Remote agents should not be able to read local files, choose paths on this disk or run arbitrary scripts.
7. Narrowing takes effect at once. Re-issuing access to the same named agent with a narrower scope revokes the old session and releases what it held. Issuing access under a new name creates a second agent and leaves the first untouched. Broadening or refreshing may keep the working session.
8. Revoke and prove it. Remove every token and pending key for an agent, then list the agents again to show it is gone. Stopping the service that holds tokens in memory drops all of them at once.
9. Verify the connection. After handing over access, check the resource's status for the new agent before telling the user it works.

## Secrets never pass through the chat

A token pasted into the conversation lands in the transcript and anywhere the transcript syncs. The user runs the login or token command in their own terminal, and you only check the result, for example with a status or config check command. If a user pastes a token anyway, tell them to rotate it now and log in again in their own terminal with the new one.

## One-way doors

Relaunching a live service can destroy state that cannot be recovered, such as open tabs, cookies and logged-in sessions. Check whether it is running first. If it is, ask before relaunching, recommend keeping it, and pass the force or restart option only after an explicit yes. Never treat a vague reply as consent to a destructive step.

## When the instructions block matters

If the hand-over produces a block of instructions the user must paste into the other agent, show the entire block exactly as printed, inside a code block, from its first divider line to its last. Do not summarize it. Tell the user how long the key inside it stays valid.

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| not owned by your agent | it touched another agent's slice | open its own slice first |
| domain not allowed | the token is limited to certain sites | re-issue to the same name with a broader site list |
| rate limit exceeded | too many requests a second | wait for the time in the `Retry-After` header and slow down |
| token expired | the session lifetime passed | issue a new setup key |
| cannot reach the server | the tunnel or the local service is down | check the status, restart the tunnel or the service |

## Related

- [worktree-isolation.md](worktree-isolation.md), isolation, for giving each writer its own slice of the repository.
- [crew-lanes-and-digest.md](crew-lanes-and-digest.md), hands, for routing access to the owner's session through the coordinator.
- [owner-asks-and-approvals.md](owner-asks-and-approvals.md), one-way door, for asking before something cannot be undone.
- [../ship-it.md](../ship-it.md), stop and ask, for irreversible actions in general.
- [../ui-quality.md](../ui-quality.md), browser, for driving a browser to check a page.

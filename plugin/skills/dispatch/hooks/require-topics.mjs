// Holds the agent to steps 1 and 3 of dispatch: the topic files for the kind of work are opened, and the panel has run
// as subagents, before the work changes files. The topic check also runs when the work ends. Runs before Edit, Write, MultiEdit and NotebookEdit, and when the agent stops. It reads the session
// transcript from the last request on. A change to a UI file needs a ui-quality topic, a change to other code needs a
// topic from a code card, and any other change or the end of a request that used tools needs at least one topic.
// When that is missing it stops the action once for that kind and says why. A second try of the same kind goes
// through, so the agent is never stuck, and a reply that used no tools is never stopped. Any failure lets the action
// through.

import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const MARK = 'dispatch topic gate';
// Paths may use either slash. In the JSON of a Windows path each backslash comes doubled.
const TOPIC = /library[/\\]+([a-z-]+)[/\\]+([a-z0-9-]+)[.]md/g;
const CODE_CARDS = ['lean-code', 'code-review', 'test-first', 'root-cause', 'ui-quality', 'write-plan', 'verify-work', 'ship-it', 'experiment-loop', 'split-work'];

// What a change to this file needs: which cards count, and what to tell the agent to open.
export const kindOf = (file, scratch) => {
  const norm = (p) => String(p || '').toLowerCase().replace(/\\/g, '/');
  const f = norm(file);
  if (/\/\.claude\//.test(f) || (scratch && f.startsWith(norm(scratch)))) return null;
  if (/[.](tsx|jsx|vue|svelte|astro|css|scss|sass|less|html)$/.test(f)) {
    return { kind: 'ui', cards: ['ui-quality'], what: 'a UI file', open: 'the ui-quality topics that fit. For React or Next.js code that is at least frontend-engineering.md, react-patterns-and-composition.md, frontend-naming-and-types.md, frontend-component-boundaries.md and frontend-project-structure.md, plus the forms, state, data, motion or accessibility topics the change touches' };
  }
  if (/[.](ts|mts|cts|js|mjs|cjs|py|go|rs|java|kt|rb|php|cs|swift|sql|sh|ps1)$/.test(f)) {
    return { kind: 'code', cards: CODE_CARDS, what: 'a code file', open: 'the topics of the code cards that fit this change, such as lean-code, test-first, root-cause or code-review, and the ui-quality or backend topics when the code serves them' };
  }
  return { kind: 'any', cards: null, what: 'a file', open: 'the topic files that fit this task' };
};

// Only a line the person typed starts a request. Background task notifications, compaction summaries and local
// commands such as /model are written as user lines too, and must not reset what the agent already did.
const isRequest = (o) => {
  if (o.type !== 'user' || o.isMeta || o.isSidechain || o.isCompactSummary || !o.message) return false;
  if (o.origin && o.origin.kind && o.origin.kind !== 'human') return false;
  const c = o.message.content;
  if (typeof c === 'string') return c.trim() !== '' && !c.startsWith('<task-notification>') && !c.startsWith('<local-command');
  return Array.isArray(c) && c.length > 0 && !c.some((b) => b.type === 'tool_result');
};

// Looks at the transcript from the last request on: which cards had a topic file opened, were tools used,
// and which kinds of change the gate already stopped once.
export const since = (text) => {
  const lines = text.split('\n');
  const seen = { cards: new Set(), tools: 0, agents: 0, gated: new Set() };
  // Claude Code writes each block of one reply on its own line, with the same message id, so agents are counted per reply.
  const perReply = new Map();
  for (let i = lines.length - 1; i >= 0; i--) {
    if (!lines[i].startsWith('{')) continue;
    let o;
    try { o = JSON.parse(lines[i]); } catch { continue; }
    if (isRequest(o)) break;
    if (o.isSidechain || !o.message || !Array.isArray(o.message.content)) continue;
    for (const b of o.message.content) {
      if (b.type === 'tool_use') {
        seen.tools++;
        if (b.name === 'Agent' || b.name === 'Task') {
          const id = o.message.id || 'line' + i;
          perReply.set(id, (perReply.get(id) || 0) + 1);
          seen.agents = Math.max(seen.agents, perReply.get(id));
        }
        // A topic path written into a subagent brief is not a topic the agent itself has read.
        if (b.name !== 'Agent' && b.name !== 'Task') for (const m of JSON.stringify(b.input || {}).matchAll(TOPIC)) if (!/^index(-|$)/.test(m[2])) seen.cards.add(m[1]);
      }
      if (b.type === 'tool_result') for (const m of JSON.stringify(b.content || '').matchAll(/dispatch topic gate: ([a-z]+)/g)) seen.gated.add(m[1]);
    }
  }
  return seen;
};

// Step 3 of dispatch runs the four seats as subagents before files change.
const PANEL = `[${MARK}: panel] The panel has not run as subagents for this request yet, and you are about to change files. A single helper agent, such as one that fetches a page, does not count. Do step 3 of dispatch first: launch the four seats (builder, breaker, receiver, expert) as subagents in one message, each with the request, the plan, the case list and the cards and topic files to apply, never your verdict, and fold their findings into the plan. Hand independent parts of the work to subagents too. If the harness has no subagent tool, write the four seat notes yourself and go on; this check will not stop you again for this request.`;

const has = (seen, cards) => (cards ? cards.some((c) => seen.cards.has(c)) : seen.cards.size > 0);

const why = (k, file) => `[${MARK}: ${k.kind}] You are about to change ${k.what}${file ? ' (' + String(file).split(/[/\\]/).pop() + ')' : ''}, and no topic file for this kind of work has been opened for this request yet. Do step 1 of dispatch first: open ${k.open}, in full (paths are under the dispatch skill folder; the request hook listed candidates, and keywords.md finds more). Use what they say, then go on. If none fits, say so in one line and go on; this check will not stop this kind of change again for this request.`;

const STOP = `[${MARK}: end] You are about to finish, and no topic file has been opened for this request yet. Do step 1 of dispatch first: open the topic files that fit this task, in full (paths are under the dispatch skill folder; the request hook listed candidates, and keywords.md finds more). If none fits, say so in one line.`;

// At the end of a request the reader may see only the last reply, so the agent must write the whole answer again.
const AGAIN = ' Your next reply replaces the one before it and may be the only one read, so write the whole answer again in full, with every finding and detail it had, changed by what the topic files add. Do not write only what changed.';

// With --no-panel the hook does not ask for the panel, for setups that keep subagents for risky work only.
export const decide = (input, transcript, { panel = true } = {}) => {
  const event = input.hook_event_name;
  // Inside a subagent the input carries agent_id, but transcript_path is still the main transcript, which holds none of the
  // subagent's own reads. The brief that launched it already holds the plan, so the gates are for the main agent only.
  if (input.agent_id || event === 'SubagentStop') return null;
  if (event === 'Stop') {
    if (input.stop_hook_active) return null;
    const s = since(transcript);
    if (s.cards.size || s.gated.size || s.tools === 0) return null;
    return { decision: 'block', reason: STOP + AGAIN };
  }
  if (event === 'PreToolUse') {
    const file = input.tool_input && (input.tool_input.file_path || input.tool_input.notebook_path);
    const k = kindOf(file, input.scratchpad_dir);
    if (!k) return null;
    const s = since(transcript);
    const deny = (reason) => ({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } });
    if (!has(s, k.cards) && !s.gated.has(k.kind)) return deny(why(k, file));
    // One helper agent, such as a page fetch, is not the panel. The seats are launched together in one reply.
    if (panel && s.agents < 2 && !s.gated.has('panel')) return deny(PANEL);
    return null;
  }
  return null;
};

// npx skills links the skill folder by default. Node resolves the link for import.meta.url but not for argv[1], so compare real paths.
const isMain = () => { try { return realpathSync(process.argv[1]).toLowerCase() === realpathSync(fileURLToPath(import.meta.url)).toLowerCase(); } catch { return false; } };

if (process.argv[1] && isMain()) {
  let raw = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (d) => { raw += d; });
  process.stdin.on('end', () => {
    try {
      const input = JSON.parse(raw);
      const out = decide(input, readFileSync(input.transcript_path, 'utf8'), { panel: !process.argv.includes('--no-panel') });
      if (out) process.stdout.write(JSON.stringify(out) + '\n');
    } catch { /* let the action through */ }
  });
}

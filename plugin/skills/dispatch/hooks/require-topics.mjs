// Holds the agent to dispatch before it changes files. First the dispatch skill itself must be loaded in this
// session since the last compaction, and until it is, every file change is stopped. Then, as step 1 of dispatch asks,
// the topic files for the kind of work are opened before the work changes files. Runs before Edit, Write, MultiEdit and NotebookEdit. It reads the session transcript from the last request on.
// A change to a UI file needs a ui-quality topic, a change to other code needs a topic from a code card, and any other
// change needs at least one topic. When that is missing it stops the change once for that kind and says why. A second
// try of the same kind goes through. The skill load has no such way around it, but it can always be done by reading
// SKILL.md, whose path the message gives, so the agent is never stuck. Any failure lets the action through.
// It no longer stops the end of a request: in real use that check fired on status replies and short answers, and
// rewriting the whole answer cost time without a measured gain.

import { readFileSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHECKED } from './find-topics.mjs';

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
    return { kind: 'ui', cards: ['ui-quality'], what: 'a UI file', open: 'the one to three ui-quality topics that fit this change best, such as the forms, state, data, table, dialog, motion or accessibility topic it touches, or frontend-engineering.md for React or Next.js structure' };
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

// Looks back through the session to the last compaction: which cards had a topic file opened. A file read for an
// earlier request is still in the context, so asking for it again would only pay for it twice. Tool use and the kinds
// of change the gate already stopped once count from the last request on.
export const since = (text) => {
  const lines = text.split('\n');
  const seen = { cards: new Set(), tools: 0, gated: new Set() };
  let current = true;
  for (let i = lines.length - 1; i >= 0; i--) {
    if (!lines[i].startsWith('{')) continue;
    let o;
    try { o = JSON.parse(lines[i]); } catch { continue; }
    if (o.isCompactSummary || (o.type === 'system' && o.subtype === 'compact_boundary')) break;
    // The request hook's output sits in an attachment. A Check list it handed over counts as that topic read.
    if (o.attachment && o.attachment.hookEvent === 'UserPromptSubmit') for (const m of String(o.attachment.content || '').matchAll(new RegExp(CHECKED + 'library[/\\\\]+([a-z-]+)[/\\\\]+[a-z0-9-]+[.]md', 'g'))) seen.cards.add(m[1]);
    if (isRequest(o)) { current = false; continue; }
    if (o.isSidechain || !o.message || !Array.isArray(o.message.content)) continue;
    for (const b of o.message.content) {
      if (b.type === 'tool_use') {
        if (current) seen.tools++;
        // A topic path written into a subagent brief is not a topic the agent itself has read.
        if (b.name !== 'Agent' && b.name !== 'Task') for (const m of JSON.stringify(b.input || {}).matchAll(TOPIC)) if (!/^index(-|$)/.test(m[2])) seen.cards.add(m[1]);
      }
      if (b.type === 'tool_result' && current) for (const m of JSON.stringify(b.content || '').matchAll(/dispatch topic gate: ([a-z]+)/g)) seen.gated.add(m[1]);
    }
  }
  return seen;
};

// The skill counts as loaded when, since the last compaction, the agent called the Skill tool on dispatch (the name may
// carry a plugin or folder prefix, such as awesome-agent-skills:dispatch), read dispatch's SKILL.md, or Claude Code
// carried the invoked skill across the compaction. In a real session the agent skipped the skill on 19 of 21 requests
// that changed files when it was only asked to use it, so this check stops the change instead of asking.
const DISPATCH = /(^|[:/\\])dispatch$/i;
export const loaded = (text) => {
  const lines = text.split('\n');
  for (let i = lines.length - 1; i >= 0; i--) {
    if (!lines[i].startsWith('{')) continue;
    let o;
    try { o = JSON.parse(lines[i]); } catch { continue; }
    if (o.isSidechain) continue;
    if (o.attachment && o.attachment.type === 'invoked_skills' && (o.attachment.skills || []).some((s) => DISPATCH.test(String(s.name || '')))) return true;
    if (o.isCompactSummary || (o.type === 'system' && o.subtype === 'compact_boundary')) return false;
    const c = o.message && Array.isArray(o.message.content) ? o.message.content : [];
    for (const b of c) {
      if (b.type !== 'tool_use' || !b.input) continue;
      if (b.name === 'Skill' && DISPATCH.test(String(b.input.skill || b.input.command || b.input.name || '').trim())) return true;
      if (/[/\\]dispatch[/\\]SKILL[.]md$/i.test(String(b.input.file_path || b.input.command || '').trim().replace(/["']/g, ''))) return true;
    }
  }
  return false;
};

const SKILL_MD = join(dirname(fileURLToPath(import.meta.url)), '..', 'SKILL.md');
const unloaded = (file) => `[${MARK}: skill] You are about to change a file${file ? ' (' + String(file).split(/[/\\]/).pop() + ')' : ''}, and the dispatch skill is not loaded in this session. The rules of this project say to run dispatch on every request, so load it now with the Skill tool (skill: dispatch), or read ${SKILL_MD} in full. Then follow its steps for this request: open the topic files that fit, plan, and only then change files. Every file change is stopped until the skill is loaded.`;

const has = (seen, cards) => (cards ? cards.some((c) => seen.cards.has(c)) : seen.cards.size > 0);

const why = (k, file) => `[${MARK}: ${k.kind}] You are about to change ${k.what}${file ? ' (' + String(file).split(/[/\\]/).pop() + ')' : ''}, and no topic file for this kind of work has been opened for this request yet. Do step 1 of dispatch first: open ${k.open}, in full (paths are under the dispatch skill folder; the request hook listed candidates, and keywords.md finds more). Use what they say, then go on. If none fits, say so in one line and go on; this check will not stop this kind of change again for this request.`;

export const decide = (input, transcript) => {
  const event = input.hook_event_name;
  // Inside a subagent the input carries agent_id, but transcript_path is still the main transcript, which holds none of the
  // subagent's own reads. The brief that launched it already holds the plan, so the gates are for the main agent only.
  if (input.agent_id || event === 'SubagentStop') return null;
  if (event === 'PreToolUse') {
    const file = input.tool_input && (input.tool_input.file_path || input.tool_input.notebook_path);
    const k = kindOf(file, input.scratchpad_dir);
    if (!k) return null;
    const deny = (reason) => ({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } });
    if (!loaded(transcript)) return deny(unloaded(file));
    const s = since(transcript);
    if (!has(s, k.cards) && !s.gated.has(k.kind)) return deny(why(k, file));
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
      const out = decide(input, readFileSync(input.transcript_path, 'utf8'));
      if (out) process.stdout.write(JSON.stringify(out) + '\n');
    } catch { /* let the action through */ }
  });
}

// Holds the agent to step 1 of dispatch: a topic file is opened before the work changes files or ends.
// Runs before Edit, Write, MultiEdit and NotebookEdit, and when the agent stops. It reads the session transcript
// from the last request on, and if no topic file of the dispatch library was opened there, it stops the action once
// and says why. A second try after that goes through, so the agent is never stuck, and a reply that used no tools is
// never stopped. Any failure lets the action through.

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const MARK = 'dispatch topic gate';
// Paths may use either slash. In the JSON of a Windows path each backslash comes doubled.
const TOPIC = /library[/\\]+[a-z-]+[/\\]+[a-z0-9-]+[.]md/;

const isRequest = (o) => {
  if (o.type !== 'user' || o.isMeta || o.isSidechain || !o.message) return false;
  const c = o.message.content;
  if (typeof c === 'string') return c.trim() !== '' && !c.startsWith('<command-') && !c.startsWith('<local-command');
  return Array.isArray(c) && c.length > 0 && !c.some((b) => b.type === 'tool_result');
};

// Looks at the transcript from the last request on: was a topic file opened, were tools used, and was the gate already shown.
export const since = (text) => {
  const lines = text.split('\n');
  const seen = { topic: false, tools: 0, gated: false };
  for (let i = lines.length - 1; i >= 0; i--) {
    if (!lines[i].startsWith('{')) continue;
    let o;
    try { o = JSON.parse(lines[i]); } catch { continue; }
    if (isRequest(o)) break;
    if (o.isSidechain || !o.message || !Array.isArray(o.message.content)) continue;
    for (const b of o.message.content) {
      if (b.type === 'tool_use') { seen.tools++; if (TOPIC.test(JSON.stringify(b.input || {}))) seen.topic = true; }
      if (b.type === 'tool_result' && JSON.stringify(b.content || '').includes(MARK)) seen.gated = true;
    }
  }
  return seen;
};

const WHY = `[${MARK}] No topic file of the dispatch library has been opened for this request yet. Do step 1 of dispatch first: open the topic files the request hook listed that fit this task, or search keywords.md with the words of the task and open the best matches, in full (paths are under the dispatch skill folder). Use what they say, then go on. If no topic file fits this task, say so in one line and go on; this check will not stop you again for this request.`;

// At the end of a request the reader may see only the last reply, so the agent must write the whole answer again.
const AGAIN = ' Your next reply replaces the one before it and may be the only one read, so write the whole answer again in full, with every finding and detail it had, changed by what the topic files add. Do not write only what changed.';

export const decide = (input, transcript) => {
  const event = input.hook_event_name;
  if (event === 'Stop' || event === 'SubagentStop') {
    if (input.stop_hook_active) return null;
    const s = since(transcript);
    if (s.topic || s.gated || s.tools === 0) return null;
    return { decision: 'block', reason: WHY + AGAIN };
  }
  if (event === 'PreToolUse') {
    const s = since(transcript);
    if (s.topic || s.gated) return null;
    return { hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: WHY } };
  }
  return null;
};

if (process.argv[1] && fileURLToPath(import.meta.url).toLowerCase() === resolve(process.argv[1]).toLowerCase()) {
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

#!/usr/bin/env node
// Copies the skills in this package into the skills folder of each agent on this machine.

const fs = require('fs');
const os = require('os');
const path = require('path');

const usage = [
  'Usage: awesome-agent-skills [skill ...] [options]',
  '',
  '  (no options)        install into every agent found under your home',
  '  -a, --agent <name>  install for one agent',
  '  -d, --dir <path>    install into a folder of your choice',
  '  -l, --list          show the skills and stop',
].join(os.EOL);

const home = os.homedir();
const agents = {
  'claude-code': path.join(home, '.claude', 'skills'),
  codex: path.join(home, '.codex', 'skills'),
  cursor: path.join(home, '.cursor', 'skills'),
  opencode: path.join(home, '.config', 'opencode', 'skills'),
  'gemini-cli': path.join(home, '.gemini', 'skills'),
  'github-copilot': path.join(home, '.copilot', 'skills'),
  goose: path.join(home, '.config', 'goose', 'skills'),
};

const fail = (message) => {
  console.error('awesome-agent-skills: ' + message);
  process.exit(1);
};

const src = path.join(__dirname, '..', 'plugin', 'skills');
const all = fs.readdirSync(src).filter((name) => fs.existsSync(path.join(src, name, 'SKILL.md')));
const args = process.argv.slice(2);
const wanted = [];
const targets = [];

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '-h' || arg === '--help') {
    console.log(usage);
    process.exit(0);
  } else if (arg === '-l' || arg === '--list') {
    console.log(all.join(os.EOL));
    process.exit(0);
  } else if (arg === '-d' || arg === '--dir') {
    if (!args[i + 1]) fail('--dir needs a path');
    targets.push(path.resolve(args[++i]));
  } else if (arg === '-a' || arg === '--agent') {
    const name = args[++i];
    if (!agents[name]) fail('unknown agent ' + name + '. Known: ' + Object.keys(agents).join(', '));
    targets.push(agents[name]);
  } else if (all.includes(arg)) {
    wanted.push(arg);
  } else {
    fail('no skill named ' + arg + '. Available: ' + all.join(', '));
  }
}

if (targets.length === 0) {
  for (const dir of Object.values(agents)) {
    if (fs.existsSync(path.dirname(dir))) targets.push(dir);
  }
}
if (targets.length === 0) fail('no agent folder found under your home. Use --agent <name> or --dir <path>.');

const skills = wanted.length ? wanted : all;
for (const dir of targets) {
  fs.mkdirSync(dir, { recursive: true });
  for (const name of skills) {
    const dst = path.join(dir, name);
    fs.rmSync(dst, { recursive: true, force: true });
    fs.cpSync(path.join(src, name), dst, { recursive: true });
  }
  console.log(skills.length + ' skills -> ' + dir);
}

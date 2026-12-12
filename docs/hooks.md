# Hooks

The Claude Code plugin turns these on by itself. Without them Claude often skips the skill set, so an install with `npx skills` should add them by hand.

| Hook | When | What it does |
| --- | --- | --- |
| `find-topics.mjs` | every request | lists the topic files that fit the request and hands over the rules of the best card |
| `require-topics.mjs` | before a file change | blocks changes until the dispatch skill is loaded, then asks for one fitting topic file before the first change of a request |
| reload | after a compaction | loads dispatch again |

## Adding them after `npx skills`

1. Copy the `hooks` block of [plugin/hooks/hooks.json](../plugin/hooks/hooks.json) into `.claude/settings.json` of your project.
2. Replace `${CLAUDE_PLUGIN_ROOT}` with `${CLAUDE_PROJECT_DIR}/.claude`.

For a global install, copy the block into `~/.claude/settings.json` and use the full path of the `.claude` folder in your home folder instead.

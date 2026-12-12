# awesome-agent-skills

English | [한국어](./README-ko_kr.md)

Get AI to do the work right the first time with one skill set, without having to find and download many of them.

![Skill map](docs/skills-map.svg)

- Every request runs one work process first. The goal and what done means, every case, a review from four seats, a test plan, then the work and its proof.
- One request covers planning, building, checking and document work.
- Handles code work from writing and testing to debugging, review and release.
- Handles slides, Excel, Word, PDF, SEO, marketing copy, research, meeting notes and data analysis.
- Applies only the skills that match the role and keywords of the request.
- 24 skills at 11773 KB in total, with 805 topic files linked by English and Korean keywords.

## Install

### macOS, Windows, Linux

```bash
npx skills add dango0812/awesome-agent-skills -g
```

### Claude Code

```
/plugin marketplace add dango0812/awesome-agent-skills
/plugin install awesome-agent-skills@dango0812
```

The plugin also turns on its hooks. One lists the topic files that fit each request. Another stops the first file change of a request once until a fitting topic file is open and the review seats have run as subagents, and stops the end of a request once if no topic file was opened. A third reloads dispatch after a compaction. With `npx skills` in Claude Code, copy the `hooks` block of [plugin/hooks/hooks.json](plugin/hooks/hooks.json) into `.claude/settings.json` and replace `${CLAUDE_PLUGIN_ROOT}` with `${CLAUDE_PROJECT_DIR}/.claude`. For a global install, copy it into `~/.claude/settings.json` and put the full path of your home folder's `.claude` folder there instead.

## Skills

The skill list and where each one came from are in [docs/sources.md](docs/sources.md).

## License

MIT

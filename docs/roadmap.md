# Skills that should come next

Gaps that showed up while writing this set.

| Skill | What goes in it | Why |
| --- | --- | --- |
| `autoresearch-multi-gpu` | One branch per GPU (`autoresearch/<tag>-gpu0`, `-gpu1`), `CUDA_VISIBLE_DEVICES` pinning, merging the best rows of several TSVs | Upstream hints at the branch naming and stops there |
| `autoresearch-ideas` | A second, read-only agent that ranks ideas into `ideas.md` from papers and from the TSV history | The runner runs dry after the easy wins |
| `autoresearch-watchdog` | A supervisor that kills runs over the limit, restarts the loop after a crash, and pings a channel on a keep | "Never stop" needs something that keeps the agent alive |
| `nanochat-finetune` | SFT, RL and eval commands, the `tasks/` layout, what changes between depth classes | The `nanochat` skill covers pretraining and not much after it |
| `tinystories-swap` | The exact `prepare.py` edits for the dataset and tokenizer swap, with a check that `evaluate_bpb` still runs | Three forks recommend the swap and none spells out the edits |
| `skill-lint` | Frontmatter checks (name matches the folder, description under 1024 characters, relative links resolve) and a CI workflow | Keeps this repository honest as it grows |

Issues and pull requests for any of these are welcome. Same for a repository that deserves the same treatment.

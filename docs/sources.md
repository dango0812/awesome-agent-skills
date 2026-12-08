# What came from where

Every skill was written from the public material of its source. This is the list, so anyone can check a skill against the original.

| Skill | Read | Kept |
| --- | --- | --- |
| `autoresearch` | README, `program.md`, file list | The three files and who edits them. Setup commands. Run tag and branch naming. The loop steps. `results.tsv` columns with the example rows. The 5 minute budget, the 10 minute kill, VRAM as a soft limit, the simplicity rule, what `val_bpb` is, the rule to never stop and ask. Added an ordered idea list and a `program.md` template. |
| `nanochat` | README | The single `--depth` dial. `uv sync` extras. The speedrun, chat, research run and CPU commands. `NANOCHAT_DTYPE` and the precision table per platform. Module and script layout. `val_bpb`, CORE and MFU. The rule about disclosing LLM-written code in PRs. Added a note on which pieces to borrow when porting autoresearch. |
| `autoresearch-macos` | README | MPS and CPU support. FlashAttention-3 dropped for SDPA. The `torch.compile`, batch size and optimizer dtype changes. The TinyStories tip. The leftover "NVIDIA required" sentence, kept as a warning. Added a troubleshooting table. |
| `autoresearch-mlx` | README | MLX backend. AdamW only. Smaller eval budget. 6 to 7 minutes per run. `rigor.py` commands, seeds and confidence. `rigor_ledger.jsonl`. The 0.03 noise band. The public walk from 2.667 to 1.808 and the M4 Max and Mac Mini numbers. Added a keep policy that uses the gate, and MLX coding notes. |
| `autoresearch-win-rtx` | README | TinyStories as the default dataset. SDPA and eager mode. VRAM floors per GPU generation and the supported card list. PowerShell install. `--smoke-test`. The autotune cache and its two env vars. The stated non-goals. Added PowerShell loop commands and the usual Windows slowdowns. |
| `autoresearch-amd` | README, the "Notable forks" list upstream | The README does not say what changed for ROCm, so the skill starts with a diff against upstream and a device check. Added ROCm replacements for the CUDA-only parts and the HIP env vars that come up. |
| `autoresearch-small-compute` | The upstream README section on small machines | The order of changes. TinyStories, smaller `vocab_size`, shorter `MAX_SEQ_LEN` with a bigger `DEVICE_BATCH_SIZE`, fewer `EVAL_TOKENS`, lower `DEPTH`, `WINDOW_PATTERN = "L"`, smaller `TOTAL_BATCH_SIZE`. Added starting values per machine and a checklist for whether the shrink worked. |
| `experiment-loop` | The shape of `program.md` | Setup, rules, logging, loop, and the keep or revert habit. The GPU parts are replaced by a metric command, a list of editable files and a guardrail command. |
| `results-review` | The `results.tsv` format | The five columns and the status values, read by a small script that prints baseline, best, delta and each keep. |

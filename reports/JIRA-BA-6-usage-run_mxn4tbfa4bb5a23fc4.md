## AI usage per agent

| # | Provider | Agent | Task | Model | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost | Duration | What it did |
| - | -------- | ----- | ---- | ----- | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- | -------- | ----------- |
| 1 | Claude Code | pipeline-orchestrator | add-page JIRA-BA-6 | claude-opus-5-5 | 6 | 12 | 2,119 | 96,954 | 22,015 | 121,100 | $0.2379 | 4m 49s | — |
| 2 | Claude Code | unit-integration-testing-agent | Scaffold tests for BA-6 | claude-opus-5-5 | 11 | 22 | 5,059 | 235,057 | 29,173 | 269,311 | $0.2941 | 2m 58s | files: +1 new, 0 edited (tests 1); tests: 0 passed, 1 failed (1 run) |
| 3 | Claude Code | coding-agent | Scaffold change for BA-6 | claude-opus-5-5 | 9 | 18 | 2,104 | 178,342 | 25,433 | 205,897 | $0.2050 | 33s | files: +0 new, 1 edited (src 1) |
| 4 | Claude Code | ci-agent | CI gates for BA-6 | claude-opus-5-5 | 2 | 4 | 552 | 14,345 | 14,825 | 29,726 | $0.0880 | 10s | — |
| 5 | Claude Code | pr-agent | Open PR for BA-6 | claude-opus-5-5 | 3 | 6 | 476 | 29,073 | 14,998 | 44,553 | $0.0903 | 16s | PR https://github.com/OleksandrHelevanNS/booking-app/pull/5 |
| 6 | Claude Code | pr-agent | summarize | n/a | 1 | 0 | 0 | 0 | 0 | 0 | n/a | 0s | — |
| 7 | Claude Code | pr-review-agent | Review PR for BA-6 | claude-opus-5-5 | 6 | 12 | 3,132 | 101,678 | 26,469 | 131,291 | $0.2154 | 32s | review: APPROVE |
| | | **Total** | | | 38 | 74 | 13,442 | 655,449 | 132,913 | 801,878 | $1.1308 | | |

### Per provider and model

| Provider | Model | Agents | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| -------- | ----- | ------ | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- |
| Claude Code | claude-opus-5-5 | 6 | 37 | 74 | 13,442 | 655,449 | 132,913 | 801,878 | $1.1308 |
| Claude Code | n/a | 1 | 1 | 0 | 0 | 0 | 0 | 0 | n/a |

**CLI-reported:** total cost $1.1308, 2 agent CLI calls, 7 turns, wall-clock 4m 49s, API time 2m 1s, result `success`.

| Model (CLI-reported) | Input | Output | Cache read | Cache write | Cost |
| -------------------- | ----- | ------ | ---------- | ----------- | ---- |
| claude-opus-5-5 | 74 | 13,442 | 655,449 | 132,913 | $1.1308 |

> ⚠️ **pr-summary failed:** Not logged in · Please run /login

_Per-agent cost is an estimate from a built-in price table; the CLI-reported total above is authoritative._

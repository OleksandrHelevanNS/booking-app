## AI usage per agent

| # | Provider | Agent | Task | Model | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost | Duration | What it did |
| - | -------- | ----- | ---- | ----- | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- | -------- | ----------- |
| 1 | Copilot CLI | pipeline-orchestrator | add-page JIRA-BA-3 | mai-code-2-flash | 9 | 27,593 | 1,544 | 158,208 | 0 | 187,345 | $0.0051 | 5m 49s | — |
| 2 | Copilot CLI | unit-integration-testing-agent | Write dashboard page tests | mai-code-2-flash | 13 | 55,466 | 3,725 | 169,472 | 0 | 228,663 | $0.0091 | 1m 30s | files: +0 new, 3 edited (src 1, tests 2); 3 tests written |
| 3 | Copilot CLI | coding-agent | Implement dashboard page | mai-code-2-flash | 9 | 47,591 | 2,359 | 109,056 | 0 | 159,006 | $0.0070 | 1m 0s | files: +0 new, 2 edited (src 2); tests: 2 passed, 1 failed (1 run) |
| 4 | Copilot CLI | coding-agent | Fix dashboard test heading | gpt-6-luna | 4 | 12 | 1,866 | 27,844 | 12,404 | 42,126 | $0.0028 | 30s | — |
| 5 | Copilot CLI | unit-integration-testing-agent | Correct dashboard redirect test | gpt-6-luna | 4 | 12 | 1,165 | 33,422 | 14,337 | 48,936 | $0.0027 | 23s | files: +0 new, 1 edited (tests 1); tests: 3 passed, 0 failed (1 run) |
| 6 | Copilot CLI | ci-agent | Run dashboard CI gate | gpt-6-luna | 3 | 9 | 453 | 16,152 | 10,741 | 27,355 | $0.0017 | 20s | — |
| 7 | Copilot CLI | pr-agent | Open dashboard pull request | gpt-6-luna | 3 | 9 | 327 | 12,832 | 6,887 | 20,055 | $0.0012 | 22s | PR https://github.com/OleksandrHelevanNS/booking-app/pull/3 |
| 8 | Copilot CLI | pr-review-agent | Review dashboard pull request | mai-code-2-flash | 14 | 81,750 | 3,763 | 307,200 | 0 | 392,713 | $0.0131 | 1m 2s | files: +0 new, 1 edited (reports 1); review: COMMENT |
| | | **Total** | | | 59 | 212,442 | 15,202 | 834,186 | 44,369 | 1,106,199 | $0.0427 | | |

### Per provider and model

| Provider | Model | Agents | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| -------- | ----- | ------ | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- |
| Copilot CLI | mai-code-2-flash | 4 | 45 | 212,400 | 11,391 | 743,936 | 0 | 967,727 | $0.0344 |
| Copilot CLI | gpt-6-luna | 4 | 14 | 42 | 3,811 | 90,250 | 44,369 | 138,472 | $0.0084 |

_1 session(s) ended before any model call: pr-summary (main session)._

**Run total:** estimated cost $0.0427, 9 turns, wall-clock 5m 49s, result `success`.

_Session files weren't found, so this table comes from the CLI stream: nested subagents are missing and token counts may be low._

_Cost is an estimate from a built-in price table; n/a for a model it doesn't list._

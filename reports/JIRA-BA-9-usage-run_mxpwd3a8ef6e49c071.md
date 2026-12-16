## AI usage per agent

| # | Provider | Agent | Task | Model | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost | Duration | What it did |
| - | -------- | ----- | ---- | ----- | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- | -------- | ----------- |
| 1 | Copilot CLI | pipeline-orchestrator | run-pipeline-ci JIRA-BA-9 | n/a | 0 | 0 | 0 | 0 | 0 | 0 | n/a | 3m 51s | files: +0 new, 5 edited (tests 3, src 1, reports 1); 4 tests written; tests: 0 passed, 4 failed (3 runs); PR https://github.com/OleksandrHelevanNS/booking-app/pull/8; review: COMMENT |
| | | **Total** | | | 0 | 0 | 0 | 0 | 0 | 0 | n/a | | |

### Per provider and model

| Provider | Model | Agents | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| -------- | ----- | ------ | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- |
| Copilot CLI | n/a | 1 | 0 | 0 | 0 | 0 | 0 | 0 | n/a |

_6 session(s) ended before any model call: unit-integration-testing-agent (Run ticket test stage), coding-agent (Implement ticket with coding agent), ci-agent (Run CI gates), pr-agent (Open verified pull request), pr-review-agent (Review opened pull request), pr-agent (summarize)._

**Run total:** estimated cost $0.0000, 2 agent CLI calls, 0 turns, wall-clock 3m 52s, result `success`.

_Cost is an estimate from a built-in price table; n/a for a model it doesn't list._

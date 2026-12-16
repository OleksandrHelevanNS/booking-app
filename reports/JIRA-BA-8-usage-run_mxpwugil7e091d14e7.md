## AI usage per agent

| # | Provider | Agent | Task | Model | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost | Duration | What it did |
| - | -------- | ----- | ---- | ----- | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- | -------- | ----------- |
| 1 | Copilot CLI | pipeline-orchestrator | run-pipeline-ci JIRA-BA-8 | n/a | 0 | 0 | 0 | 0 | 0 | 0 | n/a | 4m 9s | files: +0 new, 5 edited (tests 3, src 1, reports 1); 4 tests written; tests: 0 passed, 4 failed (1 run); PR https://github.com/OleksandrHelevanNS/booking-app/pull/10; review: COMMENT |
| | | **Total** | | | 0 | 0 | 0 | 0 | 0 | 0 | n/a | | |

### Per provider and model

| Provider | Model | Agents | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| -------- | ----- | ------ | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- |
| Copilot CLI | n/a | 1 | 0 | 0 | 0 | 0 | 0 | 0 | n/a |

_10 session(s) ended before any model call: pipeline-orchestrator (Orchestrate BA-8 pipeline), explore (Read CI pipeline skill), general-purpose (Read CI pipeline skill), general-purpose (Read CI pipeline skill), unit-integration-testing-agent (Run ticket test design), coding-agent (Implement ticket changes), ci-agent (Run ticket CI gates), pr-agent (Open ticket pull request), pr-review-agent (Review ticket pull request), pr-agent (summarize)._

**Run total:** estimated cost $0.0000, 2 agent CLI calls, 0 turns, wall-clock 4m 11s, result `error, success`.

> ⚠️ **orchestrator failed:** Execution failed: 400 The requested model is not supported. (Request ID: AA52:2138E:2CA40F1:2F3B90B:6B2256D8)

_Cost is an estimate from a built-in price table; n/a for a model it doesn't list._

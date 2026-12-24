## AI usage per agent

| # | Provider | Agent | Task | Model | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost | Duration | What it did |
| - | -------- | ----- | ---- | ----- | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- | -------- | ----------- |
| 1 | Copilot CLI | pipeline-orchestrator | add-page JIRA-BA-15 | n/a | 0 | 0 | 0 | 0 | 0 | 0 | n/a | 3m 35s | files: +0 new, 5 edited (tests 2, src 2, reports 1); 3 tests written; tests: 2 passed, 1 failed (1 run); PR https://github.com/OleksandrHelevanNS/booking-app/pull/11; review: COMMENT |
| | | **Total** | | | 0 | 0 | 0 | 0 | 0 | 0 | n/a | | |

### Per provider and model

| Provider | Model | Agents | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| -------- | ----- | ------ | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- |
| Copilot CLI | n/a | 1 | 0 | 0 | 0 | 0 | 0 | 0 | n/a |

_6 session(s) ended before any model call: unit-integration-testing-agent (Generate page tests), coding-agent (Implement admin page), ci-agent (Run CI gates), pr-agent (Open implementation PR), pr-review-agent (Review implementation PR), pr-agent (summarize)._

**Run total:** estimated cost $0.0000, 2 agent CLI calls, 0 turns, wall-clock 3m 36s, result `success`.

_Cost is an estimate from a built-in price table; n/a for a model it doesn't list._

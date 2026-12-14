## AI usage per agent

| # | Provider | Agent | Task | Model | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost | Duration | What it did |
| - | -------- | ----- | ---- | ----- | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- | -------- | ----------- |
| 1 | Copilot CLI | pipeline-orchestrator | add-page JIRA-BA-4 | n/a | 0 | 0 | 0 | 0 | 0 | 0 | n/a | 4m 0s | files: +0 new, 7 edited (src 4, tests 2, reports 1); 1 tests written; tests: 0 passed, 1 failed (2 runs); PR https://github.com/OleksandrHelevanNS/booking-app/pull/4; review: COMMENT |
| | | **Total** | | | 0 | 0 | 0 | 0 | 0 | 0 | n/a | | |

### Per provider and model

| Provider | Model | Agents | Turns | Input | Output | Cache read | Cache write | Total tokens | Est. cost |
| -------- | ----- | ------ | ----- | ----- | ------ | ---------- | ----------- | ------------ | --------- |
| Copilot CLI | n/a | 1 | 0 | 0 | 0 | 0 | 0 | 0 | n/a |

_6 session(s) ended before any model call: unit-integration-testing-agent (Generate add-page tests), coding-agent (Implement about-us page), ci-agent (Run add-page CI), pr-agent (Open add-page PR), pr-review-agent (Review about-us PR), pr-agent (summarize)._

**Run total:** estimated cost $0.0000, 2 agent CLI calls, 0 turns, wall-clock 4m 1s, result `success`.

_Cost is an estimate from a built-in price table; n/a for a model it doesn't list._

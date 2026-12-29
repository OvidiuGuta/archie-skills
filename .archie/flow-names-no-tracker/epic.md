# The flow names no tracker

**Status:** ready-for-review

The skills describe only the flow and know nothing of Archie the app: `archie-agent`, Archie mode and the connecting guide go. A plan is kept in files unless another installed skill keeps plans and says this one is its own (ADR-0027). Planning and building from Tasks in Archie stays possible through Archie's own `archie` skill, and this lands after the archie repo's `bridge-ships-skills` is published.

## Decisions

- A plan already under `.archie/` stays in files; otherwise the keeper says whether the work is its own, and the human is asked when that is unclear.
- Terms and ADRs follow the same rule, checked apart from the plan; coding standards always stay in the repo.
- The merge needs `validate-skills.mjs` passing and a careful read of every changed skill; no trial run in Archie is required.
- The merge waits for a published Bridge that ships both `archie` and `archie-agent`.

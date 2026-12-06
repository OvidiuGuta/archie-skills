# 03 — Status moves name their group

**Epic:** generic-skills
**Status:** done
**Label:** ready-for-agent
**Blocked by:** #1
**Builds:** Contract (every Status move names its group inline, backticked, right after the move)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task.

**Demoable outcome:** on a flow whose Statuses have blank descriptions, every Status move a skill makes still lands, through its group.

- [x] Every Status move in `/archie-scope`, `/archie-to-tasks`, `/archie-implement`, `/archie-verify` and `/archie-review` names its group, backticked, right after the move.
- [x] `/archie-scope` moves new children to the Status that fits an Epic in planning and the split parent to the one that fits an Epic in progress, each with its group.
- [x] No Status move in any skill is left without a group.
- [x] The manual pages of the skills changed here describe their moves as the skill does.
- [x] The skill validator passes.

## Proof

_Built on:_ 4ca92c0

- Every move in the five skills names its group — diff: `skills/archie-scope/SKILL.md:175,181`, `skills/archie-to-tasks/SKILL.md:103,117`, `skills/archie-implement/SKILL.md:67,73,81,87,93`, `skills/archie-verify/SKILL.md:59`; `/archie-review` sets no Status in its `SKILL.md` or references, so it carries none · app: not driven, prose bundle with no app
- Scope's children land in planning, the split parent in progress — diff: `skills/archie-scope/SKILL.md:181` (`to-do`, `in-progress`), specify at `:175` (`to-do`) · app: not driven, prose bundle
- No move in any skill lacks a group — diff: the five above plus `skills/archie-assist/SKILL.md:33,65`; every other Status mention reads a Status or is a template line · app: not driven, prose bundle
- The manual pages describe the moves as the skills do — diff: `manual/skills/archie-scope.md:7`, `manual/skills/archie-to-tasks.md:3,7`, `manual/skills/archie-implement.md:9`, `manual/skills/archie-verify.md:7`, `manual/skills/archie-assist.md:7` · app: not driven, prose bundle
- The validator passes — `node scripts/validate-skills.mjs` → ok

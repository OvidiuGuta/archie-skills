# 01 — `archie-agent` leaves the bundle

**Epic:** flow-names-no-tracker
**Status:** done
**Label:** ready-for-agent
**Blocked by:** None — can start immediately
**Builds:** Structure (`archie-agent` goes; the bundle is eighteen skills, five of them user-only); Structure: the validator (the roster and every count of skills)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task. The report confirms it.

**Demoable outcome:** the bundle installs eighteen skills and `archie-agent` is not one of them.

- [x] The skill, its manual page, its README entry and the Archie Persona install group are gone.
- [x] No other skill, manual page or README line points at `/archie-agent`.
- [x] The README, the manual and the validator all say eighteen skills, and the validator counts five as user-only.
- [x] The ADRs that name `archie-agent` are unchanged.
- [x] The skill validator passes.

## Proof

_Built on:_ 81407f5

- The skill, its manual page, its README entry and the Archie Persona install group are gone. — diff: `skills/archie-agent/` and `manual/skills/archie-agent.md` deleted; `README.md:102-107` and `.claude-plugin/marketplace.json` hold four groups, none of them Persona · app: not driven, a Markdown bundle has no app
- No other skill, manual page or README line points at `/archie-agent`. — test: `scripts/validate-skills.mjs` fails a reference to a skill outside the roster, passing; a search outside `.archie/` and `docs/adr/` finds no `archie-agent`
- The README, the manual and the validator all say eighteen skills, and the validator counts five as user-only. — diff: `README.md:7,98`, `manual/structure.md:59,64,65` and `scripts/validate-skills.mjs:27-39` say eighteen and five · app: not driven, no app
- The ADRs that name `archie-agent` are unchanged. — diff: nothing under `docs/` changed · app: not driven, no app
- The skill validator passes. — test: `node scripts/validate-skills.mjs`, `skills: 18/18 present`, ok

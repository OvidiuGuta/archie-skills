# 06 — Terms and decisions stay together

**Epic:** flow-names-no-tracker
**Status:** done
**Label:** ready-for-agent
**Blocked by:** None — can start immediately
**Builds:** Contract: the plan block (`archie-domain-modeling` carries the rule for terms and ADRs in its own words)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task. The report confirms it.

**Demoable outcome:** `/archie-domain-modeling` never splits a glossary or a set of ADRs across two homes, even when run on its own.

- [x] In a repo that has a glossary or ADRs, new ones join them there, each checked on its own.
- [x] In a repo that has none, they go to an installed skill that keeps them and says they are its own, and to the repo otherwise.
- [x] The user is asked when that skill is unsure or several say yes.
- [x] The skill says this without being told anything by a planning session.
- [x] The report line names where each term or ADR was written.
- [x] The manual page of the skill says the same.
- [x] The skill validator passes.

## Proof

_Built on:_ 986e31d

- In a repo that has a glossary or ADRs, new ones join them there, each checked on its own. — diff: `skills/archie-domain-modeling/SKILL.md:16,18` · app: not driven, a Markdown bundle has no app
- In a repo that has none, they go to an installed skill that keeps them and says they are its own, and to the repo otherwise. — diff: `skills/archie-domain-modeling/SKILL.md:19-20` · app: not driven, no app
- The user is asked when that skill is unsure or several say yes. — diff: `skills/archie-domain-modeling/SKILL.md:19`, last sentence · app: not driven, no app
- The skill says this without being told anything by a planning session. — diff: `skills/archie-domain-modeling/SKILL.md:14-20`, the skill finds both homes itself before its first read · app: not driven, no app
- The report line names where each term or ADR was written. — diff: `skills/archie-domain-modeling/SKILL.md:54-58`, the rule and its example · app: not driven, no app
- The manual page of the skill says the same. — diff: `manual/skills/archie-domain-modeling.md:3` · app: not driven, no app
- The skill validator passes. — test: `node scripts/validate-skills.mjs`, ok

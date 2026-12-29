# 06 — Terms and decisions stay together

**Epic:** flow-names-no-tracker
**Status:** todo
**Label:** ready-for-agent
**Blocked by:** None — can start immediately
**Builds:** Contract: the plan block (`archie-domain-modeling` carries the rule for terms and ADRs in its own words)
**Written with:** `/archie-writing-for-agents`, its `SKILL.md` and `SKILL-MECHANICS.md` read in full before the first edit, for every skill, reference and manual change in this Task. The report confirms it.

**Demoable outcome:** `/archie-domain-modeling` never splits a glossary or a set of ADRs across two homes, even when run on its own.

- [ ] In a repo that has a glossary or ADRs, new ones join them there, each checked on its own.
- [ ] In a repo that has none, they go to an installed skill that keeps them and says they are its own, and to the repo otherwise.
- [ ] The user is asked when that skill is unsure or several say yes.
- [ ] The skill says this without being told anything by a planning session.
- [ ] The report line names where each term or ADR was written.
- [ ] The manual page of the skill says the same.
- [ ] The skill validator passes.

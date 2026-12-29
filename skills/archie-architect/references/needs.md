# What the flow needs

What a skill that keeps plans must have a place for, so that this flow runs in it from the first idea to the last merged slice. Files under `.archie/` and the repo's own docs already cover all of it.

## The needs

**Places**

| Need | What it holds |
| --- | --- |
| Planned work | a body of work, from a rough intent to a full description of what to build. It can hold smaller planned work in build order, each piece waiting on the one before it, or the buildable slices it is cut into |
| A buildable slice | one outcome that is built, shown and reviewed on its own. It belongs to one piece of planned work and can wait on other slices |
| A decision | one choice and the reason for it, kept after the work that led to it is finished |
| A term | one word of the project's language and what it means, kept the same way |

**States**

| State | True of planned work when | True of a slice when |
| --- | --- | --- |
| In planning | it is being worked out, or waits for its turn to be | |
| Ready to build | its slices are written and none has started | it is written and not started |
| In progress | it is split into smaller planned work, or its first slice has started | someone is building it |
| Ready for review | its last slice is built | it is built and waits for a person |
| Done | | its outcome is proven, or a person accepted it |

One place may serve two needs, and one state both kinds of work, when the two can still be told apart.

## Answering whether a setup fits

Load the installed skill whose description says it keeps plans for any work; when several do, ask the user which one they mean. Put every need above to it, against what the user has set up there today. With no such skill, say that plans are kept in files, which fit.

Report one row per need: the need, and the place or state that takes it, or **missing**. For each one missing, say in the words above what to add. Changing the setup is the user's.

Done when every place and every state, for each kind of work it is true of, has its row.

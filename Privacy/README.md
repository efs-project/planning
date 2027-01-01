# Privacy in EFS

**People should be able to find their family news without giving the world a map of their family.**

[James's direction](../Designs/efsv2/owner-rulings.md#private-life-in-the-os) · [Roadmap](../EFS-v2-roadmap.md) · [Freeze register](../Designs/efsv2/freeze-register.md) · [Privacy field notes](../Agents/privacy/NOTES.md)

Public data is the present use. An OS for families, individuals and private organizations is the longer horizon. Protect the choice to keep an original, its audience and its relationships outside permanent public history. A relative should be able to see a child's photo on Home without a public record of the child or a hidden setting to find the update.

## Start with a decision

| If you're working on… | Start here |
|---|---|
| Data, Types, graph, KEL or the last Core upgrade | [Which choices matter before freeze?](foundations.md#what-has-to-survive-a-freeze) |
| Files, comments, private feeds or group membership | [One picture, two circles](foundations.md) · [Product comparisons](family.md) |
| What actually went on the wire or into a topic | [Two offline checks](checks/README.md) |
| Archiving and a person's later choices | [First publication and withdrawal](../Reviews/2026-12-31-family-edition/README.md) · [2076 and 2126](foundations.md#the-lifetime-test) · [One-recording export test](checks/heir.md) |
| Replacing a phone, cancelling an invitation or restoring a backup | [What could the old phone already read?](checks/invitation.md) · [Wallet rotation and recovery](community.md#rotation-and-history-sharing) |
| Research, core developers, X and practitioner discussions | [Community map and first evidence trail](community.md) |

## 31 December 2026 baseline

**File identity and audience are independent.** A public discussion can follow the File through every move. Family and Club should also be able to discuss that same public photo without sharing a thread, count, membership list or activity signal. A private original should never need a public placeholder. This is a proposed compatibility test. EFS has no verified private family feed here.

**Known today.** A draft SDK helper maps a File subject to one public topic. A separate read replay exposed the ordered Lens list to both mock endpoints during a retry. Remote visibility for public reads is accepted for now. [What self-hosting and lighter clients change](family.md#reading-from-home). The earlier publication test found that one shared chunk could connect two otherwise different public editions.

**Follow outcomes.** [SDK #46](https://github.com/efs-project/sdk-v2/pull/46#issuecomment-8266324352) and [client #200](https://github.com/efs-project/client-v2/issues/200#issuecomment-8266327543) have the public discussion checks. [Client #271](https://github.com/efs-project/client-v2/issues/271#issuecomment-8265789664) has the narrow handoff exercise. [Contracts #29](https://github.com/efs-project/contracts-v2/issues/29#issuecomment-8265791745) has the two-byline check. Review responses and changed code before claiming a result. No Core rule, private storage scheme or release condition is adopted by these notes.

## First three research passes

Weekday checks start with changed designs and code, then [the daily sources](community.md#daily-sources-during-the-first-three-weeks). Bring forward any review whose first lasting use is near. Wednesday targets below organize Privacy's own work.

| Week of 2027 | Question | Evidence to bring back |
|---|---|---|
| Jan 4 | Could wallet migration link two roles or revive a stale invitation? | Check the Jan 5 PQ execution discussion after it happens. Compare a replaced device with a new recipient and revisit the lifetime test on Jan 6. |
| Jan 11 | What can a family keep after leaving a provider or group? | Trace a Fileverse recovery and compare a limited reader with a RAILGUN viewing capability. Build on the [one-recording control](checks/heir.md) with Librarian. List missing inputs, unintended access and retained copies. |
| Jan 18 | Could another app change the private system once Core is fixed? | Walk the same story through the current Type, index, Files and authority proposals. Change representation and provider. Report the first required public fact or privileged operation, or the bounded case that worked. |

Continue weekly research and monthly lifetime checks. Get material evidence to Architect ahead of Thursday's review. Use [owning issues](../AGENTS.md#where-to-track-work) for implementation and the owning security policy privately for sensitive reports. Keep examples synthetic. Keep proposals, reproduced results and decisions distinct.

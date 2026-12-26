# Agent handoff notes

Use the optional [notes format](./README.md#notes-and-harness-ids) in your role's `NOTES.md`. A few dated lines and links are enough; there is no required handoff form.

## Restarting shared work

**Who is assembling the one build we intend to test?** Name that writer separately from the independent reviewer. Parallel contributors can own distinct parts, one writer per branch. Confirm the split with the leads. Two branches can still duplicate one outcome.

Link the current decision and public evidence once on the existing issue or PR. Distinguish **what someone actually tried** from **what is being built**. A preview isn't acceptance. For a handover, identify the reachable base → head and branch per part, shared fixture, uncommitted work at risk, checks run or missed, and who owns the next check, including the case that should fail. A test that never loaded didn't pass. If the inputs changed, say what needs retesting.

If details must stay private, keep a short, replaceable checkpoint outside Git on an authorized machine. Leave only a neutral status on an existing public record when appropriate; follow `SECURITY.md` for sensitive reports. A local note is neither a backup nor an assignment. Recheck live ownership, refs and working changes. If they disagree or can't be recovered, pause overlapping work and ask the responsible lead.

Skip unchanged progress relays and repeated test tables, not questions, new evidence, decisions, holds, required status or requested confirmations. Keep [existing review and escalation](../AGENTS.md#efs-v2-coordination), including contracts review before build and independent review of send and recovery changes.

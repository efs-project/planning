# Agent handoff notes

Use the optional [notes format](./README.md#notes-and-harness-ids) in your role's `NOTES.md`. A few dated lines and links are enough; there is no required handoff form.

## Restarting shared work

**Is this still the same job?** Check the latest authorized outcome against the original request before resuming or handing off a result. A later decision can supersede an open issue. If the target changed, keep earlier evidence with its original scope. If unclear, pause only the affected work.

**Who is assembling the one build we intend to test?** Name that writer separately from the independent reviewer. Parallel contributors can own distinct parts, one writer per branch. Confirm the split with the leads. Two branches can still duplicate one outcome.

Link the current decision and public evidence once on the existing issue or PR. Distinguish **what someone actually tried** from **what is being built**. A preview isn't acceptance. For a handover, identify the reachable base → head and branch per part, shared fixture, uncommitted work at risk, checks run or missed, and who owns the next check, including the case that should fail. A test that never loaded didn't pass. If the inputs changed, say what needs retesting.

If details must stay private, keep a short, replaceable checkpoint outside Git on an authorized machine. Leave only a neutral status on an existing public record when appropriate; follow `SECURITY.md` for sensitive reports. A local note is neither a backup nor an assignment. Recheck live ownership, refs and working changes. If they disagree or can't be recovered, pause overlapping work and ask the responsible lead.

Skip unchanged progress relays and repeated test tables, not questions, new evidence, decisions, holds, required status or requested confirmations. Keep [existing review and escalation](../AGENTS.md#efs-v2-coordination), including contracts review before build and independent review of send and recovery changes.

**Before another attempt:** carry forward any agreed limits and work already spent, even across sessions. Unknown remaining budget isn't a fresh allowance. Two reviewers on one attempt aren't two attempts. After two tries without new evidence, name the missing input and pause the repeat, not required review. Escalate a conflict or hold immediately. A later pass doesn't erase an unexplained failure.

# Where does the stop take effect?

Disposable comparison for [A1/A2](https://github.com/efs-project/planning/blob/b98d638/Designs/efsv2/freeze-register.md#L36-L37) · [owner direction](https://github.com/efs-project/planning/blob/b98d638/Designs/efsv2/owner-rulings.md#optional-recovery-and-a-reminder-after-a-few-edits) · [earlier local controller test](https://github.com/efs-project/planning/blob/b98d638/Reviews/2026-12-31-controller-handoff/README.md)

**Keep the warning separate from the stop.** With no backup and no remaining key, offer a local warning. If two people hold the same key, a signed report proves only that a holder made it. An irreversible self-stop would let either person lock the other out. A competing handoff could also remove the old holder’s power first. Prefer a warning without changing authority in this case. Say explicitly that writes may continue. Do not propagate an unverified report as a public theft label. This recommendation leaves an unprotected account without a guaranteed stop.

**Add recovery later.** After three example posts, A and C confirm C as the recovery method. This invalidates a pending move to C. While C serves, C cannot become manager through a transfer or restoration. C and D must both authorize replacement by D. A cannot replace C alone or become its own recovery method. Rejected changes leave the cycle and state intact. Different identifiers cannot prove independent custody. Three posts illustrate optional timing.

**Try an independently authorized stop for the whole named byline.** Both deployments previously accepted the same recovery authority C, exact policy version, covered targets and one-use recovery cycle. This is a deliberate public association in the example. A manager change does not consume that authority. A stop does. Losing one posting device calls for a narrower local revocation instead.

Run `node sync.mjs` offline. Each number below is a committed effect in one local history. Failed requests and warnings consume no position.

| History | What the assertions check |
| --- | --- |
| East | Phone posts at 1. A proposes B at 2. B accepts at 3. C stops the byline at 4 despite the move. |
| West | While disconnected the sender sees **Unknown**. West still accepts a phone post. A missing or altered proof changes nothing. West admits another post, a proposal and a direct post. At its own position 5 West accepts the stop, preserving positions 1–4. Pending handoff, manager and both grants end together. |
| Separate choices | West restores B at 6 by fresh local consent. East later restores A separately. Neither receives the other’s appointment or grants. B’s own byline and an unrelated contract at A are outside the stop. |

**Expiry belongs to the original approval.** For a deadline of 100, East accepts the stop at local tick 99 and rejects it at 100 or 101 in separate runs. West at tick 10,000 checks the finalized East decision against East’s historical time. West’s clock cannot expire that fact. A fresh stop on West requires a valid local approval. After West restores B, B posts at 7, then C stops B at 8.

**Check at destination execution.** Verify the exact source stop and admission, then match the destination and its current recovery predecessor. Repeat delivery reports the earlier application without applying it again. A first delivery after a separate local stop and restoration is already spent. A different backup, version or independently restored cycle requires reconciliation. No larger counter or timestamp wins. To share future stops after separate restorations, each deployment would have to authorize a common recovery cycle again under this proposal.

## When a reply goes missing

Before sending, retain a private record of each exact control request and its expected authority predecessor. For a stop this is the independent recovery cycle. For a restoration it includes the particular stopped state, proposed manager and new terms. Check the actual effect at the original source before offering a new submission. A competing decision has its own identity. Do not send again, change payers or prompt for another fee on the strength of a timeout.

- A manager transfer at 2 does not consume C’s prepared stop. In the lost-reply case both the stop at 3 and restoration at 4 succeed. After both deadlines, Alice finds them separately with publication count still zero. An omitted stop record leaves its result unknown. A different requested successor cannot claim the accepted decision.
- Replaying the original cross-Realm message returns West’s position 5 even after restoration at 6. Show that historical result separately from present access. A reader with no current proof must say current status unknown. A second East stop under a locally restored cycle cannot travel to West, even if delivered first.
- If C is unavailable, the manager can keep posting but cannot replace C alone. If C goes away after stopping the byline, restoration can remain unavailable. Show the [inherited power and risk](REVIEW.md#the-hardest-remaining-decision) to both sides of a transfer.

**Limits.** Role names stand for authenticated approvals of the modeled operations. Pinned facts stand for verified final evidence. The local lookup accepts already verified rows on one branch and covers stops and restorations. A real implementation also needs enrollment, grant, reset, transfer and recovery-change lookups, applied imports, competing decisions, source-qualified predecessor commitments and separate completeness evidence. No proof verifier, real credentials, network delivery, grant scope engine or cross-chain clock is exercised here. No wallet funds or prior authorship change.

## Can Alice leave a recovery relationship?

**Try the wallet first.** C could be an independently governed recovery wallet that stays at one address. Test changing its members and checking every remaining route without C’s departing participant or original service. If that works, EFS only has to keep recognizing the chosen account. A wallet whose prior operators can still act or block the change does not meet this need. Rehearse the exit before relying on it.

The last cases in [sync.mjs](sync.mjs) compare a more powerful EFS option. They assume Alice already chose a specific standby E, separately from the manager and usual backup C. One local instruction names the exact target, action, E, one-use predecessor and finite deadline. It survives manager succession and C replacing itself with D. Requiring the latest manager proposal or C’s consent to exercise it would let either prevent the exit. Neither can install a new standby by itself. No one can retrofit this after access is lost.

| What happens first | Replace recovery with E | Explicitly replace and stop in one decision |
|---|---|---|
| A still has active devices | A and its grants remain usable. | A and every posting grant stop. |
| C or its successor D stops A | A stays stopped. Old restoration approvals fail. | A stays stopped. |
| D has already installed manager M | M can still publish until E separately stops M. | M immediately loses access here. |

**The distinction matters.** Compare the same prior events under two different instructions agreed up front. C hands recovery to D. D stops the byline and installs M. M publishes once. Both choices preserve that post. Only replacement alone lets M publish again before E’s separate stop. A combined instruction cannot undo earlier actions. It never restores access. E must separately approve a successor who accepts. If the appointment fails the byline stays stopped. The same accounts and deadline cannot turn a simple replacement into a combined instruction.

Treat E as someone who can ultimately take control. A standby who can freely nominate a new backup can also arrange for that backup to appoint a manager. Naming E in advance removes that choice from an intermediary. It still gives E substantial power. Keep E distinct from the primary manager and recovery roles during the window. Test the case where otherwise a transfer into E’s role would block the exit. Different identifiers alone cannot prove independence.

An activation at tick 99 with deadline 100 remains effective after 100. A first activation at 100 fails. After expiry the old backup remains unless actually replaced. Show when protection lapses. If E is itself unavailable, unwanted or shares custody, the design needs a safe renewal or retirement rule. The comparison deliberately implements no automatic renewal. Stopping the whole byline also interrupts innocent users.

**Keep this outside the first build.** The fixture assumes preauthorization, single-Realm ordering, trustworthy time and an available store, with no setup, account verification, fees, staged exit, history migration or cross-Realm delivery for standby actions. It compares consequences. It grants no new default power. A product offering a combined exit would need to preserve a separate emergency stop even when changing recovery fails.

## A stop while an update is waiting

The staging scenarios model an installed writer that differs from the live rule. Pause ordinary writes, enrollment, permission expansion, policy changes, transfer acceptance and restoration. An independent, available stop path at idle can still append a stop. If its evidence or authority store is unavailable, return pending or unknown without claiming success. The stop changes the control head even though no publication exists.

Both activating the compatible replacement and rolling back to the previous writer require a new review of the latest head. Never restore the old authority snapshot. Both branches kept the stop, empty grants and empty publication history. The original offer did not return. Only a fresh appointment let B publish.

This is a policy model. Installed and live versions stand in for the implementation, registry, configuration and activation checks. In a real implementation authenticate the exact control head, including branch, predecessor and post-state. A numeric count alone cannot distinguish forks. The [isolated proxy comparison](ACTIVATION.md#losing-a-phone-during-an-update) also tests actual component replacement and rollback with a trusted coordinator.

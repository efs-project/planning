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

**Limits.** This is an executable policy example. Role names stand for authenticated approvals of the exact modeled operations. A pinned fact stands for a verified, finalized source record and its historical authority. Equality only checks that the supplied record matches that fixture. No proof verifier, real credentials, network delivery, contract integration, grant scope engine or cross-chain clock is exercised. The caller must still distinguish a past applied stop from current control. No wallet funds or prior authorship change.

## A stop while an update is waiting

The last two scenarios model an installed writer that differs from the live rule. Pause ordinary writes, enrollment, permission expansion, policy changes, transfer acceptance and restoration. An independent, available stop path at idle can still append a stop. If its evidence or authority store is unavailable, return pending or unknown without claiming success. The stop changes the control head even though no publication exists.

Both activating the compatible replacement and rolling back to the previous writer require a new review of the latest head. Never restore the old authority snapshot. Both branches kept the stop, empty grants and empty publication history. The original offer did not return. Only a fresh appointment let B publish.

This is a policy model. Installed and live versions stand in for the implementation, registry, configuration and activation checks. In a real implementation authenticate the exact control head, including branch, predecessor and post-state. A numeric count alone cannot distinguish forks. Check the actual writer, the pinned authority store and the applicable rule at execution. Carry this test into the integrated upgrade suite.

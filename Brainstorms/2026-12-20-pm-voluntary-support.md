---
agent: pm
date: 2026-12-20
status: reference
anchors:
  - area: client
  - brainstorm: 2026-12-09-pm-efs-foundation
---

# Help keep EFS open

**James's idea, Dec 20:** A person reviewing a batch of work might want to help maintain the commons they just used. Offer a voluntary contribution related to the network cost of saving that work. Publishing must work just as well for someone who never gives. [Client #205](https://github.com/efs-project/client-v2/issues/205) tracks a design comparison, not permission to implement, fundraise or designate a treasury.

**The question to test:** Does offering a chance to give at a moment of value feel helpful, or does it make a free public good feel like a toll road? [Wikipedia's appeal](https://donate.wikimedia.org/) is a useful analogy for the motive. It tells us nothing about how much an EFS user would give.

## What the person sees

Mock up one completed action, such as publishing a guide with five images, not six asks. Compare with today's uninterrupted Save.

1. **Give now.** The trusted client offers an unchecked “Show me how to support EFS after this save.” Checking it authorizes nothing. Only after the complete save is confirmed, let the person choose to review a gift. Show what it maintains, recipient and network, editable amount, additional fee, total extra cost and whether the payment is public. “Skip” and “Don't ask again” leave the result untouched. Never open a wallet just because Save finished.
2. **Give occasionally.** At the person's request, keep a private running suggestion on this device, separately per account, network and currency. No funds move. No balance owed. Clear or disable it at any time. Count each successful logical save once across parts, tabs, retries and recovery, or omit uncertain cases. Offer a single later review on demand. No address history sent to an analytics service.
3. **Give a fixed amount.** Compare one small gift chosen by the supporter against both suggestions. Someone who only reads may value the project more than its busiest publisher. Test a maintenance report as the invitation, outside checkout. No global donation button proposed.

For percentage suggestions, use only the original user-paid network cost, with a visible ceiling and rounding down. Label estimates. Never use transaction value, a gas limit, a worst-case fee cap, or the support transfer's own fee. Actual cost is only available afterward. Don't suggest a percentage on sponsored, unknown, stale or incomplete quotes. If the extra fee would eat the gift, suggest waiting. Never silently raise the person's budget.

## Why not one checkbox and one signature?

- Today [Files counts expected prompts](https://github.com/efs-project/client-v2/blob/42d305a3743d5377d3ec0f84be7b484e5f3a7b53/apps/web/src/apps/files/approvals.ts#L1-L15). Its [gas warning](https://github.com/efs-project/client-v2/blob/42d305a3743d5377d3ec0f84be7b484e5f3a7b53/apps/web/src/apps/files/gas-check.ts#L1-L12) checks selected limits, not an all-in price. [SDK batching](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/actions/batch.ts#L286-L296) maps each plan to the ledger with zero payment value. [Fixed-fee chains can take another path](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/actions/batch.ts#L86-L96). A gift would add a distinct payment. This is source inspection, not a wallet test.
- [Ethereum gas](https://ethereum.org/en/developers/docs/gas/) pays for execution. A bigger priority fee does not pay EFS. [Other networks can charge additional components](https://docs.optimism.io/stack/transactions/fees). An exact gift and a cap on extra spending are different promises.
- [Wallet call batching](https://eips.ethereum.org/EIPS/eip-5792) is worth revisiting only if the UX is honest. In an atomic group, a failed gift could undo publication. Without atomicity, the gift might succeed when publishing failed. Neither meets the independence test. Start with a separate voluntary review.

**Review boundary:** Keep the [ordinary wallet and guest paths](../Designs/efsv2/owner-rulings.md) intact. No extra calls or storage when off. No asks on reads, votes, automated activity or recovery. Neither a [View](../Reviews/2026-12-20-view-contract-v0.md), a document nor a publisher can set a destination or trigger payment. Invalidate review on any payer, chain, recipient or quote change. Rejecting or failing a gift never alters Save or its receipts. Unknown payment status means reconcile, never automatically resend.

## What would sustain the work?

A cheaper EFS should be a success even if it means smaller suggestions. Compare what reaches maintainers **and what it cost supporters to send it**. More useful than clicks: can people explain the total, skip easily, and finish the original task? If anyone thinks payment is required or buys influence, revise the design. If little reaches maintenance, drop the prompt.

- **Fund a result:** ask a sponsor to fund an independent restore of a public collection. Publish the instructions, gaps and second reader's result. See [Adopt a Shelf](2026-12-17-pm-archive-readiness.md#adopt-a-shelf).
- **Fund continuity:** invite recurring support for maintainer time, docs and compatibility work with a short public account of what got fixed. Compare a capped sponsor match without a public roll of individual wallets. See [funding options](../Grants/funding-income.md).

The [Foundation principles](2026-12-09-pm-efs-foundation.md) are useful constraints, not an established entity. No paid reach, moderation rights, privileged votes, badges of trust or protocol toll. Before real money, identify the actual recipient, control and recovery process, approved chain-specific payout route, use of funds and reporting. A publishing name is not payout authority.

**Next:** PM compares the three mockups with no prompt. V2 PM reviews wallet, recovery, accessibility and trust impact before any build decision. No release dependency, new contract or SDK request.

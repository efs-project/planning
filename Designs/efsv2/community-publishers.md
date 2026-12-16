# EFS communities: who can speak for a group?

**Status:** review — reusable templates, not new Core privileges or deployed contracts
**Target repos:** planning, contracts, sdk, client
**Depends on:** [[efs-foundations]], [[lens-spec]], [[posting-keys-and-copied-authorship]]
**Reviewers:** [[../../Reviews/2026-12-15-community-decisions#Design review|EFS v2 PM, Web Client / OS PM and specialist reviews]]
**Last touched:** 2026-12-15

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/governance

**Alice writes a guide. Two editors recommend her revision. Thousands of readers elect it as their front page. Alice still wrote it.** Another community can use the same guide, translate it or choose a different introduction. Neither controls the shared Topic.

## Problem

James wants communities that apps can reuse: a family's contributor list, a company desk, a moderation team, a DAO, a voter group. One client should be able to ask which guide applies, another why it was selected, a contract whether a particular game release was featured. A person with two devices should not become two people. A voter shouldn't receive the group's publishing keys.

## Proposal

### Leave the majority's front page, keep the shared work

The [[../../MANIFESTO#Who gets to keep the save file?|founder's test]]: can we disagree about the front page without starting our library over? See [[efs-foundations#One election, many front pages|one election, many front pages]].

| Question | Who answers? | Limit |
|---|---|---|
| What did people publish, and how is it connected? | **Graph:** authored records, revisions, links and statements. | Recording a claim doesn't make it true. |
| Which revision do we prefer together? | **Democracy:** this electorate under these rules, for a decision the publisher adopted. | The vote can direct that publisher. It cannot erase the losing work or claim the Topic. |
| Whose judgment do I use here? | **Lens:** the reader chooses which publishers to follow and in what order. | Changing my Lens doesn't change anyone's ballot, authorship or publication. |

**Proposed acceptance case (Humanode debrief §8).** At `/ethereum/`, a majority chooses Alice's guide as the community front page. Another editor recommends Bea's introduction. Both cite the same public tutorial. At fixed read blocks, a guest switches only their local Lens to that editor, then back. The front page and “why this page?” change Alice → Bea → Alice. Both times the exact tutorial link opens the same available revision with its original byline. Another reader following the community still sees Alice. No wallet prompt, new publication, copied library or recount is needed.

Listings may differ. Losing a vote is not losing a record; knowing its ID is not a guarantee that its bytes remain available. The fixed demo combined a ballot and a front page; it did **not** establish this exit test. [Client #122 tests the same principle with a name](https://github.com/efs-project/client-v2/issues/122#issuecomment-7758511218).

### Choose the smallest arrangement

| What someone means by “follow the group” | Use | Who authored what? |
|---|---|---|
| Show posts by our 12 editors. | **Roster Lens.** Adopt a versioned, ordered list of individual authors, within reader limits. | Each author still writes their own entries. A changed list changes whose work you see. |
| Give me the project's official answer. | **Community publisher.** Follow one contract Principal that can speak only in declared roles. | The group authored its selection; the contributor authored the selected work. |
| Show everyone's proposals alongside the decision. | **Both.** Read proposals through a discovery policy and resolve the official field separately. | Discovery never adds decision makers. |

The publisher need not vote. The voter need not publish. No group owns a name or prevents outsiders publishing their own positions. A restricted group on a public ledger is not confidential.

### Four independent questions

1. **Roster:** whose contributions should we display, and in what order? Declare who maintains it, whether it is pinned or followed, how ties/conflicts work and how to leave. Never truncate a large group and claim a complete answer. Use the publisher for a single official answer, not thousands of implicit Lens entries.
2. **Editors:** who may propose, admit, pin, publish, withdraw, deny or release, over which exact subjects, roles and Types? A writer allowed to select the guide cannot replace the ballot for the name. Admission to an editorial feed is not permission to publish as each member.
3. **Electorate:** who gets a seat, for which period, with what weight and power to delegate? A snapshot allowlist can suffice for a desk. A membership proof is not an editor grant. An address list is not a one-human guarantee.
4. **Publisher:** which EFS Principal issues the group's statements? Who can replace a decision, update policy, grant themselves access, recover keys or upgrade this contract? If a founder can override a loss, say **“Editor follows the vote”**, not **“Community controls this field.”**

**Default template:** one community publisher on the property chain, one pinned decision policy and only the narrowly scoped operations actually needed. A template describes observable behavior, not a mandate for four new contracts. Use existing EFS Types, references, binding heads and Lens reads. Keep eligibility, voting and organizational policy outside Core. A new deployment is not trusted just because it implements a familiar interface.

### A first template: a community desk

- A member publishes an exact revision under their own identity. The desk can select it using named editors, a threshold of distinct approvers or a [[living-elections|voting rule]]. Store evidence for who proposed, who approved, which rules applied and which revision was selected. A group byline cannot substitute for member evidence.
- Expose the publisher's **Realm-specific Principal ID**, authority policy/version and change history. The SDK checks the ID against the deployment. Do not pad a contract address as if it were a person's key. In the current native lane the caller at the ledger is the author. Sending all member votes through a single ordinary forwarding account would also collapse them to one voter in the existing counter.
- A grant names the group, chain/Realm, action, exact subject or bounded collection, allowed property or tag, result Type, time range and policy revision. A decision is bound to the same target and evidence. Check current role, expected head and current policy **when acting**. A stale approval for yesterday's editor set cannot select a new release today. Don't expose a catch-all group write method. Check all ways to replace a selection, including masking, releasing and upgrading.
- Resolve the chosen publisher under explicit reader policy, then the effective answer. A reader may choose another source. Return the exact result **and an explanation**: source author, group, authority and replacement rights, basis, rule, decision status, value and validity. Distinguish a literal, a live decision and a published snapshot. Never skip an unreadable authority or a mask.
- Preserve historic credit on departure. Revoking an editor stops future acts, not already admitted work. Separately release or replace a current group position. Withdrawing a publication is not releasing a binding. Export the source references, policy and evidence; a copy is not automatically a new community mandate.

### Identity is related, not interchangeable

A person's phone and laptop may act under separate scoped grants for **one** Principal. A company may appoint multiple independent people to act for **another** Principal. Both can reuse scope, approval, recovery and audit concepts. Neither an extra device nor an extra key creates a seat. Nor does one publisher collapse all its members into one human. Authenticate the actual actor for each role. No posting grant implies voting, recovery or delegation.

Compare [[kel|the earlier key event log proposal]] with [[posting-keys-and-copied-authorship|posting grants and copied authorship]]. Test a contract account as a local group or device controller. Do **not** assume a second deployment at the same address proves historical authority abroad, or that a group contract replaces portable key history. Preserve the signed source, historical policy and acceptance evidence separately from present control.

### Vote on a relationship

**Govern the publisher, never the Topic.** The community contract is an ordinary author. The vote controls only its own TAG statement about an item. The Topic is a shared [[efs-foundations#One place is enough|Schelling point]]. There is no tag owner, exclusive right to publish, privileged index or automatic priority in anyone's Lens.

Example: **Should the Arcade feature this exact release of Orbit?** Alice and the Arcade contract both tag release R with the same `/ethereum/arcade/featured/` Topic. The Arcade votes to withdraw. Its contract releases its own statement. Alice's survives; another group can tag R at any time. No community-specific copy of the Topic is needed.

| Result | Meaning for that group |
|---|---|
| Qualified Yes | Positive TAG, initially strength 0. |
| Qualified No | Explicit negative TAG (deny, numeric −1), if the question explicitly asks for a yes/no position. |
| Remove our position | RELEASE; no opinion. Not a No. |
| Tie, low turnout, pending, expiry or missing evidence | Report the actual status. No new tag implied. A separately valid incumbent must be identified, never inferred. |

For an endorsement-only question, declare **Yes / withdraw endorsement** instead: withdrawal must not imply a negative judgement. A vote against one game does not vote for another. To choose one featured game use a single property with competing release IDs; to feature many, use independent tag decisions. Later a community may elect a **typed score** or one of a published set of tag strengths. Votes, percentages and existing signed tag numbers are different units. Keep explanation, criterion and proof as typed data linked to the decision.

**Use ordinary tag reads and writes first.** The contract checks the current decision, publisher policy, exact Topic and item, and expected head before it writes. A caller can pay to apply the vote without becoming the author or choosing the result. Existing point reads, lists and Lenses see the published statement without knowing how the group voted.

**A tally is not a tag.** Show the decision and the last published statement separately if they differ. Time passing cannot erase a stored TAG: a later transaction must apply a change or release. Measure the delay and cost, including who pays. A separate list of pending proposals may help the publisher; ordinary readers must not need it to discover a tag.

**Keep placement and endorsement separate.** Today's `featured.poll.json` can move the current File to the top of a folder even after an edit. A TAG endorsing release R must never follow it to R+1. Neither grants execution rights. For a published TAG, test a Lens ordered [A, B] where A denies and B endorses: “Does my Lens endorse it?” is No; “Does anyone on my list endorse it?” is Yes. After A releases, both are Yes. Compare points and pages under the **same** question. [[../../Reviews/2026-12-15-community-decisions#Compatibility checks|Pinned behavior]].

### One substrate, different communities

| Use | What the group can choose | What stays independent |
|---|---|---|
| Encyclopedia or official documentation | Exact lead revision; elected translation per language | Byline, editing history and corrections |
| Software directory, store or View gallery | Featured releases, catalog inclusion criteria, or an endorsement under an identified review standard | “Featured” is not “legitimate”. A community endorsement is not an audit, install, execution grant or update permission. See [[../open-web-app-store/architecture]] and [[../web-client-os/app-runtime-and-direct-launch]]. |
| Moderation cooperative | Advisory on one revision or a policy edition | A reader decides filtering; other groups can disagree. Expiry isn't vindication. |
| Social network | Recommend a ranking recipe or default experience | Reader opts in; no silent source, code, Lens or system-setting change. |
| Corporation, DAO or competing constitutions | Publish a charter, editorial roster or preferred rules for voluntary adoption | Authority to enact a new constitution needs a separate authorized transition under the old rules. |
| Public funding | Rank project recommendations, including experimental quadratic allocations | Moving funds requires separate authorization and review. |
| Arcade or a game | Featured map revision or next season's ruleset | A game may lock the accepted value when a match starts. No mid-match rule swap. |

## Open questions

- [ ] Can independent readers prove which overrides remain, including upgrades and emergency paths, without trusting a pasted roster?
- [ ] Can the publisher apply changes in the deciding transaction, and who pays for delayed activation or release after expiry? Measure lag and cost.
- [ ] What evidence is needed for a second Realm to verify an old group approval after membership and keys change?

## Pre-promotion checklist

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [ ] At least one round of `#status/review` with another agent or human comment

## Implementation notes

Design only. [[../../Reviews/2026-12-15-community-decisions|Research, comparison cases and acceptance traces]]. No new Core action, standard ABI, deployment or authority approved.

Track implementation in [contracts #25](https://github.com/efs-project/contracts-v2/issues/25) and [SDK #66](https://github.com/efs-project/sdk-v2/issues/66). Below are design acceptance cases, not a second status tracker.

- [ ] **Contracts:** two editors and a separate electorate, with the group unable to override a governed key through another write. Prove a contract can use a qualified Yes and distinguish No from missing data.
- [ ] **SDK:** explain an individual contribution and a group selection independently. Exercise two devices, role removal, exact release vs moving head, opposing group opinions and incomplete TAG pages.
- [ ] **Client:** create a group desk for a guide, then reuse the same template for a game endorsement. A visitor can identify the actual author, inspect group authority and leave without losing links.

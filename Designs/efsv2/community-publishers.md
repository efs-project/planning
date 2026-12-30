# EFS communities: who can speak for a group?

**Status:** review — reusable templates, not new Core privileges or deployed contracts
**Target repos:** planning, contracts, sdk, client
**Depends on:** [[efs-foundations]], [[lens-spec]], [[posting-keys-and-copied-authorship]]
**Reviewers:** [[../../Reviews/2026-12-15-community-decisions#Design review|EFS v2 PM, Web Client / OS PM and specialist reviews]]
**Last touched:** 2026-12-29 — adoption first; [[../../Reviews/2026-12-29-community-adoption|implementation sequence and evidence]]

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/governance

**Alice writes a guide. Two editors recommend her revision. Thousands of readers elect it as their front page. Alice still wrote it.** Another community can use the same guide, translate it or choose a different introduction. Neither controls the shared Topic.

**Start a group:** [[#Governance in a box|Community contract templates]] · [contracts #67](https://github.com/efs-project/contracts-v2/issues/67). **Change how it votes:** [[living-elections]]. **Endorse or withdraw:** [[#Vote on a relationship]]. These are proposals; the fixed demo is not the kit.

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

### People publish their work. Groups publish their choices.

**First workflow, December 29.** James publishes a Wiki revision as JamesCarnley.eth. Humanode can choose it, not acquire it. James can edit again without moving the community's front page. Another group can choose a different edition. No one needs to copy the article or send it through the group's account. This is the priority James asked us to pursue; the mechanism below is under review.

1. **Publish as me.** Create File F and revision R1 or edit from a named parent. A second contributor can publish a different child of R1 under their own Principal. Both can be “edition 2”: keep the exact IDs. Save a durable reference to the personal publication even if the next step fails.
2. **Propose this edition.** A permitted proposer names the existing revision, destination, group and intended effect. They need not be the contributor. Show the old and proposed editions and who published each. Never imply the writer applied, gave permission or joined the group merely because someone nominated a public work. A proposal gives neither side the other's powers.
3. **Choose and apply.** An editor can adopt a working edition within their grant. A protected recommendation takes its own decision. A vote, even a winning one, is not a publication. After the authorized write, independently read what the group actually selected. Resume an interrupted proposal from the personal revision; do not save a second copy or silently retry an outdated choice.
4. **Read and leave.** “Published by Alice · Selected by Humanode” links to both pieces of evidence. Add “by vote” only with a matching applied decision. Keep nomination, approvers, and payer separate. Ledger publication credit is not proof of creative authorship, a legal license, or a claim that every linked asset is fixed. If credit is uncertain, say so. Don't give it to the group by default.

| Intended effect | Statement by the group | What changes later? |
|---|---|---|
| Place a working file | FOLDER(place, name) → F and HEAD(F) → R | Every name resolved through this same group's HEAD for F follows a new group edition. No personal HEAD moves. |
| Select one edition for a slot | PROPERTY(subject, key) → exact R | A new edition or a rename doesn't change it. Another slot can choose another edition. Check the revision Type and intended File, not just a nonzero record. |
| Endorse one release among many | Ordinary TAG on that exact release | Each publisher can change its own statement. No ownership of the Topic, install permission or endorsement of successors. |
| Issue the group's own statement | A narrowly authorized group publication, e.g. the ballot generated from an approved action | Credit the group for that statement and disclose the responsible role. No general “save as group” or arbitrary forwarding. |

**One working name per File per group in the first template.** This is a template guard, not an EFS naming restriction. The same group's HEAD is shared even across folders. Refuse a second ordinary placement anywhere in that group, not just in this directory. Track the active placement both ways. Compare the expected **revisions** of name and HEAD even if the values went A → B → A. Update placement, HEAD and tracking atomically. A removal releases only the matching working positions; a replacement must also check the displaced and incoming Files, or refuse it. A move must be explicit. Preserve revision history and all independent pins. If aliases are useful later, advancing one shared HEAD must be an explicit File-wide choice.

**The official answer isn't the visitor's composite.** A reader-first Lens can show Alice's R3 through the group's name while the group still selects R1. Read the group's positions under its verified Principal alone, on one checked Realm and block, and label the personal result separately. A released source may expose the next Lens author; a mask stops fallback. Neither result is a substitute group answer. A missing block or conflicting observation is unknown. If only the historical reason is missing, keep the verified selection and leave its reason unknown. If the group selects A, B and A again, match the resulting binding revision and publication, not merely the chosen edition. The first vote for A is not evidence for the second.

**Humanode pilot.** The proposed name locates an address home; opening it includes the verified group Principal in the visitor's place Lens without changing their saved Lens or giving the group ownership of the open Topic. [[owner-rulings#Humanode demo polls do not need migration|Start fresh]]: no demo ballot compatibility, history import or fallback. The original disposable proof governed only `featured`. A second [[../../Reviews/2026-12-29-community-adoption#Two decisions at one address|local rehearsal]] adds separate Theme and Wiki choices. Neither is a deployment. A protected selection remains an exact reference even when its bytes are unavailable. Do not substitute the latest article.

**Two elections can both publish version 1.** Look up a decision under the verified group in its Realm, the full property position (including subject and key) and the resulting binding version. Compare its publication and target to the actual binding. Even choosing the same revision for two positions must not let one vote explain the other. Show the count that authorized the decision separately from later votes. Distinguish which proposal a visitor can vote on from which choice is in use: competing proposals never give the last proposer automatic priority. Reserve generated ballot names **and File identities** within the publisher, not across the Topic.

**Beyond Files.** Start with exact work and a separate, scoped group statement. A club can recommend a game map, a community can recognize an App release, a journal can select a dataset. Each needs a checked target and its own consequence. Don't wrap every record in a File, or let a recommendation execute software. [[../../Reviews/2026-12-29-community-adoption|Implementation checks and limits]].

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

### Governance in a box

**The first useful DAO tool is a way to say “we recommend this” and let a stranger check who “we” are.** A chess club can have an address you visit, a charter you can read and a guide its members picked. An SDK team can recommend a different edition at the same shared Topic. The guide, its author and both communities are destinations in the same [[../../Brainstorms/2026-12-20-pm-web-of-contracts|Web of Contracts]].

The [[../../Brainstorms/2026-12-20-pm-governance-in-a-box|product brief]] asks for reusable tools. The presets and numbers below are design proposals for local tests, not standing governance rules. **Pass condition:** a second organizer can configure, launch and verify their own group from the same release without writing Solidity, contacting us, changing a client or inheriting the first group's authority.

#### Approaches

A roster is enough for a feed but can't issue one collective answer. A general DAO executor can do much more than select a guide, including things a voter never meant to authorize. Start between them: **one narrowly scoped publisher per group, with interchangeable ways of authorizing a decision**. An existing DAO can supply the authority later. No token, treasury, arbitrary calls, central registry or new Core permission is required. One setup flow does not require one giant contract, a factory or a shared upgrade key.

| Preset | Who can authorize this publication? | Example |
|---|---|---|
| Personal curator | One person acting directly, or one controller for a separate group address | My chess bookshelf; use direct publication as the control |
| Editorial team | Any currently authorized editor within that editor's scope | A help desk recommends a translated guide |
| Council | A threshold of distinct eligible approvers on exactly the same proposal | Two of three SDK editors select the docs edition |
| Democracy | An identified electorate under a published counting and activation rule | Chess members pick the league guide |
| DAO | An identified governance system supplies a checkable decision under its own rules | A cooperative votes with delegated or weighted power |

These are recipes, not five identity kinds. A DAO may use a council for docs and a direct vote for its front page. Give each mandate a separate scope. No preset confers a right over anyone else's work.

#### What an organizer takes away

1. **Configure.** Pick the chain and EFS deployment, charter revision, shared subject, one permitted action and the people or contracts in each role above. Preview a plain-language example of who can win, block, apply, release and change the rules, including the deployer and any upstream administrators. Separate a promise in the charter from a rule enforced by code. Surface public membership and ballot exposure before setup.
2. **Create and check.** Return a shareable [[../../Brainstorms/2026-12-20-pm-address-homes|address home]] and a portable setup record: template release and inputs, network, Realm, group address and resolved Principal, exact charter, policy version and dependencies, initialization receipts and where to read authority. Check installed code, configuration and effective privileges against the preview after setup. An incomplete setup is not a working community. The organizer can repeat the recipe with fresh participants; copying it carries no approvals or trust.
3. **Use and explain.** A guest can follow the group → recommendation → exact revision → original publisher, or the decision → rule → counter and electorate. A discussion can cite the proposal; comments and followers are not votes. Show a group's own statement separately from a third party's statement about it. A declared counter link is not evidence it counted this ballot. A missing guide, policy or tally does not become a negative vote.

#### One guide, two governments

Use one disposable Realm. Alice publishes **How to read a tournament ballot**, File F with editions R1 and R2. A personal curator sets a test Property such as `recommended-guide` on a shared Topic to R1. Now both groups use that **same subject and key**. Each has its own binding. A single-valued Property answers “which edition?”; ordinary TAGs answer “which guides belong on this shelf?” Neither the key nor the address route is a new reserved name.

| Local exercise | Chess club | Docs council |
|---|---|---|
| Configure | Five fixed accounts; founding proposal fixed at setup; direct public votes; three votes for the same choice qualify. | Three named editors; any editor can propose; two distinct current editors must approve that exact action. |
| Select R1 | Members choose between R1, R2 and no recommendation. Show 2–2–1 as unresolved, then 3–1–1 for R1. | One approval twice is insufficient. A second editor agrees on R1. |
| Apply | A nonmember pays. The club publishes R1. Change a vote afterwards: the current count changes, the recorded decision and published R1 do not. | A different payer applies. The team publishes R1, then separately approves and applies R2. |
| Leave | Guest picks club → council → club; sees R1 → R2 → R1 without changing a saved Lens. | Two editors explicitly release their selection. Neither the club nor the curator loses theirs. Alice's R1 still opens if available. |

**What counts as consent in this experiment?** Bind the proposer, group and Realm, active policy version, proposal/round, exact options or action, subject, key, File, allowed revision Types and expected group head revision. No substitution by path, caption or newer File HEAD. The club admits one ballot with a fixed menu at setup; electing future agendas is a separate power. Direct votes go from each member to the counter. The council can consider concurrent proposals: the first valid application advances the head and invalidates stale alternatives. No implicit installer override.

**Apply is a separate transaction.** Anyone may pay; nobody chooses different terms. Recheck the live rule, support and expected head at execution. Verify the record is a revision of F. Require a fresh, unconsumed decision and atomically record qualification evidence and any group write, or neither. Capture the exact inputs, counts or approvers, applied result and resulting head at this action, not just a link to a mutable tally or end-of-block state. A new proposal needs fresh authority. A tie, insufficient support, unreadable evidence or failed write leaves the prior publication intact.

**Consent defaults for the local exercise:**

- An editor can revoke an approval until execution, including after the second approval. Each proposal names a last valid block; check support and expiry when applying. Chain order decides a race. Try revoking the second approval before application and retrying after expiry. Neither attempt writes. An expired proposal leaves its predecessor in place.
- The club uses the count **at application**, not a count reconstructed at a later deadline. Its founding mandate also has a last valid block. A qualified “no recommendation” releases an existing selection. On a never-used key it records the decision without writing a binding. Either successful application consumes the mandate. Subsequent votes can change the counter but cannot reopen the mandate. No negative or mask. This is a one-shot control, not a fair closing-time election.

**Handover test.** For the council only, two current editors may replace one editor with a distinct new one under a separate proposal. This changes the policy version, not the group Principal. Queue a guide selection before replacement; even with two old approvals, it must fail afterwards. Require fresh approvals. Prior decisions still identify the old council. Test a changed charter text alone: it grants no new power. Disclose the lack of recovery if the threshold is lost. The club's fixed membership and single ballot are a control, not a sustainable constitution.

**Start with a known deployment and group address.** A guest with the kit reader must find the charter reference, policy, dependencies, current selection and decision evidence from there. The organizer's export helps reproduce setup; it cannot be the only way to find the rules. A missing document is a visible gap. Knowing a template interface alone does not prove it is the published implementation. If code, configuration or replacement powers cannot be checked, don't call the group self-governing.

**Two levels of verification.** Resolve the group Principal on that Realm at the same block as the Property read. For “from the club,” ask only that Principal, not the home listing's combined Lens. Add a competing publisher, then a newer R3. Neither overrides the club.

- A same-chain consumer that already trusts this publisher checks the exact subject, key, standing head, revision Type and File. It can use **what the group published** without recounting votes. Missing or wrong-kind data is not a selection.
- A guest checking **why** also verifies the policy in force and the matching application evidence for that head. Count distinct approvals or check the recorded support against the rule. State which code and evidence this relies on; a poster's explanation is not a proof. Missing historical evidence leaves the publication visible with the reason unknown. A live tally alone cannot repair the gap.

**Next choices, in order.** First compare a configuration-only local setup and its independent readback. Then let a second organizer use the same recipe unaided. Before production, prove repeatable agenda setting, safe succession, delays and liveness under [[living-elections#When a decision takes effect|protected handover]]. Follow with write-ins, direct-over-delegated voting, alternative gates and DAO adapters. A fixed test ballot does not replace the open nomination requirement for the first living election. Leave packaging, contract split, evidence encoding and setup interface to the builder's proposal; justify new permanent facts with a failing trace in the [[freeze-register]].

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

### Listing is not consent or a vote

**Additional example for review, not a change to the templates.** A club discovers a public guide, summarizes it and elects it as the default. The writer never applied for a listing. A second club rejects it. Can the reader distinguish authorship, a request for inclusion (if evidenced), the curator's claim, the ballot outcome, what the group actually published and what their own Lens chose? With permission to link but not republish, stop at a link.

Now replace the description and leave a prior catalog answering. Neither change should move the vote to another edition. An anti-spam payment is not proof of unique participation. A failed eligibility check does not mean someone voted against. Compare [the directory evidence](../../Reviews/2026-12-25-freenet-design-checks.md#a-directory-has-a-byline) with [SDK #66](https://github.com/efs-project/sdk-v2/issues/66) and [contracts #67](https://github.com/efs-project/contracts-v2/issues/67).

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

**Dec 20 evidence, not a kit test.** At contracts `92adebe`, [ten existing local checks passed](https://github.com/efs-project/contracts-v2/issues/67#issuecomment-7887717811): five for voting and five for contract authorship, Property reads, a competing author, release vs mask and original revision credit. [The example publisher](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/examples/OnchainProperties.sol#L20-L27) has no access control. [The Property helper](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/src/lib/EfsProperties.sol#L27-L42) doesn't enforce “revision of F.” [The counter](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/integrations/poll/src/GatedPoll.sol#L73-L118) allows retraction even when the gate cannot answer. Neither its current tally nor the fixed [most-votes projection](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/integrations/poll/src/PollEffect.sol#L163-L200) proves authority to publish or the three-vote rule. Never change fixed tie or zero semantics to run this experiment.

**Reader check, source only.** [SDK home](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/files/folders.ts#L2817-L2865) and [Property](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/tags/properties.ts#L426-L471) each select a block. Check a common basis or report the gap; do not infer that two calls to latest agree. Reuse [the shared snapshot work](https://github.com/efs-project/sdk-v2/issues/95).

**Community kit:** [contracts #67](https://github.com/efs-project/contracts-v2/issues/67) owns reusable setup and the two-group fixture. Related, independent work: [ordinary TAGs #25](https://github.com/efs-project/contracts-v2/issues/25), [open elections #26](https://github.com/efs-project/contracts-v2/issues/26), [decision vs publication #66](https://github.com/efs-project/sdk-v2/issues/66), [known link #92](https://github.com/efs-project/sdk-v2/issues/92), [address homes #199](https://github.com/efs-project/client-v2/issues/199) and [guest traversal #202](https://github.com/efs-project/client-v2/issues/202). The kit can start from a known group without solving reverse discovery. Below are design acceptance cases, not a second status tracker.

- [ ] **Contracts:** two editors and a separate electorate, with the group unable to override a governed key through another write. Prove a contract can use a qualified Yes and distinguish No from missing data.
- [ ] **SDK:** explain an individual contribution and a group selection independently. Exercise two devices, role removal, exact release vs moving head, opposing group opinions and incomplete TAG pages.
- [ ] **Client:** create a group desk for a guide, then reuse the same template for a game endorsement. A visitor can identify the actual author, inspect group authority and leave without losing links.

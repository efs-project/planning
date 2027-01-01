# Alice changes wallets and keeps her byline

**Status:** review
**Target repos:** planning, contracts-v2, sdk-v2, client-v2
**Depends on:** [[keys-and-accounts]], [[posting-keys-and-copied-authorship]], [[efs-foundations]], [[freeze-register]], [[owner-rulings]]
**Supersedes:** —
**Reviewers:** Joint integration review requested through @v2-pm
**Last touched:** 2026-12-31 · @keymaster

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/identity

**Recommendation. Keep Alice's original EFS publishing identity. Change who can use it.** Make the intended author explicit on every write. Use a stable wallet's own rules where those rules suffice. Add an optional EFS authorization path for an ordinary address moving to another account, independent stops and grants that need enforcement across apps. Record the decisions EFS relies on. A public catalogue of every device or a complete history of the wallet's internal keys is unnecessary.

This is an integration proposal for [A1 and A2](freeze-register.md#a--before-anything-has-to-last). Both stay open. [Reproduction and limits](../../Reviews/2026-12-31-controller-handoff/README.md) · [Current joint comparison](../../Reviews/2026-12-31-first-author.md) · [Owner direction](owner-rulings.md#an-address-is-the-name-a-key-retirement-should-travel-identity-belongs-in-the-kel-design)

**For builders** · [What changed after twelve independent reviews](../../Reviews/2026-12-31-identity-build/REVIEW.md) · [Scope, cases and ownership](../../Reviews/2026-12-31-identity-build/README.md) · [A stop through an upgrade](../../Reviews/2026-12-31-identity-build/ACTIVATION.md) · [A guest reading from before enrollment](../../Reviews/2026-12-31-identity-build/ROUTE.md). Use these defaults for a reversible build. The remaining questions below concern permanence and broader support.

## What Alice sees

Aim for one wallet approval on a simple first write, with no separate enrollment transaction. Alice first publishes with ordinary address A. A friend saves Alice in a Lens. Years later she changes to wallet B. It already has its own profile.

```text
Before                                   After a planned change

Wallet A ─────────► Alice at A            Wallet A       old authority ended
Phone ────────────► Alice at A            Phone          needs fresh approval
                                           Wallet B ────► Alice at A   when selected
Wallet B ─────────► B's own page          Wallet B ────► B's own page
```

The friend keeps one entry in the same place in their Lens. The old links, posts, file identifiers, selected revisions and filing choices still belong to Alice. B can choose **Post as Alice** or **Post as B**. It must never default an old draft to a different author. B's other activity stays on its original page. Anyone who sees the public transition can still learn that B controls Alice here.

**The screen before the first revealing request** shows the old byline, new controlling account, source, known people or apps able to act through B, grants ending, inherited recovery power and what becomes public. If B is opaque, say **Any route allowed by this wallet may control Alice**. Obtain both parties’ private agreement to disclose that association before the app contacts a remote validator or sends a public offer. This is separate from final acceptance. A failed transaction can still disclose the association. An unsolicited nomination proves no consent. An agent may prepare the comparison. It gets no permission to link personas, change control, publish, vote, spend or open protected content from read or draft access alone.

Offer three separate choices.

- **Move control.** Keep A as the address of Alice's home. A pending proposal leaves the existing manager in control. For the first build, end all EFS posting grants at acceptance and explicitly reauthorize wanted devices. Show the interruption beforehand. A later comparison can preserve specifically reviewed grants with fresh requests. A wallet owner change inside the same smart account alone triggers none of this.
- **Stop after loss.** Use a previously authorized recovery path independent of the lost account. First stop the old manager and existing grants here. Accept a replacement separately. If the successor fails to accept, show **Stopped here, no replacement yet**. Show other sources separately. With no remaining controller or recovery authority, keep existing work readable and say control may be lost.
- **Start a separate profile.** Leave A alone. Offer a separate context for the new profile. Never copy private Lenses, family access, backups, device grants or drafts on the strength of a public association. Distinct bylines can still be linked by observers.

A stays the address of the home. Moving control does not move money. For an address reported stolen, keep a warning on the old home and require a separately verified payment destination. Do not redirect payments automatically.

### Connect and add a device

**Connect** gets an account and chain from a wallet. It can reveal that account to the app. It creates no EFS registration. A [home can already have material filed by others](https://github.com/efs-project/contracts-v2/blob/92adebed/test/readers/Homes.t.sol#L35-L52) before Alice ever visits. Only count Alice's own verified acts as hers.

For one example source and an ordinary key, the [SDK calculation](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/protocol/keys.ts#L25-L43) gives these values. The author ID is the address padded on the left with 12 zero bytes. Keep the source alongside it. A contract account uses a different, source-dependent calculation.

```text
Home A      0x1111222233334444555566667777888899990000
Author A    0x0000000000000000000000001111222233334444555566667777888899990000
Wallet B    0x9999888877776666555544443333222211110000
```

On a fresh phone, offer **Use an existing profile** and **Start separately** before the first write. Locally saved profiles, a pasted home link or a pairing code can help find A. A name or code alone gives no authority. If this account already has suitable access, show **Posting as Alice · using B · on this network**. Otherwise offer **Add this device** from an authorized session. Review the home, new key, network, limits, expiry and public links before sharing the pair. Approve a separate posting key so Alice can remove just that phone later. Copying one key to two devices cannot provide independent removal. A new phone with no local history cannot reliably guess the right profile.

**On a borrowed device** offer temporary reading and drafting. Separate session exit from ending a permission. A new device asks separately before using a saved Lens or OS maintainer. Test [two people using one tablet](../../Reviews/2026-12-31-identity-build/CONNECT.md#before-someone-uses-this-on-a-shared-device).

**Accidental duplicate.** Connected B without writing? Switch back. Published as both? Choose the preferred home for future work and offer a local combined view. For a public link, preview what could remain discoverable and require approval from both homes. Keep each old credit, grant, vote and saved Lens entry in place. Linking two pages by itself grants no control. Never send a suspected pair to a matching service in the background.

### Names people can read

Follow the [display order](../../Brainstorms/2026-12-20-pm-address-homes.md) of ENS, EFS name, built-in label and address. Keep the full address and network inspectable. The [current client](https://github.com/efs-project/client-v2/blob/3b7b04e4a/apps/web/src/platform/account-names.ts#L68-L100) leaves the first two lookups unwired.

- **ENS.** Resolve a typed name for discovery. Check [both directions](https://docs.ens.domains/web/reverse/) on the relevant network for a primary name. Save the confirmed source and author in the Lens. If `alice.eth` [changes](https://docs.ens.domains/web/resolution/) from A to B, new lookups can find B. Old references stay with A. Even if B manages A, never borrow B's primary name for A. On a reported theft, distinguish the wallet's current ENS record from the EFS author's chosen label.
- **EFS.** Try **Edit profile → Display name** as a public, changeable label issued for A under its current authority. Allow duplicates. [Bob can also label A](https://github.com/efs-project/contracts-v2/blob/92adebed/test/consumer/DisplayName.t.sol#L563-L583). Show his label as Bob's choice when the reader's Lens uses it. A label that looks like an ENS name earns no ENS verification. A unique handle registry is a separate question.

### A lost phone and a stolen main wallet

[Recovery setup is optional](owner-rulings.md#optional-recovery-and-a-reminder-after-a-few-edits). Offer it early. If still unprotected after a few edits, show **Keep publishing if you lose your wallet** with **Set up recovery** and **Later**. Explain who could take control, what becomes visible and how to check the backup works. A dismissible reminder can use local progress. Avoid publishing a reminder counter.

- If Alice loses a phone with its own posting permission, the manager can revoke that permission. Her laptop still works. A queued phone post or preapproved renewal arriving after revocation fails. If the private grant references are lost, offer **End all EFS posting permissions here**. Re-pair the devices she still wants. No public directory is needed. Check separately for access through a wallet, synced credential or shared app key.
- If her main wallet is stolen, a previously authorized independent recovery method can suspend all existing access to this byline, even after a competing manager change. Restore to B separately. This only protects the EFS authority covered by the rule. A destination can show **Warning received** until it verifies and enforces the stop, then **Stopped here**. An unreachable destination stays **Unknown**.
- If the only key is gone, a report alone cannot authorize a stop. If Alice and a thief both hold it, either could sign a self-stop or try to establish control first. The [starting paper](keys-and-accounts.md) allows a final self-stop and risks permanent lockout. The [experimental path](../../Reviews/2026-12-31-controller-handoff/README.md) requires prior independent recovery and leaves an unprotected holder without that remedy. The [builder comparison](../../Reviews/2026-12-31-identity-build/SYNC.md) keeps an unprotected report advisory. A universal stop button would overpromise.

## The division of work

| Module | Interface and responsibility |
|---|---|
| Wallet | Authorize an exact request under its own rules. Own passkeys, signer sets, guardians, internal sessions, batching, fees and funds. An account call attests to the account. Claim owner-only approval or limited execution only with evidence of that path. |
| EFS admission | Decide **may this actor perform all these effects for this Principal here at execution?** Apply the same decision to every writing route. Preserve the named Principal, publication order and verifiable evidence of the answer. Refuse the entire request on any disallowed effect. |
| SDK | Prepare a named action, resolve a past attempt and read a named issuance at a pinned source. Return separate results for publication, authority then, control now, and listing coverage. Centralize policy verification and evidence handling here. |
| Client and agents | Show who gets credit, who acts, what changes and which sources are covered. Keep identity selection, filing, featuring, ranking, ballot eligibility and private access separate. Never silently substitute a wallet or public Lens. |
| Archives and copies | Keep enough authentic source material to verify the claims being made independently. Record the copier and source reference separately. A copied post conveys no control of the source name or authority to reproduce Alice's actions. |

**Why the extra EFS path earns its place.** A stable smart account can already retain a byline when its signers change. [The Safe exercise](../../Reviews/2026-12-31-chosen-byline/evidence.md) showed old posting modules could survive an owner change. [Two batches](../../Reviews/2026-12-31-chosen-byline/disclosure.md) showed that even successful wallet logs could fail to identify which approval produced a particular post. For account credit alone that distinction may be immaterial. For a limited grant, accept a provably exclusive enforcing path, an authenticated result bound to this exact execution, or historical replay. Otherwise withhold the limited claim.

An ordinary A moving to unrelated B needs more. [Current native execution](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerCore.sol#L156-L182) selects the caller. [Current signed execution](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerIngress.sol#L295-L319) requires the key for the named Principal. A profile alias leaves A in control and asks every reader to combine two histories. A full EFS wallet duplicates policy users may already have. The proposed middle path limits the EFS key event log to changes which actually govern EFS activity. An existing account can supply equivalent evidence without exporting its entire roster.

## Identity and control

Keep these coordinates distinct. Names below describe facts, without assigning field widths, tags or wire encodings.

- **Home.** Display the address and source. Resolve the precise publishing Principal under the source's historical identity rules. A is the original key Principal for this exercise. Contract Principals are Realm-qualified. Use the [joint first-author rule](https://github.com/efs-project/contracts-v2/pull/41) as a candidate. An account-authorized, admitted first use can settle an identity even at publication count zero. Display, evidence of a key, attempted enrollment or a third-party copy cannot settle it.
- **Authority.** The controller is a directed permission over one source and Principal. There is no reverse edge. If B already has its own Principal, it keeps it. Equal addresses, code bytes, labels or current signers cannot merge histories. If older key and contract histories already coexist, allow both exact histories under one address home and label them. Never combine their grants, nonces, votes or bindings. An unsupported account incarnation cannot authorize a new write.
- **Issuance.** Identify source and branch, ledger, publication ordinal and ID, action or leaf, exact admission and Record. Check both directions between that occurrence and the Principal's nonce. Two identical texts can be distinct issuances. A File's HEAD chooser can differ from the revision publisher.
- **Evolution.** Keep historical identifiers under their original rules. A new account format requires a versioned verifier and an authorized transition, without shortening new identifiers or reinterpreting old bytes. Preserve original evidence and renew its independent authentication while still verifiable. [Preservation review](../../Reviews/2026-12-31-forever-library/README.md) · [SDK #71](https://github.com/efs-project/sdk-v2/issues/71)

### Minimum ordered decisions

Per source and Principal, the reader needs the effective manager and recovery rule, controller version, grant reset version, each relevant grant's scope and generation, and the order of changes. Commit the prior state, applicable rules, exact subject, actors, scope, expiry, source and result. Index only the subsets actually needed. The diagnostic uses a separate ordered history and per-effect stamps. Equivalent information in existing admissions is acceptable.

| Transition | Check before applying | Effect |
|---|---|---|
| Ordinary first use | Account proves authority under the source rules and operation succeeds | Establish or reuse the precise Principal. No compulsory device setup. |
| Enroll managed authority | Existing account authorizes the name and policy. Verify the recovery method before relying on it | Establish an initial version. For the managed name fence every old direct and signed path, including the old address itself. No automatic escape by changing account code. |
| Grant, change or revoke | Current manager has the right to delegate these effects. Check the grant at actual use in the named context | Change its generation even before first use. Revoking one leaves independent grants alone. Rebuild old queued work under fresh approval. |
| End all posting grants | Current manager approves this subject, current control head, versions, execution and deadline | Advance grant reset and head. Cancel offers. Leave manager, recovery predecessor, publication nonce and old credits intact. The independent stop remains available. |
| Propose a move | Authorized by the current rule. Bind current authority state, source, successor, recovery policy, grant disposition and deadline | Create a pending proposal. A change to the reviewed control or grant state invalidates it. Ordinary publishing alone need not invalidate it. |
| Accept | Successor explicitly accepts the same fresh proposal. Verify the actual account policy, all required approvals and expiry again | Atomically replace the manager and advance controller and grant reset versions. No grants carry over in this build. Old requests cannot revive on a return to A. |
| Emergency stop | Previously authorized recovery rule, independent of the current manager and any pending offer | Immediately end all manager and grant routes, invalidate pending proposals and advance controller and reset versions. Earlier admitted effects remain. A later appointment requires a fresh decision by the recovery authority. |
| Restore | Recovery rule and proposed successor authorize a new version | Restore one manager with fresh grants. Restoring the same account never reuses a prior version. Without sufficient proof stay stopped. |

**Promotion rule.** If B was Alice's posting delegate before becoming manager, keeping all grants creates a surprise when B steps down. A *new* request can use the dormant grant even though older queued requests fail. Consume B's posting grant on promotion. After B steps down, require another explicit grant. Apply the same review to other independent roles without silently extending or removing voting rights.

**Recovery can outlast the relationship.** In this comparison C can stop a successor and authorize a replacement even after Alice moves. Alice cannot replace an unavailable C by herself. Require the incoming manager to see that fact. Compare a [preauthorized independent exit](../../Reviews/2026-12-31-identity-build/REVIEW.md#the-hardest-remaining-decision) before lasting enrollment.

## Write and retry

For every lane, prepare one reviewable plan. Identify the exact source, ledger, execution rules, intended Principal, actual actor or enforcing account route, allowed effects, authority reference and current versions, nonce, validity window, ordered actions and bodies, acceptance and index expectations, read conditions and the applicable anti-replay domain. Keep the submitter distinct. Preserve the original request preimage. Revalidate immediately before the effect, even when validation, stop and execution share a block. An off-ledger draft or wallet precheck cannot reserve a position.

- **One publication sequence per Principal on this ledger.** Look up the named Principal and nonce before deriving current authority. Match the exact historical digest to return the prior occurrence, never a new permission. A different digest at an occupied slot is a conflict. Never infer authority from a high nonce. Control events need their own ordered evidence when they do not consume a publication slot.
- **New effect.** Require current authority under the same named Principal from planning through preparation, validation, effect and evidence. At execution compare the active grant generation, controller version, reset version and actual scope. Bind all effects, including indirect actions and each batch member. A POST grant cannot file, edit a HEAD, withdraw, set authority, vote, retract a vote or approve a mixed batch. A voting system must check its own voter identity and eligibility. A record of text alone never authenticates a vote.
- **Conflict or uncertain response.** Hold the attempt under source, ledger and named Principal's nonce domain across connected-wallet changes. Reopen the reviewed occurrence and compare digest, publication ID, ordinal, exact admission, leaf, Record and effect evidence. A receipt from B, B's nonce, a first publisher, or a move cannot settle A's attempt. A missing response is not permission to resend. After a conflict, refresh state and seek a fresh authorization for any remaining work. Keep an offline draft local.
- **Bound every new managed authorization in time.** Refuse fresh use at or after its deadline. An already admitted request stays admitted. Resolve [multiple attempts at the same slot](../../Reviews/2026-12-31-identity-build/CONNECT.md) independently. Use [separate control receipts](../../Reviews/2026-12-31-identity-build/SYNC.md#when-a-reply-goes-missing) even when no post exists. A stop can have succeeded and a successor already be active.
- **No partial success.** A denied or failed effect consumes neither permission evidence nor a publication slot. Treat any information sent during a failed request as potentially disclosed.

The test uses the named Intent route so the [retry comparison](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerCore.sol#L210-L260) and the admitted Principal agree. Replacing only the native caller during preparation would split those decisions. [Capability activation](https://github.com/efs-project/contracts-v2/blob/92adebed/src/core/LedgerControl.sol#L167-L174) and the [public evidence model](https://github.com/efs-project/contracts-v2/blob/92adebed/src/interfaces/Views.sol#L139-L177) still require joint design. No experimental profile number is reserved.

## Read, recover and copy

A guest starts at an exact issuance. At one authenticated source state, walk the named Principal's publication slots. Reconcile every publication and its leaves with the reverse lookup. Keep repeated issuances, old credit and current withdrawal status distinct. Preserve coverage of a particular source, range and predicate, including gaps. The [fixture guest](../../Reviews/2026-12-31-controller-handoff/Move.t.sol) covers single-leaf text PUBLISH only. It cannot establish completeness for all leaves, REUSE, all chains or every way an app might define a post.

| Reader claim | Minimum sufficient evidence | When it is missing |
|---|---|---|
| Alice published here | Trusted source, branch, ledger, historical identity rules and exact admitted occurrence under A | Withhold credit for that occurrence. Never substitute identical bytes from another publication. |
| This effect passed a POST-only check then | Authenticated, contemporaneous enforcer result for this occurrence under known code, configuration and permission, or equivalent replay | Keep established account credit. Report permission unknown. A current account signature check cannot repair missing historical evidence. |
| This exact credential signed | Independently checkable original request, domain, witness and a grant binding it to that actor | Withhold that stronger attribution. No evidence here identifies a physical device or human. |
| The control history connects these states | Ordered intervening authority changes, effective versions, rules and source order, or equivalent authenticated continuity proof | Preserve a self-contained earlier decision. Withhold continuity through the gap. |
| This wallet may send now | Fresh source-specific policy, current account verification, unresolved attempt checks and authorization for the full proposed effect | Hold the write. A historical receipt conveys no current power. |
| The listing is complete | Verified unbroken coverage of the named predicate and scope at the same state | Offer retry or show the covered portion. Never turn a missing page into absence. |

**What a guest should learn.** Alice posts the same invitation twice. A guest should be able to verify the second publication under A after a phone is revoked. For a claim of limited access, the guest should also be able to verify that a valid posting permission covered every effect of that second publication when accepted. Merely proving that some phone had permission that day would let an unrestricted action look like a limited one.

**Privacy check.** Give a fresh reader only the source proof and an authenticated decision for that exact publication, without a roster, device identifier, grant number, backup contact or original wallet service. Compare it with a publication of identical text using unrestricted authority. Only the first should prove limited use. Remove the decision and any equivalent proof. Both should keep verified credit with permission unknown. Repeat with a copy. The [earlier diagnostic](../../Reviews/2026-12-31-controller-handoff/cold.mjs) uses a credential and grant. The [new reader](../../Reviews/2026-12-31-identity-build/ROUTE.md) can check the enforced route without either under a separately trusted experimental checkpoint. Live trust, retention and disclosure still need validation. Compare what the proof adds to public setup, transaction inputs and events. Even one known eligible key can identify the likely signer. Never present this as proof of who held a device.

**Lenses.** Keep the chosen Principal once, with original priority, purposes and mask policy. Control changes need no replacement of the friend's Lens. Current curation and the public history of authorship answer different questions. Preserve non-visible decisions in a verified walk, or recheck earlier choices for later candidates. [Two complete window listings can hide the difference](../../Reviews/2026-12-31-lens-presence/boundary.md). Extra presence filters can stay disposable. No permanent bitset follows.

**Sync.** Bob can publish the same bytes in another Realm. A reference to the original must name its source, occurrence and proof. A source signature alone does not establish source acceptance. A shared Record alone does not prove copying. A destination that wants to assert the link must authenticate that pairing. Show Alice's verified original, Bob's separate local publication and any relays independently. Never replay Alice's bindings or grant Bob her permissions. Keep the historical wallet and enforcement evidence, acceptance rules and preimages, necessary ordered state, renewal material and independently authenticated checkpoints. [Evidence and offline reader](../../Reviews/2026-12-31-controller-handoff/README.md#what-the-offline-reader-checked)

A stop on one Realm protects it from its effective local order. Another Realm can show a sourced warning before recognition. Require that Realm to authenticate the statement, predecessor and its authority under a supported policy before enforcing it. Show divergent successors explicitly. Never use wall-clock arrival, a larger foreign counter or a first-seen mirror to choose a winner. No mandatory home chain or cross-Realm total order follows.

## Integration review

The [unchanged control and experimental path](../../Reviews/2026-12-31-controller-handoff/README.md) are comparison inputs. The test book models one already ordinary root in one Realm. It limits device posts to one exact text Type. It cannot decide whether a Type allowed by an application carries additional meaning elsewhere. No automatic ballot eligibility, funds movement or signer-level attribution follows. The manager and backup choices below remain proposals.

1. **Architect and contracts · [#33](https://github.com/efs-project/contracts-v2/issues/33), [draft #41](https://github.com/efs-project/contracts-v2/pull/41), [#29](https://github.com/efs-project/contracts-v2/issues/29).** Compare native and signed attempts for the same intended Principal at retry and admission. Specify settlement independent of nonce, migration of conflicting histories, changed account code, new formats, activation, direct and signed evidence, rule upgrades, costs and failure behavior. Carry the promotion test. Repeat with validation separated from execution and an independent recovery rule that survives manager succession.
2. **SDK · [#69](https://github.com/efs-project/sdk-v2/issues/69), [#95](https://github.com/efs-project/sdk-v2/issues/95).** The existing [plan](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/actions/plan.ts#L321-L329) and [writer](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/actions/writer.ts#L164-L173) derive a Principal from the connected account. [Authorship](https://github.com/efs-project/sdk-v2/blob/59327827/packages/sdk/src/files/authorship.ts#L112-L128) reconstructs zero authority fields on existing signed plans. Preserve old checks. Introduce a separately recognized named plan and reader only when the verifier and evidence are defined. Repeat the lost-response case with B connected and no original app database.
3. **Client · [#199](https://github.com/efs-project/client-v2/issues/199), [#201](https://github.com/efs-project/client-v2/issues/201).** Compare two clean guests and an agent opening either A issuance and B's own page. Walk through the preview, decline before first disclosure, then move, recover offline from A, and check pending drafts, private items, rankings and source warnings. An agent must explain an omission without changing the user's Lens.
4. **Privacy and preservation · [disclosure controls](../../Reviews/2026-12-31-chosen-byline/disclosure.md), [renewal](../../Reviews/2026-12-31-forever-library/README.md).** Compare setup, failed validation, first use, stop, regrant and export. Measure what the proof adds to what the public wallet already reveals. Test a package against independent finalized state after removing the original operator. Omit the middle transition, enforcer, signature and source page separately.

### Open questions before lasting use

- **Who can complete a planned move?** The [December starting paper](keys-and-accounts.md) gives appointment to the backup. Prefer a current manager and a consenting successor for an ordinary planned move, subject to any previously chosen recovery approval. Keep a backup-only policy available. A stolen manager can initiate a move under the first policy. Its successor must still be stoppable by the independent recovery rule. Surface this tradeoff for James before adoption.
- **What happens on loss?** Require recovery authorization to replace recovery itself once set. Prefer immediate protective stop, separate restoration, and re-entry of a mistaken or retired key only as a fresh appointment. Decide no-backup finality, the threshold, disclosure of recovery participants, delays, contested successors and portability before permanence. One publicly named backup in a test is insufficient grounds to mandate that model.
- **What must be public?** Prefer a verifiable scope result for ordinary limited actions. Require an individual credential only when the use case actually needs it. Decide how to prove execution without a public roster and what each independent reader must retain. A full EFS wallet, global device graph, universal identity ID or permanent Lens filter is not required by the current evidence.

**Review disposition.** The policy and guest contract are ready to guide a reversible implementation. The PMs own integration and work assignment. This review grants no release authority and commits no permanent data or signing format. [A1/A2](freeze-register.md) and dependent preservation and activation checks remain open. Keep the July [KEL](kel.md), [December draft](keys-and-accounts.md), [posting proposal](posting-keys-and-copied-authorship.md), [wallet standards and research](../../Reviews/2026-12-31-chosen-byline/sources.md) and [6529 comparison](../../Reviews/2026-12-31-lens-presence/README.md#what-to-borrow) as design inputs.

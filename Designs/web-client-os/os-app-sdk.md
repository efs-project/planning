# OS App SDK for hosted EFS apps

**Status:** draft
**Target repos:** planning, client, sdk
**Depends on:** [[app-runtime-and-direct-launch]], [[architecture-and-modules]], [[../sdkv2/web-client-os-boundary-pressure]]
**Owner:** @web-client-os-pm
**Reviewers:** @sdk-pm (2026-12-21, design review of 7baaf7c)
**Last touched:** 2026-12-25 — scoped point queries and bounded collections

#status/draft #kind/design #repo/planning #repo/client #repo/sdk #topic/app-model #topic/efsv2

## Problem

James wants an app to read EFS data and propose transactions even when it cannot contact RPC servers. An app author should only need the **OS App SDK** for these jobs. We want the same EFS answers as a direct reader, with the permissions, recovery and privacy of a hosted app.

The [January built-in](app-runtime-and-direct-launch.md#january-cut-achievements-inside-efs) gives us a first consumer. Today `client-v2` at `07d3efb9` gives trusted Files an `AppHost` with the tab's live reader, network, settings and save services (`apps/web/src/shell/apps.ts`). Passing that object through a smaller TypeScript type would still expose it at runtime. [Client #244](https://github.com/efs-project/client-v2/issues/244#issuecomment-7934909075) is the opportunity to establish the smaller boundary.

## Proposal

### One way in for the app

Keep the official `@efs/sdk` pinned once in the trusted client. Give app code a small object with typed operations and data it can use directly. An app developer writes the same call whether the implementation is local or later crosses a message channel.

```text
App controller → OS App SDK operation → trusted host adapter
  read   → official SDK session → verified evidence → product verifier → allowed result
  action → official SDK plan → Shell review → official SDK send and recovery
```

| Owner | Contract |
| --- | --- |
| Official SDK | Public EFS types, codecs, deployment and basis checks, evidence reads, byte verification, planning, submission journal and reconciliation. Direct clients and tools can still use it independently. |
| OS App SDK | App lifecycle, scoped read and action requests, results safe to disclose, navigation and cancellation. The host enforces scope, budgets and review. |
| Product | Its routes, how domain evidence is interpreted and what to display. For Achievements the trusted verifier serves both the App and [address home](https://github.com/efs-project/client-v2/issues/199). The Shell need never learn what qualifies for an Award. |

Reuse public SDK value types and pure helpers behind the interface where they fit. Re-export only portable values that earn a second consumer. No fork, private SDK imports or copy of every SDK method. An RPC transport shim alone would let an app choose arbitrary calls and read targets, and make the host reconstruct a user's intent from low-level traffic. Keep that intent intact. A missing generic evidence primitive goes to the SDK PM. A missing permission or disclosure rule belongs here. See [public SDK and private Kernel services](../sdkv2/web-client-os-boundary-pressure.md#public-sdk-versus-private-kernel-spi).

**Keep even a pinned session private.** In the SDK review candidate `fe86f23`, `packages/sdk/src/deployment/session.ts:125–180` lets a `ReadSession.read(step)` callback make arbitrary contract calls via `AtBlock.calls`. A block hash constrains when a read happens in chain history. It says nothing about which reads the app may make. Accept data only. Host code chooses the query, validates each referenced target before fetching it and checks scope again before returning any result, including a cache hit.

### Build this much in client-v2

1. Reuse `AppDescriptor.load → AppEntry.mount(host, scope)`. At the trusted `apps/achievements/entry.ts` boundary construct a **fresh** object containing only the operations granted for this mount. Bind the resolved source, current route generation and cancellation scope there. Keep SDK access in that adapter and its trusted services. No spread, cast or `Pick<AppHost>` as a boundary.
2. Keep a private TypeScript interface beside its first consumer under `apps/web/src`. Give the controller location, permitted navigation, scoped reads and one reviewed action when available. The View gets data and named callbacks. Keep translation and display helpers local. An unavailable operation is omitted or explicitly unsupported. No successful placeholder grants.
3. Keep the Files path and lazy loading intact. A trusted native built-in shares the page's JavaScript environment. This interface helps reviewers catch mistakes. It cannot contain hostile code or enforce network isolation.

### Trace a read and a write

**Read.** Open `#sep/~efs/app/achievements/event/<D>/award/<A>`. Both IDs are 32-byte Record IDs. Retain both even while loading or unavailable. A product call such as `readReceipt({event: D, award: A}, signal)` illustrates the shape. The host checks the bound target before I/O, limits the evidence it will follow and uses one verified read basis for related facts. The product verifier checks the exact Award under D, its admission and historical claimant. Show an address only with evidence for that association. Never infer it from A or the current wallet.

For a receipt use a [verified finalized session](../../Reviews/2026-12-21-achievement-and-home.md#minimum-sdk-contract-for-review). Retry another endpoint only at that hash. Keep [selection, named publication and other live occurrences](https://github.com/efs-project/sdk-v2/issues/69#issuecomment-7905324220) separate. A second publisher or later reuse cannot repair a missing admission. If the event rule cannot establish the claimant uniquely, return `UNKNOWN` with the missing fact. Do not scan the person's entire history.

**From an address.** Keep the raw address as the subject. Ask the official SDK for the possible key and Realm-qualified contract Principals at the verified source. Check each candidate's exact historical evidence separately. `openHome` at latest cannot answer that question. If one check fails, keep any verified match and label the search `PARTIAL`. Do not infer absence, merge identities or transfer an Award to today's controller. The [public derivation path](https://github.com/efs-project/sdk-v2/issues/69#issuecomment-7936008156) still needs demonstration. The exact link already supplies D and A.

Return only permitted bytes and facts. Preserve chain, Realm, ledger and deployment, exact Type, Record and reference IDs, historical author, named admission, acceptance and withdrawal evidence, block hash and height, finality, freshness, coverage and gaps. A provider's header alone cannot prove ancestry. Keep integer precision. Distinguish denial, unsupported, proven absence at a complete basis, `PARTIAL`, `UNKNOWN`, stale and conflicting evidence. Include a safe reason and recovery option. Withhold endpoint URLs, raw diagnostics, effective grants, private wallet state and journal contents.

**Check in.** The app asks for review of an exact event. Bind the source, Definition, Principal, effect, costs and deadline to that review. The host owns account selection, confirmation and one SDK `planActions → review → send → reconcile` path. Follow the [joint claim gate](../../Reviews/2026-12-21-app-delivery.md#3-claim-gate--client-and-sdk-leads-together) for durable ownership across tabs and plans and a final synchronous permission check immediately before calling the wallet.

The app receives an observation-only reference to its attempt. Teardown revokes observation. The host retains recovery responsibility. Keep local refusal, wallet rejection, uncertain submission, transaction outcome and independently verified Award distinct. No app-supplied calldata, signer or retry authority. Expiry alone never invites another paid attempt.

### How an app asks for data

**One question per operation.** An app asks “Did this address check in at this event?” A View can display the same answer beside an empty home. Neither needs a File, wallet, server, indexer or a copy of the rules. A general query language would make callers choose the evidence and account for every gap themselves. Handing out the SDK session would also let them pick unrelated targets. Instead start with private, typed operations. Share the execution rules, not a universal `query(string)` or one product's verdicts.

| Request | What the trusted host may read | What a negative means |
| --- | --- | --- |
| `readReceipt({event, award}, signal)` | The two IDs in this exact link and their bounded evidence. | Only this receipt was checked. No permission to search by address. |
| `readEventAtAddress({event, address}, signal)` | This displayed event and explicitly selected public address. Resolve the two possible Principals for this self-check-in profile, then their exact Awards. | Both proved absent here, at this block. Says nothing about any other event. |
| Later: page a collection | A named, pinned inventory or a known typed relation, in a declared order and within the host's budget. | A page with no hits is not a negative for the collection. |

**Execute one check.** Bind the host grant to the visit, network, reviewed edition and selection generation. Check it before I/O, after waits and before delivery, including cache hits. Changing X → Y → X ends the first X. A miss, timeout, cancelled request or unsupported operation cannot grant a broader read or authorize a send. The host supplies public facts to the controller; the View only renders. Keep the source and qualification attached to each answer.

1. Use the [same verified history](../../Reviews/2026-12-24-receipt-continuity.md) throughout: deployment, announcement, Realm, ledger and a finalized block hash H. A local rehearsal checkpoint must say so. A second read of `latest` is not a consistency check. New head? Continue at H, or stop and refresh the whole answer.
2. Authenticate the Definition once. Only for a profile with deterministic Award IDs and a single qualifying admission can the trusted verifier derive both targets and use first admission as a **locator**. Check the named publication, historical author, acceptance, event window, order and withdrawals. Use the same rules for a receipt link. Do not scan participants, infer a claim from a Binding or count a reuse as the original. No such shortcut for arbitrary third-party awards.
3. Return separate key and Realm-contract outcomes with exact IDs, source and block, plus coverage. A verified match survives an unreadable sibling as **partial**. Keep organizer closure separate from claimant withdrawal. A withdrawn Award stays visible; if we cannot locate the closure in relation to it, coverage stays partial. Two absences have no Awards to order. A conflict in the shared history invalidates the whole answer; a lost basis leaves no current answer. Neither may surface a winner. Only two proven absences produce “no check-in for this event.” Don't merge Principals or interpret this as unique people, attendance or an endorsement.

**Profile limit:** the check-in lab verifier 0.8.1 (draft 9) can check absence for the contract candidate, but authenticates only a direct key publication. A present contract candidate stays unsupported. The contract-only and two-positive cases in [client #244](https://github.com/efs-project/client-v2/issues/244#issuecomment-8080444942) exercise a *future* capable verifier; passing synthetic cases doesn't add that capability.

**Evidence and next check (Dec 25).** Local client candidate `9ee24f03` on `2f99dfd2` tests the grant and projection. A separate offline replay through the lab verifier on [retained evidence](../../Reviews/2026-12-24-receipt-continuity.md#what-i-checked-offline) matched the exact receipt, rejected the other history and made the same bounded record and admission reads with 1,000 unrelated admissions. These are verifier calls, not a network benchmark. No adapter is installed in the app. [SDK #95](https://github.com/efs-project/sdk-v2/issues/95) → [#69](https://github.com/efs-project/sdk-v2/issues/69): supply both targets and the historical admission by ordinal within one finalized read. Then compare both routes cold with Files disabled and no wallet calls. Never silently update an old event announcement to fit a new verifier.

#### From one event to a page

Scope → bounded candidates → checked facts → product decision → projection. Keep scope, evidence and progress distinct. Example: for “my check-ins at these twelve events,” pin the ordered event set and address. Check only a budgeted prefix. Say **“1 found; 4 of 12 events visited; 1 check incomplete”** with a continuation, not “1 total.” Exhausting the event set cannot heal a gap within an event. A participant roster, a featured list and all-time holder history are different questions.

For [Governance](https://github.com/efs-project/sdk-v2/issues/94) the source might be a known Type, field and Topic. Page the relation, deduplicate by election identity, apply the specified Lens and lifecycle predicate, then project titles and separately qualified tallies. A sparse filter may spend its scan budget before finding an open poll. Record **where scanning stopped**, not just the last hit. A continuation belongs to the approved source, H, query version, inputs, order and effective Lens. Reject mismatches. New grants and host limits still apply on resume. Never trust an app's cursor as authority.

Bound scanned candidates, fan-out, calls, bytes and time independently of page size. Share reads within a compatible [host session](../../Reviews/2026-12-20-view-read-sessions.md); no app-selected callbacks. An optional index may find candidates, not certify completeness on its own. Require a second consumer before extracting a shared executor or freezing a request syntax. No new onchain storage follows from this design.

### Prove the boundary before expanding it

- Exercise the real controller against a tiny fake host. Check its actual keys and import graph. No Shell singleton, session callback, RPC, wallet or Files writer in controller or View. Run one fixture through exact link, address home and an independent reader. Compare the permitted facts and basis, including a later account-kind change.
- Open the exact receipt with a remembered account. Observe zero provider calls and no Files code. Try a different source or out-of-scope ID and expect zero additional I/O. Navigate during a read. A late result cannot populate the next screen. Check cold Files separately.
- Change account or route during review, then test two tabs and reload after an uncertain send. Require zero stale prompts and no duplicate paid request. Use the [delivery evidence](../../Reviews/2026-12-21-app-delivery.md) and [permanence gates](../efsv2/freeze-register.md) already in force.

### Grow only where there is evidence

For a second app, extract the operations with identical meaning and test both consumers. For example, app logic could consume `records.read(ref)` through either a direct adapter or an OS adapter. Use the same public EFS value types and evidence fixtures. Only the OS adapter asks the host to resolve the scoped reference. Reject denied or unsupported calls explicitly, with no direct-network fallback. `readReceipt` stays product-specific. Keep shared code private in the client until independent consumers need a versioned package. Consider a separate repo only with a separate release and compatibility obligation.

For the first isolated app, replay the same fixtures through a versioned channel. Bind requests to the host-issued instance and grants, validate inputs and limits, recheck before effects and delivery, and revoke on teardown. Zero grants permit only supplied display data. Never inherit a caller's grants when composing modules. Defer transport machinery, persistent app storage, package installation and a public ABI until a consumer needs each.

### Upgrade the host without upgrading the app

**Proposed compatibility exercise.** Keep the exact app and helper bytes. Upgrade the host so it now understands a previously ignored background request. Compare what could actually run before and after. A new power waits for informed approval, including when an existing broad grant looks sufficient. Revoke before dispatch: no external effect. Give a guest no recovery or key-export route through the app.

Resolve request A in a second tab, start B under another account and deliver the old list with A but not B. Neither reopen A nor lose B. An answer belongs only to the original caller, account, exact action and live session. Repeat with [a skipped state migration](../../Reviews/2026-12-25-freenet-design-checks.md#upgrade-twice). A returning author can recover notes without inheriting old grants. These are later host tests, not a request to add background execution.

## Can a newcomer share a useful tool in one afternoon?

**Later experiment, not a January deliverable.** Give a developer outside
the team public game records, a local fixture and the SDK guide. Ask them
to build a read-only list and share an [inspectable preview](system-profiles-and-generations.md#share-a-tool-or-a-starter-kit)
with a guest. Time how long it takes that guest to open the list, starting
when the developer creates a blank project.
Record where they needed our help. If they need a server, their own RPC
connection, privileged host objects or an edit to the shell, name the
missing capability before adding another API. This does not expand #244.

## Open questions

- [ ] Which public SDK evidence survives the [#95](https://github.com/efs-project/sdk-v2/issues/95) → [#69](https://github.com/efs-project/sdk-v2/issues/69) review? Compare actual receipt and home fixtures before fixing any exported shape.
- [ ] Which read or action is genuinely shared by a second app? Keep candidate names private until that comparison.

## Pre-promotion checklist

Fill before requesting promotion. The human scans this rather than re-reading the whole design.

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [ ] At least one round of `#status/review` with another agent or human comment

## Implementation notes

Claude coordinates implementation through the v2 PMs. Route the first host interface and import diff, then the guest and recovery evidence, to @web-client-os-pm. Include the SDK PM for public API or writer changes. Reopen the boundary when adding authority, isolation or an independent release.

- [ ] [client-v2 #244](https://github.com/efs-project/client-v2/issues/244#issuecomment-7935960067) — native mount, scoped adapter and evidence. Link the implementing PR here.
- [ ] [sdk-v2 #95](https://github.com/efs-project/sdk-v2/issues/95) / [#69](https://github.com/efs-project/sdk-v2/issues/69#issuecomment-7936008156) — pinned evidence and historical claimant lookup. SDK PM supports the split. Public exports and the writer gate remain under review.

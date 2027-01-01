# The last subtitle and the family tree

Review input for [Discovery](../Designs/efsv2/discovery.md), 2027-01-01 · Onchain Querying. **Expected answers first.** These are acceptance cases for [contracts #31](https://github.com/efs-project/contracts-v2/issues/31), not new production results. No change to the roadmap, deployment or permanence decision.

## Meet without a directory operator

Give two unrelated apps the same shared parent and words. Neither has a catalog. Require identical canonical bytes and Topic ID for variants the pinned word profile equates. Show distinct IDs for distinct accepted lookalikes or different parents. Preserve the same chain-free Topic ID but independent contents and coverage on two Realms. A hostile first poster supplies an alias, a display name and a popular File with the same visible name. Remove the poster's site. A third guest must still copy, open and inspect the exact Topic without resolving the alias, rendering content, installing an app or inheriting a Lens. A new authorized writer must still be able to add a connection. See [links and names](../Designs/efsv2/links-names-and-reference-profiles.md).

## Start with nothing but the link

Give a clean reader one exact cut A, its Realm and an independently chosen source checkpoint. No app catalog, author list, Type names, captions vocabulary, cached directory or privileged index. Decode namespaces and witness paths, not titles.

1. **H**: A exists. Register a new Type referring to A's Type, without issuing it. Its definition relationship is visible from that Type, not a new subtitle on A. Installed, empty is distinct from a never-installed Type. A raw word equal to A in another Record is not an incoming Ref.
2. **J**: C cites A twice in a list and once in another field, plus one different track. Give the application no hints about C. At A it finds **one** new incoming G1 candidate, **two** D structural kinds (assuming both new), **two** member pointers and **three** matching occurrences. At C it finds four outgoing occurrences. With a page of one, pause between duplicates. Resume at the next wire ordinal; never reverse the inner order. Withhold the body on resume: keep checked evidence at the same basis, no claim of exhaustion.
3. **K**: second publisher reuses C, first withdraws; later both withdraw. One source Record throughout, two issuance histories, active counts 1 then 0. Three references survive. Neither those references nor a surviving selection prove continuing support. Reissue; no new structural posting. A missing byte carrier cannot erase the descriptor or prove a playable track.
4. **Heat**: place one million ordinary reviews on either side of C in separate runs. Then replace the reviews with one million distinct kinds. Measure the two kinds case with a companion C having only one relationship to A. From a known Type and path, unrelated kinds must not affect D member work. From just A, charge directory work too. Distinct kinds defeat the shortcut for finding an *unspecified* interesting thing. For Binding queries repeat with a known Principal behind strangers and with that publisher alone creating churn.

## One story, two communities, no heir

In one declared Realm use three cuts and **previously unknown contributors**:

| Cut | Accepted public evidence | Required answer |
|---|---|---|
| J1 | Author makes A. North publishes L citing A, South publishes R citing A. Each advertises only its own branch under its own name. | From A find L and R. From each, recover the exact A and the source publication evidence it cites, or report a credit gap. Neither inherits authority over A. |
| J2 | M is an unbound Record with just `parents = [L,R]` and `quotes = [L,L]`. Stop after one incoming member at A. | With L published before R in the same kind, newest first yields R then L. Resume without skipping L. From L: one candidate M, three occurrence sites in two path kinds. From M: four occurrences, two distinct editions, two parent paths to A, one shared ancestor. Don't count the quotes as extra parents. |
| J3 | Record U of an unfamiliar Type claims Z influenced M. V counters U with a citation of U. A newer reply N cites U via the same field. W claims M influenced Z. | From Z or M discover U and W by their endpoint fields. From U discover V in reverse. A generic reader can preserve the claims and replies, not infer truth. A compatible reader detects the **interpreted** cycle Z → M → Z without requiring forward references in immutable bodies. Don't erase W, follow forever or pretend V must reference Z. |

**Branch test.** Use different Work IDs with independent heads; each has no within-branch predecessor at first BIND and names A separately in sources. A reader may follow either, both or neither. Advance both heads, mask North's and verify no switch to South; a pinned L remains L. At J3 cold, follow A → L → **historical** selected(L) → each exact binding → history and current mask for North. Let a second Principal also select L; never treat it as North. Give A two issuances: only an exact occurrence citation selects the credited publication. Supply exact adoption evidence separately from creation evidence. Stop after one reply at U from either endpoint: N found, responses incomplete. Resume and recover V exactly once.

**Discovery test.** Reuse U under a followed Principal after a flood of the same Type. Its first witness and member pointer are unchanged; a watch on that Principal can surface it. Remove one parent page, omit an earlier byline proof, use a foreign copy with no local incoming association, and substitute another edition with the same title. Retain independently verified hits; do not certify an exhaustive tree, verified credit, local cross-chain reach or an edition match, respectively. Repeat from a fresh reader at J1: J3 must not rewrite the history.

## Minimum controls for any implementation

| Disturbance | Expected result |
|---|---|
| First mask; release; X → X (strength-only edit) → Y → X; same word in subject, role and target | No target from first mask. Three historical X selections, one current X. A merged mention has a union of location flags, not three rows. A member’s earlier admission never substitutes for its latest. Try X → Y → X in one publication; Y is historical, never the terminal state. |
| Higher Lens author binds Y, lower X; then higher masks, releases or cannot be read | Query for X must check higher even though absent from X selections. Respect mask mode; release falls through; earlier gap blocks. Reverse author order and vary 1/8/32/64 authors. Keep Lens-independent raw evidence. Seed from Bob's beach + clouds; Alice masks beach alone. Under Alice-first stopping masks, no intersection. With TAG mask fallthrough, Bob wins both. Unreadable Alice blocks either. Split Bob's two raw hits across Realms: no implicit join. |
| One all-dead page, one useful result next; change page size after prefetch; drop a page or omit a withdrawal | Empty first page advances. Next rank is consumed, not fetched. Missing evidence prevents the affected conclusion. Same-length substitution also fails independent replay. Refuse cursor swaps between anchors or audiences. Contradict a source on page two: retract even a page-one winner dependent on it. |
| Sponsor stops after 3 Type rows. Fourth row has no hit. Another payer resumes. Registration with zero new admissions, raced activation, return to previous layout | Old equality prefix alone is behind despite identical hit count. No progress from a forged cursor. No stale seal. Rebuild registration as well as publication facts. Return only after catching up. |
| 33 advertised locations, sole matching copy at 17. Then lose every host | Complete record inventory can coexist with zero available copies. A single reachable matching copy cannot prove inventory coverage. Keep [keeper discovery](2026-12-31-continuity/README.md) distinct from content transfer. |
| Frozen deployment; remove original index service and all app caches | Fresh independent reader reconstructs from verified retained facts. A dishonest mirror cannot certify a negative. A contract pinned to the old implementation does not automatically adopt a replacement. |

## Compare useful answers, not row prices

Start with [the December alternatives](2026-12-13-relationship-discovery.md#three-implementation-candidates). D differs from B+: it keys nested references by path shape, retains the raw role lane, uses every BIND with an exact head check (not entry into target), and does **not** require new constant-time live counts per kind. Price the counts as their own delta. Never apply the old entry-only optimization to the new admission-equality filter.

**Transparent accounting.** Let `r` count actual occurrences on first Record admission, `t` distinct typed targets, `k` distinct (typed target, source Type, structural path) buckets and `n` previously empty ones. Then `n ≤ k ≤ r` and `t ≤ k`. G1 has t incoming pointers. D visits r occurrences and logically appends k members and n first witnesses. Nine repetitions under one wildcard path still cost nine visits. Nine fields to the same target may require nine members and nine witnesses. Charge total path bytes processed, not just r.

A first BIND touches at most six logical buckets in D (subject / role / selected × global / acting Principal); a first mask four, a later BIND two, a later unbind none. Each touched bucket has one member append and at most one directory append. These are **logical projections**, not incremental slots, gas or a complete publication bill. Count physical sharing with G1 explicitly. For a cold shared-list alias, issue the first mask and a second role on the same subject in one batch. Expect one directory witness per subject scope, not zero or two. Interrupt replay after each individual mutation. Include first kind last in a large body, all-absent fields, many distinct paths and many new authors and purposes.

**Try sharing a prefix before buying another list.** For incoming values only, test D with an alias to the G1 target list while every candidate has the same single kind at this target. Keep that fixed-size kind key and witness. On the first different kind, freeze the shared prefix at the **pre-candidate** count. The divergent Record and all later ones use explicit per-kind suffixes. If that Record already visited the original kind, add it to the original suffix once too, even if it never appears again. A first Record containing both kinds therefore shares zero rows. No scan or copy of incumbents. The original bucket reads prefix then suffix by logical rank (invert both for newest). Other buckets have no prefix. Compare against unshared D with one million reviews then a caption, a first mixed Record, repeated elements, changes of order and interrupted switches. Charge extra checks, switch metadata and recovery; don't assume a net saving.

**Compare** G1 only; G1 + sponsored D; mandatory D (separate global, author and role costs); D plus current navigation, counters and issuer projections one at a time. Same **application effects** and cuts on independent fresh deployments, different signed obligations where necessary. A missing capability is not a cheap answer. Verify against a separate fold of the raw source first.

| Bill | Report separately |
|---|---|
| Writer | Registration vs first and later publications, ordinary file save/tag/edit, batch worst case, repeated refs, cold and hot keys, churn and failed capacity. Count fresh and changed state, execution, bytes and platform-specific charges separately. |
| Reader | Known point, complete direct neighborhood, newest useful result, 20 live results behind 0 / 1,000 / 10,000 dead entries, whole exhaustion and one Lens-selected result. Two independent contracts doing useful work; direct-RPC SDK calls, batches, bytes, local memory and resumptions separately. |
| Rebuilder | Steps and state per payer, total from verified origin, peak temporary storage, catch-up while arrivals continue, parity, atomic switch, failed switch, catch-up return. Repeat with frozen authority, fresh Type and external reader from zero. Name the payer and whether progress can fall behind. |

Pin code, VM, compiler, chain profile, workload, observation method and useful output. Use at least five independently reset, alternating paired runs; publish samples, spread, cold/warm conditions and refusal limits. Trace separately. Never scale a synthetic page count into an observed bill. Decide maximum incremental payer work and minimum useful contract reads **before** comparing. Test the same newcomer at an empty anchor, a saturated one and a boundary that strangers preload. Reject a design if prior traffic alone makes a supported new contribution unaffordable under the stated ceiling, unpublishable or unreplayable. If per-author statement access still grows with strangers, or a legal input cannot replay, reject that plan regardless of median cost. If current navigation alone fails under churn, price the narrow live shortcut before widening the whole writer.

## Logical check of the shared prefix

On 2027-01-01 a separate in-memory model matched a direct scan on all **37,449** ordered histories of length 0 through 5 over the following eight rows. Reproduce by Cartesian product **with** repetition. Each row is one new Record, letters are structural kinds at one fixed target; a blank row makes no reference to it. This is an exhaustive check of that toy space, not arbitrary inputs, wire parsing, gas, interrupted replay, live activation or contract code.

`[a] [a,a] [a,b,a] [b,a] [b] [c,b,a] [] [c]`

1. Oracle: order kinds by first appearance across rows, then site. For each kind take its first (row, site) and all row numbers containing it once per row.
2. Candidate: append every nonempty row number to the common list. Remember the first kind and first sites, plus a boolean “saw the original kind earlier in **this** row”. Until a different kind appears, skip the original kind's member appends. At first divergence seal the prefix before this row; if the boolean is set, append the row to the original suffix too. From divergence onward append once per kind using the suffix tail. Never go back to sharing later rows.
3. Compare the ordered tuples (kind, first row, first site, member list). Reconstruct the original list as its prefix plus suffix, or the whole common list if never split. A first mixed row `[a,b,a]` yields original prefix length 0, members `a:[0]` and `b:[0]`. A later `[b,a]` also adds one to each. Independent targets would each need their own split state.

## Evidence reused

From planning root, Node 26.12.1, rerun 2027-01-01. These are existing synthetic controls, **not tests of D or performance measurements**.

- [scan.mjs](2026-12-31-type-discovery-and-relationships/scan.mjs): 11 first admissions, 16 occurrences, eight pairs. Two surviving postings can hide nine occurrences. Equal count and order can conceal a substitution. Resumes inside a vector.
- [merge.mjs](2026-12-31-type-discovery-and-relationships/merge.mjs) and [continuity.mjs](2026-12-31-type-discovery-and-relationships/continuity.mjs): buffered rows, changed page size, retry and missing ranks; equal bytes, independent source cuts and missing intermediate history.
- [graph-check.mjs](2026-12-31-types-spec/graph-check.mjs): G1 candidates, sponsor takeover, creation-only Subjects and zero roles. [Original discovery research](2026-12-31-type-discovery-and-relationships/README.md) describes its own coverage and limits.

Run `node` followed by the path of each linked script relative to the vault root.

**Borrowed ideas, not dependencies.** [Web Annotation selectors](https://www.w3.org/TR/annotation-model/#selectors) help distinguish the exact item from the part being quoted. [VoID](https://www.w3.org/TR/void/) describes partitions by property; D adds navigable local evidence under a defined cut. [Nostr's reference tags](https://github.com/nostr-protocol/nips/blob/master/01.md) illustrate the utility of a small shared indexing convention. EFS must retain every declared reference occurrence, not just the convenient first match.

## Review record

- First independent pass — contract economics, query correctness and cultural lineage. Corrected G1 alias ordering, typed duplicate suppression, interrupted writes, frozen reverse rank, two-sided Lens qualification, dependent-result reset, independent fork coordinates and inbound replies. Kept issuer shortcuts and extra live counts as comparisons, not silently mandatory.
- Second independent pass — a fresh contract builder, SDK implementer and commons critic. Separated activation approval from a moving seal, contract sidecar from SDK replay, structural links from live statements and namespace from kind. Added the cold masked branch, independent arrival, first-different-kind and newcomer tests.
- Third pass — original specialists rechecked the revised text and controls. No remaining design blocker for comparison. Made U a Record, added a second reply and required exactly-once resume. These reviews do not approve a permanent layout or validate a deployment.

# EFS v2 — Owner rulings & notes (James)

**Status:** reference — append-only, dated ruling ledger. NOT a design: decisions/directions only. The design docs get updated to match separately.
**Last touched:** 2026-09-10

#status/reference #kind/note

## 2026-07-10

### Simplifying assumption: chains don't die
- **ADOPTED (James): assume a blockchain persists indefinitely and stays queryable.** The design has been carrying a lot of dead-chain hedging; drop it.
- **Apply surgically — DROP these (chain-death machinery):** year-100 "verify offline from dead-chain headers" procedures; the dead-chain fire drill *as a survival gate*; chain-mortality tiers; checkpoint-recency framed as death-insurance; any "graded/UNKNOWN after the home chain is gone" language. Removing these makes identity and currency more *definite* (you can always query the authoritative home chain).
- **KEEP — these mention chains but for OTHER reasons, not death:**
  - **Cross-chain replication / portability** — motivated by **reach + composability** (copy data to the chain where a reader/contract lives, e.g. a new L3), *not* survival. Still wanted. Cross-chain copies remain best-effort snapshots; authoritative reads go to the home chain (which now always exists — simpler).
  - **Full-body spine + no-body-elision (Etched)** — addresses **history/log pruning** (EIP-4444: chain lives, prunes logs) and possible **state-expiry**, which are separate from chain death. Keep — it's cheap insurance, and "state persists forever" is a stronger bet than "chain persists forever." James is optimistic Ethereum solves state-rent/pruned-data-availability; treat that as upside, don't *depend* on it.
- **NET effect:** KEL and currency simplify most — "home-chain-authoritative + home chain always queryable" ⇒ "is key K current for I / is claim R revoked" is a definite on-demand read, not a cross-chain freshness nightmare.
- **Follow-up (cleanup, not now):** sweep the docs (read-lens-spec, identity, ops-doctrine, codex-*) and strip dead-chain hedging language; keep the pruning/reach justifications. Do NOT do this as design work — it's an editorial pass.

### KEL — design it
- **Ruling: YES, design it.** Bare-EOA stays the day-one identity; KEL is the upgrade path (rotation, recovery, delegation, session keys, personas, org/DAO, PQ).
- **Strategic fork ruled: home-chain-authoritative + graded elsewhere** (mirrors the revocation stance; now even cleaner under chains-don't-die).
- **Discipline: run as a major adversarial track** (independent designers + dedicated crypto red-team + external review before any Etched freeze). The risk is a rushed freeze, not the decision. No schedule pressure — take the time.
- Downsides acknowledged: highest-blast-radius subsystem; reference impls (KERI/Holochain) are immature; recovery UX is a general open problem. Accepted.

### Lenses — focused pass (likely Codex)
- **Concern (James): scale.** Realistic user = ~12 own keys + ~40 friends = **50+ attesters in one lens, resolved on every directory listing.** Fear: naive first-attester-wins is O(entries × attesters) and breaks; and we over-depend on lenses (most-cited, least-tested mechanism).
- **Concrete conflict:** MAX_LENSES = 20 (ADR-0026-era) vs. the 50+ target. Revisit.
- **Ready now**, runs in parallel with privacy. Assume **stable (KEL-style) identities** per lens entry, not raw keys. Key deliverable: the **lens-object canonical encoding** (unwritten; also what lets "what I see" survive device loss).

### Public-by-default + sensitivity policy layer
- **Ruling: public by default** (network effects, shared feel). Private only for items classed **sensitive** or where the user **opts in**.
- **New named deliverable: a "sensitivity policy layer"** — OS/app declares which record-classes/paths are sensitive-by-default (credentials, private messages, health, drafts, admin config); everything else born public; sensitive folders make children sensitive by inheritance; a "make private" action for opt-in. **Client/OS convention, iterable, NOT freeze-bound.** The classifier's defaults are the tuning knob between "viral/shared" and "safe."
- **Action:** fold into the in-flight privacy pass as a named subsystem, not a footnote.

### Storage
- **Direction (James):** on-chain (durable) + Arweave (permanent off-chain) now; possible Filecoin grant for IPFS pinning; bet that bigger on-chain files become normal within ~a decade.
- **Notes:** keep the design **size-agnostic** (it is — MIRROR is transport+URI; CREATE2 chunk recipe scales); **don't design *depending* on future scaling** (the full-body spine already hedges pruning). Durability tiering: **on-chain > Arweave > grant-pinned IPFS > volunteer IPFS** (IPFS pinning decays when grants lapse; Arweave's pay-once endowment is the more durable off-chain bet). Later (convention, not freeze-bound): a durability-labeling + mirror-health ("are my mirrors alive?") convention.

### In-flight / status pointers
- Privacy pass: **launched.** On-chain-completeness bundle: **freeze-gates decision 9** (one priced gas-bundle; recommend accept). Lens pass: **prompt ready** (below / handed to Codex).

## 2026-07-15

### On-chain sign-off — partial rulings (the 18-item list, onchain-completeness §3)
- **Overall stance (James): lean hard on-chain.** Everything important works on-chain; The Graph only for what's absolutely needed — genuinely unbounded/heavy search (ranked, full-text, global aggregates). Matches "The Line."
- **A — backlinks incl. predicate-typed (items 1–4): ON-CHAIN, indexed.** Slam-dunk. Postings word carries `definitionId` (the headline freeze change) + admit ADDRESS targets.
- **B — reverse membership + REDIRECT cited-by (items 5–6): ON-CHAIN.** Now-or-never; build the indexes.
- **C — best-mirror ranking (item 7): ON-CHAIN.** Restore the on-chain best-mirror view; **zero new state** (mirror hierarchy already kept). James: "we have the hierarchy."
- **E — live count (item 10): revocation-aware, PAY for it.** Do NOT ship "advisory only." Revocation-aware state (count drops when endorsements are revoked) is core to EFS.
- **D — self-enumeration (item 8): PENDING, needs numbers + design detail.** Disentangled from KEL: KEL restores *keys* (not EFS's job); enumerating *your own authored data* once you hold the key IS EFS's job (a plain author-keyed reverse index). Open sub-question: full author index vs. **covered by recovering on-chain roots and forward-walking (already Tier-1, ~free), with orphan claims (loose edges not under any owned folder) as the residual gap.** Lean: roots-forward covers most for near-zero cost; author index is the smaller add for the orphan tail. Decide against the costing pass.
- **F — equivocation/freshness gating (item 9 / F1–F2): RULED — SIGN THE LIMITATION (Option 2).** Do NOT reserve the on-chain collision bit. Wording to ratify: *"on-chain gates use closed, trusted author sets; EFS does not guarantee contracts can detect equivocation, and contracts needing certainty against untrusted authors must use a challenge-window (delay + re-check) pattern."*
  - **Mechanism (for the record):** chain keeps the LWW *winner*, not the *conflict*; no duplicity/collision bit today; apps/clients ALREADY detect equivocation by scanning (this decision doesn't touch them); only autonomous *contracts* are blind (they read one slot). A collision bit would be Etched kernel state + a write-path tax.
  - **The clinching argument (James):** the bit is TOCTOU-defeated. It only reflects equivocation already on-chain at read time; a contract that already acted is not retroactively protected; and the attacker controls timing (sign good value → wait for contract to act → then sign conflicting value), so the bit stops only clumsy simultaneous equivocation, never timed. Real defense = trusted closed author sets, or a contract-side challenge window — neither needs the kernel bit.
  - **Caveat:** the bit is now-or-never (Etched). Accepted — the bet is "contracts gate on trusted authors (or self-impose a delay window)" is a safe permanent rule.
- **G — `act` delegation (item 11): PENDING, downstream of KEL.** Graph labels are permissionless (anyone can write "I act for T"), so authorization must read KEL's bounded grant/epoch ABI, never infer authority from `act` edges. `act` = provenance/UI only. Rides out of the KEL pass; nothing to decide now.
- **12 — schema enumeration: RECLASSIFIED → ON-CHAIN (James corrected my EAS claim).** EAS's on-chain `Indexer.sol` already does paginated on-chain enumeration by schema (`getSchemaAttestationUIDs(schema,start,length)` + count) — enumerate-by-type is a proven on-chain, bounded, paginated pattern; my "only via GraphQL" was wrong. EFS matches it:
  - **List all records/items of a given definition → ON-CHAIN** (keyed, paginated; = the definition-keyed index already in the A–E bundle). Slam dunk, in regardless.
  - **List all definitions/schemas themselves → cheap paginated index, James's call.** (Base EAS SchemaRegistry appears to be `mapping + getSchema(uid) + Registered` event — full type-list via events/indexer, not an on-chain registry array; VERIFY against EAS source. EFS can add a paginated definitions index cheaply if the full type-list on-chain is wanted.)
  - **RULED (James) — MANDATORY automatic indexing; EAS opt-in REJECTED (bundle-wide, not just item 12).** Anything written on-chain through EFS (kernel entrypoints / EFS APIs) is **force-indexed** so everyone can reuse it freely — indexing is what makes EFS work as a shared substrate, so it is not optional. Rationale: opt-in would allow on-chain-but-un-queryable "half-presence" data; forcing it guarantees everything on-chain is genuinely usable by the network. Kills the "is X indexed?" conditional — everything on-chain is queryable.
  - **Escape hatch = the client.** You may sign data and keep it **client-only** (don't pay the index cost, don't expose it) — that's the opt-out. But the moment it goes on-chain via EFS, indexing is mandatory. Clean line: *private/local = your business; on-chain = everyone's to use.*
  - **Costing pass simplified to ONE model (automatic).** No opt-in variant to price.
  - **Privacy-pass boundary (hand over as firm):** forced indexing makes the on-chain **graph structure** (who→what edges, authorship, targets) public by construction — the index covers ciphertext/metadata even when content is encrypted. So: *on-chain = metadata-exposed, full stop; the client is the only true metadata-privacy path in base EFS.* Sharpens the confidentiality-vs-metadata split; graph-hiding needs client-side or the metadata-privacy frontier (stealth addresses, etc.).
- **13 — content-hash lookup: RECLASSIFIED → partly ON-CHAIN.** James wants "given a sha256, find the file on-chain." That's a KEYED lookup (bounded by matches) = same shape as the backlink index → **add a `contentHash → DATA/file` index to the A–E bundle.** Only the unbounded global dedup *sweep* ("list every duplicate everywhere") stays off-chain. (Large-file BYTES may be free via content-addressed storage — address derivable from the hash; the file-node index is the cheap add.)
- **14 — keyWrap / contract decryption: CONFIRMED off-chain, by physics.** An on-chain contract CANNOT decrypt private data — all contract state is public, so a contract holding a key ⇒ key is public ⇒ no privacy. **Principle: contracts operate on PUBLIC data; private data is client/device-decrypted only.** keyWrap recipient-set stays off-chain because publishing it leaks who-can-read (privacy metadata). Frontier exceptions (FHE/TEE/ZK) = privacy-pass future research, out of base scope. Rule of thumb: if a contract must read a value, don't encrypt it.
- **15 — ranked/full-text/aggregate search: CONFIRMED off-chain** (heavy search = The Graph's job).
- **16 — calldata file bytes: CONFIRMED off-chain (DA-tier).** **James's governing definition adopted: if a contract can't read it in bounded gas, it's off-chain** (matches the audit's composability axis; the chain is "just DA" for these). File BYTES fail this (past-tx calldata isn't contract-readable) → DA-tier, honestly graded @EPHEMERAL. Distinct from record BODIES (which stay on-chain forever per 18). Contracts read file *metadata* (hash/size/mirror pointers, in state), never raw bytes. Note the middle tier: client-verifiable-without-trust but not contract-composable — better than The Graph, but by James's def still not fully on-chain.
- **17 — full-body spine: RULED — PAY IT.** The load-bearing yes; without it the whole claim/edge/revocation layer is event-only = everything above collapses to off-chain. Also what preserves both siblings for F's equivocation-detectability.
- **18 — no body-elision: RULED — ETCH IT.** Explained to James: 'body' = a record's full content; 'elision' = a future space-saving optimization that drops bodies on-chain, keeping only a hash. Etching 'no elision' = permanent promise never to do that, so the on-chain guarantees just bought can't be silently undermined later. Locks out a future chain-shrink option — accepted (consistent with 'bigger on-chain is the bet' + chains-don't-die). Applies to record BODIES, not large file BYTES (those stay ephemeral per 16).
- **Bundle now includes the `contentHash → file` index (from 13).** Blocker to final sign unchanged: **the ONE gas snapshot (freeze-gates A2) is not yet produced.** A costing pass is needed to sign the bundle against real per-write numbers (A–E + D's author-index option + the new content-hash index).
- **Still open:** 12's optional enumeration index (James to say if wanted); the gas snapshot / costing pass.

### KEL — persona model, UX-first ruling
- **Ruling (James): the mainstream default is ONE root that recovers and manages all your addresses/personas.** One-place recovery + management is "a huge win for an OS most people will use" — prioritize it. Unlinkable personas are an **opt-in capability, not the paranoid default.** True isolation = **separate roots**, which hardcore cypherpunks will do anyway (and would use a dedicated isolation tool we build for that regardless). Don't sacrifice the mainstream recovery/management UX to give one root perfect NSA-grade persona unlinkability — that's the wrong trade for the default.
- **This resolves the persona keystone in the UX direction** (was the gating fork for lenses/privacy/OS/addressing). Hand to KEL as the leading **hybrid** hypothesis to *build on and attack*, not re-survey:
  - **One root** → recovery + management anchor (model 2's strength; proven: Farcaster IdRegistry recovery-address, Coinbase passkey-sync, Argent guardians, Safe modular recovery).
  - **Unlinkable *derived* personas, opt-in** (Monero-subaddress / stealth-address ERC-5564 pattern — unlinkable to outsiders yet all recoverable from one root; in production via Fluidkey). Gives privacy where wanted without a second root.
  - **Selective disclosure for linking** (prove "these two are me" with a viewing key) instead of a permanent public link label (avoids the `act`/Nostr-NIP-26 permissionless-label trap).
  - **True isolation = separate roots**, explicitly out of the one-root convenience path.
- **Cross-checks for KEL:** must reconcile with the mandatory-indexing / on-chain-metadata boundary (on-chain = graph metadata exposed; unlinkable personas fight this at the crypto layer, not the index layer) and with single-sig authorship. EIP-7702 (shipped Pectra 2025) is the real in-place EOA→smart-account upgrade precedent; P256/passkey precompiles (RIP-7212 / EIP-7951) make passkey signers cheap; honest cost: PQ sigs ~2.4KB.

## 2026-07-16

### KEL recovery — RULED
- **Passkey-sync is the mainstream default recovery.** Start there; add social/guardian recovery later. (Recording now — I told James last turn I'd recorded this but had not actually written it to the file.)
- Already architected this way in [[kel]] §10/§18/§20: recovery *machinery* (RecoveryPolicyV1, propose/finalize/veto, threshold) is freeze-sensitive + designed; recovery *default composition* is CONVENTION (not Etched) → passkey-sync-first + guardians-later = **zero freeze change.**
- **Caveat (kel.md §20 REJECT + §21):** a LONE synced passkey is rejected as sole root (synced-provider compromise = single point of failure). Honest minimum launch default = **passkey-sync + one independent cold backup factor**; full social/guardian recovery = deferred opt-in.

### COURSE-CORRECTION — a full KEL pass already exists (missed it earlier)
- **[[kel]] (2026-07-12, 24 §) + [[assumptions-and-requirements]] (2026-07-12) already exist.** The KEL foundation pass ran, deeply. `kel-kickoff.md` (built on the superseded [[identity]]) was REDUNDANT → **deleted 2026-07-16.**
- **Persona keystone already resolved in kel.md** (§11/§18-fork-2): separate-KEL personas grouped in the local OS profile (one place to manage; unlinkable on-chain; true isolation = separate roots). The derived-stealth-persona *hybrid* in the 2026-07-15 persona note is MOOT — kel.md deliberately keeps stealth for disposable one-shots; durable pseudonyms = full KELs. Personas can't share a recovery root (would relink them); "manage in one place" = local OS, not one key.
- **The real blocker is JAMES'S DECISIONS, not another design round.** [[assumptions-and-requirements]] holds D-1..D-16 (D-1/D-2/D-3 gate almost all KEL + cross-chain scope) + kel.md §23. Next step = a decision session, not a pass.

### Portability model (James asked; = the crux of D-1/D-2)
- **DATA is truly portable** (record bytes, logical IDs, actor signatures = copyable to any chain as evidence, verifiable without trusting the copier). **AUTHORITY is homed** (current key-state, ordering, revocation need a canonical "authority home" to be definite/enforceable). A signature proves *who signed what*, never *when* or *whether authorized at the time*.
- James's instinct ("a home chain gives anchors to enforce ordering + revocation") = exactly the design's reasoning → leans **D-1 = yes, D-2 = one fixed home, D-3 = no cross-chain hub.**
- **D-2 = the home-chain question James raised.** Sub-choice: one fixed authority home for all EFS (simplest; design-recommended = Option B) vs per-principal home + L1 locator + migration (maximal; design recommends deferring).
- **D-3 recommended = NO hub.** EFS does NOT build cross-chain bridges/light-clients; clients verify, foreign contracts use adapters/snapshots. The "nearly impossible to build" hub is explicitly NOT required.

### META — the design set is disjointed (James flagged); consolidation wanted
- **James: the designs are hard to wade through, isolated, not cross-linked** — which is exactly why kel.md / assumptions-and-requirements / the D-decisions were missed earlier. Concrete evidence: **README.md is stale** — still lists [[identity]] as primary and does NOT index [[kel]] or [[assumptions-and-requirements]] (the two most important current docs).
- **Project direction (James):** (1) a PM consolidation + linking pass; (2) ALL owner decisions in ONE canonical place going forward (owner-rulings + the D-ledger are currently separate — merge/cross-link); (3) enforce linking/referencing so isolation misses don't recur.
- **The consolidation plan already exists:** assumptions-and-requirements.md §14 lays out the reconciliation order (adopt D-1..D-16 into owner-rulings → write `system-constitution.md` → re-cut the core docs together → …). It's blocked on the top decisions. So: **decisions first, then consolidation.**

## 2026-07-22

### Cross-platform read-only mounted EFS — REQUIRED

- **ADOPTED (James): EFS v2 must expose a useful read-only mounted filesystem on Linux, macOS, and Windows.** It must work through ordinary command-line tools and each platform's normal graphical file manager. A Linux-only prototype does not finish the requirement.
- **Linux FUSE is an adapter and likely first implementation path, not the canonical protocol API.** The design target is one platform-neutral resolved-filesystem contract with Linux, macOS, and Windows adapters. Current leading candidates are libfuse3, macFUSE/FSKit, and WinFsp; exact adapters, versions, packaging, licensing, and support floors remain evidence-driven Durable choices.
- **The required common profile is deliberately read-only:** deterministic directories, regular files, stable file identity, pinned handles/directory snapshots, verified range reads, honest absence versus `UNKNOWN`, bounded metadata, and read-only failure for every mutation. Writable mounts remain later research.
- **Cross-platform validation is a data-model gate.** Portable filename presentation/collisions, exact child and point-property enumeration, basis pinning, missing/corrupt bytes, adapter error categories, and metadata bounds must pass one golden fixture on all three hosts before EFS claims filesystem-semantic validation.
- **EFS properties project to xattrs/EAs, but xattrs are not the canonical property model.** Short bounded public scalar/diagnostic metadata may appear as read-only `user.efs.*`; the complete property graph, provenance, grades, and pagination require a lossless control/API surface.
- **Plan 9 is adopted as design precedent, not a fourth launch requirement.** A process-local namespace is a strong analogue for an EFS resolved view, and ordered union lookup models the simple priority-lens subset. EFS lenses remain richer authenticated policies with WHITEOUTs, basis/completeness, and fail-closed `UNKNOWN`; exact resolution stays inside the EFS resolver.
- **This mount track remains separate from Solana/substrate portability.** The first required mounted view is Ethereum/EVM EFS; making that view work on three desktop OSes neither chooses nor rejects Solana support.

### Research sequencing before an MVP pass — DIRECTION

- **Do another joined deep pass before contracting to an MVP.** KEL/authority and lenses/resolution are the first two foundations to revisit. Then re-check their coupling to required on-chain enumeration, Solana/independent realms, local or networked storage, privacy, and the Linux/macOS/Windows read-only mount.
- **This supersedes the 2026-07-16 “decisions first, then consolidation” sentence as sequencing guidance only.** Adopted rulings remain adopted. Unanswered N/Q/D choices remain useful issue inventory, but their wording, grouping, options, and recommendations must be revalidated before James is asked to answer them as a packet.
- **Use the new cases as pressure tests, not automatic requirements.** Keep Ethereum/EVM as the reference and intended strongest/composable profile; use Solana, signed local/network realms, and native mounts to detect accidental coupling and missing semantics.
- **The contraction gate comes later.** After the joined pass and comparable prototypes, reconcile the owner inbox, write the short constitution and explicit support matrix, and only then choose the MVP. The matrix should distinguish required, extension-ready, experimental, and explicitly unsupported behavior.
- **Research may expand possibilities without flattening guarantees.** Portable artifacts, authority, query completeness, byte availability, native program/contract readability, and host projection remain separately named capabilities throughout the pass.

## 2026-07-23

### CORRECTION — agent synthesis was not an owner ruling

Commit `471a2ca` incorrectly promoted several integration-agent conclusions to **RATIFIED** owner rulings and overstated one exploratory question as a James requirement. They are corrected as follows:

- **Cross-chain bridges, hubs, and locators in the v2 baseline are UNDECIDED.** “Do not add them without a demonstrated application” remains a useful research stop rule, not an adopted architectural prohibition.
- **Splitting N1 is an agent recommendation for producing an answerable packet, not an adopted architecture choice.** The bundled N1 remains held and must expose its independent axes before any answer is interpreted broadly.
- **The sequencing hold blocks agents from presenting N1–N6/Q1–Q5 as a batch with stale recommendations.** It does not prevent James from voluntarily answering an isolated choice; any such answer is recorded and its affected axes are reconciled.
- **Decision routing is vault process, not an EFS architecture ruling.** The current inboxes and generated [[Open-Decisions]] view may be improved during consolidation without changing protocol semantics.
- **EFS support for every chain or every new L3 is NOT a requirement.** The requirement is to avoid accidental design coupling while the pass evaluates Ethereum-first, independent-realm, Solana, and non-chain possibilities.

The 2026-07-22 cross-platform read-only mount requirement and research-before-MVP direction remain adopted. The corrected open axes are tracked under held N1 and N5 in [[owner-decision-inbox]].

— ruled by @james, 2026-07-23

### Deferred — James needs to think (NOT rulings yet)
- **"KEL introduces no cross-chain machinery; per-principal L1 homes/migration rejected"** — deferred; KEL-coupled, belongs to the re-run pass.
- **"Do not bake a specific venue into the protocol; venue stays evidence-gated (E1)"** — deferred, same reason.
- Explicitly NOT ruled (these are the held N1 question in disguise): one-chain-as-user-anchor; OS-useful-before-any-chain; portability-worth-weaker-authority.
- **Honest status: none of the chain/authority space is measurement-backed yet.** E1 (venue admission/rotation/recovery cost, finality, force inclusion), E2, E6, E10 are all open. The N1A recommendation is architectural reasoning + prior art, not benchmarks. James's "L1 expensive / L2s transient" objection is exactly what E1 would settle with numbers.

### UNDECIDED hypothesis — the OS and filesystem may need different authority models
- **Question raised by James:** a shared venue is attractive for social/OS network effects, while a user may care only about one L2/L3 and should not necessarily need Ethereum L1 gas or a universal home. Could the filesystem be self-sufficient in a realm while the social/OS layer uses another shared anchor? This is a pressure test, not a requirement that EFS work on every chain.
- **Assessment: sound and important, with one hard consequence.** "FS works on any chain with zero dependency on another chain" and "one global identity/social graph" cannot both hold: an L3-local EFS either has **realm-local identities** (fragmented; authority becomes realm-qualified) or its users **depend on the anchor chain** for identity — the cross-chain dependency being avoided. This is an inherent tension, not a design gap; [[assumptions-and-requirements]] R-K11 already states two domains cannot both claim unqualified `CURRENT` for one principal.
- **Where it points:** **realm-local/self-sufficient filesystem deployments (≈N1B independent realms) + an optional shared anchor for the OS/social layer** (≈ [[ethereum-first-efs-and-os]] Shapes C/E). NOT adopted — flagged as the shape to evaluate.
- **Question for the re-run pass:** *"Does the filesystem require the same authority venue as the social/OS layer?"* is one explicit N1 axis.

### Decision-routing structure — agent audit note, not an owner ruling
- The hierarchical inboxes remain the current process implementation, not permanent protocol or product architecture.
- The subsequent PM hardening pass added the generated [[Open-Decisions]] roll-up and propagated active holds. Consolidating historical rulings remains editorial work for the holistic documentation pass.

## 2026-08-07

### Git and GitHub-class collaboration — a major long-term form of EFS (DIRECTION)

- **Stated by James in chat, verbatim:** *"GitHub does seem like one of the major long term forms of EFS. If EFS can be an open source GitHub that would be huge. GitHub even has topics, comments, social stuff, abilities for teams to manage things. It's collaboration. That's what EFS should be good at right?"* and *"We need to design EFS with all this in mind even if the MVP is simpler."*
- **Recorded as adopted direction:** design v2 so that GitHub-class collaboration — topics, comments, social endorsement, teams/organizations, reviews, releases — **stays expressible**, even though the MVP is smaller. Nothing in the eventual freeze may foreclose it.
- **The differentiator this direction rests on** (evidence: [[2026-08-07-efs-git-deep-dive]]): every platform shutdown in the record preserved the code and lost the conversation — Google Code, Bitbucket-hg, and GitHub's own Arctic Vault and migration tooling all drop issues/PRs/reviews/stars/edit-history; Software Heritage archives 2 PB of git and deliberately no collaboration data. Git history survives host death because clones carry it. **The goal is therefore the first forge whose social record is as clonable as its code.**
- **Concretely already expressible in the tag core** (fit analysis, not new surface): topics = TAGs; comments = claims targeting an object; stars/reactions = endorsement TAGs with the adopted revocation-aware live count; watching = channels; teams/orgs = org principals with KEL control succession and scoped actor grants; PRs/reviews = portable proposal/review claims. The settled cross-industry forge taxonomy (F3 / ForgeFed / Gerrit convergence) is adopted as the vocabulary to reuse rather than reinvent.
- **Scope limits — what this direction does NOT do.** It does not adopt an architecture, answer GD-1…GD-5, answer held Q3, pre-empt P-1, authorize a forge build, or change the sequencing recommendation (wiki-first as the proving workload, skills registry next, full forge later). CI/actions, code search at scale, and merge queues remain separate later problems with their own security programs.
- **Obligation this creates for the freeze work:** the freeze-impact analysis must keep showing that forge objects stay expressible, and the E2 / portable-schemas fixtures should carry forge objects (issue/PR/review/release) as candidate workloads.

— direction stated by @james in chat, recorded 2026-08-07 by @claude-fable-5. **Wording is the recorder's; James should correct or trim it if it overstates the intent.**

## 2026-08-12

### EFS 2.0 greenfield system boundary

- **EFS 2.0 is the one active greenfield successor design.** “EFS 1.5,”
  “Genesis,” and “vNext” are not parallel products. V1, the EAS-backed EFS 1.5
  work, and the July native-envelope/tag-core v2 work remain evidence; no
  mechanism survives automatically. This carries forward the August 8 ruling
  previously recorded in [[Decisions]].
- **This reset supersedes earlier mechanism-level rulings, not the problems they
  were solving.** EAS carrier details, the July kind table/envelope/KEL
  topology, a fixed authority-home model, and exact index/storage machinery
  must re-earn inclusion. Shared Types and validation, automatic useful
  on-chain queryability, typed backlinks/reverse membership, revocation-aware
  current counts, content-digest lookup, authored-data enumeration, full
  state-readable Record bodies, and bounded contract reads remain acceptance
  obligations unless James explicitly reverses one after the aggregate cost
  pass. “Fresh L3” means a qualifying EVM Realm can stand alone; it does not
  promise prebuilt support for every chain or revive a global home chain.
- **ADOPTED boundary: Core / optional Commons / clients.** EFS Core is the
  standalone EVM protocol and graph/filesystem substrate. A Realm or fresh L3
  must be useful to contracts and direct clients without Commons, a canonical
  EFS chain, or EFS OS. EFS Commons is an optional shared Realm/service layer.
  The Web Client and EFS OS consume Core; they do not define Core truth.
- **No Commons home chain is selected.** Any candidate must earn selection
  through an explicit cypherpunk/CROPS review: censorship and capture
  resistance, public source and state, rule-change/governance risk, independent
  operation, force inclusion, verifiable finality, reconstructability, and
  exit. Core design and direct guest reads do not wait for this choice.
- **Smart-contract-usable Lenses remain a Core requirement.** Rich Commons/OS
  policies may be more expressive, but Core must support a deterministic,
  bounded policy profile for contracts reading trust-qualified files, config,
  and graph state. Exact grammar, encoding, limits, and contract placement are
  engineering questions.
- **Type creators choose the bounded fields and supported index modes for their
  Types.** Once a Realm admits a Type/index profile, every admitted item is
  indexed automatically according to that declaration; an individual writer
  cannot opt out and create invisible half-presence. Baseline Type, Record,
  authored Occurrence, Principal, admission-order, and exact-ID reads remain
  automatic. Whether canonical index declarations are inside semantic Type
  identity or in a separately identified profile is a 50-year bakeoff question,
  not ruled by this API direction.
- **A direct guest File Browser path is required.** A self-hostable Web Client
  must be able to open an explicit Realm/L3 and useful EFS data before wallet,
  authentication, Commons, or OS boot. “Guest” means unauthenticated, not
  network-anonymous. The same Files/reader semantics should be reusable inside
  EFS OS.
- **Open, not ruled:** whether every author-facing API uses `PrincipalId` with
  raw accounts represented as zero-setup single-account Principals; whether the
  direct Web Client and EFS OS are one package or distinct products; exact
  Commons features/operator/brand; and all candidate Core primitives and bytes.

— ruled by @james, 2026-08-12

## 2026-09-03

### Disposable MVP-C0 and wallet-approval direction

- **Run one visibly namespaced, disposable Core/Files MVP-C0 control.** Use the
  B0 bundled Type/index arm only as that control; keep the permanent
  Type/query-identity bakeoff and an SDK seam capable of a later split. This
  direction authorizes no permanent protocol/profile, semantic freeze, public
  or permanent deployment, durable product data, or Web Client/product
  implementation.
- **The normal EOA target is one wallet approval.** One composite EIP-712
  `WritePlan` may bind the portable publication digest and exact Realm effects,
  while authorship/publication, authorization, submission, admission/effect,
  and canonical-read-back meanings and receipts stay distinct. Because the
  signature is Realm/chain/Core-bound, this arm does not claim independently
  detachable realm-neutral authorship; that requires another signature or a
  prior scoped delegation.
- **Direct EOA fallback is also one prompt, but different evidence.** A direct
  Core transaction may carry the full plan in one transaction prompt. Its
  authorship evidence is chain/transaction-bound and weaker than a separately
  signed portable publication; clients must label it rather than upgrade the
  claim.
- **Smart/session wallets target zero routine prompts after permission.** One
  initial bounded, expiring, and revocable grant may authorize a session key to
  sign routine in-scope WritePlans. Wallet acknowledgement, bundler/relay
  acceptance, and an EVM transaction receipt never equal canonical EFS
  success; exact admission/effect receipts and canonical read-back remain
  required.

— ruled by @james, 2026-09-03

## 2026-09-08

### Upgradeable testnet and an understandable Files MVP

- **Contracts must be upgradeable while EFS v2 is on testnet.** Research
  diamonds and other appropriate EVM development patterns and form a build
  plan. A diamond is a suggested option, not a selected architecture.
- **The MVP must demonstrate a working file browser:** directory listings,
  creation, deletion/removal, renaming and other core file operations,
  including Lenses, tags and filters. Observable user workflows should make
  the dense designs understandable and test whether the system works well.

— ruled by @james, 2026-09-08

Interpretation boundary: this request authorizes research and planning. It
does not select a proxy pattern, permanent upgrade authority, protocol freeze,
public deployment or product repository creation. The implementation proposal
is [[testnet-files-mvp-plan]]. Existing immutable C0 selections remain named
experimental controls, not the deployment template for an upgradeable testnet.

## 2026-09-09

### Correctness before extreme efficiency in the MVP prototype

- **Current limits are not set in stone.** Prototype budgets and numeric caps
  may change as engineering evidence develops; they are not product guarantees
  or permanent protocol selections.
- **A better Ethereum library is acceptable even if the download is larger.**
  The current dependency is not frozen. Engineering correctness takes priority
  over extreme efficiency at this stage.

— ruled by @james, 2026-09-09

Engineering follow-through: prefer a correct, understandable and maintainable
SDK over elaborate machinery introduced only to preserve an arbitrary cap or
bundle target. Keep earlier measurements and their settings as historical
controls; compare changed candidates explicitly. Resource accounting,
cancellation, truthful partial results and actual execution-venue constraints
still matter, but do not make today's configurable numbers architectural law.
This priority does not select a replacement library, freeze an ABI, authorize
public deployment or resume the paused overnight run. The next-work correction
is in [Reviews/2026-09-09-files-reader-scale/next-experiments](https://github.com/efs-project/planning/blob/c833ecd508643852aea372400bd44a771f50641c/Reviews/2026-09-09-files-reader-scale/next-experiments.md).

## 2026-09-10

### Mandatory developer validation before acceptance

- **Schema developers must be able to supply arbitrary developer validation
  code before their data is accepted.** James explicitly reaffirmed this
  EAS-class requirement, then authorized design updates and ideation to close
  useful capability gaps while prioritizing simplicity, ease of use and utility.

— ruled by @james, 2026-09-10 (requirement recorded from the current conversation)

This records the required outcome, not a Type preimage, callback ABI, execution
mode, activation authority or deployment decision. The recommended comparison
in [[programmable-type-acceptance]] is agent design work, not an owner-selected
mechanism. Bounded execution, no ordinary-read callbacks, and honest historical
versus current acceptance remain engineering obligations. It does not authorize
public deployment, permanent protocol promotion or a claim of feature parity.

### Index families, dedup and bytecode storage — DELEGATED to engineering

- James on the three economics decisions in
  [Reviews/2026-09-09-files-browser-mvp/gas-engineering-2026-09-10](https://github.com/efs-project/planning/blob/c833ecd508643852aea372400bd44a771f50641c/Reviews/2026-09-09-files-browser-mvp/gas-engineering-2026-09-10.md) and
  [Reviews/2026-09-09-files-browser-mvp/indexing-and-state-2026-09-10](https://github.com/efs-project/planning/blob/c833ecd508643852aea372400bd44a771f50641c/Reviews/2026-09-09-files-browser-mvp/indexing-and-state-2026-09-10.md) —
  A (finish the seven posting families as bitmaps over the directory
  ordinal), B (chunk-level content dedup), C (record bodies and chunks as
  bytecode): *"1, 2, 3 sound like engineering problems and I guess I say Yes.
  I don't fully understand them, the options, or the tradeoffs so I trust
  you."* Direction to measure and prototype; the standing constraint that
  nothing freezes a protocol choice is unchanged.
- The "opt-in per Type" half of A conflicts with the 2026-07-15 mandatory
  automatic-indexing ruling above. James asked for an explanation before
  deciding (PENDING, below). **Until he rules, the 2026-07-15 ruling stands.**

### Tags — rulings on the tag deep dive

Evidence: [Reviews/2026-09-09-files-browser-mvp/tag-system-2026-09-10](https://github.com/efs-project/planning/blob/c833ecd508643852aea372400bd44a771f50641c/Reviews/2026-09-09-files-browser-mvp/tag-system-2026-09-10.md).

- **D-A — On-chain, grouping is not inference. RULED.** *"No. I realize that's
  not practical onchain. When using enhanced searching via the graph then yes
  I'd like that functionality if nimbus has metadata saying its a child of
  clouds."* A catalog placement `/clouds/nimbus` never makes nimbus-tagged
  items answer a `clouds` query on-chain; only an explicit implication edge
  can. Enhanced (Graph) search may expand over child/implication metadata
  under the reader's chosen vocabulary.
- **D-B — One global id per canonical tag string. RULED: *"Yes."*** The
  commons profile derives the concept id from the folded string
  (`NFC → lowercase → space→underscore`); the folding rule is frozen once
  chosen. Files names stay unfolded — a different object.
- **D-C — A signed stance on the same tag, not a separate negative tag.
  DIRECTION.** James: v1 tags carried a weight where +1 meant "this is nsfw"
  and −1 meant "this is NOT nsfw", so the data shows whether a tag is merely
  missing or the item really is not that thing — *"Can we keep something like
  that? It might be helpful to know something is NOT a tag without having a
  completely separate not_nsfw tag which seems redundant."* Yes: that is DENY
  as a polarity on the same concept (assert / deny / silent, per author),
  never a separate tag. Whether the carrier is a signed weight or an
  asserts/denies pair is engineering.
- **D-E — Tag budget. RULED: *"It's acceptable if that's the best we can
  do."*** ≈ 50k gas per tag at the engineering floor today (≈ 220k under
  Glamsterdam pricing) is the design target; bulk seeding of a booru-density
  corpus by one payer is out of scope. James's follow-up — *"booru density is
  just a scaling issue right? … Does it break our infrastructure if thousands
  tag an item?"* — is answered in the evidence document §5a: no; each tagger
  pays for their own column, and reads scale with the reader's lens size,
  not with the crowd.

— ruled by @james, 2026-09-10 (D-A, D-B, D-E); D-C and A/B/C are direction

### PENDING — mandatory automatic indexing versus per-Type declared families (D-D)

- James: *"I don't really understand what you said. I need explanation if
  I'm to make a decision. But for the most part I agree and continue
  trusting your technical expertise here."* Explanation delivered in chat on
  2026-09-10 (also in the evidence document §5a). Not a ruling until James
  answers; the 2026-07-15 ruling stands meanwhile.
- No `Retirements.md` row: none of these rulings reduces to a live phrase
  (the July path-derived tag identity is already superseded by the Files
  spine, and its remaining mentions are in demoted July documents).

## 2026-11-25

### Tags — rulings from the tag discussion (T-1 to T-5)

Evidence: [[2026-11-25-tag-questions-explained]] (the questions as put to
James) and [[2026-11-25-tag-discussion-round-2]] (his two replies verbatim,
with the PM's analysis). The questions come from contracts-v2
`docs/TAG-OPTIONS.md`.

- **T-1 — Tag is the system primitive; folder is a Files-app concept.
  RULED.** *"tag is system and folder is app. A chess game might have tagged
  moved like beginner or expert but not have a concept of a folder."* Going
  to a topic shows *"everything tagged with"* it *"regardless of type"*, with
  a filter by Type; a folder is one Type of item. PM application: a folder
  stays a Files Type with a minted id, named entries and renames; it is not
  a topic.
- **T-2 — A topic's identity is its path of words; topics are shared and
  unowned. RULED.** *"names in paths are global and not owned by anyone …
  The name or ID is the schelling point."* Asked whether the `tesla` in
  `/cars/tesla` is the same tag as the one in `/companies/tesla`: *"They are
  different tags but like the booru tagging systems they can have metadata
  attached that form them into aliases or keep them separate. The meaning is
  kind of its own data which is subjective and dynamic … the hierarchy makes
  tags specific and their metadata determines the name shown to the user and
  how they are treated during searches."* Words, not numbers: *"Readable
  URIs seem like a good thing worth fighting for."*
  - This extends D-B from one word to a path of words. Display names per
    language, synonyms and aliases are metadata about a topic, never its
    identity.
  - A topic can't be renamed or moved; a new one is aliased to it. D-A
    stands: tagging `/cars/tesla` doesn't make a thing answer `/cars`.
  - The PM recommended flat word ids with the path as a route (readings
    S2/S3 in the evidence); James chose path identity (S1).
  - Synonym merging, search and autocomplete: *"I'd love to try our best to
    make this work in contracts but if truly needed we can say this is a The
    Graph only enhanced feature."*
  - Not ruled: lowercase. James doubts it can be enforced (*"Maybe we try
    for English and just hope the rest of the world follows the best
    practices"*). D-B's folding stands as an SDK and link-resolution rule;
    what the chain checks is engineering.
- **T-3 — Cost is not the constraint. RULED:** *"I don't care about cost too
  much. Let's get tags right and let optimization be an engineering
  problem."* D-E's ≈ 50k per tag stays an engineering target, not a gate.
- **T-4 — Every tag carries a signed number, and the sign is the stance.
  RULED.** *"A number gives us flexibility and I think it's fine for the
  apps / clients to determine what the value means. If we want to treat NSFW
  like a boolean then >= 0 is true and < 0 is false. If an adult app wants
  to sort things by 'how nsfw they are' then 3 might be slight … and 99
  would be full monty."*
  - This settles D-C's carrier as a signed number, and replaces the
    2026-09-10 delegated default "drop `int256 weight`, keep unindexed
    `confidence`".
  - A negative number with no earlier positive one must be possible (the
    "denial on its own" of TAG-OPTIONS).
  - The number's width, where it is stored, and whether it is indexed or
    sortable on chain are engineering.
- **T-5 — Homes: anyone can attach to any address, and the address is the
  id. RULED.** *"yes anyone should be able to attach files to
  vitalik.eth/0x1827... regardless of whether he uses the chain."* *"We
  always use addresses as the ID for users / contracts. ENS was just an
  example and would likely be client only unless we can lookup via contracts
  and even then the address is what everything is attached to."*

— ruled by @james, 2026-11-25. He gave these as *"ground truth so we can
iterate more overnight"*; engineering detail under each is open, and a later
round may refine them.

- No `Retirements.md` row: no live vault document carries a phrase these
  retire. The text they overrule is outside the scanner's reach: contracts-v2
  `docs/TAG-OPTIONS.md` ("Not path"; "minted for folders and hierarchical
  tags"), SDK draft PR #36 (minted nested tags, a lens walk for paths), and
  the 2026-09-10 deep dive's delegated default on weights. Those are
  follow-ups for the dev sessions.

### Tags — view-all is a core use case (later the same day)

Evidence: [[2026-11-25-tag-discussion-round-3]] (his message verbatim, the
link-model comparison and the roll-up sketch).

- **View everything anyone has tagged with a topic. RULED as a
  requirement.** *"I do want 'view everything anyone has tagged' is a core
  use case I want to support. View all /nsfw/ or /cypherpunk/ anyone has
  every tagged is important for censorship resistance and UX. The lens
  system keeps things sane but honestly a lot of people are going to want to
  go to /my/specific/folder/ and just 'view all'."* This needs a list per
  topic of every tag on it by anyone, which the contracts don't keep today
  (the per-concept global posting in the D-D proposal). The rest of D-D
  stays pending.
- **Not ruled — roll-up.** James proposed that tagging `/cars/tesla` also
  lists the item under `/cars`, done by the contract or, at worst, by The
  Graph. The PM recommends it once measured. Adopting it would replace D-A
  for path ancestors only.
- **Not changed — T-2.** James asked for the alternatives to path identity
  *"so I can make a more informed choice"*. The comparison is in the
  evidence; T-2 stands unless he says otherwise.

— ruled by @james, 2026-11-25 (view-all only)

### Homes follow the lens like any other place (later the same day)

- **An address works like any other folder or tag. RULED.** *"Addresses
  work just like other folders. /cars/ and address 0x1234... should both
  list things attached to / tagged by it and follows lens rules. If I go to
  (vitalik.eth or 0x1234)/pet.jpg with lenses of me, vitalik, public then I
  should see my image of a dog first but if I don't have an image then
  vitalik's image, then anyone's image if public / all data is turned on."*
- **The one special case. RULED.** *"Addresses / users in the system are
  just a special form of a folder / tag and shouldn't work differently
  except a small edge case of us 'cheating' and being able to automatically
  add vitalik to our lens list automatically in the middle because we should
  see that address' data unless we overrode it."* When a reader views a
  home, the client inserts that home's address into the lens after the
  reader and before "public".
- This replaces the PM's earlier suggestion that a home show its owner's
  entries first with others' behind a tab.
- Open detail, engineering and client: what "anyone's" returns for a named
  entry when several people have one, and the all-authors list that needs.

— ruled by @james, 2026-11-25

### Tags — the shared tag: paths tell tags apart, words connect them (refines T-2)

Evidence: [[2026-11-25-tag-decision-sheet]] (the choice as put to James,
with the assumptions it rests on) and the research corpus in
`Reviews/2026-11-25-tag-prior-art/`.

- **RULED: yes** to *"paths tell tags apart, and a word's page shows every
  place that word is used."* James: *"I'll go ahead and say Yes. Hopefully
  this works out."*
  - A topic's identity is its path of words, as T-2 says: `/cars/tesla` and
    `/people/tesla` are different tags. His reason for paths is
    disambiguation: *"The path on tags in my mind was originally for
    disambiguation."*
  - The refinement: a word is shared across paths. Each word has a page
    showing every place it is used, grouped by place and never merged.
    Synonyms exist at word level and at path level.
  - Bare-word tags with parents only as data (the booru shape) are not the
    model. Booru-style parents remain an optional layer.
  - Whether a word page is served by one list per word or by a directory of
    the paths that use the word is engineering, to be settled by the
    contracts measurement.
  - Nothing is frozen until the first lasting deployment.
- **RULED: no small depth limit.** *"A path should be more than 8 words
  deep. I don't know the limit but I don't want to screw over future users
  because we chose some random really low number … someone has a 64 word
  path like a windows or linux file system path."*
- **RULED: public lists are newest first.** *"Newest first is the only way
  that makes sense otherwise data views are static and nearly useless."*
- **Correction accepted by the PM:** EFS has curators. *"Everyone in EFS
  curates things by tagging and choosing tag parents etc. Users just choose
  their curation team via the lens feature."* What it lacks is one team
  that everybody shares by default.
- **Operating instruction** to the PM's side session that ran this
  discussion (Fable 5.2): *"please try to update designs, think of edge
  cases, figure out what pitfalls we will hit, etc then pass along
  instructions to the other PM or even the devs directly if you have a good
  reason. I'm trusting you to guide these agents well."*

— ruled by @james, 2026-11-25

- No `Retirements.md` row: the text this overrules is in other
  repositories (contracts-v2 `docs/TAG-OPTIONS.md`, SDK draft PR #36, the
  client's `tags.md`) and in Reviews, which the scanner skips. Updating
  those is in the work order of [[2026-11-25-tag-model-spec]].

### Tags — the fold rule and the everyone's-versions list

Evidence: [[2026-11-25-tag-decision-sheet]] "Waiting on @james" (the two
asks as put to him), the SDK dev's fold evaluation (`sdk-v2` main,
`docs/design/fold-evaluation/README.md`), and `contracts-v2`
`docs/QUESTIONS-FOR-JAMES.md` Q52 and Q53. Each was put to him in chat as
one line with a recommendation.

- **RULED: the fold is Unicode's full matching rule** (rule B of the
  evaluation, NFKC_Casefold). Asked as *"The lowercasing rule
  (recommendation: Unicode's full matching rule)"*. James: *"I don't know
  enough about this but the Unicode matching sounds good. Seems like a
  client only thing but that's fine as long as the contracts ensure no
  reserved URL characters and delimiters that we need are allowed in
  names."*
  - This refines D-B's wording (`NFC → lowercase → space→underscore`): the
    fold step is NFKC_Casefold; white space to underscore stands.
  - The sheet's parts 2 and 3 (invisible joiners and markers are removed
    when the id is worked out; the newest Unicode version at release, with
    the tables inside the SDK) were put to him as details of the
    recommendation. He did not speak to them separately. They proceed as
    recommended, as engineering under this ruling.
  - **The condition is a requirement on the chain's word rule, and it is
    not fully met as built.** At `contracts-v2` main `6d11858`
    (`TopicProfile.wordRefusal`) a word refuses `/`, `\`, ASCII controls
    and space, `A`–`Z`, Unicode white space, invisible, bidi and joiner
    characters, `.` and `..`, a leading `~`, and `0x` plus 40 hex digits.
    It admits every other ASCII punctuation mark, among them `#`, `?` and
    `%`, which have a job inside a URL.
  - **Not ruled: which characters the condition removes.** The PM's side
    session read it as written (ASCII punctuation in a word is `-`, `_`
    and `.` only, so `c++` and `c#` can't be words) and put that reading
    back to him the same day for confirmation, with "keep punctuation
    except `#`, `?`, `%`" as the alternative. Until he answers, the
    reading is a working default for building, in
    [[2026-11-25-tag-model-spec]] section 2.1. It is not a ruling.
  - "Names" is read as tag words. File names (`files-name/2`, naming
    question Q7) are a separate rule and are not changed by this.
- **RULED: keep the everyone's-versions list from the start.** Asked as
  *"Keep the everyone's-versions list from the start (recommendation:
  yes)"*. James: *"Yes. Not sure on the cons but we definitely need a good
  'show all' view from the start."* This is `contracts-v2` Q52 option (a):
  the first index keeps, for each file, the list of every author with a
  version of it, as a list of its own which a later index may drop.

— ruled by @james, 2026-11-26

- No `Retirements.md` row: the text this overrules ("NFC → lowercase" as
  the fold; the list as "deferred") is in this file's history, in Reviews,
  which the scanner skips, and in other repositories (`contracts-v2`
  `docs/QUESTIONS-FOR-JAMES.md` Q52 and Q53, the SDK's interim fold).
  Updating those is in the work order of [[2026-11-25-tag-model-spec]].

### Names — nothing that breaks URLs, nothing that breaks OS file paths

Answers the open point of the section above. He was asked two things in
one message: whether a tag word's punctuation should be `-`, `_` and `.`
only ("yes, as written") or today's rule less `#`, `?` and `%` ("keep
punctuation"); and whether file names stay as built, with the
recommendation that they do because real file names carry these characters
(the example shown was `Q&A #3.pdf`).

- **RULED.** James: *"? # etc shouldn't be allowed as they are literally
  urlencode protected params. Nothing that breaks URLs. Nothing that breaks
  OS file paths."*
  - `?` and `#` are not allowed in a name, with the other characters URL
    encoding has to protect.
  - Two tests for any name: it must not break a URL, and it must not break
    a file path on an operating system.
- **Applied to tag words (the PM's side session's application, not his
  words):** the reading already put to him stands. After the fold, the
  ASCII of a word is `a–z`, `0–9`, `-`, `_` and `.`; letters and digits of
  every script and emoji stay, since he ruled the Unicode fold the same
  day. A word can't end with `.` (Windows can't hold such a name). Detail
  in [[2026-11-25-tag-model-spec]] section 2.1.
- **File names: he gave no separate answer, and the reply reads as
  covering them.** He was shown the recommendation to leave file names
  alone, with an example containing `#`, and answered that `?` and `#`
  shouldn't be allowed and named OS file paths. `files-name/2` as built
  admits printable ASCII less `/` and `\`, so it admits `#`, `?`, `%` and
  the characters Windows refuses (`< > : " | ? *`). What the file-name rule
  becomes is the integration owner's to apply (file names are outside the
  tag design); the side session's reading was passed on the same day and
  told to James so that he can correct it.
- **Not settled by this:** Windows' reserved device names (`con`, `aux`,
  `nul` and the rest), which also break a Windows path; and two file names
  in one folder that differ only by capitals, which Windows and macOS can't
  hold together (naming question Q7).

— ruled by @james, 2026-11-26

- No `Retirements.md` row, for the reason given in the section above.

### Names — Windows' reserved names are allowed; the tests are URI safety and free delimiters

Corrects the section above. He had been told how his answer was applied:
tag words still allowed Windows' reserved device names, and the
integration owner had refused them for file names.

- **RULED.** James: *"Don't refuse windows reserved names. I only care
  about URI safety and us having some delimiters we can use for URL syntax
  (maybe using < for outgoing edges and > for incoming edges and such for
  searches or putting some cool core actions into the URL for core EFS
  things instead of query string for everything)"*
  - Windows' reserved device names (`con`, `aux`, `nul` and the rest) are
    not refused, in file names or in tag words.
  - The tests for a name are now two: it is safe in a URI, and it leaves
    EFS delimiters free for URL syntax. This replaces "nothing that breaks
    OS file paths" from the section above; a rule that rested only on an
    operating system's limits has lost its reason.
  - **Direction, not a ruling:** EFS links may carry syntax in the path
    itself, not only in the query string. His examples: a mark for
    outgoing and for incoming edges in searches, and core actions. He
    offered `<` and `>` with "maybe".
- **Application by the PM's side session (not his words):** the tag-word
  rule stands (letters, digits, emoji, `-`, `_`, `.`), since it is URI
  safe and leaves every other punctuation mark free for syntax. The "no
  trailing dot" rule for words now rests only on links (a full stop after a
  pasted link is trimmed), so it is a proposal of the side session and not
  a consequence of a ruling. What the file-name rule keeps is the
  integration owner's to re-apply.

— ruled by @james, 2026-11-26

- No `Retirements.md` row, for the reason given two sections above.

## 2026-12-06

### Ethereum first; older EVMs and other chains get a derived edition

Answers the one-bytecode question in FJ-27 (contracts-v2 `docs/SHANGHAI-PORT.md`
on the port branch, "The decision"). He had been told the port's measured cost
(about 0.3% to 1.3% more gas per write at Sepolia's prices), and that the
contracts dev and the PM recommended one Shanghai bytecode on every chain.

- **RULED.** James: *"I'd rather EFS v2 be modern and try to use all new EVM
  features but Humanode is a thing I'm targeting to see if any opportunities
  come from it. So if we need Humanode / old EVM stuff then lets try to
  design it in a way where it's somewhat hidden and doesn't cause too much
  grief to the "real" codebase. And yes, this might cause bugs but I'd rather
  EFS v2 be Ethereum aligned with forks for alternatives than compromise the
  core project for Humanode or other non-Ethereum chains. Hopefully we can
  engineer this in an elegant way."*
  - The core build targets current Ethereum and may use every new EVM
    feature. It is not held back to the oldest chain EFS runs on.
  - Older EVMs and non-Ethereum chains (Humanode's Shanghai first) get a
    derived edition, a fork, kept out of the core codebase's way. The edition
    carries the cost of keeping up; the core does not wait for it.
  - He accepts that an edition may have bugs the core does not.
  - This overrules the recommendation of one Shanghai bytecode for every
    chain.
- **Application by the PM (not his words):**
  - contracts-v2 main stays the modern build, and nothing Shanghai merges to
    it. How the edition is kept (a fork branch, a small overlay that main
    never builds by default, or something better) is the contracts dev's to
    propose, against four tests: main's code and gas get no worse for the
    edition's sake; main's required checks don't depend on the edition; Type
    ids stay identical across editions, so records stay portable; the edition
    reproduces the port's Shanghai bytecode, so a Testnet 5 deployment made
    from the port stays a valid edition release.
  - The deploy-time factory that Humanode mainnet needs belongs to the
    edition unless the core wants it for its own reasons.
  - The SDK and the client keep chain differences as data (a chain profile,
    the deployment document) rather than as branches through core code,
    where they can.

— ruled by @james, 2026-12-06

- No `Retirements.md` row: the only live mention of the one-bytecode option
  was the FJ-27 question itself, updated in the same commit.

## 2026-12-08

### The lens list decides what is read; the reader stays on top

Answers the PM's question of the same night: in a person's own folder, does
the owner's saved view take the community vote's place? It restates the
2026-11-25 "Homes follow the lens" ruling above and extends it to view
settings, so both read through the same list. The model it answers is in
[[2026-12-08-folder-tag-community-space]].

- **RULED.** James: *"The user's settings and data come first as they are on
  top of the lens list by default (but the lens list can be modified and
  determines what we read). So we have the lens list but sometimes we add
  item specific entries in the middle, but user still wins unless they remove
  themselves from the top. When you view JamesCarnley.eth the lens list would
  be: user, jamescarnley.eth, optional public, efs defaults."*
- **The order.** The reader comes first, then the place's own entry. For a
  home or an owned folder that entry is its owner. For a shared space like
  `/humanode/` it is the community vote. Then "public" (everyone) if it is on,
  then the EFS defaults. The reader can take themselves off the top.
- **Open detail, for the tag talk:**
  - Today's client reads "everyone" after the deployment's default lens
    (2026-12-03). His order puts "public" before "efs defaults".
  - It is not yet settled whether "efs defaults" means the deployment's
    default account, the app's built-in settings, or both.
  - On Testnet 5 the deployment's default account holds nothing, so the
    difference does not show there.

— ruled by @james, 2026-12-08

### Folders belong to no one; one view model; build it right before Sepolia (later the same night)

- **DIRECTION, the model still to be confirmed.** James: *"Folders can't "belong" to anyone. At least in my
  mental model. Tag names / topics are global and shared. The data attached to them can have a publisher,
  author, etc but the tag names themselves are schelling points."* And: *"Again, "tag view", "folder view",
  and "community view" are all similar to maybe even the same thing. The config file determines what it
  shown and the EFS web client has a default config file if no config file is set by anyone."*
- **Priorities.** *"We have time to iterate a code. Don't wait on big changes if we need them. This is core
  dev time. […] part of this Humanode sprint is to get EFS v2 ready for Sepolia too […] We need to build it
  right. We need to do the hard and big things."* And: *"Let's worry about optimizations for when we deploy
  and I don't plan on deploying until we are ready. We can do everything locally for now. So just put the
  files onchain"*.
- **How the PM applies it (not his words):**
  - The eHMND savings are parked until the deploy: `--no-seed`, no gateway, the theme pictures and batching.
  - All files stay on chain.
  - The PM's reading of his model, and the questions for him, are in
    [[2026-12-08-folder-tag-community-space]] ("Later the same night").
  - The devs start the engineering analysis now; building waits for his answers on that model.

— direction from @james, 2026-12-08

### Answers on the shared-paths model (later the same night)

Answers the PM's five questions in [[2026-12-08-folder-tag-community-space]] ("Later the same night").

- **Q1, folders with their own id and one creator. DIRECTION, options wanted.** *"I think so. Tags are
  generic / shared. Folders are just some kind of typed thing made from a tag or our type system... not sure,
  need info on this and options. But users can share folders too. Users share all kinds of names in EFS as we
  go to test.txt and there's multiple addresses with data underneath. This is a shared namespace that we
  browse via apps and lenses."*
- **Q2, can a tag have no name? RULED for tags; file names open.** *"Normal tags have no name. "This image is
  tagged 'clouds'" is valid and how we find things with clouds in them. File names are tricky. Not sure how
  they work today or how they could work via tags. My instinct: "This file is tagged 'humanode' and also
  tagged via a name tag with value 'test.txt'". Would love to discuss."*
- **Q3, the community vote. DIRECTION; the demo cheat is RULED.** *"The vote is just data attested to the
  folder by the lens. So the /humanode/ folder would be a normal folder unless you view it via the '0x19289'
  lens which is the humanode community dao and then we load their config file and show the poll. How we know
  /humanode/ is associated with the DAO address is an open question. For the demo we can cheat and add the dao
  address to the default lens list."*
- **Q4, restart the local alpha.** *"Yes restart."* Done the same night at client-v2 main 508541e.
- **Q5, no renaming shared folders. RULED.** *"Yes."* A path's id is its words, so a shared folder cannot be
  renamed or moved. To rename one, alias the new path to the old one, or attach the files again at the new
  path.
- **Open, for the discussion he asked for:**
  - How folders arise from tags or Types (options paper to come).
  - How file names work: a name tag on the file, a name on the attachment, or both.
  - How a place is associated with a community's address.

— ruled and directed by @james, 2026-12-08

### Layers, names per folder, folders as typed items, and settings that cascade (later the same night)

Answers the options page [[Reviews/2026-12-08-shared-paths-options]] (questions 1, 2, 8 and 9) and the PM's
(b)/(c) question on names.

- **Keep the layers apart. DIRECTION.** *"I think we're merging different layers here. Bottom is EFS v2 data
  model > tags > app concepts (files and folders) > complex app stuff. So talking about tags and files and
  folders at the same time is confusing."* And: *"viewing the "clouds" tag /clouds/ should list all items
  tagged cloud by default which is more than just files and folders."*
- **Names are per folder, with a global name possible as well. RULED in direction; the data model is open.**
  - *"Names are per "folder"."*
  - *"the image tagged with 'cloud' won't really have a "name" in the generic tag view... but if someone says
    "this image will be in the top left cloud folder with name 'nimbus.png' then we show that. Does it have a
    global name? It could. It could have both a global name and a folder specific name. And we have a hierarchy
    to show the file name the same way we have a hierarchy to show the display name of addresses (ENS > EFS
    names > raw address)."*
  - *"The file bytes should definitely live on their own and be linked from elsewhere for deduplication and
    schelling point reasons. And that binary can be tagged with a name and other metadata without being put
    into a folder. But when someone tags it into a "folder" then it can also have folder specific names and
    other metadata. How this looks in the data model is up in the air."*
- **A folder is a typed item attached to a path, and it may be empty. DIRECTION.** *"I feel like folder as a
  typed item attached to a path can have items and be empty both just fine. We ran into this problem in v1 and
  solved it. We just need a clever way that keeps the data model clear and simple."*
- **Saving a view: both places. RULED.** *"We need both. Saved to this device since users might have phone,
  tablet, computer, watch, tv which each need their own settings but also they can save a setting to the chain
  which is their default setting."*
- **The default lens list: both places too. RULED.** *"Default lens list should be part of the web client. But
  also it should work like 2. above as the client has a default lens list but user can save their default lens
  list to the chain and have it auto-populate to new devices."*
- **Settings load through two cascades. DIRECTION.** *"Basically the lens list should go through
  "loadConfig('/efs/lenslist')" (names just for conversation purposes) which I've described a lot in EFS v2
  designs and notes. Config is loaded with two hierarchies... from what thing is device > chain and then from
  which folder aka /efs/foo/bar/lensList would check bar/lensList then fool/lensList then efs/lensList then
  root/lensList. And this is a bad example but each one of those would check each lens in the lens list so
  bar/lensList would check user address first then efs defaults and if nothing found continue up the chain."*
  - The PM's reading:
    - First by source: this device, then the chain.
    - Then by place: the deepest folder first, walking up to the root.
    - At each place, each lens author in order.
    - The first setting found wins.
  - The PM could not find his earlier write-up of `loadConfig` in the vault (searched Designs/ and
    Brainstorms/ for loadConfig, lens list, cascade and settings). If it lives elsewhere, it should be linked
    here. **Found later the same night:** [[Ideas]], "Settings inherit down a path" (his words of 2026-11-25,
    with three rules to design in). See [[Reviews/2026-12-08-prior-designs-check/README]].
- **Still open from the page:**
  - what to show on Dec 15 (question 0);
  - created folders going away (3);
  - addresses' own trees (4);
  - "and below" lists for files (5);
  - the root (6);
  - a place naming its community (7);
  - folder names as lower-case tag words with labels (part of 1);
  - what a tag attaches to (the bytes, or a file that has versions).

— ruled and directed by @james, 2026-12-08

### Settings are not read through the lens list (later the same night)

Corrects the PM's reading of the `loadConfig` cascade in the section above.

- **RULED.** James: *"Sorry, for loadConfig it shouldn't use the lens list since config is sensitive. The list
  it checks are user address, then "os maintainer" address, then efs defaults. Config is somewhat sensitive.
  There might be multiple types of config but data and config are different."*
- **The PM's reading:**
  - Settings are checked against a fixed list of authors: the user, then the OS maintainer's address, then the
    EFS defaults. They are never checked against the reader's lens list, and never against "everyone".
  - The path walk (the deepest folder first, then up to the root) and "this device, then the chain" still apply.
  - Data (files, names, tags) is still read through the lens.
  - This supersedes the PM's interim "everyone" rule for settings (Decisions.md, 2a4c3fa and 555229f).
- **Open:**
  - Which settings count as "config". In particular, is a folder's look (theme, panes, the community poll) config,
    on the fixed list, or presentation data read through the lens, the way he described the Humanode DAO's view on
    the same night?
  - Who the "OS maintainer" is, and where its address comes from.

— ruled by @james, 2026-12-08

### One place, many views; the view's config decides the display (2026-12-08, late night)

- **Asked by the PM:** five short questions (is a place's community a setting and a folder's look data; nearest
  folder or more trusted author; a lens list saved on chain; who the OS maintainer is; folder names as typed), and
  whether `/humanode/` is one place.
- **His words, verbatim, on the view and its config:** *"Yes, everything about how we display a folder / tag is
  from that config file. Which addresses to load data from, which panes, themes, etc. If no config is set then we
  display the tag / folder the default way. Maybe "tag view" and "folder view" are different "views" of the same
  path that load different data and have their own styles. These "views" are kind of like apps with a CSS file etc
  and maybe in the future a JS file for interactivity but right now the view just specifies what data to load and
  how to display it."*
- **On where the config is looked for:** *"We look for config in the current folder and go up from there."*
- **On a lens list saved to the chain (public, a new device asks once):** *"Not sure exactly what they means."*
  Not answered; to be asked again in plainer words.
- **On the OS maintainer:** *"The OS maintainer is part of your config in the client and on chain if you want to set
  it there. It's a super important setting so changing it is akin to installing or upgrading Ubuntu for example."*
- **On folder names:** *"I think folder should have its text ID and also a display name that can be set per
  language. The URL would have its text ID that everyone shares."*
- **On one place:** *"Yes I think /humanode/ is one place. Different apps treat it differently and were hardcoded to
  the Browser app right now. Inside the Browser there are Views which let you "view" /humanode/ differently. Tag
  view shows all items tagged 'humanode'. Folder view shows all files and folders tagged to /humanode/. Another
  view might be Media which shows all images and videos in a Plex style UI. The Views need to be fleshed out but
  they make sense to me and have been how I've been thinking about things. We also need a way to specify a view in
  the URL. So maybe /#<chain>/(Maybe @AppName or #TagName here)/path/to/folder$ViewName"*
- **On the contracts dev's model:** *"Fable for contracts is set that way as contracts are hard and I want them
  solid."*
- **The PM's reading:**
  - `/humanode/` is one place with one id. This closes C1 (Decisions.md, 2026-12-08 evening): there is no separate
    "root folder" kind. A tag view, a folder view and a media view are views of the same place.
  - A view says what data to load and how to show it. For now views are built into the Browser; later a view may
    bring a CSS file, and later still a script.
  - A place's config picks the view and its options: which addresses to load data from, panes, theme. With no
    config the place shows the default way.
  - The config is looked for in the current folder first, then each folder above it. He described the same order
    for the lens list earlier the same night, so "nearest folder first" is the order for every setting until he
    says otherwise.
  - The OS maintainer is a setting kept on the device, and on chain if the person chooses. Changing it is a
    deliberate, heavy act, like installing an operating system.
  - A folder has a text id, shared by everyone and used in the URL, and display names per language. The contracts
    already have a per-language label on a path (`label:<language>`), so no new record kind is needed.
  - The contracts dev stays on Fable.
- **Open:**
  - The lens list saved on chain (asked again).
  - How a link names a view. His sketch uses `$ViewName`, with `@AppName` or `#TagName` before the path. `$` and
    `@` are legal in file names today, and `#` cannot appear in a `web3://` path, so the PM will propose a form
    that needs no change to the name rules.
  - When a sub-folder shows inside a folder view: once anyone registers the path, or only when an author the
    reader's lens includes has said there is a folder there.

— ruled by @james, 2026-12-08

### A saved lens list, reserved characters, visible App/View/Lens in links, and which sub-folders show (2026-12-08, late night)

- **Asked by the PM:** (1) a lens list saved on chain is public for now with a warning, and a new device asks once
  before using it; (2) how a link names a view; (3) when a sub-folder shows in a folder view; (4) whether files may
  sit at the very root.
- **His words, verbatim, on (1):** *"Sure those sound good."*
- **On (2):** *"$ and @ are legal file name characters? I thought we restricted all URL / URI specific things? And
  we need to save some common ones for delimiters. Display names handle cases where special characters are
  importing to the name like A$AP Rocky or something. Having a view be a normal query string parameter works but I
  was hoping we could have important things like View and Lens have special syntax so it's easier for people to
  see with less used stuff as generic querystring stuff. The App and View totally change what you see and how you
  interact so those seem like they should be pretty visible. But again, engineering is where we hash these things
  out. What would ;media tell us? Is that a view? A filter? So ;media is load photos in media view? Could be good.
  We should definitely restruct $ and @ and # and % etc. I thought about @ for addresses as that makes sense... but
  lenses are at the end. We could put lenses near the beginning of the path. But yeah we need a good delimiter for
  App and it needs to be near the beginning."*
- **On (3):** *"We did a lot of work on this in v1. The name is global but we are viewing /humanode/ as a lens so we
  show folders that the lens has "pinned" here or that have data inside of them from that lens. It can get complex
  but we shouldn't show all folders unless we are in the everyone view. And v1 has Pins and Tags. Maybe ask v1 dev
  about them. Not sure what v2's data model actually looks like in detail. But in v1 you see directories made by or
  have data inside and they can be empty and still show up. I think there's an ADR for this."*
- **On (4):** *"What are pros of not allowing files at root? Does it buy us anything or extra simplicity?"* A
  question back, not a ruling.
- **The PM's reading:**
  - A lens list saved to the chain is public for now, with a warning before saving. A new device asks once before
    using a saved lens list, and likewise a saved OS maintainer.
  - `$` and `@` are to be refused in names, and more characters kept free as delimiters. Display names carry the
    characters a text id cannot. The exact list is not yet confirmed.
  - App, View and Lens should be visible in a link and not hidden among query parameters. The App goes near the
    beginning. The Lens may move near the beginning. `;media` as the view is acceptable to him ("could be good").
    The exact grammar is not yet confirmed.
  - A sub-folder shows for a lens when a lens author pinned it there or has data inside it. A pinned folder shows
    even when empty. Every folder shows only in the everyone view. v2 should match what v1 worked out; the v1 ADRs
    are the reference.
- **Open:** the exact reserved characters; the exact link grammar; files at the root.

— ruled by @james, 2026-12-08

### The link shape for now, every URL delimiter kept free, and files at the root (2026-12-08, late night)

- **Asked by the PM:** (1) is the link shape `#sep/~app/@lens/path;view?other` right; (2) refuse `$ @ ! =` and a
  leading `~` in names while keeping `( ) ' , & +` legal; (3) allow files at the root.
- **His words, verbatim, on (1):** *"I guess that shape is fine for now. We can change before finalizing."*
- **On (2):** *"I want to keep those delimiters for now. () might be needed for bash style chaining data between
  apps or something or array syntax (though that would likely use []). & is already used by query string. + seems
  good for chaining. I just want to give us flexibility to allow these sharable URLs to contain everything needed
  to display the right app, data, view, array, command line args, etc etc in a good way. We can revisit this before
  freeze. And also when the "OS Drives" agent works on our Windows / Mac / Linux drive connectors and we need to
  deal with their file name restrictions too."*
- **On (3):** *"Yes, allow them. If we don't allow them then we need to decide what's special about root. Maybe
  this is where we split off weird data from EFS data like /addresses/ are ethereum accounts, /ens/ is ens names,
  /blocks/ show you chain blocks, /attestations/ show you EAS attestations, or something. Haven't thought this out.
  But we have EFS data and non-EFS data and we need to allow onchain and web client apps to read that stuff too
  probably. But again... files at root is fine for now but we can change that choice to solve these other problems
  if needed."*
- **The PM's reading:**
  - The link shape is the working form, not final: chain, then `~app`, then `@lens`, then the path, then `;view`,
    then `?` for minor settings. Each part appears only when needed.
  - Names refuse every character a URL reserves, so all of them stay free as delimiters. Added to the refused
    list: `@ $ ! = ( ) [ ] ' , & +`, and `~` at the start of a name. Already refused: `/ \ # ? % < > " | : * ;`.
    A name that needs one of these gets a plain text id and a display name. To be revisited before the freeze, and
    when the OS drive connectors meet Windows, macOS and Linux file-name rules.
  - Files may sit at the root. The root is a place like any other. This can change if the root is later needed
    to separate EFS data from other data.
- **Open (his own, not asked):** whether top-level names such as `/addresses/`, `/ens/`, `/blocks/` and
  `/attestations/` should show non-EFS data. Recorded in [[Ideas]].

— ruled by @james, 2026-12-08

### No artificial limits without very good reasons; path depth (2026-12-08, late night)

- **Context:** the PM reported that the SDK capped a shared path at 32 words while the contracts' tag design says
  "A 64-word path works."
- **His words, verbatim:** *"I don't like artificial limits without very good reasons. Why cap paths at 64? That
  seems low. OS's have paths with much deeper hierarchies than that"*
- **The PM's reading:**
  - A standing rule: no fixed limit goes into EFS unless it has a very good reason, written next to it.
  - Path depth has no cap. This repeats his tag-talk ruling above ("no small depth limit"), where 64 was his own
    example of a deep path and never a ceiling.
  - What may bound depth is the chain's own cost, measured and stated, never a constant picked by a developer.
- **What the PM found:** contracts-v2 has no depth cap (`RealmIndex`: "No depth cap: the walk is bounded by gas
  alone"). The SDK had three: 32 words for a shared path, 32 levels for a settings read, and tag reads that stop at
  64 words. See [[Decisions]], 2026-12-08.

— ruled by @james, 2026-12-08

### Settings are read nearest folder first, trust settings included (2026-12-08, late night)

- **Asked by the PM, after the Codex review:** for settings that decide who you trust, should your own value
  always beat the OS maintainer's? The example was a lens list you set at the top, a lens list the OS maintainer
  set on `/apps/arcade`, and you opening `/apps/arcade/scores`. The PM recommended "yours wins everywhere".
- **His words, verbatim:** *"Config is local first so if /apps/arcade/scores has no data for the user then we fall
  back to maintainer. Then if none we check /apps/arcade/ the same way. User might set something at /apps/ which
  affects all apps but maintainer might set something needed for /apps/arcade/ and the more specific value should
  win since the user's config was general and not meant specifically for arcade."*
- **The ruling:** nearest folder first, for every setting. The PM's recommendation is not taken. This is the third
  time he has described this order, and now with the reason: a more specific value beats a more general one,
  whoever set the general one.
- **The PM's reading:**
  - At each folder, starting at the place itself: the user's value, then the OS maintainer's, then EFS defaults'.
    The first one found is used. If the folder has none, the same check runs one folder up, to the root.
  - The user wins at a folder by setting a value at that folder.
  - "Local first" is read as "the most specific folder first". At one folder, the user's device value comes
    before the user's published value, which still needs a local yes on a new device.
  - Unchanged: the OS maintainer is chosen by the user and never read from the maintainer. A value whose source
    cannot be read stops the walk and is reported.

— ruled by @james, 2026-12-08

### One EFS v2 build, from the repos' main, for both Humanode and Sepolia (2026-12-08, night)

- **Context:** he asked how long until changes show in the client. The PM's answer listed work sitting on an SDK
  branch, a planned client preview branch, and a `docs` rename done only in the Humanode edition.
- **His words, verbatim:** *"Lets keep just one EFS v2 build. Should work on both humanode and sepolia. Built from
  the repos main. Then I test it. We have no real deployments yet so I want to try our latest code and not get
  caught up in branches and PRs and such. Let's just focus on one client and try to sync it so I can test it
  regularly."*
- **He also asked:** *"If I give you feedback on the client I currently see is that actually helpful at all?"*
- **The PM's reading:**
  - One stack: contracts-v2 main, sdk-v2 main, client-v2 main. What he tests is client main, kept in step by the
    PM after every green push.
  - No preview branches are shown to him, and work does not wait on a branch longer than a review takes.
  - The same build serves Sepolia and Humanode. No separate Humanode edition is kept on branches.
- **Open, asked back:** whether "one build" means one bytecode for both chains (main compiles for the older
  Shanghai rules) or one source on main compiled two ways. This touches his ruling of 2026-12-06 that the core
  stays modern Ethereum and Humanode is a derived edition.

— ruled by @james, 2026-12-08

### One codebase: modern by default, with patches for old or unusual chains (2026-12-08, night)

- **Asked by the PM:** does "one build" mean (A) one bytecode for both chains, with main compiled for the older
  rules Humanode runs, or (B) one source on main built two ways? The PM recommended (A) until the freeze.
- **His words, verbatim:** *"B. We might need this infrastructure to support other EVM chains and L2s which are
  slightly different than Ethereum mainnet. I'd like one codebase that tries hard to fully use all new EVM
  techniques but also has patches, special builds, or just if statements for specific compatibility with old or
  weird chains. Let's attempt to do that well without causing a mess, but having a separate humanode branch will
  definitely cause a mess."*
- **The ruling:** (B). The PM's recommendation is not taken.
- **The PM's reading:**
  - One codebase on main. Its first target is modern Ethereum, and it uses new EVM features freely. This keeps
    the 2026-12-06 ruling that the core stays modern.
  - Support for an older or unusual chain is part of that codebase: a patch, a special build, or a runtime
    check. It is not a branch. This replaces the 2026-12-06 arrangement of a separate edition branch, and the
    PM's rule "nothing Shanghai on main".
  - Humanode is the first such chain, not a special case. The same machinery should take another EVM chain or
    L2 without a redesign.
  - "Without causing a mess" is a requirement, not a hope: the compatibility code has to stay small, in one
    place, and tested on every change.

— ruled by @james, 2026-12-08

### Original authors survive a copy; one person with several keys; Type versions before any freeze (2026-12-08, night)

Given in reply to the PM's check of the built v2 against the data model
([[../../Reviews/2026-12-08-data-model-check]]).

- **A copied post keeps its original author. His words, verbatim:** *"If we make a web3 Twitter / credibly
  neutral public square and Vitalik posts tweets then I want to know those tweets were authored by Vitalik. But
  I also want Bob to be able to copy Vitalik's tweet to a new chain and reads there still knowing that
  Vitalik.eth made the post. The original author needs to be kept for context and historical accuracy. I know we
  did a lot of work on "EFS accounts" which bundle multiple addresses which maybe throws a wrench into this but
  is Vitalik signed something then checking that signature seems easy. You understand the use case I described
  right? Let's ensure that works at least."*
- **One person, several keys. His words, verbatim:** *"we definitely know people will have multiple keys (one
  for phone, tablet, computer, etc) and will need to rotate them so we did a LOT of work on KEL so that when we
  look at an EFS tweet the author says Vitalik.eth even if it is an EFS specific key. I don't want to lose this
  as it's crucial for the social layer and governance. My voting key is sacred and different than my tweet key
  but they are both still me."*
- **Type versions and families. His words, verbatim:** *"How hard would the type system we spent so many weeks
  designing be to integrate this into our build? Definitely feels needed before mainnet or any kind of freeze but
  I guess could be added later for our humanode testnet stuff."*
- **Fixed limits again.** On "a record can link to up to 8 other records": *"Why this limit? … No idea what
  this limit even means or why it exists but it sounds bad."* The standing rule of the same day applies: no
  fixed limit without a very good written reason.
- **The PM's reading:**
  - The copy case is a requirement and becomes a named acceptance test before any lasting deployment: Vitalik
    posts on one chain, Bob copies the post to another, and a reader there sees the original author as
    verified and Bob as the copier. It must hold when the post was signed by a key that speaks for Vitalik and
    is not his wallet key.
  - Multi-key identity (one person; several keys with different scopes, such as a voting key and a posting
    key; rotation) is a requirement that must not be designed out. The August 12 reset reopened the July
    mechanism (the KEL topology), not this need.
  - Type versions and families are required before any freeze and may follow the Humanode testnet work.
  - Correction of the PM's own summary: T-5 (2026-11-25, "We always use addresses as the ID for users /
    contracts") is about what data attaches to, a person's home being their address. It does not say a person
    has one key, and it does not conflict with any of the above.

— stated by @james, 2026-12-08

### HumanodeCon: votes are counted on Humanode mainnet and labelled verified

Answers the PM's question of the same night, after Humanode told James that Testnet 5's Biomapper is not a real
check: should the demo's library stay on Testnet 5 while its votes are counted on Humanode mainnet by the real
Biomapper? Detail in [[Decisions]] (2026-12-08).

- **RULED.** James: *"Yes. And label them verified, don't hem and haw because we are testnet. Biomapper is
  working. Let's make it look real, because it pretty much is."*
- **The PM's reading:**
  - The two vote contracts (the counter and the Biomapper gate) go to Humanode mainnet. James deploys them with
    his own key. EFS itself stays on Testnet 5.
  - A poll counted there by the pinned counter and gate carries the full "Verified unique humans" label. The
    label is decided on the chain that counts. It is not lowered, and no test wording is added to it, because
    the files are on a test network.
  - Plain facts stay on screen where they belong: the library's network is named Testnet 5, and the poll says
    which network counts it.
  - Unchanged: the test gate always reads "Test"; a local chain never earns the verified label; Testnet 5's own
    Biomapper, which Humanode says is not a real check, reads as a test. The demo no longer uses it.

— stated by @james, 2026-12-08

### HumanodeCon: show something built; ask nothing of the audience live

Follows the PM's report that only 60 wallets are verified on Humanode mainnet in the current generation.

- **RULED.** James: *"I'm not sure how many people will vote live. This is an online conference. And yeah, not
  many people have verified with Biomapper... but maybe more will with the conference. But anyway, we should build
  something and show it at the conference and not expect people to do something in real time."*
- **The PM's reading:** the demo shows the vote working, with James's own verified wallet or a vote he cast
  earlier. No beat depends on anyone else acting during the talk. The poll stays open afterwards for anyone who is
  verified.

— stated by @james, 2026-12-08


### Folders at shared paths: v1 is the reference, and the foundation comes before the timeline (2026-12-10)

Said while testing the client, where "New folder" was missing at a shared path.

- **His words, in order:** *"Why can't we make new folders? That seems simple"*; *"You can also reference how v1
  does folders"*; then: *"Whatever you do, do it in the best engineered way we can with future proof and highest
  quality in mind. This foundation will be how things work forever so we need to get it right regardless of today's
  timelines."* On the Testnet 5 run: *"I don't have a date for the testnet 5 run. After this local dev is done and
  ready to deploy. Hopefully today."*
- **The PM's reading:**
  - How folders work at a shared path is a foundation decision. It is decided on its merits, written down as one
    rule, and kept in the SDK so every client follows it. No quick client-only version is built first.
  - v1's worked-out answer (contracts ADR-0038: the folder exists for everyone; showing it in a view is each lens
    author's own mark; marks are added up the tree on save) is the reference, as in his 2026-12-08 ruling above.
  - A date for the Testnet 5 run follows the work, not the other way round. The deploy waits for any decision
    that could change the contracts release, because the loan covers one deploy.
- **Open:** the form of the mark on the chain (v1's tag on the sub-folder, or a named entry that points at it).
  The contracts dev is asked to compare them with measured gas; the PM then rules and James can overrule.

— stated by @james, 2026-12-10

### v2 is built for real; the Humanode deployment is an experiment that may be reset; pace (2026-12-10, afternoon)

Said after the PM asked whether the Testnet 5 deployment is a demo to be replaced or kept, and after a list of
eight questions for Humanode.

- **His words, on the deployment:** *"This EFS v2 work we're doing is intended to be the long term production
  client. Anything humanode specific should go into a library or maintainable thing we can work on in addition to
  the real Ethereum stuff. Maybe I mis-read the question. This humanode experiment forced me to get the EFS v2 work
  done but obviously it's not production ready so I don't want to throw anything away and want to iterate on it hard
  going forward. Ensure everything is upgradable so we can iterate. Though we can probably do full resets if needed.
  I honestly don't know if anyone will use this experiment for real, I'm only doing it for my presentation and kind
  of doubt anyone will actually care. If people do... well... that's a success problem and we should be prepared to
  run with it. But for now we are building for real but able to move fast and break things."*
- **On pace:** *"And you guys do move fast... I've noticed yall give really long days long timelines when AI
  agents / you guys do things in hours at most. So I feel like we can do it."*
- **On the questions for Humanode:** *"I haven't asked any questions yet. A lot of those seem like edge cases that
  we can fix quickly if they actually happen. And I can handle the wording. Hopefully I can get feedback from them
  if I demo it tomorrow. What essential questions do we have?"*
- **Also:** he now holds real HMND in his own wallet (JamesCarnley.eth). He has the Codex PM looking into file and
  folder names and into browsing into files, and will pass on the result.
- **The PM's reading:**
  - The code (contracts, SDK, client) is the long-term product and is never thrown away. The data on Testnet 5 is
    an experiment: that Realm deploys on the current release and may be reset.
  - Humanode-specific parts stay where they are: the SDK's Biomapper integration, the vote contracts' own folder,
    and build targets in main. No Humanode branch.
  - "Upgradable" is asked of the design: the contracts dev writes a one-page map of what can change in place on a
    deployed Realm, what cannot, and where a reset is the honest answer.
  - Work is sized in agent hours. The SDK dev's "11.5 days" for the folder calls was a human figure; its first
    piece took about two hours with two review rounds.
  - Open design points no longer wait on him: the PM rules on the recommendation, records it, and he overrules
    when he sees something he does not like. Ruled this way today: "/" is one place for everyone on every chain;
    the root holds files, folders and settings, no tags; no top-level names are reserved now; the folder mark's
    purpose word is `subfolder`; tagging a thing at a path counts as data inside it.
  - Questions go to Humanode only when the answer would stop the demo or cannot be fixed quickly by us.

— stated by @james, 2026-12-10

### EFS is a graph database in three layers; the Tags app with a file-system View; everything has a link (2026-12-10, evening)

Said after the PM wrote "The root holds files, folders and settings, but not tags" and "no top-level names are
reserved now".

- **His words, on tags and files:** *"These are two different concepts right? Tags are a lower level. Files and
  folders are built on the tags. To me efs://clouds/ is the clouds tag. But we can also run a Browser app that
  displays files and folders associated with the clouds tag / location. Is this blowing things up? Do I need to
  update my mental model? I think we need to keep the layers in mind when making all these decisions."*
- **On the apps:** *"Having only the Browser app makes this hard for even me to grok. Files can be tagged, yes. But
  browsing a folder is kind of like viewing everything tagged. The Browser app could display both. Or we could have
  a Tags app that is dedicated to browsing tags with a Booru / Sankaku type UI. It would display the resulting
  files and folders similarly to the Browser app but might be displaying data that Browser wouldn't show like Chess
  games tagged with Cloud. Does this all make sense? We might not be at the right level of abstraction but I'm
  keeping it in my head. The OS is the long term goal. Tags are general. Files and folders can be used by the Chess
  app but the Chess app might have all kinds of other data which could be tagged. If we want to just have the
  Browser app for now we could have a "Tag View" and "File View" toggle. But ultimately maybe they are separate
  apps. But honestly... no... in my mind the Tags app is what we are building and we are starting with the "file
  system" View (View as in an EFS thing that loads data and displays it in a specific way) which limits things to
  files and folders and displays them like Finder."*
- **On top-level names and links:** *""Are any top-level names kept for non-EFS data" We need to think through ways
  for apps, clients, and users to access these things alongside EFS tags and EFS files and folders. The URI / URL
  is one of the ultimate arbiters. It's our UI / API so anything important needs to be linkable via a URL. Even the
  Windows / Mac / Linux OS drives integrations will ultimately be figuring out a way for mapping our efs:// URI to
  a file path on those OSs. EFS is hyperlinkable and that's our north star. Everything we design needs to be in the
  URI either with special syntax for important or really user visible things or query string params. We keep
  rehashing old design stuff so we may have docs on this already but if not... well... humanode is forcing me to
  confront all this stuff head on. Codex is also good for designs so be sure to ask Codex to do deep research and
  designs for things we need and we can wait for the reply to discuss and implement. This seems like one of those
  cases."*
- **On names:** *"The list of characters in a file name seems related to above. Whatever we decide for names /
  Topics / schelling point nodes in the graph database also decides what flexibility we have in the URI. It's all
  related. And critical. Everything in EFS needs a web hyperlink. We need to ensure that works well. We restrict
  names based on that requirement plus whatever we need to make our EFS stuff flexible in the future. These IDs are
  meant to be human readable to an extent but I also assume Display Name properties will be what people actually
  see, especially in foreign languages as English is less meaningful. These schelling point IDs could just be a
  GUID but being somewhat readable is a UX nicety we are going for if it doesn't limit us technically."*
- **On the layers:** *"Another thing to keep in mind for you especially as you are my engineering contact: Keep
  the EFS layers in mind. 1. EFS Data Model for bytes, types, etc 2. Tags / Edges forming the graph database
  3. App layer of which File Browser is one and creates Files and Folders on top of above. I hope those layers
  capture things well. The long term elegance of the engineering and the flexibility we need to support lots of use
  cases depends on us keeping these layers (or other ones) intact and not muddled too much. The browser app
  shouldn't lock us into certain implementations. I wish the project was named Ethereum Database or something
  instead as File System implies so much baggage that is not part of the core."*
- **The PM's reading:**
  - **The three layers are a standing test.** Every design decision says which layer it sits in. A need of one app
    never becomes a limit in layers 1 or 2. This restates his ruling of 2026-11-25 (tags are the system layer; a
    folder is a Files-app thing) and agrees with the Codex PM's browsable-resources proposal of the same day.
  - **What is being built is the Tags app; the file-system View is its first View.** A Tag view and a File view of
    one place are both wanted in time. One app or two is open.
  - **The link is the north star.** Everything important is linkable. User-visible things get syntax of their own;
    the rest are query parameters. OS drives map `efs://` to host paths, never the other way.
  - **Names of shared places are limited by what links need and by what keeps EFS flexible later.** Readable is a
    nicety, never a technical limit. Display names carry what people see.
  - **Top-level names and file-name characters are questions of link design.** They go to Codex for research and
    design; we wait for the reply, then discuss and implement.
  - **The PM's sentence was loose.** It set app words (files, folders) beside a system word (tags). In layer
    words: the root is a node with no word, so nothing can be tagged with it; named entries, marks of child places
    and settings attach to it like to any place.
  - **Reopened by the PM because of this:** the mark's purpose word `subfolder` is a file-view word in the graph
    layer, and a purpose word can never change after the first lasting deployment. It stays the working word, in
    one constant, until the names design settles it.

— stated by @james, 2026-12-10

### The root is a node like any other, shown as the chain; chains are browsed like drives (2026-12-10, late)

Said after the PM wrote that nothing can be "tagged with the root" because it has no word.

- **His words, on the root:** *"Root is just the starting node / Topic in the database like any other. Its name is
  root but the display name is the chain. So on Sepolia efs://clouds/ is node root (Display: Sepolia) > node clouds
  (Display: Clouds ☁️). Does that track?"*
- **On chains:** *"Also, I expect the Browser app / EFS to display lots of chains at once so the path bar / url bar
  at the top would display something like: Sepolia + / Humanode + / Ethereum + / Base + … Where the + is just the
  divot you click to show the files / tags whatever underneath. So the root node of each is displays as the chain.
  The user can browse between chains like they do on Windows between C:\ and D:\"*
- **On apps:** *"The client should already be architected to allow for two apps to work already. Just asking if we
  should have a Files and Tags app? And maybe even a Voting / DAO app?"*
- **The PM's reading:**
  - It tracks with what is built. The root is one constant node with the same id on every chain; each chain holds
    its own contents under it; a path's id is the same on every chain too (the build refuses a release in which a
    Type id differs between chain targets). The chain is the drive, the path is the same everywhere.
  - "Like any other" is taken as a rule: every kind of statement that works at a place works at the root. The one
    exception built today is tags (and "same", "broader"). The PM asks the contracts dev for the cost and any hazard
    of removing that exception in the places release, and means to remove it.
  - The root's display name is the chain's name. The client takes it from its network list; a label on the root,
    read through the reader's trust list, may replace it later.
  - Several chains shown at once as drives is a client requirement, not built. Links already name the chain
    (`#sep/clouds/`, or a chain number; none means the reader's default).
  - Apps: Files and Tags are two Views of one place in one app (his words of the same evening). Voting is the
    natural second app; its screens live inside Files today.

— stated by @james, 2026-12-10

### Three layers or four: is the EFS File System a native layer of its own? (2026-12-10, night; open, PM recommends four)

Said a few hours after the three layers above.

- **His words:** *"On the layers... again maybe we have design files on this, but I did make EFS so that onchain
  contracts can share config data and other things easily so maybe files at least but maybe files and folders are
  more core than I made it seem. Not sure if they deserve to be on the same level as tags or still below but EFS
  provides native file support apps can depend on. I think that might fit the current model we have files and
  folders are reliable / immutable (but hopefully extensible via our type system) and a base primitive contracts
  can always rely on... so an "app" that EFS core provides and contracts and clients use like native parts of a
  system wheras third party apps might not exist on the chain or might be different so are more risky and dynamic.
  So either: 1. EFS Data 2. EFS Graph 3. App schemas or 1. EFS Data 2. EFS Graph 3. EFS File System 4. App
  schemas"*
- **Not ruled.** He set out two options and chose neither.
- **The PM's recommendation: four layers**, because it is what is built. Every Realm ships the file-system Types
  and laws at genesis, with the same ids on every chain, checked by the chain, with all-authors lists and an
  on-chain gateway. A third party's schemas get none of that by default: their statements are admitted unjudged
  and their readers check.
  - **What separates layer 3 from layer 4 is the guarantee, not the mechanism.** Both are Types and statements made
    of layers 1 and 2. Layer 3 is present on every EFS chain, the same everywhere, enforced by the chain and
    versioned with EFS, so a contract can depend on it. Layer 4 is whatever an app registers, where it registers it.
  - **Dependencies point down only.** The data layer and the graph never need to know what a file is. The file
    system is built on places and statements; a tag view works with no file code.
  - **Where each thing sits:** places (topics), tags, properties, "same", "broader" and the mark of a child place
    are the graph. Named entries, files, versions, folders owned by an author and content carriers are the file
    system.
  - **Known muddles against this picture:** the graph's laws and the file system's laws are one unit named for
    Files; the mark's purpose word is a file word; no packaged Solidity library reads a file at a path for a
    contract, and the gateway does not serve shared paths.

— stated by @james, 2026-12-10

### Anything vital must work on chain; contracts are first-class users of EFS (2026-12-10, night)

Said after Codex and the PM proposed a minimum file-system guarantee.

- **His words:** *"Also keep in mind another EFS north star which is anything vital to the system must work onchain.
  Third party contracts need to use this stuff too. We have a lot of fancy web client stuff but onchain clients need
  to use our SDK to read and write files, use basic folder tasks, and basically use core EFS features as Ethereum is
  the World Computer and the contracts are apps and will be extremely important in the future and EFS provides them
  all the important functionality of saving and loading data, coordinating, and other things needed to build
  hyperstructures."*
- **The PM's reading:**
  - A north star beside "everything has a link": a core feature is not done until a contract can use it, with a
    test where a contract does and a gas figure. A feature that only the TypeScript SDK or the web client can do
    is either not vital (looks, panes, display) or unfinished.
  - "Our SDK" for a contract is a Solidity library third parties import, versioned with the contracts release.
  - It settles the direction of the minimum file-system guarantee (files and basic folder tasks from a contract);
    the exact contents of the minimum stay open until James picks (PM recommends files, folders and reading a tag).
- **True today, checked in contracts-v2 at `7e18e28`:** Solidity builders for saving, editing, moving and removing
  files and folders exist (`src/lib/EfsFiles.sol`, `EfsTopics.sol`, `EfsNative.sol`); the reader contracts can be
  called from inside a transaction (an all-zero basis is an unpinned read) and take an explicit list of authors
  (`FilesPageReader.lookupName`, `listDirectory`, `LensReader.resolve`, `list`).
- **Not true yet:** no test has a contract resolve a file by name under a list of authors and use its bytes; there
  is no friendly read library and no published Solidity package; gas for a contract's reads is unmeasured;
  settings nearest-first, "same as" merging and sub-folder listing exist in TypeScript only; the on-chain gateway
  does not serve shared paths.

— stated by @james, 2026-12-10


### The minimum file-system guarantee: B for now, and it must not shut C out (2026-12-10, night)

Answering the PM's three options: A files only; B files, basic folder tasks and reading a tag; C everything vital
(settings nearest-first, "same as" merging, the everyone view, big-file range reads).

- **His words:** *"On guarantee: B seems fine for now but does this prevent us from doing C before mainnet freeze?
  I worry we will make decisions now that cause problems for us later. We need to ensure all onchain use cases we
  know about (which planning definitely contains) are accounted for."*
- **The PM's reading:**
  - B is the floor built and tested now. It is a list of what is promised, not a fence: nothing in it stops a C
    item from being added before the freeze.
  - The condition is the real ruling: every on-chain use case the planning vault contains, and everything v1 gave
    a contract, is listed against v2, and each is marked as either needing something that cannot be added later
    without regenerating or backfilling (a permanent name, a record or statement shape, a list kept from genesis,
    a law) or needing only a reader or library that can ship at any time. Everything in the first group is a
    requirement of the release, whatever letter it sits under.
  - Properties are part of the floor (next entry).
- **Owed:** the PM's on-chain use-case matrix in `Reviews/`; the contracts dev's "can it be added later" answer per
  row in the layer check page; Codex's constitution edit once the wording is final.

— stated by @james, 2026-12-10

### Properties are core in v2; a node's display name is a property (2026-12-10, night)

Said while the client's display-names work was in flight.

- **His words:** *"Also, now that you guys are making display names etc work... know that those are Properties. In
  v1 properties were key as they are guaranteed onchain bits of data everyone including contracts can rely on,
  especially in code. We need properties in v2. The display name of a node is a property."*
- **The PM's reading:**
  - A display name is the chain's label property and nothing else. No display name lives only in a client, a
    setting or a baked table. "A node" is every kind: a place, a folder, a file, a home.
  - Properties are a guaranteed on-chain primitive: a contract can set one and read one, in code, under an explicit
    list of authors. That joins the minimum guarantee.
- **True today, checked in contracts-v2 at `7e18e28`, sdk-v2 `80bb3de` and client-v2 main:** the purpose exists
  (`efs/purpose/property/1`); `EfsTopics.property` and `label` build the statements; a label is a text record
  bound under the key for its language; the chain does not judge a property (any subject, the root included; the
  value a record, a file or an address). The SDK has `planLabel`, `labelsAt` and `labelOf`; the client's "Name this
  tag" uses them. v1's equivalent was the single-value PIN read (`EdgeResolver.getActivePinTarget`), which its
  ADR-0041 calls "a contract-readable config-value primitive".
- **Not true yet:** no contract has read or set a property in a test; there is no Solidity read helper (it takes
  `LensReader.resolve` at the property's position, then a second read for a text value); whether a contract can
  list a subject's keys, or everyone who set one key, is unconfirmed; the SDK's general property surface beyond
  labels is unconfirmed; the client shows display names for tags only.

— stated by @james, 2026-12-10

### Fable subagents are allowed when a task needs them (2026-12-10, night)

- **His words:** *"'no Fable subagents' is probably fine but if we think something needs Fable then we should just
  do it. Sometimes we need the extra power. That's why the contracts dev is Fable... it's pretty critical."*
- **The PM's reading:** Opus stays the default for builders and reviewers. A dev or the PM may use a Fable subagent
  where the work is consensus-critical. No count cap (his earlier message the same night).

— stated by @james, 2026-12-10

### Nothing freezes before James has walked through how v2 works inside (2026-12-10, night)

Said after asking what "child mark" means and what makes a purpose word permanent.

- **His words:** *"Okay, that sort of makes sense. I will need to have a deep chat before we freeze anything on how
  EFS v2 works internally as I honestly have no idea and my mental model is still v1"*
- **The PM's reading:**
  - A gate on every freeze: no lasting deployment, and no permanent name, shape, list or law treated as final,
    until James has had that conversation and says he is satisfied. Local chains and resettable test networks are
    not a freeze.
  - PM rulings on permanent names made before that conversation (the child mark's word, the carrier Type names)
    are working rulings. He confirms or changes them in it.
  - New terms reach James with a plain explanation before agents use them in what he reads.
- **Owed:** a walkthrough written for someone who knows v1: what v2's pieces are, the same three saves traced
  record by record, a v1-to-v2 map, and the list of what cannot change after a lasting deployment. Built from the
  contracts source, checked by the PM.

— stated by @james, 2026-12-10

### Unassigned code points in words are admitted (2026-12-10, evening)

Said to the contracts dev, in its chat, when asked "characters Unicode has not assigned yet: admit or refuse?".
The PM read the message in that chat's record before writing it here. This closes the ask open since 2026-11-26.

- **His words:** *"Definitely admit as it would be really cruel to people or agents 50 years from now using new
  languages that can't be used in EFS."*
- **What it settles:** the chain's word table is the "admit" one (1,183 ranges). The "refuse unassigned" table is
  dropped. The chain never refuses a word for holding a code point Unicode has not assigned.
- **What it leaves, stated plainly so nobody rediscovers it:** a code point admitted while unassigned may later be
  assigned with an upper-case or composed form. The chain's table is fixed, so the chain will treat that character
  as plain for good, while a newer library folds it. Tools must then treat such a word as a look-alike of the
  folded one. James chose reach for future languages over that risk.

— stated by @james, 2026-12-10

### Words: URL safety and reserved delimiters first; one spelling per word is checked on chain (2026-12-10, evening)

Said to the contracts dev the same evening, in two messages. The first prompted the question; the second
answered the dev's proposal to check a word's normal form on chain.

- **His words, first message:** *"Yes you may download files as needed, Unicode for sure. Also, names are validated
  on chain right? So this unicode stuff isn't super useful there. Not sure how we handle that. We can't trust the
  web client to send us valid names."*
- **His words, second message:** *"This sounds good but I don't know the details. The main thing I care about is
  URI / URL safety and enabling us to reserve delimiters for special syntax in our efs:// URI. Upper and lower case
  is fine and seems good but I also know this only works for english and there's no way we can do good upper lower
  on foreign names... so it won't be perfect. English is a good target though. And making it easier for schelling
  points to work is good imho."*
- **The PM's reading:**
  - The chain itself must refuse a bad word; a rule that only the client applies does not count.
  - His priorities for the word rule, in order: safe in a URL, with the delimiters EFS links need kept free; then
    one obvious spelling so people land on the same word; perfect handling of every language's case is not
    required.
  - "Sounds good" is a go-ahead for the exact normal-form check, not a detailed ruling. The contracts dev builds
    it before the release is regenerated (PM working ruling the same evening). He confirms the details in his
    walkthrough.
  - A fact for that conversation: the table already refuses capitals in every script that has them, not only
    English.
  - The download permission covers the seven Unicode 18.0.0 data files; they are in the contracts repo with their
    hashes.

— stated by @james, 2026-12-10

## 2026-12-13

### Explore relationships

In the Codex v2 PM conversation, asked: “If you right-click any item in EFS and select **Explore relationships**, would you consider it a fundamental EFS capability to discover all the different kinds of connections people have made to that item, including ones invented by applications you've never installed?”

> My answer is Yes. Discoverability is important and one of the reasons Schelling Points are so dear to me. "Look here for everything" is akin to "Here's a list of everything". So having an index of relationships seems like a slam dunk and probably isn't even too expensive as I already had something similar drawn on my notepads. A list of edge types and the total number of them. It just got complicated as I also wanted to keep the number per user as well. More gas but easy lookups and iteration. Right?

**Decision:** discovery from the item without already knowing the app or relationship kinds is fundamental. The numbers James wants to see (totals and per user) are design inputs. What counts, what the chain maintains, cost and the mechanism are not settled by that yes. See [[efs-foundations]] and [[../../Reviews/2026-12-13-relationship-discovery]].

— ruled by @james, 2026-12-13

## 2026-12-14

### Media in content scripts

In the Codex v2 PM conversation, on where to put the bytes:

> Thumbnails should go on IPFS in our content scripts. Media should go on IPFS in general.

Use IPFS for stored thumbnails in EFS content scripts and as the general default for media. This is a publishing choice, not a restriction on Files, a change to which carriers a reader supports, or approval to upload a particular pack. See [[../../Reviews/2026-12-12-pm-to-codex-work-handoff#Landings]].

— ruled by @james, 2026-12-14

## 2026-12-17

### An address is the name; a key retirement should travel; identity belongs in the KEL design

To the Claude v2 PM, in reply to two questions from contracts-v2 #33 / PR 41 (one author history per address; whether per-chain protection is enough):

> 1. This all depends on our KEL work right? Which needs to happen soon, but will require a lot of design work and thought. Is this decision something that needs to be made now. But in this case, yes the address is the "name" so it should cover both histories. But I don't know the tech details.
>
> 2. Yes. It'd be nice if we made retiring a key a portable EFS piece of data that can be copied like others. Then you or someone could copy the retiring to other chains and it'd prevent new uploads and even let clients know uploads that happened after the retiring was copied over were invalid. But also... can someone unretire a key? Is this a "my key was stolen" or the "Ethereum upgraded and I now turned my wallet into a smart contract"? Not that it matters really... hopefully upgrades are seamless and saying your wallet was stolen is an attestation you make about the key... but if you do it in error can you fix that? It would suck to "retire" a key by accident or a script maliciously does it then you have no way to recover. But also... if your key gets stolen... can the attack unretire it? Ugh. This is all smart wallet stuff that I hope those guys deal with... but I guess EFS needs something for KEL. See, this is a huge topic. Why are we solving this now? For the YouTube link case??

- **Direction:** an address is the name. A reader looking at an address sees one person, also where two histories exist underneath. The mechanism is not settled.
- **Accepted:** protection is per chain, said clearly in the app.
- **Wanted:** a retirement that is ordinary portable EFS data. Copied to another chain, it stops new uploads there and lets a reader mark later ones invalid. Open: who may state it, who may correct it, mistakes, malice and theft.
- **The PM's reading:** none of this is needed now. The build for #33 is stopped; the note stays a draft and becomes input to the KEL design, which is the next large joint design. It must be settled before any lasting deployment, not before the video work.

— stated by @james, 2026-12-17

## 2026-12-29

### Humanode demo polls do not need migration

> Our existing polls were never used except by me so no backwards compatibility or old data retention needed.

The new Humanode group home can start fresh. It need not import the demo ballots, votes or results, preserve their links, or reproduce their display rules. This is about those polls, not a retention policy for other EFS data or an instruction to erase anything.

— ruled by @james, 2026-12-29

## 2026-12-31

### Private life in the OS

The immediate goal is to get EFS used for public data. Longer term, people should be able to express themselves and coordinate with friends and family, see the updates they came for and share children's photos with their intended family members. Individuals and private organizations will also need private data. Keep the foundations extensible as privacy technology evolves, especially data, Types, graph and KEL.

Visibility to RPC providers is an accepted tradeoff for current public use. Light clients are a hope for improvement and running a separate chain is an option to explore. No particular technology, privacy guarantee or change to release gates was selected. [Privacy research and proposed checks](../../Privacy/README.md).

— stated by @james, 2026-12-31

### Optional recovery and a reminder after a few edits

Keep getting started simple. People can start using EFS without setting up recovery. Let them add a recovery method if they choose. Nudge them after a few edits if they still have none.

James also supports disabling a lost or stolen key in EFS and syncing the loss to other chains, continuing the [December 17 direction](#an-address-is-the-name-a-key-retirement-should-travel-identity-belongs-in-the-kel-design). This leaves open who can stop a sole compromised key, mistakes and restoration, and how each destination verifies a stop. No approval of a particular backup, reminder count, account merger, proof format or freeze.

— ruled by @james, 2026-12-31

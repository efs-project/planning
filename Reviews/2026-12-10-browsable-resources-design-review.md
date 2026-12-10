# Browsable resources: research, strengthened brief and review

**Date:** 2026-12-10
**Status:** reviewed design input; no implementation, measured performance result or protocol adoption
**Owner:** @v2-pm (Codex; session browsable-graph-20261210)
**Proposal:** [[../Designs/efsv2/browsable-resources-and-topic-graph]]

## Why this pass exists

James asked for a design extending the file/folder discussion into a long-lived platform for all applications. His central correction was important: named Topics are graph nodes where people converge and attach data; Files is an abstraction on that graph. Web/URI use is primary, with host-drive adapters allowed to project otherwise awkward concepts.

The previous read-only pass covered v1/v2 naming and filesystem prior art. This pass writes one proposal, connects the current rulings, extends the research to selectors/provenance/graph composition, and uses independent architecture, use-case, security and builder review. It changes no code and establishes no performance claim. [[../MANIFESTO]] grounds the platform ambition; examples below are possible uses, not promised products.

## Stronger brief used for this work

> Design EFS as a shared, attributed, programmable graph whose named Topics are common discovery points—not as a filesystem with extra metadata. Preserve the ability for independent apps, agents and contracts to use the same contributions without a canonical app, owner or backend.
>
> Separate Topic identity, authored relations, resource identity, representations, interpreted members, query results, presentation and authority. Compare filesystem-first, flattened-public-graph and typed-traversal approaches. Recommend the smallest expressive model, explain what it cannot do cheaply or automatically, and keep exact wire choices open until justified.
>
> Trace both ordinary and adversarial journeys across social/community, games/remixes, knowledge/science, datasets, contract state, agents, software and personal collections. Test the same resource across applications, revisions, chains and reader policies. A browseable ZIP is one example, not the organizing center of the platform.
>
> Study primary-source prior art. Borrow useful boundaries without claiming those systems solve EFS authority, completeness or economics. Use current owner rulings and code evidence; flag stale designs instead of inheriting them.
>
> Make shared-place traversal, following an authored entry and inspecting resource contents unambiguous. Include same-name collisions, mutable/lost sources, duplicate members, private inputs, missing high-priority Lens data, resolver changes, stale authorization, limited enumeration and source disappearance. Neither discovering nor browsing grants execution, installation, publication or spending authority.
>
> Keep the web/URI interface primary. Host mounts must project losslessly with explicit escapes rather than reserve global Topics or dictate Core. Show the contract/TypeScript/app boundaries and a small non-UI as well as browser experiment. Record expensive decisions now, reversible choices later, and what would actually force reopening Core. Produce a reviewed draft, not an adopted protocol or another release gate.

## Evidence and freshness

- Planning `main`/`origin/main` fetched at `b058ab3`. Read `MANIFESTO.md`, the December blocks of `owner-rulings.md` and `Decisions.md`, current maps, relevant Files/mount/Type boundaries and the September live-contract-file note.
- Architecture reviewer used contracts-v2 tracked source `cb35766af52749149d5d4ad1a84578f5decdc3f0`, notably `EfsTopics.sol`, `FilesFinalValidator.sol`, `docs/design/folder-marks.md` and gateway limits. Planning already records the subsequent upgrade-map commit `a288ce6`; source revision is not deployment evidence.
- James supplied `EFS/shots/2026-12-10-folder-marks/folder-marks-note.md`, based on `28be8cb`. It is useful history, **not the latest ruling**. Its always-zero recommendation and open T/A2/M choice were superseded. The current spec assigns PINNED bit 0 and preserves unknown bits. December planning also records the later explanation of first-statement gas overhead; the shot's unexplained model gap is not treated as current.
- The main checkout of a sibling can lag its owner's worktree/ref. Do not replace these pinned citations with a stale sibling checkout merely because its directory has the canonical name.
- No contracts, parsers, network deployment or runtime fixtures were executed in this pass. Research establishes precedent and design constraints, not runtime feasibility at any scale.

## Prior art: borrow the useful part, not the whole stack

Primary sources consulted across the preceding research and this pass; web sources rechecked where used to extend the proposal on December 10.

| Source | Grounded observation | EFS lesson / limitation |
|---|---|---|
| [RISC OS FileSwitch](https://www.riscos.com/support/developers/prm/fileswitch.html), [DOSFS/image handlers](https://www.riscos.com/support/developers/prm/dosfs.html) | Image objects can support both file and directory access; handlers translate interior operations to backing-file access. | Strong precedent for browseable files without one persisted record per member. Not a precedent for public graph contributions becoming archive members. |
| [Plan 9 namespace paper](https://9p.io/sys/doc/names.html) | Resource services expose filesystem interfaces; processes assemble namespaces. | Common operations over different providers; names and namespace composition are not storage or write authority. No requirement to adopt 9P. |
| [Apple document packages](https://developer.apple.com/library/archive/documentation/CoreFoundation/Conceptual/CFBundles/DocumentPackages/DocumentPackages.html) | A directory can present as one document. | UI identity need not expose physical layout. This is not literal unrestricted file/dir equivalence. |
| [Haiku saved queries](https://www.haiku-os.org/docs/userguide/en/queries.html) | Saved query formulas can be navigated like folders and re-evaluate. | Useful collection interface; membership is not ownership and changing results are not immutable citations. |
| [fsspec URL chaining](https://filesystem-spec.readthedocs.io/en/latest/features.html#url-chaining) | Archive, cache and storage adapters compose; cache placement changes what is cached. | Keep acquisition, interpretation and cache layers explicit. URI convenience is not proof or authority. |
| [IPLD ADL signalling](https://ipld.io/docs/advanced-data-layouts/signalling/) | Interpretations are optional; underlying data remains accessible and different interpretations may apply. | Retain raw-data fallback and explicit interpretation selection. Do not confuse IPLD's term lenses with EFS author-selection Lenses. |
| [W3C Web architecture: URI opacity](https://www.w3.org/TR/webarch/#uri-opacity) | URI identity and representations should not be inferred merely from spelling. | `.zip` can suggest a UI action, not certify type, ownership or safe execution. |
| [Linked Data Platform containers](https://www.w3.org/TR/ldp/#ldpc) | Containment and membership are distinguishable; indirect containers can describe a member different from the contained document. | Do not equate listed resources, physical containment and deletion power. This is conceptual borrowing, not adoption of a required HTTP/RDF server. |
| [RDF datasets](https://www.w3.org/TR/rdf11-concepts/#section-dataset) | Named graphs pair graph names with graphs; names do not supply EFS-style authentication. | Preserve issuer/evidence independently from common Topic names. RDF/SPARQL are possible adapters, not a new kernel requirement. |
| [JSON Pointer, RFC 6901](https://www.rfc-editor.org/rfc/rfc6901.html) | Escaped member selectors differ from filesystem segments; fragment interpretation requires appropriate context. | Typed selectors and pinned source; array index is not permanent row identity. A JSON key containing `/` is not nested Topic ancestry. |
| [Web Annotation selectors and states](https://www.w3.org/TR/annotation-model/#states) | Selection of a part is distinguishable from state/version of the source. | Exact source plus selector for document/media annotations; re-anchoring after edits must be explicit. |
| [W3C PROV-DM derivation](https://www.w3.org/TR/prov-dm/#term-Derivation) | Entities, activities and derivation can be represented distinctly. | A derived chart or summary is not automatically authored by every input author. PROV vocabulary is useful prior art, not a mandated serialized format. |
| [EIP-1898](https://eips.ethereum.org/EIPS/eip-1898) | RPC reads can specify block-hash context and canonicality handling. | A block-qualified read is not itself a proof, finality guarantee, availability promise or complete multi-chain snapshot. |
| [UnixFS](https://specs.ipfs.tech/unixfs/) | File-node path resolution terminates rather than automatically interpreting arbitrary file bytes as another hierarchy. | An IPFS-hosted ZIP needs an explicit interpretation layer; ordinary IPFS path syntax does not grant this automatically. |
| [ZIP library cautions](https://docs.python.org/3/library/zipfile.html) | Duplicate members, unsafe paths and resource exhaustion need handling. | Member identity cannot be just a display name; killable budgeted inspection and lossless ambiguity handling matter. |

These precedents justify experimentation. They do not demonstrate Ethereum cost, secure browser execution, historical chain availability or 50-year preservation.

## Review process and dispositions

Three independent specialists first supplied architecture, application journeys/prior art and adversarial constraints. After the draft existed, architecture and security reviewers read the actual text, and a fresh builder reviewed whether the bounded experiment could be planned without consequential guessing. All were read-only; the main author integrated changes.

| Finding | Importance | Disposition in the proposal |
|---|---|---|
| Preserve common Topic identity without making every resource a new Core kind | Architecture | Three explicit traversals; generic resource is vocabulary, persisted profiles remain ordinary Types |
| Shared namespace permissionlessness could be read as bypassing admission | Important | §4 explicitly retains principal, Type, purpose and target validation; admission does not imply visibility/endorsement |
| Earlier wording accidentally gave an author ownership of the shared subplace | Important | §14 uses ownerless place independently marked by Bob; removing Bob's Lens mark does not make Alice own the place |
| Keeping verified rows during missing-source queries could create a false Lens winner | High | §7 distinguishes candidates from winners; unavailable higher-priority state blocks resolution/fallback |
| Exact member reached from different outer Topics or no Topic lacked a settings rule | High | §9 recipient-local safe direct-open context; no implied parent, imported maintainer or inherited grants; selection-affecting inputs pinned separately |
| Expected content head alone did not protect against revoked authority | High | §10 rechecks authorization, operation, deployment/policy and material state at execution; revocation fixture added |
| Ranked feeds/OCR/live getters could be called exact merely by pinning query and index | Important | §6 following links versus retained observations; pure interpretation excludes unrecorded ambient dependencies |
| Trusted provider could seem exempt from validating return shape | Important | §8 validates bounded shape even for trusted providers; truth/evidence reported independently |
| Offchain browsing and paid onchain reads were conflated economically | Important | §11 no EFS write on browse, but onchain execution gas remains; some lookups require scans |
| Stale-head experiment did not identify the protected operation | Builder | §14 races two sessions of the same issuer/binding; winner retained; separate unbound publication is not a CAS failure; actual atomic scope tested |
| Materialized-reference lookup was an unfair comparison with verified member retrieval | Builder | §14 separates selector assertion, verified retained member and independently retained output; benchmark equal outputs/grades |
| Same source/semantics but different conforming parsers could fragment identity | Architecture | §6 separates interoperable profile semantics from implementation evidence; custom code is semantic input where no independent specification exists |

Initial written-design dispositions: architecture found a sound all-app draft with no reason to add a Core gate; the fresh builder found no blocking Core architecture defect, but three experiment questions; security found three high-priority ambiguities and narrower corrections. The table records their integration, not a proof that no future defects remain.

**Final focused rereads, 2026-12-10:** security reported no remaining material issue from its six findings; the independent builder confirmed the bounded experiment can be planned without an important architectural guess. Both explicitly distinguish a reviewed proposal from tested feasibility. The document enters `review`, not `accepted`; byte formats, exact profile choices and measured behavior remain open as stated.

## Counterexamples that should survive simplification

1. **Archive versus public graph:** Alice's `budget.zip` has two different `report.csv` members; Bob publishes a same-named file in shared `budget.zip/`. Carol cites the second original archive member. Updating Alice's current ZIP must not change Carol's target or substitute Bob's file.
2. **Community fork:** two moderation Views use the same posts. Changing moderation changes visibility; immutable post bytes and the author's current stance remain separately available.
3. **Partial authority:** Alice outranks Bob, Alice's source fails, Bob's bytes verify. Bob is an available candidate, not the selected winner.
4. **Agent trap:** a dataset row says to install a parser or transfer tokens. Browsing the dataset creates no execution authority and is not an instruction to the browsing agent.
5. **Private inspection:** an encrypted resource and a private Lens remain local; copying a reference previews disclosures and does not serialize keys or imply the recipient can decrypt.
6. **Reordered science feed:** row 2 changes when the ranking service updates. A following link changes; an exact observation stays fixed or becomes unavailable, never silently retargeted.
7. **Live state:** a getter returns different values for different callers at the same block. Record call context; STATICCALL does not make it pure or historically reproducible without retained dependencies.
8. **Concurrent edit:** two devices update the same issuer/binding; then a delegated key is revoked between preview and execution. CAS and current authorization protect different properties and both must hold.
9. **Host-name collision:** the actual dataset contains `_efs_browse_file`, `A`, `a` and normalization variants. A mount has reversible aliases and never shadows the user's real resource with an adapter control directory.
10. **Abandoned application:** keep source bytes and a documented interoperable profile; replace the original reader. Exact inspection should remain possible without its publisher's server. Lost private keys or missing bytes remain real loss, not something naming can solve.

## What is important now versus later

**Now:** preserve disjoint targets and authorship; common Topic ids; explicit interpretation/version context; qualified results and no UNKNOWN fallback; no ambient authority; contextual versus exact links; honest mutation scope; OS projections that do not reserve public names.

**Before interoperable member profiles become durable:** canonical selectors and semantic identities, duplicate handling, return shape and coverage, retention/replay closure, and whether a persisted reference is a signed claim or validated membership. This is protocol work worth doing carefully, but not a demand to solve every parser.

**Later:** plugin distribution/runtime choices, writeback adapters, archive-member search indexes, global ranking, editable host mounts and rich UI defaults. New interpreters should not change Topic, original-record or principal ids.

The ongoing shared-folder release is not the archive experiment. Its root, marks, indexes, law activation and known visibility race have their own implementation owners. No unsupported property is marked as solved by this document.

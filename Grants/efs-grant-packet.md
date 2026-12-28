# EFS Grant Packet

Reusable material for grant applications. Adapt this to each funder's language and constraints.

## One-line description

Ethereum File System (EFS) is building open Ethereum-native infrastructure for portable paths, provenance, mirrors, and verifiable data references.

## Short description

For a general audience: a community can keep every file and still lose the library. Who made the collection? Which edition was corrected? Can someone else take over when the original site disappears? EFS is building open tools to carry those answers with the files.

Ethereum File System (EFS) is an open-source public-good project exploring a shared Ethereum-native namespace and index that developers, agents, and communities can extend without relying on a single app or server.

EFS v1 produced public code, a Sepolia implementation, and a working demo. EFS v2 is a clean redesign, not a production implementation. Its current architecture explores paths, data, mirrors, tags, lists, redirects, and lens-scoped views above storage systems such as IPFS, Filecoin, Arweave, HTTP, and onchain bytes.

## Why Ethereum needs this

- Links rot, apps disappear, APIs shut down, and communities lose shared knowledge when platforms fail.
- Ethereum has strong settlement and identity primitives, but lacks a widely shared file/path/data index that is neutral, composable, and durable across applications.
- Developers need a simple way to publish and resolve public data without each app inventing its own registry.
- Agents need verifiable sources, stable paths, and provenance records they can inspect without trusting a centralized API.
- Public-good datasets need more than storage: they need discoverability, curation, mirrors, update history, and accountable stewardship.

## Core claims

- **Neutrality goal:** minimize privileged control and avoid making one app-owned namespace the only path to discovery; describe current authority honestly in each application.
- **Open source:** grant-funded outputs should remain public and reusable.
- **Composable:** paths, data, mirrors, tags, lists, redirects, and lenses can be reused by multiple apps.
- **Storage-composing:** EFS is not the storage network; each named backend has its own verification and persistence guarantees.
- **Builder-focused:** EFS is primarily infrastructure for developers, agents, curators, and public-good maintainers.

## Do not say

- Do not pitch EFS as "another storage network" or a replacement for IPFS, Filecoin, Arweave, or HTTP.
- Do not use consumer-cloud analogies such as "Dropbox on Ethereum" or "Google Drive onchain."
- Do not claim permanent storage unless the proposal names the backend and persistence guarantee.
- Do not say "canonical truth layer." Use "lens-scoped, attestable views" or "verifiable claims with explicit attesters."
- Do not lead with token, VC, or speculative-market language unless a funder explicitly asks about sustainability mechanics.
- Do not call EFS critical infrastructure for security funders until there is adoption/dependency evidence.
- Do not blur the existing v1 evidence with the draft v2 architecture.
- Do not claim no admin keys, cross-L2 deployment, production readiness, audits, or adoption without current evidence.

## External links

- [Guide handoff check](./guide-recovery.md): 16 working paths, two reaching an older edition in a deliberately mixed copy. A Git baseline, not an independent EFS deployment or reader test.
- [EFS on Giveth](https://www.giveth.io/project/the-ethereum-file-system): library story, demonstrations and direct support. Do not imply eligibility, matching or a grant.
- [Humanode's account of EFS](https://blog.humanode.io/efs-on-humanode-onchain-file-system/) and [HumanodeCon demonstration](https://www.youtube.com/watch?v=CWbOD9pfNOg&t=388s): compare the default at 6:28 and the alternate page at 7:56. File system on Humanode Testnet 5, voting on Humanode mainnet. Not a production Ethereum deployment or proof of a paying adopter.
- [Devcon public talk and recording](https://archive.devcon.org/devcon8/who-can-turn-off-your-ethereum-app-a-full-stack-walk-away-test/): a speaking/public-explanation sample, not a user count.
- [Pinned v1 reproducibility record](https://github.com/efs-project/contracts/blob/e86e6e77fcb5cda31374e07c5f582b502455ba80/packages/walk-away-proof/EVIDENCE.md): exact bytes, signer, carriers, transactions and limits. See [[funding-scan-2026-11-24]] for the dated gateway recheck before promising a live demo.
- [EFS KarmaHQ page](https://www.karmahq.xyz/project/ethereum-file-system/about)
- [EFS website](https://efs.eth.limo)
- Pitch deck: add exact URL from KarmaHQ quick link.
- Demo video: add exact URL from KarmaHQ quick link.

## Current public framing from KarmaHQ

> EFS is a credibly neutral, open source, public good that organizes data on Ethereum and its EVM L2 chains.

Use this as the canonical public-good framing, but sharpen per funder.

## Funder adaptation checklist

Before submitting, answer these in the proposal draft:

- What exact funder language does this proposal mirror?
- What would make this funder proud to have funded EFS?
- What evidence would let a reviewer verify the claim in under five minutes?
- Which EFS claim should be removed because it is not relevant to this funder?
- What is the smallest milestone that would make the funder proud to have funded it?
- How is the requested amount justified by concrete outputs?
- What reporting or public accountability surface will the funder get?
- What happens after the grant ends: maintenance, public updates, or next funding rail?

## Five-minute reviewer proof

Each serious draft should link a compact proof bundle:

- demo URL;
- public repository;
- KarmaHQ or GAP page;
- pitch deck or demo video, if relevant;
- one transaction, live EFS record, public dataset, or inspectable artifact;
- one sentence saying what the reviewer should verify.

## Funder-specific angles

### Ethereum Foundation ESP

Frame EFS as Ethereum-native public infrastructure:

- open-source builder tooling;
- durable public data/path primitive;
- standards-adjacent work around verifiable data references;
- agent-readable public-good infrastructure;
- ecosystem utility beyond a single app or company.

Ask Office Hours for routing and fit before submitting to a Wishlist/RFP.

For a neutral-funding argument, use the [[research-log#2026-12-14 - Ethereum Kernel and neutral funding|Ethereum Kernel tests]].
Explain what others would lose and why a commercial provider would leave that gap.

### Filecoin Foundation

Frame EFS as complementary to IPFS/Filecoin:

- EFS records Ethereum-native paths, mirrors, provenance, and lens-scoped views.
- Filecoin/IPFS provide content addressing and persistence.
- EFS can make Filecoin-backed content easier for Ethereum developers and agents to discover, verify, and compose.
- Avoid any wording that makes EFS sound like a competing storage market.

### Gitcoin / Giveth / Octant

Frame EFS as a digital commons:

- public-good infrastructure;
- transparent milestones;
- visible demo and public repos;
- community support;
- credible path to ongoing public-good maintenance.

### Base / Optimism / Superchain

Use only when EFS has Superchain-specific deployment or evidence:

- Base/Superchain contracts or resolver;
- developer tooling;
- open-source libraries;
- usage, stars, forks, transactions, integrations, or demos on the target ecosystem.

## Reusable milestone menu

These are examples, not commitments.

| Milestone | Output | Evidence |
|---|---|---|
| Resolver demo | Live demo resolving EFS paths to mirrored content | Demo URL, repo, transaction links |
| Walk-away file proof | Portable proof verified without an EFS account or hosted EFS API | CLI, test vectors, two carriers, short demo |
| Filecoin/IPFS mirror integration | EFS record flow for IPFS/Filecoin-backed content | Docs, code, example dataset |
| SDK read path | Developer API for resolving paths, mirrors, and provenance | Package, docs, tests |
| Public-good dataset pilot | Curated dataset published through EFS with mirrors and provenance | Dataset page, EFS records, update log |
| Grant accountability updates | Karma GAP milestones and progress posts | Karma links |

## Budget bands

Use concrete milestone bundles instead of broad operating asks.

| Ask size | Good fit | Example bundle |
|---|---|---|
| USD 5k-10k | Lightweight ecosystem grants and microgrants | One independently testable prototype, docs, test vectors, and a short demo |
| USD 25k | Narrow tooling/RFP work | Resolver demo, docs, example records, small public-good dataset pilot |
| USD 50k | Filecoin/IPFS-style integration or SDK slice | Mirror/provenance integration, SDK read path, tests, docs, example dataset |
| USD 100k+ | Larger infrastructure/security/public-interest work | Multi-milestone build, security review prep, public dataset partner, reporting cadence, maintenance runway |

## Budget snippets

Use milestone budgets rather than broad operating asks where possible.

| Budget item | Notes |
|---|---|
| Protocol and SDK engineering | Contracts, SDK, integration code, tests, docs |
| Demo and public dataset work | Publish example data and keep it inspectable |
| Documentation and onboarding | Builder docs, grant reports, tutorials |
| Audit/security review | Appropriate once contracts or grant-funded flows are stable |
| Community/public-good operations | Public updates, maintainer coordination, profile upkeep |

## Evidence checklist

- [ ] Public repository links.
- [ ] Demo URL.
- [ ] KarmaHQ page updated.
- [ ] Karma GAP or equivalent milestone/update link, if relevant.
- [ ] Pitch deck URL.
- [ ] Demo video URL.
- [ ] One inspectable transaction, record, dataset, or live artifact.
- [ ] One-sentence reviewer verification instruction.
- [ ] Current milestones.
- [ ] Clear budget table.
- [ ] License statement.
- [ ] Team/member list.
- [ ] Prior proposal history, including Octant rejection.
- [ ] Public update cadence.

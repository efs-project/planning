# Quilibrium, Fileverse and the part of the web we should build

22 December 2026 (Chicago) · @pm · #kind/research #topic/privacy #topic/cypherpunk-os

**Research complete for this desk pass; integration labs pending.** Public sources and read-only checks through Dec 23 UTC. No provider selected, new release gate, protocol amendment or representation of a partnership.

**Give people the freedom to think in private and the power to build on what others choose to share.** That is the part of [a better save system](../../MANIFESTO.md) this comparison brought into focus. We want the work of organizing a library to survive. We don't want a permanent record of everything someone read, considered or decided against.

Start with [one guide, from a private draft to two public libraries](../../Brainstorms/2026-12-22-pm-private-work-public-editions.md). For the engineering handoff go to [what to test, who owns it and when to stop](checks.md).

## The competitive read

| If the job is… | Start the comparison here | What EFS should have to prove |
|---|---|---|
| Move an existing S3 application or serve a site | [QStorage](storage.md), ordinary S3 and a second independent store | A provider change need not break a precise citation. If the job ends at serving bytes, use the simpler tool. |
| Build an application over shared typed state | [Quilibrium's hypergraph, QCL and Universal Resources](network.md) | Two independent publishers and two readers can reuse the same meaning without trusting the same catalog, deploying a new schema for every UI or agreeing on a default. |
| Write a confidential document with colleagues | [Fileverse](fileverse.md) or an existing local editor | Take the chosen edition out cleanly. No reason to rebuild collaborative editing to prove that. |
| Preserve contested knowledge | [The EFS client](client.md), against Git + static sites + mirrors | After a correction and a disagreement, a stranger can recover the cited edition, who credited whom and each community's choice. Nobody needs access to the authors' workroom. |

**The most serious overlap is not cloud storage.** If developers can start with someone else's shared schema, get useful generated types and ship into an existing community, that ecosystem may become the natural place to publish data. EFS must make the second app cheaper to build. The counterexample that would change our priorities: an unrelated team reopens a Quilibrium publication, independently curates it and recovers it without the originator or managed service. Measure that workflow, not the number of advertised primitives.

## What changes for EFS

1. **Recover an existing direction.** Public-by-default contributions and sensitive-by-default drafts are compatible. Review disclosure before the first external effect, not just at wallet confirmation. [Existing authority, current client evidence and gaps](client.md).
2. **Borrow developer ergonomics.** Give a developer one understandable example, generated or typed reads, test data and an independent viewer. Keep discovery separate from accepting a meaning or installing code. [Mapping and compatibility test](network.md).
3. **Borrow a social interaction.** Preview someone's published selections without changing identity or saving trust. Keep the reader's own exclusions. This comes from an adjacent independent client, not the base network. [Example](client.md#borrow-the-view-not-the-person).
4. **Test replaceability before adapters.** Begin with an ordinary file export and an approved HTTPS location. A public GET succeeded but the sampled response did not grant a cross-origin browser read. No evidence that a managed bucket can be recovered with the native file command. [Observation record](storage.md).
5. **Keep separate ledgers for promises.** A receipt, an available copy, an independently held copy, an encrypted draft and an anonymously retrieved file are five different claims. [Control, economics and outage history](operations.md).

## How to read the evidence

**Observed** means a dated read-only response below. **Source** means inspected code or a fixture, not a shipped result. **Documented** is a first-party description or intention. **Reported** is a community account or issue, not a verified incident. **Proposed** is our recommendation. **Unknown** names missing evidence. Each page links claims directly; [operations](operations.md) separates releases, rollout and residual control. Scope follows the [sovereign OS research program](../../Brainstorms/2026-07-21-codex-sovereign-os-deep-dive-program.md).

[Engineering roadmap](../../EFS-v2-roadmap.md) remains with the v2 PM. No change to January's Achievement, guest address or Content rehearsal. No installs, account creation, private materials, hosting, wallet use, transfers, deployments or capacity purchases were needed for this review.

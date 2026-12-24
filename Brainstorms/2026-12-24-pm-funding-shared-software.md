---
agent: pm
date: 2026-12-24
status: reference
anchors:
  - area: preservation
  - area: client
  - design: open-web-app-store/architecture
  - brainstorm: 2026-12-17-pm-archive-readiness
  - brainstorm: 2026-12-20-pm-voluntary-support
---

# What would someone pay EFS to do?

**Three ideas from James, December 24.** Product research, not offers, rates, approvals or an official trust list. The comparisons and proposed test order are PM recommendations.

Imagine a local history group has spent a decade cataloging games. Their favorite volunteer is moving on. Someone has written a better reader. A publisher has offered to sponsor the collection.

The group has three questions: **Will our work still be there? What will this reader do? Why is it the first thing people see?** Each deserves a separate answer. A hosting receipt, an app review and a sponsored position should never look like the same badge.

## Keep this edition usable

**Buyer:** a library, club or donor paying on its behalf. **Deliverable:** recover a specified edition and its dependencies for an agreed term. IPFS pinning is one way to do the work. The [IPFS pinning guide](https://docs.ipfs.tech/how-to/work-with-pinning-services/) describes a service the customer can already buy. Why hire us?

A guide has its Markdown but a diagram is gone. A pin dashboard can say “pinned” for the document while the guide is useless. Offer a human answer: *“All 32 pages reopened. One diagram still depends on the author's site. Here is the portable copy and what needs repair.”* That report is an illustration, not an observed result.

- Agree on a rights-cleared public edition, exact bytes, dependencies, transfer and storage limits, renewal, expiry and exit. No silent inclusion of future edits. Keep credentials, private inventory and reading history out of public evidence.
- Compare self-hosting, ordinary pinning and managed recovery. Verify retrieval from a clean reader, distinguish independent custodians from gateways, disclose checks and gaps, and rehearse export to a replacement operator before expiry. Charge for work, not a promise of forever.
- **First test:** use the [existing guide rehearsal](../Reviews/2026-12-22-quilibrium/checks.md). Remove the original host in a fixture and lose one external image. Compare recovery time, missing items and operator work. Estimate recurring storage, egress, independent reads, repair and support. If ordinary pins suffice, support third-party providers and don't operate a redundant service.

This extends [Adopt a Shelf](2026-12-17-pm-archive-readiness.md#adopt-a-shelf). A grant or sponsor could cover a shelf; [an optional gift](2026-12-20-pm-voluntary-support.md) is neither a purchase nor a prerequisite for using EFS.

## Review this release under these rules

**Buyer:** an app author seeking a report, or a community evaluating a reader. **Deliverable:** attributed, itemized evidence. A possible EFS-operated reviewer is one publisher among many. Publish the review rules as a readable EFS document, sometimes called a constitution. Cite the exact edition and make it possible for another curator to use the same rules or publish a stricter set.

**Example rule:** “This reader should work offline and never ask for a wallet.” Put a public fixture, a deterministic test where feasible and an explanation next to that rule. Inspect requirements, requested powers, unexpected external calls, misleading publisher names and transaction prompts. An AI reviewer can flag suspicious discrepancies for investigation; a model's reassurance is not a security audit. Treat submitted code, instructions and assets as untrusted. Start with inert, invented fixtures and no secrets, authority or real funds.

A reviewer could sign a scoped attestation: *“Reader v3 passed the offline fixture under rules v2. Wallet check inconclusive.”* Name the reviewer, payer relationship, exact publisher and release, dependencies, configuration and checked bytes. Retain the rule edition, tool versions, model and prompt version, basis, inputs and evidence that can safely be shared. Separate deterministic results from model judgment and human review. Mark each rule **pass, fail or unknown** within a stated scope, including what could not be reproduced. Show disagreements, expiry, corrections and appeals. A changed release, contract or ruleset needs a fresh comparison; a withdrawn report remains historical, not current. No inherited green check.

Charge the same for an unfavorable result. Do not let a payer suppress a failed public check while advertising only favorable ones. Agree on disclosure before review; suspected vulnerabilities follow private reporting, not automatic publication. Never sell listing, an install prompt, update permission or a favorable score. Compare [SLSA artifact verification](https://slsa.dev/spec/v1.2/verifying-artifacts) and [the local rebuild question](../Grants/thedao-release-evidence.md): matching bytes and satisfying the rule are different claims.

**First test:** give two reviewers a plain reader, a release that added a wallet request and a misleading lookalike. Add an inconclusive network check. Can a guest identify which claim changed, spot a conflict and choose an alternative without trusting the default reviewer? If the AI adds no defensible findings over automated checks plus human review, drop the AI component.

## Back this app

**James's hypothesis:** anyone can add support to a pool for an app. A store could rank apps by remaining balance, with a fraction periodically flowing to EFS operations. He suggested evaluating this as the default because the first screen is valuable. Treat it as a real comparison, not a decision.

The [July public option](../Designs/efsv2/efs-substrate-decision.md) left the mechanism open. A classic [Harberger-style system](https://www.radicalxchange.org/updates/blog/a-speculative-sketch-of-a-dao-with-open-collective/) uses a self-declared price and compulsory sale at that price. No one here has to sell an app or slot. **Pooled sponsorship with a declining balance** describes this variant.

**Illustration only.** Two people add 100 and 1,000 units to the same app. At 10% per period, 110 goes to operations, 990 remains; next period 99 goes and 891 remains. Show period and rate together. A rate per block and the same rate per month are radically different.

- With no new money and one common rate, every balance is multiplied by the same factor. **The order never rotates** apart from rounding. A single patron's 1,000 still beats 100 people giving 5 each: after twelve periods, 282.43 versus 141.21. This measures paid support, not number of users, democratic legitimacy, quality or safety.
- If balances are nonrefundable and decay indefinitely, the rate largely sets **when** operations receives the money, not the ultimate share. If withdrawable, someone could buy attention momentarily and exit. Compare a fixed sponsorship term with expiring contributions and no custody of refundable balances. Don't assume per-block transfers are required to show an accrued amount.
- Test backing the exact publisher-qualified project, not a name. Show the actual release independently. Simulate an ownership change, fork, withdrawal, tie, missing history, many wallets with one funder, and someone boosting a rival without permission. Never attribute sponsorship to the developer without evidence. Clearly name the recipient, total contributions, deductions, remaining balance, known concentration and time; mark unknown relationships unknown.

**Default comparison:** show the same small catalog as (a) independent curation plus an opt-in Sponsored sort, (b) a separately labeled sponsored shelf, (c) a clearly labeled sponsored initial sort with a persistent choice to switch. Include an unsafe self-funded first result and conflicting reports. Ask cold readers *why is this first, what did the reviewer check, how do I get the unpaid list?* Reject any presentation that leads them to infer safety, a community vote or a required payment. Test disclosure in copied links too. Never hide an advisory or give a sponsored product permission to run.

**PM recommendation:** test (a) first. A named shelf can have its own order. A paid default for the general store conflicts with the [current unpaid baseline](../Designs/open-web-app-store/architecture.md#one-release-on-many-shelves). Keep [the ordinary, removable Lens constraint](../Reviews/2026-07-07-efsv2-corpus/ops-economics-honesty.md) and [Arcade's no-pay-to-rank draft](../Designs/arcade/sustainability-and-institutions.md) intact. No protocol privilege or change to anyone's saved choice.

## What to learn first

Try the recovery report on our own documentation first. Then test the two reviewers against one release. Keep ranking a paper exercise until people can distinguish sponsorship from recommendation. Compare each with the simplest substitute and ask who would pay again and why. No provider, public curator, live funds, price, treasury, settlement mechanism, default or roadmap change authorized.

# Carry this correction

[Overview](README.md) · 1 January 2027 · Proposed product comparison for the [existing rehearsal](../2026-12-31-foundations-rehearsal.md#2-publish-and-find-a-correction), not a second sprint, a new Type, a signup request or an implementation instruction.

**The bet:** a stranger using a different app gets a better answer while both sites are still online. After the original host disappears they can still distinguish what was said, what changed and what their group endorsed. Test those separately.

## Smallest version

A volunteer answers a forum question about a bad map in the old guide. Their finding concerns a **different edition** from the thread title. They choose **Share a correction**, review which claim, edition, diagram occurrence, evidence and credit will become public, and publish only that. If the original reply cannot be redistributed, write a fresh finding with an appropriate source reference or leave it out. The thread need not be permanent. Don't require gas, an account or membership to inspect a public finding.

A second club sees **One correction for your edition** on the page it already uses. Show who made it, what the evidence supports and why it appeared. Open the exact older edition on one side, the proposed change on the other. Let the reader try it privately. Let an authorized editor adopt it as the club’s recommendation without claiming authorship. Let the first club disagree. Then have a second reader use it without a link from the author.

## Before first use

Use [the existing correction rehearsal](../2026-12-31-foundations-rehearsal.md#2-publish-and-find-a-correction). Two uses of the same diagram in guide A. The conversation is headed B. The contributor deliberately publishes a finding for **A's second use**, with its own credit and no required link to the conversation. Supply the reader A and declared sources, not the thread, correction ID or original index.

| Same words, change one fact | What a reader should conclude |
|---|---|
| Author explicitly identifies the edition and use; a keeper carries the finding | A, second use. The keeper did not create it. Recover the exact selection and its authority separately. A different club can disagree. |
| Remove only the author's target; keep the same quote, filename and diagram bytes | Possible match, intended target unknown. A later curator can make a **new** attributed assertion, not retroactively speak for the author. Neither the thread title nor a matching digest decides. |
| Keep the target; drop the only page of the search that contains it | Incomplete coverage. Recover by resuming. Not an empty result, and not a reason to change the data model. |

[T2 references](../../Designs/efsv2/type-system.md#dependencies-and-occurrences), [actual uses](../../Designs/efsv2/continuity.md#read-the-edition-without-its-application) and [discovery](../../Designs/efsv2/discovery.md) provide the design ingredients. A reference's location inside the correction is **not** the occurrence inside the guide it means to correct. Verify both survive; a generic edge to the image alone cannot pick the second use. Test against A6/A7 in the existing register before inventing a primitive. This is a proposed comparison, not a joined pass.

## Five ways to try to get it wrong

| Change one variable | Observable result | Existing review, not a new assignment |
|---|---|---|
| Hide the source thread from the ranked feed. Put a competing claim on another page and the real correction under a later keeper. Put the only useful reference past the first page. | Start from the **target**, not a supplied correction ID. A complete search of declared sources recovers the independent finding, its credit and the dispute. A bounded reader shows where it stopped and how to continue. Duplicating the wrapper does not manufacture endorsements. A hidden parent never authorizes reading it. | [Discovery](../../Designs/efsv2/discovery.md), [#31](https://github.com/efs-project/contracts-v2/issues/31) and [discussion #200](https://github.com/efs-project/client-v2/issues/200), [SDK #46](https://github.com/efs-project/sdk-v2/pull/46) |
| The directory elects B while I draft a reply in A. B goes offline and only C loads. Promote the writer to staff before sending. | Identify the elected source, displayed fallback, exact subscription, target audience and new byline. No silent post, follow, membership or permanent attribution. Keep draft recoverable locally; require a fresh choice for a changed audience or disclosure. | [Club publishing](../../Designs/efsv2/community-publishers.md), [reader choice #126](https://github.com/efs-project/client-v2/issues/126), [byline](../../Designs/efsv2/byline-and-controller.md), [Privacy](../../Privacy/README.md) |
| Reuse a diagram twice, replace one use under the same name and then move the guide. | Keep a work-wide note separate from an exact edition fix and an occurrence-specific correction. Never silently move the fix. A guess from extracted text is a lead. A missing match is not a disproved claim. | [Continuity](../../Designs/efsv2/continuity.md), [Wiki #281](https://github.com/efs-project/client-v2/issues/281), [Lost Landscapes #294](https://github.com/efs-project/client-v2/issues/294) |
| Move to a fresh web host with no original media service. Take away the original index, discussion host and administrator. | See precisely which edition and files survived. Keep old bytes readable if held. Don't promote the keeper to editor. Make the **next** illustrated correction from the replacement client. Verify the public package contains no private moderation or identity data. | [Portability and succession](../../Designs/efsv2/portability-and-succession.md), [Iroh comparison](../2027-01-01-iroh/trial.md) |
| A stranger claims to be the successor. A different, authorized editor publishes C. | Open A as it stood and separately show later evidence. Distinguish a branch from authorized continuation, preserve historical credit and let the reader decline C. Repeat from another deployment; copying is not a new endorsement. | [Existing cold recovery](../2026-12-31-foundations-rehearsal.md#3-take-away-our-infrastructure), [Nostr comparison](../2026-12-31-nostr/trial.md) |

## What would justify adding anything?

Run the same public sample with two ordinary hosts, signed files or Git bundles, a documented editor policy and the same storage and trust inputs. Include a low-cost link index. Try an adapter to the [published archive fixtures](library.md#what-i-checked) before asking a community to move. Tell both readers where to start, not which correction to find. Compare wrong editions, missed relevant claims, unwanted disclosures, time to a useful answer, number of interventions, fees and the ongoing work of the keepers. Ask who used it twice and which change was taken back by the original editor.

- **Before lasting publication:** if an independent reader cannot later reconstruct the intended target, original authority, or the group's exact selection because an indispensable fact was never expressed, show the first missing fact to Architect against the existing register. Prove it cannot be supplied by an opt-in public record or existing relationship first.
- **Afterwards:** if the evidence exists but a search misses a reply, improve the index, adapter, traversal or UI. Don't redesign Core around one broken search. If the baseline works equally well, use it.
- **Adoption:** lead with one editor and one active community using familiar tools. A second group independently finding and applying one useful correction is stronger than a count of boards created. A third group paying to keep it independently recoverable would be a separate test of demand.

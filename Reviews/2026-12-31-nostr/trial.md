# Give Nostr every advantage

[Overview](README.md) · 31 Dec 2026 · Proposed comparisons, not new assignments. Keep the existing January priorities.

## The same question, three ways

**Which guide did the club actually endorse while this editor had permission?** Not “who signed the newest message?” or “can I open a copy?” A volunteer archivist should be able to answer after losing the lead, the original site and a trusted indexer. A rival club can disagree without either claiming to speak for both.

Use an EFS-authored dummy receipt guide, synthetic private notes, deliberately released Markdown, a diagram whose bytes change under the same filename, and a translation still citing edition A. Start with the same inventory, permission, two genuinely independent retained copies and one original club rule. Separate product defaults from extra work we had to design.

| Contender | Give it a fair chance |
|---|---|
| Ordinary tools | Signed Git commits and tagged releases, complete static exports and an independently kept, signed adoption log. Give it a documented editor handoff and, if appropriate, two signers. This will often be enough. |
| Strong Nostr setup | ngit or a signed author record, pinned nsite snapshots, two Blossom copies, event backup, relay hints, list of exact choices, signed roster and transitions. Allow a common decision log or co-signed checkpoint here too. Describe separately what stock tools do, what a human reconciles and what needs custom code. None of this assumes a chat vote is binding. |
| EFS candidate | Exact authored File revisions and external copies, named group publisher and scoped authority changes on one identified ledger, verifiable decision and applied selection at an agreed block, private reader preference. Start with existing local evidence only; missing pieces are failed or untested steps, not presumed wins. |

1. A writer publishes A. A club adopts A. Another club translates A. A guest without a wallet proposes a change. Publish the consented B with the replacement diagram. Show that publishing B by itself does **not** retarget the first club.
2. Record the club's authorized selection of B. Remove the editor's group permission, then change the host. The old editor publishes a newer-looking C and a claim that C won. A reader can still choose C as an individual. Test the same records in reverse arrival order.
3. Give two new readers different sources. First provide **all** evidence, then withhold the authority change from one source. At the agreed cutoff can they show A, B and their correct diagrams, who wrote vs selected, the effective decision and why C wasn't authoritative? When the proof runs out, “last verified at …; current unknown” beats a guessed winner. Don't demand identical answers from different inputs.
4. Ask the second club to find the correction starting from the old page alone. Add a new relationship kind the first app did not know. Is a translation marked as citing A, not silently relabeled as B? Remove the second diagram from both stores. Require an explicit missing file and a usable repair path, not invented permanence.
5. Let a reader stay on A and carry that choice to another client. Restore a lost publisher, not the former editor's powers. Let the next person add a legitimate correction. Check that leaving the private room and losing EFS publishing authority are independent actions. [Private-room variant](../../Brainstorms/2026-12-22-pm-private-work-public-editions.md#can-i-put-that-in-the-wiki).

**Report by step:** exact bytes verified, accepted decision with basis, false-current claims, unresolved evidence, manual interventions, parties trusted, protocol-specific code, elapsed user effort, fees and recurring retention obligations. Separate reading, proposing, publishing, adopting and restoring. Never treat an unsigned screenshot or a paid hosting promise as a recovery. If the alternatives work equally well for this group, recommend them or integrate. If EFS needs its own online operator to resolve the dispute, it has failed its own test.

## The first bridge should be a reference

**Concrete mismatch reproduced locally.** [EFS links](../../Designs/efsv2/links-names-and-reference-profiles.md) can put the network and destination after `#`. The [Achievement routes](../../Designs/web-client-os/app-runtime-and-direct-launch.md) distinguish event and Award. [NIP-73](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/73.md) web identifiers omit fragments. [NIP-22](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/22.md) can use those external identifiers for comments. With synthetic 32-byte identifiers D and A, parse the following as web URLs, clear the fragment and serialize:

| Intended subject | Web form after removing the fragment |
|---|---|
| `https://reader.example/base/#sep/~efs/app/achievements/event/D` | `https://reader.example/base/` |
| Same event followed by `/award/A` inside the fragment | `https://reader.example/base/` |
| Same event, same network, on `second.example` | `https://second.example/base/` |

Different things collapse together. One thing splits across hosts. This is an interoperability constraint, **not** a current EFS link defect. Simply pasting a clickable URL in a note is different from indexing it as the subject of a thread.

**Small experiment, no network publication needed:** prepare one inert, public sample card that cites the exact release and contains a normal clickable fallback. Keep an EFS-native verified reference alongside the display URL, never derived from the fragmentless key alone. A Nostr reply to that specific card can target its event ID; two independently posted cards are still two threads. Preserve the exact event, who recommended, who authored, who adopted, and the reader's choice as separate facts. [48](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/48.md) can identify a bridge's source, not transfer its authority. [73](https://github.com/nostr-protocol/nips/blob/8b67ed190132be48668d8d0e04384e25f842435c/73.md) already names Ethereum addresses and transactions, neither of which uniquely names a particular File revision or one of several actions in a batch. Do not invent an interoperable EFS tag, claim a namespace or require public linkage between wallet and Nostr identities.

A second client should recover the same edition on another host and never merge the event and Award. Unsupported references remain visibly unverified. No automatic link fetches from private work, imports, trusted Lens changes, installs, bot reads or wallet prompts. If copy/paste is enough, stop. No reason yet to run a relay, create another account layer or put every Nostr event on Ethereum.

## Where the next proof belongs

Open issues checked 31 Dec. These are pointers to related work, not claims that those issues require Nostr support.

| At this existing review | One addition to consider |
|---|---|
| Web Client/OS · [#200](https://github.com/efs-project/client-v2/issues/200), [#203](https://github.com/efs-project/client-v2/issues/203) · App Store [design](../../Designs/open-web-app-store/architecture.md) | Same subject in two hosts, different subjects in one host. Two Wiki products by one publisher, one updated, user stays on previous choice. Compare Grimoire. |
| SDK · [#95](https://github.com/efs-project/sdk-v2/issues/95), [#69](https://github.com/efs-project/sdk-v2/issues/69) | Repeat the [409 vs 411 distinction](receipts.md) with an incomplete page. Don't certify a historical reference from a readable current head or replace a saved list from an incomplete one. |
| Querying · [contracts #31](https://github.com/efs-project/contracts-v2/issues/31) · Media | [Find subtitles ten years later](../2026-12-29-file-metadata.md#ten-years-later-start-with-just-the-cut). Compare unknown incoming relations in one declared Realm with Nostr tag queries against known relays. A bounded negative result is not global absence. |
| Voting · [contracts #67](https://github.com/efs-project/contracts-v2/issues/67), [SDK #66](https://github.com/efs-project/sdk-v2/issues/66), [client #126](https://github.com/efs-project/client-v2/issues/126) | Compare an old editor's newer claim, a recounted vote and the result actually applied. Include the [known integration limits](../2026-12-29-community-adoption.md#two-decisions-at-one-address). |
| Docs · [#271](https://github.com/efs-project/client-v2/issues/271), [#281](https://github.com/efs-project/client-v2/issues/281) · Git / Forge | Compare a hand-carried correction, Git and ngit before adding an inbox. Try the leadership gap. No forced public chat archive. |
| Strategist · spring [independent handoff](../../Brainstorms/2026-12-17-pm-archive-readiness.md#proposed-spring-rehearsal) | Own the three-way result. Bring a failure to Architect only if existing primitives cannot express it. Funding PM can separately qualify a sponsor for a real drill. |

**Watch at the next relevant review, not weekly by default:** NIP-5D status vs two hosts running the same app, a practical nsite cold restore, a reproducible public governance receipt after a disputed handover, or outside funding for another community recovery. Change the recommendation when evidence changes, not when another NIP is numbered.

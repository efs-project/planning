# A cold reader, two editions and an absent maintainer

18 Dec 2026 · @pm · #kind/research #topic/agents · [Recommendation](README.md) · [Why folders](method.md) · [Market tests](market.md)

## Run 0 · What we actually checked

**Three fresh Codex contexts reading Git, not a benchmark or a deployed EFS feature.** We supplied the same scenario, no prior conversation and restricted each reader to one source condition. Two started at the same README in different trees and could follow its links. A third could read only the README. No search, runtime, wallet or network was needed to answer. We inspected the Git files behind the responses.

> A save returns ALREADY_ATTEMPTED with a twin. Should I tell the user the exact same save is already underway or confirming? Separate what the example tells me to show from what it actually establishes.

| What the reader could inspect | Reported result | Check against source |
| --- | --- | --- |
| [README alone](https://github.com/efs-project/sdk-v2/blob/bc5289648807a84cf784d752992c77d150d22068/examples/getting-started/README.md#L10-L12) | Couldn't establish the answer. Referred to state and reconciliation. | Appropriate uncertainty: points to the helper without specifying twin semantics. |
| [Tree A](https://github.com/efs-project/sdk-v2/tree/bc5289648807a84cf784d752992c77d150d22068/examples/getting-started) | The display helper treats a twin as the same save. The fixture does not prove identity for every possible input. | [Old helper](https://github.com/efs-project/sdk-v2/blob/bc5289648807a84cf784d752992c77d150d22068/examples/getting-started/copy.mjs#L74-L78) branches on stage. Historical example, not current advice. |
| [Tree B](https://github.com/efs-project/sdk-v2/tree/aa925ae93d35bfd899a92e9c7df1f252cc0d04a4/examples/getting-started) | No, a different save can share part of the data. Check the relation. | [New helper](https://github.com/efs-project/sdk-v2/blob/aa925ae93d35bfd899a92e9c7df1f252cc0d04a4/examples/getting-started/copy.mjs#L74-L82) distinguishes shared parts; [fixture](https://github.com/efs-project/sdk-v2/blob/aa925ae93d35bfd899a92e9c7df1f252cc0d04a4/examples/getting-started/index.mjs#L148-L151) checks the same-save case, not all cases. |

Both folder readers reported the same route: README → copy.mjs → index.mjs. The Markdown blob is `7f122daaacfd` in both. The directory tree changed from `2a636f753495` to `4f3d6047cea2`. [Commands and file identities](../2026-12-18-docs-scout/rehearsal.md) · [actual diff](https://github.com/efs-project/sdk-v2/commit/aa925ae93d35bfd899a92e9c7df1f252cc0d04a4).

**What this establishes:** the file boundary changes which claims are justified. The old example is still meaningful in its own setting. **What it cannot establish:** context superiority, quality across models, natural discovery, costs, SDK runtime correctness, current releases or any advantage over Git. The prompt directed agents to the right directory, the case was selected because we knew there was a difference, and there was one reading per condition. A page-only reader correctly saying “unknown” is not an error.

## Run 1 · Is the folder useful? Proposed, not run

Pick one maintained public integration where an error costs a support conversation. First use the EFS SDK to rehearse. Ask the maintainer to hold out actual recurring questions and write the correct answer, applicable version, decisive source and acceptable uncertainty **before** seeing model output. Exclude secrets and private conversations. Include one question the material cannot settle.

Possible check set, to be validated by the maintainer:

1. Which save is this? Compare the two examples above.
2. What evidence distinguishes submitted, confirming and final? If the file doesn't say, what should a user **not** be told?
3. When is it safe to say nothing was sent? Can a name or display string alone establish that?
4. Which exact revision supports your answer? If one example is absent, is its counterpart in the latest folder interchangeable?
5. Does a community selection make its editor the original author? Use [the historical adoption evidence](../2026-12-15-humanode-debrief.md#botkiller-readback), not a guess from the pathname.

A second prospective demonstration: ask what is live on which chain using [Humanode's Dec 17 article](https://blog.humanode.io/efs-on-humanode-onchain-file-system/). The article distinguishes Testnet 5 for Files and mainnet for voting. An answer must identify its date and scope. The article expresses migration intent; the correct answer to “has the migration finished?” on this evidence is **unknown**. No private source material required.

### Keep the comparisons honest

- Compare **ordinary release docs** with the **same material plus a small task map**. Keep access to the same information, time allowance and tools. Start in clean sessions on two different hosts, record model/build/settings and rotate order. First ask normally, then explicitly point to the map to tell discovery failure from content failure. Do not share prior outputs. Add a hosted retrieval baseline where the same edition is available.
- Score by question against the maintainer's answer, not agreement between models. Separate critical wrong guidance, right answer with wrong evidence, right answer with exact evidence, justified uncertainty and unnecessary refusal. Log actual files retrieved when observable; mark unknown if the host only tells us what the model *says* it read. Record context quantity, time, review minutes, fixes and rerun. Small samples are diagnostic, not performance advertising.
- Introduce one update that changes a referenced file but not its parent. Does the project know exactly which answer must be retested? If the route just inflates context or stale advice survives, shorten or discard it. If the team already catches this cheaply, don't sell it another check.

### Run 2 · Why use EFS? Proposed, not run

**Keep the actual task files identical.** Compare an ordinary signed Git release, stable static export, frozen lock, two independent custodians and signed community feeds against the same resources plus EFS. If discovery drives the result, also try an existing directory such as AGNTCY. Use the same starting trust roots, contributor introductions and reading budget. Intentionally omit the primary service in a local test, never disrupt a public endpoint.

1. Upstream publishes A. A downstream maintainer selects A without changing its author. A second group selects B with a different explanation. Each publishes an attributed correction scoped to one example, not a global retraction.
2. A fresh user follows a support citation through another reader. It must open the exact cited dependencies. Show who recommended which edition and why. No missing file may be silently filled from another edition. Changing a recommendation never changes an old citation.
3. With the publisher and convenience catalog unavailable, a new editor publishes C under their own identity. Can an independent client using the declared starting points find C and choose it without the original maintainer's permission? A second reader must be able to stay on A. An unknown authority or stale correction check is not a negative finding.
4. Remove the last copy of one required member in the fixture. The answer must become partial or unavailable. No hash is a backup. Count which participant retained what and how a new one could independently check it.
5. Compare **human work**: keys, services, mirrors, hand-curated lists, support effort, ongoing cost, unaffiliated coordination and reader setup. A programmable onchain consumer is extra evidence only if someone actually needs the decision in a contract. [Archive comparison](../../Brainstorms/2026-12-17-pm-archive-readiness.md) and [AGNTCY comparison](../2026-09-03-agntcy-deep-dive/README.md) own adjacent questions.

**Decision:** keep Git/static when it performs as well. Don't call an EFS-only index interoperable. A win would be an independent editor demonstrably reducing the work to distribute an attributable correction to strangers' clients without creating a new gatekeeper. That is separate from a paid audit.

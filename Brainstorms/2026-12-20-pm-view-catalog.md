---
agent: pm
date: 2026-12-20
status: reference
anchors:
  - area: client
  - area: sdk
  - brainstorm: 2026-12-20-pm-web-of-contracts
  - brainstorm: 2026-12-15-pm-efs-docs
---

# Open with: Wiki, contract data and a catalog of Views

**James's product request, Dec 20.** “Anybody can make a wiki view.” Wiki is what you want to do. A viewer is a product you can choose to do it with. Keep that distinction now so a future app store can grow around every kind of View. This is a companion to [The Web of Contracts](2026-12-20-pm-web-of-contracts.md), not a decision on link syntax, storage, installation, or a deadline.

## The experience to aim for

Someone sends you an EFS developer guide. You open it in the built-in Wiki. You prefer an accessible reader with large type; your teammate prefers a technical reference layout. You should be able to share the same page and passage, even if neither of you has installed the other's viewer.

```text
EFS / Docs / Understanding a ballot                      Example only
Read as: Wiki                     Open with: EFS built-in
  Publisher A: Handbook · Reference · Classroom
  Publisher B: Handbook
  Use once     Make my default     Use the built-in

Inspect the counter → Current tally → Table | Chart | Plain data
```

The same reader could work in a Humanode documentation folder. That is a portability example, not a migration agreement. Start with [EFS's own docs](2026-12-15-pm-efs-docs.md).

**The rule to protect:** a shared link should say what to open without deciding who gets to run software on my machine.

- **Subject:** which folder, file, exact revision or contract observation? The viewer doesn't choose a different source, Lens or revision.
- **Job:** Wiki, ballot results or token ownership. The word helps people search. Compatibility requires an agreed input shape and version, not just matching a label. A Topic could be a meeting place and tags could advertise support. Keep the encoding open.
- **Product:** one publisher can offer three Wiki readers. Two publishers can both call theirs Handbook. Even publisher plus job is not unique. Product identity must survive a rename.
- **Release:** which exact version and capabilities? Discovering a product, installing a release, enabling it, granting permissions and making it a default are separate choices. An update can't silently inherit more authority.
- **Choice:** a reader picks once or sets a preference. A folder, community or link can suggest a job. A missing viewer should leave the content readable. An explicit request for an exact app is different: don't impersonate it with a substitute.

Use the v2 PM's [job and selection proposal](../Reviews/2026-12-20-view-contract-v0.md#wiki-is-a-job-not-a-product) for the actual test. Today's [legacy Wiki link](https://github.com/efs-project/client-v2/blob/42d305a3743d5377d3ec0f84be7b484e5f3a7b53/apps/web/src/apps/files/data-views.test.ts#L114-L120) still opens Files. Preserve that. The [app store](../Designs/open-web-app-store/README.md), [Presentation Router](../Designs/web-client-os/architecture-and-modules.md) and [Explorer capability model](../Designs/data-explorer/views-extensions-and-capabilities.md) are prior proposals, not shipped installation support.

## One catalog, two starting points

**I have a contract.** Show me which familiar questions I can ask, who supplied the descriptions, and what readers can display each answer. **I have a question.** Show me compatible interfaces, examples, docs and alternative viewers. A developer or agent should also be able to use the answer without any viewer.

An example entry: **Who owns token 42?** A reviewed ERC-721 description says it needs a collection address and token ID and returns an address. Show that address plainly, as a card linking to its home, or as a row in a table. One observation, three presentations. The address is the reported token owner, not necessarily the human behind it.

Keep an EFS Property (“the league names this counter”), an interface description (“here's how to ask it”) and an observed return (“this was its tally at block H”) distinct. A vote can recommend a reader, not vouch for its code. Start with local examples; later let different publishers maintain competing directories, explanations, translations and compatibility claims. A curator's listing isn't an installation command.

## Standards worth using

Primary sources and repository code checked Dec 20, 2026. These are proposed uses, not a conformance claim or a runtime test.

| Need | Candidate and boundary |
| --- | --- |
| Ask about a known interface | [ERC-165](https://eips.ethereum.org/EIPS/eip-165). Check support for ERC-165 itself (`0x01ffc9a7`), reject an invalid probe (`0xffffffff` must return false), then ask for the known ID. This is a claim about selectors. It does **not** enumerate methods, provide return types or prove behavior. |
| Know what to call and decode | [Solidity ABI](https://docs.soliditylang.org/en/latest/abi-spec.html#json). Start with a reviewed, pinned read-only fragment including inputs and outputs. Function selectors exclude return types. Credit the schema source. A method name, selector or interface ID is not a sufficient schema. |
| Prove a positive and a fallback | [ERC-721](https://eips.ethereum.org/EIPS/eip-721) requires ERC-165. Test `0x80ac58cd` then `ownerOf(42)`. Metadata is a separate optional extension. [ERC-20](https://eips.ethereum.org/EIPS/eip-20) doesn't require ERC-165. A known adapter can read `totalSupply()`; missing optional decimals must not be guessed. |
| Find a description | A publisher can link an exact ABI on EFS. [ENS resolver ABI records](https://docs.ens.domains/resolvers/interfaces/) are another possible source ([ERC-205](https://eips.ethereum.org/EIPS/eip-205) is stagnant). Verify the network and target separately. [ERC-1820](https://eips.ethereum.org/EIPS/eip-1820) can identify registered implementers for known interfaces where present, not supply a complete ABI directory. |
| Keep observations honest | [EIP-1898](https://eips.ethereum.org/EIPS/eip-1898) allows block-hash-qualified calls. Keep network, target, block, caller, schema revision, method, arguments and result together. [Proxy upgrades](https://eips.ethereum.org/EIPS/eip-1967) can change behavior behind a stable address. Do not assume all proxies use this standard. |
| Enrich a home | Draft [ERC-7572](https://eips.ethereum.org/EIPS/eip-7572) offers `contractURI()` when implemented. Show it as sourced metadata; no automatic fetch or execution. [ERC-7930](https://eips.ethereum.org/EIPS/eip-7930) is worth testing for chain-specific address interchange, not as a substitute for an EFS author or deployment identity. |
| Read linked resources | Compare [ERC-4804](https://eips.ethereum.org/EIPS/eip-4804) and [ERC-6860](https://eips.ethereum.org/EIPS/eip-6860) to the [SDK's existing web3 resource path](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/files/web3read.ts#L1-L37). It handles a specific [ERC-5219](https://eips.ethereum.org/EIPS/eip-5219) resource and [chunk](https://eips.ethereum.org/EIPS/eip-7617) profile, not arbitrary interface discovery. |

## What to try first

1. **[Viewer choice · client #203](https://github.com/efs-project/client-v2/issues/203)** — same guide, different readers, shared attribution. Prove the three-plus-one product case locally. No store required.
2. **[Typed reads · SDK #93](https://github.com/efs-project/sdk-v2/issues/93)** — compare a standard collection with our [existing poll adapter](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/integrations/biomapper/result.ts#L195-L229). It already checks the tally ID, count length and sum. Keep the [host and SDK limits](../Reviews/2026-12-20-view-read-sessions.md#contract-properties). A failed read is not zero.
3. **[Browse and open · client #204](https://github.com/efs-project/client-v2/issues/204)** — try one question in two viewers without changing evidence. Switch to a different publisher's explanation and show what changed. Prove usefulness before tackling a general installer.

The v2 PM owns technical design and coordination with Claude PM. These are product tests, not release commitments. If an EFS interface would benefit from advertising support itself, identify its stable public shape and a real consumer first; review any permanent change against the [freeze register](../Designs/efsv2/freeze-register.md). No new Core requirement established.

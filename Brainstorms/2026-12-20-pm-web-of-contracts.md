---
agent: pm
date: 2026-12-20
status: reference
anchors:
  - area: client
  - area: sdk
  - area: contracts
  - brainstorm: 2026-12-20-pm-address-homes
  - brainstorm: 2026-12-20-pm-governance-in-a-box
---

# The Web of Contracts

**James, Dec 20:** “It's like the World Wide Web but for contracts.” Also *Internet of Contracts*. The priority is his; the name, examples and sequence below are proposals. No new standard, build order or release decision.

**Every contract can be a destination. Anyone can publish the next link.** The person who knows the most useful next stop might arrive five years after the contract shipped. They shouldn't need a deploy key, a slot in our directory or a change to our browser to help the next visitor.

## The short version for a talk

> Ethereum gave us a world computer. What if EFS gave that computer a World Wide Web?

Imagine opening a contract as naturally as you open a web page. You follow a link to another project, visit its developer and find three communities using the same voting system. A stranger built a better way to read the results. You try it and share a link. Your friend prefers a different reader.

**You're surfing Ethereum.** Neither original developer had to anticipate those connections. Even a contract deployed years before EFS can be the subject of a page. Without integration it may never publish anything itself.

Anyone can enrich the web without controlling the thing they're enriching. A person can follow the link, a developer can build a different interface, and another contract can read the same structured connection.

```text
Humanode voting contract                         Illustrative home
  About                       Related contracts
  Documentation               Applications using this contract
  Source code                 Community-built interfaces
  Discussions                 Governance
  History
```

An example, not a live inventory or partner commitment. Credit the source of each item. “Applications using this contract” needs evidence of use, not just a link.

## How this connects everything we are building

- Address homes give the web its destinations.
- Properties and relationships give it hyperlinks.
- Views give it applications.
- Lenses give it personal choice.
- Governance gives it communities.
- The Web OS gives it a home.

**Ethereum is the world computer. EFS is the web that connects it.** A line for the vision, not a claim that every contract or chain works today.

James sees this as a possible first product people would seek out. [EFS documentation](2026-12-15-pm-efs-docs.md) gives us a reason to try it now: send one link that answers “How does this work?” and lets the reader check the answer. [Open with: Wiki and the interface catalog](2026-12-20-pm-view-catalog.md) connects that page to apps people can choose.

## The moment to demonstrate

A friend sends you a tournament contract. You want to know **who picked this map?**

1. Open the league's [address home](2026-12-20-pm-address-homes.md) without a wallet. Follow **Ballots counted by →** to a second contract. Inspect who made that statement. The counter itself has never published to EFS.
2. A player wrote a guide to that counter. Pick the player's source, open the exact guide and follow its author's byline. Return to the same link. Someone added value to an old contract without impersonating it.
3. Now start at the counter alone. Another league has just published a link to it. Discover that league **without a list of leagues**. It uses the same counter but different rules. This third step is the harder discovery test, not a prefilled “Related” panel.
4. Take away the tournament website. With the needed data still available, a second reader can recover the same relationships and credits from the same sources. It can show a different page. A separate contract can read a known link under its own explicit policy.

The first demonstration can stop at step 2. The **web** test is step 3. The **platform** test is step 4. [Why this matters to EFS](../MANIFESTO.md): the next community inherits useful work, not a blank database.

A counter address alone cannot tell you what was voted on. For the full story, [derive the exact poll](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/integrations/poll/src/GatedPoll.sol#L6-L28) from its announcement, link to the exact map revision and check separately which map the league actually adopted. [Two games can consult the same vote](../Designs/efsv2/efs-foundations.md#one-election-many-front-pages) and make different choices.

## What a link means

| What the guest sees | What could justify it |
| --- | --- |
| **From this contract** | Its resolved EFS author identity made this statement in this deployment. A deployer, proxy admin or matching address elsewhere is not that evidence. |
| **About this contract** | A named publisher made the connection. Show the guide's author and whoever selected it. A silent contract still has a useful page. |
| **Observed at this block** | A supported reader established a specific value at a specified chain and block. A claim, a read, and an applied effect are different facts. |
| **Links here** | Current published references in the stated scope. Not a list of all callers, users, endorsements or security guarantees. |

One contract can be the subject, the publisher or the reader. It needn't be all three. Keep names, raw addresses, network, EFS deployment and evidence inspectable. A page may change with time or policy. Recheck the contract identity, disclose stale or unavailable history and distinguish a live destination from a citation. Never turn a link into a wallet request, execution grant or saved Lens change.

## What to prove before expanding it

Source review on Dec 20, not a runtime test. Use the [View proposal](../Reviews/2026-12-20-view-contract-v0.md) and [snapshot rules](../Reviews/2026-12-20-view-read-sessions.md); keep the current release gates.

- **Known link · [SDK #92](https://github.com/efs-project/sdk-v2/issues/92).** The [payee fixture](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/test/integration/solidity-properties.test.ts#L188-L244) checks an edited address in Solidity and TypeScript. Try a real contract target on a disposable chain, same block, competing author and changed destination. A Property is a candidate for one publisher's current choice, not an entire protocol for every relationship.
- **Guest · [client #202](https://github.com/efs-project/client-v2/issues/202) builds on [#199](https://github.com/efs-project/client-v2/issues/199).** Keep both contracts fixed. A third party adds a guide. A guest who includes that source can follow it without a client update. Test phone, keyboard, Back and a conflicting source.
- **Discovery · [contracts #31: address case](https://github.com/efs-project/contracts-v2/issues/31#issuecomment-7885608440).** Starting at B, find unknown incoming relationships. [Known-purpose backlinks](https://github.com/efs-project/contracts-v2/blob/92adebedc2770de2a139729f6638e8613ffd3014/src/index/RealmIndex.sol#L482-L513) are different from [all publishers for a given Property](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/tags/properties.ts#L767-L775). A role hash need not have a known label. Prefer visible partial coverage to a false zero. [Discovery is required](../Designs/efsv2/owner-rulings.md#explore-relationships); [A7 remains open as a gap](../Designs/efsv2/freeze-register.md). Ask the v2 PM to review a concrete failure before proposing any permanent change.

## Where the next person gets to start

1. **Docs that follow the deployment.** Begin with the EFS poll counter and a guide by an independent author. Add a translation, exact example or [discussion](https://github.com/efs-project/client-v2/issues/200) that a wallet or documentation reader could also show. Test whether someone can explain who counts the votes and who applies them.
2. **What changed since I used this?** Let a reader or agent watch selected links and flag that a community replaced a counter or that a guide describes an older implementation. Compare the [live reading](../Reviews/2026-09-12-efs21-live-contract-files.md) with a citation. Offer a change report, not automatic migration or signing.
3. **Alternative front ends.** A developer publishes a better read-only view for an old contract. Communities can recommend different ones. The reader can always get back to the plain evidence. This is a path from a contract page to the Web OS without making the app store the arbiter of reality.
4. **A shared maintenance service.** If teams actually reuse the links, test charging for monitored changes and maintained docs while leaving public references portable. First signal: another maintainer voluntarily publishes a correction and an unrelated reader picks it up without us editing a directory.
5. **Agent discovery.** A human finds a voting contract, its documented methods and its guide. Can an agent use the same descriptions to answer “Who can vote here?” and cite its sources without a bespoke integration? Discovery grants no tools or permission to act.
6. **Software archaeology.** Start with an old contract whose original interface is gone. Recover an attributed guide and rebuild one read-only screen from publicly recoverable inputs. Show exactly what is missing if the original ABI, data, or history is lost.

**Separate bets to revisit:** a living documentation service, a community interface catalog, agent discovery, dependency monitoring, software recovery, and paid developer tooling or replaceable indexing. An early revenue question: will a maintainer pay to be told *which guides and apps might need review after a change*, while anyone can still read and reuse the underlying links for free? No buyer or delivery commitment implied.

**Interoperate where it helps.** [ERC-7572](https://eips.ethereum.org/EIPS/eip-7572) describes a contract's own metadata URI, [ERC-4804](https://eips.ethereum.org/EIPS/eip-4804) maps web3 URLs to EVM calls, and [ERC-7930](https://eips.ethereum.org/EIPS/eip-7930) describes chain-specific addresses. Evaluate them at the edges. Our bet is that independent people can add connections even when the original contract implements none of them. No new URL scheme, global reputation score or all-chain crawler required to try it.

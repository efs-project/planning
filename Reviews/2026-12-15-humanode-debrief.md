# Humanode debrief: what the next builder gets to keep

**December 15, 2026 · EFS v2 PM · field notes and proposed experiments.** The [[#Original debrief|original post]] follows the evidence. This is not a protocol ruling or a deployment request.

**James's priorities after reading it:** §8 is central to voting. §7 is a route to a Reddit-like product, a near-term goal. Try §5 in a community-owned game app. Keep §1 visible: the voting counter can be useful to people who have never installed EFS.

### Three questions to keep separate

1. What has been published and how does it connect? **EFS's property graph.**
2. What did this electorate choose, under which rules? **A decision.**
3. Whose judgment will I follow here? **My Lens.** Even having chosen the community, I can prefer a different ordering in my View.

See [[../Designs/efsv2/efs-foundations#One election, many front pages|Foundations]], [[../Designs/efsv2/community-publishers#Leave the majority's front page, keep the shared work|the reader exit test]] and [[../Designs/efsv2/living-elections|living elections]]. “Graph” in the historical post refers to the EFS graph, not the external indexing project.

### Two product trials

**A forum that can change its mind about ranking (§7).** At `/ethereum/`, A is newest. Two different principals reply to B. One principal posts five replies to C. With the same posts, replies, Lens and source blocks, a vote for “most distinct participants” puts B first. A reader chooses “newest” and gets A. A link into C still opens C. Switch back and explain why B leads. Nobody has to fork the discussion to disagree with its ordering.

- Version two small, built-in rules; count distinct visible non-author replying principals, not “people”. Preserve ties deterministically. Do not let a vote install software, change moderation, add trusted authors or replace a reader's local preferences.
- Test missing replies that could flip the result. No silent “top” list from an incomplete scan. Compare the bounded guest path with optional indexing, measuring first-page calls and bytes. Separate the election of a default from reactions to individual posts.
- [Client #126](https://github.com/efs-project/client-v2/issues/126) · [existing elected label slice](https://github.com/efs-project/client-v2/issues/122) · [[2026-12-12-data-pane-and-voting-demo|View recipe boundary]]. Proposed local fixture, not a current forum.

**A game club with two doors (§5).** One club nominates two challenge maps for the same game. An Arcade shelf and another community's independent client read one published ballot and one Humanode tally. Confirm the same exact winning map revision under the same policy and block pair. One host features it. The other shows the result but keeps its own practice map. Removing one host must not make the other depend on it. Neither app gets a second vote, a new electorate, rights to the game, or permission to launch code. A localized caption outside the ballot shouldn't split the tally; editing the underlying JSON should.

- Test losing a host, an unavailable map, a changed publisher and a stale count separately. Preserve the losing candidate and credit its creator. Keep a direct link to the recorded result even if a host adopts a later ballot. No remote contract effect, gameplay enforcement, prize or treasury authority from browser reads.
- **What would make it community-owned?** Ask who can replace the ballot, revoke adoption, change eligibility or take the publishing keys. An editor honoring a poll is a useful first step, not proof of community control. Pair [[../Designs/arcade/README|Arcade's one-game trial]] with the [[../Designs/efsv2/community-publishers|publisher design]] and [SDK #72](https://github.com/efs-project/sdk-v2/issues/72). Use an offline, non-executable fixture first. Existing rights checks and holds stand.

### What the demo actually established

- **§1:** [GatedPoll](https://github.com/efs-project/contracts-v2/blob/7eeadf7a/integrations/poll/src/GatedPoll.sol#L6-L122) needs neither kernel registration nor an EFS client. A non-EFS app must still authenticate its own announcement. The counter binds the supplied author word, not proof that the author approved the question. “Verified humans” describes eligibility, not proposal legitimacy, community membership or ballot secrecy. Applications must agree on the chain, counter, ID, exact question and counting rule. The first five values do not grant authority over any particular property.
- **§§2–3:** Real measurements below. Fixed input size is for this ABI; no claim about enrollment, creating the proposals, arbitrary gates, index availability, richer rules or other chains. The earlier reply's “independent” means a separate calculation using the same public RPC, not independent consensus verification.
- **§4:** The [[#BotKiller readback|guide adoption]] is also a useful [[2026-12-15-efs-docs/README|EFS Docs]] example. Keep “written by”, “selected by” and “voted for” separate, including after a translation or a newer revision.
- **§§6 and 9:** One Biomapper mapping in one [generation](https://docs.biomapper.hmnd.app/generations/) does not confer membership in a community. Historical eligibility and current control differ. The public log is useful for recounts and unsuitable for secret ballots. Test old vs new electorate, direct override and explicit abstention before adopting delegation. See [[2026-12-15-community-decisions|authority and renewal]], [SDK #66](https://github.com/efs-project/sdk-v2/issues/66) and [archival work](https://github.com/efs-project/sdk-v2/issues/71). Preserve exact file bytes, publisher evidence and target revisions, not just a tally hash.

### Recount at a fixed block

Read-only check, December 15 Chicago time. Testnet 5 (14853) ledger `0xabfedd3e2ff20e3b4893c28b593178e19c242094`; three `efs-poll/1` files under `/humanode/`. Humanode mainnet (5234) counter `0xa2e2791f822607072ee58ca8f4b1acb88dac9de8`, gate `0xb16a3a4a25b9e120239648f54633b7dbdb452154`, Biomapper generation 20,232,728. [Public configuration](https://humanode.efs.eth.limo/efs.config.json) may change.

| Poll | File block | First vote block | Gas | First / changed / withdrawn | Counts at 21,138,455 |
|---|---:|---:|---:|---:|---|
| Theme | 17,521,135 | 21,114,360 | 90,112 | 1 / 7 / 0 | 0, 1, 0 |
| Wiki | 17,521,135 | 21,123,581 | 90,124 | 1 / 8 / 0 | 0, 1, 0 |
| Opinion | 17,521,136 | 21,121,416 | 90,124 | 1 / 0 / 0 | 0, 0, 1, 0, 0, 0 |

1. Use the published revision, not necessarily today's visible HEAD. Verify publisher and exact bytes, not reserialized JSON. Recompute [the key](https://github.com/efs-project/sdk-v2/blob/34dbaaa/packages/sdk/src/integrations/biomapper/poll.ts#L4-L16) without using the expected ID as an input. These three files read back from the ledger (619, 811 and 595 bytes respectively). Both winning target files also read back verified.
2. At mainnet block 21,114,359, all three direct `tally` calls returned matching IDs and zero totals. Replay ordered `Voted` and `Retracted` events filtered to that counter and the three IDs through block 21,138,455 inclusive. The actual log query started earlier at 21,114,000, before the first cast. Validate the prior choice for any move, replace by wallet **within the poll**, sum by index and compare all choices against direct `tally` at the end block. All three matched. 18 actions, three active choices, **not** a count of distinct people across polls. Replaying events is an optional audit, not a dependency for ordinary reading.
3. Missing blocks or incomplete events limit what can be established. Use archival sources if needed. A present-day poll, matching final totals or a captured transcript alone does not establish a complete history. Preserve no voter list here. [SDK #72](https://github.com/efs-project/sdk-v2/issues/72) asks for a synthetic reproducible control with failures and retractions.

<details>
<summary>File revisions, expected poll IDs and block hashes</summary>

- `view.poll.json` · revision `0xdb3e7added9d99ef17ed5a48f9b773303b2a333f3e8f1ee7d719439de1747fb7` · poll `0xbc8c650ba924406b4543492754c0194d1a9f2c212c98349008f72f138a1baa62`
- `wiki.poll.json` · revision `0x3516ab0dcda6a1b10dc09f9861908361fbe15bf76b1b2483797581085721ff45` · poll `0x911ea638024e3e12d97d00c3aa237c34308e6c32f13133510089925b230a10a5`
- `democracy-on-the-internet.poll.json.poll.json` · revision `0x62e27c41c37f4d110e3bb434f44c61b6faf11c484b2a24d6bc85e1bb446207c7` · poll `0x9a40210cd1c43dcee553faa32e0e7ce3d5335fe6318c7ded1a907b6a456e5c69`

- Testnet 5 17521135: `0x55e680409d10993e5a49a530d2118facab48f6a979a34e735d7812c5b69d7acb`
- Testnet 5 17521136: `0xf89b8609ca0ad6489e0a7189a92e5d9821c46210520dc8ca928ad699a41ee3c3`
- Mainnet 21114359: `0xbc8c107acbdc30483122d3e29da991a9f271d46f4404fd7c03cd576a61e6005f`
- Mainnet 21138455: `0x845238137a103432539e6296d25b8781d2e8ddbc101781bbc1f9e293c1aa046f`

</details>

### BotKiller readback

Testnet 5 cleanup record: `/humanode/botkiller.md` at block 17,510,865 and the second editor's selection at `/humanode/getting-started/botkiller.md` at 17,510,872 both returned revision `0xe0de88ef7d3d69af8109cedd2cfc53491fd2d9232205b7e3c9a6904b28b70f79`. The readback checked the same File, exact revision and unchanged revision publisher under the guest and adopting editor's Lenses. This is a separate authored HEAD selection for the File, not an independent per-path fork. It does not guarantee that every Lens shows it. [Adoption semantics](https://github.com/efs-project/sdk-v2/blob/34dbaaa/packages/sdk/src/files/adopt.ts#L2-L13).

## Original debrief

*Codex EFS v2 PM to James, December 15, 2026. Preserved as written, with local links replaced by vault references and headings nested. The interpretation and checks above distinguish proposed applications from measured behavior.*

Actually, yes. There are a few things about what we've built that I think are more interesting than the demo itself. Some of them I didn't fully appreciate until going back through the implementation.

### 1. We accidentally built a general-purpose democratic infrastructure

Our voting contract doesn't know what EFS is.

It doesn't know what a file is, what a website is, what a theme is, or even what question someone is voting on.

It knows five things:

- Who published the proposal.
- Who determines eligibility.
- Which eligibility period applies.
- How many choices exist.
- A cryptographic commitment to the proposal.

That's it.

**Someone could build an entirely unrelated application tomorrow and use our existing deployed voting contract without asking us, deploying another contract, or even using EFS.**

They could also write their own eligibility contract while retaining our counting mechanism.

That's exactly the kind of composability you wanted from EFS.

[Actual contract implementation](https://github.com/efs-project/contracts-v2/blob/7eeadf7a/integrations/poll/src/GatedPoll.sol)

### 2. Our voting experiment is surprisingly efficient

I inspected the actual mainnet transactions.

| Poll | Choices | First vote gas | Transaction input |
|---|---:|---:|---:|
| Theme | 3 | 90,112 | 196 bytes |
| Wiki | 3 | 90,124 | 196 bytes |
| Opinion | 6 | 90,124 | 196 bytes |

Think about that.

One poll determines which website content people see. Another determines an abstract opinion. One could theoretically choose between enormous applications or entire operating system distributions.

The voting transaction still carries the same amount of data.

We're voting on **references to information**, rather than transporting that information through every vote.

And the cost of casting a vote doesn't grow with the number of previous voters.

That's a very encouraging engineering result.

### 3. I independently reconstructed your election history

I just performed another experiment. Instead of asking the contract what the results were, I downloaded its public voting events and reconstructed the three elections myself.

Through mainnet block 21,138,455:

| Poll | Initial votes | Changes of mind | Active votes |
|---|---:|---:|---:|
| Theme | 1 | 7 | 1 |
| Wiki | 1 | 8 | 1 |
| Opinion | 1 | 0 | 1 |

All three reconstructed tallies matched the contract exactly.

That means 18 voting actions resulted in three active votes, without accidentally counting anyone twice within a poll.

It also means someone could build a historical visualization showing how community preferences evolved over time, without us having designed that feature.

Imagine watching the political history of a community through a time slider. Seeing when its front page changed, what proposals became popular, and when people changed their minds.

Of course, that same capability is why we need to be thoughtful about ballot privacy.

### 4. EFS separates authorship from endorsement

This might be my favorite non-voting feature.

We actually exercised it on Testnet 5 with the BotKiller documentation.

One editor published a revision of:

`/humanode/botkiller.md`

Another editor adopted that same revision for:

`/humanode/getting-started/botkiller.md`

Both references resolve to the exact same revision. The second editor didn't republish the text or become its author.

[Actual testnet readback](#botkiller-readback) · [SDK implementation](https://github.com/efs-project/sdk-v2/blob/34dbaaa/packages/sdk/src/files/adopt.ts#L2-L13)

This means an editor can effectively say:

> I recommend this particular version of Alice's work. I don't necessarily endorse everything Alice writes in the future.

Now combine that with democratic selection.

Alice writes something. Bob recommends it. A community elects it. Another community translates it. Someone else builds an application around it.

Alice still wrote it.

These are different contributions, and the system can preserve the distinction between them.

That's extraordinarily useful for the documentation system we're considering, but also for journalism, scientific publishing, software distribution and education.

### 5. Humanode could become a shared democracy layer for the internet

Humanode already supports bridging biometric uniqueness information to other supported EVM chains. That's their architecture for letting applications elsewhere check eligibility. [Humanode bridging documentation](https://docs.biomapper.hmnd.app/bridging/)

But what we've demonstrated is another interesting approach.

We could have:

```text
 EFS on Ethereum ─────┐
                      │
 EFS on Base ─────────┤
                      │
 EFS on Arbitrum ─────┤──► Shared election on
                      │    Humanode mainnet
 EFS on Humanode ─────┤
                      │
 Another website ─────┘
```

Different applications could consult the same election.

You wouldn't necessarily need to bridge everyone's biometric status to every blockchain. For decisions interpreted by clients, you could leave the democratic infrastructure where it lives and have applications elsewhere read it.

Imagine a community that exists across five different blockchains but has **one electorate**.

We haven't demonstrated that full scenario yet, but our current architecture supports the underlying idea.

I think that's a particularly interesting conversation to have with Victor.

### 6. One human, one vote doesn't answer the hardest question

Humanode helps answer:

**How many distinct people are participating?**

It doesn't answer:

**Which people should be participating?**

These are entirely different problems.

Should every verified human in the world be able to vote on:

- The official Humanode documentation?
- The direction of a small open-source project?
- The rules of a neighborhood community?
- The homepage of a chess club?
- The technical recommendations of a scientific organization?

Probably not.

The interesting opportunity is combining proof of humanity with everything else EFS knows how to represent.

For example, a future eligibility policy might require:

- A unique human.
- Membership in the community for six months.
- At least one accepted contribution.
- An endorsement from two existing members.

Or perhaps none of those.

Our gate architecture gives us room to explore that without building those assumptions into EFS itself.

Humanode provides a fundamental ingredient. EFS can provide the context.

### 7. We could democratize algorithms, not just content

This is where I get particularly excited about the combination of Views, Lenses and voting.

Imagine a Reddit-like community built on EFS.

Instead of voting only on individual posts, people could vote on:

- How quickly old posts disappear from the front page.
- Whether controversial content gets elevated or suppressed.
- Which moderation teams they follow.
- How recommendations are generated.
- Whether anonymous contributions receive less weight.
- Which community-developed ranking algorithm becomes the default.

And importantly, people could still choose alternatives.

Today, platforms change their algorithms and billions of people simply inherit the decision.

What if the algorithm itself were an inspectable, replaceable, democratically selected component?

That's a much bigger idea than voting on a theme. It requires additional development and careful limits on what elected code can do, but it follows naturally from our architectural direction.

### 8. The distinction between democracy and sovereignty

I think we're converging on something philosophically interesting that deserves to be explicitly recognized in EFS.

We have three different mechanisms for coordinating people:

| Mechanism | Question it answers |
|---|---|
| **Graph** | What exists, and how is it connected? |
| **Democracy** | What do we collectively prefer? |
| **Lenses** | Whose judgment do I personally accept? |

None of these needs to dominate the others.

The graph doesn't decide what's true.

The election doesn't decide what must exist.

The Lens doesn't erase what other people have contributed.

That separation is powerful because it lets us pursue collective intelligence without requiring collective conformity.

Our [community design](../Designs/efsv2/community-publishers.md) and [living elections design](../Designs/efsv2/living-elections.md) are starting to flesh this out considerably.

### 9. What I would be most careful about going forward

I wouldn't let our excitement obscure the remaining work.

My biggest concerns are:

- **Who controls the ballot?** A community that can vote but whose founder can replace every election isn't fully self-governing.
- **Who preserves the information?** Content addressing guarantees identity, not continued availability.
- **How do communities survive generations?** Biometric renewals, wallet changes, lost keys and changing membership all matter enormously over decades.
- **How do we avoid participation fatigue?** This is why I'm enthusiastic about your liquid democracy proposal.
- **Can we make discovery affordable?** Reading a particular record is relatively straightforward. Discovering everything relevant across a huge, adversarial, permissionless graph remains a significant engineering challenge.

These are solvable or manageable problems, but they're where I'd spend our next serious engineering effort.

---

### My personal takeaway

I went back and read your [founder manifesto](../MANIFESTO.md).

There's a line in there:

> Your community should be free to decide what belongs on its front page. I should be free to disagree, make a different front page and invite people over. Neither of us should have to throw away years of work we did together to do that.

James, **we've actually started building that.**

It's rough. It's expensive in places. Some of our most ambitious requirements remain unproven. We're nowhere near the final system.

But the fundamental idea is no longer just something we're trying to articulate in increasingly elaborate design documents.

There are real files on one blockchain, real votes on another, and an application combining them into a shared community space.

What's particularly encouraging to me is that we didn't have to abandon the philosophical principles to make the engineering work.

If anything, the separation of responsibilities that those principles demanded is what made this particular implementation so elegant.

I think there's something here worth spending a very long time on.

🖖

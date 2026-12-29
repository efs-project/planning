# EFS voting: living elections and liquid delegation

**Status:** review — proposed application design, not a release requirement or a new Core rule
**Target repos:** planning, contracts, sdk, client
**Depends on:** [[efs-foundations]], [[system-constitution]], [[lens-spec]]
**Reviewers:** [[../../Reviews/2026-12-14-living-elections#Review record|original review]] · [[../../Reviews/2026-12-15-community-decisions#Design review|PMs, specialists and builder review]]
**Last touched:** 2026-12-29 — working edition versus voted selection

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2 #topic/governance

**Choose a delegate. Vote whenever you like. On that question, your own choice always wins over your delegate's.** No need to undelegate first, configure exceptions or remember to delegate again. You can also just vote without choosing a delegate.

Imagine a gallery at `/ethereum/art/`. You usually trust Ada. For this gallery you trust Bea. Bea picks *Night Garden*, so your vote goes there too. You pick *Sunrise* instead. A new artist submits *Aurora* next month. Nobody has to vote again. If Bea switches to *Aurora*, your vote stays on *Sunrise*. Her choice still represents you on the gallery's theme poll if you haven't voted there.

**Owner brief, Dec 14:** keep adding choices over time; direct participation automatically takes precedence; delegation by folder is enough to start, a global default is desirable; support more than Biomapper. The defaults below, including one hop, scope boundaries and ties, are proposals. No product changes or migration authorized here.

**Owner brief, Dec 15, updated after the demo:** first version should support **open write-ins**, top five plus all choices in vote order, and setting a property. Make early handoff possible **only with participation and time protections**. Design for votes on a publisher’s own tag statements, optional delays, contracts branching on results, reusable communities, different eligibility rules and quadratic voting for token/NFT holders. No thresholds or implementation approved.

**New recommendation:** prove direct write-ins first. The fixed ballot is a control, not the first release. Curator admission is optional, not the default. Distinguish [[#When a decision takes effect|protected succession]] from the single-round experiment. Keep the [[#What a voter experiences|one-hop liquid design]] as a separate counting mode until its costs are known. See [[community-publishers|community templates and tag decisions]] and [[../../Reviews/2026-12-15-community-decisions|research, checks and options]].

**Read next:** [[#What a voter experiences]] · [[#What stays fixed]] · [[#Who gets a vote]] · [[#How the apps fit together]] · [[#First experiment]] · [[#Delivery checks]] · [[../../Reviews/2026-12-14-living-elections|engineering notes, evidence and alternatives]].

## Problem

A community wants to choose what to feature without choosing a permanent webmaster. Its artists, editors and voters change. Starting from zero every time a fourth theme arrives is expensive and discourages participation. Quietly substituting a new article under the winning title is worse: it makes yesterday's votes appear to endorse words nobody saw.

Three choices are independent: **what can enter the ballot, who can speak for me, and what follows from the count**. A fixed question can allow delegation. An open gallery can require direct votes. Both can be advisory. Don't make one switch decide all three.

| Use | Rule | Status |
|---|---|---|
| Which of these three exact guides? | Fixed choices; people can change their minds while the question stays open. | December preview: public direct votes. |
| Which guide should we feature as new guides arrive? | Living election; new candidates join, existing support stays with the exact work. | Proposed, including optional delegation. |
| May we transfer money, grant rights or change the rules? | A separate, explicitly authorized process with a final decision and its own safeguards. | **Out of scope.** Never execute a live popularity result. See [[../../Reviews/2026-07-28-voting/README|prior review]]. |

**Compatibility.** The December preview uses `efs-poll/1`, exact file bytes and publisher, a fixed gate, scope and choice count. The client interprets the selected names `view.poll.json` and `wiki.poll.json` as the look and front page. Changing the bytes changes the tally key. Republishing identical bytes under the same publisher and counter can find the old tally. The [[../../Reviews/2026-12-12-poll-integration-check|/2 work]] binds a typed effect to a fixed ballot. Neither is a growing election. Preserve both. Use a distinct, advertised profile and counting contract; no silent upgrade, vote import or fallback to a magic filename. [[../../Reviews/2026-12-14-living-elections#Baseline|Source pins]].

## Proposal

### What a voter experiences

The **direct** version counts each eligible voter once. In the proposed **one-hop liquid** version I can also pick a person, not whomever that person trusts. Each eligible voter supplies at most one unit per election here. Votes, grants and changes are public. Reading, commenting, contributing a candidate or following a Lens never grants a vote.

| What I do | What happens now | What stays put |
|---|---|---|
| **Delegate** to Ada globally | In covered elections where I haven't made a more specific choice, follow Ada's own vote, including her later changes. | Existing direct votes and folder exceptions. |
| **Delegate here** to Bea | This exact folder uses Bea instead of Ada, including already open questions. | Other folders, even children. |
| **Vote** for Sunrise | My unit moves to Sunrise, even if Bea already voted. The same action works if she votes after me. | My delegate everywhere, including other questions here. |
| **Withdraw my vote** | Remove my direct choice. Show the consequence before sending: “Back to Bea → Night Garden”, “Waiting for Bea”, or “No delegate”. | My grants. A previously chosen delegate may have changed. |
| **Abstain** on this question | Nobody speaks for me here. This is an explicit ballot action, not a settings screen. | All other questions. **Resume** clears the abstention. |
| **Use global here** / **Don't delegate here** | Clearing a folder exception restores global; blocking the folder stops global. Show these as different actions. | Direct choices, abstentions and other folders. |
| **Remove global delegate** | Stop using that default immediately, including on existing elections. | Folder delegates and my own votes. |

A representative casts **one ordinary vote**, not a batch of signatures for other people. If I have followers myself, my direct vote also guides those who still follow me. Show that impact before changing or withdrawing it. No power to publish as me, sign for me, move assets, set my Lens, or appoint my next delegate.

**Resolution at one count block**, in order:

1. Start with one enrolled voting seat. Direct choice wins. Explicit abstention stops. Otherwise continue.
2. Read this seat's exact folder instruction. A block stops; a named delegate wins; only an absent or cleared instruction tries global. No global delegate means no representation.
3. Read **only the selected delegate's direct choice**. If they have not voted, withdrew, or abstained, that seat contributes nothing. It does not go to the global delegate or the delegate's delegate. A ↔ B with neither voting counts zero; A voting makes two if B follows A. Reject self grants as mistakes.
4. Unreadable evidence required by the answer means **unknown**. Don't infer silence, switch delegates, or count a cached vote. A direct vote doesn't require reading that voter's fallback to explain their own choice.

Example: Ada votes Blue, Bea votes Gold. You follow Ada globally. The count is **Blue 2, Gold 1**. Choose Bea here → **1, 2**. Vote Blue yourself → **2, 1**. Bea withdraws → **2, 0**. Withdraw yours → **1, 0**, waiting for Bea; Ada isn't your delegate here. Clear the folder exception → **2, 0**. Nobody ever gets two units for you.

**Scope is a promise.** “Global” means all eligible current and future *presentation polls in the community voting system you joined*, for this period. Show the system, admission authority, expiry and example folders when making the grant. Not every publisher on EFS, every chain or an unknown future use. A single user gesture could later apply to several named systems, with separate authorizations. Do not manufacture a universal identity for this.

A folder means the **source Realm and canonical shared Topic ID** inside that system, not a URL, file location, list membership or local nickname. `/ethereum/` and `/ethereum/art/` are separate. Following a link, mirroring an election, changing the Lens, moving the poll file or inheriting a parent's theme does not change where voters delegated. An inherited result remains the parent's election. Two communities can use different systems at the same Topic. Per-topic-subtree, per-property and transitive delegation can wait.

### What stays fixed

Think of a long-lived **question** with a growing list of **answers**, not a JSON ballot someone keeps editing.

| Object | Stable meaning | Can change without a new vote? |
|---|---|---|
| Voting system | One community's policy: who may open covered elections, eligible effects, counting chain and contract, public one-hop rule and eligibility policy. | Not its rules. A new system needs fresh consent. |
| Series | One question, purpose, place, possible effect, nomination rule, result rule and neutral fallback. | Holds successive periods. Not a tally. |
| Period | One eligibility population, adapter version, evidence basis and announced validity window across that system. | New period, new seats and grants. |
| Election | A series in one period. This is where votes live. | New candidates, changed votes, changed delegates. |
| Candidate | One exact typed result: e.g. a pinned theme or Wiki revision with its material dependencies. | A revised work is a new candidate, linked to its predecessor. |
| Adoption | A publisher follows an exact election or explicitly opts into a rule-bound series for one target. | Replacement authority is visible. Changing adoption never moves votes. Only series adoption allows a preauthorized handoff. |

**Change policy**

- **Add a theme:** publish a theme File, nominate its exact revision, admit it to this election. It starts at zero; the other choices retain their IDs, support and order-independent meaning. No election-wide re-signing.
- **Correct a page:** publish another revision of the same File. Readers can find it immediately. The old vote still shows the approved words. Offer “Compare revisions” and “Vote for the update”. A vote for a *maintainer's future edits* would be a different question with explicit ongoing authority.
- **Fix a typo:** add a clearly attributed erratum or translation alongside the inspectable original. Help text can change. Don't re-admit the identical result under a corrected caption. Replacing the binding caption for the same value, the question or a rule requires a new series. New content is a new value, eligible for nomination in the existing election.
- **Retire a choice:** allow a visible “withdrawn by creator” note, not erasure, reassignment or automatic fallback to a different candidate. Keep the original choice countable in this first profile. A reader can decline to render it; show why. No silent removal, disqualification power or vote transfer.
- **Single round:** at the announced end freeze the count. When the adoption expires, show **“Election ended” and the declared neutral display**. No automatic successor. A new series inside the same still-authorized period may get delegated support **only when delegates vote on it**. No direct support transfers. For continuity, opt into the separate series rules below.

**Who can get on the ballot?** Anyone can propose. For open labels, an eligible voter can add any valid bounded value without an editor. **Suggest** adds no support. **Vote for this new value** admits and casts in one action; voting again for an existing spelling uses its ID. A separately published suggestion need not be in the counted register yet. Offer a curated alternative for more complex works: name the curator and show proposed vs admitted separately. Don't let an arbitrary publisher activate global grants. Measure spam, clone splitting, minority access and newcomer latency.

Check the candidate's kind and commitment at admission. Reject a second listing of the same canonical result under a different caption. A different revision is not deduplicated by filename. Record authorship separately from nomination and admission. Pin referenced artwork as well as theme tokens in this profile; the preview's path-based backgrounds can change.

**Count admitted IDs; verify what you apply.** Check the exact source value before offering it for a vote and again before using the winner. A broken link on a losing entry doesn't veto the election. A leading candidate with a wrong source Type is **invalid**; missing evidence is **unverified**. Keep the count, show a neutral interface and explain the problem. Never promote the runner-up. A broken register or unauthenticated count, by contrast, makes the tally itself unknown. Never run a game, grant code access or fetch an arbitrary URL because a candidate won.

**Immediate plurality control, not the protected default:** one choice per seat, unique positive plurality leads. Show direct and represented counts separately. On a positive tie show the co-leaders and the declared neutral display; with zero choices counted show “No votes” and the neutral display. Unlike the preview's first-listed tie rule, list order cannot break a tie. Without a threshold **one vote could set the default**. Don't offer this as early succession. No cached last winner as authority.

### Who gets a vote

Keep four decisions separate: **eligible to join**, **which seat**, **who controls it**, **what it counts for**. An EFS author, a voting key, a proof of personhood and membership of a community are different facts. Reading EFS needs none of these credentials. A posting key is not automatically a voting key. See [[posting-keys-and-copied-authorship]].

A replaceable **eligibility adapter** checks evidence at enrollment. It must say what repeats it can detect, not just return yes/no. For the first profile a valid enrollment yields one fixed seat in a named period, controlled by one authorized account. Seat and controller are unique within that period. Prove control at entry. Verification never confers editorial authority. Both endpoints of a delegation must be enrolled in the same system and period. Ordinary voting needs no repeat identity proof.

| Possible source | Honest description of the seat | Must decide before use |
|---|---|---|
| Humanode Biomapper | Address mapped within **one generation**. | Pin log, network and generation. Never pool generations. |
| Human Passport (Gitcoin Passport) | A scored address, or a specific individual verification. Those are different products. | Score threshold is a risk filter, not a unique-person key. For a verification pin the exact credential, issuer, action and duplicate check. |
| ZKPassport | A document in a verifier's scope, not necessarily one human across documents. | Fix domain and scope across gateways, proof mode and freshness. Test multiple documents and renewals. |
| BrightID | App-scoped verification under a specific rule and node trust model. | Verify signed evidence, identifier, app and validity window. |
| Proof of Humanity | An active registry identity under defined dispute, recovery and expiry rules. | Use the registry identity, not a new seat per wallet or chain. Check the authoritative cross-chain view. |

[[../../Reviews/2026-12-14-living-elections#Eligibility adapters|Primary sources and adapter checklist]]. Only the Biomapper gate is part of the December voting experience; none of these new enrollment adapters is claimed built.

**One electorate needs one way to recognize repeats.** Ada can have a passport, a BrightID and a Biomapper address. Accepting any of the three with separate IDs can give Ada three votes. Start with one policy per electorate, no combining. Additional proofs may qualify the *same* seat. Where there is no shared duplicate check, keep counts separate; a community can compare two results without adding them. No global EFS person database.

**Time matters.** First try public, bounded periods with fixed membership semantics: new seats may join during a period on valid evidence; admitted seats last until its end. Pick a provider that can support this promise. Do not silently keep expired credentials under a “verified now” label. In the fixed-period Biomapper comparison, stop new admissions when the pinned generation ceases to be current; existing seats remain the explicitly labeled earlier cohort until the announced end. In the protected generation series below, rotation itself ends voting; only an effective answer can carry over. Don't roll the group forward one voter at a time. If continuous revocation or mid-period account recovery is required, this profile isn't sufficient. A recovered account must not claim a second seat. See the [[../../Reviews/2026-12-14-living-elections#Eligibility adapters|constraints on reusing a global delegation]].

### How the apps fit together

**A ballot answers “what did we choose?” A Lens answers “whose choice do I follow?”** The EFS graph preserves the distinct contributions either way. A vote cannot set a reader's Lens, and switching a Lens neither casts nor withdraws a vote. See [[community-publishers#Leave the majority's front page, keep the shared work|the reader exit check]].

1. **Publish and discover.** EFS holds the authored question, exact revisions, proposals, comments and references. A candidate can also be a small typed value retained directly by the voting contract. Polls are data at a Topic; the Governance View selects, loads and presents them. Candidates need not be Files. Show questions from other authors without activating them. Use known Types and bounded indexes first. See [[efs-foundations]].
2. **Count.** A separate voting module on one count chain authenticates membership, grants, active choices and the admitted candidate register. A ballot names an immutable candidate ID, not an offset into an editable list. A guest can reproduce a result from paged contract reads. No backend, keeper or all-voters transaction required. See [[../../Reviews/2026-12-14-living-elections#Counting without updating every poll|the counting algorithm and its limits]].
3. **Adopt.** A Lens chooses whose setting to read. An authorized selection for the exact property refers to an immutable election definition that declares the same effect. Check both directions. Follow [[../../Reviews/2026-12-12-voting-codex-reply#Builder first — part 3, questions 1–3|the paired-property rules]] for masks, literals and inheritance. A vote can select a **theme**, never `efs/view`, data sources, system settings, permission grants or the definition of its own electorate. An opinion poll has no effect. Expose who could stop using the result.
4. **Read together.** SDK returns the selected election, exact result or reason none applies, voter explanation, proof/coverage level and block references together. Keep “our tally”, “the setting this editor follows” and “what your app displays” distinct. Partial reads, wrong deployments and unsupported profiles can't become empty ballots or inherited settings. Another Lens may choose another front page without recounting the electorate.
5. **Preserve.** A copied poll can point back to the original count. Its bytes prove neither source acceptance nor an authoritative tally. A new chain counting independently is a new election. A saved report needs the manifest, candidate and publisher evidence, grants and ballot basis, eligibility policy, block references and verification method. A transcript is not a chain proof. Public histories expose relationships even if enrollment used zero knowledge.

**Example in a poll card**

> **Which theme should the gallery use?**
>
> Night Garden leads · 18 direct votes + 11 represented
>
> Your vote: Night Garden, through Bea · This folder only
>
> **Vote yourself** · **Abstain** · Why Bea?

**Why Bea?** “You chose Bea for this gallery. She voted for Night Garden. Ada is your global delegate, but she doesn't decide here. This is public. Your choice expires with this voting period.” Show the actual cutoff, identity rule, vote costs and who can change the adopted poll. No popularity-based preselection of a delegate.

Also let me vote **for the same choice directly**: my present answer won't change, but now it won't move with Bea. If I already voted, say “You chose Sunrise. Withdrawing would follow Bea again.” Explain pending, included and counted separately. On a reordering list keep the selected ID and keyboard focus stable. Don't interrupt a reading session or apply a new theme to a wallet confirmation.

### Let the community name a place

> **What should we call this community in English?**
>
> Humanode · HumaNode · Humannode · **Suggest a name**

If **HumaNode** leads, the folder heading and a community directory in another app can both say **HumaNode**. The link stays `/humanode/`. A visitor can ask **“Why this name?”** and see the winning words, count, voting rules and who chose to follow this poll. Neither app needs a moderator to copy text after each vote.

**What changes?** James's `/humanode/.displayName` is shorthand for the English label (`label:en`) on one Topic in one Realm. Folder, tag page and directory card can all refer to that same node. It isn't a hidden file, a new property called `.displayName`, a rename, a chain title or a label inherited by children. Another language has its own key. See [[owner-rulings#Properties are core in v2; a node's display name is a property (2026-12-10, night)|the property guarantee]].

**Who decides?** Anyone can propose. An editor the reader follows explicitly adopts the exact ballot for that property. The poll must name that same target. A different Lens may follow a different community at the very same place. Show **who can admit suggestions** and **who can replace or cancel the adoption** separately. If one editor can override the vote, say so. A community wanting stronger guarantees can follow a contract with narrow, published replacement rules instead. No poll owns a Topic.

**Two honest descriptions for apps.** “Our editor follows the vote” is the first demonstration. “The community controls this name” needs more: no unilateral editor override, a published route for admitting choices and replacing an expired election, and a reader that enforces those promises. Test it by asking whether a founder who loses can quietly put their own name back. Readers always retain the right to leave or choose another Lens.

**What happens to a suggestion?** A visitor submits “Humanode Commons”. Show the exact proposed text as plain text, with attribution. Offer an eligible visitor **Vote for “Humanode Commons”** without a separate registration. No “Other” bucket or subsequent editor substitution. Distinguish capitalization, flag look-alikes and keep the exact words visible. A label uses the deployment's typed text identity, not a hash of its campaign caption. The short text itself must be readable; a hash alone can't draw a name.

Show **top five**, **all values** in descending score, **recent**, **yours** and exact search. Include zeroes after active scores, and keep nominations not yet admitted distinct. Name ties even across a page boundary. Never move the selection on reordering. Bind every page to the same tally snapshot. Count changes move scores, not candidate IDs. See [[../../Reviews/2026-12-15-community-decisions#Two linked lists|how to rank without a full sort]].

| | Fixed ballot today (`efs-poll/2` in the SDK) | Proposed living election |
|---|---|---|
| Add a fourth option | Include it before publishing, or adopt a fresh edition and round. Start a new tally. | A new ID starts at zero. An explicit combined vote credits it in the same operation. Other votes stay put. |
| No votes / tied lead | First option by default / earliest tied option. Label the reason. | Show the canonical path with “No votes” / “Tie”. No winner. |
| Can't verify the result | Show the path and “Name unavailable”. | Same. Never switch to another editor or the runner-up. |

**What does “set” mean?** By default, resolve the elected value when reading the property. The chain stores the decision to follow the vote; an ordinary literal read alone does not show the winner. A separate contract can optionally publish a dated snapshot under its own identity for literal-only consumers. A stale snapshot must never masquerade as the live decision. Use the same pattern for other explicitly supported, typed choices, like a library's featured guide revision. It is not permission to write arbitrary keys.

**What does “any chain” mean?** Start with independent local elections on any compatible deployment. Then allow a reader to check a separate counting chain. Sharing one result across many Realms is a third feature: each destination must explicitly accept that source and map it to one local property. The existing fixed ballot names **one** Realm; copying it doesn't retarget it. See [[../../Reviews/2026-12-14-living-elections#Elected property checks|evidence and limits]].

### What can be voted on

**Reference widely; apply narrowly.** Pick an immutable value of an allowed Type, including an exact revision of a File, image, guide, theme or game map. A moving File ID means “follow later edits” and must be a different explicit question. A game may pin the effective map when the match opens. A community vote can direct a contract to add or release its own ordinary TAG. Nobody acquires the Topic or controls another author's statements. See [[community-publishers#Vote on a relationship|Yes, No and withdrawing a group endorsement]].

Pin an election's community, immutable policy, target Realm, subject kind and ID, property key or tag edge, allowed Type IDs and validation, count deployment, electorate, round and effect. Derive a candidate from that election and the exact typed result. Same bytes under different Types need not mean the same thing. Resolve an exact Type, not whatever a family accepts tomorrow. Keep nomination credit independent of authorship. For text, verify and retain bounded canonical bytes and their record ID. For a larger work, verify the exact reference and required dependencies; don't upload the image to the counter. A valid vote cannot make unavailable bytes available, grant code execution or prove the work safe.

**A voted Wiki is not a vote to follow an editor.** The editor may advance the working File to R2 while the community's protected choice stays R1. Bind the ballot to the exact typed effect, including the intended File, revision, destination, group, policy and expected position revision. Record who proposed, who qualified the change under that policy and what was actually applied. A later tally, a new link to the File, a rename or a withdrawn nomination cannot silently retarget a published selection. [[community-publishers#People publish their work. Groups publish their choices.|Adoption and authorship]] · [[../../Reviews/2026-12-29-community-adoption|proof sequence]]. No change to fixed /1 or /2 counting or display.

### When a decision takes effect

**Separate three things:** the current leader, which result has qualified, and what applies now. Announce the clock, opening, close or standing mode, participation floor, any winner-support requirement, hold, successor policy and hard end before voting. Use count-chain blocks or chain timestamp seconds, never device time. Ten blocks isn't a promise of ten minutes.

- **Standing:** each completed ballot change recomputes the unique qualified leader, including quorum. Time the leader, not each vote. Moving a vote between losers doesn't restart the clock. Tie, loss of quorum or a different leader cancels the pending interval. A → B → A starts a fresh A interval. Compute after the entire vote move, not between the debit and credit. With no hold, ordinary live changes can be immediate.
- **Scheduled:** voting and retractions close at the declared boundary. Freeze the final tally; a winning result meeting all conditions becomes usable after the stated post-close delay. No earlier handoff unless separately specified. A delay after close allows inspection, not further votes.
- **Series with protected handoff:** adopt exact rules and a unique successor path in advance. An eligible successor has its own independently verified voters, votes and grants. Preserve the question and allowed values, not anyone's support. Require a nonzero minimum voting window from actual opening plus a participation floor. After both pass, require any hold on the same qualified result. The first version counts distinct active direct seats, not registrations or abstentions. Use an absolute floor unless the eligible denominator was fixed and verifiable. A higher minimum winner support or margin can be required for contested questions.

**Example, not defaults.** Round A governs. At the start of generation B, A stops accepting changes under the new policy; its last effective answer is retained as a dated incumbent. B opens for newly verified voters. Even if 20 people vote immediately, a seven-day minimum and one-day hold block takeover until at least day eight. If the lead first qualifies on day ten, earliest takeover is day eleven. In the proposed handoff, anyone can submit the activation once ready. Recheck the conditions then. Once B takes over, A never comes back. If B never activates before generation C, A expires anyway. Show the neutral path or “No current decision”, not an unelected replacement. C must qualify independently. No one in A and B contributes twice to the same count.

For this first protected profile, while a successor is pending the explicitly retained A result may apply until its hard end. **After** B takes over, a tie, loss of qualification or another change awaiting its hold means no effective value until a leader qualifies again. Do not silently keep an incumbent forever. Show unknown, not neutral, when required evidence is missing. A frequently tied community should consider scheduled elections. [[../../Reviews/2026-12-15-community-decisions#Clocks and turnover|Boundary rules and liveness tests]].

### What creators and consumers need

**Set a value · Let the community decide · Follow an existing decision.** Before publishing, preview who can propose, vote, replace the policy and publish results; exact target, language or release; dates, generation and fallback; count and effect chains; payer and any extra transaction. For an existing vote verify that its target and rules match. A visitor opens **Why this answer?** to see the source, current and next rounds, participation, pending delay, personal vote or delegation and what a change would do.

**Before asking the wallet:** show what this ballot actually changes. “Community → Community” might mean “Guide revision 3 → Guide revision 7”. Distinguish the old and proposed choices in both the list and confirmation, with exact IDs inspectable. Identify the subject, key or relationship, value, poll publisher and whose adoption applies here. A vote changes support; it needn't change the winner, write a property or affect this reader at all. Say when a ballot is advisory or not adopted here. If the action or its claimed effect cannot be verified, keep that action inspect-only. Never guess from the caption or filename. [[../../Reviews/2026-12-15-community-decisions#Compatibility checks|Fixed-format evidence and examples]].

| Show the creator | What the label promises |
|---|---|
| Advisory | No adopted effect. |
| App-readable | An app can check one or two chains. Doesn't give a contract on another chain an answer. |
| Contract-readable on X | A supported, bounded same-chain resolver verifies the adoption and returns a typed result under an explicit policy. Test with an independent Solidity caller. |
| Verified remote result on X | Only where a named verifier enforces complete-result evidence, finality, ordering and freshness on X. Not supplied by two RPC calls. |
| Published snapshot | A named writer's dated statement. Show who can refresh it, cost and lag. |

**Same-chain first for contract use.** If there's no proven way to consume the requested effect, explain that before creation; never silently downgrade. A contract can branch on **effective Yes** only after checking the exact target and expected community rules, not the first row or client-supplied winner. See [[../../Reviews/2026-12-15-community-decisions#A contract asking a question|contract acceptance example]].

### First experiment

**First usable version:** one local community, open English label with ranked write-ins, direct votes, and a yes/no featured-release tag. Try a fixed member list, then a generation gate. Verify two apps and one contract. Test early handoff and timing in a separate controlled round. Existing fixed ballots provide comparison data only.

**Proposed fixture boundaries, not permanent policy:**

- An unsigned draft stays local. Anyone can separately publish a suggestion in a discussion. A nonvoter cannot grow the counted register. An eligible seat can admit a valid value at zero or admit and vote together, paying for that action. “All values” means all admitted choices, including zeroes. Keep community suggestions outside that count.
- Retain the bounded label bytes and recomputed typed record ID at the counter. Credit the submitting voter as nominator. No requirement for a second personal ledger publication. A computed ID is not proof of admission. If a stored EFS record is required for a snapshot, identify the actual publisher; never report the voter as the author of a record the counter published.
- Test both kinds of authority: the name editor can replace their adoption, disclosed to readers. For the release endorsement the two editors can adopt together **once**. Neither alone nor both together can cancel, retarget, mask, replace or upgrade around it during the fixed term. After expiry they can adopt a fresh round, with no carryover. A reader can always unfollow either publisher.

### Delegation experiment

**One community, two places, two decisions here and one there.** On a local chain, try a theme and a Wiki choice at `/ethereum/art/` and a featured game at `/ethereum/arcade/`. Use a test electorate, then a second deliberately different test adapter. No live votes. Aim for one voting action with no separate undelegation or required server. Never promise a particular wallet prompt count.

- **Contracts:** show eligibility and one active instruction per seat per scope. Prove that changing a delegate doesn't write into every election. Keep the current fixed counter as the comparison. No changes to Core to recognize a vote.
- **SDK:** explain a personal result by point reads. Reproduce a complete tally independently from pinned pages. Compare against a simple one-seat-at-a-time count after each change.
- **Client:** show a no-wallet guest the leader, fallback and exact version. Make the owner of each editorial decision visible. Show changes of mind, the losing page, the newest proposal and the difference between an unvoted and an unreadable poll.
- **Decision gate:** measure whether this works for real communities on normal RPCs. A paged read is **not** the bounded Solidity winner read required for contract-dependent properties. Keep delegated decisions app-only unless the [[../../Reviews/2026-12-14-living-elections#What to measure next|separate feasibility test]] passes. Don't build a universal voting engine before this experiment.

### Where this could go

- **A library with several front doors.** Two communities share the same guides and nominate the same revisions. Each chooses its own introduction. Compare their choices without copying the library.
- **A curator you can disagree with.** Follow a game critic for the Arcade, pick this week's featured game yourself, inspect their reasons. Later test a rotating shelf or approval voting as a separate rule, not an invisible reranking of votes.
- **A living standards reading list.** A new spec revision can challenge the incumbent. Builders can pin the old version forever. Popularity is not protocol adoption.

## Open questions

- [ ] Should the exact-folder rule eventually include descendants **by explicit opt-in**? Try the parent theme and a separately governed child first.
- [ ] Which open-admission limits preserve discovery without letting churn dominate storage? Compare short labels and moderated complex revisions.
- [ ] How long should a grant last? Test a common renewal date, dormant followers, a provider reset and a representative who stops voting. No silent renewal.
- [ ] Is a neutral display on ties preferable to a stored incumbent? Measure how often a close race would change the home page.
- [ ] Is the paged result fast enough? If not, compare a smaller electorate, delayed verifiable checkpoints and a different counting profile. Don't make the indexer the electorate.

## Pre-promotion checklist

Fill before requesting promotion. The human scans this rather than re-reading the whole design.

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [ ] At least one round of `#status/review` with another agent or human comment

## Implementation notes

No implementation PRs. Keep the user rules and current choices here. Append dated evidence and benchmarks in Reviews; link new evidence here, record which assumption it changes, and preserve old poll semantics by profile. Never infer owner approval from an experiment.

### Delivery checks

Track work and link fixes in the owning repository: [publisher writes](https://github.com/efs-project/contracts-v2/issues/25), [ranked election](https://github.com/efs-project/contracts-v2/issues/26), [SDK decisions](https://github.com/efs-project/sdk-v2/issues/66), [vote confirmation](https://github.com/efs-project/client-v2/issues/120) and [write-in UX](https://github.com/efs-project/client-v2/issues/122). Check existing issues and PRs before opening another. Keep rationale, design acceptance cases and experimental evidence here. Prove two apps can share an elected property first; don't make a name wait for delegation or cross-chain settlement.

- [x] **SDK format:** round-trip the three spellings and a fourth suggestion; check exact targets. [[../../Reviews/2026-12-14-living-elections#Elected property checks|Offline only, Dec 15]].
- [ ] **Before generic paid voting:** change and retract a vote between identically captioned revisions. Verify distinct values on selection and confirmation, and disagreeing publisher/adopter, missing evidence and no-adoption cases. Preserve fixed /1 and /2 behavior; require an explicit SDK profile for new decision rules.
- [ ] **First usable slice:** vote for a fourth spelling in one action, see all choices ranked and change the lead. A fresh guest and a second app using the same Lens and block agree, with no admin write. Verify a higher-priority literal, a mask, a different language, editor withdrawal and a failed count. Path and Topic ID never change.
- [ ] **Contracts:** independently reproduce the same authorized label in a bounded same-chain read. Reject wrong targets and a ballot whose text contradicts its commitment. Measure cost. Repeat in a second Realm; neither installation governs the other. See the [[../../Reviews/2026-12-14-living-elections#Offline result|parity rule]].
- [ ] **Tags and timing:** test a real candidate release, a different revision, tie, hold, expiry, too-early takeover and a skipped generation. See [[community-publishers#Implementation notes|shared template checks]].
- [ ] **Delegation:** show direct override and return to delegation. Compare incremental results against a complete guest count using the [[#Delegation experiment|two-folder experiment]] and a second eligibility adapter.
- [ ] **Token/NFT experiment:** compare linear weight, equal voter credits and quadratic allocation under splits, transfers and direct overrides. [[../../Reviews/2026-12-15-community-decisions#Voting modules|Research only]].
- [ ] **Separate counting chain:** test independent snapshots, missing evidence and replaced adoption. Track remote contract verification and published snapshots separately, only if a consumer needs them.

### Evidence

- **2026-12-14:** First review draft. [[../../Reviews/2026-12-14-living-elections|Research, tradeoffs and counter checks]].
- **2026-12-15:** Added the elected Topic label and [[../../Reviews/2026-12-14-living-elections#Elected property checks|SDK check]]. No change to existing votes.
- **2026-12-15, follow-up:** [[../../Reviews/2026-12-15-community-decisions|Open choices, tag decisions, group authority, quorum and timing]] supersede the fixed-first delivery order, not the original test results.

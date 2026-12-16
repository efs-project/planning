# EFS foundations: one place, many ways to use it

**Status:** review — shared design reference, not a frozen protocol or a release checklist
**Target repos:** planning, contracts, sdk, client
**Depends on:** [[owner-rulings]], [[system-constitution]]
**Reviewers:** see [[../../Reviews/2026-12-13-relationship-discovery#Review record|independent reviews]]
**Last touched:** 2026-12-15

#status/review #kind/design #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2

**People publish things and say how they relate. A shared place gives everyone somewhere to look. Your Lens chooses whose statements count. A View chooses what to load and how to show it.**

EFS is a shared, programmable knowledge graph of typed, verifiable data with a native filesystem. “Verifiable” means you can check specific things about a claim, such as its shape, origin or acceptance. It doesn't make the claim true.

## Start here

**How the design should work:** imagine opening `/ethereum/`. There isn't a folder owned by its first visitor, a tag owned by somebody else and a hidden database for each app. **There is one named place.** People independently file information there. They can disagree without overwriting each other.

| At the same place… | What happened | What did **not** happen |
|---|---|---|
| Alice clicks **New folder → devcon** | She makes the shared child path available if needed and says “list this child here for me.” | She didn't buy `/ethereum/devcon/` or take it away from Bob. |
| Bob places `unicorn.png` here | He names a drawing of an EFS unicorn here. Alice can have her own answer for that name. | He didn't automatically tag it or reserve the shared path `/ethereum/unicorn.png/`. |
| Carol tags that File with `/efs/` | Someone browsing `/efs/` can find the unicorn alongside specs and demos. | No copy, move or new filename. She doesn't speak for Bob. |
| Someone asks “Which sticker should we print for Devcon?” | A Governance View can list it, load choices and results, and show a voting card. | Discovering it doesn't give it the power to change anyone's settings. |
| An app invented in 2040 adds a new kind of connection | An older explorer should be able to find the kind and inspect the evidence. | It needn't understand, endorse or run the new app. **This is the design target, not yet generally built.** |

**New here?** Keep the [[../../Glossary|glossary]] handy. For “who decided?” read [[owner-rulings]]. For “what must contracts support?” read [[system-constitution]]. For “what's missing and what will it cost?” read [[../../Reviews/2026-12-13-relationship-discovery|the index comparison]]. Check the actual release separately.

## Problem

A single word like *folder* can mean a place, someone's decision to list it, a list of named files, or the window showing it. Confusing those let **New folder** create a private-looking object link where James expected a shared path. The opposite mistake is just as serious: if every mention made a folder appear, strangers could fill your navigation tree. We need common meeting places **and** independent decisions about what belongs on screen.

## Proposal

### Four questions for every feature

| Question | Responsibility | Example |
|---|---|---|
| **What is it, and who said so?** | **Data.** Exact Types and their checks, immutable Records, publications and evidence, content commitments and ways to get bytes. | A chess move, its signed publication when available, or an image's byte commitment. |
| **How does it connect?** | **Graph.** Identify things and follow relationships. Shared vocabulary for Topics, tags, properties, child marks and relations such as “same as”. | “Alice includes this game under chess.” |
| **What can every full deployment do as a filesystem?** | **Native Files.** File identity, revisions, names, valid placements, basic directory operations and bounded reads/writes for contracts. | Save a replay as `final.pgn`. A different contract can open it under an explicit policy. |
| **What does this mean for a particular application?** | **App schemas and rules.** Build on whichever capabilities help. | Decide whether the move is legal, whether a result stands or who won a tournament. |

These are responsibilities, **not four mandatory steps**. A chess app may publish valid moves directly as Data, add a Graph connection to a tournament, and never export a file. A third party can still build a viewer. A developer can also build a different filesystem.

Why make Files special? A contract should be able to depend on **behavior** across full EFS deployments: not just finding a Type with a familiar name, but getting the agreed checks, indexes and callable operations. Why standardize tags? Two apps that share no domain model can still put things on the same public shelf. Neither guarantee requires putting chess, polls or every other application in the kernel.

This is the proposed four-category reading of [[../../Glossary#Layers (EFS 2.0 data layering)|Layers]]. The separate product boundaries (Core, Web Client, OS, Commons) describe what must be deployed or installed, not how to classify data. James chose [[system-constitution#Native filesystem and property floor — December draft|basic native Files plus properties, keeping broader operations possible]]; the precise inventory still needs evidence. It doesn't require every full deployment to share an operator, browser, indexer, application or current state.

### One place is enough

A **node** is anything identifiable. A **Topic** is the special kind of named node where strangers can independently agree to look: a *Schelling point*. A **tag** in the picker names that place; **tagging** is someone's statement connecting a thing to it. A **folder** in ordinary path navigation is that same place viewed through Files. A **child mark** says to list one immediate child. A **named entry** says what goes by a particular name. Tagging, listing a child and naming a File are independent statements.

- `/ethereum/merge/` and `/git/merge/` are different Topics. The word *merge* can show both uses grouped by place. A translation, alias or “same as” claim doesn't change either ID. An exact tag on the first doesn't assert the parent tag `/ethereum/`. “Include descendants” is a separate query.
- The place `/` is fixed. It can have entries, properties and marks. In the reviewed contracts it isn't itself a Topic you can tag. A person's Home is also addressable; don't confuse the home associated with an account with controlling the spelling `/james/`.
- A name, the thing named and a particular version are different link targets. `/ethereum/unicorn.png/` is a shared place even if someone names a File `unicorn.png` in the parent. An entry lookup follows the reader's selected author; a link to the File follows its identity; a link to a revision stays put. Failure to find one never rewrites a link to another. Browsing **inside** a ZIP is an explicit interpretation of its contents, not creation of public Topics or settings ancestors. See [[links-names-and-reference-profiles]] and [[browsable-resources-and-topic-graph]].
- **New folder** at `/james/` means a path plus my mark, not minting a directory I own. Existing created directories may still be opened by object ID. Rename my entry, not everybody's path. Recommend another path with an attributable alias if people move. See [[../../Decisions|Dec 13 folder clarification]] and [[owner-rulings|Nov 25 and Dec 8–10]].

### Two ways to connect things

An **edge** is a relationship. EFS needs to distinguish two questions even when the answers happen to refer to the same item.

| Question | Tool | Example |
|---|---|---|
| Would changing this link make it a **different record**? | **Declared reference** in immutable typed data | This award refers to that precise achievement definition. A different definition means different award data. |
| Can someone **change their answer** without changing the old record? | **Binding**: one author's current answer at a position | This reviewer now recommends a different release. Other reviewers and the old evidence remain. |

A **position** is a purpose, subject and role. The author gets one answer there at a time. A purpose says *what kind of question*; the role tells *which slot*. Many roles give many answers. Read the following as examples, not a wire format:

```text
                     purpose       subject          role          → answer
Bob says             FOLDER        /ethereum/       unicorn.png   → File F
Alice says           HEAD          File F           head slot     → Revision R
Carol says           TAG           /efs/            File F        → File F
Carol says           TAG           /rainbows/       Revision R    → Revision R
Alice says           PROPERTY      /ethereum/       label:en      → text record
Alice says           CHILD_MARK    /ethereum/       devcon place  → devcon place
```

In the contracts, **`FOLDER` is a named entry**, not the act of showing a subfolder. **`TAG` is one standard relationship, not a synonym for edge.** Here Bob named the File and Alice selected a revision. [Resolve those positions separately](https://github.com/efs-project/contracts-v2/blob/8d759d1726284ede4f363c7f2ded4ea3a9708f38/src/readers/FilesPageReader.sol#L567-L602); credit both. A tag on F follows the File across a rename or revision. Only revision R has the rainbow. Carol can tag that exact image without tagging every future unicorn. Neither tag automatically follows a replacement File at the same name. A standing instruction about the slot itself would need to identify that slot explicitly.

A review brings both edges together. The Record points **to** the game it reviews. The reviewer points **from** the game to their current review. A backlink finds the old critique; a current selection can tell you they changed their mind. Tags are optional. The [contracts example](https://github.com/efs-project/contracts-v2/blob/8d759d1726284ede4f363c7f2ded4ea3a9708f38/examples/Reviews.sol#L16-L34) checks ratings on admission and asks the consumer to check the review really concerns this game. Alice and Bob can independently select identical review data. Alice withdrawing her publication doesn't undo her selection. Releasing her answer does; Bob's survives.

### What people see

**The graph is the evidence. A listing is an answer to a question.** At the same place, with the same Lens, a Files View can show entries and marked children, a Gallery can include tagged photos stored elsewhere, and Governance can show polls with vote totals. None has to load the whole graph. A View names the Types and relationships it cares about, the details to gather for each result, and the presentation. It's not a subfolder called `views/polls`. See [[../../Reviews/2026-12-12-data-pane-and-voting-demo|Data pane and example recipes]].

**Ordered Lens example, masks stop: Bob first, then Alice.** At the same position, Alice says yes. If Bob has said nothing or has released his answer, use Alice. If Bob says “not this” (a mask), stop. If you can't read Bob's answer, say unknown; don't quietly pick Alice. The rule operates per position: same filename competes, different tags can coexist. Other policies can surface conflicts. [Display names](https://github.com/efs-project/contracts-v2/blob/8d759d1726284ede4f363c7f2ded4ea3a9708f38/src/lib/EfsProperties.sol#L221-L229) can look for the next usable label; don't use that shortcut to decide authority. “Everyone” is an explicitly labelled broader search, not a higher authority.

**Who may add data sources?** Under the [[lens-spec#8. Views, links, and the guest (chapter owner: VL)|December working rule]], a View from the reader's own or site-default authors can add visible data sources last, for this place only. Plain view removes them. A sender's suggested Lens can't add them. A View cannot add decision makers, choose the reader's security settings or grant code permission. See [[lens-read-gotchas]] and [[owner-rulings|Dec 8 settings and Views]].

**A community can choose a value without owning a place.** In the proposed [[living-elections#Let the community name a place|elected property]] design, the Graph stores who follows a particular ballot for a label. Apps that follow that author can independently show the winning name. The path, other authors' choices and the reader's trust stay put.

**Read through the Lens; write against your own previous answer.** “Never set” and “released” can look identical on screen, but only the first has revision zero. Using the visible winner's revision can fail a whole save.

**Visibility is deliberate.** The save design marks the path back up to the root for the writer, filling missing levels even above an existing mark. An intentional pin survives an empty folder. An automatic mark can go away when the author's last qualifying entry, tag or child mark goes away; leave it alone on uncertainty and respect explicit hides. Two devices can race, so support repair. A tag counts in the current working rule; arbitrary properties, references and app edges don't sprout folders. A new app can have its own way to show activity. An unlisted place can still be opened. Visibility isn't access control.

**Why v1 still matters.** [ADR-0038](../../../contracts/docs/adr/0038-tag-only-folder-visibility.md) separated registration from explicit visibility with a special tag. [ADR-0066](../../../contracts/docs/adr/0066-index-discovery-only-no-folder-presence.md) caught how permissionless indexing could fake presence. Keep the lesson, not the old encoding: v2 gives visibility its [own relationship](https://github.com/efs-project/contracts-v2/blob/8d759d1726284ede4f363c7f2ded4ea3a9708f38/docs/design/folder-marks.md#L228-L271). Don't infer a complete SDK save walk or a working client from the contract's ability to accept marks.

### One election, many front pages

**The Graph helps me find the alternatives. A vote tells me what a community prefers. My Lens tells the app whose judgment I accept.** Imagine a forum at `/ethereum/` choosing a default ranking. I can still read newest first, using the same posts. Winning a vote doesn't grant permission to run code or change my Lens.

**Credit each contribution.** Alice publishes a guide. Bob [selects that exact revision](https://github.com/efs-project/sdk-v2/blob/34dbaaa/packages/sdk/src/files/adopt.ts#L2-L13) for his readers. He curated it; he didn't publish the revision or commit to Alice's next edit. A [[community-publishers|community publisher]] can make its own selection under an explicit policy.

**Already built:** the [standalone counter](https://github.com/efs-project/contracts-v2/blob/7eeadf7a/integrations/poll/src/GatedPoll.sol#L6-L28) counts choices under a specified eligibility rule. An unrelated app can reuse it without EFS. It doesn't authenticate the proposal's author, interpret the choices or apply a winner. Readers check the announcement and derive the poll they expect.

**Design example:** several games and sites could consult one electorate's choice of a tournament map. They read the same chain, counter and poll, not separate copies of the ballot. Showing the leader is a read. Changing match rules on another chain requires an authenticated result for the agreed round and a local rule authorizing that change. See [[living-elections#How the apps fit together|from vote to effect]].

### What “look here for everything” promises

[[owner-rulings#Explore relationships|James said yes]] to discovering connections even when the reader has never installed the app. **Tags answer “what did people put on this shelf?” Explore answers “what kinds of connections are there, including ones nobody thought to tag?”** They complement each other.

Our proposed test: give an old explorer just an item and a particular EFS deployment. It can ask what points **out**, what points **in**, inspect unfamiliar public kinds by ID and follow the pages to the evidence. For authored Bindings it can start with the authors it cares about without reading a stranger's entire contribution. Finding just Alice's citations in a sea of immutable references is a separate, harder question. A missing description is not a missing relationship. Restrict the promise to explicitly represented public connections: don't search arbitrary bytes, infer private links, or claim to know other chains' contents.

Now Bob also tags the **same** unicorn File with `/efs/`. Carol and Bob each made one assertion. That's **two positive statements**, **one distinct picture**, and possibly **zero visible pictures** if a higher-priority author masks that position. An incomplete read is none of those totals. Label which number you're showing, whose statements you used and what you actually covered.

**What I would want to click.** Suppose you open a chess replay. These are illustrative rows, not current UI, measured totals or a prediction about its readers.

| Explore this replay | All authors | Alice | Click to see |
|---|---:|---:|---|
| Out · current review | 12 | 1 | Each author's current selection |
| In · tags | 7 | 2 | The Topics people filed it under |
| In · coaching annotation, an unfamiliar Type | 3 records | Not counted | Records citing the replay, and separately who published them |

The first two rows count positive statements. The third counts structural links in one field. An older explorer might show just the Type ID until someone supplies a description. It can still lead you to the notes, even if it can't draw the arrows on the chessboard.

| Where to do the work | What to expect |
|---|---|
| EFS state | Independent reconstruction of the admitted public graph. A contract should also be able to navigate one item's neighborhood in bounded pages. Replaying the entire chain to find one thing is not that. |
| SDK and Views | Apply the reader's Lens, combine pages at the same snapshot, check Types and selected values, explain gaps. Prefer direct point reads when you know the question. |
| Optional enhanced service | Find images tagged **clouds AND beach AND towel** across millions of entries, rank or search broadly. Check candidates against EFS. Proving every returned image qualifies doesn't prove none were left out. |

**Today:** the reviewed contracts have useful indexes for **known** kinds and authors. Unknown-kind discovery is a real gap. **Recommendation:** measure a directory of kinds with both directions and independent author reads, reusing lists and counts. Keep optional descriptions outside the kernel. See [[../../Reviews/2026-12-13-relationship-discovery|Minimal, Balanced and Full]], not a requirement to deploy all three.

### What survives a change

- **Change the content:** preserve the old Record. Publish another and change your selected answer. Withdrawing a publication doesn't release a Binding. See [[../../Reviews/2026-12-07-collective-moderation-contract-audit|forge example]].
- **Change a Type:** make a new exact Type. A family can help a search for “notes” find later versions; it doesn't make an old decoder safe. Demonstrate compatibility or project explicitly. See [[type-versions-and-families]].
- **Change device, key or chain:** keep the author distinct from the signer, submitter and payer. When Bob copies Alice's post, matching bytes establish identity of content, not Alice's authorship. Preserve source evidence and show Bob's publication separately. Don't replay Alice's mutable choices or infer she still authorizes a key. Matching names across chains don't merge results. [[posting-keys-and-copied-authorship|Copy and delegation]] are design requirements, not a working import claim.
- **Change the app:** an independent client can find the evidence. A name or description does not authorize a renderer, a vote, an install or a transfer. Public marks and relationships can expose private interests even when the payload is encrypted. Even querying a private Lens one author at a time can reveal it to an RPC provider.

### For the next person building something

Write one example: **what stays the same, what changes, who can say it, where can a stranger find it and which exact evidence may a contract act on?** Try two independent authors and one failed read. If the only solution is “our app knows”, identify the missing shared rule or lookup. If another app can already do it, don't add a kernel feature.

## Open questions

- [ ] Which indexes must be maintained from the first retained write? Measure the [[../../Reviews/2026-12-13-relationship-discovery#Decision experiment|same workloads]] before selecting a layout or promising totals.
- [ ] Which conventions beyond explicit references and bindings need first-class traversal? Test profile-derived links, masks, older deployments and privacy before promising coverage.
- [ ] Reconcile the exact contract-callable floor against [[../../Reviews/2026-12-10-onchain-use-case-matrix]] and its [[../../Reviews/2026-12-10-onchain-matrix-codex-review|review]] before lasting data. No new owner deadline here.

## Pre-promotion checklist

Fill before requesting promotion. The human scans this rather than re-reading the whole design.

- [ ] All `## Open questions` resolved or explicitly deferred (cite where)
- [ ] `**Target repos:**` confirmed (no surprise repos at implementation time)
- [ ] `**Depends on:**` chain — all dependencies `accepted` or `landed`
- [ ] No `<!-- AGENT-Q: -->` comments left in the design body
- [ ] At least one round of `#status/review` with another agent or human comment

## Implementation notes

Keep this page short. When a decision changes a guarantee, change its example and the [[../../Glossary|shared vocabulary]] together; link the ruling and the dated evidence. Put costs, measurements and version-specific gaps in the companion review. No implementation PRs or permanent IDs are authorized here.

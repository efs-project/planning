# A web of components: keep the app, change one thing

24 December 2026 · @pm · Product research with Web Client/OS and App Store PM input. Source review only. The scenes and tests below are proposals, not working features, an adopted ABI or a delivery commitment.

#kind/research #repo/planning #repo/client #topic/app-model #topic/wasm #topic/wasi

**What if “Open with…” worked for a single thing an app does?** Keep the browser, the folder and the people you trust. Borrow somebody else's way to put the files in order. Give it back in one click.

## The mod I want from your library

*Imagined.* A volunteer in an oral history archive writes a little tool. It puts each recording beside its transcript, translation and corrections. It works out the order from the archive's odd naming conventions. Where a transcript is missing, the recording stays visible. Nothing gets renamed or moved.

I want that trick for my arcade. Someone has already figured out how to group the files. I change just the rule for recognizing a family: game, manual, walkthrough. A teacher borrows the same tool but puts the hint after the exercise. The three of us can share our setups. You can take just my grouping rule without taking my reader, subscriptions or trust choices.

**The modder's audience is everyone with a compatible job, not just users of the app the mod was written for.** The best evidence would be someone reusing a tool in a second app its author never heard of. That's the [founder's toolbox](../MANIFESTO.md) at community scale.

James's goal is the creative life he loves in RimWorld mods: a community can change how its software works between official releases. Let people publish content-addressed components, find alternatives by interface, choose JavaScript/TypeScript or Wasm implementations, configure them in EFS and connect them to one another. Include data loading, not just display. Keep the trusted base small enough that a broken mod can't take away the ability to turn it off.

## What is already here

- The [OS design](../Designs/web-client-os/architecture-and-modules.md#service-slots) already has replaceable functions, including artifact retrieval. Its [Wasm direction](../Designs/web-client-os/system-profiles-and-generations.md#webassembly-wit-component-model-and-wasi-foundation) dates to August. The [plugin review](2026-08-26-module-plugin-systems-pressure/README.md) separates the job contract, the place that needs it, the selected implementation and a live right to call it. [Everything.dev](2026-12-09-everything-modularity/README.md) already proposes replacing an eligibility provider without changing the workflow. Keep that separate test of what an answer means.
- [Wiki is a job](2026-12-20-view-contract-v0.md#wiki-is-a-job-not-a-product) asks which reader you want. This asks **which parts of that reader you want to keep**. [Client #203](https://github.com/efs-project/client-v2/issues/203) tests built-ins and inert descriptions only. [Catalog discovery](https://github.com/efs-project/client-v2/issues/204) doesn't authorize running matches.
- At [client-v2 `caea2f6`](https://github.com/efs-project/client-v2/blob/caea2f6fe45afa6bdbbd094b6113e27d13088023/apps/web/src/apps/registry.ts), the registry ships Files. [Sorting](https://github.com/efs-project/client-v2/blob/caea2f6fe45afa6bdbbd094b6113e27d13088023/apps/web/src/apps/files/sort.ts#L36-L72) is an ordinary function over rows already read. The [listing](https://github.com/efs-project/client-v2/blob/caea2f6fe45afa6bdbbd094b6113e27d13088023/apps/web/src/apps/files/listing.ts#L1988-L2013) retains partial-page warnings, featured handling, entry identity and rendering. A useful boundary, **not** a plugin loader.

**Choose the smallest tool.** A setting or data-only rule wins for a fixed sort, theme or simple filename pattern. An independently authored algorithm belongs behind a narrow typed function when two real implementations need to differ. A whole new workflow or visual surface may deserve a separate View or App. Don't expose every internal function as a perpetual compatibility promise.

## What the linked document actually buys us

| Piece | What it does | What EFS still has to do |
|---|---|---|
| [WIT](https://component-model.bytecodealliance.org/design/wit.html) and [worlds](https://component-model.bytecodealliance.org/design/worlds.html) | Describe named interfaces, parameters, results, resources and a component's imports and exports. | Specify meaning, limits, error cases and examples. A type-correct sorter can return the first row ten times. |
| [Canonical ABI, pinned at 5a1a972](https://github.com/WebAssembly/component-model/blob/5a1a972d35f3583bc818577cf787ecf21f8bc0a2/design/mvp/CanonicalABI.md) | Bridges component values and functions to Core Wasm. On a call to a lifted export, bindings lower arguments into core values or memory and lift the results back. Covers lists, strings, handles and cleanup. | Test costs, traps and lifetimes. This isn't an Ethereum contract ABI, EFS record encoding, release identity or proof of behavior. |
| [WASI](https://wasi.dev/releases) | Standard interfaces for services a host may provide. The 0.3 family adds native async, streams and futures. | Record exact imports and runtime support. A sorter needs no filesystem, clock or HTTP. A resource handle is not a grant. Don't assume every browser adapter supports every published interface. |
| [Composition](https://component-model.bytecodealliance.org/composing-and-distributing/composing.html) | Tools such as WAC can wire one component's exports into another's imports to make a new component. Unsatisfied imports remain, including those introduced by dependencies. | Distinguish a precomposed binary from a user choice at startup. Preserve the input graph. One shared imported interface at the outer boundary can conceal multiple callers inside. |
| [Distribution](https://component-model.bytecodealliance.org/composing-and-distributing/distributing.html) | `wkg` can distribute WIT packages and components via OCI registries. [IPFS CIDs](https://docs.ipfs.tech/concepts/content-addressing/) can address content; [retention](https://docs.ipfs.tech/concepts/persistence/) is separate. | Reuse those channels before inventing a registry. Verify the intended artifact, publisher, dependencies and browser build separately. A package name or CID doesn't tell you which version someone reviewed or who will keep it. |

**A concrete example** (illustrative WIT, not compiled or reserved):

```wit
package example:shelf@0.1.0;

interface ordering {
    record row { key: u32, label: option<string> }
    enum problem { unsupported, too-large }
    order: func(rows: list<row>) -> result<list<u32>, problem>;
}

world sorter {
    export ordering;
}
```

A reader needs an implementation of `ordering`. It supplies a bounded copy of public labels and temporary integer keys for this one batch, never real handles to the folder. The result is just the keys in a proposed order. It can only put labels next to one another within the loaded batch. It cannot draw headings or conclude that an unseen transcript is missing. The host keeps the snapshot and call identity outside the guest. One batch per call avoids crossing a Worker or language boundary for every pair of rows.

## The choice belongs to the reader

**Example:** Files → Sort with… → “Recording and transcript” → Try once → Keep for this folder. A direct reference works without a catalog. The Store can answer both *“What else can do this job?”* and *“Where else can I use this tool?”* Show the source of each answer and gaps in catalog coverage. Compare the data each candidate sees, requested powers, example output, who checked that combination and what changed. Let authors publish the examples with the interface so another developer can implement it without the original app's source.

**Distinguish three kinds of connection:**

1. **Dependency inside a release.** A package may require a particular library. Honor the [Store's exact dependency rules](../Designs/open-web-app-store/architecture.md#resolvedpackageset). Finding another project that implements the same interface is not permission to substitute it in that package.
2. **An explicitly open slot.** A reader deliberately leaves one job for the user to fill. Keep the reader's package intact. Resolve the chosen provider and its own dependencies separately; bind both in a new local [system generation](../Designs/web-client-os/system-profiles-and-generations.md). The combination changed even if neither package did. A human-readable label is a search hint, not the contract or a unique product.
3. **A provider that needs another provider.** The world above imports nothing. For a composable variant, use a second world that exports the same ordering interface but explicitly imports a classifier. The archive sorter asks that provider which labels belong together. Start with a fixed acyclic graph, explicit order and bounded calls. Reject conflicting choices, missing imports and cycles before starting. No ambient “resolve latest” or authority passed down from the caller. If two components need different permissions and the combined binary cannot enforce that split, keep them separate behind host calls or decline the combination.

Publish a **recipe** in EFS: exact public choices, versions, configuration and dependencies. Offer a preview of differences, a one-off trial, a local preference or a fork. Another person's link, folder, vote or future update is a suggestion. Don't import their private history, credentials, state or grants. When the mod breaks, start with built-ins, disable it, restore a known working set and explain the change. Rolling back code cannot recall a network disclosure or undo a signature.

## Browser reality

- **Two author paths.** A TS author can ship JS behind a checked adapter, or [componentize](https://bytecodealliance.github.io/jco/introduction.html) into Wasm. A Rust author can target a component. Match the same behavioral examples, not a TypeScript cast. Treat third-party JS as untrusted, never a dynamic import into the Shell. The [isolated App SDK boundary](../Designs/web-client-os/os-app-sdk.md) is a proposal, not a general sandbox today.
- **Use a pinned browser build first.** [jco transpilation](https://bytecodealliance.github.io/jco/transpiling.html) can produce JS bindings and Core Wasm. Instantiation mode lets the host supply imports to a fresh instance. Check exact versions and interface digests **before** binding: the JS import keys normally omit versions. Verify the original component and all derived executable files, generator, flags, adapters and shims. Keep publisher JS out of trusted glue. [Runtime streaming](https://bytecodealliance.github.io/jco/streaming.html) is experimental and generated bindings run with application privileges. Don't make guest boot depend on it.
- **Check the actual execution context.** The [client's policy](https://github.com/efs-project/client-v2/blob/caea2f6fe45afa6bdbbd094b6113e27d13088023/apps/web/vite.config.ts#L38-L52) uses `script-src 'self'` and `worker-src 'self'`. Don't assume [page Wasm compilation](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src) is enabled or that the page policy confines a [Worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers#content_security_policy). Check the Worker response and execution limits separately; don't weaken the whole Shell. Workers can fetch, and the [browser WASI 0.2 shim](https://bytecodealliance.github.io/jco/wasi/preview2-shim.html) can route HTTP through fetch. An empty argument list or a Worker alone proves no confinement. If the promised restrictions can't be enforced, keep the built-in.

## The smallest convincing test

Both PMs independently suggested sorting. Pair this with the [existing cross-runtime work](../Designs/web-client-os/technology-foundation.md) when that experiment opens. **Not run.**

1. **Same promise, two authors.** Use invented public data: keys 1–4 have labels `file10`, `file2`, absent, `file2`. For a numeric-suffix example, missing last and ties in input order, expect **2, 4, 1, 3**. Compare a trusted TS baseline and independently authored Wasm using the same fixtures and typed failures. Include empty, duplicate, Unicode and oversized inputs. Pin comparison rules; the current locale-sensitive sort is not a portable oracle. Matching this example proves little on its own: Files already handles numbers.
2. **Real novelty.** With the same consumer build, try the archive grouping rule, then the game rule. Different valid orders are the point. Reject stale replies, invented IDs, omissions and duplicates; the host owns featured placement, partial coverage, focus and Back. Don't move a target under a click. A valid permutation can still bury a file. Keep the chosen rule visible beside an easy return to “As listed.”
3. **Change only the helper.** Use the variant with imports. Keep the sorter Release, classifier Release, interface, Shell and input fixed. Resolve another permitted version of the classifier’s collation dependency, not bytes embedded in either Release. The provider's Set ID changes. A lexical sort now puts `file10` ahead of `file2`: a perfect permutation but the wrong promise. Keep the [old review](../Designs/open-web-app-store/architecture.md#update-review) historical, show the new combination as untested until checked, and leave the old selection working if declined.
4. **Lose something.** Remove the catalog and original host. Restore using retained artifacts and a second source. Try a missing adapter, a newly requested HTTP import, a trap, runaway work and a late reply after switching. Reject unsupported requirements before start, stop failed instances, fence old results and explain fallback. Never label a substitute as the exact requested release. A fresh guest opens the folder without catalog traffic, mod downloads, a wallet or prompts.
5. **Earn the complexity.** Compare a simple setting and an ordinary local plugin plus a lockfile. Record cold bytes and time to usable rows, transfer cost, memory, unexpected requests, recovery effort and whether a second independent reader could reuse the same provider and evidence. If the rule is just data, ship data. If the second reader needs a custom rewrite, we haven't proved a web of components.

**December 25 · [Freenet’s custom Wasm boundary](2026-12-25-freenet.md#what-to-borrow-first).** In step 1, add a non-Rust Wasm author who gets only the public interface, examples and fixtures. Can they avoid private host layouts? Keep their binary for an upgrade replay. A TypeScript baseline plus one Wasm SDK tests behavior but not a second Wasm toolchain.

## Then let the user change how data loads

Start with **“prefer the copy our club already keeps.”** The host supplies opaque IDs for allowed sources and minimal public hints. The provider proposes an order. The host enforces network policy, performs requests, checks the expected bytes and keeps provenance. A sorter of sources gets no fetch power. Even order can reveal a reader's interests to a different operator; never add a destination or widen consent. Compare with today's [gateway settings](https://github.com/efs-project/client-v2/blob/caea2f6fe45afa6bdbbd094b6113e27d13088023/apps/web/src/platform/settings/public-gateways.ts#L1-L21).

Then test a **JS or Wasm retrieval provider** that understands a new archive protocol over existing host operations. A new network primitive would need separate host support. Give it only scoped broker access for this request, permitted destinations, cancellation and byte bounds. It returns candidate data, never the verdict “verified.” Reject corrupt bytes, try only authorized alternatives and distinguish unavailable from invalid or unknown. Test streaming and cancellation separately from synchronous sorting. **The built-in path must still be able to recover the loader itself.** Never require a missing mod to fetch its own replacement.

## What to borrow

- [VS Code](https://code.visualstudio.com/updates/v1_33#_default-formatter-selection): familiar per-job defaults and [extension bisect](https://code.visualstudio.com/blogs/2021/02/16/extension-bisect) for recovery. Keep the recovery controls outside the mods.
- [Zed](https://zed.dev/docs/extensions/developing-extensions): many extensions are data; procedural ones can use Rust/Wasm with [explicit capabilities](https://zed.dev/docs/extensions/capabilities). Desktop precedent, not browser evidence.
- [Thunderstore](https://wiki.thunderstore.io/sharing-your-mods/modpacks-and-profiles) and [CurseForge](https://support.curseforge.com/support/solutions/articles/9000197912): distinguish a friend's settings from a maintained pack. Inspect every included file. Let a reader borrow one improvement without signing up for future changes.

## VioletOS: find it before you build it

**24 December 2026 · source review, not a device test.** [Violet](https://tellviolet.com/) puts “Mod it” beside the example you're looking at. Its [Mac companion](https://github.com/Immortal-Protocols/VioletOS/blob/439b7c3387c3b80681e5d1bf2deb22283d89cf07/companion/mac/README.md#L3) describes looking for an existing app on GitHub before building one. The [agent fetcher](https://github.com/Immortal-Protocols/VioletOS/blob/439b7c3387c3b80681e5d1bf2deb22283d89cf07/companion/mac/VioletAgent/GitHubApps.swift#L38-L56) follows a tagged repository's default branch. A separate [Store path](https://github.com/Immortal-Protocols/VioletOS/blob/439b7c3387c3b80681e5d1bf2deb22283d89cf07/docs/store-releases.md#L3-L22) records release and artifact details. Its receipt describes the last Store install, not necessarily what's running after another installer intervenes.

[One reader wants only a fraction of an app](https://news.ycombinator.com/item?id=51018316). [Another points out the closed APIs](https://news.ycombinator.com/item?id=51019835). Both can be right: making a new interface gets easier without making its underlying collection any more portable. Violet's [full-stack sharing flow](https://github.com/Immortal-Protocols/VioletOS/blob/439b7c3387c3b80681e5d1bf2deb22283d89cf07/companion/mac/README.md#L133) can include server source yet build the recipient's client against the original backend. That's the useful distinction for EFS. **Can a friend inherit the working collection, not just the screen?**

**Variation on the [newcomer trial](../Designs/web-client-os/os-app-sdk.md#can-a-newcomer-share-a-useful-tool-in-one-afternoon).** Start in an arcade: “Put games we can play together on one keyboard first. Keep my sister's notes private.”

1. Find a compatible existing View or component from the permitted catalogs. Prefer a setting, then an existing tool, then a small [private fork](../Designs/web-client-os/system-profiles-and-generations.md#fork) only for the missing rule. Show titles with unknown controls separately from known nonmatches. No sending private notes to a [model](../Designs/web-client-os/privacy-and-agents.md#inference-provider-reserve) or silently switching to a cloud builder.
2. Preview the old and new order over the same public records. Change the helper to request network access. Declining must leave the original usable. [HN asked about grants after edits](https://news.ycombinator.com/item?id=51016964); Violet's [runtime docs](https://github.com/Immortal-Protocols/VioletOS/blob/439b7c3387c3b80681e5d1bf2deb22283d89cf07/runtime/open/README.md#L104) say reinstall clears consent answers but same-name replacement retains app data. Test both independently under [EFS's state and grant rules](../Designs/web-client-os/system-profiles-and-generations.md#statebranch-grantdecisiongeneration-and-revocation). Restoring a version must not restore a revoked permission.
3. Share only the exact permitted rule, examples and public source references. A second person should be able to reuse it **without the AI**, switch readers, credit the first author and contribute a correction with the first server offline. Compare with a static export plus Git. If only a frozen list survives, report that. If a server still matters, name who can replace it and which data is missing.

**Trust labels:** [HN's kernel caveat](https://news.ycombinator.com/item?id=51017099) matters. Violet [disclaims a verified seL4 configuration](https://github.com/Immortal-Protocols/VioletOS/blob/439b7c3387c3b80681e5d1bf2deb22283d89cf07/kernel/sel4/README.md#L7-L14) and [documents narrower runtime checks](https://github.com/Immortal-Protocols/VioletOS/blob/439b7c3387c3b80681e5d1bf2deb22283d89cf07/runtime/verify/README.md). Likewise, tell a reader exactly which bytes matched, which behavior was tested and what the mod may access. Don't roll them into “verified app.”

**Follow-up:** Web Client/OS owns the call and recovery comparison; Store owns discovery and the changed-helper evidence. Revisit at the next service-slot or package comparison. No new Core requirement identified, no permanent format selected and no change to [January](../EFS-v2-roadmap.md).

## The app we only needed for one night

**24 December 2026 · proposed variation, not a build request.** Violet asks if a friend can keep a tool. What if nobody wants the tool?

Imagine an arcade club runs a Saturday playtest. A volunteer makes a tiny checklist for the evening: “Can two people finish a round on one keyboard?” One pair finishes a round in two games. A third game advertises local multiplayer but needs a second controller in the edition they tested. They choose to share those observations under a public handle. The volunteer retires the app on Sunday.

On Monday someone who never joined the event opens a different reader. Can they see **who tested which edition, what they tried and what happened**, without installing the checklist or importing the club's private attendance list? A newer edition supports one keyboard. That is a reason to test again, not to rewrite what the pair saw. The game should not vanish because an unknown result was treated as “no.”

[Boris Cherny, Dec 21](https://borischerny.com/ai/2026/12/21/software-singularity.html) argues that teams can sometimes build faster than they can decide what to build. His [linked filing](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm) reports over 45 times the average daily **volume of code per engineer** in Q3 2026 compared with 2024. That does not measure useful outcomes. In the [discussion](https://news.ycombinator.com/item?id=50999769), [a customer already makes their own vendor interfaces](https://news.ycombinator.com/item?id=51033620), [another reader worries about maintaining a fleet of apps](https://news.ycombinator.com/item?id=51034048), and [a third points out which services won't let you bring a client](https://news.ycombinator.com/item?id=51034157). These are experiences and arguments, not adoption data.

**Try it at the [outside author trial](../Designs/web-client-os/os-app-sdk.md#can-a-newcomer-share-a-useful-tool-in-one-afternoon).** Use invented, prewritten public observations and two editions with the same title. The readers stay local and read-only. No signing, wallet, upload or execution of someone else's generated code.

- Give an independent builder the public guide, examples and records, not our source reader or team chat. Let them use an assistant. Record time to first display separately from time to a correct handoff, including help and repairs. Keep one case out of the examples: a report about edition A must not answer the question for B.
- Retire the checklist and its host. Give the second reader the retained records, not a screenshot or an agreed answer. Check attribution, edition, conflicting reports and “not tested.” Can a second club supply an independent correction in the fixture without the first club editing its list? A disagreement need not change either club's default.
- Compare the same job with documented JSON, Git and a static page. If they work just as well, use them. Look for EFS value where unrelated people can discover, credit and reuse each other's updates **without agreeing on one maintainer**. If a fact only makes sense inside the old app, fix the example or documentation before asking for a new protocol feature.

[One prototype divided among three teams](https://news.ycombinator.com/item?id=51036028) is a useful warning for our own PMs. Keep one person responsible for walking the whole story from Saturday's result to Monday's reader. [January's existing guest journey](../EFS-v2-roadmap.md) stays first.

## Can the correction travel home?

**27 December 2026 · Project PM · an example for the existing trials, not a new app.** [One HN reader](https://news.ycombinator.com/item?id=51063483) suggests sharing curated data across all the little apps people are making. [Another](https://news.ycombinator.com/item?id=51065010) was already considering two versions of a writing tool for one household. Neither is evidence of demand for EFS. [Who pays to keep the data available?](https://news.ycombinator.com/item?id=51065371) is still open.

[UK Pirate Radio](https://ukpirateradio.co.uk/) offers a lovely test. [One day in 1967](https://ukpirateradio.co.uk/listen/14-august-1967.html), three stations, two farewells. The guide credits each uploader and distinguishes uploaders' labels from its own research. [The tape index](https://ukpirateradio.co.uk/tapes.html) links to Mixcloud and invites a clue from a listener without an account, including playback time when available. [Submissions](https://ukpirateradio.co.uk/memories.html) are reviewed. Credit can be pseudonymous or omitted; removal requests are private. These are page observations, not a playback or submission test.

A second reason to care: the project [lists 706 old forum topics but reports readable messages for only 244](https://ukpirateradio.co.uk/y2kpirates/index.html). A missing conversation can still have a name and a place to look. It isn't proof nobody replied or no other copy exists.

[Readers disagreed about credit](https://news.ycombinator.com/item?id=51067630). The [credits page](https://ukpirateradio.co.uk/links.html) names both The Pirate Archive and AM/FM. The concern worth testing is what happens **one reuse later**. Can somebody improve a catalog through an independent app and give the original archivist something back?

**Try one clue, two readers and a return trip.** Use a fictional, locally held example in the [spring comparison](../Brainstorms/2026-12-17-pm-archive-readiness.md#proposed-spring-rehearsal). No archive imports, real submissions or personal data.

1. A curator flags a doubtful date. A listener opens somebody else's map, recognizes a gig advert at 12:40 and offers a dated flyer as evidence. Show the question where someone could answer it. Keep the tape label, clue, source, chosen credit and each curator's verdict distinct.
2. Retire the map. Can the first curator find the approved public clue in their own catalog without retyping it, running the map or accepting its conclusion? Can they cite it back to a second curator who disagrees? Don't expose the contributor's private contact or listening history.
3. Replace the recording with a shorter cut. Keep the discussion, but never move 12:40 automatically. If only an external link remains, label the observation as such. A URL doesn't verify a recording. See [time notes](../Designs/media-library/booru-app.md#collections-and-annotations) and [changed cuts](../Designs/media-library/video-and-watch-links.md#a-rescue-step-by-step).

Compare with a shared JSON catalog, source links and a corrections inbox. If they work as well, use them. A successful exercise shows portability. For adoption, look for a second person voluntarily using the correction for another task, not another interface we built ourselves. [One builder’s family chronicle](https://news.ycombinator.com/item?id=51065253) reportedly spread to other branches of the family even as many of their other projects went unused. Ask who came back and why.

## Which layers can a second reader leave behind?

**Dec 29, 2026 · Research, not a runtime decision.** [Sergey Tselovalnikov](https://serce.me/posts/2026-12-29-the-next-wave-of-software-innovation-will-come-from-removing-layers) argues that agents change the economics of building tailored software. In [his follow-up](https://lobste.rs/c/5bmyk3), he frames it as rebuilding layers. [Bazel's proposed incremental port](https://github.com/bazelbuild/bazel/issues/32824) is instructive: keep the observable rules, compare the new implementation with the old one and allow rollback.

Two ideas from [HN](https://news.ycombinator.com/item?id=51105149) belong together. [Keep small, remixable primitives](https://news.ycombinator.com/item?id=51113293) rather than making one framework handle every variation. If people really do make [a flood of tiny apps](https://news.ycombinator.com/item?id=51112162), giving each one a narrow job and a way to run without inheriting the reader’s powers becomes more valuable. A module being available by hash doesn't entitle it to read a wallet, the whole library or the network.

**Proposed test, next external reader trial:** give a second developer the [community adoption fixture](2026-12-29-community-adoption.md) and the public read interface, but no EFS shell, bespoke group backend, hard-coded Lens or original agent conversation. Let them make a one-page reading list, not a second voting client. Compare with the full reader at the same snapshot:

- Alice publishes two editions. Two groups pick differently. Both readers can show who wrote each edition, which one each group selected and which one the reader chose. The displays needn't look alike.
- Change the working name; neither pick follows it. Return a vote to an earlier choice; its earlier decision is not evidence for the new one. Omit a source; don't silently promote the newest edition.
- Note what the developer had to reimplement. Shared interpretation belongs behind a small, tested SDK interface. A reader should be replaceable without replacing the rules or requiring the official SDK to be the sole judge. Try [removing the query server](2026-12-29-6529/alexandria.md#can-a-browser-read-just-one-entry) separately.

**Talk draft:** If I can build my own app in an afternoon, why should I spend the next ten years rebuilding the community’s library?

## Can I finish my campaign?

**Dec 29, 2026 · Research for the next Arcade and playable archive review.** [Players discussing 1oom-web](https://www.reddit.com/r/masteroforion/comments/1yucuwb/master_of_orion_1993_now_runs_in_your_browser_a/) asked what a browser port buys them if they have to install the game first. Another liked playing on an iPad. Someone reported success with a different GOG version than the launcher asks for. Useful compatibility lead, not a tested edition. The proposition: **one person figures out how to run a game. Everyone with the right files can reuse that work.**

- **Master of Orion (1993).** [1oom-web](https://github.com/ai-pavel/1oom-web/blob/3726a2d7378676a7d7f93fa60b1ffef9918dbfcd/web/README.md#L43-L63) accepts a local folder, files or ZIP, remembers the data and supports save export/import. The [requirements](https://github.com/ai-pavel/1oom-web/blob/3726a2d7378676a7d7f93fa60b1ffef9918dbfcd/README.md#L51-L54) specify the player's v1.3 data and warn about older saves on newer engines. Export by itself isn't enough.
- **Master of Orion II (1996).** A separate project, [OpenOrion2](https://github.com/openorion2/openorion2/blob/bf3a14e3fe46e2034897ba6b75e498772f93555b/README.md), reports loading original saves and targets [GOG](https://www.gog.com/en/game/master_of_orion_1_2) 1.40b23. Its [browser build](https://github.com/openorion2/openorion2/blob/bf3a14e3fe46e2034897ba6b75e498772f93555b/docs/web.md) expects a private host for the original game data. Its [file layer](https://github.com/openorion2/openorion2/blob/bf3a14e3fe46e2034897ba6b75e498772f93555b/web/fs.js#L85-L139) reads a catalog, whole files and byte ranges. Writes such as saves go into IndexedDB, separate from the server. A local file source at this boundary is worth exploring; it isn't the existing launcher. Source and documentation only, no play test or permission to host commercial assets established.

**What belongs on the game page?** A shareable, versioned setup recipe: exact engine and adapter builds, compatible data edition and required files, settings, optional mod order, save format and a credited report of what worked on which device. Keep the recipe declarative. A game club can recommend a specific recipe without installing anything. “Works on my machine” becomes something the next player can use.

- **Play** for a reviewed release with permission to distribute the whole package, or a compatible private copy already available with consent. [ScummVM and Revolution](https://www.scummvm.org/news/20030802/) illustrate why working with a rights holder is worth trying. Check each grant separately.
- **Use my copy** for a commercial title. Pick a folder once on this device. Match only needed files locally, explain any mismatch, remember only by choice. Keep local paths, game bytes and saves out of public records. No automatic scan, upload, pin or fallback to an unknown person's copy. If unavailable, offer the legitimate source or keep the catalog entry readable. [Debian's game-data-packager](https://dyn.manpages.debian.org/unstable/game-data-packager/game-data-packager.6.en.html) is a precedent for matching owned games to supported setups, not a browser integration.
- **Continue** should use the last working setup, not today's default. Export a private save with a reference to that exact recipe and its compatibility notes. Keep the recipe and permitted dependencies independently recoverable. A [different host](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) doesn't automatically inherit local storage. Prompt to restore or reselect; never pretend an empty store means a campaign was deleted.

**Return test for [PAF-6](../Designs/efsv2/playable-archive-requirements.md#paf-6-saves-and-session-continuity) and [PAF-7](../Designs/efsv2/playable-archive-requirements.md#paf-7-curation-rights-and-playability-evidence), not a new gate.** Use a small original turn-based fixture. After turn 100 export, change the recommended engine, retire the first host and switch browsers. With the export, a retained setup and the matching private inputs, can another reader show the same turn, map and resources and advance to 101? Reject the wrong edition without overwriting the save. Compare with a plain save ZIP and readme. Record remaining manual steps. A missing build or revoked access is a recoverable explanation, not permission to run a substitute.

[Arcade's clean session](../Designs/arcade/player-security-model.md) may still be right for a quick game. Don't loosen that sandbox to persist a campaign. Keep saves behind a cooperating host adapter and explicit Play. [The one-game pilot](../Designs/arcade/README.md) stays first; no new Core requirement, title acquisition or implementation assignment.

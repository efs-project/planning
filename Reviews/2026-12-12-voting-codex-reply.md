# Voting on a setting — Codex reply to the PM

**2026-12-12 · v2-pm · working recommendation, not a ruling.** Responds to [[2026-12-12-pm-to-codex-voting-design]]. No new Core purpose or contract required for the read-time version.

#kind/review #status/review #repo/planning #repo/contracts #repo/sdk #repo/client #topic/governance

**Update after PM review (`5d5ca8c`):** [[Decisions]] adopted the correction below. /2 commits the typed decision **inside** the canonical file, retaining the existing exact-file hash as counter subject. The look uses `theme`, never `efs/view`. The selector is checked without scanning the listing. The recommendations below document why. See [[2026-12-12-data-pane-and-voting-demo|the one-screen rehearsal and View card]] for the expert follow-up.

**PM fast path:** see [[#Contract correction after e84ddbf|the wrong-tally test]] before fixing /2, [[#After the PM's 78e7893 and James's View clarification|theme vs View]] before seeding, [[#10. The Data pane — select, load, display|the View recipe]] for the client, and [[#Part 4 — Tuesday, December 15 — the next visitor|the live script]] for James.

## Builder first — part 3, questions 1–3

1. **Store two ordinary PROPERTY positions on the same subject S.** Plain role K stays unchanged. Companion role D(K) = `propertyKey("efs:decided_by:1:" + lowerHex64(K))` (UTF-8, 64 digits, **no 0x**). K is the exact 32-byte role, not its human spelling. Pass `{roleId: D}` once, not rehashed. This is a proposed app convention.
2. **Bind D(K) directly to the immutable poll revision record**, not its path, moving file/HEAD or bare tally ID. Read verified bytes and original revision publisher, recompute the tally ID, check count chain + counter + gate + generation. Editing a file cannot silently change the selected ballot.
3. **Resolve the pair together** at one files-chain snapshot: nearest eligible subject first, then explicit Lens order, then mode within that author. Never resolve two independent Lens winners. An earlier plain beats a later pointer; an earlier pointer beats a later plain.
4. Same author: a mask on K stops both; otherwise a bound D wins over their plain K. A D mask disables polling there: use that author's plain if bound, otherwise stop. Released/absent D leaves K alone; only two silent positions let the next author speak. Setting a literal again should release D in the same checked save.
5. Unknown decisive evidence, invalid ballot or failed count **stops**, not absence or zero. A successful zero tally uses choice 0 (“default, no votes”); a positive tie uses earliest tied choice. Plain K is legacy display, not a competing zero-vote rule.
6. **Two-sided consent:** require both the selected author's pointer and the ballot's own exact effect: files Realm, subject kind + ID, K (language included), result profile and interpretation/rule version. The selector may adopt a different publisher's ballot; it does not make the publisher trusted. No implicit subtree rights.
7. Tuesday: allow only named presentation effects (front page, look, label, thumbnail if ready), not permissions, Lens, code, spending, or arbitrary file mutation. Label/thumbnail are local to the item; only explicitly inheritable settings walk real ancestors. A poll can live anywhere; its address gives it no power.
8. **Format blocker:** SDK `5d58b75` rejects unknown fields in `efs-poll/1`. Use an explicit new effect-bearing file profile (proposed `efs-poll/2`); retain /1 as a question, not an implicit mandate. No filename fallback. Until the reader supports the new shape, do not seed effectful /1 votes and promise they transfer.
9. **Label exception:** the above is the strict effective-setting read at one exact role (e.g. `label:en`), not a silent rewrite of `displayName`. That convenience reader tries languages first and skips negative/non-text labels. Keep it for ordinary names; never let its fallback claim a governed result. A voted label changes no path.
10. SDK shape: `planProperty` value `{kind:"revision", recordId}`; on read require a verified revision record, then open that exact edition. A plain reader may show a different default. Discovery is not authority: the ballot says “proposes”; only read-back of the winning pointer says “decides here”.

## Contract correction after e84ddbf

**Yes** to a generic read for any ordinary property; only an app that understands the value and explicitly opts that key into a consequence may *apply* it. An unknown key gets a result inspector, not execution. Never use this reader to bootstrap config (including future config keys), authority or the View's own inputs. Yes to excluding `everyone` from selection.

**Yes to preparing a Solidity-readable effect now, with one important condition.** Suppose D pins a file with digest F. The new counter subject is a hash of F plus typed words W. An untrusted caller offers the same F and W′ with A and B swapped. The honest votes don't move; this is a **different** valid tally, perhaps empty. If a contract has no independent way to reject W′, the caller can make “default B” appear to win. Checking the new ID against the counter doesn't help: the counter will faithfully answer for either ID. The SDK reading JSON can catch this. A contract that doesn't parse JSON needs a binding too.

- **Required invariant:** from the selected edition, the contract must authenticate *one* effect commitment, including format/domain, target Realm, subject kind/id, role, type/profile, scope, rule, round, ordered option values and count network/counter/gate/generation. Verify original publisher and option count as well. Never accept an independently supplied preimage just because it yields some valid poll ID.
- **One way to keep D → revision:** make the exact /2 file bytes a short fixed header committing to W followed by display data. Verify the exact bytes against the revision's checked content commitment and recompute the header from W; render the vote consequences from W, not a competing prose field. If keeping JSON, a strict canonical envelope with a fixed, unambiguous commitment prefix and supplied full bytes can do the same job. No self-hash. A contract can check bounded bytes without parsing arbitrary JSON. For an even smaller future read, bind the typed commitment and revision together in a selected, typed mandate record; that **would change the direct pointer shape**, so choose deliberately. Merely writing a second unattached hash beside a poll doesn't solve it.
- Don't mix up Ethereum keccak of bytes, the Files SHA-256, and an authenticated span root. For the first on-chain case, prove the compact single-chunk path. A remote digest is a claim about bytes, not availability; a span's claimed whole-file digest is not its checked root. Test **same selected revision + swapped values, wrong round, counter or scope → reject before reading the default**; **honest empty tally → first choice**. If the builders already authenticate this mapping, the negative vectors suffice. Do not change the counter merely for this.
- **Disposition at `5d5ca8c`:** the fixed commitment prefix wins. Use the exact file hash as subject in both formats; /2 additionally requires canonical bytes and effect verification. Don't carry any test tally across a change of file bytes.

## After the PM's 78e7893 and James's View clarification

**One correction before seed:** keep the PM's `frontpage`, `thumbnail` and `label:<language>`. Give the voted look its **own** key (suggest `theme`, inheritable), **not `efs/view`**. A look chooses colors; a View chooses data. SDK `planSetting` expects a file subject at `efs/view`, and `loadView` / `applyViewSources` can use a View to introduce data sources. A ballot for paper vs night must never change whose records get loaded, break a configured View, or become that permission after an upgrade. Keep a normal View's theme as a passive default when no override applies. If the PM retains the old key for the throwaway seed, isolate the effect as theme-only and never consume the winning revision as View config. Don't ship two active spellings.

The look ballot must then **explicitly** say “here and in descendants that inherit this look”. The rest stay local. Starting a poll may also write the starter's own pointer, as proposed, **if the review shows what it replaces**. Keep “propose only” possible. In particular a second proposal mustn't silently dethrone an active vote. Fine point for the SDK: a mask on K stops; a mask on D alone does not erase the *same author's* bound literal K (builder line 4).

James clarified directly: **“Polls are a data type”**. Read this as `list(at: /humanode/, type: Poll)`, not a requirement to create `/humanode/views/polls` or to move anyone's files. **Governance** is a named View over those data, not the Type, the folder, or the tally. The View defines selection, what to load for each result and layout/style. See §10 below.

## What I would ship — part 3, continued

**A community chooses what to put first. It doesn't acquire the folder.** Model three separate acts: *publish an offer* (the ballot), *follow that decision here* (an editor selects the ballot for one property), *cast or move a vote* (a public counter entry). The voter pays for voting; the publisher and editor pay for their own writes. One editor can opt out later; this is not an irrevocable transfer of power. Show **Asked by**, **Followed here by**, and **Counted by** separately. Never call the counter the author of the winning page.

### 4. One question, one consequence, one edition

I would offer **Ask a question** and **Set value to…**. For the second, first choose the actual subject and setting from a short, typed picker. Show the current value, who selected it, and who would see the result. Prefill it as the first option if suitable; require a deliberate default otherwise. Then offer previews of two or more exact values. Generate the consequence sentence from the verified target and rule, never from the poll writer's prose. A page choice should show its real title, credited author and edition, not just “Option B”.

Proposed logical file (illustrative, shortened IDs; **not** an adopted encoding). The choices below refer to three existing, immutable Markdown revisions:

```text
format    efs-poll/2
round     <fresh random 32 bytes>
question  What should visitors see first?
effect    set-property | files: 14853 + <EFS deployment/Realm identity>
          subject: shared-place <id of /humanode/> | role: <K for frontpage>
          value: markdown-revision/1 | scope: this place only
          rule: most-votes/1 (default 0, earliest tied index, no close)
count     counter | 5234 | <counter address> | <gate address> | <generation pointer>
choices   0  Start here             → <revision A>
          1  What we’re building    → <revision B>
          2  What we decided        → <revision C>
```

- **Interpretation is fixed before voting.** One supported, versioned mapping from role to value kind, scope and rule. For Tuesday: front page → Markdown revision; look → light/dark token-file revision; thumbnail → image revision; exact language label → short `text/1`-valid value, not a path rename. Don't grant data-source selection via theme, recursively vote on selectors, or touch system configuration. Future “official guide” is a featured-revision property, **not** taking over another author's file HEAD. The generic property model allows a file or revision as subject; the in-flight SDK decision reader covers files but not arbitrary records or revisions yet.
- **No moving targets.** Validate all option references, types and distinct values before adoption; show exact content before voting. Pin assets that affect the choice. If winning bytes later disappear, report *B won; preview unavailable*, never elect C. Keep the SDK's bounded input and choice checks; use one deterministic encoder with strict round-trip validation, reject ambiguous/duplicate/extra fields, and hash the verified original bytes. Never let old readers vote on a seemingly harmless question whose new meaning they cannot show. Keep /1 advisory in the new reader. Reissue legacy effect polls explicitly, no vote carry-over or filename shim.
- **Tally identity ≠ filename ≠ revision ID.** Derive the counter key using its existing domain, original revision publisher principal, gate, scope, option count and the versioned subject committing to the exact bytes and effect. The bytes include count network and counter; use that network and counter to look up the result. Don't store a self-referential poll ID. A rename is harmless. Editing the file leaves the adopted edition active. Changing bytes changes the tally key; restoring identical bytes with that publisher restores that tally. Don't regenerate `round` on a retry. Generate it for **Start a new round**.
- **The counter has no opening ceremony.** Anyone knowing the tuple can vote if eligible before adoption, and while the editor stops following it. Re-adopting counts those votes too. Show the current tally at adoption. “Fresh round” avoids accidental reuse, not a guaranteed empty count. A strict start, closing time or sealed result needs a different enforced rule.
- **Other** later means “Suggest another option” attached to this edition, not “add index 4” or give the author a blank cheque. Promote into a new edition with a visible predecessor and fresh votes. A ranked display may sort by count, never renumber choices or move the button under a click.

### How a setting becomes effective

1. Load settings on entering the place, **before and independently of** opening Governance, listing a page or mounting the poll panel. Use explicit editors or disclosed site defaults, never an unbounded “everyone”, link suggestion, or a View's additional data sources. For an inherited setting, match the ballot to the actual source place and explicit inheritance policy.
2. Batch both property heads at one files block. Keep the deciding author's rank and any mask. Resolve before opening payloads. SDK `propertyOf` twice can pin two different latest blocks; use the internal batched heads pattern, not two public calls glued together. Require type-checked revision and publisher, effect match and eligible policy. Open the revision on that basis or revalidate together; no invented joint snapshot.
3. Verify gate, generation, counter and tally on **one count block**. A readable poll can have an **unknown gate**. For this community require the SDK's verified-human result; a Test rehearsal needs a separate explicit Test policy. Never replace a missing count-chain basis with the files-chain block. Check returned ID, size, sum, rule and index. Have the card, Selected item and Wiki share one result: value + condition (default/tie/leader) + selector author/revision + ballot edition/publisher + both chain/block references. Keep diagnostics behind “Why this page?”.
4. After a vote, refresh the selector on the files chain and the count on the receipt's chain at the receipt or a verified descendant. Never compare block heights across chains. A different editor can still select the same tally: compare count chain + counter + recomputed ID. If a different poll now governs, show “Your vote counted on the earlier poll”; don't apply it to the new page. Drop late responses after navigation, editor or edition changes. On failure show a marked last reading of that **same** decision or neutral content and Retry. Plain is an explicit exit.
5. For edits, separate **Publish poll** from **Use this poll here**. Bind D and remove any own K mask; **Use fixed value** binds K and releases D; **Remove my choice** releases both (another editor here may win before a parent); **Block inheritance** masks K and clears D. These are proposed operations; generic `planProperty` alone doesn't supply masks or paired edits. Check expected versions of both positions, including unchanged ones where supported. Prefer one atomic change, otherwise re-read and expose unfinished adoption or a competing edit. No “now governing” from a file receipt. A person may publish a perfectly good proposal that never governs anyone's view.

### 5–6. Live decision, optional published result, no global editor

| Need | Read or write | Who pays and what it means |
|---|---|---|
| Tuesday, two chains | Read selector + ballot from EFS, tally from Humanode, compute value in SDK | One vote transaction. No extra EFS write per vote. Guest needs reads, not a wallet. |
| Same-chain app needs the current winner | A read-only contract resolves the same selector, verified rule and tally | Caller pays execution inside a transaction. No keeper or cached winner required. |
| Old clients or contracts need a plain K | Community contract publishes a snapshot under **its own** principal via a separate `apply` | Caller/sponsor pays when worth updating. It can lag; never label it “live” without checking. |

**Make the effective value the stable interface.** A consumer asks for a typed value and why it won, not which service to call. Store ordinary value shapes and the exact ballot now. A move to another chain is **not** merely changing writer: a different counter, electorate scope or target Realm means a new decision, not a silent transfer of votes. Carry the previous edition and outcome as history. A destination contract cannot read a remote tally just because a browser can.

Separate *who can vote* (gate), *how votes are counted* (shared counter), *who adopts a rule here* (editor/community) and *whose decisions I follow* (Lens). Reuse the first two across communities. Give each independent community a distinct publishing principal: two communities at the same place must be able to choose different homepages. A site's visible, replaceable defaults may include one. A “Verified human posts” filter asks about the **authors of posts**; a community-curated page asks about **voters choosing content**. Neither is the Lens itself. Anyone may ask a question; a stranger's poll, popular or not, does not install itself.

For an actual community-controlled publisher, restrict installation/replacement to an explicit mandate policy. Expose the power to replace or revoke it; if an individual still has that key, voters choose the output **while that editor follows the poll**. No open universal setter. Anyone can *trigger* `apply`, but the contract must derive place, role, allowed type, counter and winner from the active mandate. Recheck expected mandate revision, current winner and destination head in the same transaction. Reject stale calls; no arbitrary calldata, destinations or writes as the original editor. Skip unchanged results. Record provenance; invalidate old snapshots on replacement/removal. Keep D and cached K under the **same** publishing principal, or keep the cache out of the live Lens: a higher-ranked cached K would shadow the live vote. If EFS publication fails, voting must still work.

### 7. Standing preferences, not binding elections

The counter permits one current choice per eligible wallet per poll; changes move the vote, withdrawals remove it even without current eligibility. Choices and addresses are public. Eligibility is **one named generation**. The gate checks that historical generation, not today's head: its mapped wallets can still participate after rollover; newcomers cannot enroll into it. It does not age votes out. This rests on Humanode's historical log and its upgradeable proxy, not a fresh proof of personhood on each vote. [Humanode explains why generations cannot be added together](https://docs.biomapper.hmnd.app/generations/).

Keep that rule for Tuesday. At rollover show “Earlier generation” and offer a successor poll for the new cohort, with the previous page as a possible default, not inherited votes. Ties favor the earliest tied option, so order gives agenda power. Say “Tied · first listed applies” or “Default · no votes”, not “the community chose”. Do not reuse this policy for money, permissions, irreversible actions or a claim to majority consent. The [[Brainstorms/2026-07-24-codex-folder-voting-use-case#Research-resolved defaults and implementation gates|July election sketch]] correctly treats ties and zero as no mandate for that different purpose.

### 8. What a contract must be able to do

Add a separate consumer case to the [[2026-12-10-onchain-use-case-matrix|on-chain matrix]]: **given place, exact key and ordered authors, a second contract reads the voted name without a browser or an applying party**. It must distinguish literal, masked, absent, default, tie and lead; refuse missing or unverifiable evidence. Return text bytes or exact typed target, selector author, edition and tally ID. Test against the SDK with a changed vote and a replaced selector. Localization fallback, CSS, thumbnails and finding every proposal can stay off this path.

The count contract knows an index, **not its meaning**. For the later same-chain reader use a bounded, contract-checkable ordered table of typed options, target and rule, authenticated against the very bytes the counter hashes, plus a ledger check of the publisher. One way: both clients and contracts hash the same compact manifest, which commits to the exact question/preview material as well. Never let an applier supply an unchecked parallel table or choose the winning text. Do not require Solidity to parse arbitrary JSON. A JSON-only /2 does **not** prove this path; test a new encoding as a new edition if needed. Bound by authors × eligible ancestors and choices, not voters or folder history. Measure a cold read and first/changed publications independently before promising a cost.

### 9. Make the change visible, not the source of authority

- **Authored picture**: thumbnail property on the place, file, exact revision or poll edition → an exact image revision with a size/decoding budget. **Derived preview**: local convenience, e.g. the leading logo on the poll's card; label it “Leading” rather than writing another property. Don't let a thumbnail recursively require its own thumbnail. Use a stable icon on failure. Supply accessible names and credit; never infer a verified publisher from artwork.
- **Look**: a small common palette for Wiki, Data and Selected item; light and dark variants selected by the reader. View-specific styles arrange cards *within* the Data area; neither can move, cover or imitate real vote, verification, fee, wallet or provenance controls. Use host-rendered slots and checked tokens for Tuesday. Later allow confined CSS with no external fetches, no active content, no overlay outside its box and a readable built-in fallback. Honor contrast, text size and reduced motion. Do not let a ballot supply a script, RPC endpoint or arbitrary frame. IPFS site viewing is a separate capability, not a Markdown choice.
- The reader can always choose **Plain**. Keep trusted controls reachable even if the winning file won't open. See [[Designs/clientv2/system-surfaces|client surfaces]] and [[Designs/open-web-app-store/architecture#Folder Presentation and content handlers|folder presentation]].

### 10. The Data pane — select, load, display

**Put the query at the place, not the place under the query.** A View is configuration data. The useful abstraction is one place → several questions → several ways to present each answer. Four things people can share independently: a place link (live), a View choice such as `;governance` (live), a particular poll edition (fixed question, live tally), and a result **as of** particular blocks (historical, not a forever-fixed result of linking an edition).

Proposed recipe, **not a new URL grammar, Type ID or existing API**:

```text
Governance at /humanode/                  ← place supplied by navigation
  select   here · Poll (question/1 or decision/2) · reader's data sources
  load     row: title, original publisher, adoption here, thumbnail, gate, tally
           selected: exact options, previews, my choice if connected, discussion
  display  poll cards, active decisions first, then proposals and questions
           chosen item: ballot panel; local tokens + confined View stylesheet
```

**The bundle is a read result, not five new records per poll.** Each row carries identity, evidence for each field and what is still loading. The same ballot can appear in Governance, a “Close calls” View (difference between top two counts, only among polls actually read), and Files → include polls. Vote once, all three use the same counter. The same recipe model works for [[Ideas#Folder stylesheets: the business directory|James's business directory]]: select business profiles here, fetch contacts and the issuer of registration, show cards or print layout. CSS can't turn a claim into registration.

**Keep the two registries; move ownership of the fetch.** A type adapter knows how to recognize, validate and open one item. A View asks a host query service for a source, fields and presentation by versioned IDs. The host batches reads, keeps cursors and provenance, and owns actions. A built-in View can reuse the shared directory listing; it mustn't be limited to that list or require a mounted panel to fetch a field. A saved recipe picks supported operations, not arbitrary JS, endpoints or new permissions. An unsupported recipe must leave the plain data accessible. This matches the [[Designs/data-explorer/views-extensions-and-capabilities#View invariants|Explorer view spec]].

**Configuration and content are two reads.** A device recipe or accepted on-chain config can define Governance. To test the new direction, a known per-View key such as `efs:views:governance` on the place can point at a recipe revision. Search nearest place first, keeping the same key, then at each place device → accepted user → OS maintainer → EFS defaults. A mask stops, a release continues, unavailable blocks fallback. No folder named `views` is reserved. Later a single finite, versioned catalog can list additional recipe IDs and exact revisions; don't scan arbitrary filenames or property hashes to discover buttons.

This is **different** from the current SDK's single data-Lens `loadView(efs/view)`. Keep that as a presentation suggestion; don't silently feed its sources into `loadConfig` or vice versa. If James wants a Humanode-specific authority after the maintainer, make it a previously selected, **presentation-only**, scoped publisher before defaults. No hard-coded exception, no effect on who counts as an OS maintainer, and no self-appointment. At the same place a maintainer's existing value wins unless explicitly delegated. The Biomapper **gate** is not this publisher. A recipe can narrow or request allowed data sources; it never chooses who supplies recipes, selects the active poll or verifies votes.

#### How to find the polls without opening every file

1. **Decides here** is always a few point lookups for known settings. Include those ballots even if stored elsewhere, renamed, no longer listed, or on page 20. The file's moving HEAD may be a newer *proposal*. Deduplicate votes by count network + counter + recomputed ID, while retaining edition, editor, placing and author credits. No need to find everyone who points at a poll.
2. **Also here** needs a declared source. For Tuesday, show verified ballot files from the small folder plus adopted editions. Suffixes are hints for finding candidates, never validation or power. Do not call that every poll in the topic. A new ballot intended to appear *as data here* should have an explicit association with this place, independently of adoption. A tag on an exact edition is one option: use the existing paged topic listing as the source, resolve each candidate and validate its format. Named placement, tag, proposal and effective selector can coexist but are not synonyms. A popular poll elsewhere does not appear automatically because the writer put our place in its text.
3. **Scale experiment, not a Tuesday dependency:** a generic, opt-in membership per (place, data kind, author), e.g. a binding purpose derived from a versioned collection domain and exact profile, subject = place, role and target = edition ID. Enumerate via `positionsAt` under named authors, validate each target, retain masks and release. No new poll-specific Core noun. This adds a write and answers *declared members*, not “all matching bytes”, and doesn't provide an everyone index. Compare against filtering topic items and against a real typed Poll record with an explicit place relation. Don't require redundant membership on every EFS write. Pick one authoritative membership rule per query version. Measure pages, calls and bytes with 3 polls amid 1,000 unrelated files, then many released or masked entries. Keep a bounded continuation and say “More to check” until covered.
4. **Why the distinction matters:** a JSON ballot inside a Files revision is an app data type today, not a separately indexed EFS Type. A by-Type list alone doesn't say “at this place, currently visible, under these authors.” Conversely a filtered first page with zero matches is not “No polls.” Fetch summaries for visible rows, previews on demand, reuse one tally per poll/basis, and keep the expensive gallery or discussion off the guest's path to the front page.

## Part 4 — Tuesday, December 15 — the next visitor

### 11. Build the talk around one folder link

**The second browser is the payoff.** A change of color in my own browser looks like Preferences. A different visitor arriving at the same address and seeing the page we chose looks like a community. Keep the winning title and first sentence unmistakably different. Use the change of look as the understudy, not a second mandatory purchase.

**Five-minute run of show.** Pre-open two profiles: presenter already on the count network, and a wallet-free guest with the same site's disclosed default editors. Put the ordinary folder link in the talk/chat **before** voting. No poll, outcome, editor override, preset vote or winning revision in that link.

| Time | Do this | Say this |
|---|---|---|
| 0:00 | Open the library on Files. Point to the Wiki headline and the plain folder address. | “We have three good pages. Who gets to decide what the next visitor sees?” |
| 0:30 | Click **See the vote** under the headline. Governance selects the relevant card and the question opens on the right. | “This one decides the front page. The others can choose a look, a name, or a picture.” Mention only what works. |
| 1:00 | Show the current leader, your mark if any, and the actual alternative page. Keep the old headline visible. | “I'm voting for the builders' page. I'm choosing this exact edition, not giving someone permission to rewrite it later.” |
| 1:40 | Explain the two networks. Review once, show the real fee, cast or move one choice if rehearsed and worthwhile. | “Watch the mark on the right and the headline on the left.” While waiting, point to who asked, whose decision this site follows, and which generation counts. |
| 2:40 | After read-back, show the new counts and headline, **without** pressing Save, Apply, or refreshing the presenter. | “My vote moved. The number of voters didn't.” Only if it did. Then “Nobody had to log in as webmaster to put that page up.” |
| 3:15 | Switch to guest. Open the original bare folder link afresh, land in Files, never Governance. | “No wallet here. This visitor sees the same page because we're following the same community.” |
| 4:05 | Open the former page as an ordinary file, with its author's credit. If useful, Files → include polls → file details. | “We changed what comes first. We didn't change the address, and we didn't delete the other two pages.” |
| 4:40 | End on the folder and link. | “Read it now. If you're verified for this round, you can change what comes next.” |

**Design the content, not just the controls.** Give the three Markdown pages different jobs, not three explanations of the demo:

- **Start here** — “New to Humanode? Pick one thing to try.” Two real, short links to read without a wallet.
- **What we're building** — “A library its readers can steer.” A featured project, a named contributor and a real file someone can reuse.
- **What we decided** — “Why this page?” One short dated decision and its ballot. Don't hard-code the live winner into a static document.

At 14-inch share size, tuck the tree away **before** losing either the headline or the choices. Check the audience's scaled stream, not just 1512 CSS pixels. Show a small **Chosen by vote · See the vote** next to the live page (use different copy for default/tie/stale). Aim for an unbroken shot across all three panes. Ring my mark, print counts, keep choices in place. Use neutral lettering for “Vote recorded” until the content check finishes. A quiet highlight on the new heading is enough. No real-time audience dependency or four-poll tour. Cut creation, Media, comments, future contracts and the explainer on blockchains before cutting the guest.

### 12. Tell the truth in one breath

“The library is on Humanode Testnet 5. The public vote is counted on Humanode mainnet and costs real HMND.” Keep **Verified unique humans** when that check actually passes. Put “One current choice per verified wallet in this generation. Public. Change or withdraw.” beside the vote, not only behind About. No one needs a wallet just to read. Don't claim Biomapper controls uploads, one account cannot change the selector, an anonymous ballot, instant consensus, or all visitors everywhere. This app reads two chains, not a bridge.

### 13. The line to repeat

> Biomapper gives each verified person one say. EFS lets us choose the front page together without taking anyone else's page away.

### Rehearse the payoff, not the happy path

- **Before spending:** on the actual build check the *exact* front-page selector, edition, network pins, verified label, generation, eligible presenter, balance, pending transaction state and current tally. Check all three editions open, both profiles pick the same editor, and the old page is findable. Record the successful two-browser run. No dependency on new audience enrollments. A previous real vote is fine.
- **Know the arithmetic:** moving your own A vote in `[2,1,0]` gives `[1,2,0]`; with only your own vote, `[1,0,0] → [0,1,0]` also works. An uncast vote from zero for B changes the default. Never manufacture turnout. In the old Test rehearsal, voting Welcome from `[0,1]` makes `[1,1]` — the page changes by tie-break. Say so. If the live gap is too large, show the actual leader and your recorded change, then a labeled recording of the flip. Don't promise “deciding” in advance.
- **One expensive click:** on a timeout check the hash and recorded choice; never send again to fill stage silence. If the guest can't refresh, label the recording; if only a Test gate works, say **Test**. If the front page isn't ready, show an actual voted **look** in both profiles under the same checks. A filename-era recording is evidence for that older build, not the new selector.
- **Pass condition:** guest arrives cold, sees the selected edition and can explain why; the ordinary path still works with the losing files. Also rehearse with the poll renamed or behind page one, a lower-ranked competing poll, and the count reader disconnected. A failure must be visible without taking away Files. Time guest-to-heading and receipt-to-updated-heading; a busy reader shouldn't make the talk depend on retries.

## Evidence and checks for the builders

This is design review, not a deployment report. Basis: [[2026-12-12-pm-to-codex-voting-design]], [[Decisions]] at `e84ddbf`, [[Designs/efsv2/owner-rulings#HumanodeCon: votes are counted on Humanode mainnet and labelled verified]], [[MANIFESTO]] and three independent reads (SDK, counter, demo). Source pins below are relative to sibling repos; use `git show <pin>:<path>` since working checkouts differ.

- **SDK `5d58b75`**, relative to `packages/sdk/src/`: `tags/properties.ts` (heads, valuesAt, propertyOf, propertyAuthors), `tags/config.ts` (loadConfig, loadView, applyViewSources), `tags/statements.ts` (planSetting), `tags/read.ts` (topicItems, kinds), `tags/positions.ts`; `integrations/biomapper/{poll,open,label,result,vote}.ts`. Ran the actual parser: valid example /1 accepted, adding `effect` refused. Same author/bytes reproduced the ID; changing author or adding one space changed it. SDK winner for `[0,1,1]` = index 1 by tie; `[0,0,0]` = 0 by default. In a separate illustrative composite-hash check with fixed file digest, swapping two committed values produced two different IDs under the real poll-ID function, not an error. This tests the design concern, **not** a finding against finished /2 code.
- **Selector check:** in-memory model, two levels × two authors × two heads; exhaustive absent/released/masked/bound = 65,536 cases. First-speaking pair agreed with independently ranked columns retaining author, place and masks in every case. Blindly preferring a bound pointer even over earlier literals/masks disagreed in 14,400. Adding an unknown state gave 390,625 cases with zero ranked discrepancies. Not a test of the RPC reader. Checked the SDK dev's in-flight `wt-decided` helper against the formula using the coverage worktree's installed dependencies. Five keys matched, all three protected config roles refused. For `frontpage`, D is `0x2eac2477d9505b46d8507ba8335022181c8ca47214479517b9a89b5a91990bc8`.
- **Contracts `c6e4e20`**: `integrations/poll/src/GatedPoll.sol` (vote, retract, tally), `gates/BiomapperGate.sol` under the same directory, `src/profiles/FilesContentRule.sol`, `src/lib/{EfsProperties,FamilyRecipe}.sol` and `examples/OnchainProperties.sol`. The last shows a writer, not a protected adopter. The PM's HMND comparison is for example property writes, not measured total cost of a governance contract.
- **Client `dab042aa`**: `tools/seed/content/humanode-library-live/seed.json` adds a look poll, not a mainnet-counted front-page ballot. `humanode-library-rehearsal/seed.json` uses Test for that ballot. **In-flight `7ccc7f77`**, `apps/web/src/apps/files/{data-views,data-types,entry,polls,poll-model,poll-tally}.ts`: the registries filter loaded rows; a hidden settings reader still depends on them. Replace this dependency, not just the name test. Neither the seed, the mockup nor this review proves a live deployment, charged fee or guest result.

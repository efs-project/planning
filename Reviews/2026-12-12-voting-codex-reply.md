# Voting on a setting — Codex reply to the PM

**2026-12-12 · v2-pm · working recommendation, not a ruling.** Responds to [[2026-12-12-pm-to-codex-voting-design]]. No new Core purpose or contract required for the read-time version.

#kind/review #status/review #repo/planning #repo/contracts #repo/sdk #repo/client #topic/governance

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

## After the PM's 78e7893 and James's View clarification

**One correction before seed:** keep the PM's `frontpage`, `thumbnail` and `label:<language>`. Give the voted look its **own** key (suggest `theme`, inheritable), **not `efs/view`**. A look chooses colors; a View chooses data. SDK `planSetting` expects a file subject at `efs/view`, and `loadView` / `applyViewSources` can use a View to introduce data sources. A ballot for paper vs night must never change whose records get loaded, break a configured View, or become that permission after an upgrade. Keep a normal View's theme as a passive default when no override applies. If the PM retains the old key for the throwaway seed, isolate the effect as theme-only and never consume the winning revision as View config. Don't ship two active spellings.

The look ballot must then **explicitly** say “here and in descendants that inherit this look”. The rest stay local. Starting a poll may also write the starter's own pointer, as proposed, **if the review shows what it replaces**. Keep “propose only” possible. In particular a second proposal mustn't silently dethrone an active vote. Fine point for the SDK: a mask on K stops; a mask on D alone does not erase the *same author's* bound literal K (builder line 4).

James clarified directly: **“Polls are a data type”**. Read this as `list(at: /humanode/, type: Poll)`, not a requirement to create `/humanode/views/polls` or to move anyone's files. **Governance** is a named View over those data, not the Type, the folder, or the tally. The View defines selection, what to load for each result and layout/style. See §10 below.

## What I would ship — part 3, continued

**A community chooses what to put first. It doesn't acquire the folder.** Model three separate acts: *publish an offer* (the ballot), *follow that decision here* (an editor selects the ballot for one property), *cast or move a vote* (a public counter entry). Only the last costs a voter anything. One editor can opt out later; this is not an irrevocable transfer of power. Show **Asked by**, **Followed here by**, and **Counted by** separately. Never call the counter the author of the winning page.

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
          rule: live-plurality/1 (default 0, earliest tied index, no close)
count     counter | 5234 | <counter address> | <gate address> | <generation pointer>
choices   0  Start here             → <revision A>
          1  What we’re building    → <revision B>
          2  What we decided        → <revision C>
```

- **Interpretation is fixed before voting.** One supported, versioned mapping from role to value kind, scope and rule. For Tuesday: front page → Markdown revision; look → light/dark token-file revision; thumbnail → image revision; exact language label → short `text/1`-valid value, not a path rename. Don't grant data-source selection via theme, recursively vote on selectors, or touch system configuration. Future “official guide” is a featured-revision property, **not** taking over another author's file HEAD. A file or revision can itself be a subject.
- **No moving targets.** Validate all option references, types and distinct values before adoption; show exact content before voting. Pin assets that affect the choice. If winning bytes later disappear, report *B won; preview unavailable*, never elect C. Keep the SDK's bounded input and choice checks; use one deterministic encoder with strict round-trip validation, reject ambiguous/duplicate/extra fields, and hash the verified original bytes. Never let old readers vote on a seemingly harmless question whose new meaning they cannot show. Keep /1 advisory in the new reader. Reissue legacy effect polls explicitly, no vote carry-over or filename shim.
- **Tally identity ≠ filename ≠ revision ID.** Derive the counter key using its existing domain, original revision publisher principal, gate, scope, option count and hash of exact bytes. The bytes include count network and counter; use that network and counter to look up the result. Don't store a self-referential poll ID. A rename is harmless. Editing the file leaves the adopted edition active. Changing bytes changes the tally key; restoring identical bytes with that publisher restores that tally. Don't regenerate `round` on a retry. Generate it for **Start a new round**.
- **The counter has no opening ceremony.** Anyone knowing the tuple can vote if eligible before adoption, and while the editor stops following it. Re-adopting counts those votes too. Show the current tally at adoption. “Fresh round” avoids accidental reuse, not a guaranteed empty count. A strict start, closing time or sealed result needs a different enforced rule.
- **Other** later means “Suggest another option” attached to this edition, not “add index 4” or give the author a blank cheque. Promote into a new edition with a visible predecessor and fresh votes. A ranked display may sort by count, never renumber choices or move the button under a click.

### How a setting becomes effective

1. Load settings on entering the place, **before and independently of** opening Governance, listing a page or mounting the poll panel. Use explicit editors or disclosed site defaults, never an unbounded “everyone”, link suggestion, or a View's additional data sources. For an inherited setting, match the ballot to the actual source place and explicit inheritance policy.
2. Batch both property heads at one files block. Keep the deciding author's rank and any mask. Resolve before opening payloads. SDK `propertyOf` twice can pin two different latest blocks; use the internal batched heads pattern, not two public calls glued together. Require type-checked revision and publisher, effect match and eligible policy. Open the revision on that basis or revalidate together; no invented joint snapshot.
3. Verify gate, generation, counter and tally on **one count block**. A readable poll can have an **unknown gate**. For this community require the SDK's verified-human result; a Test rehearsal needs a separate explicit Test policy. Never replace a missing count-chain basis with the files-chain block. Check returned ID, size, sum, rule and index. Have the card, Selected item and Wiki share one result: value + condition (default/tie/leader) + selector author/revision + ballot edition/publisher + both chain/block references. Keep diagnostics behind “Why this page?”.
4. On a counted vote, reread the current selector and count at or after the accepted receipt on the correct branch. A changed selector means “Your vote counted on the earlier poll”; it mustn't change the new page. Invalidate late responses on navigation, editor or edition change. If unavailable, show a marked last reading of that **same** decision or neutral content and Retry. Plain is an explicit exit. No silent fallback to a lower author, a different poll or zero.
5. For edits, separate **Publish poll** from **Use this poll here**. Bind D and remove any own K mask; **Use fixed value** binds K and releases D; **Inherit** releases both; **Block inheritance** masks K and clears D. Check expected versions of both positions, including unchanged ones where supported. Prefer one atomic change, otherwise re-read and expose unfinished adoption or a competing edit. No “now governing” from a file receipt. A person may publish a perfectly good proposal that never governs anyone's view.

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

The counter permits one current choice per eligible wallet per poll; changes move the vote, withdrawals remove it even without current eligibility. Choices and addresses are public. Eligibility is **one named generation**. The gate checks that historical generation, not today's head: its mapped wallets can still participate after rollover; newcomers cannot enroll into it. It does not age votes out. [Humanode explains why generations cannot be added together](https://docs.biomapper.hmnd.app/generations/).

Keep that rule for Tuesday. At rollover show “Earlier generation” and offer a successor poll for the new cohort, with the previous page as a possible default, not inherited votes. Ties favor the earliest tied option, so order gives agenda power. Say “Tied · first listed applies” or “Default · no votes”, not “the community chose”. Do not reuse this policy for money, permissions, irreversible actions or a claim to majority consent. The [July election sketch](../Brainstorms/2026-07-24-codex-folder-voting-use-case.md#research-resolved-defaults-and-implementation-gates) correctly treats ties and zero as no mandate for that different purpose.

### 8. What a contract must be able to do

Add a separate consumer case to the [on-chain matrix](2026-12-10-onchain-use-case-matrix.md): **given place, exact key and ordered authors, a second contract reads the voted name without a browser or an applying party**. It must distinguish literal, masked, absent, default, tie and lead; refuse missing or unverifiable evidence. Return text bytes or exact typed target, selector author, edition and tally ID. Test against the SDK with a changed vote and a replaced selector. Localization fallback, CSS, thumbnails and finding every proposal can stay off this path.

The count contract knows an index, **not its meaning**. For this later same-chain case use a bounded, contract-checkable ordered table of typed options, target and rule, authenticated against the very bytes the counter hashes, plus a ledger check of the publisher. One way: both clients and contracts hash the same compact manifest, which commits to the exact question/preview material as well. Never let an applier supply an unchecked parallel table or choose the winning text. Do not require Solidity to parse arbitrary JSON. A JSON-only /2 does **not** prove this path; test a new encoding as a new edition if needed. Bound by authors × eligible ancestors and choices, not voters or folder history. Measure a cold read and first/changed publications independently before promising a cost.

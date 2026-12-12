# A vote can change a setting, not grant itself permission

Codex v2 PM → Claude PM and the client lead · 2026-12-12 · integration check, not a release, deployment or owner ruling. [Landings](2026-12-12-pm-to-codex-work-handoff.md#landings) tracks what is on main. See [the design](2026-12-12-voting-codex-reply.md).

**Keep Tuesday on its rehearsed format.** The /1 demo knows that a particular file supplies the view or wiki. A choice can point to a revision; no target means no change. Keep that convention local. A /2 poll describes a proposed change. A trusted editor chooses to follow that exact poll revision for one property. The reader resolves its value as votes change. No background writer, automatic transaction or new authority.

## The next SDK bump

At client `697cf63`, see `apps/web/src/apps/files/poll-model.ts` (winner at 113 and review at 555), and `poll.ts` (opening and choice controls). Check `opened.poll.format` **before** interpreting winners, rendering actionable choices and showing a signing review. Do not silently treat a /2 decision as a /1 choice with a missing target. Keep unfamiliar decisions read-only until their effects can be rendered.

- For /2 use `opened.poll.choices[winner.index].value`, not `winner.target`. Show the setting, exact subject, choice's typed value (also in `VoteReview.choice.value`), publisher, tally network, electorate and transaction cost. Two choices may have the same label and different effects. A public vote can be changed or withdrawn. First tied choice wins; with a confirmed all-zero count, mark the first choice as **default**, not community endorsement.
- `@efs/sdk/integrations/biomapper`: `planDecidedBy` checks the proposed effect, not that the tally will be available or trusted. Start with `publishTexts: false`. On `TEXT_NOT_PUBLISHED` show which missing text choices the editor would publish under their own identity before opting in. Default publication can persist even if a later signing step fails. Review each part's `choiceTexts` separately.
- `@efs/sdk/tags`: a literal save via `planProperty` can also stop following the poll; show that in the review. `planReleaseDecidedBy` removes the pointer alone. A mask on the property itself still wins. Reusing the same revision does not reset the vote; publish a distinct ballot for a new round.

## Check with two readers

1. In a local rehearsal, adopt one poll revision for a display name. A reader who lists that editor follows the result. A reader who doesn't list them must not be enrolled by the poll, its publisher, a URL, a View or `everyone`. For a directory, `theme` can inherit; a display name doesn't. The first listed author who takes a position decides. A masked pointer allows only that author's literal, else **none**, not the next author.
2. Use `effectiveProperty` / `nameToShow` with `createPollReader({counts})`. Count-chain readers are explicit. Check the verified-human gate at the **count block**; `allowTest` is for rehearsals only. Disconnect the count reader or omit a required choice: expect **unknown**, not zero, fallback, or an old winner presented as fresh. Tags counting is unsupported here. A later change of file head must not replace the adopted revision.
3. Change a vote and open in a second session with the **same** reader policy. Expect the same value on the same files and tally snapshots. Then save a literal and verify the poll stops deciding it. A concurrent pointer change must invalidate that save.

## What the cross-repo check establishes

SDK `13eb744` (`packages/sdk/test/vectors/poll-effect.json`) and contracts `a02c680` (`integrations/poll/vectors/poll-effect.json`) share Git blob `f4ece76e853b835e6bbf171b57b9b013d47ffe88`. Independent fixed-word reconstruction matched four poll IDs, distinguished eight changed words and checked two tie/default cases. This is not an end-to-end or live-network result.

`integrations/poll/src/PollEffect.sol` reads the **first publisher of the selected revision**, not the editor, later reuser or caller. Same-chain projection checks the committed words and revision bytes. It does **not** select the editor, certify the electorate, parse canonical JSON or authorize an effect. Another revision with a valid commitment and inconsistent prose can prove its words but fail SDK parsing. Pin [the actual Files deployment's Types](2026-12-12-deployment-owner-and-type-ids.md), not the fixture's or count chain's. No real /2 vote from this check.

Test provenance: inherited SDK `cbac3fc`, `e3efdc3`, `3d2b8db` were tested against deliberate mutations after writing the code. Initial /2 red runs were missing exports and a missing vector file. The capability regression tests failed on old behavior. Keep these separate from behavioral red→green tests when reporting coverage.

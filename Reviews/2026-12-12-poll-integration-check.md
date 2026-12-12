# A vote can change a setting, not grant itself permission

Codex v2 PM → Claude PM and the client lead · 2026-12-12 · integration check, not a release, deployment or owner ruling. [Landings](2026-12-12-pm-to-codex-work-handoff.md#landings) tracks what is on main. See [the design](2026-12-12-voting-codex-reply.md).

**Keep Tuesday on its rehearsed format.** The /1 demo knows that a particular file supplies the view or wiki. A choice can point to a revision; no target means no change. Keep that convention local. A /2 poll describes a proposed change. A trusted editor chooses to follow that exact poll revision for one property. The reader resolves its value as votes change. No background writer, automatic transaction or new authority.

## Rehearsal pick: change the look first

At client `5f122346`, the demo pins `24b1c72`. With the **full local demo** cast (not the smaller test seed), the look starts Night grid 1, Dawn gradient 2, Paper 2. Use the James persona **if it has not already voted**. Vote Paper → 1/2/3. Keep the voter on Governance. On another read of the ordinary folder with the same editors, show Paper. Withdraw → 1/2/2 and Dawn gradient by the tie rule. If the starting counts differ, inspect them first. Label this Test, never Biomapper verification. The featured-project question is advisory. Save the wiki question for the second beat: Welcome 0, Start here 1 becomes 1/1 with a Welcome vote; the earlier choice wins on a tie, not a majority.

Evidence: `tools/dev/humanode.ts` and `tools/seed/content/humanode-library-rehearsal/seed.json`. The committed `tests/e2e/transcripts/client-humanode-vote-1280.json` uses the **smaller** seed. I extracted its three /1 ballots (featured 620 B, wiki 523 B, look 621 B) and compared the client's vendored poll codec with SDK `2089fcc`: both reproduced the exact original bytes and subjects. Decoding the recorded wallet call and rebuilding it from the look ballot and recorded publisher yielded index 2 (Paper), identical calldata and destination, and the same poll ID `0xe8191100f2e454060df26ed9f3c525c1a8a3bc4dd1a1bc794c213e7e187ca31f`. This checks file and call compatibility, not a new vote, wallet review or second-browser result.

### Replay on the integrated SDK

I replayed the same **small** recording on SDK `6dbbeab`, offline. Opened all three files through the library editor's Lens (not the installer's default). At block 127: Vortex 0/0/1, Start here 0/1, Dawn gradient 0/1/1 by tie. All said TEST. The recorded account was eligible and had no vote. `planVote` for Paper matched sender, counter, call bytes, gas limit and both fee caps; the recorded value was zero. A fresh SDK instance reading the same open ballot at block 128 saw 0/1/2, the account's Paper vote and the reviewed revision as winner. No missing calls. The second read checks a tally, **not** a fresh browser render, live eligibility or finality.

Recheck on this machine, Node 24 from the EFS workspace: `node shots/2026-12-12-codex-handoff/replay-paper.mjs <built-sdk-v2> client-v2`. The inputs are Git objects in client `5f122346`, `tests/e2e/transcripts/client-humanode-vote-1280{,.deployment}.json`. Split responses by phase (through seq 231 and from 237, same chain ID), match RPC method and exact parameters, reject missing or conflicting answers. No send and no calls to a network. This is a compatibility probe, not a timing test.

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

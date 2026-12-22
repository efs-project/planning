# Achievements inside EFS implementation plan

**Goal:** scan an event link, check in once inside EFS, share the exact receipt with a guest.
**Architecture:** [January App design](../Designs/web-client-os/app-runtime-and-direct-launch.md#january-cut-achievements-inside-efs). One lazy trusted adapter, one scriptless presentation, one host writer. Keep the existing Lit, Web Awesome, TypeScript and SDK stack.
**Scope:** [client #244](https://github.com/efs-project/client-v2/issues/244). Claude PM coordinates implementation and first review, Codex reviews integration. Local client base `07d3efb9`; record actual heads. No new chain run, merge, public deployment, permanent syntax or release authorized here.

## Global constraints and review focus

Use the [shared event, clock, evidence and gates](2026-12-21-achievement-and-home.md). No Files detour, remembered-wallet contact, executable page grants, ambient Lens changes or automatic sends. Test changed defaults, stale results on Back, failed presentation, two plans for one Award and recovery after navigation. Keep the initial 256,000-byte compressed build gate including icons. Report guest event and receipt marks alongside the existing 800/3,800 ms replay references, not as live timings.

### 1. Direct launch · client lead

- [ ] In `apps/web/src/boot/route.test.ts` add the three [link forms](../Designs/web-client-os/app-runtime-and-direct-launch.md#links-to-copy). Show the current headed route going to Files. Test invalid suffixes, unknown app, unknown or ambiguous network, numeric head, alternate default and the same D on two networks.
- [ ] Extend `boot/route.ts` app branch and `shell/apps.ts` AppLocation with an optional head. Resolve it in `shell/network-state.ts` before creating a reader. Include it in route and location equality, same-app transitions, navigate and copy in `shell/shell.ts`. Keep old call signatures usable. Share an explicit head even at the default. Keep Files paths, including `/achievements/`, unchanged.
- [ ] Add `achievements` to `apps/registry.ts` with lazy `apps/achievements/entry.ts`. Use the existing scoped mount and one reading View; own strict suffix parsing there, not in the shell. Keep the Shell's Files Lens control off this View without changing preferences. Back restores the previous subject. No global interception of Record links.
- [ ] In `boot/main.ts` defer remembered-wallet restore **before** session creation on guest App launch. In `tests/e2e/achievements.spec.ts` start once clean and once with a remembered wallet; zero provider access, no Files entry, no writer. Confirm ordinary Files boot separately. Check `pnpm check` and `pnpm build`; commit the route proof for review.

### 2. Presentation and guest proof · client + EAP

- [ ] First use a tiny inert fixture. In `apps/achievements/presentation.ts` map the selected event to one reviewed bounded document and digest. Test missing, changed and mismatched bytes, actual style rendering and teardown under packaged CSP with both player-origin configurations. No new shell permissions. A blocked illustration leaves accessible host text; an unverified event never offers Claim.
- [ ] Replace the fixture with the extracted public presentation. Put non-startup words in the lazy App. Use the same pinned verifier and reviewed [#95](https://github.com/efs-project/sdk-v2/issues/95)/[#69](https://github.com/efs-project/sdk-v2/issues/69) reader from receipt and [#199](https://github.com/efs-project/client-v2/issues/199). Reject an Award under the wrong D; change the feature and repeat. Delay Alice's result until Bob opens. Show only this event's scoped status; no association by today's controller.
- [ ] Run `pnpm exec playwright test tests/e2e/achievements.spec.ts` in the assigned slot. Preserve traces, chunk list, keyboard and phone checks, Back and deep gateway prefix. Commit guest proof separately; Achievements PM reviews actual words and flow.

### 3. Claim gate · client and SDK leads together

- [ ] Before integration map the lab's 48-row attempt table to one host operation. Compare a fixed vector to `apps/checkin/src/claim/intent.js` at `0b7c0d89`: one direct PUBLISH, exact body, account, chain, ledger, zero value, nonce, execution set, profile, empty guard and **absolute deadline zero**. SDK `b02c5131` `actions/plan.ts:468` adds a duration to block time. Even zero seconds differs. Review an explicit option with unchanged defaults; no negative offset or post-plan mutation.
- [ ] Keep one SDK writer (`planActions → review → send → reconcile`), not a Files sequence. Compare the actual requested bytes with the reviewed bytes. Test a stale account, route or network at the last wallet call, concurrent plans, crash between reservation and request, late answer, unreadable storage, reload and unresolved outcome. No bypass via generic resume, discard or a second sender. Finish the attempt outside the disposed View. Resolve the exact transaction separately from a verified Award. Missing proof keeps sending disabled.
- [ ] Return red/green cases, cost to finish, pinned artifacts and blast-radius report to both PMs. Only after existing gates: fresh claimant → guest phone by copied Award and by address → download that claimant's receipt → independent historical check. Report any missing leg. No second website as fallback.

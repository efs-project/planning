# What could still go wrong for Alice?

31 December 2026 · [Design under review](../../Designs/efsv2/byline-and-controller.md) · [Build order and owners](README.md#build-order-and-ownership) · [Starting point](https://github.com/efs-project/planning/tree/945abe4/Reviews/2026-12-31-identity-build)

**Keep one address for Alice’s public work. Let her change who can act for it.** The first build should support ordinary publication, two independent text posting permissions, revocation, a planned change of manager and optional independent recovery in one Realm. The wallet handles its own people, devices, spending and recovery. EFS enforces only the permissions it promises across apps.

Twelve independent subagent reviews informed this revision. They examined different user journeys against the same proposal. Follow-up readings caught a delayed renewal, ambiguous reader diagnostics and reuse of approval after changing how a draft would be sent. These are design reviews and local comparisons. Human usability, live wallet behavior and independent finality remain untested.

## Three different buttons

Alice borrows Lee’s tablet, loses her phone and still has her laptop. Which button should she use?

| Alice chooses | Who can do it | Result here |
|---|---|---|
| **End this session** | The person at the tablet | Close Alice’s local views, including other tabs. Reopen as a guest. Existing public permissions, submitted work and wallet sessions can survive. |
| **Remove this posting permission** | The current manager | Retire one exact EFS permission, including unused permissions. Her independent laptop still posts. Two apps sharing the removed credential lose that route together. |
| **Stop this byline** | The previously authorized independent recovery method | Suspend the manager and *all* EFS grants here. Other Realms have their own status. Restore separately with fresh approval. |

If Alice cannot tell which grant was the phone’s, the manager can choose **End all EFS posting permissions here**. Preview that even the working laptop loses its grant. Advance one reset version without enumerating every credential. Keep manager, recovery, posts and publication number. Require a new grant to reconnect. This fallback cannot stop someone who can still act through the manager wallet.

Show **Phone posting permission ended here. Check other wallet access.** A restored passkey, shared account, wallet module or new grant to the same synced key can leave the lost phone able to act. The [wallet comparison](../2026-12-31-chosen-byline/evidence.md) gives a reason to check those routes separately. If the manager itself is lost, use the independent stop. Without a usable backup, a loss warning may be all Alice has.

## What changed after review

| Complaint | Decision for the reversible build | Evidence and remaining test |
|---|---|---|
| “My first post vanished when I added a phone.” | Use the reader for the original ordinary account as well as the later managed reader. Keep one Lens position. | [Start from any one post](ROUTE.md#follow-any-one-byline). Both supplied histories passed, including missing evidence and weaker duplicates. Repeat with real discovery and partial pages. |
| “The old phone came back after an update.” | Keep a pinned path for reductions during a pause. Check the exact prior state on **granting** as well as removing access. | [Rollback, activation and delayed renewal](ACTIVATION.md#losing-a-phone-during-an-update) passed in an isolated upgrade. A deployment still needs an independently usable path through failure. |
| “I recovered and the app still says I’m stopped.” | Look up each decision by its original request. Show **Stop applied at 5. B active since 6** when both facts are verified. If offline, label current status unknown. | [Lost local replies and duplicate delivery](SYNC.md) passed in a policy model. Repeat against authenticated source history. |
| “Why is my laptop blocked by a phone I removed?” | Limit new managed requests in time. After final absence past the deadline clear only the expired attempt. Keep other attempts and unsent drafts separate. | [Two requests for the same slot](CONNECT.md). Test real journal contention and finality. The emergency stop never waits on that slot. |
| “We both edited offline. Why did it post twice?” | Show the accepted text and local unsent revision. A different request for identical text still needs review. No automatic retry at the next number. | Two independent intent examples in [connect.mjs](connect.mjs). Repeat on separate devices. |
| “I agreed to let the editor help. Why can it manage me?” | Show the actual credential and scope shared by apps. A draft, prepared action or fee sponsorship grants no posting rights. Reapprove a changed actor, fee, customer-visible effect or disclosure. | App sharing and draft changes modeled. Try a lost relay mid-stop. Require proof of application before claiming success. Document payer dependence if a replacement cannot submit. |
| “I declined the move. Why are our accounts linked?” | Both parties privately agree to the precise association and audience before a cooperative client makes a revealing request. Final acceptance remains separate. | [Disclosure examples](CONNECT.md). Test real provider calls on cancel, rejection and timeout. Anyone can name an address publicly. A nomination never proves consent. |
| “My old backup can still take over.” | Before enrollment, transfer and restoration show who can stop, appoint and replace recovery. A successor sees the inherited policy. | [One backup](SYNC.md) exposes a real exit problem below. Test refusal as well as loss. |

## The hardest remaining decision

Alice chooses C for recovery. Years later she moves to B and C is an old employer, a former partner or a discontinued service. In this comparison **C can still stop B and, with a willing successor, replace itself or restore someone else**. A manager acting alone cannot replace C. Distinct wallet addresses do not prove independent custody. If C disappears, Alice can keep publishing while she has her manager. If the account was already stopped she can remain locked out.

Keep recovery optional. Show when control of C was last checked, privately offer a new check and distinguish configured, recently confirmed and unavailable. A successful check today cannot guarantee future availability. Offer a separate profile without contacting C. Explain that this does not move old work or remove C.

**Recommendation before lasting enrollment.** Compare the single backup with an independent replacement path Alice names in advance, including one supplied by her wallet. Require the alternative to work while C is unavailable, preserve the independent stop through a competing manager move and show exactly who else gains power. Try a stolen manager and an unwilling backup in both orders. A manager-only bypass would take away the protection Alice selected. Keep this choice open until exit, disclosure and lockout tradeoffs are explicit. No compulsory second backup or time-based takeover follows.

**[What the first exit comparison found](SYNC.md#can-alice-leave-a-recovery-relationship).** A previously named standby could replace C even after C passed the role to D. If D had already appointed a manager, that manager could still publish. An explicitly authorized replacement with a simultaneous stop closed that interval in the model. It also gave the standby power to suspend Alice and arrange a later takeover. Prefer a rehearsed wallet-managed exit where it can provide the same protection. Keep extra EFS succession machinery outside the first build.

## Checks still owed by consuming apps

- **Shared and accessible devices.** Follow the [connect checks](CONNECT.md#before-someone-uses-this-on-a-shared-device). Try two identically named accounts, a screen reader, an old backup and a second user. A private hint identifies a candidate only. It confers no access.
- **A former name.** Alice moves to B. A’s ENS still displays a name she cannot change. Preview the effective guest label, including when [the existing ENS-first order](../../Decisions.md) wins. Compare an explicit, current byline preference for a self-label or address-only display on old posts and the home. Keep ENS available on deliberate inspection. Bob’s own labels remain his. The [display comparison](connect.mjs) leaves the existing order intact pending owner review. A preference cannot remove public history.
- **Lenses.** Test search and direct links against the same reader’s exact filing mask, reveal choice and incomplete pages. Keep separate historical occurrences discoverable. Changing the posting identity cannot silently adopt a saved public Lens. See [Lens scope](../../Designs/efsv2/lens-spec.md) and [coverage](../2026-12-31-lens-presence/boundary.md).
- **Following a curator.** Show **control changed** in the inspection view when supported. Compare A → B → A between visits with the same name and an omitted middle decision. Show continuity unknown across the gap. Keep priority and omit B’s personal feed. Earlier byline credit survives. Neither a reinstatement nor a death or family handoff establishes who typed a post.
- **Leaving a team.** Changing a signer inside a smart wallet can leave both wallet modules and EFS grants in place. Check a fresh request on each after offboarding. Show which remain active and which cannot be checked. A label such as “moderator” from Bob is separate from a current appointment and from authority for a historical action.
- **Council seats and votes.** Give A and B separate seats, then have B manage A. Require each [council](../../Designs/efsv2/community-publishers.md) to enforce its own independence rule at use. Two Principals alone cannot establish two independent approvers. Compare a [vote with incoming delegations](../../Designs/efsv2/living-elections.md) before and after a publishing stop. Report unknown voting status unless checked separately. No retraction, transfer, private-file access or payment redirection follows.
- **Availability over decades.** Preserve a distinct authenticated control history even at publication zero. Repeat a staged exit during unrelated stops. Prove the live book survives without a global per-user scan or an endless restart of review. A restored copy, matching counters or two matching endpoints cannot establish continuity. Reopen on a new machine with the operator gone.

## Complexity to leave out

Start with **no posting grants carried across a manager change**. Show that cost first. Reauthorize the laptop explicitly. Retaining selected grants is a later comparison for users who actually need it. Ordinary single-device removal still preserves other grants. For compatible wallets compare a jointly authorized move applied once against a stored two-step offer. Both must handle cancellation, a competing proposal and intervening control changes. Neither can delay an emergency stop.

Keep cross-Realm delivery as a separate experiment, ordinary names changeable and device nicknames private. This review adds no global directory, guardian service, permanent Lens filter, username registry or account merger. [A1 and A2](../../Designs/efsv2/freeze-register.md) remain open.

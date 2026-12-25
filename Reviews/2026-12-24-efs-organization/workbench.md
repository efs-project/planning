# An EFS workflow you can rehearse without bots

**24 Dec 2026, Chicago · [Model](operating-model.md) · [Existing GitHub evidence](github.md) · [Retirement sequence](cutover.md).** Read-only GitHub API snapshot; views below are a prototype, not new live state. Counts will move.

## What the queue actually sees

Enumerated all pages of `GET /repos/efs-project/{repo}/issues?state=all&per_page=100` for the three v2 repos. Partition by repository and number; distinguish PR from issue via `pull_request`, merge by `merged_at`, not “closed.” Compared the open non-draft set with an independent [search](https://github.com/pulls?q=is%3Apr%20is%3Aopen%20draft%3Afalse%20repo%3Aefs-project%2Fclient-v2%20repo%3Aefs-project%2Fsdk-v2%20repo%3Aefs-project%2Fcontracts-v2%20sort%3Aupdated-asc).

| All 452 records | What a person can infer |
|---|---|
| 96 open issues, 48 closed issues | Check outcome and closure reason. Neither status identifies a live writer. |
| 6 draft PRs, 3 open non-drafts | Search agreed exactly: [SDK 64](https://github.com/efs-project/sdk-v2/pull/64), [client 30](https://github.com/efs-project/client-v2/pull/30), [client 258](https://github.com/efs-project/client-v2/pull/258). All dependency updates. No visibility into local product branches. |
| 230 merged, 69 closed without merge | Merged describes code, not a release. [Client 239](https://github.com/efs-project/client-v2/pull/239) was closed unmerged. A board can [default either outcome to Done](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations). |

### One view for James, one for reviewers

**Outcome view now:** [#244](https://github.com/efs-project/client-v2/issues/244) is the integrated test. Keep the native-app clarification and [current acceptance evidence](../2026-12-24-receipt-continuity.md) ahead of stale prose. No new umbrella issue. Ask “can someone else verify it?” before asking “how many tickets closed?”

| Existing work | What to show | What could proceed separately |
|---|---|---|
| [SDK #95](https://github.com/efs-project/sdk-v2/issues/95) → [#69](https://github.com/efs-project/sdk-v2/issues/69) | Snapshot and coverage for the relevant read; show the exact record/admission join at one verified block. | Inventory and UI checks don't all wait for #95. Don't mark an entire repo blocked. |
| [Client #199](https://github.com/efs-project/client-v2/issues/199) + #244 | Guest by address and receipt sees the same Award on a phone. Separate shell and lab are insufficient. | Content can prepare guide and earlier citation independently of publication. |
| [Contracts #70](https://github.com/efs-project/contracts-v2/issues/70) and [#201](https://github.com/efs-project/client-v2/issues/201) | Recover the original saved receipts after change and host loss. | Recovery without a saved copy is a distinct owner question. No automatic new requirement. |

**Reviewer view:** open the PR search, then compare with the outcome's named local branches and blockers. Verify actual head, checks and outstanding reviews before choosing work. No auto-claim. A design comment under a shared login is not a formal independent approval.

**Only if this misses work:** trial one [organization Project](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects), same issues, not another board to retype. Table by outcome and next proof; review view by oldest non-draft; exception view for missing evidence or owners. Use existing [types](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-fields) where available: Bug for reproduced regression, Feature for new behavior, Task for bounded verification. Prefer links over new labels. Use a [dependency](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies) only when the other item really prevents completion. Use a repo milestone for an agreed delivery set, the roadmap for cross-repo review dates. Review by candidate, release by authorized evidence. A date never grants permission. Confirm available access and defaults before proposing any writes.

### Test the route before automating it

A local in-memory classifier replayed the record states above, then **10 synthetic cases** with placeholder heads and scope, all as expected. This tested the distinction, not webhook reliability, CI results, review quality, deployment or actual assignment. Reproduce the cases by changing one clean open candidate at a time:

| Inject | Expected suggestion |
|---|---|
| Incomplete response / stale snapshot | Unknown in both cases, refresh before deciding. |
| Different repo / superseded head | Stop wrong target / discard old event. |
| Duplicate notification / draft | Quiet / keep with writer. |
| Request to lift authority / earlier review head | Check independent owner decision / review the delta. |
| Closed without merge / merged | Inspect reason / record code state only. |

If later authorized, suggest a reviewer by affected guarantee and confirmed availability, not file suffix alone. Reread live record, decision source, required checks and exact reviewed dependencies; key repeated observations by repo ID, item, head and relevant state. New evidence on the same head can matter. Untrusted issue text cannot grant capability. No automatic assignment, closure, invocation of untrusted code or public output. Stop the experiment if it needs a second reporting pass.

## How many old links could point to new work?

Same API, six repos. Pair by number inside each legacy/successor pair, then require same kind (issue vs PR) and compare returned IDs. This models **possible collisions**, not observed redirects.

| Pair | Old records | Same number in successor | Same kind and number, different ID |
|---|---:|---:|---:|
| contracts | 79 | 66 | 34 |
| sdk | 37 | 37 | 33 |
| client | 2 | 2 | 1 |
| Total | 118 | 105 | **68** |

At planning `1e96ef0`, 11 literal legacy GitHub `/pull/N` or `/issues/N` occurrences in tracked Markdown, eight distinct targets. Six occurrences across **four distinct PRs** already have same-kind counterparts: contracts 19, 24; sdk 10, 37. Contracts 42, 59 and 64 switch kind; 75 had no counterpart. Rerun on the final tree before any cutover; this review itself adds citations. This narrow sample excludes relative paths, branch names, blobs and shorthand. [GitHub's rename guidance](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository) rules out depending on redirects after name reuse. Hosted actions also need separate handling.

### Cutover control sheet

Inspected the workflow listings and default trees on Dec 24. Paths are still the original paths. The API also listed dynamic Dependabot entries on client-v2 and sdk-v2; don't mistake those for tracked YAML.

| Surface | Before allowing a move |
|---|---|
| Legacy client `85796b33`, sdk `2a80dbf7`, contracts `da83a14f` | One, two and one tracked workflows. Contracts' API also listed a walk-away workflow absent from that main tree; reconcile its trigger/ref. [SDK manual release](https://github.com/efs-project/sdk/blob/2a80dbf7/.github/workflows/release.yml) requests OIDC. Verify [npm's configured repository and workflow](https://docs.npmjs.com/trusted-publishers/) with its owner; YAML isn't evidence the trust exists. |
| Successor client `caea2f6f`, sdk `59327827`, contracts `92adebed` | One, three and two tracked workflows. Exercise the scheduled SDK compatibility and manual release dry-run paths and contracts rehearsal in a separately approved test. Verify active permissions and pinned sources. |
| People and tools | Match role ID → existing display alias → repo ID → current branch before testing a new alias. Preserve old trailers. Check scheduled job inputs, bridge targets, local workspace guides, external runners, pinned links and infrastructure separately. Guest-facing EFS naming can precede repo moves. |
| Exit | [SDK #37](https://github.com/efs-project/sdk/pull/37) was a draft; the legacy contracts repo had five open PRs. Have the v1 owner disposition outstanding work, prove the historical reader and name support ownership. No implied merges. Follow [the staged preflight](cutover.md#order-of-work-if-authorized) only on fresh approval. |

Not verified: external clones, provider trust settings, every automation, branch protection, package access, archive support, hosted site cutover or any name reservation. Don't merge a bulk rewrite ahead of the move.

# The unchanged README test

18 Dec 2026 · @pm · #kind/research #topic/efsv2 · [Decision brief](README.md) · [Evidence G/M/D/R](cases.md)

**What was run:** public URL checks and a Git comparison. **What was not:** no EFS edition publication, second-reader replay, destructive outage, migration, latency test or customer study. The protocol below is a proposed way to find out whether the extra machinery is worth it.

## Two controls anybody can check

### 1. A successful redirect can change the right answer (R1)

On Dec 18 a GET on each of these **1.3.2** URLs returned a **301** followed by a **200** at a different edition:

| Saved URL | Final destination |
| --- | --- |
| [FAQ](https://pika.readthedocs.io/en/1.3.2/faq.html) | [latest/faq](https://pika.github.io/pika/latest/faq/) |
| [examples](https://pika.readthedocs.io/en/1.3.2/examples.html) | [latest/examples](https://pika.github.io/pika/latest/examples/) |

Ask **can I share the connection across threads?** The [1.3.2 source](https://github.com/pika/pika/blob/b17a3ba2058f6b073ba49e870b419e20184454b1/docs/faq.rst) advises a connection per thread with a narrow callback exception. The destination recommends a multithreaded `Connection` wrapper, not an export of [that version's package](https://github.com/pika/pika/blob/b17a3ba2058f6b073ba49e870b419e20184454b1/pika/__init__.py). The new answer may be right **for the new version**. We compared source at the release with the present destination, not an archived rendering. No user injury or general RTD defect inferred.

```sh
curl -sSL -D - -o /dev/null https://pika.readthedocs.io/en/1.3.2/faq.html
curl -sSL -D - -o /dev/null https://pika.readthedocs.io/en/1.3.2/examples.html
```

Record redirect chain **and answer** on recheck. A status monitor alone would miss this. A plain redirect map preserving versions could fix it. An EFS link cannot take over an old domain.

### 2. Same page, different manual (our own SDK)

Two adjacent [A](https://github.com/efs-project/sdk-v2/tree/bc5289648807a84cf784d752992c77d150d22068/examples/getting-started) and [B](https://github.com/efs-project/sdk-v2/tree/aa925ae93d35bfd899a92e9c7df1f252cc0d04a4/examples/getting-started) Git snapshots, not named releases. From a full sdk-v2 checkout, read-only:

```sh
before=bc5289648807a84cf784d752992c77d150d22068
after=aa925ae93d35bfd899a92e9c7df1f252cc0d04a4
git ls-tree -r "$before" -- examples/getting-started/
git ls-tree -r "$after" -- examples/getting-started/
git diff "$before" "$after" -- examples/getting-started/
```

| Member | A Git blob prefix | B Git blob prefix |
| --- | --- | --- |
| README.md | `7f122daaacfd` | `7f122daaacfd` |
| index.mjs | `1bf463ce77af` | `d94b22e571e3` |
| copy.mjs | `7ca99b1766d2` | `5eae42122123` |
| package.json | `094752e7f76d` | `094752e7f76d` |

The README links to **both** changed files. Ask **does ALREADY_ATTEMPTED with a twin mean my exact save is already in flight?** In A, the copy treats it that way. In [B's diff](https://github.com/efs-project/sdk-v2/commit/aa925ae93d35bfd899a92e9c7df1f252cc0d04a4), another save might just share a part. The example asserts `same-save`; the message distinguishes `shared-part`. Do not give A's advice as current. These are Git object names, **not** EFS identifiers. The four files are reading material, not a runnable distribution.

A Git tree already solves relative resolution here. The EFS failure to guard against is a correct README hash with children looked up under the **reader's current folder**. Attribution to a file alone does not determine the directory or edition in which it was cited.

## Run the same exercise twice

First, no migration, no new signing authority and no network writes. Use the trees above in disposable fixtures, local identities and synthetic art. One person prepares; another, with a cold reader, follows only the supplied links. **Run the conventional control first.**

1. **Git/static control:** pin source and tools, sign an annotated tag and a manifest of each built export (including generated pages, assets and an offline index). Serve versioned paths, ordinary redirects, a movable current pointer and local search. Let two communities publish independent signed selections and errata in portable feeds. A catalog can cache them; let a replacement consume the same feeds.
2. **EFS candidate:** publish the same logical reading sets in a local fixture via existing File/revision mechanisms where feasible. Try an exact ordinary index file listing relative names and pinned members before considering any shared Type. Read with a walletless client and a separately implemented reader. Reuse the static generator, artifacts and search if useful. If a step needs a mock, log the boundary; do not score it as an EFS pass.
3. **Fair inputs:** both get the same bytes, retention effort, public trust roots, publisher and community starting points, plus their documented protocol/bootstrap information. Include the cost of maintaining those inputs, deployment, keys and discovery. Neither side gets a hidden list of expected answers. If a new curator must be introduced out of band, count that for either side. No need to shut off a real host; omit a copy or switch off a test adapter.

A *reading set* here is the finite material the editor says belongs to the edition. Distinguish entry page, included local files, deliberate external references and explicitly omitted interactive content. Do not crawl the whole web or execute embedded code. If a citation promises identical historical rendering rather than the same answer and assets, also keep the built rendering and its dependencies. A source hash alone does not make that promise.

### Smallest useful round: four observations

| Step | Set up | Pass condition for both systems |
| --- | --- | --- |
| 1 · Cite | Save an exact A citation and a follow-current link. Publish B. Warm the cache with B, then repeat in the opposite order. | The exact reader reaches A's two code blobs; current reaches B's, even with the identical Markdown. The user can identify the active version, author and what is fixed. No silent mix. |
| 2 · Reuse | A second curator adopts A; the first follows B. A third party offers a correction to A. Change the visitor's Lens, then open a direct citation. | Same original remains reachable. Show the correction as someone else's assertion, never promoted by tagging alone. Distinguish author, selector and reader. A link does not change stored trust. Unknown or conflicting status is visible. |
| 3 · Exit | With original host and convenience index absent, give a new reader the independent copy. Substitute a B member into A at one location; later remove every copy of one member. | Reject the substitution and recover the exact bytes from another holder if present. With none, name the missing member and keep readable parts. A verified reference is not evidence of availability. Report stale or unavailable discovery separately. |
| 4 · Continue | After the original team stops publishing, one community issues C with a corrected example. The other keeps A. Start a new client without the old private DB. | Find and inspect C through the declared starting points, understand who backs it and opt in without the old team's key. Do not impersonate the original or overwrite A. Record who had to set up or update the directory of feeds. |

**The deciding observation is step 4**, not whether we can hash a file. If both solutions work equally well, use ordinary publishing. If EFS needs a manually maintained exclusive index, mandatory publisher approval or unexplained trust in a gateway, that fails the claimed advantage. If neither side has a trusted route to a new contributor, mark discovery **unknown**, not absent.

### If that works, try these variations

| Failed task | Perturbation | Inspect beyond HTTP status |
| --- | --- | --- |
| G1, G2, M3, M4, R1, R2 | Move and split a chapter. Reuse its slug for unrelated content. Rename a heading twice, then restore the old path. Leave one external host beyond our control. | Exact citation resolves inside its old edition; moving links disclose destination, conflict or retirement. No guessing by heading or pathname. Check fragments in a real reader, not just at the server. |
| G3, G5, G6, M2, R6 | Supply a local diagram through Markdown and a component, plus an external image and one unsupported widget. Change only the diagram; open offline. | New edition even if prose is identical. Include, omit with explanation, or explicitly label external. Preserve alt text, table meaning and a safe static fallback. Do not mirror unlicensed media or silently fetch outside dependencies. |
| G4, M1, M3, M5 | Finish A after B, retry B, then submit a correction based on A. Move the target while review is open. | No rollback by completion time. Compare source, preview, export and guest-opened edition. Highlight changed dependencies; reattach a suggestion only with evidence or review. Keep private previews out of public history. |
| D1, D2, R3, R4 | Publish a warning about only one old edition without rebuilding it; supersede the warning. Make the correction service unreachable. | Keep original bytes. Show who issued the warning and its scope. Missing fresh information is not proof that there are no corrections. A third party cannot silently change official text. |
| D3, D4, R5 | Partially translate A into Arabic. B changes only a diagram or code sample. Use mixed-language links under a URL prefix, on a fresh load, from search and offline. | Expose actual locale and applicable source per section, including dependencies. Flag review needed, not necessarily mistranslated. Distinguish a search fallback from matching the requested version. Test navigation in both directions. |
| M6, D5, D6 | Include a webhook not under paths and a default hidden behind a tab. Ask a human, a text-only agent and search the same question. | Compare required fields, default, source and edition, not identical layouts. An unsupported representation says incomplete. Keep generation cost separate from publication cost. |

**Record per attempt:** input link and requested behavior; reader version, cache state, known trust roots, connectivity and basis; expected versus observed edition, member digests, destination, section, language, answer and attribution; who learned about the correction and how; missing evidence; manual steps, services, retention, fees and maintenance owner. Save the first wrong answer, not just the final successful rerun. Report correct, wrong, explicit partial/unavailable or not run per cell. Count editing and reading burden separately. No numerical go/no-go threshold is implied.

Use [EFS's own guides](../2026-12-15-efs-docs/README.md) first, the [multilingual cases](../2026-12-15-efs-docs/international.md) for review, and only synthetic layouts modeled on the [public route inventory](../2026-12-15-humanode-docs/routes.md) until authorized material is available. [Spring archive exercise](../../Brainstorms/2026-12-17-pm-archive-readiness.md) can reuse the missing-copy and handoff cases.

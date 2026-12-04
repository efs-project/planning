# v1 → v2 migration prototype: /whitepapers

**Status:** reference. A local-only prototype by the v1 SDK dev, copied here by @pm so the findings survive. The source repo `../experiments/v2-seeder-prototype/` (local commit f5933ab; this text is unchanged since 43a5b4e) is not pushed anywhere; the `results/` files and scripts it cites live there. Nothing in it is a ruling. The decisions it needs (authorship, contentHash, inline vs external, tag target) are open questions for @james.
**Related:** [[Reviews/2026-12-04-v1-v2-parity-matrix]].

#status/reference #kind/review #repo/sdk

2026-12-04. This prototype reads one real v1 folder from live Sepolia, read-only, and writes it into a local v2
fixture with the v2 SDK. It then reads every byte and record back.

It is a prototype, not a migration tool. It is local only: nothing was sent to Sepolia, nothing was uploaded, and
no gateway was read.

## The run

| Step | How | Result |
|---|---|---|
| v1 read | `inventory-v1.mjs`: the v1 SDK (sdk origin/main 3d643e4, packed) against publicnode Sepolia. No account and no wallet. | 40 files in `/whitepapers` under the Explorer's content Lens `0x11Cb…9912`. 1,182 `eth_call` + 2,582 `eth_chainId`, nothing else; 167 s. → `results/v1-whitepapers.json` |
| bytes | The local `content` checkout, checked against what the chain claims. | All 40: size = the v1 `size` property, keccak256 = the v1 `contentHash`. 27 also match the sha256 inside their raw IPFS CID (`bafkrei…`). The other 13 are over 256 KiB, with dag-pb CIDs (`bafybei…`) that cannot be recomputed without the UnixFS importer's settings. |
| v2 write | `migrate.mjs`: the packed v2 SDK (sdk-v2 5046ab4, contracts-v2 b2b7e21) into `@efs/fixture` (anvil, Osaka, Prague fee schedule). The migrator is anvil account #1. | Three copies:<br>• inline, the bytes on chain: 40 files;<br>• external, the v1 IPFS location: 40 files;<br>• 59 tag statements over 16 topics. |
| verify | List both folders and open every file. | All asserted and passed:<br>• both listings match v1 (name and size);<br>• every inline file `readBytes` VERIFIED, with sha256 = local and keccak = the v1 claim;<br>• every external record has the right sha256, length and `external` layout;<br>• `lensTagsOf` shows the 59 tags with v1's weights.<br>The external locators were not asserted in the run. Checked afterwards from the recorded read-back: all 40 equal the v1 mirror URIs. |

Rerun it: `node inventory-v1.mjs` (reads Sepolia; set `SEPOLIA_RPC` to use another endpoint), then `node migrate.mjs`
(local only). The results in `results/` came from the scripts as they were just before commit 5c8788b. That commit
only stops a v1 name, which is chain data, from ever becoming a local path; it changes nothing for this manifest.

**Scope.** Every v1 read here is scoped to one Lens, `0x11Cb…9912`. Records by other attesters in the same folder
would not show, and the report says nothing about them.

## Moves cleanly

- **Names.** All 40 names copy byte for byte. None is refused by v2's name rule, files-name/3: none contains
  `# ? % / \ < > " | : * ;`, ends with a dot, or is over 255 B. *A folder of arbitrary v1 names would need the
  rule below.*
- **Bytes.** Inline, every file reads back byte-exact and VERIFIED, and its keccak256 equals the v1 `contentHash`.
  The proof runs from the v1 chain claim, through the local bytes, to the v2 read.
- **Media types.** v1 `contentType` (a PROPERTY) becomes v2 `mediaType` (a revision field), 40 of 40.
- **Size.** v1 `size` (a PROPERTY, a decimal string) becomes the v2 revision length, which v2 derives from the
  bytes. All equal.
- **Folders.** The v1 folder ANCHOR becomes a v2 files-directory/1 folder, with one entry per file. v1 had no
  Overview here (`fs.overview` → `none`).

## Needs a rule

1. **The `contentHash` form (the 67 legacy keccak claims).** All 40 files here carry v1 `contentHash` as a bare
   32-byte hex keccak256. v2 keeps only sha256, so **a migrator must hold the bytes to migrate a file at all.** It
   cannot turn one hash into the other.
   - *Proposed rule:* fetch the bytes from a v1 location. Migrate them only if they match the v1 keccak claim and
     size, then publish their sha256. Never carry keccak into v2.
   - Fetching is an outside read, so under the ruling of 2026-12-03 it needs the person's click, or a migrator
     run by the project.
   - **The v1 SDK already treats these claims as malformed.** A bare 64-hex digest is the superseded ADR-0006
     form. Because it does not say which algorithm, v1's verifier reads it as `malformed-claim` (`content/hash.ts`),
     and v1's own `fs.read` cannot verify these 40 files either. (`fs.info` does not read `contentHash` unless asked
     with `fields`, and reports `verified: unchecked` by design.) Only the keccak test against the bytes, done
     here by hand, ties the claim to the content.

2. **Mirrors and other locations.** Each v1 file has one MIRROR, `ipfs://…`. v2 can keep it as an external
   location (`ExternalContent`, files-external/1). All 40 kept the v1 spelling. The rules needed:
   - **Inline or external?** Inline copies prove the bytes on chain but cost a great deal, as the table below
     shows. External copies cost one part per file but depend on IPFS.
   - **`verify`.** `true` reads the location through a gateway before planning, which is an outside read. This
     run used `false`, which publishes a location nobody has read in v2.
   - **dag-pb CIDs.** For 13 files the CID cannot be checked against the bytes locally.
   - **Non-IPFS mirrors.** v2's external locators accept `ar://`, `bzz://`, `https://` and `web3://` too, so any
     v1 mirror can be kept. The rule to write concerns a `web3://` mirror: it names a v1 store contract on Sepolia.
     Should a v2 record point at a v1-chain location, or should those bytes be copied inline? None occurs in this
     folder.

3. **Tags and weights.** The run asked about every (word, file) pair the content manifest names: 59 pairs. All 59
   were on the file's DATA (definition `/tags/<word>`, weight 1) and none on the file ANCHOR. TAGs the manifest does
   not name were not looked for. They became v2 `planTag(topic [word], the file, number)`. The rules needed:
   - **Target.** A v1 TAG names one DATA, which is a content version. This run tagged the v2 file (its subject),
     which follows later edits. Tagging the revision instead would be faithful to v1 but goes stale on the first
     edit.
   - **Weight → number.** v2 takes 0 … 65,535 for yes and −1 … −65,536 for "not this". A v1 weight outside that
     range, or a negative v1 weight, needs a stated mapping. All weights here are 1.
   - **Words.** v1 definitions are anchor names. v2 topics are words that must pass its grammar and fold. The
     packed SDK's default fold is still the interim `efs-sdk/fold/interim-ascii-1`; NFKC_Casefold is ruled but not
     in this pack. A v1 tag name with capitals, or one the grammar refuses, changes or fails. All 16 here are
     lowercase ASCII and passed.
   - **Discovery.** v1 cannot list "every TAG on this target": its index is keyed by (definition, attester,
     target schema). The migrator needs the list of definitions. This run asked about each tag the content
     manifest names. `/tags` under the content Lens lists 45 definitions (`results/v1-tags-listing.txt`). A
     migrator without a manifest must ask about every definition for every file.

4. **Properties.** Here only the reserved three exist (`contentType`, `contentHash`, `size`), and each becomes a
   revision field. Custom v1 properties would need a mapping to v2 PROPERTY statements (`propertyAction`). Their
   key namespace and value encoding are a rule to write; this folder has none to test.

5. **Large files.** v2's planner refuses more than 64 parts (about 1 MiB) by default (`TOO_LARGE`, "store large
   files externally"). Two files are over that limit: `uniswap-v3-core.pdf` (1.5 MB) and `polkadot.pdf` (4.1 MB).
   Raising `maxParts` copies them, which is a planner default, not a chain limit.
   - *v2 SDK gap:* the default refusal does not say how many parts the file needs: "1500865 bytes need more than
     64 publications (store large files externally)". The recorded run sets a generous `maxParts` up front. An
     earlier run (not saved) raised the limit too little and was refused with the count, but only in prose:
     "267 publications; the limit is 264".

### What a full inline copy costs

These are model gas figures on the Prague schedule. Sepolia now prices state under Glamsterdam, which costs more
per new byte; this run did not measure that.

| | Parts | Model gas |
|---|---|---|
| All 40 inline | 969 | 12.09 B |
| The 38 files ≤ 1 MiB | 604 | 7.45 B |
| `polkadot.pdf` (4.1 MB) | 267 | 3.40 B |
| `bitcoin.pdf` (184 KB) | 13 | 155 M |
| `bitcoin.md` (1.3 KB) | 1 | 3.3 M |
| All 40 external (`verify: false`) | 40 | 88.0 M (2.2 M a file) |
| 59 tags (16 topics) | 16 | 34.9 M |

For the inline files the review's prompt count equals the part count, both sequentially and with an atomic batch
(969 each): content parts each fill a transaction. Prompts were not recorded for the external and tag writes. Each
was planned and sent on its own, so this run does not show how far batching would combine them.

## Can't move: authorship

**In v1, everything in `/whitepapers` that the content Lens shows was written by
`0x11CbE1b619bb9fe79e2F4C22c9A62412b3E79912`.** That is the Explorer's `EFS_CONTENT_LENS`, which it puts in every
visitor's default Lens list.
- Read one attestation at a time: the folder ANCHOR, and for each file its ANCHOR, DATA and placement PIN.
- Lens-scoped, so that attester's by construction: the PROPERTYs, the MIRROR and the TAGs. Each PROPERTY's own
  attestation was not read.

**In v2, every record is written by the migrator** (`0x7099…79C8`, the principal the writer signs as). Opened with
the v1 author's Lens (`mineFirst(0x11Cb…)`), the migrated file is `ABSENT_PROVEN`. One file was opened this way
(`binance-bnb.md`). Every migrated record has the migrator as author, so the others follow, though they were not
each opened. A Lens keyed on the content account sees none of the migrated copy, and that is how the Explorer shows
this folder to a fresh visitor. Only a Lens naming the migrator does.

What preserving authorship would take:

- **The author's own key runs the migration.** Only this keeps it fully. For `/whitepapers` the author is one
  project account, so it is practical: the migration runs as `0x11Cb…9912`, and its v2 records are that account's
  statements. Key custody is James's; this prototype touched no key.
- **A bounded session-key grant from the author** (allowed by the ruling of 2026-09-03). The author approves once,
  not once per record. This works only if v2 records the granting principal as the author. This prototype did not
  check that, because the packed SDK's writer here is the direct EIP-1193 profile.
- **Not by replay.** Replaying would need a detached signature for every v1 record, an EAS delegated attestation;
  this prototype did not look for any. Even such a signature is an EAS authorization, not a v2 one: v2's kernel
  takes the record's author from who sends it, or from a grant.
- **Trust, not authorship.** Readers or the client could add the migrator to their default Lens. That moves trust
  to the migrator; it does not make the content the original author's.
- **Evidence, not a signature.** The migrator could attach a provenance property to each file: v1 chain, DATA UID,
  attester and keccak. Anyone could check it against Sepolia and the bytes. It remains the migrator's claim.

For content by third parties, only the first two apply, and each author must act. A crowd migration cannot carry
other people's authorship.

## Findings for the SDKs

- **v1 reads every legacy `contentHash` as `malformed-claim`.** See rule 1. No v1 reader can verify these 40 files.
- **v1 Lens types are inconsistent.** `fs.*` take `Lens | Address`; `mirrors.list` and `graph.tags.list` take
  `Address | Address[]`, and `props.list` takes `Address`. A `Lens` passed to `mirrors.list` threw `TypeError:
  attesters.map is not a function` (seen in a probe run, not saved), with no `InvalidArgument`. The source agrees:
  `lensList` hands the Lens object to `.map`.
- **v1 `fs.info` on a folder path reports `exists: false`** (here, a folder of 40 entries). It is a file verb, so a
  migrator must not use it to test whether a folder exists.
- **v1 makes about 2.2 `eth_chainId` calls per `eth_call` on reads.** This is already in follow-ups.md ("About 18
  `eth_chainId` calls per transaction").
- **v2 `TOO_LARGE` does not say how many parts the file needs.** See rule 5.
- **v2 external content keeps the v1 locator spelling** (40 of 40). `verify: false` is needed to stay free of
  outside reads.

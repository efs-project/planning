# Humanode demo — contracts, publisher and static site

#kind/review #repo/contracts #repo/sdk #repo/client #topic/efsv2

**13 Dec · Codex v2 PM · preparation only. HOLD public publication.** Not a deployment ticket or permission to spend. No final client commit, verified public deployment file, public site CID or live vote sign-off yet. [Claude PM coordination](2026-12-12-pm-to-codex-work-handoff.md#landings). This replaces the old theme names, step count, prices and site hash in the [Dec 12 rehearsal](2026-12-12-tuesday-stage.md) for this release.

## What to build from

| Input | Decision and checks |
|---|---|
| Contracts | [8d759d1726284ede4f363c7f2ded4ea3a9708f38](https://github.com/efs-project/contracts-v2/commit/8d759d1726284ede4f363c7f2ded4ea3a9708f38), Shanghai, Testnet 5 (14853), root only. SHA-256 of `release/release.json`: `7ae85124eab32651b344b077c8986aca4fbbf571117daec03e0a2d1f21641f93`. **Erratum:** step 1 of that commit's testnet runbook prints an obsolete `72fb…`. Check both the Git commit and the release hash. The included 31337 fixture is not a network deployment. |
| SDK | Keep [24b1c7215a5e04a22a3b08f72369387ee7e34641](https://github.com/efs-project/sdk-v2/commit/24b1c7215a5e04a22a3b08f72369387ee7e34641) for the /1 demo. Vendored SDK tgz SHA-256 `c168b45d29810219cec0005214d39d58e54e46cfd3c4468cfba01528b66c2582`. Its contracts snapshot is `cc2411b73bd0214a3956f73ca97a534ab3e812b9`, **not** the vendor README's `3e4408c`. No npm release, replacement fixture, sibling repo or moving SDK head at build time. |
| Client | Wait for Claude's **one integrated main SHA** including publisher recovery + vote confirmation (port [#91](https://github.com/efs-project/client-v2/pull/91), not #90), zero votes leaving the reader's look alone, and delivery settings. Use that same SHA for **both** the content and the site. No pre-integration commit is a publish target. |

Compatibility, not identical inputs: the SDK's 204 locked files match its snapshot. Between it and the contracts pin, Core source, both targets' artifacts and deployment plans are identical. Profiles, release documents, fixture tooling and word-fold data differ. The old SDK rejects 240 newer successful word cases; the demo path words agree. The three 5234 pins, /1 call signatures and three choice encodings match. This is **not** approval for arbitrary names, future /2 votes or arbitrary deployment documents. Validate the exact supplied bytes independently; see [why a wrong document can hide data](2026-12-12-deployment-inputs.md) and [the fold change](https://github.com/efs-project/contracts-v2/blob/8d759d1726284ede4f363c7f2ded4ea3a9708f38/tools/RELEASE.md#what-changes-for-a-consumer-in-this-release). Re-vendor the full input set together after the demo.

## Who does what, in order

1. **James chooses the test controller before funding.** Recommend the prepared local test-only signer; Devnet can verify independently and publish without that key. The deployer is the owner. A different signer changes all [13 Type IDs](2026-12-12-deployment-owner-and-type-ids.md); redo the plan before funding. Never transfer a key or use the ENS wallet. Two separate non-demo public curator addresses, A then B, are needed for the site.
2. **Testnet operator** runs the [pinned runbook](https://github.com/efs-project/contracts-v2/blob/8d759d1726284ede4f363c7f2ded4ea3a9708f38/docs/HUMANODE-TESTNET5-RUNBOOK.md) with the correction above. Keep `--no-seed` on every EFS deployment command including dry run, G1, resume and read-back. It installs the root but no examples. Unsigned planning has placeholder signatures: repeat privately with the signer. Stop on any warning even on exit 0. After approval: G1 only, wait for finality, then resume the same journal. Never blindly retry uncertain sends. **Resume can send.** Require a completed run, then the second verification with zero new sends, both 654 checks and clean final exits. Hash the **second** `efs-deployment.json` (read block may move); deliver those exact bytes, SHA-256, finalized block/hash, owner, ledger, release digest and both verification summaries. Require `network-deployment`, chain 14853, 13 Types, `seed.sampleFiles=false`. Keep journals private. No template or rehearsal JSON.
3. **Voting is separate.** First rehearse the three test poll deployments and compare receipts per runbook. Only James can approve and execute the [two paid 5234 deployments](https://github.com/efs-project/contracts-v2/blob/8d759d1726284ede4f363c7f2ded4ea3a9708f38/docs/HUMANODE-MAINNET-POLL-RUNBOOK.md). Require verify-only, SDK checks of counter, gate and Biomapper log at one finalized hash, implementation and generation recorded, then an eligible real vote read by a second guest before advertising live voting. Public and changeable; no tally is not zero.
4. **Content operators** use `humanode-library-live`, the verified 14853 document, the same A/B identities, retained progress, and `--count-rpc` for **5234 from the first run**. Reprice with `--plan`; it excludes the poll file. With a healthy 5234 endpoint but missing counter/gate the 31 library steps can land first; stop at the poll, then resume the same publication once the pins verify. Do not change to a test gate, publish synthetic votes or start over. Check the final theme choices and both authors in a fresh guest.
5. **Devnet, only once released to you:** clean detached checkout at the supplied client SHA, Node 24.21.0, pnpm 12.6.0, frozen install, green CI on that tree and `pnpm build:repro` (not just build). Match the approved web `release.json` SHA-256 and every listed file. With the new delivery flags present, bake into a fresh directory:

**Pre-bake stop check.** `site:bake` alone checks the chain id and ledger shape, not public provenance. Use the public owner, ledger and lowercase SHA-256 supplied independently from the signed run. Run these at the reviewed client checkout; **stop on either nonzero exit**. Never derive the expected values from the file being checked.

```sh
printf '%s  %s\n' "$DEPLOYMENT_SHA256" "$VERIFIED_DEPLOYMENT" | shasum -a 256 -c -
jq -e --arg owner "$PUBLIC_OWNER" --arg ledger "$VERIFIED_LEDGER" '
  .schema == "efs-deployment/2" and .evidenceGrade == "network-deployment" and
  .chainId == 14853 and .chain.pair == "shanghai/shanghai" and
  .releaseDigest == "0x7ae85124eab32651b344b077c8986aca4fbbf571117daec03e0a2d1f21641f93" and
  (.controller.owner | ascii_downcase) == ($owner | ascii_downcase) and
  (.ledger | ascii_downcase) == ($ledger | ascii_downcase) and
  (.typeIds | length) == 13 and .seed.sampleFiles == false
' "$VERIFIED_DEPLOYMENT"
```

Then, from that same checkout:

```sh
pnpm site:bake --network humanode-testnet5 --count-network humanode-mainnet \
  --deployment "$VERIFIED_DEPLOYMENT" --home '#/humanode/' --lens-list "$EDITOR_A,$EDITOR_B" \
  --stable-origin https://humanode.efs.eth.link --isolated-copy https://humanode.efs.eth.link/ \
  --out ../humanode-site
```

6. **Pin the baked folder only**, never raw dist, demo state, keys or journals. First compare its deployment byte for byte, check delivery, default network, editor order, home, count network and no dev wallets. Record the config and deployment hashes separately (the web release manifest does not cover them). Agree IPFS import options and root CID; fetch the pinned CID independently and compare. Test on an isolated subdomain with a clean guest. Before changing ENS, record the old value and rollback, verify control and restrict the change to **humanode.efs.eth**. No parent or v1 change. Afterward verify contenthash → exact CID, TLS, unchanged browser origin, config and folder on a fresh device. Shared `/ipfs/…` links are read-only. Keep a tested own-origin fallback.

**Check the guest Lens, not just the two config entries.** [The reader](https://github.com/efs-project/client-v2/blob/0790835b3a54d09979aeec8a7d45f2577d3aa1c8/apps/web/src/session/reader.ts#L17-L42) puts A and B **before** the deployment's default principals. Our fresh guest saw A → B → root publisher (the controller here). Verify that third identity against the signed deployment and keep the controller out of routine content publishing. Stop on unexpected authors. Don't edit the deployment JSON to remove anyone; a personal Lens can replace the site default.

## Measured, not live

- Keyless 14853 dry run at block 17,482,137: the sole stop was **FUNDS** (balance zero). Estimate 96,324,531 gas at 715,000 gwei ≈ 68,872 test eHMND, starting check 86,090.05. Budget ~90k for the chosen test controller **only**. Independent local Shanghai run: interrupted before G11.4 and after G19a, completed 73 transactions, 96,324,471 gas, 654 checks twice; separate test polls 19 checks twice. Not evidence of public finality.
- SDK count-pin check, 5234 finalized block 21,099,667: Biomapper log matched; **no code** at either counter or gate. ENS resolver returned an empty contenthash for the subname. TLS on the planned host did not complete here; test again after publishing, not a conclusion about ownership.
- Provisional client `3b68249b`: 44 web files identical across two builds. Isolated simulated 14853/5234 with a stand-in log: current live pack **32** steps (not yesterday's 37), 29 transactions on 14853, none on 5234. Fresh recovery made zero duplicate sends; interruption after send 17 resumed. Missing count contracts stopped after 28 sends; restoring them needed one more. At the stated fee, including the poll, estimated spend A ~43,315, B ~17,724 test eHMND; budget **55k A + 23k B** separately and reprice. The poll file alone cost ~2,093; a remaining plan of zero excluding that step does not mean free. At zero votes this provisional client still marked a choice as leading. No publication from this build.
- Combined client rehearsal `0790835b3a54d09979aeec8a7d45f2577d3aa1c8`, tree `d5767871479901b52fbbc37e3d3844c53e75d4bb`, **not an approved release**. Both builds gave web release SHA-256 `1c333a9fcf0cea1a374a903e6d49a7e61572238104c7d2c5af2014dd3e30a04d` (44 identical files). The first local simulation stalled when Anvil gave one block a different base fee; journal said FIXED_FEE_CHANGED, submitted, no receipt. We made the simulator wait for each mined receipt before setting the next fee. No product change. Fresh run: constant fee checked per send, 85,369,658 gas, 32/32 recovered, no duplicates after forced interruption, 21 file/link names verified. The handoff check above rejected both the 31337 fixture and the local 14853 rehearsal. Public RPCs answered cross-origin preflight and chain ID from the proposed origin; no hosted end-to-end claim.
- Chromium against those baked files and simulated RPCs: isolated site, slow/reduced motion, count outage, and shared-path gateway all passed. With zero votes, **no leading choice and no forced theme**. With missing tally, no invented zero or winner. The shared path links to the separate origin; only that origin links the install manifest. Delivery settings, 42 listed assets, exact deployment copy and no dev accounts checked. No live wallet, eligibility, domain or public vote was tested.

**To lift the hold:** record the integrated client SHA, vendored hash, green checks, reproduced web release hash, confirmed zero-vote / unavailable-tally behavior, actual network document and SHA-256 after second read, curator addresses, actual publication receipts, vote evidence for the voting route, and approved site config. Then return the CID for comparison before ENS. No agent should infer permission from this checklist.

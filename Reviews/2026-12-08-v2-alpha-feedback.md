# EFS v2 alpha: James's feedback log

**Running log, started 2026-12-08, @pm.** James tries the local alpha; the PM records each point here, routes it
and tracks it to done. This file is the durable record (scratchpads are wiped on restart).

## The alpha

- **What it is:**
  - client-v2 `pnpm demo:humanode`;
  - a fresh local fixture chain at each start, seeded with the Humanode library, its themes, the theme poll (TEST
    gate) and two votes;
  - dev accounts Editor A, Editor B and Visitor.
- **Where it runs:** the PM's own clone at `../client-v2-alpha`, on port 5390 (chain on 18645), started from the
  workspace `.claude/launch.json` entry `efs-v2-alpha`.
- **Revision:** client-v2 feat/humanode-network `2c53e18`, PR #32, CI only; main follows after green CI.
- **Contracts:** the same release as contracts-v2 main. Testnet 5 gets the Shanghai edition of it.

## Feedback, 2026-12-08 (first session)

| # | James said | Disposition | Owner | Status |
|---|---|---|---|---|
| 1 | Entries is the finder view; give it a list view and an icon view | Build: a switchable list or icon grid, remembered per device, list by default | client dev | queued after main |
| 2 | The Preview should be simple: badges or icons at the top, then the file at once; details under "Show details", with only the critical ones visible | Build: name and small badges, then the rendered file; fingerprints, revisions, tags, versions, locations and the extra actions under a collapsed "Show details". The dev proposes the split with a screenshot | client dev | queued after main |
| 3 | Connect should list MetaMask and other wallets, then the EFS dev accounts right below | Build: one dialog, so a dev account is one click | client dev | queued after main |
| 4 | Which account made the folders and files? Is it in the picker? | Answered: root and `docs/` are the deployer's; the library is Editor A's and Editor B's. Build: add the deployer to the dev picker, labelled as owning the root | client dev | queued after main |
| 5 | Files didn't preview: "web3 · FAILED (UNSUPPORTED_LOCATOR: web3:// on chain 31337 …)" | Bug in contracts-v2 `tools/deploy-plan.mjs`: `REMOTE_FILE.locator` is hard-coded to the zero address on chain 31337, on main and in the Testnet 5 edition. The gateway serves only homes, object ids and revision ids, so the PM picked the contracts dev's **a2**: the sample's bytes go on the ledger once, as a non-HEAD revision, and the external locator is `web3://<gateway>:<chain>/~efs/v/<revision>`. A verify check fetches that link and compares its sha256. It lands on the Humanode edition first, before James's deploy. Main, the default fixture and the SDK's fixture pins follow later in one coordinated change. The raw code moves under "Show details" in the client | contracts dev, then client | in progress |
| 6 | Files didn't preview: "stored on Swarm, you have no Swarm gateway set up". We should have default gateways | **Ruled (a), automatic**: "I don't remember saying that. A definitely." The client ships named preset Swarm, IPFS and Arweave read gateways, used automatically and editable in Settings; bytes are still verified; uploads are never silent. The PM's premise was wrong: "no default gateway" was D14, a design default in the M1 brief, not his ruling (see Decisions.md, 2026-12-08 evening) | client dev | queued after feedback 1–4 (dev may pull it earlier) |
| 7 | Why `docs`? Maybe `humanode` | **Ruled yes.** On the Humanode edition, the root sample folder is `humanode/`, with a README that leads to the library. It is folded into a2, so there is one rehearsal | contracts dev | in progress, with row 5 |
| 8 | The URL `#/r/dev/~efs/o/0x…` is weird; v1 was `#/docs/` | **Ruled: align with v1.** `#/` is the default chain, `#sep/` a chain by short name, `#<chainId>/` a chain by number. Readable paths go in the address bar and "Copy permanent link" copies the object link. `?lenses=` is accepted. Old `#/r/…` links redirect. Tag routes are untouched until the "folders are tags" talk. Gateway (web3://) follow-up after the deploy: serve shared-root paths (501 today) and accept `?lenses=` with addresses | client dev; SDK dev (`?lenses=`, `~efs/app/`); contracts dev (gateway, later) | plan approved; queued after feedback 1–4. Root-folder paths wait for the tag talk (Decisions.md, 2026-12-08 evening, PM) |

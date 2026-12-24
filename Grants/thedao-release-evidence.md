# Can a second team reproduce the website before anyone signs it?

**24 December 2026 · PM research for grants and release engineering.** Proposal only.
[[Grants/proposals]] owns funding status. [Client #277](https://github.com/efs-project/client-v2/issues/277) owns the technical check.

A maintainer approves a change to a wallet interface. The release job produces a different JavaScript file. If that same job writes the checksums, they can all match the wrong site. **Can a second builder catch the difference before the publisher signs or promotes those files?**

Give a release reviewer a comparison they can run outside the website. It should work for an Ethereum app that never adopts EFS. Later, EFS could let independent builders publish conflicting observations about the same release, and let each community choose whose evidence it trusts. That is the connection to the [[Designs/open-web-app-store/architecture#Provenance, Git/Forge, and reproducible builds|app store proposal]], not a requirement for a new registry or protocol change.

## What the fund will and won't pay for

- [Round listing](https://thedao.fund/funding-rounds/) and [proposal route](https://initiatives.thedao.fund/submit/): proposals [through January](https://paragraph.com/@thedao.fund/400-eth-for-ethereum-security-how-initiatives-get-funded-by-thedao). The [later voting timetable](https://paragraph.com/@thedao.fund/voting-is-live-which-security-initiatives-will-make-s-tier) closed entry to the 400 ETH ballot Nov 25 at 14:00 UTC (08:00 Chicago). The 25% backing and $200k maximum gap tests were for **that vote**. The community can still fund initiatives through **Jan 31, 2027**; no closing hour/zone verified. A new listing needs its full budget from backers. Neither a new ballot nor a match is confirmed.
- [Current guide](https://initiatives.thedao.fund/submit.md): show a concrete attack prevented on Ethereum or a qualifying L2, adoption beyond the proposer's organization **and ecosystem**, and a credible maintenance plan. At least one third of a normal grant budget depends on verified adoption. Internal improvements, research alone, and Humanode deployment do not qualify. A named grant needs a demonstrable advantage from existing work. Otherwise an open RFP lets others compete; it does not reserve the work for EFS.
- Submission involves a public profile and wallet. Full funding starts a **15-day** formal plan window for a named recipient or a **30-day** bid window for an RFP. Recheck before acting. No team, sponsor or external commitment is assumed.

## Why a separate check might be worth funding

| Public evidence checked Dec 24 | What to reuse or test |
|---|---|
| [mab.xyz, $40k funded](https://initiatives.thedao.fund/initiative/reproducible-ethereum-clients-official-releases-that-anyone.md) · [funding split](https://x.com/thedaofund/status/2135813910380835309) | Linux node clients. Borrow the requirement to reproduce consecutive real releases, not a one-off demo. |
| [Coinspect DappFence, $90k funded](https://initiatives.thedao.fund/initiative/dappfence-verifiable-frontend-security.md) · [code](https://github.com/coinspect/dappfence) | Checks served files against a signed manifest. Its scope explicitly excludes changes made before signing. Test an independent check **before** the manifest is signed. Don't rebuild its browser protection. |
| [Local-first Safe UI RFP](https://initiatives.thedao.fund/initiative/production-ready-local-first-safe-ui.md) · $30k of $120k, no bid window verified | Useful demand signal: source tag to exact IPFS CID, fixed import settings, runtime dependencies, ENS and three unaffiliated confirmations. A benchmark and possible future integration, not a request for this tool alone. |

## Prove it cheaply

1. **EFS first, locally.** [Same-install double build](https://github.com/efs-project/client-v2/blob/caea2f6fe45afa6bdbbd094b6113e27d13088023/tools/build/repro.ts#L33-L45) and [final site checksums](https://github.com/efs-project/client-v2/pull/153) already exist. An [earlier 46-file comparison](https://github.com/efs-project/planning/blob/794b7f16e78c5b16b7c27edbd766e48211266108/Reviews/2026-12-12-pm-to-codex-work-handoff.md#L932) reused installed dependencies. Use the [existing E2 goal](https://github.com/efs-project/planning/blob/794b7f16e78c5b16b7c27edbd766e48211266108/Reviews/2026-09-26-client-v2-initialization-plan/README.md#L717-L727) and a current fixture. Resolve [devnet #7](https://github.com/efs-project/devnet/issues/7) before relying on the old Humanode recipe.
2. **One external example.** [Uniswap web/5.166.3](https://github.com/Uniswap/interface/releases) names a [commit recording the CID](https://github.com/Uniswap/interface/commit/56ce45c51e3278880a13a9a8cb58bd8ffd5628b6), `bafybeicid4dvqr5uy4mrduzciq2ui6a3ameqmfadvyn7o5ywwdzwon7nvu`. Start by locating the actual build input commit, toolchain, config and import recipe. A tag recording an output is not proof of the inputs. Reproduce offline where possible; missing inputs mean **unknown**, not misconduct. No external rebuild claimed here.
3. **A reviewer should see the difference in five minutes.** Show the pinned references, a clean independent match, then a local fixture with one changed file and freshly regenerated sums. The local sums agree; the external comparison rejects. Remove the reference: unknown. Report static output, final configured site and optional IPFS root separately. Record actual builder independence. Prefer [existing provenance formats](https://slsa.dev/spec/v1.2/provenance); use the [reproducible builds definition](https://reproducible-builds.org/docs/definition/). A match cannot establish safe source, clean shared dependencies, first-load integrity or continued hosting.

## Grants handoff: test demand before writing an application

- Compare existing options with the release owners for [ENS Manager](https://github.com/ensdomains/ens-app-v3), [Aave](https://github.com/aave/interface) and [Uniswap](https://github.com/Uniswap/interface/releases) as **research candidates only**. Their public materials mention IPFS; verify current pipelines first. If a maintained upstream check already solves this, contribute a missing integration instead or stop.
- Ask who could actually block a release on mismatch. Candidate evidence: a merged check in an unrelated Ethereum project's release process, two successive genuine releases compared, a controlled mismatch refused, and independently reviewable results. A rebuild of someone else's code by us is **not** their adoption.
- Identify likely backers separately: teams protecting high-value signing flows or security programs already funding release integrity. Find a budget owner and a reason to pay, not just an adjacent award. Prefer upstream-maintained checks; cost the independent verification, integration support and upkeep. Compare total and adoption-only dollars per external team. Do not use neighboring award sizes as our ask.
- Return a go/no-go: an evidenced external need, a willing maintainer, a plausible full funding path and a defensible team advantage, or keep engineering separate and watch the [next round](https://thedao.fund/funding-rounds/). Recheck the Safe listing if it becomes fully funded. No change to January delivery scope.

**Unsent question for a release maintainer**

> Before you sign a frontend release, can someone outside your build system reproduce the exact site, including its configuration? We're testing a check that still catches a changed file when its checksums were regenerated too. Would you use that to hold a release, or do you already have a better way?

**Unsent question for TheDAO / Giveth, if the evidence holds**

> We’re exploring a check for Ethereum apps that compares the site about to be signed with a separate build from reviewed source. It would complement signed-manifest verification. Would independent teams using it to gate consecutive production releases be useful adoption evidence? Is there a future funding round for that work, or would you recommend partnering with an existing initiative?

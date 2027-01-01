# Grants Research Log

Dated notes for grant-specific research, funder intel, rejected leads, and community signals. Keep broad project decisions in [[Decisions]] only when they outlive a specific grant.

## Entry template

```md
## YYYY-MM-DD - Program / topic

Trigger:
Official sources checked:
Current read:
Implication:
Rows touched:
Next check:
```

## 2027-01-01 - Basis Fellowship

[Mark Khrapko](https://markkhrapko.com/) links to the [program](https://basisfellowship.org/). Its public founding cohort names Ayush Noori and Jesse Michel. Public listing is optional, so those names are neither a cohort count nor proof of disbursement. The separate USD 3,000 possibility is discretionary, not a consolation payment every applicant earns.

The [form](https://basisfellowship.org/apply) asks for four short answers and supports later updates. No budget, pitch recording or written work plan required. Start with [the recorded front-page vote](https://www.youtube.com/watch?v=CWbOD9pfNOg&t=388s) and [Humanode's description](https://blog.humanode.io/efs-on-humanode-onchain-file-system/): choosing a default did not remove the other work. A second maintainer completing an independent recovery would be new evidence. No public decision or payment timeframe found.

## 2026-12-31 - Filecoin docs edition recovery

[RFP 7](https://www.filpgf.io/rnd/#rfp-7) wants an operator for the repo, deployment, release updates, contribution review and documentation quality for coding agents. It calls for separate pricing of optional work, not necessarily standalone bids for it. The [form](https://app.filpgf.io/programs/1505/apply) says reviews for submissions after Dec 15 start Jan 7. A response is not payment.

The [public intake](https://app.filpgf.io/browse-applications?programId=1505) returned 11 titles for `doc`, not 11 confirmed RFP 7 teams. [PROPAGANDA](https://app.filpgf.io/applications/APP-95ICL6KI-WNZ0MS) proposes stewardship and monthly checks. [Release verification](https://app.filpgf.io/applications/APP-GBDVY7ZN-U117CE) already proposes two snapshots and stale example tests for 12,000 USDC. [Upsurge Labs](https://app.filpgf.io/applications/APP-D0CUXMUT-8JEAE7) requests 27,000 USDC for release mapping and agent tasks. These are requests, not awards or evidence of interest in EFS.

On [Dec 13](https://github.com/filecoin-project/agents/blob/908c3cda747b2bd69e09989da443c6282e38f562/docs/filecoin/filecoin-docs-agent-support.md), Filecoin recorded [index.md](https://docs.filecoin.io/index.md) redirecting to an encryption guide. On Dec 31 the redirect returned the writing guide (307 then 200). The [published directory](https://docs.filecoin.io/llms.txt) lists the welcome and writing pages separately. A working link does not establish which edition someone cited. This is not evidence of a broken task.

**Test for a steward:** After a release, can a second maintainer recover the cited guide and assets without the site, identify the later correction and choose the right instructions? Compare a Git export plus redirect history with a dated copy of the served Markdown and assets tied to the source commit. Filecoin could store a copy. EFS could link a publisher-endorsed edition to its correction, without treating a redirect as endorsement.

Measure wrong answers and time spent reconstructing the published page. [[guide-recovery]] shows why Git may suffice. Drop the idea if it does, or if the steward already tests this.

## 2026-12-27 - Application forms and a reproducible reviewer check

The owner view supersedes the earlier Giveth uncertainty; see [[proposals]]. Verified the Geode form, Lightcone public sections and RJI Submittable access boundary. The detailed RJI prompts require sign-in. Private working materials are separate from this public vault.

[[guide-recovery]] replaces a file with a real earlier edition. The old and new files are both authentic. All paths resolve but the known Git reference detects two mismatches. Keep the limits with the numbers: this is an offline test of the selected guide, not evidence of an external maintainer, an outage or an EFS advantage.

## 2026-12-27 - Individual funding, Ethereum teams and collection handoffs

[[funding-scan-2026-12-27]] contains the sources, date conversions, evidence limits and unsent questions. [[programs]] holds program terms. Only [[proposals]] records the EFS pipeline. The EFS Funding PM retains the `@grants` handle; the Strategist routes leads and external demand here.

- New individual paths: OSV, RJI, general Lightcone Commons. Rechecked Ought's corrected close date, Mozilla's public calendar, NLnet, Research Software Catalyst, US archive partners and Chicago awards. Respect private applicant and unaided-answer boundaries.
- Ethereum: checked ESP, dAI, Kernel, Reads, EthStaker, Geode, Lido, Uniswap, TheDAO Safe funding, CoW wind-down, ENS, Gitcoin, Octant, Base, Optimism and Arbitrum. Reviewed storage, OSS, prize and partner exclusions in the scan. A form is not proof of an active budget.
- Giveth: rendered the updated project, checked 108 Winter nominations, compared the legacy project record with the live description and current rules. Owner-side eligibility remains unknown. A repo README backlink is evidence for reviewers, not verification.
- Next: test one real handoff problem with a maintainer before putting a price on it. Dec 29 release-funding review and early-January deadlines are independent of engineering readiness. No private correspondence, publication of applicant details, application or transaction required.

## 2026-12-24 - TheDAO: a closed vote and a separate community route

The [mab.xyz announcement](https://x.com/thedaofund/status/2135813910380835309)
prompted a second look after [[Grants/funding-scan-2026-11-24]]. The ballot
exclusion stands. [Proposals through January](https://paragraph.com/@thedao.fund/400-eth-for-ethereum-security-how-initiatives-get-funded-by-thedao)
and [community fundraising until Jan 31](https://paragraph.com/@thedao.fund/voting-is-live-which-security-initiatives-will-make-s-tier)
are distinct from receiving TheDAO funds. The [guide](https://initiatives.thedao.fund/submit.md)
requires outside adoption. [[Grants/thedao-release-evidence]] compares
funded work, a Safe benchmark and a concrete first release to study.
Updated [[Grants/programs]] and [[Grants/proposals]]; the latter owns the next check.

## 2026-12-14 - Ethereum Kernel and neutral funding

EF Funding Coordination's [Introducing the Ethereum Kernel](https://blog.ethereum.org/2026/12/09/introducing-kernel)
(Dec 9) maps functions that need neutral support. It is not a grant call.
EF is still developing criteria for individual projects and plans its first
review of the map in Q2 2027.

For a future pitch, test the proposed function against two separate questions:

1. **Criticality:** If this work stopped, which part of Ethereum's liveness,
   correctness or access without gatekeepers would eventually be at risk?
2. **Neutral funding:** Who would otherwise pay to maintain it, and would
   that leave a gap or give one provider control over the work?

The closest EFS question is **trustless access**. If a dominant indexer
disappears, can a second client read the relevant Ethereum records and
independently check which files a curator included in a collection?
Distinguish verifying the onchain references from retrieving the files.
Even a successful recovery would show portability, not that Ethereum depends
on EFS. Look for independent users, the gap in existing tools and the cost
of maintaining the shared checks before making a case for neutral funding.

## 2026-11-24 - Individual grants, Ethereum buyers and paid alternatives

[[funding-scan-2026-11-24]] records the six-lane search across Ethereum, fellowships, storage, competitions, revenue and Chicago institutions. The November 26 Ought deadline has no official hour. Mozilla's LOI and separate personal stipend are confirmed. EF's three published grant routes have no active items; WEBCAT is a useful funded comparison. Giveth project 14994 exists but is presently ineligible. Filecoin Foundation now points to ProPGF's named RFPs, and Sia reopened for retroactive and operating awards. Updated the existing tables; discovery did not change any submission or award status.

[[funding-income]] distinguishes named potential customers from confirmed buyers and verified posted pay from price tests. Arweave artifact bytes matched the July ledger in a new retrieval; tested IPFS gateways returned rate limits or timeout. No authenticated form, contact, transaction, funded engagement, or application.

## 2026-11-24 - NLnet closure wording removed

The freshly fetched [intake](https://nlnet.nl/propose/) no longer says that
submissions are unavailable. It advertises a proposal form and email-address
validation before submission, consistent with the
[call announcement](https://nlnet.nl/news/2026/20261103-call.html). The deadline
remains **January 3, 2027, 12:00 CET / 05:00 Chicago CST**. This resolves the
visible wording conflict recorded below, not end-to-end submission testing or
EFS eligibility. Human-workflow and European-dimension gates remain; no
application, drafting or new funding commitment was made.

## 2026-11-17 - NLnet deadline confirmed, intake availability conflicts

The [November 3 call announcement](https://nlnet.nl/news/2026/20261103-call.html)
invites submissions by **January 3, 2027, 12:00 CET / 05:00 Chicago CST**.
The [intake page](https://nlnet.nl/propose/) still lists that deadline and
displays a form but also explicitly says submissions are not currently
possible. Both statements were visible November 17. Treat actual intake
availability as **CONFLICT**, not verified open; no submission was attempted.
Existing EFS eligibility and workflow concerns remain.

## 2026-11-10 - NLnet next call appeared open

The [November 3 call announcement](https://nlnet.nl/news/2026/20261103-call.html)
and [intake](https://nlnet.nl/propose/) now invite submissions through **January
3, 2027, 12:00 CET / 05:00 Chicago CST**, superseding the temporary closure
below. Restack and CodeSupply are named themes. This verifies intake, not EFS
eligibility or adoption of a proposal. The existing human-workflow and European
dimension concerns remain; no draft or application action was taken.

## 2026-11-04 - NLnet intake rolled forward; no application sprint

The freshly read [official intake](https://nlnet.nl/propose/) says submissions
are currently unavailable and the next deadline is **January 3, 2027, 12:00
CET / 05:00 Chicago CST**. The previously recorded November 3 cutoff is now
historical, not an upcoming EFS obligation or evidence that James missed an
adopted application commitment. Narrow relevant mail found no new NLnet/FUTO
reply; this is not an exhaustive funding search.

This check did not reassess fund-specific availability, European eligibility or
the [v2.0 AI policy](https://nlnet.nl/foundation/policies/generativeAI/2.0/).
The existing poor-workflow-fit recommendation remains; a new date does not
authorize AI proposal drafting, a human-only funded scope, or an application.
Keep statuses in [[proposals]]. Revisit funding fit after Devcon rather than
turning January 3 into a new delivery deadline.

## 2026-10-27 - Deadline and office-hour watch

Bounded weekly primary-source check, not an application or a new funding sweep.
[NLnet intake](https://nlnet.nl/propose/) still closes **November 3, 12:00 CET /
05:00 Chicago CST**. [Policy v2.0](https://nlnet.nl/foundation/policies/generativeAI/2.0)
and the [October 20 effective-date notice](https://nlnet.nl/news/2026/20261020-AI-policy.html)
remain controlling; the poor-workflow-fit recommendation and unresolved European
eligibility are unchanged. No proposal ideas, outline or answers were generated.

Tomorrow's [October 28 office hour](https://nlnet.nl/events/20261028/office-hour/)
now says **16:00 CET** in its introductory prose but **16:00 CEST** in the time
bullet. The [recurring page](https://nlnet.nl/officehour/) uses Amsterdam/Brussels
local time. **10:00 Chicago CDT is best supported** by the current prose and
local clock; literal CEST would mean 09:00 CDT. Retain CONFLICT rather than
silently scheduling. Attendance is optional, not a new James obligation.

EF ESP's [RFPs](https://esp.ethereum.foundation/applicants/rfp),
[Open Rounds](https://esp.ethereum.foundation/applicants/open-rounds) and
[Wishlist](https://esp.ethereum.foundation/applicants/wishlist) still show no
active opportunities. No new application or contact action. Proposal statuses
remain in [[proposals]]; next check November 3 without creating a Devcon-day
submission sprint.

## 2026-10-20 - NLnet v2.0 and bounded funding delta

Trigger: weekly PM check; independent source verification, not an application
or broad landscape refresh. October 13 observations remain historical below.

- NLnet's [October 20 announcement](https://nlnet.nl/news/2026/20261020-AI-policy.html)
  makes [GenAI policy v2.0](https://nlnet.nl/foundation/policies/generativeAI/2.0)
  effective immediately, including November 3 Restack/CodeSupply. **Supersedes
  v1.1/revision-pending guidance:** no AI proposal writing or interactive
  evaluation answers, including idea generation, restructuring, shortening or
  translation, except transparent accessibility assistance. Funded artefacts
  including code, design and documentation must be human-produced; read-only
  AI analysis/review is permitted, with human-written fixes. AI costs are not
  reimbursable. Existing significant AI code must be disclosed; that is not an
  express categorical exclusion of every pre-existing AI-assisted codebase.
  High-level past/present AI-use transparency is mandatory; per-commit provenance
  is recommended best practice, not a mandatory logging rule. The application
  form's older AI-assistance/log language and September notice lag the new policy.
- Deadline remains **November 3, 12:00 CET / 05:00 Chicago CST**. Strong European
  dimension remains required: usual route allocates at least 60% to eligible-country
  team members, with exceptional outside proposals considered. Eligibility is
  not established. PM recommends deprioritizing under EFS's current workflow,
  not creating a new grant scope, changing development practice or withdrawing
  for James. No AI proposal outline/answers were generated.
- [October 28 office hour](https://nlnet.nl/events/20261028/office-hour/) still
  has the CEST/Amsterdam conflict recorded October 13: literal label gives
  09:00 Chicago CDT, actual Amsterdam clock gives 10:00 CDT. Verify before use;
  no scheduling or question posting performed.
- [EF ESP RFPs](https://esp.ethereum.foundation/applicants/rfp) now lists no
  active items, as do the checked [Open Rounds](https://esp.ethereum.foundation/applicants/open-rounds)
  and [Wishlist](https://esp.ethereum.foundation/applicants/wishlist) surfaces.
  Retire the live India-RFP claim. [Office Hours](https://esp.ethereum.foundation/applicants/office-hours)
  remains a routing/advice option, not payment or a grant pitch.
- [Filecoin PGF R&D](https://www.filpgf.io/rnd/) still says RFPs are coming soon.
  Its customer-product focus excludes SDKs/adapters/gateways and unvalidated
  demos; its AI focus requires customer-facing products rather than OSS alone.
  Generic integration is insufficient. Keep watching without adopting a new
  product scope; Foundation Open Grants is a distinct route.

Rows touched: NLnet, ESP and Filecoin R&D in [[proposals]] / [[programs]]. Other
rows retain their previous checks; Arbitrum outcome remains unconfirmed and
Emergent's human-authorship gate is not rescinded. Next: October 27 call/watch
check, without preparing NLnet application content. No contact, forms, account,
code, chain, spending or calendar changes.

## 2026-10-13 - Funding eligibility and ended-event verification

Trigger: weekly PM review with bounded independent verification; not a broad
landscape refresh, application draft or adopted funding strategy.

- [NLnet call](https://nlnet.nl/news/2026/20260903-call.html) still closes
  **November 3, 12:00 CET / 05:00 Chicago CST**. The
  [published policy](https://nlnet.nl/foundation/policies/generativeAI/) still
  displays January 26 version 1.1. Mostly LLM-generated work is excluded, and
  the call advises LLM users to await its revision. Disclosure, MIT licensing
  or human review alone do not prove eligibility.
- [Restack](https://nlnet.nl/restack/eligibility/) and
  [CodeSupply](https://nlnet.nl/codesupply/eligibility/) require a strong European
  dimension. Their straightforward route allocates at least 60% of funds to
  eligible-country team members; exceptional-quality outside proposals with
  unique expertise can be considered. Neither automatic US exclusion nor
  automatic EFS eligibility follows. Any September 30 eligibility answer and
  EFS's actual human/AI contribution picture remain unresolved inputs.
- New [October 28 office hour](https://nlnet.nl/events/20261028/office-hour/):
  official wording says 16:00 CEST and Amsterdam/Brussels time. **CONFLICT:**
  literal CEST gives 09:00 Chicago CDT; 16:00 Amsterdam on that date is CET,
  giving 10:00 CDT. Verify intended time before scheduling. Questions may be
  added ahead through its linked pad; this is not application pre-review. No
  question, attendance commitment or calendar event was created.
- [Arbitrum online event](https://www.hackquest.io/hackathons/Arbitrum-Open-House-Singapore-Online-Buildathon)
  now says **Ended**, superseding October 6's In Voting observation. The reward
  announcement is listed October 12, 06:00, without an identifiable displayed
  timezone. This proves neither an EFS submission nor an award. Preserve the
  registered-but-final-submission-unconfirmed row; do not resume signing.
  The separate [Founder House](https://luma.com/openhouse-singapore) remains
  October 23-25; organizer text explains screening despite Event Full/Waitlist
  labels. Selection is rolling, no closing date shown, subsidy unverified.
- [Emergent Ventures application](https://mercatus.tfaforms.net/5099527) remains
  open with no fixed deadline. **New substantive gate:** AI-written submissions
  are rejected; AI is allowed only for proofreading. James must author the
  narrative; agents must not generate its outline or answers. Maximum 1,500
  words, project-specific budget, global applicants age 13+. The earlier
  one-week response estimate is not promised in the current form.

Rows touched: NLnet, Arbitrum and Emergent in [[proposals]] and [[programs]];
retired expired next actions in [[../Kanban]]. Other rows retain their earlier
checks. Next check: October 20 for NLnet revision/eligibility and any supplied
Arbitrum outcome; confirm October 28 office-hour timezone before use. No
submission, contact, registration, deployment, spending or signing performed.

## 2026-09-29 - NLnet timing and Arbitrum verification gap

- [NLnet office hour](https://nlnet.nl/events/20260930/office-hour/) freshly
  confirms September 30 16:00 CEST / 09:00 CDT, a one-hour Matrix text chat;
  questions can be added ahead of time through the linked CryptPad. No
  question was posted. Ask about US-applicant eligibility/European dimension
  and the actual human/AI contribution split before preparing a proposal.
- [The current call](https://nlnet.nl/news/2026/20260903-call.html) still gives
  November 3 12:00 CET / 05:00 CST and advises LLM-using applicants to wait for
  the revised policy. The [policy page](https://nlnet.nl/foundation/policies/generativeAI/)
  still labels January 26 version 1.1 as current. Do not infer eligibility
  from MIT licensing or human review alone. Next check: office-hour answer
  and policy revision, before application work.
- Arbitrum's official portal timed out in this run; the controlling
  [terms PDF](https://openhouse.arbitrum.io/singapore_version_open_house_buildathon_terms___conditions.pdf)
  was blocked by a server challenge (HTTP 429). The September 23 portal
  observation below remains dated evidence, not a fresh confirmation.
  A [third-party participant's terms review](https://github.com/zedili/Signal402-Arbitrum-Singapore/blob/main/docs/terms-risk-review.md)
  reports a conflict: October 1 23:59 SGT in terms versus October 4 23:59 SGT
  on the portal. This is an **unverified lead**, not authority for a new date.
  October 1 23:59 SGT would be October 1 10:59 CDT. Next: inspect the official
  terms in-browser or obtain organizer clarification before relying on the
  later cutoff; keep any entry bounded and separate from v2.

No submission, registration, contact, deadline acceptance or implementation
was performed. Proposal-status rows remain unchanged: James is registered for
Arbitrum, while project submission is unconfirmed.

## 2026-09-23 - Near-term funding date check

Trigger: weekly PM retry; bounded independent read-only verification, not a
new broad landscape survey or an application.

- [Arbitrum portal](https://arbitrum-singapore.hackquest.io/buildathons/Arbitrum-Open-House-Singapore-Online-Buildathon): public embedded schedule identifies `Asia/Singapore`, registration close `2026-10-02T17:01:00Z`, submission close `2026-10-04T15:59:00Z`. Thus registration is October 3 01:01 SGT / October 2 12:01 CDT; project submission is October 4 23:59 SGT / October 4 10:59 CDT. The old unlabeled times were Chicago-local, not Singapore-local. Existing repositories are permitted with work produced during the buildathon identified; Arbitrum deployment is required and Sepolia qualifies. Public form requirements are discoverable without asking James to transcribe them. The controlling legal PDF returned 403 in this check; solo/geography, AI-use/IP and detailed milestone payment conditions remain unverified. Registration is recorded, final project submission is not. Next: owner scope/go-no-go before spending implementation time.
- [NLnet office hour](https://nlnet.nl/events/20260930/office-hour/): September 30 16:00 CEST / 09:00 CDT. [Application deadline](https://nlnet.nl/propose/): November 3 12:00 CET / 05:00 CST. Eligibility is not settled: European dimension and substantial human contribution remain gates; the [September call](https://nlnet.nl/news/2026/20260903-call.html) advises LLM-using applicants to await revised policy, while the [published policy](https://nlnet.nl/foundation/policies/generativeAI/) remains version 1.1 dated January 26. Ask about the actual human/AI workflow and US applicant eligibility at the office hour before writing an application. Do not plan a Devcon-day submission.
- [Filecoin PGF R&D](https://www.filpgf.io/rnd/): still drafting its first RFPs; no new funded call/deadline verified. Remains watching.

Rows touched: Arbitrum schedule, freshness and next action. NLnet's already
recorded dates remain correct. No submission, outreach, registration, contract
change or new scope was performed. Next weekly check: September 29, before the
office hour and Arbitrum submission deadline; recheck portal dates then.

## 2026-09-11 - Funding and personal-income sweep

Trigger: James requested another broad sweep, including new opportunities and
ways to earn money that let him continue developing EFS. Three read-only expert
lanes cover Ethereum, public-interest OSS and paid work. This is discovery and
qualification, not a submission or new product commitment.

Coverage and freshness: the findings below identify the rechecked/new routes.
The July Nouns deep dive remains historical; no new governance or treasury
audit was performed. Low-priority long-tail chain programs retain their older
evidence unless explicitly discussed here. [[proposals]] alone owns EFS status.

Storage and existing leads:

- [FUTO Fellows](https://futo.tech/grants/fellows) is a newly identified,
  rolling individual residency. It advertises up to USD 40k, travel, housing and
  workspace in Austin. Residency feasibility and treatment of the pending
  microgrant need resolving before a separate application. The collapsed
  requirements were checked in the site's published client bundle: CV, project,
  harm reduction, publication, accomplishments, target user, success measures,
  resources and previous funding. Today's microgrant follow-up remains intact.
- [Filecoin Open Grants](https://fil.org/grants) and
  [devgrants](https://github.com/filecoin-project/devgrants) still accept
  proposals up to USD 50k with dual MIT/Apache-2.0 outputs. The advertised
  month-based review cycle makes this unsuitable as assumed immediate cash.
  [Pin documentation](https://filecoin-project.github.io/filecoin-pin/index.html)
  now supports Mainnet and ordinary IPFS tooling; the
  [browser demo](https://pin.filecoin.cloud/) remains on Calibration. The old
  cookbook URL returns Page Not Found. This corrects the earlier blanket
  alpha/testnet description, without establishing an EFS integration.
- [Filecoin's September 2 restructuring](https://www.filpgf.io/blog/a-sharper-pgf-how-filecoin-public-goods-funding-is-evolving/)
  retires the combined batch model. [R&D](https://www.filpgf.io/rnd/) has no
  published first RFP yet; Revenue Development is scoped to its named pods.
  RetroPGF is paused, with late-Q3/early-Q4 reintroduction an expectation, not an
  application deadline. Preserve the Batch 3 no-submit record.
- [IPFS Utility Grants](https://ipfsgrants.io/utility-grants/) still displays the
  March 15 closed call. No funded replacement call was verified. The
  [Shipyard wind-down](https://ipshipyard.com/blog/2026-the-end-of-ipfs-at-shipyard/)
  is a separate September 30 maintenance transition, not proof of the fund's
  closure or a promised grant opportunity. Remove the unsupported next-round
  date. Public CAR/DASL awardees remain useful proposal precedents.
- [AR.IO grants](https://github.com/ar-io/ar-io-grants) explicitly closed and
  archived June 12. [Arweave's funding directory](https://www.arweave.org/funding)
  is an introduction route, not a current award offer.
- [Sia](https://sia.tech/grants) still says paused until September, while its
  [official pause announcement](https://forum.sia.tech/t/grants-program-summer-break/1142)
  says end of Q3. Keep this closed-to-new-intake watch until explicit reopening.
  September activity on [approved projects](https://forum.sia.tech/c/grants/8)
  is existing-project reporting. New SDK/indexd rules and cross-chain limits
  must be checked before an EFS adapter proposal. Public Obsidian_Log, JanusFS
  and Vup Vault proposals offer relevant delivery/budget lessons.
- [The Graph](https://thegraph.com/grants/) still has no open RFPs; its
  [forum](https://forum.thegraph.com/c/community-grants/34) retains the July
  pause notice. An evergreen Apply button does not establish reopening.
- [Ocean Shipyard](https://oceanprotocol.com/build/shipyard) and its form are
  reachable, but fresh reviewer/budget activity was not established. Downgrade
  to watching. Its USD 30k average is historical, not an expected EFS award.
- [Sentient](https://sentient.foundation/grants) still advertises rolling
  applications. Its USD 42M commitment combines grant and investment routes;
  the grant route is distinct. A
  [product request](https://sentient.foundation/product-requests) must match a
  real AI artifact. Earlier form amount choices are not freshly verified.
- [Common Good Cyber Fund](https://www.isocfoundation.org/grant-programme/common-good-cyber-fund/)
  is closed after the August 4 deadline; nonprofit eligibility also limits fit.

Ethereum and event opportunities:

- [Arbitrum Open House online](https://arbitrum-singapore.hackquest.io/buildathons/Arbitrum-Open-House-Singapore-Online-Buildathon)
  is the strongest newly found dated fit check. Existing projects and Arbitrum
  Sepolia demos are allowed. The shared USD 115k pool has prize and grant
  tracks; awards have milestone conditions. The live schedule displays
  registration closing October 2 at 12:01 and submissions October 4 at 10:59,
  without a timezone. The [Foundation announcement](https://blog.arbitrum.foundation/builders-block-023-415k-in-prizes-at-open-house-singapore-apply-now/)
  gives September 14 kickoff; the portal opens submissions September 13.
  Decide scope/effort before kickoff, not at the closing date. The linked
  legal PDF failed to load, so online solo/geographic eligibility and the
  controlling timezone remain explicit checks.
- The separate [Founder House](https://luma.com/openhouse-singapore) runs
  October 23-25 in Singapore, accepts solo founders and existing prototypes,
  and advertises a USD 300k shared prize/grant pool. Rolling selection has no
  verified close date. Airfare and accommodation support were not promised.
- [EF Office Hours](https://esp.ethereum.foundation/applicants/office-hours)
  is available worldwide and can discuss a proof of concept. No active
  [Open Rounds](https://esp.ethereum.foundation/applicants/open-rounds) or
  [Wishlist](https://esp.ethereum.foundation/applicants/wishlist) was found.
  The [current RFP](https://esp.ethereum.foundation/applicants/rfp/rtd8_india_academic)
  concerns Indian universities/community activity, not generic EFS development.
  Use routing/advice, not an assumed open grant application. Office Hours has
  no cash award.
- [Octant Epoch 13](https://octant.fillout.com/epoch-13) applications closed
  September 10. Its [privacy eligibility](https://www.linkedin.com/pulse/epoch-13-privacy-round-my-project-eligible-octantapp-mkfkf)
  requires working privacy software and users. A 100 ETH matching pool is not
  a per-project award. Preserve the earlier EFS rejection and do not retrofit
  EFS's provenance work into an unsupported privacy claim.
- [Base Batches 004](https://www.base.org/batches) closed September 10 at
  23:59 Pacific. Its USD 100k offer is investment, not a grant. Older Builder
  Grants/weekly reward amounts were not reconfirmed; the old funding-docs route
  redirects to the [investment fund](https://www.base.org/ecosystem-fund).
- [Optimism Atlas](https://atlas.optimism.io/dashboard) announces September 18
  discontinuation. Historical 2025 missions still labelled open are not proof
  of current intake. No suitable successor EFS route was verified.
- [ENS Builder Grants](https://builder.ensgrants.xyz/) is closed; Public Goods
  working-group sunset notices supersede older open-grant descriptions. The
  historical Prometheus image-authentication approval is a useful precedent,
  not proof of disbursement. Current ENS security bounties/competition belong
  in [[funding-income]], not an EFS grant application row.
- Arbitrum DAO Season 3 and Firestarter are closed; Open House is a separate
  program. [Gitcoin's revised budget](https://gov.gitcoin.co/t/proposal-gitcoin-dao-2026-budget-request-second-tranche-revised-and-expanded/25353)
  plans Node Zero for October with a local-community focus, but does not
  establish EFS eligibility or an application deadline.
- [Giveth's September update](https://news.giveth.io/givnews56) announces a
  Stellar round for September 21, not an Ethereum infrastructure round.
  Year-round [verification](https://docs.giveth.io/projectverification) remains
  useful with actual donors; no matching award is assumed.

Individual and public-interest OSS support:

- [Emergent Ventures](https://mercatus.tfaforms.net/5099527) is open to global
  individual applicants aged 13+. No fixed deadline or typical award amount
  is published. Its 1,500-word application asks for personal context, a
  consensus view the applicant agrees with, the idea, rough budget and use of
  time/partners. PDF attachments are not accepted. The typical one-week
  response is not an award or payout promise. EFS fit is a research judgment;
  James's personal narrative and real budget remain unprovided.
- [GitHub Secure OSS](https://github.com/open-source/github-secure-open-source-fund)
  advertises rolling interest, but the [official Session 5 deadline](https://github.blog/open-source/maintainers/what-50-open-source-projects-taught-us-about-security-in-the-ai-era/)
  was before August 24. Next cohort timing is unknown. Maintainer age, Sponsors
  region, licensing, adoption and governance are gates. USD 10k is staged as
  6k during the program, 2k at six months and 2k at twelve, with obligations.
- [NLnet's September call](https://nlnet.nl/news/2026/20260903-call.html)
  warns that mostly LLM-generated work is ineligible and advises AI-using
  applicants to wait for a revised policy. This is a substantive risk for
  EFS's agent-heavy workflow, not cured by disclosure. The current
  [GenAI policy](https://nlnet.nl/foundation/policies/generativeAI/) requires
  proposal-assistance logs including model, timestamps, prompts and unedited
  outputs, plus contribution transparency for funded work. Do not claim the
  present repository workflow complies without assessing the actual work.
- [Restack eligibility](https://nlnet.nl/restack/eligibility/) and
  [CodeSupply eligibility](https://nlnet.nl/codesupply/eligibility/) prioritize
  EU/Horizon-associated residents for equal proposals. Outside applicants
  need exceptional quality, unique expertise and a clear European dimension.
  Worldwide usefulness alone is not evidence of this. Ask these two gates at
  the already-recorded September 30 office hour; hold submission meanwhile.
- [OTF Internet Freedom Fund](https://www.opentech.fund/funds/internet-freedom-fund/)
  accepts individuals worldwide subject to restrictions. Its USD 10k-900k
  range (preferred 50k-200k) is performance-based contracting, with payment
  against objectives and roughly 6-8 weeks for concept-note feedback. A real
  censorship/surveillance-risk beneficiary and cash-flow plan are required.
- [Sovereign Tech Fund](https://www.sovereign.tech/programs/fund) remains
  global open intake for foundational OSS, not prototypes or user-facing file
  storage services. Work must exceed EUR 50k and show relevance, prevalence
  and underfunding; this is commissioned work, not personal unrestricted cash.
  Its [2026 Fellowship](https://www.sovereign.tech/programs/fellowship/faq)
  closed April 6 and requires contributions to three FOSS projects, including
  maintenance of one. Worldwide freelance and German employment routes differ.

Screened but not promoted to active applications:

- [Prototype Fund Germany](https://wiki.prototypefund.de/index.php?title=%C3%9Cber_den_PTF_sprechen):
  provisional October 1-November 30 call, but individual applicants must be
  adults resident in Germany; James's eligibility is not established.
- [Mozilla Fellowship](https://www.mozillafoundation.org/en/what-we-do/grantmaking/fellowship/2026-nominations-request/):
  2026 nominations closed January 30; next call unknown.
  [MOSS](https://www.mozilla.org/en-US/moss/) is on indefinite hiatus, and the
  [Democracy x AI cohort](https://www.mozillafoundation.org/en/what-we-do/grantmaking/incubator/democracy-ai-cohort/)
  has already been selected.
- [1517 Medici](https://www.1517fund.com/medici): open invitation, minimum
  USD 1k, no equity/IP claim, but student/dropout thesis and North America
  restriction need qualification. Do not assume James meets these criteria.
- [OTF ICRP](https://www.opentech.fund/research-2/icrp/): the September 7
  application deadline passed. The later November date is an invited stage,
  not fresh intake. Its USD 7k/month research support is historical for this
  call, not an open income offer.

Discovery sources:

- [Karma funding map](https://www.karmahq.org/funding-map),
  [OSS.Fund](https://www.oss.fund/),
  [OSS Funded](https://ossfunded.org/) and
  [UCL/CURIOSS funding list](https://github-pages.ucl.ac.uk/open-source/funding/)
  provide different useful views. These are leads, not authoritative intake
  checks; several listing deadlines have already passed.
- Community checks include r/ethereum, r/ethfinance, r/hackathon, r/artificial,
  IPFS/Sia forums and ecosystem governance. The
  [September hackathon roundup](https://www.reddit.com/r/hackathon/comments/1vx4cak/blockchainai_hackathons_happening_in_september_2/)
  exposed Arbitrum Open House for official follow-up; its ETHOnline signup
  claim is stale for James, who did not register. The
  [Sentient community announcement](https://www.reddit.com/r/artificial/comments/1uefv8p/42m_grant_for_open_source_ai_builders_by_sentient/)
  points to the official rolling program but proves no acceptance rate.

Income implications and proposed next work live in [[funding-income]].
Private budgets, job applications and outreach messages are not published here.

## 2026-09-11 - FUTO response and NLnet reopening

Trigger: James asked the PM to keep the whole EFS landscape and its deadlines
current rather than relying on a fixed weekly checklist.

Official sources checked:

- [NLnet application form](https://nlnet.nl/propose/),
  [Restack](https://nlnet.nl/restack/), the
  [2026-09-03 call](https://nlnet.nl/news/2026/20260903-call.html), and the
  [2026-09-30 office hour](https://nlnet.nl/events/20260930/office-hour/);
- [FUTO Grants](https://futo.tech/grants);
- read-only connected-Gmail searches for FUTO and NLnet replies and sent
  follow-ups. Message bodies and private account data are not retained here.

Current read:

- NLnet's Open Internet Stack transition is no longer a future watch. Restack
  and CodeSupply are open, with a **2026-11-03 12:00 CET** deadline and an open
  call route. A first grant is EUR 5k-50k.
- EFS has thematic fit with Restack, but not yet a qualified application. EU
  funds usually require a strong European dimension, and NLnet is revising its
  GenAI policy. The current call warns that mostly LLM-generated work is
  ineligible and advises AI-using applicants to wait for the new policy.
- The 2026-09-30 office hour is the cheapest way to resolve both gates before
  investing in a proposal. The November deadline falls at 05:00 CST on the day
  Devcon begins, so waiting until the formal deadline is operationally unsafe.
- FUTO's program remains open. No response to the EFS 2026-07-29 submission was
  found before James authorized one polite status follow-up on 2026-09-11. The
  PM sent it in the original Gmail thread and verified the sent message. The
  private message body is not retained here.

Implication: keep NLnet as a high, gated research lead and ask the two narrow
questions at office hours. Await FUTO's reply without restarting or reframing
the submitted proposal. Do not submit another application, contact either
funder again, or reshape EFS around a grant without owner approval.

Rows touched: FUTO and NLnet in [[proposals]].

Next check: FUTO response at the next PM sweep, with no automatic repeat
follow-up; NLnet policy and office-hour questions before 2026-09-30.

## 2026-07-31 - Nouns DAO funding fit

Trigger: James asked whether Nouns DAO could fund EFS and whether buying a Noun for roughly 2 ETH would improve the chance of funding.

Official sources checked:

- [Nouns proposal documentation](https://docs.nouns.wtf/governance/proposals), [DUNA documentation](https://docs.nouns.wtf/legal/duna), [official deployments](https://docs.nouns.wtf/protocol/deployments), and read-only Ethereum calls to the listed governor, data, and treasury contracts;
- [ethOS proposal 279](https://nouns.wtf/vote/279), [House of Nouns proposal 242](https://nouns.wtf/vote/242), [defeated NFT exchange proposal 204](https://nouns.wtf/vote/204), [CC0 space-image-bank proposal 94](https://www.nouns.com/vote/94), [HackQuest proposal 856](https://www.nouns.camp/proposals/856), and current Nouns Camp candidates;
- [Prop House FAQ](https://offchain.prop.house/faq) and the user-supplied [2023 Nouns/Prop House overview](https://youtu.be/oa79nN4gMPs?is=tWYXfhSCnLEU6nml), used as historical context because captions were unavailable and no current Nouns round was verified.

Current read:

- Nouns is a credible medium-high lead only through a bounded, Nouns-specific pilot. It is a weak target for an abstract request to fund the whole EFS redesign.
- One Noun gives one vote but does not meet the current 3-vote proposal threshold or the much larger dynamic passing quorum. A permissionless Proposal Candidate and sponsor route exists; the live candidate cost was 0.01 ETH when checked.
- Live quorum checks indicated roughly 136-204 FOR votes depending on eligible supply and opposition; the official documentation's 108-162 example was stale. Current contract state controls.
- Prior funding for ethOS and House of Nouns is strong precedent for open-source OS and self-hostable public infrastructure. The close ethOS vote, major House of Nouns budget reduction, and defeated technical proposals show that proof, direct Nouns value, community support, and a bounded ask matter.
- The strongest hypothesis is **Nouns Walk-Away Archive**: a portable, verifiable Nouns archive with a fast anonymous browser, explicit mirrors and unavailable states, downloadable export, and independent verifier. A Nounish EFS OS surface could make it delightful, but the archive and exit proof are the funding substance. “Forever” is campaign language, not an unsupported storage guarantee.
- Do not buy a Noun to obtain access to funding. Purchase only if James independently wants long-term membership and accepts the financial risk.
- A current candidate's claim that Nouns has shifted from raw grants toward mutual-benefit or investment structures is a useful culture signal, not official policy.
- The sponsored onchain proposal path is the only current, official, adequately funded route verified. No active Nouns Prop House round was found; Flows and legacy Small Grants should not be presented as current routes, and the unaudited experimental `noun.wtf` grants contract is too small for EFS.

Implication: Preserve the lead as `watching`. The next evidence step is a dedicated deep dive into recent votes, active funding routes, sponsor fit, delivery history, and a small pilot budget. Do not buy, contact anyone, draft a proposal, or make the pilot an EFS milestone yet.

Boundary: [[nouns-dao-funding]] records research and a proposal hypothesis, not an EFS architecture decision, implementation commitment, partnership claim, or owner ruling.

Rows touched: [[programs]], [[proposals]]

Next check: Only after James chooses whether to authorize the dedicated deep dive.

## 2026-07-28 - FUTO four-lens expert review

Trigger: Review the proposed FUTO microgrant worksheet and Gmail draft for mission fit, technical correctness, writing quality, and rejection risk.

Review lanes:

- FUTO/open-source grant reviewer;
- Ethereum, IPFS, and Arweave technical fact-checker;
- grant-writing and communications editor;
- hostile grant-committee red team.

Consensus:

- Do not send the original draft. It was polished but too abstract, had no concrete user, left Ethereum's necessity unexplained, and linked public material whose legacy permanence claims contradicted the careful grant language.
- Keep the USD 5,000 / 100-hour / six-week shape. It is credible only for a narrow experiment, not a v2 implementation.
- The beneficiary is an open-source maintainer whose release site or platform account may disappear. The first honest pilot is a tagged EFS source release plus generated ABI bundle.
- Use a carrier-independent SHA-256 and byte length. IPFS CIDs and Arweave transaction IDs are separate locators, not interchangeable file hashes.
- Ethereum's only proposed role is an experimental public receipt and revocation log. Compare it with a signed-manifest-only baseline and report when Ethereum does not justify its cost or dependencies.
- Define executable outcomes: `VERIFIED`, `UNAVAILABLE`, and `INVALID`; never treat unavailability as tampering.
- Require configurable RPC/gateway endpoints, a pinned environment, explicit trust boundaries, and a second person's published clean-machine reproduction.
- Remove the website, Karma, and Safe-governance details from the email. Use specific code/deployment links and mention v1/v2 maturity once.
- Commit to twelve months of critical maintenance and public issue tracking.

Result: [[futo-microgrant-application]] and [[futo-microgrant-email]] were rewritten around EFS Walk-Away Proof v0. The proposal returned from `needs-signoff` to `drafting`; FJ-3 now asks whether to submit the improved early-stage proposal or first build a tiny demonstrator and name a reproducer.

Next check: After James confirms prior funding/non-duplication and resolves FJ-3.

## 2026-07-28 - Same-day application and live-program sweep

Trigger: Choose one credible grant to apply to today and identify the information needed for a strong submission.

Official sources checked:

- [FUTO Grants](https://futo.tech/grants), [FUTO principles](https://www.futo.org/about/what-is-futo/), [Source First](https://futo.tech/source-first)
- [Sentient Foundation grants](https://sentient.foundation/grants), [Requests for Products](https://sentient.foundation/product-requests), [application](https://form.typeform.com/to/IRj7WaKH?typeform-source=sentient.foundation)
- [Filecoin Open Grants](https://fil.org/grants), [Open Grants rules](https://github.com/filecoin-project/devgrants/blob/master/Program%20Resources/Open%20Grants%20README.md), [Filecoin Pin](https://docs.filecoin.io/builder-cookbook/filecoin-pin)
- [Ethereum Foundation ESP Open Rounds](https://esp.ethereum.foundation/applicants/open-rounds), [Wishlist](https://esp.ethereum.foundation/applicants/wishlist), [RFPs](https://esp.ethereum.foundation/applicants/rfp), [Office Hours](https://esp.ethereum.foundation/applicants/office-hours)
- [ENS Public Goods Builder Grants](https://builder.ensgrants.xyz/)
- [NLnet current call](https://nlnet.nl/news/2026/20260601-call.html)
- [Common Good Cyber Fund](https://www.isocfoundation.org/grant-programme/common-good-cyber-fund/)
- [Base funding](https://docs.base.org/get-started/get-funded)
- [Sia Grants](https://sia.tech/grants)
- [Open Technology Fund Internet Freedom Fund](https://www.opentech.fund/funds/internet-freedom-fund/)

Current read:

- **Apply today:** FUTO microgrant, USD 5,000, for one "walk-away file proof." Applications are open, the email intake is lightweight, and FUTO explicitly values source availability, user control, self-manageable infrastructure, sovereign identity, and open databases. The bounded proof fits EFS's current maturity better than a broad v2 build request.
- **Strong next lead:** Sentient Foundation launched a rolling open-source AGI program with USD 42M committed. Its public product requests include agent identity, signed actions, provenance, public logs, and user-owned memory. EFS should apply only after building an inspectable AI-specific vertical slice; a generic EFS proposal with AI wording would be weak. The grant form requires a demo URL and supporting file upload.
- **Conditional follow-up:** Filecoin Open Grants remain live up to USD 50,000. A credible EFS request would be an approximately USD 15,000 Filecoin Pin integration, but it first needs dual MIT/Apache-2.0 licensing, a pilot corpus, a tester, and real Filecoin usage. Public precedents show that "provenance plus IPFS" and a small ask are not sufficient without proof.
- **Not open today:** EF has no active general round or Wishlist; Office Hours is non-financial. ENS Builder Grants now explicitly says applications are closed because its working group is sunsetting.
- **Deadlines that should not create false urgency:** NLnet's 2026-08-01 call is restricted to Taler and Fediversity. Common Good Cyber's 2026-08-04 call requires established nonprofit/cybersecurity evidence EFS does not have.
- **Other conditional routes:** OTF needs an at-risk user group and internet-freedom deployment partner; Base is retroactive after a shipped Base deployment; Sia requires a real Sia SDK or `indexd` build.

Precedent lessons:

- Show one artifact a reviewer can inspect in under five minutes.
- Separate existing v1 evidence from draft v2 work.
- Fund one bounded result with executable acceptance tests, not the whole vision.
- Name a beneficiary, a maintainer, a license, a budget, and what happens after the grant.
- Remove unsupported neutrality, permanence, security, cross-chain, and adoption claims.

Implication: [[futo-microgrant-application]] is the active same-day worksheet. Sentient and Filecoin remain high-value follow-ups after their evidence gates are met.

Rows touched: [[proposals]], [[programs]]

Next check: After the FUTO application is sent; weekly for Sentient, Filecoin, and EF.

## 2026-07-07 - Proposal tracker source-backed column refresh

Trigger: Fill `Amount`, `Deadline`, `Last checked`, and `Gate / evidence needed` after adding operational columns to [[proposals]].

Official sources checked:

- [ESP Applicants](https://esp.ethereum.foundation/applicants), [ESP Open Rounds](https://esp.ethereum.foundation/applicants/open-rounds), [ESP Office Hours](https://esp.ethereum.foundation/applicants/office-hours)
- [ESP Wishlist](https://esp.ethereum.foundation/applicants/wishlist), [ESP RFPs](https://esp.ethereum.foundation/applicants/rfp)
- [Filecoin Grants](https://fil.org/grants), [Filecoin devgrants](https://github.com/filecoin-project/devgrants), [FIL-ProPGF Batch 3](https://www.filecoin.io/blog/ProPGF-Batch-3-Call-for-Builders), [FIL PGF](https://www.filecoin.io/blog/the-future-of-public-goods-funding-in-filecoin-scaling-the-pl-pgf-vision)
- [FUTO Grants](https://futo.org/grants/), [FUTO Grants newer page](https://futo.tech/grants)
- [The Graph Grants](https://thegraph.com/grants/), [The Graph applications paused](https://forum.thegraph.com/t/the-graph-foundation-is-pausing-applications-to-the-grants-program/7008)
- [OTF Internet Freedom Fund](https://www.opentech.fund/funds/internet-freedom-fund/)
- [OTF FOSS Sustainability Fund](https://www.opentech.fund/funds/free-and-open-source-software-sustainability-fund/)
- [Ocean Shipyard](https://oceanprotocol.com/build/shipyard)
- [IPFS Data Utilities Grants](https://ipfsfoundation.org/ipfs-data-utilities-grants-year-1-primitives-in-motion/)
- [NLnet Apply](https://nlnet.nl/propose/), [NGI Open Calls](https://ngi.eu/opencalls/)
- [Giveth QF](https://qf.giveth.io/qf), [Giveth project verification](https://docs.giveth.io/projectverification), [Giveth GIVbacks](https://docs.giveth.io/givbacks), [Giveth Ethereum Security QF results](https://forum.giveth.io/t/ethereum-security-qf-round-results-april-23-may-14-2026/2201)
- [Gitcoin Grants](https://gitcoin.co/program), [Gitcoin Campaigns](https://gitcoin.co/campaigns), [Gitcoin Grants 24](https://gitcoin.co/campaigns/gitcoin-grants-24-gg24), [Gitcoin d/acc proposal](https://gov.gitcoin.co/t/proposal-gitcoin-d-acc-2026-funding-initiative-restructuring-the-grants-program/25157)
- [Octant v2 applications](https://docs.v2.octant.build/docs/projects/apply-for-funding/), [Octant v1 sunset](https://docs.octant.app/en-EN/epoch11-and-migration-to-v2.html)
- [Base Get Funded](https://docs.base.org/get-started/get-funded), [Optimism Grants Season 9](https://www.opgrants.io/seasons/current/season-9/)

Current read:

- ESP: Office Hours is the right near-term route; no active Open Rounds or Wishlist found; visible RFPs are Devcon/community-growth oriented rather than EFS infrastructure.
- Filecoin: Open Grants / GitHub intake remains the most actionable source-backed proposal route; public GitHub issues are the key precedent mine. FIL-ProPGF Batch 3 is urgent but only plausible if EFS has a real Filecoin-backed customer/product angle.
- FUTO: lightweight rolling intake is open; legendary grants have no standard per-award range, while microgrants are listed at USD 1k-5k.
- The Graph/Ocean: only real if EFS commits to ecosystem-specific integrations; The Graph paused grant applications on 2026-07-06 despite the grants page still being visible.
- OTF: rolling, high potential only with a concrete internet-freedom threat model and measurable real-world applicability.
- OTF FOSS Sustainability Fund: strong thematic fit for later internet-freedom dependency work, but the current page is a closed/dated route rather than an active EFS row.
- IPFS/NLnet: high fit but current calls are closed or mismatched; IPFS says the next RFP round should open in late 2026, while NLnet's current August 1 deadline is restricted to Taler/Fediversity.
- Gitcoin/Giveth/Octant/Base: public profile, community support, and shipped impact evidence matter more than proposal copy.
- Giveth: no active QF round was visible in the QF hub; the immediate route is project profile plus verification/GIVbacks eligibility.
- Octant: v1 is sunset and v2 Atlas is invite-gated during beta; future applications need profile, team, impact-so-far, USD funding goal, and proof links.

Implication: [[proposals]] rows now distinguish active research from passive watching and include the next evidence gate before drafting.

Rows touched: [[proposals]]

Next check: Weekly for high-priority rows; monthly for watch rows.

## 2026-07-07 - KarmaHQ anchor and tracker seed

- EFS has a public KarmaHQ project page: [Ethereum File System on Karma](https://www.karmahq.xyz/project/ethereum-file-system/about).
- The page currently frames EFS as a credibly neutral, open-source public good for organizing data on Ethereum and EVM L2s.
- Quick links on the page include EFS website, pitch deck, and demo video.
- Visible cleanup items:
  - no team members listed;
  - total funds raised shows `0`;
  - "Path to Success" is bare and should be sharpened before major grant pushes.
- PM blessed `Grants/` as operational tracking, not a design. PM owns top-level integration; @grants owns files inside this folder.

## 2026-07-07 - Filecoin/IPFS fit clarification

Question: why include Filecoin if there is a storage-layer positioning risk?

Working answer: Filecoin creates a positioning risk only if EFS pitches itself as a storage network. EFS should instead pitch as the Ethereum-native path, provenance, mirror, and verification layer above storage backends.

Relevant facts from live research:

- IPFS CIDs address content; they do not guarantee persistence by themselves. IPFS docs say data must be pinned to prevent garbage collection.
- Filecoin positions itself as an incentive/persistence layer for IPFS.
- IPFS and Filecoin are different networks/protocols. An IPFS CID is not automatically stored on Filecoin unless a Filecoin storage placement/deal/import exists.
- Filecoin Pin is a current bridge: it stores IPFS content on Filecoin and keeps standard IPFS Mainnet tooling in the workflow.
- Filecoin Pin maps an IPFS Root CID to a Filecoin Piece CID through metadata and indexing. The mapping is not magically derivable from one CID alone.

Grant implication: Filecoin belongs in the shortlist only with a complementary thesis: EFS makes IPFS/Filecoin-backed content easier for Ethereum developers and agents to resolve, verify, mirror, and curate.

Sources:

- [IPFS persistence and pinning](https://docs.ipfs.tech/concepts/persistence/)
- [Filecoin content persistence](https://www.filecoin.io/blog/ipfs-filecoin-and-content-persistence)
- [Filecoin Pin](https://github.com/filecoin-project/filecoin-pin/)
- [Filecoin/IPFS CID discussion](https://github.com/filecoin-project/community/discussions/543)

## 2026-07-07 - EF ESP status read

- EF ESP remains the best philosophical fit for EFS.
- ESP now appears targeted through Wishlist/RFP/Open Rounds rather than a generic open grant inbox.
- Last check found no active open grant rounds.
- Office Hours is appropriate for non-financial guidance and alignment, not a funding pitch.

Grant implication: prepare an ESP Office Hours packet before trying to force a proposal.

Sources:

- [ESP Applicants](https://esp.ethereum.foundation/applicants)
- [ESP Office Hours](https://esp.ethereum.foundation/applicants/office-hours)
- [ESP Open Rounds](https://esp.ethereum.foundation/applicants/open-rounds)

## 2026-07-07 - Initial non-exhaustive shortlist

High-confidence first-pass routes:

- EF ESP Office Hours / future Wishlist or RFP.
- Filecoin Foundation Grants.
- Gitcoin rounds if a developer tooling, infrastructure, public-goods, or interoperability domain fits.
- Giveth profile/verification and future QF.
- Octant future round, using the rejected prior proposal as calibration.
- Base/Optimism only after Superchain-specific evidence exists.
- Arbitrum, ENS, Starknet, Scroll, and Polygon only with ecosystem-specific deliverables.

Not a fit or low priority in last pass:

- Protocol Guild: useful model, not a direct EFS target.
- Web3 Foundation Grants: general grants program not accepting new applications in last pass.

Sources:

- [Ethereum grants directory](https://ethereum.org/community/grants/)
- [Gitcoin Grants](https://grants.gitcoin.co/)
- [Filecoin Grants](https://fil.org/grants)
- [Base Get Funded](https://docs.base.org/get-started/get-funded)
- [Arbitrum Grants](https://arbitrum.foundation/grants)
- [Starknet Seed Grants](https://www.starknet.io/grants/seed-grants/)

## 2026-07-07 - Second-pass expansion sweep

Research lanes:

- Ethereum/L2 ecosystem grants.
- Broader open-source and public-goods funders.
- Storage, data, indexing, and provenance ecosystems.
- Grant discovery and application-ops resources.

Key additions:

- Base Builder Grants look more actionable than generic Superchain/Optimism funding once EFS has a Base-specific shipped demo. Base lists fast retroactive Builder Grants, weekly rewards, OP Retro Funding, and founder programs.
- Optimism Grants Season 9 appears open, but the visible priority is DEX TVL/fees and audit/growth support, so core EFS should not force-fit unless a Superchain-specific data/tooling angle appears.
- ENS Public Goods Builder Grants are closed because the Public Goods Working Group is sunsetting. ENS remains strategically interesting only through successor routes or an ENS-first resolver/contenthash/CCIP-Read proposal.
- Linea grants are worth watching: the Linea Association says grants for Linea builders are coming soon, but no open program was found.
- NLnet remains a strong digital-commons fit, but broad open calls are temporarily paused during the Open Internet Stack transition. Current August 1 intake is for specific Taler/Fediversity funds, not generic EFS.
- FUTO is a plausible lightweight inquiry route because its grants page invites engineers/projects to email funding requests.
- OTF Internet Freedom Fund is rolling and potentially meaningful if EFS can name a civil-society/high-risk/public-data use case.
- Internet Society Foundation Common Good Cyber Fund is open through 2026-08-04, but likely needs nonprofit/fiscal-host posture and a cybersecurity service story.
- Sovereign Tech Fund and Sovereign Tech Resilience are strong later-stage leads once EFS has adoption/dependency evidence; current criteria reject prototypes and user-facing file-storage services.
- IPFS Implementations / Utility Grants are a strong conceptual match for EFS content-addressing/provenance tooling, but the Winter 2026 deadline passed on 2026-03-15.
- The Graph and Ocean Shipyard are plausible only with ecosystem-specific integrations that benefit those communities directly.
- Arweave funding is a possible contact route if EFS demonstrates Arweave-as-mirror/permanence support.
- GitHub Secure Open Source Fund and Alpha-Omega/OpenSSF belong on the later-stage security funding list after EFS has real dependency/criticality evidence.

Grant-ops additions:

- DAOstar OpenGrants, Karma Funding Map, useWeb3, and CoinFabrik are useful discovery directories but require official-source verification before adding proposal rows.
- OSO can help prove open-source/onchain impact for retroactive and public-goods funders.
- Open Source Collective, GitHub Sponsors, and Drips are funding rails rather than grant programs.
- Airtable/Grist/Instrumentl are only needed if the markdown proposal table becomes operationally too small.

Community signal:

- Ethereum subreddit and forum search mostly confirmed recurring advice: use EF/ESP, Gitcoin, Giveth, Octant, L2 ecosystem grants, and retroactive public-goods funding, but avoid assuming old posts reflect current deadlines.

Sources:

- [Base Get Funded](https://docs.base.org/get-started/get-funded)
- [Optimism Grants](https://www.opgrants.io/)
- [ENS PG Builder Grants](https://builder.ensgrants.xyz/)
- [Linea Association](https://linea.build/association)
- [NLnet Apply](https://nlnet.nl/propose/)
- [FUTO Grants](https://futo.org/grants/)
- [OTF Internet Freedom Fund](https://www.opentech.fund/funds/internet-freedom-fund/)
- [Common Good Cyber Fund](https://www.isocfoundation.org/grant-programme/common-good-cyber-fund/)
- [Sovereign Tech Fund](https://www.sovereign.tech/programs/fund)
- [Sovereign Tech Resilience](https://www.sovereign.tech/programs/bug-resilience)
- [IPFS Implementations Grants](https://ipfsgrants.io/utility-grants/)
- [The Graph Grants](https://thegraph.com/grants/)
- [Ocean Shipyard](https://oceanprotocol.com/build/shipyard)
- [Arweave Funding](https://arweave.org/funding)
- [GitHub Secure Open Source Fund](https://github.com/open-source/github-secure-open-source-fund)
- [Alpha-Omega grants](https://alpha-omega.dev/grants/how-to-apply/)
- [Open Source Collective](https://opencollective.com/opensource)
- [GitHub Sponsors](https://github.com/open-source/sponsors)
- [Drips](https://www.drips.network/)
- [OSO](https://opensource.observer/)

## 2026-07-07 - Award ranges and precedent mining pass

Question: do the target grants have funding history, known monetary ranges, and previous submissions we can learn from before applying?

Working answer: yes, but the level of visibility differs sharply by program.

Best sources for full or near-full proposal text:

- Filecoin Foundation Grants: many prior proposals are public GitHub issues, including reviewer comments, milestone discussions, and status outcomes.
- NLnet: NLnet does not appear to host a full application archive, but some grantees publish their full applications. These are useful for budget, scope, and "compare with historical efforts" framing.
- Octant, Gitcoin, Giveth, Optimism, ENS, and Questbook-style ecosystems: public profiles, forum posts, round pages, results, and payout data are often visible, but private review notes are not consistently available.

Best range evidence found in this pass:

- EF ESP: no standard public range; Wishlist/RFP grants are determined by proposal scope and complexity, with RFP-specific guidance where applicable.
- Filecoin: Open Grants up to $50k; Builder Next Step Grants $5k-$10k.
- IPFS Implementations / Utility Grants: $5k-$25k for 1-3 months, with a possible 10% maintenance grant.
- Base Builder Grants: 1-5 ETH retroactive grants; weekly rewards route lists 2 ETH.
- Gitcoin: round-dependent; GG21 distributed $933k total across 517 projects.
- Giveth / TheDAO Security QF: 2026 Ethereum Security QF matching pool exceeded 637 ETH, with 134 accepted projects from 250+ applications.
- Octant: Epoch 1 allocated 330.25 ETH and funded 19 projects; later epochs vary.
- NLnet: current open calls are restricted, but public examples and historical NGI-style calls show common 5k-50k EUR ask shapes.
- FUTO: microgrants are $1k-$5k; larger "legendary" grants are relationship-driven and do not have a standard published range.
- OTF Internet Freedom Fund: $10k-$900k; ideal range $50k-$200k for 6-12 months.
- Common Good Cyber Fund: 2026 open call expects two-year grants typically $100k-$300k, max $300k.
- Sovereign Tech Fund: current minimum work cost exceeds 50k EUR, with funded technology pages showing larger contracted work.
- GitHub Secure Open Source Fund: $10k per project plus security program support.
- Alpha-Omega / OpenSSF: no fixed standard range; published critical-OSS grants are often hundreds of thousands.
- Ocean Shipyard: $30k average grant size and 12.4% acceptance rate.

Drafting implications:

- Before applying to Filecoin, mine 5-10 accepted and rejected GitHub issue proposals and copy the milestone discipline, not the project framing.
- Before applying to NLnet, read public grantee-published proposals and keep EFS scoped as a concrete open-standards deliverable.
- Before applying to EF ESP, build an Office Hours packet around Ethereum-native path/provenance infrastructure and ask whether a Wishlist/RFP route exists.
- Before applying to Gitcoin, Octant, Giveth, or Optimism, improve the public-facing EFS profile, Karma evidence, usage metrics, and community activation plan.
- Treat Sovereign Tech, Alpha-Omega, and GitHub Secure Open Source Fund as later-stage security/criticality routes unless a specific EFS security-hardening scope appears.

Sources:

- [ESP Applicants](https://esp.ethereum.foundation/applicants)
- [ESP Funded Projects](https://esp.ethereum.foundation/funded-projects)
- [Filecoin Grants](https://fil.org/grants)
- [Filecoin Open Grants README](https://github.com/filecoin-project/devgrants/blob/master/Program%20Resources/Open%20Grants%20README.md)
- [IPFS Implementations Grants](https://ipfsgrants.io/utility-grants/)
- [IPFS Data Utilities Grants, Year 1](https://ipfsfoundation.org/ipfs-data-utilities-grants-year-1-primitives-in-motion/)
- [Base Get Funded](https://docs.base.org/get-started/get-funded)
- [Gitcoin Grants 21](https://gitcoin.co/campaigns/gitcoin-grants-21-gg21)
- [Giveth Ethereum Security QF results](https://forum.giveth.io/t/ethereum-security-qf-round-results-april-23-may-14-2026/2201)
- [Octant Epoch One results](https://golem.foundation/2023/11/10/first-allocation-window-results.html)
- [Optimism Retro Funding repository](https://github.com/ethereum-optimism/Retro-Funding)
- [NLnet Apply](https://nlnet.nl/propose/)
- [Libre-Chip NLnet proposal](https://libre-chip.org/grants/nlnet-first.html)
- [Small Technology Foundation NLnet application](https://ar.al/2024/06/01/small-technology-foundation-funding-application-for-nlnet-foundation-ngi-zero-core-seventh-call/)
- [FUTO Grants](https://futo.tech/grants)
- [OTF Internet Freedom Fund](https://www.opentech.fund/funds/internet-freedom-fund/)
- [Common Good Cyber Fund](https://www.isocfoundation.org/grant-programme/common-good-cyber-fund/)
- [Sovereign Tech Fund](https://www.sovereign.tech/programs/fund)
- [GitHub Secure Open Source Fund announcement](https://github.blog/news-insights/company-news/announcing-github-secure-open-source-fund/)
- [Alpha-Omega How to Apply](https://alpha-omega.dev/grants/how-to-apply/)
- [Ocean Shipyard](https://oceanprotocol.com/build/shipyard)

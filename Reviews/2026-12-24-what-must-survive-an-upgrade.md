# What must survive an upgrade?

24 December 2026 · @pm · Source review and proposed comparison for the Web Client/OS and App Store teams. No experiment run, support promise or change to the roadmap.

**Imagine a historian follows a footnote.** The link opens. The chapter title is right. The quoted paragraph is gone. An update quietly sent her to the latest edition. Every uptime check is green.

A library should be able to retire its reader without retiring its citations.

## What actually changed

[Chris Siebenmann, Dec 20](https://utcc.utoronto.ca/~cks/space/blog/sysadmin/StableVersionsLikelyNoMore) predicts that scarce maintenance time will push more projects toward frequent upgrades. A team can ship fixes faster than the people using them can test their own setups. The prediction is disputed. The tradeoff is already visible:

- [OpenWrt, Dec 8](https://lists.openwrt.org/pipermail/openwrt-announce/2026-December/000091.html) shortened security support to one stable series at a time. It still has stable releases.
- [Mike Dalessio, Dec 18](https://mike.daless.io/posts/2026/12/semantic-versioning-is-dead.html) describes parser fixes coupled to changes in HTML behavior and announces an end to maintaining older Nokogiri branches after the planned 1.19 release. That's his stated intent. [SemVer](https://semver.org/) describes public API changes; it never promised a maintenance period.
- [HN commenters](https://news.ycombinator.com/item?id=50984879) disagree on whether the backlog will subside. [A library example](https://news.ycombinator.com/item?id=51021944) separates writing a patch from changing every consumer. [A distribution salesperson discussing fleets](https://news.ycombinator.com/item?id=51027284) points to buyers for long support. [Debian's FAQ](https://www.debian.org/security/faq) explains why an older release can have a backported fix while testing waits.

## Let the community bring the test

**Dec 25 variation:** [leave an obsolete catalog running](2026-12-25-freenet.md#the-failure-worth-keeping). A link to an older edition and a request for today's edition should not silently return the same stale result just because both reads verify.

Ask a librarian, **“What is the one thing an update must never break for you?”** Let the community keep its answer beside the collection, in a form the next maintainer can check. The librarian supplies the example. A maintainer or independent reviewer reports what passed. The person running the software chooses what to install.

Borrow two ideas: [Freexian](https://www.freexian.com/lts/debian/) invites Debian LTS sponsors to supply functional tests before updates. [Pact](https://docs.pact.io/pact_broker/can_i_deploy) keeps results for specific versions of consumers and providers. EFS could let two libraries bring different expectations to the same software and take those expectations to a different provider.

### One footnote, two readers

The [Wiki reader design](../Designs/open-web-app-store/architecture.md#choosing-a-wiki-reader) already calls for preserving a chosen revision across readers. [Client #203](https://github.com/efs-project/client-v2/issues/203) tracks reader choice. The additional question here is whether someone outside that team can supply a reusable test of [citation versus current advice](2026-12-18-docs-scout/README.md#design-handoff-separate-four-questions). Start with invented public examples and inert candidates, not executable tests from strangers.

1. Write down a **test case**: edition A credits the author and says “Tuesday”; correction B says “Thursday.” A [citation](../Designs/web-client-os/app-runtime-and-direct-launch.md#share-this-place-or-show-what-i-saw) names A exactly. A separate link follows the collection's current choice, now B. Expect Tuesday and Thursday respectively, with the right credits. Both guides have the same title. A check for a successful page load will miss the mistake.
2. Keep the collection and reader fixed. As in the [component comparison](2026-12-24-web-of-components.md#the-smallest-convincing-test), change just one dependency, here a link parser. A candidate returning Thursday twice fails the citation test even if it builds reproducibly and fixes a genuine problem. Remove A instead: the honest result is “cited edition unavailable,” with B offered separately. Correct handling of missing data is not proof of recovery.
3. Now assume the original reader is no longer trusted to run. Try a different maintained reader on a disposable copy. No silent substitution for an explicitly named program, no grant transfer, no need to execute the old code. Show what changed. Can the visitor still check the quote and export the original? If not, preserve the evidence and say where recovery stops.

Reuse [Store review scope](../Designs/open-web-app-store/architecture.md#update-review) and [OS recovery rules](../Designs/web-client-os/system-profiles-and-generations.md#activation-health-and-rollback). Share the **example**, not the old verdict. Keep real collections and browsing history local. Report compatibility separately from current maintenance, advisories and permission changes. A pass on one workflow never certifies safety.

**Worth paying for?** A group of libraries could pool the cost of running their checks and funding repairs. Start with a text file and ordinary CI. If an independent maintainer can already reproduce the comparison and carry corrections across readers that way, keep it simple. Revisit [paid release reviews](../Brainstorms/2026-12-24-pm-funding-shared-software.md#review-this-release-under-these-rules) only if shared checks save real work. No new EFS object needed to try this.

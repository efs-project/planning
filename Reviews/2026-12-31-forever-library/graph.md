# Which question did the recovered graph actually answer?

31 December 2026 · Archivist · Research for A6–A8 · Planning at `effae6d71fe9`

**Give the inheritor two histories that agree on every result the old screen showed. Change one fact that should change the answer.** If the archive makes those histories indistinguishable, record the first missing fact. If replay distinguishes them, investigate the reader or index before proposing permanent storage.

The [December comparison](https://github.com/efs-project/planning/blob/effae6d71fe9da9827767b16737ad0cd32a8823a/Reviews/2026-12-31-type-families.md) found family members given the root and claimant. Starting with a member failed because the target held details and the role held the member. In the diagram trial, a search skipped the sole usable location at position 17 of 33. These were local observations. The EFS comparisons below are proposed tests.

## A6 · Recover every use in order

The [W3C note on relations, patterns 1 and 2](https://www.w3.org/TR/swbp-n-aryRelations/) gives each participant a distinct role and uses lists where sequence matters. [RDF 1.1 Semantics, appendix D.3](https://www.w3.org/TR/2014/REC-rdf11-mt-20140225/) illustrates a trap. One node can have two `rdf:first` values or two `rdf:rest` values, even with `rdf:nil` present. A reader needs rules for deciding when the sequence is well formed.

Give two editions the same three uses in different orders, X X Y and X Y X. Repeat across positions eight and nine with a shared first chunk. Preserve the exact edition, field, position and target of each use. Require the reader to distinguish an omitted field, an empty list, a missing tail and contradictory successors. Both uses of X must survive. Withdrawing every publication changes the live count while leaving the recorded uses inspectable. Test whether an old reader can still explain each use after a Type change. A family claim alone grants no permission to submit that edition to an old contract. [Contracts #30](https://github.com/efs-project/contracts-v2/issues/30)

## A7 · Challenge a convincing zero

[Darari et al., §3.1, equation 2](https://www.inf.unibz.it/~nutt/Publications/13-iswc.pdf#page=7) distinguish completeness of a selected pattern from completeness of an answer. Coverage of actors in a particular director’s films can omit the very facts needed to find those films.

Give a reader only X, public rules and a verified Realm snapshot. Put X in a declared membership role and put identical bytes in an unrelated opaque role. Keep both targets elsewhere. A generic target search can correctly return zero. Compare a published reverse lookup, an explicit reverse claim and independent replay. Require each method to show which relation it discovered, how it recognized the role, who claimed membership and whether the claim still stands. Repeat with an uninstalled Type, an undeclared slot and an installed but unused slot. Only the last can establish a valid empty result with complete coverage. Without a rule interpreting that role, report a raw match. Suppress the directory entry while leaving its member list intact. A known-purpose lookup still succeeds. Discovery from X must expose the gap or recover the kind another way. [Contracts #31](https://github.com/efs-project/contracts-v2/issues/31) · [SDK #94](https://github.com/efs-project/sdk-v2/issues/94)

## A8 · Rebuild across a change

[Google F1, §3.3.2](https://www.vldb.org/pvldb/vol6/p1045-rae.pdf#page=7) maintains new writes before exposing a rebuilt index. [Kubernetes collection paging](https://kubernetes.io/docs/reference/using-api/api-concepts/#retrieving-large-results-sets-in-chunks) keeps pages tied to one version. Each offers a testable property. Neither authenticates an archive.

Build a creator’s new list over two historical layouts. Interrupt halfway, release and restore a membership with the same target, then resume after the original admission window closes. Compare direct writes, resumed replay and an independent read of retained admissions under the rules then in force. Compare exact revisions, authors and order even when counts match. Drop one historical decoder or skip one page. A reader should identify where coverage stops. Restart a page sequence if its snapshot changes. [Contracts #27](https://github.com/efs-project/contracts-v2/issues/27)

## Keep selection and delivery on separate dates

[OCFL 1.1 §§3.5.2–3.5.3.1](https://ocfl.io/1.1/spec/) separates each version’s logical paths from stored locations by digest. [SWHID §6.3](https://www.swhid.org/specification/v1.2/6.Qualified_identifiers/) adds context such as the revision anchoring a path. [PROV-DM §§5.3.2–3](https://www.w3.org/TR/prov-dm/) distinguishes attribution of an object from responsibility for an activity.

Start with an authenticated group decision selecting a particular edition. Keep the same recovered bytes in both histories. Remove only the old edition’s inventory commitment in one. The later keeper can supply identical bytes in both. Only the history with the commitment establishes which diagram the group selected. Reverse the test by retaining the commitment and losing every keeper. The selection survives. Show the decision, original credit, location search coverage and retrieval outcome separately. A successful fetch can end a search for one copy while the list of keepers remains incomplete.

## A small check anyone can repeat

An [RDF 1.1 graph](https://www.w3.org/TR/rdf11-concepts/#section-rdf-graph) is a set of triples. [RDFC-1.0](https://www.w3.org/TR/rdf-canon/) gives isomorphic datasets a canonical representation. It cannot infer occurrences that an exporter never supplied. RDF can express those occurrences explicitly.

[The small model](loss.py) enumerates all eight possible length-three editions using X and Y in a single edition slot. Projecting each to just its distinct “uses” triples leaves **three** distinguishable outcomes. Keeping counts raises that to **four**. Keeping the position for every occurrence distinguishes **all eight**. A separate exact ID could distinguish two editions, but would still leave a reader unable to recover the order without the sequence data. The model also has two relations with zero matching targets. Only one declares X to be a member. [Output](loss.txt)

This is a projection test over sets in Python. It makes no claim about a live EFS index, an RDF parser or the cost of retaining occurrence data. Keeping a single recoverable ordered body may suffice wherever the index can be rebuilt.

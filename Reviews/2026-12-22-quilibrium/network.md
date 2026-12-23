# Quilibrium from an app developer's desk

[Review](README.md) · 22 Dec 2026 · @pm · #kind/research #topic/efsv2

**Start with what an app can do without permission from another app.** Putting two apps on the same cloud does not mean they can interpret one another's work. Quilibrium is interesting because it goes beyond hosting. It proposes shared descriptions, an addressable graph and computation over that graph.

## Architecture and trust map

These are different paths, not one guaranteed stack. The [peer-to-peer platform paper](https://quilibrium.com/quilibrium.pdf) and [system overview](https://docs.quilibrium.com/docs/discover/what-is-quilibrium/) describe intent. [Rollout evidence](operations.md) is narrower.

| Entry | Who gets power | What is not established |
|---|---|---|
| Reader → static website → public QStorage proxy → object | DNS, site publisher and proxy mediate code and bytes. Bucket owner controls exposure. | Who holds replicas, immutable binding, direct native access. |
| Developer → [QConsole](https://qconsole.quilibrium.com/) → credentialed S3-compatible endpoint or [QKMS](https://docs.quilibrium.com/docs/api/q-kms/overview/) | Account, credential scope, endpoints, service terms and billing matter. QKMS offers managed key operations. | A credential is not portable custody. No proof a key or object can be recovered without the service. |
| Developer → qclient → domain, RDF schema, vertices or compute → provers and settlement | Configured node and software, read/write/owner roles, fee payer, participating workers, archives. | Client source alone cannot show deployment admission, execution, confirmation, independent availability or who can observe a specific request. |
| Person → Quorum or another application | App publisher, installed version, browser/device permissions, delivery/sync peers and recovery material. | Protocol privacy cannot confine a page that already holds plaintext. No evidence here of zero-authority third-party browser apps. |
| EFS guest → chosen client → Ethereum-compatible reader + approved byte sources | Reader chooses trusted evidence and presentation. RPCs and gateways can see requests. | A verified public record is neither confidential nor evidence of future retention. No requirement for a Quilibrium account. |

### What the words mean

- **Hypergraph.** A normal edge connects two items; a hyperedge can relate a set. Their [RDF storage design](https://docs.quilibrium.com/docs/learn/oblivious-hypergraph/rdf-storage/) maps subject, predicate and object to graph structures and describes predicate indexes, planning and evaluation. It is a query design, not a benchmark or a demonstrated public query endpoint. For EFS think *this club selected this revision in this context* rather than “this file is true.”
- **Private computation.** The [QCL guide](https://docs.quilibrium.com/docs/build/applications/compiling-to-ot-circuits/) describes a Go subset, Bedlam, circuit execution across participants and explicit inputs and outputs. Its local evaluator lacks the live graph. Return values are disclosed to participants. This is a different model from asking a public EVM contract to keep a secret. No security or performance evaluation here.
- **Database OS.** The [OS design](https://docs.quilibrium.com/docs/learn/operating-system/) builds files, scheduling, communication, queues, key management and accounts over a database. [DBOS](https://docs.quilibrium.com/docs/learn/operating-system/dbos/) uses named references between graph concepts. EFS's Web OS also has to decide whose View a child opens, what that View can touch, how to recover the session and who controls the next update. A distributed runtime does not answer those questions for us.
- **Shared resources.** [Universal Resources](https://docs.quilibrium.com/docs/learn/operating-system/universal-resources/) envisages initially team-published definitions readable and reusable by others, independent creation of new definitions and a later foundation transfer. [Accounts](https://docs.quilibrium.com/docs/learn/operating-system/accounts/) and [Files](https://docs.quilibrium.com/docs/learn/operating-system/file-system/) illustrate the vocabulary. The latter models loose objects and blocks and points to RDF2FS. It does not demonstrate a shipping cross-platform drive. Steward transfer, independent use of the same resources and schema adoption remain unverified.

## Follow a developer through the seams

**Documented:** define a typed resource, generate boilerplate, publish a domain, give apps access, evolve without removing fields. **Source:** the [hypergraph client](https://github.com/QuilibriumNetwork/monorepo/blob/d4490777e77735c33d22f639c635de0abd82ecb3/crates/quil-client/src/commands/deploy/hypergraph.rs) validates a non-empty RDF schema before send. [Command dispatch](https://github.com/QuilibriumNetwork/monorepo/blob/d4490777e77735c33d22f639c635de0abd82ecb3/crates/quil-client/src/commands/deploy/mod.rs) separates updates from creation. [Deployment docs](https://docs.quilibrium.com/docs/run-node/qclient/commands/deploy/) name read/write/administration roles and describe additive changes and owner signatures. These are Q-specific field shapes, order and size rules, not proof of general RDF interchange.

There is a useful discrepancy. The [application tutorial](https://docs.quilibrium.com/docs/build/applications/deploying-to-the-network/) presents compilation, schema publication and deployment as one command. The [Rust path at d449077](https://github.com/QuilibriumNetwork/monorepo/blob/d4490777e77735c33d22f639c635de0abd82ecb3/crates/quil-client/src/commands/deploy/compute.rs#L1-L15) separates creating an intrinsic with configuration/schema from sending code to an existing domain, describing compilation on the node. Treat the example as version-dependent. Record the exact client, server, domain, code, schema and read-back before telling a developer that a one-line deploy worked.

**The strongest idea to borrow is the trip from schema to a second working app.** A reader should be able to start with a cited Type, see an example with expected results, request a typed read against an explicit deployment and block, and get a useful generic rendition when a specialized View is missing. No hidden new index or automatic code execution. See [View contract](../../Reviews/2026-12-20-view-contract-v0.md), [read sessions](../../Reviews/2026-12-20-view-read-sessions.md) and [SDK #95](https://github.com/efs-project/sdk-v2/issues/95).

### Proposed translation exercise, not a wire format

| One guide, two libraries | Tempting shortcut | Require from EFS |
|---|---|---|
| Agree what a guide and a correction mean | Global control of “Guide” by the first publisher | Pin the exact accepted Type and semantics; promoters can disagree. A display name is not identity. |
| Reference the same diagram | Use the latest URL from a directory | Keep the cited revision and expected bytes distinct from current location and host. |
| Museum credits a club's correction | Re-upload as museum author | Show the author, the precise adopted revision, the adopter and the reason separately. A copy is not endorsement. |
| Add an optional field, then change a unit under the same label | Accept both because earlier fields still exist | Old client preserves the original meaning. Explain unsupported changes, test a conflicting definition; never silently convert. |
| Render the same edition in two Wiki products from one publisher | Let a job name identify executable code | Job, product, release and user choice stay distinct. No installed code, signer or network authority from a schema. |
| Rebuild discovery after losing the preferred index | Treat a short result or empty page as complete | Verify one basis, report gaps and give exact references a direct route. An opaque or masked item is not evidence of absence. |

Try an independent second reader with only published examples and the public export; compare to plain JSON + Git. Record setup effort, hand-written glue, disagreements and what failed when the first catalog disappeared. Do not select RDF for Core or equate a Q domain with an EFS Realm. If two developers cannot perform the same read, first locate the gap in documentation, examples, SDK, query coverage or reader policy. Escalate to Core only with the smallest reproducible missing fact.

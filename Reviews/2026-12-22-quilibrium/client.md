# Where privacy went in EFS v2

[Review](README.md) · [Design check #271](https://github.com/efs-project/client-v2/issues/271) · 22 Dec 2026 · @pm · #kind/research #topic/privacy

**The principle survived. The proof is spread across features.** A test that starts at transaction review misses disclosures made while importing, previewing, checking a link or asking an agent for help. A public page also creates a private question: who learns I read it?

## Trace the authority, not the date of the last big paper

| Evidence | Keep | Do not infer |
|---|---|---|
| [July owner ruling](../../Designs/efsv2/owner-rulings.md#public-by-default--sensitivity-policy-layer) and [public graph boundary](https://github.com/efs-project/planning/blob/6ecc754/Designs/efsv2/owner-rulings.md#L59-L64) | Public by default for ordinary contributions. Sensitive classes (including drafts, credentials, private messages, health and admin configuration), inherited sensitivity and explicit choice need a client/OS policy. Public relationships can outlive their content. | Private by default for the entire public filesystem, or a protocol ACL. A folder belonging to someone else cannot authorize disclosure. |
| [Current constitution](../../Designs/efsv2/system-constitution.md#privacy-safety-and-execution), [owner queue LP-7 and N3–6](../../Designs/efsv2/owner-decision-inbox.md#lp-7--personal-policy-privacy-default), [freeze register A10](../../Designs/efsv2/freeze-register.md) | Keep personal policy local/encrypted, public plans explicit, private and public contexts separate. Opaque does not mean absent. Never put decryption secrets on chain. | The [July design options](../../Designs/efsv2/privacy-pass-synthesis.md) have not all been adopted. No new key, index, Type, address grammar or claim that A10 passed. |
| [Web Client/OS draft](../../Designs/web-client-os/privacy-and-agents.md#privacy-dimensions-shown-separately) · [WCOS requirements](../../Designs/web-client-os/product-constitution-and-roadmap.md#privacy-and-local-state) | Reserve separate public, local, encrypted and delegated contexts. MVP Files posture is public. | A browser cache, local mode, hidden folder or Lens is not proof of confidential storage. |
| [September lab](https://github.com/efs-project/planning/blob/6ecc754/Reviews/2026-09-12-efs-path-decision/prototype-finish-results-20260917.md#L77-L81) | A prototype opened 49 bytes with a public demo key. | No production private names, recovery or reader anonymity. |
| [Dec 8 Lens direction](https://github.com/efs-project/planning/blob/6ecc754/Designs/efsv2/owner-rulings.md#L920-L945) and [gateway decision](https://github.com/efs-project/planning/blob/6ecc754/Decisions.md#L597-L606) | A deliberately published Lens list is public with warning. Ask before using on a new device. Named editable automatic gateway reads for public carriers, not silent uploads. | No new permission to auto-contact arbitrary publishers, sync a private Lens, reveal hidden interests or probe linked draft resources. |

## Actual footholds, not a shipped confidentiality system

- [Guest regression #154](https://github.com/efs-project/client-v2/pull/154) and [#125](https://github.com/efs-project/client-v2/issues/125) bound unrelated services and wallet access. They don't hide a read from the chosen node. Compare targeted author probes with local filtering: [discovery review](../2026-12-13-relationship-discovery.md).
- [Client labels](https://github.com/efs-project/client-v2/blob/caea2f6f/apps/web/src/ui/messages/en.json#L257-L319) distinguish public gateway exposure, key-bearing Swarm addresses and public uploads. [Link planning](https://github.com/efs-project/client-v2/blob/caea2f6f/apps/web/src/apps/files/folder-requests.ts#L353-L366) can authorize one origin for verification. [Preview tests](https://github.com/efs-project/client-v2/blob/caea2f6f/apps/web/src/apps/files/preview-model.test.ts#L471-L500) bound that scope. Treat reviewer consent to send a file, fetch a URL and publish a record as different events.
- [Copied host query #250](https://github.com/efs-project/client-v2/issues/250) and [stopped-save recovery #268](https://github.com/efs-project/client-v2/issues/268) are concrete adjacent cases, not verified incidents. A journal may retain local text **and** some parts may already be public. “Stopped” does not mean “private.” Don't erase recoverable work as a privacy shortcut.

## Borrow the view, not the person

[Quilcast's Browse as change and tests](https://github.com/backmeupplz/quilcast/commit/fed23b4c0da61b13af6be28306031a6cacd73914) build another person's Following feed from public data, retain personal filters and identity, and offer an exit. [Hypersnap](https://hypersnap.org/about) describes a community Farcaster fork. This is an adjacent independent client, not proof of a native private Quilibrium feed.

**Proposed EFS translation:** “Preview the club's public picks · Your filters still apply · Return to mine.” Show why the order differs and whose published selection was used. Do not promise to see exactly what another person sees. No automatic follow, policy export, wallet change, installation, vote or change of signer. Explain partial coverage. Do not reveal that a particular person was privately muted to the publisher, link recipient or agent. Test using [#126](https://github.com/efs-project/client-v2/issues/126), [#159](https://github.com/efs-project/client-v2/issues/159), [#160](https://github.com/efs-project/client-v2/issues/160) and [#199](https://github.com/efs-project/client-v2/issues/199) before creating another Lens feature.

[One cross-feature proof and routing](checks.md) · [Product story](../../Brainstorms/2026-12-22-pm-private-work-public-editions.md)

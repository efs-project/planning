# Fileverse: let authors leave the workroom with one edition

[Review](README.md) · 22 Dec 2026 · @pm · #kind/research #topic/privacy

**Decision to defer:** whether to integrate a specific editor. **Lesson to use now:** the right to read a draft, the ability to export it, the permission to publish it and the ability to recover it are four different things. No account, team document, live export or recovery exercise was used here.

## Where the data goes

| User action | What the evidence supports | What to avoid assuming |
|---|---|---|
| Start a document | [FAQ](https://fileverse.io/faq): dDocs and dSheets are public betas. Local, account-free dDocs uses browser storage with optional IPFS-backed saving. | Local data is not necessarily encrypted at rest, backed up or recoverable on another device. |
| Invite collaborators | [Permissions library](https://github.com/fileverse/zk-granular-permissions/blob/483d3e78fd7beb9d84a0909b1defda6e11c55ccb/README.md#L28-L37) separates audience from view/comment/edit. [Workspace](https://fileverse.io/workspace) describes key-bearing fragments and rotation after removal. | Share URLs can grant access. Never make them public citations, backlinks, diagnostics or link previews. Revocation cannot recall old downloads. Do not project Workspace guarantees onto every dDocs version. |
| Sync | [Gnosis indexing configuration](https://github.com/fileverse/v3-subgraph/blob/4a59b9b0f1d867eac5b9bc356a27bfe0c5b86013/subgraph.yaml#L106-L149); the [event handler](https://github.com/fileverse/v3-subgraph/blob/4a59b9b0f1d867eac5b9bc356a27bfe0c5b86013/src/app.ts#L127-L146) records IDs, file references, actor and timing. [Service privacy policy](https://fileverse.io/privacy) describes document/collaboration metadata and possible peer activity/IP visibility. | Ethereum ecosystem ≠ Ethereum L1 file storage. A reference may be opaque or encrypted. Neither code nor a policy proves a particular user was identified. Content secrecy and relationship secrecy differ. |
| Recover | [Walkaway reader](https://github.com/fileverse/walk-away) with prior backup material reads [Portal entries](https://github.com/fileverse/walk-away/blob/543edb1f2c1104dad670df47b7f48cc77b155aac/src/components/retrieve-section.jsx#L469-L521), [chain configuration](https://github.com/fileverse/walk-away/blob/543edb1f2c1104dad670df47b7f48cc77b155aac/src/utils/constants.js#L1-L26) and [configurable IPFS gateways](https://github.com/fileverse/walk-away/blob/543edb1f2c1104dad670df47b7f48cc77b155aac/src/utils/ipfs-utils.js#L37-L54). | No recovery promise for an unsynced draft or lost copies. [Terms §7](https://fileverse.io/terms) condition availability. FAQ says Ethereum for social recovery, [ZKovery](https://github.com/fileverse/zkovery/blob/54b49aff99f713c9266934e52f8e6166042dca5c/README.md#L3-L7) references Gnosis. Check actual deployments by feature and version; do not conflate backup-key recovery with guardians. |
| Connect an agent | [Fileverse API](https://github.com/fileverse/api) documents dDocs through CLI, REST and MCP. Workspace advertises separate agent identities; workspace-wide coverage is distinct. | The tool or model processing plaintext is a new reader. A synced workspace is not implicit permission to index, summarize remotely or publish it. |

[July's review](../2026-07-11-privacy-pass.md) and older [application notes](../2026-07-11-privacy-pass-corpus/autopsies.md) are dated evidence, not certification of today's software. Reconfirm the specific permissions, guardian and recovery versions before adopting any dependency. No third-party crypto or source import proposed.

## Why “export Markdown” is not the whole boundary

Three concrete examples from [the editor source](https://github.com/fileverse/fileverse-ddocs/tree/959ceba262402bcc7d36fd9f69cfa30f1f1f5c5c). These are **code paths and fixtures**, not incidents.

- [All-tabs Markdown](https://github.com/fileverse/fileverse-ddocs/blob/959ceba262402bcc7d36fd9f69cfa30f1f1f5c5c/package/hooks/use-ddoc-export.ts#L215-L246) turns tab titles into headings and strips per-tab frontmatter. A private working title could become visible while a credit disappears.
- [Secure image export fixture](https://github.com/fileverse/fileverse-ddocs/blob/959ceba262402bcc7d36fd9f69cfa30f1f1f5c5c/package/extensions/mardown-paste-handler/secure-image-export.test.ts#L38-L46) expects embedded image data on success and no source if the read fails. Something private may become ordinary bytes, or a diagram may be missing.
- [DOCX discussion export](https://github.com/fileverse/fileverse-ddocs/blob/959ceba262402bcc7d36fd9f69cfa30f1f1f5c5c/package/extensions/docx-export/comments.ts#L59-L94) can include author, text, date and replies for eligible anchored comments. A polished page is not proof of a clean attachment.

## Integration ladder

1. **Start outside the editor.** Use an owner-cleared, single-tab, text-only export. No comments, external media or account links. Work locally, choose a fresh title and public attribution, then review the final bytes. Ordinary Markdown from a local editor is the control. A later Fileverse edit does not update EFS.
2. **Only if authors repeat the work:** compare an explicit, narrow export action against manual selection. Rehearse tabs, embeds, translations, licensing, comments and loss disclosure. Prove the public reader is offline with respect to Fileverse. If exporting requires a private capability to remain in the public edition, decline that route.
3. **Only after demonstrated need:** consider a locally scoped connector or editor integration. Require bounded reads, no ambient workspace tokens, separate preview and publish actions, a removable connector and a second editor producing the same usable result. Stop if ordinary files suffice.

The reverse trip matters: take a cited EFS edition back to a private editor, mark the public source locally, draft a correction, release only the new approved edition and public citations. Never advertise the private fork. Keep [the recovery drill and public test](checks.md) separate.

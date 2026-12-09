# Tonight's shared-paths work, checked against the designs that already exist

**2026-12-08, late night, @pm.** James said some of tonight's design work was "things I'm rehashing from the Codex
designers". He was right. The devs and the PM had worked from the code, the rulings file and chat. Two Opus agents
then read the existing designs against tonight's eight topics. The PM spot-checked the citations listed below.

- [efsv2.md](./efsv2.md): `Designs/efsv2/`, the Glossary, Architecture.
- [client-sdk-reviews.md](./client-sdk-reviews.md): the client and SDK designs, `Designs/web-client-os/`, the media
  library, Reviews, Brainstorms, `Ideas.md`.
- [codex-brief.md](./codex-brief.md): six questions for the Codex designers, for James to forward if he wants.
- [codex-reply.md](./codex-reply.md): the Codex PM's reply, the PM's check of its citations, and what was done
  with each point.

Neither agent read every file in full; each file lists what it skipped.

## Already written down (citations checked by the PM)

| Tonight | Where it already was |
|---|---|
| Settings are looked up at a folder, then its parent, up to the root | `Ideas.md` "Settings inherit down a path", James's words of 2026-11-25. Three rules come with it: an unreadable level stops the walk; a child can block inheritance; choose path-first or trust-first per kind of setting |
| Settings are sensitive and are not read like ordinary data | `Designs/efsv2/lens-read-gotchas.md` "Loading configuration values" (a config read is stricter than browsing and never falls through to a less-trusted answer). Also James's 2026-07-10 ruling that admin config is sensitive by default (`owner-rulings.md`) |
| A folder is a typed item at a shared path, and may be empty | The July "dirnode": each author's folder item pinned at a shared path anchor, holding that author's folder settings (`Designs/efsv2/efs-v2-holistic-redesign.md` item 1). v1 did the same (`Designs/sdk-architecture.md`: "Paths are global; writes are attester-keyed") |
| A topic lists everything tagged, with a filter by Type; a folder is one Type of item | James, 2026-11-25 (`owner-rulings.md`, T-1) |
| No rename of a shared path; leave a pointer | The July "move doctrine": paths are permanent, and a move leaves a redirect (same file, item 2) |
| A saved view holds presentation and can never carry trust | `Designs/efsv2/lens-spec.md` §8, ViewV1 |
| A saved lens list on chain | Named lenses, lens-as-LIST (`efs-v2-holistic-redesign.md` item 7) |
| Bytes as their own shared record | ChunkTree and the sha256 lookup James ruled on 2026-07-15 (`owner-rulings.md`, item 13); Exact Blob = digest plus length (`Designs/media-library/media-infrastructure.md`, MEDIA-02) |
| The order for showing a file's name | `Reviews/2026-11-25-tag-model-spec.md` §3.7: the tagger's name, the creator's, the first from the lens, else type and short id |

## Where tonight conflicts with the designs

1. **The current Files design still has folders that one person creates,** with renames that keep identity
   (`Designs/efsv2/hierarchical-files-and-folders.md`, `testnet-files-mvp-plan.md`, and the PM note under T-1 of
   2026-11-25). Tonight's direction reverses that, and nothing marks those documents yet.
2. **Path-first or trust-first is still open.** The 2026-11-25 note says to choose per kind of setting, and its
   prior-art verdict recommended trust before nearness. The PM's working default tonight was nearest-first. Asked
   of James.
3. **A lens list saved to the chain is public.** The designs keep personal trust lists local or encrypted
   (`system-constitution.md`), and the client design makes an on-chain profile take effect only after a local
   decision (`Designs/web-client-os/architecture-and-modules.md`). Tonight James said it fills new devices
   automatically. Asked of James.
4. **An "OS maintainer" as a standing authority.** In August James wrote that a configuration's author must not
   become "permanent infrastructure or authority for its users"
   (`Designs/web-client-os/system-profiles-and-generations.md`). The working default keeps it: named by the site,
   visible, replaceable, defaults only.
5. **What a tag attaches to.** September's defaults, from James's own examples, were the whole file by default and
   the exact version for a content tag. The PM's "the bytes by default" is withdrawn in favour of that.
6. **`?lenses=` in links.** The July lens spec deleted lens lists from URL parameters, because a link must not
   loosen the reader's trust. Today James asked for v1's `?lenses=`. It needs a safe form; in the Codex brief.
7. **`blob/1` may duplicate records the design already has** (ChunkTree, Exact Blob). The contracts dev reconciles.

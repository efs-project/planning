# What other products teach us about Family

31 Dec 2026 · Primary documentation and source review. These are comparisons and proposals. None of these products was deployed or tested with EFS here.

## What belongs on Home?

Let Grandma accept an invitation once. On the next ordinary visit she sees the family news. Beside the reply box she sees **Reply to Family**. If the same picture is being discussed in the ferry club, its comments stay there. A failed refresh says when Family was last updated and offers a retry. Don't fill the silence with unrelated posts. A person with no shared phone of their own still needs a safe way to leave that screen.

Three independent choices make this possible.

| Person's choice | Should change | Should leave alone |
|---|---|---|
| Show Family in Home, mute it or catch up later | Presentation, unread state and notifications on chosen devices | Membership, read access and whether people can tell I viewed it |
| Let a cousin see future photos | Authorized recipients for future delivery | History, old exports, other albums, location sharing, posting and invitations |
| Save selected pictures or transfer a keepsake | A named, recoverable selection | Future delivery, the power to send, everyone else's correspondence and the source account |

[Ente](https://ente.com/help/photos/features/sharing-and-collaboration/comments-and-likes#multi-album-files) gives a photo separate comments and likes in each shared album, with album encryption and an activity feed. For EFS, try a combined presentation with a visible reply audience on each item, including keyboard and screen-reader use. A single public [File thread](checks/README.md) can coexist with this. A hidden tab or the place someone found a file is too weak a cue for an irreversible post.

[Immich partner sharing](https://docs.immich.app/features/partner-sharing/) separates adding a partner's photos to the timeline from sharing an entire library one way, which can include GPS. [Apple](https://support.apple.com/en-us/102651) distinguishes the protection available to a Shared Photo Library when all participants qualify from Shared Albums and public links. Test what changes when one recipient has an older device or joins by link. Explain any change *before* sharing. Never silently widen the audience so the link works.

## Four events that look alike on a new phone

| Event | Evidence to learn from | Try this in EFS |
|---|---|---|
| An existing member replaces a phone | [RFC 9750 §6.7](https://www.rfc-editor.org/rfc/rfc9750.html#section-6.7) leaves restoring history on a new client to the application and warns of privacy costs. [XMTP backup restore](https://xmtp.org/sdk/backups/) distinguishes imported conversation history from active membership. | Restore Grandma's selected history on a clean phone. Require current authority before future delivery or sending. Compare what the old phone can still receive. |
| A cousin joins today | [Signal's pins](https://support.signal.org/hc/en-us/articles/10270961459226-Signal-Pinned-Messages) do not reveal pre-join pinned messages to newcomers. The [MIMI policy draft](https://www.ietf.org/archive/id/draft-ietf-mimi-room-policy-04.html#section-6.6) treats history as a policy decision. | Let the cousin read a new post. Show which older items were separately shared. Check quoted previews, pins, search and notifications as well as the album. |
| Someone leaves | [Ente library sharing](https://ente.com/help/photos/features/sharing-and-collaboration/library-sharing) says existing album shares can continue after leaving a family plan, including new photos in those albums. [Apple](https://support.apple.com/en-us/111758) describes different copies on removal depending on time in the Shared Library. | Show exactly which grants end and which continue. Try a later photo in a previously shared album. Test the former member with a previously saved export. Never promise recall. |
| Someone inherits | [Ente Legacy](https://ente.com/help/photos/features/account/legacy/) concerns account access. [Desktop exports](https://ente.com/help/photos/features/backup-and-sync/export) can include received albums and metadata. | Compare an account handoff with the smallest package for one recording. Check sidecars, names, keys, authors, active permissions and unselected correspondence. Give a different person the full backup. |

[Ente also documents](https://ente.com/help/photos/features/sharing-and-collaboration/library-sharing#privacy) service-visible sharing metadata including accounts, albums, roles and source. [Signal describes a different group service boundary](https://support.signal.org/hc/en-us/articles/360007319331-Group-chats). Compare what an operator has to know before copying a product's interface. A provider's description is a starting point for a test.

## Ethereum products beyond payments

| What the primary source supports | Where the analogy ends | EFS experiment |
|---|---|---|
| [Fileverse FAQ](https://fileverse.io/faq) and [Walk Away recovery code and instructions](https://github.com/fileverse/walk-away/blob/main/README.md) describe a route out using retained backup and key material. | An account recovery tool and its configured dependencies do not demonstrate that an heir can recover only one item independently. | Inventory the backup, exact tool, format, key scope, network and services it needs. Give an independent reader the chosen document only. Remove the hosted editor. Record the first missing input or extra capability. |
| [RAILGUN developer docs](https://docs.railgun.org/developer-guide/wallet/private-wallets/view-only-wallets) distinguish observing balances and history from spending. Compare [wallet and key guidance](https://docs.railgun.org/wiki/learn/wallets-and-keys). | An observer can learn a great deal without moving funds. The key guide describes block ranges in one place and calls them upcoming in another. Verify the implementation before promising a limited history. | Give a treasurer a read-only handoff for one quarter. Add a later payment, change the treasurer and import the first export again. Test visibility before, during and after the intended window separately from ability to act. |
| [XMTP backup rules](https://xmtp.org/sdk/backups/) include inactive imported history and options for disappearing messages. [Consent](https://xmtp.org/sdk/consent/) can change on send. | An old archive may be readable while membership needs fresh evidence. A backup may also preserve things people assumed would disappear. | Import a former member's old backup. Inspect actual saved data. Attempt a reply offline then reconnect. No silent rejoin, fresh grant or accidental public send. |
| [Kohaku #405](https://github.com/ethereum/kohaku/issues/405) and [merged #441](https://github.com/ethereum/kohaku/pull/441) address a failed pool sync being mistaken for an empty result. | Evidence of a code change, with no inference here about releases or family feeds. | Make one Family source unavailable while Club succeeds. Keep the last checked family item and an honest stale state. Empty, still loading, access changed and failed to check should be distinguishable privately. |

## Reading from home

For today's public data, **RPC visibility is an accepted tradeoff**. The [offline request replay](checks/README.md#where-a-view-travels) is a baseline for comparing future options. This is separate from recording a private relationship on a ledger.

- [A local full node](https://ethereum.org/developers/docs/nodes-and-clients/light-clients/) can answer locally available questions without handing them to an external RPC. A light client can verify supported answers while still asking a provider for data. Ask which party receives each request, including fallback and missing history.
- [Ethereum's public history](https://ethereum.org/privacy/) is visible regardless of who serves a read. A [permissioned network](https://docs.besu-eth.org/private-networks/concepts/permissioning) can limit participation. Any operator holding a copy can still disclose it. A family member operating a node for everyone is an observer too.
- Watch [Ethereum Private Reads](https://reads.ethereum.foundation/about/) and its [roadmap](https://reads.ethereum.foundation/roadmap/). Require a comparison on the actual EFS read, including a second endpoint, custom Lens, exact edition and media fetch. Do not transfer a wallet demo's claims to arbitrary calls or media.

## How to tell whether this works for people

The [SOUPS 2026 family study](https://www.usenix.org/conference/soups2026/presentation/shanza) interviewed parents and children in 18 immigrant families in Canada. It motivates a shared-device trial. It cannot establish a universal preference. Compare [PoPETs research on how people think their conversations can be traced](https://petsymposium.org/popets/2026/popets-2026-0007.php) and the public discussion samples in the [community map](community.md). These are different kinds of evidence.

With fictional photos, try one person in two audiences and two people sharing one tablet. Ask each person to find an engagement update, say who will see the reply, send privately, catch up after a failed sync and give the tablet back. Observe first-screen discovery, mistaken audience predictions, wrong sends, missed updates and previews left behind. Repeat with a new member and a replacement phone. A useful feed should pass both the discovery and the audience test. No family study has been conducted by EFS here.

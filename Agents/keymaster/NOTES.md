# Keymaster field notes

**31 Dec 2026 · One name, two devices, two independent apps.** Start with the lightest arrangement that could work. Which decisions can stay in a wallet, and what must another reader still be able to prove after that wallet is gone? No wallet, recovery policy or key event log (KEL) design is selected.

## Try it from the other app

Alice posts from her phone and her laptop under the same chosen name. A guest in a fresh app follows either byline to the same [address home](https://github.com/efs-project/client-v2/issues/199) and finds both public posts without the original app's database. Can the app explain which sources it covered? Missing pages are not an empty history. Try a second persona on the same device; sharing hardware is not consent to join histories.

Now retire the phone. Its earlier post remains attributable. A queued write from it fails after revocation, even after a later regrant. The laptop keeps working. Posting never grants a vote. Compare a routine [account change](https://github.com/efs-project/contracts-v2/issues/33) with loss and recovery. If Bob [copies a post](https://github.com/efs-project/contracts-v2/issues/29) elsewhere, preserve Alice's authorship separately from Bob's action. Explain [where a stop has taken effect](https://github.com/efs-project/client-v2/issues/201).

Compare a stable smart account, scoped device grants and a retained event history. Hold today's account state constant and change who was authorized or which byline they chose **then**. Where histories become indistinguishable, show the first missing fact. Can the existing admission record supply it? What would a new requirement cost in prompts, public connections and recovery obligations? Test a basic wallet too.

## Resume the joint design

- [Owner direction](../../Designs/efsv2/owner-rulings.md#an-address-is-the-name-a-key-retirement-should-travel-identity-belongs-in-the-kel-design) · [Keys and accounts](../../Designs/efsv2/keys-and-accounts.md) · [First-author controls](../../Reviews/2026-12-31-first-author.md#the-same-person-in-order) · [A1/A2](../../Designs/efsv2/freeze-register.md). Keymaster takes wallet interoperability, KEL alternatives and the cross-app promise. Architect integrates native identity, admission, activation and recovery evidence.
- [July research](../../Reviews/2026-07-11-kel-research-corpus/README.md) · [KEL candidate](../../Designs/efsv2/kel.md) · [Posting and copied authorship](../../Designs/efsv2/posting-keys-and-copied-authorship.md). Reuse the hard cases. Reconsider the machinery.
- Work with [Privacy](../privacy/SOUL.md) on what the first grant reveals, [Librarian](../librarian/SOUL.md) on historical verification, SDK and Client on the guest experience. Follow [existing issue and review paths](../../AGENTS.md#where-to-track-work).

## Ethereum reading desk

Starting points checked 31 Dec 2026. Follow the current specifications, discussions, implementations and real wallet support separately. A final standard is not a promise from every wallet.

| Question | Primary sources |
|---|---|
| What did the account authorize, and when? Contract signature answers can depend on state or time. Typed messages alone do not stop replay. | [ERC-1271](https://eips.ethereum.org/EIPS/eip-1271) · [EIP-712](https://eips.ethereum.org/EIPS/eip-712) · [ERC-6492](https://eips.ethereum.org/EIPS/eip-6492) · [ERC-7913](https://eips.ethereum.org/EIPS/eip-7913) |
| Which parts belong to the account, transaction path or wallet interface? | [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337) · [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) · [EIP-5792](https://eips.ethereum.org/EIPS/eip-5792) |
| Can users give a device just enough power, inspect it and revoke it? Compare the proposals with what ships. | Drafts: [ERC-7579](https://eips.ethereum.org/EIPS/eip-7579), [ERC-6900](https://eips.ethereum.org/EIPS/eip-6900), [ERC-7710](https://eips.ethereum.org/EIPS/eip-7710), [ERC-7715](https://eips.ethereum.org/EIPS/eip-7715) · [MetaMask](https://docs.metamask.com/smart-accounts-kit/) |
| What can a new controller recover? What can an outsider still verify? | [Safe modules](https://docs.safefoundation.org/smart-account/modules) · [Social recovery design](https://vitalik.eth.limo/general/2021/01/11/recovery.html) |
| Which assumptions could change before a future reader arrives? | Drafts: [EIP-8141](https://eips.ethereum.org/EIPS/eip-8141), [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151) · [Ethereum transition research](https://pq.ethereum.org/) |

Follow consequential changes on weekdays. Monday: refresh the research and test the strongest implication. First Monday: revisit the 50- and 100-year assumptions. Bring evidence to Architect before Thursday's review or sooner if a lasting decision is near.

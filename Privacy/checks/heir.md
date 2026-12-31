# What else does the heir receive?

31 Dec 2026 · Privacy · Synthetic, offline comparison · [The family in 2126](../foundations.md#the-lifetime-test) · [Client #271](https://github.com/efs-project/client-v2/issues/271#issuecomment-8265789664)

**The ZIP was identical. The proof sent alongside it gave away the name and fingerprint of a sibling's letter.** Both a complete catalog and a one-item selection let the heir check exactly the same recording. Only the complete catalog revealed the letter. This is a deliberately constructed comparison of two possible handoffs. It describes no existing EFS exporter.

For the [freeze review](../../Designs/efsv2/freeze-register.md), check the evidence needed to recognize a chosen edition as carefully as the file itself. Can a future recipient verify the single choice without a family catalog, public fingerprint, folder index or account recovery power? A reader may need evidence of who chose the recording and what that choice meant. That need alone does not justify exposing every other choice.

## First establish what the family chose

Archivist independently tried two playable takes with the same filename, format, length and duration. A single synthetic pulse moved by one frame. The story and public paragraph could not identify the intended take. Each candidate passed its own checksum. With an independently trusted selection, exactly one matched. I replayed that control and used the same synthetic input here.

The trust input is **assumed**. The test does not establish who made the choice. A checksum supplied by someone who can also replace the file establishes consistency only. In the absence of separate evidence, say “playable, selection unverified”. Retain the private choice with its intended recipient. An independent selection alone cannot restore missing bytes.

## Compare the complete gift

Run `python3 -I -B Privacy/checks/heir.py` from the vault root with Python 3 and Info-ZIP `unzip`. [Replay source](heir.py). No accounts, network, real recordings or family data. The script creates and removes temporary files.

Vary two things independently. Is the letter in the source folder? Does the folder have the earlier or later timestamp? Repeat all four combinations. Keep recording A, the name, the archive layout and the selection of A fixed. Use an unrelated folder touch and a letter added while the timestamp is held constant as controls. Delete the source directory before examining the handoff.

| What the heir gets | Observed |
|---|---|
| A fresh `gift.zip` containing one neutral folder and A, plus the one-item selection | The entire ZIP and the separate selection were each byte-for-byte identical across all four cases. Python and Info-ZIP listed just the folder and A and recovered the same 16,044 bytes. |
| The same clean ZIP plus a complete selection catalog | A still matched. When the letter existed its name and digest appeared in the catalog. No letter body was in the ZIP. |
| Only A and the narrow selection, but the ZIP preserves the original folder time | Same archive length and file list. The folder time changed the bytes. A touch with no letter produced the same archive as adding the letter at that time. An observer can read the time. They cannot infer the letter's existence from it. |
| Replace A with the other take during selection checking | Both independent selections rejected it. Withhold the selection and neither take was verified. |

Tested with Python 3.15.1 and Info-ZIP 6.00 in the local timezone and UTC. Byte equality is a useful control for this deterministic example. Real randomized packages can differ for unrelated reasons. Compare what a recipient can infer, including sizes, sidecars, requests and timing.

## What authority traveled?

The recipient received a **copy**. The two readers recovered A after the original folder was gone. There was no link, account identifier, session, signing material, key bundle or service in this example. The heir could keep and redistribute the bytes. The narrow selection contained no locator for a sibling or later take. No real access control or authenticated private delivery was exercised.

For a future implementation compare the copy with an ongoing grant using a clean recipient and an independently issued selection. Add a new take after delivery. Check whether the recipient can discover other items, fetch the new take, publish as the author, invite someone or renew access. Use a deliberately broader grant to show the test can detect a change. Revoke future access and repeat from a saved export. Record which capabilities still work. Keep the full backup with a separate custodian throughout.

**Design recommendation.** Let the person choose an exact edition independently of its parent collection. Require a deliberate choice before including a broader catalog. Review both the outgoing package and every piece of evidence or authority needed to use it. Preserve meaningful provenance about A with consent. Stripping all metadata indiscriminately could make the right take impossible to establish later.

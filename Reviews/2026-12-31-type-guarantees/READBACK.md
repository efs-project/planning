# Independent readback · 31 December

A separate reader had the unmodified [card](card.md), with no other source files, existing EFS knowledge required or expected results. Here is my summary of its first reading. [Producer comparison](EXPECTED.md).

| Body | Reader result |
|---|---|
| A | Valid, 15 bytes. Bridge open. |
| B | Valid, 49 bytes. Historical wording Bridge open. Corrected headline Bridge closed. French supplied as Pont inaccessible. No inferred date, evidence of translation accuracy or connection to A. |
| C | Rejected a present string of zero length. |
| D | Rejected a byte after the complete bulletin. |

The reader would remove or recheck the translation after a change of headline. They identified two omissions. What if a correction repeats the same text and changes just the indicator? Who can vouch for an independently correct translation? This is useful feedback even though all four outputs agreed.

**Revision I would try.** Define the meaning as a pair (isCorrection, effectiveWording). Set the flag by presence alone, even if the corrected string is identical. Translation here covers effectiveWording alone. Bind verification to that wording, its language, the proposed translation, the target language and the verifying party's attestation. A flag-only change preserves that narrow claim if the wording is identical. A claim about the entire old bulletin stays with its original Record. A viewer decides whose attestations to accept. Rendering or archiving supplied text requires no presumption that the translation is endorsed. This revision has not been retested.

The reader saw the use rules and described what would remain if erased. This was a thought experiment about removing rules. No second blind trial of erasure took place.

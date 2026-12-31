# Card for an unfamiliar reader

This is a pen-and-paper trial of a proposed definition. Treat this one sheet as the trusted exact edition. There is no external dictionary. The question is how to display one bulletin, not whether the city is telling the truth. A prior standard had one printed field, the reported wording.

## Reading the new edition

Read slots in numeric order exactly once. P means one or more printable ASCII bytes (hex 20 through 7e), preceded by the number of those bytes as a two-byte unsigned big-endian integer. Optional means a single byte 00 for absent or 01 followed by the specified value for present. Refuse any other presence byte, truncation, trailing data, zero-length P or out-of-alphabet text. Preserve case and spaces. Index order is wire order.

| Slot | Encoding | Meaning |
|---|---|---|
| 1 | P | Originally reported wording, verbatim |
| 2 | optional P | Wording correcting slot 1, verbatim |
| 3 | optional P | French translation of the bulletin's current wording |

## Use rules

- A literal search for historical wording takes slot 1. A bulletin headline takes slot 2 when present and slot 1 otherwise. Show explicitly when corrected. No publication date or relationship to another edition is implied.
- A change affecting the headline requires removal or renewed verification of slot 3 when present. Copying the original edition intact has no such effect.
- A reader given only the field table and framing, with this use section erased, must distinguish the fields it can extract from the operations it can justify. There is no implicit old display rule for a new edition.

## Received bodies

A 000b427269646765206f70656e0000

B 000b427269646765206f70656e01000d42726964676520636c6f736564010011506f6e7420696e61636365737369626c65

C 000b427269646765206f70656e01000000

D 000b427269646765206f70656e000001

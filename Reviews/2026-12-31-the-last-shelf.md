# Which Frankenstein did you save?

31 December 2026 · A small catalog check prompted by [The Last Shelf](https://thelastshelf.org/) and the [HN question about duplicates](https://news.ycombinator.com/item?id=51143067). Public metadata only. You can try the examples without an account, a wallet or any EFS software.

## Try it with two books

Imagine you need Mary Shelley's **1818** text for a reading group. You find three English *Frankenstein* files with the same author and title. Which should you send?

| Gutenberg record | What the catalog tells you | Bytes in the November text inventory |
| --- | --- | ---: |
| [84](https://www.gutenberg.org/ebooks/84) | Points readers to two other records. Don't guess its edition from its title. | 448,885 |
| [41445](https://www.gutenberg.org/ebooks/41445) | 1818. This is the record the group wants. | 438,113 |
| [42324](https://www.gutenberg.org/ebooks/42324) | 1831. A useful alternative, not a spare copy of 1818. | 465,869 |

Try *Alice’s Adventures in Wonderland* next. Compare [11](https://www.gutenberg.org/ebooks/11) and [19033](https://www.gutenberg.org/ebooks/19033). Same title, creator and language in the inventory. The second catalog page says **abridged**. A teacher might want that one on purpose.

**Group them for browsing. Keep them distinct for preservation.** A hash can tell you which file you have. A catalog note can tell you why somebody wants that one. Preserve the source of the note too.

## Check the numbers

I checked [Alexandria's plain-text Gutenberg inventory](https://ardrive.net/lRjS5W2E-yG89qFoDJn5N_-1K5dOPkqK83kVqlf8GSo) against the list digest in its [receipt](https://alexandria-progress.netlify.app/receipts/alexandria-project-gutenberg-2026-11-09.receipt.txt). The list describes files from Nov 9 and metadata from Nov 15. It does not include the illustrated web or audio editions. The edition labels above are from the linked Gutenberg records, not inferred from file length or the date column.

1. Check the unmodified list: 19,386,889 bytes, SHA-256 `9763d02cccb03067cc3f1ac8fe17655c2b0e45b476923cca20774e1e57f9d227`. Ignore comments and blank lines. Split each row into ten tab-separated fields.
2. Count 78,240 rows, 78,240 distinct IDs and 78,240 distinct listed SHA-256 values. Keep the 75,378 rows with nonempty title, creator and language.
3. Group by those three literal fields (columns 7–9, counting from 1), without normalization. **339 groups have more than one entry, covering 773 rows.** A second count by sorting and comparing adjacent triples agreed.

These are candidates for review, not 339 confirmed duplicate books or an estimate for Anna's Archive. Different bytes alone say nothing about the editorial significance of the difference. No books downloaded, no proof of current availability and no claim that The Last Shelf merges these records.

## What to borrow from The Last Shelf

Its [reader](https://thelastshelf.org/setup/) starts with a book somebody wants. Its [preservation flow](https://thelastshelf.org/preserve/) lets a volunteer offer roughly a gigabyte even if the collection is huge. The [map](https://thelastshelf.org/map/) explains where help is wanted. The [project README](https://git.thelastshelf.org/thelastshelf/lastshelf/src/commit/6a798d1fd763ba86b21433c58bbe2d7a795ebc74/README.md) describes catalog mirrors, user reports and limits on newer metadata. [Release 1.5.1](https://thelastshelf.org/news/1.5.1/) credits user feedback and describes a fix for deleting existing files on withdrawal. These are documented behaviors, not an installation test.

Borrow the short path from reading to helping. Keep withdrawal safe: stopping a donation must not remove the reader's own files. Ask separately about sharing, explain which queries or file fingerprints leave the device and keep reading histories out of public records.

## Who decides what counts as one book?

1 January 2027 · The [discussion of these counts](https://news.ycombinator.com/item?id=51143300) changed the test. The [original commenter](https://news.ycombinator.com/item?id=51143425) distinguished redundant scans from different editions. A [Margins developer](https://news.ycombinator.com/item?id=51143631) raised a harder question: even the number of **works** can depend on the reader's purpose. The [Frankenstein Variorum](https://frankensteinvariorum.org/about) describes this very disagreement. Its [viewer](https://frankensteinvariorum.org/viewer/1818/vol_1_preface) lets a reader follow a passage across versions, including a copy with handwritten revisions.

Try two catalogs over the same records. One counts *Frankenstein* once on a reading list. The other teaches 1818 and 1831 as two distinct works. Can both reuse a volunteer's passage comparison, with credit, without adopting each other's grouping? Split or merge a grouping and check that the old citation still opens the right passage. Test [MEDIA-01 and MEDIA-04](../Designs/media-library/media-infrastructure.md#requirements) before proposing anything new.

**A separate question for keepers.** [Alexandria's contributor on the value of two scans](https://news.ycombinator.com/item?id=51143567) also [asked elsewhere in the thread](https://news.ycombinator.com/item?id=51143701) how volunteers could independently check files. Try two readers with permitted copies of one small collection. Compare separately produced file lists against a named inventory. Keep missing rows and conflicting readings visible. Two copies of one report aren't two independent observations. A match today cannot backdate a scan. [Existing list and receipt checks](2026-12-29-6529/alexandria.md#a-useful-job-for-efs) cover a different claim. No partnership or new gate implied.

## One test before asking anyone to adopt EFS

Give a second catalog the five rows above but no edition labels. Can a reader contribute the sourced “abridged” note once, and can an unrelated curator discover and use it while both sites still work? Then remove the first catalog. Keep the attribution and exact target. Don't mark every *Alice* abridged. A fresh file at the old ID needs its own check.

Start with ordinary links and a signed, mirrored table. Compare manual introductions, time to the right edition and mistaken substitutions. If the table does just as well, share the table. The possible advantage is discovering a new, credited correction without a prior arrangement between catalogs. No partner or demand assumed.

For the [existing spring exercise](../Brainstorms/2026-12-17-pm-archive-readiness.md#adopt-a-shelf), reuse [the Chicago maps](2026-12-31-continuity/REVIEW.md) for a missing-file test. Keep [the Alexandria recovery check](https://github.com/efs-project/client-v2/issues/294) and [sponsorship design](https://github.com/efs-project/client-v2/issues/282) separate. No new release requirement.

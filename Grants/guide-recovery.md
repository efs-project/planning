# All 16 links open. Two lead to the wrong edition.

**A five-minute check for reviewers · December 27, 2026**

You take over a developer guide. The old maintainers corrected a warning. Your copy still has the warning, under the right filename, in the right place. Can you tell whether their correction came with it?

In the [earlier SDK guide](https://github.com/efs-project/sdk-v2/blob/9a44046fe04f5876543c0ce84a43256657204333/LIMITATIONS.md#L47), the section on editing another author's revision described a check made only while preparing an edit. [The correction](https://github.com/efs-project/sdk-v2/commit/7e27e8d5104d10e2b8892de0e9baa4aa41e05e8c) distinguishes guarded edits checked onchain from unguarded edits. The [pinned collection](https://github.com/efs-project/sdk-v2/tree/34dbaaa529d158fd38f8fe8340228375638b1723) includes this distinction. Both the [overview](https://github.com/efs-project/sdk-v2/blob/34dbaaa529d158fd38f8fe8340228375638b1723/README.md#L9) and [quick start](https://github.com/efs-project/sdk-v2/blob/34dbaaa529d158fd38f8fe8340228375638b1723/packages/sdk/README.md#L10) link to that file.

## Reproduce it

From the planning repository with a full [SDK repository](https://github.com/efs-project/sdk-v2) alongside it, run this [small check](./check-guide.mjs) with Git and Node 18 or later. No install, wallet, EFS service or live network is needed once both histories are present. The script reads committed files into memory. It does not change either checkout or run the example code.

```sh
node Grants/check-guide.mjs ../sdk-v2
```

1. Take just the overview, quick start and getting-started README. Their **16 direct links** name 13 distinct files. Only three link occurrences reach the intended bytes.
2. Include the eleven missing targets. **16/16** match.
3. Replace only `LIMITATIONS.md` with its real earlier edition. **16/16** paths still resolve, but only **14/16** match the selected collection. The two mismatches are the links above.
4. Restore [the selected edition](https://github.com/efs-project/sdk-v2/blob/34dbaaa529d158fd38f8fe8340228375638b1723/LIMITATIONS.md). **16/16** match again.

The earlier document is authentic history, not a forgery. It belongs in an earlier edition. The test deliberately assembles a mixed copy; it does not report a defect in the live website. A byte difference alone does not explain a change's significance. Read the correction to understand that part.

## What the result buys us

**Git and a complete folder already solve this bounded problem.** The known commit supplies the expected bytes. The check says nothing about which edition to trust, whether there is a newer one, whether the first publisher is still available, or whether anyone else has used EFS. This is an automated, local comparison of a fixed set of direct paths, not a recursive link checker, browser navigation, independent user study or EFS recovery result.

The harder test is a handoff between groups. Can a new maintainer keep an old citation intact, find a correction made somewhere else, credit its author and publish a different edition without erasing the first? Give both groups the same folder and a normal change log as a control. If a shared record adds nothing, say so. If no fresh source can be reached, the honest answer about currency is **unknown**.

[Why keep the collection, not just the files?](../MANIFESTO.md) · [What the next custodian would have to demonstrate](../Brainstorms/2026-12-17-pm-archive-readiness.md)

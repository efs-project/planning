# One public thread and one reading list

31 Dec 2026 · Offline controls · Node 24.11.0 · [Family exercise](../foundations.md) · [Heir and catalog comparison](heir.md)

## Where a public comment goes

The [draft helper](https://github.com/efs-project/sdk-v2/blob/d0cbe37b8b11abae9a3aba7873c7d9884693d5f2/packages/sdk/src/tags/thread.ts#L13-L41) takes only a File subject. Two synthetic menu entries leading to that subject, including differently cased input, gave exactly the same `["talk", subject]`. The reverse mapping returned the subject. Another subject differed and a different root failed to match. These are pure function calls. There was no folder, chain or private group in this run. The [draft explicitly allows anyone to post](https://github.com/efs-project/sdk-v2/blob/d0cbe37b8b11abae9a3aba7873c7d9884693d5f2/docs/design/tags-0.1.md#L1013-L1015).

This is useful for a **public discussion** following a file. A route or Lens cannot give it a smaller audience. [Client #200](https://github.com/efs-project/client-v2/issues/200) can label the destination and count the public scope now. Future private discussions need to live separately. Identical file *bytes* alone do not imply the same subject. See the [different subjects with shared chunks](../../Reviews/2026-12-31-family-edition/README.md).

From the vault root with sibling SDK clone containing [draft #46](https://github.com/efs-project/sdk-v2/pull/46) at `d0cbe37`, run `node Privacy/checks/public-thread.mjs`. The script reads two pinned source files with Git and strips their types using Node's experimental API. No checkout change or network required.

## Where a view travels

[Client reader configuration](https://github.com/efs-project/client-v2/blob/3b7b04e4a36d5009d8eb8fe7a6f20ff41d48886e/apps/web/src/session/reader.ts#L23-L34) can replace the default Lens with a person's ordered principals. I supplied synthetic lists at that SDK boundary and decoded the captured fixture calls. The [SDK](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/files/folders.ts#L2665-L2675) can resolve a chosen binding with [the Lens and subject](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/files/bytes.ts#L254-L268). A [specific revision](https://github.com/efs-project/sdk-v2/blob/c86c917874a64980a9f6528a36978608678aa0aa/packages/sdk/src/files/bytes.ts#L663-L674) asks a different question.

| Same fixture file | Actual observation |
|---|---|
| Default, open object | Present. One Lens request with one principal and the file subject. |
| Three principals, open object | First simulated endpoint received the full ordered list and the subject. After the fixture lacked a matching reply the second got both too. Result unknown, RPC error. |
| Same three, reverse order | Both attempts reflected the new order. Same deliberate fixture miss. |
| Saved exact revision with custom defaults | Present. No Lens calls or synthetic principals in request bodies. The revision ID was still requested. |

These are **two simulated endpoints**, no external traffic. This proves neither normal fan-out on success nor provider retention, a social relationship, anonymity, browser behavior or what every operation sends. A saved setting can live only on the device and still be an input to a remote read. This is an accepted tradeoff for current public use. An exact revision is no substitute for finding the current choice.

### Reproduce the read control

Use sibling client and SDK clones with the pinned client artifact and installed SDK dependencies (viem 2.58.4 here). Start at vault root. The temporary directory contains an extracted package, a dependency symlink and the script. No install step or live RPC is part of this check.

```sh
set -eu
work=$(mktemp -d)
git -C ../client-v2 show 3b7b04e4a36d5009d8eb8fe7a6f20ff41d48886e:vendor/efs-sdk-0.0.0-c86c917.tgz > "$work/sdk.tgz"
echo "0689fde0717a6f9f68e8504c36fcdf2ba330cd2c7219ffec8093bc5b104ff5cc  $work/sdk.tgz" | shasum -a 256 -c -
tar -xzf "$work/sdk.tgz" -C "$work"
ln -s "$(cd ../sdk-v2/packages/sdk/node_modules && pwd)" "$work/package/node_modules"
cp Privacy/checks/read-lens.mjs "$work/package/"
node "$work/package/read-lens.mjs"
```

[Public thread script](public-thread.mjs) · [Lens script](read-lens.mjs) · [What to test next](../foundations.md)

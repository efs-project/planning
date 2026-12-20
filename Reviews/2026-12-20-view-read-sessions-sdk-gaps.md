# View read sessions: SDK gaps at c86c9178

Answers [View read sessions](2026-12-20-view-read-sessions.md) for SDK review. Read-only, against [sdk-v2 at c86c9178](https://github.com/efs-project/sdk-v2/tree/c86c9178). No build, no interface. Paths below are in that repo under `packages/sdk/src/` unless named otherwise.

**Short answer.** The snapshot has no public basis to stand on today: every EFS read takes its own `latest`. The internal parts exist (a cursor's block, an inner read's block), but they cost more per read than a fresh pin. Plain folder cursors are not bound to a block. Old bases also reopen a Frontier silence that the SDK now avoids only because its bases are fresh.

## 1. Pinned operation coverage

No public EFS read accepts a caller's basis. `efs.at` always pins a head: `pinDeployment` reads `getBlock(s, policy)`, with `atLeast` only as a lower bound ([client.ts:635-637](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/client.ts#L635-L637), [deployment/pin.ts:119](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/deployment/pin.ts#L119)). A read at an older block happens only inside the SDK, three ways:

- `pinAt` (a sealed cursor's block): it pins `latest` with `atLeast` at the cursor's block, checks that block is still canonical, then probes `index()` there ([files/everyone.ts:958-1005](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/everyone.ts#L958-L1005)).
- `withPin` / `pinOf`: an inner read reads at its paged read's block. The map is module-private by design: "a caller can't hand a read a block through its options" ([tags/paging.ts:160-188](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/paging.ts#L160-L188)).
- `listFolderOnce`'s `at` parameter, used only by the token listing's first tier ([files/folders.ts:1229-1250](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/folders.ts#L1229-L1250)).

| Read | Function | Basis today |
|---|---|---|
| List a folder | `listFolder` | Plain Lens: fresh `latest` for every page ([folders.ts:1248-1250](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/folders.ts#L1248-L1250)). Token: first page `latest`, later pages the sealed cursor's `at` ([folders.ts:1025-1026](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/folders.ts#L1025-L1026)). |
| Look up an entry | `lookupEntry`, `resolvePath`, `openObject` | `latest`, or the everyone cursor's block (`everyoneBasis`, [everyone.ts:939-948](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/everyone.ts#L939-L948); [folders.ts:2207](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/folders.ts#L2207)). |
| Open a File | `openFile` | `latest` ([files/bytes.ts:653](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/bytes.ts#L653)). Token: the cursor's block. |
| Bytes | `readBytes`, `readRange`, `fileChunks` | Chunk and span: `latest` ([bytes.ts:1582](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/bytes.ts#L1582)). The stream re-pins once on failure ([files/stream.ts:123-139](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/stream.ts#L123-L139)). Inline and gateway bytes have no basis. |
| Properties | `propertyOf`, `propertiesAt` | `propertyOf`: `latest` ([tags/properties.ts:458](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/properties.ts#L458)). `propertiesAt`: `positionsAt`'s block, which a tag cursor carries ([properties.ts:628](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/properties.ts#L628)). |
| Home | `openHome` | `latest` ([folders.ts:2832](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/folders.ts#L2832)). |
| Topics | `topicItems`, `tagsOf`, `topicPath`, counts | Listings: the cursor's block, with or without the token ([tags/read.ts:777](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/read.ts#L777)). `topicPath`: `pinOf` ([read.ts:1985](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/read.ts#L1985)). `placeCount` and `authorCount`: `latest` ([read.ts:2062](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/read.ts#L2062)). |
| Lists | `recordsReferencing`, `recordsOfType` | `latest` for every page ([records/lists.ts:317](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/records/lists.ts#L317)). |
| Settings and views | `loadConfig`, `loadView`, `lensAt` | One walk at one `latest` (`atLatest`, [tags/config.ts:451-470](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/config.ts#L451-L470)). |
| Decided settings | `effectiveProperty`, `nameToShow` | `latest` on the files chain ([tags/decided.ts:493](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/decided.ts#L493)), and a count basis checked against it ([decided.ts:236-240](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/decided.ts#L236-L240)). |
| Biomapper count | `pollResult`, `isUniqueHuman` | **Already takes a caller `basis`** (`basisAt`, [integrations/biomapper/count.ts:313-327](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/integrations/biomapper/count.ts#L313-L327); [check.ts:200](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/integrations/biomapper/check.ts#L200)). The only check is its chain id. `openPoll` reads the label at the count chain's own `latest` ([open.ts:336](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/integrations/biomapper/open.ts#L336)). |

**Codex's first three at one snapshot.**
- **List a folder.** Route the plain Lens through the token path's pin (`pinAt` with an origin), so every page reads at the snapshot. Wrong today: plain page two goes to `latest`, and so does the stale re-read loop (sections 3 and 4).
- **Look up an entry.** Its walk already reads at one basis on one endpoint. Only the entry point pins `latest`.
- **Open a File.** One basis for the head pick and the revision ([bytes.ts:665-675](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/bytes.ts#L665-L675)). The bytes that follow go to `latest`. That is safe: chunks are content-addressed and checked by digest. But a snapshot should report bytes as basis-free, not as same-basis.

**Steps that would silently go to `latest`:** a plain folder page from a cursor; `listFolderPage`'s BASIS_STALE re-reads; `walkFolder` and `listFolderAll` pages; every next page of a record list; `openPoll`'s label; and every separate SDK call a View makes in sequence, such as list, then open, then read.

**Do not build the snapshot on `efs.pin()`.** It runs once per client and is frozen for the client's lifetime ([client.ts:585-616](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/client.ts#L585-L616)). That is exactly the lifetime cache Codex rules out.

## 2. History

**What a read at an older block hash needs from the node:**
- the header by hash, for the pin guard, which goes first in every batch ([chain/basis.ts:150-185](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/chain/basis.ts#L150-L185));
- the state at that block;
- the hash still canonical. On Geth that is `requireCanonical`. On Frontier, the guard's null.

**What the pool does when state is gone:**
- A missing header is PIN_NOT_HELD, transient. The read moves to the next endpoint.
- Frontier's pruned eth_call answers "failed to retrieve Runtime Api version". That arrives as RPC_ERROR.
- `staleIfPruned`, `goneAt` and `pinAt`'s probe turn both into BASIS_STALE, "read again from the start". They do this **only for a call at a cursor's block** ([tags/paging.ts:87-125](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/paging.ts#L87-L125); [LIMITATIONS.md "A pruned block is recognised"](https://github.com/efs-project/sdk-v2/blob/c86c9178/LIMITATIONS.md#L207)). A fresh read keeps the node's error.
- A snapshot read is a cursor-age read, so every operation at a snapshot needs the same mapping.

**Stale versus absent.**
- **Contract reads are safe.** ABSENT_PROVEN comes only from a reader's own served status. A pruned eth_call errors; it never answers "absent".
- **Raw code and storage reads are not.** At pruned state on Frontier, eth_getCode and eth_getStorageAt answer 0x and 0 with no error. The guard can also pass there from Frontier's block cache ([LIMITATIONS.md "Pruned state can pass the guard on Frontier"](https://github.com/efs-project/sdk-v2/blob/c86c9178/LIMITATIONS.md#L245)).
- **The SDK is safe today only because those reads use a fresh basis.** That covers the cold pin's ERC-1967 slot and the Biomapper label, scope and test-gate code reads.
- **A long-lived snapshot breaks that assumption.** Keep those reads off old bases, or probe the block with an eth_call first.
- **The record cache can answer PRESENT for a record admitted after the snapshot.** It is keyed by id only, and a hit drops `firstAdmission` ([content/records.ts:146-157](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/content/records.ts#L146-L157)). No read asks for a record its own basis does not reference, so this is harmless today. An "is this record there at A" question would need the record read at A.

**Testnet 5 probe** (public RPC, 2026-12-20 4:14 AM CST, read-only, generic client name, **17 calls**). The head was 17,584,711. eth_getBalance by number returned that block's own state at every depth: 1, 200, 300, 1,000, 100,000, 1,000,000 and 10,000,000 blocks back, and at block 1. A genuine older value showed at 10,000,000 blocks (about 1.9 years), not the head's. At 100,000 and 10,000,000 blocks back, the guard step (`eth_getBlockByHash`) named the block. An eth_call at `{blockHash, requireCanonical}` to Multicall3 `getBlockNumber` returned that block's own number. Nothing was refused.

The public endpoint behaves as an archive node today. That is one sample per depth through a balancer. It is not a promise for another backend, another endpoint or mainnet; Substrate's default keeps 256 blocks.

**How long a snapshot can live.**
- Bound it by **generation**, not by age. A fixed age would be an artificial limit when the node keeps years.
- Bound it by the **evidence that it is still served**: the first BASIS_STALE ends that generation's dependent group.
- An endpoint that prunes at 256 blocks gives about 25 minutes. A tab left open past that should restart on the next interaction, not show "unknown" forever.

## 3. Retries

- **Within one logical read, the basis already holds across endpoints.** The pin is taken once. `onEndpoint` then carries the same block hash to each port in order. An endpoint without it answers PIN_NOT_HELD and the next one is asked ([chain/pool.ts:156-200](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/chain/pool.ts#L156-L200); `openFile` at [bytes.ts:665](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/bytes.ts#L665)). The pool's header comment says a failed read restarts "at a fresh basis" ([pool.ts:2-4](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/chain/pool.ts#L2-L4)). That is out of date for reads that pin first.
- **`basis.endpoint` names the endpoint that served the pin, not the one that answered the read.**
- **Pin memory.** A VERIFIED pin is remembered per deployment, endpoint and block hash ([pin.ts:179-183](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/deployment/pin.ts#L179-L183)). So a snapshot reached through a second endpoint verifies again in full, as one batch.
- **Pin memory has no in-flight sharing.** Two cold pins at once both verify ([pin.ts:83-98](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/deployment/pin.ts#L83-L98)).

**"Never switch a constituent to latest on retry" already holds** for: a single read's endpoint failover; every token read and tag listing resumed from a sealed cursor (BASIS_STALE, never rebased; [paging.ts:42-68](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/tags/paging.ts#L42-L68)); and a paged tag read's inner reads (`withPin`).

**It does not hold** for:
- `listFolderPage`, which re-reads a page up to 3 times at a fresh basis after BASIS_STALE. That includes a cursor page whose staleness came from a follow-up read ([folders.ts:973-990](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/folders.ts#L973-L990), [folders.ts:1531](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/folders.ts#L1531)).
- A plain folder cursor page.
- `walkFolder`, which moves every page forward by `atLeast` ([files/walk.ts:140](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/walk.ts#L140)).
- Record list pages.
- The byte stream's re-pin, which is safe for its content.
- Anything a View composes from separate calls.

Under a snapshot, each of these must stop with BASIS_STALE for its group, not re-pin.

## 4. Cursors

**Bound to a block, sealed and checked on resume:** `EveryoneCursor.basis`, `FolderCursor.at` (under the token only), and `TopicCursor` and `MergedCursor` (with or without the token; [docs/design/api-0.1.md "Paging"](https://github.com/efs-project/sdk-v2/blob/c86c9178/docs/design/api-0.1.md#L463)).

**Not bound:**
- **The plain `FolderCursor`** is `{v, query, continuation}`: unsealed, with no block ([folders.ts:252-274](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/folders.ts#L252-L274)).
  - Today page two reads at whatever block `latest` is. The continuation is a position in the reader's scan, so an entry added or removed between the pages can repeat or be skipped.
  - The SDK never calls such a listing COMPLETE ("an ordinary cursor is never proof", [folders.ts:1421-1425](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/folders.ts#L1421-L1425)). But nothing says the pages describe two blocks.
- **`PlaceCursor`** is sealed but holds the listed authors' plain `FolderCursor` ([files/places.ts:55-61](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/places.ts#L55-L61)), so it carries no block either.
- **`RecordListCursor`** is positional (`at`, `count`, `last`) on an append-only list, and reports `changed` ([records/lists.ts:215-243](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/records/lists.ts#L215-L243)). It tolerates growth; it is not a snapshot.

**What "do not mix pages" needs:**
1. A plain folder cursor sealed with its origin block, as the token path already does.
2. Record list cursors given an origin.
3. A rule at the host: a page from generation A is never appended to generation B's rows. Inside A, a cursor from A reads at A, or answers BASIS_STALE.

Cursors are sealed per client ([files/cursor-seal.ts](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/cursor-seal.ts)), so a session must be one `Efs` instance.

## 5. Sharing

**What is shared today:**
- The once-per-client `pin()` and each endpoint's chain check, which run on no caller's signal; each caller waits with its own (`untilAborted`, [core/errors.ts:478](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/core/errors.ts#L478)).
- The record store's genesis-hash read.
- Finished, verified record bodies, which the record cache shares by id across every basis (they are content-addressed, [content/records.ts:160-196](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/content/records.ts#L160-L196)), and external bytes by sha256 ([bytes.ts:1176-1217](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/files/bytes.ts#L1176-L1217)).

**What is not shared:**
- In-flight requests. Two misses for one record both fetch.
- Absence.
- Heads, Lens picks, pages or any other basis-dependent answer.
- Pins in flight.

**Where coalescing should sit.**
- **Operation level, inside the snapshot.** Key it on the normalized operation, so the hits are real.
- **In-flight cold pins** (the pin step). This is cheap and needs no snapshot.
- **Not the pool.** Identical batches are rare, and the one frequent request, `eth_getBlockByNumber("latest")`, is not a pure function: sharing it *is* sharing a basis.

**Cancellation.** The pattern exists, but the abort does not. Today shared work never stops when its callers leave. Per entry: one internal controller, each consumer attached through `untilAborted`, a count of consumers, and an abort plus delete when the count reaches zero. Delete, so the next caller starts fresh instead of inheriting ABORTED. The pool's own comment records that bug once ([pool.ts:107-110](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/chain/pool.ts#L107-L110)).

**Counting.** `onRequest` already fires once per physical send. But each result's `evidence.requests` belongs to one logical read. A shared result handed to three consumers would be counted three times if a host sums them. Mark shared results, or give the snapshot its own physical tally.

**Results are mutable** (only `pin()`'s are frozen). So sharing needs copies. A 50 MiB `readBytes` copy is not free. Byte views need a read-only contract, or no byte sharing at all.

**Codex's key list against what actually varies a result at a fixed block hash:**
- **Needed and in his list:** deployment (chain id, ledger, realm), block hash, operation, subject or revision, `lensKey` (authors lower-cased and deduplicated, then the token; [client.ts:150-155](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/client.ts#L150-L155)), kinds, limit (with the default 50 normalized, since `undefined` and 50 are one key), cursor, and budget (under the token only; ignored without it).
- **Needed and missing:**
  - `withSize` (listFolder's projection);
  - `fold` (properties, names, subFolders);
  - `me` (subFolders);
  - `order` (record lists);
  - `voter` (pollResult);
  - the count reader's chain;
  - `spanReadsPerChunk`;
  - the gateway policy: client gateways, `allowOrigins`, `maxBytes`. These change a byte read's grade.
- **In his list, but varies no SDK result:**
  - **Sort:** a client-side option for folders ([client inventory](2026-12-20-view-builder-inventory.md)); record lists call it `order`.
  - **Principal:** only as `me` or `voter`.
- **Must stay out of the key:** `signal`, `atLeast` once the hash is fixed, and the endpoint. The endpoint changes evidence, not value.

## 6. Counts

**Per element today:**
- Each `createCountReader` makes its own pool, so it has its own chain-id check per endpoint and its own read floor ([count.ts:74-104](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/integrations/biomapper/count.ts#L74-L104)).
- Each `pollResult` without a basis takes one head read on the count chain, then the counter batch at that head ([result.ts:171](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/integrations/biomapper/result.ts#L171); [count.ts:183](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/integrations/biomapper/count.ts#L183)).

**One reader per chain per session** needs no SDK change. The host makes one reader for each count chain and endpoint policy, and passes it everywhere. The client lead's poll element makes one per element today.

**He is right that a shared floor is not a shared tally.** The floor only stops a read going backwards. Two `latest` calls a moment apart still return two blocks.

**The SDK already has the tally half:**
1. Take one count basis per generation (`latestCountBasis`).
2. Pass it as `basis` to every `pollResult`.
3. Coalesce on (count chain, counter, poll id, count basis hash), with the voter's part kept separate.

**The gap is the type.** `basis` is a raw caller object, checked only for its chain id ([count.ts:286-296](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/integrations/biomapper/count.ts#L286-L296)). No floor, canonical or served check applies to it. It is also not an SDK-made snapshot: on the client's own chain, a caller basis reaches the counter without the deployment pin. Codex wants a snapshot the SDK made, not a caller-supplied block object, and that should apply to the count side too.

## 7. Cost

**Today's per-read cost:**
- Every logical read pays one head read before its calls. Two round trips minimum, in sequence.
- A cold pin adds a verification batch.
- A cursor resume through `pinAt` costs the head, sometimes the block at that height, and an `index()` probe. That is **three round trips before the page**.

**What follows for a snapshot:**
- **Opening must cost exactly today's first pin.** Opening lazily, so the first operation's pin becomes the snapshot, adds no wait to the first Files page.
- **Reads inside the snapshot should skip the head read**, since the pin guard in each batch already checks the block. That saves a round trip per read after the first.
- **A snapshot built from `pinAt` per operation would add two round trips to every read.** That is the trap.

**Waits his proposal could add:**
1. An eager open before the first page. Measure the time from press to snapshot open.
2. A bounded concurrency queue that puts Files' first page behind Wiki's reads. The primary View's first page needs priority.
3. A consumer joining a slower in-flight entry. Keys differ for filtered and unfiltered pages, so Files never joins Wiki's unfiltered page.
4. A generation restart on BASIS_STALE, which is a full re-read.

**The paying press stays out of it.**
- Planners and sends pin fresh ([actions/writer.ts:209](https://github.com/efs-project/sdk-v2/blob/c86c9178/packages/sdk/src/actions/writer.ts#L209)).
- Guard test 12h pins the press's call lists. A clean press makes `withLock, get, unresolved, replaceIf`. A snapshot must never be opened or awaited there.
- The vote's pre-send re-read must read fresh on both chains, not at the snapshot.

**What the timed press trace should measure before any of this is accepted**, run through `benchmark-checklist`. Use identical fixtures, cold and warm, against the current trace kept for comparison:
- press to first Files row;
- press to Wiki text;
- press to first poll tally;
- physical requests and sequential round trips per View;
- the time each operation waited on a shared entry before it started;
- cancellations, and the bytes cancelled reads still fetched;
- the paying press's call list, unchanged.

Run it with one endpoint slowed by a fixed delay, and once with the snapshot's block made unserved, to time the restart.

## Gaps ranked

1. **No public read at a given basis.** About two dozen entry points take their own `latest` (section 1). The internal paths cost more per read than a fresh pin. A snapshot must be a branded SDK object whose reads skip the head read, and it must not be `efs.pin()`.
2. **Plain folder pages mix blocks.** The cursor is unsealed and has no origin. The stale loop and `walkFolder` re-pin. "Do not mix pages" needs the token path's sealed origin on every folder cursor, and the record list cursor.
3. **Old bases reopen Frontier's silent reads.** Code and storage reads at pruned state answer 0x and 0 with no error, and the PIN_NOT_HELD-to-BASIS_STALE mapping exists only on cursor paths. Every snapshot read needs it, and code and storage reads must stay off old bases. Testnet 5's public RPC keeps 10,000,000 blocks today; that is not a promise.
4. **Nothing coalesces in flight.** That includes cold pins. Results are mutable, and evidence would double-count.
5. **Count bases are raw caller objects.** They need an SDK-made type, with a floor and a served check.

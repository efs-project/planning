// Standalone SDK design control, TypeScript 7.0.2 and Node 24.11.0
// tsc --strict --noUncheckedIndexedAccess --noEmit --target es2022 --module esnext sdk-check.ts
// node --experimental-strip-types sdk-check.ts
// Synthetic, already ordered inventories at stipulated checkpoints, local cursors only.
// Small ordinals stand for exact admissions. No SDK, ledger, RPC, hashing or gas test.
let checks = 0
function same(got: unknown, want: unknown) {
  if (JSON.stringify(got) !== JSON.stringify(want))
    throw Error(JSON.stringify({ got, want }))
  checks++
}

type Chain = { source: string, H: string, streams: number[][] }
type Query = { chains: Chain[], recipe: string, membership: string }
type Cursor = { scope: string, consumed: number[][], seen: boolean }
type Fault = { source?: string, slot?: number, missingClaim?: boolean }
function page(q: Query, limit: number, prior?: Cursor, fault: Fault = {}) {
  // Each stream is one distinct exact Type. Pin identities and order, never page size.
  const scope = JSON.stringify([q.chains.map(c => [c.source, c.H]), q.recipe, q.membership])
  if (prior && prior.scope !== scope) throw Error("MISUSE")
  const cursor: Cursor = prior ? structuredClone(prior)
    : { scope, consumed: q.chains.map(c => c.streams.map(() => 0)), seen: false }
  const rows: string[] = []
  function answer(finished: boolean, gap?: string) {
    return { rows, cursor, gap, finished,
      status: cursor.seen ? "FOUND" : finished ? "EMPTY" : "UNKNOWN" }
  }
  if (fault.missingClaim) return answer(false, "membership")
  for (const [i, chain] of q.chains.entries()) {
    const offset = cursor.consumed[i]!
    if (fault.source === chain.source && fault.slot === undefined)
      return answer(false, "source")
    while (rows.length < limit) {
      let best = -1, admission = 0
      for (const [j, stream] of chain.streams.entries()) {
        if (fault.source === chain.source && fault.slot === j)
          return answer(false, "inventory")
        // Discard lookahead on every call. Only consumed positions advance.
        const next = stream[offset[j]!]
        if (next !== undefined && next > admission) {
          best = j
          admission = next
        }
      }
      if (best < 0) break
      rows.push(chain.source + "/" + admission)
      offset[best] = offset[best]! + 1
      cursor.seen = true
    }
    if (rows.length === limit) return answer(false)
  }
  return answer(true)
}

const A = { source: "A", H: "a", streams: [[12, 9], [11, 6], [10, 8]] }
const B = { source: "B", H: "b", streams: [[12, 7], [], []] }
const q = { chains: [A, B], recipe: "G1", membership: "Alice@r3" }
const reference = q.chains.flatMap(c =>
  c.streams.flat().sort((x,y) => y - x).map(n => c.source + "/" + n))
const one = page(q, 2)
same(one.rows, ["A/12", "A/11"])
same(one.cursor.consumed[0], [1, 1, 0])
const blocked = page(q, 2, one.cursor, {source:"A", slot:2})
same([blocked.gap, blocked.finished, blocked.rows], ["inventory", false, []])
const two = page(q, 2, blocked.cursor)
same(two.rows, ["A/10", "A/9"])
same(page(q, 2, two.cursor).rows, ["A/8", "A/6"])
const partial = page(q, 10, undefined, {source:"B"})
same([partial.status, partial.finished, partial.gap], ["FOUND", false, "source"])
same([...partial.rows, ...page(q, 4, partial.cursor).rows], reference)
for (let first = 1; first <= 9; first++) {
  for (let following = 1; following <= 9; following++) {
    let p = page(q, first)
    const all = [...p.rows]
    for (let left = 9; left && !p.finished; left--) {
      p = page(q, following, p.cursor)
      all.push(...p.rows)
    }
    same([p.status, p.finished, all], ["FOUND", true, reference])
  }
}
const empty = { ...q, chains: [{ ...A, streams:[[],[],[]] }] }
same(page(empty, 1).status, "EMPTY")
same(page(empty, 1, undefined, {missingClaim:true}).status, "UNKNOWN")
same(page(empty, 1, undefined, {source:"A", slot:1}).status, "UNKNOWN")
for (const changed of [{ ...q, chains:[B, A] }, { ...q, chains:[A] },
  { ...q, chains:[{...A,H:"fork"}, B] }, { ...q, membership:"Alice@r5" },
  { ...q, recipe:"another" }]) {
  let outcome = "accepted"
  try { page(changed, 2, one.cursor) } catch (e) {
    if (e instanceof Error) outcome = e.message
  }
  same(outcome, "MISUSE")
}

// One pinned source Record and path. Evict its body between calls.
function repeats(load: () => string[] | undefined, from: number, budget: number) {
  const hits: number[] = []
  const body = load()
  if (!body) return { hits, from, gap: true }
  for (; from < body.length && budget > 0; from++, budget--)
    if (body[from] === "tag") hits.push(from)
  return { hits, from, gap: false }
}
const reload = () => Array<string>(9).fill("tag")
const r1 = repeats(reload, 0, 4)
const gone = repeats(() => undefined, r1.from, 8)
same(gone, { hits: [], from: 4, gap: true })
const r2 = repeats(reload, gone.from, 2)
const r3 = repeats(reload, r2.from, 9)
same([...r1.hits, ...r2.hits, ...r3.hits], [0,1,2,3,4,5,6,7,8])

type Head = { state: "UNSET" | "MASKED" | "RELEASED" | "BOUND",
  revision: number, admission: number, stored?: string, passes?: boolean }
function read(h: Head) {
  return {
    selected: h.state === "BOUND" ? h.stored : null,
    guardInputs: h.stored === undefined ? null : [h.state, h.revision, h.admission, h.stored]
  }
}
function decide(policy: "FIRST" | "ANY", heads: (Head | undefined)[]) {
  const missing = heads.some(h => !h || (h.state === "BOUND" && h.passes === undefined))
  const coverage = missing ? "partial" : "complete"
  for (const [i,h] of heads.entries()) {
    if (h?.state === "UNSET" || h?.state === "RELEASED") continue
    if (h?.state === "BOUND" && h.passes) return ["YES", i, coverage]
    if (policy === "FIRST")
      return [!h || (h.state === "BOUND" && h.passes === undefined) ? "UNKNOWN" : "NO", i, coverage]
  }
  return [missing ? "UNKNOWN" : "NO", null, coverage]
}
const mask: Head = { state:"MASKED", revision:2, admission:7, stored:"prior" }
const release: Head = { ...mask, state:"RELEASED" }
const bob: Head = { state:"BOUND", revision:1, admission:8, stored:"Chess", passes:true }
const alice: Head = { state:"BOUND", revision:3, admission:9, stored:"unknown" }
for (const h of [mask, release]) {
  same(read(h), { selected:null, guardInputs:[h.state, 2, 7, "prior"] })
  same(read({...h, stored:undefined}).guardInputs, null)
}
same(decide("FIRST",[release,bob]), ["YES",1,"complete"])
same(decide("FIRST",[mask,bob]), ["NO",0,"complete"])
same(decide("FIRST",[{...alice,stored:"Go",passes:false},bob]), ["NO",0,"complete"])
for (const h of [undefined,alice]) {
  same(decide("FIRST",[h,bob]), ["UNKNOWN",0,"partial"])
  same(decide("ANY",[h,bob]), ["YES",1,"partial"])
  same(decide("ANY",[h,mask]), ["UNKNOWN",null,"partial"])
}
console.log(checks, "checks passed, including 81 page-size pairs")

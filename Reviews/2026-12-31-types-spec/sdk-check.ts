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

// Hit ordinals are positions in the unfiltered stream, even on an empty first page.
const mixed = () => ["parent", "tag", "other", "tag", "tail"]
const m1 = repeats(mixed, 0, 1)
const m2 = repeats(mixed, m1.from, 2)
const m3 = repeats(mixed, m2.from, 4)
same([m1.hits, m2.hits, m3.hits], [[], [1], [3]])
same([m1.from, m2.from, m3.from], [1,3,5])

// Staged one-row family page. A,C are claimants. B is the Record inventory.
// Source requests survive open failure. Check each contribution again at close.
type Fixture = {
  request: { source: string, deployment: string, hash: string }
  opened?: string
  closed?: string
  member?: string
  value?: { id: string, type: string }
}
function familyPage(inputs: Fixture[], start: number) {
  const requests = inputs.map(x => x.request)
  const opened = inputs.filter(x => x.opened === x.request.hash)
  const record = opened.find(x => x.value !== undefined)
  const staged = opened.filter(x => x.member !== undefined && x.member === record?.value?.type)
  const valid = (x: Fixture) => x.closed === x.request.hash
  const gaps = inputs.filter(x => x.opened !== x.request.hash || !valid(x)).map(x => x.request.source)
  const raw = record && valid(record) ? record.value : undefined
  const reasons = raw ? staged.filter(valid).map(x => x.request.source) : []
  const hit = raw && reasons.length ? [{id:raw.id, reasons}] : []
  const stable = gaps.length === 0
  return {requests, gaps, raw, rows:stable ? hit : [], provisional:stable ? [] : hit,
    status:hit.length ? "FOUND" : stable ? "EMPTY" : "UNKNOWN",
    consumed:stable ? start + 1 : start}
}
const requestA = {source:"A", deployment:"ledger-A", hash:"a"}
const sole = {request:requestA, opened:"a", closed:"a", member:"Note/2"}
const sourceB = {request:{source:"B", deployment:"ledger-B", hash:"b"},
  opened:"b", closed:"b", value:{id:"r", type:"Note/2"}}
const backup = {request:{source:"C", deployment:"ledger-C", hash:"c"},
  opened:"c", closed:"c", member:"Note/2"}
const wrongClose = {...sole, closed:"fork"}
const failed = familyPage([wrongClose, sourceB], 4)
same([failed.rows,failed.provisional,failed.status,failed.gaps,failed.consumed],
  [[],[],"UNKNOWN",["A"],4])
same(failed.raw, sourceB.value)
const throughC = familyPage([wrongClose, sourceB, backup], 4)
same([throughC.rows,throughC.provisional,throughC.status,throughC.gaps,throughC.consumed],
  [[],[{id:"r",reasons:["C"]}],"FOUND",["A"],4])
const recovered = familyPage([sole, sourceB], failed.consumed)
same([recovered.rows,recovered.status,recovered.consumed], [[{id:"r",reasons:["A"]}],"FOUND",5])
const failedOpen = familyPage([{request:requestA}, sourceB], 4)
same(failedOpen.requests,[requestA,sourceB.request])
same([failedOpen.gaps,failedOpen.status,failedOpen.consumed],[["A"],"UNKNOWN",4])
const lostRecord = familyPage([sole, {...sourceB, closed:"fork"}, backup], 4)
same([lostRecord.gaps,lostRecord.status,lostRecord.consumed],[["B"],"UNKNOWN",4])

// Distinguish unexamined work from a conclusive inability to map this edition.
function evaluate(body: string | undefined, mapping: boolean, capacity: number) {
  if (!mapping) return {status:"UNKNOWN", reason:"UNSUPPORTED", exhausted:true, complete:false}
  if (body === undefined) return {status:"UNKNOWN", reason:"GAP", retry:0, exhausted:false, complete:false}
  if (body.length > capacity)
    return {status:"UNKNOWN", reason:"LIMIT", minimum:body.length, exhausted:false, complete:false}
  return {status:body.includes("Chicago") ? "FOUND" : "EMPTY", exhausted:true, complete:true}
}
same(evaluate(undefined,true,7),{status:"UNKNOWN",reason:"GAP",retry:0,exhausted:false,complete:false})
same(evaluate("Chicago",false,7),{status:"UNKNOWN",reason:"UNSUPPORTED",exhausted:true,complete:false})
same(evaluate("Chicago",true,4),{status:"UNKNOWN",reason:"LIMIT",minimum:7,exhausted:false,complete:false})
same(evaluate("Chicago",true,7),{status:"FOUND",exhausted:true,complete:true})
same(evaluate("Paris",true,7),{status:"EMPTY",exhausted:true,complete:true})

// BIND selector is separate from the retained issuance link and the current support query.
const LOCAL = 1n << 255n
type Issued = {admission:bigint, principal:string, record:string, withdrawn?:bigint}
type Bound = {first:bigint, admission:bigint, selector?:bigint, resolved:bigint,
  principal:string, target:string}
function credit(b: Bound, issued: Issued[], at: bigint) {
  const head = {headAdmission:String(b.admission), target:b.target}
  const unresolved = {...head, support:"UNKNOWN"}
  const n = b.selector
  if (n === undefined) return unresolved
  if (n <= 0n || n >= LOCAL * 2n || (n < LOCAL && n >= b.first))
    return {...unresolved, mismatch:true}
  const id = n < LOCAL ? n : b.first + (n - LOCAL)
  if (id >= b.admission || id !== b.resolved) return {...unresolved, mismatch:true}
  const item = issued.find(x => x.admission === id)
  if (!item) return unresolved
  if (item.principal !== b.principal || item.record !== b.target ||
      (item.withdrawn !== undefined && item.withdrawn <= b.admission))
    return {...unresolved, mismatch:true}
  return {...head, issuanceAdmission:String(id), atBind:"YES",
    support:item.withdrawn !== undefined && item.withdrawn <= at ? "NO" : "YES"}
}
const first: Issued = {admission:3n,principal:"Alice",record:"r",withdrawn:12n}
const second: Issued = {admission:7n,principal:"Alice",record:"r"}
const bound: Bound = {first:9n,admission:10n,principal:"Alice",target:"r",selector:3n,resolved:3n}
const twoIssues = [first,second]
const named = {headAdmission:"10",target:"r",issuanceAdmission:"3",atBind:"YES"}
same(credit(bound,twoIssues,11n),{...named,support:"YES"})
same(credit(bound,twoIssues,12n),{...named,support:"NO"})
same(credit({...bound,selector:7n,resolved:7n},twoIssues,12n),
  {...named,issuanceAdmission:"7",support:"YES"})
const unknown = {headAdmission:"10",target:"r",support:"UNKNOWN"}
same(credit({...bound,selector:undefined},twoIssues,12n),unknown)
same(credit(bound,[second],12n),unknown)
same(credit({...bound,resolved:7n},twoIssues,12n),{...unknown,mismatch:true})
same(credit(bound,[{...first,principal:"Bob"},second],12n),{...unknown,mismatch:true})
const current = [{...second,admission:9n}]
same(credit({...bound,selector:LOCAL,resolved:9n},current,12n),
  {...named,issuanceAdmission:"9",support:"YES"})
for (const selector of [0n,9n,LOCAL+1n,LOCAL*2n])
  same(credit({...bound,selector,resolved:9n},current,12n),{...unknown,mismatch:true})
console.log(checks, "checks passed, including 81 page-size pairs")

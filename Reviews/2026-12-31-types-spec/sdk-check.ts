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
type CatalogueMode = "current" | "ever"
type Query = { chains: Chain[], recipe: string, membership: string, mode: CatalogueMode }
type Cursor = { scope: string, consumed: number[][], seen: boolean }
type Fault = { source?: string, slot?: number, missingClaim?: boolean }
function page(q: Query, limit: number, prior?: Cursor, fault: Fault = {}) {
  // Each stream is one distinct exact Type. Pin identities and order, never page size.
  const scope = JSON.stringify([q.chains.map(c => [c.source, c.H]), q.recipe, q.membership, q.mode])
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
const q: Query = { chains: [A, B], recipe: "G1", membership: "Alice@r3", mode:"current" }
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
  { ...q, recipe:"another" }, { ...q, mode:"ever" as const }]) {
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

// A contradiction of previously committed evidence invalidates the *walk*.
// A transport gap at the same cut only holds the pending page. This fixture
// treats a conflicting verified close as a contradiction and absence as a gap.
function familyWalk() {
  const committed: string[] = []
  let scope: string | undefined, reset = false
  return (inputs: Fixture[]) => {
    const page = familyPage(inputs, committed.length)
    const key = JSON.stringify(page.requests)
    if (scope !== undefined && key !== scope) throw Error("MISUSE")
    scope = key
    const conflict = inputs.some(x => x.closed !== undefined && x.closed !== x.request.hash)
    if (reset || (committed.length && conflict)) {
      reset = true
      committed.length = 0
      return {progress:"RESET", status:"UNKNOWN", rows:[], raw:page.raw,
        committed:[], next:undefined}
    }
    committed.push(...page.rows.map(row => row.id))
    return {progress:page.gaps.length ? "RETRY" : "MORE",
      status:committed.length ? "FOUND" : page.status, rows:page.rows, raw:page.raw,
      committed:[...committed], next:page.consumed}
  }
}
const turn = familyWalk()
const nextB = {...sourceB, value:{id:"s", type:"Note/2"}}
same(turn([sole,sourceB]).committed, ["r"])
const waiting = turn([{...sole,closed:undefined},nextB])
same([waiting.progress,waiting.status,waiting.rows,waiting.committed,waiting.next],
  ["RETRY","FOUND",[],["r"],1])
same(turn([sole,nextB]).committed, ["r","s"])
const revoked = turn([wrongClose,{...sourceB,value:{id:"t",type:"Note/2"}}])
same([revoked.progress,revoked.status,revoked.rows,revoked.committed,revoked.next],
  ["RESET","UNKNOWN",[],[],undefined])
same(revoked.raw?.id,"t")
same(turn([sole,nextB]).progress,"RESET")
same(familyWalk()([sole,sourceB]).committed, ["r"])

// One qualifying claimant and member. Each row is a complete publication
// touching its binding, in order. Unrelated publications are omitted. Preserve
// the actual BIND admission and the half-open range of visible source states.
type Effect = { admission:number, op:"BIND"|"UNBIND"|"RELEASE" }
type Publication = { end:number, effects:Effect[] }
type ClaimRange = { bind:number, from:number, until?:number }
function catalogue(pubs: Publication[], through: number, mode: CatalogueMode) {
  const ranges: ClaimRange[] = []
  for (const pub of pubs) {
    if (pub.end > through) break
    const last = pub.effects.at(-1)
    if (!last) continue
    const open = ranges.at(-1)
    if (open && open.until === undefined) open.until = pub.end
    if (last.op === "BIND") ranges.push({bind:last.admission,from:pub.end})
  }
  return ranges.filter(r => mode === "ever" || r.until === undefined)
}
const claimHistory: Publication[] = [
  {end:10,effects:[{admission:10,op:"BIND"}]},
  {end:20,effects:[{admission:20,op:"UNBIND"}]},
  {end:24,effects:[{admission:23,op:"BIND"},{admission:24,op:"RELEASE"}]},
  {end:30,effects:[{admission:29,op:"BIND"}]}
]
const span = {bind:10,from:10,until:20}, restored = {bind:29,from:30}
same(catalogue(claimHistory,10,"current"),[{bind:10,from:10}])
same(catalogue(claimHistory,20,"current"),[])
same(catalogue(claimHistory,24,"ever"),[span])
same(catalogue(claimHistory.slice(2,3),24,"ever"),[])
same(catalogue(claimHistory,40,"current"),[restored])
same(catalogue(claimHistory,40,"ever"),[span,restored])

// Both modes join the member Type to each source's exact inventory. They
// never compare first admissions to the claimant's ranges. Occurrence-time
// filtering below is a different question and only defined on A's own axis.
function browse(mode: CatalogueMode, through: number) {
  const claims = catalogue(claimHistory,through,mode)
  const chains = [
    {source:"A", H:"a"+through, streams:claims.length ? [[35,25,15,5].filter(n => n <= through)] : []},
    {source:"B", H:"b40", streams:claims.length ? [[25,15]] : []}
  ]
  return page({...q,chains,mode,membership:JSON.stringify(["A",through,claims])},10).rows
}
const everyRow = ["A/35","A/25","A/15","A/5","B/25","B/15"]
same(browse("current",24),[])
same(browse("ever",24),["A/15","A/5","B/25","B/15"])
same(browse("current",40),everyRow)
same(browse("ever",40),everyRow)
// Stipulated verified publication boundaries on this branch through 40.
type Occurrence = { admission:number, publicationEnd:number }
function during(source: string, issues: Occurrence[]) {
  if (source !== "A") return "UNSUPPORTED"
  if (issues.some(x => x.publicationEnd < x.admission || x.publicationEnd > 40)) return "UNKNOWN"
  const intervals = catalogue(claimHistory,40,"ever")
  return issues.filter(x => intervals.some(r => x.publicationEnd >= r.from &&
    (r.until === undefined || x.publicationEnd < r.until))).map(x => x.admission)
}
const single = (admission: number) => ({admission,publicationEnd:admission})
same(during("A",[5,15,25,35].map(single)),[15,35])
same(during("A",[5,15,17,25,35].map(single)),[15,17,35]) // 17 reissues 5
same(during("A",[{admission:9,publicationEnd:10}]),[9]) // REUSE then BIND
same(during("A",[{admission:19,publicationEnd:20}]),[]) // REUSE then UNBIND
same(during("A",[{admission:39,publicationEnd:41}]),"UNKNOWN")
same(during("B",[15,25].map(single)),"UNSUPPORTED")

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

// Named BIND with credit 02. A cut includes its authenticated ancestor hashes.
// The shared block ends with this publication. ACTIVE requires coverage
// through its sealed cut. A verified withdrawal can settle inactivity alone.
const LOCAL = 1n << 255n
type Cut = { H:string, high:bigint, ancestors:string[], sealed:boolean }
type Issued = { H:string, admission:bigint, principal:string, record:string }
type Bound = { H:string, first:bigint, last?:bigint, admission:bigint,
  selector?:bigint, resolved?:bigint, principal:string, target:string,
  terminalEnforcement?:"YES"|"NO" }
type Support = { H:string, through:bigint, issuance:bigint } & (
  | {status:"ACTIVE"|"UNKNOWN"}
  | {status:"WITHDRAWN", withdrawal?:bigint}
)
function credit(b: Bound, issued: Issued[], cut: Cut, evidence: Support[]) {
  if (!cut.sealed) return {effect:"UNKNOWN"}
  if (b.admission > cut.high) return {effect:"OUTSIDE"}
  if (b.last === undefined || b.last < b.admission || b.last > cut.high ||
      (cut.H !== b.H && !cut.ancestors.includes(b.H))) return {effect:"UNKNOWN"}
  const head = {headAdmission:String(b.admission), target:b.target}
  const unresolved = {...head, support:"UNKNOWN"}
  const n = b.selector
  if (n === undefined || b.resolved === undefined) return unresolved
  if (n <= 0n || n >= LOCAL * 2n || (n < LOCAL && n >= b.first))
    return {...unresolved, mismatch:true}
  const id = n < LOCAL ? n : b.first + (n - LOCAL)
  if (id >= b.admission || id !== b.resolved) return {...unresolved, mismatch:true}
  const item = issued.find(x => x.admission === id &&
    (x.H === b.H || cut.ancestors.includes(x.H)))
  if (!item) return unresolved
  if (item.principal !== b.principal || item.record !== b.target ||
      (n >= LOCAL && item.H !== b.H)) return {...unresolved, mismatch:true}

  function observationAt(H: string, high: bigint) {
    const rows = evidence.filter(x => x.issuance === id && x.H === H && x.through === high)
    const proof = rows.length === 1 ? rows[0] : undefined
    if (!proof || proof.status === "UNKNOWN") return undefined
    if (proof.status === "WITHDRAWN" && proof.withdrawal !== undefined &&
        (proof.withdrawal <= id || proof.withdrawal > high || proof.withdrawal === b.admission))
      return undefined
    return proof
  }
  const end = observationAt(b.H,b.last), now = observationAt(cut.H,cut.high)
  // Under the stipulated single-withdrawal rule an exact withdrawal bounds
  // both sides of the interval. An undated bit proves only the later side.
  // Neither reconstructs whether a particular execution ran the required check.
  function activeAt(through: bigint) {
    const answers = new Set<string>()
    for (const proof of [end,now]) {
      if (proof?.status === "ACTIVE" && through <= proof.through) answers.add("YES")
      if (proof?.status === "WITHDRAWN") {
        if (proof.withdrawal !== undefined) answers.add(through < proof.withdrawal ? "YES" : "NO")
        else if (through >= proof.through) answers.add("NO")
      }
    }
    return answers.size === 1 ? [...answers][0]! : "UNKNOWN"
  }
  const atBind = activeAt(b.admission-1n), terminal = activeAt(b.last)
  const result = {...head, issuanceAdmission:String(id), atBind, terminal,
    terminalEnforcement:b.terminalEnforcement ?? "UNKNOWN", support:activeAt(cut.high)}
  return atBind === "NO" || terminal === "NO" ? {...result,mismatch:true} : result
}
const shared: Cut = {H:"shared",high:11n,ancestors:["early"],sealed:true}
const left = {H:"left",high:12n,ancestors:["early","shared"],sealed:true}
const right = {...left,H:"right"}
const first: Issued = {H:"early",admission:3n,principal:"Alice",record:"r"}
const second = {...first,admission:7n}
const bound: Bound = {H:"shared",first:9n,last:11n,admission:10n,
  principal:"Alice",target:"r",selector:3n,resolved:3n}
const twoIssues = [first,second]
function observation(c: Cut, issuance: bigint, withdrawal?: bigint): Support {
  const basis = {H:c.H,through:c.high,issuance}
  return withdrawal === undefined ? {...basis,status:"ACTIVE"}
    : {...basis,status:"WITHDRAWN",withdrawal}
}
const original = [observation(shared,3n),observation(shared,7n)]
const onLeft = [...original,observation(left,3n,12n),observation(left,7n)]
const onRight = [...original,observation(right,3n),observation(right,7n,12n)]
const named = {headAdmission:"10",target:"r",issuanceAdmission:"3",atBind:"YES",terminal:"YES",
  terminalEnforcement:"UNKNOWN"}
const unknown = {headAdmission:"10",target:"r",support:"UNKNOWN"}
const before = {H:"early",high:8n,ancestors:[],sealed:true}
same(credit(bound,twoIssues,before,original),{effect:"OUTSIDE"})
same(credit(bound,twoIssues,{...shared,high:10n},original),{effect:"UNKNOWN"})
same(credit(bound,twoIssues,{...shared,sealed:false},original),{effect:"UNKNOWN"})
same(credit({...bound,last:undefined},twoIssues,left,onLeft),{effect:"UNKNOWN"})
same(credit(bound,twoIssues,{...left,ancestors:["early"]},onLeft),{effect:"UNKNOWN"})
same(credit(bound,twoIssues,shared,original),{...named,support:"YES"})
// The exact same two earlier issuances and BIND have opposite support on
// the two descendants. Neither the Record nor the high-water identifies it.
const otherBind = {...bound,selector:7n,resolved:7n}
const otherNamed = {...named,issuanceAdmission:"7"}
same(credit(bound,twoIssues,left,onLeft),{...named,support:"NO"})
same(credit(bound,twoIssues,right,onRight),{...named,support:"YES"})
same(credit(otherBind,twoIssues,left,onLeft),{...otherNamed,support:"YES"})
same(credit(otherBind,twoIssues,right,onRight),{...otherNamed,support:"NO"})
for (const missing of [onRight,original, // wrong branch or no observation at H
  [...original,observation(left,7n)], // wrong issuance of the same Record
  [...original,{...observation(left,3n),through:11n}],
  [...original,{...observation(left,3n),status:"UNKNOWN" as const}]])
  same(credit(bound,twoIssues,left,missing),{...named,support:"UNKNOWN"})
const cited = {...named,atBind:"UNKNOWN",terminal:"UNKNOWN"}
same(credit(bound,twoIssues,left,[]),{...cited,support:"UNKNOWN"})
same(credit(bound,twoIssues,left,[observation(left,3n,12n)]),{...named,support:"NO"})
same(credit(bound,twoIssues,right,[observation(right,3n)]),{...named,support:"YES"})
same(credit(bound,twoIssues,left,[{H:"left",through:12n,issuance:3n,status:"WITHDRAWN"}]),
  {...cited,support:"NO"})
same(credit({...bound,terminalEnforcement:"YES"},twoIssues,left,onLeft),
  {...named,terminalEnforcement:"YES",support:"NO"})
same(credit(bound,twoIssues,shared,[observation(shared,3n,11n)]),
  {...named,terminal:"NO",support:"NO",mismatch:true})
same(credit({...bound,selector:undefined},twoIssues,left,onLeft),unknown)
same(credit({...bound,resolved:undefined},twoIssues,left,onLeft),unknown)
same(credit(bound,[second],left,onLeft),unknown)
same(credit({...bound,resolved:7n},twoIssues,left,onLeft),{...unknown,mismatch:true})
same(credit(bound,[{...first,principal:"Bob"},second],left,onLeft),{...unknown,mismatch:true})
const current = [{...second,H:"shared",admission:9n}]
const localChecks = [observation(shared,9n),observation(left,9n)]
same(credit({...bound,selector:LOCAL,resolved:9n},current,left,localChecks),
  {...named,issuanceAdmission:"9",support:"YES"})
for (const selector of [0n,9n,LOCAL+1n,LOCAL*2n])
  same(credit({...bound,selector,resolved:9n},current,left,localChecks),{...unknown,mismatch:true})
console.log(checks, "checks passed, including 81 page-size pairs")

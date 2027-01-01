// Local-only conformance reader. The checkpoint is from a separate trusted run.
// Build account and storage proofs over a fixture dump. No live header or consensus proof.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createMPT, createMerkleProof, verifyMPTWithMerkleProof } from '@ethereumjs/mpt'
import { RLP } from '@ethereumjs/rlp'
import { keccak256 as H, concatHex, toHex, hexToBytes } from 'viem'
const [op, dir, logPath, captures] = process.argv.slice(2)
const read = (file) => JSON.parse(readFileSync(file, 'utf8'))
const save = (file, data) => writeFileSync(file, JSON.stringify(data) + '\n', { flag: 'wx' })
const word = (x) => toHex(BigInt(x), { size: 32 })
const hash = (...words) => H(concatHex(words))
const label = (s) => H(toHex(s))
const zero = word(0)
const mpt = () => createMPT({ useKeyHashing: true })
const pubRoot = '0xef587c61258bfad7cfa2d61a999b8bebef5caa2271ed63df641e1f934e8f4f00'
const admRoot = '0xf936524673093aaa638ecef8cea1b1fcb0a86f97670c7ca482a4fea6b1488e00'
const plus = (x, n) => word(BigInt(x) + BigInt(n))
const rule = (src, type) => hash(label('sample/route'), hash(...src), type)
const split = (hex) =>
  hex
    .slice(2)
    .match(/.{64}/g)
    .map((x) => '0x' + x)
const revRoot = '0xc201c190a1412d71d30fef1177b33b57bf8640364aaafa2bd05597a067d7b700'
const recRoot = '0x95ea68df03033e4e485691c801b399ada592d1857a089601df38c503c05de100'
const principalRoot = '0x502ecb3517614eabd6915919aa7adca45b70b54c7b691fd5ee3825f222b63b00'
function slots(row, era, head, native) {
  const [p, n, ordinal, first] = row
  const base = hash(ordinal, pubRoot),
    leaf = hash(first, admRoot)
  return {
    cut: hash(era, revRoot),
    execution: plus(hash(era, revRoot), 1),
    chain: plus(hash(era, revRoot), 2),
    ...(era === head ? {} : { nextCut: hash(plus(era, 1), revRoot) }),
    reverse: hash(n, hash(p, plus(pubRoot, 1))),
    admission: leaf,
    record: plus(leaf, 1),
    ...(native
      ? {
          author: base,
          context: plus(base, 1),
          principal: plus(base, 2),
          digest: plus(base, 3),
          actions: plus(base, 4),
          recordType: hash(row[11], recRoot),
          firstRecord: plus(hash(row[11], recRoot), 1),
          index: plus(hash(era, revRoot), 6),
          indexCode: plus(hash(era, revRoot), 7),
          manifest: plus(hash(era, revRoot), 8),
        }
      : { credit: plus(base, 8), decision: plus(base, 9) }),
  }
}
const branches = { manager: 1, source: 4, copy: 1, sibling: 1, mixed: 3 }
async function capture() {
  mkdirSync(dir)
  const log = readFileSync(logPath, 'utf8')
  assert.match(log, /6 passed; 0 failed; 0 skipped/)
  const exclude = split(log.match(/PKexclude: (0x[0-9a-fA-F]+)/)[1].toLowerCase())
  assert.equal(exclude.length, 7)
  for (const [name, count] of Object.entries(branches)) {
    const rows = [...log.matchAll(new RegExp('PK' + name + ': (0x[0-9a-fA-F]+)', 'g'))].map((m) =>
      split(m[1].toLowerCase()),
    )
    assert.equal(rows.length, count)
    const home = rows[0].slice(1, 4)
    const dump = read(captures + '/' + name + '.json')
    const ledger = '0x' + home[0].slice(-40)
    // Rebuild a local world trie over the dump. No claims about a canonical Ethereum block.
    const accounts = await mpt()
    let t
    for (const [address, account] of Object.entries(dump)) {
      const { storage, code, balance, nonce } = account
      if (code === '0x' && BigInt(balance) === 0n && BigInt(nonce) === 0n) continue
      const store = await mpt()
      for (const [slot, value] of Object.entries(storage)) {
        if (BigInt(value) !== 0n) await store.put(hexToBytes(word(slot)), RLP.encode(BigInt(value)))
      }
      const payload = RLP.encode([BigInt(nonce), BigInt(balance), store.root(), hexToBytes(H(code))])
      await accounts.put(hexToBytes(address), payload)
      if (address.toLowerCase() === ledger) t = store
    }
    assert(t, 'missing ledger storage')
    const accountPath = (await createMerkleProof(accounts, hexToBytes(ledger))).map((n) => toHex(n))
    const head = ['source', 'mixed'].includes(name) ? word(2) : word(1)
    const enabled = [...new Set(rows.map((r) => rule(r.slice(0, 6), r[16])))]
    const check = { home, root: toHex(accounts.root()), head, enabled }
    save(dir + '/' + name + '.checkpoint', check)
    const candidates = []
    for (let i = 0; i < rows.length; ++i) {
      assert.deepEqual(rows[i].slice(1, 4), home)
      const src = rows[i].slice(0, 6)
      assert.equal(rows[i].length, 19)
      const row = rows[i].slice(6)
      const proofs = {}
      const native = ['mixed', 'sibling'].includes(name) && i === 0
      for (const [k, slot] of Object.entries(slots(row, src[5], head, native)))
        proofs[k] = (await createMerkleProof(t, hexToBytes(slot))).map((node) => toHex(node))
      const pack = {
        src,
        row,
        accountPath,
        body: toHex(name === 'source' && i === 1 ? 'sunday' : 'picnic'),
        proofs,
      }
      for (const tag of exclude)
        assert(
          !JSON.stringify(pack).includes(tag.slice(2).replace(/^0{24}/, '')),
          'unexpected literal identifier',
        )
      save(dir + '/' + name + i + '.json', pack)
      save(dir + '/' + name + i + '.request', request(pack, check, native ? 'direct' : 'managed'))
      candidates.unshift(pack)
    }
    if (name === 'mixed' || name === 'source') {
      const slot = hash(rows[0][6], principalRoot)
      const end = (await createMerkleProof(t, hexToBytes(slot))).map((n) => toHex(n))
      const bag = { end, candidates }
      for (const tag of exclude) assert(!JSON.stringify(bag).includes(tag.slice(2).replace(/^0{24}/, '')))
      save(dir + '/' + name + '.profile', bag)
    }
    console.log(name, check.root, toHex(t.root()))
  }
}
const blank = { credit: false, route: 'UNKNOWN' }
function request(x, check, profile = 'managed') {
  // Example of a local citation bound to one checkpoint. A later root needs
  // independently proven branch continuity, which this reader does not infer.
  return { home: check.home, root: check.root, profile, occurrence: [...x.row.slice(0, 4), x.row[12]] }
}
async function open(check, expected, pack, basis = {}) {
  let credit = false
  basis.need = 'SOURCE_OR_REFERENCE'
  try {
    const { home, root, enabled, head } = check
    const { src, row, body, proofs } = pack
    assert.deepEqual(src.slice(1, 4), home)
    assert(['direct', 'managed'].includes(expected.profile))
    assert.deepEqual(request(pack, check, expected.profile), expected)
    const era = src[5]
    basis.need = 'SUPPORTED_REVISION'
    assert([word(1), word(2)].includes(head) && (era === head || (era === word(1) && head === word(2))))
    basis.need = 'EXACT_PUBLICATION'
    assert.equal(src.length, 6)
    assert.equal(row.length, 13)
    for (const w of [...src, ...row, root]) assert.match(w, /^0x[0-9a-f]{64}$/)
    const [p, , ordinal, , count, digest, actions, , , , type, record, id] = row
    assert.equal(count, word(1))
    assert.equal(hash(label('efs/publication/1'), p, digest), id)
    assert.equal(hash(label('efs/record/1'), type, H(body)), record)
    // Canonical abi.encode of one unguarded PUBLISH action with all unused fields zero.
    assert.equal(hash(word(32), word(1), word(1), type, H(body), ...Array(6).fill(zero)), actions)
    const native = expected.profile === 'direct'
    const pos = slots(row, era, head, native)
    basis.need = 'LEDGER_ACCOUNT'
    const t = await mpt()
    const ledger = hexToBytes('0x' + src[1].slice(-40))
    const account = await verifyMPTWithMerkleProof(
      t,
      hexToBytes(root),
      ledger,
      pack.accountPath.map((n) => hexToBytes(n)),
    )
    assert(account)
    const [, , storageRoot] = RLP.decode(account)
    assert.equal(storageRoot.length, 32)
    async function at(which) {
      basis.need = which
      const nodes = proofs[which].map((n) => hexToBytes(n))
      const value = await verifyMPTWithMerkleProof(t, storageRoot, hexToBytes(pos[which]), nodes)
      assert(value)
      return word(toHex(RLP.decode(value)))
    }
    const high = (packed, offset) => (BigInt(packed) >> offset) & ((1n << 48n) - 1n)
    const cut = await at('cut')
    assert(BigInt(ordinal) > high(cut, 96n) && BigInt(row[3]) > high(cut, 48n))
    if (head !== era) {
      const nextCut = await at('nextCut')
      assert(BigInt(ordinal) <= high(nextCut, 96n) && BigInt(row[3]) <= high(nextCut, 48n))
    }
    assert.equal(await at('execution'), src[4])
    assert.equal(word((BigInt(await at('chain')) >> 160n) & ((1n << 64n) - 1n)), src[0])
    assert.equal(await at('reverse'), ordinal)
    const leaf = BigInt(await at('admission'))
    assert.equal(leaf & ((1n << 64n) - 1n), (BigInt(ordinal) << 16n) | 1n)
    assert.equal(await at('record'), record)
    if (native) {
      // Only an unguarded, ordinary key, no deadline, no optional bindings.
      // Read the original fields under the historical layout. Do not assume
      // any managed stamp or infer the manager from a direct publication.
      assert(BigInt(p) > 0n && BigInt(p) < 1n << 160n)
      const flags = BigInt(p) | (1n << 160n) | (1n << 168n) | (1n << 184n) | (BigInt(row[3]) << 192n)
      assert.equal(await at('author'), word(flags))
      const ctx = BigInt(await at('context'))
      assert.equal(ctx & ~(((1n << 48n) - 1n) << 112n), BigInt(row[1]) | (BigInt(era) << 160n))
      assert.equal(await at('principal'), p)
      assert.equal(await at('digest'), digest)
      assert.equal(await at('actions'), actions)
      assert.equal(await at('recordType'), type)
      const fresh = high(await at('firstRecord'), 0n) === BigInt(row[3])
      basis.need = 'NATIVE_TEXT_LAW'
      assert.equal(
        digest,
        hash(label('efs/native-intent/1'), src[3], p, row[1], zero, zero, zero, H('0x'), actions),
      )
      assert.equal(row[7], zero)
      const index = word(BigInt(await at('index')) & ((1n << 160n) - 1n))
      assert.equal(row[8], hash(index, await at('indexCode'), await at('manifest')))
      basis.need = 'NATIVE_EFFECTS'
      // Reviewed text fixture with zero references, one Effect/3.
      assert.equal(
        row[9],
        hash(
          word(32),
          word(1),
          word(1),
          zero,
          row[3],
          ordinal,
          p,
          type,
          record,
          ...Array(12).fill(zero),
          word(fresh),
          ...Array(4).fill(zero),
        ),
      )
      basis.need = 'NO_MANAGED_ROUTE'
      return { credit: true, route: 'UNKNOWN' }
    }
    const issued = hash(label('sample/issued'), hash(...src), ...row.slice(0, 10))
    assert.equal(await at('credit'), issued)
    credit = true
    basis.need = 'ROUTE_RULE'
    if (enabled?.includes(rule(src, type))) {
      const result = await at('decision')
      for (const [code, route] of [
        [1, 'MANAGER'],
        [2, 'POST_ONLY'],
      ])
        if (result === hash(label('sample/route'), issued, word(code))) return { credit, route }
    }
  } catch {
    /* An unproven claim stays unknown. */
  }
  return { credit, route: 'UNKNOWN' }
}
async function verifyClaim(check, expected, pack, claim) {
  assert(['CREDIT', 'POST_ONLY', 'MANAGER'].includes(claim), 'choose a supported claim')
  const basis = {}
  const result = await open(check, expected, pack, basis)
  const verified = result.credit && (claim === 'CREDIT' || result.route === claim)
  const reason = verified ? undefined : result.route === 'UNKNOWN' ? basis.need : 'DIFFERENT_ROUTE'
  return { ...result, claim, verified, reason }
}
// Walk a small positive profile from one trusted citation. The untrusted
// candidate bag can be shuffled, incomplete or contain unrelated duplicates.
// Only two evidence formats and one text PUBLISH per slot are understood.
async function byline(check, expected, seed, bag) {
  if (!(await open(check, expected, seed)).credit) return { complete: false, reason: 'REFERENCE' }
  const p = seed.row[0]
  let total
  try {
    const t = await mpt()
    const account = await verifyMPTWithMerkleProof(
      t,
      hexToBytes(check.root),
      hexToBytes('0x' + check.home[0].slice(-40)),
      seed.accountPath.map((n) => hexToBytes(n)),
    )
    const storage = RLP.decode(account)[2]
    const value = await verifyMPTWithMerkleProof(
      t,
      storage,
      hexToBytes(hash(p, principalRoot)),
      bag.end.map((n) => hexToBytes(n)),
    )
    const count = BigInt(toHex(RLP.decode(value))) & ((1n << 48n) - 1n)
    assert(count > BigInt(seed.row[1]))
    total = Number(count)
  } catch {
    // Count unavailable. An individually verified row is still useful.
  }
  const rows = new Map()
  for (const packet of [seed, ...bag.candidates]) {
    if (packet?.row?.[0] !== p) continue
    for (const profile of ['direct', 'managed']) {
      const verdict = await open(check, request(packet, check, profile), packet)
      if (!verdict.credit) continue
      const nonce = Number(BigInt(packet.row[1]))
      const prior = rows.get(nonce)
      if (
        prior &&
        (prior.id !== packet.row[12] ||
          (prior.route !== 'UNKNOWN' && verdict.route !== 'UNKNOWN' && prior.route !== verdict.route))
      )
        return { complete: false, reason: 'CONFLICTING_EVIDENCE' }
      if (!prior || verdict.route !== 'UNKNOWN')
        rows.set(nonce, { nonce, id: packet.row[12], route: verdict.route })
      break
    }
  }
  const posts = [...rows.values()].sort((a, b) => a.nonce - b.nonce)
  const complete = posts.length === total && posts.every((post, index) => post.nonce === index)
  return { principal: p, complete, total, posts }
}
async function trial(anchors) {
  const cp = (name) => read(anchors + '/' + name + '.checkpoint')
  const manager = cp('manager'),
    src = cp('source'),
    copy = cp('copy')
  const get = (name) => read(dir + '/' + name + '.json')
  const a = get('source0'),
    b = get('source1'),
    c = get('source2'),
    d = get('source3')
  const m = get('manager0'),
    x = get('copy0')
  const limited = { credit: true, route: 'POST_ONLY' },
    full = { credit: true, route: 'MANAGER' }
  const unresolved = { credit: true, route: 'UNKNOWN' }
  const mixed = cp('mixed'),
    sibling = cp('sibling')
  const original = get('mixed0'),
    duplicate = get('mixed1'),
    moved = get('mixed2')
  const ref = (key) => read(anchors + '/' + key + '.request')
  assert.deepEqual(original.row, get('sibling0').row)
  assert.notEqual(mixed.root, sibling.root)
  assert.deepEqual(ref('mixed0').occurrence, ref('sibling0').occurrence)
  assert.deepEqual(await open(sibling, ref('sibling0'), get('sibling0')), unresolved)
  assert.deepEqual(await open(sibling, ref('mixed0'), get('sibling0')), blank)
  for (const [i, pack, verdict] of [
    [0, original, unresolved],
    [1, duplicate, limited],
    [2, moved, full],
  ]) {
    assert.equal(pack.row[0], original.row[0])
    assert.equal(pack.row[1], word(i))
    assert.equal(pack.row[11], original.row[11])
    assert.deepEqual(await open(mixed, ref('mixed' + i), pack), verdict)
  }
  for (const field of [
    'author',
    'context',
    'principal',
    'digest',
    'actions',
    'recordType',
    'firstRecord',
    'index',
    'indexCode',
    'manifest',
  ]) {
    const incomplete = { ...original, proofs: { ...original.proofs, [field]: null } }
    const readIncomplete = () => verifyClaim(mixed, ref('mixed0'), incomplete, 'CREDIT')
    assert.deepEqual(await readIncomplete(), { ...blank, claim: 'CREDIT', verified: false, reason: field })
    delete incomplete.proofs[field]
    assert.deepEqual(await readIncomplete(), { ...blank, claim: 'CREDIT', verified: false, reason: field })
  }
  assert.deepEqual(await open(mixed, { ...ref('mixed0'), profile: 'managed' }, original), blank)
  assert.deepEqual(await open(mixed, { ...ref('mixed1'), profile: 'direct' }, duplicate), blank)
  assert.equal((await verifyClaim(mixed, ref('mixed0'), original, 'POST_ONLY')).verified, false)
  assert.equal((await verifyClaim(mixed, ref('mixed0'), original, 'CREDIT')).verified, true)
  assert.equal((await verifyClaim(mixed, ref('mixed2'), moved, 'POST_ONLY')).reason, 'DIFFERENT_ROUTE')
  assert.equal(
    (await verifyClaim({ ...mixed, head: word(3) }, ref('mixed0'), original, 'CREDIT')).reason,
    'SUPPORTED_REVISION',
  )
  const missingRule = { ...mixed, enabled: [] }
  assert.equal((await verifyClaim(missingRule, ref('mixed1'), duplicate, 'POST_ONLY')).reason, 'ROUTE_RULE')
  assert.equal((await verifyClaim(missingRule, ref('mixed1'), duplicate, 'CREDIT')).verified, true)
  console.log(
    'One author, identical text before enrollment, under a grant and after a move. Branch substitution refused.',
  )
  for (const [name, checkpoint, packets] of [
    ['source', src, [a, b, c, d]],
    ['mixed', mixed, [original, duplicate, moved]],
  ]) {
    const bag = read(dir + '/' + name + '.profile')
    const ids = packets.map((pack) => pack.row[12])
    for (const [i, packet] of packets.entries()) {
      // The selected post is the only named input. Supply noise and duplicate rows.
      const view = await byline(checkpoint, ref(name + i), packet, {
        ...bag,
        candidates: [x, ...bag.candidates, packet],
      })
      assert(view.complete)
      assert.deepEqual(
        view.posts.map((post) => post.id),
        ids,
      )
    }
    const walk = (input, cp = checkpoint) => byline(cp, ref(name + 0), packets[0], input)
    const omitted = await walk({ ...bag, candidates: bag.candidates.filter((p) => p.row[1] !== word(1)) })
    assert.equal(omitted.complete, false)
    assert.deepEqual(
      omitted.posts.map((p) => p.id),
      ids.toSpliced(1, 1),
    )
    const noCount = await walk({ ...bag, end: [] })
    assert(!noCount.complete && noCount.posts.length === ids.length)
    const noRule = await walk(bag, { ...checkpoint, enabled: [] })
    assert(noRule.complete && noRule.posts.every((p) => p.route === 'UNKNOWN'))
    const stripped = bag.candidates.map((pack) => ({ ...pack, proofs: { ...pack.proofs, decision: null } }))
    const expected =
      name === 'source'
        ? ['POST_ONLY', 'POST_ONLY', 'POST_ONLY', 'MANAGER']
        : ['UNKNOWN', 'POST_ONLY', 'MANAGER']
    for (const candidates of [
      [...stripped, ...bag.candidates],
      [...bag.candidates, ...stripped],
    ]) {
      const repeated = await walk({ ...bag, candidates })
      assert(repeated.complete)
      assert.deepEqual(
        repeated.posts.map((p) => p.route),
        expected,
      )
    }
    const seedOnly = await walk({ ...bag, candidates: stripped })
    assert(seedOnly.complete && seedOnly.posts[0].route === expected[0])
  }
  console.log(
    'From each of seven bylines: exact ordered history here. Gaps and unknown permissions stay distinct.',
  )
  const named = new Map(
    [
      ['manager0', m],
      ['source0', a],
      ['source1', b],
      ['source2', c],
      ['source3', d],
      ['copy0', x],
    ].map(([k, obj]) => [obj, read(anchors + '/' + k + '.request')]),
  )
  const expect = async (root, item, outcome, reference = item) =>
    assert.deepEqual(await open(root, named.get(reference) ?? request(reference, root), item), outcome)
  for (const p of [a, b, c]) await expect(src, p, limited)
  await expect(src, d, full)
  await expect(manager, m, full)
  await expect(copy, x, full)
  assert.deepEqual(manager.home, src.home)
  assert.deepEqual(m.src, a.src)
  assert.notEqual(manager.root, src.root)
  assert.deepEqual(m.row.slice(0, 5), a.row.slice(0, 5))
  assert.deepEqual(m.row.slice(6, 12), a.row.slice(6, 12))
  assert.notEqual(m.row[5], a.row[5])
  assert.equal(a.row[11], c.row[11])
  assert.equal(c.row[11], x.row[11])
  assert.notEqual(c.row[0], x.row[0])
  assert.notEqual(src.home[1], copy.home[1])
  console.log(
    'Same action at same nonce and ordinal, different authorization. Two limited devices, manager and separate copy verified.',
  )
  const withRoute = (p, q) => ({ ...p, proofs: { ...p.proofs, decision: q?.proofs?.decision } })
  for (const p of [a, b, c, d]) await expect(src, withRoute(p), unresolved)
  await expect(manager, withRoute(m), unresolved)
  await expect(src, withRoute(a, m), unresolved)
  await expect(src, withRoute(a, c), unresolved)
  await expect(src, withRoute(d, a), unresolved)
  await expect(copy, withRoute(x, c), unresolved)
  assert.equal(a.src[5], word(1))
  assert.equal(d.src[5], word(2))
  assert.notEqual(a.src[4], d.src[4])
  assert.equal(a.row[11], d.row[11])
  assert.equal(src.enabled.length, 2)
  const noOldRule = { ...src, enabled: src.enabled.slice(1) }
  await expect(noOldRule, a, unresolved)
  await expect(noOldRule, d, full)
  await expect(src, { ...a, src: d.src }, blank)
  await expect({ ...src, enabled: [] }, a, unresolved)
  console.log(
    'One later root. With v1 rule absent the earlier credit survives with route UNKNOWN. v2 remains MANAGER.',
  )
  await expect({ ...src, enabled: copy.enabled }, a, unresolved)
  await expect(src, c, blank, a)
  await expect(manager, a, blank)
  await expect(src, { ...a, accountPath: m.accountPath }, blank)
  await expect(src, { ...a, accountPath: null }, blank)
  await expect(src, x, blank)
  await expect(src, { ...a, body: b.body }, blank)
  for (const field of ['reverse', 'admission', 'record', 'credit', 'cut', 'nextCut', 'execution', 'chain'])
    await expect(src, { ...a, proofs: { ...a.proofs, [field]: null } }, blank)
  for (let i = 0; i < 13; i++) {
    const row = a.row.with(i, plus(a.row[i], 1))
    await expect(src, { ...a, row }, blank)
  }
  for (let i = 0; i < 6; i++) await expect(src, { ...a, src: a.src.with(i, plus(a.src[i], 1)) }, blank)
  console.log(
    'Missing or substituted route withheld. Wrong source, lookup, occurrence, body or effect withheld credit.',
  )
}
if (op === 'capture') await capture()
else if (op === 'open') await trial(logPath)
else if (op === 'profile') {
  const view = await byline(read(logPath), read(captures), read(dir), read(process.argv[6]))
  console.log(JSON.stringify(view))
  if (!view.complete) process.exitCode = 1
} else if (op === 'one') {
  const result = await verifyClaim(read(logPath), read(captures), read(dir), process.argv[6])
  console.log(JSON.stringify(result))
  if (!result.verified) process.exitCode = 1
} else
  throw Error(
    'capture NEW_DIR FORGE_LOG STATE_DIR | open PACKAGE_DIR CHECKPOINT_DIR | one PACKET CHECKPOINT REQUEST CREDIT|POST_ONLY|MANAGER | profile PACKET CHECKPOINT REQUEST BAG',
  )

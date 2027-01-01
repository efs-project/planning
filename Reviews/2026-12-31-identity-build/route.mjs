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
function slots(row, era, head) {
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
    credit: plus(base, 8),
    decision: plus(base, 9),
  }
}
const names = ['manager', 'source', 'copy']
async function capture() {
  mkdirSync(dir)
  const log = readFileSync(logPath, 'utf8')
  assert.match(log, /4 passed; 0 failed; 0 skipped/)
  const exclude = split(log.match(/PKexclude: (0x[0-9a-fA-F]+)/)[1].toLowerCase())
  assert.equal(exclude.length, 7)
  for (const name of names) {
    const rows = [...log.matchAll(new RegExp('PK' + name + ': (0x[0-9a-fA-F]+)', 'g'))].map((m) =>
      split(m[1].toLowerCase()),
    )
    assert.equal(rows.length, name === 'source' ? 4 : 1)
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
    const head = name === 'source' ? word(2) : word(1)
    const enabled = [...new Set(rows.map((r) => rule(r.slice(0, 6), r[16])))]
    const check = { home, root: toHex(accounts.root()), head, enabled }
    save(dir + '/' + name + '.checkpoint', check)
    for (let i = 0; i < rows.length; ++i) {
      assert.deepEqual(rows[i].slice(1, 4), home)
      const src = rows[i].slice(0, 6)
      assert.equal(rows[i].length, 19)
      const row = rows[i].slice(6)
      const proofs = {}
      for (const [k, slot] of Object.entries(slots(row, src[5], head)))
        proofs[k] = (await createMerkleProof(t, hexToBytes(slot))).map((node) => toHex(node))
      const pack = { src, row, accountPath, body: toHex(i === 1 ? 'sunday' : 'picnic'), proofs }
      for (const tag of exclude)
        assert(
          !JSON.stringify(pack).includes(tag.slice(2).replace(/^0{24}/, '')),
          'unexpected literal identifier',
        )
      save(dir + '/' + name + i + '.json', pack)
      save(dir + '/' + name + i + '.request', request(pack))
    }
    console.log(name, check.root, toHex(t.root()))
  }
}
const blank = { credit: false, route: 'UNKNOWN' }
function request(x) {
  return [...x.row.slice(0, 4), x.row[12]]
}
async function open(check, expected, pack) {
  let credit = false
  try {
    const { home, root, enabled, head } = check
    const { src, row, body, proofs } = pack
    assert.deepEqual(src.slice(1, 4), home)
    const era = src[5]
    assert([word(1), word(2)].includes(head) && (era === head || (era === word(1) && head === word(2))))
    assert.deepEqual(request(pack), expected)
    assert.equal(src.length, 6)
    assert.equal(row.length, 13)
    for (const w of [...src, ...row, root]) assert.match(w, /^0x[0-9a-f]{64}$/)
    const [p, , ordinal, , count, digest, actions, , , , type, record, id] = row
    assert.equal(count, word(1))
    assert.equal(hash(label('efs/publication/1'), p, digest), id)
    assert.equal(hash(label('efs/record/1'), type, H(body)), record)
    // Canonical abi.encode of one unguarded PUBLISH action with all unused fields zero.
    assert.equal(hash(word(32), word(1), word(1), type, H(body), ...Array(6).fill(zero)), actions)
    const pos = slots(row, era, head)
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
    const issued = hash(label('sample/issued'), hash(...src), ...row.slice(0, 10))
    assert.equal(await at('credit'), issued)
    credit = true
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
    assert.deepEqual(await open(root, named.get(reference) ?? request(reference), item), outcome)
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
  for (const field of [
    'reverse',
    'admission',
    'record',
    'credit',
    'cut',
    'nextCut',
    'execution',
    'chain',
  ])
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
else if (op === 'one') {
  const result = await open(read(logPath), read(captures), read(dir))
  console.log(JSON.stringify(result))
  if (!result.credit) process.exitCode = 1
} else
  throw Error(
    'capture NEW_DIR FORGE_LOG STATE_DIR | open PACKAGE_DIR CHECKPOINT_DIR | one PACKET CHECKPOINT REQUEST',
  )

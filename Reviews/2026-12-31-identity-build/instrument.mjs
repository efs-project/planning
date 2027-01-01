// Disposable extension of the December 31 controller-handoff experiment.
// Never run in a checkout. No assignments to production profiles or layout.
import { readFileSync as read, writeFileSync as write, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
assert(!existsSync('.git') && existsSync('captures'))
function change(file, sha, edits) {
  let src = read(file, 'utf8')
  if (sha) assert.equal(createHash('sha256').update(src).digest('hex'), sha, file)
  for (const [a, b] of edits) {
    assert.equal(src.split(a).length, 2, a)
    src = src.replace(a, () => b)
  }
  write(file, src)
}
change('foundry.toml', null, [
  ['fs_permissions = [', 'fs_permissions = [\n    { access = "read-write", path = "./captures" },'],
])
change('test/consumer/Move.t.sol', '74d52bb7ccebf7e5697fa363ad5cd2b525321eba44d4d8f9c755272eab8063cf', [
  ['function setUp() public override {', 'function setUp() public virtual override {'],
  ['uint256 private constant DEVICE', 'uint256 internal constant DEVICE'],
  [
    'function signedPost(bytes memory note_, uint256 key)\n        private',
    'function signedPost(bytes memory note_, uint256 key)\n        internal',
  ],
])
change(
  'test/consumer/LabBook.sol',
  '80069b2a835f4e294debd114f87beead529eeaa97837c25362cea0a5c26b6d0a',
  [
    [
      '    function setPost(address actor, bool on) external {',
      `    // Explicitly reviewed fixture law. The manager pins the complete execution,
    // acceptance profile and index in addition to the book's exact text Type.
    struct Rule { bytes32 execution; bytes32 profile; bytes32 obligations; uint64 until; uint64 generation; }
    mapping(address => Rule) rules;
    function approvePost(address actor,bytes32 profile,bytes32 obligations,uint64 until) external {
        idle();
        require(msg.sender == manager && !stopped && actor != manager && actor != address(0));
        require(block.timestamp < until);
        Grant storage g = grants[actor];
        g.active=true;
        g.resetAt=reset;
        rules[actor]=Rule(ILedgerHot(ledger).executionSet(),profile,obligations,until,++g.generation);
        record(2,actor,g.generation,keccak256(abi.encode(text,rules[actor])));
    }

    function setPost(address actor, bool on) external {`,
    ],
    [
      '        Stamp memory s = Stamp(',
      `        if (limited) {
            Rule memory approved=rules[actor];
            if (approved.generation!=grants[actor].generation ||
                approved.execution!=it.executionSet || approved.profile!=it.acceptanceProfile ||
                approved.obligations!=it.indexObligations || block.timestamp>=approved.until) revert Denied();
        }
        Stamp memory s = Stamp(`,
    ],
    [
      'return keccak256(abi.encode(s));',
      'return it.verifierProfile == 65002 ? bytes32(uint256(limited ? 2 : 1)) : keccak256(abi.encode(s));',
    ],
  ],
)
change(
  'src/core/LedgerIngress.sol',
  'dce954c3388c3681b89d54c86b2ef5b4a3eb649269a604e6e4fe017be712668e',
  [
    ['p.witness0=it.authorityId;', 'if(it.verifierProfile==65001) p.witness0=it.authorityId;'],
    // Preserve the historical lane. Only these two lab profiles exclude equality.
    ['it.deadline == 0 || block.timestamp > it.deadline',
     'it.deadline == 0 || block.timestamp > it.deadline || (named && block.timestamp == it.deadline)'],
  ],
)
// The existing enforcer checked the exact grant and actions while the ledger lock was held.
// Only the experimental signed path transports its route decision in memory. Commit after effects.
change('src/core/LedgerCore.sol', '724f3fd0e2d82ec6c54ab4292a92891a995f036a815c1debb0b8f4f7b1c29345', [
  ['e.witness1 = p.witness1;', 'if(p.proofKind != 251) e.witness1 = p.witness1;'],
  [
    '_counters().publications = uint48(r.publication);',
    `_counters().publications = uint48(r.publication);
        if (p.proofKind == 251) {
            require(p.leafCount == 1 && p.verifierProfile == 65002 && (uint256(p.witness1) == 1 || uint256(p.witness1) == 2));
            EvidenceCell storage cell = _publications().evidence[r.publication];
            bytes32 source = keccak256(abi.encode(block.chainid, address(this), _realm().realmOrigin,
                _realm().realmId, _realm().executionSet, _realm().revision));
            bytes32 credit = keccak256(abi.encode(keccak256("sample/issued"), source, p.principalId, p.nonce,
                r.publication, r.firstAdmission, p.leafCount, p.intentDigest, p.actionsHash,
                p.acceptanceProfile, p.indexObligations, keccak256(abi.encodePacked(uint256(32), uint256(p.leafCount), effects))));
            cell.witness0 = credit;
            cell.witness1 = keccak256(abi.encode(keccak256("sample/route"), credit, p.witness1));
        }`,
  ],
])

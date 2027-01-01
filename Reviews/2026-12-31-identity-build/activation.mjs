// Experiment only. Apply once after move.mjs, in an isolated export.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
assert(!existsSync('.git'), 'use a disposable export');
const files = new Map();
function patch(path, hash, changes) {
  let src = readFileSync(path, 'utf8');
  assert.equal(createHash('sha256').update(src).digest('hex'), hash, path);
  for (const [from, to, count = 1] of changes) {
    assert.equal(src.split(from).length - 1, count, from);
    src = src.split(from).join(to);
  }
  files.set(path, src);
}
patch('test/consumer/LabBook.sol','80069b2a835f4e294debd114f87beead529eeaa97837c25362cea0a5c26b6d0a',[]);
patch('src/core/LedgerIngress.sol','1a7d9b1f3ce41cf0d8ee148b33571697e69e1bcd126620304ed437b040a04521',[
  ['LabBook public immutable lab = new LabBook(msg.sender);\n    constructor(address signatureStore_) {',
  `LabBook public immutable lab;
    error BookMissing();
    error BookDrift();

    function authorityPin() public view returns (bytes32) {
        if (address(lab).code.length == 0) revert BookMissing();
        return keccak256(abi.encode("LAB/POST/65001+65002/v1", address(lab), address(lab).codehash));
    }

    function _requireBook() private view {
        if (_realm().capabilities & Capability.KEL_AUTHORITY == 0 ||
            authorityPin() != _revisions().rows[_realm().revision].verifierProfilesRoot) {
            revert BookDrift();
        }
    }

    constructor(address signatureStore_, address existing) {
        lab = existing == address(0) ? new LabBook(msg.sender) : LabBook(existing);`],
  ['lab.legacyAllowed(Keys.principal(msg.sender));','_requireBook();\n        lab.legacyAllowed(Keys.principal(msg.sender));'],
  ['bool named = it.verifierProfile','_requireBook();\n        bool named = it.verifierProfile'],
  // Keep profile 1 strict when the experimental capability is set.
  ['&& $.capabilities & Capability.KEL_AUTHORITY == 0','']
]);
patch('src/core/LedgerControl.sol','eb9b14ae7e31e15c6d5c804f81df5b7e982be2cf32f0c1a2a0b32c1160c1ac6f',[
  ['interface IOwnable {', 'interface ILabPin { function authorityPin() external view returns (bytes32); }\ninterface IOwnable {'],
  ['address public immutable INGRESS;', 'error AuthorityMismatch();\n    address public immutable INGRESS;'],
  ['Capability.NATIVE_GUARD | Capability.SIGNED_SECP256K1)', 'Capability.NATIVE_GUARD | Capability.SIGNED_SECP256K1 | Capability.KEL_AUTHORITY)'],
  ['if (current != 0) _checkHotContinuity(prev, live);', `bytes32 pin = set.components.verifierProfilesRoot;
        if (set.capabilities & Capability.KEL_AUTHORITY == 0 || pin == 0 ||
            pin != ILabPin(INGRESS).authorityPin() ||
            (current != 0 && (prev.verifierProfilesRoot != pin ||
                prev.capabilities & Capability.KEL_AUTHORITY == 0))) revert AuthorityMismatch();
        if (current != 0) _checkHotContinuity(prev, live);`]
]);
patch('test/profiles/FilesFixture.sol','5513428080e141710698590ab551c1818052ce67722c412ce79f25538dbc0949',[
  ['set.capabilities = caps;', 'set.components.verifierProfilesRoot = r.k.ingress.authorityPin();\n            set.capabilities = caps;']
]);
patch('test/consumer/BeforeMove.t.sol','b3c18d9cbafa2c50496885be441fa3e6cd31fc86a78575fed29b6626e7cefb5b',[
  ['return Capability.SIGNED_SECP256K1;', 'return Capability.SIGNED_SECP256K1 | Capability.KEL_AUTHORITY;']
]);
const create = ['new LedgerIngress(address(0))', 'new LedgerIngress(address(0), address(0))'];
patch('test/harness/KernelDeploy.sol','b4422c029da29b5ae581b7f9a30d34e362de8d48a58804898dace8e64abd1749',[[...create, 2]]);
patch('test/readers/Facets.t.sol','358a7a2c7ded13e62df3286a7fb758b058d66bd3861b7e0aad4ff233e2ca0120',[create]);
patch('test/upgrade/PopulatedUpgrade.t.sol','c20cc8948b153e8239fdc966502c45c6e9479c8077da715d634de44a1b97d410',[
  ['new LedgerIngress(address(0x5151))', 'new LedgerIngress(address(0x5151), address(0))']
]);
files.delete('test/consumer/LabBook.sol');
for (const [path, src] of files) writeFileSync(path, src);

// Separate local comparison on an instrumented export. One trusted test
// controller stages each installation and performs both exit steps atomically.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
assert(!existsSync('.git') && existsSync('captures'))
const file = 'test/consumer/LabBook.sol'
let code = readFileSync(file, 'utf8')
assert.equal(createHash('sha256').update(code).digest('hex'),
  'f4f76b00e419a01be43cb29a8b0446bfc79a9aa36275950f71452eda4da67d38')
function edit(from, to) {
  assert.equal(code.split(from).length, 2)
  code = code.replace(from, to)
}
edit('function idle() private view {', `
    bool public staging;

    function pause() external {
        idle();
        require(msg.sender == builder);
        staging = true;
    }

    function resume(bytes32 reviewed) external {
        quiet();
        require(msg.sender == builder && staging && head == reviewed);
        staging = false;
        record(10, address(0), 0, reviewed);
    }

    // The zero target means end every EFS posting grant in this comparison.
    // Each book is pinned to one ledger and subject. No iteration over actors.
    function narrow(address actor, bytes32 reviewed, bytes32 execution, uint64 deadline) external {
        quiet();
        require(msg.sender == manager && !stopped && head == reviewed);
        require(execution == ILedgerHot(ledger).executionSet() && block.timestamp < deadline);
        bytes32 detail = keccak256(abi.encode(execution, deadline, reviewed));
        if (actor == address(0)) {
            ++reset;
            record(9, actor, 0, detail);
        } else {
            Grant storage g = grants[actor];
            require(g.active && g.resetAt == reset);
            g.active = false;
            record(3, actor, ++g.generation, detail);
        }
    }

    function idle() private view {
        require(!staging);
        quiet();
    }

    function quiet() private view {`)
edit('function stop() external {\n        idle();', 'function stop() external {\n        quiet();')
edit('if (stopped || it.authEpoch', 'if (staging || stopped || it.authEpoch')
edit('if (managed(id)) revert', 'if (staging || managed(id)) revert')
// Close the original unversioned toggle. Positive grants use approvePost.
edit(code.slice(code.indexOf('function setPost('), code.indexOf('function moveHash(')),
  'function setPost(address, bool) external pure { revert Denied(); }\n\n    ')
edit('function approvePost(address actor,bytes32 profile,bytes32 obligations,uint64 until) external {',
  `function approvePost(address actor,bytes32 profile,bytes32 obligations,uint64 until,
        bytes32 reviewed,bytes32 execution,uint64 deadline) external {
        require(head == reviewed && execution == ILedgerHot(ledger).executionSet() && block.timestamp < deadline);`)
const base = 'test/consumer/RouteStudy.t.sol'
const parent = readFileSync(base, 'utf8')
assert.equal(createHash('sha256').update(parent).digest('hex'),
  'dd470c4587c421309309a5f81f044722620f977f891da5af4a0b4f27ca7027e6')
// Never activate the registry in a failed installation. Move that step to
// the successful exit in this export only. Keep the original tests separate.
writeFileSync(base, parent.replace('r.registry.activate(2);', '')
  .replace('function grant(address actor) private {', `function grant(address actor) internal {
        bytes memory op = renewal(actor);
        vm.prank(aRoot);
        (bool ok,) = address(book).call(op);
        require(ok);
    }

    function renewal(address actor) internal view returns (bytes memory) {`)
  .replace('vm.prank(aRoot);\n        book.approvePost(actor, profile, index, until);',
    `return abi.encodeCall(LabBook.approvePost,
            (actor, profile, index, until, book.head(), r.hot.executionSet(), until));`))
writeFileSync(file, code)

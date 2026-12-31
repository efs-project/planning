// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// Offline only. Uses a freshly seeded test Realm and two synthetic native callers.
import {FilesRecipesBase} from "./FilesRecipesBase.sol";
import {LedgerReads} from "../../src/readers/LedgerReads.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {Action, ActionKind, Native} from "../../src/interfaces/Actions.sol";
import {AdmissionRow, Evidence, RecordHeader} from "../../src/interfaces/Views.sol";
import {Status} from "../../src/interfaces/Results.sol";

contract EditionBoundaryTest is FilesRecipesBase {
    address constant FAMILY = address(0xFA01);
    address constant EDITOR = address(0xED02);
    uint256 constant CHUNK = EfsFiles.CHUNK_PAYLOAD;
    LedgerReads internal reads;

    function setUp() public override {
        super.setUp();
        reads = new LedgerReads();
    }

    function _types() internal view returns (EfsFiles.Types memory t) {
        t.root = typeIds[T_ROOT];
        t.name = typeIds[T_NAME];
        t.bytes_ = typeIds[T_BYTES];
        t.span = typeIds[T_SPAN];
        t.content = typeIds[T_CONTENT];
    }

    function save(address who, bytes memory name, bytes memory data)
        internal
        returns (bytes32 revision, uint64 first)
    {
        EfsFiles.Types memory t = _types();
        (Action[] memory a, bytes[] memory b, bytes32 content) =
            EfsFiles.storeContent(t, data, CHUNK, "");
        (Action[] memory fa, bytes[] memory fb,, bytes32 rev) = EfsFiles.createFileRef(
            t, Keys.principal(who), rootDir, keccak256(name), name, content, true
        );
        (a, b) = EfsFiles.concat(a, b, fa, fb);
        assertEq(a.length, 9);
        Native memory c = _ctx(a);
        (c.nonce,) = r.hot.nonceOf(Keys.principal(who));
        vm.prank(who, who);
        (, first) = r.ledger.execute(a, b, c, "");
        return (rev, first);
    }

    function recordBody(bytes32 id, uint8 t) internal view returns (bytes memory) {
        (Status st, RecordHeader memory h, bytes memory body,) = reads.record(address(r.ledger), id);
        assertTrue(st == Status.PRESENT);
        assertEq(h.typeId, typeIds[t]);
        assertEq(Keys.record(h.typeId, body), id);
        return body;
    }

    // Follow a form-1 root, its content descriptor and the two-piece span in this fixture.
    function inspectEdition(bytes32 revision, bytes memory expected)
        internal
        view
        returns (bytes32 file, bytes32 descriptor, bytes32 chunk)
    {
        uint256 form;
        (file, form, descriptor) =
            abi.decode(recordBody(revision, T_ROOT), (bytes32, uint256, bytes32));
        assertEq(form, 1);
        (bytes32 span,, uint256 carrier,, uint256 size, bytes32 digest) = abi.decode(
            recordBody(descriptor, T_CONTENT),
            (bytes32, uint256, uint256, uint256, uint256, bytes32)
        );
        assertEq(carrier, 2);
        assertEq(size, expected.length);
        assertEq(digest, sha256(expected));
        bytes32 right;
        (chunk, right,) = abi.decode(recordBody(span, T_SPAN), (bytes32, bytes32, uint256));
        assertEq(bytes.concat(payload(chunk), payload(right)), expected);
    }

    function payload(bytes32 piece) internal view returns (bytes memory) {
        bytes memory body = recordBody(piece, T_BYTES);
        (Status s, bytes memory raw) =
            reads.bodySlice(address(r.ledger), piece, 32, uint32(body.length - 32));
        assertTrue(s == Status.PRESENT);
        assertEq(EfsFiles.bytesBody(raw), body);
        return raw;
    }

    // Check the byline and the public name in the first publication of this piece.
    // The leaf positions apply to this nine-action fixture only.
    function checkFirst(bytes32 piece, uint64 live, bool withdrawn, address by, bytes memory name)
        internal
        view
    {
        address l = address(r.ledger);
        (Status s, RecordHeader memory h) = reads.recordHeader(l, piece);
        assertTrue(s == Status.PRESENT);
        assertEq(h.typeId, typeIds[T_BYTES]);
        assertEq(h.occurrences, live);
        (Status t, AdmissionRow memory a) = reads.admission(l, h.firstAdmission);
        assertTrue(t == Status.PRESENT);
        assertEq(a.kind, ActionKind.PUBLISH);
        assertEq(a.a, piece);
        assertEq(a.withdrawn, withdrawn);
        (Status u, Evidence memory e) = reads.evidence(l, a.publication);
        assertTrue(u == Status.PRESENT);
        assertEq(e.author, by);
        assertEq(e.principalId, Keys.principal(by));
        assertEq(e.firstAdmission, h.firstAdmission);
        assertEq(e.leafCount, 9);
        (Status v, AdmissionRow memory n) = reads.admission(l, e.firstAdmission + 6);
        assertTrue(v == Status.PRESENT);
        assertEq(n.publication, a.publication);
        assertEq(n.kind, ActionKind.PUBLISH);
        assertEq(recordBody(n.a, T_NAME), name);
    }

    function compareEditions(bool changeFirst) internal {
        bytes memory prefix = new bytes(CHUNK);
        for (uint256 i; i < CHUNK; ++i) {
            prefix[i] = bytes1(uint8(i % 251));
        }
        bytes memory oldData = bytes.concat(prefix, bytes("old ending"));
        (bytes32 oldRev, uint64 first) = save(FAMILY, "album.bin", oldData);
        (bytes32 oldFile, bytes32 oldDesc, bytes32 oldChunk) = inspectEdition(oldRev, oldData);
        Action[] memory a = new Action[](1);
        a[0] = EfsNative.withdrawAction(first);
        Native memory c = _ctx(a);
        (c.nonce,) = r.hot.nonceOf(Keys.principal(FAMILY));
        vm.prank(FAMILY, FAMILY);
        r.ledger.execute(a, new bytes[](1), c, "");
        checkFirst(oldChunk, 0, true, FAMILY, "album.bin");
        vm.roll(block.number + 8);

        if (changeFirst) prefix[0] ^= bytes1(0x01);
        bytes memory newData = bytes.concat(prefix, bytes("new ending"));
        (bytes32 rev, uint64 next) = save(EDITOR, "crossing.bin", newData);
        (bytes32 file, bytes32 desc, bytes32 piece) = inspectEdition(rev, newData);
        assertNotEq(oldFile, file);
        assertNotEq(oldRev, rev);
        assertNotEq(oldDesc, desc);
        assertNotEq(sha256(oldData), sha256(newData));
        (Status st, AdmissionRow memory row) = reads.admission(address(r.ledger), next);
        assertTrue(st == Status.PRESENT && !row.withdrawn && row.kind == ActionKind.PUBLISH);
        assertEq(row.a, piece);
        (Status status, Evidence memory e) = reads.evidence(address(r.ledger), row.publication);
        assertTrue(status == Status.PRESENT);
        assertEq(e.author, EDITOR);
        if (changeFirst) {
            assertNotEq(piece, oldChunk);
            checkFirst(piece, 1, false, EDITOR, "crossing.bin");
            checkFirst(oldChunk, 0, true, FAMILY, "album.bin");
        } else {
            assertEq(piece, oldChunk);
            checkFirst(piece, 1, true, FAMILY, "album.bin");
        }
    }

    function testSharedFirstChunk() public {
        compareEditions(false);
    }

    function testDifferentFirstChunk() public {
        compareEditions(true);
    }

    function saveInline(address by, bytes memory name, bytes memory quote)
        internal
        returns (bytes32 revision)
    {
        (Action[] memory a, bytes[] memory b, bytes32 file, bytes32 rev) = EfsFiles.createFile(
            _types(), Keys.principal(by), rootDir, keccak256(name), name, quote, true
        );
        Native memory c = _ctx(a);
        (c.nonce,) = r.hot.nonceOf(Keys.principal(by));
        vm.prank(by, by);
        r.ledger.execute(a, b, c, "");
        assertEq(recordBody(rev, T_ROOT), bytes.concat(abi.encode(file, uint256(0)), quote));
        return rev;
    }

    function testInlineQuoteHasDistinctRoots() public {
        bytes memory quote = "The ferry made two trips on the last night of the year.";
        bytes32 old = saveInline(FAMILY, "album.txt", quote);
        bytes32 fresh = saveInline(EDITOR, "crossing.txt", quote);
        assertNotEq(old, fresh);
    }
}

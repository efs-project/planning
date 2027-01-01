// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {TopicReadersBase} from "../readers/TopicReadersBase.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {LensReader} from "../../src/readers/LensReader.sol";
import {Action, Coordinate, Purpose} from "../../src/interfaces/Actions.sol";
import {Cursor, Page, Selection, ILensReader} from "../../src/interfaces/Readers.sol";
import {BasisCommit, Qualified, Status} from "../../src/interfaces/Results.sol";

// Consumer diagnostic on the unchanged public reader. Two windows, default
// mask policy, a single candidate in the tail, ordered point checks on demand.
contract BoundaryTest is TopicReadersBase {
    LensReader reader;
    address[] people;
    bytes32 topic;

    struct Run {
        bytes32[] front;
        bytes32[] back;
        Coordinate key;
        BasisCommit basis;
        uint256 calls;
        uint256 sent;
        uint256 received;
        bool prefix;
        bool exhausted;
        bool tail;
        Selection candidate;
        Selection earlier;
        bytes32 transcript;
    }

    function setUp() public override {
        super.setUp();
        reader = new LensReader(address(r.ledger), address(views), address(reads));
        topic = _regPath("boundary", 1)[0];
        people = _authorsN("boundary", 100);
    }

    function windows(bool files, bool swap) private view returns (Run memory w) {
        w.front = new bytes32[](64);
        w.back = new bytes32[](36);
        for (uint256 i; i < 64; ++i) {
            w.front[i] = _pid(people[i]);
        }
        for (uint256 i; i < 36; ++i) {
            w.back[i] = _pid(people[i + 64]);
        }
        if (swap) (w.front[63], w.back[0]) = (w.back[0], w.front[63]);
        w.key = files
            ? Coordinate(Purpose.FOLDER, _pid(people[0]), keccak256("x"))
            : Coordinate(Purpose.TAG, topic, things[0]);
    }

    function publish(address who, bytes memory name) private {
        (Action[] memory a, bytes[] memory b,,) = EfsFiles.createFile(
            ft, _pid(who), _pid(people[0]), bytes32(uint256(17)), name, "v", true
        );
        _execAs(who, a, b);
    }

    // The 64th person hides X or hides Y. The 65th includes X in both histories.
    function setupHistory(bool files, bool maskX) private {
        if (files) {
            publish(people[0], "z");
            // The Files validator requires each name to exist before a first hide.
            publish(people[64], "x");
            publish(alice, "y"); // also present in both histories, outside this Lens
            bytes memory name = maskX ? bytes("x") : bytes("y");
            (Action[] memory a, bytes[] memory b) = EfsFiles.hide(_pid(people[0]), name, 0);
            _execAs(people[63], a, b);
        } else {
            _tag(people[0], topic, things[2]);
            _deny(people[63], topic, things[maskX ? 0 : 1]);
            _tag(people[64], topic, things[0]);
        }
    }

    function releaseX(bool files) private {
        if (files) {
            (Action[] memory a, bytes[] memory b) = EfsFiles.remove(_pid(people[0]), "x", 1);
            _execAs(people[63], a, b);
        } else {
            _release(people[63], topic, things[0]);
        }
    }

    function request(Run memory w, bool front, Cursor memory cursor, uint32 budget)
        private
        pure
        returns (bytes memory)
    {
        return abi.encodeCall(
            ILensReader.list,
            (front ? w.front : w.back, w.key.purpose, w.key.subject, cursor, budget, 1, w.basis)
        );
    }

    function ask(Run memory w, bytes memory data) private view returns (bytes memory answer) {
        ++w.calls;
        w.sent += data.length;
        (bool ok, bytes memory out) = address(reader).staticcall(data);
        require(ok);
        w.received += out.length;
        return out;
    }

    // Only requests in this walk supply the next cursor. No user-provided seen set.
    function page(Run memory w, bool front, Cursor memory cursor, uint32 budget)
        private
        view
        returns (Page memory p)
    {
        bytes memory out = ask(w, request(w, front, cursor, budget));
        p = abi.decode(out, (Page));
        require(p.q.status == Status.PRESENT && p.scopesComplete);
        if (w.basis.executionSet == 0) w.basis = p.q.observed;
        require(keccak256(abi.encode(w.basis)) == keccak256(abi.encode(p.q.observed)));
        w.transcript = keccak256(abi.encode(w.transcript, front, out));
        if (front) {
            require(!w.exhausted && p.startsAtOrigin == !w.prefix);
            w.prefix = true;
            w.exhausted = p.scanStatus == SCAN_EXHAUSTED;
        } else {
            require(!w.tail && p.completeFromOrigin);
            w.tail = true;
            if (p.rows.length == 1) {
                require(p.rows[0].role == w.key.role);
                w.candidate = p.rows[0].selection;
            } else {
                require(p.rows.length == 0);
            }
        }
    }

    // Under policy 1 only. A point answer is independent of list completeness.
    function checkEarlier(Run memory w) private view {
        bytes memory out = ask(w, abi.encodeCall(ILensReader.resolve, (w.front, w.key, w.basis)));
        (Qualified memory q, Selection memory s) = abi.decode(out, (Qualified, Selection));
        require(keccak256(abi.encode(w.basis)) == keccak256(abi.encode(q.observed)));
        require(q.status == s.status);
        w.earlier = s;
    }

    function verdict(Run memory w) private pure returns (Status) {
        if (!w.exhausted || !w.tail) return Status.UNKNOWN;
        if (w.earlier.status == Status.MASKED) return Status.MASKED;
        if (w.earlier.status == Status.PRESENT) return Status.PRESENT;
        if (w.earlier.status == Status.ABSENT_PROVEN && w.candidate.status == Status.PRESENT) {
            return Status.PRESENT;
        }
        return Status.UNKNOWN;
    }

    function report(Run memory w) private {
        emit log_named_uint("requests", w.calls);
        emit log_named_uint("request bytes", w.sent);
        emit log_named_uint("returned bytes", w.received);
    }

    function contrast(bool files, bool maskX) private returns (bytes32 digest) {
        setupHistory(files, maskX);
        Run memory w = windows(files, false);
        Cursor memory start;
        Page memory first = page(w, true, start, 1);
        require(first.rows.length == 1 && first.scanned == 1 && first.scanStatus == SCAN_LIMIT);
        Page memory second = page(w, true, first.next, 1);
        require(second.scanned == 1 && second.rows.length == 0 && w.exhausted);
        page(w, false, start, 1);
        assertEq(w.candidate.principalId, w.back[0]);
        assertTrue(verdict(w) == Status.UNKNOWN);
        digest = w.transcript;
        checkEarlier(w);
        assertTrue(verdict(w) == (maskX ? Status.MASKED : Status.PRESENT));
        assertTrue(w.earlier.status == (maskX ? Status.MASKED : Status.ABSENT_PROVEN));
        if (maskX) assertEq(w.earlier.principalId, w.front[63]);
        report(w);
    }

    function twins(bool files) private {
        uint256 snap = vm.snapshotState();
        bytes32 hidden = contrast(files, true);
        require(vm.revertToState(snap));
        bytes32 shown = contrast(files, false);
        assertEq(hidden, shown, "all list response bytes agree");
    }

    function test_FolderSamePagesDifferentWinners() public {
        twins(true);
    }

    function test_TagSamePagesDifferentWinners() public {
        twins(false);
    }

    function gap(bool files) private {
        setupHistory(files, true);
        Run memory w = windows(files, false);
        Cursor memory start;
        Page memory first = page(w, true, start, 1);
        require(first.rows.length == 1 && first.scanned == 1 && !w.exhausted);
        // Simulate a dropped request after constructing it, no reply delivered.
        ++w.calls;
        w.sent += request(w, true, first.next, 1).length;
        page(w, false, start, 1);
        assertTrue(w.candidate.status == Status.PRESENT && verdict(w) == Status.UNKNOWN);
        checkEarlier(w);
        assertTrue(w.earlier.status == Status.MASKED && verdict(w) == Status.UNKNOWN);
        emit log("gap including dropped request and point");
        report(w);
        Page memory retry = page(w, true, first.next, 3);
        assertEq(retry.rows.length, 0);
        assertTrue(retry.scanned == 1 && !retry.completeFromOrigin && verdict(w) == Status.MASKED);
        emit log("after retry");
        report(w);

        Run memory cold = windows(files, false);
        page(cold, true, start, 3);
        page(cold, false, start, 3);
        checkEarlier(cold);
        assertTrue(verdict(cold) == Status.MASKED);
        assertEq(abi.encode(w.earlier, w.candidate), abi.encode(cold.earlier, cold.candidate));
        emit log("cold");
        report(cold);

        Run memory reversed = windows(files, true);
        Page memory early = page(reversed, true, start, 3);
        assertEq(early.rows.length, 2);
        page(reversed, false, start, 3);
        checkEarlier(reversed);
        assertTrue(
            verdict(reversed) == Status.PRESENT && reversed.earlier.principalId == _pid(people[64])
        );
        assertEq(reversed.earlier.selectedIndex, 63);
        assertEq(reversed.candidate.status == Status.UNSET, true);

        releaseX(files);
        Page memory stale =
            reader.list(w.front, w.key.purpose, w.key.subject, first.next, 3, 1, w.basis);
        assertTrue(stale.q.status == Status.BASIS_STALE);
        // The old expected value is a floor. A later unmodified window can still answer.
        Page memory drift = reader.list(w.back, w.key.purpose, w.key.subject, start, 3, 1, w.basis);
        assertTrue(
            drift.q.status == Status.PRESENT
                && drift.q.observed.admissionHighWater > w.basis.admissionHighWater
        );
        assertEq(abi.encode(drift.rows[0].selection), abi.encode(w.candidate));
        Run memory fresh = windows(files, false);
        page(fresh, true, start, 3);
        page(fresh, false, start, 3);
        checkEarlier(fresh);
        assertTrue(fresh.earlier.status == Status.ABSENT_PROVEN && verdict(fresh) == Status.PRESENT);
        assertEq(fresh.candidate.principalId, _pid(people[64]));
    }

    function test_FolderGapRetryColdReorderRelease() public {
        gap(true);
    }

    function test_TagGapRetryColdReorderRelease() public {
        gap(false);
    }

    function test_TagIgnoredMaskUsesDifferentPolicy() public {
        setupHistory(false, true);
        Run memory w = windows(false, false);
        Cursor memory start;
        page(w, true, start, 3);
        page(w, false, start, 3);
        checkEarlier(w);
        assertTrue(verdict(w) == Status.MASKED);
        // The minimal contested pair fits in one Lens. Its two policies disagree.
        bytes32[] memory pair = _lens2(people[63], people[64]);
        Page memory hides = reader.list(pair, Purpose.TAG, topic, start, 3, 1, w.basis);
        Page memory ignores = reader.list(pair, Purpose.TAG, topic, start, 3, 2, w.basis);
        assertTrue(hides.completeFromOrigin && hides.rows.length == 0);
        assertTrue(ignores.completeFromOrigin && ignores.rows.length == 1);
        assertEq(ignores.rows[0].selection.principalId, _pid(people[64]));
        (Qualified memory q, Selection memory s) = reader.resolve(pair, w.key, w.basis);
        assertTrue(q.status == Status.MASKED && s.status == Status.MASKED);
    }
}

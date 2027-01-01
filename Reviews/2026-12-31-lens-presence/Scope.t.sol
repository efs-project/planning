// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {TopicReadersBase} from "../readers/TopicReadersBase.sol";
import {EfsTopics} from "../../src/lib/EfsTopics.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {IIndexReads} from "../../src/interfaces/IIndexReads.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {LensReader} from "../../src/readers/LensReader.sol";
import {PositionTrial} from "./PositionTrial.sol";
import {MemoTrial} from "./MemoTrial.sol";
import {PlainTrial} from "./PlainTrial.sol";
import {OrderedTrial} from "./OrderedTrial.sol";
import {SparseTrial} from "./SparseTrial.sol";
import {Action, Coordinate, Native, Purpose} from "../../src/interfaces/Actions.sol";
import {ILedger} from "../../src/interfaces/ILedger.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {ILedgerViews} from "../../src/interfaces/ILedgerViews.sol";
import {Coverage, Qualified, Status} from "../../src/interfaces/Results.sol";
import {
    Cursor,
    Page,
    Selection,
    ILensReader,
    MineRow,
    TopicPageInfo
} from "../../src/interfaces/Readers.sol";

// One test account. Each simulated caller may tag a single distinct subject once.
contract TagDesk {
    address immutable ledger;
    bytes32 immutable place;
    bytes32 public immutable author;
    mapping(address => bytes32) public allowed;

    constructor(address l, bytes32 topic, address[] memory users, bytes32[] memory subjects) {
        ledger = l;
        place = topic;
        author = Keys.contractPrincipal(ILedgerHot(l).realmOrigin(), address(this));
        for (uint256 i; i < users.length; ++i) {
            allowed[users[i]] = subjects[i];
        }
    }

    function tag() external {
        bytes32 item = allowed[msg.sender];
        require(item != 0);
        delete allowed[msg.sender];
        Action[] memory actions = new Action[](1);
        actions[0] = EfsTopics.tag(place, item, 0, 0);
        Native memory n;
        (n.nonce,) = ILedgerHot(ledger).nonceOf(author);
        ILedger(ledger).execute(actions, new bytes[](1), n, "");
    }
}

contract ScopeTest is TopicReadersBase {
    LensReader original;
    SparseTrial trial;
    OrderedTrial ordered;
    PlainTrial plain;
    MemoTrial memo;
    PositionTrial positionTrial;
    bytes32 topic;
    uint8 constant MASK = 1;

    function setUp() public override {
        super.setUp();
        original = new LensReader(address(r.ledger), address(views), address(reads));
        memo = new MemoTrial(address(r.ledger), address(views), address(reads), address(lookup));
        plain = new PlainTrial(address(r.ledger), address(views), address(reads));
        ordered = new OrderedTrial(address(r.ledger), address(views), address(reads));
        trial = new SparseTrial(address(r.ledger), address(views), address(reads));
        positionTrial =
            new PositionTrial(address(r.ledger), address(views), address(reads), address(lookup));
        topic = _regPath("scope", 1)[0];
    }

    function checkCounts(bytes32 who, bytes32 purpose, bytes32 where, uint64 total, uint64 live)
        private
        view
    {
        (Qualified memory q, Coverage c, uint64 n, uint64 active) =
            lookup.entryCount(who, purpose, where, false, _unbound());
        require(q.status == Status.PRESENT && c == Coverage.COMPLETE);
        assertEq(n, total);
        assertEq(active, live);
    }

    function paired(bytes32[] memory people, Cursor memory cursor, uint32 limit, uint8 policy)
        private
        view
        returns (Page memory result)
    {
        result = original.list(people, Purpose.TAG, topic, cursor, limit, policy, _unbound());
        Page memory other =
            trial.list(people, Purpose.TAG, topic, cursor, limit, policy, _unbound());
        assertEq(abi.encode(result), abi.encode(other), "page, winner, coverage and continuation");
        other = positionTrial.list(people, Purpose.TAG, topic, cursor, limit, policy, _unbound());
        assertEq(abi.encode(result), abi.encode(other), "position trial");
        other = ordered.list(people, Purpose.TAG, topic, cursor, limit, policy, _unbound());
        assertEq(abi.encode(result), abi.encode(other), "ordered trial");
        other = plain.list(people, Purpose.TAG, topic, cursor, limit, policy, _unbound());
        assertEq(abi.encode(result), abi.encode(other), "plain trial");
        other = memo.list(people, Purpose.TAG, topic, cursor, limit, policy, _unbound());
        assertEq(abi.encode(result), abi.encode(other), "memo trial");
    }

    function test_OneHundredCallersAndOnePrincipal() public {
        address[] memory users = _authorsN("one", 100);
        bytes32[] memory subjects = _things(100);
        TagDesk desk = new TagDesk(address(r.ledger), topic, users, subjects);
        for (uint256 i; i < 100; ++i) {
            vm.prank(users[i], users[i]);
            desk.tag();
        }
        bytes32[] memory roster = new bytes32[](1);
        roster[0] = desk.author();
        checkCounts(roster[0], Purpose.TAG, topic, 100, 100);
        checkCounts(_pid(users[0]), Purpose.TAG, topic, 0, 0);
        Cursor memory fresh;
        Page memory page = paired(roster, fresh, 100, MASK);
        assertTrue(page.completeFromOrigin && page.rows.length == 100);
        for (uint256 i; i < 100; ++i) {
            assertEq(page.rows[i].selection.principalId, roster[0]);
            assertEq(page.rows[i].role, subjects[i]);
        }
        Page memory tooMany = paired(_lensOf(users), fresh, 100, MASK);
        assertTrue(tooMany.q.status == Status.LIMIT_EXCEEDED);
    }

    function test_EmptyVersusHiddenVersusReleased() public {
        bytes32[] memory people = _lens2(bob, alice);
        _tag(alice, topic, things[0]);
        checkCounts(_pid(bob), Purpose.TAG, topic, 0, 0);
        Cursor memory fresh;
        Page memory page = paired(people, fresh, 8, MASK);
        assertEq(page.rows.length, 1);
        assertEq(page.rows[0].selection.selectedIndex, 1);
        _deny(bob, topic, things[0]);
        checkCounts(_pid(bob), Purpose.TAG, topic, 1, 0);
        page = paired(people, fresh, 8, MASK);
        assertTrue(page.completeFromOrigin && page.rows.length == 0);
        assertEq(paired(people, fresh, 8, 2).rows.length, 1);
        assertEq(paired(_lens2(alice, bob), fresh, 8, MASK).rows.length, 1);
        _release(bob, topic, things[0]);
        checkCounts(_pid(bob), Purpose.TAG, topic, 1, 0);
        assertEq(paired(people, fresh, 8, MASK).rows.length, 1);
        _tag(bob, topic, things[0]);
        checkCounts(_pid(bob), Purpose.TAG, topic, 1, 1);
        assertEq(paired(people, fresh, 8, MASK).rows[0].selection.principalId, _pid(bob));
        _release(bob, topic, things[0]);
        checkCounts(_pid(bob), Purpose.TAG, topic, 1, 0);
        assertEq(paired(people, fresh, 8, MASK).rows[0].selection.principalId, _pid(alice));
    }

    function test_EmptyScopeChangesBetweenPages() public {
        _tag(alice, topic, things[0]);
        _tag(alice, topic, things[1]);
        bytes32[] memory people = _lens2(bob, alice);
        Cursor memory fresh;
        Page memory page = paired(people, fresh, 1, MASK);
        assertTrue(page.scanned == 1 && page.listingCoverage == Coverage.PARTIAL);
        Page memory end = paired(people, page.next, 1, MASK);
        assertTrue(end.scanStatus == 1 && end.rows.length == 1);
        assertTrue(paired(_lens2(alice, bob), page.next, 1, MASK).q.status == Status.INVALID);
        _deny(bob, topic, things[1]);
        assertTrue(paired(people, page.next, 1, MASK).q.status == Status.BASIS_STALE);
        assertEq(paired(people, fresh, 4, MASK).rows.length, 1);
    }

    function test_ChildScopeIsSeparate() public {
        bytes32 child = _child(topic, "bike", true);
        _tag(alice, child, things[0]);
        checkCounts(_pid(alice), Purpose.TAG, topic, 0, 0);
        checkCounts(_pid(alice), Purpose.TAG, child, 1, 1);
        bytes32[] memory people = _lens2(bob, alice);
        (TopicPageInfo memory info, MineRow[] memory rows) = _mine(people, topic, true, "", 0);
        _ok(info);
        assertEq(rows.length, 1);
        assertEq(rows[0].topic, child);
        _deny(bob, topic, things[0]);
        (info, rows) = _mine(people, topic, true, "", 0);
        _ok(info);
        assertEq(rows.length, 0);
    }

    function test_EmptyFolderCanStillChooseARevision() public {
        bytes32 home = _pid(alice);
        (Action[] memory acts, bytes[] memory bodies, bytes32 file, bytes32 root) =
            EfsFiles.createFile(ft, home, home, bytes32(uint256(77)), "map", "old", true);
        _execAs(alice, acts, bodies);
        bytes32 revision;
        (acts, bodies, revision) = EfsFiles.edit(ft, file, root, "new", 0);
        _execAs(bob, acts, bodies);
        checkCounts(_pid(bob), Purpose.FOLDER, home, 0, 0);
        bytes32[] memory people = _lens2(bob, alice);
        (Qualified memory q, Selection memory choice) =
            original.resolve(people, Coordinate(Purpose.FOLDER, home, keccak256("map")), _unbound());
        require(q.status == Status.PRESENT && choice.principalId == home && choice.target == file);
        (q, choice) = original.resolve(people, Coordinate(Purpose.HEAD, file, 0), _unbound());
        require(
            q.status == Status.PRESENT && choice.principalId == _pid(bob)
                && choice.target == revision
        );
        (q, choice) = original.resolve(_lens1(alice), Coordinate(Purpose.HEAD, file, 0), _unbound());
        require(q.status == Status.PRESENT && choice.target == root);
    }

    // Simulated incomplete scope coverage. The trial must ask for the full Lens.
    function test_IncompleteKeepsEveryCandidate() public {
        bytes32[] memory people = _lens2(bob, alice);
        _tag(alice, topic, things[0]);
        bytes32 pos = Keys.position(Purpose.TAG, topic, things[0]);
        vm.mockCall(
            address(r.g.index),
            abi.encodeWithSelector(IIndexReads.coverage.selector),
            abi.encode(Coverage.PARTIAL, uint64(1), uint64(1), uint8(0))
        );
        vm.expectCall(
            address(views),
            abi.encodeCall(ILedgerViews.headsAt, (address(r.ledger), people, pos)),
            6
        );
        Cursor memory fresh;
        Page memory part = paired(people, fresh, 1, MASK);
        assertTrue(
            part.q.status == Status.PRESENT && part.listingCoverage == Coverage.PARTIAL
                && !part.scopesComplete
        );
        vm.clearMockedCalls();
        vm.mockCall(
            address(r.g.index),
            abi.encodeWithSelector(IIndexReads.coverage.selector),
            abi.encode(Coverage.UNKNOWN, uint64(0), uint64(0), uint8(0))
        );
        Page memory gap = paired(people, fresh, 1, MASK);
        assertTrue(gap.q.status == Status.UNKNOWN && gap.rows.length == 0);
    }

    function test_ManyKeysPublishingAsThemselvesHaveNoCommonByline() public {
        address[] memory users = _authorsN("independent", 100);
        bytes32[] memory subjects = _things(100);
        for (uint256 i; i < users.length; ++i) {
            _tag(users[i], topic, subjects[i]);
        }
        checkCounts(_pid(users[0]), Purpose.TAG, topic, 1, 1);
        checkCounts(_pid(users[99]), Purpose.TAG, topic, 1, 1);
        Cursor memory fresh;
        assertTrue(paired(_lensOf(users), fresh, 100, MASK).q.status == Status.LIMIT_EXCEEDED);
    }

    function test_MixedPagesAndOrder() public {
        address[] memory authors = _authorsN("mixed", 8);
        bytes32[] memory people = _lensOf(authors);
        Cursor memory start;
        Page memory empty = paired(people, start, 4, MASK);
        assertTrue(empty.completeFromOrigin && empty.rows.length == 0 && empty.rawTotal == 0);
        for (uint256 i; i < 24; ++i) {
            address who = authors[1 + 2 * (i % 4)];
            bytes32 role = things[(i / 4 + i % 4) % 8];
            if (i % 5 == 0) _deny(who, topic, role);
            else _tag(who, topic, role);
            if (i % 3 == 2) _release(who, topic, role);
        }
        for (uint256 pass; pass < 4; ++pass) {
            uint8 policy = uint8(1 + pass % 2);
            if (pass == 2) {
                for (uint256 i; i < 4; ++i) {
                    (people[i], people[7 - i]) = (people[7 - i], people[i]);
                }
            }
            Page memory full = paired(people, start, 32, policy);
            assertTrue(full.completeFromOrigin && full.rows.length > 0 && full.rawTotal == 24);
            Cursor memory cursor;
            uint256 j;
            for (uint32 step = 1; step <= 24; ++step) {
                Page memory page = paired(people, cursor, step % 5 + 1, policy);
                require(page.q.status == Status.PRESENT && page.scanned > 0);
                for (uint256 i; i < page.rows.length; ++i) {
                    assertEq(abi.encode(page.rows[i]), abi.encode(full.rows[j++]));
                }
                if (page.scanStatus == SCAN_EXHAUSTED) break;
                cursor = page.next;
            }
            assertEq(j, full.rows.length);
        }
    }

    function test_ExactHeadBatchKeepsOriginalRank() public {
        address[] memory authors = _authorsN("rank", 64);
        bytes32[] memory people = _lensOf(authors);
        _tag(authors[63], topic, things[0]);
        bytes32 pos = Keys.position(Purpose.TAG, topic, things[0]);
        vm.expectCall(
            address(views),
            abi.encodeCall(ILedgerViews.headsAt, (address(r.ledger), people, pos)),
            1
        );
        vm.expectCall(
            address(views),
            abi.encodeCall(ILedgerViews.headsAt, (address(r.ledger), _lens1(authors[63]), pos)),
            5
        );
        Cursor memory fresh;
        Page memory page = paired(people, fresh, 1, MASK);
        assertEq(page.rows[0].selection.selectedIndex, 63);
    }

    // The whole frame of list(), with the fixture's cold-account reset.
    // Never count a refusal, a short page or a different answer as a saving.
    function sample(
        ILensReader reader,
        bytes32[] calldata people,
        uint32 entries,
        uint32 shown,
        Cursor calldata start
    ) external returns (bytes32) {
        _cool();
        vm.cool(address(reader));
        Page memory page =
            reader.list(people, Purpose.CHILD_MARK, topic, start, entries, MASK, _unbound());
        uint256 gas = vm.lastFrameGas().gasTotalUsed;
        assertTrue(
            page.q.status == Status.PRESENT && page.scopesComplete
                && page.scanStatus == SCAN_EXHAUSTED
        );
        assertEq(page.completeFromOrigin, start.basis.executionSet == 0);
        assertEq(page.rows.length, shown);
        assertEq(page.scanned, entries);
        emit log_named_uint(
            address(reader) == address(original)
                ? "original"
                : address(reader) == address(trial)
                    ? "trial"
                    : address(reader) == address(positionTrial)
                        ? "position"
                        : address(reader) == address(ordered)
                            ? "walk"
                            : address(reader) == address(plain) ? "exact" : "memo",
            gas
        );
        return keccak256(abi.encode(page));
    }

    function compare(uint256 size, uint256 participants, uint32 entries, uint32 retired) private {
        address[] memory authors = _authorsN("marks", size);
        bytes32[] memory people = _lensOf(authors);
        for (uint256 i; i < entries; ++i) {
            bytes32 child = _child(topic, bytes(string.concat("mark", vm.toString(i))), true);
            address author = authors[size - 1 - i % participants];
            _act(author, EfsTopics.mark(topic, child, 0, 0));
            if (i < retired) _act(author, EfsTopics.releaseMark(topic, child, 1));
        }
        measure(people, entries, entries - retired);
    }

    function test_DuplicateLensSlotAndContestedMask() public {
        address[] memory authors = _authorsN("contest", 9);
        for (uint256 i; i < authors.length; ++i) {
            _tag(authors[i], topic, things[i]);
        }
        _deny(authors[0], topic, things[8]);
        bytes32[] memory people = _lensOf(authors);
        people[4] = people[3];
        Cursor memory fresh;
        Page memory page = paired(people, fresh, 16, MASK);
        assertTrue(page.completeFromOrigin);
        assertEq(page.rows.length, 7);
        assertEq(paired(people, fresh, 16, 2).rows.length, 8);
        _release(authors[0], topic, things[8]);
        assertEq(paired(people, fresh, 16, MASK).rows.length, 8);
    }

    function test_PositionEvidenceUnavailable() public {
        address[] memory authors = _authorsN("fallback", 8);
        for (uint256 i; i < authors.length; ++i) {
            _tag(authors[i], topic, things[i]);
        }
        bytes32[] memory people = _lensOf(authors);
        bytes32 pos = Keys.position(Purpose.TAG, topic, things[0]);
        vm.mockCallRevert(
            address(lookup), abi.encodeWithSelector(lookup.authorCount.selector), hex""
        );
        vm.expectCall(
            address(views),
            abi.encodeCall(ILedgerViews.headsAt, (address(r.ledger), people, pos)),
            4
        );
        Cursor memory fresh;
        Page memory page = paired(people, fresh, 8, MASK);
        assertTrue(page.completeFromOrigin && page.rows.length == 8);
    }

    function test_PositionLookupIgnoresOnlyProvedSilence() public {
        address[] memory authors = _authorsN("only", 8);
        for (uint256 i; i < authors.length; ++i) {
            _tag(authors[i], topic, things[i]);
        }
        bytes32[] memory people = _lensOf(authors);
        bytes32 pos = Keys.position(Purpose.TAG, topic, things[7]);
        vm.expectCall(
            address(views),
            abi.encodeCall(ILedgerViews.headsAt, (address(r.ledger), _lens1(authors[7]), pos)),
            4
        );
        Cursor memory fresh;
        Page memory page = paired(people, fresh, 8, MASK);
        assertEq(page.rows[7].selection.selectedIndex, 7);
    }

    function measure(bytes32[] memory people, uint32 entries, uint32 shown) private {
        Cursor memory fresh;
        measureFrom(people, entries, shown, fresh);
    }

    function measureFrom(bytes32[] memory people, uint32 entries, uint32 shown, Cursor memory start)
        private
    {
        ILensReader[6] memory readers = [
            ILensReader(original),
            ILensReader(trial),
            ILensReader(positionTrial),
            ILensReader(ordered),
            ILensReader(plain),
            ILensReader(memo)
        ];
        // Rotate both directions. Two turns in each slot, fresh call frame and cooldown.
        for (uint256 i; i < 12; ++i) {
            uint256 first = i % 6;
            uint256 next = i < 6 ? 1 : 5;
            bytes32 a = this.sample(readers[first], people, entries, shown, start);
            for (uint256 j = 1; j < 6; ++j) {
                assertEq(
                    a, this.sample(readers[(first + j * next) % 6], people, entries, shown, start)
                );
            }
        }
    }

    function test_Marks_64_64_32_second() public {
        address[] memory authors = _authorsN("marks", 64);
        bytes32[] memory people = _lensOf(authors);
        for (uint256 i; i < authors.length; ++i) {
            bytes32 child = _child(topic, bytes(string.concat("mark", vm.toString(i))), true);
            _act(authors[63 - i], EfsTopics.mark(topic, child, 0, 0));
        }
        Cursor memory fresh;
        Page memory p =
            original.list(people, Purpose.CHILD_MARK, topic, fresh, 32, MASK, _unbound());
        assertTrue(p.scanned == 32 && p.rows.length == 32 && p.scanStatus != SCAN_EXHAUSTED);
        measureFrom(people, 32, 32, p.next);
    }

    function test_ResumeWithDifferentReadersAfterEarlierMask() public {
        address[] memory authors = _authorsN("handover", 8);
        bytes32[] memory people = _lensOf(authors);
        _deny(authors[0], topic, things[0]);
        for (uint256 i = 1; i < 8; ++i) {
            _tag(authors[i], topic, things[i]);
        }
        _tag(authors[7], topic, things[0]);
        Cursor memory fresh;
        for (uint8 policy = 1; policy <= 2; ++policy) {
            Page memory start =
                ordered.list(people, Purpose.TAG, topic, fresh, 1, policy, _unbound());
            assertTrue(
                start.scanned == 1 && start.rows.length == 0 && start.scanStatus != SCAN_EXHAUSTED
            );
            Page memory rest =
                positionTrial.list(people, Purpose.TAG, topic, start.next, 8, policy, _unbound());
            assertTrue(
                rest.scanned == 8 && rest.rows.length == 6 + policy
                    && rest.scanStatus == SCAN_EXHAUSTED
            );
            Page memory full = paired(people, fresh, 9, policy);
            assertEq(abi.encode(rest.rows), abi.encode(full.rows));
            assertEq(abi.encode(rest), abi.encode(paired(people, start.next, 8, policy)));
        }
        Page memory first = ordered.list(people, Purpose.TAG, topic, fresh, 1, MASK, _unbound());
        _release(authors[0], topic, things[0]);
        assertTrue(paired(people, first.next, 8, MASK).q.status == Status.BASIS_STALE);
        assertEq(paired(people, fresh, 9, MASK).rows.length, 8);
    }

    function test_Marks_64_64_32_sharedSecond() public {
        address[] memory authors = _authorsN("same", 64);
        bytes32 child = _child(topic, "shared", true);
        for (uint256 i; i < authors.length; ++i) {
            _act(authors[i], EfsTopics.mark(topic, child, 0, 0));
        }
        bytes32[] memory people = _lensOf(authors);
        Cursor memory fresh;
        Page memory p = ordered.list(people, Purpose.CHILD_MARK, topic, fresh, 32, MASK, _unbound());
        assertTrue(p.scanned == 32 && p.rows.length == 1 && p.scanStatus != SCAN_EXHAUSTED);
        measureFrom(people, 32, 0, p.next);
    }

    function repeatedPage(uint256 width) private {
        address[] memory authors = _authorsN("repeat", 64);
        bytes32[] memory children = new bytes32[](width);
        for (uint256 i; i < width; ++i) {
            children[i] = _child(topic, bytes(string.concat("repeat", vm.toString(i))), true);
        }
        for (uint256 i; i < authors.length; ++i) {
            _act(authors[i], EfsTopics.mark(topic, children[i % width], 0, 0));
        }
        bytes32[] memory people = _lensOf(authors);
        Cursor memory fresh;
        Page memory p = ordered.list(people, Purpose.CHILD_MARK, topic, fresh, 32, MASK, _unbound());
        assertTrue(p.scanned == 32 && p.rows.length == width && p.scanStatus != SCAN_EXHAUSTED);
        measureFrom(people, 32, 0, p.next);
    }

    function test_Marks_64_64_32_fourSecond() public {
        repeatedPage(4);
    }

    function test_Marks_64_64_32_fiveSecond() public {
        repeatedPage(5);
    }

    function test_TwoDecisionsWithOneBit() public {
        bytes32[] memory ids = _things(257);
        bytes32[256] memory seen;
        for (uint256 i; i < ids.length; ++i) {
            uint256 bit = uint256(Keys.position(Purpose.TAG, topic, ids[i])) & 255;
            if (seen[bit] == 0) {
                seen[bit] = ids[i];
                continue;
            }
            bytes32[] memory people = _lens2(bob, alice);
            _deny(bob, topic, seen[bit]);
            _tag(alice, topic, seen[bit]);
            _tag(alice, topic, ids[i]);
            Cursor memory fresh;
            Page memory page = paired(people, fresh, 3, MASK);
            assertTrue(
                page.completeFromOrigin && page.rows.length == 1 && page.rows[0].role == ids[i]
            );
            assertEq(paired(people, fresh, 3, 2).rows.length, 2);
            return;
        }
        revert("missing collision");
    }

    function test_DecisionOnPriorPageStillCounts() public {
        bytes32[] memory people = _lens2(bob, alice);
        _deny(bob, topic, things[0]);
        _tag(alice, topic, things[0]);
        Cursor memory fresh;
        Page memory start = paired(people, fresh, 1, MASK);
        assertTrue(
            start.rows.length == 0 && start.scanned == 1 && start.scanStatus != SCAN_EXHAUSTED
        );
        Page memory last = paired(people, start.next, 1, MASK);
        assertTrue(last.rows.length == 0 && last.scanned == 1 && last.scanStatus == SCAN_EXHAUSTED);
        start = paired(people, fresh, 1, 2);
        assertEq(paired(people, start.next, 1, 2).rows.length, 1);
    }

    function test_Marks_64_64_64_shared() public {
        address[] memory authors = _authorsN("same", 64);
        bytes32 child = _child(topic, "shared", true);
        for (uint256 i; i < authors.length; ++i) {
            _act(authors[i], EfsTopics.mark(topic, child, 0, 0));
        }
        measure(_lensOf(authors), 64, 1);
    }

    function test_Marks_01_01_64() public {
        compare(1, 1, 64, 0);
    }

    function test_Marks_08_01_64() public {
        compare(8, 1, 64, 0);
    }

    function test_Marks_64_01_64() public {
        compare(64, 1, 64, 0);
    }

    function test_Marks_64_08_64() public {
        compare(64, 8, 64, 0);
    }

    function test_Marks_64_64_64() public {
        compare(64, 64, 64, 0);
    }

    function test_Marks_64_64_64_63Released() public {
        compare(64, 64, 64, 63);
    }

    function test_Marks_64_01_01() public {
        compare(64, 1, 1, 0);
    }
}

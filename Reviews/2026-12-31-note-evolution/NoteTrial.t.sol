// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// Disposable comparison only. No change to the registry, ledger or index.
import {ReviewsTest} from "./Reviews.t.sol";
import {Action, ScopeKey} from "../../src/interfaces/Actions.sol";
import {E_REJECTED, E_TARGET_TYPE} from "../../src/interfaces/Errors.sol";
import {IAcceptor, AcceptContext, RefHeader} from "../../src/interfaces/IAcceptor.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {ITypeRegistry} from "../../src/interfaces/ITypeRegistry.sol";
import {FilesName} from "../../src/profiles/FilesNameRule.sol";
import {FilesTypes} from "../../src/profiles/FilesTypes.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {Factory} from "../harness/doubles/Factory.sol";

// One interpreter. None of the Note Types or their field names occur in this contract.
// Uses ledger access for earlier targets. The existing generic edge index cannot see these links.
contract MiniLaw is IAcceptor {
    function _word(bytes memory d, uint256 i) private pure returns (bytes32 v) {
        require(i + 32 <= d.length);
        assembly ("memory-safe") { v := mload(add(add(d, 32), i)) }
    }

    function _text(bytes calldata b, uint256 i, bool nonempty) private pure returns (uint256) {
        uint256 n = uint16(bytes2(b[i:i + 2]));
        i += 2;
        uint256 end = i + n;
        require((!nonempty || n > 0) && end <= b.length);
        while (i < end) {
            if (uint8(b[i]) < 128) {
                ++i;
            } else {
                (, uint256 width) = FilesName.scalar(b, i, end);
                require(width != 0);
                i += width;
            }
        }
        return i;
    }

    function _edges(
        AcceptContext memory ctx,
        bytes calldata b,
        uint256 i,
        bytes memory d,
        uint256 p,
        uint8 op
    ) private view returns (uint256, uint256) {
        uint256 n = uint8(d[p++]);
        require(n > 0);
        for (uint256 j; j < n; ++j) {
            bytes32 key = _word(d, p + j * 32);
            for (uint256 k; k < j; ++k) {
                require(_word(d, p + k * 32) != key);
            }
        }
        uint256 count;
        if (op == 4) {
            count = uint8(b[i++]);
            require(count <= 1);
        } else {
            count = uint16(bytes2(b[i:i + 2]));
            i += 2;
        }
        require(i + count * 32 <= b.length);
        for (uint256 j; j < count; ++j) {
            (bytes32 actual, uint64 first,,,) =
                ILedgerHot(ctx.ledger).recordHeader(bytes32(b[i:i + 32]));
            require(first != 0 && first < ctx.admission);
            bool matchFound;
            for (uint256 k; k < n; ++k) {
                bytes32 target = _word(d, p + 32 * k);
                if (actual == (target == 0 ? ctx.typeId : target)) matchFound = true;
            }
            require(matchFound);
            i += 32;
        }
        return (i, p + 32 * n);
    }

    function accept(
        AcceptContext calldata ctx,
        bytes calldata b,
        bytes32[] calldata refs,
        RefHeader[] calldata
    ) external view returns (bytes4) {
        require(ctx.ledger == msg.sender && refs.length == 0);
        bytes memory d = ITypeRegistry(ctx.registry).descriptorBytes(ctx.typeId);
        uint256 p = 134 + uint256(uint8(d[13]));
        require(d[3] == 0);
        _check(ctx, b, d, p);
        return IAcceptor.accept.selector;
    }

    function _check(AcceptContext memory ctx, bytes calldata b, bytes memory d, uint256 p)
        internal
        view
    {
        require(d[p++] == 0x4e && d[p++] == 0x01 && p < d.length);
        uint256 i;
        uint256 slot;
        while (p < d.length) {
            uint256 next = uint8(d[p++]);
            require(next > slot);
            slot = next;
            uint256 m = uint8(d[p++]);
            require(m != 0);
            for (uint256 j; j < m; ++j) {
                uint8 c = uint8(d[p++]);
                require(c >= 32 && c <= 126);
            }
            uint8 op = uint8(d[p++]);
            if (op == 1) {
                i = _text(b, i, true);
            } else if (op == 2) {
                uint8 present = uint8(b[i++]);
                require(present <= 1);
                if (present == 1) i = _text(b, i, false);
            } else if (op == 3) {
                require(uint8(b[i++]) <= uint8(d[p++]));
            } else if (op == 4 || op == 5) {
                (i, p) = _edges(ctx, b, i, d, p, op);
            } else {
                revert();
            }
        }
        require(i == b.length);
    }
}

contract NoteTrial is ReviewsTest {
    address interpreter;
    bytes32 tagType;
    bytes32 n1;
    bytes32 n2;
    bytes32 fork;
    bytes32 n3;
    bytes32 merged;
    bytes32 changed;
    bytes32 immutable unique = Keys.familyId("unique-by-type");

    function _field(uint8 slot, string memory meaning, bytes memory op)
        internal
        pure
        returns (bytes memory)
    {
        return abi.encodePacked(slot, uint8(bytes(meaning).length), meaning, op);
    }

    function _def(string memory nick, bytes memory law) internal returns (bytes32 t) {
        FilesTypes.Spec memory s;
        s.name = "same display label";
        s.dependencyClass = 2;
        s.refHeaderWords = 1;
        s.description = bytes.concat(hex"4e01", law);
        bytes memory d = FilesTypes.encode(
            declarationKey, interpreter.codehash, keccak256(type(MiniLaw).creationCode), s
        );
        // A distinct experimental namespace, unrelated to Files.
        bytes32 ns = keccak256("throwaway/reader/notes");
        assembly ("memory-safe") { mstore(add(d, 66), ns) }
        t = FilesTypes.typeIdOf(d);
        bytes memory sig = _declare(r.registry, t);
        r.store.put(d, sig);
        vm.prank(address(0xCAFE));
        (bytes32 installed,) = r.registry.registerDescribed(d, sig, interpreter, "");
        assertEq(t, installed);
        assertEq(r.registry.descriptorBytes(t), d);
        emit log_string(string.concat("D ", vm.toString(d)));
        emit log_string(string.concat("T ", nick, " ", vm.toString(t)));
    }

    function _installLaws() internal {
        interpreter = Factory.deploy(type(MiniLaw).creationCode);
        tagType = _def("Tag", _field(1, "tag name", hex"01"));
        bytes memory text = _field(1, "note text", hex"01");
        bytes memory cls = _field(2, "class label", hex"02");
        n1 = _def("One", text);
        n2 = _def("Two", bytes.concat(text, cls));
        fork = _def("Branch", bytes.concat(text, _field(2, "delay seconds", hex"033c")));
        changed = _def("Other", bytes.concat(text, _field(2, "delay minutes", hex"033c")));
        bytes memory tags = _field(4, "ordered tags", abi.encodePacked(hex"0501", tagType));
        n3 = _def(
            "Three",
            bytes.concat(
                text,
                cls,
                _field(3, "previous edition", abi.encodePacked(hex"0403", n1, n2, bytes32(0))),
                tags
            )
        );
        merged = _def(
            "Merge",
            bytes.concat(
                text,
                cls,
                _field(
                    3, "previous edition", abi.encodePacked(hex"0404", n3, fork, n2, bytes32(0))
                ),
                tags,
                _field(5, "delay seconds", hex"033c")
            )
        );
    }

    function _txt(string memory s) internal pure returns (bytes memory) {
        return abi.encodePacked(uint16(bytes(s).length), s);
    }

    function _write(address who, bytes32 t, bytes memory b) internal returns (bytes32 id) {
        Action[] memory a = new Action[](1);
        bytes[] memory bodies = new bytes[](1);
        a[0] = EfsNative.publishAction(t, b);
        bodies[0] = b;
        _execAs(who, a, bodies);
        id = EfsFiles.recordId(t, b);
    }

    function _reject(bytes32 t, bytes memory b) internal {
        Action[] memory a = new Action[](1);
        bytes[] memory bodies = new bytes[](1);
        a[0] = EfsNative.publishAction(t, b);
        bodies[0] = b;
        _refusedWith(bob, a, bodies, abi.encodeWithSelector(E_REJECTED.selector, uint8(0), t));
    }

    function _show(bytes32 t, bytes memory b, bytes32 id) internal {
        (bytes32 got, uint64 first,,,) = r.hot.recordHeader(id);
        assertEq(t, got);
        assertGt(first, 0);
        emit log_string(string.concat(
                "R ", vm.toString(uint256(first)), " ", vm.toString(t), " ", vm.toString(b)
            ));
        emit log_string(string.concat("I ", vm.toString(id)));
    }

    function _sample(address who, bytes32 t, bytes memory b) internal returns (bytes32 id) {
        id = _write(who, t, b);
        _show(t, b, id);
    }

    function _bundle(bytes memory tb, bytes memory note, bool flip)
        internal
        pure
        returns (Action[] memory a, bytes[] memory data)
    {
        a = new Action[](2);
        data = new bytes[](2);
        data[flip ? 1 : 0] = tb;
        data[flip ? 0 : 1] = note;
    }

    function test_note_export() public {
        _installLaws();
        bytes memory title = _txt(unicode"Chicago 🐈");
        bytes32 id1 = _sample(alice, n1, title);
        bytes memory missing = bytes.concat(title, hex"00");
        bytes32 id2 = _sample(alice, n2, missing);
        _sample(bob, fork, missing);
        _sample(bob, changed, missing);
        _sample(bob, n2, bytes.concat(title, hex"010000"));
        assertEq(_write(bob, n2, missing), id2);
        assertEq(_entries(unique, n2, 0).length, 2);
        (,,, uint64 copies,) = r.hot.recordHeader(id2);
        assertEq(copies, 2);
        bytes32 from1 = _sample(alice, n3, abi.encodePacked(_txt("B"), hex"0001", id1, hex"0000"));
        bytes memory tag = _txt("lake");
        bytes32 key = EfsFiles.recordId(tagType, tag);
        bytes memory many =
            abi.encodePacked(_txt("C"), hex"01", _txt("field"), hex"01", id2, hex"0009");
        for (uint256 j; j < 9; ++j) {
            many = bytes.concat(many, key);
        }
        (Action[] memory a, bytes[] memory data) = _bundle(tag, many, false);
        a[0] = EfsNative.publishAction(tagType, tag);
        a[1] = EfsNative.publishAction(n3, many);
        _execAs(bob, a, data);
        _show(tagType, tag, key);
        _show(n3, many, EfsFiles.recordId(n3, many));
        _sample(bob, n3, abi.encodePacked(_txt("D"), hex"0001", from1, hex"0000"));
        _sample(bob, merged, abi.encodePacked(_txt("E"), hex"0001", from1, hex"0001", key, hex"3c"));
        assertEq(_entries(unique, n3, 0).length, 3);
    }

    function test_note_bad_values() public {
        _installLaws();
        _reject(n1, hex"0002c080");
        _reject(n1, hex"0003eda080");
        _reject(n1, hex"0000");
        _reject(n1, hex"00014100");
        _reject(n2, hex"00014102");
        _reject(n2, hex"00014101000241");
        _reject(fork, hex"0001413d");
        _reject(n3, hex"0001410000");
        _reject(n3, hex"00014100000001");
        _reject(n3, abi.encodePacked(_txt("x"), hex"0001", bytes32(uint256(4)), hex"0000"));
    }

    function test_note_raw_wrong_target_and_order() public {
        _installLaws();
        bytes32 other = _write(alice, fork, hex"00014100");
        _reject(n3, abi.encodePacked(_txt("x"), hex"0001", other, hex"0000"));
        bytes memory tag = _txt("new");
        bytes32 key = EfsFiles.recordId(tagType, tag);
        for (uint256 k; k < 2; ++k) {
            bool reverse = k == 0;
            bytes memory bad = abi.encodePacked(_txt("x"), hex"00000001", reverse ? key : other);
            (Action[] memory a, bytes[] memory data) = _bundle(tag, bad, reverse);
            a[reverse ? 1 : 0] = EfsNative.publishAction(tagType, tag);
            a[reverse ? 0 : 1] = EfsNative.publishAction(n3, bad);
            _refusedWith(
                bob,
                a,
                data,
                abi.encodeWithSelector(E_REJECTED.selector, reverse ? uint8(0) : uint8(1), n3)
            );
            (, uint64 stale,,,) = r.hot.recordHeader(key);
            assertEq(stale, 0);
            assertEq(_entries(unique, tagType, 0).length, 0);
        }
    }

    // The family membership details here use one exact small Type holding root / member as text.
    // A production claim would carry typed identifiers and a pinned family anchor.
    function test_note_scope_and_misfiled_details() public {
        _installLaws();
        bytes32 purpose = keccak256("trial/membership");
        bytes32 t = _def("Membership", _field(1, "root and member", hex"01"));
        bytes memory expected = _txt(string.concat(vm.toString(n1), "/", vm.toString(n2)));
        bytes32 detail = _write(alice, t, expected);
        _execAs(alice, _one(EfsFiles.bind(purpose, n1, n2, detail, 0)), new bytes[](1));
        _execAs(bob, _one(EfsFiles.bind(purpose, n1, n3, detail, 0)), new bytes[](1));
        ScopeKey a = ScopeKey.wrap(Keys.scope(_pid(alice), purpose, n1));
        ScopeKey b = ScopeKey.wrap(Keys.scope(_pid(bob), purpose, n1));
        uint64 entry = r.g.bitmap.scopeEntry(a, 0);
        require(entry != 0 && r.g.bitmap.scopeEntry(b, 0) != entry);
        bytes32 ak = Keys.binding(_pid(alice), Keys.position(purpose, n1, n2));
        bytes32 bk = Keys.binding(_pid(bob), Keys.position(purpose, n1, n3));
        (,, uint64 initial,,, uint64 ordinal, bytes32 valid,) = r.hot.head(ak);
        assertEq(ordinal, entry);
        (,,,,, uint64 otherOrdinal, bytes32 wrong,) = r.hot.head(bk);
        assertEq(otherOrdinal, r.g.bitmap.scopeEntry(b, 0));
        assertEq(valid, detail);
        assertEq(wrong, detail);
        assertTrue(
            wrong
                != EfsFiles.recordId(t, _txt(string.concat(vm.toString(n1), "/", vm.toString(n3))))
        );
        // COMPLETE zero on an inapplicable recipe, although the scoped entry actually exists.
        assertEq(_authors(purpose, n1, n2).length, 0);
        _execAs(alice, _one(EfsFiles.unbind(purpose, n1, n2, 1)), new bytes[](1));
        (uint8 state,,,,,,,) = r.hot.head(ak);
        assertEq(state, 2);
        _execAs(alice, _one(EfsFiles.release(purpose, n1, n2, 2)), new bytes[](1));
        (state,,,,,,,) = r.hot.head(ak);
        assertEq(state, 3);
        _execAs(alice, _one(EfsFiles.bind(purpose, n1, n2, detail, 3)), new bytes[](1));
        (uint8 bound, uint64 rev, uint64 restored,,, uint64 same, bytes32 current,) = r.hot.head(ak);
        assertEq(bound, 1);
        assertEq(rev, 4);
        assertGt(restored, initial);
        assertEq(same, entry);
        assertEq(current, detail);
    }

    function test_note_fresh_downgrade_and_pinned_role() public {
        _installLaws();
        bytes32 open = keccak256("trial/open");
        bytes32 exact = keccak256("trial/pinned");
        bytes32 root = _write(alice, n2, bytes.concat(_txt("a"), hex"01000158"));
        bytes32 tagged =
            _write(alice, n3, abi.encodePacked(_txt("b"), hex"0100015801", root, hex"0000"));
        bytes32 old = _write(bob, n1, _txt("c"));
        _execAs(alice, _one(EfsFiles.bind(open, root, 0, tagged, 0)), new bytes[](1));
        _execAs(alice, _one(EfsFiles.bind(open, root, 0, old, 1)), new bytes[](1));
        (, uint64 rev,,,,, bytes32 raw,) =
            r.hot.head(Keys.binding(_pid(alice), Keys.position(open, root, 0)));
        assertEq(raw, old);
        assertEq(rev, 2);
        uint16 row = r.registry.declareRoleExpectation(exact, 0, n2);
        _execAs(alice, _one(EfsFiles.bind(exact, root, 0, root, 0)), new bytes[](1));
        _execAs(bob, _one(EfsNative.reuseAction(n3, tagged)), new bytes[](1));
        _refusedWith(
            alice,
            _one(EfsFiles.bind(exact, root, 0, tagged, 1)),
            new bytes[](1),
            abi.encodeWithSelector(E_TARGET_TYPE.selector, uint8(0), n2, n3, row)
        );
        (, rev,,,,, raw,) = r.hot.head(Keys.binding(_pid(alice), Keys.position(exact, root, 0)));
        assertEq(raw, root);
        assertEq(rev, 1);
    }
}

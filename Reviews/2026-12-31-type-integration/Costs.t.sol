// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {Choice} from "./Choice.sol";
import {Reviews} from "../../examples/Reviews.sol";
import {Rebuild} from "./Rebuild.sol";
import {IGeneration1} from "../harness/IndexDeploy.sol";
import {E_REJECTED} from "../../src/interfaces/Errors.sol";
import {Vm} from "forge-std/Vm.sol";
import {MiniLaw} from "./NoteTrial.t.sol";
import {Action, Native, TypeId, FamilyId} from "../../src/interfaces/Actions.sol";
import {Coverage} from "../../src/interfaces/Results.sol";
import {IAcceptor, AcceptContext, RefHeader} from "../../src/interfaces/IAcceptor.sol";
import {ILedgerCommitments} from "../../src/interfaces/ILedgerCommitments.sol";
import {FilesName} from "../../src/profiles/FilesNameRule.sol";
import {FilesTypes} from "../../src/profiles/FilesTypes.sol";
import {EfsNative} from "../../src/lib/EfsNative.sol";
import {EfsFiles} from "../../src/lib/EfsFiles.sol";
import {Keys} from "../../src/lib/Keys.sol";
import {Factory} from "../harness/doubles/Factory.sol";

contract PlainText is IAcceptor {
    function accept(
        AcceptContext calldata ctx,
        bytes calldata b,
        bytes32[] calldata refs,
        RefHeader[] calldata
    ) external view returns (bytes4) {
        require(ctx.ledger == msg.sender && refs.length == 0);
        require(b.length > 2 && uint16(bytes2(b[:2])) == b.length - 2);
        for (uint256 i = 2; i < b.length;) {
            if (uint8(b[i]) < 128) {
                ++i;
            } else {
                (, uint256 w) = FilesName.scalar(b, i, b.length);
                require(w != 0);
                i += w;
            }
        }
        return IAcceptor.accept.selector;
    }
}

contract EightWords is IAcceptor {
    function accept(
        AcceptContext calldata,
        bytes calldata b,
        bytes32[] calldata,
        RefHeader[] calldata
    ) external pure returns (bytes4) {
        require(b.length == 256);
        return IAcceptor.accept.selector;
    }
}

// Produces disposable genesis, calls and checked state probes. Never points at a network.
contract Costs is Rebuild {
    address trial;
    bool series;
    address constant sender = 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266;
    bytes32 plain;
    bytes32[3] indexedTypes;
    bytes32[9] labels;
    bytes32 seed;
    string constant dest = "scratch/cases.txt";

    function _descriptor(address impl, bytes memory creation, uint8 refs, bytes memory meaning)
        private
        view
        returns (bytes memory d)
    {
        FilesTypes.Spec memory s;
        s.name = "same display label";
        s.description = meaning;
        s.refHeaderWords = 1;
        s.dependencyClass = impl == interpreter ? 2 : 1;
        s.fieldCount = refs;
        for (uint256 i; i < refs; ++i) {
            s.fields = bytes.concat(
                s.fields, FilesTypes.refField(keccak256(abi.encode(i)), keccak256("tag"), tagType)
            );
        }
        d = FilesTypes.encode(declarationKey, impl.codehash, keccak256(creation), s);
        bytes32 ns = keccak256("throwaway/reader/notes");
        assembly ("memory-safe") { mstore(add(d, 66), ns) }
    }

    function _installed(address impl, bytes memory d) private returns (bytes32 t) {
        bytes memory sig = _declare(r.registry, FilesTypes.typeIdOf(d));
        r.store.put(d, sig);
        (t,) = r.registry.registerDescribed(d, sig, impl, "");
    }

    function _send(string memory name, address to, bytes memory data, bool expectOK) private {
        vm.writeLine(
            dest,
            string.concat(
                "TX ", name, " ", vm.toString(to), " ", vm.toString(data), " ", expectOK ? "1" : "0"
            )
        );
        vm.prank(sender, sender);
        (bool ok, bytes memory err) = to.call(data);
        Vm.Gas memory frame = vm.lastFrameGas();
        vm.writeLine(
            dest,
            string.concat(
                "FRAME ",
                name,
                " ",
                vm.toString(frame.gasTotalUsed),
                " ",
                vm.toString(frame.gasStateUsed)
            )
        );
        if (!ok && expectOK) {
            assembly ("memory-safe") { revert(add(err, 32), mload(err)) }
        }
        require(ok == expectOK);
        if (!ok && to == address(guarded)) {
            require(bytes4(err) == Choice.WrongSubject.selector);
        } else if (!ok) {
            require(
                keccak256(err)
                    == keccak256(
                        abi.encodeWithSelector(
                            E_REJECTED.selector,
                            uint8(0),
                            keccak256(bytes(name)) == keccak256("badText") ? n1 : n3
                        )
                    )
            );
        }
        if (!ok) vm.writeLine(dest, string.concat("ERR ", name, " ", vm.toString(err)));
    }

    function _probe(string memory name, address to, bytes memory data) private {
        (bool ok, bytes memory got) = to.staticcall(data);
        require(ok);
        vm.writeLine(
            dest,
            string.concat(
                "OBS ", name, " ", vm.toString(to), " ", vm.toString(data), " ", vm.toString(got)
            )
        );
    }

    function _slot(string memory name, bytes32 family, bytes32 t, uint8 slot, bytes32 target)
        private
        returns (uint64[] memory rows)
    {
        (Coverage c, uint64[] memory e,) =
            r.g.index.postingSliceOf(FamilyId.wrap(family), TypeId.wrap(t), slot, target, 0, 32);
        require(c == Coverage.COMPLETE);
        _probe(
            name,
            address(r.g.index),
            abi.encodeCall(
                r.g.index.postingSliceOf,
                (FamilyId.wrap(family), TypeId.wrap(t), slot, target, 0, 32)
            )
        );
        return e;
    }

    function _measure(
        string memory name,
        bytes32 t,
        bytes memory body,
        uint8 n,
        uint8 links,
        bool reuse,
        bool good
    ) private {
        uint256 snap = vm.snapshotState();
        Action[] memory a = new Action[](n);
        bytes[] memory b = new bytes[](n);
        for (uint256 i; i < n; ++i) {
            b[i] = bytes.concat(body);
            if (i > 0) b[i][b[i].length - 1] = bytes1(uint8(65 + i));
            a[i] = EfsNative.publishAction(t, b[i]);
        }
        if (reuse) {
            a[0] = EfsNative.reuseAction(t, seed);
            b[0] = "";
        }
        Native memory c;
        bytes32 principal = Keys.principal(sender);
        (c.nonce,) = r.hot.nonceOf(principal);
        c.expectedExecutionSet = r.hot.executionSet();
        ILedgerCommitments gate_ = ILedgerCommitments(r.hot.ingress());
        c.expectedAcceptanceProfile = gate_.acceptanceProfileOf(address(r.ledger), a);
        (uint32 floor, uint32 reserve, uint32 slots, uint32 rewrites) =
            gate_.indexFloor(address(r.ledger), a);
        vm.writeLine(
            dest,
            string.concat(
                "BUD ",
                name,
                " ",
                vm.toString(floor),
                " ",
                vm.toString(reserve),
                " ",
                vm.toString(slots),
                " ",
                vm.toString(rewrites)
            )
        );
        uint256 beforeCount = _entries(unique, t, 0).length;
        uint256 issued = _entries(F_BY_TYPE, t, 0).length;
        (uint64 prior,,,) = r.hot.counts();
        _send(name, address(r.ledger), abi.encodeCall(r.ledger.execute, (a, b, c, bytes(""))), good);
        _probe(name, address(r.hot), abi.encodeCall(r.hot.nonceOf, (principal)));
        (uint64 afterNonce,) = r.hot.nonceOf(principal);
        require(afterNonce == c.nonce + (good ? 1 : 0));
        uint64[] memory u = _slot(name, unique, t, 0, 0);
        require(u.length == beforeCount + (good && !reuse ? n : 0));
        uint64[] memory all = _slot(name, F_BY_TYPE, t, 0, 0);
        require(all.length == issued + (good ? n : 0));
        if (good) {
            for (uint256 i; i < n; ++i) {
                require(all[issued + i] == prior + i + 1);
            }
        }
        if (reuse) {
            (Coverage cv, uint64 count,, uint64[] memory ord) = r.g.index.occurrencesOf(seed);
            require(
                cv == Coverage.COMPLETE && count == 2 && ord.length == 2 && ord[0] == u[0]
                    && ord[1] == prior + 1
            );
            _probe(name, address(r.g.index), abi.encodeCall(r.g.index.occurrencesOf, (seed)));
        }
        for (uint256 i; i < n; ++i) {
            bytes32 id = reuse ? seed : EfsFiles.recordId(t, b[i]);
            _probe(name, address(r.hot), abi.encodeCall(r.hot.recordHeader, (id)));
            (bytes32 actual, uint64 first, uint32 size, uint64 occ,) = r.hot.recordHeader(id);
            if (!good) {
                require(first == 0);
                continue;
            }
            require(actual == t && first != 0 && occ == (reuse ? 2 : 1));
            if (!reuse) {
                require(size == b[i].length && u[beforeCount + i] == first);
                for (uint256 j; j * 32 < size; ++j) {
                    bytes32 expected;
                    for (uint256 k; k < 32 && j * 32 + k < size; ++k) {
                        expected |= bytes32(b[i][j * 32 + k]) >> (k * 8);
                    }
                    require(r.hot.bodyWord(id, j) == expected);
                    _probe(name, address(r.hot), abi.encodeCall(r.hot.bodyWord, (id, j)));
                }
            }
            for (uint8 j; j < links; ++j) {
                bytes32 key;
                assembly ("memory-safe") { key := mload(add(add(body, 32), mul(j, 32))) }
                uint64[] memory rows = _slot(name, F_REFERENCE, t, j, key);
                require(rows.length == 1 && rows[0] == first);
            }
        }
        if (t == n3) {
            require(
                _slot(name, F_REFERENCE, t, 0, seed).length == 0
                    && _slot(name, F_REFERENCE, t, 1, labels[0]).length == 0
            );
        }
        if (series) {
            require(vm.deleteStateSnapshot(snap));
            return;
        }
        if (
            good
                && (t == indexedTypes[0]
                    || t == indexedTypes[1]
                    || t == indexedTypes[2]
                    || t == n3
                    || (t == n1 && !reuse && n == 1 && body.length == 66))
        ) {
            _catchup(name, t, body, links, prior);
        }
        require(vm.revertToStateAndDelete(snap));
    }

    function _catchup(string memory orig, bytes32 t, bytes memory body, uint8 links, uint64 high)
        private
    {
        string memory name = string.concat("replay-", orig);
        IGeneration1 ix = IGeneration1(trial);
        (uint64 pre,,) = ix.progress();
        require(pre == high);
        _send(name, trial, abi.encodeCall(ix.buildUnits, (uint32(1))), true);
        _probe(name, trial, abi.encodeCall(ix.progress, ()));
        (uint64 post,, bool gap) = ix.progress();
        require(post == high + 1 && !gap);
        bytes memory uniquePost = abi.encodeCall(
            ix.postingSliceOf, (FamilyId.wrap(unique), TypeId.wrap(t), 0, bytes32(0), 0, 32)
        );
        _samePost(name, uniquePost);
        for (uint8 j; j < (links == 0 ? 1 : links); ++j) {
            bytes32 key;
            assembly ("memory-safe") { key := mload(add(add(body, 32), mul(j, 32))) }
            if (t == n3) key = seed;
            uint64[] memory actual = _replayPosting(trial, t, j, key);
            require(links == 0 ? actual.length == 0 : (actual.length == 1 && actual[0] == high + 1));
            _samePost(
                name,
                abi.encodeCall(
                    ix.postingSliceOf, (FamilyId.wrap(F_REFERENCE), TypeId.wrap(t), j, key, 0, 32)
                )
            );
        }
    }

    function _samePost(string memory name, bytes memory data) private {
        (bool ok, bytes memory x) = trial.staticcall(data);
        (bool live, bytes memory y) = address(r.g.index).staticcall(data);
        require(ok && live && keccak256(x) == keccak256(y));
        _probe(name, trial, data);
        _probe(name, address(r.g.index), data);
    }

    function _setupPrice() private {
        bytes memory d = _descriptor(
            interpreter,
            type(MiniLaw).creationCode,
            0,
            bytes.concat(hex"4e01", _field(1, "body text", hex"01"))
        );
        bytes32 t = FilesTypes.typeIdOf(d);
        bytes memory sig = _declare(r.registry, t);
        address blob = r.store.predict(d, sig);
        _send("retain", address(r.store), abi.encodeCall(r.store.put, (d, sig)), true);
        require(blob.code.length == d.length + sig.length + 1);
        vm.writeLine(
            dest, string.concat("CODE retain ", vm.toString(blob), " ", vm.toString(blob.code))
        );
        _send(
            "register",
            address(r.registry),
            abi.encodeCall(r.registry.registerDescribed, (d, sig, interpreter, bytes(""))),
            true
        );
        _probe("register", address(r.registry), abi.encodeCall(r.registry.descriptorBytes, (t)));
        require(keccak256(r.registry.descriptorBytes(t)) == keccak256(d));
    }

    function _textOf(uint256 n) private pure returns (bytes memory) {
        bytes memory body = new bytes(n);
        for (uint256 i; i < n; ++i) {
            body[i] = 0x61;
        }
        return _txt(string(body));
    }

    Choice loose;
    Choice guarded;
    bytes32 start;
    bytes32 correct;
    bytes32 mismatch;

    function _choices() private {
        loose = new Choice(r.ledger, reviewType, sender, false);
        guarded = new Choice(r.ledger, reviewType, sender, true);
        start = _write(alice, reviewType, Reviews.body(chess, 4));
        correct = _write(alice, reviewType, Reviews.body(chess, 5));
        mismatch = _write(bob, reviewType, Reviews.body(go, 5));
        vm.startPrank(sender, sender);
        loose.choose(chess, start, 0);
        guarded.choose(chess, start, 0);
        vm.stopPrank();
    }

    function _pick(string memory name, Choice app, bytes32 id, bool ok) private {
        uint256 snap = vm.snapshotState();
        bytes32 position = Keys.binding(
            Keys.contractPrincipal(r.hot.realmOrigin(), address(app)),
            Keys.position(Reviews.CURRENT, chess, Reviews.ROLE)
        );
        (uint8 old, uint64 rev, uint64 beforeAt,,,, bytes32 beforeTarget,) = r.hot.head(position);
        (uint8 keyState,,,,,,,) = r.hot
            .head(
                Keys.binding(
                    Keys.principal(address(app)),
                    Keys.position(Reviews.CURRENT, chess, Reviews.ROLE)
                )
            );
        require(keyState == 0);
        require(old == 1 && rev == 1 && beforeTarget == start);
        _send(name, address(app), abi.encodeCall(app.choose, (chess, id, 1)), ok);
        _probe(name, address(r.hot), abi.encodeCall(r.hot.head, (position)));
        (uint8 state, uint64 afterRev, uint64 afterAt,,,, bytes32 afterTarget,) =
            r.hot.head(position);
        require(state == 1 && afterRev == (ok ? 2 : 1) && afterTarget == (ok ? id : start));
        require(ok ? afterAt > beforeAt : afterAt == beforeAt);
        require(vm.revertToStateAndDelete(snap));
    }

    function setUp() public override {}

    function test_cost_export() public {
        super.setUp();
        _installLaws();
        address f = Factory.deploy(type(PlainText).creationCode);
        plain = _installed(
            f,
            _descriptor(
                f,
                type(PlainText).creationCode,
                0,
                bytes.concat(hex"4e01", _field(1, "note text", hex"01"))
            )
        );
        address e = Factory.deploy(type(EightWords).creationCode);
        for (uint256 i; i < 3; ++i) {
            indexedTypes[i] = _installed(
                e,
                _descriptor(e, type(EightWords).creationCode, i == 2 ? 8 : uint8(i), "eight words")
            );
        }
        bytes memory orig = _textOf(64);
        orig[65] = 0x7a;
        seed = _write(alice, n1, orig);
        _write(alice, plain, orig);
        bytes memory same;
        bytes memory distinct;
        for (uint256 i; i < 9; ++i) {
            labels[i] = _write(alice, tagType, _txt(vm.toString(i)));
            if (i < 8) {
                same = abi.encodePacked(same, labels[0]);
                distinct = abi.encodePacked(distinct, labels[i]);
            }
        }
        _choices();
        trial = _replay();
        vm.deal(sender, 1e24);
        vm.writeFile(dest, "");
        vm.writeLine(
            dest,
            string.concat(
                "META ",
                vm.toString(block.chainid),
                " ",
                vm.toString(sender),
                " ",
                vm.toString(interpreter),
                " ",
                vm.toString(f),
                " ",
                vm.toString(e)
            )
        );
        vm.dumpState("scratch/state.json");
        _measure("fixed64", plain, _textOf(64), 1, 0, false, true);
        _measure("law64", n1, _textOf(64), 1, 0, false, true);
        _measure("fixed512", plain, _textOf(512), 1, 0, false, true);
        _measure("law512", n1, _textOf(512), 1, 0, false, true);
        _measure("batch4", n1, _textOf(64), 4, 0, false, true);
        _measure("reuse", n1, "", 1, 0, true, true);
        _measure("opaque", indexedTypes[0], same, 1, 0, false, true);
        _measure("one", indexedTypes[1], same, 1, 1, false, true);
        _measure("eight", indexedTypes[2], same, 1, 8, false, true);
        _measure("distinct", indexedTypes[2], distinct, 1, 8, false, true);
        bytes memory prefix = abi.encodePacked(_textOf(64), hex"0001", seed, hex"0009");
        _measure("parent9", n3, abi.encodePacked(prefix, same, labels[0]), 1, 0, false, true);
        _measure(
            "parent9diff", n3, abi.encodePacked(prefix, distinct, labels[8]), 1, 0, false, true
        );
        _measure("badLast", n3, abi.encodePacked(prefix, same, seed), 1, 0, false, false);
        _measure("badText", n1, hex"0002c080", 1, 0, false, false);
        uint256 stamp = vm.snapshotState();
        series = true;
        for (uint256 i; i < 4; ++i) {
            bytes memory onePage = _textOf(64);
            if (i > 0) onePage[65] = bytes1(uint8(65 + i));
            _measure(string.concat("serial", vm.toString(i)), n1, onePage, 1, 0, false, true);
        }
        require(vm.revertToStateAndDelete(stamp));
        _pick("typeOnly", loose, correct, true);
        _pick("typeSubject", guarded, correct, true);
        _pick("wrongLoose", loose, mismatch, true);
        _pick("wrongGuard", guarded, mismatch, false);
        _setupPrice();
    }
}

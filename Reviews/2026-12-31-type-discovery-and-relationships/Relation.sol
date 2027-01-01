// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// Research fixture. The two reserved purposes and their exact meanings must be present
// from inception. No user-supplied executable code is called from the final hook.
import {IAcceptor, AcceptContext, RefHeader} from "../../src/interfaces/IAcceptor.sol";
import {IIndexHook} from "../../src/interfaces/IIndexHook.sol";
import {IIndexReads} from "../../src/interfaces/IIndexReads.sol";
import {ITypeRegistry} from "../../src/interfaces/ITypeRegistry.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {Effect} from "../../src/interfaces/Index.sol";
import {ActionKind} from "../../src/interfaces/Actions.sol";

bytes32 constant SELECT = keccak256("lab/checked-reference/1");
bytes32 constant MEMBER = keccak256("lab/direct-membership/1");

// The first format is a statement law. Its local role word is part of its own identity.
// Only a field the registry already recognizes as a required reference may be named.
// The second format is an exact pair of installed Type keys. No version ordering implied.
contract Definition is IAcceptor {
    bool immutable pair;

    constructor(bool membership) {
        pair = membership;
    }

    function accept(
        AcceptContext calldata c,
        bytes calldata body,
        bytes32[] calldata refs,
        RefHeader[] calldata
    ) external view returns (bytes4) {
        require(msg.sender == c.ledger && refs.length == 0);
        ITypeRegistry reg = ITypeRegistry(c.registry);
        if (pair) {
            require(body.length == 64);
            (bytes32 anchor, bytes32 member) = abi.decode(body, (bytes32, bytes32));
            require(reg.typeInfo(anchor).grade != 0 && reg.typeInfo(member).grade != 0);
        } else {
            require(body.length == 96);
            (bytes32 name, bytes32 kind, uint256 slot) =
                abi.decode(body, (bytes32, bytes32, uint256));
            require(name != 0 && slot < reg.typeInfo(kind).refCount);
        }
        return IAcceptor.accept.selector;
    }
}

contract Relation is IIndexHook {
    bytes32 public immutable statementType;
    bytes32 public immutable pairType;
    error Denied(uint8 leaf, uint8 reason);

    constructor(bytes32 law, bytes32 pair) {
        require(law != 0 && pair != 0 && law != pair);
        statementType = law;
        pairType = pair;
    }

    function identity() external view returns (bytes32) {
        return
            keccak256(abi.encode(SELECT, MEMBER, statementType, pairType, address(this).codehash));
    }

    function fold(Effect calldata, bytes32[] calldata, uint64) external pure returns (bytes4) {
        revert();
    }

    function _prior(ILedgerHot h, bytes32 key, bytes32 kind, uint64 admission)
        private
        view
        returns (bool)
    {
        (bytes32 t, uint64 first,,,) = h.recordHeader(key);
        return first != 0 && first < admission && t == kind;
    }

    function validate(uint64, Effect[] calldata effects, bytes32[] calldata)
        external
        view
        returns (bytes4)
    {
        ILedgerHot h = ILedgerHot(IIndexReads(msg.sender).ledger());
        for (uint256 i; i < effects.length; ++i) {
            Effect calldata e = effects[i];
            if (e.purpose != SELECT && e.purpose != MEMBER) continue;
            // An existing mask or release never needs to prove its old target. The
            // ledger checks the principal, state and expected revision of each.
            if (
                e.kind == ActionKind.RELEASE
                    || (e.kind == ActionKind.UNBIND && e.transitionKind != 6)
            ) {
                continue;
            }
            bool firstMask = e.kind == ActionKind.UNBIND && e.transitionKind == 6;
            if (e.kind != ActionKind.BIND && !firstMask) revert Denied(e.leaf, 1);
            if (e.purpose == SELECT) {
                if (!_prior(h, e.role, statementType, e.admission)) revert Denied(e.leaf, 2);
                (, uint64 subjectAt,,,) = h.recordHeader(e.subject);
                if (subjectAt == 0 || subjectAt >= e.admission) revert Denied(e.leaf, 3);
                if (firstMask) continue;
                if (e.targetKind != 1) revert Denied(e.leaf, 4);
                bytes32 expected = h.bodyWord(e.role, 1);
                if (!_prior(h, e.target, expected, e.admission)) revert Denied(e.leaf, 5);
                uint256 slot = uint256(h.bodyWord(e.role, 2));
                if (h.bodyWord(e.target, slot) != e.subject) revert Denied(e.leaf, 6);
            } else {
                // A negative first statement must refer to two known definitions.
                if (firstMask) {
                    ITypeRegistry reg = ITypeRegistry(h.registry());
                    if (reg.typeInfo(e.subject).grade == 0 || reg.typeInfo(e.role).grade == 0) {
                        revert Denied(e.leaf, 7);
                    }
                    continue;
                }
                if (e.targetKind != 1 || !_prior(h, e.target, pairType, e.admission)) {
                    revert Denied(e.leaf, 8);
                }
                if (h.bodyWord(e.target, 0) != e.subject || h.bodyWord(e.target, 1) != e.role) {
                    revert Denied(e.leaf, 9);
                }
            }
        }
        return IIndexHook.validate.selector;
    }
}

// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {Action, ActionKind, Intent} from "../../src/interfaces/Actions.sol";
import {ILedgerHot} from "../../src/interfaces/ILedgerHot.sol";
import {Keys} from "../../src/lib/Keys.sol";

// Disposable comparison. One previously ordinary root in one fixed Realm.
// No production profile, wallet, signature service, upgrade or deployment path.
contract LabBook {
    error Denied();

    struct Grant {
        uint64 generation;
        uint64 resetAt;
        bool active;
    }

    struct Change {
        uint64 seq;
        uint8 op;
        address caller;
        address other;
        uint64 epoch;
        uint64 reset;
        uint64 generation;
        bytes32 detail;
        bytes32 prev;
    }

    struct Stamp {
        address ledger;
        bytes32 root;
        bytes32 digest;
        bytes32 actionHash;
        address actor;
        uint64 nonce;
        uint64 epoch;
        uint64 reset;
        uint64 generation;
        uint64 seq;
        bytes32 head;
        bytes32 permit;
        bool limited;
    }
    address immutable builder;
    address public ledger;
    bytes32 public text;
    address public name;
    address public manager;
    address public backup;
    bool public backupRules;
    bool public stopped;
    bool public previousPolicy;

    // Negative control, fixed before this single account is enrolled.
    function comparePrevious() external {
        require(msg.sender == builder && name == address(0));
        previousPolicy = true;
    }
    uint64 public epoch;
    uint64 public reset;
    uint64 public seq;
    bytes32 public head;
    bytes32 public proposal;
    mapping(address => Grant) public grants;
    mapping(uint64 => Change) private history;
    mapping(uint64 => Stamp) private receipts;

    constructor(address maker) {
        builder = maker;
    }

    function fixture(address l, bytes32 t) external {
        require(msg.sender == builder && ledger == address(0) && l != address(0) && t != 0);
        ledger = l;
        text = t;
    }

    function changeAt(uint64 n) external view returns (Change memory) {
        return history[n];
    }

    function receipt(uint64 n) external view returns (Stamp memory) {
        return receipts[n];
    }

    function idle() private view {
        (uint8 state,,,) = ILedgerHot(ledger).phase();
        require(state == 0);
    }

    function record(uint8 op, address other, uint64 g, bytes32 detail) private {
        Change memory c = Change(++seq, op, msg.sender, other, epoch, reset, g, detail, head);
        history[seq] = c;
        head = keccak256(abi.encode(c));
        proposal = 0;
    }

    function enroll(address rescue, bool rescueRequired) external {
        idle();
        require(name == address(0) && msg.sender == tx.origin && msg.sender.code.length == 0);
        require(rescue != msg.sender && (!rescueRequired || rescue != address(0)));
        name = msg.sender;
        manager = name;
        backup = rescue;
        backupRules = rescueRequired;
        epoch = 1;
        reset = 1;
        record(
            1,
            rescue,
            0,
            keccak256(
                abi.encode(
                    ledger,
                    ILedgerHot(ledger).realmOrigin(),
                    name,
                    text,
                    rescueRequired,
                    previousPolicy
                )
            )
        );
    }

    function managed(bytes32 id) public view returns (bool) {
        return name != address(0) && id == Keys.principal(name);
    }

    function legacyAllowed(bytes32 id) external view {
        if (managed(id)) revert Denied();
    }

    function setPost(address actor, bool on) external {
        idle();
        require(msg.sender == manager && !stopped && actor != manager && actor != address(0));
        Grant storage g = grants[actor];
        g.active = on;
        g.resetAt = reset;
        record(on ? 2 : 3, actor, ++g.generation, text);
    }

    function moveHash(address next, bool keep, uint64 until) public view returns (bytes32) {
        return keccak256(
            abi.encode(
                block.chainid,
                ledger,
                ILedgerHot(ledger).executionSet(),
                name,
                manager,
                backup,
                backupRules,
                head,
                epoch,
                reset,
                next,
                keep,
                until
            )
        );
    }

    function propose(address next, bool keep, uint64 until) external {
        idle();
        require(msg.sender == ((stopped || backupRules) ? backup : manager));
        require(next != address(0) && next != manager && next != backup && block.timestamp <= until);
        require(!stopped || !keep);
        record(4, next, 0, keccak256(abi.encode(keep, until)));
        proposal = moveHash(next, keep, until);
    }

    function accept(bytes32 exact, bool keep, uint64 until) external {
        idle();
        require(
            proposal != 0 && proposal == exact && exact == moveHash(msg.sender, keep, until)
                && block.timestamp <= until
        );
        address prev = manager;
        // Do not leave a dormant permission to surface when the new manager leaves.
        Grant storage beforePromotion = grants[msg.sender];
        if (!previousPolicy && beforePromotion.active && beforePromotion.resetAt == reset) {
            beforePromotion.active = false;
            record(8, msg.sender, ++beforePromotion.generation, exact);
        }
        if (!keep && !stopped) ++reset;
        stopped = false;
        manager = msg.sender;
        ++epoch;
        record(keep ? 5 : 6, prev, 0, exact);
    }

    function stop() external {
        idle();
        require(msg.sender == backup && !stopped);
        stopped = true;
        ++reset;
        ++epoch;
        record(7, manager, 0, 0);
    }

    function permit(address actor) public view returns (bytes32) {
        require(!stopped && name != address(0));
        bool limited = actor != manager;
        Grant memory g = grants[actor];
        if (limited && (!g.active || g.resetAt != reset)) revert Denied();
        return keccak256(
            abi.encode(
                ledger,
                name,
                actor,
                epoch,
                reset,
                limited,
                limited ? g.generation : 0,
                limited ? text : bytes32(0)
            )
        );
    }

    // Called only by the local ledger during preparation. A failed leaf
    // rolls back this stamp together with all ledger writes.
    function useFor(address actor, Intent calldata it, Action[] calldata actions, bytes32 digest)
        external
        returns (bytes32)
    {
        require(msg.sender == ledger && managed(it.principalId) && it.author == name);
        if (stopped || it.authEpoch != epoch || it.authorityId != permit(actor)) revert Denied();
        bool limited = actor != manager;
        if (
            limited
                && (actions.length != 1
                    || actions[0].kind != ActionKind.PUBLISH
                    || actions[0].typeId != text)
        ) revert Denied();
        Stamp memory s = Stamp(
            ledger,
            it.principalId,
            digest,
            keccak256(abi.encode(actions)),
            actor,
            it.nonce,
            epoch,
            reset,
            limited ? grants[actor].generation : 0,
            seq,
            head,
            it.authorityId,
            limited
        );
        require(receipts[it.nonce].ledger == address(0));
        receipts[it.nonce] = s;
        return keccak256(abi.encode(s));
    }
}

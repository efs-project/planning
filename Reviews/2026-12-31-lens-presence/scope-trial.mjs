// Offline diagnostic, run only in a disposable export of contracts-v2 92adebed.
// Keep the original reader alongside this variant. No changes to src or writer code.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const source = 'src/readers/LensReader.sol';
let copy = fs.readFileSync(source, 'utf8');
assert.equal(createHash('sha256').update(copy).digest('hex'),
  'e6d7ba5a5c9fb85228076445034de9b81a7930df5fc5f4dde0c7b3b1c91332ec');
function replaceOnce(before, after) {
  assert.equal(copy.split(before).length, 2, before);
  copy = copy.replace(before, after);
}
copy = copy.replaceAll('from "../', 'from "../../src/');
replaceOnce('contract LensReader is', 'contract SparseTrial is');
replaceOnce('uint64[] marks;', `uint64[] marks;
        bytes32[] participants;
        uint8[] compactIndex;`);
// Keep all per-principal checks, coverage, cursor position and mutation stamps.
// An empty exact scope is useful only when the index covers this whole snapshot.
replaceOnce('        p.startsAtOrigin =', `        uint256 used;
        for (uint256 i; i < principals.length; ++i) {
            if (!sc.complete || sc.counts[i] != 0) ++used;
        }
        sc.participants = new bytes32[](used);
        sc.compactIndex = new uint8[](principals.length);
        uint256 j;
        for (uint256 i; i < principals.length; ++i) {
            if (!sc.complete || sc.counts[i] != 0) {
                sc.compactIndex[i] = uint8(j);
                sc.participants[j++] = principals[i];
            }
        }
        p.startsAtOrigin =`);
// Only shrink the headsAt input for this list. Preserve external rank and Lens hash.
replaceOnce('function _heads(bytes32[] calldata', 'function _heads(bytes32[] memory');
replaceOnce('_heads(principals, e.position, sc.obs)', '_heads(sc.participants, e.position, sc.obs)');
replaceOnce('Head memory hk = all[k];', 'uint256 rank = sc.compactIndex[k]; Head memory hk = all[rank];');
replaceOnce('uint256 n = principals.length;\n        uint256 winner = n;', 'uint256 n = all.length;\n        uint256 winner = n;');
replaceOnce('if (winner != k || hk.state != 1)', 'if (winner != rank || hk.state != 1)');
const out = 'test/consumer/SparseTrial.sol';
if (fs.existsSync(out)) assert.equal(fs.readFileSync(out, 'utf8'), copy);
else fs.writeFileSync(out, copy, { flag: 'wx' });

// Second diagnostic. Where many principals touched a place, test whether
// only one author EVER spoke at this particular position. Never use "one yes".
replaceOnce('contract SparseTrial is', 'contract PositionTrial is');
replaceOnce('import {Cursor,', 'import {ITopicLookupReader, Cursor,');
replaceOnce('    constructor(address ledger_, address views_, address reads_) {', `    ITopicLookupReader immutable lookup;
    constructor(address ledger_, address views_, address reads_, address lookup_) {
        lookup = ITopicLookupReader(lookup_);`);
replaceOnce('    function _entry(Scan memory', `    function _only(Scan memory sc, bytes32 position, uint256 rank) private view returns (bool) {
        // Experimental threshold. No cost claim for skipped lookups on small batches.
        if (!sc.complete || sc.participants.length < 8) return false;
        // A repeated principal still belongs to the earliest Lens slot.
        for (uint256 i; i < rank; ++i) {
            if (sc.participants[i] == sc.participants[rank]) return false;
        }
        try lookup.authorCount(position, sc.obs) returns (Qualified memory q, Coverage c, uint64 total, uint64 yes) {
            return q.status == Status.PRESENT && c == Coverage.COMPLETE && total == 1 && yes <= total
                && keccak256(abi.encode(q.observed)) == keccak256(abi.encode(sc.obs));
        } catch { return false; }
    }

    function _entry(Scan memory`);
replaceOnce('        (Status bad, Head[] memory all) = _heads(sc.participants, e.position, sc.obs);',`        uint256 rank = sc.compactIndex[k];
        bytes32[] memory selected = sc.participants;
        if (_only(sc, e.position, rank)) {
            selected = new bytes32[](1);
            selected[0] = principals[k];
            rank = 0;
        }
        (Status bad, Head[] memory all) = _heads(selected, e.position, sc.obs);`);
replaceOnce('uint256 rank = sc.compactIndex[k]; Head memory hk', 'Head memory hk');
const posOut = 'test/consumer/PositionTrial.sol';
if (fs.existsSync(posOut)) assert.equal(fs.readFileSync(posOut, 'utf8'), copy);
else fs.writeFileSync(posOut, copy, { flag: 'wx' });

// Third diagnostic. From an uninterrupted origin, unfold the Lens in order.
// One temporary bit per bucket says "maybe already decided". Compare full
// positions on every hit. Never carry these bits across pages or snapshots.
copy = fs.readFileSync(out, 'utf8');
replaceOnce('contract SparseTrial is', 'contract OrderedTrial is');
replaceOnce('uint8[] compactIndex;', `uint8[] compactIndex;
        bytes32[] settled;
        uint256 used;
        uint256 maybe;`);
replaceOnce('        Entry[] memory rows = new Entry[](cap);', `        Entry[] memory rows = new Entry[](cap);
        if (p.startsAtOrigin && sc.complete) sc.settled = new bytes32[](cap);`);
replaceOnce('    function _entry(Scan memory', `    function _newPosition(Scan memory sc, bytes32 pos) private pure returns (bool) {
        uint256 bit = uint256(1) << (uint256(pos) & 255);
        if (sc.maybe & bit != 0) {
            for (uint256 i; i < sc.used; ++i) {
                if (sc.settled[i] == pos) return false;
            }
        }
        sc.maybe |= bit;
        sc.settled[sc.used++] = pos;
        return true;
    }

    function _entry(Scan memory`);
replaceOnce('        (Status bad, Head[] memory all) = _heads(sc.participants, e.position, sc.obs);', `        Head memory hk;
        if (sc.settled.length != 0) {
            bytes32[] memory one = new bytes32[](1);
            one[0] = principals[k];
            (Status failure, Head[] memory single) = _heads(one, e.position, sc.obs);
            if (failure != Status.UNSET) return (failure, false, e);
            hk = single[0];
            if (hk.bindingOrdinal != ordinal || hk.state == 0 || hk.state > 3) return (Status.UNKNOWN, false, e);
            if (hk.state == 3 || (hk.state == 2 && sc.policy != MASK_BEATS_FALLTHROUGH)) {
                return (Status.UNSET, false, e);
            }
            if (!_newPosition(sc, e.position)) return (Status.UNSET, false, e);
            if (hk.state == 2) {
                if (!_confirm(principals[k], e.position, hk)) return (Status.UNKNOWN, false, e);
                return (Status.UNSET, false, e);
            }
        } else {
        (Status bad, Head[] memory all) = _heads(sc.participants, e.position, sc.obs);`);
replaceOnce('uint256 rank = sc.compactIndex[k]; Head memory hk', 'uint256 rank = sc.compactIndex[k]; hk');
replaceOnce('if (winner != rank || hk.state != 1) return (Status.UNSET, false, e);',
    'if (winner != rank || hk.state != 1) return (Status.UNSET, false, e);\n        }');
const orderedOut = 'test/consumer/OrderedTrial.sol';
if (fs.existsSync(orderedOut)) assert.equal(fs.readFileSync(orderedOut, 'utf8'), copy);
else fs.writeFileSync(orderedOut, copy, { flag: 'wx' });


// Control for the contribution of the one-word filter alone.
// Same exact array, unconditional comparison against previously settled positions.
replaceOnce('contract OrderedTrial is', 'contract PlainTrial is');
replaceOnce('        uint256 maybe;', '');
replaceOnce('        uint256 bit = uint256(1) << (uint256(pos) & 255);', '');
replaceOnce('        if (sc.maybe & bit != 0) {', '        {');
replaceOnce('        sc.maybe |= bit;', '');
const plainOut = 'test/consumer/PlainTrial.sol';
if (fs.existsSync(plainOut)) assert.equal(fs.readFileSync(plainOut, 'utf8'), copy);
else fs.writeFileSync(plainOut, copy, { flag: 'wx' });

// Last control. Reuse up to four complete head batches inside this call.
// Exact positions and one fixed scope, order, policy and basis. No cursor input.
copy = fs.readFileSync(posOut, 'utf8');
replaceOnce('contract PositionTrial is', 'contract MemoTrial is');
replaceOnce('uint8[] compactIndex;', `uint8[] compactIndex;
        bytes32[4] saved;
        Head[][4] batches;
        uint256 nextSlot;`);
replaceOnce('        bytes32[] memory selected = sc.participants;', `        Head[] memory all;
        if (sc.complete) {
            for (uint256 slot; slot < 4; ++slot) {
                if (sc.saved[slot] == e.position) {
                    all = sc.batches[slot];
                    break;
                }
            }
        }
        if (all.length == 0) {
        bytes32[] memory selected = sc.participants;`);
replaceOnce('        (Status bad, Head[] memory all) = _heads(selected, e.position, sc.obs);',
    '        Status bad; (bad, all) = _heads(selected, e.position, sc.obs);');
replaceOnce('        Head memory hk = all[rank];', `        if (sc.complete && all.length == sc.participants.length) {
            uint256 save = sc.nextSlot++ % 4;
            sc.saved[save] = e.position;
            sc.batches[save] = all;
        }
        }
        Head memory hk = all[rank];`);
const memoOut = 'test/consumer/MemoTrial.sol';
if (fs.existsSync(memoOut)) assert.equal(fs.readFileSync(memoOut, 'utf8'), copy);
else fs.writeFileSync(memoOut, copy, { flag: 'wx' });

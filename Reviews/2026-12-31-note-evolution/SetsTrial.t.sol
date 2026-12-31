// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

import {Test} from "forge-std/Test.sol";

// One-field declaration experiment only. Existing law bytes keep their original keys.
// No user values, record validation, registration or storage here.
contract OptionSet {
    function admit(bytes calldata d) external pure returns (bytes32) {
        bytes memory prefix = abi.encodePacked(hex"4e020310", "previous edition", hex"04");
        uint256 p = prefix.length;
        require(keccak256(d[:p]) == keccak256(prefix), "grammar");
        uint256 n = uint8(d[p++]);
        require(n != 0 && d.length == p + n * 32, "size");
        bytes32 last;
        for (uint256 i; i < n; ++i) {
            bytes32 key = bytes32(d[p:p + 32]);
            // Self is the reserved zero in this miniature. It may occur once at index 0.
            require(i == 0 || key > last, "noncanonical");
            last = key;
            p += 32;
        }
        return keccak256(abi.encode(keccak256("lab/definition/v0"), keccak256(d)));
    }
}

contract SetsTrial is Test {
    // This producer receives three named alternatives in arbitrary source order.
    function _author(bytes32 x, bytes32 y, bytes32 z) internal pure returns (bytes memory) {
        if (x > y) (x, y) = (y, x);
        if (y > z) (y, z) = (z, y);
        if (x > y) (x, y) = (y, x);
        require(x != 0 && x < y && y < z);
        return abi.encodePacked(hex"4e020310", "previous edition", hex"0404", bytes32(0), x, y, z);
    }

    function test_sets_opposite_source_order() public {
        OptionSet gate = new OptionSet();
        bytes32[] memory t =
            vm.parseJsonBytes32Array(vm.readFile("test/vectors/archive-note-lab.json"), ".types");
        string memory sample = vm.readFile("test/vectors/reference-set.json");
        // JavaScript was given [Note/3, branch, Note/2]. Enter the opposite order.
        bytes memory d = _author(t[1], t[2], t[7]);
        bytes32 accepted = gate.admit(d);
        assertEq(d, vm.parseJsonBytes(sample, ".law"));
        assertEq(accepted, vm.parseJsonBytes32(sample, ".type"));
        for (uint256 i; i < 32; ++i) {
            (d[54 + i], d[86 + i]) = (d[86 + i], d[54 + i]);
        }
        vm.expectRevert(bytes("noncanonical"));
        gate.admit(d);
        for (uint256 i; i < 32; ++i) {
            d[54 + i] = d[86 + i];
        }
        vm.expectRevert(bytes("noncanonical"));
        gate.admit(d);
        for (uint256 i; i < 32; ++i) {
            d[54 + i] = 0;
        }
        vm.expectRevert(bytes("noncanonical"));
        gate.admit(d);
    }
}

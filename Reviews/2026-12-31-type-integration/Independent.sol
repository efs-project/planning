// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

/// Isolated reader for the law-only 4e01 experiment. Each successful put
/// represents a first admission, in call order. No publication or authority.
contract Independent {
    bytes32 private constant DEFINITION = keccak256("lab/definition/v0");
    bytes32 private constant RECORD = keccak256("efs/record/1");

    mapping(bytes32 => bytes32) public typeOf;
    mapping(bytes32 => bool) private seen;

    struct Cursor {
        uint256 rule;
        uint256 value;
    }

    function put(bytes calldata law, bytes calldata body) external returns (bytes32 id) {
        bytes32 kind = keccak256(abi.encode(DEFINITION, keccak256(law)));
        id = keccak256(abi.encode(RECORD, kind, keccak256(body)));
        require(!seen[id], "duplicate first admission");
        require(law.length > 2 && bytes2(law[:2]) == 0x4e01, "missing law or fields");

        Cursor memory c = Cursor(2, 0);
        uint256 prior;
        while (c.rule < law.length) {
            uint256 slot = _octet(law, c.rule++);
            require(slot > prior, "slot order");
            prior = slot;
            uint256 size = _octet(law, c.rule++);
            require(size > 0 && c.rule + size <= law.length, "meaning length");
            for (uint256 end = c.rule + size; c.rule < end; ++c.rule) {
                uint8 b = uint8(law[c.rule]);
                require(b >= 0x20 && b <= 0x7e, "meaning ASCII");
            }
            _field(law, body, c, kind);
        }
        require(c.value == body.length, "trailing value");
        seen[id] = true;
        typeOf[id] = kind;
    }

    function _field(bytes calldata law, bytes calldata body, Cursor memory c, bytes32 kind)
        private
        view
    {
        uint8 op = _octet(law, c.rule++);
        require(op >= 1 && op <= 5, "unknown operation");
        if (op == 3) {
            uint8 bound = _octet(law, c.rule++);
            require(_octet(body, c.value++) <= bound, "integer range");
        } else if (op <= 2) {
            if (op == 2 && !_present(body, c)) return;
            uint256 n = _length(body, c);
            require(op == 2 || n != 0, "empty required text");
            require(c.value + n <= body.length, "short text");
            _utf8(body[c.value:c.value + n]);
            c.value += n;
        } else {
            // Check the definition even for omission or a zero-length vector.
            bytes32[] memory allowed = _alternatives(law, c, kind);
            uint256 n = op == 5 ? _length(body, c) : (_present(body, c) ? 1 : 0);
            require(c.value + 32 * n <= body.length, "short references");
            for (uint256 i; i < n; ++i) {
                bytes32 key = bytes32(body[c.value:c.value + 32]);
                c.value += 32;
                require(seen[key], "no earlier admission");
                require(_contains(allowed, allowed.length, typeOf[key]), "reference type");
            }
        }
    }

    function _alternatives(bytes calldata law, Cursor memory c, bytes32 kind)
        private
        pure
        returns (bytes32[] memory choices)
    {
        uint256 n = _octet(law, c.rule++);
        require(n != 0 && c.rule + 32 * n <= law.length, "alternative count");
        choices = new bytes32[](n);
        for (uint256 i; i < n; ++i) {
            bytes32 raw = bytes32(law[c.rule:c.rule + 32]);
            c.rule += 32;
            // Compare literal alternatives before resolving the Self marker.
            require(!_contains(choices, i, raw), "duplicate alternative");
            choices[i] = raw;
        }
        for (uint256 i; i < n; ++i) {
            if (choices[i] == bytes32(0)) choices[i] = kind;
        }
    }

    function _contains(bytes32[] memory a, uint256 n, bytes32 key) private pure returns (bool) {
        for (uint256 i; i < n; ++i) {
            if (a[i] == key) return true;
        }
        return false;
    }

    function _octet(bytes calldata data, uint256 i) private pure returns (uint8) {
        require(i < data.length, "missing byte");
        return uint8(data[i]);
    }

    function _present(bytes calldata body, Cursor memory c) private pure returns (bool) {
        uint8 flag = _octet(body, c.value++);
        require(flag <= 1, "optional flag");
        return flag == 1;
    }

    function _length(bytes calldata body, Cursor memory c) private pure returns (uint256 n) {
        require(c.value + 2 <= body.length, "short length");
        n = uint16(bytes2(body[c.value:c.value + 2]));
        c.value += 2;
    }

    function _utf8(bytes calldata text) private pure {
        uint256 i;
        while (i < text.length) {
            uint8 lead = uint8(text[i++]);
            if (lead < 0x80) continue;
            require(lead >= 0xc2 && lead <= 0xf4, "UTF-8 lead");
            uint256 extra = lead < 0xe0 ? 1 : (lead < 0xf0 ? 2 : 3);
            require(i + extra <= text.length, "short UTF-8");
            uint8 second = uint8(text[i]);
            // Shortest form, no surrogate, and at most U+10FFFF.
            if (lead == 0xe0) require(second >= 0xa0, "overlong UTF-8");
            if (lead == 0xed) require(second < 0xa0, "surrogate");
            if (lead == 0xf0) require(second >= 0x90, "overlong UTF-8");
            if (lead == 0xf4) require(second < 0x90, "scalar range");
            for (uint256 end = i + extra; i < end; ++i) {
                require((uint8(text[i]) & 0xc0) == 0x80, "UTF-8 continuation");
            }
        }
    }
}

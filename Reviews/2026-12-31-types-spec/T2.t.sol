// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

// Standalone positive vectors. Only these examples use one-byte U throughout.
// Fresh folder, put this file in test/, run
// forge test --offline --use 0.8.30 --via-ir --optimize --evm-version shanghai
contract T2Test {
    function h(string memory label, bytes memory payload) private pure returns (bytes32) {
        return keccak256(bytes.concat(keccak256(bytes(label)), payload));
    }

    function s(string memory text) private pure returns (bytes memory) {
        require(bytes(text).length < 128);
        return bytes.concat(bytes1(uint8(bytes(text).length)), bytes(text));
    }

    function field(uint8 id, string memory name, bytes memory node) private pure returns (bytes memory) {
        return bytes.concat(bytes1(id), s(name), s(name), hex"000000", node);
    }

    function textField(uint8 id) private pure returns (bytes memory) {
        return bytes.concat(bytes1(id), s("text"), s("literal text"), hex"000000050000");
    }

    function shape(string memory name, uint8 count, bytes memory fields) private pure returns (bytes32) {
        return h("efs/type/2", bytes.concat(hex"02", s(name), hex"20", bytes1(count), fields, hex"00"));
    }

    function record(bytes32 t, bytes memory body) private pure returns (bytes32 id) {
        id = h("efs/record/1", bytes.concat(t, keccak256(body)));
        require(id == keccak256(abi.encode(keccak256("efs/record/1"), t, keccak256(body))));
    }

    function noteFields() private pure returns (bytes memory) {
        return bytes.concat(textField(1), field(2, "category", hex"22050000"));
    }

    // Independent C2 declaration and the same non-root Record as relations.mjs.
    function testCarryKeys() public pure {
        bytes32 game = shape("game", 1, textField(1));
        bytes32 chess = record(game, s("Chess"));
        bytes32 edition = shape("edition", 4, bytes.concat(
            field(1, "game", bytes.concat(hex"090101", game)),
            field(2, "parent", hex"22090100"),
            field(3, "category", hex"22050000"),
            field(4, "text", hex"050000")
        ));
        bytes32 first = record(edition, bytes.concat(chess, hex"0000", s("first")));
        bytes32 second = record(edition, bytes.concat(chess, hex"01", first, hex"00", s("second")));
        bytes32 third = record(edition, bytes.concat(chess, hex"01", second, hex"00", s("third")));
        require(third == 0xe4d13cbab695a84e5a65b0c868fbb10841913edceb23c5f9ab5be590d83a4872);
        bytes memory fields = bytes.concat(game, hex"01", edition, hex"010100020103");
        bytes32 source = h("efs/statement/1", bytes.concat(hex"01", s("continue with category"), fields));
        require(source == 0x0d9b44ed1317a12f5683bece63171f1843ef584e75d753a67a12878228e822f5);
        bytes32 successor = h("efs/statement/2", bytes.concat(
            hex"02", s("museum continuity"), fields, hex"01", source
        ));
        require(successor == 0x543410e71cecdfd82bd0cac856e376bf496ae85b4c255635272dd4b3576d4cb8);
    }

    function testNote() public pure {
        bytes32 one = shape("note", 1, textField(1));
        bytes32 two = shape("note", 2, noteFields());
        require(one == 0xf23c2ff1a0857611d8b14e5fe0b4d16e1f9aded9df3a72543928bfeb4eb57e65);
        require(two == 0xc37cb06742f8451103fcae785891438ce145da9e0d419058c7f791592c263048);
        bytes memory city = s("Chicago");
        require(record(one, city) == 0x5bb67ab17cebeec74319cb3a80a52d75aae218c2f0c37cdfe8e7cbcff35fc117);
        bytes32 omitted = record(two, bytes.concat(city, hex"00"));
        require(omitted == 0x0be6d4c8c24dab2814f5b3e81aea205d4a670d514c31404a3e25bf61c0e59a70);
        require(record(two, bytes.concat(city, hex"0100")) == 0xd2c8c7b1d94baaf6f8eccd241f1925062bf69a85652fe7b74c6af24109451aa9);
        bytes32 tag = shape("tag", 1, textField(1));
        bytes32 three = shape("note", 4, bytes.concat(noteFields(),
            field(3, "parent", bytes.concat(hex"2209020001", two)),
            field(4, "tags", bytes.concat(hex"230000090101", tag))));
        require(three == 0x337fb0e0f2df79d069389dcc975910acae6db08a4ccb45c87dc3befba6dfa1eb);
        bytes memory links = bytes.concat(city, hex"0001", omitted, hex"09");
        for (uint256 i; i < 9; ++i) links = bytes.concat(links, record(tag, s("A")));
        require(record(three, links) == 0x311f89f0a1bd9f709d4052b412f3c8094c9e6317fccfb45e5f81340f4a95649a);
    }

    function testChess() public pure {
        bytes32 game = shape("game", 1, textField(1));
        bytes32 review = shape("review", 2, bytes.concat(field(1, "game", bytes.concat(hex"090101", game)), textField(2)));
        bytes32 chess = record(game, s("Chess"));
        bytes memory good = bytes.concat(chess, s("Chess A"));
        bytes memory other = bytes.concat(record(game, s("Go")), s("Go A"));
        require(record(review, good) == 0x34cec17c40f7bbba3c3f358cb0568cc79cb322edbccbc9b59fa6b247e3f35f41);
        require(record(review, other) == 0x925686de073bfed5f6757df9dff8a9798ed04c9084b4d3f95352528044cba182);
        require(bytes32(good) == chess && bytes32(other) != chess);
        bytes32 statement = h("efs/statement/1", bytes.concat(hex"01", s("current review"), game, hex"01", review, hex"010000"));
        require(statement == 0x235e647543110cd458ceafe58d9392c1bc4d7f289e5ed1709c6ea50a722110dc);
        bytes32 purpose = h("efs/checked/1", "");
        bytes32 position = keccak256(abi.encode(keccak256("efs/position/1"), purpose, chess, statement));
        require(position == 0x9f540bb449bbaabaef7a800bafeade276c521ba6e1fc1533c74ff1ac8e147da1);
        bytes32 binding = keccak256(abi.encode(keccak256("efs/binding/1"), bytes32(uint256(42)), position));
        require(binding == 0xa7a4fdb5c4079ea18c74b4815834ae42710f24468fb1bc3bbe4a3e0ab3742f5b);
    }

    function testFamily() public pure {
        require(h("efs/family/1", "") == 0x4c3733ab41173d7a42fb8ca63967be13a923e4f7b914fecb6b92c8868a58efc6);
        bytes32 family = shape("efs.family.1", 4, bytes.concat(field(1, "anchor", hex"0a"),
            field(2, "member", hex"0a"), field(3, "predecessors", hex"2400000a"), field(4, "retired", hex"01")));
        require(family == 0xd810c61eec958a17c140a6fb7680d89efadda7ba80d4fcc6a33e6f216e5866da);
        // Exact member and predecessor keys supplied by the fixture.
        bytes32 member = 0xdaa01dc73b50ae8f58fd26113055ff47b19dad4ad13543f051a908af17a4e8fe;
        bytes32 a = 0x337fb0e0f2df79d069389dcc975910acae6db08a4ccb45c87dc3befba6dfa1eb;
        bytes32 b = 0x5431d2ab5f47b18707f38165198ba8b1cd3996fde15d3e6cd79a8a9301844e28;
        require(a < b);
        bytes memory body = bytes.concat(shape("note", 1, textField(1)), member, hex"02", a, b, hex"00");
        require(record(family, body) == 0x4bbed874e9b54929b8530a31e6c0581f74b0d7d55ec69eb777778c76d0f01461);
    }

    struct Unit { address instance; bytes32 runtimeHash; bytes32 configHash; }

    // Additional synthetic G1 constants checked separately with cast keccak and cast abi-encode.
    function testProfileAndIndex() public pure {
        bytes memory profile = bytes.concat(hex"01", shape("note", 2, noteFields()), hex"0201010201");
        require(h("efs.graph.profile.1", profile) == 0x6e66633808716e070096c4a14d0f70bc661c437c1db8416659e4291dab5e33b9);
        bytes32 map = h("efs.graph.map.1", bytes.concat(hex"0101", bytes1(uint8(profile.length)), profile));
        require(map == 0x478e5bc02eda96f12bd6e33487daab363673b8e58b2a559eb0882f44bfaa55b0);
        Unit memory store = Unit(address(9), keccak256("runtime"), keccak256("config"));
        bytes32 index = h("efs/t2/index", abi.encode(map, keccak256("G1"), uint256(7), store));
        require(index == 0xbd57fd6b2ba530dd7ed5515f1d5a1d6d0ae76f7e3e2eb068ae0a7a3d7e9d5aa4);
    }

    // Stand-in receiver checks raw offsets, with 16 separate top-level arguments.
    function accept(bytes calldata input) external pure returns (uint256) {
        require(input.length == 19 * 32);
        require(uint256(bytes32(input[320:352])) == 16 * 32);
        require(uint256(bytes32(input[384:416])) == 18 * 32);
        require(bytes32(input[512:544]) == bytes32(uint256(8)));
        require(keccak256(input[544:552]) == keccak256(s("Chicago")));
        require(bytes32(input[576:608]) == 0);
        return 1;
    }

    function testProgramAndCallShape() public view {
        bytes32 rule = h("efs/admit/1", bytes.concat(hex"0101", s("constant accept"), hex"00",
            s("none"), hex"0a600160005260206000f3"));
        require(rule == 0x6d9fafa329196d1b23323419d27b3f5f9b9d395af8f5110d30a95d405a15cca5);
        bytes32 t = h("efs/type/2", bytes.concat(hex"02", s("note"), hex"2001", textField(1), hex"01", rule));
        bytes memory body = s("Chicago");
        bytes32 id = record(t, body);
        require(id == 0xda25f4bb262248be35a7007962ed5890d76cfa65806a7c71d7fce4957948ba6f);
        // Same explicit return, different artifact. Even an extra trailing byte matters.
        bytes32 other = h("efs/admit/1", bytes.concat(hex"0101", s("constant accept"), hex"00",
            s("none"), hex"0b600160005260206000f300"));
        bytes32 otherType = h("efs/type/2", bytes.concat(hex"02", s("note"), hex"2001", textField(1), hex"01", other));
        require(other != rule && otherType != t && record(otherType, body) != id);
        bytes32 sample = bytes32(uint256(1));
        bytes memory payload = abi.encode(sample, sample, sample, address(2), uint256(1), uint256(1),
            uint256(0), uint8(1), t, id, body, rule, bytes(""), sample, h("efs/t2/prefix", ""), address(3));
        bytes memory callData = abi.encodeCall(this.accept, (payload));
        require(bytes4(callData) == 0xafafb797);
        (bool ok, bytes memory result) = address(this).staticcall(callData);
        require(ok && result.length == 32 && abi.decode(result, (uint256)) == 1);
    }

    // Same synthetic activation as activation.mjs, using Solidity's own ABI encoder.
    struct Binding { bytes32 rule; Unit executor; bytes32 init; }

    function unit(uint160 i) private pure returns (Unit memory) {
        bytes memory number = i < 10 ? abi.encodePacked(bytes1(uint8(48+i)))
            : abi.encodePacked("1", bytes1(uint8(38+i)));
        return Unit(address(i), keccak256(bytes.concat(bytes("mock code "), number)),
            i == 1 ? keccak256("upgrades enabled") : keccak256("fixed"));
    }

    function execution(uint256 rev, uint160 dispatcher) private pure returns (bytes32) {
        Binding[] memory binding = new Binding[](1);
        binding[0] = Binding(keccak256("rule"), unit(11), keccak256("initial state"));
        uint256[14] memory limits = [uint256(4096),4096,4096,4096,16,4096,256,16,8,64,4096,150000,300000,4096];
        uint256[] memory dynamicLimits = new uint256[](14);
        for (uint256 i = 0; i < limits.length; ++i) dynamicLimits[i] = limits[i];
        bytes32 acceptance = h("efs/t2/accept", abi.encode(
            unit(4), unit(5), unit(6), unit(dispatcher), unit(8), binding, dynamicLimits));
        bytes32 index = h("efs/t2/index", abi.encode(
            h("efs.graph.map.1", hex"0100"), keccak256("G1"), uint256(1), unit(10)));
        bytes32 obligations = keccak256(bytes.concat(bytes("T2/walk/2"), hex"00", bytes("all mock obligations")));
        require(h("efs/t2/required", abi.encode(index, obligations)) ==
            0x48d474a1c9dc2e118870aa50b6d77cedc40a9f24b42c93bf6a8cfb6826f59aef);
        return h("efs/t2/exec", abi.encode(keccak256("mock origin"), address(100), rev,
            unit(1), unit(2), unit(3), acceptance, index, unit(9), obligations));
    }

    function testReviewPreimage() public pure {
        bytes32 a = execution(1, 7);
        bytes32 b = execution(2, 12);
        require(a == 0xb80ec2f4a6436554b5a8e2a3659894f28635fd237f587beef88f8bdbf5ec68ad);
        require(b == 0x35bc0cf2e4fc2cd01399cef5b042337a25a794cb8fb8986d9d8e80615abfd830);
        require(h("efs/t2/change", abi.encode(keccak256("mock origin"), uint256(1), a, uint256(2), b)) ==
            0x9d4e6fedc255afc06ead0ed1891dfc0eb4ab70825b1e5c532c4404148e094dae);
    }
}

// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

// Synthetic offline ABI comparison. No ledger calls, signing or witness.
struct Action {
    uint8 kind;
    bytes32 typeId;
    bytes32 bodyHashOrRecordId;
    bytes32 purpose;
    bytes32 subject;
    bytes32 role;
    bytes32 target;
    uint64 expectedRevision;
    bytes32 saltOrStrength;
}

struct Native {
    uint64 nonce;
    uint64 deadline;
    bytes32 expectedExecutionSet;
    bytes32 expectedAcceptanceProfile;
}

struct Intent {
    bytes32 realmId;
    bytes32 realmOrigin;
    bytes32 executionSet;
    bytes32 principalId;
    address author;
    uint64 nonce;
    uint64 deadline;
    bytes32 acceptanceProfile;
    bytes32 indexObligations;
    bytes32 readSetHash;
    uint16 verifierProfile;
    bytes32 authorityId;
    uint64 authEpoch;
}

struct ReadSet {
    bytes32[] principals;
    bytes32[] positions;
    bytes32[] expectedHeads;
}

struct Unit {
    address at;
    bytes32 runtimeHash;
    bytes32 configHash;
}

interface LaneShape {
    function execute(Action[] calldata, bytes[] calldata, Native calldata, bytes calldata) external;
    function executeSigned(Intent calldata, Action[] calldata, bytes[] calldata, bytes calldata, bytes calldata)
        external;
}

contract LaneTest {
    bytes32 constant REALM = keccak256("test realm");
    bytes32 constant AUTHOR = bytes32(uint256(42));
    bytes32 constant EXECUTION = 0x787557a0a842b58384b74330902dcdcf19c3a5fa4bd09c5fc4ad495c51589c79;
    bytes32 constant ACCEPTANCE = 0x1efec1f5998517730c786ce4ed7aded495022c57610ec62ed1513812548882e8;
    bytes32 constant REQUIRED = 0x9835a0bedd15f37c85037f7c9b9625c0924413ff8b441160629ab168a625e439;
    bytes32 constant REVIEW = 0x17243c0d6f79fe385367e77ba7ace4f573c51f59958d2748a155b8bb992b6540;
    bytes32 constant GAME = 0x8d303efba82ca159c612acecf332a8dea6ae0eedcb2ca7e9ee46deb017820e2e;
    bytes32 constant CHESS = 0xfa3967eb9dcbde754ab5526d1442868622ac78a315b5540a0ea02e6fdb879cd9;
    string constant INTENT_TYPE =
        "Intent(bytes32 realmId,bytes32 realmOrigin,bytes32 executionSet,bytes32 principalId,address author,uint64 nonce,uint64 deadline,bytes32 acceptanceProfile,bytes32 indexObligations,bytes32 readSetHash,uint16 verifierProfile,bytes32 authorityId,uint64 authEpoch)";

    struct Result {
        bytes32 statement;
        bytes32 profileID;
        bytes32 reuseTerm;
        bytes32 bindTerm;
        bytes32 plan;
        bytes32 profile;
        bytes32 guardHash;
        bytes32 nativeRetry;
        bytes32 signedRetry;
        bytes32 signingDigest;
        bytes32 nativeCall;
        bytes32 signedCall;
    }

    function actions() private pure returns (Action[] memory a) {
        bytes32 target = keccak256(
            abi.encode(keccak256("efs/record/1"), REVIEW, keccak256(abi.encodePacked(CHESS, hex"07", "Chess A")))
        );
        assert(target == 0x34cec17c40f7bbba3c3f358cb0568cc79cb322edbccbc9b59fa6b247e3f35f41);
        a = new Action[](2);
        a[0].kind = 2;
        a[0].typeId = REVIEW;
        a[0].bodyHashOrRecordId = target;
        a[1].kind = 3;
        a[1].bodyHashOrRecordId = bytes32(uint256(1) << 255);
        a[1].purpose = keccak256(abi.encode(keccak256("efs/checked/1")));
        a[1].subject = CHESS;
        a[1].role = keccak256(
            abi.encodePacked(
                keccak256("efs/statement/1"), hex"010e", "current review", GAME, hex"01", REVIEW, hex"010001"
            )
        );
        a[1].target = target;
    }

    function guardFor(Action memory choice) private pure returns (bytes memory) {
        ReadSet memory rs = ReadSet(new bytes32[](1), new bytes32[](1), new bytes32[](1));
        rs.principals[0] = AUTHOR;
        rs.positions[0] =
            keccak256(abi.encode(keccak256("efs/position/1"), choice.purpose, choice.subject, choice.role));
        rs.expectedHeads[0] = keccak256(abi.encode(uint8(0), uint64(0), uint64(0), bytes32(0)));
        return abi.encode(rs);
    }

    function term(bytes32 id, bytes32 statement) private pure returns (bytes32) {
        Unit memory none;
        return
            keccak256(abi.encode(id, bytes32(0), none, uint256(0), uint256(0), none, uint256(0), bytes32(0), statement));
    }

    function vector() private pure returns (Result memory r) {
        Action[] memory a = actions();
        r.statement = a[1].role;
        r.profileID = keccak256(abi.encodePacked(keccak256("efs.graph.profile.1"), hex"01", REVIEW, hex"00"));
        bytes32[] memory terms = new bytes32[](2);
        terms[0] = r.reuseTerm = term(r.profileID, 0);
        terms[1] = r.bindTerm = term(0, r.statement);
        r.plan = keccak256(abi.encode(a));
        // H prefixes the domain to the complete ABI block, outside its offsets.
        r.profile = keccak256(
            abi.encodePacked(keccak256("efs/t2/plan"), abi.encode(EXECUTION, ACCEPTANCE, REQUIRED, r.plan, terms))
        );
        bytes memory guard = guardFor(a[1]);
        r.guardHash = keccak256(guard);
        Native memory n = Native(0, 1000, EXECUTION, r.profile);
        Intent memory it = Intent(
            REALM,
            keccak256("mock origin"),
            EXECUTION,
            AUTHOR,
            address(42),
            0,
            1000,
            r.profile,
            REQUIRED,
            r.guardHash,
            1,
            0,
            0
        );
        r.nativeRetry = keccak256(abi.encode(keccak256("efs/native-intent/1"), REALM, AUTHOR, n, r.guardHash, r.plan));
        bytes32 intentHash = keccak256(abi.encode(keccak256(bytes(INTENT_TYPE)), it));
        r.signedRetry = keccak256(abi.encode(keccak256("efs/signed-intent/1"), intentHash, r.plan));
        bytes32 withActions =
            keccak256(abi.encodePacked("IntentWithActions(Intent intent,bytes32 actionsHash)", INTENT_TYPE));
        bytes32 structHash = keccak256(abi.encode(withActions, intentHash, r.plan));
        r.signingDigest = keccak256(abi.encodePacked(hex"1901", keccak256("test domain"), structHash));
        bytes[] memory bodies = new bytes[](2);
        r.nativeCall = keccak256(abi.encodeCall(LaneShape.execute, (a, bodies, n, guard)));
        r.signedCall = keccak256(abi.encodeCall(LaneShape.executeSigned, (it, a, bodies, guard, hex"")));
    }

    function testPublicationBytes() public pure returns (Result memory r) {
        r = vector();
        assert(r.statement == 0x7667afbbae71f03f2517fe4ab40d0bf5f2182c676354d451d2c039fe8ece5549);
        assert(r.profileID == 0xa91df499a6d637af970a5a10863b0ff39a52760c169755c07e262f42f447c47c);
        assert(r.reuseTerm == 0x039ad5d98ad2d1af71e50686beb32435b5aaf3db13279f5ba6e6045696f0ee62);
        assert(r.bindTerm == 0xc1d8ff757c455d1a54d847e9965e73f4f6a88d39a6d80be60bebc8cc14fc9688);
        assert(r.plan == 0xbf3819c6eb8e287814dbbfffbf8d6dc83bd5105dbad61390ed7ee4e5d913d660);
        assert(r.profile == 0x514ec21e2c7b2ab6c5ee15eb900c69eef0d350bf2be5362b3d3b934b32f0ec7d);
        assert(r.guardHash == 0xa96d0794176743f7918019fac5f6a8fc6f1475e76b8d72abe1a2c8ac55d0acee);
        assert(r.nativeRetry == 0xd5089ce4bdd3fb98e2f6ee43f0d9b51a4cbe6ecb758b9031c51b00e3f5401612);
        assert(r.signedRetry == 0x9ee6c20efd333faf30885b675a21e5b9eb9e71b7d24f1d3be5389f0cfafc9009);
        assert(r.signingDigest == 0xf9119ded9061cf60f7059554c431a17fd03dc507ede7f90dfacf0465d5a846af);
        assert(r.nativeCall == 0x4676d3f7f03d2da87f73ccbaea7482968eec6816b4b982a5d379a444d611d31f);
        assert(r.signedCall == 0xcf24e54834f911454722535e8951d36d7a9d7c1d4ae76ff14fc17b9d47e0c46e);
    }
}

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
    bytes32 constant EXECUTION = 0xb80ec2f4a6436554b5a8e2a3659894f28635fd237f587beef88f8bdbf5ec68ad;
    bytes32 constant ACCEPTANCE = 0x1efec1f5998517730c786ce4ed7aded495022c57610ec62ed1513812548882e8;
    bytes32 constant REQUIRED = 0x48d474a1c9dc2e118870aa50b6d77cedc40a9f24b42c93bf6a8cfb6826f59aef;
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
        assert(r.profile == 0x686396eb7019655a21ee03d9cc3407f7b1fd20d969e918e49a6b465b3fcef48c);
        assert(r.guardHash == 0xa96d0794176743f7918019fac5f6a8fc6f1475e76b8d72abe1a2c8ac55d0acee);
        assert(r.nativeRetry == 0x4b1139e82c926bc937cebeac14a770dd350a23a9455e4da9906bc0d30b1e7620);
        assert(r.signedRetry == 0x95d39005cb1919128cde0654fd615ddb2f0b510ffad12808921990200971dd6e);
        assert(r.signingDigest == 0x82916223fe6f8c7f63bbb37292716cb8e59048e3c50a8ffa044a95c882a318fe);
        assert(r.nativeCall == 0x98ff49836f41331b144e5d0db1bca12357eccd60f6fff3b4aac68ffd9042a790);
        assert(r.signedCall == 0x2c5762e8276ffb1e3314d6fdb388b97891e6e070e0dca5cdde8e2ba512263ba1);
    }
}

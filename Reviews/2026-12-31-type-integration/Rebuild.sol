// SPDX-License-Identifier: MIT
pragma solidity 0.8.37;

// Disposable test helper. Adapted from TopicListsHistory._generationWith for two fresh stores.
// The resulting index is a candidate only. Never activate it during the replay comparison.
import {NoteTrial} from "./NoteTrial.t.sol";
import {BuildSteps} from "../harness/BuildSteps.sol";
import {IGeneration1, IndexDeploy} from "../harness/IndexDeploy.sol";
import {IndexPlan} from "../harness/IndexPlan.sol";
import {ManifestCopy} from "../harness/ManifestCopy.sol";
import {KernelDeploy} from "../harness/KernelDeploy.sol";
import {IndexDoubleDefaults} from "../harness/doubles/IndexDoubles.sol";
import {IndexReplayDecoder} from "../../src/index/IndexReplayDecoder.sol";
import {PostingStore} from "../../src/index/PostingStore.sol";
import {BitmapStore} from "../../src/index/BitmapStore.sol";
import {RealmIndex} from "../../src/index/RealmIndex.sol";
import {IndexReads} from "../../src/index/IndexReads.sol";
import {FamilyId, TypeId} from "../../src/interfaces/Actions.sol";
import {Coverage} from "../../src/interfaces/Results.sol";

abstract contract Rebuild is NoteTrial {
    function _replay() internal returns (address ix) {
        IndexPlan.Full memory plan;
        plan.hotAbiId = KernelDeploy.HOT_ABI_ID;
        plan.decoder = address(new IndexReplayDecoder());
        plan.postingInitcode = type(PostingStore).creationCode;
        plan.postingFamilies = IndexDeploy.postingFamilies();
        plan.bitmapInitcode = type(BitmapStore).creationCode;
        plan.bitmapFamilies = IndexDeploy.bitmapFamilies();
        plan.readsInitcode = type(IndexReads).creationCode;
        plan.generationInitcode = type(RealmIndex).creationCode;
        plan.units = _units();
        plan.specs = _specs();
        plan.work = IndexDoubleDefaults.workModel();
        plan.topicTypeId = typeIds[T_TOPIC];
        plan.topicWordTypeId = typeIds[T_TOPIC_WORD];
        plan.liveManifest = ManifestCopy.ofLive(address(r.ledger));
        ix = IndexPlan.run(IndexPlan.create(address(r.ledger), plan), plan);
        IGeneration1 candidate = IGeneration1(ix);
        require(candidate.manifestHash() != r.g.index.manifestHash());
        require(candidate.postingStore() != address(r.g.posting));
        require(candidate.bitmapStore() != address(r.g.bitmap));
        BuildSteps.all(candidate, 1);
        require(r.hot.index() == address(r.g.index));
    }

    // Read the candidate itself. Its fallback supplies the generation context to IndexReads.
    // Small fixture lists only. Refuse partial, synthesized or truncated results.
    function _replayPosting(address ix, bytes32 t, uint8 slot, bytes32 key)
        internal
        view
        returns (uint64[] memory entries)
    {
        IGeneration1 candidate = IGeneration1(ix);
        (uint64 high,,, uint64 pubs) = r.hot.counts();
        (uint64 through, uint64 pub, bool gapped) = candidate.progress();
        require(through == high && pub == pubs && !gapped);
        FamilyId family = FamilyId.wrap(F_REFERENCE);
        (Coverage c, uint64 count,,, bool virtualHead) =
            candidate.postingHeadOf(family, TypeId.wrap(t), slot, key);
        require(c == Coverage.COMPLETE && !virtualHead && count <= 512);
        bool synthesized;
        (c, entries, synthesized) = candidate.postingSliceOf(
            family, TypeId.wrap(t), slot, key, 0, 512
        );
        require(c == Coverage.COMPLETE && !synthesized && entries.length == count);
    }
}

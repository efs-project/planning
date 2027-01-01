// Run only in a fresh disposable export. An experimental admission fixture, never a production profile.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
assert(!existsSync('.git'), 'use an export without .git');
const file='src/core/LedgerIngress.sol';
let src=readFileSync(file,'utf8');
assert.equal(createHash('sha256').update(src).digest('hex'),
  '80d4abf3f5517d83a1c20317978484954a960881c8fc3d8ecf4a18e0202a1618');
function edit(from,to){
  assert.equal(src.split(from).length,2,from);
  src=src.replace(from,to);
}
edit('pragma solidity 0.8.37;', 'pragma solidity 0.8.37;\nimport {LabBook} from "../../test/consumer/LabBook.sol";\nimport {ECDSA} from "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";');
edit('    constructor(address signatureStore_) {',`    LabBook public immutable lab = new LabBook(msg.sender);
    constructor(address signatureStore_) {`);
edit('        p.author = msg.sender;',`        lab.legacyAllowed(Keys.principal(msg.sender));
        p.author = msg.sender;`);
edit('        _checkCapabilityForProfile($.capabilities, it.verifierProfile);',`        // Profile 65001 is only an experimental explicit direct call, never a signature.
        bool named = it.verifierProfile == 65001 || it.verifierProfile == 65002;
        if (!named) {
            lab.legacyAllowed(it.principalId);
            _checkCapabilityForProfile($.capabilities, it.verifierProfile);
        }`);
edit('            (it.authorityId != 0 || it.authEpoch != 0)', '            !named && (it.authorityId != 0 || it.authEpoch != 0)');
edit('        _verifyWitness($, it, p, witness);',`        if (named) {
            require(guard.length==0);
            address actor=msg.sender;
            if(it.verifierProfile==65002){
                actor=ECDSA.recover(signingDigest($.domainSeparator,it,p.actionsHash),bytes(witness));
            } else require(witness.length==0);
            p.author=it.author;
            p.principalKind=1;
            p.proofKind=it.verifierProfile==65001 ? 250 : 251;
            p.witness0=it.authorityId;
            p.witness1=lab.useFor(actor,it,actions,p.intentDigest);
        } else _verifyWitness($, it, p, witness);`);
writeFileSync(file,src);

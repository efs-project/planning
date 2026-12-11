# Links and names: design review and parser evidence

**Date:** 2026-12-10
**Status:** independent review integrated; proposal ready for PM/owner discussion, not implementation conformance
**From:** `v2-pm`, Codex, session `links-names-20261210`
**Design:** [[../Designs/efsv2/links-names-and-reference-profiles]]
**Related:** [[2026-12-10-codex-permanent-names-reply]], [[2026-12-10-pm-to-codex-handoff]] §§5–6

#status/review #kind/review #repo/planning #repo/contracts #repo/sdk #repo/client #topic/efsv2

## What Claude can use now

1. The release-facing reply was published first and dispositioned by the PM. The full design now answers the eight-question brief: identity/three carriers, target map, explicit place/entry/member boundary, foreign resources, name/refusal rationale, layers, reversible mounts, and the native guarantee.
2. **Recommend explicit durable links**, such as `~efs/place/clouds/` and `~efs/entry/clouds/readme.txt`, while showing friendly paths. No new restriction or Core kind follows from the longer route. Existing experimental links retain their parser semantics.
3. Display names are **properties selected by the reader's Lens**. Copy canonical words/IDs, not display text. A label-value citation is not a label-author assertion.
4. The [[../Designs/efsv2/system-constitution#Native filesystem and property floor — December draft|constitution addition]] and browsable introduction now reflect B + properties, with bounded native content consumption explicit. Final wording still awaits the matrix's engineering dispositions.
5. `ref/1` supplies a versioned way to carry/link ordinary typed descriptors for members, source scopes, authored-statement citations, live providers and inert action plans. Their exact Type/body profiles remain named follow-up work; this does not freeze a new ABI or claim they are implemented.

## Independent review and corrections

- **Graph/contracts reviewer:** checked child-mark semantics, strict entry targets, reusable carrier identity cascade, reference-index limits and actual content readers. Corrected “follow an entry” to distinguish directories, missing file heads, external descriptors without locators, and ciphertext. See the priority reply for pinned sources.
- **Carrier/prior-art reviewer:** recommended explicit new operation paths instead of a query-only version or trailing-slash target discriminator. Old gateway queries can be ignored; never append a member selector to an old revision route and assume equivalence.
- **URI/name-security reviewer:** identified native URL pre-normalization, statement-versus-text attribution, underspecified incoming/outgoing queries and historical-name/profile handling.
- **Fresh builder reviewer:** asked for an exhaustive target/key compatibility table, the default behavior of a sender's Lens suggestion, and normalized-input handling. After corrections, reread §4 and reported **no important blocker for planning the bounded first SDK slice**. This does not cover implementation, unbuilt descriptor profiles or every future application.

Integrated resolutions:

- Raw parser rejects encoded dot-navigation components; native handlers receiving only a normalized URI identify that received target and cannot claim the original was canonical.
- Strict durable Topic shares use fixed-point words. Human typing has a separate fold-and-validate helper; file names preserve bytes and historical source profiles.
- Every simple `rel` operation has a fixed universe and exhaustive allowed/required keys. Unknown or unused constraints fail, including a property key attached to an entry route.
- Sender `@` is initially a labelled suggestion: recipient's Lens remains active unless accepted for that view. Exact `policy` inspection must use that policy or refuse, never silently replace it.
- A raw label record is value-only. Attribution needs the exact statement locator, subject/key/author and evidence.
- Two URL carriers round-trip structured targets; a gateway needs an explicit supported-equivalence mapping. Unsupported is a useful outcome, not a failed design.

## Bounded experiment

Ran the disposable structural probe below on **Node v26.12.1**, local macOS, 2026-12-10. **71 checks passed:** 24 positive target forms round-tripped native → structured → native and HTTPS-fragment → structured; three prefix/relative forms; 18 negative forms; two byte/decoding distinctions.

This tiny tokenizer is deliberately **not** the EFS SDK or a full normative parser. It does not implement the pinned Unicode fold, Type/admission validation, every name rule, signature verification, query execution, real gateway calls or real app/mount behavior. Positive tokenization of a historical punctuation-bearing name is not authorization to create that name under a newer profile. No product code, wallet, chain or browser window was changed.

### Representative vectors

All IDs below are symbolic in this table; the probe expands exact dummy hexadecimal IDs. Dummy IDs are not registered data.

| Input / transition | Expected result |
|---|---|
| `place/clouds/readme.txt/` versus `entry/clouds/readme.txt` | Distinct typed operations, regardless of availability |
| `entry/readme.txt` | Root's named entry |
| `entry-at/home/A/readme.txt` | Home-anchor entry, not arbitrary Principal truncation |
| Native `efs://11155111/…` ↔ HTTPS `https://host/base/#11155111/…` | Same typed target and query context |
| `~arcade/~efs/place/games/doom/;gallery?lang=zh` | App/View/language hints; target unchanged |
| `@P/~efs/entry/clouds/readme.txt` | Suggested selection only; test parses, does not resolve it |
| `record/R?rel=out` | Declared immutable references only |
| `record/R?rel=in&type=T&field=0` | Exact source-Type/field incoming-reference inventory |
| `place-id/P?rel=property&key=K` | Exact PROPERTY role under effective authors |
| `ref/1?record=R` versus `ref/1?inline=B` | Stored versus inline typed descriptor carrier, not proof of admission |
| `entry/file?key=K`; `place/clouds/?rel=tag&key=K` | Reject unused constraint |
| `revision/V?policy=R`; both `@` and `policy` | Reject incompatible selection |
| Repeated `realm`, missing incoming `type/field`, `at=100`, `ref/2` | Reject / unsupported; no silent downgrade |
| Trailing slash on entry, empty interior segment, malformed UTF-8, decoded slash/backslash | Reject in this probe/profile |
| `x%252Fy` after exactly one decode | Literal `x%2Fy`, never a hierarchy boundary |
| Exact entry names NFC `é` and NFD `e + combining acute` | Distinct byte targets, retained through both carriers |

### Observed generic-parser behavior

Fresh main-agent probes confirmed the reviewer's earlier Node 24.11 observations on Node 26.12.1:

| Input | `new URL` observation |
|---|---|
| `efs://1/~efs/entry/x/%2e%2e/n` | Serializes as `efs://1/~efs/entry/n` |
| `https://example.invalid/#1/~efs/entry/x/%2e%2e/n` | Fragment remains intact |
| `web3://0x<40 hex>:11155111/~efs/v/0x<64 hex>` | `ERR_INVALID_URL` (generic port handling) |
| Same Web3 route with `:1` | Accepted by generic parser; acceptance is not EFS resolution |
| `efs://clouds/` versus `efs:///clouds/` | Both syntactically retained, but authority/path differ; the proposal refuses the first as an EFS chain authority |

No actual chat/autolinker client was driven. Custom-scheme auto-linking, native-handler registration, gateway semantic round trips, IPFS browser hosting and three-OS mount round trips remain untested here. Share HTTPS today; do not advertise an `efs:` handler that is not installed.

## Reproduce the structural probe

Save the following outside the planning vault as an `.mjs` file and run `node <file>`. It uses only Node built-ins, performs no network requests or writes, and uses no production imports. Keeping this source in Markdown preserves the planning vault's no-new-code-file boundary.

<details><summary>Disposable probe source</summary>

```js
import assert from 'node:assert/strict';
const H = '0x' + 'ab'.repeat(32), A = '0x' + 'cd'.repeat(20);
const enc = s => encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
const dec = s => {
  assert.match(s, /^(?:[A-Za-z0-9._~-]|%[0-9A-Fa-f]{2})*$/);
  const d = decodeURIComponent(s);
  assert(!/[\u0000-\u001f\u007f]/u.test(d));
  return d;
};
// Disposable structural tokenizer only: does NOT implement EFS admission,
// the pinned Unicode fold, reference Types, Lens resolution or gateway calls.
function parse(input) {
  let rest, chain;
  if (input.startsWith('efs://')) {
    const m = /^efs:\/\/([1-9][0-9]*|)\/(.*)$/.exec(input); assert(m);
    [, chain, rest] = m;
  } else {
    assert(input.startsWith('https://'));
    const hash = input.indexOf('#'); assert(hash >= 0);
    const outer = new URL(input.slice(0, hash)); assert.equal(outer.protocol, 'https:');
    const m = /^([1-9][0-9]*|)\/(.*)$/.exec(input.slice(hash + 1)); assert(m);
    [, chain, rest] = m;
  }
  const cut = rest.indexOf('?');
  const query = cut < 0 ? '' : rest.slice(cut + 1);
  let path = cut < 0 ? rest : rest.slice(0, cut);
  const params = {};
  if (cut >= 0) {
    assert(query);
    for (const item of query.split('&')) {
      const equal = item.indexOf('='); assert(equal > 0);
      const k = item.slice(0, equal); assert.match(k, /^[A-Za-z0-9_-]+$/);
      assert(!Object.hasOwn(params, k)); params[k] = dec(item.slice(equal + 1));
    }
  }
  let view = null;
  if (path.includes(';')) {
    const pieces = path.split(';'); assert.equal(pieces.length, 2);
    [path, view] = pieces; assert.match(view, /^[A-Za-z0-9_-]+$/);
  }
  let parts = path.split('/'), app = null, lens = null;
  if (parts[0].startsWith('~') && parts[0] !== '~efs') {
    app = parts.shift().slice(1); assert.match(app, /^[A-Za-z0-9_-]+$/);
  }
  if (parts[0].startsWith('@')) {
    lens = parts.shift().slice(1).split(',');
    for (const p of lens) assert.match(p, /^0x[0-9a-f]{64}$/);
  }
  assert.equal(parts.shift(), '~efs');
  const kind = parts.shift();
  const trailing = parts.at(-1) === '';
  if (trailing) { assert(['place','home'].includes(kind)); parts.pop(); }
  assert(parts.every(Boolean));
  parts = parts.map(dec);
  assert(parts.every(x => x !== '.' && x !== '..' && !x.includes('/') && !x.includes('\\')));
  const id = x => assert.match(x, /^0x[0-9a-f]{64}$/);
  if (['record','type','revision','bytes','object','place-id'].includes(kind)) {
    assert.equal(parts.length, 1); id(parts[0]);
  } else if (kind === 'entry') assert(parts.length >= 1);
  else if (kind === 'home') { assert.equal(parts.length, 1); assert.match(parts[0], /^0x[0-9a-f]{40}$/); }
  else if (kind === 'entry-at') {
    assert.equal(parts.length, 3); assert(['place','directory','home'].includes(parts[0]));
    if (parts[0] === 'home') assert.match(parts[1], /^0x[0-9a-f]{40}$/); else id(parts[1]);
  } else if (kind === 'ref') { assert.deepEqual(parts, ['1']); }
  else assert.equal(kind, 'place');
  let permitted = ['realm','lang','x-title'];
  const select = () => { permitted.push('policy'); assert(!(lens && params.policy)); };
  if (params.rel) {
    permitted.push('rel');
    if (params.rel === 'tag') { assert(['place','place-id','home'].includes(kind)); select(); }
    else if (['property','list'].includes(params.rel)) {
      assert(['place','place-id','home','object','record'].includes(kind)); select();
      const required = params.rel === 'property' ? 'key' : 'purpose';
      id(params[required]); permitted.push(required);
    } else if (params.rel === 'out' || params.rel === 'in') {
      assert.equal(kind, 'record'); assert(!lens);
      if (params.rel === 'in') {
        id(params.type); assert.match(params.field, /^(?:0|[1-9][0-9]*)$/); permitted.push('type','field');
      }
    } else assert.fail('unknown relation');
  } else if (['place','place-id','home','entry','entry-at','object'].includes(kind)) select();
  else {
    assert(!lens);
    if (kind === 'ref') {
      assert(Boolean(params.record) !== Boolean(params.inline)); permitted.push('record','inline');
      if (params.record) id(params.record);
      if (params.inline) {
        assert.match(params.inline, /^[A-Za-z0-9_-]+$/);
        const decoded = Buffer.from(params.inline, 'base64url');
        assert.equal(decoded.toString('base64url'), params.inline);
        const obj = JSON.parse(decoded.toString('utf8'));
        assert.deepEqual(Object.keys(obj).sort(), ['body','type']); id(obj.type);
        assert.match(obj.body, /^0x(?:[0-9a-f]{2})*$/);
      }
    }
  }
  for (const k of Object.keys(params)) assert(permitted.includes(k), `unexpected ${k}`);
  if (params.realm) assert.match(params.realm, /^0x[0-9a-f]{40}$/);
  if (params.policy) id(params.policy);
  return {chain, app, lens, kind, parts, view, params};
}
function inner(r) {
  const p = [r.app ? '~' + r.app : null, r.lens ? '@' + r.lens.join(',') : null,
    '~efs', r.kind, ...r.parts.map(enc)].filter(x => x !== null).join('/');
  const q = Object.keys(r.params).sort().map(k => k + '=' + enc(r.params[k])).join('&');
  return p + (['place','home'].includes(r.kind) ? '/' : '') + (r.view ? ';' + r.view : '') + (q ? '?' + q : '');
}
const inline = Buffer.from(JSON.stringify({type:H, body:'0x000102'})).toString('base64url');
const forms = [
  'place/', 'place/clouds/readme.txt/', 'place-id/' + H,
  'entry/readme.txt','entry/clouds/readme.txt','entry/clouds/' + enc('Straße.txt'),
  'entry/clouds/' + enc('e\u0301.txt'),'entry/clouds/' + enc('é.txt'),
  ...['place','directory'].map(k=>'entry-at/'+k+'/'+H+'/readme.txt'),
  'entry-at/home/'+A+'/readme.txt','home/'+A+'/',
  ...['record','type','revision','bytes','object'].map(k=>k+'/'+H),
  'place/clouds/?rel=tag', 'place-id/'+H+'?key='+H+'&rel=property',
  'place-id/'+H+'?policy='+H+'&purpose='+H+'&rel=list',
  'record/'+H+'?rel=out','record/'+H+'?field=0&rel=in&type='+H,
  'ref/1?record='+H,'ref/1?inline='+inline,
];
let checks = 0;
for (const f of forms) {
  const u = 'efs://11155111/~efs/' + f;
  const r = parse(u), n = 'efs://' + r.chain + '/' + inner(r);
  assert.deepEqual(parse(n), r); checks++;
  const s = 'https://example.invalid/ipfs/demo/#' + r.chain + '/' + inner(r);
  assert.deepEqual(parse(s), r); checks++;
}
for (const u of [
  'efs://1/~arcade/~efs/place/games/doom/;gallery?lang=zh',
  'efs://1/@'+H+'/~efs/entry/clouds/readme.txt?realm='+A,
  'efs:///~efs/place/clouds/'
]) { const r = parse(u); assert.deepEqual(parse('efs://'+r.chain+'/'+inner(r)),r); checks++; }
const bad = [
  'efs://clouds/', 'efs://01/~efs/place/clouds/',
  'efs://1/~efs/entry/clouds/readme.txt/', 'efs://1/~efs/entry//readme.txt',
  'efs://1/~efs/entry/x/%2e%2e/n', 'efs://1/~efs/entry/%FF',
  'efs://1/~efs/entry/x%2Fy', 'efs://1/~efs/entry/x%5Cy',
  'efs://1/~efs/entry/file?realm='+A+'&realm='+A,
  'efs://1/~efs/entry/file?key='+H,
  'efs://1/~efs/place/clouds/?rel=tag&key='+H,
  'efs://1/~efs/record/'+H+'?rel=in',
  'efs://1/~efs/record/'+H+'?rel=out&policy='+H,
  'efs://1/~efs/revision/'+H+'?policy='+H,
  'efs://1/@'+H+'/~efs/place/clouds/?policy='+H,
  'efs://1/~efs/place/clouds/?at=100',
  'efs://1/~efs/ref/2?record='+H,
  'efs://1/~efs/ref/1?record='+H+'&inline='+inline
];
for (const u of bad) { assert.throws(()=>parse(u)); checks++; }
assert.equal(dec('x%252Fy'), 'x%2Fy'); checks++;
assert.notDeepEqual(parse('efs://1/~efs/entry/'+enc('é')), parse('efs://1/~efs/entry/'+enc('e\u0301'))); checks++;
console.log(JSON.stringify({node:process.version, positiveForms:forms.length, negativeForms:bad.length, structuralChecks:checks,
  limitation:'Structural probes only, not EFS validation or implementation conformance'},null,2));
for (const u of [
  'efs://1/~efs/entry/x/%2e%2e/n',
  'https://example.invalid/#1/~efs/entry/x/%2e%2e/n',
  'web3://'+A+':11155111/~efs/v/'+H,
  'web3://'+A+':1/~efs/v/'+H,
  'efs://clouds/', 'efs:///clouds/'
]) { try { console.log(JSON.stringify({input:u, browserURL:new URL(u).href})); }
  catch(e) { console.log(JSON.stringify({input:u,error:e.code})); } }
```

</details>

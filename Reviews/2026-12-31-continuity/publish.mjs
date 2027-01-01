// Synthetic source only. The cold reader gets no writer, participant keys
// or expected answers. Ed25519 signs lab observations, never EFS actions.
import { generateKeyPairSync, sign, createHash } from 'node:crypto'
const hex = b => b.toString('hex'), raw = s => Buffer.from(s,'hex')
const K = b => createHash('keccak-256').update(b).digest()
const sha = b => hex(createHash('sha256').update(b).digest())
const H = (domain,...rest) => hex(K(Buffer.concat([K(Buffer.from(domain)), ...rest])))
const u = n => (n < 128 ? Buffer.of(n) : Buffer.concat([Buffer.of(128+n%128),u(Math.floor(n/128))]))
const s = x => hex(u(Buffer.byteLength(x))) + hex(Buffer.from(x))
const json = x => Buffer.from(JSON.stringify(x))
const f = (i,name,shape) => hex(u(i))+s(name)+s(name)+'000000'+shape
const text = '050000', source='demo/realm-1/main', exact=t=>'090101'+t
const defs=[], records=[]
function law(name,fields) {
  const d='02'+s(name)+'20'+hex(u(fields.length))+fields.join('')+'00'
  const type=H('efs/type/2',raw(d))
  defs.push({type,d})
  return type
}
function write(type,body) {
  const id=H('efs/record/1',raw(type),K(raw(body)))
  records.push({type,body,id})
  return id
}
const W=law('work',[f(1,'document',text)])
const D=law('graphic',[f(1,'sha256','042021'),f(2,'bytes','0208')])
const I=law('inventory',[f(1,'uses','2301002002'+f(1,'role',text)+f(2,'graphic',exact(D)))])
const E=law('edition',[f(1,'work',exact(W)),f(2,'parent','22090100'),f(3,'text',text),f(4,'inventory',exact(I))])
const work=write(W,s('public guide 012'))
// Identical title, body and asset name. Roles occur in document order.
const article='Chicago paths\nStart ![map](map.svg)\nTurn ![map](map.svg)'
function version(direction,parent) {
  const image=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><text x="5" y="20">'+direction+'</text></svg>')
  const digest=sha(image), length=image.length
  const graphic=write(D,'20'+digest+length.toString(16).padStart(16,'0'))
  const inventory=write(I,'02'+s('start')+graphic+s('turn')+graphic)
  const edition=write(E,work+(parent?'01'+parent:'00')+s(article)+inventory)
  return {image:hex(image),digest,length,graphic,inventory,edition}
}
const a=version('East'), b=version('West',a.edition)
const C=law('caption',[f(1,'edition',exact(E)),f(2,'locale',text),f(3,'caption',text)])
const caption=write(C,a.edition+s('es')+s('Hacia el este'))
const keys = {}, pub={}
for(const actor of ['venue','device','club','council']) {
  const pair=generateKeyPairSync('ed25519')
  keys[actor]=pair.privateKey
  pub[actor]=hex(pair.publicKey.export({type:'spki',format:'der'}))
}
const freshEditor=process.argv[2] // public verification key of a separate writer
const signed=(actor,kind,value)=>{
  const data=json([source,kind,value])
  return {bytes:hex(data),signature:hex(sign(null,data,keys[actor]))}
}
const fact=(kind,value)=>signed('venue',kind,value)
const citation={source,record:a.edition,issuance:4}
const rule='exercise/1: author post via device; edit via current editor; apply group choice separately'
const effects=['PUBLISH',a.edition,a.inventory]
const request=signed('device','request',['Alice',1,effects])
const principalAddress='0x'+'24'.repeat(20) // fixture account, unrelated to the device key
const facts={
  authored:fact('author list',['J',principalAddress,'Alice',1,[[4,a.edition]]]),
  registry:fact('registry',defs.map(x=>x.type)),
  registrationA:fact('registered before A',[W,D,I,E]),
  receipt:fact('receipt',[4,'Alice',effects,sha(json(request))]),
  route:fact('route',[4,sha(json(request)),sha(Buffer.from(rule)),'device','POST','accepted']),
  admissionB:fact('correction',[7,'Editor',b.edition,a.edition,b.inventory]),
  start:fact('control/1',[1,'Alice','initial','device']),
  middle:fact('control/2',[2,'Alice','withdraw device','interim']),
  end:fact('control/3',[3,'Alice','editor',freshEditor]),
  head:fact('current',[work,b.edition,2,3,'main edit',freshEditor]),
  caption:fact('later',[11,caption]),
}
for (const [group,edition,at] of [['club',a.edition,5],['council',b.edition,8]]) {
  const terms=[group,work,edition,1,0,'choose']
  const mandate=signed(group,'approve',terms)
  facts[group]=fact('applied',[at,...terms,1,sha(json(mandate))])
  facts[group+'Mandate']=mandate
}
// Scope at J covers the two model recipes. Only one useful later response.
// No keeper list or preferred locator is placed in the citation.
const rows=Array.from({length:33},(_,i)=>({
  ordinal:i+1,digest:a.digest,length:a.length,kind:i===16?'external':'content',
  locator:'location-'+(i+1)
}))
const alternate={ordinal:1,digest:b.digest,length:b.length,kind:'external',locator:'new-map'}
const files={ [rows[16].locator]:a.image,[rows[1].locator]:b.image,[alternate.locator]:b.image }
facts.locations= fact('locations',['J',a.digest,rows.length,sha(json(rows)),['content','external']])
facts.locationsB=fact('other locations',['J',alternate])
// The source signs one complete miniature timeline, including changes
// with no publication. Only the exercise gives it this power.
const slots=['registry','registrationA','start','receipt','route','club','middle',
  'admissionB','council','end','caption','head','locations','locationsB']
const timeline=order=>fact('order',order.map(k=>[k,sha(json(facts[k]))]))
facts.timeline=timeline(slots)
const swapped=[...slots]
;[swapped[3],swapped[6]]=[swapped[6],swapped[3]]
const crossed=timeline(swapped)
// Two distinguishable inputs for an intentionally narrow public export.
// No directory walk. Never copy sidecars, prior selection catalogs or paths.
function select(library) {
  const {guide,observations,locators,deliveries}=library
  return {defs:guide.defs,records:guide.records,request:guide.request,rule:guide.rule,
    facts:observations,rows:locators,files:deliveries}
}
const library={guide:{defs,records,request,rule},observations:facts,locators:rows,deliveries:files}
const control=select(library)
const other=select({...library,unselected:{name:'unused sample',body:'fictional private draft'}})
if(!json(control).equals(json(other))) throw Error('scope changed')
// A narrow projection over original public inputs, handed to a simulated
// independent checkpoint service before the reader ever opens the copy.
function witness(p) {
  return {source,issuance:hex(json(citation)),signer:hex(json([pub.device,pub.venue])),
    definition:hex(json([p.defs.slice(0,4),facts.registrationA])),
    rule:hex(Buffer.from(p.rule)),body:hex(json(p.records[3])),
    dependency:hex(json(p.records.slice(0,3))),asset:p.files['location-17'],
    route:hex(json([facts.start,p.request,p.facts.route])),receipt:hex(json(p.facts.receipt))}
}
if(!json(witness(control)).equals(json(witness(other)))) throw Error('renewal scope changed')
process.stdout.write(JSON.stringify({trust:{source,pub,citation},archive:control,crossed,witness:witness(control)}))

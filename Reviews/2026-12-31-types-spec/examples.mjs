// Fixture producer. Web-platform primitives only. Supply Ethereum Keccak-256 on Uint8Array.
export function examples(keccak) {
  const hex = x => Array.from(x, n=>n.toString(16).padStart(2,'0')).join('')
  const raw = x => Uint8Array.from(x.match(/../g)??[], n=>parseInt(n,16))
  const K = x => hex(keccak(raw(x)))
  const str = x => hex(new TextEncoder().encode(x))
  const H = (label,x='') => K(K(str(label))+x)
  const U = n => n < 128 ? hex([n]) : hex([128+n%128])+U(Math.floor(n/128))
  const B = x => U(x.length/2)+x, S = x => B(str(x))
  const key = n => n.toString(16).padStart(64,'0')
  const struct = fields => '20'+U(fields.length)+fields.join('')
  const f = (id,lineage,node,meaning=lineage,meta=['','','']) =>
    U(id)+S(lineage)+S(meaning)+meta.map(S).join('')+node
  const ref = (...alts) => '09'+U(alts.length)+alts.map(a=>a==='self'?'00':'01'+a).sort().join('')
  const text = '050000', list = '230000', set = '240000'
  const types=[],records=[],rules=[],bad=[]
  function law(name, concept, fields, program='00') {
    const d = '02'+S(concept)+struct(fields)+program, type = H('efs/type/2',d)
    types.push({name,d,type})
    return type
  }
  function value(name,type,body,edges=[]) {
    const record=H('efs/record/1',type+K(body))
    records.push({name,type,body,record,edges:edges.map(([path,target,kind=1],ordinal)=>({ordinal,path,kind,target}))})
    return record
  }
  const label = f(1,'text',text,'literal text')
  const tag = law('Tag','tag',[label])
  const a=value('tag-A',tag,S('A')), b=value('tag-B',tag,S('B'))
  const one = law('Note/1','note',[label])
  const opt = f(2,'category','22'+text)
  const two = law('Note/2','note',[label,opt])
  const fork = law('Note/2 finance','note',[label,f(2,'amount','0208','amount',['payment','cent','USD'])])
  const city = S('Chicago')
  const r1 = value('one',one,city)
  const r2 = value('omitted',two,city+'00')
  value('empty',two,city+'0100')
  value('present',two,city+'01'+S('travel'))
  const rf = value('finance',fork,city+key(0).slice(-16))
  const parent = (...alts)=>f(3,'parent','22'+ref(...alts))
  const tags = f(4,'tags',list+ref(tag))
  const v3 = law('Note/3','note',[label,opt,parent(two,'self'),tags])
  const chain = [a,a,a,a,a,a,a,a,a]
  function note(name,t,p,items) {
    const arr = p ? [['02010303',p]] : []
    return value(name,t,city+'00'+(p?'01'+p:'00')+U(items.length)+items.join(''),
      arr.concat(items.map((v,i)=>['02010404'+U(i),v])))
  }
  const r3 = note('nine repeated',v3,r2,chain)
  note('a b',v3,r3,[a,b])
  note('b a',v3,r3,[b,a])
  note('no parent',v3,null,[])
  const merged = alts=>[label,opt,parent(...alts),tags]
  const merge = law('Note/4 merge','note',merged([fork,v3,'self']))
  const reverse = law('Note/4 reverse input','note',merged(['self',v3,fork]))
  if(merge!==reverse) throw Error('set order')
  types.pop() // a registry holds one copy
  note('merge from finance',merge,rf,[])
  note('merge from three',merge,r3,[])
  const clocks = ['ms','s'].map(u=>law('Clock '+u,'clock',[f(1,'time','0208','duration',['time',u,'duration'])]))
  for (const t of clocks) value('same number '+t.slice(0,4),t,'00000000000003e8')
  const specimen = law('Specimen','branch',[
    f(1,'flag','01'),f(2,'signed','0302'),f(3,'raw','040103'),f(4,'width','0602'),
    f(5,'color','070201'+S('red')+'8001'+S('blue')),f(6,'opaque','08'),
    f(128,'branch','210201'+S('title')+text+'02'+S('linked')+
      struct([f(1,'links',set+ref(tag))]))])
  const pre = '01ffff01aa00018001'+a
  const sorted = [a,b].sort()
  value('choice',specimen,pre+'0202'+sorted.join(''),sorted.map((v,i)=>['040180010202010105'+U(i),v]))
  value('bom',specimen,pre+'01'+S('\ufeff🪶'))
  const family = law('Family','efs.family.1',[
    f(1,'anchor','0a'),f(2,'member','0a'),f(3,'predecessors',set+'0a'),f(4,'retired','01')])
  const prev=[fork,v3].sort()
  value('family claim',family,one+merge+'02'+prev.join('')+'00',
    [['010101',one,2],['010102',merge,2],...prev.map((v,i)=>['02010305'+U(i),v,2])])
  const game = law('Game','game',[label])
  const chess=value('Chess',game,S('Chess')), go=value('Go',game,S('Go'))
  const review=law('Review','review',[f(1,'game',ref(game)),label.replace(/^01/,'02')])
  for (const [title,g] of [['Chess A',chess],['Chess B',chess],['Go A',go]])
    value(title,review,g+S(title),[['010101',g]])
  // Returns a single ABI true word. Tests artifact identity only.
  const bytes='0101'+S('constant accept')+B('')+S('none')+B('600160005260206000f3')
  const rule=H('efs/admit/1',bytes)
  rules.push({bytes,key:rule})
  const programmable=law('Program','note',[label],'01'+rule)
  value('program body',programmable,city)
  const wrong = (type,body,error='MALFORMED')=>bad.push({type,body,error})
  for (const body of ['','8000','01ff','02c080','03eda080','04f4908080',city+'00']) wrong(one,body)
  wrong(two,city+'02')
  wrong(v3,city+'0001'+r1+'00','INVALID')
  wrong(v3,city+'0001'+key(987)+'00','UNKNOWN')
  wrong(v3,city+'0001'+r2+'09'+a.repeat(8)+r2,'INVALID')
  wrong(specimen,pre+'0202'+sorted.toReversed().join(''))
  wrong(specimen,pre+'0202'+a+a)
  wrong(specimen,'02'+pre.slice(2)+'0200')
  wrong(specimen,pre+'03','INVALID')
  wrong(family,one+key(0)+'0000')
  const invalidD = fields=>'02'+S('bad')+struct(fields)+'00'
  for (const d of [invalidD([label,label]),invalidD([opt,label]),invalidD([f(1,'p','0900')]),
    invalidD([f(1,'q','090201'+tag+'00')]),invalidD([f(1,'q','09020000')]),
    invalidD([f(1,'q','0200')]),invalidD([f(1,'q','050202')]),
    invalidD([f(1,'q','ff')]),types[0].d+'00'])
    bad.push({d,error:'MALFORMED'})
  bad.push({d:'03',error:'UNSUPPORTED'})
  const c='01'+S('current review')+game+'01'+review+'01'+'0000'
  const statement=H('efs/statement/1',c), purpose=H('efs/checked/1')
  const position=H('efs/position/1',purpose+chess+statement)
  const principal=key(42)
  const coordinates={c,statement,purpose,principal,subject:chess,position,
    binding:H('efs/binding/1',principal+position),familyPurpose:H('efs/family/1')}
  // Same C1 subject predicate, broader target field, three valid Records.
  const mixed=law('Mixed','review with alternatives',[f(1,'item',ref(game,tag)),label.replace(/^01/,'02')])
  for(const [title,id] of [['mixed chess',chess],['mixed go',go],['mixed tag',a]])
    value(title,mixed,id+S(title),[['010101',id]])
  const uc='01'+S('mixed review')+game+'01'+mixed+'01'+'0000'
  const us=H('efs/statement/1',uc), up=H('efs/position/1',purpose+chess+us)
  const union={...coordinates,c:uc,statement:us,position:up,binding:H('efs/binding/1',principal+up)}
  const branch=n=>'0'+n+S(n===1?'machine':'payment')+struct([f(1,n===1?'repair':'invoice',
    '050100',n===1?'work performed':'payment line')])
  const views=law('Views','choice paths',[f(1,'detail','2102'+branch(1)+branch(2))])
  const machine=value('repair',views,'01'+S('Valve 17'))
  const payment=value('invoice',views,'02'+S('Valve 17'))
  wrong(views,'0100','INVALID')
  bad.push({bytes:'02',error:'UNSUPPORTED'},{bytes:'0100',error:'MALFORMED'},
    {d:invalidD([f(1,'q','0201','q',['time','ms',''])]),error:'MALFORMED'})
  return {types,records,rules,coordinates,union,projection:{views,machine,payment},bad}
}

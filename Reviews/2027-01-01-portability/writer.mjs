// Writer for synthetic T2 fixtures. No SDK, RPC, signatures or installed rules.
// Hex in this packet is lowercase without 0x. Seeds are deterministic test data.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const K = s => createHash('keccak-256').update(Buffer.from(s,'hex')).digest('hex')
const ascii = s => Buffer.from(s,'utf8').toString('hex')
const H = (label, s) => K(K(ascii(label)) + s)
const key = n => BigInt(n).toString(16).padStart(64,'0')
const U = n => n < 128 ? n.toString(16).padStart(2,'0') : (128+n%128).toString(16)+U(Math.floor(n/128))
const B = h => U(h.length/2)+h
const S = s => B(ascii(s))
const types = [], records = []
function type(concept,fields) {
  const d = '02'+S('trial.portability.1.'+concept)+'20'+U(fields.length)+fields.map(
    ([label,op],i)=>U(i+1)+S(label)+S(label)+'000000'+op).join('')+'00'
  const id = H('efs/type/2',d)
  types.push({concept,d,id})
  return id
}
function record(type,body) {
  const id = H('efs/record/1',type+K(body))
  records.push({type,body,id})
  return id
}
const ref = t => '090101'+t
const seed = [['seed','08']]
const file = type('file',seed)
const work = type('work',seed)
const collection = type('collection',seed)
const edition = type('file-edition',[['object',ref(file)],['parent','22090100'],['text','050000']])
const quote = type('quotation',[['source',ref(edition)]])
const fork = type('derived-file',[['newRoot',ref(edition)],['source',ref(edition)]])
const snapshot = type('collection-snapshot',[['object',ref(collection)],['parent','22090100'],['items','230000'+ref(edition)]])
const declared = type('declaration',[['principalWord','08'],['salt','08']])
const existing = type('declared-edition',[['subject','08'],['parent','22090100'],['text','050000']])
const name = type('name',[['literal','05018002']])
const X=record(file,key(1)), Y=record(file,key(2)), W=record(work,key(1)), L=record(collection,key(1))
const rev = (x,p,s,t=edition) => record(t,x+(p?'01'+p:'00')+S(s))
const A=rev(X,null,'Lake'), B2=rev(X,A,'Lake and station'), N=rev(X,B2,'Lake, station and ramp')
const S2=rev(X,B2,'Lake and revised station'), N2=rev(X,N,'Lake, station, ramp and lift')
const R=rev(X,null,'Unrelated root'), F=rev(Y,null,'Lake and station')
const Q=record(quote,B2), link=record(fork,F+B2)
const I=record(snapshot,L+'00'+U(3)+A+B2+A), J=record(snapshot,L+'01'+I+U(3)+A+A+B2)
const principal=key(42), salt=key(7)
const subject=H('efs/subject/1',principal+salt)
const Z=record(declared,principal+salt)
const AZ=rev(subject,null,'Lake',existing), BZ=rev(subject,AZ,'Lake and station',existing)
const NZ=rev(subject,BZ,'Lake, station and ramp',existing)
const SZ=rev(subject,BZ,'Lake and revised station',existing)
const Name=record(name,S('Guide.md'))
// A new reader can name the old Type explicitly while keeping SELF.
const next=type('file-edition-2',[['object',ref(file)],['parent','2209020001'+edition],
  ['text','050000'],['subtitle','22050000']])
const group=type('catalogue',[['work',ref(work)],['edition',ref(edition)]])
const credits=type('remix-credits',[['output',ref(edition)],['sources','230100'+ref(edition)]])
const influence=type('influence',[['inspiration',ref(edition)],['output',ref(edition)],['reason','050100']])
const contest=type('disagreement',[['claim',ref(influence)],['reason','050100']])
const V=record(next,X+'01'+N2+S('Lake and accessible transit')+'00')
const Y2=record(file,key(3)), W2=record(work,key(2))
const M=rev(Y2,null,'The ramp went to the station')
const C=record(credits,M+U(2)+N+S2)
const Calt=record(credits,M+U(1)+N)
const G=record(influence,F+M+S('Similar phrasing in the station caption'))
const T=record(contest,G+S('The caption also appears in the common source'))
const gN=record(group,W+N),gS=record(group,W+S2),gF=record(group,W+F)
const gF2=record(group,W2+F),gM=record(group,W2+M)
const fixture={types,records,keys:{X,Y,W,L,A,B:B2,N,S:S2,N2,R,F,Q,link,I,J,Z,AZ,BZ,NZ,SZ,Name,V,Y2,W2,M,C,Calt,G,T,gN,gS,gF,gF2,gM},subject}
const bytes = JSON.stringify(fixture,null,2)+'\n'
if(process.argv.includes('--check'))assert.equal(readFileSync(new URL('./vectors.json',import.meta.url),'utf8'),bytes)
else process.stdout.write(bytes)

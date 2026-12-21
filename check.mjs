import fs from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {pathToFileURL} from 'node:url'
const read=p=>fs.readFileSync(p,'utf8')
const stored={last:'s5',marks:{s5:true},levels:{s5:3},checks:{nov1:true},extra:[{id:'u1',custom:true,name:'Тест'}],courses:[{id:'c1',groups:[]}]}
let saved=JSON.stringify(stored)
const localStorage={getItem(k){assert.equal(k,'fiit1');return saved},setItem(k,v){assert.equal(k,'fiit1');saved=v}}
const context=vm.createContext({localStorage,document:{querySelector:()=>({})},fetch:async p=>({ok:true,json:()=>JSON.parse(read('dist/'+p))}),console})
for(const [,p] of read('dist/index.html').matchAll(/script src="([^"]+)"/g)){
  if(p.endsWith('start.js'))continue
  new vm.Script(read('dist/'+p),{filename:pathToFileURL('dist/'+p).href,importModuleDynamically:vm.constants.USE_MAIN_CONTEXT_DEFAULT_LOADER}).runInContext(context)
}
await vm.runInContext('loadCatalog()',context)
const data=vm.runInContext('save(); ({base,pdfs,samples,files,questions,hints,topics,courses,extra})',context)
assert.deepEqual(JSON.parse(saved),stored)
assert.equal(data.courses[1].id,'c1')
const {base,pdfs,samples,files,questions,hints,topics,extra}=data
assert.equal(base.groups.pop()[1][0].id,'u1')
const lessons=base.groups.flatMap(g=>g[1]),ids=new Set(lessons.map(l=>l.id))
assert.equal(ids.size,lessons.length)
assert.equal(questions.length,hints.length)
for(const topic of Object.values(topics))if(topic)assert(ids.has(topic))
let count=0
for(const x of lessons){
  assert(x.name&&x.id&&x.intro&&x.q&&x.answer)
  assert(!extra(x).includes('undefined</'))
  if(x.pic)assert(fs.existsSync('dist/refs/'+x.pic+'.png'))
  if(x.source!=null)assert(fs.existsSync('dist/refs/'+x.source+'.pdf'))
  if(!x.run)continue
  for(let n=0;n<50;n++){
    const a=Array.from({length:n%17},(_,j)=>(n*j*31+17-j)%13),expected=[...a].sort((a,b)=>a-b)
    x.run(a,()=>{},(i,j)=>{[a[i],a[j]]=[a[j],a[i]]},(i,v)=>a[i]=v)
    assert.deepEqual(a,expected,x.name)
    count++
  }
}
if(process.argv[2])assert.deepEqual(JSON.parse(JSON.stringify({base,pdfs,samples,files,questions,hints})),JSON.parse(read(process.argv[2])))
console.log('OK',lessons.length,'lessons,',questions.length,'cards,',count,'runs, local progress')
const readingData=vm.runInContext('({glossary,relatedIds,annotate,outline})',context)
for(const entry of readingData.glossary)assert(ids.has(entry.id),entry.name)
for(const lesson of lessons){
 const links=readingData.relatedIds(lesson)
 assert(links.size,lesson.name)
 for(const target of links)assert(ids.has(target))
 const seen=new Set()
 for(const paragraph of [lesson.intro,lesson.example,...lesson.depth.map(pair=>pair[1])]){
   if(paragraph)readingData.annotate({textContent:paragraph},seen)
 }
}
console.log(readingData.glossary.length,'terms, links verified')
const toolsQA=vm.runInContext('({bank,makeTicket,explainCpp,buildSteps,faults})',context)
let rows=0
for(const x of lessons.filter(x=>x.run)){
 x.code.split('\n').forEach((_,i)=>{assert(toolsQA.explainCpp(x.code,i));rows++})
}
const deck=toolsQA.bank()
assert(deck.every(x=>x.q&&x.a&&x.follow&&x.solution))
assert.equal(new Set(toolsQA.makeTicket(deck,10).keys).size,10)
console.log(rows,'C++ lines,',deck.length,'questions')
vm.runInContext(`
  practiceDialog=()=>{}
  c=base; l=all(base)[0];g=base.groups[0]
  startTicket(bank(),3)
  for(const grade of [0,1,2]){
    practiceAction('phase'); practiceAction('phase'); practiceAction('grade',String(grade))
  }
  if(pool('weak').length!==2)throw Error('weak queue')
  practiceAction('again')
  if(db.ticket.keys.length!==2)throw Error('repeat')
  for(let i=0;i<faults.length;i++){
    beginBuild(i)
    for(let n=0;n<16 && buildState.index<buildState.plan.length;n++){
      if(!buildState.fixed&&buildState.plan[buildState.index]===faults[i][1])buildAction('repair',String(i))
      else buildAction('buildNext')
    }
    if(buildState.index!==buildState.plan.length)throw Error('build plan')
  }
`,context)

const base={groups:[]}
let exam,pdfs,samples,files,questions,hints,topics
async function loadCatalog(){
  const root='courses/algorithms/'
  async function read(path){
    const response=await fetch(root+path+'.json')
    if(!response.ok) throw Error(path)
    return response.json()
  }
  const [index,refs,cards]=await Promise.all([
    read('index'),read('references'),read('exam/cards')
  ])
  async function loadLesson([id,path]){
    const lesson=await read(path)
    if(id!==lesson.id) throw Error(path)
    if(lesson.simulator){
      lesson.run=(await import('../simulators/'+lesson.simulator+'.js')).default
      delete lesson.simulator
    }
    return lesson
  }
  const groups=await Promise.all(index.groups.map(async ([name,entries])=>
    [name,await Promise.all(entries.map(loadLesson))]))
  Object.assign(base,index,{groups})
  if(db.extra.length) base.groups.push(['Мои материалы',db.extra])
  exam=all(base).find(x=>x.id==='exam')
  ;({pdfs,samples,files}=refs)
  questions=cards.map(x=>x.question)
  hints=cards.map(x=>x.answer)
  topics=Object.fromEntries(cards.map((x,i)=>[i+1,x.lesson]))
}

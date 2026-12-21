const routes=[
 's11 s0 s12 s3 s13 s10 s8 inv','s1 s2 s14 binary s4 s9 inv',
 'rec s5 s6 s7 s15 cost','s16 s17 inv parallel','cost inv binary rec parallel',
 'ptr mem compile files git','compile files cmake targets bat linux',
 'unit gtest link setup lab bench linux','lab setup targets link bench','exam cost rec inv'
].map(s=>s.split(' '))
const returnTrail=[]
function relatedIds(x){
 const ids=new Set()
 for(const path of routes){
   const i=path.indexOf(x.id)
   if(i>=0)for(const id of [path[i-1],path[i+1]])if(id)ids.add(id)
 }
 return ids
}
function annotate(p,seen){
 const text=p.textContent, matches=[]
 glossary.forEach((entry,index)=>{
   if(seen.has(index))return
   for(const hit of text.matchAll(entry.re))matches.push({start:hit.index,word:hit[0],index})
 })
 let pos=0,html=''
 for(const {start,word,index} of matches.sort((a,b)=>a.start-b.start||b.word.length-a.word.length)){
   if(start<pos||seen.has(index))continue
   html+=esc(text.slice(pos,start))+btn('term:'+index,null,glossary[index].name,esc(word),'term')
   pos=start+word.length
   seen.add(index)
 }
 if(pos)p.innerHTML=html+esc(text.slice(pos))
}
function lessonLink(id){
 const target=courses.flatMap(all).find(x=>x.id===id)
 return target&&target!==l?btn('related:'+id,'book',target.name,esc(target.name),'readingLink'):''
}
function reading(){
 const seen=new Set()
 for(const p of document.querySelectorAll('article .intro, #content > p:not([hidden]), .study p'))annotate(p,seen)
 if(tab)return
 const ids=relatedIds(l)
 for(const i of seen)ids.add(glossary[i].id)
 if(l.custom)for(const x of all(c))if(x!==l)ids.add(x.id)
 const links=[...ids].map(lessonLink).filter(Boolean).slice(0,4)
 if(links.length)$('#content').insertAdjacentHTML('beforeend','<section class="related"><h2>По теме</h2>'+links.join('')+'</section>')
}
function dictionary(query=''){
 modal('Словарь','<input type="search" placeholder="Термин или определение" aria-label="Найти термин"><div class="list"></div>')
 const input=dlg.querySelector('input'), list=dlg.querySelector('.list')
 input.value=query
 input.oninput=()=>{
   const q=input.value.trim().toLowerCase()
   list.innerHTML=glossary.map((x,i)=>({...x,i})).filter(x=>(x.name+' '+x.definition).toLowerCase().includes(q))
    .sort((a,b)=>a.name.localeCompare(b.name,'ru')).map(x=>btn('term:'+x.i,null,x.name,esc(x.name))).join('')||'<p>Совпадений нет</p>'
 }
 input.oninput()
}
let lookup=''
function definition(i){
 lookup=dlg.querySelector('input[type=search]')?.value||''
 const x=glossary[i]
 dlg.close()
 modal(esc(x.name),'<p>'+esc(x.definition)+'</p>'+lessonLink(x.id)+btn('terms','book','Все термины','Все термины','muted'))
}
function outline(){
 const tabs=[...document.querySelectorAll('.tabs button')]
 let html=btn('jump:top',null,'Начало урока','Начало урока')
 if(l.run)html+=btn('jump:chart',null,'Визуализация','Визуализация')
 html+=btn('jump:0',null,tabs[0].textContent,tabs[0].textContent)
 const titles=l.custom?[]:[...(l.article?[]:['Разбор на примере']),...l.depth.map(pair=>pair[0]),...(l.notes?['Построчный разбор']:[])]
 titles.forEach((t,i)=>html+=btn('jump:h'+i,null,t,esc(t),'subitem'))
 if(l.check)html+=btn('jump:check',null,'Чек-лист','Чек-лист')
 if(l===exam)for(let i=0;i<questions.length;i+=10)html+=btn('jump:q'+i,null,questions[i],'Вопросы '+(i+1)+'–'+Math.min(i+10,questions.length))
 tabs.slice(1).forEach((b,i)=>html+=btn('jump:'+(i+1),null,b.textContent,b.textContent))
 html+=btn('jump:end',null,'Прогресс','Прогресс')
 modal('В этом уроке','<div class="list outlineList">'+html+'</div>')
}
function jump(v){
 dlg.close()
 if(v==='top')return scrollTo(0,0)
 const direct={chart:'.chart',end:'.bottom'}
 if(direct[v])return $(direct[v]).scrollIntoView({block:'center'})
 const next=/^\d+$/.test(v)?Number(v):0
 if(tab!==next){tab=next;content()}
 let el=$('.tabs')
 if(v.startsWith('h'))el=document.querySelectorAll('#content h2')[+v.slice(1)]
 if(v.startsWith('q'))el=document.querySelectorAll('#content .fold')[+v.slice(1)]
 if(v==='check')el=$('#content label')
 el?.scrollIntoView({block:'start'})
}
function openRelated(id){
 returnTrail.push({id:l.id,tab,y:scrollY,step,draft:$('#content textarea')?.value})
 show(id)
}
function resumeLesson(){
 const old=returnTrail.pop()
 show(old.id)
 if(l.run){step=Math.min(old.step,frames.length-1);draw()}
 tab=old.tab;content()
 if(old.draft&&$('#content textarea'))$('#content textarea').value=old.draft
 scrollTo(0,old.y)
}

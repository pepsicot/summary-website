function practiceDialog(title,html){
 stop()
 document.body.classList.remove('open')
 if(!dlg.open)modal(title,html)
 else dlg.innerHTML='<div class="row"><h2>'+title+'</h2>'+sp+btn('close','x','Закрыть')+'</div>'+html
 dlg.scrollTop=0
}
const act=(id,text,cls='outline')=>btn(id,null,text,esc(text),cls)
function bank(){
 const units=all(base).filter(x=>!x.custom&&x!==exam)
 return [...units.map(x=>({key:x.id,id:x.id,q:x.q,a:x.answer,follow:'Разбери на примере тему «'+x.depth[0][0]+'».',solution:x.depth[0][1]})),
 ...questions.map((q,i)=>{
 const unit=units.find(x=>x.id===topics[i+1])
 const other=i===22?23:22
 return {key:'card'+i,id:unit?.id||'exam',q,a:hints[i],follow:unit?.q||questions[other],solution:unit?.answer||hints[other]}
 })]
}
function pool(mode){
 return bank().filter(x=>mode==='weak'?db.ratings?.[x.key]?.grade<2:mode==='all'||mode==='cards'&&x.key.startsWith('card')||mode==='lessons'&&!x.key.startsWith('card')||mode==='group'&&g[1].some(y=>y.id===x.id))
}
function defense(){
 let weak=pool('weak')
 practiceDialog('Устная защита','<p>Ответь вслух на основной и дополнительный вопросы. Затем сравни ответ с разбором и оцени себя.</p>'+
 (db.ticket?act('continue','Продолжить билет · '+db.ticket.done.length+' из '+db.ticket.keys.length,'primary'):'')+
 '<label>Темы <select id="scope"><option value="all">Весь курс</option><option value="cards">Вопросы преподавателя</option><option value="lessons">По урокам</option>'+(pool('group').length?'<option value="group">'+esc(g[0])+'</option>':'')+'</select></label><label>Вопросов в билете <select id="amount"><option>3</option><option>5</option><option>10</option><option>1</option></select></label><div class="row tools">'+act('ticket','Новый билет','primary')+(weak.length?act('repeat','Повторить сложные · '+weak.length):'')+'</div><h2>Нужно повторить</h2>'+(weak.length?weak.map(x=>act('retry:'+x.key,x.q,'readingLink')).join(''):'<p>Здесь появятся вопросы с оценками «Не знаю» и «Неуверенно».</p>'))
}
function makeTicket(items,n){
 for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}
 const sorted=[],rest=[]
 for(const x of items)(sorted.some(y=>y.id===x.id)?rest:sorted).push(x)
 return {keys:sorted.concat(rest).slice(0,n).map(x=>x.key),done:[],stage:0}
}
function startTicket(items,n){
 if(!items.length)return
 if(db.ticket&&db.ticket.done.length<db.ticket.keys.length&&!confirm('Заменить текущий билет? Выставленные оценки сохранятся.'))return
 db.ticket=makeTicket(items,n);save();ticket()
}
const grades=['Не знаю','Неуверенно','Знаю']
function ticket(){
 const t=db.ticket, k=t.done.length, items=t.keys.map(key=>bank().find(x=>x.key===key))
 if(k===items.length){
 const missed=items.filter((x,i)=>t.done[i]<2)
 practiceDialog('Итоги билета','<p>Уверенных ответов · '+(k-missed.length)+' из '+k+'</p>'+items.map((x,i)=>'<p>'+esc(x.q)+'<br><b class="green">'+grades[t.done[i]]+'</b></p>'+lessonLink(x.id)).join('')+'<div class="row tools">'+(missed.length?act('again','Повторить ошибки','primary'):'')+act('defense','К билетам')+'</div>')
 return
 }
 const x=items[k]
 practiceDialog('Билет · '+(k+1)+' из '+items.length,'<progress value="'+k+'" max="'+items.length+'"></progress><h2>'+esc(x.q)+'</h2>'+
 (t.stage?'<p class="green">Дополнительный вопрос</p><p>'+esc(x.follow)+'</p>':'')+
 (t.stage<2?act('phase',t.stage?'Сравнить с ответом':'Дополнительный вопрос','primary'):
 '<h2>Основной ответ</h2><p>'+esc(x.a)+'</p><h2>Дополнение</h2><p>'+esc(x.solution)+'</p><p>Как получилось ответить на оба вопроса?</p><div class="row tools">'+grades.map((v,i)=>act('grade:'+i,v,i===2?'primary':'outline')).join('')+'</div>'))
}
function practiceAction(a,v){
 if(a==='defense')defense()
 if(a==='ticket'||a==='repeat')startTicket(pool(a==='repeat'?'weak':$('#scope').value),+$('#amount').value)
 if(a==='retry')startTicket(bank().filter(x=>x.key===v),1)
 if(a==='continue')ticket()
 if(a==='again')startTicket(bank().filter(x=>db.ticket.keys.some((key,i)=>x.key===key&&db.ticket.done[i]<2)),99)
 if(a==='phase'){db.ticket.stage++;save();ticket()}
 if(a==='grade'){
 const t=db.ticket,key=t.keys[t.done.length]
 db.ratings??={};db.ratings[key]={grade:+v}
 t.done.push(+v);t.stage=0;save();ticket()
 }
}

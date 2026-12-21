function modal(title,html){stop();dlg.innerHTML='<div class="row"><h2>'+title+'</h2>'+sp+btn('close','x','Закрыть')+'</div>'+html;dlg.showModal();dlg.querySelector('input:not([type=file])')?.focus()}
function list(ls){$('.list').innerHTML=ls.map(x=>btn('go:'+x.id,'book',x.name,esc(x.name))).join('')||'<p>Здесь пока нет уроков.</p>'}
function find(){modal('Поиск по курсам','<input placeholder="Тема, команда или вопрос"><div class="list"></div>');let ls=courses.flatMap(all);list(ls);dlg.querySelector('input').oninput=e=>list(ls.filter(x=>(Object.values(x).join(' ')+(x===exam?questions.join(' '):'')).toLowerCase().includes(e.target.value.toLowerCase().trim())))}
function form(mode){
let edit=mode==='edit',fresh=mode==='new'
modal(edit?'Изменить урок':fresh?'Новый курс':'Добавить урок','<form>'+(fresh?'<input name="course" required placeholder="Название курса">':'')+'<input name="title" required placeholder="Название урока"><textarea required name="body" placeholder="Текст конспекта"></textarea><input name="q" placeholder="Вопрос для самопроверки"><textarea name="answer" placeholder="Образец ответа"></textarea><button class="primary">Сохранить</button></form>')
let f=$('form');if(edit)for(let [k,v] of Object.entries({title:l.name,body:l.intro,q:l.q,answer:l.answer}))f.elements[k].value=v
f.onsubmit=e=>{e.preventDefault();let data=Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,v.trim()]));if(!data.title||!data.body||fresh&&!data.course)return alert('Заполни название и текст.')
let x=edit?l:{custom:true,id:'u'+Date.now()};Object.assign(x,{name:data.title,intro:data.body,q:data.q||'Как объяснить эту тему на примере?',answer:data.answer||data.body})
if(fresh){let k={name:data.course,id:'c'+Date.now(),groups:[['Мои материалы',[x]]]};db.courses.push(k);courses.push(k)}
else if(!edit){if(c===base&&!base.groups.some(g=>g[1]===db.extra))base.groups.push(['Мои материалы',db.extra]);c.groups.at(-1)[1].push(x)}
show(x.id)}
}
function library(){
modal('Мои курсы','<div class="list">'+courses.map(k=>btn('go:'+all(k)[0].id,'book',k.name,esc(k.name))).join('')+'</div>'+btn('new','plus','Добавить курс','Добавить курс','primary')+'<p class="muted">Уроки и прогресс сохраняются в этом браузере. Перенести их можно через файл JSON.</p><div class="row">'+btn('export',null,'Экспорт','Экспорт','outline')+btn('import',null,'Восстановить','Восстановить','outline')+'</div><input hidden type="file" accept=".json">')
$('input[type=file]').onchange=async e=>{try{let d=JSON.parse(await e.target.files[0].text());let valid=x=>x.custom===true&&/^u\d+$/.test(x.id)&&['name','intro','q','answer'].every(k=>typeof x[k]==='string')&&!x.run&&!x.notes&&!x.check
if(!d.extra.every(valid)||!d.courses.every(k=>typeof k.name==='string'&&k.groups.length===1&&k.groups[0][1].length&&k.groups[0][1].every(valid))||!d.levels||!d.marks||!d.checks)throw Error()
if(confirm('Заменить местные записи и прогресс данными из файла?')){localStorage.setItem('fiit1',JSON.stringify(d));location.reload()}}catch{alert('Не удалось восстановить файл.')}}
}

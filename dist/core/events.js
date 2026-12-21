document.onclick=e=>{
let action=e.target.closest('[data-a]')?.dataset.a;if(!action)return
let [a,v]=action.split(':')
if(a==='teacherline'){let block=e.target.closest('.teacher-listing');block.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.a===action));block.querySelector('.note').textContent=teacherExplanation(samples[Number(block.dataset.sample)],+v)}
practiceAction(a,v)
buildAction(a,v)
if(a==='notebook')notebook()
if(a==='unmark'){db.journal[l.id].marks.splice(+v,1);save();paint();notebook()}
if(['go','forward','new','add'].includes(a))returnTrail.length=0
if(a==='go')show(v)
if(a==='related')openRelated(v)
if(a==='resume')resumeLesson()
if(a==='outline')outline()
if(a==='jump')jump(v)
if(a==='dictionary')dictionary()
if(a==='term')definition(+v)
if(a==='terms'){dlg.close();dictionary(lookup)}
if(a==='courses')library()
if(a==='close')dlg.close()
if(a==='export'){let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));link.download='fiit.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)}
if(a==='import')$('input[type=file]').click()
if(['new','add','edit'].includes(a))form(a)
if(a==='menu')document.body.classList.toggle('open')
if(a==='mark'){db.marks[l.id]=!db.marks[l.id];save();mark();nav()}
if(a==='marks'){modal('Закладки','<div class="list"></div>');list(courses.flatMap(all).filter(x=>db.marks[x.id]))}
if(a==='find')find()
if(a==='forward'){let xs=all(c);show(xs[(xs.indexOf(l)+1)%xs.length].id)}
if(a==='tab'){tab=+v;content()}
if(a==='answer'){$('#content p').hidden=false;$('[data-a=answer]').hidden=true;$('[data-a=answer]').style.display='none'}
if(a==='line'){stop();line=+v;if(l.run){const i=frames.findIndex(f=>f.n===line);if(i>=0){step=i;draw()}}highlight()}
if(a==='play')play()
if(['reset','next','prev'].includes(a)){stop();step=a==='reset'?0:step+(a==='next'?1:-1);draw()}
if(a==='random'){for(let i=nums.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[nums[i],nums[j]]=[nums[j],nums[i]]}trace()}
if(a==='array'){modal('Изменить массив','<form><p>От 2 до 16 целых чисел от 1 до 99 через пробел или запятую.</p><input required value="'+nums.join(' ')+'"><button class="primary">Применить</button></form>');$('form').onsubmit=e=>{e.preventDefault();let values=$('form input').value.trim().split(/[ ,]+/).map(Number);if(values.length<2||values.length>16||values.some(n=>!Number.isInteger(n)||n<1||n>99))return alert('Проверь количество и диапазон чисел.');nums=values;dlg.close();trace()}}
}
$('#veil').onclick=()=>document.body.classList.remove('open')
document.oninput=e=>{if(e.target.type==='range'){speed=+e.target.value;$('#speed').textContent=speed+'×';if(timer){stop();play()}}}
document.onchange=e=>{if(e.target.matches('.bottom select')){db.levels[l.id]=+e.target.value;save();nav()}if(e.target.type==='checkbox'){db.checks['nov'+e.target.dataset.check]=e.target.checked;save()}}
document.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'&&!dlg.open){e.preventDefault();find()}if(e.key==='Escape')document.body.classList.remove('open')}

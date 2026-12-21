function highlight(){document.querySelectorAll('#listing .code button').forEach((b,i)=>b.classList.toggle('on',i===line));$('#listing .note').textContent=l.run?'Строка '+(line+1)+' · '+explainCpp(l.code,line)+(frames[step].n===line?'\n'+frames[step].msg:''):l.notes[line]}
function pdfLink(i){return '<a target="_blank" rel="noopener" href="refs/'+i+'.pdf">'+esc(pdfs[i])+' · PDF</a>'}
function fold(name,body){return '<details class="fold"><summary>'+esc(name)+sp+I('down')+'</summary>'+body+'</details>'}
function extra(x){
 let num=Number(x.id.slice(1)),html=''
 if(x.depth)html+='<section class="study">'+x.depth.map(([k,t])=>'<h2>'+esc(k)+'</h2>'+t.split(/\n\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')).join('')+'</section>'
 if(x.pic)html+=fold('Схема преподавателя','<a target="_blank" rel="noopener" href="refs/'+x.pic+'.png"><img loading="lazy" src="refs/'+x.pic+'.png" alt="Схема к уроку"></a>')
 if(x.run&&samples[num])html+=fold('Код преподавателя для практики',teacherListing(samples[num],num)+'<h3>Вариант C++17 с обычным массивом</h3><p>Обмены сокращены через std::swap из &lt;utility&gt;, где это сохраняет действия преподавателя.</p><pre>'+esc(teacherArrayVariant(samples[num]))+'</pre>')
 if(x.sources)html+=x.sources.map(k=>fold('Из репозитория · '+k,'<pre>'+esc(files[k])+'</pre>')).join('')
 if(x===exam){

 html+=questions.map((q,i)=>{let item=all(base).find(y=>y.id===(topics[i+1]||(i<20?'cost':'')));return fold(q.replaceAll('\\(','').replaceAll('\\)','').replaceAll('\\[','').replaceAll('\\]','').replaceAll('\\quad',' ').replaceAll('\\log','log').replaceAll('^2','²').replaceAll('^3','³').replace('худшшем','худшем').replace('пуузырьковой','пузырьковой').replace('асимптотиическую','асимптотическую'),'<p class="hint">'+esc(hints[i])+'</p>'+(item?btn('go:'+item.id,'book',item.name,esc(item.name),'green'):'')+pdfLink(1))}).join('')
 }
 if(x.source!==undefined)html+='<div class="refs">'+pdfLink(x.source)+(x===exam?Object.keys(pdfs).filter(k=>k!=1).map(pdfLink).join(''):'')+'</div>'
 return html
}

function content(){
let labels=l.custom||l.plain?[l.custom?'Конспект':'Теория','На защите']:['Теория',l.run?'Код C++':'По строкам','На защите']
$('.tabs').innerHTML=labels.map((x,i)=>btn('tab:'+i,i===0?'book':i===labels.length-1?'cap':'code',x,x,tab===i?'active':'')).join('')
let box=$('#content')
if(!tab){box.innerHTML=(l.run?'<div class="stats"><div><small>Худшее время</small><b>O('+l.time+')</b></div><div><small>Доп. память</small><b>O('+l.space+')</b></div><div><small>Устойчивость</small><b>'+(l.stable?'Да':'Нет')+'</b></div></div>':'')+(l.custom||l.article?'':'<h2>Разбор на примере</h2><p>'+esc(l.example)+'</p>')+extra(l)+(l.check?l.check.map((t,i)=>'<label><input type="checkbox" data-check="'+i+'" '+(db.checks['nov'+i]?'checked':'')+'>'+t+'</label>').join(''):'')+(l.run?'<small>Оценка памяти включает стек рекурсии. Устойчивость указана для показанной реализации.</small>':'')+(l.notes?'<h2>Построчный разбор</h2><p>Нажми на строку, чтобы увидеть объяснение.</p><div id="listing"></div>':'')}
else if(tab===labels.length-1){box.innerHTML='<h2>'+esc(l.q)+'</h2><textarea placeholder="Сформулируй ответ своими словами" aria-label="Твой ответ"></textarea>'+btn('answer',null,'Показать ответ','Показать ответ','outline')+'<p hidden>'+esc(l.answer)+'</p>'}
else box.innerHTML='<h2>'+(l.run?'Реализация на C++17':'Построчный разбор')+'</h2><div id="listing"></div>'
if($('#listing')){$('#listing').className='panel';$('#listing').innerHTML='<div class="code">'+l.code.split('\n').map((x,i)=>'<button data-a="line:'+i+'"><span>'+(i+1)+'</span>'+esc(x)+'</button>').join('')+'</div><div class="note"></div>';highlight()}
reading();paint()
}

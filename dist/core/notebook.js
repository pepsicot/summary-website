function notebook(){
 const data=db.journal?.[l.id]||{text:'',marks:[]}
 practiceDialog('Заметки к уроку','<p>'+esc(l.name)+'</p><textarea id="memo" aria-label="Личная заметка" placeholder="Что стоит запомнить?">'+esc(data.text)+'</textarea><small>Автосохранение в этом браузере</small><h2>Выделения</h2><p>Выдели фрагмент текста в теории и нажми «Выделить».</p>'+data.marks.map((m,i)=>'<div class="row quote"><p>'+esc(m.text)+'</p>'+sp+btn('unmark:'+i,'x','Удалить выделение')+'</div>').join(''))
 $('#memo').oninput=e=>{data.text=e.target.value;db.journal??={};db.journal[l.id]=data;save()}
}
function blocks(){return [...document.querySelectorAll('article .intro, #content > p, .study p, #content .hint')]}
function point(p,offset){
 const walk=document.createTreeWalker(p,NodeFilter.SHOW_TEXT)
 let node
 while(node=walk.nextNode()){if(offset<=node.length)return [node,offset];offset-=node.length}
}
function paint(){
 const marks=db.journal?.[l.id]?.marks||[],ranges=[]
 for(const p of blocks()){
 for(const m of marks){
 if(p.textContent!==m.context)continue
 const a=point(p,m.start),b=point(p,m.start+m.text.length)
 if(!a||!b)continue
 const r=new Range();r.setStart(...a);r.setEnd(...b);ranges.push(r)
 }
 }
 if(window.CSS?.highlights)CSS.highlights.set('marker',new Highlight(...ranges))
 else for(const r of ranges.reverse()){const mark=document.createElement('mark');mark.append(r.extractContents());r.insertNode(mark)}
}
let pending=[]
function setupMarker(){
 const button=document.createElement('button')
 button.id='marker';button.textContent='Выделить';button.className='primary';button.hidden=true
 document.body.append(button)
 button.onpointerdown=e=>e.preventDefault()
 document.addEventListener('selectionchange',()=>{
 const s=getSelection()
 button.hidden=true
 if(!s.rangeCount||s.isCollapsed||dlg.open)return
 const range=s.getRangeAt(0)
 pending=[]
 for(const p of blocks()){
 if(!range.intersectsNode(p))continue
 const part=new Range();part.selectNodeContents(p)
 if(p.contains(range.startContainer))part.setStart(range.startContainer,range.startOffset)
 if(p.contains(range.endContainer))part.setEnd(range.endContainer,range.endOffset)
 const prefix=new Range();prefix.selectNodeContents(p);prefix.setEnd(part.startContainer,part.startOffset)
 if(part.toString().trim())pending.push({context:p.textContent,start:prefix.toString().length,text:part.toString()})
 }
 if(!pending.length)return
 const rect=range.getBoundingClientRect()
 button.hidden=false
 button.style.left=Math.max(6,Math.min(innerWidth-140,rect.left))+'px'
 button.style.top=Math.max(6,Math.min(innerHeight-55,rect.top>55?rect.top-50:rect.bottom+8))+'px'
 })
 button.onclick=()=>{
 db.journal??={};const data=db.journal[l.id]??={text:'',marks:[]}
 for(const m of pending)if(!data.marks.some(x=>x.context===m.context&&x.start===m.start&&x.text===m.text))data.marks.push(m)
 save();getSelection().removeAllRanges();button.hidden=true;paint()
 }
}

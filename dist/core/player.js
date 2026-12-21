function trace(){
let a=[...nums],sw=0,co=0;frames=[];step=0;stop()
function push(i,j,n,msg){frames.push({a:[...a],i,j,n,msg,co,sw})}
l.run(a,(i,j,n)=>{co++;push(i,j,n,'Сравниваем '+a[i]+' и '+a[j])},(i,j,n)=>{sw++;[a[i],a[j]]=[a[j],a[i]];push(i,j,n,'Поменяли '+a[j]+' и '+a[i])},(i,v,n)=>{sw++;a[i]=v;push(i,i,n,'Записали '+v+' из буфера')})
push(-1,-1,l.code.split('\n').length-1,'Массив отсортирован')
$('.chart').innerHTML=nums.map(()=>'<div class="bar"><b></b></div>').join('');draw()
}
function draw(){
let f=frames[step],max=Math.max(...nums)
document.querySelectorAll('.bar').forEach((b,i)=>{b.style.height=(f.a[i]/max*81)+'%';b.classList.toggle('hot',i===f.i||i===f.j);b.firstChild.textContent=f.a[i]})
$('.line').innerHTML='<span>'+f.msg+'</span>'+sp+'Сравнения <b>'+f.co+'</b>　'+(['s6','s16','s17'].includes(l.id)?'Записи':'Обмены')+' <b>'+f.sw+'</b>'
$('[data-a=prev]').disabled=!step;$('[data-a=next]').disabled=step===frames.length-1
line=f.n;if(tab===1)highlight()
}
function stop(){clearInterval(timer);timer=null;let p=$('[data-a=play]');if(p){p.innerHTML=I('play',true)+'Запустить';p.title=p.ariaLabel='Запустить'}}
function play(){if(timer)return stop();if(step===frames.length-1){step=0;draw()}let p=$('[data-a=play]');p.innerHTML=I('pause')+'Пауза';p.title=p.ariaLabel='Пауза';timer=setInterval(()=>{step++;draw();if(step===frames.length-1)stop()},700/speed)}

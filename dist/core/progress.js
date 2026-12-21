let db=JSON.parse(localStorage.getItem('fiit1')||'null')||{courses:[],levels:{},marks:{},checks:{},extra:[]}
function save(){try{localStorage.setItem('fiit1',JSON.stringify(db))}catch{alert('Не удалось сохранить данные в браузере.')}}
const courses=[base,...db.courses],all=c=>c.groups.flatMap(g=>g[1]),levels=['Не изучено','Нужно повторить','Понимаю','Готова к защите']
let c,l,g,tab=0,frames=[],step=0,timer,speed=1,nums=[8,4,11,6,9,3,7,12,5,10,2,6],line=0,dlg=$('dialog')

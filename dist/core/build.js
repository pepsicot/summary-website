const buildSteps=[
 ['Конфигурация','cmake -S src -B build_ninja -G Ninja','CMake читает CMakeLists.txt, проверяет компилятор и создаёт цели sorting и test_bubble_sort_classic. В кеше сохраняются параметры.','CMakeCache.txt'],
 ['Генерация','Та же команда CMake','По описанию целей CMake записывает правила Ninja. Настройка и генерация выполняются за один вызов.','build.ninja'],
 ['Компиляция библиотеки','cmake --build build_ninja','Ninja запускает компилятор для sort.cpp. Препроцессор подключает sort.hpp. Получаем объектный файл с реализацией сортировки.','sort.cpp.o'],
 ['Компиляция теста','g++ -I… -c test_bubble_sort_classic.cpp','Тест использует объявления из sort.hpp и GoogleTest. Компиляция двух исходников может идти параллельно. Здесь показан один допустимый порядок.','test_bubble_sort_classic.cpp.o'],
 ['Сборка библиотеки','g++ -shared … -o libsorting.so','Компоновщик превращает объектный файл в разделяемую библиотеку. В Windows аналогом будет DLL.','libsorting.so'],
 ['Компоновка теста','g++ … -lsorting -lgtest','Компоновщик проверяет внешние ссылки тестовой программы. Код GoogleTest считаем уже собранным. Точка входа main находится в тестовом файле.','test_bubble_sort_classic'],
 ['Проверка','ctest --test-dir build_ninja --output-on-failure','CTest запускает тестовую программу. GoogleTest проверяет результат сортировки [3, 1, 2] и получает [1, 2, 3].','Тест пройден']
]
const faults=[
 ['Чистая сборка'],
 ['Изменён sort.cpp',-1,'','', [2,4,5,6]],
 ['Изменён sort.hpp',-1,'','',[2,3,4,5,6]],
 ['Нет заголовка',2,'fatal error: sort.hpp: No such file or directory','Добавить каталог заголовков через target_include_directories'],
 ['Не подключена библиотека',5,'undefined reference to biv::bubble_sort_classic','Подключить sorting через target_link_libraries'],
 ['Ошибка сортировки',6,'Ожидалось [1, 2, 3], получено [1, 3, 2]','Исправить алгоритм в sort.cpp и пересобрать']
]
let buildState
function beginBuild(i=0){
 const plan=faults[i][4]||[0,1,2,3,4,5,6]
 buildState={i,plan,index:0,fixed:false}
 renderBuild()
}
function renderBuild(){
 const {i,plan,index,fixed}=buildState,f=faults[i],n=plan[index],end=n===undefined,failed=!fixed&&n===f[1]&&!end
 let html='<p>Модель сборки на Linux. Команды компилятора сокращены. Код на устройстве не запускается.</p><label>Сценарий<select id="scenario">'+faults.map((a,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+a[0]+'</option>').join('')+'</select></label>'
 if(f[4])html+='<p>Предыдущая сборка успешна. '+(i===1?'Объектный файл теста используется повторно.':'Заголовок включён в оба исходника, поэтому оба нужно перекомпилировать.')+'</p>'
 html+='<ol class="pipeline">'+buildSteps.map(([title,,,out],j)=>{
 const pos=plan.indexOf(j)
 return '<li class="'+(n===j?'current':'')+'">'+title+'<small>'+(pos<0?'Без изменений':pos<index?'✓ '+out:n===j?failed?'Ошибка':'Текущий этап':'Ожидает')+'</small></li>'
 }).join('')+'</ol>'
 if(end)html+='<h2>Сборка прошла проверку</h2><p>CTest зарегистрировал успешное завершение тестовой программы.</p>'
 else html+='<h2>'+buildSteps[n][0]+'</h2><code>'+esc(buildSteps[n][1])+'</code><p>'+(failed?'Выполнение остановлено.':buildSteps[n][2])+'</p>'
 if(failed)html+='<p class="fault">'+esc(f[2])+'</p><b>Как исправить?</b>'+[4,3,5].map(j=>act('repair:'+j,faults[j][3],'readingLink')).join('')+'<p id="feedback"></p>'
 html+='<div class="row tools">'+(index?act('buildPrev','Назад'):'')+(!end&&!failed?act('buildNext',n===6?'Запустить тест':'Следующий шаг','primary'):'')+act('restartBuild','Сначала')+'</div>'
 practiceDialog('Сборка C++',html)
 $('#scenario').onchange=e=>{e.stopPropagation();beginBuild(+e.target.value)}
}
function buildAction(a,v){
 if(a==='build')beginBuild()
 if(a==='restartBuild')beginBuild(buildState.i)
 if(a==='buildNext'||a==='buildPrev'){buildState.index+=a==='buildNext'?1:-1;renderBuild()}
 if(a==='repair'){
 if(+v!==buildState.i){$('#feedback').textContent='Эта правка относится к другому этапу. Посмотри, какой инструмент сообщил об ошибке.';return}
 buildState.fixed=true
 buildState.index=buildState.i===5?2:0
 if(buildState.i===5)buildState.plan=[0,1,2,4,5,6]
 renderBuild()
 }
}

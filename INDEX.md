# Карта проекта

Статика в dist, сборка не нужна. Пути ниже относительно dist.
Оглавление courses/algorithms/index.json хранит пары [id, путь без .json] в порядке показа.
Из корня выполни grep -i quick dist/courses/algorithms/index.json или ищи по "s5".

| Тема | Подкаталог courses/algorithms/ |
|---|---|
| Сортировки | sorting/quick.json, bubble.json, heap.json и др. |
| Асимптотика, инверсии, рекурсия, поиск | theory/ |
| Указатели, память, Git | cpp/ |
| Компиляция, CMake, Batch | cmake/ |
| GoogleTest и CTest | testing/ |
| Чек-лист, библиотека, Linux, замеры | lab/ |
| Экзамен и дополнительный алгоритм | exam/exam.json, exam/cards.json, exam/gnome.json |
| Примеры преподавателя и подписи PDF | references.json, сами PDF и PNG в dist/refs |

В уроке name и intro задают начало, example — пример, depth — пары [подзаголовок, текст], q и answer — защиту. Для урока без кода задай plain=true. Для построчных пояснений notes соответствует строкам code. Поле simulator указывает на simulators/<имя>.js. Функция run(a,cmp,swap,put) использует индексы строк C++ с нуля. Для новой темы создай JSON и пару в оглавлении. При переименовании пути сохрани id.

| Задача | Файл |
|---|---|
| Запуск и загрузка данных | core/start.js, core/catalog.js |
| Прогресс и общее состояние | core/progress.js |
| Кнопки, иконки и оформление | core/ui.js, style.css |
| Меню и каркас страницы | core/navigation.js |
| Вкладки, пояснения и карточки | core/lesson.js |
| Анимация, шаги и скорость | core/player.js |
| Поиск, редактор, импорт и экспорт | core/library.js |
| События клавиатуры и мыши | core/events.js |
| Словарь, оглавление, связи | core/reading.js, courses/algorithms/glossary.js |

Проверка из корня — node --no-warnings check.mjs. Использует тестовый профиль в памяти.

Развёрнутые статьи 17 сортировок находятся в dist/courses/algorithms/sorting/*.json в поле depth. Файл enrich-sorting.mjs содержит редакционные дополнения для этих статей; после его изменения запусти node enrich-sorting.mjs, затем check.mjs.

Тренажёр — dist/core/practice.js, симулятор сборки — dist/core/build.js, заметки и выделения — dist/core/notebook.js. Правила пояснений C++ хранятся в dist/courses/algorithms/cpp-lines.js. Данные journal, ratings, ticket входят в fiit1 и экспорт. После изменения текста выделения привязываются по совпадению абзаца.

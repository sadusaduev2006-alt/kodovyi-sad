const courses = [
  {
    id: "html",
    name: "HTML — структура сайта",
    shortName: "HTML",
    icon: "&lt;/&gt;",
    color: "#f7e9de",
    iconColor: "#b77757",
    kicker: "НАПРАВЛЕНИЕ 01 · 3 МОДУЛЯ",
    modules: [
      { title: "Знакомство с HTML", lessons: [
        { title: "Что такое HTML", time: "6 мин", type: "Видеоурок", intro: "HTML — это язык разметки, который задаёт структуру веб-страницы. Представь сайт как дом: HTML — его стены и комнаты.", highlight: "HTML расшифровывается как HyperText Markup Language — язык гипертекстовой разметки.", code: '<h1>Моя первая страница</h1>\\n<p>Я учусь создавать сайты!</p>', task: "Найди на своей любимой странице заголовок и абзац. Как думаешь, какие HTML-теги за них отвечают?", question: "За что отвечает HTML на веб-странице?", options: ["За структуру и содержание", "За цвет и оформление", "За вычисления"], answer: 0 },
        { title: "Теги и элементы", time: "8 мин", type: "Урок + практика", intro: "Теги сообщают браузеру, как отображать содержимое. Большинство тегов открываются и закрываются, а текст между ними становится элементом.", highlight: "Открывающий и закрывающий тег вместе с содержимым образуют HTML-элемент.", code: '<p>Это абзац текста</p>\\n<strong>А это важная часть</strong>', task: "Создай абзац и выдели одно слово с помощью тега strong.", question: "Как выглядит закрывающий тег абзаца?", options: ["<p>", "</p>", "<p/>"], answer: 1 },
        { title: "Первая HTML-страница", time: "10 мин", type: "Практика", intro: "У каждой HTML-страницы есть основа: документ, область с настройками и видимая часть. Браузер читает эту структуру сверху вниз.", highlight: "Начинай с <!doctype html>, чтобы браузер использовал современный стандарт HTML.", code: '<!doctype html>\\n<html lang="ru">\\n  <body>Привет, мир!</body>\\n</html>', task: "Собери скелет страницы с заголовком «Обо мне» и абзацем о своём хобби.", question: "В каком элементе находится видимое содержимое страницы?", options: ["<head>", "<body>", "<meta>"], answer: 1 }
      ]},
      { title: "Текст и ссылки", lessons: [
        { title: "Заголовки и абзацы", time: "7 мин", type: "Урок + практика", intro: "Заголовки помогают разделить страницу на понятные части. В HTML есть шесть уровней заголовков — от главного h1 до самого маленького h6.", highlight: "На странице обычно один главный заголовок h1, а дальше разделы идут по порядку.", code: '<h1>Моё портфолио</h1>\\n<h2>Обо мне</h2>\\n<p>Привет! Я начинающий разработчик.</p>', task: "Добавь в свою страницу главный заголовок, подзаголовок и два абзаца.", question: "Какой тег обозначает главный заголовок?", options: ["<h1>", "<h6>", "<title>"], answer: 0 },
        { title: "Ссылки и изображения", time: "9 мин", type: "Урок + практика", intro: "Ссылки соединяют страницы, а изображения делают их нагляднее. Атрибуты тега добавляют элементу настройки и дополнительную информацию.", highlight: "У ссылки адрес хранится в href, у картинки описание — в alt.", code: '<a href="https://example.com">Открыть сайт</a>\\n<img src="photo.jpg" alt="Мой снимок">', task: "Добавь ссылку на интересный сайт и картинку с коротким описанием.", question: "В каком атрибуте указывается адрес ссылки?", options: ["src", "href", "alt"], answer: 1 },
        { title: "Списки и навигация", time: "8 мин", type: "Практика", intro: "Списки упорядочивают похожие пункты. Из ссылок внутри списка легко собрать меню навигации для сайта.", highlight: "Для списка без нумерации используют ul, для нумерованного — ol.", code: '<ul>\\n  <li><a href="#about">Обо мне</a></li>\\n  <li><a href="#work">Мои работы</a></li>\\n</ul>', task: "Собери меню из трёх ссылок и список своих любимых книг или фильмов.", question: "Какой тег задаёт отдельный пункт списка?", options: ["<li>", "<ul>", "<item>"], answer: 0 }
      ]},
      { title: "Собираем страницу", lessons: [
        { title: "Формы и кнопки", time: "9 мин", type: "Урок + практика", intro: "Формы позволяют получать данные от посетителя: например, имя или сообщение. Поля ввода и кнопки делают сайт интерактивнее.", highlight: "У каждого поля ввода должна быть понятная подпись label.", code: '<label for="name">Твоё имя</label>\\n<input id="name" type="text">\\n<button>Отправить</button>', task: "Добавь форму обратной связи с полем имени и кнопкой.", question: "Какой элемент создаёт поле ввода?", options: ["<input>", "<formtext>", "<write>"], answer: 0 },
        { title: "Семантическая разметка", time: "8 мин", type: "Урок", intro: "Семантические элементы объясняют смысл разных частей страницы и браузеру, и поисковым системам, и другим разработчикам.", highlight: "Используй header, main, section и footer по их назначению.", code: '<header>Логотип и меню</header>\\n<main><article>Главная статья</article></main>\\n<footer>Контакты</footer>', task: "Раздели свою страницу на шапку, основную часть и подвал.", question: "Какой тег обозначает основное содержимое страницы?", options: ["<main>", "<aside>", "<nav>"], answer: 0 },
        { title: "Проект: страница-портфолио", time: "20 мин", type: "Проект", intro: "Пора собрать всё вместе. Создай страницу-портфолио: расскажи о себе, покажи интересы и добавь способы связи.", highlight: "Хорошая страница понятна посетителю: у неё есть заголовок, разделы и заметная навигация.", code: '<header><h1>Привет, я Аня!</h1></header>\\n<main><section><h2>Мои проекты</h2></section></main>\\n<footer>Напиши мне</footer>', task: "Собери полноценную HTML-страницу о себе. Проверь, что у изображений есть alt, а у заголовков — порядок.", question: "Что помогает скринридерам понять содержание изображения?", options: ["Атрибут alt", "Атрибут href", "Тег strong"], answer: 0 }
      ]}
    ]
  },
  {
    id: "css", name: "CSS — стиль и оформление", shortName: "CSS", icon: "✳", color: "#e8e9f5", iconColor: "#7678ab", kicker: "НАПРАВЛЕНИЕ 02 · 3 МОДУЛЯ",
    modules: [
      { title: "Знакомство с CSS", lessons: [
        { title: "Что такое CSS", time: "6 мин", type: "Видеоурок", intro: "CSS отвечает за внешний вид страницы: цвета, шрифты, отступы и расположение элементов. HTML — это скелет, CSS — одежда и стиль.", highlight: "CSS расшифровывается как Cascading Style Sheets — каскадные таблицы стилей.", code: 'h1 {\\n  color: #46664e;\\n  font-size: 32px;\\n}', task: "Представь стиль для своего заголовка: какой цвет и размер ему подойдут?", question: "За что отвечает CSS?", options: ["За оформление страницы", "За структуру страницы", "За хранение данных"], answer: 0 },
        { title: "Селекторы и правила", time: "8 мин", type: "Урок + практика", intro: "Селектор выбирает элементы, а CSS-правило задаёт им оформление. Правило состоит из селектора и набора свойств в фигурных скобках.", highlight: "Селектор p применит стиль ко всем абзацам, а .note — к элементам с классом note.", code: 'p { color: #555; }\\n.note { background: #f4edcf; }', task: "Задай отдельный цвет всем абзацам и фоновый цвет элементу с классом note.", question: "Как в CSS выбрать элемент по классу note?", options: ["#note", ".note", "note()"], answer: 1 },
        { title: "Подключаем стили", time: "7 мин", type: "Практика", intro: "Стили можно написать внутри HTML или хранить отдельно. Отдельный файл удобно поддерживать и подключать к нескольким страницам.", highlight: "Файл styles.css подключается в head через link rel=\"stylesheet\".", code: '<link rel="stylesheet" href="styles.css">', task: "Создай файл styles.css и подключи его к своей HTML-странице.", question: "Где обычно размещают тег link со стилями?", options: ["Внутри head", "Внутри footer", "После закрывающего html"], answer: 0 }
      ]},
      { title: "Цвет и типографика", lessons: [
        { title: "Цвета и фон", time: "8 мин", type: "Урок + практика", intro: "Цвета задают настроение интерфейса. CSS понимает названия цветов, HEX-коды и функции rgb().", highlight: "Сначала проверь контраст текста и фона — читать должно быть удобно всем.", code: 'body { background-color: #f7f5ef; }\\n.card { color: rgb(35, 39, 34); }', task: "Выбери палитру из основного, фонового и акцентного цветов для своей страницы.", question: "Какой знак начинает HEX-цвет?", options: ["#", "@", "&"], answer: 0 },
        { title: "Шрифты и текст", time: "8 мин", type: "Урок + практика", intro: "Шрифты, размер и межстрочный интервал влияют на читаемость. Выбери гарнитуру, которая соответствует характеру проекта.", highlight: "Для удобного чтения обычно задают line-height около 1.5.", code: 'body { font-family: Arial, sans-serif; }\\np { font-size: 16px; line-height: 1.5; }', task: "Настрой шрифт, размер и высоту строки для заголовков и абзацев.", question: "Какое свойство отвечает за семейство шрифта?", options: ["font-family", "text-style", "font-shape"], answer: 0 },
        { title: "Отступы и рамки", time: "7 мин", type: "Практика", intro: "Отступы управляют расстоянием между элементами и внутри них. Модель блока помогает понимать, сколько места занимает элемент.", highlight: "margin — внешний отступ, padding — внутренний отступ.", code: '.card {\\n  padding: 20px;\\n  margin-bottom: 16px;\\n  border-radius: 12px;\\n}', task: "Оформи карточку: добавь внутренний отступ, скруглённые углы и лёгкую рамку.", question: "Что создаёт пространство внутри элемента?", options: ["margin", "padding", "outline"], answer: 1 }
      ]},
      { title: "Макет и адаптивность", lessons: [
        { title: "Flexbox: раскладываем элементы", time: "10 мин", type: "Урок + практика", intro: "Flexbox помогает расположить элементы в строку или колонку и распределить между ними свободное место.", highlight: "Для старта достаточно родителю задать display: flex.", code: '.menu { display: flex; gap: 16px; align-items: center; }', task: "Расположи пункты меню в одну строку и добавь между ними одинаковый отступ.", question: "Как включить Flexbox у контейнера?", options: ["display: flex", "position: flex", "layout: row"], answer: 0 },
        { title: "Сетка CSS Grid", time: "9 мин", type: "Урок", intro: "Grid удобен для двумерных макетов: он раскладывает элементы по строкам и столбцам. Так можно собирать галереи и карточки.", highlight: "repeat() помогает быстро создать одинаковые колонки.", code: '.cards {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 20px;\\n}', task: "Сверстай сетку из трёх карточек, которая становится в две колонки на планшете.", question: "Какое свойство задаёт колонки в Grid?", options: ["grid-template-columns", "grid-columns", "column-layout"], answer: 0 },
        { title: "Проект: адаптивная визитка", time: "20 мин", type: "Проект", intro: "Сделай визитку, которая красиво смотрится и на широком экране, и на телефоне. Используй цвета, шрифты, отступы и макет.", highlight: "Адаптивность — это не маленький экран в последнюю очередь, а продуманный опыт для каждого устройства.", code: '@media (max-width: 600px) {\\n  .card { grid-template-columns: 1fr; }\\n}', task: "Заверши страницу-визитку. Проверь её ширину 375px и 1280px в браузере.", question: "Какое CSS-правило позволяет менять стили по ширине экрана?", options: ["@media", "@screen", "@device"], answer: 0 }
      ]}
    ]
  },
  {
    id: "js", name: "JavaScript — интерактивность", shortName: "JS", icon: "JS", color: "#f4edcf", iconColor: "#a48637", kicker: "НАПРАВЛЕНИЕ 03 · 3 МОДУЛЯ",
    modules: [
      { title: "Первый шаг в JavaScript", lessons: [
        { title: "Что такое JavaScript", time: "6 мин", type: "Видеоурок", intro: "JavaScript добавляет веб-страницам поведение: реакции на нажатия, обновление данных и интерактивные сценарии.", highlight: "HTML задаёт структуру, CSS — стиль, JavaScript — действия и логику.", code: 'console.log("Привет, мир!");', task: "Придумай одно действие, которое может происходить на странице после клика.", question: "Что JavaScript добавляет веб-странице?", options: ["Интерактивность и поведение", "Только цвет", "Структуру документа"], answer: 0 },
        { title: "Переменные и значения", time: "8 мин", type: "Урок + практика", intro: "Переменная хранит значение под понятным именем. В современном JavaScript для этого чаще всего используют const и let.", highlight: "Выбирай const, если не планируешь присваивать переменной новое значение.", code: 'const learner = "Аня";\\nlet lessonsDone = 0;\\nconsole.log(learner, lessonsDone);', task: "Создай переменные для своего имени и количества уроков, которые хочешь пройти сегодня.", question: "Какое ключевое слово подходит для значения, которое не меняется?", options: ["const", "let", "change"], answer: 0 },
        { title: "Типы данных", time: "8 мин", type: "Практика", intro: "Данные бывают разными: текст — string, числа — number, логические значения — boolean. Тип подсказывает, что можно делать со значением.", highlight: "Текст в JavaScript заключают в кавычки, например: \"Привет\".", code: 'const city = "Казань"; // string\\nconst age = 20; // number\\nconst learning = true; // boolean', task: "Определи тип данных у имени, возраста и ответа на вопрос «учусь ли я сегодня?».", question: "К какому типу относится значение true?", options: ["boolean", "string", "number"], answer: 0 }
      ]},
      { title: "Логика и функции", lessons: [
        { title: "Условия if / else", time: "9 мин", type: "Урок + практика", intro: "Условия позволяют программе выбирать действие в зависимости от ситуации. Выражение в скобках превращается в true или false.", highlight: "Сначала проверяется условие после if. Блок else срабатывает, если оно ложно.", code: 'if (lessonsDone > 0) {\\n  console.log("Отличное начало!");\\n} else {\\n  console.log("Время первого урока");\\n}', task: "Напиши условие, которое показывает сообщение, если сегодня прошёл хотя бы один урок.", question: "Какое слово задаёт альтернативную ветку условия?", options: ["else", "when", "otherwise"], answer: 0 },
        { title: "Функции: переиспользуем код", time: "9 мин", type: "Урок + практика", intro: "Функция — именованный блок кода, который можно вызвать при необходимости. Параметры передают ей данные, а return возвращает результат.", highlight: "Одна хорошо названная функция лучше повторённого несколько раз кода.", code: 'function greet(name) {\\n  return `Привет, ${name}!`;\\n}\\nconsole.log(greet("Маша"));', task: "Создай функцию, которая принимает имя и возвращает приветствие.", question: "Какое ключевое слово возвращает значение из функции?", options: ["return", "send", "back"], answer: 0 },
        { title: "Массивы и объекты", time: "10 мин", type: "Практика", intro: "Массив хранит упорядоченный список значений, а объект описывает сущность через пары ключ-значение.", highlight: "Индекс первого элемента массива всегда равен 0.", code: 'const topics = ["HTML", "CSS", "JavaScript"];\\nconst course = { name: "Веб-разработка", level: "старт" };', task: "Сохрани список любимых технологий в массив, а описание курса — в объект.", question: "С какого индекса начинается массив?", options: ["0", "1", "-1"], answer: 0 }
      ]},
      { title: "События и проект", lessons: [
        { title: "События в браузере", time: "9 мин", type: "Урок", intro: "События сообщают коду о действиях пользователя: клике, вводе текста или отправке формы. Обработчик определяет реакцию страницы.", highlight: "addEventListener помогает подписаться на событие и не смешивать HTML с логикой.", code: 'button.addEventListener("click", () => {\\n  console.log("Нажатие работает!");\\n});', task: "Добавь обработчик клика, который меняет текст на кнопке.", question: "Какое событие происходит при нажатии мышью?", options: ["click", "press", "mouse"], answer: 0 },
        { title: "Находим элементы страницы", time: "8 мин", type: "Урок + практика", intro: "DOM — представление HTML-страницы, с которым работает JavaScript. Можно найти элемент и изменить его текст, класс или атрибут.", highlight: "document.querySelector() находит первый элемент по CSS-селектору.", code: 'const title = document.querySelector("h1");\\ntitle.textContent = "Привет из JavaScript!";', task: "Найди заголовок на странице и измени его текст после нажатия кнопки.", question: "Что возвращает document.querySelector()?", options: ["Первый совпавший элемент", "Все стили страницы", "HTML-файл целиком"], answer: 0 },
        { title: "Проект: список задач", time: "20 мин", type: "Проект", intro: "Собери простой список дел: поле для ввода, кнопка добавления и перечень задач. Это первый интерактивный мини-проект.", highlight: "Разбей задачу на шаги: найти элементы, обработать клик, создать новый пункт списка.", code: 'const item = document.createElement("li");\\nitem.textContent = input.value;\\nlist.append(item);', task: "Добавь возможность отмечать задачу выполненной и удалять её из списка.", question: "Как создать новый элемент через JavaScript?", options: ["document.createElement()", "document.newTag()", "window.addElement()"], answer: 0 }
      ]}
    ]
  },
  {
    id: "python", name: "Python — код с нуля", shortName: "Python", icon: "Py", color: "#e7eee4", iconColor: "#55785b", kicker: "НАПРАВЛЕНИЕ 04 · 3 МОДУЛЯ",
    modules: [
      { title: "Старт с Python", lessons: [
        { title: "Что такое Python", time: "6 мин", type: "Видеоурок", intro: "Python — универсальный язык программирования с понятным синтаксисом. На нём создают сайты, анализируют данные и автоматизируют задачи.", highlight: "Python ценят за читаемый код и большое сообщество начинающих и опытных разработчиков.", code: 'print("Привет, мир!")', task: "Подумай, какую повторяющуюся задачу из жизни можно было бы автоматизировать.", question: "Почему Python часто выбирают для первого языка?", options: ["У него понятный читаемый синтаксис", "Он работает только на телефонах", "На нём нельзя ошибиться"], answer: 0 },
        { title: "Первая программа", time: "7 мин", type: "Урок + практика", intro: "Программа — это последовательность команд. Функция print() выводит данные, чтобы человек мог увидеть результат работы кода.", highlight: "В Python отступы важны: они показывают, какие команды относятся к одному блоку.", code: 'print("Я учусь программировать")\\nprint("Это моя первая программа")', task: "Напиши три команды print(): приветствие, своё имя и цель обучения.", question: "Какая функция выводит текст в Python?", options: ["print()", "show()", "write()"], answer: 0 },
        { title: "Переменные и типы", time: "8 мин", type: "Практика", intro: "Переменная связывает имя со значением. Python сам определяет тип: строка, целое число, дробное число или логическое значение.", highlight: "Имя переменной должно объяснять, что в ней хранится: например, user_name.", code: 'user_name = "Аня"\\nlessons_done = 1\\nis_learning = True\\nprint(user_name, lessons_done)', task: "Создай переменные для имени, любимого языка и числа уроков на сегодня.", question: "Как в Python присвоить значение переменной?", options: ["Через знак =", "Через двоеточие :", "Через стрелку ->"], answer: 0 }
      ]},
      { title: "Условия и циклы", lessons: [
        { title: "Условия if и else", time: "9 мин", type: "Урок + практика", intro: "Условная конструкция запускает разный код в зависимости от значения выражения. Двоеточие и отступ обозначают начало блока.", highlight: "В Python блоки кода выделяют отступами — обычно четырьмя пробелами.", code: 'lessons_done = 1\\nif lessons_done > 0:\\n    print("Ты уже начал!")\\nelse:\\n    print("Самое время начать")', task: "Проверь, больше ли число завершённых уроков нуля, и выведи подходящее сообщение.", question: "Что ставят в конце строки if перед блоком?", options: ["Двоеточие :", "Точку с запятой ;", "Запятую ,"], answer: 0 },
        { title: "Циклы for и while", time: "9 мин", type: "Урок + практика", intro: "Циклы повторяют действия. for удобен для перебора последовательности, while работает, пока условие истинно.", highlight: "Перед запуском while проверь, что условие когда-нибудь станет ложным.", code: 'for day in range(1, 4):\\n    print("День", day, "— учусь!")', task: "Выведи приветствие три раза с помощью цикла for.", question: "Какой цикл часто используют для перебора списка?", options: ["for", "repeat", "loop"], answer: 0 },
        { title: "Списки и словари", time: "10 мин", type: "Практика", intro: "Список хранит несколько значений в порядке добавления. Словарь хранит данные по ключам — так проще находить нужную информацию.", highlight: "Чтобы обратиться к первому элементу списка, используй индекс 0.", code: 'languages = ["Python", "JavaScript"]\\nstudent = {"name": "Аня", "level": "начинающий"}\\nprint(languages[0], student["name"])', task: "Создай список из трёх целей обучения и словарь с именем и уровнем.", question: "Как в Python создать пустой список?", options: ["[]", "{}", "()"], answer: 0 }
      ]},
      { title: "Функции и проект", lessons: [
        { title: "Пишем функции", time: "9 мин", type: "Урок + практика", intro: "Функция собирает повторно используемый код под одним именем. Она может принимать параметры и возвращать результат.", highlight: "Ключевое слово def начинает объявление функции.", code: 'def greet(name):\\n    return f"Привет, {name}!"\\n\\nprint(greet("Маша"))', task: "Напиши функцию, которая принимает название курса и возвращает фразу о начале обучения.", question: "Какое слово начинает функцию в Python?", options: ["def", "function", "func"], answer: 0 },
        { title: "Работа со строками", time: "8 мин", type: "Урок", intro: "Строки — это текстовые данные. Их можно объединять, менять регистр и вставлять переменные в форматированную строку.", highlight: "f-строка начинается с f перед кавычками и позволяет подставить значение в фигурных скобках.", code: 'name = "Аня"\\nmessage = f"Привет, {name}!"\\nprint(message.upper())', task: "Собери персональное приветствие из переменной с именем и сделай его заглавными буквами.", question: "Как обозначается f-строка?", options: ["Буквой f перед кавычками", "Знаком % после строки", "Ключевым словом format перед print"], answer: 0 },
        { title: "Проект: угадай число", time: "20 мин", type: "Проект", intro: "Напиши игру, в которой программа загадывает число, а игрок пытается угадать его. Используй переменные, условия и цикл.", highlight: "Рабочая игра даёт подсказки: загаданное число больше или меньше введённого.", code: 'secret = 7\\nguess = int(input("Твоё число: "))\\nif guess == secret:\\n    print("Угадал!")', task: "Добавь цикл попыток, подсказки и сообщение, когда число найдено.", question: "Какая функция получает ввод от пользователя в консоли?", options: ["input()", "read()", "scan()"], answer: 0 }
      ]}
    ]
  }
];

const storageKey = "kodovyi-sad-progress-v1";
const progress = loadProgress();
let activeCourseId = courses[0].id;
let activeLessonIndex = 0;
const courseList = document.querySelector("#course-list");
const moduleList = document.querySelector("#module-list");
const lessonPanel = document.querySelector("#lesson-panel");

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // The lesson remains usable if browser storage is disabled.
  }
}

function getCourse(id = activeCourseId) {
  return courses.find((course) => course.id === id);
}

function getLessons(course) {
  return course.modules.flatMap((module) => module.lessons.map((lesson) => ({ ...lesson, module: module.title })));
}

function lessonKey(courseId, index) {
  return `${courseId}:${index}`;
}

function isComplete(courseId, index) {
  return progress[lessonKey(courseId, index)] === true;
}

function completedCount(course) {
  return getLessons(course).filter((_, index) => isComplete(course.id, index)).length;
}

function renderCourseTabs() {
  courseList.innerHTML = courses.map((course) => {
    const total = getLessons(course).length;
    const done = completedCount(course);
    return `<button class="course-tab" type="button" role="tab" id="tab-${course.id}" aria-selected="${course.id === activeCourseId}" aria-controls="course-workspace" data-course="${course.id}">
      <span class="tab-icon" style="background:${course.color};color:${course.iconColor}">${course.icon}</span>
      <span class="tab-copy"><b>${course.shortName}</b><small>${done}/${total} уроков</small></span>
      <span class="tab-arrow" aria-hidden="true">›</span>
    </button>`;
  }).join("");
  courseList.querySelectorAll("[data-course]").forEach((tab) => tab.addEventListener("click", () => {
    activeCourseId = tab.dataset.course;
    activeLessonIndex = 0;
    render();
  }));
}

function renderModules(course) {
  let lessonIndex = 0;
  moduleList.innerHTML = course.modules.map((module, moduleIndex) => {
    const items = module.lessons.map((lesson) => {
      const currentIndex = lessonIndex++;
      const done = isComplete(course.id, currentIndex);
      return `<button class="lesson-item${done ? " is-done" : ""}" type="button" data-lesson="${currentIndex}" aria-current="${currentIndex === activeLessonIndex}">
        <span class="lesson-check" aria-hidden="true">${done ? "✓" : ""}</span>
        <span class="lesson-item-copy">${lesson.title}<small>${lesson.time} · ${lesson.type}</small></span>
      </button>`;
    }).join("");
    const moduleStart = course.modules.slice(0, moduleIndex).reduce((sum, item) => sum + item.lessons.length, 0);
    const doneInModule = module.lessons.filter((_, offset) => isComplete(course.id, moduleStart + offset)).length;
    return `<section class="module-group"><div class="module-heading"><span>МОДУЛЬ 0${moduleIndex + 1}</span><small>${doneInModule}/${module.lessons.length} урока</small></div>${items}</section>`;
  }).join("");
  moduleList.querySelectorAll("[data-lesson]").forEach((button) => button.addEventListener("click", () => {
    activeLessonIndex = Number(button.dataset.lesson);
    render();
  }));
}

function renderLesson(course) {
  const lesson = getLessons(course)[activeLessonIndex];
  const done = isComplete(course.id, activeLessonIndex);
  lessonPanel.innerHTML = `<div class="lesson-meta"><span class="lesson-pill">${lesson.type}</span><span>${lesson.module}</span><span>·</span><span>${lesson.time}</span></div>
    <h4>${lesson.title}</h4>
    <p class="lesson-intro">${lesson.intro}</p>
    <div class="lesson-highlight">${lesson.highlight}</div>
    <pre class="code-sample"><span class="code-language">${course.shortName} · ПРИМЕР</span><code>${escapeHtml(lesson.code)}</code></pre>
    <div class="task-box"><b>✦ Попробуй сам</b><p>${lesson.task}</p></div>
    <div class="task-box quiz-box"><b>Быстрая проверка</b><p>${lesson.question}</p><div class="quiz-options">${lesson.options.map((option, index) => `<button class="quiz-option" type="button" data-answer="${index}">${option}</button>`).join("")}</div><p class="quiz-feedback" aria-live="polite"></p></div>
    <div class="lesson-footer"><small>Урок ${activeLessonIndex + 1} из ${getLessons(course).length}</small><button class="complete-button${done ? " is-done" : ""}" type="button">${done ? "✓ Урок пройден" : "Отметить как пройденный"}</button></div>`;
  lessonPanel.querySelector(".complete-button").addEventListener("click", () => {
    progress[lessonKey(course.id, activeLessonIndex)] = !done;
    saveProgress();
    render();
  });
  lessonPanel.querySelectorAll(".quiz-option").forEach((option) => option.addEventListener("click", () => {
    const feedback = lessonPanel.querySelector(".quiz-feedback");
    const correct = Number(option.dataset.answer) === lesson.answer;
    feedback.textContent = correct ? "Верно! Отлично справляешься." : "Пока нет — попробуй ещё раз.";
    feedback.classList.toggle("is-wrong", !correct);
  }));
}

function renderProgress(course) {
  const total = getLessons(course).length;
  const done = completedCount(course);
  const percent = Math.round(done / total * 100);
  document.querySelector("#course-icon").innerHTML = course.icon;
  document.querySelector("#course-icon").style.background = course.color;
  document.querySelector("#course-icon").style.color = course.iconColor;
  document.querySelector("#course-kicker").textContent = course.kicker;
  document.querySelector("#course-title").textContent = course.name;
  document.querySelector("#course-completion-label").textContent = `${done} из ${total} уроков · ${percent}%`;
  document.querySelector("#course-progress").style.width = `${percent}%`;
  const overallTotal = courses.reduce((sum, item) => sum + getLessons(item).length, 0);
  const overallDone = courses.reduce((sum, item) => sum + completedCount(item), 0);
  const overallPercent = Math.round(overallDone / overallTotal * 100);
  document.querySelector("#overall-percent").textContent = `${overallPercent}%`;
  document.querySelector("#overall-progress").style.width = `${overallPercent}%`;
  document.querySelector("#overall-caption").textContent = overallDone ? `Пройдено ${overallDone} из ${overallTotal} уроков — так держать!` : "Начни первый урок — и путь начнётся";
}

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function render() {
  const course = getCourse();
  renderCourseTabs();
  renderProgress(course);
  renderModules(course);
  renderLesson(course);
}

render();

const RUSSIAN_NUMBER = ["один", "два", "три", "четыре", "пять", "шесть", "семь"];

const COURSE_CONFIG = {
  html: {
    title: "HTML", name: "HTML — структура веб-страниц", icon: "</>",
    color: "#f7e9de", accent: "#b77757",
    intro: "HTML учит разбирать документ по смыслу: теги, заголовки, ссылки, формы и доступность. Ты сначала создашь каркас, потом соберёшь типовую и адаптивную страницу.",
    modules: [
      ["Первый документ", "doctype, html, head, body, кодировка"],
      ["Теги текста", "заголовки, абзацы, акцентирование, списки"],
      ["Ссылки", "внутренние и внешние адреса, якоря"],
      ["Изображения", "alt, размеры, picture и адаптивные форматы"],
      ["Таблицы", "caption, thead, tbody, th и td"],
      ["Формы", "input, label, textarea, select, кнопки"],
      ["Семантика", "header, nav, main, article, aside, footer"],
      ["Мультимедиа", "video, audio, source и встроенные элементы"],
      ["Доступность", "focus, клавиатура, метки и контекст"],
      ["Метаданные", "title, description, viewport и Open Graph"],
      ["Пути и ресурсы", "относительные, абсолютные и корневые пути"],
      ["Валидация", "правильная вложенность и стандарт HTML"],
      ["Компоненты", "карточки, навигация и разделы портфолио"],
      ["Производительность", "lazy loading, размеры и приоритеты"],
      ["Безопасность разметки", "безопасные ссылки и встроенное содержимое"],
      ["Итоговый проект", "полная семантическая и доступная страница"]
    ]
  },
  css: {
    title: "CSS", name: "CSS — оформление интерфейсов", icon: "✳",
    color: "#e8e9f5", accent: "#7678ab",
    intro: "CSS раскрывает устройство каскада, модели блока, типографики и макетов. Курс ведёт от первого правила до адаптивной сетки и реального интерфейса.",
    modules: [
      ["Подключение CSS", "селекторы, правила и порядок подключения"],
      ["Каскад", "специфичность, наследование, !important"],
      ["Цвета", "HEX, rgb, hsl, переменные и контраст"],
      ["Типографика", "font, rem, line-height и читаемость"],
      ["Модель блока", "content, padding, border, margin"],
      ["Позиционирование", "relative, absolute, fixed, sticky"],
      ["Flexbox", "оси, выравнивание, gap и перенос"],
      ["CSS Grid", "колонки, строки, areas и fr"],
      ["Адаптивность", "media queries и mobile-first"],
      ["Псевдоклассы", "hover, focus, active, states"],
      ["Псевдоэлементы", "before, after и декоративное оформление"],
      ["Анимации", "transition, keyframes и reduced motion"],
      ["Формы", "states, validation и доступные поля"],
      ["Компоненты", "кнопки, карточки, меню и модальные окна"],
      ["Архитектура CSS", "переменные, слои и масштабируемые классы"],
      ["Итоговый проект", "адаптивная презентационная страница"]
    ]
  },
  js: {
    title: "JavaScript", name: "JavaScript — интерактивность", icon: "JS",
    color: "#f4edcf", accent: "#a48637",
    intro: "JavaScript развивает мышление через значения, функции, события и DOM. Курс объясняет не только синтаксис, но и отладку, браузерные ограничения и структуру решений.",
    modules: [
      ["Основы", "script, console, выражения и синтаксис"],
      ["Переменные", "const, let, область видимости"],
      ["Типы данных", "string, number, boolean, undefined, null"],
      ["Операторы", "арифметика, сравнение и логика"],
      ["Строки", "интерполяция, методы и форматирование"],
      ["Массивы", "элементы, индексы, методы и перебор"],
      ["Объекты", "свойства, методы и дескрипторы"],
      ["Условия", "if, else, ternary и switch"],
      ["Функции", "параметры, return, arrow и замыкания"],
      ["Циклы", "for, while, for...of, break"],
      ["Обработка ошибок", "try, catch, throw и отладка"],
      ["DOM", "поиск, изменение и создание элементов"],
      ["События", "click, submit, input и делегирование"],
      ["Формы", "value, validation и preventDefault"],
      ["Асинхронность", "Promise, async/await и fetch"],
      ["Итоговый проект", "интерактивное приложение в браузере"]
    ]
  },
  python: {
    title: "Python", name: "Python — логика и приложения", icon: "Py",
    color: "#e7eee4", accent: "#55785b",
    intro: "Python начинается с понятийного поиска решения и пошагового исполнения. От установки до условий, for, while, range, функций, файлов, модулей и консольных проектов.",
    modules: [
      ["Подготовка", "установка, терминал, VS Code и PyCharm"],
      ["Первая программа", "print, ввод и чтение ошибок"],
      ["Переменные", "имена, присваивание и reassign"],
      ["Типы данных", "int, float, str, bool и None"],
      ["Цикл for", "перебор последовательности и вложенный for"],
      ["Цикл while", "условие продолжения и выход из loop"],
      ["Функция range()", "границы, шаг и обратный отсчёт"],
      ["Строки", "индексы, срезы и методы"],
      ["Коллекции", "list, tuple, set и dict"],
      ["Условия", "if, elif, else и вложенные ветки"],
      ["Сравнения", "==, is, and, or, not"],
      ["Функции", "def, параметры, return и scope"],
      ["Исключения", "try, except, finally и raise"],
      ["Файлы", "open, with, чтение и запись"],
      ["Модули", "import, пакет и виртуальное окружение"],
      ["Итоговый проект", "консольное приложение и тестирование"]
    ]
  }
};

function buildCourse(id, config) {
  const modules = config.modules.map(([moduleTitle, scope], moduleIndex) => {
    const lessons = RUSSIAN_NUMBER.map((numberWord, partIndex) => {
      const step = partIndex + 1;
      const lessonTitle = `${moduleTitle}: часть ${step} — ${lessonName(id, moduleTitle, step)}`;
      return makeLesson(id, lessonTitle, scope, moduleIndex, step);
    });
    return { title: `Модуль ${moduleIndex + 1}: ${moduleTitle}`, scope, lessons };
  });
  return { id, title: config.title, name: config.name, icon: config.icon, color: config.color, accent: config.accent, intro: config.intro, modules };
}

function lessonName(id, topic, step) {
  const prefixes = {
    html: ["основа и правила", "подробный синтаксис", "пример разметки", "практика с тегами", "ошибки и проверка", "доступность", "мини-проект"],
    css: ["основное правило", "детали синтаксиса", "пример интерфейса", "упражнение", "типичные ошибки", "разбор состояния", "мини-проект"],
    js: ["понятие и исполнение", "синтаксис", "пример в консоли", "упражнение", "ошибки и отладка", "полезные варианты", "мини-задача"],
    python: ["что изучаем", "подробный пример", "пошаговое выполнение", "самостоятельное упражнение", "частые ошибки", "альтернативный подход", "мини-проект"]
  };
  return prefixes[id][step - 1];
}

function makeLesson(id, title, scope, moduleIndex, step) {
  const example = getExample(id, scope, step);
  const task = getTask(id, scope, step);
  const solution = getSolution(id, scope, step);
  const intro = getIntro(id, title, scope, step);
  return {
    title,
    time: step === 7 ? "25–35 мин" : "12–18 мин",
    type: step === 7 ? "Практический проект" : `Раздел ${step}`,
    intro,
    points: getPoints(id, scope, step),
    code: example,
    task,
    solution,
    hint: getHint(id, scope, step)
  };
}

function getIntro(id, title, scope, step) {
  const starts = {
    html: "HTML описывает смысл содержимого страницы.",
    css: "CSS описывает внешний вид и расположение элементов.",
    js: "JavaScript описывает действие и реакцию интерфейса.",
    python: "Python выполняет инструкции последовательно и делает результат проверяемым."
  };
  const steps = [
    "На этом уроке разберём назначение темы и базовые термины.",
    "Пойми, из каких частей состоит конструкция и зачем нужна каждая часть.",
    "Разберём готовый пример построчно и проследим ход выполнения.",
    "Перепиши пример по памяти и измени его под собственные данные.",
    "Сейчас отделяем частые ошибки от правильного решения.",
    "Посмотри более практичный вариант и сравни его с базовым.",
    "На финальной практике собери мини-проект по этой теме."
  ];
  return `${starts[id]} Тема: «${scope}». ${steps[step - 1]}`;
}

function getPoints(id, scope, step) {
  const base = {
    html: [["Тег", "Называет смысл элемента."], ["Атрибут", "Добавляет элементу уточняющее значение."], ["Вложенность", "Родительские и дочерние элементы формируют дерево."], ["Проверка", "Нарушенная вложенность ломает структуру документа."]],
    css: [["Селектор", "Выбирает элементы, к которым применяется правило."], ["Свойство", "Описывает конкретную часть оформления."], ["Значение", "Определяет величину или вид свойства."], ["Каскад", "Определяет победившее правило при конфликте."]],
    js: [["Выражение", "Создаёт или вычисляет значение."], ["Инструкция", "Просит программу выполнить действие."], ["Состояние", "Данные, которые меняются во время работы."], ["Проверка", "Ошибку следует искать по фактическому значению и шагу исполнения."]],
    python: [["Выражение", "Возвращает значение или выполняет вычисление."], ["Инструкция", "Запускает действие в программе."], ["Переменная", "Связывает имя с сохранённым значением."], ["Пошаговость", "Python обычно выполняет строки сверху вниз."]]
  };
  const extra = [
    ["Практика", `В этой части тема разбирается через «${scope}» на реальной задаче.`],
    ["Результат", "Объясняй решение вслух: входные данные, действие и ожидаемый вывод."]
  ];
  return step === 7 ? base[id].concat([extra[1]]) : base[id];
}

function getExample(id, scope, step) {
  const examples = {
    html: [
      "<main>\n  <h1>Моя страница</h1>\n  <p>Текст раздела.</p>\n</main>",
      "<section id=\"about\">\n  <h2>Обо мне</h2>\n  <p>Описание и основные сведения.</p>\n</section>",
      "<article>\n  <h2>Название статьи</h2>\n  <p>Содержательный абзац.</p>\n</article>",
      "<ul>\n  <li>Первый пункт</li>\n  <li>Второй пункт</li>\n</ul>",
      "<!-- Проверяй закрывающие теги и вложенность -->\n<a href=\"#about\">Перейти к разделу</a>",
      "<nav aria-label=\"Основная навигация\">\n  <a href=\"#work\">Проекты</a>\n</nav>",
      "<header>Шапка</header>\n<main>Основное содержимое</main>\n<footer>Подвал</footer>"
    ],
    css: [
      ".card {\n  color: #232722;\n  background: #fffefa;\n}",
      ".card {\n  padding: 1.25rem;\n  border-radius: 12px;\n}",
      ":root { --accent: #46664e; }\n.button { color: var(--accent); }",
      ".layout {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}",
      ".button:focus-visible {\n  outline: 3px solid #66876a;\n  outline-offset: 3px;\n}",
      "@media (max-width: 600px) {\n  .layout { grid-template-columns: 1fr; }\n}",
      ".card:hover {\n  transform: translateY(-4px);\n  transition: 180ms ease;\n}"
    ],
    js: [
      "const title = document.querySelector(\"h1\");\nconsole.log(title.textContent);",
      "let count = 0;\ncount = count + 1;\nconsole.log(count);",
      "const name = \"Аня\";\nconst score = 10;\nconst ready = true;",
      "if (score >= 10) {\n  console.log(\"Готово\");\n}",
      "function calculate(a, b) {\n  return a + b;\n}",
      "button.addEventListener(\"click\", () => {\n  message.textContent = \"Готово\";\n});",
      "const items = [\"HTML\", \"CSS\", \"JavaScript\"];\nfor (const item of items) {\n  console.log(item);\n}"
    ],
    python: [
      "message = \"Привет\"\nprint(message)",
      "number = int(input(\"Число: \"))\nprint(number * 2)",
      "for item in [\"HTML\", \"CSS\", \"Python\"]:\n    print(item)",
      "count = 0\nwhile count < 3:\n    print(count)\n    count += 1",
      "for number in range(1, 6):\n    print(number)",
      "def greet(name):\n    return f\"Привет, {name}!\"",
      "tasks = []\ndef add_task(task):\n    tasks.append(task)\nadd_task(\"Изучить тему\")"
    ]
  };
  return examples[id][(step - 1) % 7];
}

function getTask(id, scope, step) {
  const action = [
    "Объясни назначение темы и выдели три обязательных элемента.",
    "Запиши полный синтаксис для базового примера без копирования.",
    "Разбери пример построчно и напиши краткий комментарий для каждой строки.",
    "Самостоятельно адаптируй пример под собственные данные.",
    "Найди три возможные ошибки и запиши способ исправления.",
    "Сравни базовый и более компактный вариант решения.",
    `Собери мини-проект по теме «${scope}» и проверь два крайних случая.`
  ];
  return `${action[step - 1]} Язык: ${COURSE_CONFIG[id].title}.`;
}

function getSolution(id, scope, step) {
  return `${getExample(id, scope, step)}\n\n// Практический вывод:\n// Результат должен соответствовать теме «${scope}».\n// Проверьте границы входных данных, названия и регистр.`;
}

function getHint(id, scope, step) {
  const hints = {
    html: "Начни с валидной вложенности и проверь каждый открывающий тег закрывающим.",
    css: "Сначала проверь синтаксис свойства, затем селектор и специфичность.",
    js: "Проверь тип данных и точку, где значение меняется или передаётся в функцию.",
    python: "Выполни код построчно и проследи имя переменной и отступы."
  };
  return `${hints[id]} Для темы «${scope}» составь решение из входных данных, действия и результата.`;
}

const COURSE_DATA = Object.keys(COURSE_CONFIG).map((id) => buildCourse(id, COURSE_CONFIG[id]));

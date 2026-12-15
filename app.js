const courses = COURSE_DATA;
const progressKey = "kodovyi-sad-progress-v2";
const draftKey = "kodovyi-sad-drafts-v1";
const progress = readStorage(progressKey, {});
const drafts = readStorage(draftKey, {});
let activeCourseId = courses[0].id;
let activeLessonIndex = 0;
const courseList = document.querySelector("#course-list");
const moduleList = document.querySelector("#module-list");
const lessonPanel = document.querySelector("#lesson-panel");

function readStorage(key, fallback) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "null");
    return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Keep lessons usable when browser storage is disabled or full.
  }
}

function getCourse(id = activeCourseId) {
  return courses.find((course) => course.id === id);
}

function getLessons(course) {
  return course.modules.flatMap((module) => module.lessons.map((lesson) => ({ ...lesson, module: module.title })));
}

function progressId(courseId, index) {
  return `${courseId}:${index}`;
}

function isComplete(courseId, index) {
  return progress[progressId(courseId, index)] === true;
}

function completedCount(course) {
  return getLessons(course).filter((_, index) => isComplete(course.id, index)).length;
}

function escapeHtml(text) {
  return String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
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
        <span class="lesson-item-copy">${escapeHtml(lesson.title)}<small>${escapeHtml(lesson.time)} · ${escapeHtml(lesson.type)}</small></span>
      </button>`;
    }).join("");
    const moduleStart = course.modules.slice(0, moduleIndex).reduce((sum, item) => sum + item.lessons.length, 0);
    const doneInModule = module.lessons.filter((_, offset) => isComplete(course.id, moduleStart + offset)).length;
    return `<section class="module-group"><div class="module-heading"><span>МОДУЛЬ 0${moduleIndex + 1}</span><small>${doneInModule}/${module.lessons.length} уроков</small></div>${items}</section>`;
  }).join("");
  moduleList.querySelectorAll("[data-lesson]").forEach((button) => button.addEventListener("click", () => {
    activeLessonIndex = Number(button.dataset.lesson);
    render();
  }));
}

function renderLesson(course) {
  const lesson = getLessons(course)[activeLessonIndex];
  const done = isComplete(course.id, activeLessonIndex);
  const points = lesson.points.map(([title, detail]) => `<li><b>${escapeHtml(title)}.</b> ${escapeHtml(detail)}</li>`).join("");
  const resourceLinks = lesson.links?.length
    ? `<div class="resource-links">${lesson.links.map((link) => `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} <span aria-hidden="true">↗</span></a>`).join("")}</div>`
    : "";
  const exerciseMarkup = lesson.exercise ? `
    <section class="exercise-box" aria-labelledby="exercise-heading">
      <div class="exercise-heading"><span class="exercise-icon" aria-hidden="true">⌘</span><div><h5 id="exercise-heading">Твоя практика</h5><p>Напиши решение сам. Автопроверка подскажет, каких частей не хватает.</p></div></div>
      <p class="exercise-prompt">${escapeHtml(lesson.task)}</p>
      <label class="sr-only" for="code-editor">Поле для кода</label>
      <textarea class="code-editor" id="code-editor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" placeholder="Напиши своё решение здесь…" aria-label="Поле для кода задания"></textarea>
      <div class="exercise-controls"><button class="check-code-button" type="button">Проверить решение <span aria-hidden="true">→</span></button><button class="reset-code-button" type="button">Очистить поле</button><span class="exercise-language">${course.shortName}</span></div>
      <p class="exercise-feedback" aria-live="polite"></p>
      <ul class="check-results" aria-live="polite"></ul>
      <details class="exercise-hint"><summary>Подсказка к заданию</summary><p>${escapeHtml(lesson.hint)}</p></details>
    </section>` : `
    <section class="task-box"><b>Попробуй сам</b><p>${escapeHtml(lesson.task)}</p></section>`;
  lessonPanel.innerHTML = `<div class="lesson-meta"><span class="lesson-pill">${escapeHtml(lesson.type)}</span><span>${escapeHtml(lesson.module)}</span><span>·</span><span>${escapeHtml(lesson.time)}</span></div>
    <h4>${escapeHtml(lesson.title)}</h4>
    <p class="lesson-intro">${escapeHtml(lesson.intro)}</p>
    <div class="lesson-concepts"><h5>Разберём по шагам</h5><ul>${points}</ul></div>
    ${resourceLinks}
    <div class="lesson-highlight">${escapeHtml(lesson.hint)}</div>
    <pre class="code-sample"><span class="code-language">${course.shortName} · ПРИМЕР</span><code>${escapeHtml(lesson.code)}</code></pre>
    ${exerciseMarkup}
    <div class="lesson-footer"><small>Урок ${activeLessonIndex + 1} из ${getLessons(course).length}${done ? " · пройден" : ""}</small>${lesson.exercise ? `<span class="lesson-complete-status">${done ? "✓ Решение принято" : "Пройди автопроверку, чтобы сохранить прогресс"}</span>` : `<button class="complete-button${done ? " is-done" : ""}" type="button">${done ? "✓ Урок пройден" : "Отметить как пройденный"}</button>`}</div>`;

  if (!lesson.exercise) {
    lessonPanel.querySelector(".complete-button").addEventListener("click", () => {
      progress[progressId(course.id, activeLessonIndex)] = !done;
      saveStorage(progressKey, progress);
      render();
    });
    return;
  }

  const editor = lessonPanel.querySelector("#code-editor");
  const draftId = progressId(course.id, activeLessonIndex);
  editor.value = Object.hasOwn(drafts, draftId) ? drafts[draftId] : "";
  editor.addEventListener("input", () => {
    drafts[draftId] = editor.value;
    saveStorage(draftKey, drafts);
  });
  lessonPanel.querySelector(".reset-code-button").addEventListener("click", () => {
    editor.value = "";
    drafts[draftId] = editor.value;
    saveStorage(draftKey, drafts);
    lessonPanel.querySelector(".exercise-feedback").textContent = "";
    lessonPanel.querySelector(".check-results").replaceChildren();
  });
  lessonPanel.querySelector(".check-code-button").addEventListener("click", () => checkExercise(lesson, editor.value));
}

function checkExercise(lesson, source) {
  const cleanSource = sourceForChecking(getCourse().id, source);
  const results = lesson.exercise.checks.map(([label, pattern]) => ({
    label,
    passed: new RegExp(pattern, "im").test(cleanSource)
  }));
  const resultList = lessonPanel.querySelector(".check-results");
  resultList.innerHTML = results.map((result) => `<li class="${result.passed ? "check-passed" : "check-missed"}"><span aria-hidden="true">${result.passed ? "✓" : "○"}</span>${escapeHtml(result.label)}</li>`).join("");
  const passed = results.filter((result) => result.passed).length;
  const feedback = lessonPanel.querySelector(".exercise-feedback");
  if (passed === results.length) {
    progress[progressId(activeCourseId, activeLessonIndex)] = true;
    saveStorage(progressKey, progress);
    feedback.textContent = "Все проверки пройдены — отлично! Урок добавлен в твой прогресс.";
    feedback.className = "exercise-feedback is-success";
    renderProgress(getCourse());
    renderModules(getCourse());
    const status = lessonPanel.querySelector(".lesson-complete-status");
    status.textContent = "✓ Решение принято";
    lessonPanel.querySelector(".lesson-footer small").textContent = `Урок ${activeLessonIndex + 1} из ${getLessons(getCourse()).length} · пройден`;
  } else {
    feedback.textContent = `Пока пройдено ${passed} из ${results.length} проверок. Используй подсказку и попробуй ещё раз.`;
    feedback.className = "exercise-feedback is-error";
  }
}

function sourceForChecking(courseId, source) {
  if (courseId === "html") return source.replace(/<!--[\s\S]*?-->/g, "");
  if (courseId === "css") return source.replace(/\/\*[\s\S]*?\*\//g, "");
  if (courseId === "js") return source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
  return source.replace(/#.*$/gm, "");
}

function renderProgress(course) {
  const total = getLessons(course).length;
  const done = completedCount(course);
  const percent = Math.round(done / total * 100);
  document.querySelector("#course-icon").innerHTML = course.icon;
  document.querySelector("#course-icon").style.background = course.color;
  document.querySelector("#course-icon").style.color = course.iconColor;
  document.querySelector("#course-kicker").textContent = `НАПРАВЛЕНИЕ · ${course.modules.length} МОДУЛЕЙ`;
  document.querySelector("#course-title").textContent = course.name;
  document.querySelector("#course-completion-label").textContent = `${done} из ${total} уроков · ${percent}%`;
  document.querySelector("#course-progress").style.width = `${percent}%`;
  const overallTotal = courses.reduce((sum, item) => sum + getLessons(item).length, 0);
  const overallDone = courses.reduce((sum, item) => sum + completedCount(item), 0);
  const overallPercent = Math.round(overallDone / overallTotal * 100);
  document.querySelector("#overall-percent").textContent = `${overallPercent}%`;
  document.querySelector("#overall-progress").style.width = `${overallPercent}%`;
  document.querySelector("#overall-caption").textContent = overallDone ? `Пройдено ${overallDone} из ${overallTotal} уроков — так держать!` : "Начни с настройки и первого задания";
  document.querySelector("#course-count").textContent = String(courses.length).padStart(2, "0");
  document.querySelector("#total-lessons").textContent = overallTotal;
}

function render() {
  const course = getCourse();
  renderCourseTabs();
  renderProgress(course);
  renderModules(course);
  renderLesson(course);
}

render();

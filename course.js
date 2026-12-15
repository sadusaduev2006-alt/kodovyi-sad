const courseId = new URLSearchParams(location.search).get("course");
const course = COURSE_DATA.find((item) => item.id === courseId) || COURSE_DATA[0];
const progressKey = "kodovyi-sad-course-progress-v4";
let progress = readProgress();
let selectedLesson = 0;

const moduleNavigation = document.querySelector("#module-navigation");
const lessonTitle = document.querySelector("#lesson-title");

function readProgress() {
  try { return JSON.parse(localStorage.getItem(progressKey) || "{}") || {}; }
  catch { return {}; }
}

function saveProgress() {
  localStorage.setItem(progressKey, JSON.stringify(progress));
}

function lessons() {
  return course.modules.flatMap((module) => module.lessons.map((lesson) => ({ ...lesson, module: module.title })));
}

function lessonKey(index) {
  return `${course.id}:${index}`;
}

function escapeText(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function renderCourseHeader() {
  document.title = `${course.name} — Кодовый сад`;
  document.querySelector("#course-program-icon").textContent = course.icon;
  document.querySelector("#course-program-icon").style.background = course.color;
  document.querySelector("#course-program-icon").style.color = course.accent;
  document.querySelector("#course-program-title").textContent = course.name;
  document.querySelector("#course-program-intro").textContent = course.intro;
  document.querySelector("#course-program-kicker").textContent = `ПОЛНЫЙ КУРС · ${lessons().length} УРОКОВ`;
  document.querySelector("#example-language").textContent = course.title;
  renderProgress();
}

function renderProgress() {
  const all = lessons();
  const completed = all.filter((_, index) => progress[lessonKey(index)]).length;
  const percent = all.length ? Math.round(completed / all.length * 100) : 0;
  document.querySelector("#course-progress-percent").textContent = `${percent}%`;
  document.querySelector("#course-progress-bar").style.width = `${percent}%`;
  document.querySelector("#course-progress-caption").textContent = `${completed} из ${all.length} уроков пройдено`;
}

function renderModules() {
  let offset = 0;
  moduleNavigation.innerHTML = course.modules.map((module, moduleIndex) => {
    const start = offset;
    const completed = module.lessons.filter((_, index) => progress[lessonKey(start + index)]).length;
    const items = module.lessons.map((lesson, lessonIndex) => {
      const index = start + lessonIndex;
      return `<button type="button" class="module-lesson${index === selectedLesson ? " is-active" : ""}${progress[lessonKey(index)] ? " is-complete" : ""}" data-index="${index}">
        <span>${progress[lessonKey(index)] ? "✓" : String(index + 1).padStart(3, "0")}</span><b>${escapeText(lesson.title)}</b>
      </button>`;
    }).join("");
    offset += module.lessons.length;
    return `<section class="module-navigation-section">
      <button class="module-navigation-head" type="button" aria-expanded="${moduleIndex === 0 ? "true" : "false"}">
        <span><small>МОДУЛЬ ${String(moduleIndex + 1).padStart(2, "0")}</small><b>${escapeText(module.title.replace(/^Модуль \d+: /, ""))}</b></span>
        <em>${completed}/${module.lessons.length}</em>
      </button>
      <div class="module-navigation-lessons${moduleIndex === 0 ? " is-open" : ""}">${items}</div>
    </section>`;
  }).join("");

  moduleNavigation.querySelectorAll(".module-navigation-head").forEach((button) => {
    button.addEventListener("click", () => {
      const lessonsBlock = button.nextElementSibling;
      const open = lessonsBlock.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
    });
  });
  moduleNavigation.querySelectorAll("[data-index]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedLesson = Number(button.dataset.index);
      ensureModuleOpen(selectedLesson);
      renderLesson();
      renderModules();
    });
  });
}

function ensureModuleOpen(index) {
  let offset = 0;
  for (let moduleIndex = 0; moduleIndex < course.modules.length; moduleIndex++) {
    if (index < offset + course.modules[moduleIndex].lessons.length) {
      requestAnimationFrame(() => {
        const sections = moduleNavigation.querySelectorAll(".module-navigation-section");
        sections.forEach((section, i) => {
          const list = section.querySelector(".module-navigation-lessons");
          const head = section.querySelector(".module-navigation-head");
          list.classList.toggle("is-open", i === moduleIndex);
          head.setAttribute("aria-expanded", String(i === moduleIndex));
        });
      });
      break;
    }
    offset += course.modules[moduleIndex].lessons.length;
  }
}

function renderLesson() {
  const all = lessons();
  const lesson = all[selectedLesson];
  document.querySelector("#lesson-breadcrumb").textContent = lesson.module;
  document.querySelector("#lesson-count").textContent = `Урок ${selectedLesson + 1} из ${all.length}`;
  lessonTitle.textContent = lesson.title;
  document.querySelector("#lesson-lead").textContent = lesson.intro;
  document.querySelector("#lesson-points").innerHTML = lesson.points.map(([name, description]) =>
    `<article><h4>${escapeText(name)}</h4><p>${escapeText(description)}</p></article>`
  ).join("");
  document.querySelector("#lesson-example").textContent = lesson.code;
  const output = document.querySelector("#program-output");
  output.hidden = !lesson.output;
  document.querySelector("#lesson-output").textContent = lesson.output || "";
  document.querySelector("#lesson-task").textContent = lesson.task;
  document.querySelector("#lesson-solution").textContent = lesson.solution;
  document.querySelector("#lesson-hint").textContent = lesson.hint;
  document.querySelector(".solution-block").removeAttribute("open");

  const completeButton = document.querySelector("#complete-lesson");
  const completed = Boolean(progress[lessonKey(selectedLesson)]);
  completeButton.textContent = completed ? "✓ Пройдено" : "Отметить пройденным";
  completeButton.classList.toggle("is-done", completed);
  document.querySelector("#previous-lesson").disabled = selectedLesson === 0;
  document.querySelector("#next-lesson").disabled = selectedLesson === all.length - 1;
  document.querySelector(".lesson-reader").scrollTo({ top: 0, behavior: "instant" });
}

document.querySelector("#complete-lesson").addEventListener("click", () => {
  progress[lessonKey(selectedLesson)] = !progress[lessonKey(selectedLesson)];
  saveProgress();
  renderProgress();
  renderModules();
  renderLesson();
});

document.querySelector("#previous-lesson").addEventListener("click", () => {
  if (selectedLesson > 0) {
    selectedLesson--;
    ensureModuleOpen(selectedLesson);
    renderModules();
    renderLesson();
  }
});

document.querySelector("#next-lesson").addEventListener("click", () => {
  if (selectedLesson < lessons().length - 1) {
    selectedLesson++;
    ensureModuleOpen(selectedLesson);
    renderModules();
    renderLesson();
  }
});

renderCourseHeader();
renderModules();
renderLesson();

const grid = document.querySelector("#course-card-grid");
const progressKey = "kodovyi-sad-course-progress-v4";

function readProgress() {
  try { return JSON.parse(localStorage.getItem(progressKey) || "{}") || {}; }
  catch { return {}; }
}

function courseLessonCount(course) {
  return course.modules.reduce((sum, module) => sum + module.lessons.length, 0);
}

function courseProgress(course, progress) {
  let completed = 0;
  let index = 0;
  for (const module of course.modules) {
    for (const lesson of module.lessons) {
      if (progress[`${course.id}:${index}`]) completed++;
      index++;
    }
  }
  const total = courseLessonCount(course);
  return { completed, total, percent: total ? Math.round(completed / total * 100) : 0 };
}

function renderCards() {
  if (!grid) return;
  const progress = readProgress();
  const totalLessons = COURSE_DATA.reduce((sum, course) => sum + courseLessonCount(course), 0);
  const totalElement = document.querySelector("#total-lessons");
  if (totalElement) totalElement.textContent = totalLessons;
  grid.innerHTML = COURSE_DATA.map((course) => {
    const stats = courseProgress(course, progress);
    return `<article class="course-card" style="--course-color:${course.color};--course-accent:${course.accent}">
      <div class="course-card-top"><span class="course-card-icon">${course.icon}</span><span>${course.modules.length} модулей</span></div>
      <h3>${course.name}</h3>
      <p>${course.intro}</p>
      <div class="course-card-meta"><span>${stats.total} уроков</span><span>${stats.completed ? `${stats.percent}% пройдено` : "Можно начать"}</span></div>
      <div class="course-card-progress"><span style="width:${stats.percent}%"></span></div>
      <a class="course-card-button" href="course.html?course=${course.id}">Открыть курс <span aria-hidden="true">→</span></a>
    </article>`;
  }).join("");
  document.querySelectorAll(".course-card").forEach((card) => {
    card.addEventListener("mouseenter", () => card.classList.add("is-hovered"));
  });
}

renderCards();

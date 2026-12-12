import {
  AREAS,
  PROFILE,
  PROJECTS,
  SERVICES,
  contactLinks,
  demoUrl,
  filterFromHash,
  projectsIn,
  repoUrl,
} from "./content.js";

const $ = (sel) => document.querySelector(sel);

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  for (const child of children) node.append(child);
  return node;
}

// Theme: saved choice wins, otherwise follow the system setting.
const THEME_KEY = "kevin-theme";
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const toggle = $("#theme-toggle");
  toggle.setAttribute("aria-pressed", String(theme === "dark"));
  toggle.querySelector(".label").textContent = theme === "dark" ? "Light" : "Dark";
}
function initialTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
applyTheme(initialTheme());
$("#theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

// Profile text.
$("#hero-title").textContent = PROFILE.name;
$("#hero-role").textContent = PROFILE.role;
$("#hero-summary").textContent = PROFILE.summary;
$("#hero-location").textContent = PROFILE.location;
$("#project-count").textContent = String(PROJECTS.length);
$("#hero-github").href = `https://github.com/${PROFILE.github}`;

// Projects and filters.
function projectCard(project) {
  const links = [el("a", { href: repoUrl(project.repo), text: "Code" })];
  if (project.demo) links.push(el("a", { href: demoUrl(project.repo), text: "Live demo" }));
  return el("li", { class: "project", "data-area": project.area }, [
    el("p", { class: "area", text: AREAS[project.area] }),
    el("h3", { text: project.name }),
    el("p", { class: "summary", text: project.summary }),
    el(
      "ul",
      { class: "stack", "aria-label": "Technologies" },
      project.stack.map((t) => el("li", { text: t })),
    ),
    el("p", { class: "links" }, links),
  ]);
}

function render(area) {
  const list = projectsIn(area);
  $("#project-list").replaceChildren(...list.map(projectCard));
  $("#result-count").textContent =
    area === "all"
      ? `Showing all ${list.length} projects`
      : `Showing ${list.length} ${AREAS[area]} project${list.length === 1 ? "" : "s"}`;
  for (const button of document.querySelectorAll("#filters button")) {
    button.setAttribute("aria-pressed", String(button.dataset.area === area));
  }
}

$("#filters").append(
  ...Object.entries(AREAS)
    .filter(([key]) => key === "all" || projectsIn(key).length > 0)
    .map(([key, label]) => {
      const button = el("button", { type: "button", "data-area": key, text: label });
      button.addEventListener("click", () => {
        history.replaceState(null, "", key === "all" ? "#projects" : `#projects/${key}`);
        render(key);
      });
      return button;
    }),
);
render(filterFromHash(location.hash));

// Services and contact.
$("#service-list").replaceChildren(
  ...SERVICES.map((s) => el("li", {}, [el("h3", { text: s.title }), el("p", { text: s.text })])),
);
$("#contact-list").replaceChildren(
  ...contactLinks(PROFILE).map((c) =>
    el("li", {}, [
      el("span", { class: "label", text: c.label }),
      el("a", { href: c.href, text: c.text }),
    ]),
  ),
);

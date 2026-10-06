const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const themeIndicator = document.querySelector(".theme-indicator");
const themeColor = document.querySelector('meta[name="theme-color"]');
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const storedTheme = localStorage.getItem("portfolio-theme");

function applyTheme(theme) {
  const isDark = theme === "dark";
  root.dataset.theme = theme;
  themeLabel.textContent = isDark ? "Dark" : "Light";
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
  themeIndicator.style.backgroundColor = isDark ? "#b5c9ff" : "#315cdd";
  themeColor.content = isDark ? "#111522" : "#f6f5f1";
}

applyTheme(storedTheme || (systemTheme.matches ? "dark" : "light"));
themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("portfolio-theme", nextTheme);
  applyTheme(nextTheme);
});
systemTheme.addEventListener("change", (event) => {
  if (!localStorage.getItem("portfolio-theme")) applyTheme(event.matches ? "dark" : "light");
});

function setMenuOpen(isOpen) {
  siteNav.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}
menuToggle.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
siteNav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) setMenuOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".site-nav > a");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.classList.toggle("is-current", link.hash === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => observer.observe(section));

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach((button) => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
  projectCards.forEach((card) => { card.hidden = filter !== "all" && card.dataset.category !== filter; });
}));

const projectDetails = {
  hiqma: { title: "HIQMA Organization Website", content: "<p>An ongoing collaborative project for HIQMA UIN Jakarta. I contribute to design, development, and improvement by translating organizational requirements into a functional web system.</p><h3>Current direction</h3><ul><li>Organization profile, history, vision, mission, structure, and divisions.</li><li>Achievements and hall of fame for competition records.</li><li>Publications and gallery for articles, announcements, photos, and video documentation.</li><li>Talent booking form for Tilawah, Shalawat, Hadrah, Marawis, Qasidah, and other services.</li></ul><p class=\"dialog-note\">The public URL is not available yet. Node.js, HTML, and CSS are currently in use; Express.js and MySQL are planned as the project develops.</p>" },
  "hiqma-experience": { title: "Learning through HIQMA", content: "<p>My involvement in UKM HIQMA UIN Jakarta has strengthened my teamwork, communication, responsibility, and commitment.</p><h3>Responsibility</h3><p>I previously served as the person in charge of the Al-Quran Education division and currently contribute to the Education and Cadre Development Department.</p>" }
};
const dialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
document.querySelectorAll(".details-button").forEach((button) => button.addEventListener("click", () => {
  const detail = projectDetails[button.dataset.project];
  dialogTitle.textContent = detail.title;
  dialogContent.innerHTML = detail.content;
  dialog.showModal();
}));
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });

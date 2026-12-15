/* Navegación sencilla, indicador de progreso y sección activa. */

import { qs, qsa, starSvg } from "../lib/dom.js";

const LINKS = [
  { id: "regalos", label: "Regalos" },
  { id: "escritos", label: "Escritos" },
  { id: "recuerdos", label: "Recuerdos" },
  { id: "carta", label: "La carta" }
];

export function mountNavigation(root) {
  if (!root) return;

  root.innerHTML = `
    <nav class="nav" aria-label="Navegación principal">
      <a class="nav__brand" href="#inicio">
        ${starSvg()}
        <span>Debajo del Árbol</span>
      </a>
      <ul class="nav__links">
        ${LINKS.map(({ id, label }) => `
          <li><a class="nav__link" href="#${id}" data-section="${id}">${label}</a></li>
        `).join("")}
      </ul>
      <span class="nav__mark" aria-hidden="true"></span>
    </nav>`;

  const bar = qs("#scroll-progress-bar");
  let ticking = false;

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (bar) bar.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateProgress);
  }, { passive: true });

  updateProgress();

  const sections = ["inicio", ...LINKS.map(({ id }) => id)]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        qsa(".nav__link").forEach((link) => {
          link.classList.toggle("is-active", link.dataset.section === entry.target.id);
          if (link.dataset.section === entry.target.id) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-42% 0px -52% 0px" });

    sections.forEach((section) => observer.observe(section));
  }
}

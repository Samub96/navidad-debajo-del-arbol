/* Utilidades pequeñas y puras para construir la interfaz. */

export const qs = (selector, root = document) => root.querySelector(selector);
export const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

/* Deja que el observador de scroll anime los elementos con clase .reveal. */
export function revealDelay(index = 0, step = 90) {
  return `--reveal-delay:${index * step}ms`;
}

export const starSvg = (cls = "") => `
  <svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 2.5l1.9 6.4 6.6 1.9-6.6 1.9-1.9 6.4-1.9-6.4-6.6-1.9 6.6-1.9z"/>
  </svg>`;

export const arrowSvg = () => `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6"/>
  </svg>`;

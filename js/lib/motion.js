/* Capa fina sobre Web Animations API + IntersectionObserver.
   Si el usuario pide menos movimiento, todo se vuelve instantáneo. */

const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

export const prefersReducedMotion = () => reduceQuery.matches;

export function animate(element, keyframes, options = {}) {
  if (!element) return Promise.resolve();
  if (prefersReducedMotion() || typeof element.animate !== "function") return Promise.resolve();
  const animation = element.animate(keyframes, {
    duration: 600,
    easing: "cubic-bezier(.2,.75,.25,1)",
    ...options
  });
  return animation.finished.catch(() => {});
}

/* Revela los .reveal cuando entran en pantalla. Se desconecta solo. */
export function observeReveals(root = document) {
  const items = Array.from(root.querySelectorAll(".reveal:not(.is-visible)"));
  if (!items.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  items.forEach((item) => observer.observe(item));
}

/* Pequeños destellos al completar una interacción. */
export function burst(x, y, count = 12) {
  if (prefersReducedMotion()) return;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.className = "spark";
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    fragment.append(dot);

    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const distance = 35 + Math.random() * 55;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    dot.animate([
      { opacity: 0, transform: "translate(-50%, -50%) scale(.4)" },
      { opacity: 1, transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.5}px)) scale(1)`, offset: 0.35 },
      { opacity: 0, transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 18}px)) scale(.2)` }
    ], { duration: 850 + Math.random() * 350, easing: "cubic-bezier(.2,.7,.3,1)" })
      .finished.catch(() => {}).then(() => dot.remove());
  }

  document.body.append(fragment);
}

/* Aplica una clase en cascada (para líneas de carta, por ejemplo). */
export function revealStagger(nodes, className = "is-revealed") {
  if (prefersReducedMotion()) {
    nodes.forEach((node) => node.classList.add(className));
    return;
  }
  requestAnimationFrame(() => requestAnimationFrame(() => {
    nodes.forEach((node) => node.classList.add(className));
  }));
}

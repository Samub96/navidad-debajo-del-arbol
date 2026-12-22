/* Portada: invitación, árbol iluminado y transición cinematográfica. */

import { qs, starSvg, arrowSvg } from "../lib/dom.js";
import { animate, observeReveals, prefersReducedMotion } from "../lib/motion.js";
import { treeSvg } from "./tree-art.js";
import { mountChristmasLights } from "./christmas-lights.js";

export function mountHero(root) {
  if (!root) return;

  root.innerHTML = `
    <div class="hero__grid">
      <div class="hero__copy">
        <span class="hero__eyebrow eyebrow">${starSvg()} Una invitación para ti</span>
        <h1 class="hero__title display" id="hero-title">Debajo del <em>Árbol</em></h1>
        <p class="hero__subtitle">Un lugar para guardar lo que importa.</p>
        <p class="hero__intro">Hay regalos que no necesitan envoltura, recuerdos que no necesitan fotografías y palabras que merecen encontrar su lugar.</p>
        <div class="hero__actions">
          <button class="btn hero__cta" type="button">
            Descubrir lo que hay debajo
            <span class="btn__arrow">${arrowSvg()}</span>
          </button>
          <span class="hero__annotation handwritten">hecho con cariño, para ti</span>
        </div>
        <a class="hero__scroll" href="#collage">
          <span class="hero__scroll-line" aria-hidden="true"></span>
          o baja despacio
        </a>
      </div>
      <div class="tree-scene">${treeSvg({ label: "Árbol de Navidad iluminado con regalos debajo" })}</div>
    </div>`;

  mountChristmasLights(root);
  observeReveals(root);

  const cta = qs(".hero__cta", root);
  cta?.addEventListener("click", (event) => cinematicTransition(cta, event));
}

async function cinematicTransition(button, event) {
  const target = document.getElementById("collage");
  if (!target) return;

  if (prefersReducedMotion()) {
    target.scrollIntoView({ behavior: "auto", block: "start" });
    return;
  }

  const rect = button.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  const curtain = document.createElement("div");
  curtain.className = "cinema-curtain";
  curtain.style.transformOrigin = `${x}px ${y}px`;
  curtain.style.setProperty("--origin-x", `${x}px`);
  curtain.style.setProperty("--origin-y", `${y}px`);
  document.body.append(curtain);

  await animate(curtain, [
    { opacity: 0, transform: "scale(.01)" },
    { opacity: 1, transform: "scale(1)" }
  ], { duration: 620, easing: "cubic-bezier(.55,0,.8,.35)", fill: "forwards" });

  target.scrollIntoView({ behavior: "instant", block: "start" });

  await animate(curtain, [
    { opacity: 1, transform: "scale(1)" },
    { opacity: 0, transform: "scale(1.35)" }
  ], { duration: 520, easing: "ease-out", fill: "forwards" });

  curtain.remove();
  if (event?.isTrusted) button.blur();
}

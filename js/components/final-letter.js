/* El regalo final: sobre con sello de cera y carta revelada línea a línea. */

import { letter } from "../data/letter.js";
import { qs, qsa, escapeHtml } from "../lib/dom.js";
import { icons } from "../lib/icons.js";
import { animate, burst, observeReveals, revealStagger } from "../lib/motion.js";

const line = (tag, content, extraClass = "", index = 0) => `
  <${tag} class="letter-sheet__line ${extraClass}" style="--line-delay:${index * 220}ms">${content}</${tag}>`;

export function mountFinalLetter(root) {
  if (!root) return;

  root.innerHTML = `
    <div class="chapter-header reveal" style="text-align:center;margin-inline:auto">
      <span class="eyebrow chapter-header__eyebrow">III · El regalo final</span>
      <h2 class="chapter-header__title display" id="letter-title">Una carta<br>para ti</h2>
      <p class="chapter-header__lead" style="margin-inline:auto">Está cerrada. Tiene sello. Lo demás, mejor leerlo despacio.</p>
    </div>

    <div class="letter-stage reveal">
      <button class="envelope-button" type="button" aria-expanded="false" aria-label="Romper el sello y abrir la carta">
        <span class="envelope">
          <span class="envelope__letter-edge"></span>
          <span class="envelope__flap"></span>
          <span class="envelope__pocket"></span>
          <span class="envelope__seal">${icons.sealStar}</span>
        </span>
        <span class="envelope__caption handwritten">rompe el sello</span>
      </button>

      <article class="letter-sheet" id="letter-sheet" hidden aria-live="polite">
        ${line("h3", escapeHtml(letter.title), "letter-sheet__title", 0)}
        ${line("p", escapeHtml(letter.salutation), "letter-sheet__salutation", 1)}
        <div class="letter-sheet__body">
          ${letter.paragraphs.map((text, index) => line("p", escapeHtml(text), "", index + 2)).join("")}
        </div>
        ${line("p", escapeHtml(letter.closing), "letter-sheet__closing", letter.paragraphs.length + 2)}
        ${line("span", escapeHtml(letter.signature), "letter-sheet__signature", letter.paragraphs.length + 3)}
      </article>
    </div>`;

  const button = qs(".envelope-button", root);
  button?.addEventListener("click", (event) => openLetter(button, event));

  observeReveals(root);
}

async function openLetter(button, event) {
  if (button.classList.contains("is-open")) return;
  button.classList.add("is-open");
  button.setAttribute("aria-expanded", "true");

  const seal = qs(".envelope__seal", button);
  await animate(seal, [
    { transform: "translate(-50%, -50%) scale(1) rotate(0deg)", opacity: 1 },
    { transform: "translate(-50%, -50%) scale(1.8) rotate(28deg)", opacity: 0 }
  ], { duration: 520, easing: "ease-out", fill: "forwards" });

  const rect = button.getBoundingClientRect();
  burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);

  const sheet = qs("#letter-sheet");
  if (!sheet) return;
  sheet.hidden = false;

  await animate(sheet, [
    { opacity: 0, transform: "translateY(44px) scale(.97)" },
    { opacity: 1, transform: "none" }
  ], { duration: 720, fill: "both" });

  revealStagger(qsa(".letter-sheet__line", sheet));
  sheet.scrollIntoView({ behavior: "smooth", block: "center" });
}

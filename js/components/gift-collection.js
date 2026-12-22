/* Inventario editorial de los cinco regalos. */

import { gifts } from "../data/gifts.js";
import { qsa } from "../lib/dom.js";
import { observeReveals } from "../lib/motion.js";
import { createGiftCard, openGift } from "./gift-card.js";

export function mountGiftCollection(root) {
  if (!root) return;

  root.innerHTML = `
    <div class="chapter-header reveal">
      <span class="eyebrow chapter-header__eyebrow">II · El inventario</span>
      <h2 class="chapter-header__title display" id="gifts-title">Lo que hay<br>debajo</h2>
      <p class="chapter-header__lead">Cinco regalos pequeños. Ninguno se puede devolver. Todos se pueden abrir más de una vez.</p>
      <span class="chapter-header__note handwritten">empieza por donde quieras</span>
    </div>
    <div class="gift-grid">
      ${gifts.map(createGiftCard).join("")}
    </div>`;

  qsa(".gift-card", root).forEach((card) => {
    card.addEventListener("click", (event) => {
      const gift = gifts.find((item) => item.id === card.dataset.gift);
      if (gift) openGift(gift, event);
    });
  });

  observeReveals(root);
}

/* Árbol de los recuerdos: adornos generados desde js/data/memories.js. */

import { memories } from "../data/memories.js";
import { qsa } from "../lib/dom.js";
import { observeReveals } from "../lib/motion.js";
import { treeSvg } from "./tree-art.js";
import { mountChristmasLights } from "./christmas-lights.js";
import { createOrnament, openMemory } from "./memory-ornament.js";

export function mountMemoryTree(root) {
  if (!root) return;

  root.innerHTML = `
    <div class="chapter-header reveal">
      <span class="eyebrow chapter-header__eyebrow">III · Los recuerdos</span>
      <h2 class="chapter-header__title display" id="memories-title">El árbol de los recuerdos</h2>
      <p class="chapter-header__lead">Cada luz guarda algo. Toca un adorno y verás qué había debajo.</p>
    </div>

    <div class="memory-layout">
      <div class="memory-scene reveal">
        ${treeSvg({ decorative: true })}
        ${memories.map(createOrnament).join("")}
      </div>
      <aside class="memory-aside reveal">
        <span class="memory-aside__count">${String(memories.length).padStart(2, "0")}</span>
        <span class="memory-aside__label">recuerdos colgados</span>
        <p class="memory-aside__text">No hace falta que sean grandes. Basta con que sean nuestros. Puedes añadir más editando <code>js/data/memories.js</code>.</p>
        <span class="memory-aside__hint handwritten">elige una luz</span>
        <div class="memory-legend">
          <span>● foto y fecha</span><span>● dedicatoria</span><span>● anécdota</span>
        </div>
      </aside>
    </div>`;

  mountChristmasLights(root);

  qsa(".ornament", root).forEach((ornament) => {
    ornament.addEventListener("click", (event) => {
      const memory = memories.find((item) => item.id === ornament.dataset.memory);
      if (memory) openMemory(memory, event);
    });
  });

  observeReveals(root);
}

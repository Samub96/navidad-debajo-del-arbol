/* Colección de escritos: un archivo, no una lista de artículos. */

import { writings } from "../data/writings.js";
import { qsa } from "../lib/dom.js";
import { observeReveals } from "../lib/motion.js";
import { createWritingEntry, openWriting } from "./writing-entry.js";

export function mountWritingCollection(root) {
  if (!root) return;

  root.innerHTML = `
    <div class="chapter-header reveal">
      <span class="eyebrow chapter-header__eyebrow">II · El archivo</span>
      <h2 class="chapter-header__title display" id="writings-title">Escritos guardados</h2>
      <p class="chapter-header__lead">Pequeñas entradas de un diario que no sabía si iba a escribir. Están aquí, en orden, para quien quiera leerlas.</p>
      <span class="chapter-header__note handwritten">debajo del colchón también se escriben cosas</span>
    </div>
    <div class="writing-list">
      ${writings.map(createWritingEntry).join("")}
    </div>
    <div class="writing-note reveal">
      <span>${writings.length} entradas · archivo de diciembre</span>
      <span class="handwritten">las palabras también son regalos</span>
    </div>`;

  qsa(".writing-entry", root).forEach((entry) => {
    entry.addEventListener("click", () => {
      const writing = writings.find((item) => item.number === entry.dataset.writing);
      if (writing) openWriting(writing);
    });
  });

  observeReveals(root);
}

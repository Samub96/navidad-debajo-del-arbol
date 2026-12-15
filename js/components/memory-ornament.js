/* Adorno interactivo y ventana de detalle del recuerdo. */

import { escapeHtml } from "../lib/dom.js";
import { icons } from "../lib/icons.js";
import { openStoryDialog } from "../lib/dialog.js";
import { burst } from "../lib/motion.js";

export function createOrnament(memory, index) {
  return `
    <button class="ornament" type="button"
            style="left:${Number(memory.x)}%; top:${Number(memory.y)}%;
                   --ornament-color:${escapeHtml(memory.color)};
                   --sway-delay:${(index % 5) * -0.7}s"
            data-memory="${escapeHtml(memory.id)}"
            aria-label="Ver recuerdo: ${escapeHtml(memory.title)}"></button>`;
}

export function openMemory(memory, event) {
  const photo = memory.photo
    ? `<div class="photo-frame"><img src="${escapeHtml(memory.photo)}" alt="${escapeHtml(memory.title)}" loading="lazy"></div>`
    : `<div class="photo-placeholder">${icons.image}<span>fotografía por añadir</span></div>`;

  const bodyHtml = `
    <div class="memory-detail__meta">
      <span>${escapeHtml(memory.date)}</span>
      <span>${escapeHtml(memory.title)}</span>
    </div>
    <figure>${photo}${memory.caption ? `<figcaption class="block-caption">${escapeHtml(memory.caption)}</figcaption>` : ""}</figure>
    <p class="memory-detail__dedication">${escapeHtml(memory.dedication)}</p>
    <p>${escapeHtml(memory.anecdote)}</p>`;

  openStoryDialog({
    eyebrow: "Un recuerdo en el árbol",
    title: memory.title,
    bodyHtml
  });

  if (event?.clientX) burst(event.clientX, event.clientY, 12);
}

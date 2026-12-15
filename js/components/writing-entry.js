/* Entrada de diario y su lectura completa. */

import { escapeHtml, arrowSvg } from "../lib/dom.js";
import { openStoryDialog } from "../lib/dialog.js";

export function createWritingEntry(writing) {
  return `
    <button class="writing-entry reveal" type="button" data-writing="${escapeHtml(writing.number)}">
      <span class="writing-entry__number">${escapeHtml(writing.number)}</span>
      <span class="writing-entry__title">${escapeHtml(writing.title)}</span>
      <span class="writing-entry__date">${escapeHtml(writing.date)}</span>
      <span class="writing-entry__arrow">${arrowSvg()}</span>
    </button>`;
}

export function openWriting(writing) {
  const bodyHtml = `
    ${(writing.paragraphs || []).map((text) => `<p>${escapeHtml(text)}</p>`).join("")}
    <p class="handwritten" style="margin-top:2rem;font-size:1.3rem;color:var(--wine)">guardado en el archivo de diciembre</p>`;

  openStoryDialog({
    eyebrow: `${escapeHtml(writing.tag)} · ${escapeHtml(writing.number)}`,
    title: writing.title,
    bodyHtml
  });
}

/* Diálogo editorial reutilizable para regalos, escritos y recuerdos. */

import { escapeHtml } from "./dom.js";
import { animate } from "./motion.js";

let activeDialog = null;

export function openStoryDialog({ eyebrow, title, bodyHtml, className = "" }) {
  if (activeDialog?.open) activeDialog.close();

  const dialog = document.createElement("dialog");
  dialog.className = `story-dialog ${className}`.trim();
  dialog.setAttribute("aria-labelledby", "story-dialog-title");
  dialog.innerHTML = `
    <div class="story-dialog__inner paper-surface">
      <button class="story-dialog__close" type="button" aria-label="Cerrar">×</button>
      <span class="eyebrow story-dialog__eyebrow">${escapeHtml(eyebrow)}</span>
      <h2 class="story-dialog__title" id="story-dialog-title">${escapeHtml(title)}</h2>
      <div class="story-dialog__body">${bodyHtml}</div>
    </div>`;

  document.body.append(dialog);
  activeDialog = dialog;
  dialog.showModal();

  animate(dialog.querySelector(".story-dialog__inner"), [
    { opacity: 0, transform: "translateY(24px) scale(.985)" },
    { opacity: 1, transform: "none" }
  ], { duration: 420 });

  const close = () => dialog.close();
  dialog.querySelector(".story-dialog__close").addEventListener("click", close);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener("close", () => {
    dialog.remove();
    if (activeDialog === dialog) activeDialog = null;
  }, { once: true });

  return dialog;
}

/* Tarjeta de regalo + contenido editorial dentro del diálogo. */

import { escapeHtml, arrowSvg } from "../lib/dom.js";
import { icons } from "../lib/icons.js";
import { openStoryDialog } from "../lib/dialog.js";
import { burst } from "../lib/motion.js";

function safeHref(href) {
  const value = String(href || "").trim();
  return /^https?:\/\//i.test(value) ? escapeHtml(value) : "";
}

function renderSongs(items = []) {
  return items.map((song, index) => {
    const link = safeHref(song.href)
      ? `<span class="song-row__link"><a href="${safeHref(song.href)}" target="_blank" rel="noopener noreferrer">Escuchar →</a></span>`
      : "";

    return `
      <div class="song-row">
        <span class="song-row__index">${String(index + 1).padStart(2, "0")}</span>
        <span class="song-row__title">${escapeHtml(song.title)}</span>
        <span class="song-row__artist">${escapeHtml(song.artist)}</span>
        <span class="song-row__dedication">${escapeHtml(song.dedication)}</span>
        ${link}
      </div>`;
  }).join("");
}

function renderBlock(block) {
  switch (block.type) {
    case "paragraph":
      return `<p>${escapeHtml(block.text)}</p>`;

    case "quote":
      return `<p class="block-quote">${escapeHtml(block.text)}</p>`;

    case "heading":
      return `<span class="eyebrow">${escapeHtml(block.text)}</span>`;

    case "note":
      return `<p class="handwritten" style="font-size:1.45rem;color:var(--wine)">${escapeHtml(block.text)}</p>`;

    case "photo": {
      const caption = escapeHtml(block.caption || "");
      if (!block.src) {
        return `<figure>
          <div class="photo-placeholder">${icons.image}<span>${caption}</span></div>
        </figure>`;
      }
      return `<figure>
        <div class="photo-frame">
          <img src="${safeHref(block.src) || escapeHtml(block.src)}" alt="${caption}" loading="lazy">
        </div>
        <figcaption class="block-caption">${caption}</figcaption>
      </figure>`;
    }

    case "songs":
      return renderSongs(block.items || []);

    case "plans":
      return `<ul class="plan-list">${(block.items || []).map((item) => `
        <li class="plan-item"><span class="plan-item__box" aria-hidden="true"></span><span class="plan-item__text">${escapeHtml(item)}</span></li>
      `).join("")}</ul>`;

    default:
      return "";
  }
}

export function createGiftCard(gift) {
  return `
    <button class="gift-card reveal" type="button" data-gift="${escapeHtml(gift.id)}">
      <span class="gift-card__index">${escapeHtml(gift.number)} / 04</span>
      ${icons[gift.icon] || icons.letter}
      <span class="gift-card__title">${escapeHtml(gift.title)}</span>
      <span class="gift-card__teaser">${escapeHtml(gift.teaser)}</span>
      <span class="gift-card__open">Abrir regalo <span class="btn__arrow">${arrowSvg()}</span></span>
    </button>`;
}

export function openGift(gift, event) {
  const bodyHtml = (gift.blocks || []).map(renderBlock).join("");
  openStoryDialog({
    eyebrow: `Regalo ${gift.number} · ábrelo despacio`,
    title: gift.title,
    bodyHtml
  });

  if (event?.clientX) burst(event.clientX, event.clientY, 14);
}

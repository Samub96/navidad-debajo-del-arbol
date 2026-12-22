/* Tablero-collage navideño: fotos, notas y escritos mezclados.
   Las piezas se pueden arrastrar (ratón o dedo) y su posición se guarda
   en localStorage para que el collage quede como lo dejó quien lo abre. */

import { collage } from "../data/collage.js";
import { qs, qsa, escapeHtml } from "../lib/dom.js";
import { observeReveals } from "../lib/motion.js";
import { openStoryDialog } from "../lib/dialog.js";

const STORAGE_KEY = "navidad-debajo-del-arbol:collage-positions:v1";
const CLICK_GUARD_MS = 250;

function loadPositions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function savePositions(positions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
  } catch {
    /* almacenamiento bloqueado: el arrastre sigue funcionando en la sesión */
  }
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

function safeSrc(src = "") {
  const value = String(src || "").trim();
  return /^https?:\/\//i.test(value) || value.startsWith("assets/") || value.startsWith("./assets/") ? escapeHtml(value) : "";
}

function pieceInner(piece) {
  const tag = `<span class="collage-piece__tag">${escapeHtml(piece.tag || "")}</span>`;
  const title = `<span class="collage-piece__title">${escapeHtml(piece.title || "")}</span>`;
  const caption = piece.caption ? `<span class="collage-piece__caption">${escapeHtml(piece.caption)}</span>` : "";

  if (piece.type === "photo") {
    const src = safeSrc(piece.src);
    const photo = src
      ? `<span class="collage-piece__photo"><img src="${src}" alt="${escapeHtml(piece.title || "Recuerdo")}" loading="lazy" draggable="false"></span>`
      : `<span class="collage-piece__photo collage-piece__photo--empty">foto por añadir</span>`;
    return `${photo}<span class="collage-piece__meta">${tag}${title}${caption}</span>`;
  }

  if (piece.type === "writing") {
    const excerpt = escapeHtml((piece.text || "").slice(0, 120));
    return `<span class="collage-piece__meta">${tag}${title}<span class="collage-piece__excerpt">${excerpt}${(piece.text || "").length > 120 ? "…" : ""}</span><span class="collage-piece__from">del colchón al árbol ↗</span></span>`;
  }

  /* note */
  const preview = escapeHtml((piece.text || "").slice(0, 110));
  return `<span class="collage-piece__tape" aria-hidden="true"></span><span class="collage-piece__meta">${tag}${title}<span class="collage-piece__excerpt">${preview}${(piece.text || "").length > 110 ? "…" : ""}</span></span>`;
}

export function mountCollageBoard(root) {
  if (!root) return;

  const positions = loadPositions();
  const startAt = (piece) => {
    const saved = positions[piece.id];
    return {
      x: Number.isFinite(saved?.x) ? saved.x : Number(piece.x),
      y: Number.isFinite(saved?.y) ? saved.y : Number(piece.y)
    };
  };

  root.innerHTML = `
    <div class="chapter-header reveal">
      <span class="eyebrow chapter-header__eyebrow">I · El collage</span>
      <h2 class="chapter-header__title display" id="collage-title">Lo que eres<br>para mí</h2>
      <p class="chapter-header__lead">Fotos, notas y pedacitos de lo que escribo: un collage navideño para recordarte lo importante que eres para mí y para mi vida. Arrástralos como quieras.</p>
      <span class="chapter-header__note handwritten">debajo del colchón se escriben historias… debajo del árbol, lo que siento por ti</span>
    </div>

    <div class="collage-board reveal" aria-label="Collage de recuerdos y mensajes">
      <div class="collage-board__glow" aria-hidden="true"></div>
      ${collage.map((piece, index) => {
        const start = startAt(piece);
        const photoVars = piece.type === "photo"
          ? `--photo-fit:${escapeHtml(piece.fit || "cover")};--photo-pos:${escapeHtml(piece.pos || "center")};`
          : "";
        return `
        <button class="collage-piece collage-piece--${escapeHtml(piece.type)}" type="button"
          data-piece="${escapeHtml(piece.id)}"
          data-x="${Number(piece.x)}" data-y="${Number(piece.y)}"
          style="--x:${start.x}%;--y:${start.y}%;--rot:${Number(piece.rot)}deg;--w:${Number(piece.w)}%;--i:${index};${photoVars}"
          aria-label="Abrir: ${escapeHtml(piece.title)}. Usa las flechas para moverla.">
          ${pieceInner(piece)}
        </button>`;
      }).join("")}
      <p class="collage-board__hint handwritten" aria-hidden="true">arrastra o toca una pieza ↟</p>
      <button class="collage-board__reset" type="button" aria-label="Reiniciar la posición original de las piezas">reiniciar collage ↺</button>
    </div>`;

  const board = qs(".collage-board", root);
  const pieces = qsa(".collage-piece", root);

  pieces.forEach((piece) => {
    piece.addEventListener("click", () => {
      if (performance.now() - Number(piece.dataset.dragEndAt || 0) < CLICK_GUARD_MS) return;
      const item = collage.find((p) => p.id === piece.dataset.piece);
      if (item) openPiece(item);
    });
  });

  enableDragging(board, pieces, positions);

  qs(".collage-board__reset", root)?.addEventListener("click", () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* nada que limpiar */
    }
    for (const key of Object.keys(positions)) delete positions[key];
    pieces.forEach((piece) => {
      piece.style.setProperty("--x", `${piece.dataset.x}%`);
      piece.style.setProperty("--y", `${piece.dataset.y}%`);
    });
  });

  observeReveals(root);
}

function enableDragging(board, pieces, positions) {
  if (!board || !pieces.length) return;

  /* En móvil las piezas van en columna (grid), así que no hay arrastre. */
  const desktop = window.matchMedia("(min-width: 721px)");
  let drag = null;

  function sizeOf(piece, boardRect) {
    return {
      w: (piece.offsetWidth / boardRect.width) * 100,
      h: (piece.offsetHeight / boardRect.height) * 100,
      boardW: boardRect.width,
      boardH: boardRect.height
    };
  }

  function place(piece, x, y, limits) {
    piece.style.setProperty("--x", `${clamp(x, 0, 100 - limits.w).toFixed(2)}%`);
    piece.style.setProperty("--y", `${clamp(y, 0, 100 - limits.h).toFixed(2)}%`);
  }

  function remember(piece) {
    positions[piece.dataset.piece] = {
      x: parseFloat(piece.style.getPropertyValue("--x")),
      y: parseFloat(piece.style.getPropertyValue("--y"))
    };
    savePositions(positions);
  }

  pieces.forEach((piece) => {
    piece.addEventListener("pointerdown", (event) => {
      if (!desktop.matches || event.button !== 0) return;
      const limits = sizeOf(piece, board.getBoundingClientRect());
      drag = {
        piece,
        pointerId: event.pointerId,
        startClientX: event.clientX,
        startClientY: event.clientY,
        startX: parseFloat(piece.style.getPropertyValue("--x")),
        startY: parseFloat(piece.style.getPropertyValue("--y")),
        limits,
        moved: false
      };
      piece.setPointerCapture(event.pointerId);
      piece.classList.add("is-dragging");
    });

    piece.addEventListener("pointermove", (event) => {
      if (!drag || drag.piece !== piece || drag.pointerId !== event.pointerId) return;
      const dx = event.clientX - drag.startClientX;
      const dy = event.clientY - drag.startClientY;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      place(
        piece,
        drag.startX + (dx / drag.limits.boardW) * 100,
        drag.startY + (dy / drag.limits.boardH) * 100,
        drag.limits
      );
    });

    const finish = (event) => {
      if (!drag || drag.piece !== piece || drag.pointerId !== event.pointerId) return;
      const { moved } = drag;
      piece.classList.remove("is-dragging");
      if (piece.hasPointerCapture?.(event.pointerId)) piece.releasePointerCapture(event.pointerId);
      drag = null;
      if (moved) {
        piece.dataset.dragEndAt = String(performance.now());
        remember(piece);
      }
    };

    piece.addEventListener("pointerup", finish);
    piece.addEventListener("pointercancel", finish);

    /* Movimiento con teclado: misma interactividad sin ratón. */
    piece.addEventListener("keydown", (event) => {
      const step = event.shiftKey ? 5 : 2;
      const deltas = {
        ArrowLeft: [-step, 0], ArrowRight: [step, 0],
        ArrowUp: [0, -step], ArrowDown: [0, step]
      };
      const delta = deltas[event.key];
      if (!delta || !desktop.matches) return;
      event.preventDefault();
      const limits = sizeOf(piece, board.getBoundingClientRect());
      place(
        piece,
        parseFloat(piece.style.getPropertyValue("--x")) + delta[0],
        parseFloat(piece.style.getPropertyValue("--y")) + delta[1],
        limits
      );
      remember(piece);
    });
  });
}

function openPiece(piece) {
  const src = safeSrc(piece.src);
  const photo = piece.type === "photo" && src
    ? `<figure class="collage-modal__photo"><img src="${src}" alt="${escapeHtml(piece.title || "Recuerdo")}" loading="lazy">${piece.caption ? `<figcaption class="block-caption">${escapeHtml(piece.caption)}</figcaption>` : ""}</figure>`
    : "";

  const bodyHtml = `
    ${photo}
    <div class="collage-modal__text">
      ${piece.date ? `<p class="collage-modal__date">${escapeHtml(piece.date)}</p>` : ""}
      <p>${escapeHtml(piece.text || "")}</p>
      ${piece.type === "writing" ? `<p class="handwritten" style="margin-top:1.4rem;font-size:1.25rem;color:var(--wine)">un pedacito de Debajo del Colchón, guardado en este árbol</p>` : ""}
      ${piece.type === "note" ? `<p class="handwritten" style="margin-top:1.4rem;font-size:1.25rem;color:var(--wine)">${escapeHtml(piece.caption || "con cariño")}</p>` : ""}
    </div>`;

  openStoryDialog({
    eyebrow: piece.tag || "Collage",
    title: piece.title || "",
    bodyHtml,
    className: "story-dialog--collage"
  });
}

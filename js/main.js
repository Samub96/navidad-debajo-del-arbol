/* Punto de entrada. Cada sección se monta de forma independiente. */

import { qs, starSvg } from "./lib/dom.js";
import { mountNavigation } from "./components/navigation.js";
import { mountSnowfall } from "./components/snowfall.js";
import { mountHero } from "./components/hero-section.js";
import { mountGiftCollection } from "./components/gift-collection.js";
import { mountCollageBoard } from "./components/collage-board.js";
import { mountFinalLetter } from "./components/final-letter.js";

function mountFooter(root) {
  if (!root) return;
  root.innerHTML = `
    <div class="footer__inner">
      <p class="footer__essence">Debajo del Colchón guarda sus escritos.<span class="footer__star">${starSvg()}</span>Debajo del Árbol guarda lo que siento por ti.</p>
      <a class="nav__link" href="#inicio">Volver al principio ↑</a>
    </div>
    <p class="footer__watermark handwritten">hecho con mucho amor, para ti · de parte de niño ComSoc</p>`;
}

mountNavigation(qs("#nav-root"));
mountSnowfall(qs("#snowfall"));

mountHero(qs("#hero-root"));
mountCollageBoard(qs("#collage-root"));
mountGiftCollection(qs("#gifts-root"));
mountFinalLetter(qs("#letter-root"));

mountFooter(qs("#footer-root"));

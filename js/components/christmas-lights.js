/* Luces de la guirnalda. Posiciones sobre el viewBox 400x460 del árbol. */

import { qs } from "../lib/dom.js";

const LIGHTS = [
  [200, 120], [184, 148], [216, 150],
  [170, 190], [200, 186], [230, 192], [153, 222], [248, 224],
  [140, 250], [176, 262], [212, 258], [248, 264], [278, 252], [160, 296], [240, 300],
  [120, 306], [158, 320], [196, 316], [234, 322], [272, 312], [300, 330],
  [140, 352], [180, 360], [220, 358], [260, 362]
];

export function mountChristmasLights(root = document) {
  const groups = root.querySelectorAll(".tree__lights");

  groups.forEach((group) => {
    group.innerHTML = LIGHTS.map(([cx, cy], index) => `
      <circle class="tree__light" cx="${cx}" cy="${cy}" r="${index % 4 === 0 ? 3.4 : 2.6}"
              fill="${index % 5 === 0 ? "#F6E3B6" : "#E6CE9C"}"
              style="--delay:${(index % 9) * -0.42}s"></circle>`).join("");
  });

  const star = qs(".tree__star", root);
  if (star) star.style.animation = "star-glow 5s ease-in-out infinite";
}

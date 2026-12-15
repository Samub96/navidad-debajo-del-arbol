/* Ilustración del árbol en SVG. La usan la portada y el árbol de recuerdos.
   Las luces se insertan después desde christmas-lights.js. */

export function treeSvg({ label = "Árbol de Navidad iluminado", decorative = false } = {}) {
  const a11y = decorative
    ? 'aria-hidden="true" focusable="false"'
    : `role="img" aria-label="${label}"`;

  return `
  <svg viewBox="0 0 400 460" ${a11y} preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="foliage" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#335448"/>
        <stop offset="100%" stop-color="#152B23"/>
      </linearGradient>
      <radialGradient id="starGlow">
        <stop offset="0%" stop-color="#F6E3B6" stop-opacity=".9"/>
        <stop offset="100%" stop-color="#C6A56A" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <ellipse cx="200" cy="438" rx="112" ry="9" fill="#0B1713" opacity=".5"/>

    <path d="M188 378h24v54h-24z" fill="#493A32"/>
    <path d="M200 392v38" stroke="#6A5040" stroke-width="2" opacity=".5"/>

    <g stroke="#C6A56A" stroke-opacity=".18" stroke-width="1" stroke-linejoin="round" fill="url(#foliage)">
      <path d="M200 92 L246 186 H154 Z"/>
      <path d="M200 148 L264 246 H136 Z"/>
      <path d="M200 208 L286 318 H114 Z"/>
      <path d="M200 268 L312 392 H88 Z"/>
    </g>

    <g fill="none" stroke="#E8DCC4" stroke-opacity=".16" stroke-width="1.1" stroke-linecap="round">
      <path d="M200 105l-30 54M200 105l30 54"/>
      <path d="M200 165l-42 62M200 165l42 62"/>
      <path d="M200 226l-55 72M200 226l55 72"/>
      <path d="M200 286l-70 86M200 286l70 86"/>
    </g>

    <g fill="#713D43" opacity=".85">
      <circle cx="172" cy="176" r="5"/><circle cx="230" cy="238" r="5"/>
      <circle cx="146" cy="290" r="5"/><circle cx="262" cy="350" r="5"/>
    </g>
    <g fill="#E6CE9C" opacity=".65">
      <circle cx="216" cy="196" r="3.5"/><circle cx="188" cy="264" r="3.5"/>
      <circle cx="244" cy="314" r="3.5"/><circle cx="126" cy="360" r="3.5"/>
    </g>

    <g class="tree__lights"></g>

    <circle cx="200" cy="76" r="34" fill="url(#starGlow)"/>
    <path class="tree__star" d="M200 52l5.4 16.7L222 74l-16.6 5.3L200 96l-5.4-16.7L178 74l16.6-5.3z"
          fill="#E6CE9C" stroke="#FBF0D2" stroke-width=".8"/>

    <g class="tree__gifts">
      <rect x="106" y="396" width="44" height="34" rx="2" fill="#713D43"/>
      <path d="M128 396v34M106 413h44" stroke="#E6CE9C" stroke-width="3" opacity=".8"/>
      <rect x="250" y="390" width="50" height="40" rx="2" fill="#E6CE9C"/>
      <path d="M275 390v40M250 410h50" stroke="#713D43" stroke-width="3" opacity=".55"/>
      <rect x="176" y="402" width="36" height="28" rx="2" fill="#52665A"/>
      <path d="M194 402v28M176 416h36" stroke="#E6CE9C" stroke-width="2.5" opacity=".7"/>
    </g>
  </svg>`;
}

/* Iconos de línea dibujados a mano, sin dependencias. */

const wrap = (paths, cls = "") => `
  <svg class="${cls}" viewBox="0 0 48 48" fill="none" stroke="currentColor"
       stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    ${paths}
  </svg>`;

export const icons = {
  letter: wrap(`
    <rect x="7" y="11" width="34" height="26" rx="1.5"/>
    <path d="M7.5 12.5L24 26l16.5-13.5"/>
    <path d="M15 8h18" opacity=".45"/>
    <path d="M24 26v-4" opacity=".45"/>`),

  photos: wrap(`
    <rect x="6" y="10" width="36" height="28" rx="2"/>
    <path d="M6 30l9-9 7 7 6-6 14 13"/>
    <circle cx="31" cy="18" r="3"/>
    <path d="M19 6h10" opacity=".45"/>`),

  music: wrap(`
    <path d="M19 32V12l18-4v20"/>
    <ellipse cx="14" cy="33" rx="5" ry="3.5"/>
    <ellipse cx="32" cy="29" rx="5" ry="3.5"/>
    <path d="M19 17l18-4" opacity=".45"/>`),

  winter: wrap(`
    <path d="M24 5v38M7 14l34 20M41 14L7 34"/>
    <path d="M24 10l-3-3m3 3l3-3M24 38l-3 3m3-3l3 3"/>
    <path d="M11 18l-.5-4m.5 4l-4-1M37 30l.5 4m-.5-4l4 1"/>
    <path d="M37 18l4-1m-4 1l.5-4M11 30l4 1m-4-1l-.5 4"/>`),

  plans: wrap(`
    <rect x="7" y="8" width="34" height="32" rx="2"/>
    <path d="M15 18h18M15 25h18M15 32h11"/>
    <path d="M11 18h.01M11 25h.01M11 32h.01" stroke-width="2.5"/>
    <path d="M20 5h8" opacity=".45"/>`),

  image: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="1.5"/>
      <path d="M3 16l5-5 4 4 3-3 6 6"/>
      <circle cx="16" cy="9" r="1.5"/>
    </svg>`,

  sealStar: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 2.5l2.1 6.8 7.1 2-7.1 2-2.1 6.9-2.1-6.9-7.1-2 7.1-2z"/>
      <circle cx="12" cy="11.3" r="1.1" fill="currentColor" stroke="none"/>
    </svg>`
};

/* Nieve ligera en canvas. Se detiene cuando la pestaña no está visible
   y no se inicia si el usuario prefiere menos movimiento. */

import { prefersReducedMotion } from "../lib/motion.js";

export function mountSnowfall(canvas) {
  if (!canvas || prefersReducedMotion()) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let flakes = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let frame = 0;
  let running = true;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(85, Math.max(28, Math.round(width / 18)));
    flakes = Array.from({ length: count }, () => createFlake(true));
  };

  const createFlake = (initial = false) => ({
    x: Math.random() * width,
    y: initial ? Math.random() * height : -12,
    r: 0.7 + Math.random() * 2.1,
    speed: 0.22 + Math.random() * 0.7,
    drift: (Math.random() - 0.5) * 0.28,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.12 + Math.random() * 0.32
  });

  const draw = () => {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    flakes.forEach((flake) => {
      flake.y += flake.speed;
      flake.x += flake.drift + Math.sin(flake.phase + flake.y * 0.01) * 0.18;
      flake.phase += 0.004;

      if (flake.y > height + 10) Object.assign(flake, createFlake());
      if (flake.x > width + 10) flake.x = -10;
      if (flake.x < -10) flake.x = width + 10;

      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 235, 221, ${flake.alpha})`;
      ctx.fill();
    });

    frame = requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(frame);
    } else if (!running) {
      running = true;
      draw();
    }
  });

  draw();
}

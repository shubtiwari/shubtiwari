// Helpers for designs that draw their own SVG art from profile.json.
export const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const n = (x) => +x.toFixed(1);
export const times = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join("");

// 0 degrees is 12 o'clock, clockwise.
export const polar = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [n(r * Math.cos(a)), n(r * Math.sin(a))];
};

// Seeded, so rebuilding does not change the art.
export function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Text that always fits: textLength pins the width whichever font the viewer has.
export function fitText(text, { x, y, size, width, ratio, ...rest }) {
  const fs = Math.min(size, width / (text.length * ratio));
  const extra = Object.entries(rest).map(([k, v]) => ` ${k}="${v}"`).join("");
  return `<text x="${x}" y="${y}" font-size="${n(fs)}" textLength="${n(fs * text.length * ratio)}" lengthAdjust="spacingAndGlyphs"${extra}>${esc(text)}</text>`;
}

export const svg = (w, h, label, css, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
<style>
${css}
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes pulse { 50% { opacity: .45; } }
@keyframes bob { 50% { transform: translateY(-10px); } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>
<clipPath id="frame"><rect width="${w}" height="${h}" rx="14"/></clipPath>
<g clip-path="url(#frame)">
${body}
</g>
</svg>
`;

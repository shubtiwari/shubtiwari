// Helpers shared by every design. Files starting with "_" are not designs.
import { existsSync, readFileSync } from "node:fs";

const enc = encodeURIComponent;

export const attr = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Shields.io dropped some brand logos; any SVG in icons/ is embedded instead.
function logoParam(logo) {
  if (!logo) return "";
  const file = new URL(`../icons/${logo}.svg`, import.meta.url);
  if (!existsSync(file)) return `&logo=${logo}&logoColor=white`;
  const svg = readFileSync(file, "utf8").trim().replace("<svg ", '<svg fill="white" ');
  return `&logo=data:image/svg%2Bxml;base64,${enc(Buffer.from(svg).toString("base64"))}`;
}

export function badge({ label, color, logo }, style = "flat-square") {
  // Shields syntax: "-" and "_" are doubled, spaces become "_".
  const text = enc(label.replace(/-/g, "--").replace(/_/g, "__").replace(/ /g, "_"));
  return `<img src="https://img.shields.io/badge/${text}-${color}?style=${style}${logoParam(logo)}" alt="${attr(label)}" />`;
}

export const linkBadge = (link, style) => `<a href="${link.url}">${badge(link, style)}</a>`;

export const workList = (p) =>
  p.work.map((w) => `- ${w.emoji} **${w.title}:** ${w.text}`).join("\n");

export const stackIcons = (p) =>
  p.stack
    .map(({ items }) => `  <img src="https://skillicons.dev/icons?i=${Object.keys(items).join(",")}&perline=8" alt="${attr(Object.values(items).join(", "))}" />`)
    .join("<br/>\n");

// "theme" overrides any of the colours below.
export function statsWidgets({ username, colors, stats }, theme = {}) {
  const { bg, title, icon, text, ring, fire, streak, label, dates, stroke, line, point, extra } = {
    bg: "00000000", title: colors.primary, icon: colors.secondary, text: "8b949e",
    ring: colors.primary, fire: colors.secondary, streak: colors.primary, label: colors.primary,
    dates: "8b949e", stroke: "30363d", line: colors.primary, point: colors.secondary, extra: "",
    ...theme,
  };
  const card = `hide_border=true&bg_color=${bg}&title_color=${title}`;
  const all = {
    overview: `<img height="170" src="https://github-stats-extended.vercel.app/api?username=${username}&show_icons=true&count_private=true&${card}&icon_color=${icon}&text_color=${text}" alt="GitHub stats" />`,
    languages: `<img height="170" src="https://github-stats-extended.vercel.app/api/top-langs/?username=${username}&layout=compact&${card}&text_color=${text}" alt="Most used languages" />`,
    streak: `<img src="https://streak-stats.demolab.com?user=${username}&hide_border=true&background=${bg}&ring=${ring}&fire=${fire}&currStreakNum=${streak}&currStreakLabel=${label}&sideNums=${text}&sideLabels=${text}&dates=${dates}&stroke=${stroke}" alt="GitHub contribution streak" />`,
    activity: `<img width="95%" src="https://github-readme-activity-graph.vercel.app/graph?username=${username}&bg_color=${bg}&color=${text}&title_color=${title}&line=${line}&point=${point}&area=true&hide_border=true${extra}" alt="GitHub contribution graph" />`,
  };
  for (const s of stats) {
    if (!all[s]) throw new Error(`Unknown stat "${s}". Use: ${Object.keys(all).join(", ")}`);
  }
  // The two small cards share a row.
  return [["overview", "languages"], ["streak"], ["activity"]]
    .map((row) => row.filter((s) => stats.includes(s)).map((s) => `  ${all[s]}`))
    .filter((row) => row.length)
    .map((row) => `<p align="center">\n${row.join("\n")}\n</p>`)
    .join("\n\n");
}

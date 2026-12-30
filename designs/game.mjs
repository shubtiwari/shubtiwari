// Retro arcade: pixel-art banners, quests, skill bars and a contribution snake.
// The name in assets/game/banner.svg is drawn as pixels, so it does not follow profile.json.
// The snake is drawn daily by .github/workflows/snake.yml onto the "output" branch.
import { attr, linkBadge, stackIcons, statsWidgets } from "./_shared.mjs";

const enc = encodeURIComponent;
const STYLE = "for-the-badge";
const NIGHT = "0b0620";
const THEME = {
  bg: NIGHT, title: "ffd23f", icon: "22d3ee", text: "c9d1d9",
  ring: "e11d74", fire: "ffd23f", streak: "ffd23f", label: "22d3ee", dates: "a78bfa", stroke: "3b1a6b",
  line: "22d3ee", point: "ffd23f", extra: "&area_color=e11d74&custom_title=XP%20GAINED%20-%20LAST%2030%20DAYS",
};

// GitHub does not render Markdown inside HTML table cells.
const html = (s) =>
  s.replace(/&/g, "&amp;")
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

const capitalise = (s) => s[0].toUpperCase() + s.slice(1);

function skillBars(skills) {
  const width = Math.max(...skills.map((s) => s.name.length)) + 2;
  return skills
    .map(({ name, level, learning }) => {
      const label = `${name.toUpperCase()} `.padEnd(width, ".");
      const note = level >= 10 ? " MAX" : learning ? "  ▲ LEVELING UP" : "";
      return `${label} [${"#".repeat(level)}${"-".repeat(10 - level)}]${note}`;
    })
    .join("\n");
}

const powerUp = ({ label, color }) =>
  `<img src="https://img.shields.io/badge/POWER--UP-${enc(label.replace(/-/g, "--").replace(/ /g, "_"))}-${color}?style=${STYLE}&labelColor=${NIGHT}" alt="${attr(label)}" />`;

export default function game(p) {
  const g = p.game;
  const ticker = g.ticker.map((t) => enc(`> ${t}`).replace(/%20/g, "+")).join(";");
  const card = [
    ["👾 NAME", p.name],
    ["⚔️ CLASS", g.class],
    ["🏰 GUILD", g.guild],
    ["🗺️ BASE", p.facts.location],
    ["✨ SPECIAL MOVE", g.specialMove],
    ["🎯 CURRENT QUEST", g.currentQuest],
    ["🧭 SIDE QUEST", `Leveling up in ${p.facts.learning.join(" & ")}`],
  ];
  const stats = statsWidgets(p, THEME);
  const snake = `https://raw.githubusercontent.com/${p.username}/${p.username}/output`;

  return `<div align="center">
  <img src="./assets/game/banner.svg" width="100%" alt="${attr(`${p.name}: ${g.class}. Press start`)}" />

  <img src="https://readme-typing-svg.demolab.com?font=Press+Start+2P&size=14&duration=2600&pause=900&color=FFD23F&center=true&vCenter=true&width=760&height=40&lines=${ticker}" alt="${attr(g.ticker.join(". "))}" />

  <p>
${p.links.map((l) => `    ${linkBadge(l, STYLE)}`).join("\n")}
    <img src="https://komarev.com/ghpvc/?username=${p.username}&label=VISITORS&color=ffd23f&style=${STYLE}" alt="Profile views" />
  </p>
</div>

---

## 🕹️ PLAYER PROFILE

<table>
${card.map(([k, v]) => `  <tr><td><b>${k}</b></td><td>${html(v)}</td></tr>`).join("\n")}
</table>

---

## 📊 STATS

\`\`\`text
${skillBars(p.skills)}
\`\`\`

---

## 🏆 QUESTS COMPLETED

| | Achievement | Unlocked by |
| :-: | :-- | :-- |
${p.work.map((w) => `| ${w.emoji} | **${w.achievement ?? w.title}** | ${capitalise(w.text)} |`).join("\n")}

---

## 🎒 INVENTORY

<p align="center">
${stackIcons(p)}
</p>

<p align="center">
${p.extraTools.map((t) => `  ${powerUp(t)}`).join("\n")}
</p>

---
${stats && `\n## 🥇 SCOREBOARD\n\n${stats}\n\n---\n`}
## 🐍 BONUS LEVEL

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="${snake}/snake-dark.svg" />
    <img src="${snake}/snake.svg" alt="Snake eating my contribution graph" />
  </picture>
</p>

---

## 🎮 MULTIPLAYER

${g.multiplayer}

<div align="center">
  <br/>
  <img src="./assets/game/footer.svg" width="100%" alt="Thanks for playing. Continue? Insert coin" />
</div>
`;
}

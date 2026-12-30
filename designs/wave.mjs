// Animated gradient banner, icon grid and stats.
import { attr, badge, linkBadge, statsWidgets, workList } from "./_shared.mjs";

const enc = encodeURIComponent;

export default function wave(p) {
  const { primary: a, secondary: b } = p.colors;
  const lines = p.taglines.map((t) => enc(t).replace(/%20/g, "+")).join(";");
  const facts = Object.entries(p.facts)
    .map(([k, v]) => `  ${k}: ${Array.isArray(v) ? `[${v.map((x) => JSON.stringify(x)).join(", ")}]` : JSON.stringify(v)},`)
    .join("\n");
  const icons = p.stack
    .map(({ items }) => `  <img src="https://skillicons.dev/icons?i=${Object.keys(items).join(",")}&perline=8" alt="${attr(Object.values(items).join(", "))}" />`)
    .join("<br/>\n");
  const stats = statsWidgets(p);

  return `<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:${a},100:${b}&height=220&section=header&text=${enc(p.name)}&fontSize=52&fontColor=ffffff&fontAlignY=36&desc=${enc(p.disciplines.join(" • "))}&descSize=18&descAlignY=56" alt="${attr(`${p.name}: ${p.disciplines.join(", ")}`)}" />

  <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=22&duration=2800&pause=900&color=${a.toUpperCase()}&center=true&vCenter=true&width=720&lines=${lines}" alt="${attr(p.taglines.join(". "))}" />

  <p>
${p.links.map((l) => `    ${linkBadge(l)}`).join("\n")}
    <img src="https://komarev.com/ghpvc/?username=${p.username}&label=views&color=${a}&style=flat-square" alt="Profile views" />
  </p>
</div>

---

### 👋 About me

${p.about.join("\n\n")}

\`\`\`js
const ${p.name.split(" ")[0].toLowerCase()} = {
${facts}
};
\`\`\`

---

### 🛠️ What I've been building

${workList(p)}

---

### 💻 Tech stack

<p align="center">
${icons}
</p>

<p align="center">
${p.extraTools.map((t) => `  ${badge(t)}`).join("\n")}
</p>

---
${stats && `\n### 📈 GitHub stats\n\n${stats}\n\n---\n`}
<div align="center">

*"${p.quote}"*

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:${b},100:${a}&height=110&section=footer" alt="" />

</div>
`;
}

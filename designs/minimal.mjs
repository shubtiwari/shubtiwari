// Text only: no images, loads instantly, reads well in light and dark mode.
import { stackNames } from "./_shared.mjs";

export default function minimal(p) {
  const stack = p.stack.map((g) => `**${g.group}:** ${stackNames(g).join(", ")}`);
  if (p.extraTools.length) stack.push(`**Also:** ${p.extraTools.map((t) => t.label).join(", ")}`);

  return `# ${p.name}

${p.disciplines.join(" · ")}

${p.about.join("\n\n")}

${p.links.map((l) => `[${l.label}](${l.url})`).join(" · ")}

## Recent work

${p.work.map((w) => `- **${w.title}:** ${w.text}`).join("\n")}

## Stack

${stack.join("<br/>\n")}

---

*${p.quote}*
`;
}

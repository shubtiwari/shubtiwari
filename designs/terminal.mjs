// A shell session: each section is the output of a command.
import { linkBadge, plain, stackNames, statsWidgets } from "./_shared.mjs";

const wrap = (text, width = 76) =>
  text.split(" ").reduce((lines, word) => {
    const last = lines.at(-1);
    if (last && `${last} ${word}`.length <= width) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
  }, []);

const table = (rows) => {
  const pad = Math.max(...rows.map(([k]) => k.length)) + 2;
  return rows
    .map(([k, v]) => k.padEnd(pad) + wrap(v, 76 - pad).join(`\n${" ".repeat(pad)}`))
    .join("\n");
};

export default function terminal(p) {
  const host = `${p.username}@github`;
  const facts = Object.entries(p.facts).map(([k, v]) => [k, [v].flat().join(", ")]);
  const stack = p.stack.map((g) => [g.group.toLowerCase(), stackNames(g).join(", ")]);
  if (p.extraTools.length) stack.push(["also", p.extraTools.map((t) => t.label).join(", ")]);
  const stats = statsWidgets(p);

  return `\`\`\`console
${host}:~$ whoami
${p.name} (${p.disciplines.join(", ")})

${host}:~$ cat about.txt
${p.about.map((t) => wrap(plain(t)).join("\n")).join("\n\n")}

${host}:~$ cat facts.txt
${table(facts)}

${host}:~$ ls ~/work
${p.work.map((w) => `${w.title}\n${wrap(w.text, 72).map((l) => `    ${l}`).join("\n")}`).join("\n")}

${host}:~$ cat stack.txt
${table(stack)}

${host}:~$ echo $MOTTO
${p.quote}
\`\`\`

<p align="center">
${p.links.map((l) => `  ${linkBadge(l)}`).join("\n")}
</p>
${stats && `\n${stats}\n`}`;
}

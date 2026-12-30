// Mystic arts: a floating sorcerer in a spinning portal, and skills as rings of a spell circle.
import { attr, badge, linkBadge, stackIcons, statsWidgets } from "./_shared.mjs";
import { esc, fitText, n, polar, random, svg, times } from "./_svg.mjs";

const FIRE = "#ff9d2e", PALE = "#ffe3a8", GREEN = "#4ade80";
const SERIF = "Cinzel,'Trajan Pro',Georgia,'Times New Roman',serif";
const THEME = {
  bg: "0d0a1f", title: "ff9d2e", icon: "4ade80", text: "e9dcff", ring: "ff9d2e", fire: "4ade80",
  streak: "ffe3a8", label: "ff9d2e", dates: "a893d6", stroke: "35275e", line: "ff9d2e", point: "4ade80",
  extra: "&area_color=7c3aed&custom_title=MYSTIC%20ENERGY%20-%20LAST%2030%20DAYS",
};

const polygon = (sides, r, turn = 0) => `M${Array.from({ length: sides }, (_, i) => polar(r, turn + (i * 360) / sides)).join("L")}Z`;
const spin = (secs, body) => `<g style="animation:spin ${Math.abs(secs)}s linear infinite${secs < 0 ? " reverse" : ""}">${body}</g>`;

// Invented glyphs, so the runes do not spell anything.
function runes(seed, count, r, size) {
  const rnd = random(seed);
  return times(count, (i) => {
    const pt = () => `${n((Math.floor(rnd() * 3) - 1) * size * 0.4)},${n((Math.floor(rnd() * 3) - 1) * size * 0.5)}`;
    return `<path transform="rotate(${n((i * 360) / count)}) translate(0 ${-r})" d="M0,${-size / 2}V${size / 2}M${pt()}L${pt()}L${pt()}"/>`;
  });
}

const mandala = (r, seed) => `<g fill="none" stroke="${FIRE}" stroke-width="${n(Math.max(1.4, r / 75))}" stroke-linejoin="round">
${spin(50, `<circle r="${r}"/><circle r="${n(r * 0.86)}"/>${runes(seed, Math.round(r / 6) + 6, n(r * 0.93), r * 0.085)}`)}
${spin(-32, `<path d="${polygon(4, r * 0.86)}${polygon(4, r * 0.86, 45)}"/><circle r="${n(r * 0.6)}" stroke-dasharray="${n(r / 10)} ${n(r / 22)}"/>`)}
${spin(22, `<path d="${polygon(3, r * 0.6)}${polygon(3, r * 0.6, 60)}"/><circle r="${n(r * 0.3)}"/>${times(6, (i) => { const [x, y] = polar(r * 0.6, i * 60); return `<circle cx="${x}" cy="${y}" r="${n(r * 0.06)}" fill="#1a0f2e"/>`; })}`)}</g>`;

const both = (fn) => `${fn(1)}${fn(-1)}`;
const sorcerer = `<g stroke="#1a0508" stroke-width="3" stroke-linejoin="round">
<path class="cape" d="M-26,-44C-60,10 -112,78 -132,158Q-104,140 -84,156Q-60,136 -38,158Q-16,138 0,156Q16,138 38,158Q60,136 84,156Q104,140 132,158C112,78 60,10 26,-44Z" fill="url(#cloak)"/>
<path d="M-22,-40H22L27,24L40,132Q0,146 -40,132L-27,24Z" fill="url(#robe)"/></g>
<path d="M0,-38L-12,24L-15,136M0,-38L12,24L15,136" stroke="#0c1c3a" stroke-width="2.5" fill="none"/>
<path d="M-27,18H27L29,36H-29Z" fill="#7c4a21" stroke="#2c1606" stroke-width="2.5"/><path d="M-28,27H28" stroke="#c98d4b" stroke-width="2"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">${both((s) => `<path d="M${s * 24},-28L${s * 58},6L${s * 104},-30" stroke="#0a1022" stroke-width="22"/><path d="M${s * 24},-28L${s * 58},6L${s * 104},-30" stroke="#27509a" stroke-width="16"/><path d="M${s * 78},-10L${s * 104},-30" stroke="#7c4a21" stroke-width="17"/><path d="M${s * 108},-33L${s * 116},-42" stroke="#e0b08e" stroke-width="13"/>`)}</g>
<g stroke="#1a0508" stroke-width="3" stroke-linejoin="round">${both((s) => `<path d="M${s * 6},-30L${s * 22},-52L${s * 40},-98Q${s * 58},-60 ${s * 38},-22Z" fill="#d42234"/>`)}</g>
<path d="M-9,-58V-40Q0,-32 9,-40V-58Z" fill="#c8967a"/>
<path d="M-19,-86Q-20,-54 0,-46Q20,-54 19,-86Q0,-104 -19,-86Z" fill="#e6b896"/>
<path d="M-21,-74Q-28,-108 0,-112Q28,-108 21,-74L17,-90Q4,-98 -8,-93Q-16,-92 -17,-88Z" fill="#23161a"/>
${both((s) => `<path d="M${s * 21},-74L${s * 17},-90L${s * 23},-94Z" fill="#cbd5e1"/><path d="M${s * 4},-81L${s * 13},-83" stroke="#23161a" stroke-width="2.6"/><circle cx="${s * 8}" cy="-76" r="2.2" fill="#12324a"/>`)}
<path d="M-7,-61Q0,-65 7,-61M-4,-54L0,-47L4,-54Z" stroke="#23161a" stroke-width="2.6" fill="#23161a"/>
<circle cy="-10" r="26" fill="url(#eye)" class="soft"/><path d="M-17,-10Q0,-25 17,-10Q0,5 -17,-10Z" fill="#c9962e" stroke="#4a3208" stroke-width="2"/><circle cy="-10" r="6" fill="#bbffd4" stroke="${GREEN}" stroke-width="3"/>`;

const space = (w, h, seed, count) => {
  const rnd = random(seed);
  return `<rect width="${w}" height="${h}" fill="url(#void)"/>${times(count, () => `<circle cx="${n(rnd() * w)}" cy="${n(rnd() * h)}" r="${n(0.6 + rnd() * 1.5)}" fill="#e9dcff" opacity="${n(0.3 + rnd() * 0.6)}"/>`)}`;
};
const VOID = `<radialGradient id="void" cx=".5" cy=".45" r=".75"><stop stop-color="#3a1b63"/><stop offset=".5" stop-color="#170f38"/><stop offset="1" stop-color="#080614"/></radialGradient>
<radialGradient id="heat"><stop stop-color="${FIRE}" stop-opacity=".5"/><stop offset=".7" stop-color="#ff5a1f" stop-opacity=".16"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>`;

function banner(p) {
  const rnd = random(11);
  const sparks = times(70, (i) => {
    const a = rnd() * 360, [x1, y1] = polar(182, a), [x2, y2] = polar(192 + rnd() * 34, a + 9);
    return `<path class="spark" style="animation-delay:-${n(rnd() * 2)}s" d="M${x1},${y1}L${x2},${y2}" stroke="${i % 3 ? FIRE : PALE}"/>`;
  });
  return svg(1200, 500, `${p.name}: master of ${p.disciplines.join(", ")}`, `
.float { animation: bob 5s ease-in-out infinite; }
.soft { animation: pulse 2.6s ease-in-out infinite; }
.spark { animation: spark 1.4s linear infinite; }
@keyframes spark { from { opacity: 1; } to { opacity: 0; transform: scale(1.12) rotate(8deg); } }`,
  `<defs>${VOID}
<linearGradient id="cloak" x2="0" y2="1"><stop stop-color="#d42234"/><stop offset="1" stop-color="#6d0a1c"/></linearGradient>
<linearGradient id="robe" x2="0" y2="1"><stop stop-color="#2f62b8"/><stop offset="1" stop-color="#14264f"/></linearGradient>
<radialGradient id="eye"><stop stop-color="${GREEN}" stop-opacity=".9"/><stop offset="1" stop-color="${GREEN}" stop-opacity="0"/></radialGradient></defs>
${space(1200, 500, 3, 130)}
<g opacity=".28"><g transform="translate(150 190)">${mandala(120, 8)}</g><g transform="translate(1050 190)">${mandala(120, 9)}</g></g>
<g transform="translate(600 200)"><circle r="250" fill="url(#heat)" class="soft"/>${mandala(178, 1)}
<g stroke-width="2.6" stroke-linecap="round">${spin(16, sparks)}</g>
<g class="float">${sorcerer}${both((s) => `<g transform="translate(${s * 126} -46)"><circle r="56" fill="url(#heat)"/>${mandala(42, 5 + s)}</g>`)}</g></g>
${fitText(p.name.toUpperCase(), { x: 600, y: 442, size: 66, width: 1040, ratio: 0.8, fill: PALE, stroke: "#1a0a24", "stroke-width": 8, "paint-order": "stroke", "text-anchor": "middle", "font-family": SERIF, "font-weight": 700 })}
<text x="600" y="477" text-anchor="middle" font-size="19" letter-spacing="5" fill="${FIRE}" font-family="${SERIF}">MASTER OF ${esc(p.disciplines.join(" · ").toUpperCase())}</text>`);
}

function spellCircle(p) {
  const s = p.skills, gap = 130 / Math.max(1, s.length - 1);
  const arcs = s.map((k, i) => {
    const r = n(178 - i * gap), len = 2 * Math.PI * r, on = (len * k.level) / 10, colour = k.learning ? GREEN : FIRE;
    const [x, y] = polar(r, k.level * 36);
    return `<circle r="${r}" fill="none" stroke="#35275e" stroke-width="9"/><circle class="arc" style="--l:${n(on)};animation-delay:${n(i * 0.15)}s" r="${r}" transform="rotate(-90)" fill="none" stroke="${colour}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${n(on)} ${n(len + 20)}"/><circle cx="${x}" cy="${y}" r="7" fill="${PALE}" class="soft"/>`;
  }).join("");
  const rows = s.map((k, i) => {
    const y = 112 + i * (300 / s.length), colour = k.learning ? GREEN : FIRE;
    return `<text x="620" y="${n(y)}" font-size="23" fill="${PALE}" font-family="${SERIF}">${esc(k.name)}</text>${k.learning ? `<text x="840" y="${n(y)}" font-size="16" font-style="italic" fill="${GREEN}" font-family="${SERIF}">in study</text>` : ""}
${times(10, (j) => `<path transform="translate(${944 + j * 22} ${n(y - 7)})" d="M0,-9L7,0L0,9L-7,0Z" fill="${j < k.level ? colour : "none"}" stroke="${j < k.level ? colour : "#4b3a7d"}" stroke-width="1.5"/>`)}`;
  }).join("");
  return svg(1200, 430, `Skills: ${s.map((k) => `${k.name} ${k.level}/10`).join(", ")}`, `
.arc { animation: draw 1.6s ease-out both; }
.soft { animation: pulse 2.6s ease-in-out infinite; }
@keyframes draw { from { stroke-dashoffset: var(--l); } to { stroke-dashoffset: 0; } }`,
  `<defs>${VOID}</defs>${space(1200, 430, 14, 90)}
<g transform="translate(300 215)"><circle r="215" fill="url(#heat)" opacity=".6"/>
<g fill="none" stroke="${FIRE}" stroke-width="1.6" opacity=".75">${spin(70, runes(4, 40, 199, 14))}</g>${arcs}<g>${mandala(34, 2)}</g></g>
<text x="620" y="60" font-size="28" letter-spacing="3" fill="${FIRE}" font-family="${SERIF}" font-weight="700">CIRCLES OF MASTERY</text>${rows}`);
}

const footer = (p) => svg(1200, 140, p.quote, "", `<defs>${VOID}</defs>${space(1200, 140, 6, 60)}
<g transform="translate(90 70)">${mandala(54, 3)}</g><g transform="translate(1110 70)">${mandala(54, 7)}</g>
<text x="600" y="78" text-anchor="middle" font-size="25" font-style="italic" fill="${PALE}" font-family="${SERIF}">${esc(p.quote)}</text>`);

export const assets = (p) => ({ "banner.svg": banner(p), "skills.svg": spellCircle(p), "footer.svg": footer(p) });

export default function strange(p) {
  const stats = statsWidgets(p, THEME);
  return `<div align="center">
  <img src="./assets/strange/banner.svg" width="100%" alt="${attr(`${p.name}: master of ${p.disciplines.join(", ")}`)}" />

  <p>
${p.links.map((l) => `    ${linkBadge(l, "for-the-badge")}`).join("\n")}
    <img src="https://komarev.com/ghpvc/?username=${p.username}&label=PORTALS+OPENED&color=ff9d2e&style=for-the-badge" alt="Profile views" />
  </p>
</div>

## 🌀 The sorcerer

${p.about.join("\n\n")}

## 🔮 Mastery

<img src="./assets/strange/skills.svg" width="100%" alt="${attr(p.skills.map((s) => `${s.name}: ${s.level}/10`).join(", "))}" />

## 📜 Spellbook

| | Spell | Effect |
| :-: | :-- | :-- |
${p.work.map((w) => `| ${w.emoji} | **${w.title}** | ${w.text[0].toUpperCase()}${w.text.slice(1)} |`).join("\n")}

## 🏺 Relics

<p align="center">
${stackIcons(p)}
</p>

<p align="center">
${p.extraTools.map((t) => `  ${badge(t, "for-the-badge")}`).join("\n")}
</p>
${stats && `\n## ⏳ Timeline\n\n${stats}\n`}
<img src="./assets/strange/footer.svg" width="100%" alt="${attr(p.quote)}" />
`;
}

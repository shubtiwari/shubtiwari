// Helmet HUD: armoured helmet with rotating targeting rings, and skills wired to a reactor core.
import { attr, badge, linkBadge, stackIcons, statsWidgets } from "./_shared.mjs";
import { esc, fitText, n, polar, random, svg, times } from "./_svg.mjs";

const CYAN = "#5ee7ff", GOLD = "#f6b93b", RED = "#b3131f", BG = "#070b12";
const MONO = `font-family="ui-monospace, 'SF Mono', Menlo, Consolas, monospace"`;
const SANS = "'Avenir Next Condensed','Arial Narrow','Helvetica Neue',Arial,sans-serif";
const THEME = {
  bg: "070b12", title: "f6b93b", icon: "5ee7ff", text: "c7e9f2", ring: "5ee7ff", fire: "f6b93b",
  streak: "ffffff", label: "5ee7ff", dates: "7fa3b0", stroke: "1d3644", line: "5ee7ff", point: "f6b93b",
  extra: "&area_color=b3131f&custom_title=POWER%20OUTPUT%20-%20LAST%2030%20DAYS",
};
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

const ring = (r, w, dash, secs, opts = "") =>
  `<circle r="${r}" fill="none" stroke-width="${w}" stroke-dasharray="${dash}" style="animation:spin ${Math.abs(secs)}s linear infinite${secs < 0 ? " reverse" : ""}" ${opts}/>`;

const backdrop = (w, h) => `<rect width="${w}" height="${h}" fill="${BG}"/><rect width="${w}" height="${h}" fill="url(#hex)"/>`;
const HEX = `<pattern id="hex" width="42" height="72.7" patternUnits="userSpaceOnUse"><path d="M21,0V12.1L42,24.2V48.5L21,60.6L0,48.5V24.2L21,12.1M21,60.6V72.7" fill="none" stroke="${CYAN}" stroke-width="1" opacity=".09"/></pattern>`;
const brackets = (w, h) =>
  `<path d="M20,60V20H60M${w - 60},20H${w - 20}V60M${w - 20},${h - 60}V${h - 20}H${w - 60}M60,${h - 20}H20V${h - 60}" fill="none" stroke="${CYAN}" stroke-width="3" opacity=".8"/>`;

const helmet = `<g stroke="#2b0509" stroke-width="3" stroke-linejoin="round">
<circle cx="-86" cy="0" r="17" fill="#7d0d16"/><circle cx="86" cy="0" r="17" fill="#7d0d16"/>
<path d="M-82,-56Q-74,-128 0,-134Q74,-128 82,-56L88,14L74,76L44,126H-44L-74,76L-88,14Z" fill="url(#shell)"/>
<path d="M-15,-133L-11,-98H11L15,-133" fill="#8f101b"/>
<path d="M-56,-60L-44,-90L-20,-96L-12,-80H12L20,-96L44,-90L56,-60L62,-8L55,50L34,106H-34L-55,50L-62,-8Z" fill="url(#plate)"/>
</g>
<g fill="none" stroke="#7a4c0a" stroke-width="2.5" stroke-linejoin="round"><path d="M-59,-24L-14,-12H14L59,-24"/><path d="M-56,28L-36,44L-30,104M56,28L36,44L30,104"/><path d="M-25,70H25M-20,78H20"/><path d="M-10,20L-14,48H14L10,20"/></g>
<path d="M-44,-88L-54,-58L-58,-26" stroke="#fff3c4" stroke-width="3" fill="none" opacity=".6"/>
<g class="eyes"><path d="M-54,-10L-15,-1L-18,11L-48,5Z M54,-10L15,-1L18,11L48,5Z" fill="${CYAN}" opacity=".35" stroke="${CYAN}" stroke-width="12" stroke-linejoin="round"/><path d="M-54,-10L-15,-1L-18,11L-48,5Z M54,-10L15,-1L18,11L48,5Z" fill="#f2fdff"/></g>`;

function banner(p) {
  const rnd = random(5);
  const lines = [`ID ......... ${p.username}`, `ROLE ....... ${p.facts.role}`, `BASE ....... ${p.facts.location}`, `MODULES .... ${p.disciplines.join(" / ")}`];
  return svg(1200, 420, `${p.name}: ${p.facts.role}. All systems online`, `
.eyes { animation: boot 6s linear infinite; }
.scan { animation: scan 5s linear infinite; }
.line { animation: type .5s ease-out both; }
.soft { animation: pulse 2.4s ease-in-out infinite; }
.wave rect { transform-box: fill-box; transform-origin: 50% 100%; animation: wave 1.2s ease-in-out infinite alternate; }
@keyframes boot { 0%, 3%, 6% { opacity: .1; } 4%, 8%, 100% { opacity: 1; } }
@keyframes scan { from { transform: translateY(-60px); } to { transform: translateY(440px); } }
@keyframes type { from { opacity: 0; transform: translateX(-24px); } }
@keyframes wave { from { transform: scaleY(.2); } }`,
  `<defs>${HEX}
<linearGradient id="shell" x2="1" y2="1"><stop stop-color="#e5303c"/><stop offset=".5" stop-color="${RED}"/><stop offset="1" stop-color="#5e0810"/></linearGradient>
<linearGradient id="plate" x2=".8" y2="1"><stop stop-color="#ffe08a"/><stop offset=".5" stop-color="#e9a72c"/><stop offset="1" stop-color="#a86a10"/></linearGradient>
<radialGradient id="glow"><stop stop-color="${CYAN}" stop-opacity=".38"/><stop offset="1" stop-color="${CYAN}" stop-opacity="0"/></radialGradient>
<linearGradient id="beam" x2="0" y2="1"><stop stop-color="${CYAN}" stop-opacity="0"/><stop offset="1" stop-color="${CYAN}" stop-opacity=".2"/></linearGradient></defs>
${backdrop(1200, 420)}
<g transform="translate(925 210)"><circle r="260" fill="url(#glow)"/>
<g stroke="${CYAN}">${ring(190, 2, "4 10", 60)}${ring(176, 8, "150 40 20 40", 28, 'opacity=".55"')}${ring(160, 2, "90 30", -20)}</g>
<g stroke="${GOLD}">${ring(204, 4, "60 260", -14)}</g>
<path d="M-250,0H-214M214,0H250M0,-206V-190M0,190V206" stroke="${CYAN}" stroke-width="3"/>
${helmet}</g>
<g ${MONO} fill="${CYAN}" font-size="17"><circle cx="66" cy="68" r="6" fill="#4ade80" class="soft"/><text x="84" y="74" letter-spacing="3">ALL SYSTEMS ONLINE</text>
${lines.map((l, i) => `<text class="line" style="animation-delay:${n(0.4 + i * 0.3)}s" x="60" y="${236 + i * 30}" xml:space="preserve">${esc(l)}</text>`).join("\n")}</g>
${fitText(p.name.toUpperCase(), { x: 58, y: 168, size: 88, width: 590, ratio: 0.52, fill: "#fff", "font-weight": 800, "font-family": SANS })}
<path d="M60,190H520L540,204H640" fill="none" stroke="${GOLD}" stroke-width="3"/>
<g class="wave" fill="${CYAN}" opacity=".75">${times(40, (i) => { const h = n(6 + rnd() * 24); return `<rect x="${60 + i * 11}" y="${n(384 - h)}" width="6" height="${h}" style="animation-delay:-${n(rnd() * 2)}s"/>`; })}</g>
<rect class="scan" width="1200" height="60" fill="url(#beam)"/>${brackets(1200, 420)}`);
}

function reactor(p) {
  const half = Math.ceil(p.skills.length / 2);
  const rows = p.skills.map((s, i) => {
    const left = i < half, k = left ? i : i - half, count = left ? half : p.skills.length - half;
    const y = 215 + (k - (count - 1) / 2) * 112, x = left ? 50 : 810;
    const inner = left ? 390 : 810, colour = s.learning ? GOLD : CYAN;
    const [ex, ey] = polar(142, left ? 270 + (1 - k) * 32 : 90 + (k - 1) * 32);
    return `<path class="flow" d="M${inner},${n(y + 14)}L${left ? inner + 40 : inner - 40},${n(y + 14)}L${n(600 + ex)},${n(215 + ey)}" fill="none" stroke="${colour}" stroke-width="2.5" stroke-dasharray="6 6"/>
<text x="${x}" y="${n(y - 6)}" font-size="21" fill="#fff" ${MONO}>${esc(s.name.toUpperCase())}</text><text x="${x + 340}" y="${n(y - 6)}" text-anchor="end" font-size="17" fill="${colour}" ${MONO}>${s.learning ? "CHARGING " : ""}${s.level * 10}%</text>
${times(20, (j) => `<rect x="${x + j * 17}" y="${n(y + 6)}" width="13" height="16" fill="${j < s.level * 2 ? colour : "#13212c"}"${j < s.level * 2 ? ` class="cell" style="animation-delay:${n(j * 0.05)}s"` : ""}/>`)}`;
  }).join("\n");
  return svg(1200, 430, `Skills: ${p.skills.map((s) => `${s.name} ${s.level}/10`).join(", ")}`, `
.flow { animation: flow 1s linear infinite; }
.cell { animation: cell .3s ease-out both; }
.core { animation: pulse 2s ease-in-out infinite; }
@keyframes flow { to { stroke-dashoffset: -12; } }
@keyframes cell { from { opacity: 0; } }`,
  `<defs>${HEX}<radialGradient id="core"><stop stop-color="#fff"/><stop offset=".45" stop-color="#b9f6ff"/><stop offset="1" stop-color="${CYAN}" stop-opacity="0"/></radialGradient>
<radialGradient id="glow"><stop stop-color="${CYAN}" stop-opacity=".45"/><stop offset="1" stop-color="${CYAN}" stop-opacity="0"/></radialGradient></defs>
${backdrop(1200, 430)}${rows}
<g transform="translate(600 215)"><circle r="215" fill="url(#glow)" class="core"/><circle r="142" fill="#0c151f" stroke="#64748b" stroke-width="7"/>
<g style="animation:spin 24s linear infinite">${times(10, (i) => `<g transform="rotate(${i * 36})"><path d="M-25,-126H25L19,-92H-19Z" fill="#dffaff" stroke="${CYAN}" stroke-width="3"/><path d="M-9,-128V-90M0,-128V-90M9,-128V-90" stroke="#b7793a" stroke-width="4"/></g>`)}</g>
<circle r="80" fill="none" stroke="#475569" stroke-width="7"/><g stroke="${CYAN}">${ring(68, 4, "30 13", -9)}</g>
<circle r="50" fill="#0c151f" stroke="${CYAN}" stroke-width="3"/><circle r="56" fill="url(#core)"/></g>${brackets(1200, 430)}`);
}

const footer = (p) => svg(1200, 120, p.quote, `.p { animation: dash 4s linear infinite; } @keyframes dash { to { stroke-dashoffset: -1240; } }`,
  `<defs>${HEX}</defs>${backdrop(1200, 120)}
<path d="M0,92H420L445,72H480L495,104L515,54L532,92H1200" fill="none" stroke="${CYAN}" stroke-width="2" opacity=".25"/>
<path class="p" d="M0,92H420L445,72H480L495,104L515,54L532,92H1200" fill="none" stroke="${CYAN}" stroke-width="3" stroke-dasharray="180 1060"/>
<text x="600" y="38" text-anchor="middle" font-size="20" fill="${GOLD}" ${MONO}>${esc(p.quote)}</text>`);

export const assets = (p) => ({ "banner.svg": banner(p), "skills.svg": reactor(p), "footer.svg": footer(p) });

export default function ironman(p) {
  const stats = statsWidgets(p, THEME);
  return `<div align="center">
  <img src="./assets/ironman/banner.svg" width="100%" alt="${attr(`${p.name}: ${p.facts.role}`)}" />

  <p>
${p.links.map((l) => `    ${linkBadge(l, "for-the-badge")}`).join("\n")}
    <img src="https://komarev.com/ghpvc/?username=${p.username}&label=SCANS&color=b3131f&style=for-the-badge" alt="Profile views" />
  </p>
</div>

## 🔺 Pilot

${p.about.join("\n\n")}

## ⚡ Reactor output

<img src="./assets/ironman/skills.svg" width="100%" alt="${attr(p.skills.map((s) => `${s.name}: ${s.level}/10`).join(", "))}" />

## 🦾 Suits built

| Mark | Suit | Capabilities |
| :-: | :-- | :-- |
${p.work.map((w, i) => `| **${ROMAN[i] ?? i + 1}** | ${w.emoji} **${w.title}** | ${w.text[0].toUpperCase()}${w.text.slice(1)} |`).join("\n")}

## 🔧 Workshop

<p align="center">
${stackIcons(p)}
</p>

<p align="center">
${p.extraTools.map((t) => `  ${badge(t, "for-the-badge")}`).join("\n")}
</p>
${stats && `\n## 📡 Telemetry\n\n${stats}\n`}
<img src="./assets/ironman/footer.svg" width="100%" alt="${attr(p.quote)}" />
`;
}

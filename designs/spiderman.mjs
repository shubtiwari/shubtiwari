// Comic book: night skyline, a hero hanging from a web, and skills plotted on a spider web.
import { attr, badge, linkBadge, stackIcons, statsWidgets } from "./_shared.mjs";
import { esc, fitText, n, polar, random, svg, times } from "./_svg.mjs";

const RED = "#e11d2e", BLUE = "#1d4ed8", INK = "#070a18", YELLOW = "#ffe14d";
const COMIC = `font-family="Impact, 'Arial Narrow Bold', 'Arial Black', sans-serif"`;
const THEME = {
  bg: "0b1026", title: "ff4655", icon: "60a5fa", text: "dbe4ff", ring: "e11d2e", fire: "ffe14d",
  streak: "ffffff", label: "ff4655", dates: "93a4d6", stroke: "26315f", line: "e11d2e", point: "60a5fa",
  extra: "&area_color=1d4ed8&custom_title=SPIDER-SENSE%20-%20LAST%2030%20DAYS",
};

// A web centred on 0,0; strands sag towards the middle.
function web(spokes, radii, from = 0, sweep = 360) {
  const step = sweep / spokes;
  const max = Math.max(...radii);
  const lines = times(spokes + (sweep < 360 ? 1 : 0), (i) => `M0,0L${polar(max, from + i * step)}`);
  const rings = radii.map((r) =>
    times(spokes, (i) => {
      const a = from + i * step;
      return `M${polar(r, a)}Q${polar(r * 0.84 * Math.cos((step * Math.PI) / 360), a + step / 2)} ${polar(r, a + step)}`;
    })).join("");
  return lines + rings;
}

function skyline(seed, base, min, max, fill, lit) {
  const rnd = random(seed);
  let out = "";
  for (let x = -10; x < 1200; ) {
    const w = 46 + rnd() * 60, h = min + rnd() * (max - min), top = base - h;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    if (rnd() > 0.65) out += `<path d="M${n(x + w / 2)},${n(top)}v-26" stroke="${fill}" stroke-width="4"/>`;
    for (let wy = top + 12; lit && wy < base - 14; wy += 18)
      for (let wx = x + 9; wx < x + w - 12; wx += 14)
        if (rnd() > 0.62) out += `<rect x="${n(wx)}" y="${n(wy)}" width="6" height="9" fill="${lit}" opacity="${n(0.4 + rnd() * 0.6)}"/>`;
    x += w - 0.5;
  }
  return out;
}

const limb = (d, colour, w) =>
  `<path d="${d}" stroke="${INK}" stroke-width="${w + 7}"/><path d="${d}" stroke="${colour}" stroke-width="${w}"/>`;

// Upside down on a thread; 0,0 is where the feet grip it.
function hero() {
  const both = (fn) => `${fn(1)}${fn(-1)}`;
  return `<path d="M0,-420V150" stroke="#f1f5ff" stroke-width="3"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
${both((s) => limb(`M${s * 14},72L${s * 74},50`, BLUE, 25) + limb(`M${s * 74},50L${s * 10},4`, RED, 20))}
</g>
<path d="M-24,62Q0,50 24,62L38,142Q0,164 -38,142Z" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>
<path d="M-13,58H13L19,96L36,120V142Q0,162 -36,142V120L-19,96Z" fill="${RED}"/>
<path d="M-20,84H20" stroke="${INK}" stroke-width="2" opacity=".6"/>
<g stroke="${INK}" stroke-width="2.4" fill="none"><ellipse cy="118" rx="4" ry="8" fill="${INK}"/>
${both((s) => `<path d="M${s * 3},114L${s * 13},108L${s * 15},96M${s * 3},117L${s * 17},114M${s * 3},120L${s * 16},124M${s * 3},123L${s * 11},131V138"/>`)}</g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
${both((s) => limb(`M${s * 34},134L${s * 60},98L${s * 5},${s > 0 ? 34 : 46}`, RED, 16))}
</g>
<g transform="translate(0 188) rotate(180)">
<clipPath id="mask"><path d="M0,-42C30,-42 36,-14 32,8C28,28 14,42 0,42C-14,42 -28,28 -32,8C-36,-14 -30,-42 0,-42Z"/></clipPath>
<g clip-path="url(#mask)"><rect x="-40" y="-46" width="80" height="92" fill="url(#maskShade)"/>
<g transform="translate(0 6)"><path d="${web(12, [11, 22, 34, 48, 62])}" fill="none" stroke="${INK}" stroke-width="1.3" opacity=".75"/></g></g>
<path d="M0,-42C30,-42 36,-14 32,8C28,28 14,42 0,42C-14,42 -28,28 -32,8C-36,-14 -30,-42 0,-42Z" fill="none" stroke="${INK}" stroke-width="4"/>
${both((s) => `<path d="M${s * 5},8Q${s * 9},-10 ${s * 27},-15Q${s * 30},6 ${s * 15},13Q${s * 8},14 ${s * 5},8Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`)}
</g>`;
}

const DEFS = `<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0a0f2c"/><stop offset=".6" stop-color="#2a1550"/><stop offset="1" stop-color="#a3123a"/></linearGradient>
<radialGradient id="maskShade" cx=".35" cy=".3"><stop stop-color="#ff4a57"/><stop offset="1" stop-color="#b80f22"/></radialGradient>
<pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="6" cy="6" r="2.2" fill="#ff5b7a" opacity=".22"/></pattern>`;

const caption = (x, y, text, size = 20) => {
  const w = text.length * size * 0.56 + 28;
  return `<g transform="translate(${x} ${y})"><rect x="5" y="5" width="${n(w)}" height="${size * 1.9}" fill="${INK}"/><rect width="${n(w)}" height="${size * 1.9}" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>
${fitText(text, { x: 14, y: size * 1.32, size, width: 900, ratio: 0.56, fill: INK, "font-family": "'Comic Sans MS','Comic Neue',Verdana,sans-serif", "font-weight": 700 })}</g>`;
};

function banner(p) {
  const name = p.name.toUpperCase();
  const role = p.facts.role.split("@")[0].trim();
  const title = (dx, dy, fill, stroke) => fitText(name, { x: 56 + dx, y: 238 + dy, size: 112, width: 720, ratio: 0.5, fill, stroke, "stroke-width": 8, "paint-order": "stroke", "stroke-linejoin": "round" });
  const burst = times(24, (i) => `${i ? "L" : "M"}${polar(i % 2 ? 46 : 74, i * 15)}`);
  return svg(1200, 420, `${p.name}: your friendly neighbourhood ${role}`, `
.swing { animation: swing 5s ease-in-out infinite alternate; }
.thwip { animation: thwip 5s ease-out infinite; }
.far { animation: pulse 6s ease-in-out infinite; }
@keyframes swing { from { transform: rotate(-9deg); } to { transform: rotate(9deg); } }
@keyframes thwip { 0%, 8% { transform: scale(0); } 14% { transform: scale(1.2); } 18%, 88% { transform: scale(1); } 94%, 100% { transform: scale(0); } }`,
  `<defs>${DEFS}</defs>
<rect width="1200" height="420" fill="url(#sky)"/>
<circle cx="960" cy="150" r="118" fill="#fff3cf"/><circle cx="960" cy="150" r="150" fill="#fff3cf" opacity=".12" class="far"/>
<rect width="1200" height="420" fill="url(#dots)"/>
${skyline(7, 420, 90, 200, "#1b1747", "")}
${skyline(21, 420, 40, 125, "#0b0d26", "#ffd76a")}
<g fill="none" stroke="#e8edff" stroke-width="1.8" opacity=".5"><path d="${web(6, [50, 95, 145, 200, 260], 90, 90)}"/>
<path transform="translate(1200 0)" d="${web(5, [40, 80, 125, 175], 180, 90)}"/></g>
<g transform="rotate(-3 400 220)" ${COMIC}>${title(9, 9, INK, INK)}${title(4, 4, BLUE, INK)}${title(0, 0, "#fff", RED)}</g>
${caption(56, 74, `Meanwhile, in ${p.facts.location.split(",")[0]}...`)}
${caption(76, 284, `Your friendly neighbourhood ${role}!`)}
<g transform="translate(960 -20)"><g class="swing"><g transform="translate(0 130)">${hero()}</g></g></g>
<g transform="translate(1110 262) rotate(8)"><g class="thwip"><path d="${burst}Z" fill="${YELLOW}" stroke="${INK}" stroke-width="4"/>
<text y="11" text-anchor="middle" font-size="30" fill="${RED}" stroke="${INK}" stroke-width="3" paint-order="stroke" ${COMIC}>THWIP!</text></g></g>
<rect x="3" y="3" width="1194" height="414" rx="12" fill="none" stroke="${INK}" stroke-width="8"/>`);
}

function skillWeb(p) {
  const s = p.skills, step = 360 / s.length, R = 165;
  const shape = s.map((k, i) => polar((k.level / 10) * R, i * step).join(",")).join(" ");
  const labels = s.map((k, i) => {
    const [x, y] = polar(R + 20, i * step);
    return `<text x="${x}" y="${n(y + 6)}" text-anchor="${Math.abs(x) < 8 ? "middle" : x > 0 ? "start" : "end"}" font-size="19" fill="#fff" ${COMIC} letter-spacing="1">${esc(k.name.toUpperCase())}</text>`;
  }).join("");
  const rows = s.map((k, i) => {
    const y = 104 + i * (290 / s.length);
    return `<text x="680" y="${n(y)}" font-size="22" fill="#fff" ${COMIC} letter-spacing="1">${esc(k.name.toUpperCase())}</text>
<text x="1130" y="${n(y)}" text-anchor="end" font-size="17" fill="${k.learning ? YELLOW : "#93a4d6"}" ${COMIC} letter-spacing="1">${k.learning ? "TRAINING" : `${k.level}/10`}</text>
<rect x="680" y="${n(y + 9)}" width="450" height="10" rx="5" fill="#1b2450"/><rect class="bar" style="animation-delay:${n(i * 0.15)}s" x="680" y="${n(y + 9)}" width="${k.level * 45}" height="10" rx="5" fill="url(#bar)"/>`;
  }).join("");
  return svg(1200, 430, `Skills: ${s.map((k) => `${k.name} ${k.level}/10`).join(", ")}`, `
.grow { animation: grow 1.4s cubic-bezier(.2,1.5,.5,1) both; }
.bar { transform-box: fill-box; animation: bar 1.2s ease-out both; }
.sense { animation: sense 3s ease-out infinite; }
.drop { animation: drop 6s ease-in-out infinite alternate; }
@keyframes grow { from { transform: scale(0); } }
@keyframes bar { from { transform: scaleX(0); } }
@keyframes sense { from { transform: scale(.1); opacity: .9; } to { transform: scale(1.1); opacity: 0; } }
@keyframes drop { from { transform: translateY(-50px); } to { transform: translateY(40px); } }`,
  `<defs><linearGradient id="bar"><stop stop-color="${BLUE}"/><stop offset="1" stop-color="${RED}"/></linearGradient>
<pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="6" cy="6" r="1.8" fill="#3150c8" opacity=".2"/></pattern></defs>
<rect width="1200" height="430" fill="#0b1026"/><rect width="1200" height="430" fill="url(#dots)"/>
<g transform="translate(310 218)"><path d="${web(s.length, [0.2, 0.4, 0.6, 0.8, 1].map((r) => r * R))}" fill="none" stroke="#aebcf0" stroke-width="1.5" opacity=".7"/>
<circle class="sense" r="${R}" fill="none" stroke="${RED}" stroke-width="3" opacity="0"/>
<g class="grow"><polygon points="${shape}" fill="${RED}" fill-opacity=".45" stroke="#ff4655" stroke-width="4" stroke-linejoin="round"/>
${s.map((k, i) => { const [x, y] = polar((k.level / 10) * R, i * step); return `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="${RED}" stroke-width="3"/>`; }).join("")}</g>${labels}</g>
<text x="680" y="62" font-size="30" fill="${YELLOW}" ${COMIC} letter-spacing="2">SPIDER-SENSE READINGS</text>${rows}
<g transform="translate(1168 90)"><g class="drop"><path d="M0,-200V0" stroke="#dbe4ff" stroke-width="1.5"/><circle cy="14" r="9" fill="${RED}"/><circle cy="2" r="5" fill="${RED}"/>
<path d="M-7,8L-17,0L-19,-9M-8,13H-20L-22,20M-7,19L-16,26V34M7,8L17,0L19,-9M8,13H20L22,20M7,19L16,26V34" fill="none" stroke="${RED}" stroke-width="2.4"/></g></g>
<rect x="3" y="3" width="1194" height="424" rx="12" fill="none" stroke="${RED}" stroke-width="5"/>`);
}

const footer = (p) => svg(1200, 150, p.quote, "", `<defs>${DEFS}</defs><rect width="1200" height="150" fill="url(#sky)"/><rect width="1200" height="150" fill="url(#dots)"/>
${skyline(33, 150, 15, 60, "#0b0d26", "#ffd76a")}
<g fill="none" stroke="#e8edff" stroke-width="1.6" opacity=".5"><path d="${web(5, [35, 70, 110, 150], 90, 90)}"/><path transform="translate(1200 0)" d="${web(5, [35, 70, 110, 150], 180, 90)}"/></g>
${caption(n(600 - (p.quote.length * 20 * 0.56 + 28) / 2), 38, p.quote)}`);

export const assets = (p) => ({ "banner.svg": banner(p), "skills.svg": skillWeb(p), "footer.svg": footer(p) });

export default function spiderman(p) {
  const stats = statsWidgets(p, THEME);
  return `<div align="center">
  <img src="./assets/spiderman/banner.svg" width="100%" alt="${attr(`${p.name}: ${p.disciplines.join(", ")}`)}" />

  <p>
${p.links.map((l) => `    ${linkBadge(l, "for-the-badge")}`).join("\n")}
    <img src="https://komarev.com/ghpvc/?username=${p.username}&label=WITNESSES&color=e11d2e&style=for-the-badge" alt="Profile views" />
  </p>
</div>

## 🕷️ Origin story

${p.about.join("\n\n")}

## 🕸️ Powers

<img src="./assets/spiderman/skills.svg" width="100%" alt="${attr(p.skills.map((s) => `${s.name}: ${s.level}/10`).join(", "))}" />

## 📰 Back issues

| Issue | Title | Story |
| :-: | :-- | :-- |
${p.work.map((w, i) => `| **#${i + 1}** | ${w.emoji} **${w.title}** | ${w.text[0].toUpperCase()}${w.text.slice(1)} |`).join("\n")}

## 🧪 Web-shooter parts

<p align="center">
${stackIcons(p)}
</p>

<p align="center">
${p.extraTools.map((t) => `  ${badge(t, "for-the-badge")}`).join("\n")}
</p>
${stats && `\n## 🌃 Patrol log\n\n${stats}\n`}
<img src="./assets/spiderman/footer.svg" width="100%" alt="${attr(p.quote)}" />
`;
}

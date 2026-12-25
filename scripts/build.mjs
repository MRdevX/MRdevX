import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "assets");
mkdirSync(out, { recursive: true });

const THEMES = {
  dark: { BG: "#111318", PANEL: "#171a21", LINE: "#2a2f3a", TEXT: "#e6e8ee", BODY: "#b6bcc8", MUTED: "#8b93a3", GRID: "#1b1f28", GREEN: "#4ade80", ORANGE: "#ff7a3d", BLUE: "#60a5fa", CYAN: "#22d3ee", VIOLET: "#a78bfa", PINK: "#f472b6", AMBER: "#D4A84B", PALETTE: ["#232833", "#6b3418", "#a8461b", "#e2561d", "#ff7a3d"] },
  light: { BG: "#f6f8fa", PANEL: "#ffffff", LINE: "#d0d7de", TEXT: "#1f2328", BODY: "#424a53", MUTED: "#59636e", GRID: "#e8ebef", GREEN: "#047857", ORANGE: "#c2410c", BLUE: "#0969da", CYAN: "#0e7490", VIOLET: "#7c3aed", PINK: "#be185d", AMBER: "#9a6700", PALETTE: ["#d9dce1", "#fed7aa", "#fdba74", "#fb923c", "#ff5f1f"] },
};
const HOT = "#ff5f1f";
let theme = "dark";
let { BG, PANEL, LINE, TEXT, BODY, MUTED, GRID, GREEN, ORANGE, BLUE, CYAN, VIOLET, PINK, AMBER, PALETTE } = THEMES.dark;
function useTheme(name) {
  theme = name;
  ({ BG, PANEL, LINE, TEXT, BODY, MUTED, GRID, GREEN, ORANGE, BLUE, CYAN, VIOLET, PINK, AMBER, PALETTE } = THEMES[name]);
}
const MONO = "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace";
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";
const STILL = "@media (prefers-reduced-motion:reduce){*{animation:none!important}}";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const write = (name, svg, themed = true) =>
  writeFileSync(join(out, themed ? `${name}-${theme}.svg` : `${name}.svg`), svg.replace(/\n\s*/g, ""));

const grid = (id, w, h, color = GRID) =>
  `<defs><pattern id="${id}" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="${color}" stroke-width="1"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`;

const corners = (w, h, color, s = 14, m = 10) =>
  [
    `M${m} ${m + s}V${m}H${m + s}`,
    `M${w - m - s} ${m}H${w - m}V${m + s}`,
    `M${w - m} ${h - m - s}V${h - m}H${w - m - s}`,
    `M${m + s} ${h - m}H${m}V${h - m - s}`,
  ]
    .map((d) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="1.5"/>`)
    .join("");

function hero() {
  const W = 840;
  const H = 470;
  const termX = 40;
  const termY = 170;
  const termW = W - 80;
  const termH = 262;
  const lines = [
    { cmd: "whoami" },
    { out: "Mahdi Rashidi · software engineer · Berlin, Germany", color: TEXT },
    { cmd: "cat focus.txt" },
    { out: "backend · 11 years building and running production services", color: TEXT },
    { out: "TypeScript · Python · PostgreSQL · GCP · Azure · Cloudflare", color: MUTED },
    { cmd: "ls ~/projects" },
    { out: "capo/  mrashidi.me/  workflows/  takeout-md-fixer/  BayQush/  venedig/", color: ORANGE },
    { cmd: "ask is he open to work?" },
    { out: "→ ask MR yourself at mrashidi.me (Ctrl K)", color: GREEN },
  ];
  const CHAR = 8.45;
  const total = 16;
  let t = 0.6;
  let css = "";
  let body = "";
  lines.forEach((line, i) => {
    const y = termY + 62 + i * 21.5;
    const x = termX + 22;
    if (line.cmd) {
      const typeFor = line.cmd.length * 0.055;
      const start = ((t / total) * 100).toFixed(2);
      const end = (((t + typeFor) / total) * 100).toFixed(2);
      const width = Math.ceil(line.cmd.length * CHAR) + 6;
      css += `@keyframes p${i}{0%,${(start - 0.8).toFixed(2)}%{opacity:0}${start}%,97%{opacity:1}100%{opacity:0}}`;
      css += `@keyframes t${i}{0%,${start}%{transform:translateX(0);animation-timing-function:steps(${line.cmd.length},end)}${end}%,97%{transform:translateX(${width}px)}100%{transform:translateX(0)}}`;
      css += `.p${i}{animation:p${i} ${total}s infinite}.t${i}{animation:t${i} ${total}s infinite}`;
      body += `<g class="p${i}"><text x="${x}" y="${y}" fill="${GREEN}">$</text><text x="${x + 18}" y="${y}" fill="${TEXT}">${esc(line.cmd)}</text><rect class="t${i}" x="${x + 16}" y="${y - 14}" width="${width + 4}" height="19" fill="${PANEL}"/></g>`;
      t += typeFor + 0.35;
    } else {
      const start = ((t / total) * 100).toFixed(2);
      css += `@keyframes o${i}{0%,${(start - 0.6).toFixed(2)}%{opacity:0}${start}%,97%{opacity:1}100%{opacity:0}}.o${i}{animation:o${i} ${total}s infinite}`;
      body += `<text class="o${i}" x="${x}" y="${y}" fill="${line.color}">${esc(line.out)}</text>`;
      t += 0.5;
    }
  });
  const promptY = termY + 62 + lines.length * 21.5;
  const promptStart = ((t / total) * 100).toFixed(2);
  css += `@keyframes pe{0%,${promptStart}%{opacity:0}${(+promptStart + 0.5).toFixed(2)}%,97%{opacity:1}100%{opacity:0}}.pe{animation:pe ${total}s infinite}`;
  css += "@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}.cur{animation:blink 1s steps(1) infinite}";
  css +=
    "@keyframes scan{0%{transform:translateY(-40px)}100%{transform:translateY(470px)}}.scan{animation:scan 7s linear infinite}";
  css +=
    "@keyframes flick{0%,100%{opacity:1}92%{opacity:1}93%{opacity:.55}94%{opacity:1}96%{opacity:.75}97%{opacity:1}}.name{animation:flick 6s infinite}";

  write(
    "hero",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Mahdi Rashidi, software engineer in Berlin. A terminal runs whoami, cat focus.txt and ls projects.">
    <style>${css}${STILL}text{font-family:${MONO};font-size:14px}</style>
    <defs>
      <clipPath id="frame"><rect width="${W}" height="${H}" rx="14"/></clipPath>
      <linearGradient id="glow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${HOT}"/><stop offset="1" stop-color="#ffb14a"/></linearGradient>
      <radialGradient id="sun" cx="0.82" cy="0.1" r="0.7"><stop offset="0" stop-color="${HOT}" stop-opacity="0.28"/><stop offset="1" stop-color="${HOT}" stop-opacity="0"/></radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${GREEN}" stop-opacity="0"/><stop offset="1" stop-color="${GREEN}" stop-opacity="0.07"/></linearGradient>
      <filter id="neon" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g clip-path="url(#frame)">
      <rect width="${W}" height="${H}" fill="${BG}"/>
      ${grid("g", W, H)}
      <rect width="${W}" height="${H}" fill="url(#sun)"/>
      <text x="${termX}" y="52" fill="${GREEN}" style="font-size:13px;letter-spacing:2px">// SOFTWARE ENGINEER · BERLIN</text>
      <text class="name" x="${termX - 2}" y="112" fill="url(#glow)" filter="url(#neon)" style="font-size:58px;font-weight:800;letter-spacing:-1px">Mahdi Rashidi</text>
      <text x="${termX}" y="144" fill="${MUTED}" style="font-size:15px">backend systems · cloud · tools for people who ship</text>
      <text x="${W - 40}" y="52" text-anchor="end" fill="${MUTED}" style="font-size:12px;letter-spacing:1px">52.52°N 13.40°E</text>
      <rect x="${termX}" y="${termY}" width="${termW}" height="${termH}" rx="10" fill="${PANEL}" stroke="${LINE}"/>
      <path d="M${termX} ${termY + 34}H${termX + termW}" stroke="${LINE}"/>
      <circle cx="${termX + 20}" cy="${termY + 17}" r="5.5" fill="#ff5f57"/><circle cx="${termX + 39}" cy="${termY + 17}" r="5.5" fill="#febc2e"/><circle cx="${termX + 58}" cy="${termY + 17}" r="5.5" fill="#28c840"/>
      <text x="${termX + termW / 2}" y="${termY + 22}" text-anchor="middle" fill="${MUTED}" style="font-size:12px">mahdi@berlin: ~</text>
      ${body}
      <g class="pe"><text x="${termX + 22}" y="${promptY}" fill="${GREEN}">$</text><rect class="cur" x="${termX + 40}" y="${promptY - 13}" width="9" height="17" fill="${GREEN}"/></g>
      <rect class="scan" width="${W}" height="40" fill="url(#beam)"/>
      ${corners(W, H, HOT)}
    </g>
  </svg>`
  );
}

function skyline() {
  const days = JSON.parse(readFileSync(join(root, "scripts/data/contributions.json"), "utf8"));
  const dayNumber = (iso) => Date.parse(`${iso}T00:00:00Z`) / 86_400_000;
  const origin = dayNumber(days[0].date) - new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = [];
  for (const day of days) {
    const index = Math.floor((dayNumber(day.date) - origin) / 7);
    weeks[index] = [...(weeks[index] ?? []), day];
  }
  const calendar = { totalContributions: days.reduce((sum, day) => sum + day.count, 0) };
  const max = Math.max(...days.map((d) => d.count));
  const ranked = days.map((d) => d.count).filter((c) => c > 0).sort((x, y) => x - y);
  const cap = ranked[Math.floor(ranked.length * 0.97)];
  const levelOf = (c) => 1 + Math.min(3, Math.floor((ranked.findIndex((v) => v >= c) / ranked.length) * 4));
  const W = 840;
  const H = 250;
  const palette = PALETTE;
  const shade = (hex, k) =>
    `#${[1, 3, 5]
      .map((i) =>
        Math.round(parseInt(hex.slice(i, i + 2), 16) * k)
          .toString(16)
          .padStart(2, "0")
      )
      .join("")}`;
  const STEP = 14;
  const BAR = 9;
  const DX = 4.5;
  const DY = 6;
  const SX = 3.5;
  const SY = 4.5;
  const baseX = 38;
  const baseY = 178;
  let groups = "";
  let css =
    "@keyframes rise{0%{transform:scaleY(.02);opacity:0}100%{transform:scaleY(1);opacity:1}}.w{transform-box:fill-box;transform-origin:50% 100%;animation:rise .9s cubic-bezier(.2,.8,.2,1) both}";
  for (let w = weeks.length - 1; w >= 0; w--) {
    let bars = "";
    weeks[w].forEach((day) => {
      const d = new Date(`${day.date}T00:00:00Z`).getUTCDay();
      const c = day.count;
      const ratio = c > 0 ? Math.min(1, Math.log1p(c) / Math.log1p(cap)) ** 1.6 : 0;
      const h = c > 0 ? 5 + 78 * ratio : 2;
      const color = palette[c > 0 ? levelOf(c) : 0];
      const x = baseX + w * STEP + d * DX;
      const y = baseY + d * DY;
      const f = (n) => n.toFixed(1);
      bars += `<path d="M${f(x)} ${f(y)}V${f(y - h)}l${-SX} ${-SY}V${f(y - SY)}Z" fill="${shade(color, 0.55)}"/>`;
      bars += `<path d="M${f(x)} ${f(y - h)}h${BAR}V${f(y)}H${f(x)}Z" fill="${shade(color, 0.8)}"/>`;
      bars += `<path d="M${f(x)} ${f(y - h)}h${BAR}l${-SX} ${-SY}h${-BAR}Z" fill="${color}"/>`;
    });
    css += `.w${w}{animation-delay:${(w * 0.035).toFixed(2)}s}`;
    groups += `<g class="w w${w}">${bars}</g>`;
  }
  const first = days[0].date;
  const last = days.at(-1).date;
  const month = (iso) =>
    new Date(`${iso}T00:00:00Z`).toLocaleString("en", { month: "short", year: "numeric", timeZone: "UTC" });
  const best = days.reduce((a, b) => (b.count > a.count ? b : a));
  const active = days.filter((d) => d.count > 0).length;
  const stat = (x, value, label) =>
    `<text x="${x}" y="46" fill="${TEXT}" style="font-size:22px;font-weight:700">${value}</text><text x="${x}" y="64" fill="${MUTED}" style="font-size:11px;letter-spacing:1px">${label}</text>`;
  write(
    "skyline",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Contribution skyline: ${calendar.totalContributions} contributions between ${month(first)} and ${month(last)}">
    <style>${css}${STILL}text{font-family:${MONO}}</style>
    <defs><clipPath id="f"><rect width="${W}" height="${H}" rx="14"/></clipPath>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${HOT}" stop-opacity="0"/><stop offset="1" stop-color="${HOT}" stop-opacity="0.12"/></linearGradient></defs>
    <g clip-path="url(#f)">
      <rect width="${W}" height="${H}" fill="${BG}"/>
      ${grid("g2", W, H)}
      <rect y="150" width="${W}" height="100" fill="url(#floor)"/>
      ${stat(40, calendar.totalContributions.toLocaleString("en"), "CONTRIBUTIONS")}
      ${stat(220, active, "ACTIVE DAYS")}
      ${stat(370, best.count, "BEST DAY")}
      <text x="${W - 40}" y="46" text-anchor="end" fill="${ORANGE}" style="font-size:12px;letter-spacing:2px">// GITHUB SKYLINE</text>
      <text x="${W - 40}" y="64" text-anchor="end" fill="${MUTED}" style="font-size:11px">${month(first)} → ${month(last)}</text>
      ${groups}
      ${corners(W, H, HOT)}
    </g>
  </svg>`
  );
}

function capo() {
  const counts = JSON.parse(readFileSync(join(root, "scripts/data/capo.json"), "utf8"));
  const W = 840;
  const H = 430;
  const INK = "#1C1C1E";
  const CREAM = "#F4EBDD";
  const RED = "#7A1F1F";
  const GOLD = "#D4A84B";
  const crew = [
    ["silvio", "standards"],
    ["melfi", "spec"],
    ["furio", "security"],
    ["paulie", "skeptic"],
    ["harris", "evidence"],
    ["christopher", "implementer"],
    ["artie", "refiner"],
    ["hesh", "sizer"],
    ["meadow", "investigator"],
    ["bobby", "maintainer"],
  ];
  const slot = (W - 80) / crew.length;
  const avatars = crew
    .map(([name, role], i) => {
      const raw = readFileSync(join(root, "scripts/crew", `${name}.svg`), "utf8");
      const inner = raw
        .replace(/^<svg[^>]*>/, "")
        .replace(/<\/svg>\s*$/, "")
        .replace(/id="r"/g, `id="r-${name}"`)
        .replace(/url\(#r\)/g, `url(#r-${name})`);
      const cx = 40 + slot * i + slot / 2;
      return `<g class="av a${i}"><svg x="${cx - 24}" y="318" width="48" height="48" viewBox="0 0 64 64">${inner}</svg><circle cx="${cx}" cy="342" r="24.5" fill="none" stroke="${GOLD}" stroke-opacity=".55"/><text x="${cx}" y="386" text-anchor="middle" fill="${CREAM}" style="font-family:${MONO};font-size:11px">${name}</text><text x="${cx}" y="401" text-anchor="middle" fill="${CREAM}" fill-opacity=".5" style="font-family:${SANS};font-size:10px">${role}</text></g>`;
    })
    .join("");
  const flowY = 236;
  const steps = [
    [70, "ticket"],
    [190, "plan"],
    [350, "build"],
    [470, "review"],
    [630, "pull request"],
    [770, "verify"],
  ];
  const gates = [
    [270, "you approve the plan"],
    [550, "you approve the green build"],
    [700, "you approve what leaves"],
  ];
  const stepNodes = steps
    .map(
      ([x, label]) =>
        `<circle cx="${x}" cy="${flowY}" r="5" fill="${CREAM}"/><text x="${x}" y="${flowY - 16}" text-anchor="middle" fill="${CREAM}" style="font-family:${MONO};font-size:12px">${label}</text>`
    )
    .join("");
  const gateNodes = gates
    .map(([x, label], i) => {
      const lx = i === 2 ? x + 4 : x;
      return `<g class="gate g${i}"><path d="M${x} ${flowY - 11}l11 11l-11 11l-11-11Z" fill="${RED}" stroke="${GOLD}" stroke-width="1.5"/></g><text x="${lx}" y="${flowY + 30}" text-anchor="middle" fill="${GOLD}" style="font-family:${SANS};font-size:11px;font-style:italic">${label}</text>`;
    })
    .join("");
  let css =
    "@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.28)}}.gate{transform-box:fill-box;transform-origin:center;animation:pulse 2.4s ease-in-out infinite}.g1{animation-delay:.8s}.g2{animation-delay:1.6s}";
  css +=
    "@keyframes pop{0%{opacity:0;transform:translateY(8px)}100%{opacity:1;transform:translateY(0)}}.av{animation:pop .5s ease-out both}";
  crew.forEach((_, i) => {
    css += `.a${i}{animation-delay:${(0.3 + i * 0.09).toFixed(2)}s}`;
  });
  write(
    "capo",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="capo: your crew for Claude Code. A ticket goes through plan, build, review, pull request and verify, and stops three times for your approval. The crew: ${crew.map(([n, r]) => `${n} (${r})`).join(", ")}.">
    <style>${css}${STILL}</style>
    <defs>
      <clipPath id="cf"><rect width="${W}" height="${H}" rx="14"/></clipPath>
      <radialGradient id="spot" cx="0.5" cy="0" r="0.9"><stop offset="0" stop-color="${RED}" stop-opacity=".55"/><stop offset="1" stop-color="${RED}" stop-opacity="0"/></radialGradient>
      <pattern id="pin" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 0V14" stroke="${CREAM}" stroke-opacity=".035"/></pattern>
    </defs>
    <g clip-path="url(#cf)">
      <rect width="${W}" height="${H}" fill="${INK}"/>
      <rect width="${W}" height="${H}" fill="url(#pin)"/>
      <rect width="${W}" height="${H}" fill="url(#spot)"/>
      <g transform="translate(40 26) scale(1.05)">
        <ellipse cx="48" cy="63" rx="35" ry="7" fill="${CREAM}"/>
        <path d="M28 61 C28 41 34 30 42 30 C45 30 46 33 48 33 C50 33 51 30 54 30 C62 30 68 41 68 61 Z" fill="${CREAM}"/>
        <path d="M28.6 51 C40 54.5 56 54.5 67.4 51 L68 61 H28 Z" fill="${RED}"/>
      </g>
      <text x="150" y="92" fill="${CREAM}" style="font-family:${SERIF};font-size:64px;font-weight:700;letter-spacing:-1px">capo</text>
      <text x="152" y="122" fill="${CREAM}" fill-opacity=".8" style="font-family:${SERIF};font-size:18px;font-style:italic">Your crew for Claude Code. Gabagool not included.</text>
      <text x="${W - 40}" y="64" text-anchor="end" fill="${GOLD}" style="font-family:${MONO};font-size:12px;letter-spacing:2px">${counts.skills} SKILLS · ${counts.agents} AGENTS</text>
      <text x="${W - 40}" y="84" text-anchor="end" fill="${CREAM}" fill-opacity=".55" style="font-family:${MONO};font-size:11px">Linear · Jira · GitHub issues</text>
      <rect x="40" y="150" width="${W - 80}" height="38" rx="8" fill="#000" fill-opacity=".35" stroke="${CREAM}" stroke-opacity=".18"/>
      <text x="58" y="174" fill="${GOLD}" style="font-family:${MONO};font-size:14px">&gt;</text>
      <text x="78" y="174" fill="${CREAM}" style="font-family:${MONO};font-size:14px">/plugin install capo --marketplace MRdevX/capo</text>
      <path id="track" d="M70 ${flowY}H770" stroke="${CREAM}" stroke-opacity=".3" stroke-width="2" stroke-dasharray="2 6" fill="none"/>
      ${stepNodes}
      ${gateNodes}
      <circle r="5" fill="${GOLD}"><animateMotion dur="7s" repeatCount="indefinite" keyPoints="0;0.286;0.286;0.686;0.686;0.9;0.9;1;1" keyTimes="0;0.2;0.32;0.52;0.64;0.76;0.88;0.96;1" calcMode="linear"><mpath href="#track"/></animateMotion></circle>
      <path d="M40 296H${W - 40}" stroke="${CREAM}" stroke-opacity=".12"/>
      ${avatars}
    </g>
  </svg>`,
    false
  );
}

const projects = () => [
  {
    file: "capo",
    name: "capo",
    tag: "claude code plugin",
    color: AMBER,
    lines: ["House rules and a ticket-to-PR workflow", "that stops for your call at every gate."],
    tech: "Claude Code · Node.js",
  },
  {
    file: "mrashidi-me",
    name: "mrashidi.me",
    tag: "this terminal, live",
    color: GREEN,
    lines: ["My site: an interactive terminal, the Ask MR", "assistant and a content API on Workers + D1."],
    tech: "Next.js · Hono · Cloudflare · Terraform",
  },
  {
    file: "workflows",
    name: "workflows",
    tag: "ci building blocks",
    color: BLUE,
    lines: ["Composite actions and reusable workflows", "for pnpm and Node projects."],
    tech: "GitHub Actions",
  },
  {
    file: "takeout-md-fixer",
    name: "takeout-md-fixer",
    tag: "desktop app",
    color: CYAN,
    lines: ["Writes Google Takeout dates and GPS back", "into your photos and videos."],
    tech: "Go · Wails · ExifTool",
  },
  {
    file: "bayqush",
    name: "BayQush",
    tag: "android app",
    color: VIOLET,
    lines: ["Your SMS, delivered to Telegram.", "Credentials never leave the device."],
    tech: "Kotlin · Jetpack Compose",
  },
  {
    file: "venedig",
    name: "venedig",
    tag: "macos app",
    color: PINK,
    lines: ["Native junk cleaner. Everything goes to the", "Trash and is logged, so it can be restored."],
    tech: "Swift 6 · SwiftUI",
  },
];

function card(p) {
  const W = 412;
  const H = 150;
  write(
    `card-${p.file}`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(p.name)}: ${esc(p.lines.join(" "))} Built with ${esc(p.tech)}.">
    <style>@keyframes dot{0%,100%{opacity:1}50%{opacity:.25}}.dot{animation:dot 2s ease-in-out infinite}@keyframes sweep{0%{transform:translateX(-120px)}60%,100%{transform:translateX(${W}px)}}.sw{animation:sweep 5s ease-in-out infinite}${STILL}</style>
    <defs><clipPath id="c"><rect width="${W}" height="${H}" rx="12"/></clipPath>
    <linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${p.color}" stop-opacity="0"/><stop offset=".5" stop-color="${p.color}"/><stop offset="1" stop-color="${p.color}" stop-opacity="0"/></linearGradient>
    <radialGradient id="h" cx="1" cy="0" r="1"><stop offset="0" stop-color="${p.color}" stop-opacity=".2"/><stop offset="1" stop-color="${p.color}" stop-opacity="0"/></radialGradient></defs>
    <g clip-path="url(#c)">
      <rect width="${W}" height="${H}" fill="${BG}"/>
      ${grid("cg", W, H)}
      <rect width="${W}" height="${H}" fill="url(#h)"/>
      <rect width="${W}" height="2" fill="${p.color}" fill-opacity=".35"/>
      <rect class="sw" width="120" height="2" fill="url(#s)"/>
      <text x="22" y="38" fill="${MUTED}" style="font-family:${MONO};font-size:12px">~/projects/</text>
      <text x="22" y="66" fill="${TEXT}" style="font-family:${MONO};font-size:22px;font-weight:700">${esc(p.name)}</text>
      <circle class="dot" cx="${W - 28}" cy="33" r="4" fill="${p.color}"/>
      <text x="${W - 40}" y="37" text-anchor="end" fill="${p.color}" style="font-family:${MONO};font-size:11px;letter-spacing:1px">${esc(p.tag.toUpperCase())}</text>
      ${p.lines.map((l, i) => `<text x="22" y="${92 + i * 18}" fill="${BODY}" style="font-family:${SANS};font-size:13px">${esc(l)}</text>`).join("")}
      <text x="22" y="${H - 14}" fill="${p.color}" style="font-family:${MONO};font-size:11px">${esc(p.tech)}</text>
      <text x="${W - 22}" y="${H - 14}" text-anchor="end" fill="${MUTED}" style="font-family:${MONO};font-size:12px">→</text>
    </g>
    <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="none" stroke="${LINE}"/>
  </svg>`
  );
}

function stack() {
  const W = 840;
  const rows = [
    ["core", GREEN, ["TypeScript", "Node.js", "NestJS", "Python", "PostgreSQL", "Redis"]],
    ["apis", BLUE, ["REST", "OpenAPI", "Hono", "gRPC", "WebSockets"]],
    ["data", CYAN, ["TypeORM", "Drizzle", "RabbitMQ", "Azure Service Bus", "MongoDB"]],
    ["cloud", ORANGE, ["GCP", "Azure", "Cloudflare", "Kubernetes", "Docker", "Helm", "Terraform"]],
    ["design", VIOLET, ["microservices", "event-driven", "multi-tenancy", "DDD", "monorepos"]],
    ["watch", PINK, ["Sentry", "Prometheus", "Grafana", "Loki"]],
    ["also", MUTED, ["Go", "Swift", "Kotlin", "Next.js", "Nuxt", "Workers AI"]],
  ];
  const H = 44 + rows.length * 38 + 14;
  let body = "";
  let css =
    "@keyframes in{0%{opacity:0;transform:translateX(-10px)}100%{opacity:1;transform:translateX(0)}}.r{animation:in .5s ease-out both}";
  rows.forEach(([label, color, items], r) => {
    const y = 44 + r * 38;
    let x = 130;
    let chips = "";
    items.forEach((item) => {
      const w = Math.ceil(item.length * 7.85) + 22;
      chips += `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${color}" fill-opacity=".09" stroke="${color}" stroke-opacity=".55"/><text x="${x + w / 2}" y="${y + 17.5}" text-anchor="middle" fill="${TEXT}" style="font-size:13px">${esc(item)}</text>`;
      x += w + 8;
    });
    css += `.r${r}{animation-delay:${(r * 0.12).toFixed(2)}s}`;
    body += `<g class="r r${r}"><text x="40" y="${y + 17.5}" fill="${color}" style="font-size:13px">${label}</text><path d="M${40 + label.length * 7.85 + 8} ${y + 13}H120" stroke="${color}" stroke-opacity=".35" stroke-dasharray="2 4"/>${chips}</g>`;
  });
  write(
    "stack",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Stack: ${rows.map(([l, , i]) => `${l}: ${i.join(", ")}`).join(". ")}">
    <style>${css}${STILL}text{font-family:${MONO}}</style>
    <defs><clipPath id="sf"><rect width="${W}" height="${H}" rx="14"/></clipPath></defs>
    <g clip-path="url(#sf)"><rect width="${W}" height="${H}" fill="${BG}"/>${grid("sg", W, H)}
    <text x="40" y="26" fill="${MUTED}" style="font-size:11px;letter-spacing:2px">// $ skills --core</text>
    ${body}${corners(W, H, GREEN)}</g>
  </svg>`
  );
}

function divider(name) {
  const W = 840;
  const H = 44;
  const label = `$ ${name}`;
  const lw = label.length * 10.9;
  write(
    `h-${name}`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${name}">
    <style>@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}.c{animation:blink 1s steps(1) infinite}${STILL}</style>
    <defs><linearGradient id="l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${HOT}"/><stop offset="1" stop-color="${HOT}" stop-opacity="0"/></linearGradient></defs>
    <text x="2" y="29" fill="${HOT}" style="font-family:${MONO};font-size:18px;font-weight:700">${label}</text>
    <rect class="c" x="${lw + 8}" y="13" width="10" height="19" fill="${HOT}"/>
    <rect x="${lw + 30}" y="22" width="${W - lw - 30}" height="1.5" fill="url(#l)"/>
  </svg>`,
    false
  );
}

for (const name of Object.keys(THEMES)) {
  useTheme(name);
  hero();
  skyline();
  projects().forEach(card);
  stack();
}
useTheme("dark");
capo();
["capo", "projects", "skills", "activity", "contact"].forEach(divider);

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CONTENT_DIR = path.join(ROOT, "src", "content", "projects");
const OUTPUT_DIR = path.join(ROOT, "public", "og");

const WIDTH = 1200;
const HEIGHT = 630;
const YEAR = new Date().getFullYear();

const FONT_DISPLAY = "Chivo Black, Chivo, Libre Franklin Black, sans-serif";
const FONT_SANS = "Chivo, Montserrat, sans-serif";
const FONT_MONO = "Source Code Pro, Noto Sans Mono, monospace";

const ACCENTS = {
  vermilion: {
    bg: "#ff5836",
    pattern: "dots-dark",
    badgeText: "#d4ff27",
    pillBg: "#ff5836",
    pillText: "#f8f5ea",
  },
  violet: {
    bg: "#793dff",
    pattern: "dots-dark",
    badgeText: "#ffdc44",
    pillBg: "#793dff",
    pillText: "#f8f5ea",
  },
  lime: {
    bg: "#d4ff27",
    pattern: "grid-lime",
    badgeText: "#d4ff27",
    pillBg: "#d4ff27",
    pillText: "#111018",
  },
  yellow: {
    bg: "#ffdc44",
    pattern: "dots-dark",
    badgeText: "#ffdc44",
    pillBg: "#ffdc44",
    pillText: "#111018",
  },
  cream: {
    bg: "#efead8",
    pattern: "dots-dark",
    badgeText: "#d4ff27",
    pillBg: "#111018",
    pillText: "#f8f5ea",
  },
};

function escapeXml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function wrapText(text, maxCharsPerLine, maxLines = 2) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        break;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  // Append remaining words if we broke early and truncate cleanly at a word boundary
  const consumedWords = lines.join(" ").split(/\s+/).length;
  if (consumedWords < words.length) {
    const lastIdx = lines.length - 1;
    let last = lines[lastIdx];
    const remaining = words.slice(consumedWords);
    let truncated = false;
    for (const word of remaining) {
      const candidate = `${last} ${word}`;
      if (candidate.length <= maxCharsPerLine) {
        last = candidate;
      } else {
        truncated = true;
        break;
      }
    }
    lines[lastIdx] = truncated ? `${last.replace(/[,;:.]+$/, "")}…` : last;
  }

  return lines;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    if (!key) continue;

    if (val.startsWith("[") && val.endsWith("]")) {
      data[key] = val
        .slice(1, -1)
        .split(",")
        .map((item) => item.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else if (val === "true" || val === "false") {
      data[key] = val === "true";
    } else if (/^\d+$/.test(val)) {
      data[key] = Number(val);
    } else {
      data[key] = val.replace(/^["']|["']$/g, "");
    }
  }
  return data;
}

function sharedDefs() {
  return `
  <defs>
    <pattern id="dots-light" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="10" cy="10" r="1.6" fill="#f8f5ea" fill-opacity="0.16" />
    </pattern>
    <pattern id="dots-dark" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="9" cy="9" r="1.5" fill="#111018" fill-opacity="0.2" />
    </pattern>
    <pattern id="grid-lime" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#49670c" stroke-opacity="0.22" stroke-width="1.2" />
    </pattern>
    <pattern id="checkered-cream" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect x="0" y="0" width="14" height="14" fill="#f8f5ea" />
      <rect x="14" y="14" width="14" height="14" fill="#f8f5ea" />
    </pattern>
    <pattern id="checkered-ink" width="26" height="26" patternUnits="userSpaceOnUse">
      <rect x="0" y="0" width="13" height="13" fill="#111018" />
      <rect x="13" y="13" width="13" height="13" fill="#111018" />
    </pattern>
    <clipPath id="canvas-clip">
      <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" />
    </clipPath>
    <clipPath id="violet-clip">
      <polygon points="0,0 ${WIDTH},0 ${WIDTH},215 0,435" />
    </clipPath>
    <clipPath id="ink-clip">
      <polygon points="0,435 ${WIDTH},215 ${WIDTH},558 0,558" />
    </clipPath>
  </defs>`;
}

function brandPill(x, y) {
  return `
    <g>
      <rect x="${x + 6}" y="${y + 6}" width="224" height="46" fill="#09080d" />
      <rect x="${x}" y="${y}" width="224" height="46" fill="#111018" stroke="#f8f5ea" stroke-width="3" />
      <circle cx="${x + 24}" cy="${y + 23}" r="6" fill="#d4ff27" />
      <text x="${x + 42}" y="${y + 29}" font-family="${FONT_MONO}" font-weight="700" font-size="18.5" letter-spacing="0.6" fill="#f8f5ea">@BUILTBYISMA</text>
    </g>`;
}

function bottomStrip(leftBadge, rightText) {
  const badgeW = Math.min(720, Math.max(240, Math.round(leftBadge.length * 10.6 + 44)));
  return `
    <rect x="0" y="558" width="${WIDTH}" height="72" fill="#111018" />
    <rect x="0" y="558" width="${WIDTH}" height="5" fill="#d4ff27" />
    <rect x="52" y="576" width="${badgeW}" height="36" fill="#d4ff27" />
    <text x="${52 + badgeW / 2}" y="600" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="16" letter-spacing="0.6" fill="#111018">${escapeXml(leftBadge)}</text>
    <text x="${WIDTH - 52}" y="600" text-anchor="end" font-family="${FONT_MONO}" font-weight="700" font-size="16.5" letter-spacing="0.8" fill="#f8f5ea">${escapeXml(rightText)}</text>`;
}

function renderHomeSvg(locale) {
  const isEs = locale === "es";
  const heroPrefix = isEs ? "HOLA, SOY" : "HI, I'M";
  const subtitle = isEs
    ? "Productos Web · Sistemas Distribuidos · Open Source"
    : "Web Products · Distributed Systems · Open Source";
  const statusLoc = isEs ? "ALICANTE, ESPAÑA (CET)" : "ALICANTE, SPAIN (CET)";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  ${sharedDefs()}
  <g clip-path="url(#canvas-clip)">
    <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" fill="#111018" />
    <polygon points="0,0 ${WIDTH},0 ${WIDTH},215 0,435" fill="#793dff" />
    <rect x="0" y="0" width="${WIDTH}" height="558" fill="url(#dots-dark)" clip-path="url(#violet-clip)" />
    <rect x="0" y="0" width="${WIDTH}" height="558" fill="url(#dots-light)" clip-path="url(#ink-clip)" />
    <line x1="0" y1="435" x2="${WIDTH}" y2="215" stroke="#111018" stroke-width="5" />

    <!-- Motorsport checkered corner -->
    <g transform="rotate(-8 1120 55)" opacity="0.85">
      <rect x="985" y="-36" width="260" height="154" fill="url(#checkered-cream)" />
    </g>

    ${brandPill(52, 36)}

    <!-- Neo-brutalist color bars -->
    <g>
      <rect x="298" y="54" width="52" height="12" fill="#d4ff27" stroke="#111018" stroke-width="2.5" />
      <rect x="360" y="54" width="22" height="12" fill="#ffdc44" stroke="#111018" stroke-width="2.5" />
      <rect x="392" y="54" width="12" height="12" fill="#ff5836" stroke="#111018" stroke-width="2.5" />
    </g>

    <!-- Tilted Cream Hero Card -->
    <g transform="rotate(-1.2 400 318)">
      <rect x="64" y="136" width="688" height="378" fill="#09080d" />
      <rect x="52" y="124" width="688" height="378" fill="#f8f5ea" stroke="#111018" stroke-width="4.5" />

      <g transform="rotate(-0.8 240 170)">
        <rect x="88" y="152" width="352" height="36" fill="#111018" />
        <text x="104" y="176" font-family="${FONT_MONO}" font-weight="700" font-size="16.5" letter-spacing="0.9" fill="#d4ff27">SOFTWARE ENGINEER · BUILDER</text>
      </g>

      <text x="88" y="252" font-family="${FONT_DISPLAY}" font-weight="900" font-size="44" letter-spacing="-1.5" fill="#111018">${escapeXml(heroPrefix)}</text>
      <text x="82" y="382" font-family="${FONT_DISPLAY}" font-weight="900" font-size="152" letter-spacing="-6" fill="#111018">ISMA.</text>

      <!-- Acid-lime 8-point burst star -->
      <g transform="translate(612, 286) scale(0.95)">
        <path d="M50 6l12 24 26-5-14 23 14 23-26-5-12 24-12-24-26 5 14-23-14-23 26 5Z" fill="#d4ff27" stroke="#111018" stroke-width="4.5" stroke-linejoin="miter" />
      </g>

      <!-- Acid-lime squiggle -->
      <path d="M88 416 Q 190 394, 292 414 T 502 404" fill="none" stroke="#d4ff27" stroke-width="12" stroke-linecap="round" />

      <text x="88" y="468" font-family="${FONT_SANS}" font-weight="700" font-size="21" fill="#3c3a47">${escapeXml(subtitle)}</text>
    </g>

    <!-- Right Column -->
    <g>
      <!-- Status Card -->
      <rect x="794" y="140" width="362" height="132" fill="#09080d" />
      <rect x="786" y="132" width="362" height="132" fill="#181624" stroke="#d4ff27" stroke-width="4" />
      <circle cx="816" cy="168" r="6.5" fill="#d4ff27" />
      <text x="836" y="174" font-family="${FONT_MONO}" font-weight="700" font-size="16.5" letter-spacing="0.6" fill="#d4ff27">OPEN TO OPPORTUNITIES</text>
      <text x="810" y="210" font-family="${FONT_MONO}" font-weight="700" font-size="15.5" letter-spacing="0.5" fill="#f8f5ea">REMOTE · RELOCATION</text>
      <text x="810" y="240" font-family="${FONT_MONO}" font-weight="700" font-size="14" letter-spacing="0.5" fill="#b8b3c7">${escapeXml(statusLoc)}</text>

      <!-- Domain CTA -->
      <rect x="794" y="298" width="362" height="62" fill="#09080d" />
      <rect x="786" y="290" width="362" height="62" fill="#d4ff27" stroke="#111018" stroke-width="4" />
      <text x="967" y="328" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="20" letter-spacing="0.6" fill="#111018">BUILTBYISMA.DEV ↗</text>

      <!-- Flagship CTA -->
      <rect x="794" y="380" width="362" height="60" fill="#09080d" />
      <rect x="786" y="372" width="362" height="60" fill="#ff5836" stroke="#111018" stroke-width="4" />
      <text x="967" y="409" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="19" letter-spacing="0.6" fill="#f8f5ea">FLAGSHIP // RACESHELF ↗</text>

      <!-- Stack Mini Pills -->
      <rect x="792" y="460" width="174" height="44" fill="#09080d" />
      <rect x="786" y="454" width="174" height="44" fill="#ffdc44" stroke="#111018" stroke-width="3.5" />
      <text x="873" y="482" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="14.5" letter-spacing="0.6" fill="#111018">FULL-STACK</text>

      <rect x="980" y="460" width="174" height="44" fill="#09080d" />
      <rect x="974" y="454" width="174" height="44" fill="#f8f5ea" stroke="#111018" stroke-width="3.5" />
      <text x="1061" y="482" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="14.5" letter-spacing="0.6" fill="#111018">LINUX / OSS</text>
    </g>

    ${bottomStrip("FULL-STACK  /  LINUX & OSS  /  DISTRIBUTED SYSTEMS", `@BUILTBYISMA / ${YEAR}`)}
  </g>
</svg>`;
}

function renderSectionSvg({
  accentKey,
  kicker,
  title,
  subtitle,
  routeLabel,
  pills,
  locale,
}) {
  const accent = ACCENTS[accentKey];
  const lines = wrapText(subtitle, 66, 2);
  const routeW = Math.max(220, Math.round(routeLabel.length * 10.8 + 42));
  const kickerW = Math.max(190, Math.round(kicker.length * 10.6 + 36));
  const pillColors = [
    { bg: "#d4ff27", fg: "#111018" },
    { bg: "#793dff", fg: "#f8f5ea" },
    { bg: "#ffdc44", fg: "#111018" },
    { bg: "#ff5836", fg: "#f8f5ea" },
  ];

  let pillX = 96;
  const pillsMarkup = pills
    .map((label, idx) => {
      const upper = label.toUpperCase();
      const w = Math.round(upper.length * 10.2 + 34);
      const color = pillColors[idx % pillColors.length];
      const svg = `
        <rect x="${pillX + 4}" y="440" width="${w}" height="40" fill="#111018" />
        <rect x="${pillX}" y="436" width="${w}" height="40" fill="${color.bg}" stroke="#111018" stroke-width="3" />
        <text x="${pillX + w / 2}" y="462" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="15" letter-spacing="0.5" fill="${color.fg}">${escapeXml(upper)}</text>`;
      pillX += w + 18;
      return svg;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  ${sharedDefs()}
  <g clip-path="url(#canvas-clip)">
    <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" fill="${accent.bg}" />
    <rect x="0" y="0" width="${WIDTH}" height="558" fill="url(#${accent.pattern})" />

    <!-- Subtle checkered accent top-right -->
    <g transform="rotate(-7 1125 60)" opacity="0.22">
      <rect x="1000" y="-30" width="250" height="145" fill="url(#checkered-ink)" />
    </g>

    ${brandPill(52, 36)}

    <!-- Top-right route badge -->
    <g>
      <rect x="${WIDTH - 52 - routeW + 5}" y="41" width="${routeW}" height="44" fill="#111018" />
      <rect x="${WIDTH - 52 - routeW}" y="36" width="${routeW}" height="44" fill="#f8f5ea" stroke="#111018" stroke-width="3.5" />
      <text x="${WIDTH - 52 - routeW / 2}" y="64" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="16" letter-spacing="0.5" fill="#111018">${escapeXml(routeLabel)}</text>
    </g>

    <!-- Main Cream Poster Card -->
    <rect x="64" y="126" width="1096" height="402" fill="#111018" />
    <rect x="52" y="114" width="1096" height="402" fill="#f8f5ea" stroke="#111018" stroke-width="4.5" />

    <!-- Kicker -->
    <rect x="96" y="150" width="${kickerW}" height="38" fill="#111018" />
    <text x="${96 + kickerW / 2}" y="175" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="16.5" letter-spacing="0.8" fill="${accent.badgeText}">${escapeXml(kicker)}</text>

    <!-- Display Title -->
    <text x="94" y="286" font-family="${FONT_DISPLAY}" font-weight="900" font-size="98" letter-spacing="-4" fill="#111018">${escapeXml(title)}</text>

    <!-- Accent divider bar -->
    <rect x="96" y="308" width="160" height="8" fill="${accent.bg}" stroke="#111018" stroke-width="2.5" />

    <!-- Subtitle -->
    ${lines
      .map(
        (line, i) =>
          `<text x="96" y="${360 + i * 36}" font-family="${FONT_SANS}" font-weight="700" font-size="25" fill="#3c3a47">${escapeXml(line)}</text>`,
      )
      .join("\n    ")}

    <!-- Highlight Pills -->
    ${pillsMarkup}

    ${bottomStrip(
      locale === "es"
        ? "ISMA · INGENIERÍA DE SOFTWARE"
        : "ISMA · FULL-STACK SOFTWARE ENGINEER",
      `BUILTBYISMA.DEV · ${locale.toUpperCase()}`,
    )}
  </g>
</svg>`;
}

function renderProjectSvg(project, slug) {
  const accentKey = project.accent && ACCENTS[project.accent] ? project.accent : "cream";
  const accent = ACCENTS[accentKey];
  const badge = (project.badge || project.category || "PROJECT").toUpperCase();
  const badgeW = Math.min(440, Math.max(200, Math.round(badge.length * 10.6 + 40)));

  const displayTitle = `${project.title}.`;
  let titleSize = 88;
  if (displayTitle.length > 18) titleSize = 62;
  else if (displayTitle.length > 13) titleSize = 74;

  const summarySource = project.tagline || project.description || "";
  const lines = wrapText(summarySource, 68, 2);

  const statusText = String(project.status || "").toUpperCase();
  const statusW = Math.max(150, Math.round(statusText.length * 10.2 + 34));

  const awardText = project.award ? String(project.award).toUpperCase() : "";
  const awardW = awardText ? Math.round(awardText.length * 9.8 + 34) : 0;

  // Layout up to 5 tags neatly inside card width (x=96 to x=1100)
  const tags = Array.isArray(project.tags) ? project.tags.slice(0, 5) : [];
  let tagX = 96;
  const tagsMarkup = tags
    .map((tag) => {
      const upper = String(tag).toUpperCase();
      const w = Math.round(upper.length * 10.2 + 32);
      if (tagX + w > 1104) return "";
      const svg = `
        <rect x="${tagX}" y="438" width="${w}" height="38" fill="#111018" />
        <text x="${tagX + w / 2}" y="463" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="15" letter-spacing="0.5" fill="#f8f5ea">${escapeXml(upper)}</text>`;
      tagX += w + 14;
      return svg;
    })
    .join("");

  const year = project.date ? new Date(project.date).getFullYear() : YEAR;
  const footerLeft = `${String(project.role || "ENGINEERING").toUpperCase()}  ·  ${year}`;

  const isRaceShelf = slug === "raceshelf";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
  ${sharedDefs()}
  <g clip-path="url(#canvas-clip)">
    <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" fill="${accent.bg}" />
    <rect x="0" y="0" width="${WIDTH}" height="558" fill="url(#${accent.pattern})" />

    ${
      isRaceShelf
        ? `<g transform="rotate(-7 1110 60)" opacity="0.88">
      <rect x="975" y="-34" width="265" height="155" fill="url(#checkered-ink)" />
    </g>`
        : `<g transform="rotate(-7 1125 60)" opacity="0.18">
      <rect x="1000" y="-30" width="250" height="145" fill="url(#checkered-ink)" />
    </g>`
    }

    ${brandPill(52, 36)}

    <!-- Top-right Category / Badge Pill -->
    <g>
      <rect x="${WIDTH - 52 - badgeW + 5}" y="41" width="${badgeW}" height="44" fill="#09080d" />
      <rect x="${WIDTH - 52 - badgeW}" y="36" width="${badgeW}" height="44" fill="#111018" stroke="#f8f5ea" stroke-width="3" />
      <text x="${WIDTH - 52 - badgeW / 2}" y="64" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="16" letter-spacing="0.7" fill="${accent.badgeText}">${escapeXml(badge)}</text>
    </g>

    <!-- Main Cream Neo-Brutalist Card -->
    <rect x="64" y="126" width="1096" height="402" fill="#111018" />
    <rect x="52" y="114" width="1096" height="402" fill="#f8f5ea" stroke="#111018" stroke-width="4.5" />

    <!-- Status + Optional Award Row -->
    <rect x="96" y="148" width="${statusW}" height="36" fill="#111018" />
    <text x="${96 + statusW / 2}" y="172" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="15" letter-spacing="0.6" fill="#d4ff27">${escapeXml(statusText)}</text>

    ${
      awardText
        ? `<rect x="${96 + statusW + 20}" y="152" width="${awardW}" height="36" fill="#111018" />
    <rect x="${96 + statusW + 16}" y="148" width="${awardW}" height="36" fill="#ffdc44" stroke="#111018" stroke-width="3" />
    <text x="${96 + statusW + 16 + awardW / 2}" y="172" text-anchor="middle" font-family="${FONT_MONO}" font-weight="700" font-size="14.5" letter-spacing="0.5" fill="#111018">${escapeXml(awardText)}</text>`
        : ""
    }

    <!-- Project Title -->
    <text x="94" y="${278}" font-family="${FONT_DISPLAY}" font-weight="900" font-size="${titleSize}" letter-spacing="-3.2" fill="#111018">${escapeXml(displayTitle)}</text>

    <!-- Accent Divider -->
    <rect x="96" y="302" width="170" height="8" fill="${accent.bg}" stroke="#111018" stroke-width="2.5" />

    <!-- Tagline / Description -->
    ${lines
      .map(
        (line, i) =>
          `<text x="96" y="${354 + i * 36}" font-family="${FONT_SANS}" font-weight="700" font-size="25" fill="#3c3a47">${escapeXml(line)}</text>`,
      )
      .join("\n    ")}

    <!-- Tech Stack Tags -->
    ${tagsMarkup}

    ${bottomStrip(footerLeft, "BUILTBYISMA.DEV")}
  </g>
</svg>`;
}

function svgToPng(svg, outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  execFileSync("rsvg-convert", ["-w", String(WIDTH), "-h", String(HEIGHT), "-o", outPath], {
    input: svg,
    stdio: ["pipe", "inherit", "inherit"],
  });
}

function main() {
  let count = 0;

  // 1. Home pages
  for (const locale of ["es", "en"]) {
    const outPath = path.join(OUTPUT_DIR, `home-${locale}.png`);
    svgToPng(renderHomeSvg(locale), outPath);
    count++;
  }

  // 2. Main section pages
  const sections = [
    {
      file: "projects-es.png",
      locale: "es",
      accentKey: "violet",
      kicker: "PORTFOLIO // 01",
      title: "Proyectos.",
      subtitle:
        "Productos en producción, sistemas distribuidos y herramientas open-source.",
      routeLabel: "BUILTBYISMA.DEV/PROYECTOS",
      pills: ["RaceShelf", "Use This Sheet", "Open Source", "Full-Stack"],
    },
    {
      file: "projects-en.png",
      locale: "en",
      accentKey: "violet",
      kicker: "PORTFOLIO // 01",
      title: "Projects.",
      subtitle:
        "Live web products, distributed systems engineering, and open-source tools.",
      routeLabel: "BUILTBYISMA.DEV/EN/PROJECTS",
      pills: ["RaceShelf", "Use This Sheet", "Open Source", "Full-Stack"],
    },
    {
      file: "about-es.png",
      locale: "es",
      accentKey: "lime",
      kicker: "PERFIL // 02",
      title: "Sobre mí.",
      subtitle:
        "Ingeniería Informática (UA), desarrollo full-stack, Linux, FOSS y productos propios.",
      routeLabel: "BUILTBYISMA.DEV/SOBRE-MI",
      pills: ["Full-Stack", "Vue & TypeScript", "Spring Boot", "Linux / FOSS"],
    },
    {
      file: "about-en.png",
      locale: "en",
      accentKey: "lime",
      kicker: "PROFILE // 02",
      title: "About.",
      subtitle:
        "Computer Engineering (UA), full-stack development, Linux, FOSS, and live products.",
      routeLabel: "BUILTBYISMA.DEV/EN/ABOUT",
      pills: ["Full-Stack", "Vue & TypeScript", "Spring Boot", "Linux / FOSS"],
    },
    {
      file: "contact-es.png",
      locale: "es",
      accentKey: "vermilion",
      kicker: "CONTACTO // 03",
      title: "Hablemos.",
      subtitle:
        "Abierto a oportunidades internacionales (remoto o reubicación), prácticas y open-source.",
      routeLabel: "BUILTBYISMA.DEV/CONTACTO",
      pills: ["hi@builtbyisma.dev", "Remoto · CET", "Open Source"],
    },
    {
      file: "contact-en.png",
      locale: "en",
      accentKey: "vermilion",
      kicker: "CONTACT // 03",
      title: "Let's talk.",
      subtitle:
        "Open to international roles (remote or relocation), internships, and open-source.",
      routeLabel: "BUILTBYISMA.DEV/EN/CONTACT",
      pills: ["hi@builtbyisma.dev", "Remote · CET", "Open Source"],
    },
  ];

  for (const section of sections) {
    const outPath = path.join(OUTPUT_DIR, section.file);
    svgToPng(renderSectionSvg(section), outPath);
    count++;
  }

  // 3. Project pages (ES & EN)
  for (const locale of ["es", "en"]) {
    const dir = path.join(CONTENT_DIR, locale);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
    for (const file of files) {
      const slug = file.replace(/\.(mdx|md)$/, "");
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const data = parseFrontmatter(raw);
      const outPath = path.join(OUTPUT_DIR, "projects", locale, `${slug}.png`);
      svgToPng(renderProjectSvg(data, slug), outPath);
      count++;
    }
  }

  console.log(`Generated ${count} OG images in ${path.relative(ROOT, OUTPUT_DIR)}/`);
}

main();

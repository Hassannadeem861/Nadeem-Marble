// Draws the construction guide illustrations (original Nadeem Marbles artwork,
// not photos of real work) as SVG and saves them as 1600 x 900 WebP in
// public/images/illustrations/. Labels are only numbers, so one image serves
// both languages; the numbers are explained in each guide's caption.
// Run: node scripts/generate-construction-illustrations.mjs
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const OUT = "public/images/illustrations";
const W = 1600;
const H = 900;
const C = {
  ivory: "#f7f5f0",
  sky: "#e8edf1",
  charcoal: "#1c252d",
  gold: "#c5a052",
  goldDeep: "#7d5f1f",
  plaster: "#e6ddcd",
  plasterDark: "#cfc3ad",
  mortar: "#d8cdbb",
  ground: "#a9a08f",
  grass: "#93a57d",
  iron: "#2b2f33",
};

const defs = `
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe7ee"/><stop offset="1" stop-color="${C.ivory}"/></linearGradient>
  <pattern id="brick" width="60" height="30" patternUnits="userSpaceOnUse">
    <rect width="60" height="30" fill="${C.mortar}"/>
    <rect x="1" y="1" width="58" height="13" fill="#b5643c"/>
    <rect x="-29" y="16" width="58" height="13" fill="#a95a33"/>
    <rect x="31" y="16" width="58" height="13" fill="#bb6c43"/>
  </pattern>
  <pattern id="brickBig" width="96" height="48" patternUnits="userSpaceOnUse">
    <rect width="96" height="48" fill="${C.mortar}"/>
    <rect x="2" y="2" width="92" height="20" fill="#b5643c"/>
    <rect x="-46" y="26" width="92" height="20" fill="#a95a33"/>
    <rect x="50" y="26" width="92" height="20" fill="#bb6c43"/>
  </pattern>
  <pattern id="stone" width="160" height="96" patternUnits="userSpaceOnUse">
    <rect width="160" height="96" fill="#8f877b"/>
    <rect x="2" y="2" width="70" height="28" fill="#b3a998"/><rect x="74" y="2" width="84" height="22" fill="#a39886"/>
    <rect x="2" y="32" width="46" height="30" fill="#9d927f"/><rect x="50" y="26" width="62" height="36" fill="#c1b7a6"/>
    <rect x="114" y="26" width="44" height="36" fill="#aea391"/><rect x="2" y="64" width="88" height="30" fill="#bcb2a0"/>
    <rect x="92" y="64" width="66" height="30" fill="#a69b88"/>
  </pattern>
  <pattern id="wood" width="40" height="200" patternUnits="userSpaceOnUse">
    <rect width="40" height="200" fill="#8a5a36"/><rect x="2" width="17" height="200" fill="#9c6a42"/><rect x="21" width="17" height="200" fill="#7f5130"/>
  </pattern>
  <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width="14" height="14" fill="#b9b2a5"/><rect width="3" height="14" fill="#a39b8c"/>
  </pattern>
  <radialGradient id="glow"><stop offset="0" stop-color="#ffe7a8" stop-opacity="0.9"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient>
</defs>`;

const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${body}</svg>`;

const marker = (x, y, n) =>
  `<g><circle cx="${x}" cy="${y}" r="27" fill="${C.gold}" stroke="#fff" stroke-width="5"/><text x="${x}" y="${y + 10}" text-anchor="middle" font-family="Arial, sans-serif" font-size="29" font-weight="700" fill="${C.charcoal}">${n}</text></g>`;

const groundAt = (y) =>
  `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="${C.ground}"/><rect x="0" y="${y}" width="${W}" height="10" fill="${C.grass}"/>`;

const pillar = (x, top, bottom, fill = C.plasterDark, lamp = false) =>
  `<rect x="${x}" y="${top}" width="70" height="${bottom - top}" fill="${fill}"/>` +
  `<rect x="${x - 10}" y="${top - 22}" width="90" height="24" fill="${C.charcoal}"/>` +
  (lamp
    ? `<circle cx="${x + 35}" cy="${top - 46}" r="60" fill="url(#glow)"/><rect x="${x + 22}" y="${top - 62}" width="26" height="40" rx="4" fill="${C.gold}"/>`
    : "");

// 1. Four boundary wall styles (cover).
function boundaryStyles() {
  const g = 760;
  const top = 380;
  let b = `<rect width="${W}" height="${H}" fill="url(#sky)"/>${groundAt(g)}`;
  // a) plaster with grooves and coping
  b += `<rect x="70" y="${top}" width="300" height="${g - top}" fill="${C.plaster}"/>`;
  for (let y = top + 70; y < g; y += 70) b += `<rect x="70" y="${y}" width="300" height="4" fill="${C.plasterDark}"/>`;
  b += `<rect x="60" y="${top - 18}" width="320" height="20" fill="${C.charcoal}"/>`;
  // b) exposed brick
  b += `<rect x="440" y="${top}" width="300" height="${g - top}" fill="url(#brick)"/><rect x="430" y="${top - 18}" width="320" height="20" fill="#7b3e22"/>`;
  // c) low wall + iron grill
  const low = 600;
  b += `<rect x="810" y="${low}" width="300" height="${g - low}" fill="${C.plaster}"/><rect x="800" y="${low - 14}" width="320" height="16" fill="${C.charcoal}"/>`;
  b += `<rect x="810" y="${top}" width="300" height="8" fill="${C.iron}"/>`;
  for (let x = 822; x < 1110; x += 24) b += `<rect x="${x}" y="${top}" width="7" height="${low - 14 - top}" fill="${C.iron}"/>`;
  // d) stone cladding with lights
  b += `<rect x="1180" y="${top}" width="300" height="${g - top}" fill="url(#stone)"/><rect x="1170" y="${top - 18}" width="320" height="20" fill="${C.charcoal}"/>`;
  for (const x of [1250, 1410]) b += `<circle cx="${x}" cy="${top + 90}" r="55" fill="url(#glow)"/><rect x="${x - 12}" y="${top + 76}" width="24" height="30" rx="3" fill="${C.gold}"/>`;
  // pillars between and at the ends
  for (const x of [0, 370, 740, 1110, 1480]) b += pillar(x, top - 30, g, C.plasterDark, true);
  [220, 590, 960, 1330].forEach((x, i) => (b += marker(x, 820, i + 1)));
  return svg(b);
}

// 2. Parts of a boundary wall bay.
function boundaryParts() {
  const g = 760;
  const top = 360;
  let b = `<rect width="${W}" height="${H}" fill="url(#sky)"/>${groundAt(g)}`;
  b += `<rect x="190" y="${top}" width="520" height="${g - top}" fill="${C.plaster}"/>`;
  b += `<rect x="190" y="${g - 70}" width="520" height="70" fill="#b9ae99"/>`; // plinth band
  b += `<rect x="170" y="${top - 22}" width="560" height="24" fill="${C.charcoal}"/>`; // coping
  b += pillar(120, top - 40, g, C.plasterDark, true) + pillar(710, top - 40, g, C.plasterDark, true);
  // gate opening with gate leaves
  b += `<rect x="780" y="${top + 10}" width="420" height="${g - top - 10}" fill="${C.ivory}" opacity="0.5"/>`;
  b += `<rect x="790" y="${top + 40}" width="200" height="${g - top - 50}" fill="none" stroke="${C.iron}" stroke-width="10"/><rect x="990" y="${top + 40}" width="200" height="${g - top - 50}" fill="none" stroke="${C.iron}" stroke-width="10"/>`;
  for (let x = 815; x < 1190; x += 28) if (x < 985 || x > 995) b += `<rect x="${x}" y="${top + 40}" width="6" height="${g - top - 50}" fill="${C.iron}"/>`;
  b += pillar(1200, top - 40, g, C.plasterDark, true);
  b += `<rect x="1270" y="${top}" width="300" height="${g - top}" fill="${C.plaster}"/><rect x="1270" y="${g - 70}" width="300" height="70" fill="#b9ae99"/><rect x="1270" y="${top - 22}" width="330" height="24" fill="${C.charcoal}"/>`;
  b += marker(155, 540, 1) + marker(450, 540, 2) + marker(450, top - 70, 3) + marker(450, g - 35, 4) + marker(995, 300, 5);
  return svg(b);
}

// 3. Plaster layers: wall section (left) and level guides on a wall (right).
function plasterLayers() {
  let b = `<rect width="${W}" height="${H}" fill="${C.ivory}"/>`;
  // section
  b += `<rect x="120" y="90" width="300" height="720" fill="url(#brickBig)"/>`;
  b += `<rect x="420" y="90" width="90" height="720" fill="url(#hatch)"/>`;
  b += `<rect x="510" y="90" width="50" height="720" fill="${C.plaster}"/>`;
  b += `<rect x="560" y="90" width="12" height="720" fill="${C.gold}"/>`;
  b += `<line x1="120" y1="90" x2="572" y2="90" stroke="${C.charcoal}" stroke-width="3"/><line x1="120" y1="810" x2="572" y2="810" stroke="${C.charcoal}" stroke-width="3"/>`;
  b += marker(270, 450, 1) + marker(465, 450, 2) + marker(535, 300, 3) + marker(566, 600, 4);
  // elevation with level guides and straight edge
  b += `<rect x="720" y="90" width="780" height="720" fill="${C.plasterDark}"/>`;
  b += `<rect x="720" y="90" width="400" height="720" fill="${C.plaster}"/>`;
  for (const x of [790, 1010, 1230, 1430]) for (const y of [170, 450, 730]) b += `<rect x="${x - 18}" y="${y - 18}" width="36" height="36" fill="#9a9080"/>`;
  b += `<rect x="1000" y="140" width="22" height="640" rx="4" fill="${C.goldDeep}" transform="rotate(4 1011 460)"/>`;
  b += marker(1230, 320, 5) + marker(1011, 830, 6);
  return svg(b);
}

// 4. Four crack patterns, with a traffic-light dot under each.
function crackTypes() {
  let b = `<rect width="${W}" height="${H}" fill="${C.ivory}"/>`;
  const panels = [70, 450, 830, 1210];
  for (const x of panels) b += `<rect x="${x}" y="90" width="320" height="620" fill="${C.plaster}" stroke="${C.plasterDark}" stroke-width="4"/>`;
  const crack = (d, w = 3) => `<path d="${d}" fill="none" stroke="${C.charcoal}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  // a) map / craze cracks
  b += crack("M110 220 l40 25 l35 -15 l30 30 l45 -10 l40 25 M150 245 l-5 45 l40 20 l30 -25 M185 230 l10 -40 M260 270 l20 50 l-30 30 M140 400 l45 20 l40 -20 l50 25 l40 -10 M185 420 l-10 50 l35 30 l40 -15 M225 400 l5 -40 M300 405 l15 60 M150 560 l50 15 l45 -25 l55 30 M200 575 l0 50 l45 20", 2);
  // b) straight line where wall meets a column or beam
  b += `<rect x="450" y="90" width="80" height="620" fill="${C.plasterDark}" opacity="0.5"/>`;
  b += crack("M531 110 l-3 120 l4 130 l-3 140 l3 190", 2.5);
  // c) diagonal crack from a window corner
  b += `<rect x="900" y="200" width="180" height="150" fill="#9fb3c3" stroke="${C.charcoal}" stroke-width="8"/>`;
  b += crack("M1080 350 l18 30 l6 40 l20 35 l10 45 l10 40", 4);
  b += crack("M900 200 l-22 -28 l-8 -40", 3);
  // d) wide stepped crack through brick joints, one side dropped
  b += `<rect x="1210" y="90" width="320" height="620" fill="url(#brickBig)"/>`;
  b += crack("M1250 690 l0 -24 l44 0 l0 -24 l44 0 l0 -24 l44 0 l0 -24 l44 0 l0 -24 l44 0 l0 -24 l44 0", 11);
  const dot = (x, color) => `<circle cx="${x}" cy="760" r="20" fill="${color}"/>`;
  b += dot(230, "#5d9c59") + dot(610, "#5d9c59") + dot(990, "#d9a32b") + dot(1370, "#c0392b");
  [230, 610, 990, 1370].forEach((x, i) => (b += marker(x, 830, i + 1)));
  return svg(b);
}

// 5. Front elevation of a two-storey Karachi house with finish zones.
function frontElevation() {
  const g = 800;
  let b = `<rect width="${W}" height="${H}" fill="url(#sky)"/>${groundAt(g)}`;
  // house body
  b += `<rect x="330" y="120" width="940" height="${g - 120}" fill="${C.plaster}"/>`;
  for (let y = 170; y < 450; y += 56) b += `<rect x="900" y="${y}" width="370" height="4" fill="${C.plasterDark}"/>`; // grooves upper floor
  b += `<rect x="330" y="450" width="940" height="26" fill="${C.charcoal}"/>`; // floor band / chajja
  // parapet with glass railing
  b += `<rect x="330" y="70" width="940" height="50" fill="#bcd3de" opacity="0.6" stroke="${C.charcoal}" stroke-width="5"/>`;
  // stone clad box (ground + first floor on the left)
  b += `<rect x="330" y="120" width="250" height="${g - 120}" fill="url(#stone)"/>`;
  // wood-look vertical band
  b += `<rect x="740" y="120" width="120" height="330" fill="url(#wood)"/>`;
  // windows
  b += `<rect x="620" y="190" width="100" height="200" fill="#9fb3c3" stroke="${C.charcoal}" stroke-width="7"/><rect x="930" y="200" width="300" height="180" fill="#9fb3c3" stroke="${C.charcoal}" stroke-width="7"/>`;
  b += `<rect x="640" y="540" width="200" height="150" fill="#9fb3c3" stroke="${C.charcoal}" stroke-width="7"/>`;
  // porch opening
  b += `<rect x="900" y="520" width="370" height="${g - 520}" fill="#6f665a"/>`;
  // boundary wall and gate in front
  b += `<rect x="100" y="640" width="1400" height="${g - 640}" fill="${C.plaster}"/><rect x="90" y="626" width="1420" height="16" fill="${C.charcoal}"/>`;
  b += `<rect x="930" y="600" width="320" height="${g - 600}" fill="none" stroke="${C.iron}" stroke-width="9"/>`;
  for (let x = 950; x < 1250; x += 26) b += `<rect x="${x}" y="600" width="6" height="${g - 600}" fill="${C.iron}"/>`;
  b += pillar(860, 600, g, "url(#stone)", true) + pillar(1250, 600, g, "url(#stone)", true);
  b += marker(455, 300, 1) + marker(800, 290, 2) + marker(1085, 150, 3) + marker(800, 95, 4) + marker(895, 715, 5);
  return svg(b);
}

mkdirSync(OUT, { recursive: true });
const jobs = {
  "boundary-wall-styles": boundaryStyles(),
  "boundary-wall-parts": boundaryParts(),
  "plaster-layers": plasterLayers(),
  "plaster-crack-types": crackTypes(),
  "front-elevation-finishes": frontElevation(),
};
for (const [name, markup] of Object.entries(jobs)) {
  await sharp(Buffer.from(markup)).webp({ quality: 82 }).toFile(`${OUT}/${name}.webp`);
  console.log(`${OUT}/${name}.webp`);
}

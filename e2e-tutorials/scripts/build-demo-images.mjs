// Crta demo slike za tutorijale (artikli, usluge, paket, blog, kategorija, ekspert, saradnik, naslovna)
// u bojama iz brand.json i snima ih u e2e-tutorials/fixtures/images/*.jpg.
// Slike su ilustracije (SVG) - bez fotografija i bez tuđih autorskih prava.
// Pokretanje: node e2e-tutorials/scripts/build-demo-images.mjs
// Ako Playwright nema svoj Chromium: PLAYWRIGHT_CHROMIUM_PATH=/usr/bin/google-chrome node ...
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const brand = JSON.parse(fs.readFileSync(path.join(root, "brand.json"), "utf8"));
const OUT = path.join(root, "fixtures", "images");
const c = brand.cover;
const P = {
  cream: c.bgFrom, sand: c.bgTo, rose: c.accent, mocha: c.kickerText, blush: c.kickerBg, line: c.kickerBorder,
  ink: c.text, white: "#fffdfb", gold: "#c9a05a", plum: "#5d3236", mauve: "#9c5960", petal: "#e8b9ae",
  black: "#2a2022", graphite: "#4a3f42", denim: "#51618a", denimDark: "#3d4a6b", wood: "#c9a58f",
};

const fontFile = path.resolve(root, "../src/public/fonts/web/jost-latin-wght-normal.woff2");
const fontCss = fs.existsSync(fontFile)
  ? `@font-face{font-family:"Brand";font-weight:100 900;src:url(data:font/woff2;base64,${fs.readFileSync(fontFile).toString("base64")})}`
  : "";

// ---------- sitni delovi ----------
const rect = (x, y, w, h, r, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const circle = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const pathD = (d, fill = "none", extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const stroke = (color, width) => `stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;
const shadow = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.1}" fill="${P.ink}" opacity="0.14" filter="url(#soft)"/>`;
const spark = (x, y, s, fill = P.gold) =>
  `<path transform="translate(${x} ${y}) scale(${s / 10}) translate(-10 -10)" d="M10 1C10 6 15 8 19 8C15 8 10 10 10 19C10 10 5 8 1 8C5 8 10 6 10 1Z" fill="${fill}"/>`;
const g = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;

// ---------- odeća (centar u 0,0; visina oko 600) ----------
// helanke: pojas, noge sa razmakom, bočna traka u boji
const leggings = (body = P.black, band = P.graphite, stripe = P.rose) =>
  pathD("M-120 -290L120 -290L134 -50L92 300L14 300L0 -10L-14 300L-92 300L-134 -50Z", body, stroke(band, 6)) +
  rect(-122, -300, 244, 56, 18, band) +
  pathD("M-112 -236L-128 -50L-88 296M112 -236L128 -50L88 296", "none", stroke(stripe, 9)) +
  pathD("M0 -244V-10", "none", stroke(band, 4) + ' opacity="0.7"') +
  `<ellipse cx="-62" cy="-130" rx="20" ry="90" fill="${P.white}" opacity="0.08" transform="rotate(8 -62 -130)"/>`;

// farmerice: šire nogavice, džepovi, šavovi i dugme
const jeans = (body = P.denim, dark = P.denimDark) =>
  pathD("M-130 -290L130 -290L150 -40L118 310L16 310L0 -20L-16 310L-118 310L-150 -40Z", body, stroke(dark, 6)) +
  rect(-132 , -300, 264, 50, 12, dark) +
  [-100, -40, 40, 100].map((x) => rect(x - 8, -312, 16, 44, 6, body, `stroke="${dark}" stroke-width="4"`)).join("") +
  circle(0, -276, 13, P.gold, `stroke="${P.wood}" stroke-width="3"`) +
  pathD("M-124 -244C-90 -180 -62 -150 -30 -150M124 -244C90 -180 62 -150 30 -150", "none", stroke(P.gold, 4) + ' stroke-dasharray="10 9"') +
  pathD("M0 -244V-20", "none", stroke(dark, 5)) +
  pathD("M-132 -50L-110 300M132 -50L110 300", "none", stroke(dark, 3) + ' opacity="0.5"');

// majica kratkih rukava
const tee = (body = P.petal, trim = P.mauve) =>
  pathD("M-105 -190L-45 -222Q0 -180 45 -222L105 -190L180 -60L128 -22L104 -66L104 190L-104 190L-104 -66L-128 -22L-180 -60Z", body, stroke(trim, 5)) +
  pathD("M-45 -222Q0 -150 45 -222", "none", stroke(trim, 9)) +
  pathD("M-104 160H104", "none", stroke(trim, 3) + ' opacity="0.5"');

// sportski top (kratki) + helanke za komplet
const sportsTop = (body = P.mauve, trim = P.plum) =>
  pathD("M-100 -70Q-102 -138 -62 -150L-46 -92Q0 -58 46 -92L62 -150Q102 -138 100 -70L92 46L-92 46Z", body, stroke(trim, 5)) +
  pathD("M-92 46H92", "none", stroke(trim, 12)) +
  pathD("M-62 -150L-52 -210M62 -150L52 -210", "none", stroke(trim, 9));

// jakna sa rajsferšlusom i kapuljačom
const jacket = (body = P.plum, trim = P.mauve) =>
  pathD("M-100 -200Q-90 -260 0 -262Q90 -260 100 -200L190 40L146 60L112 -10L112 220L-112 220L-112 -10L-146 60L-190 40Z", body, stroke(trim, 5)) +
  pathD("M-58 -215Q0 -150 58 -215L40 -262Q0 -240 -40 -262Z", trim) +
  pathD("M0 -160V220", "none", stroke(P.gold, 6)) + circle(0, -150, 8, P.gold) +
  rect(-86, 100, 62, 8, 4, trim) + rect(24, 100, 62, 8, 4, trim);

// ofinger
const hanger = (color = P.gold) =>
  pathD("M0 -70C0 -96 28 -100 28 -122C28 -146 -16 -150 -22 -122", "none", stroke(color, 7)) +
  pathD("M0 -70L-150 0C-170 12 -160 34 -140 34H140C160 34 170 12 150 0L0 -70Z", "none", stroke(color, 7));

// krojački metar (traka) sa podeocima
const tape = (len = 520, h = 56, color = P.gold) => {
  let ticks = "";
  for (let i = 0; i <= len; i += 20) ticks += `<path d="M${i} 0V${i % 100 === 0 ? 24 : 12}" ${stroke(P.ink, 3)} opacity="0.6"/>`;
  return rect(0, 0, len, h, 8, color) + ticks;
};

// lutka za krojenje (torzo na stalku)
const mannequin = (fill = P.white, line = P.line) =>
  pathD("M-90 -170C-90 -214 -50 -226 -20 -222L-20 -250H20V-222C50 -226 90 -214 90 -170C90 -100 70 -40 58 40C50 100 62 160 58 200L-58 200C-62 160 -50 100 -58 40C-70 -40 -90 -100 -90 -170Z", fill, stroke(line, 6)) +
  rect(-8, 200, 16, 220, 6, P.wood) + rect(-90, 412, 180, 22, 11, P.wood);

// stalak sa ofingerima: [x, boja, tip]
const rack = (W = 760, items = []) => {
  const bar = rect(0, 0, W, 14, 7, P.mocha) + rect(0, 0, 14, 520, 7, P.mocha) + rect(W - 14, 0, 14, 520, 7, P.mocha) +
    rect(-40, 506, 94, 18, 9, P.mocha) + rect(W - 54, 506, 94, 18, 9, P.mocha);
  const garments = items.map(([x, kind, color, trim]) => {
    const s = 0.5;
    const inner = kind === "jeans" ? jeans(color, trim) : kind === "tee" ? tee(color, trim) : kind === "jacket" ? jacket(color, trim) : leggings(color, trim);
    return `<g transform="translate(${x} 22)">${g(0, 0, 0.34, hanger(P.gold), 0)}<g transform="translate(0 250) scale(${s})">${inner}</g></g>`;
  }).join("");
  return bar + garments;
};

// lice sa kosom i bluzom (ekspert)
const stylist = () =>
  pathD("M-300 780C-290 520 -170 440 0 440C170 440 290 520 300 780Z", P.plum) +
  pathD("M-70 440L0 540L70 440L50 420H-50Z", P.white) +
  rect(-34, 330, 68, 120, 30, "#dcae95") +
  `<ellipse cx="0" cy="250" rx="96" ry="118" fill="#e6bba3"/>` +
  pathD("M-104 240C-120 130 -40 80 24 92C96 106 120 170 104 250C90 210 70 170 20 160C-30 188 -80 190 -104 240Z", P.black) +
  circle(-10, 70, 46, P.black) +
  pathD("M-48 262q16 12 32 0M16 262q16 12 32 0", "none", stroke(P.ink, 6)) +
  pathD("M-24 318q24 18 48 0", "none", stroke(P.mauve, 7)) +
  circle(-60, 294, 18, P.rose, 'opacity="0.28"') + circle(60, 294, 18, P.rose, 'opacity="0.28"') +
  // krojački metar oko vrata
  pathD("M-120 450Q0 520 120 450", "none", stroke(P.gold, 16)) +
  [-90, -50, -10, 30, 70].map((x) => `<path d="M${x} ${470 + Math.abs(x) * 0.05}v14" ${stroke(P.ink, 3)} opacity="0.55"/>`).join("");

// vrećica za kupovinu
const bag = (body = P.mauve, handle = P.plum) =>
  pathD("M-120 -80H120L140 260H-140Z", body, stroke(handle, 5)) +
  pathD("M-60 -80C-60 -170 60 -170 60 -80", "none", stroke(handle, 10)) +
  spark(0, 90, 46, P.cream);

// paket (poklon kutija sa mašnom)
const giftBox = () =>
  rect(-210, -10, 420, 300, 24, P.mauve, `stroke="${P.plum}" stroke-width="5"`) +
  rect(-232, -90, 464, 110, 22, P.plum) +
  rect(-34, -90, 68, 380, 0, P.gold) +
  pathD("M0 -92C-90 -230 -190 -210 -150 -140C-120 -88 -40 -92 0 -92ZM0 -92C90 -230 190 -210 150 -140C120 -88 40 -92 0 -92Z", P.gold, stroke(P.wood, 4));

// ---------- scene (platno W×H, motiv u sredini da preživi isecanje na karticama) ----------
const scenes = {
  // pozadina naslovne strane: sajt je zatamni i preko leve strane ispiše beli tekst,
  // zato je leva polovina mirna, a stalak sa odećom je desno
  hero: [1600, 900, () =>
    `${rect(0, 0, 1600, 900, 0, "#b98d86")}${rect(0, 700, 1600, 200, 0, "#8e6660")}` +
    // lučno ogledalo
    `${pathD("M760 640V310C760 200 830 130 900 130C970 130 1040 200 1040 310V640Z", P.sand, stroke(P.wood, 12))}` +
    `${pathD("M800 520L870 200", "none", stroke(P.white, 10) + ' opacity="0.45"')}` +
    // stalak sa odećom
    `${shadow(1310, 840, 250)}${g(1080, 320, 0.9, rack(520, [[110, "leggings", P.black, P.graphite], [230, "tee", P.petal, P.mauve], [350, "jeans", P.denim, P.denimDark], [450, "jacket", P.plum, P.mauve]]))}` +
    `${shadow(930, 860, 130)}${g(900, 770, 0.5, bag(P.mauve, P.plum))}${spark(640, 220, 30)}${spark(690, 310, 14, P.petal)}`],

  "proizvod-helanke": [1200, 1200, () =>
    `${circle(600, 560, 400, P.blush)}${shadow(600, 1000, 300)}${g(600, 640, 1.5, leggings(P.black, P.graphite, P.rose))}${spark(250, 380, 36)}${spark(330, 470, 16, P.petal)}`],
  "proizvod-farmerice": [1200, 1200, () =>
    `${circle(600, 560, 400, P.blush)}${shadow(600, 1010, 300)}${g(600, 650, 1.5, jeans())}${spark(940, 360, 34)}`],
  "proizvod-komplet": [1200, 1200, () =>
    `${circle(600, 560, 400, P.blush)}${shadow(600, 1010, 300)}${g(600, 330, 1.45, sportsTop())}${g(600, 800, 1.0, leggings(P.mauve, P.plum, P.gold))}${spark(960, 300, 34)}`],
  "proizvod-majica": [1200, 1200, () =>
    `${circle(600, 560, 400, P.blush)}${shadow(600, 930, 300)}${g(600, 580, 1.75, tee(P.petal, P.mauve))}${spark(280, 330, 34)}`],

  "usluga-velicina": [1200, 900, () =>
    `${circle(600, 430, 330, P.blush)}${shadow(600, 780, 240)}${g(600, 380, 0.92, mannequin())}` +
    `${pathD("M525 345Q600 395 675 345", "none", stroke(P.gold, 16))}${g(370, 560, 1, tape(440, 50), -8)}${spark(900, 250, 34)}`],
  "usluga-stilizovanje": [1200, 900, () =>
    `${circle(600, 430, 340, P.blush)}${shadow(600, 800, 380)}${g(240, 250, 1, rack(720, [[130, "tee", P.petal, P.mauve], [260, "jeans", P.denim, P.denimDark], [390, "leggings", P.black, P.graphite], [520, "jacket", P.plum, P.mauve], [630, "tee", P.white, P.line]]))}${spark(980, 210, 30)}`],
  "usluga-probanje": [1200, 900, () =>
    `${circle(600, 430, 330, P.blush)}${shadow(600, 810, 320)}` +
    `${pathD("M390 790V340C390 200 480 120 600 120C720 120 810 200 810 340V790Z", P.white, stroke(P.wood, 14))}` +
    `${pathD("M450 330L520 190M455 420L580 175", "none", stroke(P.line, 12))}${g(870, 470, 0.55, tee(P.petal, P.mauve))}${g(300, 440, 0.5, hanger())}${spark(930, 230, 30)}`],
  "usluga-fitness": [1200, 900, () =>
    `${circle(600, 430, 330, P.blush)}${shadow(600, 800, 300)}${g(470, 280, 1.0, sportsTop())}${g(740, 560, 0.7, leggings(P.mauve, P.plum, P.gold))}${spark(930, 230, 32)}`],

  paket: [1200, 900, () =>
    `${circle(600, 420, 330, P.blush)}${shadow(600, 790, 330)}${g(600, 480, 1, giftBox())}${g(330, 330, 0.4, tee(P.petal, P.mauve), -14)}${spark(900, 210, 32)}`],
  kategorija: [1200, 900, () =>
    `${circle(600, 430, 340, P.blush)}${shadow(600, 800, 360)}${g(250, 250, 1, rack(700, [[120, "leggings", P.black, P.graphite], [250, "leggings", P.mauve, P.plum], [380, "leggings", P.denim, P.denimDark], [510, "leggings", P.petal, P.mauve], [610, "leggings", P.graphite, P.black]]))}${spark(960, 200, 32)}`],
  "blog-vodic-velicina": [1600, 900, () =>
    `${circle(1130, 440, 330, P.blush)}${rect(0, 740, 1600, 160, 0, P.sand)}${shadow(1130, 800, 360)}` +
    `${g(1130, 470, 0.9, leggings(P.black, P.graphite, P.rose))}${g(980, 760, 1, tape(620, 54), -4)}${pathD("M1250 150L1400 150M1250 190L1360 190", "none", stroke(P.line, 12))}${spark(1470, 300, 36)}`],
  ekspert: [900, 1100, () =>
    `${circle(450, 600, 330, P.blush)}${g(450, 330, 1, stylist())}`],
  saradnik: [1200, 900, () =>
    `${circle(600, 430, 340, P.blush)}${shadow(600, 790, 330)}${g(470, 480, 1, bag(P.mauve, P.plum))}${g(790, 520, 0.8, bag(P.petal, P.mauve))}${spark(940, 230, 32)}`],
  naslovna: [1200, 630, () =>
    `${circle(600, 315, 250, P.blush)}${g(300, 330, 0.34, leggings(P.black, P.graphite, P.rose), -10)}${g(910, 340, 0.36, tee(P.petal, P.mauve), 9)}${spark(600, 190, 50)}` +
    `<text x="600" y="345" text-anchor="middle" font-family="Brand, system-ui, sans-serif" font-weight="600" font-size="92" fill="${P.mocha}">${brand.name}</text>` +
    `<text x="600" y="405" text-anchor="middle" font-family="Brand, system-ui, sans-serif" font-size="30" fill="${P.ink}" opacity="0.7">Udobnost na prvom mestu</text>`],
};

function svg(name) {
  const [W, H, draw] = scenes[name];
  const mark = name === "naslovna" || name === "ekspert" || name === "hero" ? "" :
    `<text x="${W / 2}" y="${H - 38}" text-anchor="middle" font-family="Brand, system-ui, sans-serif" font-weight="500" font-size="34" fill="${P.mocha}" opacity="0.75">${brand.name}</text>`;
  return { W, H, markup: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.cream}"/><stop offset="1" stop-color="${P.sand}"/></linearGradient>
    <filter id="soft" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="9"/></filter></defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>${draw(W, H)}${mark}</svg>` };
}

fs.mkdirSync(OUT, { recursive: true });
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined;
const browser = await chromium.launch({ executablePath });
const page = await browser.newPage();
for (const name of Object.keys(scenes)) {
  const { W, H, markup } = svg(name);
  await page.setViewportSize({ width: W, height: H });
  await page.setContent(`<style>${fontCss}html,body{margin:0}svg{display:block}</style>${markup}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: "jpeg", quality: 88 });
}
await browser.close();
console.log(`Snimljeno ${Object.keys(scenes).length} slika u ${OUT}`);

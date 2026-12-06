// Stari eksport artikala (odeca.items.json) -> kolekcije nove aplikacije (Extended JSON).
//   node scripts/migracija/pretvori.mjs /putanja/odeca.items.json
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "podaci");
const old = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
fs.mkdirSync(out, { recursive: true });

const oid = (v) => ({ $oid: v });
const date = (d) => ({ $date: d.toISOString() });
const created = (id) => new Date(parseInt(id.slice(0, 8), 16) * 1000);
const squash = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
// "n", "m", "Treba dodati opis"... are fill-ins typed to get past required fields
const text = (s) => (/^(.{0,2}|treba .*|neki opis|ovo je opis slike|videti)$/i.test(squash(s)) ? "" : squash(s));

// ---- categories --------------------------------------------------------------------------------
const CATEGORIES = [
  { id: "683986b8197c63f50533e3bf", name: "Kupaći kostimi", slug: "kupaci-kostimi", test: /^kupaci/i },
  { id: "6a0000000000000000000001", name: "Helanke", slug: "helanke", test: /^helanke/i },
  { id: "6a0000000000000000000002", name: "Farmerice", slug: "farmerice", test: /^farmerice/i },
  { id: "6a0000000000000000000003", name: "Pantalone", slug: "pantalone", test: /^pantalone/i },
  { id: "6a0000000000000000000004", name: "Fitness", slug: "fitness", test: /^(fitness|biciklisti)/i },
  { id: "6a0000000000000000000005", name: "Ostalo", slug: "ostalo", test: /./ },
];

// ---- colours -----------------------------------------------------------------------------------
const COLOR_NAMES = { zuta: "Žuta", plava: "Plava", "3d": "3D print", videti: "" };
const HEX = {
  Crna: "#111111", Bela: "#ffffff", Siva: "#8c8c8c", "Srebrna": "#c0c4cc", Zlatna: "#c9a227",
  "Rosen Gold": "#b76e79", Teget: "#1f2a56", "Bež": "#d9c3a0", Crvena: "#c8102e", Roze: "#f28cb1",
  Zelena: "#2e7d4f", "Maslinasto Zelena": "#6b7335", "Zlatno Zelena": "#9a9a3a", "Tamno Braon": "#4a2c1d",
  Braon: "#7a4b2b", Bordo: "#6d1a36", Oker: "#c58a1f", "Plava": "#2f6fb5", "Svetlo Plava": "#9cc3e6",
  "Tamno Plava": "#1d3766", "Žuta": "#f2c530", Apricot: "#fbceb1", Karamel: "#a9713b",
};
const color = (c) => { const s = squash(c); const k = s.toLowerCase(); return k in COLOR_NAMES ? COLOR_NAMES[k] : s; };
const size = (s) => (squash(s) === "Uni" ? "Univerzalna" : squash(s));

// ---- media -------------------------------------------------------------------------------------
const media = { slike: new Map(), videi: new Map() };
const base = (file) => squash(file).replace(/\.[a-z0-9]+$/i, "").replace(/\s+/g, "_");
function image(oldImage, alt) {
  const file = squash(oldImage?.img);
  if (!file || /^placeholder\./i.test(file)) return null;
  const name = base(file);
  media.slike.set(name, file);
  return { img: `/images/products/${name}-medium.webp`, imgDesc: text(oldImage.imgDesc) || alt };
}
function video(oldVideo, title) {
  if (!oldVideo?.vid) return null;
  const name = base(oldVideo.vid).toLowerCase().replace(/_?-_?hd_1080p$/, "").replace(/[^a-z0-9_-]/g, "");
  media.videi.set(name, oldVideo.vid);
  return { url: `/videos/${name}.mp4`, title: text(oldVideo.vidDesc) || title, thumbnail: `/videos/thumbnails/${name}-thumb.webp`, isExternal: false };
}

// ---- products ----------------------------------------------------------------------------------
const report = { spojeneVarijante: [], bezBoje: [], objavljeni: [], nacrti: [], cenaZaProveru: [] };
const usedCategories = new Set();
const ids = new Set(old.map((i) => i._id.$oid));

const products = old.map((item) => {
  const id = item._id.$oid;
  const name = squash(item.title);
  const status = item.status || [];
  const itemOnSale = status.includes("action");
  const category = CATEGORIES.find((c) => c.test.test(name));
  usedCategories.add(category);

  const variations = [];
  for (const v of item.variations || []) {
    const s = size(v.size), c = color(v.color);
    const same = variations.find((x) => x.size === s && x.color === c);
    if (same) { same.stock += v.amount; report.spojeneVarijante.push(`${name}: ${s} ${c || "(bez boje)"}`); continue; }
    // the item status decides; "onAction" left ticked on a variation of a non-sale item is ignored
    const sale = itemOnSale && item.actionPrice < item.price;
    variations.push({
      _id: oid(v._id.$oid),
      label: [s, c].filter(Boolean).join(" / ") || "Standard",
      size: s, color: c, colorHex: HEX[c] || null, material: "",
      bust: null, waist: null, hips: null, length: null, inseam: null,
      sku: null,
      price: sale ? item.actionPrice : item.price,
      ...(sale ? { compareAtPrice: item.price } : {}),
      priceEur: null, compareAtPriceEur: null,
      stock: v.amount, lowStockThreshold: 5,
      image: image(v.image, [name, c].filter(Boolean).join(" - ")),
      order: 0, isBest: false, isActive: true,
    });
  }
  if ((item.variations || []).some((v) => squash(v.color) === "videti")) report.bezBoje.push(name);

  const main = image(item.featureImage, name) || variations.find((v) => v.image)?.image || null;
  const gallery = [];
  for (const v of variations) {
    if (v.image && v.image.img !== main?.img && !gallery.some((g) => g.img === v.image.img)) gallery.push(v.image);
  }
  const short = text(item.shortDescription), long = text(item.description);
  const isActive = !status.includes("not-published") && !!main && variations.length > 0;
  (isActive ? report.objavljeni : report.nacrti).push(name);
  if (item.price < 500) report.cenaZaProveru.push(name);

  const related = [...new Set([...(item.upSellItems || []), ...(item.crossSellItems || [])].map((r) => r.itemId.$oid))]
    .filter((r) => r !== id && ids.has(r));
  const clip = video(item.video, name);

  return {
    _id: oid(id),
    name,
    slug: item.slug.toLowerCase(),
    sku: squash(item.sku).toLowerCase(),
    shortDescription: short,
    longDescription: long && long !== short ? [{ _id: oid("b" + id.slice(1)), type: "paragraph", text: long, ordered: false, variant: "info", order: 0 }] : [],
    categories: [oid(category.id)],
    tags: [],
    ...(main ? { image: main } : {}),
    gallery,
    videos: clip ? [clip] : [],
    seoKeywords: item.keyWords || [],
    variations,
    relatedProducts: related.map(oid),
    relatedServices: [],
    relatedPosts: [],
    faq: [],
    badge: status.includes("featured") ? "featured" : itemOnSale ? "sale" : "none",
    shippingClass: "standard",
    priceOnRequest: false,
    madeToOrder: !!item.backorder?.isAllowed,
    isActive,
    createdAt: date(created(id)),
    updatedAt: item.updatedAt ? item.updatedAt : date(created(id)),
    __v: 0,
  };
});

const now = date(new Date("2026-12-05T12:00:00Z"));
const categories = CATEGORIES.filter((c) => usedCategories.has(c)).map((c) => ({
  _id: oid(c.id), name: c.name, slug: c.slug, domain: "product", parent: null, content: [],
  isIndexable: true, meta: { priority: 0, isActive: true }, createdAt: now, updatedAt: now, __v: 0,
}));
// old shop addresses (/prodavnica/artikal/<slug>) -> new ones, so shared links and Google keep working
const redirects = products.filter((p) => p.isActive).map((p, i) => ({
  _id: oid(`6b${String(i).padStart(22, "0")}`), sourcePath: `/prodavnica/artikal/${p.slug}`, type: "redirect",
  target: `/prodavnica/${p.slug}`, note: "migracija sa starog sajta", isActive: true, createdAt: now, updatedAt: now, __v: 0,
}));

for (const key of ["slug", "sku", "name"]) {
  const seen = new Set();
  for (const p of products) { if (key !== "name" && seen.has(p[key])) throw new Error(`Dupli ${key}: ${p[key]}`); seen.add(p[key]); }
}
const write = (file, data) => fs.writeFileSync(path.join(out, file), JSON.stringify(data, null, 2) + "\n");
write("categories.json", categories);
write("products.json", products);
write("redirects.json", redirects);
write("mediji.json", { slike: Object.fromEntries(media.slike), videi: Object.fromEntries(media.videi) });
write("izvestaj.json", report);
console.log({ proizvodi: products.length, kategorije: categories.length, preusmerenja: redirects.length, objavljeni: report.objavljeni.length, nacrti: report.nacrti.length, slike: media.slike.size, videi: media.videi.size, spojene: report.spojeneVarijante, bezBoje: report.bezBoje, cene: report.cenaZaProveru.length });

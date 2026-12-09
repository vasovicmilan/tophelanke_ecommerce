// Idempotent: upisuje u tabelu preusmerenja sudbinu starih adresa koje Google (i botovi) još traže.
// "redirect" = 301 na najbližu živu stranicu, "gone" = 410 za sadržaj koji više ne postoji.
// Bezbedno za ponovno pokretanje (upsert po sourcePath). Tabelu čita legacyUrlMiddleware.
//
//   node scripts/seed-redirects.js            # proba - samo ispiše plan
//   node scripts/seed-redirects.js --apply    # upis u bazu
//
// Opšta pravila (bez unosa u tabelu) su u src/utils/legacy-url-rules.util.js: /blog/objava/<slug> -> /blog/<slug>,
// /prodavnica/oznaka/* -> /prodavnica, /prodavnica/artikal/* (nemapirano) -> 410, /forum, /delivery, /cmp -> 410,
// /partnerstvo -> /partnerski-program. Ovde su samo adrese sa tačnim, ručno izabranim ciljem.
//
// VAŽNO: blog članak je na /blog/<slug> (nema "/objava/"). Stari URL-ovi su postojali u oba oblika, pa se svaki upisuje dvaput.
// Ciljni članci moraju biti OBJAVLJENI, inače se redirect završava na 404.
import { withDb } from "./_bootstrap.js";
import redirectService from "../src/services/redirect.service.js";

const apply = process.argv.includes("--apply");

const SIZE_GUIDE = "/blog/kako-da-izaberete-pravu-velicinu-helanki-vodic-za-velicine-xs4xl";
const HOW_TO_ORDER = "/blog/kako-da-porucite-online-na-tophelanke-korak-po-korak";
const HIGH_WAIST = "/blog/helanke-visokog-struka-kako-da-izaberete-model-koji-vam-stoji";

// [stari slug članka, tip, cilj, napomena]
const BLOG = [
  ["kako-odabrati-velicinu-bez-greske-vodic", "redirect", SIZE_GUIDE, "Stari vodič za veličine"],
  ["vodic-za-pocetnike-kako-poruciti-odecu-online-korak-po-korak", "redirect", HOW_TO_ORDER, "Stari vodič za poručivanje"],
  ["top-5-gresaka-koje-treba-izbeci-prilikom-online-kupovine-garderobe", "redirect", HOW_TO_ORDER, "Saveti za online kupovinu"],
  ["kako-da-sigurno-kupujete-odecu-online-vodic-za-2025", "redirect", HOW_TO_ORDER, "Saveti za online kupovinu"],
  ["5-sigurnosnih-saveta-za-porucivanje-zenske-garderobe-online", "redirect", HOW_TO_ORDER, "Saveti za online kupovinu"],
  ["top-5-stilskih-kombinacija-sa-helankama-koje-su-u-trendu", "redirect", HIGH_WAIST, "Kombinovanje helanki (najposećenija stara stranica)"],
  ["saveti-za-povrat-artikla-brzo-jednostavno-i-sigurno", "redirect", "/faq", "Povrat i zamena su u FAQ"],
  ["zasto-je-tophelanke-proverena-i-bezbedna-web-prodavnica", "redirect", "/o-nama", "Stari tekst o prodavnici"],
  ["zasto-tophelanke", "redirect", "/o-nama", "Stari tekst o prodavnici"],
  ["zasto-su-nasi-fitness-kompleti-najbolje-resenje-za-aktivne-zene", "redirect", "/prodavnica/kategorija/fitness-kompleti", "Fitness kompleti"],
  ["top-5-artikala-koje-ne-smete-propustiti-ovog-meseca", "redirect", "/prodavnica", "Stara preporuka artikala"],
  ["top-5-razloga-zasto-su-helanke-bolji-izbor-od-farmerki", "redirect", "/blog", "Nema direktnog para, vodi na blog"],
  ["zasto-je-online-kupovina-pametan-izbor-u-2025", "redirect", "/blog", "Nema direktnog para, vodi na blog"],
  // trajno uklonjeno: opisuju funkcije koje prodavnica nema
  ["registracija-naloga-kljuc-za-brzu-sigurniju-i-povoljniju-kupovinu", "gone", null, "Opisuje funkcije kojih nema"],
  ["lista-zelja-tajna-pametne-kupovine-bez-rizika", "gone", null, "Lista želja ne postoji"],
  ["kako-funkcionise-sistem-obavestenja-o-popustima-i-zasto-radi-u-vasu-korist", "gone", null, "Obaveštenja o popustima ne postoje"],
];

// stari slug proizvoda (kratak iz migracije, ili dug sa starog sajta koji Google pamti) -> živa adresa
const PRODUCT_PAGE = (slug) => `/prodavnica/${slug}`;
const PRODUCTS = [
  ["helanke-re72-1", PRODUCT_PAGE("helanke-od-eko-koze-re72-1-rosen-gold")],
  ["helanke-teksas-print", PRODUCT_PAGE("helanke-teksas-print-izgled-farmerki-univerzalna-velicina")],
  ["helanke-teksas-print-denim-look-univerzalna-velicina", PRODUCT_PAGE("helanke-teksas-print-izgled-farmerki-univerzalna-velicina")],
  ["helanke-pucka-v-izrez", PRODUCT_PAGE("helanke-od-eko-koze-pucka-v-izrez-crne")],
  ["crne-helanke-sa-v-izrezom-i-visokim-strukom–pucka-model", PRODUCT_PAGE("helanke-od-eko-koze-pucka-v-izrez-crne")],
  ["helanke-re72-3", PRODUCT_PAGE("helanke-od-eko-koze-re72-3-zlatne-i-crne")],
  ["helanke-hurem", PRODUCT_PAGE("helanke-od-eko-koze-hurem-teget-sa-printom")],
  ["fitness-kompletic", PRODUCT_PAGE("fitness-komplet-leopard-top-i-kratke-helanke-zlatni-i-srebrni")],
  ["helanke-pucka", PRODUCT_PAGE("helanke-pucka-visokog-struka-crne-plave-sive")],
  ["helanke-ml-5111", PRODUCT_PAGE("helanke-od-eko-koze-ml-5111-crne-visok-struk")],
  ["helanke-ms2159-13", PRODUCT_PAGE("helanke-od-eko-koze-ms2159-13-crne-visok-struk")],
  ["helanke-5246", PRODUCT_PAGE("helanke-od-eko-koze-5246-3d-print")],
  ["helanke-1706", PRODUCT_PAGE("helanke-visokog-struka-1706-crne")],
  ["helanke-9035", PRODUCT_PAGE("helanke-visokog-struka-9035-crne")],
  ["crne-helanke-visokog-struka-9035", PRODUCT_PAGE("helanke-visokog-struka-9035-crne")],
  // objavljeni na starom sajtu, a na novom još nema odgovarajućeg artikla: najbliža kategorija
  ["helanke-r8005-2", "/prodavnica/kategorija/helanke"],
  ["helanke-j2811", "/prodavnica/kategorija/helanke"],
];

const PLAN = [
  ...BLOG.flatMap(([slug, type, target, note]) => [
    [`/blog/objava/${slug}`, type, target, note],
    [`/blog/${slug}`, type, target, note],
  ]),
  ...PRODUCTS.map(([slug, target]) => [`/prodavnica/artikal/${slug}`, "redirect", target, "Stari artikal sa starog sajta"]),
];

await withDb("seed-redirects", async () => {
  for (const [sourcePath, type, target, note] of PLAN) {
    console.log(`${type === "gone" ? "410" : "301"}  ${sourcePath}${target ? "  ->  " + target : ""}`);
    if (apply) await redirectService.saveRedirect({ sourcePath, type, target, note });
  }
  console.log(`${apply ? "APPLIED" : "DRY RUN"}: ${PLAN.length} redirect entries`);
});

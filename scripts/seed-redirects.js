// One-off / idempotent: registers the fate of the old blog URLs that Google (and bots) still request.
// "redirect" = 301 to the closest live page, "gone" = 410 for posts about features the shop does not have.
// Safe to re-run (upsert by sourcePath). The Redirect table is read by legacyUrlMiddleware.
//
//   node scripts/seed-redirects.js            # dry run - only prints the plan
//   node scripts/seed-redirects.js --apply    # writes to the database
//
// NOTE: the /blog/objava/... targets only work once those new posts are PUBLISHED (until then they 404).
import { withDb } from "./_bootstrap.js";
import redirectService from "../src/services/redirect.service.js";

const apply = process.argv.includes("--apply");

const SIZE_GUIDE = "/blog/objava/kako-da-izaberete-pravu-velicinu-helanki-vodic-za-velicine-xs4xl";
const HOW_TO_ORDER = "/blog/objava/kako-da-porucite-online-na-tophelanke-korak-po-korak";
const HIGH_WAIST = "/blog/objava/helanke-visokog-struka-kako-da-izaberete-model-koji-vam-stoji";

const old = (slug) => `/blog/objava/${slug}`;

const PLAN = [
  // moved: a live equivalent exists
  [old("kako-odabrati-velicinu-bez-greske-vodic"), "redirect", SIZE_GUIDE, "Stari vodič za veličine"],
  [old("vodic-za-pocetnike-kako-poruciti-odecu-online-korak-po-korak"), "redirect", HOW_TO_ORDER, "Stari vodič za poručivanje"],
  [old("top-5-gresaka-koje-treba-izbeci-prilikom-online-kupovine-garderobe"), "redirect", HOW_TO_ORDER, "Saveti za online kupovinu"],
  [old("kako-da-sigurno-kupujete-odecu-online-vodic-za-2025"), "redirect", HOW_TO_ORDER, "Saveti za online kupovinu"],
  [old("5-sigurnosnih-saveta-za-porucivanje-zenske-garderobe-online"), "redirect", HOW_TO_ORDER, "Saveti za online kupovinu"],
  [old("top-5-stilskih-kombinacija-sa-helankama-koje-su-u-trendu"), "redirect", HIGH_WAIST, "Kombinovanje helanki"],
  [old("saveti-za-povrat-artikla-brzo-jednostavno-i-sigurno"), "redirect", "/faq", "Povrat i zamena su u FAQ"],
  [old("zasto-je-tophelanke-proverena-i-bezbedna-web-prodavnica"), "redirect", "/o-nama", "Stari tekst o prodavnici"],
  [old("zasto-tophelanke"), "redirect", "/o-nama", "Stari tekst o prodavnici"],
  [old("zasto-su-nasi-fitness-kompleti-najbolje-resenje-za-aktivne-zene"), "redirect", "/prodavnica/kategorija/fitness-kompleti", "Fitness kompleti"],
  [old("top-5-artikala-koje-ne-smete-propustiti-ovog-meseca"), "redirect", "/prodavnica", "Stara preporuka artikala"],
  [old("top-5-razloga-zasto-su-helanke-bolji-izbor-od-farmerki"), "redirect", "/blog", "Nema direktnog para, vodi na blog"],
  [old("zasto-je-online-kupovina-pametan-izbor-u-2025"), "redirect", "/blog", "Nema direktnog para, vodi na blog"],
  // removed for good: describe wishlist / price alerts / account perks the shop does not have
  [old("registracija-naloga-kljuc-za-brzu-sigurniju-i-povoljniju-kupovinu"), "gone", null, "Opisuje funkcije kojih nema"],
  [old("lista-zelja-tajna-pametne-kupovine-bez-rizika"), "gone", null, "Lista želja ne postoji"],
  [old("kako-funkcionise-sistem-obavestenja-o-popustima-i-zasto-radi-u-vasu-korist"), "gone", null, "Obaveštenja o popustima ne postoje"],
];

await withDb("seed-redirects", async () => {
  for (const [sourcePath, type, target, note] of PLAN) {
    console.log(`${type === "gone" ? "410" : "301"}  ${sourcePath}${target ? "  ->  " + target : ""}`);
    if (apply) await redirectService.saveRedirect({ sourcePath, type, target, note });
  }
  console.log(`${apply ? "APPLIED" : "DRY RUN"}: ${PLAN.length} redirect entries`);
});

// Single source of truth for the shop's real-world business identity -
// name, legal data and contact channels. Consumed by both the
// public contact page (index.presenter.js) and the site-wide Organization
// JSON-LD (seo/organization.builder.js), so a future address/phone change
// only needs updating here once instead of drifting between the two.
// WHITE_LABEL=true: nova klijentska instanca (npr. samo prodavnica + blog). Kodni default-i
// ispod (naziv, PIB, adresa, telefon, društvene mreže, domen...) pripadaju ovom sajtu (TopHelanke) i NE
// smeju da procure na tuđ sajt (Organization JSON-LD, footer, pravne stranice, canonical), pa se
// u tom režimu zamenjuju neutralnim vrednostima - naziv iz SITE_NAME, ostalo prazno dok admin ne
// popuni "Podaci o firmi" u Podešavanjima sajta.
export const WHITE_LABEL = /^(1|true|yes)$/i.test(String(process.env.WHITE_LABEL || "").trim());

const SHOP_BUSINESS = {
  name: process.env.SITE_NAME || "TopHelanke",
  legalName: "Arius Systems - Top Helanke",
  alternateName: "Top Helanke",
  // short footer slogan; empty = not shown
  tagline: "Udobnost na prvom mestu.",
  email: process.env.SUPPORT_EMAIL || "top.helanke.ns@gmail.com",
  // where admin notifications (new order, contact message...) are mailed
  adminEmail: process.env.ADMIN_EMAIL || "milan.vasovic.work@gmail.com",
  phone: "+381 65 977 4000",
  phoneHref: "+381659774000",
  // separate B2B number - not used by this shop (empty = hidden)
  b2bPhone: "",
  b2bPhoneHref: "",
  b2bInstagram: "",
  // Canonical site origin: the bare domain, WITHOUT www. The edge (Cloudflare / nginx) 301s
  // www.tophelanke.com -> tophelanke.com, so only one host gets indexed. Canonical tags, sitemap.xml,
  // robots.txt and llms.txt all take their host from here, never from the request's Host header.
  siteUrl: (process.env.BASE_URL || "https://tophelanke.com").replace(/\/+$/, ""),
  taxId: "100154658", // PIB
  registrationNumber: "07566905", // Matični broj
  address: {
    streetAddress: "Boška Vrebalova 26",
    addressLocality: "Novi Sad",
    postalCode: "21000",
    addressCountry: "RS",
    full: "Boška Vrebalova 26, 21000 Novi Sad, Republika Srbija",
  },
  geo: { latitude: 45.26753924653822, longitude: 19.805638776650355 },
  logo: "/images/site/default-og.webp",
  sameAs: ["https://www.instagram.com/tophelanke021", "https://www.tiktok.com/@tophelanke021"],
};

const NEUTRAL_NAME = process.env.SITE_NAME || "Moja firma";
const NEUTRAL_BUSINESS = {
  name: NEUTRAL_NAME,
  legalName: NEUTRAL_NAME,
  alternateName: null,
  tagline: "",
  email: process.env.SUPPORT_EMAIL || "",
  adminEmail: process.env.ADMIN_EMAIL || process.env.SUPPORT_EMAIL || "",
  phone: "",
  phoneHref: "",
  b2bPhone: "",
  b2bPhoneHref: "",
  b2bInstagram: "",
  siteUrl: process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`,
  taxId: null,
  registrationNumber: null,
  address: { streetAddress: "", addressLocality: "", postalCode: "", addressCountry: "RS", full: "" },
  geo: { latitude: null, longitude: null },
  logo: "/images/site/default-og.webp",
  sameAs: [],
};

export const BUSINESS = WHITE_LABEL ? { ...NEUTRAL_BUSINESS } : { ...SHOP_BUSINESS };

// Snapshot of the code/env defaults, taken before any admin override is applied.
export const DEFAULT_BUSINESS = JSON.parse(JSON.stringify(BUSINESS));

const isFilled = (v) => typeof v === "string" && v.trim() !== "";

/** "+381 65 977 4000" / "065 977 4000" / "00381659774000" -> "+381659774000" (tel: href). */
export function toPhoneHref(phone) {
  let digits = String(phone || "").replace(/[^\d+]/g, "");
  if (digits.startsWith("00")) digits = `+${digits.slice(2)}`;
  else if (digits.startsWith("0")) digits = `+381${digits.slice(1)}`;
  return digits;
}

export function buildFullAddress({ streetAddress, postalCode, addressLocality, addressCountry }) {
  if (!isFilled(streetAddress)) return "";
  const country = !addressCountry || addressCountry === "RS" ? "Republika Srbija" : addressCountry;
  return `${streetAddress}, ${[postalCode, addressLocality].filter(Boolean).join(" ")}, ${country}`;
}

/**
 * Effective business identity = code/env defaults overlaid with whatever an admin stored in
 * SiteSettings.business. Pure (returns a new plain object, touches nothing) so the admin form
 * can show the current effective values too. Derived fields (phoneHref, address.full) are
 * always recomputed, never stored.
 */
export function resolveBusiness(stored) {
  const base = JSON.parse(JSON.stringify(DEFAULT_BUSINESS));
  if (!stored) return base;
  const out = { ...base };
  for (const key of ["name", "legalName", "alternateName", "email", "adminEmail", "phone", "b2bPhone", "b2bInstagram", "taxId", "registrationNumber"]) {
    if (isFilled(stored[key])) out[key] = stored[key].trim();
  }
  // optional identifiers may be cleared on purpose (not yet registered) - an explicit "" stored wins
  for (const key of ["taxId", "registrationNumber", "alternateName", "b2bPhone", "b2bInstagram"]) {
    if (typeof stored[key] === "string" && stored[key].trim() === "") out[key] = null;
  }
  out.address = { ...base.address };
  for (const key of ["streetAddress", "addressLocality", "postalCode", "addressCountry"]) {
    if (isFilled(stored.address?.[key])) out.address[key] = stored.address[key].trim();
  }
  out.address.full = buildFullAddress(out.address);
  out.geo = { ...base.geo };
  for (const key of ["latitude", "longitude"]) {
    const n = stored.geo?.[key];
    if (typeof n === "number" && Number.isFinite(n)) out.geo[key] = n;
  }
  if (Array.isArray(stored.sameAs)) out.sameAs = stored.sameAs.filter(isFilled).map((u) => u.trim());
  // no dedicated notification address saved -> follow the (possibly edited) public contact email
  if (!isFilled(stored.adminEmail) && isFilled(stored.email)) out.adminEmail = out.email;
  out.phoneHref = toPhoneHref(out.phone);
  out.b2bPhoneHref = out.b2bPhone ? toPhoneHref(out.b2bPhone) : "";
  return out;
}

/** Mutates the shared BUSINESS object in place, so every module holding a reference sees the change. */
export function applyBusinessSettings(stored) {
  Object.assign(BUSINESS, resolveBusiness(stored));
  return BUSINESS;
}

export default BUSINESS;
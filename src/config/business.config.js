// Single source of truth for the shop's business identity - name, legal data and contact channels.
// Used by the contact page, footer, e-mails, PDFs and the Organization JSON-LD.
//
// These are only the CODE DEFAULTS: once an admin saves "Podaci o firmi" in Podešavanja sajta
// (SiteSettings.business), those values override them live - see resolveBusiness() /
// applyBusinessSettings() below. SITE_NAME / SUPPORT_EMAIL / ADMIN_EMAIL / BASE_URL env variables
// are honoured as defaults (precedence: admin settings > env > this file).
export const BUSINESS = {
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
  for (const key of ["name", "legalName", "alternateName", "email", "adminEmail", "phone", "b2bPhone", "taxId", "registrationNumber"]) {
    if (isFilled(stored[key])) out[key] = stored[key].trim();
  }
  // optional identifiers may be cleared on purpose (not yet registered) - an explicit "" stored wins
  for (const key of ["taxId", "registrationNumber", "alternateName", "b2bPhone"]) {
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
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildRobotsTxt } from "../../../src/controllers/web/seo.controller.js";

describe("buildRobotsTxt", () => {
  it("blocks the booking flow only when the booking module is enabled", () => {
    assert.match(buildRobotsTxt("https://x.rs", { booking: true }), /Disallow: \/zakazivanje/);
    assert.doesNotMatch(buildRobotsTxt("https://x.rs", { booking: false }), /zakazivanje/);
  });
  it("blocks the video tutorials (/uputstva) from crawling", () => {
    assert.match(buildRobotsTxt("https://x.rs", { booking: false }), /Disallow: \/uputstva/);
  });
  it("blocks cart, login/registration and blog search (no search value, crawl budget only)", () => {
    const out = buildRobotsTxt("https://x.rs", { booking: false });
    for (const path of ["/korpa", "/prijava", "/registracija", "/blog/pretraga"]) assert.match(out, new RegExp(`Disallow: ${path}`));
    assert.match(out, /Allow: \//);
  });
  it("always blocks admin/account and lists the sitemap", () => {
    const out = buildRobotsTxt("https://x.rs", { booking: false });
    assert.match(out, /Disallow: \/admin/);
    assert.match(out, /Sitemap: https:\/\/x\.rs\/sitemap\.xml/);
  });
});

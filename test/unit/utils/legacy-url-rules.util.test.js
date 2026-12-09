import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { resolveLegacyPattern } from "../../../src/utils/legacy-url-rules.util.js";

describe("resolveLegacyPattern", () => {
  it("maps old blog URLs /blog/objava/<slug> to /blog/<slug>", () => {
    assert.deepEqual(resolveLegacyPattern("/blog/objava/neki-clanak"), { type: "redirect", target: "/blog/neki-clanak" });
  });
  it("sends old product tags to the shop", () => {
    assert.deepEqual(resolveLegacyPattern("/prodavnica/oznaka/teksas-print"), { type: "redirect", target: "/prodavnica" });
  });
  it("answers gone for unmapped old products, the old forum and old widgets", () => {
    for (const path of ["/prodavnica/artikal/kupaci-trodelni-0023", "/forum/oznaka/lista%20%C5%BEelja", "/delivery/", "/delivery/empty.html", "/cmp"]) {
      assert.deepEqual(resolveLegacyPattern(path), { type: "gone" }, path);
    }
  });
  it("redirects /partnerstvo to /partnerski-program", () => {
    assert.deepEqual(resolveLegacyPattern("/partnerstvo"), { type: "redirect", target: "/partnerski-program" });
  });
  it("ignores live-looking paths and survives malformed encoding", () => {
    assert.equal(resolveLegacyPattern("/prodavnica/helanke-9035-crne"), null);
    assert.equal(resolveLegacyPattern("/blog/objava"), null);
    assert.doesNotThrow(() => resolveLegacyPattern("/forum%E0%A4%A"));
  });
});

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isTagIndexable, MIN_ITEMS_FOR_INDEXED_TAG } from "../../../src/utils/tag-indexing.util.js";

describe("isTagIndexable", () => {
  it("tag sa jednom stavkom je tanka strana i ne indeksira se", () => {
    assert.equal(MIN_ITEMS_FOR_INDEXED_TAG, 2);
    assert.equal(isTagIndexable({ isActive: true, isIndexable: true }, 1), false);
    assert.equal(isTagIndexable({ isActive: true, isIndexable: true }, 0), false);
  });

  it("tag sa dovoljno stavki se indeksira", () => {
    assert.equal(isTagIndexable({ isActive: true, isIndexable: true }, 2), true);
    assert.equal(isTagIndexable({}, 5), true);
  });

  it("isključeno indeksiranje ili neaktivan tag nikad nije indeksiran", () => {
    assert.equal(isTagIndexable({ isIndexable: false }, 10), false);
    assert.equal(isTagIndexable({ isActive: false }, 10), false);
    assert.equal(isTagIndexable(null, 10), true);
  });
});

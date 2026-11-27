import test from "node:test";
import assert from "node:assert/strict";
import { AcademicResultCache } from "../src/cache/AcademicResultCache.js";

test("cache counts hits and misses and supports invalidation", () => {
  const cache = new AcademicResultCache<number>();
  assert.equal(cache.get("2026001"), undefined);
  cache.set("2026001", 8.4);
  assert.equal(cache.get("2026001"), 8.4);
  assert.deepEqual(cache.metrics(), { hits: 1, misses: 1, entries: 1 });
  assert.equal(cache.invalidate("2026001"), true);
  assert.equal(cache.has("2026001"), false);
});

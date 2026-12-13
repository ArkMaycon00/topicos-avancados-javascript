import assert from "node:assert/strict";
import { test } from "node:test";
import { QueryCache } from "../../src/cache/QueryCache.js";

test("armazena e recupera", () => {
  const cache = new QueryCache<string, number>();
  cache.set("TADS", 3);
  assert.equal(cache.has("TADS"), true);
  assert.equal(cache.get("TADS"), 3);
  assert.equal(cache.size(), 1);
});

test("invalida: true se existia, false se não", () => {
  const cache = new QueryCache<string, number>();
  cache.set("TADS", 3);
  assert.equal(cache.invalidate("TADS"), true);
  assert.equal(cache.invalidate("TADS"), false);
  assert.equal(cache.has("TADS"), false);
  assert.equal(cache.get("TADS"), undefined);
});

test("resultado zero com chave presente: has true, get 0", () => {
  const cache = new QueryCache<string, number>();
  cache.set("REDES", 0);
  assert.equal(cache.has("REDES"), true);
  assert.equal(cache.get("REDES"), 0);
});

test("clear remove tudo", () => {
  const cache = new QueryCache<string, number>();
  cache.set("A", 1);
  cache.set("B", 2);
  cache.clear();
  assert.equal(cache.size(), 0);
});

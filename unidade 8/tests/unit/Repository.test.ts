import assert from "node:assert/strict";
import { test } from "node:test";
import { InMemoryRepository } from "../../src/repositories/InMemoryRepository.js";

test("salva e consulta por chave", () => {
  const repo = new InMemoryRepository<string, number>();
  repo.save("a", 1);
  assert.equal(repo.findById("a"), 1);
  assert.equal(repo.exists("a"), true);
  assert.equal(repo.count(), 1);
});

test("save em chave existente atualiza sem aumentar o tamanho", () => {
  const repo = new InMemoryRepository<string, number>();
  repo.save("a", 1);
  repo.save("a", 2);
  assert.equal(repo.findById("a"), 2);
  assert.equal(repo.count(), 1);
});

test("chave ausente retorna undefined e exists false", () => {
  const repo = new InMemoryRepository<string, number>();
  assert.equal(repo.findById("x"), undefined);
  assert.equal(repo.exists("x"), false);
});

test("exclui chave presente (true) e depois ausente (false)", () => {
  const repo = new InMemoryRepository<string, number>();
  repo.save("a", 1);
  assert.equal(repo.delete("a"), true);
  assert.equal(repo.delete("a"), false);
  assert.equal(repo.findById("a"), undefined);
  assert.equal(repo.count(), 0);
});

test("findAll devolve valores na ordem de inserção", () => {
  const repo = new InMemoryRepository<string, number>();
  repo.save("b", 2);
  repo.save("a", 1);
  assert.deepEqual(repo.findAll(), [2, 1]);
});

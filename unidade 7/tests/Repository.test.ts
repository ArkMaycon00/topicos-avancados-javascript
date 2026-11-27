import test from "node:test";
import assert from "node:assert/strict";
import { InMemoryRepository } from "../src/repositories/InMemoryRepository.js";
import type { Estudante } from "../src/models/Estudante.js";

test("Map repository saves, finds, replaces and deletes entities", () => {
  const repo = new InMemoryRepository<string, Estudante>();
  const ana: Estudante = { matricula: "2026001", nome: "Ana Silva", curso: "TADS" };
  repo.save(ana.matricula, ana);
  assert.equal(repo.findById("2026001")?.nome, "Ana Silva");
  assert.equal(repo.findById("9999999"), undefined);
  assert.equal(repo.count(), 1);
  assert.equal(repo.delete("2026001"), true);
  assert.equal(repo.exists("2026001"), false);
});

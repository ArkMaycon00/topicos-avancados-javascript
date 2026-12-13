import assert from "node:assert/strict";
import { test } from "node:test";
import { InvalidEnrollmentError } from "../../src/domain/errors/InvalidEnrollmentError.js";
import { InvalidFieldError } from "../../src/domain/errors/InvalidFieldError.js";
import { StudentNotFoundError } from "../../src/domain/errors/StudentNotFoundError.js";
import { createPortalServices } from "../../src/services/createPortalServices.js";

function setup() {
  const services = createPortalServices();
  services.students.register({ enrollment: "2026001", name: "Ana Silva", course: "TADS" });
  return services;
}

test("sem histórico, desfazer retorna undefined", () => {
  const { names } = createPortalServices();
  assert.equal(names.undoLast(), undefined);
  assert.equal(names.historySize(), 0);
});

test("rename atualiza o nome sem alterar o tamanho do repositório", () => {
  const { students, names, internals } = setup();
  names.rename("2026001", "Ana Souza");
  assert.equal(students.findByEnrollment("2026001")?.name, "Ana Souza");
  assert.equal(internals.repository.count(), 1);
  assert.equal(names.historySize(), 1);
});

test("desfazer restaura o nome anterior e NÃO cria nova entrada", () => {
  const { students, names } = setup();
  names.rename("2026001", "Ana Souza");
  names.rename("2026001", "Ana Costa");
  assert.equal(names.historySize(), 2);
  const restored = names.undoLast();
  assert.equal(restored?.name, "Ana Souza");
  assert.equal(students.findByEnrollment("2026001")?.name, "Ana Souza");
  assert.equal(names.historySize(), 1);
});

test("desfazer repetido volta ao nome original e depois retorna undefined", () => {
  const { students, names } = setup();
  names.rename("2026001", "Ana Souza");
  names.undoLast();
  assert.equal(students.findByEnrollment("2026001")?.name, "Ana Silva");
  assert.equal(names.undoLast(), undefined);
});

test("nome igual ao atual não gera entrada de histórico", () => {
  const { names } = setup();
  names.rename("2026001", "  Ana Silva ");
  assert.equal(names.historySize(), 0);
});

test("validações não alteram estado nem histórico", () => {
  const { students, names } = setup();
  assert.throws(() => names.rename("abc", "X"), InvalidEnrollmentError);
  assert.throws(() => names.rename("2026001", "   "), InvalidFieldError);
  assert.throws(() => names.rename("2026999", "X"), StudentNotFoundError);
  assert.equal(names.historySize(), 0);
  assert.equal(students.findByEnrollment("2026001")?.name, "Ana Silva");
});

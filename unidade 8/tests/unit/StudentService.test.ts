import assert from "node:assert/strict";
import { test } from "node:test";
import { DuplicateEnrollmentError } from "../../src/domain/errors/DuplicateEnrollmentError.js";
import { InvalidEnrollmentError } from "../../src/domain/errors/InvalidEnrollmentError.js";
import { InvalidFieldError } from "../../src/domain/errors/InvalidFieldError.js";
import { createPortalServices } from "../../src/services/createPortalServices.js";

test("cadastro normalizado (trim, curso em maiúsculas) e efeitos coordenados", () => {
  const { students, internals } = createPortalServices();
  const student = students.register({ enrollment: " 2026001 ", name: "  Ana Silva ", course: " tads " });
  assert.deepEqual(student, { enrollment: "2026001", name: "Ana Silva", course: "TADS" });
  assert.equal(internals.repository.count(), 1);
  assert.deepEqual(students.indexedEnrollments(), [2026001]);
  assert.deepEqual(students.findByEnrollment("2026001"), student);
});

test("duplicidade (com espaços) lança erro, expõe a matrícula e preserva o estado", () => {
  const { students, internals } = createPortalServices();
  const original = students.register({ enrollment: "2026001", name: "Ana Silva", course: "TADS" });
  assert.throws(
    () => students.register({ enrollment: "  2026001 ", name: "Outra Pessoa", course: "TADS" }),
    (error: unknown) => error instanceof DuplicateEnrollmentError && error.enrollment === "2026001",
  );
  assert.equal(internals.repository.count(), 1);
  assert.deepEqual(students.findByEnrollment("2026001"), original);
  assert.deepEqual(students.indexedEnrollments(), [2026001]);
});

test("matrícula inválida não grava, não indexa e não invalida o cache", () => {
  const { students, internals } = createPortalServices();
  students.countByCourse("TADS");
  assert.throws(
    () => students.register({ enrollment: "2026A03", name: "X", course: "TADS" }),
    InvalidEnrollmentError,
  );
  assert.equal(internals.repository.count(), 0);
  assert.deepEqual(students.indexedEnrollments(), []);
  assert.equal(internals.countCache.has("TADS"), true);
});

const invalidInputs = [
  { label: "nome vazio", input: { enrollment: "2026001", name: "  ", course: "TADS" } },
  { label: "curso vazio", input: { enrollment: "2026001", name: "Ana", course: "  " } },
];
for (const { label, input } of invalidInputs) {
  test(`${label}: lança InvalidFieldError sem efeitos`, () => {
    const { students, internals } = createPortalServices();
    assert.throws(() => students.register(input), InvalidFieldError);
    assert.equal(internals.repository.count(), 0);
    assert.deepEqual(students.indexedEnrollments(), []);
  });
}

test("consulta de matrícula válida e inexistente retorna undefined", () => {
  const { students } = createPortalServices();
  assert.equal(students.findByEnrollment("9999999"), undefined);
});

test("consulta com matrícula malformada lança InvalidEnrollmentError", () => {
  const { students } = createPortalServices();
  assert.throws(() => students.findByEnrollment("abc"), InvalidEnrollmentError);
});

test("contagem usa cache e normaliza a chave do curso", () => {
  const { students, internals } = createPortalServices();
  students.register({ enrollment: "2026001", name: "Ana", course: "TADS" });
  assert.equal(students.countByCourse("tads"), 1);
  assert.equal(internals.countCache.get("TADS"), 1);
  assert.equal(students.countByCourse(" TADS "), 1);
  assert.equal(students.recomputationCount(), 1);
});

test("cadastro invalida a contagem do curso afetado e a consulta recomputa", () => {
  const { students, internals } = createPortalServices();
  students.register({ enrollment: "2026001", name: "Ana", course: "TADS" });
  students.countByCourse("TADS");
  students.countByCourse("REDES");
  students.register({ enrollment: "2026002", name: "Bruno", course: "TADS" });
  assert.equal(internals.countCache.has("TADS"), false);
  assert.equal(internals.countCache.has("REDES"), true); // outro curso não é afetado
  assert.equal(students.countByCourse("TADS"), 2);
});

test("zero é resultado válido e a segunda consulta é acerto de cache", () => {
  const { students, internals } = createPortalServices();
  assert.equal(students.countByCourse("REDES"), 0);
  assert.equal(internals.countCache.has("REDES"), true);
  assert.equal(students.countByCourse("REDES"), 0);
  assert.equal(students.recomputationCount(), 1);
});

test("curso vazio na contagem lança InvalidFieldError", () => {
  const { students } = createPortalServices();
  assert.throws(() => students.countByCourse("  "), InvalidFieldError);
});

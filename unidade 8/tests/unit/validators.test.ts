import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DomainError,
  DuplicateEnrollmentError,
  InvalidEnrollmentError,
  InvalidFieldError,
  SectorNotFoundError,
} from "../../src/domain/errors/index.js";
import {
  normalizeCourse,
  normalizeEnrollment,
  normalizeSector,
  parseTicketId,
  requireText,
} from "../../src/domain/validators/index.js";

// Tabela parametrizada: cada linha vira UM teste (5 válidas).
const validEnrollments: ReadonlyArray<readonly [string, string]> = [
  ["2026001", "2026001"],
  ["  2026001  ", "2026001"],
  ["\t2026001\n", "2026001"],
  ["0000001", "0000001"],
  ["9999999", "9999999"],
];
for (const [input, expected] of validEnrollments) {
  test(`matrícula válida ${JSON.stringify(input)} => ${expected}`, () => {
    assert.equal(normalizeEnrollment(input), expected);
  });
}

// Tabela parametrizada: cada linha vira UM teste (8 inválidas).
const invalidEnrollments: readonly string[] = [
  "", "   ", "2026A03", "202600", "20260011", "2026 001", "２０２６００１", "-202600",
];
for (const input of invalidEnrollments) {
  test(`matrícula inválida ${JSON.stringify(input)} lança InvalidEnrollmentError`, () => {
    assert.throws(() => normalizeEnrollment(input), InvalidEnrollmentError);
  });
}

test("normalizeCourse aplica trim().toUpperCase()", () => {
  assert.equal(normalizeCourse("  tads "), "TADS");
});

test("curso e nome vazios após trim são rejeitados", () => {
  assert.throws(() => normalizeCourse("   "), InvalidFieldError);
  assert.throws(() => requireText("  ", "nome"), InvalidFieldError);
});

test("normalizeSector usa trim().toUpperCase() sem remover acentos", () => {
  assert.equal(normalizeSector("  pátio "), "PÁTIO");
  assert.equal(normalizeSector("laboratórios"), "LABORATÓRIOS");
});

test("setor vazio é rejeitado", () => {
  assert.throws(() => normalizeSector("   "), InvalidFieldError);
});

const invalidTicketIds: readonly string[] = ["", "abc", "-1", "0", "1.5", "1e2", "99999999999999999999"];
for (const input of invalidTicketIds) {
  test(`identificador de chamado inválido ${JSON.stringify(input)}`, () => {
    assert.throws(() => parseTicketId(input), InvalidFieldError);
  });
}

test("identificador de chamado válido", () => {
  assert.equal(parseTicketId(" 101 "), 101);
});

test("hierarquia de erros e dados expostos", () => {
  const duplicate = new DuplicateEnrollmentError("2026001");
  assert.ok(duplicate instanceof DomainError);
  assert.ok(duplicate instanceof Error);
  assert.equal(duplicate.enrollment, "2026001");
  assert.ok(new InvalidEnrollmentError("x") instanceof DomainError);
  const sector = new SectorNotFoundError("INEXISTENTE");
  assert.ok(sector instanceof DomainError);
  assert.equal(sector.sector, "INEXISTENTE");
  assert.equal(sector.name, "SectorNotFoundError");
});

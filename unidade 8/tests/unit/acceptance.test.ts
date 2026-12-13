import assert from "node:assert/strict";
import { test } from "node:test";
import { DuplicateEnrollmentError } from "../../src/domain/errors/DuplicateEnrollmentError.js";
import { InvalidEnrollmentError } from "../../src/domain/errors/InvalidEnrollmentError.js";
import { SectorNotFoundError } from "../../src/domain/errors/SectorNotFoundError.js";
import { createPortalServices } from "../../src/services/createPortalServices.js";

/**
 * Sequência de aceitação (15 etapas) partindo de tudo vazio. As etapas dependem umas das
 * outras por definição do enunciado; por isso formam UM caso, com estado criado aqui.
 */
test("sequência de aceitação do enunciado (etapas 1 a 15)", () => {
  const { students, names, tickets, routes, internals } = createPortalServices();
  const { repository, countCache, enrollmentIndex, history } = internals;

  // 1
  students.register({ enrollment: "2026001", name: "Ana Silva", course: "TADS" });
  assert.equal(repository.count(), 1, "etapa 1: tamanho");
  assert.equal(enrollmentIndex.contains(2026001), true, "etapa 1: índice");

  // 2
  assert.equal(students.countByCourse("tads"), 1, "etapa 2: contagem");
  assert.equal(countCache.get("TADS"), 1, "etapa 2: chave TADS");

  // 3
  assert.equal(students.countByCourse("tads"), 1, "etapa 3: valor");
  assert.equal(students.recomputationCount(), 1, "etapa 3: sem recomputar");

  // 4
  assert.throws(
    () => students.register({ enrollment: "2026001", name: "Outra Pessoa", course: "TADS" }),
    (error: unknown) => error instanceof DuplicateEnrollmentError && error.enrollment === "2026001",
  );
  assert.equal(students.findByEnrollment("2026001")?.name, "Ana Silva", "etapa 4: Ana inalterada");
  assert.equal(repository.count(), 1, "etapa 4: tamanho");

  // 5
  students.register({ enrollment: "2026002", name: "Bruno Lima", course: "TADS" });
  assert.equal(countCache.has("TADS"), false, "etapa 5: invalidação");

  // 6
  assert.equal(students.countByCourse("TADS"), 2, "etapa 6: recomputação");
  assert.equal(students.recomputationCount(), 2, "etapa 6: contador");

  // 7
  assert.equal(students.countByCourse("REDES"), 0, "etapa 7: zero");
  assert.equal(countCache.has("REDES"), true, "etapa 7: zero armazenado");
  const before = students.recomputationCount();
  assert.equal(students.countByCourse("REDES"), 0, "etapa 7: segunda consulta");
  assert.equal(students.recomputationCount(), before, "etapa 7: acerto de cache");

  // 8
  const sizeBefore = repository.count();
  const indexBefore = enrollmentIndex.inOrder();
  assert.throws(
    () => students.register({ enrollment: "2026A03", name: "Fulano", course: "TADS" }),
    InvalidEnrollmentError,
  );
  assert.equal(repository.count(), sizeBefore, "etapa 8: sem gravação");
  assert.deepEqual(enrollmentIndex.inOrder(), indexBefore, "etapa 8: sem índice");
  assert.equal(history.size(), 0, "etapa 8: sem histórico");

  // 9
  assert.equal(students.findByEnrollment("9999999"), undefined, "etapa 9");

  // 10
  names.rename("2026001", "Ana Souza");
  names.rename("2026001", "Ana Costa");
  assert.equal(history.size(), 2);
  assert.equal(names.undoLast()?.name, "Ana Souza", "etapa 10: nome");
  assert.equal(students.findByEnrollment("2026001")?.name, "Ana Souza");
  assert.equal(history.size(), 1, "etapa 10: pilha perdeu uma entrada");

  // 11
  tickets.enqueue(101, "Primeiro");
  tickets.enqueue(102, "Segundo");
  tickets.enqueue(103, "Terceiro");
  assert.deepEqual([tickets.serveNext()?.id, tickets.serveNext()?.id, tickets.serveNext()?.id], [101, 102, 103]);
  assert.equal(tickets.serveNext(), undefined, "etapa 11: quarta tentativa");

  // 12
  const route = routes.findRoute("PORTARIA", "LABORATÓRIOS");
  assert.ok(route, "etapa 12: rota existe");
  assert.equal(route.length - 1, 3, "etapa 12: 3 arestas");
  assert.equal(route.length, 4, "etapa 12: 4 vértices");
  assert.ok(route[2] === "DIATINF" || route[2] === "BIBLIOTECA", "etapa 12: via DIATINF ou BIBLIOTECA");

  // 13
  assert.equal(routes.findRoute("PORTARIA", "SETOR_ISOLADO"), null, "etapa 13");

  // 14
  assert.throws(() => routes.findRoute("PORTARIA", "INEXISTENTE"), SectorNotFoundError, "etapa 14");

  // 15
  assert.deepEqual(students.indexedEnrollments(), [2026001, 2026002], "etapa 15");
});

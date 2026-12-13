import assert from "node:assert/strict";
import { test } from "node:test";
import { InvalidFieldError } from "../../src/domain/errors/InvalidFieldError.js";
import { createPortalServices } from "../../src/services/createPortalServices.js";

test("atende em ordem FIFO e a quarta tentativa retorna undefined", () => {
  const { tickets } = createPortalServices();
  tickets.enqueue(101, "Primeiro");
  tickets.enqueue(102, "Segundo");
  tickets.enqueue(103, "Terceiro");
  assert.deepEqual([tickets.serveNext()?.id, tickets.serveNext()?.id, tickets.serveNext()?.id], [101, 102, 103]);
  assert.equal(tickets.serveNext(), undefined);
});

test("listPending reflete a fila sem consumi-la", () => {
  const { tickets } = createPortalServices();
  tickets.enqueue(1, "A");
  tickets.enqueue(2, "B");
  assert.deepEqual(tickets.listPending().map((t) => t.id), [1, 2]);
  assert.equal(tickets.pendingCount(), 2);
});

test("descrição vazia e id inválido são rejeitados sem enfileirar", () => {
  const { tickets } = createPortalServices();
  assert.throws(() => tickets.enqueue(1, "  "), InvalidFieldError);
  assert.throws(() => tickets.enqueue(0, "A"), InvalidFieldError);
  assert.throws(() => tickets.enqueue(1.5, "A"), InvalidFieldError);
  assert.equal(tickets.pendingCount(), 0);
});

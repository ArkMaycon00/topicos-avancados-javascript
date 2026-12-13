import assert from "node:assert/strict";
import { test } from "node:test";
import { DuplicateEnrollmentError } from "../../src/domain/errors/DuplicateEnrollmentError.js";
import { SectorNotFoundError } from "../../src/domain/errors/SectorNotFoundError.js";
import {
  presentDomainError,
  presentLookup,
  presentRoute,
  presentServed,
  presentUndo,
} from "../../src/ui/presenters.js";

test("consulta ausente informa ausência sem texto de cadastro", () => {
  const message = presentLookup("9999999", undefined);
  assert.match(message, /Nenhum estudante encontrado/);
  assert.doesNotMatch(message, /cadastrado com sucesso|cadastrado no curso/i);
});

test("rota inexistente, desconectada e válida têm mensagens distintas", () => {
  const disconnected = presentRoute("PORTARIA", "SETOR_ISOLADO", null);
  const unknown = presentDomainError(new SectorNotFoundError("INEXISTENTE"));
  const valid = presentRoute("PORTARIA", "PÁTIO", ["PORTARIA", "PÁTIO"]);
  assert.match(disconnected, /não estão conectados/);
  assert.match(unknown, /não cadastrado/i);
  assert.match(valid, /1 aresta\b/);
  assert.equal(new Set([disconnected, unknown, valid]).size, 3);
});

test("duplicidade informa que o original foi mantido", () => {
  assert.match(presentDomainError(new DuplicateEnrollmentError("2026001")), /2026001.*original foi mantido/);
});

test("fila e histórico vazios têm mensagens próprias", () => {
  assert.match(presentServed(undefined), /Não há chamados/);
  assert.match(presentUndo(undefined), /Não há alterações/);
});

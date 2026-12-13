import assert from "node:assert/strict";
import { test } from "node:test";
import { InvalidFieldError } from "../../src/domain/errors/InvalidFieldError.js";
import { SectorNotFoundError } from "../../src/domain/errors/SectorNotFoundError.js";
import { createPortalServices } from "../../src/services/createPortalServices.js";

test("setor inexistente lança SectorNotFoundError (origem ou destino)", () => {
  const { routes } = createPortalServices();
  assert.throws(
    () => routes.findRoute("PORTARIA", "INEXISTENTE"),
    (error: unknown) => error instanceof SectorNotFoundError && error.sector === "INEXISTENTE",
  );
  assert.throws(() => routes.findRoute("inexistente", "PORTARIA"), SectorNotFoundError);
});

test("setor existente desconectado retorna null (sem lançar)", () => {
  const { routes } = createPortalServices();
  assert.equal(routes.findRoute("PORTARIA", "SETOR_ISOLADO"), null);
});

test("origem igual ao destino devolve [origem]", () => {
  const { routes } = createPortalServices();
  assert.deepEqual(routes.findRoute("diatinf", " DIATINF "), ["DIATINF"]);
});

test("normaliza setores preservando acentos", () => {
  const { routes } = createPortalServices();
  assert.deepEqual(routes.findRoute("portaria", "pátio"), ["PORTARIA", "PÁTIO"]);
});

test("código de setor vazio é rejeitado no serviço", () => {
  const { routes } = createPortalServices();
  assert.throws(() => routes.findRoute("  ", "PÁTIO"), InvalidFieldError);
  assert.throws(() => routes.findRoute("PÁTIO", ""), InvalidFieldError);
});

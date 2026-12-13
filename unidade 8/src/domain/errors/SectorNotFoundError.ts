import { DomainError } from "./DomainError.js";

/** Setor inexistente no grafo. `sector` é o código normalizado. */
export class SectorNotFoundError extends DomainError {
  constructor(public readonly sector: string) {
    super(`Setor não cadastrado: ${sector}.`);
    this.name = "SectorNotFoundError";
  }
}

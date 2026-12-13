import { DomainError } from "./DomainError.js";
/** Setor inexistente no grafo. `sector` é o código normalizado. */
export class SectorNotFoundError extends DomainError {
    sector;
    constructor(sector) {
        super(`Setor não cadastrado: ${sector}.`);
        this.sector = sector;
        this.name = "SectorNotFoundError";
    }
}

import { SectorNotFoundError } from "../domain/errors/SectorNotFoundError.js";
import { normalizeSector } from "../domain/validators/sector.js";
/**
 * Rotas entre setores. Distingue dois casos que o grafo (por contrato) mistura em `null`:
 *  - setor inexistente => lança SectorNotFoundError
 *  - setores existentes sem conexão => retorna null
 */
export class RouteService {
    #graph;
    constructor(graph) {
        this.#graph = graph;
    }
    findRoute(rawOrigin, rawDestination) {
        const origin = normalizeSector(rawOrigin);
        const destination = normalizeSector(rawDestination);
        if (!this.#graph.hasVertex(origin))
            throw new SectorNotFoundError(origin);
        if (!this.#graph.hasVertex(destination))
            throw new SectorNotFoundError(destination);
        return this.#graph.shortestUnweightedPath(origin, destination);
    }
}

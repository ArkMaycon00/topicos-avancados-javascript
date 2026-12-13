import { SectorNotFoundError } from "../domain/errors/SectorNotFoundError.js";
import { normalizeSector } from "../domain/validators/sector.js";
import type { UndirectedGraph } from "../graphs/UndirectedGraph.js";

/**
 * Rotas entre setores. Distingue dois casos que o grafo (por contrato) mistura em `null`:
 *  - setor inexistente => lança SectorNotFoundError
 *  - setores existentes sem conexão => retorna null
 */
export class RouteService {
  readonly #graph: UndirectedGraph;

  constructor(graph: UndirectedGraph) {
    this.#graph = graph;
  }

  findRoute(rawOrigin: string, rawDestination: string): string[] | null {
    const origin = normalizeSector(rawOrigin);
    const destination = normalizeSector(rawDestination);
    if (!this.#graph.hasVertex(origin)) throw new SectorNotFoundError(origin);
    if (!this.#graph.hasVertex(destination)) throw new SectorNotFoundError(destination);
    return this.#graph.shortestUnweightedPath(origin, destination);
  }
}

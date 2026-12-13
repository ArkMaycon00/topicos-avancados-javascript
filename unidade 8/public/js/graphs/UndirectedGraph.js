import { Queue } from "../collections/Queue.js";
/** Grafo não dirigido: Map<vértice, Set<vizinhos>>. O Set impede vizinhos duplicados. */
export class UndirectedGraph {
    #adjacency = new Map();
    /** true se criou o vértice; false se já existia. */
    addVertex(vertex) {
        if (this.#adjacency.has(vertex))
            return false;
        this.#adjacency.set(vertex, new Set());
        return true;
    }
    /**
     * Cria os vértices ausentes e conecta os dois sentidos.
     * Retorna true se a aresta é nova; false se já existia ou se é um laço (a === b).
     */
    addEdge(a, b) {
        this.addVertex(a);
        this.addVertex(b);
        if (a === b || this.hasEdge(a, b))
            return false;
        this.#adjacency.get(a)?.add(b);
        this.#adjacency.get(b)?.add(a);
        return true;
    }
    hasVertex(vertex) {
        return this.#adjacency.has(vertex);
    }
    hasEdge(a, b) {
        return this.#adjacency.get(a)?.has(b) ?? false;
    }
    neighbors(vertex) {
        return [...(this.#adjacency.get(vertex) ?? [])];
    }
    vertexCount() {
        return this.#adjacency.size;
    }
    edgeCount() {
        let degrees = 0;
        for (const neighbors of this.#adjacency.values())
            degrees += neighbors.size;
        return degrees / 2;
    }
    /**
     * BFS com fila eficiente e conjunto de visitados. Retorna um menor caminho em número
     * de arestas, ou null se algum vértice não existir ou não houver rota.
     * Origem === destino existente => [origem]. Caminhos mínimos alternativos podem
     * existir; a escolha entre eles depende da ordem dos vizinhos e não faz parte do contrato.
     */
    shortestUnweightedPath(start, destination) {
        if (!this.hasVertex(start) || !this.hasVertex(destination))
            return null;
        if (start === destination)
            return [start];
        const visited = new Set([start]);
        const previous = new Map();
        const queue = new Queue();
        queue.enqueue(start);
        while (!queue.isEmpty()) {
            const current = queue.dequeue();
            if (current === undefined)
                break;
            if (current === destination)
                break;
            for (const neighbor of this.#adjacency.get(current) ?? []) {
                if (visited.has(neighbor))
                    continue;
                visited.add(neighbor);
                previous.set(neighbor, current);
                queue.enqueue(neighbor);
            }
        }
        if (!visited.has(destination))
            return null;
        const path = [destination];
        let step = destination;
        while (step !== start) {
            const before = previous.get(step);
            if (before === undefined)
                return null; // inconsistência interna: nunca deve ocorrer
            path.push(before);
            step = before;
        }
        return path.reverse();
    }
}

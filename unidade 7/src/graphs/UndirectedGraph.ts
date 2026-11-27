import type { QueueContract } from "../collections/QueueContract.js";

/** Grafo não dirigido representado por lista de adjacência. */
export class UndirectedGraph<T> {
  readonly #adjacency = new Map<T, Set<T>>();

  addVertex(vertex: T): boolean {
    if (this.#adjacency.has(vertex)) return false;
    this.#adjacency.set(vertex, new Set<T>());
    return true;
  }

  addEdge(a: T, b: T): void {
    this.addVertex(a);
    this.addVertex(b);
    this.#adjacency.get(a)?.add(b);
    this.#adjacency.get(b)?.add(a);
  }

  hasVertex(vertex: T): boolean {
    return this.#adjacency.has(vertex);
  }

  hasEdge(a: T, b: T): boolean {
    return this.#adjacency.get(a)?.has(b) ?? false;
  }

  vertexCount(): number {
    return this.#adjacency.size;
  }

  /** Retorna a ordem de visita BFS a partir de um vértice existente. */
  breadthFirstTraversal(start: T, queue: QueueContract<T>): T[] {
    if (!this.hasVertex(start)) return [];
    const visited = new Set<T>([start]);
    const order: T[] = [];
    queue.enqueue(start);
    while (!queue.isEmpty()) {
      const current = queue.dequeue();
      if (current === null) continue;
      order.push(current);
      for (const neighbor of this.#adjacency.get(current) ?? []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.enqueue(neighbor);
        }
      }
    }
    return order;
  }

  /** Menor caminho em número de arestas; null quando não há rota. */
  shortestUnweightedPath(
    start: T,
    destination: T,
    queue: QueueContract<T>,
  ): T[] | null {
    if (!this.hasVertex(start) || !this.hasVertex(destination)) return null;
    if (start === destination) return [start];

    const visited = new Set<T>([start]);
    const previous = new Map<T, T>();
    queue.enqueue(start);

    while (!queue.isEmpty()) {
      const current = queue.dequeue();
      if (current === null) continue;
      if (current === destination) break;
      for (const neighbor of this.#adjacency.get(current) ?? []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          previous.set(neighbor, current);
          queue.enqueue(neighbor);
        }
      }
    }

    if (!visited.has(destination)) return null;
    const path: T[] = [];
    let current: T | undefined = destination;
    while (current !== undefined) {
      path.push(current);
      if (current === start) break;
      current = previous.get(current);
    }
    path.reverse();
    return path;
  }
}

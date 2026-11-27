import type { Repository } from "./Repository.js";

/** Implementação do repositório usando Map<K, V>. */
export class InMemoryRepository<K, V> implements Repository<K, V> {
  readonly #items = new Map<K, V>();

  save(id: K, entity: V): void {
    this.#items.set(id, entity);
  }

  findById(id: K): V | undefined {
    return this.#items.get(id);
  }

  delete(id: K): boolean {
    return this.#items.delete(id);
  }

  exists(id: K): boolean {
    return this.#items.has(id);
  }

  count(): number {
    return this.#items.size;
  }
}

/**
 * Cache genérico sobre Map<K, V>.
 * Atenção: 0 (e "" ou false) são valores válidos. Quem consulta deve verificar
 * a presença com `has`, e não pela veracidade do resultado de `get`.
 */
export class QueryCache<K, V> {
  readonly #entries = new Map<K, V>();

  get(key: K): V | undefined {
    return this.#entries.get(key);
  }

  set(key: K, value: V): void {
    this.#entries.set(key, value);
  }

  has(key: K): boolean {
    return this.#entries.has(key);
  }

  invalidate(key: K): boolean {
    return this.#entries.delete(key);
  }

  clear(): void {
    this.#entries.clear();
  }

  size(): number {
    return this.#entries.size;
  }
}

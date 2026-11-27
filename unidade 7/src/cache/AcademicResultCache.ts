import { QueryCache } from "./QueryCache.js";

export interface CacheMetrics {
  hits: number;
  misses: number;
  entries: number;
}

/** Cache acadêmico que contabiliza acertos e faltas nas consultas. */
export class AcademicResultCache<V> extends QueryCache<string, V> {
  #hits = 0;
  #misses = 0;

  override get(key: string): V | undefined {
    if (this.entries.has(key)) {
      this.#hits += 1;
      return this.entries.get(key);
    }
    this.#misses += 1;
    return undefined;
  }

  metrics(): CacheMetrics {
    return { hits: this.#hits, misses: this.#misses, entries: this.entries.size };
  }

  override clear(): void {
    super.clear();
    this.#hits = 0;
    this.#misses = 0;
  }
}

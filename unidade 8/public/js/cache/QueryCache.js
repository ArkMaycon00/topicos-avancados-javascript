/**
 * Cache genérico sobre Map<K, V>.
 * Atenção: 0 (e "" ou false) são valores válidos. Quem consulta deve verificar
 * a presença com `has`, e não pela veracidade do resultado de `get`.
 */
export class QueryCache {
    #entries = new Map();
    get(key) {
        return this.#entries.get(key);
    }
    set(key, value) {
        this.#entries.set(key, value);
    }
    has(key) {
        return this.#entries.has(key);
    }
    invalidate(key) {
        return this.#entries.delete(key);
    }
    clear() {
        this.#entries.clear();
    }
    size() {
        return this.#entries.size;
    }
}

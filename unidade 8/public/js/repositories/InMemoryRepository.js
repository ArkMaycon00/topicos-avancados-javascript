/** Repositório baseado em Map<K, V>; preserva a ordem de inserção das chaves. */
export class InMemoryRepository {
    #items = new Map();
    save(id, entity) {
        this.#items.set(id, entity);
    }
    findById(id) {
        return this.#items.get(id);
    }
    findAll() {
        return [...this.#items.values()];
    }
    delete(id) {
        return this.#items.delete(id);
    }
    exists(id) {
        return this.#items.has(id);
    }
    count() {
        return this.#items.size;
    }
}

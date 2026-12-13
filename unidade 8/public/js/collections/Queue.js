/**
 * Fila genérica FIFO com índice inicial (head), sem Array.shift().
 * enqueue/dequeue são O(1) amortizado; a área já consumida é compactada
 * quando passa de metade do array. Fila vazia: dequeue() e front() retornam undefined.
 */
export class Queue {
    #items = [];
    #head = 0;
    enqueue(item) {
        this.#items.push(item);
    }
    dequeue() {
        if (this.isEmpty())
            return undefined;
        const item = this.#items[this.#head];
        this.#items[this.#head] = undefined; // libera a referência
        this.#head += 1;
        if (this.#head === this.#items.length) {
            this.#items = [];
            this.#head = 0;
        }
        else if (this.#head >= 32 && this.#head * 2 >= this.#items.length) {
            this.#items = this.#items.slice(this.#head);
            this.#head = 0;
        }
        return item;
    }
    front() {
        return this.isEmpty() ? undefined : this.#items[this.#head];
    }
    isEmpty() {
        return this.#head >= this.#items.length;
    }
    size() {
        return this.#items.length - this.#head;
    }
    /** Somente os elementos ativos, na ordem FIFO. */
    toArray() {
        return this.#items.slice(this.#head);
    }
}

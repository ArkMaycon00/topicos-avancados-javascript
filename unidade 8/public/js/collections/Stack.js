/**
 * Pilha genérica LIFO. push/pop/peek operam no fim do array (O(1) amortizado).
 * Pilha vazia: pop() e peek() retornam undefined.
 */
export class Stack {
    #items = [];
    push(item) {
        this.#items.push(item);
    }
    pop() {
        return this.#items.pop();
    }
    peek() {
        return this.#items[this.#items.length - 1];
    }
    isEmpty() {
        return this.#items.length === 0;
    }
    size() {
        return this.#items.length;
    }
    /** Cópia do conteúdo, do fundo para o topo. */
    toArray() {
        return [...this.#items];
    }
}

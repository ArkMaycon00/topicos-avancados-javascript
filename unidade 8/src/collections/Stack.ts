/**
 * Pilha genérica LIFO. push/pop/peek operam no fim do array (O(1) amortizado).
 * Pilha vazia: pop() e peek() retornam undefined.
 */
export class Stack<T> {
  readonly #items: T[] = [];

  push(item: T): void {
    this.#items.push(item);
  }

  pop(): T | undefined {
    return this.#items.pop();
  }

  peek(): T | undefined {
    return this.#items[this.#items.length - 1];
  }

  isEmpty(): boolean {
    return this.#items.length === 0;
  }

  size(): number {
    return this.#items.length;
  }

  /** Cópia do conteúdo, do fundo para o topo. */
  toArray(): T[] {
    return [...this.#items];
  }
}

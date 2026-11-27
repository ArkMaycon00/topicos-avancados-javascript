import type { QueueContract } from "./QueueContract.js";

const EMPTY = Symbol("empty-queue-slot");

/** Fila FIFO baseada em índice inicial; evita o custo O(n) de Array.shift(). */
export class Queue<T> implements QueueContract<T> {
  #items: Array<T | typeof EMPTY> = [];
  #head = 0;

  enqueue(item: T): void {
    this.#items.push(item);
  }

  dequeue(): T | null {
    if (this.isEmpty()) return null;
    const item = this.#items[this.#head];
    this.#items[this.#head] = EMPTY;
    this.#head += 1;
    if (this.#head >= 32 && this.#head * 2 >= this.#items.length) {
      this.#items = this.#items.slice(this.#head);
      this.#head = 0;
    }
    return item === EMPTY ? null : item as T;
  }

  isEmpty(): boolean {
    return this.#head >= this.#items.length;
  }

  size(): number {
    return this.#items.length - this.#head;
  }
}

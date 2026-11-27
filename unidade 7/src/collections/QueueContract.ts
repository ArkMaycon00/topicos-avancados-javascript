/** Contrato FIFO utilizado pelo algoritmo BFS. */
export interface QueueContract<T> {
  enqueue(item: T): void;
  dequeue(): T | null;
  isEmpty(): boolean;
  size(): number;
}

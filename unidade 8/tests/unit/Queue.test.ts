import assert from "node:assert/strict";
import { test } from "node:test";
import { Queue } from "../../src/collections/Queue.js";

test("fila nova está vazia", () => {
  const queue = new Queue<number>();
  assert.equal(queue.isEmpty(), true);
  assert.equal(queue.size(), 0);
});

test("dequeue segue FIFO", () => {
  const queue = new Queue<number>();
  [1, 2, 3].forEach((n) => queue.enqueue(n));
  assert.deepEqual([queue.dequeue(), queue.dequeue(), queue.dequeue()], [1, 2, 3]);
});

test("front devolve o primeiro sem remover", () => {
  const queue = new Queue<string>();
  queue.enqueue("a");
  queue.enqueue("b");
  assert.equal(queue.front(), "a");
  assert.equal(queue.front(), "a");
  assert.equal(queue.size(), 2);
});

test("dequeue e front em fila vazia retornam undefined", () => {
  const queue = new Queue<number>();
  assert.equal(queue.dequeue(), undefined);
  assert.equal(queue.front(), undefined);
});

test("operações intercaladas preservam a ordem", () => {
  const queue = new Queue<number>();
  queue.enqueue(1);
  queue.enqueue(2);
  assert.equal(queue.dequeue(), 1);
  queue.enqueue(3);
  assert.equal(queue.dequeue(), 2);
  queue.enqueue(4);
  assert.deepEqual(queue.toArray(), [3, 4]);
  assert.equal(queue.size(), 2);
});

test("fila é reutilizável depois de esvaziar", () => {
  const queue = new Queue<number>();
  queue.enqueue(1);
  queue.dequeue();
  assert.equal(queue.isEmpty(), true);
  queue.enqueue(2);
  assert.equal(queue.front(), 2);
  assert.equal(queue.size(), 1);
});

test("compactação interna (mais de 32 remoções) mantém FIFO e tamanho corretos", () => {
  const queue = new Queue<number>();
  for (let i = 0; i < 100; i += 1) queue.enqueue(i);
  for (let i = 0; i < 70; i += 1) assert.equal(queue.dequeue(), i);
  assert.equal(queue.size(), 30);
  assert.equal(queue.front(), 70);
  queue.enqueue(100);
  assert.equal(queue.toArray().length, 31);
  assert.equal(queue.dequeue(), 70);
});
